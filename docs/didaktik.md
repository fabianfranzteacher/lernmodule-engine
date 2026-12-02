# Didaktische Grundlage der Engine

Jede Designentscheidung ist an einen Forschungsbefund gebunden. Wenn ein Modul davon abweicht, muss es einen Grund geben.

| Befund | Quelle | Umsetzung in der Engine |
|---|---|---|
| Abrufübung (practice testing) und verteiltes Üben haben den höchsten Nutzen unter zehn Lerntechniken; Wiederlesen und Markieren kaum. Produktive Abrufformate (Recall, Kurzantwort) wirken stärker als Wiedererkennen. | Dunlosky et al. (2013), *Psychological Science in the Public Interest* 14(1) | Check = Abruf mit neuen Aufgaben; ★★/★★★ mit Eingabe statt Auswahl; Comeback-Check nach Pause |
| Der optimale Abstand zwischen Lerngelegenheiten wächst mit dem gewünschten Behaltenszeitraum. | Cepeda et al. (2006), *Psychological Bulletin* 132(3) | `comebackDays` (Standard 2 Tage); Comeback-Ergebnisse im PDF |
| Feedback wirkt stark, aber auch negativ; am wirksamsten auf Aufgaben-, Prozess- und Selbstregulationsebene, nicht auf der Personenebene (Lob). Drei Fragen: Wohin? Wie stehe ich? Was als Nächstes? | Hattie & Timperley (2007), *Review of Educational Research* 77(1) | Tag-Feedback beschreibt den Prozess (Regel, Strategie), kein „Super!“; Wiederholungsliste = „Where to next?“; Kann-Beschreibungen = „Where am I going?“ |
| Expertise-Umkehr-Effekt: Anleitung, die Anfängern hilft, stört Fortgeschrittene; Hilfen schrittweise abbauen (Fading), adaptiv besser als fix. | Kalyuga (2007), *Educational Psychology Review* 19 | ★ viel Hilfe → ★★ Hilfe auf Abruf → ★★★ ohne; im Check weniger Hilfe als im Üben; SuS wählen Niveau selbst |
| Arbeitsgedächtnis: etwa 3–5 Einheiten, nicht 7±2. | Cowan (2001), *Behavioral and Brain Sciences* 24 | max. 4 MC-Optionen, max. 7 Zuordnungspaare, eine Aufgabe = ein Konstrukt |
| Ausgewogener Sprachkurs: vier gleich große Stränge – bedeutungsorientierter Input (Lesen, Hören), bedeutungsorientierter Output (Sprechen, Schreiben), sprachbezogenes Lernen, Flüssigkeit. | Nation (2007), *Innovation in Language Learning and Teaching* 1(1) | alle vier Fertigkeiten Pflicht (Build bricht sonst ab); Wortschatz/Grammatik = sprachbezogen; Sprechrunden mit kürzer werdender Zeit (4/3/2) und Arcade = Flüssigkeit mit bekanntem Material |
| Hörverstehen entwickelt sich ohne Strategieanleitung nur langsam; Vorhersagen vor dem Hören wirken, wenn sie danach überprüft werden. | Vandergrift & Goh (2012); Graham, Santos & Francis-Brophy (2014) | `predict` vor dem ersten Hören; Strategie-Reflexion nach bestandenem Check; Transkript erst nach dem Üben |
| Gamification: kleine positive Effekte auf kognitive (g = .49), motivationale und Verhaltens-Ergebnisse; Spielgeschichte und Kooperation sind wirksame Moderatoren. | Sailer & Homner (2020), *Educational Psychology Review* 32 | Skins mit Spielwelt; Regler pro Modul; Sprechaufträge mit Partner |
| Greifbare, erwartete Belohnungen untergraben intrinsische Motivation, bei Kindern stärker; informatives positives Feedback stärkt sie. | Deci, Koestner & Ryan (1999), *Psychological Bulletin* 125(6) | Stempel = Rückmeldung über erreichtes Niveau, keine Punkte-Ökonomie, keine Bestenliste; Easter Eggs ohne Gegenwert |
| Verführerische Details (interessant, aber irrelevant; auch dekorative Animationen) schaden dem Lernen leicht. | Rey (2012), Meta-Analyse; Sundararajan & Adesope, Meta-Analyse über 58 Studien, *Educational Psychology Review* | Animationen nur an Übergängen (Stempel, Konfetti nach Bestehen), nie während Lese-/Höraufgaben; `prefers-reduced-motion` und `game:"off"` schalten alles ab |
| Abgleich von Selbsteinschätzung und tatsächlicher Leistung als metakognitiver Lernanlass (Feed-up/Feed-forward). | Hattie & Timperley (2007) | Kann-Beschreibungen mit Selbsteinschätzung vs. bestandene Stationen im PDF und in der Auswertung |
| Barrierefreiheit proaktiv für alle (UDL). | CAST, UDL Guidelines | Tastatur, Fokusring, Kontrast, Symbol + Farbe, mobile Breite, `lang`-Attribut |

## Regeln für Modulautor*innen (Claude)
1. **Parallelaufgaben** im Check prüfen dasselbe Konstrukt mit neuen Sätzen bzw. neuen Fragen zum selben Text/Audio – nie dieselben Aufgaben.
2. **Tags** benennen Teilkompetenzen, nicht Aufgaben. `fb` beschreibt eine Regel oder Strategie (Prozessebene), nie eine Person.
3. **Hilfen** sind nie automatisch offen. Deutsche Erklärung immer verfügbar (auch im Check), Tipps/Wortspeicher nur ★–★★.
4. **Niveaus** unterscheiden sich in Hilfe und Produktivität (Auswahl → Eingabe → freie Produktion), nicht nur in der Menge.
5. **Umfang**: rezeptiv 15–25 Items pro Sitzung, produktiv 8–15; neue Wörter derselben Stunde 5–8.
6. **Spielebene** `off` für Abiturvorbereitung und ernste Themen; `full` nur, wenn die Gruppe davon profitiert.
7. **Inhalte**: eigene Texte; Lehrwerk nur als Seitenverweis (`source`). Keine personenbezogenen Daten im Modul.

## Quellen
- Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T. & Rohrer, D. (2006). Distributed practice in verbal recall tasks. *Psychological Bulletin, 132*(3), 354–380.
- Cowan, N. (2001). The magical number 4 in short-term memory. *Behavioral and Brain Sciences, 24*(1), 87–114.
- Deci, E. L., Koestner, R. & Ryan, R. M. (1999). A meta-analytic review of experiments examining the effects of extrinsic rewards on intrinsic motivation. *Psychological Bulletin, 125*(6), 627–668.
- Dunlosky, J., Rawson, K. A., Marsh, E. J., Nathan, M. J. & Willingham, D. T. (2013). Improving students' learning with effective learning techniques. *Psychological Science in the Public Interest, 14*(1), 4–58.
- Graham, S., Santos, D. & Francis-Brophy, E. (2014). Teacher beliefs about listening in a foreign language. *Teaching and Teacher Education, 40*, 44–60.
- Hattie, J. & Timperley, H. (2007). The power of feedback. *Review of Educational Research, 77*(1), 81–112.
- Kalyuga, S. (2007). Expertise reversal effect and its implications for learner-tailored instruction. *Educational Psychology Review, 19*.
- Nation, P. (2007). The four strands. *Innovation in Language Learning and Teaching, 1*(1), 2–13.
- Rey, G. D. (2012). Meta-Analyse zum Seductive-Detail-Effekt (kleiner bis mittlerer negativer Effekt). Fundstelle vor Zitation prüfen.
- Sundararajan, N. & Adesope, O. Meta-Analyse zu Seductive Details (58 Studien, > 7.500 Lernende), *Educational Psychology Review*. Jahrgang vor Zitation prüfen.
- Sailer, M. & Homner, L. (2020). The gamification of learning: a meta-analysis. *Educational Psychology Review, 32*, 77–112.
- Vandergrift, L. & Goh, C. C. M. (2012). *Teaching and Learning Second Language Listening: Metacognition in Action.* Routledge.
