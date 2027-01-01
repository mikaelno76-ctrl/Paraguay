/* Fälttåget – festen som inte finns: utrymningen av Humaitá natten till den 24 juli 1868.
   Reglerna utan skärm (ft_fest_logik.js), så att de går att pröva i Node (test/fest_test.js).
   Skärmen finns i ft_festen.js.

   Fästningen ska låta som en fest medan folket smyger ut över floden. Fyra saker håller
   belägrarna lugna: eldarna längs vallen, musiken, en kanon som smäller ibland och
   vaktposterna på bröstvärnet. Var och en som sköter dem är en som inte sitter i en kanot.
   Därför gäller det att i god tid bygga sådant som sköter sig självt: storbrasor som brinner
   länge, halmgubbar på vallen och luntor som fyrar av kanonerna när ingen är kvar.
   Folket räknas i grupper om 25. */
(function (rot) {
'use strict';
var FT = rot.FT = rot.FT || {}, L = FT.FestLogik = {};
L.POSTER = ['eld', 'musik', 'kanon', 'vakt'];
L.P = { grupper: 120, per: 25, eldar: 6, brinn: 28, stor: 3, tand: 1 / 6, band: 6, bandFull: 3, kanoner: 3, skottTid: 40, krut: 14, lunta: [38, 55], luntorPerKanon: 2, platser: 8, gubbe: 0.7,
  batar: 2, last: 3, over: 5, vantar: 2, kikare: 8, gryning: 260, bygg: { gubbe: 5, lunta: 8, brasa: 6 }, sank: 0.11, steg: 0.03, grans: 0.3, tal: 6, forsprang: 70 };
// o.batar: en tredje båt går när ett eget pansarskepp ligger i flodkröken (Andra Riachuelo, K.ANDRAT i ft_krig.js)
L.nytt = function (o) {
  var P = L.P, batar = (o && o.batar) || P.batar, D = { t: 0, kvar: P.grupper, over: 0, post: { eld: 2, musik: P.band, kanon: P.kanoner, vakt: P.platser }, byggen: [], eldar: [], gubbar: 0, luntor: [], krut: P.krut, skott: 0, skottT: [6, 19, 32], tro: 1, lag: 0,
    batar: [], kik: { s: 0, t: 4, forra: -1 }, slut: null, turer: [], hand: [], vind: 0, patrull: 0, hx: [70, 112, 165] };
  for (var i = 0; i < P.eldar; i++) D.eldar.push({ f: 0.75 + 0.25 * ((i * 7) % 4) / 4, stor: false });
  for (i = 0; i < batar; i++) D.batar.push({ fas: 'lastar', t: i * 3, last: 0 });
  return D;
};
L.upptagna = function (D) { var n = D.post.eld + D.post.musik + D.post.kanon + D.post.vakt + D.byggen.length; D.batar.forEach(function (b) { if (b.fas === 'lastar') n += b.last; }); return n; };
L.ko = function (D) { return Math.max(0, D.kvar - L.upptagna(D)); };      // de som väntar vid stranden
L.satt = function (D, post, n) {
  if (D.slut || L.POSTER.indexOf(post) < 0) return false; var P = L.P, max = post === 'kanon' ? P.kanoner : post === 'vakt' ? P.platser : 12;
  n = Math.max(0, Math.min(max, Math.round(n))); var d = n - D.post[post]; if (d > 0) d = Math.min(d, L.ko(D)); if (!d) return false; D.post[post] += d; return true;
};
L.flytta = function (D, post, d) { return L.satt(D, post, D.post[post] + d); };
// Bygg något som sköter sig självt. En grupp ur kön stannar kvar och gör det.
L.kanBygga = function (D, vad, mal) {
  var P = L.P; if (D.slut || L.ko(D) < 1) return false;
  if (vad === 'gubbe') return D.gubbar + D.byggen.filter(function (b) { return b.vad === 'gubbe'; }).length < P.platser;
  if (vad === 'brasa') return D.eldar.some(function (e, i) { return !e.stor && !D.byggen.some(function (b) { return b.vad === 'brasa' && b.mal === i; }); });
  if (vad === 'lunta') return D.krut - D.luntor.length - D.byggen.filter(function (b) { return b.vad === 'lunta'; }).length > 0 && D.luntor.length + D.byggen.filter(function (b) { return b.vad === 'lunta'; }).length < P.kanoner * P.luntorPerKanon;
  return false; void mal;
};
L.bygg = function (D, vad) {
  if (!L.kanBygga(D, vad)) return false; var mal = null;
  if (vad === 'brasa') { var b = -1, bf = -1; D.eldar.forEach(function (e, i) { if (e.stor || D.byggen.some(function (x) { return x.vad === 'brasa' && x.mal === i; })) return; if (e.f > bf) { bf = e.f; b = i; } }); mal = b; }
  D.byggen.push({ vad: vad, mal: mal, kvar: L.P.bygg[vad] }); return true;
};
L.skjut = function (D) { if (D.slut || D.post.kanon < 1 || D.krut - D.luntor.length < 1) return false; D.krut--; D.skott = D.t; D.hand.push('skott'); if (D.patrull > 0) { D.patrull = 0; D.tro = Math.min(1, D.tro + 0.05); D.hand.push('patrullbort'); } return true; };
L.lagen = function (D) {      // vad belägrarna ser och hör just nu, 0..1 för var sak
  var P = L.P, eld = D.eldar.filter(function (e) { return e.f > 0.15; }).length / P.eldar;
  return { eld: eld, musik: Math.min(1, D.post.musik / P.bandFull), kanon: Math.max(0, 1 - (D.t - D.skott) / 40), vakt: Math.min(1, (D.post.vakt + P.gubbe * D.gubbar) / P.platser) };
};
L.mal = function (D) { var g = L.lagen(D); return 0.34 * g.eld + 0.2 * g.musik + 0.2 * g.kanon + 0.26 * g.vakt; };
L.steg = function (D, dt, rnd) {
  if (D.slut) return; var P = L.P, i; D.t += dt; D.hand.length = 0;
  // byggen
  for (i = D.byggen.length - 1; i >= 0; i--) { var b = D.byggen[i]; b.kvar -= dt; if (b.kvar > 0) continue; D.byggen.splice(i, 1);
    if (b.vad === 'gubbe') D.gubbar++; else if (b.vad === 'brasa') { D.eldar[b.mal].stor = true; D.eldar[b.mal].f = 1; } else D.luntor.push({ t: P.lunta[0] + rnd() * (P.lunta[1] - P.lunta[0]) + D.luntor.length * 16 }); D.hand.push('bygge:' + b.vad); }
  // eldarna brinner ner, och eldvakterna lägger på
  var vind = D.vind > 0 ? 1.8 : 1; if (D.vind > 0) D.vind -= dt;
  D.eldar.forEach(function (e) { e.f = Math.max(0, e.f - dt / (P.brinn * (e.stor ? P.stor : 1)) * vind); });
  var ved = D.post.eld * P.tand * dt; while (ved > 1e-6) { var lagst = null; D.eldar.forEach(function (e) { if (e.f < 0.98 && (!lagst || e.f < lagst.f)) lagst = e; }); if (!lagst) break; var ge = Math.min(ved, 1 - lagst.f); lagst.f += ge; ved -= ge; }
  // kanonerna: serviserna skjuter i tur och ordning, luntorna när de har brunnit ner
  for (i = 0; i < D.post.kanon; i++) { D.skottT[i] -= dt; if (D.skottT[i] <= 0) { D.skottT[i] = P.skottTid * (0.85 + 0.3 * rnd()); if (D.krut - D.luntor.length > 0) { D.krut--; D.skott = D.t; D.hand.push('skott'); if (D.patrull > 0) { D.patrull = 0; D.hand.push('patrullbort'); } } } }
  for (i = D.luntor.length - 1; i >= 0; i--) { D.luntor[i].t -= dt; if (D.luntor[i].t <= 0) { D.luntor.splice(i, 1); D.krut--; D.skott = D.t; D.hand.push('lunta'); if (D.patrull > 0) { D.patrull = 0; D.hand.push('patrullbort'); } } }
  // båtarna
  D.batar.forEach(function (bt) {
    bt.t -= dt;
    if (bt.fas === 'lastar') { var ko = L.ko(D); if (ko > 0 && bt.last < P.last) { var ta = Math.min(P.last - bt.last, ko); bt.last += ta; } if (bt.last >= P.last || (bt.last > 0 && bt.t <= 0)) { bt.fas = 'over'; bt.t = P.over; D.kvar -= bt.last; } else if (bt.t <= 0) bt.t = P.vantar; }
    else if (bt.fas === 'over' && bt.t <= 0) { D.over += bt.last; D.turer.push({ t: D.t, n: bt.last }); D.hand.push('iland'); bt.last = 0; bt.fas = 'tillbaka'; bt.t = P.over; }
    else if (bt.fas === 'tillbaka' && bt.t <= 0) { bt.fas = 'lastar'; bt.t = P.vantar; }
  });
  // kikaren på belägrarnas torn sveper över vallen
  D.kik.t -= dt; if (D.kik.t <= 0) {
    D.kik.t = P.kikare * (0.8 + 0.4 * rnd()); D.kik.forra = D.kik.s; D.kik.s = Math.floor(rnd() * P.eldar);
    var s = D.kik.s, figurer = D.post.vakt + D.gubbar, plats = Math.round(s * (P.platser - 1) / (P.eldar - 1));
    if (D.eldar[s].f <= 0.15) { D.tro -= 0.1; D.hand.push('morkt'); }
    if (plats >= figurer) { D.tro -= 0.08; D.hand.push('tomt'); } else if (plats >= D.post.vakt && D.kik.s === D.kik.forra) { D.tro -= 0.05; D.hand.push('stilla'); }
  }
  // det som händer under natten: patruller som kommer för nära, och vinden som vänder
  if (D.hx.length && D.t >= D.hx[0]) { var nr = 3 - D.hx.length; D.hx.shift(); if (nr === 1) { D.vind = 25; D.hand.push('vind'); } else { D.patrull = 9; D.hand.push('patrull'); } }
  if (D.patrull > 0) { D.patrull -= dt; if (D.patrull <= 0) { D.tro -= 0.18; D.hand.push('patrullsag'); } }
  // belägrarnas tro
  var m = L.mal(D); if (m < D.tro) D.tro -= (D.tro - m) * P.sank * 2.2 * dt + 0.004 * dt; else D.tro += (m - D.tro) * P.steg * dt; D.tro = Math.max(0, Math.min(1, D.tro));
  if (D.tro < P.grans) { D.lag += dt; if (D.lag >= P.tal) D.slut = 'sprack'; } else D.lag = Math.max(0, D.lag - dt * 0.5);
  if (!D.slut && D.t >= P.gryning) D.slut = 'gryning';
  if (D.slut) L.avsluta(D);
};
// När bluffen har spruckit: de som sitter i en kanot hinner över, de andra blir kvar.
L.avsluta = function (D) {
  D.batar.forEach(function (bt) { if (bt.fas === 'over' && bt.last) { D.over += bt.last; D.turer.push({ t: D.t, n: bt.last }); bt.last = 0; } });
  D.fast = D.kvar; D.sprackT = D.t;
};
// Är fästningen tom spelar resten av natten ingen roll för spelaren: räkna fram tills bluffen spricker
L.tom = function (D) { return D.kvar <= 0 && D.batar.every(function (b) { return b.fas !== 'over' || !b.last; }); };
L.spolaFram = function (D, rnd) { var v = 0; while (!D.slut && v++ < 20000) L.steg(D, 0.1, rnd); };
L.betyg = function (D) {
  var P = L.P, alla = P.grupper, over = D.over, fram = 0; D.turer.forEach(function (x) { if (D.sprackT - x.t >= P.forsprang) fram += x.n; });
  var a = over / alla, g = a >= 0.97 && fram / alla >= 0.8 ? 'lysande' : a >= 0.92 ? 'seger' : a >= 0.75 ? 'taktisk' : 'nederlag';
  return { grad: g, over: over * P.per, alla: alla * P.per, fram: fram * P.per, kvar: (alla - over) * P.per, tid: D.sprackT, orsak: D.slut };
};
if (typeof module !== 'undefined' && module.exports) module.exports = L;
})(typeof window !== 'undefined' ? window : globalThis);
