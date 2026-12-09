/* CV Arabic — ഡിക്റ്റേഷൻ (v1)
   ഘട്ടം 1: തിരഞ്ഞെടുത്ത അക്ഷരങ്ങൾ മാത്രം ഉപയോഗിച്ച് വാക്ക് ക്രമപ്പെടുത്തി എഴുതാം.
   ഘട്ടം 2: വിരൽ കൊണ്ട് എഴുതാം — പുള്ളിയും ഹർക്കത്തും കൃത്യമായിരിക്കണം, ആകൃതി/ചരിവ് ഏകദേശം മതി.
   ഈ ഫയൽ app.js-നെ ആശ്രയിക്കുന്നില്ല; window.CVD.open() മാത്രം പുറത്തേക്ക്. */
(function () {
  "use strict";
  var LET = window.LETTERS || [], AML = window.AM_LETTERS || [], AMW = window.AM_WORDS || [], AMMAP = window.AM_MAP || {}, CHILLU = window.AM_CHILLU || {};
  var KEY = "cva_dict_v1", ROUND = 8, ZWJ = "‍";
  var rnd = function (n) { return Math.floor(Math.random() * n); };
  var pick = function (a) { return a[rnd(a.length)]; };
  var shuffle = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var $ = function (s, r) { return (r || document).querySelector(s); };

  /* ---------- സ്ഥിതി (ഉപകരണത്തിൽ സൂക്ഷിക്കും) ---------- */
  var ST = { ar: [], am: [], pri: [] };   // ar: അറബി അക്ഷരം, am: അറബി മലയാള അക്ഷരം (ml), pri: "a:ب" / "m:ക"
  function load() { try { var o = JSON.parse(localStorage.getItem(KEY) || "null"); if (o && o.ar) ST = { ar: o.ar || [], am: o.am || [], pri: o.pri || [] }; } catch (e) { /* ignore */ } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch (e) { /* ignore */ } }
  var has = function (arr, v) { return arr.indexOf(v) >= 0; };
  function toggle(arr, v) { var i = arr.indexOf(v); if (i >= 0) arr.splice(i, 1); else arr.push(v); }
  var amLocked = function () { return ST.am.length > 0; };
  function syncAuto() { if (amLocked()) ST.ar = LET.map(function (l) { return l.c; }); }

  /* ---------- പൊതു അറബി മലയാളം യന്ത്രം (app.js-ലെ അതേ നിയമങ്ങൾ) ---------- */
  var VOW = { "-": "്", a: "", A: "ാ", i: "ി", I: "ീ", u: "ു", U: "ൂ", e: "െ", E: "േ", o: "ൊ", O: "ോ" };
  var SIGN = { "ാ": "A", "ി": "i", "ീ": "I", "ു": "u", "ൂ": "U", "െ": "e", "േ": "E", "ൊ": "o", "ോ": "O" };
  var MKC = { a: "َ", i: "ِ", u: "ُ", s: "ْ" };
  var MKN = { a: "ഫത്ഹ്", i: "കസ്ർ", u: "ളമ്മ്", e: "എ", o: "ഒ", s: "സുകൂൻ" };
  var JOIN = {}; LET.concat(AML).forEach(function (l) { if (JOIN[l.c] === undefined) JOIN[l.c] = l.join; });
  var joins = function (c) { return JOIN[c] !== undefined ? JOIN[c] : true; };
  var amByC = {}; AML.forEach(function (l) { if (!amByC[l.c]) amByC[l.c] = l; });
  function amCells(c, v) {
    var m = (v === "a" || v === "A") ? ["a"] : (v === "i" || v === "I") ? ["i"] : (v === "u" || v === "U") ? ["u"] : (v === "e" || v === "E") ? ["e"] : (v === "o" || v === "O") ? ["o"] : [];
    var cells = [{ c: c, m: m }];
    if (v === "A") cells.push({ c: "ا", m: [] });
    if (v === "I" || v === "E") cells.push({ c: "ي", m: [] });
    if (v === "U" || v === "O") cells.push({ c: "و", m: [] });
    return cells;
  }
  function wordCells(sy) {
    var cells = []; sy.forEach(function (s) { cells = cells.concat(amCells(s.c, s.v)); });
    if (sy.length && sy[sy.length - 1].v === "-" && cells.length) cells[cells.length - 1].m = ["s"];
    return cells;
  }
  function parseWord(ml) {
    var out = [], ch = Array.from(ml), i = 0;
    while (i < ch.length) {
      var c = ch[i], ar = AMMAP[c];
      if (ar) {
        var v = "a"; i++;
        if (ch[i] === "െ" && ch[i + 1] === "ാ") { v = "o"; i += 2; }
        else if (ch[i] === "േ" && ch[i + 1] === "ാ") { v = "O"; i += 2; }
        else if (SIGN[ch[i]]) { v = SIGN[ch[i]]; i++; }
        else if (ch[i] === "്") { v = "-"; i++; }
        out.push({ c: ar, v: v }); continue;
      }
      if (CHILLU[c]) { out.push({ c: CHILLU[c], v: "-" }); i++; continue; }
      if (c === "ം") { out.push({ c: "م", v: "-" }); i++; continue; }
      i++;
    }
    return out;
  }
  var cellsKey = function (cells) { return cells.map(function (x) { return x.c + ":" + x.m.slice().sort().join(","); }).join("|"); };
  function cellsHtml(cells) {
    return cells.map(function (x) {
      var t = x.c, ov = "";
      x.m.forEach(function (k) { if (k === "e" || k === "o") ov += '<i class="mk ' + k + '"></i>'; else t += MKC[k]; });
      return ov ? '<span class="amx">' + t + ov + "</span>" : t;
    }).join("");
  }

  /* ---------- വാക്ക് ഉണ്ടാക്കൽ (തിരഞ്ഞെടുത്ത അക്ഷരങ്ങൾ മാത്രം) ---------- */
  var isPri = function (key) { return has(ST.pri, key); };
  function priKeyOfC(c) { var k = []; if (isPri("a:" + c)) k.push(1); var t = amByC[c]; if (t && isPri("m:" + t.ml)) k.push(1); return k.length > 0; }
  function amAllowed(sy) { return sy.every(function (s) { var t = amByC[s.c]; return !t || has(ST.am, t.ml); }); }
  function amUsable() { return AML.filter(function (l) { return has(ST.am, l.ml); }); }
  var lastW = "";
  function amWord() {
    var pool = AMW.filter(function (w) { var sy = parseWord(w); return sy.length >= 2 && amAllowed(sy); });
    var sel = amUsable(), word = null;
    var withSel = pool.filter(function (w) { return parseWord(w).some(function (x) { return !!amByC[x.c]; }); });
    pool = withSel;
    // മുൻഗണനയുള്ള അക്ഷരം ഉൾപ്പെടുന്ന വാക്കുകൾക്ക് മുൻതൂക്കം
    var priPool = pool.filter(function (w) { return parseWord(w).some(function (s) { return priKeyOfC(s.c); }); });
    if (priPool.length && Math.random() < 0.8) pool = priPool;
    if (pool.length >= 3 || (pool.length && !sel.length)) { var g = 0; do { word = pick(pool); } while (word === lastW && pool.length > 1 && g++ < 12); }
    var sy;
    if (word) sy = parseWord(word);
    else { // യഥാർത്ഥ വാക്ക് കുറവാണെങ്കിൽ തിരഞ്ഞെടുത്ത അക്ഷരങ്ങൾ കൊണ്ട് അഭ്യാസ വാക്ക്
      var prio = sel.filter(function (l) { return isPri("m:" + l.ml); }), n = 2 + rnd(2), vs = ["a", "i", "u", "A", "e", "o", "I", "U", "E", "O"];
      sy = []; var ml = "";
      for (var k = 0; k < n; k++) {
        var l = (k === 0 && prio.length && Math.random() < 0.8) ? pick(prio) : pick(sel);
        var v = pick(vs); if (k === n - 1 && Math.random() < 0.3) v = "-";
        sy.push({ c: l.c, v: v }); ml += l.ml + (v === "a" ? "" : VOW[v] === "ാ" || true ? VOW[v] : "");
      }
      word = ml;
    }
    lastW = word;
    return { prompt: word, cells: wordCells(sy), kind: "am" };
  }
  var VOW_AR = { a: "", i: "ി", u: "ു" };
  function arWord() {
    var sel = LET.filter(function (l) { return has(ST.ar, l.c); });
    var cons = sel.filter(function (l) { return l.c !== "ا"; }); if (!cons.length) cons = sel;
    var prio = cons.filter(function (l) { return isPri("a:" + l.c); });
    var madd = { a: sel.filter(function (l) { return l.c === "ا"; }), i: sel.filter(function (l) { return l.c === "ي"; }), u: sel.filter(function (l) { return l.c === "و"; }) };
    var n = 2 + rnd(2), cells = [], ml = "";
    for (var k = 0; k < n; k++) {
      var l = (k === 0 && prio.length && Math.random() < 0.8) ? pick(prio) : (prio.length && Math.random() < 0.35 ? pick(prio) : pick(cons));
      var vk = pick(["a", "i", "u"]), indep = (l.c === "ا" || l.c === "ع"), last = k === n - 1;
      if (last && !indep && Math.random() < 0.3) { cells.push({ c: l.c, m: ["s"] }); ml += l.snd + "്"; continue; }
      var long = madd[vk].length && !indep && Math.random() < 0.3;
      cells.push({ c: l.c, m: [vk] });
      if (indep) ml += { a: "അ", i: "ഇ", u: "ഉ" }[vk];
      else if (long) { ml += l.snd + { a: "ാ", i: "ീ", u: "ൂ" }[vk]; cells.push({ c: madd[vk][0].c, m: [] }); }
      else ml += l.snd + VOW_AR[vk];
    }
    return { prompt: ml, cells: cells, kind: "ar" };
  }
  var makeWord = function () { return amLocked() ? amWord() : arWord(); };

  /* ---------- ശബ്ദം ---------- */
  function speak(t) {
    try {
      if (!window.speechSynthesis) return toast("ഈ ഉപകരണത്തിൽ ശബ്ദം ലഭ്യമല്ല");
      speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(t); u.lang = "ml-IN"; u.rate = 0.8; speechSynthesis.speak(u);
    } catch (e) { toast("ശബ്ദം ലഭ്യമല്ല"); }
  }
  var tt = 0;
  function toast(m) { var t = $("#toast"); if (!t) return; t.textContent = m; t.hidden = false; clearTimeout(tt); tt = setTimeout(function () { t.hidden = true; }, 2200); }
  var actx = null;
  function tone(f, d) {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)(); var t = actx.currentTime;
      f.forEach(function (fr, i) { var o = actx.createOscillator(), g = actx.createGain(); o.frequency.value = fr; o.type = "sine"; g.gain.setValueAtTime(0.0001, t + i * d / f.length); g.gain.exponentialRampToValueAtTime(0.18, t + i * d / f.length + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + (i + 1) * d / f.length); o.connect(g); g.connect(actx.destination); o.start(t + i * d / f.length); o.stop(t + (i + 1) * d / f.length + 0.05); });
    } catch (e) { /* ignore */ }
  }
  var sOk = function () { tone([523, 659, 784], 0.34); }, sBad = function () { tone([220, 175], 0.28); };

  /* ---------- ഘടകങ്ങൾ ---------- */
  var root = null, run = null;
  function bar(sub, back) {
    return '<header class="bar"><button type="button" class="icon" data-d="' + (back || "setup") + '" aria-label="തിരികെ">‹</button><div class="ttl"><b>ഡിക്റ്റേഷൻ</b><span>' + sub + '</span></div><button type="button" class="icon" data-d="home" aria-label="ഹോം">⌂</button></header>';
  }
  function home() { stopRun(); if (window.__cvaHome) window.__cvaHome(); else location.reload(); }
  function stopRun() { run = null; try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) { /* ignore */ } }

  /* ---------- 0. അക്ഷരം തിരഞ്ഞെടുക്കൽ ---------- */
  function tileHtml(kind, key, glyph, label, on, lock) {
    var p = isPri(key);
    return '<button type="button" class="dt' + (on ? " on" : "") + (lock ? " lock" : "") + (p ? " pri" : "") + '" data-key="' + esc(key) + '" aria-pressed="' + on + '" aria-label="' + esc(label) + (p ? " — മുൻഗണന" : "") + '">' +
      '<span class="' + (kind === "a" ? "ar" : "ar") + '">' + glyph + "</span><small>" + esc(label) + "</small>" + (p ? '<b class="pstar">★</b>' : "") + (lock ? '<b class="lk">🔒</b>' : "") + "</button>";
  }
  function setup() {
    stopRun(); load(); syncAuto();
    var a = LET.map(function (l) { return tileHtml("a", "a:" + l.c, l.c, l.name, has(ST.ar, l.c), amLocked()); }).join("");
    var m = AML.map(function (l) { return tileHtml("m", "m:" + l.ml, l.c, l.ml, has(ST.am, l.ml), false); }).join("");
    var n = ST.ar.length + ST.am.length, np = ST.pri.length;
    root.innerHTML = bar("അക്ഷരങ്ങൾ തിരഞ്ഞെടുക്കാം", "home") + '<main class="wrap">' +
      '<div class="card dintro"><b>ഏതൊക്കെ അക്ഷരങ്ങളിൽ ഡിക്റ്റേഷൻ വേണം?</b><p>തൊട്ടാൽ തിരഞ്ഞെടുക്കാം. <b>ദീർഘനേരം അമർത്തിയാൽ ★ മുൻഗണന</b> — ആ അക്ഷരങ്ങൾ വീണ്ടും വീണ്ടും വരും. വേണ്ടെങ്കിൽ വീണ്ടും ദീർഘനേരം അമർത്തി ഒഴിവാക്കാം.</p></div>' +
      '<h2>അറബി അക്ഷരങ്ങൾ</h2><div class="row3"><button type="button" class="chipb" data-d="all-ar">എല്ലാം</button><button type="button" class="chipb" data-d="none-ar"' + (amLocked() ? " disabled" : "") + '>ഒന്നും വേണ്ട</button></div>' +
      (amLocked() ? '<p class="autonote">🔒 അറബി മലയാളം തിരഞ്ഞെടുത്തതിനാൽ അറബി അക്ഷരങ്ങൾ മുഴുവൻ തനിയെ ചേർന്നിരിക്കുന്നു (അറബി മലയാളത്തിന് മുമ്പ് അറബി പഠിച്ചിരിക്കും).</p>' : "") +
      '<div class="dgrid" dir="rtl">' + a + "</div>" +
      '<h2>അറബി മലയാളം അക്ഷരങ്ങൾ</h2><div class="row3"><button type="button" class="chipb" data-d="all-am">എല്ലാം</button><button type="button" class="chipb" data-d="none-am">ഒന്നും വേണ്ട</button></div><div class="dgrid">' + m + "</div>" +
      '<div class="dbar"><div class="dcount" id="dcount">' + n + " അക്ഷരങ്ങൾ" + (np ? " • ★ " + np : "") + '</div>' +
      '<button type="button" class="chipb" data-d="clr-pri"' + (np ? "" : " disabled") + '>★ മായ്ക്കുക</button></div>' +
      '<button type="button" class="btn gold big" data-d="s1"' + (n ? "" : " disabled") + '>ഘട്ടം 1 — ക്രമപ്പെടുത്താം</button>' +
      '<button type="button" class="btn" data-d="s2"' + (n ? "" : " disabled") + '>ഘട്ടം 2 — വിരൽ കൊണ്ട് എഴുതാം</button>' +
      (amLocked() ? '<p class="note">അറബി മലയാളം അക്ഷരങ്ങൾ തിരഞ്ഞെടുത്തതിനാൽ മലയാള വാക്കുകൾ അറബി മലയാളത്തിൽ എഴുതുന്ന ഡിക്റ്റേഷനാണ് വരിക.</p>' : '<p class="note">അറബി അക്ഷരങ്ങൾ മാത്രം തിരഞ്ഞെടുത്താൽ ഹർക്കത്തുള്ള അറബി വാക്കുകൾ (മലയാളത്തിൽ വായന കാണിച്ച്) വരും.</p>') +
      "</main>";
  }
  function tileTap(key) {
    var kind = key.charAt(0), v = key.slice(2);
    if (kind === "a") { if (amLocked()) return toast("അറബി മലയാളം തിരഞ്ഞെടുത്തിട്ടുള്ളതിനാൽ അറബി അക്ഷരങ്ങൾ മാറ്റാൻ പറ്റില്ല"); toggle(ST.ar, v); }
    else { toggle(ST.am, v); syncAuto(); }
    save(); setup();
  }
  function tilePress(key) {
    var kind = key.charAt(0), v = key.slice(2);
    // മുൻഗണന നൽകുമ്പോൾ അക്ഷരം തിരഞ്ഞെടുത്തിട്ടില്ലെങ്കിൽ അതും തിരഞ്ഞെടുക്കും
    if (!has(ST.pri, key)) { ST.pri.push(key); if (kind === "a" && !has(ST.ar, v)) ST.ar.push(v); if (kind === "m" && !has(ST.am, v)) { ST.am.push(v); syncAuto(); } toast("★ മുൻഗണന: ഈ അക്ഷരം കൂടുതൽ വരും"); }
    else { toggle(ST.pri, key); toast("മുൻഗണന ഒഴിവാക്കി"); }
    save(); setup();
  }
  function bindTiles() {
    var timer = null, fired = false, startKey = null;
    root.addEventListener("pointerdown", function (e) {
      var t = e.target.closest(".dt"); if (!t) return; fired = false; startKey = t.getAttribute("data-key");
      clearTimeout(timer); timer = setTimeout(function () { fired = true; tilePress(startKey); }, 550);
    });
    var cancel = function () { clearTimeout(timer); };
    root.addEventListener("pointerup", cancel); root.addEventListener("pointercancel", cancel); root.addEventListener("pointerleave", cancel, true);
    root.addEventListener("pointermove", function (e) { if (e.target.closest && !e.target.closest(".dt")) cancel(); });
    root.addEventListener("contextmenu", function (e) { if (e.target.closest(".dt")) e.preventDefault(); });
    root.addEventListener("click", function (e) {
      var t = e.target.closest(".dt"); if (!t) return;
      e.stopPropagation(); if (fired) { fired = false; return; } tileTap(t.getAttribute("data-key"));
    }, true);
  }

  /* ---------- റൗണ്ട് ---------- */
  function newRun(stage) { run = { stage: stage, n: 0, ok: 0, miss: {}, cur: null, lock: false }; next(); }
  function next() {
    if (!run) return;
    if (run.n >= ROUND) return summary();
    run.cur = makeWord(); run.lock = false; run.n++;
    if (run.stage === 1) draw1(); else draw2();
  }
  function head() {
    var dots = ""; for (var i = 0; i < ROUND; i++) dots += '<i class="' + (i < run.n - 1 ? "d" : i === run.n - 1 ? "c" : "") + '"></i>';
    return bar((run.stage === 1 ? "ഘട്ടം 1 • ക്രമപ്പെടുത്താം" : "ഘട്ടം 2 • എഴുതാം") + " • " + run.n + "/" + ROUND, "setup") + '<div class="steps" aria-hidden="true">' + dots + "</div>";
  }
  function promptHtml(w) {
    return '<div class="qp"><span class="mlbig">' + esc(w.prompt) + '</span></div><button type="button" class="listen" data-d="say" aria-label="കേൾക്കാം">🔊 കേൾക്കാം</button>';
  }
  function summary() {
    var ok = run.ok, tot = ROUND, miss = Object.keys(run.miss).sort(function (a, b) { return run.miss[b] - run.miss[a]; }).slice(0, 8), st = run.stage;
    root.innerHTML = bar("ഫലം", "setup") + '<main class="wrap"><div class="card cen"><div class="bigscore">' + ok + " / " + tot + '</div><p>' + (ok === tot ? "🎉 എല്ലാം ശരി!" : ok >= tot * 0.7 ? "നല്ല ശ്രമം!" : "ഒന്നുകൂടി ശ്രമിക്കാം") + "</p>" +
      (miss.length ? '<p class="sub">തെറ്റിയ അക്ഷരങ്ങൾ:</p><div class="misses ar">' + miss.map(function (c) { return "<span>" + c + "</span>"; }).join("") + '</div><button type="button" class="chipb" data-d="pri-miss" data-m="' + esc(miss.join(",")) + '">★ ഇവയ്ക്ക് മുൻഗണന നൽകുക</button>' : "") +
      '<button type="button" class="btn gold" data-d="again" data-st="' + st + '">വീണ്ടും</button><button type="button" class="btn ghost" data-d="setup">അക്ഷരങ്ങൾ മാറ്റാം</button></div></main>';
    run = null;
  }
  function noteMiss(cells, only) { cells.forEach(function (x, i) { if (only && only.indexOf(i) < 0) return; run.miss[x.c] = (run.miss[x.c] || 0) + 1; }); }

  /* ---------- ഘട്ടം 1: ക്രമപ്പെടുത്തൽ ---------- */
  var cur = [];
  function draw1() {
    var w = run.cur; cur = [];
    var need = []; w.cells.forEach(function (x) { if (need.indexOf(x.c) < 0) need.push(x.c); });
    var pool = (amLocked() ? LET.map(function (l) { return l.c; }) : ST.ar.slice());
    var extra = shuffle(pool.filter(function (c) { return need.indexOf(c) < 0; })).slice(0, amLocked() ? 5 : 4);
    var letters = shuffle(need.concat(extra));
    var marks = amLocked() ? ["a", "i", "u", "e", "o", "s"] : ["a", "i", "u", "s"];
    var lbl = function (k) { return (k === "e" || k === "o") ? '<i class="mk ' + k + ' inl"></i>' : '<span class="ar">ـ' + MKC[k] + "</span>"; };
    root.innerHTML = head() + '<main class="wrap"><div class="card q">' + promptHtml(w) + '<div class="qs">' + (w.kind === "am" ? "അറബി മലയാളത്തിൽ എഴുതുക: അക്ഷരം തൊട്ട ശേഷം അതിന്റെ അടയാളം തൊടുക." : "അറബിയിൽ എഴുതുക: അക്ഷരം തൊട്ട ശേഷം ഹർക്കത്ത് തൊടുക (ദീർഘമെങ്കിൽ ا/ي/و കൂടി).") +
      '</div><div class="slot ar" id="slot" dir="rtl">&nbsp;</div><div class="kb letters" dir="rtl">' +
      letters.map(function (c) { return '<button type="button" class="key ar" data-d="k" data-v="' + c + '">' + c + "</button>"; }).join("") + '</div><div class="kb marks">' +
      marks.map(function (k) { return '<button type="button" class="key mkb" data-d="k" data-m="' + k + '">' + lbl(k) + "<small>" + MKN[k] + "</small></button>"; }).join("") +
      '</div><div class="row2"><button type="button" class="btn ghost sm" data-d="kdel">⌫ മായ്ക്കുക</button><button type="button" class="btn gold" data-d="kchk">പരിശോധിക്കുക</button></div><div class="fb" id="fb" hidden></div></div></main>';
  }
  function slot1() { var s = $("#slot"); s.innerHTML = cur.length ? '<span class="sw">' + cellsHtml(cur) + "</span>" : "&nbsp;"; s.classList.remove("pop"); void s.offsetWidth; s.classList.add("pop"); }
  function keyAdd(v, m) {
    if (!run || run.lock) return;
    if (m) { if (!cur.length) return toast("ആദ്യം അക്ഷരം തൊടുക"); var l = cur[cur.length - 1]; if (l.m.indexOf(m) < 0) l.m.push(m); }
    else cur.push({ c: v, m: [] });
    slot1();
  }
  function keyDel() { if (!run || run.lock || !cur.length) return; var l = cur[cur.length - 1]; if (l.m.length) l.m.pop(); else cur.pop(); slot1(); }
  function keyChk() {
    if (!run || run.lock || !cur.length) return; run.lock = true;
    var w = run.cur, ok = cellsKey(cur) === cellsKey(w.cells), fb = $("#fb"); fb.hidden = false;
    if (ok) { run.ok++; sOk(); fb.className = "fb ok"; fb.innerHTML = "<b>ശരി! ✓</b>"; setTimeout(next, 750); }
    else {
      sBad(); noteMiss(w.cells); fb.className = "fb bad";
      fb.innerHTML = '<b>ഇത് ശരിയല്ല.</b> ശരിയായ എഴുത്ത്: <span class="ar inl">' + cellsHtml(w.cells) + '</span><button type="button" class="btn sm" data-d="nxt">അടുത്തത് ▸</button>';
    }
  }

  /* ================= ഘട്ടം 2: വിരൽ കൊണ്ട് എഴുത്ത് ================= */
  var CS = 320;                       // ഓരോ കള്ളിയുടെയും ആന്തരിക വലുപ്പം
  var FONT = 'Amiri,"Noto Naskh Arabic","Scheherazade New","DejaVu Sans",serif';
  function formOf(cells, i) {
    var prevJ = i > 0 && joins(cells[i - 1].c), nextJ = i < cells.length - 1 && joins(cells[i].c);
    return { left: prevJ, right: nextJ, name: prevJ ? (nextJ ? "നടുവിൽ" : "അവസാനം") : (nextJ ? "തുടക്കത്തിൽ" : "ഒറ്റയ്ക്ക്") };
  }
  /* ലക്ഷ്യ രൂപം: ഫോണ്ടിൽ വരച്ച് ഘടകങ്ങൾ (ഉടൽ / പുള്ളികൾ) വേർതിരിക്കുന്നു */
  var tgtCache = {};
  function glyphText(cell, f) {
    var base = cell.c.replace(/ٜ/g, "");
    return (f.left ? ZWJ : "") + base + (f.right ? ZWJ : "");
  }
  function components(img, W, H) {
    var lab = new Int32Array(W * H), comps = [], id = 0, st = [];
    for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) {
      var p = y * W + x; if (!img[p] || lab[p]) continue;
      id++; var c = { id: id, area: 0, x0: x, y0: y, x1: x, y1: y, sx: 0, sy: 0, px: [] }; st.length = 0; st.push(p); lab[p] = id;
      while (st.length) {
        var q = st.pop(), qx = q % W, qy = (q - qx) / W; c.area++; c.sx += qx; c.sy += qy; c.px.push(q);
        if (qx < c.x0) c.x0 = qx; if (qx > c.x1) c.x1 = qx; if (qy < c.y0) c.y0 = qy; if (qy > c.y1) c.y1 = qy;
        for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) {
          var nx = qx + dx, ny = qy + dy; if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
          var np = ny * W + nx; if (img[np] && !lab[np]) { lab[np] = id; st.push(np); }
        }
      }
      comps.push(c);
    }
    return comps;
  }
  function targetFor(cell, f) {
    var key = cell.c + "|" + f.left + f.right; if (tgtCache[key]) return tgtCache[key];
    var W = 420, H = 420, cv = document.createElement("canvas"); cv.width = W; cv.height = H; var g = cv.getContext("2d");
    g.fillStyle = "#000"; g.textAlign = "center"; g.textBaseline = "alphabetic"; g.direction = "rtl";
    var fs = 220; g.font = fs + "px " + FONT; g.fillText(glyphText(cell, f), W / 2, H * 0.62);
    var d = g.getImageData(0, 0, W, H).data, bin = new Uint8Array(W * H);
    for (var i = 0; i < W * H; i++) bin[i] = d[i * 4 + 3] > 110 ? 1 : 0;
    var comps = components(bin, W, H).filter(function (c) { return c.area > 14; });
    var T = { body: [], bbox: null, dots: [], ok: false };
    if (!comps.length) { tgtCache[key] = T; return T; }
    var maxA = Math.max.apply(null, comps.map(function (c) { return c.area; }));
    var bodyC = comps.filter(function (c) { return c.area >= 0.14 * maxA; }), small = comps.filter(function (c) { return c.area < 0.14 * maxA; });
    var bx0 = 1e9, by0 = 1e9, bx1 = -1, by1 = -1;
    bodyC.forEach(function (c) { bx0 = Math.min(bx0, c.x0); by0 = Math.min(by0, c.y0); bx1 = Math.max(bx1, c.x1); by1 = Math.max(by1, c.y1); T.body = T.body.concat(c.px); });
    // ഉടലിലെ ബിന്ദുക്കൾ (ഇടവിട്ട്)
    var pts = [], step = Math.max(1, Math.floor(T.body.length / 450));
    for (var k = 0; k < T.body.length; k += step) { var q = T.body[k]; pts.push([q % W, Math.floor(q / W)]); }
    T.body = pts; T.bbox = { x0: bx0, y0: by0, w: bx1 - bx0 + 1, h: by1 - by0 + 1 };
    var norm = bboxNorm(T.bbox);
    small.forEach(function (c) {
      var w = c.x1 - c.x0 + 1, h = c.y1 - c.y0 + 1, asp = Math.max(w, h) / Math.max(1, Math.min(w, h));
      if (asp > 2.1) return; // നീണ്ട ചെറിയ അടയാളം = ഉടലിന്റെ ഭാഗം (ഉദാ. കാഫിലെ ചെറിയ വര)
      var n = norm(c.sx / c.area, c.sy / c.area); T.dots.push({ nx: n[0], ny: n[1], kind: "dot" });
    });
    // ഫോണ്ട് വരയ്ക്കാത്ത താഴെ പുള്ളി (ٜ) — ആപ്പ് വരച്ച് കാണിക്കുന്ന അതേ അടയാളം
    if (cell.c.indexOf("ٜ") >= 0) T.dots.push({ nx: 0.5, ny: 1.25, kind: "dot" });
    T.ok = true; tgtCache[key] = T; return T;
  }
  function bboxNorm(b) {
    var sx = Math.max(b.w, 0.4 * b.h), sy = Math.max(b.h, 0.4 * b.w), cx = b.x0 + b.w / 2, cy = b.y0 + b.h / 2;
    return function (x, y) { return [(x - cx) / sx, (y - cy) / sy]; };
  }

  /* ഹർക്കത്തുകൾ: ഇനം + സ്ഥാനം (മുകളിൽ/താഴെ) */
  var HK = { a: { kind: "bar", side: "up" }, e: { kind: "bar", side: "up" }, i: { kind: "bar", side: "down" }, u: { kind: "loop", side: "up" }, o: { kind: "loop", side: "up" }, s: { kind: "circle", side: "up" } };

  /* ---------- വിരൽ എഴുത്ത് വിശകലനം ---------- */
  function strokeInfo(s) {
    var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, L = 0, i;
    for (i = 0; i < s.length; i++) { var p = s[i]; if (p[0] < x0) x0 = p[0]; if (p[0] > x1) x1 = p[0]; if (p[1] < y0) y0 = p[1]; if (p[1] > y1) y1 = p[1]; if (i) L += Math.hypot(p[0] - s[i - 1][0], p[1] - s[i - 1][1]); }
    var w = x1 - x0, h = y1 - y0, diag = Math.hypot(w, h);
    return { pts: s, x0: x0, y0: y0, x1: x1, y1: y1, w: w, h: h, diag: diag, L: L, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 };
  }
  function hasLoop(s, info) {
    // സ്വയം മുറിയുന്നുണ്ടോ / ഒരിക്കൽ കഴിഞ്ഞ ഭാഗത്തേക്ക് തിരിച്ചുവരുന്നുണ്ടോ
    var near = Math.max(3, 0.14 * info.diag), acc = 0, cum = [0];
    for (var i = 1; i < s.length; i++) { acc += Math.hypot(s[i][0] - s[i - 1][0], s[i][1] - s[i - 1][1]); cum.push(acc); }
    for (var a = 0; a < s.length; a++) for (var b = a + 1; b < s.length; b++) {
      if (cum[b] - cum[a] > 0.45 * info.L && Math.hypot(s[a][0] - s[b][0], s[a][1] - s[b][1]) < near) return true;
    }
    return false;
  }
  function markKind(info) {
    var S = CS;
    if (info.diag < 0.085 * S || info.L < 0.11 * S) return "dot";
    var gap = Math.hypot(info.pts[0][0] - info.pts[info.pts.length - 1][0], info.pts[0][1] - info.pts[info.pts.length - 1][1]);
    var asp = Math.max(info.w, info.h) / Math.max(1, Math.min(info.w, info.h));
    var loop = hasLoop(info.pts, info);
    if (gap < 0.3 * info.diag && asp < 1.7 && info.L < 3.1 * info.diag) return "circle";
    if (loop) return "loop";
    if (gap < 0.3 * info.diag && asp < 2.2) return "circle";
    return "bar";
  }
  function resample(s, step) {
    var out = [s[0]], acc = 0;
    for (var i = 1; i < s.length; i++) {
      var dx = s[i][0] - s[i - 1][0], dy = s[i][1] - s[i - 1][1], d = Math.hypot(dx, dy); if (!d) continue;
      var t = step - acc;
      while (t <= d) { out.push([s[i - 1][0] + dx * t / d, s[i - 1][1] + dy * t / d]); t += step; }
      acc = d - (t - step);
    }
    out.push(s[s.length - 1]); return out;
  }
  function meanMin(A, B) {
    var sum = 0;
    for (var i = 0; i < A.length; i++) { var m = 1e9; for (var j = 0; j < B.length; j++) { var dx = A[i][0] - B[j][0], dy = A[i][1] - B[j][1], d = dx * dx + dy * dy; if (d < m) m = d; } sum += Math.sqrt(m); }
    return sum / A.length;
  }
  var BODY_A = 0.115, BODY_B = 0.19;      // ആകൃതി സഹിഷ്ണുത (കൂട്ടിയാൽ കൂടുതൽ ഇളവ്)
  function bodyScore(userPts, T) {
    var xs = userPts.map(function (p) { return p[0]; }), ys = userPts.map(function (p) { return p[1]; });
    var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
    var ub = { x0: x0, y0: y0, w: Math.max(1, x1 - x0), h: Math.max(1, y1 - y0) };
    var un = bboxNorm(ub), tn = bboxNorm(T.bbox);
    var tp = T.body.map(function (p) { return tn(p[0], p[1]); });
    var best = 1e9, res = null, ang = [0, -0.2, 0.2, -0.38, 0.38];   // ചരിവ് (shear) ഇളവ്
    for (var k = 0; k < ang.length; k++) {
      var sh = ang[k], up = userPts.map(function (p) { var n = un(p[0], p[1]); return [n[0] + sh * n[1], n[1]]; });
      var A = meanMin(up, tp), B = meanMin(tp, up), sc = A / BODY_A + B / BODY_B;
      if (sc < best) { best = sc; res = { A: A, B: B }; }
    }
    return { A: res.A, B: res.B, ok: res.A <= BODY_A && res.B <= BODY_B };
  }
  function judge(strokes, cell, f) {
    var T = targetFor(cell, f);
    var infos = strokes.filter(function (s) { return s.length > 1; }).map(strokeInfo);
    if (!infos.length) return { ok: false, why: "ഒന്നും എഴുതിയിട്ടില്ല" };
    var maxD = Math.max.apply(null, infos.map(function (i) { return i.diag; }));
    var body = [], marks = [];
    infos.forEach(function (i) { if (i.diag < 0.3 * maxD && i.diag < 0.3 * CS) marks.push(i); else body.push(i); });
    if (!body.length) { body.push(marks.splice(marks.indexOf(infos.slice().sort(function (a, b) { return b.diag - a.diag; })[0]), 1)[0]); }
    var bpts = []; body.forEach(function (i) { bpts = bpts.concat(resample(i.pts, 4)); });
    if (!T.ok) return { ok: true, why: "" };
    var bs = bodyScore(bpts, T);
    // ഉടലിന്റെ പരിധി (ഹർക്കത്ത്/പുള്ളിയുടെ സ്ഥാനം അളക്കാൻ)
    var bx0 = 1e9, by0 = 1e9, bx1 = -1e9, by1 = -1e9; body.forEach(function (i) { bx0 = Math.min(bx0, i.x0); by0 = Math.min(by0, i.y0); bx1 = Math.max(bx1, i.x1); by1 = Math.max(by1, i.y1); });
    var un = bboxNorm({ x0: bx0, y0: by0, w: Math.max(1, bx1 - bx0), h: Math.max(1, by1 - by0) });
    var exp = T.dots.map(function (d) { return { kind: "dot", nx: d.nx, ny: d.ny, what: "പുള്ളി" }; });
    cell.m.forEach(function (k) { var h = HK[k]; exp.push({ kind: h.kind, side: h.side, nx: 0, ny: h.side === "up" ? -0.95 : 0.95, what: MKN[k] }); });
    var got = marks.map(function (i) { var n = un(i.cx, i.cy); return { kind: markKind(i), nx: n[0], ny: n[1] }; });
    var dotsN = exp.filter(function (e) { return e.kind === "dot"; }).length, gotDots = got.filter(function (g) { return g.kind === "dot"; }).length;
    var reasons = [];
    if (!bs.ok) reasons.push("ആകൃതി");
    if (gotDots !== dotsN) reasons.push("പുള്ളി (" + dotsN + " വേണം)");
    var hkExp = exp.filter(function (e) { return e.kind !== "dot"; }), hkGot = got.filter(function (g) { return g.kind !== "dot"; });
    if (hkExp.length !== hkGot.length) reasons.push(hkExp.length ? "ഹർക്കത്ത് (" + hkExp.map(function (e) { return e.what; }).join(", ") + ")" : "ഹർക്കത്ത് വേണ്ട");
    else {
      var used = {}, badHK = false;
      hkExp.forEach(function (e) {
        var bi = -1, bd = 1e9;
        hkGot.forEach(function (g, gi) { if (used[gi] || g.kind !== e.kind) return; var up = g.ny < 0.2, dn = g.ny > 0.8, side = e.side === "up" ? up : dn; if (!side || Math.abs(g.nx) > 0.9) return; var d = Math.abs(g.nx) + Math.abs(g.ny - e.ny); if (d < bd) { bd = d; bi = gi; } });
        if (bi < 0) badHK = true; else used[bi] = 1;
      });
      if (badHK) reasons.push("ഹർക്കത്ത്");
    }
    // പുള്ളികളുടെ സ്ഥാനം (ഏകദേശം)
    if (gotDots === dotsN && dotsN) {
      var usedD = {}, badD = false; exp.filter(function (e) { return e.kind === "dot"; }).forEach(function (e) {
        var bi = -1, bd = 1e9; got.forEach(function (g, gi) { if (usedD[gi] || g.kind !== "dot") return; var d = Math.hypot(g.nx - e.nx, g.ny - e.ny); if (d < bd) { bd = d; bi = gi; } });
        if (bi < 0 || bd > 0.62) badD = true; else usedD[bi] = 1;
      });
      if (badD) reasons.push("പുള്ളിയുടെ സ്ഥാനം");
    }
    return { ok: reasons.length === 0, why: reasons.join(", "), bs: bs, got: got };
  }

  /* ---------- എഴുത്ത് സ്ക്രീൻ ---------- */
  var pads = [];
  function draw2() {
    var w = run.cur, n = w.cells.length; pads = [];
    var cellsHtmlStr = w.cells.map(function (c, i) {
      var f = formOf(w.cells, i);
      return '<div class="wcell" data-i="' + i + '"><small>' + (i + 1) + " • " + f.name + '</small><div class="wpad"><canvas width="' + CS + '" height="' + CS + '"></canvas></div><div class="wtools"><button type="button" class="chipb sm" data-d="wundo" data-i="' + i + '" aria-label="ഒരു വര മായ്ക്കുക">↶</button><button type="button" class="chipb sm" data-d="wclr" data-i="' + i + '" aria-label="മായ്ക്കുക">✕</button></div><div class="wres" hidden></div></div>';
    }).join("");
    root.innerHTML = head() + '<main class="wrap"><div class="card q">' + promptHtml(w) +
      '<div class="qs">' + (w.kind === "am" ? "അറബി മലയാളത്തിൽ" : "അറബിയിൽ") + ' ഓരോ അക്ഷരവും അതതു കള്ളിയിൽ വിരൽ കൊണ്ട് എഴുതുക. അടിയിലെ പേര് അക്ഷരം ചേരുന്ന രൂപം കാണിക്കുന്നു. <b>പുള്ളിയും ഹർക്കത്തും</b> കൃത്യമായി ഇടണം; വലുപ്പവും ചരിവും ഏകദേശം മതി.</div>' +
      '<div class="wcells" dir="rtl">' + cellsHtmlStr + '</div><div class="row2"><button type="button" class="btn ghost sm" data-d="wshow">ഉത്തരം കാണിക്കുക</button><button type="button" class="btn gold" data-d="wchk">പരിശോധിക്കുക</button></div><div class="fb" id="fb" hidden></div></div></main>';
    var wc = root.querySelectorAll(".wcell");
    wc.forEach(function (el, i) { pads.push(makePad(el.querySelector("canvas"))); });
    pads.forEach(function (p, i) { void i; });
  }
  function makePad(cv) {
    var ctx = cv.getContext("2d"), P = { strokes: [], cv: cv, ctx: ctx, drawing: null };
    ctx.lineWidth = 9; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.strokeStyle = "#0e5a57";
    var pos = function (e) { var r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height]; };
    cv.style.touchAction = "none";
    cv.addEventListener("pointerdown", function (e) { if (!run || run.lock) return; e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (x) { /* ignore */ } var p = pos(e); P.drawing = [p]; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + 0.1, p[1] + 0.1); ctx.stroke(); });
    cv.addEventListener("pointermove", function (e) { if (!P.drawing) return; e.preventDefault(); var p = pos(e), l = P.drawing[P.drawing.length - 1]; if (Math.hypot(p[0] - l[0], p[1] - l[1]) < 1.2) return; ctx.beginPath(); ctx.moveTo(l[0], l[1]); ctx.lineTo(p[0], p[1]); ctx.stroke(); P.drawing.push(p); });
    var up = function () { if (!P.drawing) return; P.strokes.push(P.drawing); P.drawing = null; };
    cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
    return P;
  }
  function redraw(P) { P.ctx.clearRect(0, 0, CS, CS); P.strokes.forEach(function (s) { P.ctx.beginPath(); P.ctx.moveTo(s[0][0], s[0][1]); if (s.length === 1) P.ctx.lineTo(s[0][0] + 0.1, s[0][1] + 0.1); s.forEach(function (p) { P.ctx.lineTo(p[0], p[1]); }); P.ctx.stroke(); }); }
  function wcheck() {
    if (!run || run.lock) return;
    var w = run.cur, all = true, bad = [];
    if (!pads.some(function (p) { return p.strokes.length; })) return toast("ആദ്യം എഴുതുക");
    var els = root.querySelectorAll(".wcell");
    w.cells.forEach(function (c, i) {
      var f = formOf(w.cells, i), r = judge(pads[i].strokes, c, f), el = els[i], res = el.querySelector(".wres");
      el.classList.toggle("okc", r.ok); el.classList.toggle("badc", !r.ok); res.hidden = false;
      res.innerHTML = r.ok ? "✓" : '<span class="why">' + esc(r.why) + '</span><span class="ar exp">' + cellsHtml([c]) + "</span>";
      if (!r.ok) { all = false; bad.push(i); }
    });
    run.lock = true; var fb = $("#fb"); fb.hidden = false;
    if (all) { run.ok++; sOk(); fb.className = "fb ok"; fb.innerHTML = "<b>ശരി! ✓</b>"; setTimeout(next, 900); }
    else { sBad(); noteMiss(w.cells, bad); fb.className = "fb bad"; fb.innerHTML = "<b>ചുവപ്പ് കള്ളികൾ ശ്രദ്ധിക്കുക.</b> ശരിയായ രൂപം താഴെ കാണാം. <button type=\"button\" class=\"btn sm\" data-d=\"nxt\">അടുത്തത് ▸</button>"; }
  }
  function wshow() {
    if (!run || run.lock) return; run.lock = true; var w = run.cur; noteMiss(w.cells);
    root.querySelectorAll(".wcell").forEach(function (el, i) { var res = el.querySelector(".wres"); el.classList.add("badc"); res.hidden = false; res.innerHTML = '<span class="ar exp">' + cellsHtml([w.cells[i]]) + "</span>"; });
    var fb = $("#fb"); fb.hidden = false; fb.className = "fb bad"; fb.innerHTML = 'ശരിയായ എഴുത്ത്: <span class="ar inl">' + cellsHtml(w.cells) + '</span><button type="button" class="btn sm" data-d="nxt">അടുത്തത് ▸</button>';
  }

  /* ---------- ക്ലിക്ക് കൈകാര്യം ---------- */
  var D = {
    home: home, setup: function () { setup(); },
    "all-ar": function () { if (amLocked()) return; ST.ar = LET.map(function (l) { return l.c; }); save(); setup(); },
    "none-ar": function () { if (amLocked()) return; ST.ar = []; save(); setup(); },
    "all-am": function () { ST.am = AML.map(function (l) { return l.ml; }); syncAuto(); save(); setup(); },
    "none-am": function () { ST.am = []; save(); setup(); },
    "clr-pri": function () { ST.pri = []; save(); setup(); },
    s1: function () { newRun(1); }, s2: function () { newRun(2); },
    again: function (el) { newRun(Number(el.dataset.st) || 1); },
    "pri-miss": function (el) { (el.dataset.m || "").split(",").forEach(function (c) { var k = (has(ST.ar, c) || LET.some(function (l) { return l.c === c; })) && !amByC[c] ? "a:" + c : (amByC[c] ? "m:" + amByC[c].ml : "a:" + c); if (!has(ST.pri, k)) ST.pri.push(k); }); save(); toast("★ മുൻഗണന ചേർത്തു"); setup(); },
    say: function () { if (run && run.cur) speak(run.cur.prompt); },
    k: function (el) { keyAdd(el.dataset.v, el.dataset.m); }, kdel: keyDel, kchk: keyChk, nxt: function () { next(); },
    wchk: wcheck, wshow: wshow,
    wundo: function (el) { var P = pads[Number(el.dataset.i)]; if (P && run && !run.lock) { P.strokes.pop(); redraw(P); } },
    wclr: function (el) { var P = pads[Number(el.dataset.i)]; if (P && run && !run.lock) { P.strokes = []; redraw(P); } }
  };
  function onClick(e) {
    var b = e.target.closest("[data-d]"); if (!b || !root.contains(b)) return;
    var f = D[b.getAttribute("data-d")]; if (f) { e.stopPropagation(); f(b); }
  }

  function open() {
    root = document.getElementById("app"); load(); syncAuto();
    if (!root.__cvdBound) { root.addEventListener("click", onClick); bindTiles(); root.__cvdBound = true; }
    window.scrollTo(0, 0); setup();
  }
  window.CVD = { open: open, __t: { targetFor: targetFor, judge: judge, formOf: formOf, makeWord: makeWord, parseWord: parseWord, state: function () { return ST; } } };
})();
