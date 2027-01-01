/* Fälttåget – slagen på floden som aldrig blev av (vad om): Goya 1865 och Andra Riachuelo 1868.
   Samma motor som Riachuelo (ft_sjoslag.js), med andra fartyg och en annan flod. Det spelaren har vunnit seglar med:
     goya   → de brasilianska fartyg som togs vid Riachuelo ligger i den egna linjen, och de som kom undan ligger i fiendens
     pansar → pansarskeppet som togs från kanoter är spelarens eget. Små kulor studsar på pansar, 120-pundarna går igenom.
   Ren räkning utan skärm, går i Node (test/sjoslag_test.js). Orden står här också, skärmen i ft_sjoslag_ui.js. */
(function (glob) {
'use strict';
var FT = glob.FT = glob.FT || {}, S = FT.Sjo;

// ═════════ Floderna ═════════
S.KARTA_GOYA = { flod: 'Paraná', strand: 'Los cañones de Robles',
  pts: [[-500, 520], [0, 515], [700, 535], [1400, 490], [2100, 455], [2800, 490], [3300, 515]], wp: [470, 465, 500, 480, 430, 430, 440], ws: [470, 470, 450, 500, 520, 480, 470],
  oar: [{ x: 900, y: 300, rx: 235, ry: 78, rot: -0.06, namn: 'La isla' }, { x: 1830, y: 690, rx: 265, ry: 92, rot: 0.08, namn: 'La isla' }], sand: [{ x: 1420, y: 810, rx: 92, ry: 24, rot: -0.1 }, { x: 2290, y: 250, rx: 80, ry: 20, rot: 0.1 }],
  riachuelo: { x: -9999 }, batteri: { x: 1480 }, box: { x0: -300, y0: -150, x1: 2750, y1: 1130 } };
S.KARTA_HUMAITA = { flod: 'Río Paraguay', strand: 'Humaitá',
  pts: [[-500, 380], [0, 395], [600, 460], [1200, 560], [1750, 575], [2300, 500], [2800, 400], [3300, 340]], wp: [330, 330, 330, 340, 350, 340, 330, 330], ws: [340, 340, 350, 360, 350, 340, 340, 340],
  oar: [], sand: [{ x: 820, y: 745, rx: 88, ry: 22, rot: 0.16 }, { x: 2080, y: 265, rx: 76, ry: 18, rot: -0.14 }],
  riachuelo: { x: -9999 }, batteri: { x: 1330 }, box: { x0: -300, y0: -150, x1: 2750, y1: 1080 } };

// ═════════ Fartygen ═════════
// Bestyckningen är känd för pansarskeppen och uppskattad för de tre ångarna som kom till eskadern efter Riachuelo.
// pansar: hur stor del av en 70-pundares verkan som går igenom. torn: alla kanoner kan skjuta åt båda hållen, men laddas om ihop.
S.FLER = {
  ivai: { namn: 'Ivaí', typ: 'cañonera', L: 45, B: 8, ton: 410, vmax: 4.3, kan: [68, 68, 32, 32, 32, 32], uppskattad: true },
  itajai: { namn: 'Itajaí', typ: 'corbeta', L: 53, B: 9, ton: 560, vmax: 4.3, kan: [68, 68, 32, 32, 32, 32], uppskattad: true },
  mage: { namn: 'Magé', typ: 'corbeta', L: 55, B: 10, ton: 620, vmax: 4.4, kan: [68, 68, 32, 32, 32, 32, 32], uppskattad: true },
  guardia: { namn: 'Guardia Nacional', kort: 'Guardia N.', typ: 'vapor de ruedas argentino', L: 58, B: 17, ton: 600, vmax: 4.4, hjul: true, kan: [68, 68, 32, 32, 32, 32], uppskattad: true },
  apa: { namn: 'Apa', typ: 'vapor de ruedas', L: 52, B: 16, ton: 480, vmax: 4.1, hjul: true, kan: [68, 32, 32, 32, 32], uppskattad: true },
  recife: { namn: 'Recife', typ: 'vapor de ruedas', L: 50, B: 16, ton: 460, vmax: 4.1, hjul: true, kan: [68, 32, 32, 32, 32], uppskattad: true },
  lima: { namn: 'Lima Barros', typ: 'acorazado de dos torres', L: 61, B: 12, ton: 1700, vmax: 4.3, kan: [120, 120, 120, 120], torn: 2, skruv: true, pansar: 0.3, trupp: 0.8 },
  monitor: { namn: 'El monitor', typ: 'monitor de una torre', L: 39, B: 9, ton: 500, vmax: 4.0, kan: [70, 70], torn: 1, skruv: true, pansar: 0.22, trupp: 0.6 },
  cabral: { namn: 'Cabral', typ: 'pansarskepp', L: 49, B: 11, ton: 1050, vmax: 3.6, kan: [70, 70, 70, 70, 70, 70, 70, 70], skruv: true, pansar: 0.34 },
  silvado: { namn: 'Silvado', typ: 'acorazado de dos torres', L: 66, B: 12, ton: 1350, vmax: 4.1, kan: [70, 70, 70, 70], torn: 2, skruv: true, pansar: 0.3 },
  herval: { namn: 'Herval', typ: 'pansarskepp', L: 58, B: 11, ton: 1200, vmax: 3.8, kan: [120, 120, 68, 68], skruv: true, pansar: 0.34 }
};
// Hur mycket av en kula som går igenom pansaret, efter kaliber
S.genom = function (f, cal) { return f.pansar ? Math.min(1, f.pansar * Math.pow(cal / 70, 1.5)) : 1; };

// ═════════ Slagen ═════════
S.SLAG = {
  goya: { id: 'goya', namn: 'La batalla naval de Goya', datum: 'julio de 1865', karta: S.KARTA_GOYA, spelare: 'tacuari', klocka: 9 * 60 + 20, hard: 1.6, doktrin: 'fritt', bort: ['aentring', 'skydda'],
    rubrik: 'Antes de la batalla de Goya', lage: '¿Y si…? Lo que queda de la escuadra de Barroso se ha reunido aguas abajo de Goya, con tres vapores de Buenos Aires y el Guardia Nacional de los argentinos. Esta vez nadie duerme.',
    mal: 'Vence a la escuadra o empújala aguas abajo, y el río queda abierto hacia Rosario.',
    slut: { lysande: 'Goya es de ustedes, y el Paraná está abierto hasta Rosario. En Buenos Aires alguien deja de decir tres meses.', seger: 'La escuadra se retira aguas abajo. Goya es de ustedes, y el próximo cañón enemigo queda lejos.', taktisk: 'Las dos flotas se retiran con las chimeneas rotas. El río no es de nadie.', nederlag: 'En Goya se acabó la suerte. Lo que todavía flota vuelve río arriba, más despacio de lo que vino.' },
    hist: 'Esta batalla nunca ocurrió. En la realidad, Brasil dominó el río después de Riachuelo. En agosto de 1865 la escuadra, con el Guardia Nacional de los argentinos en la línea, pasó frente a los cañones de Bruguez en Cuevas.' },
  pansar: { id: 'pansar', namn: 'Segundo Riachuelo', datum: 'marzo de 1868', karta: S.KARTA_HUMAITA, spelare: 'lima', klocka: 5 * 60 + 50, hard: 2.6, doktrin: 'fritt', bort: ['aentring', 'skydda'],
    rubrik: 'Antes de la batalla en el recodo', lage: '¿Y si…? Los brasileños quieren su barco de vuelta, y al amanecer suben por el río a buscarlo. Ustedes están bajo los cañones de Humaitá, en un barco que nadie a bordo ha navegado más de cuatro días.',
    mal: 'Defiendan el recodo. Las balas chicas rebotan en el blindaje, pero las grandes lo atraviesan, las de ellos y las de ustedes. Al principio la tripulación carga despacio, y aprende con cada salva.',
    slut: { lysande: 'Blindaje contra blindaje, y fue el de ellos el que dio la vuelta. El recodo es de ustedes.', seger: 'Se retiran aguas abajo con abolladuras grandes como tapas de olla. El recodo es de ustedes, por ahora.', taktisk: 'Nadie ganó. El barco flota, pero no le quedan muchas mañanas como esta.', nederlag: 'Recuperaron su río. Por poco tiempo el barco fue de ustedes, y en Humaitá se hablará de eso por años.' },
    hist: 'Esto nunca ocurrió. El Lima Barros había sido encargado por Paraguay, pero pasó a ser brasileño cuando la guerra cerró el río. Los hombres de las canoas subieron a bordo el 2 de marzo de 1868, pero no pudieron conservarlo.' }
};

function kopia(f, mer) { var o = {}, k; for (k in f) o[k] = f[k]; for (k in mer || {}) o[k] = mer[k]; return o; }
function idFor(namn) { for (var k in S.BR) if (S.BR[k].namn === namn) return k; for (k in S.PY) if (S.PY[k].namn === namn) return k; return null; }
// Vilka som är med vid Goya, räknat ur det som hände vid Riachuelo (r = resultatet, eller null när slaget hoppades över)
S.goyaFlotta = function (r) {
  var ok = r && r.py && r.py.kvar && r.br && r.br.erovrade && (r.grad === 'seger' || r.grad === 'lysande'), py = ok ? r.py.kvar.concat(r.py.grund || []).map(idFor).filter(function (i) { return i && S.PY[i]; }) : ['tacuari', 'ygurei', 'ypora', 'pirabebe', 'salto'], tagna = ok ? r.br.erovrade.map(idFor).filter(function (i) { return i && S.BR[i]; }) : ['ipiranga'], undan = ok ? r.br.kvar.concat(r.br.flydda).map(idFor).filter(function (i) { return i && S.BR[i] && tagna.indexOf(i) < 0; }) : ['amazonas', 'mearim', 'beberibe'];
  if (py.indexOf('tacuari') < 0) py.unshift('tacuari'); py = ['tacuari'].concat(py.filter(function (i) { return i !== 'tacuari'; })); tagna = tagna.slice(0, 4); py = py.slice(0, Math.max(3, 7 - tagna.length));
  var br = undan.slice(0, 3).concat(['ivai', 'itajai', 'mage', 'guardia']); while (br.length < 6) br.push(br.indexOf('apa') < 0 ? 'apa' : 'recife'); return { py: py, tagna: tagna, br: br };
};
S.nyttSlag = function (id, opt) {
  opt = opt || {}; var D = S.SLAG[id], r = S.rng(opt.seed != null ? opt.seed : (Date.now() & 0x7fffffff)); S.byKarta(D.karta);
  var B = { slag: kopia(D, opt.pansar === 'monitor' ? { hard: 1 } : {}), t: 0, r: r, overr: 1, ankomst: 0, klocka0: D.klocka, fas: 'plan', skepp: [], chator: [], kulor: [], hand: [], kontakt: {}, batteri: [], doktrin: D.doktrin, aiOrder: {}, egen: {}, sikte: null, kanon: { spelT: 0, nasta: S.KANON.forsta, varv: 0 }, slut: null, logg: [], stat: { traffPy: 0, traffBr: 0, skottPy: 0, skottBr: 0 }, ljus: 0.85, dimma: 0, kaptener: {}, pramarFran2: 0, spelareId: D.spelare };
  function hel() { return { fart: 0, eld: 0, man: 0 }; }
  function py(id2, f, x, lat, sp) { var p = S.vidLat(x, lat), s = S.nyttSkepp(B, id2, 'py', f, p.x, p.y, p.h, hel(), sp); B.skepp.push(s); B.kaptener[id2] = 'normal'; return s; }
  function br(id2, f, x, lat) { var p = S.vidLat(x, lat), s = S.nyttSkepp(B, id2, 'br', f, p.x, p.y, p.h + Math.PI, hel()); s.v = f.vmax * 0.5; s.angaTid = -999; B.skepp.push(s); return s; }
  if (id === 'goya') {
    var F = S.goyaFlotta(opt.forra), x = 420, n = 0;
    F.py.forEach(function (i) { py(i, S.PY[i], x, n % 2 ? -80 : 50, i === 'tacuari'); n++; x -= S.PY[i].L + 34; });
    F.tagna.forEach(function (i) { var s = py('tagen_' + i, kopia(S.BR[i], { trupp: 0.6, fangad: true, skruv: !S.BR[i].hjul }), x, n % 2 ? -80 : 50); s.fangad = true; n++; x -= S.BR[i].L + 34; });
    F.br.forEach(function (i, k) { br(i, S.BR[i] || S.FLER[i], 1850 + k * 95, (k % 2 ? 90 : -60)); });
    [0, 1, 2].forEach(function (i) { var p = S.stranden(D.karta.batteri.x - 50 + i * 50, -1, 22); B.batteri.push({ x: p.x, y: p.y, ladd: 6 + i * 5, kan: [32, 32, 32] }); });
  } else {
    var mon = opt.pansar === 'monitor', eg = mon ? 'monitor' : 'lima', s0; B.spelareId = eg;
    s0 = py(eg, kopia(S.FLER[eg], { fangad: true }), 560, 10, true); s0.fangad = true; s0.ovana = 1.7;
    py('tacuari', S.PY.tacuari, 440, -90); py('ygurei', S.PY.ygurei, 380, 90); if (mon) { py('salto', S.PY.salto, 300, -60); py('ypora', S.PY.ypora, 250, 50); }
    (mon ? ['cabral', 'herval'] : ['cabral', 'silvado', 'herval']).forEach(function (i, k) { br(i, S.FLER[i], 1900 + k * 130, [30, -90, 90][k]); });
    for (var b = 0; b < 5; b++) { var q = S.stranden(D.karta.batteri.x - 120 + b * 55, -1, 22); B.batteri.push({ x: q.x, y: q.y, ladd: 6 + b * 4, kan: b === 2 ? [120, 68, 68] : [68, 32, 32, 32] }); }
  }
  B.styrkaBr0 = B.skepp.filter(function (s) { return s.sida === 'br'; }).length; return B;
};
if (typeof module !== 'undefined' && module.exports) module.exports = FT;
})(typeof window !== 'undefined' ? window : globalThis);
