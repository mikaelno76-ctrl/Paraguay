/* Koleran: logiken utan skärm. node test/kolera_test.js
   Olika sätt att sköta lägret spelas tusentals gånger, så att betygsgränserna går att lita på. */
var path = require('path'), K = require(path.join(__dirname, '..', 'js', 'falttag', 'ft_kolera.js'));
var fel = 0;
function koll(namn, ok, info) { console.log((ok ? '  ok   ' : '  FEL  ') + namn + (info ? '  (' + info + ')' : '')); if (!ok) fel++; }
function spela(seed, tek, fall, plan) { var G = K.nytt(seed, tek, fall), v = 0; while (!G.slut && v++ < 20) { plan(G); K.natt(G); } return G; }
function mot(G, a) { if (a === 'vakt') K.gor(G, 'vakt', G.kalla); else if (a === 'koka') K.gor(G, 'koka', G.kalla); else if (a === 'orsak') { if (G.orsak === 'sjukhus') K.gor(G, 'sjukhus'); else K.gor(G, 'latrin', G.orsak === 'latrin1' ? 1 : 2); } }
var PLAN = {
  'ingenting': function () {},
  'bara tjärtunnor': function (G) { K.gor(G, 'tjara'); },
  'vakter dag 1': function (G) { if (G.dag === 1) mot(G, 'vakt'); },
  'vakter dag 2': function (G) { if (G.dag === 2) mot(G, 'vakt'); },
  'vakter dag 3': function (G) { if (G.dag === 3) mot(G, 'vakt'); },
  'vakter dag 4': function (G) { if (G.dag === 4) mot(G, 'vakt'); },
  'vakter dag 5': function (G) { if (G.dag === 5) mot(G, 'vakt'); },
  'vakter dag 7': function (G) { if (G.dag === 7) mot(G, 'vakt'); },
  'kokar från dag 3': function (G) { if (G.dag >= 3) mot(G, 'koka'); },
  'boven dag 3': function (G) { if (G.dag === 3) mot(G, 'orsak'); },
  'fel plats dag 2, rätt dag 5': function (G) { var fel0 = K.PLATSER.filter(function (p) { return p !== G.kalla && p !== 'A'; })[0]; if (G.dag === 2) K.gor(G, 'vakt', fel0); if (G.dag === 5) { K.gor(G, 'vaktbort', fel0); mot(G, 'vakt'); } },
  'flyttar lägret dag 3': function (G) { if (G.dag === 3) K.gor(G, 'flytta'); },
  // En som tänker: frågar ut de sjukaste, och sätter vakter när två hårt drabbade kompanier pekar ut samma plats
  'deckaren': function (G) {
    var osedda = G.komp.filter(function (c) { return !c.fragad; }).sort(function (a, b) { return (b.sjuk + b.dod) - (a.sjuk + a.dod); });
    while (G.fragor > 0 && osedda.length) K.fraga(G, osedda.shift().id);
    if (G.plats[G.kalla].vakt || G._klar) return;
    var bok = K.bok(G), bast = null; bok.forEach(function (b) { var hart = b.komp.filter(function (c) { return c.sjuka >= 8; }).length; if (hart >= 2 && (!bast || hart > bast.hart)) bast = { p: b.plats, hart: hart }; });
    if (bast) { K.gor(G, 'vakt', bast.p); G._klar = bast.p; }
  }
};
function kor(namn, tek, n) {
  var d = [], g = { lysande: 0, seger: 0, taktisk: 0, nederlag: 0 }, lost = 0, dagar = [];
  for (var i = 0; i < n; i++) { var G = spela(1000 + i * 7, tek, ['B', 'C', 'D'][i % 3], PLAN[namn]), b = K.betyg(G); d.push(b.doda); g[b.grad]++; if (b.lost) lost++; if (G._klar) dagar.push(G._klar === G.kalla ? 1 : 0); }
  d.sort(function (a, b) { return a - b; });
  return { med: d[Math.floor(n / 2)], lag: d[Math.floor(n * 0.1)], hog: d[Math.floor(n * 0.9)], g: g, lost: lost / n, ratt: dagar.length ? dagar.reduce(function (a, b) { return a + b; }, 0) / dagar.length : null, n: n };
}
function rad(namn, x) { return ('   ' + namn + '                              ').slice(0, 34) + 'döda ' + ('  ' + x.lag).slice(-3) + '–' + ('  ' + x.med).slice(-3) + '–' + ('  ' + x.hog).slice(-3) + '   L ' + Math.round(100 * x.g.lysande / x.n) + ' %  S ' + Math.round(100 * x.g.seger / x.n) + ' %  T ' + Math.round(100 * x.g.taktisk / x.n) + ' %  N ' + Math.round(100 * x.g.nederlag / x.n) + ' %' + (x.ratt != null ? '   pekar rätt ' + Math.round(100 * x.ratt) + ' %' : ''); }
var N = 600, R = {};
console.log('== Utan fältmedicin (döda: 10:e percentilen – median – 90:e)');
Object.keys(PLAN).forEach(function (p) { R[p] = kor(p, {}, N); console.log(rad(p, R[p])); });
console.log('== Med all fältmedicin');
var T = {}; Object.keys(PLAN).forEach(function (p) { T[p] = kor(p, { hygien: 1, kokt: 1, karantan: 1 }, N); console.log(rad(p, T[p])); });
function maj(x, g) { return x.g[g] / x.n; }
koll('den som inget gör förlorar, med eller utan fältmedicin', maj(R['ingenting'], 'nederlag') > 0.95 && maj(T['ingenting'], 'nederlag') > 0.9);
koll('den som kokar vattnet varje dag slipper efterskörden', R['kokar från dag 3'].med < R['vakter dag 5'].med + 12, R['kokar från dag 3'].med + ' mot ' + R['vakter dag 5'].med);
koll('med fältmedicin: den som väntar på Gómez besked (dag 5) får seger men inte lysande', maj(T['vakter dag 5'], 'seger') > 0.8 && maj(T['vakter dag 5'], 'lysande') < 0.1);
koll('tjärtunnor hjälper inte', Math.abs(R['bara tjärtunnor'].med - R['ingenting'].med) <= 6, R['bara tjärtunnor'].med + ' mot ' + R['ingenting'].med);
koll('vakter första dagen ger nästan alltid lysande', maj(R['vakter dag 1'], 'lysande') > 0.9);
koll('vakter dag 2 ger oftast lysande', maj(R['vakter dag 2'], 'lysande') > 0.6);
koll('vakter dag 3–4 ger seger', maj(R['vakter dag 3'], 'seger') + maj(R['vakter dag 3'], 'lysande') > 0.9 && maj(R['vakter dag 4'], 'seger') > 0.6);
koll('vakter dag 5 räcker inte till lysande, och sällan till seger', maj(R['vakter dag 5'], 'lysande') < 0.05 && maj(R['vakter dag 5'], 'seger') < 0.5);
koll('den som väntar på att bli tillsagd (dag 7) får på sin höjd taktisk', maj(R['vakter dag 7'], 'taktisk') > 0.7 && maj(R['vakter dag 7'], 'seger') < 0.1);
koll('fel plats straffar sig', R['fel plats dag 2, rätt dag 5'].med > R['vakter dag 5'].med + 5, R['fel plats dag 2, rätt dag 5'].med + ' mot ' + R['vakter dag 5'].med);
koll('att flytta lägret är en nödutgång: sällan seger, sällan nederlag', maj(R['flyttar lägret dag 3'], 'lysande') < 0.05 && maj(R['flyttar lägret dag 3'], 'seger') < 0.5 && maj(R['flyttar lägret dag 3'], 'nederlag') < 0.2);
koll('att ta bort boven fungerar som vakter', Math.abs(R['boven dag 3'].med - R['vakter dag 3'].med) <= 14, R['boven dag 3'].med + ' mot ' + R['vakter dag 3'].med);
koll('deckaren pekar nästan alltid ut rätt plats', R['deckaren'].ratt > 0.93, Math.round(100 * R['deckaren'].ratt) + ' %');
koll('deckaren får minst seger', maj(R['deckaren'], 'lysande') + maj(R['deckaren'], 'seger') > 0.85);
koll('fältmedicin räddar liv', T['vakter dag 4'].med < R['vakter dag 4'].med - 4 && T['ingenting'].med < R['ingenting'].med, T['vakter dag 4'].med + ' mot ' + R['vakter dag 4'].med);
// enskilda saker
var G = K.nytt(5, {}, 'B');
koll('tre kompanier dricker det dåliga vattnet, och ett kokar det', G.komp.filter(function (c) { return c.v === 'B' && !c.mate; }).length === 3 && G.komp.filter(function (c) { return c.v === 'B' && c.mate; }).length === 1);
koll('ett sjukt kompani ligger långt bort', G.komp.filter(function (c) { return c.langt && c.hem !== 'B' && c.v === 'B'; }).length === 1);
koll('två frågor om dagen, tre med lägerhygien', G.fragor === 2 && K.nytt(5, { hygien: 1 }, 'B').fragor === 3);
koll('första dagen är det ett kompani som sticker ut', G.komp.filter(function (c) { return c.sjuk + c.dod >= 9; }).length === 1 && K.komp(G, 2).sjuk === 4);
var c0 = G.komp.filter(function (c) { return c.v === 'B' && !c.mate; })[0];
koll('svaret säger var de hämtar vatten', /tvättstenarna/.test(K.fraga(G, c0.id)) && G.fragor === 1 && !K.kanFraga(G, c0.id));
koll('vakter flyttar dem till en annan plats', (K.gor(G, 'vakt', 'B'), K.hamtar(G, c0) !== 'B'));
koll('två arbetslag om dagen', (K.gor(G, 'tjara'), G.arbete === 0 && K.gor(G, 'tjara') === null));
K.natt(G); koll('ny dag ger nya frågor och arbetslag', G.dag === 2 && G.fragor === 2 && G.arbete === 2);
var G2 = K.nytt(9, {}, 'C'); K.gor(G2, 'koka', 'C'); K.natt(G2);
koll('kokning utan teknik gäller bara en dag', !K.kokas(G2, 'C'));
var G3 = K.nytt(9, { kokt: 1 }, 'C'); K.gor(G3, 'koka', 'C'); K.natt(G3);
koll('kokning med kokkittlar står kvar', K.kokas(G3, 'C'));
var G4 = spela(77, {}, 'D', function (g) { if (g.dag === 1) K.gor(g, 'vakt', 'D'); });
koll('utbrottet tar slut i förtid när källan är borta', G4.dag < K.DAGAR, 'dag ' + G4.dag);
koll('betyget talar om att gåtan löstes på egen hand', K.betyg(G4).lost && K.betyg(G4).sjalv);
var G5 = spela(78, {}, 'D', function () {});
koll('den som inget gör får ändå veta svaret av Gómez', K.betyg(G5).lost && !K.betyg(G5).sjalv && G5.journal.some(function (j) { return /Det är vattnet/.test(j.text); }));
// Alla tolv kompanier ska ha ett helt svar, vad slumpen än delar ut. Åtta småprat räckte inte till tolv, och då stod det "undefined".
var trasiga = 0; for (var fro = 1; fro <= 300; fro++) { var Gt = K.nytt(fro, {}); Gt.komp.forEach(function (c) { if (/undefined|null|NaN/.test(K.svar(Gt, c)) || !/\.$/.test(K.svar(Gt, c))) trasiga++; }); }
koll('inget kompani svarar med trasig text', trasiga === 0, trasiga + ' svar');
console.log(fel ? '\n' + fel + ' FEL' : '\nAllt gick igenom.');
process.exit(fel ? 1 : 0);
