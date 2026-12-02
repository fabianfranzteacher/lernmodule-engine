# Lernmodule-Engine (Englisch · Deutsch)

Engine für interaktive Lernmodule als **einzelne, offline lauffähige HTML-Datei**: Lesen, Hören (KI-Stimmen), Schreiben, Sprechen, Wortschatz, Grammatik, Sprachmittlung bzw. Sprache untersuchen. Üben mit Feedback → Check mit Parallelaufgaben → Stempel, Comeback-Check nach Pause, PDF-Lernnachweis mit eingebetteten Daten und Lehrkraft-Auswertung.

- **Demos:** [Englisch Jg. 7](examples/en7-weekend/) · [Deutsch Jg. 8](examples/de8-handy/) · Lehrkraft-Vorschau: `?preview`
- **Lehrkraft-Auswertung:** [lehrkraft/](lehrkraft/) – PDFs der SuS einlesen, Klassenübersicht, Diagnose, CSV. Alles lokal im Browser.

## Aufbau
```
engine/   engine.js (Logik) · accepts.js (Antwortprüfung EN/DE) · skins.js (Spielwelten) · style.css
vendor/   jsPDF 2.5.2 (MIT)
tools/    build.mjs (Schema prüfen + Einzeldatei bauen) · tts.py (Piper-KI-Stimmen)
lehrkraft/index.html   Auswertung der PDF-Lernnachweise
docs/     schema.md · workflow.md · didaktik.md · voices.md
tests/    accepts.test.js · e2e.mjs (echter Browser)
examples/ Beispielmodule
```
Inhalt und Logik sind getrennt: Ein neues Modul ist eine Datei `module.js` (siehe `docs/schema.md`).

## Datenschutz
Kein Server, keine Konten. Fortschritt liegt im Browser (localStorage) und im Code. Der PDF-Nachweis enthält Name, Klasse und Ergebnisse und geht nur über die Schulplattform an die Lehrkraft. Sprechen wird nicht aufgezeichnet. Module enthalten keine personenbezogenen Daten.

## Grenzen
- Der Fortschrittscode ist eine Prüfsumme, kein Fälschungsschutz. Die Ergebnisse sind formativ, nicht für Noten gedacht.
- Sprechen ist Selbstauskunft.
- Lehrwerktexte gehören nicht in öffentliche Repos.

Lizenzhinweise der Stimmen: `docs/voices.md`.
