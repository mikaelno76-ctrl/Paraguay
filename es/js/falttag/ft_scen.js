/* Fälttåget – slagen. FT.SCEN = spelbara slag, FT.KAMPANJ = hela trädet med alla
   historiska slag och de hypotetiska grenarna.
   Kartrader: en bokstav per hexruta, se FT.TERR i ft_regler.js.
   Förband: [typ, namn, kolumn, rad, {exp, str, grav, res, karna}].
   OBS: förbandsnummer och exakta uppställningar är ungefärliga, inte en fullständig slagordning. */
(function (root) {
'use strict';
var FT = root.FT;
FT.SCEN = {};
function rad(kol, r0, r1) { var ut = []; for (var r = r0; r <= r1; r++) ut.push([kol, r]); return ut; }

// ═══════════════ ESTERO BELLACO, 2 maj 1866 ═══════════════
FT.SCEN.bellaco = {
  id: 'bellaco', kort: 'Díaz sorprende a la vanguardia de Flores por los pasos del estero, toma cuatro cañones y después tiene que volver a casa.', namn: 'Estero Bellaco', datum: '2 de mayo de 1866', plats: 'Ñeembucú, sur del Paraguay', befal: 'diaz', befalNamn: 'Coronel José Eduvigis Díaz',
  hist: 'Los aliados acaban de cruzar el Paraná, y la vanguardia del general Flores acampa en el borde sur del estero. Al mediodía, el coronel Díaz irrumpió por los pasos y la tomó por sorpresa. Se capturaron cuatro cañones y varios carros con armas modernas. Pero Díaz persiguió demasiado lejos, los brasileños de Osório alcanzaron a llegar, y los paraguayos fueron rechazados con graves pérdidas.',
  uppdrag: 'Toma el campamento de Flores y la batería La Hitte, y lleva después la división de vuelta al norte del estero. La batalla termina cuando todos han vuelto con el botín, o cuando pasa el octavo turno. Las unidades que queden entonces al sur del estero se dan por perdidas.',
  tips: 'La vanguardia duerme el primer turno. Los cohetes aplastan al enemigo contra el suelo, después asalta la infantería. En el turno 3 llega Osório, en el 5 los argentinos: no te quedes demasiado.',
  turer: 8, forst: 'py', prestige: { py: 40, al: 60 },
  karta: [
    'mmmpp..pmmmpp.ppmm',
    'mmpp...ppmm...p.mm',
    'pp..p......p.....p',
    'LeeebeeeebeeeeebeL',
    'LLeebeeepbee.eebee',
    '.p..c....c.l...c.p',
    '..p....p....pp....',
    'p....pp....p....pp',
    '...p......p..m....',
    '.mm...p.....mm..p.',
    '.m..p....p....p...',
    '....pp......p.....'],
  vagar: [rad(9, 0, 11), rad(4, 2, 5), rad(15, 2, 5)],
  mal: [
    { id: 'lager', q: 9, r: 5, namn: 'Campamento de Flores', agare: 'al', v: 30 },
    { id: 'batteri', q: 11, r: 5, namn: 'La batería La Hitte', agare: 'al', v: 30 }],
  etiketter: [[4, 3, 'Paso Piris'], [9, 3, 'Paso Sidra'], [15, 3, 'Paso Carreta'], [12, 4, 'ESTERO BELLACO', 1], [5, 0, 'De vuelta a las líneas propias', 1]],
  enheter: [
    ['inf_py', 'Batallón 40', 9, 2, { exp: 150, karna: 'bat40' }], ['inf_py', 'Batallón 7', 8, 2], ['inf_py', 'Batallón 13', 10, 2],
    ['inf_py', 'Batallón 6', 4, 2], ['inf_py', 'Batallón 12', 15, 2],
    ['cav_py', 'Regimiento 13', 5, 2], ['cav_py', 'Regimiento 21', 14, 2], ['coh_py', 'Cohetes Congreve', 9, 1],
    ['inf_uy', 'Florida', 9, 5, { exp: 150 }], ['inf_uy', '24 de Abril', 8, 6], ['inf_uy', 'Libertad', 10, 6],
    ['art_br', 'La batería La Hitte', 11, 5], ['inf_br', '7º Voluntários', 4, 5], ['inf_br', '21º Voluntários', 15, 5],
    ['cav_uy', 'La escolta de Flores', 9, 7]],
  forst_trupper: [
    { tur: 3, sida: 'al', text: '¡Los brasileños de Osório suben desde el sur!', enheter: [
      ['inf_br', '1º de Linha', 8, 11], ['inf_br', '13º de Linha', 9, 11], ['inf_br', '26º Voluntários', 10, 11], ['cav_br', '2º Cavalaria', 7, 11], ['art_br', 'Batería Osório', 9, 10]] },
    { tur: 5, sida: 'al', text: '¡Se ven columnas argentinas al sudeste!', enheter: [
      ['inf_ar', '1º de Línea', 14, 11], ['inf_ar', 'Guardia Nacional', 15, 11], ['inf_ar', '4º de Línea', 16, 11], ['cav_ar', 'Regimiento 1', 13, 11]] }],
  ai: { al: { stans: 'anfall', sover: 1 } },
  seger: { sida: 'py', typ: 'hall', slut: [[2, 'seger']] },
  dom: function (G, helTur, x) {
    var tagna = 0, hemma = 0, borta = false;
    G.mal.forEach(function (m) { if (m.tagen) tagna++; });
    G.enh.forEach(function (u) { if (u.alive && u.sida === 'py') { if (u.r <= 2) hemma += u.str; else borta = true; } });
    if (!x.levP) return 'nederlag';
    if (!((helTur && G.tur >= G.scen.turer) || !x.levE || (helTur && tagna >= 1 && !borta))) return null;
    var andel = hemma / G.start.py;
    if (tagna === 2 && andel >= 0.7) return 'lysande';
    if (tagna === 2 && andel >= 0.45) return 'seger';
    if (tagna >= 1 && andel >= 0.45) return 'taktisk';
    return 'nederlag';
  },
  malText: function (G) { var t = 0, h = 0; G.mal.forEach(function (m) { if (m.tagen) t++; }); G.enh.forEach(function (u) { if (u.alive && u.sida === 'py' && u.r <= 2) h += u.str; }); return 'Botín ' + t + '/2 · en casa ' + Math.round(100 * h / G.start.py) + ' %'; },
  efter: {
    lysande: 'Los cañones, los carros y las banderas ya cruzaron los pasos antes de que llegue Osório, y la división está casi intacta. Esta es la batalla que Díaz debió haber librado.',
    seger: 'El campamento y la batería están saqueados y la división está en casa. El botín es el mismo que en la realidad, pero costó menos.',
    taktisk: 'El botín llegó a casa, pero a un precio alto. Más o menos así ocurrió de verdad: un asalto audaz que costó más de lo que dio.',
    nederlag: 'Demasiado de la división quedó al sur del estero. El botín no lo valía.' },
  nasta: { lysande: 'tuyuti', seger: 'tuyuti', taktisk: 'tuyuti', nederlag: 'tuyuti' }
};

// ═══════════════ TUYUTÍ, 24 maj 1866 ═══════════════
FT.SCEN.tuyuti = {
  id: 'tuyuti', kort: 'López lanza casi todo el ejército contra el campamento aliado. La mayor batalla campal de Sudamérica, y la peor derrota del Paraguay.', namn: 'Primera batalla de Tuyutí', datum: '24 de mayo de 1866', plats: 'Tuyutí, sur del Paraguay', befal: 'lopez', befalNamn: 'Mariscal Francisco Solano López',
  hist: 'López lanzó casi todo el ejército contra el campamento aliado de Tuyutí. Las columnas debían atacar al mismo tiempo desde varios lados, pero Barrios llegó agotado y con retraso a través del monte del Sauce, y el cohete de señal subió recién poco antes de las doce. Los ataques fueron triturados uno por uno, sobre todo frente a los cañones rayados de Mallet. Fue la mayor batalla campal de Sudamérica.',
  uppdrag: 'Toma al menos tres de los cinco objetivos antes de que termine el turno doce. Los cinco a más tardar en el turno diez dan una victoria brillante. La columna de Barrios sale del monte al oeste recién en el turno 3: espéralo, o ataca de una vez.',
  tips: 'No asaltes de frente la batería de Mallet. Aplástala con cohetes, o tómala por el costado. La caballería rinde más contra unidades en campo abierto.',
  turer: 12, forst: 'py', prestige: { py: 80, al: 120 },
  karta: [
    'mmmmpp...pp....pp...pppp',
    'mmmmp....p......p....ppp',
    'mmmmeeeebeeeeebeeeeebeee',
    'mmmeeeeebeeeeebeepeebeee',
    'mmm.e.......p...pe....ep',
    'mmm......p..........p..e',
    'Lmm..t...fft.....p.....e',
    'LLm.p..........l.....p.e',
    'LLm........c.......c..pe',
    'eLm..p.................e',
    'eem...c....p....p....pee',
    'eemm........c.........ee',
    'eeemm.....p......p...eee',
    'eeeem....LLc.........eee',
    'eeeeeeepeLLLeeepeeebeeee',
    'eeeeeeeeeeLeeeeeeeebeeee'],
  vagar: [rad(8, 0, 4), rad(14, 0, 4), rad(20, 0, 4), rad(19, 13, 15), [[11, 13], [12, 13], [13, 13], [14, 13], [15, 13], [16, 13], [17, 13], [18, 13]], rad(11, 9, 12), [[6, 10], [7, 10], [8, 10], [9, 10], [10, 10]]],
  etiketter: [[1, 3, 'MONTE DEL SAUCE', 1], [4, 8, 'Potrero Piris', 1], [8, 2, 'Paso Gómez'], [14, 2, 'Paso Fernández'], [20, 2, 'Paso Yataytí Corá'], [11, 3, 'ESTERO BELLACO DEL NORTE', 1], [10, 14, 'Laguna Tuyutí', 1], [16, 15, 'ESTERO BELLACO DEL SUR', 1]],
  mal: [
    { id: 'mallet', q: 10, r: 6, namn: 'La batería de Mallet', agare: 'al', v: 40 },
    { id: 'flores', q: 11, r: 8, namn: 'Campamento de Flores', agare: 'al', v: 30 },
    { id: 'osorio', q: 6, r: 10, namn: 'Campamento de Osório', agare: 'al', v: 30 },
    { id: 'argentina', q: 19, r: 8, namn: 'Campamento argentino', agare: 'al', v: 30 },
    { id: 'depan', q: 11, r: 13, namn: 'El depósito de la laguna', agare: 'al', v: 40 }],
  enheter: [
    // Díaz (mitten, Paso Gómez)
    ['inf_py', 'Batallón 40', 8, 1, { exp: 150, karna: 'bat40', kol: 'Díaz' }], ['inf_py', 'Batallón 6', 7, 1, { kol: 'Díaz' }], ['inf_py', 'Batallón 7', 8, 0, { kol: 'Díaz' }], ['inf_py', 'Batallón 9', 7, 0, { kol: 'Díaz' }],
    ['cav_py', 'Regimiento 13', 6, 1, { kol: 'Díaz' }], ['art_py', 'Batería Bruguez', 6, 0, { kol: 'Díaz' }],
    // Marcó (mitten höger)
    ['inf_py', 'Batallón 12', 14, 1, { kol: 'Marcó' }], ['inf_py', 'Batallón 13', 13, 1, { kol: 'Marcó' }], ['inf_py', 'Batallón 20', 14, 0, { kol: 'Marcó' }], ['inf_py', 'Batallón 36', 13, 0, { kol: 'Marcó' }],
    ['coh_py', 'Cohetes Marcó', 15, 1, { kol: 'Marcó' }],
    // Resquín (öster, rytteriet)
    ['cav_py', 'Acá Carayá', 20, 1, { exp: 150, karna: 'carayá', kol: 'Resquín' }], ['cav_py', 'Regimiento 3', 19, 1, { kol: 'Resquín' }], ['cav_py', 'Regimiento 8', 20, 0, { kol: 'Resquín' }], ['cav_py', 'Regimiento 21', 19, 0, { kol: 'Resquín' }],
    ['inf_py', 'Batallón 3', 18, 1, { kol: 'Resquín' }], ['inf_py', 'Batallón 38', 18, 0, { kol: 'Resquín' }], ['coh_py', 'Cohetes Resquín', 17, 1, { kol: 'Resquín' }],
    // Flores förtrupp och Mallet
    ['inf_uy', 'Florida', 8, 5, { exp: 200, grav: 1 }], ['inf_uy', '24 de Abril', 10, 5, { grav: 1 }], ['inf_br', '5º Voluntários', 12, 5, { grav: 1 }],
    ['art_br', 'Mallet I', 9, 6, { exp: 200 }], ['art_br', 'Mallet II', 10, 6, { exp: 200 }], ['inf_br', '2º Voluntários', 11, 6], ['inf_br', '4º Voluntários', 5, 6],
    // Osórios brasilianare (vänster)
    ['inf_br', '6º Voluntários', 4, 7, { grav: 1 }], ['inf_br', '1º de Linha', 6, 7, { grav: 1 }], ['inf_br', '8º de Linha', 4, 9], ['art_br', 'Batería Sampaio', 7, 7],
    ['inf_br', '13º de Linha', 6, 10], ['cav_br', '2º Cavalaria', 5, 11, { res: true }], ['cav_br', '3º Cavalaria', 8, 10, { res: true }],
    // Mitten bakom
    ['inf_br', '9º Voluntários', 11, 8], ['inf_br', '11º Voluntários', 9, 8, { res: true }], ['inf_br', '26º Voluntários', 10, 9, { res: true }], ['inf_br', '16º de Linha', 13, 9, { res: true }],
    // Argentinarna (höger)
    ['inf_ar', '1º de Línea', 14, 6, { grav: 1 }], ['inf_ar', '4º de Línea', 16, 6, { grav: 1 }], ['inf_ar', '6º de Línea', 18, 6, { grav: 1 }], ['art_ar', 'Batería Vedia', 15, 7], ['inf_ar', 'Legión Militar', 17, 7],
    ['inf_ar', 'Guardia Nacional 1', 19, 8], ['inf_ar', 'Guardia Nacional 2', 16, 9, { res: true }], ['cav_ar', 'Regimiento 1', 20, 9, { res: true }], ['cav_ar', 'Regimiento 3', 18, 10, { res: true }],
    ['inf_ar', 'Guardia Nacional 3', 12, 11], ['inf_br', '30º Voluntários', 11, 13]],
  forst_trupper: [
    { tur: 3, sida: 'py', text: '¡La columna de Barrios sale del monte del Sauce, al oeste!', enheter: [
      ['inf_py', 'Batallón 4', 2, 4, { kol: 'Barrios' }], ['inf_py', 'Batallón 10', 2, 5, { kol: 'Barrios' }], ['inf_py', 'Batallón 27', 2, 6, { kol: 'Barrios' }], ['inf_py', 'Batallón 30', 2, 7, { kol: 'Barrios' }], ['inf_py', 'Batallón 37', 2, 8, { kol: 'Barrios' }],
      ['cav_py', 'Regimiento 9', 2, 9, { kol: 'Barrios' }], ['coh_py', 'Cohetes Barrios', 1, 5, { kol: 'Barrios' }]] }],
  ai: { al: { stans: 'forsvar' } },
  seger: { sida: 'py', typ: 'ta', lysande: 10, seger: 12, slut: [[3, 'seger'], [2, 'taktisk']] },
  efter: {
    lysande: 'El ejército aliado está quebrado. Lo que en la realidad fue la catástrofe del Paraguay se ha vuelto su mayor victoria, y los restos huyen hacia el Paraná y los cañones de la escuadra.',
    seger: 'El campamento está roto en varios puntos y los aliados deben retirarse para reorganizarse. El Paraguay ha comprado meses, y el ejército sigue existiendo.',
    taktisk: 'Dos objetivos tomados, y el ejército sigue existiendo. Ya es mucho mejor que lo que pasó de verdad, cuando miles de paraguayos quedaron tendidos frente a los cañones.',
    nederlag: 'Las columnas fueron trituradas una por una, igual que el veinticuatro de mayo de mil ochocientos sesenta y seis. El mejor ejército del Paraguay ya no existe.' },
  nasta: { lysande: 'h_patria', seger: 'curupayty', taktisk: 'curupayty', nederlag: 'curupayty' }
};

// ═══════════════ TUYUTÍ I FYRA KOLONNER (prov) ═══════════════
/* Samma slag i kolonnskala: färre och större förband, och varje anfall är ett minislag (ft_kolonn.js, som måste vara laddad).
   delar: [typ, namn, styrka] i ordning. Den första delen går främst. gravar: fasta finns alltid, och med chansen chans
   ligger det en till på en av rutorna i kanske. Mallets grav fanns på riktigt, den andra är spelets tillägg.
   OBS: kolonnernas sammansättning är ungefärlig. Källorna är inte överens om hur många bataljoner var och en hade. */
FT.SCEN.tuyuti_k = {
  id: 'tuyuti_k', kolonner: true, prov: true, namn: 'Tuyutí en cuatro columnas', kort: 'La misma batalla a mayor escala: cuatro columnas contra el campamento, y cada ataque es una batalla en pequeño. Una prueba.',
  datum: FT.SCEN.tuyuti.datum, plats: FT.SCEN.tuyuti.plats, befal: 'lopez', befalNamn: FT.SCEN.tuyuti.befalNamn, hist: FT.SCEN.tuyuti.hist,
  uppdrag: 'Toma al menos tres de los cinco objetivos antes de que termine el octavo turno. Los cinco a más tardar en el turno seis dan una victoria brillante. La columna de Barrios sale del monte por el oeste recién en el turno 2, y ese turno su gente está cansada.',
  tips: 'Una columna es infantería en dos líneas, caballería y cohetes. Antes de cada ataque decides qué hace cada una. Guarda algo en reserva: salva un ataque que vacila. La caballería no puede con fosos ni trincheras.',
  turer: 8, forst: 'py', prestige: { py: 60, al: 80 },
  karta: [
    'mm..p....p....',
    'mmeebeeebeeebe',
    'mm...p......p.',
    'mm..t....p.t..',
    'Lm....l.......',
    'LL.c..c....c.e',
    'eL...p....p..e',
    'ee....c......e',
    'eeeepLLeepeeee'],
  vagar: [rad(4, 0, 2), rad(8, 0, 2), rad(12, 0, 2), rad(6, 5, 7)],
  etiketter: [[0, 1, 'MONTE DEL SAUCE', 1], [4, 1, 'Paso Gómez'], [8, 1, 'Paso Fernández'], [12, 1, 'Paso Yataytí Corá'], [5, 8, 'Laguna Tuyutí', 1]],
  gravar: { fasta: [[6, 3]], kanske: [[5, 4], [2, 4]], chans: 0.6 },
  mal: [
    { id: 'mallet', q: 6, r: 3, namn: 'La batería de Mallet', agare: 'al', v: 40 },
    { id: 'flores', q: 6, r: 5, namn: 'Campamento de Flores', agare: 'al', v: 30 },
    { id: 'osorio', q: 3, r: 5, namn: 'Campamento de Osório', agare: 'al', v: 30 },
    { id: 'argentina', q: 11, r: 5, namn: 'Campamento argentino', agare: 'al', v: 30 },
    { id: 'depan', q: 6, r: 7, namn: 'El depósito de la laguna', agare: 'al', v: 40 }],
  enheter: [
    ['kol_py', 'Columna de Díaz', 4, 0, { exp: 100, karna: 'kol_diaz', delar: [['inf_py', 'Primera línea', 10], ['inf_py', 'Segunda línea', 9], ['cav_py', 'Caballería', 5], ['art_py', 'Artillería', 5]] }],
    ['kol_py', 'Columna de Marcó', 8, 0, { karna: 'kol_marco', delar: [['inf_py', 'Primera línea', 10], ['inf_py', 'Segunda línea', 8], ['cav_py', 'Caballería', 5], ['coh_py', 'Cohetes', 6]] }],
    ['ryt_py', 'Columna de Resquín', 12, 0, { exp: 100, karna: 'kol_resquin', delar: [['cav_py', 'Primera línea', 10], ['cav_py', 'Segunda línea', 10], ['inf_py', 'Infantería', 6], ['coh_py', 'Cohetes', 5]] }],
    ['div_uy', 'Vanguardia de Flores', 4, 3, { exp: 200, grav: 1, delar: [['inf_uy', 'Línea', 10], ['inf_br', 'Reserva', 5]] }],
    ['bat_br', 'Artillería de Mallet', 6, 3, { exp: 200, grav: 2, delar: [['art_br', 'Artillería', 10], ['inf_br', 'Escolta', 6]] }],
    ['div_br', 'División de Sampaio', 5, 4, { exp: 100, grav: 2, delar: [['inf_br', 'Línea', 10], ['inf_br', 'Reserva', 7]] }],
    ['div_br', 'Izquierda brasileña', 2, 4, { grav: 2, delar: [['inf_br', 'Línea', 10], ['art_br', 'Batería', 5]] }],
    ['div_br', 'Reserva de Osório', 4, 6, { res: true, grav: 1, delar: [['inf_br', 'Línea', 10], ['inf_br', 'Reserva', 6], ['art_br', 'Batería', 5]] }],
    ['ryt_br', 'Caballería brasileña', 2, 6, { res: true, delar: [['cav_br', 'Caballería', 8]] }],
    ['div_ar', 'Cuerpo de Paunero', 11, 3, { grav: 1, delar: [['inf_ar', 'Línea', 10], ['art_ar', 'Batería', 6], ['inf_ar', 'Reserva', 6]] }],
    ['div_ar', 'Cuerpo de Emilio Mitre', 10, 5, { res: true, grav: 1, delar: [['inf_ar', 'Línea', 10], ['cav_ar', 'Caballería', 5]] }],
    ['ryt_ar', 'Caballería de Cáceres', 13, 3, { delar: [['cav_ar', 'Caballería', 8]] }],
    ['div_br', 'Guardia del depósito', 6, 7, { grav: 1, delar: [['inf_br', 'Línea', 8], ['inf_br', 'Reserva', 4]] }]],
  forst_trupper: [
    { tur: 2, sida: 'py', text: FT.SCEN.tuyuti.forst_trupper[0].text, enheter: [
      ['kol_py', 'Columna de Barrios', 1, 3, { karna: 'kol_barrios', trott: 1, delar: [['inf_py', 'Primera línea', 10], ['inf_py', 'Segunda línea', 10], ['cav_py', 'Caballería', 5], ['coh_py', 'Cohetes', 8]] }]] }],
  ai: { al: { stans: 'forsvar' } },
  seger: { sida: 'py', typ: 'ta', lysande: 6, seger: 8, slut: [[3, 'seger'], [2, 'taktisk']] },
  efter: FT.SCEN.tuyuti.efter,
  nasta: {}
};

// ═══════════════ CURUPAYTY, 22 september 1866 ═══════════════
FT.SCEN.curupayty = {
  id: 'curupayty', kort: 'Las trincheras de Díaz contra 20 000 atacantes y los acorazados de la escuadra. La mayor victoria del Paraguay.', namn: 'Curupayty', datum: '22 de septiembre de 1866', plats: 'Curupayty, sobre el río Paraguay', befal: 'diaz', befalNamn: 'General José Eduvigis Díaz',
  hist: 'Unos veinte mil brasileños y argentinos asaltaron las trincheras del general Díaz, después de que los acorazados de la escuadra las bombardearan toda la mañana. Detrás de los parapetos había cinco mil hombres y cuarenta y nueve cañones. El ataque se deshizo en el barro frente al foso: los aliados perdieron más de cuatro mil hombres, el Paraguay noventa y dos. Fue la mayor victoria del Paraguay en la guerra.',
  uppdrag: 'Resiste la línea durante nueve turnos. Las cinco banderas en pie dan la victoria. Si además conservas tres cuartos de la fuerza, es una victoria brillante.',
  tips: 'Las baterías apoyan al vecino atacado, así que mantenlas vivas y reabastécelas en los ratos tranquilos. La reserva tapa los huecos donde la línea flaquea.',
  turer: 9, forst: 'py', lera: true, prestige: { py: 60, al: 150 },
  karta: [
    '~~.p....c.....p..mmm',
    '~~p.......p.......mm',
    '~~....p.......p..LLm',
    '~~f............pLLLL',
    '~~ttttftttttftttLLLL',
    '~~....e.......e..LLL',
    '~~e......e.......eeL',
    '~~............e...ee',
    '~~.....p....p.....pe',
    '~~p.........p...p..e',
    '~~...p..p.......p...',
    '~~.c......p....c....',
    '~~....p......p....p.'],
  vagar: [rad(8, 0, 3)],
  etiketter: [[0, 10, 'RÍO PARAGUAY', 2], [17, 4, 'Laguna Méndez', 1], [3, 11, 'Curuzú'], [8, 6, 'barriales', 1]],
  mal: [
    { id: 'flod', q: 2, r: 3, namn: 'La batería del río', agare: 'py', v: 30 },
    { id: 'vast', q: 6, r: 4, namn: 'La trinchera oeste', agare: 'py', v: 30 },
    { id: 'ost', q: 12, r: 4, namn: 'La trinchera este', agare: 'py', v: 30 },
    { id: 'laguna', q: 15, r: 4, namn: 'El flanco de la laguna', agare: 'py', v: 30 },
    { id: 'hk', q: 8, r: 0, namn: 'Cuartel general de Díaz', agare: 'py', v: 40 }],
  enheter: [
    ['hart_py', 'La batería del río', 2, 3, { exp: 100 }], ['inf_py', 'Batallón 4', 2, 4, { grav: 2 }], ['inf_py', 'Batallón 6', 3, 4, { grav: 2 }], ['art_py', 'Batería 3', 4, 4, { grav: 1 }],
    ['inf_py', 'Batallón 7', 5, 4, { grav: 2 }], ['hart_py', 'La trinchera oeste', 6, 4, { exp: 100 }], ['inf_py', 'Batallón 9', 7, 4, { grav: 2 }], ['inf_py', 'Batallón 12', 8, 4, { grav: 2 }],
    ['art_py', 'Batería 4', 9, 4, { grav: 1 }], ['inf_py', 'Batallón 13', 10, 4, { grav: 2 }], ['inf_py', 'Batallón 20', 11, 4, { grav: 2 }], ['hart_py', 'La trinchera este', 12, 4, { exp: 100 }],
    ['inf_py', 'Batallón 27', 13, 4, { grav: 2 }], ['art_py', 'Batería 5', 14, 4, { grav: 1 }], ['inf_py', 'Batallón 36', 15, 4, { grav: 2 }],
    ['coh_py', 'Cohetes Congreve', 9, 3], ['inf_py', 'Batallón 40', 8, 2, { exp: 200, karna: 'bat40' }], ['cav_py', 'Regimiento 13', 11, 1], ['cha_py', 'Chata', 1, 2],
    // Brasilien (väster, Porto Alegre)
    ['inf_br', '1º de Linha', 3, 8], ['inf_br', '11º Voluntários', 4, 9], ['inf_br', '5º Voluntários', 5, 8], ['inf_br', '29º Voluntários', 6, 9], ['inf_br', '34º Voluntários', 7, 8],
    ['inf_br', '47º Voluntários', 8, 9], ['inf_br', '8º de Linha', 4, 10], ['inf_br', '16º de Linha', 7, 10], ['art_br', 'Batería 1', 6, 10], ['art_br', 'Batería 2', 9, 10], ['cav_br', '2º Cavalaria', 3, 11],
    // Argentina (öster, Paunero och Emilio Mitre)
    ['inf_ar', '1º de Línea', 10, 8], ['inf_ar', '3º de Línea', 11, 9], ['inf_ar', '4º de Línea', 12, 8], ['inf_ar', '6º de Línea', 13, 9], ['inf_ar', 'Santafesino', 14, 8],
    ['inf_ar', 'Guardia Nacional 1', 15, 9], ['inf_ar', 'Guardia Nacional 2', 16, 8], ['art_ar', 'Batería Vedia', 13, 10], ['cav_ar', 'Regimiento 1', 15, 11],
    // Flottan
    ['art_br', 'Batería 3', 4, 11], ['art_ar', 'Batería Nelson', 11, 11],
    ['enc_br', 'Brasil', 0, 6], ['enc_br', 'Barroso', 1, 7], ['enc_br', 'Tamandaré', 0, 8]],
  forst_trupper: [
    { tur: 4, sida: 'al', text: '¡La segunda oleada sale del campamento de Curuzú!', enheter: [
      ['inf_br', '2º de Linha', 4, 12], ['inf_br', '36º Voluntários', 6, 12], ['inf_br', '41º Voluntários', 8, 12],
      ['inf_ar', '2º de Línea', 11, 12], ['inf_ar', 'Guardia Nacional 3', 13, 12], ['inf_ar', 'Guardia Nacional 4', 15, 12]] }],
  ai: { al: { stans: 'anfall', mod: 1.6 } },
  seger: { sida: 'py', typ: 'hall', slut: [[5, 'seger'], [4, 'taktisk']] },
  dom: function (G, helTur, x) {
    if (x.mina === 5 && ((helTur && G.tur >= G.scen.turer) || !x.levE) && FT.styrka(G, 'py') >= G.start.py * 0.75) return 'lysande';
    return undefined;
  },
  efter: {
    lysande: 'Ni una bandera perdida. Las columnas aliadas quedaron en el barro frente al foso, igual que el veintidós de septiembre de mil ochocientos sesenta y seis.',
    seger: 'La línea cedió en un punto, pero aguantó. Los aliados se retiran hacia Curuzú.',
    taktisk: 'Curupayty resiste, pero apenas, y a un precio que la victoria verdadera nunca costó.',
    nederlag: 'La línea está rota y el camino a Humaitá queda abierto. En la realidad, Díaz la sostuvo perdiendo noventa y dos hombres.' },
  nasta: { lysande: 'h_curuzu' }
};

// ═══════════════ HYPOTETISKT: Paso de la Patria, slutet av maj 1866 ═══════════════
FT.SCEN.h_patria = {
  id: 'h_patria', kort: 'El ejército aliado, batido, queda apretado contra el Paraná en el lugar de desembarco, con los cañones de la escuadra como única protección.', namn: 'Empújalos al río', datum: 'fines de mayo de 1866 (hipotético)', plats: 'Paso de la Patria, sobre el Paraná', befal: 'lopez', befalNamn: 'Mariscal Francisco Solano López', hyp: true,
  hist: 'En la realidad, Tuyutí terminó en catástrofe para el Paraguay. Pero ¿y si las columnas hubieran golpeado al mismo tiempo y el ejército aliado se hubiera quebrado? Entonces los restos habrían quedado apretados contra el Paraná, en el lugar del desembarco, con los cañones de la escuadra como único amparo.',
  uppdrag: 'Toma el fuerte Itapirú, el hospital de campaña y el pueblo de Paso de la Patria antes de que el ejército alcance a atrincherarse o a cruzar. A más tardar en el turno ocho es victoria brillante, en el diez victoria.',
  tips: 'La escuadra alcanza dos o tres casillas desde la orilla. Al acorazado no puedes dañarlo, pero las cañoneras de madera no aguantan la batería de campaña.',
  turer: 11, forst: 'py', prestige: { py: 60, al: 60 },
  karta: [
    'pp...p....pp....p..m',
    'p......p.......p..mm',
    'eeeeebeeeebeeeebeeee',
    'eeeeebeeeebeeeebeeee',
    '..p.......p.....p...',
    '.....p........p.....',
    '...tt....ttt....tt..',
    '.p......p.....p....L',
    '.....l...c......LLLe',
    '..p.........pc..LLee',
    '....f.......v.....ee',
    '~~~~~~~~~~~~~~~~~~~~',
    '~~~~~~~~~~~~~~~~~~~~'],
  vagar: [rad(5, 0, 5), rad(10, 0, 5), rad(15, 0, 5), [[10, 6], [10, 7], [9, 8], [10, 8], [11, 9], [12, 10]]],
  etiketter: [[9, 12, 'RÍO PARANÁ', 1], [9, 3, 'ESTERO BELLACO DEL SUR', 1], [17, 8, 'laguna', 1]],
  mal: [
    { id: 'itapiru', q: 4, r: 10, namn: 'El fuerte Itapirú', agare: 'al', v: 40 },
    { id: 'sjukhus', q: 9, r: 8, namn: 'El hospital de campaña', agare: 'al', v: 20 },
    { id: 'patria', q: 12, r: 10, namn: 'Paso de la Patria', agare: 'al', v: 40 }],
  enheter: [
    ['inf_py', 'Batallón 40', 5, 1, { exp: 250, karna: 'bat40', str: 8 }], ['inf_py', 'Batallón 6', 4, 1, { str: 8 }], ['inf_py', 'Batallón 7', 6, 1, { str: 8 }],
    ['inf_py', 'Batallón 12', 10, 1, { str: 8 }], ['inf_py', 'Batallón 13', 9, 1, { str: 8 }], ['inf_py', 'Batallón 20', 11, 1, { str: 8 }],
    ['inf_py', 'Batallón 4', 15, 1, { str: 8 }], ['inf_py', 'Batallón 27', 14, 1, { str: 8 }], ['inf_py', 'Batallón 37', 16, 1, { str: 8 }],
    ['cav_py', 'Acá Carayá', 5, 0, { exp: 250, karna: 'carayá', str: 8 }], ['cav_py', 'Regimiento 13', 10, 0, { str: 8 }], ['cav_py', 'Regimiento 3', 15, 0, { str: 8 }], ['cav_py', 'Regimiento 9', 12, 0, { str: 8 }],
    ['coh_py', 'Cohetes Marcó', 8, 0], ['coh_py', 'Cohetes Barrios', 13, 0], ['art_py', 'Batería Bruguez', 7, 0],
    ['inf_br', '4º Voluntários', 3, 6, { str: 7 }], ['inf_br', '6º Voluntários', 4, 6, { str: 8 }], ['inf_br', '2º Voluntários', 9, 6, { str: 7 }], ['inf_br', '9º Voluntários', 10, 6, { str: 8 }], ['inf_br', '1º de Linha', 11, 6, { str: 7 }],
    ['inf_ar', '1º de Línea', 16, 6, { str: 7 }], ['inf_ar', '6º de Línea', 17, 6, { str: 7 }], ['inf_ar', 'Guardia Nacional 1', 14, 7, { str: 8 }],
    ['inf_uy', 'Florida', 9, 8, { str: 6, exp: 250 }], ['art_br', 'Mallet I', 5, 8, { str: 8, exp: 200 }], ['art_br', 'Batería Sampaio', 12, 9, { str: 7 }], ['art_ar', 'Batería Vedia', 13, 9, { str: 7 }],
    ['inf_br', '13º de Linha', 4, 10, { str: 9 }], ['inf_ar', 'Legión Militar', 12, 10, { str: 9 }], ['cav_br', '2º Cavalaria', 7, 8, { str: 7, res: true }],
    ['enc_br', 'Tamandaré', 6, 11], ['can_br', 'Araguari', 11, 11], ['can_br', 'Ivaí', 15, 11]],
  ai: { al: { stans: 'forsvar' } },
  // Gäller bara när dina egna skepp kommer (segern vid Goya): de allierade förstår vad skeppen betyder och svarar på två håll
  strand: {
    mal: [{ id: 'vagnar', q: 10, r: 1, namn: 'Las carretas de munición', agare: 'py', v: 30, egen: { ammo: true, hall: 'Carretas a salvo', taget: 'Carretas perdidas', kort: 'Defiéndelas. Si el enemigo toma las carretas, nadie podrá reponer munición.', tillbaka: 'El enemigo tomó las carretas. Recupéralas.', forlust: 'Nadie puede reponer munición.', slut: 'Las carretas de munición se perdieron' } }],
    rubrik: '¿Los barcos o la batalla?',
    text: ['Los aliados bajan todos los cañones que tienen hacia la orilla. Los vapores son de madera, y si se quedan quietos a tiro, en un par de turnos ya no estarán.',
      '¿Vas a la orilla a tomar los cañones, o sacrificas los barcos y sigues adelante? Quien vaya allí faltará en otra parte.',
      'No dejes sin guardia las carretas de munición al norte del estero. Si el enemigo las toma, nadie podrá reponer munición, y la victoria no será brillante.'],
    senare: [
      { tur: 4, sida: 'al', text: 'Han visto tus barcos. ¡Bajan cañones hacia la orilla!', enheter: [['art_br', 'Mallet II', 9, 9, { str: 8, exp: 100 }], ['art_br', 'Mallet III', 12, 8, { str: 8, exp: 100 }]] },
      { tur: 6, sida: 'al', text: 'Unos jinetes rodearon el estero por el este. ¡Van hacia tus carretas de munición!', visa: 'vagnar', enheter: [['cav_ar', 'Regimiento 1', 19, 1, { str: 6, mot: 'vagnar' }], ['cav_ar', 'Regimiento 4', 18, 0, { str: 6, mot: 'vagnar' }]] }] },
  seger: { sida: 'py', typ: 'ta', lysande: 8, seger: 10, slut: [[2, 'taktisk']] },
  efter: {
    lysande: 'El ejército aliado ya no está en suelo paraguayo. La escuadra sigue en el río, pero no tiene ejército que llevar.',
    seger: 'El lugar del desembarco está tomado. Lo que queda del ejército se salvó cruzando a Corrientes bajo los cañones de la escuadra.',
    taktisk: 'La cabeza de puente se ha encogido hasta ser una franja bajo los cañones de la escuadra. Los aliados siguen ahí, pero no pueden moverse.',
    nederlag: 'La cabeza de puente aguantó. Los cañones de la escuadra y los parapetos cavados a toda prisa alcanzaron, y los aliados tienen tiempo para reponerse.' },
  nasta: {}
};

// ═══════════════ YTORORÓ, 6 december 1868 ═══════════════
/* Bron togs, förlorades och togs igen. Spelaren försvarar den södra stranden med omkring 5 000 man och två batterier. Brigaden med 1º, 13º, 34º och 48º
   stormar först, sedan Gurjãos division. Tur 6 rider Caxias själv mot bron (glod: hårdare anfall i två turer), och tur 9 kommer Osório från öster. I verkligheten
   kom han för sent. Bron sprängd av elitstyrkan: se K.FORARBETE i ft_krig.js. Övriga förbandsnummer är ungefärliga. */
FT.SCEN.ytororo = {
  id: 'ytororo', kort: 'Caxias ha rodeado la línea del Pikysyry por el Chaco. Caballero intenta detenerlo en el puente sobre el arroyo Ytororó.', namn: 'Ytororó', datum: '6 de diciembre de 1868', plats: 'arroyo Ytororó, al norte de Villeta', befal: null, befalNamn: 'General Bernardino Caballero',
  hist: 'Caxias había desembarcado detrás de la línea de López y venía del norte. El camino al sur pasaba por un solo puente estrecho, y allí estaba el general Caballero con unos 5.000 hombres y doce cañones. El puente se tomó, se perdió y se volvió a tomar durante varias horas. Al final Caxias desenvainó el sable y avanzó él mismo. El general Osório debía llegar rodeando por el este, pero el camino era más largo que en el mapa, y cuando llegó todo había terminado.',
  uppdrag: 'Defiende la cabeza de puente, la altura de la batería y el camino a Villeta durante diez turnos. Los tres dan la victoria. Si además te queda la mitad de la fuerza, es una victoria brillante.',
  tips: 'En el puente solo cabe una unidad a la vez. Si pierdes la cabeza de puente, recupérala mientras sean pocos. Guarda algo para el este, porque Osório busca el camino para rodearte.',
  turer: 10, forst: 'py', borja: [10, 7], prestige: { py: 70, al: 120 },
  karta: [
    'mmm..p..mm..m..p.mmm',
    'mm..p...m...m....pmm',
    'mmm....p.....p..mmmm',
    'mmmm..m.......m.mmmm',
    'mm.mm...p...m..mm.mm',
    'aaaaaaaaaabaaaaaaaaa',
    'mm.p..m..tttmm..p..m',
    'm.....t..p...t....p.',
    '..p.....l...l.......',
    '...p........p....p..',
    '.p....c.....p......p',
    '....p....p.....p....',
    '..p.....p....p....p.'],
  vagar: [rad(10, 0, 12)],
  etiketter: [[15, 5, 'ARROYO YTORORÓ', 1], [10, 5, 'El puente']],
  mal: [
    { id: 'bron', q: 10, r: 6, namn: 'La cabeza de puente', agare: 'py', v: 40 },
    { id: 'hojd', q: 12, r: 8, namn: 'La altura de la batería', agare: 'py', v: 30 },
    { id: 'vag', q: 10, r: 11, namn: 'El camino a Villeta', agare: 'py', v: 30 }],
  enheter: [
    ['inf_py', 'Batallón 40', 10, 6, { exp: 250, karna: 'bat40', str: 10, grav: 1 }], ['inf_py', 'Batallón 12', 9, 6, { str: 10, grav: 1 }], ['inf_py', 'Batallón 13', 11, 6, { str: 10, grav: 1 }],
    ['art_py', 'Batería Caballero', 12, 8, { str: 10, grav: 1 }], ['art_py', 'Batería 2', 8, 8, { str: 10, grav: 1 }], ['inf_py', 'Batallón 20', 10, 8, { str: 10 }],
    // överste Serranos fotfolk
    ['inf_py', 'Batallón 24', 11, 9, { str: 9, res: true }], ['inf_py', 'Batallón 9', 9, 10, { str: 9, res: true }],
    ['cav_py', 'Acá Carayá', 13, 9, { exp: 250, karna: 'carayá', str: 9, res: true }], ['cav_py', 'Regimiento 13', 7, 9, { str: 9, res: true }], ['cav_py', 'Regimiento 8', 12, 11, { str: 9, res: true }],
    // överste Fernando Machados brigad och Niederauers ryttare
    ['inf_br', '1º de Linha', 10, 4, { str: 8 }], ['inf_br', '13º de Linha', 10, 3, { str: 8 }], ['inf_br', '34º Voluntários', 9, 3, { str: 8 }], ['inf_br', '48º Voluntários', 11, 3, { str: 8 }],
    ['cav_br', '6º Cavalaria', 10, 1, { str: 8 }], ['art_br', 'Batería 1', 9, 2, { str: 8 }]],
  forst_trupper: [
    { tur: 2, sida: 'al', text: 'Argolo abre picadas en el monte. ¡Los cañones llegan al arroyo!', enheter: [['art_br', 'Batería 2', 12, 2, { str: 8 }]] },
    { tur: 3, sida: 'al', text: '¡La división del general Gurjão marcha hacia el puente!', enheter: [
      ['inf_br', '2º de Linha', 10, 1, { str: 7 }], ['inf_br', '26º Voluntários', 9, 1, { str: 7 }], ['inf_br', '40º Voluntários', 11, 1, { str: 7 }]] },
    { tur: 6, sida: 'al', text: 'Caxias desenvaina el sable y cabalga él mismo hacia el puente. Tiene sesenta y cinco años. «Sigam-me os que forem brasileiros!» ¡Síganme los que sean brasileños!', visa: 'bron', tal: 'slag_pt_caxias', glod: { v: 2, turer: 2, namn: 'Caxias al frente' }, enheter: [
      ['cav_br', 'Escolta de Caxias', 10, 1, { str: 8, exp: 200 }], ['inf_br', '16º de Linha', 10, 0, { str: 8, exp: 100 }], ['inf_br', '23º Voluntários', 9, 0, { str: 8 }]] },
    { tur: 9, sida: 'al', text: 'Osório encontró el camino para rodear. ¡Su cuerpo aparece por el este!', enheter: [
      ['cav_br', '3º Cavalaria', 19, 8, { str: 8 }], ['cav_br', '5º Cavalaria', 19, 9, { str: 8 }], ['inf_br', '9º de Linha', 19, 10, { str: 8 }]] }],
  ai: { al: { stans: 'anfall', mod: 1.5 }, py: { stans: 'forsvar' } },
  seger: { sida: 'py', typ: 'hall', slut: [[3, 'seger'], [2, 'taktisk']] },
  dom: function (G, helTur, x) {
    if (x.mina === 3 && ((helTur && G.tur >= G.scen.turer) || !x.levE) && FT.styrka(G, 'py') >= G.start.py * 0.5) return 'lysande';
    return undefined;
  },
  efter: {
    lysande: 'Cuando se pone el sol la orilla sur es tuya, y tu cuerpo sigue en pie. Caxias no tiene camino al sur.',
    seger: 'Mantienes el arroyo, pero los dos bandos pagaron por cada paso. Caxias tendrá que buscar otro camino.',
    taktisk: 'El paso se perdió, pero el cuerpo se retira en orden y queda en pie para pelear otro día.',
    nederlag: 'Cruzaron, igual que el 6 de diciembre de 1868. Caballero reúne lo que queda y se retira hacia el sur, hacia el arroyo Avay.' },
  nasta: {}
};

// ═══════════════ HYPOTETISKT: Fällan vid Villeta, 8 december 1868 ═══════════════
/* Caxias har kommit söderut mellan bäckarna Ytororó och Avay, med floden i ryggen. Spelaren kommer från tre håll. Tre saker är slagets egna:
   färjorna (farja) sätter i land en bataljon varannan tur tills landningsplatsen tas eller ett eget fartyg ligger i vägen, utbrytningen mot Villeta
   börjar tur 6 (mot, motTur), och pansarskeppet som togs från kanoterna är med om det finns kvar (K.ANDRAT, kroken, i ft_krig.js).
   Förbandsnumren är ungefärliga. 1º och 13º de Linha och 34º och 48º Voluntários var med vid Ytororó. */
FT.SCEN.h_villeta = {
  id: 'h_villeta', kort: 'Caxias está entre dos arroyos con el río a la espalda, y tú llegas por tres lados. Cierra la trampa antes de que se abra paso.', namn: 'La trampa de Villeta', datum: '8 december 1868 (hypotetiskt)', plats: 'entre Ytororó y Villeta', befal: null, befalNamn: 'General Bernardino Caballero', hyp: true,
  hist: 'Esta batalla nunca ocurrió. En la realidad Caxias tomó el puente sobre el Ytororó el 6 de diciembre de 1868, hizo cruzar el río a su caballería en Ypané y siguió hacia el sur. Pero ¿y si el puente hubiera resistido? Entonces habría tenido que buscar un camino por la orilla, estrecho y sin contacto con su propia línea, con el río a la espalda y los esteros del Chaco del otro lado.',
  uppdrag: 'Toma Puerto Ypané, el cuartel general de Caxias y la batería de la altura. Hasta el turno nueve es victoria brillante, hasta el once victoria. Defiende Villeta: si pasa por allí, la trampa queda abierta.',
  tips: 'Cada dos turnos las balsas desembarcan otro batallón en Puerto Ypané. Se detienen cuando has tomado el lugar, o cuando un barco tuyo está en medio.',
  turer: 12, forst: 'py', borja: [9, 13], prestige: { py: 70, al: 60 },
  karta: [
    'm~~~..p..mm..p...p.mmm',
    'm~~~.p....m...p...p.mm',
    'm~~~aaaaaaabaaaaaaaaaa',
    'm~~~..p......p....mmmm',
    'm~~~p...t......p...mmm',
    'm~~~..t..p.c..l.....p.',
    'm~~~c...........t..p..',
    'm~~~..t..p..l...t.....',
    'm~~~.p........p......p',
    'm~~~...p.tt.....p..m..',
    'm~~~p........p....mmm.',
    'm~~~aaaaaabaaaaaaaaaaa',
    'm~~~..vv....p...p...mm',
    'm~~~.pv....p......p..m'],
  vagar: [rad(11, 0, 7), [[10, 8], [10, 9], [10, 10], [10, 11], [10, 12], [9, 12], [8, 12], [7, 12]], [[10, 6], [9, 6], [8, 6], [7, 6], [6, 6], [5, 6], [4, 6]]],
  etiketter: [[2, 7, 'RÍO PARAGUAY', 2], [15, 2, 'ARROYO YTORORÓ', 1], [15, 11, 'ARROYO AVAY', 1], [11, 2, 'El puente'], [10, 11, 'El vado']],
  mal: [
    { id: 'ypane', q: 4, r: 6, namn: 'Puerto Ypané', agare: 'al', v: 40 },
    { id: 'caxias', q: 11, r: 5, namn: 'Cuartel general de Caxias', agare: 'al', v: 40 },
    { id: 'hojden', q: 12, r: 7, namn: 'La batería de la altura', agare: 'al', v: 30 },
    { id: 'villeta', q: 7, r: 12, namn: 'Villeta', agare: 'py', v: 30, egen: { hall: 'Villeta a salvo', taget: 'Villeta perdida', kort: 'Defiende el pueblo. Si Caxias pasa por aquí la trampa queda abierta, y la victoria no será brillante.', tillbaka: 'Caxias se abrió paso por aquí. Recupera el pueblo y cierra la trampa.', forlust: 'La trampa está abierta.', slut: 'Caxias se abrió paso en Villeta' } }],
  farja: { sida: 'al', mal: 'ypane', fran: 3, led: [[1, 6], [2, 6], [3, 6]], text: 'Las balsas desembarcaron otro batallón en Puerto Ypané.', stopp: 'Las balsas del Chaco se vuelven. Tu acorazado está en medio.',
    enheter: [['inf_br', '26º Voluntários', 5, 6, { str: 5 }], ['inf_br', '11º de Linha', 5, 6, { str: 5 }], ['inf_br', '40º Voluntários', 5, 6, { str: 5 }]] },
  enheter: [
    // Caballero i norr, vid bron som höll
    ['inf_py', 'Batallón 40', 11, 1, { exp: 250, karna: 'bat40', str: 7 }], ['inf_py', 'Batallón 12', 10, 1, { str: 6 }], ['inf_py', 'Batallón 13', 12, 1, { str: 6 }], ['inf_py', 'Batallón 20', 11, 0, { str: 6 }],
    ['cav_py', 'Regimiento 13', 8, 1, { str: 6 }], ['art_py', 'Batería Caballero', 12, 0, { str: 6 }],
    // Reserven från Pikysyry i söder
    ['inf_py', 'Batallón de Rifleros', 10, 12, { exp: 150, str: 7 }], ['inf_py', 'Batallón 3', 9, 12, { str: 7 }], ['inf_py', 'Batallón 6', 11, 12, { str: 7 }], ['inf_py', 'Batallón 23', 8, 12, { str: 6 }], ['inf_py', 'Batallón 38', 7, 12, { str: 6 }],
    ['cav_py', 'Acá Verá', 13, 12, { exp: 150, str: 7 }], ['coh_py', 'Cohetes Congreve', 10, 13, { str: 7 }], ['art_py', 'Batería Pikysyry', 9, 13, { str: 7 }],
    // Caxias: bron har kostat honom många
    ['inf_br', '1º de Linha', 11, 4, { str: 6, grav: 1 }], ['inf_br', '13º de Linha', 9, 4, { str: 6, grav: 1 }], ['inf_br', '34º Voluntários', 13, 4, { str: 7 }],
    ['inf_br', '2º de Linha', 11, 5, { str: 9, exp: 100 }], ['art_br', 'Mallet I', 12, 7, { str: 8, exp: 100 }], ['art_br', 'Mallet II', 8, 7, { str: 8 }],
    ['inf_br', '48º Voluntários', 10, 9, { str: 7, mot: 'villeta', motTur: 6 }], ['inf_br', '9º de Linha', 9, 9, { str: 8, mot: 'villeta', motTur: 6 }], ['inf_br', '16º de Linha', 12, 8, { str: 8 }],
    ['inf_br', '27º Voluntários', 16, 6, { str: 7, grav: 1 }], ['inf_br', '36º Voluntários', 16, 7, { str: 7 }],
    ['inf_br', '10º de Linha', 4, 6, { str: 5 }], ['inf_br', '24º Voluntários', 6, 7, { str: 5 }],
    ['cav_br', '6º Cavalaria', 13, 6, { str: 7, res: true }], ['cav_br', '2º Cavalaria', 8, 8, { str: 7, mot: 'villeta', motTur: 6 }],
    ['enc_br', 'Bahia', 2, 4]],
  forst_trupper: [
    { tur: 3, sida: 'py', text: '¡Los jinetes de Rivarola irrumpen del monte por el este!', enheter: [
      ['cav_py', 'Acá Carayá', 20, 6, { exp: 250, karna: 'carayá', str: 7 }], ['cav_py', 'Regimiento 8', 20, 7, { str: 6 }], ['cav_py', 'Regimiento 21', 20, 5, { str: 6 }]] },
    { tur: 6, sida: 'al', text: '¡Caxias intenta abrirse paso hacia el sur, hacia Villeta!', visa: 'villeta', enheter: [] }],
  ai: { al: { stans: 'forsvar' } },
  seger: { sida: 'py', typ: 'ta', lysande: 9, seger: 11, slut: [[2, 'taktisk']] },
  efter: {
    lysande: 'El desembarcadero es tuyo, la altura es tuya, y el camino al sur está cerrado. Hacia la tarde se hace el silencio entre los arroyos.',
    seger: 'El cerco está cerrado, pero costó tiempo. El cuerpo de Caxias quedó atrapado entre los arroyos con el río a la espalda.',
    taktisk: 'Caxias perdió mucho, pero no todo. Conserva una franja de la orilla, y detrás de ella van y vienen las balsas.',
    nederlag: 'El cerco nunca se cerró. Cruzaron el río más batallones de los que tenías para enfrentarlos.' },
  nasta: {}
};

// ═══════════════ AVAY, 11 december 1868 ═══════════════
/* Spelaren ska inte vinna fältet utan få ut så många som möjligt (utgang i ft_regler.js), och varje tur som höjden hålls ger López tid (rakna).
   Regnet kommer tur 3. Utan gevären från Cerrito är det bäst att gå tidigt. Med dem (spe_py, K.FORARBETE i ft_krig.js) går det att stanna och
   hålla anfallet nere med eld medan kärrorna kommer undan. Ryttarna från båda sidor är på väg mot vägen ut (mot: 'vag').
   Terrängen är förenklad och förbandsnumren är ungefärliga. */
FT.SCEN.avay = {
  id: 'avay', kort: 'El cuerpo de Caballero está solo en una loma junto al arroyo Avay, y se viene la lluvia. Saca a tantos como puedas antes de que se cierre el cerco.', namn: 'Avay', datum: '11 de diciembre de 1868', plats: 'arroyo Avay, al este de Villeta', befal: null, befalNamn: 'General Bernardino Caballero',
  hist: 'Cinco días después de Ytororó, el general Caballero estaba en una loma al sur del arroyo Avay con poco más de 5.000 hombres y dieciocho cañones. Caxias llegó con casi 19.000. Un aguacero inutilizó los fusiles de chispa, y se peleó a bayoneta y lanza. El general Osório atacó por el centro y una bala de fusil le dio en la mandíbula, pero siguió peleando. Mientras tanto, Andrade Neves y João Manuel Mena Barreto rodearon cada uno un flanco y se encontraron detrás de la loma. Después de unas cinco horas el cuerpo estaba destruido. Solo un pequeño grupo se salvó, y Caballero fue uno de ellos.',
  uppdrag: 'Saca a tantos como puedas hacia el sur, rumbo a Lomas Valentinas. Los que estén en la salida cuando termine el turno quedan a salvo. Mientras tanto, sostén la loma todo lo que te animes: cada turno le da tiempo a López.',
  tips: 'Empieza con las carretas, porque son lentas. La lluvia llega en el turno 3, y la caballería aparece por el oeste en el turno 3 y por el este en el turno 4. Van por el camino del sur.',
  turer: 9, forst: 'py', borja: [9, 8], prestige: { py: 40, al: 120 }, vader: { 1: 'klart', 3: 'regn', 9: 'klart' }, lerigt: true, skyfall: 4,
  karta: [
    '..p....m....p..m...',
    '.m...p......m...p..',
    '...p...l.....p....m',
    'm....p...p.......p.',
    '..m.......p...m....',
    'aaaaaaaaabaaaaaaaaa',
    '.p..m...p...p..m...',
    '....p..l....l...p..',
    'p.....lll.lll....p.',
    '...p...l...l....p..',
    '.p...p.......p.....',
    '...m....p...m....p.',
    'p.....p.......p....',
    '.m..p.......p...m..',
    '...p...p...p......p'],
  vagar: [rad(9, 0, 14)],
  etiketter: [[15, 5, 'ARROYO AVAY', 1], [9, 5, 'El vado'], [9, 14, 'Hacia Lomas Valentinas']],
  mal: [
    { id: 'hojd', q: 9, r: 8, namn: 'El alto', agare: 'py', v: 20 },
    { id: 'vag', q: 9, r: 12, namn: 'La salida', agare: 'py', v: 20 }],
  utgang: { sida: 'py', rutor: [[8, 14], [9, 14], [10, 14]] }, rakna: 'hojd',
  enheter: [
    ['inf_py', 'Batallón 40', 9, 6, { exp: 250, karna: 'bat40', str: 9, grav: 1 }], ['inf_py', 'Batallón 12', 8, 6, { str: 9, grav: 1 }], ['inf_py', 'Batallón 13', 10, 6, { str: 9, grav: 1 }],
    ['inf_py', 'Batallón 20', 7, 7, { str: 8 }], ['inf_py', 'Batallón 9', 11, 7, { str: 8 }], ['inf_py', 'Batallón 24', 9, 8, { str: 8 }], ['inf_py', 'Batallón 3', 8, 9, { str: 8, res: true }], ['inf_py', 'Batallón 38', 10, 9, { str: 8, res: true }],
    ['art_py', 'Batería Caballero', 8, 7, { str: 8 }], ['art_py', 'Batería 2', 10, 7, { str: 8 }],
    ['cav_py', 'Acá Carayá', 9, 10, { exp: 250, karna: 'carayá', str: 8, res: true }], ['cav_py', 'Regimiento 13', 6, 9, { str: 8 }], ['cav_py', 'Regimiento 8', 12, 9, { str: 8 }],
    ['tro_py', 'Las primeras carretas', 9, 9, {}], ['tro_py', 'Las últimas carretas', 9, 7, {}],
    // Osórios kår längst fram, med Mallets kanoner och Câmaras ryttare
    ['inf_br', '9º de Linha', 9, 4, { str: 10 }], ['inf_br', '36º Voluntários', 8, 4, { str: 10 }], ['inf_br', '27º Voluntários', 10, 4, { str: 10 }], ['inf_br', '11º de Linha', 7, 4, { str: 10 }], ['inf_br', '4º Voluntários', 11, 4, { str: 10 }], ['inf_br', '8º de Linha', 9, 2, { str: 10 }],
    ['cav_br', 'Jinetes de Câmara', 5, 4, { str: 9, exp: 100 }], ['cav_br', '5º Cavalaria', 13, 4, { str: 9 }], ['art_br', 'Batería Osório', 8, 3, { str: 9 }], ['art_br', 'Batería 2', 10, 3, { str: 9 }]],
  forst_trupper: [
    { tur: 2, sida: 'py', text: 'Exploradores: hay jinetes cruzando el arroyo lejos al oeste. ¡En un turno están aquí, y van hacia la salida!', visa: 'vag', enheter: [] },
    { tur: 2, sida: 'al', text: 'El cuerpo de José Luís Mena Barreto llega al arroyo detrás de Osório.', enheter: [
      ['inf_br', '10º de Linha', 8, 1, { str: 9 }], ['inf_br', '16º de Linha', 10, 1, { str: 9 }], ['inf_br', '40º Voluntários', 9, 1, { str: 9 }], ['inf_br', '48º Voluntários', 7, 1, { str: 9 }]] },
    { tur: 3, sida: 'al', text: '¡Los jinetes de Andrade Neves aparecen por el oeste!', visa: 'vag', enheter: [
      ['cav_br', '3º Cavalaria', 0, 10, { str: 9, mot: 'vag' }], ['cav_br', '9º Cavalaria', 0, 11, { str: 9, mot: 'vag' }], ['cav_br', '20º Cavalaria', 0, 9, { str: 9, mot: 'vag' }]] },
    { tur: 4, sida: 'al', text: '¡Los jinetes de João Manuel Mena Barreto aparecen por el este!', visa: 'vag', enheter: [
      ['cav_br', '1º Cavalaria', 18, 10, { str: 9, mot: 'vag' }], ['cav_br', '6º Cavalaria', 18, 11, { str: 9, mot: 'vag' }], ['cav_br', '10º Cavalaria', 18, 9, { str: 9, mot: 'vag' }]] },
    { tur: 5, sida: 'al', text: 'El general Osório fue herido en la mandíbula, pero se queda con sus jinetes. El cuerpo de Bittencourt entra desde la reserva.', enheter: [
      ['inf_br', '1º de Linha', 9, 2, { str: 9 }], ['inf_br', '13º de Linha', 8, 2, { str: 9 }], ['inf_br', '34º Voluntários', 10, 2, { str: 9 }]] }],
  ai: { al: { stans: 'anfall', mod: 1.5 }, py: { stans: 'forsvar' } },
  seger: { sida: 'py', typ: 'hall', slut: [[2, 'seger']] },
  // De tre bataljonerna som får gevären från Cerrito (K.FORARBETE i ft_krig.js). n: hur många, skott: omgångar
  gevar: function (n, skott) { var l = [['Batallón 12', 8, 6, 9], ['Batallón 13', 10, 6, 9], ['Batallón 24', 9, 8, 8]].slice(0, n); return { bort: l.map(function (x) { return x[0]; }), till: l.map(function (x) { return ['spe_py', x[0], x[1], x[2], { str: x[3], ammo: skott, grav: 1 }]; }) }; },
  prova: { av: 'Probar con los fusiles de Cerrito', pa: '✓ Tres batallones tienen los fusiles de Cerrito', med: function () { return FT.SCEN.avay.gevar(3, 4); } },
  undan: function (G) { var n = 0; G.ute.forEach(function (u) { n += u.str; }); return n / G.start.py; },
  dom: function (G, helTur, x) {
    if (x.levP && !(helTur && G.tur >= G.scen.turer) && x.levE) return null;
    var a = G.scen.undan(G), t = G.hallt; if (!x.levE) { a += FT.styrka(G, 'py') / G.start.py; t = G.scen.turer; }
    // två sätt att lyckas: få ut många, eller hålla höjden länge och ändå få ut en del
    if ((a >= 0.45 && t >= 4) || (a >= 0.33 && t >= 7)) return 'lysande';
    if (a >= 0.5 || (a >= 0.4 && t >= 4) || (a >= 0.25 && t >= 7)) return 'seger';
    if (a >= 0.25) return 'taktisk';
    return 'nederlag';
  },
  malText: function (G) { return 'A salvo ' + Math.round(100 * G.scen.undan(G)) + ' % · loma ' + G.hallt + (G.hallt === 1 ? ' turno' : ' turnos'); },
  efter: {
    lysande: 'Una gran parte del cuerpo ya va por el camino del sur, y detrás la retaguardia sigue de pie bajo la lluvia, disparando. Cuando se cierra el cerco casi no queda nadie adentro. En Lomas Valentinas tuvieron tiempo de cavar.',
    seger: 'La lluvia cae sobre una larga fila de gente que va hacia el sur: batallones, jinetes, carretas. No están todos. Pero lo que camina ahí es un cuerpo de ejército, no un puñado de sobrevivientes.',
    taktisk: 'Algunos batallones salieron antes de que se cerrara el camino. El resto quedó en la loma, bajo la lluvia. Son más que en la realidad, y no se siente como una victoria.',
    nederlag: 'Los jinetes se encontraron detrás de la loma, igual que el 11 de diciembre de 1868. Cuando para la lluvia hay silencio junto al arroyo. Un pequeño grupo sigue a Caballero hacia el sur.' },
  nasta: {}
};

// ═══════════════ LOMAS VALENTINAS, 21–27 december 1868 ═══════════════
/* Slaget har två stormningar med några dagar emellan. Tur 1–5 är den 21 december: brasilianarna från norr, och Andrade Neves ryttare mot Potrero Mármol
   i öster. Inför tur 6 kommer uppehållet (uppehall): brevet på julafton, och spelaren hinner med två av fyra saker. Tur 6 är bombardemanget den 25 (bomb),
   och från tur 8, den 27, kommer argentinare och uruguayaner över Pikysyry i söder.
   De förband som kom undan vid Avay står med i linjen (veteraner, K.FORARBETE i ft_krig.js). Utan dem är linjen tunn, som i verkligheten.
   Pojkarna från Cerro León är historia. De blir aldrig förband som spelaren flyttar. Kartan är förenklad och förbandsnumren är ungefärliga. */
var VET_PLATS = { inf: [[7, 6], [10, 6], [5, 6], [12, 6], [9, 8], [8, 12], [12, 12], [4, 7]], art: [[10, 7], [6, 7]], cav: [[12, 8], [6, 9], [15, 9]] };
FT.SCEN.lomas = {
  id: 'lomas', kort: 'El cuartel general en la loma de Itá Ybaté es lo último que queda entre los aliados y Asunción. Resiste siete días.', namn: 'Lomas Valentinas', datum: '21–27 de diciembre de 1868', plats: 'la loma de Itá Ybaté, al sur de Villeta', befal: 'lopez', befalNamn: 'Mariscal Francisco Solano López',
  hist: 'La larga trinchera del arroyo Pikysyry miraba al sur, y Caxias llegó por el norte. El 21 de diciembre de 1868 López hizo fusilar a su hermano, a su cuñado y al obispo, acusados de traición. Ese mismo día, a las tres de la tarde, los brasileños asaltaron Itá Ybaté en dos columnas. Tomaron la primera línea y casi llegaron hasta el final, pero no más allá. En Nochebuena los aliados exigieron a López que se rindiera. Dijo que no. El día de Navidad 46 cañones dispararon contra la loma, y el 27 llegó el último ataque, ahora con argentinos y uruguayos. López se fue a caballo con unos pocos. Entre los que se quedaron había mujeres, y muchachos de doce y trece años.',
  uppdrag: 'Sostén el cuartel general de Itá Ybaté durante doce turnos. La trinchera norte y el camino de Potrero Mármol también cuentan: si conservas los tres y te queda casi la mitad de la fuerza, será una victoria brillante.',
  tips: 'Vienen del norte el 21 y de todos lados el 27. Si pierdes el camino del este, nadie podrá reponer munición. Guarda algo para el sur y aprovecha bien los días de en medio.',
  turer: 12, forst: 'py', borja: [9, 7], prestige: { py: 50, al: 120 }, dagar: { 1: '21 dic', 6: '25 dic', 8: '27 dic' },
  karta: [
    '..p......m....p..mmm',
    '.p...ll......p...mmm',
    '...p.ll....p.....mm.',
    '..p.......p....p....',
    'm.....p......p......',
    '.p...p...p.......m..',
    'm...tttttttttt..mmm.',
    '.p..l..c.....l..mmm.',
    'p...l....l...l......',
    '....l..llfll.l......',
    '.p...l...c..l.....p.',
    'p......p......p..pmm',
    '...tttttttttttt..mmm',
    'aaaaaaaaaaaaaaaaaaaa',
    '..p....p....p...p...',
    '.....p......p....p..'],
  vagar: [[[8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 6]], [[9, 9], [9, 10], [9, 11], [9, 12]], [[9, 9], [10, 9], [11, 9], [12, 9], [13, 9], [14, 9], [15, 9], [16, 9], [17, 9], [18, 9], [19, 9]]],
  etiketter: [[5, 0, 'CUMBARITY', 1], [3, 13, 'ARROYO PIKYSYRY', 1], [19, 8, 'A Cerro León', 1], [8, 0, 'De Villeta', 1]],
  mal: [
    { id: 'hog', q: 9, r: 9, namn: 'Cuartel general', agare: 'py', v: 50 },
    { id: 'grav', q: 8, r: 6, namn: 'Trinchera norte', agare: 'py', v: 30 },
    { id: 'vag', q: 17, r: 9, namn: 'Potrero Mármol', agare: 'py', v: 30, egen: { ammo: true, hall: 'El camino del este resiste', taget: 'El camino del este está cerrado', kort: 'Sostén el camino. Por aquí pasan el ganado, las carretas y los refuerzos de Cerro León.', tillbaka: 'Los aliados cerraron el camino del este. Recupéralo.', forlust: 'Nadie puede reponer munición.', slut: 'Se perdió el camino de Potrero Mármol' } }],
  enheter: [
    // Norra graven
    ['inf_py', 'Batallón de Rifleros', 8, 6, { exp: 150, str: 8, grav: 1 }], ['inf_py', 'Batallón 6', 6, 6, { str: 7, grav: 1 }], ['inf_py', 'Batallón 23', 11, 6, { str: 7, grav: 1 }], ['inf_py', 'Batallón de Marina', 9, 6, { str: 7, grav: 1 }],
    ['hart_py', 'El cañón Whitworth', 9, 7, { str: 6, grav: 1 }], ['art_py', 'Batería Itá Ybaté', 7, 7, { str: 7, grav: 1 }],
    // Kring högkvarteret och längs Pikysyry
    ['inf_py', 'Batallón 46', 9, 9, { str: 6, grav: 1 }], ['cav_py', 'Acá Verá', 10, 9, { exp: 150, str: 8, res: true }],
    ['inf_py', 'Batallón 18', 6, 12, { str: 6, grav: 1 }], ['inf_py', 'Batallón 27', 10, 12, { str: 6, grav: 1 }], ['art_py', 'Batería Pikysyry', 9, 11, { str: 6 }],
    ['cav_py', 'Regimiento 20', 17, 9, { str: 6 }],
    // Jacinto Machado Bittencourts kolonn (höger) och José Luís Mena Barretos (vänster)
    ['inf_br', '1º de Linha', 7, 3, { str: 9 }], ['inf_br', '13º de Linha', 8, 3, { str: 9 }], ['inf_br', '8º de Linha', 6, 3, { str: 9 }], ['inf_br', '16º de Linha', 8, 1, { str: 9 }],
    ['inf_br', '11º de Linha', 11, 3, { str: 9 }], ['inf_br', '36º Voluntários', 12, 3, { str: 9 }], ['inf_br', '40º Voluntários', 10, 2, { str: 8 }],
    ['art_br', 'Mallet I', 5, 2, { str: 9, exp: 100 }], ['art_br', 'Mallet II', 6, 2, { str: 9, exp: 100 }], ['art_br', 'Batería 3', 12, 1, { str: 8 }],
    ['cav_br', 'Jinetes de Câmara', 14, 3, { str: 8, exp: 100 }], ['cav_br', '6º Cavalaria', 10, 0, { str: 8, res: true }]],
  forst_trupper: [
    { tur: 2, sida: 'al', text: '¡Andrade Neves rodea por el este, hacia el ganado de Potrero Mármol!', visa: 'vag', enheter: [
      ['cav_br', '3º Cavalaria', 18, 3, { str: 8, mot: 'vag' }]] },
    { tur: 3, sida: 'al', text: 'Avanzan nuevos batallones desde Villeta.', enheter: [
      ['inf_br', '2º de Linha', 7, 0, { str: 8 }], ['inf_br', '10º de Linha', 9, 0, { str: 8 }]] },
    { tur: 8, sida: 'al', text: '¡Los argentinos y los uruguayos cruzan el Pikysyry por el sur!', visa: 'hog', enheter: [
      ['inf_ar', 'Córdoba', 7, 15, { str: 9 }], ['inf_ar', 'Santa Fe', 9, 15, { str: 9 }], ['inf_ar', '4º de Línea', 11, 15, { str: 9 }], ['inf_ar', '5º de Línea', 13, 15, { str: 9 }], ['inf_uy', 'Los uruguayos', 5, 15, { str: 7 }], ['art_ar', 'La batería argentina', 8, 15, { str: 8 }]] },
    { tur: 9, sida: 'al', text: 'La caballería va otra vez hacia Potrero Mármol. ¡El cerco se está cerrando!', visa: 'vag', enheter: [
      ['cav_br', '1º Cavalaria', 18, 3, { str: 8, mot: 'vag' }], ['cav_ar', 'Regimiento 3', 19, 15, { str: 7, mot: 'vag' }]] }],
  ai: { al: { stans: 'anfall', mod: 1.4 }, py: { stans: 'forsvar' } },
  // De som kom undan vid Avay: [[namn, typ, styrka, omgångar]] → förband i linjen. Gevären från Cerrito följer med om det finns patroner kvar.
  veteraner: function (l) {
    var n = { inf: 0, art: 0, cav: 0 }, till = [];
    (l || []).forEach(function (v) { var kl = FT.TYP[v[1]].kl; if (!n.hasOwnProperty(kl) || !VET_PLATS[kl][n[kl]]) return; var p = VET_PLATS[kl][n[kl]++], o = { str: Math.max(2, Math.min(10, v[2])), exp: v[0] === 'Batallón 40' || v[0] === 'Acá Carayá' ? 250 : 100, grav: 1 }; if (v[1] === 'spe_py') o.ammo = Math.max(1, v[3] || 1); if (v[0] === 'Batallón 40') o.karna = 'bat40'; if (v[0] === 'Acá Carayá') o.karna = 'carayá'; till.push([v[1], v[0], p[0], p[1], o]); });
    return till;
  },
  // Den lilla skaran som följde Caballero i verkligheten
  skaran: [['Acá Carayá', 'cav_py', 4]],
  prova: { av: 'Probar con el cuerpo de Avay a salvo', pa: '✓ El cuerpo de Avay está en la línea', annars: function () { return { till: FT.SCEN.lomas.veteraner(FT.SCEN.lomas.skaran) }; }, med: function () { return { till: FT.SCEN.lomas.veteraner([['Batallón 40', 'inf_py', 8], ['Batallón 12', 'inf_py', 7], ['Batallón 13', 'inf_py', 7], ['Batallón 24', 'inf_py', 7], ['Batallón 3', 'inf_py', 8], ['Batallón 38', 'inf_py', 8], ['Acá Carayá', 'cav_py', 8], ['Regimiento 13', 'cav_py', 7], ['Batería Caballero', 'art_py', 7]]) }; } },
  seger: { sida: 'py', typ: 'hall', slut: [[1, 'seger']] },
  vader: { 4: 'regn', 6: 'klart' }, skyfall: 2,
  bomb: { tur: 6, sida: 'al', runt: [9, 9, 6], text: 'Día de Navidad. Cuarenta y seis cañones abren fuego contra la loma.' },
  uppehall: {
    tur: 6, antal: 2, rubrik: 'Nochebuena de 1868',
    text: ['El asalto terminó. Los aliados se repliegan a Cumbarity para ordenar las filas. En la oscuridad, Caballero y Valois Rivarola recuperaron la trinchera con lo que quedaba de la escolta.',
      'A las siete de la mañana llega una bandera blanca. La carta dice que López debe deponer las armas en doce horas. A las tres manda su respuesta: no. A ti nadie te preguntó.',
      'Ha llegado gente de Cerro León, Caapucú e Ypoá. Algunos son viejos, otros apenas están curados, y muchos son muchachos de doce o trece años con gorras demasiado grandes.',
      'Te alcanza el tiempo para dos cosas antes de que empiecen los cañones.'],
    val: [
      { id: 'pojkar', namn: 'Sacar de aquí a los muchachos y a los heridos', text: 'Salen esta noche, al este, hacia Cerro León. Uno de los batallones va con ellos para cargar.' },
      { id: 'grav', namn: 'Cavar', text: 'Trincheras más hondas para todos, también en el sur. Ayuda contra el bombardeo.' },
      { id: 'kanon', namn: 'Traer los cañones de entre las líneas', text: 'Quedaron allí el 21. Una batería más, si les alcanza el tiempo.' },
      { id: 'vag', namn: 'Sostener el camino del este', text: 'La gente de Ypoá levanta un parapeto a través del camino en Potrero Mármol.' }],
    gor: function (G, v) {
      function har(x) { return v.indexOf(x) >= 0; }
      var plats = [[7, 2], [8, 2], [9, 2], [6, 2], [10, 2], [11, 2], [5, 3], [12, 2], [4, 2], [13, 3], [7, 0], [9, 0], [11, 0], [6, 0]], kan = [[5, 1], [6, 1], [5, 2], [12, 1]], ry = [[14, 2], [15, 2], [3, 2], [14, 0], [15, 0]], i = 0, k = 0, c = 0, egna = [];
      G.enh.forEach(function (u) { if (!u.alive) return; u.supp = 0; u.nere = u.ligger = false; u.moved = u.fired = false; if (u.sida === 'al' && u.T.mt !== 3) { G.at[u.r * G.W + u.q] = null; u.q = u.r = -9; } else egna.push(u); });
      G.enh.forEach(function (u) { if (!u.alive || u.sida !== 'al' || u.T.mt === 3) return; var p = u.T.kl === 'art' ? kan[k++ % kan.length] : u.T.kl === 'cav' ? ry[c++ % ry.length] : plats[i++ % plats.length]; FT.stall(G, u, p[0], p[1], true); u.str = Math.min(10, u.str + 2); u.ammo = u.T.ammo; u.ent = 0; u.mot = null; });
      G.mal.forEach(function (m) { m.agare = 'py'; });      // graven togs tillbaka i mörkret, och ryttarna i öster red hem med boskapen
      if (har('grav')) G.djupt = 'py';
      egna.forEach(function (u) { u.str = Math.min(10, u.str + 1); if (!u.T.rep) u.ammo = u.T.ammo; u.ent = Math.max(u.ent, Math.min(FT.maxEnt(G, u), (FT.terr(G, u.q, u.r).ent || 0) + (har('grav') ? 3 : 0))); });
      FT.nyEnhet(G, ['inf_py', 'La gente de Cerro León', 9, 10, { str: 6 }]); if (!har('pojkar')) FT.nyEnhet(G, ['inf_py', 'La gente de Caapucú', 7, 11, { str: 6 }]);
      if (har('kanon')) FT.nyEnhet(G, ['art_py', 'Los cañones recuperados', 8, 7, { str: 7, grav: 1 }]);
      if (har('vag')) { var w2 = G.at[9 * G.W + 17]; if (w2) FT.stall(G, w2, 16, 10); var y = FT.nyEnhet(G, ['inf_py', 'La gente de Ypoá', 17, 9, { str: 7 }]); y.ent = 4; }
    } },
  efterTur: function (G) { var h = G.mal[0]; G.utanHog = h.agare === 'py' ? 0 : (G.utanHog || 0) + 1; },
  dom: function (G, helTur, x) {
    var h = G.mal[0].agare === 'py', gr = G.mal[1].agare === 'py', v = G.mal[2].agare === 'py', s = FT.styrka(G, 'py') / G.start.py;
    if (!x.levP) return 'nederlag';
    if (!x.levE) return s >= 0.45 ? 'lysande' : 'seger';
    if (!helTur) return null;
    if (!h && G.tur !== G.scen.uppehall.tur - 1 && (G.utanHog || 0) >= 1) return v && s >= 0.25 ? 'taktisk' : 'nederlag';      // två turer i följd utan högkvarteret: det är över
    if (G.tur < G.scen.turer) return null;
    if (!h) return v && s >= 0.25 ? 'taktisk' : 'nederlag';
    if (gr && v && s >= 0.45) return 'lysande';
    return gr || v ? 'seger' : 'taktisk';
  },
  malText: function (G) { var n = G.mal.filter(function (m) { return m.agare === 'py'; }).length; return '⚑ ' + n + '/3' + (G.mal[0].agare === 'py' ? '' : ' · ¡tomaron el cuartel general!'); },
  efter: {
    lysande: 'La noche del 27 de diciembre hay silencio alrededor de Itá Ybaté. La trinchera resiste, el camino está abierto y Caxias cuenta a sus muertos por tercera vez en un mes. En Río de Janeiro alguien empieza a preguntar para qué es la guerra.',
    seger: 'La loma resiste. A su alrededor casi no hay nadie que no esté herido. Los aliados se repliegan hacia Villeta, y el camino a Asunción sigue cerrado.',
    taktisk: 'Al anochecer, lo que queda del ejército camina hacia el este, rumbo a Cerro León. Nadie dio la orden y nadie los detuvo. López ya se fue a caballo.',
    nederlag: 'El cerco se cerró, igual que el 27 de diciembre de 1868. López se fue a caballo con unos pocos. Los demás no tenían caballos.' },
  nasta: {}
};

// ═══════════════ PIRIBEBUY, 12 augusti 1869 ═══════════════
/* Det första räddningsslaget. Staden går inte att hålla, och spelet säger det. I stället står en ny vagn vid kyrkan varje morgon (vagnar), sex i rad så länge
   kyrkan hålls, och spelaren bestämmer vad var och en ska lasta: människor, riksarkivet, statens tryckpress eller marskalkens silver. Det som kommer ut
   norrut räknas i "Det som finns kvar" (K.kvar i ft_krig.js). Slaget är över när sista vagnen är ute eller tagen: ingen behöver hålla ut för sakens skull.
   Arkivet, statskassan och tryckpressen fanns i staden på riktigt. Vägen ut norrut är spelets påhitt: staden var omringad. Försvararnas förband är inte
   kända, och därför heter de efter den del av vallen de står på. Kvinnor och pojkar stod också där. Det sägs i texten, aldrig i ett förbandsnamn. */
FT.SCEN.piribebuy = {
  id: 'piribebuy', kort: 'La tercera capital del país es un pueblo con un terraplén. No se puede sostener. La pregunta es qué alcanza a salir antes de que caiga.', namn: 'Piribebuy', datum: '12 de agosto de 1869', plats: 'en la Cordillera, al este de Asunción', befal: null, befalNamn: 'Teniente coronel Pedro Pablo Caballero',
  hist: 'Cuando el ejército fue vencido, el gobierno se mudó aquí, y con él el archivo nacional, el tesoro y la imprenta del Estado. Todavía en julio la imprenta sacaba un periódico. En un galpón largo yacían cientos de heridos. El teniente coronel Caballero pidió a las familias que se fueran al monte, pero la mayoría se quedó. El 12 de agosto de 1869 el conde de Eu puso alrededor del pueblo unos 20.000 hombres y 47 cañones. En el terraplén había unos 1.600: soldados, viejos, mujeres y muchachos. Rechazaron dos asaltos. El tercero entró. El archivo fue quemado o llevado a Río de Janeiro.',
  uppdrag: 'Saca todo lo que puedas hacia el norte. Mientras se sostenga la iglesia, cada turno hay una carreta nueva, seis en total, y tú decides qué carga.',
  tips: 'Los cañones empiezan al amanecer. La caballería va hacia el camino del norte, desde el este en el turno 4 y desde el oeste en el turno 6, así que pon a alguien allí a tiempo. La batalla termina cuando sale la última carreta.',
  turer: 10, forst: 'py', borja: [8, 6], prestige: { py: 50, al: 80 }, rakna: 'kyrka',
  karta: [
    'mm..p.......p..mm',
    '....l.......l....',
    'mmml.........lmmm',
    'mmmml.......lmmmm',
    'mmmmm.......mmmmm',
    'mmmmmttt.tttmmmmm',
    'mmm..t.v.v.t..mmm',
    '.....tvvfvvt..p..',
    '.l...t.v.v.t...l.',
    '.....t.....t.....',
    '..p..ttttttt..p..',
    'aaaaaaaaaaaaaaaaa',
    '..e...p....e...p.',
    '.l...l.....l...l.',
    '..p.....p.....p..'],
  vagar: [[[8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 6], [8, 7]]],
  etiketter: [[3, 11, 'ARROYO MBOREVÍ', 1], [8, 0, 'A Caraguatay', 1], [3, 2, 'La loma', 1]],
  mal: [{ id: 'kyrka', q: 8, r: 7, namn: 'La iglesia', agare: 'py', v: 40 }, { id: 'vag', q: 8, r: 3, namn: 'El camino al norte', agare: 'py', v: 20 }],
  utgang: { sida: 'py', rutor: [[7, 0], [8, 0], [9, 0]] },
  vagnar: {
    antal: 6, mal: 'kyrka', plats: [8, 5], lager: { folk: 3, arkiv: 3, press: 1, silver: 1 },
    laster: [
      { id: 'folk', typ: 'tro_py', namn: ['Los heridos', 'Los últimos del hospital', 'Las familias'], rubrik: 'La gente', text: 'Los heridos que están en el galpón.', sist: 'Las familias que no quisieron irse al monte.' },
      { id: 'arkiv', typ: 'ark_py', namn: ['Los arcones del archivo', 'Arcones del archivo, segunda carga', 'Arcones del archivo, última carga'], rubrik: 'El archivo', text: 'Trescientos años de papeles. Fronteras, tratados y nombres.' },
      { id: 'press', typ: 'pre_py', namn: ['La imprenta'], rubrik: 'La imprenta', text: 'Quien tiene una imprenta puede contar lo que pasó.' },
      { id: 'silver', typ: 'sil_py', namn: ['La plata del mariscal'], prestige: 25, rubrik: 'La plata del mariscal', text: 'La orden dice que va primero. Si obedeces recibes 25 de prestigio, pero no cuenta cuando termine la guerra.' }] },
  bomb: { tur: 1, sida: 'al', runt: [8, 7, 4], text: 'Amanece. Cuarenta y siete cañones disparan contra el pueblo desde las alturas.' },
  enheter: [
    ['inf_py', 'Puerta norte, lado oeste', 7, 5, { str: 7, grav: 1 }], ['inf_py', 'Puerta norte, lado este', 9, 5, { str: 7, grav: 1 }],
    ['inf_py', 'Terraplén oeste', 5, 7, { str: 7, grav: 1 }], ['inf_py', 'Esquina suroeste', 5, 9, { str: 7, grav: 1 }],
    ['inf_py', 'Terraplén este', 11, 7, { str: 7, grav: 1 }], ['inf_py', 'Esquina sureste', 11, 9, { str: 7, grav: 1 }],
    ['inf_py', 'Terraplén del arroyo, oeste', 6, 10, { str: 8, grav: 1 }], ['inf_py', 'Terraplén del arroyo', 8, 10, { str: 8, grav: 1 }], ['inf_py', 'Terraplén del arroyo, este', 10, 10, { str: 8, grav: 1 }],
    ['inf_py', 'La guardia de la iglesia', 8, 7, { str: 7, exp: 100, grav: 1 }],
    ['art_py', 'Los cañones del sur', 8, 9, { str: 7, grav: 1 }], ['art_py', 'Los cañones del oeste', 6, 8, { str: 6, grav: 1 }], ['art_py', 'Los cañones del este', 10, 8, { str: 6, grav: 1 }],
    ['cav_py', 'Los jinetes de la puerta', 9, 3, { str: 7, exp: 100, res: true }],
    // Osório i söder, nere vid bäcken. Vitorino i öster och João Manuel Mena Barreto i väster går in senare
    ['inf_br', '1º de Linha', 7, 13, { str: 10, mot: 'kyrka' }], ['inf_br', '8º de Linha', 9, 13, { str: 10, mot: 'kyrka' }], ['inf_br', '16º de Linha', 6, 14, { str: 10, mot: 'kyrka' }], ['inf_br', '36º Voluntários', 10, 14, { str: 10, mot: 'kyrka' }], ['inf_br', '3º de Linha', 8, 14, { str: 10, mot: 'kyrka' }],
    ['art_br', 'Mallet I', 5, 13, { str: 10, exp: 100 }], ['art_br', 'Mallet II', 11, 13, { str: 10, exp: 100 }], ['art_br', 'Batería del este', 15, 8, { str: 9 }], ['art_br', 'Batería del oeste', 1, 8, { str: 9 }]],
  forst_trupper: [
    { tur: 3, sida: 'al', text: 'El segundo asalto. Esta vez también vienen del este.', enheter: [['inf_br', '4º Voluntários', 16, 8, { str: 10, mot: 'kyrka' }], ['inf_br', '11º de Linha', 16, 9, { str: 10, mot: 'kyrka' }], ['inf_br', '34º Voluntários', 16, 7, { str: 9, mot: 'kyrka' }], ['inf_br', '40º Voluntários', 8, 14, { str: 9, mot: 'kyrka' }]] },
    { tur: 3, sida: 'py', text: 'Exploradores: la caballería rodea la loma por el este. ¡En un turno estará en el camino!', visa: 'vag', enheter: [] },
    { tur: 4, sida: 'al', text: '¡La caballería de Câmara viene del este, hacia el camino al norte!', visa: 'vag', enheter: [['cav_br', 'Jinetes de Câmara', 16, 1, { str: 6, exp: 100, mot: 'vag' }]] },
    { tur: 5, sida: 'al', text: 'El tercer asalto. El propio general Mena Barreto cabalga al frente por el oeste.', enheter: [
      ['inf_br', '2º de Linha', 0, 8, { str: 10, mot: 'kyrka' }], ['inf_br', '27º Voluntários', 0, 9, { str: 10, mot: 'kyrka' }], ['inf_br', '13º de Linha', 0, 7, { str: 10, mot: 'kyrka' }], ['cav_br', 'La caballería de Mena Barreto', 1, 9, { str: 8, exp: 100, mot: 'kyrka' }]] },
    { tur: 6, sida: 'al', text: 'También viene caballería del oeste. ¡Se cierra el cerco!', visa: 'vag', enheter: [['cav_br', '1º Cavalaria', 0, 1, { str: 6, mot: 'vag' }]] }],
  ai: { al: { stans: 'anfall', mod: 1.8 }, py: { stans: 'forsvar' } },
  seger: { sida: 'py', typ: 'hall', slut: [[1, 'seger']] },
  prova: { av: 'Probar con el hospital ya vacío', pa: '✓ El hospital ya está vacío', med: function () { return { lager: { folk: 1 } }; } },
  poang: function (G) { var r = FT.raddat(G); return r.folk + r.arkiv + 2 * r.press + (G.scen.vallen(G) >= 0.3 ? 1 : 0); },
  vallen: function (G) { var n = 0, n0 = 0; G.enh.forEach(function (u) { if (u.sida !== 'py' || u.T.tross) return; n0 += u.str0; if (u.alive || u.ute) n += u.str; }); return n / n0; },      // hur stor del av försvararna som lever när sista vagnen är ute
  dom: function (G, helTur) {
    var v = G.enh.some(function (u) { return u.alive && u.sida === 'py' && u.T.tross; }), fler = G.tur < G.scen.vagnar.antal && G.mal[0].agare === 'py' && FT.laster(G).length > 0, slag = G.enh.some(function (u) { return u.alive && u.sida === 'py'; });
    if (slag && (!helTur || (G.tur < G.scen.turer && (v || fler)))) return null;
    var p = G.scen.poang(G); return p >= 7 ? 'lysande' : p >= 6 ? 'seger' : p >= 3 ? 'taktisk' : 'nederlag';
  },
  malText: function (G) { var n = 0, r = FT.raddat(G); for (var k in r) n += r[k]; return 'Carretas fuera: ' + n + (G.mal[0].agare === 'py' ? '' : ' · tomaron la iglesia'); },
  gradNamn: { lysande: 'Casi todo salió', seger: 'Salió lo más importante', taktisk: 'Algo salió', nederlag: 'Casi nada salió' },
  efter: {
    lysande: 'El pueblo cae por la tarde. No hay nada en la iglesia, nada en el galpón y nada en la casa baja donde se imprimía el periódico. Lejos, al norte, una fila de carretas cruza la loma, y nadie mira atrás.',
    seger: 'El pueblo cae. En un cuarto vacío de la que fue la casa de gobierno, un teniente brasileño encuentra estantes con polvo en líneas rectas. Alguien llegó antes.',
    taktisk: 'El pueblo cae. Algunas carretas cruzaron la loma antes de que se cerrara el camino. Los que van en ellas no cuentan carretas. Se cuentan entre ellos.',
    nederlag: 'Fue como el 12 de agosto de 1869. El archivo arde en la plaza, y lo que no arde lo empaca otro.' },
  nasta: {}
};

// ═══════════════ FÄLTTÅGSTRÄDET ═══════════════
// hyp = hypotetiskt slag, efter = vilket slag det grenar ut från, krav = vad som låser upp det
FT.KAMPANJ = [
  { ar: '1864–1865', rubrik: 'La ofensiva', noder: [
    { id: 'coimbra', namn: 'El fuerte Coimbra', datum: '27–28 dic 1864', text: 'La flotilla de Barrios remonta el río Paraguay y ataca el fuerte brasileño de Mato Grosso. La guarnición lo abandona a los dos días.' },
    { id: 'h_cuiaba', hyp: true, efter: 'coimbra', krav: 'Victoria brillante en Coimbra', namn: 'La marcha a Cuiabá', text: 'En la realidad los paraguayos se detuvieron en Corumbá. Aquí siguen río arriba hacia la capital de Mato Grosso.' },
    { id: 'h_paysandu', hyp: true, efter: null, namn: 'La marcha forzada a Paysandú', text: 'Si López hubiera ido directo al sur en vez de a Mato Grosso: una marcha de 620 km por los esteros de Corrientes para salvar a los blancos sitiados del Uruguay antes de que la ciudad caiga el 2 de enero de 1865. Logística, campamentos y enfermedades.' },
    { id: 'corrientes', namn: 'Corrientes', datum: '13–14 abr 1865', text: 'Vapores paraguayos toman dos buques de guerra argentinos en el puerto, y al día siguiente el general Robles entra en la ciudad. La Argentina entra en la guerra.' },
    { id: 'riachuelo', namn: 'Riachuelo', datum: '11 jun 1865', text: 'La batalla naval decisiva de la guerra. La escuadra de Meza debe sorprender a la flota brasileña abajo de Corrientes, pero pierde. El bloqueo se cierra alrededor del Paraguay.' },
    { id: 'h_goya', hyp: true, efter: 'riachuelo', krav: 'Victoria en el Riachuelo', namn: 'La batalla naval de Goya', text: 'Con la escuadra brasileña batida, el Paraná queda abierto. El ejército de Robles y la escuadra van juntos al sur.' },
    { id: 'cuevas', namn: 'Paso de Cuevas', datum: '12 ago 1865', text: 'Las baterías costeras de Bruguez cañonean a la flota brasileña cuando baja por el Paraná.' },
    { id: 'yatay', namn: 'Yatay', datum: '17 ago 1865', text: 'La columna del mayor Duarte, unos 3 000 hombres, se topa junto al río Uruguay con el ejército de Flores, muchas veces más fuerte, y es aplastada.' },
    { id: 'h_concordia', hyp: true, efter: 'yatay', krav: 'Victoria en Yatay o en Goya', namn: 'Concordia', text: 'El ataque al campamento de reunión de Mitre en Entre Ríos. Los jinetes de Urquiza ya se negaron una vez a marchar contra el Paraguay. La pregunta es qué lado eligen ahora.' },
    { id: 'uruguaiana', namn: 'Uruguayana', datum: 'ago–18 sep 1865', text: 'La columna de Estigarribia queda encerrada en la ciudad brasileña y capitula ante el emperador Pedro II, Mitre y Flores.' },
    { id: 'h_alegrete', hyp: true, efter: 'uruguaiana', krav: 'Victoria en Uruguayana', namn: 'El camino a Porto Alegre', text: 'Estigarribia rompe el sitio y se interna en Rio Grande do Sul.' },
    { id: 'h_montevideo', hyp: true, efter: 'h_concordia', krav: 'Victoria en Concordia y también en Rio Grande', namn: 'Montevideo', text: 'Las columnas se encuentran junto al río Uruguay y van hacia Montevideo para reponer a los blancos. Ese era el objetivo original de la guerra.' }] },
  { ar: '1866', rubrik: 'La invasión', noder: [
    { id: 'corrales', namn: 'Corrales (Pehuajó)', datum: '31 ene 1866', text: 'Incursión paraguaya a través del Paraná contra la Guardia Nacional de Buenos Aires.' },
    { id: 'patria', namn: 'Paso de la Patria', datum: '16–23 abr 1866', text: 'Los aliados cruzan el Paraná en Itapirú. López retira el ejército detrás del Estero Bellaco.' },
    { id: 'bellaco' }, { id: 'tuyuti' },
    { id: 'h_patria', efter: 'tuyuti', krav: 'Victoria brillante en Tuyutí', kravGrad: 'lysande' },
    { id: 'h_corrientes2', hyp: true, efter: 'h_patria', krav: 'Victoria en Paso de la Patria', namn: 'Segunda batalla de Corrientes', text: 'Con el ejército aliado batido, el Paraguay vuelve a cruzar el Paraná.' },
    { id: 'yatayti', namn: 'Yataytí Corá', datum: '10–11 jul 1866', text: 'Dos días de combate por un palmar en el ala derecha aliada.' },
    { id: 'boqueron', namn: 'Boquerón del Sauce', datum: '16–18 jul 1866', text: 'Los aliados asaltan las trincheras del monte del Sauce y son rechazados con grandes pérdidas.' },
    { id: 'curuzu', namn: 'Curuzú', datum: '1–3 sep 1866', text: 'El cuerpo de Porto Alegre toma la batería del río con ayuda de la escuadra. El acorazado Rio de Janeiro choca con minas y se hunde.' },
    { id: 'curupayty' },
    { id: 'h_curuzu', hyp: true, efter: 'curupayty', krav: 'Victoria brillante en Curupayty', namn: 'El contraataque a Curuzú', text: 'En la realidad López dejó que la victoria se perdiera en la arena. Aquí Díaz contraataca al cuerpo sacudido de Porto Alegre antes de que alcance a recuperarse.' },
    { id: 'h_fred', hyp: true, efter: 'h_curuzu', krav: 'Victoria en Curuzú, y diplomacia', namn: 'Paz con la Argentina', text: 'Mitre tiene rebeliones en las provincias y un ejército batido. Una segunda conferencia en Yataytí Corá puede sacar a la Argentina de la guerra. Después el Brasil queda solo.' }] },
  { ar: '1867–1868', rubrik: 'Humaitá', noder: [
    { id: 'laguna', namn: 'La retirada de Laguna', datum: 'may–jun 1867', text: 'Una columna brasileña de Mato Grosso entra en el norte del Paraguay y vuelve perseguida por la caballería paraguaya, el hambre y el cólera.' },
    { id: 'h_bolivia', hyp: true, efter: 'laguna', krav: 'Alianza con Bolivia (diplomacia)', namn: 'El ejército de Bolivia', text: 'Si se cierra la alianza, un cuerpo boliviano baja por el Chaco y abre un nuevo frente en Mato Grosso.' },
    { id: 'tatayiba', namn: 'Tatayibá', datum: '21 oct 1867', text: 'La caballería de Caballero cae en una emboscada de la caballería brasileña en las afueras de Humaitá.' },
    { id: 'tuyuti2', namn: 'Segunda batalla de Tuyutí', datum: '3 nov 1867', text: 'Barrios cae sobre el campamento aliado al amanecer. Lo saquean y lo queman, pero el contraataque lo expulsa con graves pérdidas.' },
    { id: 'humaita', namn: 'El paso de Humaitá', datum: '19 feb 1868', text: 'Acorazados brasileños fuerzan el paso frente a la cadena y los cañones de la fortaleza.' },
    { id: 'h_kedjan', hyp: true, efter: 'humaita', krav: 'Victoria en el paso', namn: 'La cadena aguanta', text: 'Los acorazados no pasan. Caxias tiene que tomar Humaitá por tierra.' },
    { id: 'kanoterna', namn: 'Las canoas contra los acorazados', datum: '2 mar 1868', text: 'Paraguayos en canoas abordan los acorazados Lima Barros y Cabral en la oscuridad y son rechazados.' },
    { id: 'h_pansar', hyp: true, efter: 'kanoterna', krav: 'Victoria en el ataque de las canoas', namn: 'Segundo Riachuelo', text: 'El abordaje sale bien, y de pronto el Paraguay tiene acorazados propios.' },
    { id: 'acayuaza', namn: 'Acayuazá', datum: '18 jul 1868', text: 'Victoria paraguaya en el Chaco, frente a Humaitá, mientras la guarnición prepara la salida.' },
    { id: 'humaitas_fall', namn: 'La caída de Humaitá', datum: 'jul–ago 1868', text: 'El asalto de Osório del 16 de julio es rechazado, pero la fortaleza se evacua y los restos de la guarnición se rinden en Isla Poí el 5 de agosto.' }] },
  { ar: 'Diciembre de 1868', rubrik: 'Campaña de Pikysyry', noder: [
    { id: 'ytororo' },
    { id: 'h_villeta', hyp: true, efter: 'ytororo', krav: 'Victoria en Ytororó', namn: 'La trampa de Villeta' },
    { id: 'avay' },
    { id: 'lomas' },
    { id: 'h_asuncion', hyp: true, efter: 'lomas', krav: 'Victoria en Lomas Valentinas', namn: 'La defensa de Asunción', text: 'En la realidad la capital cayó sin combate. Aquí el ejército aliado tiene que tomarla calle por calle.' }] },
  { ar: '1869–1870', rubrik: 'La cordillera', noder: [
    { id: 'piribebuy' },
    { id: 'acosta', namn: 'Acosta Ñu', datum: '16 ago 1869', text: 'La retaguardia de Caballero, en gran parte muchachos y ancianos, resiste al ejército aliado un día entero. En el Paraguay, el dieciséis de agosto es el Día del Niño. Es en memoria de ellos.' },
    { id: 'cerro', namn: 'Cerro Corá', datum: '1 mar 1870', text: 'El último combate de la guerra. López cae junto al arroyo Aquidabán-Nigüí.' },
    { id: 'h_cerro', hyp: true, efter: 'cerro', krav: 'Victoria en Cerro Corá', namn: 'La ruptura', text: 'Los restos del ejército se abren paso al norte, hacia Bolivia y un gobierno en el exilio.' }] }
];

// ═══════════════ FÄLTÖVNINGEN PÅ PLAYA ANCHA, april 1864 (resan till Chile) ═══════════════
// Ett litet övningsslag med lösa skott. Två chilenska sidor, blå och röd. Spelaren för blå sidan och ska ta flaggan på kullen.
// Startas av FT.UI.ovning('ovning', …) från ft_chile.js, syns inte bland slagen och räknas inte i kriget.
FT.SCEN.ovning = {
  id: 'ovning', ovning: true, namn: 'Maniobra en Playa Ancha', datum: 'abril de 1864', plats: 'los cerros sobre Valparaíso', befal: 'lopez', befalNamn: '',
  kort: 'Una maniobra con tiros de fogueo. El lado azul tiene que tomar la bandera del cerro antes de que termine el sexto turno.',
  uppdrag: 'Toma la bandera del cerro antes de que termine el sexto turno.',
  turer: 6, forst: 'py', prestige: { py: 0, al: 0 },
  sidor: { py: 'El lado azul', al: 'El lado rojo' }, flaggor: { py: 'cl', al: 'cr' },
  karta: [
    '..p.......m.',
    '.....p...mm.',
    '...p....l...',
    '.......ll.c.',
    '..p.....l...',
    '.....p......',
    '.m.......p..',
    'mm...p......'],
  mal: [{ id: 'kulle', q: 8, r: 3, namn: 'La bandera del cerro', agare: 'al', v: 0 }],
  etiketter: [[8, 2, 'El cerro'], [2, 7, 'El lado azul empieza aquí', 1]],
  enheter: [
    ['inf_cl', 'Buin 1º de Línea', 1, 3, { exp: 100 }], ['inf_cl', '2º de Línea', 1, 2], ['inf_cl', '3º de Línea', 1, 5],
    ['cav_cl', 'Cazadores a Caballo', 0, 6], ['art_cl', 'La batería azul', 0, 4],
    ['inf_cr', '4º de Línea', 8, 3, { grav: 1 }], ['inf_cr', 'Cívicos de Valparaíso', 7, 4, { str: 8 }], ['art_cr', 'La batería roja', 9, 3, { str: 6 }], ['cav_cr', 'Granaderos a Caballo', 10, 5, { str: 7 }]],
  ai: { al: { stans: 'forsvar' } },
  seger: { sida: 'py', typ: 'ta', lysande: 4, seger: 5, slut: [[1, 'taktisk']] },
  malText: function (G) { return G.mal[0].agare === 'py' ? '⚑ El cerro es suyo' : '⚑ Tomen el cerro'; },
  efter: {
    lysande: 'La bandera azul está en el cerro antes de que el lado rojo alcance a recargar. El coronel del lado rojo se quita la gorra y hace una reverencia, y los árbitros anotan sin levantar la vista.',
    seger: 'El cerro cayó con tiempo de sobra. Los cañones aplastaron a los que estaban arriba, y después avanzó la infantería. Ese es todo el arte.',
    taktisk: 'El cerro cayó, en el último momento. En un campo de verdad habría costado más que una tarde.',
    nederlag: 'La bandera roja sigue en el cerro cuando la trompeta toca el final. Los árbitros dicen con amabilidad que los cañones debieron disparar primero, y que al que está en una altura es difícil moverlo.' }
};

if (typeof module !== 'undefined' && module.exports) module.exports = FT;
})(typeof window !== 'undefined' ? window : globalThis);
