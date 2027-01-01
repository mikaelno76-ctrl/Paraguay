// Tvättställningen (js/falttag/ft_tork.js): står och faller den som i verkligheten, och går varje plats att klara på mer än ett sätt?
// Kör: node test/tork_test.js
var T = require('../js/falttag/ft_tork.js').Tork, fel = 0;
function koll(namn, ok, visa) { if (!ok) fel++; console.log((ok ? '  ok   ' : '  FEL  ') + namn + (visa ? '  (' + visa + ')' : '')); }
function D(t, o) { var d = T.ny(), L = (o && o.L) || 2.4; d.stod = [{ t: t, x: 0 }, { t: (o && o.t2) || t, x: L }]; d.sla = 'stor'; for (var k in o || {}) if (k !== 'L' && k !== 't2') d[k] = o[k]; d.h = Math.min(d.h, T.maxHojd(d)); return d; }
function kor(d, p, o) { return T.film(d, T.PLATS[p], o).res; }
function utfall(r) { return r.holl ? 'håller' : r.orsak.typ + (r.orsak.varfor ? '/' + r.orsak.varfor : ''); }
function tal(d, p) { return T.talighet(T.avRitning(d, T.PLATS[p]), T.PLATS[p]); }
function stiger(a) { return a.every(function (x, i) { return !i || x >= a[i - 1]; }) && a[a.length - 1] > a[0]; }

console.log('Nybörjarfelen faller, av rätt orsak');
[['två lösa klykor faller i djupled', D('klyka', { L: 1.6, sla: 'klen' }), 'strand', 'valte/plan'], ['klykor i grunda gropar: sanden ger vika', D('klyka', { L: 1.6, sla: 'klen', grop: 0.3 }), 'strand', 'pal'], ['bockar med löst lagd stång viker sig i sidled', D('bock', { L: 1.6, sla: 'klen' }), 'strand', 'valte/ledad'],
  ['en klen gren knäcks under sex ponchos', D('klyka', { L: 2.2, sla: 'klen', grop: 0.4 }), 'cerro', 'knack'], ['smala bockar välter i byn', D('bock', { knut: 1, bredd: 0.8 }), 'cerro', 'valte/smal'], ['på stengolv hjälper inga gropar', D('klyka', { grop: 0.5 }), 'kasern', 'valte/plan'],
  ['en klyka och en trefot: klykan faller', D('klyka', { t2: 'trefot', bredd: 1.3 }), 'kasern', 'valte/plan'], ['foten sjunker i leran', D('bock', { knut: 1, bredd: 1.2 }), 'lera', 'valte|sjonk'], ['rep åt bara ett håll', D('klyka', { knut: 1, stag: 1 }), 'slatt', 'valte/ensidigt'], ['breda bockar räcker inte på pampan', D('bock', { knut: 1, bredd: 1.4 }), 'slatt', 'valte/smal']
].forEach(function (r) { var u = utfall(kor(r[1], r[2])); koll(r[0], u === r[3] || (r[3] === 'valte|sjonk' && /^sjonk/.test(u)), u); });

console.log('Varje plats går att klara på minst tre olika sätt');
var SATT = { strand: [D('klyka', { L: 1.6, sla: 'klen', grop: 0.4 }), D('bock', { L: 1.6, sla: 'klen', knut: 1 }), D('klyka', { L: 1.6, sla: 'klen', t2: 'bock', grop: 0.4, knut: 1 })], cerro: [D('klyka', { grop: 0.4, L: 2.1 }), D('klyka', { grop: 0.3, L: 2.1, sla: 'klen', mitt: 1 }), D('trefot', { bredd: 1.3, L: 2.1 }), D('bock', { bredd: 1.2, knut: 1, L: 2.1 })],
  kasern: [D('bock', { bredd: 1.4, knut: 1, L: 2.1 }), D('bock', { bredd: 1.2, knut: 1, sten: 1, L: 2.1 }), D('trefot', { bredd: 1.3, L: 2.1 })], lera: [D('bock', { bredd: 1.4, knut: 1, fotrep: 1, L: 2.1 }), D('bock', { bredd: 1, knut: 1, platta: 1, L: 2.1 }), D('bock', { bredd: 1, knut: 1, strava: 1, platta: 1, L: 2.1 }), D('trefot', { bredd: 1.2, fotrep: 1, platta: 1, L: 2.1 })], slatt: [D('klyka', { grop: 0.4 }), D('klyka', { knut: 1, stag: 3 }), D('bock', { bredd: 1.4, knut: 1, fotrep: 1, sten: 1, strava: 1 }), D('bock', { bredd: 1.2, knut: 1, stag: 3 })] };
T.PLATSER.forEach(function (p) { var h = SATT[p].map(function (d) { var r = kor(d, p); return r.holl && r.plagg >= T.PLATS[p].krav; }); koll(p, h.every(Boolean), h.map(function (x, i) { return (x ? 'håller' : 'FALLER') + ' ' + kor(SATT[p][i], p).tid + ' min'; }).join(', ')); });

console.log('Den förra platsens ritning räcker inte på nästa');
[['strand', 'cerro', D('klyka', { L: 1.6, sla: 'klen', grop: 0.4 })], ['cerro', 'kasern', D('klyka', { grop: 0.4, L: 2.1 })], ['kasern', 'lera', D('bock', { bredd: 1.4, knut: 1, L: 2.1 })], ['cerro', 'kasern', D('bock', { bredd: 1.2, knut: 1, L: 2.1 })], ['lera', 'slatt', D('bock', { bredd: 1.4, knut: 1, fotrep: 1 })]].forEach(function (r) { var a = kor(r[2], r[0]), b = kor(r[2], r[1]); koll(r[0] + ' till ' + r[1], a.holl && !(b.holl && b.plagg >= T.PLATS[r[1]].krav), utfall(b) + ', ' + b.plagg + ' plagg'); });

koll('i leran hjälper ingen grop: samma svar med 50 cm som utan', utfall(kor(D('klyka', { grop: 0.5, L: 2.1 }), 'lera')) === utfall(kor(D('klyka', { L: 2.1 }), 'lera')));
koll('högst sju tillbehör ligger framme på en plats, och allt nytt är med', T.PLATSER.every(function (p) { var P = T.PLATS[p]; return P.till.length <= 7 && P.nya.every(function (v) { return ['klyka', 'bock', 'trefot', 'sla'].indexOf(v) >= 0 || P.till.indexOf(v) >= 0 || (v === 'stag' && P.till.indexOf('stagf') >= 0); }); }));
['strand', 'cerro', 'kasern', 'lera', 'slatt'].forEach(function (p) { var d = SATT[p][0], v = tal(d, p), q = T.kopia(T.PLATS[p]), r, s; q.vind.by = v; r = T.film(d, q).res.holl; q.vind.by = v + 0.75; s = v >= 23 || !T.film(d, q).res.holl; koll(p + ': den tål talet på skärmen, och inte trekvarts till', r && s, v + ' m/s'); });

koll('en låg ställning är ingen genväg: lägsta höjden är 1,3 m', T.MINHOJD === 1.3 && (function () { var d = D('bock', { h: 1.3, bredd: 1.6, fotrep: 1, knut: 1 }), r = kor(d, 'slatt'); return !r.holl; })());
var bl = T.film(D('bock', { L: 1.6, sla: 'klen' }), T.PLATS.strand).res.orsak; koll('det Bloom lär ut följer hur den faller utan honom: två bockar med löst lagd stång går i sidled', bl && bl.hall === 'sida');

console.log('Samband som ska gälla');
var a = [0.6, 0.9, 1.2, 1.5].map(function (b) { return tal(D('bock', { bredd: b, knut: 1, L: 2.1 }), 'kasern'); }); koll('bredare bas tål mer vind', stiger(a), a.join(' '));
a = [1.7, 1.4, 1.1].map(function (h) { return tal(D('bock', { bredd: 1.2, knut: 1, h: h, L: 2.1 }), 'kasern'); }); koll('lägre stång tål mer vind', stiger(a), a.join(' '));
a = [0.3, 0.4, 0.5].map(function (g) { return tal(D('klyka', { grop: g, h: 1.4, L: 1.6, sla: 'klen' }), 'strand'); }); koll('djupare grop tål mer', stiger(a), a.join(' '));
var b = T.film(D('klyka', { L: 1.6, sla: 'klen' }), T.PLATS.strand, { bloom: true }); koll('Bloom håller det som annars faller, och får ta i mest framåt och bakåt', b.res.holl && Math.abs(b.tar[1]) > Math.abs(b.tar[0]), b.tar.map(Math.round).join(' '));
var k1 = T.film(D('bock', { bredd: 1.2, knut: 1, L: 2.1 }), { mark: 'sten', vind: { bris: 0, by: 0, bak: 0, sned: 0 }, tvatt: { typ: 'uniform', antal: 6 }, slut: 2.5 }, { knuff: [10, 0] }), k2 = T.film(D('klyka', { L: 2.1 }), { mark: 'sten', vind: { bris: 0, by: 0, bak: 0, sned: 0 }, tvatt: { typ: 'uniform', antal: 6 }, slut: 2.5 }, { knuff: [0, 10] }); koll('en hand gungar bocken men fäller de lösa klykorna', !k1.ras && k1.svaj > 0.005 && !!k2.ras, (k1.svaj * 100).toFixed(1) + ' cm');
var s1 = JSON.stringify(kor(D('trefot', { bredd: 1.3 }), 'kasern')), s2 = JSON.stringify(kor(D('trefot', { bredd: 1.3 }), 'kasern')); koll('samma bygge ger samma svar', s1 === s2);
koll('ett bygge som håller räknas alltid som användbart i lägret (över 0,35)', T.kvalitet(6, 4) > 0.35 && T.kvalitet(24, 7) <= 1, T.kvalitet(6, 4).toFixed(2) + ' till ' + T.kvalitet(24, 7).toFixed(2));
var t0 = Date.now(); for (var i = 0; i < 10; i++) kor(D('bock', { bredd: 1.2, knut: 1 }), 'lera'); console.log('       ett försök räknas på ' + Math.round((Date.now() - t0) / 10) + ' ms');
console.log(fel ? '\n' + fel + ' FEL' : '\nAllt gick igenom.'); process.exit(fel ? 1 : 0);
