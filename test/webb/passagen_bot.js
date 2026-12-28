// En skytt som spelar passagen. sigma = spridning i världsenheter, period = sekunder mellan skotten.
window.passBot = function (sigma, period, seed, opt) {
  opt = opt || {};
  var T = FT.Mo._test, a = seed >>> 0;
  function r() { a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
  function g() { return Math.sqrt(-2 * Math.log(r() + 1e-9)) * Math.cos(6.283 * r()); }
  T.borja(); T.tyst(true);
  var S = T.S(), nasta = 0, vakt = 0, k = T.kam();
  while (!T.M.slut && vakt++ < 4000) {
    T.steg(3, 1 / 30); S = T.S();
    if (S.t < nasta || S.slutT >= 0) continue;
    if (!opt.utanRaket && S.raket.antal > 0 && S.raket.brinner.length === 0) T.raket();
    var mal = null, par = S.par.filter(function (p) { return (p.fas === 'kommer' || p.fas === 'kedja') && p.x > k.vx0 + 60; }).sort(function (p, q) { return q.x - p.x; });
    if (!par.length) continue;
    par.forEach(function (p) { p.portar.forEach(function (po) { if (!mal && po.oppen > 0.7 && !opt.utanLuckor) mal = { p: p, d: po.d }; }); });
    if (!mal) par.some(function (p) {      // närmast kedjan först; skjut inte på det som ändå inte räknas
      if (!p.los && !opt.utanTross) { mal = { p: p, d: p.tross[1] > 0 ? 'tross1' : 'tross0' }; return true; }
      if (p.skydd <= 0.6) { mal = { p: p, d: 'hytt' }; return true; }
      if (p.vila <= 0.6) { mal = { p: p, d: 'skorsten' }; return true; }
      return false;
    });
    if (!mal) continue;
    var D = T.DEL[mal.d], vx = mal.p.fas === 'kommer' ? T.FART * (0.45 + 0.55 * mal.p.anga) * (mal.p.stun > 0 ? 0.25 : 1) : 0, tx = mal.p.x + D.x * T.SS, ty = T.VY + D.y * T.SS, flyg = 0.42 + Math.hypot(tx - (k.vx0 + k.vb * 0.5), ty - 792) / 1500;
    var sg = sigma * (vx > 0 ? 1.8 : 1);      // ett skepp i rörelse är svårare: man måste sikta framför
    if (T.skjut(tx + vx * flyg + g() * sg, ty + g() * sg * 0.7)) nasta = S.t + period * (0.8 + 0.4 * r());
  }
  T.tyst(false);
  return { forbi: S.forbi, loss: S.loss, backat: S.backat, traffar: S.traffar, skott: S.avlossade, t: Math.round(S.t) };
};
