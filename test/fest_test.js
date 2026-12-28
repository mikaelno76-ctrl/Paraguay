/* Festen som inte finns: reglerna utan skärm. node test/fest_test.js
   Olika sätt att leda utrymningen spelas många gånger. */
var path = require('path'), L = require(path.join(__dirname, '..', 'js', 'falttag', 'ft_fest_logik.js'));
var fel = 0;
function koll(namn, ok, info) { console.log((ok ? '  ok   ' : '  FEL  ') + namn + (info ? '  (' + info + ')' : '')); if (!ok) fel++; }
function rng(a) { a = a >>> 0; return function () { a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
var SATT = {
  'rör ingenting': function () {},
  // släpper alla poster genast, utan att bygga något
  'alla till båtarna': function (D) { L.POSTER.forEach(function (p) { L.satt(D, p, 0); }); },
  // bygger allt i god tid, och släpper posterna när kön börjar ta slut
  'bygger och släpper': function (D) {
    if (D.t < 1) L.satt(D, 'kanon', 2);      // två serviser räcker, och sparar krut till luntorna
    if (D.t < 90) ['brasa', 'gubbe'].forEach(function (v) { if (D.byggen.length < 3) L.bygg(D, v); });
    if (L.ko(D) < 34 && D.byggen.length < 3) L.bygg(D, 'lunta');      // luntorna läggs sent, annars har de brunnit ner för tidigt
    if (L.ko(D) < 6 && D.t > 60) {      // kön tar slut: släpp det som har en ersättare, och musiken allra sist
      if (D.gubbar >= 6) L.satt(D, 'vakt', 0); if (D.eldar.every(function (e) { return e.stor; })) L.satt(D, 'eld', 0); if (D.luntor.length >= 2) L.satt(D, 'kanon', 0);
      if (D.post.vakt + D.post.kanon + D.post.eld === 0 && L.ko(D) < 3) L.satt(D, 'musik', 0);
    }
  },
  // bygger men glömmer att släppa posterna
  'bygger men släpper inte': function (D) { if (D.t < 90) ['brasa', 'gubbe', 'lunta'].forEach(function (v) { if (D.byggen.length < 3) L.bygg(D, v); }); },
  // släpper posterna i slutet utan att ha byggt något
  'släpper utan att bygga': function (D) { if (L.ko(D) < 4) L.POSTER.forEach(function (p) { L.satt(D, p, Math.max(0, D.post[p] - 1)); }); },
  // drar bort vakterna och musiken tidigt för att fylla båtarna
  'snål med folk': function (D) { if (D.t < 2) { L.satt(D, 'vakt', 2); L.satt(D, 'musik', 1); L.satt(D, 'kanon', 1); L.satt(D, 'eld', 1); } }
};
function spela(satt, seed) { var D = L.nytt(), r = rng(seed), v = 0, nasta = 0; while (!D.slut && v++ < 20000) { if (D.t >= nasta) { SATT[satt](D); nasta = D.t + 1; } L.steg(D, 0.1, r); if (L.tom(D)) L.spolaFram(D, r); } return D; }
function kor(satt) { var g = { lysande: 0, seger: 0, taktisk: 0, nederlag: 0 }, N = 200, o = 0, f = 0, t = 0; for (var i = 0; i < N; i++) { var b = L.betyg(spela(satt, 300 + i * 13)); g[b.grad]++; o += b.over; f += b.fram; t += b.tid; } return { g: g, N: N, over: o / N, fram: f / N, tid: t / N }; }
var R = {};
Object.keys(SATT).forEach(function (s) { R[s] = kor(s); var x = R[s]; console.log(('   ' + s + '                              ').slice(0, 30) + 'över ' + ('    ' + Math.round(x.over)).slice(-5) + '  fram ' + ('    ' + Math.round(x.fram)).slice(-5) + '  bluffen höll ' + ('   ' + Math.round(x.tid)).slice(-4) + ' s   L ' + Math.round(100 * x.g.lysande / x.N) + ' %  S ' + Math.round(100 * x.g.seger / x.N) + ' %  T ' + Math.round(100 * x.g.taktisk / x.N) + ' %  N ' + Math.round(100 * x.g.nederlag / x.N) + ' %'); });
function maj(s, g) { return R[s].g[g] / R[s].N; }
koll('den som inget rör får det historiska utfallet', maj('rör ingenting', 'taktisk') > 0.8);
koll('den som släpper allt genast förlorar', maj('alla till båtarna', 'nederlag') > 0.9);
koll('den som bygger i tid och släpper posterna sist får alla över', maj('bygger och släpper', 'lysande') + maj('bygger och släpper', 'seger') > 0.85 && maj('bygger och släpper', 'lysande') > 0.4);
koll('att bygga utan att släppa posterna ger inget extra', maj('bygger men släpper inte', 'lysande') + maj('bygger men släpper inte', 'seger') < 0.1);
koll('att släppa posterna utan att ha byggt ger kortare försprång och ingen lysande seger', R['släpper utan att bygga'].fram < R['bygger och släpper'].fram - 300 && maj('släpper utan att bygga', 'lysande') < 0.05);
koll('den som snålar med folket från början blir avslöjad', maj('snål med folk', 'nederlag') > 0.8);
var D = L.nytt();
koll('kön är alla som inte har en post', L.ko(D) === 120 - 19);
koll('en post kan inte få fler än som väntar', (L.satt(D, 'eld', 12), D.post.eld === 12) && (L.satt(D, 'vakt', 99), D.post.vakt === 8));
koll('en storbrasa byggs på den eld som brinner bäst', L.bygg(D, 'brasa') && D.byggen[0].vad === 'brasa');
var r0 = rng(5); for (var i = 0; i < 70; i++) L.steg(D, 0.1, r0);
koll('efter sex sekunder står brasan där', D.eldar.filter(function (e) { return e.stor; }).length === 1);
koll('båtarna har börjat gå', D.over > 0 || D.batar.some(function (b) { return b.fas === 'over'; }));
console.log(fel ? '\n' + fel + ' FEL' : '\nAllt gick igenom.');
process.exit(fel ? 1 : 0);
