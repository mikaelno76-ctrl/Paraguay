/* Sjöslagens fortsättning: natten märks i slaget vid Riachuelo, och slagen vid Goya och i kröken går att vinna och förlora.
   node test/sjoslag_fler_test.js */
'use strict';
var path = require('path'), J = path.join(__dirname, '..', 'js', 'falttag'), antal = 0, fel = 0;
['ft_sjoslag.js', 'ft_sjoslag_fler.js'].forEach(function (f) { require(path.join(J, f)); });
var S = globalThis.FT.Sjo;
function ok(v, t) { antal++; if (!v) fel++; console.log((v ? '  ok   ' : '  FEL  ') + t); }
// En kapten som skjuter när han har ett fartyg i bågen och annars låter skeppet sköta sig
var eld = S.eld; S.eld = function (B, sk, sida) { if (sk.id !== B.spelareId && !sk.kapten) return eld(B, sk, sida); var m = S.ibagen(B, sk, sida); if (!m.length || m[0].d > 420) return false; sk.spelare = true; var r = eld(B, sk, sida); sk.spelare = false; return r; };
function klart(B) { var t = S.spelare(B); t.spelare = false; t.kapten = true; B.ignoreraTacuari = false; S.starta(B); while (B.fas === 'strid') { S.steg(B, 0.25); B.hand = []; } return B.slut; }
function snitt(n, f) { var s = 0, i; for (i = 0; i < n; i++) s += f(i); return s / n; }

// ── natten: samma flotta, fyra olika ankomster ──
var p = [0, 1, 2, 3].map(function (o) { return snitt(4, function (i) { var B = S.nytt({ seed: 40 + i * 17, resa: { overraskning: o, ankomstMin: [560, 250, 200, 150][o], yberaMed: o > 0 } }); B.doktrin = 'aentring'; return klart(B).poang; }); });
ok(p[3] > p[1] && p[2] > p[0] && p[3] > p[0] * 2, 'ju tidigare ni kommer, desto bättre går slaget (' + p.map(function (x) { return x.toFixed(1); }).join(', ') + ' poäng för ingen, liten, god och full överraskning)');
var A = S.nytt({ seed: 3, resa: { overraskning: 3, ankomstMin: 150, yberaMed: true } }), C = S.nytt({ seed: 3, resa: { overraskning: 0, ankomstMin: 560, yberaMed: false } });
ok(A.skepp.filter(function (s) { return s.sida === 'py'; }).length === C.skepp.filter(function (s) { return s.sida === 'py'; }).length + 1, 'utan Yberá är det en ångare mindre'); function forst(B) { return Math.min.apply(null, B.skepp.filter(function (s) { return s.sida === 'br'; }).map(function (s) { return s.angaTid; })); }
ok(forst(A) > forst(C) + 200, 'kommer ni i mörkret ligger fienden kvar för ankar längre');

// ── mörkret: fienden sover tills första skottet, äntringen eller en vakt som ser er ──
(function () {
  function ny(o) { var X = S.nytt({ seed: 11, resa: { overraskning: o, ankomstMin: [560, 250, 200, 150][o], yberaMed: true } }); X.doktrin = 'aentring'; S.starta(X); return X; } function kor(X, t) { var h = []; while (X.t < t && X.fas === 'strid') { X.hand = []; S.steg(X, 0.25); h = h.concat(X.hand); } return h; }
  var N3 = ny(3), h = kor(N3, 60); ok(S.tyst(N3) && !h.some(function (e) { return e.typ === 'bredsida' || e.typ === 'pramskott'; }) && !S.kanonDags(N3), 'i mörkret skjuter ingen innan flottan är framme');
  h = kor(N3, 420); ok(!S.tyst(N3) && N3.larmT > 60 && h.some(function (e) { return e.typ === 'larm'; }), 'larmet går när flottan når dem (efter ' + Math.round(N3.larmT) + ' s)');
  var N4 = ny(3); kor(N4, 20); var t4 = S.spelare(N4); t4.laddB = t4.laddS = 0; S.eld(N4, t4, 'bab'); var kv = Math.min.apply(null, N4.skepp.filter(function (s) { return s.sida === 'br'; }).map(function (s) { return s.angaTid; })) - N4.t; ok(!S.tyst(N4) && kv <= S.LARM[3] + 1, 'ett skott för tidigt väcker dem, och då har de ånga om ' + Math.round(kv) + ' s');
  var N5 = ny(3); N5.doktrin = 'avstand'; h = kor(N5, 200); ok(!S.tyst(N5) && h.some(function (e) { return e.typ === 'bredsida'; }), 'med order att skjuta på avstånd börjar flottan skjuta, och då går larmet');
  var N6 = ny(3); while (S.tyst(N6)) { N6.hand = []; S.steg(N6, 0.25); } h = N6.hand.concat(kor(N6, N6.larmT + 12)); ok(!h.some(function (e) { var s = e.typ === 'bredsida' && S.hitta(N6, e.a); return s && s.sida === 'br'; }), 'de som nyss sov skjuter inte i samma stund som larmet går');
  ok(!S.tyst(ny(1)) && !S.tyst(ny(0)), 'i gryningen och i dagsljus är ingen tyst'); var GG = S.nyttSlag('goya', { seed: 5 }); S.starta(GG); ok(!S.tyst(GG), 'Goya börjar med strid');
})();

// ── ropen på portugisiska: varje rop som sjöslaget spelar finns i manuset, med översättning och roll ──
(function () {
  require(path.join(J, 'ft_tal_data.js')); var T = globalThis.FT.TAL, kod = require('fs').readFileSync(path.join(J, 'ft_sjoslag_ui.js'), 'utf8'), ids = {}; (kod.match(/sjo_pt_[a-z]+/g) || []).forEach(function (i) { ids[i] = 1; });
  var rader = T.rader.filter(function (r) { return /^sjo_pt_/.test(r.id); }); ok(Object.keys(ids).length === 15 && rader.length === 15 && rader.every(function (r) { return ids[r.id] && r.sprak === 'pt' && r.sv && T.roller[r.roll]; }), 'femton rop, alla med text, översättning och roll');
  ok(rader.every(function (r) { return !/macac/i.test(r.text); }), 'inga öknamn ur kriget');
})();

// ── Goya: bytena från Riachuelo är med ──
var R = { grad: 'seger', py: { kvar: ['Tacuarí', 'Paraguarí', 'Ygureí'], sankta: ['Jejuí'] }, br: { erovrade: ['Belmonte', 'Mearim'], kvar: [], flydda: ['Amazonas'], sankta: [] } }, B = S.nyttSlag('goya', { seed: 5, forra: R }), N = S.nyttSlag('goya', { seed: 5 });
ok(B.skepp.filter(function (s) { return s.fangad && s.sida === 'py'; }).length === 2 && !B.skepp.some(function (s) { return s.sida === 'br' && /belmonte|mearim/.test(s.id); }), 'skeppen du tog vid Riachuelo seglar i din linje och inte i deras'); ok(N.skepp.length > 6 && S.nyttSlag('goya', { seed: 5, forra: { grad: 'seger' } }).skepp.length > 6, 'en gammal eller trasig sparning stoppar inte slaget');
var g = [], i; for (i = 0; i < 6; i++) g.push(klart(S.nyttSlag('goya', { seed: 70 + i * 13, forra: R })).grad); function sg(x) { return x === 'seger' || x === 'lysande'; } ok(g.filter(sg).length >= 2 && g.filter(sg).length <= 5, 'Goya går att vinna och att förlora (' + g.join(' ') + ')');

// ── kröken: det tagna pansarskeppet mot pansar ──
['lima', 'monitor'].forEach(function (k) { var P = S.nyttSlag('pansar', { seed: 9, pansar: k }), e = S.spelare(P), l = []; ok(e.id === k && e.fangad && e.f.pansar > 0 && P.skepp.filter(function (s) { return s.sida === 'br'; }).every(function (s) { return s.f.pansar > 0; }), k + ': du står på det skepp du tog, och de andra har också pansar'); for (i = 0; i < 6; i++) l.push(klart(S.nyttSlag('pansar', { seed: 70 + i * 13, pansar: k })).grad); ok(l.filter(sg).length >= 1 && l.filter(sg).length <= 5, k + ': kröken går att vinna och att förlora (' + l.join(' ') + ')'); });
console.log((antal - fel) + ' av ' + antal + ' prov gick bra.'); if (fel) process.exit(1);
