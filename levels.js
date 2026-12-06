/* CV Arabic — ലെവൽ ഗെയിം & മത്സരം (Firebase ലീഡർബോർഡ് സഹിതം)
   ഈ ഫയൽ ഇല്ലെങ്കിലും ബാക്കി ആപ്പ് പ്രവർത്തിക്കും. Shadow DOM-ൽ ആയതിനാൽ ബാക്കി ആപ്പിന്റെ CSS-മായി കലരില്ല. */
(function () {
  var host = document.createElement("div"); host.id = "lvhost"; host.hidden = true; document.body.appendChild(host);
  var RT = host.attachShadow({ mode: "open" });
  RT.innerHTML = "<style>" + '\n:host([hidden]){display:none!important}:host{all:initial;display:block;font-family:"Noto Sans Malayalam",system-ui,sans-serif;color:#1c2b2a;line-height:1.5;-webkit-font-smoothing:antialiased}\n*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}\n:host{--teal:#0e5a57;--teal2:#0a3f3d;--teal3:#14a38b;--paper:#fbf5e6;--card:#fffdf7;--ink:#1c2b2a;--mut:#667a78;--line:#eadfc4;--gold:#f4a300;--gold2:#c77f00;--ok:#1f9d55;--bad:#d64545}\n.root{min-height:100vh;background:var(--paper);background-image:radial-gradient(600px 300px at 100% 0,rgba(20,163,139,.10),transparent 70%),radial-gradient(500px 300px at 0 100%,rgba(244,163,0,.10),transparent 70%);user-select:none;-webkit-user-select:none}\nbutton{font:inherit;cursor:pointer;touch-action:manipulation}\n[hidden]{display:none!important}\nh2{font-family:"Baloo Chettan 2","Noto Sans Malayalam",sans-serif;margin:0 0 10px;color:var(--teal2)}\n.screen{display:none;max-width:560px;margin:0 auto;padding:0 16px 48px}\n.screen.on{display:block;animation:fade .25s}\n@keyframes fade{from{opacity:.0;transform:translateY(6px)}to{opacity:1;transform:none}}\n/* ഹീറോ / ടോപ് ബാർ */\n.hdr{margin:0 -16px 14px;padding:14px 18px 20px;background:linear-gradient(160deg,var(--teal),var(--teal2));color:#fff;border-radius:0 0 30px 30px;box-shadow:0 14px 30px rgba(10,63,61,.25)}\n.hdr .row{display:flex;align-items:center;justify-content:space-between;gap:10px}\n.hdr h1{font-family:"Baloo Chettan 2",sans-serif;font-size:1.55rem;line-height:1.25;margin:12px 0 4px;font-weight:800}\n.hdr .sub{color:#cfeee7;font-size:.95rem}\n.hdr .arb{font-size:1.5rem;color:var(--gold);margin-top:2px}\n.ico{width:42px;height:42px;border-radius:14px;border:0;background:rgba(255,255,255,.16);color:#fff;font-size:1.25rem;display:grid;place-items:center}\n.bar{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 -16px 12px;padding:10px 14px;background:linear-gradient(160deg,var(--teal),var(--teal2));color:#fff;position:sticky;top:0;z-index:5}\n.bar b{font-family:"Baloo Chettan 2",sans-serif;font-size:1.1rem}\n#tm{font-size:.9rem;color:var(--gold);min-width:60px;text-align:center;font-weight:700}\n.prog{display:flex;align-items:center;gap:10px;margin-top:12px;font-size:.9rem;color:#d6efe9}\n.pbar{flex:1;height:10px;border-radius:99px;background:rgba(255,255,255,.2);overflow:hidden}\n.pbar i{display:block;height:100%;width:0;background:var(--gold);border-radius:99px;transition:width .5s}\n.card{background:var(--card);border:2px solid var(--line);border-radius:22px;padding:16px;margin-bottom:14px;box-shadow:0 8px 20px rgba(48,40,10,.07)}\nlabel{display:block;font-size:.85rem;color:var(--mut);margin:8px 0 4px;font-weight:600}\n.pw{position:relative}.pw input{padding-right:52px}\n.eye{position:absolute;right:6px;top:50%;transform:translateY(-50%);width:40px;height:40px;border:0;border-radius:10px;background:transparent;font-size:1.2rem}\ninput[type=text],input[type=password],input:not([type]){width:100%;padding:13px 14px;border-radius:14px;border:2px solid var(--line);background:#fff;color:var(--ink);font-size:1.05rem;font-family:inherit;user-select:text;-webkit-user-select:text}\ninput:focus{outline:0;border-color:var(--teal3)}\n.btn{display:block;width:100%;padding:13px 18px;border-radius:16px;border:2px solid var(--teal);background:var(--teal);color:#fff;font-family:"Baloo Chettan 2","Noto Sans Malayalam",sans-serif;font-size:1.05rem;font-weight:700;margin-top:12px;text-align:center}\n.btn:active{transform:translateY(2px)}\n.btn.gold{background:var(--gold);border-color:var(--gold);color:#3a2500;box-shadow:0 4px 0 var(--gold2)}\n.btn.gold:active{transform:translateY(3px);box-shadow:0 1px 0 var(--gold2)}\n.btn.ghost{background:transparent;color:var(--teal)}\n.btn.sm{display:inline-block;width:auto;padding:7px 14px;font-size:.9rem;margin-top:10px;border-radius:12px}\nh3.sec{font-family:"Baloo Chettan 2",sans-serif;color:var(--teal2);margin:18px 0 8px;font-size:1.2rem}\n/* ലെവൽ ടൈലുകൾ */\n.lvgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px}\n.lv{display:flex;align-items:center;gap:10px;text-align:left;padding:10px 12px;min-height:66px;border-radius:18px;border:2px solid var(--line);background:var(--card);color:var(--ink);font-family:inherit;box-shadow:0 3px 0 var(--line)}\n.lv:last-child:nth-child(odd){grid-column:1/-1}\n.lv b{flex:none;width:40px;height:40px;border-radius:13px;display:grid;place-items:center;background:#f0e8d0;font-size:1.1rem}\n.lv span{font-size:.88rem;font-weight:700;line-height:1.3}\n.lv.cur{background:linear-gradient(135deg,#fff7df,#ffedb8);border-color:var(--gold);box-shadow:0 3px 0 var(--gold2)}\n.lv.cur b{background:var(--gold);color:#3a2500}\n.lv.dn{background:#e4f6ea;border-color:#9bd9b4;box-shadow:0 3px 0 #9bd9b4}.lv.dn b{background:var(--ok);color:#fff}\n.lv.op b{background:#d9ecff}\n.lv span small{display:block;font-weight:600;color:#667a78;font-size:.75rem}\n.mb{display:block;height:6px;border-radius:9px;background:#eadfc4;margin-top:3px;overflow:hidden}.mb u{display:block;height:100%;border-radius:9px}\n.dash{display:flex;gap:12px;align-items:center;background:var(--card);border:2px solid var(--line);border-radius:22px;padding:14px;box-shadow:0 8px 20px rgba(48,40,10,.07)}\n.ringbox{text-align:center;flex:none}.rl b{display:block;font-family:"Baloo Chettan 2",sans-serif;font-size:1.15rem;color:var(--teal2);line-height:1.1}.rl small{color:var(--mut);font-size:.75rem}\n.chart{flex:1;min-width:0}.ct{font-size:.78rem;color:var(--mut);font-weight:700;margin-bottom:4px}\n.bars{display:flex;align-items:flex-end;gap:4px;height:92px;border-bottom:2px solid var(--line)}\n.bar1{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;background:none;border:0;padding:0}\n.bar1 i{display:block;width:100%;max-width:16px;border-radius:5px 5px 0 0;transition:height .5s}\n.bar1 em{font-style:normal;font-size:.62rem;color:var(--mut);margin-top:2px}\n.leg{display:flex;gap:8px;font-size:.62rem;color:var(--mut);margin-top:6px;flex-wrap:wrap}.leg u{display:inline-block;width:8px;height:8px;border-radius:3px;margin-right:3px}\n.btn.weak{background:#fff0ee;border-color:#ef5b4c;color:#a62f2f;text-align:left;font-size:.95rem}.btn.weak small{display:block;font-weight:600;color:#667a78}\n#lvt{font-family:"Baloo Chettan 2",sans-serif;font-weight:800;font-size:1.1rem}\n.dots{display:flex;gap:8px;justify-content:center;margin:4px 0}\n.dots i{width:16px;height:16px;border-radius:50%;background:#e6dcc0;transition:background .25s}\n.dots i.on{background:var(--ok);box-shadow:0 0 10px rgba(31,157,85,.6)}\n.cnt{text-align:center;font-size:.78rem;color:var(--mut);margin-bottom:10px}\n#prompt{text-align:center}\n.ml{font-size:1.15rem;font-weight:600;line-height:1.5}\n.ar{font-family:"Noto Naskh Arabic","Amiri","Traditional Arabic",serif}\n.big{font-size:3.4rem;line-height:1.6;color:var(--teal)}\n.tiles{display:flex;gap:10px;justify-content:center;direction:rtl;flex-wrap:wrap}\n.tile{background:#fff;border-radius:14px;padding:4px 16px;font-size:2.6rem;line-height:1.7;border:2px solid var(--line)}\n.tile.hl{border-color:var(--gold);background:#fff3c8}\n.opts{display:grid;grid-template-columns:1fr 1fr;gap:12px}\n.opts.row{display:flex;flex-direction:row-reverse;flex-wrap:wrap;justify-content:center}\n.opt{border:2px solid var(--line);background:var(--card);color:var(--ink);border-radius:20px;min-height:78px;padding:6px 10px;font-size:1.2rem;box-shadow:0 4px 0 var(--line);transition:transform .1s}\n.opt.ar{font-size:2.5rem;line-height:1.7}\n.opt:active{transform:translateY(3px);box-shadow:0 1px 0 var(--line)}\n.opt.ok,.tile.ok,.gap.ok{background:var(--ok)!important;color:#fff;border-color:#157a42;animation:pop .3s}\n.opt.bad,.tile.bad,.gap.bad{background:var(--bad)!important;color:#fff;border-color:#a62f2f;animation:shake .3s}\n.opt.sel,.tile.sel{border-color:var(--gold);background:#fff3c8}\n@keyframes pop{50%{transform:scale(1.07)}}\n@keyframes shake{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}\n.multi{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}\n.multi .opt{min-height:70px;font-size:2.2rem;padding:0}\n.gaprow{display:flex;direction:rtl;justify-content:center;align-items:center;flex-wrap:wrap;gap:4px;margin-top:6px}\n.gap{width:38px;height:70px;border-radius:12px;border:2px dashed var(--gold);background:#fff8e1;color:#fff;font-size:2rem;display:flex;align-items:center;justify-content:center}\n.gaprow .tile{font-size:2.4rem;padding:2px 8px}\n@media(max-width:430px){.gaprow .tile{font-size:1.9rem;padding:2px 4px}.gap{width:26px;height:58px}.big{font-size:3rem}}\n.acts{display:flex;gap:10px;margin-top:6px}.acts .btn{margin-top:8px}\n.dwrap{position:relative;margin:6px auto;border-radius:20px;background:#2a3942;border:3px solid var(--line);overflow:hidden;touch-action:none}\n.dwrap canvas{position:absolute;left:0;top:0;touch-action:none}\n.dwrap.ok{border-color:var(--ok)}.dwrap.bad{border-color:var(--bad)}\n.mask{position:fixed;inset:0;background:rgba(10,30,30,.6);display:none;align-items:center;justify-content:center;z-index:9;padding:18px}\n.mask.on{display:flex}\n.box{background:var(--card);border:2px solid var(--line);border-radius:26px;padding:22px;width:100%;max-width:420px;text-align:center;max-height:90vh;overflow:auto;animation:pop .35s;box-shadow:0 20px 50px rgba(0,0,0,.3)}\n.row3{display:flex;align-items:center;gap:10px;background:#f6efd8;border-radius:14px;padding:10px 12px;margin:8px 0;text-align:left}\n.row3 b{font-size:1.6rem}.row3 span{flex:1;font-weight:700}.row3 em{font-style:normal;color:var(--gold2);font-weight:700}\n#toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#000d;color:#fff;padding:10px 16px;border-radius:12px;font-size:.9rem;display:none;z-index:40;max-width:90%;text-align:center}\n#cert{width:100%;border-radius:12px;background:#fff;box-shadow:0 8px 24px #0004}\n.chk{display:flex;align-items:center;gap:8px;margin:12px 0;font-size:1rem;color:var(--ink)}\n.chk input{width:22px;height:22px}\n#mum{position:fixed;inset:0;z-index:30;display:none;flex-direction:column;align-items:center;justify-content:center;background:rgba(10,63,61,.9)}\n#mum.on{display:flex}\n#mum .mt{font-size:min(30vw,150px);line-height:1.6;background:linear-gradient(180deg,#fff3b0,#ffd166 45%,#f4a300);-webkit-background-clip:text;background-clip:text;color:transparent;animation:mpop .7s cubic-bezier(.2,1.4,.4,1)}\n#mum .ms{font-size:1.25rem;font-weight:700;color:#fff;animation:fade .6s .35s both}\n#fx{position:fixed;inset:0;width:100%;height:100%;z-index:31;pointer-events:none}\n@keyframes mpop{from{transform:scale(.2) rotate(-8deg);opacity:0}to{transform:none;opacity:1}}\n' + "</style>" + '<div class="root">\n<section id="home" class="screen on">\n  <div class="hdr"><div class="row"><button class="ico" id="lvExit" aria-label="തിരികെ">‹</button><button class="ico" id="trophyBtn" aria-label="ലീഡർബോർഡ്">🏆</button></div>\n    <h1>ലെവൽ ഗെയിം &amp; മത്സരം</h1><div class="sub">11 ലെവലുകൾ • ഹറക്കത്ത് • മദ്ദ് • ശദ്ദ് • വാക്കുകൾ</div><div class="arb ar" dir="rtl">تَعَلَّمِ الْعَرَبِيَّة</div>\n    <div class="prog"><div class="pbar"><i id="pfill"></i></div><span id="ptxt"></span></div></div>\n  <div class="card">\n    <h2>🏁 മത്സരം</h2>\n    <label>കോഡ്</label>\n    <div class="pw"><input id="code" type="password" placeholder="കോഡ് നൽകുക" autocapitalize="characters" autocomplete="new-password" spellcheck="false"><button type="button" class="eye" id="eye" aria-label="കോഡ് കാണിക്കുക">👁</button></div>\n    <label>പേര്</label>\n    <input id="pname" type="text" placeholder="നിങ്ങളുടെ പേര്" autocomplete="off">\n    <button class="btn gold" id="startComp">🏁 കോമ്പറ്റീഷൻ തുടങ്ങാം</button>\n  </div>\n  <button class="btn" id="startNormal">▶ സാധാരണ കളി (കോഡ് വേണ്ട)</button>\n  <button class="btn ghost" id="cont" hidden></button>\n  <h3 class="sec">നിങ്ങളുടെ സ്കോർ</h3><div id="dashBox"></div><button class="btn weak" id="weak" hidden></button>\n  <h3 class="sec">ലെവലുകൾ</h3>\n  <div id="lvgrid" class="lvgrid"></div>\n</section>\n<section id="game" class="screen">\n  <div class="bar"><button class="ico" id="back" aria-label="തിരികെ">←</button><div id="lvt"></div><div id="tm"></div><button class="ico" id="trophy2" aria-label="ലീഡർബോർഡ്">🏆</button></div>\n  <div class="dots" id="dots"></div>\n  <div class="cnt" id="cnt"></div>\n  <div id="prompt" class="card"></div>\n  <div id="ans"></div>\n  <div id="acts" class="acts"></div>\n</section>\n<section id="fin" class="screen">\n  <div class="bar"><button class="ico" id="finHome" aria-label="ഹോം">⌂</button><div id="lvt2" style="font-family:\'Baloo Chettan 2\',sans-serif;font-weight:800">🎉 അഭിനന്ദനങ്ങൾ!</div><span style="width:42px"></span></div>\n  <div class="card">\n    <label>സർട്ടിഫിക്കറ്റിലെ പേര്</label>\n    <input id="certName" type="text" placeholder="നിങ്ങളുടെ പേര്" autocomplete="off">\n    <label class="chk" id="hideWrap"><input type="checkbox" id="hideRank"> Hide Rank (റാങ്ക് മറയ്ക്കുക)</label>\n  </div>\n  <canvas id="cert"></canvas>\n  <button class="btn gold" id="dl">⬇ സർട്ടിഫിക്കറ്റ് ഡൗൺലോഡ്</button>\n  <button class="btn" id="wa" style="background:#25d366;border-color:#25d366;color:#052">🟢 WhatsApp ൽ ഷെയർ ചെയ്യുക</button>\n  <button class="btn ghost" id="finBoard">🏆 ലീഡർബോർഡ്</button>\n</section>\n<div id="mum"><div class="mt ar">مُمْتَاز</div><div class="ms">ലെവൽ പൂർത്തിയായി!</div></div>\n<canvas id="fx"></canvas>\n<div class="mask" id="mask"><div class="box" id="box"></div></div>\n<div id="toast"></div>\n</div>';
  var inited = false;

/* ================= CONFIG =================
 DB_URL: എല്ലാ ഫോണുകളിലും ഒരേ ലീഡർബോർഡ് കാണാൻ ഒരു Firebase Realtime Database URL നൽകുക
 (ഉദാ: "https://your-project-default-rtdb.firebaseio.com"; rules ൽ read/write ഓൺ ആക്കണം).
 ഒഴിച്ചിട്ടാൽ ലീഡർബോർഡ് ഈ ഫോണിൽ മാത്രം (localStorage) സേവ് ആകും. */
const CFG={DB_URL:"https://cv-game-fa1cb-default-rtdb.asia-southeast1.firebasedatabase.app",MASTER_H:559811118399194};
function h53(s,seed=0){let h1=0xdeadbeef^seed,h2=0x41c6ce57^seed;for(let i=0;i<s.length;i++){const ch=s.charCodeAt(i);h1=Math.imul(h1^ch,2654435761);h2=Math.imul(h2^ch,1597334677)}h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);return 4294967296*(2097151&h2)+(h1>>>0)}
const normCode=c=>String(c||'').trim().replace(/\s+/g,' ').toUpperCase();
const ck=c=>'k'+h53(normCode(c)).toString(36);
let MASTER=false;try{MASTER=localStorage.getItem('cv_master')==='1'}catch(e){}
function fetchT(u,o,ms=7000){const c=new AbortController(),t=setTimeout(()=>c.abort(),ms);return fetch(u,{...o,signal:c.signal}).finally(()=>clearTimeout(t))}

const $=s=>RT.querySelector(s);
const el=(t,c)=>{const e=document.createElement(t);if(c)e.className=c;return e};
const rnd=n=>Math.floor(Math.random()*n);
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=(a,n=1)=>shuf(a).slice(0,n);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt=s=>{s=Math.round(s);return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
function toast(t){const e=$('#toast');e.textContent=t;e.style.display='block';clearTimeout(toast.t);toast.t=setTimeout(()=>e.style.display='none',3500)}

/* ================= DATA ================= */
const FA='\u064E',KA='\u0650',DA='\u064F',SU='\u0652',SH='\u0651';
const LET=[["ا","അലിഫ്","ألف"],["ب","ബാഅ്","باء"],["ت","താഅ്","تاء"],["ث","സാഅ്","ثاء"],["ج","ജീം","جيم"],["ح","ഹാഅ്","حاء"],["خ","ഖാഅ്","خاء"],["د","ദാൽ","دال"],["ذ","ധാൽ","ذال"],["ر","റാഅ്","راء"],["ز","സായ്","زاي"],["س","സീൻ","سين"],["ش","ശീൻ","شين"],["ص","സ്വാദ്","صاد"],["ض","ദ്വാദ്","ضاد"],["ط","ത്വാഅ്","طاء"],["ظ","ള്വാഅ്","ظاء"],["ع","ഐൻ","عين"],["غ","ഗൈൻ","غين"],["ف","ഫാഅ്","فاء"],["ق","ഖാഫ്","قاف"],["ك","കാഫ്","كاف"],["ل","ലാം","لام"],["م","മീം","ميم"],["ن","നൂൻ","نون"],["ه","ഹാഅ്","هاء"],["و","വാവ്","واو"],["ي","യാഅ്","ياء"]];
const BASE=LET.slice(1);
const HN={[FA]:'ഫത്ഹ്',[KA]:'കസ്‌റ്',[DA]:'ദമ്മ്',[SU]:'സുകൂൻ'};
const U3=[['ب','ബ'],['ت','ത'],['ج','ജ'],['د','ദ'],['ر','ര'],['ش','ശ'],['ف','ഫ'],['ك','ക'],['ل','ല'],['م','മ'],['ن','ന'],['ه','ഹ'],['س','സ'],['ط','ട']];
const MSIGN={[FA]:'',[KA]:'ി',[DA]:'ു'};
const SIM={ب:'تثن',ت:'بثن',ث:'تبس',ج:'حخ',ح:'جخ',خ:'حج',د:'ذر',ذ:'دز',ر:'زد',ز:'رذ',س:'شص',ش:'سص',ص:'ضس',ض:'صط',ط:'ظض',ظ:'طض',ع:'غ',غ:'ع',ف:'ق',ق:'فك',ك:'لق',ل:'كن',م:'نه',ن:'مب',ه:'ح',و:'ر',ي:'ن',ا:'ل'};
const CL=s=>s.match(/[\u0621-\u064A][\u064B-\u0652]*/g)||[];

// ലെവൽ 5 – രണ്ടക്ഷര വാക്കുകൾ (അർത്ഥമുള്ളതും ഇല്ലാത്തതും)
const W5=[['مِنْ','മിൻ'],['عَنْ','അൻ'],['كَمْ','കം'],['لَمْ','ലം'],['لَنْ','ലൻ'],['هَلْ','ഹൽ'],['قَدْ','ഖദ്'],['بَلْ','ബൽ'],['دَمْ','ദം'],['بَتْ','ബത്'],['تَشْ','തശ്'],['نَفْ','നഫ്'],['مُنْ','മുൻ'],['بِتْ','ബിത്'],['دُفْ','ദുഫ്'],['لِجْ','ലിജ്']];
// ലെവൽ 6/7 – ശദ്ദ് വാക്കുകൾ
const W6=[['جَنَّة','ജന്ന'],['سُنَّة','സുന്ന'],['رَبَّ','റബ്ബ'],['حَجَّ','ഹജ്ജ'],['مَدَّ','മദ്ദ'],['شَدَّ','ശദ്ദ'],['عَلَّمَ','അല്ലമ'],['كَسَّرَ','കസ്സറ'],['نَزَّلَ','നസ്സല'],['مُحَمَّد','മുഹമ്മദ്'],['قَطَّعَ','ഖത്തഅ'],['دَرَّسَ','ദർറസ']];
// ലെവൽ 8/9/10 – മദ്ദ് വാക്കുകൾ ( * = മദ്ദ് അക്ഷരം )
const M8=[['كِ|تَ|*ا|بْ','കിതാബ്'],['بَ|*ا|بْ','ബാബ്'],['نُ|*و|رْ','നൂർ'],['فِ|*ي|لْ','ഫീൽ'],['قَ|*ا|لَ','ഖാല'],['دَ|*ا|رْ','ദാർ'],['كُ|*و|بْ','കൂബ്'],['جَ|*ا|مِ|عْ','ജാമിഅ്'],['قِ|*ي|لَ','ഖീല'],['يَ|قُ|*و|لُ','യഖൂലു'],['مَ|سِ|*ي|رْ','മസീർ'],['هَ|ذَ|*ا','ഹദാ'],['مَ|لِ|*ي|كْ','മലീക്'],['كَ|بِ|*ي|رْ','കബീർ'],['سَ|لَ|*ا|مْ','സലാം'],['كَ|رِ|*ي|مْ','കരീം'],['رَ|حِ|*ي|مْ','റഹീം'],['كَ|*ا|تِ|بْ','കാതിബ്'],['مِ|فْ|تَ|*ا|حْ','മിഫ്താഹ്'],['مِ|صْ|بَ|*ا|حْ','മിസ്ബാഹ്'],['سُ|لْ|طَ|*ا|نْ','സുൽത്താൻ'],['عُ|ثْ|مَ|*ا|نْ','ഉസ്മാൻ'],['يَ|عْ|قُ|*و|بْ','യഅ്ഖൂബ്'],['يَ|عْ|مَ|لُ|*و|نَ','യഅ്മലൂന'],['مُ|سْ|لِ|مُ|*و|نَ','മുസ്ലിമൂന']];
// ലെവൽ 11 – മദ്ദും ശദ്ദും
const W11=[['رَبَّنَا','റബ്ബനാ'],['كُرَّاسُ','കുർറാസു'],['قَوَّامُ','ഖവ്വാമു'],['نَجَّارْ','നജ്ജാർ'],['بَقَّالْ','ബഖ്ഖാൽ'],['جَمَّالُ','ജമ്മാലു'],['سَيَّارَةُ','സയ്യാറത്തു'],['تَوَّابُ','തവ്വാബു'],['عَلَّامُ','അല്ലാമു'],['حَدَّادْ','ഹദ്ദാദ്'],['خَبَّازُ','ഖബ്ബാസു']];

function mut(w){
  const c=CL(w),ops=[];
  c.forEach((x,i)=>{
    const b=x[0];
    if(SIM[b])ops.push(()=>{const n=[...c];n[i]=SIM[b][rnd(SIM[b].length)]+x.slice(1);return n.join('')});
    if(/[\u064E\u0650\u064F]/.test(x))ops.push(()=>{const n=[...c];const h=pick([FA,KA,DA].filter(z=>!x.includes(z)))[0];n[i]=x.replace(/[\u064E\u0650\u064F]/,h);return n.join('')});
    if(x.includes(SU))ops.push(()=>{const n=[...c];n[i]=x.replace(SU,pick([FA,KA,DA])[0]);return n.join('')});
    if(x.includes(SH))ops.push(()=>{const n=[...c];n[i]=x.replace(SH,'');return n.join('')});
    if(x==='ا'&&i>0)ops.push(()=>{const n=[...c];n.splice(i,1);return n.join('')});
  });
  return ops[rnd(ops.length)]();
}
function wordOpts(w,n=4){
  const s=new Set([w]);let t=0;
  while(s.size<n&&t++<60){const m=mut(w);if(m!==w)s.add(m)}
  return shuf([...s]).map(x=>({t:x,v:x,c:'ar'}));
}

/* ================= LEVELS ================= */
const LV=[null,
 {t:'അക്ഷരമാല',min:10},{t:'ഹറക്കത്ത് തിരിച്ചറിയൽ',min:6},{t:'ഹറക്കത്ത് വായന',min:8},{t:'മദ്ദ് അക്ഷരം',min:20},
 {t:'രണ്ടക്ഷര വാക്കുകൾ',min:8},{t:'ശദ്ദ് സ്ഥാനം',min:6},{t:'ശദ്ദ് അക്ഷരം',min:6},{t:'മദ്ദ് ഗ്യാപ്പ്',min:6},
 {t:'കൂട്ടിയെഴുത്ത്',min:4},{t:'വേർതിരിച്ചെഴുത്ത്',min:4},{t:'സമ്പൂർണ്ണ വാക്കുകൾ',min:8}];
const STREAK=4;
const LVI=[0,'ا','بَ','بِ','ـا','✍','بّ','جّ','⇄','🔗','✂','🏆'];

const GEN={};
GEN[1]=()=>{const pool=G&&G.seen?LET.filter(l=>!G.seen.has(l[0])):LET;const t=(pool.length?pool:LET)[rnd(pool.length||28)];const o=shuf([t,...pick(LET.filter(x=>x!==t),5)]);
  return{key:'1'+t[0],prompt:`<div class="ml big" style="font-size:46px">${t[1]}</div><div class="ml">ഈ അക്ഷരം തിരഞ്ഞെടുക്കുക</div>`,audio:t[2],kind:'choice',opts:o.map(x=>({t:x[0],v:x[0],c:'ar'})),ans:t[0]}};
GEN[2]=()=>{const hs=[FA,KA,DA,SU],h=hs[rnd(4)],nT=3+rnd(2);let it=[];
  for(let i=0;i<12;i++)it.push({l:BASE[rnd(BASE.length)][0],h:i<nT?h:pick(hs.filter(x=>x!==h))[0]});it=shuf(it);
  return{key:'2'+h+it.map(i=>i.l).join(''),prompt:`<div class="ml">ഈ ഹറകത്തുള്ള (${HN[h]}) എല്ലാ അക്ഷരങ്ങളും തിരഞ്ഞെടുക്കുക</div><div class="ar big">${BASE[rnd(BASE.length)][0]+h}</div>`,
  kind:'multi',items:it.map(i=>i.l+i.h),ans:it.map(i=>i.h===h)}};
GEN[3]=()=>{const [l,m]=U3[rnd(U3.length)],h=[FA,KA,DA][rnd(3)];const ans=l+h;const s=new Set([ans]);
  s.add(l+pick([FA,KA,DA].filter(x=>x!==h))[0]);
  pick(U3.filter(x=>x[0]!==l),2).forEach(x=>s.add(x[0]+h));
  return{key:'3'+ans,prompt:`<div class="ml big" style="font-size:54px">${m+MSIGN[h]}</div><div class="ml">ഇതിന്റെ ശരിയായ അറബി രൂപം?</div>`,audio:ans,kind:'choice',opts:shuf([...s]).map(x=>({t:x,v:x,c:'ar'})),ans}};
GEN[4]=()=>{const ls=pick(U3.filter(x=>x[0]!=='ي'&&x[0]!=='و'),3).map(x=>x[0]),hs=[FA,KA,DA],hl=rnd(3);
  const M={[FA]:'ا',[KA]:'ي',[DA]:'و'};
  const tiles=ls.map((l,i)=>`<span class="tile ar ${i===hl?'hl':''}">${l+hs[i]}</span>`).join('');
  return{key:'4'+ls[hl]+hs[hl]+rnd(99),prompt:`<div class="tiles">${tiles}</div><div class="ml" style="margin-top:8px">മഞ്ഞ ബോക്സിലെ അക്ഷരത്തെ നീട്ടാൻ ഏത് മദ്ദ് അക്ഷരം?</div>`,
  kind:'choice',row:1,opts:shuf([['ا','അലിഫ്'],['و','വാവ്'],['ي','യാഅ്']]).map(x=>({t:x[0],v:x[0],c:'ar'})),ans:M[hs[hl]]}};
GEN[5]=()=>{const [w,m]=W5[rnd(W5.length)];
  return{key:'5'+w,prompt:`<div class="ml">ഈ ഉച്ചാരണത്തിന് ശരിയായ വാക്ക്?</div><div class="ml big" style="font-size:44px">${m}</div>`,audio:w,kind:'choice',opts:wordOpts(w),ans:w}};
GEN[6]=()=>{const [w,m]=W6[rnd(W6.length)],c=CL(w);const clean=c.map(x=>x.replace(SH,''));
  return{key:'6'+w,prompt:`<div class="ml">ശദ്ദ് വരേണ്ട അക്ഷരം തൊടുക</div><div class="ml big" style="font-size:44px">${m}</div>`,audio:w,kind:'choice',row:1,
  opts:clean.map((x,i)=>({t:x,v:i,c:'ar'})),ans:c.findIndex(x=>x.includes(SH))}};
GEN[7]=()=>{const [w,m]=W6[rnd(W6.length)],c=CL(w);const sc=c.find(x=>x.includes(SH))[0];
  const letters=[...new Set(c.map(x=>x[0]))].filter(x=>x!==sc);
  const extra=Object.keys(SIM).filter(x=>!letters.includes(x)&&x!==sc);
  const o=shuf([sc,...pick(letters,2),...pick(extra,1)]);
  return{key:'7'+w,prompt:`<div class="ml">${m}</div><div class="ar big" style="font-size:54px">${w}</div><div class="ml">ശദ്ദ് വരുന്ന അക്ഷരം ഏത്?</div>`,audio:w,kind:'choice',opts:o.map(x=>({t:x,v:x,c:'ar'})),ans:sc}};
function parseM(s){const it=s.split('|'),mi=it.findIndex(x=>x[0]==='*');const parts=it.filter(x=>x[0]!=='*');return{it,mi,parts,ans:mi-1,mad:it[mi].slice(1),joined:it.map(x=>x.replace('*','')).join('')}}
GEN[8]=()=>{const all=M8.map(x=>[x,parseM(x[0])]);const la=G&&G.lastAns,lm=G&&G.lastMad;let pool=all.filter(x=>x[1].ans!==la&&x[1].mad!==lm);if(!pool.length)pool=all.filter(x=>x[1].ans!==la);if(!pool.length)pool=all;const [[s,m],p]=pool[rnd(pool.length)];
  return{key:'8'+s,prompt:`<div class="ml">മദ്ദ് അക്ഷരം വരേണ്ട സ്ഥാനം തൊടുക</div><div class="ml big" style="font-size:44px">${m}</div>`,audio:p.joined,kind:'gap',parts:p.parts,ans:p.ans,mad:p.mad}};
const M8S=M8.filter(x=>x[0].split('|').length<=4);
const NOJ='اأإآدذرزوؤة'; // ശേഷമുള്ള അക്ഷരവുമായി ചേരാത്ത അക്ഷരങ്ങൾ
GEN[9]=()=>{const [s,m]=M8S[rnd(M8S.length)],p=parseM(s),cl=p.it.map(x=>x.replace('*',''));
  const groups=[];let c=0;cl.forEach((x,i)=>{c++;if(NOJ.includes(x[0])&&i<cl.length-1){groups.push(c);c=0}});if(c)groups.push(c);
  const tiles=cl.map(x=>`<span class="tile ar" style="font-size:36px">${x}</span>`).join('');
  return{key:'9'+s,prompt:`<div class="ml">ഈ അക്ഷരങ്ങൾ കൂട്ടിച്ചേർത്ത് എഴുതുക (${m})</div><div class="tiles" style="margin-top:8px">${tiles}</div><div class="ml" style="font-size:14px;color:var(--mut);margin-top:8px">ചേരുന്നവ ചേർത്തും, ا د ذ ر ز و എന്നിവയ്ക്ക് ശേഷം ഗ്യാപ്പ് ഇട്ടും, ഹറക്കത്ത് സഹിതം</div>`,kind:'draw',cells:[p.joined],cl,groups}};
GEN[10]=()=>{const [s,m]=M8S[rnd(M8S.length)],p=parseM(s),cl=p.it.map(x=>x.replace('*',''));
  const jn=i=>i<cl.length-1&&!NOJ.includes(cl[i][0]);
  const ctx=cl.map((x,i)=>(i>0&&jn(i-1)?'‍':'')+x+(jn(i)?'‍':''));
  return{key:'10'+s,prompt:`<div class="ml">ഈ വാക്കിലെ അക്ഷരങ്ങൾ ഓരോന്നും ഒറ്റയ്ക്ക് എഴുതുമ്പോഴുള്ള രൂപത്തിൽ (ചേർക്കാതെ), ഹറക്കത്ത് സഹിതം, ഓരോ കള്ളിയിലും എഴുതുക (${m})</div><div class="ar big" style="font-size:54px">${p.joined}</div>`,audio:p.joined,kind:'draw',cells:cl,ctx}};
GEN[11]=()=>{const [w,m]=W11[rnd(W11.length)];
  return{key:'11'+w,prompt:`<div class="ml">ശരിയായ വാക്ക് തിരഞ്ഞെടുക്കുക</div><div class="ml big" style="font-size:44px">${m}</div>`,audio:w,kind:'choice',opts:wordOpts(w),ans:w}};

/* ================= AUDIO ================= */
let voice=null,spk=0,warned=false;
function loadV(){if(!('speechSynthesis' in window))return;voice=speechSynthesis.getVoices().find(v=>/^ar/i.test(v.lang))||null}
if('speechSynthesis' in window){loadV();speechSynthesis.onvoiceschanged=loadV}
function stopSay(){spk++;if('speechSynthesis' in window)speechSynthesis.cancel()}
function say(text,times=3){
  if(!('speechSynthesis' in window)){return}
  if(!voice&&!warned){warned=true;toast('ഈ ഫോണിൽ അറബി ശബ്ദം കണ്ടില്ല. Settings → Text-to-speech ൽ Arabic വോയ്സ് ഇൻസ്റ്റാൾ ചെയ്യുക.')}
  speechSynthesis.cancel();const id=++spk;let i=0;
  const one=()=>{if(id!==spk||i>=times)return;i++;const u=new SpeechSynthesisUtterance(text);u.lang='ar-SA';if(voice)u.voice=voice;u.rate=.7;u.onend=()=>setTimeout(one,450);speechSynthesis.speak(u)};
  setTimeout(one,60);
}

/* ================= STORAGE / BOARD ================= */
let S={mode:'normal',code:'',name:'',key:'normal'};
let P={level:1,done:[],points:0,time:0,rank:null,ls:{streak:0,correct:0}};
let G=null;
const defP=()=>({level:1,done:[],points:0,time:0,rank:null,best:{},ls:{streak:0,correct:0}});
const PQ=150,need=n=>n===1?28:LV[n].min,maxOf=n=>need(n)*PQ,totMax=()=>{let t=0;for(let n=1;n<=11;n++)t+=maxOf(n);return t};
const sumBest=()=>{let t=0;for(let n=1;n<=11;n++)t+=(P.best&&P.best[n])||0;return t};
function loadP(){try{P=JSON.parse(localStorage.getItem('cvp_'+S.key))||defP()}catch(e){P=defP()}
  if(!P.best){P.best={};const d=P.done||[];if(d.length&&P.points){const each=Math.round(P.points/d.length);d.forEach(n=>{P.best[n]=Math.min(each,maxOf(n))})}}
  P.points=sumBest()}
function save(){try{localStorage.setItem('cvp_'+S.key,JSON.stringify(P));localStorage.setItem('cv_last',JSON.stringify(S))}catch(e){}}
async function dbGet(code){
  const k=ck(code);
  if(CFG.DB_URL){try{const r=await fetchT(`${CFG.DB_URL}/comps/${k}.json`);const j=await r.json();return j?Object.values(j):[]}catch(e){}}
  try{return JSON.parse(localStorage.getItem('cvb_'+k)||'[]')}catch(e){return[]}
}
async function dbPut(code,en){
  const c=ck(code),k=en.name.toLowerCase().replace(/[.#$\[\]\/]/g,'_');
  const better=(n,o)=>!o||n.points>o.points||(n.points===o.points&&n.time<=o.time);
  if(CFG.DB_URL){
    const u=`${CFG.DB_URL}/comps/${c}/${encodeURIComponent(k)}.json`;
    try{
      let o=null;try{o=await (await fetchT(u)).json()}catch(e){}
      if(!better(en,o))return;          // നേടിയ ഉയർന്ന പോയിന്റ് ഒരിക്കലും കുറയില്ല
      await fetchT(u,{method:'PUT',body:JSON.stringify(en)});return}catch(e){}}
  const a=await dbGet(code),o=a.find(x=>x.name.toLowerCase()===en.name.toLowerCase());
  if(!better(en,o))return;
  const b=a.filter(x=>x.name.toLowerCase()!==en.name.toLowerCase());b.push(en);
  try{localStorage.setItem('cvb_'+c,JSON.stringify(b))}catch(e){}
}
const sortB=a=>a.sort((x,y)=>y.points-x.points||x.time-y.time);
async function pushBoard(final){
  if(S.mode!=='comp')return;
  await dbPut(S.code,{name:S.name,points:P.points,time:Math.round(P.time),level:P.done.length,done:!!final,ts:Date.now()});
}
async function showBoard(code){
  if(!code){toast('ആദ്യം കോഡ് നൽകുക');return}
  const b=sortB(await dbGet(code));
  let h=`<h2>🏆 ലീഡർബോർഡ്</h2>`;
  if(!b.length)h+='<p>ഇതുവരെ ആരും കളിച്ചിട്ടില്ല.</p>';
  b.slice(0,3).forEach((x,i)=>{h+=`<div class="row3"><b>${['🥇','🥈','🥉'][i]}</b><span>${esc(x.name)}</span><em>${x.points} pts · ${fmt(x.time)}</em></div>`});
  if(S.mode==='comp'&&S.code===code){const r=b.findIndex(x=>x.name.toLowerCase()===S.name.toLowerCase());if(r>2)h+=`<p>നിങ്ങളുടെ സ്ഥാനം: ${r+1}</p>`}
  if(!CFG.DB_URL)h+='<p style="font-size:12px;color:var(--mut)">ഓൺലൈൻ ലീഡർബോർഡ് സജ്ജമാക്കിയിട്ടില്ല: ഈ ഫോണിലെ കളിക്കാർ മാത്രം</p>';
  modal(h,[['അടയ്ക്കുക',null]]);
}
function modal(html,btns){
  const b=$('#box');b.innerHTML=html;
  btns.forEach(([t,f,c])=>{const x=el('button','btn '+(c||''));x.textContent=t;x.onclick=()=>{$('#mask').classList.remove('on');f&&f()};b.appendChild(x)});
  $('#mask').classList.add('on');
}

/* ================= NAVIGATION ================= */
function show(id){RT.querySelectorAll('.screen').forEach(s=>s.classList.toggle('on',s.id===id));window.scrollTo(0,0)}
const pctOf=n=>Math.min(100,Math.round(((P.best&&P.best[n])||0)/maxOf(n)*100));
const colOf=p=>p>=85?'#1f9d55':p>=60?'#f4a300':'#ef5b4c';
function dash(){
  const tot=P.points,mx=totMax(),pc=Math.round(tot/mx*100),R=46,C=2*Math.PI*R;
  const ring=`<svg viewBox="0 0 120 120" width="118" height="118" role="img" aria-label="ആകെ ${tot} / ${mx}"><circle cx="60" cy="60" r="${R}" fill="none" stroke="#eadfc4" stroke-width="13"/><circle cx="60" cy="60" r="${R}" fill="none" stroke="${colOf(pc)}" stroke-width="13" stroke-linecap="round" stroke-dasharray="${(C*pc/100).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 60 60)"/><text x="60" y="58" text-anchor="middle" font-size="24" font-weight="800" fill="#0a3f3d" font-family="Baloo Chettan 2,sans-serif">${pc}%</text><text x="60" y="78" text-anchor="middle" font-size="11" fill="#667a78">ആകെ</text></svg>`;
  let bars='';for(let n=1;n<=11;n++){const p=pctOf(n),h=Math.max(4,p*.7);bars+=`<button class="bar1" data-n="${n}" aria-label="ലെവൽ ${n}: ${p}%"><i style="height:${h}px;background:${P.done.includes(n)||p?colOf(p):'#eadfc4'}"></i><em>${n}</em></button>`}
  return `<div class="dash"><div class="ringbox">${ring}<div class="rl"><b>⭐ ${tot}</b><small>/ ${mx} പോയിന്റ്</small></div></div><div class="chart"><div class="ct">ലെവൽ തിരിച്ചുള്ള സ്കോർ</div><div class="bars">${bars}</div><div class="leg"><span><u style="background:#1f9d55"></u>85%+</span><span><u style="background:#f4a300"></u>60%+</span><span><u style="background:#ef5b4c"></u>കുറവ്</span></div></div></div>`;
}
function weakest(){let w=0,wp=101;P.done.forEach(n=>{const p=pctOf(n);if(p<wp){wp=p;w=n}});return w&&wp<85?w:0}
function renderHome(){
  const g=$('#lvgrid');g.innerHTML='';
  $('#dashBox').innerHTML=dash();
  RT.querySelectorAll('.bar1').forEach(b=>b.onclick=()=>startLevel(+b.dataset.n,P.done.includes(+b.dataset.n)));
  const wk=weakest(),wb=$('#weak');
  if(wk){wb.hidden=false;wb.innerHTML=`🎯 ഏറ്റവും കുറവ് മാർക്ക്: ലെവൽ ${wk} – ${esc(LV[wk].t)} (${pctOf(wk)}%) <small>വീണ്ടും കളിച്ച് കൂട്ടാം</small>`;wb.onclick=()=>startLevel(wk,true)}else wb.hidden=true;
  for(let n=1;n<=11;n++){
    const st=P.done.includes(n)?'dn':n===P.level?'cur':'op',p=pctOf(n),bst=(P.best&&P.best[n])||0;
    const b=el('button','lv '+st);
    b.innerHTML=`<b>${st==='dn'?'✓':LVI[n]}</b><span>${esc(LV[n].t)}<small>${bst}/${maxOf(n)}</small><i class="mb"><u style="width:${p}%;background:${colOf(p)}"></u></i></span>`;
    b.onclick=()=>startLevel(n,P.done.includes(n));
    g.appendChild(b);
  }
  const dn=P.done.length;
  $('#pfill').style.width=(dn/11*100)+'%';$('#ptxt').textContent=`${dn}/11`+(MASTER?' 🔓':'');
  const c=$('#cont');
  if(P.done.length>=11){c.hidden=false;c.textContent='🎓 സർട്ടിഫിക്കറ്റ് കാണുക'}
  else if(P.done.length||P.ls.streak||P.points){c.hidden=false;c.textContent=`⏩ തുടരുക – ലെവൽ ${P.level}`}
  else c.hidden=true;
  show('home');
}
function setSession(s){S=s;loadP();save()}
$('#startNormal').onclick=()=>{setSession({mode:'normal',code:'',name:'',key:'normal'});go()};
$('#startComp').onclick=()=>{
  const code=normCode($('#code').value),name=$('#pname').value.trim();
  if(code&&h53(code)===CFG.MASTER_H){MASTER=true;try{localStorage.setItem('cv_master','1')}catch(e){}$('#code').value='';toast('🔓 എല്ലാ ലെവലുകളും അൺലോക്ക് ആയി');renderHome();return}
  if(!code||!name){toast('കോഡും പേരും നൽകുക');return}
  if(!CFG.DB_URL)toast('ശ്രദ്ധിക്കുക: ഓൺലൈൻ ലീഡർബോർഡ് സജ്ജമാക്കിയിട്ടില്ല, ഈ ഫോണിൽ മാത്രം സേവ് ആകും');
  setSession({mode:'comp',code,name,key:'c|'+ck(code)+'|'+name.toLowerCase()});go();
};
$('#cont').onclick=go;
$('#eye').onclick=()=>{const i=$('#code');i.type=i.type==='password'?'text':'password'};
function go(){P.done.length>=11?showDone():startLevel(Math.min(P.level,11),false)}
$('#trophyBtn').onclick=()=>showBoard(normCode($('#code').value)||S.code);
$('#trophy2').onclick=()=>showBoard(S.code);
$('#back').onclick=()=>{addTime();save();stopSay();G=null;renderHome()};
$('#finHome').onclick=()=>renderHome();
$('#finBoard').onclick=()=>showBoard(S.code);

/* ================= GAME CORE ================= */
function startLevel(n,practice){
  const resume=!practice&&n===P.level&&!P.done.includes(n);
  G={n,practice,streak:resume?P.ls.streak:0,correct:resume?P.ls.correct:0,wq:[],since:9,t0:Date.now(),hint:true,last:null,lock:0,seen:new Set(resume&&P.ls.seen?P.ls.seen:[])};
  $('#lvt').textContent=`ലെവൽ ${n}`+(practice?' (പ്രാക്ടീസ്)':'');
  $('#tm').textContent='';
  show('game');nextQ();
}
function addTime(){if(G&&G.t0){const d=(Date.now()-G.t0)/1000;if(!G.practice)P.time+=d;G.t0=Date.now()}}
setInterval(()=>{if(G&&S.mode==='comp'&&$('#game').classList.contains('on'))$('#tm').textContent='⏱ '+fmt(P.time+(Date.now()-G.t0)/1000)},500);
function hud(){
  $('#dots').innerHTML=Array.from({length:STREAK},(_,i)=>`<i class="${i<G.streak?'on':''}"></i>`).join('');
  $('#cnt').textContent=`തുടർച്ചയായ ശരി: ${G.streak}/${STREAK} · ${G.n===1?'അക്ഷരങ്ങൾ: '+G.seen.size+'/28':'ശരി ഉത്തരങ്ങൾ: '+G.correct+'/'+LV[G.n].min}`+(G.wq.length?` · ആവർത്തിക്കാൻ: ${G.wq.length}`:'')+` · ⭐ ഈ കളി: ${G.pend||0}/${maxOf(G.n)} · മികച്ചത്: ${(P.best&&P.best[G.n])||0}`;
}
function nextQ(){
  let q;
  if(G.wq.length&&G.since>=2){q=G.wq[0];if(q===G.last&&G.wq.length>1)q=G.wq[1];if(q.kind==='choice')q.opts=shuf(q.opts)}
  else{for(let t=0;t<8;t++){q=GEN[G.n]();if(!G.last||q.key!==G.last.key)break}}
  G.last=q;render(q);
}
const R={};
function render(q){
  G.q=q;G.lock=0;G.qt=Date.now();if(q.kind==='gap'){G.lastAns=q.ans;G.lastMad=q.mad}
  $('#prompt').innerHTML=q.prompt+(q.audio?`<button class="btn sm" id="rep">🔊 വീണ്ടും കേൾക്കുക</button>`:'');
  const A=$('#ans');A.innerHTML='';$('#acts').innerHTML='';
  if(q.audio){$('#rep').onclick=()=>say(q.audio);say(q.audio)}else stopSay();
  R[q.kind](q,A);hud();
}
function finishQ(ok){
  const q=G.q;addTime();
  if(ok){if(G.n===1)G.seen.add(q.ans);G.streak++;G.correct++;G.pend=Math.min(maxOf(G.n),(G.pend||0)+100+Math.max(0,50-Math.floor((Date.now()-G.qt)/400)));G.wq=G.wq.filter(x=>x!==q)}
  else{G.streak=0;G.pend=Math.max(0,(G.pend||0)-40);if(!G.wq.includes(q))G.wq.push(q);G.since=0}
  G.since++;
  if(!G.practice&&G.n===P.level)P.ls={streak:G.streak,correct:G.correct,seen:[...G.seen]};
  save();hud();
  setTimeout(()=>{if(G&&G.streak>=STREAK&&G.correct>=LV[G.n].min&&!G.wq.length&&(G.n!==1||G.seen.size>=28))levelDone();else if(G)nextQ()},ok?650:1500);
}
R.choice=(q,A)=>{
  const g=el('div','opts'+(q.row?' row':''));
  q.opts.forEach(o=>{const b=el('button','opt '+o.c);b.textContent=o.t;
    b.onclick=()=>{if(G.lock)return;G.lock=1;const ok=o.v===q.ans;b.classList.add(ok?'ok':'bad');
      if(!ok)[...g.children].forEach((c,i)=>{if(q.opts[i].v===q.ans)c.classList.add('ok')});finishQ(ok)};
    g.appendChild(b)});
  A.appendChild(g);
};
R.multi=(q,A)=>{
  const g=el('div','multi'),sel=q.items.map(()=>false),bs=[];
  q.items.forEach((t,i)=>{const b=el('button','opt ar');b.textContent=t;b.onclick=()=>{if(G.lock)return;sel[i]=!sel[i];b.classList.toggle('sel',sel[i])};bs.push(b);g.appendChild(b)});
  A.appendChild(g);
  const c=el('button','btn gold');c.textContent='✔ പരിശോധിക്കുക';
  c.onclick=()=>{if(G.lock)return;G.lock=1;let ok=true;
    bs.forEach((b,i)=>{b.classList.remove('sel');if(q.ans[i]&&sel[i])b.classList.add('ok');else if(q.ans[i]){b.classList.add('ok');ok=false}else if(sel[i]){b.classList.add('bad');ok=false}});finishQ(ok)};
  $('#acts').appendChild(c);
};
R.gap=(q,A)=>{
  const row=el('div','gaprow'),gs=[];
  q.parts.forEach((p,i)=>{
    const t=el('span','tile ar');t.textContent=p;row.appendChild(t);
    const g=el('button','gap');g.onclick=()=>{if(G.lock)return;G.lock=1;const ok=i===q.ans;g.classList.add(ok?'ok':'bad');g.textContent=ok?q.mad:'';
      if(!ok){gs[q.ans].classList.add('ok');gs[q.ans].textContent=q.mad}finishQ(ok)};
    gs.push(g);row.appendChild(g);
  });
  A.appendChild(row);
};
function mk(W,H){const c=document.createElement('canvas');c.width=W;c.height=H;return c}
function paintCell(ctx,W,H,N,i,t,dil){
  const cw=W/N,cx=W-(i+.5)*cw;ctx.save();ctx.direction='rtl';ctx.textAlign='center';ctx.textBaseline='middle';
  let fs=120;ctx.font=`700 ${fs}px "Noto Naskh Arabic","Amiri",serif`;
  const m=ctx.measureText(t).width||1;fs=Math.min(fs*(cw*.8)/m,H*.5);
  ctx.font=`700 ${fs}px "Noto Naskh Arabic","Amiri",serif`;
  ctx.fillText(t,cx,H*.55);
  if(dil){ctx.lineWidth=26;ctx.lineJoin='round';ctx.strokeText(t,cx,H*.55)}
  ctx.restore();
}
/* ===== കൈയെഴുത്ത് പരിശോധന v2 ===== */
const GS=32,ZW='‍',ZN='‌',MARKS_RE=/[ً-ْ]/g;
function dil(g,r){const o=new Uint8Array(GS*GS);for(let y=0;y<GS;y++)for(let x=0;x<GS;x++)if(g[y*GS+x])for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){const yy=y+dy,xx=x+dx;if(yy>=0&&yy<GS&&xx>=0&&xx<GS)o[yy*GS+xx]=1}return o}
// ഒരു ഭാഗത്തെ (x0..x1) മഷിയെ അക്ഷരശരീരം (body) / ചെറിയ അടയാളങ്ങൾ (പുള്ളി, ഹറക്കത്ത്) എന്നിങ്ങനെ വേർതിരിക്കുന്നു
function inkComps(data,W,H,x0,x1){
  x0=Math.max(0,x0|0);x1=Math.min(W,x1|0);
  const m=new Uint8Array(W*H),dl=new Uint8Array(W*H);let n=0,ax0=1e9,ay0=1e9,ax1=-1,ay1=-1;
  for(let y=0;y<H;y++)for(let x=x0;x<x1;x++)if(data[(y*W+x)*4+3]>40){m[y*W+x]=1;n++;if(x<ax0)ax0=x;if(x>ax1)ax1=x;if(y<ay0)ay0=y;if(y>ay1)ay1=y}
  if(n<30)return null;
  const R=2;
  for(let y=0;y<H;y++)for(let x=x0;x<x1;x++)if(m[y*W+x])for(let dy=-R;dy<=R;dy++){const yy=y+dy;if(yy<0||yy>=H)continue;for(let dx=-R;dx<=R;dx++){const xx=x+dx;if(xx>=x0&&xx<x1)dl[yy*W+xx]=1}}
  const seen=new Uint8Array(W*H),comps=[];
  for(let y=0;y<H;y++)for(let x=x0;x<x1;x++){
    const p=y*W+x;if(!dl[p]||seen[p])continue;
    const st=[p];seen[p]=1;const k={a:0,x0:1e9,x1:-1,y0:1e9,y1:-1,sy:0,px:[]};
    while(st.length){const q=st.pop(),qy=(q/W)|0,qx=q-qy*W;
      if(m[q]){k.a++;k.sy+=qy;k.px.push(q);if(qx<k.x0)k.x0=qx;if(qx>k.x1)k.x1=qx;if(qy<k.y0)k.y0=qy;if(qy>k.y1)k.y1=qy}
      for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const nx=qx+dx,ny=qy+dy;if(nx<x0||nx>=x1||ny<0||ny>=H)continue;const k2=ny*W+nx;if(dl[k2]&&!seen[k2]){seen[k2]=1;st.push(k2)}}}
    if(k.a)comps.push(k);
  }
  return{comps,W,H,big:Math.max(ax1-ax0+1,ay1-ay0+1)};
}
function shapeInfo(data,W,H,x0,x1){
  const ic=inkComps(data,W,H,x0,x1);if(!ic)return null;
  const{comps,big}=ic;
  const ext=c=>Math.max(c.x1-c.x0+1,c.y1-c.y0+1);
  const mx=comps.reduce((a,c)=>c.a>a.a?c:a,comps[0]);
  let body=comps.filter(c=>c===mx||ext(c)>=.5*ext(mx)||c.a>=.35*mx.a);
  const nm=comps.length-body.length;
  let bx0=1e9,by0=1e9,bx1=-1,by1=-1;body.forEach(c=>{bx0=Math.min(bx0,c.x0);bx1=Math.max(bx1,c.x1);by0=Math.min(by0,c.y0);by1=Math.max(by1,c.y1)});
  const bw=bx1-bx0+1,bh=by1-by0+1,g=new Uint8Array(GS*GS);let n=0;
  body.forEach(c=>c.px.forEach(q=>{const y=(q/W)|0,x=q-y*W;g[Math.min(GS-1,((y-by0)*GS/bh)|0)*GS+Math.min(GS-1,((x-bx0)*GS/bw)|0)]=1;n++}));
  return{g,n,asp:bw/bh,nm};
}
function shapeScore(u,t,dr=2){
  if(!u||!t||u.n<30)return 0;
  const r=u.asp/t.asp;if(r<.4||r>2.5)return 0;
  const da=dil(u.g,dr),db=dil(t.g,dr);let ca=0,cb=0,cov=0,pre=0;
  for(let i=0;i<GS*GS;i++){if(u.g[i]){ca++;if(db[i])pre++}if(t.g[i]){cb++;if(da[i])cov++}}
  return Math.min(cov/cb,pre/ca);
}
// ടെംപ്ലേറ്റ് ചിത്രം: ഒരു ടെക്സ്റ്റ് (ഒറ്റ വാക്ക്/അക്ഷരം) ഒരു കള്ളിയിൽ വരച്ച് shapeInfo എടുക്കുന്നു
const _tc={};
function tmplInfo(txt){
  if(_tc[txt])return _tc[txt];
  const W=240,H=170,c=mk(W,H),x=c.getContext('2d');x.fillStyle='#000';paintCell(x,W,H,1,0,txt);
  return _tc[txt]=shapeInfo(x.getImageData(0,0,W,H).data,W,H,0,W);
}
const stripH=t=>t.replace(MARKS_RE,'');
try{document.fonts.addEventListener('loadingdone',()=>{for(const k in _tc)delete _tc[k]})}catch(e){}
// ഒരു അക്ഷരം ഓരോ രൂപത്തിൽ: ഒറ്റയ്ക്ക് / തുടക്കം / നടുവ് / അവസാനം
const FORMS={iso:[ZN,ZN],ini:[ZN,ZW],med:[ZW,ZW],fin:[ZW,ZN]};
function formStr(parts,i,f){return parts.map((x,j)=>j===i?FORMS[f][0]+x+FORMS[f][1]:x).join('')}
// രൂപങ്ങൾ തമ്മിൽ വ്യത്യാസമുള്ള ഭാഗം മാത്രം നോക്കുന്നു: കുട്ടി എഴുതിയത് ശരിയായ രൂപത്തിന്റെ ഭാഗത്താണോ, മറ്റേ (തെറ്റായ) രൂപത്തിന്റെ ഭാഗത്താണോ കൂടുതൽ?
function diffScore(u,good,t,r){
  const dg=dil(good.g,r),dt=dil(t.g,r),du=dil(u.g,r);let go=0,vo=0,gc=0,vc=0;
  for(let i=0;i<GS*GS;i++){
    if(good.g[i]&&!dt[i]){go++;if(du[i])gc++}
    if(t.g[i]&&!dg[i]){vo++;if(du[i])vc++}
  }
  if(go<10||vo<10)return null;
  return{a:gc/go,b:vc/vo};
}
function compete(u,good,others,th=.25){
  const sg=shapeScore(u,good);let worst=-9,bk=null;
  others.forEach(([k,t])=>{const d=diffScore(u,good,t,1);if(d&&d.b>.45&&d.b-d.a>worst){worst=d.b-d.a;bk=k}});
  return{sg,bk:worst>th?bk:null};
}
function dedupe(good,list){return list.filter(([k,t])=>shapeScore(t,good)<.92)}

// ലെവൽ 10: ഓരോ കള്ളിയിലും ഒറ്റയ്ക്കുള്ള രൂപം
function checkIsolated(u,W,H,cells){
  const N=cells.length;let why='';
  for(let i=0;i<N;i++){
    const x0=W-(i+1)*W/N,x1=W-i*W/N,gu=shapeInfo(u,W,H,x0,x1);
    if(!gu||gu.n<60){return{ok:false,msg:'ഓരോ കള്ളിയിലും അക്ഷരം എഴുതണം'}}
    const base=cells[i];
    const iso=tmplInfo(base);
    const others=dedupe(iso,['ini','med','fin'].map(f=>[f,tmplInfo(f==='ini'?base+ZW:f==='med'?ZW+base+ZW:ZW+base)]));
    const r=compete(gu,iso,others,.4);
    if(r.sg<.25)return{ok:false,msg:'ഒറ്റയ്ക്കുള്ള അക്ഷരരൂപം പൊരുത്തപ്പെടുന്നില്ല'};
    if(r.bk)return{ok:false,msg:'ഇത് വാക്കിൽ ചേർന്നുവരുന്ന രൂപമാണ്; ഒറ്റയ്ക്ക് എഴുതുമ്പോഴുള്ള (ചേർക്കാത്ത) രൂപത്തിൽ എഴുതുക'};
  }
  return{ok:true,msg:''};
}
// ലെവൽ 9: ചേർത്തെഴുത്ത് – ചേരേണ്ടവ ചേർന്നോ, ഓരോ ഭാഗത്തും അക്ഷരരൂപം (തുടക്കം/നടുവ്/അവസാനം) ശരിയാണോ
function checkJoined(u,W,H,cl,groups){
  const ic=inkComps(u,W,H,0,W);if(!ic||ic.comps.reduce((a,c)=>a+c.a,0)<60)return{ok:false,msg:'വളരെ കുറച്ച് മാത്രമേ എഴുതിയുള്ളൂ'};
  const bodyMin=.42*ic.big;
  const cs=ic.comps.filter(c=>Math.max(c.x1-c.x0+1,c.y1-c.y0+1)>=bodyMin).sort((a,b)=>(b.x0+b.x1)-(a.x0+a.x1));
  if(cs.length>groups.length)return{ok:false,msg:`ചേരേണ്ട അക്ഷരങ്ങൾ ചേർന്നിട്ടില്ല. ${groups.length} ഭാഗങ്ങളായി എഴുതിയാൽ മതി, നിങ്ങൾ ${cs.length} ഭാഗങ്ങളായാണ് എഴുതിയത്.`};
  // ഗ്രൂപ്പുകളായി അക്ഷരങ്ങൾ
  const gs=[];let k=0;groups.forEach(n=>{gs.push(cl.slice(k,k+n));k+=n});
  const test=(userInfo,parts)=>{
    const good=tmplInfo(parts.join(''));
    let others=[];
    parts.forEach((x,i)=>['iso','ini','med','fin'].forEach(f=>others.push([f+i,tmplInfo(formStr(parts,i,f))])));
    others.push(['all',tmplInfo(parts.join(ZN))]);
    others=dedupe(good,others);
    const r=compete(userInfo,good,others);
    if(r.sg<.3)return{ok:false,msg:'അക്ഷരങ്ങളുടെ രൂപം പൊരുത്തപ്പെടുന്നില്ല'};
    if(r.bk){
      const m=/^(iso|ini|med|fin)(\d+)?$/.exec(r.bk);
      return{ok:false,msg:m&&m[2]!==undefined?`"${stripH(parts[+m[2]])[0]}" വാക്കിൽ ഈ സ്ഥാനത്ത് വരുമ്പോൾ അതിന്റെ രൂപം മാറും. ചേർന്നുവരുന്ന രൂപത്തിൽ എഴുതുക`:'അക്ഷരരൂപങ്ങൾ ചേർക്കുമ്പോൾ മാറും, ശരിയായ രൂപത്തിൽ ചേർത്ത് എഴുതുക'};
    }
    return{ok:true,msg:''};
  };
  // ആദ്യം മുഴുവൻ വാക്കും ഒന്നായി നോക്കുന്നു; ശരിയല്ലെങ്കിൽ ഭാഗം ഭാഗമായും നോക്കുന്നു (ഗ്യാപ്പിന്റെ നീളം കുട്ടികൾക്ക് മാറാം)
  const whole=test(shapeInfo(u,W,H,0,W),cl);
  if(whole.ok)return whole;
  if(cs.length===groups.length&&groups.length>1){
    let allOk=true;
    for(let i=0;i<cs.length&&allOk;i++){
      const c=cs[i];if(!test(shapeInfo(u,W,H,c.x0-3,c.x1+4),gs[i]).ok)allOk=false;
    }
    if(allOk)return{ok:true,msg:''};
  }
  return whole;
}

R.draw=(q,A)=>{
  const N=q.cells.length,W=Math.min(A.clientWidth||340,520),H=N===1?200:170;
  const wrap=el('div','dwrap');wrap.style.cssText=`width:${W}px;height:${H}px`;
  const gc=mk(W,H),dc=mk(W,H);wrap.append(gc,dc);A.appendChild(wrap);
  const g=gc.getContext('2d'),d=dc.getContext('2d');
  const ghost=(col,al)=>{g.clearRect(0,0,W,H);g.strokeStyle='rgba(255,255,255,.25)';g.setLineDash([6,6]);
    for(let i=1;i<N;i++){g.beginPath();g.moveTo(W*i/N,10);g.lineTo(W*i/N,H-10);g.stroke()}g.setLineDash([]);
    if(col){g.fillStyle=col;g.globalAlpha=al;q.cells.forEach((t,i)=>paintCell(g,W,H,N,i,t));g.globalAlpha=1}};
  ghost();
  let dr=false,lx=0,ly=0,any=false;
  const pos=e=>{const r=dc.getBoundingClientRect();return[(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
  dc.onpointerdown=e=>{if(G.lock)return;dr=true;dc.setPointerCapture(e.pointerId);[lx,ly]=pos(e);d.fillStyle='#f5c542';d.beginPath();d.arc(lx,ly,5,0,7);d.fill();any=true};
  dc.onpointermove=e=>{if(!dr)return;const[x,y]=pos(e);d.strokeStyle='#f5c542';d.lineWidth=10;d.lineCap='round';d.beginPath();d.moveTo(lx,ly);d.lineTo(x,y);d.stroke();lx=x;ly=y};
  dc.onpointerup=dc.onpointercancel=()=>dr=false;
  const acts=$('#acts');
  const bc=el('button','btn');bc.textContent='🗑 മായ്ക്കുക';bc.onclick=()=>{if(G.lock)return;d.clearRect(0,0,W,H);any=false;wrap.classList.remove('bad','ok');ghost();const so=$('#selfok');if(so)so.remove()};
  const bk=el('button','btn gold');bk.textContent='✔ പരിശോധിക്കുക';
  bk.onclick=()=>{
    if(G.lock)return;if(!any){toast('ആദ്യം എഴുതുക');return}G.lock=1;
    const u=d.getImageData(0,0,W,H).data;let ok=true,why='';
    const r=q.groups?checkJoined(u,W,H,q.cl,q.groups):checkIsolated(u,W,H,q.cells);ok=r.ok;why=r.msg;
    if(!ok&&why)toast(why);
    wrap.classList.add(ok?'ok':'bad');if(!ok)ghost('#22c55e',.6);
    // മത്സരമല്ലാത്ത കളിയിൽ: തെറ്റ് വന്നാൽ വീണ്ടും ശ്രമിക്കാം, അല്ലെങ്കിൽ "ശരിയാണ്" എന്ന് ഉറപ്പിക്കാം
    if(!ok&&(S.mode!=='comp'||G.practice)){
      G.lock=0;
      if(!$('#selfok')){const so=el('button','btn');so.id='selfok';so.textContent='✔ ഞാൻ ശരിയായി എഴുതി';
        so.onclick=()=>{if(G.lock)return;G.lock=1;wrap.classList.remove('bad');wrap.classList.add('ok');so.remove();finishQ(true)};acts.appendChild(so)}
      return;
    }
    finishQ(ok);
  };
  acts.append(bc,bk);
};

let AC=null;
function ac(){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){}return AC}
['pointerdown','touchstart','keydown'].forEach(ev=>addEventListener(ev,()=>ac(),{passive:true}));
function winSound(){const a=ac();if(!a)return;const t0=a.currentTime+.02;
  [[523.25,0],[659.25,.12],[783.99,.24],[1046.5,.38],[1046.5,.58],[1318.5,.58],[1568,.58]].forEach(([f,d],i)=>{
    const o=a.createOscillator(),g=a.createGain();o.type=i>2?'triangle':'sine';o.frequency.value=f;
    g.gain.setValueAtTime(0,t0+d);g.gain.linearRampToValueAtTime(.22,t0+d+.02);g.gain.exponentialRampToValueAtTime(.001,t0+d+(d>.5?1.1:.45));
    o.connect(g);g.connect(a.destination);o.start(t0+d);o.stop(t0+d+1.2)})}
let fxRaf=0;
function confetti(ms){
  const c=$('#fx'),x=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;
  const cols=['#ffd166','#ff5a5f','#2ecc71','#4cc9f0','#b388ff','#ff9f1c','#ffffff'],W=c.width,H=c.height,P2=[];
  for(let i=0;i<120;i++){const an=-Math.PI/2+(Math.random()-.5)*2.4,sp=6+Math.random()*10;
    P2.push({x:W/2,y:H*.4,vx:Math.cos(an)*sp,vy:Math.sin(an)*sp,s:5+Math.random()*7,r:Math.random()*6,vr:(Math.random()-.5)*.4,c:cols[i%cols.length]})}
  const t0=performance.now();cancelAnimationFrame(fxRaf);
  const f=t=>{const e=t-t0;x.clearRect(0,0,W,H);
    P2.forEach(p=>{p.vy+=.28;p.vx*=.995;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.globalAlpha=Math.max(0,1-e/ms);x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);x.restore()});
    if(e<ms)fxRaf=requestAnimationFrame(f);else x.clearRect(0,0,W,H)};
  fxRaf=requestAnimationFrame(f);
}
function celebrate(then){
  const m=$('#mum');m.classList.add('on');winSound();confetti(2600);
  setTimeout(()=>say('مُمْتَاز',1),700);
  let done=false;const end=()=>{if(done)return;done=true;m.classList.remove('on');cancelAnimationFrame(fxRaf);$('#fx').getContext('2d').clearRect(0,0,9999,9999);stopSay();then()};
  m.onclick=end;setTimeout(end,2800);
}
function levelDone(){
  stopSay();addTime();const n=G.n,practice=G.practice,sc=G.pend||0,old=(P.best&&P.best[n])||0,imp=sc>old,first=!P.done.includes(n);
  if(!P.best)P.best={};if(imp)P.best[n]=sc;
  if(first)P.done.push(n);
  let nx=1;while(nx<=11&&P.done.includes(nx))nx++;P.level=nx;P.ls={streak:0,correct:0};P.points=sumBest();save();
  const allDone=P.done.length>=11;
  if(!allDone||practice)pushBoard(false);
  celebrate(async()=>{
    if(allDone&&first){await pushBoard(true);finalize();return}
    const pc=Math.round(sc/maxOf(n)*100);
    modal(`<h2>🎉 ലെവൽ ${n} പൂർത്തിയായി!</h2><p>${esc(LV[n].t)}</p><p style="font-size:1.4rem;font-weight:800">⭐ ${sc} / ${maxOf(n)} <span style="color:#667a78;font-size:.9rem">(${pc}%)</span></p>`+
      (first?'<p>ആദ്യ സ്കോർ രേഖപ്പെടുത്തി ✓</p>':imp?`<p style="color:#1f9d55;font-weight:700">🚀 പുതിയ മികച്ച സ്കോർ! (മുമ്പ് ${old})</p>`:`<p style="color:#667a78">മികച്ച സ്കോർ ${old} തന്നെ തുടരുന്നു. ഒന്നുകൂടി ശ്രമിക്കൂ!</p>`)+
      `<p>ആകെ ⭐ ${P.points} / ${totMax()}${S.mode==='comp'?' · ⏱ '+fmt(P.time):''}</p>`,
      [...(sc<maxOf(n)*.85?[['വീണ്ടും കളിച്ച് സ്കോർ കൂട്ടാം ↻',()=>startLevel(n,true),'gold']]:[]),...(n<11?[['അടുത്ത ലെവൽ ▶',()=>startLevel(n+1,P.done.includes(n+1)),sc<maxOf(n)*.85?'':'gold']]:[]),['ലെവൽ മാപ്പ്',()=>{G=null;renderHome()},'ghost']]);
  });
}
async function finalize(){
  if(S.mode==='comp'){const b=sortB(await dbGet(S.code));const r=b.findIndex(x=>x.name.toLowerCase()===S.name.toLowerCase());P.rank=r>=0?r+1:null;save()}
  G=null;showDone();
}

/* ================= CERTIFICATE ================= */
const rankTxt=r=>r?(['','First Rank','Second Rank','Third Rank'][r]||r+'th Rank'):'';
function showDone(){
  $('#certName').value=S.name||'';
  $('#hideWrap').style.display=S.mode==='comp'?'flex':'none';
  show('fin');drawCert();
}
$('#certName').oninput=drawCert;$('#hideRank').onchange=drawCert;
function drawCert(){
  const c=$('#cert'),W=1200,H=850;c.width=W;c.height=H;const x=c.getContext('2d');
  const name=$('#certName').value.trim()||'Your Name';
  const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#fffdf2');g.addColorStop(1,'#fdf0c8');x.fillStyle=g;x.fillRect(0,0,W,H);
  x.strokeStyle='#0f5a5c';x.lineWidth=14;x.strokeRect(30,30,W-60,H-60);x.strokeStyle='#d9a21b';x.lineWidth=4;x.strokeRect(54,54,W-108,H-108);
  var sd=11,rn=()=>{sd=(sd*9301+49297)%233280;return sd/233280},cl=['#f4a300','#14a38b','#ef5b4c','#7c4dbb','#3b82f6','#e0559c'];
  for(let i=0;i<110;i++){x.globalAlpha=.25;x.fillStyle=cl[i%6];x.beginPath();x.arc(rn()*W,rn()*H,4+rn()*8,0,7);x.fill()}x.globalAlpha=1;
  x.strokeStyle='#ef5b4c';x.lineWidth=3;x.setLineDash([4,12]);x.strokeRect(74,74,W-148,H-148);x.setLineDash([]);
  x.textAlign='center';x.fillStyle='#0f5a5c';
  x.font='800 74px "Noto Sans Malayalam",serif';x.fillText('Certificate of Completion',W/2,190);x.font='700 40px "Noto Sans Malayalam",sans-serif';x.fillStyle='#ef5b4c';x.fillText('സർട്ടിഫിക്കറ്റ് • അഭിനന്ദനങ്ങൾ!',W/2,245);x.fillStyle='#0f5a5c';
  x.font='500 34px "Noto Sans Malayalam",sans-serif';x.fillStyle='#555';x.fillText('This is to certify that',W/2,312);
  x.fillStyle='#b8820a';let fs=96;x.font=`800 ${fs}px "Noto Sans Malayalam",serif`;while(x.measureText(name).width>W-260&&fs>30){fs-=4;x.font=`800 ${fs}px "Noto Sans Malayalam",serif`}
  x.fillText(name,W/2,400);x.fillRect(220,425,W-440,3);
  x.fillStyle='#333';x.font='500 36px "Noto Sans Malayalam",sans-serif';
  x.fillText('has successfully completed all 11 levels of',W/2,500);
  x.font='800 44px "Noto Sans Malayalam",sans-serif';x.fillStyle='#0f5a5c';x.fillText('CV – Arabic Learning Game',W/2,565);
  x.font='600 36px "Noto Sans Malayalam",sans-serif';x.fillStyle='#333';
  x.fillText(`Points: ${P.points}`+(S.mode==='comp'?`   |   Time: ${fmt(P.time)}`:''),W/2,640);
  if(S.mode==='comp'&&P.rank&&!$('#hideRank').checked){x.font='800 52px "Noto Sans Malayalam",sans-serif';x.fillStyle='#b8820a';x.fillText('🏆 '+rankTxt(P.rank),W/2,720)}
  x.font='400 26px "Noto Sans Malayalam",sans-serif';x.fillStyle='#777';x.fillText(new Date().toLocaleDateString('en-GB'),W/2,775);
}
function certBlob(){return new Promise(r=>$('#cert').toBlob(r,'image/png'))}
$('#dl').onclick=async()=>{const b=await certBlob(),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='CV-Certificate.png';a.click()};
$('#wa').onclick=async()=>{
  const name=$('#certName').value.trim()||'ഞാൻ';
  const rk=(S.mode==='comp'&&P.rank&&!$('#hideRank').checked)?` · ${rankTxt(P.rank)}`:'';
  const text=`🏆 ${name} "CV – അറബി പഠന ഗെയിം" പൂർത്തിയാക്കി!\n⭐ പോയിന്റ്: ${P.points}${rk}`;
  try{const b=await certBlob(),f=new File([b],'CV-Certificate.png',{type:'image/png'});
    if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],text});return}}catch(e){if(e&&e.name==='AbortError')return}
  window.open('https://wa.me/?text='+encodeURIComponent(text),'_blank');
};


  /* ===== CV Arabic-മായി ബന്ധിപ്പിക്കൽ ===== */
  function summary() {
    var P0 = null; try { P0 = JSON.parse(localStorage.getItem("cvp_normal") || "null"); } catch (e) { /* ignore */ }
    var lv = P0 ? Math.min((P0.done || []).length, 11) : 0;
    return { done: lv, total: 11, pts: P0 ? P0.points || 0 : 0 };
  }
  function open() {
    var app = document.getElementById("app"), sh = document.getElementById("sheet");
    if (app) app.hidden = true; if (sh) sh.hidden = true; host.hidden = false;
    try { var l = JSON.parse(localStorage.getItem("cv_last") || "null"); if (l) { S = l; if (l.mode === "comp") { $("#code").value = l.code; $("#pname").value = l.name; } } } catch (e) { /* ignore */ }
    loadP(); renderHome();
  }
  function exit() {
    stopSay(); G = null; host.hidden = true;
    var app = document.getElementById("app"); if (app) app.hidden = false;
    if (window.__cvaHome) window.__cvaHome();
    window.scrollTo(0, 0);
  }
  $("#lvExit").onclick = exit;
  window.CVL = { open: open, exit: exit, summary: summary, board: function () { open(); showBoard(S.code || normCode($("#code").value)); } };
  if (window.__cvaHome && !document.getElementById('app').hidden) window.__cvaHome();
})();
