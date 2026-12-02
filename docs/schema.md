# MODULE-Schema (Engine 1.x)

Ein Modul ist **eine Datei `module.js`**, die `window.MODULE = {…}` setzt. Logik, Design und Auswertung kommen aus der Engine. `node tools/build.mjs <ordner>` prüft das Schema und meldet Fehler (✗) und Hinweise (⚠).

## Kopf

| Feld | Pflicht | Bedeutung |
|---|---|---|
| `id` | ✓ | eindeutig, stabil, z. B. `EN7-U2-london`. **Nie ändern**, sonst passen Codes und Speicherstand nicht mehr. |
| `version` | | Inhaltsversion des Moduls (Zahl) |
| `lang` | ✓ | `"en"` (Englisch-Modul, Oberfläche Englisch, Hilfe Deutsch) oder `"de"` (Deutsch-Modul) |
| `subject`, `grade`, `unit` | | Anzeige im Kopf, im PDF und in der Auswertung |
| `title`, `subtitle` | ✓ / | Titel; Untertitel darf HTML enthalten |
| `skin` | | `"harbour"`, `"lab"`, `"city"`, `"studio"`, `"forest"`, `"space"`, `"plain"` oder `{base:"city", colors:{accent:"#…"}, words:{stamps:[…], ranks:[…], boss, arcade, egg}}` |
| `game` | | `"off"` · `"standard"` (Standard) · `"full"`; Vorschau-Override: `?game=full` |
| `passMark` | | Bestehensgrenze Check in %, Standard 80 |
| `comebackDays` | | Tage bis zum Comeback-Check, Standard 2; `false` schaltet ihn ab |
| `levelNames` | | eigene Niveaunamen `["", "…", "…", "…"]` |
| `skillNames` | | eigene Bereichsnamen, z. B. `{language:"Rechtschreibung"}` |
| `allowMissingSkills` | | Ausnahme von der Vier-Fertigkeiten-Pflicht, z. B. `["listening"]` – nur bewusst setzen |
| `notGiven` | | `true`: alle tf-Aufgaben mit „not given“ |
| `answerLang` | | Standard-Antwortsprache, falls abweichend von `lang` |
| `voices` | | `{ "Sprecher": "en_GB-cori-high", "-": "…" }` Stimmen für tools/tts.py (docs/voices.md) |
| `tags` | ✓* | Teilkompetenzen: `{ "past-irr": { label:"Simple past: unregelmäßige Verben", fb:"Prozess-Feedback (HTML)" } }` |
| `audio` | | `{ key: { lines:[["Sprecher","Text"],…], voices?, plays?:{1:∞,2:3,3:2}, rate?:{1:.85,2:.95,3:1}, lengthScale? } }` |
| `stations` | ✓ | Liste der Stationen (s. u.) |
| `cando` | | `[{ text:"I can …", stations:["G1","S1"] }]` – Selbsteinschätzung vs. Nachweis |
| `eggs` | | `[{ station:"R1", word:"dinosaur", msg:"…" }]` versteckte, anklickbare Wörter in Lesetexten |
| `teacher` | | `{ notes:"HTML", evalUrl:"…" }` |

\* ohne Tags keine Diagnose nach Teilkompetenz.

## Station

```js
{ id:"R1", skill:"reading", icon:"📖", title:"…", short:"Untertitel", source:"TB S. 34",
  required:"test!",                 // optionales Etikett, z. B. prüfungsrelevant
  text:{ title, body:"<p>…</p>" },   // Lese-/Bezugstext (auch für mediation, writing, speaking)
  audio:"L1",                        // Hörstation: Schlüssel aus MODULE.audio
  predict:{ q, o:[…] },              // Hörstation: Vorhersage vor dem ersten Hören
  indicators:[{label, re}],          // Schreiben: Regex-Strukturerkennung (nur Info im PDF)
  levels:{ 1:{…}, 2:{…}, 3:{…} } }   // mindestens ein Niveau
```

`skill`: `reading`, `listening`, `writing`, `speaking` (Pflicht in jedem Modul) sowie `vocab`, `grammar`, `mediation` (Englisch), `language` (Deutsch: Sprache untersuchen, Rechtschreibung).

### Niveau einer Aufgabenstation (reading, listening, vocab, grammar, mediation, language)

| Feld | Bedeutung |
|---|---|
| `instr` | Arbeitsanweisung (Zielsprache) |
| `help` | Erklärung auf Deutsch (Button, nie automatisch offen) |
| `tip` | Regel/Strategie (★ und ★★) |
| `bank` | Wortspeicher: Array oder HTML (★ und ★★) |
| `phrases` | Formulierungshilfen |
| `text`, `audio` | niveauspezifischer Text/Audio statt des Stationsstandards |
| `items` | Übungsaufgaben (Üben) |
| `check` | **neue Parallelaufgaben** zum selben Konstrukt (Check); mind. 4 empfohlen |
| `cinstr` | eigene Anweisung für den Check |

### Niveau Schreiben
`instr, help, prompt (HTML), plan (HTML-Gerüst), phrases[], minWords, checklist[], model (HTML), indicators[]`. Erledigt = Mindestwortzahl + alle Checklistenpunkte. Text, Wortzahl, Strukturen und Fassungen landen im PDF.

### Niveau Sprechen
`instr, help, prompt, prep (Sek.), rounds:[60,45,30] (Wiederholungsrunden, 4/3/2-Prinzip), phrases[], checklist[], model (Audio-Schlüssel oder Text), partner:false (Partner-Häkchen aus)`. Keine Aufnahme; im PDF als Selbstauskunft.

## Aufgabentypen

Gemeinsame Felder: `tag` (Teilkompetenz), `hint` (erster Fehlversuch), `fb` (überschreibt Tag-Feedback), `fbOk`, `h` (Zwischenüberschrift), `lang` (Antwortsprache, z. B. `"de"` bei Sprachmittlung in EN-Modulen), `strict`, `article`.

| `t` | Felder | Beispiel |
|---|---|---|
| `mc` | `q, o[≤4], a` (Index) | `{t:"mc", q:"…", o:["a","b","c"], a:1}` |
| `multi` | `q, o[], a[]` | mehrere richtig |
| `tf` | `q, a: true/false/"ng"`, `ng:true` | richtig/falsch/nicht im Text |
| `gap` | `q` mit `___`, `a` | eine Lücke: `a:["went"]`; mehrere: `a:[["stopped"],["had"]]`; Auswahl statt Eingabe: `o:[["a","b"]]` |
| `select` | `q` mit `{*richtig|falsch}` | `"We {*went|goed} home."` |
| `match` | `pairs:[[links,rechts]…]` (≤7) | Zuordnung per Auswahlliste |
| `order` | `a:"Satz"`, `tokens?`, `alt?` | Wörter antippen |
| `short` | `q, a[]` | Kurzantwort |
| `fix` | `q` (falscher Satz), `a[]` | Satz korrigieren |

### Lösungsschreibweisen (`accepts.js`)
- `waiter/waitress` Alternativen · `Lehrer/in` → Lehrer, Lehrerin
- `(to) fidget` optionaler Teil · `colo(u)r` optionaler Wortteil
- `sb/sth`, `jdn/etw` dürfen fehlen
- Englische Kurzformen gelten wie Langformen (`can't` = `cannot`)
- **Deutsch (`lang:"de"`)**: Groß-/Kleinschreibung und ä/ö/ü/ß zählen. Abweichungen gelten als „fast richtig“ (zweiter Versuch mit Hinweis), nie als richtig. Ausnahme: Antworten in der Muttersprache bei EN-Modulen (z. B. Sprachmittlung) – dort zählt Rechtschreibung nicht.
- Minimalpaare (das/dass, seit/seid, their/there …) sind nie „fast richtig“.

## Ablauf je Station und Niveau
1. **Üben**: Rückmeldung je Aufgabe; richtige Teile bleiben, falsche werden markiert; 1. Fehlversuch → `hint`, danach Prozess-Feedback aus dem Tag; Lösung erst nach zwei Versuchen.
2. **Check** (öffnet, wenn alle Übungen gelöst sind): neue Aufgaben, gemischt, ein Durchgang, ab ★★ nur noch die deutsche Erklärung als Hilfe. Ab `passMark` → Stempel. Sonst: Wiederholungsliste nach Teilkompetenz; die Übungen dieser Teilkompetenzen werden wieder geöffnet.
3. **Comeback** (Spielebene standard/voll): nach `comebackDays` ein gemischter Abruf-Check; bestanden = ∞ „behalten“.
