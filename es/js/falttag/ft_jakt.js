/* Fälttåget – kajmanjakt en kväll vid lagunen. Tre roller som måste samarbeta:
   facklan bländar kajmanen, lazon fångar den, fisgan (harpunen) avslutar dragkampen.
   FT.Jakt.starta(klar) – klar({ fangst, skadade }) anropas när jakten är slut.
   Styrning: facklan följer fingret eller musen (eller pilarna). Ett tryck kastar lazon och ett till släpper den när ringen är grön.
   Sedan hålls repet spänt genom att hålla in knappen (vänster musknapp, mellanslag), och fisgan stöts med den andra knappen. */
(function () {
'use strict';
var FT = window.FT, JA = FT.Jakt = {};
function $(id) { return document.getElementById(id); }
function ljud(n) { if (FT.Ljud && FT.Ljud[n]) FT.Ljud[n](); }
var TEST = /[?&]test=1/.test(location.search);
var ST = window.STYR, LAZO = { slut: 1.75, mitt: 0.95, halv: 0.28 };      // lazons ring: grön mellan mitt − halv och mitt + halv
var J = null, klar = null, dpr = 1, cw = 0, ch = 0, senast = 0, rnd = Math.random;

function nyKajman() { return { x: 0.15 + rnd() * 0.75, d: 0.18 + rnd() * 0.55, vx: (rnd() - 0.5) * 0.02, liv: 5 + rnd() * 5, t: 0, bland: 0, morkTid: 0, stat: 'simmar', id: rnd() }; }
JA.starta = function (cb) {
  klar = cb;
  J = { tid: 0, fackla: 80, sikte: 0.5, sikteD: 0.45, hall: false, hart: 0, miss: 0, paus: false, kaj: [nyKajman()], fas: 'sok', mal: null, kast: null, spann: 0.5, slack: 0, yta: 0, ytaFonster: 0, traffar: 0, fangst: 0, skadade: 0, meddelande: 'Apunta la antorcha al agua. Busca ojos rojos.', medT: 0, stat: { blandade: 0, kast: 0, satt: 0, fisga: 0, fisgaTraff: 0, tappadeLjus: 0 }, fx: [], slut: false };
  FT.UI.visa('s-jakt'); storlek(); knappar(); senast = performance.now();
  if (!TEST) requestAnimationFrame(loop);
};
function medd(t) { J.meddelande = t; J.medT = J.tid; }
function storlek() {
  var box = $('j-box'); dpr = Math.min(window.devicePixelRatio || 1, 2.5); cw = box.clientWidth; ch = box.clientHeight;
  var d = $('j-duk'); d.width = Math.round(cw * dpr); d.height = Math.round(ch * dpr); d.style.width = cw + 'px'; d.style.height = ch + 'px';
}
// vattnet: y från 0.12 (bortre stranden) till 0.8 (vår strand) av höjden
function vy(d) { return ch * (0.16 + d * 0.62); }
function vx(x, d) { return cw * (0.5 + (x - 0.5) * (0.7 + d * 0.5)); }
function belyst(k) { var ex = ST.val.skakigt ? 0.04 : 0; return Math.abs(k.x - J.sikte) < 0.085 + k.d * 0.03 + ex && Math.abs(k.d - J.sikteD) < 0.3 + ex; }
// Den första kajmanen är snällare än de andra
function latt() { return J.fangst ? 0 : 1; }
function ringGron(t) { return Math.abs(t - LAZO.mitt) < ST.tid(LAZO.halv + 0.1 * latt() + Math.min(0.15, 0.05 * J.miss)); }      // efter varje miss blir ringen grön lite längre

JA.steg = function (dt) {
  if (!J || J.slut || J.paus) return;
  J.tid += dt; J.fackla -= dt;
  if (ST.ner.x || ST.ner.y) { J.sikte = Math.max(0.05, Math.min(0.95, J.sikte + ST.ner.x * dt * 0.5 * ST.val.sikta)); J.sikteD = Math.max(0.12, Math.min(0.8, J.sikteD + ST.ner.y * dt * 0.6 * ST.val.sikta)); }
  if (J.fas === 'sok' || J.fas === 'kast') {
    J.kaj.forEach(function (k) {
      k.t += dt;
      if (k.stat === 'simmar' || k.stat === 'bland') {
        if (belyst(k)) { k.bland = Math.min(1, k.bland + dt / 1.1); k.morkTid = 0; if (k.bland >= 1 && k.stat !== 'bland') { k.stat = 'bland'; J.stat.blandade++; medd('Los ojos brillan rojos. ¡Está quieto! Tira el lazo.'); knappar(); ljud('klick'); } }
        else { k.morkTid += dt; if (k.stat === 'bland' && k.morkTid > 0.5) { k.stat = 'dyker'; k.t = 0; J.stat.tappadeLjus++; medd('La antorcha se desvió. El yacaré despertó y se sumergió.'); } else if (k.stat === 'simmar') k.bland = Math.max(0, k.bland - dt * 0.5); }
        if (k.stat === 'simmar') { k.x += k.vx * dt; if (k.t > k.liv) { k.stat = 'dyker'; k.t = 0; } }
      } else if (k.stat === 'dyker' && k.t > 0.6) k.stat = 'borta';
    });
    J.kaj = J.kaj.filter(function (k) { return k.stat !== 'borta'; });
    if (J.kaj.length < 3 && rnd() < dt * 0.35) J.kaj.push(nyKajman());
    if (J.kast) {
      J.kast.t += dt;
      if (J.kast.t > LAZO.slut) { J.kast = null; J.fas = 'sok'; medd('El lazo salió demasiado tarde y cayó plano en el agua.'); ljud('fel'); knappar(); }
    }
  } else if (J.fas === 'drag') {
    var drag = 0.25 + 0.35 * Math.max(0, Math.sin(J.tid * 2.3)) + (rnd() < dt * 2 ? 0.6 : 0);
    J.spann = Math.max(0, Math.min(1.1, J.spann + (J.hall ? 0.72 : 0) * dt - drag * dt * (0.9 - 0.15 * latt()) + 0.02 * dt));
    if (J.spann < 0.15) { J.slack += dt; if (J.slack > 0.4 && J.sagt !== 'j_slak') { J.sagt = 'j_slak'; medd('¡La soga se afloja! Aguanta.'); } } else J.slack = 0;
    if (J.slack > ST.tid(1.7)) { slapp('La soga se aflojó y el yacaré se soltó.'); return; }
    if (J.spann > 0.95) { J.hart += dt; if (J.sagt !== 'j_hart') { J.sagt = 'j_hart'; medd('¡Demasiado fuerte! Afloja o se corta la soga.'); } } else J.hart = 0;
    if (J.spann > 0.3 && J.spann < 0.9) J.sagt = null;
    if (J.hart > ST.tid(0.55 + 0.5 * latt())) {
      if (rnd() < 0.4) { J.skadade++; slapp('El yacaré arrastró al del lazo al agua y le mordió el brazo antes de que los otros lo sacaran.'); ljud('fel'); }
      else slapp('Tiraron demasiado fuerte. La soga de caraguatá se cortó.');
      return;
    }
    J.yta -= dt;
    if (J.yta <= 0 && J.ytaFonster <= 0) { J.ytaFonster = ST.tid(0.95 + 0.35 * latt()); J.yta = 1.5 + rnd() * 1.4; ST.skaka(40); J.fx.push({ t: 'plask', x: J.mal.x, d: J.mal.d, t0: J.tid }); ljud('klang'); }
    if (J.ytaFonster > 0) J.ytaFonster -= dt;
    $('j-fisga').classList.toggle('styr-nu', J.ytaFonster > 0);
  }
  if (J.fackla <= 0 || J.fangst >= 3 || J.skadade >= 2) avsluta();
};
function slapp(t) { J.kaj = J.kaj.filter(function (k) { return k !== J.mal; }); J.fas = 'sok'; J.mal = null; J.spann = 0.5; J.hall = false; medd(t); knappar(); }
function avsluta() {
  if (J.slut) return; J.slut = true; J.fas = 'slut';
  var s = J.stat, rad = [];
  rad.push('La antorcha encandiló a ' + s.blandade + (s.blandade === 1 ? ' yacaré' : ' yacarés') + (s.tappadeLjus ? ', pero perdió la luz ' + (s.tappadeLjus === 1 ? 'una vez' : s.tappadeLjus + ' veces') : '') + '.');
  rad.push('El lazo se tiró ' + (s.kast === 1 ? 'una vez' : s.kast + ' veces') + ' y acertó ' + s.satt + '.');
  rad.push('La fisga se clavó ' + (s.fisga === 1 ? 'una vez' : s.fisga + ' veces') + ' y dio en el blanco ' + s.fisgaTraff + '.');
  rad.push(J.fangst ? 'Sin la luz no hay lazo, sin el lazo no hay fisga. Tres hombres, un solo trabajo.' : 'Tres hombres que no trabajan juntos son tres hombres que vuelven a casa embarrados y con hambre.');
  $('j-res').innerHTML = '<div class="m-rubrik">' + (J.fangst ? J.fangst + (J.fangst === 1 ? ' yacaré' : ' yacarés') + ' esta noche' : 'Con las manos vacías') + '</div>' + rad.map(function (r) { return '<div class="m-liten">' + r + '</div>'; }).join('') + (J.skadade ? '<div class="m-liten brad">' + (J.skadade === 1 ? 'Un hombre mordido' : J.skadade + ' hombres mordidos') + '.</div>' : '');
  knappar(); ljud(J.fangst ? 'fanfar' : 'sorg');
}
// ── Handlingar ──
JA.kasta = function () {
  if (!J || J.slut) return;
  if (J.fas === 'sok') {
    var k = J.kaj.filter(function (x) { return x.stat === 'bland'; })[0]; if (!k) return;
    J.fas = 'kast'; J.kast = { k: k, t: 0 }; J.stat.kast++; medd('El lazo gira… ¡suéltalo cuando el anillo se ponga verde!'); knappar(); ljud('klick');
  } else if (J.fas === 'kast') {
    var tt = J.kast.t, bra = ringGron(tt), k2 = J.kast.k, ljus = k2.stat === 'bland' && belyst(k2);
    J.kast = null; if (!bra) J.miss++;
    if (bra && ljus) { J.miss = 0; J.fas = 'drag'; J.mal = k2; k2.stat = 'fast'; J.kaj = J.kaj.filter(function (x) { return x === k2; }); J.spann = 0.6; J.hall = false; J.hart = J.slack = 0; J.sagt = null; J.yta = 1.6; J.ytaFonster = 0; J.traffar = 0; J.stat.satt++; medd(ST.text({ finger: '¡El lazo agarró! Mantén pulsado Aguantar para que la marca quede en lo verde. Clava la fisga cuando salga a la superficie.', mus: '¡El lazo agarró! Mantén el botón izquierdo para que la marca quede en lo verde. El derecho clava la fisga cuando salga a la superficie.' })); ST.skaka(60); ljud('klang'); }
    else { J.fas = 'sok'; k2.stat = 'dyker'; k2.t = 0; medd(!ljus ? 'El lazo voló hacia la oscuridad. La antorcha ya no alumbraba al yacaré.' : tt < LAZO.mitt ? 'Demasiado pronto. El lazo le pasó por encima de la cabeza.' : 'Demasiado tarde. El lazo pegó en el agua y el yacaré se sumergió.'); ljud('fel'); }
    knappar();
  }
};
// Håll emot: ner spänner repet så länge man håller, och varje nytt tag ger ett ryck
JA.hall = function (ner) { if (!J || J.fas !== 'drag') { if (J) J.hall = false; return; } if (ner && !J.hall) { J.spann = Math.min(1.1, J.spann + 0.07); ljud('klick'); } J.hall = !!ner; $('j-hall').classList.toggle('ner', J.hall); };
// Huvudknappen (vänster musknapp, mellanslag): kasta, släpp, håll emot
JA.huvud = function (ner) { if (!J || J.slut || J.paus) return; if (J.fas === 'drag') JA.hall(ner); else if (ner) JA.kasta(); };
JA.fisga = function () {
  if (!J || J.fas !== 'drag') return;
  J.stat.fisga++;
  if (J.ytaFonster > 0 && J.spann > 0.3 && J.spann < 0.9) {
    J.traffar++; J.stat.fisgaTraff++; J.ytaFonster = 0; J.fx.push({ t: 'traff', x: J.mal.x, d: J.mal.d, t0: J.tid }); ljud('small');
    if (J.traffar >= 2) { J.fangst++; J.kaj = J.kaj.filter(function (k) { return k !== J.mal; }); J.fas = 'sok'; J.mal = null; medd('¡Atrapado! Suben el yacaré a la orilla. ' + (J.fangst < 3 && J.fackla > 8 ? 'A la antorcha le queda un rato más.' : '')); ljud('flagga'); knappar(); }
    else medd('¡Le diste! Otra vez cuando salga a la superficie.');
  } else if (J.ytaFonster > 0) { medd('La soga no estaba tensa. La fisga resbaló en la coraza.'); J.spann -= 0.1; }
  else { medd('La fisga pegó en el agua vacía. Espera a que salga a la superficie.'); J.spann -= 0.12; ljud('fel'); }
};
function knappar() {
  var f = J.fas;
  $('j-kasta').style.display = f === 'sok' || f === 'kast' ? '' : 'none';
  $('j-kasta').innerHTML = (f === 'kast' ? '¡Suelta!' : 'Tirar el lazo') + ST.ikon('v'); if (f === 'drag') { $('j-hall').innerHTML = 'Aguantar' + ST.ikon('v'); $('j-fisga').innerHTML = '¡Fisga!' + ST.ikon('h'); } $('j-hall').classList.remove('ner'); $('j-fisga').classList.remove('styr-nu');
  $('j-kasta').classList.toggle('styr-nu', f === 'sok' && J.kaj.some(function (k) { return k.stat === 'bland'; }));
  $('j-hall').style.display = $('j-fisga').style.display = f === 'drag' ? '' : 'none';
  $('j-klar').style.display = f === 'slut' ? '' : 'none';
  $('j-res').style.display = f === 'slut' ? '' : 'none';
  $('j-avbryt').style.display = f === 'sok' ? '' : 'none';
}
function loop() {
  if (!J) return;
  var nu = performance.now(), dt = Math.min(0.05, (nu - senast) / 1000); senast = nu;
  JA.steg(dt); rita();
  if ($('j-kasta').style.display !== 'none') $('j-kasta').disabled = J.fas === 'sok' && !J.kaj.some(function (k) { return k.stat === 'bland'; });
  if ($('s-jakt').style.display !== 'none') requestAnimationFrame(loop);
}

// ── Ritning ──
function rita() {
  var d = $('j-duk'), c = d.getContext('2d'), t = J.tid, i;
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  var g = c.createLinearGradient(0, 0, 0, ch); g.addColorStop(0, '#05070f'); g.addColorStop(0.18, '#0c1424'); g.addColorStop(0.2, '#0a1018'); g.addColorStop(0.8, '#0d1a22'); g.addColorStop(0.81, '#1a140c'); g.addColorStop(1, '#0e0a06');
  c.fillStyle = g; c.fillRect(0, 0, cw, ch);
  c.fillStyle = '#f4ecd0'; c.beginPath(); c.arc(cw * 0.82, ch * 0.08, ch * 0.04, 0, 7); c.fill();
  for (i = 0; i < 40; i++) { c.fillStyle = 'rgba(255,255,255,' + (0.3 + 0.3 * Math.sin(t * 2 + i)) + ')'; c.fillRect((i * 97) % cw, (i * 53) % (ch * 0.14), 1.2, 1.2); }
  c.fillStyle = '#04060a'; c.beginPath(); c.moveTo(0, ch * 0.17); for (var x = 0; x <= cw; x += 10) c.lineTo(x, ch * 0.16 - Math.abs(Math.sin(x * 0.07)) * ch * 0.04 - Math.abs(Math.sin(x * 0.013)) * ch * 0.03); c.lineTo(cw, ch * 0.17); c.fill();
  c.strokeStyle = 'rgba(244,236,208,0.25)'; c.lineWidth = 2; for (i = 0; i < 8; i++) { var yy = ch * (0.22 + i * 0.05), xx = cw * 0.82 + Math.sin(t * 1.5 + i) * 8; c.beginPath(); c.moveTo(xx - 14 + i * 2, yy); c.lineTo(xx + 14 - i * 2, yy); c.stroke(); }
  // facklans ljuskägla
  var fx = cw * 0.18, fy = ch * 0.84, mx = vx(J.sikte, J.sikteD), my = vy(J.sikteD);
  c.save(); c.globalCompositeOperation = 'lighter';
  var lg = c.createRadialGradient(mx, my, 4, mx, my, cw * 0.14); lg.addColorStop(0, 'rgba(255,190,90,0.38)'); lg.addColorStop(1, 'rgba(255,150,60,0)'); c.fillStyle = lg; c.beginPath(); c.ellipse(mx, my, cw * 0.14, ch * 0.2, 0, 0, 7); c.fill();
  var tx = fx + 15 * Math.max(0.9, ch / 360), ty = fy - 50 * Math.max(0.9, ch / 360), dx = mx - tx, dy = my - ty, dl = Math.hypot(dx, dy) || 1, nx = -dy / dl, ny = dx / dl, br = cw * 0.11;
  var kg = c.createLinearGradient(tx, ty, mx, my); kg.addColorStop(0, 'rgba(255,180,80,0.16)'); kg.addColorStop(1, 'rgba(255,160,70,0.04)');
  c.fillStyle = kg; c.beginPath(); c.moveTo(tx, ty); c.lineTo(mx + nx * br, my + ny * br); c.lineTo(mx - nx * br, my - ny * br); c.closePath(); c.fill();
  c.restore();
  // vass
  c.strokeStyle = '#1d2a18'; c.lineWidth = 2; for (x = 0; x < cw; x += 7) { var h = 10 + (x * 13 % 23); c.beginPath(); c.moveTo(x, ch * 0.81); c.lineTo(x + Math.sin(t + x) * 3, ch * 0.81 - h); c.stroke(); }
  // kajmaner
  J.kaj.forEach(function (k) {
    var px = vx(k.x, k.d), py = vy(k.d), s = 0.5 + k.d * 0.8, lit = belyst(k), syn = k.stat === 'dyker' ? Math.max(0, 1 - k.t / 0.6) : 1;
    if (k.stat === 'fast') { px += Math.sin(t * 14) * 6 * s; py += ch * 0.05 * Math.min(1, (J.tid % 100) * 0); }
    if (lit || k.stat === 'fast') { c.fillStyle = 'rgba(86,96,58,' + 0.9 * syn + ')'; c.beginPath(); c.ellipse(px, py + 3 * s, 40 * s, 6 * s, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(px + 30 * s, py + 1 * s); c.lineTo(px + 64 * s, py + 3 * s); c.lineTo(px + 30 * s, py + 7 * s); c.fill(); }
    var gl = (lit ? 1 : 0.25 + 0.15 * Math.sin(t * 3 + k.id * 9)) * syn;
    c.fillStyle = 'rgba(255,' + (lit ? 60 : 110) + ',30,' + gl + ')'; c.shadowColor = 'rgba(255,60,20,' + gl + ')'; c.shadowBlur = lit ? 14 : 6;
    c.beginPath(); c.arc(px - 6 * s, py - 2 * s, 2.6 * s, 0, 7); c.arc(px + 6 * s, py - 2 * s, 2.6 * s, 0, 7); c.fill(); c.shadowBlur = 0;
    if (k.stat === 'bland' || (k.stat === 'simmar' && k.bland > 0)) { c.strokeStyle = '#ffe07a'; c.lineWidth = 3; c.beginPath(); c.arc(px, py - 2 * s, 18 * s, -Math.PI / 2, -Math.PI / 2 + k.bland * 6.283); c.stroke(); }
    if (J.kast && J.kast.k === k) { var rr = Math.max(6, (LAZO.slut + 0.1 - J.kast.t) * 62 * s), ok = ringGron(J.kast.t); c.strokeStyle = ok ? '#8fe07a' : '#f4ecd0'; c.lineWidth = ok ? 5 : 2.5; c.beginPath(); c.arc(px, py - 2 * s, rr, 0, 7); c.stroke(); }
    if (k.stat === 'fast') {
      c.strokeStyle = '#d8c79a'; c.lineWidth = 2; c.beginPath(); c.moveTo(cw * 0.3, ch * 0.8); c.quadraticCurveTo((cw * 0.3 + px) / 2, Math.max(py, ch * 0.8) + 30 * (1 - J.spann), px, py); c.stroke();
      if (J.ytaFonster > 0) { c.strokeStyle = 'rgba(255,240,200,0.9)'; c.lineWidth = 3; c.beginPath(); c.arc(px, py, 30 * s + Math.sin(t * 20) * 4, 0, 7); c.stroke(); }
    }
  });
  J.fx.forEach(function (f) { var a = J.tid - f.t0; if (a > 0.8) return; var px = vx(f.x, f.d), py = vy(f.d); c.strokeStyle = f.t === 'traff' ? 'rgba(255,220,120,' + (1 - a / 0.8) + ')' : 'rgba(220,240,250,' + (1 - a / 0.8) + ')'; c.lineWidth = 2; for (var k = 0; k < 3; k++) { c.beginPath(); c.ellipse(px, py + 4, 10 + a * 70 + k * 10, 3 + a * 12, 0, 0, 7); c.stroke(); } });
  // vår strand och de tre männen
  c.fillStyle = '#0c0905'; c.fillRect(0, ch * 0.81, cw, ch * 0.19);
  function man(x, y, s, roll) {
    c.fillStyle = '#050403'; c.beginPath(); c.arc(x, y - 34 * s, 5 * s, 0, 7); c.fill(); c.fillRect(x - 5 * s, y - 29 * s, 10 * s, 18 * s); c.fillRect(x - 5 * s, y - 11 * s, 4 * s, 11 * s); c.fillRect(x + 1 * s, y - 11 * s, 4 * s, 11 * s);
    c.fillStyle = 'rgba(255,230,180,0.75)'; c.font = Math.max(10, Math.min(13, 11 * s)) + 'px Georgia'; c.textAlign = 'center'; if (J.fas !== 'drag') c.fillText(roll, x, y + 15);
  }
  var ms = Math.max(0.9, ch / 360);
  man(fx, fy, ms, 'Antorcha'); man(cw * 0.3, fy, ms, 'Lazo'); man(cw * 0.42, fy, ms, 'Fisga');
  c.strokeStyle = '#3a2a1a'; c.lineWidth = 3; c.beginPath(); c.moveTo(fx + 4, fy - 24 * ms); c.lineTo(fx + 14 * ms, fy - 46 * ms); c.stroke();
  var fl = 1 + Math.sin(t * 17) * 0.15; c.fillStyle = '#ffb347'; c.beginPath(); c.ellipse(fx + 15 * ms, fy - 50 * ms, 5 * ms * fl, 9 * ms * fl, 0, 0, 7); c.fill(); c.fillStyle = '#fff1a8'; c.beginPath(); c.ellipse(fx + 15 * ms, fy - 49 * ms, 2.5 * ms, 5 * ms, 0, 0, 7); c.fill();
  c.strokeStyle = '#6b5233'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(cw * 0.42 + 4, fy - 22 * ms); c.lineTo(cw * 0.42 + 30 * ms, fy - 70 * ms); c.stroke();
  // fackla, spänning, meddelande
  c.fillStyle = 'rgba(0,0,0,0.5)'; c.fillRect(10, 10, 150, 22); c.fillStyle = J.fackla > 20 ? '#ffb347' : '#d0604a'; c.fillRect(12, 12, 146 * Math.max(0, J.fackla / 75), 18);
  c.font = 'bold 13px Arial'; c.textAlign = 'left'; c.lineJoin = 'round'; c.lineWidth = 3; c.strokeStyle = 'rgba(20,12,4,.9)'; c.strokeText('Antorcha · ' + J.fangst + (J.fangst === 1 ? ' atrapado' : ' atrapados'), 16, 25.5); c.fillStyle = '#fff2cf'; c.fillText('Antorcha · ' + J.fangst + (J.fangst === 1 ? ' atrapado' : ' atrapados'), 16, 25.5);      // ljus text med mörk kant: läsbar även när facklan har brunnit ner
  if (J.fas === 'drag') {      // repet: mätaren ligger alldeles ovanför knapparna, så att blicken inte behöver vandra
    var bw = Math.min(cw - 30, 460), bx = (cw - bw) / 2, by = ch - 78, yS = bx + bw * Math.min(1, J.spann); c.fillStyle = 'rgba(0,0,0,0.65)'; c.fillRect(bx - 3, by - 3, bw + 6, 26);
    c.fillStyle = '#7a5a2a'; c.fillRect(bx, by, bw * 0.3, 20); c.fillStyle = '#3f7a3a'; c.fillRect(bx + bw * 0.3, by, bw * 0.6, 20); c.fillStyle = '#8a3324'; c.fillRect(bx + bw * 0.9, by, bw * 0.1, 20);
    c.fillStyle = '#fff6d8'; c.fillRect(yS - 3, by - 7, 6, 34); c.font = 'bold 12px Arial'; c.textAlign = 'left'; c.fillStyle = 'rgba(255,242,216,.9)'; c.fillText('floja', bx + 8, by + 14); c.textAlign = 'center'; c.fillText('justo', bx + bw * 0.6, by + 14);
  }
  // beskedet, på högst två rader
  var px0 = Math.max(15, Math.min(18, cw / 46)), rader = [], rad = ''; c.font = px0 + 'px Georgia'; J.meddelande.split(' ').forEach(function (o) { if (rad && c.measureText(rad + ' ' + o).width > cw - 34) { rader.push(rad); rad = o; } else rad = rad ? rad + ' ' + o : o; }); rader.push(rad);
  var hh = rader.length * (px0 + 4) + 8; c.fillStyle = 'rgba(0,0,0,0.62)'; c.fillRect(8, 40, cw - 16, hh); c.fillStyle = '#fff2cf'; c.textAlign = 'center'; rader.forEach(function (r, n) { c.fillText(r, cw / 2, 40 + px0 + 3 + n * (px0 + 4)); });
}
function sikta(e) {
  if (!J || J.slut || J.paus || J.fas === 'drag') return;
  var b = $('j-duk').getBoundingClientRect(), d = Math.max(0.12, Math.min(0.8, ((e.clientY - b.top) / ch - 0.16) / 0.62));
  J.sikteD = d; J.sikte = Math.max(0.05, Math.min(0.95, 0.5 + ((e.clientX - b.left) / cw - 0.5) / (0.7 + d * 0.5)));
}
JA.init = function () {
  var d = $('j-duk'); if (!d) return;
  d.addEventListener('pointerdown', function (e) {
    sikta(e); if (e.pointerType !== 'mouse') { try { d.setPointerCapture(e.pointerId); } catch (x) {} return; }
    if (ST.hoger(e)) JA.fisga(); else if (e.button === 0) JA.huvud(true);
  });
  d.addEventListener('pointermove', sikta);      // musen behöver inte tryckas ner: facklan följer pekaren
  window.addEventListener('pointerup', function (e) { if (J && e.pointerType === 'mouse' && e.button === 0) JA.hall(false); });
  $('j-kasta').onclick = JA.kasta; $('j-fisga').addEventListener('pointerdown', function (e) { if (e.button === 0) { e.preventDefault(); JA.fisga(); } }); $('j-fisga').onclick = function (e) { if (e.detail === 0) JA.fisga(); };
  var h = $('j-hall'); h.addEventListener('pointerdown', function (e) { e.preventDefault(); try { h.setPointerCapture(e.pointerId); } catch (x) {} JA.hall(true); }); ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (n) { h.addEventListener(n, function () { JA.hall(false); }); });
  $('j-klar').onclick = function () { var r = { fangst: J.fangst, skadade: J.skadade }, cb = klar; J = null; if (cb) cb(r); };
  $('j-avbryt').onclick = function () { if (J && !J.slut) avsluta(); };
  window.addEventListener('resize', function () { if (J) storlek(); });
  function pa() { return J && !J.slut && !J.paus && $('s-jakt').style.display !== 'none'; }
  document.addEventListener('keydown', function (e) { if (!pa() || e.repeat) return; if (e.key === ' ') { e.preventDefault(); JA.huvud(true); } else if (e.key === 'Enter' || e.key === 'f') { e.preventDefault(); JA.fisga(); } });
  document.addEventListener('keyup', function (e) { if (J && e.key === ' ') JA.hall(false); });
  ST.skarm('s-jakt', { titel: 'La caza del yacaré', aktiv: function () { return J && !J.slut; }, stanna: function () { J.paus = true; J.hall = false; }, fortsatt: function () { J.paus = false; senast = performance.now(); }, lamna: function () { J.paus = false; avsluta(); }, lamnaText: 'Terminar la caza',
    rader: function () { return ST.finger() ? ['Arrastra con el dedo: la antorcha te sigue.', 'Alumbra los ojos rojos hasta que se complete el anillo, tira el lazo y suéltalo cuando se ponga verde.', 'Mantén pulsado Aguantar para que la marca quede en lo verde, y clava la fisga cuando el yacaré salga a la superficie.'] : ['Ratón o flechas: la antorcha.', 'Botón izquierdo o espacio: tira el lazo, suéltalo cuando el anillo se ponga verde y después aguanta.', 'Botón derecho o Enter: clava la fisga cuando el yacaré salga a la superficie.']; } });
};
JA._J = function () { return J; };
JA._rita = function () { rita(); };
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', JA.init); else JA.init();
})();
