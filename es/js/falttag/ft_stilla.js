/* Fälttåget – de stilla scenerna (ft_stilla.js).

   Acosta Ñu: en enda stilla bild. Slätten i gryningen, högt gräs, inga lik och inga kors. I gräset
   ligger en för stor mössa. Rojas och Bloom står långt borta med ryggen till och mössorna i handen.
   Ingen säger något. Sist en rad om barnens dag. Inga namn, inga val, inget betyg. Orden om barnen i krig
   står på ett eget mörkt blad efteråt, aldrig på bilden.

   Kejsaren lyssnar: ett skrivbord uppifrån i lampljus, och av kejsaren bara händerna. Spelaren
   bläddrar i listorna, som handlar om det egna kriget. Sist en pojkes namn, ålder och en för stor
   mössa. Pennan stryker en rad i ordern: jakten genom bergen. Omkring en minut, inga val. */
(function () {
'use strict';
var FT = window.FT, Mo = FT.Mo, U = Mo.U;

// Ett stilla helskärmsmoment: en canvas, tid som går, tryck, och en knapp som kommer först när scenen är klar.
function stilla(def, opt) {
  opt = opt || {};
  var gammal = document.getElementById('mo'); if (gammal) gammal.remove();
  var el = document.createElement('div'); el.id = 'mo'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', def.titel);
  el.innerHTML = '<canvas class="mo-duk" role="img"></canvas><div class="mo-under" style="text-align:center"></div>';
  document.body.appendChild(el);
  var cv = el.querySelector('canvas'), c = cv.getContext('2d'), under = el.querySelector('.mo-under'), raf = 0, sist = 0, stangd = false;
  cv.setAttribute('aria-label', def.beskrivning || def.titel);
  var M = { el: el, cv: cv, c: c, B: 0, H: 0, t: 0, lugn: Mo.lugnt(), krig: opt.krig || {}, ljud: Mo.Ljud(), rnd: U.rng(1869), klart: false };
  function matt() { M.B = el.clientWidth || innerWidth; M.H = el.clientHeight || innerHeight; M.dpr = Math.min(2, window.devicePixelRatio || 1); cv.width = Math.round(M.B * M.dpr); cv.height = Math.round(M.H * M.dpr); if (def.storlek) def.storlek(M); }
  function stang() { if (stangd) return; stangd = true; cancelAnimationFrame(raf); removeEventListener('resize', matt); removeEventListener('keydown', tangent, true); M.ljud.stang(); el.remove(); if (Mo._test && Mo._test.M === M) Mo._test = null; }
  M.slut = function (knapp) {              // scenen är färdig: en stilla knapp, ingen fanfar
    if (M.klart) return; M.klart = true;
    under.innerHTML = '<button class="mo-b" style="opacity:0;transition:opacity 1.6s">' + U.esc(knapp || 'Seguir adelante') + '</button>';
    var b = under.querySelector('button'); setTimeout(function () { b.style.opacity = 1; }, 30);
    b.addEventListener('click', function () { if (def.efter) { efterat(def.efter); return; } klar(); });
  };
  function klar() { stang(); if (opt.klar) opt.klar({ grad: null, data: def.data ? def.data(M) : null }); }
  // Ord som inte hör hemma på bilden: ett eget mörkt blad, utan bild och utan ljud, ett stycke i taget
  function efterat(stycken) {
    M.ljud.stang(); M.morkt = true; cancelAnimationFrame(raf); cv.style.transition = 'opacity ' + (M.lugn ? 0 : 1.6) + 's'; cv.style.opacity = 0; el.style.background = '#090807';
    under.style.cssText = 'position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:20px;padding:24px;box-sizing:border-box;overflow-y:auto;text-align:center';
    under.innerHTML = stycken.map(function (t) { return '<p style="margin:0;max-width:34em;font:clamp(16px,2.4vmin + 8px,21px)/1.6 Georgia,serif;color:#d9ccb0;opacity:0;transition:opacity 1.8s">' + U.esc(t) + '</p>'; }).join('') + '<button class="mo-b" style="opacity:0;transition:opacity 1.6s;margin-top:10px;flex:none">Seguir adelante</button>';
    var b = under.querySelector('button'), p = under.querySelectorAll('p'), takt = M.lugn ? 0 : 3200; b.disabled = true;
    [].forEach.call(p, function (x, i) { setTimeout(function () { x.style.opacity = 1; }, M.lugn ? 20 : 1200 + i * takt); });
    setTimeout(function () { b.disabled = false; b.style.opacity = 1; }, M.lugn ? 30 : 1200 + p.length * takt); b.addEventListener('click', klar);
  }
  function tryck() { M.ljud.start(); if (def.tryck && !M.klart) def.tryck(M); }
  function tangent(ev) { if (stangd) return; if (ev.key === ' ' || ev.key === 'Enter' || ev.key === 'ArrowRight') { if (document.activeElement && document.activeElement.tagName === 'BUTTON') return; tryck(); ev.preventDefault(); } }
  cv.addEventListener('pointerdown', function (ev) { tryck(); ev.preventDefault(); });
  addEventListener('resize', matt); addEventListener('keydown', tangent, true);
  function bild() { c.setTransform(M.dpr, 0, 0, M.dpr, 0, 0); def.rita(M, c); }
  function ett(dt) { M.t += dt; def.steg(M, dt); }
  function ram(ts) { if (stangd || M.morkt) return; raf = requestAnimationFrame(ram); var dt = sist ? Math.min(0.1, (ts - sist) / 1000) : 0.016; sist = ts; ett(dt); bild(); }
  matt(); def.init(M); M.ljud.start();
  if (Mo.TEST) { Mo._test = { M: M, steg: function (n, dt) { for (var i = 0; i < (n || 1); i++) ett(dt || 1 / 30); bild(); }, tryck: tryck, stang: stang }; bild(); }
  else raf = requestAnimationFrame(ram);
  return M;
}
function tona(t, a, b) { return U.mjuk((t - a) / (b - a)); }

// ═════════ Acosta Ñu ═════════
var ACOSTA = {
  titel: 'Acosta Ñu', beskrivning: 'Una llanura al amanecer con pasto alto. En el pasto hay un quepis demasiado grande. A lo lejos, dos soldados de espaldas con el quepis en la mano.',
  init: function (M) {
    var r = U.rng(160869), i; M.stra = [];
    for (i = 0; i < 520; i++) M.stra.push({ x: r(), d: r(), h: 0.5 + r(), lut: (r() - 0.5) * 0.5, fas: r() * 6.28, ton: r() });
    M.stra.sort(function (a, b) { return a.d - b.d; });
    M.ljud.slinga('vind', 420, 0.5, 'lowpass');
  },
  // Historikerna i Asunción och Rio de Janeiro har skrivit det här tillsammans. Inga namn och inga siffror.
  efter: ['Los niños son lo más querido que tiene un país, y son su futuro. Aquí fueron los suyos quienes los pusieron en las filas, y el ejército que los enfrentó vio quiénes eran. Un oficial brasileño recordaba que los soldados decían que no daba gusto pelear contra tantos niños. Tenían sus órdenes, y lo hicieron igual.', 'Ninguno de esos niños había elegido la guerra.', 'No fue la primera vez que mandaron niños a pelear, y no fue la última. Cada vez hubo adultos que podrían haber dicho que no.'],
  steg: function (M) {
    M.ljud.styrka('vind', 0.05 + 0.02 * Math.sin(M.t * 0.3), 1.5);
    if (M.t > 17 || (M.lugn && M.t > 0.2)) M.slut('Seguir adelante');
  },
  rita: function (M, c) {
    var B = M.B, H = M.H, hz = H * 0.5, ljus = M.lugn ? 1 : tona(M.t, 0, 22), g, i;
    // himlen strax före soluppgången
    g = c.createLinearGradient(0, 0, 0, hz);
    g.addColorStop(0, 'rgb(' + Math.round(44 + 20 * ljus) + ',' + Math.round(54 + 22 * ljus) + ',' + Math.round(80 + 20 * ljus) + ')');
    g.addColorStop(0.62, 'rgb(' + Math.round(150 + 30 * ljus) + ',' + Math.round(128 + 26 * ljus) + ',' + Math.round(132 + 10 * ljus) + ')');
    g.addColorStop(1, 'rgb(' + Math.round(226 + 14 * ljus) + ',' + Math.round(196 + 18 * ljus) + ',' + Math.round(150 + 16 * ljus) + ')');
    c.fillStyle = g; c.fillRect(0, 0, B, hz + 2);
    U.glod(c, B * 0.36, hz, Math.max(B, H) * 0.5, '255,224,170', 0.22 + 0.2 * ljus);
    // låga kullar långt bort
    c.fillStyle = 'rgba(86,96,112,0.85)'; c.beginPath(); c.moveTo(0, hz);
    for (i = 0; i <= 40; i++) c.lineTo(B * i / 40, hz - H * (0.018 + 0.016 * Math.sin(i * 0.7) + 0.01 * Math.sin(i * 1.9 + 1)));
    c.lineTo(B, hz); c.closePath(); c.fill();
    // slätten
    g = c.createLinearGradient(0, hz, 0, H);
    g.addColorStop(0, 'rgb(' + Math.round(150 + 22 * ljus) + ',' + Math.round(152 + 20 * ljus) + ',' + Math.round(104 + 10 * ljus) + ')');
    g.addColorStop(0.35, 'rgb(104,116,70)'); g.addColorStop(1, 'rgb(42,52,30)');
    c.fillStyle = g; c.fillRect(0, hz, B, H - hz);
    // dimma i sänkorna
    for (i = 0; i < 3; i++) { g = c.createLinearGradient(0, hz + H * (0.01 + i * 0.045), 0, hz + H * (0.07 + i * 0.05)); g.addColorStop(0, 'rgba(236,230,214,0)'); g.addColorStop(0.5, 'rgba(236,230,214,' + (0.26 - i * 0.07) + ')'); g.addColorStop(1, 'rgba(236,230,214,0)'); c.fillStyle = g; c.fillRect(0, hz, B, H * 0.2); }
    // de två, långt borta, med ryggen till
    var fy = hz + H * 0.035, fh = Math.max(26, H * 0.075), fx = B * (M.B < M.H ? 0.64 : 0.7);
    figur(c, fx, fy, fh, 1.28, '#1d2334', '#2a2018');           // Bloom, bred
    figur(c, fx + fh * 0.72, fy + fh * 0.03, fh * 0.92, 0.92, '#3a3028', '#1c1612');   // Rojas
    // gräset, lager på lager, och mössan mitt i det
    var n = M.stra.length, mx = B * (M.B < M.H ? 0.36 : 0.3), my = hz + (H - hz) * (M.B < M.H ? 0.58 : 0.7), ms = Math.max(34, Math.min(B, H) * (M.B < M.H ? 0.12 : 0.075)), ritad = false, gles = B < 620 ? 2 : 1;
    for (i = 0; i < n; i++) {
      if (gles > 1 && i % 2) continue;
      var s = M.stra[i], d = s.d * s.d, y = hz + (H - hz) * (0.1 + 0.98 * d), hh = (10 + 150 * d) * s.h * (H / 800), x = s.x * B * 1.1 - B * 0.05;
      if (!ritad && y > my + ms * 0.32) { mossa(c, mx, my, ms); ritad = true; }
      if (ritad && Math.abs(x - mx) < ms * 0.9 && y < my + ms * 1.6 && i % 3) continue;      // gräset har lagt sig runt mössan
      var sv = M.lugn ? 0 : Math.sin(M.t * 0.5 + s.fas + x * 0.004) * hh * 0.05, lut = s.lut * hh + sv;
      var k = 0.5 + 0.5 * d, rr = Math.round(U.lerp(132, 50, k) + 30 * s.ton), gg = Math.round(U.lerp(140, 70, k) + 26 * s.ton), bb = Math.round(U.lerp(88, 34, k) + 10 * s.ton);
      c.strokeStyle = 'rgb(' + rr + ',' + gg + ',' + bb + ')'; c.lineWidth = 0.8 + 2.4 * d; c.lineCap = 'round';
      c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + lut * 0.3, y - hh * 0.6, x + lut, y - hh); c.stroke();
    }
    if (!ritad) mossa(c, mx, my, ms);
    // orden: först platsen, sist raden om barnens dag
    var a1 = M.lugn ? 1 : tona(M.t, 4, 7), a2 = M.lugn ? 1 : tona(M.t, 11, 15), fs = Math.max(15, Math.min(22, B / 26));
    c.textAlign = 'center'; c.textBaseline = 'alphabetic';
    c.font = fs + 'px Georgia, serif'; c.fillStyle = 'rgba(244,236,214,' + 0.92 * a1 + ')'; c.shadowColor = 'rgba(0,0,0,0.55)'; c.shadowBlur = 8;
    c.fillText('Dieciséis de agosto de mil ochocientos sesenta y nueve. El campo de Acosta Ñu.', B / 2, Math.max(46, H * 0.11));
    c.font = 'italic ' + (fs + 1) + 'px Georgia, serif'; c.fillStyle = 'rgba(244,236,214,' + a2 + ')';
    U.text(c, 'En el Paraguay, el Día del Niño se celebra el 16 de agosto, en memoria de este día.', B / 2, Math.max(84, H * 0.11 + fs * 2.4), Math.min(B - 40, 640), fs * 1.5);
    c.shadowBlur = 0;
  }
};
// en liten gestalt bakifrån, barhuvad, med mössan i handen
function figur(c, x, y, h, bredd, rock, har) {
  var b = h * 0.3 * bredd;
  c.fillStyle = rock; c.beginPath(); c.moveTo(x - b * 0.5, y - h * 0.78); c.quadraticCurveTo(x, y - h * 0.86, x + b * 0.5, y - h * 0.78); c.lineTo(x + b * 0.56, y - h * 0.3); c.lineTo(x + b * 0.4, y); c.lineTo(x + b * 0.06, y); c.lineTo(x, y - h * 0.36); c.lineTo(x - b * 0.06, y); c.lineTo(x - b * 0.4, y); c.lineTo(x - b * 0.56, y - h * 0.3); c.closePath(); c.fill();
  c.fillStyle = har; c.beginPath(); c.arc(x, y - h * 0.9, h * 0.085, 0, 6.3); c.fill();
  c.fillStyle = '#7a2f28'; c.beginPath(); c.ellipse(x + b * 0.66, y - h * 0.36, h * 0.07, h * 0.045, 0.3, 0, 6.3); c.fill();   // mössan i handen
}
// en soldatmössa som är för stor för den som bar den
function mossa(c, x, y, s) {
  c.save(); c.translate(x, y); c.rotate(-0.22);
  c.fillStyle = 'rgba(20,26,14,0.45)'; c.beginPath(); c.ellipse(s * 0.1, s * 0.34, s * 0.95, s * 0.2, 0, 0, 6.3); c.fill();
  c.fillStyle = '#8a3229'; c.beginPath(); c.moveTo(-s * 0.62, s * 0.2); c.lineTo(-s * 0.56, -s * 0.34); c.quadraticCurveTo(0, -s * 0.56, s * 0.5, -s * 0.36); c.lineTo(s * 0.6, s * 0.2); c.closePath(); c.fill();
  c.fillStyle = '#a84436'; c.beginPath(); c.ellipse(-s * 0.03, -s * 0.4, s * 0.53, s * 0.13, -0.03, 0, 6.3); c.fill();
  c.fillStyle = '#1c1a22'; c.fillRect(-s * 0.63, s * 0.06, s * 1.24, s * 0.16);
  c.beginPath(); c.moveTo(s * 0.5, s * 0.2); c.quadraticCurveTo(s * 1.0, s * 0.22, s * 1.06, s * 0.42); c.quadraticCurveTo(s * 0.7, s * 0.34, s * 0.34, s * 0.36); c.closePath(); c.fill();
  c.fillStyle = '#c9a44e'; c.beginPath(); c.arc(-s * 0.05, s * 0.14, s * 0.05, 0, 6.3); c.fill();
  c.restore();
}

// ═════════ Kejsaren lyssnar ═════════
var HANDSTIL = '"Snell Roundhand","Segoe Script","Bradley Hand","Apple Chancery","URW Chancery L",cursive';
function bladen(M) {
  var K = FT.Krig, res = (M.krig && M.krig.res) || {}, rader = [];
  if (K) K.NODER.forEach(function (n) { if (n.typ === 'slag' && res[n.id] && rader.length < 8) rader.push({ t: K.info(n.id).namn + (n.ym ? ', ' + n.ym[0] : ''), n: { lysande: 3, seger: 5, taktisk: 8, nederlag: 12 }[res[n.id]] }); });
  if (rader.length < 3) rader = [{ t: 'Tuyutí, 1866', n: 12 }, { t: 'Curupayty, 1866', n: 3 }, { t: 'Humaitá, 1868', n: 9 }, { t: 'Ytororó, 1868', n: 10 }, { t: 'Avay, 1868', n: 12 }, { t: 'Lomas Valentinas, 1868', n: 12 }];
  return [
    { rubrik: 'A Su Majestad el Emperador', text: ['Listas confeccionadas por oficiales del ejército de la República del Paraguay.', 'Entregadas por el mariscal marqués de Caxias, enero de 1869.'] },
    { rubrik: 'Caídos', rader: rader },
    { rubrik: 'Muertos en los campamentos', rader: [{ t: 'El cólera, 1867', n: res.koleran === 'lysande' || res.koleran === 'seger' ? 4 : 11 }, { t: 'El hambre en Humaitá, 1868', n: 9 }, { t: 'Durante la retirada, 1868', n: 7 }] },
    { rubrik: 'En armas, enero de 1869', rader: [{ t: 'Hombres, de 16 a 59 años', n: 3 }, { t: '60 años o más', n: 8 }, { t: 'Muchachos, de 13 a 15 años', n: 11 }, { t: '12 años o menos', n: 9 }] },
    { rubrik: 'Anexo: los nuestros', text: ['Cólera. Viruela. Curupayty.', 'Han pedido volver a casa: no se cuentan.'] },
    { rubrik: 'Liberados para servir', text: ['Nombre: uno. Apellido: falta.', 'Nota: el dueño ya cobró.'] },
    { rubrik: 'N.º 4112', pojke: true, text: ['Ramón. 12 años. Tambor.', 'Obs.: uniforme demasiado grande. Quepis relleno con papel de diario.'] },
    { rubrik: 'Orden para el conde d\'Eu', order: ['1. Capturar a López o expulsarlo del país.', '2. Ocupar Asunción hasta que haya un gobierno.', '3. Perseguir al enemigo por la cordillera hasta que el último deponga las armas.', '4. Después, el ejército vuelve a casa.'] }
  ];
}
var KEJSAREN = {
  titel: 'El emperador escucha', beskrivning: 'Un escritorio visto desde arriba a la luz de una lámpara. Dos manos hojean listas de caídos.',
  init: function (M) {
    M.blad = bladen(M); M.i = 0; M.vand = 0; M.stilla = 0; M.streck = 0; M.strukit = false; M.tra = U.brus(160, 7, 120, 70);
    M.ljud.slinga('rum', 180, 0.4, 'lowpass'); M.ljud.styrka('rum', 0.03, 1);
  },
  tryck: function (M) {
    if (M.vand > 0 || M.i >= M.blad.length - 1) return;
    M.vand = 0.001; M.stilla = 0; M.ljud.brus(0.35, 2600, 0.8, 0.07); M.ljud.brus(0.2, 5200, 1.2, 0.04, 0.12);
  },
  steg: function (M, dt) {
    M.stilla += dt;
    if (M.vand > 0) { M.vand += dt / (M.lugn ? 0.05 : 0.7); if (M.vand >= 1) { M.vand = 0; M.i++; M.stilla = 0; } }
    if (!M.vand && M.i < M.blad.length - 1 && M.stilla > (M.blad[M.i].pojke ? 16 : M.blad[M.i].text ? 8 : 11)) KEJSAREN.tryck(M);      // bladet vänds ändå till sist
    if (M.i === M.blad.length - 1 && !M.vand) {                 // ordern: pennan väntar, och stryker sedan en rad
      if (M.stilla > 4 && M.streck < 1) { if (M.streck === 0) M.ljud.brus(1.1, 3400, 3, 0.05); M.streck = Math.min(1, M.streck + dt / (M.lugn ? 0.05 : 1.3)); }
      if (M.streck >= 1 && !M.strukit) { M.strukit = true; M.stilla = 0; }
      if (M.strukit && M.stilla > 3.2) M.slut('Sigue.');
    }
  },
  rita: function (M, c) {
    var B = M.B, H = M.H, pb = Math.min(B * 0.84, H * 0.6, 520), ph = pb * 1.3, px = B / 2 - pb / 2, py = Math.max(24, H * 0.47 - ph / 2), i;
    // bordet och lampljuset
    c.fillStyle = '#2a1608'; c.fillRect(0, 0, B, H);
    c.globalAlpha = 0.5; c.fillStyle = c.createPattern(M.tra, 'repeat'); c.save(); c.scale(3.2, 0.7); c.fillRect(0, 0, B, H * 2); c.restore(); c.globalAlpha = 1;
    c.fillStyle = 'rgba(52,22,8,0.55)'; c.fillRect(0, 0, B, H);
    U.glod(c, B * 0.34, H * 0.3, Math.max(B, H) * 0.85, '255,206,130', 0.42);
    var m = c.createRadialGradient(B * 0.4, H * 0.36, Math.min(B, H) * 0.3, B * 0.4, H * 0.36, Math.max(B, H) * 0.86); m.addColorStop(0, 'rgba(0,0,0,0)'); m.addColorStop(1, 'rgba(0,0,0,0.82)'); c.fillStyle = m; c.fillRect(0, 0, B, H);
    // lampfoten, bläckhornet
    c.fillStyle = '#6d5320'; c.beginPath(); c.arc(B * 0.1, H * 0.06, Math.min(B, H) * 0.09, 0, 6.3); c.fill(); c.fillStyle = '#b8923c'; c.beginPath(); c.arc(B * 0.1, H * 0.06, Math.min(B, H) * 0.05, 0, 6.3); c.fill();
    var bx = Math.min(B - 34, px + pb + 40), by = py + 30; c.fillStyle = '#1a1410'; c.beginPath(); c.arc(bx, by, 17, 0, 6.3); c.fill(); c.fillStyle = '#05060c'; c.beginPath(); c.arc(bx, by, 10, 0, 6.3); c.fill();
    // högen med lästa blad till vänster, och högen som är kvar
    for (i = 0; i < Math.min(M.i, 5); i++) papper(c, px - pb * 0.72 - i * 2, py + 10 + i * 3, pb, ph, -0.07 + i * 0.012, null, M);
    for (i = Math.min(3, M.blad.length - 1 - M.i); i > 0; i--) papper(c, px + i * 3, py + i * 3, pb, ph, 0.004 * i, null, M);
    var v = U.mjuk(M.vand), nasta = M.blad[M.i + 1];
    if (M.vand > 0 && nasta) papper(c, px, py, pb, ph, 0, nasta, M);
    papper(c, px - v * pb * 0.72, py + v * 10, pb, ph, -0.07 * v, M.blad[M.i], M, M.i === M.blad.length - 1 ? M.streck : 0);
    // händerna: vänster vilar på bladet, höger håller pennan
    var hs = Math.min(B, H) * 0.165, sista = M.i === M.blad.length - 1 && !M.vand, vx = px + pb * 0.1 - v * pb * 0.5, vy = py + ph * 1.02;
    hand(c, vx, vy, hs, false);
    var hx = px + pb * 0.98, hy = py + ph * 1.0;
    if (sista && M.stilla > 2.6 && !M.strukit) { var k = U.mjuk((M.stilla - 2.6) / 1.4), ry = py + ph * 0.56; hx = U.lerp(hx, px + pb * (0.2 + 0.68 * M.streck), k) + hs * 0.26; hy = U.lerp(hy, ry, k) + hs * 0.5; }
    hand(c, hx, hy, hs, true);
    // en stilla vink om hur man bläddrar
    if (!M.klart && !M.vand && M.i < M.blad.length - 1 && M.stilla > 3.5) { c.font = 'italic 14px Georgia, serif'; c.textAlign = 'center'; c.fillStyle = 'rgba(234,223,196,' + 0.6 * tona(M.stilla, 3.5, 5) + ')'; c.fillText('Toca para pasar la hoja', B / 2, H - 20); }
    if (M.strukit) { c.font = 'italic ' + Math.max(16, Math.min(21, B / 24)) + 'px Georgia, serif'; c.textAlign = 'center'; c.fillStyle = 'rgba(244,236,214,' + tona(M.stilla, 0.6, 2.4) + ')'; c.shadowColor = '#000'; c.shadowBlur = 10; c.fillText('No habrá persecución por la cordillera.', B / 2, Math.max(30, py - 14)); c.shadowBlur = 0; }
  }
};
function streck(c, x, y, n, h, fro) {                    // räknestreck i grupper om fem
  var r = U.rng(fro), i, g = h * 0.34; c.strokeStyle = 'rgba(38,30,24,0.86)'; c.lineWidth = Math.max(1, h * 0.07); c.lineCap = 'round';
  for (i = 0; i < n; i++) {
    var gx = x + Math.floor(i / 5) * g * 5.6, k = i % 5;
    c.beginPath();
    if (k < 4) { c.moveTo(gx + k * g + (r() - 0.5) * 2, y - h + r() * 3); c.lineTo(gx + k * g + (r() - 0.5) * 3, y + r() * 2); }
    else { c.moveTo(gx - g * 0.5, y - h * 0.2 + r() * 3); c.lineTo(gx + g * 3.6, y - h * 0.8 + r() * 3); }
    c.stroke();
  }
}
function papper(c, x, y, b, h, vink, blad, M, strek) {
  c.save(); c.translate(x + b / 2, y + h / 2); c.rotate(vink); c.translate(-b / 2, -h / 2);
  c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 14; c.shadowOffsetY = 4; c.fillStyle = '#e9dfc4'; c.fillRect(0, 0, b, h); c.shadowBlur = 0; c.shadowOffsetY = 0;
  var g = c.createLinearGradient(0, 0, b, h); g.addColorStop(0, 'rgba(255,240,200,0.25)'); g.addColorStop(1, 'rgba(120,90,50,0.22)'); c.fillStyle = g; c.fillRect(0, 0, b, h);
  if (blad) {
    var fs = b * 0.062, yy = h * 0.13, i; c.textBaseline = 'alphabetic'; c.textAlign = 'left';
    c.fillStyle = '#2a2018'; c.font = 'bold ' + fs * 1.18 + 'px Georgia, serif'; c.fillText(blad.rubrik, b * 0.09, yy);
    c.strokeStyle = 'rgba(42,32,24,0.5)'; c.lineWidth = 1; c.beginPath(); c.moveTo(b * 0.09, yy + fs * 0.5); c.lineTo(b * 0.91, yy + fs * 0.5); c.stroke(); yy += fs * 2.3;
    c.font = 'italic ' + fs + 'px ' + HANDSTIL + ', Georgia, serif'; c.fillStyle = '#2d2420';
    if (blad.text) blad.text.forEach(function (t) { yy += U.text(c, t, b * 0.09, yy, b * 0.82, fs * 1.55) + fs * 0.7; });
    if (blad.rader) var steg = Math.min(fs * 3.3, (h * 0.9 - yy) / Math.max(1, blad.rader.length - 1) * 0.98); if (blad.rader) blad.rader.forEach(function (r, k) { c.fillStyle = '#2d2420'; c.fillText(r.t, b * 0.09, yy); streck(c, b * 0.12, yy + steg * 0.45, r.n, Math.min(fs * 0.95, steg * 0.3), 31 + k * 7 + r.n); yy += steg; });
    if (blad.pojke) {                                    // en blyertsteckning av mössan i marginalen
      c.save(); c.translate(b * 0.66, h * 0.72); c.rotate(-0.12); c.strokeStyle = 'rgba(60,54,50,0.8)'; c.lineWidth = Math.max(1.2, b * 0.004); var s = b * 0.2;
      c.beginPath(); c.moveTo(-s * 0.6, s * 0.2); c.lineTo(-s * 0.54, -s * 0.34); c.quadraticCurveTo(0, -s * 0.56, s * 0.5, -s * 0.36); c.lineTo(s * 0.6, s * 0.2); c.closePath(); c.stroke();
      c.beginPath(); c.ellipse(-s * 0.03, -s * 0.4, s * 0.53, s * 0.13, 0, 0, 6.3); c.stroke(); c.beginPath(); c.moveTo(-s * 0.6, s * 0.06); c.lineTo(s * 0.6, s * 0.06); c.stroke();
      c.beginPath(); c.moveTo(s * 0.5, s * 0.2); c.quadraticCurveTo(s * 1.0, s * 0.22, s * 1.06, s * 0.42); c.quadraticCurveTo(s * 0.7, s * 0.34, s * 0.34, s * 0.36); c.stroke();
      for (i = 0; i < 6; i++) { c.beginPath(); c.moveTo(-s * 0.4 + i * s * 0.16, -s * 0.2); c.lineTo(-s * 0.5 + i * s * 0.16, s * 0.02); c.stroke(); }
      c.restore();
    }
    if (blad.order) {
      c.font = fs * 0.96 + 'px Georgia, serif';
      blad.order.forEach(function (t, k) {
        var y0 = yy, hh = U.text(c, t, b * 0.09, yy, b * 0.82, fs * 1.5);
        if (k === 2 && strek > 0) {                     // pennan stryker jakten genom bergen
          var rader = Math.round(hh / (fs * 1.5)), j; c.strokeStyle = '#141018'; c.lineWidth = Math.max(2, fs * 0.16); c.lineCap = 'round';
          for (j = 0; j < rader; j++) { var a = U.klam(strek * rader - j, 0, 1); if (a <= 0) continue; c.beginPath(); c.moveTo(b * 0.08, y0 - fs * 0.32 + j * fs * 1.5); c.lineTo(b * 0.08 + b * 0.84 * a, y0 - fs * 0.36 + j * fs * 1.5 + Math.sin(a * 5) * 1.5); c.stroke(); }
        }
        yy += hh + fs * 0.9;
      });
      if (strek >= 1) { c.font = 'italic ' + fs * 1.1 + 'px ' + HANDSTIL + ', Georgia, serif'; c.fillStyle = '#141018'; c.fillText('Tachado.  P.', b * 0.58, Math.min(h * 0.92, yy + fs * 1.4)); }
    }
  }
  c.restore();
}
// en hand sedd uppifrån, med rockärm och manschett; den högra håller en penna
function hand(c, x, y, s, penna) {
  c.save(); c.translate(x, y); if (penna) c.scale(-1, 1);
  c.rotate(-0.5);
  c.fillStyle = '#141a33'; c.beginPath(); c.moveTo(-s * 0.34, s * 0.5); c.lineTo(s * 0.34, s * 0.5); c.lineTo(s * 0.5, s * 2.4); c.lineTo(-s * 0.5, s * 2.4); c.closePath(); c.fill();       // ärmen
  c.fillStyle = '#c9a44e'; c.fillRect(-s * 0.36, s * 0.56, s * 0.72, s * 0.09); c.fillRect(-s * 0.37, s * 0.74, s * 0.74, s * 0.05);
  c.fillStyle = '#efe9da'; c.fillRect(-s * 0.3, s * 0.36, s * 0.6, s * 0.17);                                                      // manschetten
  c.fillStyle = '#d2a586'; c.beginPath(); c.ellipse(0, 0, s * 0.31, s * 0.4, 0, 0, 6.3); c.fill();                                // handryggen
  var f = [[-0.21, -0.52, -0.09], [-0.07, -0.62, -0.03], [0.07, -0.6, 0.03], [0.2, -0.5, 0.1]], i;
  for (i = 0; i < 4; i++) { c.save(); c.translate(f[i][0] * s, -s * 0.24); c.rotate(f[i][2]); c.beginPath(); c.ellipse(0, f[i][1] * s * 0.5, s * 0.075, s * 0.27, 0, 0, 6.3); c.fill(); c.restore(); }
  c.save(); c.translate(-s * 0.3, s * 0.02); c.rotate(-0.9); c.beginPath(); c.ellipse(0, -s * 0.12, s * 0.085, s * 0.24, 0, 0, 6.3); c.fill(); c.restore();   // tummen
  c.strokeStyle = 'rgba(120,80,60,0.35)'; c.lineWidth = 1; for (i = 0; i < 3; i++) { c.beginPath(); c.moveTo((-0.16 + i * 0.15) * s, -s * 0.2); c.lineTo((-0.14 + i * 0.14) * s, s * 0.06); c.stroke(); }
  if (penna) { c.strokeStyle = '#1b130c'; c.lineWidth = s * 0.05; c.lineCap = 'round'; c.beginPath(); c.moveTo(-s * 0.26, -s * 0.5); c.lineTo(s * 0.5, s * 0.75); c.stroke(); c.strokeStyle = '#c9a44e'; c.lineWidth = s * 0.03; c.beginPath(); c.moveTo(-s * 0.26, -s * 0.5); c.lineTo(-s * 0.2, -s * 0.4); c.stroke(); }
  c.restore();
}

Mo.spel.acosta = function (opt) { return stilla(ACOSTA, opt); };
Mo.spel.kejsaren = function (opt) { return stilla(KEJSAREN, opt); };
})();
