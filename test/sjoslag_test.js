/* Sjöslaget vid Riachuelo: skyttet, stunden vid kanonen, siktet som smittar flottan, och planen på kartan.
   node test/sjoslag_test.js */
'use strict';
var path = require('path'), J = path.join(__dirname, '..', 'js', 'falttag'), antal = 0, fel = 0;
['ft_sjoslag.js', 'ft_sjoslag_kanon.js'].forEach(function (f) { require(path.join(J, f)); });
var FT = globalThis.FT, S = FT.Sjo, K = FT.SjoKanon;
function ok(v, t) { antal++; if (!v) { fel++; console.log('FEL: ' + t); } }
function slag(seed, overr) { return S.nytt({ seed: seed, resa: { overraskning: overr == null ? 1 : overr, ankomstMin: 200, yberaMed: true } }); }

// ── kulbanan vid kanonen ──
[180, 230, 300, 370, 460].forEach(function (d) {
  var k = K.nytt({ d: d, L: 54, v: 0, seed: 1 }), vl = -K.OGA / k.d;
  ok(/^z_(vatten|maskin|skrov)$/.test(K.bana(k, 0, vl + K.streck(d) + 2 / d, 0, 0).zon), 'rätt streck på skrovet träffar på ' + d + ' m');
  ok(K.bana(k, 0, vl + K.streck(d) - 0.03, 0, 0).zon === 'z_kort', 'för lågt sikte faller kort på ' + d + ' m');
  var h = K.bana(k, 0, vl + K.streck(d) + 0.14, 0, 0); ok(h.zon === 'z_langt' && h.langd > d, 'för högt sikte går över på ' + d + ' m');
  ok(K.bana(k, 40 / d, vl + K.streck(d) + 2 / d, 0, 0).zon === 'z_forut', 'kulan kan gå föröver på ' + d + ' m');
});
(function () {      // ett fartyg i rörelse kräver framförhållning
  var k = K.nytt({ d: 300, L: 54, v: 4, seed: 1 }), ay = -K.OGA / 300 + K.streck(300) + 2 / 300, T = K.flygtid(300);
  ok(Math.abs(K.bana(k, 4 * T / 300, ay, 0, 4).u) < 0.01, 'framförhållningen är farten gånger flygtiden');
  ok(K.bana(k, 0, ay, 0, 4).u < -0.2, 'utan framförhållning tar kulan längre akterut');
})();
// ── en hel stund: fyra skott, sedan slut ──
function stund(hojd) {
  var k = K.nytt({ d: 300, L: 54, v: 1, seed: 3 }), n = 0;
  while (!k.slut && n++ < 20000) { if (k.ladd <= 0 && k.skott.length < K.SKOTT) { var g = K.gung(k, k.t); K.skjut(k, (k.x + K.flygtid(k.d) * k.v) / k.d - g.x, -K.OGA / k.d + K.streck(k.d) + hojd / k.d - g.y); } K.steg(k, 0.02); }
  return k;
}
var bra = stund(1), illa = stund(-30);
ok(bra.slut && bra.skott.length === K.SKOTT && K.traffar(bra) === K.SKOTT && K.sikte(bra) === 1, 'fyra rena träffar ger fullt sikte');
ok(illa.slut && K.traffar(illa) === 0 && K.sikte(illa) < 0.2, 'fyra bommar ger nästan inget sikte');
(function () { var k = K.nytt({ d: 300, L: 54, v: 1, seed: 3 }), n = 0; while (!k.slut && n++ < 20000) K.steg(k, 0.02); ok(k.slut && k.t < K.TID + 3, 'stunden tar slut av sig själv om man inte skjuter'); })();

// ── siktet styr spridningen, mest för flaggskeppet ──
(function () {
  var B = slag(1), tac = S.hitta(B, 'tacuari'), ygu = S.hitta(B, 'ygurei'), br = S.hitta(B, 'belmonte');
  ok(S.siktFaktor(B, tac) === 1 && S.siktFaktor(B, ygu) === 1, 'innan någon har siktat är allt som vanligt');
  S.sattSikte(B, 0); var t0 = S.siktFaktor(B, tac), y0 = S.siktFaktor(B, ygu); S.sattSikte(B, 1); var t1 = S.siktFaktor(B, tac), y1 = S.siktFaktor(B, ygu);
  ok(t1 < 0.7 && t0 > 1, 'fullt sikte samlar Tacuarís kulor, inget sikte sprider dem'); ok(y1 < y0 && y1 < 0.85, 'flottan skjuter bättre när flaggskeppet gör det'); ok(1 - t1 > 1 - y1, 'flaggskeppet vinner mest på det');
  ok(S.siktFaktor(B, br) === 1, 'brasilianarna påverkas inte'); var v = S.siktVinst(B); ok(v.egen === Math.round(100 * (1 - t1)) && v.flottan === Math.round(100 * (1 - y1)), 'skärmen visar samma siffror som reglerna räknar med');
})();

// ── när det är dags vid kanonen ──
(function () {
  var B = slag(2), t = S.hitta(B, 'tacuari'), m = S.hitta(B, 'belmonte'); S.starta(B);
  m.x = t.x + 300; m.y = t.y; ok(S.kanonDags(B) === null, 'inte direkt när slaget börjar');
  B.kanon.spelT = S.KANON.forsta; ok(S.kanonDags(B) === m, 'första gången när ett fartyg är inom håll'); m.x = t.x + S.KANON.hall + 60; ok(S.kanonDags(B) === null, 'den väntar om ingen är inom håll'); m.x = t.x + 300;
  S.kanonKlar(B, 0.6); ok(B.sikte === 0.6 && S.kanonDags(B) === null, 'efteråt gäller siktet, och kanonen vilar'); B.kanon.spelT += S.KANON.mellan; ok(S.kanonDags(B) === m, 'sedan kommer nästa stund');
  S.kanonKlar(B, null); ok(B.sikte === 0.6, 'låter man kanonjären sikta behålls det man hade'); ok(S.KANON.mellan >= 120 && S.KANON.mellan <= 240, 'ungefär var tredje eller fjärde minut');
  var hp = m.hp; S.kanonTraff(B, m, 0.5, 1); ok(m.hp < hp - 0.05, 'en egen träff vid kanonen skadar fartyget på riktigt');
})();

// ── så många bredsidor behövs för att sänka en korvett på 250 meter ──
function bredsidor(sikte, n) {
  var sum = 0; for (var i = 0; i < n; i++) {
    var B = slag(100 + i * 17, 3); B.ljus = 0.85; var t = S.hitta(B, 'tacuari'), m = S.hitta(B, 'belmonte'); S.sattSikte(B, sikte); t.x = 900; t.y = 500; t.h = 0; t.v = 3; m.x = 900; m.y = 250; m.h = 0; m.v = 0; B.skepp = [t, m]; B.chator = []; B.fas = 'strid';
    var k = 0; while (S.aktiv(m) && k < 200) { k++; t.laddB = 0; S.eld(B, t, 'bab'); B.t += 5; var q = B.kulor; B.kulor = []; q.forEach(function (x) { S._kulTraff(B, x); }); } sum += k;
  } return sum / n;
}
var b0 = bredsidor(0, 40), b5 = bredsidor(0.5, 40), b1 = bredsidor(1, 40);
ok(b5 > 2.5 && b5 < 7, 'en korvett sjunker efter ungefär fyra bredsidor med hyggligt sikte (' + b5.toFixed(1) + ')'); ok(b1 < b5 && b5 < b0, 'bättre sikte sänker fortare (' + [b1, b5, b0].map(function (x) { return x.toFixed(1); }).join(' < ') + ')');
(function () {      // spelarens bredsida samlas på ett mål och räknas ihop
  var B = slag(5), t = S.hitta(B, 'tacuari'), m = S.hitta(B, 'belmonte'), n = S.hitta(B, 'amazonas'); t.x = 900; t.y = 500; t.h = 0; m.x = 880; m.y = 300; n.x = 960; n.y = 260; S.eld(B, t, 'bab');
  ok(B.kulor.length === t.bab.length && B.kulor.every(function (k) { return k.salva && k.salva.mal === 'belmonte'; }), 'hela bredsidan går mot det närmaste fartyget');
  var q = B.kulor; B.kulor = []; B.hand = []; q.forEach(function (x) { S._kulTraff(B, x); }); var s = B.hand.filter(function (e) { return e.typ === 'salva'; }); ok(s.length === 1 && s[0].antal === q.length, 'och ger ett enda besked när sista kulan har fallit');
})();

// ── övningen i Valparaíso är som förut ──
(function () {
  S.byKarta(S.KARTA_BUKT); var B = S.nyOvning({ seed: 4 }); S.starta(B); S.sattSikte(B, 1); ok(S.siktFaktor(B, S.spelare(B)) === 1 && S.kanonDags(B) === null, 'inget sikte och ingen kanon i övningen');
  for (var i = 0; i < 3000 && B.fas === 'strid'; i++) { S.steg(B, 0.2); B.hand = []; } ok(B.skepp.every(function (s) { return s.hp > 0.5; }), 'bomullssäckarna sänker ingen'); S.byKarta(S.KARTA_RIACHUELO);
})();

// ── planen på kartan ──
(function () {
  var B = slag(7), b = S.KARTA.box, egna = B.skepp.filter(function (s) { return s.sida === 'py' && !s.spelare; });
  ok(B.skepp.every(function (s) { return s.x > b.x0 && s.x < b.x1 && s.y > b.y0 && s.y < b.y1; }), 'alla fartyg ryms på kartan');
  S.DOKTRIN.forEach(function (d) { B.doktrin = d.id; var p = S.planen(B); ok(p.length === egna.length && p.every(function (x) { return x.till && isFinite(x.till.x) && isFinite(x.till.y); }), 'varje ångare har en väg på kartan med ' + d.id); });
  B.doktrin = 'aentring'; ok(S.planen(B).some(function (x) { return x.beteende === 'aentra'; }), 'López plan visar vem som äntrar');
  B.doktrin = 'skydda'; ok(S.egenOrder(B, 'jejui', 'amazonas'), 'en egen order går att ge'); var j = S.planen(B).filter(function (x) { return x.id === 'jejui'; })[0]; ok(j.mal === 'amazonas' && j.egen, 'och den går före doktrinen');
  ok(!S.egenOrder(B, 'tacuari', 'amazonas') && !S.egenOrder(B, 'jejui', 'ygurei'), 'inte till Tacuarí och inte mot egna'); S.hitta(B, 'amazonas').status = 'sjunken'; j = S.planen(B).filter(function (x) { return x.id === 'jejui'; })[0]; ok(!j.egen, 'när målet är borta gäller doktrinen igen');
  S.egenOrder(B, 'jejui', null); ok(!B.egen.jejui, 'ordern går att ta bort');
})();

// ── ett helt slag går att köra klart ──
(function () { var B = slag(11); B.doktrin = 'fritt'; S.hitta(B, 'tacuari').spelare = false; S.starta(B); var n = 0; while (B.fas === 'strid' && n++ < 9000) { S.steg(B, 0.2); B.hand = []; } ok(B.fas === 'slut' && B.slut && /lysande|seger|taktisk|nederlag/.test(B.slut.grad), 'slaget når ett slut'); })();

// ── de byggda språken har samma id:n ──
['en', 'es'].forEach(function (l) { var t = require('fs').readFileSync(path.join(__dirname, '..', l, 'js', 'falttag', 'ft_sjoslag_kanon.js'), 'utf8'); ok(/z_vatten: '/.test(t) && /'z_vatten'/.test(t) && /data-sk="k_borja"/.test(t) && /'k_borja'/.test(t) && !/Träff i skrovet/.test(t), 'kanonen är översatt och hel på ' + l); });

(function () {      // uppställningen: eskadern på Chacosidan, pråmarna och Bruguez kanoner på den östra
  S.byKarta(S.KARTA_RIACHUELO); var B = S.nytt({ seed: 3, resa: { overraskning: 1, ankomstMin: 200, yberaMed: true } }), lat = function (o) { return S.frihet(o.x, o.y).lat; };
  ok(B.skepp.filter(function (s) { return s.sida === 'br'; }).every(function (s) { return lat(s) > 250 && S.frihet(s.x, s.y).d > 40; }), 'Brasiliens eskader ligger för ankar längs den västra stranden, på fritt vatten');
  ok(B.chator.every(function (c) { return lat(c) < -100; }) && B.batteri.every(function (b) { return lat(b) < -250; }), 'pråmarna och strandkanonerna ligger på den östra sidan');
  var g = 0, n = 0; for (var i = 0; i < 4; i++) { var C = S.nytt({ seed: 500 + i * 13, resa: { overraskning: 1, ankomstMin: 200, yberaMed: true } }); C.doktrin = 'fritt'; S.hitta(C, 'tacuari').spelare = false; S.starta(C); while (C.fas === 'strid') { S.steg(C, 0.2); C.hand.forEach(function (e) { if (e.typ === 'grund') g++; }); C.hand = []; } n++; }
  ok(g / n < 30, 'kaptenerna går runt ön och inte upp på den (' + (g / n).toFixed(1) + ' grundstötningar per slag)');
})();
console.log((antal - fel) + ' av ' + antal + ' prov gick bra.'); if (fel) process.exit(1);
