/* Riachuelo, del 3: stunden vid kanonen. Spelaren riktar en av Tacuarís 68-pundiga kanoner själv, fyra skott.
   Överst reglerna (går att köra utan skärm), under dem målningen. Startas av ft_sjoslag_ui.js, som också för över resultatet:
   siktet 0–1 styr hur tätt Tacuarís och flottans kulor faller fram till nästa stund (S.siktFaktor i ft_sjoslag.js).

   Så siktar man: linjen mellan strecken är dit röret pekar, och kulan faller på vägen. Strecken under är avstånden.
   Lägg strecket för rätt avstånd på skrovet, i vattenlinjen gör kulan mest nytta. */
(function (glob) {
'use strict';
var FT = glob.FT = glob.FT || {}, K = FT.SjoKanon = {};
function klamp(v, a, b) { return v < a ? a : v > b ? b : v; }
function rng(s) { var a = s >>> 0; return function () { a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// ═════════ Reglerna ═════════
// Vinklar i radianer. Ögat och mynningen sitter OGA meter över vattnet. Kulan faller FALL·r² meter på r meters väg.
K.SKOTT = 4; K.TID = 50; K.LADDA = 2.6; K.OGA = 4; K.FALL = 0.00022; K.SKROV = 6.5;
K.STRECK = [150, 200, 250, 300, 350, 400, 450, 500];
K.flygtid = function (r) { return 0.45 + r / 300; };
// o: { d avstånd, L längd, v fart i sidled (m/s, plus är åt höger på bilden), stav 1 = stäven åt höger, seed }
K.nytt = function (o) {
  var r = rng(o.seed != null ? o.seed : (Date.now() & 0x7fffffff));
  return { d: klamp(o.d, 170, 460), L: o.L, v: klamp(o.v || 0, -4.5, 4.5), stav: o.stav || 1, r: r, x: 0, t: 0, kvar: K.TID, ladd: 0, skott: [], kula: null, slut: false, skada: o.skada || 0, fas: r() * 6 };
};
// Däcket gungar: så mycket flyttar sig riktningen (radianer) vid tiden t
K.gung = function (k, t) { var s = 0.0092 * (1 + 0.6 * k.skada) * (1 - 0.5 * (k.lug || 0)); return { x: Math.sin(t * 1.05 + k.fas * 2) * s * 0.55, y: Math.sin(t * 1.75 + k.fas) * s + Math.sin(t * 2.9 + k.fas * 3) * s * 0.3 }; };
// Vinkeln från röret ner till strecket för avståndet r
K.streck = function (r) { return K.FALL * r; };
// Var hamnar en kula som skjuts med riktningen (ax i sidled, ay uppåt från horisonten) mot ett skepp vars mitt är på x meter?
K.bana = function (k, ax, ay, x0, v) {
  var T = K.flygtid(k.d), h = K.OGA + ay * k.d - K.FALL * k.d * k.d, skX = x0 + v * T, u = (ax * k.d - skX) / (k.L / 2) * k.stav;      // u: -1 akterut, 1 förut
  var langd = (ay + Math.sqrt(Math.max(0, ay * ay + 4 * K.FALL * K.OGA))) / (2 * K.FALL);      // där kulan når vattnet
  var q = 0, zon = 'z_miss';
  if (Math.abs(u) <= 1.02 && h > -0.7 && h <= K.SKROV) { zon = h < 2 ? 'z_vatten' : Math.abs(u) < 0.24 ? 'z_maskin' : 'z_skrov'; q = zon === 'z_skrov' ? 0.85 : 1; }
  else if (Math.abs(u) < 0.62 && h > K.SKROV && h < K.SKROV * 3.3) { zon = 'z_rigg'; q = 0.4; }
  else { zon = Math.abs(u) > 1.02 ? (u > 0 ? 'z_forut' : 'z_akterut') : langd < k.d ? 'z_kort' : 'z_langt'; if (Math.abs(u) < 1.2 && Math.abs(langd - k.d) < 45) q = 0.15; }
  return { T: T, h: h, u: u, s: klamp((u + 1) / 2, 0, 1), langd: langd, zon: zon, q: q, traff: q >= 0.4 };
};
K.skjut = function (k, ax, ay) {
  if (k.slut || k.ladd > 0 || k.skott.length >= K.SKOTT) return null;
  var g = K.gung(k, k.t), b = K.bana(k, ax + g.x, ay + g.y, k.x, k.v); b.ax = ax + g.x; b.ay = ay + g.y; b.t0 = k.t; b.fallen = false;
  k.skott.push(b); k.kula = b; k.ladd = K.LADDA; return b;
};
// Ett tidssteg. Ger skottet som just slog ner, annars null.
K.steg = function (k, dt) {
  if (k.slut) return null; var ner = null;
  k.t += dt; k.x += k.v * dt; if (k.ladd > 0) k.ladd = Math.max(0, k.ladd - dt);
  if (!k.kula || k.kula.fallen) k.kvar -= dt;
  if (k.kula && !k.kula.fallen && k.t >= k.kula.t0 + k.kula.T) { k.kula.fallen = true; ner = k.kula; }
  var allt = k.skott.length >= K.SKOTT || k.kvar <= 0 || k.sankt; if (allt && (!k.kula || (k.kula.fallen && k.t > k.kula.t0 + k.kula.T + 1.6))) k.slut = true;
  return ner;
};
K.sikte = function (k) { var n = k.sankt ? Math.max(1, k.skott.length) : K.SKOTT; return klamp(k.skott.reduce(function (a, b) { return a + b.q; }, 0) / n, 0, 1); };
K.traffar = function (k) { return k.skott.filter(function (b) { return b.traff; }).length; };

// ═════════ Målningen ═════════
var duk, c, W = 0, H = 0, DPR = 1, k = null, O = null, lage = '', sikt = { x: 0, y: 0 }, PR = 1000, hor = 0, drag = null, rok = [], stank = [], gnist = [], hal = [], rekyl = 0, skak = 0, blixt = 0, sist = 0, kor = 0, bakT = 0, strand = null, mus = null, lugnar = false, ST = glob.STYR || { ner: { x: 0, y: 0 }, val: { sikta: 1 }, text: function (o) { return o.mus; } }, rop = '', ropT = 0, fiendeT = 3;
function $(id) { return document.getElementById(id); }
function lugnt() { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } }
K.ROP = {
  z_vatten: '¡Justo en la línea de flotación!', z_maskin: '¡De lleno en la máquina!', z_skrov: '¡Impacto en el casco!', z_rigg: 'Por el aparejo. Baja un poco.',
  z_kort: 'Corto. Sube.', z_langt: 'Largo. Baja.', z_forut: 'Demasiado por delante de la proa.', z_akterut: 'Por detrás de la popa. Apunta más adelante.'
};
function storlek() {
  var b = $('sj-kanon'); DPR = Math.min(2, glob.devicePixelRatio || 1); W = b.clientWidth; H = b.clientHeight; duk.width = Math.round(W * DPR); duk.height = Math.round(H * DPR); duk.style.width = W + 'px'; duk.style.height = H + 'px'; c = duk.getContext('2d');
  if (!k) return; hor = H * (W > H ? 0.47 : 0.43);
  var andel = klamp(0.64 * Math.sqrt(250 / k.d), 0.42, 0.72); PR = Math.min(W * andel / (k.L / k.d), hor * 0.74 / (K.streck(k.d) + 0.012));
  strand = null;
}
// o: { avst, L, v, stav, skada, namn, f (fartygets data), hp, ljus, dimma, ost (stranden bakom är den östra), lager (vedpatrullen syns), flagga: text, forra, seed,
//      kanon(), plask(), krasch(), traff(bana) → true om hon sjunker, klar(resultat | null) }
K.oppna = function (o) {
  O = o; k = K.nytt({ d: o.avst, L: o.L, v: o.v, stav: o.stav, skada: o.skada, seed: o.seed }); lage = 'l_start'; rok = []; stank = []; gnist = []; hal = []; rekyl = 0; skak = 0; blixt = 0; drag = null; mus = null; lugnar = false; rop = ''; fiendeT = 4;
  $('sj-kanon').style.display = ''; $('s-sjo').classList.add('kanon'); duk = $('sk-duk'); storlek(); sikt.x = -0.03 * k.stav; sikt.y = K.streck(k.d) - 0.035;
  var m = Math.round(k.d / 50) * 50;
  $('sk-text').innerHTML = '<b>Te toca a ti en el cañón</b><p>Tu barco es el buque insignia. El resto de la flota dispara como tú: cuanto mejor apuntes ahora, más juntas caerán tus balas y las de los demás hasta la próxima vez.</p>' +
    '<p class="sk-mal"><span>El blanco: <b>' + esc(o.namn) + '</b></span><span>Distancia: <b>' + m + ' m</b></span></p><p>' + ST.text({ finger: 'Arrastra el dedo para apuntar. Pon la marca amarilla en el casco, mejor aún en la línea de flotación, y toca Fuego cuando la cubierta esté en su punto. Tienes cuatro tiros.', mus: 'La raya amarilla sigue al ratón o a las flechas. Ponla en el casco, mejor en la línea de flotación, y dispara con el botón izquierdo o la barra espaciadora cuando la cubierta esté derecha. Mantén el botón derecho para calmar la mira. Tienes cuatro tiros.' }) + '</p>' +
    '<div class="sk-knappar"><button class="knapp gron" data-sk="k_borja">Apunto yo ›</button><button class="knapp" data-sk="k_avsta">Que apunte el artillero</button></div>';
  $('sk-text').style.display = ''; $('sk-ner').style.display = 'none'; uppdatera();
  if (!kor) { kor = 1; sist = 0; requestAnimationFrame(ram); } else rita();
};
K.oppen = function () { return !!k; };
function esc(t) { return String(t).replace(/[&<>"']/g, function (x) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[x]; }); }
function stang(res) { var o = O; k = null; O = null; lage = ''; $('sj-kanon').style.display = 'none'; $('s-sjo').classList.remove('kanon'); if (o && o.klar) o.klar(res); }
function resultat() {
  lage = 'l_klar'; var s = K.sikte(k), n = K.traffar(k), v = O.vinst(s);
  var rub = k.sankt ? O.namn + ' ¡se hunde!' : n === 0 ? 'Ningún impacto' : n === 1 ? 'Un impacto de cuatro' : n === 2 ? 'Dos impactos de cuatro' : n === 3 ? 'Tres impactos de cuatro' : 'Cuatro impactos de cuatro';
  function procent(p) { return p > 0 ? p + ' % más juntas' : p < 0 ? -p + ' % más dispersas' : 'como antes'; }
  $('sk-text').innerHTML = '<b>' + esc(rub) + '</b><div class="sk-matare"><i style="width:' + Math.round(s * 100) + '%"></i><span>Puntería: ' + Math.round(s * 100) + ' %</span></div>' +
    '<p>' + (s >= 0.7 ? 'Los artilleros han visto cómo se hace. La señal va del buque insignia a los demás vapores.' : s >= 0.35 ? 'Los artilleros saben mejor ahora dónde caen las balas. Los demás vapores se guían por el buque insignia.' : 'Los artilleros dudan, y los demás vapores lo ven. Desquítate la próxima vez.') + '</p>' +
    '<p class="sk-vinst"><span>Tus balas caen <b>' + procent(v.egen) + '</b></span><span>Las balas de la escuadra caen <b>' + procent(v.flottan) + '</b></span></p>' +
    '<div class="sk-knappar"><button class="knapp gron" data-sk="k_klar">Al timón ›</button></div>';
  $('sk-text').style.display = ''; $('sk-ner').style.display = 'none';
}
function uppdatera() {
  if (!k) return; var h = ''; for (var i = 0; i < K.SKOTT; i++) { var b = k.skott[i]; h += '<i class="' + (!b ? '' : !b.fallen ? 'luft' : b.q >= 0.85 ? 'full' : b.traff ? 'halv' : 'miss') + '"></i>'; }
  if ($('sk-skott').innerHTML !== h) $('sk-skott').innerHTML = h;
  var e = $('sk-eld'), redo = lage === 'l_sikta' && k.ladd <= 0 && k.skott.length < K.SKOTT; e.classList.toggle('redo', redo); e.style.setProperty('--p', Math.round(100 * (1 - k.ladd / K.LADDA)) + '%'); var t = redo ? '¡Fuego!' : 'Cargando'; if (e.textContent !== t) e.textContent = t;
  var s = Math.max(0, Math.ceil(k.kvar)) + ' s'; if ($('sk-tid').textContent !== s) $('sk-tid').textContent = s;
}
function eld() {
  if (!k || lage !== 'l_sikta') return; var b = K.skjut(k, sikt.x, sikt.y); if (!b) return;
  rekyl = 1; blixt = 1; if (!lugnt()) skak = 1; if (O.kanon) O.kanon();
  var m = mynning(); var u = Math.min(W, H) / 400; for (var i = 0; i < 34; i++) { var v = Math.random(), sp = (Math.random() - 0.5); rok.push({ x: m.x + sp * 60 * u * v, y: m.y - v * 62 * u, vx: (sp * 150 + 34) * u, vy: (-20 - v * 62) * u, r: (12 + Math.random() * 30) * u, a: 0.2 + Math.random() * 0.14, age: 0, liv: 1 + Math.random() * 1.7 }); }
  rop = ''; uppdatera();
}
function slogNer(b) {
  var p = projX(b), y;
  if (b.traff) {
    y = skY(b.h); blixt = 0.25; for (var i = 0; i < 20; i++) gnist.push({ x: p, y: y, vx: (Math.random() - 0.5) * 190, vy: -Math.random() * 150, age: 0, liv: 0.6 + Math.random() * 0.6, tra: Math.random() < 0.7 });
    for (i = 0; i < 9; i++) rok.push({ x: p, y: y, vx: (Math.random() - 0.4) * 22, vy: -10 - Math.random() * 16, r: 5 + Math.random() * 9, a: 0.5, age: 0, liv: 1.4 + Math.random(), mork: true });
    if (b.zon !== 'z_rigg') hal.push({ u: b.u, h: b.h }); if (O.krasch) O.krasch();
  } else { stank.push({ b: b, age: 0, liv: 1.9 }); if (O.plask) O.plask(); }
  rop = K.ROP[b.zon] || ''; ropT = 2.2;
  if (b.traff && O.traff && O.traff(b)) { k.sankt = true; rop = O.namn + ' ¡se hunde!'; }
  if (b.traff) O.hp = O.hpNu ? O.hpNu() : O.hp; uppdatera();
}
function ram(ts) {
  if (!k) { kor = 0; return; } requestAnimationFrame(ram);
  var dt = sist ? Math.min(0.05, ts / 1000 - sist) : 0.016; sist = ts / 1000; K._steg(dt);
}
K._steg = function (dt) {
  if (!k) return; bakT += dt;
  if (lage === 'l_sikta') {
    var tv = 0.05 * dt * ST.val.sikta, mx1 = k.x / k.d; if (ST.ner.x || ST.ner.y) { sikt.x += ST.ner.x * tv; sikt.y -= ST.ner.y * tv; mus = null; }
    // musen: det gula strecket följer pekaren, med lite tröghet. Höger knapp lugnar siktet en kort stund.
    if (mus) { var f1 = 1 - Math.exp(-dt / 0.09), vx1 = klamp((mus.x - mitt()) / PR + mx1, mx1 - W * 0.5 / PR, mx1 + W * 0.5 / PR), vy1 = klamp((hor - mus.y) / PR + K.streck(Math.round(k.d / 50) * 50), -0.01, (hor - 8) / PR); sikt.x += (vx1 - sikt.x) * f1; sikt.y += (vy1 - sikt.y) * f1; }
    if (k.andan == null || k.ladd > 0) k.andan = 3.5; if (lugnar && k.andan > 0) { k.andan -= dt; k.lug = Math.min(1, (k.lug || 0) + dt * 3); } else k.lug = Math.max(0, (k.lug || 0) - dt * 3);
    // Kameran följer fartyget: siktet hålls i förhållande till det
    sikt.x += k.v * dt / k.d; var ner = K.steg(k, dt); if (ner) slogNer(ner); if (k.slut) resultat(); uppdatera();
  } else { k.t += dt; if (lage === 'l_start' || lage === 'l_klar') { k.x += k.v * dt * 0.5; sikt.x += k.v * dt * 0.5 / k.d; } }
  fiendeT -= dt; if (fiendeT <= 0 && lage === 'l_sikta' && !k.sankt) { fiendeT = 7 + Math.random() * 5; O._svar = 1; }
  if (O._svar > 0) { O._svar -= dt * 1.6; if (O._svar <= 0) { O._svar = 0; var sx = W / 2 + (Math.random() - 0.5) * W * 0.9; stank.push({ nara: true, x: sx, age: 0, liv: 1.6 }); if (O.plask) O.plask(); } }
  rekyl = Math.max(0, rekyl - dt * 0.75); skak = Math.max(0, skak - dt * 2.4); blixt = Math.max(0, blixt - dt * 5); if (ropT > 0) { ropT -= dt; if (ropT <= 0) rop = ''; }
  [rok, gnist, stank].forEach(function (l) { l.forEach(function (p) { p.age += dt; if (p.vx != null) { p.x += p.vx * dt; p.y += p.vy * dt; if (p.tra != null) p.vy += 260 * dt; else { p.vx *= 0.97; p.vy *= 0.975; p.r += dt * 34; } } }); });
  rok = rok.filter(f); gnist = gnist.filter(f); stank = stank.filter(f); function f(p) { return p.age < p.liv; }
  rita();
};
// bildens mått
function mitt() { return W / 2; }      // kameran följer målet
function skX(m) { return mitt() + (m - k.x) / k.d * PR; }                          // meter i sidled vid målet → bildpunkt
function skY(h) { return hor + (K.OGA - h) / k.d * PR; }                          // höjd över vattnet vid målet → bildpunkt
function projX(b) { var nu = k.x; return mitt() + (b.ax - nu / k.d) * PR; }
function riktX(a) { return mitt() + (a - k.x / k.d) * PR; }
function riktY(a) { return hor - a * PR; }
function mynning() { var g = K.gung(k, k.t), x = riktX(sikt.x + g.x), y = riktY(sikt.y + g.y - K.streck(k.d)), my = H * (W > H ? 0.70 : 0.72); return { x: W / 2 + (x - W / 2) * 0.72, y: my + klamp((y - hor) * 0.18, -26, 26) + rekyl * 20 }; }

function bland(a, b, t) { return 'rgb(' + [0, 1, 2].map(function (i) { return Math.round(a[i] + (b[i] - a[i]) * t); }).join(',') + ')'; }
function ljusfarg() {      // himmel överst, himmel vid horisonten, vatten borta, vatten nära, silhuett
  var l = klamp(O.ljus, 0, 1);
  if (l < 0.35) { var t = l / 0.35; return { upp: bland([8, 12, 26], [44, 58, 92], t), ner: bland([24, 32, 54], [216, 142, 96], t), v1: bland([20, 30, 48], [156, 118, 98], t), v2: bland([8, 14, 22], [38, 52, 64], t), strand: bland([7, 12, 12], [38, 40, 40], t), m: 0.5 + 0.22 * t, natt: 1 - t }; }
  var s = (l - 0.35) / 0.65; return { upp: bland([44, 58, 92], [104, 146, 178], s), ner: bland([216, 142, 96], [222, 220, 198], s), v1: bland([156, 118, 98], [146, 158, 146], s), v2: bland([38, 52, 64], [78, 92, 80], s), strand: bland([38, 40, 40], [62, 82, 50], s), m: 0.72 + 0.28 * s, natt: 0 };
}
function strandBild(F) {      // stranden bakom: trädridå i två lager, målad en gång och sedan rullad i sidled
  var B = Math.ceil(W * 2.2), Hh = Math.ceil(H * 0.26), cv = document.createElement('canvas'); cv.width = B; cv.height = Hh; var g = cv.getContext('2d'), r = rng(O.ost ? 77 : 41), i, x, h, j;
  function trad(x, y, s, farg, palm) { g.fillStyle = farg; g.strokeStyle = farg; if (palm) { var h1 = s * 1.9, tx = x + s * 0.16, ty = y - h1; g.lineWidth = Math.max(1, s * 0.07); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + s * 0.02, y - h1 * 0.55, tx, ty); g.stroke(); g.lineWidth = Math.max(0.9, s * 0.045); for (j = 0; j < 11; j++) { var a = -Math.PI * (j / 10) * 1.16 + 0.25, rr = s * (0.5 + 0.16 * r()), ex = tx + Math.cos(a) * rr, ey = ty + Math.sin(a) * rr * 0.72 + s * 0.16; g.beginPath(); g.moveTo(tx, ty); g.quadraticCurveTo(tx + Math.cos(a) * rr * 0.6, ty + Math.sin(a) * rr * 0.9 - s * 0.05, ex, ey); g.stroke(); for (var q = 0.35; q < 1; q += 0.16) { var bx = tx + (ex - tx) * q, by = ty + (ey - ty) * q - Math.sin(q * 3.1) * s * 0.07; g.beginPath(); g.moveTo(bx, by); g.lineTo(bx + Math.cos(a) * s * 0.03, by + s * 0.13 * (1.2 - q)); g.stroke(); } } return; } for (j = 0; j < 6; j++) { g.beginPath(); g.ellipse(x + (r() - 0.5) * s, y - s * (0.25 + r() * 0.55), s * (0.3 + r() * 0.25), s * (0.24 + r() * 0.2), 0, 0, 7); g.fill(); } }
  g.globalAlpha = 0.5; for (x = 0; x < B; x += 9) { h = Hh * (0.20 + 0.06 * Math.sin(x * 0.011) + 0.05 * r()); trad(x, Hh * 0.9, h, F.strand, false); }
  g.globalAlpha = 1; for (x = 0; x < B; x += 8) { h = Hh * (0.24 + 0.08 * Math.sin(x * 0.006 + 2) + 0.1 * r()); trad(x, Hh * 0.96, h, F.strand, r() < 0.07); }
  g.fillStyle = F.strand; g.fillRect(0, Hh * 0.9, B, Hh * 0.08); g.fillStyle = 'rgba(190,160,110,' + 0.5 * F.m + ')'; g.fillRect(0, Hh * 0.965, B, Hh * 0.035);
  if (O.lager) for (i = 0; i < 5; i++) {      // vedpatrullen: några travar och en eld
    x = B * 0.16 + i * B * 0.15 + r() * B * 0.05; h = Hh * 0.045; var y = Hh * 0.965, tv; for (tv = 0; tv < 3; tv++) { g.fillStyle = 'rgba(' + Math.round(150 * F.m) + ',' + Math.round(108 * F.m) + ',' + Math.round(66 * F.m) + ',1)'; g.fillRect(x + tv * h * 2.3, y - h, h * 2, h); g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(x + tv * h * 2.3, y - h * 0.3, h * 2, h * 0.3); }
    g.fillStyle = 'rgba(20,20,24,.9)'; for (tv = 0; tv < 3; tv++) { g.fillRect(x - h * (1.4 + tv * 0.9), y - h * 1.5, h * 0.42, h * 1.5); g.beginPath(); g.arc(x - h * (1.19 + tv * 0.9), y - h * 1.7, h * 0.24, 0, 7); g.fill(); }
    if (F.natt > 0.2 || i % 2) { g.fillStyle = 'rgba(255,170,80,.9)'; g.beginPath(); g.arc(x - h * 4, y - h * 0.4, Math.max(1.6, h * 0.3), 0, 7); g.fill(); }
  }
  return cv;
}
// Ett brasilianskt örlogsfartyg från sidan. Mått i meter, stäven åt höger, vattenlinjen vid y = 0.
// Pansarskeppet ligger lågt: plåtklätt skrov, torn eller kasematt, en skorsten och en stump till mast
function pansarskepp(g, f, o) {
  var L = f.L, m = o.m, t = o.t, i, A = -L / 2, S = L / 2, D = 2.6, sx = -L * 0.07, sv = function (r, gg, b, a) { return 'rgba(' + Math.round(r * m) + ',' + Math.round(gg * m) + ',' + Math.round(b * m) + ',' + (a == null ? 1 : a) + ')'; };
  function lin(x1, y1, x2, y2) { g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); }
  function plat(x, y, b, h) { var q = g.createLinearGradient(x, 0, x + b, 0); q.addColorStop(0, sv(64, 68, 72)); q.addColorStop(0.35, sv(104, 110, 114)); q.addColorStop(1, sv(40, 43, 46)); g.fillStyle = q; g.fillRect(x, y, b, h); g.fillStyle = sv(22, 24, 26, 0.8); for (var n = 0.7; n < b; n += 1.5) { g.fillRect(x + n, y + 0.4, 0.22, 0.22); g.fillRect(x + n, y + h - 0.6, 0.22, 0.22); } }
  g.strokeStyle = sv(70, 56, 40); g.lineWidth = 0.5; lin(-L * 0.3, -D, -L * 0.3, -D - 13); lin(L * 0.34, -D, L * 0.34, -D - 11); g.lineWidth = 0.13; g.strokeStyle = sv(40, 34, 28, 0.8); lin(-L * 0.3, -D - 13, A, -D); lin(-L * 0.3, -D - 13, sx, -D - 3); lin(L * 0.34, -D - 11, S, -D);
  g.fillStyle = sv(30, 30, 32); g.fillRect(sx - 1.5, -D - 10.5, 3, 11); g.fillStyle = sv(70, 68, 66); g.fillRect(sx - 1.8, -D - 10.9, 3.6, 0.8);
  if (f.torn) (f.torn === 2 ? [-0.24, 0.2] : [0.14]).forEach(function (u) { plat(L * u - 4, -D - 3.1, 8, 3.2); g.fillStyle = sv(8, 8, 9); [-1.5, 1.5].forEach(function (q) { g.beginPath(); g.arc(L * u + q, -D - 1.5, 0.62, 0, 7); g.fill(); }); }); else { plat(-L * 0.25, -D - 3, L * 0.46, 3.1); g.fillStyle = sv(8, 8, 9); for (i = 0; i < 4; i++) g.fillRect(-L * 0.2 + i * L * 0.11, -D - 2, 1.7, 1.2); }
  plat(L * 0.24, -D - 2.3, 3.4, 2.3);      // styrhytten
  g.beginPath(); g.moveTo(A - 0.6, -D); g.quadraticCurveTo(A - 0.2, -0.4, A + 2, 1.6); g.lineTo(S + 1.6, 1.6); g.lineTo(S + 0.2, -D); g.closePath(); var gr = g.createLinearGradient(0, -D, 0, 1.6); gr.addColorStop(0, sv(88, 92, 96)); gr.addColorStop(0.6, sv(44, 47, 50)); gr.addColorStop(1, sv(70, 42, 30)); g.fillStyle = gr; g.fill();
  g.save(); g.clip(); g.strokeStyle = sv(18, 20, 22, 0.7); g.lineWidth = 0.14; for (i = 1; i < 9; i++) lin(A + L * i / 9, -D, A + L * i / 9, 1.6); lin(A, -D * 0.5, S + 2, -D * 0.5); g.fillStyle = sv(112, 54, 36); g.fillRect(A - 2, 0.1, L + 5, 1.6); g.restore();
  (o.hal || []).forEach(function (q) { var hx = q.u * L / 2 * 0.95, hy = -klamp(q.h, 0.1, D - 0.3); g.fillStyle = sv(14, 15, 16); g.beginPath(); g.ellipse(hx, hy, 0.95, 0.62, 0, 0, 7); g.fill(); g.strokeStyle = sv(170, 176, 180, 0.8); g.lineWidth = 0.16; g.stroke(); });
  for (i = 0; i < 6; i++) { var x = A + 4 + (i * 9.7) % (L - 9), bb = Math.sin(t * 2 + i * 2.1) * 0.1; g.fillStyle = sv(38, 46, 74); g.fillRect(x - 0.28, -D - 1.1 + bb, 0.56, 1.1); g.fillStyle = sv(132, 92, 66); g.beginPath(); g.arc(x, -D - 1.4 + bb, 0.27, 0, 7); g.fill(); }
  var vv = Math.sin(t * 3.1) * 0.3, fx = A + 1, fy = -D - 6; g.strokeStyle = sv(86, 64, 42); g.lineWidth = 0.2; lin(fx, -D, fx, fy - 0.3); g.fillStyle = sv(30, 132, 62); g.beginPath(); g.moveTo(fx, fy); g.quadraticCurveTo(fx - 2.4, fy + vv, fx - 4.8, fy - vv); g.lineTo(fx - 4.8, fy + 3 - vv); g.quadraticCurveTo(fx - 2.4, fy + 3 + vv, fx, fy + 3); g.fill(); g.fillStyle = sv(240, 206, 60); g.beginPath(); g.moveTo(fx - 0.5, fy + 1.5); g.lineTo(fx - 2.4, fy + 0.35); g.lineTo(fx - 4.3, fy + 1.5); g.lineTo(fx - 2.4, fy + 2.7); g.fill();
  return { sx: sx, sy: -D - 10.9 };
}
K.fartyg = function (g, f, o) {
  if (f.pansar) return pansarskepp(g, f, o);
  var L = f.L, hjul = !!f.hjul, m = o.m, hp = o.hp, t = o.t, i, x, sv = function (r, gg, b, a) { return 'rgba(' + Math.round(r * m) + ',' + Math.round(gg * m) + ',' + Math.round(b * m) + ',' + (a == null ? 1 : a) + ')'; };
  var A = -L / 2, S = L / 2, D = 5.1, kan = f.typ === 'cañonera' ? 4 : hjul ? 5 : 6;
  function lin(x1, y1, x2, y2) { g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); }
  // master, rår och vant (bakom skrovet)
  var mast = L < 46 ? [-0.2, 0.24] : [-0.3, 0.02, 0.29]; if (hjul) mast = [-0.3, 0.27];
  mast.forEach(function (p, n) {
    var mx = L * p, hh = (n === (mast.length > 2 ? 1 : 1) ? 25 : 21) * (L < 46 ? 0.86 : 1), fel = hp < 0.45 && n === 0 ? 0.5 : 1; hh *= fel;
    g.strokeStyle = sv(86, 64, 42); g.lineWidth = 0.55; lin(mx, -D, mx - 0.5, -D - hh); g.lineWidth = 0.34; if (fel === 1) lin(mx - 0.5, -D - hh, mx - 0.7, -D - hh - 5);
    if (fel === 1) [[0.46, 7.4], [0.72, 5.6], [0.95, 3.8]].forEach(function (y) { var yy = -D - hh * y[0]; g.strokeStyle = sv(86, 64, 42); g.lineWidth = 0.34; lin(mx - y[1], yy, mx + y[1], yy); g.fillStyle = sv(206, 196, 168); g.beginPath(); g.ellipse(mx, yy - 0.42, y[1] * 0.9, 0.42, 0, 0, 7); g.fill(); });
    else { g.lineWidth = 0.4; lin(mx - 0.4, -D - hh, mx - 7, -D - 1); }
    g.strokeStyle = sv(40, 34, 28, 0.8); g.lineWidth = 0.13; for (i = -3; i <= 3; i++) if (i) lin(mx - 0.4, -D - hh * 0.94, mx + i * 1.3, -D); lin(mx - 0.5, -D - hh, n < mast.length - 1 ? L * mast[n + 1] : S + 5, -D - (n < mast.length - 1 ? hh * 0.55 : 1)); lin(mx - 0.5, -D - hh, n ? L * mast[n - 1] : A, -D - (n ? hh * 0.4 : 0));
  });
  // skorstenen
  var sx = hjul ? 0 : -L * 0.13; g.fillStyle = sv(30, 28, 28); g.fillRect(sx - 1.25, -D - 12, 2.5, 12.5); g.fillStyle = sv(150, 126, 74); g.fillRect(sx - 1.4, -D - 9.6, 2.8, 0.7); g.fillStyle = sv(60, 56, 54); g.fillRect(sx - 1.5, -D - 12.4, 3, 0.7); g.fillStyle = sv(120, 110, 100, 0.35); g.fillRect(sx - 0.9, -D - 11.6, 0.5, 11);
  // skrovet: svart med ljust batteriband, skarp klipperstäv och rundad akter
  g.beginPath(); g.moveTo(A - 1.4, -D - 0.5); g.quadraticCurveTo(A - 0.6, -2, A + 3, 1.6); g.lineTo(S - 4, 1.6); g.quadraticCurveTo(S + 0.4, -1.4, S + 2.2, -D - 1.1); g.quadraticCurveTo(0, -D + 0.5, A - 1.4, -D - 0.5); g.closePath();
  var gr = g.createLinearGradient(0, -D - 1, 0, 1.6); gr.addColorStop(0, sv(46, 44, 44)); gr.addColorStop(0.5, sv(28, 27, 28)); gr.addColorStop(1, sv(64, 38, 28)); g.fillStyle = gr; g.fill();
  g.save(); g.clip(); g.fillStyle = sv(226, 218, 196); g.fillRect(A - 2, -3.75, L + 5, 1.5); g.fillStyle = sv(112, 54, 36); g.fillRect(A - 2, -0.35, L + 5, 2.4);
  for (i = 0; i < kan; i++) { x = A + L * (0.16 + 0.68 * i / (kan - 1)); if (hjul && Math.abs(x) < 7.5) continue; g.fillStyle = sv(16, 14, 14); g.fillRect(x - 0.95, -3.95, 1.9, 1.75); g.fillStyle = sv(74, 70, 66); g.fillRect(x - 0.4, -3.35, 0.8, 0.6); }
  g.strokeStyle = sv(0, 0, 0, 0.35); g.lineWidth = 0.1; for (i = 1; i < 5; i++) lin(A - 2, -D + i * 1.15, S + 3, -D + i * 1.15); g.restore();
  (o.hal || []).forEach(function (q) { var hx = q.u * L / 2 * 0.97, hy = -klamp(q.h, 0.1, D - 0.4); g.fillStyle = sv(6, 5, 5); g.beginPath(); for (i = 0; i < 9; i++) { var a = i / 9 * 6.283, rr = 0.55 + ((i * 37 + Math.round(hx * 9)) % 5) * 0.11; g.lineTo(hx + Math.cos(a) * rr, hy + Math.sin(a) * rr); } g.closePath(); g.fill(); g.strokeStyle = sv(150, 112, 70); g.lineWidth = 0.13; g.stroke(); });
  // bogsprötet, däcket och folket
  g.strokeStyle = sv(86, 64, 42); g.lineWidth = 0.45; lin(S + 1, -D - 0.8, S + 8, -D - 3.6);
  g.fillStyle = sv(96, 74, 50); g.fillRect(A, -D - 1.1, L * 0.18, 0.9); g.strokeStyle = sv(176, 160, 126); g.lineWidth = 0.16; lin(A, -D - 1.5, S + 1, -D - 1.6);
  for (i = 0; i < 15; i++) { x = A + 3 + (i * 7.31) % (L - 7); var bb = Math.sin(t * 2 + i * 2.1) * 0.12; g.fillStyle = sv(38, 46, 74); g.fillRect(x - 0.28, -D - 2.15 + bb, 0.56, 1.1); g.fillStyle = sv(132, 92, 66); g.beginPath(); g.arc(x, -D - 2.45 + bb, 0.27, 0, 7); g.fill(); g.fillStyle = sv(226, 222, 210); g.fillRect(x - 0.3, -D - 2.82 + bb, 0.6, 0.24); }
  // Amazonas hjulhus
  if (hjul) { g.fillStyle = sv(34, 32, 32); g.beginPath(); g.arc(0, -1.2, 7.1, Math.PI, 0); g.lineTo(7.1, 0.6); g.lineTo(-7.1, 0.6); g.closePath(); g.fill(); g.strokeStyle = sv(214, 190, 110); g.lineWidth = 0.32; g.beginPath(); g.arc(0, -1.2, 6.5, Math.PI, 0); g.stroke(); g.lineWidth = 0.16; for (i = 1; i < 12; i++) { var aa = Math.PI + Math.PI * i / 12; lin(Math.cos(aa) * 2.1, -1.2 + Math.sin(aa) * 2.1, Math.cos(aa) * 6.3, -1.2 + Math.sin(aa) * 6.3); } g.fillStyle = sv(214, 190, 110); g.beginPath(); g.arc(0, -1.2, 1.9, Math.PI, 0); g.fill(); g.strokeStyle = sv(226, 232, 230, 0.7); g.lineWidth = 0.3; for (i = 0; i < 5; i++) { var fa = (t * 2.2 + i * 0.3) % 1; g.beginPath(); g.arc(-7 - fa * 9, 1, 0.5 + fa * 1.3, Math.PI, 0); g.stroke(); } }
  // kejsardömets flagga i aktern
  var vv = Math.sin(t * 3.1) * 0.35, fx = A - 1.2, fy = -D - 7.2, sid = -1; g.strokeStyle = sv(86, 64, 42); g.lineWidth = 0.22; lin(fx, -D, fx - 0.8, fy - 0.4); g.save(); g.translate(fx - 0.8, fy); g.scale(sid, 1); g.fillStyle = sv(30, 132, 62); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(2.6, vv, 5.2, -vv); g.lineTo(5.2, 3.4 - vv); g.quadraticCurveTo(2.6, 3.4 + vv, 0, 3.4); g.closePath(); g.fill(); g.fillStyle = sv(240, 206, 60); g.beginPath(); g.moveTo(0.5, 1.7); g.lineTo(2.6, 0.35 + vv * 0.5); g.lineTo(4.7, 1.7 - vv * 0.6); g.lineTo(2.6, 3.05 + vv * 0.5); g.closePath(); g.fill(); g.fillStyle = sv(30, 110, 50); g.beginPath(); g.moveTo(2.1, 1.35 + vv * 0.2); g.lineTo(3.1, 1.35 + vv * 0.2); g.lineTo(3.05, 2.05 + vv * 0.2); g.quadraticCurveTo(2.6, 2.6 + vv * 0.2, 2.15, 2.05 + vv * 0.2); g.closePath(); g.fill(); g.fillStyle = sv(196, 146, 40); g.beginPath(); g.moveTo(2.2, 1.3 + vv * 0.2); g.lineTo(2.1, 0.9 + vv * 0.2); g.lineTo(2.6, 1.02 + vv * 0.2); g.lineTo(3.1, 0.9 + vv * 0.2); g.lineTo(3, 1.3 + vv * 0.2); g.closePath(); g.fill(); g.restore();
  return { sx: sx, sy: -D - 12.4 };
};
function pust(x, y, r, farg, a) { var g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(' + farg + ',' + a + ')'); g.addColorStop(1, 'rgba(' + farg + ',0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
function rita() {
  if (!k || !c) return; var F = ljusfarg(), g, i, t = bakT, s = PR / k.d, cx = mitt(), vl = skY(0), sx0 = s * k.stav * k.L / O.f.L;      // ligger hon på snedden syns hon kortare
  c.setTransform(DPR, 0, 0, DPR, 0, 0); c.save(); if (skak > 0) c.translate((Math.random() - 0.5) * skak * 9, (Math.random() - 0.5) * skak * 9);
  var gu = K.gung(k, k.t), lut = lugnt() ? 0 : gu.x * 1.6; c.translate(W / 2, H / 2); c.rotate(lut); c.translate(-W / 2, -H / 2);
  // himlen
  g = c.createLinearGradient(0, 0, 0, hor); g.addColorStop(0, F.upp); g.addColorStop(1, F.ner); c.fillStyle = g; c.fillRect(-30, -30, W + 60, hor + 40);
  var r = rng(9); if (F.natt > 0.15) { for (i = 0; i < 70; i++) { c.fillStyle = 'rgba(226,234,255,' + F.natt * (0.25 + 0.6 * r()) + ')'; c.fillRect(r() * W, r() * hor * 0.86, 1.4, 1.4); } }
  else for (i = 0; i < 9; i++) { var mx = ((r() * 1.3 + t * 0.0016 * (1 + i % 3)) % 1.3 - 0.15) * W, my = hor * (0.16 + r() * 0.6), mr = W * (0.1 + r() * 0.13); c.save(); c.translate(mx, my); c.scale(1, 0.2); pust(0, 0, mr, O.ljus < 0.5 ? '246,196,160' : '252,250,240', 0.34); c.restore(); }
  // stranden
  if (!strand || strand.ljus !== O.ljus) { strand = { cv: strandBild(F), ljus: O.ljus }; }
  var off = (k.x / k.d * PR * 0.42) % (strand.cv.width / 2.2 * 0.6); c.drawImage(strand.cv, -W * 0.6 - off, hor - strand.cv.height * 0.965);
  if (O.dimma > 0) { g = c.createLinearGradient(0, hor - H * 0.22, 0, hor + H * 0.05); g.addColorStop(0, 'rgba(206,210,206,0)'); g.addColorStop(1, 'rgba(206,210,206,' + Math.min(0.8, O.dimma * 1.6) + ')'); c.fillStyle = g; c.fillRect(-30, hor - H * 0.22, W + 60, H * 0.27); }
  // vattnet
  g = c.createLinearGradient(0, hor, 0, H); g.addColorStop(0, F.v1); g.addColorStop(0.5, F.v2); g.addColorStop(1, F.v2); c.fillStyle = g; c.fillRect(-30, hor, W + 60, H - hor + 30);
  for (i = 0; i < 120; i++) { var dj = Math.pow(r(), 1.9), yy = hor + 3 + dj * (H - hor), bw = 6 + dj * 70, xx = ((r() * 1.4 * W + t * (4 + dj * 22) - k.x / k.d * PR * (0.5 + dj)) % (W * 1.4) + W * 1.4) % (W * 1.4) - W * 0.2; c.strokeStyle = i % 3 ? 'rgba(255,250,236,' + (0.05 + 0.1 * (1 - dj)) * F.m * (0.6 + 0.4 * Math.sin(t * 1.4 + i)) + ')' : 'rgba(8,16,20,' + (0.1 + 0.12 * dj) + ')'; c.lineWidth = 0.8 + dj * 2; c.beginPath(); c.moveTo(xx, yy); c.quadraticCurveTo(xx + bw / 2, yy - 1.5 - dj * 3, xx + bw, yy); c.stroke(); }
  // nedslag bakom fartyget, fartyget med sin spegling, och nedslag framför
  stank.forEach(function (p) { if (!p.nara && p.b.langd > k.d) ritaStank(p, F); });
  var sj = lage === 'l_klar' && k.sankt || k.sankt ? klamp((k.sj = (k.sj || 0) + 0.004), 0, 0.9) : 0, hp = O.hp == null ? 1 : O.hp, sank = (1 - hp) * 1.2 + sj * 7, slag = (1 - hp) * 0.025 + sj * 0.16;
  c.save(); c.beginPath(); c.rect(-30, vl, W + 60, H); c.clip(); c.translate(cx, vl); c.scale(sx0, -s * 0.55); c.globalAlpha = 0.28 * (0.5 + 0.5 * F.m); c.translate(0, sank); K.fartyg(c, O.f, { m: F.m * 0.5, hp: hp, t: t, hal: [] }); c.restore(); c.globalAlpha = 1;
  c.save(); c.beginPath(); c.rect(-30, -30, W + 60, vl + 30 + 1.6 * s); c.clip(); c.translate(cx, vl + Math.sin(t * 1.3) * 0.25 * s); c.scale(sx0, s); c.translate(0, sank); c.rotate(slag + Math.sin(t * 0.9) * 0.004); var q = K.fartyg(c, O.f, { m: F.m, hp: hp, t: t, hal: hal }); c.restore();
  c.fillStyle = 'rgba(236,242,238,' + 0.35 * F.m + ')'; for (i = 0; i < 14; i++) { var sk = cx + (i / 13 - 0.5) * k.L * s * 1.04; c.fillRect(sk - 6 * s * 0.5, vl + 1.2 * s + Math.sin(t * 2 + i) * 0.3 * s, 3.2 * s, Math.max(1, 0.22 * s)); }
  // röken ur skorstenen, och eld om hon är illa däran
  for (i = 0; i < 9; i++) { var a = (t * 0.22 + i / 9) % 1, px = cx + q.sx * sx0 - k.stav * a * 26 * s * 0.5 + a * 9 * s, py = vl + (q.sy + sank) * s - a * 15 * s; pust(px, py, (1.8 + a * 7) * s, F.natt > 0.4 ? '50,52,60' : '58,54,50', 0.42 * (1 - a) * (O.ankrad ? 0.6 : 1)); }
  if (hp < 0.55) for (i = 0; i < 8; i++) { var a2 = (t * 0.35 + i / 8) % 1, bx = cx + (i % 2 ? 0.2 : -0.24) * k.L * s * k.stav; pust(bx + a2 * 8 * s, vl + (-5 + sank) * s - a2 * 16 * s, (1.5 + a2 * 6) * s, '24,22,22', 0.5 * (1 - a2)); if (hp < 0.35) pust(bx, vl + (-5.4 + sank) * s, (1.6 + Math.sin(t * 11 + i * 2) * 0.6) * s, '255,150,50', 0.34); }
  // hennes svar: blixtar längs batteriet
  if (O._svar > 0.55) for (i = 0; i < 5; i++) { var ex = cx + (-0.3 + i * 0.15) * k.L * s; pust(ex, vl - 3 * s, 3.4 * s, '255,214,140', 0.9 * (O._svar - 0.55) * 2); pust(ex, vl - 3.4 * s, 6 * s, '222,218,208', 0.5); }
  stank.forEach(function (p) { if (p.nara || p.b.langd <= k.d) ritaStank(p, F); });
  gnist.forEach(function (p) { c.fillStyle = p.tra ? 'rgba(' + Math.round(150 * F.m) + ',' + Math.round(108 * F.m) + ',' + Math.round(64 * F.m) + ',' + (1 - p.age / p.liv) + ')' : 'rgba(255,190,90,' + (1 - p.age / p.liv) + ')'; c.fillRect(p.x, p.y, p.tra ? 4 : 2, 2); });
  // kulan i luften
  var ku = k.kula; if (ku && !ku.fallen && lage === 'l_sikta') { var f = klamp((k.t - ku.t0) / ku.T, 0.02, 1), rr = f * k.d, hh = K.OGA + ku.ay * rr - K.FALL * rr * rr, kx = riktX(ku.ax), ky = hor + (K.OGA - hh) / Math.max(8, rr) * PR, m0 = mynning(), bl = Math.min(1, f * 5); kx = m0.x + (kx - m0.x) * bl; ky = m0.y + (ky - m0.y) * bl; c.fillStyle = 'rgba(14,12,12,.9)'; c.beginPath(); c.arc(kx, ky, Math.max(1.8, 15 * (1 - f) * (1 - f) + 1.8), 0, 7); c.fill(); }
  c.restore();
  ritaKanon(F); rok.forEach(function (p) { var al = p.a * (1 - p.age / p.liv), n = p.mork ? '48,44,40' : F.natt > 0.5 ? '120,122,130' : '214,208,196'; pust(p.x, p.y, p.r, n, al); });
  if (blixt > 0.3) { var mm = mynning(); pust(mm.x, mm.y, 150 * blixt, '255,226,160', 0.85 * blixt); }
  if (lage === 'l_sikta') ritaSikte(F);
  if (O.ljus < 0.3) { g = c.createRadialGradient(W / 2, H * 0.5, Math.min(W, H) * 0.35, W / 2, H * 0.5, Math.max(W, H) * 0.75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.45)'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
}
function ritaStank(p, F) {
  var a = p.age / p.liv, x, y, h;
  if (p.nara) { x = p.x; y = H * 0.66; h = H * 0.2; } else { x = riktX(p.b.ax); var l = klamp(p.b.langd, 60, 900); y = hor + K.OGA / l * PR; h = 15 / l * PR; }
  var upp = Math.sin(Math.PI * Math.min(1, a * 1.15)), vit = Math.round(238 * (0.35 + 0.65 * F.m)); c.fillStyle = 'rgba(' + vit + ',' + vit + ',' + vit + ',' + 0.85 * (1 - a) + ')';
  for (var i = 0; i < 9; i++) { var dx = (i - 4) * h * 0.055, hh = h * upp * (1 - Math.abs(i - 4) * 0.17); c.beginPath(); c.ellipse(x + dx * (1 + a * 1.4), y - hh * 0.5, h * 0.05, Math.max(0.5, hh * 0.5), 0, 0, 7); c.fill(); }
  c.strokeStyle = 'rgba(' + vit + ',' + vit + ',' + vit + ',' + 0.6 * (1 - a) + ')'; c.lineWidth = 1.5; c.beginPath(); c.ellipse(x, y, h * (0.15 + a * 0.6), h * (0.04 + a * 0.14), 0, 0, 7); c.stroke();
}
// Kanonen i förgrunden, relingen med porten, tågen och två av kanonens folk
function ritaKanon(F) {
  var m = mynning(), br = W > H, u = Math.min(W, H) / 400, bx = W / 2, by = H + 24 * u + rekyl * 26 * u, mm = F.m, i;
  function sv(r, g, b, a) { return 'rgba(' + Math.round(r * mm) + ',' + Math.round(g * mm) + ',' + Math.round(b * mm) + ',' + (a == null ? 1 : a) + ')'; }
  var ry = H * (br ? 0.80 : 0.80), pw = 84 * u, g;
  // brädgången på båda sidor om porten
  [-1, 1].forEach(function (sd) {
    var x0 = bx + sd * pw, x1 = sd < 0 ? -20 : W + 20; g = c.createLinearGradient(0, ry, 0, H); g.addColorStop(0, sv(120, 84, 52)); g.addColorStop(1, sv(54, 36, 24)); c.fillStyle = g; c.beginPath(); c.moveTo(x0, ry); c.lineTo(x1, ry - 6 * u); c.lineTo(x1, H + 10); c.lineTo(x0 - sd * 14 * u, H + 10); c.closePath(); c.fill();
    c.fillStyle = sv(160, 118, 74); c.beginPath(); c.moveTo(x0 - sd * 2, ry - 7 * u); c.lineTo(x1, ry - 15 * u); c.lineTo(x1, ry - 5 * u); c.lineTo(x0 - sd * 2, ry + 3 * u); c.closePath(); c.fill();
    c.strokeStyle = sv(40, 26, 16, 0.7); c.lineWidth = 1.2; for (i = 1; i < 5; i++) { var yy = ry + (H - ry) * i / 5; c.beginPath(); c.moveTo(x0 - sd * i * 2.5 * u, yy); c.lineTo(x1, yy - 5 * u); c.stroke(); }
    c.fillStyle = sv(92, 62, 38); c.fillRect(sd < 0 ? x0 - 12 * u : x0, ry - 8 * u, 12 * u, H - ry + 20);
    // hivtåget från ringen i brädgången till kanonen
    c.strokeStyle = sv(196, 168, 116); c.lineWidth = 4 * u; c.beginPath(); c.moveTo(x0 + sd * 8 * u, ry + 24 * u); c.quadraticCurveTo(bx + sd * 62 * u, H * 0.99, bx + sd * 34 * u, H + 8 * u); c.stroke(); c.strokeStyle = sv(120, 96, 60, 0.7); c.lineWidth = 1; c.stroke(); c.fillStyle = sv(60, 56, 54); c.beginPath(); c.arc(x0 + sd * 8 * u, ry + 24 * u, 5 * u, 0, 7); c.fill();
  });
  // röret: från kammaren nere i bilden bort mot mynningen
  var dx = m.x - bx, dy = m.y - by, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, b0 = 47 * u, b1 = 21 * u;
  function tvar(f, w) { return [bx + dx * f + nx * w, by + dy * f + ny * w, bx + dx * f - nx * w, by + dy * f - ny * w]; }
  var a0 = tvar(0, b0), a1 = tvar(0.45, 37 * u), a2 = tvar(0.94, b1), a3 = tvar(1, b1 * 1.24);
  g = c.createLinearGradient(bx - b0, 0, bx + b0, 0); g.addColorStop(0, sv(18, 18, 20)); g.addColorStop(0.3, sv(84, 84, 88)); g.addColorStop(0.46, sv(128, 128, 130)); g.addColorStop(0.62, sv(58, 58, 62)); g.addColorStop(1, sv(12, 12, 14)); c.fillStyle = g;
  c.beginPath(); c.moveTo(a0[0], a0[1]); c.lineTo(a1[0], a1[1]); c.lineTo(a2[0], a2[1]); c.lineTo(a3[0], a3[1]); c.lineTo(a3[2], a3[3]); c.lineTo(a2[2], a2[3]); c.lineTo(a1[2], a1[3]); c.lineTo(a0[2], a0[3]); c.closePath(); c.fill();
  [[0.2, 45], [0.46, 39], [0.72, 30]].forEach(function (q) { var p = tvar(q[0], q[1] * u); c.strokeStyle = sv(20, 20, 22, 0.9); c.lineWidth = 5 * u; c.beginPath(); c.moveTo(p[0], p[1]); c.quadraticCurveTo(bx + dx * q[0], by + dy * q[0] - 7 * u, p[2], p[3]); c.stroke(); c.strokeStyle = sv(150, 150, 150, 0.45); c.lineWidth = 1.3 * u; c.stroke(); });
  c.fillStyle = sv(100, 100, 104); c.beginPath(); c.ellipse(m.x, m.y, b1 * 1.24, b1 * 0.5, Math.atan2(ny, nx), 0, 7); c.fill();
  c.fillStyle = sv(206, 168, 82); c.beginPath(); c.moveTo(m.x - 4 * u, m.y - 4 * u); c.lineTo(m.x, m.y - 17 * u); c.lineTo(m.x + 4 * u, m.y - 4 * u); c.closePath(); c.fill();      // kornet av mässing
  // kanonens folk: ryggar i röd blus och svart lädermössa, en med viskaren och en med avtrycket
  if (!br || H > 330) [-1, 1].forEach(function (sd) {
    var px = bx + sd * (br ? 210 : 148) * u, py = H + 10, s2 = (br ? 1.05 : 1) * u, an = Math.sin(bakT * 1.3 + sd) * 1.5 * u + rekyl * sd * 5 * u; c.save(); c.translate(px + an, py); c.scale(s2, s2);
    g = c.createLinearGradient(-34, 0, 34, 0); g.addColorStop(0, sv(96, 24, 20)); g.addColorStop(0.5, sv(158, 44, 34)); g.addColorStop(1, sv(92, 22, 18)); c.fillStyle = g; c.beginPath(); c.moveTo(-36, 10); c.quadraticCurveTo(-38, -46, -18, -56); c.lineTo(18, -56); c.quadraticCurveTo(38, -46, 36, 10); c.closePath(); c.fill();
    c.strokeStyle = sv(226, 218, 200); c.lineWidth = 5; c.beginPath(); c.moveTo(-22 * sd, -52); c.lineTo(20 * sd, 8); c.stroke();
    c.fillStyle = sv(128, 88, 62); c.fillRect(-7, -66, 14, 14); c.beginPath(); c.ellipse(-13, -75, 3, 5, 0, 0, 7); c.ellipse(13, -75, 3, 5, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(0, -75, 12.5, 14, 0, 0, 7); c.fill(); c.fillStyle = sv(46, 32, 24); c.beginPath(); c.moveTo(-13, -80); c.lineTo(13, -80); c.quadraticCurveTo(12, -69, 6, -66); c.lineTo(-6, -66); c.quadraticCurveTo(-12, -69, -13, -80); c.fill(); c.fillStyle = sv(26, 22, 20); c.beginPath(); c.moveTo(-14, -79); c.lineTo(-12, -104); c.quadraticCurveTo(0, -109, 12, -104); c.lineTo(14, -79); c.closePath(); c.fill(); c.fillStyle = sv(190, 40, 32); c.fillRect(-14, -84, 28, 4); c.fillStyle = sv(200, 168, 86); c.fillRect(-12.4, -104, 24.8, 1.8);
    c.strokeStyle = sv(146, 40, 32); c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(-sd * 26, -44); c.lineTo(-sd * 48, sd < 0 ? -66 : -30); c.stroke(); c.fillStyle = sv(128, 88, 62); c.beginPath(); c.arc(-sd * 50, sd < 0 ? -70 : -28, 7, 0, 7); c.fill();
    if (sd < 0) { c.strokeStyle = sv(150, 112, 70); c.lineWidth = 5; c.beginPath(); c.moveTo(66, -128); c.lineTo(40, -20); c.stroke(); c.fillStyle = sv(206, 196, 172); c.beginPath(); c.ellipse(68, -136, 9, 15, 0.2, 0, 7); c.fill(); } else { c.strokeStyle = sv(206, 186, 140); c.lineWidth = 1.6; c.beginPath(); c.moveTo(-50, -28); c.quadraticCurveTo(-82, -6, -112, -18); c.stroke(); }
    c.restore();
  });
}
function ritaSikte(F) {
  var g = K.gung(k, k.t), x = riktX(sikt.x + g.x), y = riktY(sikt.y + g.y), redo = k.ladd <= 0, fa = redo ? '255,240,196' : '200,190,160', sl = riktY(sikt.y + g.y - K.streck(520)), i;
  c.lineCap = 'round'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.font = 'bold 12px Arial';
  function dubbel(w, rita2) { c.strokeStyle = 'rgba(0,0,0,.55)'; c.lineWidth = w + 2.4; rita2(); c.strokeStyle = 'rgba(' + fa + ',.95)'; c.lineWidth = w; rita2(); }
  dubbel(1.4, function () { c.beginPath(); c.moveTo(x, y + 6); c.lineTo(x, sl); c.stroke(); });
  dubbel(1.6, function () { c.beginPath(); c.moveTo(x - 17, y); c.lineTo(x - 5, y); c.moveTo(x + 5, y); c.lineTo(x + 17, y); c.stroke(); });
  K.STRECK.forEach(function (r) { var yy = riktY(sikt.y + g.y - K.streck(r)), nara = r === Math.round(k.d / 50) * 50, hel = r % 100 === 0, b = nara ? 26 : hel ? 13 : 7; dubbel(nara ? 2.4 : 1.4, function () { c.beginPath(); c.moveTo(x - b, yy); c.lineTo(x + b, yy); c.stroke(); }); if (!nara && !(hel && Math.abs(r - Math.round(k.d / 50) * 50) * K.FALL * PR > 15)) return; c.lineWidth = 3; c.strokeStyle = 'rgba(0,0,0,.6)'; c.strokeText(r, x + b + 6, yy); c.fillStyle = nara ? '#ffe28a' : 'rgba(' + fa + ',.9)'; c.fillText(r, x + b + 6, yy); });
  c.textAlign = 'center'; c.textBaseline = 'alphabetic'; var ty = Math.max(34, hor * 0.2);
  var tx = rop || (k.skott.length ? '' : 'Distancia: ' + Math.round(k.d / 10) * 10 + ' m'); if (tx) { c.font = 'bold ' + (W < 500 ? 17 : 20) + 'px Georgia, serif'; var bw = c.measureText(tx).width + 26; c.fillStyle = 'rgba(16,14,8,.72)'; c.beginPath(); if (c.roundRect) c.roundRect(W / 2 - bw / 2, ty - 22, bw, 32, 8); else c.rect(W / 2 - bw / 2, ty - 22, bw, 32); c.fill(); c.fillStyle = '#ffe9b0'; c.fillText(tx, W / 2, ty); }
}
// ═════════ Koppling ═════════
function init() {
  if (!$('sj-kanon')) return; duk = $('sk-duk');
  duk.addEventListener('pointerdown', function (e) { if (lage !== 'l_sikta') return; if (e.pointerType === 'mouse') { pekaren(e); if (e.button === 0) eld(); else if (e.button === 2) lugnar = true; return; } duk.setPointerCapture && duk.setPointerCapture(e.pointerId); drag = { id: e.pointerId, x: e.clientX, y: e.clientY }; });
  function pekaren(e) { var r = duk.getBoundingClientRect(); mus = { x: e.clientX - r.left, y: e.clientY - r.top }; duk.style.cursor = 'none'; }
  glob.addEventListener('pointerup', function (e) { if (e.pointerType === 'mouse' && e.button === 2) lugnar = false; });
  duk.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') { if (lage === 'l_sikta') pekaren(e); else duk.style.cursor = ''; lugnar = !!(e.buttons & 2); return; } mus = null; if (!drag || drag.id !== e.pointerId || !k) return; var f = 0.8 / PR; sikt.x += (e.clientX - drag.x) * f; sikt.y -= (e.clientY - drag.y) * f; var mx = k.x / k.d; sikt.x = klamp(sikt.x, mx - W * 0.5 / PR, mx + W * 0.5 / PR); sikt.y = klamp(sikt.y, -0.01, (hor - 8) / PR); drag.x = e.clientX; drag.y = e.clientY; });
  function slapp(e) { if (drag && drag.id === e.pointerId) drag = null; } duk.addEventListener('pointerup', slapp); duk.addEventListener('pointercancel', slapp);
  $('sk-eld').addEventListener('pointerdown', function (e) { e.preventDefault(); eld(); }); $('sk-eld').addEventListener('click', function (e) { if (e.detail === 0) eld(); });
  $('sk-text').addEventListener('click', function (e) { var b = e.target.closest('[data-sk]'); if (!b || !k) return; var a = b.dataset.sk; if (a === 'k_borja') { lage = 'l_sikta'; $('sk-text').style.display = 'none'; $('sk-ner').style.display = ''; uppdatera(); } else if (a === 'k_avsta') stang(null); else if (a === 'k_klar') stang({ sikte: K.sikte(k), traffar: K.traffar(k), sankt: !!k.sankt }); });
  document.addEventListener('keydown', function (e) { if (!k || lage !== 'l_sikta') return; if (ST.riktning(e)) e.preventDefault(); else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) eld(); } else if (e.key === 'Shift') lugnar = true; });
  document.addEventListener('keyup', function (e) { if (e.key === 'Shift') lugnar = false; });
  glob.addEventListener('resize', function () { if (k) { storlek(); rita(); } });
}
K.avbryt = function () { if (k) { k = null; O = null; lage = ''; $('sj-kanon').style.display = 'none'; $('s-sjo').classList.remove('kanon'); } };
K._test = { k: function () { return k; }, sikt: sikt, eld: eld, lage: function () { return lage; }, pr: function () { return PR; } };
if (typeof document !== 'undefined') { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init(); }
if (typeof module !== 'undefined' && module.exports) module.exports = FT;
})(typeof window !== 'undefined' ? window : globalThis);
