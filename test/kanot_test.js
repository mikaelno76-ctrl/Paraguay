/* Kanoterna: striden ombord utan skärm. node test/kanot_test.js
   Olika sätt att fördela männen spelas många gånger, för att se att det går att vinna med
   huvudet och inte med tur, och att det historiska utfallet (larm från början) slutar som det gjorde. */
var path = require('path'), L = require(path.join(__dirname, '..', 'js', 'falttag', 'ft_kanot_logik.js'));
var fel = 0;
function koll(namn, ok, info) { console.log((ok ? '  ok   ' : '  FEL  ') + namn + (info ? '  (' + info + ')' : '')); if (!ok) fel++; }
function rng(a) { a = a >>> 0; return function () { a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
// Sätten att leda. Varje sätt får läget var femte tiondels sekund och flyttar folk.
function tom(D) { L.POSTER.forEach(function (p) { L.satt(D, p, 0); }); }
var SATT = {
  // först vakterna med nästan alla, luckorna genast, sedan ankaret, sedan paddlarna
  'klok': function (D) {
    tom(D); var n = D.man, luck = Math.min(3, n); L.satt(D, 'lucka', luck); n -= luck;
    if (D.vakter > 0) { var v = Math.min(n, Math.ceil(D.vakter * 2 / (D.stal ? 1.6 : 1))); L.satt(D, 'vakt', v); n -= v; }
    if (!D.loss) { var a = Math.min(4, n); L.satt(D, 'ankare', a); n -= a; if (D.vakter > 0) L.satt(D, 'vakt', D.post.vakt + n); } else L.satt(D, 'paddel', n);
  },
  // glömmer luckorna
  'utan luckor': function (D) { tom(D); var n = D.man; if (D.vakter > 0) { var v = Math.min(n, D.vakter * 2); L.satt(D, 'vakt', v); n -= v; } if (!D.loss) L.satt(D, 'ankare', n); else L.satt(D, 'paddel', n); },
  // alla på ankaret, struntar i vakterna
  'bara ankaret': function (D) { tom(D); if (!D.loss) L.satt(D, 'ankare', D.man); else L.satt(D, 'paddel', D.man); },
  // tar skeppet men paddlar inte
  'utan paddlar': function (D) { tom(D); var n = D.man, luck = Math.min(3, n); L.satt(D, 'lucka', luck); n -= luck; if (D.vakter > 0) { var v = Math.min(n, D.vakter * 2); L.satt(D, 'vakt', v); n -= v; } if (!D.loss) L.satt(D, 'ankare', n); },
  // jämnt fördelat hela tiden
  'jämnt': function (D) { tom(D); var n = D.man, k = Math.floor(n / 4); L.satt(D, 'lucka', Math.min(3, k)); L.satt(D, 'vakt', k); if (!D.loss) L.satt(D, 'ankare', n - k - Math.min(3, k)); else { L.satt(D, 'paddel', n - k - Math.min(3, k)); } }
};
function spela(satt, n, vakter, o, seed) { var D = L.nytt(n, vakter, o), r = rng(seed), v = 0, nasta = 0; while (!D.slut && v++ < 6000) { if (D.t >= nasta) { SATT[satt](D); nasta = D.t + 0.5; } L.steg(D, 1 / 20, r); } return D; }
function kor(satt, n, vakter, o) { var g = { lysande: 0, seger: 0, taktisk: 0, nederlag: 0 }, N = 300, kvar = 0, tid = 0; for (var i = 0; i < N; i++) { var D = spela(satt, n, vakter, o, 500 + i * 11), b = L.betyg(D); g[b.grad]++; kvar += D.man; tid += D.t; } return { g: g, N: N, vinst: (g.lysande + g.seger) / N, lys: g.lysande / N, ned: g.nederlag / N, kvar: kvar / N, tid: tid / N }; }
function rad(namn, x) { return ('   ' + namn + '                                        ').slice(0, 44) + 'L ' + ('  ' + Math.round(100 * x.g.lysande / x.N)).slice(-3) + ' %  S ' + ('  ' + Math.round(100 * x.g.seger / x.N)).slice(-3) + ' %  T ' + ('  ' + Math.round(100 * x.g.taktisk / x.N)).slice(-3) + ' %  N ' + ('  ' + Math.round(100 * x.g.nederlag / x.N)).slice(-3) + ' %   kvar ' + x.kvar.toFixed(1) + '  ' + x.tid.toFixed(0) + ' s'; }
var R = {};
[['klok', 16, 6, {}], ['klok', 12, 6, {}], ['klok', 8, 6, {}], ['klok', 4, 6, {}], ['klok', 16, 3, {}], ['klok', 12, 3, {}], ['klok', 8, 3, {}], ['klok', 8, 2, {}], ['klok', 12, 6, { stal: 1 }], ['klok', 8, 6, { stal: 1 }], ['klok', 12, 12, { larm: 1 }], ['klok', 8, 12, { larm: 1 }], ['klok', 8, 8, { larm: 1, ensam: 1 }], ['klok', 12, 4, { ensam: 1 }], ['klok', 8, 4, { ensam: 1 }],
  ['utan luckor', 16, 6, {}], ['bara ankaret', 16, 6, {}], ['utan paddlar', 16, 6, {}], ['jämnt', 16, 6, {}], ['jämnt', 12, 3, {}]].forEach(function (q) {
  var namn = q[0] + ', ' + q[1] + ' man mot ' + q[2] + (q[3].stal ? ', stål' : '') + (q[3].larm ? ', larm' : '') + (q[3].ensam ? ', ensam' : ''); R[namn] = kor(q[0], q[1], q[2], q[3]); console.log(rad(namn, R[namn]));
});
koll('sexton man som leds klokt tar skeppet för det mesta', R['klok, 16 man mot 6'].vinst > 0.8);
koll('tolv man har en god chans', R['klok, 12 man mot 6'].vinst > 0.45 && R['klok, 12 man mot 6'].vinst < 0.95);
koll('åtta man mot sex vakter är en högoddsare', R['klok, 8 man mot 6'].vinst < 0.35);
koll('fyra man klarar det inte', R['klok, 4 man mot 6'].vinst < 0.05);
koll('bågen gör skillnad: åtta man mot tre vakter går ofta', R['klok, 8 man mot 3'].vinst > R['klok, 8 man mot 6'].vinst + 0.3);
koll('Takedas stål gör skillnad', R['klok, 8 man mot 6, stål'].vinst > R['klok, 8 man mot 6'].vinst + 0.15);
koll('går larmet redan på floden (få män, dubbla vakter) går det som i historien', R['klok, 12 man mot 12, larm'].vinst < 0.1 && R['klok, 8 man mot 12, larm'].vinst < 0.03);
koll('den ensamma monitorn är lättare att ta', R['klok, 8 man mot 4, ensam'].vinst > R['klok, 8 man mot 6'].vinst + 0.2);
koll('den som glömmer luckorna förlorar oftare', R['utan luckor, 16 man mot 6'].vinst < R['klok, 16 man mot 6'].vinst - 0.25);
koll('den som bara tänker på ankaret förlorar', R['bara ankaret, 16 man mot 6'].vinst < 0.25);
koll('utan paddlar driver skeppet på en bank', R['utan paddlar, 16 man mot 6'].vinst < 0.05 && R['utan paddlar, 16 man mot 6'].g.taktisk / 300 > 0.6);
koll('lysande går att nå med många män och få vakter', R['klok, 16 man mot 3'].lys > 0.3);
var D = L.nytt(10, 3, {}); L.satt(D, 'vakt', 6); L.satt(D, 'lucka', 3); L.satt(D, 'ankare', 5);
koll('man kan inte sätta ut fler än man har', D.post.ankare === 1 && D.fri === 0);
koll('paddlarna går inte att bemanna förrän ankaret har gått', L.satt(D, 'paddel', 1) === false);
console.log(fel ? '\n' + fel + ' FEL' : '\nAllt gick igenom.');
process.exit(fel ? 1 : 0);
