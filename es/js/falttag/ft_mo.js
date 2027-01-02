/* Fälttåget – momentskalet (ft_mo.js). Gemensam grund för krigets nyare moment:
   koleran, passagen vid Humaitá, kanoterna, festen som inte finns, sjukhuset i Piribebuy,
   samtalen (Mitre, freden, tältet) och ordern till den andra kolonnen.

   - FT.Mo.starta(spel, opt) laddar momentets filer vid behov och startar det ovanpå sidan.
     opt.klar(res) anropas när spelaren lämnar: res = { grad, data } eller null (avbrutet).
   - FT.Mo.scen(def, opt) är ett helskärmsmoment på en canvas med paus, hjälp, ljud,
     slutkort med betyg och teststeg (FT.Mo._test) när sidan körs med ?test=1.
   - FT.Mo.Ljud() är en liten synt (toner, brus och slingor), inga ljudfiler. */
(function () {
'use strict';
var FT = window.FT = window.FT || {}, Mo = FT.Mo = {}, ST = window.STYR;
var q = location.search, TEST = /[?&]test=1/.test(q);
Mo.TEST = TEST;
var BAS = (function () { var s = document.currentScript && document.currentScript.src; return s ? s.replace(/[^\/]*$/, '') : 'js/falttag/'; })();
var PRAT = ['ft_hjarna.js', 'ft_prat_data.js', 'ft_prat.js'];
Mo.FILER = { febrar: ['ft_febrar.js', 'ft_febrar_ui.js'], officer: ['ft_hjarna.js', 'ft_officer.js', 'ft_officer_ui.js'], mitre: PRAT, fred: PRAT, talt: PRAT, sandebud: PRAT, kolera: ['ft_kolera.js', 'ft_kolera_ui.js'], passagen: ['ft_passagen.js'],
  kanoter: ['ft_hjarna.js', 'ft_bord_logik.js', 'ft_bord_rit.js', 'ft_bord.js', 'ft_kanoter.js'], festen: ['ft_fest_logik.js', 'ft_festen.js'], sjukhuset: ['ft_sjukhus_manus.js', 'ft_sjukhus_figur.js', 'ft_sjukhus.js'],
  acosta: ['ft_stilla.js'], kejsaren: ['ft_stilla.js'], natten: ['ft_saga.js', 'ft_natten.js'], bron: ['ft_saga.js', 'ft_bron.js'], typen: ['ft_saga.js', 'ft_typen.js'], brevet: ['ft_saga.js', 'ft_brevet.js'], krut: ['ft_saga.js', 'ft_krut_logik.js', 'ft_krut.js'], cerrito: ['ft_cerrito_logik.js', 'ft_cerrito.js'], urquiza: ['ft_saga.js', 'ft_urquiza.js'], pampan: ['ft_saga.js', 'ft_pampan.js'], duellen: ['ft_saga.js', 'ft_duellen.js'], lappar: ['ft_saga.js', 'ft_lappar.js'], washington: ['ft_saga.js', 'ft_washington.js'], dolt: ['ft_tavlan.js'], chile: ['ft_saga.js', 'ft_hjarna.js', 'ft_febrar.js', 'ft_chile_manus.js', 'ft_chile_manus2.js', 'ft_chile_rit.js', 'ft_chile_rit2.js', 'ft_chile_order.js', 'ft_chile_lakare.js', 'ft_chile.js'] };
Mo.NAMN = { febrar: 'Las fiebres del campamento', officer: 'Órdenes para la otra columna', mitre: 'La conversación con Mitre', fred: 'La paz con la Argentina', talt: 'La conversación en la carpa', kolera: 'El cólera', passagen: 'El paso de Humaitá',
  kanoter: 'Las canoas contra los acorazados', festen: 'La fiesta que no existe', sjukhuset: 'El hospital de Piribebuy', acosta: 'Acosta Ñu', kejsaren: 'El emperador escucha', natten: 'La noche en el monte del Chaco', bron: 'El puente de Ytororó', typen: 'El tipo sospechoso del puerto', brevet: 'La carta a Caxias', krut: 'El polvorín de Tuyutí', cerrito: 'La incursión en Cerrito', urquiza: 'Urquiza en Entre Ríos', pampan: 'Bajar a la pampa', duellen: 'El duelo en el palacio', lappar: 'Los papelitos', washington: 'Washington 1878', dolt: 'El aula', sandebud: 'El enviado', chile: 'El viaje a Chile' };
Mo.spel = {};            // momentens startfunktioner, fylls av filerna: Mo.spel.kolera = function (opt) { … }
var laddade = {};
function laddaFil(f) {
  if (laddade[f]) return laddade[f];
  return laddade[f] = new Promise(function (ok, fel) { var s = document.createElement('script'); s.src = BAS + f; s.onload = ok; s.onerror = function () { delete laddade[f]; fel(new Error('No se pudo cargar ' + f)); }; document.head.appendChild(s); });
}
Mo.ladda = function (spel) { return (Mo.FILER[spel] || []).reduce(function (p, f) { return p.then(function () { return laddaFil(f); }); }, Promise.resolve()); };
Mo.finns = function (spel) { return !!Mo.FILER[spel]; };
// opt: { nod, fritt, klar(res), krig: { mot, tek, flag, sp } }
Mo.starta = function (spel, opt) {
  opt = opt || {};
  if (FT.Tal) FT.Tal.tyst();
  var vanta = document.createElement('div'); vanta.id = 'mo-vanta'; vanta.textContent = Mo.NAMN[spel] || ''; document.body.appendChild(vanta);
  return Mo.ladda(spel).then(function () { vanta.remove(); if (!Mo.spel[spel]) throw new Error('El episodio ' + spel + ' falta'); return Mo.spel[spel](opt); })
    .catch(function (e) {
      vanta.remove(); if (window.console) console.error(e);
      // dålig täckning eller en fil som saknas: säg det, och låt spelaren försöka igen
      var d = document.createElement('div'); d.id = 'mo-vanta'; d.setAttribute('role', 'alertdialog');
      d.innerHTML = '<div class="mo-kort" style="font-style:normal"><h2>' + U.esc(Mo.NAMN[spel] || 'El episodio') + '</h2><p>No se pudo cargar el episodio. Suele ser por mala conexión.</p><div class="mo-rad"><button class="mo-b gron" data-a="igen">Intentar de nuevo</button><button class="mo-b" data-a="bak">Volver</button></div></div>';
      document.body.appendChild(d);
      d.addEventListener('click', function (ev) { var b = ev.target.closest('button'); if (!b) return; d.remove(); if (b.getAttribute('data-a') === 'igen') Mo.starta(spel, opt); else if (opt.klar) opt.klar(null); });
    });
};

// ═════════ Små hjälpare ═════════
var U = Mo.U = {};
U.klam = function (v, a, b) { return v < a ? a : v > b ? b : v; };
U.lerp = function (a, b, t) { return a + (b - a) * t; };
U.mjuk = function (t) { t = U.klam(t, 0, 1); return t * t * (3 - 2 * t); };
U.rng = function (a) { a = a >>> 0; return function () { a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
U.esc = function (t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
U.avst = function (ax, ay, bx, by) { return Math.hypot(bx - ax, by - ay); };
U.rund = function (c, x, y, b, h, r) { r = Math.min(r, b / 2, h / 2); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + b, y, x + b, y + h, r); c.arcTo(x + b, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + b, y, r); c.closePath(); };
U.glod = function (c, x, y, r, farg, a) { var g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(' + farg + ',' + a + ')'); g.addColorStop(0.4, 'rgba(' + farg + ',' + a * 0.35 + ')'); g.addColorStop(1, 'rgba(' + farg + ',0)'); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); };
// text som bryts på bredden; returnerar höjden
U.text = function (c, s, x, y, bredd, rad) { var ord = String(s).split(' '), l = '', yy = y; for (var i = 0; i < ord.length; i++) { var p = l ? l + ' ' + ord[i] : ord[i]; if (l && c.measureText(p).width > bredd) { c.fillText(l, x, yy); l = ord[i]; yy += rad; } else l = p; } if (l) c.fillText(l, x, yy); return yy - y + rad; };
U.duk = function (b, h) { var d = document.createElement('canvas'); d.width = Math.max(1, Math.ceil(b)); d.height = Math.max(1, Math.ceil(h)); return d; };
// brusduk som går att lägga sida vid sida (papper, vatten, jord)
U.brus = function (n, fro, ljus, kontrast) { var d = U.duk(n, n), c = d.getContext('2d'), im = c.createImageData(n, n), r = U.rng(fro || 1); for (var i = 0; i < n * n; i++) { var v = (ljus == null ? 128 : ljus) + (r() - 0.5) * (kontrast == null ? 60 : kontrast); im.data[4 * i] = im.data[4 * i + 1] = im.data[4 * i + 2] = v; im.data[4 * i + 3] = 255; } c.putImageData(im, 0, 0); return d; };
function ljudPa() { try { return localStorage.getItem('falttag_resa_ljud') !== 'av'; } catch (e) { return true; } }

// ═════════ Ljud ═════════
// namn i momenten: [väv, styrka mot de gamla siffrorna, tak för diskanten]
var VAV = { regn: ['regn', 0.2, 11000], regn2: ['regnbas', 0.05], vind: ['vind', 0.16], natt: ['natt', 0.13], rum: ['rum', 0.08], sal: ['rum', 0.08], flod: ['flod', 0.17], hamn: ['flod', 0.13, 2600], back: ['back', 0.22, 4200], hav: ['hav', 0.24], eld: ['eld', 0.36], syrsor: ['syrsor', 0.12], bin: ['bin', 0.16], kedja: ['kedja', 0.16] };
Mo.Ljud = function () {
  var L = { pa: ljudPa() && !TEST }, ac = null, ut = null, brus = null, slingor = {};
  function start() {
    if (ac || !L.pa) return !!ac;
    try { ac = FT.Ljud && FT.Ljud.vack ? FT.Ljud.vack() : window.LJUD.ctx(); } catch (e) { ac = null; } if (!ac) return false;
    var n = ac.sampleRate * 2, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0), r = U.rng(31); for (var i = 0; i < n; i++) d[i] = r() * 2 - 1; brus = b;
    ut = ac.createGain(); ut.gain.value = 0.9; ut.connect(window.LJUD.ut(ac)); return true;
  }
  L.start = start; L.ac = function () { return ac; }; L.ut = function () { return ut; };
  L.ton = function (f0, f1, dur, typ, vol, t0, inn) { if (!start()) return; var o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + (t0 || 0); o.type = typ || 'sine'; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1 || f0), t + dur); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + (inn || 0.01)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.connect(g); g.connect(ut); o.start(t); o.stop(t + dur + 0.05); };
  L.brus = function (dur, frek, qv, vol, t0, typ) { if (!start()) return; var s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), t = ac.currentTime + (t0 || 0); s.buffer = brus; f.type = typ || 'bandpass'; f.frequency.value = frek; f.Q.value = qv || 1; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); s.connect(f); f.connect(g); g.connect(ut); s.start(t, Math.random() * 1.5, dur + 0.05); };
  // Miljöljud som går runt och vars styrka kan ändras medan de går. Namnet väljer väv i ljudverkstaden (js/ljudbas.js), med den
  // styrka som gör att gamla siffror i momenten fortfarande stämmer. Okända namn blir filtrerat brus som förr.
  L.slinga = function (namn, frek, qv, typ) {
    if (slingor[namn] || !start()) return; var v = VAV[namn];
    if (v) { var x = window.LJUD.vav(ac, v[0], ut, v[2]); x.k = v[1]; x.vav = true; slingor[namn] = x; return; }
    var s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = brus; s.loop = true; f.type = typ || 'bandpass'; f.frequency.value = frek; f.Q.value = qv || 0.7; g.gain.value = 0; s.connect(f); f.connect(g); g.connect(ut); s.start(0, Math.random()); slingor[namn] = { s: s, f: f, g: g, k: 1 };
  };
  L.styrka = function (namn, v, tid) { var x = slingor[namn]; if (x && ac) x.g.gain.setTargetAtTime(v * x.k, ac.currentTime, tid || 0.3); };
  L.frek = function (namn, f, tid) { var x = slingor[namn]; if (x && ac) x.f.frequency.setTargetAtTime(x.vav ? f * 4.2 : f, ac.currentTime, tid || 0.3); };
  function slag(namn, vol, t0) { if (start()) window.LJUD.slag(ac, window.LJUD.en(namn), Math.min(1, vol), { dit: ut, t0: t0 }); }
  L.slag = slag;
  L.kanon = function (v, t0) { slag('kanon', 0.34 * (v == null ? 1 : v), t0); };
  L.fjarran = function (v) { slag('fjarran', 0.34 * (v || 1)); };
  L.klang = function (v) { slag('klang', 0.17 * (v || 1)); };
  L.plask = function (v) { slag('plask', 0.26 * (v || 1)); };
  L.klick = function () { L.ton(660, 520, 0.05, 'triangle', 0.07); };
  L.bra = function () { [523, 659, 784].forEach(function (f, i) { L.ton(f, f, 0.18, 'triangle', 0.1, i * 0.1); }); };
  L.illa = function () { L.ton(200, 120, 0.25, 'square', 0.05); };
  L.tyst = function (v) { L.pa = !v; if (ut && ac) ut.gain.setTargetAtTime(v ? 0 : 0.9, ac.currentTime, 0.05); if (!v) start(); };
  L.stang = function () { if (!ac) return; try { ut.gain.setTargetAtTime(0, ac.currentTime, 0.12); var sl = slingor, u = ut; setTimeout(function () { try { for (var k in sl) sl[k].s.stop(); u.disconnect(); } catch (e) {} }, 600); } catch (e) {} slingor = {}; ac = null; ut = null; };
  return L;
};

// ═════════ Stilar ═════════
(function () {
  var s = document.createElement('style');
  s.textContent = '#mo,#mo-vanta{position:fixed;inset:0;z-index:99960;background:#0d0b08;overflow:hidden;user-select:none;-webkit-user-select:none;touch-action:none;font-family:Georgia,"Times New Roman",serif;color:#eadfc4}' +
    '#mo-vanta{display:flex;align-items:center;justify-content:center;font-size:20px;color:#c9b98e;font-style:italic}' +
    '#mo canvas.mo-duk{position:absolute;inset:0;width:100%;height:100%;display:block}' +
    '.mo-topp{position:absolute;left:0;right:0;top:0;display:flex;align-items:center;gap:10px;padding:max(6px,env(safe-area-inset-top)) max(10px,env(safe-area-inset-right)) 6px max(10px,env(safe-area-inset-left));background:linear-gradient(rgba(13,10,6,.86),rgba(13,10,6,0));pointer-events:none;font-size:14.5px;z-index:3}' +
    '.mo-topp b{color:#f0d48a;font-weight:normal;font-size:15.5px;white-space:nowrap}.mo-topp span{color:#e3d6b4;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1;min-width:0}' +
    '.mo-topp button{pointer-events:auto;background:rgba(20,15,9,.78);color:#eadfc4;border:1px solid rgba(234,223,196,.34);border-radius:8px;font-size:17px;min-width:44px;min-height:40px;font-family:inherit}' +
    '.mo-under{position:absolute;left:0;right:0;bottom:0;padding:8px max(10px,env(safe-area-inset-right)) max(10px,env(safe-area-inset-bottom)) max(10px,env(safe-area-inset-left));z-index:3;pointer-events:none}.mo-under>*{pointer-events:auto}' +
    '.mo-lager{position:absolute;inset:0;z-index:6;display:flex;align-items:center;justify-content:center;background:rgba(8,6,4,.78);padding:16px;overflow-y:auto;touch-action:pan-y}' +
    '.mo-kort{max-width:560px;width:100%;background:linear-gradient(#3a2c18,#231a0e);border:1px solid #8a7444;border-radius:12px;padding:18px 20px 16px;box-shadow:0 12px 40px rgba(0,0,0,.6);max-height:calc(100% - 8px);overflow-y:auto;box-sizing:border-box}' +
    '.mo-kort h2{margin:0 0 4px;color:#f0d48a;font-size:23px;font-weight:normal}.mo-kort .mo-ettik{font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#c9744a;margin-bottom:2px}' +
    '.mo-kort p{margin:9px 0;line-height:1.5;font-size:16px}.mo-kort ul{margin:8px 0;padding-left:20px;line-height:1.5;font-size:15.5px}.mo-kort li{margin:4px 0}' +
    '.mo-kort .mo-rad{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}.mo-kort .mo-rad button{flex:1 1 auto}' +
    // Ett kort som är högre än skärmen rullar, men knapparna står alltid kvar i nederkanten. Annars syns det inte hur man börjar.
    '.mo-kort>.mo-rad{position:sticky;bottom:-16px;z-index:1;margin:14px -20px -16px;padding:10px 20px 16px;background:linear-gradient(rgba(35,26,14,0),#231a0e 12px)}' +
    '.mo-b{background:linear-gradient(#6b5330,#4a3a20);color:#f6ead0;border:1px solid #a58a52;border-radius:8px;padding:11px 16px;font-size:16.5px;font-family:inherit;min-height:44px;cursor:pointer}.mo-b.gron{background:linear-gradient(#4f7a3c,#345527);border-color:#8fbf73}.mo-b.liten{padding:7px 12px;font-size:14.5px;min-height:38px}.mo-b:disabled{opacity:.45;cursor:default}' +
    '.mo-b:focus-visible,.mo-topp button:focus-visible{outline:2px solid #f3cf8a;outline-offset:2px}' +
    '.mo-medalj{display:inline-block;padding:3px 12px;border-radius:14px;font-size:15px;margin:4px 0 2px;border:1px solid}.mo-medalj.lysande{background:#6a5312;border-color:#f0d48a;color:#fff2c4}.mo-medalj.seger{background:#2f5a2a;border-color:#9fd08a;color:#e6f6da}.mo-medalj.taktisk{background:#3d4a5c;border-color:#a9bdd6;color:#e3ecf7}.mo-medalj.nederlag{background:#5c2620;border-color:#d99a8c;color:#f7dfda}' +
    '.mo-toast{position:absolute;left:50%;top:max(58px,calc(env(safe-area-inset-top) + 52px));transform:translateX(-50%);background:rgba(20,15,9,.9);border:1px solid #8a7444;border-radius:8px;padding:8px 14px;font-size:15.5px;z-index:4;max-width:min(92%,560px);text-align:center;pointer-events:none;transition:opacity .4s;line-height:1.4}' +
    '.mo-vrid{position:absolute;left:50%;bottom:max(8px,env(safe-area-inset-bottom));transform:translateX(-50%);font-size:12.5px;color:#b9a87e;font-style:italic;z-index:2;pointer-events:none;white-space:nowrap;left:12px;right:auto;transform:none;max-width:45vw;text-align:left}' +
    '#mo.mo-blad{overflow-y:auto;touch-action:pan-y;user-select:text;-webkit-user-select:text;background:radial-gradient(ellipse at top,#3a2c18,#17130d 70%)}' +
    '.mo-bladtopp{position:sticky;top:0;z-index:5;display:flex;align-items:center;gap:10px;padding:max(8px,env(safe-area-inset-top)) max(12px,env(safe-area-inset-right)) 8px max(12px,env(safe-area-inset-left));background:#1c140a;border-bottom:1px solid #6b5330}.mo-bladtopp b{flex:1;color:#f0d48a;font-weight:normal;font-size:17px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
    '.mo-bladinne{max-width:760px;margin:0 auto;padding:14px max(14px,env(safe-area-inset-right)) max(40px,calc(env(safe-area-inset-bottom) + 28px)) max(14px,env(safe-area-inset-left));font-size:16px;line-height:1.5}' +
    '.mo-bladinne h2{color:#f0d48a;font-weight:normal;font-size:22px;margin:16px 0 4px}.mo-bladinne h3{color:#e9cf8e;font-weight:normal;font-size:17px;margin:16px 0 4px;letter-spacing:.02em}.mo-bladinne p{margin:8px 0}' +
    '.mo-ruta{background:rgba(60,44,22,.55);border:1px solid #6b5330;border-radius:10px;padding:10px 14px;margin:10px 0}.mo-ruta ul{margin:6px 0;padding-left:20px}.mo-ruta li{margin:3px 0}' +
    '.mo-falt{width:100%;box-sizing:border-box;background:#1e1810;color:#f3e6c4;border:1px solid #8a7444;border-radius:8px;padding:10px;font-size:16px;font-family:inherit;line-height:1.45;resize:vertical}.mo-falt:focus{outline:2px solid #f3cf8a}' +
    '.mo-liten{font-size:13.5px;color:#c9b98e;font-style:italic}.mo-kn{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}.mo-val{display:block;width:100%;text-align:left;margin:8px 0 0}.mo-val small{display:block;color:#d9c9a0;font-size:13.5px;font-style:italic;margin-top:3px}' +
    '@media (prefers-reduced-motion:reduce){.mo-toast{transition:none}}';
  document.head.appendChild(s);
})();

// ═════════ Ett blad ovanpå sidan (samtal, order): rullbar helskärm med rubrik och stängknapp ═════════
Mo.blad = function (titel, opt) {
  opt = opt || {};
  var gammal = document.getElementById('mo'); if (gammal) gammal.remove();
  var el = document.createElement('div'); el.id = 'mo'; el.className = 'mo-blad' + (opt.klass ? ' ' + opt.klass : ''); el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', titel);
  el.innerHTML = '<div class="mo-bladtopp"><b></b><button class="mo-b liten" data-mo="ljud" aria-label="Activar o quitar el sonido"></button><button class="mo-b liten" data-mo="stang">' + U.esc(opt.stangText || 'Salir') + '</button></div><div class="mo-bladinne"></div>';
  el.querySelector('b').textContent = titel; document.body.appendChild(el);
  var B = { el: el, inne: el.querySelector('.mo-bladinne'), stangd: false, ljud: Mo.Ljud() }, lk = el.querySelector('[data-mo=ljud]');
  function ljudKn() { lk.textContent = B.ljud.pa ? '🔊' : '🔇'; } ljudKn();
  lk.addEventListener('click', function () { B.ljud.tyst(B.ljud.pa); try { localStorage.setItem('falttag_resa_ljud', B.ljud.pa ? 'pa' : 'av'); } catch (e) {} ljudKn(); if (opt.ljudBytt) opt.ljudBytt(B.ljud.pa); });
  // Siffrorna väljer svar, pilarna går mellan knapparna och rullar texten, Escape pausar
  function tang(ev) {
    if (B.stangd) return; if (ST.pausad() || ST.skriver(ev) && ev.key !== 'Escape') return; var r = ST.riktning(ev), L = [].filter.call(el.querySelectorAll('.styr-lista'), function (e) { return e.getClientRects().length; }).pop();
    if (ev.key === 'Escape') ST.paus({ titel: titel, rader: [ST.finger() ? 'Toca lo que quieras decir o hacer.' : 'Los números o el ratón eligen. Las flechas pasan de una opción a otra y desplazan el texto; Enter la pulsa.'], lamna: function () { el.querySelector('[data-mo=stang]').click(); }, lamnaText: opt.stangText || 'Salir' });
    else if (!(L && /^[1-9]$/.test(ev.key) && ST.valj(ev, L)) && !(r && ST.vandra(ev, B.inne))) return;
    ev.preventDefault(); ev.stopPropagation();
  }
  addEventListener('keydown', tang, true);
  B.stang = function () { if (B.stangd) return; B.stangd = true; removeEventListener('keydown', tang, true); B.ljud.stang(); el.remove(); };
  el.querySelector('[data-mo=stang]').addEventListener('click', function () { if (opt.lamna) opt.lamna(); else B.stang(); });
  return B;
};
var UPPGRAD = { lysande: 'La misión salió bien', seger: 'La misión salió bien', taktisk: 'Salió bien, pero costó caro', nederlag: 'La misión fracasó' };
var GRAD = { lysande: 'Victoria brillante', seger: 'Victoria', taktisk: 'Victoria táctica', nederlag: 'Derrota' }, RANG = { nederlag: 0, taktisk: 1, seger: 2, lysande: 3 };
Mo.GRAD = GRAD; Mo.RANG = RANG;
Mo.marg = function (krig, vem) { var e = krig && krig.elit; if (!e) return 1; return 1 + 0.08 * (((e.niva || {})[vem] || 1) - 1) - (e.skadad ? 0.12 : 0); };
Mo.harSak = function (krig, sak) { return !!(krig && krig.elit && krig.elit.saker && krig.elit.saker.indexOf(sak) >= 0); };
Mo.las = function (text, opt) { if (FT.Tal && FT.Tal.sagText && !TEST) FT.Tal.sagText(text, opt); };
// Läs upp flera stycken i följd. Det som redan läses avbryts, så att rösten aldrig hamnar efter texten.
Mo.lasFlera = function (texter) { if (!FT.Tal || !FT.Tal.sagFlera || TEST) return; FT.Tal.sagFlera(texter); };
Mo.lugnt = function () { return TEST || !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); };

// ═════════ Helskärmsmoment på canvas ═════════
// def: { id, titel, intro: [stycken], hjalp: [punkter], init(M), steg(M, dt), rita(M, c), ner/dra/upp(M, p), hoger(M, p, ner), tangent(M, k, ner, ev), storlek(M), liggande: bool, sikte: bool }
// Styrningen är lika i alla moment (js/styr.js): ner/dra/upp är fingret eller vänster musknapp, hoger är höger musknapp. Pilarna
// och W A S D kommer båda som ArrowLeft … i tangent(). En hjälppunkt som skiljer sig skrivs { finger: '…', mus: '…' }.
// sikte: momentet har ett hårkors. Det följer musen utan att man trycker, pilarna flyttar det, och mellanslag är vänster knapp.
Mo.scen = function (def, opt) {
  opt = opt || {};
  var gammal = document.getElementById('mo'); if (gammal) gammal.remove();
  var el = document.createElement('div'); el.id = 'mo'; el.setAttribute('role', 'application'); el.setAttribute('aria-label', def.titel);
  el.innerHTML = '<canvas class="mo-duk"></canvas><div class="mo-topp"><b></b><span></span><button data-mo="ljud" aria-label="Sonido"></button><button data-mo="paus" aria-label="Pausa y ayuda">☰</button></div><div class="mo-under"></div>' + (def.liggande ? '<div class="mo-vrid">Gira el teléfono para ver más grande</div>' : '');
  document.body.appendChild(el);
  var cv = el.querySelector('canvas'), c = cv.getContext('2d'), under = el.querySelector('.mo-under'), status = el.querySelector('.mo-topp span'), raf = 0, sist = 0, stangd = false, lager = null, toastEl = null, toastT = 0, bast = null, forsok = 0, fors = 0;
  el.querySelector('.mo-topp b').textContent = def.titel;
  var M = { el: el, cv: cv, c: c, B: 0, H: 0, dpr: 1, t: 0, paus: true, test: TEST, opt: opt, krig: opt.krig || {}, under: under, ljud: Mo.Ljud(), rnd: U.rng(TEST ? 4242 : (Date.now() & 0xffffff)), slut: false, tangenter: {} };
  function matt() { M.B = el.clientWidth || innerWidth; M.H = el.clientHeight || innerHeight; M.dpr = Math.min(2, window.devicePixelRatio || 1); cv.width = Math.round(M.B * M.dpr); cv.height = Math.round(M.H * M.dpr); M.portratt = M.H > M.B; var v = el.querySelector('.mo-vrid'); if (v) v.style.display = M.portratt ? '' : 'none'; if (def.storlek) def.storlek(M); }
  M.status = function (t) { if (status.textContent !== t) status.textContent = t; };
  M.toast = function (t, tid) { if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'mo-toast'; toastEl.setAttribute('aria-live', 'polite'); el.appendChild(toastEl); } toastEl.textContent = t; toastEl.style.opacity = 1; toastT = tid || 3.2; Mo.las(t); };
  var lastaStycken = {};
  M.dom = function (html) {
    under.innerHTML = html || '';
    var nu = {}, nya = []; Array.prototype.forEach.call(under.querySelectorAll('.sg-text p'), function (p) { var t = p.textContent; nu[t] = 1; if (!lastaStycken[t] && !p.classList.contains('sg-gammal')) nya.push(t); });
    lastaStycken = nu; if (nya.length) Mo.lasFlera(nya);
  };
  function ljudKnapp() { var b = el.querySelector('[data-mo=ljud]'); b.textContent = M.ljud.pa ? '🔊' : '🔇'; }
  function stangLager() { if (lager) { lager.remove(); lager = null; } }
  // ett kort ovanpå spelet. knappar: [[text, fn, klass]]
  M.kort = function (html, knappar, etikett) {
    stangLager(); M.paus = true;
    lager = document.createElement('div'); lager.className = 'mo-lager';
    lager.innerHTML = '<div class="mo-kort" role="dialog" aria-modal="true">' + (etikett ? '<div class="mo-ettik">' + U.esc(etikett) + '</div>' : '') + html + '<div class="mo-rad">' + knappar.map(function (k, i) { return '<button class="mo-b ' + (k[2] || '') + '" data-i="' + i + '">' + U.esc(k[0]) + '</button>'; }).join('') + '</div></div>';
    el.appendChild(lager);
    lager.addEventListener('click', function (ev) { var b = ev.target.closest('button[data-i]'); if (!b) return; ev.stopPropagation(); M.ljud.start(); M.ljud.klick(); var k = knappar[+b.getAttribute('data-i')]; if (k[1]) k[1](); });
    var f = lager.querySelector('button'); if (f && !TEST) try { f.focus({ preventScroll: true }); } catch (e) {}
    return lager;
  };
  M.fortsatt = function () { stangLager(); M.paus = false; sist = 0; };
  function hjalpHtml() { return (def.hjalp && def.hjalp.length ? '<ul>' + (ST.sort === 'pad' ? ST.padRader() : []).concat(def.hjalp).map(function (h) { return '<li>' + (typeof h === 'object' ? ST.text(h) : h) + '</li>'; }).join('') + '</ul>' : ''); }
  function intro() {
    if (FT.Tal && !TEST) { var inl = (def.intro || []).map(function (x, i) { return 'inl_' + def.id + '_' + (i + 1); }).filter(FT.Tal.finnsNu); if (inl.length) FT.Tal.foljd(inl); else if (FT.Tal.sagText) (def.intro || []).forEach(function (x) { FT.Tal.sagText(x); }); }
    M.kort('<h2>' + U.esc(def.titel) + '</h2>' + (def.intro || []).map(function (s) { return '<p>' + U.esc(s) + '</p>'; }).join('') + hjalpHtml(), [['Empezar ›', function () { if (FT.Tal) FT.Tal.tyst(); M.fortsatt(); if (def.borja) def.borja(M); }, 'gron']].concat(opt.fritt || !opt.klar ? [] : []), opt.etikett || '');
  }
  function pausa() {
    if (M.slut || lager) return;
    M.kort('<h2>Pausa</h2>' + hjalpHtml(), [['Sigue.', M.fortsatt, 'gron'], ['Controles', function () { ST.sida(function () { var l = document.getElementById('styr-lager'); if (l) l.remove(); }); }], ['Empezar de nuevo', function () { borjaOm(); }], ['Salir', function () { lamna(); }]]);
  }
  function borjaOm() { stangLager(); forsok++; M.forsok = forsok; M.t = 0; M.slut = false; M.dom(''); M.status(''); def.init(M); M.fortsatt(); if (def.borja) def.borja(M); }      // den som gör om slipper läsa kortet en gång till: det står i pausen
  function lamna() { stang(); if (bast) bast.fors = fors; if (opt.klar) opt.klar(bast || (fors ? { grad: null, fors: fors } : null)); }
  // Slutkortet. res: { grad, rubrik, rader: [text], data, igen: bool, knapp, tyst: bool (betyget räknas men visas inte, och ingen fanfar) }
  M.klar = function (res) {
    if (M.slut) return; M.slut = true; M.paus = true;
    if (res.grad === 'nederlag') fors++;
    // ett uppdrag får göras om, men då blir det som bäst "lyckat, men dyrt"
    if (opt.uppdrag && forsok > 0 && res.grad && RANG[res.grad] > RANG.taktisk) { res.grad = 'taktisk'; res.rader = (res.rader || []).concat(['Tuvieron que intentarlo otra vez, y eso desgasta: salió bien, pero costó caro.']); }
    if (res.grad && (!bast || RANG[res.grad] > RANG[bast.grad])) bast = { grad: res.grad, data: res.data || null };
    else if (!res.grad && !bast) bast = { grad: null, data: res.data || null };
    if (res.grad && M.ljud.pa && !res.tyst) { if (RANG[res.grad] >= 2) M.ljud.bra(); }
    var kn = [[res.knapp || (opt.fritt ? 'Listo' : 'Volver a la guerra ›'), lamna, 'gron']];
    if (res.igen !== false && def.igen !== false) kn.push([opt.uppdrag && !forsok && res.grad !== 'taktisk' && res.grad !== 'nederlag' ? 'Intentar de nuevo' : opt.uppdrag ? 'Repetir (como mucho saldrá bien, pero costará caro)' : 'Intentar de nuevo', borjaOm]);
    setTimeout(function () {
      if (stangd) return;
      if (!res.tyst) Mo.lasFlera(res.rader || []);
      M.kort('<h2>' + U.esc(res.rubrik || def.titel) + '</h2>' + (res.grad && !res.tyst ? '<div class="mo-medalj ' + res.grad + '">' + (opt.uppdrag ? UPPGRAD[res.grad] : GRAD[res.grad]) + '</div>' : '') + (res.rader || []).map(function (r) { return '<p>' + U.esc(r) + '</p>'; }).join('') +
        (bast && res.grad && bast.grad !== res.grad ? '<p style="font-style:italic;color:#c9b98e">Cuenta tu mejor intento: ' + (opt.uppdrag ? UPPGRAD : GRAD)[bast.grad].toLowerCase() + '.</p>' : ''), kn, opt.fritt ? 'Juego libre' : '');
    }, TEST ? 0 : (res.vanta == null ? 900 : res.vanta));
  };
  function stang() { if (stangd) return; stangd = true; cancelAnimationFrame(raf); removeEventListener('resize', matt); removeEventListener('keydown', tned, true); removeEventListener('keyup', tupp, true); document.removeEventListener('visibilitychange', syns); if (def.stang) def.stang(M); M.ljud.stang(); el.remove(); if (Mo._test && Mo._test.M === M) Mo._test = null; }
  M.stang = stang;
  function pos(ev) { var r = cv.getBoundingClientRect(); return { x: ev.clientX - r.left, y: ev.clientY - r.top, id: ev.pointerId, typ: ev.pointerType }; }
  var hogerNer = false;
  cv.addEventListener('pointerdown', function (ev) {
    M.ljud.start(); if (M.paus || M.slut) return; try { cv.setPointerCapture(ev.pointerId); } catch (e) {} ev.preventDefault(); sikta(ev);
    if (ev.pointerType === 'mouse' && ev.button === 2) { hogerNer = true; if (def.hoger) def.hoger(M, pos(ev), true); return; } if (ev.pointerType === 'mouse' && ev.button !== 0) return;
    if (def.ner) def.ner(M, pos(ev));
  });
  cv.addEventListener('pointermove', function (ev) {
    if (M.paus || M.slut) return; sikta(ev);
    // två musknappar samtidigt: webbläsaren skickar den andra som en rörelse
    if (ev.pointerType === 'mouse' && ev.button === 2) { var h = !!(ev.buttons & 2); if (h !== hogerNer) { hogerNer = h; if (def.hoger) def.hoger(M, pos(ev), h); } return; }
    if (ev.pointerType === 'mouse' && ev.button === 0) { if (ev.buttons & 1) { if (def.ner) def.ner(M, pos(ev)); } else if (def.upp) def.upp(M, pos(ev)); return; }
    if (def.dra) def.dra(M, pos(ev), ev.pointerType === 'mouse' ? (ev.buttons & 1) > 0 : true);
  });
  function slapp(ev) { if (ev.pointerType === 'mouse' && ev.button === 2) { hogerNer = false; if (def.hoger) def.hoger(M, pos(ev), false); if (!(ev.buttons & 1)) return; return; } if (def.upp) def.upp(M, pos(ev)); }
  // Hårkorset: musen flyttar det utan att man trycker. Fingret pekar själv, så då syns det inte.
  var SI = M.sikte = def.sikte ? { x: 0, y: 0, syns: false, satt: false } : null;
  function sikta(ev) { if (!SI) return; if (ev.pointerType !== 'mouse') { SI.syns = false; cv.style.cursor = ''; return; } var p = pos(ev); SI.x = p.x; SI.y = p.y; SI.syns = SI.satt = true; cv.style.cursor = 'none'; }
  function siktSteg(dt) { if (!SI || M.paus || M.slut || !(ST.ner.x || ST.ner.y)) return; if (!SI.satt) { SI.x = M.B / 2; SI.y = M.H * 0.5; SI.satt = true; } SI.syns = true; cv.style.cursor = 'none'; var f = Math.min(M.B, M.H * 1.6) * 0.62 * ST.val.sikta * dt; SI.x = U.klam(SI.x + ST.ner.x * f, 8, M.B - 8); SI.y = U.klam(SI.y + ST.ner.y * f, 8, M.H - 8); if (def.dra) def.dra(M, { x: SI.x, y: SI.y, id: 0, typ: 'tangent' }, !!M.tangenter[' ']); }
  function ritaSikte() {
    if (!SI || !SI.syns || M.paus || M.slut) return; var r = 15; c.save(); c.translate(SI.x, SI.y); c.lineCap = 'round';
    for (var v = 0; v < 2; v++) { c.strokeStyle = v ? '#ffe9b0' : 'rgba(0,0,0,.7)'; c.lineWidth = v ? 1.8 : 4.2; c.beginPath(); c.arc(0, 0, r, 0, 7); for (var i = 0; i < 4; i++) { var a = i * Math.PI / 2; c.moveTo(Math.cos(a) * (r - 5), Math.sin(a) * (r - 5)); c.lineTo(Math.cos(a) * (r + 7), Math.sin(a) * (r + 7)); } c.stroke(); }
    c.fillStyle = '#ffe9b0'; c.beginPath(); c.arc(0, 0, 1.8, 0, 7); c.fill(); c.restore();
  }
  cv.addEventListener('pointerup', slapp); cv.addEventListener('pointercancel', slapp);
  cv.addEventListener('contextmenu', function (ev) { ev.preventDefault(); });
  function tned(ev) {
    if (stangd) return;
    if (ST.pausad()) return;
    if (ev.key === 'Escape') { if (lager && M.paus && !M.slut && M.t > 0) M.fortsatt(); else pausa(); ev.preventDefault(); return; }
    if (lager) { if (ev.key !== 'Tab' && ST.valj(ev, lager)) ev.preventDefault(); return; }
    if (M.slut) return;
    if (ST.skriver(ev)) return;
    // knapparna under bilden: pilarna markerar, siffrorna väljer, Enter trycker. Moment som styrs med pilarna har def.pilar.
    if (!(typeof def.pilar === 'function' ? def.pilar(M) : def.pilar) && !def.sikte && ev.key !== 'Tab' && under.firstChild && under.getClientRects().length && ST.valj(ev, under, { slappMellanslag: true })) { ev.preventDefault(); ev.stopPropagation(); return; }
    // egna paneler (data-pilar): pilarna går till den närmaste knappen
    if (!(typeof def.pilar === 'function' ? def.pilar(M) : def.pilar) && !def.sikte) { var pan = [].filter.call(el.querySelectorAll('[data-pilar]'), function (e) { return e.getClientRects().length; }).pop(); if (pan && ST.vandra(ev, pan)) { ev.preventDefault(); ev.stopPropagation(); return; } }
    var k = tangNamn(ev); if (M.tangenter[k]) { ev.preventDefault(); return; } M.tangenter[k] = true;
    if (k === ' ' && SI) { if (!SI.satt) { SI.x = M.B / 2; SI.y = M.H * 0.5; SI.satt = true; } SI.syns = true; if (def.ner) def.ner(M, { x: SI.x, y: SI.y, id: 0, typ: 'tangent' }); ev.preventDefault(); return; }
    if (k === 'Enter' && !ev.repeat && ev.target && ev.target.tagName === 'BUTTON') return;
    if (def.tangent) def.tangent(M, k, true, ev); if (/^(Arrow| $)/.test(k) || ev.key === ' ') ev.preventDefault();
  }
  // W A S D är alltid samma sak som pilarna
  var PILNAMN = { ArrowUp: 'upp', ArrowDown: 'ner', ArrowLeft: 'vanster', ArrowRight: 'hoger' };
  function tangNamn(ev) { var r = ST.riktning(ev); if (r) for (var n in PILNAMN) if (PILNAMN[n] === r) return n; return ev.key.length === 1 ? ev.key.toLowerCase() : ev.key; }
  function tupp(ev) { var k = tangNamn(ev); if (k === ' ' && SI && M.tangenter[' '] && !lager && def.upp) def.upp(M, { x: SI.x, y: SI.y, id: 0, typ: 'tangent' }); delete M.tangenter[k]; if (!stangd && def.tangent && !lager) def.tangent(M, k, false, ev); }
  function syns() { if (document.hidden && !M.paus) pausa(); }
  addEventListener('resize', matt); addEventListener('keydown', tned, true); addEventListener('keyup', tupp, true); document.addEventListener('visibilitychange', syns);
  el.querySelector('.mo-topp').addEventListener('click', function (ev) {
    var b = ev.target.closest('button'); if (!b) return; var a = b.getAttribute('data-mo'); M.ljud.start();
    if (a === 'paus') pausa(); else if (a === 'ljud') { M.ljud.tyst(M.ljud.pa); try { localStorage.setItem('falttag_resa_ljud', M.ljud.pa ? 'pa' : 'av'); } catch (e) {} ljudKnapp(); }
  });
  function bild() { c.setTransform(M.dpr, 0, 0, M.dpr, 0, 0); def.rita(M, c); if (SI) { c.setTransform(M.dpr, 0, 0, M.dpr, 0, 0); ritaSikte(); } }
  function ett(dt) { siktSteg(dt); if (!M.paus && !M.slut) { M.t += dt; def.steg(M, dt); } else if (M.slut && def.efterSteg) def.efterSteg(M, dt); if (toastT > 0) { toastT -= dt; if (toastT <= 0 && toastEl) toastEl.style.opacity = 0; } }
  function ram(ts) { if (stangd) return; raf = requestAnimationFrame(ram); var dt = sist ? Math.min(0.1, (ts - sist) / 1000) : 0.016; sist = ts; while (dt > 0.0001) { var d = Math.min(1 / 30, dt); ett(d); dt -= d; } bild(); }
  ljudKnapp(); matt(); def.init(M);
  if (def.direkt) { M.fortsatt(); if (def.borja) def.borja(M); } else intro();      // def.direkt: en fortsättning utan inledningskort (resan till Chile)
  if (TEST) { Mo._test = { M: M, steg: function (n, dt) { for (var i = 0; i < (n || 1); i++) ett(dt || 1 / 30); bild(); }, bild: bild, borja: function () { M.fortsatt(); if (def.borja) def.borja(M); }, ner: function (x, y) { if (def.ner) def.ner(M, { x: x, y: y, id: 1, typ: 'mouse' }); }, dra: function (x, y) { if (def.dra) def.dra(M, { x: x, y: y, id: 1, typ: 'mouse' }, true); }, upp: function (x, y) { if (def.upp) def.upp(M, { x: x, y: y, id: 1, typ: 'mouse' }); }, tangent: function (k, ner) { if (ner) M.tangenter[k] = true; else delete M.tangenter[k]; if (def.tangent) def.tangent(M, k, ner, {}); }, bast: function () { return bast; } }; bild(); }
  else raf = requestAnimationFrame(ram);
  return M;
};
})();
