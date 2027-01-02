/* Fälttåget – det som finns kvar (ft_kvar.js). Mätaren som bara kan stiga, målad som ett vagntåg på väg genom skymningen.
   Varje sak spelaren har fått undan är ett sällskap eller en kärra i tåget (K.kvar i ft_krig.js), så det blir längre ju mer som räddas.
   FT.Kvar.ruta(kv, o)        html: duken och de tre raderna
   FT.Kvar.borja(rot, kv, o)  börjar måla i duken som ruta gav. o: { gryning, by, nya: { id: antal } } */
(function () {
'use strict';
var FT = window.FT, KV = FT.Kvar = {};
var BREDD = { grupp: 62, karra: 84, kistor: 84, press: 88, rost: 30, lykta: 22 };
function lugnt() { return /[?&]test=1/.test(location.search) || !!(FT.Mo && FT.Mo.lugnt && FT.Mo.lugnt()); }
function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

// ═════════ Raderna ═════════
KV.ruta = function (kv, o) {
  o = o || {}; var R = FT.Krig.KVARRAD, h = '<div class="kv"><canvas class="kv-duk" role="img" aria-label="Una caravana de carretas al anochecer: lo que has puesto a salvo hasta ahora"></canvas>' + (o.utanRader ? '' : '<div class="kv-rader">');
  if (!o.utanRader) {
    Object.keys(R).forEach(function (r) { var n = kv[r], p = '', i; for (i = 0; i < 5; i++) p += '<i class="' + (i < n ? 'pa' : '') + '"></i>'; h += '<div class="kv-rad"><span>' + esc(R[r]) + '</span><span class="kv-p" aria-hidden="true">' + p + '</span><b>' + n + '</b></div>'; });
    h += '</div>';
  }
  return h + '</div>';
};
KV.lista = function (kv) { return kv.lista.length ? '<ul>' + kv.lista.map(function (k) { return '<li>' + esc(k.text) + ' <b>+' + k.n + '</b></li>'; }).join('') + '</ul>' : ''; };

// ═════════ Målningen ═════════
function bl(a, b, k) { return 'rgb(' + [0, 1, 2].map(function (i) { return Math.round(a[i] + (b[i] - a[i]) * k); }).join(',') + ')'; }
function cirkel(c, x, y, r) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
function linje(c, x0, y0, x1, y1) { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); }
// En gående människa, 18 hög, fötterna i 0,0. typ: bylte på huvudet, käpp, hatt, papper, lykta, liten
function manniska(c, x, t, o) {
  var f = Math.sin(t * 5.2 + x * 0.7), s = o.skala || 1; c.save(); c.translate(x, Math.abs(f) * -0.5); c.scale(s, s);
  c.strokeStyle = c.fillStyle; c.lineCap = 'round'; c.lineWidth = 1.7;
  if (o.kjol) { c.beginPath(); c.moveTo(-1.8, -11); c.lineTo(1.8, -11); c.lineTo(3.6 + f * 0.5, -1); c.lineTo(-3.4 + f * 0.5, -1); c.closePath(); c.fill(); linje(c, f * 1.6, -1.4, f * 2, 0); linje(c, -f * 1.6, -1.4, -f * 2, 0); }
  else { linje(c, 0, -7, f * 3, 0); linje(c, 0, -7, -f * 3, 0); }
  c.beginPath(); c.moveTo(-2, -13.6); c.lineTo(2, -13.6); c.lineTo(2.1, -6.6); c.lineTo(-2.1, -6.6); c.closePath(); c.fill(); cirkel(c, 0.4, -15.9, 2.1);
  c.lineWidth = 1.3;
  if (o.hatt) { c.beginPath(); c.ellipse(0.4, -17, 4, 1.1, 0, 0, 7); c.fill(); c.fillRect(-1.3, -19.2, 3.4, 2.4); }
  if (o.bylte) { c.beginPath(); c.ellipse(0.2, -20, 4.4, 2.7, 0, 0, 7); c.fill(); linje(c, 1.4, -12.6, 3.4, -18); }
  else if (o.kapp) { linje(c, 1.6, -12, 4.6, -8); linje(c, 4.8, -11, 5.4 + f, 0); }
  else if (o.papper) { linje(c, 1.4, -12, 4.8, -10.4); c.fillStyle = '#f4ead0'; c.save(); c.translate(5.6, -11.2); c.rotate(-0.25 + f * 0.05); c.fillRect(-1, -3, 5, 6); c.fillRect(0.2, -3.8, 5, 6); c.restore(); }
  else if (o.lykta) { linje(c, 1.4, -12, 5.4, -10); linje(c, 5.4, -10, 5.4, -7.6); c.fillStyle = '#ffdf8e'; c.fillRect(4.3, -7.8, 2.4, 3.4); }
  else linje(c, 1.2, -12, 2.6 - f * 1.6, -7.4);
  c.restore();
}
function oxe(c, x, y, t, fas) {
  c.strokeStyle = c.fillStyle; c.lineWidth = 2; c.lineCap = 'round'; [[-7, 0], [-4.6, 2], [4.6, 1], [7, 3]].forEach(function (b) { var f = Math.sin(t * 4 + b[1] + fas); linje(c, x + b[0], y - 7, x + b[0] + f * 1.9, y); });
  c.beginPath(); c.ellipse(x, y - 10, 10.4, 4.8, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(x + 6, y - 13, 4.4, 3, -0.3, 0, 7); c.fill();
  c.beginPath(); c.moveTo(x + 9, y - 13.4); c.lineTo(x + 15.6, y - 11.4); c.lineTo(x + 15, y - 8.4); c.lineTo(x + 9.6, y - 8.4); c.closePath(); c.fill();
  c.lineWidth = 1.2; c.beginPath(); c.moveTo(x + 11, y - 13); c.quadraticCurveTo(x + 10.6, y - 17.4, x + 14.4, y - 18); c.stroke(); linje(c, x - 10, y - 11, x - 12, y - 5);
}
// Oxkärran: höga hjul, flak, och lasten ovanpå
function karra(c, x, t, last) {
  var g = Math.sin(t * 2.3 + x) * 0.5; oxe(c, x + 58, -1.4, t, 0); oxe(c, x + 62, 0.6, t, 1.6);
  c.lineWidth = 2; linje(c, x + 30, -10, x + 66, -11.4);
  c.save(); c.translate(0, g);
  c.fillRect(x + 1, -13, 34, 3);
  if (last === 'karra') { c.beginPath(); c.moveTo(x + 5, -13); c.bezierCurveTo(x + 4, -33, x + 32, -33, x + 31, -13); c.closePath(); c.fill(); c.fillStyle = 'rgba(255,214,140,0.5)'; c.beginPath(); c.moveTo(x + 2.6, -13); c.bezierCurveTo(x + 2, -25, x + 9, -28, x + 10, -28); c.lineTo(x + 10, -13); c.closePath(); c.fill(); }
  else if (last === 'kistor') { [[3, -21, 13, 8], [17, -22, 15, 9], [8, -30, 15, 8]].forEach(function (k) { c.fillRect(x + k[0], k[1], k[2], k[3]); }); c.fillStyle = 'rgba(244,222,168,0.8)'; [[8, -18], [23, -18.6], [14, -27]].forEach(function (k) { c.fillRect(x + k[0], k[1], 3.6, 2.6); }); }
  else { c.fillRect(x + 7, -33, 3, 20); c.fillRect(x + 25, -33, 3, 20); c.beginPath(); c.moveTo(x + 5, -31.6); c.quadraticCurveTo(x + 17.5, -45, x + 30, -31.6); c.lineTo(x + 26, -31); c.quadraticCurveTo(x + 17.5, -39, x + 9, -31); c.closePath(); c.fill(); c.fillRect(x + 16, -37, 3, 11); c.fillRect(x + 10, -27, 15, 2.6); c.fillRect(x + 4, -19, 27, 3); c.lineWidth = 1.8; linje(c, x + 18, -31, x + 34, -34.6); cirkel(c, x + 34.4, -34.8, 1.7); c.fillStyle = '#f4ead0'; c.fillRect(x + 11, -21.4, 13, 2); }
  c.restore();
  c.lineWidth = 1.9; c.beginPath(); c.arc(x + 17, -9, 9, 0, 7); c.stroke(); c.lineWidth = 1; for (var i = 0; i < 4; i++) { var v = i * 0.785 + t * 1.5; linje(c, x + 17 - Math.cos(v) * 9, -9 - Math.sin(v) * 9, x + 17 + Math.cos(v) * 9, -9 + Math.sin(v) * 9); }
}
function palm(c, x, y, h) {
  c.lineWidth = Math.max(1, h * 0.05); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + h * 0.04, y - h * 0.5, x, y - h); c.stroke();
  for (var i = 0; i < 9; i++) { var v = Math.PI * (1.05 + i * 0.1125), r = h * 0.3; c.beginPath(); c.moveTo(x, y - h); c.quadraticCurveTo(x + Math.cos(v) * r * 0.7, y - h + Math.sin(v) * r * 0.9, x + Math.cos(v) * r, y - h + Math.sin(v) * r * 0.55 + r * 0.16); c.stroke(); }
}
// Ett sällskap ser inte ut som nästa: vilka som går där beror på platsen i tåget
var GRUPPER = [[{ kjol: 1, bylte: 1 }, { kjol: 1 }, { skala: 0.7 }, { hatt: 1, kapp: 1 }], [{ hatt: 1, kapp: 1 }, { kjol: 1, bylte: 1 }, { kjol: 1, bylte: 1 }], [{ kjol: 1 }, { skala: 0.66 }, { skala: 0.76, kjol: 1 }, { kjol: 1, bylte: 1 }]];
function sak(c, s, x, t, nr) {
  if (s === 'grupp') GRUPPER[nr % GRUPPER.length].forEach(function (m, i) { manniska(c, x + 8 + i * 14, t, m); });
  else if (s === 'rost') manniska(c, x + 11, t, nr % 2 ? { papper: 1 } : { papper: 1, hatt: 1 });
  else if (s === 'lykta') manniska(c, x + 8, t, { lykta: 1, hatt: 1 });
  else karra(c, x, t, s);
}
function saker(kv, nya) {
  var l = []; kv.lista.forEach(function (k) { var n = k.bild === 'press' || k.bild === 'rost' ? 1 : k.bild === 'karra' && k.id === 'sjukhuset' ? 2 : k.n, ny = nya ? nya[k.id] || 0 : 0; for (var i = 0; i < n; i++) l.push({ s: k.bild, ny: ny > 0 && i >= n - ny }); });
  return l;
}

KV.borja = function (rot, kv, o) {
  o = o || {}; var duk = rot && rot.querySelector('canvas.kv-duk'); if (!duk) return; var c = duk.getContext('2d'), still = lugnt(), t0 = performance.now(), alla = saker(kv, o.nya), bak = null, B = 0, H = 0, D = 1;
  // raderna i tåget: så många åsar som behövs för att ingen ska bli för liten
  function lagg() {
    var tot = BREDD.lykta; alla.forEach(function (a) { tot += BREDD[a.s]; });
    var rader = Math.max(1, Math.min(3, Math.ceil(tot * 0.62 / (B - 24)))), per = tot / rader, ut = [], nu = [{ s: 'lykta' }], w = BREDD.lykta;
    alla.forEach(function (a) { if (w + BREDD[a.s] / 2 > per && ut.length < rader - 1) { ut.push({ l: nu, w: w }); nu = []; w = 0; } nu.push(a); w += BREDD[a.s]; }); ut.push({ l: nu, w: w }); return ut;
  }
  function mark(x, djup) { return Math.sin(x * 0.012 + djup * 2.1) * 3 + Math.sin(x * 0.031 + djup) * 1.4; }
  function bakgrund(antal) {      // det som står stilla målas en gång
    bak = document.createElement('canvas'); bak.width = duk.width; bak.height = duk.height; var b = bak.getContext('2d'); b.scale(D, D);
    var g = b.createLinearGradient(0, 0, 0, H * 0.86), F = o.gryning ? [[0, '#33506f'], [0.42, '#93869a'], [0.72, '#eeb27c'], [1, '#ffe7b2']] : [[0, '#141b33'], [0.45, '#43344f'], [0.76, '#a65d3f'], [1, '#efa75a']]; F.forEach(function (x) { g.addColorStop(x[0], x[1]); }); b.fillStyle = g; b.fillRect(0, 0, B, H);
    var i, r = 7; function slump() { r = (r * 16807) % 2147483647; return r / 2147483647; }
    if (!o.gryning) for (i = 0; i < 46; i++) { b.fillStyle = 'rgba(255,244,214,' + (0.25 + slump() * 0.6) + ')'; b.fillRect(slump() * B, slump() * H * 0.42, 1.1, 1.1); }
    else { b.fillStyle = 'rgba(255,240,200,0.9)'; cirkel(b, B * 0.74, H * 0.6, 9); }
    var KULLE = [[0.56, 15], [0.66, 10]]; function kulle(n, x) { return H * KULLE[n][0] - Math.sin(x * 0.011 + n * 2.4) * KULLE[n][1] - Math.sin(x * 0.027 + n) * KULLE[n][1] * 0.4; }
    KULLE.forEach(function (k, n) { b.fillStyle = o.gryning ? ['#8a7284', '#5d4c58'][n] : ['#4a3340', '#2e212c'][n]; b.beginPath(); b.moveTo(0, H); for (i = 0; i <= B + 8; i += 8) b.lineTo(i, kulle(n, i)); b.lineTo(B, H); b.closePath(); b.fill(); });
    b.strokeStyle = o.gryning ? '#5d4c58' : '#2e212c'; for (i = 0; i < 7; i++) { var px = (i + 0.3 + slump() * 0.4) * B / 7; palm(b, px, H * 0.69, 14 + slump() * 10); }
    if (o.by) {      // byn på andra sidan, med lika många ljus som det finns folk till
      var bn = antal > 1 ? 0 : 1, bx = B * 0.6, sk = antal > 1 ? 0.85 : 1, hus = [0, 19, 36, 62, 79, 98], ljus = Math.min(12, kv.folk * 2);
      hus.concat([50]).forEach(function (h, k) { var x = bx + h * sk, y = kulle(bn, x + 7) + 2, hh = 8 + (k * 5) % 4; b.save(); b.translate(x, y); b.scale(sk, sk); b.fillStyle = '#3b2c30';
        if (k === 6) { b.fillRect(0, -25, 8, 29); b.beginPath(); b.moveTo(-1, -25); b.lineTo(4, -34); b.lineTo(9, -25); b.closePath(); b.fill(); }
        else { b.fillRect(0, -hh, 14, hh + 4); b.beginPath(); b.moveTo(-2.4, -hh); b.lineTo(7, -hh - 6); b.lineTo(16.4, -hh); b.closePath(); b.fill(); b.fillStyle = '#ffe08a'; if (k < ljus) b.fillRect(3, -5.6, 2.6, 3.4); if (k + 6 < ljus) b.fillRect(8.8, -5.6, 2.6, 3.4); }
        b.restore(); });
    }
  }
  var rader = null;
  function matt() {
    var b = Math.round(duk.clientWidth), h; if (!b || b === B) return !!B; B = b; D = Math.min(2, window.devicePixelRatio || 1); rader = lagg(); var n = rader.length; h = (n === 1 ? 128 : n === 2 ? 158 : 184) + (B > 560 ? 14 : 0);
    H = h; duk.style.height = H + 'px'; duk.width = Math.round(B * D); duk.height = Math.round(H * D);
    rader.forEach(function (r, i) { var fram = n - 1 - i; r.djup = fram; r.skala = Math.min(1.12, (B - 24) / r.w) * (1 - fram * 0.12); r.y = H - 15 - fram * 36; r.farg = o.gryning ? bl([34, 26, 24], [92, 74, 82], fram * 0.42) : bl([18, 13, 11], [52, 36, 42], fram * 0.42); r.x = (B - r.w * r.skala) / 2; });
    rader.reverse().sort(function (a, b2) { return b2.djup - a.djup; }); bakgrund(n); return true;
  }
  function bild(nu) {
    if (!duk.isConnected) return; var synlig = duk.offsetParent !== null; if (synlig && matt()) {
      var t = still ? 0.6 : (nu - t0) / 1000; c.setTransform(D, 0, 0, D, 0, 0); c.drawImage(bak, 0, 0, B, H);
      rader.forEach(function (r) {
        var i, x, kx; c.fillStyle = r.farg; c.beginPath(); c.moveTo(0, H); for (i = 0; i <= B + 6; i += 6) c.lineTo(i, r.y + mark(i, r.djup)); c.lineTo(B, H); c.closePath(); c.fill();
        c.strokeStyle = 'rgba(255,190,120,' + (o.gryning ? 0.45 : 0.26) + ')'; c.lineWidth = 1; c.beginPath(); for (i = 0; i <= B + 6; i += 6) c.lineTo(i, r.y + mark(i, r.djup)); c.stroke();
        if (r.djup === 0) for (i = 0; i < 16; i++) { kx = ((i * 61 + 30 - t * 9) % (B + 40) + B + 40) % (B + 40) - 20; c.strokeStyle = r.farg; c.lineWidth = 1.2; for (x = -2; x <= 2; x++) linje(c, kx, r.y + mark(kx, 0) + 1, kx + x * 1.7, r.y + mark(kx, 0) - 4 - (i % 3)); }      // grässtrån i vägkanten glider förbi
        x = r.x + r.w * r.skala; r.l.forEach(function (a, nr) {
          var w = BREDD[a.s] * r.skala; x -= w; var in0 = a.ny && !still ? Math.max(0, 1 - t / 1.8) : 0, X = x - in0 * in0 * (B * 0.7), y = r.y + mark(X + w / 2, r.djup) + 1;
          if (a.s === 'lykta' || a.ny || a.s === 'karra') { var lx = X + (a.s === 'lykta' ? 13 : a.s === 'karra' ? 7 : BREDD[a.s] / 2) * r.skala, gr = (a.ny ? 40 : a.s === 'lykta' ? 30 : 16) * (1 + 0.06 * Math.sin(t * 7 + nr)), g = c.createRadialGradient(lx, y - 9 * r.skala, 1, lx, y - 9 * r.skala, gr); g.addColorStop(0, 'rgba(255,205,110,' + (a.ny ? 0.5 : 0.42) + ')'); g.addColorStop(1, 'rgba(255,180,80,0)'); c.fillStyle = g; c.fillRect(lx - gr, y - 9 * r.skala - gr, gr * 2, gr * 2); }
          c.save(); c.translate(X, y); c.scale(r.skala, r.skala); c.fillStyle = r.djup ? r.farg : '#0d0907'; sak(c, a.s, 0, t, nr + r.djup * 2); c.restore();
        });
      });
      if (!alla.length) { c.fillStyle = 'rgba(255,232,190,0.85)'; c.font = 'italic 14px Georgia, serif'; c.textAlign = 'center'; c.fillText('El camino todavía está vacío.', B / 2, 26); }
      if (still) return;
    }
    requestAnimationFrame(bild);
  }
  requestAnimationFrame(bild);
};
KV._test = { saker: saker };
})();
