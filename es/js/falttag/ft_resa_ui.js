/* Fälttåget – Riachuelo, del 2: Resan nerför floden. Skärmen: nattfloden ovanifrån,
   fartygen med skovelhjul och pråmar, linjerna man drar, maskintelegrafen, ljuden och resultatet.
   Reglerna ligger i ft_resa.js. */
(function () {
'use strict';
var FT = window.FT, R = FT.Resa, RU = FT.ResaUI = {};
var ST = window.STYR, rorVila = false;
function $(id) { return document.getElementById(id); }
function klamp(v, a, b) { return v < a ? a : v > b ? b : v; }
var TEST = /[?&]test=1/.test(location.search);
var resa = null, K = null, duk, c, DPR = 1, cw = 0, ch = 0, cam = { x: 0, y: 0, z: 1 }, fit = 1;
var vald = 0, paus = false, snabb = false, prog = null, progT = 0, kors = [], terr = null, tid = 0, sistT = 0, loop = 0;
var manuell = -100, spar = {}, rok = [], fx = [], strommar = [], skak = 0, toastT = 0, overTimer = 0, ogonblick = null, krokNr = 0;
var ZON = { eld: 'los cañones', fart: 'la rueda de paletas', man: 'el timón' };
var ljudPa = (function () { try { return localStorage.getItem('falttag_resa_ljud') !== 'av'; } catch (e) { return true; } })();
var VIND = { x: -0.7, y: 0.45 };

// ═════════ Ljud ═════════
var A = null;
function ljudStart() {
  if (A || !ljudPa || TEST) return;
  var ac = window.LJUD.ctx(); if (!ac) return;
  var m = ac.createGain(); m.gain.value = 0.8; m.connect(window.LJUD.ut(ac));
  var len = ac.sampleRate * 2, buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0); for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  A = { ac: ac, m: m, brus: buf, nasta: {}, syrsa: 0, groda: 0, klocka: 0 };
  // vattnet mot skrovet
  window.LJUD.varm(ac, ['kanon', 'kreve', 'plask0', 'plask1']); var v = window.LJUD.vav(ac, 'flod', m, 3000); v.g.gain.value = 0.012;
}
function ut(node, pan) { var p = A.ac.createStereoPanner ? A.ac.createStereoPanner() : null; if (p) { p.pan.value = klamp(pan || 0, -1, 1); node.connect(p); p.connect(A.m); } else node.connect(A.m); }
function brus(t0, dur, typ, fq, q, vol, pan, svep) {
  var ac = A.ac, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
  s.buffer = A.brus; f.type = typ; f.frequency.setValueAtTime(fq, t0); if (svep) f.frequency.exponentialRampToValueAtTime(svep, t0 + dur); f.Q.value = q;
  g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + Math.min(0.03, dur / 4)); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  s.connect(f); f.connect(g); ut(g, pan); s.start(t0, Math.random()); s.stop(t0 + dur + 0.05);
}
function ton(t0, fq, dur, vol, typ, pan, till) {
  var ac = A.ac, o = ac.createOscillator(), g = ac.createGain(); o.type = typ || 'sine'; o.frequency.setValueAtTime(fq, t0); if (till) o.frequency.exponentialRampToValueAtTime(till, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g); ut(g, pan); o.start(t0); o.stop(t0 + dur + 0.05);
}
function klockljud(n, pan, djup) {
  if (!A) return; var t = A.ac.currentTime, f = djup ? 440 : 1320;
  for (var i = 0; i < n; i++) { var t0 = t + i * 0.22; ton(t0, f, djup ? 3.5 : 1.1, djup ? 0.05 : 0.09, 'sine', pan); ton(t0, f * 2.76, djup ? 2 : 0.6, djup ? 0.02 : 0.035, 'sine', pan); ton(t0, f * 5.4, 0.3, 0.015, 'sine', pan); }
}
function small(kraft, pan) {
  if (A) window.LJUD.slag(A.ac, 'kreve', 0.24 + 0.28 * kraft, { dit: A.m, pan: pan, takt: 0.98 - 0.2 * kraft });
}
function kanonljud(pan, flygReal) {
  if (!A) return; var t = A.ac.currentTime; pan = klamp(pan, -1, 1);
  window.LJUD.slag(A.ac, 'kanon', 0.36, { dit: A.m, pan: pan });
  var fl = Math.max(0.3, flygReal || 0.6); ton(t + 0.15, 1500, fl, 0.025, 'sine', 0, 520);
}
function skrapljud(pan) { if (!A) return; var t = A.ac.currentTime; brus(t, 0.8, 'bandpass', 1400, 3, 0.12, pan, 500); ton(t, 210, 0.7, 0.03, 'sawtooth', pan, 160); }
function grundljud(kraft, pan) { if (!A) return; var t = A.ac.currentTime; brus(t, 1.4, 'lowpass', 260, 1, 0.3 + kraft * 0.3, pan, 90); ton(t + 0.2, 120, 1.0, 0.04, 'sawtooth', pan, 70); }
function plask(pan) { if (A) window.LJUD.slag(A.ac, window.LJUD.en('plask'), 0.3, { dit: A.m, pan: pan, takt: 0.66 + Math.random() * 0.12 }); }
function ljudRam(dt) {
  if (!A || !K) return; var ac = A.ac, t = ac.currentTime;
  if (ac.state === 'suspended') return;
  // skovelhjulen
  K.skepp.forEach(function (sk) {
    if (sk.borta) return; var v = Math.abs(sk.vw) / sk.f.vmax; if (v < 0.05) return;
    var nx = A.nasta[sk.id] || 0; if (t < nx) return;
    var kb = R.kropp(sk), sp = W(kb.x, kb.y), pan = klamp((sp[0] / cw) * 2 - 1, -1, 1), nar = sk.i === vald ? 1 : 0.45;
    brus(t, 0.16, 'lowpass', 260 + 200 * v, 1, (0.05 + 0.07 * v) * nar, pan); brus(t + 0.05, 0.18, 'bandpass', 1500, 0.8, 0.018 * v * nar, pan);
    A.nasta[sk.id] = t + 0.62 - 0.32 * v + Math.random() * 0.03;
  });
  // syrsor och grodor i natten (tystnar mot gryningen)
  var natt = 1 - K.def.ljus;
  if (t > A.syrsa && natt > 0.3) { var pan = Math.random() * 2 - 1, f = 4200 + Math.random() * 900; for (var i = 0; i < 3 + Math.floor(Math.random() * 3); i++) ton(t + i * 0.055, f, 0.035, 0.012 * natt, 'sine', pan); A.syrsa = t + 0.6 + Math.random() * 1.6; }
  if (t > A.groda && natt > 0.3) { var p2 = Math.random() * 2 - 1, f2 = 220 + Math.random() * 140; for (var j = 0; j < 5; j++) ton(t + j * 0.07, f2, 0.06, 0.02 * natt, 'triangle', p2, f2 * 0.8); A.groda = t + 2.5 + Math.random() * 4; }
  if (K.def.stad && t > A.klocka) { klockljud(1, -0.6, true); A.klocka = t + 18 + Math.random() * 10; }
}

// ═════════ Start och krökar ═════════
RU.starta = function (opt) {
  opt = opt || {};
  var del1 = null; try { del1 = JSON.parse(localStorage.getItem('falttag_riachuelo_maskin')); } catch (e) {}
  if (opt.del1 !== undefined) del1 = opt.del1;
  var niva = opt.niva != null ? opt.niva : (FT.UI && FT.UI.niva ? FT.UI.niva() : 1);
  resa = R.nyResa(niva, { seed: opt.seed != null ? opt.seed : (TEST ? 4242 : undefined), del1: del1 });
  K = null; krokNr = 0;
  if (FT.UI && FT.UI.visa) FT.UI.visa('s-resa'); else { $('s-resa').style.display = ''; }
  storlek();
  if (!loop) { loop = 1; requestAnimationFrame(ram); }
  visaForord(del1);
};
function visaForord(del1) {
  var M = R.MOMENT, a1 = del1 && del1.ankomst ? 'Desde la sala de máquinas tienes llegada ' + del1.ankomst + (resa.yberaMed ? ', y el Yberá está con ustedes.' : '.') + ' Se suma el tiempo que pierdan o ganen en las curvas.' :
    del1 && del1.grad === 'nederlag' ? 'El Yberá se quedó en Nuatá-pytá, igual que en la realidad. Ocho vapores siguen. Llegada prevista 4.37, y se suma el tiempo que pierdan en las curvas.' :
    'Todavía no jugaste la sala de máquinas, así que el baqueano calcula llegar a las 4.37. Se suma el tiempo que pierdan en las curvas.';
  ruta('<div class="mh-dag">' + M.namn + ' · ' + M.datum + '</div><h2 style="border:0;margin:6px 0">El viaje río abajo</h2>' +
    '<p class="mh-text">' + M.hist + '</p>' +
    '<details class="rs-ord"><summary>Cómo se maneja</summary><ul><li><b>Traza las líneas.</b> Arrastra los círculos de la línea de cada buque. Los vapores de ruedas viran con dificultad, así que las líneas no pueden ir de cualquier modo, y se cruzan entre sí.</li>' +
    '<li><b>Regula la velocidad con el telégrafo.</b> Despacio, Media o Toda. La campana suena en la sala de máquinas, pero las ruedas se toman su tiempo. La aguja muestra la velocidad real del buque. Alto y Atrás están bloqueados, y el porqué te lo cuentan a bordo del Tacuarí.</li>' +
    '<li><b>La corriente los lleva.</b> Río abajo un buque tiene que ir más rápido que la corriente para poder gobernar. Si la velocidad baja demasiado, en las curvas se desliza hacia la orilla de afuera.</li>' +
    '<li><b>Puntos de viraje.</b> En los meandros trazas solo la primera mitad de la línea. El resto lo trazas cuando el buque llega al punto de viraje.</li>' +
    '<li><b>Evita los choques.</b> Un choque de lleno detiene el ataque. Los golpes leves dañan ruedas, timón o cañones, y esos daños los siguen a la batalla.</li></ul></details>' +
    '<p class="m-liten">' + a1 + ' Dificultad: ' + ['Fácil', 'Normal', 'Difícil'][resa.niva] + ', ' + resa.krokar.length + ' curvas. Fácil tiene 3 curvas, Normal 5 y Difícil 6. Los niveles más difíciles también sueltan más buques a la vez y muestran menos del futuro.</p>' +
    '<button class="knapp gron" data-rs="samtal">A bordo del Tacuarí ›</button><button class="knapp" data-rs="ut">A la guerra</button>');
}
// Samtalet på bryggan. Repliker och översättning finns i ft_tal_data.js (skrivet av Gemini).
var samtalSpel = null;
function textLage() { try { return localStorage.getItem('falttag_tal_text') || 'sv'; } catch (e) { return 'sv'; } }
function visaSamtal() {
  var T = FT.TAL, rader = T ? T.scen('El puente del Tacuarí') : [], lage = textLage();
  function knappTxt(k, t) { return '<button class="rs-tbtn' + (lage === k ? ' vald' : '') + '" data-rs="txt-' + k + '">' + t + '</button>'; }
  function rad(r, i) {
    var meza = r.roll === 'meza';
    return '<div class="rs-rep ' + (meza ? 'v' : 'h') + '" data-rep="' + i + '"><b>' + (meza ? 'Jefe de la Escuadra' : 'Comandante en Jefe') + '<span> · ' + (meza ? 'comandante Meza' : 'el general del estado mayor de López') + '</span></b>' +
      (r.regi ? '<i class="rs-regi rs-sv">(' + r.regi + ')</i><i class="rs-regi rs-es" lang="es">(' + r.regi_es + ')</i>' : '') +
      '<span class="rs-sv">' + r.sv + '</span><span class="rs-es" lang="es">' + r.text + '</span></div>';
  }
  ruta('<div class="mh-dag">Puente de mando del vapor insignia Tacuarí · poco después de medianoche</div><h2 style="border:0;margin:6px 0">Unas palabras en el puente</h2>' +
    '<div class="rs-tval">Texto: ' + knappTxt('sv', 'Traducción') + knappTxt('es', 'Español') + knappTxt('bada', 'Ambos') +
    '<button class="rs-tbtn rs-lyssna" data-rs="lyssna" style="display:none">▶ Escuchar</button></div>' +
    '<div id="rs-samtal" class="rs-samtal t-' + lage + '">' + rader.map(rad).join('') + '</div>' +
    '<details class="rs-ord"><summary>Palabras de la década de 1860</summary>' + (T ? T.ordlista.map(function (o) { return '<p><b lang="es">' + o[0] + '</b> ' + o[1] + '</p>'; }).join('') +
      '<p class="rs-ordrubrik">Guaraní</p><p>Los soldados y marineros hablaban guaraní, y la mayoría de los paraguayos mezclaba los idiomas a diario. La mezcla se llama jopara.</p>' +
      T.guarani.map(function (o) { return '<p><b lang="gn">' + o[0] + '</b> ' + o[1] + '</p>'; }).join('') : '') + '</details>' +
    '<p class="m-liten">La conversación en el puente la escribió Gemini, con algunas palabras en guaraní agregadas después. Alto y Atrás no se pueden elegir esta noche. A un buque que va mucho rato en Despacio le disparan desde la orilla. Primero ves salpicaduras a cierta distancia, después cada vez más cerca. Cuando el buque vuelve a tomar velocidad los cañones lo pierden. El general y sus órdenes son inventados para el juego. En ese tiempo sí se movían fuerzas aliadas en Corrientes.</p>' +
    '<button class="knapp gron" data-rs="krok">A la primera curva</button>');
  if (FT.Tal && rader.length) FT.Tal.finns(rader[0].id).then(function (f) { var b = document.querySelector('.rs-lyssna'); if (f && b) { b.style.display = ''; spelaSamtal(); } });
}
function spelaSamtal() {
  var T = FT.TAL, rader = T.scen('El puente del Tacuarí'), b = document.querySelector('.rs-lyssna');
  if (samtalSpel) { tystaSamtal(); return; }
  if (b) b.textContent = '⏹ Silencio';
  var spel = samtalSpel = FT.Tal.foljd(rader.map(function (r) { return r.id; }), function (i) {
    document.querySelectorAll('#rs-samtal .rs-rep').forEach(function (e) { e.classList.toggle('talar', +e.dataset.rep === i); });
    var e = document.querySelector('#rs-samtal .rs-rep[data-rep="' + i + '"]'); if (e && e.scrollIntoView) e.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  });
  spel.klar.then(function () { if (samtalSpel === spel) tystaSamtal(); });
}
function tystaSamtal() {
  if (samtalSpel) { samtalSpel = null; FT.Tal.tyst(); }
  document.querySelectorAll('#rs-samtal .rs-rep').forEach(function (e) { e.classList.remove('talar'); });
  var b = document.querySelector('.rs-lyssna'); if (b) b.textContent = '▶ Escuchar';
}
function sattText(k) {
  try { localStorage.setItem('falttag_tal_text', k); } catch (e) {}
  var c = $('rs-samtal'); if (c) c.className = 'rs-samtal t-' + k;
  document.querySelectorAll('.rs-tval [data-rs^="txt-"]').forEach(function (b) { b.classList.toggle('vald', b.dataset.rs === 'txt-' + k); });
}
function rop(id, vanta) { if (FT.Tal) FT.Tal.spela(id, { vanta: vanta || 15, inteOver: true }); }
function nyKrok(forsokSamma) {
  if (!forsokSamma) ogonblick = JSON.stringify({ skador: resa.skador, chator: resa.chator, krockar: resa.krockar });
  K = R.nyKrok(resa, resa.krok, resa.forsokK || 0);
  vald = 0; planT = 0; paus = false; manuell = -100; spar = {}; rok = []; fx = []; prog = null; overTimer = 0;
  K.skepp.forEach(function (sk) { spar[sk.id] = []; });
  terr = byggTerrang(K); helCam(); byggStrommar(); kors = R.korsningar(K);
  byggRader(); storlek(); helCam(); prognos(true);
  var d = K.def, h = Math.floor(d.tid / 60), m = Math.round(d.tid % 60);
  ruta('<div class="mh-dag">Curva ' + (resa.krok + 1) + ' de ' + resa.krokar.length + ' · alrededor de ' + (h < 10 ? '0' : '') + h + '.' + (m < 10 ? '0' : '') + m + '</div><h2 style="border:0;margin:6px 0">' + d.namn + '</h2><p class="mh-text">' + d.text + '</p>' +
    '<p class="m-liten">' + K.skepp.length + ' buques' + (K.skepp.some(function (s) { return s.chataMed; }) ? ', de ellos ' + K.skepp.filter(function (s) { return s.chataMed; }).length + ' con una chata a remolque. Una chata a remolque hace al buque todavía más lento, y cuando el vapor afloja la chata sigue con la corriente.' : '.') + ' El baqueano calcula ' + mmss(K.lotsTid) + ' para pasar la curva.' + (K.kanoner.length ? ' Aquí hay cañones entre los matorrales de las orillas.' : '') + '</p>' +
    '<button class="knapp gron" data-rs="plan">Traza las líneas</button>');
}
function mmss(s) { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + '.' + (s % 60 < 10 ? '0' : '') + (s % 60); }
function ruta(html) { $('rs-ruta').innerHTML = html; $('rs-ruta').style.display = ''; }
function stangRuta() { $('rs-ruta').style.display = 'none'; }
function korVidare() { if (!K || K.fas !== 'val') return; R.valKlar(K); klockljud(1, 0); panelTopp(); prognos(true); }
function kastaLoss() { if (!K || K.fas !== 'plan') return; R.kasta(K); ljudStart(); klockljud(2, 0); toast('¡Suelten amarras! El telégrafo suena en todos los buques.'); panelTopp(); }

// ═════════ Panelen: en maskintelegraf per fartyg ═════════
// Ett fartyg i taget: bläddra med ‹ ›, tryck på en bricka eller på fartyget i floden. Brickorna visar alla fartygs fart och läge.
function byggRader() {
  $('rs-rader').innerHTML = '<div class="rs-valt"><button class="rs-byt" data-byt="-1" aria-label="Barco anterior">‹</button><div class="rs-namn"><b id="rs-vnamn"></b><span class="rs-st" id="rs-vst"></span></div><button class="rs-byt" data-byt="1" aria-label="Barco siguiente">›</button></div>' +
    '<div class="rs-tel">' + R.ORD.map(function (o, k) { return '<button data-o="' + k + '"' + (k < R.MINORD ? ' class="las"' : '') + '>' + o + '</button>'; }).join('') + '<span class="rs-nal" id="rs-nal"></span></div>' +
    '<div class="rs-brickor">' + K.skepp.map(function (sk, i) { return '<button class="rs-bricka" data-i="' + i + '"><b><i style="background:' + sk.f.farg + '"></i>' + (sk.f.kort || sk.f.namn) + '</b><span></span></button>'; }).join('') + '</div>';
  panelTopp(); panelRam(true);
}
function valjSkepp(i, lugn) { if (!K || !K.skepp.length) return; vald = (i + K.skepp.length) % K.skepp.length; prognos(true); panelRam(true); if (!lugn) { planT = tid; manuell = -100; } }
function panelTopp() {
  var h = '', n = '';
  if (K.fas === 'val') { var vs2 = K.skepp[K.valSk]; h = '<div class="rs-hjalp rs-valtext"><b>' + vs2.f.namn + '</b> se acerca al punto de viraje. Arrastra los dos círculos para trazar la línea siguiente. Lo que harán los otros buques todavía no está decidido.</div>'; n = '<button class="knapp gron" id="rs-vidare">Seguir ▶</button>'; }
  else if (K.fas === 'plan') { h = '<div class="rs-hjalp">' + ST.text({ finger: 'Un barco cada vez: arrastra su anillo para trazar la línea y elige la velocidad.', mus: 'Un barco cada vez: las flechas izquierda y derecha cambian de barco; arriba y abajo, la velocidad. Arrastra el anillo con el ratón para trazar la línea.' }) + ' ' + (resa.niva < 2 ? 'Las sombras muestran dónde estarán los buques en 30, 60 y 90 segundos.' : 'La sombra muestra dónde estará dentro de 30, 60 y 90 segundos.') + '</div>'; n = '<button class="knapp gron" id="rs-kasta">Soltar amarras ▶</button>'; }
  else h = '<div class="rs-hjalp" id="rs-lots"></div>';
  $('rs-pan-topp').innerHTML = h; $('rs-pan-bott').innerHTML = n;
  var b = $('rs-kasta'); if (b) b.onclick = function () { kastaLoss(); };
  var v = $('rs-vidare'); if (v) v.onclick = function () { korVidare(); };
}
var ORDPOS = [10, 30, 50, 70, 90];
function nalPos(sk) { var v = sk.vw / (sk.f.vmax * (1 - 0.45 * sk.dmg.fart)), O = R.ORD_V; if (v <= O[0]) return ORDPOS[0]; for (var k = 0; k < 4; k++) if (v <= O[k + 1]) return ORDPOS[k] + (ORDPOS[k + 1] - ORDPOS[k]) * (v - O[k]) / (O[k + 1] - O[k]); return ORDPOS[4]; }
function panelRam(alla) {
  if (!K) return;
  var brickor = $('rs-rader').querySelectorAll('.rs-bricka');
  K.skepp.forEach(function (sk, i) {
    var br = brickor[i]; if (!br) return;
    var skjuts = K.kanoner && K.kanoner.some(function (kn) { return kn.mal === i; });
    var st = sk.ute ? 'pasó' : sk.fast > 0 ? '¡varado!' : skjuts ? '¡bajo fuego!' : (K.fas === 'kor' && sk.st < 0.4 && Math.abs(sk.bana.kap[R.bIdx(sk.bana, sk.lam)]) > 1 / 900) ? '¡no gobierna!' : sk.st < 0.4 && K.fas === 'kor' ? 'sin velocidad de gobierno' : '';
    var fara = st === '¡varado!' || st === '¡no gobierna!' || st === '¡bajo fuego!', x = br.lastChild, txt = st || R.ORD[sk.ord];
    br.classList.toggle('vald', i === vald); br.classList.toggle('ute', sk.ute); br.classList.toggle('fara', fara); if (x.textContent !== txt) x.textContent = txt;
    if (i !== vald) return;
    var d = sk.dmg, skd = []; if (d.fart > 0.04) skd.push('rueda −' + Math.round(d.fart * 45) + '%'); if (d.man > 0.04) skd.push('timón'); if (d.eld > 0.04) skd.push('cañones'); if (sk.chata && sk.chata.sjunken) skd.push('se hundió la chata');
    var nm = (sk.f.kort || sk.f.namn) + (sk.chataMed ? ' + chata' : ''), t2 = st + (skd.length ? (st ? ' · ' : '') + skd.join(', ') : ''); if ($('rs-vnamn').textContent !== nm) $('rs-vnamn').textContent = nm; $('rs-vnamn').style.borderColor = sk.f.farg;
    var el = $('rs-vst'); if (el.textContent !== t2) el.textContent = t2; el.classList.toggle('fara', fara);
    var bs = $('rs-rader').querySelectorAll('.rs-tel button'); for (var k = 0; k < bs.length; k++) { bs[k].classList.toggle('pa', k === sk.ord); bs[k].disabled = sk.ute; }
    $('rs-nal').style.left = nalPos(sk) + '%';
  });
  var l = $('rs-lots'); if (l) l.textContent = 'El baqueano: ' + mmss(K.lotsTid) + ' · ustedes: ' + mmss(K.t) + (K.skepp.some(function (s) { return s.ute; }) ? ' · pasaron: ' + K.skepp.filter(function (s) { return s.ute; }).length + ' de ' + K.skepp.length : '');
  var fors = resa.forsening, el2 = $('rs-fors'); el2.textContent = (fors >= 0 ? 'Retraso +' : 'Tiempo ganado ') + Math.abs(Math.round(fors)) + ' min'; el2.className = fors > 8 ? 'rod' : fors > 2 ? 'gul' : 'gron';
  $('rs-titel').textContent = 'Curva ' + Math.min(resa.krokar.length, resa.krok + 1) + '/' + resa.krokar.length + ': ' + K.def.namn;
  $('rs-paus').textContent = paus ? '▶' : '❚❚'; $('rs-snabb').textContent = snabb ? '×2 activado' : '×2'; $('rs-snabb').classList.toggle('pa', snabb);
  $('rs-ljud').textContent = ljudPa ? '🔊' : '🔇'; $('rs-ljud').setAttribute('aria-label', ljudPa ? 'Sonido activado' : 'Sonido apagado');
}
function order(i, o) {
  if (!K || !K.skepp[i] || K.skepp[i].ute) return;
  if (o < R.MINORD) { toast(o === 1 ? 'Alto está prohibido esta noche. Un buque quieto es un blanco regalado para los cañones de la orilla.' : 'Atrás está prohibido esta noche. El telégrafo queda en Despacio, Media o Toda.', 'onodig'); vald = i; panelRam(true); return; }
  var gammal = K.skepp[i].ord; R.order(K, i, o); vald = i; ljudStart();
  if (A && gammal !== o) { var kb = R.kropp(K.skepp[i]), sp = W(kb.x, kb.y); klockljud(o === 0 ? 2 : o === 1 ? 1 : o - 1, (sp[0] / cw) * 2 - 1); }
  prognos(true); panelRam(true);
}

// ═════════ Förutsägelse ═════════
function prognos(nu) {
  if (!K) return; if (!nu && tid - progT < 0.25) return; progT = tid;
  prog = R.prognos(K, 90, 1);
}
function synligaSkuggor() { if (!prog) return []; if (resa.niva === 0) return K.skepp.map(function (s, i) { return i; }); if (resa.niva === 1 || K.fas === 'plan' || K.fas === 'val') return [vald]; return []; }
function synligaVarningar() {
  if (!prog) return []; var gr = resa.niva === 0 ? 90 : resa.niva === 1 ? 40 : K.fas === 'plan' || K.fas === 'val' ? 0 : 15;
  return prog.konflikt.filter(function (k) { return k.t <= gr; });
}

// ═════════ Kamera och pek ═════════
function storlek() {
  duk = $('rs-duk'); var box = $('rs-box'); DPR = Math.min(2, window.devicePixelRatio || 1);
  cw = box.clientWidth; ch = box.clientHeight; duk.width = Math.round(cw * DPR); duk.height = Math.round(ch * DPR); duk.style.width = cw + 'px'; duk.style.height = ch + 'px';
  c = duk.getContext('2d'); if (K) helCam(true);
}
function helCam(behall) {
  var b = K.G.box, bw = b.x1 - b.x0, bh = b.y1 - b.y0; fit = Math.min(cw / bw, ch / bh);
  if (!behall || cam.z < fit) { cam.z = fit; cam.x = (b.x0 + b.x1) / 2; cam.y = (b.y0 + b.y1) / 2; }
  klampCam();
}
function valCam(dtv) {
  var sk = K.skepp[K.valSk], B = sk.bana, G = K.G, x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, kb = R.kropp(sk);
  for (var k = R.bIdx(B, sk.lam); k <= G.i1; k += 6) { x0 = Math.min(x0, B.x[k]); y0 = Math.min(y0, B.y[k]); x1 = Math.max(x1, B.x[k]); y1 = Math.max(y1, B.y[k]); }
  x0 = Math.min(x0, kb.x); x1 = Math.max(x1, kb.x); y0 = Math.min(y0, kb.y); y1 = Math.max(y1, kb.y);
  var z = klamp(Math.min(cw / (x1 - x0 + 260), ch / (y1 - y0 + 240)), fit, fit * 1.7), f = Math.min(1, dtv * 2);
  cam.z += (z - cam.z) * f; cam.x += ((x0 + x1) / 2 - cam.x) * f; cam.y += ((y0 + y1) / 2 - cam.y) * f; klampCam();
}
function foljCam(dtv) {
  var b = K.G.box, x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, n = 0;
  K.skepp.forEach(function (sk) { if (sk.ute) return; var kb = R.kropp(sk); if (kb.x < b.x0 - 60 || kb.x > b.x1 + 60 || kb.y < b.y0 - 60 || kb.y > b.y1 + 60) return; x0 = Math.min(x0, kb.x); y0 = Math.min(y0, kb.y); x1 = Math.max(x1, kb.x); y1 = Math.max(y1, kb.y); n++; });
  synligaVarningar().forEach(function (k) { x0 = Math.min(x0, k.x); y0 = Math.min(y0, k.y); x1 = Math.max(x1, k.x); y1 = Math.max(y1, k.y); });
  if (!n) return;
  var mz = Math.min(cw / (x1 - x0 + 300), ch / (y1 - y0 + 260)), z = klamp(mz, fit, fit * 1.7), f = Math.min(1, dtv * 1.2);
  cam.z += (z - cam.z) * f; cam.x += ((x0 + x1) / 2 - cam.x) * f; cam.y += ((y0 + y1) / 2 - cam.y) * f; klampCam();
}
function klampCam() { if (!K) return; var b = K.G.box; cam.z = klamp(cam.z, fit, fit * 3.2); var hw = cw / 2 / cam.z, hh = ch / 2 / cam.z; cam.x = (b.x1 - b.x0) / 2 < hw ? (b.x0 + b.x1) / 2 : klamp(cam.x, b.x0 + hw, b.x1 - hw); cam.y = (b.y1 - b.y0) / 2 < hh ? (b.y0 + b.y1) / 2 : klamp(cam.y, b.y0 + hh, b.y1 - hh); }
function W(x, y) { return [(x - cam.x) * cam.z + cw / 2, (y - cam.y) * cam.z + ch / 2]; }
function V(sx, sy) { return [(sx - cw / 2) / cam.z + cam.x, (sy - ch / 2) / cam.z + cam.y]; }
// Under planeringen visar kameran det valda fartygets linje. Dubbeltryck på vattnet visar hela kröken.
var planT = 0;
function planCam(dtv) {
  var sk = K.skepp[vald], B = sk && sk.bana, G = K.G; if (!B) return; var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, kb = R.kropp(sk);
  var liten = cw < 560, hh = R.handtag(K, vald, 1);      // på en smal skärm räcker fartyget och ringarna: då blir de stora nog för fingret
  if (liten && hh.length) hh.forEach(function (h) { x0 = Math.min(x0, h.x); y0 = Math.min(y0, h.y); x1 = Math.max(x1, h.x); y1 = Math.max(y1, h.y); });
  else for (var k = Math.max(0, R.bIdx(B, sk.lam)); k <= G.i1; k += 6) { x0 = Math.min(x0, B.x[k]); y0 = Math.min(y0, B.y[k]); x1 = Math.max(x1, B.x[k]); y1 = Math.max(y1, B.y[k]); }
  x0 = Math.min(x0, kb.x); x1 = Math.max(x1, kb.x); y0 = Math.min(y0, kb.y); y1 = Math.max(y1, kb.y);
  var z = klamp(Math.min(cw / (x1 - x0 + (liten ? 120 : 170)), ch / (y1 - y0 + 150)), fit, fit * 2.2), f = Math.min(1, dtv * 5);
  cam.z += (z - cam.z) * f; cam.x += ((x0 + x1) / 2 - cam.x) * f; cam.y += ((y0 + y1) / 2 - cam.y) * f; klampCam();
}
var pek = {}, drag = null, nyp = null, tryck = null, sistTryck = 0;
function pekNer(e) {
  if (!K) return; ljudStart(); var mus = e.pointerType === 'mouse'; if (mus && e.button > 0) { if (e.button === 2) { cam.z = fit; helCam(); manuell = K.fas === 'kor' ? tid : 1e9; } return; }      // höger knapp: hela kröken
  duk.setPointerCapture && duk.setPointerCapture(e.pointerId);
  var r = duk.getBoundingClientRect(), sx = e.clientX - r.left, sy = e.clientY - r.top; pek[e.pointerId] = { x: sx, y: sy };
  var ids = Object.keys(pek);
  if (ids.length === 2) { drag = null; tryck = null; var p1 = pek[ids[0]], p2 = pek[ids[1]]; nyp = { d: Math.hypot(p1.x - p2.x, p1.y - p2.y), z: cam.z, mx: (p1.x + p2.x) / 2, my: (p1.y + p2.y) / 2, cx: cam.x, cy: cam.y }; return; }
  tryck = { x: sx, y: sy, t: performance.now(), cx: cam.x, cy: cam.y, rorde: false };
  if (K.fas === 'plan' || K.fas === 'val') {
    var bast = null, bd = 32, i0 = K.fas === 'val' ? K.valSk : vald;
    R.handtag(K, i0, K.fas === 'val' ? 2 : 1).forEach(function (hd) { var p = W(hd.x, hd.y), d = Math.hypot(p[0] - sx, p[1] - sy), G = K.G; if (d < bd) { bd = d; bast = { i: i0, j: hd.j, ben: K.fas === 'val' ? 2 : 1, sx: sx, sy: sy, v0: (hd.x - G.x[hd.k]) * G.nx[hd.k] + (hd.y - G.y[hd.k]) * G.ny[hd.k], damp: mus ? 1 : 0.7, lupp: !mus }; } });
    if (bast) { drag = bast; vald = bast.i; manuell = 1e9; panelRam(true); }
  }
}
function pekFlytt(e) {
  if (!pek[e.pointerId]) return; var r = duk.getBoundingClientRect(), sx = e.clientX - r.left, sy = e.clientY - r.top; pek[e.pointerId] = { x: sx, y: sy };
  var ids = Object.keys(pek);
  if (nyp && ids.length === 2) { var p1 = pek[ids[0]], p2 = pek[ids[1]], d = Math.hypot(p1.x - p2.x, p1.y - p2.y), mx = (p1.x + p2.x) / 2, my = (p1.y + p2.y) / 2; var w0 = [(nyp.mx - cw / 2) / nyp.z + nyp.cx, (nyp.my - ch / 2) / nyp.z + nyp.cy]; manuell = tid; cam.z = klamp(nyp.z * d / nyp.d, fit, fit * 3.2); cam.x = w0[0] - (mx - cw / 2) / cam.z; cam.y = w0[1] - (my - ch / 2) / cam.z; klampCam(); return; }
  if (drag) {
    var hd = R.handtag(K, drag.i, drag.ben).filter(function (h2) { return h2.j === drag.j; })[0], G = K.G, k = hd.k, val = drag.v0 + ((sx - drag.sx) * G.nx[k] + (sy - drag.sy) * G.ny[k]) / cam.z * drag.damp * ST.val.sikta;      // fingret rör sig lite längre än ringen: då går det att lägga linjen noga
    var res = R.satt(K, drag.i, drag.j, val);
    if (res.begr && performance.now() - toastT > 1400) { var nm = K.skepp[drag.i].f.namn; toast(res.varfor === 'sving' ? 'Demasiado cerrado: ' + nm + ' no puede virar tanto' + (K.skepp[drag.i].chataMed ? ' con la chata a remolque.' : '.') : res.varfor === 'sand' ? 'Ahí está el banco de arena.' : 'Demasiado cerca de la orilla.', 'ont'); }
    drag.begr = res.begr ? tid : drag.begr; kors = R.korsningar(K); prognos(true); return;
  }
  if (tryck && (tryck.rorde || ST.arDrag(sx - tryck.x, sy - tryck.y, e))) { tryck.rorde = true; manuell = K.fas === 'kor' || K.fas === 'val' ? tid : 1e9; cam.x = tryck.cx - (sx - tryck.x) / cam.z; cam.y = tryck.cy - (sy - tryck.y) / cam.z; klampCam(); }
}
function pekUpp(e) {
  if (e.pointerType === 'mouse' && e.button > 0) return; var var2 = pek[e.pointerId]; delete pek[e.pointerId];
  if (nyp) { if (Object.keys(pek).length < 2) nyp = null; tryck = null; return; }
  if (drag) { drag = null; return; }
  if (tryck && !tryck.rorde && var2) {
    var w = V(var2.x, var2.y), bast = -1, bd = 34 / cam.z;
    K.skepp.forEach(function (sk, i) { if (sk.borta) return; var kb = R.kropp(sk), q = R.segDist(kb.ax, kb.ay, kb.bx, kb.by, w[0], w[1], w[0], w[1]); if (q.d - kb.r < bd) { bd = q.d - kb.r; bast = i; } });
    var nu = performance.now();
    if (bast >= 0) valjSkepp(bast);
    else if (nu - sistTryck < 330) { cam.z = fit; helCam(); manuell = K.fas === 'kor' ? tid : 1e9; }
    sistTryck = nu;
  }
  tryck = null;
}

// ═════════ Terrängen (målas en gång per krök) ═════════
function byggTerrang(K) {
  var G = K.G, def = K.def, b = G.box, PX = 1.6, W2 = Math.ceil((b.x1 - b.x0) * PX), H2 = Math.ceil((b.y1 - b.y0) * PX);
  var cv = document.createElement('canvas'); cv.width = W2; cv.height = H2; var g = cv.getContext('2d'), r = R.rng(def.id.length * 7919 + 17);
  g.setTransform(PX, 0, 0, PX, -b.x0 * PX, -b.y0 * PX);
  // mark
  g.fillStyle = '#3b4826'; g.fillRect(b.x0, b.y0, b.x1 - b.x0, b.y1 - b.y0);
  for (var i = 0; i < 1400; i++) { var x = b.x0 + r() * (b.x1 - b.x0), y = b.y0 + r() * (b.y1 - b.y0), rr = 5 + r() * 26; g.fillStyle = 'rgba(' + (40 + r() * 40 | 0) + ',' + (52 + r() * 36 | 0) + ',' + (26 + r() * 20 | 0) + ',0.35)'; g.beginPath(); g.arc(x, y, rr, 0, 7); g.fill(); }
  // vatten
  function polygon(G2, i0, i1) { var L = [], Rr = []; for (var k = i0; k <= i1; k++) { L.push([G2.x[k] - G2.nx[k] * G2.wp[k], G2.y[k] - G2.ny[k] * G2.wp[k]]); Rr.push([G2.x[k] + G2.nx[k] * G2.ws[k], G2.y[k] + G2.ny[k] * G2.ws[k]]); } return { L: L, R: Rr }; }
  function vag(P) { g.beginPath(); P.L.forEach(function (p, k) { k ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); }); for (var k = P.R.length - 1; k >= 0; k--) g.lineTo(P.R[k][0], P.R[k][1]); g.closePath(); }
  var P = polygon(G, 0, G.n - 1), Pb = null;
  if (def.bi) { var Gb = R.geo({ pts: def.bi.pts, w: def.bi.w, strom: 1, id: def.id + 'bi' }); Pb = polygon(Gb, Math.round(R.EXT / 4), Gb.n - 1 - Math.round((R.UT + 20) / 4)); Pb.G = Gb; }
  g.lineJoin = 'round';
  // strandkant av lera och sand
  [P, Pb].forEach(function (Q) { if (!Q) return; vag(Q); g.strokeStyle = '#6a5a3c'; g.lineWidth = 16; g.stroke(); g.strokeStyle = '#857250'; g.lineWidth = 8; g.stroke(); });
  if (Pb) { vag(Pb); g.fillStyle = '#8c5d3c'; g.fill(); }
  vag(P); g.fillStyle = '#2d5866'; g.fill();
  g.save(); vag(P); g.clip();
  // djupare mitt
  g.strokeStyle = 'rgba(10,30,40,0.35)'; g.lineCap = 'round';
  g.beginPath(); for (var k = 0; k < G.n; k += 2) { k ? g.lineTo(G.x[k], G.y[k]) : g.moveTo(G.x[k], G.y[k]); } g.lineWidth = (G.wp[G.i0] + G.ws[G.i0]) * 0.8; g.stroke();
  // Paranás vatten längs vänstra stranden nedanför mynningen
  if (Pb) {
    var kj = R.narmast(G, def.tvar.x, def.tvar.y);
    for (var lag = 0; lag < 3; lag++) { g.beginPath(); var st = true; for (k = kj - 20; k < G.n; k += 2) { var o = -G.wp[k] * (0.55 - lag * 0.12); var xx = G.x[k] + G.nx[k] * o, yy = G.y[k] + G.ny[k] * o; st ? g.moveTo(xx, yy) : g.lineTo(xx, yy); st = false; } g.strokeStyle = 'rgba(122,80,52,' + (0.5 - lag * 0.12) + ')'; g.lineWidth = G.wp[kj + 40] * (0.9 + lag * 0.35); g.stroke(); }
  }
  // grunt vid stränderna
  vag(P); g.strokeStyle = 'rgba(90,130,120,0.35)'; g.lineWidth = 22; g.stroke(); g.strokeStyle = 'rgba(120,150,120,0.3)'; g.lineWidth = 9; g.stroke();
  g.restore();
  if (Pb) { g.save(); vag(Pb); g.clip(); vag(Pb); g.strokeStyle = 'rgba(150,110,70,0.35)'; g.lineWidth = 20; g.stroke(); g.restore();
    // barren över mynningen
    g.save(); vag(P); g.clip(); var kj2 = R.narmast(G, def.tvar.x, def.tvar.y); g.beginPath(); for (k = kj2 - 45; k <= kj2 + 30; k += 2) { var ox = G.x[k] - G.nx[k] * (G.wp[k] + 4), oy = G.y[k] - G.ny[k] * (G.wp[k] + 4); k === kj2 - 45 ? g.moveTo(ox, oy) : g.lineTo(ox, oy); } g.strokeStyle = 'rgba(150,125,85,0.55)'; g.lineWidth = 12; g.setLineDash([10, 7]); g.stroke(); g.setLineDash([]); g.restore(); }
  // sandbankar
  (def.sand || []).forEach(function (sb) {
    g.save(); g.translate(sb.x, sb.y); g.rotate(sb.rot);
    g.fillStyle = 'rgba(120,160,140,0.35)'; g.beginPath(); g.ellipse(0, 0, sb.rx + 22, sb.ry + 16, 0, 0, 7); g.fill();
    g.fillStyle = 'rgba(140,170,140,0.35)'; g.beginPath(); g.ellipse(0, 0, sb.rx + 9, sb.ry + 7, 0, 0, 7); g.fill();
    g.fillStyle = '#b39e70'; g.beginPath(); g.ellipse(0, 0, sb.rx, sb.ry, 0, 0, 7); g.fill();
    g.fillStyle = '#c9b585'; g.beginPath(); g.ellipse(-sb.rx * 0.1, -sb.ry * 0.15, sb.rx * 0.8, sb.ry * 0.55, 0, 0, 7); g.fill();
    for (var q = 0; q < 50; q++) { var a = r() * 6.28, rr2 = Math.sqrt(r()); g.fillStyle = r() < 0.5 ? 'rgba(90,80,50,0.4)' : 'rgba(230,215,170,0.5)'; g.fillRect(Math.cos(a) * rr2 * sb.rx * 0.9, Math.sin(a) * rr2 * sb.ry * 0.8, 1.2, 1.2); }
    for (q = 0; q < 6; q++) { g.fillStyle = '#4e6a34'; g.beginPath(); g.arc((r() - 0.5) * sb.rx * 1.4, (r() - 0.5) * sb.ry, 2 + r() * 3, 0, 7); g.fill(); }
    g.restore();
  });
  // vass och camalotes längs kanterna
  function kantGrönt(G2, i0, i1) {
    for (var k2 = i0; k2 <= i1; k2 += 1) for (var sd = -1; sd <= 1; sd += 2) {
      if (r() > 0.55) continue; var w = sd < 0 ? G2.wp[k2] : G2.ws[k2], in2 = 3 + r() * 11, o2 = sd * (w - in2), x2 = G2.x[k2] + G2.nx[k2] * o2, y2 = G2.y[k2] + G2.ny[k2] * o2;
      g.fillStyle = r() < 0.5 ? '#3f5e2c' : '#55753a'; g.beginPath(); g.arc(x2, y2, 1.5 + r() * 3.5, 0, 7); g.fill();
      if (r() < 0.1) { g.fillStyle = '#9a86c8'; g.fillRect(x2, y2, 1.2, 1.2); }
    }
  }
  kantGrönt(G, 0, G.n - 1); if (Pb) kantGrönt(Pb.G, 0, Pb.G.n - 1);
  // träd och palmer på land
  function iVatten(x, y, marg) {
    var k3 = R.narmast(G, x, y), lat = (x - G.x[k3]) * G.nx[k3] + (y - G.y[k3]) * G.ny[k3], along = (x - G.x[k3]) * G.tx[k3] + (y - G.y[k3]) * G.ty[k3];
    if (Math.abs(along) < 6 && lat > -G.wp[k3] - marg && lat < G.ws[k3] + marg) return true;
    if (Pb) { var k4 = R.narmast(Pb.G, x, y), G4 = Pb.G, lat4 = (x - G4.x[k4]) * G4.nx[k4] + (y - G4.y[k4]) * G4.ny[k4], al4 = (x - G4.x[k4]) * G4.tx[k4] + (y - G4.y[k4]) * G4.ty[k4]; if (Math.abs(al4) < 6 && lat4 > -G4.wp[k4] - marg && lat4 < G4.ws[k4] + marg) return true; }
    return false;
  }
  var trad = [];
  for (i = 0; i < 2600; i++) { var tx = b.x0 + r() * (b.x1 - b.x0), ty = b.y0 + r() * (b.y1 - b.y0); if (iVatten(tx, ty, 12)) continue; trad.push([tx, ty, 3 + r() * 6, r()]); }
  trad.sort(function (a2, b2) { return a2[1] - b2[1]; });
  trad.forEach(function (t) { g.fillStyle = 'rgba(15,20,8,0.45)'; g.beginPath(); g.arc(t[0] + 2.5, t[1] + 2.5, t[2], 0, 7); g.fill(); });
  trad.forEach(function (t) {
    if (t[3] < 0.12) { g.strokeStyle = '#4f6a2c'; g.lineWidth = 1.4; for (var a3 = 0; a3 < 7; a3++) { var an = a3 * 0.9 + t[0]; g.beginPath(); g.moveTo(t[0], t[1]); g.lineTo(t[0] + Math.cos(an) * t[2] * 1.3, t[1] + Math.sin(an) * t[2] * 1.3); g.stroke(); } return; }
    var gr = 50 + (t[3] * 40 | 0); g.fillStyle = 'rgb(' + (32 + (t[3] * 18 | 0)) + ',' + gr + ',' + (22 + (t[3] * 10 | 0)) + ')'; g.beginPath(); g.arc(t[0], t[1], t[2], 0, 7); g.fill();
    g.fillStyle = 'rgba(140,170,90,0.18)'; g.beginPath(); g.arc(t[0] - t[2] * 0.3, t[1] - t[2] * 0.3, t[2] * 0.55, 0, 7); g.fill();
  });
  var ljus = [];
  // Humaitás batterier på ytterstranden
  if (def.id === 'humaita') {
    var kb0 = R.narmast(G, 552, 285);
    for (k = kb0 - 40; k <= kb0 + 40; k += 5) { var o3 = G.wp[k] + 16, bx = G.x[k] - G.nx[k] * o3, by = G.y[k] - G.ny[k] * o3, h = Math.atan2(G.ty[k], G.tx[k]);
      g.save(); g.translate(bx, by); g.rotate(h); g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(-9, -2, 20, 7); g.fillStyle = '#7a4a34'; g.fillRect(-10, -3, 20, 6); g.fillStyle = '#5b3828'; g.fillRect(-10, -3, 20, 2); g.fillStyle = '#1a1a1a'; for (var gk = -6; gk <= 6; gk += 6) { g.beginPath(); g.arc(gk, 1.5, 1.4, 0, 7); g.fill(); } g.restore();
      if ((k - kb0) % 15 === 0) ljus.push([G.x[k] - G.nx[k] * (o3 + 8), G.y[k] - G.ny[k] * (o3 + 8), 0.6]); }
    var fx2 = G.x[kb0] - G.nx[kb0] * (G.wp[kb0] + 62), fy2 = G.y[kb0] - G.ny[kb0] * (G.wp[kb0] + 62);
    g.save(); g.translate(fx2, fy2); g.rotate(Math.atan2(G.ty[kb0], G.tx[kb0])); g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(-16, -9, 36, 22); g.fillStyle = '#8a5a40'; g.fillRect(-18, -11, 36, 22); g.fillStyle = '#a37050'; g.fillRect(-14, -7, 28, 14); g.fillStyle = '#d8cfb8'; g.fillRect(-4, -4, 8, 8); g.restore();
    ljus.push([fx2, fy2, 1]);
  }
  // Corrientes
  if (def.stad) {
    for (i = 0; i < 46; i++) { k = Math.floor(G.i0 + (G.i1 - G.i0) * (0.55 + r() * 0.42)); var dist = G.wp[k] + 22 + r() * 90, hx = G.x[k] - G.nx[k] * dist, hy = G.y[k] - G.ny[k] * dist, hh2 = Math.atan2(G.ty[k], G.tx[k]) + (r() - 0.5) * 0.2, wd = 8 + r() * 10, dp = 6 + r() * 6;
      if (iVatten(hx, hy, 8)) continue;
      g.save(); g.translate(hx, hy); g.rotate(hh2); g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(-wd / 2 + 1.5, -dp / 2 + 1.5, wd, dp); g.fillStyle = r() < 0.7 ? '#8e4b33' : '#b8ab90'; g.fillRect(-wd / 2, -dp / 2, wd, dp); g.fillStyle = 'rgba(0,0,0,0.18)'; g.fillRect(-wd / 2, 0, wd, dp / 2); g.restore();
      if (r() < 0.35) ljus.push([hx, hy, 0.35]); }
    k = Math.floor(G.i0 + (G.i1 - G.i0) * 0.78); var cx2 = G.x[k] - G.nx[k] * (G.wp[k] + 70), cy2 = G.y[k] - G.ny[k] * (G.wp[k] + 70);
    g.save(); g.translate(cx2, cy2); g.rotate(Math.atan2(G.ty[k], G.tx[k])); g.fillStyle = '#d8cfb8'; g.fillRect(-16, -5, 32, 10); g.fillRect(-4, -13, 8, 26); g.fillStyle = '#b0a68e'; g.fillRect(10, -4, 8, 8); g.restore(); ljus.push([cx2, cy2, 0.8]);
  }
  return { cv: cv, PX: PX, ljus: ljus, Gb: Pb ? Pb.G : null };
}
function byggStrommar() {
  var G = K.G, r = R.rng(99); strommar = [];
  for (var i = 0; i < 170; i++) { var k = G.i0 - 20 + Math.floor(r() * (G.i1 - G.i0 + 40)); strommar.push({ G: G, s: G.s[k], lat: (r() * 2 - 1) * 0.85, liv: r() * 6, l: 6 + r() * 10 }); }
  var Gb = terr.Gb; if (Gb) for (i = 0; i < 50; i++) { k = Gb.i0 + Math.floor(r() * (Gb.i1 - Gb.i0)); strommar.push({ G: Gb, bi: true, s: Gb.s[k], lat: (r() * 2 - 1) * 0.85, liv: r() * 6, l: 6 + r() * 10 }); }
}

// ═════════ Ritning ═════════
function ritaSkepp(f, x, y, h, z, alfa, sk) {
  var L = f.L, Bt = f.B, bh = Bt * 0.6, g = c;
  g.save(); g.translate(x, y); g.rotate(h); g.scale(z, z); g.globalAlpha = alfa;
  g.fillStyle = 'rgba(0,0,0,0.35)'; g.beginPath(); g.ellipse(2, 2.5, L * 0.52, bh * 0.62, 0, 0, 7); g.fill();
  function skrov(s) { g.beginPath(); g.moveTo(-L / 2 + 3 * s, -bh / 2 * s); g.lineTo(L * 0.16, -bh / 2 * s); g.quadraticCurveTo(L * 0.4, -bh / 2 * s, L / 2 * s, 0); g.quadraticCurveTo(L * 0.4, bh / 2 * s, L * 0.16, bh / 2 * s); g.lineTo(-L / 2 + 3 * s, bh / 2 * s); g.quadraticCurveTo(-L / 2 * s - 1, bh / 2 * s, -L / 2 * s - 1, 0); g.quadraticCurveTo(-L / 2 * s - 1, -bh / 2 * s, -L / 2 + 3 * s, -bh / 2 * s); g.closePath(); }
  // skovelhjulshus
  var px = -L * 0.03, pr = L * 0.11;
  [-1, 1].forEach(function (sd) {
    g.fillStyle = '#2c2117'; g.beginPath(); g.moveTo(px - pr, sd * bh / 2); g.lineTo(px - pr * 0.8, sd * Bt / 2); g.lineTo(px + pr * 0.8, sd * Bt / 2); g.lineTo(px + pr, sd * bh / 2); g.closePath(); g.fill();
    g.strokeStyle = '#c4a46a'; g.lineWidth = 0.5; for (var q = -3; q <= 3; q++) { g.beginPath(); g.moveTo(px, sd * bh / 2); g.lineTo(px + q * pr * 0.26, sd * Bt / 2 * 0.98); g.stroke(); }
  });
  skrov(1); g.fillStyle = '#211913'; g.fill(); g.strokeStyle = 'rgba(205,215,235,0.45)'; g.lineWidth = 0.7; g.stroke();
  skrov(0.86); g.fillStyle = '#8a6c48'; g.fill();
  g.strokeStyle = 'rgba(60,40,20,0.5)'; g.lineWidth = 0.3; for (var pl = -bh * 0.35; pl <= bh * 0.35; pl += 1.6) { g.beginPath(); g.moveTo(-L * 0.42, pl); g.lineTo(L * 0.3, pl); g.stroke(); }
  // däckshus, kanoner, master
  g.fillStyle = '#5a4430'; g.fillRect(-L * 0.33, -bh * 0.27, L * 0.2, bh * 0.54); g.fillStyle = '#6e5640'; g.fillRect(-L * 0.32, -bh * 0.22, L * 0.18, bh * 0.44);
  g.fillStyle = '#222'; var nk = f.typ === 'korvett' ? 3 : 2; for (var gk = 0; gk < nk; gk++) { var gx = L * 0.12 + gk * L * 0.09; g.fillRect(gx, -bh * 0.43, 2.4, 1.4); g.fillRect(gx, bh * 0.43 - 1.4, 2.4, 1.4); }
  g.beginPath(); g.arc(L * 0.36, 0, 1.6, 0, 7); g.fill(); g.fillRect(L * 0.36, -0.5, 4, 1);
  [L * 0.27, -L * 0.22].forEach(function (mx) { g.strokeStyle = '#6a4c2a'; g.lineWidth = 0.7; g.beginPath(); g.moveTo(mx, -bh * 0.5); g.lineTo(mx, bh * 0.5); g.stroke(); g.fillStyle = '#3a2a18'; g.beginPath(); g.arc(mx, 0, 0.9, 0, 7); g.fill(); });
  g.strokeStyle = '#6a4c2a'; g.lineWidth = 0.6; g.beginPath(); g.moveTo(L / 2, 0); g.lineTo(L / 2 + L * 0.09, 0); g.stroke();
  // skorsten
  g.fillStyle = '#0c0c0c'; g.beginPath(); g.arc(L * 0.05, 0, bh * 0.17, 0, 7); g.fill(); g.strokeStyle = '#4a4a4a'; g.lineWidth = 0.6; g.stroke(); g.fillStyle = '#2a1a10'; g.beginPath(); g.arc(L * 0.05, 0, bh * 0.1, 0, 7); g.fill();
  // flaggan i aktern och vimpeln
  var fx3 = -L / 2 - 1; g.fillStyle = '#d52b1e'; g.fillRect(fx3 - 4, -1.5, 4, 1); g.fillStyle = '#fff'; g.fillRect(fx3 - 4, -0.5, 4, 1); g.fillStyle = '#0038a8'; g.fillRect(fx3 - 4, 0.5, 4, 1);
  g.fillStyle = f.farg; g.beginPath(); g.moveTo(L * 0.27, -0.6); g.lineTo(L * 0.27 - 6, -0.1); g.lineTo(L * 0.27, 0.6); g.fill();
  // skovelhjulens skum
  if (sk) { var v = Math.abs(sk.vw) / f.vmax; if (v > 0.05) { g.strokeStyle = 'rgba(235,245,250,' + (0.25 + 0.5 * v) + ')'; g.lineWidth = 0.9; for (var sd2 = -1; sd2 <= 1; sd2 += 2) for (var q2 = 0; q2 < 4; q2++) { var ph = (tid * (3 + 6 * v) + q2 * 0.25) % 1, xx = px + (sk.vw >= 0 ? -1 : 1) * (pr * 0.3 + ph * pr * 1.6); g.beginPath(); g.moveTo(xx, sd2 * (Bt / 2 - 1)); g.lineTo(xx + (sk.vw >= 0 ? -1.5 : 1.5), sd2 * (Bt / 2 + 0.8 + ph)); g.stroke(); } } }
  g.restore();
}
function ritaPram(sk, z, alfa) {
  var p = sk.chata, g = c, s = W(p.x, p.y), L = R.CHATA.L, Bp = R.CHATA.B;
  g.save(); g.translate(s[0], s[1]); g.rotate(p.h); g.scale(z, z); g.globalAlpha = alfa * (p.sjunken ? 0 : 1);
  g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(-L / 2 + 1.5, -Bp / 2 + 1.5, L, Bp);
  g.fillStyle = '#3b2a18'; g.beginPath(); g.moveTo(-L / 2 + 2, -Bp / 2); g.lineTo(L / 2 - 2, -Bp / 2); g.quadraticCurveTo(L / 2, -Bp / 2, L / 2, 0); g.quadraticCurveTo(L / 2, Bp / 2, L / 2 - 2, Bp / 2); g.lineTo(-L / 2 + 2, Bp / 2); g.quadraticCurveTo(-L / 2, Bp / 2, -L / 2, 0); g.quadraticCurveTo(-L / 2, -Bp / 2, -L / 2 + 2, -Bp / 2); g.fill();
  g.fillStyle = '#6b5032'; g.fillRect(-L / 2 + 2, -Bp / 2 + 1, L - 4, Bp - 2);
  g.strokeStyle = 'rgba(40,25,10,0.5)'; g.lineWidth = 0.3; for (var q = -Bp / 2 + 2; q < Bp / 2 - 1; q += 1.3) { g.beginPath(); g.moveTo(-L / 2 + 2, q); g.lineTo(L / 2 - 2, q); g.stroke(); }
  g.fillStyle = '#1a1a1a'; g.beginPath(); g.arc(0, 0, 2.6, 0, 7); g.fill(); g.fillRect(0, -0.9, 7, 1.8); g.fillStyle = '#444'; g.beginPath(); g.arc(0, 0, 1.2, 0, 7); g.fill();
  if (p.hp < 0.6) { g.fillStyle = 'rgba(30,60,70,0.6)'; g.fillRect(-L / 2 + 2, -Bp / 2 + 1, (L - 4) * (1 - p.hp), Bp - 2); }
  g.restore();
}
function ritaLina(sk) {
  var p = sk.chata; if (p.sjunken) return; var kb = R.kropp(sk), sx = kb.x - kb.dx * kb.half, sy = kb.y - kb.dy * kb.half, bx = p.x + Math.cos(p.h) * R.CHATA.L / 2, by = p.y + Math.sin(p.h) * R.CHATA.L / 2;
  var slak = klamp(1 - (p.spand || 1), 0, 1) * 6, mx = (sx + bx) / 2 + kb.nx * slak, my = (sy + by) / 2 + kb.ny * slak, a = W(sx, sy), m = W(mx, my), b = W(bx, by);
  c.strokeStyle = 'rgba(200,180,140,0.75)'; c.lineWidth = Math.max(0.8, 0.35 * cam.z); c.beginPath(); c.moveTo(a[0], a[1]); c.quadraticCurveTo(m[0], m[1], b[0], b[1]); c.stroke();
}
var sprites = {};
function sprite(col) {
  if (sprites[col]) return sprites[col];
  var cv = document.createElement('canvas'); cv.width = cv.height = 64; var g = cv.getContext('2d'), rad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  rad.addColorStop(0, 'rgba(' + col + ',1)'); rad.addColorStop(0.45, 'rgba(' + col + ',0.45)'); rad.addColorStop(1, 'rgba(' + col + ',0)'); g.fillStyle = rad; g.fillRect(0, 0, 64, 64);
  return (sprites[col] = cv);
}
function skugga(sk, x, y, h, z) {
  var L = sk.f.L, bh = sk.f.B * 0.62, g = c; g.save(); g.translate(x, y); g.rotate(h); g.scale(z, z);
  g.beginPath(); g.moveTo(-L / 2, -bh / 2); g.lineTo(L * 0.2, -bh / 2); g.quadraticCurveTo(L * 0.42, -bh / 2, L / 2, 0); g.quadraticCurveTo(L * 0.42, bh / 2, L * 0.2, bh / 2); g.lineTo(-L / 2, bh / 2); g.closePath();
  g.fillStyle = sk.f.farg; g.globalAlpha = 0.18; g.fill(); g.globalAlpha = 0.85; g.strokeStyle = sk.f.farg; g.lineWidth = 1.4 / z; g.setLineDash([4 / z, 3 / z]); g.stroke(); g.setLineDash([]); g.restore();
}
function dimmaVid(x, y) { var d = K.def.dimma; if (!d) return 0; var tat = d[resa.niva]; var f = 0.55 + 0.45 * Math.sin(x * 0.006 + tid * 0.05) * Math.sin(y * 0.008 - tid * 0.04); return klamp(tat * f, 0, 0.92); }
function rita() {
  if (!K || !c) return;
  var g = c, G = K.G, z = cam.z;
  g.setTransform(DPR, 0, 0, DPR, 0, 0);
  var sx0 = skak > 0 ? (Math.random() - 0.5) * skak * 8 : 0, sy0 = skak > 0 ? (Math.random() - 0.5) * skak * 8 : 0; g.translate(sx0, sy0);
  g.fillStyle = '#0d1208'; g.fillRect(-10, -10, cw + 20, ch + 20);
  var b = G.box, o = W(b.x0, b.y0); g.imageSmoothingEnabled = true; g.drawImage(terr.cv, o[0], o[1], (b.x1 - b.x0) * z, (b.y1 - b.y0) * z);
  // strömmen
  g.lineCap = 'round';
  strommar.forEach(function (s) {
    var Gs = s.G, k = Math.min(Gs.n - 1, Math.max(0, Math.round(s.s / 4))), w = s.lat >= 0 ? Gs.ws[k] : Gs.wp[k], lat = s.lat * w, x = Gs.x[k] + Gs.nx[k] * lat, y = Gs.y[k] + Gs.ny[k] * lat;
    var u = s.bi ? null : R.tvar(K, x, y), cc = s.bi ? 1.3 : Gs.c[k], dx = Gs.tx[k] * cc + (u ? u.x : 0), dy = Gs.ty[k] * cc + (u ? u.y : 0), dl = Math.hypot(dx, dy) || 1, a = Math.sin(Math.PI * Math.min(1, s.liv / 6)) * 0.28;
    var p1 = W(x, y), p2 = W(x - dx / dl * s.l, y - dy / dl * s.l);
    g.strokeStyle = 'rgba(170,205,215,' + a + ')'; g.lineWidth = Math.max(0.6, 0.6 * z); g.beginPath(); g.moveTo(p1[0], p1[1]); g.lineTo(p2[0], p2[1]); g.stroke();
  });
  // kölvatten
  K.skepp.forEach(function (sk) {
    var sp = spar[sk.id]; if (!sp || sp.length < 2) return;
    for (var sd = -1; sd <= 1; sd += 2) { g.beginPath(); var forst = true; for (var i = sp.length - 1; i >= 0; i--) { var p = sp[i], age = tid - p.t, o2 = sk.f.B * 0.45 + age * 0.9, x = p.x - Math.sin(p.h) * o2 * sd, y = p.y + Math.cos(p.h) * o2 * sd; var s = W(x, y); forst ? g.moveTo(s[0], s[1]) : g.lineTo(s[0], s[1]); forst = false; } g.strokeStyle = 'rgba(220,235,240,0.16)'; g.lineWidth = Math.max(0.8, 1.2 * z); g.stroke(); }
    for (var j = 0; j < sp.length; j++) { var q = sp[j], ag = tid - q.t, s2 = W(q.x, q.y); if (q.v < 0.3) continue; g.fillStyle = 'rgba(225,238,242,' + (0.13 * (1 - ag / 18) * Math.min(1, q.v / 3)) + ')'; g.beginPath(); g.arc(s2[0], s2[1], (sk.f.B * 0.3 + ag * 0.7) * z, 0, 7); g.fill(); }
  });
  // natten
  var lj = K.def.ljus, mr = 112 + lj * 120 | 0, mg = 126 + lj * 100 | 0, mb = 172 + lj * 50 | 0;
  g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgb(' + mr + ',' + mg + ',' + mb + ')'; g.fillRect(-10, -10, cw + 20, ch + 20); g.globalCompositeOperation = 'source-over';
  // ljus: lyktor ombord, gnistor, fönster
  g.globalCompositeOperation = 'lighter';
  function glod(x, y, r, col, a) { var s = W(x, y), rr = r * z; if (a <= 0.005 || s[0] < -rr || s[0] > cw + rr || s[1] < -rr || s[1] > ch + rr) return; g.globalAlpha = Math.min(1, a); g.drawImage(sprite(col), s[0] - rr, s[1] - rr, rr * 2, rr * 2); g.globalAlpha = 1; }
  var natt = 1 - lj;
  K.skepp.forEach(function (sk) { if (sk.borta) return; var kb = R.kropp(sk); glod(kb.x - kb.dx * sk.f.L * 0.25, kb.y - kb.dy * sk.f.L * 0.25, 16, '255,190,110', 0.22 * natt); glod(kb.x + kb.dx * sk.f.L * 0.05, kb.y + kb.dy * sk.f.L * 0.05, 9, '255,120,40', 0.16 * natt * (0.6 + 0.4 * Math.sin(tid * 7 + sk.i))); });
  terr.ljus.forEach(function (l) { glod(l[0], l[1], 14 + l[2] * 10, '255,180,100', 0.2 * l[2] * natt + 0.05); });
  rok.forEach(function (p) { if (p.gnista) glod(p.x, p.y, 3, '255,150,60', 0.25 * (1 - p.age / p.liv)); });
  fx.forEach(function (f) { if (f.typ === 'blixt') glod(f.x, f.y, f.mynning ? 45 : 30, f.mynning ? '255,200,120' : '255,220,180', (f.mynning ? 0.9 : 0.6) * (1 - f.age / f.liv)); });
  g.globalCompositeOperation = 'source-over';
  // linjerna
  if (G.iW) {   // vändpunkten: en streckad linje tvärs över floden med två bojar
    var kw = G.iW, a1 = W(G.x[kw] - G.nx[kw] * G.wp[kw], G.y[kw] - G.ny[kw] * G.wp[kw]), a2 = W(G.x[kw] + G.nx[kw] * G.ws[kw], G.y[kw] + G.ny[kw] * G.ws[kw]);
    g.strokeStyle = 'rgba(255,236,190,0.55)'; g.lineWidth = 1.5; g.setLineDash([3, 5]); g.beginPath(); g.moveTo(a1[0], a1[1]); g.lineTo(a2[0], a2[1]); g.stroke(); g.setLineDash([]);
    [a1, a2].forEach(function (p) { g.fillStyle = '#d84a30'; g.beginPath(); g.arc(p[0], p[1], 4, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(p[0], p[1], 1.6, 0, 7); g.fill(); });
    var am = W(G.x[kw] - G.nx[kw] * (G.wp[kw] + 14), G.y[kw] - G.ny[kw] * (G.wp[kw] + 14)); g.font = 'bold 10px Arial'; g.textAlign = 'center'; g.fillStyle = 'rgba(255,236,190,0.85)'; g.fillText('punto de viraje', am[0], am[1]);
  }
  K.skepp.forEach(function (sk, i) {
    if (sk.ute) return; var B = sk.bana, k0 = K.fas === 'plan' ? G.i0 - 30 : R.bIdx(B, sk.lam), sel = i === vald, kslut = sk.ben2 ? G.i1 : G.iW;
    g.strokeStyle = sk.f.farg; g.globalAlpha = sel ? 0.95 : K.fas === 'plan' ? 0.6 : 0.32; g.lineWidth = sel ? 2.4 : 1.5; g.setLineDash(sel ? [8, 5] : [5, 6]);
    g.beginPath(); for (var k = Math.max(0, k0); k <= kslut; k += 2) { var s = W(B.x[k], B.y[k]); k === Math.max(0, k0) ? g.moveTo(s[0], s[1]) : g.lineTo(s[0], s[1]); } g.stroke(); g.setLineDash([]);
    if (!sk.ben2) { g.strokeStyle = 'rgba(220,220,210,0.35)'; g.lineWidth = 1.2; g.setLineDash([2, 6]); g.beginPath(); for (k = Math.max(kslut, k0); k <= G.i1; k += 2) { s = W(B.x[k], B.y[k]); k === Math.max(kslut, k0) ? g.moveTo(s[0], s[1]) : g.lineTo(s[0], s[1]); } g.stroke(); g.setLineDash([]); }
    var e = W(B.x[G.i1], B.y[G.i1]); g.fillStyle = sk.f.farg; g.beginPath(); g.arc(e[0], e[1], 4, 0, 7); g.fill();
    g.globalAlpha = 1;
  });
  if (K.fas === 'plan' || K.fas === 'val') {
    if (K.fas === 'plan') kors.forEach(function (k) { var s = W(k.x, k.y); g.strokeStyle = 'rgba(255,240,200,0.8)'; g.lineWidth = 1.3; g.beginPath(); g.arc(s[0], s[1], 6, 0, 7); g.stroke(); g.beginPath(); g.moveTo(s[0] - 3, s[1] - 3); g.lineTo(s[0] + 3, s[1] + 3); g.moveTo(s[0] + 3, s[1] - 3); g.lineTo(s[0] - 3, s[1] + 3); g.stroke(); });
    K.skepp.forEach(function (sk, i) { if (K.fas === 'val' && i !== K.valSk) return; R.handtag(K, i, K.fas === 'val' ? 2 : 1).forEach(function (hd) {
      var s = W(hd.x, hd.y), rot = (drag && drag.i === i && drag.j === hd.j && drag.begr && tid - drag.begr < 0.4), rr = i === vald ? 19 : 5; if (i !== vald) { g.globalAlpha = 0.6; g.strokeStyle = sk.f.farg; g.lineWidth = 2; g.beginPath(); g.arc(s[0], s[1], rr, 0, 7); g.stroke(); g.globalAlpha = 1; return; }
      g.fillStyle = 'rgba(0,0,0,0.45)'; g.beginPath(); g.arc(s[0], s[1], rr + 3, 0, 7); g.fill();
      g.strokeStyle = rot ? '#ff6a50' : sk.f.farg; g.lineWidth = 3; g.beginPath(); g.arc(s[0], s[1], rr, 0, 7); g.stroke();
      g.fillStyle = '#fff6e0'; g.beginPath(); g.arc(s[0], s[1], 3, 0, 7); g.fill();
      if (i === vald) { var ax = hd.nx * 28, ay = hd.ny * 28; g.strokeStyle = 'rgba(255,246,224,0.8)'; g.lineWidth = 1.5; [-1, 1].forEach(function (sd) { var tx = s[0] + ax * sd, ty = s[1] + ay * sd; g.beginPath(); g.moveTo(tx - hd.ny * 4 * sd + hd.nx * -4 * sd, ty + hd.nx * 4 * sd + hd.ny * -4 * sd); g.lineTo(tx, ty); g.lineTo(tx + hd.ny * 4 * sd + hd.nx * -4 * sd, ty - hd.nx * 4 * sd + hd.ny * -4 * sd); g.stroke(); }); }
    }); });
  }
  // skuggorna framåt i tiden
  var sk2 = synligaSkuggor();
  if (prog) sk2.forEach(function (i) {
    var sk = K.skepp[i]; if (!sk || sk.ute) return;
    [30, 60, 90].forEach(function (tt) { var p = prog.spar[i][tt - 1]; if (!p) return; var s = W(p.x, p.y); skugga(sk, s[0], s[1], p.h, z); g.fillStyle = 'rgba(255,246,224,0.85)'; g.font = 'bold 10px Arial'; g.textAlign = 'center'; g.fillText(tt + ' s', s[0], s[1] - sk.f.B * 0.55 * z - 4); });
  });
  // pråmar, linor och fartyg
  K.skepp.forEach(function (sk) { if (sk.chata && !sk.borta) { ritaLina(sk); ritaPram(sk, z, 1); } });
  K.skepp.forEach(function (sk) { if (sk.borta) return; var kb = R.kropp(sk), s = W(kb.x, kb.y); ritaSkepp(sk.f, s[0], s[1], kb.h, z, 1, sk); });
  // rök och gnistor
  rok.forEach(function (p) { var s = W(p.x, p.y); if (p.gnista) { g.fillStyle = 'rgba(255,170,70,' + (1 - p.age / p.liv) + ')'; g.fillRect(s[0], s[1], 1.6, 1.6); return; } var a = (p.krut ? 0.4 : 0.32) * (1 - p.age / p.liv); g.fillStyle = p.krut ? 'rgba(190,185,175,' + a + ')' : 'rgba(48,46,44,' + a + ')'; g.beginPath(); g.arc(s[0], s[1], p.r * z, 0, 7); g.fill(); });
  // effekter
  fx.forEach(function (f) {
    var s = W(f.x, f.y), a = 1 - f.age / f.liv;
    if (f.typ === 'ring') { g.strokeStyle = 'rgba(230,240,245,' + a * 0.7 + ')'; g.lineWidth = 2; g.beginPath(); g.arc(s[0], s[1], (4 + f.age * 14) * z, 0, 7); g.stroke(); }
    else if (f.typ === 'flisa') { g.fillStyle = 'rgba(150,110,60,' + a + ')'; g.save(); g.translate(s[0], s[1]); g.rotate(f.age * f.rv); g.fillRect(-1.5 * z, -0.4 * z, 3 * z, 0.8 * z); g.restore(); }
    else if (f.typ === 'lera') { g.fillStyle = 'rgba(120,95,60,' + a * 0.4 + ')'; g.beginPath(); g.arc(s[0], s[1], (3 + f.age * 6) * z, 0, 7); g.fill(); }
    else if (f.typ === 'kolumn') { var hh = Math.sin(Math.PI * Math.min(1, f.age / f.liv)); g.fillStyle = 'rgba(235,245,250,' + (0.85 * (1 - f.age / f.liv)) + ')'; g.beginPath(); g.ellipse(s[0], s[1] - hh * 6 * z, (2.5 + f.age * 3) * z, (3 + hh * 9) * z, 0, 0, 7); g.fill(); }
    else if (f.typ === 'stank') { g.fillStyle = 'rgba(225,238,245,' + a * 0.8 + ')'; g.beginPath(); g.arc(s[0], s[1], 1.2 * z, 0, 7); g.fill(); }
  });
  // dimma
  if (K.def.dimma) {
    var tat = K.def.dimma[resa.niva];
    var dsp = sprite('205,210,215'); g.globalAlpha = Math.min(1, 0.5 * tat);
    for (var di = 0; di < 26; di++) { var fx0 = b.x0 + ((di * 173.3 + tid * (4 + di % 3)) % (b.x1 - b.x0 + 300)) - 150, fy0 = b.y0 + (di * 97.7 % (b.y1 - b.y0)), rr2 = (120 + (di * 37 % 90)) * z, s3 = W(fx0, fy0); g.drawImage(dsp, s3[0] - rr2, s3[1] - rr2, rr2 * 2, rr2 * 2); }
    g.globalAlpha = 1;
    g.fillStyle = 'rgba(190,195,200,' + (0.18 * tat) + ')'; g.fillRect(-10, -10, cw + 20, ch + 20);
  }
  // varningar
  upptagna = [];
  synligaVarningar().forEach(function (kf) {
    var s = W(kf.x, kf.y), farlig = !kf.pram && kf.stang >= R.KLOCK_SIDA * 0.9, puls = 0.5 + 0.5 * Math.sin(tid * 8);
    g.strokeStyle = farlig ? 'rgba(255,80,60,' + (0.5 + 0.5 * puls) + ')' : 'rgba(255,200,80,' + (0.5 + 0.4 * puls) + ')'; g.lineWidth = 2.5; g.beginPath(); g.arc(s[0], s[1], 12 + 4 * puls, 0, 7); g.stroke();
    var A2 = K.skepp[kf.a], B2 = K.skepp[kf.b]; etikett((A2.f.kort || A2.f.namn) + ' – ' + (B2.f.kort || B2.f.namn) + ' en ' + Math.round(kf.t) + ' s', s[0], s[1] - 22, farlig ? '#ff8a70' : '#ffd070');
  });
  // namnskyltar
  K.skepp.forEach(function (sk, i) {
    if (sk.borta) return; var kb = R.kropp(sk), s = W(kb.x, kb.y), a = 1 - (K.def.dimma ? dimmaVid(kb.x, kb.y) * 0.6 : 0);
    if (s[0] < -20 || s[0] > cw + 20 || s[1] < -20 || s[1] > ch + 20) return;
    g.globalAlpha = a; etikett((sk.f.kort || sk.f.namn) + (i === vald && K.fas === 'kor' ? ' · ' + R.ORD[sk.ord] : ''), s[0], s[1] + sk.f.B * 0.7 * z + 11, sk.f.farg, i === vald); g.globalAlpha = 1;
  });
  // fartyg utanför bilden
  K.skepp.forEach(function (sk, i) {
    if (sk.ute) return; var kb = R.kropp(sk), s = W(kb.x, kb.y); if (s[0] >= 0 && s[0] <= cw && s[1] >= 0 && s[1] <= ch) return;
    var x = klamp(s[0], 16, cw - 16), y = klamp(s[1], 16, ch - 16), ang = Math.atan2(s[1] - y, s[0] - x);
    g.save(); g.translate(x, y); g.rotate(ang); g.fillStyle = sk.f.farg; g.beginPath(); g.moveTo(9, 0); g.lineTo(-5, -6); g.lineTo(-5, 6); g.fill(); g.restore();
    etikett((sk.f.kort || sk.f.namn) + ' ' + Math.round(Math.hypot(s[0] - x, s[1] - y) / z) + ' m', klamp(x, 50, cw - 50), y + (y < ch / 2 ? 18 : -14), sk.f.farg, i === vald);
  });
  // luppen: fingret skymmer ringen, så den visas i en rund ruta ovanför
  if (drag && drag.lupp) { var lh = R.handtag(K, drag.i, drag.ben).filter(function (h2) { return h2.j === drag.j; })[0]; if (lh) {
    var ls = W(lh.x, lh.y), lr = 58, lx = klamp(ls[0], lr + 6, cw - lr - 6), ly = ls[1] - 76 - lr > 4 ? ls[1] - 76 : ls[1] + 84, br = lr / 1.7;
    g.save(); g.beginPath(); g.arc(lx, ly, lr, 0, 7); g.fillStyle = '#0d1208'; g.fill(); g.clip(); g.drawImage(duk, (ls[0] - br) * DPR, (ls[1] - br) * DPR, br * 2 * DPR, br * 2 * DPR, lx - lr, ly - lr, lr * 2, lr * 2); g.restore(); g.strokeStyle = '#f0d48a'; g.lineWidth = 3; g.beginPath(); g.arc(lx, ly, lr, 0, 7); g.stroke();
  } }
  g.setTransform(1, 0, 0, 1, 0, 0);
}
var upptagna = [];
function etikett(txt, x, y, farg, fet) {
  var g = c; g.font = (fet ? 'bold ' : '') + '11px Arial'; g.textAlign = 'center'; var w = g.measureText(txt).width + 10;
  var kol = false; for (var f = 0; f < 2; f++) { kol = upptagna.some(function (u) { return Math.abs(u[0] - x) < (u[2] + w) / 2 && Math.abs(u[1] - y) < 15; }); if (!kol) break; y += 15; }
  if (kol) kol = upptagna.some(function (u) { return Math.abs(u[0] - x) < (u[2] + w) / 2 && Math.abs(u[1] - y) < 15; });
  if (kol && !fet && farg !== '#ff8a70' && farg !== '#ffd070') return;
  upptagna.push([x, y, w]);
  g.fillStyle = 'rgba(12,10,6,0.75)'; g.beginPath(); if (g.roundRect) g.roundRect(x - w / 2, y - 8, w, 15, 4); else g.rect(x - w / 2, y - 8, w, 15); g.fill();
  g.strokeStyle = farg; g.lineWidth = fet ? 1.5 : 0.8; g.stroke(); g.fillStyle = '#fff2d8'; g.fillText(txt, x, y + 3.5);
}

// ═════════ Huvudslingan ═════════
function ram(ts) {
  requestAnimationFrame(ram);
  var nu = ts / 1000, dtv = Math.min(0.05, sistT ? nu - sistT : 0.016); sistT = nu;
  if ($('s-resa').style.display === 'none' || !K) return;
  ramSteg(dtv); rita();
}
function ramSteg(dtv) {
  tid += dtv;
  if (K.fas === 'kor' && !paus && $('rs-ruta').style.display === 'none') {
    var spel = dtv * R.TIDSSKALA * (snabb ? 2 : 1), n = Math.ceil(spel / 0.1);
    for (var i = 0; i < n && K.fas === 'kor'; i++) R.steg(K, spel / n);
    hantera(); prognos(false);
    if (K.fas === 'klar') krokKlar();
  }
  if (K.fas === 'over' && overTimer > 0) { overTimer -= dtv; if (overTimer <= 0) visaOver(); }
  var rorlig = K.fas === 'kor' && !paus;
  if (K.fas === 'kor' && tid - manuell > 6) foljCam(dtv);
  if (K.fas === 'val' && tid - manuell > 6) valCam(dtv);
  if (K.fas === 'plan' && !drag && manuell < 0 && $('rs-ruta').style.display === 'none') planCam(dtv);
  // spår, rök, ström, effekter
  K.skepp.forEach(function (sk) {
    if (sk.borta) return; var kb = R.kropp(sk), sp = spar[sk.id];
    if (rorlig && (!sp.length || tid - sp[sp.length - 1].t > 0.3)) { sp.push({ x: kb.x - kb.dx * kb.half * 0.9, y: kb.y - kb.dy * kb.half * 0.9, h: kb.h, t: tid, v: Math.abs(sk.vg || 0) }); }
    while (sp.length && tid - sp[0].t > 18) sp.shift();
    if (rorlig && Math.random() < dtv * (3 + 4 * Math.abs(sk.vw) / sk.f.vmax) * R.TIDSSKALA / 4) { var cx = kb.x + kb.dx * sk.f.L * 0.05, cy = kb.y + kb.dy * sk.f.L * 0.05; rok.push({ x: cx, y: cy, vx: VIND.x, vy: VIND.y, r: 2, age: 0, liv: 9 + Math.random() * 4 }); if (Math.random() < 0.15) rok.push({ x: cx, y: cy, vx: VIND.x + (Math.random() - 0.5) * 3, vy: VIND.y + (Math.random() - 0.5) * 3, gnista: true, age: 0, liv: 0.8 + Math.random() }); }
  });
  var sp2 = rorlig ? R.TIDSSKALA * (snabb ? 2 : 1) : (K.fas === 'plan' ? 1 : 0);
  rok.forEach(function (p) { p.age += dtv * Math.max(1, sp2 / 2); p.x += p.vx * dtv * sp2; p.y += p.vy * dtv * sp2; if (!p.gnista) p.r += dtv * Math.max(1, sp2 / 2) * 1.1; });
  rok = rok.filter(function (p) { return p.age < p.liv; }); if (rok.length > 500) rok.splice(0, rok.length - 500);
  var G = K.G;
  strommar.forEach(function (s) { var Gs = s.G, k = Math.min(Gs.n - 1, Math.max(0, Math.round(s.s / 4))); s.s += (s.bi ? 1.3 : Gs.c[k]) * dtv * Math.max(1, sp2) * 2.2; s.liv += dtv; if (s.liv > 6 || s.s > Gs.S + 40) { s.s = Gs.s[Gs.i0 - (s.bi ? 0 : 20)] + Math.random() * (Gs.S - Gs.S0 + 40); s.lat = (Math.random() * 2 - 1) * 0.85; s.liv = 0; } });
  fx.forEach(function (f) { f.age += dtv; if (f.vx) { f.x += f.vx * dtv; f.y += f.vy * dtv; f.vx *= 0.96; f.vy *= 0.96; } }); fx = fx.filter(function (f) { return f.age < f.liv; });
  if (skak > 0) skak = Math.max(0, skak - dtv * 2);
  ljudRam(dtv);
  panelTick += dtv; if (panelTick > 0.1) { panelTick = 0; panelRam(); }
  if (toastT && performance.now() - toastT > 2600) { $('rs-toast').classList.remove('pa'); toastT = 0; }
}
var panelTick = 0;
function namn(id) { var f = R.FL[id]; return f ? f.namn : id; }
function panOf(x, y) { var s = W(x, y); return klamp(s[0] / cw * 2 - 1, -1, 1); }
function hantera() {
  var h = K.hand; K.hand = [];
  h.forEach(function (e) {
    if (e.typ === 'krock' || e.typ === 'skrap') {
      var lat = e.typ === 'skrap';
      for (var i = 0; i < (lat ? 4 : 14); i++) fx.push({ typ: 'flisa', x: e.x, y: e.y, vx: (Math.random() - 0.5) * 18, vy: (Math.random() - 0.5) * 18, age: 0, liv: 1 + Math.random(), rv: (Math.random() - 0.5) * 12 });
      fx.push({ typ: 'ring', x: e.x, y: e.y, age: 0, liv: 1.2 });
      if (lat) { skrapljud(panOf(e.x, e.y)); toast((e.ac ? 'La chata que lleva ' + namn(e.a) : namn(e.a)) + ' roza a ' + (e.bc ? 'la chata que lleva ' + namn(e.b) : namn(e.b)) + '.', 'onodig'); }
      else { small(Math.min(1, e.kraft / R.KLOCK), panOf(e.x, e.y)); skak = Math.max(skak, 0.5); rop('resa_krock', 20);
        var tA = e.ac ? 'la chata' : ZON[e.zonA], tB = e.bc ? 'la chata' : ZON[e.zonB];
        toast((e.ac ? 'La chata que lleva ' + namn(e.a) : namn(e.a)) + ' golpea a ' + (e.bc ? 'la chata que lleva ' + namn(e.b) : namn(e.b)) + '. Daños en ' + (tA === tB ? tA : tA + ' y ' + tB) + '.', 'ont'); }
    } else if (e.typ === 'grund') {
      for (var j = 0; j < 8; j++) fx.push({ typ: 'lera', x: e.x + (Math.random() - 0.5) * 16, y: e.y + (Math.random() - 0.5) * 16, age: 0, liv: 3 + Math.random() * 2 });
      grundljud(e.kraft || 0.3, panOf(e.x, e.y));
      if (!e.chata) { toast(namn(e.a) + ' varó y queda atascado un rato.', 'ont'); rop('resa_grund', 20); }
    } else if (e.typ === 'chata') {
      for (var q = 0; q < 16; q++) fx.push({ typ: 'stank', x: e.x, y: e.y, vx: (Math.random() - 0.5) * 14, vy: (Math.random() - 0.5) * 14, age: 0, liv: 1.4 });
      fx.push({ typ: 'ring', x: e.x, y: e.y, age: 0, liv: 2 }); plask(panOf(e.x, e.y));
      toast('La chata que lleva ' + namn(e.a) + ' se llena de agua y se hunde con su cañón. El vapor recoge a la tripulación.', 'ont');
    } else if (e.typ === 'klockren') {
      for (var m = 0; m < 30; m++) fx.push({ typ: 'flisa', x: e.x, y: e.y, vx: (Math.random() - 0.5) * 30, vy: (Math.random() - 0.5) * 30, age: 0, liv: 1.5 + Math.random(), rv: (Math.random() - 0.5) * 14 });
      fx.push({ typ: 'ring', x: e.x, y: e.y, age: 0, liv: 1.6 }); fx.push({ typ: 'blixt', x: e.x, y: e.y, age: 0, liv: 0.5 });
      small(1, panOf(e.x, e.y)); setTimeout(function () { klockljud(6, panOf(e.x, e.y)); }, 500); skak = 1.2; overTimer = 1.6;
    } else if (e.typ === 'ute') { if (A) klockljud(1, 0.6); }
    else if (e.typ === 'val') { vald = K.skepp.findIndex(function (s) { return s.id === e.a; }); panelTopp(); panelRam(true); klockljud(2, 0); toast(namn(e.a) + ' se acerca al punto de viraje. Traza la línea siguiente.'); rop('resa_vand', 12); }
    else if (e.typ === 'kanon') { toast('Cañonazos desde la orilla contra ' + namn(e.a) + '! Un buque que va despacio es un blanco fácil.', 'ont'); rop('resa_kanon', 15); }
    else if (e.typ === 'tyst') { toast('El cañón de la orilla se calla. ' + namn(e.a) + ' va demasiado rápido para que le acierten.'); rop('resa_tyst', 15); }
    else if (e.typ === 'skott') {
      fx.push({ typ: 'blixt', x: e.x, y: e.y, age: 0, liv: 0.35, mynning: true });
      for (var r1 = 0; r1 < 6; r1++) rok.push({ x: e.x + (Math.random() - 0.5) * 6, y: e.y + (Math.random() - 0.5) * 6, vx: VIND.x * 0.6 + (Math.random() - 0.5), vy: VIND.y * 0.6 + (Math.random() - 0.5), r: 3, age: 0, liv: 6 + Math.random() * 3, krut: true });
      kanonljud(panOf(e.x, e.y), e.flyg / R.TIDSSKALA);
    }
    else if (e.typ === 'plask') {
      var nara = e.nara < 25;
      fx.push({ typ: 'kolumn', x: e.x, y: e.y, age: 0, liv: 1.4 }); fx.push({ typ: 'ring', x: e.x, y: e.y, age: 0, liv: 1.6 });
      for (var r2 = 0; r2 < 10; r2++) fx.push({ typ: 'stank', x: e.x, y: e.y, vx: (Math.random() - 0.5) * 16, vy: (Math.random() - 0.5) * 16, age: 0, liv: 1 + Math.random() * 0.5 });
      if (A) { var tt = A.ac.currentTime; brus(tt, 0.9, 'lowpass', 1400, 0.8, nara ? 0.22 : 0.12, panOf(e.x, e.y), 250); }
    }
    else if (e.typ === 'traff') {
      for (var r3 = 0; r3 < 16; r3++) fx.push({ typ: 'flisa', x: e.x, y: e.y, vx: (Math.random() - 0.5) * 24, vy: (Math.random() - 0.5) * 24, age: 0, liv: 1.2 + Math.random(), rv: (Math.random() - 0.5) * 12 });
      fx.push({ typ: 'blixt', x: e.x, y: e.y, age: 0, liv: 0.4 }); small(0.7, panOf(e.x, e.y)); skak = Math.max(skak, 0.6);
      toast('La bala de cañón alcanza a ' + namn(e.a) + ' i ' + ZON[e.zon] + '!', 'ont');
    }
  });
}
function toast(t, typ) { var el = $('rs-toast'); el.textContent = t; el.className = 'pa' + (typ ? ' ' + typ : ''); toastT = performance.now(); }

// ═════════ Krök klar, krock och resultat ═════════
function krokKlar() {
  var r = R.krokKlar(resa, K), skd = [];
  K.skepp.forEach(function (sk) { var d = sk.dmg, t = []; if (d.fart > 0.02) t.push('rueda de paletas'); if (d.man > 0.02) t.push('timón'); if (d.eld > 0.02) t.push('cañones'); if (sk.chata && sk.chata.sjunken) t.push('se hundió la chata'); else if (sk.chata && sk.chata.hp < 0.98) t.push('chata dañada'); if (t.length) skd.push('<b>' + sk.f.namn + '</b>: ' + t.join(', ')); });
  var sista = resa.krok >= resa.krokar.length, ftxt = r.forseningMin > 0.05 ? 'Perdieron ' + fmtMin(r.forseningMin) + ' respecto al plan del baqueano.' : r.forseningMin < -0.05 ? 'Ganaron ' + fmtMin(-r.forseningMin) + ' respecto al plan del baqueano.' : 'Exactamente según el plan del baqueano.';
  ruta('<div class="mh-dag">Curva ' + resa.krok + ' de ' + resa.krokar.length + ' lista</div><h2 style="border:0;margin:6px 0">' + K.def.namn + '</h2>' +
    '<p class="mh-text">Los ' + K.skepp.length + ' buques pasaron en ' + mmss(r.tid) + ' (el baqueano calculaba ' + mmss(r.lotsTid) + '). ' + ftxt + '</p>' +
    (skd.length ? '<p class="m-liten">Daños hasta ahora: ' + skd.join(' · ') + '</p>' : '<p class="m-liten">Ningún daño en esta curva.</p>') +
    '<button class="knapp gron" data-rs="' + (sista ? 'slut' : 'nasta') + '">' + (sista ? 'Ver cómo salió el viaje' : 'Próxima curva ›') + '</button>');
}
function fmtMin(m) { m = Math.round(Math.abs(m) * 10) / 10; return (m >= 10 ? Math.round(m) : String(m).replace('.', ',')) + ' min'; }
function visaOver() {
  var o = K.over, a = R.FL[o.a], b = R.FL[o.b];
  var slag = o.zonA === 'eld' && o.zonB !== 'eld' ? [a, b, o.zonB] : o.zonB === 'eld' && o.zonA !== 'eld' ? [b, a, o.zonA] : [a, b, o.zonB];
  var vad = slag[2] === 'fart' ? 'en plena caja de la rueda. La rueda se destroza y el casco se raja bajo la línea de flotación' : slag[2] === 'man' ? 'en la popa. El timón se parte y el casco se raja' : 'en la proa. El forro se hunde';
  ruta('<div class="mh-dag">' + K.def.namn + '</div><h2 class="m-nederlag" style="border:0;font-size:26px;margin:6px 0">Choque de lleno</h2>' +
    '<p class="mh-text">' + slag[0].namn + ' embiste con la proa a ' + slag[1].namn + ' ' + vad + '. ' + slag[1].namn + ' hace agua y hay que vararlo en la orilla. El comandante Meza detiene la escuadra para salvar a la tripulación. Pasan las horas, y el ataque está perdido.</p>' +
    '<p class="m-liten">La velocidad del impacto fue de ' + o.kraft.toFixed(1).replace('.', ',') + ' m/s. Con la proa de lleno en el costado alcanza con menos de 1 m/s. Prueba a frenar antes a uno de los buques, o traza las líneas para que se crucen en otro lugar.</p>' +
    '<button class="knapp gron" data-rs="igen">Repetir la curva</button><button class="knapp" data-rs="omresa">Empezar de nuevo todo el viaje</button><button class="knapp" data-rs="ut">A la guerra</button>');
  if (FT.Ljud && FT.Ljud.sorg && !TEST) try { FT.Ljud.sorg(); } catch (e) {}
}
function slut() {
  var bt = R.betyg(resa), g = bt.grad;
  try { if (!TEST) localStorage.setItem('falttag_riachuelo_resa', JSON.stringify(bt)); } catch (e) {}
  if (window.Pulsen && window.PulsenUI && PulsenUI.pa) { Pulsen.signal('resa'); Pulsen.steg('el viaje por el Paraná', 'durante'); }
  var rader = resa.ordning.map(function (id) {
    var d = resa.skador[id], f = R.FL[id], ch2 = resa.chator[id];
    function bar(v, t) { return '<span class="rs-bar" title="' + t + '"><i style="width:' + Math.round((1 - v) * 100) + '%"></i></span>'; }
    return '<tr><td><i class="rs-prick" style="background:' + f.farg + '"></i>' + f.namn + '</td><td>' + bar(d.fart, 'velocidad') + '</td><td>' + bar(d.man, 'maniobra') + '</td><td>' + bar(d.eld, 'potencia de fuego') + '</td><td class="m-liten">' + (ch2 ? (ch2.sjunken ? 'se hundió' : Math.round(ch2.hp * 100) + ' %') : '–') + '</td></tr>';
  }).join('');
  var ov = ['Ninguna sorpresa. Es pleno día cuando llegan.', 'Poca sorpresa. Está aclarando, y los brasileños los ven llegar.', 'Buena sorpresa. Los brasileños recién empiezan a despertar, y las calderas están frías.', 'Sorpresa completa. Todavía está oscuro, las tripulaciones duermen y los buques tienen los fuegos cubiertos.'][bt.overraskning];
  var text = g === 'lysande' ? 'La escuadra se desliza hacia el Riachuelo en buen orden, casi sin un rasguño.' : g === 'seger' ? 'La escuadra llega, con algunas abolladuras y un poco de tiempo perdido.' : 'La escuadra llega, pero dañada y tarde. Se va a notar en la batalla.';
  ruta('<div class="mh-dag">' + R.MOMENT.namn + '</div><h2 class="m-' + g + '" style="border:0;font-size:28px;margin:6px 0">' + FT.GRAD[g] + '</h2>' +
    '<p class="mh-text">' + text + ' Llegada al Riachuelo ' + bt.ankomst + '. ' + ov + '</p>' +
    '<table class="rs-tab"><tr><th></th><th>Velocidad</th><th>Maniobra</th><th>Fuego</th><th>Chata</th></tr>' + rader + '</table>' +
    '<p class="m-liten">Retraso en las curvas: ' + (bt.forsening >= 0 ? '+' : '−') + fmtMin(bt.forsening) + '. Choques: ' + bt.krockar + '. Choques de lleno que hubo que repetir: ' + resa.forsok + '. Los daños y la sorpresa pasan a la parte 3, la batalla misma. En la realidad la escuadra llegó después de la salida del sol, con niebla espesa, y el fuego se abrió a las 9.25.</p>' +
    (FT.SjoUI ? '<button class="knapp gron" data-rs="del3">Seguir a la parte 3: La batalla naval ›</button>' : '') + '<button class="knapp" data-rs="omresa">Repetir el viaje</button><button class="knapp" data-rs="ut">A la guerra</button>');
  if (FT.Ljud && !TEST) try { FT.Ljud[g === 'taktisk' ? 'sorg' : 'fanfar'](); } catch (e) {}
}
function klick(akt) {
  ljudStart();
  if (akt === 'samtal') { visaSamtal(); }
  else if (akt.indexOf('txt-') === 0) { sattText(akt.slice(4)); }
  else if (akt === 'lyssna') { spelaSamtal(); }
  else if (akt === 'krok') { tystaSamtal(); stangRuta(); nyKrok(); }
  else if (akt === 'plan') { stangRuta(); toast('Arrastra los círculos y elige la velocidad. Después toca Soltar amarras.'); }
  else if (akt === 'nasta') { stangRuta(); nyKrok(); }
  else if (akt === 'slut') { slut(); }
  else if (akt === 'igen') { var o = JSON.parse(ogonblick); resa.skador = o.skador; resa.chator = o.chator; resa.krockar = o.krockar; resa.forsok++; stangRuta(); nyKrok(true); }
  else if (akt === 'del3') { stangRuta(); K = null; FT.SjoUI.starta(TEST ? { resa: R.betyg(resa) } : {}); resa = null; }
  else if (akt === 'omresa') { stangRuta(); RU.starta({ niva: resa.niva }); }
  else if (akt === 'ut') { stangRuta(); K = null; resa = null; if (FT.UI && FT.UI.tillKampanj) FT.UI.tillKampanj(); }
}

// ═════════ Koppling ═════════
function init() {
  if (!$('s-resa')) return;
  duk = $('rs-duk');
  duk.addEventListener('pointerdown', pekNer); duk.addEventListener('pointermove', pekFlytt); duk.addEventListener('pointerup', pekUpp); duk.addEventListener('pointercancel', pekUpp);
  duk.addEventListener('wheel', function (e) { if (!K) return; e.preventDefault(); manuell = tid; var r = duk.getBoundingClientRect(), sx = e.clientX - r.left, sy = e.clientY - r.top, w = V(sx, sy); cam.z = klamp(cam.z * (e.deltaY < 0 ? 1.15 : 1 / 1.15), fit, fit * 3.2); cam.x = w[0] - (sx - cw / 2) / cam.z; cam.y = w[1] - (sy - ch / 2) / cam.z; klampCam(); }, { passive: false });
  $('rs-rader').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; if (b.dataset.byt) valjSkepp(vald + +b.dataset.byt); else if (b.dataset.i) valjSkepp(+b.dataset.i); else order(vald, +b.dataset.o); });
  $('rs-ruta').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b && b.dataset.rs) klick(b.dataset.rs); });
  $('rs-paus').onclick = function () { if (!K) return; if (K.fas === 'plan') { kastaLoss(); return; } paus = !paus; panelRam(true); };
  $('rs-snabb').onclick = function () { snabb = !snabb; panelRam(true); };
  $('rs-ljud').onclick = function () { ljudPa = !ljudPa; try { localStorage.setItem('falttag_resa_ljud', ljudPa ? 'pa' : 'av'); } catch (e) {} if (!ljudPa && A) { A.ac.close(); A = null; } else ljudStart(); panelRam(true); };
  $('rs-ut').onclick = function () { klick('ut'); };
  function pagar() { return K && $('s-resa').style.display !== 'none' && $('rs-ruta').style.display === 'none'; }
  document.addEventListener('keydown', function (e) {
    if (!pagar() || ST.pausad() || ST.skriver(e)) return; var r = ST.riktning(e);
    if (r === 'vanster' || r === 'hoger') valjSkepp(vald + (r === 'hoger' ? 1 : -1)); else if (r) { if (!e.repeat) order(vald, klamp(K.skepp[vald].ord + (r === 'upp' ? 1 : -1), R.MINORD, 4)); }
    else if (e.key === 'Enter') { if (K.fas === 'plan') kastaLoss(); else if (K.fas === 'val') korVidare(); else return; } else return;
    e.preventDefault();
  });
  ST.skarm('s-resa', { titel: 'El viaje río abajo', aktiv: pagar, stanna: function () { rorVila = paus; paus = true; panelRam(true); }, fortsatt: function () { paus = rorVila; panelRam(true); }, lamna: function () { klick('ut'); }, lamnaText: 'Dejar el viaje', egenVila: true,
    rader: function () { return ST.finger() ? ['Pasa de un barco a otro con ‹ y ›, o tócalos.', 'Arrastra el anillo para trazar la línea. Arrastra el agua para mirar alrededor, pellizca para acercar y toca dos veces para ver toda la curva.'] : ['Las flechas izquierda y derecha cambian de barco; arriba y abajo, la velocidad.', 'Arrastra el anillo con el botón izquierdo del ratón. La rueda acerca y aleja, y el botón derecho muestra toda la curva.', 'Enter suelta amarras.']; } });
  window.addEventListener('resize', function () { if ($('s-resa').style.display !== 'none') storlek(); });
  if (window.ResizeObserver) new ResizeObserver(function () { if ($('s-resa').style.display !== 'none' && ($('rs-box').clientWidth !== cw || $('rs-box').clientHeight !== ch)) storlek(); }).observe($('rs-box'));
  document.addEventListener('visibilitychange', function () { if (document.hidden && K && K.fas === 'kor') { paus = true; panelRam(true); } });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();

RU._test = {
  K: function () { return K; }, resa: function () { return resa; }, rita: rita,
  steg: function (n, dt) { for (var i = 0; i < n; i++) ramSteg(dt || 0.05); rita(); },
  klick: klick, order: order, kasta: kastaLoss, vidare: korVidare, satt: function (i, j, v) { var r = R.satt(K, i, j + 1, v); kors = R.korsningar(K); prognos(true); return r; },
  vald: function (i) { vald = i; prognos(true); panelRam(true); }, cam: cam, storlek: storlek, prognos: function () { return prog; }
};
})();
