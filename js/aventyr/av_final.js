/* Åskstenen – moment 5: närstriden vid altaret. Samma stridskod och samma skal som i arkaden (arkad_lage.js).
   De sista jägarna, conquistadorerna och El Pombero, som till slut byter bort åskstenen mot Takedas sake. */
(function () {
'use strict';
var AV = window.AV, M = AV.MOMENT.final = { id: 'final', egenBild: true }, vald = 'rojas';
var KAMPAR = [['rojas', 'Rojas', 'Lång värja, kort tålamod'], ['bloom', 'Bloom', 'Slår först, tänker sedan'], ['gomez', 'Gómez', 'Läkare. Vet var det gör ont'], ['villalba', 'Villalba', 'Liten, snabb och obehaglig'], ['arandu', 'Arandú', 'Andarna är på hans sida'], ['takeda', 'Takeda', 'Samuraj på fel kontinent']];
function stang() { var A = window.Arkad; A.playing = false; var EM = window.EliteMelee; EM.active = false; if (EM.animId) { cancelAnimationFrame(EM.animId); EM.animId = null; } ['melee-ui', 'ark-hud', 'ark-pad'].forEach(function (i) { var e = document.getElementById(i); if (e) e.style.display = 'none'; }); document.body.classList.remove('arkad', 'spelar', 'ark-strid'); if (window.ArkadRoster) { ArkadRoster.tyst(); ArkadRoster.aktiv = false; } if (window.speechSynthesis) speechSynthesis.cancel(); AV.iFinal = false; }
M.bygg = function () { AV.Ljud.tyst(); var o = AV.lage(); if (o.strid && o.hjalte) vald = o.hjalte; setTimeout(o.ovning ? ovKort : val, 0); };
M.steg = function () {};
M.riv = function () { if (window.ArkadOvning) ArkadOvning.stopp(); if (window.Arkad) { stang(); Arkad.uppdrag = false; Arkad.blandat = false; Arkad.onMenu = Arkad.onVictory = null; } };
// ── Vänskapsmatchen på resan till Chile (o.ovning): eget kort före och efter, och ingen som kommer till skada ──
function st(l) { return (l || []).map(function (t) { return '<p>' + t + '</p>'; }).join(''); }
function ovKort() {
  var V = AV.lage().ovning, K = V.kort;
  AV.kort('<h2>' + K.rubrik + '</h2>' + st(K.text) + '<ul>' + K.rad.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul><p>' + (AV.PEK ? K.pek : K.tang) + '</p>',
    [{ t: K.start, ja: 1, f: ovSlass }, { t: K.hoppa, f: function () { AV.stat().ovning = { spelad: false, vann: false }; AV.kort('<h2>' + K.rubrik + '</h2>' + st(V.efterKort.hoppade), [{ t: V.vidare, ja: 1, f: AV.vunnet }]); } }]);
}
function ovSlass() {
  var EM = window.EliteMelee, A = window.Arkad, V = AV.lage().ovning; AV.stangKort(); AV.Ljud.tyst(); AV.iFinal = true; AV.finalHjalte = 'bloom'; AV.helskarm();
  EM.webglEnabled = !!window.THREE; EM.webglMode = window.THREE ? 'full3d' : 'classic2d';
  window.ArkadOvning.start(V, function (res) {
    stang(); ArkadOvning.stopp(); AV.stat().ovning = res;
    AV.kort('<h2>' + V.kort.rubrik + '</h2>' + st(V.efterKort[res.vann ? 'vann' : 'forlorade']), [{ t: V.vidare, ja: 1, f: AV.vunnet }, { t: V.igen, f: ovSlass }]);
  });
  A.onMenu = function () { stang(); ArkadOvning.stopp(); AV.kort('<h2>' + V.kort.rubrik + '</h2><p>Paus.</p>', [{ t: 'Börja om matchen', ja: 1, f: ovSlass }, { t: V.kort.hoppa, f: function () { AV.stat().ovning = { spelad: false, vann: false }; AV.vunnet(); } }]); };
}
M.ovSlass = ovSlass;
function val() {
  var o = AV.lage(), ensam = o.strid && o.hjalte, KA = ensam ? KAMPAR.filter(function (k) { return k[0] === o.hjalte; }) : KAMPAR;
  AV.kort('<h2>' + (ensam ? 'Du får slå dig fri' : o.strid ? 'Vem tar striden?' : 'Vem går fram till altaret?') + '</h2>' + (o.strid ? '<p>' + (o.stridText || 'Först två soldater, sedan två som har varit döda länge, och sist han som äger skogen.') + '</p>' : '') + '<p>Härifrån blir det grovt: tecknat splatter, svordomar och svart humor. Det är inget för barn.</p><div class="kamp">' + KA.map(function (k) { return '<button data-kamp="' + k[0] + '"><img src="' + AV.ROT + AV.VEM[k[0]].bild + '" alt=""><span>' + k[1] + '<small>' + k[2] + '</small></span></button>'; }).join('') + '</div><p>' + (AV.PEK ? 'Gå med pilarna, håll skölden för att blockera, tryck på dödskallen när den lyser.' : 'Piltangenter för att gå, A slår, S sparkar, D greppar, Q blockerar, X avslutar när fienden vacklar.') + '</p>', [
    o.strid ? null : { t: 'Berätta det i stället', f: beratta }, { t: o.strid ? 'Avstå striden' : 'Ge upp uppdraget', f: function () { AV._test.slut(false); } }].filter(Boolean));
  AV.$('av-kort').querySelectorAll('[data-kamp]').forEach(function (b) { b.addEventListener('click', function (e) { e.stopPropagation(); vald = b.getAttribute('data-kamp'); slass(); }); });
  AV.$('av-kort').querySelector('[data-kamp]').focus();
}
function slass() {
  var EM = window.EliteMelee, A = window.Arkad; AV.stangKort(); AV.Ljud.tyst(); AV.iFinal = true; AV.finalHjalte = vald;
  EM.webglEnabled = !!window.THREE; EM.webglMode = window.THREE ? 'full3d' : 'classic2d'; A.uppdrag = true; A.blandat = !!AV.lage().strid;
  A.onVictory = function () { stang(); AV.vunnet(); };
  A.onMenu = function () { stang(); var o = AV.lage(); AV.kort('<h2>' + (o.strid ? 'Paus i striden' : 'Paus vid altaret') + '</h2>', o.strid ? [{ t: 'Börja om striden', ja: 1, f: slass }, o.hjalte ? null : { t: 'Byt kämpe', f: val }, { t: 'Avstå striden', f: function () { AV._test.slut(false); } }].filter(Boolean) : [{ t: 'Börja om striden', ja: 1, f: slass }, { t: 'Byt kämpe', f: val }, { t: 'Berätta det i stället', f: beratta }, { t: 'Avbryt uppdraget', f: AV.avbryt }]); };
  A.start(vald, 'jungle');
}
// För den som vill slippa blodet: samma händelser i text
function beratta() { AV.kort('<h2>Vid altaret</h2>' + AV.MANUS.beratta.map(function (t) { return '<p>' + t + '</p>'; }).join(''), [{ t: 'Ta emot åskstenen', ja: 1, f: function () { AV.stat().hopp.push('final'); AV.vunnet(); } }]); }
M.slass = function (k) { vald = k || vald; slass(); };
})();
