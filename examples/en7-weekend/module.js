/* Beispielmodul Englisch Jg. 7 – eigene Texte, kein Lehrwerkinhalt. Schema: docs/schema.md */
window.MODULE = {
  id: "EN7-demo-weekend", version: 1, lang: "en", subject: "Englisch", grade: "7", unit: "Demo",
  title: "A Weekend in Brighton", subtitle: "Simple past, a trip to the seaside and a postcard home.",
  skin: "harbour", game: "standard", passMark: 80,
  voices: { "Mia": "en_GB-cori-high", "Sam": "en_GB-northern_english_male-medium", "-": "en_GB-alba-medium" },

  tags: {
    "v-place": { label: "Wortschatz: Orte am Meer", fb: "Think of the seaside: <i>pier, beach, promenade, arcade</i>." },
    "v-recall": { label: "Wortschatz: Wörter abrufen", fb: "Say the word in your head first, then check the spelling." },
    "past-reg": { label: "Simple past: regelmäßige Verben", fb: "Regular verbs: infinitive + <b>-ed</b> (walk → walked). After <b>e</b> only <b>-d</b> (smile → smiled)." },
    "past-irr": { label: "Simple past: unregelmäßige Verben", fb: "Irregular verbs have their own form: go → <b>went</b>, eat → <b>ate</b>, buy → <b>bought</b>. Check the list." },
    "past-neg": { label: "Simple past: Verneinung/Frage mit did", fb: "With <b>did / didn't</b> the verb stays in the infinitive: <i>We didn't <b>go</b>. Did you <b>see</b> …?</i>" },
    "r-detail": { label: "Lesen: Details finden", fb: "Find the key word from the question in the text, then read the sentence around it." },
    "r-gist": { label: "Lesen: Hauptaussage", fb: "What is the whole text about? Read the first and the last paragraph again." },
    "l-detail": { label: "Hören: Details", fb: "Read the questions before you listen and listen for names, times and numbers." },
    "l-gist": { label: "Hören: Situation verstehen", fb: "Who is talking? Where are they? How do they feel?" },
    "m-de": { label: "Sprachmittlung: Inhalt sinngemäß übertragen", fb: "Don't translate word for word – give the important information in good German." }
  },

  audio: {
    L1: { lines: [
      ["Mia", "Hi Sam! How was your weekend?"],
      ["Sam", "Brilliant, thanks. We went to Brighton on Saturday."],
      ["Mia", "Brighton? How did you get there?"],
      ["Sam", "We took the train from London. It only took an hour."],
      ["Mia", "And what did you do?"],
      ["Sam", "First we walked along the pier. Then my little brother wanted fish and chips, so we ate on the beach. The seagulls tried to steal our chips!"],
      ["Mia", "Ha! Did you swim?"],
      ["Sam", "No, the water was too cold. But we played games in the arcade and I won a small teddy bear."],
      ["Mia", "Cool. When did you come back?"],
      ["Sam", "We caught the last train at half past eight. I was so tired."]
    ] },
    S1model: { lines: [["-", "Last weekend I visited my grandma in Potsdam. On Saturday morning we went to the market and bought fresh strawberries. In the afternoon we made a cake together. It was really tasty! On Sunday it rained, so we played cards and watched a film. I had a great time."]] }
  },

  stations: [
    { id: "V1", skill: "vocab", icon: "🌊", title: "At the seaside", short: "Places and things",
      levels: {
        1: { instr: "Match the words to the pictures in your head – choose the right word.", help: "Wähle das passende Wort zu jeder Beschreibung.", bank: ["pier", "beach", "seagull", "arcade", "promenade", "ice cream van"],
          items: [
            { t: "mc", q: "You walk on it out into the sea. It is made of wood and metal.", o: ["pier", "beach", "arcade", "station"], a: 0, tag: "v-place" },
            { t: "mc", q: "A white and grey bird that loves chips.", o: ["pigeon", "seagull", "parrot", "owl"], a: 1, tag: "v-place" },
            { t: "mc", q: "A place with lots of games and machines.", o: ["arcade", "museum", "library", "pier"], a: 0, tag: "v-place" },
            { t: "gap", q: "We lay on the ___ and read our books.", a: ["beach"], tag: "v-place", hint: "It is made of sand or stones." },
            { t: "gap", q: "The long street next to the beach is the ___.", a: ["promenade", "seafront"], tag: "v-place", hint: "p…" }
          ],
          check: [
            { t: "gap", q: "My brother bought an ice cream at the ice cream ___.", a: ["van"], tag: "v-place" },
            { t: "mc", q: "You can win a teddy bear here.", o: ["arcade", "beach", "station", "bakery"], a: 0, tag: "v-place" },
            { t: "gap", q: "A ___ stole my sandwich!", a: ["seagull"], tag: "v-place" },
            { t: "mc", q: "It goes from the land out into the sea.", o: ["promenade", "pier", "cliff", "harbour"], a: 1, tag: "v-place" },
            { t: "gap", q: "We walked along the ___ and looked at the shops.", a: ["promenade", "seafront"], tag: "v-place" }
          ] },
        2: { instr: "Write the English word.", help: "Schreibe das englische Wort.",
          items: [
            { t: "short", q: "der Strand", a: ["(the) beach"], tag: "v-recall" },
            { t: "short", q: "die Möwe", a: ["(a) seagull", "(a) gull"], tag: "v-recall" },
            { t: "short", q: "die Seebrücke", a: ["(a/the) pier"], tag: "v-recall" },
            { t: "short", q: "der Zug", a: ["(the/a) train"], tag: "v-recall" },
            { t: "short", q: "müde", a: ["tired"], tag: "v-recall" }
          ],
          check: [
            { t: "short", q: "die Spielhalle", a: ["(an/the) arcade", "amusement arcade"], tag: "v-recall" },
            { t: "short", q: "die Strandpromenade", a: ["(the) promenade", "(the) seafront"], tag: "v-recall" },
            { t: "short", q: "gewinnen", a: ["(to) win"], tag: "v-recall" },
            { t: "short", q: "stehlen", a: ["(to) steal"], tag: "v-recall" },
            { t: "short", q: "kalt", a: ["cold"], tag: "v-recall" }
          ] }
      } },

    { id: "G1", skill: "grammar", icon: "⏪", title: "Simple past", short: "What happened?", source: "Grammar: simple past",
      levels: {
        1: { instr: "Choose the right form.", help: "Wähle die richtige Verbform in der Vergangenheit.", tip: "Regular: <b>walk → walked</b>, <b>stop → stopped</b>. Irregular: <b>go → went</b>, <b>eat → ate</b>, <b>buy → bought</b>, <b>take → took</b>.",
          items: [
            { t: "select", q: "Yesterday we {*walked|walk|walking} to the beach.", tag: "past-reg" },
            { t: "select", q: "Sam {goed|*went|gone} to Brighton on Saturday.", tag: "past-irr" },
            { t: "select", q: "They {*ate|eated|eat} fish and chips.", tag: "past-irr" },
            { t: "select", q: "We {didn't swam|*didn't swim|not swam} because the water was cold.", tag: "past-neg" },
            { t: "gap", q: "I ___ (play) games in the arcade.", a: ["played"], tag: "past-reg" },
            { t: "gap", q: "My dad ___ (buy) the train tickets.", a: ["bought"], tag: "past-irr", hint: "buy is irregular: b…t" }
          ],
          check: [
            { t: "select", q: "Mia {*stayed|stay|staied} at home last weekend.", tag: "past-reg" },
            { t: "select", q: "We {taked|*took|take} the train.", tag: "past-irr" },
            { t: "select", q: "Did you {saw|*see|seen} the seagulls?", tag: "past-neg" },
            { t: "gap", q: "The seagulls ___ (try) to steal our chips.", a: ["tried"], tag: "past-reg" },
            { t: "gap", q: "I ___ (win) a teddy bear.", a: ["won"], tag: "past-irr" },
            { t: "gap", q: "We ___ (not / go) swimming.", a: ["didn't go", "did not go"], tag: "past-neg" }
          ] },
        2: { instr: "Write the sentences in the simple past.", help: "Schreibe die Sätze in die Vergangenheit (simple past).", tip: "Questions and negatives: <b>did / didn't + infinitive</b>.",
          items: [
            { t: "fix", q: "We go to the seaside. → <i>Last Sunday …</i>", a: ["Last Sunday we went to the seaside.", "We went to the seaside last Sunday."], tag: "past-irr" },
            { t: "fix", q: "She doesn't like the cold water. → <i>Yesterday …</i>", a: ["Yesterday she didn't like the cold water.", "She didn't like the cold water yesterday."], tag: "past-neg" },
            { t: "fix", q: "Do you take photos? → <i>… last weekend?</i>", a: ["Did you take photos last weekend?"], tag: "past-neg" },
            { t: "order", a: "We caught the last train home", tag: "past-irr" }
          ],
          check: [
            { t: "fix", q: "I buy a postcard. → <i>Yesterday …</i>", a: ["Yesterday I bought a postcard.", "I bought a postcard yesterday."], tag: "past-irr" },
            { t: "fix", q: "They don't see the dolphins. → <i>Last summer …</i>", a: ["Last summer they didn't see the dolphins.", "They didn't see the dolphins last summer."], tag: "past-neg" },
            { t: "fix", q: "Does he win a prize? → <i>… on Saturday?</i>", a: ["Did he win a prize on Saturday?"], tag: "past-neg" },
            { t: "order", a: "My sister dropped her ice cream on the beach", tag: "past-reg" },
            { t: "gap", q: "We ___ (stop) at a café and ___ (have) hot chocolate.", a: [["stopped"], ["had"]], tag: "past-irr" }
          ] }
      } },

    { id: "R1", skill: "reading", icon: "📖", title: "Lily's blog", short: "A day at the pier",
      text: { title: "My best day this summer – by Lily, 12", body: "<p>Last Saturday my family and I went to Brighton. We left home very early because Dad wanted to find a parking space. Of course, the car park was full anyway!</p><p>First we walked along the pier. It was windy and my hat flew into the sea. A man with a fishing rod tried to catch it, but he didn't manage. Everybody laughed – even me.</p><p>For lunch we had fish and chips on the beach. Then my brother Leo and I spent all our pocket money in the arcade. Leo won a plastic dinosaur. I won nothing, but I didn't mind.</p><p>In the evening we watched the sunset from the promenade. It was orange and pink. I took about fifty photos. On the way home I fell asleep in the car. Best day ever!</p>" },
      levels: {
        1: { instr: "Read Lily's blog. Are the sentences true or false?", help: "Lies den Blog. Sind die Sätze richtig (true) oder falsch (false)?",
          items: [
            { t: "tf", q: "Lily went to Brighton with her family.", a: true, tag: "r-detail" },
            { t: "tf", q: "They found a parking space easily.", a: false, tag: "r-detail", hint: "Look at paragraph 1." },
            { t: "tf", q: "Lily's hat flew into the sea.", a: true, tag: "r-detail" },
            { t: "tf", q: "Lily won a plastic dinosaur.", a: false, tag: "r-detail", hint: "Who won the dinosaur?" },
            { t: "mc", q: "What is the blog mainly about?", o: ["a great day at the seaside", "a problem with a car", "how to catch fish", "a birthday party"], a: 0, tag: "r-gist" }
          ],
          check: [
            { t: "tf", q: "The family left home late.", a: false, tag: "r-detail" },
            { t: "tf", q: "A man tried to catch the hat.", a: true, tag: "r-detail" },
            { t: "mc", q: "Where did they eat lunch?", o: ["on the beach", "on the pier", "in a café", "in the car"], a: 0, tag: "r-detail" },
            { t: "mc", q: "How did Lily feel when she won nothing?", o: ["It was OK for her.", "She was angry.", "She cried.", "She went home."], a: 0, tag: "r-detail" },
            { t: "tf", q: "Lily stayed awake on the way home.", a: false, tag: "r-detail" }
          ] },
        2: { instr: "Answer the questions in a few words.", help: "Beantworte die Fragen mit wenigen Wörtern auf Englisch.",
          items: [
            { t: "short", q: "Why did they leave home early?", a: ["Dad wanted to find a parking space", "to find a parking space", "because Dad wanted to find a parking space", "to get a parking space"], tag: "r-detail" },
            { t: "short", q: "What did Leo win?", a: ["a (plastic) dinosaur"], tag: "r-detail" },
            { t: "short", q: "What colours was the sunset?", a: ["orange and pink", "pink and orange"], tag: "r-detail" }
          ],
          check: [
            { t: "short", q: "Who tried to catch the hat?", a: ["a man (with a fishing rod)", "a fisherman", "a man"], tag: "r-detail" },
            { t: "short", q: "What did Lily and Leo spend their pocket money on?", a: ["(games in) the arcade", "games", "arcade games"], tag: "r-detail" },
            { t: "short", q: "How many photos did Lily take?", a: ["(about) fifty", "(about) 50"], tag: "r-detail" },
            { t: "tf", q: "Everybody laughed when the hat flew away.", a: true, tag: "r-detail" }
          ] }
      } },

    { id: "L1", skill: "listening", icon: "🎧", title: "Sam's weekend", short: "A phone call", audio: "L1",
      predict: { q: "Sam tells Mia about his trip to Brighton. What do you think he talks about?", o: ["the train, food and games", "a football match", "his new school", "a film at the cinema"] },
      levels: {
        1: { instr: "Listen to Sam and Mia. Choose the right answer.", help: "Hör dir das Gespräch an und wähle die richtige Antwort.",
          items: [
            { t: "mc", q: "When did Sam go to Brighton?", o: ["on Friday", "on Saturday", "on Sunday", "on Monday"], a: 1, tag: "l-detail" },
            { t: "mc", q: "How did they get there?", o: ["by car", "by bus", "by train", "by bike"], a: 2, tag: "l-detail" },
            { t: "mc", q: "Why didn't Sam swim?", o: ["The water was too cold.", "He forgot his swimsuit.", "It was raining.", "The beach was closed."], a: 0, tag: "l-detail" },
            { t: "mc", q: "How does Sam feel about the weekend?", o: ["It was great.", "It was boring.", "It was scary.", "It was too short."], a: 0, tag: "l-gist" }
          ],
          check: [
            { t: "mc", q: "How long was the train journey?", o: ["half an hour", "one hour", "two hours", "three hours"], a: 1, tag: "l-detail" },
            { t: "mc", q: "Who wanted fish and chips?", o: ["Sam", "Sam's mum", "Sam's little brother", "Mia"], a: 2, tag: "l-detail" },
            { t: "mc", q: "What did the seagulls do?", o: ["They sang.", "They tried to steal the chips.", "They sat on the train.", "They flew into the arcade."], a: 1, tag: "l-detail" },
            { t: "mc", q: "What did Sam win?", o: ["a ball", "a teddy bear", "a dinosaur", "a cap"], a: 1, tag: "l-detail" },
            { t: "mc", q: "When did they come back?", o: ["at 6.30", "at 7.30", "at 8.30", "at 9.30"], a: 2, tag: "l-detail" }
          ] },
        2: { instr: "Listen again and complete the notes.", help: "Hör noch einmal zu und ergänze die Notizen mit einzelnen Wörtern oder Zahlen.",
          items: [
            { t: "gap", q: "Train from: ___", a: ["London"], tag: "l-detail" },
            { t: "gap", q: "First they walked along the ___.", a: ["pier"], tag: "l-detail" },
            { t: "gap", q: "They ate on the ___.", a: ["beach"], tag: "l-detail" }
          ],
          check: [
            { t: "gap", q: "Journey time: ___ hour", a: ["one", "1", "an"], tag: "l-detail" },
            { t: "gap", q: "They played games in the ___.", a: ["arcade"], tag: "l-detail" },
            { t: "gap", q: "They caught the ___ train.", a: ["last"], tag: "l-detail" },
            { t: "gap", q: "At the end Sam was very ___.", a: ["tired"], tag: "l-gist" }
          ] }
      } },

    { id: "M1", skill: "mediation", icon: "🔁", title: "Help your grandma", short: "English → German",
      text: { title: "Sign at Brighton Pier", body: "<p><b>Welcome to Brighton Palace Pier!</b><br>Open daily 10 am – 10 pm. Entry is free.<br>Please do not feed the seagulls.<br>Children under 12 must be with an adult on the rides.<br>Fish and chips – kiosk at the end of the pier.</p>" },
      levels: {
        1: { instr: "Your grandma doesn't speak English. Tell her in German what the sign says.", help: "Deine Oma spricht kein Englisch. Gib ihr die wichtigsten Infos auf Deutsch – sinngemäß, nicht Wort für Wort.",
          items: [
            { t: "mc", q: "Oma: „Müssen wir Eintritt bezahlen?“", o: ["Nein, der Eintritt ist frei.", "Ja, 10 Pfund.", "Nur Kinder zahlen.", "Das steht nicht da."], a: 0, tag: "m-de", lang: "de" },
            { t: "mc", q: "Oma: „Darf ich den Möwen mein Brötchen geben?“", o: ["Nein, man soll die Möwen nicht füttern.", "Ja, das ist erlaubt.", "Nur bis 10 Uhr.", "Nur am Ende der Seebrücke."], a: 0, tag: "m-de", lang: "de" },
            { t: "short", q: "Oma: „Bis wann hat die Seebrücke geöffnet?“ – Bis …", a: ["22 Uhr", "10 Uhr abends", "zehn Uhr abends", "22:00 Uhr", "22.00 Uhr"], tag: "m-de", lang: "de" }
          ],
          check: [
            { t: "mc", q: "Oma: „Kann dein kleiner Bruder (8) allein Karussell fahren?“", o: ["Nein, Kinder unter 12 brauchen einen Erwachsenen.", "Ja, ab 8 Jahren.", "Nur bis 22 Uhr.", "Das steht nicht da."], a: 0, tag: "m-de", lang: "de" },
            { t: "short", q: "Oma: „Wo gibt es Fish and Chips?“ – Am …", a: ["Ende der Seebrücke", "Kiosk am Ende der Seebrücke", "Ende des Piers", "Ende vom Pier"], tag: "m-de", lang: "de" },
            { t: "mc", q: "Oma: „Ist die Seebrücke auch am Sonntag offen?“", o: ["Ja, sie ist jeden Tag geöffnet.", "Nein, nur unter der Woche.", "Nur im Sommer.", "Das steht nicht da."], a: 0, tag: "m-de", lang: "de" },
            { t: "short", q: "Oma: „Ab wann ist geöffnet?“ – Ab …", a: ["10 Uhr", "zehn Uhr", "10 Uhr morgens", "10:00 Uhr"], tag: "m-de", lang: "de" }
          ] }
      } },

    { id: "W1", skill: "writing", icon: "✍️", title: "A postcard home", short: "Write about your trip",
      indicators: [{ label: "simple past (regelmäßig)", re: "\\b\\w+ed\\b" }, { label: "simple past (unregelmäßig)", re: "\\b(went|ate|saw|bought|took|had|was|were|made|won|found|swam|caught)\\b" }, { label: "Zeitangaben/Verbindungswörter", re: "\\b(first|then|after that|later|in the evening|finally|because|but)\\b" }],
      levels: {
        1: { instr: "Write a postcard to a friend about a day at the seaside.", help: "Schreibe eine Postkarte an eine Freundin oder einen Freund über einen Tag am Meer. Du darfst dir alles ausdenken.", minWords: 40,
          prompt: "<p>Write about: <b>where</b> you went · <b>what</b> you did (3 things) · <b>how</b> it was.</p>",
          plan: "<p>Dear …,<br>Greetings from … ! Yesterday I went to …<br>First we … . Then … . In the evening …<br>It was … !<br>See you soon, …</p>",
          phrases: ["Greetings from …!", "First we … Then …", "In the evening …", "It was great / brilliant / a bit boring because …", "See you soon / Love, …"],
          checklist: ["I wrote a greeting and an ending.", "I wrote about 3 things I did.", "I used the simple past (went, ate, played …).", "I said how the day was."],
          model: "<p>Dear Ella,<br>Greetings from Brighton! Yesterday my family and I went to the seaside. First we walked along the pier. Then we ate fish and chips on the beach, and a seagull stole one of my chips! In the evening we played games in the arcade. It was a brilliant day!<br>See you soon, Jonas</p>" },
        2: { instr: "Write a blog post about your best day this summer (real or invented).", help: "Schreibe einen Blogeintrag über deinen besten Tag im Sommer (echt oder ausgedacht). Achte auf Absätze und Verbindungswörter.", minWords: 80,
          checklist: ["My post has a title and 3 paragraphs.", "I used first, then, after that, in the evening …", "I used at least 6 different verbs in the simple past.", "I wrote about my feelings."],
          phrases: ["The best part was …", "Unfortunately …", "I'll never forget …"] }
      } },

    { id: "S1", skill: "speaking", icon: "🗣️", title: "My last weekend", short: "Talk for one minute",
      levels: {
        1: { instr: "Tell your partner about your last weekend.", help: "Erzähle deinem Partner oder deiner Partnerin von deinem letzten Wochenende. Erst vorbereiten, dann frei sprechen.",
          prompt: "<p><b>Say:</b> where you were · who you were with · two things you did · how it was.</p>",
          prep: 60, rounds: [60, 45, 40], model: "S1model",
          phrases: ["Last weekend I …", "On Saturday / On Sunday …", "We went to … / We played …", "It was fun because …"],
          checklist: ["I spoke for the whole time.", "I used the simple past.", "I didn't read from my notes.", "My partner understood me."] },
        2: { instr: "Ask your partner about their weekend and react to the answers.", help: "Interviewe deinen Partner zu seinem Wochenende. Reagiere auf die Antworten und stelle Nachfragen.",
          prep: 60, rounds: [90, 60],
          phrases: ["What did you do on …?", "Did you …?", "Really? That sounds great!", "Oh no! What happened then?", "Who did you go with?"],
          checklist: ["I asked at least 4 questions with did.", "I reacted to the answers (Really? Cool!).", "I asked one follow-up question.", "We changed roles."] }
      } }
  ],

  cando: [
    { text: "I can talk about things that happened in the past.", stations: ["G1", "S1"] },
    { text: "I can understand a short text about a trip.", stations: ["R1"] },
    { text: "I can understand a conversation about a weekend.", stations: ["L1"] },
    { text: "I can write a postcard about a day out.", stations: ["W1"] },
    { text: "I can explain an English sign in German.", stations: ["M1"] }
  ],

  eggs: [{ station: "R1", word: "dinosaur", msg: "Rawr! Leo's dinosaur says hi." }],

  teacher: { notes: "<h3>Demo-Modul</h3><p>Zeigt alle Stationstypen der Engine. Eigene Texte, kein Lehrwerkinhalt. Simple past (regelmäßig, unregelmäßig, did/didn't), Seaside-Wortschatz.</p>" }
};
