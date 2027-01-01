/* Fälttåget – verkstaden: torkställningen i tre dimensioner. Ren räkning utan skärm, går i Node (test/tork_test.js).
   Skärmen ligger i ft_tork_ui.js, orden i ft_tork_ord.js. Underlag, tal och källor: docs/TORKSTALLNINGEN.md.

   Allt räknas i meter, kilo, sekunder och newton. x = längs slån, y = uppåt, z = djupet (plus z är mot betraktaren).
   Varje stång har en nod i vardera änden. Det som griper in på en stång (knut, tvätt, stag) delas på ändarna enligt
   hävstångsregeln, och samma krafter ger böjmomentet. Mellan delarna sitter fjädrar med dämpning, och fjäderkraften ÄR
   kraften i delen. Tidssteget är 1/1200 s med symplektisk Euler: stabilt, och samma bygge ger alltid samma svar.

   Räknas inte: stängernas svikt påverkar inte rörelsen (nedböjningen finns för bilden), delar som faller krockar inte
   med varandra, och vinden tar bara i tvätten.

     var D = T3.avDelar([{t:'bock',x:0,h:1.5,bredd:1.0}, {t:'bock',x:2.4,h:1.5,bredd:1.0},
                         {t:'sla',fran:0,till:1,mat:'tacuara',surrad:true}], plats);
     var V = T3.bygg(D, plats);  while (!V.klar) T3.steg(V);  var r = T3.bedom(V); */
(function (root) {
'use strict';
var FT = root.FT = root.FT || {}, T3 = FT.Tork = {};
var G = 9.81, PI = Math.PI, sqrt = Math.sqrt, min = Math.min, max = Math.max, abs = Math.abs;

T3.STEG = 1 / 1200;
T3.SLUT = 8;      // räknat två sekunder längre än det som visas: det som är på väg att falla ska hinna falla
T3.MATVAR = 4;            // krafter och brott prövas vart fjärde steg (300 gånger i sekunden)
var TAU = 0.04;           // s, krafter jämnas ut så här länge innan de jämförs med vad delen tål

// ── Material ──  d, di = ytter- och innerdiameter (m), mor = böjhållfasthet (Pa), e = elasticitetsmodul
T3.MAT = {
  klen:    { d: 0.022, di: 0, mor: 40e6, e: 8e9, rho: 900, max: 2.6, tid: 1 },
  stor:    { d: 0.035, di: 0, mor: 40e6, e: 8e9, rho: 900, max: 3.0, tid: 2 },
  klyka:   { d: 0.038, di: 0, mor: 40e6, e: 8e9, rho: 900, max: 1.9, tid: 3, klyka: true },
  tacuara: { d: 0.045, di: 0.033, mor: 65e6, e: 15e9, rho: 800, max: 3.6, tid: 3 }
};
Object.keys(T3.MAT).forEach(function (k) {
  var M = T3.MAT[k], D4 = Math.pow(M.d, 4) - Math.pow(M.di, 4);
  M.mr = M.mor * PI / 32 * D4 / M.d;                         // Nm den tål i böjning
  M.ei = M.e * PI / 64 * D4;
  M.mpm = M.rho * PI / 4 * (M.d * M.d - M.di * M.di);        // kg per meter
});
// Caraguatárep, 5 mm handslaget. tal = brottlast med knut, ea = styvhet (10 % töjning vid brott)
T3.REP = { tal: 700, ea: 7000, mpm: 0.025, max: 5, tid: 1 };
// Fogar: dragkraft innan surrningen glider, och vridmoment innan den vrider sig
T3.FOG = { surrad: { tal: 600, vrid: 12, kv: 300, tid: 2 }, knut: { tal: 150, vrid: 0, kv: 0, tid: 0.5 }, los: { tal: 15, vrid: 0, kv: 0, tid: 0 }, klyka: { mu: 0.5, tid: 0 }, bloom: { tal: 1e6, vrid: 0, kv: 0, tid: 0 } };      // bloom: han håller i slån med båda händerna
// Plagg: massa blött (kg), yta mot vinden (m²), längd från slån (m)
T3.PLAGG = { uniform: { massa: 2.5, yta: 0.22, langd: 0.70 }, poncho: { massa: 5.0, yta: 0.25, langd: 0.75 } };
T3.CD = 1.1; T3.CF = 0.2;      // motstånd tvärs duken, och från fladdret när duken ligger längs vinden
 T3.RHO = 1.2; T3.DELNING = 0.32;

// ── Marken ──  mu = friktion under en lös fot. typ lera räknar med skjuvhållfasthet cu (Pa),
// typ sand med tunghet och Kp. cu gäller grop som stampats igen, cuo orörd jord (pinnar slås i den).
T3.MARK = {
  grasslatt: { typ: 'lera', cu: 15e3, cuo: 40e3, mu: 0.6, bar0: 340, bar1: 2000, grop: 4 },
  strand:    { typ: 'sand', gamma: 15000, kp: 3.0, mu: 0.55, bar0: 25, bar1: 1100, grop: 5 },
  lera:      { typ: 'lera', cu: 5e3, cuo: 6e3, mu: 0.3, bar0: 45, bar1: 280, grop: 4 },
  sten:      { typ: 'sten', mu: 0.45, bar0: 1e6, bar1: 0, grop: 99 }
};
// Hur stort moment jorden tar kring en nergrävd stolpe (Broms 1964, kort stolpe utan inspänning i toppen)
T3.jordmoment = function (mark, d, djup, h) {
  if (mark.typ === 'sten' || !(djup > 0)) return 0;
  if (mark.typ === 'sand') return 0.5 * mark.gamma * mark.kp * d * djup * djup * djup * h / (h + djup);
  var l = max(0, djup - 1.5 * d); return 2.25 * mark.cu * d * l * l;
};
function uppdrag(mark, d, djup) {      // N för att dra upp en nergrävd stolpe
  if (mark.typ === 'sten' || !(djup > 0)) return 0;
  return mark.typ === 'sand' ? 0.12 * mark.gamma * PI * d * djup * djup : 0.3 * mark.cu * PI * d * djup;
}
// Hur mycket ett ankare håller när repet drar i vinkeln a mot marken (cosA, sinA)
T3.ankarkraft = function (mark, ank, cosA, sinA) {
  var H, U, dj = ank.djup || 0.3, d = 0.035;
  if (ank.typ === 'trad') return 1e5;
  if (ank.typ === 'sten') { var mg = (ank.massa || 25) * G; return min(0.5 * mg / (cosA + 0.5 * sinA), mg / max(0.05, sinA)); }
  if (mark.typ === 'sten') return 0;
  if (ank.typ === 'nedgravd') {        // en gren på tvären i en grop, repet runt mitten
    var l = 0.5; dj = ank.djup || 0.4;
    if (mark.typ === 'sand') { H = 0.5 * mark.gamma * mark.kp * dj * dj * l; U = mark.gamma * dj * l * (0.035 + 0.35 * dj); }
    else { H = 7 * mark.cu * 0.035 * l + 2 * mark.cu * dj * l; U = 2 * mark.cu * dj * l; }
  } else {                             // pinne, slagen snett bort från draget
    if (mark.typ === 'sand') { H = 0.5 * mark.gamma * mark.kp * d * dj * dj; U = 0.12 * mark.gamma * PI * d * dj * dj; }
    else { H = 9 * mark.cuo * d * max(0, dj - 1.5 * d) * 0.414; U = 0.5 * mark.cuo * PI * d * dj; }
    U += 0.35 * H;
  }
  return 1 / sqrt(cosA * cosA / (H * H) + sinA * sinA / (U * U));
};

// ── Platserna, i den ordning de öppnas ──  by = vindbyns styrka (m/s) tvärs tvätten, bak = andelen i den andra byn, som kommer
// från andra hållet, sned = andelen längs slån, bris = vinden mellan byarna. nya: det som kommer till på platsen. till: tillbehören
// som ligger framme där (högst sju). Det som redan sitter på ritningen går alltid att ta bort.
// Vad som faller och vad som håller på varje plats prövas i test/tork_test.js.
T3.PLATSER = ['strand', 'cerro', 'kasern', 'lera', 'slatt'];
T3.PLATS = {
  strand: { mark: 'strand', vind: { bris: 2, by: 6, bak: 0.6, sned: 0.2 }, tvatt: { typ: 'uniform', antal: 4 }, krav: 4, nya: ['klyka', 'bock', 'sla', 'grop', 'knut'], till: ['grop', 'knut'] },
  cerro:  { mark: 'grasslatt', vind: { bris: 2, by: 9, bak: 0.7, sned: 0.2 }, tvatt: { typ: 'poncho', antal: 6 }, krav: 6, nya: ['virke', 'mitt', 'trefot'], till: ['grop', 'virke', 'knut', 'mitt'] },
  kasern: { mark: 'sten', vind: { bris: 2, by: 10, bak: 0.7, sned: 0.2 }, tvatt: { typ: 'uniform', antal: 6 }, krav: 6, nya: ['strava', 'sten'], till: ['virke', 'knut', 'mitt', 'strava', 'sten'] },
  lera:   { mark: 'lera', vind: { bris: 2, by: 8, bak: 0.7, sned: 0.2 }, tvatt: { typ: 'uniform', antal: 6 }, krav: 6, nya: ['fotrep', 'platta'], till: ['virke', 'knut', 'strava', 'sten', 'fotrep', 'platta'] },
  slatt:  { mark: 'grasslatt', vind: { bris: 4, by: 14, bak: 0.8, sned: 0.25 }, tvatt: { typ: 'uniform', antal: 7 }, krav: 7, nya: ['stag'], till: ['grop', 'virke', 'knut', 'strava', 'fotrep', 'stagf', 'stagb'] }
};
T3.vind = function (w, t) {
  function topp(a, b) { var u = (t - a) / (b - a); return u <= 0 || u >= 1 ? 0 : u < 0.25 ? u * 4 : u > 0.8 ? (1 - u) * 5 : 1; }
  if (w.konst) return w.konst * min(1, t / (w.ramp || 3));      // jämn vind, för kontroll mot handräkning
  var s = w.hall || 1, bris = w.bris * min(1, t / (w.ramp || 1)), g1 = topp(2.0, 3.6), g2 = topp(4.1, 5.5);
  return s * (bris * (1 - g1) * (1 - g2) + w.by * g1 - w.by * w.bak * g2);
};

// ── Ett bygge i råform ──
// { stanger:[{p:[x,y,z], q:[x,y,z], mat, namn, djup, platta}], fogar:[{a:P, b:P, typ, ben, vrid, namn}],
//   rep:[{a:P, b:P, slack, spand, delar, ankare, namn}], plagg:[{pa:P, typ}] }
// P är en punkt: { s: stång, u: 0..1 }, { r: rep, k: nod } eller { fix: [x,y,z] }. p är stångens fot.
function laggTill(V, x, y, z, m) {
  var i = V.antal++, j = i * 3;
  V.X[j] = V.X0[j] = x; V.X[j + 1] = V.X0[j + 1] = y; V.X[j + 2] = V.X0[j + 2] = z; V.m[i] = m; return i;
}
function las(V, P, o) {
  var X = V.X, W = V.W, a, b, u, w;
  if (P.s) { a = P.s.a * 3; b = P.s.b * 3; u = P.u; w = 1 - u; o[0] = X[a] * w + X[b] * u; o[1] = X[a + 1] * w + X[b + 1] * u; o[2] = X[a + 2] * w + X[b + 2] * u; o[3] = W[a] * w + W[b] * u; o[4] = W[a + 1] * w + W[b + 1] * u; o[5] = W[a + 2] * w + W[b + 2] * u; }
  else if (P.fix) { o[0] = P.fix[0]; o[1] = P.fix[1]; o[2] = P.fix[2]; o[3] = o[4] = o[5] = 0; }
  else { a = P.n * 3; o[0] = X[a]; o[1] = X[a + 1]; o[2] = X[a + 2]; o[3] = W[a]; o[4] = W[a + 1]; o[5] = W[a + 2]; }
}
function knuffa(V, P, x, y, z) {
  var F = V.F, a, b, u, w, s = P.s;
  if (s) {
    a = s.a * 3; b = s.b * 3; u = P.u; w = 1 - u;
    F[a] += x * w; F[a + 1] += y * w; F[a + 2] += z * w; F[b] += x * u; F[b + 1] += y * u; F[b + 2] += z * u;
    if (V.mater && s.nq < 40) { var q = s.q, k = s.nq * 4; q[k] = u; q[k + 1] = x; q[k + 2] = y; q[k + 3] = z; s.nq++; }
  } else if (!P.fix) { a = P.n * 3; F[a] += x; F[a + 1] += y; F[a + 2] += z; }
}
T3.pos = function (V, P) { var o = [0, 0, 0, 0, 0, 0]; las(V, P, o); return [o[0], o[1], o[2]]; };
function nod(n) { return { s: null, u: 0, fix: null, n: n }; }
function punkt(V, P) {      // ritningens punkt blir simuleringens
  if (!P) return null;
  if (P.fix) return { s: null, u: 0, fix: P.fix.slice(), n: 0 };
  if (P.r !== undefined) return nod(V.rep[P.r].noder[P.k]);
  var o = { s: V.st[P.s], u: P.u, fix: null, n: 0 }; V.punkter.push(o); return o;
}
function riktning(V, s, o) { var a = s.a * 3, b = s.b * 3, X = V.X, x = X[b] - X[a], y = X[b + 1] - X[a + 1], z = X[b + 2] - X[a + 2], L = sqrt(x * x + y * y + z * z) || 1e-9; o[0] = x / L; o[1] = y / L; o[2] = z / L; o[3] = L; }

T3.bygg = function (D, plats) {
  plats = plats || T3.PLATS.prov;
  var mark = typeof plats.mark === 'string' ? T3.MARK[plats.mark] : plats.mark;
  var nSt = D.stanger.length, seg = 0; (D.rep || []).forEach(function (r) { seg += (r.delar || 1) + 1; });
  var tak = nSt * 6 + seg + (D.plagg || []).length + 8;
  var V = { D: D, plats: plats, mark: mark, antal: 0, X: new Float64Array(tak * 3), X0: new Float64Array(tak * 3), W: new Float64Array(tak * 3), F: new Float64Array(tak * 3), m: new Float64Array(tak),
    st: [], fog: [], rep: [], plagg: [], punkter: [], kontakt: [], balk: [], vakt: [], handelser: [], tid: 0, n: 0, vind: 0, mater: false, klar: false, ras: null, lutar: 0, svaj: 0, iLeran: 0 };
  D.stanger.forEach(function (s, i) {
    var M = T3.MAT[s.mat], L = Math.hypot(s.q[0] - s.p[0], s.q[1] - s.p[1], s.q[2] - s.p[2]), m = max(0.25, M.mpm * L / 2);
    var r = { i: i, mat: s.mat, M: M, namn: s.namn || M.namn, L: L, hel: true, q: new Float64Array(160), nq: 0, boj: [0, 0, 0], ub: 0.5, mf: 0, matt: 0, jord: null, N: 0 };
    r.a = s.fortsatt === undefined ? laggTill(V, s.p[0], s.p[1], s.p[2], m) : V.st[s.fortsatt].b; r.b = laggTill(V, s.q[0], s.q[1], s.q[2], m); V.st.push(r);
    var k = { n: r.a, s: r, ande: 0, y0: 0, ax: s.p[0], az: s.p[2], N: 0, Nf: 0, glidit: 0, djup: 0, platta: !!s.platta, fot: s.p[1] < 0.03 && !s.hangande };
    if (s.fortsatt !== undefined) {      // samma stång, delad vid ett mittstöd: böjstyvheten håller ihop delarna
      var f0 = V.st[s.fortsatt], tL = f0.L + L; V.m[r.a] += m; V.balk.push({ s1: f0, s2: r, t: f0.L / tL, k: 3 * M.ei * tL / (f0.L * f0.L * L * L), arm: f0.L * L / tL, M: 0, mf: 0, hel: true });
    } else V.kontakt.push(k);
    V.kontakt.push({ n: r.b, s: r, ande: 1, y0: 0, ax: s.q[0], az: s.q[2], N: 0, Nf: 0, glidit: 0, djup: 0, platta: false, fot: false });
    if (s.djup > 0 && mark.typ !== 'sten') {
      k.djup = s.djup; k.upp = uppdrag(mark, M.d, s.djup); k.lyft = 0;
      var Mj = T3.jordmoment(mark, M.d, s.djup, 1.4);
      r.jord = { r: [(s.q[0] - s.p[0]) / L, (s.q[1] - s.p[1]) / L, (s.q[2] - s.p[2]) / L], tal: Mj, k: max(30, Mj / 0.05), plast: 0, mf: 0, mx: 0, my: 0, mz: 0, M: 0 };
    }
  });
  (D.rep || []).forEach(function (r, i) {
    var R = { i: i, namn: r.namn || 'rep', noder: [], punkter: [], hel: true, T: 0, Tmax: 0, slakt: 0, varSpand: false, ankare: r.ankare || null, lina: !!r.lina }, n = r.delar || 1, k, o = [0, 0, 0, 0, 0, 0], p = [0, 0, 0, 0, 0, 0];
    V.rep.push(R); var A = punkt(V, r.a), B = punkt(V, r.b); las(V, A, o); las(V, B, p);
    var L = Math.hypot(p[0] - o[0], p[1] - o[1], p[2] - o[2]), Lv = L * (1 + (r.slack || 0)) / (1 + (r.spand || 0) / T3.REP.ea), sank = r.slack ? L * sqrt(3 / 8 * r.slack) : 0;
    R.punkter.push(A); R.noder.push(-1);
    for (k = 1; k < n; k++) { var u = k / n, id = laggTill(V, o[0] + (p[0] - o[0]) * u, o[1] + (p[1] - o[1]) * u - sank * 4 * u * (1 - u), o[2] + (p[2] - o[2]) * u, 0.12); R.noder.push(id); R.punkter.push(nod(id)); }
    R.noder.push(-1); R.punkter.push(B); R.L = Lv / n; R.k = T3.REP.ea / R.L; R.L0 = L;
  });
  (D.fogar || []).forEach(function (f, i) {
    var F = { i: i, typ: f.typ, K: T3.FOG[f.typ], namn: f.namn || 'knuten', a: punkt(V, f.a), b: punkt(V, f.b), ben: (f.ben || []).map(function (j) { return V.st[j]; }), hel: true, kraft: 0, max: 0, glid: 0, over: 0, vrid: [] };
    var o = [0, 0, 0, 0, 0, 0], p = [0, 0, 0, 0, 0, 0]; las(V, F.a, o); las(V, F.b, p);
    if (Math.hypot(p[0] - o[0], p[1] - o[1], p[2] - o[2]) > 0.12) { F.hel = false; handelse(V, 'nar_ej', { fog: F, x: p[0], y: p[1], z: p[2] }); }
    if (F.K.kv) (f.vrid || []).forEach(function (par) { var a = V.st[par[0]], b = V.st[par[1]], da = [0, 0, 0, 0], db = [0, 0, 0, 0]; riktning(V, a, da); riktning(V, b, db); var c = da[0] * db[0] + da[1] * db[1] + da[2] * db[2]; if (abs(c) < 0.995) { var th = Math.acos(c); F.vrid.push({ a: a, b: b, t0: th, tf: th, plast: 0 }); } });
    V.fog.push(F);
  });
  (D.plagg || []).forEach(function (g, i) {
    var T = typeof g.typ === 'string' ? T3.PLAGG[g.typ] : g.typ, P = punkt(V, g.pa), o = [0, 0, 0, 0, 0, 0]; las(V, P, o);
    var l = T.hang || T.langd / 2, n = laggTill(V, o[0], o[1] - l, o[2], T.massa);
    V.plagg.push({ i: i, pa: P, n: n, l: l, T: T, langd: T.langd, t0: g.t0 !== undefined ? g.t0 : 0.1 + 0.07 * i, nere: false, los: false, sten: !T.yta, lx: 1, lz: 0, x0: o[0], y0: o[1], z0: o[2], ax: 0, az: 0 });
  });
  // det som får avgöra om bygget har rasat: slåarnas upphängningspunkter och linans fästen
  V.plagg.forEach(function (p) { if (!p.sten && p.pa.s) V.vakt.push({ P: p.pa, x0: p.x0, y0: p.y0, z0: p.z0 }); });
  V.rep.forEach(function (R) { if (R.lina) [R.punkter[0], R.punkter[R.punkter.length - 1]].forEach(function (P) { if (P.fix) return; var o = T3.pos(V, P); V.vakt.push({ P: P, x0: o[0], y0: o[1], z0: o[2] }); }); });
  return V;
};

// ── Händelser ──
function handelse(V, typ, o) { var e = o || {}; e.typ = typ; e.t = V.tid; V.handelser.push(e); V.nya = V.nya || []; V.nya.push(e); return e; }

var A6 = [0, 0, 0, 0, 0, 0], B6 = [0, 0, 0, 0, 0, 0], R1 = [0, 0, 0, 0], R2 = [0, 0, 0, 0];

// ── Ett steg ──
T3.steg = function (V) {
  var dt = T3.STEG, X = V.X, W = V.W, F = V.F, mark = V.mark, n = V.antal, i, j, k, s, a, b, L, c;
  V.nya = null; V.n++; V.tid = V.n * dt; V.mater = V.n % T3.MATVAR === 0;
  var mdt = dt * T3.MATVAR, lp = mdt / TAU, w = V.plats.vind, vz = T3.vind(w, V.tid), vx = abs(vz) * (w.sned || 0) + 0.3; V.vind = vz;
  for (i = 0; i < n; i++) { j = i * 3; F[j] = 0; F[j + 1] = -G * V.m[i]; F[j + 2] = 0; }
  if (V.mater) for (i = 0; i < V.st.length; i++) V.st[i].nq = 0;

  // stängerna: styva fjädrar
  for (i = 0; i < V.st.length; i++) {
    s = V.st[i]; a = s.a * 3; b = s.b * 3;
    var dx = X[b] - X[a], dy = X[b + 1] - X[a + 1], dz = X[b + 2] - X[a + 2]; L = sqrt(dx * dx + dy * dy + dz * dz) || 1e-9; dx /= L; dy /= L; dz /= L;
    var f = 1.5e5 * (L - s.L) + 120 * ((W[b] - W[a]) * dx + (W[b + 1] - W[a + 1]) * dy + (W[b + 2] - W[a + 2]) * dz);
    F[a] += f * dx; F[a + 1] += f * dy; F[a + 2] += f * dz; F[b] -= f * dx; F[b + 1] -= f * dy; F[b + 2] -= f * dz; s.N += (-f - s.N) * 0.02;
    if (s.jord) jordfot(V, s, dx, dy, dz, L, lp);
  }
  for (i = 0; i < V.balk.length; i++) {
    var bk = V.balk[i]; if (!bk.hel) continue; a = bk.s1.a * 3; k = bk.s1.b * 3; b = bk.s2.b * 3; var bx = (X[k] - X[a] * (1 - bk.t) - X[b] * bk.t) * bk.k, by = (X[k + 1] - X[a + 1] * (1 - bk.t) - X[b + 1] * bk.t) * bk.k, bz = (X[k + 2] - X[a + 2] * (1 - bk.t) - X[b + 2] * bk.t) * bk.k, bt = bk.t, bs = 1 - bt;
    F[k] -= bx; F[k + 1] -= by; F[k + 2] -= bz; F[a] += bx * bs; F[a + 1] += by * bs; F[a + 2] += bz * bs; F[b] += bx * bt; F[b + 1] += by * bt; F[b + 2] += bz * bt;
    if (V.mater) { bk.M += (sqrt(bx * bx + by * by + bz * bz) * bk.arm - bk.M) * lp; if (V.tid > 0.15) bk.mf = max(bk.mf, bk.M / bk.s1.M.mr); if (bk.M > bk.s1.M.mr) { bk.hel = false; bk.s1.brusten = true; handelse(V, 'knack', { stang: bk.s1, kraft: bk.M, tal: bk.s1.M.mr, x: X[k], y: X[k + 1], z: X[k + 2] }); } }
  }
  // fogarna
  for (i = 0; i < V.fog.length; i++) if (V.fog[i].hel) fog(V, V.fog[i], lp, mdt);
  // repen: tar bara drag
  for (i = 0; i < V.rep.length; i++) {
    var R = V.rep[i]; if (!R.hel) continue; var Tm = 0;
    for (k = 0; k < R.punkter.length - 1; k++) {
      las(V, R.punkter[k], A6); las(V, R.punkter[k + 1], B6);
      dx = B6[0] - A6[0]; dy = B6[1] - A6[1]; dz = B6[2] - A6[2]; L = sqrt(dx * dx + dy * dy + dz * dz) || 1e-9; if (L <= R.L) continue;
      dx /= L; dy /= L; dz /= L; f = max(0, R.k * (L - R.L) + 25 * ((B6[3] - A6[3]) * dx + (B6[4] - A6[4]) * dy + (B6[5] - A6[5]) * dz));
      knuffa(V, R.punkter[k], f * dx, f * dy, f * dz); knuffa(V, R.punkter[k + 1], -f * dx, -f * dy, -f * dz); if (f > Tm) Tm = f;
    }
    if (V.mater) {
      R.T += (Tm - R.T) * lp; if (R.T > R.Tmax && V.tid > 0.15) { R.Tmax = R.T; R.cosA = sqrt(dx * dx + dz * dz); }
      if (R.T > 20) R.varSpand = true;
      if (R.T < 1.5) { R.slakt += mdt; if (R.slakt > 0.15 && R.varSpand && !R.sagt) { R.sagt = true; handelse(V, 'slak', { rep: R, upplysning: true }); } } else R.slakt = 0;
      if (R.ankare) { R.tal = min(T3.REP.tal, T3.ankarkraft(mark, R.ankare, sqrt(dx * dx + dz * dz), abs(dy))); } else R.tal = T3.REP.tal;
      if (V.tid > 0.15 && R.T / R.tal > (R.mf || 0)) { R.mf = R.T / R.tal; R.mfT = R.T; R.mfTal = R.tal; }
      if (R.T > R.tal) { R.hel = false; var P = R.punkter[R.punkter.length - 1]; las(V, P, B6); handelse(V, R.tal < T3.REP.tal ? 'pinne' : 'rep', { rep: R, kraft: R.T, tal: R.tal, x: B6[0], y: B6[1], z: B6[2] }); }
    }
  }
  if (V.yttre) for (i = 0; i < V.yttre.length; i++) { k = V.yttre[i]; knuffa(V, k.P, k.x, k.y, k.z); }
  // tvätten: en tyngd i ett snöre, med en duk som vinden trycker på
  for (i = 0; i < V.plagg.length; i++) {
    var p = V.plagg[i]; k = p.n * 3; var in_ = min(1, max(0, (V.tid - p.t0) / 0.5)); F[k + 1] = -G * V.m[p.n] * in_;
    if (!p.los) {
      las(V, p.pa, A6); dx = X[k] - A6[0]; dy = X[k + 1] - A6[1]; dz = X[k + 2] - A6[2]; L = sqrt(dx * dx + dy * dy + dz * dz) || 1e-9; dx /= L; dy /= L; dz /= L;
      if (L > p.l) { f = max(0, 4000 * (L - p.l) + 40 * ((W[k] - A6[3]) * dx + (W[k + 1] - A6[4]) * dy + (W[k + 2] - A6[5]) * dz)); knuffa(V, p.pa, f * dx, f * dy, f * dz); F[k] -= f * dx; F[k + 1] -= f * dy; F[k + 2] -= f * dz; }
      if (!p.sten && !p.nere && in_ > 0) {
        if (p.pa.s) { riktning(V, p.pa.s, R1); p.lx = R1[0]; p.lz = R1[2]; }
        var nx = dy * p.lz, ny = dz * p.lx - dx * p.lz, nz = -dy * p.lx; c = sqrt(nx * nx + ny * ny + nz * nz) || 1; nx /= c; ny /= c; nz /= c;
        var rx = vx - W[k], ry = -W[k + 1], rz = vz - W[k + 2], vn = rx * nx + ry * ny + rz * nz, q = 0.5 * T3.RHO * T3.CD * p.T.yta * abs(vn) * vn * in_;
        c = 0.5 * T3.RHO * T3.CF * p.T.yta * sqrt(rx * rx + ry * ry + rz * rz); var d2 = 0.3;      // fladder, och duken bromsar sin egen pendling
        F[k] += q * nx + c * rx - d2 * (W[k] - A6[3]); F[k + 1] += q * ny + c * ry - d2 * (W[k + 1] - A6[4]); F[k + 2] += q * nz + c * rz - d2 * (W[k + 2] - A6[5]);
      }
    }
    if (X[k + 1] < 0.06) { F[k + 1] += 3000 * (0.06 - X[k + 1]) - 60 * W[k + 1]; F[k] -= 30 * W[k]; F[k + 2] -= 30 * W[k + 2]; }
    if (V.mater) plaggprov(V, p, A6);
  }
  // marken
  for (i = 0; i < V.kontakt.length; i++) kontakt(V, V.kontakt[i], mark, lp);
  // rörelsen
  var dm = 1 - 0.12 * dt;
  for (i = 0; i < n; i++) { j = i * 3; c = dt / V.m[i]; W[j] = (W[j] + F[j] * c) * dm; W[j + 1] = (W[j + 1] + F[j + 1] * c) * dm; W[j + 2] = (W[j + 2] + F[j + 2] * c) * dm; X[j] += W[j] * dt; X[j + 1] += W[j + 1] * dt; X[j + 2] += W[j + 2] * dt; }
  if (V.mater) { for (i = V.st.length - 1; i >= 0; i--) bojning(V, V.st[i], lp); ras(V); }
  if (V.tid >= (V.plats.slut || T3.SLUT) || (V.ras && V.tid > V.ras.t + 1.3)) V.klar = true;      // ingen vind över ett vrak
  return V.nya || [];
};

// En nergrävd stolpe: jorden håller emot tills momentet blir för stort, sedan vidgas hålet
function jordfot(V, s, dx, dy, dz, L, lp) {
  var J = s.jord, r = J.r, c = dx * r[0] + dy * r[1] + dz * r[2], gx = r[0] - c * dx, gy = r[1] - c * dy, gz = r[2] - c * dz, sn = sqrt(gx * gx + gy * gy + gz * gz);
  if (sn < 1e-7) { J.M = 0; return; }
  gx /= sn; gy /= sn; gz /= sn; var th = Math.atan2(sn, c), tak = J.tal * max(0.4, 1 - 1.5 * J.plast), M = J.k * th;
  if (M > tak) { var ny = tak / J.k, over = th - ny; J.plast += over; M = tak; r[0] = dx * Math.cos(ny) + gx * Math.sin(ny); r[1] = dy * Math.cos(ny) + gy * Math.sin(ny); r[2] = dz * Math.cos(ny) + gz * Math.sin(ny);
    if (J.plast > 0.1 && !J.gett) { J.gett = true; handelse(V, 'pal', { stang: s, kraft: J.k * th, tal: J.tal, x: V.X[s.a * 3], y: 0, z: V.X[s.a * 3 + 2] }); } }
  var a = s.a * 3, b = s.b * 3, W = V.W, rv = (W[b] - W[a]) * gx + (W[b + 1] - W[a + 1]) * gy + (W[b + 2] - W[a + 2]) * gz, f = M / L - 6 * rv, F = V.F;
  F[b] += f * gx; F[b + 1] += f * gy; F[b + 2] += f * gz; F[a] -= f * gx; F[a + 1] -= f * gy; F[a + 2] -= f * gz;
  J.M = M; J.mx = gx * M; J.my = gy * M; J.mz = gz * M; if (V.mater && V.tid > 0.15) J.max = max(J.max || 0, M);
}

function fog(V, f, lp, mdt) {
  var KP = 4e4, CP = 70, ux, uy, uz, fx, fy, fz, kraft = 0, tal = f.K.tal || 0;
  las(V, f.a, A6); las(V, f.b, B6);
  var dx = B6[0] - A6[0], dy = B6[1] - A6[1], dz = B6[2] - A6[2], wx = B6[3] - A6[3], wy = B6[4] - A6[4], wz = B6[5] - A6[5];
  if (f.typ !== 'klyka') {
    fx = KP * dx + CP * wx; fy = KP * dy + CP * wy; fz = KP * dz + CP * wz;
    if (f.typ === 'bloom' && V.mater && V.tid > 0.3) { if (abs(KP * dx) > abs(f.tarX || 0)) f.tarX = KP * dx; if (abs(KP * dz) > abs(f.tarZ || 0)) f.tarZ = KP * dz; }
    knuffa(V, f.a, fx, fy, fz); knuffa(V, f.b, -fx, -fy, -fz);
    if (V.mater) { kraft = KP * sqrt(dx * dx + dy * dy + dz * dz); f.kraft += (kraft - f.kraft) * lp; if (V.tid > 0.15) f.max = max(f.max, f.kraft / tal);
      if (f.kraft > tal) { f.hel = false; handelse(V, 'knut', { fog: f, kraft: f.kraft, tal: tal, x: A6[0], y: A6[1], z: A6[2] }); return; } }
    for (var i = 0; i < f.vrid.length; i++) vrid(V, f, f.vrid[i]);
    return;
  }
  // klyka: a är gaffeln, b är slån. Den bär uppåt, hornen håller i sidled, och längs slån finns bara friktion.
  if (f.ben.length) { ux = uy = uz = 0; for (i = 0; i < f.ben.length; i++) { riktning(V, f.ben[i], R1); ux += R1[0]; uy += R1[1]; uz += R1[2]; } var l = sqrt(ux * ux + uy * uy + uz * uz) || 1; ux /= l; uy /= l; uz /= l; } else { ux = uz = 0; uy = 1; }
  riktning(V, f.b.s, R2); var c = R2[0] * ux + R2[1] * uy + R2[2] * uz, tx = R2[0] - c * ux, ty = R2[1] - c * uy, tz = R2[2] - c * uz, tl = sqrt(tx * tx + ty * ty + tz * tz) || 1; tx /= tl; ty /= tl; tz /= tl;
  var hx = uy * tz - uz * ty, hy = uz * tx - ux * tz, hz = ux * ty - uy * tx;
  var dn = dx * ux + dy * uy + dz * uz, dt_ = dx * tx + dy * ty + dz * tz, dh = dx * hx + dy * hy + dz * hz, N = max(0, -KP * dn - CP * (wx * ux + wy * uy + wz * uz));
  if (dn > 0) N = 0;
  var gl = dt_ - f.glid, Ft = 2e4 * gl + 30 * (wx * tx + wy * ty + wz * tz), tak = f.K.mu * N;
  if (abs(Ft) > tak) { Ft = Ft > 0 ? tak : -tak; f.glid = dt_ - Ft / 2e4; }
  var Fh = dn < 0.07 ? KP * dh + CP * (wx * hx + wy * hy + wz * hz) : 0, horn = 1.2 * N + 30;
  if (Fh > horn) Fh = horn; if (Fh < -horn) Fh = -horn;
  fx = -N * ux + Ft * tx + Fh * hx; fy = -N * uy + Ft * ty + Fh * hy; fz = -N * uz + Ft * tz + Fh * hz;
  knuffa(V, f.a, fx, fy, fz); knuffa(V, f.b, -fx, -fy, -fz);
  if (V.mater) {
    f.kraft += (abs(Fh) / horn - f.kraft) * lp; if (V.tid > 0.15) f.max = max(f.max, f.kraft);
    if (dn > 0.07 || abs(dh) > 0.06) f.over += mdt; else f.over = 0;
    if (f.over > 0.03 || abs(f.glid) > 0.13) { f.hel = false; handelse(V, 'ur_klykan', { fog: f, hur: abs(f.glid) > 0.13 ? 'langs' : dn > 0.07 ? 'lyft' : 'tvars', x: A6[0], y: A6[1], z: A6[2] }); }
  }
}
// En surrning håller emot när vinkeln mellan två stänger ändras
function vrid(V, f, v) {
  riktning(V, v.a, R1); riktning(V, v.b, R2); var c = R1[0] * R2[0] + R1[1] * R2[1] + R1[2] * R2[2]; if (abs(c) > 0.995) return;
  var th = Math.acos(c), sn = sqrt(1 - c * c), M = f.K.kv * (th - v.t0);
  if (abs(M) > f.K.vrid) { var t = (M > 0 ? 1 : -1) * f.K.vrid / f.K.kv, ny = th - t; v.plast += abs(ny - v.t0); v.t0 = ny; M = f.K.kv * t; if (v.plast > 0.15 && !f.vred) { f.vred = true; handelse(V, 'vred', { fog: f, kraft: f.K.vrid, tal: f.K.vrid, x: A6[0], y: A6[1], z: A6[2] }); } }
  if (V.mater && V.tid > 0.15) f.maxVrid = max(f.maxVrid || 0, abs(M) / f.K.vrid);
  M += 2.5 * (th - v.tf) / T3.STEG; v.tf = th;
  par(V, v.a, M / R1[3] / sn, R2, R1, c); par(V, v.b, M / R2[3] / sn, R1, R2, c);
}
function par(V, s, f, mot, d, c) { var F = V.F, a = s.a * 3, b = s.b * 3, x = f * (mot[0] - c * d[0]), y = f * (mot[1] - c * d[1]), z = f * (mot[2] - c * d[2]); F[b] += x; F[b + 1] += y; F[b + 2] += z; F[a] -= x; F[a + 1] -= y; F[a + 2] -= z; }

function kontakt(V, k, mark, lp) {
  var j = k.n * 3, X = V.X, W = V.W, F = V.F, y = X[j + 1], N = 0, ned, tak, fx, fz, f, KN = 4e4, KT = 2.5e4;
  if (k.djup) {            // nergrävd: hålls i sidled, och jorden håller emot uppåt
    N = KN * (k.y0 - y) - 100 * W[j + 1]; ned = (mark.bar0 + mark.bar1 * k.djup) * 1.5 + k.upp;
    if (N > ned) { k.y0 -= (N - ned) / KN; N = ned; } else if (N < -k.upp) { k.lyft += (-N - k.upp) / KN; k.y0 += (-N - k.upp) / KN; N = -k.upp; if (k.lyft > 0.06 && !k.sagt) { k.sagt = true; handelse(V, 'uppdragen', { stang: k.s, kraft: k.upp, tal: k.upp, x: X[j], y: 0, z: X[j + 2] }); } if (k.lyft > k.djup * 0.5) { k.djup = 0; k.s.jord = null; k.y0 = 0; } }
    F[j + 1] += N; F[j] += -KT * (X[j] - k.ax) - 100 * W[j]; F[j + 2] += -KT * (X[j + 2] - k.az) - 100 * W[j + 2]; k.N = N;
  } else if (y < k.y0) {
    N = max(0, KN * (k.y0 - y) - 110 * W[j + 1]); ned = k.platta ? 2000 : mark.bar0 + mark.bar1 * -k.y0;
    if (N > ned) { k.y0 -= (N - ned) / KN; N = ned; if (k.y0 < -0.12 && k.fot && !k.sjonk) { k.sjonk = true; handelse(V, 'sjonk', { stang: k.s, kraft: N, tal: ned, x: X[j], y: 0, z: X[j + 2], upplysning: true }); } }
    fx = -KT * (X[j] - k.ax) - 60 * W[j]; fz = -KT * (X[j + 2] - k.az) - 60 * W[j + 2]; f = sqrt(fx * fx + fz * fz); tak = mark.mu * N;
    if (f > tak) { c = tak / f; fx *= c; fz *= c; var ox = k.ax, oz = k.az; k.ax = X[j] + fx / KT; k.az = X[j + 2] + fz / KT; if (k.fot && V.tid > 0.1) { k.glidit += sqrt((k.ax - ox) * (k.ax - ox) + (k.az - oz) * (k.az - oz)); if (k.glidit > 0.1 && !k.sagt) { k.sagt = true; handelse(V, 'fot', { stang: k.s, kraft: f, tal: tak, x: X[j], y: 0, z: X[j + 2] }); } } }
    F[j] += fx; F[j + 1] += N; F[j + 2] += fz; k.N = N;
    if (V.mater && k.fot && V.tid > 1 && N > 8 && !V.lutar) k.frik = max(k.frik || 0, min(1, f / max(1, tak)));
  } else { k.N = 0; k.ax = X[j]; k.az = X[j + 2]; }
  var c;
  if (V.mater && k.fot) { k.Nf += (k.N - k.Nf) * lp; if (V.tid > 1.6 && !k.N0 && k.Nf > 3) { k.N0 = k.Nf; k.Nmin = k.Nf; } if (k.N0 && !V.lutar) k.Nmin = min(k.Nmin, k.Nf); }
}

// Böjmomentet i en stång av allt som griper in på den, räknat med jämvikt (fritt upplagd balk mellan ändarna)
function bojning(V, s, lp) {
  if (!s.hel || s.L < 0.3) return;
  var q = s.q, n = s.nq, i, j, k, a = s.a * 3, b = s.b * 3, X = V.X, L = s.L, dx = (X[b] - X[a]) / L, dy = (X[b + 1] - X[a + 1]) / L, dz = (X[b + 2] - X[a + 2]) / L, bast = 0, bu = 0.5, bx = 0, by = 0, bz = 0, J = s.jord;
  if (n < 40) { k = n * 4; q[k] = 0.5; q[k + 1] = 0; q[k + 2] = -s.M.mpm * L * G / 2; q[k + 3] = 0; n++; }
  for (i = 0; i < n; i++) {
    var u = q[i * 4], mx = 0, my = 0, mz = 0;
    for (j = 0; j < n; j++) { k = j * 4; var v = q[k], h = v <= u ? v * (1 - u) * L : u * (1 - v) * L; mx += q[k + 1] * h; my += q[k + 2] * h; mz += q[k + 3] * h; }
    if (J) { mx += J.mx * (1 - u); my += J.my * (1 - u); mz += J.mz * (1 - u); }
    var l = mx * dx + my * dy + mz * dz; mx -= l * dx; my -= l * dy; mz -= l * dz; var M = sqrt(mx * mx + my * my + mz * mz);
    if (M > bast) { bast = M; bu = u; bx = mx; by = my; bz = mz; }
  }
  s.nq = 0;
  if (J && J.M > bast) { bast = J.M; bu = 0.02; }
  s.matt += (bast - s.matt) * lp; s.ub = bu; c = 0.1 * L * L / s.M.ei; s.boj[0] += (bx * c - s.boj[0]) * lp; s.boj[1] += (by * c - s.boj[1]) * lp; s.boj[2] += (bz * c - s.boj[2]) * lp;   // pilhöjd mitt på, för bilden
  var Pk = PI * PI * s.M.ei / (L * L), c, ut = s.matt / s.M.mr + max(0, s.N) / Pk; if (V.tid > 0.15 && ut > s.mf) { s.mf = ut; s.mMax = s.matt; }
  if (ut > 1) brott(V, s, min(0.9, max(0.1, bu)));
}
function brott(V, s, ub) {
  var X = V.X, W = V.W, a = s.a * 3, b = s.b * 3, x = X[a] + (X[b] - X[a]) * ub, y = X[a + 1] + (X[b + 1] - X[a + 1]) * ub, z = X[a + 2] + (X[b + 2] - X[a + 2]) * ub, k;
  handelse(V, 'knack', { stang: s, kraft: s.matt, tal: s.M.mr, x: x, y: y, z: z });
  var n1 = laggTill(V, x, y, z, 0.25), n2 = laggTill(V, x, y, z, 0.25);
  for (k = 0; k < 3; k++) W[n1 * 3 + k] = W[n2 * 3 + k] = W[a + k] * (1 - ub) + W[b + k] * ub;
  var r = { i: s.i, mat: s.mat, M: s.M, namn: s.namn, L: s.L * (1 - ub), hel: false, q: new Float64Array(160), nq: 0, boj: [0, 0, 0], ub: 0.5, mf: 0, matt: 0, jord: null, N: 0, a: n2, b: s.b, bit: true };
  V.st.push(r); s.b = n1; s.L *= ub; s.hel = false; s.brusten = true; s.boj = [0, 0, 0];
  V.punkter.forEach(function (P) { if (P.s !== s) return; if (P.u > ub) { P.s = r; P.u = (P.u - ub) / (1 - ub); } else P.u /= ub; });
  V.fog.forEach(function (f) { f.vrid = f.vrid.filter(function (v) { return v.a !== s && v.b !== s; }); });
  V.kontakt.forEach(function (c) { if (c.s === s && c.ande === 1) c.s = r; });
  [n1, n2].forEach(function (n) { V.kontakt.push({ n: n, s: s, ande: 1, y0: 0, ax: x, az: z, N: 0, Nf: 0, glidit: 0, djup: 0, fot: false }); });
}
function plaggprov(V, p, o) {
  if (p.sten) return; var k = p.n * 3;
  if (!p.nere && o[1] - p.langd < 0.02 && V.tid > 0.05) { p.nere = true; V.iLeran++; handelse(V, 'lera', { plagg: p, x: o[0], y: 0, z: o[2], upplysning: true }); }
  if (!V.lutar) V.hojd = min(V.hojd === undefined ? 9 : V.hojd, o[1] - p.langd);
}
function ras(V) {
  var n = V.vakt.length, x = 0, z = 0, y = 0, i, k; if (!n || V.ras) return;
  for (i = 0; i < n; i++) { k = V.vakt[i]; las(V, k.P, A6); x += A6[0] - k.x0; z += A6[2] - k.z0; y = min(y, A6[1] - k.y0); }
  x /= n; z /= n; var h = sqrt(x * x + z * z); V.svaj = max(V.svaj, h);
  if (!V.lutar && (h > 0.2 || y < -0.15)) { V.lutar = V.tid; V.lutX = x; V.lutZ = z; }
  if (V.lutar && h < 0.1 && y > -0.1) V.lutar = 0;
  if (h > 0.5 || y < -0.35) { V.ras = { t: V.tid, x: x, z: z, y: y };
    var hall = h < 0.15 ? 'ner' : abs(z) > abs(x) ? (z > 0 ? 'fram' : 'bak') : 'sida'; V.ras.hall = hall; handelse(V, 'valte', { hall: hall, x: x, z: z }); }
}

// ── Den första orsaken ──  { typ, varfor, hall, del, stod, t, x, y, z, kraft, tal }. Bara koder: orden står i ft_tork_ord.js.
// typ: knack (stången gick av), knut (knuten gled), vred (knuten vred sig), ur_klykan, pal (jorden gav vika kring en nergrävd fot),
// uppdragen, fot (foten gled), sjonk, pinne (staget drogs upp), rep (brast), nar_ej (slån når inte fram), lagt (tvätten hänger i
// marken) och valte. varfor, när den välte hel: plan (fötterna på en linje), ledad (ihop i sidled), ensidigt (stag åt ett håll), smal.
T3.orsak = function (V) {
  var F = V.handelser.filter(function (e) { return !e.upplysning && e.typ !== 'valte'; }), grans = V.lutar || 99, e, i, o;
  for (i = 0; i < F.length; i++) if (F[i].t <= grans + 0.02) { e = F[i]; break; }
  if (!V.ras && !V.iLeran) return null;
  if (!e && !V.ras) { e = V.handelser.filter(function (h) { return h.typ === 'lera'; })[0]; return { typ: 'lagt', t: e ? e.t : 0, x: e ? e.x : 0, y: 0.1, z: e ? e.z : 0, stod: -1 }; }
  if (!e) return geometri(V);
  o = { typ: e.typ, t: e.t, kraft: e.kraft, tal: e.tal, x: e.x, y: e.y, z: e.z, hall: V.ras ? V.ras.hall : null };
  if (e.stang) o.del = e.stang.namn; if (e.fog) o.del = e.fog.namn; if (e.rep) o.del = e.rep.namn;
  if (e.hur) o.hur = e.hur;
  return medStod(o);
};
function medStod(o) { var m = /\d/.exec(o.del || ''); o.stod = m ? +m[0] : -1; return o; }
function geometri(V) {
  var djup = {}, smal = null, hall = V.ras.hall, o = { typ: 'valte', hall: hall, t: V.lutar }, lyft = null, sjonk = V.handelser.filter(function (e) { return e.typ === 'sjonk'; })[0];
  o.x = V.vakt.length ? V.vakt[Math.floor(V.vakt.length / 2)].x0 : 0; o.y = V.vakt.length ? V.vakt[0].y0 : 1; o.z = 0;
  // hur djupt varje stöd står, räknat i djupled mellan fötterna (det mittersta räknas inte: det bär bara uppåt)
  V.kontakt.forEach(function (k) { if (!k.fot) return; var z = V.X0[k.n * 3 + 2], m = /\d/.exec(k.s.namn), i = m ? m[0] : 0, d = djup[i] = djup[i] || { z0: 9, z1: -9, s: k.s, i: +i }; d.z0 = min(d.z0, z); d.z1 = max(d.z1, z); if (k.N0 && k.Nmin < 0.1 * k.N0) lyft = k; });
  Object.keys(djup).forEach(function (i) { var d = djup[i]; if (d.i < 2 && d.z1 - d.z0 < 0.15) smal = smal ? 'alla' : d; });
  var motstag = V.rep.some(function (r) { if (!r.ankare) return false; var A = r.punkter[0], f = r.punkter[r.punkter.length - 1].fix, d = f[2] - (V.X0[A.s.a * 3 + 2] * (1 - A.u) + V.X0[A.s.b * 3 + 2] * A.u); return hall === 'fram' ? d < -0.3 : d > 0.3; });
  var ank = V.rep.some(function (r) { return r.ankare; }), jd = V.st.filter(function (s) { return s.jord && s.jord.plast > 0.02; })[0];
  function vid(s) { var a = s.a * 3; o.del = s.namn; o.x = V.X0[a]; o.y = 0; o.z = V.X0[a + 2]; }
  if (jd && hall !== 'ner') { o.typ = 'pal'; o.kraft = o.tal = jd.jord.tal; vid(jd); }
  else if (sjonk && sjonk.t < V.lutar) { o.typ = 'sjonk'; vid(sjonk.stang); }
  else if (hall === 'sida') o.varfor = 'ledad';
  else if (smal && !ank) { o.varfor = 'plan'; if (smal !== 'alla') vid(smal.s); }
  else if (ank && !motstag && hall !== 'ner') o.varfor = 'ensidigt';
  else if (lyft) { o.varfor = 'smal'; vid(lyft.s); }
  else o.varfor = 'okand';
  return medStod(o);
}

// Vad som var närmast att ge sig, hårdast ansträngd först. Går att visa även när allt höll.
T3.anstrangt = function (V) {
  var ut = [];
  V.st.forEach(function (s) { if (s.bit) return; ut.push({ vad: 'boj', del: s.namn, andel: s.mf, kraft: s.mMax || 0, tal: s.M.mr, enhet: 'Nm' }); if (s.jord) ut.push({ vad: 'jord', del: s.namn, andel: (s.jord.max || 0) / (s.jord.tal || 1), kraft: s.jord.max || 0, tal: s.jord.tal, enhet: 'Nm' }); });
  V.balk.forEach(function (b) { ut.push({ vad: 'boj', del: b.s1.namn, andel: b.mf, kraft: b.M, tal: b.s1.M.mr, enhet: 'Nm' }); });
  V.fog.forEach(function (f) { ut.push({ vad: f.typ === 'klyka' ? 'horn' : 'surr', del: f.namn, andel: f.max }); if (f.maxVrid) ut.push({ vad: 'vrid', del: f.namn, andel: f.maxVrid }); });
  V.rep.forEach(function (r) { ut.push({ vad: r.ankare && r.mfTal < T3.REP.tal ? 'pinne' : 'rep', del: r.namn, andel: r.mf || 0, kraft: r.mfT || 0, tal: r.mfTal || r.tal, enhet: 'N' }); });
  V.kontakt.forEach(function (k) { if (!k.fot || k.djup) return; if (k.N0 > 20) ut.push({ vad: 'lattar', del: k.s.namn, andel: 1 - max(0, k.Nmin) / k.N0, kraft: k.Nmin, tal: k.N0, enhet: 'N' }); if (k.frik) ut.push({ vad: 'glider', del: k.s.namn, andel: k.frik }); });
  return ut.sort(function (a, b) { return b.andel - a.andel; });
};
T3.bedom = function (V) {
  var tv = V.plagg.filter(function (p) { return !p.sten; }), kvar = tv.filter(function (p) { return !p.nere; }).length, o = T3.orsak(V), topp = T3.anstrangt(V);
  return { holl: tv.length > 0 && kvar === tv.length && !V.ras, slut: V.tid, orsak: o, plagg: tv.length, kvar: kvar, svaj: V.svaj, hojd: max(0, V.hojd || 0), svagast: topp[0], anstrangt: topp, tid: T3.byggtid(V.D, V.mark), atgang: T3.atgang(V.D) };
};
T3.simulera = function (D, plats) { var V = T3.bygg(D, plats); while (!V.klar) T3.steg(V); return T3.bedom(V); };
// Ruska på bygget när tvätten hänger men innan vinden kommer: 10 N (ett finger) i stödens
// toppar, först i djupled, sedan längs slån. Svaret är utslaget i centimeter, eller null om det far i backen.
T3.ruska = function (D, plats) {
  function ett(x, z) {
    var p = JSON.parse(JSON.stringify(plats)), V, a = [], n, i; p.vind = { bris: 0, by: 0, bak: 0, sned: 0 }; V = T3.bygg(D, p);
    V.fog.forEach(function (f) { if (f.ben.length) a.push(f.a); }); if (!a.length) V.vakt.forEach(function (v) { a.push(v.P); }); n = a.length; if (!n) return 0;
    V.yttre = a.map(function (P) { return { P: P, x: 0, y: 0, z: 0 }; });
    while (V.tid < 3 && !V.ras) { var s = min(1, max(0, V.tid - 1)) / n; for (i = 0; i < n; i++) { V.yttre[i].x = x * s; V.yttre[i].z = z * s; } T3.steg(V); }
    return V.ras ? null : Math.round(V.svaj * 1000) / 10;
  }
  return { djup: ett(0, 10), langs: ett(10, 0) };
};
// Hur hård by bygget tål, i m/s (halvering mellan 0 och 24, avrundat till 0,5)
T3.talighet = function (D, plats) {
  function prov(v) { var p = JSON.parse(JSON.stringify(plats)); p.vind.by = v; p.vind.bris = min(plats.vind.bris, v); return T3.simulera(D, p).holl; }
  var a = 0, b = 24; if (!prov(0.5)) return 0; if (prov(b)) return b;
  while (b - a > 0.5) { var m = (a + b) / 2; if (prov(m)) a = m; else b = m; } return Math.floor(a * 2 + 1e-9) / 2;      // nedåt: talet på skärmen ska den alltid tåla
};

// ── Byggtid (minuter för två man) och materialåtgång ──
T3.byggtid = function (D, mark) {
  var t = 0; mark = mark || T3.MARK.grasslatt;
  D.stanger.forEach(function (s) { if (s.fortsatt !== undefined) return; t += T3.MAT[s.mat].tid; if (s.djup > 0) t += mark.grop * Math.pow(s.djup / 0.3, 1.5); if (s.platta) t += 1; });
  (D.fogar || []).forEach(function (f) { t += T3.FOG[f.typ].tid; });
  (D.rep || []).forEach(function (r) { t += T3.REP.tid; if (r.ankare) t += { pinne: 2 + 4 * max(0, (r.ankare.djup || 0.3) - 0.3) * 5, nedgravd: 5, sten: 2, trad: 0.5 }[r.ankare.typ]; });
  (D.plagg || []).forEach(function (p) { if (p.typ && !p.typ.yta && typeof p.typ !== 'string') t += 2; });
  return Math.round(t);
};
T3.atgang = function (D) {
  var a = { rep: 0 };
  D.stanger.forEach(function (s) { if (s.fortsatt === undefined) a[s.mat] = (a[s.mat] || 0) + 1; });
  (D.fogar || []).forEach(function (f) { if (f.typ === 'surrad') a.rep += 2.5; if (f.typ === 'knut') a.rep += 0.5; });
  (D.rep || []).forEach(function (r) { var p = r.a.fix, b = r.b.fix; a.rep += (r.langd || (p && b ? Math.hypot(p[0] - b[0], p[1] - b[1], p[2] - b[2]) : 2)) + 0.5; if (r.ankare) a[r.ankare.typ] = (a[r.ankare.typ] || 0) + 1; });
  a.rep = Math.round(a.rep * 10) / 10; return a;
};

// ── Ritningen ──  det spelaren bygger, i hela delar. Måtten gäller båda stöden, så att ingen behöver ställa in samma sak två gånger.
// { v: 3, stod: [{t: 'klyka'|'bock'|'trefot', x}], h, bredd, grop, mitt, fotrep, platta, sten, sla: null|'klen'|'stor'|'tacuara', knut, strava,
//   stag: 0|1|2|3 (1 = framåt, 2 = bakåt, 3 = båda), stagUt, stagSid }
T3.ny = function () { return { v: 3, stod: [], h: 1.5, bredd: 0.8, grop: 0, mitt: 0, fotrep: 0, platta: 0, sten: 0, sla: null, knut: 0, strava: 0, stag: 0, stagUt: 1.3, stagSid: 0.3 }; };
T3.OVER = 0.15;                       // så långt sticker slån ut utanför stöden
T3.kopia = function (D) { return JSON.parse(JSON.stringify(D)); };
T3.spann = function (D) { return D.stod.length < 2 ? 0 : abs(D.stod[1].x - D.stod[0].x); };
T3.maxSpann = function (mat) { return T3.MAT[mat || 'tacuara'].max - 2 * T3.OVER; };
T3.MINHOJD = 1.3;                     // lägre än så stänker marken upp på tvätten, och en låg ställning klarar allt
T3.maxHojd = function (D) { var k = D.stod.some(function (s) { return s.t === 'klyka'; }) || D.mitt; return k ? min(1.7, T3.MAT.klyka.max - D.grop) : 1.7; };
T3.antalPlagg = function (D, plats) { if (!D.sla || D.stod.length < 2) return 0; return min(plats.tvatt.antal || 99, max(0, Math.floor((T3.spann(D) - 0.1) / T3.DELNING + 1e-6))); };
T3.klar = function (D) { return D.stod.length === 2 && !!D.sla; };
// Ritningen som den blir på en plats: på stengolv går det inte att gräva, och i leran fylls gropen med vatten
T3.gropar = function (plats) { return plats.mark !== 'sten' && plats.mark !== 'lera'; };
T3.forPlats = function (D, plats) { var E = T3.kopia(D); if (!T3.gropar(plats)) E.grop = 0; return E; };
T3.avRitning = function (D0, plats, tvatt, bloom) {
  var D = T3.forPlats(D0, plats), ut = { stanger: [], fogar: [], rep: [], plagg: [] }, S = D.stod.slice().sort(function (a, b) { return a.x - b.x; }).map(function (s) { return { t: s.t, x: s.x }; }), h = D.h, sten = plats.mark === 'sten', inf; tvatt = tvatt || plats.tvatt;
  function stang(p, q, mat, namn, o) { o = o || {}; ut.stanger.push({ p: p, q: q, mat: mat, namn: namn, djup: o.djup || 0, platta: !!o.platta, hangande: !!o.hangande, fortsatt: o.fortsatt }); return ut.stanger.length - 1; }
  function pos(P) { var s = ut.stanger[P.s]; return [0, 1, 2].map(function (k) { return s.p[k] + (s.q[k] - s.p[k]) * P.u; }); }
  function avst(a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]); }
  if (D.mitt && S.length === 2) S.push({ t: 'klyka', x: (S[0].x + S[1].x) / 2 });
  inf = S.map(function (d, i) {
    var I = { d: d, i: i, top: [d.x, h, 0], ben: [], u: [], gaffel: true }, o = { djup: D.grop, platta: D.platta }, w, k, f, n;
    if (d.t === 'klyka') { I.ben = [stang([d.x, 0, 0], I.top, 'klyka', 'k' + i, o)]; I.u = [1]; }
    if (d.t === 'bock') {
      w = D.bredd / 2; k = 1 + 0.12 / Math.hypot(w, h);
      [1, -1].forEach(function (s) { I.ben.push(stang([d.x, 0, w * s], [d.x, h * k, w * s - w * s * k], 'stor', 'b' + i + (s > 0 ? 'f' : 'b'), o)); I.u.push(1 / k); });
      ut.fogar.push({ a: { s: I.ben[0], u: I.u[0] }, b: { s: I.ben[1], u: I.u[1] }, typ: 'surrad', vrid: [[I.ben[0], I.ben[1]]], namn: 'topp' + i });
    }
    if (d.t === 'trefot') {
      w = D.bredd * 0.625; k = 1 + 0.12 / Math.hypot(w, h); var v0 = i === 0 ? 180 : 0;
      [0, 120, 240].forEach(function (g, j) { var v = (v0 + g) * PI / 180; f = [d.x + Math.cos(v) * w, 0, Math.sin(v) * w]; I.ben.push(stang(f, [f[0] + (d.x - f[0]) * k, h * k, f[2] - f[2] * k], 'stor', 't' + i + (j ? f[2] > 0 ? 'f' : 'b' : 'y'), o)); I.u.push(1 / k); });
      [[0, 1], [0, 2]].forEach(function (p) { ut.fogar.push({ a: { s: I.ben[p[0]], u: I.u[p[0]] }, b: { s: I.ben[p[1]], u: I.u[p[1]] }, typ: 'surrad', vrid: [[I.ben[p[0]], I.ben[p[1]]]], namn: 'topp' + i }); });
    }
    if (D.fotrep && d.t !== 'klyka') (d.t === 'bock' ? [[0, 1]] : [[0, 1], [1, 2], [2, 0]]).forEach(function (p) { var P = { s: I.ben[p[0]], u: 0.1 / h * I.u[0] }, Q = { s: I.ben[p[1]], u: 0.1 / h * I.u[0] }; ut.rep.push({ a: P, b: Q, spand: 15, namn: 'fotrep' + i, langd: avst(pos(P), pos(Q)) }); });
    n = { s: I.ben[0], u: I.u[0] }; I.topp = n; return I;
  });
  var sla = null;
  if (D.sla && inf.length >= 2) {
    var A = inf[0], B = inf[1], M = inf[2], ov = T3.OVER, L = B.d.x - A.d.x, tot = L + 2 * ov, x0 = A.d.x - ov, granser = M ? [0, ov + L / 2, tot] : [0, tot], bitar = [], k, n;
    for (k = 0; k < granser.length - 1; k++) bitar.push({ st: stang([x0 + granser[k], h, 0], [x0 + granser[k + 1], h, 0], D.sla, 'sla', { hangande: true, fortsatt: k ? bitar[k - 1].st : undefined }), fran: granser[k], till: granser[k + 1] });
    sla = { punkt: function (l) { var t = bitar.filter(function (b) { return l <= b.till + 1e-9; })[0] || bitar[bitar.length - 1]; return { s: t.st, u: (l - t.fran) / (t.till - t.fran) }; }, L: L, ov: ov };
    [[A, ov]].concat(M ? [[M, ov + L / 2]] : []).concat([[B, ov + L]]).forEach(function (p) {
      var P = sla.punkt(p[1]), knut = D.knut && p[0] !== M; ut.fogar.push({ a: p[0].topp, b: P, typ: knut ? 'surrad' : 'klyka', ben: p[0].ben, vrid: p[0].ben.map(function (b) { return [b, P.s]; }), namn: 'fog' + p[0].i });
    });
    n = T3.antalPlagg(D, { tvatt: tvatt });
    for (k = 0; k < n; k++) ut.plagg.push({ pa: sla.punkt(ov + L / 2 + (k - (n - 1) / 2) * min(T3.DELNING * 1.3, (L - 0.1) / n)), typ: tvatt.typ || 'uniform' });
    if (D.strava) { var P1 = { s: A.ben[0], u: A.u[0] * (1 - 0.6 / h) }, Q1 = sla.punkt(ov + 0.6), r = stang(pos(P1), pos(Q1), 'klen', 'strava0', { hangande: true }); ut.fogar.push({ a: P1, b: { s: r, u: 0 }, typ: 'surrad', vrid: [], namn: 'strava0' }); ut.fogar.push({ a: Q1, b: { s: r, u: 1 }, typ: 'surrad', vrid: [], namn: 'strava0' }); }
    if (bloom) ut.fogar.push({ a: sla.punkt(ov + L / 2), b: { fix: [x0 + ov + L / 2, h, 0] }, typ: 'bloom', vrid: [], namn: 'bloom' });
  }
  if (D.stag) inf.slice(0, 2).forEach(function (I) {
    [1, -1].forEach(function (s) {
      if (!(D.stag & (s > 0 ? 1 : 2))) return; var mal = [I.d.x + (I.i ? 1 : -1) * D.stagSid, 0, s * D.stagUt];
      ut.rep.push({ a: I.topp, b: { fix: mal }, spand: D.stag === 3 ? 30 : 2, ankare: sten ? { typ: 'sten', massa: 25 } : { typ: 'pinne', djup: 0.3 }, namn: 'stag' + I.i + (s > 0 ? 'f' : 'b'), langd: avst(I.top, mal) });      // ett ensamt stag spänns inte, då drar det omkull stolpen
    });
  });
  if (D.sten) inf.slice(0, 2).forEach(function (I) { ut.plagg.push({ pa: I.topp, typ: { massa: 15, yta: 0, langd: 0.1, hang: min(0.9, h - 0.3) }, t0: 0 }); });
  return ut;
};

// ── Filmen ──  räknar hela förloppet i förväg och sparar det som bilden behöver, så att det går att visa i vanlig fart, sakta och baklänges
T3.BILDER = 40;      // bilder i sekunden
T3.bild = function (V) {
  var X = V.X;
  function n3(i) { i *= 3; return [X[i], X[i + 1], X[i + 2]]; }
  return { t: V.tid, vind: V.vind, st: V.st.map(function (s) { return { a: n3(s.a), b: n3(s.b), boj: s.boj.slice(), ub: s.ub, mat: s.mat, namn: s.namn, bit: !!s.bit, brusten: !!s.brusten, last: s.M ? s.matt / s.M.mr : 0 }; }),
    rep: V.rep.map(function (r) { return { p: r.punkter.map(function (P) { return T3.pos(V, P); }), hel: r.hel, slak: r.hel && r.T < 1.5, namn: r.namn, spand: r.tal ? r.T / r.tal : 0 }; }),
    pl: V.plagg.map(function (p) { return { a: T3.pos(V, p.pa), k: n3(p.n), lx: p.lx, lz: p.lz, l: p.langd, sten: p.sten, nere: p.nere }; }),
    fog: V.fog.map(function (f) { return { p: T3.pos(V, f.a), typ: f.typ, hel: f.hel, namn: f.namn }; }) };
};
T3.film = function (D, plats, o) {
  o = o || {}; var V = T3.bygg(T3.avRitning(D, plats, null, o.bloom), plats), F = { bilder: [], handelser: [] }, nasta = 0;
  // en hand som tar i ställningen: fram mot betraktaren, eller längs stången, och sedan släpper
  var hand = null; if (o.knuff) { hand = []; V.fog.forEach(function (f) { if (f.ben.length) hand.push(f.a); }); V.yttre = hand.map(function (P) { return { P: P, x: 0, y: 0, z: 0 }; }); }
  while (!V.klar) { if (hand) { var hk = V.tid < 0.3 ? 0 : V.tid < 1 ? (V.tid - 0.3) / 0.7 : V.tid < 1.3 ? 1 : 0; V.yttre.forEach(function (y) { y.x = o.knuff[0] * hk / hand.length; y.z = o.knuff[1] * hk / hand.length; }); } if (V.tid >= nasta) { F.bilder.push(T3.bild(V)); nasta += 1 / T3.BILDER; } T3.steg(V); }
  F.bilder.push(T3.bild(V)); F.handelser = V.handelser.map(function (e) { return { typ: e.typ, t: e.t, x: e.x, y: e.y, z: e.z, plagg: e.plagg ? e.plagg.i : undefined }; });
  F.res = T3.bedom(V); F.ras = V.ras; F.svaj = V.svaj; F.slut = F.res.holl && !plats.slut ? min(6, V.tid) : V.tid; var b = V.fog.filter(function (f) { return f.typ === 'bloom'; })[0]; if (b) F.tar = [b.tarX || 0, b.tarZ || 0];
  return F;
};
// Betyget som lägret räknar med (0–1): hur hård vind den tål, och hur mycket som får plats
T3.kvalitet = function (tal, plagg) { return 0.25 + 0.75 * (0.65 * min(1, tal / 16) + 0.35 * min(1, plagg / 7)); };

if (typeof module !== 'undefined' && module.exports) module.exports = FT;
})(typeof window !== 'undefined' ? window : globalThis);
