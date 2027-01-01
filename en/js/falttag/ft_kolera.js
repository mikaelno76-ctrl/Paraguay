/* Fälttåget – koleran i lägret, våren 1867 (ft_kolera.js). Ren logik utan skärm, går att
   köra i Node (test/kolera_test.js). Skärmen finns i ft_kolera_ui.js.

   En deckare där mördaren är vattnet. Lägret har fyra vattenplatser och tolv kompanier.
   En av platserna är förorenad, och det växlar från gång till gång vilken:
     B  tvättstenarna nedströms   – latrinen vid strandbrinken
     C  brunnen vid köket         – sjukhusets slaskgrop
     D  lagunen                   – latrinen vid lagunens kant
   Vadet uppströms (A) är alltid rent. Tre kompanier dricker av det dåliga vattnet. Ett fjärde
   hämtar där men kokar allt till maté och håller sig friskt, och ett av de sjuka kompanierna
   ligger långt bort och går dit ändå. Det är de två undantagen som löser gåtan.

   Varje dag har Capitana Gómez några frågor (K.fraga) och lägret två arbetslag (K.gor).
   K.natt räknar natten. Betyget är hur många som dör. */
(function (rot) {
'use strict';
var FT = rot.FT = rot.FT || {}, K = FT.Kolera = {};
function rng(a) { a = a >>> 0; return function () { a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
K.DAGAR = 10; K.STORLEK = 100; K.ARBETE = 2;
// Vattenplatserna. x, y i en karta som är 1000 × 1000.
K.PLATS = {
  A: { id: 'A', namn: 'The ford upstream', kort: 'the ford upstream', x: 300, y: 130, text: 'Clear, running water above the camp. It is the longest walk for most.' },
  B: { id: 'B', namn: 'The washing stones', kort: 'the washing stones downstream', x: 655, y: 560, text: 'Flat stones where the stream leaves the camp. Clothes are washed here, and buckets are filled here.' },
  C: { id: 'C', namn: 'The well by the kitchen', kort: 'the well by the kitchen', x: 262, y: 612, text: 'A dug well with a windlass, three fathoms deep. The cooks take all their water here.' },
  D: { id: 'D', namn: 'The lagoon', kort: 'the lagoon', x: 796, y: 272, text: 'Still water with water lilies. It is nearest for the companies in the east.' }
};
K.PLATSER = ['A', 'B', 'C', 'D'];
// Kompanierna: var de ligger, var de hämtar vatten och vart de går om platsen stängs.
var KOMP = [
  { id: 1, x: 105, y: 150, v: 'A', v2: 'C' }, { id: 2, x: 120, y: 330, v: 'A', v2: 'C' }, { id: 3, x: 480, y: 120, v: 'A', v2: 'D' },
  { id: 4, x: 560, y: 345, v: 'B', v2: 'D' }, { id: 5, x: 800, y: 470, v: 'B', v2: 'D' }, { id: 6, x: 520, y: 690, v: 'B', v2: 'C' },
  { id: 7, x: 420, y: 520, v: 'C', v2: 'B' }, { id: 8, x: 110, y: 720, v: 'C', v2: 'A' }, { id: 9, x: 330, y: 800, v: 'C', v2: 'B' },
  { id: 10, x: 660, y: 130, v: 'D', v2: 'A' }, { id: 11, x: 920, y: 420, v: 'D', v2: 'B' }, { id: 12, x: 700, y: 760, v: 'D', v2: 'B' }
];
// Den som går långt: ett kompani som ligger vid en annan plats men hämtar vid den dåliga
var LANGT = { B: [3, 9, 10], C: [2, 6, 1], D: [4, 3, 5] };
// Var boven ligger i varje fall, och var samma sak ligger annars (ofarligt)
K.ORSAK = { B: 'latrin1', C: 'sjukhus', D: 'latrin2' };
K.LAGE = {
  latrin1: { farlig: { x: 548, y: 452 }, ofarlig: { x: 232, y: 236 }, ny: { x: 462, y: 938 }, namn: 'The latrine by the stream', namnOfarlig: 'The western latrine' },
  latrin2: { farlig: { x: 752, y: 196 }, ofarlig: { x: 918, y: 612 }, ny: { x: 950, y: 925 }, namn: 'The latrine by the lagoon', namnOfarlig: 'The eastern latrine' },
  sjukhus: { farlig: { x: 196, y: 548 }, ofarlig: { x: 232, y: 452 }, ny: { x: 62, y: 520 }, namn: 'The hospital' }
};
// Var saken ligger just nu
K.var = function (G, sak) {
  var L = K.LAGE[sak], flyttad = sak === 'sjukhus' ? G.sjukhusFlyttat : G.latrin[sak === 'latrin1' ? 1 : 2];
  return flyttad ? L.ny : G.orsak === sak ? L.farlig : L.ofarlig;
};
K.sakText = function (G, sak) {
  var flyttad = sak === 'sjukhus' ? G.sjukhusFlyttat : G.latrin[sak === 'latrin1' ? 1 : 2], farlig = G.orsak === sak;
  if (sak === 'sjukhus') return flyttad ? 'The hospital stands on dry ground in the lee, and the slop pit is new.' : farlig ? 'The tents stand close by the well, so that the orderlies have water near at hand. The slop pit lies a few steps up the slope.' : 'The tents stand by themselves on a hill, a good way from the well and the stream.';
  if (flyttad) return 'A new pit in the thicket, far from all water. The old one is filled in with lime.';
  if (sak === 'latrin1') return farlig ? 'The pit lies on the bank, a little above the washing stones. When it rains it runs down into the stream.' : 'The pit lies in the thicket west of the stream, far from the water.';
  return farlig ? 'The pit lies in the reeds at the edge of the lagoon. The ground is boggy, and the water stands almost all the way up.' : 'The pit lies on dry ground east of the camp, far from both the stream and the lagoon.';
};
K.ORDNING = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th', '11th', '12th'];
K.kompNamn = function (id) { return K.ORDNING[id - 1] + ' Company'; };
var SERG = ['Benítez', 'Caballero', 'Duré', 'Insfrán', 'Ortigoza', 'Samaniego', 'Vera', 'Zarza', 'Ayala', 'Giménez', 'Rolón', 'Aquino'];
var PRAT = ['There is enough food, but it is the same every day: maize and dried meat.', 'We have re-dug the ditches round the tents, so no water stands here.', 'Half the company are boys from Villarrica. They have never been away from home before.',
  'The sergeant no longer lets us go barefoot to the latrine.', 'We sing in the evenings. It keeps our spirits up, says the corporal.', 'The horses drink before us in the mornings. They always have.',
  'We have not had fresh straw since March.', 'The priest was here yesterday and said prayers over the tents.'];

// ═════════ Ett nytt utbrott ═════════
// tek: { hygien, kokt, karantan }. fall: 'B' | 'C' | 'D' (annars slumpat)
K.nytt = function (seed, tek, fall) {
  var r = rng(seed || 1), G = { seed: seed || 1, tek: { hygien: !!(tek && tek.hygien), kokt: !!(tek && tek.kokt), karantan: !!(tek && tek.karantan) }, dag: 1, slut: false, journal: [], hint: {}, logg: [], rena: 0 };
  G.kalla = fall || ['B', 'C', 'D'][Math.floor(r() * 3)]; G.orsak = K.ORSAK[G.kalla]; G.smitta = 1;
  var bas = KOMP.filter(function (k) { return k.v === G.kalla; }), mate = bas[Math.floor(r() * 3)].id, langt = LANGT[G.kalla][Math.floor(r() * 3)], prat = PRAT.slice(), namn = SERG.slice();
  function dra(a) { return a.splice(Math.floor(r() * a.length), 1)[0]; }
  G.komp = KOMP.map(function (k) {
    var c = { id: k.id, x: k.x, y: k.y, v: k.id === langt ? G.kalla : k.v, v2: k.id === langt ? k.v : k.v2, hem: k.v, mate: k.id === mate, langt: k.id === langt, frisk: K.STORLEK, sjuk: 0, dod: 0, nya: 0, fragad: false, serg: dra(namn), prat: dra(prat) };
    return c;
  });
  G.mate = mate; G.langt = langt;
  G.plats = {}; K.PLATSER.forEach(function (p) { G.plats[p] = { vakt: false, kokas: false, staende: false }; });
  G.latrin = { 1: false, 2: false }; G.sjukhusFlyttat = false; G.tjara = 0; G.flytt = 0; G.flyttat = false;
  // De första dagarna, innan någon förde bok
  // Det började i ett enda kompani. De andra som dricker samma vatten har bara sina första fall,
  // och 2:a kompaniet, där sjukvårdarna sover, har några som inte har med vattnet att göra.
  // Ett kompani till har ett par sjuka av en slump: allt som ser ut som kolera är inte vattnets fel.
  var forst = bas.filter(function (k) { return k.id !== mate; })[Math.floor(r() * 2)].id, ovriga = G.komp.filter(function (c) { return c.v !== G.kalla && c.id !== 2; }), slump = ovriga[Math.floor(r() * ovriga.length)].id;
  G.komp.forEach(function (c) {
    var n = 0, d = 0;
    if (c.id === forst) { n = 9 + Math.floor(r() * 4); d = 3; } else if (c.v === G.kalla && !c.mate) { n = 2 + Math.floor(r() * 2); d = 1; } else if (c.id === 2) n = 4; else if (c.id === slump) n = 2; else if (c.mate) n = r() < 0.5 ? 1 : 0;
    c.sjuk = n; c.dod = d; c.frisk -= n + d; c.nya = n;
  });
  G.forst = forst;
  G.fragor = K.fragorPerDag(G); G.arbete = K.ARBETE;
  not(G, 'gomez', 'It began in ' + K.kompNamn(forst) + '. Now there are over twenty sick and five dead, in several companies in different parts of the camp. I have asked to keep a record of who falls ill.');
  not(G, 'lakare', 'It is miasma, bad air from the estero. Light tar barrels to windward, and the smoke will drive it away.');
  hintar(G);
  return G;
};
function not(G, vem, text) { G.journal.push({ dag: G.dag, vem: vem, text: text }); }
K.fragorPerDag = function (G) { return G.tek.hygien ? 3 : 2; };
// Den dag Gómez själv har räknat ut det och skriver det rakt ut
K.sagtDag = function (G) { return G.tek.kokt ? 5 : 7; };
K.komp = function (G, id) { return G.komp[id - 1]; };
// Var hämtar kompaniet sitt vatten just nu? Vaktas platsen går de till nästa.
K.hamtar = function (G, c) {
  if (G.flyttat) return 'A';
  if (!G.plats[c.v].vakt) return c.v;
  if (!G.plats[c.v2].vakt) return c.v2;
  var b = null, bd = 1e9; K.PLATSER.forEach(function (p) { if (G.plats[p].vakt) return; var d = Math.hypot(K.PLATS[p].x - c.x, K.PLATS[p].y - c.y); if (d < bd) { bd = d; b = p; } });
  return b;      // null: alla platser vaktas, och då smyger de till den närmaste ändå
};
K.kokas = function (G, p) { return !!(p && (G.plats[p].kokas || G.plats[p].staende)); };
// Är källan oskadliggjord för gott (inte bara kokad i dag)?
K.oskadlig = function (G) { return G.flyttat || G.smitta <= 0.01 || G.plats[G.kalla].vakt || G.plats[G.kalla].staende; };
K.summa = function (G) { var s = { frisk: 0, sjuk: 0, dod: 0, nya: 0 }; G.komp.forEach(function (c) { s.frisk += c.frisk; s.sjuk += c.sjuk; s.dod += c.dod; s.nya += c.nya; }); s.alla = s.frisk + s.sjuk + s.dod; return s; };

// ═════════ Capitana Gómez frågar ═════════
K.kanFraga = function (G, id) { var c = K.komp(G, id); return !G.slut && !G.flytt && G.fragor > 0 && !c.fragad; };
K.svar = function (G, c) {
  var p = K.PLATS[c.v], t = 'We fetch our water at ' + p.kort + '.';
  if (c.mate) t += ' But Sergeant ' + c.serg + ' says cold water is for horses. We drink maté, boiling hot, morning and evening. No tereré in his company.';
  else if (c.langt) t += ' It is further to walk than to ' + K.PLATS[c.hem].kort + ', but ' + (c.v === 'C' ? 'the well water is the coldest in the whole camp' : c.v === 'D' ? 'there is no queue there, and the water stands still and clear' : 'there one can wash one\'s shirt at the same time') + '.';
  else if (c.id === 2 && !G.sjukhusFlyttat) t += ' The medical orderlies sleep with us. Two of them have fallen ill themselves.';
  else if (c.prat) t += ' ' + c.prat;      // åtta repliker på tolv kompanier: resten säger bara var de hämtar vattnet
  return t;
};
K.fraga = function (G, id) {
  if (!K.kanFraga(G, id)) return null;
  var c = K.komp(G, id); c.fragad = true; G.fragor--; G.logg.push({ dag: G.dag, typ: 'fraga', id: id });
  return K.svar(G, c);
};
// Gómez bok: det hon vet om de utfrågade kompanierna, plats för plats
K.bok = function (G) {
  return K.PLATSER.map(function (p) { return { plats: p, komp: G.komp.filter(function (c) { return c.fragad && c.v === p; }).map(function (c) { return { id: c.id, sjuka: c.sjuk + c.dod, mate: c.mate }; }) }; });
};

// ═════════ Arbetslagen ═════════
K.ATGARD = {
  vakt: { namn: 'Post guards', kostar: 1, text: 'Nobody may fetch water here. Those who usually do must go to another place.' },
  vaktbort: { namn: 'Withdraw the guards', kostar: 0, text: 'The place is opened again.' },
  koka: { namn: 'Boil the water from here today', kostar: 1, text: 'A working party cuts wood and boils all the water fetched here today.' },
  latrin: { namn: 'Dig a new latrine further away', kostar: 1, text: 'The old pit is filled in with lime and earth.' },
  sjukhus: { namn: 'Move the hospital', kostar: 2, text: 'The tents, the sick and the slop pit are moved to dry ground in the lee. It takes both working parties.' },
  tjara: { namn: 'Light tar barrels', kostar: 1, text: 'The chief physician\'s advice: the smoke is to drive away the bad air.' },
  flytta: { namn: 'Move the whole camp', kostar: 2, text: 'The whole camp is struck and pitched on new ground upstream. It takes two days, and the sick suffer from the move.' }
};
K.kan = function (G, a, mal) {
  var A = K.ATGARD[a]; if (!A || G.slut || G.flytt) return false;
  if (G.arbete < A.kostar) return false;
  if (a === 'vakt') return !!G.plats[mal] && !G.plats[mal].vakt && !G.flyttat;
  if (a === 'vaktbort') return !!G.plats[mal] && G.plats[mal].vakt;
  if (a === 'koka') return !!G.plats[mal] && !G.plats[mal].kokas && !G.plats[mal].staende && !G.plats[mal].vakt && !G.flyttat;
  if (a === 'latrin') return (mal === 1 || mal === 2) && !G.latrin[mal] && !G.flyttat;
  if (a === 'sjukhus') return !G.sjukhusFlyttat && !G.flyttat;
  if (a === 'flytta') return !G.flyttat && G.arbete >= K.ARBETE;
  return true;
};
K.gor = function (G, a, mal) {
  if (!K.kan(G, a, mal)) return null;
  var A = K.ATGARD[a], t = ''; G.arbete -= A.kostar; G.logg.push({ dag: G.dag, typ: a, mal: mal });
  if (a === 'vakt') { G.plats[mal].vakt = true; G.plats[mal].kokas = false; t = 'Guards with bayonets stand at ' + K.PLATS[mal].kort + '. Those who usually fetch water there must go to another place.'; }
  else if (a === 'vaktbort') { G.plats[mal].vakt = false; t = 'The guards at ' + K.PLATS[mal].kort + ' are withdrawn.'; }
  else if (a === 'koka') { if (G.tek.kokt) { G.plats[mal].staende = true; t = 'Boiling kettles and sand filters are set up at ' + K.PLATS[mal].kort + '. From now on all water fetched there is boiled.'; } else { G.plats[mal].kokas = true; t = 'All water from ' + K.PLATS[mal].kort + ' is boiled today. Tomorrow fresh wood and a new working party will be needed.'; } }
  else if (a === 'latrin') { G.latrin[mal] = true; t = (G.orsak === 'latrin' + mal ? K.LAGE['latrin' + mal].namn : K.LAGE['latrin' + mal].namnOfarlig) + ' is filled in with lime, and a new one is dug in the thicket far from the water.'; }
  else if (a === 'sjukhus') { G.sjukhusFlyttat = true; t = 'The hospital is moved to dry ground in the lee, and the old slop pit is filled in.'; }
  else if (a === 'tjara') { G.tjara++; t = 'The tar barrels burn to windward. The smoke lies heavy over the tents, and the chief physician is satisfied.'; }
  else if (a === 'flytta') { G.flytt = 2; G.arbete = 0; G.fragor = 0; t = 'The order goes out: the camp is to be struck. It takes two days to get everything, and everyone, over to new ground upstream.'; }
  return t;
};

// ═════════ Natten ═════════
function hintar(G) {
  var t = G.tek, d = G.dag, k = G.komp, sjuka = k.filter(function (c) { return c.v === G.kalla && !c.mate; }), m = K.komp(G, G.mate);
  if (!G.hint.h1 && d >= (t.hygien ? 2 : 4)) {
    // två grannar: ett sjukt kompani och ett friskt som ligger nära
    var par = null, bd = 1e9; sjuka.forEach(function (s) { k.forEach(function (f) { if (f.v === G.kalla || f.sjuk + f.dod > 3) return; var dd = Math.hypot(s.x - f.x, s.y - f.y); if (dd < bd) { bd = dd; par = [s, f]; } }); });
    if (par) { G.hint.h1 = true; not(G, 'gomez', 'If it were the air, neighbours would fall ill at the same time. But ' + K.kompNamn(par[1].id) + ' lies within hailing distance of ' + K.kompNamn(par[0].id) + ', breathes the same air and has hardly any sick.'); }
  }
  if (!G.hint.h2 && d >= (t.kokt ? 3 : 5)) { G.hint.h2 = true; not(G, 'gomez', K.kompNamn(m.id).replace(/^./, function (x) { return x.toUpperCase(); }) + ' is healthy, though they fetch their water at the same place as the sickest. Their sergeant allows only boiling hot maté. That water has been boiled.'); }
  if (!G.hint.h3 && d >= K.sagtDag(G)) {
    var nya = 0, av = 0; k.forEach(function (c) { nya += c.nya; if (c.v === G.kalla || K.hamtar(G, c) === G.kalla) av += c.nya; });
    G.hint.h3 = true; not(G, 'gomez', 'I have asked every single new patient where he fetches his water. ' + (nya > 0 ? av + ' of ' + nya : 'Nearly all') + ' give the same answer: ' + K.PLATS[G.kalla].kort + '. It is not the air. It is the water.');
  }
}
K.natt = function (G) {
  if (G.slut) return null;
  var r = rng(G.seed * 7919 + G.dag * 104729), t = G.tek, rap = { dag: G.dag, nya: 0, doda: 0, friska: 0, rader: [] }, flyttar = G.flytt > 0;
  function ant(n, p) { var x = n * p * (0.7 + 0.6 * r()), h = Math.floor(x); return Math.min(n, h + (r() < x - h ? 1 : 0)); }
  // boven: en flyttad latrin eller ett flyttat sjukhus slutar förorena. Vattnet behöver en natt på sig att klarna.
  var borta = (G.orsak === 'latrin1' && G.latrin[1]) || (G.orsak === 'latrin2' && G.latrin[2]) || (G.orsak === 'sjukhus' && G.sjukhusFlyttat);
  if (borta) G.smitta = G.smitta > 0.5 ? 0.3 : 0;
  G.komp.forEach(function (c) {
    var p = K.hamtar(G, c), smyger = p == null; if (smyger) p = c.v;
    var e = 0; if (p === G.kalla && G.smitta > 0.01) e = 0.085 * G.smitta * (c.mate ? 0.05 : 1) * (K.kokas(G, p) ? 0.08 : 1);
    var sek = 0.0015 + 0.03 * c.sjuk / K.STORLEK; if (c.id === 2 && !G.sjukhusFlyttat && !G.flyttat) sek += 0.01;
    if (t.hygien) sek *= 0.7; if (t.karantan) sek *= 0.4;
    var d = (t.karantan ? 0.15 : 0.2) * (flyttar ? 1.5 : 1), dod = ant(c.sjuk, d), frisk = ant(c.sjuk - dod, 0.22), nya = ant(c.frisk, e + sek);
    c.sjuk += nya - dod - frisk; c.dod += dod; c.frisk += frisk - nya; c.nya = nya;
    rap.nya += nya; rap.doda += dod; rap.friska += frisk;
  });
  G.kokSist = K.kokas(G, G.kalla);
  K.PLATSER.forEach(function (p) { G.plats[p].kokas = false; });
  if (G.flytt > 0) { G.flytt--; if (G.flytt === 0) { G.flyttat = true; rap.rader.push('The camp stands on new ground upstream. All water is now taken above the old tents.'); } }
  if (G.tjara && G.dag === G.logg.filter(function (l) { return l.typ === 'tjara'; })[0].dag) not(G, 'gomez', 'The tar barrels burned all night. As many fell ill as before.');
  G.rena = K.oskadlig(G) ? G.rena + 1 : 0;
  G.dag++; G.fragor = G.flytt ? 0 : K.fragorPerDag(G); G.arbete = G.flytt ? 0 : K.ARBETE;
  var s = K.summa(G);
  // slut: tio dagar, eller två rena nätter och bara ett fåtal nya sjuka
  if (G.dag > K.DAGAR || (G.rena >= 2 && rap.nya <= 3)) { G.slut = true; K.ebba(G); }
  else hintar(G);
  rap.summa = s; G.senast = rap;
  return rap;
};
// När utbrottet är över: de som redan är sjuka dör eller blir friska. Är källan kvar fortsätter det en vecka till.
K.ebba = function (G) {
  var r = rng(G.seed * 31 + 5), kvar = !K.oskadlig(G) && !G.kokSist, t = G.tek;
  G.komp.forEach(function (c) {
    if (kvar && K.hamtar(G, c) === G.kalla && !c.mate) { var mer = Math.round(c.frisk * 0.3 * (0.8 + 0.4 * r())); c.frisk -= mer; c.sjuk += mer; }
    var dod = Math.round(c.sjuk * (t.karantan ? 0.38 : 0.47) * (0.85 + 0.3 * r())); c.dod += dod; c.frisk += c.sjuk - dod; c.sjuk = 0;
  });
};
K.GRANS = { lysande: 45, seger: 70, taktisk: 110 };      // högst så många döda
K.betyg = function (G) {
  var s = K.summa(G), d = s.dod, g = d <= K.GRANS.lysande ? 'lysande' : d <= K.GRANS.seger ? 'seger' : d <= K.GRANS.taktisk ? 'taktisk' : 'nederlag';
  // löst: spelaren har gett sig på rätt vatten (vakter, kokning eller boven själv), eller så har Gómez hunnit räkna ut det.
  // sjalv: spelaren gjorde det innan hon skrev det rakt ut.
  var mot = G.logg.filter(function (l) { return ((l.typ === 'vakt' || l.typ === 'koka') && l.mal === G.kalla) || (l.typ === 'latrin' && G.orsak === 'latrin' + l.mal) || (l.typ === 'sjukhus' && G.orsak === 'sjukhus'); });
  var hintDag = K.sagtDag(G);
  return { grad: g, doda: d, lever: s.alla - d, alla: s.alla, lost: mot.length > 0 || !!G.hint.h3, sjalv: mot.some(function (l) { return l.dag < hintDag; }), dag: mot.length ? mot[0].dag : null };
};
if (typeof module !== 'undefined' && module.exports) module.exports = K;
})(typeof window !== 'undefined' ? window : globalThis);
