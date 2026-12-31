/* Fälttåget – maskinrummets bild. Yberás ångmaskin i genomskärning: skrov och panna målas en gång
   till ett lager, allt som rör sig och lyser ritas varje bild. Stöket före avgång (verktyg, trasor,
   spill, aska) och smutsen som följer med det ritas här; reglerna ligger i ft_maskin.js.
   Världen är 1000 × 560 enheter, samma mått som zonerna i ft_maskin_ui.js. */
(function () {
'use strict';
var FT = window.FT, R = FT.MaskinRit = {};
var X0 = -60, Y0 = -40, BW = 1200, BH = 640, bg = null, sm = null, TAU = Math.PI * 2;
var AX = 920, AY = 330, VEVR = 42, STAKE = 136;      // axelns mitt, vevens radie, vevstakens längd

// Var sakerna ligger när man kommer ner, och var de hör hemma
R.SAK = {
  nyckel: { x: 792, y: 366, rot: 0.12, r: 26 }, hammare: { x: 648, y: 256, rot: -0.1, r: 26 }, kanna: { x: 706, y: 508, rot: 1.35, r: 26 },
  trassel: { x: 812, y: 306, rot: 0, r: 24 }, trasor: { x: 296, y: 492, rot: 0, r: 30 }, spill: { x: 215, y: 524, rot: 0, r: 36 },
  krus: { x: 392, y: 512, rot: 0, r: 34 }, aska: { x: 205, y: 470, rot: 0, r: 30 }
};
R.MAL = { tavla: { x: 650, y: 130, w: 124, h: 108 }, tunna: { x: 598, y: 430, w: 58, h: 74 } };
R.HEM = { nyckel: { x: 678, y: 182, rot: Math.PI / 2 }, hammare: { x: 712, y: 180, rot: Math.PI / 2 }, kanna: { x: 748, y: 207, rot: 0 }, trassel: { x: 627, y: 446, rot: 0 }, trasor: { x: 627, y: 446, rot: 0 } };

function sl(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function gr(c, x0, y0, x1, y1, st) { var g = c.createLinearGradient(x0, y0, x1, y1); for (var i = 0; i < st.length; i += 2) g.addColorStop(st[i], st[i + 1]); return g; }
function rg(c, x, y, r0, r1, st) { var g = c.createRadialGradient(x, y, r0, x, y, r1); for (var i = 0; i < st.length; i += 2) g.addColorStop(st[i], st[i + 1]); return g; }
function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.lineTo(x + w - r, y); c.quadraticCurveTo(x + w, y, x + w, y + r); c.lineTo(x + w, y + h - r); c.quadraticCurveTo(x + w, y + h, x + w - r, y + h); c.lineTo(x + r, y + h); c.quadraticCurveTo(x, y + h, x, y + h - r); c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y); c.closePath(); }
function mix(a, b, k) { return 'rgb(' + Math.round(a[0] + (b[0] - a[0]) * k) + ',' + Math.round(a[1] + (b[1] - a[1]) * k) + ',' + Math.round(a[2] + (b[2] - a[2]) * k) + ')'; }
function cirkel(c, x, y, r) { c.beginPath(); c.arc(x, y, r, 0, TAU); }
// mässing: k = 0 anlupen och flottig, 1 putsad
function mL(k) { return mix([138, 118, 70], [255, 236, 160], k); }
function mM(k) { return mix([96, 80, 40], [212, 168, 60], k); }
function mD(k) { return mix([50, 42, 22], [118, 86, 26], k); }
function massing(c, x, y, w, h, k, lodrat) { c.fillStyle = lodrat ? gr(c, x, 0, x + w, 0, [0, mD(k), 0.3, mL(k), 0.55, mM(k), 1, mD(k)]) : gr(c, 0, y, 0, y + h, [0, mM(k), 0.25, mL(k), 0.6, mM(k), 1, mD(k)]); c.fillRect(x, y, w, h); }
function stal(c, x, y, w, h, lodrat, mork) { var a = mork ? '#2a2724' : '#4c4842', b = mork ? '#6f6a63' : '#cfc8be', m = mork ? '#46423d' : '#8e8880'; c.fillStyle = lodrat ? gr(c, x, 0, x + w, 0, [0, a, 0.3, b, 0.55, m, 1, a]) : gr(c, 0, y, 0, y + h, [0, m, 0.25, b, 0.6, m, 1, a]); c.fillRect(x, y, w, h); }
function nit(c, x, y, r) { c.fillStyle = 'rgba(0,0,0,0.55)'; cirkel(c, x + r * 0.35, y + r * 0.45, r * 1.05); c.fill(); c.fillStyle = '#6d665d'; cirkel(c, x, y, r); c.fill(); c.fillStyle = 'rgba(225,215,195,0.75)'; cirkel(c, x - r * 0.35, y - r * 0.35, r * 0.38); c.fill(); }
function bult(c, x, y, r, k) { c.fillStyle = 'rgba(0,0,0,0.5)'; cirkel(c, x + 0.5, y + 0.7, r * 1.1); c.fill(); c.fillStyle = k == null ? '#5d574f' : mM(k); c.beginPath(); for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3 + 0.3; c[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * r, y + Math.sin(a) * r); } c.closePath(); c.fill(); c.fillStyle = k == null ? 'rgba(220,210,190,0.55)' : mL(k); cirkel(c, x - r * 0.25, y - r * 0.25, r * 0.35); c.fill(); }
// rör längs en bruten linje
function ror(c, p, w, a, m, l) {
  function drag(dx) { c.beginPath(); c.moveTo(p[0] + dx, p[1] + dx); for (var i = 2; i < p.length; i += 2) c.lineTo(p[i] + dx, p[i + 1] + dx); c.stroke(); }
  c.lineJoin = 'round'; c.lineCap = 'butt';
  c.strokeStyle = 'rgba(0,0,0,0.45)'; c.lineWidth = w + 2; drag(1.2); c.strokeStyle = a; c.lineWidth = w; drag(0); c.strokeStyle = m; c.lineWidth = w * 0.6; drag(-w * 0.1); c.strokeStyle = l; c.lineWidth = w * 0.16; drag(-w * 0.24); c.lineCap = 'round';
}
function tra(c, x, y, w, h, fro, ton) {
  var a = ton || [74, 50, 24];
  c.fillStyle = gr(c, 0, y, 0, y + h, [0, mix(a, [255, 230, 180], 0.12), 0.2, mix(a, [0, 0, 0], 0), 1, mix(a, [0, 0, 0], 0.4)]); c.fillRect(x, y, w, h);
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
  var lod = h > w * 1.2, n = Math.max(3, Math.round((lod ? w : h) / 3.2));
  for (var i = 0; i < n; i++) { c.strokeStyle = sl(fro + i) > 0.5 ? 'rgba(0,0,0,0.16)' : 'rgba(255,225,170,0.05)'; c.lineWidth = 0.5 + sl(fro + i * 3) * 0.8; c.beginPath(); if (lod) { var gx = x + (i + 0.5) * w / n; c.moveTo(gx, y); for (var yy = y; yy <= y + h; yy += 24) c.lineTo(gx + Math.sin(yy * 0.03 + fro + i) * 1.1, yy); } else { var gy = y + (i + 0.5) * h / n; c.moveTo(x, gy); for (var xx = x; xx <= x + w; xx += 24) c.lineTo(xx, gy + Math.sin(xx * 0.03 + fro + i) * 1.1); } c.stroke(); }
  c.restore(); c.strokeStyle = 'rgba(0,0,0,0.55)'; c.lineWidth = 1; c.strokeRect(x, y, w, h);
}
function puff(c, x, y, r, a) { if (a <= 0.01) return; c.fillStyle = rg(c, x, y, 0, r, [0, 'rgba(244,244,240,' + a + ')', 0.55, 'rgba(236,236,232,' + a * 0.45 + ')', 1, 'rgba(230,230,226,0)']); cirkel(c, x, y, r); c.fill(); }

// ═════════ Lagret som målas en gång ═════════
function byggBg(K) {
  var d = document.createElement('canvas'); d.width = Math.round(BW * K); d.height = Math.round(BH * K);
  var c = d.getContext('2d'); c.scale(K, K); c.translate(-X0, -Y0); c.lineCap = 'round'; c.lineJoin = 'round';
  var x, y, i, j, v, X1 = X0 + BW;
  c.fillStyle = '#1c1209'; c.fillRect(X0, Y0, BW, BH);
  // bordläggningen
  for (i = 0, y = 30; y < 500; y += 26, i++) {
    v = sl(i * 3.1); c.fillStyle = 'rgb(' + Math.round(54 + v * 18) + ',' + Math.round(35 + v * 11) + ',' + Math.round(18 + v * 7) + ')'; c.fillRect(X0, y, BW, 26);
    for (j = 0; j < 6; j++) { var gy = y + 3 + j * 4 + sl(i * 7 + j) * 2; c.strokeStyle = sl(i + j * 5) > 0.45 ? 'rgba(0,0,0,0.13)' : 'rgba(255,220,170,0.045)'; c.lineWidth = 0.5 + sl(j * 9 + i) * 0.8; c.beginPath(); c.moveTo(X0, gy); for (x = X0; x <= X1; x += 40) c.lineTo(x, gy + Math.sin(x * 0.013 + i * 2 + j) * 1.7); c.stroke(); }
    for (j = 0; j < 3; j++) { x = X0 + sl(i * 11 + j * 3) * BW; c.strokeStyle = 'rgba(0,0,0,0.55)'; c.lineWidth = 1; c.beginPath(); c.moveTo(x, y + 1); c.lineTo(x, y + 25); c.stroke(); c.fillStyle = 'rgba(0,0,0,0.6)'; cirkel(c, x - 5, y + 7, 1.2); c.fill(); cirkel(c, x + 5, y + 19, 1.2); c.fill(); c.fillStyle = 'rgba(200,180,150,0.25)'; cirkel(c, x - 5.3, y + 6.7, 0.5); c.fill(); cirkel(c, x + 4.7, y + 18.7, 0.5); c.fill(); }
    if (sl(i * 5.7) > 0.55) { x = X0 + sl(i * 2.3) * BW; c.fillStyle = 'rgba(20,10,4,0.5)'; c.beginPath(); c.ellipse(x, y + 13, 5, 3, 0, 0, TAU); c.fill(); c.strokeStyle = 'rgba(0,0,0,0.2)'; c.lineWidth = 0.7; c.beginPath(); c.ellipse(x, y + 13, 9, 5.5, 0, 0, TAU); c.stroke(); }
    c.fillStyle = 'rgba(0,0,0,0.6)'; c.fillRect(X0, y, BW, 1.6); c.fillStyle = 'rgba(255,225,170,0.06)'; c.fillRect(X0, y + 1.6, BW, 0.8);
  }
  // fukt nere vid slaget
  c.fillStyle = gr(c, 0, 410, 0, 500, [0, 'rgba(10,14,12,0)', 1, 'rgba(10,14,12,0.45)']); c.fillRect(X0, 410, BW, 90);
  // spanten
  for (x = 30; x < X1; x += 110) {
    c.fillStyle = gr(c, x + 18, 0, x + 40, 0, [0, 'rgba(0,0,0,0.42)', 1, 'rgba(0,0,0,0)']); c.fillRect(x + 18, 30, 22, 470);
    tra(c, x, 28, 18, 474, x, [70, 46, 22]);
    c.fillStyle = 'rgba(255,220,160,0.10)'; c.fillRect(x + 1, 28, 1.6, 474);
    for (y = 54; y < 500; y += 52) { c.fillStyle = 'rgba(0,0,0,0.5)'; cirkel(c, x + 9, y, 2.4); c.fill(); c.fillStyle = 'rgba(190,160,110,0.35)'; cirkel(c, x + 8.4, y - 0.6, 1.1); c.fill(); }
  }
  // däcket ovanför: balkvägare och däcksbalkarnas ändträ
  c.fillStyle = gr(c, 0, Y0, 0, 34, [0, '#0e0703', 1, '#2a1a0c']); c.fillRect(X0, Y0, BW, 70);
  tra(c, X0, 24, BW, 14, 3, [64, 42, 20]);
  for (x = 0; x < X1; x += 90) {
    c.fillStyle = 'rgba(0,0,0,0.4)'; c.fillRect(x + 3, 26, 26, 14);
    c.fillStyle = gr(c, x, 0, x + 26, 0, [0, '#2b1a0b', 0.4, '#5a3c1e', 1, '#2e1c0c']); c.fillRect(x, -8, 26, 38); c.strokeStyle = 'rgba(0,0,0,0.6)'; c.lineWidth = 1; c.strokeRect(x, -8, 26, 38);
    c.strokeStyle = 'rgba(0,0,0,0.22)'; c.lineWidth = 0.7; for (j = 1; j < 5; j++) { c.beginPath(); c.ellipse(x + 13, 12, j * 3, j * 4, 0, 0, TAU); c.stroke(); }
  }
  // durken
  c.fillStyle = gr(c, 0, 500, 0, 600, [0, '#45311a', 0.35, '#33220f', 1, '#120c06']); c.fillRect(X0, 500, BW, 100);
  for (i = 0, x = -140; x < 1260; x += 46, i++) { var x2 = x + (x - 500) * 0.3; c.fillStyle = 'rgba(' + (sl(i * 4.4) > 0.5 ? '0,0,0' : '255,220,170') + ',' + (0.03 + sl(i) * 0.05) + ')'; c.beginPath(); c.moveTo(x, 500); c.lineTo(x + 46, 500); c.lineTo(x2 + 60, 600); c.lineTo(x2, 600); c.fill(); c.strokeStyle = 'rgba(0,0,0,0.55)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x, 500); c.lineTo(x2, 600); c.stroke(); c.strokeStyle = 'rgba(255,225,170,0.06)'; c.lineWidth = 0.6; c.beginPath(); c.moveTo(x + 1.5, 500); c.lineTo(x2 + 1.8, 600); c.stroke(); }
  c.fillStyle = 'rgba(0,0,0,0.6)'; c.fillRect(X0, 498.5, BW, 2.2); c.fillStyle = 'rgba(255,225,170,0.12)'; c.fillRect(X0, 500.7, BW, 1);
  // hjulhusets öppning: natt och flod
  c.fillStyle = gr(c, 0, 120, 0, 520, [0, '#070d12', 0.5, '#0c171d', 0.86, '#10252c', 0.87, '#16323a', 1, '#0a181d']); c.fillRect(780, 120, 260, 400);
  for (i = 0; i < 26; i++) { c.fillStyle = 'rgba(220,230,255,' + (0.25 + sl(i * 3) * 0.5) + ')'; cirkel(c, 790 + sl(i) * 240, 128 + sl(i * 2.2) * 150, 0.4 + sl(i * 5) * 0.6); c.fill(); }
  c.fillStyle = 'rgba(8,14,12,0.9)'; c.beginPath(); c.moveTo(780, 446); for (x = 780; x <= 1040; x += 10) c.lineTo(x, 440 - Math.abs(Math.sin(x * 0.07)) * 9 - sl(x) * 6); c.lineTo(1040, 468); c.lineTo(780, 468); c.fill();
  // rökuptaget
  c.fillStyle = gr(c, 168, 0, 216, 0, [0, '#151312', 0.3, '#48423c', 0.5, '#35302b', 1, '#100e0d']); c.fillRect(168, Y0, 48, 222);
  for (y = 20; y < 170; y += 74) { c.fillStyle = gr(c, 166, 0, 218, 0, [0, '#1c1917', 0.3, '#5a534b', 1, '#141210']); c.fillRect(166, y, 52, 7); for (x = 172; x < 216; x += 8) nit(c, x, y + 3.5, 1.3); }
  // pannan
  var px = 140, py = 170, pw = 290, ph = 300;
  c.fillStyle = 'rgba(0,0,0,0.45)'; rr(c, px + 6, py + 8, pw, ph + 22, 30); c.fill();
  c.fillStyle = '#4a443e'; c.fillRect(258, 128, 56, 50); c.fillStyle = gr(c, 258, 0, 314, 0, [0, '#221f1c', 0.35, '#6a635a', 1, '#24211e']); c.fillRect(258, 128, 56, 50); c.strokeStyle = '#141210'; c.lineWidth = 2; c.strokeRect(258, 128, 56, 50);
  for (x = 264; x < 312; x += 9) nit(c, x, 172, 1.4);
  c.fillStyle = gr(c, px, py, px + pw, py + ph, [0, '#2a2623', 0.45, '#5d564e', 0.7, '#4a443d', 1, '#23201d']); rr(c, px, py, pw, ph, 30); c.fill();
  c.save(); rr(c, px, py, pw, ph, 30); c.clip();
  for (i = 0; i < 6; i++) { c.fillStyle = 'rgba(' + (sl(i * 9) > 0.5 ? '255,240,220' : '0,0,0') + ',' + (0.025 + sl(i * 2) * 0.035) + ')'; c.fillRect(px + (i % 2) * 145, py + Math.floor(i / 2) * 100, 145, 100); }
  c.fillStyle = gr(c, 0, py, 0, py + 70, [0, 'rgba(255,240,215,0.10)', 1, 'rgba(255,240,215,0)']); c.fillRect(px, py, pw, 70);
  c.fillStyle = gr(c, 0, py + ph - 90, 0, py + ph, [0, 'rgba(0,0,0,0)', 1, 'rgba(0,0,0,0.45)']); c.fillRect(px, py + ph - 90, pw, 90);
  for (i = 0; i < 26; i++) { x = px + 10 + sl(i * 1.7) * (pw - 20); y = py + 10 + sl(i * 4.1) * 200; c.fillStyle = gr(c, 0, y, 0, y + 30 + sl(i) * 50, [0, 'rgba(120,62,24,0.20)', 1, 'rgba(120,62,24,0)']); c.fillRect(x, y, 1.6 + sl(i * 3), 30 + sl(i) * 50); }
  c.restore();
  c.strokeStyle = '#12100e'; c.lineWidth = 3; rr(c, px, py, pw, ph, 30); c.stroke();
  [100, 200].forEach(function (dy) { c.fillStyle = 'rgba(0,0,0,0.55)'; c.fillRect(px + 2, py + dy, pw - 4, 1.8); c.fillStyle = 'rgba(255,240,215,0.10)'; c.fillRect(px + 2, py + dy + 1.8, pw - 4, 1); for (x = px + 12; x < px + pw - 6; x += 13) nit(c, x, py + dy - 5, 1.9); });
  c.fillStyle = 'rgba(0,0,0,0.5)'; c.fillRect(px + 145, py + 4, 1.8, 196); for (y = py + 22; y < py + 196; y += 13) if (Math.abs(y - py - 100) > 8) nit(c, px + 151, y, 1.9);
  for (x = px + 26; x < px + pw - 20; x += 13) { nit(c, x, py + 10, 2); nit(c, x, py + ph - 10, 2); }
  for (y = py + 30; y < py + ph - 24; y += 13) { nit(c, px + 10, y, 2); nit(c, px + pw - 10, y, 2); }
  // manluckan
  c.fillStyle = 'rgba(0,0,0,0.5)'; c.beginPath(); c.ellipse(205, 252, 25, 19, 0, 0, TAU); c.fill();
  c.fillStyle = gr(c, 180, 232, 230, 270, [0, '#6e675e', 1, '#2a2622']); c.beginPath(); c.ellipse(203, 250, 24, 18, 0, 0, TAU); c.fill(); c.strokeStyle = '#141210'; c.lineWidth = 1.5; c.stroke();
  c.fillStyle = gr(c, 0, 244, 0, 257, [0, '#7a736a', 1, '#34302b']); c.fillRect(175, 245, 56, 10); c.strokeStyle = '#141210'; c.lineWidth = 1; c.strokeRect(175, 245, 56, 10); bult(c, 203, 250, 4.5);
  // namnskylten
  c.fillStyle = 'rgba(0,0,0,0.5)'; c.fillRect(293, 337, 66, 20); c.fillStyle = gr(c, 0, 335, 0, 355, [0, '#b08c3a', 0.3, '#e0c070', 1, '#7a5c1e']); c.fillRect(291, 335, 66, 20); c.strokeStyle = '#4a3610'; c.lineWidth = 1; c.strokeRect(293, 337, 62, 16);
  c.fillStyle = '#3a2808'; c.font = 'bold 10px Georgia, serif'; c.textAlign = 'center'; c.fillText('YBERÁ', 324, 349); nit(c, 295.5, 345, 1); nit(c, 352.5, 345, 1);
  // eldstadens och askluckans karmar
  c.fillStyle = gr(c, 142, 367, 268, 455, [0, '#6a635a', 1, '#26221f']); rr(c, 142, 367, 126, 88, 10); c.fill(); c.strokeStyle = '#100e0c'; c.lineWidth = 2; c.stroke();
  for (i = 0; i < 7; i++) { nit(c, 150 + i * 18.3, 371, 1.6); nit(c, 150 + i * 18.3, 451, 1.6); }
  c.fillStyle = '#080503'; rr(c, 150, 375, 110, 72, 7); c.fill();
  c.fillStyle = gr(c, 158, 454, 252, 470, [0, '#5a544c', 1, '#201d1a']); rr(c, 158, 455, 94, 15, 4); c.fill(); c.fillStyle = '#070503'; rr(c, 162, 458, 86, 10, 3); c.fill();
  // maskinbädden
  c.fillStyle = 'rgba(0,0,0,0.4)'; c.fillRect(546, 392, 330, 8);
  tra(c, 560, 392, 22, 108, 21, [78, 52, 24]); tra(c, 820, 392, 22, 108, 33, [78, 52, 24]);
  c.strokeStyle = '#2e1c0c'; c.lineWidth = 9; c.beginPath(); c.moveTo(584, 440); c.lineTo(626, 394); c.moveTo(818, 440); c.lineTo(776, 394); c.stroke(); c.strokeStyle = 'rgba(255,220,160,0.10)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(582, 436); c.lineTo(622, 393); c.moveTo(816, 436); c.lineTo(778, 395); c.stroke();
  tra(c, 540, 372, 332, 21, 7, [92, 62, 28]);
  for (x = 552; x < 870; x += 52) bult(c, x, 382.5, 3.2);
  // vedlårarna
  tra(c, -6, 404, 128, 58, 51, [84, 58, 28]); tra(c, -6, 462, 128, 40, 57, [44, 40, 30]);
  c.fillStyle = '#0c0805'; c.fillRect(0, 412, 116, 46); c.fillStyle = '#0a0906'; c.fillRect(0, 468, 116, 30);
  for (i = 0; i < 8; i++) { x = 14 + (i % 4) * 29 + (i > 3 ? 6 : 0); y = 426 + Math.floor(i / 4) * 19; c.fillStyle = gr(c, 0, y - 9, 0, y + 9, [0, '#b8905a', 1, '#5e4222']); c.beginPath(); c.ellipse(x, y, 14, 8.5, 0, 0, TAU); c.fill(); c.strokeStyle = '#3a2812'; c.lineWidth = 1.4; c.stroke(); c.strokeStyle = 'rgba(70,44,18,0.55)'; c.lineWidth = 0.7; for (j = 1; j < 4; j++) { c.beginPath(); c.ellipse(x + 0.6, y, j * 3.2, j * 2, 0, 0, TAU); c.stroke(); } c.strokeStyle = 'rgba(40,24,10,0.6)'; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 9, y - 4); c.stroke(); }
  for (i = 0; i < 4; i++) { x = 16 + i * 28; y = 484; c.fillStyle = gr(c, 0, y - 8, 0, y + 8, [0, '#5a563f', 1, '#25241a']); c.beginPath(); c.ellipse(x, y, 13.5, 7.5, 0, 0, TAU); c.fill(); c.strokeStyle = '#15140e'; c.lineWidth = 1.4; c.stroke(); c.fillStyle = 'rgba(170,200,215,0.22)'; c.beginPath(); c.ellipse(x - 3, y - 3, 6, 2, -0.2, 0, TAU); c.fill(); }
  c.fillStyle = 'rgba(205,195,165,0.55)'; c.fillRect(-6, 398, 128, 7);
  // verktygstavlan
  var T = R.MAL.tavla;
  c.fillStyle = 'rgba(0,0,0,0.45)'; c.fillRect(T.x + 4, T.y + 5, T.w, T.h);
  tra(c, T.x, T.y, T.w, T.h, 71, [112, 80, 40]); c.strokeStyle = '#2a1a0a'; c.lineWidth = 3; c.strokeRect(T.x + 1.5, T.y + 1.5, T.w - 3, T.h - 3);
  [[4, 4], [T.w - 4, 4], [4, T.h - 4], [T.w - 4, T.h - 4]].forEach(function (p) { nit(c, T.x + p[0] + (p[0] < 10 ? 3 : -3), T.y + p[1] + (p[1] < 10 ? 3 : -3), 1.5); });
  c.save(); c.globalAlpha = 0.5; R.sak(c, 'nyckel', R.HEM.nyckel.x, R.HEM.nyckel.y, R.HEM.nyckel.rot, 1, 0, true); R.sak(c, 'hammare', R.HEM.hammare.x, R.HEM.hammare.y, R.HEM.hammare.rot, 1, 0, true); R.sak(c, 'kanna', R.HEM.kanna.x, R.HEM.kanna.y, 0, 1, 0, true); c.restore();
  c.fillStyle = '#1c1007'; c.fillRect(676.5, 146, 3, 5); c.fillRect(710.5, 146, 3, 5);
  tra(c, 730, 219, 40, 5, 77, [96, 66, 30]); c.fillStyle = 'rgba(0,0,0,0.35)'; c.fillRect(730, 224, 40, 3);
  // plåttunnan för trasor
  var U = R.MAL.tunna;
  c.fillStyle = 'rgba(0,0,0,0.45)'; c.beginPath(); c.ellipse(U.x + U.w / 2 + 4, 501, 30, 5, 0, 0, TAU); c.fill();
  c.fillStyle = gr(c, U.x + 4, 0, U.x + U.w - 4, 0, [0, '#22262a', 0.28, '#8a9298', 0.5, '#5e666c', 1, '#1c2024']); c.fillRect(U.x + 4, 448, U.w - 8, 53);
  [456, 474, 492].forEach(function (yy) { c.fillStyle = gr(c, U.x + 3, 0, U.x + U.w - 3, 0, [0, '#1a1e22', 0.28, '#a4acb2', 1, '#181c20']); c.fillRect(U.x + 3, yy, U.w - 6, 3); });
  c.fillStyle = 'rgba(20,24,28,0.8)'; c.font = 'bold 7px Arial, sans-serif'; c.textAlign = 'center'; c.fillText('TRAPOS', U.x + U.w / 2, 469);
  // hyllan för oljekrusen
  tra(c, 446, 330, 96, 5, 91, [96, 66, 30]); c.fillStyle = 'rgba(0,0,0,0.35)'; c.fillRect(446, 335, 96, 4);
  c.strokeStyle = '#2a2622'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(456, 335); c.lineTo(456, 350); c.lineTo(466, 335); c.moveTo(532, 335); c.lineTo(532, 350); c.lineTo(522, 335); c.stroke();
  return d;
}
function byggSmuts(K) {
  var d = document.createElement('canvas'); d.width = Math.round(BW * K); d.height = Math.round(BH * K);
  var c = d.getContext('2d'); c.scale(K, K); c.translate(-X0, -Y0); c.lineCap = 'round';
  var i, x, y, r;
  // sot över pannan och väggen bakom
  for (i = 0; i < 34; i++) { x = 120 + sl(i * 2.3) * 340; y = 110 + sl(i * 5.1) * 370; r = 22 + sl(i * 7.7) * 60; c.fillStyle = rg(c, x, y, 0, r, [0, 'rgba(8,6,5,0.42)', 1, 'rgba(8,6,5,0)']); cirkel(c, x, y, r); c.fill(); }
  for (i = 0; i < 40; i++) { x = 146 + sl(i * 3.3) * 280; y = 172 + sl(i * 1.9) * 150; r = 40 + sl(i * 6.1) * 120; c.fillStyle = gr(c, 0, y, 0, y + r, [0, 'rgba(10,8,6,0.5)', 1, 'rgba(10,8,6,0)']); c.fillRect(x, y, 2 + sl(i) * 5, r); }
  // flottiga handavtryck och avtorkningar
  for (i = 0; i < 16; i++) { x = 440 + sl(i * 4.9) * 420; y = 250 + sl(i * 2.7) * 230; c.save(); c.translate(x, y); c.rotate(sl(i * 8) * 3); c.fillStyle = 'rgba(12,9,6,0.34)'; c.beginPath(); c.ellipse(0, 0, 16 + sl(i) * 22, 5 + sl(i * 3) * 7, 0, 0, TAU); c.fill(); c.restore(); }
  // rinnande olja från bädd och lager
  for (i = 0; i < 18; i++) { x = 548 + sl(i * 6.3) * 320; r = 16 + sl(i * 2.1) * 70; c.fillStyle = gr(c, 0, 392, 0, 392 + r, [0, 'rgba(6,5,4,0.6)', 1, 'rgba(6,5,4,0)']); c.fillRect(x, 392, 1.5 + sl(i * 9) * 3, r); }
  // fläckar på durken
  for (i = 0; i < 30; i++) { x = -30 + sl(i * 3.7) * 1080; y = 506 + sl(i * 8.3) * 60; r = 8 + sl(i * 1.3) * 34; c.fillStyle = 'rgba(7,6,5,' + (0.3 + sl(i * 5) * 0.3) + ')'; c.beginPath(); c.ellipse(x, y, r, r * 0.22, 0, 0, TAU); c.fill(); if (sl(i * 12) > 0.5) { c.fillStyle = 'rgba(150,160,170,0.10)'; c.beginPath(); c.ellipse(x - r * 0.2, y - r * 0.04, r * 0.5, r * 0.07, 0, 0, TAU); c.fill(); } }
  // flis, bark och spån
  for (i = 0; i < 70; i++) { x = -10 + sl(i * 2.9) * 330 + (sl(i) > 0.8 ? 500 : 0); y = 504 + sl(i * 6.7) * 50; c.strokeStyle = sl(i * 4) > 0.5 ? 'rgba(150,112,62,0.75)' : 'rgba(60,40,20,0.9)'; c.lineWidth = 1 + sl(i * 3) * 1.6; c.beginPath(); c.moveTo(x, y); c.lineTo(x + (sl(i * 7) - 0.5) * 12, y + (sl(i * 11) - 0.5) * 4); c.stroke(); }
  // spindelväv uppe i hörnet
  c.strokeStyle = 'rgba(230,230,220,0.22)'; c.lineWidth = 0.6;
  for (i = 0; i < 7; i++) { var a = i * 0.24; c.beginPath(); c.moveTo(30, 40); c.lineTo(30 + Math.cos(a) * 110, 40 + Math.sin(a) * 110); c.stroke(); }
  for (r = 24; r < 110; r += 18) { c.beginPath(); for (i = 0; i < 7; i++) { a = i * 0.24; x = 30 + Math.cos(a) * (r - (i % 2) * 5); y = 40 + Math.sin(a) * (r - (i % 2) * 5); c[i ? 'lineTo' : 'moveTo'](x, y); } c.stroke(); }
  // tavlan har blivit en avställningsyta
  c.fillStyle = 'rgba(10,8,6,0.3)'; c.fillRect(R.MAL.tavla.x, R.MAL.tavla.y, R.MAL.tavla.w, R.MAL.tavla.h);
  return d;
}

// ═════════ Saker ═════════
// k = hur putsad/ren (0..1); skugga = bara silhuetten (för tavlans målade platser)
R.sak = function (c, id, x, y, rot, s, k, skugga) {
  c.save(); c.translate(x, y); c.rotate(rot || 0); c.scale(s || 1, s || 1); var i;
  if (id === 'nyckel') {
    c.beginPath(); c.moveTo(-26, -3); c.lineTo(8, -3); c.lineTo(8, -9); c.lineTo(26, -9); c.lineTo(26, -4); c.lineTo(15, -4); c.lineTo(15, 4); c.lineTo(26, 4); c.lineTo(26, 9); c.lineTo(8, 9); c.lineTo(8, 3); c.lineTo(-26, 3); c.quadraticCurveTo(-30, 0, -26, -3); c.closePath();
    if (skugga) { c.fillStyle = '#1e1208'; c.fill(); } else { c.fillStyle = 'rgba(0,0,0,0.45)'; c.save(); c.translate(1.2, 1.8); c.fill(); c.restore(); c.fillStyle = gr(c, 0, -9, 0, 9, [0, '#8e8a84', 0.35, '#d6d1c8', 0.6, '#7c7770', 1, '#3c3936']); c.fill(); c.strokeStyle = '#1a1816'; c.lineWidth = 0.8; c.stroke(); c.fillStyle = '#2a2724'; cirkel(c, -23, 0, 1.3); c.fill(); }
  } else if (id === 'hammare') {
    if (skugga) { c.fillStyle = '#1e1208'; c.fillRect(-26, -2.5, 42, 5); c.fillRect(12, -10, 12, 20); }
    else { c.fillStyle = 'rgba(0,0,0,0.45)'; c.fillRect(-25, -1, 42, 5.5); c.fillRect(13, -8.5, 12, 20);
      c.fillStyle = gr(c, 0, -3, 0, 3, [0, '#c49a62', 0.4, '#9a7040', 1, '#5a3c1c']); rr(c, -26, -2.8, 42, 5.6, 2); c.fill(); c.strokeStyle = '#2e1c0a'; c.lineWidth = 0.7; c.stroke();
      c.fillStyle = gr(c, 12, 0, 24, 0, [0, '#3a3734', 0.35, '#b8b2a8', 0.6, '#6c6760', 1, '#2a2826']); rr(c, 12, -10, 12, 20, 1.6); c.fill(); c.strokeStyle = '#141210'; c.stroke(); c.fillStyle = 'rgba(255,255,255,0.25)'; c.fillRect(12.6, -9.4, 10.8, 1.6); }
  } else if (id === 'kanna') {
    if (skugga) { c.fillStyle = '#1e1208'; c.beginPath(); c.moveTo(-8, 12); c.lineTo(-8, -2); c.lineTo(-3, -8); c.lineTo(3, -8); c.lineTo(8, -2); c.lineTo(8, 12); c.fill(); c.fillRect(-1.2, -22, 2.4, 14); }
    else { c.fillStyle = 'rgba(0,0,0,0.4)'; c.beginPath(); c.ellipse(1, 12.5, 10, 2.2, 0, 0, TAU); c.fill();
      c.strokeStyle = mD(k); c.lineWidth = 2.2; c.beginPath(); c.arc(9, 3, 6, -1.2, 1.2); c.stroke();
      c.strokeStyle = mM(k); c.lineWidth = 2.4; c.beginPath(); c.moveTo(0, -8); c.lineTo(0, -16); c.quadraticCurveTo(0, -23, -9, -25); c.stroke(); c.strokeStyle = mL(k); c.lineWidth = 0.7; c.beginPath(); c.moveTo(-0.6, -8); c.lineTo(-0.6, -16); c.quadraticCurveTo(-0.6, -22.4, -9, -24.4); c.stroke();
      c.fillStyle = gr(c, -8, 0, 8, 0, [0, mD(k), 0.3, mL(k), 0.55, mM(k), 1, mD(k)]); c.beginPath(); c.moveTo(-8, 12); c.lineTo(-8, -2); c.lineTo(-3, -8); c.lineTo(3, -8); c.lineTo(8, -2); c.lineTo(8, 12); c.closePath(); c.fill(); c.strokeStyle = '#2a1c06'; c.lineWidth = 0.7; c.stroke(); c.fillStyle = mD(k); c.fillRect(-8, 4, 16, 1.2); }
  } else if (id === 'trassel' || id === 'trasor') {
    var n = id === 'trasor' ? 9 : 5, bred = id === 'trasor' ? 26 : 13, hog = id === 'trasor' ? 15 : 9;
    c.fillStyle = 'rgba(0,0,0,0.4)'; c.beginPath(); c.ellipse(1, hog * 0.35, bred, hog * 0.3, 0, 0, TAU); c.fill();
    for (i = 0; i < n; i++) { var bx = (sl(i * 3.3 + n) - 0.5) * bred * 1.5, by = -sl(i * 7.1 + n) * hog * 0.9, br = 5 + sl(i * 1.7) * (id === 'trasor' ? 7 : 4); c.fillStyle = [mix([92, 78, 56], [40, 34, 26], sl(i * 4)), '#6e2c22', '#4a4436', '#857a60'][i % 4]; c.beginPath(); c.ellipse(bx, by, br * 1.3, br * 0.75, sl(i) * 3, 0, TAU); c.fill(); c.strokeStyle = 'rgba(0,0,0,0.35)'; c.lineWidth = 0.6; c.stroke(); c.fillStyle = 'rgba(8,6,4,0.45)'; c.beginPath(); c.ellipse(bx + br * 0.3, by + br * 0.2, br * 0.6, br * 0.3, 0, 0, TAU); c.fill(); }
    if (id === 'trassel') { c.strokeStyle = 'rgba(150,136,104,0.8)'; c.lineWidth = 0.7; for (i = 0; i < 9; i++) { c.beginPath(); c.moveTo((sl(i) - 0.5) * 18, -4); c.quadraticCurveTo((sl(i * 2) - 0.5) * 30, 6, (sl(i * 3) - 0.5) * 24, 10 + sl(i * 5) * 8); c.stroke(); } }
  } else if (id === 'spill') {
    c.fillStyle = 'rgba(5,4,3,0.86)'; c.beginPath(); c.ellipse(0, 0, 40, 7.5, 0, 0, TAU); c.fill(); c.beginPath(); c.ellipse(-30, 5, 16, 4, 0, 0, TAU); c.fill(); c.beginPath(); c.ellipse(34, -4, 12, 3, 0, 0, TAU); c.fill();
    c.fillStyle = gr(c, -30, 0, 30, 0, [0, 'rgba(120,90,160,0)', 0.3, 'rgba(110,150,190,0.28)', 0.55, 'rgba(210,190,120,0.30)', 0.8, 'rgba(170,110,150,0.2)', 1, 'rgba(120,90,160,0)']); c.beginPath(); c.ellipse(-4, -1.5, 26, 3.2, 0, 0, TAU); c.fill();
    c.fillStyle = 'rgba(255,235,190,0.35)'; c.beginPath(); c.ellipse(8, -2.6, 10, 1, 0, 0, TAU); c.fill();
  } else if (id === 'krus') {
    [[-20, 0, 1.25], [4, 2, -0.3], [26, -2, 1.5]].forEach(function (p, j) {
      c.save(); c.translate(p[0], p[1]); c.rotate(skugga ? 0 : p[2]);
      c.fillStyle = 'rgba(0,0,0,0.35)'; c.beginPath(); c.ellipse(1, 1, 12, 9, 0, 0, TAU); c.fill();
      c.fillStyle = gr(c, -8, 0, 8, 0, [0, '#3c2414', 0.3, j === 1 ? '#b08a60' : '#a06a40', 0.6, j === 1 ? '#86643e' : '#74462a', 1, '#2a180c']); c.beginPath(); c.moveTo(-8, 10); c.lineTo(-8, -3); c.quadraticCurveTo(-8, -9, -3, -10); c.lineTo(-3, -14); c.lineTo(3, -14); c.lineTo(3, -10); c.quadraticCurveTo(8, -9, 8, -3); c.lineTo(8, 10); c.closePath(); c.fill(); c.strokeStyle = '#1c1008'; c.lineWidth = 0.8; c.stroke();
      c.strokeStyle = '#5a341c'; c.lineWidth = 1.8; c.beginPath(); c.arc(7, -7, 4, -1.6, 1.2); c.stroke(); c.fillStyle = '#0c0805'; c.beginPath(); c.ellipse(0, -14, 3, 1, 0, 0, TAU); c.fill(); c.fillStyle = 'rgba(8,6,4,0.5)'; c.fillRect(-8, 2, 16, 3);
      c.restore();
    });
  } else if (id === 'aska') {
    c.fillStyle = gr(c, 0, -16, 0, 30, [0, '#a09a92', 0.5, '#6c6862', 1, '#3a3834']); c.beginPath(); c.moveTo(-46, 30); c.quadraticCurveTo(-30, 2, -8, -12); c.quadraticCurveTo(4, -18, 14, -9); c.quadraticCurveTo(36, 6, 50, 30); c.closePath(); c.fill();
    c.fillStyle = 'rgba(210,205,195,0.35)'; c.beginPath(); c.moveTo(-20, 0); c.quadraticCurveTo(-4, -14, 10, -8); c.quadraticCurveTo(0, -6, -14, 6); c.fill();
    for (i = 0; i < 9; i++) { c.fillStyle = i % 3 ? 'rgba(30,28,26,0.7)' : 'rgba(255,120,40,0.75)'; cirkel(c, (sl(i * 2.2) - 0.5) * 60, 4 + sl(i * 5.5) * 22, 1 + sl(i) * 1.6); c.fill(); }
  }
  c.restore();
};

// ═════════ Figurerna ═════════
function gubbe(c, x, y, o) {
  var ben = o.ben || 0;
  c.fillStyle = 'rgba(0,0,0,0.4)'; c.beginPath(); c.ellipse(x + 2, y + 1, 20, 3.5, 0, 0, TAU); c.fill();
  c.fillStyle = gr(c, x - 10, 0, x + 12, 0, [0, '#0e0a07', 0.5, '#2a2018', 1, '#15100b']); rr(c, x - 10, y - 42, 9, 42, 3); c.fill(); rr(c, x + 2 + ben, y - 42, 9, 42, 3); c.fill();
  c.fillStyle = o.hud; c.beginPath(); c.ellipse(x - 4, y - 1, 6.5, 2.6, 0, 0, TAU); c.fill(); c.beginPath(); c.ellipse(x + 8 + ben, y - 1, 6.5, 2.6, 0, 0, TAU); c.fill();
  c.fillStyle = gr(c, x - 14, 0, x + 16, 0, [0, o.troja[0], 0.55, o.troja[1], 1, o.troja[2]]); c.beginPath(); c.moveTo(x - 12, y - 40); c.lineTo(x - 14, y - 82); c.quadraticCurveTo(x - 13, y - 92, x - 4, y - 92); c.lineTo(x + 6, y - 92); c.quadraticCurveTo(x + 15, y - 92, x + 16, y - 82); c.lineTo(x + 13, y - 40); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(0,0,0,0.5)'; c.lineWidth = 1; c.stroke();
  c.fillStyle = '#1c130b'; c.fillRect(x - 12.5, y - 46, 26, 5); c.fillStyle = '#8a7030'; c.fillRect(x - 1, y - 46, 4, 5);
  c.fillStyle = o.hud; c.fillRect(x - 3, y - 97, 8, 7); cirkel(c, x + 1, y - 104, 11); c.fill();
  c.fillStyle = 'rgba(0,0,0,0.25)'; c.beginPath(); c.arc(x + 1, y - 104, 11, 1.9, 4.2); c.fill();
  c.fillStyle = o.kant; c.beginPath(); c.arc(x + 1, y - 104, 11, -1.1, 0.9); c.arc(x - 1, y - 104, 11, 0.9, -1.1, true); c.fill();
  c.fillStyle = o.mossa; rr(c, x - 11, y - 118, 24, 9, 3); c.fill(); c.fillStyle = 'rgba(0,0,0,0.3)'; c.fillRect(x - 11, y - 111, 24, 2); if (o.skarm) { c.fillStyle = '#16100a'; c.fillRect(x + 8, y - 110.5, 9, 2.6); }
  c.fillStyle = '#1a120a'; cirkel(c, x + 6, y - 104, 1); c.fill();
  // arm
  var ax = x + 10, ay = y - 84, hx = o.hand[0], hy = o.hand[1], mx2 = (ax + hx) / 2 + 2, my2 = (ay + hy) / 2 + 8;
  c.strokeStyle = o.troja[1]; c.lineWidth = 7.5; c.beginPath(); c.moveTo(ax, ay); c.lineTo(mx2, my2); c.stroke(); c.strokeStyle = o.hud; c.lineWidth = 5.5; c.beginPath(); c.moveTo(mx2, my2); c.lineTo(hx, hy); c.stroke(); c.fillStyle = o.hud; cirkel(c, hx, hy, 3.6); c.fill();
  // ljuskant mot ljuskällan
  c.strokeStyle = o.kant; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x + 15, y - 82); c.lineTo(x + 12.5, y - 48); c.stroke();
}

// ═════════ Bilden ═════════
R.rita = function (c, o) {
  var K = (window.devicePixelRatio || 1) >= 2 ? 2.5 : 2;
  if (!bg) { bg = byggBg(K); sm = byggSmuts(1.25); }
  var t = o.t, L = o.L, st = o.st || {}, fas = o.fas, k = 1 - o.smuts, i, a, x, y;
  var gar = (L.fart || 0) > 0.02;
  c.fillStyle = '#0e0703'; c.fillRect(-400, -400, 1800, 362); c.fillStyle = '#120c06'; c.fillRect(-400, 598, 1800, 400); c.fillStyle = '#1c1209'; c.fillRect(-400, -40, 342, 640); c.fillRect(1138, -40, 400, 640);
  c.drawImage(bg, X0, Y0, BW, BH);
  if (o.smuts > 0.01) { c.globalAlpha = Math.min(1, o.smuts); c.drawImage(sm, X0, Y0, BW, BH); c.globalAlpha = 1; }

  // ── hjulhuset ──
  c.save(); c.beginPath(); c.rect(780, 120, 260, 400); c.clip();
  for (i = 0; i < 6; i++) { y = 474 + i * 8; c.strokeStyle = 'rgba(170,210,220,' + (0.16 - i * 0.02) + ')'; c.lineWidth = 1; c.beginPath(); for (x = 780; x <= 1040; x += 8) c[x === 780 ? 'moveTo' : 'lineTo'](x, y + Math.sin(x * 0.05 + t * (1.4 + L.fart * 2) + i * 1.3) * 1.6); c.stroke(); }
  c.fillStyle = 'rgba(200,220,255,0.10)'; c.beginPath(); c.ellipse(1000, 480 + Math.sin(t) * 1, 26, 2.2, 0, 0, TAU); c.fill();
  var va = fas + (o.varvHel || 0) * 0;
  c.strokeStyle = '#2a2622'; c.lineWidth = 6; cirkel(c, AX, AY, 184); c.stroke(); c.strokeStyle = 'rgba(190,180,165,0.25)'; c.lineWidth = 1.2; c.beginPath(); c.arc(AX, AY, 186, 3.4, 4.9); c.stroke();
  c.strokeStyle = '#2e2a26'; c.lineWidth = 4; cirkel(c, AX, AY, 148); c.stroke(); cirkel(c, AX, AY, 96); c.stroke();
  for (i = 0; i < 12; i++) {
    a = va + i * Math.PI / 6; var ca = Math.cos(a), sa = Math.sin(a);
    c.strokeStyle = '#3a342c'; c.lineWidth = 4.5; c.beginPath(); c.moveTo(AX + ca * 24, AY + sa * 24); c.lineTo(AX + ca * 184, AY + sa * 184); c.stroke(); c.strokeStyle = 'rgba(200,190,170,0.16)'; c.lineWidth = 1; c.beginPath(); c.moveTo(AX + ca * 24 - sa * 1.4, AY + sa * 24 + ca * 1.4); c.lineTo(AX + ca * 184 - sa * 1.4, AY + sa * 184 + ca * 1.4); c.stroke();
    c.save(); c.translate(AX, AY); c.rotate(a);
    c.fillStyle = gr(c, 0, -5, 0, 5, [0, '#8a6638', 0.5, '#5e4222', 1, '#2e1e0c']); c.fillRect(146, -4.5, 46, 9); c.strokeStyle = '#1c1208'; c.lineWidth = 1; c.strokeRect(146, -4.5, 46, 9); c.fillStyle = '#1a1614'; cirkel(c, 154, 0, 1.5); c.fill(); cirkel(c, 184, 0, 1.5); c.fill();
    c.restore();
    var fy = AY + sa * 170, fx2 = AX + ca * 170;
    if (fy > 468 && gar) for (var q = 0; q < 4; q++) { var sk = Math.sin(t * 11 + i * 2.1 + q * 1.9); puff(c, fx2 + sk * 12 - ca * 10, 470 - Math.abs(Math.sin(t * 7 + q * 2 + i)) * 12, 7 + q * 2.5, 0.28 * L.fart + 0.1); }
    if (fy > 380 && fy < 468 && ca < 0 && gar) for (q = 0; q < 3; q++) { var dk = (t * 1.6 + q * 0.33 + i * 0.17) % 1; c.fillStyle = 'rgba(190,220,230,' + (0.6 * (1 - dk)) + ')'; cirkel(c, fx2 + q * 5 - 5, fy + 6 + dk * dk * 60, 1.3); c.fill(); }
  }
  c.fillStyle = 'rgba(0,0,0,0.35)'; c.fillRect(780, 120, 26, 400);
  c.restore();
  // karmen
  [[774, 114, 272, 12], [774, 514, 272, 12], [774, 114, 12, 412], [1034, 114, 12, 412]].forEach(function (b, n) { tra(c, b[0], b[1], b[2], b[3], 40 + n, [58, 38, 18]); });
  [[780, 120], [1040, 120], [780, 520], [1040, 520]].forEach(function (p) { bult(c, p[0], p[1], 3.2); });

  // ── eldstaden ──
  var flamma = (st.blot ? 0.45 : st.spjall ? 0.55 : 1) * (st.stor > 0 ? 0.6 : 1) * (o.kall ? 0.5 : 1) * (st.aska || (o.lage === 'stad' && !o.klar.aska) ? 0.8 : 1), fx = 150, fy0 = 375, rodd = st.blot;
  c.save(); rr(c, fx, fy0, 110, 72, 7); c.clip();
  c.fillStyle = gr(c, 0, fy0, 0, fy0 + 72, [0, '#120603', 0.55, rodd ? '#4a1408' : '#7a2a08', 1, rodd ? '#8a2a10' : '#e08a20']); c.fillRect(fx, fy0, 110, 72);
  for (i = 0; i < 4; i++) { c.fillStyle = '#1a0c05'; c.save(); c.translate(fx + 18 + i * 25, fy0 + 60 - (i % 2) * 5); c.rotate((i % 2 ? -0.18 : 0.14)); rr(c, -17, -5, 34, 10, 4); c.fill(); c.fillStyle = 'rgba(255,' + (rodd ? 90 : 170) + ',40,' + (0.5 + 0.3 * Math.sin(t * 5 + i * 2)) * flamma + ')'; c.fillRect(-15, -5.5, 30, 1.8); c.restore(); }
  c.globalCompositeOperation = 'lighter';
  for (i = 0; i < 11; i++) {
    var fh = (30 + Math.sin(t * 8.3 + i * 1.7) * 10 + Math.sin(t * 13.1 + i * 0.9) * 6) * flamma + 8, fxx = fx + 8 + i * 9.6, luta = Math.sin(t * 6 + i * 1.3) * 5;
    c.fillStyle = gr(c, 0, fy0 + 70, 0, fy0 + 70 - fh, [0, rodd ? 'rgba(210,70,20,0.75)' : 'rgba(255,190,70,0.75)', 0.55, rodd ? 'rgba(150,36,10,0.5)' : 'rgba(255,110,24,0.55)', 1, 'rgba(255,50,0,0)']);
    c.beginPath(); c.moveTo(fxx - 9, fy0 + 72); c.quadraticCurveTo(fxx - 6 + luta * 0.3, fy0 + 70 - fh * 0.5, fxx + luta, fy0 + 70 - fh); c.quadraticCurveTo(fxx + 7 + luta * 0.3, fy0 + 70 - fh * 0.45, fxx + 9, fy0 + 72); c.fill();
    if (!rodd) { c.fillStyle = gr(c, 0, fy0 + 70, 0, fy0 + 70 - fh * 0.55, [0, 'rgba(255,245,190,0.7)', 1, 'rgba(255,220,120,0)']); c.beginPath(); c.moveTo(fxx - 4, fy0 + 72); c.quadraticCurveTo(fxx + luta * 0.4, fy0 + 70 - fh * 0.7, fxx + 4, fy0 + 72); c.fill(); }
  }
  for (i = 0; i < 7; i++) { var gk = (t * (0.7 + sl(i) * 0.6) + sl(i * 3)) % 1; c.fillStyle = 'rgba(255,' + Math.round(200 - gk * 120) + ',80,' + (1 - gk) * 0.9 * flamma + ')'; cirkel(c, fx + 12 + sl(i * 7) * 86 + Math.sin(t * 3 + i) * 5, fy0 + 64 - gk * 60, 1.1); c.fill(); }
  c.globalCompositeOperation = 'source-over';
  c.restore();
  // rosterjärnet, luckan och dess gångjärn
  c.strokeStyle = '#0c0806'; c.lineWidth = 2.2; for (x = fx + 8; x < fx + 110; x += 13) { c.beginPath(); c.moveTo(x, fy0 + 66); c.lineTo(x, fy0 + 72); c.stroke(); }
  c.strokeStyle = gr(c, fx, fy0, fx + 110, fy0 + 72, [0, '#8a8278', 1, '#2e2a26']); c.lineWidth = 3.5; rr(c, fx, fy0, 110, 72, 7); c.stroke();
  c.fillStyle = gr(c, 128, 0, 150, 0, [0, '#1c1916', 0.5, '#5e574f', 1, '#2a2622']); c.beginPath(); c.moveTo(150, 373); c.lineTo(131, 366); c.lineTo(131, 456); c.lineTo(150, 449); c.closePath(); c.fill(); c.strokeStyle = '#0c0a08'; c.lineWidth = 1.2; c.stroke();
  c.fillStyle = 'rgba(255,150,50,' + 0.22 * flamma + ')'; c.beginPath(); c.moveTo(149, 375); c.lineTo(144, 372); c.lineTo(144, 450); c.lineTo(149, 447); c.fill();
  bult(c, 149, 386, 2.4); bult(c, 149, 436, 2.4); c.strokeStyle = '#8a8278'; c.lineWidth = 2; c.beginPath(); c.moveTo(134, 408); c.lineTo(134, 420); c.stroke();
  // askluckans glöd och rök från blöt ved
  c.fillStyle = 'rgba(255,120,30,' + (0.35 + 0.15 * Math.sin(t * 4)) * flamma + ')'; rr(c, 164, 460, 82, 7, 3); c.fill();
  if (st.blot) for (i = 0; i < 6; i++) { var rk = (t * 0.35 + i / 6) % 1; c.fillStyle = rg(c, 0, 0, 0, 1, [0, 'rgba(70,66,60,0.5)', 1, 'rgba(70,66,60,0)']); c.save(); c.translate(fx + 26 + i * 14 - rk * 46 + Math.sin(t + i) * 6, fy0 - 2 - rk * 120); c.scale(10 + rk * 30, 10 + rk * 30); c.globalAlpha = 1 - rk; cirkel(c, 0, 0, 1); c.fill(); c.restore(); }
  // eldrakan
  c.strokeStyle = '#141210'; c.lineWidth = 3; c.beginPath(); c.moveTo(250, 448); c.lineTo(284, 384); c.stroke(); c.strokeStyle = 'rgba(200,190,170,0.3)'; c.lineWidth = 0.8; c.beginPath(); c.moveTo(249, 447); c.lineTo(283, 383); c.stroke();

  // ── vedlårarna ──
  c.fillStyle = '#f2e6c0'; c.font = 'italic 11px Georgia, serif'; c.textAlign = 'center'; c.fillText('leña seca', 58, 395);
  c.fillStyle = '#c8d8e0'; c.fillText('leña mojada', 58, 475.5);
  for (i = 0; i < 4; i++) { var dk2 = (t * 0.8 + i * 0.27) % 1; c.fillStyle = 'rgba(160,195,215,' + (0.85 - dk2 * 0.5) + ')'; cirkel(c, 18 + i * 28, 492 + dk2 * dk2 * 12, 1.5); c.fill(); }
  c.fillStyle = 'rgba(90,120,125,0.30)'; c.beginPath(); c.ellipse(52, 513, 72, 5.5, 0, 0, TAU); c.fill(); c.fillStyle = 'rgba(255,190,110,' + (0.10 + 0.05 * Math.sin(t * 2.3)) + ')'; c.beginPath(); c.ellipse(70 + Math.sin(t * 0.7) * 6, 512.5, 24, 1.3, 0, 0, TAU); c.fill();

  // ── eldaren ──
  var sv = o.kall ? Math.sin(t * 0.8) * 0.25 : Math.sin(t * 2.2) * (st.stor > 0 ? 0.3 : 1), ex = 100, ey = 500, eh = [ex + 44 + sv * 9, ey - 62 - sv * 22];
  c.strokeStyle = '#5a4026'; c.lineWidth = 3.6; c.beginPath(); c.moveTo(ex + 22, ey - 54 - sv * 8); c.lineTo(eh[0] + 20, eh[1] - 6 - sv * 5); c.stroke();
  c.fillStyle = gr(c, 0, eh[1] - 12, 0, eh[1], [0, '#5c564e', 1, '#22201c']); c.save(); c.translate(eh[0] + 26, eh[1] - 8 - sv * 5); c.rotate(-0.3); c.beginPath(); c.ellipse(0, 0, 11, 5, 0, 0, TAU); c.fill(); if (!o.kall) { c.fillStyle = st.blot ? '#4e4a38' : '#a07a48'; c.beginPath(); c.ellipse(0, -4, 9, 4, 0, 0, TAU); c.fill(); c.strokeStyle = '#2a1c0c'; c.lineWidth = 0.8; c.stroke(); } c.restore();
  gubbe(c, ex, ey, { hud: '#b07a52', troja: ['#3c1410', '#7a2e24', '#a84a30'], mossa: '#e8e0c8', kant: 'rgba(255,150,60,' + 0.55 * flamma + ')', hand: eh, ben: 3 });

  // ── manometern ──
  var P = st.P == null ? 1.8 : st.P, mx = 335, my = 240;
  if (o.kall) P = 1.1;
  c.fillStyle = 'rgba(0,0,0,0.5)'; cirkel(c, mx + 2, my + 3, 32); c.fill();
  massing(c, mx - 4, my + 26, 8, 16, k, true);
  c.fillStyle = gr(c, mx - 30, my - 30, mx + 30, my + 30, [0, mL(k), 0.5, mM(k), 1, mD(k)]); cirkel(c, mx, my, 31); c.fill(); c.strokeStyle = mD(k); c.lineWidth = 1; c.stroke();
  c.fillStyle = gr(c, mx - 26, my - 26, mx + 26, my + 26, [0, mD(k), 1, mL(k)]); cirkel(c, mx, my, 27); c.fill();
  c.fillStyle = rg(c, mx - 6, my - 8, 2, 30, [0, '#fbf5e2', 1, mix([150, 140, 116], [226, 216, 190], k)]); cirkel(c, mx, my, 25); c.fill();
  c.strokeStyle = 'rgba(192,40,30,0.8)'; c.lineWidth = 3.5; c.beginPath(); c.arc(mx, my, 21.5, Math.PI * 0.75 + Math.PI * 1.5 * 2.5 / 3, Math.PI * 0.75 + Math.PI * 1.5); c.stroke();
  for (i = 0; i <= 12; i++) { a = Math.PI * 0.75 + i * Math.PI * 1.5 / 12; var lang = i % 2 ? 2.5 : 5; c.strokeStyle = '#26221e'; c.lineWidth = i % 2 ? 0.7 : 1.3; c.beginPath(); c.moveTo(mx + Math.cos(a) * (24 - lang), my + Math.sin(a) * (24 - lang)); c.lineTo(mx + Math.cos(a) * 24, my + Math.sin(a) * 24); c.stroke(); if (!(i % 4)) { c.fillStyle = '#26221e'; c.font = 'bold 5.5px Arial, sans-serif'; c.textAlign = 'center'; c.fillText(String(i / 4), mx + Math.cos(a) * 14.5, my + Math.sin(a) * 14.5 + 2); } }
  c.fillStyle = '#4a4238'; c.font = 'italic 4.6px Georgia, serif'; c.fillText('atm', mx, my + 15);
  var na = Math.PI * 0.75 + Math.PI * 1.5 * Math.min(1.05, P / 3) + (P > 2.4 ? Math.sin(t * 30) * 0.02 : 0);
  c.strokeStyle = 'rgba(0,0,0,0.3)'; c.lineWidth = 2; c.beginPath(); c.moveTo(mx + 1, my + 1.5); c.lineTo(mx + 1 + Math.cos(na) * 21, my + 1.5 + Math.sin(na) * 21); c.stroke();
  c.strokeStyle = '#16120e'; c.lineWidth = 1.8; c.beginPath(); c.moveTo(mx - Math.cos(na) * 6, my - Math.sin(na) * 6); c.lineTo(mx + Math.cos(na) * 22, my + Math.sin(na) * 22); c.stroke();
  c.fillStyle = mM(k); cirkel(c, mx, my, 3); c.fill(); c.fillStyle = '#16120e'; cirkel(c, mx, my, 1.2); c.fill();
  c.fillStyle = gr(c, mx - 20, my - 22, mx + 6, my + 4, [0, 'rgba(255,255,255,' + (0.12 + 0.3 * k) + ')', 1, 'rgba(255,255,255,0)']); c.beginPath(); c.arc(mx, my, 24, 3.3, 5.2); c.arc(mx + 4, my + 6, 24, 5.0, 3.6, true); c.fill();
  if (o.smuts > 0.05) { c.fillStyle = 'rgba(30,24,14,' + 0.4 * o.smuts + ')'; cirkel(c, mx, my, 25); c.fill(); }

  // ── vattenståndsglaset ──
  var Wv = st.W == null ? 72 : st.W, gx = 392, gy = 215, gh = 100;
  massing(c, gx - 8, gy - 12, 16, 12, k); massing(c, gx - 8, gy + gh, 16, 12, k); massing(c, gx - 16, gy - 8, 8, 4, k); massing(c, gx - 16, gy + gh + 4, 8, 4, k);
  c.fillStyle = mD(k); c.fillRect(gx + 8, gy - 8, 7, 2.4); c.fillRect(gx + 8, gy + gh + 5, 7, 2.4); cirkel(c, gx + 16, gy - 6.8, 2.4); c.fill(); cirkel(c, gx + 16, gy + gh + 6.2, 2.4); c.fill();
  c.fillStyle = 'rgba(20,26,28,0.75)'; c.fillRect(gx - 4.5, gy, 9, gh);
  var vy = gy + gh * (1 - Wv / 100) + (gar ? Math.sin(t * 5) * 0.8 : 0);
  c.fillStyle = Wv < 30 ? gr(c, gx - 4, 0, gx + 4, 0, [0, '#8a2c1e', 0.4, '#f08a68', 1, '#7a2418']) : gr(c, gx - 4, 0, gx + 4, 0, [0, '#2c5e84', 0.4, '#a8d8f4', 1, '#24506e']); c.fillRect(gx - 4, vy, 8, gy + gh - vy);
  c.fillStyle = 'rgba(255,255,255,0.7)'; c.fillRect(gx - 4, vy - 0.6, 8, 1.2);
  c.fillStyle = 'rgba(255,255,255,' + (0.15 + 0.3 * k) + ')'; c.fillRect(gx - 3.4, gy + 1, 1.4, gh - 2);
  c.strokeStyle = 'rgba(192,40,30,0.9)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(gx - 9, gy + gh * 0.7); c.lineTo(gx - 5, gy + gh * 0.7); c.stroke();
  if (Wv < 25) { c.fillStyle = 'rgba(255,90,40,' + (0.22 + 0.18 * Math.sin(t * 8)) + ')'; c.fillRect(160, 320, 250, 22); }

  // ── säkerhetsventilen ──
  var lyft = L.ventil ? 3 + Math.sin(t * 40) * 1.5 : 0;
  massing(c, 350, 148, 24, 24, k, true); massing(c, 346, 168, 32, 5, k);
  c.fillStyle = '#1e1b18'; cirkel(c, 340, 146, 5.5); c.fill();
  c.strokeStyle = '#1e1b18'; c.lineWidth = 5.5; c.beginPath(); c.moveTo(340, 146 - lyft * 0.3); c.lineTo(452, 140 - lyft); c.stroke(); c.strokeStyle = 'rgba(210,200,180,0.35)'; c.lineWidth = 1; c.beginPath(); c.moveTo(340, 144.3 - lyft * 0.3); c.lineTo(452, 138.3 - lyft); c.stroke();
  c.fillStyle = mM(k); cirkel(c, 362, 145 - lyft * 0.4, 2.6); c.fill();
  c.fillStyle = gr(c, 426, 0, 448, 0, [0, '#16130f', 0.35, '#6a635a', 1, '#16130f']); rr(c, 426, 140 - lyft, 22, 24, 3); c.fill(); c.strokeStyle = '#0c0a08'; c.lineWidth = 1; c.stroke();
  if (st.pset > 2.5) { c.strokeStyle = '#a8946a'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(440, 162 - lyft); c.lineTo(440, 182); c.stroke(); c.fillStyle = gr(c, 424, 180, 456, 206, [0, '#a08c62', 1, '#4e4228']); c.beginPath(); c.moveTo(428, 184); c.quadraticCurveTo(440, 176, 452, 184); c.quadraticCurveTo(460, 198, 452, 206); c.lineTo(428, 206); c.quadraticCurveTo(420, 198, 428, 184); c.fill(); c.strokeStyle = '#2e2614'; c.lineWidth = 1; c.stroke(); c.strokeStyle = '#8a8680'; c.lineWidth = 1.6; for (i = 0; i < 4; i++) { c.beginPath(); c.ellipse(431 + i * 6, 208 + (i % 2) * 2, 3, 2.2, 0, 0, TAU); c.stroke(); } }

  // ── ångröret ──
  ror(c, [286, 130, 286, 108, 630, 108, 630, 264], 13, '#201d1a', '#57514a', '#9a9288');
  [[474, 96, 10, 24, 0], [386, 96, 10, 24, 0], [624, 180, 0, 0, 1]].forEach(function (f, n) { if (f[4]) { stal(c, 620, 176, 20, 9, false, true); bult(c, 623, 180.5, 1.8); bult(c, 637, 180.5, 1.8); } else { stal(c, f[0], f[1], f[2], f[3], true, true); bult(c, f[0] + 5, f[1] + 3.5, 1.8); bult(c, f[0] + 5, f[1] + 20.5, 1.8); } });
  stal(c, 277, 120, 18, 9, false, true);

  // ── matarpumpen ──
  var pumpUpp = L.pump ? Math.sin(fas) * 8 : 0, qx = 455, qy = 420;
  ror(c, [qx + 2, qy + 45, 432, qy + 45], 9, '#201d1a', '#57514a', '#9a9288'); stal(c, 428, qy + 36, 7, 18, true, true);
  stal(c, qx + 13, qy - 30 + pumpUpp, 8, 34, true); stal(c, qx + 4, qy - 34 + pumpUpp, 26, 6, false, true); c.strokeStyle = '#3a3632'; c.lineWidth = 3; c.beginPath(); c.moveTo(qx + 17, qy - 34 + pumpUpp); c.lineTo(qx + 17, qy - 70); c.stroke(); stal(c, qx + 8, qy - 74, 60, 5, false, true); bult(c, qx + 17, qy - 71.5, 2.2);
  massing(c, qx, qy, 34, 60, k, true); massing(c, qx - 3, qy - 3, 40, 6, k); massing(c, qx - 3, qy + 56, 40, 6, k); c.strokeStyle = mD(k); c.lineWidth = 0.8; c.strokeRect(qx, qy, 34, 60);
  massing(c, qx + 9, qy - 9, 16, 7, k);
  // backventilens hus, öppet så att kulan syns
  massing(c, qx - 24, qy + 32, 22, 26, k, true); c.fillStyle = '#120e08'; rr(c, qx - 20, qy + 36, 14, 18, 3); c.fill();
  var kula = L.pump ? Math.max(0, Math.sin(fas)) * 6 : 0; c.fillStyle = st.pumpOK === false ? '#6a4a2a' : rg(c, qx - 14.5, qy + 46 - kula, 0.5, 5, [0, '#f4f0e8', 1, '#6c6860']); cirkel(c, qx - 13, qy + 48 - kula, 4.2); c.fill();
  if (st.pumpOK === false) { c.fillStyle = 'rgba(110,80,40,0.85)'; c.fillRect(qx - 20, qy + 49, 14, 5); }

  // ── cylindern i genomskärning ──
  var pinX = AX + Math.cos(fas) * VEVR, pinY = AY + Math.sin(fas) * VEVR, kh = pinX - Math.sqrt(STAKE * STAKE - (pinY - AY) * (pinY - AY)), kx = kh - 154, fart = -Math.sin(fas);
  c.fillStyle = 'rgba(0,0,0,0.4)'; c.fillRect(556, 370, 164, 5);
  // gjutgodset, med snittytan streckad
  c.fillStyle = gr(c, 0, 286, 0, 378, [0, '#7a736a', 0.2, '#57514a', 1, '#26221f']); rr(c, 558, 290, 154, 84, 9); c.fill(); c.strokeStyle = '#100e0c'; c.lineWidth = 2; c.stroke();
  c.save(); rr(c, 558, 290, 154, 84, 9); c.clip(); c.strokeStyle = 'rgba(210,200,185,0.20)'; c.lineWidth = 0.8; for (x = 540; x < 730; x += 5) { c.beginPath(); c.moveTo(x, 376); c.lineTo(x + 30, 288); c.stroke(); } c.restore();
  stal(c, 551, 284, 9, 96, true, true); stal(c, 710, 296, 6, 72, true, true); for (y = 292; y < 378; y += 20) bult(c, 555.5, y, 2.3);
  // loppet och ångan
  c.fillStyle = '#14110e'; c.fillRect(572, 304, 126, 56);
  var aV = 0.10 + 0.34 * Math.max(0, fart) * (gar ? 1 : 0.2), aH = 0.10 + 0.34 * Math.max(0, -fart) * (gar ? 1 : 0.2);
  c.fillStyle = gr(c, 572, 0, kx - 8, 0, [0, 'rgba(240,240,236,' + aV + ')', 1, 'rgba(240,240,236,' + aV * 0.5 + ')']); c.fillRect(572, 304, Math.max(0, kx - 8 - 572), 56);
  c.fillStyle = gr(c, kx + 8, 0, 698, 0, [0, 'rgba(240,240,236,' + aH * 0.5 + ')', 1, 'rgba(240,240,236,' + aH + ')']); c.fillRect(kx + 8, 304, Math.max(0, 698 - kx - 8), 56);
  if (gar) { c.save(); c.beginPath(); c.rect(572, 304, 126, 56); c.clip(); for (i = 0; i < 5; i++) { var sida = fart > 0 ? 0 : 1, vk = (t * 1.7 + i * 0.2) % 1; puff(c, sida ? 694 - vk * (694 - kx - 12) : 576 + vk * (kx - 12 - 576), 314 + i * 9 + Math.sin(t * 5 + i) * 3, 7 + vk * 6, 0.22 * Math.abs(fart) * (1 - vk * 0.6)); } c.restore(); }
  c.fillStyle = gr(c, 0, 304, 0, 312, [0, 'rgba(0,0,0,0.55)', 1, 'rgba(0,0,0,0)']); c.fillRect(572, 304, 126, 8);
  // kolven med ringar
  stal(c, kx - 8, 305, 16, 54, true); c.strokeStyle = '#12100e'; c.lineWidth = 1; c.strokeRect(kx - 8, 305, 16, 54); c.fillStyle = '#1a1714'; c.fillRect(kx - 4.5, 305, 1.6, 54); c.fillRect(kx + 2.5, 305, 1.6, 54); bult(c, kx + 8, 332, 3.6);
  // slidskåpet med kanaler och slid
  c.fillStyle = gr(c, 0, 258, 0, 292, [0, '#7c756c', 0.25, '#5a544c', 1, '#2c2824']); rr(c, 583, 260, 104, 32, 4); c.fill(); c.strokeStyle = '#100e0c'; c.lineWidth = 1.6; c.stroke();
  c.fillStyle = '#14110e'; c.fillRect(590, 267, 90, 19); c.fillStyle = 'rgba(240,240,236,0.16)'; c.fillRect(590, 267, 90, 19);
  c.fillStyle = '#14110e'; c.fillRect(596, 286, 8, 18); c.fillRect(666, 286, 8, 18); c.fillRect(630, 286, 10, 9);
  c.fillStyle = 'rgba(240,240,236,' + aV + ')'; c.fillRect(596, 286, 8, 18); c.fillStyle = 'rgba(240,240,236,' + aH + ')'; c.fillRect(666, 286, 8, 18);
  var slid = -Math.sin(fas) * 9;
  c.fillStyle = gr(c, 0, 272, 0, 286, [0, '#d8d2c8', 0.4, '#948e86', 1, '#4a4640']); c.beginPath(); c.moveTo(608 + slid, 286); c.lineTo(608 + slid, 274); c.lineTo(662 + slid, 274); c.lineTo(662 + slid, 286); c.lineTo(652 + slid, 286); c.quadraticCurveTo(635 + slid, 275, 618 + slid, 286); c.closePath(); c.fill(); c.strokeStyle = '#12100e'; c.lineWidth = 0.9; c.stroke();
  // slidstången till excentern på axeln
  stal(c, 662 + slid, 277.5, 60 - slid, 3.6, false); massing(c, 686, 274, 7, 11, k, true);
  var exA = fas + Math.PI / 2, exX = AX + Math.cos(exA) * 9, exY = AY + Math.sin(exA) * 9;
  c.strokeStyle = '#5c5750'; c.lineWidth = 3.4; c.beginPath(); c.moveTo(722, 279.3); c.lineTo(exX - 20, exY - 6); c.stroke(); c.strokeStyle = 'rgba(230,222,208,0.4)'; c.lineWidth = 0.8; c.beginPath(); c.moveTo(722, 278.3); c.lineTo(exX - 20, exY - 7); c.stroke(); bult(c, 722, 279.3, 2.2);
  bult(c, 589, 263.5, 1.8); bult(c, 681, 263.5, 1.8); stal(c, 624, 250, 22, 10, false, true); ror(c, [635, 262, 635, 250], 10, '#201d1a', '#57514a', '#9a9288');
  // kolvstången
  c.fillStyle = 'rgba(0,0,0,0.35)'; c.fillRect(kx + 8, 336.5, kh - kx - 8, 2.5);
  stal(c, kx + 8, 328, kh - kx - 8, 8, false); c.fillStyle = 'rgba(255,255,255,' + (0.3 + 0.5 * k) + ')'; c.fillRect(kx + 8, 329.4, kh - kx - 8, 1.1);
  // packboxen
  massing(c, 714, 318, 6, 28, k, true); massing(c, 719, 322, 8, 20, k, true); c.strokeStyle = mD(k); c.lineWidth = 0.7; c.strokeRect(714, 318, 6, 28); c.strokeRect(719, 322, 8, 20);
  stal(c, 714, 320.4, 16, 2.2, false, true); stal(c, 714, 341.4, 16, 2.2, false, true); bult(c, 729, 321.5, 2.3, k); bult(c, 729, 342.5, 2.3, k);

  // ── glidbanorna och korshuvudet ──
  var torrG = st.torr ? st.torr.glid : 0.05;
  stal(c, 730, 356, 7, 18, true, true); stal(c, 843, 356, 7, 18, true, true); stal(c, 730, 300, 7, 12, true, true); stal(c, 843, 300, 7, 12, true, true);
  if (torrG > 0.33) { c.fillStyle = gr(c, 0, 309, 0, 318, [0, '#7a5c48', 1, '#3e2c22']); c.fillRect(728, 309, 124, 8.5); c.fillStyle = gr(c, 0, 346, 0, 355, [0, '#7a5c48', 1, '#3e2c22']); c.fillRect(728, 346.5, 124, 8.5); }
  else { stal(c, 728, 309, 124, 8.5, false); stal(c, 728, 346.5, 124, 8.5, false); var gl = (t * 60) % 150; c.fillStyle = 'rgba(255,244,210,' + (0.25 + 0.35 * k) + ')'; c.fillRect(728, 316.3, 124, 1); c.fillRect(728, 346.6, 124, 1); c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(Math.min(840, 728 + gl), 310.2, 10, 1); }
  c.strokeStyle = '#12100e'; c.lineWidth = 0.8; c.strokeRect(728, 309, 124, 8.5); c.strokeRect(728, 346.5, 124, 8.5);
  if (torrG > 0.7) { c.fillStyle = 'rgba(255,120,40,' + (0.25 + 0.2 * Math.sin(t * 6)) + ')'; c.fillRect(728, 307, 124, 12); c.fillRect(728, 345, 124, 12); }
  massing(c, kh - 14, 317.5, 28, 4, k); massing(c, kh - 14, 342.5, 28, 4, k);
  c.fillStyle = gr(c, kh - 14, 320, kh + 14, 344, [0, '#b4aea4', 0.5, '#746e66', 1, '#3a3632']); rr(c, kh - 13, 321, 26, 22, 3); c.fill(); c.strokeStyle = '#12100e'; c.lineWidth = 1; c.stroke();
  massing(c, kh - 3, 310.5, 6, 7, k, true); c.fillStyle = mD(k); c.fillRect(kh - 4, 309.5, 8, 1.6);

  // ── vevstaken ──
  var skak = st.knack > 0 && gar ? Math.sin(t * 50) * 1.5 * (0.5 + st.knack) : 0, px2 = pinX + skak, vl = Math.atan2(pinY - 332, px2 - kh), langd = Math.hypot(px2 - kh, pinY - 332);
  // lagerbocken och axeln (bakom veven)
  c.fillStyle = gr(c, 884, 0, 956, 0, [0, '#1e1b18', 0.4, '#625b53', 1, '#201d1a']); c.beginPath(); c.moveTo(880 + skak, 374); c.lineTo(892 + skak, 348); c.lineTo(948 + skak, 348); c.lineTo(960 + skak, 374); c.closePath(); c.fill(); c.strokeStyle = '#0e0c0a'; c.lineWidth = 1.2; c.stroke(); bult(c, 888 + skak, 369, 2.6); bult(c, 952 + skak, 369, 2.6);
  // vevskivan
  c.fillStyle = 'rgba(0,0,0,0.4)'; cirkel(c, AX + skak + 3, AY + 4, 57); c.fill();
  c.fillStyle = rg(c, AX + skak - 16, AY - 20, 4, 70, [0, '#8a8379', 0.6, '#544e47', 1, '#262320']); cirkel(c, AX + skak, AY, 56); c.fill(); c.strokeStyle = '#0e0c0a'; c.lineWidth = 2; c.stroke();
  c.strokeStyle = 'rgba(0,0,0,0.3)'; c.lineWidth = 1; cirkel(c, AX + skak, AY, 49); c.stroke(); c.strokeStyle = 'rgba(235,225,205,0.25)'; c.lineWidth = 1.2; c.beginPath(); c.arc(AX + skak, AY, 54, 3.5, 4.9); c.stroke();
  c.save(); c.translate(AX + skak, AY); c.rotate(fas);
  c.fillStyle = 'rgba(20,18,16,0.55)'; c.beginPath(); c.arc(0, 0, 49, Math.PI - 0.75, Math.PI + 0.75); c.arc(0, 0, 26, Math.PI + 0.75, Math.PI - 0.75, true); c.closePath(); c.fill();
  c.fillStyle = gr(c, 0, -12, 0, 12, [0, '#b0aaa0', 0.5, '#7c766e', 1, '#3e3a36']); rr(c, -12, -11, VEVR + 24, 22, 11); c.fill(); c.strokeStyle = '#12100e'; c.lineWidth = 1; c.stroke();
  c.restore();
  c.fillStyle = rg(c, AX + skak - 4, AY - 4, 1, 15, [0, '#d2ccc2', 1, '#3c3834']); cirkel(c, AX + skak, AY, 13); c.fill(); c.strokeStyle = '#12100e'; c.stroke(); c.save(); c.translate(AX + skak, AY); c.rotate(fas); c.fillStyle = '#14110e'; c.fillRect(-2, -13, 4, 6); c.restore();
  // staken
  c.save(); c.translate(kh, 332); c.rotate(vl);
  c.fillStyle = 'rgba(0,0,0,0.3)'; c.fillRect(6, 5, langd - 12, 3);
  c.fillStyle = gr(c, 0, -6, 0, 6, [0, '#8e8880', 0.3, '#e0dad0', 0.6, '#8a847c', 1, '#3a3632']); c.beginPath(); c.moveTo(8, -3.6); c.lineTo(langd - 14, -5.4); c.lineTo(langd - 14, 5.4); c.lineTo(8, 3.6); c.closePath(); c.fill(); c.strokeStyle = '#12100e'; c.lineWidth = 0.8; c.stroke();
  // lilla änden
  c.fillStyle = gr(c, 0, -8, 0, 8, [0, '#c0bab0', 1, '#4a4640']); rr(c, -9, -8, 20, 16, 4); c.fill(); c.stroke();
  // stora änden: bygel, lagerskålar och kil
  c.fillStyle = gr(c, 0, -13, 0, 13, [0, '#c0bab0', 0.5, '#7e7870', 1, '#3a3632']); rr(c, langd - 17, -13, 31, 26, 4); c.fill(); c.strokeStyle = '#12100e'; c.lineWidth = 1; c.stroke();
  c.fillStyle = gr(c, 0, -9, 0, 9, [0, mL(k), 0.5, mM(k), 1, mD(k)]); rr(c, langd - 10, -9.5, 20, 19, 3); c.fill(); c.strokeStyle = mD(k); c.lineWidth = 0.6; c.stroke();
  var lossK = st.knack > 0 ? 3.5 : 0;
  c.fillStyle = st.knack > 0 ? '#b0582c' : gr(c, 0, -17, 0, 17, [0, '#e4ded4', 1, '#5c5750']); c.beginPath(); c.moveTo(langd - 15.5, -17 - lossK); c.lineTo(langd - 11.5, -17 - lossK); c.lineTo(langd - 12.2, 16 - lossK); c.lineTo(langd - 14.8, 16 - lossK); c.closePath(); c.fill(); c.strokeStyle = '#12100e'; c.lineWidth = 0.6; c.stroke();
  c.restore();
  c.fillStyle = rg(c, kh - 1.5, 330.5, 0.5, 6, [0, '#f0ece4', 1, '#55504a']); cirkel(c, kh, 332, 5); c.fill(); c.strokeStyle = '#12100e'; c.lineWidth = 0.8; c.stroke();
  c.fillStyle = rg(c, px2 - 2, pinY - 2, 0.5, 8, [0, '#f0ece4', 1, '#4a4640']); cirkel(c, px2, pinY, 6.5); c.fill(); c.stroke();
  // smörjkoppen ovanför vevlagret
  var torrV = st.torr ? st.torr.vev : 0.05, kopp = 910 + skak;
  ror(c, [AX + skak, 262, AX + skak, 276], 4, mD(k), mM(k), mL(k));
  massing(c, kopp - 1, 241, 22, 4, k); massing(c, kopp - 1, 260, 22, 4, k);
  c.fillStyle = 'rgba(20,24,22,0.8)'; c.fillRect(kopp + 1, 245, 18, 15); var oljeH = torrV > 0.33 ? 2 : 12;
  c.fillStyle = gr(c, kopp, 0, kopp + 20, 0, [0, '#7a5a10', 0.4, '#f0c850', 1, '#6a4c0c']); c.fillRect(kopp + 1, 260 - oljeH, 18, oljeH); c.fillStyle = 'rgba(255,255,255,0.3)'; c.fillRect(kopp + 3, 246, 1.6, 13);
  if (torrV <= 0.33 && gar) { var od = (t * 0.9) % 1; c.fillStyle = 'rgba(240,200,80,' + (1 - od) + ')'; cirkel(c, AX + skak, 268 + od * 8, 1.2); c.fill(); }
  if (torrV > 0.7) { c.fillStyle = 'rgba(255,120,40,' + (0.2 + 0.2 * Math.sin(t * 6)) + ')'; cirkel(c, px2, pinY, 18); c.fill(); }

  // ── smörjaren ──
  var sx2 = 760, sy2 = 500, sh = [sx2 + 26, sy2 - 80 + Math.sin(t * 1.3) * 2.5];
  gubbe(c, sx2, sy2, { hud: '#9a6a48', troja: ['#8e8674', '#e8e0c8', '#fff2d6'], mossa: '#b8322c', kant: 'rgba(255,214,150,0.5)', hand: sh, skarm: true });
  if (!o.stok.kanna && o.lage !== 'stad') R.sak(c, 'kanna', sh[0] + 5, sh[1] - 12, 0.5, 0.62, k);

  // ── stöket, och det som kommit på plats ──
  var lockOppet = o.lage === 'stad' && !(o.klar.trassel && o.klar.trasor), U = R.MAL.tunna;
  if (lockOppet) { c.fillStyle = '#0c0e10'; c.beginPath(); c.ellipse(U.x + U.w / 2, 448, U.w / 2 - 4, 4, 0, 0, TAU); c.fill(); c.save(); c.translate(U.x + U.w + 2, 500); c.rotate(-0.22); c.fillStyle = gr(c, -4, 0, 4, 0, [0, '#8a9298', 1, '#30363a']); rr(c, -4, -50, 8, 50, 3); c.fill(); c.strokeStyle = '#14181c'; c.lineWidth = 0.8; c.stroke(); c.restore(); }
  else { c.fillStyle = gr(c, U.x, 0, U.x + U.w, 0, [0, '#1e2226', 0.28, '#aab2b8', 0.5, '#6e767c', 1, '#1a1e22']); rr(c, U.x + 1, 441, U.w - 2, 9, 3); c.fill(); c.strokeStyle = '#101418'; c.lineWidth = 0.8; c.stroke(); massing(c, U.x + U.w / 2 - 5, 436, 10, 5, k); }
  if (o.klar.krus) R.sak(c, 'krus', 494, 320, 0, 0.72, k, true);
  ['aska', 'spill', 'krus', 'trasor', 'nyckel', 'hammare', 'trassel', 'kanna'].forEach(function (id) {
    var pos = o.pos && o.pos[id], hem = R.HEM[id], ligger = o.lage === 'stad' ? !o.klar[id] : !!o.stok[id];
    if (pos) { if (pos.a != null) c.globalAlpha = pos.a; R.sak(c, id, pos.x, pos.y, pos.rot, pos.s || 1, k); c.globalAlpha = 1; return; }
    if (ligger) {
      var p = R.SAK[id];
      if (id === 'kanna') { c.fillStyle = 'rgba(5,4,3,0.8)'; c.beginPath(); c.ellipse(p.x - 26, p.y + 9, 20, 3.5, 0, 0, TAU); c.fill(); c.fillStyle = 'rgba(255,235,190,0.25)'; c.beginPath(); c.ellipse(p.x - 28, p.y + 8.2, 8, 0.8, 0, 0, TAU); c.fill(); }
      if (id === 'trasor' && o.lage !== 'stad' && gar) for (var w = 0; w < 2; w++) { var wk = (t * 0.25 + w * 0.5) % 1; puff(c, p.x + Math.sin(t + w) * 5, p.y - 14 - wk * 46, 5 + wk * 10, 0.12 * (1 - wk)); }
      R.sak(c, id, p.x, p.y + (id === 'nyckel' && gar ? Math.sin(t * 40) * 0.5 : 0), p.rot, 1, k);
      if (o.vald === id) { c.strokeStyle = 'rgba(255,230,150,' + (0.6 + 0.3 * Math.sin(t * 6)) + ')'; c.lineWidth = 2; c.setLineDash([5, 4]); cirkel(c, p.x, p.y, p.r + 4); c.stroke(); c.setLineDash([]); }
    } else if (hem && id !== 'trassel' && id !== 'trasor' && (o.lage === 'stad' ? o.klar[id] : !o.stok[id]) && !(id === 'kanna' && o.lage !== 'stad')) R.sak(c, id, hem.x, hem.y, hem.rot, 1, k);
  });
  if (o.sand > 0) { var sp = R.SAK.spill; c.fillStyle = 'rgba(214,188,130,' + Math.min(1, o.sand) * 0.9 + ')'; c.beginPath(); c.ellipse(sp.x, sp.y, 44, 8.5, 0, 0, TAU); c.fill(); for (i = 0; i < 30; i++) { c.fillStyle = 'rgba(120,96,56,' + Math.min(1, o.sand) * 0.7 + ')'; cirkel(c, sp.x + (sl(i * 2.1) - 0.5) * 80, sp.y + (sl(i * 6.3) - 0.5) * 13, 0.9); c.fill(); } }
  // målen pulserar när något är valt
  if (o.malPuls) o.malPuls.forEach(function (mn) { var M = R.MAL[mn]; c.strokeStyle = 'rgba(255,230,150,' + (0.55 + 0.35 * Math.sin(t * 6)) + ')'; c.lineWidth = 2.5; rr(c, M.x - 3, M.y - 3, M.w + 6, M.h + 6, 6); c.stroke(); });

  // ── ånga och läckor ──
  if (L.ventil) for (i = 0; i < 8; i++) { var vk2 = (t * 2 + i / 8) % 1; puff(c, 362 + vk2 * 14 + Math.sin(i * 3) * 4, 142 - vk2 * 110, 7 + vk2 * 24, 0.6 * (1 - vk2)); }
  if (L.pysFlans > 0.05) for (i = 0; i < 7; i++) { var fk = (t * 3 + i / 7) % 1; puff(c, 479 + fk * 34, 98 - fk * 46 + Math.sin(i * 2) * 4, 4 + fk * 16, 0.6 * (1 - fk)); }
  if (L.pysPack > 0.05) for (i = 0; i < 8; i++) { var pk = (t * 3.5 + i / 8) % 1; puff(c, 728 + pk * 16, (i % 2 ? 320 : 344) + (i % 2 ? -1 : 1) * pk * 44, 4 + pk * 14, 0.6 * (1 - pk)); }
  if (gar) for (i = 0; i < 3; i++) { var ak = (t * 0.5 + i / 3) % 1; puff(c, 636 + Math.sin(t + i * 2) * 5, 246 - ak * 40, 5 + ak * 12, 0.10 * (1 - ak)); }

  // ── lyktan ──
  var sv2 = Math.sin(t * 0.9) * 0.08, lx = 520 + Math.sin(sv2) * 62, ly = 34 + Math.cos(sv2) * 62;
  c.strokeStyle = '#0c0a08'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(520, 34); c.lineTo(lx, ly - 6); c.stroke(); bult(c, 520, 34, 2.4);
  c.save(); c.translate(lx, ly); c.rotate(-sv2);
  massing(c, -7, -7, 14, 5, k); massing(c, -9, 16, 18, 5, k); c.fillStyle = mM(k); c.beginPath(); c.moveTo(-5, -7); c.lineTo(0, -12); c.lineTo(5, -7); c.fill();
  c.fillStyle = 'rgba(255,225,150,0.32)'; c.fillRect(-7.5, -2, 15, 18); c.fillStyle = rg(c, 0, 9, 0.5, 7, [0, '#fffbe6', 0.5, '#ffd070', 1, 'rgba(255,170,60,0)']); c.beginPath(); c.ellipse(0, 8 + Math.sin(t * 9) * 0.4, 3.2, 7, 0, 0, TAU); c.fill();
  c.strokeStyle = mD(k); c.lineWidth = 1.2; c.strokeRect(-7.5, -2, 15, 18); c.beginPath(); c.moveTo(0, -2); c.lineTo(0, 16); c.stroke();
  c.restore();

  // ── ljuset ──
  c.fillStyle = rg(c, lx, ly + 60, 60, 760, [0, 'rgba(0,0,0,0)', 0.5, 'rgba(0,0,0,0.16)', 1, 'rgba(0,0,0,0.6)']); c.fillRect(-400, -400, 1800, 1400);
  c.globalCompositeOperation = 'lighter';
  c.fillStyle = rg(c, lx, ly + 8, 4, 400, [0, 'rgba(255,196,110,0.30)', 0.25, 'rgba(255,170,80,0.12)', 1, 'rgba(255,150,60,0)']); c.fillRect(lx - 400, ly - 392, 800, 800);
  var fl = flamma * (0.85 + 0.15 * Math.sin(t * 11) * Math.sin(t * 7.3));
  c.fillStyle = rg(c, 205, 420, 10, 230, [0, 'rgba(255,130,40,' + 0.34 * fl + ')', 0.4, 'rgba(255,90,20,' + 0.12 * fl + ')', 1, 'rgba(255,80,10,0)']); c.fillRect(-30, 190, 470, 420);
  c.fillStyle = gr(c, 0, 500, 0, 540, [0, 'rgba(255,130,50,' + 0.16 * fl + ')', 1, 'rgba(255,130,50,0)']); c.beginPath(); c.moveTo(150, 500); c.lineTo(262, 500); c.lineTo(330, 560); c.lineTo(110, 560); c.fill();
  for (i = 0; i < 16; i++) { var mk = (t * 0.03 + sl(i * 3.3)) % 1; x = lx - 150 + sl(i * 1.1) * 300 + Math.sin(t * 0.4 + i) * 12; y = ly + 30 + mk * 260; c.fillStyle = 'rgba(255,225,170,' + 0.22 * Math.sin(mk * Math.PI) + ')'; cirkel(c, x, y, 0.9); c.fill(); }
  c.globalCompositeOperation = 'source-over';

  // ── putsad mässing blänker när allt är undanröjt ──
  if (o.glans > 0) [[335, 240], [392, 208], [362, 152], [472, 424], [723, 320], [920, 244], [lx, ly + 2]].forEach(function (p, n) { var g = Math.max(0, Math.sin(t * 2.2 + n * 1.4)) * o.glans; if (g < 0.05) return; c.strokeStyle = 'rgba(255,250,225,' + g * 0.9 + ')'; c.lineWidth = 1; c.beginPath(); c.moveTo(p[0] - 7 * g, p[1]); c.lineTo(p[0] + 7 * g, p[1]); c.moveTo(p[0], p[1] - 7 * g); c.lineTo(p[0], p[1] + 7 * g); c.stroke(); });
};

// Markering av en zon i läroläget: hörnvinklar i stället för en ruta
R.zon = function (c, r, t) {
  var a = 0.6 + 0.3 * Math.sin(t * 3), l = 18, x0 = r.x + 5, y0 = r.y + 5, x1 = r.x + r.w - 5, y1 = r.y + r.h - 5;
  c.strokeStyle = 'rgba(255,224,130,' + a + ')'; c.lineWidth = 2.2; c.lineCap = 'round'; c.beginPath();
  c.moveTo(x0, y0 + l); c.lineTo(x0, y0); c.lineTo(x0 + l, y0); c.moveTo(x1 - l, y0); c.lineTo(x1, y0); c.lineTo(x1, y0 + l);
  c.moveTo(x1, y1 - l); c.lineTo(x1, y1); c.lineTo(x1 - l, y1); c.moveTo(x0 + l, y1); c.lineTo(x0, y1); c.lineTo(x0, y1 - l); c.stroke();
};
R.kolv = function (fas) { var pinX = AX + Math.cos(fas) * VEVR, pinY = AY + Math.sin(fas) * VEVR; return pinX - Math.sqrt(STAKE * STAKE - (pinY - AY) * (pinY - AY)); };
})();
