-- Run this once in DBeaver against the Render database.
ALTER TABLE players ADD COLUMN IF NOT EXISTS last_click_at TIMESTAMPTZ;

CREATE TABLE IF NOT EXISTS player_task_claims (
  telegram_id BIGINT NOT NULL REFERENCES players(telegram_id) ON DELETE CASCADE,
  task_id VARCHAR(10) NOT NULL,
  claimed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (telegram_id, task_id)
);
