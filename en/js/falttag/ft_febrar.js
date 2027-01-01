/* Fälttåget – febrarna i lägret, våren 1867 (ft_febrar.js). Den svåra sjukdomsbanan: ren logik utan
   skärm, går att köra i Node (test/febrar_test.js). Skärmen finns i ft_febrar_ui.js.

   Skaparens idé: en svårare bana än koleran, där flera sjukdomar sprids på en gång och det gäller att
   skilja både symtomen och smittbärarna åt. Tre sjukdomar går i lägrets tolv kompanier, och var och en
   har sin egen väg:
     kolera      – följer vattnet. En av två vattenplatser är förorenad.
     frossa      – följer marken. De som har tälten i sänkan vid lagunen får den.
     fläckfeber  – följer filtarna. De som fick filtar ur bytet får den, och den går vidare till grannarna.
   Ett kompani kan ha två på en gång. Den som bara ser "feber" flyttar fel tält och kokar fel filtar.
   Varje dag har Capitana Gómez några frågor (F.undersok) och lägret två arbetslag (F.gor). F.natt
   räknar natten. Betyget är hur många som dör. Den som klarar banan har lärt lägret att bära sjuka,
   och det blir evakueringen i slagen (ft_regler.js). */
(function (rot) {
'use strict';
var FT = rot.FT = rot.FT || {}, F = FT.Febrar = {};
function rng(a) { a = a >>> 0; return function () { a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
F.DAGAR = 9; F.STORLEK = 100; F.ARBETE = 2; F.FRAGOR = 3; F.KINA = 3; F.KOL = 4;      // kompanierna ligger i tre rader om fyra
F.VATTEN = { vadet: { namn: 'The ford upstream', kort: 'the ford upstream' }, brunnen: { namn: 'The well by the kitchen', kort: 'the well by the kitchen' }, lagunen: { namn: 'The lagoon', kort: 'the lagoon' } };
F.KALLOR = ['vadet', 'brunnen', 'lagunen'];
// smitta: andel av de friska som insjuknar per natt hos den som är utsatt. dod och bra: andel av de sjuka per natt.
F.SJUK = {
  kolera: { namn: 'Cholera', smitta: 0.1, dod: 0.3, bra: 0.35, symtom: 'Stools as thin as water without pause, cramp in the calves and sunken eyes. No fever.',
    bok: 'Stools like rice water, cramps, no fever. It kills within a day. The book says bad air, but Doctor Snow in London has shown that it follows the water.' },
  frossa: { namn: 'Ague', smitta: 0.075, dod: 0.06, bra: 0.08, symtom: 'Shivering so that the teeth chatter, then heat and sweat. It passes, and comes again on the third day.',
    bok: 'Shivering and heat that come and go in a three-day rhythm. The book says marsh air at night, and advises dry ground and cinchona bark.' },
  flack: { namn: 'Typhus', smitta: 0.065, dod: 0.16, bra: 0.1, symtom: 'Steady, high fever for days. Red spots across chest and back, and they are delirious at night.',
    bok: 'Steady fever without pause, red spots on the trunk, delirium. The book calls it camp fever and says that it follows crowding and unclean clothes. Why, nobody knows.' }
};
F.SLAG = ['kolera', 'frossa', 'flack'];
F.ORDNING = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th', '11th', '12th'];
F.kompNamn = function (id) { return F.ORDNING[id - 1] + ' Company'; };
// Var kompanierna hämtar vatten, och vilka som kan ligga i sänkan
var VATTEN = ['vadet', 'vadet', 'brunnen', 'brunnen', 'vadet', 'brunnen', 'brunnen', 'lagunen', 'vadet', 'lagunen', 'lagunen', 'lagunen'], SANKA = [4, 8, 9, 10, 11, 12];      // högra kolumnen och nedersta raden: de ligger närmast esteron
F.SANKA = SANKA;
function dra(lista, n, r) { var l = lista.slice(), ut = []; while (ut.length < n && l.length) ut.push(l.splice(Math.floor(r() * l.length), 1)[0]); return ut; }
F.grannar = function (id) { var i = id - 1, k = i % F.KOL, ut = []; if (k > 0) ut.push(id - 1); if (k < F.KOL - 1) ut.push(id + 1); if (i >= F.KOL) ut.push(id - F.KOL); if (i < 12 - F.KOL) ut.push(id + F.KOL); return ut; };
// seed: fröet. tek: { hygien (en fråga till per dag), kokt (alla kokar redan sitt vatten: koleran går långsammare) }
F.nytt = function (seed, tek) {
  var r = rng(seed == null ? 1867 : seed), G = { dag: 1, tek: tek || {}, r: r, kalla: r() < 0.5 ? 'brunnen' : 'lagunen', stangd: {}, fragor: 0, arbete: F.ARBETE, kina: F.KINA, slut: false, logg: [], natten: null, fel: 0 };
  var sanka = dra(SANKA, 4, r), filt = dra(sanka, 1, r).concat(dra([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].filter(function (id) { return sanka.indexOf(id) < 0; }), 3, r));      // ett av filtkompanierna ligger också i sänkan: två febrar på en gång
  G.komp = VATTEN.map(function (v, i) { var id = i + 1; return { id: id, vatten: v, mark: sanka.indexOf(id) >= 0 ? 'sanka' : 'hojd', mark0: sanka.indexOf(id) >= 0 ? 'sanka' : 'hojd', nya: 0, filt: filt.indexOf(id) >= 0, lan: false, frisk: F.STORLEK, sjuk: { kolera: 0, frossa: 0, flack: 0 }, dod: 0, kina: false, kokad: false, flyttad: false, kand: null }; });
  G.fragor = F.fragorPerDag(G);
  // det har redan börjat när Gómez kallas dit
  for (var n = 0; n < 2; n++) F._natt(G, true);
  return G;
};
F.fragorPerDag = function (G) { return F.FRAGOR + (G.tek.hygien ? 1 : 0); };
F.komp = function (G, id) { return G.komp[id - 1]; };
F.hamtar = function (G, c) { return G.stangd[c.vatten] ? 'vadet' : c.vatten; };
F.utsatt = function (G, c, d) {
  if (d === 'kolera') return F.hamtar(G, c) === G.kalla;
  if (d === 'frossa') return c.mark === 'sanka';
  return (c.filt || c.lan) && !c.kokad;
};
F.sjuka = function (c) { return c.sjuk.kolera + c.sjuk.frossa + c.sjuk.flack; };
F.summa = function (G) { var s = { frisk: 0, sjuk: 0, dod: 0 }; G.komp.forEach(function (c) { s.frisk += c.frisk; s.sjuk += F.sjuka(c); s.dod += c.dod; }); return s; };
// ── frågorna ──
F.kanUndersoka = function (G, id) { var c = F.komp(G, id); return !G.slut && G.fragor > 0 && !!c && c.kand !== G.dag; };
// Vad Gómez ser i kompaniet just nu: vanorna och de sjukdomar som har sjuka där
F.undersok = function (G, id) {
  if (!F.kanUndersoka(G, id)) return null; var c = F.komp(G, id); G.fragor--; c.kand = G.dag;
  c.sett = { dag: G.dag, vatten: c.vatten, mark: c.mark, filt: c.filt, lan: c.lan && !c.kokad, kokad: c.kokad, symtom: F.SLAG.filter(function (d) { return c.sjuk[d] >= 1; }) };
  return c.sett;
};
F.rapport = function (G, id) {
  var c = F.komp(G, id), s = c.sett; if (!s) return null;
  var rader = s.symtom.length ? s.symtom.map(function (d) { return F.SJUK[d].symtom; }) : ['Nobody is sick here yet.'];
  // vattnet, marken och det kokta är sådant som spelaren själv har ändrat och ser: det visas som det är nu
  var vanor = (G.stangd[c.vatten] ? 'They fetched water at ' + F.VATTEN[c.vatten].kort + ', and now go to the ford. ' : 'They fetch water at ' + F.VATTEN[c.vatten].kort + '. ') + (c.mark === 'sanka' ? 'The tents stand in the hollow by the estero, where the mist lies at night.' : c.flyttad && c.mark0 === 'sanka' ? 'The tents stand on the high ground now.' : 'The tents stand on the high ground.') + ' ' + (c.kokad ? 'Clothes and blankets have been boiled.' : s.filt ? 'They have been given blankets from the spoils of Curupayty.' : (s.lan || c.lan) ? 'They have borrowed blankets from the neighbouring company.' : 'They sleep under their own ponchos.');
  return { symtom: rader, vanor: vanor, dag: s.dag };
};
// ── arbetslagen ──
F.ATGARD = {
  vakt: { namn: 'Post a guard at the water', mal: 'kalla', text: 'Nobody may fetch water there. Those who usually do go to the ford upstream.' },
  flytta: { namn: 'Move the tents to the high ground', mal: 'komp', text: 'Away from the hollow and the mist.' },
  koka: { namn: 'Boil clothes and blankets', mal: 'komp', text: 'All cloth into boiling water, and dried in the sun.' },
  kina: { namn: 'Give cinchona bark', mal: 'komp', text: 'Helps against the ague, and only against that. There is not much of it.' }
};
F.kan = function (G, a, mal) {
  if (G.slut || !F.ATGARD[a]) return false; if (a === 'kina') return G.kina > 0 && !!F.komp(G, mal) && !F.komp(G, mal).kina;
  if (G.arbete <= 0) return false;
  if (a === 'vakt') return mal !== 'vadet' && !!F.VATTEN[mal] && !G.stangd[mal];
  var c = F.komp(G, mal); if (!c) return false; return a === 'flytta' ? !c.flyttad : !c.kokad;
};
// Ger tillbaka vad som hände: { ok, nytta (åtgärden träffade något), text }
F.gor = function (G, a, mal) {
  if (!F.kan(G, a, mal)) return { ok: false }; var c = a === 'vakt' ? null : F.komp(G, mal), nytta, text;
  if (a === 'kina') { G.kina--; c.kina = true; nytta = c.sjuk.frossa >= 1; text = nytta ? 'The cinchona bark is handed out in ' + F.kompNamn(mal) + '. Tomorrow fewer will be shaking.' : 'The cinchona bark is handed out in ' + F.kompNamn(mal) + '. Nobody there has the ague, so it does no good.'; }
  else { G.arbete--;
    if (a === 'vakt') { G.stangd[mal] = true; nytta = mal === G.kalla; text = 'A guard stands at ' + F.VATTEN[mal].kort + '. Those who fetched water there go to the ford.'; }
    else if (a === 'flytta') { nytta = c.mark === 'sanka'; c.mark = 'hojd'; c.flyttad = true; text = nytta ? F.kompNamn(mal) + ' carry the tents up out of the hollow.' : F.kompNamn(mal) + ' move the tents fifty paces. They already stood on dry ground.'; }
    else { nytta = (c.filt || c.lan) && !c.kokad; c.kokad = true; text = nytta ? F.kompNamn(mal) + ' boil all their cloth. The water turns grey.' : F.kompNamn(mal) + ' boil their ponchos. There was nothing in them.'; } }
  if (!nytta) G.fel++; G.logg.push({ dag: G.dag, a: a, mal: mal, nytta: !!nytta }); return { ok: true, nytta: !!nytta, text: text };
};
// ── natten ──
F._natt = function (G, tyst) {
  var r = G.r, ny = { sjuk: 0, dod: 0, spridd: [] };
  G.komp.forEach(function (c) {
    c.nya = 0;
    F.SLAG.forEach(function (d) {
      var S = F.SJUK[d], s = c.sjuk[d], dod = s * S.dod, bra = s * S.bra;
      if (d === 'frossa' && c.kina) { dod = s * 0.005; bra = s * 0.6; }
      if (d === 'kolera' && G.tek.kokt) dod *= 0.8;
      var in_ = F.utsatt(G, c, d) ? c.frisk * S.smitta * (0.8 + 0.4 * r()) * (d === 'kolera' && G.tek.kokt ? 0.7 : 1) : 0;
      c.sjuk[d] = Math.max(0, s - dod - bra + in_); c.dod += dod; c.frisk = Math.max(0, c.frisk + bra - in_); c.nya += in_; ny.sjuk += in_; ny.dod += dod;
    });
  });
  // fläckfebern går vidare med lånade filtar till ett grannkompani
  if (!tyst) G.komp.forEach(function (c) { if (!(c.filt || c.lan) || c.kokad || c.sjuk.flack < 4) return; var g = F.grannar(c.id).map(function (id) { return F.komp(G, id); }).filter(function (x) { return !x.filt && !x.lan && !x.kokad; }); if (g.length && r() < 0.45) { var x = g[Math.floor(r() * g.length)]; x.lan = true; ny.spridd.push(x.id); } });
  return ny;
};
F.natt = function (G) {
  if (G.slut) return null; var ny = F._natt(G, false), s = F.summa(G);
  G.natten = { dag: G.dag, sjuk: Math.round(ny.sjuk), dod: Math.round(ny.dod), spridd: ny.spridd };
  G.dag++; G.arbete = F.ARBETE; G.fragor = F.fragorPerDag(G);
  if (G.dag > F.DAGAR || (ny.sjuk < 0.5 && s.sjuk < 6)) G.slut = true;
  return G.natten;
};
// Är var och en av de tre vägarna stängd?
F.stoppad = function (G) {
  return { kolera: !!G.stangd[G.kalla], frossa: !G.komp.some(function (c) { return c.mark === 'sanka'; }), flack: !G.komp.some(function (c) { return (c.filt || c.lan) && !c.kokad; }) };
};
F.GRANS = { lysande: 94, seger: 130, taktisk: 200 };      // högst så många döda
F.betyg = function (G) {
  var d = Math.round(F.summa(G).dod), st = F.stoppad(G), g = d <= F.GRANS.lysande ? 'lysande' : d <= F.GRANS.seger ? 'seger' : d <= F.GRANS.taktisk ? 'taktisk' : 'nederlag';
  return { grad: g, dod: d, stoppad: st, lost: st.kolera, evak: g !== 'nederlag', fel: G.fel };
};
if (typeof module !== 'undefined' && module.exports) module.exports = F;
})(typeof window !== 'undefined' ? window : globalThis);
