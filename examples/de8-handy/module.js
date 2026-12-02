/* Beispielmodul Deutsch Jg. 8 – eigene Texte. Schema: docs/schema.md */
window.MODULE = {
  id: "DE8-demo-handy", version: 1, lang: "de", subject: "Deutsch", grade: "8", unit: "Demo",
  title: "Handy aus? Argumentieren", subtitle: "Einen Sachtext verstehen, Meinungen hören, Stellung nehmen – und das/dass sicher unterscheiden.",
  skin: "lab", game: "full", passMark: 80,
  voices: { "Moderatorin": "de_DE-kerstin-low", "Herr Brandt": "de_DE-thorsten-high", "-": "de_DE-thorsten-high" },

  tags: {
    "dd-art": { label: "das als Artikel/Pronomen", fb: "Ersatzprobe: Kannst du <b>das</b> durch <b>dieses, jenes</b> oder <b>welches</b> ersetzen? Dann schreibst du <b>das</b>." },
    "dd-konj": { label: "dass als Konjunktion", fb: "<b>dass</b> leitet einen Nebensatz ein und lässt sich nicht durch dieses/welches ersetzen. Oft nach: sagen, glauben, hoffen, wissen." },
    "r-info": { label: "Lesen: Informationen entnehmen", fb: "Suche das Schlüsselwort der Frage im Text und lies den ganzen Satz." },
    "r-arg": { label: "Lesen: Argumente erkennen", fb: "Ein Argument besteht aus Behauptung, Begründung und Beispiel. Achte auf Wörter wie <i>weil, denn, deshalb</i>." },
    "h-pos": { label: "Zuhören: Positionen erkennen", fb: "Wer spricht? Ist die Person dafür oder dagegen? Achte auf Wörter wie <i>ich finde, allerdings, trotzdem</i>." },
    "h-det": { label: "Zuhören: Einzelheiten", fb: "Lies die Fragen vor dem Hören und achte auf Zahlen und Namen." },
    "w-arg": { label: "Fachbegriffe Argumentation", fb: "These = Behauptung · Argument = Begründung · Beleg/Beispiel = stützt das Argument." }
  },

  audio: {
    H1: { lines: [
      ["Moderatorin", "Willkommen bei Schulfunk acht. Unser Thema heute: Sollen Handys in der Schule komplett verboten werden? Bei mir ist Herr Brandt, Lehrer für Biologie."],
      ["Herr Brandt", "Hallo. Ich halte ein komplettes Verbot für falsch. Handys können im Unterricht sehr nützlich sein, zum Beispiel für Recherchen oder Lern-Apps."],
      ["Moderatorin", "Viele Eltern sagen aber, dass ihre Kinder zu viel Zeit am Bildschirm verbringen."],
      ["Herr Brandt", "Das stimmt. Deshalb brauchen wir klare Regeln. An unserer Schule bleiben die Handys in den Pausen in der Tasche. Im Unterricht entscheidet die Lehrkraft."],
      ["Moderatorin", "Und funktioniert das?"],
      ["Herr Brandt", "Meistens ja. Seit wir die Regel haben, also seit etwa zwei Jahren, spielen in den Pausen wieder mehr Kinder Tischtennis. Das freut mich."]
    ] },
    S1model: { lines: [["-", "Ich bin gegen ein komplettes Handyverbot. Erstens kann man mit dem Handy schnell Informationen recherchieren, zum Beispiel im Biologieunterricht. Zweitens lernen wir so, verantwortungsvoll mit Medien umzugehen. Allerdings brauchen wir klare Regeln, damit niemand in der Pause nur auf den Bildschirm schaut. Deshalb finde ich: Handys ja, aber mit Regeln."]] }
  },

  stations: [
    { id: "SP1", skill: "language", icon: "🔍", title: "das oder dass?", short: "Ersatzprobe",
      levels: {
        1: { instr: "Wähle das richtige Wort.", help: "Probiere bei jeder Lücke aus, ob du <b>dieses</b> oder <b>welches</b> einsetzen kannst.", tip: "Ersatzprobe: <b>das</b> → dieses/jenes/welches passt. <b>dass</b> → passt nicht, leitet einen Nebensatz ein.",
          items: [
            { t: "select", q: "{*Das|Dass} Handy liegt auf dem Tisch.", tag: "dd-art" },
            { t: "select", q: "Ich glaube, {das|*dass} Regeln wichtig sind.", tag: "dd-konj" },
            { t: "select", q: "Das ist das Buch, {*das|dass} ich gestern gelesen habe.", tag: "dd-art" },
            { t: "select", q: "Sie hofft, {das|*dass} die Pause länger wird.", tag: "dd-konj" },
            { t: "select", q: "{*Das|Dass} stimmt nicht!", tag: "dd-art" },
            { t: "select", q: "Es ist wichtig, {das|*dass} alle mitmachen.", tag: "dd-konj" }
          ],
          check: [
            { t: "select", q: "Er sagt, {das|*dass} er keine Zeit hat.", tag: "dd-konj" },
            { t: "select", q: "{*Das|Dass} Wetter ist heute schön.", tag: "dd-art" },
            { t: "select", q: "Ich weiß, {das|*dass} du recht hast.", tag: "dd-konj" },
            { t: "select", q: "Das Spiel, {*das|dass} wir spielen, ist neu.", tag: "dd-art" },
            { t: "select", q: "{das|*Dass} du kommst, freut mich.", tag: "dd-konj" },
            { t: "select", q: "Kennst du {*das|dass} Lied?", tag: "dd-art" }
          ] },
        2: { instr: "Setze <b>das</b> oder <b>dass</b> ein.", help: "Schreibe das richtige Wort in die Lücke. Achte auf Groß- und Kleinschreibung am Satzanfang.",
          items: [
            { t: "gap", q: "Ich finde, ___ Handys im Unterricht manchmal helfen.", a: ["dass"], tag: "dd-konj" },
            { t: "gap", q: "___ Problem ist die Bildschirmzeit.", a: ["Das"], tag: "dd-art" },
            { t: "gap", q: "Das Argument, ___ du nennst, überzeugt mich.", a: ["das"], tag: "dd-art" },
            { t: "gap", q: "Viele wissen nicht, ___ es eine Regel gibt.", a: ["dass"], tag: "dd-konj" }
          ],
          check: [
            { t: "gap", q: "Wir hoffen, ___ die Regel funktioniert.", a: ["dass"], tag: "dd-konj" },
            { t: "gap", q: "___ Gespräch war spannend.", a: ["Das"], tag: "dd-art" },
            { t: "gap", q: "Das Beispiel, ___ sie bringt, ist gut.", a: ["das"], tag: "dd-art" },
            { t: "gap", q: "Es ist klar, ___ wir Regeln brauchen.", a: ["dass"], tag: "dd-konj" },
            { t: "gap", q: "Ich glaube, ___ ___ stimmt.", a: [["dass"], ["das"]], tag: "dd-konj" }
          ] }
      } },

    { id: "L1", skill: "reading", icon: "📖", title: "Handyverbot an Schulen", short: "Sachtext",
      text: { title: "Bildschirm aus – Konzentration an?", body: "<p>Immer mehr Schulen in Europa schränken die Nutzung von Smartphones ein. Befürworter eines Verbots argumentieren, dass Schülerinnen und Schüler sich ohne Handy besser konzentrieren können, weil sie nicht ständig durch Nachrichten abgelenkt werden. Außerdem würden die Kinder in den Pausen wieder mehr miteinander reden und sich bewegen.</p><p>Kritiker halten dagegen, dass Smartphones auch Lernwerkzeuge sind. Mit ihnen kann man recherchieren, Vokabeln üben oder Videos für Präsentationen drehen. Ein komplettes Verbot verhindere außerdem, dass junge Menschen lernen, verantwortungsvoll mit digitalen Medien umzugehen.</p><p>Viele Schulen wählen deshalb einen Mittelweg: In den Pausen bleiben die Geräte in der Tasche, im Unterricht entscheidet die Lehrkraft, ob sie eingesetzt werden.</p>" },
      levels: {
        1: { instr: "Lies den Text. Richtig oder falsch?", help: "Lies jeden Satz und suche die passende Stelle im Text.",
          items: [
            { t: "tf", q: "Befürworter meinen, dass Schüler sich ohne Handy besser konzentrieren.", a: true, tag: "r-info" },
            { t: "tf", q: "Kritiker sagen, dass man mit Handys nicht lernen kann.", a: false, tag: "r-arg" },
            { t: "tf", q: "Viele Schulen wählen einen Mittelweg.", a: true, tag: "r-info" },
            { t: "mc", q: "Welches Argument nennen die Kritiker?", o: ["Handys sind Lernwerkzeuge.", "Handys stören die Konzentration.", "In den Pausen bewegen sich alle mehr.", "Handys sind zu teuer."], a: 0, tag: "r-arg" }
          ],
          check: [
            { t: "tf", q: "Laut Text reden Kinder ohne Handy in den Pausen mehr miteinander.", a: true, tag: "r-info" },
            { t: "mc", q: "Was passiert beim „Mittelweg“ im Unterricht?", o: ["Die Lehrkraft entscheidet.", "Handys sind immer verboten.", "Handys sind immer erlaubt.", "Die Eltern entscheiden."], a: 0, tag: "r-info" },
            { t: "mc", q: "Welche Aussage ist ein Argument für ein Verbot?", o: ["Ohne Nachrichten ist man weniger abgelenkt.", "Man kann Vokabeln üben.", "Man kann Videos drehen.", "Man lernt den Umgang mit Medien."], a: 0, tag: "r-arg" },
            { t: "tf", q: "Ein Verbot hilft laut Kritikern beim verantwortungsvollen Umgang mit Medien.", a: false, tag: "r-arg" }
          ] }
      } },

    { id: "H1", skill: "listening", icon: "🎧", title: "Schulfunk: Handyregeln", short: "Interview", audio: "H1",
      predict: { q: "Ein Lehrer spricht im Schulradio über Handys an Schulen. Was vermutest du?", o: ["Er ist für ein komplettes Verbot.", "Er ist für Regeln statt Verbot.", "Er spricht über Sport.", "Er stellt eine App vor."] },
      levels: {
        1: { instr: "Hör dir das Interview an und beantworte die Fragen.", help: "Lies erst alle Fragen. Dann hör zu.",
          items: [
            { t: "mc", q: "Welches Fach unterrichtet Herr Brandt?", o: ["Deutsch", "Biologie", "Sport", "Mathematik"], a: 1, tag: "h-det" },
            { t: "mc", q: "Wie steht Herr Brandt zu einem kompletten Verbot?", o: ["Er ist dagegen.", "Er ist dafür.", "Er hat keine Meinung.", "Er will Handys nur in den Pausen erlauben."], a: 0, tag: "h-pos" },
            { t: "mc", q: "Was sagen viele Eltern?", o: ["Kinder verbringen zu viel Zeit am Bildschirm.", "Handys sind zu teuer.", "Schule ist zu lang.", "Es gibt zu wenig Pausen."], a: 0, tag: "h-pos" }
          ],
          check: [
            { t: "mc", q: "Wo bleiben die Handys an seiner Schule in den Pausen?", o: ["in der Tasche", "im Sekretariat", "im Klassenraum", "zu Hause"], a: 0, tag: "h-det" },
            { t: "mc", q: "Seit wann gibt es die Regel?", o: ["seit zwei Wochen", "seit etwa zwei Jahren", "seit zehn Jahren", "seit diesem Monat"], a: 1, tag: "h-det" },
            { t: "mc", q: "Was hat sich seitdem in den Pausen verändert?", o: ["Mehr Kinder spielen Tischtennis.", "Alle lesen mehr.", "Die Pausen sind kürzer.", "Es ist leiser geworden."], a: 0, tag: "h-det" },
            { t: "mc", q: "Welche Lösung schlägt Herr Brandt vor?", o: ["klare Regeln", "ein komplettes Verbot", "keine Regeln", "Handys nur für Lehrkräfte"], a: 0, tag: "h-pos" }
          ] }
      } },

    { id: "W1", skill: "writing", icon: "✍️", title: "Stellungnahme", short: "Deine Meinung begründen",
      indicators: [{ label: "Konnektoren", re: "\\b(weil|denn|deshalb|daher|außerdem|allerdings|jedoch|trotzdem|zum Beispiel|erstens|zweitens)\\b" }, { label: "Meinungsäußerung", re: "\\b(ich finde|ich bin der Meinung|meiner Meinung nach|ich bin (für|gegen))\\b" }],
      levels: {
        1: { instr: "Schreibe eine kurze Stellungnahme: Sollen Handys in der Schule verboten werden?", minWords: 80,
          plan: "<p><b>Einleitung:</b> Thema + deine Meinung (These)<br><b>Hauptteil:</b> zwei Argumente mit Beispiel<br><b>Schluss:</b> Fazit / Vorschlag</p>",
          phrases: ["Meiner Meinung nach …", "Ein wichtiges Argument ist, dass …", "Zum Beispiel …", "Außerdem …", "Allerdings muss man bedenken, dass …", "Deshalb finde ich …"],
          checklist: ["Ich nenne meine Meinung am Anfang.", "Ich habe zwei Argumente mit Beispiel.", "Ich verwende Konnektoren (weil, außerdem, deshalb).", "Ich habe einen Schluss.", "Ich habe das/dass geprüft."],
          model: "<p>Meiner Meinung nach sollten Handys nicht komplett verboten werden. Ein wichtiges Argument ist, dass man mit dem Handy schnell recherchieren kann, zum Beispiel für ein Referat. Außerdem lernen wir so, verantwortungsvoll mit Medien umzugehen. Allerdings muss man bedenken, dass Nachrichten ablenken. Deshalb schlage ich vor, dass Handys in den Pausen in der Tasche bleiben und im Unterricht nur auf Ansage benutzt werden.</p>" }
      } },

    { id: "S1", skill: "speaking", icon: "🗣️", title: "Kurzvortrag", short: "Eine Minute Meinung",
      levels: {
        1: { instr: "Halte einen Kurzvortrag (1 Minute): Handy in der Schule – ja oder nein?", help: "Bereite Stichwörter vor. Sprich frei. In jeder Runde wird die Zeit kürzer – sag dasselbe noch flüssiger.",
          prep: 90, rounds: [60, 45, 30], model: "S1model",
          phrases: ["Ich bin für / gegen …, weil …", "Erstens … Zweitens …", "Ein Beispiel dafür ist …", "Zusammenfassend …"],
          checklist: ["Ich habe meine Meinung klar gesagt.", "Ich habe zwei Gründe genannt.", "Ich habe frei gesprochen.", "Ich habe Blickkontakt gehalten."] }
      } }
  ],

  cando: [
    { text: "Ich kann das und dass sicher unterscheiden.", stations: ["SP1"] },
    { text: "Ich kann Argumente in einem Sachtext erkennen.", stations: ["L1"] },
    { text: "Ich kann Positionen in einem Interview erkennen.", stations: ["H1"] },
    { text: "Ich kann eine begründete Stellungnahme schreiben.", stations: ["W1"] },
    { text: "Ich kann frei meine Meinung vortragen.", stations: ["S1"] }
  ],
  teacher: { notes: "<h3>Demo-Modul Deutsch</h3><p>Spielebene „voll“ (Ränge, Endgegner, Arcade). Groß-/Kleinschreibung und Umlaute zählen bei Deutsch-Antworten.</p>" }
};
