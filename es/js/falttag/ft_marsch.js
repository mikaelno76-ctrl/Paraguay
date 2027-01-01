/* Fälttåget – marschen och lägret. Ren logik utan DOM, så att den går att provspela i Node.
   En dag: morgon (väder, kanske en händelse) → order (takt, de sjuka, furagering) → marsch →
   kväll (läger, bivack eller nattmarsch) → natt (sjukdom, vila, räder, mat) → nästa morgon.
   Lägret planeras på en liten rutkarta: förläggningar, lasarett, kök, latriner, vattenplats,
   boskapsfålla och vaktposter. M.bedom räknar ut vad placeringen betyder. */
(function (root) {
'use strict';
var FT = root.FT = root.FT || {}, M = FT.M = {};

function klamp(v, a, b) { return v < a ? a : v > b ? b : v; }
function rng(seed) {
  var s = seed >>> 0;
  return function () { s = (s + 0x6D2B79F5) >>> 0; var t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
M.rng = rng;
var MANAD = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

// ── Landskapen längs vägen ──
M.ZON = {
  misiones: { namn: 'Tierra roja y bordes de monte', fart: 0.95, mygg: 1.0, regn: 0.30, bete: 1.0, ved: 1.2, trott: 1, hot: 0.5 },
  malezal: { namn: 'Malezales, pastizales anegados y esteros', fart: 0.76, mygg: 1.5, regn: 0.36, bete: 0.85, ved: 0.6, trott: 5, hot: 1.5 },
  campo: { namn: 'Campos abiertos junto al río Uruguay', fart: 1.06, mygg: 0.9, regn: 0.26, bete: 1.25, ved: 0.7, trott: 0, hot: 2 },
  entrerios: { namn: 'Las lomas de Entre Ríos y el monte de ñandubay', fart: 1.0, mygg: 0.85, regn: 0.25, bete: 1.15, ved: 1.1, trott: 1, hot: 1 }
};
M.TAKT = {
  vila: { namn: 'Día de descanso', km: 0, trott: -8, text: 'Sin marcha. Se seca la ropa, se curan las heridas.' },
  lugn: { namn: 'Tranquila', km: 15, trott: 5, text: 'Paradas largas, sin marcha en el calor del mediodía.' },
  normal: { namn: 'Normal', km: 22, trott: 12, text: 'Un día de marcha común.' },
  forcerad: { namn: 'Forzada', km: 30, trott: 22, text: 'Del alba a la noche. La gente se va quedando atrás.' }
};
M.SAKER = {
  forl: { namn: 'Alojamiento', kort: 'Carpas', text: 'Las carpas de un grupo de batallones, unos 2 000 hombres. Todos tienen que caber.' },
  laz: { namn: 'Hospital', kort: 'Hospital', max: 1, text: 'Aquí van los enfermos, al cuidado de los enfermeros. Cuanto más lejos de las carpas, menos contagio.' },
  kok: { namn: 'Cocina', kort: 'Cocina', max: 4, text: 'Ollas y matanza. Una sola cocina para todos ahorra trabajo, pero todo el ejército se amontona en las mismas ollas.' },
  lat: { namn: 'Letrina', kort: 'Letrina', max: 3, text: 'Zanjas donde ir. Sin letrinas los soldados van donde están.' },
  vat: { namn: 'Toma de agua', kort: 'Agua', max: 1, text: 'De donde se saca el agua. Tiene que estar junto al río o al arroyo.' },
  fal: { namn: 'Corral', kort: 'Ganado', max: 1, text: 'El ganado para carnear. Necesita pasto y agua, y atrae a los jinetes.' },
  vakt: { namn: 'Puesto de guardia', kort: 'Guardia', max: 3, text: 'Ve 2 casillas a todos lados, 4 desde una loma.' },
  tork: { namn: 'Tendedero', kort: 'Tendedero', max: 2, text: 'Se construye según tu plano. Mejor cerca de una cocina, donde el fuego calienta y el viento se lleva el humo.' }
};
M.TERR = {
  '.': { namn: 'Campo abierto' }, 'l': { namn: 'Loma' }, 'm': { namn: 'Monte' }, 'e': { namn: 'Estero' },
  's': { namn: 'Pradera de la orilla, baja y mojada' }, '~': { namn: 'Agua' }
};

// ── Teknologier från forskningsträdet (data_teknologi.js, effects.march) ──
var MULT = { dysRisk: 1, bivackDys: 1, massRisk: 1, vardKap: 1, marschDodSjuka: 1, atFaktor: 1, dodsFaktor: 1, hungerFaktor: 1, feberRisk: 1, torkFaktor: 1 };
M.tekEffekter = function (lista, katalog) {
  var T = { uppstromsHalv: false, isoleringBonus: 0, startBoskap: 0, moralNatt: 0, feberTillfrisk: 0, dysTillfrisk: 0, namn: [] }, k;
  for (k in MULT) T[k] = 1;
  (lista || []).forEach(function (id) {
    var t = katalog && katalog[id], e = t && t.effects && t.effects.march; if (!e) return;
    T.namn.push(t.name);
    for (k in e) { if (k in MULT) T[k] *= e[k]; else if (typeof e[k] === 'boolean') T[k] = T[k] || e[k]; else T[k] = (T[k] || 0) + e[k]; }
  });
  return T;
};

// ── Scenariot ──
M.SCEN = {};
M.SCEN.paysandu = {
  id: 'paysandu', nod: 'h_paysandu', namn: 'La marcha forzada a Paysandú', datum: 'diciembre de 1864 (hipotético)', plats: 'Corrientes y Entre Ríos',
  befal: 'lopez', befalNamn: 'Órdenes del mariscal Francisco Solano López', hyp: true,
  kort: 'Una columna de 10 000 hombres tiene que cruzar los esteros de Corrientes y Entre Ríos hasta Paysandú antes de que caiga la ciudad. Logística, campamentos y enfermedades.',
  hist: 'Los aliados del Paraguay en el Uruguay eran los blancos, el partido que gobernaba en Montevideo. El Brasil entró para ayudar a los colorados de Flores, y desde principios de diciembre de mil ochocientos sesenta y cuatro quedó sitiada Paysandú, defendida por el general Leandro Gómez. En la realidad, López mandó el ejército al norte, contra Mato Grosso, y Paysandú cayó el dos de enero de mil ochocientos sesenta y cinco. Recién en mayo, cuando la guerra en el Uruguay ya estaba perdida, la columna de Estigarribia marchó a lo largo del río Uruguay. Se rindió en Uruguayana cuando se acabó toda la comida menos el azúcar. Aquí la columna va al sur de inmediato.',
  uppdrag: 'Lleva la columna 620 km, de Trinchera de San José, la Posadas de hoy, a Colón, sobre el río Uruguay, frente a Paysandú, antes de que la ciudad caiga a los 37 días, el 2 de enero de 1865. Lo que cuenta no es cuántos llegan, sino cuántos pueden pelear cuando llegan: sanos, descansados y con buen ánimo.',
  tips: 'Cada noche eliges entre campamento, vivac y marcha nocturna. En el campamento la ubicación decide más de lo que crees: de dónde se saca el agua, dónde se cavan las letrinas, qué tan juntas están las carpas y dónde están los enfermos. Nadie te dice por qué hasta la mañana siguiente.',
  frist: 37, start: [1864, 10, 27],
  man: { friska: 9300, feber: 220, massling: 320, dys: 160 }, immun: 0.3, vardare: 40, boskap: 1800, yerba: 24, silver: 3, moral: 72, trott: 8, hot: 8,
  rutt: [
    { km: 0, namn: 'Trinchera', zon: 'misiones' },
    { km: 62, namn: 'Arroyo Chimiray', flod: true },
    { km: 140, namn: 'Santo Tomé', zon: 'malezal' },
    { km: 190, namn: 'Río Aguapey', flod: true },
    { km: 285, namn: 'Río Miriñay', flod: true },
    { km: 300, namn: 'Paso de los Libres', zon: 'campo' },
    { km: 390, namn: 'Monte Caseros' },
    { km: 415, namn: 'Arroyo Mocoretá', flod: true, zon: 'entrerios', urquiza: true },
    { km: 520, namn: 'Concordia' },
    { km: 620, namn: 'Colón', mal: true }],
  grans: { lysande: 6800, seger: 5400, taktisk: 3800 },
  efter: {
    lysande: 'La columna llega a tiempo, sana y en condiciones de pelear. Los sitiadores de Flores tienen al ejército paraguayo a la espalda y Leandro Gómez puede romper el cerco. En la realidad, Paysandú cayó el dos de enero de mil ochocientos sesenta y cinco, y no llegó nadie.',
    seger: 'La columna llega a tiempo, cansada pero en condiciones de pelear. Alcanza para que se levante el sitio, al menos por un tiempo.',
    taktisk: 'La columna llega a Colón, pero es un ejército gastado el que está junto al río. Puede amenazar a los sitiadores, no vencerlos.',
    nederlag: 'La columna no llegó a tiempo ni en estado de pelear. Así le fue a Estigarribia medio año después: enfermedades, hambre y por fin la rendición en Uruguayana.' }
};

// ── Hjälpfunktioner ──
M.sjuka = function (S) { return S.feber + S.massling + S.dys; };
M.totalt = function (S) { return S.friska + M.sjuka(S); };
M.zonKey = function (S) { var z = 'misiones'; S.sc.rutt.forEach(function (w) { if (w.zon && w.km <= S.km) z = w.zon; }); return z; };
M.zon = function (S) { return M.ZON[M.zonKey(S)]; };
M.malKm = function (S) { return S.sc.rutt[S.sc.rutt.length - 1].km; };
M.datum = function (S, dag) { var d = new Date(Date.UTC(S.sc.start[0], S.sc.start[1], S.sc.start[2] + (dag == null ? S.dag : dag) - 1)); return d.getUTCDate() + ' ' + MANAD[d.getUTCMonth()] + ' ' + d.getUTCFullYear(); };
M.nastaHinder = function (S) {   // nästa flod som inte är korsad, eller målet
  var r = S.sc.rutt;
  for (var i = 0; i < r.length; i++) if ((r[i].flod && !S.korsat[r[i].namn] && r[i].km >= S.km) || r[i].mal) return r[i];
  return r[r.length - 1];
};
M.nastaOrt = function (S) { var r = S.sc.rutt; for (var i = 0; i < r.length; i++) if (r[i].km > S.km + 0.5) return r[i]; return r[r.length - 1]; };
M.blockKrav = function (S) { return klamp(Math.ceil(S.friska / 2000), 1, 5); };
M.stridsvarde = function (S) { return Math.round(S.friska * (1 - S.trott / 200) * (0.55 + S.moral / 220)); };
M.lamnaKrav = function (S) { return Math.max(1, Math.ceil(M.sjuka(S) / 90)); };
function dodaSjuka(S, n) {
  var sj = M.sjuka(S); if (!sj || n <= 0) return 0; n = Math.min(n, sj);
  var f = Math.round(n * S.feber / sj), m = Math.round(n * S.massling / sj), d = n - f - m;
  if (d > S.dys) { d = S.dys; } f = Math.min(f, S.feber); m = Math.min(m, S.massling);
  S.feber -= f; S.massling -= m; S.dys -= d; S.doda += f + m + d; return f + m + d;
}
function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

M.nytt = function (id, seed, niva, tek) {
  var sc = M.SCEN[id], m = sc.man; niva = niva == null ? 1 : niva; tek = tek || M.tekEffekter([]);
  seed = seed == null ? (Date.now() & 0xffffff) : seed;
  return { sc: sc, id: id, seed: seed, niva: niva, frist: sc.frist + (niva === 0 ? 3 : niva === 2 ? -2 : 0), dag: 1, km: 0, fas: 'morgon', friska: m.friska, feber: m.feber, massling: m.massling, dys: m.dys,
    immuna: Math.round(m.friska * sc.immun), vardare: sc.vardare, boskap: sc.boskap + (tek.startBoskap || 0), yerba: sc.yerba, T: tek, torkQ: 0, torkTid: 0, blot: false, silver: sc.silver,
    moral: sc.moral, trott: sc.trott, hot: sc.hot, regn: false, flodNiva: 0, korsat: {}, vidFlod: null, framme: false, dagFramme: 0,
    lamnade: 0, doda: 0, desert: 0, hunger: false, flaggor: {}, idag: {}, handelse: null, dagFaktor: 1, vilade: false, over: null,
    start: m.friska + m.feber + m.massling + m.dys, rnd: rng(seed), sett: {}, layout: null, senaste: null, historik: [] };
};

// ═════════ Morgon och händelser ═════════
M.morgon = function (S) {
  var z = M.zon(S), r = S.rnd;
  var igar = S.regn;
  S.regn = r() < z.regn + (igar ? 0.15 : 0);
  if (S.regn) S.flodNiva = Math.min(3, S.flodNiva + (r() < 0.65 ? 1 : 0));
  else if (r() < 0.5) S.flodNiva = Math.max(0, S.flodNiva - 1);
  S.dagFaktor = 1; S.idag = {}; S.handelse = null; S.blot = false;
  if (S.vidFlod) S.handelse = flodHandelse(S);
  else {
    var mojliga = M.HAND.filter(function (h) { return !(S.sett[h.id] && (h.engang || S.dag - S.sett[h.id] < (h.paus || 4))) && h.villkor(S); });
    var tvingad = mojliga.filter(function (h) { return h.tvingad; })[0];
    if (tvingad) S.handelse = tvingad;
    else if (mojliga.length && r() < 0.5) {
      var sum = 0; mojliga.forEach(function (h) { sum += h.vikt || 1; });
      var x = r() * sum; for (var i = 0; i < mojliga.length; i++) { x -= mojliga[i].vikt || 1; if (x <= 0) { S.handelse = mojliga[i]; break; } }
    }
    if (S.handelse) S.sett[S.handelse.id] = S.dag;
  }
  S.fas = S.handelse ? 'handelse' : 'order';
};
M.handelseText = function (S) { var h = S.handelse; return typeof h.text === 'function' ? h.text(S) : h.text; };
M.valj = function (S, i) {
  var h = S.handelse, v = h.val[i]; if (!v || (v.kan && !v.kan(S))) return null;
  var rad = v.gor(S) || [];
  S.handelse = null; S.fas = S.idag.ingenMarsch ? 'kvall' : 'order';
  return rad;
};

function flodHandelse(S) {
  var f = S.vidFlod, niva = S.flodNiva, hogt = niva >= 2;
  return { id: 'flod', titel: f.namn + (hogt ? ' se ha desbordado' : ''),
    text: hogt ? 'Con la lluvia ha crecido el río. El agua baja ancha y marrón, y no se ve el vado. La columna tiene que cruzar, con carretas, cañones, enfermos y 1 500 animales.'
      : 'El río baja tranquilo. En el vado el agua les llega al pecho a los soldados. La columna tiene que cruzar, con carretas, cañones, enfermos y ganado.',
    val: hogt ? [
      { text: 'Esperar un día a que baje el agua', info: 'Hoy no hay marcha, pero la gente descansa.', gor: function (S2) { S2.idag.ingenMarsch = true; S2.vilade = true; S2.flodNiva = Math.max(0, S2.flodNiva - 1); return [['', 'La columna espera junto a ' + f.namn + '. El agua baja despacio.']]; } },
      { text: 'Hacer pelotas de cuero de buey', info: 'Botes de cuero fresco. Lleva el día, cuesta ganado, pero nadie se ahoga.', gor: function (S2) { var b = 50 + Math.round(S2.rnd() * 30); S2.boskap = Math.max(0, S2.boskap - b); S2.trott = klamp(S2.trott + 8, 0, 100); kors(S2); S2.idag.ingenMarsch = true; return [['+', 'Se hacen pelotas con los cueros de ' + b + ' bueyes carneados. La columna cruza ' + f.namn + ' sin pérdidas, pero se fue el día.']]; } },
      { text: 'Cruzar a nado con caballos y ganado', info: 'Es rápido. Gente y animales se ahogan en la corriente.', gor: function (S2) { S2.idag.vadade = true; var d = Math.round((25 + S2.rnd() * 45) * S2.flodNiva), b = Math.round(S2.boskap * (0.06 + 0.03 * S2.flodNiva)); S2.friska -= d; S2.doda += d; S2.boskap -= b; S2.trott = klamp(S2.trott + 10, 0, 100); S2.moral = klamp(S2.moral - 4, 0, 100); kors(S2); S2.dagFaktor = 0.5; return [['-', 'La columna se lanza a ' + f.namn + '. ' + d + ' hombres y ' + b + ' animales se ahogan. El resto cruza antes del mediodía.']]; } }
    ] : [
      { text: 'Vadear por el paso', info: 'Se va medio día. Todos se mojan.', gor: function (S2) { S2.idag.vadade = true; S2.trott = klamp(S2.trott + 4, 0, 100); kors(S2); S2.dagFaktor = 0.5; return [['', 'La columna vadea ' + f.namn + '. Se va medio día.']]; } },
      { text: 'Hacer pelotas y cruzar con calma', info: 'Lleva todo el día, pero las carretas y los enfermos no se mojan.', gor: function (S2) { var b = 40 + Math.round(S2.rnd() * 20); S2.boskap = Math.max(0, S2.boskap - b); kors(S2); S2.idag.ingenMarsch = true; S2.vilade = true; return [['+', 'La columna cruza ' + f.namn + ' en botes de cuero. Todo pasa seco, y la gente tiene un día tranquilo.']]; } }
    ] };
}
function kors(S) { S.korsat[S.vidFlod.namn] = true; S.vidFlod = null; }

// Händelser. villkor(S) avgör om den kan dyka upp, vikt hur ofta.
M.HAND = [
  { id: 'massling', vikt: 3, paus: 6, villkor: function (S) { return S.massling > M.totalt(S) * 0.045; }, titel: 'El sarampión se extiende',
    text: function (S) { return 'El cirujano informa de ' + S.massling + ' casos de sarampión. Los reclutas del campo nunca lo tuvieron, y pasa de carpa en carpa. Los enfermos marchan con fiebre y sarpullido, y los que mueren son casi siempre los mojados y agotados.'; },
    val: [
      { text: 'Montar aquí un campamento de cuarentena', info: 'Los enfermos de sarampión se quedan con enfermeros. El contagio desaparece de la columna.', gor: function (S) { var n = S.massling, v = Math.min(S.vardare - 2, Math.max(1, Math.ceil(n / 90))); S.vardare -= v; S.lamnade += n; S.massling = 0; S.moral = klamp(S.moral - 4, 0, 100); return [['+', n + ' enfermos de sarampión se quedan en un campamento de cuarentena con ' + v + ' enfermeros. La columna sigue sin el contagio.']]; } },
      { text: 'Que los enfermos vayan al final, separados de los demás', info: 'Menos contagio esta noche, pero la columna va más lenta hoy.', gor: function (S) { S.idag.isolera = true; S.dagFaktor *= 0.9; return [['', 'Los enfermos van al final en una columna aparte, con sus propias carretas y sus propios fogones.']]; } },
      { text: 'Seguir como siempre', info: 'No se pierde tiempo.', gor: function () { return [['', 'La columna marcha como siempre. El sarampión va con ella.']]; } }] },
  { id: 'caceres', vikt: 3, paus: 5, villkor: function (S) { return S.hot > 22 && M.zonKey(S) !== 'entrerios'; }, titel: 'Jinetes acechan a la columna',
    text: 'Milicianos correntinos de Nicanor Cáceres cabalgan por el flanco de la columna. No atacan de día, pero cuentan las carpas y el ganado. Esta noche volverán.',
    val: [
      { text: 'Mandar la caballería tras ellos', info: 'Puede dispersarlos por un tiempo. También puede terminar en una emboscada.', gor: function (S) { S.trott = klamp(S.trott + 3, 0, 100); if (S.rnd() < 0.6) { S.hot = klamp(S.hot - 22, 0, 100); return [['+', 'La caballería corre a los correntinos campo adentro. No vuelven en varios días.']]; } var d = 30 + Math.round(S.rnd() * 50); S.friska -= d; S.doda += d; S.hot = klamp(S.hot - 6, 0, 100); S.moral = klamp(S.moral - 3, 0, 100); return [['-', 'La caballería persigue demasiado lejos y cae en una emboscada en un vado. ' + d + ' hombres no vuelven.']]; } },
      { text: 'Doblar la guardia esta noche', info: 'Noche más segura, peor sueño.', gor: function (S) { S.idag.dubbelvakt = true; return [['', 'Se ordena guardia doble para la noche.']]; } },
      { text: 'Ignorarlos', info: 'Sin costo por ahora.', gor: function () { return [['', 'La columna no hace caso de los jinetes.']]; } }] },
  { id: 'estanciero', vikt: 2, paus: 5, villkor: function (S) { var z = M.zonKey(S); return z === 'campo' || z === 'misiones' || (z === 'entrerios' && S.flaggor.urquiza === 'lofte'); }, titel: 'Un estanciero en el camino',
    text: 'Un estanciero se acerca a caballo con sus peones. Tiene 600 animales pastando y no quiere líos. Dice que vende con gusto, pero que tiene amigos en la milicia correntina.',
    val: [
      { text: 'Comprar 300 animales con plata', info: 'Cuesta un cofre de plata.', kan: function (S) { return S.silver > 0; }, gor: function (S) { S.silver--; S.boskap += 300; S.hot = klamp(S.hot - 4, 0, 100); return [['+', 'El trato se cierra con un apretón de manos. 300 animales y mejor ánimo en la zona.']]; } },
      { text: 'Requisar todo el rodeo', info: 'Gratis y mucha carne, pero toda la zona se vuelve contra ustedes.', gor: function (S) { S.boskap += 600; S.hot = klamp(S.hot + 20, 0, 100); if (S.flaggor.urquiza === 'lofte' && M.zonKey(S) === 'entrerios') { S.flaggor.urquiza = 'brutet'; S.hot = klamp(S.hot + 20, 0, 100); return [['-', 'Se llevan el rodeo. La gente de Urquiza lo ve, y la promesa a Entre Ríos queda rota.']]; } return [['', 'Arrean el rodeo hacia la columna. El estanciero se va sin decir palabra.']]; } },
      { text: 'Rechazar', info: '', gor: function () { return [['', 'El estanciero sigue su camino.']]; } }] },
  { id: 'hetta', vikt: 2, paus: 4, villkor: function (S) { return !S.regn && S.dag > 6; }, titel: 'Ola de calor',
    text: 'A las diez el sol ya cae a plomo sobre la columna. Hay más de 35 grados a la sombra, y en el campo no hay sombra. El agua de las cantimploras está tibia.',
    val: [
      { text: 'Marchar al alba y al anochecer, descansar al mediodía', info: 'Jornada más corta, pero sin más cansancio.', gor: function (S) { S.dagFaktor *= 0.8; return [['', 'La columna descansa a la sombra de las carretas de once a cuatro.']]; } },
      { text: 'Marchar como siempre', info: 'Jornada completa. Insolación y agotamiento.', gor: function (S) { S.idag.hetta = true; return [['', 'La columna sigue bajo el calor.']]; } }] },
  { id: 'desertorer', vikt: 3, paus: 6, villkor: function (S) { return S.moral < 50; }, titel: 'Desertores',
    text: 'Al amanecer faltan unos treinta hombres en la lista. A algunos los vieron irse al norte, hacia el Paraguay. Otros hablan de seguirlos.',
    val: [
      { text: 'Castigo duro para el que atrapen', info: 'Menos deserciones en los próximos días. El ánimo baja.', gor: function (S) { S.flaggor.harda = S.dag + 6; S.moral = klamp(S.moral - 4, 0, 100); return [['', 'Castigan a tres desertores atrapados delante de los batallones.']]; } },
      { text: 'Ración extra y mate para todos', info: 'Cuesta ganado y yerba, levanta el ánimo.', gor: function (S) { S.boskap = Math.max(0, S.boskap - 60); S.yerba = Math.max(0, S.yerba - 2); S.moral = klamp(S.moral + 10, 0, 100); return [['+', 'Doble ración de carne y mate para todos. Otra vez se oye cantar en los fogones.']]; } },
      { text: 'Dejarlos ir', info: 'Sin costo. Pueden irse más.', gor: function (S) { var d = 20 + Math.round(S.rnd() * 40); S.friska -= d; S.desert += d; return [['-', 'No se persigue a nadie. ' + d + ' hombres más desaparecen durante el día.']]; } }] },
  { id: 'karror', vikt: 3, paus: 5, villkor: function (S) { return M.zonKey(S) === 'malezal' && (S.regn || S.flodNiva > 0); }, titel: 'Las carretas se atascaron',
    text: 'Las carretas se hundieron hasta el eje en el barro. En ellas van la munición, la yerba, los cajones del cirujano y los enfermos que no pueden caminar.',
    val: [
      { text: 'Sacarlas, tarde lo que tarde', info: 'La columna avanza poco hoy.', gor: function (S) { S.dagFaktor *= 0.55; S.trott = klamp(S.trott + 3, 0, 100); return [['', 'Toda la mañana se va en sacar las carretas del barro.']]; } },
      { text: 'Dejar las carretas más pesadas', info: 'La columna avanza, pero se quedan yerba y material médico.', gor: function (S) { S.yerba = Math.max(0, S.yerba - 5); S.vardare = Math.max(4, S.vardare - 4); return [['-', 'Tres carretas con yerba y el material del cirujano quedan en el barro.']]; } }] },
  { id: 'yerbabat', vikt: 2, paus: 8, villkor: function (S) { return S.yerba <= 8 && M.zonKey(S) !== 'malezal'; }, titel: 'Una canoa del río',
    text: 'Una canoa de la patrulla fluvial paraguaya atraca en la orilla. Más abajo llega esta noche una carga de yerba y sal, si la columna espera junto al río.',
    val: [
      { text: 'Esperar la carga', info: 'Media jornada de marcha.', gor: function (S) { S.dagFaktor *= 0.5; S.yerba += 14; S.moral = klamp(S.moral + 4, 0, 100); return [['+', 'La carga llega al anochecer: yerba y sal para dos semanas.']]; } },
      { text: 'Seguir adelante', info: '', gor: function () { return [['', 'La columna no espera.']]; } }] },
  { id: 'urquiza', tvingad: true, engang: true, villkor: function (S) { return M.zonKey(S) === 'entrerios'; }, titel: 'El enviado de Urquiza',
    text: 'Un oficial del general Justo José de Urquiza, el hombre más poderoso de Entre Ríos, entra a caballo en el campamento. Urquiza no quiere saber nada de Mitre en Buenos Aires, y simpatiza con los blancos. Pero es su provincia, su ganado y sus gauchos.',
    val: [
      { text: 'Prometer no tocar una sola vaca en Entre Ríos', info: 'Sin milicias en la provincia. Tampoco forrajeo, y si rompen la promesa será peor que nunca.', gor: function (S) { S.flaggor.urquiza = 'lofte'; S.hot = klamp(S.hot - 30, 0, 100); return [['+', 'El enviado vuelve con la promesa de la columna. Las milicias de Entre Ríos no se acercan.']]; } },
      { text: 'Contestar que el ejército toma lo que necesita', info: 'Libertad para forrajear. La provincia se vuelve contra ustedes.', gor: function (S) { S.flaggor.urquiza = 'nej'; S.hot = klamp(S.hot + 25, 0, 100); return [['-', 'El enviado se va. Esa misma noche se ven jinetes en las lomas.']]; } }] },
  { id: 'bud1', engang: true, tvingad: true, villkor: function (S) { return S.dag >= 12; }, titel: 'Noticias de Paysandú',
    text: function (S) { return 'Un mensajero ha pasado las líneas brasileñas. El general Leandro Gómez resiste, pero la escuadra brasileña bombardea la ciudad desde el río y los jinetes de Flores han cortado los caminos. Según el mensaje, Paysandú aguanta hasta alrededor del ' + M.datum(S, S.frist) + '.'; },
    val: [{ text: 'Seguir', info: '', gor: function () { return []; } }] },
  { id: 'bud2', engang: true, tvingad: true, villkor: function (S) { return S.dag >= 25; }, titel: 'Más noticias de Paysandú',
    text: function (S) { var kvar = S.frist - S.dag; return 'La ciudad arde en varios lugares. Gómez manda decir que no se rinde, pero se acaba la munición. Tiempo que queda: ' + (kvar === 1 ? 'un día' : kvar + ' días') + ', y ' + Math.round(M.malKm(S) - S.km) + ' km hasta Colón.'; },
    val: [{ text: 'Seguir', info: '', gor: function () { return []; } }] }
];

// ═════════ Marschen ═════════
M.forhands = function (S, o) {
  var z = M.zon(S), t = M.TAKT[o.takt], sj = o.lamna ? 0 : M.sjuka(S) / Math.max(1, M.totalt(S));
  if (S.idag.ingenMarsch) return { km: 0, trott: 0, stopp: null };
  var km = t.km * z.fart * (S.regn ? 0.8 : 1) * (1 - 0.6 * sj) * (S.trott > 70 ? 0.85 : 1) * S.dagFaktor;
  var h = M.nastaHinder(S), stopp = null;
  if (S.km + km >= h.km) { km = Math.max(0, h.km - S.km); stopp = h; }
  var tr = t.trott;
  if (o.takt !== 'vila') tr += z.trott + (S.regn ? 4 : 0) + (S.hunger ? 5 : 0) + sj * 40 + (S.idag.hetta ? 9 : 0) + (o.furage ? 2 : 0);
  return { km: Math.round(km), trott: Math.round(tr), stopp: stopp };
};
M.marschera = function (S, o) {
  var rad = [], z = M.zon(S), r = S.rnd, f = M.forhands(S, o), n;
  if (o.lamna && M.sjuka(S) > 0) {
    n = M.sjuka(S); var v = Math.min(Math.max(0, S.vardare - 4), M.lamnaKrav(S));
    S.vardare -= v; S.lamnade += n; S.feber = S.massling = S.dys = 0; S.moral = klamp(S.moral - 5, 0, 100);
    rad.push(['', n + ' enfermos quedan en un hospital provisorio con ' + v + ' enfermeros. Ya no cuentan para esta campaña.']);
  }
  if (!S.idag.ingenMarsch) {
    S.km += f.km; S.trott = klamp(S.trott + f.trott, 0, 100);
    if (o.takt === 'vila') { S.vilade = true; rad.push(['+', 'La columna descansa. Se seca la ropa, se curan las heridas, se revisan cascos y pies.']); }
    else rad.push(['', 'La columna marchó ' + f.km + ' km' + (S.regn ? ' bajo la lluvia' : '') + '.']);
    if (o.takt !== 'vila' && !o.lamna) {
      var d = dodaSjuka(S, Math.round((S.massling * 0.007 + S.dys * 0.007 + S.feber * 0.002) * (o.takt === 'forcerad' ? 1.7 : 1) * S.T.marschDodSjuka));
      if (d) rad.push(['-', d + ' de los enfermos de las carretas murieron en la marcha.']);
    }
    if (o.takt === 'forcerad' || S.trott > 65) {
      var e = Math.round(S.friska * Math.max(0, S.trott - 50) / 3500 * (o.takt === 'forcerad' ? 1.5 : 1));
      if (e > 0) { S.friska -= e; S.desert += e; rad.push(['-', e + ' hombres se quedaron en el camino y nunca alcanzaron a la columna.']); }
    }
    if (S.idag.hetta && o.takt !== 'vila') { var h = 10 + Math.round(r() * 30); S.friska -= h; S.doda += h; rad.push(['-', h + ' hombres murieron de insolación.']); }
  }
  if (o.furage) {
    if (S.flaggor.urquiza === 'lofte' && M.zonKey(S) === 'entrerios') {
      S.flaggor.urquiza = 'brutet'; S.hot = klamp(S.hot + 45, 0, 100);
      rad.push(['-', 'La caballería arrea ganado de Urquiza. La promesa está rota, y todo Entre Ríos lo sabe antes de la noche.']);
    }
    var b = Math.round((60 + r() * 110) * z.bete); S.boskap += b; S.hot = klamp(S.hot + 7, 0, 100); S.trott = klamp(S.trott + 2, 0, 100);
    rad.push(['+', 'La caballería volvió con ' + b + ' animales. Los campesinos de la zona no olvidan quién se los llevó.']);
  }
  if (f.stopp && S.km >= f.stopp.km - 0.01) {
    if (f.stopp.mal) { S.framme = true; S.dagFramme = S.dag; rad.push(['+', 'La columna llega a ' + f.stopp.namn + '. Del otro lado del río se ve el humo de Paysandú.']); }
    else if (f.stopp.flod) { S.vidFlod = f.stopp; rad.push(['', 'La columna está ante ' + f.stopp.namn + '. Mañana tiene que cruzar.']); }
  }
  S.blot = S.regn || (M.zonKey(S) === 'malezal' && o.takt !== 'vila') || !!S.idag.vadade;
  S.hot = klamp(S.hot + 1.2 + z.hot, 0, 100);
  S.fas = 'kvall';
  return rad;
};

// ═════════ Lägerkartan ═════════
M.karta = function (S) {
  var key = Math.round(S.km);
  if (S._karta && S._karta.key === key) return S._karta;
  var zk = M.zonKey(S), r = rng(S.seed * 31 + key * 7919 + 17), W = 12, H = 8, t = [], i, x, y, k;
  for (i = 0; i < W * H; i++) t.push('.');
  function get(a, b) { return (a < 0 || b < 0 || a >= W || b >= H) ? null : t[b * W + a]; }
  function set(a, b, c) { if (a >= 0 && b >= 0 && a < W && b < H) t[b * W + a] = c; }
  function narVatten(a, b, d) { for (var yy = b - d; yy <= b + d; yy++) for (var xx = a - d; xx <= a + d; xx++) if (get(xx, yy) === '~') return true; return false; }
  var horis = zk === 'misiones' || (zk === 'malezal' && r() < 0.35), flode, ph = r() * 6;
  if (horis) { var y0 = 2 + Math.floor(r() * 4); for (x = 0; x < W; x++) set(x, Math.round(y0 + Math.sin(x * 0.55 + ph) * 1.1), '~'); flode = [1, 0]; }
  else { for (y = 0; y < H; y++) { var xx0 = W - 2 + Math.round(Math.sin(y * 0.5 + ph) * 0.7); for (x = xx0; x < W; x++) set(x, y, '~'); } flode = [0, 1]; }
  for (y = 0; y < H; y++) for (x = 0; x < W; x++) if (get(x, y) === '.' && narVatten(x, y, 1)) set(x, y, 's');
  function klump(c, n, ok) {
    for (var f = 0; f < 40; f++) {
      var sx = Math.floor(r() * W), sy = Math.floor(r() * H); if (!ok(sx, sy)) continue;
      var lista = [[sx, sy]]; set(sx, sy, c);
      for (var g = 1; g < n; g++) { var p = lista[Math.floor(r() * lista.length)], nx = p[0] + Math.floor(r() * 3) - 1, ny = p[1] + Math.floor(r() * 3) - 1; if (ok(nx, ny)) { set(nx, ny, c); lista.push([nx, ny]); } }
      return;
    }
  }
  var nE = { misiones: 1, malezal: 4, campo: 1, entrerios: 1 }[zk] + (r() < 0.5 ? 1 : 0);
  for (k = 0; k < nE; k++) klump('e', 2 + Math.floor(r() * 3), function (a, b) { var c = get(a, b); return (c === '.' || c === 's') && narVatten(a, b, 3); });
  for (y = 0; y < H; y++) for (x = 0; x < W; x++) if (get(x, y) === 's' && r() < 0.28) set(x, y, 'm');
  var nM = { misiones: 3, malezal: 1, campo: 1, entrerios: 3 }[zk];
  for (k = 0; k < nM; k++) klump('m', 2 + Math.floor(r() * 4), function (a, b) { return get(a, b) === '.'; });
  var nL = zk === 'malezal' ? 1 : 2;
  for (k = 0; k < nL; k++) klump('l', 3 + Math.floor(r() * 3), function (a, b) { return get(a, b) === '.' && !narVatten(a, b, 2); });
  var vindar = [[-1, 1, 'noreste'], [0, 1, 'norte'], [-1, 0, 'este'], [1, 1, 'noroeste']], v = vindar[Math.floor(r() * (zk === 'campo' ? 3 : 4))];
  S._karta = { key: key, W: W, H: H, t: t, flode: flode, vind: [v[0], v[1]], vindNamn: v[2] };
  return S._karta;
};

// ═════════ Bedömning av ett läger ═════════
// L = [{typ, x, y}]. Returnerar risker (lägre är bättre) och kvaliteter (högre är bättre) samt förklaringar.
M.bedom = function (S, K, L) {
  var W = K.W, z = M.zon(S), rad = [], i, j;
  function T(x, y) { return (x < 0 || y < 0 || x >= W || y >= K.H) ? null : K.t[y * W + x]; }
  function d(a, b) { return Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y)); }
  function narTerr(p, c, n) { for (var yy = p.y - n; yy <= p.y + n; yy++) for (var xx = p.x - n; xx <= p.x + n; xx++) if (T(xx, yy) === c) return true; return false; }
  function avstTerr(p, c) { for (var n = 0; n < 12; n++) if (narTerr(p, c, n)) return n; return 12; }
  function av(typ) { return L.filter(function (s) { return s.typ === typ; }); }
  function min(lista, p) { var m = 99; lista.forEach(function (q) { m = Math.min(m, d(p, q)); }); return m; }
  var forl = av('forl'), kok = av('kok'), lat = av('lat'), vat = av('vat')[0], laz = av('laz')[0], fal = av('fal')[0], vakt = av('vakt');
  function bra(t) { rad.push(['+', t]); } function dalig(t) { rad.push(['-', t]); }
  var nForl = Math.max(1, forl.length);

  // 1. Feber: mygg vid träsk, vatten, skog. Höjder är bäst.
  var fb = 0, vidTrask = 0, paHojd = 0, iSkog = 0, paStrand = 0;
  forl.forEach(function (p) {
    var x = 0, c = T(p.x, p.y);
    if (narTerr(p, 'e', 1)) { x += 0.45; vidTrask++; }
    if (narTerr(p, '~', 1)) x += 0.22;
    if (c === 's') { x += 0.12; paStrand++; }
    if (c === 'm' || narTerr(p, 'm', 0)) { x += 0.18; iSkog++; }
    if (c === 'l') { x -= 0.35; paHojd++; }
    fb += Math.max(-0.2, x);
  });
  var feber = Math.max(0.25, (0.45 + fb / nForl) * z.mygg * (S.regn ? 1.25 : 1));
  if (vidTrask) dalig(vidTrask + ' de los alojamientos quedaron junto al estero. Los mosquitos llegaron al anochecer, y con ellos la fiebre.');
  if (paHojd >= nForl / 2) bra('Las carpas en la loma: el viento mantuvo lejos a los mosquitos.');
  else if (!vidTrask && !paStrand) bra('Las carpas quedaron en seco, a cierta distancia del agua y del estero.');

  // 2. Mässling: trängsel, gemensamma grytor och isolering av de sjuka.
  var gr = 0; forl.forEach(function (p) { forl.forEach(function (q) { if (p !== q && d(p, q) <= 1) gr++; }); });
  var trang = gr / nForl, matTrang = Math.max(0, forl.length / Math.max(1, kok.length) - 1) / 4, iso = 0;
  if (laz) { var dl = min(forl, laz); iso = dl >= 4 ? 0.85 : dl === 3 ? 0.7 : dl === 2 ? 0.45 : 0.15; iso = Math.min(0.95, iso + S.T.isoleringBonus); }
  var mass = (0.45 + trang * 0.28 + matTrang * 0.9 + (kok.length ? 0 : 0.4)) * (1 - iso * 0.6) * (S.idag.isolera ? 0.7 : 1);
  if (trang >= 2.5) dalig('Las carpas estaban apretadas en un solo bloque. El sarampión pasó de carpa en carpa.');
  else if (trang <= 1) bra('Los batallones quedaron separados. Al contagio le costó pasar de uno a otro.');
  if (!kok.length) dalig('Sin cocinas: cada uno asó su carne donde estaba, y nadie hirvió el agua.');
  else if (matTrang >= 0.75) dalig('Todo el ejército hizo fila en las mismas ollas, enfermos y sanos revueltos.');
  else if (kok.length >= Math.ceil(forl.length / 2)) bra('Cada batallón cocinó en su propia cocina.');
  if (!laz) dalig('Sin hospital: los enfermos quedaron entre los sanos.');
  else if (iso >= 0.7) bra('El hospital quedó apartado de las carpas.');
  else if (iso <= 0.15) dalig('El hospital quedó pegado al alojamiento. No protegió a nadie.');

  // 3. Dysenteri: latriner, vattnet, veden.
  var dys = 0.45;
  if (!lat.length) { dys += 1.0; dalig('Sin letrinas: los soldados iban donde estaban, y la lluvia lo desparramó todo.'); }
  else {
    if (lat.some(function (p) { return min(forl, p) <= 0 || min(forl, p) === 1; })) { dys += 0.25; dalig('Una letrina quedó pegada a las carpas.'); }
    if (kok.length && lat.some(function (p) { return min(kok, p) <= 2; })) { dys += 0.55; dalig('La letrina quedó cerca de la cocina. Las moscas iban de una a otra.'); }
    if (S.regn && lat.some(function (p) { return narTerr(p, '~', 1); })) { dys += 0.3; dalig('La lluvia arrastró al agua la letrina de la orilla.'); }
  }
  var vatOk = false;
  if (!vat) { dys += 0.5; dalig('Sin toma de agua: bebieron del charco más cercano.'); }
  else {
    var vidFlod = narTerr(vat, '~', 1);
    if (!vidFlod) { dys += 0.6; dalig('La toma de agua no estaba en agua corriente.'); }
    var upp = function (p, nara) {   // ligger p uppströms vattenplatsen, så att det rinner dit?
      if (!narTerr(p, '~', 2)) return false;
      var dx = vat.x - p.x, dy = vat.y - p.y, proj = dx * K.flode[0] + dy * K.flode[1];
      return (proj > 0 && d(p, vat) <= 7) || d(p, vat) <= nara;
    };
    var latUpp = lat.filter(function (p) { return upp(p, 2); }).length, falUpp = fal && upp(fal, 1);
    if (latUpp) { dys += S.T.uppstromsHalv ? 0.45 : 0.9; dalig('La letrina quedó aguas arriba de la toma. Todo escurrió derecho al agua que bebían.'); }
    if (falUpp) { dys += 0.35; dalig('El ganado pisoteó el agua, aguas arriba de la toma.'); }
    if (vidFlod && !latUpp && !falUpp) { vatOk = true; bra('El agua se sacó aguas arriba de todo lo demás.'); }
    if (narTerr(vat, 'e', 1)) { dys += 0.15; dalig('La toma de agua quedó junto al estero.'); }
  }
  var vedNara = kok.filter(function (p) { return narTerr(p, 'm', 2); }).length;
  if (kok.length && vedNara === kok.length) { dys -= 0.15 * z.ved; bra('El monte quedó cerca de las cocinas. Hubo leña para hervir el agua.'); }
  else if (kok.length && !vedNara) { dys += 0.2; dalig('Lejos del monte: la leña no alcanzó para hervir el agua.'); }
  dys = Math.max(0.2, dys);

  // 4. Vila: vägen till vattnet, översvämning, lukt, arbete.
  var vila = 1, dv = 0;
  forl.forEach(function (p) { dv += vat ? d(p, vat) : avstTerr(p, '~') + 2; });
  dv /= nForl;
  if (dv > 4) { vila -= Math.min(0.3, (dv - 4) * 0.06); dalig('El agua quedaba lejos. Los aguateros caminaron toda la noche.'); }
  if (paStrand && S.regn) { vila -= 0.3 * paStrand / nForl + 0.1; feber *= 1.15; dalig('La lluvia: las carpas de la pradera baja amanecieron en el agua.'); }
  var iTrask = forl.filter(function (p) { return T(p.x, p.y) === 'e'; }).length;
  if (iTrask) { vila -= 0.35 * iTrask / nForl; feber *= 1.2; dalig('Carpas en medio del estero. Nadie durmió seco.'); }
  if (paHojd) vila += 0.05;
  if (kok.length > 2) vila -= 0.03 * (kok.length - 2);
  var luktar = function (p) { var cx = 0, cy = 0; forl.forEach(function (q) { cx += q.x; cy += q.y; }); cx /= nForl; cy /= nForl; return (cx - p.x) * K.vind[0] + (cy - p.y) * K.vind[1] > 0.5 && min(forl, p) <= 3; };
  if (lat.some(luktar)) { vila -= 0.06; dalig('El viento llevó el hedor de la letrina por todo el campamento.'); }
  if (S.idag.dubbelvakt) vila -= 0.08;
  vila = klamp(vila, 0.2, 1.05);

  // 5. Säkerhet: ryttarna kommer från väster.
  var tackt = 0, rader = 0, skog = iSkog / nForl;
  for (j = 0; j < K.H; j++) {
    var ser = vakt.some(function (p) { var n = T(p.x, p.y) === 'l' ? 4 : 2; return Math.abs(p.y - j) <= n && p.x <= n + 1; });
    rader++; if (ser) tackt++;
  }
  var sak = 0.25 + 0.6 * tackt / rader + 0.15 * skog + (S.idag.dubbelvakt ? 0.2 : 0);
  var falUtsatt = !!fal && min(forl.concat(vakt), fal) > 2;
  if (!vakt.length) dalig('Ningún puesto de guardia al oeste, de donde vinieron los jinetes.');
  else if (tackt / rader >= 0.75) bra('Los puestos de guardia veían todo el lado oeste.');
  if (falUtsatt) dalig('El corral quedó lejos de las carpas y los guardias.');
  sak = klamp(sak, 0.1, 1);

  // 6. Torkställningar och blöta kläder
  var tork = av('tork');
  if (S.blot) {
    if (!tork.length || !S.torkQ) { feber += 0.12; vila -= 0.08; dalig('La ropa estaba mojada de la marcha del día, y nadie tuvo dónde secarla. Mañana, la misma ropa mojada.'); }
    else {
      var vidEld = kok.length && tork.some(function (p) { return min(kok, p) <= 1; }), q = S.torkQ * S.T.torkFaktor * (tork.length >= 2 ? 1 : 0.7) * (vidEld ? 1.25 : 1);
      if (S.regn && !vidEld) q *= 0.4;
      q = Math.min(1.3, q);
      feber -= 0.12 * q; vila += 0.06 * q;
      if (S.torkQ < 0.35) dalig('Los tendederos se vinieron abajo en la noche, y la ropa terminó en el barro.');
      else if (q >= 0.8) bra('Los tendederos junto al fuego: los soldados tuvieron ropa seca por la mañana.');
      else if (S.regn && !vidEld) dalig('Llovió, y los tendederos estaban lejos del fuego. La ropa no se secó.');
      else bra('Los tendederos cumplieron, aunque no todo alcanzó a secarse.');
      if (S.torkTid > 20) vila -= Math.min(0.15, (S.torkTid - 20) * 0.006);      // billigaste bygget tar 17–20 minuter: allt därutöver tas från sömnen
      if (S.torkTid > 30) { dalig('Los tendederos llevaron mucho tiempo. Los soldados se acostaron tarde.'); }
    }
  }
  feber = Math.max(0.15, feber * S.T.feberRisk); mass *= S.T.massRisk; dys *= S.T.dysRisk; vila = klamp(vila, 0.2, 1.1);

  // 7. Bete
  var bete = 0.45;
  if (fal) {
    var c = T(fal.x, fal.y);
    bete = { '.': 1, 'l': 0.9, 's': 0.85, 'm': 0.45, 'e': 0.3 }[c] || 0.5;
    if (avstTerr(fal, '~') > 3) { bete -= 0.25; dalig('Al ganado le quedaba lejos el agua.'); }
    if (bete >= 0.8 && !falUtsatt) bra('El ganado tuvo buen pasto y agua.');
  } else dalig('Sin corral: el ganado anduvo suelto toda la noche.');
  bete = klamp(bete * z.bete, 0.1, 1.1);

  return { feber: feber, mass: mass, dys: dys, vila: vila, sak: sak, bete: bete, laz: !!laz, falUtsatt: !fal || falUtsatt, vatOk: vatOk, rader: rad };
};
M.BIVACK = function (S) {
  var z = M.zon(S);
  return { feber: (0.8 * z.mygg * (S.regn ? 1.3 : 1) + (S.blot ? 0.12 : 0)) * S.T.feberRisk, mass: 1.05 * (S.idag.isolera ? 0.7 : 1) * S.T.massRisk, dys: 1.3 * S.T.bivackDys * S.T.dysRisk, vila: 0.62 - (S.regn ? 0.12 : 0), sak: 0.35 + (S.idag.dubbelvakt ? 0.2 : 0), bete: 0.5 * z.bete, laz: false, falUtsatt: true,
    rader: [['-', 'Vivac junto al camino: ningún orden con el agua, las letrinas ni los enfermos. Pero tampoco nadie tuvo que cavar nada.']] };
};
M.NATTMARSCH = function (S) {
  return { feber: 0.55, mass: 0.6, dys: 0.75, vila: 0, sak: 0.8, bete: 0.3, laz: false, falUtsatt: false,
    rader: [['', 'La columna siguió marchando en la oscuridad. Nadie durmió, pero tampoco nadie se enfermó por el campamento.']] };
};
M.nattKm = function (S) {
  var z = M.zon(S), km = 11 * z.fart * (S.regn ? 0.75 : 1), h = M.nastaHinder(S);
  if (S.framme || S.vidFlod) return 0;
  return Math.round(Math.min(km, Math.max(0, h.km - S.km)));
};

// ═════════ Natten ═════════
M.natt = function (S, val, L) {
  var r = S.rnd, z = M.zon(S), B, rad = [], T = S.T, hung = S.hunger ? 1 + 0.5 * T.hungerFaktor : 1;
  if (val === 'lager') B = M.bedom(S, M.karta(S), L || []);
  else if (val === 'bivack') B = M.BIVACK(S);
  else B = M.NATTMARSCH(S);
  rad = rad.concat(B.rader);
  if (val === 'lager') S.layout = { key: M.karta(S).key, L: (L || []).map(function (s) { return { typ: s.typ, x: s.x, y: s.y }; }) };
  if (val === 'nattmarsch') {
    var nk = M.nattKm(S); S.km += nk; rad.push(['', 'La marcha nocturna sumó ' + nk + ' km.']);
    var h = M.nastaHinder(S);
    if (S.km >= h.km - 0.01) { if (h.mal) { S.framme = true; S.dagFramme = S.dag; } else if (h.flod) S.vidFlod = h; }
  }
  // vila
  var dt = val === 'nattmarsch' ? 15 : -(val === 'lager' ? 20 : 12) * B.vila - (S.vilade ? 14 : 0);
  S.trott = klamp(S.trott + dt, 0, 100);
  var tf = S.trott > 75 ? 1.4 : 1;
  // nya sjuka
  var tot = Math.max(1, M.totalt(S)), mottagl = Math.max(0, S.friska - S.immuna);
  var nyF = Math.round(S.friska * 0.0042 * B.feber * tf * (0.7 + r() * 0.6));
  var nyM = Math.round(mottagl * (S.massling / tot) * 0.7 * B.mass * tf * (0.7 + r() * 0.6));
  var nyD = Math.round(S.friska * 0.004 * B.dys * hung * tf * (0.7 + r() * 0.6));
  nyM = Math.min(nyM, mottagl); var summa = nyF + nyM + nyD;
  if (summa > S.friska) { var k = S.friska / summa; nyF = Math.floor(nyF * k); nyM = Math.floor(nyM * k); nyD = Math.floor(nyD * k); }
  S.friska -= nyF + nyM + nyD; S.feber += nyF; S.massling += nyM; S.dys += nyD;
  // vård, tillfrisknande, död
  var sj = M.sjuka(S), kap = S.vardare * 30 * T.vardKap * (val === 'lager' ? (B.laz ? 1 : 0.4) : val === 'bivack' ? 0.3 : 0), c = sj ? Math.min(1, kap / sj) : 1;
  var rf = val === 'nattmarsch' ? 0.35 : 1;
  var reF = Math.round(S.feber * (0.09 + 0.1 * c + T.feberTillfrisk) * rf), reM = Math.round(S.massling * (0.08 + 0.06 * c) * rf), reD = Math.round(S.dys * (0.06 + 0.08 * c + T.dysTillfrisk) * (B.dys < 0.6 ? 1.25 : 1) * rf);
  var blot = S.regn && !(val === 'lager' && B.laz), df = (val === 'nattmarsch' ? 1.4 : 1) * T.dodsFaktor;
  var dF = Math.round(S.feber * 0.004 * hung * df), dM = Math.round(S.massling * 0.016 * (1 - 0.55 * c) * (blot ? 1.4 : 1) * hung * df), dD = Math.round(S.dys * 0.013 * (1 - 0.5 * c) * hung * df);
  reF = Math.min(reF, S.feber - dF); reM = Math.min(reM, S.massling - dM); reD = Math.min(reD, S.dys - dD);
  S.feber -= reF + dF; S.massling -= reM + dM; S.dys -= reD + dD; S.friska += reF + reM + reD; S.immuna += reM;
  var doda = dF + dM + dD; S.doda += doda;
  // räd
  var chans = S.hot / 100 * 0.45 * (1 - B.sak);
  if (r() < chans) {
    var bf = B.falUtsatt ? Math.round(90 + r() * 170) : Math.round(10 + r() * 40), dr = Math.round(5 + r() * 25);
    S.boskap = Math.max(0, S.boskap - bf); S.friska -= dr; S.doda += dr; doda += dr; S.moral = klamp(S.moral - 4, 0, 100);
    rad.push(['-', 'Jinetes correntinos entraron en el campamento en la oscuridad. ' + dr + ' hombres muertos y ' + bf + ' animales arreados.']);
  } else if (S.hot > 35 && B.sak >= 0.7) rad.push(['+', 'Se vieron jinetes en las lomas a la luz de la luna, pero los guardias los mantuvieron lejos.']);
  // mat
  var at = Math.ceil(M.totalt(S) / 160 * T.atFaktor), strov = Math.round(S.boskap * 0.016 * Math.max(0, 1 - B.bete));
  S.boskap = Math.max(0, S.boskap - at - strov);
  if (strov >= 15) rad.push(['-', strov + ' animales se perdieron en la noche.']);
  var varHungrig = S.hunger; S.hunger = S.boskap <= 0;
  if (S.hunger) rad.push(['-', 'Se acabó el ganado. Los soldados comen naranjas de los árboles y mascan correas de cuero.']);
  else if (varHungrig) rad.push(['+', 'Hay carne otra vez.']);
  S.yerba = Math.max(0, S.yerba - 1);
  // moral och desertering
  var dm = 0;
  if (val === 'lager' && B.vila > 0.8) dm += 1;
  if (val !== 'nattmarsch') dm += T.moralNatt;
  if (S.trott > 50) dm -= 1;
  if (S.yerba === 0) { dm -= 3; if (r() < 0.4) rad.push(['-', 'Se acabó la yerba. Sin mate hay silencio en los fogones.']); }
  if (S.hunger) dm -= 8;
  if (S.trott > 80) dm -= 3;
  dm -= doda / 50;
  S.moral = klamp(S.moral + dm, 0, 100);
  var harda = S.flaggor.harda && S.flaggor.harda >= S.dag ? 0.5 : 1;
  var des = Math.round(S.friska * (Math.max(0, 45 - S.moral) / 2500 + Math.max(0, S.trott - 82) / 3000) * harda);
  if (des > 0) { S.friska -= des; S.desert += des; rad.push(['-', des + ' hombres desertaron en la oscuridad.']); }
  S.immuna = Math.min(S.immuna, S.friska);
  S.senaste = { val: val, nyF: nyF, nyM: nyM, nyD: nyD, frisk: reF + reM + reD, doda: doda, des: des, at: at + strov, B: B };
  S.historik.push({ dag: S.dag, km: Math.round(S.km), friska: S.friska, sjuka: M.sjuka(S), trott: Math.round(S.trott), moral: Math.round(S.moral), val: val });
  S.dag++; S.vilade = false;
  if (S.framme) M.avsluta(S, 'framme');
  else if (S.friska < 2500) M.avsluta(S, 'upplost');
  else if (S.dag > S.frist + 4) M.avsluta(S, 'sent');
  else S.fas = 'morgon';
  return rad;
};

// Ritningen till torkställningen: kvalitet 0–1 och byggtid i minuter (från verkstaden).
M.ritning = function (S, q, tid) { S.torkQ = klamp(q, 0, 1); S.torkTid = tid; };

// Kajmanjakt: erbjuds vissa kvällar vid träsk och floder. Utfallet kommer från minispelet.
function hash2(a, b) { var h = Math.imul(a ^ 0x9e3779b9, 0x85ebca6b) ^ Math.imul(b + 0x632be5ab, 0xc2b2ae35); h ^= h >>> 13; h = Math.imul(h, 0x27d4eb2f); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
M.jaktMojlig = function (S) {
  if (S.fas !== 'kvall' || S.idag.jagat || S.framme) return false;
  if (S.senJakt && S.dag - S.senJakt < 3) return false;
  var z = M.zonKey(S); if (!(z === 'malezal' || S.vidFlod || z === 'campo')) return false;
  return hash2(S.seed, S.dag) < (z === 'malezal' ? 0.5 : 0.3);
};
M.jakt = function (S, res) {
  var n = res.fangst || 0, sk = Math.min(res.skadade || 0, S.friska), rad = [];
  S.idag.jagat = true; S.senJakt = S.dag;
  S.boskap += n * 3; S.moral = klamp(S.moral + Math.min(8, n * 2) - (sk ? 2 : 0) - (n ? 0 : 1), 0, 100);
  S.friska -= sk; S.feber += sk; S.trott = klamp(S.trott + 1, 0, 100);
  if (n) rad.push(['+', n + (n === 1 ? ' yacaré' : ' yacarés') + ' salieron de la laguna. La carne de la cola alcanza para el banquete de una compañía, y todo el campamento habla de la caza.']);
  else rad.push(['', 'Los cazadores volvieron con las manos vacías y embarrados hasta la cintura.']);
  if (sk) rad.push(['-', sk + (sk === 1 ? ' hombre fue mordido' : ' hombres fueron mordidos') + ' y están con fiebre por las heridas.']);
  return rad;
};

M.avsluta = function (S, orsak) {
  var sv = M.stridsvarde(S), g = S.sc.grans, grad;
  if (orsak === 'upplost' || orsak === 'sent') grad = 'nederlag';
  else if (S.dagFramme > S.frist) grad = sv >= g.seger ? 'taktisk' : 'nederlag';
  else grad = sv >= g.lysande ? 'lysande' : sv >= g.seger ? 'seger' : sv >= g.taktisk ? 'taktisk' : 'nederlag';
  S.over = { grad: grad, orsak: orsak, stridsvarde: sv, sen: S.framme && S.dagFramme > S.frist };
  S.fas = 'slut';
};

if (typeof module !== 'undefined' && module.exports) module.exports = FT;
})(typeof window !== 'undefined' ? window : globalThis);
