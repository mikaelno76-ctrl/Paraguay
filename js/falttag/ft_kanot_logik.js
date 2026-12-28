/* Fälttåget – kanoterna mot pansarskeppen, natten till den 2 mars 1868. Reglerna för striden
   ombord (ft_kanot_logik.js), utan skärm, så att de går att pröva i Node (test/kanot_test.js).
   Skärmen och de två första skedena (färden nerför floden och bågskyttet) finns i ft_kanoter.js.

   Ombord gäller det att fördela männen på fyra poster:
     vakt    – däcksvakterna. Två man per vakt behövs (med Takedas stål räcker färre).
     lucka   – tre luckor ska kilas fast och hållas, annars kommer besättningen upp.
     ankare  – ankarspelet: när kättingen går tar strömmen skeppet.
     paddel  – kanoterna längs sidorna paddlar skeppet mot den egna stranden.
   Larmet växer hela tiden, och fortare av oväsen. När det går fullt lättar de andra pansarskeppen
   ankar, och efter en stund skjuter de rent däck med kartescher. Den som då har hunnit driva utom räckhåll, eller
   står på grund vid den egna stranden, har ett pansarskepp. */
(function (rot) {
'use strict';
var FT = rot.FT = rot.FT || {}, L = FT.KanotLogik = {};
L.POSTER = ['vakt', 'lucka', 'ankare', 'paddel'];
L.P = { vaktTakt: 0.14, friForlust: 0.10, stridForlust: 0.05, kilTid: 3, utfall: 9, slapp: 12, ankarTid: 60, ankarMax: 4, strom: 40, paddel: 0.006, paddelMax: 8, larmBas: 0.035, larmTid: 16, larmTidEnsam: 45, salva: 4, salvaDod: 0.28, rackhall: 800, banken: 2200, stal: 1.6 };
// n: antal män som kom ombord. vakter: däcksvakter kvar. larm: 0..1 från färden. tek.stal, ensam (monitorn som sköts loss ligger för sig själv)
L.nytt = function (n, vakter, o) {
  o = o || {};
  return { t: 0, man: n, n0: n, fri: n, post: { vakt: 0, lucka: 0, ankare: 0, paddel: 0 }, vakter: vakter, vf: vakter, luckor: [{ kil: 0, ut: 0 }, { kil: 0, ut: 0 }, { kil: 0, ut: 0 }], ankare: 0, loss: false, drift: 0, sida: 0,
    larm: o.larm || 0, larmT: -1, salvaT: 0, larmat: false, stal: !!o.stal, ensam: !!o.ensam, slut: null, hand: [], uppe: 0, salvor: 0 };
};
// Flytta folk: sätt posten till n man (tas från eller lämnas till de fria)
L.satt = function (D, post, n) {
  if (D.slut || L.POSTER.indexOf(post) < 0) return false;
  n = Math.max(0, Math.round(n)); if (post === 'paddel' && !D.loss) return false;      // ingen mening att paddla ett förankrat skepp
  var d = n - D.post[post]; if (d > D.fri) d = D.fri; D.post[post] += d; D.fri -= d; return d !== 0;
};
L.flytta = function (D, post, d) { return L.satt(D, post, D.post[post] + d); };
function forlora(D, k, rnd, baraDack) {      // k man stupar eller hoppar i floden; tas där det finns folk
  for (var i = 0; i < k && D.man > 0; i++) {
    var val = ['fri', 'vakt', 'lucka', 'ankare'].concat(baraDack ? [] : ['paddel']).filter(function (p) { return (p === 'fri' ? D.fri : D.post[p]) > 0; });
    if (!val.length) return; var p = val[Math.floor(rnd() * val.length)]; if (p === 'fri') D.fri--; else D.post[p]--; D.man--;
  }
}
L.hallna = function (D) { return Math.min(3, D.post.lucka); };
L.steg = function (D, dt, rnd) {
  if (D.slut) return; var P = L.P; D.t += dt; D.hand.length = 0;
  // ── däcksvakterna ──
  var kraft = D.post.vakt * (D.stal ? P.stal : 1), upptagna = Math.min(D.vakter, kraft / 2), lediga = Math.max(0, D.vakter - upptagna);
  if (D.vakter > 0) {
    // varje vakt som har två man på sig kan övermannas när som helst; ju fler, desto fortare
    if (rnd() < P.vaktTakt * upptagna * dt) { D.vakter--; D.vf = D.vakter; D.hand.push('vakt'); }
    if (rnd() < (P.friForlust * lediga + P.stridForlust * upptagna / (D.stal ? P.stal : 1)) * dt) { forlora(D, 1, rnd, false); D.hand.push('forlust'); }
    D.larm += (0.02 * lediga + 0.012 * upptagna) * dt;
  }
  // ── luckorna ──
  var hallna = L.hallna(D);
  D.luckor.forEach(function (l, i) {
    if (i < hallna) { l.kil = Math.min(1, l.kil + dt / P.kilTid); l.ut = 0; }
    else if (l.kil >= 0.5) { l.kil = Math.max(0, l.kil - dt / P.slapp); }
    else { l.ut += dt; if (l.ut >= P.utfall) { l.ut = 0; D.vakter = Math.min(12, D.vakter + 2); D.vf = D.vakter; D.larm += 0.25; D.uppe++; D.hand.push('utfall'); } }
  });
  // ── ankaret och strömmen ──
  if (!D.loss) { D.ankare += Math.min(P.ankarMax, D.post.ankare) * dt / P.ankarTid; if (D.ankare >= 1) { D.ankare = 1; D.loss = true; D.larm += 0.15; D.fri += D.post.ankare; D.post.ankare = 0; D.hand.push('ankare'); } }
  else { D.drift += P.strom * dt; D.sida = Math.min(1, D.sida + Math.min(P.paddelMax, D.post.paddel) * P.paddel * dt); }
  // ── larmet och de andra skeppen. Besättningen där nere slår på skrovet och skjuter signalskott, så larmet går förr eller senare ──
  D.larm = Math.min(1, D.larm + P.larmBas * dt);
  if (D.larm >= 1 && D.larmT < 0) { D.larmT = (D.ensam ? P.larmTidEnsam : P.larmTid) * (D.t < 1 ? 0.5 : 1); D.larmat = true; D.hand.push('larm'); }      // gick larmet redan på floden är de andra skeppen halvvägs
  if (D.larmT >= 0) {
    D.larmT -= dt;
    if (D.larmT <= 0 && D.drift < P.rackhall) { D.salvaT -= dt; if (D.salvaT <= 0) { D.salvaT = P.salva; D.salvor++; var pa = D.man - D.post.paddel, dod = 0; for (var i = 0; i < pa; i++) if (rnd() < P.salvaDod) dod++; forlora(D, dod, rnd, true); D.hand.push('salva'); } }
  }
  // ── slutet ──
  if (D.loss && D.sida >= 1) D.slut = 'grund';
  else if (D.man <= 2) D.slut = 'slagna';
  else if (D.loss && D.drift >= P.banken) D.slut = 'bank';
};
L.betyg = function (D) {
  var kvar = D.man / D.n0;
  if (D.slut === 'grund') return { grad: D.salvor === 0 && kvar >= 0.75 ? 'lysande' : 'seger', tagen: true };
  if (D.slut === 'bank') return { grad: 'taktisk', tagen: false };
  return { grad: D.loss || D.vakter <= 0 ? 'taktisk' : 'nederlag', tagen: false };
};
if (typeof module !== 'undefined' && module.exports) module.exports = L;
})(typeof window !== 'undefined' ? window : globalThis);
