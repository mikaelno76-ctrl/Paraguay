/* Fälttåget – maskinrummet på skärmen: genomskärning av Yberás ångmaskin, zoom in på delarna,
   syntetiserat ljud med riktning (gnissel, knaster, pys, knack, pumpens klick), ljudtexter,
   läroläge med förklaringar och ljudprov. Reglerna ligger i ft_maskin.js. */
(function () {
'use strict';
var FT = window.FT, MK = FT.Maskin, RT = FT.MaskinRit, MU = FT.MaskinUI = {};
function $(id) { return document.getElementById(id); }
var TEST = /[?&]test=1/.test(location.search), SEK_PER_MIN = 1.5;
var S = null, lage = 'lara', zon = null, cam = { x: 0, y: 0, z: 1 }, camMal = null, dpr = 1, cw = 0, ch = 0, senast = 0, fas = 0, varv = 0, tid = 0;
var vila = false, ljudtext = true, rad = [], toastT = 0, klarCb = null, lyssnar = null;
var stad = null, senastKlar = null, smuts = 1, glans = 0;   // städningen före avgång
// Övningen (resan till Chile): ov = { halsning, stadRubrik, stadText, startKnapp, startText, rubrik, tips: { fel: text }, tips2: { fel: text }, slut(b, x) → { titel, text: [] } }
var ov = null, ovSagt = {}, OVSAKER = ['nyckel', 'trasor', 'spill'];
var VW = 1000, VH = 560;
var ZON = { eld: { x: 0, y: 330, w: 290, h: 220 }, panna: { x: 270, y: 80, w: 240, h: 280 }, pump: { x: 400, y: 360, w: 150, h: 150 }, cyl: { x: 545, y: 235, w: 200, h: 160 }, glid: { x: 705, y: 265, w: 160, h: 130 }, vev: { x: 835, y: 225, w: 170, h: 200 } };
var PAN = { eld: -0.8, panna: -0.4, pump: -0.15, cyl: 0.25, glid: 0.5, vev: 0.85 };

// ═════════ Ljud ═════════
var A = null;
function ljudStart() {
  if (A) { if (A.ac.state === 'suspended') A.ac.resume(); return; }
  var ac = window.LJUD.ctx(); if (!ac) return;
  var n = ac.sampleRate * 2, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0), last = 0;
  for (var i = 0; i < n; i++) { var w = Math.random() * 2 - 1; d[i] = w; }
  var bb = ac.createBuffer(1, n, ac.sampleRate), dd = bb.getChannelData(0);
  for (i = 0; i < n; i++) { last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02; dd[i] = last * 3.5; }
  var master = ac.createGain(); master.gain.value = 0.9; master.connect(window.LJUD.ut(ac));
  function slinga(buf, typ, f, q, pan) {
    var s = ac.createBufferSource(); s.buffer = buf; s.loop = true;
    var fl = ac.createBiquadFilter(); fl.type = typ; fl.frequency.value = f; fl.Q.value = q;
    var g = ac.createGain(); g.gain.value = 0; var p = ac.createStereoPanner ? ac.createStereoPanner() : null;
    s.connect(fl); fl.connect(g); if (p) { p.pan.value = pan; g.connect(p); p.connect(master); } else g.connect(master);
    s.start(); return g;
  }
  A = { ac: ac, b: b, master: master,
    mull: slinga(bb, 'lowpass', 140, 0.7, 0), pysPack: slinga(b, 'highpass', 3200, 0.5, PAN.cyl), pysFlans: slinga(b, 'highpass', 2800, 0.5, -0.35),
    ventil: slinga(b, 'bandpass', 1400, 0.6, -0.45), eld: slinga(bb, 'bandpass', 500, 0.8, PAN.eld), koka: slinga(b, 'bandpass', 380, 3, -0.4), nasta: 0 };
}
function knall(t, f, dur, vol, pan, typ) {
  var ac = A.ac, o = ac.createOscillator(), g = ac.createGain(), p = ac.createStereoPanner ? ac.createStereoPanner() : null;
  o.type = typ || 'sine'; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(Math.max(30, f * 0.5), t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); if (p) { p.pan.value = pan; g.connect(p); p.connect(A.master); } else g.connect(A.master); o.start(t); o.stop(t + dur + 0.05);
}
function brus(t, f, q, dur, vol, pan, typ) {
  var ac = A.ac, s = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain(), p = ac.createStereoPanner ? ac.createStereoPanner() : null;
  s.buffer = A.b; fl.type = typ || 'bandpass'; fl.frequency.value = f; fl.Q.value = q;
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(fl); fl.connect(g); if (p) { p.pan.value = pan; g.connect(p); p.connect(A.master); } else g.connect(A.master);
  s.start(t, Math.random() * 1.5, dur + 0.05);
}
function gnissel(t, f, vol, pan) {
  var ac = A.ac, o = ac.createOscillator(), lfo = ac.createOscillator(), lg = ac.createGain(), g = ac.createGain(), p = ac.createStereoPanner ? ac.createStereoPanner() : null;
  o.type = 'triangle'; o.frequency.value = f; lfo.frequency.value = 23; lg.gain.value = f * 0.06; lfo.connect(lg); lg.connect(o.frequency);
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.05); g.gain.linearRampToValueAtTime(vol * 0.7, t + 0.2); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);
  o.connect(g); if (p) { p.pan.value = pan; g.connect(p); p.connect(A.master); } else g.connect(A.master);
  o.start(t); lfo.start(t); o.stop(t + 0.4); lfo.stop(t + 0.4);
}
// Ljudbilden följer maskinens tillstånd. L = MK.ljud(S) eller ett ljudprov.
function ljudUppdatera(L, rpm) {
  if (!A) return;
  var ac = A.ac, nu = ac.currentTime, k = 0.15;
  A.mull.gain.setTargetAtTime(0.05 + 0.25 * L.fart, nu, k);
  A.pysPack.gain.setTargetAtTime(0.11 * L.pysPack, nu, k); A.pysFlans.gain.setTargetAtTime(0.09 * L.pysFlans, nu, k);
  A.ventil.gain.setTargetAtTime(L.ventil ? 0.22 : 0, nu, 0.08); A.eld.gain.setTargetAtTime(0.06 + 0.04 * L.knaster, nu, k); A.koka.gain.setTargetAtTime(L.koka ? 0.05 : 0, nu, k);
  // händelser per varv: planera en bit framåt
  var period = rpm > 0 ? 60 / rpm : 0;
  if (!period) { A.nasta = nu + 0.2; }
  else {
    if (A.nasta < nu) A.nasta = nu + 0.05;
    while (A.nasta < nu + 0.25) {
      var t = A.nasta;
      brus(t, 520, 0.8, 0.22, 0.22 * L.fart, 0.3, 'lowpass'); brus(t + period / 2, 520, 0.8, 0.22, 0.2 * L.fart, 0.3, 'lowpass');
      brus(t + period * 0.3, 900, 0.6, 0.18, 0.12 * L.fart, 0.9, 'lowpass');
      if (L.gnisselGlid > 0.05) { gnissel(t + period * 0.02, 2350, 0.07 * L.gnisselGlid, PAN.glid); gnissel(t + period * 0.52, 2450, 0.07 * L.gnisselGlid, PAN.glid); }
      if (L.gnisselVev > 0.05) gnissel(t + period * 0.25, 1350, 0.09 * L.gnisselVev, PAN.vev);
      if (L.knack > 0.05) { knall(t + period * 0.75, 95, 0.12, 0.45 * L.knack, PAN.vev); brus(t + period * 0.75, 1800, 1, 0.05, 0.2 * L.knack, PAN.vev); }
      if (L.pump) { brus(t + period * 0.1, 2600, 4, 0.035, 0.18, PAN.pump); knall(t + period * 0.1, 700, 0.04, 0.05, PAN.pump, 'square'); }
      A.nasta += period;
    }
  }
  var pops = L.knaster > 0.5 ? 7 : 1.2;
  for (var i = 0; i < 3; i++) if (Math.random() < pops * 0.03) { var tt = nu + Math.random() * 0.1; brus(tt, 2500 + Math.random() * 2500, 1, 0.03 + Math.random() * 0.04, L.knaster > 0.5 ? 0.35 : 0.12, PAN.eld); if (L.knaster > 0.5 && Math.random() < 0.3) brus(tt, 6000, 0.6, 0.25, 0.08, PAN.eld, 'highpass'); }
  if (L.knarr > 0 && Math.random() < 0.02 * L.knarr) knall(nu + 0.05, 55 + Math.random() * 20, 0.7, 0.25 * L.knarr, -0.4, 'sawtooth');
}
function ljudTyst() { if (A) ljudUppdatera({ fart: 0, pysPack: 0, pysFlans: 0, ventil: false, knaster: 0, koka: 0, gnisselGlid: 0, gnisselVev: 0, knack: 0, pump: false, knarr: 0 }, 0); }

// ═════════ Start ═════════
MU.starta = function (klar, opt) {
  klarCb = klar || null; ov = opt && opt.ovning ? opt.ovning : null; ovSagt = {};
  vila = false; S = MK.nytt({ niva: ov ? 0 : FT.UI.niva(), seed: TEST ? 4242 : undefined, ovning: !!ov }); zon = null; rad = []; ljudtext = true;
  stad = { klar: {}, lektion: null, gjort: [], vald: null, anim: {}, sand: 0, drag: null };
  if (ov) { for (var oid in MK.STAD) if (OVSAKER.indexOf(oid) < 0) stad.klar[oid] = true; lage = 'stad'; }
  else if (senastKlar) { for (var id in senastKlar) stad.klar[id] = true; stad.gjort = Object.keys(stad.klar); lage = 'lara'; } else lage = 'stad';
  smuts = kvar() / 8; glans = kvar() ? 0 : 1;
  FT.UI.visa('s-maskin'); storlek(); cam = helCam(); camMal = null; panel(); hud();
  $('mk-res').style.display = 'none'; var tb = document.querySelector('#mk-topp b'); if (tb) tb.textContent = ov ? 'The steam launch Copihue' : 'The Yberá\'s engine room';
  if (lage === 'stad') toast(ov ? ov.halsning : '"This is how it looked when we came down, maquinista. The last watch just left."', '');
  senast = performance.now(); if (!TEST) requestAnimationFrame(loop);
};
function storlek() {
  var box = $('mk-box'); dpr = Math.min(window.devicePixelRatio || 1, 2.5); cw = box.clientWidth; ch = box.clientHeight;
  var d = $('mk-duk'); d.width = Math.round(cw * dpr); d.height = Math.round(ch * dpr); d.style.width = cw + 'px'; d.style.height = ch + 'px';
}
function kvar() { var n = 0; for (var id in MK.STAD) if (!stad.klar[id]) n++; return n; }
function helCam() { var z = Math.min(cw / VW, ch / VH); return { x: VW / 2, y: VH / 2, z: z }; }
function zonCam(r) { var z = Math.min(cw / r.w, ch / r.h) * 0.92; return { x: r.x + r.w / 2, y: r.y + r.h / 2, z: z }; }
function tittaPa(z) { zon = z; camMal = z ? zonCam(ZON[z]) : helCam(); panel(); }

// ═════════ Loop ═════════
function loop() {
  if ($('s-maskin').style.display === 'none') { ljudTyst(); return; }
  var nu = performance.now(), dt = Math.min(0.1, (nu - senast) / 1000); senast = nu;
  MU.steg(dt); rita(); requestAnimationFrame(loop);
}
MU.steg = function (dt) {
  tid += dt;
  var L;
  if (lage === 'spel' && !S.over && !vila) {
    var n0 = S.logg.length;
    MK.steg(S, dt / SEK_PER_MIN);
    for (var i = n0; i < S.logg.length; i++) toast(S.logg[i].text, S.logg[i].typ);
    if (ov && !S.over && S.logg.length === n0) for (var fid in S.fel) { var ald = S.t - S.fel[fid].t0, nyck = fid + (ald > 6 ? '2' : '1'), tx = ald > 6 ? ov.tips2 && ov.tips2[fid] : ald > 0.8 ? ov.tips && ov.tips[fid] : null; if (tx && !ovSagt[nyck]) { ovSagt[nyck] = 1; toast(tx, ''); break; } }
    if (S.over) slut();
    L = MK.ljud(S);
  } else if (lage === 'stad') { L = { fart: 0, pysPack: 0, pysFlans: 0, ventil: false, knaster: 0.12, koka: 0, gnisselGlid: 0, gnisselVev: 0, knack: 0, pump: false, knarr: 0 }; stadSteg(dt); }
  else if (lage === 'lara' && lyssnar) { L = lyssnar.L; if (tid > lyssnar.till) lyssnar = null; }
  else L = { fart: lage === 'lara' ? 0.8 : 0, pysPack: 0, pysFlans: 0, ventil: false, knaster: vila ? 0 : 0.12, koka: 0, gnisselGlid: 0, gnisselVev: 0, knack: 0, pump: lage === 'lara', knarr: 0 };
  var rpm = 26 * (L.fart || 0);
  varv += dt * rpm / 60; fas = (varv % 1) * Math.PI * 2;
  ljudUppdatera(L, rpm);
  var malS = stad ? (lage === 'spel' ? Object.keys(S.stok).filter(function (x) { return S.stok[x]; }).length : kvar()) / 8 : 0; smuts += (malS - smuts) * Math.min(1, dt * 2.5);
  glans += ((stad && lage !== 'spel' && !kvar() ? 1 : 0) - glans) * Math.min(1, dt * 1.5);
  if (camMal) { var k = Math.min(1, dt * 6); cam.x += (camMal.x - cam.x) * k; cam.y += (camMal.y - cam.y) * k; cam.z += (camMal.z - cam.z) * k; if (Math.abs(camMal.z - cam.z) < 0.001) camMal = null; }
  if (lage === 'spel' && Math.floor(tid * 4) % 2 === 0) { hud(); if (zon) panel(); }
  MU._L = L;
};
function toast(text, typ) { var t = $('mk-toast'); t.textContent = text; t.className = 'pa ' + (typ || ''); clearTimeout(toastT); toastT = setTimeout(function () { t.className = ''; }, 4200); }

// ═════════ Panel och HUD ═════════
// Ljuset när flottan kommer fram är det som avgör slaget. Det står efter klockslaget, och ändras det säger mannen vid luckan till.
var LJUS = [', in daylight', ', as it gets light', ', before dawn', ', in the dark'], ljusVisat = null, ljusT = 0;
function ljusNu(eta) { return eta <= 180 ? 3 : eta <= 240 ? 2 : eta <= 315 ? 1 : 0; }
function ljusKoll() {
  if (ov || lage !== 'spel' || S.over) { ljusVisat = null; return; } var e = MK.eta(S), l = ljusNu(e); if (ljusVisat == null) { ljusVisat = l; return; } if (l === ljusVisat) { ljusT = tid; return; } if (tid - ljusT < 4) return;      // först när det har varit så en stund
  var ner = l < ljusVisat; ljusVisat = l; ljusT = tid;
  toast(ner ? (l === 2 ? 'At this speed you will not arrive in the dark. They will have time to wake.' : l === 1 ? 'At this speed it gets light before you arrive. They will see you coming.' : 'At this speed it is full daylight when you come. No surprise left.') : (l === 3 ? 'You are catching up. Now you will arrive in the dark.' : 'You are making up time. They get less time to wake.'), ner ? 'onodig' : 'bra');
}
function hud() {
  if (!S) return; ljusKoll();
  var eta = MK.eta(S), f = MK.forsening(S);
  var st = ov ? 0 : MK.stadTid(stad.klar) - MK.STADFRI, lang = S.stracka || MK.STRACKA;
  $('mk-klocka').textContent = MK.klocka(lage === 'spel' ? S.t : lage === 'stad' ? st : Math.max(0, st), S.bas);
  $('mk-eta').textContent = lage === 'spel' ? 'Arrival ≈ ' + (eta > 600 ? '—' : MK.klocka(eta, S.bas)) + (ov || eta > 600 ? '' : LJUS[ljusNu(eta)]) : ov ? 'Trial run across the bay' : st > 0 ? 'The fleet cast off at 02.00' : 'Departure 02.00';
  if (lage !== 'spel') { $('mk-eta').className = st > 0 ? 'gul' : ''; $('mk-forsen').textContent = ''; $('mk-farg').style.width = '0%'; $('mk-ljudtext').innerHTML = ''; return; }
  $('mk-eta').className = ov ? (eta <= lang + 4 ? 'gron' : eta <= lang + 11 ? 'gul' : 'rod') : eta <= 180 ? 'gron' : eta <= 240 ? 'gul' : 'rod';
  $('mk-forsen').textContent = f > 1 ? 'Delayed ' + Math.round(f) + ' min' + (!ov && f > MK.LAMNAS - 20 ? ' · Meza impatient!' : '') : 'On time';
  $('mk-forsen').className = !ov && f > MK.LAMNAS - 20 ? 'rod' : '';
  $('mk-farg').style.width = Math.min(100, S.km / lang * 100) + '%';
  var l = MU._L || {}, lt = [];
  if (ljudtext && lage === 'spel') {
    if (l.gnisselGlid > 0.05) lt.push('♪ squealing twice every turn, from the engine side');
    if (l.gnisselVev > 0.05) lt.push('♪ squealing once every turn, furthest to the right');
    if (l.knaster > 0.5) lt.push('♪ hissing crackle from the firebox');
    if (l.pysPack > 0.05) lt.push('♪ hissing at the cylinder');
    if (l.pysFlans > 0.05) lt.push('♪ hissing high up on the left');
    if (l.knack > 0.05) lt.push('♪ thudding knock to the right');
    if (!l.pump && l.fart > 0.02) lt.push('♪ … the click of the pump cannot be heard');
    if (l.ventil) lt.push('♪ the valve blows off');
    if (l.knarr > 0) lt.push('♪ the boiler creaks');
  }
  $('mk-ljudtext').innerHTML = lt.map(function (x) { return '<div>' + x + '</div>'; }).join('');
}
function panel() {
  var h = '';
  if (lage === 'stad') {
    var ant = ov ? OVSAKER.length : 8, n = ant - kvar(), prick = '';
    for (var i = 0; i < ant; i++) prick += i < n ? '●' : '○';
    h += '<div class="m-rubrik">' + (ov ? ov.stadRubrik : 'The engine room, just before departure') + '</div>';
    if (stad.lektion) h += '<div class="mk-lektion"><b>' + MK.STAD[stad.lektion].namn + '</b> ' + MK.STAD[stad.lektion].text + '</div>';
    else h += '<div class="mk-text">' + (ov ? ov.stadText : 'The fleet casts off at 02.00, and down here nobody has tidied up after themselves. Tap what does not belong, or drag it to where it should be.') + '</div>';
    h += '<div class="mk-prick">' + prick + '</div>';
    if (stad.gjort.length > 1) h += '<div class="mk-gjort">' + stad.gjort.slice(0, -1).reverse().map(function (x) { return '✔ ' + MK.STAD[x].namn; }).join(' · ') + '</div>';
    h += '<button class="knapp gron" data-mk="lara">' + (n === ant ? 'Everything is in its place. Show me the engine ›' : n ? 'That will have to do. Show me the engine ›' : 'We have no time. Show me the engine ›') + '</button>';
  } else if (lage === 'lara') {
    if (zon) {
      h += '<div class="m-rubrik">' + MK.ZON[zon].namn + '</div><div class="mk-text">' + MK.ZON[zon].text + '</div>';
      h += '<button class="knapp liten" data-mk="tillbaka">‹ The whole engine</button>';
    } else {
      h += '<div class="m-rubrik">Get to know the engine</div><div class="mk-text">Tap a part of the engine to see how it works. Listen to how the faults sound. With headphones you also hear where the sound comes from.</div><div class="mk-prov">';
      [['torr_glid', 'Dry slide bars'], ['torr_vev', 'Dry crank bearing'], ['blot_ved', 'Wet wood'], ['lacka_pack', 'Leaking stuffing box'], ['knack', 'Loose cotter in the crank bearing'], ['pump', 'The pump has stopped']].forEach(function (p) { h += '<button class="knapp liten" data-prov="' + p[0] + '">▶ ' + p[1] + '</button>'; });
      h += '</div><button class="knapp gron" data-mk="start">' + (ov ? ov.startKnapp : 'Cast off from Humaitá') + '</button>';
      if (kvar()) h += '<button class="knapp liten" data-mk="stada">‹ Tidy up more first</button>';
    }
  } else if (lage === 'spel') {
    if (zon) {
      h += '<div class="m-rubrik">' + MK.ZON[zon].namn + '</div><div class="m-rapport">' + MK.titta(S, zon).map(function (x) { return '<div class="r' + (x[0] === '+' ? 'p' : x[0] === '-' ? 'm' : 'n') + '">' + x[1] + '</div>'; }).join('') + '</div>';
      for (var id in MK.ATGARD) if (MK.ATGARD[id].zon === zon && (!MK.ATGARD[id].visa || MK.ATGARD[id].visa(S))) { var at = MK.tidFor(S, id); h += '<button class="mk-atg" data-atg="' + id + '"' + (MK.kan(S) ? '' : ' disabled') + '>' + MK.ATGARD[id].namn + (at >= 2 ? ' <i>(' + String(at).replace('.', '.') + ' min)</i>' : '') + '</button>'; }
      h += '<button class="knapp liten" data-mk="tillbaka">‹ The whole engine</button>';
    } else h += '<div class="mk-text">Listen. Tap the part of the engine where you think the fault is.</div>';
    if (S.pagaende) h += '<div class="mk-arbete">Working: ' + MK.ATGARD[S.pagaende.id].namn.toLowerCase() + ' …</div>';
  }
  if (h !== panel._sist) { $('mk-panel').innerHTML = h; panel._sist = h; if (lage === 'spel' && zon === 'eld' && S.blot && FT.Tal) FT.Tal.spela('maskin_eldare', { vanta: 90, inteOver: true }); }
  $('mk-lt').textContent = 'Sound captions: ' + (ljudtext ? 'on' : 'off');
}
// Övningens slut: inget sparas och inget rapporteras till kriget. Resultatet går tillbaka till den som startade övningen.
function slutOvning() {
  var b = MK.betyg(S), s = b.stat, x = { stadat: OVSAKER.filter(function (k) { return stad.klar[k]; }).length, av: OVSAKER.length }, r = ov.slut(b, x); zon = null; camMal = helCam();
  MU._ovres = { grad: b.grad, ratt: s.ratt, raddad: s.raddad || 0, stadat: x.stadat, stok: s.stok + s.letat, onodiga: s.fel_atgard };
  $('mk-res').innerHTML = '<div class="mh-dag">' + ov.rubrik + '</div><h2 style="border:0;font-size:26px">' + r.titel + '</h2>' + r.text.map(function (t) { return '<p class="mh-text">' + t + '</p>'; }).join('') +
    '<p class="m-liten">Faults that arose: ' + s.fel + ' · you found and fixed: ' + s.ratt + ' · Tomás had to step in: ' + (s.raddad || 0) + ' · unnecessary actions: ' + s.fel_atgard + ' · cleared before departure: ' + x.stadat + ' of ' + x.av + '.</p>' +
    '<button class="knapp gron" data-mk="ovklar">On ›</button><button class="knapp" data-mk="igen">Do the trial run once more</button>';
  $('mk-res').style.display = ''; ljudTyst(); if (FT.Ljud) FT.Ljud.fanfar();
}
function lamnaOvning(res) { var cb = klarCb; ljudTyst(); S = null; ov = null; klarCb = null; $('mk-res').style.display = 'none'; if (cb) cb(res); else FT.UI.tillKampanj(); }
function slut() {
  if (ov) { slutOvning(); return; }
  var b = MK.betyg(S), g = b.grad; zon = null; camMal = helCam();
  if (FT.UI.sparaRes) FT.UI.sparaRes('riachuelo_maskin', g);
  try { localStorage.setItem('falttag_riachuelo_maskin', JSON.stringify(b)); } catch (e) {}
  var text = b.typ === 'explosion' ? (b.orsak === 'tryck' ? 'The boiler of the Yberá burst. Somebody had hung extra weight on the safety valve, and nobody noticed the pressure rising past the red line.' : 'The boiler of the Yberá boiled dry and burst. The feed pump had stopped without anyone hearing that it had fallen silent.') :
    b.typ === 'lamnad' ? 'The Yberá lay still too long. Commodore Meza carried on with the other eight steamers, just as in reality. The fleet arrived in full daylight, and fire was opened at 9.25.' :
    'The Yberá and the fleet reach Riachuelo ' + b.ankomst + '. ' + (b.overraskning === 3 ? 'It is still dark. The Brazilian crews are asleep, and the ships lie with banked fires. Boarding is possible.' : b.overraskning === 2 ? 'Dawn has not yet come. The Brazilians have just begun to wake, but the boilers are cold.' : b.overraskning === 1 ? 'It is growing light. The Brazilians see you coming and run to the ships.' : 'It is full daylight. No surprise, just as in reality.');
  var s = b.stat, snitt = s.sekunderTillFix.length ? Math.round(s.sekunderTillFix.reduce(function (a, c) { return a + c; }, 0) / s.sekunderTillFix.length) : 0;
  var gav = ['The Yberá is not with you, so you are eight steamers against nine. The enemy has steam up and the guns loaded when you come.', 'The Yberá is with you. The enemy sees you coming and has steam up after about two minutes.', 'The Yberá is with you. The enemy is at anchor and needs about six minutes to raise steam.', 'The Yberá is with you. The enemy is asleep and needs about eight minutes to raise steam. Until then they lie still.'][b.typ === 'framme' ? b.overraskning : 0];
  if (b.typ === 'framme' && !b.overraskning) gav = 'The Yberá is with you, but the enemy has steam up and the guns loaded when you come.';
  $('mk-res').innerHTML = '<div class="mh-dag">Riachuelo, part 1: The engine room</div><h2 class="m-' + g + '" style="border:0;font-size:28px">' + FT.GRAD[g] + '</h2><p class="mh-text">' + text + '</p><div class="sj-natt ' + (b.overraskning >= 2 ? 'gron' : b.overraskning ? '' : 'rod') + '"><b>What it means in the battle</b><p>' + gav + '</p></div>' +
    '<p class="m-liten">Faults that arose: ' + s.fel + ' · correctly fixed: ' + s.ratt + (s.ratt ? ' · on average after ' + snitt + (+snitt === 1 ? ' minute' : ' minutes') : '') + ' · unnecessary actions: ' + s.fel_atgard + '.</p>' +
    '<p class="m-liten">Cleared before departure: ' + MK.stadTal(stad.klar) + ' of 8' + (S.sen ? ' · departure ' + MK.klocka(S.sen) : '') + (s.stok || s.letat ? ' · what was left lying caused trouble ' + (s.stok + s.letat === 1 ? 'once' : s.stok + s.letat + ' times') + ' during the night' : MK.stadTal(stad.klar) < 8 ? '' : ' · nothing was in the way during the night') + '.</p>' +
    '<p class="m-liten">Arrival by 05.00 gives full surprise, by 06.00 good, by 07.15 slight. In reality the Yberá\'s engine broke down and fire was not opened until 9.25. In part 2 you steer the fleet through the bends of the river, and the time you lose there is added.</p>' +
    (FT.ResaUI ? '<button class="knapp gron" data-mk="del2">On to part 2: The journey down the river ›</button>' : '') + '<button class="knapp' + (FT.ResaUI ? '' : ' gron') + '" data-mk="igen">Try again</button><button class="knapp" data-mk="ut">To the war</button>';
  $('mk-res').style.display = ''; ljudTyst();
  if (FT.Ljud) FT.Ljud[g === 'nederlag' ? 'sorg' : 'fanfar']();
  if (FT.Tal && b.typ !== 'explosion' && b.typ !== 'lamnad' && (g === 'lysande' || g === 'seger')) setTimeout(function () { FT.Tal.spela('maskin_framme'); }, 1800);
}

// ═════════ Städningen före avgång ═════════
function varld(e) { var b = $('mk-duk').getBoundingClientRect(); return { x: (e.clientX - b.left - cw / 2) / cam.z + cam.x, y: (e.clientY - b.top - ch / 2) / cam.z + cam.y, px: e.clientX, py: e.clientY }; }
function sakVid(p) { var b = null, bd = 1e9; for (var id in RT.SAK) { if (stad.klar[id] || stad.anim[id]) continue; var s = RT.SAK[id], d = Math.hypot(s.x - p.x, s.y - p.y); if (d < s.r + 14 && d < bd) { bd = d; b = id; } } return b; }
function malVid(p, m) { for (var n in RT.MAL) { var r = RT.MAL[n]; if (p.x >= r.x - m && p.x <= r.x + r.w + m && p.y >= r.y - m && p.y <= r.y + r.h + m) return n; } return null; }
function klang(f) { if (A) { knall(A.ac.currentTime, f, 0.18, 0.1, 0.2, 'triangle'); brus(A.ac.currentTime, f * 2.2, 3, 0.05, 0.12, 0.2); } }
function placera(id, fx, fy) {
  if (stad.klar[id] || stad.anim[id]) return;
  var s = RT.SAK[id], h = RT.HEM[id], a = { x0: fx == null ? s.x : fx, y0: fy == null ? s.y : fy, rot0: fx == null ? s.rot : 0, t0: tid, dur: 0.45, typ: 'flyg' };
  if (h) { a.x1 = h.x; a.y1 = h.y; a.rot1 = h.rot; a.s1 = MK.STAD[id].mal === 'tunna' ? 0.5 : 1; }
  else if (id === 'krus') { a.x1 = 494; a.y1 = 320; a.rot1 = 0; a.s1 = 0.72; a.dur = 0.6; }
  else { a.typ = id; a.dur = id === 'spill' ? 1.1 : 0.8; }
  stad.anim[id] = a; stad.vald = null;
  if (id === 'spill' || id === 'aska') { if (A) brus(A.ac.currentTime, 1800, 0.7, 0.5, 0.14, -0.6, 'highpass'); } else if (FT.Ljud) FT.Ljud.klick();
}
function animPos(id) {
  var a = stad.anim[id], k = Math.min(1, (tid - a.t0) / a.dur), e = k * k * (3 - 2 * k), s = RT.SAK[id];
  if (a.typ === 'flyg') return { x: a.x0 + (a.x1 - a.x0) * e, y: a.y0 + (a.y1 - a.y0) * e - Math.sin(e * Math.PI) * 26, rot: a.rot0 + (a.rot1 - a.rot0) * e, s: 1 + ((a.s1 || 1) - 1) * e };
  if (a.typ === 'aska') return { x: s.x - e * 40, y: s.y + e * 10, rot: 0, s: 1 - e * 0.7, a: 1 - e };
  return { x: s.x, y: s.y, rot: 0, s: 1, a: 1 - Math.max(0, (k - 0.5) * 2) };
}
function stadSteg(dt) {
  var spillAnim = stad.anim.spill;
  stad.sand = spillAnim ? Math.min(1, (tid - spillAnim.t0) / 0.45) : Math.max(0, stad.sand - dt * 1.4);
  for (var id in stad.anim) if (tid >= stad.anim[id].t0 + stad.anim[id].dur) {
    delete stad.anim[id]; stad.klar[id] = true; stad.gjort.push(id); stad.lektion = id;
    var m = MK.STAD[id].mal; if (m === 'tavla') klang(id === 'kanna' ? 900 : 1500); else if (m === 'tunna') klang(260);
    if (!kvar()) { toast('The engine room is in order. The greaser wipes the brass while you hang up the last thing.', 'bra'); if (FT.Ljud) FT.Ljud.flagga(); }
    panel(); hud();
  }
}
function forsok(id, m, p) {
  if (MK.STAD[id].mal === m) { placera(id, p && p.x, p && p.y - 14); return; }
  toast(m === 'tavla' ? 'The board is for the tools. Rags belong somewhere else.' : 'The drum is for rags. The tools have their place on the wall.', 'onodig'); if (FT.Ljud) FT.Ljud.fel();
}
function stadNed(e) {
  if (e.pointerType === 'mouse' && e.button > 0) { if (e.button === 2) { stad.vald = null; stad.drag = null; } return; }      // höger knapp släpper det man håller i
  var p = varld(e), id = sakVid(p); stad.drag = null; if (!id) return;
  stad.drag = { id: id, x: p.x, y: p.y, px: p.px, py: p.py, ror: false, har: MK.STAD[id].mal === 'har' };
  try { $('mk-duk').setPointerCapture(e.pointerId); } catch (x) {}
}
function stadRor(e) {
  var d = stad.drag; if (!d || d.har) return; var p = varld(e);
  if (window.STYR.arDrag(p.px - d.px, p.py - d.py, e)) d.ror = true; d.x = p.x; d.y = p.y;
}
function stadUpp(e) {
  var p = varld(e), d = stad.drag, m; stad.drag = null;
  if (d) {
    if (d.har) { placera(d.id); return; }
    var namn = MK.STAD[d.id].namn;
    if (d.ror) { m = malVid(p, 26); if (m) forsok(d.id, m, p); else { stad.vald = d.id; toast('Where does ' + namn.charAt(0).toLowerCase() + namn.slice(1) + ' belong?', ''); } }
    else { stad.vald = d.id; toast(namn + '. Drag it to where it belongs, or tap the place.', ''); }
    return;
  }
  m = malVid(p, 8);
  if (m && stad.vald) forsok(stad.vald, m);
  else if (m) toast(m === 'tavla' ? 'The tool board. Every tool has its painted place, so that it shows when something is missing.' : 'The tin drum for rags. The lid should be on.', '');
  else stad.vald = null;
}

// ═════════ Ritning ═════════
function W(x, y) { return [(x - cam.x) * cam.z + cw / 2, (y - cam.y) * cam.z + ch / 2]; }
var L0 = { gnisselGlid: 0, gnisselVev: 0, knaster: 0.12, pysPack: 0, pysFlans: 0, knack: 0, pump: true, ventil: false, knarr: 0, koka: 0, fart: 0.8 };
function rita() {
  var d = $('mk-duk'), c = d.getContext('2d'), spel = lage === 'spel', stok = {}, pos = {}, id, puls = null;
  c.setTransform(dpr, 0, 0, dpr, 0, 0); c.fillStyle = '#120c06'; c.fillRect(0, 0, cw, ch);
  c.save(); c.translate(cw / 2, ch / 2); c.scale(cam.z, cam.z); c.translate(-cam.x, -cam.y); c.lineCap = 'round'; c.lineJoin = 'round';
  if (spel) stok = S.stok; else for (id in MK.STAD) if (!stad.klar[id]) stok[id] = true;
  for (id in stad.anim) pos[id] = animPos(id);
  if (stad.drag && stad.drag.ror) pos[stad.drag.id] = { x: stad.drag.x, y: stad.drag.y - 14, rot: 0, s: 1.25 };
  if (lage === 'stad') { id = stad.drag && stad.drag.ror ? stad.drag.id : stad.vald; if (id && MK.STAD[id].mal !== 'har') puls = ['tavla', 'tunna']; }
  RT.rita(c, { t: tid, fas: fas, L: MU._L || L0, st: spel ? S : {}, lage: lage, zon: zon, smuts: smuts, glans: glans, klar: stad.klar, stok: stok, pos: pos, vald: stad.vald, sand: stad.sand, kall: lage === 'stad', malPuls: puls });
  if (lage === 'lara' && !zon) for (var z in ZON) RT.zon(c, ZON[z], tid);
  c.restore();
  if (lage === 'lara' && !zon) etiketter(c);
}
function etiketter(c) {
  var lista = [['eld', 'The firebox', 150, 356], ['panna', 'The boiler', 300, 196], ['pump', 'The feed pump', 475, 386], ['cyl', 'The cylinder', 596, 246], ['glid', 'The crosshead', 790, 288], ['vev', 'The crank', 955, 250]];
  lista.forEach(function (e) {
    var p = W(e[2], e[3]); c.font = 'bold 13px Georgia, serif'; c.textAlign = 'center';
    var w = c.measureText(e[1]).width + 22, g = c.createLinearGradient(0, p[1] - 12, 0, p[1] + 9); g.addColorStop(0, '#f0d890'); g.addColorStop(0.5, '#cfa850'); g.addColorStop(1, '#8e6c2a');
    c.fillStyle = 'rgba(0,0,0,0.5)'; c.fillRect(p[0] - w / 2 + 2, p[1] - 10, w, 21); c.fillStyle = g; c.fillRect(p[0] - w / 2, p[1] - 12, w, 21); c.strokeStyle = '#3a2808'; c.lineWidth = 1; c.strokeRect(p[0] - w / 2 + 0.5, p[1] - 11.5, w - 1, 20);
    c.fillStyle = '#4a3610'; c.beginPath(); c.arc(p[0] - w / 2 + 5, p[1] - 1.5, 1.4, 0, 7); c.arc(p[0] + w / 2 - 5, p[1] - 1.5, 1.4, 0, 7); c.fill();
    c.fillStyle = '#2a1c06'; c.fillText(e[1], p[0], p[1] + 3);
  });
}
function traff(px, py) {
  var x = (px - cw / 2) / cam.z + cam.x, y = (py - ch / 2) / cam.z + cam.y, b = null, bA = 1e9;
  for (var z in ZON) { var r = ZON[z]; if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h && r.w * r.h < bA) { b = z; bA = r.w * r.h; } }
  return b;
}

MU.init = function () {
  var d = $('mk-duk'); if (!d) return;
  d.addEventListener('pointerdown', function (e) { if (lage === 'stad') stadNed(e); });
  d.addEventListener('pointermove', function (e) { if (lage === 'stad') stadRor(e); });
  d.addEventListener('pointercancel', function () { if (stad) stad.drag = null; });
  d.addEventListener('pointerup', function (e) {
    if (e.pointerType === 'mouse' && e.button > 0) { if (e.button === 2 && lage !== 'stad' && zon) tittaPa(null); return; }
    ljudStart();
    if (lage === 'stad') { if ($('mk-res').style.display === 'none') stadUpp(e); return; }
    if ($('mk-res').style.display !== 'none') return;
    var b = d.getBoundingClientRect(), z = traff(e.clientX - b.left, e.clientY - b.top);
    if (zon) { if (!z || z !== zon) tittaPa(null); return; }
    if (z) { tittaPa(z); if (FT.Ljud) FT.Ljud.klick(); }
  });
  $('mk-panel').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; ljudStart();
    if (b.dataset.mk === 'tillbaka') tittaPa(null);
    else if (b.dataset.mk === 'lara') { for (var aid in stad.anim) { stad.klar[aid] = true; stad.gjort.push(aid); } stad.anim = {}; stad.vald = null; stad.drag = null; lage = 'lara'; tittaPa(null); hud(); }
    else if (b.dataset.mk === 'stada') { lage = 'stad'; lyssnar = null; tittaPa(null); hud(); }
    else if (b.dataset.mk === 'start' && ov) { lage = 'spel'; S = MK.nytt({ niva: 0, seed: TEST ? 4242 : undefined, stad: stad.klar, ovning: true }); ovSagt = {}; tittaPa(null); toast(ov.startText, 'bra'); hud(); }
    else if (b.dataset.mk === 'start') { var sen = MK.stadSen(stad.klar); senastKlar = {}; for (var kid in stad.klar) senastKlar[kid] = true; lage = 'spel'; S = MK.nytt({ niva: FT.UI.niva(), seed: TEST ? 4242 : undefined, stad: stad.klar, sen: sen }); tittaPa(null); toast(sen ? MK.klocka(sen) + '. The Yberá casts off ' + (sen === 1 ? 'one minute' : sen + ' minutes') + ' after the others. Commodore Meza wants to be there while it is dark.' : '02.00. The fleet casts off from Humaitá. Commodore Meza wants to be there while it is dark.', 'bra'); hud(); }
    else if (b.dataset.prov) { var L = { fart: 0.8, pysPack: 0, pysFlans: 0, ventil: false, knaster: 0.12, koka: 0, gnisselGlid: 0, gnisselVev: 0, knack: 0, pump: true, knarr: 0 }, p = b.dataset.prov;
      if (p === 'torr_glid') L.gnisselGlid = 1; if (p === 'torr_vev') L.gnisselVev = 1; if (p === 'blot_ved') L.knaster = 1; if (p === 'lacka_pack') L.pysPack = 1; if (p === 'knack') L.knack = 1; if (p === 'pump') L.pump = false;
      lyssnar = { L: L, till: tid + 5 }; toast('Listen: ' + MK.FEL[p].ljud.toLowerCase() + '.', ''); }
    else if (b.dataset.atg) { if (MK.atgard(S, b.dataset.atg)) { if (FT.Ljud) FT.Ljud.klick(); panel(); var vant = setInterval(function () { if (!S) { clearInterval(vant); return; } if (!S.pagaende) { clearInterval(vant); panel(); } }, 250); } }
  });
  $('mk-res').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; $('mk-res').style.display = 'none'; if (b.dataset.mk === 'ovklar') lamnaOvning(MU._ovres); else if (b.dataset.mk === 'igen' && ov) MU.starta(klarCb, { ovning: ov }); else if (b.dataset.mk === 'igen') MU.starta(klarCb); else if (b.dataset.mk === 'del2') { ljudTyst(); S = null; FT.ResaUI.starta(); } else { ljudTyst(); S = null; FT.UI.tillKampanj(); } });
  $('mk-lt').onclick = function () { ljudtext = !ljudtext; panel(); hud(); };
  $('mk-ut').onclick = function () { if (ov) { lamnaOvning(null); return; } ljudTyst(); S = null; $('mk-res').style.display = 'none'; FT.UI.tillKampanj(); };
  // Vänster och höger pil går mellan maskinens delar, upp och ner mellan åtgärderna i panelen
  window.addEventListener('keydown', function (e) {
    var ST = window.STYR, r = ST.riktning(e), Z = ['eld', 'panna', 'pump', 'cyl', 'glid', 'vev']; if ($('s-maskin').style.display === 'none' || $('mk-res').style.display !== 'none' || lage === 'stad' || ST.pausad() || ST.skriver(e)) return;
    if (r === 'vanster' || r === 'hoger') { var i = Z.indexOf(zon); tittaPa(Z[i < 0 ? (r === 'hoger' ? 0 : 5) : (i + (r === 'hoger' ? 1 : 5)) % 6]); if (FT.Ljud) FT.Ljud.klick(); e.preventDefault(); }
    else if (e.key === 'Escape' && zon) { tittaPa(null); e.preventDefault(); }
  });
  window.STYR.skarm('s-maskin', { titel: 'The engine room', aktiv: function () { return $('mk-res').style.display === 'none'; }, stanna: function () { vila = true; ljudTyst(); }, fortsatt: function () { vila = false; senast = performance.now(); ljudStart(); }, lamna: function () { vila = false; $('mk-ut').click(); },
    rader: function () { return window.STYR.finger() ? ['Tap a part of the engine to take a closer look.', 'Then choose what to do in the panel.'] : ['Click a part of the engine, or move between the parts with the left and right arrows.', 'Up and down choose what to do, and Enter does it. The right mouse button shows the whole engine.']; } });
  window.addEventListener('resize', function () { if ($('s-maskin').style.display !== 'none') { storlek(); camMal = zon ? zonCam(ZON[zon]) : helCam(); } });
};
MU._test = { S: function () { return S; }, titta: tittaPa, rita: rita, steg: function (n, dt) { for (var i = 0; i < n; i++) MU.steg(dt); }, start: function () { if (lage === 'stad') $('mk-panel').querySelector('[data-mk=lara]').click(); $('mk-panel').querySelector('[data-mk=start]').click(); }, stad: function () { return stad; }, stada: function (ids) { (ids || Object.keys(MK.STAD)).forEach(function (id) { if (!stad.klar[id]) { stad.klar[id] = true; stad.gjort.push(id); stad.lektion = id; } }); panel(); hud(); }, glom: function () { senastKlar = null; }, lage: function () { return lage; }, kamera: function () { if (camMal) { cam.x = camMal.x; cam.y = camMal.y; cam.z = camMal.z; camMal = null; } } };
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', MU.init); else MU.init();
})();
