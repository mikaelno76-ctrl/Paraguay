/* Fälttåget – räden på Cerrito, logiken (ft_cerrito_logik.js). Ren logik utan DOM, provkörs i test/cerrito_test.js.

   Ön är 1000 steg lång (u, från vassen i väster till kajen i öster) och 560 bred (v, från norr till söder).
   Tre skeden:
     smyg   Takeda tar sig från vassen till magasinet. Fyra vakter står på post och ropar till varandra var tjugofjärde sekund
            ("Sentinela, alerta!"). Tre går ronder och ropar aldrig. Försvinner en som ropar blir det tyst i kedjan, och då går
            larmet. Rojas talar portugisiska och kan ta EN vakts plats. Den rätta är han vid magasinet.
     bar    Kanotfolket bär lådor längs en av tre vägar. Allt spelaren gör är att säga ner och upp, välja gevär eller patroner
            och bestämma när det är nog. Avlösningen kommer efter en stund, och då är allt över.
     flykt  Tre kanoter upp genom sidoarmen. Varje låda gör dem tyngre.
   Ön tas aldrig, och ingen går in i sjukstugan. */
(function (root) {
'use strict';
var FT = root.FT = root.FT || {}, L = FT.Cerrito = {};
L.U = 1000; L.V = 560;
L.P = { rop: 24, tyst: 22, avlos: 150, varna: 24, plats: 24, ladorMest: 24, gevarPerLada: 10, skottPerLada: 1000, fart: 92, tom: 64, last: 47, syn: 150, halv: 0.6, slang: 2600 };
// hus: ingen går igenom dem, och ingen ser igenom dem
L.HUS = [
  { id: 'sjuk', u0: 300, u1: 420, v0: 46, v1: 168 }, { id: 'kyrka', u0: 520, u1: 592, v0: 92, v1: 158 }, { id: 'virke', u0: 296, u1: 384, v0: 412, v1: 486 },
  { id: 'verkstad', u0: 476, u1: 616, v0: 408, v1: 510 }, { id: 'talt', u0: 668, u1: 716, v0: 70, v1: 176 }, { id: 'magasin', u0: 782, u1: 892, v0: 216, v1: 344 }];
// mörker: dungar och hög vass där man inte syns om man inte blir trampad på
L.MORK = [[215, 262, 36], [236, 92, 34], [196, 420, 40], [438, 236, 32], [470, 318, 32], [440, 380, 26], [598, 246, 34], [640, 330, 30], [672, 420, 40], [610, 40, 40], [752, 168, 32], [738, 380, 34], [846, 396, 30], [846, 170, 28]];
L.VASS = 92;
L.PORT = [768, 280]; L.BATAR = [44, 280];
var PI = Math.PI;
// post: står och ser sig om. slinga: går runt. kedja: platsen i ropen.
L.VAKTER = [
  { id: 'kaj', namn: 'El centinela del muelle', post: [944, 280], blick: PI, svep: 0.9, kedja: 0 },
  { id: 'magasin', namn: 'El centinela del almacén', post: [752, 282], blick: PI, svep: 1.05, kedja: 1 },
  { id: 'talt', namn: 'El guardia de las carpas', post: [650, 196], blick: 3.05, svep: 0.62, kedja: 2 },
  { id: 'sjuk', namn: 'El centinela de la enfermería', post: [292, 196], blick: 3.7, svep: 0.72, kedja: 3 },
  { id: 'nord', namn: 'La ronda del norte', slinga: [[262, 196], [462, 196], [462, 24], [262, 24]], start: 0.3 },
  { id: 'mitt', namn: 'La ronda del descampado', slinga: [[330, 292], [700, 292], [700, 372], [330, 372]], start: 0.62 },
  { id: 'syd', namn: 'La ronda del astillero', slinga: [[254, 392], [650, 392], [650, 536], [254, 536]], start: 0.1 },
  { id: 'sergeant', namn: 'El sargento', sen: true, slinga: [[930, 372], [704, 384], [430, 392], [430, 514], [430, 392], [462, 204], [628, 200], [628, 64], [628, 200], [840, 196], [930, 190]], start: 0.94 }];      // kommer först när bärandet har börjat, och går förbi alla vägarna
L.VAGAR = [
  { id: 'nord', namn: 'Por el norte, detrás de la enfermería', p: [[44, 280], [120, 120], [200, 14], [500, 12], [640, 26], [730, 52], [744, 190], [768, 280]] },
  { id: 'mitt', namn: 'Derecho por el descampado', p: [[44, 280], [215, 262], [470, 320], [640, 326], [768, 280]] },
  { id: 'syd', namn: 'Por el sur, detrás del astillero', p: [[44, 280], [120, 440], [220, 548], [660, 548], [738, 400], [768, 280]] }];
L.VAGAR.forEach(function (w) { w.l = [0]; for (var i = 1; i < w.p.length; i++) w.l.push(w.l[i - 1] + Math.hypot(w.p[i][0] - w.p[i - 1][0], w.p[i][1] - w.p[i - 1][1])); w.langd = w.l[w.l.length - 1]; });
L.pa = function (w, s) { s = Math.max(0, Math.min(w.langd, s)); for (var i = 1; i < w.l.length; i++) if (s <= w.l[i]) { var k = (s - w.l[i - 1]) / (w.l[i] - w.l[i - 1]); return [w.p[i - 1][0] + (w.p[i][0] - w.p[i - 1][0]) * k, w.p[i - 1][1] + (w.p[i][1] - w.p[i - 1][1]) * k]; } return w.p[w.p.length - 1].slice(); };

// ── Geometri ──
function iHus(u, v, m) { for (var i = 0; i < L.HUS.length; i++) { var h = L.HUS[i]; if (u > h.u0 - m && u < h.u1 + m && v > h.v0 - m && v < h.v1 + m) return h; } return null; }
function snitt(a, b, h) {      // går sträckan a–b genom huset? ger andelen av sträckan dit, eller 2
  var t0 = 0, t1 = 1, d = [b[0] - a[0], b[1] - a[1]], lo = [h.u0, h.v0], hi = [h.u1, h.v1];
  for (var k = 0; k < 2; k++) { if (Math.abs(d[k]) < 1e-9) { if (a[k] < lo[k] || a[k] > hi[k]) return 2; continue; } var x = (lo[k] - a[k]) / d[k], y = (hi[k] - a[k]) / d[k]; if (x > y) { var z = x; x = y; y = z; } t0 = Math.max(t0, x); t1 = Math.min(t1, y); if (t0 > t1) return 2; }
  return t0;
}
L.fri = function (a, b) { var m = 1; for (var i = 0; i < L.HUS.length; i++) { var t = snitt(a, b, L.HUS[i]); if (t < m) m = t; } return m; };      // hur stor del av sträckan som är fri sikt
L.morkt = function (u, v) { if (u < L.VASS) return true; for (var i = 0; i < L.MORK.length; i++) { var m = L.MORK[i]; if ((u - m[0]) * (u - m[0]) + (v - m[1]) * (v - m[1]) < m[2] * m[2]) return true; } return false; };
function vinkel(a, b) { var d = (a - b) % (2 * PI); if (d > PI) d -= 2 * PI; if (d < -PI) d += 2 * PI; return d; }
// Ser vakten någon på (u, v)? lag: ligger ner. Ger 0–1, hur väl.
L.ser = function (S, g, u, v, lag) {
  var du = u - g.u, dv = v - g.v, d = Math.hypot(du, dv), r = lag ? 13 : L.morkt(u, v) ? 30 : L.P.syn / S.marg;
  if (d > r) return 0; var a = Math.abs(vinkel(Math.atan2(dv, du), g.a));
  if (a > L.P.halv && !(d < 26 && a < 1.5)) return 0;
  if (L.fri([g.u, g.v], [u, v]) < 1) return 0;
  return Math.max(0.25, 1 - d / (r * 1.15));
};
// Vägen dit man pekar: ett grovt rutnät runt husen
var RU = 20, NU = L.U / RU, NV = L.V / RU, MUR = null;
L.vag = function (a, b) {
  if (!MUR) { MUR = new Uint8Array(NU * NV); for (var j = 0; j < NV; j++) for (var i = 0; i < NU; i++) MUR[j * NU + i] = iHus((i + 0.5) * RU, (j + 0.5) * RU, 9) ? 1 : 0; }
  function ruta(p) { var i = Math.max(0, Math.min(NU - 1, p[0] / RU | 0)), j = Math.max(0, Math.min(NV - 1, p[1] / RU | 0)); if (!MUR[j * NU + i]) return j * NU + i; var bast = -1, bd = 1e9; for (var k = 0; k < NU * NV; k++) if (!MUR[k]) { var d = Math.hypot(k % NU - i, (k / NU | 0) - j); if (d < bd) { bd = d; bast = k; } } return bast; }
  function klart(p, q) { var n = Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / 8); for (var k = 0; k <= n; k++) if (iHus(p[0] + (q[0] - p[0]) * k / n, p[1] + (q[1] - p[1]) * k / n, 7)) return false; return true; }
  var s = ruta(a), m = ruta(b), mal = iHus(b[0], b[1], 7) ? [(m % NU + 0.5) * RU, ((m / NU | 0) + 0.5) * RU] : b; if (klart(a, mal)) return [mal];
  var fran = new Int32Array(NU * NV).fill(-1), kost = new Float32Array(NU * NV).fill(1e9), ko = [s]; kost[s] = 0;
  while (ko.length) { var bi = 0; for (var x = 1; x < ko.length; x++) if (kost[ko[x]] < kost[ko[bi]]) bi = x; var c = ko.splice(bi, 1)[0]; if (c === m) break; var ci = c % NU, cj = c / NU | 0;
    for (var dj = -1; dj <= 1; dj++) for (var di = -1; di <= 1; di++) { if (!di && !dj) continue; var ni = ci + di, nj = cj + dj; if (ni < 0 || nj < 0 || ni >= NU || nj >= NV) continue; var n = nj * NU + ni; if (MUR[n] || MUR[cj * NU + ni] || MUR[nj * NU + ci]) continue; var nk = kost[c] + (di && dj ? 1.414 : 1); if (nk < kost[n] - 1e-6) { if (kost[n] > 1e8) ko.push(n); kost[n] = nk; fran[n] = c; } } }
  if (fran[m] < 0 && m !== s) return [mal];
  var ut = [mal], k2 = fran[m]; while (k2 >= 0 && k2 !== s) { ut.unshift([(k2 % NU + 0.5) * RU, ((k2 / NU | 0) + 0.5) * RU]); k2 = fran[k2]; }
  var ren = [], nu = a; while (ut.length) { var t = ut.length - 1; while (t > 0 && !klart(nu, ut[t])) t--; nu = ut[t]; ren.push(nu); ut.splice(0, t + 1); } return ren;
};

// ── Nytt försök ──
L.nytt = function (o) {
  o = o || {};
  var S = { fas: 'smyg', t: 0, rnd: o.rnd || Math.random, marg: o.marg || 1, hand: [], larm: false, larmOm: null, varfor: '', ropT: 5, rop: null, varv: 0, rojas: null,
    takeda: { u: 60, v: 280, a: 0, vag: [], jagar: null, gor: 0, offer: null, drar: null }, vakter: [], lador: { g: 0, p: 0 }, vill: 'g', ner: false, nerT: 0, bar: null, las: 0, avlos: null, flykt: null, tagna: 0, skadad: null, slut: null };
  S.vakter = L.VAKTER.map(function (d, i) {
    var g = { i: i, d: d, u: 0, v: 0, a: d.blick || 0, nere: false, gomd: false, m: 0, mot: null, motT: 0, s: 0, paus: 0, fas: i * 1.7, steg: 0, borta: !!d.sen };
    if (d.slinga) { g.l = [0]; for (var k = 0; k < d.slinga.length; k++) { var a = d.slinga[k], b = d.slinga[(k + 1) % d.slinga.length]; g.l.push(g.l[k] + Math.hypot(b[0] - a[0], b[1] - a[1])); } g.s = d.start * g.l[g.l.length - 1]; vaktSteg(g, 0, S); } else { g.u = d.post[0]; g.v = d.post[1]; }
    return g;
  });
  return S;
};
function hand(S, typ, x) { var h = x || {}; h.typ = typ; S.hand.push(h); return h; }
// Kedjan: kajen ropar först, sedan svarar de andra i tur och ordning
L.KEDJA = L.VAKTER.map(function (d, i) { return [d.kedja, i]; }).filter(function (x) { return x[0] != null; }).sort(function (a, b) { return a[0] - b[0]; }).map(function (x) { return x[1]; });
function svarar(S, i) { return !S.vakter[i].nere || S.rojas === i; }

function vaktSteg(g, dt, S) {
  var d = g.d;
  if (g.mot) { g.motT -= dt; g.a += Math.max(-3.4 * dt, Math.min(3.4 * dt, vinkel(Math.atan2(g.mot[1] - g.v, g.mot[0] - g.u), g.a))); if (g.motT <= 0) g.mot = null; return; }
  if (!d.slinga) { g.fas += dt * 0.55; var vill = d.blick + d.svep * (0.78 * Math.sin(g.fas) + 0.22 * Math.sin(2.3 * g.fas + 1)); g.a += Math.max(-1.4 * dt, Math.min(1.4 * dt, vinkel(vill, g.a))); return; }
  var tot = g.l[g.l.length - 1], k, n = d.slinga.length;
  if (g.paus > 0) { g.paus -= dt; var aa = g.rikt + 0.7 * Math.sin(g.paus * 2.6); g.a += Math.max(-2.4 * dt, Math.min(2.4 * dt, vinkel(aa, g.a))); return; }
  var s0 = g.s; g.s += 33 * dt; g.steg += dt * 1.6;
  for (k = 1; k <= n; k++) if (s0 < g.l[k] && g.s >= g.l[k]) { g.paus = 1.6; g.s = g.l[k] % tot; break; }
  if (g.s >= tot) g.s -= tot;
  for (k = 1; k <= n; k++) if (g.s < g.l[k]) break; if (k > n) k = 1;
  var a = d.slinga[k - 1], b = d.slinga[k % n], f = (g.s - g.l[k - 1]) / (g.l[k] - g.l[k - 1]);
  g.u = a[0] + (b[0] - a[0]) * f; g.v = a[1] + (b[1] - a[1]) * f; g.rikt = Math.atan2(b[1] - a[1], b[0] - a[0]);
  if (dt) g.a += Math.max(-2.6 * dt, Math.min(2.6 * dt, vinkel(g.rikt + 0.16 * Math.sin(g.steg * 0.9), g.a))); else g.a = g.rikt;
}
L.larma = function (S, varfor, i) { if (S.larm) return; S.larm = true; S.larmOm = null; S.varfor = varfor; hand(S, 'larm', { varfor: varfor, vakt: i }); };

// ── Takeda ──
L.ga = function (S, u, v) { var T = S.takeda; if (T.gor > 0) return; T.inne = false; T.jagar = null; T.vag = L.vag([T.u, T.v], [Math.max(6, Math.min(L.U - 6, u)), Math.max(6, Math.min(L.V - 6, v))]); };
L.ta = function (S, i) { var g = S.vakter[i], T = S.takeda; if (!g || g.nere || g.borta || T.gor > 0) return false; T.inne = false; T.jagar = i; T.jagT = 0; return true; };
function takedaSteg(S, dt, styr) {
  var T = S.takeda, P = L.P, g;
  if (T.gor > 0) {
    T.gor -= dt;
    if (T.drar) { var k = Math.max(0, T.gor / T.drar.T); g = S.vakter[T.offer]; T.u = T.drar.u1 + (T.drar.u0 - T.drar.u1) * k; T.v = T.drar.v1 + (T.drar.v0 - T.drar.v1) * k; g.u = T.u; g.v = T.v; if (T.gor <= 0) { g.gomd = true; T.drar = null; hand(S, 'gomd', { vakt: g.i }); } }
    else if (T.gor <= 0 && T.offer != null) {
      g = S.vakter[T.offer]; var m = narmasteMork(g.u, g.v);      // finns det mörker nära drar han undan vakten dit, annars blir vakten liggande
      if (L.morkt(g.u, g.v) || g.rojas) g.gomd = true;
      else if (m && m.d < 74) { T.drar = { u0: g.u, v0: g.v, u1: m.u, v1: m.v, T: Math.max(0.5, m.d / 40) }; T.gor = T.drar.T; }
      else hand(S, 'oppet', { vakt: g.i });
    }
    return;
  }
  if (styr && (styr[0] || styr[1])) { T.inne = false; T.jagar = null; T.vag = []; var l = Math.hypot(styr[0], styr[1]), nu = T.u + styr[0] / l * P.fart * dt, nv = T.v + styr[1] / l * P.fart * dt; T.a = Math.atan2(styr[1], styr[0]); if (!iHus(nu, T.v, 7)) T.u = Math.max(6, Math.min(L.U - 6, nu)); if (!iHus(T.u, nv, 7)) T.v = Math.max(6, Math.min(L.V - 6, nv)); T.gar = true; }
  else {
    if (T.jagar != null) { g = S.vakter[T.jagar]; if (g.nere) T.jagar = null; else { T.jagT -= dt; if (T.jagT <= 0) { T.jagT = 0.25; var bu = g.u - Math.cos(g.a) * 15, bv = g.v - Math.sin(g.a) * 15, fram = Math.abs(vinkel(Math.atan2(T.v - g.v, T.u - g.u), g.a)) < 1.2 && Math.hypot(T.u - g.u, T.v - g.v) < 80; if (fram) { var sid = vinkel(Math.atan2(T.v - g.v, T.u - g.u), g.a) > 0 ? 1 : -1; bu = g.u + Math.cos(g.a + sid * 1.9) * 34; bv = g.v + Math.sin(g.a + sid * 1.9) * 34; } T.vag = L.vag([T.u, T.v], [bu, bv]); } } }
    T.gar = false; var kvar = P.fart * dt;
    while (kvar > 0 && T.vag.length) { var p = T.vag[0], d = Math.hypot(p[0] - T.u, p[1] - T.v); T.gar = true; if (d > 0.5) T.a = Math.atan2(p[1] - T.v, p[0] - T.u); if (d <= kvar) { T.u = p[0]; T.v = p[1]; T.vag.shift(); kvar -= d; } else { T.u += (p[0] - T.u) / d * kvar; T.v += (p[1] - T.v) / d * kvar; kvar = 0; } }
  }
  for (var i = 0; i < S.vakter.length; i++) { g = S.vakter[i]; if (g.nere || g.borta || Math.hypot(g.u - T.u, g.v - T.v) > P.plats || L.fri([T.u, T.v], [g.u, g.v]) < 1) continue; if (T.jagar === i) { fall(S, i); break; } }
}
function narmasteMork(u, v) { var b = null; L.MORK.forEach(function (m) { var d = Math.hypot(u - m[0], v - m[1]), in_ = Math.max(0, d - m[2] * 0.5); if (L.fri([u, v], [m[0], m[1]]) < 1) return; var k = d > 0 ? in_ / d : 0; if (!b || in_ < b.d) b = { d: in_, u: u + (m[0] - u) * k, v: v + (m[1] - v) * k }; }); return b; }
function fall(S, i) {
  var g = S.vakter[i], T = S.takeda; g.nere = true; g.m = 0; g.mot = null; g.nereT = S.t; T.gor = 1.1; T.offer = i; T.vag = []; T.jagar = null; T.a = Math.atan2(g.v - T.v, g.u - T.u); S.tagna++;
  hand(S, 'tagen', { vakt: i });
  if (g.d.kedja != null && S.rojas == null) { S.rojas = i; S.rojasT = S.t; S.rojasU = g.u; S.rojasV = g.v; g.rojas = true; hand(S, 'rojas', { vakt: i }); }      // Rojas kommer i Takedas spår, drar undan vakten och ställer sig där
  else if (g.d.kedja != null) hand(S, 'ingen', { vakt: i });
  else if (g.d.sen) { S.larmOm = Math.min(S.larmOm == null ? 99 : S.larmOm, 28); S.larmVad = 'sergeant'; hand(S, 'sergeant', { vakt: i }); }
}

// ── Det som är lika i smyg och bar: ronder, rop, blickar ──
function vakterna(S, dt, synliga) {
  var i, g;
  for (i = 0; i < S.vakter.length; i++) {
    g = S.vakter[i]; if (g.nere || g.borta) continue; vaktSteg(g, dt, S);
    if (g.d.sen && S.rojas === 1 && !g.halsat && Math.hypot(g.u - S.rojasU, g.v - S.rojasV) < 110 && L.fri([g.u, g.v], [S.rojasU, S.rojasV]) === 1) { g.halsat = true; hand(S, 'halsar', { vakt: i }); }
    var bast = 0, var_ = null; synliga.forEach(function (p) { var x = L.ser(S, g, p.u, p.v, p.lag) * (p.k || 1); if (x > bast) { bast = x; var_ = p; } });
    if (bast > 0) { var m0 = g.m; g.m = Math.min(1, g.m + dt * (0.35 + 1.5 * bast)); if (m0 < 0.4 && g.m >= 0.4) { g.mot = [var_.u, var_.v]; g.motT = 2.2; hand(S, 'undrar', { vakt: i }); } else if (g.mot) { g.mot = [var_.u, var_.v]; g.motT = Math.max(g.motT, 0.8); } if (g.m >= 1) { if (var_.skadad) S.skadad = var_.skadad; L.larma(S, var_.vem || 'sedd', i); } }
    else g.m = Math.max(0, g.m - dt * 0.28);
    for (var k = 0; k < S.vakter.length; k++) { var b = S.vakter[k]; if (!b.nere || b.gomd || S.t - b.nereT < 1.2) continue; if (Math.hypot(b.u - g.u, b.v - g.v) < 125 && L.ser(S, g, b.u, b.v, false) > 0) { L.larma(S, 'hittad', k); return; } }
  }
  // ropen
  if (S.rop) { S.rop.t -= dt; if (S.rop.t <= 0) { var id = L.KEDJA[S.rop.i]; if (svarar(S, id)) { hand(S, 'rop', { vakt: id, nr: S.rop.i, rojas: S.rojas === id }); S.rop.i++; S.rop.t = 1.5; if (S.rop.i >= L.KEDJA.length) { S.rop = null; S.ropT = L.P.rop; S.varv++; } } else { hand(S, 'tystnad', { vakt: id }); S.rop = null; S.ropT = 9999; S.larmOm = S.larmOm == null ? L.P.tyst : Math.min(S.larmOm, L.P.tyst); S.larmVad = 'tystnad'; } } }
  else { S.ropT -= dt; if (S.ropT <= 0) S.rop = { i: 0, t: 0 }; }
  if (S.larmOm != null) { S.larmOm -= dt; if (S.larmOm <= 0) L.larma(S, S.larmVad || 'tystnad', null); }
}

// ── Bära ──
L.oppna = function (S, vagId) {
  var w = L.VAGAR.filter(function (x) { return x.id === vagId; })[0]; S.fas = 'bar'; S.vag = w; S.las = 4.2; S.barT = 0; S.avlos = L.P.avlos; S.bar = []; S.ner = false; S.hemat = false; S.takeda.vag = []; S.takeda.jagar = null; S.takeda.inne = true; S.vakter.forEach(function (g) { g.borta = false; });
  for (var i = 0; i < 7; i++) S.bar.push({ i: i, s: 0, mot: 1, last: null, vanta: 0.6 + i * 2.1, bloom: i === 0, ligger: 0, steg: 0, klar: false });
};
L.antal = function (S) { return S.lador.g + S.lador.p; };
L.ner = function (S, pa) { if (S.fas !== 'bar' || S.larm) return; if (S.ner !== !!pa) { S.ner = !!pa; hand(S, pa ? 'ner' : 'upp'); } };
L.geAv = function (S) { if (S.fas !== 'bar' || S.hemat) return; S.hemat = true; hand(S, 'hemat'); };
function barSteg(S, dt) {
  var w = S.vag, P = L.P; if (!S.larm) { S.barT += dt; var a0 = S.avlos; S.avlos -= dt; if (a0 > P.varna && S.avlos <= P.varna) hand(S, 'varna'); if (S.avlos <= 0) { L.larma(S, 'avlosning', null); } }
  if (S.larm) { S.ner = false; S.hemat = true; }
  if (S.las > 0) { if (S.bar[0].s >= w.langd - 1 && !S.ner) { S.las -= dt; if (S.las <= 0) hand(S, 'oppen'); } }
  var iladorna = L.antal(S) + S.bar.reduce(function (n, b) { return n + (b.last ? b.last.length : 0); }, 0), alla = true;
  S.bar.forEach(function (b) {
    b.ligger = Math.max(0, Math.min(1, b.ligger + (S.ner ? dt * 4 : -dt * 3)));
    if (S.hemat && !b.last && b.mot > 0 && b.s > 0) b.mot = -1;
    if (S.hemat && b.s <= 0 && !b.last) { b.klar = true; return; }
    b.klar = false; alla = false; if (b.ligger > 0.25) return;
    if (b.vanta > 0) { b.vanta -= dt; return; }
    var f = (b.last ? P.last * (b.bloom ? 1.06 : 1) : P.tom) * (S.larm ? 1.75 : 1); b.steg += dt * f / 26; b.s += b.mot * f * dt;
    if (b.mot > 0 && b.s >= w.langd) {
      b.s = w.langd; if (S.las > 0) return;
      var n = Math.min(b.bloom ? 2 : 1, P.ladorMest - iladorna); if (n <= 0) { b.mot = -1; if (!S.full) { S.full = true; hand(S, 'fullt'); } return; }
      b.last = []; for (var k = 0; k < n; k++) b.last.push(S.vill); iladorna += n; b.mot = -1; b.vanta = 1.3; hand(S, 'lyft', { vad: S.vill, n: n });
    } else if (b.mot < 0 && b.s <= 0) { b.s = 0; if (b.last) { b.last.forEach(function (x) { S.lador[x]++; }); hand(S, 'lastad', { n: b.last.length }); b.last = null; } b.mot = 1; b.vanta = 1; }
  });
  if (S.larm && !S.tappat) { S.tappat = true; S.bar.forEach(function (b) { if (b.last && b.s > w.langd * 0.3 && S.rnd() < 0.55) { b.last = null; hand(S, 'tappad', { i: b.i }); } }); }
  if (alla && S.hemat) tillFlykt(S);
}
function synligaNu(S) {
  var T = S.takeda, l = T.inne ? [] : [{ u: T.u, v: T.v, lag: false, vem: 'takeda', skadad: 'takeda', k: T.gar ? 1 : 0.8 }];      // inne i magasinet syns han inte
  if (S.fas === 'bar') S.bar.forEach(function (b) { if (b.s <= 0 || b.s < 60) return; var p = L.pa(S.vag, b.s); l.push({ u: p[0], v: p[1], lag: b.ligger > 0.5, vem: 'barare', skadad: b.bloom ? 'bloom' : null, k: 0.5 }); });
  return l;
}

// ── Flykten: tre kanoter upp genom sidoarmen mellan ön och Chaco ──
// s: hur långt de har kommit. x: −100 till 100 tvärs över. Ytterst står vassen: där syns man sämre men går långsammare.
L.STOCKAR = [[330, -28], [610, 44], [900, -58], [1020, 20], [1660, 52], [1880, -30], [2230, 26], [2420, -46]];
L.LYKTOR = [{ s: 760, x: 62, typ: 'bat', w: 0.5, amp: 0.95, a0: PI, f: 0.2 }, { s: 1370, x: -8, typ: 'skepp', w: 0.42, amp: 1.15, a0: PI, f: 1.4 }, { s: 2040, x: -62, typ: 'bat', w: 0.55, amp: 0.95, a0: PI, f: 2.6 }];
L.OPPET = [1160, 1600]; L.GRUND = 2150;      // det öppna vattnet där vassen tar slut, och grundet där en slup inte kommer över
L.iVass = function (s, x) { return Math.abs(x) > 70 && !(s > L.OPPET[0] && s < L.OPPET[1]); };
L.lyktRikt = function (l, t) { return l.a0 + l.amp * (0.8 * Math.sin(t * l.w + l.f) + 0.2 * Math.sin(t * l.w * 2.3 + 1)); };      // vinkel i (s, x): PI pekar nedströms, mot dem som kommer
L.iLjus = function (F, l, s, x) { if (l.slackt) return false; var ds = s - l.s, dx = (x - l.x) * 1.5, d = Math.hypot(ds, dx); return d < 250 && Math.abs(vinkel(Math.atan2(dx, ds), L.lyktRikt(l, F.t))) < 0.24; };
function tillFlykt(S) {
  S.fas = 'flykt'; var F = S.flykt = { t: 0, s: 0, x: 0, vx: 0, misst: 0, slup: null, skottT: 2.4, kula: 1, lyktor: L.LYKTOR.map(function (l) { var o = {}; for (var k in l) o[k] = l[k]; return o; }), stotta: {}, tog: 0, belyst: false };
  if (S.larm) F.slup = { s: -290 }; hand(S, 'flykt'); if (!L.antal(S)) { S.slut = 'tomt'; hand(S, 'slut'); }
}
L.fart = function (S) { var F = S.flykt; return (75 - 1.05 * L.antal(S)) * (L.iVass(F.s, F.x) ? 0.66 : 1); };
L.kasta = function (S) { var F = S.flykt; if (!F || S.slut || L.antal(S) < 1) return false; tappa(S, 1, 'kastad'); if (F.slup) F.slup.s -= 46; return true; };
function tappa(S, n, typ) { for (var i = 0; i < n && L.antal(S) > 0; i++) S.lador[S.lador.p >= S.lador.g ? 'p' : 'g']--; hand(S, typ, { n: n }); }
L.narmastLykta = function (S) { var F = S.flykt, b = null; F.lyktor.forEach(function (l) { if (l.slackt || l.s < F.s - 40 || l.s - F.s > 460) return; if (!b || l.s < b.s) b = l; }); return b; };
L.skjut = function (S) { var F = S.flykt, l = F && L.narmastLykta(S); if (!l || F.kula < 1 || S.slut) return false; F.kula--; l.slackt = true; hand(S, 'slackt', { s: l.s, x: l.x }); if (!S.larm) F.misst = Math.min(0.99, F.misst + 0.3); return true; };
function flyktSteg(S, dt, styr) {
  var F = S.flykt; F.t += dt; if (S.slut) return;
  F.vx += ((styr || 0) * 78 - F.vx) * Math.min(1, 3.2 * dt); F.x = Math.max(-92, Math.min(92, F.x + F.vx * dt)); F.s += L.fart(S) * dt;
  L.STOCKAR.forEach(function (q, i) { if (F.stotta[i] || Math.abs(q[0] - F.s) > 14 || Math.abs(q[1] - F.x) > 20) return; F.stotta[i] = 1; tappa(S, Math.min(2, L.antal(S)), 'stock'); F.misst = Math.min(1, F.misst + 0.3); F.s -= 8; });
  var vass = L.iVass(F.s, F.x); F.belyst = F.lyktor.some(function (l) { return L.iLjus(F, l, F.s, F.x) || L.iLjus(F, l, F.s - 46, F.x); });
  F.misst = Math.max(0, Math.min(1, F.misst + (F.belyst ? (vass ? 0.16 : 0.95) / S.marg : -0.09) * dt));
  if (F.misst >= 1 && !S.larm) { S.larm = true; S.varfor = 'floden'; hand(S, 'larm', { varfor: 'floden' }); }
  if (S.larm && !F.slup) F.slup = { s: F.s - 300 };
  if (F.slup) {
    var sl = F.slup, grund = F.s > L.GRUND; if (sl.s < L.GRUND - 20) sl.s = Math.min(L.GRUND - 20, sl.s + 67 * dt); else if (!sl.fast) { sl.fast = true; hand(S, 'grund'); }
    var av = F.s - sl.s; F.skottT -= dt;
    if ((av < 190 || F.belyst) && !vass && F.skottT <= 0 && !(grund && av > 260)) { F.skottT = 2.3; var tr = S.rnd() < 0.42; hand(S, 'skott', { traff: tr }); if (tr) tappa(S, 1, 'overbord'); }
    if (av < 12) { F.tog++; sl.s -= 330; var n = Math.ceil(L.antal(S) / 2); tappa(S, n, 'kanot'); S.skadad = S.skadad || 'gomez'; if (F.tog >= 2) { S.lador.g = S.lador.p = 0; } }
  }
  if (F.s >= L.P.slang || L.antal(S) < 1) { S.slut = L.antal(S) < 1 ? 'tomt' : 'hemma'; hand(S, 'slut'); }
}

// ── Ett steg ──  styr: [du, dv] på ön, ett tal på floden
L.steg = function (S, dt, styr) {
  if (S.slut) return; S.t += dt;
  if (S.fas === 'flykt') { flyktSteg(S, dt, typeof styr === 'number' ? styr : 0); return; }
  if (S.fas === 'smyg') {
    takedaSteg(S, dt, styr); vakterna(S, dt, synligaNu(S));
    if (S.larm) { S.slut = 'larm'; hand(S, 'slut'); return; }
    if (!S.vidPorten && S.vakter[1].nere && S.takeda.gor <= 0 && Math.hypot(S.takeda.u - L.PORT[0], S.takeda.v - L.PORT[1]) < 46) { S.vidPorten = true; hand(S, 'porten'); }
    return;
  }
  if (!S.larm) { takedaSteg(S, dt, styr); vakterna(S, dt, synligaNu(S)); } else S.takeda.u = Math.max(40, S.takeda.u - 130 * dt);
  barSteg(S, dt);
};

// ── Hur det gick ──
// Tre förband som mest får de nya gevären. Patronerna delas mellan dem, och de kan inte tillverkas i Paraguay.
L.forband = function (g, p) { var n = Math.min(3, Math.max(1, Math.floor(g / 3))); if (!g || !p) n = 0; return { n: n, skott: n ? Math.max(1, Math.min(8, Math.round(p * 1.5 / n))) : 0 }; };
L.betyg = function (S) {
  var n = S.slut === 'hemma' ? L.antal(S) : 0, f = L.forband(S.lador.g, S.lador.p), grad = n < 4 || !f.n ? 'nederlag' : n >= 17 && !S.larm ? 'lysande' : n >= 10 ? 'seger' : 'taktisk';
  return { grad: grad, lador: n, gevar: n ? S.lador.g : 0, patroner: n ? S.lador.p : 0, forband: n ? f.n : 0, skott: n ? f.skott : 0, larm: S.larm };
};
if (typeof module !== 'undefined') module.exports = L;
})(typeof window !== 'undefined' ? window : globalThis);
