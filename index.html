<!DOCTYPE html>
<html lang="uk">
<head>
<script src="https://telegram.org/js/telegram-web-app.js"></script>
<script>
/* Clean-start profile for the prototype: clear old seeded demo progress once. */
(function(){
 const marker='berezhanyFreshStart_v1';
 try{
  if(localStorage.getItem(marker)!=='1'){
   const keys=[];
   for(let i=0;i<localStorage.length;i++){
    const key=localStorage.key(i);
    if(key && key.startsWith('berezhany')) keys.push(key);
   }
   keys.forEach(key=>localStorage.removeItem(key));
   localStorage.setItem(marker,'1');
  }
 }catch(e){}
})();
</script>

<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Бережани — Зелено-м’ятна</title>
<style>
:root{--ink:#20153f;--muted:#71688b;--pink:#ff4f9a;--purple:#7047ff;--blue:#36b9ff;--lime:#c9ff57;--orange:#ff9f43}
*{box-sizing:border-box}body{margin:0;background:radial-gradient(ellipse at top,#35265d 0%,#171323 58%,#09080e 100%);color:var(--ink);font:15px/1.35 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
.phone{max-width:430px;min-height:100vh;margin:auto;background:#e7e5ed;position:relative;overflow:hidden;padding-bottom:92px}
.top{padding:24px 20px 18px;background:linear-gradient(135deg,#3f8069 0%,#5b9b80 100%);color:white;border-radius:0 0 30px 30px;position:relative;overflow:hidden}
.top:after{content:"";position:absolute;width:190px;height:190px;border-radius:50%;background:#ffffff20;right:-58px;top:-64px}
.topline{display:flex;justify-content:space-between;align-items:center;position:relative;z-index:1}
.logo{font-weight:900;letter-spacing:.3px;font-size:17px}.season{font-size:11px;font-weight:800;background:#ffffff28;border:1px solid #ffffff40;padding:7px 10px;border-radius:99px}
.greeting{margin-top:25px;font-size:13px;opacity:.86}.hero{display:flex;align-items:center;gap:12px;margin-top:5px;position:relative;z-index:1}
.avatar{width:76px;height:76px;border-radius:24px;background:linear-gradient(145deg,#b9dfca,#83c09d);display:grid;place-items:center;font-size:43px;box-shadow:0 8px 0 #5427b344;border:3px solid #ffffff75}
.name{font-size:25px;font-weight:900;letter-spacing:-.5px}.street{display:inline-flex;margin-top:5px;background:#ffffff25;padding:5px 9px;border-radius:99px;font-size:12px;font-weight:700}
.levelrow{display:flex;justify-content:space-between;margin-top:19px;font-size:12px;font-weight:800}.bar{height:9px;background:#ffffff38;border-radius:99px;margin-top:7px;overflow:hidden}.bar span{display:block;width:0%;height:100%;background:var(--lime);border-radius:99px}
.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:9px;padding:16px 16px 4px}
.stat{background:#d9e5dc;border-radius:18px;padding:13px 10px;box-shadow:0 5px 16px #4630800b;border:1px solid #d9d5e3}
.stat .emoji{font-size:20px}.stat strong{display:block;font-size:20px;font-weight:900;margin-top:4px}.stat small{font-size:11px;color:var(--muted);font-weight:700}
.section{padding:17px 17px 0}.sectionhead{display:flex;justify-content:space-between;align-items:center;margin-bottom:11px}.sectionhead h2{margin:0;font-size:18px;font-weight:900;letter-spacing:-.3px}.more{font-size:12px;color:var(--purple);font-weight:800}
.daily{background:linear-gradient(110deg,#dcebe0,#c8e1d0);border-radius:22px;padding:16px;display:flex;gap:12px;align-items:center;box-shadow:0 7px 0 #e9b94c55}
.dailyicon{width:49px;height:49px;background:#eef5ef;border-radius:16px;display:grid;place-items:center;font-size:26px;flex-shrink:0}.daily h3{margin:0 0 3px;font-size:15px;font-weight:900}.daily p{margin:0;color:#526e5b;font-size:12px}.reward{margin-left:auto;align-self:flex-start;background:#eef5ef;padding:6px 8px;border-radius:10px;font-weight:900;font-size:12px;white-space:nowrap}
.streetcard{background:linear-gradient(135deg,#3f8069,#5b9b80);color:white;border-radius:23px;padding:16px;position:relative;overflow:hidden}
.streetcard:after{content:"";position:absolute;width:130px;height:130px;background:#ffffff15;border-radius:50%;right:-24px;top:-30px}
.streettop{display:flex;justify-content:space-between;align-items:center;position:relative;z-index:1}.streettop b{font-size:17px}.pill{font-size:11px;font-weight:800;background:#ffffff28;padding:6px 9px;border-radius:99px}
.streetbottom{display:flex;align-items:end;justify-content:space-between;margin-top:17px;position:relative;z-index:1}.streetbottom strong{font-size:28px;font-weight:900}.streetbottom small{display:block;font-size:11px;opacity:.8}.miniavatars{display:flex}.miniavatars span{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:#aed4bc;border:2px solid #6c42f4;margin-left:-5px;font-size:14px}
.ranklist{background:#d9e5dc;border-radius:20px;padding:5px 13px;border:1px solid #d9d5e3}
.rank{display:flex;align-items:center;gap:10px;padding:11px 0;border-bottom:1px solid #dedbe6}.rank:last-child{border:0}.place{width:24px;font-weight:900;color:#8a80a9}.crest{width:37px;height:37px;border-radius:13px;display:grid;place-items:center;font-size:19px}.rankname{font-weight:850;font-size:13px}.rankmeta{font-size:11px;color:var(--muted);margin-top:2px}.points{margin-left:auto;font-weight:900;font-size:13px}
nav{position:fixed;bottom:0;left:50%;transform:translateX(-50%);width:min(430px,100%);background:rgba(218,232,220,.72);-webkit-backdrop-filter:blur(22px) saturate(155%);backdrop-filter:blur(22px) saturate(155%);display:flex;justify-content:space-around;align-items:center;padding:10px 8px calc(10px + env(safe-area-inset-bottom));box-shadow:0 -10px 32px rgba(49,77,57,.12),inset 0 1px 0 rgba(255,255,255,.72);border-top:1px solid rgba(255,255,255,.68);z-index:5}
nav button{border:1px solid transparent;background:transparent;color:#809386;cursor:pointer;font:700 10px system-ui;display:flex;flex-direction:column;align-items:center;gap:4px;min-width:55px;padding:6px 8px;border-radius:15px;transition:background .18s ease,transform .18s ease,color .18s ease}nav button span{font-size:22px;filter:drop-shadow(0 1px 1px rgba(255,255,255,.35))}nav button.active{color:#426d50;background:rgba(255,255,255,.58);border-color:rgba(255,255,255,.78);box-shadow:0 4px 12px rgba(61,91,68,.10),inset 0 1px 0 rgba(255,255,255,.85);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}
.toast{position:fixed;left:50%;bottom:88px;transform:translateX(-50%);background:#241744;color:#fff;padding:11px 16px;border-radius:14px;font-size:12px;font-weight:800;box-shadow:0 8px 25px #0005;z-index:8;opacity:0;pointer-events:none;transition:opacity .2s;white-space:nowrap}.toast.show{opacity:1}\n.notice{font-size:11px;color:#a49bbd;text-align:center;padding:17px 20px 4px}

.toast{position:fixed;left:50%;bottom:90px;transform:translateX(-50%);background:#315f4d;color:#fff;padding:11px 16px;border-radius:14px;font-size:12px;font-weight:800;box-shadow:0 8px 25px #0003;z-index:8;opacity:0;pointer-events:none;transition:opacity .2s;white-space:nowrap}.toast.show{opacity:1}
.action{border:0;background:#3f8069;color:white;border-radius:12px;padding:10px 14px;font:800 12px system-ui;cursor:pointer;margin-top:10px}.taskrow{display:flex;align-items:center;gap:12px;padding:14px;background:#f0f5f0;border-radius:17px;margin-bottom:9px}.taskrow .taskico{font-size:25px}.taskrow .taskcopy{flex:1}.taskrow b{display:block;font-size:14px}.taskrow small{color:#526e5b;font-size:11px}.panel{background:#f0f5f0;border:1px solid #d9e5dc;border-radius:20px;padding:16px;margin-bottom:12px}.panel h3{margin:0 0 8px;font-size:17px}.panel p{margin:0;color:#526e5b;font-size:12px}

.home-duo{display:grid;grid-template-columns:1fr 1.25fr;gap:10px}.streak,.progressbox{background:#f0f5f0;border:1px solid #d9e5dc;border-radius:18px;padding:13px}.streak{display:flex;flex-direction:column;align-items:flex-start}.streakicon{font-size:24px}.streak b{font-size:20px;font-weight:900;margin-top:3px}.streak small,.progressbox small{font-size:10px;color:#526e5b}.streak .action{font-size:10px;padding:8px 10px;margin-top:9px}.progresshead{display:flex;justify-content:space-between;font-size:12px;margin:3px 0 10px}.progresshead strong{color:#3f8069}.progressbar,.eventbar{height:8px;background:#d5e5d8;border-radius:99px;overflow:hidden}.progressbar span{display:block;width:40%;height:100%;background:#5b9b80;border-radius:99px}.progressreward{font-size:11px;font-weight:900;color:#3f8069;margin-top:8px}.eventcard{display:flex;gap:12px;background:linear-gradient(110deg,#dcebe0,#c8e1d0);border-radius:20px;padding:15px;border:1px solid #c6dccd}.eventmark{width:43px;height:43px;display:grid;place-items:center;background:#edf5ef;border-radius:14px;font-size:24px;flex-shrink:0}.eventcopy{flex:1}.eventcopy b{font-size:15px}.eventcopy p{font-size:12px;color:#526e5b;margin:5px 0 10px}.eventcopy small{font-size:10px;color:#526e5b}.eventbar{margin-bottom:5px}.eventbar span{display:block;width:64%;height:100%;background:#5b9b80;border-radius:99px}.achievement{display:flex;align-items:center;gap:12px;background:#f0f5f0;border:1px solid #d9e5dc;border-radius:18px;padding:13px}.achicon{width:44px;height:44px;background:#dcebe0;border-radius:14px;display:grid;place-items:center;font-size:24px}.achievement b{display:block;font-size:13px}.achievement small{display:block;font-size:11px;color:#526e5b;margin-top:3px}.achcheck{margin-left:auto;color:#3f8069;font-weight:900;font-size:18px}.more[data-link]{cursor:pointer}

.questhero{background:linear-gradient(135deg,#3f8069,#5b9b80);color:white;border-radius:22px;padding:17px;box-shadow:0 7px 0 #2e6d5540}.questhero-top,.questhero-foot{display:flex;justify-content:space-between;align-items:center}.questtag{font-size:10px;font-weight:900;letter-spacing:.6px;background:#ffffff25;padding:6px 9px;border-radius:99px}.questtimer{font-size:11px;font-weight:800}.questhero h3{font-size:22px;line-height:1.12;margin:16px 0 8px;font-weight:950;letter-spacing:-.4px}.questhero p{font-size:12px;line-height:1.45;color:#e7f3ea;margin:0 0 15px}.questhero-foot{font-size:11px;font-weight:800;margin-bottom:7px}.questhero-bar{height:8px;border-radius:99px;background:#ffffff38;overflow:hidden;margin-bottom:8px}.questhero-bar span{display:block;width:40%;height:100%;background:#d1e6a6;border-radius:99px}.questhero>small{font-size:10px;color:#e7f3ea}.questtabs{display:flex;gap:7px;margin:16px 0 12px;background:#d9e5dc;padding:5px;border-radius:14px}.questtab{flex:1;border:0;border-radius:10px;padding:9px 5px;background:transparent;color:#526e5b;font:800 11px system-ui;cursor:pointer}.questtab span{background:#c2d6c7;padding:2px 6px;border-radius:99px;margin-left:3px}.questtab.active{background:#f0f5f0;color:#3f8069;box-shadow:0 2px 5px #234c3510}.questlist[hidden]{display:none}.questitem{display:flex;gap:10px;align-items:center;background:#f0f5f0;border:1px solid #d9e5dc;border-radius:17px;padding:12px;margin-bottom:9px}.questico{width:39px;height:39px;display:grid;place-items:center;border-radius:13px;background:#dcebe0;font-size:21px;flex-shrink:0}.questbody{flex:1;min-width:0}.questbody b{font-size:12px;display:block}.questbody small{font-size:10px;color:#526e5b;display:block;margin:3px 0 7px}.questprogress{height:6px;background:#d5e5d8;border-radius:99px;overflow:hidden}.questprogress span{display:block;height:100%;background:#5b9b80;border-radius:99px}.questfoot{display:flex;justify-content:space-between;font-size:10px;color:#526e5b;margin-top:5px}.questfoot strong{color:#3f8069}.questclaim{border:0;border-radius:10px;background:#3f8069;color:white;font:800 10px system-ui;padding:9px 10px;cursor:pointer;flex-shrink:0}.questclaim:disabled{background:#b7cbbd;color:#526e5b}.questbonus{display:flex;align-items:center;gap:10px;background:#dcebe0;border:1px dashed #8eb9a0;border-radius:16px;padding:12px}.bonusicon{width:38px;height:38px;display:grid;place-items:center;background:#eef5ef;border-radius:12px;font-size:21px}.questbonus div:nth-child(2){flex:1}.questbonus b{font-size:12px;display:block}.questbonus small{font-size:10px;color:#526e5b}.questbonus>strong{font-size:11px;color:#3f8069;white-space:nowrap}

.cityhero{background:linear-gradient(145deg,#dce9df,#c8dbce);border:1px solid #b8cdbd;border-radius:22px;padding:20px;color:#294c3a;margin-bottom:18px;overflow:hidden}
.cityhero-label{font-size:10px;letter-spacing:1.5px;font-weight:900;color:#668c73}.cityhero h3{font-size:25px;line-height:1.08;margin:9px 0}.cityhero p{font-size:12px;line-height:1.5;color:#587362;margin:0 0 17px;max-width:270px}.cityhero-stats{display:flex;gap:0;border-top:1px solid #b5cdbb;padding-top:12px}.cityhero-stats div{flex:1;display:flex;flex-direction:column;gap:3px}.cityhero-stats b{font-size:16px}.cityhero-stats small{font-size:10px;color:#678371}
.citysectionhead{display:flex;align-items:center;justify-content:space-between;margin:20px 2px 10px}.citysectionhead h3{font-size:15px;margin:0;color:#314c3c}.citysectionhead span{font-size:10px;color:#829386}
.cityownstreet{background:#f0f4ef;border:1px solid #d8e2d8;border-radius:18px;padding:14px;margin-bottom:16px}.cityown-top{display:flex;align-items:center;gap:10px}.citystreet-symbol{width:40px;height:40px;border-radius:13px;background:#dce9df;display:grid;place-items:center;font-size:22px;color:#4e7a5d}.cityown-top div:nth-child(2){display:flex;flex:1;flex-direction:column;gap:3px}.cityown-top b{font-size:14px;color:#314b3b}.cityown-top small{font-size:10px;color:#829386}.citybadge{background:#dce9df;color:#4d785b;font-size:11px;font-weight:800;padding:6px 9px;border-radius:9px}.citystreet-metrics{display:flex;padding:14px 0 11px;margin-top:12px;border-top:1px solid #dfe7df;border-bottom:1px solid #dfe7df}.citystreet-metrics div{flex:1;display:flex;flex-direction:column;gap:3px}.citystreet-metrics b{font-size:15px;color:#314b3b}.citystreet-metrics small{font-size:10px;color:#829386}.cityfund{display:flex;justify-content:space-between;padding:12px 0;font-size:11px;color:#687d6d}.cityfund b{color:#4f795d}.citywidebtn{width:100%;border:0;border-radius:12px;background:#dce9df;color:#426c50;font-weight:800;font-size:12px;padding:12px;display:flex;justify-content:space-between;cursor:pointer}.citywidebtn span{font-size:16px}
.street-contributors{margin:12px 0 15px;padding:14px;background:linear-gradient(145deg,#f5faf5,#eaf3eb);border:1px solid #dce8dd;border-radius:17px;color:#365440}
.contributors-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px}
.contributors-head>div{display:flex;flex-direction:column;gap:4px}.contributors-head b{font-size:13px}.contributors-head small{font-size:10px;color:#7b927f}
.contributors-head>span{font-size:9px;font-weight:900;letter-spacing:.7px;background:#d7eadb;color:#4f815d;border-radius:8px;padding:6px 8px}
.contributors-list{display:flex;flex-direction:column;gap:7px}
.contributor-row{display:flex;align-items:center;gap:9px;padding:9px 10px;background:rgba(255,255,255,.7);border:1px solid rgba(211,226,214,.8);border-radius:12px}
.contributor-row.me{background:#e0f1e3;border-color:#a9d2b0}
.contributor-place{width:19px;font-size:11px;font-weight:900;color:#8a9c8c;text-align:center}
.contributor-avatar{width:30px;height:30px;display:grid;place-items:center;background:#e5eee6;border-radius:10px;font-size:15px}
.contributor-info{flex:1;display:flex;flex-direction:column;gap:3px}.contributor-info b{font-size:11px}.contributor-info small{font-size:9px;color:#849487}
.contributor-amount{font-size:11px;font-weight:900;color:#4f875e;white-space:nowrap}
.contributors-foot{font-size:9px;color:#839486;margin-top:9px;line-height:1.4}
body[data-theme="blue"] #view .street-contributors{background:linear-gradient(145deg,#f2f8fc,#e5f0f7);border-color:#d5e5ef;color:#3e6076}
body[data-theme="pink"] #view .street-contributors{background:linear-gradient(145deg,#fbf5f9,#f2e5ee);border-color:#ead8e5;color:#76566b}
.citystreet-list{background:#f0f4ef;border:1px solid #dce5dc;border-radius:16px;padding:3px 12px}.citystreet-row{display:flex;align-items:center;gap:9px;padding:12px 0;border-bottom:1px solid #e0e8e0}.citystreet-row:last-child{border-bottom:0}.cityrank{font-size:11px;font-weight:800;color:#8a9b8d;width:12px}.citydot{width:9px;height:9px;border-radius:50%}.citydot.blue{background:#7da5bd}.citydot.purple{background:#9b91bb}.citydot.green{background:#78a786}.citydot.amber{background:#c5a56e}.citystreet-row div{flex:1;display:flex;flex-direction:column;gap:3px}.citystreet-row b{font-size:12px;color:#3d5545}.citystreet-row small{font-size:10px;color:#87978a}.citystreet-row strong{font-size:10px;color:#6d9a79}.citystreet-row em{font-style:normal;font-size:8px;background:#dce9df;color:#5c8869;padding:3px 5px;border-radius:5px;margin-left:4px}
.cityactivity{display:flex;align-items:center;gap:10px;background:#f0f4ef;border:1px solid #dce5dc;border-radius:15px;padding:12px;margin-bottom:9px}.cityactivity-icon{width:38px;height:38px;border-radius:12px;background:#e0eae1;display:grid;place-items:center;font-size:20px}.cityactivity>div:nth-child(2){flex:1;display:flex;flex-direction:column;gap:4px}.cityactivity b{font-size:12px;color:#3d5545}.cityactivity small{font-size:10px;color:#87978a}.cityactivity-reward{font-size:9px;color:#6d9a79;font-weight:700}.cityactivity button{border:0;border-radius:9px;background:#dce9df;color:#4e785c;font-size:10px;font-weight:800;padding:9px;cursor:pointer}.citynote{font-size:10px;color:#91a095;line-height:1.4;margin:15px 3px}

.rankhero{background:linear-gradient(145deg,#dce9df,#c7dacd);border:1px solid #b8cdbd;border-radius:22px;padding:20px;color:#294c3a;margin-bottom:16px}.rankhero-kicker{font-size:10px;letter-spacing:1.5px;font-weight:900;color:#668c73}.rankhero h3{font-size:25px;line-height:1.08;margin:9px 0}.rankhero p{font-size:12px;line-height:1.5;color:#587362;margin:0 0 17px;max-width:270px}.rankhero-bottom{display:flex;justify-content:space-between;border-top:1px solid #b5cdbb;padding-top:12px;font-size:11px;color:#678371}.rankhero-bottom b{font-size:13px;color:#345640}.rankmode{display:flex;background:#e4ebe4;border-radius:13px;padding:4px;margin-bottom:16px;gap:4px}.rankmode-btn{flex:1;border:0;background:transparent;border-radius:10px;padding:11px;font-size:12px;font-weight:800;color:#829386;cursor:pointer}.rankmode-btn.active{background:#f8faf7;color:#426c50;box-shadow:0 2px 7px #b7c6b733}.rankfilter{display:flex;justify-content:space-between;align-items:center;margin:0 2px 9px;font-size:12px;font-weight:800;color:#405746}.ranklive{font-size:8px;letter-spacing:.4px;color:#7ba087;font-weight:800}.ranklist-new{background:#f0f4ef;border:1px solid #dce5dc;border-radius:17px;padding:3px 12px}.rankrow-new{display:flex;align-items:center;gap:9px;padding:13px 0;border-bottom:1px solid #e0e8e0}.rankrow-new:last-child{border-bottom:0}.rankrow-new.you{background:#e5eee5;margin:0 -8px;padding:13px 8px;border-radius:10px}.ranknum{width:20px;text-align:center;font-size:12px;font-weight:900;color:#8a9b8d}.ranknum.gold{color:#bd9950}.ranknum.silver{color:#8b9ba5}.ranknum.bronze{color:#b88763}.rankemblem{width:35px;height:35px;border-radius:11px;background:#e3ebe3;display:grid;place-items:center;font-size:18px}.rankwho{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px}.rankwho b{font-size:12px;color:#3d5545}.rankwho small{font-size:9px;color:#87978a;white-space:normal}.rankwho em{font-style:normal;font-size:8px;background:#d0e2d3;color:#5c8869;padding:3px 5px;border-radius:5px;margin-left:4px}.rankscore{text-align:right;display:flex;flex-direction:column;gap:2px}.rankscore b{font-size:13px;color:#405746}.rankscore small{font-size:9px;color:#87978a}.rankpersonal{display:flex;align-items:center;gap:10px;background:#e3ece3;border:1px solid #d1e0d2;border-radius:15px;padding:13px;margin-top:13px}.rankpersonal-icon{width:36px;height:36px;border-radius:11px;background:#d2e3d4;display:grid;place-items:center;font-size:18px}.rankpersonal>div:nth-child(2){flex:1;display:flex;flex-direction:column;gap:4px}.rankpersonal b{font-size:12px;color:#405746}.rankpersonal small{font-size:10px;color:#809183}.rankpersonal strong{font-size:13px;color:#659371}.ranknote{font-size:10px;color:#91a095;line-height:1.4;margin:14px 3px}

.starshop-hero{background:linear-gradient(145deg,#dce9df,#c7dacd);border:1px solid #b8cdbd;border-radius:22px;padding:19px;color:#294c3a;margin-bottom:19px}.starshop-tag{font-size:10px;letter-spacing:1.4px;font-weight:900;color:#668c73}.starshop-hero h3{font-size:24px;line-height:1.1;margin:9px 0}.starshop-hero p{font-size:12px;line-height:1.5;color:#587362;margin:0 0 15px}.starshop-note{border-top:1px solid #b5cdbb;padding-top:11px;font-size:10px;color:#678371}.starshop-head{display:flex;align-items:center;justify-content:space-between;margin:19px 2px 10px}.starshop-head h3{font-size:15px;margin:0;color:#314c3c}.starshop-head span{font-size:10px;color:#829386}.starproduct{display:flex;gap:11px;padding:14px;background:#f0f4ef;border:1px solid #dce5dc;border-radius:16px;margin-bottom:10px}.starproduct-icon{width:42px;height:42px;flex:0 0 42px;border-radius:13px;background:#e0eae1;display:grid;place-items:center;font-size:21px}.starproduct-body{flex:1;min-width:0}.starproduct-body>b{display:block;font-size:13px;color:#3d5545;margin:1px 0 5px}.starproduct-body>small{display:block;font-size:10px;line-height:1.45;color:#87978a}.starproduct-foot{display:flex;align-items:center;justify-content:space-between;margin-top:12px}.starprice{font-size:13px;font-weight:900;color:#6b8d69}.starproduct-foot button{border:0;border-radius:10px;background:#dce9df;color:#4e785c;font-size:11px;font-weight:900;padding:10px 15px;cursor:pointer}.starproduct-foot button:disabled{opacity:.7}.starshop-footer{display:flex;gap:10px;align-items:flex-start;background:#e6eee6;border:1px solid #d6e2d6;border-radius:14px;padding:12px;margin-top:15px}.starshop-footer>span{font-size:20px}.starshop-footer div{display:flex;flex-direction:column;gap:4px}.starshop-footer b{font-size:10px;color:#597760}.starshop-footer small{font-size:9px;line-height:1.4;color:#829386}

/* Smooth, calm micro-interactions */
:root{scroll-behavior:smooth}
*{ -webkit-tap-highlight-color:transparent }
button,.nav-item,.navbtn,.tab,.rankmode-btn,.tasktab,.category-tab{
  transition:background-color .28s ease,color .28s ease,border-color .28s ease,
  box-shadow .32s cubic-bezier(.2,.75,.25,1),transform .32s cubic-bezier(.2,.75,.25,1),
  opacity .28s ease,filter .32s ease;
}
button:active,.nav-item:active,.navbtn:active,.tab:active,.tasktab:active,.category-tab:active{
  transform:scale(.965);
}
button{touch-action:manipulation}
.card,.stat-card,.quest-card,.street-card,.event-card,.achievement-card,.rankrow-new,
.starproduct,.cityactivity,.rankpersonal,.rankhero,.top,.bottom-nav{
  transition:transform .42s cubic-bezier(.22,.8,.22,1),box-shadow .42s ease,
  background-color .35s ease,border-color .35s ease;
}
@media (hover:hover){
  .card:hover,.stat-card:hover,.quest-card:hover,.street-card:hover,.event-card:hover,
  .achievement-card:hover,.starproduct:hover,.cityactivity:hover{
    transform:translateY(-2px);
    box-shadow:0 10px 24px rgba(64,96,72,.09);
  }
  button:hover{filter:brightness(1.025)}
}
.page,.screen,.content,.main-content{
  animation:softPageIn .42s cubic-bezier(.2,.75,.25,1) both;
}
@keyframes softPageIn{
  from{opacity:0;transform:translateY(7px);filter:blur(1.5px)}
  to{opacity:1;transform:translateY(0);filter:blur(0)}
}
.bottom-nav{
  transition:background .4s ease,box-shadow .4s ease,backdrop-filter .4s ease;
}
.bottom-nav button,.bottom-nav a{
  transition:transform .35s cubic-bezier(.2,.8,.2,1),background .35s ease,
  color .35s ease,box-shadow .35s ease;
}
.bottom-nav button:active,.bottom-nav a:active{transform:scale(.94)}
.progress,.progress-fill,.xp-fill,.bar-fill,.task-progress-fill{
  transition:width .8s cubic-bezier(.22,.8,.22,1),transform .6s ease;
}
@media(prefers-reduced-motion:reduce){
  *,*::before,*::after{
    animation-duration:.01ms!important;animation-iteration-count:1!important;
    transition-duration:.01ms!important;scroll-behavior:auto!important;
  }
}


/* Theme picker + coordinated palettes */
.top-actions{display:flex;align-items:center;gap:7px}
.theme-open{border:1px solid #ffffff45;background:#ffffff20;color:#fff;border-radius:99px;padding:7px 10px;font:800 10px system-ui;cursor:pointer;backdrop-filter:blur(10px)}
.theme-picker[hidden]{display:none}
.theme-picker{position:fixed;inset:0;z-index:20;display:grid;place-items:center;padding:18px}
.theme-backdrop{position:absolute;inset:0;background:rgba(9,15,12,.58);backdrop-filter:blur(7px);animation:themeFade .22s ease both}
.theme-panel{position:relative;width:min(100%,370px);border-radius:25px;background:#edf3ed;border:1px solid #ffffffb8;padding:21px;box-shadow:0 25px 70px #0005;animation:themePop .34s cubic-bezier(.2,.8,.2,1) both;color:#334b3a}
.theme-panel-head{display:flex;align-items:center;justify-content:space-between}
.theme-panel-head small{font-size:9px;letter-spacing:1.5px;font-weight:900;color:#7e9a83}
.theme-panel h3{font-size:22px;margin:5px 0 0;letter-spacing:-.5px}
.theme-panel p{font-size:11px;line-height:1.5;color:#7b8d7e;margin:11px 0 16px}
.theme-close{border:0;border-radius:12px;background:#dce8dd;color:#63816a;width:34px;height:34px;font-size:15px;cursor:pointer}
.theme-options{display:grid;gap:9px}
.theme-option{width:100%;display:flex;align-items:center;gap:12px;text-align:left;padding:12px;border:1px solid #d8e4d9;background:#f7faf6;border-radius:16px;color:#425847;cursor:pointer}
.theme-option>span:nth-child(2){display:flex;flex-direction:column;gap:3px;flex:1}
.theme-option b{font-size:13px}.theme-option small{font-size:10px;color:#8b9b8d}
.theme-swatch{width:39px;height:39px;border-radius:13px;box-shadow:inset 0 1px 0 #ffffff8a}
.green-swatch{background:linear-gradient(145deg,#a9d3b6,#528c6c)}
.blue-swatch{background:linear-gradient(145deg,#b4d9ee,#538eb9)}
.pink-swatch{background:linear-gradient(145deg,#f2c2d8,#bb719b)}
.theme-check{opacity:0;color:#5f956c;font-weight:900}
.theme-option.selected{border-color:#8db89a;background:#e7f0e7;box-shadow:0 0 0 2px #b8d7bd55}
.theme-option.selected .theme-check{opacity:1}
.theme-foot{text-align:center;margin-top:15px;font-size:10px;color:#8a9b8c}
@keyframes themeFade{from{opacity:0}to{opacity:1}}
@keyframes themePop{from{opacity:0;transform:translateY(12px) scale(.97)}to{opacity:1;transform:translateY(0) scale(1)}}
body[data-theme="blue"] .top,body[data-theme="blue"] .streetcard{background:linear-gradient(135deg,#477fa5,#639fc1)!important}
body[data-theme="blue"] .phone{background:#e6edf2}
body[data-theme="blue"] .stat,body[data-theme="blue"] .ranklist{background:#d8e5ed;border-color:#d1dfe9}
body[data-theme="blue"] .daily{background:linear-gradient(110deg,#dcebf4,#c6deed)}
body[data-theme="blue"] nav{background:rgba(211,229,240,.75);box-shadow:0 -10px 32px rgba(50,91,122,.12),inset 0 1px 0 #ffffffbb}
body[data-theme="blue"] nav button.active{color:#416f91}
body[data-theme="blue"] .more{color:#4e8db8}
body[data-theme="blue"] .rankhero,body[data-theme="blue"] .starshop-hero{background:linear-gradient(145deg,#dcebf4,#c6deed);border-color:#b8d1e2;color:#294d65}
body[data-theme="blue"] .rankmode-btn.active{color:#416f91}
body[data-theme="blue"] .theme-panel{background:#eaf2f7;color:#35536a}
body[data-theme="blue"] .theme-option.selected{border-color:#87b5d3;background:#e1edf5}
body[data-theme="blue"] .theme-check{color:#528db5}
body[data-theme="pink"] .top,body[data-theme="pink"] .streetcard{background:linear-gradient(135deg,#a96b91,#c184a7)!important}
body[data-theme="pink"] .phone{background:#f0e7ed}
body[data-theme="pink"] .stat,body[data-theme="pink"] .ranklist{background:#e9dce6;border-color:#e2d2df}
body[data-theme="pink"] .daily{background:linear-gradient(110deg,#f2e0eb,#e7cddd)}
body[data-theme="pink"] nav{background:rgba(236,218,232,.76);box-shadow:0 -10px 32px rgba(117,65,96,.12),inset 0 1px 0 #ffffffbb}
body[data-theme="pink"] nav button.active{color:#9b5c82}
body[data-theme="pink"] .more{color:#b16d98}
body[data-theme="pink"] .rankhero,body[data-theme="pink"] .starshop-hero{background:linear-gradient(145deg,#f2e0eb,#e7cddd);border-color:#dfc5d8;color:#67445b}
body[data-theme="pink"] .rankmode-btn.active{color:#9b5c82}
body[data-theme="pink"] .theme-panel{background:#f5eaf1;color:#69475d}
body[data-theme="pink"] .theme-option.selected{border-color:#d4a2c2;background:#f0dfeb}
body[data-theme="pink"] .theme-check{color:#b16d98}

/* Full palette coverage: cards, quest controls, city actions and progress */
body[data-theme="blue"] .questitem,body[data-theme="blue"] .cityownstreet,
body[data-theme="blue"] .ranklist-new,body[data-theme="blue"] .progressbox,
body[data-theme="blue"] .streak,body[data-theme="blue"] .starproduct,
body[data-theme="blue"] .rankpersonal,body[data-theme="blue"] .cityactivity{
 background:#eaf1f5!important;border-color:#d3e2ec!important;color:#45657a!important}
body[data-theme="blue"] .questclaim{background:#538eb9!important;color:#fff!important}
body[data-theme="blue"] .questtab.active,body[data-theme="blue"] .rankmode-btn.active{
 background:#f5f9fc!important;color:#477fa5!important}
body[data-theme="blue"] .questtab span{background:#d0e3ef!important;color:#477fa5!important}
body[data-theme="blue"] .citywidebtn,body[data-theme="blue"] .starproduct-foot button,
body[data-theme="blue"] .cityactivity button{background:#d3e5f0!important;color:#477fa5!important}
body[data-theme="blue"] .progressbar,body[data-theme="blue"] .eventbar{background:#d1e2ed!important}
body[data-theme="blue"] .progressbar span,body[data-theme="blue"] .eventbar span{background:#639fc1!important}
body[data-theme="blue"] .reward,body[data-theme="blue"] .dailyicon,
body[data-theme="blue"] .starproduct-icon{background:#f3f8fb!important;color:#477fa5!important}
body[data-theme="blue"] .questbonus>strong,body[data-theme="blue"] .rankpersonal strong,
body[data-theme="blue"] .cityfund b{color:#538eb9!important}
body[data-theme="blue"] .questhero{background:linear-gradient(135deg,#477fa5,#639fc1)!important}
body[data-theme="blue"] .questhero-bar span{background:#c5e2f3!important}
body[data-theme="blue"] .eventcard{background:linear-gradient(110deg,#dcebf4,#c6deed)!important;border-color:#c6dce9!important}
body[data-theme="blue"] .cityhero{background:linear-gradient(135deg,#477fa5,#639fc1)!important}
body[data-theme="blue"] .citybadge{background:#d6e7f1!important;color:#477fa5!important}
body[data-theme="blue"] .citydot.green{background:#639fc1!important}
body[data-theme="blue"] .theme-open{background:#ffffff25}
body[data-theme="pink"] .questitem,body[data-theme="pink"] .cityownstreet,
body[data-theme="pink"] .ranklist-new,body[data-theme="pink"] .progressbox,
body[data-theme="pink"] .streak,body[data-theme="pink"] .starproduct,
body[data-theme="pink"] .rankpersonal,body[data-theme="pink"] .cityactivity{
 background:#f5eaf1!important;border-color:#e6d4e1!important;color:#78566d!important}
body[data-theme="pink"] .questclaim{background:#b779a0!important;color:#fff!important}
body[data-theme="pink"] .questtab.active,body[data-theme="pink"] .rankmode-btn.active{
 background:#fbf5f9!important;color:#a96b91!important}
body[data-theme="pink"] .questtab span{background:#e8cfe0!important;color:#a96b91!important}
body[data-theme="pink"] .citywidebtn,body[data-theme="pink"] .starproduct-foot button,
body[data-theme="pink"] .cityactivity button{background:#e8d2e1!important;color:#a96b91!important}
body[data-theme="pink"] .progressbar,body[data-theme="pink"] .eventbar{background:#e8d4e2!important}
body[data-theme="pink"] .progressbar span,body[data-theme="pink"] .eventbar span{background:#c184a7!important}
body[data-theme="pink"] .reward,body[data-theme="pink"] .dailyicon,
body[data-theme="pink"] .starproduct-icon{background:#fbf4f9!important;color:#a96b91!important}
body[data-theme="pink"] .questbonus>strong,body[data-theme="pink"] .rankpersonal strong,
body[data-theme="pink"] .cityfund b{color:#b779a0!important}
body[data-theme="pink"] .questhero{background:linear-gradient(135deg,#a96b91,#c184a7)!important}
body[data-theme="pink"] .questhero-bar span{background:#f3d5e7!important}
body[data-theme="pink"] .eventcard{background:linear-gradient(110deg,#f2e0eb,#e7cddd)!important;border-color:#e3cddd!important}
body[data-theme="pink"] .cityhero{background:linear-gradient(135deg,#a96b91,#c184a7)!important}
body[data-theme="pink"] .citybadge{background:#ead6e4!important;color:#a96b91!important}
body[data-theme="pink"] .citydot.green{background:#c184a7!important}
body[data-theme="blue"] .rankrow-new.you{background:#dceaf3!important}
body[data-theme="pink"] .rankrow-new.you{background:#eedde9!important}
body[data-theme="blue"] .rankemblem,body[data-theme="blue"] .rankpersonal-icon{background:#d7e7f1!important}
body[data-theme="pink"] .rankemblem,body[data-theme="pink"] .rankpersonal-icon{background:#ead5e3!important}

/* Readability pass: stronger text contrast across every color theme */
body[data-theme="blue"] #view,
body[data-theme="pink"] #view{color:#263b49}
body[data-theme="blue"] #view h2,body[data-theme="blue"] #view h3,
body[data-theme="blue"] #view b,body[data-theme="blue"] #view strong,
body[data-theme="blue"] #view .rankname,body[data-theme="blue"] #view .rankwho b,
body[data-theme="blue"] #view .rankscore b,body[data-theme="blue"] #view .cityactivity b,
body[data-theme="blue"] #view .starproduct-body>b,
body[data-theme="pink"] #view h2,body[data-theme="pink"] #view h3,
body[data-theme="pink"] #view b,body[data-theme="pink"] #view strong,
body[data-theme="pink"] #view .rankname,body[data-theme="pink"] #view .rankwho b,
body[data-theme="pink"] #view .rankscore b,body[data-theme="pink"] #view .cityactivity b,
body[data-theme="pink"] #view .starproduct-body>b{color:#263b49!important}
body[data-theme="blue"] #view p,body[data-theme="blue"] #view small,
body[data-theme="blue"] #view .rankmeta,body[data-theme="blue"] #view .rankwho small,
body[data-theme="blue"] #view .citynote,body[data-theme="blue"] #view .cityactivity small,
body[data-theme="blue"] #view .starproduct-body>small,
body[data-theme="blue"] #view .ranknote,body[data-theme="blue"] #view .rankpersonal small,
body[data-theme="pink"] #view p,body[data-theme="pink"] #view small,
body[data-theme="pink"] #view .rankmeta,body[data-theme="pink"] #view .rankwho small,
body[data-theme="pink"] #view .citynote,body[data-theme="pink"] #view .cityactivity small,
body[data-theme="pink"] #view .starproduct-body>small,
body[data-theme="pink"] #view .ranknote,body[data-theme="pink"] #view .rankpersonal small{
 color:#596b72!important}
body[data-theme="blue"] #view .more{color:#285f83!important}
body[data-theme="pink"] #view .more{color:#88496f!important}
body[data-theme="blue"] #view .questtab,body[data-theme="blue"] #view .rankmode-btn,
body[data-theme="blue"] #view .ranknum{color:#476477!important}
body[data-theme="pink"] #view .questtab,body[data-theme="pink"] #view .rankmode-btn,
body[data-theme="pink"] #view .ranknum{color:#76566b!important}
body[data-theme="blue"] #view .questtab.active{color:#285f83!important}
body[data-theme="pink"] #view .questtab.active{color:#88496f!important}
body[data-theme="blue"] #view .rankpersonal strong{color:#285f83!important}
body[data-theme="pink"] #view .rankpersonal strong{color:#88496f!important}
body[data-theme="blue"] #view .cityfund,body[data-theme="blue"] #view .cityfund b{color:#476477!important}
body[data-theme="pink"] #view .cityfund,body[data-theme="pink"] #view .cityfund b{color:#76566b!important}
body[data-theme="blue"] #view .starprice{color:#285f83!important}
body[data-theme="pink"] #view .starprice{color:#88496f!important}
body[data-theme="blue"] #view .citywidebtn,body[data-theme="blue"] #view .starproduct-foot button,
body[data-theme="blue"] #view .cityactivity button{color:#285f83!important}
body[data-theme="pink"] #view .citywidebtn,body[data-theme="pink"] #view .starproduct-foot button,
body[data-theme="pink"] #view .cityactivity button{color:#88496f!important}
body[data-theme="blue"] #view .questclaim{color:#fff!important}
body[data-theme="pink"] #view .questclaim{color:#fff!important}

/* Street construction feature */
.build-card{margin:14px 0;padding:15px;border:1px solid var(--border,rgba(110,160,130,.22));border-radius:22px;background:linear-gradient(145deg,rgba(226,244,233,.96),rgba(245,250,246,.98));color:#244538;box-shadow:0 8px 24px rgba(28,70,48,.08)}
.build-head{display:flex;align-items:flex-start;justify-content:space-between;gap:8px}.build-kicker{font-size:9px;letter-spacing:1.3px;font-weight:800;color:#62977b}.build-head h3{font-size:17px;margin:5px 0 0;color:#244538}.build-level{font-size:9px;font-weight:800;padding:6px 8px;border-radius:99px;background:#d4eadb;color:#477b5e;white-space:nowrap}.build-desc{font-size:12px;line-height:1.5;color:#547060;margin:9px 0 12px}
.build-scene{height:125px;border-radius:16px;position:relative;overflow:hidden;background:linear-gradient(#dcefe4 0 60%,#b9d9bf 60%);border:1px solid #c5dfcc}.build-sun{position:absolute;right:18px;top:10px;font-size:22px}.build-house{position:absolute;left:18%;bottom:27px;font-size:42px;filter:drop-shadow(0 3px 2px #91b49a)}.build-tree{position:absolute;right:20%;bottom:26px;font-size:40px}.build-bench{position:absolute;left:54%;bottom:25px;font-size:25px}.build-path{position:absolute;bottom:-24px;left:38%;width:35%;height:85px;background:#e8dfc9;border-radius:50%;transform:rotate(-12deg);border:3px solid #d4c7a8}.build-scene-label{position:absolute;left:10px;bottom:8px;font-size:9px;font-weight:800;color:#527660;background:#f3faf4dd;padding:5px 8px;border-radius:99px}
.build-progresshead{display:flex;justify-content:space-between;align-items:center;margin-top:13px;font-size:12px;color:#2c4d3c}.build-progresshead strong{color:#558d6d}.build-progress{height:9px;background:#d5e7d9;border-radius:99px;overflow:hidden;margin:8px 0 5px}.build-progress span{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#80bd98,#4f9b72);transition:width .35s}.build-foot{display:flex;justify-content:space-between;color:#688271;font-size:10px}.build-contribute{display:flex;gap:8px;margin-top:12px}.build-contribute button{flex:1;border:0;border-radius:12px;padding:11px 7px;background:#4f9871;color:white;font-weight:800;font-size:12px;cursor:pointer}.build-contribute button+button{background:#e0efe4;color:#3c7956;border:1px solid #c4dfcc}.build-reward{display:flex;align-items:center;gap:9px;margin-top:12px;padding:10px;border-radius:12px;background:#f1f8f2;color:#4f7e61;font-size:17px}.build-reward span{display:flex;flex-direction:column;gap:3px}.build-reward b{font-size:11px;color:#315541}.build-reward small{font-size:10px;color:#668371}
body[data-theme="blue"] .build-card{background:linear-gradient(145deg,#e4eef9,#f5f9fd);color:#2c4560}body[data-theme="blue"] .build-head h3{color:#2c4560}body[data-theme="blue"] .build-contribute button{background:#5a8fbd}body[data-theme="blue"] .build-contribute button+button{background:#e1edf8;color:#426f9a}
body[data-theme="pink"] .build-card{background:linear-gradient(145deg,#f8e7ef,#fff7fa);color:#614052}body[data-theme="pink"] .build-head h3{color:#614052}body[data-theme="pink"] .build-contribute button{background:#b87599}body[data-theme="pink"] .build-contribute button+button{background:#f3dce8;color:#925c79}


/* Text-only project summary */
.build-text-preview{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:13px 14px;border-radius:14px;background:#e3f0e6;border:1px solid #c9e0cf;color:#365b44}.build-text-preview b{font-size:12px}.build-text-preview p{margin:5px 0 0;font-size:11px;line-height:1.45;color:#607b68}.build-text-preview>span{font-size:22px;flex-shrink:0}
body[data-theme="blue"] .build-text-preview{background:#e6f0f9;border-color:#d0e0f0;color:#3c5e7f}body[data-theme="blue"] .build-text-preview p{color:#657f99}
body[data-theme="pink"] .build-text-preview{background:#f8e8f0;border-color:#efd5e2;color:#7b5268}body[data-theme="pink"] .build-text-preview p{color:#99748a}


/* Street store project list */
.street-shops{margin:14px 0;padding:15px;border-radius:20px;background:linear-gradient(145deg,#f0f6f1,#f9fbf9);border:1px solid #dce9df;color:#304c3b}.shops-title{display:flex;align-items:center;justify-content:space-between;gap:8px}.shops-title h3{font-size:16px;margin:5px 0 0;color:#304c3b}.shops-count{font-size:10px;font-weight:800;color:#5c8b6c;background:#e0eee3;padding:6px 9px;border-radius:99px}.shops-intro{font-size:11px;line-height:1.5;color:#63796a;margin:10px 0}.shop-project{display:flex;align-items:center;gap:10px;padding:11px 0;border-top:1px solid #e0e9e2}.shop-icon{width:36px;height:36px;display:grid;place-items:center;border-radius:12px;background:#e3eee5;font-size:19px;flex-shrink:0}.shop-info{min-width:0;display:flex;flex-direction:column;gap:3px}.shop-info b{font-size:12px;color:#344f3d}.shop-info small{font-size:10px;color:#728477}.shop-state{font-size:10px;color:#78917e;margin-top:2px}.shops-note{font-size:9px;line-height:1.4;color:#8a9a8d;border-top:1px solid #e0e9e2;padding-top:9px;margin-top:3px}
body[data-theme="blue"] .street-shops{background:linear-gradient(145deg,#edf4fa,#f8fbfe);border-color:#dbe7f1;color:#354e65}body[data-theme="blue"] .shops-title h3{color:#354e65}body[data-theme="blue"] .shop-icon{background:#e2edf7}
body[data-theme="pink"] .street-shops{background:linear-gradient(145deg,#f8edf2,#fff9fc);border-color:#eedce5;color:#65495a}body[data-theme="pink"] .shops-title h3{color:#65495a}body[data-theme="pink"] .shop-icon{background:#f2e0e9}


/* Sequential street development roadmap */
.street-build-roadmap{margin:14px 0;padding:15px;border-radius:20px;background:linear-gradient(145deg,#f0f6f1,#f9fbf9);border:1px solid #dce9df;color:#304c3b}.street-build-roadmap h3{font-size:16px;margin:5px 0 0;color:#304c3b}.roadmap-row{display:flex;align-items:center;gap:10px;padding:10px 0;border-top:1px solid #e0e9e2}.roadmap-num{width:27px;height:27px;display:grid;place-items:center;border-radius:9px;background:#e7eee8;color:#7c9582;font-size:11px;font-weight:800;flex-shrink:0}.roadmap-row>div{display:flex;flex:1;min-width:0;flex-direction:column;gap:3px}.roadmap-row b{font-size:11px;color:#4b6252}.roadmap-row small{font-size:9px;color:#849387}.roadmap-status{font-size:9px;font-weight:800;color:#94a197;white-space:nowrap}.roadmap-row.done .roadmap-num{background:#d6eadb;color:#4b9368}.roadmap-row.done b,.roadmap-row.done .roadmap-status{color:#4e9168}.roadmap-row.current{background:#e8f2e9;margin:0 -7px;padding:10px 7px;border-radius:10px}.roadmap-row.current .roadmap-num{background:#5c9d75;color:white}.roadmap-row.current b,.roadmap-row.current .roadmap-status{color:#477e5c}.roadmap-after{margin-top:10px;padding:10px;border-radius:11px;background:#e7f0e8;color:#5c7863;font-size:10px;line-height:1.45}
body[data-theme="blue"] .street-build-roadmap{background:linear-gradient(145deg,#edf4fa,#f8fbfe);border-color:#dbe7f1;color:#354e65}body[data-theme="blue"] .street-build-roadmap h3{color:#354e65}body[data-theme="blue"] .roadmap-row.current{background:#e4eef8}body[data-theme="blue"] .roadmap-after{background:#e4eef8;color:#607d99}
body[data-theme="pink"] .street-build-roadmap{background:linear-gradient(145deg,#f8edf2,#fff9fc);border-color:#eedce5;color:#65495a}body[data-theme="pink"] .street-build-roadmap h3{color:#65495a}body[data-theme="pink"] .roadmap-row.current{background:#f5e3ec}body[data-theme="pink"] .roadmap-after{background:#f5e3ec;color:#927087}


.build-custom-contribute{margin-top:12px;padding:11px;border-radius:13px;background:#eaf3ec;border:1px solid #d6e7da}.build-custom-contribute label{display:block;font-size:11px;font-weight:800;color:#45694f;margin-bottom:7px}.build-amount-row{display:flex;align-items:center;gap:7px}.build-amount-row input{min-width:0;width:100%;flex:1;border:1px solid #c7ddcd;border-radius:10px;background:#fff;color:#294a35;padding:10px 9px;font-size:13px;font-weight:700;outline:none}.build-amount-row input:focus{border-color:#72ac86;box-shadow:0 0 0 2px #bcdcc7}.build-amount-row>span{font-size:10px;font-weight:800;color:#5f8068;white-space:nowrap}.build-amount-row button{border:0;border-radius:10px;background:#4f9871;color:#fff;font-size:11px;font-weight:800;padding:11px 13px;white-space:nowrap;cursor:pointer}.build-custom-contribute>small{display:block;font-size:9px;line-height:1.4;color:#718775;margin-top:7px}
body[data-theme="blue"] .build-custom-contribute{background:#e7f0f8;border-color:#d4e3f0}body[data-theme="blue"] .build-amount-row input{border-color:#cbddec}body[data-theme="blue"] .build-amount-row button{background:#5a8fbd}
body[data-theme="pink"] .build-custom-contribute{background:#f7e9f0;border-color:#eed9e4}body[data-theme="pink"] .build-amount-row input{border-color:#ead1df}body[data-theme="pink"] .build-amount-row button{background:#b87599}


.shop-project.shop-current{background:#e6f1e8;margin:0 -7px;padding:11px 7px;border-radius:11px}.shop-project.shop-done .shop-state{color:#4e9168;font-weight:800}.shop-project.shop-current .shop-state{color:#477e5c;font-weight:800}
body[data-theme="blue"] .shop-project.shop-current{background:#e4eef8}body[data-theme="pink"] .shop-project.shop-current{background:#f5e3ec}
\n
.street-badges-panel{margin-top:12px;padding:11px;border-radius:14px;background:#eaf3ec;border:1px solid #d6e7da}.street-badges-head{display:flex;justify-content:space-between;align-items:center;font-size:11px;color:#45694f}.street-badges-head span{font-size:10px;color:#76917c;font-weight:800}.street-badges{display:flex;flex-wrap:wrap;gap:6px;margin-top:9px;min-height:27px}.street-badge{display:grid;place-items:center;width:30px;height:30px;border-radius:9px;background:#dcecdf;border:1px solid #c8dfce;font-size:17px;box-shadow:0 2px 0 rgba(63,110,77,.06)}.badge-empty{font-size:10px;color:#819586;align-self:center}.street-legend-badge{margin-top:9px;padding:8px;border-radius:9px;background:#d6eadb;color:#477e5c;font-size:10px;font-weight:800}.home-street-badges{display:inline-flex;gap:2px;margin-left:4px;font-size:11px;vertical-align:middle}.home-street-badges:empty{display:none}
body[data-theme="blue"] .street-badges-panel{background:#e7f0f8;border-color:#d4e3f0}body[data-theme="blue"] .street-badge{background:#e0edf7;border-color:#cbddec}body[data-theme="pink"] .street-badges-panel{background:#f7e9f0;border-color:#eed9e4}body[data-theme="pink"] .street-badge{background:#f3e0e9;border-color:#ead1df}
\n
/* Unified theme coverage for newer construction, badge and roadmap UI */
body[data-theme="blue"] .street-badges-panel,
body[data-theme="blue"] .build-custom-contribute{background:#e7f0f8!important;border-color:#cbddec!important}
body[data-theme="blue"] .street-badges-head,
body[data-theme="blue"] .build-custom-contribute label{color:#426b8c!important}
body[data-theme="blue"] .street-badges-head span,
body[data-theme="blue"] .badge-empty,
body[data-theme="blue"] .build-custom-contribute>small{color:#6f8fa8!important}
body[data-theme="blue"] .street-badge{background:#dceaf5!important;border-color:#bfd5e7!important}
body[data-theme="blue"] .street-legend-badge{background:#d2e4f2!important;color:#426f94!important}
body[data-theme="blue"] .roadmap-row.current{background:#e2edf7!important}
body[data-theme="blue"] .roadmap-row.current .roadmap-num{background:#5a8fbd!important}
body[data-theme="blue"] .roadmap-row.current b,
body[data-theme="blue"] .roadmap-row.current .roadmap-status{color:#426f94!important}
body[data-theme="blue"] .roadmap-after{background:#e2edf6!important;color:#557d9c!important}
body[data-theme="blue"] .build-amount-row input{background:#fff!important;color:#294b67!important;border-color:#bfd5e7!important}
body[data-theme="blue"] .build-amount-row>span{color:#6487a4!important}
body[data-theme="blue"] .build-amount-row button{background:#5a8fbd!important;color:#fff!important}
body[data-theme="blue"] .shop-project.shop-current{background:#e2edf7!important}
body[data-theme="blue"] .shop-project.shop-current .shop-state{color:#426f94!important}
body[data-theme="pink"] .street-badges-panel,
body[data-theme="pink"] .build-custom-contribute{background:#f7e9f0!important;border-color:#ead1df!important}
body[data-theme="pink"] .street-badges-head,
body[data-theme="pink"] .build-custom-contribute label{color:#8b5672!important}
body[data-theme="pink"] .street-badges-head span,
body[data-theme="pink"] .badge-empty,
body[data-theme="pink"] .build-custom-contribute>small{color:#a67d94!important}
body[data-theme="pink"] .street-badge{background:#f1dfe9!important;border-color:#e5c6d8!important}
body[data-theme="pink"] .street-legend-badge{background:#efd8e5!important;color:#985e7d!important}
body[data-theme="pink"] .roadmap-row.current{background:#f4e3ec!important}
body[data-theme="pink"] .roadmap-row.current .roadmap-num{background:#b87599!important}
body[data-theme="pink"] .roadmap-row.current b,
body[data-theme="pink"] .roadmap-row.current .roadmap-status{color:#985e7d!important}
body[data-theme="pink"] .roadmap-after{background:#f3e2eb!important;color:#a06c88!important}
body[data-theme="pink"] .build-amount-row input{background:#fff!important;color:#694357!important;border-color:#e5c6d8!important}
body[data-theme="pink"] .build-amount-row>span{color:#a87993!important}
body[data-theme="pink"] .build-amount-row button{background:#b87599!important;color:#fff!important}
body[data-theme="pink"] .shop-project.shop-current{background:#f4e3ec!important}
body[data-theme="pink"] .shop-project.shop-current .shop-state{color:#985e7d!important}
body[data-theme="mint"] .street-badges-panel,
body[data-theme="mint"] .build-custom-contribute{background:#eaf3ec!important;border-color:#d6e7da!important}
/* Theme colors also apply to nested and newly added construction widgets */
body[data-theme="blue"] .build-card .build-reward{background:#e4eef7!important;border-color:#cbddec!important;color:#426f94!important}
body[data-theme="pink"] .build-card .build-reward{background:#f5e5ed!important;border-color:#ead1df!important;color:#985e7d!important}
body[data-theme="blue"] .build-progress{background:#d5e4ef!important}
body[data-theme="blue"] .build-progress #buildProgressFill{background:linear-gradient(90deg,#6b9fc6,#8bb8d7)!important}
body[data-theme="pink"] .build-progress{background:#eedbe6!important}
body[data-theme="pink"] .build-progress #buildProgressFill{background:linear-gradient(90deg,#c184a4,#d9a8c1)!important}


.street-change-panel{background:#edf4ee;border:1px solid #d4e4d7;border-radius:17px;padding:14px;margin:12px 0;color:#345342}
.street-change-panel h3{font-size:14px;margin:0 0 6px}.street-change-panel p{font-size:11px;color:#718675;margin:0 0 10px;line-height:1.45}
.street-choice-list{display:grid;grid-template-columns:1fr 1fr;gap:7px}
.street-choice{border:1px solid #d2e1d5;background:#f8fbf8;border-radius:11px;padding:10px 8px;font-size:11px;font-weight:800;color:#4b6d57;text-align:left;cursor:pointer}
.street-choice.selected{background:#d5eadb;border-color:#77a98a;box-shadow:inset 0 0 0 1px #77a98a}
.street-change-actions{display:flex;gap:8px;margin-top:12px}.street-change-actions button{flex:1;border:0;border-radius:10px;padding:11px;font-size:11px;font-weight:900;cursor:pointer}
.street-change-confirm{background:#cfe5d5;color:#3c7351}.street-change-cancel{background:#e2e9e3;color:#687b6b}
body[data-theme="blue"] .street-change-panel{background:#edf4fa;border-color:#d5e4ef;color:#35556b}body[data-theme="blue"] .street-choice{background:#f8fbfe;border-color:#d3e2ef;color:#477fa5}body[data-theme="blue"] .street-choice.selected{background:#dcebf6;border-color:#7caaca}
body[data-theme="pink"] .street-change-panel{background:#f8edf3;border-color:#ecd9e4;color:#67495b}body[data-theme="pink"] .street-choice{background:#fff9fc;border-color:#ecd9e4;color:#a96b91}body[data-theme="pink"] .street-choice.selected{background:#f2dce9;border-color:#c58cad}


.all-streets-toggle{width:100%;display:flex;align-items:center;justify-content:space-between;margin:10px 0 13px;padding:13px 15px;border:1px solid #d6e4d8;border-radius:14px;background:#e8f1e9;color:#4b7658;font-size:12px;font-weight:850;cursor:pointer;box-shadow:0 3px 10px rgba(69,105,77,.06)}
.all-streets-toggle span{font-size:17px;transition:transform .2s}
.all-streets-toggle[aria-expanded="true"] span{transform:rotate(180deg)}
.all-streets-list{margin-bottom:12px}
.all-streets-list .rankrow-new{min-height:48px}


.city-fund-entry{margin-top:10px;padding:12px;background:#e9f1e9;border:1px solid #d3e3d5;border-radius:14px;color:#4b6b53}
.city-fund-entry label{display:block;font-size:11px;font-weight:850;margin-bottom:8px}
.city-fund-inputrow{display:flex;align-items:center;gap:6px}
.city-fund-inputrow input{min-width:0;width:100%;flex:1;border:1px solid #cbdccc;border-radius:10px;background:#fbfdfb;color:#34513c;padding:11px 9px;font-size:13px;font-weight:800;outline:none}
.city-fund-inputrow>span{font-size:12px}
.city-fund-inputrow button{border:0;border-radius:10px;background:#cfe3d2;color:#3f7050;padding:11px 12px;font-size:11px;font-weight:900;white-space:nowrap;cursor:pointer}
.city-fund-entry>small{display:block;margin-top:8px;font-size:9px;line-height:1.4;color:#829386}
body[data-theme="blue"] .city-fund-entry{background:#edf4fa;border-color:#d4e3ef;color:#42647b}body[data-theme="blue"] .city-fund-inputrow input{border-color:#d2e1ed;color:#36586f}body[data-theme="blue"] .city-fund-inputrow button{background:#d7e8f5;color:#477da3}
body[data-theme="pink"] .city-fund-entry{background:#f8edf3;border-color:#ecd9e4;color:#76546a}body[data-theme="pink"] .city-fund-inputrow input{border-color:#ecd9e4;color:#67485b}body[data-theme="pink"] .city-fund-inputrow button{background:#f0dce8;color:#a46b8c}


.player-rank-tabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:10px 0 12px;padding:5px;border-radius:16px;background:rgba(120,150,130,.10);border:1px solid rgba(130,170,145,.16)}
.player-rank-tab{border:0;border-radius:12px;padding:10px 4px;background:transparent;color:var(--muted,#718078);font:700 11px/1.2 inherit;cursor:pointer;white-space:nowrap}
.player-rank-tab.active{background:var(--card,#fff);color:var(--accent,#568b70);box-shadow:0 3px 12px rgba(30,70,45,.09)}
.player-rank-caption{font-size:12px;font-weight:800;color:var(--muted,#718078);margin:0 2px 8px}
.player-rank-board[hidden]{display:none!important}
.players-rank-wrap .ranknote{margin-top:12px}

/* First-visit onboarding */
.onboarding{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;padding:18px;background:radial-gradient(ellipse at 50% 10%,rgba(88,153,112,.28),transparent 55%),#101914;color:#21372a;font-family:inherit}
.onboarding[hidden]{display:none!important}
.onboarding-card{width:min(100%,430px);max-height:min(94dvh,900px);overflow:auto;border-radius:30px;padding:24px 20px 18px;background:linear-gradient(160deg,#f5fbf5,#e8f3e9);border:1px solid rgba(255,255,255,.65);box-shadow:0 28px 90px rgba(0,0,0,.42)}
.onboarding-brand{display:flex;align-items:center;gap:9px;font-size:13px;font-weight:950;letter-spacing:1.3px;color:#376b4d}
.onboarding-logo{display:grid;place-items:center;width:34px;height:34px;border-radius:12px;background:#d8f0dd;font-size:19px}
.onboarding-brand small{margin-left:auto;font-size:9px;letter-spacing:1px;color:#75927d}
.onboarding-step{padding:22px 2px 8px}
.onboarding-step[hidden]{display:none!important}
.onboarding-hero-icon{display:grid;place-items:center;width:66px;height:66px;border-radius:23px;background:linear-gradient(145deg,#d9f4df,#bfe5cb);font-size:32px;margin:8px 0 22px;box-shadow:0 10px 22px rgba(79,140,93,.14)}
.onboarding-kicker{font-size:10px;font-weight:900;letter-spacing:1.25px;color:#62906d;margin-bottom:9px}
.onboarding-step h1{font-size:35px;line-height:1.04;letter-spacing:-1.3px;margin:0 0 14px;color:#24442e}
.onboarding-step h2{font-size:30px;line-height:1.05;letter-spacing:-.8px;margin:0 0 12px;color:#24442e}
.onboarding-step>p{font-size:13px;line-height:1.6;color:#66816b;margin:0 0 22px}
.onboarding-primary{width:100%;border:0;border-radius:17px;background:linear-gradient(135deg,#4f9366,#34734c);color:#fff;padding:16px 17px;font-size:14px;font-weight:900;display:flex;align-items:center;justify-content:space-between;cursor:pointer;box-shadow:0 8px 18px rgba(55,120,73,.2)}
.onboarding-primary:disabled{opacity:.45;cursor:not-allowed;box-shadow:none}
.onboarding-primary span{font-size:19px}
.onboarding-privacy{text-align:center;font-size:10px;color:#7d9983;margin-top:14px}
.onboarding-street-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;max-height:27dvh;overflow:auto;padding:2px 2px 10px;margin-bottom:10px}
.onboarding-street{border:1px solid #d5e5d7;background:rgba(255,255,255,.68);color:#52715a;border-radius:12px;padding:10px 8px;text-align:left;font-size:11px;font-weight:750;cursor:pointer;min-height:38px}
.onboarding-street.selected{background:#d9f1df;border-color:#65a878;color:#28623a;box-shadow:inset 0 0 0 1px #65a878}
.onboarding-warning{display:flex;gap:10px;padding:12px;border-radius:15px;background:#fff1d9;border:1px solid #f0d39e;color:#755523;margin:5px 0 14px}
.onboarding-warning>span{font-size:19px}
.onboarding-warning b{display:block;font-size:11px;margin-bottom:4px}
.onboarding-warning p{font-size:10px;line-height:1.45;margin:0;color:#886b39}
.onboarding-footer{text-align:center;font-size:9px;font-weight:850;letter-spacing:1.2px;color:#93ad99;margin-top:18px}
@media(max-height:760px){.onboarding-card{padding:18px 17px 14px}.onboarding-step{padding-top:15px}.onboarding-hero-icon{width:54px;height:54px;margin:5px 0 15px}.onboarding-step h1{font-size:30px}.onboarding-step>p{margin-bottom:16px}.onboarding-street-grid{max-height:23dvh}}
 
.coin-clicker-section{padding:4px 16px 8px}
.coin-clicker-card{background:linear-gradient(145deg,#f8fff9,#dcefe3);border:1px solid #c6e2ce;border-radius:24px;padding:16px;text-align:center;box-shadow:0 8px 22px #315d4212}
.coin-clicker-title{display:flex;justify-content:space-between;align-items:center;gap:8px;color:#245b3d;font-size:13px}
.coin-clicker-title span{font-size:11px;background:#c9e9d2;border-radius:20px;padding:6px 9px}
.coin-clicker{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;width:142px;height:142px;margin:14px auto 10px;border:0;border-radius:50%;background:radial-gradient(circle at 35% 25%,#fff5b5 0%,#f9d85d 35%,#e4a92a 72%,#b97713 100%);box-shadow:0 9px 0 #ad741c,0 14px 22px #9d7b2b40,inset 0 4px 8px #fff9c9;cursor:pointer;transition:transform .08s,box-shadow .08s;touch-action:manipulation}
.coin-clicker:active{transform:translateY(7px) scale(.96);box-shadow:0 2px 0 #ad741c,0 5px 12px #9d7b2b40,inset 0 4px 8px #fff9c9}
.coin-clicker-coin{font-size:55px;line-height:1;filter:drop-shadow(0 2px 1px #98641d)}
.coin-clicker small{font-size:10px;font-weight:900;letter-spacing:1.4px;color:#8b5910;margin-top:6px}
.coin-clicker-total{font-size:13px;color:#315d42}.coin-clicker-total b{font-size:20px;color:#1f7a47;font-variant-numeric:tabular-nums}
.coin-clicker-hint{font-size:11px;color:#6e8c78;margin-top:4px}

.coin-clicker{ -webkit-tap-highlight-color:transparent; user-select:none; -webkit-user-select:none; }
.coin-clicker.is-tapped{animation:coinTap .22s cubic-bezier(.2,.8,.3,1);box-shadow:0 2px 0 #ad741c,0 5px 12px #9d7b2b40,inset 0 4px 8px #fff9c9!important}
@keyframes coinTap{0%{transform:translateY(0) scale(1)}35%{transform:translateY(7px) scale(.93)}70%{transform:translateY(-4px) scale(1.05)}100%{transform:translateY(0) scale(1)}}
.coin-float-plus{position:absolute;z-index:5;pointer-events:none;font-size:22px;font-weight:900;color:#23834b;text-shadow:0 2px 0 #fff;left:50%;top:28%;transform:translate(-50%,0);opacity:0}
.coin-float-plus.go{animation:coinPlusFloat .65s ease-out forwards}
@keyframes coinPlusFloat{0%{opacity:0;transform:translate(-50%,10px) scale(.65)}20%{opacity:1;transform:translate(-50%,-4px) scale(1.12)}100%{opacity:0;transform:translate(-50%,-52px) scale(1)}}
@media (prefers-reduced-motion:reduce){.coin-clicker.is-tapped,.coin-float-plus.go{animation-duration:.12s}}

.empty-state{padding:18px 14px;text-align:center;font-size:12px;line-height:1.5;color:#718078;background:rgba(255,255,255,.48);border:1px dashed #b9cfc0;border-radius:16px;margin:8px 0}
</style>
</head>
<body>
<div class="onboarding" id="firstVisitOnboarding" hidden>
 <div class="onboarding-card">
  <div class="onboarding-brand"><span class="onboarding-logo">⚡</span><span>БЕРЕЖАНИ</span><small>МІСЬКА ГРА</small></div>
  <div class="onboarding-step" id="onboardingStepWelcome">
   <div class="onboarding-hero-icon">👋</div>
   <div class="onboarding-kicker">ТВОЯ ІСТОРІЯ ПОЧИНАЄТЬСЯ ТУТ</div>
   <h1>Вітаємо<br>у Бережанах!</h1>
   <p>Створи свій профіль, об’єднайся з сусідами та допоможи своїй вулиці стати найкращою в місті.</p>
   <button class="onboarding-primary" id="onboardingTelegram">Продовжити через Telegram <span>➜</span></button>
   <div class="onboarding-privacy" style="text-align:left;line-height:1.55;padding:12px 14px;border-radius:16px;background:#eff8f1;color:#42664e">
    <b>🔒 Безпека профілю</b><br>
    У справжній грі профіль буде прив’язаний до вашого Telegram ID — унікального номера акаунта. Ми не просимо пароль Telegram, SMS-код чи код входу.<br>
    <small>Увійди через Telegram, щоб завантажити свій профіль із сервера.</small>
   </div>
  </div>
  <div class="onboarding-step" id="onboardingStepStreet" hidden>
   <div class="onboarding-kicker">КРОК 2 З 2</div>
   <h2>Обери свою<br>вулицю</h2>
   <p>Приєднайся до сусідів і разом заробляйте репутацію для своєї вулиці.</p>
   <div class="onboarding-street-grid" id="onboardingStreetGrid"></div>
   <div class="onboarding-warning"><span>⚠️</span><div><b>Увага! Вибір вулиці важливий</b><p>У повній грі змінити вулицю можна буде лише за донат. Обирай ту, де живеш або яку хочеш представляти!</p></div></div>
   <button class="onboarding-primary" id="onboardingStart" disabled>Обрати вулицю та почати <span>➜</span></button>
  </div>
  <div class="onboarding-footer">БЕРЕЖАНИ · ГРАЙ ЗА СВОЮ ВУЛИЦЮ</div>
 </div>
</div>
\n<div class="phone">
<header class="top">
 <div class="topline"><div class="logo">⚡ БЕРЕЖАНИ</div><div class="top-actions"><button class="theme-open" id="themeOpen" aria-label="Обрати тему">🎨 Тема</button><div class="season">СЕЗОН 01 · ТЕСТ</div></div></div>
 <div class="greeting">ТВОЯ ІСТОРІЯ ПОЧИНАЄТЬСЯ ТУТ</div>
 <div class="hero"><div class="avatar">😎</div><div><div class="name">Гравець</div><div class="street" id="homeStreetLabel">🟣 вул. Шевченка <span id="homeStreetBadges" class="home-street-badges"></span></div></div></div>
 <div class="levelrow"><span id="playerLevelRole">РІВЕНЬ 1 · Новачок</span><span id="playerXPText">0 / 1000 XP</span></div>
 <div class="bar"><span></span></div>
 <div id="roleMilestoneNote" style="margin-top:7px;font-size:10px;font-weight:700;opacity:.82">Нова роль кожні 10 рівнів · 100 рівень — особлива легенда 👑</div>
</header>
<div class="theme-picker" id="themePicker" hidden><div class="theme-backdrop" data-theme-close></div><div class="theme-panel" role="dialog" aria-modal="true" aria-labelledby="themeTitle"><div class="theme-panel-head"><div><small>ПЕРСОНАЛІЗАЦІЯ</small><h3 id="themeTitle">Обери свій колір</h3></div><button class="theme-close" data-theme-close aria-label="Закрити">✕</button></div><p>Змінимо настрій меню — прогрес і дані залишаться без змін.</p><div class="theme-options"><button class="theme-option" data-theme-choice="green"><span class="theme-swatch green-swatch"></span><span><b>М’ятна</b><small>Спокійна зелена</small></span><span class="theme-check">✓</span></button><button class="theme-option" data-theme-choice="blue"><span class="theme-swatch blue-swatch"></span><span><b>Синя</b><small>Прохолодна міська</small></span><span class="theme-check">✓</span></button><button class="theme-option" data-theme-choice="pink"><span class="theme-swatch pink-swatch"></span><span><b>Рожева</b><small>Яскрава, але м’яка</small></span><span class="theme-check">✓</span></button></div><div class="theme-foot">Тему можна змінити будь-коли 🎨</div></div></div>\n<main id="view">
<div class="stats">
 <div class="stat"><div class="emoji">⚡</div><strong id="homeTotalXP">0</strong><small>XP</small></div>
 <div class="stat"><div class="emoji">🪙</div><strong>0</strong><small>Монети</small></div>
 <div class="stat"><div class="emoji">👥</div><strong id="homeTotalPlayers">0</strong><small>Гравців</small></div>
</div>
<section class="coin-clicker-section">
 <div class="coin-clicker-card">
  <div class="coin-clicker-title"><b>Монетний клікер</b><span>＋100 🪙 за натискання</span></div>
  <button class="coin-clicker" type="button" aria-label="Натисни, щоб заробити 100 монет"><span class="coin-clicker-glow"></span><span class="coin-clicker-coin">🪙</span><small>НАТИСНИ</small></button>
  <div class="coin-clicker-total">Твої монети: <b id="clickerCoinTotal">0</b></div>
  <div class="coin-clicker-hint">Тисни на монету, щоб збирати монети</div>
 </div>
</section>
<section class="section">
 <div class="sectionhead"><h2>Твоя активність</h2><span class="more">Щоденний бонус</span></div>
 <div class="home-duo">
  <div class="streak"><div class="streakicon">🔥</div><b id="homeLoginStreak">0 днів</b><small>заходиш підряд</small><button class="action" data-link="tasks">До завдань</button></div>
  <div class="progressbox"><div class="progresshead"><b>Тижневі входи</b><strong id="homeWeeklyLoginCount">0/5</strong></div><div class="progressbar"><span id="homeWeeklyLoginBar" style="width:0%"></span></div><small id="homeWeeklyLoginHint">Зайди у гру 5 різних днів цього тижня</small><div class="progressreward">🎁 +500 XP</div></div>
 </div>
</section>
<section class="section">
 <div class="sectionhead"><h2>Завдання дня</h2><span class="more" data-link="tasks">Усі завдання ›</span></div>
 <div class="daily"><div class="dailyicon">🎯</div><div><h3>Будь активним!</h3><p>Виконай 3 завдання сьогодні</p></div><div class="reward">+150 XP</div></div>
</section>
<section class="section">
 <div class="sectionhead"><h2>Твоя вулиця</h2><span class="more" data-link="rating">Детальніше ›</span></div>
 <div class="streetcard">
  <div class="streettop"><b>🟢 Шевченка</b><span class="pill">НОВИЙ ГРАВЕЦЬ</span></div>
  <div class="streetbottom"><div><strong>0</strong><small>загальна репутація</small></div><div class="miniavatars"><span>🌱</span></div></div>
 </div>
</section>

<section class="section">
 <div class="sectionhead"><h2>Останнє досягнення</h2><span class="more">Колекція ›</span></div>
 <div class="empty-state">Твоє перше досягнення ще попереду 🏆</div>
</section>


</main>
<div class="toast" id="toast" role="status"></div>
<nav>
 <button class="active" data-tab="home"><span>🏠</span>Головна</button><button data-tab="tasks"><span>🎯</span>Завдання</button><button data-tab="city"><span>🗺️</span>Місто</button><button data-tab="rating"><span>🏆</span>Рейтинг</button><button data-tab="shop"><span>🛍️</span>Магазин</button>
</nav>
</div>
<script>
(function clearLegacyLocalDemoData(){
 try{
  for(let i=localStorage.length-1;i>=0;i--){
   const key=localStorage.key(i);
   if(key&&(key.startsWith('berezhanyFund_')||key.startsWith('berezhanyPlayerContribution_')))localStorage.removeItem(key);
  }
 }catch(e){}
})();
const view=document.getElementById('view');
const nav=[...document.querySelectorAll('nav button')];
const toast=document.getElementById('toast');
let toastTimer;
const homeHTML=view.innerHTML;
const showToast=(message)=>{toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2100)};
const COIN_KEY='berezhanyCoins';
let coins=0;try{coins=Math.max(0,Number(localStorage.getItem(COIN_KEY)||0))}catch(e){}
function renderCoins(){
 try{localStorage.setItem(COIN_KEY,String(coins))}catch(e){}
 const total=document.getElementById('clickerCoinTotal');if(total)total.textContent=coins.toLocaleString('uk-UA');
 const stat=view.querySelector('.stats .stat:nth-child(2) strong');if(stat)stat.textContent=coins.toLocaleString('uk-UA');
}

const XP_PER_LEVEL=1000;
let totalXP=0;
try{totalXP=Math.max(0,Number(localStorage.getItem('berezhanyTotalXP')||0))}catch(e){}
// Track actual distinct calendar days the player opens the prototype.
(function trackVisitDay(){
 const today=new Date().toISOString().slice(0,10);
 let days=[];try{days=JSON.parse(localStorage.getItem('berezhanyVisitDays')||'[]')}catch(e){}
 if(!Array.isArray(days))days=[];
 if(!days.includes(today)){days.push(today);days=days.slice(-30);try{localStorage.setItem('berezhanyVisitDays',JSON.stringify(days))}catch(e){}}
})();

const levelRoles=[
 {min:1,max:10,name:'Новачок',icon:'🌱',color:'#8dbf9d'},
 {min:11,max:20,name:'Свій',icon:'🤝',color:'#65b88b'},
 {min:21,max:30,name:'Активіст',icon:'⚡',color:'#65b6c9'},
 {min:31,max:40,name:'Відомий',icon:'✨',color:'#6c9be0'},
 {min:41,max:50,name:'Авторитет',icon:'🏅',color:'#9b8be0'},
 {min:51,max:60,name:'Ветеран',icon:'🛡️',color:'#c09ad9'},
 {min:61,max:70,name:'Капітан вулиці',icon:'🎖️',color:'#c09ad9'},
 {min:71,max:80,name:'Лідер вулиці',icon:'🏆',color:'#d6a45e'},
 {min:81,max:90,name:'Легенда вулиці',icon:'⭐',color:'#e0b85f'},
 {min:91,max:99,name:'Велика легенда',icon:'🌟',color:'#e8a65e'},
 {min:100,max:100,name:'Легенда Бережан',icon:'👑',color:'#f1c75b'}
];
function getLevelRole(level){
 return levelRoles.find(r=>level>=r.min&&level<=r.max)||levelRoles[0];
}
function renderXP(){
 const level=Math.min(100,Math.floor(totalXP/XP_PER_LEVEL)+1), within=level===100?XP_PER_LEVEL:totalXP%XP_PER_LEVEL;
 const role=getLevelRole(level);
 const homeXP=document.getElementById('homeTotalXP');if(homeXP)homeXP.textContent=totalXP.toLocaleString('uk-UA');
 const roleLabel=document.getElementById('playerLevelRole');
 const xpLabel=document.getElementById('playerXPText');
 if(roleLabel){roleLabel.textContent='РІВЕНЬ '+level+' · '+role.icon+' '+role.name;roleLabel.style.color=role.color;}
 if(xpLabel)xpLabel.textContent=within.toLocaleString('uk-UA')+' / '+XP_PER_LEVEL+' XP';
 const bar=document.querySelector('header .bar span'); if(bar)bar.style.width=(within/XP_PER_LEVEL*100)+'%';
 const xpBoard=document.querySelector('[data-player-board="xp"] .rankrow-new.you .rankscore b');
 if(xpBoard)xpBoard.textContent=totalXP.toLocaleString('uk-UA');
 const levelBoard=document.querySelector('[data-player-board="level"] .rankrow-new.you .rankscore b');
 if(levelBoard)levelBoard.textContent=String(level);
 const levelMeta=document.querySelector('[data-player-board="level"] .rankrow-new.you .rankwho small');
 if(levelMeta)levelMeta.textContent=(localStorage.getItem('berezhanyChosenStreet')||'Шевченка')+' · '+role.icon+' '+role.name;
}
function awardXP(amount){
 const oldLevel=Math.min(100,Math.floor(totalXP/XP_PER_LEVEL)+1); totalXP=Math.min(100000, totalXP+amount);
 try{localStorage.setItem('berezhanyTotalXP',String(totalXP))}catch(e){}
 renderXP(); const newLevel=Math.min(100,Math.floor(totalXP/XP_PER_LEVEL)+1);
 if(newLevel>oldLevel){
  const role=getLevelRole(newLevel);
  showToast(newLevel===100?'👑 Ти досяг 100 рівня — Легенда Бережан!':newLevel%10===1?'🎉 Нова роль: '+role.name+' '+role.icon:'Рівень підвищено! Тепер '+newLevel+' рівень 🎉');
 }else showToast('+'+amount+' XP отримано!');
}

const chosenStreet=localStorage.getItem('berezhanyChosenStreet');
if(chosenStreet){
 const homeStreet=document.getElementById('homeStreetLabel');
 if(homeStreet)homeStreet.innerHTML='🟣 вул. '+chosenStreet+' <span id="homeStreetBadges" class="home-street-badges"></span>';
 const streetCard=document.querySelector('.streetcard .streettop b');
 if(streetCard)streetCard.textContent='🟢 '+chosenStreet;
 const cityStreet=document.querySelector('.cityown-top b');
 if(cityStreet)cityStreet.textContent=chosenStreet;
}

const pages={
 tasks:`<section class="section">
 <div class="sectionhead"><h2>Завдання</h2><span class="more">Сезон 01</span></div>
 <div class="questhero"><div class="questhero-top"><span class="questtag">ЩОДЕННИЙ ЧЕЛЕНДЖ</span><span class="questtimer">⏳ 12 год</span></div><h3>Зароби репутацію<br>для своєї вулиці!</h3><p>Виконуй завдання, отримуй XP, поступово підвищуй рівень та допомагай команді піднятися в рейтингу.</p><div class="questhero-foot"><span>Щоденні нагороди</span><b>Виконуй завдання</b></div><small>Нагороди за виконані завдання зберігаються у профілі.</small></div>
 <div class="questtabs"><button class="questtab active" data-questtab="daily">Щоденні <span>3</span></button><button class="questtab" data-questtab="weekly">Тижневі <span>2</span></button><button class="questtab" data-questtab="special">Особливі <span>1</span></button></div>
 <div class="questlist" data-questgroup="daily">
  <div class="questitem"><div class="questico">👋</div><div class="questbody"><b>Зайди у гру</b><small>Серія входів: <b id="taskLoginStreak">0 днів</b></small><div class="questprogress"><span style="width:100%"></span></div><div class="questfoot"><span>1 / 1</span><strong>+50 XP · +50 🪙</strong></div></div><button class="questclaim" data-task="2">Забрати</button></div>
  <div class="questitem"><div class="questico">🎯</div><div class="questbody"><b>Виконай 2 щоденні місії</b><small>Забери нагороду за вхід і зроби реальний внесок у вулицю</small><div class="questprogress"><span style="width:0%"></span></div><div class="questfoot"><span>0 / 2</span><strong>+150 XP</strong></div></div><button class="questclaim" data-task="1">Далі</button></div>
  <div class="questitem"><div class="questico">🤝</div><div class="questbody"><b>Підтримай вулицю</b><small>Реально внеси хоча б 1 монету до скарбниці або будівництва</small><div class="questprogress"><span style="width:0%"></span></div><div class="questfoot"><span>0 / 1</span><strong>+80 XP</strong></div></div><button class="questclaim" data-task="3">Виконати</button></div>
 </div>
 <div class="questlist" data-questgroup="weekly" hidden>
  <div class="questitem"><div class="questico">📆</div><div class="questbody"><b>Активний тиждень</b><small>Заходь у гру 5 різних календарних днів</small><div class="questprogress"><span id="weeklyTaskLoginBar" style="width:0%"></span></div><div class="questfoot"><span id="weeklyTaskLoginCount">0 / 5 днів</span><strong>+500 XP</strong></div></div><button class="questclaim" data-task="4">0/5</button></div>
  <div class="questitem"><div class="questico">🏘️</div><div class="questbody"><b>Командний результат</b><small>Внеси сумарно 1 000 монет у скарбницю/будівництво своєї вулиці</small><div class="questprogress"><span style="width:0%"></span></div><div class="questfoot"><span>0 / 1 000</span><strong>+120 XP</strong></div></div><button class="questclaim" data-task="5">Деталі</button></div>
 </div>
 <div class="questlist" data-questgroup="special" hidden>
  <div class="questitem"><div class="questico">🌟</div><div class="questbody"><b>Перший герой вулиці</b><small>Досягни 10 рівня</small><div class="questprogress"><span style="width:0%"></span></div><div class="questfoot"><span>0 / 10 рівнів</span><strong>+250 XP · значок</strong></div></div><button class="questclaim" data-task="6">Деталі</button></div>
 </div>
 <div class="questbonus"><div class="bonusicon">🎁</div><div><b>Бонус за всі щоденні</b><small>Виконай усі 3 місії дня</small></div><strong>+200 XP</strong></div>
 </section>`,
 city:`<section class="section citysection">
 <div class="sectionhead"><h2>Місто Бережани</h2><span class="more">Сезон 01</span></div>
 <p class="citynote">Показники оновлюються з бази гри. Тут відображаються лише зареєстровані гравці та їхні монети.</p>
 <div class="citysectionhead"><h3>Твоя вулиця</h3><span>Команда</span></div>
 <div class="cityownstreet">
  <div class="cityown-top"><div class="citystreet-symbol">⌂</div><div><b>Твоя вулиця</b><small>Бережани</small></div><span class="citybadge">LIVE</span></div>
  <div class="citystreet-metrics"><div><b id="cityOwnStreetPlayers">0</b><small>гравців на вулиці</small></div><div><b id="cityOwnStreetCoins">0</b><small>монет на вулиці</small></div></div>
 </div>
 <div class="citysectionhead"><h3>Рейтинг вулиць</h3><span>Реальні дані</span></div>
 <div class="ranklist-new" data-ranklist="streets"><div class="empty-state">Завантажуємо дані з сервера…</div></div>
 <p class="citynote">Якщо вулиця ще не має гравців, її показники будуть нульовими.</p>
 </section>`,
 rating:`<section class="section rankpage">
 <div class="sectionhead"><h2>Рейтинг</h2><span class="more">Сезон 01</span></div>
 <div class="rankhero"><div class="rankhero-kicker">ЗМАГАННЯ БЕРЕЖАН</div><h3>Хто сьогодні<br>на вершині?</h3><p>Заробляй репутацію та веди свою вулицю до першого місця.</p></div>
 <div class="rankmode"><button class="rankmode-btn active" data-rankmode="streets">Вулиці</button><button class="rankmode-btn" data-rankmode="players">Гравці</button></div>
 <div class="rankfilter"><span>Рейтинг міста</span><span class="ranklive">● ОНОВЛЮЄТЬСЯ АВТОМАТИЧНО</span></div>
 <div class="ranklist-new" data-ranklist="streets"><div class="empty-state">Завантажуємо рейтинг вулиць…</div></div>
 <button class="all-streets-toggle" data-show-all-streets aria-expanded="false">Показати всі вулиці <span>⌄</span></button>
 <div class="ranklist-new all-streets-list" id="allStreetsList" hidden></div>
 <div class="ranklist-new players-rank-wrap" data-ranklist="players" hidden>
  <div class="player-rank-tabs" role="tablist" aria-label="Тип рейтингу гравців">
   <button class="player-rank-tab active" data-player-rank="level">🏅 За рівнем</button>
   <button class="player-rank-tab" data-player-rank="money">🪙 За грошима</button>
   <button class="player-rank-tab" data-player-rank="xp">⚡ За XP</button>
  </div>
  <div class="player-rank-caption" id="playerRankCaption">Гравці з найвищим рівнем</div>
  <div class="player-rank-board" data-player-board="level"><div class="empty-state">Завантажуємо рейтинг…</div></div>
  <div class="player-rank-board" data-player-board="money" hidden><div class="empty-state">Завантажуємо рейтинг…</div></div>
  <div class="player-rank-board" data-player-board="xp" hidden><div class="empty-state">Завантажуємо рейтинг…</div></div>
  <p class="ranknote">Рейтинг показує реальні дані гравців і оновлюється автоматично.</p>
 </div>
 
 <p class="ranknote">Монети та XP беруться зі спільної бази гри.</p>
 </section>`,
 shop:`<section class="section starshop">
 <div class="sectionhead"><h2>Магазин</h2><span class="more">Незабаром ⭐</span></div>
 <div class="starshop-hero"><div class="starshop-tag">ПІДТРИМАЙ ГРУ</div><h3>Трохи зірок —<br>більше можливостей</h3><p>Купуй корисні бонуси, косметику та допомагай розвитку гри.</p><div class="starshop-note">Оплата в повній версії проходитиме через Telegram Stars.</div></div>
 <div class="starshop-head"><h3>Корисні бонуси</h3><span>Разові покупки</span></div>
 <div class="starproduct"><div class="starproduct-icon">🗓️</div><div class="starproduct-body"><b>Відновити пропущений день</b><small>Збережи серію входів, якщо одного дня не зміг зайти. 1 відновлення.</small><div class="starproduct-foot"><span class="starprice">⭐ 10</span><button data-starbuy="restore" disabled>Незабаром</button></div></div></div>
 <div class="starproduct"><div class="starproduct-icon">⚡</div><div class="starproduct-body"><b>Подвійний досвід</b><small>Отримуй x2 XP за ігрові активності протягом 24 годин.</small><div class="starproduct-foot"><span class="starprice">⭐ 25</span><button data-starbuy="xp" disabled>Незабаром</button></div></div></div>
 <div class="starproduct"><div class="starproduct-icon">🏅</div><div class="starproduct-body"><b>Буст репутації вулиці</b><small>+50% репутації для твоєї вулиці на 24 години.</small><div class="starproduct-foot"><span class="starprice">⭐ 50</span><button data-starbuy="street" disabled>Незабаром</button></div></div></div>
 <div class="starproduct"><div class="starproduct-icon">🎨</div><div class="starproduct-body"><b>Рідкісна рамка профілю</b><small>Особлива м’ятна рамка, щоб виділити свій профіль.</small><div class="starproduct-foot"><span class="starprice">⭐ 50</span><button data-starbuy="frame" disabled>Незабаром</button></div></div></div>
 <div class="starproduct"><div class="starproduct-icon">🛣️</div><div class="starproduct-body"><b>Змінити свою вулицю</b><small>Обери іншу вулицю Бережан і перейди до її команди. Зміна вулиці доступна за бажанням.</small><div class="starproduct-foot"><span class="starprice">⭐ 100</span><button data-starbuy="changeStreet" disabled>Незабаром</button></div></div></div>
 <div id="streetChangePanel" class="street-change-panel" hidden></div>
 <div class="starshop-footer"><span>⭐</span><div><b>Бонуси не дають переваги в реальному житті</b><small>Покупки та видача предметів ще не активовані.</small></div></div>
 </section>`
};
function activate(tab){
 nav.forEach(b=>b.classList.toggle('active',b.dataset.tab===tab));
 view.innerHTML=tab==='home'?homeHTML:pages[tab];
 renderXP();renderCoins();updateLoginUI(serverProfile);
 if(tab==='home'&&window.restoreCommunityStats)window.restoreCommunityStats();
 const savedStreet=localStorage.getItem('berezhanyChosenStreet');
 if(tab==='city'){
  const playersEl=view.querySelector('#cityOwnStreetPlayers');if(playersEl)playersEl.textContent='0';
  const coinsEl=view.querySelector('#cityOwnStreetCoins');if(coinsEl)coinsEl.textContent='0';
  if(window.refreshCommunityData)window.refreshCommunityData();
 }
 if(savedStreet){
  const homeStreet=view.querySelector('#homeStreetLabel');
  if(homeStreet)homeStreet.innerHTML='🟣 вул. '+savedStreet+' <span id="homeStreetBadges" class="home-street-badges"></span>';
  const streetCard=view.querySelector('.streetcard .streettop b');
  if(streetCard)streetCard.textContent='🟢 '+savedStreet;
  const cityStreet=view.querySelector('.cityown-top b');
  if(cityStreet)cityStreet.textContent=savedStreet;
 }
 view.scrollIntoView({behavior:'smooth',block:'start'});
}
nav.forEach(b=>b.addEventListener('click',()=>activate(b.dataset.tab)));
view.addEventListener('click',async e=>{
 const clicker=e.target.closest('.coin-clicker');
 if(clicker){
  if(!serverProfile){try{await authenticateTelegram();}catch(error){showToast(error.message||'Увійди через Telegram');return;}}
  clicker.disabled=true;
  try{
   const result=await telegramApi('/api/economy/click',{});
   if(!result.ok||!result.profile)throw new Error('Не вдалося отримати монету');
   applyServerProfile(result.profile);
   if(typeof refreshCommunityData==='function')refreshCommunityData();
  }catch(error){showToast(error.message||'Монету не зараховано');clicker.disabled=false;return;}
  clicker.disabled=false;
  try{localStorage.setItem('berezhanyClickerTotal',String(Number(localStorage.getItem('berezhanyClickerTotal')||0)+1))}catch(e){}
  clicker.classList.remove('is-tapped');
  void clicker.offsetWidth;
  clicker.classList.add('is-tapped');
  clicker.addEventListener('animationend',()=>clicker.classList.remove('is-tapped'),{once:true});
  const plus=document.createElement('span');
  plus.className='coin-float-plus';
  plus.textContent='+100 🪙';
  clicker.appendChild(plus);
  requestAnimationFrame(()=>plus.classList.add('go'));
  setTimeout(()=>plus.remove(),700);
  const coinIcon=clicker.querySelector('.coin-clicker-coin');
  if(coinIcon&&coinIcon.animate){coinIcon.animate([{transform:'rotate(0) scale(1)'},{transform:'rotate(-12deg) scale(1.2)'},{transform:'rotate(10deg) scale(1.08)'},{transform:'rotate(0) scale(1)'}],{duration:240,easing:'ease-out'});}
  const total=view.querySelector('#clickerCoinTotal');if(total&&total.animate){total.animate([{transform:'scale(1)'},{transform:'scale(1.16)'},{transform:'scale(1)'}],{duration:180});}
  return;
 }

 const allStreetsToggle=e.target.closest('[data-show-all-streets]');
 if(allStreetsToggle){
  const list=view.querySelector('#allStreetsList');
  const open=allStreetsToggle.getAttribute('aria-expanded')!=='true';
  allStreetsToggle.setAttribute('aria-expanded',String(open));
  allStreetsToggle.innerHTML=open?'Сховати список вулиць <span>⌄</span>':'Показати всі вулиці <span>⌄</span>';
  list.hidden=!open;
  if(open){
   list.dataset.ready='false';
   list.innerHTML='<div class="empty-state">Завантажуємо реальний рейтинг…</div>';
   fetch('https://berezhany-streets-api.onrender.com/api/leaderboard?metric=streets&limit=100',{cache:'no-store'})
    .then(r=>r.json()).then(data=>{
     if(!data.ok||!Array.isArray(data.rows)||!data.rows.length){
      list.innerHTML='<div class="empty-state">Поки немає реальних даних по вулицях.</div>';return;
     }
     const selectedStreet=localStorage.getItem('berezhanyChosenStreet')||'';
     list.innerHTML=data.rows.map((s,index)=>'<div class="rankrow-new '+(s.street===selectedStreet?'you':'')+'"><div class="ranknum">'+(index+1)+'</div><div class="rankemblem">🏘️</div><div class="rankwho"><b>'+esc(s.street)+(s.street===selectedStreet?' <em>ТВОЯ</em>':'')+'</b><small>'+fmt(s.players)+' гравців · монети з бази</small></div><div class="rankscore"><b>'+fmt(s.coins)+'</b><small>🪙</small></div></div>').join('');
     list.dataset.ready='true';
    }).catch(()=>{list.innerHTML='<div class="empty-state">Не вдалося завантажити рейтинг. Спробуй ще раз.</div>';});
  }
  if(open)list.scrollIntoView({behavior:'smooth',block:'nearest'});
  return;
 }
 const questTab=e.target.closest('[data-questtab]');
 if(questTab){
  const selected=questTab.dataset.questtab;
  view.querySelectorAll('[data-questtab]').forEach(tab=>tab.classList.toggle('active',tab===questTab));
  view.querySelectorAll('[data-questgroup]').forEach(group=>{
   const isSelected=group.dataset.questgroup===selected;
   group.hidden=!isSelected;
   group.style.display=isSelected?'':'none';
  });
  return;
 }
 const starBuy=e.target.closest('[data-starbuy]');
 if(starBuy){
  const item=starBuy.dataset.starbuy;
  if(item==='changeStreet'){
   const panel=view.querySelector('#streetChangePanel');
   const streetNames=['Шевченка','Тернопільська','Руська','Замкова','Бережанська','Лесі Українки','Івана Франка','Вірменська','Січових Стрільців','Міцкевича','площа Ринок','Банкова','Валова','Костельна','Степана Бандери','Рогатинська','Львівська','Грушевського','Чорновола','Братів Лепких','Богдана Хмельницького','Садова','Привокзальна','Червона'];
   const current=localStorage.getItem('berezhanyChosenStreet')||'Шевченка';
   panel.hidden=false;
   panel.dataset.selected=current;
   panel.innerHTML='<h3>🛣️ Обери нову вулицю</h3><p>Поточна вулиця: <b>'+current+'</b>. У повній грі зміна коштуватиме ⭐ 100.</p><div class="street-choice-list">'+streetNames.map(name=>'<button class="street-choice '+(name===current?'selected':'')+'" data-pickstreet="'+name+'">'+(name===current?'✓ ':'')+name+'</button>').join('')+'</div><div class="street-change-actions"><button class="street-change-cancel" data-cancelstreet>Скасувати</button><button class="street-change-confirm" data-confirmstreet>Підтвердити</button></div>';
   panel.scrollIntoView({behavior:'smooth',block:'nearest'});
   return;
  }
  const names={restore:'Відновлення пропущеного дня',xp:'Подвійний досвід x2 на 24 години',street:'Буст репутації вулиці на 24 години',frame:'Рідкісна рамка профілю'};
  starBuy.textContent='Обрано ✓';
  starBuy.disabled=true;
  showToast((names[item]||'Бонус')+' — покупка тестова, Telegram Stars ще не підключені.');
  return;
 }
 const pickStreet=e.target.closest('[data-pickstreet]');
 if(pickStreet){
  const panel=view.querySelector('#streetChangePanel');
  panel.dataset.selected=pickStreet.dataset.pickstreet;
  panel.querySelectorAll('[data-pickstreet]').forEach(btn=>{
   btn.classList.toggle('selected',btn===pickStreet);
   btn.textContent=(btn===pickStreet?'✓ ':'')+btn.dataset.pickstreet;
  });
  return;
 }
 if(e.target.closest('[data-cancelstreet]')){
  const panel=view.querySelector('#streetChangePanel');panel.hidden=true;return;
 }
 if(e.target.closest('[data-confirmstreet]')){
  const panel=view.querySelector('#streetChangePanel');
  const chosen=panel.dataset.selected;
  if(!chosen){showToast('Спочатку обери вулицю');return;}
  localStorage.setItem('berezhanyChosenStreet',chosen);
  const label=document.getElementById('homeStreetLabel');
  if(label)label.innerHTML='🟣 вул. '+chosen+' <span id="homeStreetBadges" class="home-street-badges"></span>';
  const streetCard=document.querySelector('.streetcard .streettop b');
  if(streetCard)streetCard.textContent='🟢 '+chosen;
  const cityStreet=document.querySelector('.cityown-top b');
  if(cityStreet)cityStreet.textContent=chosen;
  const citySub=document.querySelector('.cityown-top small');
  if(citySub)citySub.textContent='Твоя вулиця · Бережани';
  panel.hidden=true;
  showToast('Твоя вулиця змінена на '+chosen+' — тестова покупка ⭐ 100');
  return;
 }
 const playerRank=e.target.closest('[data-player-rank]');
 if(playerRank){
  const metric=playerRank.dataset.playerRank;
  const captions={level:'Гравці з найвищим рівнем',money:'Гравці з найбільшим балансом',xp:'Гравці з найбільшою кількістю XP'};
  view.querySelectorAll('[data-player-rank]').forEach(btn=>btn.classList.toggle('active',btn===playerRank));
  view.querySelectorAll('[data-player-board]').forEach(board=>board.hidden=board.dataset.playerBoard!==metric);
  const caption=view.querySelector('#playerRankCaption'); if(caption) caption.textContent=captions[metric]||'Рейтинг гравців';
  return;
 }
 const rankMode=e.target.closest('[data-rankmode]');
 if(rankMode){
  const mode=rankMode.dataset.rankmode;
  view.querySelectorAll('[data-rankmode]').forEach(btn=>btn.classList.toggle('active',btn===rankMode));
  view.querySelectorAll('[data-ranklist]').forEach(list=>list.hidden=list.dataset.ranklist!==mode);
  return;
 }
 const buildProjects=[
  {name:'Сквер вулиці',desc:'Облаштування затишного місця для відпочинку мешканців.',target:100000,icon:'🌿'},
  {name:'Вуличне освітлення',desc:'Освітлені вулиці та новий статус.',target:250000,icon:'💡'},
  {name:'Майданчик для відпочинку',desc:'Спільний простір для командних завдань.',target:500000,icon:'🪑'},
  {name:'Зелена алея',desc:'Зелена зона та бонус до внесків у скарбницю.',target:1000000,icon:'🌳'},
  {name:'Парк вулиці',desc:'Відкриває нові щотижневі активності.',target:2000000,icon:'🏞️'},
  {name:'Спортивний майданчик',desc:'Місце для вуличних міні-змагань.',target:4000000,icon:'🏀'},
  {name:'Культурний майданчик',desc:'Події та міські вікторини.',target:7500000,icon:'🎭'},
  {name:'Громадський центр',desc:'Розширені командні цілі.',target:12000000,icon:'🏛️'},
  {name:'Площа досягнень',desc:'Зала слави мешканців.',target:20000000,icon:'🏆'},
  {name:'Символ вулиці',desc:'Унікальний титул і престиж.',target:35000000,icon:'✨'},
  {name:'АТБ',desc:'Торговий проєкт — продуктовий магазин.',target:50000000,icon:'🛒'},
  {name:'Фора',desc:'Торговий проєкт — супермаркет.',target:75000000,icon:'🛍️'},
  {name:'Копійочка',desc:'Торговий проєкт — магазин щоденних товарів.',target:100000000,icon:'🧺'},
  {name:'Аврора',desc:'Торговий проєкт — магазин товарів для дому.',target:150000000,icon:'🏬'}
 ];
 const updateStreetBadges=(completed)=>{
  const badgeBox=view.querySelector('#streetBadges');
  const badgeCount=view.querySelector('#streetBadgeCount');
  const homeBox=view.querySelector('#homeStreetBadges');
  const legend=view.querySelector('#streetLegendBadge');
  if(!badgeBox)return;
  const earned=buildProjects.slice(0,Math.min(completed,buildProjects.length));
  badgeBox.innerHTML=earned.length?earned.map((project,i)=>'<span class="street-badge" title="'+(i+1)+'. '+project.name+'">'+project.icon+'</span>').join(''):'<span class="badge-empty">Завершуйте будівництва, щоб збирати значки</span>';
  if(badgeCount)badgeCount.textContent=earned.length+' / '+buildProjects.length;
  if(homeBox)homeBox.textContent=earned.map(project=>project.icon).join('');
  if(legend)legend.hidden=earned.length<buildProjects.length;
 };
 const buildCard=view.querySelector('.build-card');
 const syncBuildRoadmap=(activeStage)=>{
  view.querySelectorAll('[data-roadmap-index]').forEach(row=>{
   const idx=Number(row.dataset.roadmapIndex);
   row.classList.toggle('done',idx<activeStage);
   row.classList.toggle('current',idx===activeStage);
   const status=row.querySelector('.roadmap-status');
   if(status)status.textContent=idx<activeStage?'✓ Готово':idx===activeStage?'Далі':'🔒';
  });
  view.querySelectorAll('[data-shop-index]').forEach(row=>{
   const idx=Number(row.dataset.shopIndex);
   const state=row.querySelector('.shop-state');
   if(state)state.textContent=idx<activeStage?'✓ Побудовано':idx===activeStage?'🟢 Наступний проєкт':'🔒 Відкриється після попереднього';
   row.classList.toggle('shop-done',idx<activeStage);
   row.classList.toggle('shop-current',idx===activeStage);
  });
 };
 syncBuildRoadmap(Number(buildCard?.dataset.buildStage||0));
 updateStreetBadges(Number(buildCard?.dataset.buildStage||0));

 const customBuildBtn=e.target.closest('[data-build-custom]');
 if(customBuildBtn&&buildCard){
  let stage=Number(buildCard.dataset.buildStage||0);
  let project=buildProjects[stage];
  const input=document.getElementById('buildAmount');
  const raw=Number(input?.value);
  const collected=Number((document.getElementById('buildCollected')?.textContent||'72000').replace(/\s/g,''));
  const remaining=Math.max(0,project.target-collected);
  if(!Number.isFinite(raw)||raw<1){showToast('Введи суму від 1 монети');return;}
  if(remaining<=0){showToast('Цей проєкт уже завершено');return;}
  const amount=Math.min(Math.floor(raw),remaining);
  const activeStreet=localStorage.getItem('berezhanyChosenStreet')||'Шевченка';
  const playerKey='berezhanyPlayerContribution_'+activeStreet;
  const playerCurrent=Number(localStorage.getItem(playerKey)||0);
  localStorage.setItem(playerKey,String(playerCurrent+amount));
  try{
   const today=new Date().toISOString().slice(0,10);
   localStorage.setItem('berezhanyTask3ContributionDay',today);
   localStorage.setItem('berezhanyTaskContributionTotal',String(Number(localStorage.getItem('berezhanyTaskContributionTotal')||0)+amount));
  }catch(e){}

  renderStreetContributors(document.getElementById('streetContributorsList'),activeStreet);
  let next=collected+amount;
  const pct=Math.round(next/project.target*100);
  document.getElementById('buildCollected').textContent=next.toLocaleString('uk-UA');
  document.getElementById('buildTarget').textContent=project.target.toLocaleString('uk-UA');
  document.getElementById('buildPercent').textContent=pct;
  document.getElementById('buildProgressFill').style.width=pct+'%';
  input.value='';
  if(next>=project.target){
   showToast('Проєкт «'+project.name+'» завершено!');
   stage++;
   if(stage>=buildProjects.length){
    buildCard.dataset.buildStage=String(stage);
    syncBuildRoadmap(stage);
    updateStreetBadges(stage);
    document.getElementById('buildProjectTitle').textContent='Усі проєкти завершено!';
    document.getElementById('buildProjectDesc').textContent='Вулиця пройшла всі етапи розвитку. Далі можна додавати нові цілі.';
    document.getElementById('buildCurrentName').textContent='🏆 Максимальний розвиток';
    document.getElementById('buildCollected').textContent=project.target.toLocaleString('uk-UA');
    document.getElementById('buildTarget').textContent=project.target.toLocaleString('uk-UA');
    document.getElementById('buildPercent').textContent='100';
    document.getElementById('buildProgressFill').style.width='100%';
    customBuildBtn.disabled=true;customBuildBtn.textContent='Усі етапи пройдено';
   }else{
    const nextProject=buildProjects[stage];
    buildCard.dataset.buildStage=String(stage);
    syncBuildRoadmap(stage);
    updateStreetBadges(stage);
    document.querySelector('.build-level').textContent='РІВЕНЬ '+(stage+1);
    document.getElementById('buildProjectTitle').textContent='Проєкт '+(stage+1)+': '+nextProject.name;
    document.getElementById('buildProjectDesc').textContent=nextProject.desc+' Спільна ціль — '+nextProject.target.toLocaleString('uk-UA')+' мон.';
    document.getElementById('buildCurrentName').textContent=nextProject.icon+' '+nextProject.name;
    document.getElementById('buildCollected').textContent='0';
    document.getElementById('buildTarget').textContent=nextProject.target.toLocaleString('uk-UA');
    document.getElementById('buildPercent').textContent='0';
    document.getElementById('buildProgressFill').style.width='0%';
    document.querySelector('.build-reward').innerHTML='🎁 <span><b>Нагорода після завершення</b><small>Вулиця отримає новий рівень і бонус</small></span>';
    if(stage>=10)showToast('Відкрито торгові проєкти!');
   }
  }else showToast('Внесено '+amount.toLocaleString('uk-UA')+' мон.');
  return;
 }
 const cityAction=e.target.closest('[data-city]');
 if(cityAction){
  const action=cityAction.dataset.city;
  if(action==='fund'){
   const panel=view.querySelector('#cityFundEntry');
   panel.hidden=!panel.hidden;
   if(!panel.hidden){panel.querySelector('input').focus();panel.scrollIntoView({behavior:'smooth',block:'nearest'});}
   return;
  }
  const messages={clean:'Міські активності ще не підключені до сервера.',puzzle:'Міська загадка ще не підключена.',info:'Статистика показує дані з сервера.'};
  if(action==='clean') cityAction.textContent='Ти долучився!';
  else if(action==='puzzle') cityAction.textContent='Загадку відкрито!';
  showToast(messages[action]||'Активність ще не підключена до сервера.');
  return;
 }
 const task=e.target.closest('[data-task]');
 if(task){
  const id=String(task.dataset.task), claimedKey='berezhanyTaskClaimed_'+id;
  const cooldownMs=id==='4'?0:24*60*60*1000, now=Date.now();
  let lastClaim=0;try{lastClaim=Number(localStorage.getItem(claimedKey)||0)}catch(e){}
  const remaining=cooldownMs-(now-lastClaim);
  if(id!=='4'&&lastClaim>0 && remaining>0){
   const hours=Math.ceil(remaining/3600000);task.disabled=true;task.textContent='Через '+hours+' год';
   showToast('Нагороду можна забрати через '+hours+' год');return;
  }
  const today=new Date().toISOString().slice(0,10);
  let visits=[];try{visits=JSON.parse(localStorage.getItem('berezhanyVisitDays')||'[]')}catch(e){}
  let contribution=0, contributionDay='';
  try{contribution=Number(localStorage.getItem('berezhanyTaskContributionTotal')||0);contributionDay=localStorage.getItem('berezhanyTask3ContributionDay')||''}catch(e){}
  const dailyDone=['2','3'].filter(x=>{try{return Number(localStorage.getItem('berezhanyTaskClaimed_'+x)||0)>0&&now-Number(localStorage.getItem('berezhanyTaskClaimed_'+x)||0)<86400000}catch(e){return false}}).length;
  const level=Math.min(100,Math.floor(totalXP/XP_PER_LEVEL)+1);
  let eligible=false,reason='';
  if(id==='2'){eligible=true;} // actual page visit: this handler only exists after the player opened the game
  else if(id==='3'){eligible=contributionDay===today;if(!eligible)reason='Спочатку реально внеси монети у скарбницю або будівництво своєї вулиці.';}
  else if(id==='1'){eligible=dailyDone>=2;if(!eligible)reason='Спершу забери нагороди за вхід у гру та реальний внесок у вулицю.';}
  else if(id==='4'){eligible=Number(serverProfile?.weeklyLoginDays||0)>=5&&!serverProfile?.weeklyTaskClaimed;if(!eligible)reason=serverProfile?.weeklyTaskClaimed?'Нагороду за цей тиждень уже забрано.':'Потрібно зайти у гру 5 різних днів цього тижня. Зараз: '+Number(serverProfile?.weeklyLoginDays||0)+'/5.';}
  else if(id==='5'){eligible=contribution>=1000;if(!eligible)reason='Потрібно реально внести сумарно 1 000 монет у вулицю.';}
  else if(id==='6'){eligible=level>=10;if(!eligible)reason='Потрібно досягти 10 рівня. Зараз: '+level+'.';}
  if(!eligible){showToast(reason||'Умова завдання ще не виконана');return;}
  if(!serverProfile){
   try{await authenticateTelegram();}
   catch(error){showToast(error.message||'Спочатку увійди через Telegram');return;}
  }
  try{
   const result=await telegramApi('/api/economy/claim-task',{taskId:id});
   if(!result.ok||!result.profile)throw new Error('Нагороду не зараховано');
   applyServerProfile(result.profile);
   if(typeof window.refreshCommunityData==='function')window.refreshCommunityData();
   try{localStorage.setItem(claimedKey,String(now))}catch(e){}
   if(id==='4'){window.weeklyTaskClaimed=true;updateLoginUI(serverProfile);}
   task.disabled=true;task.textContent='Готово ✓';
   const reward=result.reward||{xp:0,coins:0};
   showToast('+'+(reward.xp||0)+' XP'+(reward.coins?' та +'+reward.coins+' 🪙':'')+' зараховано!');
   const rewardLabel=task.closest('.questitem')?.querySelector('.questfoot strong');
   if(rewardLabel&&!rewardLabel.textContent.includes('XP'))rewardLabel.textContent='+'+(reward.xp||0)+' XP';
  }catch(error){
   showToast(error.message||'Не вдалося забрати нагороду');
  }
  return;
 }
 const buy=e.target.closest('[data-buy]');
 if(buy){showToast('Покупки ще не підключені.');return;}

});

// Daily task cooldown: each task reward can be claimed once every 24 hours.
(function initTaskCooldowns(){
 const now=Date.now();
 document.querySelectorAll('[data-task]').forEach(task=>{
  const taskId=String(task.dataset.task),key='berezhanyTaskClaimed_'+taskId;
  if(taskId==='4')return;
  const cooldownMs=24*60*60*1000;
  let last=0;try{last=Number(localStorage.getItem(key)||0)}catch(e){}
  const remaining=cooldownMs-(now-last);
  if(last>0&&remaining>0){
   task.disabled=true;
   task.textContent='Через '+Math.ceil(remaining/3600000)+' год';
  }
 });
})();
renderXP();renderCoins();
const onboarding=document.getElementById('firstVisitOnboarding');
const streetGrid=document.getElementById('onboardingStreetGrid');
const onboardingStreets=['Шевченка','Тернопільська','Руська','Замкова','Бережанська','Лесі Українки','Івана Франка','Вірменська','Січових Стрільців','Міцкевича','площа Ринок','Банкова','Валова','Костельна','Степана Бандери','Рогатинська','Львівська','Грушевського','Чорновола','Братів Лепких','Богдана Хмельницького','Садова','Привокзальна','Червона'];
let onboardingStreet=localStorage.getItem('berezhanyChosenStreet')||'';
streetGrid.innerHTML=onboardingStreets.map(name=>'<button type="button" class="onboarding-street '+(name===onboardingStreet?'selected':'')+'" data-onboard-street="'+name+'">'+(name===onboardingStreet?'✓ ':'')+name+'</button>').join('');
const startOnboarding=document.getElementById('onboardingStart');
startOnboarding.disabled=!onboardingStreet;
try{if(localStorage.getItem('berezhanyOnboardingDone')!=='1')onboarding.hidden=false}catch(e){onboarding.hidden=false}
const API_BASE='https://berezhany-streets-api.onrender.com';
let telegramInitData='';
let serverProfile=null;
const telegramApp=window.Telegram?.WebApp;
if(telegramApp){telegramApp.ready();telegramApp.expand();telegramInitData=telegramApp.initData||'';}
function updateStreetUI(street){
 if(!street)return;
 const homeStreet=document.getElementById('homeStreetLabel');
 if(homeStreet)homeStreet.textContent='🟣 вул. '+street;
 const streetCard=document.querySelector('.streetcard .streettop b');
 if(streetCard)streetCard.textContent='🟢 '+street;
 const cityStreet=document.querySelector('.cityown-top b');
 if(cityStreet)cityStreet.textContent=street;
}
async function telegramApi(path,body){
 const response=await fetch(API_BASE+path,{
  method:'POST',
  headers:{'Content-Type':'application/json','Authorization':'tma '+telegramInitData},
  body:JSON.stringify(body||{})
 });
 const data=await response.json().catch(()=>({}));
 if(!response.ok)throw new Error(data.message||data.error||'Помилка сервера');
 return data;
}
function dayWord(n){
 const x=Math.abs(Number(n)||0)%100, last=x%10;
 if(x>10&&x<20)return 'днів';
 if(last===1)return 'день';
 if(last>=2&&last<=4)return 'дні';
 return 'днів';
}
function updateLoginUI(profile){
 if(profile&&Number.isFinite(Number(profile.loginStreak))){
  window.loginStreak=Number(profile.loginStreak);
  window.weeklyLoginDays=Math.max(0,Math.min(7,Number(profile.weeklyLoginDays)||0));
  if(typeof profile.weeklyTaskClaimed==='boolean')window.weeklyTaskClaimed=profile.weeklyTaskClaimed;
 }
 const streak=Math.max(0,Number(window.loginStreak)||0);
 const week=Math.max(0,Math.min(5,Number(window.weeklyLoginDays)||0));
 const homeStreak=document.getElementById('homeLoginStreak');
 if(homeStreak)homeStreak.textContent=streak+' '+dayWord(streak);
 const taskStreak=document.getElementById('taskLoginStreak');
 if(taskStreak)taskStreak.textContent=streak+' '+dayWord(streak);
 const homeCount=document.getElementById('homeWeeklyLoginCount');
 if(homeCount)homeCount.textContent=week+'/5';
 const homeBar=document.getElementById('homeWeeklyLoginBar');
 if(homeBar)homeBar.style.width=(week/5*100)+'%';
 const homeHint=document.getElementById('homeWeeklyLoginHint');
 if(homeHint)homeHint.textContent=week>=5?'Тижневе завдання виконано! Забери нагороду.':'Зайди ще '+(5-week)+' '+dayWord(5-week)+' цього тижня';
 const taskCount=document.getElementById('weeklyTaskLoginCount');
 if(taskCount)taskCount.textContent=week+' / 5 днів';
 const taskBar=document.getElementById('weeklyTaskLoginBar');
 if(taskBar)taskBar.style.width=(week/5*100)+'%';
 const claimButton=document.querySelector('[data-task="4"]');
 if(claimButton){
  if(window.weeklyTaskClaimed){
   claimButton.disabled=true;
   claimButton.textContent='Забрано ✓';
  }else{
   claimButton.disabled=week<5;
   claimButton.textContent=week>=5?'Забрати':week+'/5';
  }
 }
}
function applyServerProfile(profile){
 serverProfile=profile;
 updateLoginUI(profile);
 document.querySelector('.name').textContent=profile.first_name||'Гравець';
 coins=Math.max(0,Number(profile.coins)||0);
 totalXP=Math.max(0,Number(profile.xp)||0);
 try{
  localStorage.setItem(COIN_KEY,String(coins));
  localStorage.setItem('berezhanyTotalXP',String(totalXP));
 }catch(e){}
 renderCoins();renderXP();
 if(profile.street){
  localStorage.setItem('berezhanyChosenStreet',profile.street);
  localStorage.setItem('berezhanyOnboardingDone','1');
  updateStreetUI(profile.street);
  onboarding.hidden=true;
 }else{
  localStorage.removeItem('berezhanyOnboardingDone');
  onboarding.hidden=false;
  document.getElementById('onboardingStepWelcome').hidden=false;
  document.getElementById('onboardingStepStreet').hidden=true;
 }
}
async function authenticateTelegram(){
 if(!telegramInitData)throw new Error('Відкрий гру через Telegram-бота, щоб увійти.');
 const data=await telegramApi('/api/auth',{});
 if(!data.ok||!data.profile)throw new Error('Не вдалося отримати профіль.');
 applyServerProfile(data.profile);
 return data.profile;
}
document.getElementById('onboardingTelegram').addEventListener('click',async()=>{
 const button=document.getElementById('onboardingTelegram');
 button.disabled=true;
 try{
  const profile=serverProfile||await authenticateTelegram();
  if(profile.street){onboarding.hidden=true;showToast('З поверненням, '+(profile.first_name||'гравцю')+'!');return;}
  document.getElementById('onboardingStepWelcome').hidden=true;
  document.getElementById('onboardingStepStreet').hidden=false;
 }catch(error){showToast(error.message||'Не вдалося увійти');}
 finally{button.disabled=false;}
});
streetGrid.addEventListener('click',e=>{
 const btn=e.target.closest('[data-onboard-street]');if(!btn)return;
 onboardingStreet=btn.dataset.onboardStreet;
 streetGrid.querySelectorAll('[data-onboard-street]').forEach(b=>{
  const selected=b===btn;b.classList.toggle('selected',selected);b.textContent=(selected?'✓ ':'')+b.dataset.onboardStreet;
 });
 startOnboarding.disabled=false;
});
startOnboarding.addEventListener('click',async()=>{
 if(!onboardingStreet)return;
 if(!serverProfile){
  try{await authenticateTelegram();}
  catch(error){showToast(error.message||'Спочатку увійди через Telegram');return;}
 }
 startOnboarding.disabled=true;
 try{
  const data=await telegramApi('/api/profile',{street:onboardingStreet});
  if(!data.ok||!data.profile)throw new Error('Не вдалося зберегти вулицю.');
  applyServerProfile(data.profile);
  if(typeof window.refreshCommunityData==='function')window.refreshCommunityData();
  showToast('Ласкаво просимо на вул. '+onboardingStreet+'! 🎉');
 }catch(error){showToast(error.message||'Не вдалося зберегти вулицю');}
 finally{startOnboarding.disabled=false;}
});
// Authenticate silently when the Mini App is opened inside Telegram.
if(telegramInitData){
 authenticateTelegram().catch(error=>showToast(error.message||'Не вдалося завантажити профіль'));
}
renderXP();
const themePicker=document.getElementById('themePicker');
const themeOpen=document.getElementById('themeOpen');
const themeChoices=[...document.querySelectorAll('[data-theme-choice]')];
function applyTheme(theme){
 if(!['green','blue','pink'].includes(theme))theme='green';
 document.body.dataset.theme=theme;
 themeChoices.forEach(btn=>btn.classList.toggle('selected',btn.dataset.themeChoice===theme));
 try{localStorage.setItem('berezhany-theme',theme)}catch(e){}
}
let savedTheme='green';
try{savedTheme=localStorage.getItem('berezhany-theme')||'green'}catch(e){}
applyTheme(savedTheme);
function openThemePicker(){themePicker.hidden=false}
function closeThemePicker(){themePicker.hidden=true}
themeOpen.addEventListener('click',openThemePicker);
themePicker.addEventListener('click',e=>{
 const choice=e.target.closest('[data-theme-choice]');
 if(choice){applyTheme(choice.dataset.themeChoice);showToast('Тему змінено ✓');return}
 if(e.target.closest('[data-theme-close]'))closeThemePicker();
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!themePicker.hidden)closeThemePicker()});
</script><script>
(function(){
 const api='https://berezhany-streets-api.onrender.com';
 const fmt=n=>Number(n||0).toLocaleString('uk-UA');
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 async function getJSON(path){const r=await fetch(api+path,{cache:'no-store'});const d=await r.json().catch(()=>({}));if(!r.ok||!d.ok)throw new Error(d.error||'Помилка статистики');return d;}
 function setPlayerCount(count){
  const safeCount=Math.max(0,Number(count)||0);
  try{localStorage.setItem('berezhanyCommunityPlayerCount',String(safeCount));}catch(e){}
  window.communityPlayerCount=safeCount;
  const home=document.getElementById('homeTotalPlayers');if(home)home.textContent=fmt(safeCount);
  document.querySelectorAll('#cityTotalPlayers').forEach(el=>el.textContent=fmt(safeCount));
 }
 window.restoreCommunityStats=function(){
  let cached=Number(window.communityPlayerCount||0);
  try{cached=Math.max(cached,Number(localStorage.getItem('berezhanyCommunityPlayerCount')||0));}catch(e){}
  setPlayerCount(cached);
  if(window.refreshCommunityData)window.refreshCommunityData();
 }
 function renderPlayers(metric,rows){
  const board=document.querySelector('[data-player-board="'+metric+'"]');if(!board)return;
  if(!rows.length){board.innerHTML='<div class="empty-state">Поки що гравців немає. Увійди в гру через Telegram — і з’явишся в рейтингу.</div>';return;}
  const scoreKey=metric==='money'?'coins':metric==='xp'?'xp':'level';
  const scoreLabel=metric==='money'?'🪙':metric==='xp'?'XP':'рів.';
  board.innerHTML=rows.map((p,i)=>{
   const name=esc(p.first_name||p.username||'Гравець');
   const street=esc(p.street||'Вулицю не обрано');
   const sub=metric==='level'?'Рівень '+fmt(p.level)+' · '+street:street+' · рівень '+fmt(p.level);
   return '<div class="rankrow-new"><div class="ranknum '+(i===0?'gold':i===1?'silver':i===2?'bronze':'')+'">'+(i+1)+'</div><div class="rankemblem">'+(i===0?'🏆':'👤')+'</div><div class="rankwho"><b>'+name+'</b><small>'+sub+'</small></div><div class="rankscore"><b>'+fmt(p[scoreKey])+'</b><small>'+scoreLabel+'</small></div></div>';
  }).join('');
 }
 function renderStreets(rows){
  const board=document.querySelector('[data-ranklist="streets"]');if(!board)return;
  if(!rows.length){board.innerHTML='<div class="empty-state">Поки немає даних про гравців на вулицях.</div>';return;}
  board.innerHTML=rows.map((s,i)=>'<div class="rankrow-new"><div class="ranknum '+(i===0?'gold':i===1?'silver':i===2?'bronze':'')+'">'+(i+1)+'</div><div class="rankemblem">🏘️</div><div class="rankwho"><b>'+esc(s.street)+'</b><small>'+fmt(s.players)+' гравців · разом монет</small></div><div class="rankscore"><b>'+fmt(s.coins)+'</b><small>🪙</small></div></div>').join('');
  const ownStreet=localStorage.getItem('berezhanyChosenStreet')||'';
  const ownRow=rows.find(s=>s.street===ownStreet);
  const ownPlayers=document.getElementById('cityOwnStreetPlayers');if(ownPlayers)ownPlayers.textContent=fmt(ownRow?ownRow.players:0);
  const ownCoins=document.getElementById('cityOwnStreetCoins');if(ownCoins)ownCoins.textContent=fmt(ownRow?ownRow.coins:0);
 }
 let refreshing=false;
 window.refreshCommunityData=async function(){
  if(refreshing)return;refreshing=true;
  try{
   const [stats,coins,xp,level,streets]=await Promise.all([
    getJSON('/api/stats'),getJSON('/api/leaderboard?metric=coins&limit=20'),
    getJSON('/api/leaderboard?metric=xp&limit=20'),getJSON('/api/leaderboard?metric=level&limit=20'),
    getJSON('/api/leaderboard?metric=streets&limit=30')
   ]);
   setPlayerCount(stats.totalPlayers);
   renderPlayers('money',coins.rows||[]);renderPlayers('xp',xp.rows||[]);renderPlayers('level',level.rows||[]);renderStreets(streets.rows||[]);
  }catch(err){
   console.warn('Community data refresh failed:',err.message);
  }finally{refreshing=false;}
 };
 window.restoreCommunityStats();
 window.refreshCommunityData();
 setInterval(()=>{if(document.visibilityState==='visible')window.refreshCommunityData();},20000);
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')window.refreshCommunityData();});
})();
</script></body>
</html>
