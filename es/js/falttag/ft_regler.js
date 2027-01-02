/* Fälttåget – regler. Ren logik utan DOM, så att samma kod körs i webbläsaren
   och i Node (balanstester). Inspirerat av Panzer General: hexrutor, zoner,
   initiativ, skansning, understödseld, erfarenhet, prestige och segergrader. */
(function (root) {
'use strict';
var FT = root.FT = root.FT || {};

// ── Terräng ──  cost: [fot, häst, hjul]; 99 = tar hela draget; 0 = omöjligt
FT.TERR = {
  '.': { id: 'campo', namn: 'Campo abierto', cost: [1, 1, 1], ent: 0, cover: 0, info: 'Fácil de cruzar, sin protección.' },
  'p': { id: 'palmar', namn: 'Palmar', cost: [1, 2, 2], ent: 1, cover: 1, info: 'Poca protección. Frena a los caballos y los cañones.' },
  'm': { id: 'monte', namn: 'Monte espeso', cost: [2, 3, 99], ent: 2, cover: 2, close: true, hide: true, info: 'Buena protección. Las unidades aquí solo se ven a una casilla de distancia.' },
  'l': { id: 'loma', namn: 'Loma', cost: [2, 2, 2], ent: 1, cover: 1, high: true, info: 'Ve más lejos y resiste mejor los ataques desde abajo.' },
  'e': { id: 'estero', namn: 'Estero', cost: [99, 99, 0], ent: 0, cover: 0, bog: true, info: 'Entrar cuesta todo el movimiento. Quien está aquí pelea peor.' },
  'a': { id: 'arroyo', namn: 'Vado (arroyo)', cost: [99, 99, 99], ent: 0, cover: 0, bog: true, vatten: 1, info: 'Agua baja. Cuesta todo el movimiento, y quien está aquí pelea peor.' },
  '~': { id: 'rio', namn: 'Río', cost: [0, 0, 0], naval: true, vatten: 2, info: 'Solo buques.' },
  'L': { id: 'laguna', namn: 'Laguna', cost: [0, 0, 0], vatten: 2, info: 'Infranqueable.' },
  't': { id: 'trinchera', namn: 'Trinchera', cost: [1, 2, 2], ent: 3, cover: 2, close: true, works: true, info: 'Fuerte protección. La caballería no puede con ella.' },
  'f': { id: 'fuerte', namn: 'Batería fortificada', cost: [1, 2, 1], ent: 4, cover: 3, close: true, works: true, info: 'La mejor protección del campo.' },
  'c': { id: 'campamento', namn: 'Campamento', cost: [1, 1, 1], ent: 1, cover: 1, info: 'Campamento de carpas. Poca protección.' },
  'v': { id: 'pueblo', namn: 'Pueblo', cost: [1, 1, 1], ent: 2, cover: 2, close: true, info: 'Las casas y los muros dan buena protección.' },
  'b': { id: 'paso', namn: 'Paso por el estero', cost: [1, 1, 1], ent: 0, cover: 0, vatten: 1, bro: true, info: 'Pasarela sobre el estero. El único camino rápido.' }
};

FT.NAT = {
  py: { namn: 'Paraguay', sida: 'py' }, br: { namn: 'Brasil', sida: 'al' },
  ar: { namn: 'Argentina', sida: 'al' }, uy: { namn: 'Uruguay', sida: 'al' },
  ub: { namn: 'Uruguay', sida: 'py' },      // Blancos: bara om Paysandú fick undsättning (K.ANDRAT i ft_krig.js)
  // Fältövningen i Chile (resan till Chile): två chilenska sidor med blå och röda band
  cl: { namn: 'El lado azul', sida: 'py' }, cr: { namn: 'El lado rojo', sida: 'al' }
};
FT.SIDA = { py: 'Paraguay', al: 'La Triple Alianza' };
FT.GRAD = { lysande: 'Victoria brillante', seger: 'Victoria', taktisk: 'Victoria táctica', nederlag: 'Derrota' };

// ── Förbandstyper ──  mt: 0 fot, 1 häst, 2 hjul, 3 flod
FT.TYP = {};
function typ(id, nat, namn, kl, bild, mt, mov, ini, rng, spot, sa, ha, gd, cd, ammo, kost, x) {
  var o = { id: id, nat: nat, namn: namn, kl: kl, bild: bild, mt: mt, mov: mov, ini: ini, rng: rng, spot: spot, sa: sa, ha: ha, gd: gd, cd: cd, ammo: ammo, kost: kost };
  for (var k in x || {}) o[k] = x[k];
  FT.TYP[id] = o;
}
//   id        nat   namn                       kl     bild     mt mov ini rng spot sa  ha  gd  cd  amm kost
typ('inf_py', 'py', 'Infantería',               'inf', 'inf',    0, 3,  3,  1,  2,   7,  2,  6,  8,  5, 10, { flinta: true, blank: true, tenaz: true, text: 'Mosquetes de chispa y bayoneta. Duros en el cuerpo a cuerpo, débiles bajo la lluvia.' });
typ('spe_py', 'py', 'Infantería con carabinas Spencer', 'inf', 'inf',  0, 3,  6,  2,  2,   8,  2,  6,  8,  8, 14, { rep: true, blank: true, tenaz: true, text: 'Siete tiros en el depósito y cartuchos metálicos que aguantan la lluvia. Pueden disparar a dos blancos por turno. El que recibe su fuego, y el que los asalta, queda clavado el turno siguiente. Cada turno que disparan gastan una carga, y los cartuchos no se pueden reponer.' });
typ('tro_py', 'py', 'Carretas con heridos',      'tross', 'tross', 2, 2,  0,  1,  1,   0,  0,  3,  2,  0, 10, { tross: true, last: 'folk', text: 'Carretas de bueyes con los que no pueden caminar. No pueden pelear. Nadie les dispara, pero si el enemigo las alcanza las captura.' });
// Vagnarna i Piribebuy (scen.vagnar): samma regler som kärrorna, men med annan last
typ('ark_py', 'py', 'Carreta con el archivo nacional',   'tross', 'trossark', 2, 2, 0, 1, 1,  0,  0,  3,  2,  0, 10, { tross: true, last: 'arkiv', text: 'Arcones con papeles: fronteras, tratados, sentencias y nombres. La carreta no puede pelear. Nadie le dispara, pero si el enemigo la alcanza, la toma.' });
typ('pre_py', 'py', 'Carreta con la imprenta',  'tross', 'trosspress', 2, 2, 0, 1, 1, 0, 0,  3,  2,  0, 10, { tross: true, last: 'press', text: 'La imprenta del Estado, y los tipógrafos que la conocen. La carreta no puede pelear. Nadie le dispara, pero si el enemigo la alcanza, la toma.' });
typ('sil_py', 'py', 'Carreta con la plata',       'tross', 'trossark', 2, 2, 0, 1, 1,  0,  0,  3,  2,  0, 10, { tross: true, last: 'silver', text: 'Los arcones del mariscal. Son pesados, y nadie puede mirar adentro.' });
typ('cav_py', 'py', 'Caballería',               'cav', 'cav',    1, 6,  6,  1,  3,   7,  1,  4,  5,  5, 12, { tenaz: true, text: 'Lanceros. Arrollan a la infantería desprotegida en campo abierto, inútiles contra trincheras.' });
typ('art_py', 'py', 'Batería de campaña',             'art', 'art',    2, 2,  2,  2,  2,   7,  5,  3,  2,  6, 15, { stilla: true, tenaz: true, text: 'Cañones lisos. Disparan a dos casillas, apoyan a los vecinos atacados.' });
typ('hart_py', 'py', 'Batería pesada',          'art', 'tung',   2, 0,  2,  3,  3,  9, 10,  5,  3,  9, 20, { stilla: true, tung: true, tenaz: true, text: 'Cañones de fortaleza. No se pueden mover. Peligrosos también para los buques.' });
typ('coh_py', 'py', 'Cohetes Congreve',         'art', 'raket',  0, 3,  3,  2,  2,   6,  1,  3,  3,  4,  9, { raket: true, tenaz: true, text: 'Lanzacohetes. Rara vez matan, pero aplastan al enemigo contra el suelo antes de un ataque.' });
typ('cha_py', 'py', 'Chata (lanchón con cañón)',       'nav', 'chata',  3, 1,  2,  3,  3,   7, 11,  9,  4,  6, 14, { hard: true, tenaz: true, text: 'Lanchón bajo con un solo cañón grueso. Difícil de acertar.' });
typ('vap_py', 'py', 'Vapor de ruedas',              'nav', 'vapor',  3, 5,  4,  2,  3,   6,  6,  6,  4,  6, 16, { hard: true, tenaz: true, text: 'Vapor fluvial armado, de madera.' });
typ('tag_py', 'py', 'Cañonera',                'nav', 'vapor',  3, 5,  4,  2,  3,   7,  7,  7,  4,  8, 18, { hard: true, tenaz: true, text: 'Cañonera de madera, tomada a los brasileños en el Paraná.' });
typ('enc_py', 'py', 'Acorazado',             'nav', 'pansar', 3, 4,  3,  3,  3,   7,  9, 13,  8,  8, 28, { hard: true, tenaz: true, text: 'Tomado desde canoas. Las balas de los cañones de campaña rebotan en el blindaje.' });
typ('mon_py', 'py', 'Monitor',                 'nav', 'pansar', 3, 3,  3,  2,  3,   6,  8, 13,  8,  6, 24, { hard: true, tenaz: true, text: 'Un casco bajo con una sola torre, tomado desde canoas. Las balas de los cañones de campaña rebotan.' });
typ('inf_br', 'br', 'Infantería',               'inf', 'inf',    0, 3,  4,  1,  2,   7,  2,  6,  6,  7, 12, { text: 'Voluntários da Pátria con fusiles rayados Minié.' });
typ('cav_br', 'br', 'Caballería',               'cav', 'cav',    1, 6,  6,  1,  3,   7,  1,  5,  5,  6, 13, { text: 'Jinetes de Rio Grande do Sul.' });
typ('art_br', 'br', 'Batería rayada',         'art', 'art',    2, 2,  3,  3,  2,  8,  6,  3,  3,  7, 18, { stilla: true, text: 'Cañones La Hitte. Disparan a tres casillas.' });
typ('can_br', 'br', 'Cañonera',                'nav', 'vapor',  3, 5,  4,  2,  3,   7,  7,  7,  4,  8, 18, { hard: true, text: 'Cañonera de madera.' });
typ('enc_br', 'br', 'Acorazado',             'nav', 'pansar', 3, 4,  3,  3,  3,   8,  9, 13,  8, 10, 28, { hard: true, text: 'Forrado de hierro. Los cañones de campaña rebotan en la coraza.' });
typ('inf_ar', 'ar', 'Infantería',               'inf', 'inf',    0, 3,  3,  1,  2,   6,  2,  6,  6,  6, 10, { text: 'Infantería de línea y Guardia Nacional.' });
typ('cav_ar', 'ar', 'Caballería',               'cav', 'cav',    1, 6,  5,  1,  3,   6,  1,  4,  5,  5, 11, { text: 'Caballería argentina, a menudo mal montada.' });
typ('art_ar', 'ar', 'Batería de campaña',             'art', 'art',    2, 2,  2,  2,  2,   7,  5,  3,  2,  6, 15, { stilla: true, text: 'Artillería de campaña argentina.' });
typ('cav_uy', 'uy', 'Caballería',               'cav', 'cav',    1, 6,  6,  1,  3,   7,  1,  4,  5,  5, 12, { text: 'La escolta de Flores, jinetes curtidos en la guerra civil.' });
typ('inf_uy', 'uy', 'Infantería',               'inf', 'inf',    0, 3,  4,  1,  2,   7,  2,  6,  7,  6, 12, { text: 'Los veteranos de Flores de la guerra civil.' });
typ('inf_ub', 'ub', 'Infantería',               'inf', 'inf',    0, 3,  4,  1,  2,   7,  2,  6,  7,  6, 12, { text: 'Blancos que defendieron Paysandú. Voluntarios, con una cinta blanca en el sombrero.' });
typ('inf_cl', 'cl', 'Infantería',               'inf', 'inf',    0, 3,  4,  1,  2,   7,  2,  6,  7,  6, 12, { text: 'Infantería de línea chilena con cinta azul en el brazo. Anda tres casillas, ataca la casilla vecina.' });
typ('cav_cl', 'cl', 'Caballería',               'cav', 'cav',    1, 6,  6,  1,  3,   7,  1,  4,  5,  5, 12, { text: 'Jinetes. Rápidos en campo abierto, débiles contra quien está en una altura.' });
typ('art_cl', 'cl', 'Batería de campaña',             'art', 'art',    2, 2,  2,  2,  2,   7,  5,  3,  2,  6, 15, { stilla: true, text: 'Cañones. Disparan a dos casillas, y pueden moverse o disparar, pero no las dos cosas.' });
typ('inf_cr', 'cr', 'Infantería',               'inf', 'inf',    0, 3,  3,  1,  2,   6,  2,  6,  6,  6, 10, { text: 'Infantería de línea chilena con cinta roja en el brazo.' });
typ('cav_cr', 'cr', 'Caballería',               'cav', 'cav',    1, 6,  5,  1,  3,   6,  1,  4,  5,  5, 11, { text: 'Jinetes con cinta roja en el brazo.' });
typ('art_cr', 'cr', 'Batería de campaña',             'art', 'art',    2, 2,  2,  2,  2,   6,  4,  3,  2,  6, 15, { stilla: true, text: 'Los cañones del lado rojo. Disparan a dos casillas.' });

// ── Slump (mulberry32) ──
FT.rng = function (seed) {
  var s = seed >>> 0;
  return function () { s = (s + 0x6D2B79F5) >>> 0; var t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
};

// ── Hexgeometri (plana toppar, udda kolumner förskjutna nedåt) ──
var NB = [[[1, -1], [1, 0], [0, 1], [-1, 0], [-1, -1], [0, -1]], [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [0, -1]]];
FT.nb = function (G, q, r) {
  var o = NB[q & 1], ut = [];
  for (var i = 0; i < 6; i++) { var a = q + o[i][0], b = r + o[i][1]; if (a >= 0 && b >= 0 && a < G.W && b < G.H) ut.push([a, b]); }
  return ut;
};
FT.dist = function (q1, r1, q2, r2) {
  var z1 = r1 - (q1 - (q1 & 1)) / 2, z2 = r2 - (q2 - (q2 & 1)) / 2, dx = q2 - q1, dz = z2 - z1, dy = -dx - dz;
  return Math.max(Math.abs(dx), Math.abs(dy), Math.abs(dz));
};
FT.terr = function (G, q, r) { return FT.TERR[G.terr[r * G.W + q]]; };
function stj(u) { return Math.min(5, (u.exp / 100) | 0); }
FT.stj = stj;
function land(u) { return u.T.mt !== 3; }
function andra(s) { return s === 'py' ? 'al' : 'py'; }
FT.andra = andra;
FT.enhet = function (G, id) { for (var i = 0; i < G.enh.length; i++) if (G.enh[i].id === id) return G.enh[i]; return null; };
FT.levande = function (G, sida) { return G.enh.filter(function (u) { return u.alive && (!sida || u.sida === sida); }); };

// ── Nytt slag ──
FT.nytt = function (scen, opt) {
  opt = opt || {};
  var W = scen.karta[0].length, H = scen.karta.length, r, q;
  var G = { scen: scen, W: W, H: H, terr: [], vag: [], at: [], enh: [], mal: [], tur: 1, forst: scen.forst || 'py', spelare: opt.spelare || 'py',
    niva: opt.niva == null ? 1 : opt.niva, lera: !!scen.lera, vader: (scen.vader && scen.vader[1]) || 'klart', over: null, nid: 1, angra: null, forstKlar: {},
    prestige: { py: (scen.prestige && scen.prestige.py) || 0, al: (scen.prestige && scen.prestige.al) || 0 },
    rnd: FT.rng(opt.seed == null ? (Date.now() & 0xffffff) : opt.seed), prnd: FT.rng(777), forlust: { py: 0, al: 0 }, start: { py: 0, al: 0 } };
  G.sida = G.forst; G.ute = []; G.hallt = 0;
  if (opt.evak) G.evak = { kvar: 1, pa: null, nyss: null };      // evakueringen, lärd i lägret med febrarna: högst en trupp per slag
  for (r = 0; r < H; r++) {
    if (scen.karta[r].length !== W) throw new Error(scen.id + ': fila del mapa ' + r + ' tiene un largo equivocado (' + scen.karta[r].length + ' en vez de ' + W + ')');
    for (q = 0; q < W; q++) { var ch = scen.karta[r][q]; if (!FT.TERR[ch]) throw new Error(scen.id + ': signo de terreno desconocido "' + ch + '" en ' + q + ',' + r); G.terr.push(ch); G.vag.push(0); G.at.push(null); }
  }
  (scen.vagar || []).forEach(function (v) { v.forEach(function (p) { G.vag[p[1] * W + p[0]] = 1; }); });
  // Terräng som kriget har ändrat (bron vid Ytororó som sprängdes): [kolumn, rad, tecken, nytt namn på kartan]
  G.etiketter = (scen.etiketter || []).slice();
  G.ras = [];      // broar som inte finns längre: kartan ritar resterna
  (opt.terr || []).forEach(function (p) { var i = p[1] * W + p[0]; if (FT.TERR[G.terr[i]].bro && !FT.TERR[p[2]].bro) G.ras.push([p[0], p[1]]); G.terr[i] = p[2]; if (!FT.TERR[p[2]].bro) G.vag[i] = 0; if (p[3]) G.etiketter = G.etiketter.map(function (e) { return e[0] === p[0] && e[1] === p[1] ? [e[0], e[1], p[3]] : e; }); });
  // Ett eget mål (egen: { ammo, hall, taget, kort, slut }) är spelarens från början och räknas inte bland dem som ska tas. Tappas det kan segern inte
  // bli lysande, och med ammo går det inte att fylla på ammunition. Orden till skärmen står i målet.
  (scen.mal || []).forEach(function (m, i) { G.mal.push({ id: m.id || ('m' + i), q: m.q, r: m.r, namn: m.namn, agare: m.agare, v: m.v || 20, tagen: false, forst: m.agare, egen: m.egen || null }); });
  // Skeppen på floden (scen.strand, när opt.strand är satt): fienden jagar dem med alla kanoner, och du har något eget att förlora.
  G.strand = opt.strand ? scen.strand || null : null;
  if (G.strand) G.strand.mal.forEach(function (m) { G.mal.push({ id: m.id, q: m.q, r: m.r, namn: m.namn, agare: m.agare, v: m.v, tagen: false, forst: m.agare, egen: m.egen }); });
  G.bort = opt.bort || [];      // fiendeförband som fattas för att kriget har gått en annan väg (K.slagAndring i ft_krig.js)
  (scen.enheter || []).forEach(function (s) { if (G.bort.indexOf(s[1]) < 0) FT.nyEnhet(G, s); });
  (opt.till || []).forEach(function (s) { FT.nyEnhet(G, s); });      // egna förband som kommer till av samma skäl
  G.senare = (opt.senare || []).concat(G.strand ? G.strand.senare : []);      // och de som kommer under slaget: [{ tur, sida, text, enheter }], som scen.forst_trupper
  if (opt.karna) G.enh.forEach(function (u) { if (u.karna && opt.karna[u.karna]) u.exp = Math.max(u.exp, opt.karna[u.karna]); });
  if (opt.bonus) G.prestige[G.spelare] += opt.bonus;
  G.dokt = opt.dokt || {};   // doktriner från Pulsen (pulsen.js): knip, natt, spaning
  G.mot = opt.mot || null;   // motivation ur kriget: { egen, fiende, tunn }
  if (G.mot && G.mot.tunn) G.enh.forEach(function (u) { if (u.sida !== G.spelare && u.str > 4) u.str -= 2; });   // koleran har tunnat ut fienden
  if (G.niva === 0) G.prestige[G.spelare] = Math.round(G.prestige[G.spelare] * 1.5);
  if (scen.vagnar) { G.lager = {}; for (var lk in scen.vagnar.lager) G.lager[lk] = opt.lager && opt.lager[lk] != null ? opt.lager[lk] : scen.vagnar.lager[lk]; nyVagn(G); }
  FT.synfalt(G);
  return G;
};

FT.maxEnt = function (G, u) {
  var t = FT.terr(G, u.q, u.r);
  if (t.bog || !land(u)) return 0;
  return (t.ent || 0) + (u.T.kl === 'cav' ? 1 : 2) + (G.djupt === u.sida ? 1 : 0);      // G.djupt: den sida som har fått några dagar på sig att gräva
};

FT.nyEnhet = function (G, s) {
  var T = FT.TYP[s[0]], o = s[4] || {};
  if (!T) throw new Error('Tipo de unidad desconocido ' + s[0]);
  var u = { id: G.nid++, typ: s[0], T: T, nat: T.nat, sida: FT.NAT[T.nat].sida, namn: s[1], q: s[2], r: s[3], str: o.str || 10, exp: o.exp || 0, ent: 0,
    str0: o.str || 10, ammo: T.ammo, moved: false, fired: false, supp: 0, alive: true, face: FT.NAT[T.nat].sida === 'py' ? 1 : -1, res: !!o.res, kol: o.kol || '', karna: o.karna || null, synlig: false };
  if (o.ammo != null) u.ammo = o.ammo;      // gevären från Cerrito: så många omgångar som patronerna räcker till
  if (o.mot) { u.mot = o.mot; u.motTur = o.motTur || 0; }      // datorns förband med ett eget uppdrag: id för det mål det är på väg mot, och från vilken tur
  if (u.sida !== G.spelare) { if (G.niva === 0) u.str = Math.max(3, u.str - 2); if (G.niva === 2) u.exp += 100; }
  var p = narmastFri(G, u, u.q, u.r); u.q = p[0]; u.r = p[1]; u.post = [u.q, u.r];
  u.ent = Math.min(FT.maxEnt(G, u), (FT.terr(G, u.q, u.r).ent || 0) + (o.grav || 0));
  G.at[u.r * G.W + u.q] = u; G.enh.push(u); G.start[u.sida] += u.str;
  return u;
};
function narmastFri(G, u, q, r) {
  var sedd = {}, ko = [[q, r]]; sedd[r * G.W + q] = 1;
  while (ko.length) {
    var c = ko.shift(), i = c[1] * G.W + c[0];
    if (!G.at[i] && FT.kostnad(G, u, c[0], c[1])) return c;
    FT.nb(G, c[0], c[1]).forEach(function (n) { var j = n[1] * G.W + n[0]; if (!sedd[j]) { sedd[j] = 1; ko.push(n); } });
  }
  throw new Error('No hay casilla libre para ' + u.namn);
}

// ── Sikt ──
FT.sikt = function (G, u) { return u.T.spot + (FT.terr(G, u.q, u.r).high ? 1 : 0) + (G.dokt && G.dokt.spaning && u.sida === G.spelare ? 1 : 0); };
FT.synfalt = function (G) {
  var W = G.W, n = W * G.H, lev = FT.levande(G);
  G.synHex = { py: new Uint8Array(n), al: new Uint8Array(n) };
  lev.forEach(function (u) {
    var sp = FT.sikt(G, u), a = G.synHex[u.sida];
    for (var r = Math.max(0, u.r - sp - 1); r <= Math.min(G.H - 1, u.r + sp + 1); r++)
      for (var q = Math.max(0, u.q - sp); q <= Math.min(W - 1, u.q + sp); q++)
        if (FT.dist(u.q, u.r, q, r) <= sp) a[r * W + q] = 1;
  });
  G.mal.forEach(function (m) { if (m.egen && m.agare === G.spelare) for (var i = 0; i < n; i++) if (FT.dist(m.q, m.r, i % W, (i / W) | 0) <= 3) G.synHex[G.spelare][i] = 1; });
  lev.forEach(function (e) {
    var gomd = !!FT.terr(G, e.q, e.r).hide; e.synlig = false;
    for (var i = 0; i < lev.length; i++) {
      var u = lev[i]; if (u.sida === e.sida) continue;
      var d = FT.dist(u.q, u.r, e.q, e.r);
      if (d <= FT.sikt(G, u) && (!gomd || d <= 1)) { e.synlig = true; break; }
    }
    if (!e.synlig) e.synlig = e.sida === G.spelare ? !!G.strand && !land(e) : G.mal.some(function (m) { return m.egen && m.agare === G.spelare && FT.dist(m.q, m.r, e.q, e.r) <= 3; });      // röken från ångarna syns långt, och vakten vid ett eget mål ser tre rutor
  });
};

// ── Förflyttning ──
FT.kostnad = function (G, u, q, r) {
  var i = r * G.W + q, t = FT.TERR[G.terr[i]], mt = u.T.mt;
  if (mt === 3) return t.naval ? 1 : 0;
  if (t.vatten === 2) return 0;
  if (G.vag[i]) return 1;
  var c = t.cost[mt];
  if (c === 1 && G.lera && t.id === 'campo') c = 1.5;
  return c;
};
function zon(G, u, q, r) {       // står en synlig fiende intill rutan?
  var nb = FT.nb(G, q, r);
  for (var i = 0; i < nb.length; i++) { var e = G.at[nb[i][1] * G.W + nb[i][0]]; if (e && e.sida !== u.sida && e.synlig && land(e) === land(u)) return true; }
  return false;
}
FT.fiendeIntill = function (G, u) { return zon(G, u, u.q, u.r); };

// Rutor förbandet kan nå: { index: {c: kostnad, f: från-index, stopp: får stanna} }
FT.rackvidd = function (G, u) {
  var W = G.W, start = u.r * W + u.q, MP = u.T.mov + (G.dokt && G.dokt.natt && G.tur === 1 && u.sida === G.spelare && u.T.kl === 'inf' && u.T.mov ? 1 : 0), best = {}, open = [start];
  best[start] = { c: 0, f: -1, stopp: true };
  if (u.moved || !MP) return best;
  while (open.length) {
    var bi = 0, k;
    for (k = 1; k < open.length; k++) if (best[open[k]].c < best[open[bi]].c) bi = k;
    var i = open.splice(bi, 1)[0], c = best[i].c, q = i % W, r = (i / W) | 0;
    if (i !== start && zon(G, u, q, r)) continue;
    var nb = FT.nb(G, q, r);
    for (k = 0; k < nb.length; k++) {
      var j = nb[k][1] * W + nb[k][0], occ = G.at[j];
      if (occ && occ.sida !== u.sida && occ.synlig) continue;
      var kost = FT.kostnad(G, u, nb[k][0], nb[k][1]), nc;
      if (!kost) continue;
      if (kost >= 99) { if (c > 0) continue; nc = MP; } else nc = c + kost;
      if (nc > MP + 1e-9) continue;
      if (!best[j] || nc < best[j].c - 1e-9) { best[j] = { c: nc, f: i, stopp: !(occ && occ.sida === u.sida) }; if (open.indexOf(j) < 0) open.push(j); }
    }
  }
  return best;
};

FT.flytta = function (G, u, q, r, rv) {
  var W = G.W, mal = r * W + q; rv = rv || FT.rackvidd(G, u);
  if (!rv[mal] || !rv[mal].stopp || mal === u.r * W + u.q) return null;
  var vag = [], i, ev = [], fran = { q: u.q, r: u.r, ent: u.ent, face: u.face };
  for (i = mal; i !== -1; i = rv[i].f) vag.unshift(i);
  var gatt = [vag[0]], sistaFri = vag[0], bakhall = null, nya = [], stopp = false;
  var dolda = G.enh.filter(function (e) { return e.alive && e.sida !== u.sida && !e.synlig; });
  for (var s = 1; s < vag.length && !stopp; s++) {
    var j = vag[s], occ = G.at[j];
    if (occ && occ.sida !== u.sida) { bakhall = occ; break; }
    u.q = j % W; u.r = (j / W) | 0; gatt.push(j);
    if (!occ) sistaFri = j;
    var sp = FT.sikt(G, u);
    for (var d = dolda.length - 1; d >= 0; d--) {
      var e = dolda[d], dd = FT.dist(u.q, u.r, e.q, e.r);
      if (dd <= sp && (!FT.terr(G, e.q, e.r).hide || dd <= 1)) { e.synlig = true; nya.push(e.id); dolda.splice(d, 1); if (dd <= 1 && land(e) === land(u)) stopp = true; }
    }
  }
  while (gatt.length > 1 && gatt[gatt.length - 1] !== sistaFri) gatt.pop();   // får inte stanna på en egen ruta
  G.at[fran.r * W + fran.q] = null;
  u.q = sistaFri % W; u.r = (sistaFri / W) | 0; G.at[sistaFri] = u;
  u.moved = true;
  if (gatt.length > 1) {
    u.ent = FT.terr(G, u.q, u.r).ent || 0; if (u.ent > FT.maxEnt(G, u)) u.ent = FT.maxEnt(G, u);
    var x0 = (gatt[gatt.length - 2] % W), x1 = u.q; if (x1 !== x0) u.face = x1 > x0 ? 1 : -1;
  }
  ev.push({ t: 'flytt', id: u.id, vag: gatt });
  if (nya.length) ev.push({ t: 'upptackt', ids: nya, av: u.id });
  var tog = null;
  if (land(u)) G.mal.forEach(function (m) {
    if (m.q === u.q && m.r === u.r && m.agare !== u.sida) { m.agare = u.sida; m.tagen = m.tagen || u.sida !== m.forst; G.prestige[u.sida] += m.v; tog = m; ev.push({ t: 'mal', mal: m.id, sida: u.sida, v: m.v }); }
  });
  FT.synfalt(G);
  if (bakhall) { u.fired = true; ev.push(FT.strid(G, bakhall, u, { bakhall: true })); }
  G.angra = (nya.length || bakhall || tog || gatt.length < 2) ? null : { id: u.id, q: fran.q, r: fran.r, ent: fran.ent, face: fran.face };
  return ev;
};
FT.angra = function (G) {
  var a = G.angra, u = a && FT.enhet(G, a.id);
  if (!u || !u.alive || u.fired) return false;
  G.at[u.r * G.W + u.q] = null; u.q = a.q; u.r = a.r; u.ent = a.ent; u.face = a.face; u.moved = false; G.at[u.r * G.W + u.q] = u;
  G.angra = null; FT.synfalt(G); return true;
};

// ── Strid ──
FT.kanSkjuta = function (A, D) { return A.T.kl === 'art' || A.T.kl === 'nav' || land(D); };
FT.kanAnfalla = function (G, A, D, aq, ar) {
  if (!A.alive || !D.alive || A.sida === D.sida || A.fired || A.ammo <= 0 || !D.synlig || !FT.kanSkjuta(A, D)) return false;
  if (D.T.tross && FT.dist(aq == null ? A.q : aq, ar == null ? A.r : ar, D.q, D.r) > 1) return false;      // ingen skjuter på kärror med sårade
  var flyttar = aq != null && (aq !== A.q || ar !== A.r);
  if (A.T.stilla && (A.moved || flyttar)) return false;
  return FT.dist(aq == null ? A.q : aq, ar == null ? A.r : ar, D.q, D.r) <= A.T.rng;
};
FT.malFor = function (G, u) { return G.enh.filter(function (e) { return FT.kanAnfalla(G, u, e); }); };

function anfall(G, X, Y, k) {   // X skjuter på Y
  var T = X.T, v = (Y.T.hard ? T.ha : T.sa) + stj(X);
  if (k.tX.bog && land(X)) v -= 2;
  if (G.vader === 'regn' && T.flinta) v -= G.scen.skyfall || 2;      // skyfall: fängkrutet är blött i vartenda lås
  if (k.d === 1 && !k.svar && !k.stod) {
    if (T.kl === 'cav') { if (k.tY.close || k.tY.works || k.tY.bog || Y.ent >= 3) v -= 3; else if (Y.ent <= 1 && Y.T.kl !== 'cav') v += 3; }
    if (T.blank) v += (k.tY.close || k.tY.works) ? 2 : 1;
    v += Math.min(2, k.omf || 0);
    if (k.knip) v += 2;          // doktrinen Kniptången
  }
  if (k.d > 1) { v -= (k.tY.cover || 0); if (!land(X) && k.tY.works) v -= 2; }
  if (k.bakhall) v += 3;
  if (G.glod && G.glod.sida === X.sida && G.tur <= G.glod.till && !k.svar && !k.stod) v += G.glod.v;
  if (G.mot && X.sida !== G.spelare && G.mot.fiende) v += Math.round(G.mot.fiende * 0.4);   // fiendens motivation (budet om vattnet): −5 ger −2
  return v;
}
function forsvar(G, Y, X, k) {  // Y blir beskjuten av X
  var T = Y.T, nar = k.d === 1 && !k.stod && (((X.T.kl === 'inf' || X.T.kl === 'cav') && (k.tY.close || k.tY.works)) || (X.T.kl === 'cav' && T.kl === 'art'));
  var v = (nar ? T.cd : T.gd) + stj(Y) + (k.oskyddad ? 0 : Y.ent);
  if (k.tY.bog && land(Y)) v -= 2;
  if (k.tY.high && !k.tX.high && k.d === 1) v += 1;
  return v;
}
function eld(n, diff, rnd, dod, tryck) {   // n skott; returnerar {f: stupade, s: nedtryckta}
  var f = 0, s = 0;
  for (var i = 0; i < n; i++) {
    var t = 1 + Math.floor(rnd() * 20);
    if (t === 20 || (t > 1 && t + diff >= dod)) f++; else if (t === 19 || (t > 1 && t + diff >= tryck)) s++;
  }
  return { f: f, s: s };
}
// Kniptång: ett eget förband står intill försvararen på andra sidan, sett från anfallaren
function kniptang(G, A, D, aq, ar) {
  return FT.nb(G, D.q, D.r).some(function (p) { var e = G.at[p[1] * G.W + p[0]]; return e && e !== A && e.alive && e.sida === A.sida && land(e) && FT.dist(p[0], p[1], aq, ar) === 2; });
}
FT.kniptang = function (G, A, D, aq, ar) { return kniptang(G, A, D, aq == null ? A.q : aq, ar == null ? A.r : ar); };
function omfattning(G, A, D, aq, ar) {    // egna förband (utöver anfallaren) intill försvararen
  var n = 0;
  FT.nb(G, D.q, D.r).forEach(function (p) { var e = G.at[p[1] * G.W + p[0]]; if (e && e !== A && e.sida === A.sida && land(e) && !(p[0] === aq && p[1] === ar)) n++; });
  return n;
}

// Understödseld: försvararens bästa batteri intill honom skjuter på den som anfaller. Ändrar ingenting; ger { id, f } eller null.
FT.understod = function (G, A, D, aq, ar, rnd, aStr) {
  var bast = null, tA = FT.terr(G, aq, ar);
  for (var i = 0; i < G.enh.length; i++) {
    var e = G.enh[i];
    if (!e.alive || e.sida !== D.sida || e === D || e.T.rng < 2 || e.ammo <= 0 || !FT.kanSkjuta(e, A)) continue;
    if (FT.dist(e.q, e.r, D.q, D.r) > 1 || FT.dist(e.q, e.r, aq, ar) > e.T.rng) continue;
    if (!bast || e.T.sa * (e.str - e.supp) > bast.T.sa * (bast.str - bast.supp)) bast = e;
  }
  if (!bast) return null;
  var tS = FT.terr(G, bast.q, bast.r);
  var vs = anfall(G, bast, A, { d: 2, tX: tS, tY: { cover: 0 }, stod: true }) - forsvar(G, A, bast, { d: 2, tY: tA, tX: tS, stod: true, oskyddad: true });
  var st = eld(Math.ceil(Math.max(0, bast.str - bast.supp) / 2), vs, rnd, bast.T.raket ? 17 : 14, bast.T.raket ? 8 : 11);
  return { id: bast.id, f: Math.min(st.f, aStr == null ? A.str : aStr) };
};
// Det närbilden (ft_drabbning.js) behöver av räkneverket
FT._anfall = anfall; FT._forsvar = forsvar; FT._eld = eld; FT._omf = omfattning;

// Räknar ut en strid utan att ändra något. o: {aq, ar: anfallarens tänkta ruta, bakhall}
FT.strid_sim = function (G, A, D, rnd, o) {
  o = o || {};
  var aq = o.aq == null ? A.q : o.aq, ar = o.ar == null ? A.r : o.ar, d = FT.dist(aq, ar, D.q, D.r);
  var tA = FT.terr(G, aq, ar), tD = FT.terr(G, D.q, D.r), fjarr = d > 1;
  var res = { fjarr: fjarr, stod: [], aF: 0, dF: 0, dS: 0, forst: 'S', seg: false, svar: false, retratt: false };
  var aStr = A.str, dStr = D.str, i;
  if (!fjarr && !o.bakhall) {    // understödseld: försvararens bästa batteri intill honom
    var us = FT.understod(G, A, D, aq, ar, rnd, aStr);
    if (us) { aStr -= us.f; res.aF += us.f; res.stod.push(us); }
  }
  var laddar = A.T.kl === 'cav' && d === 1 && !(tD.close || tD.works || tD.bog || D.ent >= 3) && D.ent <= 1 && D.T.kl !== 'cav';
  var knip = !fjarr && !o.bakhall && G.dokt && G.dokt.knip && A.sida === G.spelare && land(A) && kniptang(G, A, D, aq, ar);
  res.knip = !!knip;
  var vA = anfall(G, A, D, { d: d, tX: tA, tY: tD, bakhall: o.bakhall, omf: fjarr ? 0 : omfattning(G, A, D, aq, ar), knip: knip }), fD = forsvar(G, D, A, { d: d, tY: tD, tX: tA });
  var dodA = fjarr ? (A.T.raket ? 19 : A.T.rep ? 17 : 18) : 14, tryckA = fjarr ? (A.T.raket ? 8 : 9) : 11;
  if (D.T.tross) { res.dF = dStr; res.taget = true; res.forst = 'A'; return res; }      // kärrorna blir tagna, utan strid
  if (fjarr) {
    var a0 = eld(Math.max(0, aStr - A.supp), vA - fD, rnd, dodA, tryckA);
    res.dF = Math.min(a0.f, dStr); res.dS = Math.min(a0.s, dStr - res.dF); res.forst = 'A';
    return res;
  }
  var kanSvara = FT.kanSkjuta(D, A) && (D.ammo > 0 || D.T.kl === 'inf' || D.T.kl === 'cav');
  var vD = anfall(G, D, A, { d: d, tX: tD, tY: tA, svar: true }), fA = forsvar(G, A, D, { d: d, tY: tA, tX: tD, oskyddad: true });
  if (!o.bakhall && D.T.kl === 'inf' && D.ent >= 3 && D.ammo > 0 && rnd() < (D.ent - stj(A)) * 0.1) { res.seg = true; vD += 3; vA -= 2; }
  var iA = A.T.ini + (laddar ? 2 : 0) + (A.T.blank ? 2 : 0) + (o.bakhall ? 4 : 0) - (tA.bog ? 3 : 0) + Math.floor(rnd() * 3);
  var iD = D.T.ini + (D.ent >= 2 ? 2 : 0) + (tD.close ? 1 : 0) - (tD.bog ? 2 : 0) + Math.floor(rnd() * 3) + (res.seg ? 99 : 0);
  var svarsDel = D.ammo > 0 ? 1 : 1 / 3;
  function skjutA(n) { var x = eld(Math.max(0, n), vA - fD, rnd, dodA, tryckA); x.f = Math.min(x.f, dStr); return x; }
  function skjutD(n) { if (!kanSvara) return { f: 0, s: 0 }; var x = eld(Math.max(0, Math.round(n * svarsDel)), vD - fA, rnd, 14, 11); x.f = Math.min(x.f, aStr); return x; }
  var a, b;
  if (iA > iD) { a = skjutA(aStr - A.supp); b = skjutD(dStr - a.f - D.supp - a.s); res.forst = 'A'; }
  else if (iD > iA) { b = skjutD(dStr - D.supp); a = skjutA(aStr - b.f - A.supp - b.s); res.forst = 'D'; }
  else { a = skjutA(aStr - A.supp); b = skjutD(dStr - D.supp); }
  res.svar = kanSvara; res.dF = a.f; res.dS = a.s; res.aF += b.f;
  var kvar = dStr - a.f;
  if (kvar > 0) {
    var allaNere = kvar - D.supp - a.s <= 0, tungt = a.f >= 3 && a.f >= res.aF + 2;
    if (allaNere || (tungt && D.ent < 3 && !(D.T.tenaz && rnd() < 0.5))) res.retratt = true;
  }
  return res;
};
FT.uppskatta = function (G, A, D, n, o) {
  var s = { aF: 0, dF: 0, dS: 0, dod: 0, adod: 0 };
  for (var i = 0; i < n; i++) { var x = FT.strid_sim(G, A, D, G.prnd, o); s.aF += x.aF; s.dF += x.dF; s.dS += x.dS; if (x.dF >= D.str) s.dod++; if (x.aF >= A.str) s.adod++; }
  s.aF /= n; s.dF /= n; s.dS /= n; s.dod /= n; s.adod /= n; return s;
};

// Evakuering: spelarens första utplånade trupp i slaget bärs i stället till fältsjukhuset och kommer tillbaka efter tre rundor
// med tre tiondelar av sin styrka. Den som har gett sig (kapit) går i fångenskap och kommer inte tillbaka.
FT.EVAK = { rundor: 3, andel: 0.3 };
FT._doda = function (G, u, kapit) { doda(G, u, kapit); };      // för provspelarna
function doda(G, u, kapit) {
  if (G.evak && G.evak.kvar > 0 && land(u) && u.sida === G.spelare && !kapit && !u.aterkom) {
    G.evak.kvar--; G.evak.nyss = u.id;
    G.evak.pa = { tur: G.tur + FT.EVAK.rundor, namn: u.namn, s: [u.typ, u.namn, u.post ? u.post[0] : u.q, u.post ? u.post[1] : u.r, { str: Math.max(1, Math.round(FT.EVAK.andel * (u.str0 || 10))), exp: u.exp, kol: u.kol, karna: u.karna }] };
  }
  u.alive = false; u.str = 0; G.at[u.r * G.W + u.q] = null;
  G.prestige[andra(u.sida)] += Math.round(u.T.kost / 2);
}
FT.strid = function (G, A, D, o) { o = o || {}; return FT.verkstall(G, A, D, FT.strid_sim(G, A, D, G.rnd, o), o); };
// Rutan dit ett slaget förband drar sig undan när anfallet kom från (aq, ar). null = instängt: det kan inte vika.
FT.vikruta = function (G, D, aq, ar) {
  var W = G.W, bast = null, bp = -1e9;
  if (D.T.mov > 0) FT.nb(G, D.q, D.r).forEach(function (p) {
    var j = p[1] * W + p[0];
    if (G.at[j] || !FT.kostnad(G, D, p[0], p[1]) || FT.dist(p[0], p[1], aq, ar) < 2) return;
    var po = (FT.terr(G, p[0], p[1]).cover || 0) - (FT.terr(G, p[0], p[1]).bog ? 2 : 0), nb2 = FT.nb(G, p[0], p[1]);
    for (var k = 0; k < nb2.length; k++) { var e = G.at[nb2[k][1] * W + nb2[k][0]]; if (e && e.sida !== D.sida && land(e) === land(D)) po -= 3; }
    if (po > bp) { bp = po; bast = p; }
  });
  return bast;
};
// För in ett stridsutfall i slaget: förluster, ammunition, erfarenhet, reträtt och kapitulation. res kommer från strid_sim eller från närbilden.
FT.verkstall = function (G, A, D, res, o) {
  o = o || {};
  var W = G.W;
  var ev = { t: 'strid', a: A.id, d: D.id, res: res, aq: A.q, ar: A.r, dq: D.q, dr: D.r, bakhall: !!o.bakhall, aFore: A.str, dFore: D.str };
  function dra(u) { if (u.T.rep) u.skjutit = true; else u.ammo = Math.max(0, u.ammo - 1); }      // repetergevären räknas per tur: en omgång räcker till allt de skjuter under en tur (slutaTur)
  res.stod.forEach(function (s) { var e = FT.enhet(G, s.id); dra(e); e.exp = Math.min(500, e.exp + 5 * s.f + 2); });
  A.str -= res.aF; D.str -= res.dF; G.forlust[A.sida] += res.aF; G.forlust[D.sida] += res.dF;
  if (res.fjarr) D.supp = Math.min(Math.max(0, D.str), D.supp + res.dS);
  if (!res.sparad) dra(A);      // sparad: närbildens bajonettanfall utan ett skott
  if (res.svar && D.ammo > 0) dra(D);
  if (!o.bakhall) { A.fired = true; if (A.T.stilla) A.moved = true; if (A.T.rep && !A.skott2 && A.alive) { A.skott2 = true; A.fired = false; } }      // repetergevären hinner med två mål per tur
  A.exp = Math.min(500, A.exp + 6 * res.dF + 3); D.exp = Math.min(500, D.exp + 6 * res.aF + 2);
  var golv = FT.terr(G, D.q, D.r).works ? 1 : 0; if (D.ent > golv) D.ent--;
  if (A.q !== D.q) { A.face = D.q > A.q ? 1 : -1; D.face = -A.face; }
  if (D.str <= 0) { doda(G, D, !!res.taget); ev.dDod = true; if (res.taget) ev.kapitulerar = true; }
  // Repetergevären: den som blir beskjuten får ligga nere och kan varken gå eller skjuta nästa tur.
  if (A.T.rep && !o.bakhall && D.alive && land(D)) { D.nere = true; ev.nere = D.id; }
  else if (D.T.rep && res.svar && A.alive && land(A)) { A.nere = true; ev.nere = A.id; }      // och den som stormar dem kommer inte längre
  if (A.str <= 0) { doda(G, A); ev.aDod = true; }
  if (res.retratt && D.alive) {
    var bast = FT.vikruta(G, D, ev.aq, ev.ar);
    if (bast) {
      G.at[D.r * W + D.q] = null; D.q = bast[0]; D.r = bast[1]; G.at[D.r * W + D.q] = D; D.ent = Math.min(FT.maxEnt(G, D), FT.terr(G, D.q, D.r).ent || 0);
      ev.retratt = bast;
    } else if (D.T.tenaz && D.T.mov > 0) { D.str -= 1; G.forlust[D.sida]++; ev.fast = true; if (D.str <= 0) { doda(G, D); ev.dDod = true; } }
    else { G.forlust[D.sida] += D.str; doda(G, D, true); ev.dDod = true; ev.kapitulerar = true; }
  }
  ev.aEfter = A.str; ev.dEfter = D.str;
  if (G.evak && G.evak.nyss != null) { ev.evak = G.evak.nyss; G.evak.nyss = null; }      // den som föll bärs till fältsjukhuset
  G.angra = null;
  FT.synfalt(G);
  return ev;
};

// ── Underhåll ──
// Har sidan tappat ett eget mål, och är det i så fall ammunitionen?
FT.tappat = function (G, sida) { return G.mal.filter(function (m) { return m.egen && m.forst === sida && m.agare !== sida; })[0] || null; };
FT.utanVagnar = function (G, sida) { var m = FT.tappat(G, sida); return !!m && !!m.egen.ammo; };
FT.kanFyllaPa = function (G, u) { return u.alive && !u.T.rep && !FT.utanVagnar(G, u.sida) && !u.moved && !u.fired && u.ammo < u.T.ammo; };
FT.fyllPa = function (G, u) {
  var n = u.T.ammo - u.ammo; if (FT.fiendeIntill(G, u)) n = Math.ceil(n / 2);
  u.ammo += n; u.moved = u.fired = true; G.angra = null;
  return { t: 'fyll', id: u.id, n: n };
};
FT.forstarkAntal = function (G, u) {
  var n = Math.min(10 - u.str, FT.fiendeIntill(G, u) ? 2 : 10), pris = u.T.kost / 2;
  return Math.max(0, Math.min(n, Math.floor(G.prestige[u.sida] / pris)));
};
FT.forstarkPris = function (G, u) { return Math.ceil(FT.forstarkAntal(G, u) * u.T.kost / 2); };
FT.kanForstarka = function (G, u) { return u.alive && !u.moved && !u.fired && u.str < 10 && FT.forstarkAntal(G, u) > 0; };
FT.forstark = function (G, u) {
  var n = FT.forstarkAntal(G, u), pris = Math.ceil(n * u.T.kost / 2);
  G.prestige[u.sida] -= pris; u.exp = Math.round(u.exp * u.str / (u.str + n)); u.str += n; u.moved = u.fired = true; G.angra = null;
  return { t: 'forstark', id: u.id, n: n, pris: pris };
};

// ── Turordning och seger ──
FT.dom = function (G, helTur) {
  var sc = G.scen, S = sc.seger, P = S.sida || 'py', E = andra(P);
  var att = G.mal.filter(function (m) { return !m.egen; }), mina = att.filter(function (m) { return m.agare === P; }).length, alla = att.length;
  var levP = FT.levande(G, P).length, levE = FT.levande(G, E).length;
  function tidig() { return G.tur <= S.lysande && !FT.tappat(G, P) ? 'lysande' : G.tur <= S.seger ? 'seger' : 'taktisk'; }
  function slut(n) { for (var k = 0; k < S.slut.length; k++) if (n >= S.slut[k][0]) return S.slut[k][1]; return 'nederlag'; }
  if (sc.dom) { var g = sc.dom(G, helTur, { mina: mina, alla: alla, levP: levP, levE: levE, P: P }); if (g !== undefined) return g; }
  if (!levP) return 'nederlag';
  if (S.typ === 'ta') { if (mina === alla || !levE) return tidig(); }
  else { if (mina === 0) return 'nederlag'; if (!levE) return slut(mina); }
  if (helTur && G.tur >= sc.turer) return slut(mina);
  return null;
};
FT.slutaTur = function (G) {
  var ev = [], s = G.sida, nasta = andra(s), helTur = nasta === G.forst;
  // Vägen ut (scen.utgang): egna förband som står där när turen är slut är undan, och är inte förlorade
  var ug = G.scen.utgang;
  if (ug && s === ug.sida) { var borta = G.enh.filter(function (u) { return u.alive && u.sida === s && ug.rutor.some(function (p) { return p[0] === u.q && p[1] === u.r; }); }); borta.forEach(function (u) { u.alive = false; u.ute = true; G.at[u.r * G.W + u.q] = null; G.ute.push({ namn: u.namn, str: u.str, typ: u.typ, ammo: u.ammo }); }); if (borta.length) { FT.synfalt(G); ev.push({ t: 'ute', ids: borta.map(function (u) { return u.id; }) }); } }
  if (helTur && G.scen.rakna && G.mal.some(function (m) { return m.id === G.scen.rakna && m.agare === G.spelare; })) G.hallt++;      // hur många turer målet har hållits
  G.enh.forEach(function (u) { if (!u.alive) return; if (u.sida === s && !u.moved) u.ent = Math.min(FT.maxEnt(G, u), u.ent + 1); u.supp = 0; });
  G.angra = null;
  var g = FT.dom(G, helTur);
  if (g) { G.over = { grad: g, tur: G.tur }; ev.push({ t: 'slut', grad: g }); return ev; }
  if (helTur) G.enh.forEach(function (u) { if (!u.alive || !u.T.rep || !u.skjutit) return; u.skjutit = false; u.ammo--; if (u.ammo <= 0) { u.typ = 'inf_py'; u.T = FT.TYP.inf_py; u.ammo = 2; ev.push({ t: 'slutskjutet', id: u.id }); } });      // är patronerna slut tar de upp musköterna igen
  if (helTur && G.scen.efterTur) G.scen.efterTur(G);
  if (helTur) { G.tur++; if (G.scen.uppehall && G.tur === G.scen.uppehall.tur) { G.paus = true; ev.push({ t: 'uppehall' }); }      // några dagar utan strid mitt i slaget: kortet med valen visas, och FT.uppehall avgör
  if (G.scen.vader && G.scen.vader[G.tur]) { G.vader = G.scen.vader[G.tur]; if (G.vader === 'regn' && G.scen.lerigt) G.lera = true; ev.push({ t: 'vader', vader: G.vader }); } }
  G.sida = nasta;
  G.enh.forEach(function (u) { if (u.sida === s) u.ligger = false; if (u.sida === nasta) { u.moved = u.fired = u.ligger = !!u.nere; u.nere = false; u.skott2 = false; } });
  if (G.evak && G.evak.pa && nasta === G.spelare && G.tur >= G.evak.pa.tur) {      // tillbaka från fältsjukhuset, till platsen där truppen stod när slaget började
    var ev0 = G.evak.pa, ny = FT.nyEnhet(G, ev0.s); ny.aterkom = true; ny.str0 = ny.str; G.evak.pa = null;
    G.start[ny.sida] -= ny.str; G.forlust[ny.sida] = Math.max(0, G.forlust[ny.sida] - ny.str);      // de räknades som förlorade när truppen bröts
    ev.push({ t: 'forst', sida: nasta, text: ev0.namn + ' vuelve del hospital de campaña: tres de cada diez están otra vez en la fila.', ids: [ny.id], evak: true });
  }
  (G.scen.forst_trupper || []).concat(G.senare || []).forEach(function (f, i) {
    if (f.tur !== G.tur || f.sida !== nasta || G.forstKlar[i]) return;
    G.forstKlar[i] = true;
    var ids = f.enheter.filter(function (s2) { return (G.senare || []).indexOf(f) >= 0 || G.bort.indexOf(s2[1]) < 0; }).map(function (s2) { return FT.nyEnhet(G, s2).id; });
    if (f.glod) G.glod = { sida: nasta, till: G.tur + f.glod.turer - 1, v: f.glod.v, namn: f.glod.namn };      // någon leder anfallet själv: hårdare stötar i några turer
    ev.push({ t: 'forst', sida: nasta, text: f.text, ids: ids, visa: f.visa, lang: !!f.glod, tal: f.tal });
  });
  var bo = G.scen.bomb;      // bombardemanget: många kanoner på en gång, en enda gång. Den som har grävt ner sig klarar sig bäst.
  if (bo && bo.tur === G.tur && nasta === bo.sida) {
    var tr = []; G.enh.forEach(function (u) { if (!u.alive || u.sida === nasta || !land(u) || u.T.tross || (bo.runt && FT.dist(u.q, u.r, bo.runt[0], bo.runt[1]) > bo.runt[2])) return; var n = Math.max(0, Math.min(u.str - 1, Math.round(3.4 - 0.6 * u.ent - 0.4 * (FT.terr(G, u.q, u.r).cover || 0) + (G.rnd() - 0.5) * 1.6))); if (!n) return; u.str -= n; G.forlust[u.sida] += n; if (u.ent > 1) u.ent--; tr.push({ id: u.id, f: n }); });
    ev.push({ t: 'bomb', text: bo.text, traff: tr });
  }
  var fa = G.scen.farja;      // färjorna: varannan tur kommer en bataljon till, så länge landningsplatsen hålls och inget av spelarens fartyg ligger i vägen
  if (fa && nasta === fa.sida && G.tur >= fa.fran && (G.tur - fa.fran) % 2 === 0 && fa.enheter[(G.tur - fa.fran) / 2] && G.mal.some(function (m) { return m.id === fa.mal && m.agare === fa.sida; })) {
    var stopp = FT.farjaStopp(G); ev.push({ t: 'forst', sida: nasta, text: stopp ? fa.stopp : fa.text, ids: stopp ? [] : [FT.nyEnhet(G, fa.enheter[(G.tur - fa.fran) / 2]).id], visa: fa.mal });
  }
  if (G.scen.vagnar && nasta === G.spelare && helTur && nyVagn(G)) ev.push({ t: 'vagn', nr: G.vagn.nr });
  FT.synfalt(G);
  ev.push({ t: 'tur', sida: nasta, tur: G.tur });
  return ev;
};

// Vagnarna (scen.vagnar): så länge platsen hålls står en ny vagn förspänd vid varje ny tur, och spelaren bestämmer vad den ska lasta. G.lager är det som är kvar att rädda.
function nyVagn(G) { var v = G.scen.vagnar, m = v && G.mal.filter(function (x) { return x.id === v.mal; })[0]; G.vagn = v && G.tur <= v.antal && m.agare === G.spelare && FT.laster(G).length ? { nr: G.tur } : null; return !!G.vagn; }
FT.laster = function (G) { return G.scen.vagnar.laster.filter(function (l) { return G.lager[l.id] > 0; }); };
FT.lasta = function (G, id) {
  var l = G.vagn && FT.laster(G).filter(function (x) { return x.id === id; })[0]; if (!l) return null;
  var v = G.scen.vagnar, nr = v.lager[id] - G.lager[id] + 1, u = FT.nyEnhet(G, [l.typ, l.namn.length > 1 ? l.namn[Math.min(nr, l.namn.length) - 1] : l.namn[0], v.plats[0], v.plats[1], {}]);
  G.start[u.sida] -= u.str; G.lager[id]--; G.vagn = null; G.angra = null; if (l.prestige) G.prestige[G.spelare] += l.prestige; FT.synfalt(G); return u;
};
// Lasterna som är ute, räknade: { folk: 2, arkiv: 1 … }
FT.raddat = function (G) { var n = { folk: 0, arkiv: 0, press: 0, silver: 0 }; G.ute.forEach(function (u) { var l = FT.TYP[u.typ].last; if (l) n[l]++; }); return n; };

// Uppehållet (scen.uppehall): det spelaren valde att göra av dagarna. gor ändrar läget på kartan, och sedan går slaget vidare.
FT.uppehall = function (G, valda) { if (!G.paus) return false; G.paus = false; G.uppehallVal = valda.slice(); G.scen.uppehall.gor(G, valda); G.angra = null; FT.synfalt(G); return true; };
FT.stall = function (G, u, q, r, lyft) { if (!lyft) G.at[u.r * G.W + u.q] = null; var p = narmastFri(G, u, q, r); u.q = p[0]; u.r = p[1]; G.at[p[1] * G.W + p[0]] = u; };      // ställ ett förband på (eller bredvid) en ruta. lyft: det står redan utanför kartan

// Ligger ett av motståndarens fartyg i färjornas väg (på leden eller rutan intill)?
FT.farjaStopp = function (G) { var fa = G.scen.farja; return !!fa && G.enh.some(function (u) { return u.alive && u.sida !== fa.sida && !land(u) && fa.led.some(function (p) { return FT.dist(u.q, u.r, p[0], p[1]) <= 1; }); }); };

FT.styrka = function (G, sida) { var n = 0; G.enh.forEach(function (u) { if (u.alive && u.sida === sida) n += u.str; }); return n; };

if (typeof module !== 'undefined' && module.exports) module.exports = FT;
})(typeof window !== 'undefined' ? window : globalThis);
