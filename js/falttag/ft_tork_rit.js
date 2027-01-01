/* Fälttåget – verkstaden i bild: kameran, platserna, virket, tvätten och Bloom. Allt målas i kod.
   FT.TorkRit.rita(c, K, B, o) ritar ett ögonblick B (T3.bild i ft_tork.js) sett genom kameran K.
   Världen räknas i meter: x längs stången, y uppåt, z mot betraktaren. */
(function () {
'use strict';
var FT = window.FT, TK = FT.Tork, R = FT.TorkRit = {}, TAU = Math.PI * 2;
function rng(s) { return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function blanda(a, b, u) { return a + (b - a) * u; }

// ═════════ Kameran ═════════
// yaw 0 = framifrån (kameran står på plus z), 90 grader = från höger gavel. f är brännvidden i bildpunkter.
R.kamera = function (B, H, o) {
  o = o || {}; var K = { B: B, H: H, yaw: o.yaw || 0, pitch: o.pitch == null ? 0.3 : o.pitch, dist: o.dist || 5.2, tx: o.tx == null ? 1 : o.tx, tz: o.tz || 0, ty: o.ty == null ? 0.72 : o.ty, cx: B / 2, cy: H * (o.cy || 0.6) };
  K.f = (o.skala || Math.min(B / 3.75, H / 2.7)) * K.dist; return K;
};
R.p = function (K, x, y, z) {
  z -= K.tz || 0; var X = x - K.tx, cy = Math.cos(K.yaw), sy = Math.sin(K.yaw), xr = X * cy - z * sy, zr = X * sy + z * cy, cp = Math.cos(K.pitch), sp = Math.sin(K.pitch), Y = y - K.ty;
  var d = Math.max(0.35, K.dist - zr * cp - Y * sp), s = K.f / d; return [K.cx + xr * s, K.cy - (Y * cp - zr * sp) * s, d, s];
};
// Var på marken ligger punkten under fingret?
R.mark = function (K, sx, sy) {
  var u = (sx - K.cx) / K.f, v = (K.cy - sy) / K.f, cp = Math.cos(K.pitch), sp = Math.sin(K.pitch), nam = sp - v * cp; if (nam < 0.04) nam = 0.04;
  var zr = -(K.ty * cp + v * (K.dist + K.ty * sp)) / nam, d = K.dist - zr * cp + K.ty * sp, xr = u * d, c = Math.cos(K.yaw), s = Math.sin(K.yaw); return [K.tx + xr * c + zr * s, 0, (K.tz || 0) - xr * s + zr * c];
};
R.horisont = function (K) { return K.cy - K.f * Math.tan(K.pitch); };

// ═════════ Platserna ═════════
var MILJO = {
  strand: { himmel: ['#6ea4d4', '#e9ead9'], mark: ['#c9b384', '#e3cf9f', '#cfb681'], gras: null, ljus: 1 },
  cerro: { himmel: ['#7fb0d8', '#f0e7c6'], mark: ['#7f9a4e', '#93a957', '#6f8540'], gras: ['#5f7a36', '#a9b964'], ljus: 1 },
  kasern: { himmel: ['#86aed0', '#f2e3c0'], mark: ['#b7a888', '#cbbd9c', '#a89878'], gras: null, ljus: 1 },
  lera: { himmel: ['#8d98a0', '#cfcdbd'], mark: ['#6b6248', '#7d7153', '#5a5039'], gras: ['#59653a', '#8a8f56'], ljus: 0.85 },
  slatt: { himmel: ['#4f6580', '#d8b98a'], mark: ['#a8914e', '#bda35a', '#8c783c'], gras: ['#8b7a3a', '#cdb76c'], ljus: 0.92 }
};
R.MILJO = MILJO;
var pano = {}, VINKEL = 1.9;      // bakgrunden är ett panorama som glider när kameran vrids: så många radianer åt vart håll
function panorama(plats, K) {      // målas en gång per plats och skärm, och skalas sedan med brännvidden
  var bas = (K.bas || K.f), h = Math.max(60, Math.round(bas * 0.36)), b = Math.round(bas * VINKEL * 2), sk = Math.min(1, 2800 / b), nyck = plats + ':' + h; if (pano.nyck === nyck) return pano;
  var d = document.createElement('canvas'); d.width = Math.round(b * sk); d.height = h; var c = d.getContext('2d'), M = MILJO[plats], r = rng(plats.length * 977 + 5), B = d.width, g, i, x, y; c.scale(1, 1);
  g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, M.himmel[0]); g.addColorStop(1, M.himmel[1]); c.fillStyle = g; c.fillRect(0, 0, B, h);
  function kulle(y0, hojd, n, farg) { c.fillStyle = farg; c.beginPath(); c.moveTo(0, h); var f1 = r() * 9, f2 = r() * 9; for (i = 0; i <= 120; i++) c.lineTo(B * i / 120, y0 - hojd * (0.5 + 0.32 * Math.sin(i / 120 * n + f1) + 0.18 * Math.sin(i / 120 * n * 2.7 + f2))); c.lineTo(B, h); c.closePath(); c.fill(); }
  function tuss(tx, ty, rx, ry, farg, a) { c.save(); c.translate(tx, ty); c.scale(1, ry / rx); var q = c.createRadialGradient(0, 0, 0, 0, 0, rx); q.addColorStop(0, 'rgba(' + farg + ',' + a + ')'); q.addColorStop(0.55, 'rgba(' + farg + ',' + a * 0.75 + ')'); q.addColorStop(1, 'rgba(' + farg + ',0)'); c.fillStyle = q; c.beginPath(); c.arc(0, 0, rx, 0, TAU); c.fill(); c.restore(); }
  function moln(n, ljus, mork) { for (i = 0; i < n; i++) { x = r() * B; y = h * (0.1 + r() * 0.4); var w = h * (0.6 + r() * 1.2); for (var k = 0; k < 16; k++) { var mo = k < 6, u = (r() + r() - 1) * 0.5; tuss(x + u * w, y + (mo ? h * 0.03 : -h * 0.02) + (r() - 0.5) * w * 0.07, w * (0.13 + r() * 0.13), w * (0.05 + r() * 0.05), mo ? mork : ljus, mo ? 0.5 : 0.75); } } }
  function palm(px, py, s, farg) { c.strokeStyle = farg; c.lineWidth = Math.max(1, s * 0.07); c.beginPath(); c.moveTo(px, py); c.quadraticCurveTo(px + s * 0.1, py - s * 0.6, px + s * 0.04, py - s); c.stroke(); for (var k = 0; k < 9; k++) { var a = -Math.PI * (k / 8); c.beginPath(); c.moveTo(px + s * 0.04, py - s); c.quadraticCurveTo(px + Math.cos(a) * s * 0.3, py - s + Math.sin(a) * s * 0.32, px + Math.cos(a) * s * 0.46, py - s + Math.sin(a) * s * 0.16 + s * 0.1); c.stroke(); } }
  var H1 = h - 14;
  if (plats === 'strand') {
    moln(9, '255,255,255', '178,196,210'); kulle(H1, h * 0.5, 9, '#a59a78'); kulle(H1, h * 0.32, 17, '#8e8460');
    for (i = 0; i < 560; i++) { x = B * (Math.floor(r() * 9) + 0.5 + (r() + r() + r() - 1.5) * 0.5) / 9; y = H1 - h * 0.1 - r() * r() * h * 0.26; var hb = 3 + r() * 5; c.fillStyle = ['#e7dcc2', '#c9704a', '#dfe6e6', '#d9b06a', '#b9c7c0'][Math.floor(r() * 5)]; c.fillRect(x, y, hb, hb * 0.8); c.fillStyle = 'rgba(110,60,40,0.8)'; c.fillRect(x - 0.5, y - 1.4, hb + 1, 1.6); }
    g = c.createLinearGradient(0, H1 - h * 0.1, 0, h); g.addColorStop(0, '#5f9db5'); g.addColorStop(1, '#8fc4c9'); c.fillStyle = g; c.fillRect(0, H1 - h * 0.1, B, h);
    for (i = 0; i < 9; i++) { x = B * (i + 0.3 + r() * 0.4) / 9; y = H1 - h * 0.07; var s = h * 0.16; c.fillStyle = '#3a2f26'; c.beginPath(); c.moveTo(x - s * 0.5, y - s * 0.12); c.lineTo(x + s * 0.55, y - s * 0.12); c.lineTo(x + s * 0.42, y); c.lineTo(x - s * 0.4, y); c.fill(); c.strokeStyle = '#3a2f26'; c.lineWidth = 1; [-0.25, 0.05, 0.3].forEach(function (m) { c.beginPath(); c.moveTo(x + s * m, y); c.lineTo(x + s * m, y - s * 0.95); c.moveTo(x + s * (m - 0.14), y - s * 0.6); c.lineTo(x + s * (m + 0.14), y - s * 0.6); c.stroke(); }); }
    c.strokeStyle = 'rgba(255,255,255,0.65)'; for (i = 0; i < 90; i++) { x = r() * B; y = H1 - h * 0.09 + r() * (h * 0.09 + 12); c.lineWidth = 1; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 4 + r() * 14, y); c.stroke(); }
  } else if (plats === 'cerro') {
    moln(8, '255,255,255', '186,200,206'); kulle(H1, h * 0.62, 7, '#8fae9a'); kulle(H1, h * 0.42, 11, '#6f9466'); kulle(H1, h * 0.2, 19, '#5d8048');
    for (i = 0; i < 60; i++) { x = r() * B; c.fillStyle = r() < 0.5 ? '#3f6136' : '#4d7340'; c.beginPath(); c.ellipse(x, H1 - r() * h * 0.06, 5 + r() * 9, 3 + r() * 6, 0, 0, TAU); c.fill(); }
    for (i = 0; i < 26; i++) { x = B * (i + r()) / 26; s = h * (0.1 + r() * 0.06); c.fillStyle = '#efe6cf'; c.beginPath(); c.moveTo(x - s, H1 + 2); c.lineTo(x, H1 - s); c.lineTo(x + s, H1 + 2); c.fill(); c.fillStyle = 'rgba(90,80,50,0.35)'; c.beginPath(); c.moveTo(x, H1 - s); c.lineTo(x + s, H1 + 2); c.lineTo(x + s * 0.25, H1 + 2); c.fill(); }
    for (i = 0; i < 12; i++) palm(B * (i + r()) / 12, H1 + 2, h * (0.22 + r() * 0.16), '#35502c');
  } else if (plats === 'kasern') {
    moln(7, '255,252,244', '200,200,192'); var vh = h * 0.56, bw = vh * 0.62; c.fillStyle = '#efe4c9'; c.fillRect(0, H1 - vh, B, vh + 14); c.fillStyle = '#a5573a'; c.fillRect(0, H1 - vh - h * 0.07, B, h * 0.08); c.strokeStyle = 'rgba(90,35,20,0.5)'; c.lineWidth = 1; for (x = 0; x < B; x += 6) { c.beginPath(); c.moveTo(x, H1 - vh - h * 0.07); c.lineTo(x, H1 - vh + h * 0.01); c.stroke(); }
    for (x = bw * 0.3; x < B; x += bw) { c.fillStyle = '#6d5b44'; c.beginPath(); c.moveTo(x, H1 + 14); c.lineTo(x, H1 - vh * 0.42); c.arc(x + bw * 0.35, H1 - vh * 0.42, bw * 0.35, Math.PI, 0); c.lineTo(x + bw * 0.7, H1 + 14); c.fill(); c.fillStyle = 'rgba(30,20,10,0.35)'; c.fillRect(x + bw * 0.12, H1 - vh * 0.4, bw * 0.24, vh); c.fillStyle = 'rgba(150,120,80,0.18)'; c.fillRect(x + bw * 0.72, H1 - vh, bw * 0.06, vh + 14); }
    c.fillStyle = 'rgba(120,95,60,0.35)'; c.fillRect(0, H1 - 2, B, 3);
  } else if (plats === 'lera') {
    c.fillStyle = 'rgba(120,128,130,0.35)'; for (i = 0; i < 26; i++) { c.beginPath(); c.ellipse(r() * B, h * r() * 0.5, h * (0.5 + r()), h * (0.05 + r() * 0.07), 0, 0, TAU); c.fill(); }
    kulle(H1, h * 0.2, 13, '#7d8a78'); for (i = 0; i < 30; i++) palm(B * (i + r()) / 30, H1 + 2, h * (0.16 + r() * 0.24), i % 3 ? '#5f6d58' : '#46543f');
    g = c.createLinearGradient(0, H1 - h * 0.06, 0, h); g.addColorStop(0, '#aab0a4'); g.addColorStop(1, '#7c8070'); c.fillStyle = g; c.fillRect(0, H1 - h * 0.06, B, h);
    for (i = 0; i < 700; i++) { x = r() * B; s = h * (0.05 + r() * 0.13); c.strokeStyle = r() < 0.5 ? '#4d5a35' : '#6b744a'; c.lineWidth = 1; c.beginPath(); c.moveTo(x, H1 + 8); c.quadraticCurveTo(x + 1, H1 - s * 0.5, x + (r() - 0.5) * s * 0.7, H1 + 4 - s); c.stroke(); }
  } else {
    for (i = 0; i < 22; i++) { x = B * (i + r()) / 22; y = h * (0.12 + r() * 0.42); var w2 = h * (0.7 + r() * 0.9); for (var k2 = 0; k2 < 22; k2++) { var topp = k2 > 13; tuss(x + (r() + r() - 1) * 0.5 * w2, y + (topp ? -0.1 : 0.06) * h + (r() - 0.5) * w2 * 0.16, w2 * (0.12 + r() * 0.14), w2 * (0.06 + r() * 0.07), topp ? '214,190,160' : '66,74,92', topp ? 0.3 : 0.5); } }
    c.strokeStyle = 'rgba(70,80,100,0.28)'; for (i = 0; i < 120; i++) { x = B * 0.55 + r() * B * 0.3; c.beginPath(); c.moveTo(x, h * 0.5); c.lineTo(x - h * 0.12, H1); c.stroke(); }
    kulle(H1, h * 0.06, 9, '#8b8a58'); for (i = 0; i < 7; i++) { x = B * (i + r()) / 7; c.fillStyle = '#5b5a3c'; c.beginPath(); c.ellipse(x, H1 - h * 0.05, h * 0.07, h * 0.045, 0, 0, TAU); c.fill(); c.fillRect(x - 1, H1 - h * 0.04, 2, h * 0.05); }
  }
  pano = { nyck: nyck, d: d, h: h, b: b, f: bas }; return pano;
}
var saker = {};      // det som ligger på marken, utspritt en gång per plats
function utspritt(plats) {
  if (saker.plats === plats) return saker.l; var r = rng(plats.length * 31 + plats.charCodeAt(1)), l = [], n = { strand: 90, cerro: 210, kasern: 24, lera: 150, slatt: 230 }[plats], i;
  for (i = 0; i < n; i++) { var a = r() * TAU, d = 0.4 + Math.sqrt(r()) * 7.2; l.push({ x: 1 + Math.cos(a) * d, z: Math.sin(a) * d * 0.95, r: r(), s: 0.6 + r() * 0.9, v: r() }); }
  saker = { plats: plats, l: l }; return l;
}
R.miljo = function (c, K, plats, tid, vind) {
  var M = MILJO[plats], hz = R.horisont(K), P = panorama(plats, K), g, i, l, p, z0 = K.f / P.f, full = K.full || K.H;
  c.fillStyle = M.himmel[0]; c.fillRect(0, 0, K.B, Math.max(0, hz)); c.drawImage(P.d, K.cx + K.f * (K.yaw - VINKEL), hz - (P.h - 14) * z0, P.b * z0, P.h * z0);
  g = c.createLinearGradient(0, hz, 0, K.H); g.addColorStop(0, M.mark[0]); g.addColorStop(0.35, M.mark[1]); g.addColorStop(1, M.mark[2]); c.fillStyle = g; c.fillRect(0, hz + (plats === 'strand' ? 6 : 2), K.B, full);
  if (plats === 'kasern') {      // stenläggningen: fogarna visar djupet
    [[1, 0.42], [2, 0.24], [3, 0.1]].forEach(function (q) { c.strokeStyle = 'rgba(92,78,54,' + q[1] + ')'; c.lineWidth = 1.3; c.beginPath();
      for (var a = -21; a <= 21; a++) for (var j = -14; j <= 15; j++) { var z = a * 0.62, x = j * 0.9 + (a % 2 ? 0.45 : 0), la = R.p(K, x, 0, z), lb, lc; if (la[2] < 0.6 || la[2] > 15 || (la[2] < 7 ? 1 : la[2] < 10 ? 2 : 3) !== q[0] || la[0] < -90 || la[0] > K.B + 90) continue; lb = R.p(K, x, 0, z + 0.62); lc = R.p(K, x + 0.9, 0, z); if (lb[2] > 0.6) { c.moveTo(la[0], la[1]); c.lineTo(lb[0], lb[1]); } if (lc[2] > 0.6) { c.moveTo(la[0], la[1]); c.lineTo(lc[0], lc[1]); } } c.stroke(); });
  }
  l = utspritt(plats); var v = vind * 0.018, mork = [], ljus = [];
  for (i = 0; i < l.length; i++) {
    var o = l[i]; p = R.p(K, o.x, 0, o.z); if (p[2] < 0.7 || p[0] < -30 || p[0] > K.B + 30 || p[1] > full + 30 || p[1] < hz + 2) continue; var s = p[3] * o.s;
    if (plats === 'strand' || plats === 'kasern') { c.fillStyle = o.v < 0.3 ? 'rgba(120,98,66,0.35)' : o.v < 0.5 ? 'rgba(246,238,220,0.8)' : 'rgba(110,92,64,0.22)'; c.beginPath(); c.ellipse(p[0], p[1], s * (o.v < 0.5 ? 0.025 : 0.13), s * (o.v < 0.5 ? 0.014 : 0.016), (o.r - 0.5) * 0.2, 0, TAU); c.fill(); }
    else if (plats === 'lera' && o.v < 0.3) { c.fillStyle = 'rgba(168,178,176,0.55)'; c.beginPath(); c.ellipse(p[0], p[1], s * 0.34, s * 0.34 * (0.16 + 0.3 * (1 - p[2] / 12)), 0, 0, TAU); c.fill(); c.strokeStyle = 'rgba(50,44,30,0.35)'; c.lineWidth = 1; c.stroke(); }
    else (o.r < 0.5 ? mork : ljus).push([p[0], p[1], s, o.v]);
  }
  if (M.gras) [[mork, M.gras[0]], [ljus, M.gras[1]]].forEach(function (x) {
    c.strokeStyle = x[1]; c.lineWidth = 1.4; c.beginPath(); var h = plats === 'slatt' ? 0.24 : plats === 'lera' ? 0.2 : 0.13;
    x[0].forEach(function (q) { var b = (v + Math.sin(tid * 3 + q[3] * 9 + q[0] * 0.02) * (0.02 + Math.abs(v) * 0.25)) * q[2] * Math.cos(K.yaw + 1.2), t = h * q[2]; for (var k = -1; k <= 1; k++) { c.moveTo(q[0] + k * q[2] * 0.03, q[1]); c.quadraticCurveTo(q[0] + k * q[2] * 0.04 + b * 0.3, q[1] - t * 0.6, q[0] + k * q[2] * 0.07 + b, q[1] - t * (1 - Math.abs(k) * 0.25) + Math.abs(b) * 0.3); } }); c.stroke();
  });
};

// ═════════ Virket ═════════
var FARG = { klen: ['#4a3320', '#8a6641', '#b08a5c'], stor: ['#3d2917', '#7a5634', '#a37a4e'], klyka: ['#38240f', '#74502c', '#9d7445'], tacuara: ['#55541f', '#a9a24c', '#d9d184'] };
var TJOCK = { klen: 0.042, stor: 0.062, klyka: 0.066, tacuara: 0.07 };      // ritas tjockare än de är, så att de syns på en telefon
function bojning(s, u) { var f = s.fast || [0, 1]; return 4 * (u - f[0]) * (f[1] - u) / ((f[1] - f[0]) * (f[1] - f[0])); }
function bana(K, s, over) {
  if (s.a[1] < -0.015 && s.b[1] > 0.05) { var n0 = -s.a[1] / (s.b[1] - s.a[1]); s = { a: [blanda(s.a[0], s.b[0], n0), 0, blanda(s.a[2], s.b[2], n0)], b: s.b, boj: s.boj, ub: s.ub }; }      // en fot som har sjunkit syns inte under marken      // stången som en mjuk båge: nio punkter på skärmen
  var ut = [], i, u, w, a = s.a, b = s.b, j = s.boj || [0, 0, 0], k = over == null ? R.BOJ : over;
  for (i = 0; i <= 8; i++) { u = i / 8; w = bojning(s, u); ut.push(R.p(K, blanda(a[0], b[0], u) + j[0] * w * k, blanda(a[1], b[1], u) + j[1] * w * k, blanda(a[2], b[2], u) + j[2] * w * k)); } return ut;
}
R.BOJ = 1.6;      // så många gånger större än i verkligheten ritas böjningen
function dra(c, P, b, farg, off) { c.strokeStyle = farg; c.beginPath(); for (var i = 0; i < P.length; i++) { var q = P[i]; if (i) c.lineTo(q[0] + (off || 0), q[1] + (off || 0)); else c.moveTo(q[0] + (off || 0), q[1] + (off || 0)); } c.lineWidth = b; c.stroke(); }
function stang(c, K, s, o) {
  var P = bana(K, s), F = FARG[s.mat], w = TJOCK[s.mat] * (P[0][3] + P[8][3]) / 2, i; c.lineCap = 'round'; c.lineJoin = 'round';
  if (o && o.vald) { dra(c, P, w + 7, 'rgba(255,226,120,0.45)'); }
  dra(c, P, w + 1.6, F[0]); dra(c, P, w, F[1]); dra(c, P, w * 0.32, F[2], -w * 0.18);
  if (s.mat === 'tacuara') { for (i = 1; i < 8; i++) { var q = P[i], n = P[i + 1], a = Math.atan2(n[1] - q[1], n[0] - q[0]) + Math.PI / 2; c.strokeStyle = '#5f5d22'; c.lineWidth = Math.max(1.2, w * 0.24); c.beginPath(); c.moveTo(q[0] - Math.cos(a) * w * 0.6, q[1] - Math.sin(a) * w * 0.6); c.lineTo(q[0] + Math.cos(a) * w * 0.6, q[1] + Math.sin(a) * w * 0.6); c.stroke(); } }
  else { c.strokeStyle = 'rgba(30,18,8,0.35)'; c.lineWidth = 1; for (i = 1; i < 8; i += 2) { c.beginPath(); c.moveTo(P[i][0], P[i][1]); c.lineTo(blanda(P[i][0], P[i + 1][0], 0.45), blanda(P[i][1], P[i + 1][1], 0.45)); c.stroke(); } }
  if (s.bit || s.brusten) { var e = s.bit ? P[0] : P[8], e2 = s.bit ? P[1] : P[7], v = Math.atan2(e[1] - e2[1], e[0] - e2[0]); c.strokeStyle = '#ead2a4'; c.lineWidth = Math.max(1, w * 0.22); [-0.45, -0.1, 0.25, 0.5].forEach(function (d, k) { c.beginPath(); c.moveTo(e[0], e[1]); c.lineTo(e[0] + Math.cos(v + d) * w * (1.1 + k * 0.25), e[1] + Math.sin(v + d) * w * (1.1 + k * 0.25)); c.stroke(); }); }
}
function gaffel(c, K, s, langs) {      // klykans två horn, på var sin sida om stången
  var d = [s.b[0] - s.a[0], s.b[1] - s.a[1], s.b[2] - s.a[2]], l = Math.hypot(d[0], d[1], d[2]) || 1, u = d.map(function (v) { return v / l; }), n = [u[1] * langs[2] - u[2] * langs[1], u[2] * langs[0] - u[0] * langs[2], u[0] * langs[1] - u[1] * langs[0]], ln = Math.hypot(n[0], n[1], n[2]) || 1, F = FARG.klyka;
  [1, -1].forEach(function (k) { var q = [0, 1, 2].map(function (i) { return s.b[i] - u[i] * 0.07; }), m = [0, 1, 2].map(function (i) { return s.b[i] + n[i] / ln * 0.07 * k - u[i] * 0.01; }), t = [0, 1, 2].map(function (i) { return s.b[i] + n[i] / ln * 0.095 * k + u[i] * 0.14; }), P = [q, m, t].map(function (p) { return R.p(K, p[0], p[1], p[2]); }), w = 0.045 * P[0][3]; c.lineCap = 'round'; c.lineJoin = 'round'; dra(c, P, w + 1.4, F[0]); dra(c, P, w, F[1]); dra(c, P, w * 0.3, F[2], -w * 0.15); });
}
function rep(c, P, b, slak) {
  if (slak) { var a = P[0], e = P[P.length - 1], m = [(a[0] + e[0]) / 2 + 6, (a[1] + e[1]) / 2 + Math.hypot(a[0] - e[0], a[1] - e[1]) * 0.12]; c.strokeStyle = '#5b4a2c'; c.lineWidth = b; c.beginPath(); c.moveTo(a[0], a[1]); c.quadraticCurveTo(m[0], m[1], e[0], e[1]); c.stroke(); return; }
  c.lineCap = 'butt'; dra(c, P, b + 1, '#4b3b20'); dra(c, P, b, '#c9ab6c'); c.setLineDash([b * 1.6, b * 1.3]); dra(c, P, b, '#9a7c44'); c.setLineDash([]);
}
function knut(c, K, p, hel) {
  var q = R.p(K, p[0], p[1], p[2]), r = 0.052 * q[3], i; c.lineCap = 'round';
  if (!hel) { c.strokeStyle = '#c9ab6c'; c.lineWidth = Math.max(1, r * 0.3); [[-1, 1.7], [0.4, 2.3], [1.3, 1.4]].forEach(function (v) { c.beginPath(); c.moveTo(q[0], q[1]); c.quadraticCurveTo(q[0] + r * v[0], q[1] + r * 0.4, q[0] + r * v[0] * 1.2, q[1] + r * v[1]); c.stroke(); }); return; }
  c.fillStyle = '#6d552c'; c.beginPath(); c.ellipse(q[0], q[1], r, r * 1.05, 0, 0, TAU); c.fill(); c.strokeStyle = '#d6bb7e'; c.lineWidth = Math.max(1, r * 0.26);
  for (i = -1; i <= 1; i++) { c.beginPath(); c.moveTo(q[0] - r * 0.85, q[1] + i * r * 0.5 - r * 0.3); c.lineTo(q[0] + r * 0.85, q[1] + i * r * 0.5 + r * 0.3); c.stroke(); } c.beginPath(); c.moveTo(q[0] - r * 0.5, q[1] + r * 0.8); c.lineTo(q[0] + r * 0.5, q[1] - r * 0.8); c.stroke();
}

// ═════════ Tvätten ═════════
// Ett plagg är en form i (u, v): u längs stången, v nedåt. Den läggs på en duk som böljar.
var FORM = {
  skjorta: { b: 0.5, p: [[-0.5, 0], [0.5, 0], [0.86, 0.33], [0.66, 0.46], [0.48, 0.3], [0.5, 0.98], [-0.5, 0.98], [-0.48, 0.3], [-0.66, 0.46], [-0.86, 0.33]], f: '#a8372c', f2: '#7c241c' },
  byxor: { b: 0.44, p: [[-0.5, 0], [0.5, 0], [0.56, 1], [0.12, 1], [0, 0.36], [-0.12, 1], [-0.56, 1]], f: '#e9e1cc', f2: '#bdb294' },
  rock: { b: 0.56, p: [[-0.5, 0], [0.5, 0], [0.9, 0.42], [0.68, 0.52], [0.5, 0.32], [0.6, 1.06], [-0.6, 1.06], [-0.5, 0.32], [-0.68, 0.52], [-0.9, 0.42]], f: '#6b5a3c', f2: '#473a25' },
  strumpor: { b: 0.3, p: [[-0.5, 0], [-0.08, 0], [-0.1, 0.5], [0.1, 0.62], [0, 0.74], [-0.42, 0.66], [-0.46, 0.4]], p2: [[0.1, 0], [0.5, 0], [0.48, 0.5], [0.68, 0.62], [0.58, 0.74], [0.16, 0.66], [0.12, 0.4]], f: '#cfc6b2', f2: '#8f8671' },
  poncho: { b: 0.74, p: [[-0.5, 0], [0.5, 0], [0.47, 0.86], [0, 1], [-0.47, 0.86]], f: '#b8863c', f2: '#7a5420', rand: ['#8c2a22', '#f0dfb4', '#2f4a63'] }
};
R.FORM = FORM;
R.VILKA = { strand: ['rock', 'skjorta', 'byxor', 'strumpor', 'skjorta', 'byxor', 'skjorta'], uniform: ['skjorta', 'byxor', 'skjorta', 'byxor', 'strumpor', 'skjorta', 'byxor'], poncho: ['poncho'] };
function plagg(c, K, g, sort, i, o) {
  var F = FORM[sort], a = g.a, k = g.k, d = [k[0] - a[0], k[1] - a[1], k[2] - a[2]], l = Math.hypot(d[0], d[1], d[2]) || 1, L = g.l * (sort === 'strumpor' ? 0.72 : 1) * (o.fram == null ? 1 : o.fram), b = F.b, lx = g.lx, lz = g.lz, n; d = d.map(function (v) { return v / l; });
  n = [d[1] * lz - d[2] * 0, d[2] * lx - d[0] * lz, -d[1] * lx]; var ln = Math.hypot(n[0], n[1], n[2]) || 1, vg = o.vag == null ? 0.02 : o.vag, t = o.tid || 0;
  function P(u, v) { var w = vg * v * Math.sin(v * 5 - t * 6 + u * 2.4 + i * 1.7) + vg * 0.5 * v * Math.sin(t * 9 + i * 3 + u * 5), y = a[1] + d[1] * v * L + n[1] / ln * w; return R.p(K, a[0] + lx * u * b + d[0] * v * L + n[0] / ln * w, Math.max(0.012, y), a[2] + lz * u * b + d[2] * v * L + n[2] / ln * w); }
  function vag(p) { c.beginPath(); p.forEach(function (q, j) { var s = p[(j + 1) % p.length], A = P(q[0], q[1]), m; if (!j) c.moveTo(A[0], A[1]); m = P((q[0] + s[0]) / 2, (q[1] + s[1]) / 2); c.lineTo(m[0], m[1]); m = P(s[0], s[1]); c.lineTo(m[0], m[1]); }); c.closePath(); }
  var kant = Math.abs(n[0] / ln * Math.sin(K.yaw) + n[2] / ln * Math.cos(K.yaw)), A = P(0, 0), B = P(0, 1);
  if (o.spok) { c.globalAlpha = 0.34; c.strokeStyle = '#fff6dc'; c.setLineDash([4, 4]); c.lineWidth = 1.4; vag(F.p); c.stroke(); if (F.p2) { vag(F.p2); c.stroke(); } c.setLineDash([]); c.globalAlpha = 1; return; }
  var gr = c.createLinearGradient(A[0], A[1], B[0], B[1] + 0.01); gr.addColorStop(0, F.f); gr.addColorStop(0.55, F.f); gr.addColorStop(1, F.f2); c.fillStyle = gr; c.strokeStyle = 'rgba(30,16,8,0.55)'; c.lineWidth = 1; c.lineJoin = 'round';
  vag(F.p); c.fill(); c.stroke(); if (F.p2) { vag(F.p2); c.fill(); c.stroke(); }
  if (kant > 0.25) {
    if (F.rand) F.rand.forEach(function (f, j) { var v = 0.52 + j * 0.12, q; c.strokeStyle = f; c.lineWidth = Math.max(1.4, 0.045 * A[3]); c.beginPath(); for (var u = -5; u <= 5; u++) { q = P(u / 10 * 0.94, v - Math.abs(u) * 0.008); if (u > -5) c.lineTo(q[0], q[1]); else c.moveTo(q[0], q[1]); } c.stroke(); });
    c.strokeStyle = 'rgba(0,0,0,0.16)'; c.lineWidth = 1.4; [-0.22, 0.2].forEach(function (u) { var q0 = P(u, 0.12), q1 = P(u * 1.15, 0.5), q2 = P(u * 0.9, 0.88); if (sort === 'strumpor') return; c.beginPath(); c.moveTo(q0[0], q0[1]); c.quadraticCurveTo(q1[0], q1[1], q2[0], q2[1]); c.stroke(); });
    if (sort === 'rock' || sort === 'skjorta') { var h0 = P(-0.13, 0), h1 = P(0, 0.13), h2 = P(0.13, 0); c.strokeStyle = sort === 'rock' ? '#c9b78c' : '#e9d7b4'; c.lineWidth = Math.max(1, 0.014 * A[3]); c.beginPath(); c.moveTo(h0[0], h0[1]); c.lineTo(h1[0], h1[1]); c.lineTo(h2[0], h2[1]); c.stroke(); }
  }
  if (!g.nere && o.dropp) { for (var q3 = 0; q3 < 2; q3++) { var f = (t * 0.9 + i * 0.37 + q3 * 0.5) % 1, D = P(q3 ? 0.3 : -0.25, 1); c.fillStyle = 'rgba(160,200,225,' + (0.85 * (1 - f)) + ')'; c.beginPath(); c.ellipse(D[0], D[1] + f * f * 0.5 * A[3] * 0.9, 1.3, 2.7, 0, 0, TAU); c.fill(); } }
}

// ═════════ Bloom ═════════
// Han står bakom stången och håller i den tills tvätten hänger (slapp: 0 håller, 1 har släppt och backat ett steg)
function bloom(c, K, x, h, slapp, tid, tar) {
  var z = -0.34 - slapp * 0.55, g = R.p(K, x, 0, z), s = g[3] * 1.0, X = g[0], Y = g[1], tp = R.p(K, x, h, 0), u = 1 - slapp, sv = Math.sin(tid * 1.3) * 0.004 * s;
  function R2(a, b, d, e, f) { c.fillStyle = f; c.beginPath(); c.moveTo(X + a * s, Y - b * s); c.lineTo(X + d * s, Y - b * s); c.lineTo(X + d * s * 0.94, Y - e * s); c.lineTo(X + a * s * 0.94, Y - e * s); c.fill(); }
  c.fillStyle = 'rgba(0,0,0,0.25)'; c.beginPath(); c.ellipse(X, Y, 0.34 * s, 0.07 * s, 0, 0, TAU); c.fill();
  R2(-0.2, 0.06, -0.02, 0.92, '#cfc6b0'); R2(0.02, 0.06, 0.2, 0.92, '#ded6c0'); R2(-0.22, 0, -0.01, 0.1, '#1a1410'); R2(0.01, 0, 0.22, 0.1, '#1a1410');
  c.fillStyle = '#232429'; c.beginPath(); c.moveTo(X - 0.27 * s, Y - 0.84 * s); c.lineTo(X + 0.27 * s, Y - 0.84 * s); c.quadraticCurveTo(X + 0.36 * s, Y - 1.3 * s, X + 0.3 * s, Y - 1.56 * s + sv); c.lineTo(X - 0.3 * s, Y - 1.56 * s + sv); c.quadraticCurveTo(X - 0.36 * s, Y - 1.3 * s, X - 0.27 * s, Y - 0.84 * s); c.fill();
  c.strokeStyle = '#8c2a22'; c.lineWidth = 0.018 * s; c.beginPath(); c.moveTo(X, Y - 0.86 * s); c.lineTo(X, Y - 1.54 * s + sv); c.stroke(); c.fillStyle = '#d2a64a'; for (var i = 0; i < 4; i++) { c.beginPath(); c.arc(X + 0.05 * s, Y - (0.96 + i * 0.15) * s, 0.014 * s, 0, TAU); c.fill(); }
  c.strokeStyle = '#6a4a2a'; c.lineWidth = 0.05 * s; c.beginPath(); c.moveTo(X - 0.27 * s, Y - 0.88 * s); c.lineTo(X + 0.27 * s, Y - 0.88 * s); c.stroke();
  // huvudet
  c.fillStyle = '#6f4629'; c.fillRect(X - 0.07 * s, Y - 1.66 * s + sv, 0.14 * s, 0.13 * s); c.fillStyle = '#7d5232'; c.beginPath(); c.ellipse(X, Y - 1.74 * s + sv, 0.115 * s, 0.145 * s, 0, 0, TAU); c.fill(); c.fillStyle = '#1b120c'; c.beginPath(); c.ellipse(X, Y - 1.81 * s + sv, 0.118 * s, 0.085 * s, 0, Math.PI, 0); c.fill();
  c.fillStyle = '#140d08'; c.beginPath(); c.arc(X - 0.04 * s, Y - 1.745 * s + sv, 0.013 * s, 0, TAU); c.arc(X + 0.04 * s, Y - 1.745 * s + sv, 0.013 * s, 0, TAU); c.fill(); c.strokeStyle = '#4a2c18'; c.lineWidth = 0.014 * s; c.beginPath(); if (slapp > 0.5) c.arc(X, Y - 1.685 * s + sv, 0.03 * s, 0.15 * Math.PI, 0.85 * Math.PI); else { c.moveTo(X - 0.035 * s, Y - 1.66 * s + sv); c.lineTo(X + 0.035 * s, Y - 1.66 * s + sv); } c.stroke();
  // armarna: händerna på stången, eller uppe i luften när han har släppt
  [-1, 1].forEach(function (k) { var ax = X + k * 0.28 * s, ay = Y - 1.47 * s + sv, hx = blanda(X + k * 0.42 * s, tp[0] + k * 0.3 * s, u), hy = blanda(Y - 1.78 * s, tp[1], u), ex = (ax + hx) / 2 + k * 0.1 * s, ey = (ay + hy) / 2 + 0.1 * s * u; c.lineCap = 'round'; c.strokeStyle = '#232429'; c.lineWidth = 0.13 * s; c.beginPath(); c.moveTo(ax, ay); c.quadraticCurveTo(ex, ey, blanda(ex, hx, 0.75), blanda(ey, hy, 0.75)); c.stroke(); c.strokeStyle = '#8c2a22'; c.lineWidth = 0.13 * s; c.beginPath(); c.moveTo(blanda(ex, hx, 0.66), blanda(ey, hy, 0.66)); c.lineTo(blanda(ex, hx, 0.72), blanda(ey, hy, 0.72)); c.stroke(); c.fillStyle = '#7d5232'; c.beginPath(); c.arc(hx, hy, 0.065 * s, 0, TAU); c.fill(); });
  void tar;
}

// ═════════ Ett helt ögonblick ═════════
// o: { plats, tid, vind, sorter, spok, vald, tappa(i) → höjd som delen faller från, bloom: {x, h, slapp}, grop, platta, visa: antal plagg som hänger, vag }
R.rita = function (c, K, B, o) {
  var lista = [], i, sol = [0.5, -0.32], sla = B.st.filter(function (s) { return s.namn === 'sla'; })[0], langs = sla ? [sla.b[0] - sla.a[0], sla.b[1] - sla.a[1], sla.b[2] - sla.a[2]] : [1, 0, 0], ll = Math.hypot(langs[0], langs[1], langs[2]) || 1; langs = langs.map(function (v) { return v / ll; });
  var slor = B.st.filter(function (s) { return s.namn === 'sla' && !s.bit && !s.brusten; });
  slor.forEach(function (s, n) { var o2 = TK.OVER / (Math.hypot(s.b[0] - s.a[0], s.b[1] - s.a[1], s.b[2] - s.a[2]) || 1); s.fast = [n ? 0 : o2, n < slor.length - 1 ? 1 : 1 - o2]; });
  function pa(g) { var ut = g; slor.forEach(function (s) { var e = [0, 1, 2].map(function (j) { return s.b[j] - s.a[j]; }), u = e.reduce(function (v, q, j) { return v + q * (g.a[j] - s.a[j]); }, 0) / (e[0] * e[0] + e[1] * e[1] + e[2] * e[2] || 1), w; if (u < 0 || u > 1 || ut !== g) return; w = bojning(s, u) * R.BOJ; ut = {}; for (var k in g) ut[k] = g[k]; ut.a = g.a.map(function (q, j) { return q + s.boj[j] * w; }); ut.k = g.k.map(function (q, j) { return q + s.boj[j] * w; }); }); return ut; }
  function siffra(n) { var m = /\d/.exec(n || ''); return m ? +m[0] : -1; }
  function lyft(n) { return o.tappa ? o.tappa(n === 'sla' ? 9 : siffra(n)) : 0; }
  function upp(s) { var h = lyft(s.namn); if (!h) return s; return { a: [s.a[0], s.a[1] + h, s.a[2]], b: [s.b[0], s.b[1] + h, s.b[2]], boj: s.boj, fast: s.fast, ub: s.ub, mat: s.mat, namn: s.namn, bit: s.bit, brusten: s.brusten }; }
  function djup(x, y, z) { return R.p(K, x, y, z)[2]; }
  // skuggorna ligger på marken och visar var allt står
  c.save(); c.strokeStyle = 'rgba(20,14,6,0.2)'; c.lineCap = 'round';
  B.st.forEach(function (s) { var a = s.a, b = s.b, A = R.p(K, a[0] + a[1] * sol[0], 0, a[2] + a[1] * sol[1]), E = R.p(K, b[0] + b[1] * sol[0], 0, b[2] + b[1] * sol[1]); c.lineWidth = TJOCK[s.mat] * (A[3] + E[3]) * 0.6; c.beginPath(); c.moveTo(A[0], A[1]); c.lineTo(E[0], E[1]); c.stroke(); });
  if (!o.spok) { c.fillStyle = 'rgba(20,14,6,0.17)'; B.pl.forEach(function (g, j) { if (g.sten || (o.visa != null && j >= o.visa) || g.nere) return; var a = g.a, k = g.k, l = 2 * 0.9, b = 0.2, e = [a[0] + (k[0] - a[0]) * l, a[1] + (k[1] - a[1]) * l, a[2] + (k[2] - a[2]) * l]; c.beginPath(); [[a, -1], [a, 1], [e, 1], [e, -1]].forEach(function (q, n) { var p = q[0], y = Math.max(0, p[1]), P = R.p(K, p[0] + g.lx * b * q[1] + y * sol[0], 0, p[2] + g.lz * b * q[1] + y * sol[1]); if (n) c.lineTo(P[0], P[1]); else c.moveTo(P[0], P[1]); }); c.fill(); }); }
  c.restore();
  B.st.forEach(function (s0) {
    var s = upp(s0), fot = /^[kbt]\d/.test(s.namn) && !s.bit;
    if (fot && o.grop) { var g = R.p(K, s0.a[0], 0, s0.a[2]), r = (0.06 + 0.2 * o.grop) * g[3]; c.fillStyle = 'rgba(52,36,18,0.85)'; c.beginPath(); c.ellipse(g[0], g[1], r, r * 0.38, 0, 0, TAU); c.fill(); c.fillStyle = o.plats === 'strand' ? '#b8a06c' : '#5d4526'; for (i = 0; i < 7; i++) { c.beginPath(); c.ellipse(g[0] + Math.cos(i * 0.9) * r, g[1] + Math.sin(i * 0.9) * r * 0.38, r * 0.34, r * 0.2, 0, 0, TAU); c.fill(); } }
    if (fot && o.platta) { var h = 0.13, P = [[-h * 1.3, -h], [h * 1.3, -h], [h * 1.3, h], [-h * 1.3, h]].map(function (q) { return R.p(K, s0.a[0] + q[0], 0.01, s0.a[2] + q[1]); }); c.fillStyle = '#9a7448'; c.strokeStyle = '#4a3318'; c.lineWidth = 1.2; c.beginPath(); P.forEach(function (q, n) { if (n) c.lineTo(q[0], q[1]); else c.moveTo(q[0], q[1]); }); c.closePath(); c.fill(); c.stroke(); }
    if (s0.a[1] < -0.03 && fot) { var gy = R.p(K, s0.a[0], 0, s0.a[2]), ry = Math.min(0.2, 0.07 - s0.a[1]) * gy[3]; c.fillStyle = 'rgba(38,28,14,0.7)'; c.beginPath(); c.ellipse(gy[0], gy[1], ry, ry * 0.4, 0, 0, TAU); c.fill(); c.strokeStyle = 'rgba(190,180,150,0.45)'; c.lineWidth = 1.3; c.stroke(); }
    lista.push({ d: djup((s.a[0] + s.b[0]) / 2, (s.a[1] + s.b[1]) / 2, (s.a[2] + s.b[2]) / 2) - (s.namn === 'sla' ? 0.3 : 0), f: function () { stang(c, K, s, { vald: o.vald != null && o.vald === (s.namn === 'sla' ? 9 : siffra(s.namn)) && s.namn.indexOf('strava') < 0 }); if (s.namn.charAt(0) === 'k' && !s.brusten) gaffel(c, K, s, langs); } });
  });
  B.rep.forEach(function (q) {
    var P = q.p.map(function (p) { return R.p(K, p[0], p[1], p[2]); }), m = q.p[q.p.length - 1], st = q.namn.indexOf('stag') === 0;
    lista.push({ d: (P[0][2] + P[P.length - 1][2]) / 2 + 0.02, f: function () {
      var b = Math.max(1.6, 0.017 * P[0][3]); if (q.hel || st) rep(c, P, b, q.slak || !q.hel);
      if (st) { var g = R.p(K, m[0], 0, m[2]), w = g[3], ut = m[2] > 0 ? 1 : -1; if (o.plats === 'kasern') { c.fillStyle = '#8b8577'; c.strokeStyle = '#4e4a40'; c.lineWidth = 1.2; c.beginPath(); c.ellipse(g[0], g[1] - w * 0.07, w * 0.15, w * 0.11, 0, 0, TAU); c.fill(); c.stroke(); c.fillStyle = 'rgba(255,255,255,0.25)'; c.beginPath(); c.ellipse(g[0] - w * 0.04, g[1] - w * 0.11, w * 0.06, w * 0.03, -0.3, 0, TAU); c.fill(); } else { var T = R.p(K, m[0], 0.16 + Math.max(0, m[1]), m[2] + ut * 0.09), G = R.p(K, m[0], Math.max(0, m[1]), m[2]); c.lineCap = 'round'; dra(c, [G, T], w * 0.05 + 1.4, '#3d2917'); dra(c, [G, T], w * 0.05, '#8a6641'); } }
    } });
  });
  B.fog.forEach(function (f) { if (f.typ === 'klyka' || f.typ === 'bloom') return; var h = lyft(f.namn), topp = f.namn.indexOf('topp') === 0, p = [f.p[0], f.p[1] + h - (topp && f.hel ? 0.12 : 0), f.p[2]]; lista.push({ d: djup(p[0], p[1], p[2]) - (topp ? 0.08 : f.namn.indexOf('fog') === 0 ? 1.6 : 0.08), f: function () { knut(c, K, p, f.hel); } }); });
  var n = 0; B.pl.forEach(function (g) {
    if (g.sten) { lista.push({ d: djup(g.k[0], g.k[1], g.k[2] + 0.13), f: function () { var a = R.p(K, g.a[0], g.a[1], g.a[2] + 0.05), k = R.p(K, g.k[0], g.k[1], g.k[2] + 0.13), r = 0.12 * k[3]; rep(c, [a, k], Math.max(1.4, 0.014 * k[3])); c.fillStyle = '#4f4a40'; c.beginPath(); c.ellipse(k[0], k[1] + r * 0.8, r + 1.5, r * 0.86 + 1.5, 0, 0, TAU); c.fill(); c.fillStyle = '#77705f'; c.beginPath(); c.ellipse(k[0], k[1] + r * 0.8, r, r * 0.86, 0, 0, TAU); c.fill(); c.strokeStyle = '#d1b677'; c.lineWidth = 1.2; c.beginPath(); for (var j = -1; j <= 1; j++) { c.moveTo(k[0], k[1] - r * 0.1); c.quadraticCurveTo(k[0] + j * r * 1.3, k[1] + r * 0.8, k[0], k[1] + r * 1.7); } c.stroke(); } }); return; }
    var j = n++; if (o.visa != null && j >= o.visa) return; var fram = o.visa != null ? Math.min(1, o.visa - j) : 1, sort = o.sorter[j % o.sorter.length];
    lista.push({ d: djup((g.a[0] + g.k[0]) / 2, (g.a[1] + g.k[1]) / 2, (g.a[2] + g.k[2]) / 2) - 0.03, f: function () { plagg(c, K, pa(g), sort, j, { spok: o.spok, tid: o.tid, vag: o.vag, fram: fram, dropp: !o.spok && o.dropp !== false }); } });
  });
  if (o.bloom) lista.push({ d: djup(o.bloom.x, 1, -0.34 - o.bloom.slapp * 0.55), f: function () { bloom(c, K, o.bloom.x, o.bloom.h, o.bloom.slapp, o.tid); } });
  lista.sort(function (a, b) { return b.d - a.d; }); lista.forEach(function (x) { x.f(); });
};
// Vindstråk i luften, åt det håll det blåser
R.vindstrak = function (c, K, v, tid) {
  var n = Math.min(26, Math.round(Math.abs(v) * 1.7)), r = rng(5), i; if (n < 3) return; c.strokeStyle = 'rgba(255,255,255,' + Math.min(0.5, 0.12 + Math.abs(v) * 0.028) + ')'; c.lineWidth = 1.3; c.lineCap = 'round'; c.beginPath();
  for (i = 0; i < n; i++) { var x = -0.6 + r() * 3.6, y = 0.2 + r() * 1.9, fas = (r() + tid * (0.35 + Math.abs(v) * 0.06)) % 1, z = (fas - 0.5) * 4 * (v < 0 ? -1 : 1), l = (0.2 + Math.abs(v) * 0.05) * (v < 0 ? -1 : 1), a = R.p(K, x, y, z - l), b = R.p(K, x, y + 0.03, z); if (a[2] < 0.8 || b[2] < 0.8) continue; c.moveTo(a[0], a[1]); c.quadraticCurveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 4, b[0], b[1]); } c.stroke();
};
// En liten bild av en ritning, till lägret och till stranden i Valparaíso: stödens fötter på y, skala = bildpunkter per meter
R.liten = function (c, D, x, y, skala, o) {
  o = o || {}; if (!D || D.v !== 3 || !TK.klar(D)) return false; var P = TK.PLATS[o.plats || 'cerro'], V = TK.bygg(TK.avRitning(D, P, o.tvatt), P), B = TK.bild(V), m = (D.stod[0].x + D.stod[1].x) / 2, K = { B: 0, H: 0, yaw: o.yaw == null ? 0.5 : o.yaw, pitch: o.pitch == null ? 0.2 : o.pitch, dist: 9, tx: m, ty: 0, cx: x, cy: y, f: skala * 9 };
  R.rita(c, K, B, { plats: o.plats || 'cerro', tid: o.tid || 0, sorter: o.sorter || R.VILKA.uniform, grop: D.grop, platta: D.platta, vag: 0.03, dropp: false, visa: o.visa }); return true;
};
})();
