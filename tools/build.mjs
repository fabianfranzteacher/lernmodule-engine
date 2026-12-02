#!/usr/bin/env node
/* ===== Lernmodule-Engine · build.mjs =====
   Baut aus einem Modulordner eine einzige, offline lauffähige HTML-Datei.
     node tools/build.mjs <modulordner> [--out datei.html] [--dump-audio] [--no-validate]
   Modulordner:
     module.js        window.MODULE = {...}   (Pflicht, Schema: docs/schema.md)
     audio/<key>.mp3  KI-Audio je MODULE.audio-Schlüssel (erzeugt mit tools/tts.py)
   Ergebnis: <modulordner>/index.html (Standard) – für GitHub Pages und als Download/Artifact. */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const dir = args.find(a => !a.startsWith("--"));
if (!dir) { console.error("Aufruf: node tools/build.mjs <modulordner> [--out datei.html]"); process.exit(1); }
const opt = n => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : null; };
const flag = n => args.includes(n);

const modSrc = fs.readFileSync(path.join(dir, "module.js"), "utf8");
const ctx = { window: {} }; vm.createContext(ctx); vm.runInContext(modSrc, ctx);
const M = ctx.window.MODULE;
if (!M) { console.error("module.js setzt window.MODULE nicht."); process.exit(1); }

if (flag("--dump-audio")) { process.stdout.write(JSON.stringify({ lang: M.lang, voices: M.voices || {}, audio: M.audio || {} })); process.exit(0); }

/* ---------- Validierung ---------- */
const errors = [], warns = [];
const E = m => errors.push(m), Wn = m => warns.push(m);
function validate() {
  ["id", "title", "lang", "stations"].forEach(k => { if (!M[k]) E(`MODULE.${k} fehlt`); });
  if (!["en", "de"].includes(M.lang)) E(`MODULE.lang muss "en" oder "de" sein`);
  if (!["off", "standard", "full", undefined].includes(M.game)) E(`MODULE.game: off | standard | full`);
  const ids = new Set(), skills = new Set();
  const SK = ["reading", "listening", "writing", "speaking", "vocab", "grammar", "mediation", "language"];
  (M.stations || []).forEach(s => {
    const where = `Station ${s.id || "?"}`;
    if (!s.id) E(`${where}: id fehlt`); if (ids.has(s.id)) E(`${where}: id doppelt`); ids.add(s.id);
    if (!SK.includes(s.skill)) E(`${where}: skill "${s.skill}" unbekannt (${SK.join(", ")})`); skills.add(s.skill);
    if (s.skill === "mediation" && M.lang === "de") Wn(`${where}: Sprachmittlung in einem Deutsch-Modul – gewollt?`);
    const lvs = [1, 2, 3].filter(l => s.levels && s.levels[l]);
    if (!lvs.length) E(`${where}: keine levels`);
    if (s.skill === "listening" && !s.audio && !lvs.some(l => s.levels[l].audio)) E(`${where}: Hörstation ohne audio`);
    [s.audio].concat(lvs.map(l => s.levels[l].audio), lvs.map(l => s.levels[l].model)).filter(Boolean).forEach(k => { if ((s.skill === "listening" || (M.audio || {})[k]) && !(M.audio || {})[k]) E(`${where}: Audio "${k}" nicht in MODULE.audio`); });
    lvs.forEach(l => {
      const D = s.levels[l], w = `${where} ★${l}`;
      if (!D.instr) E(`${w}: instr fehlt`);
      if (M.lang === "en" && !D.help) Wn(`${w}: keine deutsche Hilfe (help)`);
      if (s.skill === "writing") { if (!D.checklist) Wn(`${w}: keine Checkliste`); if (!D.minWords) Wn(`${w}: minWords fehlt`); return; }
      if (s.skill === "speaking") { if (!D.checklist) E(`${w}: Sprechauftrag braucht checklist`); return; }
      if (!D.items || !D.items.length) E(`${w}: items fehlen`);
      if (!D.check || !D.check.length) Wn(`${w}: kein Check (Station gilt nach dem Üben als erledigt)`);
      else if (D.check.length < 4) Wn(`${w}: Check mit nur ${D.check.length} Aufgaben – Ergebnis wenig belastbar`);
      [["items", D.items || []], ["check", D.check || []]].forEach(([nm, list]) => list.forEach((it, i) => checkItem(it, `${w} ${nm}[${i}]`)));
    });
  });
  ["reading", "listening", "writing", "speaking"].forEach(k => { if (!skills.has(k) && !(M.allowMissingSkills || []).includes(k)) E(`Pflichtbereich "${k}" fehlt (alle vier Fertigkeiten sind Pflicht; Ausnahme nur über MODULE.allowMissingSkills)`); });
  Object.keys(M.tags || {}).forEach(t => { if (!M.tags[t].label) Wn(`Tag ${t}: label fehlt`); });
  (M.cando || []).forEach((c, i) => (c.stations || []).forEach(id => { if (!ids.has(id)) E(`cando[${i}]: Station ${id} unbekannt`); }));
}
function checkItem(it, w) {
  const T = ["mc", "multi", "tf", "gap", "select", "match", "order", "short", "fix"];
  if (!T.includes(it.t)) return E(`${w}: Typ "${it.t}" unbekannt`);
  if (it.tag && !(M.tags || {})[it.tag]) Wn(`${w}: Tag "${it.tag}" nicht in MODULE.tags`);
  if (!it.tag) Wn(`${w}: kein tag (keine Diagnose nach Teilkompetenz)`);
  if (it.t === "mc") { if (!Array.isArray(it.o) || it.o.length < 2) E(`${w}: mc braucht o[]`); else { if (it.o.length > 4) Wn(`${w}: mehr als 4 Optionen (Arbeitsgedächtnis)`); if (!(it.a >= 0 && it.a < it.o.length)) E(`${w}: a außerhalb von o`); } }
  if (it.t === "multi" && (!Array.isArray(it.a) || it.a.some(k => k >= it.o.length))) E(`${w}: multi a[] ungültig`);
  if (it.t === "tf" && ![true, false, "ng"].includes(it.a)) E(`${w}: tf a muss true/false/"ng" sein`);
  if (it.t === "gap") { const n = (String(it.q).match(/___/g) || []).length || 1; const a = Array.isArray(it.a) ? it.a : [it.a]; if (n > 1 && (!Array.isArray(a[0]) && a.length !== n)) E(`${w}: ${n} Lücken, aber ${a.length} Lösungen`); }
  if (it.t === "select" && !/\{[^}]*\*/.test(it.q)) E(`${w}: select ohne *richtige Option`);
  if (it.t === "match") { if (!Array.isArray(it.pairs) || it.pairs.length < 2) E(`${w}: match braucht pairs`); else if (it.pairs.length > 7) Wn(`${w}: mehr als 7 Paare`); const r = it.pairs.map(p => p[1]); if (new Set(r).size !== r.length) E(`${w}: match rechte Seite doppelt`); }
  if (["short", "fix", "order"].includes(it.t) && !it.a) E(`${w}: a fehlt`);
}
if (!flag("--no-validate")) validate();
warns.forEach(w => console.warn("⚠ " + w));
if (errors.length) { errors.forEach(e => console.error("✗ " + e)); console.error(`\n${errors.length} Fehler – kein Build.`); process.exit(2); }

/* ---------- Zusammenbauen ---------- */
const read = p => fs.readFileSync(path.join(ROOT, p), "utf8");
const audio = {};
const adir = path.join(dir, "audio");
Object.keys(M.audio || {}).forEach(k => {
  const f = path.join(adir, k + ".mp3");
  if (fs.existsSync(f)) audio[k] = "data:audio/mpeg;base64," + fs.readFileSync(f).toString("base64");
  else console.warn(`⚠ Audio ${k}.mp3 fehlt – Browserstimme als Notlösung (tools/tts.py ausführen)`);
});
let credits = {}; try { credits = JSON.parse(fs.readFileSync(path.join(adir, "credits.json"), "utf8")); } catch (e) {}
const creditList = [...new Set(Object.keys(audio).flatMap(k => credits[k] || []))];
const esc = s => s.replace(/<\/script/gi, "<\\/script");
const version = fs.readFileSync(path.join(ROOT, "VERSION"), "utf8").trim();
const html = `<!DOCTYPE html>
<html lang="${M.lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="generator" content="lernmodule-engine ${version}"><title>${M.title.replace(/</g, "&lt;")}</title>
<style>${read("engine/style.css")}</style></head>
<body><noscript>Bitte JavaScript aktivieren.</noscript>
<script>${esc(read("vendor/jspdf.umd.min.js"))}</script>
<script>${esc(read("engine/accepts.js"))}</script>
<script>${esc(read("engine/skins.js"))}</script>
<script>/* MODULE ${M.id} */\n${esc(modSrc)}</script>
<script>window.LMAUDIO=${JSON.stringify(audio)};window.LMCREDITS=${JSON.stringify(creditList)};</script>
<script>${esc(read("engine/engine.js"))}</script>
</body></html>
`;
const out = opt("--out") || path.join(dir, "index.html");
fs.writeFileSync(out, html);
console.log(`✓ ${out} (${(html.length / 1024 / 1024).toFixed(2)} MB, ${Object.keys(audio).length} Audios, ${warns.length} Hinweise)`);
