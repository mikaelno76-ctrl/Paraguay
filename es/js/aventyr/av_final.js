/* Åskstenen – moment 5: närstriden vid altaret. Samma stridskod och samma skal som i arkaden (arkad_lage.js).
   De sista jägarna, conquistadorerna och El Pombero, som till slut byter bort åskstenen mot Takedas sake.

   Skaparens idé (december 2026): striden spelas inte som om den händer. Samma natt sitter de sex vid en
   lägereld, och spelaren väljer vem som får berätta hur de fick stenen. Striden är berättarens skryt, och
   efteråt säger de andra vad de tycker om saken. Elden målas av av_eld.js, och orden står i av_manus.js
   (MANUS.eld). Ramen gäller uppdraget Åskstenen. Fri närstrid (o.strid) och arkaden är som förut.
   Medan striden pågår står EliteMelee.lagereld = berättaren, så att stridskoden vet om ramen
   (elite_melee_villalba.js: Rojas avbryter Villalba vid El Pombero). */
(function () {
'use strict';
var AV = window.AV, M = AV.MOMENT.final = { id: 'final', egenBild: true }, vald = 'rojas';
var KAMPAR = [['rojas', 'Rojas', 'Espada larga, paciencia corta'], ['bloom', 'Bloom', 'Primero pega, después piensa'], ['gomez', 'Gómez', 'Médica. Sabe dónde duele'], ['villalba', 'Villalba', 'Pequeña, rápida y temible'], ['arandu', 'Arandú', 'Los espíritus están de su lado'], ['takeda', 'Takeda', 'Samurái en el continente equivocado']];
function stang() { var A = window.Arkad; A.playing = false; var EM = window.EliteMelee; EM.active = false; EM.lagereld = null; EM._eld = null; rutaAv(); radAv(); if (EM.animId) { cancelAnimationFrame(EM.animId); EM.animId = null; } ['melee-ui', 'ark-hud', 'ark-pad'].forEach(function (i) { var e = document.getElementById(i); if (e) e.style.display = 'none'; }); document.body.classList.remove('arkad', 'spelar', 'ark-strid'); if (window.ArkadRoster) { ArkadRoster.tyst(); ArkadRoster.aktiv = false; } if (window.speechSynthesis) speechSynthesis.cancel(); AV.iFinal = false; }
M.bygg = function () { AV.Ljud.tyst(); var o = AV.lage(); if (o.strid && o.hjalte) vald = o.hjalte; setTimeout(o.ovning ? ovKort : o.strid ? val : vidElden, 0); };
M.replik = function (vem) { if (eld) eld.B.talare = vem; };
M.steg = function () {};
M.riv = function () { eldAv(); if (window.ArkadOvning) ArkadOvning.stopp(); if (window.Arkad) { stang(); Arkad.uppdrag = false; Arkad.blandat = false; Arkad.onMenu = Arkad.onVictory = null; } };
// ── Vänskapsmatchen på resan till Chile (o.ovning): eget kort före och efter, och ingen som kommer till skada ──
function st(l) { return (l || []).map(function (t) { return '<p>' + t + '</p>'; }).join(''); }
function ovKort() {
  var V = AV.lage().ovning, K = V.kort;
  AV.kort('<h2>' + K.rubrik + '</h2>' + st(K.text) + '<ul>' + K.rad.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul><p>' + (AV.PEK ? K.pek : K.tang) + '</p>',
    [{ t: K.start, ja: 1, f: ovSlass }, { t: K.hoppa, f: function () { AV.stat().ovning = { spelad: false, vann: false }; AV.kort('<h2>' + K.rubrik + '</h2>' + st(V.efterKort.hoppade), [{ t: V.vidare, ja: 1, f: AV.vunnet }]); AV.sag(V.efterKort.hoppade); } }]);
}
function ovSlass() {
  var EM = window.EliteMelee, A = window.Arkad, V = AV.lage().ovning; AV.stangKort(); AV.Ljud.tyst(); AV.iFinal = true; AV.finalHjalte = 'bloom'; AV.helskarm();
  EM.webglEnabled = !!window.THREE; EM.webglMode = window.THREE ? 'full3d' : 'classic2d';
  window.ArkadOvning.start(V, function (res) {
    stang(); ArkadOvning.stopp(); AV.stat().ovning = res;
    AV.kort('<h2>' + V.kort.rubrik + '</h2>' + st(V.efterKort[res.vann ? 'vann' : 'forlorade']), [{ t: V.vidare, ja: 1, f: AV.vunnet }, { t: V.igen, f: ovSlass }]); AV.sag(V.efterKort[res.vann ? 'vann' : 'forlorade']);
  });
  A.onMenu = function () { stang(); ArkadOvning.stopp(); AV.kort('<h2>' + V.kort.rubrik + '</h2><p>Pausa.</p>', [{ t: 'Reiniciar la pelea', ja: 1, f: ovSlass }, { t: V.kort.hoppa, f: function () { AV.stat().ovning = { spelad: false, vann: false }; AV.vunnet(); } }]); };
}
M.ovSlass = ovSlass;
// ── Lägerelden: ramen kring striden ──
var eld = null, ruta = null, rad = null, LUGNT = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
function tid(o) { return AV.TEST || LUGNT ? 0 : (performance.now() - o.t0) / 1000; }
function eldPa() {            // elden bakom korten och samtalen
  if (eld) { eld.duk.style.display = ''; return eld; }
  var d = document.createElement('canvas'), rot = AV.$('av-rot'); d.id = 'av-eld'; d.setAttribute('aria-hidden', 'true'); d.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block';
  rot.insertBefore(d, rot.firstChild.nextSibling);
  eld = { duk: d, B: AV.Eld.ny(d), t0: performance.now() }; eld.B.storlek();
  eld.omStorlek = function () { if (eld) eld.B.storlek(); }; window.addEventListener('resize', eld.omStorlek);
  (function slinga() { if (!eld) return; if (eld.duk.style.display !== 'none') eld.B.rita(tid(eld)); eld.raf = requestAnimationFrame(slinga); })();
  return eld;
}
function eldGom() { if (eld) eld.duk.style.display = 'none'; }
function eldAv() { if (!eld) return; cancelAnimationFrame(eld.raf); window.removeEventListener('resize', eld.omStorlek); eld.duk.remove(); eld = null; }
// Under striden: en liten ruta med elden när någon där avbryter berättelsen, och en rad om vem som berättar
function rutaAv() { if (ruta) { ruta.duk.remove(); ruta = null; } }
function radAv() { if (rad) { rad.remove(); rad = null; } }
function vakt() {
  var EM = window.EliteMelee; if (!AV.iFinal || !EM.lagereld) { rutaAv(); return; }
  if (EM._eld) {
    if (!ruta) { var d = document.createElement('canvas'); d.id = 'av-eldruta'; d.setAttribute('aria-hidden', 'true');
      d.style.cssText = 'position:fixed;left:max(10px,env(safe-area-inset-left));top:calc(max(8px,env(safe-area-inset-top)) + 58px);width:min(46vw,380px);aspect-ratio:16/10;z-index:10006;border:2px solid #c9a44e;border-radius:10px;box-shadow:0 6px 24px rgba(0,0,0,.75);pointer-events:none';
      document.body.appendChild(d); ruta = { duk: d, B: AV.Eld.ny(d), t0: performance.now() }; ruta.B.storlek(); ruta.B.berattare = vald; }
    ruta.B.talare = EM._eld.vem || null; ruta.B.rita(tid(ruta));
  } else rutaAv();
  requestAnimationFrame(vakt);
}
function vidElden() {
  var st = AV.stat(), E = AV.MANUS.eld; eldPa();
  if (st.eldSedd) { val(); return; }
  AV.prat(E.intro, function () { st.eldSedd = 1; if (eld) eld.B.talare = null; val(); });
}
function borja() { var E = AV.MANUS.eld; AV.stangKort(); eldPa().B.berattare = vald; AV.prat(E.borjan[vald], function () { if (eld) eld.B.talare = null; slass(); }); }
function efterat() { var E = AV.MANUS.eld; eldPa().B.berattare = vald; AV.prat(E.slut[vald].concat(E.sist), function () { eldAv(); AV.vunnet(); }); }
function val() {
  var o = AV.lage(), ensam = o.strid && o.hjalte, KA = ensam ? KAMPAR.filter(function (k) { return k[0] === o.hjalte; }) : KAMPAR, E = AV.MANUS.eld, ram = !o.strid;
  if (ram) { eldPa().B.berattare = null; eld.B.talare = null; }
  AV.kort('<h2>' + (ensam ? 'Tendrás que abrirte paso a golpes' : o.strid ? '¿Quién toma el combate?' : E.rubrik) + '</h2>' + (ram ? E.text.map(function (t) { return '<p>' + t + '</p>'; }).join('') : '<p>' + (o.stridText || 'Primero dos soldados, después dos que llevan mucho tiempo muertos, y al final el dueño del monte.') + '</p><p>De aquí en adelante se pone rudo: sangre de historieta, malas palabras y humor negro. No es para niños.</p>') +
    '<div class="kamp">' + KA.map(function (k) { return '<button data-kamp="' + k[0] + '"><img src="' + AV.ROT + AV.VEM[k[0]].bild + '" alt=""><span>' + k[1] + '<small>' + (ram ? E.skryt[k[0]] : k[2]) + '</small></span></button>'; }).join('') + '</div><p>' + (AV.PEK ? 'Camina con las flechas, mantén el escudo para bloquear, toca la calavera cuando se encienda.' : 'Las flechas andan, abajo bloquea y arriba agarra. El botón izquierdo del ratón golpea, y remata cuando el enemigo se tambalea. El derecho da patadas.') + '</p>', [
    o.strid ? null : { t: E.sant, f: beratta }, { t: o.strid ? 'Renunciar al combate' : 'Abandonar la misión', f: function () { AV._test.slut(false); } }].filter(Boolean));
  AV.$('av-kort').querySelectorAll('[data-kamp]').forEach(function (b) { b.addEventListener('click', function (e) { e.stopPropagation(); vald = b.getAttribute('data-kamp'); if (ram) borja(); else slass(); }); });
  AV.$('av-kort').querySelector('[data-kamp]').focus();
}
function slass() {
  var EM = window.EliteMelee, A = window.Arkad, ram = !AV.lage().strid, E = AV.MANUS.eld; AV.stangKort(); AV.Ljud.tyst(); AV.iFinal = true; AV.finalHjalte = vald;
  EM.webglEnabled = !!window.THREE; EM.webglMode = window.THREE ? 'full3d' : 'classic2d'; A.uppdrag = true; A.blandat = !!AV.lage().strid;
  A.onVictory = function () { stang(); if (ram) efterat(); else AV.vunnet(); };
  A.onMenu = function () { stang(); var o = AV.lage(); if (ram) eldPa(); AV.kort('<h2>' + (o.strid ? 'Pausa en el combate' : E.paus) + '</h2>', o.strid ? [{ t: 'Reiniciar el combate', ja: 1, f: slass }, o.hjalte ? null : { t: 'Cambiar de luchador', f: val }, { t: 'Renunciar al combate', f: function () { AV._test.slut(false); } }].filter(Boolean) : [{ t: E.om, ja: 1, f: slass }, { t: E.byt, f: val }, { t: E.sant, f: beratta }, { t: 'Abandonar la misión', f: AV.avbryt }]); };
  if (ram) {
    eldGom(); EM.lagereld = vald; EM._eld = null; radAv();
    rad = document.createElement('div'); rad.id = 'av-eldrad'; rad.textContent = E.rad.replace('{namn}', (AV.VEM[vald].namn || vald).split(' ').pop());
    rad.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);top:calc(max(6px,env(safe-area-inset-top)) + 40px);z-index:10005;pointer-events:none;font:italic 13px Georgia,serif;color:rgba(243,226,180,.85);text-shadow:0 1px 3px #000;white-space:nowrap';
    document.body.appendChild(rad); requestAnimationFrame(vakt);
  }
  A.start(vald, 'jungle');
}
// För den som vill slippa skrytet och blodet: det som hände, i text
function beratta() { AV.kort('<h2>Junto al altar</h2>' + AV.MANUS.beratta.map(function (t) { return '<p>' + t + '</p>'; }).join(''), [{ t: 'Recibir la Piedra del Trueno', ja: 1, f: function () { eldAv(); AV.stat().hopp.push('final'); AV.vunnet(); } }]); }
M.slass = function (k) { vald = k || vald; slass(); };
})();
