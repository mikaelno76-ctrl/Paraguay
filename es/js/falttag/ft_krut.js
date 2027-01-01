/* Fälttåget – uppdraget Krutförrådet i Tuyutí (ft_krut.js). Tidspussel med ett enda skott.

   Först kikaren: klockan går runt, runt, och vakterna går sina ronder. Ingenting händer förrän spelaren
   säger till. Man kan stanna klockan och stega den fram och tillbaka. Sedan planen: var och en av de fyra
   får en väg och ett klockslag. Skuggorna på kartan visar var de skulle vara vid klockslaget man tittar på.
   Till sist rullar planen. Villalba ligger på höjden med en kula, om något går snett. Logiken: ft_krut_logik.js. */
(function () {
'use strict';
var FT = window.FT, Mo = FT.Mo, U = Mo.U, K = FT.Krut;
var FARG = { takeda: '#d9c27a', gomez: '#e8e2d2', rojas: '#c9744a', bloom: '#7fa0d8' }, VARV = 24;
function geo(M) { var r = Math.min((M.B - 16) / K.B, (M.H * (M.portratt ? 0.46 : 0.52) - 56) / K.H); return { r: r, x0: (M.B - r * K.B) / 2, y0: M.portratt ? Math.max(56, M.H * 0.12) : 56 }; }
function mitt(g, p) { return [g.x0 + (p[0] + 0.5) * g.r, g.y0 + (p[1] + 0.5) * g.r]; }
function mellan(a, b, f) { return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; }
function panel(M) {
  var S = M.s, f = K.FOLK[S.vem], v = S.plan[f.id], h;
  if (S.fas !== 'plan') { M.dom(''); return; }
  h = '<div class="sg-ruta" style="max-height:' + (M.portratt ? 50 : 44) + 'vh"><div class="sg-rad">Tiempo ' + S.klocka + ' · ' + (S.gar ? 'el reloj corre' : 'el reloj está parado') + '</div>' +
    '<div class="mo-kn" style="margin:0 0 8px"><button class="mo-b liten" data-k="bak" aria-label="Un tiempo hacia atrás">◀</button><button class="mo-b liten" data-k="paus">' + (S.gar ? 'Parar el reloj' : 'Dejar correr el reloj') + '</button><button class="mo-b liten" data-k="fram" aria-label="Un tiempo hacia adelante">▶</button></div>' +
    '<div class="mo-kn" style="margin:0 0 8px">' + K.FOLK.map(function (x, i) { return '<button class="mo-b liten' + (i === S.vem ? ' gron' : '') + '" data-k="vem" data-i="' + i + '">' + x.namn + '</button>'; }).join('') + '</div>' +
    '<div class="sg-text"><p style="margin-bottom:6px"><b style="color:' + FARG[f.id] + '">' + f.namn + '</b> ' + U.esc(f.gor) + '.' + (f.id === 'bloom' ? ' Él no puede llegar antes que Takeda.' : '') + '</p></div>' +
    '<div class="sg-val">' + f.vagar.map(function (w, i) { return '<button class="mo-b' + (v.vag === i ? ' gron' : '') + '" data-k="vag" data-i="' + i + '">' + U.esc(w.namn) + '<small>' + (w.rutor.length - 1) + ' tiempos de camino</small></button>'; }).join('') + '</div>' +
    '<div class="mo-kn" style="align-items:center;margin:8px 0 0"><button class="mo-b liten" data-k="tid" data-d="-1" aria-label="Más temprano">−</button><span style="font-size:15.5px">Sale en el tiempo <b>' + v.tid + '</b>, llega en el tiempo <b>' + K.framme(f, v) + '</b></span><button class="mo-b liten" data-k="tid" data-d="1" aria-label="Más tarde">+</button></div>' +
    '<div class="mo-kn" style="margin:10px 0 0;position:sticky;bottom:-4px"><button class="mo-b gron" data-k="kor" style="flex:1">Poner en marcha el plan</button></div></div>';
  M.dom(h);
}
function slut(M) {
  var S = M.s, r = S.res, namn = {}, rader = []; K.FOLK.forEach(function (f) { namn[f.id] = f.namn; });
  if (r.grad === 'lysande' || r.grad === 'seger') rader = ['Nadie vio a nadie. Bloom sale del polvorín caminando, tranquilo, con las manos en los bolsillos, y detrás de él chisporrotea la mecha.', 'El estruendo se oye hasta Humaitá. Cuando Barrios ataca al amanecer, la mitad de la artillería aliada está sin pólvora.'];
  else if (r.grad === 'taktisk') rader = [r.sedda.length ? K.VAKTER[r.sedda[0].vakt].namn + ' vio a ' + namn[r.sedda[0].vem] + ' en el tiempo ' + r.sedda[0].t + '. Alcanzó a abrir la boca. Entonces se oyó un disparo desde la loma, uno solo.' : !r.ordning ? 'Bloom llegó antes que Takeda. El centinela del polvorín alcanzó la cuerda de la campana, y Villalba tuvo que gastar su bala en la cuerda.' : 'Llevó demasiado tiempo. Salió la luna, y Villalba tuvo que dispararle al primero que se dio vuelta.', 'El polvorín vuela, pero el disparo despertó al campamento, y tienen que correr por el estero con medio ejército detrás.'];
  else rader = ['Salió mal dos veces, y Villalba tenía una sola bala. La campana de alarma empieza a sonar antes de que se encienda la mecha.', (r.sedda[0] ? namn[r.sedda[0].vem] + ' fue visto en el tiempo ' + r.sedda[0].t + (r.sedda[1] ? ', ' + namn[r.sedda[1].vem] + ' en ' + r.sedda[1].t : '') + '. ' : '') + (!r.ordning ? 'Bloom llegó antes que Takeda. ' : '') + 'Logran salir de ahí, pero la pólvora sigue en su lugar.'];
  M.klar({ grad: r.grad, rubrik: 'El polvorín de Tuyutí', rader: rader, data: { skadad: r.sedda[0] ? r.sedda[0].vem : 'bloom', saker: r.grad === 'lysande' || r.grad === 'seger' ? ['stubin'] : [] } });
}
// ═════════ Bilden ═════════
// Härifrån målas allt. Ronder, vägar och klockslag står i ft_krut_logik.js och ovanför, och läses bara av.
// Marken visar inga upptrampade stigar: vakternas ronder ska man se genom att titta, som förut.
var TAU = Math.PI * 2, MORK = '#0a0d09';
function fyll(c, f) { c.fillStyle = f; c.fill(); }
function drag(c, f, b) { c.strokeStyle = f; c.lineWidth = b; c.stroke(); }
function forrad(M, namn, giltig) { var F = M._kf || (M._kf = {}); if (!F[namn] || F[namn].k !== giltig) F[namn] = { k: giltig, b: {} }; return F[namn].b; }
function duk(M, namn, mala) { var b = forrad(M, 'duk', M.B + 'x' + M.H + '@' + M.dpr); if (!b[namn]) { var cv = U.duk(M.B * M.dpr, M.H * M.dpr), x = cv.getContext('2d'); x.setTransform(M.dpr, 0, 0, M.dpr, 0, 0); x.lineJoin = 'round'; x.lineCap = 'round'; mala(x); b[namn] = cv; } return b[namn]; }
var stampel = {};
function tuss(farg) {
  if (stampel[farg]) return stampel[farg];
  var d = U.duk(96, 96), x = d.getContext('2d'), g = x.createRadialGradient(48, 48, 2, 48, 48, 48);
  g.addColorStop(0, 'rgba(' + farg + ',0.9)'); g.addColorStop(0.4, 'rgba(' + farg + ',0.45)'); g.addColorStop(0.75, 'rgba(' + farg + ',0.12)'); g.addColorStop(1, 'rgba(' + farg + ',0)');
  x.fillStyle = g; x.fillRect(0, 0, 96, 96); return (stampel[farg] = d);
}
function moln(c, x, y, rx, ry, a, farg) { if (a <= 0.004) return; c.globalAlpha = Math.min(1, a); c.drawImage(tuss(farg), x - rx, y - ry, rx * 2, ry * 2); c.globalAlpha = 1; }
function tjock(r, k) { return Math.max(0.6, r * k); }

// ── lägret om natten, sett snett uppifrån ──
function vasstuva(c, x, y, h, rr) {
  for (var k = 0; k < 5; k++) { var a = (rr() - 0.5) * 0.9; c.strokeStyle = rr() < 0.5 ? '#3f5a2c' : '#557238'; c.lineWidth = Math.max(0.6, h * 0.09); c.beginPath(); c.moveTo(x + (rr() - 0.5) * h * 0.3, y); c.quadraticCurveTo(x + a * h * 0.3, y - h * 0.6, x + a * h * 0.7, y - h); c.stroke(); if (k % 2 === 0) { c.strokeStyle = '#6a5a36'; c.lineWidth = Math.max(0.8, h * 0.14); c.beginPath(); c.moveTo(x + a * h * 0.62, y - h * 0.86); c.lineTo(x + a * h * 0.72, y - h * 1.04); c.stroke(); } }
}
function litetTalt(c, x, y, r) {
  c.fillStyle = 'rgba(0,0,0,0.4)'; c.beginPath(); c.ellipse(x - r * 0.06, y + r * 0.3, r * 0.44, r * 0.1, 0, 0, TAU); c.fill();
  c.strokeStyle = 'rgba(190,176,140,0.35)'; c.lineWidth = tjock(r, 0.012); c.beginPath(); c.moveTo(x - r * 0.2, y - r * 0.1); c.lineTo(x - r * 0.46, y + r * 0.3); c.moveTo(x + r * 0.26, y - r * 0.1); c.lineTo(x + r * 0.46, y + r * 0.24); c.stroke();
  c.beginPath(); c.moveTo(x - r * 0.38, y + r * 0.28); c.lineTo(x - r * 0.06, y - r * 0.32); c.lineTo(x + r * 0.12, y + r * 0.3); c.closePath(); fyll(c, '#8e856c'); drag(c, MORK, tjock(r, 0.022));
  c.beginPath(); c.moveTo(x - r * 0.06, y - r * 0.32); c.lineTo(x + r * 0.3, y - r * 0.26); c.lineTo(x + r * 0.4, y + r * 0.2); c.lineTo(x + r * 0.12, y + r * 0.3); c.closePath(); fyll(c, '#b9ad8c'); drag(c, MORK, tjock(r, 0.022));
  c.fillStyle = 'rgba(10,10,8,0.8)'; c.beginPath(); c.moveTo(x - r * 0.2, y + r * 0.29); c.lineTo(x - r * 0.1, y - r * 0.02); c.lineTo(x - r * 0.02, y + r * 0.29); c.closePath(); c.fill();
}
function vagn(c, x, y, r) {
  c.fillStyle = 'rgba(0,0,0,0.4)'; c.beginPath(); c.ellipse(x, y + r * 0.24, r * 0.42, r * 0.09, 0, 0, TAU); c.fill();
  c.strokeStyle = '#3a2c1c'; c.lineWidth = tjock(r, 0.035); c.beginPath(); c.moveTo(x - r * 0.3, y + r * 0.04); c.lineTo(x - r * 0.48, y + r * 0.16); c.stroke();
  [[-0.2, 0.17], [0.22, 0.17]].forEach(function (q) { c.beginPath(); c.arc(x + r * q[0], y + r * q[1], r * 0.11, 0, TAU); fyll(c, '#241a10'); drag(c, '#5a4630', tjock(r, 0.02)); c.strokeStyle = '#5a4630'; c.lineWidth = tjock(r, 0.012); c.beginPath(); c.moveTo(x + r * (q[0] - 0.1), y + r * q[1]); c.lineTo(x + r * (q[0] + 0.1), y + r * q[1]); c.moveTo(x + r * q[0], y + r * (q[1] - 0.1)); c.lineTo(x + r * q[0], y + r * (q[1] + 0.1)); c.stroke(); });
  c.beginPath(); c.moveTo(x - r * 0.32, y - r * 0.08); c.lineTo(x + r * 0.34, y - r * 0.08); c.lineTo(x + r * 0.3, y + r * 0.12); c.lineTo(x - r * 0.28, y + r * 0.12); c.closePath(); fyll(c, '#5a4428'); drag(c, MORK, tjock(r, 0.02));
  c.beginPath(); c.moveTo(x - r * 0.3, y - r * 0.08); c.quadraticCurveTo(x, y - r * 0.44, x + r * 0.32, y - r * 0.08); c.closePath(); fyll(c, '#a39a80'); drag(c, MORK, tjock(r, 0.02));
  c.strokeStyle = 'rgba(40,32,20,0.5)'; c.lineWidth = tjock(r, 0.012); c.beginPath(); c.moveTo(x - r * 0.1, y - r * 0.26); c.lineTo(x - r * 0.1, y - r * 0.08); c.moveTo(x + r * 0.12, y - r * 0.26); c.lineTo(x + r * 0.12, y - r * 0.08); c.stroke();
}
function hast(c, x, y, r, farg) {
  c.fillStyle = 'rgba(0,0,0,0.38)'; c.beginPath(); c.ellipse(x, y + r * 0.13, r * 0.2, r * 0.05, 0, 0, TAU); c.fill();
  c.strokeStyle = MORK; c.lineWidth = tjock(r, 0.04); c.beginPath(); c.moveTo(x - r * 0.1, y); c.lineTo(x - r * 0.11, y + r * 0.13); c.moveTo(x + r * 0.09, y); c.lineTo(x + r * 0.1, y + r * 0.13); c.stroke();
  c.beginPath(); c.ellipse(x, y - r * 0.02, r * 0.17, r * 0.085, 0, 0, TAU); fyll(c, farg); drag(c, MORK, tjock(r, 0.018));
  c.beginPath(); c.moveTo(x + r * 0.11, y - r * 0.07); c.lineTo(x + r * 0.2, y - r * 0.2); c.lineTo(x + r * 0.28, y - r * 0.15); c.lineTo(x + r * 0.22, y - r * 0.1); c.lineTo(x + r * 0.16, y); c.closePath(); fyll(c, farg); drag(c, MORK, tjock(r, 0.018));
  c.strokeStyle = MORK; c.lineWidth = tjock(r, 0.03); c.beginPath(); c.moveTo(x - r * 0.16, y - r * 0.05); c.quadraticCurveTo(x - r * 0.24, y, x - r * 0.21, y + r * 0.09); c.stroke();
}
function malaMark(c, M, g) {
  var r = g.r, x0 = g.x0, y0 = g.y0, W = r * K.B, Hh = r * K.H, i, rr = U.rng(19), x, y;
  c.fillStyle = '#080c09'; c.fillRect(0, 0, M.B, M.H);
  // mörk mark runt lägret, som tonar bort
  for (i = 0; i < 40; i++) moln(c, x0 + (rr() * 1.5 - 0.25) * W, y0 + (rr() * 1.6 - 0.3) * Hh, r * (1.4 + rr() * 2), r * (0.8 + rr()), 0.3, rr() < 0.5 ? '22,32,20' : '14,22,14');
  // lägerplanen
  var gr = c.createLinearGradient(x0, y0, x0 + W, y0 + Hh); gr.addColorStop(0, '#1c2818'); gr.addColorStop(0.6, '#1a2416'); gr.addColorStop(1, '#172014'); c.fillStyle = gr; c.fillRect(x0, y0, W, Hh);
  c.save(); c.beginPath(); c.rect(x0, y0, W, Hh); c.clip();
  for (i = 0; i < 70; i++) moln(c, x0 + rr() * W, y0 + rr() * Hh, r * (0.5 + rr() * 1.2), r * (0.3 + rr() * 0.5), 0.22, rr() < 0.5 ? '40,56,32' : '12,18,10');
  for (i = 0; i < 520; i++) { x = x0 + rr() * W; y = y0 + rr() * Hh; var h = r * (0.05 + rr() * 0.09); c.strokeStyle = rr() < 0.55 ? 'rgba(70,96,52,0.5)' : 'rgba(8,12,6,0.55)'; c.lineWidth = tjock(r, 0.016); c.beginPath(); c.moveTo(x, y); c.lineTo(x + (rr() - 0.4) * h, y - h); c.stroke(); }
  // diket i norr: två vallar och en mörk botten
  var dg = c.createLinearGradient(0, y0, 0, y0 + r); dg.addColorStop(0, '#2c3a26'); dg.addColorStop(0.22, '#3a4a30'); dg.addColorStop(0.36, '#10160e'); dg.addColorStop(0.7, '#141c12'); dg.addColorStop(0.84, '#34422a'); dg.addColorStop(1, '#243222'); c.fillStyle = dg; c.fillRect(x0, y0, W, r);
  c.strokeStyle = 'rgba(8,10,6,0.6)'; c.lineWidth = tjock(r, 0.014); for (i = 0; i < 90; i++) { x = x0 + rr() * W; c.beginPath(); c.moveTo(x, y0 + r * 0.2); c.lineTo(x + r * 0.03, y0 + r * 0.34); c.moveTo(x + r * 0.2, y0 + r * 0.72); c.lineTo(x + r * 0.17, y0 + r * 0.86); c.stroke(); }
  c.strokeStyle = 'rgba(120,150,150,0.22)'; c.lineWidth = tjock(r, 0.02); for (i = 0; i < 14; i++) { x = x0 + rr() * W; c.beginPath(); c.moveTo(x, y0 + r * (0.46 + rr() * 0.16)); c.lineTo(x + r * (0.2 + rr() * 0.4), y0 + r * (0.46 + rr() * 0.16)); c.stroke(); }
  // den södra kanten, ljusare av vass
  c.fillStyle = 'rgba(52,74,44,0.4)'; c.fillRect(x0, y0 + r * 5, W, r);
  c.restore();
  // vassen: tät i väster där de väntar, och längs söder
  for (i = 0; i < 46; i++) vasstuva(c, x0 + rr() * r * 0.74, y0 + r * 0.3 + rr() * (Hh - r * 0.2), r * (0.2 + rr() * 0.16), rr);
  for (i = 0; i < 40; i++) vasstuva(c, x0 + r * 0.8 + rr() * (W - r), y0 + Hh - rr() * r * 0.2 + r * 0.06, r * (0.16 + rr() * 0.14), rr);
  // rutnätet, svagt som förut
  c.strokeStyle = 'rgba(255,255,255,0.06)'; c.lineWidth = 1; for (i = 0; i <= K.B; i++) { c.beginPath(); c.moveTo(x0 + i * r, y0); c.lineTo(x0 + i * r, y0 + Hh); c.stroke(); } for (i = 0; i <= K.H; i++) { c.beginPath(); c.moveTo(x0, y0 + i * r); c.lineTo(x0 + W, y0 + i * r); c.stroke(); }
  // pålverket i öster, med grinden längst upp
  for (i = 0; i < 30; i++) { y = y0 + r * 1.06 + i * (Hh - r * 1.1) / 30; c.strokeStyle = MORK; c.lineWidth = tjock(r, 0.07); c.beginPath(); c.moveTo(x0 + W - r * 0.05, y + r * 0.1); c.lineTo(x0 + W - r * 0.05, y - r * 0.12); c.stroke(); c.strokeStyle = i % 2 ? '#5a4630' : '#4a3a26'; c.lineWidth = tjock(r, 0.045); c.beginPath(); c.moveTo(x0 + W - r * 0.05, y + r * 0.1); c.lineTo(x0 + W - r * 0.05, y - r * 0.12); c.stroke(); }
  var m = mitt(g, [9, 0]); c.strokeStyle = MORK; c.lineWidth = tjock(r, 0.1); c.beginPath(); c.moveTo(m[0] + r * 0.36, m[1] + r * 0.3); c.lineTo(m[0] + r * 0.36, m[1] - r * 0.32); c.moveTo(m[0] - r * 0.3, m[1] + r * 0.3); c.lineTo(m[0] - r * 0.3, m[1] - r * 0.32); c.stroke(); c.strokeStyle = '#6a5236'; c.lineWidth = tjock(r, 0.06); c.beginPath(); c.moveTo(m[0] + r * 0.36, m[1] + r * 0.3); c.lineTo(m[0] + r * 0.36, m[1] - r * 0.32); c.moveTo(m[0] - r * 0.3, m[1] + r * 0.3); c.lineTo(m[0] - r * 0.3, m[1] - r * 0.32); c.stroke();
  c.strokeStyle = '#5a4630'; c.lineWidth = tjock(r, 0.03); c.beginPath(); c.moveTo(m[0] - r * 0.28, m[1] - r * 0.18); c.lineTo(m[0] + r * 0.34, m[1] - r * 0.18); c.moveTo(m[0] - r * 0.28, m[1] + r * 0.14); c.lineTo(m[0] + r * 0.34, m[1] + r * 0.14); c.moveTo(m[0] - r * 0.28, m[1] + r * 0.14); c.lineTo(m[0] + r * 0.34, m[1] - r * 0.18); c.stroke();
  // tälten, och vagnarna bortom dem
  [[3, 2], [4, 2], [5, 2]].forEach(function (p) { var q = mitt(g, p); litetTalt(c, q[0], q[1], r); });
  var v1 = mitt(g, [7, 1]), v2 = mitt(g, [7, 2]); vagn(c, v1[0], v1[1] + r * 0.06, r); vagn(c, v2[0] - r * 0.04, v2[1], r);
  // larmklockan i sin ställning, med repet som Takeda ska skära av
  m = mitt(g, [6, 0]); c.strokeStyle = MORK; c.lineWidth = tjock(r, 0.07); c.beginPath(); c.moveTo(m[0] - r * 0.2, m[1] + r * 0.3); c.lineTo(m[0] - r * 0.16, m[1] - r * 0.3); c.moveTo(m[0] + r * 0.2, m[1] + r * 0.3); c.lineTo(m[0] + r * 0.16, m[1] - r * 0.3); c.moveTo(m[0] - r * 0.22, m[1] - r * 0.28); c.lineTo(m[0] + r * 0.22, m[1] - r * 0.28); c.stroke();
  c.strokeStyle = '#6a5236'; c.lineWidth = tjock(r, 0.04); c.beginPath(); c.moveTo(m[0] - r * 0.2, m[1] + r * 0.3); c.lineTo(m[0] - r * 0.16, m[1] - r * 0.3); c.moveTo(m[0] + r * 0.2, m[1] + r * 0.3); c.lineTo(m[0] + r * 0.16, m[1] - r * 0.3); c.moveTo(m[0] - r * 0.22, m[1] - r * 0.28); c.lineTo(m[0] + r * 0.22, m[1] - r * 0.28); c.stroke();
  c.beginPath(); c.moveTo(m[0] - r * 0.11, m[1] - r * 0.02); c.quadraticCurveTo(m[0] - r * 0.1, m[1] - r * 0.24, m[0], m[1] - r * 0.25); c.quadraticCurveTo(m[0] + r * 0.1, m[1] - r * 0.24, m[0] + r * 0.11, m[1] - r * 0.02); c.closePath(); fyll(c, '#b8943e'); drag(c, MORK, tjock(r, 0.02));
  c.strokeStyle = '#c9bfa0'; c.lineWidth = tjock(r, 0.02); c.beginPath(); c.moveTo(m[0], m[1] - r * 0.02); c.quadraticCurveTo(m[0] + r * 0.05, m[1] + r * 0.14, m[0] - r * 0.02, m[1] + r * 0.28); c.stroke();
  // hästarna vid sin lina
  m = mitt(g, [6, 5]); c.strokeStyle = '#8a7a5a'; c.lineWidth = tjock(r, 0.02); c.beginPath(); c.moveTo(m[0] - r * 0.4, m[1] - r * 0.26); c.lineTo(m[0] + r * 0.4, m[1] - r * 0.26); c.stroke(); c.strokeStyle = '#4a3a26'; c.lineWidth = tjock(r, 0.05); c.beginPath(); c.moveTo(m[0] - r * 0.4, m[1] - r * 0.12); c.lineTo(m[0] - r * 0.4, m[1] - r * 0.34); c.moveTo(m[0] + r * 0.4, m[1] - r * 0.12); c.lineTo(m[0] + r * 0.4, m[1] - r * 0.34); c.stroke();
  hast(c, m[0] - r * 0.2, m[1] - r * 0.02, r, '#5a3a20'); hast(c, m[0] + r * 0.1, m[1] + r * 0.14, r, '#8a8478'); hast(c, m[0] + r * 0.16, m[1] - r * 0.1, r, '#3a2616');
  // krutförrådet: ett timrat skjul med tunnor utanför
  m = mitt(g, [9, 3]); c.fillStyle = 'rgba(0,0,0,0.45)'; c.beginPath(); c.ellipse(m[0] - r * 0.04, m[1] + r * 0.3, r * 0.44, r * 0.08, 0, 0, TAU); c.fill();
  c.fillStyle = '#4a3a22'; c.fillRect(m[0] - r * 0.3, m[1] - r * 0.2, r * 0.6, r * 0.48); c.strokeStyle = MORK; c.lineWidth = tjock(r, 0.022); c.strokeRect(m[0] - r * 0.3, m[1] - r * 0.2, r * 0.6, r * 0.48);
  c.strokeStyle = 'rgba(20,14,8,0.6)'; c.lineWidth = tjock(r, 0.014); for (i = 1; i < 5; i++) { c.beginPath(); c.moveTo(m[0] - r * 0.3, m[1] - r * 0.2 + i * r * 0.096); c.lineTo(m[0] + r * 0.3, m[1] - r * 0.2 + i * r * 0.096); c.stroke(); }
  c.fillStyle = '#17100a'; c.fillRect(m[0] - r * 0.24, m[1] - r * 0.02, r * 0.16, r * 0.3); c.strokeStyle = '#6a5236'; c.strokeRect(m[0] - r * 0.24, m[1] - r * 0.02, r * 0.16, r * 0.3);
  c.beginPath(); c.moveTo(m[0] - r * 0.38, m[1] - r * 0.2); c.lineTo(m[0], m[1] - r * 0.44); c.lineTo(m[0] + r * 0.38, m[1] - r * 0.2); c.closePath(); fyll(c, '#2a2014'); drag(c, MORK, tjock(r, 0.022));
  c.strokeStyle = 'rgba(90,70,44,0.5)'; c.lineWidth = tjock(r, 0.012); for (i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(m[0] + i * r * 0.09, m[1] - r * 0.2); c.lineTo(m[0] + i * r * 0.045, m[1] - r * 0.42 + Math.abs(i) * r * 0.03); c.stroke(); }
  [[0.12, 0.2], [0.24, 0.22]].forEach(function (q) { c.beginPath(); c.ellipse(m[0] + r * q[0], m[1] + r * q[1], r * 0.06, r * 0.085, 0, 0, TAU); fyll(c, '#3a2c1a'); drag(c, MORK, tjock(r, 0.016)); c.strokeStyle = '#6a6a64'; c.lineWidth = tjock(r, 0.012); c.beginPath(); c.moveTo(m[0] + r * (q[0] - 0.06), m[1] + r * q[1]); c.lineTo(m[0] + r * (q[0] + 0.06), m[1] + r * q[1]); c.stroke(); });
  // höjden där Villalba ligger, om det finns plats bredvid kartan
  if (x0 > r * 2.4) { var hx = x0 - r * 1.5, hy = y0 + Hh - r * 0.3; c.beginPath(); c.moveTo(hx - r * 1.3, hy + r * 0.5); c.quadraticCurveTo(hx - r * 0.4, hy - r * 0.5, hx + r * 0.3, hy - r * 0.3); c.quadraticCurveTo(hx + r * 0.9, hy - r * 0.1, hx + r * 1.2, hy + r * 0.5); c.closePath(); fyll(c, '#141c12'); drag(c, 'rgba(60,80,50,0.5)', tjock(r, 0.02));
    for (i = 0; i < 10; i++) vasstuva(c, hx - r + rr() * r * 2, hy + r * 0.2 + rr() * r * 0.2, r * 0.16, rr);
    c.strokeStyle = MORK; c.lineWidth = tjock(r, 0.1); c.beginPath(); c.moveTo(hx - r * 0.34, hy - r * 0.12); c.lineTo(hx + r * 0.06, hy - r * 0.24); c.stroke(); c.strokeStyle = '#3a4234'; c.lineWidth = tjock(r, 0.07); c.beginPath(); c.moveTo(hx - r * 0.34, hy - r * 0.12); c.lineTo(hx + r * 0.06, hy - r * 0.24); c.stroke();
    c.beginPath(); c.arc(hx + r * 0.12, hy - r * 0.3, r * 0.07, 0, TAU); fyll(c, '#7a5a40'); drag(c, MORK, tjock(r, 0.016)); c.strokeStyle = '#1a1a1a'; c.lineWidth = tjock(r, 0.025); c.beginPath(); c.moveTo(hx + r * 0.1, hy - r * 0.22); c.lineTo(hx + r * 0.62, hy - r * 0.32); c.stroke(); }
}
// höjdens plats, för skottet
function hojden(g) { return g.x0 > g.r * 2.4 ? [g.x0 - g.r * 1.5 + g.r * 0.62, g.y0 + g.r * K.H - g.r * 0.3 - g.r * 0.32] : null; }

// en vakt: röd rock, mörk mössa, lykta i handen. hall = åt vilket håll han går (-1 vänster, 1 höger), steg = var i steget
function vakten(c, x, y, r, hall, steg, fallen, hund) {
  var b = Math.sin(steg * TAU) * r * 0.045;
  c.fillStyle = 'rgba(0,0,0,0.4)'; c.beginPath(); c.ellipse(x, y + r * 0.28, r * (fallen ? 0.34 : 0.2), r * 0.06, 0, 0, TAU); c.fill();
  if (hund && !fallen) { var hx = x - hall * r * 0.34, hy = y + r * 0.2; c.strokeStyle = 'rgba(200,190,160,0.5)'; c.lineWidth = tjock(r, 0.012); c.beginPath(); c.moveTo(x - hall * r * 0.1, y + r * 0.02); c.lineTo(hx + hall * r * 0.08, hy - r * 0.07); c.stroke();
    c.strokeStyle = MORK; c.lineWidth = tjock(r, 0.03); c.beginPath(); c.moveTo(hx - r * 0.07, hy); c.lineTo(hx - r * 0.07 + b * 0.6, hy + r * 0.09); c.moveTo(hx + r * 0.07, hy); c.lineTo(hx + r * 0.07 - b * 0.6, hy + r * 0.09); c.stroke();
    c.beginPath(); c.ellipse(hx, hy - r * 0.02, r * 0.12, r * 0.055, 0, 0, TAU); fyll(c, '#6a4a2a'); drag(c, MORK, tjock(r, 0.014)); c.beginPath(); c.ellipse(hx + hall * r * 0.13, hy - r * 0.08, r * 0.055, r * 0.045, 0, 0, TAU); fyll(c, '#6a4a2a'); drag(c, MORK, tjock(r, 0.014)); c.strokeStyle = '#6a4a2a'; c.lineWidth = tjock(r, 0.025); c.beginPath(); c.moveTo(hx - hall * r * 0.11, hy - r * 0.04); c.lineTo(hx - hall * r * 0.18, hy - r * 0.12); c.stroke(); }
  c.save(); c.translate(x, y); if (fallen) { c.translate(0, r * 0.2); c.rotate(hall * 1.45); }
  c.strokeStyle = MORK; c.lineWidth = tjock(r, 0.085); c.beginPath(); c.moveTo(-r * 0.05, r * 0.08); c.lineTo(-r * 0.06 + (fallen ? 0 : b), r * 0.27); c.moveTo(r * 0.05, r * 0.08); c.lineTo(r * 0.06 - (fallen ? 0 : b), r * 0.27); c.stroke();
  c.strokeStyle = fallen ? '#3a3a3a' : '#d6d0c0'; c.lineWidth = tjock(r, 0.05); c.beginPath(); c.moveTo(-r * 0.05, r * 0.08); c.lineTo(-r * 0.06 + (fallen ? 0 : b), r * 0.26); c.moveTo(r * 0.05, r * 0.08); c.lineTo(r * 0.06 - (fallen ? 0 : b), r * 0.26); c.stroke();
  // geväret över axeln
  c.strokeStyle = MORK; c.lineWidth = tjock(r, 0.04); c.beginPath(); c.moveTo(-hall * r * 0.1, r * 0.06); c.lineTo(-hall * r * 0.16, -r * 0.4); c.stroke(); c.strokeStyle = '#8a8e94'; c.lineWidth = tjock(r, 0.02); c.stroke();
  c.beginPath(); c.moveTo(-r * 0.13, -r * 0.12); c.quadraticCurveTo(0, -r * 0.17, r * 0.13, -r * 0.12); c.lineTo(r * 0.12, r * 0.12); c.lineTo(-r * 0.12, r * 0.12); c.closePath(); fyll(c, fallen ? '#4a3030' : '#b8402e'); drag(c, MORK, tjock(r, 0.022));
  c.strokeStyle = fallen ? '#6a6a64' : '#efe9d8'; c.lineWidth = tjock(r, 0.022); c.beginPath(); c.moveTo(-r * 0.11, -r * 0.11); c.lineTo(r * 0.1, r * 0.1); c.stroke();
  c.beginPath(); c.arc(0, -r * 0.22, r * 0.085, 0, TAU); fyll(c, fallen ? '#6a5446' : '#c49a6c'); drag(c, MORK, tjock(r, 0.02));
  c.beginPath(); c.moveTo(-r * 0.09, -r * 0.24); c.lineTo(-r * 0.075, -r * 0.34); c.lineTo(r * 0.075, -r * 0.34); c.lineTo(r * 0.09, -r * 0.24); c.closePath(); fyll(c, '#1a1a22'); drag(c, MORK, tjock(r, 0.016)); c.strokeStyle = '#1a1a22'; c.lineWidth = tjock(r, 0.03); c.beginPath(); c.moveTo(hall * r * 0.06, -r * 0.245); c.lineTo(hall * r * 0.15, -r * 0.235); c.stroke();
  // lyktan
  var lx = hall * r * 0.2, ly = r * 0.06; c.strokeStyle = MORK; c.lineWidth = tjock(r, 0.05); c.beginPath(); c.moveTo(hall * r * 0.1, -r * 0.08); c.lineTo(lx, ly - r * 0.06); c.stroke(); c.strokeStyle = fallen ? '#4a3030' : '#b8402e'; c.lineWidth = tjock(r, 0.03); c.stroke();
  c.fillStyle = '#1a140e'; c.fillRect(lx - r * 0.04, ly - r * 0.06, r * 0.08, r * 0.12); if (!fallen) { c.fillStyle = '#ffe2a0'; c.fillRect(lx - r * 0.025, ly - r * 0.04, r * 0.05, r * 0.08); }
  c.restore();
  if (!fallen) U.glod(c, x + lx, y + ly, r * 0.3, '255,214,140', 0.7);
}
// en av de fyra: en bricka med färg och bokstav, som förut, med en kant som syns mot marken
function bricka(c, x, y, r, farg, bokstav) {
  c.fillStyle = 'rgba(0,0,0,0.5)'; c.beginPath(); c.ellipse(x + r * 0.03, y + r * 0.06, r * 0.24, r * 0.2, 0, 0, TAU); c.fill();
  c.beginPath(); c.arc(x, y, r * 0.22, 0, TAU); c.fillStyle = farg; c.fill(); c.strokeStyle = 'rgba(12,10,6,0.9)'; c.lineWidth = tjock(r, 0.03); c.stroke();
  c.strokeStyle = 'rgba(255,255,255,0.4)'; c.lineWidth = tjock(r, 0.02); c.beginPath(); c.arc(x, y, r * 0.17, Math.PI * 1.1, Math.PI * 1.7); c.stroke();
  c.fillStyle = '#16120c'; c.font = 'bold ' + Math.max(10, r * 0.3) + 'px Georgia, serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(bokstav, x, y + 1); c.textBaseline = 'alphabetic';
}
function rita(M, c) {
  var S = M.s, g = geo(M), r = g.r, t = S.klocka, f = S.del, i, lugn = Mo.lugnt();
  c.drawImage(duk(M, 'mark', function (x) { malaMark(x, M, g); }), 0, 0, M.B, M.H);
  // målen: samma streckade rutor och samma ord som förut
  var mal = [['la cuerda', [6, 0]], ['los caballos', [6, 5]], ['el portón', [9, 0], 1], ['el polvorín', [9, 3], 1]];
  mal.forEach(function (o) { var n = o[0], m = mitt(g, o[1]); c.strokeStyle = '#f0d48a'; c.lineWidth = 1.6; c.setLineDash([4, 3]); c.strokeRect(m[0] - r * 0.42, m[1] - r * 0.42, r * 0.84, r * 0.84); c.setLineDash([]); c.fillStyle = '#f0d48a'; c.font = Math.max(9.5, r * 0.25) + 'px Georgia, serif'; c.textAlign = o[2] ? 'right' : 'center'; c.shadowColor = '#000'; c.shadowBlur = 4; c.fillText(n, o[2] ? m[0] + r * 0.45 : m[0], m[1] + (o[1][1] === 0 ? -r * 0.5 : r * 0.72)); c.shadowBlur = 0; });
  var mk = mitt(g, [9, 3]);
  // vägarna för den som är vald (planen), eller allas valda vägar (när planen rullar)
  K.FOLK.forEach(function (p, pi) {
    var val = S.plan[p.id], visa = S.fas === 'kor' || pi === S.vem;
    if (!visa) return;
    p.vagar.forEach(function (w, wi) { if (S.fas === 'kor' && wi !== val.vag) return; c.lineJoin = 'round'; c.lineCap = 'round'; c.strokeStyle = FARG[p.id]; c.globalAlpha = wi === val.vag ? 0.85 : 0.3; c.lineWidth = wi === val.vag ? 2.4 : 1.6; c.setLineDash(wi === val.vag ? [] : [3, 5]); c.beginPath(); w.rutor.forEach(function (q, k) { var m = mitt(g, q); if (k) c.lineTo(m[0], m[1]); else c.moveTo(m[0], m[1]); }); c.stroke(); c.setLineDash([]); c.globalAlpha = 1; });
  });
  // vakterna, med lyktsken; kikaren visar också vad de ser
  K.VAKTER.forEach(function (v, vi) {
    var fallen = S.fallna && S.fallna[vi] != null, tt = fallen ? S.fallna[vi] : t, a = mitt(g, K.vakt(vi, tt)), b = mitt(g, K.vakt(vi, tt + 1)), m = fallen ? a : mellan(a, b, f), forra = mitt(g, K.vakt(vi, tt - 1)), dx = b[0] - a[0] || a[0] - forra[0], hall = dx < 0 ? -1 : 1;
    if (!fallen) { if (S.kikare && S.fas === 'plan') { c.fillStyle = 'rgba(255,120,80,0.13)'; c.fillRect(m[0] - r * 1.5, m[1] - r * 1.5, r * 3, r * 3); } U.glod(c, m[0], m[1], r * 1.45, '255,190,110', 0.3); }
    if (S.fas === 'plan' && !S.gar && !fallen) { c.strokeStyle = 'rgba(255,160,120,0.7)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(m[0], m[1]); c.lineTo(b[0], b[1]); c.stroke(); }
    vakten(c, m[0], m[1], r, hall, lugn || (a[0] === b[0] && a[1] === b[1]) ? 0.25 : f * 2 % 1, fallen, v.id === 'hund');
  });
  // skottet från höjden: ett streck av ljus, en enda gång
  if (S.blixt && S.fallna) { var hp = hojden(g); Object.keys(S.fallna).forEach(function (vi) { var q = mitt(g, K.vakt(+vi, S.fallna[vi])); if (hp) { c.strokeStyle = 'rgba(255,240,200,' + Math.min(1, S.blixt * 2) + ')'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(hp[0], hp[1]); c.lineTo(q[0], q[1] - r * 0.1); c.stroke(); U.glod(c, hp[0], hp[1], r * 0.5, '255,230,170', Math.min(1, S.blixt * 2)); } }); }
  // de fyra
  K.FOLK.forEach(function (p, pi) {
    var val = S.plan[p.id], a = K.plats(p, val, t), b = K.plats(p, val, t + 1), rr = p.vagar[val.vag].rutor, m, alfa = 1;
    if (!a) { var framme = t >= K.framme(p, val); m = mitt(g, framme ? rr[rr.length - 1] : rr[0]); alfa = framme ? 0.9 : 0.4; if (b && !framme) m = mellan(m, mitt(g, b), 0); }
    else m = mellan(mitt(g, a), mitt(g, b || rr[rr.length - 1]), f);
    if (S.fas === 'plan' && pi !== S.vem) alfa *= 0.55;
    c.globalAlpha = alfa; bricka(c, m[0], m[1], r, FARG[p.id], p.namn.charAt(0)); c.globalAlpha = 1;
  });
  if (S.blixt) { c.fillStyle = 'rgba(255,240,210,' + S.blixt * 0.5 + ')'; c.fillRect(0, 0, M.B, M.H); }
  if (S.small) {
    var e = S.small; U.glod(c, mk[0], mk[1], r * (1 + e * 5), '255,220,150', U.klam(1.2 - e * 0.4, 0, 1));
    // gnistor och rök ur förrådet
    c.strokeStyle = 'rgba(255,214,130,' + U.klam(1 - e * 0.6, 0, 1) + ')'; c.lineWidth = tjock(r, 0.03); for (i = 0; i < 18; i++) { var an = i * 2.4 + (i % 3), d0 = r * (0.4 + e * (1.6 + (i % 4) * 0.7)), d1 = d0 + r * (0.2 + (i % 3) * 0.14); c.beginPath(); c.moveTo(mk[0] + Math.cos(an) * d0, mk[1] + Math.sin(an) * d0 * 0.8 - e * e * r * 0.2); c.lineTo(mk[0] + Math.cos(an) * d1, mk[1] + Math.sin(an) * d1 * 0.8 - e * e * r * 0.2); c.stroke(); }
    for (i = 0; i < 7; i++) moln(c, mk[0] + Math.cos(i * 0.9) * r * e * (0.5 + i * 0.16), mk[1] - r * e * (0.5 + i * 0.22), r * (0.6 + e * (0.7 + i * 0.12)), r * (0.5 + e * (0.6 + i * 0.1)), U.klam(0.75 - e * 0.22, 0, 0.75), i % 2 ? '60,52,46' : '120,96,70');
    c.fillStyle = 'rgba(255,240,210,' + U.klam(0.7 - e * 0.5, 0, 0.7) + ')'; c.fillRect(0, 0, M.B, M.H);
  }
  M.status(S.fas === 'kor' ? 'Tiempo ' + t + (S.larm ? ' · ALARMA' : '') : 'El catalejo: mira, y decide después');
}

var DEF = {
  id: 'krut', titel: 'El polvorín de Tuyutí',
  intro: ['Noviembre de mil ochocientos sesenta y siete. En el campamento aliado de Tuyutí hay un polvorín. Esta noche tiene que desaparecer, antes de que Barrios ataque al amanecer.', 'Entran cuatro. La cabo Villalba está en la loma con el fusil, y tiene una sola bala que no despierta a todo el campamento.', 'Nada empieza hasta que tú lo digas. Mira todo el tiempo que quieras.'],
  hjalp: ['Los guardias hacen la misma ronda una y otra vez. Para el reloj y avanza paso a paso con las flechas.', 'Elige una persona, un camino y un tiempo. La sombra clara muestra dónde está en el tiempo que estás mirando.', 'A quien está en la casilla junto a un guardia lo ven, también en diagonal. A quien espera en los juncos o ya llegó no se lo ve.', 'Takeda tiene que cortar la cuerda de la campana antes de que Bloom llegue al polvorín.', 'Un error lo arregla Villalba. Dos, no.'],
  init: function (M) {
    var S = M.s = { fas: 'plan', klocka: 0, del: 0, gar: true, vem: 0, plan: {}, kikare: Mo.harSak(M.krig, 'kikare') };
    K.FAS = K.FASER[Math.floor(M.rnd() * K.FASER.length) % K.FASER.length]; if (M.test) K.FAS = K.FASER[0];
    K.FOLK.forEach(function (f) { S.plan[f.id] = { vag: 0, tid: 3 }; });
    if (!M.under._krut) { M.under._krut = true; M.under.setAttribute('data-pilar', ''); M.under.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-k]'), S = M.s; if (!b || M.paus || S.fas !== 'plan') return; var k = b.getAttribute('data-k'), f = K.FOLK[S.vem]; M.ljud.start(); M.ljud.klick();
      if (k === 'paus') S.gar = !S.gar; else if (k === 'bak') { S.gar = false; S.klocka = (S.klocka + VARV - 1) % VARV; S.del = 0; } else if (k === 'fram') { S.gar = false; S.klocka = (S.klocka + 1) % VARV; S.del = 0; }
      else if (k === 'vem') S.vem = +b.getAttribute('data-i'); else if (k === 'vag') S.plan[f.id].vag = +b.getAttribute('data-i');
      else if (k === 'tid') S.plan[f.id].tid = U.klam(S.plan[f.id].tid + +b.getAttribute('data-d'), 0, K.SENAST);
      else if (k === 'kor') { S.fas = 'kor'; S.klocka = 0; S.del = 0; S.res = K.kor(S.plan); S.hant = 0; S.fallna = {}; }
      panel(M);
    }); }
    M.dom('');
  },
  borja: function (M) { panel(M); },
  // Vänster och höger pil ställer klockan, upp och ner går mellan knapparna
  pilar: true,
  tangent: function (M, k, ner, ev) {
    if (!ner || M.s.fas !== 'plan' || M.paus) return; var b = k === 'ArrowLeft' ? 'bak' : k === 'ArrowRight' ? 'fram' : null;
    if (b) { b = M.under.querySelector('[data-k=' + b + ']'); if (b) b.click(); } else if (ev && window.STYR) { if (/^Arrow/.test(k)) window.STYR.vandra(ev, M.under); else if (/^[1-9]$/.test(k)) { b = M.under.querySelectorAll('[data-k=vem]')[+k - 1]; if (b) b.click(); } else if (k === ' ') { b = M.under.querySelector('[data-k=paus]'); if (b && (!document.activeElement || document.activeElement.tagName !== 'BUTTON')) b.click(); } }
  },
  steg: function (M, dt) {
    var S = M.s;
    if (S.fas === 'plan') { if (S.gar) { S.del += dt / 0.9; if (S.del >= 1) { S.del = 0; S.klocka = (S.klocka + 1) % VARV; var e = M.under.querySelector('.sg-rad'); if (e) e.textContent = 'Tiempo ' + S.klocka + ' · el reloj corre'; } } return; }
    if (S.small) { S.small += dt; if (S.small > 2.6) slut(M); return; }
    S.del += dt / (Mo.lugnt() ? 0.05 : 0.5);
    if (S.del >= 1) {
      S.del = 0; S.klocka++; var r = S.res;
      r.sedda.forEach(function (x, i) { if (x.t === S.klocka && i >= S.hant) { S.hant = i + 1; if (i === 0) { S.fallna[x.vakt] = S.klocka; S.blixt = 0.5; M.ljud.brus(0.25, 1800, 0.8, 0.3); M.ljud.ton(160, 60, 0.3, 'sine', 0.3); M.toast('Villalba dispara. Era la única bala.', 2.4); } else { S.larm = true; M.toast('Suena la campana de alarma.', 2.4); } } });
      if (S.larm && S.klocka % 1 === 0) M.ljud.ton(1320, 1300, 0.3, 'triangle', 0.12);
      if (S.klocka >= r.tid + 1 || (S.larm && S.klocka >= r.sedda[1].t + 2)) { if (r.grad !== 'nederlag') { S.small = 0.001; M.ljud.kanon(1.5); M.ljud.kanon(1.2, 0.2); M.ljud.fjarran(1); } else slut(M); }
    }
    if (S.blixt) S.blixt = Math.max(0, S.blixt - dt);
  },
  rita: function (M, c) { rita(M, c); }
};
Mo.spel.krut = function (opt) { return Mo.scen(DEF, opt); };
})();
