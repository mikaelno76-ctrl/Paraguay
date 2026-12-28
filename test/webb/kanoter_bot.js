// Smyger nerför floden: paddlar bara när inget ljus ser eller är på väg, väjer för rondbåtarna, och siktar på stäven.
window.kanBot = function (seed, o) {
  o = o || {}; var T = FT.Mo._test; T.borja(); var S = T.S(), vakt = 0, bilder = o.bilder || [];
  while (S.fas === 'drift' && vakt++ < 4000) {
    var fri = !T.belyst(0) && (o.slarv ? true : !T.belyst(0.9) && !T.belyst(0.45)), mal = 0;
    // planen: höger om den första fasta lyktan, vänster om den andra, och sedan mot stäven
    T.S().ljus.forEach(function (l) { if (l.typ !== 'fast') return; var du = l.u - S.u; if (du > -60 && du < 620) mal = l.v < 0 ? 150 : -150; });
    T.batar().forEach(function (b) { var du = b.u - S.u; if (du > -40 && du < 260 && Math.abs(b.v - S.v) < 95) mal = b.v > S.v ? S.v - 120 : S.v + 120; });
    T.SNAR.forEach(function (q) { var du = q.u - S.u; if (du > -10 && du < 200 && Math.abs(q.v - S.v) < 60 && Math.abs(q.v - mal) < 60) mal = q.v > S.v ? q.v - 90 : q.v + 90; else if (du > -10 && du < 200 && Math.abs(q.v - S.v) < 60) mal = mal > q.v ? Math.max(mal, q.v + 70) : Math.min(mal, q.v - 70); });
    if (o.dum) { fri = true; }
    S.mal = fri && Math.abs(mal - S.v) > 6 ? mal : null;
    T.steg(2, 1 / 30); S = T.S();
  }
  return { fas: S.fas, misst: +S.misst.toFixed(2), larm: S.larm, fangst: S.fangst, man: S.man, par: S.par, v: Math.round(S.v), t: Math.round(S.t) };
};
// Ombord: sköter posterna som den kloka i test/kanot_test.js
window.kanOmbord = function () {
  var T = FT.Mo._test, S = T.S(), L = T.LG, vakt = 0;
  while (S.fas === 'ombord' && vakt++ < 4000) {
    var D = S.D; L.POSTER.forEach(function (p) { L.satt(D, p, 0); }); var n = D.man, luck = Math.min(3, n); L.satt(D, 'lucka', luck); n -= luck;
    if (D.vakter > 0) { var v = Math.min(n, Math.ceil(D.vakter * 2 / (D.stal ? 1.6 : 1))); L.satt(D, 'vakt', v); n -= v; }
    if (!D.loss) { var a = Math.min(4, n); L.satt(D, 'ankare', a); n -= a; if (D.vakter > 0) L.satt(D, 'vakt', D.post.vakt + n); } else L.satt(D, 'paddel', n);
    T.steg(10, 1 / 20); S = T.S();
  }
  var D2 = S.D; return { slut: D2.slut, man: D2.man, n0: D2.n0, salvor: D2.salvor, t: Math.round(D2.t), larmat: D2.larmat };
};
