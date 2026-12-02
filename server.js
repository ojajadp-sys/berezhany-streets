import express from "express";
import cors from "cors";
import pg from "pg";
import crypto from "node:crypto";

const { Pool } = pg;
const app = express();
app.use(express.json({ limit: "32kb" }));

const allowedOrigin = process.env.FRONTEND_ORIGIN || "https://ojajadp-sys.github.io";
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || origin === allowedOrigin || origin === "https://web.telegram.org") return callback(null, true);
    return callback(new Error("Origin not allowed by CORS"));
  },
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

const BOT_TOKEN = process.env.BOT_TOKEN;
const DATABASE_URL = process.env.DATABASE_URL;
if (!BOT_TOKEN) console.error("Missing BOT_TOKEN environment variable.");
if (!DATABASE_URL) console.error("Missing DATABASE_URL environment variable.");

const pool = new Pool({
  connectionString: DATABASE_URL,
  ssl: process.env.PGSSLMODE === "disable" ? false : { rejectUnauthorized: false }
});

function verifyTelegramInitData(raw, botToken, maxAgeSeconds = 24 * 60 * 60) {
  if (typeof raw !== "string" || !raw || raw.length > 16_000) throw new Error("Missing or invalid initData");
  const params = new URLSearchParams(raw);
  const receivedHash = params.get("hash");
  const authDate = Number(params.get("auth_date"));
  const userRaw = params.get("user");
  if (!receivedHash || !/^[a-f0-9]{64}$/i.test(receivedHash) || !userRaw || !Number.isFinite(authDate)) {
    throw new Error("Required Telegram fields are missing");
  }
  const now = Math.floor(Date.now() / 1000);
  if (authDate > now + 60 || now - authDate > maxAgeSeconds) throw new Error("Telegram initData expired");
  const checkString = [...params.entries()].filter(([key]) => key !== "hash")
    .map(([key, value]) => `${key}=${value}`).sort().join("\n");
  const secretKey = crypto.createHmac("sha256", "WebAppData").update(botToken).digest();
  const calculatedHash = crypto.createHmac("sha256", secretKey).update(checkString).digest();
  const providedHash = Buffer.from(receivedHash, "hex");
  if (providedHash.length !== calculatedHash.length || !crypto.timingSafeEqual(providedHash, calculatedHash)) {
    throw new Error("Telegram signature invalid");
  }
  let user;
  try { user = JSON.parse(userRaw); } catch { throw new Error("Telegram user JSON invalid"); }
  if (!user || !Number.isSafeInteger(user.id) || user.id <= 0) throw new Error("Telegram user ID invalid");
  return { user, authDate };
}

function requireTelegram(req, res, next) {
  try {
    const raw = req.headers.authorization?.startsWith("tma ")
      ? req.headers.authorization.slice(4)
      : req.body?.initData;
    req.telegramUser = verifyTelegramInitData(raw, BOT_TOKEN).user;
    next();
  } catch {
    res.status(401).json({ error: "telegram_auth_failed", message: "Не вдалося підтвердити Telegram-вхід. Відкрий гру через бота." });
  }
}

function profileFromRow(row) {
  return { ...row, telegram_id: String(row.telegram_id), coins: Number(row.coins), xp: Number(row.xp) };
}

app.get("/api/health", (_req, res) => res.json({ ok: true, service: "berezhany-streets-api" }));

app.post("/api/auth", requireTelegram, async (req, res) => {
  try {
    const u = req.telegramUser;
    const result = await pool.query(
      `INSERT INTO players (telegram_id, first_name, username, level, xp, coins, street)
       VALUES ($1, $2, $3, 1, 0, 0, NULL)
       ON CONFLICT (telegram_id) DO UPDATE SET
         first_name = EXCLUDED.first_name, username = EXCLUDED.username, updated_at = NOW()
       RETURNING telegram_id, first_name, username, level, xp, coins, street, created_at, updated_at`,
      [String(u.id), String(u.first_name || "Гравець").slice(0, 100), u.username ? String(u.username).slice(0, 64) : null]
    );
    res.json({ ok: true, profile: profileFromRow(result.rows[0]) });
  } catch (error) {
    console.error("Auth/profile database error:", error.message);
    res.status(500).json({ error: "profile_load_failed", message: "Не вдалося завантажити профіль." });
  }
});

app.post("/api/profile", requireTelegram, async (req, res) => {
  try {
    const { street } = req.body || {};
    if (street !== undefined && street !== null && (typeof street !== "string" || street.length > 100)) {
      return res.status(400).json({ error: "invalid_street" });
    }
    const result = await pool.query(
      `UPDATE players SET street = COALESCE($2, street), updated_at = NOW()
       WHERE telegram_id = $1
       RETURNING telegram_id, first_name, username, level, xp, coins, street, created_at, updated_at`,
      [String(req.telegramUser.id), street ?? null]
    );
    if (!result.rowCount) return res.status(404).json({ error: "profile_not_found" });
    res.json({ ok: true, profile: profileFromRow(result.rows[0]) });
  } catch (error) {
    console.error("Profile update error:", error.message);
    res.status(500).json({ error: "profile_update_failed" });
  }
});

// Server-controlled clicker: exactly +1 coin, no client-supplied amount, one click every 2 seconds.
app.post("/api/economy/click", requireTelegram, async (req, res) => {
  try {
    const result = await pool.query(
      `UPDATE players SET coins = coins + 1, last_click_at = NOW(), updated_at = NOW()
       WHERE telegram_id = $1 AND (last_click_at IS NULL OR last_click_at <= NOW() - INTERVAL '2 seconds')
       RETURNING telegram_id, first_name, username, level, xp, coins, street, created_at, updated_at`,
      [String(req.telegramUser.id)]
    );
    if (!result.rowCount) {
      const exists = await pool.query("SELECT 1 FROM players WHERE telegram_id = $1", [String(req.telegramUser.id)]);
      if (!exists.rowCount) return res.status(404).json({ error: "profile_not_found", message: "Спочатку увійди в гру." });
      return res.status(429).json({ error: "click_too_fast", message: "Трохи повільніше — зачекай 2 секунди між натисканнями." });
    }
    res.json({ ok: true, profile: profileFromRow(result.rows[0]), reward: { coins: 1, xp: 0 } });
  } catch (error) {
    console.error("Click reward error:", error.message);
    res.status(500).json({ error: "click_reward_failed", message: "Не вдалося зарахувати монету." });
  }
});

const TASK_REWARDS = {
  "1": { xp: 150, coins: 0 },
  "2": { xp: 50, coins: 50 },
  "3": { xp: 80, coins: 0 },
  "4": { xp: 500, coins: 0 },
  "5": { xp: 120, coins: 0 },
  "6": { xp: 250, coins: 0 }
};

// Fixed reward table and 24-hour per-task cooldown are enforced by the database.
app.post("/api/economy/claim-task", requireTelegram, async (req, res) => {
  const taskId = String(req.body?.taskId ?? "");
  const reward = TASK_REWARDS[taskId];
  if (!reward) return res.status(400).json({ error: "invalid_task", message: "Невідоме завдання." });
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const inserted = await client.query(
      `INSERT INTO player_task_claims (telegram_id, task_id, claimed_at)
       VALUES ($1, $2, NOW())
       ON CONFLICT (telegram_id, task_id) DO UPDATE SET claimed_at = NOW()
       WHERE player_task_claims.claimed_at <= NOW() - INTERVAL '24 hours'
       RETURNING task_id`,
      [String(req.telegramUser.id), taskId]
    );
    if (!inserted.rowCount) {
      await client.query("ROLLBACK");
      return res.status(429).json({ error: "task_already_claimed", message: "Цю нагороду можна забрати раз на 24 години." });
    }
    const updated = await client.query(
      `UPDATE players SET xp = LEAST(xp + $2, 100000), coins = coins + $3, updated_at = NOW()
       WHERE telegram_id = $1
       RETURNING telegram_id, first_name, username, level, xp, coins, street, created_at, updated_at`,
      [String(req.telegramUser.id), reward.xp, reward.coins]
    );
    if (!updated.rowCount) {
      await client.query("ROLLBACK");
      return res.status(404).json({ error: "profile_not_found", message: "Спочатку увійди в гру." });
    }
    await client.query("COMMIT");
    res.json({ ok: true, profile: profileFromRow(updated.rows[0]), reward });
  } catch (error) {
    await client.query("ROLLBACK").catch(() => {});
    console.error("Task reward error:", error.message);
    res.status(500).json({ error: "task_reward_failed", message: "Не вдалося зарахувати нагороду." });
  } finally {
    client.release();
  }
});

const port = Number(process.env.PORT || 10000);
app.listen(port, "0.0.0.0", () => console.log(`Berezhany API listening on ${port}`));
