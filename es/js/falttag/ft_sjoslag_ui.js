/* Fälttåget – Riachuelo, del 3: Sjöslaget på skärmen. Floden vid Riachuelo ovanifrån, Tacuarí som spelaren
   styr med roder, telegraf och bredsidor, resten av flottan via doktriner, kaptenstyper eller AI-amiralen.
   Före slaget, och när man trycker på Flottan, visas planen: hela floden med fartygen, och orderna bredvid.
   Reglerna ligger i ft_sjoslag.js, AI-amiralen i ft_sjoslag_ai.js och stunden vid kanonen i ft_sjoslag_kanon.js. */
(function () {
'use strict';
var ST = window.STYR;
var FT = window.FT, S = FT.Sjo, SU = FT.SjoUI = {};
function $(id) { return document.getElementById(id); }
function klamp(v, a, b) { return v < a ? a : v > b ? b : v; }
function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
var TEST = /[?&]test=1/.test(location.search);
var B = null, duk, c, DPR = 1, cw = 0, ch = 0, cam = { x: 0, y: 0, z: 0.5 }, fit = 0.2, folj = true, manuell = -100;
var tid = 0, sistT = 0, loop = 0, paus = false, snabb = false, terr = null, spar = {}, rok = [], fx = [], strom = [], skak = 0, toastT = 0, prat = [], ropKo = [], ropSist = {};
var aiText = '', aiTimer = 0, aiFlyg = false, aiPaus = 0, aiForra = '', aiLogg = [], aiSamtycke = false, rostObj = null, panelTick = 0;
var planOppen = false, valt = null, planen = [];
var ljudPa = (function () { try { return localStorage.getItem('falttag_resa_ljud') !== 'av'; } catch (e) { return true; } })();
var VIND = { x: 0.9, y: 0.35 };
var ZON = { eld: 'los cañones', fart: 'la rueda de paletas', man: 'el timón' };

// ═════════ Ljud ═════════
var A = null;
function ljudStart() {
  if (A || !ljudPa || TEST) return;
  var ac = window.LJUD.ctx(); if (!ac) return;
  var m = ac.createGain(); m.gain.value = 0.85; m.connect(window.LJUD.ut(ac));
  var len = ac.sampleRate * 2, buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0); for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  A = { ac: ac, m: m, brus: buf };
  window.LJUD.varm(ac, ['kanon', 'kreve', 'plask0', 'plask1']); var v = window.LJUD.vav(ac, 'flod', m, 3000); v.g.gain.value = 0.01;
}
function ut(node, pan) { var p = A.ac.createStereoPanner ? A.ac.createStereoPanner() : null; if (p) { p.pan.value = klamp(pan || 0, -1, 1); node.connect(p); p.connect(A.m); } else node.connect(A.m); }
function brus(t0, dur, typ, fq, q, vol, pan, svep) { var ac = A.ac, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = A.brus; f.type = typ; f.frequency.setValueAtTime(fq, t0); if (svep) f.frequency.exponentialRampToValueAtTime(svep, t0 + dur); f.Q.value = q; g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + Math.min(0.02, dur / 4)); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur); s.connect(f); f.connect(g); ut(g, pan); s.start(t0, Math.random()); s.stop(t0 + dur + 0.05); }
function ton(t0, fq, dur, vol, typ, pan, till) { var ac = A.ac, o = ac.createOscillator(), g = ac.createGain(); o.type = typ || 'sine'; o.frequency.setValueAtTime(fq, t0); if (till) o.frequency.exponentialRampToValueAtTime(till, t0 + dur); g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur); o.connect(g); ut(g, pan); o.start(t0); o.stop(t0 + dur + 0.05); }
function avstVol(x, y) { var s = W(x, y), d = Math.hypot(s[0] - cw / 2, s[1] - ch / 2) / Math.max(cw, ch); return klamp(1.2 - d, 0.15, 1); }
function panOf(x, y) { var s = W(x, y); return klamp(s[0] / cw * 2 - 1, -1, 1); }
function kanonljud(x, y, n, tung) { if (!A) return; var v = avstVol(x, y), p = panOf(x, y); for (var i = 0; i < n; i++) window.LJUD.slag(A.ac, 'kanon', 0.36 * v, { dit: A.m, pan: p, t0: i * 0.09 + Math.random() * 0.05, takt: (tung ? 0.82 : 1.05) + Math.random() * 0.1 }); }
function plaskljud(x, y) { if (A) window.LJUD.slag(A.ac, window.LJUD.en('plask'), 0.2 * avstVol(x, y), { dit: A.m, pan: panOf(x, y), takt: 0.75 + Math.random() * 0.2 }); }
function kraschljud(x, y, kraft) { if (A) window.LJUD.slag(A.ac, 'kreve', (0.24 + 0.24 * kraft) * avstVol(x, y), { dit: A.m, pan: panOf(x, y), takt: 0.95 - 0.2 * kraft }); }
function klocka(n, pan) { if (!A) return; var t = A.ac.currentTime; for (var i = 0; i < n; i++) { ton(t + i * 0.22, 1320, 1, 0.08, 'sine', pan); ton(t + i * 0.22, 3640, 0.5, 0.03, 'sine', pan); } }
function hurra(x, y) { if (!A) return; var t = A.ac.currentTime; for (var i = 0; i < 6; i++) brus(t + i * 0.12, 0.5, 'bandpass', 500 + Math.random() * 400, 2, 0.08 * avstVol(x, y), panOf(x, y), 380); }

// ═════════ Start ═════════
function las(n) { try { return JSON.parse(localStorage.getItem(n)); } catch (e) { return null; } }
// Övningen (resan till Chile): ov = { klar(res), dag, rubrik, text: [], punkter: [], startText, tips: { fart, bage, eldB, eldS, eldNu, ladda, grund, fritt },
//   traff(py, br), mot(py, br), stot, grans, slut(r) → { titel, text: [] } }
var ov = null, ovS = {};
function eget() { return B.spelareId || 'tacuari'; }
function namnskylt() {
  var tac = B && S.spelare(B), b = document.querySelector('#sj-panel .sj-rad1 b');
  $('sj-titel').textContent = ov ? 'Ejercicio naval en la bahía de Valparaíso' : B && B.slag ? B.slag.namn : 'La batalla naval del Riachuelo'; if (b) b.textContent = tac ? tac.namn : 'Tacuarí';
  if ($('sj-tips') && !ov) $('sj-tips').style.display = 'none';
}
SU.ovning = function (o) {
  ov = o; ovS = {}; S.byKarta(S.KARTA_BUKT);
  B = S.nyOvning({ seed: TEST ? 4242 : undefined }); B.kalla = 'ovning';
  spar = {}; rok = []; fx = []; prat = []; ropKo = []; ropSist = {}; aiLogg = []; aiForra = ''; aiTimer = 0; folj = true; manuell = -100; paus = false; snabb = false; resultatVisat = false;
  B.skepp.forEach(function (s) { spar[s.id] = []; });
  if (FT.UI && FT.UI.visa) FT.UI.visa('s-sjo'); else $('s-sjo').style.display = '';
  planLage(false); storlek(); terr = byggTerrang(); byggStrom(); kameraTac(true); namnskylt();
  if (!loop) { loop = 1; requestAnimationFrame(ram); }
  ruta('<div class="mh-dag">' + esc(ov.dag) + '</div><h2 style="border:0;margin:6px 0">' + esc(ov.rubrik) + '</h2>' + ov.text.map(function (t) { return '<p class="mh-text">' + esc(t) + '</p>'; }).join('') +
    '<ul>' + ov.punkter.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul><button class="knapp gron" data-sj="ovstart">Izar la señal ›</button><button class="knapp" data-sj="ut">Dejar el ejercicio</button>');
};
function lamnaOvning(res) { var o = ov; stangRuta(); B = null; ov = null; S.byKarta(S.KARTA_RIACHUELO); namnskylt(); if (o && o.klar) o.klar(res); else if (FT.UI && FT.UI.tillKampanj) FT.UI.tillKampanj(); }
function ovKlick(akt) {
  if (akt === 'ovstart') { stangRuta(); S.starta(B); resultatVisat = false; klocka(3, 0); toast(ov.startText); return true; }
  if (akt === 'igen') { stangRuta(); SU.ovning(ov); return true; }
  if (akt === 'ovklar') { var r = B.slut; lamnaOvning({ grad: r.grad, py: r.py, br: r.br }); return true; }
  if (akt === 'ut') { lamnaOvning(null); return true; }
  return false;
}
function ovTips(tac) {
  var e = $('sj-tips'); if (!e) return;
  if (!ov || !B || !B.ovning || B.fas !== 'strid') { e.style.display = 'none'; return; }
  var t = ov.tips, iB = S.ibagen(B, tac, 'bab').length && tac.laddB <= 0, iS = S.ibagen(B, tac, 'sty').length && tac.laddS <= 0, x;
  if (tac.ord >= 3) ovS.fart = 1; if (B.stat.skottPy > 0) ovS.skott = 1;
  if (tac.status === 'grund') x = t.grund;
  else if (!ovS.fart) x = t.fart;
  else if (!ovS.skott) x = iB ? t.eldB : iS ? t.eldS : t.bage;
  else if (B.ovning.traff.py < 2) x = iB || iS ? t.eldNu : t.ladda;
  else x = t.fritt;
  if (e.textContent !== x) e.textContent = x; e.style.display = '';
}
function visaResultatOv() {
  var r = B.slut, x = ov.slut(r), tac = S.spelare(B);
  ruta('<div class="mh-dag">' + esc(ov.dag) + '</div><h2 style="border:0;font-size:26px;margin:6px 0">' + esc(x.titel) + '</h2>' + x.text.map(function (t) { return '<p class="mh-text">' + esc(t) + '</p>'; }).join('') +
    '<p class="m-liten">' + esc(tac.namn) + ' lanzó ' + r.stat.skottPy + ' sacos y acertó ' + r.py + '. La Esmeralda lanzó ' + r.stat.skottBr + ' y acertó ' + r.br + '.' + (r.stotar ? ' Los buques chocaron ' + r.stotar + (r.stotar === 1 ? ' vez.' : ' veces.') : '') + '</p>' +
    '<button class="knapp gron" data-sj="ovklar">Seguir ›</button><button class="knapp" data-sj="igen">Practicar otra vez</button>');
  if (FT.Ljud && !TEST) try { FT.Ljud.fanfar(); } catch (e) {}
}
// Valparaíso längs den övre stranden: hus i sluttningen, kyrka, tullhus, brygga och bojarna mot öppna havet
function stadBukt(g, r, K) {
  var i, y0 = 500 - 425, farger = ['#e9dcc0', '#d9c8a2', '#e6d2b0', '#cdb894', '#efe6d0', '#c9a37a', '#b9c4c9'];
  for (i = 0; i < 12; i++) { var kx = 150 + i * 150 + r() * 60, ky = -60 - r() * 60; g.fillStyle = 'rgba(' + (96 + r() * 30 | 0) + ',' + (84 + r() * 24 | 0) + ',' + (52 + r() * 16 | 0) + ',0.5)'; g.beginPath(); g.ellipse(kx, ky, 150 + r() * 80, 70 + r() * 40, 0, 0, 7); g.fill(); }
  for (i = 0; i < 230; i++) {
    var rad = Math.floor(r() * 5), hx = 240 + r() * 1320, hy = y0 - 16 - rad * 22 - r() * 10, hb = 12 + r() * 10, hh = 9 + r() * 6;
    g.fillStyle = 'rgba(0,0,0,0.28)'; g.fillRect(hx + 2, hy + 2, hb, hh);
    g.fillStyle = farger[Math.floor(r() * farger.length)]; g.fillRect(hx, hy, hb, hh);
    g.fillStyle = r() < 0.75 ? '#9a4a34' : '#6e6a62'; g.fillRect(hx - 1, hy - 1, hb + 2, hh * 0.42);
  }
  // kyrkan och tullhuset vid kajen
  g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(703, y0 - 50, 34, 30); g.fillStyle = '#efe6d0'; g.fillRect(700, y0 - 53, 34, 30); g.fillStyle = '#8a3a2a'; g.fillRect(699, y0 - 55, 36, 10); g.fillStyle = '#efe6d0'; g.fillRect(710, y0 - 74, 12, 22); g.fillStyle = '#5a4a3a'; g.beginPath(); g.moveTo(708, y0 - 74); g.lineTo(716, y0 - 90); g.lineTo(724, y0 - 74); g.fill();
  g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(923, y0 - 30, 110, 22); g.fillStyle = '#d6c7a4'; g.fillRect(920, y0 - 33, 110, 22); g.fillStyle = '#7d3c2c'; g.fillRect(918, y0 - 35, 114, 8);
  // kajen, bryggan och småbåtarna
  g.fillStyle = '#8f8063'; g.fillRect(380, y0 - 7, 1040, 9); g.fillStyle = '#5e4a30'; g.fillRect(968, y0, 14, 120); g.fillStyle = '#463522'; for (i = 0; i < 6; i++) g.fillRect(966, y0 + 8 + i * 20, 18, 3);
  for (i = 0; i < 16; i++) { var bx = 420 + r() * 960, by = y0 + 14 + r() * 40; if (Math.abs(bx - 975) < 30) continue; g.save(); g.translate(bx, by); g.rotate((r() - 0.5) * 1.2); g.fillStyle = 'rgba(0,0,0,0.25)'; g.beginPath(); g.ellipse(1, 2, 9, 3, 0, 0, 7); g.fill(); g.fillStyle = r() < 0.5 ? '#e8dfc8' : '#6a4a2c'; g.beginPath(); g.ellipse(0, 0, 9, 3, 0, 0, 7); g.fill(); g.restore(); }
  // bojarna
  for (i = 0; i < 20; i++) { var ox = 170 + i * 80; g.fillStyle = 'rgba(10,30,40,0.35)'; g.beginPath(); g.ellipse(ox + 2, K.ymax + 3, 6, 3, 0, 0, 7); g.fill(); g.fillStyle = i % 2 ? '#d9d2bd' : '#c23a2a'; g.beginPath(); g.arc(ox, K.ymax, 4.5, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,0.5)'; g.beginPath(); g.arc(ox - 1.3, K.ymax - 1.3, 1.5, 0, 7); g.fill(); }
}
// opt.slag: 'goya' eller 'pansar', slagen som aldrig blev av (ft_sjoslag_fler.js). opt.klar(res) när slaget spelas ur kriget.
var slagOpt = null;
SU.starta = function (opt) {
  opt = opt || {};
  ov = null; resultatVisat = false; slagOpt = opt.slag ? opt : null; if (!opt.slag) S.byKarta(S.KARTA_RIACHUELO);
  var resa = opt.resa !== undefined ? opt.resa : las('falttag_riachuelo_resa'), del1 = opt.del1 !== undefined ? opt.del1 : las('falttag_riachuelo_maskin');
  B = opt.slag ? S.nyttSlag(opt.slag, { seed: opt.seed != null ? opt.seed : (TEST ? 4242 : undefined), forra: opt.forra !== undefined ? opt.forra : las('falttag_riachuelo_slag'), pansar: opt.pansar }) : S.nytt({ seed: opt.seed != null ? opt.seed : (TEST ? 4242 : undefined), resa: resa, del1: del1 });
  B.maskin = opt.slag ? null : del1; B.kalla = resa ? 'resa' : del1 ? 'del1' : 'ingen';
  spar = {}; rok = []; fx = []; prat = []; ropKo = []; ropSist = {}; aiLogg = []; aiForra = ''; aiTimer = 0; folj = true; manuell = -100; paus = false;
  B.skepp.forEach(function (s) { spar[s.id] = []; });
  if (FT.UI && FT.UI.visa) FT.UI.visa('s-sjo'); else $('s-sjo').style.display = '';
  if (FT.SjoKanon) FT.SjoKanon.avbryt(); valt = null;
  planLage(true); storlek(); terr = byggTerrang(); byggStrom(); kameraPlan();
  if (!loop) { loop = 1; requestAnimationFrame(ram); }
  namnskylt();
  visaFlottan();
};
function overrText(o) {
  if (B.slag) return B.slag.lage;
  return ['Es pleno día, igual que en 1865. La escuadra brasileña está lista, con gente en los cañones y vapor en las calderas.',
    'Aclara. Los brasileños los han visto venir, y los fogoneros echan leña bajo las calderas. En un rato levan anclas.',
    'Todavía no amanece. La mayoría a bordo duerme, y los fuegos bajo las calderas están cubiertos. Pasarán varios minutos antes de que los barcos puedan moverse.',
    'Todavía está oscuro. Las tripulaciones brasileñas duermen a bordo, los fuegos de las calderas están cubiertos, y una partida de leña está en tierra, del lado del Chaco. Tardarán mucho en poder levar anclas.'][B.overr];
}
// Läget i ord, under kartan
function lagetText() {
  if (B.slag) return '<p>' + esc(B.slag.mal) + '</p><p class="m-liten">' + esc(B.slag.hist) + '</p>';
  var skadade = B.skepp.filter(function (s) { return s.sida === 'py' && (s.dmg.fart + s.dmg.eld + s.dmg.man) > 0.05; }).map(function (s) { return s.namn; });
  var kalla = B.kalla === 'resa' ? 'La situación viene del viaje río abajo.' : B.kalla === 'del1' ? 'No jugaste el viaje, así que la situación se basa en la sala de máquinas.' : 'No jugaste las partes 1 y 2, así que la batalla empieza al amanecer con poca sorpresa.';
  return '<ul><li><b>Su escuadra:</b> ' + B.skepp.filter(function (s) { return s.sida === 'py'; }).length + ' vapores' + (skadade.length ? ', dañados entre ellos: ' + skadade.join(', ') : ', todos enteros') + '. ' + B.chator.length + ' chatas cañoneras fondeadas como baterías flotantes' + (B.pramarFran2 ? ' (' + B.pramarFran2 + ' perdidas en el camino)' : '') + '. Hay tropas de costa con cañones en la punta, más abajo del fondeadero.</li>' +
    '<li><b>El enemigo:</b> nueve buques brasileños al mando de Barroso, con la fragata Amazonas como buque insignia, fondeados a lo largo de la orilla occidental, del lado del Chaco.</li>' +
    '<li><b>Tú gobiernas el buque insignia</b> con timón y telégrafo, y disparas las andanadas cuando el enemigo está dentro del arco verde. Si te acercas a un buque brasileño a velocidad moderada aparece el botón Abordar, y tus soldados lanzan los garfios.</li>' +
    '<li><b>El cañón:</b> cada tres minutos más o menos apuntas un cañón tú mismo. Cuanto mejor aciertes, más juntas caerán tus andanadas y las balas de toda la flota hasta la próxima vez.</li></ul>' +
    '<p class="m-liten">' + kalla + ' En la realidad la escuadra llegó a plena luz del día. El Amazonas embistió al Paraguarí, al Marqués de Olinda, al Salto Oriental y a una chata, y el Paraguay perdió cuatro vapores. El Brasil perdió el Jequitinhonha, que encalló.</p>';
}
// Det man har med sig in i slaget: vad natten i maskinrummet och krökarna gav, eller vilka skepp som är ens egna nu
function medsig() {
  var l = [];
  if (B.slag) {
    var t = B.skepp.filter(function (s) { return s.fangad; }).map(function (s) { return s.namn; });
    if (t.length) l.push(['gron', t.length === 1 ? 'Tu presa va contigo' : 'Tus presas van contigo', t.join(', ')]);
    return l.length ? medRad(l) : '';
  }
  if (B.kalla === 'ingen') return '';
  var skad = B.skepp.filter(function (s) { return s.sida === 'py' && (s.dmg.fart + s.dmg.eld + s.dmg.man) > 0.05; }), M = B.maskin, yb = S.hitta(B, 'ybera');
  if (M) l.push([M.grad === 'nederlag' ? 'rod' : M.grad === 'taktisk' ? 'gul' : 'gron', 'La sala de máquinas', yb ? 'El Yberá aguantó. Son nueve vapores.' : 'El Yberá quedó atrás. Son ocho vapores.']);
  if (B.kalla === 'resa') l.push([B.pramarFran2 || skad.length > 1 ? 'rod' : skad.length ? 'gul' : 'gron', 'Los recodos', skad.length || B.pramarFran2 ? (skad.length ? 'Dañados en el camino: ' + skad.map(function (s) { return s.kort; }).join(', ') + '. ' : '') + (B.pramarFran2 ? 'Chatas cañoneras perdidas: ' + B.pramarFran2 + '.' : '') : 'Todos llegaron enteros.']);
  l.push([B.overr >= 2 ? 'gron' : B.overr === 1 ? 'gul' : 'rod', 'Llegada ' + klockan(), B.overr >= 2 ? 'El enemigo duerme fondeado. Pueden acercarse en silencio, pero el primer disparo despierta a todos. Después tienen vapor en unos tres minutos.' : B.overr === 1 ? 'El enemigo tendrá vapor en unos dos minutos.' : 'El enemigo tiene vapor y los cañones cargados. Pega más fuerte.']);
  return medRad(l);
}
function medRad(l) { return '<div class="sj-med">' + l.map(function (r) { return '<div class="' + r[0] + '"><b>' + esc(r[1]) + '</b><span>' + esc(r[2]) + '</span></div>'; }).join('') + '</div>'; }
function ruta(h) { $('sj-ruta').innerHTML = h; $('sj-ruta').style.display = ''; }
function stangRuta() { $('sj-ruta').style.display = 'none'; if (planOppen) { planLage(false); storlek(); folj = true; manuell = -100; kameraTac(true); } }
function planLage(pa) { planOppen = pa; $('s-sjo').classList.toggle('plan', pa); $('sj-plan').style.display = pa ? '' : 'none'; if (!pa) valt = null; }
function klockan() { var m = Math.round(B.klocka0 + B.t / 60); return Math.floor(m / 60) + '.' + ('0' + (m % 60)).slice(-2); }

// ═════════ Flottan: doktrin, kaptener och AI-amiralen ═════════
// Vad ett eget fartyg tänker göra, i ord
function ordText(p) {
  var n = p.mal ? '<b>' + esc(namn(p.mal)) + '</b>' : '';
  return p.beteende === 'aentra' && n ? 'Se pone al costado del ' + n + ' y lo aborda.' : p.beteende === 'ramma' && n ? 'Va derecho contra el ' + n + ' para embestirlo.' : p.beteende === 'avstand' && n ? 'Guarda distancia con el ' + n + ' y tira.' : p.beteende === 'folj' && n ? 'Sigue la estela del ' + n + ' en la línea.' : p.beteende === 'skydda' ? 'Se queda junto a las chatas cañoneras y tira contra lo que se acerque.' : p.beteende === 'retirera' ? 'Va río arriba y deja la batalla.' : n ? 'Va contra el ' + n + ' y tira andanadas.' : 'Lucha por su cuenta.';
}
function kaptenVal(s) { return '<select data-kap="' + s.id + '" class="sj-val liten" aria-label="Capitán del ' + esc(s.namn) + '">' + S.KAPTEN.map(function (k) { return '<option value="' + k.id + '"' + (B.kaptener[s.id] === k.id ? ' selected' : '') + '>' + k.namn + '</option>'; }).join('') + '</select>'; }
function infoText() {
  var s = valt ? S.hitta(B, valt) : null;
  if (!s || !s.f) return '<p>Toca un buque en el mapa para ver cuál es. Toca uno de los tuyos y después uno brasileño, e irá justo contra ese.</p>';
  var skrov = ' Casco ' + Math.round(s.hp * 100) + ' %.', kan = s.f.kan.length + (s.f.kan.length === 1 ? ' cañón.' : ' cañones.');
  if (s.spelare) return '<p><b>' + esc(s.namn) + ', buque insignia.</b> ' + kan + skrov + ' Este lo gobiernas tú. Los demás ven lo que haces: si apuntas bien en el cañón, toda la escuadra tira mejor.</p>';
  if (s.sida === 'br') {
    var mi = Math.max(1, Math.round(((s.angaTid || 0) - B.t) / 60));
    return '<p><b>' + esc(s.namn) + ', ' + s.f.typ + '.</b> ' + kan + skrov + (s.erovrad ? ' Capturado.' : s.ankrad ? ' Está fondeado con el ' + Math.round(s.besattning * 100) + ' % de la tripulación a bordo.' + ((s.angaTid || 0) > B.t + 30 ? ' Tendrá vapor en unos ' + mi + (mi === 1 ? ' minuto.' : ' minutos.') : ' Ya tiene vapor.') : ' En marcha.') + '</p>';
  }
  var p = planen.filter(function (x) { return x.id === s.id; })[0];
  return '<p><b>' + esc(s.namn) + '.</b> ' + kan + skrov + ' ' + (p ? ordText(p) : '') + '</p>' + (p ? '<div class="sj-inforad">' + kaptenVal(s) + (p.egen ? '<button class="knapp liten" data-sj="fritt">Quitar tu orden</button>' : '') + '</div><p class="m-liten">Toca un buque brasileño en el mapa y el ' + esc(s.namn) + ' irá contra él.</p>' : '');
}
function visaFlottan() {
  var AI = FT.SjoAI, kalla = AI ? AI.kalla() : null, arAI = B.doktrin === 'ai', plan = B.fas === 'plan', pl = $('sj-plan'), sc = planOppen && $('sj-pin') ? $('sj-pin').scrollTop : 0, kapOppen = $('sj-kapt') && $('sj-kapt').open, lagOppen = $('sj-laget') && $('sj-laget').open;
  if (!planOppen || $('sj-ruta').style.display !== 'none') { $('sj-ruta').style.display = 'none'; planLage(true); storlek(); kameraPlan(); }
  planen = S.planen(B);
  var h = '<div id="sj-pin"><div class="mh-dag">' + (plan ? 'Antes del ataque, hora ' + klockan() : 'La batalla sigue (en pausa)') + '</div><h2>' + (plan ? (B.slag ? B.slag.rubrik : 'Dale su plan a la escuadra') : 'La escuadra y las órdenes') + '</h2>' + (plan ? medsig() : '');
  h += '<div class="sj-dok">' + S.DOKTRIN.filter(function (d) { return !B.slag || (B.slag.bort.indexOf(d.id) < 0 && d.id !== 'ai'); }).map(function (d) { return '<button data-dok="' + d.id + '"' + (d.id === B.doktrin ? ' class="vald" aria-pressed="true"' : '') + '>' + d.namn + '</button>'; }).join('') + '</div>';
  h += '<p class="m-liten" id="sj-dtext">' + esc(S.DOKTRIN.filter(function (d) { return d.id === B.doktrin; })[0].text) + '</p>';
  if (arAI) {
    h += '<div class="sj-ai"><div class="etikett">Orden al almirante IA</div><textarea id="sj-aitext" rows="3" placeholder="Por ejemplo: El Ygureí y el Paraguarí toman al Amazonas por dos lados. Los pequeños se quedan junto a las chatas y tiran.">' + esc(aiText) + '</textarea>' +
      '<div class="sj-airad">' + (AI && AI.kanRost() ? '<button class="knapp liten" id="sj-mik">🎤 Dictar</button>' : '') + '<button class="knapp liten gron" id="sj-skicka">Enviar la orden</button></div>' +
      '<p class="m-liten" id="sj-kalla">' + (kalla ? 'IA: ' + esc(kalla.namn) + '. Órdenes nuevas más o menos cada 15 segundos durante la batalla.' : 'No se encontró ninguna IA. En claude.ai no hace falta clave. Aquí puedes escribir una clave propia.') + (AI && !AI.kanRost() ? ' Si quieres dictar las órdenes, puedes usar el micrófono del teclado.' : '') + '</p>';
    if (AI && !AI.sample) {
      var inst = AI.inst;
      h += '<details class="sj-byok"' + (kalla ? '' : ' open') + '><summary>Clave propia</summary><select id="sj-lev" class="sj-val">' + AI.LEV.map(function (l) { return '<option value="' + l.id + '"' + (l.id === inst.leverantor ? ' selected' : '') + '>' + l.namn + '</option>'; }).join('') + '</select>' +
        '<input id="sj-nyckel" type="password" autocomplete="off" placeholder="Clave API" value="' + esc(inst.nyckel) + '">' +
        '<input id="sj-modell" placeholder="Nombre del modelo' + (inst.leverantor === 'anthropic' ? ' (claude-sonnet-5-5 si queda vacío)' : '') + '" value="' + esc(inst.modell) + '">' +
        '<input id="sj-adress" placeholder="Dirección (para Azure u otro servicio)" value="' + esc(inst.adress) + '">' +
        '<input id="sj-depl" placeholder="Deployment (solo Azure)" value="' + esc(inst.deployment) + '">' +
        '<button class="knapp liten" id="sj-sparanyckel">Guardar</button><p class="m-liten">La clave se guarda solo en este navegador y se envía directamente al servicio que elegiste. Dentro de claude.ai otros servicios pueden estar bloqueados, pero allí no hace falta clave.</p></details>';
    }
    if (aiLogg.length) h += '<div class="sj-logg">' + aiLogg.slice(-6).map(function (l) { return '<div' + (l.fel ? ' class="fel"' : '') + '><b>' + esc(l.vem) + ':</b> ' + esc(l.text) + '</div>'; }).join('') + '</div>';
  }
  h += '<div id="sj-info">' + infoText() + '</div>';
  if (plan) h += '<p class="sj-lagerad">' + overrText() + '</p>';
  h += '<details id="sj-kapt"' + (kapOppen ? ' open' : '') + '><summary>Los capitanes</summary><table class="sj-kap">' + B.skepp.filter(function (s) { return s.sida === 'py'; }).map(function (s) {
    var st = s.spelare ? 'lo gobiernas tú' : S.aktiv(s) ? Math.round(s.hp * 100) + ' %' : s.status === 'flytt' ? 'dejó la batalla' : 'perdido';
    return '<tr><td>' + esc(s.namn) + '</td><td class="m-liten">' + st + '</td><td>' + (s.spelare ? 'buque insignia' : kaptenVal(s)) + '</td></tr>';
  }).join('') + '</table><p class="m-liten">El cobarde se queda muy lejos y se retira temprano. El temerario embiste y aborda y nunca se rinde. El tipo de capitán vale también para las órdenes del almirante IA.</p></details>';
  if (plan) h += '<details id="sj-laget"' + (lagOppen ? ' open' : '') + '><summary>La situación y cómo se lucha</summary>' + lagetText() + '</details>';
  h += '</div><div class="sj-pfot"><button class="knapp gron" data-sj="' + (plan ? 'anfall' : 'tillbaka') + '">' + (plan ? '¡Al ataque! ▶' : 'Volver a la batalla ▶') + '</button>' + (plan ? '<button class="knapp" data-sj="ut">A la guerra</button>' : '') + '</div>';
  pl.innerHTML = h; $('sj-pin').scrollTop = sc;
  Array.prototype.forEach.call(pl.querySelectorAll('[data-dok]'), function (el) { el.onclick = function () { B.doktrin = el.dataset.dok; visaFlottan(); }; });
  Array.prototype.forEach.call(pl.querySelectorAll('[data-kap]'), function (el) { el.onchange = function () { B.kaptener[el.dataset.kap] = el.value; visaFlottan(); }; });
  var ta = $('sj-aitext'); if (ta) ta.oninput = function () { aiText = ta.value; };
  var sk = $('sj-skicka'); if (sk) sk.onclick = function () { aiText = $('sj-aitext').value; aiSamtycke = true; anropaAI(true); };
  var mk = $('sj-mik'); if (mk) mk.onclick = function () { rostStart(mk); };
  var sn = $('sj-sparanyckel'); if (sn) sn.onclick = function () { var I = FT.SjoAI.inst; I.leverantor = $('sj-lev').value; I.nyckel = $('sj-nyckel').value.trim(); I.modell = $('sj-modell').value.trim(); I.adress = $('sj-adress').value.trim(); I.deployment = $('sj-depl').value.trim(); FT.SjoAI.spara(); visaFlottan(); };
}
function rostStart(knapp) {
  var AI = FT.SjoAI; if (rostObj) { rostObj.stopp(); rostObj = null; knapp.textContent = '🎤 Dictar'; return; }
  var bas = $('sj-aitext').value ? $('sj-aitext').value + ' ' : '';
  knapp.textContent = '■ Dejar de escuchar';
  rostObj = AI.rost(function (t) { $('sj-aitext').value = bas + t; aiText = $('sj-aitext').value; }, function () { rostObj = null; var k = $('sj-mik'); if (k) k.textContent = '🎤 Dictar'; }, function (f) { rostObj = null; var k = $('sj-mik'); if (k) k.textContent = '🎤 Dictar'; aiLogg.push({ vem: 'El micrófono', text: f, fel: true }); });
  if (!rostObj) knapp.textContent = '🎤 Dictar';
}
function anropaAI(manuellt) {
  var AI = FT.SjoAI; if (!AI || aiFlyg || !B) return;
  if (!AI.kalla()) { if (manuellt) { aiLogg.push({ vem: 'El almirante IA', text: 'No se encontró ninguna IA. Escribe una clave propia en Clave propia.', fel: true }); visaFlottan(); } return; }
  aiFlyg = true; aiTimer = 0; setAIStatus('El almirante IA estudia la situación…');
  AI.fraga(B, aiText, aiForra).then(function (r) {
    B.aiOrder = r.order; aiForra = Object.keys(r.order).map(function (id) { var o = r.order[id]; return id + ':' + o.beteende + (o.mal ? '→' + o.mal : ''); }).join(', ');
    r.svar.forEach(function (s) { prat.push({ id: s.skepp, text: s.text, t: tid }); aiLogg.push({ vem: s.namn, text: s.text }); });
    if (r.kommentar) aiLogg.push({ vem: 'El jefe de Estado Mayor', text: r.kommentar });
    setAIStatus(r.kommentar || (Object.keys(r.order).length + ' buques recibieron órdenes nuevas.'));
    if (planOppen) visaFlottan();
  }).catch(function (e) {
    var kod = e && e.code, msg = kod === 'rate_limited' ? 'Demasiadas preguntas por ahora. El almirante IA espera un minuto.' : kod === 'not_granted' ? 'El almirante IA no recibió permiso para preguntarle a Claude. La escuadra pelea por su cuenta.' : 'El almirante IA no respondió: ' + ((e && (e.message || e.code)) || 'error desconocido');
    if (kod === 'rate_limited') aiPaus = 60; if (kod === 'not_granted') B.doktrin = 'fritt'; else if (!kod) aiPaus = 20;
    aiLogg.push({ vem: 'El almirante IA', text: msg, fel: true }); setAIStatus(msg);
    if (planOppen) visaFlottan();
  }).then(function () { aiFlyg = false; });
}
function setAIStatus(t) { var el = $('sj-ailogg'); if (el) el.textContent = t; }

// ═════════ Kamera och pek ═════════
function storlek() { duk = $('sj-duk'); var box = $('sj-box'); DPR = Math.min(2, window.devicePixelRatio || 1); cw = box.clientWidth; ch = box.clientHeight; duk.width = Math.round(cw * DPR); duk.height = Math.round(ch * DPR); duk.style.width = cw + 'px'; duk.style.height = ch + 'px'; c = duk.getContext('2d'); var b = S.KARTA.box; fit = Math.min(cw / (b.x1 - b.x0), ch / (b.y1 - b.y0)); }
function zoomTac() { return klamp(Math.min(cw, ch * 1.6) / 760, fit, fit * 6); }
function kameraTac(direkt) { var t = S.spelare(B); if (!t) return; var z = zoomTac(); if (direkt) { cam.z = z; cam.x = t.x + Math.cos(t.h) * 120; cam.y = t.y; } klampCam(); }
// Planens utsnitt: båda flottorna i bild. Dubbeltryck växlar till hela floden.
function kameraPlan() { var b = S.KARTA.box, t = S.spelare(B); cam.z = klamp(cw / 1750, fit, Math.max(fit, ch / (b.y1 - b.y0))); cam.x = B.fas === 'plan' || !t ? 1085 : t.x + 250; cam.y = (b.y0 + b.y1) / 2; klampCam(); }
function pekaFartyg(sx, sy) {
  var bast = null, bd = 30; B.skepp.forEach(function (s) { if (!S.aktiv(s)) return; var p = W(s.x, s.y), d = Math.hypot(p[0] - sx, p[1] - sy); if (d < bd) { bd = d; bast = s; } });
  if (!bast) return false; var f = valt ? S.hitta(B, valt) : null;
  if (f && f.sida === 'py' && !f.spelare && S.aktiv(f) && bast.sida === 'br' && !bast.erovrad) { S.egenOrder(B, f.id, bast.id); toast(f.namn + ' va contra el ' + bast.namn + '.'); } else valt = bast.id;
  visaFlottan(); return true;
}
function klampCam() { var b = S.KARTA.box; cam.z = klamp(cam.z, fit, fit * 8); var hw = cw / 2 / cam.z, hh = ch / 2 / cam.z; cam.x = (b.x1 - b.x0) / 2 < hw ? (b.x0 + b.x1) / 2 : klamp(cam.x, b.x0 + hw, b.x1 - hw); cam.y = (b.y1 - b.y0) / 2 < hh ? (b.y0 + b.y1) / 2 : klamp(cam.y, b.y0 + hh, b.y1 - hh); }
function W(x, y) { return [(x - cam.x) * cam.z + cw / 2, (y - cam.y) * cam.z + ch / 2]; }
function V(sx, sy) { return [(sx - cw / 2) / cam.z + cam.x, (sy - ch / 2) / cam.z + cam.y]; }
var pek = {}, nyp = null, tryck = null, sistTryck = 0;
function pekNer(e) { ljudStart(); if (e.pointerType === 'mouse' && e.button > 0) { if (e.button === 2 && !planOppen) skjutSida('sty'); else if (e.button === 2) { valt = null; visaFlottan(); } return; } duk.setPointerCapture && duk.setPointerCapture(e.pointerId); var r = duk.getBoundingClientRect(), sx = e.clientX - r.left, sy = e.clientY - r.top; pek[e.pointerId] = { x: sx, y: sy }; var ids = Object.keys(pek); if (ids.length === 2) { tryck = null; var p1 = pek[ids[0]], p2 = pek[ids[1]]; nyp = { d: Math.hypot(p1.x - p2.x, p1.y - p2.y), z: cam.z, mx: (p1.x + p2.x) / 2, my: (p1.y + p2.y) / 2, cx: cam.x, cy: cam.y }; return; } tryck = { x: sx, y: sy, cx: cam.x, cy: cam.y, rorde: false }; }
function pekFlytt(e) { if (!pek[e.pointerId]) return; var r = duk.getBoundingClientRect(), sx = e.clientX - r.left, sy = e.clientY - r.top; pek[e.pointerId] = { x: sx, y: sy }; var ids = Object.keys(pek); if (nyp && ids.length === 2) { var p1 = pek[ids[0]], p2 = pek[ids[1]], d = Math.hypot(p1.x - p2.x, p1.y - p2.y), mx = (p1.x + p2.x) / 2, my = (p1.y + p2.y) / 2, w0 = [(nyp.mx - cw / 2) / nyp.z + nyp.cx, (nyp.my - ch / 2) / nyp.z + nyp.cy]; cam.z = klamp(nyp.z * d / nyp.d, fit, fit * 8); cam.x = w0[0] - (mx - cw / 2) / cam.z; cam.y = w0[1] - (my - ch / 2) / cam.z; klampCam(); manuell = tid; return; } if (tryck && Math.hypot(sx - tryck.x, sy - tryck.y) > 7) { tryck.rorde = true; manuell = tid; cam.x = tryck.cx - (sx - tryck.x) / cam.z; cam.y = tryck.cy - (sy - tryck.y) / cam.z; klampCam(); } }
function skjutSida(sida) { ljudStart(); if (!B || B.fas !== 'strid' || paus || planOppen) return; var t = S.spelare(B); if (t && !S.eld(B, t, sida)) { var ladd = sida === 'sty' ? t.laddS : t.laddB; toast(ladd > 0 ? 'La andanada se está cargando: ' + Math.ceil(ladd) + ' s.' : 'No hay blanco por esa banda.'); } }
function pekUpp(e) { var mus2 = e.pointerType === 'mouse'; if (mus2 && e.button > 0) return; delete pek[e.pointerId]; if (mus2 && tryck && !tryck.rorde && !planOppen && B && B.fas === 'strid') { tryck = null; skjutSida('bab'); return; }      // vänster knapp utan att dra: babords bredsida
  if (nyp) { if (Object.keys(pek).length < 2) nyp = null; tryck = null; return; } if (tryck && !tryck.rorde) { var nu = performance.now(); if (planOppen) { if (pekaFartyg(tryck.x, tryck.y)) sistTryck = 0; else if (nu - sistTryck < 330) { if (cam.z > fit * 1.05) { cam.z = fit; klampCam(); } else kameraPlan(); sistTryck = 0; } else sistTryck = nu; tryck = null; return; } if (nu - sistTryck < 330) { if (folj && cam.z > fit * 1.05) { folj = false; cam.z = fit; klampCam(); } else { folj = true; manuell = -100; } } sistTryck = nu; } tryck = null; }

// ═════════ Terrängen ═════════
function byggTerrang() {
  var G = S.geo(), K = S.KARTA, b = K.box, PX = 1.1, cv = document.createElement('canvas'); cv.width = Math.ceil((b.x1 - b.x0) * PX); cv.height = Math.ceil((b.y1 - b.y0) * PX);
  var g = cv.getContext('2d'), r = FT.Resa ? FT.Resa.rng(1865) : Math.random; g.setTransform(PX, 0, 0, PX, -b.x0 * PX, -b.y0 * PX); g.lineJoin = 'round'; g.lineCap = 'round';
  g.fillStyle = '#3e4a28'; g.fillRect(b.x0, b.y0, b.x1 - b.x0, b.y1 - b.y0);
  for (var i = 0; i < 2600; i++) { var x = b.x0 + r() * (b.x1 - b.x0), y = b.y0 + r() * (b.y1 - b.y0); g.fillStyle = 'rgba(' + (44 + r() * 40 | 0) + ',' + (54 + r() * 34 | 0) + ',' + (26 + r() * 22 | 0) + ',0.35)'; g.beginPath(); g.arc(x, y, 6 + r() * 30, 0, 7); g.fill(); }
  if (K.bukt) { g.fillStyle = 'rgba(132,112,70,0.6)'; g.fillRect(b.x0, b.y0, b.x1 - b.x0, b.y1 - b.y0); }      // torra kullar vid Stilla havet
  // bäcken Riachuelo
  var rx = K.riachuelo.x, top = S.stranden(rx, -1, 0); if (!K.bukt) { g.beginPath(); g.moveTo(top.x, top.y); for (var yy = top.y; yy > b.y0 - 20; yy -= 20) g.lineTo(rx + Math.sin(yy * 0.03) * 25 - (top.y - yy) * 0.2, yy); g.strokeStyle = '#6a5a3c'; g.lineWidth = 40; g.stroke(); g.strokeStyle = '#2f525a'; g.lineWidth = 26; g.stroke(); }
  // floden
  function vag() { g.beginPath(); for (var k = 0; k < G.n; k += 2) { var px = G.x[k] - G.nx[k] * G.wp[k], py = G.y[k] - G.ny[k] * G.wp[k]; k ? g.lineTo(px, py) : g.moveTo(px, py); } for (k = G.n - 1; k >= 0; k -= 2) g.lineTo(G.x[k] + G.nx[k] * G.ws[k], G.y[k] + G.ny[k] * G.ws[k]); g.closePath(); }
  vag(); g.strokeStyle = '#6a5a3c'; g.lineWidth = 22; g.stroke(); g.strokeStyle = '#857250'; g.lineWidth = 10; g.stroke();
  vag(); g.fillStyle = K.bukt ? '#2b5d76' : '#3a5a62'; g.fill();
  g.save(); vag(); g.clip();
  g.strokeStyle = K.bukt ? 'rgba(25,45,55,0)' : 'rgba(25,45,55,0.35)'; g.beginPath(); for (var k2 = 0; k2 < G.n; k2 += 3) { k2 ? g.lineTo(G.x[k2], G.y[k2]) : g.moveTo(G.x[k2], G.y[k2]); } g.lineWidth = 520; g.stroke();
  if (!K.bukt) { g.strokeStyle = 'rgba(120,90,60,0.12)'; g.lineWidth = 900; g.stroke(); }     // Paranás slamfärg
  vag(); g.strokeStyle = 'rgba(110,140,120,0.35)'; g.lineWidth = 30; g.stroke();
  g.restore();
  // ön och sandbanken
  K.oar.forEach(function (o) { g.save(); g.translate(o.x, o.y); g.rotate(o.rot); g.fillStyle = 'rgba(120,160,140,0.35)'; g.beginPath(); g.ellipse(0, 0, o.rx + 26, o.ry + 18, 0, 0, 7); g.fill(); g.fillStyle = '#b39e70'; g.beginPath(); g.ellipse(0, 0, o.rx + 6, o.ry + 5, 0, 0, 7); g.fill(); g.fillStyle = '#44582c'; g.beginPath(); g.ellipse(0, 0, o.rx - 6, o.ry - 6, 0, 0, 7); g.fill(); g.restore(); for (var t = 0; t < 520; t++) { var a = r() * 6.283, rr = Math.sqrt(r()) * 0.9, tx = o.x + Math.cos(a) * o.rx * rr, ty = o.y + Math.sin(a) * o.ry * rr; g.fillStyle = 'rgba(15,20,8,0.4)'; g.beginPath(); g.arc(tx + 2, ty + 2, 4 + r() * 5, 0, 7); g.fill(); g.fillStyle = 'rgb(' + (34 + r() * 16 | 0) + ',' + (54 + r() * 30 | 0) + ',' + (24 + r() * 10 | 0) + ')'; g.beginPath(); g.arc(tx, ty, 4 + r() * 5, 0, 7); g.fill(); } });
  K.sand.forEach(function (o) { g.save(); g.translate(o.x, o.y); g.rotate(o.rot); g.fillStyle = 'rgba(140,170,140,0.38)'; g.beginPath(); g.ellipse(0, 0, o.rx + 24, o.ry + 16, 0, 0, 7); g.fill(); g.fillStyle = '#c3ad7c'; g.beginPath(); g.ellipse(0, 0, o.rx, o.ry, 0, 0, 7); g.fill(); g.restore(); });
  // vass längs kanterna
  for (var k3 = 0; k3 < G.n; k3 += 1) for (var sd = -1; sd <= 1; sd += 2) { if (K.bukt || r() > 0.45) continue; var w = sd < 0 ? G.wp[k3] : G.ws[k3], o2 = sd * (w - 3 - r() * 12); g.fillStyle = r() < 0.5 ? '#3f5e2c' : '#55753a'; g.beginPath(); g.arc(G.x[k3] + G.nx[k3] * o2, G.y[k3] + G.ny[k3] * o2, 2 + r() * 4, 0, 7); g.fill(); }
  // träd på land
  var trad = [];
  for (i = 0; i < (K.bukt ? 900 : 4200); i++) { var x2 = b.x0 + r() * (b.x1 - b.x0), y2 = b.y0 + r() * (b.y1 - b.y0); var fr = S.frihet(x2, y2); if (fr.d > -14) continue; if (Math.abs(x2 - rx) < 60 && y2 < top.y) continue; trad.push([x2, y2, 4 + r() * 7, r()]); }
  trad.forEach(function (t) { g.fillStyle = 'rgba(15,20,8,0.45)'; g.beginPath(); g.arc(t[0] + 3, t[1] + 3, t[2], 0, 7); g.fill(); });
  trad.forEach(function (t) { if (t[3] < 0.1) { g.strokeStyle = '#4f6a2c'; g.lineWidth = 1.5; for (var a3 = 0; a3 < 7; a3++) { var an = a3 * 0.9 + t[0]; g.beginPath(); g.moveTo(t[0], t[1]); g.lineTo(t[0] + Math.cos(an) * t[2] * 1.3, t[1] + Math.sin(an) * t[2] * 1.3); g.stroke(); } return; } g.fillStyle = 'rgb(' + (32 + (t[3] * 18 | 0)) + ',' + (50 + (t[3] * 40 | 0)) + ',' + (22 + (t[3] * 10 | 0)) + ')'; g.beginPath(); g.arc(t[0], t[1], t[2], 0, 7); g.fill(); g.fillStyle = 'rgba(140,170,90,0.18)'; g.beginPath(); g.arc(t[0] - t[2] * 0.3, t[1] - t[2] * 0.3, t[2] * 0.55, 0, 7); g.fill(); });
  var ljus = [];
  // på den västra stranden, Chacosidan, där den brasilianska eskadern ligger
  if (K.bukt) { stadBukt(g, r, K); return { cv: cv, PX: PX, ljus: ljus }; }
  // en vedpatrull i land: några eldar, travar av kapad ved, och båtarna som rodde dit dem. Besättningarna sover ombord.
  for (i = 0; i < (K.riachuelo.x < 0 ? 0 : 4); i++) {
    var lx = 1260 + i * 130 + r() * 50, sp = S.stranden(lx, 1, 26 + r() * 20), v0; g.fillStyle = 'rgba(96,84,52,.55)'; g.beginPath(); g.ellipse(sp.x, sp.y + 4, 34, 15, 0, 0, 7); g.fill();
    for (v0 = 0; v0 < 3; v0++) { var tx = sp.x - 20 + v0 * 15, ty = sp.y + 9 + (v0 % 2) * 4; g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(tx - 5, ty + 2, 12, 4); g.fillStyle = '#7a5632'; g.fillRect(tx - 6, ty - 3, 12, 6); g.fillStyle = '#c79a62'; for (var kl = 0; kl < 4; kl++) { g.beginPath(); g.arc(tx - 4.4 + kl * 3, ty, 1.15, 0, 7); g.fill(); } }
    for (v0 = 0; v0 < 5; v0++) { g.fillStyle = '#20242c'; g.beginPath(); g.arc(sp.x + 6 + r() * 20, sp.y - 2 + r() * 8, 1.7, 0, 7); g.fill(); }
    ljus.push([sp.x - 2, sp.y, 0.7, 'eld']); var bs = S.stranden(lx - 16, 1, -6); g.save(); g.translate(bs.x, bs.y); g.rotate(0.2); g.fillStyle = '#5b4126'; g.beginPath(); g.ellipse(0, 0, 7, 2.3, 0, 0, 7); g.fill(); g.restore();
  }
  // strandtrupperna vid udden
  var bat = []; for (i = 0; i < 4; i++) { var sp2 = S.stranden(K.batteri.x - 60 + i * 45, -1, 22); bat.push(sp2); g.fillStyle = '#7a5a3a'; g.beginPath(); g.ellipse(sp2.x, sp2.y + 6, 20, 6, 0, 0, 7); g.fill(); g.fillStyle = '#5a4028'; g.beginPath(); g.ellipse(sp2.x, sp2.y + 8, 18, 3, 0, 0, 7); g.fill(); g.fillStyle = '#1a1a1a'; for (var gk = -10; gk <= 10; gk += 5) { g.beginPath(); g.arc(sp2.x + gk, sp2.y + 3, 1.5, 0, 7); g.fill(); } }
  var fl = bat[1]; g.strokeStyle = '#5a4028'; g.lineWidth = 1; g.beginPath(); g.moveTo(fl.x, fl.y - 2); g.lineTo(fl.x, fl.y - 18); g.stroke(); g.fillStyle = '#d52b1e'; g.fillRect(fl.x, fl.y - 18, 10, 2.2); g.fillStyle = '#fff'; g.fillRect(fl.x, fl.y - 15.8, 10, 2.2); g.fillStyle = '#0038a8'; g.fillRect(fl.x, fl.y - 13.6, 10, 2.2);
  return { cv: cv, PX: PX, ljus: ljus };
}
function byggStrom() { strom = []; var b = S.KARTA.box; for (var i = 0; i < 260; i++) strom.push(nyStrom(b.x0 + Math.random() * (b.x1 - b.x0), Math.random() * 6)); }
function nyStrom(x, liv) { var G = S.geo(), k = S.narmast(G, x, 470), lat = (Math.random() * 2 - 1) * 0.9, w = lat < 0 ? G.wp[k] : G.ws[k]; return { x: G.x[k] + G.nx[k] * lat * w, y: G.y[k] + G.ny[k] * lat * w, liv: liv || 0, l: 8 + Math.random() * 12 }; }

// ═════════ Fartygen ritas ═════════
function ritaSkepp(sk, z) {
  var f = sk.f, L = f.L, Bt = f.B, br = sk.sida === 'br', hjul = (!br && !f.skruv) || f.hjul, bh = hjul ? Bt * 0.6 : Bt, g = c, s = W(sk.x, sk.y);
  var alfa = sk.status === 'sjunker' ? Math.max(0, 1 - sk.sjunkT / 22) : sk.status === 'sjunken' ? 0 : 1; if (alfa <= 0) return;
  g.save(); g.translate(s[0], s[1]); g.rotate(sk.h + (sk.status === 'sjunker' ? sk.sjunkT * 0.015 : 0)); g.scale(z, z); g.globalAlpha = alfa;
  g.fillStyle = 'rgba(0,0,0,0.35)'; g.beginPath(); g.ellipse(2, 2.5, L * 0.52, bh * 0.62, 0, 0, 7); g.fill();
  function skrov(k) { g.beginPath(); g.moveTo(-L / 2 + 3 * k, -bh / 2 * k); g.lineTo(L * 0.16, -bh / 2 * k); g.quadraticCurveTo(L * 0.4, -bh / 2 * k, L / 2 * k, 0); g.quadraticCurveTo(L * 0.4, bh / 2 * k, L * 0.16, bh / 2 * k); g.lineTo(-L / 2 + 3 * k, bh / 2 * k); g.quadraticCurveTo(-L / 2 * k - 1, bh / 2 * k, -L / 2 * k - 1, 0); g.quadraticCurveTo(-L / 2 * k - 1, -bh / 2 * k, -L / 2 + 3 * k, -bh / 2 * k); g.closePath(); }
  if (hjul) { var px = -L * 0.03, pr = L * 0.11; [-1, 1].forEach(function (sd) { g.fillStyle = br ? '#1f1f22' : '#2c2117'; g.beginPath(); g.moveTo(px - pr, sd * bh / 2); g.lineTo(px - pr * 0.8, sd * Bt / 2); g.lineTo(px + pr * 0.8, sd * Bt / 2); g.lineTo(px + pr, sd * bh / 2); g.closePath(); g.fill(); g.strokeStyle = br ? '#d8c060' : '#c4a46a'; g.lineWidth = 0.5; for (var q = -3; q <= 3; q++) { g.beginPath(); g.moveTo(px, sd * bh / 2); g.lineTo(px + q * pr * 0.26, sd * Bt / 2 * 0.98); g.stroke(); } }); }
  skrov(1); g.fillStyle = br ? '#141418' : '#211913'; g.fill(); g.strokeStyle = br ? 'rgba(235,235,225,0.6)' : 'rgba(205,215,235,0.45)'; g.lineWidth = br ? 1 : 0.7; g.stroke();
  skrov(0.86); g.fillStyle = br ? '#9a8058' : '#8a6c48'; g.fill();
  g.strokeStyle = 'rgba(60,40,20,0.5)'; g.lineWidth = 0.3; for (var pl = -bh * 0.35; pl <= bh * 0.35; pl += 1.6) { g.beginPath(); g.moveTo(-L * 0.42, pl); g.lineTo(L * 0.3, pl); g.stroke(); }
  g.fillStyle = '#222'; var nk = Math.min(5, Math.ceil(f.kan.length / 2)); for (var gk = 0; gk < nk; gk++) { var gx = -L * 0.25 + gk * L * 0.13; g.fillRect(gx, -bh * 0.45, 2.4, 1.4); g.fillRect(gx, bh * 0.45 - 1.4, 2.4, 1.4); }
  g.fillStyle = '#5a4430'; g.fillRect(-L * 0.36, -bh * 0.24, L * 0.14, bh * 0.48);
  var master = br ? [L * 0.3, 0, -L * 0.28] : [L * 0.27, -L * 0.22]; master.forEach(function (mx) { g.strokeStyle = '#6a4c2a'; g.lineWidth = 0.7; g.beginPath(); g.moveTo(mx, -bh * 0.5); g.lineTo(mx, bh * 0.5); g.stroke(); g.fillStyle = '#3a2a18'; g.beginPath(); g.arc(mx, 0, 0.9, 0, 7); g.fill(); });
  g.strokeStyle = '#6a4c2a'; g.lineWidth = 0.6; g.beginPath(); g.moveTo(L / 2, 0); g.lineTo(L / 2 + L * 0.1, 0); g.stroke();
  var skx = br && !f.hjul ? -L * 0.08 : L * 0.05; g.fillStyle = '#0c0c0c'; g.beginPath(); g.arc(skx, 0, bh * 0.15, 0, 7); g.fill(); g.strokeStyle = '#4a4a4a'; g.lineWidth = 0.6; g.stroke();
  if (f.pansar) {      // pansardäck: slät plåt, tornen och skorstenen
    skrov(0.9); g.fillStyle = '#4f5458'; g.fill(); g.strokeStyle = 'rgba(210,220,225,0.35)'; g.lineWidth = 0.5; g.stroke(); g.fillStyle = '#0c0c0c'; g.beginPath(); g.arc(-L * 0.06, 0, bh * 0.15, 0, 7); g.fill();
    if (f.torn) (f.torn === 2 ? [L * 0.2, -L * 0.26] : [L * 0.14]).forEach(function (tx) { g.fillStyle = '#2f3336'; g.beginPath(); g.arc(tx, 0, bh * 0.34, 0, 7); g.fill(); g.strokeStyle = '#9aa4a8'; g.lineWidth = 0.6; g.stroke(); g.fillStyle = '#15171a'; g.fillRect(tx - 1.8, -bh * 0.62, 1.3, bh * 1.24); g.fillRect(tx + 0.6, -bh * 0.62, 1.3, bh * 1.24); });
    else { g.fillStyle = '#2f3336'; g.fillRect(-L * 0.24, -bh * 0.4, L * 0.44, bh * 0.8); g.fillStyle = '#15171a'; for (var kn = 0; kn < 4; kn++) { g.fillRect(-L * 0.2 + kn * L * 0.11, -bh * 0.5, 1.6, 2); g.fillRect(-L * 0.2 + kn * L * 0.11, bh * 0.5 - 2, 1.6, 2); } }
  }
  // flagga i aktern: Paraguays trikolor eller kejsardömet Brasiliens gröna med gul romb
  var fx3 = -L / 2 - 1, paraguay = !br || sk.erovrad;
  if (paraguay) { g.fillStyle = '#d52b1e'; g.fillRect(fx3 - 5, -1.6, 5, 1.1); g.fillStyle = '#fff'; g.fillRect(fx3 - 5, -0.5, 5, 1.1); g.fillStyle = '#0038a8'; g.fillRect(fx3 - 5, 0.6, 5, 1.1); }
  else { g.fillStyle = '#1e8a3e'; g.fillRect(fx3 - 5, -1.6, 5, 3.3); g.fillStyle = '#f2d23c'; g.beginPath(); g.moveTo(fx3 - 4.5, 0); g.lineTo(fx3 - 2.5, -1.4); g.lineTo(fx3 - 0.5, 0); g.lineTo(fx3 - 2.5, 1.4); g.closePath(); g.fill(); }
  // skador: rök och eld
  g.restore();
  g.globalAlpha = 1;
}
function ritaPram(p, z) {
  if (p.status !== 'ok' && !(p.sjunkT < 20)) return;
  var g = c, s = W(p.x, p.y), L = S.CHATA.L, Bp = S.CHATA.B; g.save(); g.translate(s[0], s[1]); g.rotate(p.h); g.scale(z, z); g.globalAlpha = p.status === 'ok' ? 1 : Math.max(0, 1 - (p.sjunkT || 0) / 20);
  g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(-L / 2 + 1.5, -Bp / 2 + 1.5, L, Bp); g.fillStyle = '#3b2a18'; g.fillRect(-L / 2, -Bp / 2, L, Bp); g.fillStyle = '#6b5032'; g.fillRect(-L / 2 + 2, -Bp / 2 + 1, L - 4, Bp - 2);
  g.fillStyle = '#1a1a1a'; g.beginPath(); g.arc(0, 0, 2.8, 0, 7); g.fill(); g.fillRect(0, -0.9, 7, 1.8); g.strokeStyle = '#7a6040'; g.lineWidth = 0.5; g.beginPath(); g.moveTo(-L / 2, 0); g.lineTo(-L / 2 - 6, 0); g.stroke();
  g.restore(); g.globalAlpha = 1;
}
var upptagna = [];
function etikett(txt, x, y, farg, fet, hp) { var g = c; g.font = (fet ? 'bold ' : '') + '11px Arial'; g.textAlign = 'center'; var w = g.measureText(txt).width + 10; var kol = upptagna.some(function (u) { return Math.abs(u[0] - x) < (u[2] + w) / 2 && Math.abs(u[1] - y) < 15; }); if (kol) { y += 15; kol = upptagna.some(function (u) { return Math.abs(u[0] - x) < (u[2] + w) / 2 && Math.abs(u[1] - y) < 15; }); } if (kol && !fet) return; upptagna.push([x, y, w]); g.fillStyle = 'rgba(12,10,6,0.75)'; g.beginPath(); if (g.roundRect) g.roundRect(x - w / 2, y - 8, w, 15, 4); else g.rect(x - w / 2, y - 8, w, 15); g.fill(); g.strokeStyle = farg; g.lineWidth = fet ? 1.5 : 0.8; g.stroke(); if (hp != null && hp < 0.995) { g.fillStyle = 'rgba(0,0,0,.75)'; g.fillRect(x - w / 2, y + 8, w, 5); g.fillStyle = hp > 0.6 ? '#8fd06a' : hp > 0.3 ? '#f0c040' : '#ff6a4a'; g.fillRect(x - w / 2 + 1, y + 9, Math.max(1, (w - 2) * hp), 3); } g.fillStyle = '#fff2d8'; g.fillText(txt, x, y + 3.5); }
var sprites = {};
function sprite(col) { if (sprites[col]) return sprites[col]; var cv = document.createElement('canvas'); cv.width = cv.height = 64; var g = cv.getContext('2d'), rad = g.createRadialGradient(32, 32, 0, 32, 32, 32); rad.addColorStop(0, 'rgba(' + col + ',1)'); rad.addColorStop(0.45, 'rgba(' + col + ',0.45)'); rad.addColorStop(1, 'rgba(' + col + ',0)'); g.fillStyle = rad; g.fillRect(0, 0, 64, 64); return (sprites[col] = cv); }
function glod(x, y, r, col, a) { var s = W(x, y), rr = r * cam.z; if (a <= 0.005 || s[0] < -rr || s[0] > cw + rr || s[1] < -rr || s[1] > ch + rr) return; c.globalAlpha = Math.min(1, a); c.drawImage(sprite(col), s[0] - rr, s[1] - rr, rr * 2, rr * 2); c.globalAlpha = 1; }

function rita() {
  if (!B || !c) return;
  var g = c, z = cam.z, b = S.KARTA.box;
  g.setTransform(DPR, 0, 0, DPR, 0, 0);
  if (skak > 0) g.translate((Math.random() - 0.5) * skak * 8, (Math.random() - 0.5) * skak * 8);
  g.fillStyle = planOppen ? '#2b351d' : '#0d1208'; g.fillRect(-10, -10, cw + 20, ch + 20);
  var o = W(b.x0, b.y0); g.drawImage(terr.cv, o[0], o[1], (b.x1 - b.x0) * z, (b.y1 - b.y0) * z);
  // strömmen
  g.lineCap = 'round';
  strom.forEach(function (s) { var p1 = W(s.x, s.y); if (p1[0] < -20 || p1[0] > cw + 20 || p1[1] < -20 || p1[1] > ch + 20) return; var w = S.vatten(s.x, s.y), wl = Math.hypot(w.x, w.y) || 1, a = Math.sin(Math.PI * Math.min(1, s.liv / 6)) * 0.25, p2 = W(s.x - w.x / wl * s.l, s.y - w.y / wl * s.l); g.strokeStyle = 'rgba(170,205,215,' + a + ')'; g.lineWidth = Math.max(0.6, 0.6 * z); g.beginPath(); g.moveTo(p1[0], p1[1]); g.lineTo(p2[0], p2[1]); g.stroke(); });
  // kölvatten
  B.skepp.forEach(function (sk) { var sp = spar[sk.id]; if (!sp || sp.length < 2) return; for (var j = 0; j < sp.length; j++) { var q = sp[j], ag = tid - q.t, s2 = W(q.x, q.y); if (q.v < 0.3) continue; g.fillStyle = 'rgba(225,238,242,' + (0.12 * (1 - ag / 16) * Math.min(1, q.v / 3)) + ')'; g.beginPath(); g.arc(s2[0], s2[1], (sk.f.B * 0.3 + ag * 0.7) * z, 0, 7); g.fill(); } });
  // natten
  var lj = planOppen ? Math.max(0.8, B.ljus) : B.ljus, mr = 112 + lj * 143 | 0, mg = 126 + lj * 129 | 0, mb = 172 + lj * 83 | 0;
  g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgb(' + Math.min(255, mr) + ',' + Math.min(255, mg) + ',' + Math.min(255, mb) + ')'; g.fillRect(-10, -10, cw + 20, ch + 20); g.globalCompositeOperation = 'source-over';
  // ljus
  g.globalCompositeOperation = 'lighter'; var natt = 1 - lj;
  terr.ljus.forEach(function (l) { glod(l[0], l[1], 18, '255,160,70', (0.25 + 0.08 * Math.sin(tid * 6 + l[0])) * natt * (B.t < 400 || B.overr >= 2 ? 1 : 0.4)); });
  B.skepp.forEach(function (sk) { if (!S.aktiv(sk) && sk.status !== 'sjunker') return; glod(sk.x, sk.y, 16, '255,190,110', 0.18 * natt); if (sk.hp < 0.3 && S.aktiv(sk)) glod(sk.x, sk.y, 26, '255,120,40', 0.35 + 0.15 * Math.sin(tid * 9 + sk.x)); });
  fx.forEach(function (f) { if (f.typ === 'blixt') glod(f.x, f.y, f.r || 40, '255,210,140', 0.9 * (1 - f.age / f.liv)); });
  g.globalCompositeOperation = 'source-over';
  // bredsidornas bågar för Tacuarí
  var tac = S.spelare(B);
  if (tac && S.aktiv(tac) && B.fas !== 'slut' && !planOppen) ['bab', 'sty'].forEach(function (sida) {
    var dir = tac.h + (sida === 'sty' ? Math.PI / 2 : -Math.PI / 2), redo = (sida === 'sty' ? tac.laddS : tac.laddB) <= 0, mal = S.ibagen(B, tac, sida), s = W(tac.x, tac.y), r = S.RACKVIDD * z;
    g.fillStyle = redo ? (mal.length ? 'rgba(120,230,120,0.16)' : 'rgba(200,220,200,0.07)') : 'rgba(160,160,160,0.05)';
    g.beginPath(); g.moveTo(s[0], s[1]); g.arc(s[0], s[1], r, dir - S.BAG, dir + S.BAG); g.closePath(); g.fill();
    g.strokeStyle = redo ? (mal.length ? 'rgba(140,240,140,0.6)' : 'rgba(220,230,220,0.25)') : 'rgba(180,180,180,0.15)'; g.lineWidth = 1; g.stroke();
    if (redo) mal.slice(0, 3).forEach(function (m, n) { var ms = W(m.m.x, m.m.y), forst = n === 0 && !B.ovning; if (n && !B.ovning) return; g.strokeStyle = 'rgba(140,240,140,0.95)'; g.lineWidth = forst ? 2.6 : 2; g.beginPath(); g.arc(ms[0], ms[1], Math.max(10, (m.m.f ? m.m.f.L : 20) * 0.6 * z), 0, 7); g.stroke(); });
  });
  // pråmar och fartyg
  B.chator.forEach(function (p) { ritaPram(p, z); });
  B.skepp.forEach(function (sk) { if (sk.status !== 'flytt') ritaSkepp(sk, planOppen ? Math.max(z, Math.min(0.32, z * 1.35)) : z); });
  // äntring: linor mellan fartygen
  B.skepp.forEach(function (sk) { if (!sk.aentring) return; var m = S.hitta(B, sk.aentring.mal); if (!m) return; var a = W(sk.x, sk.y), bb = W(m.x, m.y); g.strokeStyle = 'rgba(255,230,170,0.8)'; g.lineWidth = 1.2; for (var i = -1; i <= 1; i++) { g.beginPath(); g.moveTo(a[0] + i * 6 * Math.cos(sk.h), a[1] + i * 6 * Math.sin(sk.h)); g.lineTo(bb[0] + i * 6 * Math.cos(m.h), bb[1] + i * 6 * Math.sin(m.h)); g.stroke(); } var mid = [(a[0] + bb[0]) / 2, (a[1] + bb[1]) / 2], p = klamp(sk.aentring.p, 0, 1); g.fillStyle = 'rgba(0,0,0,0.6)'; g.fillRect(mid[0] - 20, mid[1] - 18, 40, 5); g.fillStyle = '#f0c040'; g.fillRect(mid[0] - 20, mid[1] - 18, 40 * p, 5); });
  // kulor i luften
  B.kulor.forEach(function (k) { if (B.t < k.t0) return; var f = klamp((B.t - k.t0) / (k.t1 - k.t0), 0, 1), x = k.x0 + (k.x1 - k.x0) * f, y = k.y0 + (k.y1 - k.y0) * f, hojd = Math.sin(Math.PI * f) * 14, s = W(x, y); g.fillStyle = 'rgba(0,0,0,0.3)'; g.beginPath(); g.arc(s[0], s[1], Math.max(1, 1.1 * z), 0, 7); g.fill(); g.fillStyle = B.ovning ? '#f1ead6' : '#151515'; g.beginPath(); g.arc(s[0], s[1] - hojd * z, Math.max(1.2, (B.ovning ? 2.2 : 1.3) * z), 0, 7); g.fill(); });
  // rök
  rok.forEach(function (p) { var s = W(p.x, p.y); if (s[0] < -80 || s[0] > cw + 80 || s[1] < -80 || s[1] > ch + 80) return; if (p.gnista) { g.fillStyle = 'rgba(255,170,70,' + (1 - p.age / p.liv) + ')'; g.fillRect(s[0], s[1], 1.6, 1.6); return; } var a = p.a * (1 - p.age / p.liv); g.fillStyle = 'rgba(' + p.col + ',' + a + ')'; g.beginPath(); g.arc(s[0], s[1], p.r * z, 0, 7); g.fill(); });
  // effekter
  fx.forEach(function (f) {
    var s = W(f.x, f.y), a = 1 - f.age / f.liv;
    if (f.typ === 'ring') { g.strokeStyle = 'rgba(230,240,245,' + a * 0.7 + ')'; g.lineWidth = 1.6; g.beginPath(); g.arc(s[0], s[1], (3 + f.age * (f.str || 12)) * z, 0, 7); g.stroke(); }
    else if (f.typ === 'kolumn') { var hh = Math.sin(Math.PI * Math.min(1, f.age / f.liv)); g.fillStyle = 'rgba(235,245,250,' + (0.85 * a) + ')'; g.beginPath(); g.ellipse(s[0], s[1] - hh * 5 * z, (2 + f.age * 3) * z * (f.stor || 1), (2.5 + hh * 8) * z * (f.stor || 1), 0, 0, 7); g.fill(); }
    else if (f.typ === 'flisa') { g.fillStyle = 'rgba(150,110,60,' + a + ')'; g.save(); g.translate(s[0], s[1]); g.rotate(f.age * f.rv); g.fillRect(-1.5 * z, -0.4 * z, 3 * z, 0.8 * z); g.restore(); }
    else if (f.typ === 'jord') { g.fillStyle = 'rgba(110,85,55,' + a * 0.6 + ')'; g.beginPath(); g.arc(s[0], s[1], (2 + f.age * 6) * z, 0, 7); g.fill(); }
    else if (f.typ === 'vrak') { g.fillStyle = 'rgba(90,70,45,' + a + ')'; g.fillRect(s[0], s[1], 2.5 * z, 0.8 * z); }
  });
  // dimma
  if (B.dimma > 0 && !planOppen) { var dsp = sprite('205,210,215'); g.globalAlpha = 0.5 * B.dimma; for (var di = 0; di < 30; di++) { var fx0 = b.x0 + ((di * 233.3 + tid * (5 + di % 3)) % (b.x1 - b.x0 + 400)) - 200, fy0 = b.y0 + (di * 137.7 % (b.y1 - b.y0)), rr2 = (160 + (di * 37 % 120)) * z, s3 = W(fx0, fy0); g.drawImage(dsp, s3[0] - rr2, s3[1] - rr2, rr2 * 2, rr2 * 2); } g.globalAlpha = 1; g.fillStyle = 'rgba(190,195,200,' + (0.15 * B.dimma) + ')'; g.fillRect(-10, -10, cw + 20, ch + 20); }
  // namn och kaptenernas svar
  if (planOppen) { ritaPlan(); g.setTransform(1, 0, 0, 1, 0, 0); return; }
  upptagna = [];
  if (tac && S.aktiv(tac)) { var ts = W(tac.x, tac.y); etikett((B.ovning ? '' : '★ ') + tac.namn + ' · ' + S.ORD[tac.ord], ts[0], ts[1] + tac.f.B * 0.7 * z + 12, '#f2c94c', true, B.ovning ? null : tac.hp); }
  B.skepp.forEach(function (sk) { if (sk.spelare || sk.status === 'flytt' || sk.status === 'sjunken') return; var s = W(sk.x, sk.y); if (s[0] < -30 || s[0] > cw + 30 || s[1] < -30 || s[1] > ch + 30) return; var br = sk.sida === 'br'; var txt = sk.kort + (sk.erovrad ? ' (tomado)' : sk.status === 'sjunker' ? ' (se hunde)' : sk.status === 'grund' ? ' (varado)' : sk.ankrad ? ' ⚓' : ''); etikett(txt, s[0], s[1] + sk.f.B * 0.7 * z + 12, br && !sk.erovrad ? '#7fd08a' : '#e8c070', false, B.ovning || !S.aktiv(sk) ? null : sk.hp); });
  prat = prat.filter(function (p) { return tid - p.t < (p.liv || 7); });
  prat.forEach(function (p, i) {
    var sk = S.hitta(B, p.id); if (!sk) return; var s = W(sk.x, sk.y), y = s[1] - sk.f.B * 0.6 * z - 18 - i * 4, el = $('sj-toast');
    if (p.sv && el.offsetHeight && +getComputedStyle(el).opacity > 0.03) y = Math.min(y, el.getBoundingClientRect().top - duk.getBoundingClientRect().top - 8);      // ovanför meddelandet, inte bakom det
    bubbla(p.text, s[0], y, p.sv);
  });
  minikarta();
  g.setTransform(1, 0, 0, 1, 0, 0);
}
// ═════════ Planen på kartan ═════════
function skrift(t, x, y, stl, farg, vinkel, just) { var g = c; g.save(); g.translate(x, y); if (vinkel) g.rotate(vinkel); g.font = stl; g.textAlign = just || 'center'; g.lineJoin = 'round'; g.lineWidth = 3.4; g.strokeStyle = 'rgba(8,12,8,.8)'; g.strokeText(t, 0, 0); g.fillStyle = farg; g.fillText(t, 0, 0); g.restore(); }
function pil(x0, y0, x1, y1, boj, farg, tjock, spets) {
  var g = c, mx = (x0 + x1) / 2, my = (y0 + y1) / 2, L = Math.hypot(x1 - x0, y1 - y0) || 1; mx += -(y1 - y0) / L * boj; my += (x1 - x0) / L * boj; var a = Math.atan2(y1 - my, x1 - mx);
  function drag(f, w) { g.strokeStyle = f; g.lineWidth = w; g.setLineDash(spets ? [9, 6] : [3, 5]); g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(mx, my, x1, y1); g.stroke(); g.setLineDash([]); if (spets) { g.beginPath(); g.moveTo(x1 - Math.cos(a - 0.5) * 10, y1 - Math.sin(a - 0.5) * 10); g.lineTo(x1, y1); g.lineTo(x1 - Math.cos(a + 0.5) * 10, y1 - Math.sin(a + 0.5) * 10); g.stroke(); } }
  g.lineCap = 'round'; drag('rgba(10,8,4,.6)', tjock + 2.5); drag(farg, tjock);
}
function ritaPlan() {
  var g = c, z = cam.z, K = S.KARTA, b = K.box, liten = z < 0.5, kl = 'italic ' + (liten ? 12 : 15) + 'px Georgia, serif', lf = 'rgba(240,230,196,.95)', p, i;
  // platserna
  if (!liten && K.riachuelo.x > 0) { var ra = S.stranden(K.riachuelo.x, -1, 190); p = W(ra.x + 75, ra.y); skrift('Riachuelo', p[0], p[1], kl, '#bfe0e6'); if (!K.bukt) { var ch0 = S.stranden(820, 1, 60); p = W(ch0.x, ch0.y); skrift('Chaco', p[0], p[1], kl, '#d8cfa4'); } }
  p = W(1130, b.y0 + 60); if (!liten && !B.slag) skrift('Campamento brasileño', p[0], p[1], kl, lf);
  K.oar.forEach(function (o) { p = W(o.x, o.y); skrift(o.namn, p[0], p[1] + 4, kl, lf); });
  K.sand.forEach(function (o) { p = W(o.x, o.y); skrift('Banco de arena', p[0], p[1] + (liten ? 16 : 30), kl, '#f2dca0'); });
  p = W(K.batteri.x, S.stranden(K.batteri.x, -1, 22).y); skrift(K.strand || 'Tropas de costa', p[0], p[1] - 12, kl, '#ffcf8a');
  p = W(620, 790); skrift(K.flod || 'Paraná', p[0], p[1], 'italic ' + (liten ? 15 : 22) + 'px Georgia, serif', '#a9ccd6'); var q = W(900, 790); pil(p[0] + (liten ? 32 : 46), p[1] - 5, Math.max(q[0], p[0] + 84), p[1] - 5, 0, 'rgba(169,204,214,.9)', 1.6, true);
  var lev = B.chator.filter(function (x) { return x.status === 'ok'; }); if (lev.length) { var cx = 0, cy = 1e9; lev.forEach(function (x) { cx += x.x; cy = Math.min(cy, x.y); }); p = W(cx / lev.length, cy); skrift('Chatas cañoneras', p[0], p[1] - 10, kl, '#ffcf8a'); }
  // vart de egna fartygen är på väg
  planen = S.planen(B); planen.forEach(function (o, n) {
    if (!o.till) return; var s = S.hitta(B, o.id), a = W(s.x, s.y), t = W(o.till.x, o.till.y), v = valt === o.id, i2 = n - (planen.length - 1) / 2;
    pil(a[0], a[1], t[0], t[1], o.beteende === 'folj' ? 0 : i2 * (liten ? 7 : 16), v ? '#fff3b0' : o.egen ? '#8fe0ff' : 'rgba(255,206,120,.85)', v || o.egen ? 2.8 : 1.8, o.beteende !== 'folj');
  });
  // fartygen: namnen på snedden så att alla ryms
  B.skepp.forEach(function (sk, n) {
    if (!S.aktiv(sk)) return; var s = W(sk.x, sk.y); if (s[0] < -40 || s[0] > cw + 40) return; var br = sk.sida === 'br' && !sk.erovrad, farg = sk.spelare ? '#ffe070' : br ? '#9fe8a8' : '#ffc890', r = Math.max(8, sk.f.L * 0.62 * z), t = (sk.spelare ? '★ ' : '') + sk.kort, upp = br || z >= 0.85 ? -1 : n % 2 ? 1 : -1;
    g.strokeStyle = farg; g.globalAlpha = valt === sk.id ? 1 : 0.75; g.lineWidth = valt === sk.id ? 3 : 1.2; g.beginPath(); g.arc(s[0], s[1], r, 0, 7); g.stroke(); g.globalAlpha = 1;
    if (z >= 0.85) skrift(t, s[0], s[1] + r + 13, 'bold 13px Arial', farg); else skrift(t, s[0] + 4, s[1] + upp * (r + 3) + (upp > 0 ? 6 : 0), (sk.spelare ? 'bold ' : '') + (liten ? 11 : 13) + 'px Arial', farg, upp < 0 ? -0.9 : 0.7, 'left');
    if (sk.hp < 0.995) { g.fillStyle = 'rgba(0,0,0,.7)'; g.fillRect(s[0] - 12, s[1] + r, 24, 4); g.fillStyle = sk.hp > 0.6 ? '#8fd06a' : sk.hp > 0.3 ? '#f0c040' : '#ff6a4a'; g.fillRect(s[0] - 11, s[1] + r + 1, 22 * sk.hp, 2); }
  });
  // väderstreck (norr är uppströms, åt vänster) och skala
  var nx = cw - 34, ny = ch - 30; g.fillStyle = 'rgba(14,16,10,.7)'; g.beginPath(); g.arc(nx, ny, 20, 0, 7); g.fill(); g.strokeStyle = 'rgba(240,212,138,.7)'; g.lineWidth = 1; g.stroke(); g.fillStyle = '#f0d48a'; g.beginPath(); g.moveTo(nx - 15, ny); g.lineTo(nx + 3, ny - 5); g.lineTo(nx, ny); g.lineTo(nx + 3, ny + 5); g.closePath(); g.fill(); g.font = 'bold 10px Arial'; g.textAlign = 'center'; g.fillText('N', nx + 9, ny + 3.5);
  var m = z > 0.5 ? 200 : 500, sx = cw - 66 - m * z, sy = ch - 18; g.strokeStyle = '#f0e6c4'; g.lineWidth = 2; g.beginPath(); g.moveTo(sx, sy - 4); g.lineTo(sx, sy); g.lineTo(sx + m * z, sy); g.lineTo(sx + m * z, sy - 4); g.stroke(); skrift(m + ' m', sx + m * z / 2, sy - 6, '11px Arial', '#f0e6c4');
  if (cam.z > fit * 1.1) minikarta(ch - 8);
}
function bubbla(t, x, y, sv) {      // sv: översättning under ett rop på ett annat språk
  var g = c; function bryt(t2, f, n) { g.font = f; var ut = [], rad = ''; t2.split(' ').forEach(function (w) { if (rad && (rad + ' ' + w).length > n) { ut.push(rad); rad = w; } else rad = rad ? rad + ' ' + w : w; }); if (rad) ut.push(rad); return ut.map(function (r) { return { t: r, f: f, w: g.measureText(r).width }; }); }
  var rader = bryt(t, (sv ? 'bold ' : '') + '11px Arial', 28), nt = rader.length; if (sv) rader = rader.concat(bryt(sv, 'italic 11px Arial', 30));
  var w2 = Math.max.apply(null, rader.map(function (r) { return r.w; })) + 12, h = rader.length * 13 + 6; x = klamp(x, w2 / 2 + 4, cw - w2 / 2 - 4); y = klamp(y, h + 4, ch - 4);
  g.fillStyle = sv ? 'rgba(226,240,220,0.95)' : 'rgba(250,244,226,0.93)'; g.beginPath(); if (g.roundRect) g.roundRect(x - w2 / 2, y - h, w2, h, 6); else g.rect(x - w2 / 2, y - h, w2, h); g.fill(); if (sv) { g.strokeStyle = '#2e7a3c'; g.lineWidth = 1.2; g.stroke(); }
  g.textAlign = 'center'; rader.forEach(function (r, i) { g.font = r.f; g.fillStyle = i < nt ? '#1c2a14' : '#4c5a40'; if (!sv) g.fillStyle = '#2a1f10'; g.fillText(r.t, x, y - h + 15 + i * 13); });
}
function minikarta(nere) {
  var g = c, b = S.KARTA.box, mw = Math.min(170, cw * 0.32), mh = mw * (b.y1 - b.y0) / (b.x1 - b.x0), x0 = 8, y0 = nere ? nere - mh : 8, sx = mw / (b.x1 - b.x0);
  g.fillStyle = 'rgba(10,12,8,0.7)'; g.fillRect(x0 - 2, y0 - 2, mw + 4, mh + 4);
  g.drawImage(terr.cv, x0, y0, mw, mh);
  g.fillStyle = 'rgba(10,20,40,0.35)'; g.fillRect(x0, y0, mw, mh);
  B.chator.forEach(function (p) { if (p.status !== 'ok') return; g.fillStyle = '#c09050'; g.fillRect(x0 + (p.x - b.x0) * sx - 1, y0 + (p.y - b.y0) * sx - 1, 2, 2); });
  B.skepp.forEach(function (sk) { if (sk.status === 'sjunken' || sk.status === 'flytt') return; g.fillStyle = sk.spelare ? '#ffe070' : sk.sida === 'br' && !sk.erovrad ? '#70e080' : '#ff8a60'; var r = sk.spelare ? 3 : 2; g.fillRect(x0 + (sk.x - b.x0) * sx - r / 2, y0 + (sk.y - b.y0) * sx - r / 2, r, r); });
  var v0 = V(0, 0), v1 = V(cw, ch); g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 1; g.strokeRect(x0 + (v0[0] - b.x0) * sx, y0 + (v0[1] - b.y0) * sx, (v1[0] - v0[0]) * sx, (v1[1] - v0[1]) * sx);
}

// ═════════ Panelen: Tacuarís roder, telegraf och kanoner ═════════
var ORDPOS = [10, 30, 50, 70, 90];
function nalPos(sk) { var v = sk.v / S.vmaxE(sk), O = S.ORD_V; if (v <= O[0]) return ORDPOS[0]; for (var k = 0; k < 4; k++) if (v <= O[k + 1]) return ORDPOS[k] + (ORDPOS[k + 1] - ORDPOS[k]) * (v - O[k]) / (O[k + 1] - O[k]); return ORDPOS[4]; }
function panelRam() {
  if (!B) return; var tac = S.spelare(B); if (!tac) return;
  var ss = $('sj-sikte'), sv = S.siktVinst(B), kv = B.ovning ? 0 : Math.max(0, Math.ceil(B.kanon.nasta - B.kanon.spelT)), st2 = B.ovning ? '' : '★ Buque insignia. ' + (B.sikte == null ? 'La escuadra tira como tiras tú. ' : 'Puntería ' + Math.round(B.sikte * 100) + ' %: tus balas ' + tatare(sv.egen) + ', las de la escuadra ' + tatare(sv.flottan) + '. ') + (kv ? 'El cañón en ' + Math.floor(kv / 60) + ':' + ('0' + kv % 60).slice(-2) + '.' : S.tyst(B) ? 'El cañón espera hasta que suene la alarma.' : 'El cañón espera un buque a menos de ' + S.KANON.hall + ' m.');
  if (ss.textContent !== st2) ss.textContent = st2;
  var bs = $('sj-tel').querySelectorAll('button'); for (var k = 0; k < bs.length; k++) bs[k].classList.toggle('pa', k === tac.ord);
  $('sj-nal').style.left = nalPos(tac) + '%';
  var d = tac.dmg, st = !S.aktiv(tac) ? (B.slag ? 'Se perdió el buque insignia' : 'El Tacuarí se perdió') : tac.aentring ? 'Abordando ' + (S.hitta(B, tac.aentring.mal) || {}).namn + ' …' : tac.status === 'grund' ? '¡Varado!' : 'Casco ' + Math.round(tac.hp * 100) + ' %' + (d.fart > 0.04 ? ' · ruedas −' + Math.round(d.fart * 45) + ' %' : '') + (d.man > 0.04 ? ' · timón dañado' : '') + (d.eld > 0.04 ? ' · cañones dañados' : '') + ' · ' + tac.v.toFixed(1).replace('.', ',') + ' m/s';
  if (B.ovning) st = tac.status === 'grund' ? '¡Varado!' : 'Impactos: ' + tac.namn + ' ' + B.ovning.traff.py + ' · Esmeralda ' + B.ovning.traff.br + ' · el primero en llegar a ' + B.ovning.mal + ' · ' + tac.v.toFixed(1).replace('.', ',') + ' m/s';
  var el = $('sj-tac'); if (el.textContent !== st) el.textContent = st;
  $('sj-hp').style.width = Math.round((B.ovning ? Math.min(1, B.ovning.traff.py / B.ovning.mal) : tac.hp) * 100) + '%';
  [['bab', 'sj-eldB', 'laddB'], ['sty', 'sj-eldS', 'laddS']].forEach(function (x) {
    var btn = $(x[1]), ladd = tac[x[2]], max = S.LADDTID * (1 + 0.8 * tac.dmg.eld), p = ladd > 0 ? 1 - ladd / max : 1, mal = S.ibagen(B, tac, x[0]).length;
    btn.style.setProperty('--p', Math.round(p * 100) + '%'); btn.classList.toggle('redo', p >= 1); btn.classList.toggle('mal', p >= 1 && mal > 0);
    btn.querySelector('em').textContent = p >= 1 ? (mal ? mal + ' blancos en el arco' : 'cargada') : 'cargando…';
  });
  $('sj-loss').style.display = tac.status === 'grund' && !tac.permanent ? '' : 'none';
  var ka = B.fas === 'strid' ? S.kanAentra(B, tac) : null, ab = $('sj-aentra'); ab.style.display = ka ? '' : 'none'; if (ka) ab.textContent = 'Lanzar los garfios: abordar ' + ka.namn + '!';
  var rv = $('sj-roder'); if (document.activeElement !== rv && !rv._drar) rv.value = Math.round(tac.rodMal * 100);
  $('sj-rodvis').style.left = (50 + tac.rod * 50) + '%';
  var br = B.skepp.filter(function (s) { return s.sida === 'br'; }), brS = br.filter(function (s) { return s.status === 'sjunker' || s.status === 'sjunken'; }).length, brE = br.filter(function (s) { return s.erovrad; }).length, brG = br.filter(function (s) { return s.permanent; }).length;
  var pyF = B.skepp.filter(function (s) { return s.sida === 'py' && (s.status === 'sjunker' || s.status === 'sjunken'); }).length;
  $('sj-lage').textContent = B.ovning ? 'Sacos de algodón: ' + B.ovning.traff.py + '–' + B.ovning.traff.br + ' · ' + Math.max(0, Math.ceil((B.ovning.langd - B.t) / 60 / S.TIDSSKALA * 10) / 10).toFixed(1).replace('.', ',') + ' min restantes' : 'Brasil: ' + brS + ' hundidos' + (brE ? ', ' + brE + ' tomados' : '') + (brG ? ', ' + brG + ' varado' : '') + ' · Paraguay: ' + pyF + ' perdidos';
  var vilar = B.ovning || B.slag || B.fas !== 'strid' ? [] : br.filter(function (x) { return x.ankrad && S.aktiv(x) && !x.erovrad; }), an = $('sj-anga');      // så länge de ligger för ankar: hur lång tid det är kvar
  if (vilar.length) { var kv = Math.max(0, Math.min.apply(null, vilar.map(function (x) { return x.angaTid; })) - B.t), km = Math.ceil(kv / 60), at = vilar.length + ' barcos siguen' + ' fondeados. ' + (S.tyst(B) ? 'Están dormidos. El primer disparo los despertará.' : kv > 20 ? 'Vapor en ' + km + (km === 1 ? ' minuto.' : ' minutos.') : '¡Ya tienen vapor!'); if (an.textContent !== at) an.textContent = at; an.className = kv > 150 ? 'gron' : kv > 20 ? 'gul' : 'rod'; } else if (an.textContent) { an.textContent = ''; an.className = ''; }
  var m = Math.round(B.klocka0 + B.t / 60); $('sj-klocka').textContent = Math.floor(m / 60) + '.' + ('0' + (m % 60)).slice(-2);
  $('sj-paus').textContent = paus ? '▶' : '❚❚'; $('sj-snabb').textContent = snabb ? '×2 activado' : '×2'; $('sj-snabb').classList.toggle('pa', snabb); $('sj-ljud').textContent = ljudPa ? '🔊' : '🔇'; $('sj-ljud').setAttribute('aria-label', ljudPa ? 'Sonido activado' : 'Sonido apagado');
  var dok = S.DOKTRIN.filter(function (x) { return x.id === B.doktrin; })[0]; $('sj-flottan').textContent = 'La escuadra: ' + (dok ? dok.namn : '') + ' ▾'; $('sj-flottan').style.display = B.ovning ? 'none' : '';
  ovTips(tac);
}

function tatare(p) { return p > 0 ? p + ' % más juntas' : p < 0 ? -p + ' % más dispersas' : 'como antes'; }

// ═════════ Stunden vid kanonen ═════════
function tillKanonen(m) {
  var t = S.spelare(B), Kn = FT.SjoKanon; if (!Kn || !t || !m) return; var dx = m.x - t.x, dy = m.y - t.y, d = Math.hypot(dx, dy) || 1, hx = -dy / d, hy = dx / d;      // h: åt höger i bilden
  var k = Math.cos(m.h) * hx + Math.sin(m.h) * hy, v = ((m.vx || 0) - (t.vx || 0)) * hx + ((m.vy || 0) - (t.vy || 0)) * hy; if (Math.abs(v) < 0.5) v = v < 0 ? -0.5 : 0.5;
  klocka(2, 0);
  Kn.oppna({ avst: d, L: m.f.L * Math.max(0.74, Math.abs(k)), v: v, stav: k < 0 ? -1 : 1, skada: t.dmg.eld, seed: TEST ? 7 : undefined, namn: m.namn, f: m.f, hp: m.hp, hpNu: function () { return m.hp; }, ankrad: m.ankrad, ljus: B.ljus, dimma: B.dimma, ost: dy < 0, lager: dy > 0 && m.x > 1000 && m.x < 1950,
    kanon: function () { kanonljud(t.x, t.y, 1, true); }, plask: function () { plaskljud(t.x, t.y); }, krasch: function () { kraschljud(t.x, t.y, 0.8); },
    traff: function (b) { S.kanonTraff(B, m, b.s, b.q); return !S.aktiv(m); },
    vinst: function (s) { var gm = B.sikte; S.sattSikte(B, s); var r = S.siktVinst(B); B.sikte = gm; return r; },
    klar: function (r) { S.kanonKlar(B, r ? r.sikte : null); panelRam(); if (r) toast('Señal del buque insignia: la puntería es del ' + Math.round(r.sikte * 100) + ' %.', r.sikte < 0.3 ? 'ont' : ''); } });
}

// ═════════ Huvudslingan ═════════
function ram(ts) {
  requestAnimationFrame(ram);
  var nu = ts / 1000, dtv = Math.min(0.05, sistT ? nu - sistT : 0.016); sistT = nu;
  if (!B || $('s-sjo').style.display === 'none') return;
  ramSteg(dtv); rita();
}
function ramSteg(dtv) {
  tid += dtv;
  var kor = B.fas === 'strid' && !paus && !planOppen && $('sj-ruta').style.display === 'none' && !(FT.SjoKanon && FT.SjoKanon.oppen());
  if (kor) {
    var spel = dtv * S.TIDSSKALA * (snabb ? 2 : 1), n = Math.ceil(spel / 0.1);
    for (var i = 0; i < n && B.fas === 'strid'; i++) S.steg(B, spel / n);
    hantera(); ropSteg();
    if (B.kanon) { B.kanon.spelT += dtv; var km = S.kanonDags(B); if (km) tillKanonen(km); }
    if (B.doktrin === 'ai' && aiSamtycke) { if (aiPaus > 0) aiPaus -= dtv; else { aiTimer += dtv; if (aiTimer >= 15) anropaAI(false); } }
    if (B.fas === 'slut') setTimeout(visaResultat, 1500);
  }
  var tac = S.spelare(B);
  if (tac && folj && !planOppen && tid - manuell > 5) { var z = zoomTac(), tx = tac.x + Math.cos(tac.h) * 140 * Math.min(1, Math.abs(tac.v) / 3), ty = tac.y + Math.sin(tac.h) * 140 * Math.min(1, Math.abs(tac.v) / 3), f = Math.min(1, dtv * 1.5); cam.z += (z - cam.z) * f; cam.x += (tx - cam.x) * f; cam.y += (ty - cam.y) * f; klampCam(); }
  var sp2 = kor ? S.TIDSSKALA * (snabb ? 2 : 1) : 0.4;
  B.skepp.forEach(function (sk) {
    var spr = spar[sk.id]; if (kor && S.aktiv(sk) && !sk.ankrad && (!spr.length || tid - spr[spr.length - 1].t > 0.3)) spr.push({ x: sk.x - Math.cos(sk.h) * sk.f.L * 0.45, y: sk.y - Math.sin(sk.h) * sk.f.L * 0.45, t: tid, v: Math.abs(sk.v) });
    while (spr.length && tid - spr[0].t > 16) spr.shift();
    if (kor && (S.aktiv(sk) || sk.status === 'sjunker')) {
      var gang = !sk.ankrad || sk.besattning > 0.6 || B.t > (sk.angaTid || 0) - 60;
      if (gang && Math.random() < dtv * (2 + 3 * Math.abs(sk.v) / sk.f.vmax) * sp2 / 4) { var skx = sk.sida === 'br' && !sk.f.hjul ? -0.08 : 0.05; rok.push({ x: sk.x + Math.cos(sk.h) * sk.f.L * skx, y: sk.y + Math.sin(sk.h) * sk.f.L * skx, vx: VIND.x, vy: VIND.y, r: 2, age: 0, liv: 10, a: 0.3, col: '48,46,44', vaxt: 1.1 }); }
      if (sk.hp < 0.5 && Math.random() < dtv * 3 * sp2 / 4) rok.push({ x: sk.x + (Math.random() - 0.5) * sk.f.L * 0.5, y: sk.y + (Math.random() - 0.5) * 6, vx: VIND.x, vy: VIND.y, r: 3, age: 0, liv: 12, a: 0.35, col: '30,28,26', vaxt: 1.4 });
      if (sk.hp < 0.3 && Math.random() < dtv * 4 * sp2 / 4) rok.push({ x: sk.x + (Math.random() - 0.5) * sk.f.L * 0.4, y: sk.y + (Math.random() - 0.5) * 6, vx: VIND.x + (Math.random() - 0.5) * 2, vy: VIND.y + (Math.random() - 0.5) * 2, gnista: true, age: 0, liv: 1 + Math.random() });
    }
  });
  rok.forEach(function (p) { p.age += dtv * Math.max(1, sp2 / 2); p.x += p.vx * dtv * sp2; p.y += p.vy * dtv * sp2; if (!p.gnista) p.r += dtv * Math.max(1, sp2 / 2) * (p.vaxt || 1); });
  rok = rok.filter(function (p) { return p.age < p.liv; }); if (rok.length > 700) rok.splice(0, rok.length - 700);
  strom.forEach(function (s, i) { var w = S.vatten(s.x, s.y); s.x += w.x * dtv * Math.max(1, sp2) * 2; s.y += w.y * dtv * Math.max(1, sp2) * 2; s.liv += dtv; if (s.liv > 6 || s.x > S.KARTA.box.x1 + 50) strom[i] = nyStrom(S.KARTA.box.x0 + Math.random() * (S.KARTA.box.x1 - S.KARTA.box.x0), 0); });
  fx.forEach(function (f) { f.age += dtv; if (f.vx) { f.x += f.vx * dtv; f.y += f.vy * dtv; f.vx *= 0.96; f.vy *= 0.96; } }); fx = fx.filter(function (f) { return f.age < f.liv; });
  B.chator.forEach(function (p) { if (p.status !== 'ok') p.sjunkT = (p.sjunkT || 0) + dtv * sp2; });
  if (skak > 0) skak = Math.max(0, skak - dtv * 2);
  panelTick += dtv; if (panelTick > 0.1) { panelTick = 0; panelRam(); }
  if (toastT && performance.now() - toastT > 3000) { $('sj-toast').classList.remove('pa'); toastT = 0; }
}
function toast(t, typ) { var el = $('sj-toast'); el.textContent = t; el.className = 'pa' + (typ ? ' ' + typ : ''); toastT = performance.now(); }
function namn(id) { var s = S.hitta(B, id); return s ? (s.namn || 'una chata') : id; }
function synlig(x, y) { var s = W(x, y); return s[0] > -60 && s[0] < cw + 60 && s[1] > -60 && s[1] < ch + 60; }
// Rop från besättningen (ljudfiler i ljud/tal/, se ft_tal_data.js)
function rop(e) {
  if (!FT.Tal || B.ovning) return;
  var t = e.typ, id = null, v = 20;
  if (t === 'bredsida' && e.spelare) id = 'sjo_eld';
  else if (t === 'traff' && e.a === eget()) { id = 'sjo_traff'; v = 30; }
  else if (t === 'aentring') id = 'sjo_aentring';
  else if (t === 'erovrad') { id = 'sjo_erovrad'; v = 10; }
  else if (t === 'sjunker' && e.sida === 'py' && !e.chata) { id = 'sjo_sjunker'; v = 30; }
  else if (t === 'grund' && e.a === eget()) id = 'sjo_grund';
  else if (t === 'loss') { id = 'sjo_loss'; v = 90; }
  else if (t === 'barroso') { id = 'sjo_barroso'; v = 600; }
  if (id) FT.Tal.spela(id, { vanta: v, inteOver: t !== 'barroso' && t !== 'erovrad' });
}
// De andra skeppen: brasilianska befäl och matroser ropar på portugisiska. Ropet syns som en bubbla vid skeppet, med översättning under, och hörs om det är inspelat.
var LARMROP = [[0.6, 'sjo_pt_vakt'], [3.4, 'sjo_pt_kojer'], [6.2, 'sjo_pt_stovlar'], [8.6, 'sjo_pt_barfota'], [24, 'sjo_pt_anga'], [60, 'sjo_pt_eld']];
function portug(id, skepp, vanta) {
  if (B.ovning || ropSist[id] != null && tid - ropSist[id] < (vanta || 60)) return;
  var r = FT.TAL && FT.TAL.rad(id), t = S.spelare(B), l = B.skepp.filter(function (s) { return s.sida === 'br' && !s.erovrad && S.aktiv(s); }); if (!r) return;
  var s = skepp && S.hitta(B, skepp) || l.sort(function (a, b) { return Math.hypot(a.x - t.x, a.y - t.y) - Math.hypot(b.x - t.x, b.y - t.y); })[ropNr++ % Math.min(3, l.length || 1)]; if (!s) return;
  ropSist[id] = tid; prat = prat.filter(function (p) { return !p.sv; }); prat.push({ id: s.id, text: r.text, sv: r.sv, t: tid, liv: 4.6 });      // ett rop i taget, så att de går att läsa
  if (FT.Tal && ljudPa) FT.Tal.spela(id, { inteOver: true, volym: Math.max(0.35, Math.min(1, 1.15 - Math.hypot(s.x - t.x, s.y - t.y) / 800)) });
}
var ropNr = 0;
function portugOm(id, om, skepp, vanta) { ropKo.push({ t: tid + om, id: id, skepp: skepp, vanta: vanta }); }
// Vad de andra ropar när något händer
function ropBr(e) {
  if (B.ovning) return; var t = e.typ, s = e.a && S.hitta(B, e.a);
  if (t === 'larm') LARMROP.forEach(function (r) { portugOm(r[1], r[0], null, 9999); });
  else if (t === 'loss') portug('sjo_pt_ankar', e.a, 9999);
  else if (t === 'bredsida' && s && s.sida === 'br' && B.larmT != null && B.t - B.larmT > 70) portug('sjo_pt_eld', e.a, 110);
  else if (t === 'bredsida' && s && s.sida === 'br' && B.slag) portug('sjo_pt_eld', e.a, 110);
  else if (t === 'aentring') { portugOm('sjo_pt_yxor', 2.2, e.b, 45); portugOm('sjo_pt_flagga', 9, e.b, 9999); }
  else if (t === 'traff' && s && s.sida === 'br' && s.hp < 0.55) portug('sjo_pt_lack', e.a, 70);
  else if (t === 'barroso') portugOm('sjo_pt_barroso', 3.4, 'amazonas', 9999);
  else if (t === 'erovrad') portug('sjo_pt_slut', e.b, 90);
  else if (t === 'flytt' && e.sida === 'br') portug('sjo_pt_ner', e.a, 9999);
}
function ropSteg() {
  if (B.fas === 'strid' && !B.ropat && !B.ovning) { B.ropat = true; if (!S.tyst(B)) { portugOm('sjo_pt_forut', 2, B.slag ? null : 'mearim', 9999); if (!B.slag) portugOm('sjo_pt_plikt', 8, 'amazonas', 9999); } }      // kommer ni i dagsljus ser de er på långt håll
  ropKo = ropKo.filter(function (r) { if (tid < r.t) return true; portug(r.id, r.skepp, r.vanta); return false; });
}
function hantera() {
  var h = B.hand; B.hand = [];
  h.forEach(function (e) {
    var t = e.typ;
    rop(e); ropBr(e);
    if (t === 'bredsida' || t === 'pramskott' || t === 'batteri') {
      var n = e.n || (t === 'batteri' ? 5 : 1);
      fx.push({ typ: 'blixt', x: e.x, y: e.y, age: 0, liv: 0.3, r: 30 + n * 5 });
      for (var i = 0; i < 4 + n * 2; i++) { var sp = (Math.random() - 0.5) * 30, dirx = e.dir != null ? Math.cos(e.dir) : 0, diry = e.dir != null ? Math.sin(e.dir) : 0; rok.push({ x: e.x + dirx * (8 + Math.random() * 18) - diry * sp, y: e.y + diry * (8 + Math.random() * 18) + dirx * sp, vx: VIND.x * 0.7 + dirx * 2, vy: VIND.y * 0.7 + diry * 2, r: 5 + Math.random() * 5, age: 0, liv: 14 + Math.random() * 6, a: 0.42, col: '205,200,190', vaxt: 0.9 }); }
      if (synlig(e.x, e.y)) kanonljud(e.x, e.y, Math.min(5, n), t !== 'bredsida' || n > 4);
    } else if (t === 'plask') { fx.push({ typ: 'kolumn', x: e.x, y: e.y, age: 0, liv: 1.4, stor: e.cal > 60 ? 1.3 : 1 }); fx.push({ typ: 'ring', x: e.x, y: e.y, age: 0, liv: 1.6 }); if (synlig(e.x, e.y) && Math.random() < 0.5) plaskljud(e.x, e.y); }
    else if (t === 'jord') { for (var j = 0; j < 5; j++) fx.push({ typ: 'jord', x: e.x + (Math.random() - 0.5) * 8, y: e.y + (Math.random() - 0.5) * 8, age: 0, liv: 2 }); }
    else if (t === 'traff' && e.sack) { for (var bq = 0; bq < 7; bq++) rok.push({ x: e.x + (Math.random() - 0.5) * 10, y: e.y + (Math.random() - 0.5) * 10, vx: VIND.x * 0.5 + (Math.random() - 0.5) * 3, vy: VIND.y * 0.5 + (Math.random() - 0.5) * 3, r: 3 + Math.random() * 3, age: 0, liv: 4 + Math.random() * 3, a: 0.6, col: '244,240,228', vaxt: 0.7 }); if (synlig(e.x, e.y)) plaskljud(e.x, e.y); if (ov) toast(e.sida === 'py' ? ov.traff(B.ovning.traff.py, B.ovning.traff.br) : ov.mot(B.ovning.traff.py, B.ovning.traff.br), e.sida === 'py' ? '' : 'ont'); }
    else if (t === 'stot') { if (ov) toast(ov.stot, 'ont'); kraschljud(e.x, e.y, 0.4); }
    else if (t === 'grans') { if (ov) toast(ov.grans); }
    else if (t === 'studs') { for (var st0 = 0; st0 < 5; st0++) fx.push({ typ: 'flisa', x: e.x, y: e.y, vx: (Math.random() - 0.5) * 34, vy: (Math.random() - 0.5) * 34, age: 0, liv: 0.5, rv: 9 }); if (FT.Ljud && FT.Ljud.klang) FT.Ljud.klang(); if (B.slag && e.a === B.spelareId && tid - (SU._studs || -99) > 12) { SU._studs = tid; toast('La bala rebota en el blindaje.'); } }
    else if (t === 'traff') { for (var q = 0; q < 10; q++) fx.push({ typ: 'flisa', x: e.x, y: e.y, vx: (Math.random() - 0.5) * 20, vy: (Math.random() - 0.5) * 20, age: 0, liv: 1 + Math.random(), rv: (Math.random() - 0.5) * 12 }); rok.push({ x: e.x, y: e.y, vx: VIND.x, vy: VIND.y, r: 3, age: 0, liv: 6, a: 0.35, col: '60,55,50', vaxt: 1 }); if (synlig(e.x, e.y)) kraschljud(e.x, e.y, 0.3); if (e.a === eget()) { skak = Math.max(skak, 0.4); toast('Nos dieron, en ' + (e.zon === 'fart' && S.spelare(B).f.skruv ? 'maskinen' : ZON[e.zon]) + '!', 'ont'); } }
    else if (t === 'salva') { if (!e.borta) toast(e.traff ? 'La andanada le da al ' + namn(e.mal) + ': ' + e.traff + '/' + e.antal + '. Skrov ' + Math.max(1, Math.round(e.hp * 100)) + ' %.' : 'La andanada cae al agua junto al ' + namn(e.mal) + '.', e.traff ? '' : 'ont'); }
    else if (t === 'panna') { fx.push({ typ: 'blixt', x: e.x, y: e.y, age: 0, liv: 0.6, r: 70 }); for (var p2 = 0; p2 < 20; p2++) rok.push({ x: e.x, y: e.y, vx: (Math.random() - 0.5) * 6, vy: (Math.random() - 0.5) * 6, r: 4, age: 0, liv: 8, a: 0.5, col: '230,235,240', vaxt: 2 }); toast('Una bala atraviesa la caldera de este buque: ' + namn(e.a) + '. El vapor sale a borbotones.', 'ont'); if (A) kraschljud(e.x, e.y, 1); }
    else if (t === 'ramning') { for (var r = 0; r < 24; r++) fx.push({ typ: 'flisa', x: e.x, y: e.y, vx: (Math.random() - 0.5) * 28, vy: (Math.random() - 0.5) * 28, age: 0, liv: 1.4 + Math.random(), rv: (Math.random() - 0.5) * 14 }); fx.push({ typ: 'ring', x: e.x, y: e.y, age: 0, liv: 1.5, str: 20 }); kraschljud(e.x, e.y, Math.min(1, e.kraft / 3)); var A2 = S.hitta(B, e.a), B2 = S.hitta(B, e.b); if (A2 && B2 && A2.sida !== B2.sida && e.kraft > 1) toast(namn(e.a) + ' y ' + namn(e.b) + ' chocan con estrépito.', 'ont'); if (e.a === eget() || e.b === 'tacuari') skak = Math.max(skak, Math.min(1.2, e.kraft / 2)); }
    else if (t === 'aentring') { toast(namn(e.a) + ' se pone al costado de este buque: ' + namn(e.b) + '. ¡Los soldados abordan!'); hurra(e.x, e.y); }
    else if (t === 'erovrad') { toast(namn(e.b) + ' fue tomado por ' + namn(e.a) + '. ¡Se iza la bandera del Paraguay!'); hurra(e.x, e.y); klocka(3, panOf(e.x, e.y)); }
    else if (t === 'aentringBryts' && e.avvisad) toast('El abordaje es rechazado: ' + namn(e.b) + ' resiste.', 'ont');
    else if (t === 'sjunker') { for (var v = 0; v < 18; v++) fx.push({ typ: 'vrak', x: e.x + (Math.random() - 0.5) * 30, y: e.y + (Math.random() - 0.5) * 20, vx: (Math.random() - 0.5) * 2, vy: (Math.random() - 0.5) * 2, age: 0, liv: 40 }); fx.push({ typ: 'ring', x: e.x, y: e.y, age: 0, liv: 3, str: 10 }); toast(e.chata ? 'Se hunde una chata cañonera. La tripulación nada hacia la orilla.' : namn(e.a) + ' hace agua y se hunde. La tripulación llega a tierra.', e.sida === 'py' ? 'ont' : ''); if (A) plaskljud(e.x, e.y); }
    else if (t === 'grund') { for (var gj = 0; gj < 6; gj++) fx.push({ typ: 'jord', x: e.x + (Math.random() - 0.5) * 16, y: e.y + (Math.random() - 0.5) * 16, age: 0, liv: 3 }); if (e.permanent) toast(namn(e.a) + ' encalla a toda velocidad y no puede salir.'); else if (e.a === (B.spelareId || 'tacuari')) toast(namn(e.a) + ' encalla. Zafa en cuanto se pueda.', 'ont'); }
    else if (t === 'larm') { toast('¡Alarma! Redoblan los tambores a bordo de los brasileños, y los fogoneros echan leña. Tienen unos tres minutos.', 'ont'); klocka(6, 0); if (FT.Ljud && FT.Ljud.trumma && ljudPa && !TEST) { FT.Ljud.trumma(); setTimeout(FT.Ljud.trumma, 900); setTimeout(FT.Ljud.trumma, 1800); } }
    else if (t === 'loss') { if (synlig(e.x, e.y) || e.a === 'amazonas') toast(namn(e.a) + ' leva anclas.'); }
    else if (t === 'barroso') { toast('Barroso, en el Amazonas, pone toda la máquina. ¡Piensa embestir!', 'ont'); klocka(2, 0); }
    else if (t === 'flytt') { if (e.sida === 'br') toast(namn(e.a) + ' se retira río abajo.'); }
  });
}

// ═════════ Resultat ═════════
var resultatVisat = false;
function visaResultat() {
  if (!B || !B.slut || resultatVisat) return; resultatVisat = true;
  if (B.ovning) { visaResultatOv(); return; }
  var r = B.slut, g = r.grad;
  if (B.slag) { visaResultatSlag(); return; }
  try { if (!TEST) localStorage.setItem('falttag_riachuelo_slag', JSON.stringify(r)); } catch (e) {}
  if (FT.KrigUI) FT.KrigUI.rapport('riachuelo', g);
  if (FT.UI && FT.UI.sattRes && !TEST) FT.UI.sattRes('riachuelo', g);
  if (FT.Tal && r.orsak !== 'tacuari') FT.Tal.spela('sjo_slut', { avbryt: true });
  function lista(l, tom) { return l.length ? l.join(', ') : tom; }
  var orsak = r.orsak === 'tacuari' ? 'Se perdió el Tacuarí, y con él el comandante Meza. La escuadra abandona el combate.' : r.orsak === 'brborta' ? 'La escuadra brasileña está vencida.' : r.orsak === 'pyborta' ? 'La escuadra paraguaya ya no existe.' : 'El combate se apaga.';
  var text = g === 'lysande' ? 'Riachuelo es una victoria del Paraguay. El Paraná queda abierto hacia el sur.' : g === 'seger' ? 'El Paraguay gana la batalla, pero el bloqueo no queda roto para siempre.' : g === 'taktisk' ? 'Ninguno de los dos lados logra nada decisivo. Las dos escuadras vuelven maltrechas.' : 'La batalla está perdida, como en la realidad. El bloqueo se cierra sobre el Paraguay.';
  ruta('<div class="mh-dag">' + S.MOMENT.namn + '</div><h2 class="m-' + g + '" style="border:0;font-size:28px;margin:6px 0">' + FT.GRAD[g] + '</h2>' +
    '<p class="mh-text">' + orsak + ' ' + text + '</p>' + nattenGav(r) +
    '<ul><li><b>Brasil:</b> hundidos: ' + lista(r.br.sankta, 'ninguno') + '. Tomados: ' + lista(r.br.erovrade, 'ninguno') + '. Varados: ' + lista(r.br.grund, 'ninguno') + (r.br.flydda.length ? '. Huyeron: ' + r.br.flydda.join(', ') : '') + '.</li>' +
    '<li><b>Paraguay:</b> perdidos: ' + lista(r.py.sankta, 'ninguno') + '. Chatas cañoneras perdidas en la batalla: ' + r.pramarForlorade + '.</li></ul>' +
    '<p class="m-liten">Tiros: Paraguay ' + r.stat.skottPy + ' (' + r.stat.traffPy + ' impactos), Brasil ' + r.stat.skottBr + ' (' + r.stat.traffBr + ' impactos). En la realidad el Paraguay perdió cuatro vapores y todas las chatas, y el Brasil perdió el Jequitinhonha. El comandante Meza fue herido y murió unos días después.</p>' +
    '<button class="knapp gron" data-sj="ut">A la guerra</button><button class="knapp" data-sj="igen">Repetir la batalla</button>' + (r.overr < 2 && FT.MaskinUI && B.kalla !== 'ingen' ? '<button class="knapp" data-sj="natten">Volver a jugar la noche en la sala de máquinas</button>' : ''));
  if (FT.Ljud && !TEST) try { FT.Ljud[g === 'nederlag' || g === 'taktisk' ? 'sorg' : 'fanfar'](); } catch (e) {}
}
// Vad förarbetet gav, sagt rakt ut efter slaget
function nattenGav(r) {
  if (B.kalla === 'ingen') return ''; var n = r.forAnkar, min = Math.round((r.angaT || S.ANGA[r.overr]) / 60), t;
  if (r.overr >= 2) t = n > 1 ? n + ' barcos fueron tomados o hundidos antes de tener siquiera vapor. Fue la noche en la sala de máquinas la que les dio ese tiempo.' : n === 1 ? 'Un barco fue tomado o hundido antes de tener vapor. Fue la noche en la sala de máquinas la que les dio ese tiempo.' : 'Tuvieron ' + min + ' minutos antes de que levantaran vapor, pero ningún barco fue tomado mientras estaba quieto. La próxima vez vayan derecho a ellos.';
  else t = r.overr === 1 ? 'Llegaron cuando clareaba, y el enemigo tuvo vapor casi enseguida. Una hora antes habría estado durmiendo.' : 'Llegaron a plena luz, y el enemigo estaba junto a los cañones. Cuanto mejor vayan la máquina y los recodos, más oscuro estará cuando lleguen.';
  return '<div class="sj-natt ' + (r.overr >= 2 && n ? 'gron' : r.overr ? '' : 'rod') + '"><b>La noche antes de la batalla</b><p>' + esc(t) + '</p></div>';
}
function visaResultatSlag() {
  var r = B.slut, g = r.grad, D = B.slag, t = S.spelare(B), egna = B.skepp.filter(function (s) { return s.fangad; });
  function lista(l, tom) { return l.length ? l.join(', ') : tom; }
  if (FT.Tal && r.orsak !== 'tacuari') FT.Tal.spela('sjo_slut', { avbryt: true });
  ruta('<div class="mh-dag">' + esc(D.namn) + ' · ' + esc(D.datum) + '</div><h2 class="m-' + g + '" style="border:0;font-size:28px;margin:6px 0">' + FT.GRAD[g] + '</h2><p class="mh-text">' + (r.orsak === 'tacuari' ? esc(t.namn) + ' se perdió. ' : '') + esc(D.slut[g]) + '</p>' +
    '<ul><li><b>Los aliados:</b> hundidos: ' + lista(r.br.sankta, 'ninguno') + '. Tomados: ' + lista(r.br.erovrade, 'ninguno') + (r.br.flydda.length ? '. Huyeron: ' + r.br.flydda.join(', ') : '') + '.</li><li><b>Paraguay:</b> perdidos: ' + lista(r.py.sankta, 'ninguno') + '.</li>' +
    (egna.length ? '<li><b>Las presas:</b> ' + egna.map(function (s) { return esc(s.namn) + (S.aktiv(s) ? ', skrov ' + Math.round(s.hp * 100) + ' %' : ', perdido'); }).join(' · ') + '.</li>' : '') + '</ul><p class="m-liten">' + esc(D.hist) + '</p>' +
    '<button class="knapp gron" data-sj="slagklart">A la guerra ›</button>' + (slagOpt && slagOpt.klar ? '' : '<button class="knapp" data-sj="igen">Repetir la batalla</button>'));
  if (FT.Ljud && !TEST) try { FT.Ljud[g === 'nederlag' || g === 'taktisk' ? 'sorg' : 'fanfar'](); } catch (e) {}
}
// Skeppen som flyter efter Goya: de egna, och de som är tagna vid Riachuelo och Goya. De kommer till Paso de la Patria (K.skeppVidPatria i ft_krig.js).
function bytet() {
  function namnen(l) { return l.map(function (s) { return s.namn; }); }
  var flyter = B.skepp.filter(function (s) { return S.aktiv(s) && s.hp > 0; });
  return { egna: namnen(flyter.filter(function (s) { return s.sida === 'py' && !s.fangad; })), tagna: namnen(flyter.filter(function (s) { return s.sida === 'py' && s.fangad; })).concat(B.slut.br.erovrade), borta: B.slut.br.erovrade.concat(B.slut.br.sankta) };
}
function klick(akt) {
  ljudStart();
  if (ov && ovKlick(akt)) return;
  if (akt === 'slagklart') { var so = slagOpt, res = { grad: B.slut.grad }; if (B.slag.id === 'goya') res.data = bytet(); stangRuta(); B = null; slagOpt = null; if (so && so.klar) so.klar(res); else if (FT.UI && FT.UI.tillKampanj) FT.UI.tillKampanj(); return; }
  if (akt === 'natten') { stangRuta(); B = null; FT.MaskinUI.starta(); return; }
  if (akt === 'strategi') visaFlottan();
  else if (akt === 'anfall') { stangRuta(); S.starta(B); resultatVisat = false; klocka(3, 0); toast(B.slag ? '¡Al ataque! La señal sale del buque insignia.' : '¡Al ataque! El comandante Meza iza la señal.'); if (FT.Tal && !B.slag) FT.Tal.spela('sjo_anfall', { avbryt: true }); if (B.doktrin === 'ai' && aiSamtycke) anropaAI(false); }
  else if (akt === 'tillbaka') { stangRuta(); if (B.doktrin === 'ai' && aiSamtycke && !aiFlyg) aiTimer = 14; }
  else if (akt === 'fritt') { S.egenOrder(B, valt, null); visaFlottan(); }
  else if (akt === 'igen') { stangRuta(); var dok = B.doktrin, kap = B.kaptener; SU.starta(slagOpt || {}); B.doktrin = dok; B.kaptener = kap; visaFlottan(); }
  else if (akt === 'ut') { var so2 = slagOpt; slagOpt = null; if (FT.SjoKanon) FT.SjoKanon.avbryt(); stangRuta(); B = null; if (so2 && so2.klar) { so2.klar(null); return; } if (FT.UI && FT.UI.tillKampanj) FT.UI.tillKampanj(); }
}
function telegraf(o) { var t = S.spelare(B); if (!t || !B || B.fas === 'slut') return; if (t.ord !== o) klocka(o === 0 ? 2 : o === 1 ? 1 : o - 1, 0); t.ord = o; panelRam(); }
function roder(v) { var t = S.spelare(B); if (!t) return; t.rodMal = klamp(v, -1, 1); }

// ═════════ Koppling ═════════
function init() {
  if (!$('s-sjo')) return;
  duk = $('sj-duk');
  duk.addEventListener('pointerdown', pekNer); duk.addEventListener('pointermove', pekFlytt); duk.addEventListener('pointerup', pekUpp); duk.addEventListener('pointercancel', pekUpp);
  duk.addEventListener('wheel', function (e) { if (!B) return; e.preventDefault(); manuell = tid; var r = duk.getBoundingClientRect(), sx = e.clientX - r.left, sy = e.clientY - r.top, w = V(sx, sy); cam.z = klamp(cam.z * (e.deltaY < 0 ? 1.15 : 1 / 1.15), fit, fit * 8); cam.x = w[0] - (sx - cw / 2) / cam.z; cam.y = w[1] - (sy - ch / 2) / cam.z; klampCam(); }, { passive: false });
  $('sj-tel').innerHTML = S.ORD.map(function (o, k) { return '<button data-o="' + k + '">' + o + '</button>'; }).join('') + '<span class="rs-nal" id="sj-nal"></span>';
  $('sj-tel').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { ljudStart(); telegraf(+b.dataset.o); } });
  var rv = $('sj-roder');
  rv.addEventListener('input', function () { rv._drar = true; roder(+rv.value / 100); });
  rv.addEventListener('change', function () { rv._drar = false; });
  $('sj-bb').onclick = function () { var t = S.spelare(B); if (t) roder(Math.round((t.rodMal - 0.25) * 4) / 4); };
  $('sj-sb').onclick = function () { var t = S.spelare(B); if (t) roder(Math.round((t.rodMal + 0.25) * 4) / 4); };
  $('sj-mid').onclick = function () { roder(0); };
  $('sj-eldB').onclick = function () { skjutSida('bab'); };
  $('sj-eldS').onclick = function () { skjutSida('sty'); };
  $('sj-loss').onclick = function () { S.backaLoss(B, S.spelare(B)); };
  $('sj-aentra').onclick = function () { if (B && B.fas === 'strid') { S.aentra(B, S.spelare(B)); panelRam(); } };
  $('sj-flottan').onclick = function () { if (B && B.fas !== 'slut') visaFlottan(); };
  ['sj-ruta', 'sj-plan'].forEach(function (id) { $(id).addEventListener('click', function (e) { var b = e.target.closest('button'); if (b && b.dataset.sj) klick(b.dataset.sj); }); });
  $('sj-paus').onclick = function () { if (!B) return; paus = !paus; panelRam(); };
  $('sj-snabb').onclick = function () { snabb = !snabb; panelRam(); };
  $('sj-ljud').onclick = function () { ljudPa = !ljudPa; try { localStorage.setItem('falttag_resa_ljud', ljudPa ? 'pa' : 'av'); } catch (e) {} if (!ljudPa && A) { A.ac.close(); A = null; } else ljudStart(); panelRam(); };
  $('sj-ut').onclick = function () { klick('ut'); };
  document.addEventListener('keydown', function (e) { if (!B || planOppen || $('s-sjo').style.display === 'none' || $('sj-ruta').style.display !== 'none' || (FT.SjoKanon && FT.SjoKanon.oppen())) return; var t = S.spelare(B), r = ST.riktning(e); if (!t || ST.pausad() || ST.skriver(e)) return;
    if (r === 'vanster') roder(t.rodMal - 0.25); else if (r === 'hoger') roder(t.rodMal + 0.25); else if (r === 'upp') { if (!e.repeat) telegraf(Math.min(4, t.ord + 1)); } else if (r === 'ner') { if (!e.repeat) telegraf(Math.max(0, t.ord - 1)); }
    else if (e.key === 'q' || e.key === ' ') skjutSida('bab'); else if (e.key === 'e') skjutSida('sty'); else if (e.key === 'Enter') { if ($('sj-aentra').style.display !== 'none') $('sj-aentra').click(); else if ($('sj-loss').style.display !== 'none') $('sj-loss').click(); } else return;
    e.preventDefault();
  });
  ST.skarm('s-sjo', { titel: 'La batalla naval', aktiv: function () { return B && B.fas === 'strid' && !planOppen && !(FT.SjoKanon && FT.SjoKanon.oppen()) && $('sj-ruta').style.display === 'none'; }, stanna: function () { paus = true; panelRam(); }, fortsatt: function () { paus = false; panelRam(); }, lamna: function () { klick('ut'); }, lamnaText: 'Salir de la batalla', egenVila: true,
    rader: function () { return ST.finger() ? ['El timón y el telégrafo gobiernan el Tacuarí. Cada andanada tiene su botón.', 'Arrastra el mapa para mirar alrededor y pellizca para acercarlo.'] : ['Flechas izquierda y derecha: el timón. Arriba y abajo: la velocidad.', 'Botón izquierdo del ratón en el mapa: andanada de babor. Botón derecho: la de estribor.', 'Arrastra el mapa para mirar alrededor; la rueda acerca y aleja. Enter aborda o saca el barco del banco cuando se puede.']; } });
  window.addEventListener('resize', function () { if ($('s-sjo').style.display !== 'none') { storlek(); klampCam(); } });
  if (window.ResizeObserver) new ResizeObserver(function () { if ($('s-sjo').style.display !== 'none' && ($('sj-box').clientWidth !== cw || $('sj-box').clientHeight !== ch)) { storlek(); klampCam(); } }).observe($('sj-box'));
  document.addEventListener('visibilitychange', function () { if (document.hidden && B && B.fas === 'strid') { paus = true; panelRam(); } });
  if (FT.SjoAI) FT.SjoAI.onFormaga = function () { if (planOppen) visaFlottan(); };
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();

SU._test = { B: function () { return B; }, steg: function (n, dt) { for (var i = 0; i < n; i++) ramSteg(dt || 0.05); rita(); }, rita: rita, klick: klick, telegraf: telegraf, roder: roder, cam: cam, folj: function (v) { folj = v; }, ai: function (o) { B.aiOrder = o; }, prat: function (id, t) { prat.push({ id: id, text: t, t: tid }); }, resultat: function () { return B.slut; }, kanon: function (id) { tillKanonen(id ? S.hitta(B, id) : S.narmasteFiende(B, S.spelare(B), function (x) { return !!x.f; })); }, plan: function () { return { oppen: planOppen, valt: valt, planen: planen }; }, peka: pekaFartyg, W: W };
})();
