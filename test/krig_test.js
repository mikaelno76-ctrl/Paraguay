/* Provspelare för krigets träd. Kör: node test/krig_test.js
   Låtsasspelare går igenom hela kriget utan skärm. Kontrollerar att
   - varje väg slutar i en dörr och ingen fastnar,
   - varje nod, varje uppdrag och varje dörr går att nå,
   - de olika spelartyperna hamnar i det slut som trädet lovar,
   - det som dörrarna kräver stämmer med trösklarna. */
'use strict';
var path = require('path');
var R = path.join(__dirname, '..', 'js', 'falttag');
['ft_regler.js', 'ft_ai.js', 'ft_scen.js', 'ft_tal_data.js', 'ft_krig.js'].forEach(function (f) { require(path.join(R, f)); });
var K = globalThis.FT.Krig;
function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
var fel = 0;
function koll(namn, ok, info) { console.log((ok ? '  ok   ' : '  FEL  ') + namn + (info ? '  (' + info + ')' : '')); if (!ok) fel++; }

function spela(pol, seed) {
  var r = rng(seed || 1), S = K.nytt(), n = 0, vag = [], upp = [];
  while (!S.slut && n++ < 200) {
    var ext = pol.ext ? pol.ext(S, r) : {};
    var u, vakt = 0;
    while ((u = K.uppdragNu(S, ext)) && vakt++ < 6) {
      K.uppdragVisat(S, u.id);
      var ja = pol.uppdrag ? pol.uppdrag(u, S, r) : false;
      K.uppdragSvar(S, u.id, ja);
      if (!ja) break;
      K.uppdragUtfall(S, u.id, pol.lyckas ? pol.lyckas(u, S, r) : true); upp.push(u.id);
    }
    var nod = K.nu(S); vag.push(nod.id);
    if (nod.typ === 'val') {
      var alt = K.alternativ(S, ext).filter(function (a) { return a.oppen; });
      K.valj(S, pol.val(nod, alt, S, r), ext);
    } else if (nod.typ === 'scen') K.avgor(S, null, ext);
    else K.avgor(S, pol.grad(nod, S, r), ext);
  }
  return { S: S, vag: vag, upp: upp, n: n };
}
function hist(nod) { if (nod.hist) return nod.hist; var u = K.utfall(nod).filter(function (x) { return x.hist; })[0]; return u ? u.g : 'nederlag'; }
function forst(alt, onskade) { for (var i = 0; i < onskade.length; i++) for (var j = 0; j < alt.length; j++) if (alt[j].id === onskade[i]) return alt[j].id; return alt[alt.length - 1].id; }
function steg(S, per, max) { return Math.min(max, Math.floor(S.steg / per)); }

var POL = {
  historikern: { grad: hist, val: function (n, alt) { return forst(alt, ['norr', 'uruguaiana', 'vanta', 'avsta', 'folj']); } },
  generalen: { grad: function () { return 'lysande'; }, val: function (n, alt) { return forst(alt, ['norr', 'uruguaiana', 'forfolj', 'avsta', 'folj']); },
    uppdrag: function (u) { return u.axel === 'svard'; }, ext: function (S) { return { svard: steg(S, 4, 5), ordning: ['svard', 'bordet', 'folket'] }; } },
  generalenSomIngetSparat: { grad: function () { return 'lysande'; }, val: function (n, alt) { return forst(alt, ['norr', 'uruguaiana', 'forfolj', 'avsta', 'folj']); } },
  generalenMedVanner: { grad: function () { return 'seger'; }, val: function (n, alt) { return forst(alt, ['norr', 'yatay', 'vanta', 'avsta', 'folj']); }, uppdrag: function (u) { return u.id === 'urquiza'; } },
  diplomaten: { grad: function (n) { return n.id === 'curupayty' || n.typ === 'samtal' ? 'seger' : 'taktisk'; }, val: function (n, alt) { return forst(alt, ['soder', 'yatay', 'forhandla', 'spela', 'folj']); },
    uppdrag: function (u) { return u.axel === 'bordet'; }, ext: function (S) { return { bordet: steg(S, 4, 5), ordning: ['bordet', 'folket', 'svard'] }; } },
  denTalmodigeDiplomaten: { grad: function (n) { return n.typ === 'samtal' ? 'taktisk' : hist(n); }, val: function (n, alt) { return forst(alt, ['norr', 'uruguaiana', 'vanta', 'spela', 'folj']); },
    uppdrag: function (u) { return u.axel === 'bordet'; }, ext: function (S) { return { bordet: steg(S, 3, 5), ordning: ['bordet', 'folket', 'svard'] }; } },
  folketsVan: { grad: function (n) { return n.id === 'duellen' ? 'seger' : hist(n); }, val: function (n, alt) { return forst(alt, ['norr', 'uruguaiana', 'vanta', 'avsta', 'stanna', 'folj']); },
    uppdrag: function (u) { return u.axel === 'folket'; }, ext: function (S) { return { folket: steg(S, 5, 5), ordning: ['folket', 'bordet', 'svard'] }; } },
  brevbararen: { grad: hist, val: function (n, alt) { return forst(alt, ['norr', 'uruguaiana', 'vanta', 'avsta', 'folj']); }, uppdrag: function (u) { return u.id === 'brevet' || u.id === 'sjukhuset'; } },
  denSeneGeneralen: { grad: function (n) { return n.akt >= 2 ? 'seger' : hist(n); }, val: function (n, alt) { return forst(alt, ['norr', 'uruguaiana', 'vanta', 'avsta', 'folj']); },
    uppdrag: function (u) { return u.axel === 'svard'; }, ext: function (S) { return { svard: steg(S, 4, 5), ordning: ['svard', 'bordet', 'folket'] }; } }
};
function kor(namn) { var x = spela(POL[namn]); x.namn = namn; return x; }
function slutText(x) { return x.S.slut ? x.S.slut.typ + ' ' + x.S.slut.ar + (x.S.slut.exil ? ' (exil)' : '') : 'INGET SLUT'; }

console.log('== Spelartyperna');
var h = kor('historikern');
koll('historikern: slutar som i historien', h.S.slut && h.S.slut.typ === 'historia' && !h.S.slut.exil, slutText(h) + ', ' + h.vag.length + ' steg');
koll('historikern: läget rubbas inte', h.S.lage === 0, 'läget ' + h.S.lage);
koll('historikern: går igenom alla fem akter utan vad om-grenar', h.vag.every(function (id) { return !K.nod(id).hyp; }) && [0, 1, 2, 3, 4].every(function (a) { return h.vag.some(function (id) { return K.nod(id).akt === a; }); }), h.vag.join(' › '));
koll('historikern: minnesstunden vid Acosta Ñu finns med', h.vag.indexOf('acosta') >= 0);
var g = kor('generalen');
koll('generalen: militär seger 1867 med sparad teknik', g.S.slut && g.S.slut.typ === 'svard' && g.S.slut.ar === 1867, slutText(g) + ', teknik ' + K.sparat(g.S, POL.generalen.ext(g.S)).teknik);
var g0 = kor('generalenSomIngetSparat');
koll('generalen som inget sparat: ingen dörr för Svärdet trots bara lysande segrar', g0.S.slut && g0.S.slut.typ !== 'svard', slutText(g0) + ', teknik ' + K.sparat(g0.S, {}).teknik);
var gv = kor('generalenMedVanner');
koll('generalen med vänner i Entre Ríos: Montevideo 1865', gv.S.slut && gv.S.slut.typ === 'svard' && gv.S.slut.ar === 1865, slutText(gv));
var gs = kor('denSeneGeneralen');
koll('den sene generalen: militär seger 1868', gs.S.slut && gs.S.slut.typ === 'svard' && gs.S.slut.ar === 1868, slutText(gs) + ', teknik ' + K.sparat(gs.S, POL.denSeneGeneralen.ext(gs.S)).teknik);
var d = kor('diplomaten');
koll('diplomaten: fred 1866', d.S.slut && d.S.slut.typ === 'bordet' && d.S.slut.ar === 1866, slutText(d) + ', diplomati ' + K.sparat(d.S, POL.diplomaten.ext(d.S)).dipl);
var dt = kor('denTalmodigeDiplomaten');
koll('den tålmodige diplomaten: fred 1867 hos medlarna', dt.S.slut && dt.S.slut.typ === 'bordet' && dt.S.slut.ar === 1867, slutText(dt) + ', diplomati ' + K.sparat(dt.S, POL.denTalmodigeDiplomaten.ext(dt.S)).dipl);
var f = kor('folketsVan');
koll('folkets vän: duellen och demokratin', f.S.slut && f.S.slut.typ === 'folket', slutText(f) + ', folkets stöd ' + K.sparat(f.S, POL.folketsVan.ext(f.S)).folk);
var b = kor('brevbararen');
koll('brevbäraren: ett mildare slut 1869, utan Acosta Ñu', b.S.slut && b.S.slut.typ === 'mildare' && b.vag.indexOf('acosta') < 0 && b.vag.indexOf('piribebuy') >= 0, slutText(b));
koll('brevbäraren: sjukhuset är med i slutet', b.S.slut && b.S.slut.sjukhus === true);

console.log('\n== Slumpvandrare (20 000 krig)');
var slumpPol = {
  grad: function (n, S, r) { var u = K.utfall(n); return u[Math.floor(r() * u.length)].g; },
  val: function (n, alt, S, r) { return alt[Math.floor(r() * alt.length)].id; },
  uppdrag: function (u, S, r) { return r() < 0.6; }, lyckas: function (u, S, r) { return r() < 0.6; },
  ext: function (S, r) { return { svard: Math.floor(r() * 6), bordet: Math.floor(r() * 6), folket: Math.floor(r() * 6), bolivia: r() < 0.3, ordning: r() < 0.5 ? ['svard', 'bordet', 'folket'] : ['folket', 'bordet', 'svard'] }; }
};
var sett = {}, dorrar = {}, uppSett = {}, maxSteg = 0, utan = 0, summaSteg = 0, N = 20000, kast = 0;
for (var i = 1; i <= N; i++) {
  var x;
  try { x = spela(slumpPol, i * 7919); } catch (e) { kast++; if (kast < 4) console.log('    kastade: ' + e.message); continue; }
  if (!x.S.slut) { utan++; continue; }
  x.vag.forEach(function (id) { sett[id] = (sett[id] || 0) + 1; }); sett[x.S.slut.dorr] = (sett[x.S.slut.dorr] || 0) + 1;
  x.upp.forEach(function (id) { uppSett[id] = (uppSett[id] || 0) + 1; });
  var nyckel = x.S.slut.typ + ' ' + x.S.slut.ar + (x.S.slut.exil ? ' exil' : ''); dorrar[nyckel] = (dorrar[nyckel] || 0) + 1;
  maxSteg = Math.max(maxSteg, x.vag.length); summaSteg += x.vag.length;
}
koll('inget krig kastar fel', kast === 0, kast + ' fel');
koll('varje krig slutar i en dörr', utan === 0, utan + ' utan slut');
var onadda = K.NODER.filter(function (n) { return !sett[n.id]; }).map(function (n) { return n.id; });
koll('varje nod går att nå', onadda.length === 0, onadda.length ? 'onådda: ' + onadda.join(', ') : K.NODER.length + ' noder');
var uppOnadda = K.UPPDRAG.filter(function (u) { return !uppSett[u.id]; }).map(function (u) { return u.id; });
koll('varje uppdrag knackar på', uppOnadda.length === 0, uppOnadda.length ? 'saknas: ' + uppOnadda.join(', ') : K.UPPDRAG.length + ' uppdrag');
var allaDorrar = K.NODER.filter(function (n) { return n.typ === 'dorr'; });
koll('alla ' + allaDorrar.length + ' dörrar öppnas någon gång', allaDorrar.every(function (n) { return sett[n.id]; }));
koll('kriget blir lagom långt', maxSteg <= 45 && summaSteg / N >= 8, 'i snitt ' + (summaSteg / N).toFixed(1) + ' steg, längst ' + maxSteg);
console.log('    slut bland slumpvandrarna: ' + Object.keys(dorrar).sort().map(function (k) { return k + ' ' + Math.round(100 * dorrar[k] / N) + ' %'; }).join(', '));

console.log('\n== Uppdragens fönster');
K.UPPDRAG.forEach(function (u) { u.vid.forEach(function (id) { if (!K.nod(id)) koll('uppdraget ' + u.id + ' pekar på en nod som finns', false, id); }); });
koll('alla uppdragsfönster pekar på noder som finns', true);
var S2 = K.nytt(); S2.pos = 'corrientes';
var u1 = K.uppdragNu(S2, {}); K.uppdragVisat(S2, u1.id); K.uppdragSvar(S2, u1.id, false);
koll('ett nej: uppdraget knackar inte igen på samma ställe', K.uppdragNu(S2, {}) === null, u1.id);
S2.steg++; S2.pos = 'riachuelo';
var u2 = K.uppdragNu(S2, { ordning: ['svard', 'bordet', 'folket'] });
koll('men det kommer tillbaka en gång vid nästa nod', u2 && u2.id === 'templet', u2 && u2.id);
K.uppdragVisat(S2, 'templet'); K.uppdragSvar(S2, 'templet', false); S2.steg++;
var u3 = K.uppdragNu(S2, {});
koll('efter två nej kommer det inte mer', !u3 || u3.id !== 'templet', u3 ? u3.id : 'inget');

console.log('\n== Reglerna från fråga 26–34');
var R = K.nytt(); R.pos = 'curupayty';
koll('ett slag får ett enda försök', K.rapport(R, 'curupayty', 'nederlag') === true && K.rapport(R, 'curupayty', 'lysande') === false && K.vantar(R) === 'nederlag');
K.avgor(R, 'nederlag', {});
koll('förlust vid Curupayty öppnar grenen', R.pos === 'h_genombrott', R.pos);
K.avgor(R, null, {});
koll('utan folkets stöd är kriget förlorat 1867', R.slut && R.slut.typ === 'historia' && R.slut.ar === 1867 && R.slut.tidigt, JSON.stringify(R.slut));
R = K.nytt(); R.pos = 'h_genombrott'; R.bonus.folk = K.TROSKEL.resning; K.avgor(R, null, {});
koll('med folkets stöd reser sig folket', R.pos === 'resningen', R.pos);
K.avgor(R, 'seger', {}); koll('och López kan fås att lämna makten', R.slut && R.slut.typ === 'folket' && R.slut.ar === 1867);
R = K.nytt(); R.pos = 'koleran';
koll('ett moment får göras om, det bästa räknas', K.rapport(R, 'koleran', 'nederlag') && K.rapport(R, 'koleran', 'seger') && K.vantar(R) === 'seger' && R.fors.koleran === 1);
K.BYGGE = false;
koll('hoppa över måste förtjänas', K.hoppa(R, {}).far === false && K.hoppa(R, {}).kvar === 2);
K.misslyckat(R, 'koleran', 2);
koll('efter tre misslyckanden: det sämsta resultatet', K.hoppa(R, {}).far && K.hoppa(R, {}).grad === 'nederlag');
var R2 = K.nytt(); R2.pos = 'koleran';
koll('ett klarat moment hoppas över fritt', K.hoppa(R2, { kolera: 'seger' }).grad === 'seger');
K.BYGGE = true; koll('medan vi bygger finns knappen alltid', K.hoppa(R2, {}).typ === 'bygge');
R = K.nytt(); R.pos = 'bellaco'; R.bonus.teknik = 2;
koll('sparade poäng kan läggas på ett slag', K.satsa(R, 'teknik', {}) && K.insatsNu(R) === 1 && K.sparat(R, {}).teknik === 1);
koll('men inte poäng man inte har', K.satsa(R, 'dipl', {}) === false);
koll('forskad teknik förbrukas inte', K.satsa(R, 'teknik', { tekKrig: 3 }) && K.sparat(R, { tekKrig: 3 }).teknik === 3);
R.pos = 'koleran'; koll('och bara på slag på kartan', K.kanSatsa(R, 'teknik', { tekKrig: 3 }) === false);
R = K.nytt();
var nd = K.uppdragUtfall(R, 'krut', 'dyrt', { saker: ['stubin'] });
koll('lyckat men dyrt: belöningen kommer, och någon är skadad', R.flag.krut === true && !!R.elit.skadad && R.upp.krut.utfall === 'dyrt' && R.elit.saker[0] === 'stubin', nd.join(' | '));
K.uppdragUtfall(R, 'bron', false);
koll('misslyckat: ingen belöning, och den skadade har läkt', !R.flag.bron && R.elit.skadad === null && R.upp.bron.utfall === 'misslyckat');
koll('betyg blir ett av tre slut', K.uppdragSlut('lysande') === 'lyckat' && K.uppdragSlut('taktisk') === 'dyrt' && K.uppdragSlut('nederlag') === 'misslyckat');
K.uppdragUtfall(R, 'typen', true); K.uppdragUtfall(R, 'urquiza', true);
koll('färdigheten växer med uppdragen', K.elitNu(R).niva.rojas >= 2, JSON.stringify(K.elitNu(R).niva));
Object.keys(K.SAKER).forEach(function (k) { if (!K.uppdrag(K.SAKER[k].hjalper) || !K.ELIT[K.SAKER[k].agare]) koll('föremålet ' + k + ' hör hemma någonstans', false); });

console.log('\n== Sparningen');
R = K.nytt(); R.pos = 'bellaco';
koll('ingen sparning utan anledning', K.farSpara(R) === null);
var svagt = K.lagerBetyg({ feber: 1.2, mass: 0.9, dys: 1.8, vila: 0.4, sak: 0.3 }, [{ typ: 'forl' }]), bra = K.lagerBetyg({ feber: 0.4, mass: 0.3, dys: 0.5, vila: 0.8, sak: 0.45 }, [{ typ: 'forl' }, { typ: 'lat' }, { typ: 'vat' }, { typ: 'kok' }]);
koll('ett slarvigt läger godkänns inte', !svagt.godkant && K.lagerKlart(R, svagt) === false && K.farSpara(R) === null, svagt.n + ' av ' + svagt.av);
koll('ett bra läger utan latriner godkänns inte heller', !K.lagerBetyg({ feber: 0.4, mass: 0.3, dys: 0.5, vila: 0.8, sak: 0.7 }, [{ typ: 'forl' }]).godkant);
koll('ett väl lagt läger ger rätt att spara före slaget', bra.godkant && K.lagerKlart(R, bra) && K.farSpara(R).typ === 'lager', bra.n + ' av ' + bra.av);
K.rapport(R, 'bellaco', 'seger'); koll('men inte när slaget är utkämpat', K.farSpara(R) === null);
R = K.nytt(); R.pos = 'koleran'; koll('läger slås bara före slag på kartan', K.kanSlaLager(R) === false);
K.uppdragUtfall(R, 'pampan', 'misslyckat'); koll('ett avslutat elituppdrag ger rätt att spara, hur det än gick', K.farSpara(R) && K.farSpara(R).typ === 'uppdrag');
K.avgor(R, 'seger', {}); koll('rätten gäller tills kriget går vidare', K.farSpara(R) === null);

console.log('\n== Det du har ändrat märks i de slag som kommer');
(function () {
  var S = K.nytt(); Object.assign(S.flag, { blancos: 1, floden: 1, pansar: 'lima' }); S.res.h_goya = 'seger'; S.res.h_pansar = 'lysande';
  koll('fem ändringar går att göra, och alla syns i högkvarteret', K.ANDRAT.length === 5 && K.andrat(S).length === 5 && K.andrat(K.nytt()).length === 0);
  K.ANDRAT.forEach(function (a) { koll(a.id + ': hör till ett uppdrag som finns', K.NODER.some(function (n) { return n.id === a.nod; })); var t = K.nyAndring(K.nytt(), a.nod, 'nederlag'), v = K.nyAndring(S, a.nod, 'seger'); koll(a.id + ': både vinst och förlust säger något', v.typ === 'plus' && v.framat.length > 0 && t.typ === 'minus' && !!t.namn && !!t.text); });
  K.ANDRAT.forEach(function (a) { Object.keys(a.slag).forEach(function (sc) { var d = globalThis.FT.SCEN[sc] || globalThis.FT.KAMPANJ && (globalThis.FT.KAMPANJ[sc] || {}).scen, namn = JSON.stringify(d); koll(a.id + ' i ' + sc + ': förbanden som fattas finns i slaget', !!d && a.slag[sc].bort.every(function (n) { return namn.indexOf('"' + n + '"') >= 0; }), a.slag[sc].bort.join(', ')); }); });
  // Egna förband som kommer till: Blancos frivilliga, och skeppen vid Paso de la Patria
  var FTT = globalThis.FT; function slag(id, S2) { var a = K.slagAndring(S2, id); return FTT.nytt(FTT.SCEN[id], { seed: 7, bort: a.bort, till: a.till, senare: a.senare, strand: a.strand }); }
  function finns(G, namn) { return G.enh.filter(function (u) { return u.alive && u.namn === namn; })[0]; }
  function tillTur(G, n) { while (!G.over && !(G.tur === n && G.sida === 'py')) FTT.slutaTur(G); return G; }
  ['bellaco', 'tuyuti'].forEach(function (id) { var u = finns(slag(id, S), 'Voluntarios de Paysandú'); koll(id + ': Blancos frivilliga står på din sida, i egna linjer', !!u && u.sida === 'py' && u.r <= 2 && u.str < 10); koll(id + ': utan räddade Blancos kommer de inte', !finns(slag(id, K.nytt()), 'Voluntarios de Paysandú')); });
  var P0 = tillTur(slag('h_patria', K.nytt()), 5), P1 = slag('h_patria', S); koll('Paso de la Patria: skeppen är inte där från början', !finns(P1, 'Tacuarí')); tillTur(P1, 4);
  koll('de kommer tur 4, två stycken, på floden', P1.enh.filter(function (u) { return u.sida === 'py' && u.T.mt === 3 && FTT.terr(P1, u.q, u.r).naval; }).length === 2 && !!finns(P1, 'Tacuarí')); koll('men inte utan seger vid Goya', !P0.enh.some(function (u) { return u.sida === 'py' && u.T.mt === 3; }));
  function namn(d) { S.mom = { h_goya: d }; return K.skeppVidPatria(S).map(function (s) { return s.join(':'); }).join(' '); }
  koll('ett taget skepp går före de egna', namn({ egna: ['Yporá', 'Tacuarí'], tagna: ['Mearim', 'Ipiranga'] }) === 'vap_py:Tacuarí tag_py:Mearim', namn({ egna: ['Yporá', 'Tacuarí'], tagna: ['Mearim'] })); koll('inga tagna: två egna', namn({ egna: ['Yporá', 'Tacuarí'], tagna: [] }) === 'vap_py:Tacuarí vap_py:Yporá'); koll('bara ett kvar: då kommer ett', namn({ egna: ['Tacuarí'], tagna: [] }) === 'vap_py:Tacuarí' && K.slagAndring(S, 'h_patria').senare[0].enheter.length === 1);
  S.mom = { h_goya: { egna: ['Tacuarí'], tagna: ['Ivaí'], borta: ['Ivaí'] } }; var P2 = tillTur(slag('h_patria', S), 4); koll('ett skepp som togs vid Goya ligger inte kvar hos fienden', P2.enh.filter(function (u) { return u.namn === 'Ivaí'; }).length === 1 && finns(P2, 'Ivaí').sida === 'py'); S.mom = {};
  (function () { var a = K.slagAndring(S, 'h_patria'), G = FTT.nytt(FTT.SCEN.h_patria, { seed: 7, bort: a.bort, senare: a.senare, evak: true }); tillTur(G, 4); FTT._doda(G, finns(G, 'Tacuarí')); koll('ett sänkt skepp bärs inte till fältsjukhuset', !G.evak.pa && G.evak.kvar === 1); })();
  // Fiendens svar på skeppen: kanonerna till stranden, och ryttare mot ammunitionsvagnarna
  (function () {
    require('../js/falttag/ft_ai.js'); var G0 = slag('h_patria', K.nytt()); koll('utan skepp: inga vagnar, inget svar', !G0.strand && G0.mal.length === 3 && G0.senare.length === 0);
    var G = slag('h_patria', S), v = G.mal.filter(function (m) { return m.egen; })[0]; koll('med skepp: vagnarna är dina och räknas inte som mål', G.mal.length === 4 && v && v.agare === 'py' && FTT.dom(G, true) === null);
    while (!G.over && !(G.tur === 4 && G.sida === 'al')) { if (G.sida === 'al') FTT.AI.helTur(G); FTT.slutaTur(G); }
    function bredd() { var sk = G.enh.filter(function (u) { return u.alive && u.sida === 'py' && u.T.mt === 3; }); return G.enh.filter(function (u) { return /^Mallet I/.test(u.namn) && u.alive && sk.some(function (e) { return FTT.dist(u.q, u.r, e.q, e.r) <= 3; }); }).length; }
    koll('tur 4 kommer två batterier till', !!finns(G, 'Mallet II') && !!finns(G, 'Mallet III')); var nar0 = bredd(); function kraft() { return G.enh.reduce(function (n, u) { return n + (u.alive && u.sida === 'py' && u.T.mt === 3 ? u.str : 0); }, 0); }
    for (var t = 0; t < 11 && !G.over; t++) { if (G.sida === 'al') FTT.AI.helTur(G); FTT.slutaTur(G); if (G.tur === 6 && G.sida === 'py') koll('kanonerna har sökt sig till stranden', bredd() > nar0, nar0 + ' → ' + bredd()); }
    koll('skepp som ligger stilla är borta efter några turer', kraft() <= 7, kraft() + ' av 14 kvar tur ' + G.tur);
    var R2 = slag('h_patria', S); R2.enh.forEach(function (u) { if (u.sida === 'py' && u.namn !== 'Batallón 6') { u.alive = false; R2.at[u.r * R2.W + u.q] = null; } }); FTT.synfalt(R2);      // lämnade vagnar: ingen i närheten
    while (!R2.over && !FTT.utanVagnar(R2, 'py') && R2.tur < 11) { if (R2.sida === 'al') FTT.AI.helTur(R2); if (!FTT.utanVagnar(R2, 'py')) FTT.slutaTur(R2); } koll('lämnas vagnarna ensamma tar ryttarna dem', FTT.utanVagnar(R2, 'py') && R2.tur >= 6 && R2.tur <= 9, 'tur ' + R2.tur);
    var H = slag('h_patria', S), w = H.mal.filter(function (m) { return m.egen; })[0], u = H.enh.filter(function (x) { return x.sida === 'py' && x.T.kl === 'inf'; })[0]; u.ammo = 1; koll('med vagnarna går det att fylla på', FTT.kanFyllaPa(H, u)); H.mal.forEach(function (m) { m.agare = 'py'; }); koll('alla mål i tid: lysande', FTT.dom(H, true) === 'lysande'); w.agare = 'al'; koll('utan vagnarna går det inte att fylla på, och segern är inte lysande', !FTT.kanFyllaPa(H, u) && FTT.dom(H, true) === 'seger');
  })();
  // Fällan vid Villeta: färjorna, utbrytningen och pansarskeppet som togs från kanoterna
  (function () {
    var U0 = K.nytt(), LI = K.nytt(), MO = K.nytt(), FO = K.nytt(); [LI, MO, FO].forEach(function (x, i) { x.flag.pansar = i === 1 ? 'monitor' : 'lima'; x.res.h_pansar = i === 2 ? 'nederlag' : 'seger'; });
    function egna(G) { return G.enh.filter(function (u) { return u.sida === 'py' && u.T.mt === 3; }).map(function (u) { return u.typ; }).join(); } koll('Villeta går att spela', K.spelbar(K.nod('h_villeta')));
    koll('pansarskeppet är med bara om det finns kvar', egna(slag('h_villeta', U0)) === '' && egna(slag('h_villeta', LI)) === 'enc_py' && egna(slag('h_villeta', MO)) === 'mon_py' && egna(slag('h_villeta', FO)) === '');
    function landat(G, flytta) { var n = 0; while (!G.over && G.tur < 9) { if (flytta && G.sida === 'py' && G.tur <= 2) { var sk = G.enh.filter(function (u) { return u.sida === 'py' && u.T.mt === 3; })[0], rv = FTT.rackvidd(G, sk), b = null; Object.keys(rv).forEach(function (k) { var d = FTT.dist(k % G.W, (k / G.W) | 0, 3, 7); if (rv[k].stopp && (b == null || d < b.d)) b = { d: d, k: +k }; }); FTT.flytta(G, sk, b.k % G.W, (b.k / G.W) | 0, rv); } FTT.slutaTur(G).forEach(function (e) { if (e.visa === 'ypane') n += e.ids.length; }); } return n; }
    koll('färjorna sätter i land tre bataljoner', landat(slag('h_villeta', U0)) === 3); koll('ligger pansarskeppet i leden kommer ingen', landat(slag('h_villeta', LI), true) === 0);
    var T0 = slag('h_villeta', U0); T0.mal[0].agare = 'py'; koll('är landningsplatsen tagen kommer ingen heller', landat(T0) === 0);
    var G = slag('h_villeta', LI), kan = finns(G, 'Mallet III'), sk = finns(G, 'Lima Barros'); G.at[sk.r * G.W + sk.q] = null; sk.q = 3; sk.r = 6; G.at[6 * G.W + 3] = sk; FTT.synfalt(G); var ut = FTT.uppskatta(G, kan, sk, 400); koll('fältkanoner studsar mot pansaret', ut.dF < 1, 'förlust per salva ' + ut.dF.toFixed(2));
    var W = slag('h_villeta', U0); function mot() { return W.enh.filter(function (u) { return u.mot === 'villeta' && u.alive; }); } W.enh.forEach(function (u) { if (u.sida === 'py') { u.alive = false; W.at[u.r * W.W + u.q] = null; } }); FTT.nyEnhet(W, ['inf_py', 'Kvar', 21, 13, {}]); FTT.synfalt(W);
    while (W.tur < 6) { if (W.sida === 'al') FTT.AI.helTur(W); FTT.slutaTur(W); } koll('före tur 6 står de kvar', mot().every(function (u) { return u.r <= 10; })); while (W.tur < 11 && !FTT.tappat(W, 'py') && !W.over) { if (W.sida === 'al') FTT.AI.helTur(W); if (!FTT.tappat(W, 'py')) FTT.slutaTur(W); } koll('sedan bryter de sig ut mot Villeta', !!FTT.tappat(W, 'py'), 'tur ' + W.tur);
    W.mal.forEach(function (m) { m.agare = m.egen ? 'al' : 'py'; }); W.tur = 8; koll('är Villeta tappat blir segern inte lysande, men ammunitionen finns', FTT.dom(W, true) === 'seger' && !FTT.utanVagnar(W, 'py')); W.mal.forEach(function (m) { m.agare = 'py'; }); koll('annars lysande', FTT.dom(W, true) === 'lysande');
  })();
  // Ytororó: bron, Caxias och det elitstyrkan gjorde natten före
  (function () {
    var U0 = K.nytt(), SP = K.nytt(), ST = K.nytt(); SP.flag.bron = true; ST.flag.bron_star = true; function s2(x) { var a = K.slagAndring(x, 'ytororo'); return FTT.nytt(FTT.SCEN.ytororo, { seed: 7, bort: a.bort, till: a.till, terr: a.terr }); }
    koll('Ytororó går att spela', K.spelbar(K.nod('ytororo'))); var A = s2(U0), E = s2(SP); koll('bron står om ingen har rört den', FTT.terr(A, 10, 5).bro && FTT.kostnad(A, A.enh[0], 10, 5) === 1 && FTT.terr(s2(ST), 10, 5).bro);
    koll('är den sprängd måste de vada, och kartan säger det', !FTT.terr(E, 10, 5).bro && FTT.kostnad(E, E.enh[0], 10, 5) >= 99 && E.etiketter.some(function (e) { return e[2] === 'Den sprängda bron'; }) && A.etiketter.some(function (e) { return e[2] === 'Bron'; }));
    koll('förtruppen står avskuren på din sida', ['1º de Linha', '13º de Linha'].every(function (n) { var l = E.enh.filter(function (u) { return u.namn === n; }); return l.length === 1 && l[0].r > 5 && l[0].str <= 5; })); koll('uppdraget märks i orden', K.slagAndring(SP, 'ytororo').rader.length === 1 && K.slagAndring(ST, 'ytororo').rader.length === 1 && !K.slagAndring(U0, 'ytororo').rader.length);
    var h = []; while (A.tur < 6) h = h.concat(FTT.slutaTur(A)); h = h.concat(FTT.slutaTur(A)); koll('tur 6 rider Caxias själv', h.some(function (e) { return e.lang && /Sigam-me/.test(e.text); }) && A.glod && A.glod.sida === 'al');
    function kraft(tur) { A.tur = tur; var a1 = A.enh.filter(function (u) { return u.namn === '1º de Linha'; })[0], d1 = finns(A, 'Batallón 40'), n = 0; d1.ent = d1.exp = 0; for (var i = 0; i < 600; i++) n += FTT.strid_sim(A, a1, d1, A.prnd, { aq: 10, ar: 5 }).dF; return n / 600; } var med = kraft(6), utan = kraft(8); koll('och då slår anfallen hårdare, i två turer', med > utan * 1.1, med.toFixed(2) + ' mot ' + utan.toFixed(2));
  })();
  // Avay: räden på Cerrito avgör hur slaget ser ut, och det gäller att komma undan
  (function () {
    var U0 = K.nytt(), CE = K.nytt(); var nt = K.uppdragUtfall(CE, 'cerrito', 'lyckat', { forband: 2, skott: 5 }); function s3(x) { var a = K.slagAndring(x, 'avay'); return FTT.nytt(FTT.SCEN.avay, { seed: 11, bort: a.bort, till: a.till }); }
    function rep(G) { return G.enh.filter(function (u) { return u.T.rep; }); } var A = s3(U0), E = s3(CE), n0 = function (G) { return G.enh.filter(function (u) { return u.sida === 'py'; }).length; };
    koll('Avay går att spela', K.spelbar(K.nod('avay'))); koll('räden ger två bataljoner repetergevär, och kåren är lika stor', CE.flag.spencer.n === 2 && rep(A).length === 0 && rep(E).length === 2 && rep(E).every(function (u) { return u.ammo === 5; }) && n0(A) === n0(E) && A.start.py === E.start.py, nt.join(' ')); koll('genomgången säger vilket det är', /flintlås/.test(K.slagAndring(U0, 'avay').rader.join()) && /Cerrito/.test(K.slagAndring(CE, 'avay').rader.join()));
    var M = K.nytt(); K.uppdragUtfall(M, 'cerrito', 'misslyckat'); koll('misslyckas räden finns inga gevär', !M.flag.spencer);
    function mot(typ, regn) { var G = FTT.nytt(FTT.SCEN.avay, { seed: 3 }); G.vader = regn ? 'regn' : 'klart'; var a = FTT.nyEnhet(G, [typ, 'X', 4, 12, {}]), d = FTT.nyEnhet(G, ['inf_br', 'Y', 4, 11, {}]), n = 0; for (var i = 0; i < 500; i++) n += FTT.strid_sim(G, a, d, G.prnd, {}).dF; return n / 500; }
    koll('regnet tystar flintlåsen men inte repetergevären', mot('inf_py', true) < mot('inf_py', false) * 0.6 && Math.abs(mot('spe_py', true) - mot('spe_py', false)) < 0.5, [mot('inf_py', false), mot('inf_py', true), mot('spe_py', false), mot('spe_py', true)].map(function (x) { return x.toFixed(1); }).join(' '));
    var s = rep(E)[0], f = FTT.nyEnhet(E, ['inf_br', 'Nära', s.q, s.r - 1, {}]); FTT.synfalt(E); FTT.strid(E, s, f); koll('den som blir beskjuten ligger nere nästa tur', !f.alive || f.nere === true); koll('repetergevären hinner med två mål', s.fired === false); var f2 = FTT.nyEnhet(E, ['inf_br', 'Nära 2', s.q, s.r - 1, {}]); FTT.synfalt(E); FTT.strid(E, s, f2); koll('men inte tre', s.fired === true && s.ammo === 5);
    FTT.slutaTur(E); koll('och då varken går eller skjuter de', [f, f2].every(function (u) { return !u.alive || u.moved && u.fired; })); FTT.slutaTur(E); koll('en omgång går åt per tur', !s.alive || s.ammo === 4); koll('de går inte att fylla på', !FTT.kanFyllaPa(E, s)); s.ammo = 1; s.skjutit = true; E.sida = 'al'; FTT.slutaTur(E); koll('är patronerna slut tar de upp musköterna', s.T.id === 'inf_py');
    var V = s3(U0), ka = V.enh.filter(function (u) { return u.T.tross; })[0], st0 = V.forlust.py; V.at[ka.r * V.W + ka.q] = null; ka.q = 9; ka.r = 14; V.at[14 * V.W + 9] = ka; var ev = FTT.slutaTur(V); koll('den som står på vägen ut är undan och inte förlorad', !ka.alive && ka.ute && V.ute.length === 1 && V.forlust.py === st0 && ev.some(function (e) { return e.t === 'ute'; }));
    var H = s3(U0), k2 = H.enh.filter(function (u) { return u.T.tross; })[0], kan = H.enh.filter(function (u) { return u.typ === 'art_br'; })[0]; k2.synlig = true; kan.q = k2.q; kan.r = k2.r - 3; koll('ingen skjuter på kärrorna med sårade på håll', !FTT.kanAnfalla(H, kan, k2)); var ry = FTT.nyEnhet(H, ['cav_br', 'R', k2.q, k2.r + 1, {}]); if (FTT.dist(ry.q, ry.r, k2.q, k2.r) === 1) { var e2 = FTT.strid(H, ry, k2); koll('de blir tagna utan strid', !k2.alive && e2.kapitulerar && e2.res.aF === 0); }
    var D = s3(U0); D.tur = 9; function b(a, t) { D.ute = [{ str: a * D.start.py }]; D.hallt = t; return FTT.dom(D, true); } koll('två sätt att lyckas: få ut många, eller hålla länge', b(0.5, 4) === 'lysande' && b(0.34, 7) === 'lysande' && b(0.42, 4) === 'seger' && b(0.3, 5) === 'taktisk' && b(0.1, 9) === 'nederlag');
  })();
  // Lomas Valentinas: de som kom undan vid Avay står med i linjen, och några dagar mellan stormningarna är spelarens
  (function () {
    function lage(d) { var S = K.nytt(); if (d) S.mom.avay = d; return S; } function s4(S) { var a = K.slagAndring(S, 'lomas'); return FTT.nytt(FTT.SCEN.lomas, { seed: 5, bort: a.bort, till: a.till }); } function py(G) { return G.enh.filter(function (u) { return u.sida === 'py'; }); }
    var TOM = lage(), FA = lage({ ute: ['Batallón 40', 'De sista kärrorna'], kvar: [['Batallón 40', 'spe_py', 6, 2], ['De sista kärrorna', 'tro_py', 3, 0]] }), GAM = lage({ ute: ['Batallón 40', 'Acá Carayá'], andel: 20, hallt: 4 }); var A = s4(TOM), B = s4(FA), C = s4(GAM);
    koll('Lomas Valentinas går att spela', K.spelbar(K.nod('lomas'))); koll('kom ingen undan är det bara Caballeros skara som kommer', py(A).filter(function (u) { return u.namn === 'Acá Carayá' && u.str === 4; }).length === 1 && !finns(A, 'Batallón 40') && /handfull/.test(K.slagAndring(TOM, 'lomas').rader.join()));
    var b40 = finns(B, 'Batallón 40'); koll('den som kom undan vid Avay står i linjen, med gevären och patronerna som var kvar', b40 && b40.T.rep && b40.ammo === 2 && b40.str === 8 && FTT.terr(B, b40.q, b40.r).id === 'trinchera', b40 && FTT.terr(B, b40.q, b40.r).id); koll('genomgången nämner dem vid namn', /Batallón 40/.test(K.slagAndring(FA, 'lomas').rader.join()) && /kärrorna/.test(K.slagAndring(FA, 'lomas').rader.join())); koll('kärrorna blir läkta som går i ledet, inte en vagn', !!finns(B, 'De läkta från Avay') && !py(B).some(function (u) { return u.T.tross; })); koll('ett äldre sparat krig utan styrkor fungerar', !!finns(C, 'Batallón 40') && !!finns(C, 'Acá Carayá'));
    var alla = lage({ ute: [], kvar: FTT.SCEN.avay.enheter.filter(function (e) { return FTT.NAT[FTT.TYP[e[0]].nat].sida === 'py'; }).map(function (e) { return [e[1], e[0], 8, 0]; }) }), G0 = s4(alla); koll('hela kåren får plats, ingen på samma ruta', py(G0).length >= 22 && Object.keys(G0.enh.reduce(function (o, u) { o[u.q + ',' + u.r] = 1; return o; }, {})).length === G0.enh.length, py(G0).length + ' förband');
    function till(G, tur) { var ev = []; while (G.tur < tur && !G.over) ev = ev.concat(FTT.slutaTur(G)); return ev; } var ev = till(G0, 6); koll('inför tur 6 stannar slaget för uppehållet', G0.paus === true && G0.sida === 'py' && ev.some(function (e) { return e.t === 'uppehall'; }));
    function paus(val) { var G = s4(alla); till(G, 6); G.mal.forEach(function (m) { m.agare = 'al'; }); FTT.uppehall(G, val); return G; } var P = paus(['pojkar', 'grav']), Q = paus(['kanon', 'vag']);
    koll('målen är dina igen, och de allierade står norr om graven', P.mal.every(function (m) { return m.agare === 'py'; }) && P.enh.every(function (u) { return !u.alive || u.sida === 'py' || u.r <= 4; }) && P.enh.every(function (u) { return !u.alive || P.at[u.r * P.W + u.q] === u; })); koll('pojkarna går med en bataljon', !finns(P, 'Folket från Caapucú') && !!finns(Q, 'Folket från Caapucú') && !!finns(P, 'Folket från Cerro León')); koll('kanonerna och vallen på vägen', !!finns(Q, 'De hämtade kanonerna') && Q.at[9 * Q.W + 17].namn === 'Folket från Ypoá' && !finns(P, 'Folket från Ypoá')); koll('den som gräver står bättre', finns(P, 'Batallón 6').ent > 0 && py(P).reduce(function (n, u) { return n + u.ent; }, 0) > py(Q).reduce(function (n, u) { return n + u.ent; }, 0)); koll('uppehållet går inte att göra två gånger', FTT.uppehall(P, ['grav']) === false);
    var vagen = Q.at[9 * Q.W + 17], st = vagen.str, eb = FTT.slutaTur(Q).filter(function (e) { return e.t === 'bomb'; })[0]; koll('juldagens kanoner träffar kullen men inte vägen, och ingen trupp försvinner', eb && eb.traff.length > 5 && vagen.str === st && py(Q).every(function (u) { return !u.alive || u.str >= 1; }), eb && eb.traff.length + ' träffade');
    function dom(h, g, v, str, tur, utan) { var G = s4(alla); G.tur = tur || 12; G.utanHog = utan || 0; G.mal[0].agare = h ? 'py' : 'al'; G.mal[1].agare = g ? 'py' : 'al'; G.mal[2].agare = v ? 'py' : 'al'; G.enh.forEach(function (u) { if (u.sida === 'py') u.str = u.str * str; }); return FTT.dom(G, true); } koll('betygen', dom(1, 1, 1, 0.6) === 'lysande' && dom(1, 1, 1, 0.3) === 'seger' && dom(1, 1, 0, 0.6) === 'seger' && dom(1, 0, 0, 0.6) === 'taktisk' && dom(0, 0, 1, 0.6) === 'taktisk' && dom(0, 1, 0, 0.6) === 'nederlag'); koll('två turer i följd utan högkvarteret är slutet, en är det inte', dom(0, 1, 1, 0.6, 8, 0) === null && dom(0, 1, 1, 0.6, 8, 1) === 'taktisk');
    var PO = K.nytt(), n = K.nod('lomas'), not = []; PO.mom.lomas = { val: ['pojkar', 'vag'] }; n.efter(PO, 'taktisk', null, not); koll('den som skickar iväg pojkarna får folkets stöd', PO.bonus.folk === 1 && not.length === 1, not.join()); koll('ingen trupp på kartan heter något med pojkar', FTT.SCEN.lomas.enheter.concat(FTT.SCEN.lomas.forst_trupper.reduce(function (a, f) { return a.concat(f.enheter); }, [])).every(function (e) { return !/pojk/i.test(e[1]); }));
  })();
  // Vändpunkten och det som finns kvar: mätaren som bara kan stiga
  (function () {
    var S = K.nytt(); S.pos = 'ytororo'; K.avgor(S, 'nederlag', {}); koll('förlorar man Ytororó kommer vändpunkten, och mätaren står på noll', S.pos === 'vandpunkten' && K.kvar(S).summa === 0 && !K.vant(S));
    ['folk', 'press', 'arkiv'].forEach(function (v) { var X = JSON.parse(JSON.stringify(S)); K.valj(X, v, {}); koll('eskorten till ' + v + ' ger en enhet i rätt rad, och kriget går till Avay', X.pos === 'avay' && K.kvar(X)[v] === 1 && K.kvar(X).summa === 1 && K.vant(X) && /Det som finns kvar/.test(X.senast.join()), X.senast.join()); });
    var V = K.nytt(); V.pos = 'h_villeta'; K.avgor(V, 'seger', {}); koll('en seger vid Villeta utan Teknik leder också dit', V.pos === 'vandpunkten');
    // Mätaren sjunker aldrig, i något krig, och alla poster går att nå
    var sank = 0, natt = {}, mest = 0; for (var i = 1; i <= 3000; i++) { var r = rng(i * 31), W = K.nytt(), forr = { folk: 0, press: 0, arkiv: 0 }, n = 0; while (!W.slut && n++ < 200) { var ext = slumpPol.ext(W, r), u, vk = 0; while ((u = K.uppdragNu(W, ext)) && vk++ < 6) { K.uppdragVisat(W, u.id); var ja = r() < 0.7; K.uppdragSvar(W, u.id, ja); if (!ja) break; K.uppdragUtfall(W, u.id, r() < 0.7, u.id === 'bron' ? { star: r() < 0.5 } : undefined); }
      var nod = K.nu(W); if (nod.typ === 'val') { var al = K.alternativ(W, ext).filter(function (a) { return a.oppen; }); K.valj(W, al[Math.floor(r() * al.length)].id, ext); } else { if (nod.id === 'avay') K.momData(W, 'avay', { ute: [], kvar: r() < 0.5 ? [['a', 'tro_py', 5, 0]] : [] }); if (nod.id === 'lomas') K.momData(W, 'lomas', { val: r() < 0.5 ? ['pojkar', 'grav'] : ['grav', 'vag'] }); K.avgor(W, nod.typ === 'scen' ? null : slumpPol.grad(nod, W, r), ext); }
      var k = K.kvar(W); Object.keys(forr).forEach(function (x) { if (k[x] < forr[x]) sank++; forr[x] = k[x]; }); k.lista.forEach(function (x) { natt[x.id] = 1; }); mest = Math.max(mest, k.summa); } }
    koll('mätaren sjunker aldrig', sank === 0, '3 000 krig, som mest ' + mest); koll('alla poster går att få', K.KVAR.every(function (x) { return natt[x.id]; }), K.KVAR.filter(function (x) { return !natt[x.id]; }).map(function (x) { return x.id; }).join() || K.KVAR.length + ' poster'); koll('varje rad räcker till den översta texten', Object.keys(K.KVARRAD).every(function (r2) { return K.KVAR.filter(function (x) { return x.rad === r2; }).length >= 3 && K.EFTERORD[r2].length === 3; }));
    var E0 = K.efterord(K.nytt()), M = K.nytt(); M.flag = { lappar: 1, sjukhus: 1, brevet: 1, bron_star: 1 }; M.mom.piribebuy = { ut: { folk: 1, arkiv: 3, press: 1 } }; var E1 = K.efterord(M); koll('efterordet följer mätaren', E0.rader.every(function (x) { return x.niva === 0; }) && /ingenting/.test(E0.sist) && E1.rader.every(function (x) { return x.niva === 2; }) && /räddade landet/.test(E1.sist), JSON.stringify([E1.kvar.folk, E1.kvar.press, E1.kvar.arkiv]));
    var GA = K.nytt(); delete GA.val.vandpunkten; GA.pos = 'caxias'; koll('ett äldre krig som redan är förbi vändpunkten räknas som vänt', K.vant(GA));
  })();
  // Piribebuy: ett räddningsslag
  (function () {
    var P0 = FTT.SCEN.piribebuy, U0 = K.nytt(), SJ = K.nytt(); SJ.flag.sjukhus = true; function s5(S, seed) { var a = K.slagAndring(S, 'piribebuy'); return FTT.nytt(P0, { seed: seed || 3, lager: a.lager }); } function al(G) { G.sida === 'py' ? FTT.slutaTur(G) : 0; if (!G.over) FTT.slutaTur(G); }
    koll('Piribebuy går att spela', K.spelbar(K.nod('piribebuy'))); var G = s5(U0); koll('en vagn står förspänd redan första turen', G.vagn && G.vagn.nr === 1 && FTT.laster(G).length === 4); var st = G.start.py, pr = G.prestige.py, u = FTT.lasta(G, 'arkiv'); koll('den lastas med det man väljer, och räknas inte som en trupp', u && u.T.last === 'arkiv' && u.T.tross && G.lager.arkiv === 2 && G.start.py === st && !G.vagn && FTT.lasta(G, 'folk') === null);
    al(G); koll('nästa tur kommer en ny', G.vagn && G.vagn.nr === 2); FTT.lasta(G, 'silver'); koll('silvret ger prestige men ingenting i mätaren', G.prestige.py >= pr + 25 && P0.poang(G) <= 1); G.mal[0].agare = 'al'; al(G); koll('utan kyrkan kommer inga fler', !G.vagn && !G.over);
    koll('är sjukhuset redan tömt finns bara familjerna kvar', s5(SJ).lager.folk === 1 && FTT.lasta(s5(SJ), 'folk').namn === 'Familjerna' && /redan tomt/.test(K.slagAndring(SJ, 'piribebuy').rader.join()));
    var H = s5(U0), v = FTT.lasta(H, 'press'); H.at[v.r * H.W + v.q] = null; v.q = 8; v.r = 0; H.at[8] = v; FTT.slutaTur(H); koll('vagnen på vägen ut är räddad', FTT.raddat(H).press === 1 && P0.poang(H) >= 2);
    function grad(ut, lever) { var D = s5(U0); D.vagn = null; D.tur = 8; D.ute = ut.map(function (t) { return { typ: t, str: 10 }; }); D.enh.forEach(function (x) { if (x.sida === 'py') x.str = x.str0 * lever; }); return FTT.dom(D, true); } koll('betygen', grad(['tro_py', 'tro_py', 'ark_py', 'ark_py', 'pre_py'], 0.5) === 'lysande' && grad(['tro_py', 'ark_py', 'ark_py', 'pre_py'], 0.5) === 'seger' && grad(['tro_py', 'ark_py', 'pre_py'], 0.1) === 'taktisk' && grad(['sil_py', 'tro_py'], 0.5) === 'nederlag'); koll('slaget är över när ingen vagn är kvar, men inte förr', FTT.dom(s5(U0), true) === null);
    koll('ingen trupp på kartan heter något med barn eller kvinnor', P0.enheter.every(function (e) { return !/pojk|barn|kvinn/i.test(e[1]); })); var S9 = K.nytt(); S9.pos = 'piribebuy'; K.momData(S9, 'piribebuy', { ut: { folk: 2, arkiv: 1, press: 1, silver: 0 } }); K.avgor(S9, 'seger', {}); koll('det som kom ut står i mätaren', K.kvar(S9).folk === 2 && K.kvar(S9).press === 2 && K.kvar(S9).arkiv === 1 && /människorna \+2, rösterna \+2, arkivet \+1/.test(S9.senast.join()), S9.senast.join(' | ')); var S8 = K.nytt(); S8.pos = 'piribebuy'; K.avgor(S8, 'taktisk', {}); koll('den som hoppar över slaget får det som betyget brukar betyda', K.kvar(S8).summa === 2);
  })();
  koll('utan ändringar fattas ingen', K.slagAndring(K.nytt(), 'bellaco').bort.length === 0); var b = K.slagAndring(S, 'bellaco'); koll('ändringarna läggs ihop i samma slag', b.bort.length === 3 && b.rader.length === 2, b.bort.join(', '));
})();

console.log('\n== Oklart');
var ok = K.oklart();
console.log('    ' + ok.length + ' frågor, varav ' + ok.filter(function (o) { return o.var !== 'Hela spelet'; }).length + ' hör till en nod, ett uppdrag eller ett slut');
var spelbara = K.NODER.filter(function (n) { return K.spelbar(n); }).map(function (n) { return n.id; });
console.log('    spelbara nu: ' + spelbara.join(', '));
console.log('    skisser: ' + K.NODER.filter(function (n) { return K.status(n) === 'skiss'; }).length + ', utkast: ' + K.NODER.filter(function (n) { return K.status(n) === 'utkast'; }).length);

console.log(fel ? '\n' + fel + ' FEL' : '\nAllt gick igenom.');
process.exit(fel ? 1 : 0);
