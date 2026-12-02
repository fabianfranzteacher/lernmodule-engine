/* End-to-End-Test im echten Chrome: node tests/e2e.mjs <modul/index.html> [ausgabeordner]
   Löst alle Stationen korrekt, prüft Stempel, erzeugt den PDF-Nachweis und liest ihn in der Lehrkraft-Auswertung ein.
   Braucht puppeteer-core (npm install --no-save puppeteer-core) und Chrome (CHROME=/pfad). */
import puppeteer from "puppeteer-core";
import fs from "node:fs";
import path from "node:path";

const file = path.resolve(process.argv[2]);
const out = path.resolve(process.argv[3] || "test-out"); fs.mkdirSync(out, { recursive: true });
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const browser = await puppeteer.launch({ executablePath: process.env.CHROME || "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox", "--autoplay-policy=no-user-gesture-required"] });
const errs = [];
const page = await browser.newPage();
page.on("pageerror", e => errs.push("pageerror: " + e.message));
page.on("console", m => { if (m.type() === "error") errs.push("console: " + m.text()); });
page.on("dialog", d => d.accept());
const client = await page.createCDPSession();
await client.send("Browser.setDownloadBehavior", { behavior: "allow", downloadPath: out });
await page.setViewport({ width: 1100, height: 900 });
await page.goto("file://" + file);
await new Promise(r => setTimeout(r, 450)); await page.screenshot({ path: path.join(out, "01-home.png"), fullPage: true });

await page.type("#nm", "Test Schüler"); await page.type("#cl", "7e"); await page.click("#startbtn");
await page.waitForSelector(".tile[data-st]");

/* beantwortet alle sichtbaren Aufgaben korrekt (Practice: Datenreihenfolge, Check: data-k) */
async function solveAll(mode) {
  return page.evaluate((mode) => {
    const M = window.MODULE, A = window.LMAccepts, st = window.LM.state(), v = window.__v;
    const s = M.stations.find(x => x.id === v.id), D = s.levels[v.lv], list = mode === "check" ? D.check : D.items;
    const first = (a, target) => { const k = A.answerKeys(Array.isArray(a) ? a[0] : a, { target }); return k[0]; };
    document.querySelectorAll("#items .item").forEach(el => {
      const it = list[mode === "check" ? +el.dataset.k : +el.dataset.i]; const tg = it.lang || M.lang;
      const set = (inp, val) => { inp.value = val; inp.dispatchEvent(new Event("input", { bubbles: true })); inp.dispatchEvent(new Event("change", { bubbles: true })); };
      if (it.t === "mc") el.querySelector(`input[value="${it.a}"]`).click();
      else if (it.t === "multi") it.a.forEach(k => el.querySelector(`input[value="${k}"]`).click());
      else if (it.t === "tf") el.querySelector(`input[value="${it.a}"]`).click();
      else if (it.t === "gap") { const n = el.querySelectorAll("[data-g]").length; el.querySelectorAll("[data-g]").forEach((inp, k) => { const ans = n === 1 ? (Array.isArray(it.a) && Array.isArray(it.a[0]) ? it.a[0] : it.a) : it.a[k]; set(inp, it.o && it.o[k] ? (Array.isArray(ans) ? ans[0] : ans) : first(ans, tg)); }); }
      else if (it.t === "select") { let k = 0; it.q.replace(/\{([^}]+)\}/g, (m, g) => { const idx = g.split("|").findIndex(o => o[0] === "*"); set(el.querySelectorAll("[data-g]")[k++], String(idx)); }); }
      else if (it.t === "match") it.pairs.forEach((p, k) => set(el.querySelectorAll("[data-g]")[k], p[1]));
      else if (it.t === "order") { const words = String(it.a).replace(/[.!?]$/, "").split(/\s+/); const toks = [...el.querySelectorAll("[data-tok]")]; words.forEach(w => { const b = toks.find(t => t.textContent === w && !t.classList.contains("used")); b.click(); }); }
      else set(el.querySelector("[data-g]"), first(it.a, tg));
    });
  }, mode);
}
const ids = await page.evaluate(() => window.MODULE.stations.map(s => ({ id: s.id, skill: s.skill, lvs: Object.keys(s.levels).map(Number) })));
// Ansicht für den Test sichtbar machen
await page.evaluate(() => { const go = window.LM.go; window.LM.go = function (v) { window.__v = v; go(v); }; });
const report = [];
for (const s of ids) {
  for (const lv of s.lvs) {
    await page.evaluate((id, lv) => window.LM.go({ name: "station", id, lv, mode: "practice" }), s.id, lv);
    await new Promise(r => setTimeout(r, 150));
    if (s.skill === "writing") {
      const n = await page.evaluate(() => { const D = window.MODULE.stations.find(x => x.id === window.__v.id).levels[window.__v.lv]; return D.minWords || 0; });
      const text = "Yesterday we went to the beach and then we walked along the pier. First we ate fish and chips. After that we played games in the arcade and I won a small teddy bear. In the evening we watched the sunset. It was brilliant because the weather was great and my friends were there. ".repeat(Math.ceil(n / 50) + 1);
      await page.$eval("#wt", (t, v) => { t.value = v; t.dispatchEvent(new Event("input", { bubbles: true })); }, text);
      await page.$$eval("[data-ck]", cs => cs.forEach(c => { c.checked = true; c.dispatchEvent(new Event("change", { bubbles: true })); }));
      await page.click("#handin"); await new Promise(r => setTimeout(r, 300));
      if (lv === 1) await new Promise(r => setTimeout(r, 450)); await page.screenshot({ path: path.join(out, `w-${s.id}.png`), fullPage: true });
    } else if (s.skill === "speaking") {
      await page.evaluate(() => { const st = window.LM.state(); const y = st.st[window.__v.id].lv[window.__v.lv]; y.rounds = 2; });
      await page.evaluate((id, lv) => window.LM.go({ name: "station", id, lv, mode: "practice" }), s.id, lv);
      await page.$$eval("[data-ck]", cs => cs.forEach(c => { c.checked = true; c.dispatchEvent(new Event("change", { bubbles: true })); }));
      await page.click("#sdone"); await new Promise(r => setTimeout(r, 300));
      if (lv === 1) await new Promise(r => setTimeout(r, 450)); await page.screenshot({ path: path.join(out, `s-${s.id}.png`), fullPage: true });
    } else {
      if (await page.$("[data-pred]")) { await page.click("[data-pred]"); await new Promise(r => setTimeout(r, 150)); }
      // erst ein falscher Versuch für Feedback-Screenshot
      if (lv === 1 && s.id === ids.find(x => x.skill === "grammar")?.id) {
        await page.$$eval("#items .item input[type=text]", ins => ins.forEach(i => { i.value = "xyz"; }));
        await page.click("#chk"); await new Promise(r => setTimeout(r, 200));
        await new Promise(r => setTimeout(r, 450)); await page.screenshot({ path: path.join(out, `fb-${s.id}.png`), fullPage: true });
      }
      await solveAll("practice"); await page.click("#chk"); await new Promise(r => setTimeout(r, 250));
      const hasCheck = await page.$("#tocheck");
      if (hasCheck) {
        await page.click("#tocheck"); await new Promise(r => setTimeout(r, 200));
        await solveAll("check"); await page.click("#sub"); await new Promise(r => setTimeout(r, 400));
        if (lv === 1 && s.skill === "listening") await new Promise(r => setTimeout(r, 450)); await page.screenshot({ path: path.join(out, `c-${s.id}.png`), fullPage: true });
      }
    }
    const res = await page.evaluate((id, lv) => { const y = window.LM.state().st[id].lv[lv]; return { pass: y.pass, done: y.done, checks: y.checks.map(c => c.score) }; }, s.id, lv);
    report.push(`${s.id} ★${lv}: ${res.pass ? "bestanden" : res.done ? "erledigt" : "OFFEN"} ${res.checks.join("/")}`);
  }
}
await page.evaluate(() => window.LM.go({ name: "home" }));
await new Promise(r => setTimeout(r, 450)); await page.screenshot({ path: path.join(out, "02-home-done.png"), fullPage: true });
// Mobil
await page.setViewport({ width: 390, height: 844, isMobile: true, deviceScaleFactor: 2 });
await new Promise(r => setTimeout(r, 450)); await page.screenshot({ path: path.join(out, "03-mobile-home.png") });
await page.evaluate((id) => window.LM.go({ name: "station", id, lv: 1, mode: "practice" }), ids.find(x => x.skill === "reading").id);
await new Promise(r => setTimeout(r, 450)); await page.screenshot({ path: path.join(out, "04-mobile-reading.png") });
await page.setViewport({ width: 1100, height: 900 });
// Lernnachweis
await page.evaluate(() => window.LM.go({ name: "finish" }));
await page.$$eval("[data-cd][data-v='2']", bs => bs.forEach(b => b.click()));
const pdfB64 = await page.evaluate(async () => { const b = window.LM.buildPdf(); const buf = await b.arrayBuffer(); let s = ""; new Uint8Array(buf).forEach(c => s += String.fromCharCode(c)); return btoa(s); });
const pdfPath = path.join(out, "lernnachweis.pdf"); fs.writeFileSync(pdfPath, Buffer.from(pdfB64, "base64"));
const code = await page.evaluate(() => window.LM.encode());
const dec = await page.evaluate(c => JSON.stringify(window.LM.decode(c)), code);
// Lehrkraft-Auswertung
const t = await browser.newPage(); t.on("pageerror", e => errs.push("teacher: " + e.message));
await t.setViewport({ width: 1300, height: 900 });
await t.goto("file://" + path.join(ROOT, "lehrkraft/index.html"));
const inp = await t.$("#files"); await inp.uploadFile(pdfPath); await t.waitForSelector("table", { timeout: 5000 });
await t.screenshot({ path: path.join(out, "05-teacher.png"), fullPage: true });
await t.click('[data-tab="diag"]'); await t.screenshot({ path: path.join(out, "06-teacher-diag.png"), fullPage: true });
const msg = await t.$eval("#msg", e => e.textContent);
await browser.close();
console.log(report.join("\n"));
console.log("Code:", code, "→ decode ok:", dec !== "null");
console.log("Lehrkraft:", msg);
console.log(errs.length ? "FEHLER:\n" + errs.join("\n") : "Keine JS-Fehler.");
process.exit(errs.length || report.some(r => r.includes("OFFEN")) ? 1 : 0);
