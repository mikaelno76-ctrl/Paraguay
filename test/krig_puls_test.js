/* Provspelare för kriget tillsammans med Pulsen. Kör: node test/krig_puls_test.js
   Frågan: går dörrarna att nå i praktiken, när poängen kommer från Pulsens besökare,
   uppdragen och slagen (alltså utan forskning och fördrag, som i artefakten)?
   Tre sorters spelare (generalen, diplomaten, folkets vän) i två skicklighetsnivåer
   spelar 400 krig var. Ordningen är densamma som på krigsskärmen: noden avgörs, Pulsen
   tar ett steg, ett uppdrag knackar på, annars kanske en besökare. */
'use strict';
var path = require('path'), ROT = path.join(__dirname, '..');
var P0 = require(path.join(ROT, 'js', 'pulsen.js'));
var BESOK = require(path.join(ROT, 'js', 'pulsen_besok.js')).lista;
require(path.join(ROT, 'js', 'falttag', 'ft_regler.js'));
require(path.join(ROT, 'js', 'falttag', 'ft_ai.js'));
require(path.join(ROT, 'js', 'falttag', 'ft_scen.js'));
require(path.join(ROT, 'js', 'falttag', 'ft_krig.js'));
var K = globalThis.FT.Krig;
function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

// Hur ofta spelaren når varje betyg (lysande, seger, taktisk, nederlag)
var SKICK = { skicklig: [0.35, 0.35, 0.2, 0.1], vanlig: [0.12, 0.33, 0.3, 0.25] };
function betyg(r, sk) { var x = r(), f = SKICK[sk]; return x < f[0] ? 'lysande' : x < f[0] + f[1] ? 'seger' : x < f[0] + f[1] + f[2] ? 'taktisk' : 'nederlag'; }
var TYP = {
  generalen: { smak: 'svard', val: { val_ns: 'norr', val_kolonn: 'uruguaiana', val_curupayty: ['forfolj', 'forhandla', 'vanta'], medlarna: ['avsta'], val_lopez: ['folj'] } },
  diplomaten: { smak: 'bordet', val: { val_ns: 'soder', val_kolonn: 'yatay', val_curupayty: ['forhandla', 'forfolj', 'vanta'], medlarna: ['spela', 'avsta'], val_lopez: ['folj'] } },
  folketsVan: { smak: 'folket', val: { val_ns: 'soder', val_kolonn: 'yatay', val_curupayty: ['forhandla', 'vanta'], medlarna: ['avsta'], val_lopez: ['stanna', 'folj'] } }
};
// Samtalen. Mitre i Yataytí Corá ska vara en högoddsare: få får honom att vilja, och en del
// får honom att lova för mycket (kuppen). I freden räcker det alltid att López avgår, men den
// som envisas med att behålla honom kan gå därifrån utan fred. Siffrorna är gissningar.
var MITRE = { bordet: { skicklig: [0.4, 0.15], vanlig: [0.15, 0.2] }, annan: { skicklig: [0.2, 0.1], vanlig: [0.07, 0.1] } };
function samtal(n, r, T, sk) {
  var x = r();
  if (n.id === 'duellen') return x < 0.75 ? 'seger' : 'nederlag';
  if (n.id === 'samtal_mitre') { var m = (T.smak === 'bordet' ? MITRE.bordet : MITRE.annan)[sk]; return x < m[0] ? 'seger' : x < m[0] + m[1] ? 'nederlag' : 'taktisk'; }
  if (n.id === 'h_fred') { var l = sk === 'skicklig' ? 0.15 : 0.05; return x < l ? 'lysande' : x < l + 0.75 ? 'seger' : 'nederlag'; }
  return x < (T.smak === 'bordet' ? 0.85 : 0.5) ? 'seger' : 'taktisk';
}
function ext(P) {
  return { svard: P.antalSteg('svard'), bordet: P.antalSteg('bordet'), folket: P.antalSteg('folket'), ordning: P.lage().ordning,
    bolivia: P.harSteg('bordet', 'santacruz') && P.harSteg('bordet', 'kongressen') };
}
function krig(typNamn, sk, seed) {
  var r = rng(seed), T = TYP[typNamn];
  var P = P0.skapa({ lagring: { las: function () { return null; }, skriv: function () {}, radera: function () {} }, rng: r });
  var S = K.nytt(), vakt = 0, matt = {}, besok = 0;
  while (!S.slut && vakt++ < 80) {
    var n = K.nu(S);
    if (n.id === 'h_curuzu' || n.id === 'h_fred' || n.id === 'medlarna' || n.id === 'h_villeta' || n.id === 'val_lopez') matt[n.id] = K.sparat(S, ext(P));
    if (n.typ === 'val') {
      var alt = K.alternativ(S, ext(P)), vill = T.val[n.id], v = null;
      (Array.isArray(vill) ? vill : [vill]).some(function (id) { var a = alt.filter(function (x) { return x.id === id && x.oppen; })[0]; if (a) v = id; return !!a; });
      if (!v) v = alt.filter(function (x) { return x.oppen; })[0].id;
      var def = n.val.filter(function (x) { return x.id === v; })[0];
      if (def.puls) P.axel(def.puls[0], def.puls[1], 'val');
      K.valj(S, v, ext(P));
    } else if (n.typ === 'scen') K.avgor(S, null, ext(P));
    else {
      var g = n.typ === 'samtal' ? samtal(n, r, T, sk) : betyg(r, sk);
      if (n.spel === 'slag') P.signal('slag_klart'); else if (n.spel === 'marsch') P.signal('marsch'); else if (n.spel === 'riachuelo') P.signal('sjoslag');
      if (n.typ === 'samtal') P.signal('samtal');
      K.avgor(S, g, ext(P));
    }
    P.steg(K.manad(n), 'i');
    if (S.slut) break;
    var u = K.uppdragNu(S, ext(P));
    if (u) {
      K.uppdragVisat(S, u.id);
      var ja = u.axel === T.smak ? r() < 0.95 : r() < 0.35;
      K.uppdragSvar(S, u.id, ja);
      P.axel(u.axel, ja ? 1.6 : -0.6, 'uppdrag');
      if (ja) K.uppdragUtfall(S, u.id, r() < (sk === 'skicklig' ? 0.8 : 0.6));
    } else if (P.dags(r)) {
      var b = P.valjBesok(BESOK, r);
      if (b) { P.visat(b); besok++; P.svara(b, b.axel === T.smak ? r() < 0.95 : r() < 0.2); }
    }
  }
  return { S: S, P: P, matt: matt, besok: besok, sp: K.sparat(S, ext(P)) };
}
var fel = 0;
function koll(namn, ok, info) { console.log((ok ? '  ok   ' : '  FEL  ') + namn + (info ? '  (' + info + ')' : '')); if (!ok) fel++; }
function pr(x) { return Math.round(x * 100) + ' %'; }
function med(a) { if (!a.length) return '–'; a = a.slice().sort(function (x, y) { return x - y; }); return a[Math.floor(a.length / 2)]; }

var N = 400, ut = {};
Object.keys(TYP).forEach(function (t) {
  ['skicklig', 'vanlig'].forEach(function (sk) {
    var slut = {}, ar = {}, steg = 0, besok = 0, vid = { h_curuzu: [], h_fred: [], medlarna: [], h_villeta: [], val_lopez: [] }, upp = 0;
    for (var i = 1; i <= N; i++) {
      var x = krig(t, sk, i * 7919 + t.length * 31 + sk.length);
      var k = x.S.slut ? x.S.slut.typ : 'inget';
      slut[k] = (slut[k] || 0) + 1; if (x.S.slut) ar[k + ' ' + x.S.slut.ar] = (ar[k + ' ' + x.S.slut.ar] || 0) + 1;
      steg += x.S.steg; besok += x.besok;
      upp += x.S.logg.filter(function (l) { return l.upp && l.lyckat; }).length;
      var slag = { h_curuzu: 'teknik', h_fred: 'dipl', medlarna: 'dipl', h_villeta: 'teknik', val_lopez: 'folk' };
      for (var id in x.matt) vid[id].push(x.matt[id][slag[id]]);
    }
    ut[t + '/' + sk] = { slut: slut, ar: ar };
    console.log('\n== ' + t + ', ' + sk + ' (' + N + ' krig)');
    console.log('   slut: ' + Object.keys(ar).sort().map(function (k) { return k + ': ' + pr(ar[k] / N); }).join(', '));
    console.log('   ' + (steg / N).toFixed(1) + ' steg, ' + (besok / N).toFixed(1) + ' besökare och ' + (upp / N).toFixed(1) + ' lyckade uppdrag per krig');
    console.log('   sparat (median) när dörren prövas: Teknik vid Curuzú ' + med(vid.h_curuzu) + ' (krav ' + K.TROSKEL.svard1867 + ', ' + vid.h_curuzu.length + ' krig), Diplomati vid freden 1866 ' + med(vid.h_fred) + ' (krav ' + K.TROSKEL.bord1866 + ', ' + vid.h_fred.length + '), ' +
      'Diplomati vid medlarna ' + med(vid.medlarna) + ' (krav ' + K.TROSKEL.bord1867 + ', ' + vid.medlarna.length + '), Teknik vid Villeta ' + med(vid.h_villeta) + ' (krav ' + K.TROSKEL.svard1868 + ', ' + vid.h_villeta.length + '), Folkets stöd i december 1868 ' + med(vid.val_lopez) + ' (krav ' + K.TROSKEL.folket + ', ' + vid.val_lopez.length + ')');
    koll(t + ', ' + sk + ': alla krig tar slut', !slut.inget);
  });
});
function andel(nyckel, typ) { return (ut[nyckel].slut[typ] || 0) / N; }
console.log('\n== Tabell (andel krig per slut)');
console.log('   | Spelare | Svärdet | Bordet | Folket | Mildare slut | Historiskt slut |');
Object.keys(ut).forEach(function (k) {
  var namn = { generalen: 'Generalen', diplomaten: 'Diplomaten', folketsVan: 'Folkets vän' }[k.split('/')[0]] + ', ' + k.split('/')[1];
  console.log('   | ' + namn + ' | ' + ['svard', 'bordet', 'folket', 'mildare', 'historia'].map(function (t) { return pr(andel(k, t)); }).join(' | ') + ' |');
});
console.log('\n== Går dörrarna att nå?');
koll('den skicklige generalen når Svärdet ganska ofta', andel('generalen/skicklig', 'svard') > 0.25, pr(andel('generalen/skicklig', 'svard')));
koll('den skicklige diplomaten når Bordet ganska ofta', andel('diplomaten/skicklig', 'bordet') > 0.25, pr(andel('diplomaten/skicklig', 'bordet')));
koll('folkets skicklige vän når Folket ganska ofta', andel('folketsVan/skicklig', 'folket') > 0.25, pr(andel('folketsVan/skicklig', 'folket')));
koll('den vanlige generalen kan nå Svärdet', andel('generalen/vanlig', 'svard') > 0.04, pr(andel('generalen/vanlig', 'svard')));
koll('den vanlige diplomaten kan nå Bordet', andel('diplomaten/vanlig', 'bordet') > 0.08, pr(andel('diplomaten/vanlig', 'bordet')));
koll('folkets vanlige vän kan nå Folket', andel('folketsVan/vanlig', 'folket') > 0.08, pr(andel('folketsVan/vanlig', 'folket')));
koll('ingen sorts spelare vinner nästan alltid', ['generalen/skicklig', 'diplomaten/skicklig', 'folketsVan/skicklig'].every(function (k) { return andel(k, 'historia') + andel(k, 'mildare') > 0.1; }),
  ['generalen/skicklig', 'diplomaten/skicklig', 'folketsVan/skicklig'].map(function (k) { return pr(andel(k, 'historia') + andel(k, 'mildare')); }).join(', ') + ' förlorar kriget');
koll('det mildare slutet förekommer', Object.keys(ut).some(function (k) { return andel(k, 'mildare') > 0.02; }));
console.log(fel ? '\n' + fel + ' FEL' : '\nAllt gick igenom.');
process.exit(fel ? 1 : 0);
