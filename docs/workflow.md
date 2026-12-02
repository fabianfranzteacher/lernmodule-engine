# Workflow: ein Modul erstellen (für Claude)

## 0 · Klären (eine Rückfrage-Runde, nur was fehlt)
- Fach (EN/DE), Jahrgang, Lerngruppe, Thema/Unit, Lehrwerk-Bezug (nur Seitenverweise)
- Einsatz: Unterricht / study-Stunde / Hausaufgabe; Zeitumfang
- Prüfungsrelevante Stationen (`required`)
- Spielebene (`off`/`standard`/`full`) und Skin
- Niveaus: welche Stationen ★/★★/★★★
Standards, wenn nichts gesagt wird: `game:"standard"`, Skin passend zum Thema, `passMark:80`, je Station ★ und ★★, ★★★ dort, wo die Gruppe es braucht.

## 1 · RLP-Abgleich
Kann-Beschreibungen und Niveaustufe aus `rlp-berlin-brandon` (Englisch) bzw. `rlp-deutsch-bb` (Deutsch) holen → werden zu `cando` und `tags`. Methodik aus `methodik-mfs` / `methodik-deutsch`.

## 2 · Inhalt schreiben (`module.js`)
1. `tags` zuerst: Teilkompetenzen mit Prozess-Feedback.
2. Pflichtstationen: reading, listening, writing, speaking. Dazu vocab/grammar/mediation (EN) bzw. language (DE).
3. Je Niveau: `items` (Üben) und `check` (neue Parallelaufgaben, ≥ 4).
4. Hörtexte als `audio.lines` mit Sprechern; Sprechaufträge mit `rounds` und `model`.
5. `cando` aus dem RLP, `teacher.notes` mit Einsatzhinweisen.
6. Eigene Texte, keine Lehrwerktexte, keine echten Personen/Schülernamen.

## 3 · Bauen und testen
```bash
git clone --depth 1 https://github.com/fabianfranzteacher/lernmodule-engine /home/claude/lernmodule-engine
cd /home/claude/lernmodule-engine
pip install --break-system-packages piper-tts   # einmalig
node tools/build.mjs <modul>          # Schema prüfen (✗ = Fehler beheben, ⚠ = bewusst entscheiden)
python3 tools/tts.py <modul>          # KI-Stimmen erzeugen (Ordner audio/)
node tools/build.mjs <modul>          # Einzeldatei mit Audio
npm install --no-save puppeteer-core     # einmalig
node tests/e2e.mjs <modul>/index.html test-out/   # alle Stationen, PDF, Auswertung
```
Chrome unter `/usr/bin/google-chrome` (sonst `CHROME=/pfad`).
Screenshots ansehen (Desktop + 390 px Handybreite). Der Test muss „Keine JS-Fehler“ melden und alle Stufen bestehen.

## 4 · Ausliefern
- **Artifact**: `index.html` veröffentlichen (Download/Teilen in Claude).
- **GitHub Pages**: Modul-Repo mit `module.js`, `audio/`, `index.html` (z. B. `fabianfranzteacher/<modul>`), Pages aktivieren.
- Lehrkraft-Auswertung: `https://fabianfranzteacher.github.io/lernmodule-engine/lehrkraft/`

## 5 · Ändern und erneuern
- Inhalt ändern: nur `module.js` bearbeiten, neu bauen. `id` und Stationsreihenfolge nie ändern (Codes!). Neue Stationen ans Ende.
- Engine ändern: im Engine-Repo, `VERSION` + `CHANGELOG.md` erhöhen, beide Beispielmodule bauen und `tests/` laufen lassen. Bestehende Module bekommen die neue Engine erst beim nächsten Build.
