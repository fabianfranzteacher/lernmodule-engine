const A = require("../engine/accepts.js");
const T = [
 ["spare time","spare time",{target:"en"},"ok"],
 ["Spare Time.","spare time",{target:"en"},"ok"],
 ["waitress","waiter/waitress",{target:"en"},"ok"],
 ["fidget","(to) fidget",{target:"en"},"ok"],
 ["to fidget","(to) fidget",{target:"en"},"ok"],
 ["color","colo(u)r",{target:"en"},"ok"],
 ["colour","colo(u)r",{target:"en"},"ok"],
 ["I can't go","I cannot go",{target:"en"},"ok"],
 ["she's gone","she has gone",{target:"en"},"ok"],
 ["patiense","patience",{target:"en"},"almost"],
 ["cat","dog",{target:"en"},"wrong"],
 ["Lehrerin","Lehrer/in",{target:"de"},"ok"],
 ["Lehrer","Lehrer/in",{target:"de"},"ok"],
 ["das Laufen","das Laufen",{target:"de"},"ok"],
 ["das laufen","das Laufen",{target:"de"},"almost"],
 ["Fussball","Fußball",{target:"de"},"almost"],
 ["Strasse","Straße",{target:"de"},"almost"],
 ["Hund","der Hund",{target:"de",article:true},"ok"],
 ["give up sth","give sth up/give up",{target:"en"},"ok"],
 ["","x",{target:"en"},"wrong"],
 ["seit","seid",{target:"de"},"wrong"],
 ["dass ich komme","das ich komme",{target:"de"},"wrong"],
 ["recieve","receive",{target:"en"},"almost"],
];
let bad=0; for (const [i,a,o,exp] of T){ const r=A.check(i,a,o); const got=r.ok?"ok":r.almost?"almost":"wrong"; if(got!==exp){bad++;console.log("FAIL",JSON.stringify(i),JSON.stringify(a),exp,"→",got,r.reason);} }
console.log(T.length-bad+"/"+T.length+" ok"); process.exit(bad?1:0);
