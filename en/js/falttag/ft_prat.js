/* Fälttåget – samtalen (ft_prat.js): Mitre i Yataytí Corá, freden med Argentina och natten
   i López tält. Texterna står i ft_prat_data.js. Varje samtal kan föras med färdiga repliker
   eller som ett fritt samtal med en AI (ft_hjarna.js). I det fria samtalet spelar en modell
   motparten, och en SEPARAT bedömning med fasta kriterier avgör utgången efteråt. Svarar inte
   domaren bedöms samtalet med nyckelord.

   Överst målas scenen: palmlunden, där solen sjunker under de fem timmarna, eller tältet,
   där stearinljuset är både klockan och marskalkens humör. */
(function () {
'use strict';
var FT = window.FT, Mo = FT.Mo, U = Mo.U, H = FT.Hjarna, D = FT.PratData, e = U.esc;
// brett läge: scenen till vänster och samtalet till höger (dator, och telefon på tvären)
var MQ = '(min-width:900px),(min-width:640px) and (max-height:520px)';
function bred() { return !!(window.matchMedia && matchMedia(MQ).matches); }

(function () {
  var s = document.createElement('style');
  s.textContent = '.mo-prat .mo-bladinne{max-width:1180px;padding-top:0}' +
    '.pr-scen{position:sticky;z-index:4;margin:0 calc(-1*max(14px,env(safe-area-inset-right))) 0 calc(-1*max(14px,env(safe-area-inset-left)));background:#0d0b08;border-bottom:1px solid #6b5330}.pr-scen canvas{display:block;width:100%;height:min(29vh,230px)}' +
    '.pr-tid{position:absolute;left:10px;bottom:6px;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:rgba(255,244,214,.86);text-shadow:0 1px 3px #000,0 0 8px rgba(0,0,0,.8);pointer-events:none}' +
    '.pr-rad{margin:11px 0;line-height:1.5}.pr-ber{font-style:italic;color:#dccba0}' +
    '.pr-du{margin-left:12%;background:rgba(79,122,60,.22);border:1px solid #5c7a4a;border-radius:10px 10px 2px 10px;padding:8px 12px}.pr-du small,.pr-han small{display:block;font-size:11.5px;letter-spacing:.1em;text-transform:uppercase;margin-bottom:2px}.pr-du small{color:#b9d3a4}' +
    '.pr-han{display:flex;gap:10px;align-items:flex-start;margin-right:5%}.pr-han img{width:48px;height:48px;border-radius:50%;object-fit:cover;object-position:50% 16%;border:1px solid #a58a52;flex:none;background:#2a2014}' +
    '.pr-han>div{background:rgba(60,44,22,.62);border:1px solid #6b5330;border-radius:2px 10px 10px 10px;padding:8px 12px;flex:1;min-width:0;min-height:30px}.pr-han small{color:#e9cf8e}' +
    '.pr-in{margin-top:14px;padding-top:10px;border-top:1px solid rgba(138,116,68,.45)}.pr-in h3{margin-top:4px}' +
    '.pr-grupp{font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:#c9b98e;margin:14px 0 0}' +
    '.pr-bord{display:grid;gap:10px}.pr-bord fieldset{border:1px solid #6b5330;border-radius:10px;padding:8px 12px 10px;margin:0;background:rgba(60,44,22,.4)}.pr-bord legend{color:#e9cf8e;padding:0 6px;font-size:15px}' +
    '.pr-bord label{display:flex;gap:10px;align-items:flex-start;padding:7px 2px;cursor:pointer;line-height:1.35}.pr-bord input{margin-top:3px;accent-color:#c9a24a;width:18px;height:18px;flex:none}' +
    '.pr-arg{border-left:3px solid #8fbf73;padding:2px 0 2px 12px;margin:12px 0}.pr-arg i{display:block;color:#d9b9a0;margin-top:3px}' +
    '.pr-vanta{color:#c9b98e;font-style:italic}.pr-vanta:after{content:"";display:inline-block;width:1.2em;text-align:left;animation:prp 1.2s steps(4) infinite}@keyframes prp{0%{content:""}25%{content:"."}50%{content:".."}75%{content:"..."}}' +
    '@media ' + MQ + '{.pr-wrap{display:grid;grid-template-columns:minmax(0,45%) minmax(0,1fr);gap:24px;align-items:start}.pr-scen{margin:16px 0 0;border:1px solid #6b5330;border-radius:8px;overflow:hidden}.pr-scen canvas{height:min(72vh,600px)}.pr-kol{padding-top:8px}}' +
    '@media (min-width:640px) and (max-height:520px){.pr-wrap{grid-template-columns:minmax(0,38%) minmax(0,1fr);gap:16px}.pr-scen{margin-top:8px}.pr-scen canvas{height:calc(100vh - 78px)}}' +
    '@media (max-height:520px) and (max-width:639px){.pr-scen{position:relative!important;top:0!important}.pr-scen canvas{height:118px}}' +
    '@media (prefers-reduced-motion:reduce){.pr-vanta:after{animation:none;content:"..."}}';
  document.head.appendChild(s);
})();

// ═════════ Målade scener ═════════
function mix(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
function rgb(a, al) { return 'rgba(' + (a[0] | 0) + ',' + (a[1] | 0) + ',' + (a[2] | 0) + ',' + (al == null ? 1 : al) + ')'; }
function tre(a, b, d, t) { return t < 0.5 ? mix(a, b, t * 2) : mix(b, d, t * 2 - 1); }
function linje(c, a, b, d, f) { c.beginPath(); c.moveTo(a, b); c.lineTo(d, f); c.stroke(); }
function lem(c, ax, ay, bx, by, wa, wb) {      // en lem som smalnar: från a (bredd wa) till b (bredd wb)
  var dx = bx - ax, dy = by - ay, l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l;
  c.beginPath(); c.moveTo(ax + nx * wa / 2, ay + ny * wa / 2); c.lineTo(bx + nx * wb / 2, by + ny * wb / 2); c.arc(bx, by, wb / 2, Math.atan2(ny, nx), Math.atan2(ny, nx) + Math.PI, true);
  c.lineTo(ax - nx * wa / 2, ay - ny * wa / 2); c.arc(ax, ay, wa / 2, Math.atan2(-ny, -nx), Math.atan2(-ny, -nx) + Math.PI, true); c.closePath(); c.fill();
}
// En sittande man i profil. Enhetsrum: höften i origo, y nedåt, vänd mot +x. o: { vand, lut, arm, hatt, drakt, f: färger, sken }
function sittande(c, x, y, h, o) {
  var f = o.f, l = o.lut || 0, sx = Math.sin(l) * 0.36 - 0.01, sy = -Math.cos(l) * 0.36, hx = sx + Math.sin(l) * 0.12 + 0.012, hy = sy - Math.cos(l) * 0.118;
  c.save(); c.translate(x, y); c.scale((o.vand || 1) * h, h); c.lineJoin = 'round'; c.lineCap = 'round';
  // fällstolen
  if (!o.utanStol) { c.strokeStyle = '#2e2114'; c.lineWidth = 0.016; linje(c, -0.13, 0.035, 0.19, 0.035); linje(c, -0.11, 0.035, 0.15, 0.3); linje(c, 0.17, 0.035, -0.09, 0.3); linje(c, -0.13, 0.035, -0.15, -0.2); }
  // bortre benet
  c.fillStyle = f.byxaM; lem(c, 0.0, 0.0, 0.25, -0.005, 0.1, 0.08); lem(c, 0.25, -0.005, 0.255, 0.25, 0.08, 0.06);
  c.fillStyle = f.stovelM; lem(c, 0.255, 0.15, 0.255, 0.275, 0.07, 0.062); lem(c, 0.25, 0.285, 0.345, 0.292, 0.05, 0.036);
  // hitre benet
  c.fillStyle = f.byxa; lem(c, -0.01, 0.005, 0.285, -0.012, 0.115, 0.09); lem(c, 0.285, -0.012, 0.3, 0.25, 0.09, 0.066);
  if (f.rand) { c.strokeStyle = f.rand; c.lineWidth = 0.012; linje(c, 0.02, -0.03, 0.27, -0.045); }
  c.fillStyle = f.stovel; lem(c, 0.297, 0.13, 0.3, 0.275, 0.078, 0.068); lem(c, 0.29, 0.29, 0.4, 0.296, 0.056, 0.04);
  if (f.sporre) { c.strokeStyle = f.sporre; c.lineWidth = 0.008; linje(c, 0.262, 0.275, 0.238, 0.286); }
  // bålen
  c.fillStyle = f.rock; c.beginPath(); c.moveTo(-0.085, 0.04); c.quadraticCurveTo(-0.12, sy * 0.5, sx - 0.085, sy + 0.01); c.quadraticCurveTo(sx - 0.02, sy - 0.05, sx + 0.065, sy + 0.012);
  c.quadraticCurveTo(sx + 0.1 + l * 0.06, sy * 0.45, 0.075, 0.035); c.closePath(); c.fill();
  if (o.drakt === 'rock') { c.beginPath(); c.moveTo(-0.085, 0.03); c.lineTo(0.16, 0.0); c.lineTo(0.2, 0.085); c.lineTo(-0.07, 0.09); c.closePath(); c.fill(); c.fillStyle = f.krage || '#d8d2c0'; c.beginPath(); c.moveTo(sx + 0.03, sy - 0.012); c.lineTo(sx + 0.062, sy + 0.035); c.lineTo(sx + 0.03, sy + 0.05); c.closePath(); c.fill(); }
  if (o.drakt === 'skjorta') {      // rocken hängd över axlarna
    c.fillStyle = f.kappa; c.beginPath(); c.moveTo(sx - 0.03, sy - 0.035); c.quadraticCurveTo(sx - 0.15, sy + 0.05, -0.16, 0.06); c.lineTo(-0.075, 0.06); c.quadraticCurveTo(-0.09, sy * 0.5, sx - 0.045, sy + 0.03); c.closePath(); c.fill();
    c.fillStyle = f.guld; c.beginPath(); c.ellipse(sx - 0.055, sy - 0.012, 0.05, 0.02, -0.25, 0, 7); c.fill(); c.strokeStyle = f.guld; c.lineWidth = 0.007; for (var q = 0; q < 5; q++) linje(c, sx - 0.095 + q * 0.016, sy, sx - 0.105 + q * 0.016, sy + 0.035);
    c.strokeStyle = 'rgba(60,40,20,.35)'; c.lineWidth = 0.006; linje(c, sx + 0.035, sy + 0.03, 0.05, 0.02);
  }
  // huvudet
  c.fillStyle = f.hud; c.beginPath(); c.ellipse(hx, hy, 0.058, 0.066, 0, 0, 7); c.fill(); lem(c, sx + 0.005, sy - 0.02, hx - 0.008, hy + 0.04, 0.06, 0.05);
  c.beginPath(); c.moveTo(hx + 0.05, hy - 0.012); c.lineTo(hx + 0.076, hy + 0.012); c.lineTo(hx + 0.05, hy + 0.022); c.closePath(); c.fill();
  c.fillStyle = f.har; c.beginPath(); c.ellipse(hx - 0.022, hy - 0.022, 0.05, 0.058, -0.3, 0, 7); c.fill();
  c.beginPath(); c.moveTo(hx - 0.01, hy + 0.012); c.quadraticCurveTo(hx + 0.02, hy + 0.03, hx + 0.058, hy + 0.024); c.quadraticCurveTo(hx + 0.066, hy + 0.075, hx + 0.018, hy + 0.098); c.quadraticCurveTo(hx - 0.03, hy + 0.07, hx - 0.01, hy + 0.012); c.fill();
  c.fillStyle = f.hud; c.beginPath(); c.ellipse(hx + 0.012, hy - 0.004, 0.03, 0.024, 0, 0, 7); c.fill();
  c.fillStyle = '#1a120a'; c.beginPath(); c.arc(hx + 0.032, hy - 0.012, 0.006, 0, 7); c.fill();
  if (o.hatt === 'slok') { c.fillStyle = f.hatt; c.beginPath(); c.ellipse(hx - 0.005, hy - 0.05, 0.118, 0.02, -0.06, 0, 7); c.fill(); c.beginPath(); c.moveTo(hx - 0.062, hy - 0.05); c.quadraticCurveTo(hx - 0.06, hy - 0.125, hx - 0.005, hy - 0.122); c.quadraticCurveTo(hx + 0.05, hy - 0.125, hx + 0.052, hy - 0.052); c.closePath(); c.fill(); c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 0.008; linje(c, hx - 0.06, hy - 0.062, hx + 0.05, hy - 0.064); }
  if (o.hatt === 'kepi') { c.fillStyle = f.hatt; c.beginPath(); c.moveTo(hx - 0.066, hy - 0.04); c.lineTo(hx - 0.05, hy - 0.126); c.lineTo(hx + 0.05, hy - 0.112); c.lineTo(hx + 0.058, hy - 0.044); c.closePath(); c.fill(); c.beginPath(); c.moveTo(hx + 0.05, hy - 0.052); c.lineTo(hx + 0.122, hy - 0.034); c.lineTo(hx + 0.056, hy - 0.036); c.closePath(); c.fill(); c.strokeStyle = f.guld; c.lineWidth = 0.011; linje(c, hx - 0.063, hy - 0.052, hx + 0.056, hy - 0.052); }
  // ponchon
  if (o.drakt === 'poncho') {
    c.fillStyle = f.poncho; c.beginPath(); c.moveTo(sx - 0.03, sy - 0.03); c.quadraticCurveTo(sx - 0.17, sy + 0.1, -0.19, 0.075); c.quadraticCurveTo(0.0, 0.11, 0.25, 0.03); c.quadraticCurveTo(sx + 0.19, sy + 0.14, sx + 0.04, sy - 0.02); c.closePath(); c.fill();
    c.strokeStyle = f.ponchoM; c.lineWidth = 0.01; c.beginPath(); c.moveTo(sx, sy + 0.02); c.quadraticCurveTo(sx - 0.05, sy + 0.2, -0.09, 0.08); c.stroke(); c.beginPath(); c.moveTo(sx + 0.03, sy + 0.03); c.quadraticCurveTo(sx + 0.1, sy + 0.2, 0.12, 0.065); c.stroke();
    c.strokeStyle = f.guld; c.lineWidth = 0.012; c.beginPath(); c.moveTo(-0.19, 0.075); c.quadraticCurveTo(0.0, 0.11, 0.25, 0.03); c.stroke();
  }
  // armen
  var ex, ey, ax, ay, arm = o.arm || 'kna';
  if (arm === 'cigarr') { ex = sx + 0.1; ey = sy + 0.17; ax = hx + 0.1; ay = hy + 0.05; }
  else if (arm === 'kors') { ex = sx + 0.085; ey = sy + 0.17; ax = sx - 0.035; ay = sy + 0.155; }
  else if (arm === 'glas') { ex = sx + 0.07; ey = sy + 0.19; ax = sx + 0.2; ay = sy + 0.115; }
  else if (arm === 'bord') { ex = sx + 0.11; ey = sy + 0.17; ax = sx + 0.31; ay = sy + 0.165; }
  else if (arm === 'hand') { ex = sx + 0.2; ey = sy + 0.14; ax = sx + 0.435; ay = sy + 0.105; }
  else { ex = sx + 0.035; ey = sy + 0.2; ax = 0.235; ay = -0.05; }
  c.fillStyle = o.drakt === 'poncho' ? f.poncho : f.arm || f.rock; lem(c, sx + 0.005, sy + 0.035, ex, ey, 0.088, 0.07); lem(c, ex, ey, ax, ay, 0.068, 0.05);
  if (o.drakt === 'poncho') { c.strokeStyle = f.guld; c.lineWidth = 0.009; c.beginPath(); c.arc(ax, ay, 0.027, 0, 7); c.stroke(); }
  c.fillStyle = f.hud; c.beginPath(); c.arc(ax, ay, 0.027, 0, 7); c.fill();
  if (arm === 'cigarr') { c.strokeStyle = '#5a3a1c'; c.lineWidth = 0.013; linje(c, ax + 0.01, ay - 0.006, ax + 0.068, ay - 0.016); c.fillStyle = '#ff9a3c'; c.beginPath(); c.arc(ax + 0.072, ay - 0.017, 0.008, 0, 7); c.fill(); }
  if (arm === 'glas') { c.fillStyle = 'rgba(214,150,60,.9)'; c.fillRect(ax - 0.012, ay - 0.05, 0.03, 0.036); c.strokeStyle = 'rgba(255,240,200,.7)'; c.lineWidth = 0.005; c.strokeRect(ax - 0.014, ay - 0.062, 0.034, 0.05); }
  c.restore();
  return { cig: arm === 'cigarr' ? { x: x + (o.vand || 1) * h * (ax + 0.075), y: y + h * (ay - 0.02) } : null, hand: { x: x + (o.vand || 1) * h * ax, y: y + h * ay }, huvud: { x: x + (o.vand || 1) * h * hx, y: y + h * hy } };
}
function hast(c, x, y, s, vand, farg) {
  c.save(); c.translate(x, y); c.scale(vand * s, s); c.fillStyle = farg; c.strokeStyle = farg; c.lineCap = 'round';
  c.beginPath(); c.ellipse(0, -0.52, 0.34, 0.15, 0, 0, 7); c.fill();
  c.beginPath(); c.moveTo(0.22, -0.6); c.lineTo(0.42, -0.9); c.lineTo(0.52, -0.84); c.lineTo(0.36, -0.46); c.closePath(); c.fill();
  c.beginPath(); c.ellipse(0.52, -0.88, 0.12, 0.055, 0.5, 0, 7); c.fill(); c.beginPath(); c.moveTo(0.42, -0.94); c.lineTo(0.44, -1.02); c.lineTo(0.48, -0.93); c.fill();
  c.lineWidth = 0.055; linje(c, -0.24, -0.46, -0.27, 0); linje(c, -0.15, -0.44, -0.12, 0); linje(c, 0.2, -0.44, 0.17, 0); linje(c, 0.28, -0.46, 0.31, 0);
  c.lineWidth = 0.04; c.beginPath(); c.moveTo(-0.33, -0.56); c.quadraticCurveTo(-0.46, -0.5, -0.42, -0.2); c.stroke();
  c.restore();
}
function palm(c, x, y, h, r, mork) {
  var tx = x + h * 0.1 * (r() - 0.5), ty = y - h, st = mork ? '#241f14' : '#6e5a3c', i, n = 13;
  c.strokeStyle = st; c.lineCap = 'round'; c.lineWidth = h * 0.055; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + (tx - x) * 0.1, y - h * 0.55, tx, ty); c.stroke();
  if (!mork) { c.strokeStyle = 'rgba(40,28,14,.4)'; c.lineWidth = Math.max(0.6, h * 0.008); for (i = 1; i < 12; i++) { var py = y - h * i / 12, px = x + (tx - x) * Math.pow(i / 12, 2); linje(c, px - h * 0.026, py, px + h * 0.026, py - h * 0.012); } }
  for (i = 0; i < n; i++) {
    var a = -Math.PI * (0.03 + 0.94 * (i + r() * 0.5) / n), L = h * (0.4 + r() * 0.16), fall = L * (0.3 + 0.5 * Math.abs(Math.cos(a))), bx = tx + Math.cos(a) * L, by = ty + Math.sin(a) * L * 0.75 + fall, kx = tx + Math.cos(a) * L * 0.55, ky = ty + Math.sin(a) * L * 0.95 - L * 0.12;
    var g = mork ? [26 + r() * 10, 44 + r() * 14, 22] : [58 + r() * 34, 92 + r() * 40, 44 + r() * 14];
    c.strokeStyle = rgb(g); c.lineWidth = Math.max(0.8, h * 0.012); c.beginPath(); c.moveTo(tx, ty); c.quadraticCurveTo(kx, ky, bx, by); c.stroke();
    c.lineWidth = Math.max(0.6, h * 0.006);
    for (var k = 1; k <= 9; k++) { var t = k / 10, u = 1 - t, qx = u * u * tx + 2 * u * t * kx + t * t * bx, qy = u * u * ty + 2 * u * t * ky + t * t * by, ll = L * 0.2 * (1.1 - t * 0.7), sv = Math.cos(a) >= 0 ? 1 : -1;
      linje(c, qx, qy, qx + sv * ll * 0.35, qy + ll); linje(c, qx, qy, qx - sv * ll * 0.5, qy + ll * 0.75); }
  }
  if (!mork) { c.fillStyle = '#8a5a22'; for (i = 0; i < 5; i++) { c.beginPath(); c.arc(tx + (r() - 0.5) * h * 0.06, ty + h * 0.035 + r() * h * 0.03, h * 0.012, 0, 7); c.fill(); } }
}
var F = {
  mitre: { hud: '#c99a72', har: '#2a2018', rock: '#2f3440', arm: '#343a47', byxa: '#4a5160', byxaM: '#3a404c', stovel: '#1c1712', stovelM: '#15110d', hatt: '#5a5246', krage: '#e2dcc8', guld: '#c9a24a' },
  lopez: { hud: '#c08f66', har: '#17110c', rock: '#1b2238', byxa: '#1f2a4a', byxaM: '#17203a', stovel: '#15110d', stovelM: '#0f0c09', hatt: '#8a1c1c', guld: '#e2b84a', poncho: '#b3261e', ponchoM: '#7c1712', rand: '#e2b84a', sporre: '#d8d8d8' },
  sandebud: { hud: '#b98a62', har: '#1a140e', rock: '#1b2238', byxa: '#1f2a4a', byxaM: '#17203a', stovel: '#15110d', stovelM: '#0f0c09', hatt: '#1f2a4a', guld: '#c9a24a', poncho: '#34405c', ponchoM: '#232c44', rand: '#b3261e' },
  flores: { hud: '#b98a62', har: '#1c1610', rock: '#3a2f24', arm: '#3a2f24', byxa: '#2a241c', byxaM: '#211c16', stovel: '#15110d', stovelM: '#0f0c09', hatt: '#2a241c', guld: '#b9963a', poncho: '#5c4a34', ponchoM: '#3c3022' }
};
var lager = {};
function palmlager(W, Hh, regn, dpr) {
  var nyckel = W + 'x' + Hh + (regn ? 'r' : '') + dpr; if (lager.n === nyckel) return lager.d;
  var d = U.duk(W * dpr, Hh * dpr), c = d.getContext('2d'), r = U.rng(77); c.scale(dpr, dpr);
  var pl = [[0.2, 0.66, 0.3], [0.31, 0.64, 0.22], [0.71, 0.65, 0.26], [0.82, 0.67, 0.34], [0.9, 0.64, 0.2], [0.44, 0.63, 0.16], [0.6, 0.63, 0.15], [0.07, 0.65, 0.24]];
  pl.forEach(function (p) { palm(c, W * p[0], Hh * p[1], Hh * p[2], r, false); });
  if (regn) { c.globalCompositeOperation = 'source-atop'; c.fillStyle = 'rgba(60,70,78,.42)'; c.fillRect(0, 0, W, Hh); c.globalCompositeOperation = 'source-over'; }
  // två mörka palmer närmast, som en ram
  palm(c, -Hh * 0.1, Hh * 1.0, Hh * 0.9, r, true); palm(c, W + Hh * 0.12, Hh * 1.02, Hh * 0.86, r, true);
  lager.n = nyckel; lager.d = d; return d;
}
// st: { tid 0..1, v, flores: 0 (är där) … 1 (borta), regn, lofte, t }
function ritaLund(c, W, Hh, st) {
  var t = st.tid || 0, regn = !!st.regn, hz = Hh * 0.6, i, r = U.rng(5);
  var topp = regn ? [92, 100, 110] : tre([104, 160, 212], [112, 150, 196], [74, 84, 140], t), mitt = regn ? [128, 134, 138] : tre([176, 208, 226], [224, 196, 160], [222, 132, 92], t), hor = regn ? [156, 158, 152] : tre([232, 226, 196], [248, 218, 156], [250, 196, 112], t);
  var g = c.createLinearGradient(0, 0, 0, hz); g.addColorStop(0, rgb(topp)); g.addColorStop(0.6, rgb(mitt)); g.addColorStop(1, rgb(hor)); c.fillStyle = g; c.fillRect(0, 0, W, hz + 1);
  if (!regn) { var sxp = W * (0.74 - 0.5 * t), syp = hz * (0.14 + 0.78 * t * t), sr = Hh * 0.045; U.glod(c, sxp, syp, Hh * (0.5 + 0.3 * t), tre([255, 250, 220], [255, 226, 150], [255, 170, 90], t).map(Math.round).join(','), 0.5); c.fillStyle = rgb(tre([255, 252, 236], [255, 240, 190], [255, 206, 130], t)); c.beginPath(); c.arc(sxp, syp, sr, 0, 7); c.fill(); }
  // moln
  for (i = 0; i < (regn ? 9 : 5); i++) { var mx = W * r(), my = hz * (0.08 + 0.5 * r()), mb = W * (0.1 + 0.14 * r()); c.fillStyle = regn ? 'rgba(70,76,84,' + (0.25 + 0.2 * r()) + ')' : rgb(tre([255, 255, 255], [255, 236, 206], [250, 170, 130], t), 0.5); for (var j = 0; j < 4; j++) { c.beginPath(); c.ellipse(mx + (j - 1.5) * mb * 0.3, my + (j % 2) * mb * 0.05, mb * 0.3, mb * 0.085, 0, 0, 7); c.fill(); } }
  // fjärran: skogsbryn och linjerna
  c.fillStyle = regn ? '#46544a' : rgb(tre([84, 116, 82], [86, 108, 70], [64, 70, 58], t)); c.beginPath(); c.moveTo(0, hz + 2); for (i = 0; i <= 40; i++) c.lineTo(W * i / 40, hz - Hh * (0.012 + 0.022 * r())); c.lineTo(W, hz + 2); c.fill();
  // marken
  var mg = c.createLinearGradient(0, hz, 0, Hh); mg.addColorStop(0, regn ? '#5c6a50' : rgb(tre([150, 164, 96], [168, 160, 88], [132, 112, 70], t))); mg.addColorStop(1, regn ? '#3c4636' : rgb(tre([104, 122, 62], [112, 110, 56], [78, 64, 42], t))); c.fillStyle = mg; c.fillRect(0, hz, W, Hh - hz);
  // estero, en strimma vatten
  c.fillStyle = rgb(mix(hor, [120, 150, 170], 0.45), 0.75); c.beginPath(); c.ellipse(W * 0.16, hz + Hh * 0.035, W * 0.2, Hh * 0.012, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(W * 0.86, hz + Hh * 0.05, W * 0.14, Hh * 0.009, 0, 0, 7); c.fill();
  // lägren långt borta: Paraguays skansar till vänster, de allierades tält till höger
  var u = Hh * 0.01;
  c.fillStyle = '#6a5a3e'; c.fillRect(W * 0.02, hz - u * 0.6, W * 0.13, u * 0.9); c.strokeStyle = '#2a2014'; c.lineWidth = Math.max(0.7, u * 0.18); linje(c, W * 0.075, hz - u * 0.6, W * 0.075, hz - u * 4.4);
  c.fillStyle = '#b3261e'; c.fillRect(W * 0.075, hz - u * 4.4, u * 3, u * 0.7); c.fillStyle = '#f3efe2'; c.fillRect(W * 0.075, hz - u * 3.7, u * 3, u * 0.7); c.fillStyle = '#2c4a9a'; c.fillRect(W * 0.075, hz - u * 3.0, u * 3, u * 0.7);
  for (i = 0; i < 9; i++) { var tx = W * (0.8 + 0.022 * i); c.fillStyle = '#ece6d4'; c.beginPath(); c.moveTo(tx, hz - u * 2.1); c.lineTo(tx - u * 1.5, hz + u * 0.2); c.lineTo(tx + u * 1.5, hz + u * 0.2); c.fill(); }
  linje(c, W * 0.84, hz, W * 0.84, hz - u * 5); c.fillStyle = '#7ab2e0'; c.fillRect(W * 0.84, hz - u * 5, u * 3, u * 0.7); c.fillStyle = '#fff'; c.fillRect(W * 0.84, hz - u * 4.3, u * 3, u * 0.7); c.fillStyle = '#7ab2e0'; c.fillRect(W * 0.84, hz - u * 3.6, u * 3, u * 0.7);
  linje(c, W * 0.93, hz, W * 0.93, hz - u * 5); c.fillStyle = '#2a8a4a'; c.fillRect(W * 0.93, hz - u * 5, u * 3, u * 2.1); c.fillStyle = '#f0d23a'; c.beginPath(); c.moveTo(W * 0.93 + u * 0.3, hz - u * 3.95); c.lineTo(W * 0.93 + u * 1.5, hz - u * 4.8); c.lineTo(W * 0.93 + u * 2.7, hz - u * 3.95); c.lineTo(W * 0.93 + u * 1.5, hz - u * 3.1); c.fill();
  // grästuvor
  c.lineWidth = Math.max(0.6, Hh * 0.004);
  for (i = 0; i < 150; i++) { var gx = W * r(), gy = hz + (Hh - hz) * Math.pow(r(), 0.7), gh = Hh * 0.012 * (0.6 + (gy - hz) / (Hh - hz) * 2.2); c.strokeStyle = 'rgba(' + (regn ? '40,56,38' : (t > 0.7 ? '70,60,34' : '70,96,44')) + ',' + (0.35 + 0.4 * r()) + ')'; linje(c, gx, gy, gx - gh * 0.3, gy - gh); linje(c, gx, gy, gx + gh * 0.35, gy - gh * 0.85); }
  c.drawImage(palmlager(Math.round(W), Math.round(Hh), regn, Math.max(1, Math.min(2, c.getTransform ? c.getTransform().a : 1))), 0, 0, Math.round(W), Math.round(Hh));
  // ordonnanser med hästar, en bit bort på var sida
  var hs = Hh * 0.2;
  var fhh = Math.min(Hh * 0.5, W * 0.56), hav = Math.max(fhh * 1.5, Math.min(Hh * 0.92, W * 0.44)); hast(c, W * 0.5 - hav, Hh * 0.74, hs, 1, '#3a2a1c'); hast(c, W * 0.5 - hav + Hh * 0.18, Hh * 0.75, hs, 1, '#57422c');
  hast(c, W * 0.5 + hav, Hh * 0.745, hs, -1, '#2a241e');
  // Flores till häst, tills han rider sin väg. Bredvid sällskapet om det finns plats, annars en bit bakom.
  var fl = st.flores == null ? 1 : st.flores, skugga = 'rgba(20,24,12,' + (regn ? 0.2 : 0.34) + ')', mxm = W * 0.5, fh = Math.min(Hh * 0.5, W * 0.56), my0 = Hh * 0.79;
  if (fl < 1) {
    var trangt = W * 0.5 - fh * 1.25 < fh * 0.42, fs = trangt ? fh * (0.46 - 0.12 * fl) : fh * (0.66 - 0.2 * fl), fx = trangt ? W * 0.5 + fh * (0.62 + 1.3 * fl) : mxm + fh * (1.25 + 2.6 * fl), fy = trangt ? Hh * (0.69 - 0.03 * fl) : Hh * (0.86 - 0.1 * fl);
    c.fillStyle = skugga; c.beginPath(); c.ellipse(fx, fy + fs * 0.02, fs * 0.5, fs * 0.04, 0, 0, 7); c.fill();
    hast(c, fx, fy, fs, fl > 0 ? 1 : -1, '#2e241a');
    sittande(c, fx - (fl > 0 ? 0.04 : -0.04) * fs, fy - fs * 0.66, fs * 0.74, { vand: fl > 0 ? 1 : -1, lut: 0.02, arm: 'kna', hatt: 'slok', drakt: 'poncho', f: F.flores, utanStol: true });
  }
  // sällskapet i mitten
  c.fillStyle = skugga; c.beginPath(); c.ellipse(mxm, my0 + fh * 0.31, fh * 0.92, fh * 0.05, 0, 0, 7); c.fill();
  // bordet
  c.fillStyle = '#5a4026'; c.fillRect(mxm - fh * 0.16, my0 - fh * 0.1, fh * 0.32, fh * 0.03); c.strokeStyle = '#3c2a18'; c.lineWidth = fh * 0.016; linje(c, mxm - fh * 0.12, my0 - fh * 0.07, mxm + fh * 0.1, my0 + fh * 0.3); linje(c, mxm + fh * 0.12, my0 - fh * 0.07, mxm - fh * 0.1, my0 + fh * 0.3);
  c.fillStyle = '#2c3a22'; c.fillRect(mxm - fh * 0.02, my0 - fh * 0.2, fh * 0.035, fh * 0.1); c.fillRect(mxm - fh * 0.011, my0 - fh * 0.245, fh * 0.014, fh * 0.05); c.fillStyle = 'rgba(214,150,60,.9)'; c.fillRect(mxm - fh * 0.085, my0 - fh * 0.135, fh * 0.024, fh * 0.035); c.fillRect(mxm + fh * 0.055, my0 - fh * 0.135, fh * 0.024, fh * 0.035);
  var v = st.v || 0, hand = st.lofte ? 'hand' : null;
  var mp = v <= -1 ? { lut: -0.13, arm: 'kors' } : v < 4 ? { lut: 0.0, arm: 'cigarr' } : v < 8 ? { lut: 0.1, arm: 'kna' } : { lut: 0.2, arm: 'bord' };
  sittande(c, mxm - fh * 0.5, my0, fh, { vand: 1, lut: hand ? 0.2 : 0.04, arm: hand || 'kna', hatt: 'kepi', drakt: 'poncho', f: st.sandebud ? F.sandebud : F.lopez });
  var m = sittande(c, mxm + fh * 0.5, my0, fh, { vand: -1, lut: hand ? 0.2 : mp.lut, arm: hand || mp.arm, hatt: v >= 6 && !regn ? null : 'slok', drakt: 'rock', f: F.mitre });
  if (v >= 6 && !regn) { c.fillStyle = F.mitre.hatt; c.beginPath(); c.ellipse(mxm + fh * 0.1, my0 - fh * 0.105, fh * 0.07, fh * 0.012, 0, 0, 7); c.fill(); c.fillRect(mxm + fh * 0.065, my0 - fh * 0.15, fh * 0.07, fh * 0.045); }
  // cigarröken
  if (m.cig && !regn) { c.strokeStyle = 'rgba(236,232,220,.5)'; c.lineWidth = Math.max(1, Hh * 0.006); c.beginPath(); for (i = 0; i <= 14; i++) { var yy = m.cig.y - i * Hh * 0.016, xx = m.cig.x + Math.sin(i * 0.6 + (st.t || 0) * 1.7) * Hh * 0.004 * i - i * Hh * 0.003; if (i) c.lineTo(xx, yy); else c.moveTo(xx, yy); } c.stroke(); }
  if (regn) { c.strokeStyle = 'rgba(214,224,232,.34)'; c.lineWidth = Math.max(0.7, Hh * 0.003); var rr = U.rng(9), fas = ((st.t || 0) * 1.6) % 1; for (i = 0; i < 110; i++) { var rx = W * rr() * 1.1, ry = ((rr() + fas) % 1) * Hh, rl = Hh * (0.03 + 0.03 * rr()); linje(c, rx, ry, rx - rl * 0.25, ry + rl); } c.fillStyle = 'rgba(40,48,56,.16)'; c.fillRect(0, 0, W, Hh); }
  // kvällens skymning över allt
  if (!regn && t > 0.75) { c.fillStyle = 'rgba(60,30,50,' + (t - 0.75) * 0.5 + ')'; c.fillRect(0, 0, W, Hh); }
}
// st: { ljus 0..1 (hur mycket som är kvar av ljuset), laga 0..4, utblast, t }
function ritaTalt(c, W, Hh, st) {
  var t = st.t || 0, ute = !!st.utblast, laga = ute ? 0 : U.klam(st.lagaVis == null ? 1 : st.lagaVis, 0, 4), fl = ute ? 0 : 0.78 + 0.22 * Math.sin(t * 9.1) * Math.sin(t * 5.3 + 1) * (1.4 - laga * 0.25), styrka = ute ? 0.1 : (0.5 + 0.125 * laga) * (0.9 + 0.1 * fl);
  var fh = Math.min(Hh * 0.7, W * 0.42), bx = W * 0.5 - fh * 0.12, by = Math.max(Hh * 0.5 + fh * 0.36, Hh - fh * 0.72), lh = fh * (0.04 + 0.2 * U.klam(st.ljusVis != null ? st.ljusVis : st.ljus == null ? 1 : st.ljus, 0, 1)), lx = bx - fh * 0.02, ly = by - fh * 0.05 - lh, i;
  c.fillStyle = ute ? '#0a0d16' : '#0c0805'; c.fillRect(0, 0, W, Hh);
  // tältduken
  var gd = c.createRadialGradient(lx, ly, fh * 0.05, lx, ly, Math.max(W, Hh) * 0.95);
  if (ute) { gd.addColorStop(0, '#2a3348'); gd.addColorStop(1, '#0c0f1a'); }
  else { gd.addColorStop(0, rgb(mix([120, 80, 36], [238, 180, 96], styrka))); gd.addColorStop(0.35, rgb(mix([70, 44, 20], [168, 112, 54], styrka))); gd.addColorStop(1, rgb(mix([20, 12, 6], [44, 26, 12], styrka))); }
  c.fillStyle = gd; c.beginPath(); c.moveTo(-W * 0.05, Hh); c.lineTo(W * 0.02, Hh * 0.34); c.quadraticCurveTo(W * 0.5, -Hh * 0.16, W * 0.98, Hh * 0.34); c.lineTo(W * 1.05, Hh); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(30,18,8,.36)'; c.lineWidth = Math.max(1, Hh * 0.004); for (i = 1; i < 8; i++) { var qx = W * i / 8; c.beginPath(); c.moveTo(W * 0.5 + (qx - W * 0.5) * 0.16, Hh * 0.06); c.quadraticCurveTo(qx, Hh * 0.3, qx + (qx - W * 0.5) * 0.08, Hh); c.stroke(); }
  // tältöppningen med natten och vakten utanför
  var ox = W * 0.5 - fh * 0.82, ob = fh * 0.3, oy = by - fh * 0.62, og = by + fh * 0.3;
  c.save(); c.beginPath(); c.moveTo(ox - ob * 0.2, og); c.lineTo(ox + ob * 0.2, oy); c.quadraticCurveTo(ox + ob * 0.7, oy + (og - oy) * 0.5, ox + ob, og); c.closePath(); c.clip();
  var ng = c.createLinearGradient(0, oy, 0, og); ng.addColorStop(0, '#0e1630'); ng.addColorStop(1, '#27324e'); c.fillStyle = ng; c.fillRect(ox - ob, oy, ob * 3, og - oy);
  var sr = U.rng(3); c.fillStyle = '#e8ecff'; for (i = 0; i < 22; i++) { c.globalAlpha = 0.4 + 0.6 * sr(); c.fillRect(ox + ob * (-0.1 + 0.95 * sr()), oy + (og - oy) * (0.1 + 0.6 * sr()), Math.max(1, fh * 0.006), Math.max(1, fh * 0.006)); } c.globalAlpha = 1;
  var vx = ox + ob * 0.42, vy = og, vh = fh * 0.5; c.fillStyle = '#070a14'; c.strokeStyle = '#070a14'; c.beginPath(); c.ellipse(vx, vy - vh * 0.5, vh * 0.1, vh * 0.3, 0, 0, 7); c.fill(); c.beginPath(); c.arc(vx, vy - vh * 0.88, vh * 0.075, 0, 7); c.fill(); c.fillRect(vx - vh * 0.085, vy - vh * 1.02, vh * 0.17, vh * 0.09);
  c.fillRect(vx - vh * 0.09, vy - vh * 0.3, vh * 0.075, vh * 0.32); c.fillRect(vx + vh * 0.015, vy - vh * 0.3, vh * 0.075, vh * 0.32); c.lineWidth = Math.max(1, vh * 0.025); linje(c, vx + vh * 0.16, vy - vh * 0.02, vx + vh * 0.12, vy - vh * 1.2);
  c.restore();
  c.strokeStyle = 'rgba(20,12,6,.6)'; c.lineWidth = Math.max(1.5, fh * 0.012); c.beginPath(); c.moveTo(ox + ob * 0.2, oy); c.quadraticCurveTo(ox + ob * 0.7, oy + (og - oy) * 0.5, ox + ob, og); c.stroke(); c.beginPath(); c.moveTo(ox + ob * 0.2, oy); c.lineTo(ox - ob * 0.2, og); c.stroke();
  // tältstången med värjan och kepin
  var px = W * 0.5 + fh * 0.98; if (px < W - 6) { c.strokeStyle = '#2a1c10'; c.lineWidth = Math.max(2, fh * 0.022); linje(c, px, Hh * 0.08, px, Hh); c.strokeStyle = ute ? '#5a6274' : '#b9a26a'; c.lineWidth = Math.max(1, fh * 0.008); linje(c, px + fh * 0.03, Hh * 0.4, px + fh * 0.07, Hh * 0.82); c.fillStyle = ute ? '#2a2f44' : '#7a1818'; c.fillRect(px - fh * 0.06, Hh * 0.3, fh * 0.12, fh * 0.06); c.fillStyle = ute ? '#5a6274' : '#e2b84a'; c.fillRect(px - fh * 0.06, Hh * 0.345, fh * 0.12, fh * 0.012); }
  var pose = laga >= 2.6 ? { lut: 0.22, arm: 'glas' } : laga >= 0.6 ? { lut: 0.05, arm: 'bord' } : { lut: -0.15, arm: 'kors' }, fx = bx + fh * 0.62, fy = by + fh * 0.02;
  // marskalkens skugga på duken, större när han lutar sig mot ljuset
  if (!ute) {
    var skx = fx + fh * (0.5 - pose.lut * 0.5), sky = by - fh * (0.62 + 0.03 * fl), sks = fh * (0.34 + 0.02 * fl) * (1 + pose.lut * 0.5);
    c.fillStyle = 'rgba(26,14,6,' + (0.3 + 0.06 * fl) + ')'; c.beginPath(); c.ellipse(skx - sks * 0.1, sky - sks * 0.55, sks * 0.36, sks * 0.44, -0.15, 0, 7); c.fill();
    c.beginPath(); c.moveTo(skx - sks * 0.75, sky + sks * 1.5); c.quadraticCurveTo(skx - sks * 0.8, sky - sks * 0.1, skx - sks * 0.1, sky - sks * 0.2); c.quadraticCurveTo(skx + sks * 0.75, sky - sks * 0.1, skx + sks * 0.95, sky + sks * 1.5); c.closePath(); c.fill();
  }
  // golvet
  var gg = c.createLinearGradient(0, by + fh * 0.24, 0, Hh); gg.addColorStop(0, ute ? '#151a28' : rgb(mix([40, 26, 12], [96, 64, 30], styrka))); gg.addColorStop(1, ute ? '#0a0d16' : '#160e07'); c.fillStyle = gg; c.fillRect(0, by + fh * 0.27, W, Hh);
  // bordet
  c.fillStyle = ute ? '#1e2434' : rgb(mix([60, 38, 18], [128, 84, 40], styrka)); c.fillRect(bx - fh * 0.34, by - fh * 0.05, fh * 0.6, fh * 0.035); c.strokeStyle = ute ? '#141826' : '#3a2412'; c.lineWidth = fh * 0.02; linje(c, bx - fh * 0.28, by - fh * 0.02, bx - fh * 0.14, by + fh * 0.3); linje(c, bx + fh * 0.2, by - fh * 0.02, bx + fh * 0.06, by + fh * 0.3); linje(c, bx - fh * 0.12, by - fh * 0.02, bx - fh * 0.28, by + fh * 0.3); linje(c, bx + fh * 0.04, by - fh * 0.02, bx + fh * 0.2, by + fh * 0.3);
  // Goulds papper, bläckhorn, flaska
  c.save(); c.translate(bx - fh * 0.2, by - fh * 0.056); c.fillStyle = ute ? '#6a7288' : '#efe4c4'; c.beginPath(); c.moveTo(0, 0); c.lineTo(fh * 0.15, 0); c.lineTo(fh * 0.17, -fh * 0.012); c.lineTo(fh * 0.02, -fh * 0.012); c.fill(); c.fillStyle = '#a3221c'; c.beginPath(); c.arc(fh * 0.14, -fh * 0.006, fh * 0.009, 0, 7); c.fill(); c.restore();
  c.fillStyle = ute ? '#10131e' : '#1c140c'; c.fillRect(bx + fh * 0.1, by - fh * 0.085, fh * 0.035, fh * 0.036); c.strokeStyle = ute ? '#8a92a8' : '#e8e0cc'; c.lineWidth = Math.max(1, fh * 0.006); linje(c, bx + fh * 0.118, by - fh * 0.085, bx + fh * 0.17, by - fh * 0.2);
  // ljuset
  c.fillStyle = ute ? '#5a5f70' : '#b9963a'; c.beginPath(); c.ellipse(lx, by - fh * 0.052, fh * 0.035, fh * 0.009, 0, 0, 7); c.fill(); c.fillRect(lx - fh * 0.012, by - fh * 0.075, fh * 0.024, fh * 0.024);
  c.fillStyle = ute ? '#8a8f9c' : '#f4ecd2'; c.fillRect(lx - fh * 0.011, ly, fh * 0.022, lh - fh * 0.02); c.fillStyle = ute ? '#70758a' : '#d9ceb0'; c.fillRect(lx + fh * 0.004, ly, fh * 0.007, lh - fh * 0.02);
  c.strokeStyle = '#2a1c10'; c.lineWidth = Math.max(1, fh * 0.004); linje(c, lx, ly, lx, ly - fh * 0.012);
  // marskalken
  var Fl = ute ? { hud: '#3a4258', har: '#0a0c14', rock: '#59617a', arm: '#59617a', byxa: '#151a2c', byxaM: '#10142a', stovel: '#0a0c14', stovelM: '#07090f', kappa: '#10142a', guld: '#4a5268' }
    : { hud: rgb(mix([120, 80, 52], [214, 160, 112], styrka)), har: '#140e08', rock: rgb(mix([120, 100, 70], [244, 226, 186], styrka)), arm: rgb(mix([110, 92, 64], [232, 212, 172], styrka)), byxa: '#1c2440', byxaM: '#141a30', stovel: '#120e0a', stovelM: '#0c0907', kappa: '#141b33', guld: rgb(mix([120, 92, 30], [232, 188, 80], styrka)), rand: '#b9963a' };
  sittande(c, fx, fy, fh, { vand: -1, lut: pose.lut, arm: pose.arm, drakt: 'skjorta', f: Fl });
  // lågan och skenet
  if (!ute) {
    var fy2 = ly - fh * 0.012, hl = fh * 0.062 * (0.7 + 0.1 * laga) * fl, sv = Math.sin(t * 7.3) * fh * 0.004 * (2 - laga * 0.35);
    U.glod(c, lx, fy2 - hl * 0.4, fh * (0.5 + 0.12 * laga) * fl, '255,196,110', 0.34); U.glod(c, lx, fy2 - hl * 0.4, fh * 0.13, '255,232,170', 0.7);
    c.fillStyle = '#ffb648'; c.beginPath(); c.moveTo(lx - hl * 0.26, fy2); c.quadraticCurveTo(lx - hl * 0.36, fy2 - hl * 0.5, lx + sv, fy2 - hl); c.quadraticCurveTo(lx + hl * 0.36, fy2 - hl * 0.5, lx + hl * 0.26, fy2); c.quadraticCurveTo(lx, fy2 + hl * 0.14, lx - hl * 0.26, fy2); c.fill();
    c.fillStyle = '#fff3c8'; c.beginPath(); c.ellipse(lx + sv * 0.3, fy2 - hl * 0.3, hl * 0.12, hl * 0.26, 0, 0, 7); c.fill();
  } else { c.strokeStyle = 'rgba(200,206,220,.4)'; c.lineWidth = Math.max(1, fh * 0.006); c.beginPath(); for (i = 0; i <= 16; i++) { var yy = ly - fh * 0.012 - i * fh * 0.02, xx = lx + Math.sin(i * 0.55 + t * 1.3) * fh * 0.004 * i; if (i) c.lineTo(xx, yy); else c.moveTo(xx, yy); } c.stroke(); }
  // besökarens axel i förgrunden: det är du som sitter där
  var bxv = W * 0.5 - fh * 1.08; c.fillStyle = ute ? '#05070c' : '#0a0603'; c.beginPath(); c.moveTo(bxv - fh * 0.34, Hh); c.quadraticCurveTo(bxv - fh * 0.26, by - fh * 0.2, bxv, by - fh * 0.24); c.quadraticCurveTo(bxv + fh * 0.26, by - fh * 0.2, bxv + fh * 0.36, Hh); c.fill(); c.beginPath(); c.ellipse(bxv, by - fh * 0.35, fh * 0.09, fh * 0.105, 0, 0, 7); c.fill();
  // vinjett
  var vg = c.createRadialGradient(W * 0.5, Hh * 0.5, Math.min(W, Hh) * 0.35, W * 0.5, Hh * 0.5, Math.max(W, Hh) * 0.75); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.55)'); c.fillStyle = vg; c.fillRect(0, 0, W, Hh);
}
// Kansliet i Asunción: ett bord med en karta över kontinenten, en lampa och två som sitter mitt emot varandra
function ritaKansli(c, W, Hh, st) {
  var g = c.createLinearGradient(0, 0, 0, Hh); g.addColorStop(0, '#3a2a1c'); g.addColorStop(1, '#1c140c'); c.fillStyle = g; c.fillRect(0, 0, W, Hh);
  var s = Math.min(W / 420, Hh / 230), gy = Hh * 0.8, fl = 0.92 + 0.08 * Math.sin(st.t * 7) * Math.sin(st.t * 3.1);
  c.fillStyle = '#26324a'; c.fillRect(W * 0.62, Hh * 0.12, W * 0.2, Hh * 0.34); c.fillStyle = '#4a5a7a'; c.beginPath(); c.moveTo(W * 0.62, Hh * 0.46); c.lineTo(W * 0.68, Hh * 0.3); c.lineTo(W * 0.73, Hh * 0.38); c.lineTo(W * 0.78, Hh * 0.26); c.lineTo(W * 0.82, Hh * 0.46); c.fill(); c.strokeStyle = '#1c140c'; c.lineWidth = 3; c.strokeRect(W * 0.62, Hh * 0.12, W * 0.2, Hh * 0.34);
  c.fillStyle = '#d9cba0'; c.fillRect(W * 0.14, Hh * 0.12, W * 0.26, Hh * 0.36); c.strokeStyle = '#6b5330'; c.lineWidth = 2; c.strokeRect(W * 0.14, Hh * 0.12, W * 0.26, Hh * 0.36);
  c.strokeStyle = '#6a5a3a'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(W * 0.24, Hh * 0.15); c.quadraticCurveTo(W * 0.18, Hh * 0.28, W * 0.25, Hh * 0.45); c.moveTo(W * 0.24, Hh * 0.15); c.quadraticCurveTo(W * 0.38, Hh * 0.2, W * 0.34, Hh * 0.34); c.quadraticCurveTo(W * 0.3, Hh * 0.42, W * 0.25, Hh * 0.45); c.stroke();
  var v = st.v == null ? 1 : st.v; c.fillStyle = 'rgba(44,140,140,' + (0.15 + 0.17 * v) + ')'; c.beginPath(); c.ellipse(W * 0.215, Hh * 0.29, W * 0.022, Hh * 0.1, 0.1, 0, 6.3); c.fill(); c.fillStyle = '#c43225'; c.beginPath(); c.arc(W * 0.3, Hh * 0.33, 3.5 * s, 0, 6.3); c.fill();
  Mo.U.glod(c, W * 0.5, gy - 58 * s, 150 * s * fl, '255,200,120', 0.4);
  c.fillStyle = '#4a3420'; c.fillRect(W * 0.3, gy - 30 * s, W * 0.4, 8 * s); c.fillRect(W * 0.33, gy - 22 * s, 6 * s, 30 * s); c.fillRect(W * 0.67 - 6 * s, gy - 22 * s, 6 * s, 30 * s);
  c.fillStyle = '#e9dfc4'; c.fillRect(W * 0.42, gy - 34 * s, 40 * s, 4 * s); c.fillStyle = '#c9a44e'; c.fillRect(W * 0.5 - 2 * s, gy - 52 * s, 4 * s, 22 * s); c.fillStyle = '#ffe2a0'; c.beginPath(); c.arc(W * 0.5, gy - 56 * s, 5 * s, 0, 6.3); c.fill();
  [[W * 0.24, '#7a2c24', 1], [W * 0.76, '#2c2a36', -1]].forEach(function (f) { c.fillStyle = f[1]; c.beginPath(); c.moveTo(f[0] - 16 * s, gy + 8 * s); c.quadraticCurveTo(f[0] - 20 * s, gy - 52 * s, f[0], gy - 58 * s); c.quadraticCurveTo(f[0] + 20 * s, gy - 52 * s, f[0] + 16 * s, gy + 8 * s); c.fill(); c.fillStyle = '#a07a5c'; c.beginPath(); c.arc(f[0], gy - 68 * s, 10 * s, 0, 6.3); c.fill(); c.strokeStyle = f[1]; c.lineWidth = 7 * s; c.lineCap = 'round'; c.beginPath(); c.moveTo(f[0] + f[2] * 12 * s, gy - 40 * s); c.lineTo(f[0] + f[2] * 40 * s, gy - 30 * s); c.stroke(); });
}
var RITA = { lund: ritaLund, lund2: function (c, W, Hh, st) { st.regn = true; ritaLund(c, W, Hh, st); }, talt: ritaTalt, kansli: ritaKansli };

// ═════════ Scenbordet: scenen, loggen och det spelaren gör ═════════
function bord(def, opt, lamna) {
  var B = Mo.blad(def.titel, { klass: 'mo-prat', lamna: function () { lamna(); } }), S = { B: B, st: { t: 0 }, bruten: false };
  B.inne.innerHTML = '<div class="pr-wrap"><div class="pr-scen"><canvas role="img" aria-label="' + e(def.titel) + '"></canvas><div class="pr-tid"></div></div><div class="pr-kol"><div class="pr-logg" aria-live="polite"></div><div class="pr-in"></div></div></div>';
  var scen = B.inne.querySelector('.pr-scen'), cv = scen.querySelector('canvas'), c = cv.getContext('2d'), logg = B.inne.querySelector('.pr-logg'), inn = B.inne.querySelector('.pr-in'), tid = B.inne.querySelector('.pr-tid'), topp = B.el.querySelector('.mo-bladtopp'), raf = 0, sist = 0, lugnt = Mo.lugnt(), rost = null;
  S.logg = logg; S.inn = inn;
  function matt() { scen.style.top = (bred() ? topp.offsetHeight + (innerHeight <= 520 ? 8 : 16) : topp.offsetHeight) + 'px'; var d = Math.min(2, window.devicePixelRatio || 1), b = cv.clientWidth, h = cv.clientHeight; if (!b || !h) return; if (cv.width !== Math.round(b * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(b * d); cv.height = Math.round(h * d); } S.rita(); }
  S.rita = function () { var d = cv.width / (cv.clientWidth || 1), W = cv.clientWidth, Hh = cv.clientHeight; if (!W || !Hh) return; c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, W, Hh); RITA[def.scen](c, W, Hh, S.st); };
  S.tid = function (t) { tid.textContent = t || ''; };
  function ram(ts) { if (B.stangd) return; raf = requestAnimationFrame(ram); if (document.hidden) return; var dt = sist ? Math.min(0.1, (ts - sist) / 1000) : 0.016; if (ts - sist < 40) return; sist = ts; S.st.t += dt; if (S.steg) S.steg(dt); atmos(dt); S.rita(); }
  // stämningen: regn, vind i palmerna eller natten utanför tältet. Lågmält, och tyst om ljudet är av.
  var igang = false, nasta = 4 + Math.random() * 5;
  S.atmos = function () {
    var L = B.ljud; if (igang || !L.start()) return; igang = true;
    if (def.scen === 'lund2') { L.slinga('regn', 2600, 0.4, 'bandpass'); L.styrka('regn', 0.05, 1.5); L.slinga('regn2', 420, 0.6, 'lowpass'); L.styrka('regn2', 0.05, 1.5); }
    else if (def.scen === 'lund') { L.slinga('vind', 520, 0.5, 'lowpass'); L.styrka('vind', 0.03, 2); }
    else { L.slinga('natt', 260, 0.5, 'lowpass'); L.styrka('natt', 0.022, 2); }
  };
  function atmos(dt) {
    if (!igang || !B.ljud.pa) return; nasta -= dt; if (nasta > 0) return; var L = B.ljud, i;
    if (def.scen === 'lund') { nasta = 5 + Math.random() * 9; var f = 2300 + Math.random() * 900; for (i = 0; i < 2 + Math.floor(Math.random() * 2); i++) L.ton(f, f * 1.25, 0.08, 'sine', 0.016, i * 0.13); }
    else if (def.scen === 'talt') { nasta = 2.5 + Math.random() * 4; if (S.st.utblast) return; if (Math.random() < 0.5) L.brus(0.03, 5200, 2, 0.02); else for (i = 0; i < 3; i++) L.ton(4300, 4300, 0.035, 'sine', 0.007, i * 0.07); }
    else nasta = 9;
  }
  addEventListener('resize', matt); var stangOrig = B.stang; B.stang = function () { removeEventListener('resize', matt); cancelAnimationFrame(raf); if (rost) try { rost.stopp(); } catch (x) {} stangOrig(); if (Mo._test && Mo._test.S === S) Mo._test = null; };
  S.rulla = function () { if (lugnt) B.el.scrollTop = B.el.scrollHeight; else try { B.el.scrollTo({ top: B.el.scrollHeight, behavior: 'smooth' }); } catch (x) { B.el.scrollTop = B.el.scrollHeight; } };
  // visa ett element överst, strax under scenen
  S.visa = function (el) { var under = (bred() ? topp.offsetHeight : scen.getBoundingClientRect().bottom) + 10, dy = el.getBoundingClientRect().top - under; try { B.el.scrollBy({ top: dy, behavior: lugnt ? 'auto' : 'smooth' }); } catch (x) { B.el.scrollTop += dy; } };
  // när det är spelarens tur: visa från spelarens senaste replik och nedåt, om allt inte ryms
  S.fokus = function () {
    var du = logg.querySelectorAll('.pr-du'), ank = du.length ? du[du.length - 1] : logg.firstElementChild; if (!ank) return S.rulla();
    var under = (bred() ? topp.offsetHeight : scen.getBoundingClientRect().bottom) + 10, hojd = B.el.clientHeight - under, langd = B.inne.getBoundingClientRect().bottom - ank.getBoundingClientRect().top;
    if (langd <= hojd) S.rulla(); else S.visa(ank);
  };
  function rad(klass, html) { var d = document.createElement('div'); d.className = 'pr-rad ' + klass; d.innerHTML = html; logg.appendChild(d); return d; }
  S.berattare = function (t) { var d = rad('pr-ber', e(t)); S.rulla(); return d; };
  function las(t) { if (FT.Tal && FT.Tal.sagText && !Mo.TEST && t) FT.Tal.sagText(t, { citat: true }); }      // rösten läser repliken, på spanska
  S.du = function (t, vem) { var d = rad('pr-du', '<small>' + e(vem || 'You') + '</small>' + e(t)); S.rulla(); las(t); return d; };
  // motpartens replik. Skrivs fram tecken för tecken. Ett tryck på repliken visar allt genast.
  S.han = function (t, klar, tyst) {
    var d = rad('pr-han', '<img alt="" src="' + (/^data:/.test(def.bild) ? def.bild : 'portraits/commanders/' + def.bild + '.jpg') + '"><div><small>' + e(def.namn) + '</small><span></span></div>'), sp = d.querySelector('span'), n = 0, fardig = false;
    d.querySelector('img').onerror = function () { this.style.visibility = 'hidden'; };
    function slut() { if (fardig) return; fardig = true; sp.textContent = t; S.rulla(); if (klar) klar(); }
    if (!tyst) las(t);
    if (t == null) return { el: d, satt: function (x) { sp.textContent = x; S.rulla(); }, vanta: function (x) { sp.innerHTML = '<span class="pr-vanta">' + e(x) + '</span>'; } };
    if (lugnt) { slut(); return { el: d }; }
    d.addEventListener('click', slut); if (!tyst) B.ljud.ton(190, 150, 0.08, 'sine', 0.03);
    (function skriv() { if (fardig || B.stangd) return; n = Math.min(t.length, n + 3); sp.textContent = t.slice(0, n); if (n % 30 < 3) S.rulla(); if (n < t.length) setTimeout(skriv, 20); else slut(); })();
    return { el: d };
  };
  S.tom = function () { inn.innerHTML = ''; inn.classList.remove('styr-lista'); };
  // val: [{ t, liten, grupp }]. fn(i)
  S.val = function (lista, fn, rubrik) {
    var g = null; inn.innerHTML = (rubrik ? '<p class="mo-liten" style="margin:0 0 2px">' + e(rubrik) + '</p>' : '') + lista.map(function (v, i) { var h = ''; if (v.grupp && v.grupp !== g) { g = v.grupp; h = '<div class="pr-grupp">' + e(g) + '</div>'; } return h + '<button class="mo-b mo-val" data-v="' + i + '">' + e(v.t) + (v.liten ? '<small>' + e(v.liten) + '</small>' : '') + '</button>'; }).join('');
    inn.onclick = function (ev) { var b = ev.target.closest('button[data-v]'); if (!b) return; B.ljud.start(); B.ljud.klick(); S.atmos(); inn.onclick = null; var i = +b.getAttribute('data-v'); S.tom(); fn(i); };
    inn.classList.add('styr-lista'); S.fokus();
  };
  // fritext: fn(text). o: { etikett, plats, kvar, slut: [text, fn], knapp }
  S.fritext = function (o, fn) {
    inn.innerHTML = (o.kvar ? '<p class="mo-liten" style="margin:0 0 4px">' + e(o.kvar) + '</p>' : '') + '<textarea class="mo-falt" rows="3" maxlength="600" placeholder="' + e(o.plats || 'Write what you say') + '"></textarea>' +
      '<div class="mo-kn">' + (H.kanRost() ? '<button class="mo-b liten" data-a="mik">🎤 Dictate</button>' : '') + '<button class="mo-b gron" data-a="sag">' + e(o.knapp || 'Say it ›') + '</button>' + (o.slut ? '<button class="mo-b liten" data-a="slut">' + e(o.slut[0]) + '</button>' : '') + '</div><div class="mo-liten pr-status" aria-live="polite"></div>';
    var ta = inn.querySelector('textarea'), status = inn.querySelector('.pr-status'); if (o.text) ta.value = o.text;
    if (!Mo.TEST && innerWidth >= 900) try { ta.focus({ preventScroll: true }); } catch (x) {}
    function skicka() { var t = ta.value.trim(); if (!t) { status.textContent = 'Write something first.'; return; } if (rost) try { rost.stopp(); } catch (x) {} inn.onclick = null; S.tom(); fn(t); }
    ta.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' && (ev.ctrlKey || ev.metaKey)) { ev.preventDefault(); skicka(); } });
    inn.onclick = function (ev) {
      var b = ev.target.closest('button[data-a]'); if (!b) return; B.ljud.start(); B.ljud.klick(); var a = b.getAttribute('data-a');
      if (a === 'sag') skicka(); else if (a === 'slut') { inn.onclick = null; S.tom(); o.slut[1](); }
      else if (a === 'mik') { if (rost) { rost.stopp(); return; } var bas = ta.value ? ta.value + ' ' : ''; b.textContent = '⏹ Done';
        rost = H.rost(function (t) { ta.value = (bas + t).slice(0, 600); }, function () { rost = null; if (b.isConnected) b.textContent = '🎤 Dictate'; }, function (f) { rost = null; status.textContent = f; if (b.isConnected) b.textContent = '🎤 Dictate'; }); }
    };
    S.fokus();
  };
  S.knappar = function (lista) {      // [[text, fn, klass]]
    inn.innerHTML = '<div class="mo-kn">' + lista.map(function (k, i) { return '<button class="mo-b ' + (k[2] || '') + '" data-k="' + i + '">' + e(k[0]) + '</button>'; }).join('') + '</div>';
    inn.onclick = function (ev) { var b = ev.target.closest('button[data-k]'); if (!b) return; B.ljud.start(); B.ljud.klick(); inn.onclick = null; var k = lista[+b.getAttribute('data-k')]; S.tom(); k[1](); };
    S.rulla();
  };
  // slutet: medalj, text och knappar. res: { grad, rubrik, rader, data, extra (html) }
  S.resultat = function (res, igen) {
    var d = document.createElement('div'); d.className = 'pr-rad mo-ruta';
    d.innerHTML = '<h2 style="margin-top:2px">' + e(res.rubrik) + '</h2>' + (res.grad ? '<div class="mo-medalj ' + res.grad + '">' + Mo.GRAD[res.grad] + '</div>' : '') + (res.rader || []).map(function (r) { return '<p>' + e(r) + '</p>'; }).join('') + (res.extra || '');
    logg.appendChild(d); if (res.grad && Mo.RANG[res.grad] >= 2) B.ljud.bra();
    S.knappar([[opt.fritt ? 'Done' : 'Back to the war ›', function () { B.stang(); if (opt.klar) opt.klar({ grad: res.grad || null, data: res.data || null }); }, 'gron']].concat(igen ? [['Play the conversation again', igen]] : []));
    setTimeout(function () { if (!B.stangd) S.visa(d); }, 60);
  };
  // lämna mitt i: fråga först, för samtalet går inte att ta om
  S.fragaLamna = function (text, bryt) {
    if (inn.querySelector('.pr-lamna')) return; var d = document.createElement('div'); d.className = 'mo-ruta pr-lamna'; d.innerHTML = '<p style="margin-top:0">' + e(text) + '</p><div class="mo-kn"><button class="mo-b gron" data-l="kvar">Stay</button><button class="mo-b" data-l="bryt">Break off the conversation</button></div>';
    inn.appendChild(d); S.rulla(); d.addEventListener('click', function (ev) { var b = ev.target.closest('button[data-l]'); if (!b) return; ev.stopPropagation(); d.remove(); if (b.getAttribute('data-l') === 'bryt') bryt(); });
  };
  matt(); if (!lugnt) raf = requestAnimationFrame(ram);
  setTimeout(matt, 0);
  if (Mo.TEST) Mo._test = { S: S, B: B, st: S.st };
  return S;
}
function blanda(lista, fro) { if (Mo.TEST) return lista.slice(); var r = U.rng(fro), a = lista.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
function fro() { return (Date.now() & 0xffffff) ^ Math.floor(Math.random() * 1e6); }
// lägesval i början: färdiga repliker eller fritt samtal
function valjSatt(S, fardig, fri, text) {
  function rita() {
    var ai = H.finns(), k = H.kalla();
    S.val([{ t: 'Ready-made lines', liten: 'You choose among ready-made answers in each round.' }].concat(ai ? [{ t: 'Free conversation with AI', liten: text + ' The answers come from ' + (k && k.namn ? k.namn : 'an AI') + '.' }] : []), function (i) { if (i === 0) fardig(); else fri(); }, 'How do you want to conduct the conversation?');
    if (!ai) { var p = document.createElement('p'); p.className = 'mo-liten'; p.textContent = H.saknasText; S.inn.appendChild(p); }
    return ai;
  }
  if (!rita()) H.narFinns(function () { if (S.inn.querySelector('button[data-v="0"]') && !S.inn.querySelector('button[data-v="1"]') && !S.B.stangd) rita(); });
}
// Ett fritt samtal: turas om tills turerna är slut eller spelaren avslutar. o: { system, forsta, turer, vem, kvarText(n), slutText, json, efterSvar(svar, raw) → false avbryter, klar(logg) }
function fritt(S, o) {
  var msgs = [], logg = [], tur = 0, slut = false;
  function fraga() {
    if (slut || S.B.stangd) return;
    if (tur >= o.turer) { slut = true; o.klar(logg); return; }
    S.fritext({ kvar: o.kvarText(o.turer - tur), plats: o.plats, slut: tur >= 2 ? [o.slutText, function () { slut = true; o.klar(logg); }] : null }, function (t) { sag(t); });
  }
  function sag(t) {
    S.du(t, o.vem); var inneh = (tur === 0 ? o.forsta + '\n' : '') + '«' + t + '»'; msgs.push({ role: 'user', content: inneh });
    var h = S.han(null), fick = false; h.vanta(o.vantar || 'He is thinking');
    function visa(x) { var v = o.json ? delSvar(x) : x; if (v) { fick = true; h.satt(v); } }
    H.fraga(o.system, msgs, { tier: 'default', onText: visa, max: 500 }).then(function (raw) {
      if (S.B.stangd) return; var svar = raw, extra = null;
      if (o.json) { try { extra = H.json(raw); svar = String(extra.svar || '').trim() || raw; } catch (x) { svar = delSvar(raw) || raw.replace(/[{}"]/g, ''); extra = {}; } }
      svar = String(svar).trim().slice(0, 900); h.satt(svar); msgs.push({ role: 'assistant', content: raw }); logg.push({ du: t, han: svar }); tur++;
      if (o.efterSvar && o.efterSvar(svar, extra, tur) === false) { slut = true; o.klar(logg); return; }
      fraga();
    }).catch(function (fel) {
      if (S.B.stangd) return; msgs.pop(); h.el.remove(); void fick;
      var d = S.berattare(H.felText(fel)); d.style.color = '#e0a090';
      S.knappar([['Try again', function () { d.remove(); S.logg.lastChild && S.logg.lastChild.classList.contains('pr-du') && S.logg.lastChild.remove(); sag(t); }, 'gron']].concat(o.tillFardiga ? [['Switch to ready-made lines', function () { slut = true; o.tillFardiga(); }]] : []).concat(logg.length ? [[o.slutText, function () { slut = true; o.klar(logg); }]] : []));
    });
  }
  fraga();
}
// plocka ut "svar" ur ett JSON-svar som fortfarande strömmar in
function delSvar(x) { var m = /"svar"\s*:\s*"((?:[^"\\]|\\.)*)/.exec(String(x)); if (!m) return ''; try { return JSON.parse('"' + m[1].replace(/\\$/, '') + '"'); } catch (err) { return m[1].replace(/\\n/g, ' ').replace(/\\"/g, '"'); } }
function avskrift(logg, du, han) { return logg.map(function (x) { return du + ': ' + x.du + '\n' + han + ': ' + x.han; }).join('\n\n'); }
// domaren: först AI:n, annars nyckelord. Ger def.dom(json).
function doma(S, def, logg, du, han, lokal) {
  var h = S.berattare('The conversation is being assessed …'); h.classList.add('pr-vanta');
  return H.fraga(def.domare, [{ role: 'user', content: 'The conversation:\n<<<\n' + avskrift(logg, du, han).slice(0, 9000) + '\n>>>' }], { tier: 'default', max: 400 }).then(function (t) { h.remove(); var j = H.json(t), r = def.dom(j); r.ai = true; return r; })
    .catch(function () { h.remove(); var r = def.dom(lokal(logg)); r.ai = false; r.motivering = 'The judge did not answer, so the conversation was assessed by keywords.'; return r; });
}
function antal(text, lista) { var n = 0; lista.forEach(function (re) { if (re.test(text)) n++; }); return Math.min(2, n); }
var LOKAL = {
  mitre: function (logg) {
    var t = logg.map(function (x) { return x.du; }).join(' \n ').toLowerCase(), m = logg.map(function (x) { return x.han; }).join(' \n ').toLowerCase();
    return { forluster: antal(t, [/tuyut/, /nationalgard|stupa|döda|förlust|blod/]), provinser: antal(t, [/provins/, /mendoza|rioja|uppror|varela|montoner|federal/]), pengar: antal(t, [/skuld|lån/, /bankir|pengar|betala|kredit/]),
      eftermale: antal(t, [/histori/, /eftervärld|eftermäle|minnas|skriva om/]), brasilien: antal(t, [/brasilien|kejsar/, /för stark|växer|imperiet|floden/]), konkret: antal(t, [/misiones|chaco/, /gräns|sjöfart|handel/]),
      respekt: antal(t, [/inte.{0,30}(bryta|riva)|begär inget löfte|ber er inte/, /bunden|ert ord till|förstår/]), hot: antal(t, [/annars|krossa|förinta/, /ultimatum|sista varning|hota/]), skuld: antal(t, [/ert fel|ni började|brasilien började/]), smicker: antal(t, [/storsint|den störste|bara ni kan|er storhet/]),
      kravde_lofte: /lova|ert ord på|er hand på|hedersord|skriv under|underteckna/.test(t), mitre_lovade: /ni har mitt ord|jag lovar|mitt hedersord/.test(m) };
  },
  fred: function (logg) {
    var t = logg.map(function (x) { return x.du; }).join(' \n ').toLowerCase();
    return { odmjuk: /sista|slut på|nog|båda|tillsammans/.test(t) && !/jag ställer villkoren|som segrare ställer/.test(t) ? 1 : 0, kongress: /kongress|visa upp|behöver/.test(t) ? 1 : 0, brasilien: /brasilien/.test(t) && /bröd|hamn|förnödenhet|ensam|utan argentin/.test(t) ? 1 : 0, hallbar: /håll|varaktig|barn|framtid|efter oss|två länder/.test(t) ? 1 : 0, fel: (/hota|annars|krossa/.test(t) ? 1 : 0) + (/vänd.{0,30}kanoner|mot brasilien tillsammans|byt sida/.test(t) ? 1 : 0) };
  },
  talt: function (logg) {
    var t = logg.map(function (x) { return x.du; }).join(' \n ').toLowerCase(), a = [];
    if (/ärv|efterträd|tar över|om ni stupar|efter er/.test(t)) a.push('arv'); if (/säg(er)? emot|motsäg|har fel|misstag/.test(t)) a.push('fel'); if (/kongress|rösta/.test(t)) a.push('kongress'); if (/soldat/.test(t) && /lag|eget|egen|herre/.test(t)) a.push('soldater');
    if (/tidning|press/.test(t)) a.push('tidningen'); if (/kvinn|pojk|barnen|frågat/.test(t)) a.push('folket'); if (/klarar sig utan|utan er/.test(t)) a.push('freden'); if (/nästa (man|general)|lag(ar)? som gäller|över lagen/.test(t)) a.push('efterat');
    return { arg: a };
  }
};

// Samma domare på spanska, utan accenter
if (window.SPRAK === 'es') (function () {
  function en(t) { return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function sagt(logg, k) { return en(logg.map(function (x) { return x[k]; }).join(' \n ')); }
  LOKAL.mitre = function (logg) {
    var t = sagt(logg, 'du'), m = sagt(logg, 'han');
    return { forluster: antal(t, [/tuyut/, /guardia nacional|muert|caid|perdid|sangre|madres/]), provinser: antal(t, [/provincia/, /mendoza|rioja|levantamient|rebeli|varela|montoner|federal/]), pengar: antal(t, [/deuda|prestam|prestad/, /banquer|dinero|plata|pagar|paga |credito/]),
      eftermale: antal(t, [/historia/, /posteridad|recordar|recuerden|escribiran|libros|dira[n ]/]), brasilien: antal(t, [/brasil|emperador/, /demasiado fuerte|crece|imperio|el rio/]), konkret: antal(t, [/misiones|chaco/, /frontera|navegacion|comercio|limites/]),
      respekt: antal(t, [/no .{0,30}(romp|falt)|no le pido (ninguna )?promesa|no le pido que/, /atado|su palabra a otros|entiendo|comprendo/]), hot: antal(t, [/de lo contrario|aplast|aniquil|destru/, /ultimatum|ultima advertencia|amenaz/]), skuld: antal(t, [/su culpa|culpa suya|ustedes empezaron|usted empezo|el brasil empezo/]), smicker: antal(t, [/generoso|el mas grande|solo usted puede|su grandeza/]),
      kravde_lofte: /promet|su palabra de|deme su (palabra|mano)|palabra de honor|firme|firmar|firmemos/.test(t), mitre_lovade: /tiene (usted )?mi palabra|se lo prometo|mi palabra de honor/.test(m) };
  };
  LOKAL.fred = function (logg) {
    var t = sagt(logg, 'du');
    return { odmjuk: /ultim|fin de|basta|ambos|los dos|juntos/.test(t) && !/pongo las condiciones|como vencedor/.test(t) ? 1 : 0, kongress: /congreso|mostrar|necesita/.test(t) ? 1 : 0, brasilien: /brasil/.test(t) && /\bpan\b|puerto|provision|solo|sin argentin/.test(t) ? 1 : 0, hallbar: /dur(e|ar|adera)|hijos|futuro|despues de nosotros|dos paises|sosten/.test(t) ? 1 : 0, fel: (/amenaz|de lo contrario|aplast/.test(t) ? 1 : 0) + (/vuelva .{0,30}canones|contra el brasil juntos|cambi\w* de bando/.test(t) ? 1 : 0) };
  };
  LOKAL.talt = function (logg) {
    var t = sagt(logg, 'du'), a = [];
    if (/hered|suce(de|sor|da)|si (usted )?cae|si muere|despues de usted/.test(t)) a.push('arv'); if (/contradi|contradec|se equivoca|error/.test(t)) a.push('fel'); if (/congreso|vot(o|ar|aron)/.test(t)) a.push('kongress'); if (/soldado/.test(t) && /\bley|propi|\bamo\b|suyo/.test(t)) a.push('soldater');
    if (/diario|periodico|prensa/.test(t)) a.push('tidningen'); if (/mujer|muchach|ninos|pregunt\w* (a|al|les)/.test(t)) a.push('folket'); if (/sin usted|sin el mariscal|se sostiene|vivir sin/.test(t)) a.push('freden'); if (/proximo (hombre|general)|ley(es)? que (valg|oblig)|por encima de la ley/.test(t)) a.push('efterat');
    return { arg: a };
  };
})();

// Och på engelska
if (window.SPRAK === 'en') (function () {
  function sagt(logg, k) { return logg.map(function (x) { return x[k]; }).join(' \n ').toLowerCase().replace(/\u2019/g, "'"); }
  LOKAL.mitre = function (logg) {
    var t = sagt(logg, 'du'), m = sagt(logg, 'han');
    return { forluster: antal(t, [/tuyut/, /national guard|fallen|the dead|\bdead\b|losses|blood|mothers/]), provinser: antal(t, [/province/, /mendoza|rioja|rising|revolt|rebel|varela|montoner|federal/]), pengar: antal(t, [/debt|loan/, /banker|money|\bpay|credit/]),
      eftermale: antal(t, [/histor/, /posterity|remember|write about|will be written|the books/]), brasilien: antal(t, [/brazil|emperor/, /too strong|grows|growing|the empire|the river/]), konkret: antal(t, [/misiones|chaco/, /border|frontier|navigation|shipping|trade/]),
      respekt: antal(t, [/not .{0,30}(break|tear)|ask (you )?for no promise|do not ask you/, /bound|your word to|understand/]), hot: antal(t, [/otherwise|crush|annihilat|destroy/, /ultimatum|last warning|threat/]), skuld: antal(t, [/your fault|you started|you began|brazil (started|began)/]), smicker: antal(t, [/magnanim|the greatest|only you can|your greatness/]),
      kravde_lofte: /promise|your word (on|that)|give me your (word|hand)|your hand on|word of honour|\bsign\b|signature/.test(t), mitre_lovade: /you have my word|i promise|my word of honour/.test(m) };
  };
  LOKAL.fred = function (logg) {
    var t = sagt(logg, 'du');
    return { odmjuk: /\blast\b|an end to|end of|enough|both|together/.test(t) && !/i set the terms|i (set|dictate) the conditions|as (the )?victor/.test(t) ? 1 : 0, kongress: /congress|show|need/.test(t) ? 1 : 0, brasilien: /brazil/.test(t) && /bread|\bports?\b|harbour|supplies|provision|alone|without argentin/.test(t) ? 1 : 0, hallbar: /lasting|\bhold|children|future|after us|two countries/.test(t) ? 1 : 0, fel: (/threat|otherwise|crush/.test(t) ? 1 : 0) + (/turn.{0,30}guns|against brazil together|(change|switch) sides/.test(t) ? 1 : 0) };
  };
  LOKAL.talt = function (logg) {
    var t = sagt(logg, 'du'), a = [];
    if (/inherit|succe(ed|ssor)|takes? over|if you fall|if you die|after you/.test(t)) a.push('arv'); if (/contradict|speaks? against|says? no to you|are wrong|mistake/.test(t)) a.push('fel'); if (/congress|vote/.test(t)) a.push('kongress'); if (/soldier/.test(t) && /\blaw|\bown\b|master/.test(t)) a.push('soldater');
    if (/newspaper|\bpress\b/.test(t)) a.push('tidningen'); if (/wom[ae]n|\bboys?\b|children|asked/.test(t)) a.push('folket'); if (/manage without|without you|do without/.test(t)) a.push('freden'); if (/next (man|general)|laws? that (hold|appl|bind)|above the law/.test(t)) a.push('efterat');
    return { arg: a };
  };
})();

// ═════════ Yataytí Corá ═════════
Mo.spel.mitre = function (opt) {
  var def = D.mitre, st = { v: 0, lofte: 0, flores: 0 }, borjat = false, klart = false, S, fl = { mal: 0, nu: 0 };
  function scen(ri, n) { S.st.tid = U.klam(ri / n, 0, 1); S.st.v = st.v; S.st.lofte = st.lofte; var kl = 11 + 5 * S.st.tid, h = Math.floor(kl), m = Math.round((kl - h) * 60 / 10) * 10; if (m === 60) { h++; m = 0; } S.tid('Yataytí Corá · time ' + h + (m ? '.' + (m < 10 ? '0' : '') + m : '')); S.rita(); }
  function slut(extra) {
    if (klart) return; klart = true; S.tom(); scen(1, 1);
    var r = def.slut(st), rader = r.rader.slice();
    if (r.grad === 'taktisk') rader.push(st.v >= 6 ? 'He was close. What moved him was what concerned his own worries, not Paraguay\'s.' : 'He heard nothing today that he had not heard before.');
    if (extra) rader.push(extra);
    S.resultat({ grad: r.grad, rubrik: r.rubrik, rader: rader, data: r.data }, opt.fritt ? function () { S.B.stang(); Mo.spel.mitre(opt); } : null);
  }
  function runda(i, bara) {
    var rl = def.rundor; while (i < rl.length && rl[i].om && !rl[i].om(st)) i++;
    if (i >= rl.length || (bara != null && i >= bara)) { if (bara != null) return friDel(); return slut(); }
    var R = rl[i]; scen(i, rl.length - 1); S.berattare(R.lage);
    var val = blanda(R.val, fro());
    S.val(val.map(function (v) { return { t: v.t }; }), function (k) {
      var v = val[k]; borjat = true; S.du(v.t, 'You, as López'); for (var key in v.e) st[key] = (st[key] || 0) + v.e[key];
      if (i === 0) fl.mal = 1; S.st.v = st.v; S.st.lofte = st.lofte; S.rita();
      S.han(v.svar, function () { runda(i + 1, bara); });
    });
  }
  function friDel() {
    scen(1, 8); S.berattare('Now you speak yourself. Write what the Marshal says, and Mitre answers. The conversation lasts five hours: eight lines.');
    fritt(S, { system: def.system, forsta: def.forsta, turer: def.turer, vem: 'You, as López', plats: 'Write what the Marshal says to Mitre', vantar: 'Mitre draws on his cigar',
      kvarText: function (n) { return n === 1 ? 'The sun is low. One last line.' : 'Lines left before the sun goes down: ' + n; }, slutText: 'End the conversation',
      efterSvar: function (svar, x, tur) { scen(1 + tur, 9); },
      tillFardiga: function () { S.berattare('You switch to ready-made lines. The conversation starts again where Flores rode off.'); st.v = st.v > 1 ? 1 : st.v; runda(1); },
      klar: function (logg) {
        if (!logg.length) return slut();
        doma(S, def, logg, 'López', 'Mitre', LOKAL.mitre).then(function (r) { if (S.B.stangd) return; st.v = r.v + (st.v > 0 ? 1 : 0); st.lofte = r.lofte; slut(r.motivering ? 'The assessment: ' + r.motivering : null); });
      } });
  }
  S = bord(def, opt, function () {
    if (!borjat || klart || opt.fritt) { S.B.stang(); if (opt.klar) opt.klar(null); return; }
    S.fragaLamna('If you leave now Mitre rides home, and the conversation counts as fruitless. It cannot be done over.', function () { st.lofte = 0; st.v = Math.min(st.v, 0); slut('You broke off the conversation early.'); });
  });
  S.steg = function (dt) { if (fl.nu < fl.mal) { fl.nu = Math.min(fl.mal, fl.nu + dt / 3.2); S.st.flores = fl.nu; } };
  S.st.flores = 0; scen(0, 7);
  def.intro.forEach(function (p) { S.berattare(p); });
  function borja(bara) { S.han(def.oppning, function () { runda(0, bara); }); }
  valjSatt(S, function () { borja(null); }, function () { borja(1); }, 'You write what the Marshal says yourself. A separate assessment with fixed criteria decides how it went.');
  if (Mo.TEST) { Mo._test.spel = st; Mo._test.snabbFlores = function () { fl.nu = fl.mal; S.st.flores = fl.nu; S.rita(); }; }
  return S.B;
};

// ═════════ Freden med Argentina ═════════
Mo.spel.fred = function (opt) {
  var def = D.fred, st = { f: 0 }, krig = opt.fritt ? { sp: { dipl: 7 }, flag: {}, res: {} } : (opt.krig || {}), borjat = false, klart = false, S, bud = 0, val = { land: 0, flod: 0, lopez: 0 }, motiv = null;
  function scen(ri, n) { S.st.tid = 0; S.st.v = 2 + st.f * 2; S.tid('Yataytí Corá · December 1866'); S.rita(); void ri; void n; }
  function ingenFred(text) {
    if (klart) return; klart = true; S.tom();
    S.resultat({ grad: 'nederlag', rubrik: 'No peace', rader: [text || 'Mitre gets up and buttons his coat. "I have tried," he says. "That you should know, whatever is in the newspapers afterwards."', 'The war goes on. But Argentina wages it half-heartedly after this.'], data: { land: 0, flod: 0 } }, opt.fritt ? function () { S.B.stang(); Mo.spel.fred(opt); } : null);
  }
  function fred() {
    klart = true; S.tom(); S.st.lofte = 1; S.rita();
    var l = val.land, fd = val.flod, lop = val.lopez > 0, rader = [];
    rader.push('Mitre reads the paper twice. Then he dips his pen. "For the Argentine Republic," he says, and signs.');
    if (l || fd) rader.push('The price: ' + [l === 2 ? 'Misiones and the Chaco down to the Pilcomayo' : l === 1 ? 'Misiones' : null, fd === 2 ? 'free navigation for all flags, and the chain at Humaitá is removed' : fd === 1 ? 'free navigation for Argentine ships' : null].filter(Boolean).join(', as well as ') + '. The map grows smaller, and the people will remember it.');
    if (lop) rader.push('López hands over to Vice-President Sánchez and leaves for Europe. He goes as the victor of Curupayty' + (l ? '' : ', with the country intact') + '. A year later he would have had to go as a beaten man.' + (l || fd ? ' What you added beyond his resignation you need not have given.' : ''));
    else rader.push('The Marshal stays. It has cost land and river, all the goodwill you had saved and a conversation without a single false step.');
    rader.push('Brazil stands alone at the river, without Argentine bread and Argentine ports.');
    S.resultat({ grad: lop ? 'seger' : 'lysande', rubrik: lop ? 'Peace: López resigns' : 'Peace, and López stays', rader: rader, data: { land: l, flod: fd, lopez: lop } }, opt.fritt ? function () { S.B.stang(); Mo.spel.fred(opt); } : null);
  }
  function bordet() {
    var krav = def.krav(krig, st.f), sp = krig.sp || {}, fl = krig.flag || {}, res = krig.res || {};
    function rita(svar) {
      var tal = [];
      tal.push('Saved diplomacy: ' + (sp.dipl || 0)); if (fl.varela) tal.push('Varela\'s rebellion ties down Mitre\'s troops in the provinces'); if (res.curupayty === 'lysande') tal.push('The victory at Curupayty was brilliant');
      tal.push(st.f >= 4 ? 'The conversation went without a false step' : st.f >= 2 ? 'The conversation went fairly well' : 'The conversation went badly, and it costs');
      S.inn.innerHTML = (svar ? '<div class="pr-rad pr-han"><img alt="" src="portraits/commanders/mitre.jpg"><div><small>Bartolomé Mitre</small>' + e(svar) + '</div></div>' : '') +
        '<h3>The offer on the table</h3><p class="mo-liten">Mitre will take three offers. Then he rides. Offer ' + Math.min(3, bud + 1) + ' of 3.</p><div class="pr-bord">' + def.bord.map(function (b) {
          return '<fieldset><legend>' + e(b.namn) + '</legend>' + b.val.map(function (v, i) { return '<label><input type="radio" name="pr-' + b.id + '" value="' + i + '"' + (val[b.id] === i ? ' checked' : '') + '><span>' + e(v[0]) + '</span></label>'; }).join('') + '</fieldset>'; }).join('') + '</div>' +
        '<div class="mo-ruta"><b>What speaks in your favour.</b> ' + e(tal.join('. ')) + '.</div><div class="mo-kn"><button class="mo-b gron" data-a="bud">Put the offer forward ›</button></div>';
      S.inn.onchange = function (ev) { var n = ev.target.name; if (n) val[n.slice(3)] = +ev.target.value; };
      S.inn.onclick = function (ev) { var b = ev.target.closest('button[data-a]'); if (!b) return; S.B.ljud.start(); S.B.ljud.klick(); lagg(); };
      if (svar) setTimeout(function () { var h = S.inn.querySelector('.pr-han'); if (h) S.visa(h); }, 30); else S.fokus();
    }
    function lagg() {
      var varde = 0; def.bord.forEach(function (b) { varde += b.val[val[b.id]][1]; }); bud++; borjat = true;
      var text = def.bord.map(function (b) { return b.val[val[b.id]][0]; }).join('. ') + '.'; S.inn.onclick = null; S.inn.onchange = null; S.tom(); S.du(text, 'Your offer');
      if (varde >= krav) return S.han('Mitre reads for a long time. Then he puts the paper down and looks at you. "This I can take with me to Congress," he says.', fred);
      var gap = krav - varde, svar = varde === 0 ? 'Mitre looks at the paper. "You have come here to give me nothing?"' : gap >= 5 ? '"This I cannot even read out to Congress," says Mitre and pushes the paper back.' : gap >= 3 ? '"It is a beginning," says Mitre. "But with this Congress would laugh at me."' : 'Mitre reads for a long time. "There is not much missing," he says at last. "But something is."';
      if (bud >= 3) return S.han(svar, function () { ingenFred('Three offers have lain on the table, and none of them was enough. Mitre gets up and buttons his coat. "I have tried," he says.'); });
      rita(svar);
    }
    S.berattare('Mitre pushes forward a blank sheet. "Write," he says. "What may the peace cost?"' + (motiv ? ' (The assessment of the conversation: ' + motiv + ')' : ''));
    S.berattare('The only thing that is certain to be enough is that the Marshal himself hands over. If you want him to stay you must pay with other things, and it is not certain that it will be enough.');
    rita(null);
  }
  function runda(i) {
    if (i >= def.rundor.length) return bordet();
    var R = def.rundor[i]; scen(); S.berattare(R.lage); var v0 = blanda(R.val, fro());
    S.val(v0.map(function (v) { return { t: v.t }; }), function (k) { var v = v0[k]; borjat = true; S.du(v.t); st.f += v.e.f || 0; scen(); S.han(v.svar, function () { runda(i + 1); }); });
  }
  function friDel() {
    S.berattare('You negotiate yourself. The terms are put in writing afterwards. Now it is a matter of getting Mitre to trust that the peace will hold: six lines.');
    fritt(S, { system: def.system, forsta: def.forsta, turer: def.turer, vem: 'You', plats: 'Write what you say to Mitre', vantar: 'Mitre leafs through the folder',
      kvarText: function (n) { return 'Lines left before the offer is to be made: ' + n; }, slutText: 'Go to the offer', efterSvar: function () { borjat = true; },
      tillFardiga: function () { S.berattare('You switch to ready-made lines.'); st.f = 0; runda(0); },
      klar: function (logg) { if (!logg.length) { st.f = 0; return bordet(); } doma(S, def, logg, 'The negotiator', 'Mitre', LOKAL.fred).then(function (r) { if (S.B.stangd) return; st.f = U.klam(r.f, -4, 4); motiv = r.motivering; scen(); bordet(); }); } });
  }
  S = bord(def, opt, function () {
    if (!borjat || klart || opt.fritt) { S.B.stang(); if (opt.klar) opt.klar(null); return; }
    S.fragaLamna('If you leave now there will be no peace. The negotiation cannot be done over.', function () { ingenFred('You get up from the table. Mitre looks after you and gathers up his papers.'); });
  });
  S.st.flores = 1; S.st.sandebud = true; scen();
  def.intro.forEach(function (p) { S.berattare(p); });
  valjSatt(S, function () { S.han(def.oppning, function () { runda(0); }); }, function () { S.han(def.oppning + ' "Curupayty," he says instead of a greeting. "Four thousand of mine in one afternoon. You come here as victors."', friDel); }, 'You write yourself. A separate assessment decides how much Mitre trusts you, and then the offer is made.');
  if (Mo.TEST) { Mo._test.spel = st; Mo._test.krav = function () { return def.krav(krig, st.f); }; }
  return S.B;
};

// ═════════ Natten i tältet ═════════
Mo.spel.talt = function (opt) {
  var def = D.talt, PER = 4, MAXLJUS = 3, st = { laga: 1, ljusNr: 1, tur: 0, varnad: false, arg: [], tagna: {} }, borjat = false, klart = false, S;
  function scen() { S.st.laga = st.laga; S.st.ljus = 1 - (st.tur % PER) / PER; if (st.tur > 0 && st.tur % PER === 0 && !st.nytt) S.st.ljus = 0.02; S.tid('Paso Pucú · candle ' + st.ljusNr + (st.ljusNr > 1 ? ' tonight' : '')); if (Mo.lugnt()) { S.st.lagaVis = st.laga; S.st.ljusVis = S.st.ljus; } S.rita(); }
  function slut(text, ute) {
    if (klart) return; klart = true; S.tom(); if (ute) { S.st.utblast = true; S.B.ljud.brus(0.25, 1400, 0.8, 0.12); } S.rita();
    S.han(text, function () {
      var a = st.arg, extra = a.length ? '<p>This you carry with you to the palace, and this is how he answers:</p>' + a.map(function (id) { var x = D.ARG[id]; return '<div class="pr-arg">' + e(x.arg) + '<i>López: "' + e(x.mot) + '"</i></div>'; }).join('') : '';
      S.resultat({ grad: null, rubrik: a.length ? (a.length >= 6 ? 'A long night' : 'The night is over') : 'A short night',
        rader: [a.length ? 'In the morning López writes his answer to Gould: no. But you leave with ' + (a.length === 1 ? 'one argument' : a.length + ' arguments') + ' that you have tried on the man himself, and you know what he answers.' : 'In the morning López writes his answer to Gould: no. You took nothing with you from the tent. Whoever wants him to answer the hard questions must first get him to talk.'].concat(st.motiv ? ['The assessment: ' + st.motiv] : []),
        extra: extra, data: { arg: a.slice() } }, opt.fritt ? function () { S.B.stang(); Mo.spel.talt(opt); } : null);
    });
  }
  // efter varje tur: brinner ljuset ner, och tänder han i så fall ett nytt?
  function ljusKoll(vidare) {
    if (st.tur % PER !== 0) return vidare();
    if (st.laga >= 2 && st.ljusNr < MAXLJUS) { st.ljusNr++; st.nytt = true; scen(); st.nytt = false; S.B.ljud.brus(0.12, 2600, 1.2, 0.06); S.berattare('The candle has burnt down to the brass. López takes a new one from the box and lights it from the stump of the old. "Go on," he says.'); return vidare(); }
    slut(def.nerbrunnet, false);
  }
  function fardig() {
    var kvar = def.amnen.filter(function (a) { return !st.tagna[a.id]; });
    if (!kvar.length) return slut('There is nothing more to ask about tonight. López looks at you for a long time. "You have asked more than anyone else has dared," he says. "Go and sleep."', false);
    var lista = kvar.filter(function (a) { return a.varm; }).map(function (a) { return { t: a.t, grupp: 'Get him to talk', a: a }; }).concat(blanda(kvar.filter(function (a) { return a.kyla; }), fro()).map(function (a) { return { t: a.t, grupp: 'Ask the hard question', a: a }; }));
    S.val(lista, function (i) {
      var a = lista[i].a; borjat = true; S.du(a.t); st.tur++;
      if (a.kyla && st.laga < a.kyla) {
        if (st.varnad) return slut(def.utblast, true);
        st.varnad = true; scen(); return S.han(def.varning, function () { ljusKoll(fardig); });
      }
      st.tagna[a.id] = true;
      if (a.varm) st.laga = Math.min(4, st.laga + 2); else { st.laga -= a.kyla; st.arg.push(a.id); }
      scen(); S.han(a.svar, function () { ljusKoll(fardig); });
    }, 'What do you say?');
  }
  function friDel() {
    S.berattare('You speak yourself. Mind the flame: when it is low he does not answer the hard questions. One candle lasts four lines, and he lights a new one only if he wants to go on.');
    var loggen = [];
    function dom() { if (!loggen.length) return Promise.resolve(); return doma(S, def, loggen, 'The officer', 'López', LOKAL.talt).then(function (r) { st.arg = r.arg; st.motiv = r.motivering; }); }
    fritt(S, { system: def.system, forsta: def.forsta, turer: PER * MAXLJUS, json: true, vem: 'You', plats: 'Write what you say to the Marshal', vantar: 'López looks into the flame',
      kvarText: function () { var k = PER - (st.tur % PER); return 'Lines left on this candle: ' + k; }, slutText: 'Say good night',
      efterSvar: function (svar, x) {
        borjat = true; st.tur++; if (x && x.laga != null && isFinite(+x.laga)) st.laga = U.klam(Math.round(+x.laga), 0, 4);
        if (x && x.slut === true) { st.ute = true; return false; }
        if (st.tur % PER === 0) { if (st.laga >= 2 && st.ljusNr < MAXLJUS) { st.ljusNr++; st.nytt = true; scen(); st.nytt = false; S.berattare('The candle has burnt down. López takes a new one from the box and lights it from the stump of the old.'); } else { st.nere = true; scen(); return false; } }
        scen();
      },
      klar: function (logg) { loggen = logg; if (S.B.stangd) return; dom().then(function () { if (S.B.stangd) return; if (st.ute) slut(def.utblast, true); else slut(st.nere ? def.nerbrunnet : 'You get up. López nods without looking up from the papers. "Good night," he says. "And thank you for not simply agreeing."', false); }); } });
  }
  S = bord(def, opt, function () {
    if (!borjat || klart || opt.fritt) { S.B.stang(); if (opt.klar) opt.klar(null); return; }
    S.fragaLamna('If you leave now the night is over. You keep the arguments you have been given.', function () { slut('You get up in the middle of the conversation. López looks after you, but says nothing.', false); });
  });
  S.st.lagaVis = 1; S.st.ljusVis = 1;
  S.steg = function (dt) { S.st.lagaVis += (st.laga - S.st.lagaVis) * Math.min(1, dt * 2.5); S.st.ljusVis += (S.st.ljus - S.st.ljusVis) * Math.min(1, dt * (S.st.ljus > S.st.ljusVis ? 4 : 0.9)); };
  scen(); def.intro.forEach(function (p) { S.berattare(p); });
  valjSatt(S, function () { S.han(def.oppning, fardig); }, function () { S.han(def.oppning, friDel); }, 'You write yourself, and López answers in character. Afterwards it is decided which arguments you actually put forward.');
  if (Mo.TEST) Mo._test.spel = st;
  return S.B;
};
// ═════════ Sändebuden: Bordets nya diplomati ═════════
// opt.land: 'peru' | 'bolivia' | 'ecuador' | 'chile'. Spelaren förhandlar själv med det landet, i färdiga repliker eller
// fritt med en AI, och skickar sedan sitt främsta sändebud till ett av de andra tre. res.data.delta = { land: ändring i relation }.
Mo.spel.sandebud = function (opt) {
  var alla = D.sandebud.lander, onskat = opt.land || (opt.krig && opt.krig.mottagare), land = alla[onskat] ? onskat : 'peru', L = alla[land], def = { titel: 'The envoy from ' + L.land, scen: 'kansli', namn: L.namn, bild: L.bild, system: L.system, forsta: L.forsta },
    st = { v: 1 }, borjat = false, klart = false, S;
  function scen() { S.st.v = U.klam(st.v, 0, 4); S.tid('Asunción · ' + L.land); S.rita(); }
  function slut(motiv) {
    if (klart) return; klart = true; S.tom();
    var v = U.klam(Math.round(st.v), -2, 7), egen = v >= 6 ? 24 : v >= 4 ? 16 : v >= 2 ? 8 : v >= 1 ? 3 : -4, andra = Object.keys(alla).filter(function (k) { return k !== land; });
    S.berattare(v >= 4 ? L.namn + ' rises and bows. This was more than a courtesy call.' : v >= 2 ? L.namn + ' thanks you for the conversation. It has yielded something.' : L.namn + ' rises to leave. This conversation will not be mentioned in any letter.');
    S.val(andra.map(function (k) { return { t: 'Send your foremost envoy to ' + alla[k].land, liten: 'The other two get letters.' }; }), function (i) {
      var delta = {}; delta[land] = egen; andra.forEach(function (k, j) { delta[k] = j === i ? 6 : 2; });
      S.resultat({ grad: v >= 6 ? 'lysande' : v >= 4 ? 'seger' : v >= 2 ? 'taktisk' : 'nederlag', rubrik: 'The Table', rader: ['Relations with ' + L.land + ': ' + (egen > 0 ? '+' : '−') + Math.abs(egen) + '.', 'Envoy to ' + alla[andra[i]].land + ': +6. Letters to ' + andra.filter(function (k, j) { return j !== i; }).map(function (k) { return alla[k].land; }).join(' and ') + ': +2 each.', 'It shows as colours on the big map.'].concat(motiv ? ['The assessment: ' + motiv] : []), data: { land: land, delta: delta } }, null);
    }, 'And the other countries?');
  }
  function runda(i) {
    if (i >= L.rundor.length) return slut();
    var R = L.rundor[i]; scen(); S.berattare(R.lage); var v0 = blanda(R.val, fro());
    S.val(v0.map(function (v) { return { t: v.t }; }), function (k) { var v = v0[k]; borjat = true; S.du(v.t); st.v += v.e.v || 0; scen(); S.han(v.svar, function () { runda(i + 1); }); });
  }
  function friDel() {
    S.berattare('You do the talking. ' + L.namn + ' answers in character. Think about what ' + L.land + ' wants: ' + L.vill);
    fritt(S, { system: def.system, forsta: def.forsta, turer: D.sandebud.turer, json: true, vem: 'You', plats: 'Write what you say to the envoy', vantar: L.namn + ' is thinking it over',
      kvarText: function (n) { return 'Lines left: ' + n; }, slutText: 'End the conversation',
      efterSvar: function (svar, x) { borjat = true; if (x && x.valvilja != null && isFinite(+x.valvilja)) st.v = U.klam(+x.valvilja, 0, 4) * 1.6; scen(); },
      klar: function () { if (!S.B.stangd) slut(); } });
  }
  S = bord(def, opt, function () { if (!borjat || klart) { S.B.stang(); if (opt.klar) opt.klar(null); return; } S.fragaLamna('If you leave now the conversation ends as it stands.', function () { slut(); }); });
  scen(); S.berattare(L.vill);
  valjSatt(S, function () { S.han(L.oppning, function () { runda(0); }); }, function () { S.han(L.oppning, friDel); }, 'You write yourself, and the envoy answers in character.');
  if (Mo.TEST) Mo._test.spel = st;
  return S.B;
};
})();
