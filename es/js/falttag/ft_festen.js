/* Fälttåget – festen som inte finns, skärmen (ft_festen.js). Reglerna finns i ft_fest_logik.js.
   Humaitá ses uppifrån i natten: vallen med eldar, vaktposter och kanoner, kyrkan, plazan där
   musiken spelar, och stranden där kanoterna går över till Chaco. Utanför vallen står
   belägrarnas torn, och kikaren därifrån sveper över vallen. */
(function () {
'use strict';
var FT = window.FT, Mo = FT.Mo, U = Mo.U, L = FT.FestLogik, e = U.esc;
var FLOD = [[-60, 500], [90, 360], [230, 230], [440, 140], [720, 96], [1060, 104]], VALL = [[930, 190], [958, 430], [878, 690], [650, 850], [380, 866], [165, 716], [72, 500]];
var KYRKA = { x: 520, y: 410 }, PLAZA = { x: 610, y: 545 }, BRYGGA = { x: 322, y: 272 }, LAND = { x: 226, y: 132 }, TORN = { x: 900, y: 930 };
function vallP(t) { var n = VALL.length - 1, x = U.klam(t, 0, 1) * n, i = Math.min(n - 1, Math.floor(x)), f = x - i; return { x: VALL[i][0] + (VALL[i + 1][0] - VALL[i][0]) * f, y: VALL[i][1] + (VALL[i + 1][1] - VALL[i][1]) * f, dx: VALL[i + 1][0] - VALL[i][0], dy: VALL[i + 1][1] - VALL[i][1] }; }
function inat(p, d) { var l = Math.hypot(p.dx, p.dy) || 1; return { x: p.x - p.dy / l * d, y: p.y + p.dx / l * d }; }      // d > 0: in mot fästningen, d < 0: ut mot belägrarna
var ELD = [0.08, 0.25, 0.42, 0.58, 0.75, 0.92].map(function (t) { return inat(vallP(t), 46); }), KAN = [0.2, 0.5, 0.82].map(function (t) { var p = vallP(t), q = inat(p, 2), l = Math.hypot(p.dx, p.dy) || 1; q.ux = p.dy / l; q.uy = -p.dx / l; q.a = Math.atan2(q.ux, -q.uy); return q; });

(function () {
  var s = document.createElement('style');
  s.textContent = '.fe-panel{position:absolute;z-index:3;display:flex;flex-direction:column;background:linear-gradient(#261c12,#15100b);border-top:1px solid #6b5330;box-sizing:border-box;font-size:14.5px;line-height:1.38;color:#eadfc4;padding:7px 12px max(8px,env(safe-area-inset-bottom));overflow-y:auto;touch-action:pan-y}' +
    '.fe-panel.sida{border-top:0;border-left:1px solid #6b5330}.fe-topp{display:flex;gap:12px;flex-wrap:wrap;align-items:baseline}.fe-topp b{color:#f0d48a;font-weight:normal;font-size:17px}' +
    '.fe-tro{height:11px;border-radius:6px;background:#0c0a07;border:1px solid #6b5330;overflow:hidden;margin:3px 0 4px}.fe-tro i{display:block;height:100%;background:#8fd08a;transition:width .3s}' +
    '.fe-post{display:flex;align-items:center;gap:7px;padding:4px 0;border-top:1px solid rgba(138,116,68,.3)}.fe-post>b{font-weight:normal;color:#f2ead4;flex:1;min-width:0}.fe-post small{display:block;color:#c9b98e;font-size:12.5px;line-height:1.25}' +
    '.fe-post button.pm{width:42px;height:38px;border-radius:8px;border:1px solid #a58a52;background:#4a3a20;color:#f6ead0;font-size:21px;font-family:inherit;flex:none}.fe-post button:disabled{opacity:.35}.fe-post .fe-n{width:26px;text-align:center;font-size:19px;color:#f0d48a;flex:none}' +
    '.fe-bygg{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin:6px 0 2px}.fe-panel .mo-b.liten{padding:6px 4px;min-height:46px;font-size:14px}.fe-liten{color:#c9b98e;font-size:12.5px}.fe-larm{color:#ffb090}';
  document.head.appendChild(s);
})();
function slinga(c, pkt) { c.beginPath(); c.moveTo(pkt[0][0], pkt[0][1]); for (var i = 1; i < pkt.length - 1; i++) c.quadraticCurveTo(pkt[i][0], pkt[i][1], (pkt[i][0] + pkt[i + 1][0]) / 2, (pkt[i][1] + pkt[i + 1][1]) / 2); c.lineTo(pkt[pkt.length - 1][0], pkt[pkt.length - 1][1]); }
function palm(c, x, y, s, r) { c.fillStyle = 'rgba(6,10,6,.4)'; c.beginPath(); c.ellipse(x + s * 0.3, y + s * 0.35, s * 0.9, s * 0.7, 0, 0, 7); c.fill(); var n = 7 + Math.floor(r() * 3), a0 = r() * 6.28; for (var i = 0; i < n; i++) { var a = a0 + i * 6.283 / n, l = s * (0.8 + 0.4 * r()); c.strokeStyle = 'rgb(' + Math.floor(20 + r() * 14) + ',' + Math.floor(44 + r() * 22) + ',' + Math.floor(24 + r() * 10) + ')'; c.lineWidth = s * 0.26; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a + 0.3) * l * 0.6, y + Math.sin(a + 0.3) * l * 0.6, x + Math.cos(a) * l, y + Math.sin(a) * l); c.stroke(); } }
function hus(c, x, y, b, h, tak) { c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(x - b / 2 + 4, y - h / 2 + 5, b, h); c.fillStyle = tak; c.fillRect(x - b / 2, y - h / 2, b, h); c.fillStyle = 'rgba(0,0,0,.22)'; c.fillRect(x - b / 2, y, b, h / 2); }
function gubbe(c, x, y, farg, st) { c.fillStyle = 'rgba(0,0,0,.4)'; c.beginPath(); c.ellipse(x + 1.5, y + 2, 4.6 * st, 3.6 * st, 0, 0, 7); c.fill(); c.fillStyle = farg; c.beginPath(); c.ellipse(x, y, 4.2 * st, 3.2 * st, 0, 0, 7); c.fill(); c.fillStyle = '#1a1410'; c.beginPath(); c.arc(x, y, 2.1 * st, 0, 7); c.fill(); }

Mo.spel.festen = function (opt) {
  var M, D, panel, bg = null, bgSmuts = true, kx = 0, ky = 0, sida = 300, sk = 0.3, fx = [], text = [], noter = [], slutT = -1, spol = false, hall = { t: 0, gjort: false }, vandrare = [];
  var krokenAr = !!(opt && opt.krig && opt.krig.res && /^(seger|lysande)$/.test(opt.krig.res.h_pansar));      // ert eget pansarskepp ligger kvar i kröken
  function nytt() { D = L.nytt({ batar: krokenAr ? 3 : 0 }); fx = []; text = []; noter = []; slutT = -1; spol = false; vandrare = []; for (var i = 0; i < 26; i++) vandrare.push({ p: i / 26, f: 0.045 + (i % 5) * 0.004, typ: i % 4 }); }
  function plats(m) {
    var topp = 46, por = m.H > m.B * 1.12;
    if (por) { sida = Math.floor(Math.min(m.B, (m.H - topp) * 0.48)); kx = Math.floor((m.B - sida) / 2); ky = topp; panel.className = 'fe-panel'; panel.style.cssText = 'left:0;right:0;bottom:0;top:' + (topp + sida) + 'px'; }
    else { sida = Math.floor(Math.min(m.H - topp, m.B * 0.58)); kx = 0; ky = topp + Math.floor((m.H - topp - sida) / 2); panel.className = 'fe-panel sida'; panel.style.cssText = 'top:' + topp + 'px;bottom:0;right:0;left:' + sida + 'px'; }
    sk = sida / 1000; bgSmuts = true;
  }
  function sag(t, tid) { Mo.las(t); text.push({ s: t, t: 0, T: tid || 4 }); if (text.length > 2) text.shift(); }
  // ── bakgrunden: floden, Chaco, vallen, kyrkan och barackerna ──
  function ritaBg(m) {
    var d = m.dpr, n = Math.round(sida * d); if (!bg || bg.width !== n) bg = U.duk(n, n); var c = bg.getContext('2d'), r = U.rng(21), i; c.setTransform(d * sk, 0, 0, d * sk, 0, 0);
    c.fillStyle = '#243020'; c.fillRect(0, 0, 1000, 1000);
    for (i = 0; i < 240; i++) { c.fillStyle = 'rgba(' + [[30, 44, 26], [44, 48, 30], [22, 34, 20]][i % 3].join(',') + ',' + (0.2 + 0.2 * r()) + ')'; c.beginPath(); c.ellipse(r() * 1000, r() * 1000, 20 + r() * 70, 14 + r() * 40, r() * 3, 0, 7); c.fill(); }
    // Chaco på andra sidan floden: tät skog
    c.fillStyle = '#0c140c'; c.beginPath(); c.moveTo(-60, 440); FLOD.forEach(function (p) { c.lineTo(p[0] - 30, p[1] - 60); }); c.lineTo(1060, -20); c.lineTo(-60, -20); c.fill();
    // floden
    c.lineJoin = 'round'; c.lineCap = 'round'; slinga(c, FLOD); c.strokeStyle = '#2e3c24'; c.lineWidth = 150; c.stroke(); c.strokeStyle = '#1a3252'; c.lineWidth = 128; c.stroke(); c.strokeStyle = '#224468'; c.lineWidth = 70; c.stroke();
    for (i = 0; i < 44; i++) { var px = r() * 1000, py = r() * 1000, inne = px + py * 1.2 < 330 + r() * 60 || py < 40; if (inne) palm(c, px, py, 16 + r() * 10, r); }
    // fästningens mark: trampad jord innanför vallen
    c.fillStyle = 'rgba(120,98,64,.6)'; c.beginPath(); c.moveTo(VALL[0][0], VALL[0][1]); VALL.forEach(function (p) { c.lineTo(p[0], p[1]); }); c.lineTo(180, 330); c.lineTo(420, 210); c.lineTo(760, 160); c.closePath(); c.fill();
    // vallgraven och vallen
    c.beginPath(); c.moveTo(VALL[0][0], VALL[0][1]); VALL.forEach(function (p) { c.lineTo(p[0], p[1]); }); c.strokeStyle = '#10160e'; c.lineWidth = 44; c.stroke(); c.strokeStyle = '#7a6038'; c.lineWidth = 26; c.stroke(); c.strokeStyle = '#a08454'; c.lineWidth = 10; c.stroke();
    // kyrkan San Carlos Borromeo, med två torn
    hus(c, KYRKA.x, KYRKA.y, 62, 120, '#8a6a4a'); hus(c, KYRKA.x, KYRKA.y - 8, 110, 34, '#8a6a4a'); c.fillStyle = '#b39a78'; c.fillRect(KYRKA.x - 34, KYRKA.y + 52, 22, 22); c.fillRect(KYRKA.x + 12, KYRKA.y + 52, 22, 22); c.strokeStyle = '#e8dcc0'; c.lineWidth = 2; [-23, 23].forEach(function (o) { c.beginPath(); c.moveTo(KYRKA.x + o, KYRKA.y + 57); c.lineTo(KYRKA.x + o, KYRKA.y + 69); c.moveTo(KYRKA.x + o - 4, KYRKA.y + 61); c.lineTo(KYRKA.x + o + 4, KYRKA.y + 61); c.stroke(); });
    // baracker och magasin
    [[380, 600, 110, 30], [380, 650, 110, 30], [740, 380, 30, 110], [790, 380, 30, 110], [300, 440, 90, 28], [720, 640, 100, 30], [520, 700, 120, 30]].forEach(function (h) { hus(c, h[0], h[1], h[2], h[3], '#6a5236'); });
    // plazan
    c.fillStyle = 'rgba(140,116,78,.5)'; c.beginPath(); c.ellipse(PLAZA.x, PLAZA.y, 74, 54, 0, 0, 7); c.fill();
    // stigen till bryggan
    c.strokeStyle = 'rgba(150,126,86,.55)'; c.lineWidth = 16; c.beginPath(); c.moveTo(PLAZA.x - 30, PLAZA.y - 20); c.quadraticCurveTo(420, 430, BRYGGA.x + 14, BRYGGA.y + 22); c.stroke();
    c.fillStyle = '#5a4428'; c.save(); c.translate(BRYGGA.x, BRYGGA.y); c.rotate(-0.86); c.fillRect(-8, -30, 16, 44); c.restore();
    // palmer innanför och utanför
    for (i = 0; i < 30; i++) { var qx = 60 + r() * 900, qy = 200 + r() * 780, nara = [[KYRKA.x, KYRKA.y, 90], [PLAZA.x, PLAZA.y, 100], [380, 620, 90], [765, 380, 80], [BRYGGA.x, BRYGGA.y, 70], [TORN.x, TORN.y, 70]].some(function (h) { return Math.hypot(h[0] - qx, h[1] - qy) < h[2]; }) || ELD.some(function (h) { return Math.hypot(h.x - qx, h.y - qy) < 60; }); if (!nara && qx + qy * 1.2 > 520) palm(c, qx, qy, 14 + r() * 8, r); }
    // belägrarnas linjer utanför, och tornet
    c.strokeStyle = '#2a2a1c'; c.lineWidth = 12; c.beginPath(); c.moveTo(1010, 560); c.quadraticCurveTo(960, 900, 620, 990); c.stroke();
    c.fillStyle = '#3a2e1c'; c.fillRect(TORN.x - 12, TORN.y - 12, 24, 24); c.strokeStyle = '#5a4a30'; c.lineWidth = 3; c.strokeRect(TORN.x - 12, TORN.y - 12, 24, 24); c.beginPath(); c.moveTo(TORN.x - 12, TORN.y - 12); c.lineTo(TORN.x + 12, TORN.y + 12); c.moveTo(TORN.x + 12, TORN.y - 12); c.lineTo(TORN.x - 12, TORN.y + 12); c.stroke();
    bgSmuts = false;
  }
  // ── panelen ──
  function manniskor(g) { return (g * L.P.per).toLocaleString('sv-SE').replace(/\u00a0/g, ' '); }
  function pm(p, max) { return '<button class="pm" data-a="minus" data-p="' + p + '"' + (D.post[p] <= 0 ? ' disabled' : '') + ' aria-label="Menos">−</button><span class="fe-n">' + D.post[p] + '</span><button class="pm" data-a="plus" data-p="' + p + '"' + (D.post[p] >= max || L.ko(D) < 1 ? ' disabled' : '') + ' aria-label="Más">+</button>'; }
  function panelen() {
    if (!panel || !D) return; var P = L.P, g = L.lagen(D), stor = D.eldar.filter(function (x) { return x.stor; }).length, bb = function (v) { return D.byggen.filter(function (x) { return x.vad === v; }).length; };
    var fot = document.activeElement && panel.contains(document.activeElement) ? document.activeElement.getAttribute('data-a') + '|' + document.activeElement.getAttribute('data-p') : null;
    panel.innerHTML = '<div class="fe-topp"><span>Al otro lado del río <b>' + manniskor(D.over) + '</b></span><span>Quedan <b>' + manniskor(D.kvar) + '</b></span><span>En la fila <b>' + manniskor(L.ko(D)) + '</b></span></div>' +
      '<div class="fe-liten' + (D.tro < P.grans ? ' fe-larm' : '') + '">Cuánto creen los sitiadores en la fiesta' + (D.tro < P.grans ? ': ¡una patrulla viene a mirar!' : D.patrull > 0 ? '' : '') + '</div><div class="fe-tro"><i data-m="tro" style="width:' + Math.round(D.tro * 100) + '%;background:' + (D.tro < P.grans ? '#c8402c' : D.tro < 0.5 ? '#e0a050' : '#8fd08a') + '"></i></div>' +
      (D.patrull > 0 ? '<div class="fe-larm">Una patrulla se acerca a escondidas al foso. Un cañonazo la espanta.</div>' : '') +
      '<div class="fe-post"><b>Cuidadores del fuego<small>' + Math.round(g.eld * 6) + ' de 6 fogones arden. Hogueras grandes: ' + stor + '</small></b>' + pm('eld', 12) + '</div>' +
      '<div class="fe-post"><b>Músicos<small>' + (D.post.musik >= P.bandFull ? 'Suena a fiesta.' : D.post.musik ? 'La música suena débil.' : 'La plaza está en silencio.') + '</small></b>' + pm('musik', 12) + '</div>' +
      '<div class="fe-post"><b>Artilleros<small>Pólvora para ' + Math.max(0, D.krut - D.luntor.length) + ' tiros. Mechas encendidas: ' + D.luntor.length + '</small></b>' + pm('kanon', P.kanoner) + '</div>' +
      '<div class="fe-post"><b>Centinelas<small>' + D.post.vakt + ' hombres y ' + D.gubbar + ' muñecos de paja en ocho lugares</small></b>' + pm('vakt', P.platser) + '</div>' +
      '<div class="fe-bygg"><button class="mo-b liten" data-a="bygg" data-p="brasa"' + (L.kanBygga(D, 'brasa') ? '' : ' disabled') + '>Hoguera grande' + (bb('brasa') ? ' …' : '') + '</button><button class="mo-b liten" data-a="bygg" data-p="gubbe"' + (L.kanBygga(D, 'gubbe') ? '' : ' disabled') + '>Muñeco de paja' + (bb('gubbe') ? ' …' : '') + '</button><button class="mo-b liten" data-a="bygg" data-p="lunta"' + (L.kanBygga(D, 'lunta') ? '' : ' disabled') + '>Mecha' + (bb('lunta') ? ' …' : '') + '</button>' +
      '<button class="mo-b liten" data-a="skjut"' + (D.post.kanon > 0 && D.krut - D.luntor.length > 0 ? '' : ' disabled') + '>Disparar ya</button></div><div class="fe-liten">Cada obra toma prestado un grupo de la fila por un rato. Los que no tienen puesto van a las canoas.</div>';
    if (fot) { var q = fot.split('|'), el = panel.querySelector('[data-a="' + q[0] + '"]' + (q[1] !== 'null' ? '[data-p="' + q[1] + '"]' : '')); if (el && !el.disabled) try { el.focus({ preventScroll: true }); } catch (x) {} }
  }
  function tryck(a, p) {
    if (M.paus || M.slut || D.slut) return;
    if (a === 'plus' || a === 'minus') { if (L.flytta(D, p, a === 'plus' ? 1 : -1)) M.ljud.klick(); }
    else if (a === 'bygg') { if (L.bygg(D, p)) M.ljud.ton(300, 260, 0.1, 'triangle', 0.05); }
    else if (a === 'skjut') L.skjut(D);
    hander(); panelen();
  }
  function skott(i) { var k = KAN[i % 3]; fx.push({ typ: 'skott', x: k.x + k.ux * 30, y: k.y + k.uy * 30, ux: k.ux, uy: k.uy, t: 0, T: 1.6 }); M.ljud.kanon(0.9); }
  var skottNr = 0;
  function hander() {
    D.hand.forEach(function (h) {
      if (h === 'skott' || h === 'lunta') { skott(skottNr++); if (h === 'lunta') sag('Una mecha se ha consumido. El cañón dispara, aunque no hay nadie junto a él.', 3.4); }
      else if (h === 'morkt') sag('El catalejo se detiene en una fogata que se ha apagado.', 3.2);
      else if (h === 'tomt') sag('El catalejo recorre un tramo vacío del parapeto.', 3.2);
      else if (h === 'stilla') sag('El catalejo se demora en un centinela que hace rato no se mueve.', 3.4);
      else if (h === 'patrull') { sag('Una patrulla se arrastra hacia el foso. ¡Haz tronar un cañón!', 5); M.ljud.illa(); }
      else if (h === 'patrullbort') sag('La patrulla se tira al suelo y vuelve gateando.', 3);
      else if (h === 'patrullsag') { sag('La patrulla llegó hasta el foso, y nadie disparó.', 4); M.ljud.illa(); }
      else if (h === 'vind') sag('El viento cambia y arrecia. Las fogatas arden más rápido.', 4);
      else if (h === 'iland') M.ljud.plask(0.35);
      else if (h.indexOf('bygge:') === 0) M.ljud.ton(520, 660, 0.1, 'triangle', 0.05);
    });
    D.hand.length = 0;
  }
  function slut() {
    if (M.slut) return; var b = L.betyg(D), rader = [];
    rader.push(b.over.toLocaleString('sv-SE').replace(/\u00a0/g, ' ') + ' de ' + b.alla.toLocaleString('sv-SE').replace(/\u00a0/g, ' ') + ' cruzaron el río antes de que ' + (b.orsak === 'gryning' ? 'aclarara y los sitiadores vieran vacías las murallas.' : 'se descubriera el engaño.'));
    if (b.kvar > 0) rader.push(b.kvar.toLocaleString('sv-SE').replace(/\u00a0/g, ' ') + ' quedaron en la fortaleza cuando los sitiadores pasaron la muralla. Se rindieron sin combatir.');
    rader.push(b.fram >= b.over && b.over > 0 ? 'Todos los que cruzaron atravesaron los esteros del Chaco antes de que se cerrara el camino.' : b.fram.toLocaleString('sv-SE').replace(/\u00a0/g, ' ') + ' de ellos atravesaron los esteros del Chaco hasta el ejército. Para los demás la ventaja fue demasiado corta.');
    if (b.over - b.fram > 0) rader.push('Termina en calma. En Isla Poí, una franja de tierra seca en el estero, los últimos quedan bajo el fuego de las cañoneras, sin comida y sin pólvora. Un capellán brasileño vadea hasta ellos con una cruz en la mano y les pide que se entreguen. Les dan pan, y nadie los toca.');
    rader.push('En la realidad, los últimos cruzaron el río el veinticuatro de julio sin que los sitiadores notaran nada. El cinco de agosto, el coronel Martínez se rindió en Laguna Verá con algo más de mil trescientos hombres, y con mujeres y niños. El mariscal lo llamó traición, y fue la esposa del coronel quien pagó por ello.');
    panel.innerHTML = '';
    M.klar({ grad: b.grad, rubrik: b.grad === 'nederlag' ? 'Se descubrió el engaño' : b.over >= b.alla ? 'Una fortaleza vacía' : 'La fiesta que no existió', rader: rader, data: { over: b.over, alla: b.alla, fram: b.fram } });
  }
  // ── ritandet ──
  function X(x) { return kx + x * sk; } function Y(y) { return ky + y * sk; }
  function rita(m, c) {
    var t = m.t, i, P = L.P; c.fillStyle = '#15100b'; c.fillRect(0, 0, m.B, m.H); if (!D) return;
    if (bgSmuts || !bg) ritaBg(m); c.drawImage(bg, kx, ky, sida, sida);
    c.save(); c.beginPath(); c.rect(kx, ky, sida, sida); c.clip(); c.translate(kx, ky); c.scale(sk, sk);
    var gry = D.slut === 'gryning' || D.t > P.gryning - 20 ? U.klam((D.t - (P.gryning - 20)) / 20, 0, 1) : 0;
    // strömmen i floden
    c.strokeStyle = 'rgba(160,190,230,.16)'; c.lineWidth = 2; for (i = 0; i < 22; i++) { var u = ((i / 22 + t * 0.012) % 1) * (FLOD.length - 1), j = Math.floor(u), f = u - j, ax = FLOD[j][0] + (FLOD[j + 1][0] - FLOD[j][0]) * f, ay = FLOD[j][1] + (FLOD[j + 1][1] - FLOD[j][1]) * f, o = ((i * 7) % 5 - 2) * 16; c.beginPath(); c.moveTo(ax + o * 0.5, ay + o); c.lineTo(ax + o * 0.5 + 10, ay + o - 5); c.stroke(); }
    // kanoterna
    D.batar.forEach(function (bt, n) { var k = bt.fas === 'lastar' ? 0 : bt.fas === 'over' ? 1 - bt.t / P.over : bt.t / P.over, x = BRYGGA.x - 16 + (LAND.x - BRYGGA.x + 16) * k + n * 14, y = BRYGGA.y - 30 + (LAND.y - BRYGGA.y + 30) * k + n * 4; c.save(); c.translate(x, y); c.rotate(-0.86); c.fillStyle = '#2a1e14'; c.beginPath(); c.ellipse(0, 0, 8, 24, 0, 0, 7); c.fill(); c.fillStyle = '#3c2c1c'; c.beginPath(); c.ellipse(0, 0, 5, 20, 0, 0, 7); c.fill(); for (var q = 0; q < bt.last; q++) { c.fillStyle = ['#b39a78', '#6a4a34', '#8a6a4a'][q % 3]; c.beginPath(); c.arc(0, -9 + q * 9, 3.2, 0, 7); c.fill(); } c.restore(); });
    // kön: folk som går från plazan till bryggan (fler ju fler som väntar)
    var ko = L.ko(D), syns = Math.min(vandrare.length, Math.ceil(ko / 4));
    for (i = 0; i < syns; i++) { var w = vandrare[i], k2 = (w.p + t * w.f) % 1, u2 = 1 - k2, bx = u2 * u2 * (PLAZA.x - 30) + 2 * u2 * k2 * 420 + k2 * k2 * (BRYGGA.x + 14), by = u2 * u2 * (PLAZA.y - 20) + 2 * u2 * k2 * 430 + k2 * k2 * (BRYGGA.y + 22); gubbe(c, bx + Math.sin(i * 3) * 5, by + Math.cos(i * 2) * 5, ['#6a4a34', '#b39a78', '#7a5a8a', '#8a6a4a'][w.typ], w.typ === 2 ? 0.7 : 1); }
    for (i = 0; i < Math.min(10, D.over); i++) gubbe(c, LAND.x - 20 - (i % 5) * 11 - ((t * 6 + i * 9) % 30), LAND.y - 14 - Math.floor(i / 5) * 12 - ((t * 5 + i * 7) % 26), '#6a4a34', 0.9);
    // eldarna längs vallen
    D.eldar.forEach(function (el, n) { var p = ELD[n], st = el.f > 0.15 ? (el.stor ? 9 : 5.5) * (0.5 + 0.5 * el.f) : 0; c.fillStyle = '#2a1e12'; c.beginPath(); c.arc(p.x, p.y, el.stor ? 12 : 8, 0, 7); c.fill(); if (st > 0) { c.fillStyle = '#ff9a3c'; c.beginPath(); c.arc(p.x, p.y, st * (0.85 + 0.15 * Math.sin(t * 11 + n)), 0, 7); c.fill(); c.fillStyle = '#ffe08a'; c.beginPath(); c.arc(p.x, p.y, st * 0.4, 0, 7); c.fill(); } else { c.fillStyle = 'rgba(200,80,40,' + (0.5 * el.f / 0.15) + ')'; c.beginPath(); c.arc(p.x, p.y, 3, 0, 7); c.fill(); } });
    // eldvakter vid de lägsta eldarna
    var ordn = D.eldar.map(function (el, n) { return [el.f, n]; }).sort(function (a, b) { return a[0] - b[0]; }); for (i = 0; i < Math.min(6, D.post.eld); i++) { var ep = ELD[ordn[i % 6][1]]; gubbe(c, ep.x + 14 + (i >= 6 ? 8 : 0), ep.y + 8, '#6a4a34', 1); }
    // kanonerna
    KAN.forEach(function (k, n) { c.save(); c.translate(k.x, k.y); c.rotate(k.a); c.fillStyle = '#16181c'; c.fillRect(-4, -22, 8, 30); c.fillStyle = '#3c2c1c'; c.fillRect(-9, 2, 18, 9); c.restore(); if (n < D.post.kanon) { gubbe(c, k.x - k.ux * 16 - k.uy * 9, k.y - k.uy * 16 + k.ux * 9, '#34447a', 1); gubbe(c, k.x - k.ux * 16 + k.uy * 9, k.y - k.uy * 16 - k.ux * 9, '#34447a', 1); } if (D.luntor.length > n) { c.fillStyle = 'rgba(255,' + Math.round(140 + 80 * Math.sin(t * 14 + n)) + ',60,1)'; c.beginPath(); c.arc(k.x - k.ux * 10, k.y - k.uy * 10, 2.6, 0, 7); c.fill(); } });
    // vaktposterna: riktiga vakter går fram och tillbaka, halmgubbarna står
    for (i = 0; i < P.platser; i++) { var tt = (i + 0.5) / P.platser, vp = inat(vallP(tt + (i < D.post.vakt ? Math.sin(t * 0.5 + i * 1.7) * 0.022 : 0)), 4); if (i < D.post.vakt) gubbe(c, vp.x, vp.y, '#34447a', 1.05); else if (i < D.post.vakt + D.gubbar) { c.fillStyle = 'rgba(0,0,0,.4)'; c.beginPath(); c.ellipse(vp.x + 1.5, vp.y + 2, 4.6, 3.6, 0, 0, 7); c.fill(); c.fillStyle = '#b79a52'; c.beginPath(); c.ellipse(vp.x, vp.y, 4.2, 3.2, 0, 0, 7); c.fill(); c.fillStyle = '#34447a'; c.beginPath(); c.arc(vp.x, vp.y, 2.2, 0, 7); c.fill(); } }
    // musiken på plazan, och lyktor i linor för marskalkens födelsedag
    for (i = 0; i < 9; i++) { var la = i / 9 * 6.283, lx = PLAZA.x + Math.cos(la) * 66, ly = PLAZA.y + Math.sin(la) * 46; c.fillStyle = ['#ffcf70', '#ff8a6a', '#9fd0ff'][i % 3]; c.beginPath(); c.arc(lx, ly, 2.8, 0, 7); c.fill(); }
    for (i = 0; i < Math.min(8, D.post.musik); i++) { var ma = i / Math.max(1, Math.min(8, D.post.musik)) * 6.283 + t * 0.15; gubbe(c, PLAZA.x + Math.cos(ma) * 22, PLAZA.y + Math.sin(ma) * 16, '#8a3a2a', 1.05); }
    // byggena: en grupp som arbetar vid magasinet
    D.byggen.forEach(function (b, n) { gubbe(c, 500 + n * 14, 728 + (n % 2) * 9, '#6a4a34', 1); c.strokeStyle = '#f0d48a'; c.lineWidth = 2; c.beginPath(); c.arc(500 + n * 14, 728 + (n % 2) * 9, 8, -1.57, -1.57 + 6.283 * (1 - b.kvar / P.bygg[b.vad])); c.stroke(); });
    // patrullen utanför vallen
    if (D.patrull > 0) { var pk = 1 - D.patrull / 9, pv = vallP(0.5), pu = inat(pv, -150 + 100 * pk); for (i = 0; i < 4; i++) gubbe(c, pu.x + i * 12 - 18, pu.y + (i % 2) * 8, '#2a3a2a', 1); U.glod(c, pu.x, pu.y, 26, '255,220,150', 0.3); }
    // natten över allt, och skenet från eldarna och plazan
    c.fillStyle = 'rgba(8,12,30,' + (0.36 * (1 - gry * 0.8)) + ')'; c.fillRect(0, 0, 1000, 1000); c.globalCompositeOperation = 'lighter';
    D.eldar.forEach(function (el, n) { if (el.f > 0.15) U.glod(c, ELD[n].x, ELD[n].y, (el.stor ? 110 : 70) * (0.6 + 0.4 * el.f) * (0.94 + 0.06 * Math.sin(t * 9 + n)), '255,160,80', 0.42); });
    if (D.post.musik > 0) U.glod(c, PLAZA.x, PLAZA.y, 110, '255,200,120', 0.16 + 0.03 * Math.min(6, D.post.musik));
    fx.forEach(function (f2) { if (f2.typ === 'skott' && f2.t < 0.3) U.glod(c, f2.x, f2.y, 150 * (1 - f2.t / 0.3), '255,220,160', 0.9); });
    c.globalCompositeOperation = 'source-over';
    fx.forEach(function (f2) { if (f2.typ === 'skott') { var k3 = f2.t / f2.T; for (var q = 0; q < 5; q++) { c.fillStyle = 'rgba(210,210,214,' + 0.3 * (1 - k3) + ')'; c.beginPath(); c.arc(f2.x + f2.ux * (20 + k3 * 70 + q * 12), f2.y + f2.uy * (20 + k3 * 70 + q * 12), 8 + k3 * 20 + q * 2, 0, 7); c.fill(); } } });
    // noter som stiger från plazan när musiken spelar
    c.font = '18px Georgia, serif'; c.textAlign = 'center'; noter.forEach(function (n2) { c.fillStyle = 'rgba(255,226,160,' + (1 - n2.t / 3) * 0.8 + ')'; c.fillText(n2.s, n2.x + Math.sin(n2.t * 3) * 6, n2.y - n2.t * 22); });
    // kikaren: en streckad linje från tornet till den bit av vallen som granskas
    var kp = ELD[D.kik.s], ka = U.klam(1 - (D.kik.t / (P.kikare * 1.2)), 0, 1); c.strokeStyle = 'rgba(200,220,255,' + (0.5 - 0.3 * ka) + ')'; c.lineWidth = 2; c.setLineDash([9, 9]); c.lineDashOffset = -t * 20; c.beginPath(); c.moveTo(TORN.x, TORN.y); c.lineTo(kp.x, kp.y); c.stroke(); c.setLineDash([]); c.strokeStyle = 'rgba(200,220,255,.55)'; c.beginPath(); c.arc(kp.x, kp.y, 34, 0, 7); c.stroke();
    c.fillStyle = 'rgba(220,235,255,.9)'; c.beginPath(); c.arc(TORN.x, TORN.y, 4, 0, 7); c.fill();
    c.restore();
    // skyltar
    var liten = sida < 500; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = 'italic ' + (liten ? 10.5 : 13) + 'px Georgia, serif';
    [['Chaco', 120, 60], ['Humaitá', KYRKA.x, KYRKA.y - 80], ['la plaza', PLAZA.x, PLAZA.y + 66], ['el muelle', BRYGGA.x + 62, BRYGGA.y + 6], ['la torre de los sitiadores', TORN.x - 30, TORN.y + 34]].forEach(function (s) { c.strokeStyle = 'rgba(8,8,10,.8)'; c.lineWidth = 3; c.strokeText(s[0], X(s[1]), Y(s[2])); c.fillStyle = 'rgba(240,230,205,.85)'; c.fillText(s[0], X(s[1]), Y(s[2])); });
    var ty = ky + sida - 12; text.forEach(function (f2, n) { var a = U.klam(Math.min(f2.t / 0.25, (f2.T - f2.t) / 0.6), 0, 1); c.globalAlpha = a; c.font = 'italic ' + (liten ? 13 : 16) + 'px Georgia, serif'; var bred = Math.min(sida - 20, 560), ord = f2.s.split(' '), rader = [], nu = ''; ord.forEach(function (o) { if (c.measureText(nu + ' ' + o).width > bred - 22 && nu) { rader.push(nu); nu = o; } else nu = nu ? nu + ' ' + o : o; }); rader.push(nu); var rh = liten ? 17 : 21, hh = rader.length * rh + 10; ty -= hh + 5; c.fillStyle = 'rgba(8,8,12,.84)'; U.rund(c, kx + sida / 2 - bred / 2, ty, bred, hh, 7); c.fill(); c.fillStyle = '#f2ead4'; rader.forEach(function (r2, q) { c.fillText(r2, kx + sida / 2, ty + rh * 0.5 + 5 + q * rh); }); c.globalAlpha = 1; void n; });
    if (gry > 0) { c.fillStyle = 'rgba(255,200,150,' + gry * 0.14 + ')'; c.fillRect(kx, ky, sida, sida); }
    c.strokeStyle = '#6b5330'; c.lineWidth = 1; c.strokeRect(kx + 0.5, ky + 0.5, sida - 1, sida - 1);
  }
  var def = {
    id: 'festen', titel: 'La fiesta que no existe',
    intro: ['Veinticuatro de julio de mil ochocientos sesenta y ocho, cumpleaños del mariscal. Humaitá lleva meses pasando hambre. Esta noche hay que evacuar la fortaleza cruzando el río, canoa por canoa, y los sitiadores no deben notar nada.', 'Por eso tiene que sonar como una fiesta. Deben arder las fogatas, debe tocar la música y un cañón debe tronar de vez en cuando, aunque los parapetos se vacíen con cada canoa que sale.'].concat(krokenAr ? ['En el recodo está el acorazado que tomaron, entre las canoas y el enemigo. Esta noche se atreve a salir una tercera barca.'] : []),
    hjalp: ['Todos los que no tienen puesto van solos a las canoas. Más y menos mueven gente hacia los puestos y desde ellos.', 'Cuatro cosas mantienen tranquilos a los sitiadores: <b>los fogones</b>, <b>la música</b>, <b>los cañonazos</b> y <b>los centinelas</b>.', 'Construye a tiempo lo que se cuida solo: <b>hogueras grandes</b> que arden mucho tiempo, <b>muñecos de paja</b> en la muralla y <b>mechas</b> que disparan los cañones más tarde. Así también pueden irse los últimos.', 'El catalejo de la torre de los sitiadores recorre la muralla. Un fuego apagado o un tramo vacío donde mira sale caro.', 'La pólvora alcanza para catorce tiros, y las mechas también necesitan pólvora. La nota es cuántos cruzan antes de que se descubra el engaño, y cuánta ventaja consiguen.'],
    init: function (m) { M = m; if (!panel) { panel = document.createElement('div'); panel.className = 'fe-panel'; panel.setAttribute('data-pilar', ''); m.el.appendChild(panel);
        panel.addEventListener('click', function (ev) { var b = ev.target.closest('button[data-a]'); if (!b || b.disabled) return; if (hall.gjort) { hall.gjort = false; return; } m.ljud.start(); tryck(b.getAttribute('data-a'), b.getAttribute('data-p')); });
        panel.addEventListener('pointerdown', function (ev) { var b = ev.target.closest('button.pm'); if (!b || b.disabled) return; var a = b.getAttribute('data-a'), p = b.getAttribute('data-p'); clearTimeout(hall.t); hall.gjort = false; hall.t = setTimeout(function rep() { hall.gjort = true; tryck(a, p); hall.t = setTimeout(rep, 130); }, 380); });
        ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (n) { panel.addEventListener(n, function () { clearTimeout(hall.t); }); }); }
      nytt(); plats(m); panelen(); },
    storlek: function (m) { if (panel) plats(m); },
    stang: function () { clearTimeout(hall.t); },
    borja: function (m) { m.ljud.slinga('natt', 300, 0.5, 'lowpass'); m.ljud.styrka('natt', 0.03, 2); },
    steg: function (m, dt) {
      if (slutT < 0) {
        var n = spol ? 12 : 1; for (var i = 0; i < n && !D.slut; i++) { L.steg(D, dt, m.rnd); hander(); }
        if (!spol && L.tom(D) && !D.slut) { spol = true; sag('La fortaleza está vacía. Las fogatas arden, y los muñecos de paja montan guardia.', 5); }
        if (D.slut) { slutT = 0; sag(D.slut === 'gryning' ? 'Amanece. Desde la torre ven de lleno los parapetos vacíos.' : 'El engaño se descubre. Los sitiadores cruzan el parapeto, y nadie dispara.', 5); }
        if (Math.floor(m.t * 3) !== Math.floor((m.t - dt) * 3)) panelen();
        // musiken: några toner ur en polka, tunnare ju färre som spelar
        if (D.post.musik > 0 && Math.floor(m.t * 2.5) !== Math.floor((m.t - dt) * 2.5)) { var ton = [392, 494, 587, 494, 440, 523, 659, 523][Math.floor(m.t * 2.5) % 8]; m.ljud.ton(ton, ton, 0.22, 'triangle', 0.012 * Math.min(4, D.post.musik)); if (D.post.musik >= 3) m.ljud.ton(ton / 2, ton / 2, 0.3, 'sine', 0.02); if (m.rnd() < 0.3) noter.push({ s: m.rnd() < 0.5 ? '♪' : '♫', x: PLAZA.x - 40 + m.rnd() * 80, y: PLAZA.y - 20, t: 0 }); }
      } else { slutT += dt; if (slutT > (Mo.TEST ? 0.05 : 2.6)) slut(); }
      fx = fx.filter(function (f) { f.t += dt; return f.t < f.T; }); text = text.filter(function (f) { f.t += dt; return f.t < f.T; }); noter = noter.filter(function (f) { f.t += dt; return f.t < 3; });
      var kvar = Math.max(0, L.P.gryning - D.t); m.status('Amanece en ' + Math.floor(kvar / 60) + '.' + ('0' + Math.floor(kvar % 60)).slice(-2) + ' · al otro lado del río: ' + manniskor(D.over));
    },
    rita: rita
  };
  var sc = Mo.scen(def, opt);
  if (Mo.TEST && Mo._test) { Mo._test.D = function () { return D; }; Mo._test.L = L; Mo._test.tryck = tryck; }
  return sc;
};
})();
