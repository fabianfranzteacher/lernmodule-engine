/* ===== Lernmodule-Engine · skins.js =====
   Ein Skin = Farben + Schrift + Emblem (SVG) + Wörter der Spielwelt (Stempel, Ränge, Easter-Egg-Text).
   Eigener Skin im Modul: MODULE.skin = {base:"harbour", colors:{accent:"#..."}, words:{...}}.
   "plain" ist der sachliche Skin für ernste Module (z. B. Abiturvorbereitung). */
(function (root) {
  "use strict";
  var E = {
    harbour: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><circle cx="50" cy="22" r="8"/><path d="M50 30v52M30 46h40M18 62c4 18 20 26 32 26s28-8 32-26"/><path d="M18 62l-8 6M82 62l8 6"/></svg>',
    lab: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M38 10h24M42 10v26L18 80a8 8 0 0 0 7 12h50a8 8 0 0 0 7-12L58 36V10"/><path d="M28 64h44"/><circle cx="44" cy="74" r="3"/><circle cx="58" cy="78" r="2"/></svg>',
    city: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round"><rect x="14" y="40" width="22" height="48"/><rect x="40" y="14" width="22" height="74"/><rect x="66" y="30" width="22" height="58"/><path d="M47 26h8M47 38h8M47 50h8M47 62h8M21 52h8M21 64h8M73 42h8M73 54h8M73 66h8" stroke-linecap="round"/></svg>',
    studio: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round"><rect x="12" y="40" width="76" height="46" rx="4"/><path d="M12 40l8-22 72 0-8 22M32 18l-8 22M52 18l-8 22M72 18l-8 22"/><circle cx="50" cy="63" r="10"/></svg>',
    forest: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M50 10L24 52h14L20 78h60L62 52h14z"/><path d="M50 78v14"/></svg>',
    space: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M50 10c14 12 18 30 14 52H36c-4-22 0-40 14-52z"/><circle cx="50" cy="38" r="7"/><path d="M36 62l-12 14h16M64 62l12 14H60M44 82h12"/></svg>',
    plain: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"><path d="M20 20h60v60H20z"/><path d="M32 40h36M32 52h36M32 64h22"/></svg>',
    retro: '<svg viewBox="0 0 100 100" fill="currentColor"><path d="M30 20h10v10H30zM60 20h10v10H60zM20 30h60v10H20zM10 40h80v20H10zM20 60h10v10H20zM70 60h10v10H70zM30 70h10v10H30zM60 70h10v10H60z"/></svg>'
  };
  var SKINS = {
    harbour: { label: "Harbour", emblem: E.harbour,
      colors: { bg: "#eef3f4", surface: "#ffffff", ink: "#132530", muted: "#536570", line: "#cfdcdf", accent: "#14566b", accentInk: "#ffffff", accent2: "#f0a33a" },
      pattern: "radial-gradient(circle at 1px 1px, rgba(20,86,107,.08) 1px, transparent 0) 0 0/22px 22px",
      words: { en: { stamps: ["", "Deckhand", "Navigator", "Captain"], ranks: ["Landlubber", "Deckhand", "Sailor", "Navigator", "First Mate", "Captain"], boss: "Storm warning", arcade: "Knot race", egg: "Ahoy! You found the lighthouse." },
               de: { stamps: ["", "Matrose", "Navigatorin", "Kapitän"], ranks: ["Landratte", "Matrose", "Seefahrerin", "Navigator", "Erster Offizier", "Kapitänin"], boss: "Sturmwarnung", arcade: "Knotenrennen", egg: "Ahoi! Du hast den Leuchtturm gefunden." } } },
    lab: { label: "Lab", emblem: E.lab,
      colors: { bg: "#f2f0f7", surface: "#ffffff", ink: "#221c33", muted: "#615a75", line: "#dcd6ea", accent: "#5a3fa0", accentInk: "#ffffff", accent2: "#2fbf9a" },
      pattern: "linear-gradient(rgba(90,63,160,.05) 1px,transparent 1px) 0 0/100% 26px",
      words: { en: { stamps: ["", "Trainee", "Researcher", "Professor"], ranks: ["Visitor", "Trainee", "Assistant", "Researcher", "Lead scientist", "Nobel nominee"], boss: "The big experiment", arcade: "Reaction test", egg: "Eureka! Secret formula found." },
               de: { stamps: ["", "Praktikant", "Forscherin", "Professor"], ranks: ["Gast", "Praktikantin", "Assistent", "Forscherin", "Laborleitung", "Nobelpreis-Kandidat"], boss: "Das große Experiment", arcade: "Reaktionstest", egg: "Heureka! Geheimformel gefunden." } } },
    city: { label: "City", emblem: E.city,
      colors: { bg: "#f1f1ef", surface: "#ffffff", ink: "#1b1d22", muted: "#5d616b", line: "#d8d8d3", accent: "#c2412d", accentInk: "#ffffff", accent2: "#f2c230" },
      pattern: "linear-gradient(90deg,rgba(0,0,0,.035) 1px,transparent 1px) 0 0/40px 100%",
      words: { en: { stamps: ["", "Tourist", "Local", "Insider"], ranks: ["New in town", "Tourist", "Explorer", "Local", "Insider", "City legend"], boss: "Rush hour", arcade: "Last train", egg: "You found the secret rooftop." },
               de: { stamps: ["", "Tourist", "Kiezkennerin", "Insider"], ranks: ["Neu in der Stadt", "Touristin", "Entdecker", "Kiezkennerin", "Insider", "Stadtlegende"], boss: "Rushhour", arcade: "Letzte Bahn", egg: "Du hast die geheime Dachterrasse gefunden." } } },
    studio: { label: "Studio", emblem: E.studio,
      colors: { bg: "#16161c", surface: "#22222b", ink: "#f2f0ea", muted: "#a9a6b5", line: "#3a3a47", accent: "#e8b44a", accentInk: "#1a1a1a", accent2: "#ef5d6c" },
      pattern: "radial-gradient(circle at 50% -20%, rgba(232,180,74,.12), transparent 60%)",
      words: { en: { stamps: ["", "Extra", "Co-star", "Star"], ranks: ["Audience", "Extra", "Stand-in", "Co-star", "Lead", "Legend"], boss: "Premiere night", arcade: "Quick take", egg: "Cut! You found the director's chair." },
               de: { stamps: ["", "Statist", "Nebenrolle", "Star"], ranks: ["Publikum", "Statistin", "Double", "Nebenrolle", "Hauptrolle", "Legende"], boss: "Premierennacht", arcade: "Schnelle Klappe", egg: "Klappe! Du hast den Regiestuhl gefunden." } } },
    forest: { label: "Expedition", emblem: E.forest,
      colors: { bg: "#eef1e8", surface: "#fffef9", ink: "#1e2a1c", muted: "#5a6656", line: "#d3dbc8", accent: "#2f5d3a", accentInk: "#ffffff", accent2: "#d98b2b" },
      pattern: "radial-gradient(ellipse at 0 100%, rgba(47,93,58,.10), transparent 50%)",
      words: { en: { stamps: ["", "Scout", "Ranger", "Explorer"], ranks: ["Hiker", "Scout", "Tracker", "Ranger", "Guide", "Explorer"], boss: "Summit day", arcade: "Trail run", egg: "A fox says hi. You found the hidden trail." },
               de: { stamps: ["", "Späher", "Rangerin", "Entdecker"], ranks: ["Wanderin", "Späher", "Fährtenleserin", "Ranger", "Bergführerin", "Entdecker"], boss: "Gipfeltag", arcade: "Pfadlauf", egg: "Ein Fuchs grüßt. Du hast den geheimen Pfad gefunden." } } },
    space: { label: "Mission", emblem: E.space,
      colors: { bg: "#0f1424", surface: "#18203a", ink: "#eef1fb", muted: "#a2abc9", line: "#2c375c", accent: "#5ab0ff", accentInk: "#0b1020", accent2: "#ffcf5c" },
      pattern: "radial-gradient(1px 1px at 20px 30px,#fff8,transparent),radial-gradient(1px 1px at 120px 80px,#fff6,transparent),radial-gradient(1px 1px at 200px 160px,#fff5,transparent) 0 0/240px 200px",
      words: { en: { stamps: ["", "Cadet", "Pilot", "Commander"], ranks: ["Ground crew", "Cadet", "Pilot", "Navigator", "Commander", "Star admiral"], boss: "Re-entry", arcade: "Asteroid dash", egg: "Signal received from a friendly planet." },
               de: { stamps: ["", "Kadett", "Pilotin", "Kommandant"], ranks: ["Bodencrew", "Kadettin", "Pilot", "Navigatorin", "Kommandant", "Sternenadmiralin"], boss: "Wiedereintritt", arcade: "Asteroidenflug", egg: "Signal von einem freundlichen Planeten empfangen." } } },
    plain: { label: "Plain", emblem: E.plain,
      colors: { bg: "#f5f5f3", surface: "#ffffff", ink: "#1c1c1c", muted: "#5f5f5f", line: "#dadad6", accent: "#23395b", accentInk: "#ffffff", accent2: "#b08a2e" },
      pattern: "none",
      words: { en: { stamps: ["", "Basic", "Secure", "Advanced"], ranks: ["Start", "Basic", "Developing", "Secure", "Advanced", "Expert"], boss: "Final review", arcade: "Speed round", egg: "Well spotted." },
               de: { stamps: ["", "Basis", "Sicher", "Vertieft"], ranks: ["Start", "Basis", "Aufbau", "Sicher", "Vertieft", "Expertise"], boss: "Abschlussprüfung", arcade: "Schnellrunde", egg: "Gut entdeckt." } } },
    retro: { label: "Retro", emblem: E.retro, hidden: true,
      colors: { bg: "#0b0b0b", surface: "#141414", ink: "#7CFF7C", muted: "#4cb84c", line: "#1f4d1f", accent: "#7CFF7C", accentInk: "#0b0b0b", accent2: "#ff5bd1" },
      pattern: "repeating-linear-gradient(0deg,rgba(124,255,124,.05) 0 1px,transparent 1px 3px)",
      font: { head: "'Courier New',monospace", body: "'Courier New',monospace" },
      words: { en: { stamps: ["", "1UP", "HI-SCORE", "LEGEND"], ranks: ["Player 1", "Rookie", "Pro", "Elite", "Master", "Legend"], boss: "Final boss", arcade: "Arcade", egg: "↑↑↓↓←→←→BA – Retro mode unlocked!" },
               de: { stamps: ["", "1UP", "HIGHSCORE", "LEGENDE"], ranks: ["Spieler 1", "Neuling", "Profi", "Elite", "Meisterin", "Legende"], boss: "Endgegner", arcade: "Arcade", egg: "↑↑↓↓←→←→BA – Retro-Modus freigeschaltet!" } } }
  };
  function resolve(cfg, lang) {
    cfg = cfg || {}; if (typeof cfg === "string") cfg = { base: cfg };
    var b = SKINS[cfg.base] || SKINS.harbour, w = Object.assign({}, b.words[lang] || b.words.en, (cfg.words || {}));
    return { key: cfg.base || "harbour", label: cfg.label || b.label, emblem: cfg.emblem || b.emblem,
      colors: Object.assign({}, b.colors, cfg.colors || {}), pattern: cfg.pattern || b.pattern, font: cfg.font || b.font, words: w };
  }
  function apply(skin) {
    var r = document.documentElement.style, c = skin.colors;
    r.setProperty("--bg", c.bg); r.setProperty("--surface", c.surface); r.setProperty("--ink", c.ink); r.setProperty("--muted", c.muted);
    r.setProperty("--line", c.line); r.setProperty("--accent", c.accent); r.setProperty("--accent-ink", c.accentInk); r.setProperty("--accent2", c.accent2);
    r.setProperty("--pattern", skin.pattern || "none");
    if (skin.font) { r.setProperty("--font-head", skin.font.head); r.setProperty("--font-body", skin.font.body); }
    else { r.removeProperty("--font-head"); r.removeProperty("--font-body"); }
    var dark = /^#(0|1|2)/.test(c.bg);
    r.setProperty("--ok", dark ? "#5fd38d" : "#1e7a46"); r.setProperty("--bad", dark ? "#ff7a70" : "#b3261e"); r.setProperty("--almost", dark ? "#ffc857" : "#9a6700");
    r.setProperty("--field", dark ? "#0f1017" : "#ffffff");
    document.body.classList.toggle("dark", dark);
  }
  root.LMSkins = { list: SKINS, resolve: resolve, apply: apply };
})(this);
