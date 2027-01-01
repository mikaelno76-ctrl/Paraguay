/* Fälttåget – uppdraget Räden på Cerrito (ft_cerrito.js). Smygande, bärande och en flykt i kanot. Reglerna: ft_cerrito_logik.js.

   Cerrito är ön där Paraguay och Paraná möts. Från 1866 var den Brasiliens bas, med arsenal, varv, kyrka och sjukstuga. Räden är
   diktad och märks så i slutkortet. Ön tas aldrig, och ingen går in i sjukstugan.
   Kartan ses uppifrån. Stående telefon: kanoterna nederst och kajen överst. Liggande: kanoterna till vänster. */
(function () {
'use strict';
var FT = window.FT, Mo = FT.Mo, U = Mo.U, L = FT.Cerrito, TAU = Math.PI * 2, MORK = '#080b0c';
(function () {
  var s = document.createElement('style');
  s.textContent = '.ce-panel{max-width:720px;margin:0 auto;background:linear-gradient(rgba(16,20,24,.94),rgba(8,10,13,.97));border:1px solid rgba(120,136,150,.5);border-radius:12px;padding:8px 10px;box-sizing:border-box;min-height:104px}' +
    '.ce-panel.sida{position:fixed;right:max(8px,env(safe-area-inset-right));top:54px;max-height:calc(100% - 62px);margin:0;overflow-y:auto;touch-action:pan-y}' +
    '.ce-panel p{margin:0 0 7px;font-size:15px;line-height:1.38;color:#e4e0d0}.ce-rad{display:grid;grid-template-columns:1.25fr 1fr 1fr;gap:7px}.ce-panel.sida .ce-rad{grid-template-columns:1fr 1fr}.ce-panel.sida .ce-rad .ce-stor{grid-column:1/-1}' +
    '.ce-panel .mo-b{padding:7px 6px;font-size:15px;min-height:46px;line-height:1.15}.ce-panel .mo-b small{display:block;font-size:12px;color:#cfc6a8}.ce-panel .mo-b.pa{border-color:#f0d48a;box-shadow:0 0 0 1px #f0d48a inset}.ce-panel .mo-b.ner{background:linear-gradient(#8a5a2a,#5e3a1a);border-color:#e0a860}' +
    '.ce-rad.tva{grid-template-columns:1.2fr 1fr}.ce-nere .mo-toast{top:auto;bottom:calc(max(10px,env(safe-area-inset-bottom)) + 156px)}' +
    '.ce-tid{height:7px;border-radius:4px;background:#0a0d10;border:1px solid #4a5660;overflow:hidden;margin:0 0 7px}.ce-tid i{display:block;height:100%;background:#c9a24a}.ce-tid.snart i{background:#d0563a}';
  document.head.appendChild(s);
})();

// ═════════ Läget på skärmen ═════════
function geo(M) {
  var por = M.portratt, topp = 48, ph = 142, pb = por ? 0 : U.klam(M.B * 0.27, 214, 300), b = M.B - pb, h = M.H - topp - (por ? ph : 0), s = por ? Math.min((b - 6) / L.V, h / (L.U + 24)) : Math.min((b - 10) / (L.U + 24), h / L.V), g = { por: por, s: s, pb: pb };
  if (por) { g.ox = (b - L.V * s) / 2; g.oy = topp + (h - L.U * s) / 2 + L.U * s; } else { g.ox = (b - L.U * s) / 2; g.oy = topp + (h - L.V * s) / 2; }
  g.x = function (u, v) { return por ? g.ox + v * s : g.ox + u * s; }; g.y = function (u, v) { return por ? g.oy - u * s : g.oy + v * s; };
  g.till = function (x, y) { return por ? [(g.oy - y) / s, (x - g.ox) / s] : [(x - g.ox) / s, (y - g.oy) / s]; };
  g.vx = function (a) { return por ? Math.sin(a) : Math.cos(a); }; g.vy = function (a) { return por ? -Math.cos(a) : Math.sin(a); };      // en riktning på ön som riktning på skärmen
  return g;
}
function ruta(g, h) { var x0 = Math.min(g.x(h.u0, h.v0), g.x(h.u1, h.v1)), x1 = Math.max(g.x(h.u0, h.v0), g.x(h.u1, h.v1)), y0 = Math.min(g.y(h.u0, h.v0), g.y(h.u1, h.v1)), y1 = Math.max(g.y(h.u0, h.v0), g.y(h.u1, h.v1)); return { x: x0, y: y0, b: x1 - x0, h: y1 - y0 }; }
function duk(M, namn, mala) { var k = M.B + 'x' + M.H + '@' + M.dpr, F = M._ce || (M._ce = {}); if (F.k !== k) { F = M._ce = { k: k, d: {} }; } if (!F.d[namn]) { var cv = U.duk(M.B * M.dpr, M.H * M.dpr), x = cv.getContext('2d'); x.setTransform(M.dpr, 0, 0, M.dpr, 0, 0); x.lineJoin = x.lineCap = 'round'; mala(x); F.d[namn] = cv; } return F.d[namn]; }
var stampel = {};
function moln(c, x, y, rx, ry, a, farg) {
  if (a <= 0.004) return; var d = stampel[farg];
  if (!d) { d = stampel[farg] = U.duk(96, 96); var q = d.getContext('2d'), gr = q.createRadialGradient(48, 48, 2, 48, 48, 48); gr.addColorStop(0, 'rgba(' + farg + ',0.9)'); gr.addColorStop(0.45, 'rgba(' + farg + ',0.42)'); gr.addColorStop(0.78, 'rgba(' + farg + ',0.1)'); gr.addColorStop(1, 'rgba(' + farg + ',0)'); q.fillStyle = gr; q.fillRect(0, 0, 96, 96); }
  c.globalAlpha = Math.min(1, a); c.drawImage(d, x - rx, y - ry, rx * 2, ry * 2); c.globalAlpha = 1;
}
function kant(c, f, b) { c.strokeStyle = MORK; c.lineWidth = b + 1.6; c.stroke(); c.strokeStyle = f; c.lineWidth = b; c.stroke(); }

// ═════════ Växter och hus ═════════
function vass(c, x, y, h, rr, ljus) { for (var k = 0; k < 5; k++) { var a = (rr() - 0.5) * 0.9; c.strokeStyle = rr() < 0.5 ? (ljus ? '#4c6a44' : '#2c4232') : (ljus ? '#5e7c4c' : '#385240'); c.lineWidth = Math.max(0.7, h * 0.08); c.beginPath(); c.moveTo(x + (rr() - 0.5) * h * 0.3, y); c.quadraticCurveTo(x + a * h * 0.3, y - h * 0.6, x + a * h * 0.7, y - h); c.stroke(); if (k % 2 === 0) { c.strokeStyle = '#5a4c34'; c.lineWidth = Math.max(0.9, h * 0.12); c.beginPath(); c.moveTo(x + a * h * 0.6, y - h * 0.86); c.lineTo(x + a * h * 0.7, y - h * 1.04); c.stroke(); } } }
function palm(c, x, y, h, rr) {
  var lut = (rr() - 0.5) * h * 0.24, tx = x + lut, ty = y - h, i;
  c.strokeStyle = MORK; c.lineWidth = Math.max(2, h * 0.085); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + lut * 0.2, y - h * 0.5, tx, ty); c.stroke(); c.strokeStyle = '#4a4436'; c.lineWidth = Math.max(1.1, h * 0.05); c.stroke();
  for (i = 0; i < 9; i++) { var a = -Math.PI * 1.08 + i * Math.PI * 1.16 / 8 + (rr() - 0.5) * 0.16, l = h * (0.34 + rr() * 0.1), ex = tx + Math.cos(a) * l, ey = ty + Math.sin(a) * l * 0.62 + h * 0.1; c.strokeStyle = i % 2 ? '#2e4a34' : '#3a5c3e'; c.lineWidth = Math.max(1.3, h * 0.055); c.beginPath(); c.moveTo(tx, ty); c.quadraticCurveTo(tx + Math.cos(a) * l * 0.55, ty + Math.sin(a) * l * 0.62 - h * 0.05, ex, ey); c.stroke(); }
  c.fillStyle = 'rgba(150,180,160,0.16)'; c.beginPath(); c.arc(tx - h * 0.05, ty - h * 0.04, h * 0.1, 0, TAU); c.fill();
}
function buske(c, x, y, r, rr) { for (var i = 0; i < 6; i++) { c.fillStyle = ['#1c3024', '#213829', '#182a20'][i % 3]; c.beginPath(); c.ellipse(x + (rr() - 0.5) * r * 1.3, y + (rr() - 0.5) * r * 0.5, r * (0.4 + rr() * 0.3), r * (0.3 + rr() * 0.2), 0, 0, TAU); c.fill(); } c.fillStyle = 'rgba(120,160,130,0.10)'; c.beginPath(); c.ellipse(x - r * 0.2, y - r * 0.2, r * 0.5, r * 0.2, 0, 0, TAU); c.fill(); }
// Ett hus snett uppifrån: tak i två fall och en långvägg nederst. f: { tak, tak2, vagg, fonster, rader }
function hus(c, R, f) {
  var vh = Math.min(R.h * 0.36, R.b * 0.4), ty = R.y - R.h * 0.04, yv = R.y + R.h - vh, mitt = ty + (yv - ty) * 0.5, ut = Math.max(2, R.b * 0.03), i;
  c.fillStyle = 'rgba(0,0,0,0.42)'; c.beginPath(); c.moveTo(R.x + 2, R.y + R.h); c.lineTo(R.x + R.b * 0.1, R.y + R.h + R.b * 0.07); c.lineTo(R.x + R.b * 1.08, R.y + R.h + R.b * 0.07); c.lineTo(R.x + R.b * 1.08, R.y + R.h * 0.2); c.lineTo(R.x + R.b, R.y); c.closePath(); c.fill();
  c.fillStyle = f.vagg; c.fillRect(R.x, yv, R.b, vh); c.strokeStyle = MORK; c.lineWidth = 1.2; c.strokeRect(R.x, yv, R.b, vh);
  if (f.plank) { c.strokeStyle = 'rgba(0,0,0,0.28)'; c.lineWidth = 0.8; for (i = 1; i < 9; i++) { c.beginPath(); c.moveTo(R.x + R.b * i / 9, yv); c.lineTo(R.x + R.b * i / 9, yv + vh); c.stroke(); } }
  c.fillStyle = f.tak2; c.beginPath(); c.moveTo(R.x - ut, mitt); c.lineTo(R.x + ut, ty); c.lineTo(R.x + R.b - ut, ty); c.lineTo(R.x + R.b + ut, mitt); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = f.tak; c.beginPath(); c.moveTo(R.x - ut, mitt); c.lineTo(R.x + R.b + ut, mitt); c.lineTo(R.x + R.b + ut, yv + vh * 0.12); c.lineTo(R.x - ut, yv + vh * 0.12); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle = 'rgba(0,0,0,0.22)'; c.lineWidth = 0.8; for (i = 1; i < (f.rader || 14); i++) { var xx = R.x + R.b * i / (f.rader || 14); c.beginPath(); c.moveTo(xx, mitt); c.lineTo(xx, yv + vh * 0.1); c.stroke(); } c.strokeStyle = 'rgba(190,210,230,0.16)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(R.x - ut, mitt); c.lineTo(R.x + R.b + ut, mitt); c.stroke();
  (f.fonster || []).forEach(function (q) { var fx = R.x + R.b * q[0], fb = Math.max(3, R.b * 0.09), fh = vh * 0.46; c.fillStyle = q[1] ? '#f2c878' : '#10161a'; c.fillRect(fx - fb / 2, yv + vh * 0.3, fb, fh); c.strokeStyle = MORK; c.lineWidth = 0.9; c.strokeRect(fx - fb / 2, yv + vh * 0.3, fb, fh); if (q[1]) U.glod(c, fx, yv + vh * 0.7, R.b * 0.26, '255,206,130', 0.3); });
}
function skepp(c, x, y, l, rr) {      // mast och rå vid kajen, med en lanterna
  c.strokeStyle = '#0c1214'; c.lineWidth = Math.max(1.6, l * 0.03); c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - l); c.moveTo(x - l * 0.2, y - l * 0.72); c.lineTo(x + l * 0.2, y - l * 0.72); c.moveTo(x - l * 0.14, y - l * 0.46); c.lineTo(x + l * 0.14, y - l * 0.46); c.stroke(); c.lineWidth = 0.7; c.beginPath(); c.moveTo(x, y - l); c.lineTo(x - l * 0.26, y); c.moveTo(x, y - l); c.lineTo(x + l * 0.26, y); c.stroke(); U.glod(c, x + rr() * 2, y - l * 0.3, l * 0.2, '255,214,150', 0.6);
}
function lada(c, x, y, b, pat) { var h = b * 0.56; c.fillStyle = pat ? '#7a6a3a' : '#8a6a44'; c.fillRect(x - b / 2, y - h, b, h); c.strokeStyle = MORK; c.lineWidth = Math.max(0.8, b * 0.07); c.strokeRect(x - b / 2, y - h, b, h); c.strokeStyle = 'rgba(0,0,0,0.35)'; c.lineWidth = Math.max(0.5, b * 0.04); c.beginPath(); c.moveTo(x - b / 2, y - h * 0.5); c.lineTo(x + b / 2, y - h * 0.5); c.stroke(); if (pat) { c.fillStyle = '#d8b048'; c.fillRect(x - b * 0.12, y - h * 0.72, b * 0.24, h * 0.4); } }

function malaOn(c, M, g) {
  var s = g.s, rr = U.rng(23), i, x, y, W = M.B, H = M.H, p;
  // floden runt om, med månljus
  c.fillStyle = '#0d1a22'; c.fillRect(0, 0, W, H); for (i = 0; i < 60; i++) moln(c, rr() * W, rr() * H, 60 + rr() * 120, 20 + rr() * 40, 0.16, rr() < 0.5 ? '30,54,68' : '8,16,22');
  c.strokeStyle = 'rgba(150,186,204,0.13)'; c.lineWidth = 1; for (i = 0; i < 130; i++) { x = rr() * W; y = rr() * H; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 8 + rr() * 22, y + (rr() - 0.5) * 1.5); c.stroke(); }
  // öns kontur
  var kontur = [], n = 64; function strand(u, v) { kontur.push([g.x(u, v), g.y(u, v)]); }
  for (i = 0; i <= 14; i++) strand(14 + 7 * Math.sin(i * 1.7), i * 40); for (i = 1; i <= 24; i++) strand(i * 38.5, 566 + 10 * Math.sin(i * 1.3) + 5 * Math.sin(i * 3.1)); for (i = 13; i >= 1; i--) strand(958 + 6 * Math.sin(i * 2.1), i * 40); for (i = 24; i >= 1; i--) strand(i * 38.5, -8 + 9 * Math.sin(i * 1.1) + 4 * Math.sin(i * 2.7));
  function bana() { c.beginPath(); kontur.forEach(function (q, k) { if (k) c.lineTo(q[0], q[1]); else c.moveTo(q[0], q[1]); }); c.closePath(); }
  bana(); c.strokeStyle = 'rgba(120,150,150,0.20)'; c.lineWidth = 12 * s; c.stroke(); bana(); c.strokeStyle = '#4a4634'; c.lineWidth = 6 * s; c.stroke(); bana(); var gr = c.createLinearGradient(g.x(0, 0), g.y(0, 0), g.x(1000, 560), g.y(1000, 560)); gr.addColorStop(0, '#1d2c25'); gr.addColorStop(0.5, '#25332a'); gr.addColorStop(1, '#2a3129'); c.fillStyle = gr; c.fill();
  c.save(); bana(); c.clip();
  for (i = 0; i < 150; i++) { p = [rr() * 1000, rr() * 560]; moln(c, g.x(p[0], p[1]), g.y(p[0], p[1]), (30 + rr() * 60) * s, (20 + rr() * 36) * s, 0.26, ['46,64,46', '18,28,24', '58,60,44'][i % 3]); }
  // upptrampade gångar mellan husen
  [[[960, 280], [900, 200], [740, 196], [620, 200], [470, 200], [300, 200], [180, 250]], [[940, 372], [740, 380], [650, 360], [430, 340], [240, 300]], [[768, 280], [700, 300], [600, 300], [420, 300]], [[650, 392], [650, 530]], [[440, 392], [440, 200]]].forEach(function (v) { for (var k = 0; k < 2; k++) { c.beginPath(); v.forEach(function (q, j) { if (j) c.lineTo(g.x(q[0], q[1]), g.y(q[0], q[1])); else c.moveTo(g.x(q[0], q[1]), g.y(q[0], q[1])); }); c.strokeStyle = k ? 'rgba(104,92,66,0.34)' : 'rgba(70,66,48,0.34)'; c.lineWidth = (k ? 9 : 19) * s; c.stroke(); } });
  for (i = 0; i < 900; i++) { x = g.x(rr() * 950, rr() * 560); y = oy(rr); var h = (5 + rr() * 8) * s; c.strokeStyle = rr() < 0.5 ? 'rgba(84,112,78,0.5)' : 'rgba(10,16,12,0.5)'; c.lineWidth = Math.max(0.6, s * 1.3); c.beginPath(); c.moveTo(x, y); c.lineTo(x + (rr() - 0.4) * h, y - h); c.stroke(); }
  function oy(r) { return g.por ? g.y(r() * 950, 0) : g.y(0, r() * 560); }
  c.restore();
  // kajen i öster med skeppen utanför
  for (i = 0; i < 12; i++) { var a0 = ruta(g, { u0: 924, u1: 990, v0: 196 + i * 14, v1: 208 + i * 14 }); c.fillStyle = i % 2 ? '#5a4a34' : '#4e402c'; c.fillRect(a0.x, a0.y, a0.b, a0.h); c.strokeStyle = MORK; c.lineWidth = 0.8; c.strokeRect(a0.x, a0.y, a0.b, a0.h); }
  [[996, 214], [1002, 290], [996, 350]].forEach(function (q) { skepp(c, g.x(q[0], q[1]), g.y(q[0], q[1]) + (g.por ? 0 : 8 * s), (g.por ? 62 : 92) * s, rr); });
  // lådor, tunnor och kol på kajen
  for (i = 0; i < 9; i++) lada(c, g.x(906 + rr() * 16, 210 + i * 17), g.y(906 + rr() * 16, 210 + i * 17), (11 + rr() * 5) * s * 1.3, false); moln(c, g.x(914, 400), g.y(914, 400), 30 * s, 22 * s, 1, '12,12,14'); moln(c, g.x(906, 412), g.y(906, 412), 22 * s, 16 * s, 1, '20,20,22');
  // allt som står upp ritas uppifrån och ner, så att det närmaste skymmer det som är bakom
  var allt = [];
  function still(u, v, fn) { allt.push([g.y(u, v), fn]); }
  for (i = 0; i < 90; i++) (function (u, v, hh) { still(u, v, function () { vass(c, g.x(u, v), g.y(u, v), hh, rr, true); }); })(6 + rr() * 80, 8 + rr() * 544, (20 + rr() * 16) * s * 1.1);
  L.MORK.forEach(function (m) { moln(c, g.x(m[0], m[1]), g.y(m[0], m[1]), m[2] * 1.5 * s, m[2] * 1.3 * s, 0.9, '8,16,14'); for (var k = 0; k < 5; k++) (function (a, d, k2) { var u = m[0] + Math.cos(a) * d, v = m[1] + Math.sin(a) * d; still(u, v, function () { if (k2 < 2) palm(c, g.x(u, v), g.y(u, v), (56 + rr() * 18) * s, rr); else buske(c, g.x(u, v), g.y(u, v), m[2] * 0.52 * s, rr); }); })(k * 1.26 + rr(), m[2] * (0.4 + rr() * 0.4), k); });
  var F = { sjuk: { tak: '#4a3230', tak2: '#3a2826', vagg: '#8a8a80', fonster: [[0.22, 1], [0.5, 1], [0.78, 1]] }, kyrka: { tak: '#46322c', tak2: '#382824', vagg: '#9a988a', fonster: [[0.5, 0]] }, verkstad: { tak: '#33363a', tak2: '#282a2e', vagg: '#4e4234', plank: 1, fonster: [[0.25, 0], [0.7, 0]] }, magasin: { tak: '#4a545c', tak2: '#3a444c', vagg: '#5e4c38', plank: 1, rader: 20, fonster: [] } };
  L.HUS.forEach(function (h) {
    var R = ruta(g, h); allt.push([R.y + R.h, function () {
      if (F[h.id]) { hus(c, R, F[h.id]); if (h.id === 'kyrka') { var kx = R.x + R.b * 0.5, ky = R.y + R.h * 0.1; c.strokeStyle = '#b8b4a0'; c.lineWidth = Math.max(1.3, 2.4 * s); c.beginPath(); c.moveTo(kx, ky); c.lineTo(kx, ky - 20 * s); c.moveTo(kx - 6 * s, ky - 13 * s); c.lineTo(kx + 6 * s, ky - 13 * s); c.stroke(); } }
      else if (h.id === 'virke') { var nn = 7; for (var k = 0; k < nn; k++) { var yy = R.y + R.h * (k + 0.5) / nn; c.fillStyle = k % 2 ? '#6a5438' : '#5a462e'; U.rund(c, R.x + (k % 3) * 3 * s, yy - R.h / nn * 0.5, R.b - (k % 2) * 6 * s, R.h / nn, 4 * s); c.fill(); c.strokeStyle = MORK; c.lineWidth = 1; c.stroke(); c.fillStyle = '#8a6e4a'; c.beginPath(); c.ellipse(R.x + R.b - 5 * s, yy, 3.4 * s, R.h / nn * 0.38, 0, 0, TAU); c.fill(); } }
      else { for (var t = 0; t < 3; t++) { var tx = g.por ? R.x + R.b * (t + 0.5) / 3 : R.x + R.b * 0.5, ty = g.por ? R.y + R.h * 0.95 : R.y + R.h * (t + 1) / 3, tb = (g.por ? R.b / 3 : R.b) * 0.48, th = (g.por ? R.h : R.h / 3) * 0.95; c.fillStyle = 'rgba(0,0,0,0.4)'; c.beginPath(); c.ellipse(tx, ty, tb * 1.1, tb * 0.25, 0, 0, TAU); c.fill(); c.beginPath(); c.moveTo(tx - tb, ty); c.lineTo(tx, ty - th); c.lineTo(tx + tb, ty); c.closePath(); c.fillStyle = '#7c7a68'; c.fill(); c.strokeStyle = MORK; c.lineWidth = 1.1; c.stroke(); c.beginPath(); c.moveTo(tx, ty - th); c.lineTo(tx + tb, ty); c.lineTo(tx + tb * 0.2, ty); c.closePath(); c.fillStyle = '#5c5c50'; c.fill(); c.fillStyle = '#14181a'; c.beginPath(); c.moveTo(tx - tb * 0.16, ty); c.lineTo(tx, ty - th * 0.5); c.lineTo(tx + tb * 0.16, ty); c.closePath(); c.fill(); } }
    }]);
  });
  allt.sort(function (a, b) { return a[0] - b[0]; }).forEach(function (a) { a[1](); });
  // Chaco på andra sidan sidoarmen
  if (!g.por && g.ox > 20) { for (i = 0; i < 40; i++) vass(c, rr() * (g.ox - 12), 60 + rr() * (H - 60), (20 + rr() * 14) * s, rr, false); }
  c.textAlign = 'center'; [['sjuk', 'La enfermería'], ['kyrka', 'La iglesia'], ['virke', 'La madera'], ['verkstad', 'El astillero'], ['talt', 'Carpas'], ['magasin', 'El almacén']].forEach(function (n2) { var h = L.HUS.filter(function (q) { return q.id === n2[0]; })[0], R = ruta(g, h); skylt(c, n2[1], R.x + R.b / 2, n2[0] === 'magasin' ? R.y + R.h * 0.3 : R.y + R.h + Math.max(11, 15 * s), n2[0] === 'magasin' ? '#f0d48a' : '#a9b6ae', Math.max(10.5, 13 * s)); });
  skylt(c, 'El muelle', g.x(g.por ? 905 : 950, g.por ? 420 : 184), g.y(g.por ? 905 : 950, g.por ? 420 : 184), '#a9b6ae', Math.max(10.5, 13 * s));
}
function skylt(c, t, x, y, farg, px) { c.font = 'italic ' + px + 'px Georgia, serif'; c.textAlign = 'center'; c.strokeStyle = 'rgba(6,9,10,0.85)'; c.lineWidth = 3; c.strokeText(t, x, y); c.fillStyle = farg; c.fillText(t, x, y); }

// ═════════ Folket ═════════
// o: { rock, rem, byxa, hud, huv: kepi|hatt|band|knut|rott, hall, steg, gevar, lador: n, slag, ligger, lykta, bred, ring }
function gubbe(c, x, y, h, o) {
  var b = h * (o.bred || 1) * 0.5, hall = o.hall || 1, k = o.gar ? Math.sin((o.steg || 0) * TAU) : 0, i;
  if (o.ring) { c.strokeStyle = o.ring; c.lineWidth = 1.8; c.beginPath(); c.ellipse(x, y, h * 0.42, h * 0.17, 0, 0, TAU); c.stroke(); }
  if (o.ligger) {      // platt på mage, med lasten bredvid
    c.fillStyle = 'rgba(0,0,0,0.4)'; c.beginPath(); c.ellipse(x, y, h * 0.5, h * 0.1, 0, 0, TAU); c.fill(); c.lineCap = 'round';
    c.beginPath(); c.moveTo(x - hall * h * 0.42, y - h * 0.04); c.lineTo(x - hall * h * 0.05, y - h * 0.06); kant(c, o.byxa, h * 0.1); c.beginPath(); c.moveTo(x - hall * h * 0.06, y - h * 0.08); c.lineTo(x + hall * h * 0.22, y - h * 0.08); kant(c, o.rock, h * 0.15); c.fillStyle = o.hud; c.beginPath(); c.arc(x + hall * h * 0.34, y - h * 0.1, h * 0.085, 0, TAU); c.fill(); if (o.lador) lada(c, x + hall * h * 0.62, y, h * 0.36, o.slag === 'p'); return;
  }
  c.fillStyle = 'rgba(0,0,0,0.42)'; c.beginPath(); c.ellipse(x + h * 0.05, y, h * 0.26, h * 0.085, 0, 0, TAU); c.fill(); c.lineCap = 'round';
  c.beginPath(); c.moveTo(x - b * 0.14, y - h * 0.4); c.lineTo(x - b * 0.18 + k * h * 0.13, y - h * 0.02); kant(c, o.byxa, h * 0.095); c.beginPath(); c.moveTo(x + b * 0.14, y - h * 0.4); c.lineTo(x + b * 0.18 - k * h * 0.13, y - h * 0.02); kant(c, o.byxa, h * 0.095);
  if (o.gevar) { c.beginPath(); c.moveTo(x - hall * b * 0.2, y - h * 0.36); c.lineTo(x - hall * b * 0.42, y - h * 1.12); c.strokeStyle = MORK; c.lineWidth = h * 0.06; c.stroke(); c.strokeStyle = '#8d949a'; c.lineWidth = h * 0.026; c.stroke(); }
  c.beginPath(); c.moveTo(x - b * 0.3, y - h * 0.74); c.quadraticCurveTo(x, y - h * 0.82, x + b * 0.3, y - h * 0.74); c.lineTo(x + b * 0.25, y - h * 0.36); c.lineTo(x - b * 0.25, y - h * 0.36); c.closePath(); c.fillStyle = o.rock; c.fill(); c.strokeStyle = MORK; c.lineWidth = Math.max(0.9, h * 0.03); c.stroke();
  if (o.rem) { c.strokeStyle = o.rem; c.lineWidth = h * 0.045; c.beginPath(); c.moveTo(x - b * 0.24, y - h * 0.72); c.lineTo(x + b * 0.2, y - h * 0.42); c.stroke(); }
  var hy = y - h * 0.88; c.fillStyle = o.hud; c.beginPath(); c.arc(x, hy, h * 0.1, 0, TAU); c.fill(); c.strokeStyle = MORK; c.lineWidth = Math.max(0.8, h * 0.026); c.stroke();
  if (o.huv === 'kepi') { c.fillStyle = '#1a2230'; c.beginPath(); c.moveTo(x - h * 0.105, hy - h * 0.02); c.lineTo(x - h * 0.085, hy - h * 0.15); c.lineTo(x + h * 0.085, hy - h * 0.15); c.lineTo(x + h * 0.105, hy - h * 0.02); c.closePath(); c.fill(); c.stroke(); c.strokeStyle = '#1a2230'; c.lineWidth = h * 0.04; c.beginPath(); c.moveTo(x + hall * h * 0.06, hy - h * 0.02); c.lineTo(x + hall * h * 0.17, hy); c.stroke(); }
  else if (o.huv === 'hatt') { c.fillStyle = '#8a7a50'; c.beginPath(); c.ellipse(x, hy - h * 0.05, h * 0.2, h * 0.055, 0, 0, TAU); c.fill(); c.stroke(); c.beginPath(); c.ellipse(x, hy - h * 0.1, h * 0.09, h * 0.07, 0, 0, TAU); c.fill(); }
  else { c.fillStyle = o.huv === 'knut' ? '#9a9a98' : o.huv === 'rott' ? '#8a4a2a' : '#15120f'; c.beginPath(); c.arc(x, hy - h * 0.02, h * 0.105, Math.PI * 0.98, TAU * 1.01); c.fill(); if (o.huv === 'knut') { c.beginPath(); c.arc(x - hall * h * 0.06, hy - h * 0.13, h * 0.045, 0, TAU); c.fill(); c.strokeStyle = MORK; c.lineWidth = h * 0.055; c.beginPath(); c.moveTo(x - hall * b * 0.5, y - h * 0.5); c.lineTo(x + hall * b * 0.34, y - h * 0.78); c.stroke(); c.strokeStyle = '#6a5a3a'; c.lineWidth = h * 0.025; c.stroke(); } if (o.huv === 'band') { c.strokeStyle = '#b8a888'; c.lineWidth = h * 0.035; c.beginPath(); c.moveTo(x - h * 0.1, hy - h * 0.03); c.lineTo(x + h * 0.1, hy - h * 0.03); c.stroke(); } }
  if (o.lador) { for (i = 0; i < o.lador; i++) lada(c, x + (o.lador > 1 ? (i ? 1 : -1) * h * 0.24 : hall * h * 0.05), y - h * 0.94 - (o.lador > 1 ? -h * 0.1 : 0), h * 0.46, o.slag === 'p'); c.beginPath(); c.moveTo(x + hall * b * 0.28, y - h * 0.7); c.lineTo(x + hall * b * 0.4, y - h * 0.96); kant(c, o.hud, h * 0.055); }
  else { c.beginPath(); c.moveTo(x + hall * b * 0.26, y - h * 0.68); c.lineTo(x + hall * b * (o.lykta ? 0.56 : 0.38), y - h * (o.lykta ? 0.5 : 0.42) ); kant(c, o.rock, h * 0.07); }
  if (o.lykta) { var lx = x + hall * b * 0.62, ly = y - h * 0.42; c.fillStyle = '#1a140e'; c.fillRect(lx - h * 0.05, ly - h * 0.07, h * 0.1, h * 0.15); c.fillStyle = '#ffe2a0'; c.fillRect(lx - h * 0.03, ly - h * 0.045, h * 0.06, h * 0.1); U.glod(c, lx, ly, h * 0.6, '255,214,140', 0.55); }
}
var KLAD = {
  vakt: { rock: '#3a4a66', rem: '#d8d2c0', byxa: '#c4bfae', hud: '#a9784e', huv: 'kepi', gevar: true }, sergeant: { rock: '#3a4a66', rem: '#c9a24a', byxa: '#8a8a88', hud: '#8a5e3c', huv: 'kepi' },
  takeda: { rock: '#22201e', byxa: '#1a1816', hud: '#b89468', huv: 'knut', ring: 'rgba(240,212,138,0.9)' }, bloom: { rock: '#6e4430', byxa: '#4a4234', hud: '#c09070', huv: 'rott', bred: 1.5 }, barare: { rock: '#8d8168', byxa: '#7a705a', hud: '#7c5236', huv: 'band' }
};
function klad(n, x) { var o = {}; for (var k in KLAD[n]) o[k] = KLAD[n][k]; for (k in x) o[k] = x[k]; return o; }

// Lyktskenet: strålar som tar slut där ett hus står i vägen, så att bilden visar exakt det reglerna räknar med
function sken(c, g, v, S) {
  var n = 18, r = L.P.syn / S.marg, x0 = g.x(v.u, v.v), y0 = g.y(v.u, v.v), i; c.beginPath(); c.moveTo(x0, y0);
  for (i = 0; i <= n; i++) { var a = v.a - L.P.halv + 2 * L.P.halv * i / n, e = [v.u + Math.cos(a) * r, v.v + Math.sin(a) * r], f = L.fri([v.u, v.v], e); c.lineTo(g.x(v.u + Math.cos(a) * r * f, v.v + Math.sin(a) * r * f), g.y(v.u + Math.cos(a) * r * f, v.v + Math.sin(a) * r * f)); }
  c.closePath(); var m = v.m, fg = m > 0.05 ? '255,' + Math.round(200 - 110 * m) + ',' + Math.round(120 - 70 * m) : '255,206,128', gr = c.createRadialGradient(x0, y0, 2, x0, y0, r * g.s); gr.addColorStop(0, 'rgba(' + fg + ',0.5)'); gr.addColorStop(0.6, 'rgba(' + fg + ',0.22)'); gr.addColorStop(1, 'rgba(' + fg + ',0.07)'); c.fillStyle = gr; c.fill(); c.strokeStyle = 'rgba(' + fg + ',0.2)'; c.lineWidth = 0.8; c.stroke();
}
// Det någon säger: portugisiskan stort, översättningen under
function bubbla(c, M, x, y, t, sv, a, farg) {
  c.globalAlpha = a; c.font = 'italic 14px Georgia, serif'; var b1 = c.measureText(t).width; c.font = '12px Georgia, serif'; var b2 = sv ? c.measureText(sv).width : 0, b = Math.min(Math.max(b1, b2) + 18, M.B - 12), h = sv ? 40 : 25, bx = U.klam(x - b / 2, 6, M.B - b - 6), by = Math.max(54, y - h - 8);
  U.rund(c, bx, by, b, h, 8); c.fillStyle = 'rgba(14,18,22,0.92)'; c.fill(); c.strokeStyle = farg || 'rgba(190,200,210,0.6)'; c.lineWidth = 1.1; c.stroke(); c.textAlign = 'center'; c.fillStyle = '#f3ecd6'; c.font = 'italic 14px Georgia, serif'; c.fillText(t, bx + b / 2, by + 17, b - 10); if (sv) { c.fillStyle = '#b9c2c6'; c.font = '12px Georgia, serif'; c.fillText(sv, bx + b / 2, by + 33, b - 10); } c.globalAlpha = 1;
}
function kanot(c, x, y, l, a, last, folk) {      // sedd uppifrån. a: stävens riktning på skärmen
  c.save(); c.translate(x, y); c.rotate(a); c.beginPath(); c.moveTo(l * 0.5, 0); c.quadraticCurveTo(l * 0.2, -l * 0.15, -l * 0.46, -l * 0.085); c.quadraticCurveTo(-l * 0.5, 0, -l * 0.46, l * 0.085); c.quadraticCurveTo(l * 0.2, l * 0.15, l * 0.5, 0); c.closePath(); c.fillStyle = '#5a4430'; c.fill(); c.strokeStyle = MORK; c.lineWidth = 1.4; c.stroke(); c.beginPath(); c.ellipse(0, 0, l * 0.36, l * 0.068, 0, 0, TAU); c.fillStyle = '#2c2118'; c.fill();
  for (var i = 0; i < last.length && i < 10; i++) { c.fillStyle = last[i] === 'p' ? '#a08a44' : '#8a6a44'; c.fillRect(-l * 0.24 + (i >> 1) * l * 0.1, (i % 2 ? 0.004 : -0.05) * l, l * 0.085, l * 0.045); c.strokeStyle = MORK; c.lineWidth = 0.7; c.strokeRect(-l * 0.24 + (i >> 1) * l * 0.1, (i % 2 ? 0.004 : -0.05) * l, l * 0.085, l * 0.045); }
  (folk || []).forEach(function (f) { c.beginPath(); c.arc(l * f[0], 0, l * 0.05, 0, TAU); c.fillStyle = f[1]; c.fill(); c.strokeStyle = MORK; c.lineWidth = 1; c.stroke(); c.beginPath(); c.arc(l * f[0], 0, l * 0.026, 0, TAU); c.fillStyle = f[2]; c.fill(); if (f[3] != null) { c.strokeStyle = '#8a7450'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(l * f[0], 0); c.lineTo(l * (f[0] - 0.07 + 0.1 * Math.sin(f[3])), (f[4] || 1) * l * 0.17); c.stroke(); } });
  c.restore();
}
function lasten(S) { var l = [], i; for (i = 0; i < S.lador.g; i++) l.push('g'); for (i = 0; i < S.lador.p; i++) l.push('p'); return l; }

// ═════════ Bilden: ön ═════════
function ritaOn(M, c) {
  var S = M.s, g = geo(M), s = g.s, fh = 46 * s * (g.por ? 1.06 : 1), i, T = S.takeda; c.drawImage(duk(M, 'on', function (x) { malaOn(x, M, g); }), 0, 0, M.B, M.H);
  // kanoterna i vassen
  var last = lasten(S); for (i = 0; i < 3; i++) kanot(c, g.x(26, 246 + i * 36), g.y(26, 246 + i * 36), 58 * s, g.por ? -0.12 : -Math.PI / 2 + 0.12, last.filter(function (_, k) { return k % 3 === i; }));
  // vägen de bär längs
  if (S.fas === 'bar') { c.setLineDash([3, 7]); c.strokeStyle = 'rgba(190,214,170,0.5)'; c.lineWidth = 2; c.beginPath(); S.vag.p.forEach(function (q, k) { if (k) c.lineTo(g.x(q[0], q[1]), g.y(q[0], q[1])); else c.moveTo(g.x(q[0], q[1]), g.y(q[0], q[1])); }); c.stroke(); c.setLineDash([]); }
  S.vakter.forEach(function (v) { if (!v.nere && !v.borta) sken(c, g, v, S); });
  // målet
  if (S.fas === 'smyg') { var px = g.x(L.PORT[0], L.PORT[1]), py = g.y(L.PORT[0], L.PORT[1]), pu = M.lugn ? 0.5 : 0.5 + 0.5 * Math.sin(S.t * 3); c.strokeStyle = 'rgba(240,212,138,' + (0.5 + 0.4 * pu) + ')'; c.lineWidth = 2; c.setLineDash([5, 4]); c.beginPath(); c.arc(px, py, (17 + 3 * pu) * s + 4, 0, TAU); c.stroke(); c.setLineDash([]); }
  // dit Takeda är på väg
  if (T.vag.length && T.jagar == null) { var m = T.vag[T.vag.length - 1]; c.strokeStyle = 'rgba(240,212,138,0.55)'; c.setLineDash([2, 6]); c.lineWidth = 1.6; c.beginPath(); c.moveTo(g.x(T.u, T.v), g.y(T.u, T.v)); T.vag.forEach(function (q) { c.lineTo(g.x(q[0], q[1]), g.y(q[0], q[1])); }); c.stroke(); c.setLineDash([]); c.beginPath(); c.arc(g.x(m[0], m[1]), g.y(m[0], m[1]), 5, 0, TAU); c.stroke(); }
  if (T.jagar != null) { var jv = S.vakter[T.jagar]; c.strokeStyle = 'rgba(232,120,80,0.95)'; c.lineWidth = 2; c.beginPath(); c.ellipse(g.x(jv.u, jv.v), g.y(jv.u, jv.v), 24 * s, 11 * s, 0, 0, TAU); c.stroke(); }
  var allt = [];
  S.vakter.forEach(function (v) {
    if (v.borta || v.gomd) return; var x = g.x(v.u, v.v), y = g.y(v.u, v.v), hall = g.vx(v.a) < 0 ? -1 : 1;
    if (v.nere) { allt.push([y - 2, function () { gubbe(c, x, y, fh, klad('vakt', { ligger: true, hall: hall })); c.strokeStyle = '#c9b98e'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x - 2, y - fh * 0.15); c.lineTo(x + 2, y); c.moveTo(x + 4, y - fh * 0.15); c.lineTo(x + 7, y); c.stroke(); }]); return; }
    allt.push([y, function () { gubbe(c, x, y, fh, klad(v.d.sen ? 'sergeant' : 'vakt', { hall: hall, lykta: true, gar: !!v.d.slinga && !v.paus && !v.mot && !M.lugn, steg: v.steg })); if (v.m > 0.04) { c.strokeStyle = 'rgba(10,12,14,0.8)'; c.lineWidth = 5; c.beginPath(); c.arc(x, y - fh * 1.34, 7, 0, TAU); c.stroke(); c.strokeStyle = v.m > 0.6 ? '#f0603a' : '#f0c05a'; c.lineWidth = 3; c.beginPath(); c.arc(x, y - fh * 1.34, 7, -Math.PI / 2, -Math.PI / 2 + TAU * v.m); c.stroke(); } }]);
  });
  if (S.rojas != null) { var ru = S.rojasU, rv = S.rojasV, rx = g.x(ru, rv), ry = g.y(ru, rv); allt.push([ry, function () { c.globalAlpha = U.klam((S.t - S.rojasT) / 2.5, 0.15, 1); gubbe(c, rx, ry, fh, klad('vakt', { hall: -1, lykta: true, hud: '#b58a62', ring: 'rgba(150,214,140,0.9)' })); c.globalAlpha = 1; }]); }
  if (S.bar && S.fas === 'bar') S.bar.forEach(function (b) { if (b.s <= 2 && !b.last) return; var p = L.pa(S.vag, b.s), q = L.pa(S.vag, b.s + b.mot * 8), x = g.x(p[0], p[1]), y = g.y(p[0], p[1]), dx = g.x(q[0], q[1]) - x; allt.push([y, function () { gubbe(c, x, y, fh * (b.bloom ? 1.16 : 0.98), klad(b.bloom ? 'bloom' : 'barare', { hall: dx < 0 ? -1 : 1, gar: !S.ner && !M.lugn, steg: b.steg, lador: b.last ? b.last.length : 0, slag: b.last ? b.last[0] : null, ligger: b.ligger > 0.5 })); }]); });
  if (!T.inne) { var tx = g.x(T.u, T.v), ty = g.y(T.u, T.v), dold = L.morkt(T.u, T.v); allt.push([ty + 0.5, function () { c.globalAlpha = dold ? 0.62 : 1; gubbe(c, tx, ty, fh, klad('takeda', { hall: g.vx(T.a) < 0 ? -1 : 1, gar: T.gar && !M.lugn, steg: S.t * 2.4, ligger: false })); c.globalAlpha = 1; }]); }
  allt.sort(function (a, b) { return a[0] - b[0]; }).forEach(function (a) { a[1](); });
  // kanoternas namnskylt, när ingen annan är där
  if (S.fas === 'smyg' && S.t < 14) skylt(c, 'Las canoas', g.x(g.por ? 30 : 46, g.por ? 400 : 360), g.y(g.por ? 30 : 46, g.por ? 400 : 360), '#c9d6c4', Math.max(11, 13 * s));
  // det som sägs
  M.bub = (M.bub || []).filter(function (b) { return M.t - b.t < b.T; });
  M.bub.forEach(function (b) { var v = b.vakt != null ? S.vakter[b.vakt] : null, u0 = v ? v.u : b.u, v0 = v ? v.v : b.v, a = Math.min(1, (M.t - b.t) * 6, (b.T - (M.t - b.t)) * 2.5); bubbla(c, M, g.x(u0, v0), g.y(u0, v0) - fh * 1.15, b.text, b.sv, Math.max(0, a), b.farg); });
  if (S.larm) { c.fillStyle = 'rgba(200,60,30,' + (M.lugn ? 0.08 : 0.06 + 0.05 * Math.sin(S.t * 9)) + ')'; c.fillRect(0, 0, M.B, M.H); }
}

// ═════════ Bilden: floden ═════════
function fgeo(M) {
  var por = M.portratt, topp = 48, pb = por ? 0 : U.klam(M.B * 0.27, 214, 300), W = M.B - pb, H = M.H - topp - (por ? 116 : 0), F = M.s.flykt, g = { por: por, W: W, H: H, topp: topp };
  if (por) { g.s = W / 300; g.x = function (s, x) { return W / 2 + x * g.s; }; g.y = function (s) { return topp + H * 0.76 - (s - F.s) * g.s; }; g.fram = (H * 0.8) / g.s; } else { g.s = H / 290; g.x = function (s) { return W * 0.2 + (s - F.s) * g.s; }; g.y = function (s, x) { return topp + H / 2 + x * g.s; }; g.fram = (W * 0.85) / g.s; }
  return g;
}
// Vass och palmer som bilder, målade en gång: floden rullar, och då ska inte varje strå ritas om i varje bildruta
var smaBilder = {};
function bild1(namn) {
  if (smaBilder[namn]) return smaBilder[namn]; var nr = +namn.slice(-1), rr = U.rng(71 + nr * 13 + namn.length), d, x;
  if (namn.indexOf('vass') === 0) { d = U.duk(120, 108); x = d.getContext('2d'); x.lineCap = 'round'; vass(x, 60, 96, 60, rr, namn.charAt(4) === 'l'); } else { d = U.duk(200, 160); x = d.getContext('2d'); x.lineCap = 'round'; palm(x, 100, 150, 100, rr); }
  return (smaBilder[namn] = d);
}
function fx(n) { var v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); }
function ritaFloden(M, c) {
  var S = M.s, F = S.flykt, g = fgeo(M), s = g.s, i, k, a = F.s - 180, b = F.s + g.fram + 60, x, y;
  c.fillStyle = '#0d1b24'; c.fillRect(0, 0, M.B, M.H);
  function strak(s0, x0, s1, x1) { c.moveTo(g.x(s0, x0), g.y(s0, x0)); c.lineTo(g.x(s1, x1), g.y(s1, x1)); }
  // månens glitter i strömmen
  for (k = 0; k < 2; k++) { c.strokeStyle = k ? 'rgba(160,196,214,0.20)' : 'rgba(70,104,122,0.34)'; c.lineWidth = k ? 1.1 : 2; c.beginPath(); for (i = Math.floor(a / 16); i < b / 16; i++) { var xx = (fx(i + k * 999) - 0.5) * 200, ll = 8 + 20 * fx(i * 3.7 + k), dr = M.lugn ? 0 : (M.t * 9) % 16; strak(i * 16 - dr, xx, i * 16 + ll - dr, xx + 2); } c.stroke(); }
  // stränderna: Chaco på den ena sidan, öarna på den andra, och vass däremellan. På det öppna vattnet finns ingen vass.
  [-1, 1].forEach(function (sd) {
    c.beginPath(); for (i = Math.floor(a / 40) - 1; i <= b / 40 + 1; i++) { var su = i * 40, opp = U.mjuk((su - L.OPPET[0] + 60) / 120) * U.mjuk((L.OPPET[1] + 60 - su) / 120), kx = sd * (104 + 7 * Math.sin(i * 1.7 + sd) + opp * (sd > 0 ? 70 : 24)); x = g.x(su, kx); y = g.y(su, kx); if (i === Math.floor(a / 40) - 1) c.moveTo(x, y); else c.lineTo(x, y); }
    c.lineTo(g.x(b + 80, sd * 260), g.y(b + 80, sd * 260)); c.lineTo(g.x(a - 80, sd * 260), g.y(a - 80, sd * 260)); c.closePath(); c.fillStyle = '#16241e'; c.fill(); c.strokeStyle = 'rgba(96,110,86,0.5)'; c.lineWidth = 2.4 * s; c.stroke();
  });
  // det öppna vattnets mynning mot huvudfåran
  for (i = Math.floor(a / 7); i < b / 7; i++) { var ss = i * 7 + 5 * fx(i), sd2 = i % 2 ? 1 : -1, op = ss > L.OPPET[0] && ss < L.OPPET[1], vx0 = sd2 * ((op ? 118 : 72) + 30 * fx(i * 1.9)); if (op && sd2 > 0) continue; var hh = (17 + 12 * fx(i * 2.3)) * s * 0.8; x = g.x(ss, vx0); y = g.y(ss, vx0); var vb = bild1('vass' + (op ? 'm' : 'l') + (((i % 8) + 8) % 8)); c.drawImage(vb, x - hh, y + hh * 0.4 - hh * 1.6, hh * 2, hh * 1.8); }
  for (i = Math.floor(a / 90); i < b / 90; i++) { var sp = i * 90 + 40 * fx(i * 5.1), sx = (i % 2 ? 1 : -1) * (138 + 22 * fx(i * 7.7)); if (sp > L.OPPET[0] - 40 && sp < L.OPPET[1] + 40 && sx > 0) continue; var ph2 = (52 + 16 * fx(i)) * s * 0.8; c.drawImage(bild1('palm' + (((i % 4) + 4) % 4)), g.x(sp, sx) - ph2, g.y(sp, sx) - ph2 * 1.5, ph2 * 2, ph2 * 1.6); }
  // grundet, där slupen inte kommer över
  if (b > L.GRUND - 60 && a < L.GRUND + 120) { for (i = 0; i < 9; i++) { var gs = L.GRUND + 10 + (i % 3) * 26, gx = -74 + i * 18.5; c.fillStyle = 'rgba(150,138,100,0.24)'; c.beginPath(); c.ellipse(g.x(gs, gx), g.y(gs, gx), 20 * s, 9 * s, g.por ? 0 : Math.PI / 2, 0, TAU); c.fill(); } skylt(c, 'El banco', g.x(L.GRUND + 30, 0), g.y(L.GRUND + 30, 0), '#d8cfa8', 13); }
  if (b > L.P.slang - 40) { c.strokeStyle = 'rgba(240,212,138,0.7)'; c.setLineDash([6, 6]); c.lineWidth = 2; c.beginPath(); strak(L.P.slang, -96, L.P.slang, 96); c.stroke(); c.setLineDash([]); skylt(c, 'Las líneas propias', g.x(L.P.slang + 14, 0), g.y(L.P.slang + 14, 0), '#f0d48a', 14); }
  // döda träd i vattnet
  L.STOCKAR.forEach(function (q, n) { if (q[0] < a || q[0] > b || F.stotta[n]) return; x = g.x(q[0], q[1]); y = g.y(q[0], q[1]); c.strokeStyle = 'rgba(170,200,214,0.35)'; c.lineWidth = 1.2; c.beginPath(); c.ellipse(x, y + 3 * s, 22 * s, 7 * s, 0, 0, TAU); c.stroke(); c.beginPath(); c.moveTo(x - 17 * s, y + 2 * s); c.lineTo(x + 16 * s, y - 3 * s); kant(c, '#6a5840', 6 * s); c.beginPath(); c.moveTo(x + 2 * s, y); c.lineTo(x + 8 * s, y - 15 * s); c.moveTo(x - 7 * s, y); c.lineTo(x - 12 * s, y - 12 * s); kant(c, '#5a4a36', 3 * s); });
  // vaktbåtarna och lyktorna
  F.lyktor.forEach(function (l) {
    if (l.s < a - 200 || l.s > b + 40) return; x = g.x(l.s, l.x); y = g.y(l.s, l.x);
    if (!l.slackt) { var ri = L.lyktRikt(l, F.t), n = 14, gr = c.createRadialGradient(x, y, 3, x, y, 250 * s); gr.addColorStop(0, 'rgba(255,214,140,0.62)'); gr.addColorStop(0.5, 'rgba(255,206,128,0.3)'); gr.addColorStop(1, 'rgba(255,206,128,0.05)'); c.fillStyle = gr; c.beginPath(); c.moveTo(x, y); for (i = 0; i <= n; i++) { var an = ri - 0.24 + 0.48 * i / n, es = l.s + Math.cos(an) * 250, ex = l.x + Math.sin(an) * 250 / 1.5; c.lineTo(g.x(es, ex), g.y(es, ex)); } c.closePath(); c.fill(); }
    c.save(); c.translate(x, y); c.rotate(g.por ? Math.PI / 2 : Math.PI); var bl = (l.typ === 'skepp' ? 92 : 46) * s, bb = bl * (l.typ === 'skepp' ? 0.17 : 0.2); c.beginPath(); c.moveTo(bl * 0.5, 0); c.quadraticCurveTo(bl * 0.2, -bb, -bl * 0.46, -bb * 0.7); c.lineTo(-bl * 0.46, bb * 0.7); c.quadraticCurveTo(bl * 0.2, bb, bl * 0.5, 0); c.closePath(); c.fillStyle = l.typ === 'skepp' ? '#2a2c2e' : '#4a4238'; c.fill(); c.strokeStyle = MORK; c.lineWidth = 1.6; c.stroke(); if (l.typ === 'skepp') { c.fillStyle = '#15171a'; c.beginPath(); c.arc(0, 0, bb * 0.5, 0, TAU); c.fill(); c.strokeStyle = '#55585c'; c.lineWidth = 1.4; c.stroke(); } else for (i = -1; i < 2; i++) { c.fillStyle = '#3a4a66'; c.beginPath(); c.arc(i * bl * 0.2, 0, bl * 0.07, 0, TAU); c.fill(); } c.restore();
    if (!l.slackt) U.glod(c, x, y, 20 * s, '255,230,170', 0.9);
  });
  // slupen som jagar
  if (F.slup) { x = g.x(F.slup.s, F.slup.x == null ? F.x * 0.7 : F.slup.x); y = g.y(F.slup.s, F.x * 0.7); var nara = y < M.H + 60 && x > -60; if (nara) { c.save(); c.translate(x, y); c.rotate(g.por ? -Math.PI / 2 : 0); var sl = 62 * s; c.beginPath(); c.moveTo(sl * 0.5, 0); c.quadraticCurveTo(sl * 0.2, -sl * 0.17, -sl * 0.45, -sl * 0.12); c.lineTo(-sl * 0.45, sl * 0.12); c.quadraticCurveTo(sl * 0.2, sl * 0.17, sl * 0.5, 0); c.closePath(); c.fillStyle = '#5a4a3a'; c.fill(); c.strokeStyle = MORK; c.lineWidth = 1.5; c.stroke(); for (i = 0; i < 4; i++) { var ar = M.lugn ? 0 : 0.35 * Math.sin(M.t * 4.4); c.strokeStyle = '#9a8a68'; c.lineWidth = 1.6; [-1, 1].forEach(function (q) { c.beginPath(); c.moveTo((i - 1.6) * sl * 0.17, q * sl * 0.1); c.lineTo((i - 1.6 + ar) * sl * 0.17, q * sl * 0.33); c.stroke(); }); c.fillStyle = '#3a4a66'; c.beginPath(); c.arc((i - 1.6) * sl * 0.17, 0, sl * 0.055, 0, TAU); c.fill(); } c.restore(); U.glod(c, x, y - (g.por ? sl * 0.4 : 0), 44 * s, '255,214,140', 0.5); } }
  // de tre kanoterna, i rad
  var last = lasten(S), pd = M.t * 5.2; for (k = 2; k >= 0; k--) { var ks = F.s - k * 33, kx2 = F.spar && F.spar[k] != null ? F.spar[k] : F.x; x = g.x(ks, kx2); y = g.y(ks, kx2); kanot(c, x, y, 42 * s, (g.por ? -Math.PI / 2 : 0) + U.klam(F.vx / 260, -0.3, 0.3), last.filter(function (_, n) { return n % 3 === k; }), [[0.34, '#8d8168', '#15120f', M.lugn ? null : pd + k, 1], [-0.38, k === 0 ? '#22201e' : k === 1 ? '#6e4430' : '#8d8168', k === 0 ? '#9a9a98' : k === 1 ? '#8a4a2a' : '#15120f', M.lugn ? null : pd + k + 1, -1]]); }
  if (F.belyst) { c.strokeStyle = 'rgba(255,190,110,0.85)'; c.lineWidth = 1.8; c.beginPath(); c.arc(g.x(F.s - 33, F.x), g.y(F.s - 33, F.x), 62 * s, 0, TAU); c.stroke(); }
  (M.skott || []).forEach(function (q) { var u = (M.t - q.t) / 0.7; if (u > 1) return; U.glod(c, q.x, q.y, 30 * s * (1 + u), '255,220,150', 1 - u); });
  // hur nära de är att bli sedda
  if (!S.larm && F.misst > 0.02) { var mb = Math.min(190, g.W * 0.5), mx = (g.por ? g.W / 2 : g.x(F.s - 20, 0)) - mb / 2, my = g.por ? g.topp + g.H * 0.93 : g.topp + g.H - 40; mx = Math.max(8, mx); c.fillStyle = 'rgba(8,11,13,0.8)'; U.rund(c, mx - 3, my - 3, mb + 6, 13, 6); c.fill(); c.fillStyle = F.misst > 0.65 ? '#e0603a' : '#e0b04a'; c.fillRect(mx, my, mb * F.misst, 7); skylt(c, 'Sospechan', mx + mb / 2, my + 24, '#e6d8b0', 12); }
}

// ═════════ Panelen ═════════
function panel(M) {
  var S = M.s, sida = M.portratt ? '' : ' sida', br = M.portratt ? '' : ' style="width:' + Math.round(geo(M).pb - 16) + 'px"', h = '<div class="ce-panel' + sida + '"' + br + '>';
  if (S.slut) { M.dom(''); return; }
  if (S.fas === 'smyg') h += '<p>' + U.esc(M.tips) + '</p>' + (S.larmOm != null ? '<div class="ce-tid snart"><i style="width:100%"></i></div>' : '');
  else if (S.fas === 'bar') {
    var n = L.antal(S), inn = S.bar.reduce(function (a, b) { return a + (b.last ? b.last.length : 0); }, 0);
    h += '<div class="ce-tid"><i></i></div><p class="ce-rakn">' + rakning(S) + '</p><div class="ce-rad"><button class="mo-b ce-stor' + (S.ner ? ' ner pa' : '') + '" data-ce="ner">' + (S.ner ? 'Arriba otra vez' : '¡Al suelo!') + '<small>' + (S.ner ? 'están tendidos en el pasto' : 'todos se tiran al suelo') + '</small></button>' +
      '<button class="mo-b" data-ce="slag">' + (S.vill === 'g' ? 'Toman fusiles' : 'Toman cartuchos') + '<small>toca para cambiar</small></button><button class="mo-b gron" data-ce="hem"' + (S.hemat ? ' disabled' : '') + '>Retirarse<small>' + (S.hemat ? 'todos van de camino' : n + inn < 10 ? 'aún son pocos cajones' : 'con lo que tienen') + '</small></button></div>';
  } else h += '<p class="ce-rakn">' + rakning(S) + '</p><div class="ce-rad tva"><button class="mo-b' + (M.portratt ? '' : ' ce-stor') + '" data-ce="kula"' + (S.flykt.kula < 1 ? ' disabled' : '') + '>Villalba: apaga el farol<small>' + (S.flykt.kula < 1 ? 'ya disparó' : 'un solo disparo, y se oye') + '</small></button><button class="mo-b" data-ce="kasta">Tirar un cajón<small>más liviano y más rápido</small></button></div>';
  M.el.classList.toggle('ce-nere', M.portratt && S.fas !== 'flykt');      // på stående telefon ligger magasinet överst, och där får inga meddelanden stå i vägen
  M.dom(h + '</div>'); M.panelFas = S.fas;
}
function rakning(S) { var f = L.forband(S.lador.g, S.lador.p); return 'Cajones de fusiles: ' + S.lador.g + ', de cartuchos: ' + S.lador.p + ' <span style="color:#b9c2c6">(' + L.antal(S) + ' de ' + L.P.ladorMest + ' cajones)</span><br>' + (f.n ? 'Alcanza para ' + f.n + ' unidades con ' + f.skott + ' cargas cada una.' : 'Hacen falta fusiles y cartuchos.'); }
function uppdatera(M) { var S = M.s, r = M.under.querySelector('.ce-rakn'), t = M.under.querySelector('.ce-tid'); if (r) { var h = rakning(S); if (r._h !== h) { r._h = h; r.innerHTML = h; } } if (t && S.fas === 'bar') { var k = U.klam(S.avlos / L.P.avlos, 0, 1); t.firstChild.style.width = Math.round(k * 100) + '%'; t.classList.toggle('snart', S.avlos < L.P.varna + 4); } }
function tips(M, t) { if (M.tips === t) return; M.tips = t; if (M.s.fas === 'smyg') panel(M); }
function sag(M, id, x, T) {      // en rad ur talmanuset: portugisiskan, med översättning
  var r = FT.TAL && FT.TAL.rad(id); if (!r) return; M.bub = (M.bub || []).filter(function (b) { return !b.pt || M.t - b.t < 1.2 && b.vakt !== x.vakt; }); var b = { pt: true, text: r.text, sv: r.sv, t: M.t, T: T || 2.6 }; for (var k in x) b[k] = x[k]; M.bub.push(b); if (FT.Tal && M.ljud.pa && !M.test) FT.Tal.spela(id, { inteOver: true, volym: x.vol || 0.8 });
}
function valjVag(M) {
  var S = M.s, hinder = { nord: 4, mitt: 5, syd: 6 }, varn = { nord: 'Por ahí pasa la ronda del norte.', mitt: 'Por ahí pasa la ronda del descampado.', syd: 'Por ahí pasa la ronda del astillero.' };
  M.kort('<h2>Están en la puerta</h2><p>Rojas está ahí con la gorra del centinela y el farol en la mano, si alcanzó a tomarlos. Bloom se encarga del candado. En el juncal esperan seis de la gente de las canoas para empezar a cargar.</p><p>¿Por qué camino van? Es el mismo de ida y de vuelta.</p>',
    L.VAGAR.map(function (w) { var r = !S.vakter[hinder[w.id]].nere; return [w.namn + (r ? '. ' + varn[w.id] : w.id === 'mitt' ? '. El más corto, pero varios lo ven.' : '. Más largo, pero más oscuro.'), function () { L.oppna(S, w.id); M.fortsatt(); M.toast('Bloom está rompiendo el candado. Los demás vienen en camino. Ordena al suelo cuando alguien mire.', 5); panel(M); }, r ? '' : 'gron']; }));
}
// ═════════ Det som händer ═════════
var KALL = ['cer_pt_kaj', 'cer_pt_mor', 'cer_pt_mate'];
function hantera(M) {
  var S = M.s, h; while ((h = S.hand.shift())) {
    var t = h.typ, J = M.ljud;
    if (t === 'rop') { if (h.nr === 0) { M.varv = (M.varv || 0) + 1; sag(M, 'cer_pt_alerta', { vakt: h.vakt }); J.ton(440, 400, 0.5, 'triangle', 0.05); } else { if (h.rojas) sag(M, 'cer_pt_estou', { u: S.rojasU, v: S.rojasV, farg: 'rgba(150,214,140,0.9)' }); else sag(M, 'cer_pt_estou', { vakt: h.vakt }); J.ton(392 - h.nr * 26, 360 - h.nr * 26, 0.42, 'triangle', 0.045); } if (h.nr === 3) { M.pratT = 6; if (S.fas === 'smyg' && M.varv === 1) tips(M, 'Cuatro centinelas se llaman entre sí. Los tres que hacen la ronda nunca llaman: nadie los echa de menos hasta que llega el relevo.'); } }
    else if (t === 'tystnad') { J.illa(); M.toast('Nadie contesta. La cadena queda en silencio y alguien va a mirar. ¡Apúrense!', 5); tips(M, 'Tienen unos veinte segundos antes de que den la alarma.'); }
    else if (t === 'tagen') { J.ton(150, 90, 0.18, 'sine', 0.09); J.brus(0.12, 400, 0.8, 0.05); }
    else if (t === 'gomd') { M.toast('Atado, amordazado y escondido.', 2.6); }
    else if (t === 'oppet') { M.toast('No hay oscuridad cerca. El centinela quedó a la vista, y si alguien lo ve darán la alarma.', 4.5); }
    else if (t === 'rojas') { if (h.vakt === 1) { M.toast('Rojas toma la gorra y el farol del centinela y se para junto al almacén. Ahora contesta él en la cadena.', 5); tips(M, 'Ve a la puerta del almacén.'); } else { M.toast('Rojas tiene que ocupar este puesto. Pero solo puede estar en un lugar, y el centinela del almacén también llama.', 5.5); } }
    else if (t === 'ingen') M.toast('Ese centinela también llama, y Rojas ya ocupa un puesto. En el próximo llamado habrá silencio.', 5);
    else if (t === 'sergeant') M.toast('Al sargento lo esperaban en el muelle. En medio minuto lo van a echar de menos.', 5);
    else if (t === 'halsar') { sag(M, 'cer_pt_sarg', { vakt: h.vakt }, 2.6); M.sen = [[2.7, function () { sag(M, 'cer_pt_lugnt', { u: S.rojasU, v: S.rojasV, farg: 'rgba(150,214,140,0.9)' }, 2.8); }]]; }
    else if (t === 'undrar') { J.ton(520, 620, 0.16, 'triangle', 0.06); sag(M, 'cer_pt_quem', { vakt: h.vakt, farg: 'rgba(240,160,90,0.9)' }, 1.8); }
    else if (t === 'porten') valjVag(M);
    else if (t === 'oppen') { J.brus(0.2, 900, 1, 0.1); J.klang(0.5); M.toast('El candado está abierto. Los cajones dicen Boston, Massachusetts.', 4); }
    else if (t === 'ner' || t === 'upp') { J.brus(0.14, 1400, 0.7, 0.035); panel(M); }
    else if (t === 'lyft') J.brus(0.08, 260, 0.9, 0.06, 0, 'lowpass');
    else if (t === 'lastad') { J.ton(190, 150, 0.08, 'triangle', 0.06); panelSnart(M); }
    else if (t === 'fullt') { M.toast('Las canoas no cargan más. Llámalos de vuelta.', 4); }
    else if (t === 'varna') { J.klang(1); J.klang(0.8); M.toast('Suena la campana de la iglesia. Pronto llega el relevo.', 4.5); }
    else if (t === 'hemat') panel(M);
    else if (t === 'tappad') J.plask(0.6);
    else if (t === 'larm') { for (var k = 0; k < 4; k++) J.slag('klang', 0.24, k * 0.34); J.illa(); var v = h.vakt != null ? S.vakter[h.vakt] : null; if (S.fas !== 'flykt') { sag(M, 'cer_pt_larm', v && !v.nere ? { vakt: h.vakt, farg: 'rgba(240,110,70,0.95)' } : { u: 800, v: 210, farg: 'rgba(240,110,70,0.95)' }, 4); if (S.fas === 'bar') M.toast(h.varfor === 'avlosning' ? 'Llegó el relevo y los puestos están vacíos. ¡Corran!' : '¡Alarma! Todos corren hacia las canoas.', 4.5); } else M.toast('Los han visto. ¡Una lancha sale a perseguirlos!', 4); panel(M); }
    else if (t === 'flykt') { M.fasT = M.t; J.styrka('flod', 0.5, 1); M.toast(S.larm ? '¡Al riacho! Una lancha los persigue. Manténganse junto al juncal y tiren cajones si se acerca demasiado.' : 'Al riacho, en silencio. Manténganse fuera de la luz.', 5.5); panel(M); }
    else if (t === 'stock') { J.brus(0.4, 260, 0.9, 0.2, 0, 'lowpass'); M.toast('La canoa choca con un árbol muerto y caen cajones al agua.', 3.4); }
    else if (t === 'kastad') { J.plask(0.8); panel(M); }
    else if (t === 'overbord') { J.plask(0.7); M.toast('Un cajón recibe un disparo y cae al agua.', 2.6); }
    else if (t === 'kanot') { J.illa(); M.toast('La lancha alcanza la última canoa. Los que iban en ella nadan hasta la orilla, pero los cajones se perdieron.', 4.5); }
    else if (t === 'grund') M.toast('La lancha encalla detrás de ustedes.', 3.5);
    else if (t === 'skott') { J.kanon(0.35); var g = fgeo(M), F = S.flykt; M.skott = (M.skott || []).slice(-4); M.skott.push({ t: M.t, x: g.x(F.slup.s + 10, F.x * 0.7), y: g.y(F.slup.s + 10, F.x * 0.7) }); }
    else if (t === 'slackt') { J.kanon(0.5); J.klang(0.7); M.toast(S.larm ? 'El farol se apaga.' : 'El farol se apaga. Pero el disparo se oyó.', 3); panel(M); }
    else if (t === 'slut') slut(M);
  }
}
function panelSnart(M) { uppdatera(M); }
function slut(M) {
  var S = M.s, b = L.betyg(S), rader = [], rub, V = { takeda: 'Un centinela vio a Takeda.', barare: 'Un centinela vio a los que cargaban.', hittad: 'Alguien encontró a un centinela atado.', tystnad: 'El llamado dio la vuelta y faltó una voz.', sergeant: 'El sargento nunca llegó al muelle.', avlosning: 'El relevo llegó antes de que se fueran.', floden: 'Un farol se detuvo sobre ustedes en el río.' };
  if (S.slut === 'larm') { rub = 'Dieron la alarma'; rader.push(V[S.varfor] + ' Suena la campana de la iglesia y de las carpas sale gente corriendo. Llegan a las canoas, pero sin ningún cajón.'); }
  else if (!b.lador) { rub = 'Canoas vacías'; rader.push((S.larm ? V[S.varfor] + ' ' : '') + 'Todos volvieron. Los cajones están en el fondo del río o siguen en el almacén.'); }
  else {
    rub = b.grad === 'lysande' ? 'Como si nunca hubieran estado ahí' : b.grad === 'nederlag' ? 'Muy poco para tanto esfuerzo' : 'A casa con la carga'; if (S.larm) rader.push(V[S.varfor] || V.floden); else rader.push('Cuando el relevo de la mañana hace su ronda, los centinelas están atados entre los arbustos, ilesos y furiosos. En el almacén hay muchos estantes vacíos.');
    rader.push('Tienen ' + b.gevar + ' cajones de carabinas y ' + b.patroner + ' de cartuchos. ' + (b.forband ? 'Alcanza para ' + (b.forband === 1 ? 'una unidad' : b.forband === 2 ? 'dos unidades' : 'tres unidades') + ', con cartuchos para ' + b.skott + (b.skott === 1 ? ' carga' : ' cargas') + '.' + ' Cuando se acaben no habrá más: en Paraguay nadie puede hacer cartuchos metálicos.' : 'Sin fusiles y cartuchos a la vez no valen nada.'));
  }
  rader.push('En la realidad no hubo una incursión así. Pero la isla existió. Desde 1866 Cerrito fue la base de Brasil donde se juntan los ríos, con arsenal, astillero, iglesia y enfermería. Y las carabinas existieron: la caballería brasileña recibió durante la guerra carabinas de repetición Spencer, con siete tiros en el depósito.');
  M.dom(''); M.klar({ grad: b.grad, rubrik: rub, rader: rader, data: { gevar: b.gevar, patroner: b.patroner, forband: b.forband, skott: b.skott, larm: b.larm, skadad: S.skadad || 'takeda' } });
}

var DEF = {
  id: 'cerrito', titel: 'La incursión en Cerrito',
  intro: ['1868. Todo lo que necesitan los aliados pasa por una sola isla: Cerrito, donde se juntan los ríos Paraguay y Paraná. Ahí hay arsenal, astillero, iglesia y enfermería.', 'En el almacén hay cajones de Boston. Carabinas que se cargan por atrás y disparan siete tiros, con cartuchos metálicos que aguantan la lluvia.', 'La isla no se puede tomar. Pero esta noche algunos cajones van a cambiar de dueño.'],
  hjalp: [{ finger: '<b>Toca el suelo</b> y Takeda va hasta ahí en silencio. <b>Toca a un centinela</b> y él lo rodea por detrás y lo reduce.', mus: '<b>Haz clic en el suelo</b> y Takeda va hasta ahí en silencio, o muévelo con las flechas. <b>Haz clic en un centinela</b> y él lo rodea por detrás y lo reduce. La barra espaciadora elige al más cercano.' },
    'Mantente fuera de la luz de los faroles. En el juncal y entre las palmeras no se lo ve.', 'Cuatro centinelas se llaman entre sí cada veinticuatro segundos. Si uno calla, dan la alarma. Rojas habla portugués y puede ocupar el puesto de <b>un solo</b> centinela.', 'Ve al almacén. Después cargan los demás: ordena <b>¡Al suelo!</b> cuando alguien mire hacia ellos.'],
  pilar: function () { return true; },
  init: function (M) {
    M.lugn = Mo.lugnt(); M.s = L.nytt({ rnd: M.rnd, marg: Mo.marg(M.krig, 'takeda') }); M.bub = []; M.skott = []; M.sen = []; M.varv = 0; M.pratT = 9; M.pratN = 0; M.tips = 'Takeda está en el juncal. Espera el primer llamado y mira quiénes contestan.'; M.peka = null;
    if (!M.under._ce) { M.under._ce = true; M.under.addEventListener('click', function (ev) { var b = ev.target.closest('[data-ce]'); if (!b || M.paus || M.slut) return; M.ljud.start(); M.ljud.klick(); knapp(M, b.getAttribute('data-ce')); }); }
    M.dom('');
  },
  borja: function (M) { var J = M.ljud; J.slinga('syrsor'); J.slinga('natt'); J.slinga('flod'); J.styrka('syrsor', 0.5, 2); J.styrka('natt', 0.5, 2); J.styrka('flod', 0.22, 2); panel(M); },
  storlek: function (M) { if (M.s && M.s.fas && M.panelFas !== undefined || M.s && M.under.firstChild) panel(M); },
  steg: function (M, dt) {
    var S = M.s, K = M.tangenter, sx = (K.ArrowRight ? 1 : 0) - (K.ArrowLeft ? 1 : 0), sy = (K.ArrowDown ? 1 : 0) - (K.ArrowUp ? 1 : 0), styr;
    if (S.fas === 'flykt') { styr = M.portratt ? sx : sy; if (!styr && M.peka != null) styr = U.klam((M.peka - S.flykt.x) / 16, -1, 1); var F = S.flykt; F.spar = F.spar || [F.x, F.x, F.x]; F.spar[0] = F.x; F.spar[1] += (F.x - F.spar[1]) * Math.min(1, 2.6 * dt); F.spar[2] += (F.spar[1] - F.spar[2]) * Math.min(1, 2.6 * dt); }
    else styr = M.portratt ? [-sy, sx] : [sx, sy];
    L.steg(S, dt, styr); M.sen = M.sen.filter(function (q) { q[0] -= dt; if (q[0] <= 0) { q[1](); return false; } return true; });
    // lite småprat mellan ropen: de är unga, trötta och långt hemifrån
    if (S.fas !== 'flykt' && !S.larm) { M.pratT -= dt; if (M.pratT <= 0) { M.pratT = 19; var l = S.vakter.filter(function (v) { return !v.nere && !v.borta && !v.mot && v.d.kedja == null; }), v = l[M.pratN % Math.max(1, l.length)]; if (v && !S.rop) sag(M, KALL[M.pratN++ % KALL.length], { vakt: v.i, vol: 0.5 }, 3.8); } }
    hantera(M); if (M.slut) return;
    if (S.fas === 'smyg' && S.t > 2 && !M.tips2 && S.takeda.u > 110) { M.tips2 = true; }
    uppdatera(M);
    M.status(S.fas === 'smyg' ? (S.larmOm != null ? 'Darán la alarma en ' + Math.ceil(S.larmOm) + ' s' : S.rop ? 'Se están llamando' : 'Próximo llamado en ' + Math.ceil(S.ropT) + ' s') : S.fas === 'bar' ? (S.larm ? '¡Alarma!' : S.larmOm != null ? 'Darán la alarma en ' + Math.ceil(S.larmOm) + ' s' : 'Relevo en ' + Math.floor(Math.max(0, S.avlos) / 60) + ':' + ('0' + Math.floor(Math.max(0, S.avlos) % 60)).slice(-2)) : 'A casa en ' + Math.max(0, Math.round((L.P.slang - S.flykt.s) / 10) * 10) + ' m');
  },
  rita: function (M, c) { if (M.s.fas === 'flykt') ritaFloden(M, c); else ritaOn(M, c); },
  ner: function (M, p) { tryck(M, p, true); },
  dra: function (M, p, ner) { if (M.s.fas === 'flykt' && ner) tryck(M, p, false); },
  upp: function (M) { M.peka = null; },
  tangent: function (M, k, ner) {
    if (!ner) return; var S = M.s;
    if (S.fas === 'smyg' || S.fas === 'bar') { if (k === ' ' && S.fas === 'bar') { knapp(M, 'ner'); return; } if (k === ' ' || k === 'Enter') { var T = S.takeda, b = null, bd = 190; S.vakter.forEach(function (v, i) { var d = Math.hypot(v.u - T.u, v.v - T.v); if (!v.nere && !v.borta && d < bd) { bd = d; b = i; } }); if (b != null) L.ta(S, b); return; } }
    if (S.fas === 'bar') { if (k === '1' || k === 'n') knapp(M, 'ner'); else if (k === '2') knapp(M, 'slag'); else if (k === '3') knapp(M, 'hem'); }
    else if (S.fas === 'flykt') { if (k === '1' || k === ' ') knapp(M, 'kula'); else if (k === '2' || k === 'k') knapp(M, 'kasta'); }
  }
};
function tryck(M, p, ny) {
  var S = M.s; if (S.fas === 'flykt') { var g = fgeo(M); M.peka = U.klam(g.por ? (p.x - g.W / 2) / g.s : (p.y - g.topp - g.H / 2) / g.s, -92, 92); return; } if (!ny) return;
  var o = geo(M), b = null, bd = Math.max(26, 34 * o.s); S.vakter.forEach(function (v, i) { if (v.nere || v.borta) return; var d = Math.hypot(o.x(v.u, v.v) - p.x, o.y(v.u, v.v) - 20 * o.s - p.y); if (d < bd) { bd = d; b = i; } });
  if (b != null) { L.ta(S, b); return; } var q = o.till(p.x, p.y); L.ga(S, q[0], q[1]);
}
function knapp(M, a) { var S = M.s; if (a === 'ner') L.ner(S, !S.ner); else if (a === 'slag') { S.vill = S.vill === 'g' ? 'p' : 'g'; panel(M); } else if (a === 'hem') L.geAv(S); else if (a === 'kula') L.skjut(S); else if (a === 'kasta') L.kasta(S); hantera(M); }
Mo.spel.cerrito = function (opt) { return Mo.scen(DEF, opt); };
})();
