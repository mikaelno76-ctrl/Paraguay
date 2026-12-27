/* Provspelare för Pulsen. Kör: node test/pulsen_test.js
   Fyra (fem) sorters spelare spelar 24 steg var, 300 gånger med olika slump.
   Kontrollerar att Pulsen gissar rätt, ändrar sig när Kameleonten byter stil,
   inte tjatar och aldrig slutar erbjuda de andra vägarna. */
'use strict';
var path = require('path');
var P0 = require(path.join(__dirname, '..', 'js', 'pulsen.js'));
var BESOK;
try { BESOK = require(path.join(__dirname, '..', 'js', 'pulsen_besok.js')).lista; } catch (e) { BESOK = null; }
function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
var syntetisk = [];
['svard', 'bordet', 'folket'].forEach(function (a) { for (var i = 0; i < 8; i++) syntetisk.push({ id: a + i, axel: a, namn: a + i }); });

var TYPER = {
  generalen: { smak: 'svard', g: { invasion: 0.7, slag_klart: 0.8, slag_omspel: 0.3, tek_krig: 0.5, samtal: 0.1, tek_folk: 0.05, vapenkop: 0.2 } },
  diplomaten: { smak: 'bordet', g: { samtal: 0.8, gava: 0.6, fordrag: 0.2, handel: 0.4, tek_hybrid: 0.3, slag_klart: 0.3, invasion: 0.05 } },
  folkvannen: { smak: 'folket', g: { tek_folk: 0.6, bygg_folk: 0.5, tork: 0.3, jakt: 0.3, marsch: 0.3, slag_klart: 0.3, samtal: 0.2 } },
  blandaren: { smak: null, g: { invasion: 0.3, slag_klart: 0.4, samtal: 0.4, gava: 0.3, tek_folk: 0.3, bygg_folk: 0.3, tek_krig: 0.3 } }
};
function spela(typNamn, seed, katalog, steg) {
  var r = rng(seed), P = P0.skapa({ lagring: { las: function () { return null; }, skriv: function () {}, radera: function () {} }, rng: r });
  var logg = [], besok = [];
  for (var m = 1; m <= steg; m++) {
    var tn = typeof typNamn === 'function' ? typNamn(m) : typNamn, T = TYPER[tn];
    for (var s in T.g) if (r() < T.g[s]) P.signal(s);
    var l = P.lage();
    if (P.dags(r)) {
      var b = P.valjBesok(katalog, r);
      if (b) {
        P.visat(b);
        var tror = l.ordning;
        besok.push({ m: m, axel: b.axel, minst: l.ledare ? tror[2] : null, ledare: l.ledare });
        var ja = T.smak ? (b.axel === T.smak ? r() < 0.95 : r() < 0.2) : r() < 0.5;
        P.svara(b, ja);
      }
    }
    P.steg('steg ' + m);
    logg.push({ m: m, typ: tn, ledare: P.lage().ledare });
  }
  return { P: P, logg: logg, besok: besok };
}
var fel = 0;
function koll(namn, ok, info) { console.log((ok ? '  ok   ' : '  FEL  ') + namn + (info ? '  (' + info + ')' : '')); if (!ok) fel++; }
function pr(x) { return Math.round(x * 100) + ' %'; }

function provKatalog(katalog, namn) {
  console.log('\n== ' + namn + ' (' + katalog.length + ' besökare)');
  var N = 300;
  ['generalen', 'diplomaten', 'folkvannen'].forEach(function (t) {
    var ratt = 0, tot = 0, besok = 0, egna = 0, minst = 0, medLedare = 0, axlar = { svard: 0, bordet: 0, folket: 0 };
    for (var s = 1; s <= N; s++) {
      var x = spela(t, s * 7919 + t.length, katalog, 24);
      x.logg.forEach(function (e) { if (e.m >= 6) { tot++; if (e.ledare === TYPER[t].smak) ratt++; } });
      x.besok.forEach(function (b) { besok++; axlar[b.axel]++; if (b.axel === TYPER[t].smak) egna++; if (b.minst) { medLedare++; if (b.axel === b.minst) minst++; } });
    }
    koll(t + ': gissar rätt från steg 6', ratt / tot > 0.85, pr(ratt / tot));
    koll(t + ': de flesta besök från rätt väg', egna / besok > 0.5 && egna / besok < 0.85, pr(egna / besok));
    koll(t + ': ungefär var fjärde besök från den väg motorn tror minst på', minst / medLedare > 0.2 && minst / medLedare < 0.42, pr(minst / medLedare));
    koll(t + ': alla tre vägarna får besök', axlar.svard > 0 && axlar.bordet > 0 && axlar.folket > 0, JSON.stringify(axlar));
    koll(t + ': inte för tätt (besök per spel)', besok / N <= 9 && besok / N >= 4, (besok / N).toFixed(1) + ' besök på 24 steg');
  });
  // Kameleonten: diplomat i 12 steg, sedan general
  var latens = [], hittad = 0, N2 = 300;
  for (var s = 1; s <= N2; s++) {
    var x = spela(function (m) { return m <= 12 ? 'diplomaten' : 'generalen'; }, s * 104729, katalog, 24);
    var forsta = null; x.logg.forEach(function (e) { if (e.m > 12 && forsta == null && e.ledare === 'svard') forsta = e.m - 12; });
    if (forsta != null) { hittad++; latens.push(forsta); }
  }
  latens.sort(function (a, b) { return a - b; });
  var median = latens[latens.length >> 1], p90 = latens[Math.floor(latens.length * 0.9)];
  koll('kameleonten: bytet upptäcks', hittad / N2 > 0.97, pr(hittad / N2));
  koll('kameleonten: upptäckt inom ungefär fem steg (median)', median <= 5, 'median ' + median + ' steg, 90 % inom ' + p90);
  var x2 = spela(function (m) { return m <= 12 ? 'diplomaten' : 'generalen'; }, 42, katalog, 24);
  koll('kameleonten: avslöjandet nämner bytet', x2.P.avslojande().join(' ').indexOf('började du bygga kanoner') >= 0, x2.P.avslojande()[1]);
  // Blandaren ska inte låsas fast
  var lasta = 0;
  for (s = 1; s <= 200; s++) { var x3 = spela('blandaren', s * 31, katalog, 24); var L = x3.logg.slice(6).map(function (e) { return e.ledare; }); if (L.every(function (v) { return v === L[0] && v; })) lasta++; }
  koll('blandaren: låses inte fast i en roll', lasta / 200 < 0.5, pr(lasta / 200) + ' låsta');
  return x2;
}
var x = provKatalog(syntetisk, 'Syntetisk katalog');
if (BESOK) {
  var y = provKatalog(BESOK, 'Riktiga besökare (pulsen_besok.js)');
  console.log('\nExempel på avslöjande (Kameleonten):\n  ' + y.P.avslojande().join('\n  '));
}
// Utfallskön mot ett låtsas-GameState
var P = P0.skapa({ lagring: { las: function () { return null; }, skriv: function () {}, radera: function () {} } });
P.koa({ typ: 'relation', land: 'peru', v: 10, fran: 'Sändebudet' }); P.koa({ typ: 'resurs', nyckel: 'food', v: 80, text: 'mat +80' }); P.koa({ typ: 'fort', prov: 'asuncion', v: 1 }); P.koa({ typ: 'okand' });
var logg = [], GS = { data: { diplomacy: { peru: { name: 'Peru', relation: 60 } }, resources: { food: 100 }, provinces: { asuncion: { name: 'Asunción', fort: 3 } }, covert: {} }, addLog: function (t) { logg.push(t); }, save: function () {} };
var t = P.tillampa(GS);
koll('utfallskön: relation, resurs och befästning', GS.data.diplomacy.peru.relation === 70 && GS.data.resources.food === 180 && GS.data.provinces.asuncion.fort === 4 && logg.length === 3, t.join(' | '));
koll('utfallskön: okända utfall ligger kvar', P.ko().length === 1);
console.log(fel ? '\n' + fel + ' FEL' : '\nAllt gick igenom.');
process.exit(fel ? 1 : 0);
