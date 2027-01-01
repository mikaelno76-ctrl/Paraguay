/* Fälttåget – det dolda slutet (ft_tavlan.js). Det tomma klassrummet efter tre krig.

   Spelaren får svampen och kritan, suddar och ritar vad hon vill. Sedan läser lärarens röst talet.
   Teckningen sparas (falttag_tavlan_v1), och nästa gång spelet startas står den kvar på tavlan. */
(function () {
'use strict';
var FT = window.FT, Mo = FT.Mo, U = Mo.U, NYCKEL = 'falttag_tavlan_v1', BB = 960, BH = 600;
function sparad() { try { return localStorage.getItem(NYCKEL); } catch (e) { return null; } }
// kritan och svampen hörs så länge handen rör sig, drag för drag
function hors(M, k, s) { var S = M.s, L = M.ljud; if (!L.start()) return; if (!S.hand || S.handAc !== L.ac()) { S.hand = window.LJUD.hand(L.ac(), L.ut()); S.handAc = L.ac(); S.hand.vol = 0.16; S.hand.svampvol = 0.15; } S.hand.lage(k, s); }
function krita(c, x1, y1, x2, y2, w, r) {          // ett kritstreck: flera tunna, lite ojämna linjer
  c.lineCap = 'round';
  for (var i = 0; i < 3; i++) { c.strokeStyle = 'rgba(244,241,231,' + (0.34 + 0.3 * r()) + ')'; c.lineWidth = w * (0.5 + 0.5 * r()); c.beginPath(); c.moveTo(x1 + (r() - 0.5) * w * 0.5, y1 + (r() - 0.5) * w * 0.5); c.lineTo(x2 + (r() - 0.5) * w * 0.5, y2 + (r() - 0.5) * w * 0.5); c.stroke(); }
}
function svamp(c, x1, y1, x2, y2, w) { c.lineCap = 'round'; c.strokeStyle = 'rgba(38,58,50,0.82)'; c.lineWidth = w; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); c.strokeStyle = 'rgba(200,205,195,0.05)'; c.lineWidth = w * 0.9; c.stroke(); }
function grund(c, r) {                               // det som står kvar på tavlan från lektionen: en station, ett årtal, och räknestreck
  c.fillStyle = '#263a32'; c.fillRect(0, 0, BB, BH);
  for (var i = 0; i < 900; i++) { c.fillStyle = 'rgba(255,255,255,' + 0.02 * r() + ')'; c.fillRect(r() * BB, r() * BH, 30 + r() * 80, 1 + r() * 3); }
  function L(a, b, d, e) { krita(c, a, b, d, e, 5, r); }
  L(300, 420, 660, 420); L(330, 420, 330, 250); L(630, 420, 630, 250); L(330, 250, 630, 250); L(300, 250, 480, 170); L(480, 170, 660, 250);
  for (i = 0; i < 4; i++) { var x = 370 + i * 62; L(x, 420, x, 330); L(x + 36, 420, x + 36, 330); L(x, 330, x + 18, 312); L(x + 18, 312, x + 36, 330); }
  L(250, 420, 250, 200); L(300, 420, 300, 240); L(250, 200, 275, 160); L(275, 160, 300, 200); L(660, 420, 660, 240); L(710, 420, 710, 200); L(660, 200, 685, 160); L(685, 160, 710, 200);
  L(180, 456, 780, 456);
  c.font = 'italic 54px Georgia, serif'; c.fillStyle = 'rgba(244,241,231,0.8)'; c.textAlign = 'center'; c.fillText('1864 – 1870', 480, 110);
  for (i = 0; i < 14; i++) { var tx = 90 + Math.floor(i / 5) * 46 + (i % 5) * 7; if (i % 5 < 4) L(tx, 520, tx + 1, 562); else L(tx - 30, 548, tx + 4, 532); }
}
var DEF = {
  id: 'dolt', titel: 'The classroom', igen: false,
  intro: ['The classroom is empty. The desks are still there, and on the board is what was left of the lesson.', 'On the ledge under the board lie a piece of chalk and a sponge. Nobody tells you what to do with them.'],
  hjalp: ['Drag across the board to draw or rub out. Choose chalk or sponge at the bottom.', 'When you are finished you put down the chalk. The drawing stays until next time.'],
  init: function (M) {
    var S = M.s = { duk: U.duk(BB, BH), verktyg: 'krita', sist: null, ritat: 0, r: U.rng(1870) }, c = S.duk.getContext('2d'), gammal = sparad();
    grund(c, S.r);
    if (gammal) { var im = new Image(); im.onload = function () { c.drawImage(im, 0, 0, BB, BH); }; im.src = gammal; }
    function knappar() { M.dom('<div class="mo-kn" style="justify-content:center;margin:0"><button class="mo-b' + (S.verktyg === 'krita' ? ' gron' : '') + '" data-t="krita">The chalk</button><button class="mo-b' + (S.verktyg === 'svamp' ? ' gron' : '') + '" data-t="svamp">The sponge</button><button class="mo-b" data-t="klar">Put down the chalk ›</button></div>'); }
    S.knappar = knappar;
    if (!M.under._tav) { M.under._tav = true; M.under.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-t]'), S = M.s; if (!b || M.paus) return; var t = b.getAttribute('data-t'); M.ljud.start(); M.ljud.klick();
      if (t === 'klar') { try { localStorage.setItem(NYCKEL, S.duk.toDataURL('image/jpeg', 0.72)); } catch (e) {} M.klar({ grad: null, rubrik: 'The board', rader: ['You put the chalk on the ledge. What you have drawn stays.'], igen: false, knapp: 'Listen ›', vanta: 300, data: { ritat: S.ritat } }); }
      else { S.verktyg = t; knappar(); }
    }); }
    M.dom('');
  },
  borja: function (M) { M.s.knappar(); },
  ner: function (M, p) { var S = M.s, q = DEF.pa(M, p); S.sist = q; if (q) DEF.dra(M, { x: p.x + 0.5, y: p.y + 0.5 }, true); },
  pa: function (M, p) { var g = M.s.g; if (!g) return null; var x = (p.x - g.x) / g.b * BB, y = (p.y - g.y) / g.h * BH; return x < 0 || y < 0 || x > BB || y > BH ? null : [x, y]; },
  dra: function (M, p, nere) {
    var S = M.s; if (!nere) { S.sist = null; return; } var q = DEF.pa(M, p); if (!q) { S.sist = null; return; } if (!S.sist) { S.sist = q; return; }
    var c = S.duk.getContext('2d'); if (S.verktyg === 'krita') { krita(c, S.sist[0], S.sist[1], q[0], q[1], 6, S.r); hors(M, 1, 0); } else { svamp(c, S.sist[0], S.sist[1], q[0], q[1], 54); hors(M, 0, 1); }
    S.sist = q; S.ritat++;
  },
  upp: function (M) { M.s.sist = null; },
  steg: function () {},
  rita: function (M, c) {
    var S = M.s, B = M.B, H = M.H, hh = H - 150, b = Math.min(B - 20, hh * BB / BH), h = b * BH / BB, x = (B - b) / 2, y = 56 + Math.max(0, (hh - h) / 2 - 20);
    S.g = { x: x, y: y, b: b, h: h };
    c.fillStyle = '#2a2018'; c.fillRect(0, 0, B, H); U.glod(c, B * 0.2, 0, Math.max(B, H) * 0.8, '255,226,170', 0.16);
    c.fillStyle = '#5a3c20'; c.fillRect(x - 8, y - 8, b + 16, h + 16); c.drawImage(S.duk, x, y, b, h);
    c.fillStyle = '#6a4a28'; c.fillRect(x - 8, y + h + 8, b + 16, 9);            // hyllan med kritan och svampen
    c.fillStyle = '#f4f1e7'; c.fillRect(x + b * 0.2, y + h + 3, 26, 5); c.fillStyle = '#c9a44e'; c.fillRect(x + b * 0.3, y + h - 1, 34, 9);
    M.status(S.verktyg === 'krita' ? 'The chalk' : 'The sponge');
  }
};
Mo.spel.dolt = function (opt) { return Mo.scen(DEF, opt); };
Mo.tavlan = sparad;
})();
