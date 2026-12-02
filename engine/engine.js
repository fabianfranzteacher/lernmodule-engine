/* ===== Lernmodule-Engine · engine.js =====
   Benötigt: window.MODULE (Inhalt), window.LMAccepts, window.LMSkins, window.jspdf, optional window.LMAUDIO.
   Inhalt und Logik sind getrennt: Ein neues Modul braucht nur eine neue MODULE-Datei (docs/schema.md). */
(function () {
  "use strict";
  var ENGINE = "LM-Engine 1.0.0";
  var M = window.MODULE, A = window.LMAccepts, AUD = window.LMAUDIO || {};
  if (!M) { document.body.innerHTML = "<p style='padding:2em'>MODULE fehlt.</p>"; return; }
  var L = M.lang === "de" ? "de" : "en";
  var PASS = M.passMark || 80;
  var GAME = PREVIEWGAME() || M.game || "standard";            // off | standard | full
  var PREVIEW = /[?&]preview\b/.test(location.search);
  var COMEBACK_DAYS = M.comebackDays != null ? M.comebackDays : 2;
  var SKIN = LMSkins.resolve(M.skin, L);
  function PREVIEWGAME() { var m = location.search.match(/[?&]game=(off|standard|full)/); return m && m[1]; }

  /* ---------- Texte der Oberfläche ---------- */
  var I = {
    en: { start: "Start", yourName: "First name and surname", yourClass: "Class", go: "Let's go", hello: "Hi", code: "Your code", restore: "Have a code from another device? Type it here", restoreGo: "Load", codeBad: "This code doesn't fit this module.", codeOk: "Progress loaded.",
      skills: { reading: "Reading", listening: "Listening", writing: "Writing", speaking: "Speaking", vocab: "Words", grammar: "Grammar", mediation: "Mediation", language: "Language" },
      lv: ["", "Starter", "Practice", "Challenge"], lvSub: ["", "lots of help", "some help", "no help"],
      practice: "1 · Practice", checkT: "2 · Check", checkLocked: "opens when all practice tasks are done", checkAns: "Check my answers", next: "Go to the check", submit: "Hand in the check", back: "Back", home: "Overview",
      help: "🇩🇪 Hilfe auf Deutsch", tip: "💡 Tip", bank: "📚 Word bank", phrases: "💬 Useful phrases", plan: "🧭 Plan",
      ok: "Correct!", almost: "Almost – look again.", wrong: "Not yet.", showSol: "Show solution", sol: "Solution", solved: "solved",
      reasons: { case: "Check capital and small letters.", umlaut: "Check ä, ö, ü and ß.", typo: "One letter is wrong or missing." },
      allDone: "All practice tasks done. Ready for the check?", emptyCheck: "Please answer the tasks first.", reallySubmit: "Some answers are empty. Hand in anyway?",
      passed: "Passed!", failed: "Not yet passed", score: "Score", needed: "You need", revise: "Practise these things again:", backPractice: "Back to practice", retry: "Try the check again",
      plays: "plays left", unlimited: "unlimited", speed: "speed", transcript: "Show transcript", predict: "Before you listen: what do you expect?", listenFirst: "Listen first.", strategyQ: "What helped you most?", strategies: ["Key words in the questions", "Predicting before listening", "Listening for names and numbers", "The voices and the situation"],
      words: "words", minWords: "at least", checklist: "Before you hand in, check:", handIn: "Hand in my text", model: "Example text", yourText: "Your text", writeHere: "Write here …", textSaved: "Saved automatically.", handedIn: "Handed in – you can still improve it.", notEnough: "Write at least {n} words and tick every point on the checklist.",
      prep: "Prepare", talk: "Speak", round: "Round", again: "Say it again – a bit faster!", startTimer: "Start", stop: "Stop", modelAns: "Listen to an example", selfCheck: "Check yourself:", partner: "I practised with a partner.", speakDone: "Done", notes: "Notes (key words only)",
      finish: "My learning record", finishHint: "At the end of a lesson: download your record (PDF), upload it to your teacher and write your code in your exercise book.", download: "⬇ Download PDF", share: "📤 Share PDF", cando: "What can you do now?", canScale: ["not yet", "partly", "yes"], refl: "What went well today?", reflNext: "Next time I want to practise …", nameMissing: "Please write your name first.",
      comeback: "Comeback", comebackDue: "Ready for a comeback check – it helps you remember!", comebackHint: "A few days later, test yourself again. Remembering after a break makes learning last.", retained: "remembered",
      boss: "Boss level", bossLocked: "opens when you have passed 60 % of the stations", arcade: "Arcade", arcadeHint: "60 seconds. Words you already know – as fast as you can.", best: "Best", time: "Time",
      rank: "Rank", teacher: "For the teacher", preview: "Teacher preview – nothing is saved", secrets: "Secrets found", night: "It's late! Sleep helps your brain store what you learned today.", newName: "Not me – start new", resetQ: "Start completely new? Your progress on this device will be deleted.",
      stations: "stations", sources: "Source" },
    de: { start: "Start", yourName: "Vor- und Nachname", yourClass: "Klasse", go: "Los geht's", hello: "Hallo", code: "Dein Code", restore: "Code von einem anderen Gerät? Hier eingeben", restoreGo: "Laden", codeBad: "Dieser Code passt nicht zu diesem Modul.", codeOk: "Fortschritt geladen.",
      skills: { reading: "Lesen", listening: "Zuhören", writing: "Schreiben", speaking: "Sprechen", vocab: "Wortschatz", grammar: "Grammatik", mediation: "Sprachmittlung", language: "Sprache untersuchen" },
      lv: ["", "Einstieg", "Übung", "Profi"], lvSub: ["", "viel Hilfe", "etwas Hilfe", "ohne Hilfe"],
      practice: "1 · Üben", checkT: "2 · Check", checkLocked: "öffnet, wenn alle Übungen gelöst sind", checkAns: "Antworten prüfen", next: "Zum Check", submit: "Check abgeben", back: "Zurück", home: "Übersicht",
      help: "❓ Erklärung", tip: "💡 Tipp", bank: "📚 Wortspeicher", phrases: "💬 Formulierungshilfen", plan: "🧭 Plan",
      ok: "Richtig!", almost: "Fast – schau noch einmal genau hin.", wrong: "Noch nicht.", showSol: "Lösung zeigen", sol: "Lösung", solved: "gelöst",
      reasons: { case: "Achte auf Groß- und Kleinschreibung.", umlaut: "Achte auf ä, ö, ü und ß.", typo: "Ein Buchstabe fehlt oder ist falsch." },
      allDone: "Alle Übungen gelöst. Bereit für den Check?", emptyCheck: "Bitte bearbeite zuerst die Aufgaben.", reallySubmit: "Einige Antworten sind leer. Trotzdem abgeben?",
      passed: "Bestanden!", failed: "Noch nicht bestanden", score: "Ergebnis", needed: "Nötig sind", revise: "Übe diese Punkte noch einmal:", backPractice: "Zurück zum Üben", retry: "Check noch einmal",
      plays: "Durchgänge übrig", unlimited: "unbegrenzt", speed: "Tempo", transcript: "Text anzeigen", predict: "Bevor du zuhörst: Was erwartest du?", listenFirst: "Hör zuerst zu.", strategyQ: "Was hat dir am meisten geholfen?", strategies: ["Schlüsselwörter in den Fragen", "Vorher vermuten", "Auf Namen und Zahlen achten", "Stimmen und Situation"],
      words: "Wörter", minWords: "mindestens", checklist: "Prüfe vor der Abgabe:", handIn: "Text abgeben", model: "Beispieltext", yourText: "Dein Text", writeHere: "Schreibe hier …", textSaved: "Wird automatisch gespeichert.", handedIn: "Abgegeben – du kannst ihn weiter verbessern.", notEnough: "Schreibe mindestens {n} Wörter und hake alle Punkte der Checkliste ab.",
      prep: "Vorbereiten", talk: "Sprechen", round: "Runde", again: "Noch einmal – etwas schneller!", startTimer: "Start", stop: "Stopp", modelAns: "Beispiel anhören", selfCheck: "Prüfe dich selbst:", partner: "Ich habe mit einem Partner geübt.", speakDone: "Fertig", notes: "Notizen (nur Stichwörter)",
      finish: "Mein Lernnachweis", finishHint: "Am Ende der Stunde: Lernnachweis (PDF) herunterladen, bei deiner Lehrkraft hochladen und den Code ins Heft schreiben.", download: "⬇ PDF herunterladen", share: "📤 PDF teilen", cando: "Was kannst du jetzt?", canScale: ["noch nicht", "teilweise", "ja"], refl: "Was lief heute gut?", reflNext: "Als Nächstes will ich üben …", nameMissing: "Bitte gib zuerst deinen Namen ein.",
      comeback: "Comeback", comebackDue: "Bereit für den Comeback-Check – so bleibt es im Kopf!", comebackHint: "Ein paar Tage später noch einmal testen: Erinnern nach einer Pause macht Gelerntes dauerhaft.", retained: "behalten",
      boss: "Endgegner", bossLocked: "öffnet, wenn du 60 % der Stationen bestanden hast", arcade: "Arcade", arcadeHint: "60 Sekunden. Was du schon kannst – so schnell du kannst.", best: "Bestwert", time: "Zeit",
      rank: "Rang", teacher: "Für die Lehrkraft", preview: "Lehrkraft-Vorschau – nichts wird gespeichert", secrets: "Geheimnisse gefunden", night: "Schon spät! Schlaf hilft deinem Gehirn, das Gelernte zu speichern.", newName: "Nicht ich – neu starten", resetQ: "Komplett neu starten? Dein Fortschritt auf diesem Gerät wird gelöscht.",
      stations: "Stationen", sources: "Quelle" }
  };
  var T = I[L];
  var SKILL_ICON = { reading: "📖", listening: "🎧", writing: "✍️", speaking: "🗣️", vocab: "🔤", grammar: "🧩", mediation: "🔁", language: "🔍" };
  var SKILL_ORDER = ["vocab", "grammar", "language", "reading", "listening", "mediation", "writing", "speaking"];
  var LV = [null, { plays: Infinity, rate: 0.85 }, { plays: 3, rate: 0.95 }, { plays: 2, rate: 1 }];
  var ITEM_STATIONS = { reading: 1, listening: 1, vocab: 1, grammar: 1, mediation: 1, language: 1 };

  /* ---------- Hilfsfunktionen ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function arr(x) { return Array.isArray(x) ? x : (x == null ? [] : [x]); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function today() { var d = new Date(); return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function stars(n) { return "★★★".slice(0, n) ; }
  function tpl(s, o) { return String(s).replace(/\{(\w+)\}/g, function (_, k) { return o[k]; }); }
  function el(html) { var d = document.createElement("div"); d.innerHTML = html.trim(); return d.firstChild; }
  function station(id) { for (var i = 0; i < M.stations.length; i++) if (M.stations[i].id === id) return M.stations[i]; return null; }
  function lvData(st, lv) { return (st.levels || {})[lv] || null; }
  function levelsOf(st) { return [1, 2, 3].filter(function (l) { return lvData(st, l); }); }
  function isItemStation(st) { return !!ITEM_STATIONS[st.skill]; }

  /* ---------- Zustand ---------- */
  var KEY = "lm:" + M.id;
  var S = load();
  function fresh() { return { v: 1, name: "", cls: "", t0: Date.now(), act: 0, st: {}, tags: {}, cando: {}, refl: { good: "", next: "" }, eggs: {}, boss: null, arcade: 0, skin: null, nightShown: "" }; }
  function load() {
    if (PREVIEW) return fresh();
    try { var raw = localStorage.getItem(KEY); if (raw) { var s = JSON.parse(raw); if (s && s.v === 1) return Object.assign(fresh(), s); } } catch (e) {}
    return fresh();
  }
  function save() { if (PREVIEW) return; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function stS(id) { if (!S.st[id]) S.st[id] = { best: 0, stampT: 0, cb: [], lv: {} }; return S.st[id]; }
  function lvS(id, lv) { var s = stS(id); if (!s.lv[lv]) s.lv[lv] = { items: {}, att: 0, help: 0, sol: 0, checks: [], pass: false, done: false, text: "", ticks: {}, words: 0, versions: 0, rounds: 0, partner: false, pred: null, strat: null, plays: 0 }; return s.lv[lv]; }
  function tagHit(tag, ok) { if (!tag) return; var t = S.tags[tag] || (S.tags[tag] = { n: 0, w: 0 }); t.n++; if (!ok) t.w++; }

  /* aktive Lernzeit: zählt nur, wenn die Seite sichtbar ist und in der letzten Minute etwas passiert ist */
  var lastAct = Date.now();
  ["click", "keydown", "touchstart", "input"].forEach(function (ev) { document.addEventListener(ev, function () { lastAct = Date.now(); }, { passive: true }); });
  setInterval(function () { if (!document.hidden && Date.now() - lastAct < 60000) { S.act += 15000; save(); } }, 15000);

  /* ---------- Fortschrittscode (2 Bit je Station = höchste Stufe, 1 Bit Comeback, 10 Bit Prüfsumme) ---------- */
  var ALPH = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  function fnv(str) { var h = 0x811c9dc5; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h >>> 0; }
  function ids() { return M.stations.map(function (s) { return s.id; }).join(","); }
  function nameKey() { return String(S.name || "").toLowerCase().replace(/\s+/g, " ").trim(); }
  function encode() {
    var bits = [];
    M.stations.forEach(function (s) { var x = S.st[s.id] || {}; var b = x.best || 0; bits.push((b >> 1) & 1, b & 1, (x.cb && x.cb.some(function (c) { return c.pass; })) ? 1 : 0); });
    var ck = fnv(M.id + "|" + ids() + "|" + nameKey() + "|" + bits.join("")) & 0x3FF;
    for (var i = 9; i >= 0; i--) bits.push((ck >> i) & 1);
    while (bits.length % 5) bits.push(0);
    var out = ""; for (var j = 0; j < bits.length; j += 5) { var v = 0; for (var q = 0; q < 5; q++) v = v * 2 + bits[j + q]; out += ALPH[v]; }
    return out.match(/.{1,4}/g).join("-");
  }
  function decode(code) {
    var c = String(code || "").toUpperCase().replace(/[^A-Z0-9]/g, ""), bits = [];
    for (var i = 0; i < c.length; i++) { var v = ALPH.indexOf(c[i]); if (v < 0) return null; for (var j = 4; j >= 0; j--) bits.push((v >> j) & 1); }
    var n = M.stations.length * 3; if (bits.length < n + 10) return null;
    var data = bits.slice(0, n), ck = 0; for (var q = 0; q < 10; q++) ck = ck * 2 + bits[n + q];
    if ((fnv(M.id + "|" + ids() + "|" + nameKey() + "|" + data.join("")) & 0x3FF) !== ck) return null;
    var res = {}; M.stations.forEach(function (s, k) { res[s.id] = { best: data[3 * k] * 2 + data[3 * k + 1], cb: data[3 * k + 2] }; }); return res;
  }

  /* ---------- Effekte ---------- */
  var FX = GAME !== "off" && !(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  function toast(msg, ms) { var t = $("#toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(toast._t); toast._t = setTimeout(function () { t.classList.remove("on"); }, ms || 2600); }
  function confetti() {
    if (!FX) return; var c = $("#fx"), x = c.getContext("2d"), W = c.width = innerWidth, H = c.height = innerHeight;
    var cols = [SKIN.colors.accent, SKIN.colors.accent2, "#ffffff", SKIN.colors.ink], P = [];
    for (var i = 0; i < 140; i++) P.push({ x: W / 2 + (Math.random() - .5) * 120, y: H * .35, vx: (Math.random() - .5) * 13, vy: -Math.random() * 12 - 4, r: Math.random() * 6 + 3, c: cols[i % 4], a: Math.random() * 6 });
    var t0 = performance.now();
    (function f(t) { x.clearRect(0, 0, W, H); P.forEach(function (p) { p.vy += .35; p.x += p.vx; p.y += p.vy; p.a += .1; x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.c; x.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); x.restore(); });
      if (t - t0 < 2200) requestAnimationFrame(f); else x.clearRect(0, 0, W, H); })(t0);
  }
  function stampHtml(lv, cls) { var w = SKIN.words.stamps[lv] || stars(lv); return '<span class="stamp l' + lv + " " + (cls || "") + '" style="color:' + (lv === 3 ? SKIN.colors.accent2 : SKIN.colors.accent) + '">' + esc(w) + "<br>" + stars(lv) + "</span>"; }
  function stampBadge(lv) { return GAME === "off" ? '<span class="chip">✓ ' + stars(lv) + "</span>" : stampHtml(lv); }

  /* ---------- Easter Eggs (nur Spielebene standard/voll, nie während einer Aufgabe störend) ---------- */
  function egg(key, msg) { if (GAME === "off") return; if (!S.eggs[key]) { S.eggs[key] = Date.now(); save(); } toast("✨ " + msg, 4200); }
  if (GAME !== "off") {
    var KON = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65], kp = 0;
    document.addEventListener("keydown", function (e) { if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return; kp = (e.keyCode === KON[kp]) ? kp + 1 : (e.keyCode === KON[0] ? 1 : 0);
      if (kp === KON.length) { kp = 0; S.skin = S.skin === "retro" ? null : "retro"; save(); applySkin(); egg("konami", LMSkins.resolve("retro", L).words.egg); } });
  }
  function applySkin() { SKIN = S.skin ? LMSkins.resolve(S.skin, L) : LMSkins.resolve(M.skin, L); LMSkins.apply(SKIN); render(); }
  function nightCheck() { var h = new Date().getHours(); if (GAME !== "off" && (h >= 22 || h < 5) && S.nightShown !== today()) { S.nightShown = today(); save(); setTimeout(function () { egg("night", T.night); }, 1500); } }

  /* ---------- Rahmen ---------- */
  var V = { name: "home" };
  function go(v) { stopAudio(); clearTimers(); V = v; render(); window.scrollTo(0, 0); }
  function shell(inner) {
    var rankHtml = "";
    if (GAME === "full") { var r = rankIdx(); rankHtml = '<span class="chip rank" title="' + T.rank + '">🏅 ' + esc(SKIN.words.ranks[r]) + "</span>"; }
    return (PREVIEW ? '<div class="preview">' + T.preview + "</div>" : "") +
      '<header class="top"><div class="in"><button class="brand" id="brand" aria-label="' + T.home + '">' + SKIN.emblem + "<span>" + esc(M.title) + "</span></button><span class=sp></span>" + rankHtml +
      '<span class="chip" title="' + T.code + '">🔑 ' + (S.name ? encode() : "—") + "</span></div></header>" +
      '<main class="wrap fade">' + inner + "</main>";
  }
  var brandClicks = 0;
  function bindShell() {
    $("#brand").onclick = function () {
      brandClicks++; if (brandClicks === 7) { brandClicks = 0; egg("emblem", SKIN.words.egg); var b = $("#brand svg"); if (b && FX) { b.style.transition = "transform 1s"; b.style.transform = "rotate(360deg) scale(1.3)"; setTimeout(function () { b.style.transform = ""; }, 1000); } return; }
      clearTimeout(bindShell._t); bindShell._t = setTimeout(function () { brandClicks = 0; }, 1500);
      if (V.name !== "home") go({ name: "home" });
    };
  }
  function render() {
    var app = $("#app");
    var h = V.name === "station" ? viewStation() : V.name === "finish" ? viewFinish() : V.name === "teacher" ? viewTeacher() : V.name === "boss" ? viewBoss() : V.name === "arcade" ? viewArcade() : V.name === "comeback" ? viewComeback() : viewHome();
    app.innerHTML = shell(h.html); bindShell(); if (h.bind) h.bind();
  }

  /* ---------- Fortschritt ---------- */
  function maxStamps() { return M.stations.reduce(function (n, s) { return n + levelsOf(s).length; }, 0); }
  function stampCount() { return M.stations.reduce(function (n, s) { var x = S.st[s.id]; if (!x) return n; return n + levelsOf(s).filter(function (l) { return x.lv[l] && (x.lv[l].pass || x.lv[l].done); }).length; }, 0); }
  function rankIdx() { var m = maxStamps(), c = stampCount(); return m ? Math.min(5, Math.round(c / m * 5)) : 0; }
  function passedStations() { return M.stations.filter(function (s) { return (S.st[s.id] || {}).best > 0; }).length; }
  function comebackDue(s) { var x = S.st[s.id]; if (!x || !x.best || !isItemStation(s) || COMEBACK_DAYS === false) return false; var last = x.cb.length ? x.cb[x.cb.length - 1].t : x.stampT; return Date.now() - last >= COMEBACK_DAYS * 864e5 && !(x.cb.length && x.cb[x.cb.length - 1].pass && Date.now() - x.cb[x.cb.length - 1].t < COMEBACK_DAYS * 2 * 864e5); }
  function retained(s) { var x = S.st[s.id]; return !!(x && x.cb && x.cb.some(function (c) { return c.pass; })); }

  /* ---------- Startseite ---------- */
  function viewHome() {
    var groups = {}; M.stations.forEach(function (s) { (groups[s.skill] = groups[s.skill] || []).push(s); });
    var order = SKILL_ORDER.filter(function (k) { return groups[k]; });
    var h = '<section class="hero"><div class="kicker">' + esc([M.subject, M.grade && ("Jg. " + M.grade), M.unit].filter(Boolean).join(" · ")) + "</div><h1>" + esc(M.title) + "</h1>" + (M.subtitle ? "<p>" + M.subtitle + "</p>" : "") + '<div class="emblem" aria-hidden="true">' + SKIN.emblem + "</div></section>";
    if (!S.name && !PREVIEW) {
      h += '<div class="card pop"><div class="grid2"><div><label class="f" for="nm">' + T.yourName + '</label><input type="text" id="nm" autocomplete="name"></div><div><label class="f" for="cl">' + T.yourClass + '</label><input type="text" id="cl" placeholder="7e"></div></div><div class="row" style="margin-top:12px"><button class="btn" id="startbtn">' + T.go + " →</button></div>" +
        '<details style="margin-top:12px"><summary class="small">' + T.restore + '</summary><div class="row" style="margin-top:8px"><input type="text" id="rc" style="max-width:260px" placeholder="ABCD-EFGH-…"><button class="btn soft small" id="rcgo">' + T.restoreGo + "</button></div><p class='small muted'>" + (L === "en" ? "Type your name above first – the code only works with the same name." : "Gib zuerst oben deinen Namen ein – der Code funktioniert nur mit demselben Namen.") + "</p></details></div>";
    } else if (S.name) {
      h += '<div class="row" style="justify-content:space-between"><div><b>' + T.hello + " " + esc(S.name.split(" ")[0]) + "!</b> <span class='muted small'>" + stampCount() + " / " + maxStamps() + " " + (GAME === "off" ? "✓" : "★") + "</span></div>" + (GAME !== "off" && Object.keys(S.eggs).length ? '<span class="chip">✨ ' + T.secrets + ": " + Object.keys(S.eggs).length + "</span>" : "") + "</div>";
    }
    var due = M.stations.filter(comebackDue);
    if (due.length && GAME !== "off") h += '<div class="helpbox pop">↻ <b>' + T.comebackDue + "</b> " + due.map(function (s) { return '<button class="btn soft small" data-cb="' + s.id + '">↻ ' + esc(s.title) + "</button>"; }).join(" ") + "</div>";
    h += '<div class="tiles" style="margin-top:14px">';
    order.forEach(function (k) {
      groups[k].forEach(function (s) {
        var x = S.st[s.id] || { best: 0, lv: {} }, lvs = levelsOf(s);
        var st = lvs.map(function (l) { var y = x.lv && x.lv[l]; return (y && (y.pass || y.done)) ? "<b>★</b>" : "☆"; }).join("");
        h += '<button class="tile' + (s.required ? " req" : "") + '" data-st="' + s.id + '"' + (s.required ? ' data-req="' + esc(s.required) + '"' : "") + '><div class="sk"><span aria-hidden="true">' + SKILL_ICON[k] + "</span> " + esc((M.skillNames || {})[k] || T.skills[k]) + '</div><div class="t">' + (s.icon ? s.icon + " " : "") + esc(s.title) + '</div><div class="s">' + esc(s.short || "") + '</div><div class="stars" aria-label="' + st.replace(/<[^>]+>/g, "") + '">' + st + (retained(s) ? ' <span title="' + T.retained + '">∞</span>' : "") + (comebackDue(s) && GAME !== "off" ? " ↻" : "") + "</div>" + (x.best ? '<div class="stamp-mini">' + stampBadge(x.best) + "</div>" : "") + "</button>";
      });
    });
    h += "</div>";
    if (GAME === "full") {
      var unlocked = PREVIEW || passedStations() >= Math.ceil(M.stations.filter(isItemStation).length * 0.6);
      h += '<div class="grid2" style="margin-top:22px"><button class="tile" id="bossbtn" ' + (unlocked ? "" : "disabled") + '><div class="t">⚔️ ' + esc(SKIN.words.boss) + '</div><div class="s">' + (unlocked ? T.boss : T.bossLocked) + "</div>" + (S.boss && S.boss.pass ? '<div class="stamp-mini">' + stampHtml(3) + "</div>" : "") + '</button><button class="tile" id="arcbtn"><div class="t">🕹️ ' + esc(SKIN.words.arcade) + '</div><div class="s">' + T.arcadeHint + "</div><div class='s'><b>" + T.best + ": " + (S.arcade || 0) + "</b></div></button></div>";
    }
    h += '<div class="card" style="margin-top:22px"><div class="row" style="justify-content:space-between"><div><b>📄 ' + T.finish + '</b><div class="small muted">' + T.finishHint + '</div></div><button class="btn" id="finbtn">' + T.finish + " →</button></div></div>";
    if ((window.LMCREDITS || []).length) h += '<p class="center small muted" style="margin-top:24px">🔊 ' + (L === "de" ? "KI-Stimmen" : "AI voices") + ": " + window.LMCREDITS.map(esc).join(" · ") + "</p>";
    h += '<p class="center small muted" style="margin-top:12px"><button class="btn ghost small" id="teachbtn">' + T.teacher + "</button>" + (S.name ? ' <button class="btn ghost small" id="resetbtn">' + T.newName + "</button>" : "") + "</p>";
    return { html: h, bind: function () {
      $$(".tile[data-st]").forEach(function (b) { b.onclick = function () { if (!S.name && !PREVIEW) { toast(T.nameMissing); var n = $("#nm"); if (n) n.focus(); return; } var s = station(b.dataset.st); var lv = firstOpenLevel(s); go({ name: "station", id: s.id, lv: lv, mode: "practice" }); }; });
      var sb = $("#startbtn"); if (sb) sb.onclick = function () { var n = $("#nm").value.trim(); if (n.split(/\s+/).length < 2) { $("#nm").classList.add("shake"); toast(T.yourName + "!"); setTimeout(function () { $("#nm").classList.remove("shake"); }, 400); return; } S.name = n; S.cls = $("#cl").value.trim(); S.t0 = Date.now(); save(); render(); };
      var rg = $("#rcgo"); if (rg) rg.onclick = function () { var n = $("#nm").value.trim(); if (!n) { toast(T.nameMissing); return; } S.name = n; S.cls = $("#cl").value.trim(); var r = decode($("#rc").value); if (!r) { S.name = ""; toast(T.codeBad); return; }
        M.stations.forEach(function (s) { var x = stS(s.id), v = r[s.id]; if (v.best > x.best) { x.best = v.best; x.stampT = x.stampT || Date.now(); for (var l = 1; l <= v.best; l++) { var y = lvS(s.id, l); if (isItemStation(s)) y.pass = true; else y.done = true; } } if (v.cb && !retained(s)) x.cb.push({ t: Date.now(), score: 100, pass: true, restored: true }); });
        save(); toast(T.codeOk); render(); };
      $$("[data-cb]").forEach(function (b) { b.onclick = function () { go({ name: "comeback", id: b.dataset.cb }); }; });
      var fb = $("#finbtn"); if (fb) fb.onclick = function () { go({ name: "finish" }); };
      var tb = $("#teachbtn"); if (tb) tb.onclick = function () { go({ name: "teacher" }); };
      var rb = $("#resetbtn"); if (rb) rb.onclick = function () { if (confirm(T.resetQ)) { try { localStorage.removeItem(KEY); } catch (e) {} S = fresh(); render(); } };
      var bb = $("#bossbtn"); if (bb) bb.onclick = function () { if (!bb.disabled) go({ name: "boss" }); };
      var ab = $("#arcbtn"); if (ab) ab.onclick = function () { go({ name: "arcade" }); };
      nightCheck();
    } };
  }
  function firstOpenLevel(s) { var lvs = levelsOf(s), x = S.st[s.id]; for (var i = 0; i < lvs.length; i++) { var y = x && x.lv[lvs[i]]; if (!(y && (y.pass || y.done))) return lvs[i]; } return lvs[lvs.length - 1]; }

  /* ---------- Station ---------- */
  function viewStation() {
    var s = station(V.id), lv = V.lv, D = lvData(s, lv), y = lvS(s.id, lv);
    var h = '<div class="crumb"><button id="bk">← ' + T.home + "</button> · " + SKILL_ICON[s.skill] + " " + esc((M.skillNames || {})[s.skill] || T.skills[s.skill]) + "</div>";
    h += "<h2>" + (s.icon ? s.icon + " " : "") + esc(s.title) + "</h2>" + (s.source ? '<div class="small muted">' + T.sources + ": " + esc(s.source) + "</div>" : "");
    h += '<div class="lvtabs" role="tablist">' + levelsOf(s).map(function (l) { var z = (S.st[s.id] || {}).lv || {}; var done = z[l] && (z[l].pass || z[l].done); return '<button class="lvtab' + (l === lv ? " on" : "") + '" data-lv="' + l + '" role="tab" aria-selected="' + (l === lv) + '"><span class="st">' + stars(l) + "</span> " + esc((M.levelNames || T.lv)[l]) + (done ? " ✓" : "") + "<small>" + esc(T.lvSub[l]) + "</small></button>"; }).join("") + "</div>";
    if (comebackDue(s) && GAME !== "off") h += '<div class="helpbox">↻ <b>' + T.comebackDue + '</b> <button class="btn small" id="cbgo">' + T.comeback + ' →</button></div>';
    var body;
    if (s.skill === "writing") body = writingView(s, lv, D, y);
    else if (s.skill === "speaking") body = speakingView(s, lv, D, y);
    else body = quizStationView(s, lv, D, y);
    h += body.html;
    return { html: h, bind: function () {
      $("#bk").onclick = function () { go({ name: "home" }); };
      $$(".lvtab").forEach(function (b) { b.onclick = function () { go({ name: "station", id: s.id, lv: +b.dataset.lv, mode: "practice" }); }; });
      var cb = $("#cbgo"); if (cb) cb.onclick = function () { go({ name: "comeback", id: s.id }); };
      body.bind();
    } };
  }

  function helpBar(D, lv, mode) {
    // Hilfen sind nie automatisch sichtbar; SuS öffnen sie selbst. Abbau der Hilfen mit steigendem Niveau (Fading).
    var btns = [];
    if (D.help) btns.push(["help", T.help, D.help]);
    var allowMore = mode === "check" ? lv === 1 : lv <= 2;
    if (allowMore && D.tip && (mode !== "practice" || lv <= 2)) btns.push(["tip", T.tip, D.tip]);
    if (allowMore && D.bank) btns.push(["bank", T.bank, Array.isArray(D.bank) ? D.bank.map(esc).join(" · ") : D.bank]);
    if (allowMore && D.phrases) btns.push(["phr", T.phrases, "<ul>" + arr(D.phrases).map(function (p) { return "<li>" + p + "</li>"; }).join("") + "</ul>"]);
    if (!btns.length) return { html: "", bind: function () {} };
    var html = '<div class="helpbar">' + btns.map(function (b) { return '<button class="btn soft small" data-help="' + b[0] + '" aria-expanded="false">' + b[1] + "</button>"; }).join("") + "</div>" + btns.map(function (b) { return '<div class="helpbox" id="hb-' + b[0] + '" hidden>' + b[2] + "</div>"; }).join("");
    return { html: html, bind: function (onOpen) { $$("[data-help]").forEach(function (b) { b.onclick = function () { var box = $("#hb-" + b.dataset.help); box.hidden = !box.hidden; b.setAttribute("aria-expanded", !box.hidden); if (!box.hidden && onOpen) onOpen(b.dataset.help); }; }); } };
  }

  /* --- Text- und Audio-Bausteine --- */
  function textPanel(s, D) {
    var tx = (D && D.text) || s.text; if (!tx) return "";
    var body = tx.body;
    (M.eggs || []).forEach(function (e, k) { if (e.station === s.id && GAME !== "off") body = body.replace(new RegExp("\\b(" + e.word + ")\\b"), '<span class="eggword" data-egg="' + k + '" style="cursor:help">$1</span>'); });
    return '<div class="textpanel" tabindex="0">' + (tx.title ? "<h3>" + esc(tx.title) + "</h3>" : "") + body + "</div>";
  }
  var curAudio = null, timers = [];
  function stopAudio() { if (curAudio) { try { curAudio.pause(); } catch (e) {} curAudio = null; } if (window.speechSynthesis) speechSynthesis.cancel(); }
  function clearTimers() { timers.forEach(clearInterval); timers = []; }
  function audioScript(key) { var a = (M.audio || {})[key]; return a ? a.lines || [] : []; }
  function playerHtml(key, lv, y, mode) {
    var a = (M.audio || {})[key] || {}, plays = (a.plays && a.plays[lv] != null) ? a.plays[lv] : LV[lv].plays;
    if (PREVIEW || mode === "model") plays = Infinity;
    var shownRate = mode === "model" ? 1 : ((a.rate && a.rate[lv]) || LV[lv].rate);
    var used = y[playField(mode)] || 0, left = plays === Infinity ? Infinity : Math.max(0, plays - used);
    return '<div class="player" data-key="' + key + '"><button class="btn play" id="pl" aria-label="Play" ' + (left <= 0 ? "disabled" : "") + '>▶</button><div class="bar"><i id="plbar"></i></div><span class="chip small" id="plleft">' + (left === Infinity ? "∞ " + T.unlimited : left + " " + T.plays) + '</span><span class="chip small">' + T.speed + " " + Math.round(shownRate * 100) + "%</span></div>";
  }
  function bindPlayer(key, lv, y, mode, onPlay) {
    var b = $("#pl"); if (!b) return;
    var a = (M.audio || {})[key] || {}, plays = (a.plays && a.plays[lv] != null) ? a.plays[lv] : LV[lv].plays, rate = (a.rate && a.rate[lv]) || LV[lv].rate;
    if (PREVIEW || mode === "model") plays = Infinity;
    if (mode === "model") rate = 1;
    var field = playField(mode);
    b.onclick = function () {
      if (curAudio && !curAudio.paused) { curAudio.pause(); b.textContent = "▶"; return; }
      if (curAudio && curAudio.paused && curAudio.currentTime > 0 && !curAudio.ended) { curAudio.play(); b.textContent = "⏸"; return; }
      var used = y[field] || 0; if (plays !== Infinity && used >= plays) return;
      y[field] = used + 1; save(); if (onPlay) onPlay();
      var left = plays === Infinity ? Infinity : plays - y[field];
      $("#plleft").textContent = left === Infinity ? "∞ " + T.unlimited : left + " " + T.plays;
      if (AUD[key]) {
        var au = new Audio(AUD[key]); curAudio = au; au.playbackRate = rate; try { au.preservesPitch = true; } catch (e) {}
        au.ontimeupdate = function () { var p = au.duration ? au.currentTime / au.duration * 100 : 0; var bar = $("#plbar"); if (bar) bar.style.width = p + "%"; };
        au.onended = function () { b.textContent = "▶"; curAudio = null; if (left <= 0) b.disabled = true; };
        au.play(); b.textContent = "⏸";
      } else if (window.speechSynthesis) {
        // Notlösung ohne KI-Audio: Browserstimme
        var lines = audioScript(key), i = 0; b.textContent = "…";
        var speak = function () { if (i >= lines.length) { b.textContent = "▶"; if (left <= 0) b.disabled = true; return; } var u = new SpeechSynthesisUtterance(lines[i][1]); u.lang = (a.voiceLang || (L === "de" ? "de-DE" : "en-GB")); u.rate = rate; u.onend = function () { i++; var bar = $("#plbar"); if (bar) bar.style.width = (i / lines.length * 100) + "%"; speak(); }; speechSynthesis.speak(u); };
        speak();
      }
    };
  }
  function playField(mode) { return mode === "practice" ? "plays" : mode + "plays"; }
  function transcriptHtml(key) { return '<div class="transcript">' + audioScript(key).map(function (l) { return "<p>" + (l[0] && l[0] !== "-" ? "<b>" + esc(l[0]) + ":</b> " : "") + esc(l[1]) + "</p>"; }).join("") + "</div>"; }

  /* --- Aufgaben-Rendering --- */
  function itemTarget(it) { return it.lang || M.answerLang || L; }
  function gapAnswers(it) { var n = (String(it.q).match(/___/g) || []).length || 1; if (n === 1) return [arr(it.a).length && Array.isArray(arr(it.a)[0]) ? arr(it.a)[0] : arr(it.a)]; return arr(it.a).map(arr); }
  function selParts(q) { var parts = [], re = /\{([^}]+)\}/g, m, last = 0; while ((m = re.exec(q))) { parts.push(q.slice(last, m.index)); var opts = m[1].split("|"), cor = 0; opts = opts.map(function (o, k) { if (o.charAt(0) === "*") { cor = k; return o.slice(1); } return o; }); parts.push({ o: opts, a: cor }); last = re.lastIndex; } parts.push(q.slice(last)); return parts; }
  function units(it) {
    switch (it.t) { case "gap": return gapAnswers(it).length; case "select": return selParts(it.q).filter(function (p) { return typeof p === "object"; }).length; case "match": return it.pairs.length; default: return 1; }
  }
  function renderItem(it, i, mode, st) {
    var d = document.createElement("div"); d.className = "item"; d.dataset.i = i;
    var head = (it.h ? "<h4>" + it.h + "</h4>" : "") + '<div class="q"><span class="num">' + (i + 1) + "</span>";
    var html = "";
    if (it.t === "mc" || it.t === "multi") {
      var order = shuffle(it.o.map(function (_, k) { return k; })); d._order = order;
      html = head + it.q + '</div><div class="opts">' + order.map(function (k) { return '<label class="opt"><input type="' + (it.t === "mc" ? "radio" : "checkbox") + '" name="r' + mode + i + '" value="' + k + '"><span>' + it.o[k] + "</span></label>"; }).join("") + "</div>";
    } else if (it.t === "tf") {
      var lab = L === "de" ? ["richtig", "falsch", "nicht im Text"] : ["true", "false", "not given"];
      var o = [true, false].concat(it.ng || M.notGiven ? ["ng"] : []);
      html = head + it.q + '</div><div class="row">' + o.map(function (v, k) { return '<label class="opt" style="flex:1;min-width:100px"><input type="radio" name="r' + mode + i + '" value="' + v + '"><span>' + lab[k] + "</span></label>"; }).join("") + "</div>";
    } else if (it.t === "gap") {
      var g = 0, ans = gapAnswers(it);
      html = head + String(it.q).replace(/___/g, function () { var k = g++; var opts = it.o && it.o[k]; if (opts) return '<select class="gapin" data-g="' + k + '"><option value=""></option>' + shuffle(opts).map(function (x) { return "<option>" + esc(x) + "</option>"; }).join("") + "</select>"; var w = Math.max(6, Math.min(28, Math.max.apply(null, ans[k].map(function (x) { return String(x).length; })) + 2)); return '<input type="text" class="gapin" data-g="' + k + '" style="width:' + w + 'ch" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="gap ' + (k + 1) + '">'; }) + "</div>";
      if (g === 0) html = head + it.q + '</div><input type="text" class="gapin" data-g="0" autocomplete="off" spellcheck="false">';
    } else if (it.t === "select") {
      var parts = selParts(it.q), k2 = 0;
      html = head + parts.map(function (p) { if (typeof p === "string") return p; var k = k2++; return '<select class="gapin" data-g="' + k + '"><option value=""></option>' + p.o.map(function (x, n) { return '<option value="' + n + '">' + esc(x) + "</option>"; }).join("") + "</select>"; }).join("") + "</div>";
    } else if (it.t === "match") {
      var rights = shuffle(it.pairs.map(function (p) { return p[1]; }));
      html = head + (it.q || "") + "</div>" + it.pairs.map(function (p, k) { return '<div class="matchrow"><div>' + p[0] + '</div><select class="gapin" data-g="' + k + '" style="width:100%"><option value=""></option>' + rights.map(function (r) { return "<option>" + esc(r) + "</option>"; }).join("") + "</select></div>"; }).join("");
    } else if (it.t === "order") {
      var toks = shuffle(it.tokens || String(it.a).replace(/[.!?]$/, "").split(/\s+/));
      html = head + (it.q || (L === "de" ? "Bringe die Wörter in die richtige Reihenfolge." : "Put the words in the right order.")) + '</div><div class="built" data-built></div><div>' + toks.map(function (t, k) { return '<button type="button" class="tok" data-tok="' + k + '">' + esc(t) + "</button>"; }).join("") + '</div><button type="button" class="btn soft small" data-clear>↺</button>';
    } else { // short, fix
      html = head + it.q + "</div>" + (it.t === "fix" ? '<div class="small muted">' + (L === "de" ? "Schreibe den Satz richtig auf." : "Write the correct sentence.") + "</div>" : "") + '<input type="text" class="gapin" data-g="0" style="width:100%" autocomplete="off" spellcheck="false">';
    }
    d.innerHTML = html + '<div class="fbwrap" aria-live="polite"></div>';
    if (it.t === "order") {
      var built = $("[data-built]", d);
      $$("[data-tok]", d).forEach(function (b) { b.onclick = function () { if (b.classList.contains("used")) return; b.classList.add("used"); var c = document.createElement("button"); c.type = "button"; c.className = "tok"; c.textContent = b.textContent; c.dataset.src = b.dataset.tok; c.onclick = function () { b.classList.remove("used"); c.remove(); }; built.appendChild(c); }; });
      $("[data-clear]", d).onclick = function () { built.innerHTML = ""; $$("[data-tok]", d).forEach(function (b) { b.classList.remove("used"); }); };
    }
    $$(".opt input", d).forEach(function (inp) { inp.addEventListener("change", function () { $$(".opt", d).forEach(function (o) { o.classList.toggle("sel", $("input", o).checked); }); }); });
    return d;
  }
  function collect(it, d) {
    if (it.t === "mc") { var c = $("input:checked", d); return [c ? +c.value : null]; }
    if (it.t === "multi") return [$$("input:checked", d).map(function (x) { return +x.value; })];
    if (it.t === "tf") { var t = $("input:checked", d); return [t ? (t.value === "ng" ? "ng" : t.value === "true") : null]; }
    if (it.t === "order") return [$$("[data-built] .tok", d).map(function (b) { return b.textContent; }).join(" ")];
    return $$("[data-g]", d).map(function (x) { return x.value; });
  }
  function isEmpty(ans) { return ans.every(function (a) { return a == null || a === "" || (Array.isArray(a) && !a.length); }); }
  function grade(it, ans) {
    var o = { target: itemTarget(it), article: !!it.article || (itemTarget(it) === "de" && L === "en"), strict: it.strict };
    var l1 = itemTarget(it) !== L; // Antwort in der Muttersprache: Rechtschreibung nicht Lerngegenstand
    function chk(v, a) { var r = A.check(v, a, o); if (l1 && r.almost && (r.reason === "case" || r.reason === "umlaut")) return { ok: true }; return r; }
    switch (it.t) {
      case "mc": return [{ ok: ans[0] === it.a }];
      case "multi": var want = arr(it.a).slice().sort().join(","), got = (ans[0] || []).slice().sort().join(","); return [{ ok: want === got }];
      case "tf": return [{ ok: ans[0] === it.a }];
      case "gap": var ga = gapAnswers(it); return ga.map(function (a, k) { return it.o && it.o[k] ? { ok: arr(a).indexOf(ans[k]) >= 0 } : chk(ans[k], a); });
      case "select": var sp = selParts(it.q).filter(function (p) { return typeof p === "object"; }); return sp.map(function (p, k) { return { ok: ans[k] !== "" && +ans[k] === p.a }; });
      case "match": return it.pairs.map(function (p, k) { return { ok: ans[k] === p[1] }; });
      case "order": return [A.check(ans[0], [it.a].concat(arr(it.alt)), { target: itemTarget(it), strict: false })].map(function (r) { return { ok: r.ok }; });
      default: return [chk(ans[0], arr(it.a).concat(arr(it.alt)))];
    }
  }
  function solutionText(it) {
    switch (it.t) {
      case "mc": return it.o[it.a];
      case "multi": return arr(it.a).map(function (k) { return it.o[k]; }).join(" · ");
      case "tf": var lab = L === "de" ? { "true": "richtig", "false": "falsch", ng: "nicht im Text" } : { "true": "true", "false": "false", ng: "not given" }; return lab[String(it.a)];
      case "gap": return gapAnswers(it).map(function (a) { return a[0]; }).join(" … ");
      case "select": return selParts(it.q).filter(function (p) { return typeof p === "object"; }).map(function (p) { return p.o[p.a]; }).join(" … ");
      case "match": return it.pairs.map(function (p) { return p[0].replace(/<[^>]+>/g, "") + " → " + p[1]; }).join("; ");
      case "order": return it.a;
      default: return arr(it.a)[0];
    }
  }
  function lockItem(d, it, ans, res) {
    $$("input,select,button.tok,[data-clear]", d).forEach(function (x) { x.disabled = true; });
    if (it.t === "mc" || it.t === "multi") $$(".opt", d).forEach(function (o) { var v = +$("input", o).value; var right = it.t === "mc" ? v === it.a : arr(it.a).indexOf(v) >= 0; if (right) o.classList.add("right"); else if ($("input", o).checked) o.classList.add("wrong"); });
    $$("[data-g]", d).forEach(function (x, k) { if (res[k]) x.style.borderColor = res[k].ok ? "var(--ok)" : "var(--bad)"; });
  }
  function fillItem(d, it, ans) {
    if (!ans) return;
    if (it.t === "mc" || it.t === "tf") { $$("input", d).forEach(function (x) { if (String(x.value) === String(ans[0])) { x.checked = true; x.closest(".opt").classList.add("sel"); } }); return; }
    if (it.t === "multi") { $$("input", d).forEach(function (x) { if ((ans[0] || []).indexOf(+x.value) >= 0) { x.checked = true; x.closest(".opt").classList.add("sel"); } }); return; }
    if (it.t === "order") { var b = $("[data-built]", d); b.textContent = ans[0]; return; }
    $$("[data-g]", d).forEach(function (x, k) { if (ans[k] != null) x.value = ans[k]; });
  }
  function tagFb(it) { var t = it.tag && (M.tags || {})[it.tag]; return (it.fb || (t && t.fb) || ""); }

  /* --- Lese-, Hör-, Wortschatz-, Grammatik-, Sprachmittlungs-Stationen --- */
  function quizStationView(s, lv, D, y) {
    var mode = V.mode, checkReady = PREVIEW || D.items.every(function (_, i) { var z = y.items[i]; return z && (z.ok || z.sol); });
    var hasCheck = D.check && D.check.length;
    var h = '<div class="modetabs"><button class="modetab' + (mode === "practice" ? " on" : "") + '" data-mode="practice">' + T.practice + "<small>" + D.items.filter(function (_, i) { return y.items[i] && (y.items[i].ok || y.items[i].sol); }).length + "/" + D.items.length + " " + T.solved + "</small></button>" +
      (hasCheck ? '<button class="modetab' + (mode === "check" ? " on" : "") + '" data-mode="check" ' + (checkReady ? "" : "disabled") + ">" + T.checkT + "<small>" + (y.pass ? stars(lv) + " ✓" : checkReady ? PASS + " %" : T.checkLocked) + "</small></button>" : "") + "</div>";
    var hb = helpBar(D, lv, mode);
    h += '<div class="card"><div class="instr">' + (mode === "check" && D.cinstr ? D.cinstr : D.instr) + "</div>" + hb.html + "</div>";
    var audioKey = (D.audio || s.audio);
    if (s.skill === "listening" && audioKey) {
      if (mode === "practice" && s.predict && y.pred == null && !PREVIEW) {
        h += '<div class="card"><b>' + T.predict + "</b><p>" + s.predict.q + '</p><div class="opts">' + s.predict.o.map(function (o, k) { return '<button class="opt" data-pred="' + k + '">' + o + "</button>"; }).join("") + "</div></div>";
        return { html: h, bind: function () { bindModes(); hb.bind(helpUsed); $$("[data-pred]").forEach(function (b) { b.onclick = function () { y.pred = +b.dataset.pred; save(); render(); }; }); } };
      }
      h += playerHtml(audioKey, lv, y, mode);
      if (mode === "practice" && checkReady && !PREVIEW) h += '<details class="card"><summary>' + T.transcript + "</summary>" + transcriptHtml(audioKey) + "</details>";
      if (PREVIEW) h += '<details class="card"><summary>' + T.transcript + " (Vorschau)</summary>" + transcriptHtml(audioKey) + "</details>";
    }
    var tp = textPanel(s, D); if (tp) h += tp;
    h += '<div class="card" id="items"></div><div class="row" id="actions"></div>';
    function helpUsed() { y.help++; save(); }
    function bindModes() { $$(".modetab").forEach(function (b) { b.onclick = function () { if (b.disabled) return; go({ name: "station", id: s.id, lv: lv, mode: b.dataset.mode }); }; }); }
    return { html: h, bind: function () {
      bindModes(); hb.bind(helpUsed);
      if (audioKey) bindPlayer(audioKey, lv, y, mode);
      $$(".eggword").forEach(function (w) { w.onclick = function () { var e = M.eggs[+w.dataset.egg]; egg("w" + w.dataset.egg, e.msg); }; });
      if (mode === "check") renderCheck(s, lv, D, y, D.check, function (res) { onCheckDone(s, lv, D, y, res); });
      else renderPractice(s, lv, D, y);
    } };
  }

  function renderPractice(s, lv, D, y) {
    var box = $("#items"), act = $("#actions"), nodes = [];
    D.items.forEach(function (it, i) {
      var d = renderItem(it, i, "p", s); box.appendChild(d); nodes.push(d);
      var z = y.items[i];
      if (z && (z.ok || z.sol)) { fillItem(d, it, z.last); d.classList.add(z.ok ? "ok" : "almost"); lockItem(d, it, z.last, grade(it, z.last || [])); $(".fbwrap", d).innerHTML = z.ok ? '<div class="fb ok">✓ ' + T.ok + "</div>" : '<div class="sol">' + T.sol + ": <b>" + esc(solutionText(it)) + "</b></div>"; }
    });
    act.innerHTML = '<button class="btn" id="chk">' + T.checkAns + "</button>" + (D.check && D.check.length ? ' <button class="btn ghost" id="tocheck" hidden>' + T.next + " →</button>" : "");
    function refreshNext() { var all = D.items.every(function (_, i) { var z = y.items[i]; return z && (z.ok || z.sol); }); var tc = $("#tocheck"); if (tc) tc.hidden = !all; if (all) { $("#chk").hidden = true; if (!D.check || !D.check.length) markDone(s, lv, y); } }
    refreshNext();
    if ($("#tocheck")) $("#tocheck").onclick = function () { go({ name: "station", id: s.id, lv: lv, mode: "check" }); };
    $("#chk").onclick = function () {
      var any = false; y.att++;
      D.items.forEach(function (it, i) {
        var d = nodes[i], z = y.items[i] || (y.items[i] = { a: 0, ok: false, sol: false });
        if (z.ok || z.sol) return;
        var ans = collect(it, d); if (isEmpty(ans)) return; any = true;
        z.a++; var res = grade(it, ans), ok = res.every(function (r) { return r.ok; }), almost = !ok && res.some(function (r) { return r.almost; });
        res.forEach(function (r) { tagHit(it.tag, r.ok); });
        var fbw = $(".fbwrap", d); d.classList.remove("ok", "bad", "almost");
        if (ok) { z.ok = true; z.last = ans; d.classList.add("ok"); lockItem(d, it, ans, res); fbw.innerHTML = '<div class="fb ok">✓ ' + T.ok + (it.fbOk ? " " + it.fbOk : "") + "</div>"; }
        else {
          d.classList.add(almost ? "almost" : "bad"); if (FX) { d.classList.add("shake"); setTimeout(function () { d.classList.remove("shake"); }, 400); }
          var reason = res.filter(function (r) { return r.almost; }).map(function (r) { return T.reasons[r.reason] || ""; })[0] || "";
          var msg = almost ? T.almost + " " + reason : T.wrong + " " + (z.a === 1 ? (it.hint || tagFb(it)) : [tagFb(it), it.hint].filter(Boolean).join(" "));
          // richtige Teile bleiben stehen, falsche werden markiert
          $$("[data-g]", d).forEach(function (x, k) { if (res[k]) x.style.borderColor = res[k].ok ? "var(--ok)" : res[k].almost ? "var(--almost)" : "var(--bad)"; });
          fbw.innerHTML = '<div class="fb ' + (almost ? "almost" : "bad") + '">' + msg + "</div>" + (z.a >= 2 ? '<button class="btn soft small" data-sol style="margin-top:6px">' + T.showSol + "</button>" : "");
          var sb = $("[data-sol]", fbw); if (sb) sb.onclick = function () { z.sol = true; z.last = ans; y.sol++; save(); d.classList.remove("bad"); d.classList.add("almost"); lockItem(d, it, ans, res); fbw.innerHTML = '<div class="sol">' + T.sol + ": <b>" + esc(solutionText(it)) + "</b></div>" + (tagFb(it) ? '<div class="fb almost">' + tagFb(it) + "</div>" : ""); refreshNext(); };
        }
      });
      if (!any) { y.att--; toast(T.emptyCheck); return; }
      save(); refreshNext();
      if (D.items.every(function (_, i) { var z = y.items[i]; return z && (z.ok || z.sol); })) toast(D.check && D.check.length ? T.allDone : T.passed);
      $$("#items .item.bad, #items .item.almost").slice(0, 1).forEach(function (n) { n.scrollIntoView({ behavior: FX ? "smooth" : "auto", block: "center" }); });
    };
  }
  function markDone(s, lv, y) { if (!y.done) { y.done = true; stampAward(s, lv); save(); } }

  /* Check: neue Parallelaufgaben, ein Durchgang, ab ★★ ohne Hilfen, Ergebnis nach Konstrukt */
  function renderCheck(s, lv, D, y, items, done) {
    var box = $("#items"), act = $("#actions"), order = PREVIEW ? items.map(function (_, i) { return i; }) : shuffle(items.map(function (_, i) { return i; })), nodes = [];
    order.forEach(function (k, n) { var d = renderItem(items[k], n, "c", s); d.dataset.k = k; box.appendChild(d); nodes.push(d); });
    act.innerHTML = '<button class="btn" id="sub">' + T.submit + "</button>";
    $("#sub").onclick = function () {
      var answers = order.map(function (k, n) { return collect(items[k], nodes[n]); });
      var empties = answers.filter(isEmpty).length;
      if (empties === answers.length) { toast(T.emptyCheck); return; }
      if (empties && !confirm(T.reallySubmit)) return;
      var tot = 0, got = 0, wrongTags = {}, detail = [];
      order.forEach(function (k, n) {
        var it = items[k], res = grade(it, answers[n]), d = nodes[n];
        res.forEach(function (r) { tot++; if (r.ok) got++; else if (it.tag) wrongTags[it.tag] = (wrongTags[it.tag] || 0) + 1; tagHit(it.tag, r.ok); });
        var ok = res.every(function (r) { return r.ok; });
        d.classList.add(ok ? "ok" : "bad"); lockItem(d, it, answers[n], res);
        if (!ok) $(".fbwrap", d).innerHTML = '<div class="sol">' + T.sol + ": <b>" + esc(solutionText(it)) + "</b></div>";
        detail.push({ i: k, ok: ok, a: answers[n] });
      });
      var score = Math.round(got / tot * 100);
      $("#sub").remove();
      done({ score: score, wrongTags: wrongTags, detail: detail, empties: empties });
    };
  }
  function onCheckDone(s, lv, D, y, r) {
    var pass = r.score >= PASS;
    y.checks.push({ t: Date.now(), score: r.score, pass: pass, tags: r.wrongTags, empty: r.empties });
    var act = $("#actions"), h = '<div class="card result pop" style="width:100%"><div class="small muted">' + T.score + '</div><div class="score">' + r.score + ' %</div><div class="muted">' + T.needed + " " + PASS + " %</div>";
    if (pass) {
      var first = !y.pass; y.pass = true; if (first) stampAward(s, lv);
      h += '<div style="margin:16px 0"><span id="stampSlot">' + stampHtml(lv, FX ? "slam" : "") + "</span></div><h3>" + T.passed + "</h3>" + (levelsOf(s).indexOf(lv + 1) >= 0 ? '<button class="btn" id="nextlv">' + stars(lv + 1) + " →</button> " : "") + '<button class="btn ghost" id="tohome">' + T.home + "</button>";
      if (s.skill === "listening" && !y.strat) h += '<div style="margin-top:16px;text-align:left"><b>' + T.strategyQ + '</b><div class="opts" style="margin-top:6px">' + T.strategies.map(function (o, k) { return '<button class="opt" data-strat="' + k + '">' + o + "</button>"; }).join("") + "</div></div>";
    } else {
      // Nicht bestanden: Wiederholungsliste nach Konstrukt, betroffene Übungen werden wieder geöffnet
      var tags = Object.keys(r.wrongTags);
      h += "<h3>" + T.failed + "</h3>" + (tags.length ? '<div style="text-align:left"><b>' + T.revise + '</b><ul class="revise">' + tags.map(function (t) { var tg = (M.tags || {})[t] || {}; return "<li><b>" + esc(tg.label || t) + "</b>" + (tg.fb ? " – " + tg.fb : "") + "</li>"; }).join("") + "</ul></div>" : "") +
        '<button class="btn" id="bkp">' + T.backPractice + "</button>";
      D.items.forEach(function (it, i) { if (!it.tag || r.wrongTags[it.tag]) delete y.items[i]; });
    }
    h += "</div>"; act.innerHTML = h; save();
    if (pass) confetti();
    var nb = $("#nextlv"); if (nb) nb.onclick = function () { go({ name: "station", id: s.id, lv: lv + 1, mode: "practice" }); };
    var th = $("#tohome"); if (th) th.onclick = function () { go({ name: "home" }); };
    var bp = $("#bkp"); if (bp) bp.onclick = function () { go({ name: "station", id: s.id, lv: lv, mode: "practice" }); };
    $$("[data-strat]").forEach(function (b) { b.onclick = function () { y.strat = +b.dataset.strat; save(); $$("[data-strat]").forEach(function (x) { x.classList.toggle("sel", x === b); }); toast("👍"); }; });
    act.scrollIntoView({ behavior: FX ? "smooth" : "auto", block: "start" });
  }
  function stampAward(s, lv) {
    var x = stS(s.id); if (lv > x.best) { x.best = lv; } if (!x.stampT) x.stampT = Date.now(); save();
  }

  /* --- Schreiben --- */
  function writingView(s, lv, D, y) {
    var hb = helpBar(D, lv, "practice");
    var ind = D.indicators || s.indicators || [];
    var h = '<div class="card"><div class="instr">' + D.instr + "</div>" + (D.prompt ? "<div style='margin-top:8px'>" + D.prompt + "</div>" : "") + hb.html +
      (D.plan ? '<details style="margin-top:8px"><summary>' + T.plan + "</summary>" + D.plan + "</details>" : "") + "</div>";
    var tp = textPanel(s, D); if (tp) h += tp;
    h += '<div class="card"><label class="f" for="wt">' + T.yourText + '</label><textarea id="wt" placeholder="' + T.writeHere + '" spellcheck="' + (lv === 3 ? "false" : "true") + '" lang="' + L + '">' + esc(y.text) + '</textarea><div class="wc"><span id="wcn">0</span> ' + T.words + (D.minWords ? " · " + T.minWords + " " + D.minWords : "") + " · " + T.textSaved + "</div>" +
      (D.checklist ? '<div class="checklist" style="margin-top:10px"><b>' + T.checklist + "</b>" + D.checklist.map(function (c, k) { return '<label><input type="checkbox" data-ck="' + k + '"' + (y.ticks[k] ? " checked" : "") + "><span>" + c + "</span></label>"; }).join("") + "</div>" : "") +
      '<div class="row" style="margin-top:12px"><button class="btn" id="handin">' + T.handIn + "</button>" + (y.done ? '<span class="chip">✓ ' + T.handedIn + "</span>" : "") + "</div></div><div id='after'></div>";
    return { html: h, bind: function () {
      hb.bind(function () { y.help++; save(); });
      var ta = $("#wt"), wcn = $("#wcn");
      function upd() { y.text = ta.value; y.words = A.wordCount(ta.value); wcn.textContent = y.words; save(); }
      ta.addEventListener("input", upd); upd();
      $$("[data-ck]").forEach(function (c) { c.onchange = function () { y.ticks[c.dataset.ck] = c.checked; save(); }; });
      function showAfter() {
        var res = A.indicators(y.text, ind).filter(function (r) { return r.n > 0; });
        $("#after").innerHTML = '<div class="card pop">' + (y.done ? '<div class="center">' + stampHtml(lv, FX && !showAfter.shown ? "slam" : "") + "</div>" : "") +
          (res.length ? "<p><b>" + (L === "de" ? "Diese Mittel hast du verwendet:" : "You used:") + "</b> " + res.map(function (r) { return esc(r.label) + " ×" + r.n; }).join(" · ") + "</p>" : "") +
          (D.model ? "<details" + (lv === 1 ? " open" : "") + "><summary><b>" + T.model + "</b></summary>" + D.model + "</details>" : "") + "</div>";
        showAfter.shown = true;
      }
      if (y.done) showAfter();
      $("#handin").onclick = function () {
        var allTicks = !D.checklist || D.checklist.every(function (_, k) { return y.ticks[k]; });
        if ((D.minWords && y.words < D.minWords) || !allTicks) { toast(tpl(T.notEnough, { n: D.minWords || 0 }), 3500); return; }
        y.versions++; var first = !y.done; y.done = true; if (first) { stampAward(s, lv); confetti(); } save(); showAfter(); render();
      };
    } };
  }

  /* --- Sprechen: Sprechauftrag mit Vorbereitungs- und Sprechzeit, Wiederholungsrunden (4/3/2-Prinzip), Beispiel, Selbstcheck --- */
  function speakingView(s, lv, D, y) {
    var hb = helpBar(D, lv, "practice");
    var rounds = D.rounds || [D.talk || 60];
    var h = '<div class="card"><div class="instr">' + D.instr + "</div>" + (D.prompt ? "<div style='margin-top:8px'>" + D.prompt + "</div>" : "") + hb.html + "</div>";
    var tp = textPanel(s, D); if (tp) h += tp;
    h += '<div class="grid2"><div class="card center"><div class="small muted">' + T.prep + '</div><div class="timer" id="tprep">' + fmt(D.prep || 60) + '</div><button class="btn soft small" id="bprep">' + T.startTimer + '</button><label class="f" for="nts" style="text-align:left">' + T.notes + '</label><textarea id="nts" style="min-height:90px">' + esc(y.text) + "</textarea></div>" +
      '<div class="card center"><div class="small muted">' + T.talk + " · " + T.round + ' <span id="rn">' + Math.min(y.rounds + 1, rounds.length) + "</span>/" + rounds.length + '</div><div class="timer" id="ttalk">' + fmt(rounds[Math.min(y.rounds, rounds.length - 1)]) + '</div><button class="btn" id="btalk">' + T.startTimer + '</button><div class="small muted" id="again" style="margin-top:8px">' + (y.rounds > 0 && y.rounds < rounds.length ? T.again : "") + "</div></div></div>";
    if (D.model) h += '<div class="card" id="modelcard" ' + (y.rounds > 0 || PREVIEW ? "" : "hidden") + "><b>" + T.modelAns + '</b><div style="margin-top:8px">' + ((M.audio || {})[D.model] ? playerHtml(D.model, 1, y, "model") : "<p>" + D.model + "</p>") + "</div></div>";
    h += '<div class="card"><div class="checklist"><b>' + T.selfCheck + "</b>" + (D.checklist || []).map(function (c, k) { return '<label><input type="checkbox" data-ck="' + k + '"' + (y.ticks[k] ? " checked" : "") + "><span>" + c + "</span></label>"; }).join("") +
      (D.partner !== false ? '<label><input type="checkbox" id="prt"' + (y.partner ? " checked" : "") + "><span>" + T.partner + "</span></label>" : "") + '</div><div class="row" style="margin-top:10px"><button class="btn" id="sdone">' + T.speakDone + "</button>" + (y.done ? stampBadge(lv) : "") + "</div></div>";
    return { html: h, bind: function () {
      hb.bind(function () { y.help++; save(); });
      $("#nts").oninput = function () { y.text = this.value; save(); };
      function countdown(sec, out, btn, end) { var left = sec; out.textContent = fmt(left); btn.textContent = T.stop; var iv = setInterval(function () { left--; out.textContent = fmt(Math.max(0, left)); if (left <= 0) { clearInterval(iv); btn.textContent = T.startTimer; end && end(); } }, 1000); timers.push(iv); btn.onclick = function () { clearInterval(iv); btn.textContent = T.startTimer; bindBtns(); end && end(true); }; }
      function bindBtns() {
        $("#bprep").onclick = function () { countdown(D.prep || 60, $("#tprep"), $("#bprep"), function () { if (FX) toast("⏱"); }); };
        $("#btalk").onclick = function () { var r = Math.min(y.rounds, rounds.length - 1); countdown(rounds[r], $("#ttalk"), $("#btalk"), function () { y.rounds = Math.min(rounds.length, y.rounds + 1); save(); $("#rn").textContent = Math.min(y.rounds + 1, rounds.length); $("#ttalk").textContent = fmt(rounds[Math.min(y.rounds, rounds.length - 1)]); $("#again").textContent = y.rounds < rounds.length ? T.again : "✓"; var mc = $("#modelcard"); if (mc) { mc.hidden = false; } bindBtns(); }); };
      }
      bindBtns();
      if (D.model && (M.audio || {})[D.model]) bindPlayer(D.model, 1, y, "model");
      $$("[data-ck]").forEach(function (c) { c.onchange = function () { y.ticks[c.dataset.ck] = c.checked; save(); }; });
      var p = $("#prt"); if (p) p.onchange = function () { y.partner = p.checked; save(); };
      $("#sdone").onclick = function () {
        var allTicks = (D.checklist || []).every(function (_, k) { return y.ticks[k]; });
        if (y.rounds < 1 || !allTicks) { toast(L === "de" ? "Sprich mindestens eine Runde und hake die Checkliste ab." : "Speak at least one round and tick the checklist.", 3500); return; }
        var first = !y.done; y.done = true; if (first) { stampAward(s, lv); confetti(); } save(); render();
      };
    } };
  }
  function fmt(sec) { sec = Math.max(0, sec | 0); return Math.floor(sec / 60) + ":" + pad(sec % 60); }

  /* ---------- Comeback-Check (verteiltes Üben + Abrufübung) ---------- */
  function poolOf(s, lv) { var D = lvData(s, lv); return D ? (D.items || []).concat(D.check || []).filter(function (it) { return it.t !== "write"; }) : []; }
  function viewComeback() {
    var s = station(V.id), x = stS(s.id), items = shuffle(poolOf(s, x.best)).slice(0, 8);
    V.items = V.items || items;
    var h = '<div class="crumb"><button id="bk">← ' + T.home + "</button></div><h2>↻ " + T.comeback + ": " + esc(s.title) + '</h2><p class="muted">' + T.comebackHint + "</p>";
    var audioKey = lvData(s, x.best).audio || s.audio; if (s.skill === "listening" && audioKey) h += playerHtml(audioKey, x.best, lvS(s.id, x.best), "cb" + x.cb.length);
    var tp = textPanel(s, lvData(s, x.best)); if (tp) h += tp;
    h += '<div class="card" id="items"></div><div class="row" id="actions"></div>';
    return { html: h, bind: function () {
      $("#bk").onclick = function () { go({ name: "home" }); };
      if (s.skill === "listening" && audioKey) bindPlayer(audioKey, x.best, lvS(s.id, x.best), "cb" + x.cb.length);
      renderCheck(s, x.best, lvData(s, x.best), null, V.items, function (r) {
        var pass = r.score >= PASS; x.cb.push({ t: Date.now(), score: r.score, pass: pass }); save();
        $("#actions").innerHTML = '<div class="card result pop" style="width:100%"><div class="score">' + r.score + " %</div>" + (pass ? "<h3>∞ " + T.retained + "!</h3>" : "<h3>" + T.failed + "</h3>") + '<button class="btn" id="tohome">' + T.home + "</button></div>";
        if (pass) confetti(); $("#tohome").onclick = function () { go({ name: "home" }); };
      });
    } };
  }

  /* ---------- Spielebene „voll“: Endgegner und Arcade ---------- */
  function viewBoss() {
    if (!V.items) { var pool = []; M.stations.filter(function (s) { return isItemStation(s) && (S.st[s.id] || {}).best; }).forEach(function (s) { var D = lvData(s, S.st[s.id].best); if (D.check) pool = pool.concat(shuffle(D.check).slice(0, 2).filter(function (it) { return s.skill !== "listening"; })); }); V.items = shuffle(pool).slice(0, 12); }
    var h = '<div class="crumb"><button id="bk">← ' + T.home + "</button></div><h2>⚔️ " + esc(SKIN.words.boss) + '</h2><div class="card" id="items"></div><div class="row" id="actions"></div>';
    return { html: h, bind: function () {
      $("#bk").onclick = function () { go({ name: "home" }); };
      if (!V.items.length) { $("#items").textContent = "—"; return; }
      renderCheck(null, 3, {}, null, V.items, function (r) { var pass = r.score >= PASS; S.boss = { t: Date.now(), score: Math.max(r.score, (S.boss || {}).score || 0), pass: pass || (S.boss || {}).pass }; save();
        $("#actions").innerHTML = '<div class="card result pop" style="width:100%"><div class="score">' + r.score + " %</div>" + (pass ? stampHtml(3, FX ? "slam" : "") : "<h3>" + T.failed + "</h3>") + '<p><button class="btn" id="tohome">' + T.home + "</button></p></div>"; if (pass) confetti(); $("#tohome").onclick = function () { go({ name: "home" }); }; });
    } };
  }
  function viewArcade() {
    // Flüssigkeitstraining (Nation, „fluency development“): bekanntes, leichtes Material unter Zeitdruck
    var pool = []; M.stations.forEach(function (s) { if (s.skill === "vocab" || s.skill === "grammar" || s.skill === "language") { var D = lvData(s, 1); if (D) pool = pool.concat((D.items || []).concat(D.check || []).filter(function (it) { return (it.t === "gap" || it.t === "select") && units(it) === 1 || it.t === "short" || it.t === "mc" || it.t === "tf"; })); } });
    var h = '<div class="crumb"><button id="bk">← ' + T.home + "</button></div><h2>🕹️ " + esc(SKIN.words.arcade) + '</h2><p class="muted">' + T.arcadeHint + '</p><div class="row"><span class="chip">' + T.time + ': <b id="at">60</b>s</span><span class="chip">★ <b id="as">0</b></span><span class="chip">' + T.best + ": " + (S.arcade || 0) + '</span></div><div class="card" id="aq"><button class="btn" id="ago">' + T.startTimer + "</button></div>";
    return { html: h, bind: function () {
      $("#bk").onclick = function () { go({ name: "home" }); };
      if (!pool.length) { $("#aq").textContent = "—"; return; }
      $("#ago").onclick = function () {
        var left = 60, sc = 0, q = shuffle(pool), k = 0;
        var iv = setInterval(function () { left--; $("#at").textContent = left; if (left <= 0) { clearInterval(iv); end(); } }, 1000); timers.push(iv);
        function next() { var it = q[k++ % q.length], box = $("#aq"); box.innerHTML = ""; var d = renderItem(it, k - 1, "a"); box.appendChild(d);
          var inp = $("input[type=text]", d); if (inp) { inp.focus(); inp.onkeydown = function (e) { if (e.key === "Enter") judge(); }; }
          $$("input[type=radio], select", d).forEach(function (r) { r.onchange = judge; });
          function judge() { var ok = grade(it, collect(it, d)).every(function (r) { return r.ok; }); if (ok) { sc++; $("#as").textContent = sc; } else toast(solutionText(it), 1200); next(); } }
        function end() { if (sc > (S.arcade || 0)) { S.arcade = sc; save(); confetti(); } $("#aq").innerHTML = '<div class="result"><div class="score">' + sc + '</div><button class="btn" id="ago2">↺</button></div>'; $("#ago2").onclick = function () { go({ name: "arcade" }); }; }
        next();
      };
    } };
  }

  /* ---------- Lernnachweis ---------- */
  function viewFinish() {
    var h = '<div class="crumb"><button id="bk">← ' + T.home + "</button></div><h2>📄 " + T.finish + '</h2><p class="muted">' + T.finishHint + "</p>";
    h += '<div class="card"><div class="grid2"><div><label class="f" for="nm">' + T.yourName + '</label><input type="text" id="nm" value="' + esc(S.name) + '"></div><div><label class="f" for="cl">' + T.yourClass + '</label><input type="text" id="cl" value="' + esc(S.cls) + '"></div></div><p class="small">🔑 ' + T.code + ": <b>" + (S.name ? encode() : "—") + "</b></p></div>";
    if (M.cando && M.cando.length) h += '<div class="card"><b>' + T.cando + '</b><table class="t" style="margin-top:6px">' + M.cando.map(function (c, k) { return "<tr><td>" + esc(c.text) + '</td><td><div class="likert">' + [0, 1, 2].map(function (v) { return '<button data-cd="' + k + '" data-v="' + v + '" class="' + (S.cando[k] === v ? "on" : "") + '" title="' + T.canScale[v] + '">' + ["🌱", "🌿", "🌳"][v] + "</button>"; }).join("") + "</div></td></tr>"; }).join("") + '</table><p class="small muted">🌱 ' + T.canScale[0] + " · 🌿 " + T.canScale[1] + " · 🌳 " + T.canScale[2] + "</p></div>";
    h += '<div class="card"><label class="f" for="rg">' + T.refl + '</label><textarea id="rg" style="min-height:70px">' + esc(S.refl.good) + '</textarea><label class="f" for="rn2">' + T.reflNext + '</label><textarea id="rn2" style="min-height:70px">' + esc(S.refl.next) + "</textarea></div>";
    var canShare = !!(navigator.canShare && window.File);
    h += '<div class="row">' + (canShare ? '<button class="btn" id="shr">' + T.share + "</button>" : "") + '<button class="btn ' + (canShare ? "ghost" : "") + '" id="dl">' + T.download + "</button></div>";
    return { html: h, bind: function () {
      $("#bk").onclick = function () { go({ name: "home" }); };
      $("#nm").oninput = function () { S.name = this.value.trim(); save(); }; $("#cl").oninput = function () { S.cls = this.value.trim(); save(); };
      $$("[data-cd]").forEach(function (b) { b.onclick = function () { S.cando[b.dataset.cd] = +b.dataset.v; save(); $$('[data-cd="' + b.dataset.cd + '"]').forEach(function (x) { x.classList.toggle("on", x === b); }); }; });
      $("#rg").oninput = function () { S.refl.good = this.value; save(); }; $("#rn2").oninput = function () { S.refl.next = this.value; save(); };
      function make() { if (!S.name) { toast(T.nameMissing); return null; } return buildPdf(); }
      $("#dl").onclick = function () { var b = make(); if (b) download(b, fileName()); };
      var sh = $("#shr"); if (sh) sh.onclick = function () { var b = make(); if (!b) return; var f = new File([b], fileName(), { type: "application/pdf" }); if (navigator.canShare({ files: [f] })) navigator.share({ files: [f], title: fileName() }).catch(function (e) { if (e && e.name !== "AbortError") download(b, fileName()); }); else download(b, fileName()); };
    } };
  }
  function safeName(s) { return String(s || "").trim().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/Ä/g, "Ae").replace(/Ö/g, "Oe").replace(/Ü/g, "Ue").replace(/ß/g, "ss").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^A-Za-z0-9-]+/g, "_").replace(/^_+|_+$/g, "") || "ohne_Name"; }
  function fileName() { var d = new Date(); return M.id + "_" + safeName(S.name) + "_" + today() + "_" + pad(d.getHours()) + pad(d.getMinutes()) + ".pdf"; }
  function download(blob, fn) { var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = fn; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500); }

  /* Datenpaket für die Lehrkraft-Auswertung (im PDF unter „Keywords“ eingebettet) */
  function payload() {
    var st = M.stations.map(function (s) {
      var x = S.st[s.id] || { best: 0, lv: {}, cb: [] }, lv = {};
      levelsOf(s).forEach(function (l) { var y = x.lv[l]; if (!y) return; var D = lvData(s, l);
        lv[l] = { n: (D.items || []).length, solved: Object.keys(y.items).filter(function (i) { return y.items[i].ok; }).length, solShown: y.sol, att: y.att, help: y.help,
          checks: y.checks.map(function (c) { return c.score; }), pass: y.pass, done: y.done, words: y.words, versions: y.versions, rounds: y.rounds, partner: y.partner,
          ticks: Object.keys(y.ticks).filter(function (k) { return y.ticks[k]; }).length, nTicks: (D.checklist || []).length, strat: y.strat, pred: y.pred, plays: y.plays }; });
      return { id: s.id, title: s.title, skill: s.skill, best: x.best, cb: (x.cb || []).map(function (c) { return { d: new Date(c.t).toISOString().slice(0, 10), s: c.score, p: c.pass }; }), lv: lv };
    });
    var writing = [], speaking = [];
    M.stations.forEach(function (s) { var x = S.st[s.id]; if (!x) return; levelsOf(s).forEach(function (l) { var y = x.lv[l]; if (!y) return; var D = lvData(s, l);
      if (s.skill === "writing" && y.text) writing.push({ id: s.id, title: s.title, lv: l, text: y.text, words: y.words, done: y.done, ind: A.indicators(y.text, D.indicators || s.indicators || []).filter(function (r) { return r.n; }), ticks: (D.checklist || []).filter(function (_, k) { return y.ticks[k]; }) });
      if (s.skill === "speaking" && (y.rounds || y.done)) speaking.push({ id: s.id, title: s.title, lv: l, rounds: y.rounds, nRounds: (D.rounds || [1]).length, done: y.done, partner: y.partner, ticks: (D.checklist || []).filter(function (_, k) { return y.ticks[k]; }), open: (D.checklist || []).filter(function (_, k) { return !y.ticks[k]; }), notes: y.text }); }); });
    return { v: 1, engine: ENGINE, mod: M.id, title: M.title, subject: M.subject, grade: M.grade, unit: M.unit, lang: L, pass: PASS, game: GAME,
      name: S.name, cls: S.cls, date: new Date().toISOString(), start: new Date(S.t0).toISOString(), act: Math.round(S.act / 60000), code: encode(),
      st: st, tags: Object.keys(S.tags).map(function (t) { return { t: t, label: ((M.tags || {})[t] || {}).label || t, n: S.tags[t].n, w: S.tags[t].w }; }),
      writing: writing, speaking: speaking, cando: (M.cando || []).map(function (c, k) { return { text: c.text, self: S.cando[k] == null ? null : S.cando[k], ev: (c.stations || []).map(function (id) { return (S.st[id] || {}).best || 0; }) }; }),
      refl: S.refl, eggs: Object.keys(S.eggs).length, boss: S.boss, arcade: S.arcade };
  }
  function b64(str) { return btoa(unescape(encodeURIComponent(str))); }
  function pdfSafe(s) { return String(s == null ? "" : s).replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/★/g, "*").replace(/[✓✔]/g, "OK").replace(/∞/g, "(behalten)").replace(/→/g, "->").replace(/[^\x09\x0A\x0D\x20-\x7E\xA0-\xFF–—‘’“”„…•€]/g, ""); }
  function buildPdf() {
    var P = payload(), jsPDF = window.jspdf.jsPDF, doc = new jsPDF({ unit: "mm", format: "a4" }), W = 210, mL = 15, mR = 15, y = 16, maxW = W - mL - mR;
    var acc = hexRgb(SKIN.key === "studio" || SKIN.key === "space" || SKIN.key === "retro" ? "#23395b" : SKIN.colors.accent);
    function need(h) { if (y + h > 282) { doc.addPage(); y = 16; } }
    function txt(s, o) { o = o || {}; doc.setFont("helvetica", o.b ? "bold" : o.i ? "italic" : "normal"); doc.setFontSize(o.size || 10); doc.setTextColor.apply(doc, o.c || [30, 30, 30]); var lines = doc.splitTextToSize(pdfSafe(s), o.w || maxW); var lh = (o.size || 10) * 0.42; need(lines.length * lh + 1); doc.text(lines, o.x || mL, y); y += lines.length * lh + (o.gap != null ? o.gap : 1.5); }
    function h2(s) { y += 3; need(12); doc.setFillColor(acc[0], acc[1], acc[2]); doc.rect(mL, y - 4.5, 2, 6, "F"); txt(s, { b: true, size: 12.5, x: mL + 4, gap: 2.5 }); }
    function table(cols, rows, widths) {
      var x0 = mL; doc.setFontSize(8.6);
      function row(cells, head) { var hgt = 0, split = cells.map(function (c, k) { var l = doc.splitTextToSize(pdfSafe(c), widths[k] - 2); hgt = Math.max(hgt, l.length * 3.6 + 2.2); return l; }); need(hgt); if (head) { doc.setFillColor(238, 238, 234); doc.rect(x0, y - 3.6, maxW, hgt, "F"); }
        var x = x0; split.forEach(function (l, k) { doc.setFont("helvetica", head ? "bold" : "normal"); doc.setTextColor(30, 30, 30); doc.text(l, x + 1, y); x += widths[k]; }); y += hgt; doc.setDrawColor(220, 220, 215); doc.line(x0, y - 3.4, x0 + maxW, y - 3.4); }
      row(cols, true); rows.forEach(function (r) { row(r); }); y += 2;
    }
    // Kopf
    doc.setFillColor(acc[0], acc[1], acc[2]); doc.rect(0, 0, W, 9, "F");
    y = 18; txt("Lernnachweis · " + M.title, { b: true, size: 16, gap: 1 });
    txt([M.subject, M.grade && "Jg. " + M.grade, M.unit].filter(Boolean).join(" · "), { size: 10, c: [90, 90, 90], gap: 4 });
    table(["Name", "Klasse", "Erstellt", "Aktive Lernzeit", "Code"], [[S.name, S.cls || "–", new Date().toLocaleString("de-DE"), P.act + " min (seit " + new Date(S.t0).toLocaleDateString("de-DE") + ")", P.code]], [48, 18, 38, 40, 36]);
    // Übersicht
    h2("Stationen");
    var rows = P.st.map(function (s) {
      var lvTxt = Object.keys(s.lv).map(function (l) { var z = s.lv[l]; if (s.skill === "writing") return "*".repeat(+l) + ": " + (z.done ? "abgegeben" : "Entwurf") + ", " + z.words + " W."; if (s.skill === "speaking") return "*".repeat(+l) + ": " + z.rounds + " Runden" + (z.done ? ", fertig" : "") + (z.partner ? ", mit Partner" : ""); return "*".repeat(+l) + ": Üben " + z.solved + "/" + z.n + (z.solShown ? " (" + z.solShown + " Lsg.)" : "") + ", Check " + (z.checks.length ? z.checks.join("/") + " %" : "–") + (z.help ? ", Hilfe " + z.help + "x" : ""); }).join("\n");
      return [s.title, I.de.skills[s.skill] || s.skill, s.best ? "*".repeat(s.best) : "–", lvTxt || "nicht begonnen", s.cb.length ? s.cb.map(function (c) { return c.s + " %" + (c.p ? " OK" : ""); }).join(", ") : "–"];
    });
    table(["Station", "Bereich", "Stufe", "Verlauf", "Comeback"], rows, [42, 24, 13, 79, 22]);
    txt("Stufe = höchstes Niveau mit bestandenem Check (" + PASS + " %) bzw. abgegebenem Schreib-/Sprechauftrag. Lsg. = Lösung nach zwei Versuchen angesehen. Comeback = erneuter Check nach mind. " + COMEBACK_DAYS + " Tagen.", { size: 7.8, i: true, c: [100, 100, 100] });
    // Diagnose nach Konstrukt
    var weak = P.tags.filter(function (t) { return t.n >= 3 && t.w / t.n >= 0.34; }).sort(function (a, b) { return b.w / b.n - a.w / a.n; });
    var strong = P.tags.filter(function (t) { return t.n >= 3 && t.w / t.n < 0.15; });
    h2("Diagnose nach Teilkompetenz");
    if (!P.tags.length) txt("Noch keine Daten.", { i: true });
    else table(["Teilkompetenz", "Versuche", "Fehlerquote", "Einschätzung"], P.tags.sort(function (a, b) { return b.w / b.n - a.w / a.n; }).map(function (t) { var q = Math.round(t.w / t.n * 100); return [t.label, String(t.n), q + " %", t.n < 3 ? "zu wenig Daten" : q >= 34 ? "Förderbedarf" : q < 15 ? "sicher" : "im Aufbau"]; }), [86, 22, 26, 46]);
    if (weak.length) txt("Förderbedarf: " + weak.map(function (t) { return t.label; }).join(", "), { b: true, size: 9.5 });
    if (strong.length) txt("Sicher: " + strong.map(function (t) { return t.label; }).join(", "), { size: 9.5 });
    // Schreiben
    if (P.writing.length) { h2("Schreibprodukte"); P.writing.forEach(function (w) { txt(w.title + " · " + "*".repeat(w.lv) + " · " + w.words + " Wörter" + (w.done ? "" : " (nicht abgegeben)"), { b: true, size: 10 }); if (w.ind.length) txt("Verwendete Strukturen (automatisch erkannt): " + w.ind.map(function (r) { return r.label + " x" + r.n; }).join(", "), { size: 8.5, i: true, c: [80, 80, 80] }); if (w.ticks.length) txt("Selbstcheck abgehakt: " + w.ticks.join(" | "), { size: 8.5, c: [80, 80, 80] }); doc.setDrawColor(200, 200, 195); txt(w.text, { size: 10, gap: 4 }); }); }
    // Sprechen
    if (P.speaking.length) { h2("Sprechaufträge (Selbstauskunft)"); P.speaking.forEach(function (sp) { txt(sp.title + " · " + "*".repeat(sp.lv) + " · " + sp.rounds + "/" + sp.nRounds + " Runden" + (sp.partner ? " · mit Partner" : "") + (sp.done ? " · fertig" : ""), { b: true }); if (sp.ticks.length) txt("Abgehakt: " + sp.ticks.join(" | "), { size: 9 }); if (sp.open.length) txt("Offen: " + sp.open.join(" | "), { size: 9, c: [150, 60, 40] }); if (sp.notes) txt("Notizen: " + sp.notes, { size: 9, i: true }); }); txt("Hinweis: Sprechen wird nicht aufgezeichnet. Die Angaben sind Selbstauskünfte.", { size: 7.8, i: true, c: [100, 100, 100] }); }
    // Selbsteinschätzung
    if (P.cando.length) { h2("Selbsteinschätzung und Nachweis"); table(["Kann-Beschreibung", "Selbst", "Nachweis (Stufen)"], P.cando.map(function (c) { return [c.text, c.self == null ? "–" : ["noch nicht", "teilweise", "ja"][c.self], c.ev.length ? c.ev.map(function (b) { return b ? "*".repeat(b) : "0"; }).join(" ") : "–"]; }), [110, 25, 45]); txt("Abweichungen zwischen Selbsteinschätzung und Nachweis sind ein Gesprächsanlass (Kalibrierung).", { size: 7.8, i: true, c: [100, 100, 100] }); }
    if (S.refl.good || S.refl.next) { h2("Reflexion"); if (S.refl.good) txt("Lief gut: " + S.refl.good); if (S.refl.next) txt("Nächstes Ziel: " + S.refl.next); }
    var ext = []; if (P.boss) ext.push("Endgegner: " + P.boss.score + " %"); if (P.arcade) ext.push("Arcade-Bestwert: " + P.arcade); if (P.eggs) ext.push("Easter Eggs: " + P.eggs);
    if (ext.length) txt("Spielebene: " + ext.join(" · "), { size: 8.5, c: [100, 100, 100] });
    // Fußzeile
    var n = doc.getNumberOfPages(); for (var p = 1; p <= n; p++) { doc.setPage(p); doc.setFontSize(7.5); doc.setTextColor(130, 130, 130); doc.text(pdfSafe(M.id + " · " + ENGINE + " · Seite " + p + "/" + n + " · Daten maschinenlesbar eingebettet (Lehrkraft-Auswertung)"), mL, 291); }
    doc.setProperties({ title: "Lernnachweis " + M.title + " – " + S.name, subject: "Lernnachweis", author: pdfSafe(S.name), creator: ENGINE, keywords: "LMDATA1:" + b64(JSON.stringify(P)) + ":END" });
    return doc.output("blob");
  }
  function hexRgb(h) { h = h.replace("#", ""); if (h.length === 3) h = h.split("").map(function (c) { return c + c; }).join(""); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }

  /* ---------- Lehrkraft-Info ---------- */
  function viewTeacher() {
    var t = M.teacher || {}, evalUrl = t.evalUrl || "https://fabianfranzteacher.github.io/lernmodule-engine/lehrkraft/";
    var h = '<div class="crumb"><button id="bk">← ' + T.home + "</button></div><h2>Für die Lehrkraft</h2>";
    h += '<div class="card"><p><b>Auswertung:</b> Die SuS laden ihren Lernnachweis (PDF) hoch. Die Auswertungsseite liest beliebig viele PDFs ein und erstellt Klassenübersicht, Diagnose nach Teilkompetenz und CSV. Alles bleibt lokal im Browser.</p><div class="row"><a class="btn" href="' + esc(evalUrl) + '" target="_blank" rel="noopener">Auswertung öffnen ↗</a><a class="btn ghost" href="?preview">Vorschau (alles offen)</a></div><p class="small muted">Spielebene testen: <a href="?preview&game=off">aus</a> · <a href="?preview&game=standard">standard</a> · <a href="?preview&game=full">voll</a></p></div>';
    if (t.notes) h += '<div class="card">' + t.notes + "</div>";
    h += '<div class="card"><table class="t"><tr><th>Station</th><th>Bereich</th><th>Niveaus</th><th>Üben / Check</th><th>Quelle</th></tr>' + M.stations.map(function (s) { return "<tr><td>" + esc(s.title) + "</td><td>" + esc(T.skills[s.skill]) + "</td><td>" + levelsOf(s).map(stars).join(" ") + "</td><td>" + levelsOf(s).map(function (l) { var D = lvData(s, l); return (D.items ? D.items.length : "–") + "/" + (D.check ? D.check.length : "–"); }).join(" · ") + "</td><td>" + esc(s.source || "") + "</td></tr>"; }).join("") + "</table></div>";
    h += '<p class="small muted center">' + ENGINE + " · Modul " + esc(M.id) + " v" + (M.version || 1) + " · Bestehensgrenze " + PASS + " % · Spielebene " + GAME + "</p>";
    return { html: h, bind: function () { $("#bk").onclick = function () { go({ name: "home" }); }; } };
  }

  /* ---------- Start ---------- */
  function boot() {
    document.title = M.title;
    document.documentElement.lang = L;
    var app = document.createElement("div"); app.id = "app"; document.body.appendChild(app);
    var t = document.createElement("div"); t.id = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t);
    var c = document.createElement("canvas"); c.id = "fx"; document.body.appendChild(c);
    if (S.skin) SKIN = LMSkins.resolve(S.skin, L);
    LMSkins.apply(SKIN); render();
  }
  window.LM = { state: function () { return S; }, payload: payload, buildPdf: buildPdf, encode: encode, decode: decode, go: go, version: ENGINE };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
