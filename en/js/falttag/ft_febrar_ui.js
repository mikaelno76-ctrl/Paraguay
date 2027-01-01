/* Fälttåget – febrarna i lägret (ft_febrar_ui.js): skärmen till den svåra sjukdomsbanan.
   Reglerna finns i ft_febrar.js. Lägret ses uppifrån, som i koleran: tolv kompanier, bäcken med vadet,
   brunnen vid köket och esteron med lagunen. Var tälten står och vart vattenbärarna går syns i bilden.
   Symtomen och filtarna får man veta först när Capitana Gómez har undersökt kompaniet.
   Den som klarar banan lär lägret att bära sina sjuka, och det blir evakueringen i slagen. */
(function () {
'use strict';
var FT = window.FT, Mo = FT.Mo, U = Mo.U, F = FT.Febrar, e = U.esc;
var PF = { vadet: '#8fd0ff', brunnen: '#ffb45a', lagunen: '#dba6ff' }, SF = { kolera: '#7fc8ff', frossa: '#f0dc6a', flack: '#ff8a76' };
var HOG = { 1: [175, 200], 2: [365, 200], 3: [555, 200], 4: [735, 200], 5: [175, 430], 6: [365, 430], 7: [555, 430], 8: [735, 430], 9: [175, 640], 10: [365, 640], 11: [555, 640], 12: [712, 626] };
var LAG = { 4: [872, 205], 8: [872, 432], 9: [182, 782], 10: [368, 784], 11: [556, 784], 12: [862, 776] };
var PLATS = { vadet: { x: 52, y: 318 }, brunnen: { x: 470, y: 296 }, lagunen: { x: 690, y: 884 } }, KOK = { x: 402, y: 300 }, SJUKHUS = { x: 268, y: 538 }, GRAV = { x: 600, y: 12 };
var BACK = [[30, -20], [58, 110], [36, 250], [66, 390], [40, 540], [70, 690], [48, 850], [62, 1020]];
var BAND = [[800, -20], [814, 120], [798, 260], [812, 380], [800, 520], [794, 650], [772, 702], [700, 716], [560, 708], [420, 718], [280, 708], [160, 716], [106, 732], [98, 1020], [1020, 1020], [1020, -20]];
var DIMMA = [[880, 90], [905, 250], [870, 400], [900, 560], [860, 700], [760, 800], [620, 790], [480, 800], [330, 790], [190, 800], [900, 860], [560, 900], [300, 900], [140, 880]];
(function () {
  var s = document.createElement('style');
  s.textContent = '.fe-panel{position:absolute;z-index:3;display:flex;flex-direction:column;background:linear-gradient(#2a2014,#17130d);border-top:1px solid #6b5330;box-sizing:border-box;font-size:15px;line-height:1.42;color:#eadfc4}' +
    '.fe-panel.sida{border-top:0;border-left:1px solid #6b5330}.fe-rull{flex:1;overflow-y:auto;padding:8px 12px 4px;touch-action:pan-y;-webkit-overflow-scrolling:touch}' +
    '.fe-fot{flex:none;display:flex;flex-wrap:wrap;gap:6px 8px;align-items:center;padding:7px 12px max(8px,env(safe-area-inset-bottom));border-top:1px solid rgba(138,116,68,.5);background:#1c150c}' +
    '.fe-fot .fe-kvar{flex:1 1 100%;font-size:13px;color:#d9c9a0;line-height:1.5}.fe-fot .mo-b{flex:1 1 auto}.fe-fot b{color:#f0d48a;font-weight:normal}' +
    '.fe-panel h3{margin:2px 0 3px;color:#f0d48a;font-weight:normal;font-size:17px}.fe-panel p{margin:5px 0}.fe-tal{color:#c9b98e;font-size:13.5px}' +
    '.fe-sym{font-style:italic;border-left:3px solid #8a7444;padding:1px 0 1px 9px;margin:7px 0;color:#f2ead4}.fe-sym svg{vertical-align:-2px;margin-right:6px}' +
    '.fe-bok{width:100%;border-collapse:collapse;font-size:13.5px;margin:4px 0 6px}.fe-bok td,.fe-bok th{padding:4px 6px 4px 0;vertical-align:top;border-top:1px solid rgba(138,116,68,.3);text-align:left;font-weight:normal}.fe-bok th{color:#c9b98e;font-size:12px;border-top:0}.fe-bok i{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:5px}.fe-bok svg{vertical-align:-2px;margin-right:2px}' +
    '.fe-kn{display:flex;flex-wrap:wrap;gap:6px;margin:7px 0 4px}.fe-panel .mo-b.liten{padding:7px 11px;min-height:38px;font-size:14.5px}.fe-prick{display:inline-block;width:9px;height:9px;border-radius:50%;background:#f0d48a;margin-left:3px;vertical-align:1px}.fe-prick.slut{background:#4a3a20}' +
    '.fe-ban{background:rgba(106,83,18,.42);border:1px solid #a58a52;border-radius:8px;padding:6px 10px;margin:0 0 8px;color:#fff2c4}.fe-ban.illa{background:rgba(110,44,30,.45);border-color:#c98a76;color:#ffe2d8}.fe-sida{margin:8px 0 4px;padding-top:6px;border-top:1px solid rgba(138,116,68,.3)}.fe-sida b{color:#f0d48a;font-weight:normal}';
  document.head.appendChild(s);
})();
function slinga(c, pkt) { c.beginPath(); c.moveTo(pkt[0][0], pkt[0][1]); for (var i = 1; i < pkt.length - 1; i++) { var mx = (pkt[i][0] + pkt[i + 1][0]) / 2, my = (pkt[i][1] + pkt[i + 1][1]) / 2; c.quadraticCurveTo(pkt[i][0], pkt[i][1], mx, my); } c.lineTo(pkt[pkt.length - 1][0], pkt[pkt.length - 1][1]); }
function palm(c, x, y, s, r) {
  c.fillStyle = 'rgba(20,30,12,.28)'; c.beginPath(); c.ellipse(x + s * 0.3, y + s * 0.35, s * 0.9, s * 0.7, 0, 0, 7); c.fill();
  var n = 7 + Math.floor(r() * 3), a0 = r() * 6.28;
  for (var i = 0; i < n; i++) { var a = a0 + i * 6.283 / n + (r() - 0.5) * 0.3, l = s * (0.8 + 0.4 * r()); c.strokeStyle = 'rgb(' + Math.floor(40 + r() * 30) + ',' + Math.floor(86 + r() * 40) + ',' + Math.floor(34 + r() * 16) + ')'; c.lineWidth = s * 0.26; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a + 0.3) * l * 0.6, y + Math.sin(a + 0.3) * l * 0.6, x + Math.cos(a) * l, y + Math.sin(a) * l); c.stroke(); }
  c.fillStyle = '#5a4426'; c.beginPath(); c.arc(x, y, s * 0.16, 0, 7); c.fill();
}
function talt(c, x, y, b, h, farg) {
  c.fillStyle = 'rgba(24,20,10,.3)'; c.fillRect(x - b / 2 + 2.5, y - h / 2 + 3, b, h);
  c.fillStyle = farg; c.fillRect(x - b / 2, y - h / 2, b, h); c.fillStyle = 'rgba(0,0,0,.14)'; c.fillRect(x - b / 2, y, b, h / 2);
  c.strokeStyle = 'rgba(70,56,34,.7)'; c.lineWidth = 1; c.beginPath(); c.moveTo(x - b / 2, y); c.lineTo(x + b / 2, y); c.stroke();
}
function stig(a, b, fro) { var dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1, o = (((fro * 37) % 11) / 11 - 0.5) * 0.2 * l; return { ax: a.x, ay: a.y, bx: b.x, by: b.y, kx: (a.x + b.x) / 2 - dy / l * o, ky: (a.y + b.y) / 2 + dx / l * o, l: l }; }
function stigP(s, t) { var u = 1 - t; return { x: u * u * s.ax + 2 * u * t * s.kx + t * t * s.bx, y: u * u * s.ay + 2 * u * t * s.ky + t * t * s.by }; }
// De tre sjukdomarnas tecken: en droppe, en skälvning och prickar. Samma tecken på kartan och i panelen.
function tecken(c, d, x, y, s) {
  c.fillStyle = SF[d]; c.strokeStyle = SF[d]; c.lineWidth = s * 0.28; c.lineCap = 'round'; c.lineJoin = 'round';
  if (d === 'kolera') { c.beginPath(); c.moveTo(x, y - s); c.quadraticCurveTo(x + s * 0.95, y + s * 0.2, x, y + s * 0.9); c.quadraticCurveTo(x - s * 0.95, y + s * 0.2, x, y - s); c.fill(); }
  else if (d === 'frossa') { c.beginPath(); c.moveTo(x - s * 0.9, y + s * 0.5); c.lineTo(x - s * 0.45, y - s * 0.6); c.lineTo(x, y + s * 0.5); c.lineTo(x + s * 0.45, y - s * 0.6); c.lineTo(x + s * 0.9, y + s * 0.5); c.stroke(); }
  else [[-0.55, -0.4], [0.5, -0.5], [0, 0.15], [-0.6, 0.65], [0.6, 0.6]].forEach(function (o) { c.beginPath(); c.arc(x + o[0] * s, y + o[1] * s, s * 0.24, 0, 7); c.fill(); });
}
function teckenSvg(d) {
  var f = SF[d], i = d === 'kolera' ? '<path d="M7 1 Q13.6 9.4 7 13.3 Q0.4 9.4 7 1Z" fill="' + f + '"/>' : d === 'frossa' ? '<path d="M1 10.5 L4 3 L7 10.5 L10 3 L13 10.5" fill="none" stroke="' + f + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' : [[3.2, 4.2], [10.5, 3.5], [7, 8], [2.8, 11.5], [11.2, 11.2]].map(function (o) { return '<circle cx="' + o[0] + '" cy="' + o[1] + '" r="1.7" fill="' + f + '"/>'; }).join('');
  return '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">' + i + '</svg>';
}
Mo.spel.febrar = function (opt) {
  var krig = opt.krig || {}, tek = krig.tek || {}, G = null, vald = null, bok = false, panel, rull, fot, bg = null, bgSmuts = true, kx = 0, ky = 0, sida = 300, sk = 0.3, natt = 0, nattFas = 0, ban = '', banIlla = false, M;
  function nyttSpel() { G = F.nytt(Mo.TEST ? 4242 : ((Date.now() & 0xfffff) + Math.floor(Math.random() * 9999)), { hygien: tek.hygien, kokt: tek.kokt }); vald = null; bok = false; bgSmuts = true; natt = 0; nattFas = 0; ban = ''; banIlla = false; }
  function plats(M) {
    var topp = 46, por = M.H > M.B * 1.12;
    if (por) { sida = Math.floor(Math.min(M.B, (M.H - topp) * 0.54)); kx = Math.floor((M.B - sida) / 2); ky = topp; panel.className = 'fe-panel'; panel.style.cssText = 'left:0;right:0;bottom:0;top:' + (topp + sida) + 'px'; }
    else { sida = Math.floor(Math.min(M.H - topp, M.B * 0.6)); kx = 0; ky = topp + Math.floor((M.H - topp - sida) / 2); panel.className = 'fe-panel sida'; panel.style.cssText = 'top:' + topp + 'px;bottom:0;right:0;left:' + sida + 'px'; }
    sk = sida / 1000; bgSmuts = true;
  }
  // Var kompaniet har sina tält just nu, och var det stod förut om det har flyttat
  function pos(k) { var p = k.mark === 'sanka' ? LAG[k.id] : HOG[k.id]; return k.flyttad && k.mark0 === 'hojd' ? { x: p[0] - 16, y: p[1] - 26 } : { x: p[0], y: p[1] }; }
  function gammal(k) { if (!k.flyttad) return null; var p = k.mark0 === 'sanka' ? LAG[k.id] : HOG[k.id]; return { x: p[0], y: p[1] }; }
  function vag(k) { var v = F.hamtar(G, k); return stig(pos(k), PLATS[v], k.id + (v === k.vatten ? 0 : 9)); }
  // ── bakgrunden: marken, bäcken, esteron och allt som står still ──
  function ritaBg(M) {
    var d = M.dpr, n = Math.round(sida * d); if (!bg || bg.width !== n) bg = U.duk(n, n);
    var c = bg.getContext('2d'), r = U.rng(23), i; c.setTransform(d * sk, 0, 0, d * sk, 0, 0);
    c.fillStyle = '#7b8a4c'; c.fillRect(0, 0, 1000, 1000);
    for (i = 0; i < 300; i++) { c.fillStyle = 'rgba(' + [[104, 124, 60], [150, 146, 82], [90, 110, 54], [138, 130, 74]][i % 4].join(',') + ',' + (0.1 + 0.16 * r()) + ')'; c.beginPath(); c.ellipse(r() * 1000, r() * 1000, 20 + r() * 70, 14 + r() * 40, r() * 3, 0, 7); c.fill(); }
    // sänkan: den låga, våta marken längs esteron
    slinga(c, BAND); c.closePath(); c.fillStyle = 'rgba(52,80,46,.62)'; c.fill(); c.save(); c.clip();
    for (i = 0; i < 150; i++) { var wx = 90 + r() * 920, wy = r() * 1000; c.fillStyle = i % 3 ? 'rgba(40,66,40,' + (0.14 + 0.16 * r()) + ')' : 'rgba(70,110,104,' + (0.16 + 0.14 * r()) + ')'; c.beginPath(); c.ellipse(wx, wy, 14 + r() * 40, 8 + r() * 20, r() * 3, 0, 7); c.fill(); }
    c.restore(); slinga(c, BAND); c.strokeStyle = 'rgba(40,58,32,.45)'; c.lineWidth = 5; c.stroke();
    // trampad jord kring tälten, köket, sjukhuset och vattnet
    c.fillStyle = 'rgba(170,146,98,.5)'; G.komp.forEach(function (k) { var p = pos(k), g = gammal(k); c.beginPath(); c.ellipse(p.x + 4, p.y + 4, 66, 40, 0, 0, 7); c.fill(); if (g) { c.fillStyle = 'rgba(160,140,96,.38)'; c.beginPath(); c.ellipse(g.x + 4, g.y + 4, 60, 34, 0, 0, 7); c.fill(); c.fillStyle = 'rgba(170,146,98,.5)'; } });
    [[KOK.x + 30, KOK.y, 78, 36], [SJUKHUS.x, SJUKHUS.y, 58, 40], [PLATS.vadet.x + 6, PLATS.vadet.y, 34, 24], [PLATS.lagunen.x, PLATS.lagunen.y - 10, 36, 22]].forEach(function (o) { c.beginPath(); c.ellipse(o[0], o[1], o[2], o[3], 0, 0, 7); c.fill(); });
    // stigarna: till vattnet och till sjukhuset
    c.lineCap = 'round';
    function trampa(s, br) { c.strokeStyle = 'rgba(176,152,102,.5)'; c.lineWidth = br; c.beginPath(); c.moveTo(s.ax, s.ay); c.quadraticCurveTo(s.kx, s.ky, s.bx, s.by); c.stroke(); c.strokeStyle = 'rgba(198,176,128,.4)'; c.lineWidth = br * 0.45; c.stroke(); }
    G.komp.forEach(function (k) { trampa(vag(k), 7.5); trampa(stig(pos(k), SJUKHUS, k.id + 3), 5.5); });
    // bäcken
    c.lineJoin = 'round'; slinga(c, BACK); c.strokeStyle = '#5a6638'; c.lineWidth = 40; c.stroke(); c.strokeStyle = '#3f7c8a'; c.lineWidth = 25; c.stroke(); c.strokeStyle = '#5c9aa6'; c.lineWidth = 13; c.stroke();
    // esteron och lagunen
    function vatten(x, y, rx, ry) { c.fillStyle = '#44562f'; c.beginPath(); c.ellipse(x, y, rx + 9, ry + 9, 0, 0, 7); c.fill(); }
    var VT = [[800, 952, 236, 60], [990, 560, 34, 330], [962, 900, 74, 92], [992, 150, 22, 120]]; VT.forEach(function (v) { vatten(v[0], v[1], v[2], v[3]); });
    VT.forEach(function (v) { var lg = c.createRadialGradient(v[0], v[1], 10, v[0], v[1], Math.max(v[2], v[3])); lg.addColorStop(0, '#4f8f98'); lg.addColorStop(1, '#35707a'); c.fillStyle = lg; c.beginPath(); c.ellipse(v[0], v[1], v[2], v[3], 0, 0, 7); c.fill(); });
    for (i = 0; i < 46; i++) { var v = VT[i % 3], a = r() * 6.28, q = Math.sqrt(r()) * 0.9, lx = v[0] + Math.cos(a) * v[2] * q, ly = v[1] + Math.sin(a) * v[3] * q; if (ly > 995 || lx > 995) continue; c.fillStyle = '#4f8a3e'; c.beginPath(); c.arc(lx, ly, 5 + r() * 4, 0.4, 6.1); c.lineTo(lx, ly); c.fill(); if (i % 4 === 0) { c.fillStyle = '#f4ecf0'; c.beginPath(); c.arc(lx + 2, ly - 1, 2.6, 0, 7); c.fill(); } }
    // vass i sänkan och längs bäcken
    c.strokeStyle = 'rgba(40,66,28,.75)'; c.lineWidth = 2;
    for (i = 0; i < 150; i++) { var vx = i % 2 ? 820 + r() * 130 : 110 + r() * 880, vy = i % 2 ? r() * 880 : 730 + r() * 150; if (G.komp.some(function (k) { var p = pos(k); return Math.abs(p.x + 4 - vx) < 62 && Math.abs(p.y - vy) < 44; }) || Math.hypot(vx - PLATS.lagunen.x, vy - PLATS.lagunen.y) < 44) continue; for (var j = 0; j < 3; j++) { c.beginPath(); c.moveTo(vx + j * 3, vy); c.lineTo(vx + j * 3 + (j - 1) * 2, vy - 9 - r() * 6); c.stroke(); } }
    for (i = 0; i < 70; i++) { var t = r(), jj = Math.floor(t * (BACK.length - 1)), f = t * (BACK.length - 1) - jj, bx = BACK[jj][0] + (BACK[jj + 1][0] - BACK[jj][0]) * f, by = BACK[jj][1] + (BACK[jj + 1][1] - BACK[jj][1]) * f, sd = r() < 0.5 ? -1 : 1; c.beginPath(); c.moveTo(bx + sd * 16 + r() * 5, by + r() * 8); c.lineTo(bx + sd * 19 + r() * 5, by - 8 - r() * 6); c.stroke(); }
    // vadet, brunnen och bryggan vid lagunen
    var A = PLATS.vadet; c.fillStyle = '#c9c4b0'; for (i = 0; i < 6; i++) { c.beginPath(); c.ellipse(A.x - 17 + i * 7, A.y + (i % 2) * 5 - 2, 4.5, 3.4, 0, 0, 7); c.fill(); }
    var B = PLATS.brunnen; c.fillStyle = '#8a8474'; c.beginPath(); c.arc(B.x, B.y, 15, 0, 7); c.fill(); c.fillStyle = '#16242a'; c.beginPath(); c.arc(B.x, B.y, 9.5, 0, 7); c.fill(); c.strokeStyle = '#4a3420'; c.lineWidth = 4; c.beginPath(); c.moveTo(B.x - 19, B.y); c.lineTo(B.x + 19, B.y); c.stroke();
    var L = PLATS.lagunen; c.fillStyle = '#6a5234'; c.fillRect(L.x - 6, L.y - 4, 12, 34); c.fillRect(L.x - 12, L.y + 4, 24, 4); c.fillRect(L.x - 12, L.y + 18, 24, 4);
    // köket
    c.fillStyle = 'rgba(24,20,10,.3)'; c.fillRect(KOK.x - 28, KOK.y - 14, 56, 26); c.fillStyle = '#b79a68'; c.fillRect(KOK.x - 31, KOK.y - 17, 56, 26); c.strokeStyle = '#6a5234'; c.lineWidth = 2; c.strokeRect(KOK.x - 31, KOK.y - 17, 56, 26);
    c.fillStyle = '#2a2420'; [[-14, 17], [10, 18]].forEach(function (o) { c.beginPath(); c.arc(KOK.x + o[0], KOK.y + o[1], 6, 0, 7); c.fill(); });
    // kyrkogården
    c.fillStyle = 'rgba(150,128,86,.7)'; c.fillRect(GRAV.x, GRAV.y, 118, 106); c.strokeStyle = '#5a4426'; c.lineWidth = 2.5; c.strokeRect(GRAV.x, GRAV.y, 118, 106);
    // palmer på höjden, där det är fritt
    var hinder = [[KOK.x, KOK.y, 70], [PLATS.brunnen.x, PLATS.brunnen.y, 60], [SJUKHUS.x, SJUKHUS.y, 80], [GRAV.x + 60, GRAV.y + 50, 100], [PLATS.vadet.x, PLATS.vadet.y, 60]].concat(BACK.map(function (b) { return [b[0], b[1], 50]; }));
    G.komp.forEach(function (k) { var p = pos(k), g = gammal(k); hinder.push([p.x, p.y, 96]); if (g) hinder.push([g.x, g.y, 80]); }); F.SANKA.forEach(function (id) { hinder.push([HOG[id][0], HOG[id][1], 90]); });
    var satta = 0, vakt = 0; while (satta < 24 && vakt++ < 700) { var px = 100 + r() * 690, py = 20 + r() * 680, ok = hinder.every(function (h) { return Math.hypot(h[0] - px, h[1] - py) > h[2]; }); if (!ok) continue; palm(c, px, py, 15 + r() * 9, r); hinder.push([px, py, 34]); satta++; }
    bgSmuts = false;
  }
  function X(x) { return kx + x * sk; } function Y(y) { return ky + y * sk; }
  function mal() { return G.komp.map(function (k) { var p = pos(k); return { typ: 'komp', id: k.id, x: p.x + 4, y: p.y, r: 62 }; }).concat(F.KALLOR.map(function (v) { return { typ: 'plats', id: v, x: PLATS[v].x, y: PLATS[v].y, r: 44 }; })); }
  function valdPos() { if (!vald) return null; return mal().filter(function (m) { return m.typ === vald.typ && String(m.id) === String(vald.id); })[0]; }
  // ── panelen ──
  function prickar(n, max) { var h = ''; for (var i = 0; i < max; i++) h += '<span class="fe-prick' + (i < n ? '' : ' slut') + '"></span>'; return h; }
  function knapp(a, text, kan, m, gron) { return '<button class="mo-b liten' + (gron ? ' gron' : '') + '" data-a="' + a + '"' + (m != null ? ' data-m="' + m + '"' : '') + (kan ? '' : ' disabled') + '>' + e(text) + '</button>'; }
  function bokHtml() { return '<h3>The doctor\'s book</h3>' + F.SLAG.map(function (d) { return '<div class="fe-sym">' + teckenSvg(d) + '<b style="color:#f0d48a;font-weight:normal;font-style:normal">' + F.SJUK[d].namn + '.</b> ' + e(F.SJUK[d].bok) + '</div>'; }).join('') + '<p class="fe-tal">Three diseases, three ways into the camp. None of them can be cured with what helps against another.</p>'; }
  function anteckningar() {
    var l = G.komp.filter(function (c) { return c.sett; });
    if (!l.length) return '<p>Tap a company in the picture and let Capitana Gómez examine it.</p><p class="fe-tal">The coloured figure is how many are lying sick. Where the tents stand and where the water carriers go you can see for yourself.</p>';
    return '<h3 style="margin-top:8px">Gómez\'s notes</h3><table class="fe-bok"><tr><th>Comp.</th><th>Water</th><th>Tents</th><th>Blankets</th><th>Symptoms</th></tr>' +
      l.map(function (c) { var s = c.sett; return '<tr><td>' + F.ORDNING[c.id - 1] + (s.dag < G.dag ? ' <span class="fe-tal">(day ' + s.dag + ')</span>' : '') + '</td><td><i style="background:' + PF[c.vatten] + '"></i>' + e(F.VATTEN[c.vatten].kort.split(' ')[0]) + (G.stangd[c.vatten] ? '<br><span class="fe-tal">now the ford</span>' : '') + '</td><td>' + (c.mark === 'sanka' ? 'the hollow' : 'the high ground') + '</td><td>' + (c.kokad ? 'boiled' : s.filt ? 'from the spoils' : (s.lan || c.lan) ? 'borrowed' : 'their own') + '</td><td>' + (s.symtom.length ? s.symtom.map(function (d) { return teckenSvg(d) + F.SJUK[d].namn.toLowerCase(); }).join('<br>') : 'none') + '</td></tr>'; }).join('') + '</table>';
  }
  function kompHtml(id) {
    var c = F.komp(G, id), r = F.rapport(G, id), h = '<h3>' + e(F.kompNamn(id).replace(/^./, function (x) { return x.toUpperCase(); })) + '</h3><p class="fe-tal">' + Math.round(F.sjuka(c)) + ' sick · ' + Math.round(c.dod) + ' dead · ' + (c.mark === 'sanka' ? 'tents in the hollow' : 'tents on the high ground') + (c.kina ? ' · has had cinchona bark' : '') + '</p>';
    h += '<div class="fe-kn">' + knapp('fraga', r && r.dag === G.dag ? 'Examined today' : 'Examine (1 question)', F.kanUndersoka(G, id), id, true) + knapp('flytta', c.mark === 'sanka' ? 'Move to the high ground' : 'Move the tents', F.kan(G, 'flytta', id), id) + knapp('koka', 'Boil clothes and blankets', F.kan(G, 'koka', id), id) + knapp('kina', 'Give cinchona bark', F.kan(G, 'kina', id), id) + '</div>';
    if (r) h += '<p class="fe-tal">' + (r.dag === G.dag ? 'Gómez has been there today:' : 'Gómez was there on day ' + r.dag + ':') + '</p>' + c.sett.symtom.map(function (d) { return '<div class="fe-sym">' + teckenSvg(d) + e(F.SJUK[d].symtom) + '</div>'; }).join('') + (c.sett.symtom.length ? '' : '<div class="fe-sym">Nobody is sick here yet.</div>') + '<p>' + e(r.vanor) + '</p>';
    else h += '<p>Nobody has questioned them. You see how many are lying sick, but not what they have.</p>';
    return h + '<p class="fe-tal">Moving and boiling take one working party each. The cinchona bark will do for ' + (G.kina === 1 ? 'one company' : G.kina + ' companies') + ' more.</p>';
  }
  function platsHtml(v) {
    var n = G.komp.filter(function (c) { return F.hamtar(G, c) === v; }).length, h = '<h3>' + e(F.VATTEN[v].namn) + '</h3>';
    if (v === 'vadet') return h + '<p>The stream comes down from the forest, and at the ford it is clear. This is where those go who may not fetch water anywhere else.</p><p class="fe-tal">' + (n === 1 ? 'One company' : n + ' companies') + ' fetch water here.</p>';
    if (G.stangd[v]) return h + '<p>A guard stands here with bayonet fixed. Those who fetched water here go to the ford upstream.</p>';
    return h + '<p>' + (v === 'brunnen' ? 'The well is dug between the kitchen and the tents. The water is cold and looks clear.' : 'A jetty of two planks out into the lagoon. The water stands still, and it is a short walk.') + '</p><p class="fe-tal">' + n + ' companies fetch water here. Follow the water carriers, and you will see which.</p><div class="fe-kn">' + knapp('vakt', 'Post a guard here (1 working party)', F.kan(G, 'vakt', v), v) + '</div>';
  }
  function panelen() {
    if (!G) return; var s = F.summa(G), h;
    M.status('Day ' + Math.min(G.dag, F.DAGAR) + ' of ' + F.DAGAR + ' · ' + Math.round(s.sjuk) + ' sick · ' + Math.round(s.dod) + ' dead');
    if (bok) h = bokHtml(); else if (vald && vald.typ === 'komp') h = kompHtml(+vald.id); else if (vald) h = platsHtml(vald.id); else h = anteckningar();
    rull.innerHTML = (ban ? '<div class="fe-ban' + (banIlla ? ' illa' : '') + '" role="status">' + e(ban) + '</div>' : '') + h;
    fot.innerHTML = '<div class="fe-kvar"><span style="white-space:nowrap">Questions ' + prickar(G.fragor, F.fragorPerDag(G)) + '</span> &nbsp; <span style="white-space:nowrap">Working parties ' + prickar(G.arbete, F.ARBETE) + '</span> &nbsp; <span style="white-space:nowrap">Cinchona bark ' + prickar(G.kina, F.KINA) + '</span></div>' +
      knapp('bok', bok ? 'Close the book' : 'The doctor\'s book', true) + (vald && !bok ? knapp('avmarkera', 'Notes', true) : '') + knapp('natt', G.dag >= F.DAGAR ? 'The last night ›' : 'Next morning ›', true, null, true);
    rull.scrollTop = 0;
  }
  function gor(a, m) {
    if (M.paus || M.slut || nattFas) return;
    if (a === 'bok') { bok = !bok; return panelen(); }
    if (a === 'avmarkera') { vald = null; bok = false; return panelen(); }
    ban = ''; banIlla = false;
    if (a === 'natt') return natten();
    if (a === 'fraga') { if (F.undersok(G, +m)) { M.ljud.klick(); var sy = F.komp(G, +m).sett.symtom; if (sy.length) Mo.las(F.SJUK[sy[0]].symtom); } return panelen(); }
    var x = F.gor(G, a, a === 'vakt' ? m : +m);
    if (x.ok) { ban = x.text; banIlla = !x.nytta; bgSmuts = true; if (x.nytta) M.ljud.ton(300, 240, 0.12, 'triangle', 0.06); else M.ljud.ton(180, 150, 0.22, 'sawtooth', 0.04); }
    panelen();
  }
  function natten() {
    if (nattFas) return; nattFas = 1; natt = 0; bok = false; M.ljud.ton(196, 196, 0.5, 'sine', 0.05); panelen();
    if (Mo.TEST || Mo.lugnt()) { natt = 1; morgon(); }
  }
  function morgon() {
    var n = F.natt(G); nattFas = 2; bgSmuts = true; vald = null;
    if (G.slut) { if (Mo.TEST || Mo.lugnt()) natt = 0; return slut(); }
    ban = 'Day ' + G.dag + '. Taken ill in the night: ' + n.sjuk + ' and ' + n.dod + ' dead.' + (n.spridd.length ? ' ' + n.spridd.map(function (id) { return F.kompNamn(id); }).join(' and ').replace(/^./, function (x) { return x.toUpperCase(); }) + ' have borrowed blankets from their neighbours.' : ''); banIlla = false;
    if (n.dod) M.ljud.ton(330, 320, 1.4, 'sine', 0.05, 0.2); panelen();
    if (Mo.TEST || Mo.lugnt()) { natt = 0; nattFas = 0; }
  }
  function slut() {
    var b = F.betyg(G), st = b.stoppad, rader = [];
    rader.push(b.dod + ' of twelve hundred died. ' + (b.grad === 'nederlag' ? 'The camp is half empty, and those still on their feet have not the strength to carry those who are down.' : b.grad === 'lysande' ? 'Nobody in this army has lost so few in a spring with three epidemics.' : 'The camp still stands.'));
    rader.push('The cholera: ' + (st.kolera ? 'the water at ' + F.VATTEN[G.kalla].kort + ' was closed.' : 'it was the water at ' + F.VATTEN[G.kalla].kort + ', and it was never closed.') + ' The ague: ' + (st.frossa ? 'nobody is left lying in the hollow.' : 'there are still tents in the hollow.') + ' The typhus: ' + (st.flack ? 'all the blankets from the spoils have been boiled.' : 'the blankets from the spoils still pass from tent to tent.'));
    if (b.fel) rader.push(b.fel === 1 ? 'Once a working party or a dose of cinchona bark went to the wrong place.' : b.fel + ' times a working party or a dose of cinchona bark went to the wrong place.');
    if (b.evak) rader.push('The stretcher-bearer teams that carried the sick between the tents in April and May go with you into the field. In every battle the first unit that breaks is carried to the field hospital, and after three turns three out of ten are back in the ranks.');
    else rader.push('The stretcher-bearers never had time to become teams. The evacuation will have to wait.');
    rader.push('In reality more died of disease in this war than of bullets. Nobody knew then that the ague came with the mosquitoes and typhus with the lice. But whoever moved the tents from the swamp and boiled the clothes saved lives all the same.');
    vald = null; bok = false; ban = ''; panelen(); rull.innerHTML = ''; fot.innerHTML = '';
    M.klar({ grad: b.grad, rubrik: b.grad === 'nederlag' ? 'The fevers took the camp' : 'Three epidemics, three routes', rader: rader, data: { dod: b.dod, lost: b.lost, evak: b.evak, svar: true } });
  }
  // ── ritandet ──
  function gubbe(c, x, y) { c.fillStyle = '#d8cdb0'; c.beginPath(); c.ellipse(x, y, 3.8, 5.2, 0, 0, 7); c.fill(); c.fillStyle = '#3a2a1c'; c.beginPath(); c.arc(x + 0.9, y, 2.8, 0, 7); c.fill(); }
  function vattenbarare(c, k, t) {
    var s = vag(k), tid = s.l / 46 + 2.5, vila = 6 + (k.id * 5) % 9, varv = 2 * tid + vila, tt = (t + k.id * 7.3) % varv; if (tt > 2 * tid) return;
    var fas = tt / tid, u = fas < 1 ? fas : 2 - fas; u = U.klam((u * tid - 1) / (tid - 2), 0, 1);
    var q = stigP(s, 0.12 + 0.8 * u), q2 = stigP(s, 0.12 + 0.8 * Math.min(1, u + 0.02)), a = Math.atan2(q2.y - q.y, q2.x - q.x) + (fas < 1 ? 0 : Math.PI), gung = Math.sin(t * 7 + k.id) * 0.6;
    c.fillStyle = 'rgba(20,16,8,.3)'; c.beginPath(); c.ellipse(q.x + 2, q.y + 3, 6, 4, 0, 0, 7); c.fill();
    c.save(); c.translate(q.x, q.y); c.rotate(a); c.strokeStyle = '#4a3420'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(0, -9); c.lineTo(0, 9); c.stroke(); c.fillStyle = fas < 1 ? '#6a5234' : '#3f7c8a'; c.fillRect(-3 + gung, -12, 6, 5); c.fillRect(-3 - gung, 7, 6, 5); gubbe(c, 0, 0); c.restore();
  }
  // Två bärare med en bår mellan sig: från kompaniet till sjukhuset med en sjuk, och tillbaka med tom bår
  function bar(c, k, t) {
    var sj = F.sjuka(k); if (sj < 4) return; var s = stig(pos(k), SJUKHUS, k.id + 3), tid = s.l / 34 + 1.5, vila = Math.max(1.5, 15 - sj * 0.45), varv = 2 * tid + vila, tt = (t + k.id * 5.1) % varv; if (tt > 2 * tid) return;
    var fas = tt / tid, u = fas < 1 ? fas : 2 - fas, q = stigP(s, 0.14 + 0.74 * u), q2 = stigP(s, 0.14 + 0.74 * Math.min(1, u + 0.02)), a = Math.atan2(q2.y - q.y, q2.x - q.x) + (fas < 1 ? 0 : Math.PI);
    c.fillStyle = 'rgba(20,16,8,.3)'; c.beginPath(); c.ellipse(q.x + 2, q.y + 4, 15, 6, a, 0, 7); c.fill();
    c.save(); c.translate(q.x, q.y); c.rotate(a); c.strokeStyle = '#4a3420'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(-12, -3.4); c.lineTo(12, -3.4); c.moveTo(-12, 3.4); c.lineTo(12, 3.4); c.stroke();
    if (fas < 1) { c.fillStyle = '#ece4cc'; c.fillRect(-8, -3.6, 16, 7.2); c.fillStyle = '#8a6a4a'; c.beginPath(); c.arc(5, 0, 2.5, 0, 7); c.fill(); } else { c.fillStyle = 'rgba(236,228,204,.5)'; c.fillRect(-8, -3.6, 16, 7.2); }
    gubbe(c, -14, 0); gubbe(c, 14, 0); c.restore();
  }
  function rok(c, x, y, t, st) { for (var i = 0; i < 5; i++) { var f = ((t * 0.35 + i * 0.2) % 1), r = (5 + f * 16) * st; c.fillStyle = 'rgba(226,222,210,' + (0.34 * (1 - f)) + ')'; c.beginPath(); c.arc(x + f * 26 * st + Math.sin(t + i) * 3, y - f * 34 * st, r, 0, 7); c.fill(); } }
  function eld(c, x, y, r, t) { c.fillStyle = '#3a2a1c'; c.beginPath(); c.arc(x, y, r * 1.2, 0, 7); c.fill(); c.fillStyle = '#ff9a3c'; c.beginPath(); c.arc(x, y, r * (0.75 + 0.15 * Math.sin(t * 9 + x)), 0, 7); c.fill(); c.fillStyle = '#ffe08a'; c.beginPath(); c.arc(x, y, r * 0.35, 0, 7); c.fill(); }
  function filtar(c, k, p) {      // tvättlinan: filtar ur bytet (blå med röd rand), lånade (två stycken) eller kokta (bleka)
    var kand = (k.sett && (k.sett.filt || k.sett.lan)) || k.lan || (k.kokad && (k.filt || k.lan)); if (!kand) return;
    var n = k.filt ? 4 : 2, x0 = p.x - 30, y = p.y + 27; c.strokeStyle = '#4a3420'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x0 - 4, y - 4); c.lineTo(x0 + n * 15 + 2, y - 4); c.stroke(); c.fillStyle = '#4a3420'; c.fillRect(x0 - 5, y - 7, 2, 12); c.fillRect(x0 + n * 15 + 1, y - 7, 2, 12);
    for (var i = 0; i < n; i++) { c.fillStyle = k.kokad ? '#dcd6c6' : '#34488a'; c.fillRect(x0 + i * 15, y - 4, 12, 9); c.fillStyle = k.kokad ? '#c9c2b0' : '#b3362c'; c.fillRect(x0 + i * 15, y - 1, 12, 2.4); }
  }
  function rita(M, c) {
    var t = M.t, i; c.fillStyle = '#17130d'; c.fillRect(0, 0, M.B, M.H); if (!G) return;
    if (bgSmuts || !bg) ritaBg(M);
    c.drawImage(bg, kx, ky, sida, sida);
    c.save(); c.beginPath(); c.rect(kx, ky, sida, sida); c.clip(); c.translate(kx, ky); c.scale(sk, sk);
    // strömmen i bäcken
    c.strokeStyle = 'rgba(230,244,246,.5)'; c.lineWidth = 2; c.lineCap = 'round';
    for (i = 0; i < 20; i++) { var u = ((i / 20 + t * 0.03) % 1) * (BACK.length - 1), j = Math.floor(u), f = u - j, ax = BACK[j][0] + (BACK[j + 1][0] - BACK[j][0]) * f, ay = BACK[j][1] + (BACK[j + 1][1] - BACK[j][1]) * f, dx = BACK[j + 1][0] - BACK[j][0], dy = BACK[j + 1][1] - BACK[j][1], l = Math.hypot(dx, dy), o = ((i * 7) % 5 - 2) * 3; c.beginPath(); c.moveTo(ax - dy / l * o, ay + dx / l * o); c.lineTo(ax - dy / l * o + dx / l * 9, ay + dx / l * o + dy / l * 9); c.stroke(); }
    // gravarna: ett kors för var fjärde
    var gn = Math.min(60, Math.round(F.summa(G).dod / 4)); c.strokeStyle = '#efe6cf'; c.lineWidth = 1.6; for (i = 0; i < gn; i++) { var gx = GRAV.x + 10 + (i % 10) * 11, gy = GRAV.y + 12 + Math.floor(i / 10) * 16.5; c.beginPath(); c.moveTo(gx, gy - 5); c.lineTo(gx, gy + 5); c.moveTo(gx - 3.5, gy - 2); c.lineTo(gx + 3.5, gy - 2); c.stroke(); }
    // sjukhuset
    [[-22, -12], [10, -12], [-6, 12]].forEach(function (o) { talt(c, SJUKHUS.x + o[0], SJUKHUS.y + o[1], 30, 18, '#e6dcc0'); }); c.strokeStyle = '#3a2a1c'; c.lineWidth = 2; c.beginPath(); c.moveTo(SJUKHUS.x + 30, SJUKHUS.y - 6); c.lineTo(SJUKHUS.x + 30, SJUKHUS.y - 34); c.stroke(); c.fillStyle = '#e8c83a'; c.fillRect(SJUKHUS.x + 30, SJUKHUS.y - 34, 15, 10);
    // kompanierna
    G.komp.forEach(function (k) {
      var p = pos(k), g = gammal(k), andel = (F.sjuka(k) + k.dod * 0.5) / F.STORLEK, farg = andel > 0.2 ? '#d9b56a' : andel > 0.08 ? '#e2cf96' : '#ece4cc', q;
      if (g) { c.fillStyle = 'rgba(204,190,150,.4)'; for (q = 0; q < 8; q++) c.fillRect(g.x - 41.5 + (q % 4) * 22, g.y - 15 + Math.floor(q / 4) * 18, 17, 12); }
      for (q = 0; q < 8; q++) talt(c, p.x - 33 + (q % 4) * 22, p.y - 9 + Math.floor(q / 4) * 18, 17, 12, q < Math.round(andel * 16) ? '#c99a4a' : farg);
      eld(c, p.x + 48, p.y, 4.2, t); filtar(c, k, p);
      if (k.kokad) { eld(c, p.x - 50, p.y + 2, 4.6, t + 2); c.fillStyle = '#2a2420'; c.beginPath(); c.arc(p.x - 50, p.y + 2, 6.5, 0, 7); c.fill(); c.fillStyle = '#9ab4b8'; c.beginPath(); c.arc(p.x - 50, p.y + 2, 4, 0, 7); c.fill(); rok(c, p.x - 50, p.y - 3, t + k.id, 0.6); }
    });
    // köket
    eld(c, KOK.x - 14, KOK.y + 17, 4, t); eld(c, KOK.x + 10, KOK.y + 18, 4, t); rok(c, KOK.x - 2, KOK.y + 12, t, 0.8);
    // vakterna vid vattnet
    ['brunnen', 'lagunen'].forEach(function (v) { if (!G.stangd[v]) return; var P = PLATS[v]; [[-22, -16], [22, -16]].forEach(function (o) { c.fillStyle = 'rgba(20,16,8,.3)'; c.beginPath(); c.ellipse(P.x + o[0] + 2, P.y + o[1] + 3, 6, 4, 0, 0, 7); c.fill(); c.fillStyle = '#2c4a9a'; c.beginPath(); c.ellipse(P.x + o[0], P.y + o[1], 5, 6.5, 0, 0, 7); c.fill(); c.fillStyle = '#b3261e'; c.beginPath(); c.arc(P.x + o[0], P.y + o[1], 3.2, 0, 7); c.fill(); }); c.strokeStyle = '#d8d8d8'; c.lineWidth = 1.8; c.beginPath(); c.moveTo(P.x - 22, P.y - 16); c.lineTo(P.x + 6, P.y - 30); c.moveTo(P.x + 22, P.y - 16); c.lineTo(P.x - 6, P.y - 30); c.stroke(); });
    // vattenbärarna och bårarna
    if (nattFas === 0) G.komp.forEach(function (k) { if (k.frisk > 0) { vattenbarare(c, k, t); bar(c, k, t); } });
    // linjer från undersökta kompanier till deras vatten
    G.komp.forEach(function (k) { if (!k.sett) return; var v = F.hamtar(G, k), s = vag(k); c.strokeStyle = PF[v]; c.globalAlpha = vald && vald.typ === 'plats' && vald.id !== v ? 0.25 : 0.85; c.lineWidth = 3.2; c.setLineDash([10, 8]); c.beginPath(); c.moveTo(s.ax, s.ay); c.quadraticCurveTo(s.kx, s.ky, s.bx, s.by); c.stroke(); c.setLineDash([]); c.globalAlpha = 1; });
    // natten: mörker, och eldarna som lyser
    if (natt > 0.01) { c.fillStyle = 'rgba(8,12,34,' + 0.72 * natt + ')'; c.fillRect(0, 0, 1000, 1000); c.globalCompositeOperation = 'lighter'; G.komp.forEach(function (k) { var p = pos(k); U.glod(c, p.x + 48, p.y, 46, '255,170,80', 0.5 * natt); }); U.glod(c, KOK.x, KOK.y + 18, 60, '255,170,80', 0.5 * natt); c.globalCompositeOperation = 'source-over'; }
    // dimman över sänkan: tunn om dagen, och om natten ligger den vit över det mörka
    var da = 0.09 + 0.17 * natt; DIMMA.forEach(function (d, n) { U.glod(c, d[0] + Math.sin(t * 0.11 + n * 1.7) * 34, d[1] + Math.cos(t * 0.08 + n) * 16, 96 + (n % 3) * 26, '228,236,238', da * (0.75 + 0.25 * Math.sin(t * 0.2 + n))); });
    c.restore();
    // skyltar i skärmens egen skala, så att de går att läsa på en telefon
    c.textAlign = 'center'; c.textBaseline = 'middle';
    var liten = sida < 500, fs = liten ? 10.5 : 13;
    F.KALLOR.forEach(function (v) {
      var P = PLATS[v], namn = liten ? { vadet: 'The ford', brunnen: 'The well', lagunen: 'The lagoon' }[v] : F.VATTEN[v].namn; c.font = 'italic ' + fs + 'px Georgia, serif'; var b = c.measureText(namn).width + 18 + (G.stangd[v] ? 12 : 0), x = U.klam(X(P.x), kx + b / 2 + 3, kx + sida - b / 2 - 3), y = Y(P.y) + (v === 'lagunen' ? (liten ? 22 : 34) : (liten ? 15 : 22));
      c.fillStyle = 'rgba(16,22,26,.78)'; U.rund(c, x - b / 2, y - 8, b, 16, 8); c.fill(); c.fillStyle = PF[v]; c.beginPath(); c.arc(x - b / 2 + 8, y, 3, 0, 7); c.fill(); c.fillStyle = '#f2ead4'; c.fillText(namn, x + 4 - (G.stangd[v] ? 6 : 0), y + 0.5);
      if (G.stangd[v]) { c.fillStyle = '#ffb090'; c.font = 'bold ' + fs + 'px Georgia, serif'; c.fillText('✕', x + b / 2 - 9, y); }
    });
    c.font = 'italic ' + (liten ? 9.5 : 12) + 'px Georgia, serif'; c.fillStyle = 'rgba(244,236,214,.85)';
    [['Hospital', SJUKHUS.x, SJUKHUS.y - 40], ['The hollow', 915, 640], ['The high ground', 268, 318]].forEach(function (s) { c.strokeStyle = 'rgba(20,16,8,.7)'; c.lineWidth = 3; c.strokeText(s[0], X(s[1]), Y(s[2])); c.fillText(s[0], X(s[1]), Y(s[2])); });
    G.komp.forEach(function (k) {
      var p = pos(k), x = X(p.x + 4), y = Y(p.y) - (liten ? 15 : 24), nr = String(k.id), b1 = liten ? 17 : 21, hh = liten ? 15 : 18;
      c.font = 'bold ' + (liten ? 11 : 13) + 'px Georgia, serif'; var sj = Math.round(F.sjuka(k)), b2 = sj ? c.measureText(String(sj)).width + 10 : 0, tot = b1 + (sj ? b2 + 2 : 0), x0 = x - tot / 2;
      c.fillStyle = k.sett ? PF[k.vatten] : '#22304c'; U.rund(c, x0, y - hh / 2, b1, hh, 4); c.fill(); c.fillStyle = k.sett ? '#14202a' : '#f2ead4'; c.fillText(nr, x0 + b1 / 2, y + 0.5);
      if (sj) { c.fillStyle = sj >= 15 ? '#c8402c' : sj >= 6 ? '#e08a2c' : '#e2c24a'; U.rund(c, x0 + b1 + 2, y - hh / 2, b2, hh, 4); c.fill(); c.fillStyle = sj >= 15 ? '#fff' : '#22180c'; c.fillText(String(sj), x0 + b1 + 2 + b2 / 2, y + 0.5); }
      var ny = Math.round(k.nya); if (ny && nattFas === 0 && G.dag > 1) { c.font = 'bold ' + (liten ? 10 : 12) + 'px Georgia, serif'; c.fillStyle = '#ffb090'; c.strokeStyle = 'rgba(20,16,8,.8)'; c.lineWidth = 3; c.strokeText('+' + ny, x0 + tot + 10, y); c.fillText('+' + ny, x0 + tot + 10, y); }
      // tecknen för det som Gómez såg här, och en bit bark för den som har fått kinabark
      var sy = k.sett ? k.sett.symtom : [], nn = sy.length + (k.kina ? 1 : 0); if (!nn) return;
      var is = liten ? 4.6 : 5.6, steg = is * 2 + 5, bb = nn * steg + 5, yy = Y(p.y) + (liten ? 19 : 28) + (((k.sett && (k.sett.filt || k.sett.lan)) || k.lan) ? (liten ? 5 : 8) : 0), xx = x - bb / 2;
      c.fillStyle = 'rgba(16,22,26,.8)'; U.rund(c, xx, yy - is - 3, bb, is * 2 + 6, is + 3); c.fill();
      sy.forEach(function (d, n) { tecken(c, d, xx + 2.5 + steg / 2 + n * steg, yy, is); });
      if (k.kina) { var bx = xx + 2.5 + steg / 2 + sy.length * steg; c.fillStyle = '#a8703c'; U.rund(c, bx - is * 0.8, yy - is * 0.7, is * 1.6, is * 1.4, 2); c.fill(); c.strokeStyle = '#5a3a1c'; c.lineWidth = 1; c.beginPath(); c.moveTo(bx - is * 0.8, yy); c.lineTo(bx + is * 0.8, yy); c.stroke(); }
    });
    // det som är valt
    var vp = valdPos(); if (vp) { c.strokeStyle = '#fff2c4'; c.lineWidth = 2; c.setLineDash([6, 5]); c.lineDashOffset = -t * 14; c.beginPath(); c.arc(X(vp.x), Y(vp.y), Math.max(20, vp.r * sk * 0.95), 0, 7); c.stroke(); c.setLineDash([]); }
    if (natt > 0.5) { c.fillStyle = 'rgba(230,236,255,' + (natt - 0.5) * 1.6 + ')'; c.font = 'italic ' + (liten ? 17 : 22) + 'px Georgia, serif'; c.fillText('The night between day ' + G.dag + (nattFas === 2 ? ' …' : ' and day ' + (G.dag + 1)), kx + sida / 2, ky + sida / 2); }
    c.strokeStyle = '#6b5330'; c.lineWidth = 1; c.strokeRect(kx + 0.5, ky + 0.5, sida - 1, sida - 1);
  }
  var def = {
    id: 'febrar', titel: 'The fevers',
    intro: ['April 1867. The cholera came first to the camp at Paso Pucú, but it is not alone. People fall ill in three different ways, and the field surgeons call everything fever.', 'Capitana Gómez has a doctor\'s book, twelve companies and two working parties a day. Each disease has its own way into the camp, and whoever cures the wrong disease in the wrong company has wasted a day.', 'Whoever manages this has taught the camp to carry its sick. In the battles afterwards the first unit that breaks is carried to the field hospital, and it comes back.'],
    hjalp: ['Tap a company and let Gómez examine it. Then you learn the symptoms and how they live. She has time for ' + (tek.hygien ? 'four' : 'three') + ' companies a day.', 'Look up the symptoms in the doctor\'s book. Then look for what the sick have in common: the water, the ground or the blankets.', 'You have two working parties a day: post a guard at a water source, move tents or boil clothes. Deal also with those who live the same way but have not yet had time to fall ill.', 'See where the tents stand, and where the water carriers go.'],
    init: function (m) {
      M = m;
      if (!panel) { panel = document.createElement('div'); panel.className = 'fe-panel'; panel.setAttribute('data-pilar', ''); panel.innerHTML = '<div class="fe-rull"></div><div class="fe-fot"></div>'; M.el.appendChild(panel); rull = panel.firstChild; fot = panel.lastChild;
        panel.addEventListener('click', function (ev) { var b = ev.target.closest('button[data-a]'); if (!b || b.disabled) return; M.ljud.start(); gor(b.getAttribute('data-a'), b.getAttribute('data-m')); }); }
      nyttSpel(); plats(M); panelen();
    },
    storlek: function (m) { if (panel) { plats(m); } },
    borja: function () { panelen(); },
    steg: function (m, dt) {
      if (nattFas === 1) { natt = Math.min(1, natt + dt / 0.9); if (natt >= 1) morgon(); }
      else if (nattFas === 2) { natt = Math.max(0, natt - dt / 1.1); if (natt <= 0) { nattFas = 0; } }
    },
    efterSteg: function (m, dt) { natt = Math.max(0, natt - dt / 1.1); },
    rita: rita,
    ner: function (m, p) {
      if (nattFas) return; var wx = (p.x - kx) / sk, wy = (p.y - ky) / sk; if (wx < 0 || wy < 0 || wx > 1000 || wy > 1000) return;
      var b = null, bd = 1e9, minr = 24 / sk; mal().forEach(function (o) { var d = Math.hypot(o.x - wx, o.y - wy); if (d < Math.max(o.r, minr) && d < bd) { bd = d; b = o; } });
      vald = b ? { typ: b.typ, id: b.id } : null; bok = false; if (b) M.ljud.klick(); ban = ''; panelen();
    }      // ingen tangent för nästa morgon: ett Enter för mycket kostade ett dygn och flera liv
  };
  var S = Mo.scen(def, opt);
  if (Mo.TEST && Mo._test) { Mo._test.G = function () { return G; }; Mo._test.gor = gor; Mo._test.tryck = function (wx, wy) { def.ner(M, { x: kx + wx * sk, y: ky + wy * sk }); }; Mo._test.F = F; Mo._test.pos = pos; Mo._test.natt = function () { return natt; }; Mo._test.skarm = function (wx, wy) { return [kx + wx * sk, ky + wy * sk]; }; Mo._test.PLATS = PLATS; }
  return S;
};
})();
