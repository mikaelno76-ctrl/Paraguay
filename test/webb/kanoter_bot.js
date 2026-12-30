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
// Ombord: en klok spelare. Egna knivmöten avgörs utan att spelas (skick 0–1 är chansen att hugget blir tyst).
// Kör momentet i testläge (falttag.html?test=1) och låt först kanBot ta er till stäven och tryck sedan på "Upp för repstegen".
window.kanDack = function (skick) {
  var T = FT.Mo._test, S = T.S(), B = FT.Bord, D = S.D, n = 0, slump = FT.Mo.U.rng(7), logg = [];
  function kniv() { var tyst = D.vantar && D.vantar.ovetande && slump() < (skick == null ? 0.7 : skick); T.kniv({ nere: true, tyst: !!tyst, sar: tyst || slump() < 0.6 ? 0 : 1 }); logg.push(Math.round(D.t) + ' s kniv' + (tyst ? ', tyst' : '')); }
  if (S.fas === 'kniv') kniv();
  T.tryck('plan', 'tyst');
  while (!D.slut && n++ < 8000) {
    if (S.fas === 'kniv') { kniv(); continue; }
    var vk = B.vakterKvar(D).length, kil = B.kilade(D);
    if (!D.veva && !D.loss && ((!vk && kil === 3) || D.larm > 0.7)) { T.tryck('veva'); ['du', 'silvestre', 'kai'].forEach(function (id) { B.order(D, id, 'ankare'); }); logg.push(Math.round(D.t) + ' s lätta ankar'); }
    if (D.larm > 0.55 && B.kanSvara(D)) T.tryck('svara');
    if (D.loss && !D.man.some(function (m) { return B.kan(m) && m.order.typ === 'roder'; })) { var r = ['practico', 'kai', 'silvestre', 'toro', 'ramon', 'du'].filter(function (id) { return B.kan(B.mannen(D, id)); })[0]; if (r) B.order(D, r, 'roder'); }
    T.steg(2, 1 / 30);
  }
  return { slut: D.slut, grad: B.betyg(D).grad, t: Math.round(D.t), salvor: D.salvor, kvar: B.uppe(D).length, n0: D.n0, logg: logg };
};
