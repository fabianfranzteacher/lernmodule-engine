/* ===== Lernmodule-Engine · accepts.js =====
   Antwortprüfung für Englisch und Deutsch. Reine Funktionen, keine DOM-Abhängigkeit.
   check(input, answers, opt) → {ok, almost, reason}
     answers : String oder Array. Schreibweisen in Lösungen:
               "spare time"            exakte Lösung
               "waiter/waitress"       Alternativen per Schrägstrich (ganzes Wort)
               "(to) fidget"           optionaler Teil in Klammern mit Leerzeichen
               "colo(u)r"              optionaler Wortteil (Klammer am Wort)
               "sb/sth", "jdn/etw"     Platzhalter dürfen fehlen
     opt.target : "en" | "de"  Sprache der erwarteten Antwort
     opt.strict : Groß-/Kleinschreibung und Umlaute zählen (Standard: true bei target "de")
     opt.article: Artikel darf fehlen (Standard: true bei Wortschatz DE-Antworten in EN-Modulen)
   Regeln:
     - Zeichensetzung, doppelte Leerzeichen und typografische Apostrophe werden ignoriert.
     - Englische Kurzformen gelten wie Langformen (can't = cannot).
     - "Fast richtig" (1 Zeichen Abstand ab 4 Zeichen, nur Groß/klein, nur ae statt ä)
       wird nie als richtig gewertet, sondern bekommt einen zweiten Versuch mit Hinweis.
*/
(function (root) {
  "use strict";

  function base(s) {
    return String(s == null ? "" : s).normalize("NFC")
      .replace(/[’‘´`ʼ]/g, "'")
      .replace(/[«»“”„"]/g, " ")
      .replace(/\s*'\s*/g, "'")
      .replace(/\s*\/\s*/g, "/")
      .replace(/\s+[-–—]\s+/g, " ")
      .replace(/[.!?;:,…]/g, " ")
      .replace(/\s+/g, " ").trim();
  }
  function lower(s) { return s.toLowerCase(); }
  function deUml(s) { return s.replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/Ä/g, "Ae").replace(/Ö/g, "Oe").replace(/Ü/g, "Ue").replace(/ß/g, "ss"); }

  var PH = /^(sb|sth|so|someone|something|s\.o\.|s\.th\.|jdn|jdm|jds|jmd|jmdn|jmdm|etw|etwas|jemand|jemanden|jemandem)(\/(sb|sth|jdn|jdm|jds|etw))*$/i;
  function stripPH(s) { return s.split(" ").filter(function (w) { return !PH.test(w); }).join(" "); }

  var ART = /^(der|die|das|den|dem|des|ein|eine|einen|einem|the|a|an|to) /i;
  function dropArt(s) { return s.replace(ART, ""); }

  // optionaler Wortteil: colo(u)r → colour, color
  function expandGlued(s) {
    var out = [s];
    for (var g = 0; g < 6; g++) {
      var next = [], changed = false;
      out.forEach(function (t) {
        var m = t.match(/([A-Za-zÀ-ÿ])\(([^()\s]*)\)|\(([^()\s]*)\)([A-Za-zÀ-ÿ])/);
        if (m) {
          var full = m[0], inner = m[2] != null ? m[2] : m[3];
          next.push(t.replace(full, full.replace("(" + inner + ")", inner)));
          next.push(t.replace(full, full.replace("(" + inner + ")", "")));
          changed = true;
        } else next.push(t);
      });
      out = next; if (!changed) break;
    }
    return out;
  }
  // optionaler Teil: "(to) fidget" → "to fidget", "fidget"
  function expandParens(s, d) {
    d = d || 0;
    var m = s.match(/\(([^()]*)\)/);
    if (!m || d > 4) return [s.replace(/[()]/g, " ").replace(/\s+/g, " ").trim()];
    var pre = s.slice(0, m.index), post = s.slice(m.index + m[0].length);
    return expandParens(pre + " " + m[1] + " " + post, d + 1).concat(expandParens(pre + " " + post, d + 1));
  }
  // Schrägstrich-Alternativen je Wort: "waiter/waitress" ; "Lehrer/in" → Lehrer, Lehrerin
  function expandSlashes(s) {
    var combos = [""];
    s.split(" ").forEach(function (tok) {
      var alts = [tok];
      if (tok.indexOf("/") > 0) {
        var p = tok.split("/").filter(Boolean); alts = [];
        p.forEach(function (a, i) {
          if (i > 0 && /^-?[a-zäöüß]{1,3}$/.test(a) && a.length <= 3 && !/^(the|a|an|der|die|das)$/.test(a)) alts.push(p[0] + a.replace(/^-/, ""));
          else alts.push(a);
        });
        if (alts.indexOf(p[0]) < 0) alts.unshift(p[0]);
      }
      var next = [];
      combos.forEach(function (c) { alts.forEach(function (a) { if (next.length < 64) next.push(c ? c + " " + a : a); }); });
      combos = next;
    });
    return combos;
  }
  // englische Kurzformen → Langformen
  function engLong(s) {
    return s.replace(/\bwon't\b/gi, "will not").replace(/\bshan't\b/gi, "shall not").replace(/\bcan't\b/gi, "cannot")
      .replace(/\bain't\b/gi, "is not").replace(/n't\b/gi, " not").replace(/'re\b/gi, " are").replace(/'ve\b/gi, " have")
      .replace(/'ll\b/gi, " will").replace(/\bi'm\b/gi, "i am").replace(/\bcan not\b/gi, "cannot");
  }
  function engForms(s) {
    var out = [s, engLong(s)];
    // 's → is / has ; 'd → would / had
    [[/'s\b/, [" is", " has"]], [/'d\b/, [" would", " had"]]].forEach(function (r) {
      out.slice().forEach(function (t) { if (r[0].test(t)) r[1].forEach(function (x) { out.push(t.replace(r[0], x)); }); });
    });
    return out;
  }

  function answerKeys(ans, o) {
    var out = {};
    function add(x) { x = x.replace(/\s+/g, " ").trim(); if (x) out[x] = 1; }
    expandGlued(base(ans)).forEach(function (g) {
      expandParens(g).forEach(function (p) {
        [p].concat(expandSlashes(p), p.split("/")).forEach(function (e) {
          var forms = o.target === "en" ? engForms(e) : [e];
          forms.forEach(function (f) {
            add(f); add(stripPH(f));
            if (o.article) { add(dropArt(f)); add(dropArt(stripPH(f))); }
          });
        });
      });
    });
    return Object.keys(out);
  }
  function inputKeys(inp, o) {
    var b = base(inp), out = {};
    var forms = o.target === "en" ? engForms(b) : [b];
    forms.forEach(function (f) { out[f] = 1; out[stripPH(f)] = 1; if (o.article) { out[dropArt(f)] = 1; } });
    return Object.keys(out).filter(Boolean);
  }
  function lev(a, b) {
    if (Math.abs(a.length - b.length) > 2) return 9;
    var d = []; for (var i = 0; i <= a.length; i++) { d[i] = [i]; }
    for (var j = 1; j <= b.length; j++) d[0][j] = j;
    for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++)
    {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1); // Buchstabendreher
    }
    return d[a.length][b.length];
  }

  /* Echte Wörter, deren Verwechslung selbst der Lerngegenstand ist → nie „fast richtig“ */
  var PAIRS = ["das|dass", "seit|seid", "wider|wieder", "viel|fiel", "tod|tot", "man|mann", "wahr|war", "mal|mahl",
    "their|there", "your|you're", "its|it's", "than|then", "lose|loose", "were|where", "quiet|quite", "advice|advise", "affect|effect"];
  function minimalPair(a, b) {
    var x = lower(a).split(" "), y = lower(b).split(" ");
    if (x.length !== y.length) return false;
    for (var i = 0; i < x.length; i++) if (x[i] !== y[i]) {
      var p1 = x[i] + "|" + y[i], p2 = y[i] + "|" + x[i];
      if (PAIRS.indexOf(p1) >= 0 || PAIRS.indexOf(p2) >= 0) return true;
    }
    return false;
  }

  function check(input, answers, opt) {
    opt = opt || {};
    var o = { target: opt.target || "en", strict: opt.strict != null ? opt.strict : opt.target === "de", article: !!opt.article };
    var list = Array.isArray(answers) ? answers : [answers];
    if (!base(input)) return { ok: false, almost: false, reason: "empty" };
    var ins = inputKeys(input, o), keys = [];
    list.forEach(function (a) { keys = keys.concat(answerKeys(a, o)); });
    var eq = o.strict ? function (a, b) { return a === b; } : function (a, b) { return lower(a) === lower(b); };
    var i, k;
    for (i = 0; i < ins.length; i++) for (k = 0; k < keys.length; k++) if (eq(ins[i], keys[k])) return { ok: true, almost: false, reason: "ok" };
    // Fast richtig – nie als richtig gewertet
    for (i = 0; i < ins.length; i++) for (k = 0; k < keys.length; k++) {
      var a = ins[i], b = keys[k];
      if (lower(a) === lower(b)) return { ok: false, almost: true, reason: "case" };
      if (lower(deUml(a)) === lower(deUml(b))) return { ok: false, almost: true, reason: "umlaut" };
      if (b.length >= 4 && lev(lower(a), lower(b)) <= 1 && !minimalPair(a, b)) return { ok: false, almost: true, reason: "typo" };
    }
    return { ok: false, almost: false, reason: "wrong" };
  }

  /* Struktur-Indikatoren für freie Texte (nicht bewertet, nur Lehrkraft-Info im PDF) */
  function indicators(text, list) {
    var t = String(text || "");
    return (list || []).map(function (ind) {
      var re; try { re = new RegExp(ind.re, "gi"); } catch (e) { return { label: ind.label, n: 0 }; }
      var m = t.match(re); return { label: ind.label, n: m ? m.length : 0 };
    });
  }
  function wordCount(t) { return (String(t || "").match(/[A-Za-zÀ-ÿ0-9'’-]*[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ0-9'’-]*/g) || []).length; }

  var API = { check: check, base: base, answerKeys: answerKeys, indicators: indicators, wordCount: wordCount, _lev: lev };
  if (typeof module !== "undefined" && module.exports) module.exports = API; else root.LMAccepts = API;
})(this);
