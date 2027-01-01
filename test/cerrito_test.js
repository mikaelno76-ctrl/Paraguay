// node test/cerrito_test.js – räden på Cerrito: rätt vakter ger en lyckad räd, fel vakter ger larm, och lasten avgör vad gevären räcker till
globalThis.window = globalThis;
var L = require('../js/falttag/ft_cerrito_logik.js'), fel = 0;
function koll(namn, ok, extra) { console.log((ok ? '  ok   ' : '  FEL  ') + namn + (extra ? '  (' + extra + ')' : '')); if (!ok) fel++; }
function rng(a) { return function () { a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function nytt(fro) { return L.nytt({ rnd: rng(fro || 1) }); }
function ga(S, s, styr) { for (var t = 0; t < s && !S.slut; t += 0.05) L.steg(S, 0.05, styr); }
function fall(S, i) { var g = S.vakter[i], T = S.takeda; T.u = g.u - Math.cos(g.a) * 15; T.v = g.v - Math.sin(g.a) * 15; L.ta(S, i); L.steg(S, 0.05); return g; }
function vad(S, typ) { return S.hand.some(function (h) { return h.typ === typ; }); }

// Kartan
koll('fyra vakter ropar, och vakten vid magasinet är en av dem', L.KEDJA.length === 4 && L.KEDJA.indexOf(1) > 0);
L.VAGAR.forEach(function (w) { var ok = true; for (var s = 0; s <= w.langd; s += 4) { var p = L.pa(w, s); if (L.HUS.some(function (h) { return p[0] > h.u0 && p[0] < h.u1 && p[1] > h.v0 && p[1] < h.v1; })) ok = false; } koll('vägen ' + w.id + ' går inte genom något hus', ok); });
L.VAKTER.forEach(function (d) { if (!d.slinga) return; var ok = true; d.slinga.forEach(function (a, i) { if (L.fri(a, d.slinga[(i + 1) % d.slinga.length]) < 1) ok = false; }); koll(d.namn + ' går inte genom något hus', ok); });
var vg = L.vag([60, 280], [768, 290]), nu = [60, 280], fri = true; vg.forEach(function (p) { if (L.fri(nu, p) < 1) fri = false; nu = p; }); koll('Takeda hittar fram till porten utan att gå genom väggar', fri && Math.hypot(nu[0] - 768, nu[1] - 290) < 1);

// Vakterna
var S = nytt(); ga(S, 40); koll('den som ligger kvar i vassen blir aldrig sedd', !S.larm && S.varv >= 1);
S = nytt(); S.takeda.u = 690; S.takeda.v = 282; ga(S, 6); koll('den som ställer sig i lyktskenet blir det', S.larm && S.slut === 'larm');
S = nytt(); S.ropT = 30; fall(S, 1); koll('vakten vid magasinet: Rojas tar platsen', S.rojas === 1 && vad(S, 'rojas')); S.takeda.u = 60; S.takeda.v = 280; S.ropT = 0.1; S.hand = []; ga(S, 9); koll('och då är kedjan hel', !vad(S, 'tystnad') && S.hand.filter(function (h) { return h.typ === 'rop'; }).length === 4);
S = nytt(); S.ropT = 30; S.vakter[3].u = 292; fall(S, 3); S.takeda.gor = 0; S.takeda.u = 60; S.takeda.v = 280; fall(S, 1); koll('tas två som ropar räcker Rojas bara till en', S.rojas === 3 && vad(S, 'ingen')); S.takeda.gor = 0; S.takeda.u = 60; S.takeda.v = 280; S.vakter[1].gomd = S.vakter[3].gomd = true; S.ropT = 0.1; ga(S, 6); koll('och då blir det tyst i kedjan', vad(S, 'tystnad')); ga(S, L.P.tyst + 2); koll('och larmet går', S.larm);
S = nytt(); S.ropT = 30; fall(S, 5); S.vakter[5].gomd = true; S.takeda.gor = 0; S.takeda.u = 60; S.takeda.v = 280; S.ropT = 0.1; S.hand = []; ga(S, 9); koll('den som går rond saknas inte i kedjan', !vad(S, 'tystnad') && S.rojas == null);

// Bära: gå längs en väg där ronden är borta, och lägg er när någon tittar
function rad(vagId, bort, fro, klok, lamna) {
  var S = nytt(fro); S.rojas = 1; S.rojasU = 752; S.rojasV = 282; S.rojasT = 0; bort.concat([1]).forEach(function (i) { S.vakter[i].nere = S.vakter[i].gomd = true; S.vakter[i].nereT = 0; });
  L.oppna(S, vagId); var upp = 0; for (var t = 0; t < 400 && S.fas === 'bar'; t += 0.05) {
    if (klok && !S.larm) { var far = S.vakter.some(function (g) { return !g.nere && S.bar.some(function (b) { if (b.s < 60) return false; var p = L.pa(S.vag, b.s); return Math.hypot(p[0] - g.u, p[1] - g.v) < 175 && L.ser(S, g, p[0], p[1], false) > 0; }) || g.m > 0.15; }); if (far) { L.ner(S, true); upp = S.t + 0.4; } else if (S.t > upp) L.ner(S, false); }
    S.vill = S.lador.g + S.bar.filter(function (b) { return b.last && b.last[0] === 'g'; }).length < 10 ? 'g' : 'p'; if (S.avlos < (lamna || 34)) L.geAv(S); L.steg(S, 0.05); }
  return S;
}
var bra = ['nord', 'syd'].map(function (v, i) { return rad(v, [i ? 6 : 4], 3 + i, true); });
bra.forEach(function (S) { koll('vägen ' + S.vag.id + ' med rätt rond borta: gott om lådor och inget larm', !S.larm && L.antal(S) >= 15, L.antal(S) + ' lådor'); });
var slarv = rad('mitt', [], 5, false); koll('utan att se upp går larmet', slarv.larm && L.antal(slarv) < 6, slarv.varfor + ', ' + L.antal(slarv) + ' lådor');
var sen = rad('nord', [4], 6, true, -1); koll('den som stannar för länge möter avlösningen', sen.larm && sen.varfor === 'avlosning');

// Flykten
function fly(S, klok) { var t = 0; while (!S.slut && t++ < 4000) { var F = S.flykt, styr = 0; if (klok) { var mal = F.belyst || F.lyktor.some(function (l) { return !l.slackt && l.s - F.s < 300 && l.s > F.s - 20; }) ? (F.x >= 0 ? 80 : -80) : F.x; if (F.s > L.OPPET[0] - 60 && F.s < L.OPPET[1]) { mal = 70; if (F.kula) L.skjut(S); } L.STOCKAR.forEach(function (q) { if (q[0] > F.s && q[0] - F.s < 130 && Math.abs(q[1] - mal) < 28) mal = q[1] > 0 ? q[1] - 34 : q[1] + 34; }); styr = Math.max(-1, Math.min(1, (mal - F.x) / 14)); } L.steg(S, 0.05, styr); } return S; }
var f1 = fly(bra[0], true), b1 = L.betyg(f1); koll('den som håller sig i mörkret kommer hem med lasten', f1.slut === 'hemma' && !f1.larm && b1.grad === 'lysande', b1.lador + ' lådor'); koll('tre förband kan beväpnas', b1.forband === 3 && b1.skott >= 3, b1.skott + ' omgångar');
S = nytt(2); S.fas = 'bar'; S.bar = []; S.vag = L.VAGAR[0]; S.las = 0; S.avlos = 99; S.lador = { g: 12, p: 12 }; S.larm = true; L.steg(S, 0.05); koll('efter larm jagar en slup', S.fas === 'flykt' && !!S.flykt.slup); var tung = L.fart(S); S.lador = { g: 4, p: 4 }; koll('varje låda gör kanoterna långsammare', L.fart(S) > tung + 10); S.lador = { g: 12, p: 12 }; var s0 = S.flykt.slup.s; L.kasta(S); koll('en kastad låda fördröjer slupen', L.antal(S) === 23 && S.flykt.slup.s < s0); fly(S, false); koll('full last och larm på hälarna kostar', L.antal(S) < 20, L.antal(S) + ' kvar av 24');
koll('gevär utan patroner är ingenting värda', L.forband(12, 0).n === 0 && L.forband(0, 12).n === 0); koll('fler patroner ger fler omgångar', L.forband(9, 12).skott > L.forband(9, 6).skott && L.forband(9, 6).n === 3);
console.log(fel ? '\n' + fel + ' FEL' : '\nAllt gick igenom.'); process.exit(fel ? 1 : 0);
