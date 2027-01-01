/* Fälttåget – maskinrummet på Yberá, natten mot den 11 juni 1865.
   Ren logik utan DOM (körs även i Node). Tid räknas i speltid: minuter efter klockan 02.00.
   Spelaren hör och ser fel uppstå och åtgärdar dem i rätt del av maskinen.
   Resultatet (ankomsttiden) avgör överraskningen i slaget vid Riachuelo. */
(function (root) {
'use strict';
var FT = root.FT = root.FT || {}, MK = FT.Maskin = {};
function klamp(v, a, b) { return v < a ? a : v > b ? b : v; }
function rng(seed) { var s = seed >>> 0; return function () { s = (s + 0x6D2B79F5) >>> 0; var t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

MK.MOMENT = {
  nod: 'riachuelo', id: 'maskin', namn: 'Riachuelo: la sala de máquinas y el viaje', datum: 'la noche del 10 al 11 de junio de 1865', plats: 'El río Paraná entre Humaitá y Corrientes',
  befal: 'lopez', befalNamn: 'Comandante Pedro Ignacio Meza, a bordo del Tacuarí',
  hist: 'La escuadra brasileña está fondeada del lado del Chaco, abajo de Corrientes, un poco antes del arroyo Riachuelo, y las tripulaciones duermen. El plan de López es que Meza baje el río en la oscuridad con nueve vapores y siete chatas a remolque y aborde los buques antes del alba. En la realidad, la máquina del Yberá se rompió en Nuatá-pytá, a dos leguas de Humaitá. Se perdieron horas, y la escuadra llegó a plena luz del día. El fuego se abrió a las nueve y veinticinco, la sorpresa se había perdido y la batalla también.',
  uppdrag: 'Eres el maquinista del Yberá. Mantén la máquina en marcha toda la noche, para que la escuadra no tenga que esperarlos. Escucha los chirridos, crujidos, silbidos y golpes, no pierdas de vista el manómetro y el nivel del agua, y arregla las fallas en la parte correcta de la máquina. Si llegan a más tardar a las 5.00, la sorpresa será completa.',
  tips: 'El episodio tiene tres partes. La parte 1 es la sala de máquinas del Yberá, la 2 el viaje río abajo donde gobiernas la escuadra por las curvas, y la 3 la batalla misma. Empieza en el modo de aprendizaje de la sala de máquinas: toca las partes y escucha las muestras de sonido. Con auriculares oyes de dónde vienen los ruidos. La falla más peligrosa es la que no suena.'
};
MK.STRACKA = 150;           // fullfart hela vägen = framme 04.30
MK.START = 120;             // klockan 02.00 i minuter efter midnatt
MK.OVSTRACKA = 40;          // provturen i övningen: fyrtio minuter i full fart
MK.LAMNAS = 75;             // så många minuters försening innan Meza går vidare utan Yberá
MK.GRADER = [[180, 'lysande'], [240, 'seger'], [315, 'taktisk']];   // ankomst senast 05.00, 06.00, 07.15

// Maskinens delar (zoner). Texterna är spelets lilla lärobok.
MK.ZON = {
  eld: { namn: 'El hogar y las leñeras', text: 'Aquí los fogoneros queman leña, en el Paraguay más común que el carbón. La leña seca de los cajones da un fuego parejo y caliente. La mojada chisporrotea y cruje, da humo en vez de calor, y la presión baja. El registro regula el tiro.' },
  panna: { namn: 'La caldera, el manómetro y la válvula de seguridad', text: 'La caldera es una caja de hierro con agua que hierve y se hace vapor. El manómetro muestra la presión, y la raya roja es el límite. La válvula de seguridad es una palanca con un peso: cuando la presión sube demasiado se levanta y el vapor sale. Si alguien cuelga más peso para ganar velocidad, la caldera puede reventar. El tubo de nivel muestra cuánta agua queda. Si la caldera se queda seca las chapas se ponen al rojo, y entonces puede explotar.' },
  pump: { namn: 'La bomba de alimentación', text: 'La bomba mete agua nueva en la caldera al compás de la máquina. Hace un clic parejo todo el tiempo. Si se calla es peligroso, porque el agua de la caldera baja sin que se oiga nada.' },
  cyl: { namn: 'El cilindro y el prensaestopas', text: 'El vapor entra por la válvula de corredera a un lado y otro del pistón, que va y viene. Donde el vástago sale del cilindro está el prensaestopas, una tuerca con cáñamo y sebo que sella. Si está flojo se escapa el vapor, y la presión no alcanza.' },
  glid: { namn: 'La cruceta y las guías', text: 'La cruceta se desliza de un lado a otro entre las guías y mantiene derecho el vástago. Hay que aceitarla. Las guías secas chirrían dos veces por vuelta, una en cada extremo, y se calientan.' },
  vev: { namn: 'La biela, la manivela y la rueda de paletas', text: 'La biela convierte el vaivén en giro. La manivela hace girar el eje de las ruedas de paletas. El cojinete de la manivela se aceita desde una aceitera. Un cojinete seco chirría una vez por vuelta y puede agarrotarse. Una cuña floja en el cojinete golpea una vez por vuelta, y al final el muñón puede partirse.' }
};
MK.ATGARD = {
  torrved: { zon: 'eld', namn: 'Leña del cajón seco', tid: 1 },
  merved: { zon: 'eld', namn: 'Avivar el fuego', tid: 1 },
  spjall: { zon: 'eld', namn: 'Cerrar el registro (fuego más débil)', tid: 0.5 },
  vikt: { zon: 'panna', namn: 'Quitar el peso extra de la válvula', tid: 1 },
  ventil: { zon: 'panna', namn: 'Levantar la válvula y soltar vapor', tid: 0.5 },
  flans: { zon: 'panna', namn: 'Apretar la brida del tubo de vapor', tid: 3 },
  pump: { zon: 'pump', namn: 'Limpiar la válvula de retención, arrancar la bomba', tid: 3 },
  packbox: { zon: 'cyl', namn: 'Apretar el prensaestopas, cáñamo y sebo nuevos', tid: 2 },
  talg: { zon: 'cyl', namn: 'Engrasar el cilindro con sebo', tid: 1 },
  oljaglid: { zon: 'glid', namn: 'Aceitar las guías', tid: 1 },
  oljavev: { zon: 'vev', namn: 'Llenar la aceitera del cojinete de la manivela', tid: 1 },
  kil: { zon: 'vev', namn: 'Parar y fijar la cuña a golpes', tid: 4, stopp: true },
  aska: { zon: 'eld', namn: 'Sacar la ceniza de la boca del cenicero', tid: 3, visa: function (S) { return !!S.aska; } }
};
// Städningen före avgång. Förra vakten lämnade maskinrummet som det stod. Varje sak som ligger kvar
// kan ställa till det under natten. Tiden är minuter; de första tio är gratis (01.50 till 02.00).
MK.STADFRI = 10;
MK.STAD = {
  nyckel: { namn: 'La llave de tuercas', mal: 'tavla', tid: 1, text: 'Estaba sobre la bancada, a un palmo de la manivela. Una herramienta que cae con el temblor en una máquina en marcha la destroza. En el tablero la llave tiene su lugar, y ahí la encuentras a oscuras.' },
  hammare: { namn: 'El martillo', mal: 'tavla', tid: 1, text: 'Alguien lo dejó sobre la tapa de la válvula al terminar. Todo lo que queda suelto sobre una máquina que tiembla acaba en otra parte. Si cuelga en el tablero, todos saben dónde está.' },
  kanna: { namn: 'La aceitera', mal: 'tavla', tid: 1, text: 'Una aceitera volcada se vacía en el piso. En su estante está llena cuando un cojinete empieza a chirriar.' },
  trassel: { namn: 'La estopa en la guía', mal: 'tunna', tid: 1, text: 'La estopa y los trapos junto a piezas en movimiento se los traga la máquina. Un solo mechón en la cruceta alcanza para que haya que parar.' },
  trasor: { namn: 'Los trapos con aceite', mal: 'tunna', tid: 2, text: 'Los trapos con aceite amontonados se calientan solos y pueden prenderse, y además estos estaban junto al hogar. Su lugar es el tambor de chapa, con la tapa puesta.' },
  spill: { namn: 'El aceite derramado en el piso', mal: 'har', tid: 2, text: 'Echas arena sobre el aceite y lo barres. El fogonero pasa por aquí toda la noche con los brazos llenos de leña, y un piso con aceite resbala como jabón.' },
  krus: { namn: 'Las jarras de aceite vacías', mal: 'har', tid: 2, text: 'Las jarras van al estante. Con lo que queda en el paso siempre tropieza alguien, y siempre pasa cuando está oscuro y hay apuro.' },
  aska: { namn: 'La ceniza delante del cenicero', mal: 'har', tid: 3, text: 'El fuego toma el aire desde abajo, por el cenicero. Si la ceniza queda ahí se ahoga el tiro, y la leña arde mal por más seca que esté.' }
};
MK.stadTid = function (klar) { var m = 0; for (var id in MK.STAD) if (klar && klar[id]) m += MK.STAD[id].tid; return m; };
MK.stadTal = function (klar) { var n = 0; for (var id in MK.STAD) if (klar && klar[id]) n++; return n; };
MK.stadSen = function (klar) { return Math.max(0, MK.stadTid(klar) - MK.STADFRI); };
MK.tidFor = function (S, id) {
  var e = 0, k = S.stok || {};
  if (k.nyckel && (id === 'packbox' || id === 'flans' || id === 'kil' || id === 'pump')) e += 2;
  if (k.hammare && id === 'kil') e += 2;
  if (k.kanna && (id === 'oljaglid' || id === 'oljavev')) e += 1.5;
  return MK.ATGARD[id].tid + e;
};
MK.FEL = {
  torr_glid: { zon: 'glid', ljud: 'Chirrido, dos veces por vuelta, del lado de la máquina', fix: 'oljaglid' },
  torr_vev: { zon: 'vev', ljud: 'Chirrido, una vez por vuelta, bien a la derecha', fix: 'oljavev' },
  blot_ved: { zon: 'eld', ljud: 'Chisporroteo en el hogar', fix: 'torrved' },
  lacka_pack: { zon: 'cyl', ljud: 'Vapor que silba en el cilindro', fix: 'packbox' },
  lacka_flans: { zon: 'panna', ljud: 'Vapor que silba arriba, en el tubo de vapor', fix: 'flans' },
  extravikt: { zon: 'panna', ljud: 'No se oye nada, hasta que la caldera empieza a crujir', fix: 'vikt' },
  pump: { zon: 'pump', ljud: 'El clic de la bomba se ha callado', fix: 'pump' },
  knack: { zon: 'vev', ljud: 'Golpe sordo, una vez por vuelta, a la derecha', fix: 'kil' }
};

MK.nytt = function (o) {
  o = o || {};
  var r = rng(o.seed == null ? (Date.now() & 0xffffff) : o.seed), niva = o.niva == null ? 1 : o.niva;
  var lista = ['torr_glid', 'blot_ved', 'lacka_pack', 'pump', 'torr_vev', 'extravikt', 'knack', 'lacka_flans'];
  if (niva === 0) lista = ['torr_glid', 'blot_ved', 'lacka_pack', 'pump', 'torr_vev', 'extravikt'];
  for (var i = lista.length - 1; i > 1; i--) { var j = 2 + Math.floor(r() * (i - 1)); var x = lista[i]; lista[i] = lista[j]; lista[j] = x; }
  var gap = niva === 2 ? 12 : niva === 0 ? 21 : 16, t = 8, schema = [];
  lista.forEach(function (id) { schema.push({ t: t + Math.round(r() * 4), id: id }); t += gap - 3 + Math.round(r() * 6); });
  // det som inte städades undan (o.stad saknas = allt är i ordning)
  var stok = {}, handelser = [], fonster = { spill: [18, 25], hammare: [35, 40], trassel: [30, 35], trasor: [45, 40], krus: [60, 50], nyckel: [70, 40] };
  if (o.stad) for (var sid in MK.STAD) if (!o.stad[sid]) stok[sid] = true;
  for (sid in fonster) if (stok[sid]) handelser.push({ t: fonster[sid][0] + Math.round(r() * fonster[sid][1]), id: sid });
  handelser.sort(function (a, b) { return a.t - b.t; });
  // Övningen i Valparaíso (resan till Chile): en kort provtur med tre fel i fast ordning, och ingenting kan gå riktigt illa
  var ov = !!o.ovning;
  if (ov) { schema = [{ t: 5, id: 'torr_glid' }, { t: 16, id: 'blot_ved' }, { t: 27, id: 'pump' }]; handelser = []; var of = { spill: 9, trasor: 21, nyckel: 32 }; for (sid in of) if (stok[sid]) handelser.push({ t: of[sid], id: sid }); }
  return { ovning: ov, stracka: ov ? MK.OVSTRACKA : MK.STRACKA, bas: ov ? 600 : MK.START, stok: stok, handelser: handelser, aska: !!stok.aska, stor: 0, storK: 1, snubbla: 0, sen: o.sen || 0, niva: niva, t: o.sen || 0, km: 0, P: 1.8, W: 72, fel: {}, schema: schema, torr: { glid: 0.05, vev: 0.05 }, lacka: { pack: 0, flans: 0 }, pset: 2.1, pumpOK: true, blot: false,
    knack: 0, stopp: 0, totalStopp: 0, upptagen: 0, pagaende: null, spjall: false, hard: 0, ventil: false, skada: 0, fart: 0, logg: [], over: null, r: r,
    stat: { fel: 0, ratt: 0, fel_atgard: 0, sekunderTillFix: [], stok: 0, letat: 0 } };
};
MK.klocka = function (min, bas) { var m = Math.round((bas == null ? MK.START : bas) + min), h = Math.floor(m / 60) % 24; return (h < 10 ? '0' : '') + h + '.' + (m % 60 < 10 ? '0' : '') + (m % 60); };
MK.eta = function (S) { var v = Math.max(0.05, S.fart); return S.t + ((S.stracka || MK.STRACKA) - S.km) / v; };
MK.forsening = function (S) { return S.t - S.km; };

function logg(S, typ, text) { S.logg.push({ t: S.t, typ: typ, text: text }); }
function starta(S, id) {
  S.fel[id] = { t0: S.t }; S.stat.fel++;
  if (id === 'torr_glid' || id === 'torr_vev') S.torr[id === 'torr_glid' ? 'glid' : 'vev'] = Math.max(S.torr[id === 'torr_glid' ? 'glid' : 'vev'], 0.36);
  if (id === 'blot_ved') S.blot = true;
  if (id === 'lacka_pack') S.lacka.pack = 1;
  if (id === 'lacka_flans') S.lacka.flans = 1;
  if (id === 'extravikt') { S.pset = 3.4; S.hard = 9999; }
  if (id === 'pump') S.pumpOK = false;
  if (id === 'knack') S.knack = 0.01;
}
// Följderna av det som låg kvar
function oreda(S, id) {
  if (!S.stok[id]) return;      // redan upphittat och upphängt
  S.stat.stok++;
  if (id === 'spill') { S.stor = 8; S.storK = 0.6; logg(S, 'ont', 'El fogonero resbaló en el aceite del piso con los brazos llenos de leña. Va a tardar en alimentar el fuego como antes.'); }
  else if (id === 'trassel') { S.stopp = Math.max(S.stopp, 6); S.stok.trassel = false; logg(S, 'ont', 'La estopa de la guía se metió en la cruceta. La máquina está parada mientras la cortan.'); }
  else if (id === 'trasor') { S.stor = 7; S.storK = 0.5; S.stok.trasor = false; logg(S, 'ont', 'Sale humo del montón de trapos con aceite junto al hogar. Los fogoneros sueltan la leña y pisotean las brasas.'); }
  else if (id === 'nyckel') { S.stopp = Math.max(S.stopp, 9); S.stok.nyckel = false; logg(S, 'ont', 'La llave de tuercas cayó de la bancada con el temblor y golpeó la manivela. Hay que parar la máquina para destrabarla.'); }
  else if (id === 'krus') { S.snubbla = 2; logg(S, 'onodig', 'Una jarra de aceite vacía rueda por el paso cada vez que el barco se inclina.'); }
  else if (id === 'hammare') { S.stat.stok--; S.stok.hammare = false; logg(S, 'onodig', 'El martillo cayó de la tapa de la válvula y pegó en el piso, a una pulgada del pie del engrasador.'); }
}
function losa(S, id) {
  var f = S.fel[id]; if (!f) return;
  S.stat.ratt++; S.stat.sekunderTillFix.push(S.t - f.t0); delete S.fel[id];
}

MK.steg = function (S, dt) {
  if (S.over) return;
  S.t += dt;
  while (S.schema.length && S.schema[0].t <= S.t) starta(S, S.schema.shift().id);
  while (S.handelser.length && S.handelser[0].t <= S.t) oreda(S, S.handelser.shift().id);
  if (S.stor > 0) S.stor = Math.max(0, S.stor - dt);
  if (S.ovning && S.fel.blot_ved && S.t - S.fel.blot_ved.t0 > 12) { S.blot = false; delete S.fel.blot_ved; S.stat.raddad = (S.stat.raddad || 0) + 1; logg(S, 'ont', 'Tomás señala el cajón de leña junto a la sentina. ”¡Está sacando la leña mojada! Oiga cómo chisporrotea.” El fogonero cambia de cajón.'); }
  // pågående arbete
  if (S.pagaende) { S.pagaende.kvar -= dt; if (S.pagaende.kvar <= 0) { var p = S.pagaende; S.pagaende = null; utfor(S, p.id); } }
  // smörjning
  S.torr.glid = Math.min(1.05, S.torr.glid + dt * (S.fel.torr_glid ? 0.04 : 0.0022));
  S.torr.vev = Math.min(1.05, S.torr.vev + dt * (S.fel.torr_vev ? 0.04 : 0.0022));
  ['glid', 'vev'].forEach(function (k) {
    if (S.torr[k] >= 1 && S.ovning) { S.stopp = Math.max(S.stopp, 5); S.torr[k] = 0; delete S.fel[k === 'glid' ? 'torr_glid' : 'torr_vev']; S.stat.raddad = (S.stat.raddad || 0) + 1; logg(S, 'ont', (k === 'glid' ? 'La cruceta' : 'El cojinete de la manivela') + ' se agarrotó por el calor. Tomás le echa aceite mientras se enfría. ”Si estaba chirriando. Así es como una máquina pide aceite.”'); }
    else if (S.torr[k] >= 1) { S.stopp = Math.max(S.stopp, 10); S.torr[k] = 0.75; logg(S, 'ont', (k === 'glid' ? 'La cruceta' : 'El cojinete de la manivela') + ' se agarrotó por el calor. La máquina tiene que parar hasta que se enfríe.'); }
  });
  if (S.knack > 0) { S.knack += dt / 30; if (S.knack >= 1) { S.knack = 0; delete S.fel.knack; S.stopp = Math.max(S.stopp, 28); logg(S, 'ont', '¡Se partió el muñón de la manivela! Lleva media hora cambiarlo por el de repuesto.'); } }
  // eld, tryck, vatten
  var gar = S.stopp <= 0 && !(S.pagaende && MK.ATGARD[S.pagaende.id].stopp);
  if (S.stopp > 0) { S.stopp = Math.max(0, S.stopp - dt); S.totalStopp += dt; }
  var heat = (S.blot ? 0.4 : 1) * (S.spjall ? 0.45 : 1) * (S.hard > 0 ? 1.35 : 1) * (S.aska ? 0.85 : 1) * (S.stor > 0 ? S.storK : 1);
  if (S.hard > 0) S.hard -= dt;
  var anv = gar ? 1 : 0.15;
  S.P += dt * (0.09 * heat - 0.062 * anv - 0.09 * (S.lacka.pack + S.lacka.flans));
  S.ventil = false;
  if (S.P > S.pset) { S.P = S.pset; S.ventil = true; }
  if (S.P < 0.2) S.P = 0.2;
  var avd = 1.6 * heat * (0.5 + 0.5 * anv) * (S.ovning && !S.pumpOK ? 3 : 1);
  S.W += dt * ((S.pumpOK ? avd + klamp((72 - S.W) * 0.2, -1.5, 1.5) : 0) - avd);
  S.W = klamp(S.W, 0, 100);
  if (S.W < 20) S.skada += dt * (20 - S.W) / 20 * 0.04;
  if (S.ovning && S.W < 26 && !S.pumpOK) { S.pumpOK = true; delete S.fel.pump; S.W = 46; S.skada = 0; S.stopp = Math.max(S.stopp, 6); S.stat.raddad = (S.stat.raddad || 0) + 1; logg(S, 'ont', 'Tomás saca el fuego y limpia él mismo la bomba. ”¡El agua! La bomba se había callado, y ninguno de nosotros lo oyó.”'); }
  if (S.W < 5 || S.skada >= 1) { S.over = { typ: 'explosion', orsak: 'torr', t: S.t }; logg(S, 'ont', 'La caldera se quedó sin agua. Las chapas se pusieron al rojo, y cuando por fin volvió el agua, explotó.'); return; }
  if (S.P >= 3.05) { S.over = { typ: 'explosion', orsak: 'tryck', t: S.t }; logg(S, 'ont', 'La presión subió demasiado. La caldera reventó.'); return; }
  // fart och sträcka
  var f = gar ? klamp((S.P - 0.9) / 0.9, 0, 1) : 0;
  f *= Math.max(0.2, 1 - 0.8 * Math.max(0, S.torr.glid - 0.45) - 0.8 * Math.max(0, S.torr.vev - 0.45));
  if (S.knack > 0) f *= 0.92;
  if (S.pagaende && (S.pagaende.id === 'packbox' || S.pagaende.id === 'flans')) f *= 0.5;
  S.fart = f; S.km += f * dt;
  if (S.km >= (S.stracka || MK.STRACKA)) {
    var g = 'nederlag', ex = S.t - S.stracka;
    if (S.ovning) { var rd = S.stat.raddad || 0; g = rd >= 2 ? 'nederlag' : rd === 1 ? 'taktisk' : ex <= 4 && S.stat.fel_atgard <= 1 && !S.stat.stok && !S.stat.letat ? 'lysande' : 'seger'; }
    else for (var i = 0; i < MK.GRADER.length; i++) if (S.t <= MK.GRADER[i][0]) { g = MK.GRADER[i][1]; break; }
    S.over = { typ: 'framme', grad: g, t: S.t };
  } else if (!S.ovning && MK.forsening(S) > MK.LAMNAS) { S.over = { typ: 'lamnad', grad: 'nederlag', t: S.t }; logg(S, 'ont', 'El comandante Meza no espera más. La escuadra sigue sin el Yberá, igual que en la realidad.'); }
};

// Vad syns och hörs just nu (för ljud och ljudtexter)
MK.ljud = function (S) {
  var gar = S.fart > 0.02;
  return {
    gnisselGlid: gar ? klamp((S.torr.glid - 0.33) * 2.2, 0, 1) : 0, gnisselVev: gar ? klamp((S.torr.vev - 0.33) * 2.2, 0, 1) : 0,
    knaster: S.blot ? 1 : 0.12, pysPack: S.lacka.pack, pysFlans: S.lacka.flans, knack: gar && S.knack > 0 ? 0.5 + S.knack * 0.5 : 0,
    pump: S.pumpOK && S.fart > 0.02, ventil: S.ventil, knarr: S.P > 2.35 ? klamp((S.P - 2.35) / 0.6, 0, 1) : 0, koka: S.W < 25 ? 1 : 0, fart: S.fart
  };
};
// Vad maskinisten ser när han tittar på en zon
MK.titta = function (S, zon) {
  var r = [];
  if (zon === 'eld') {
    r.push(S.blot ? ['-', 'El fogonero saca la leña del cajón mojado junto a la sentina. Chisporrotea y humea, y las llamas son rojas y bajas. "¡Está apenas húmeda, maquinista!"'] : ['+', 'El fuego arde amarillo y parejo. El fogonero saca leña seca del cajón tapado.']);
    if (S.spjall) r.push(['', 'El registro está cerrado. El fuego es débil.']);
    if (S.aska) r.push(['-', 'La ceniza sigue amontonada delante del cenicero. Al fuego le falta aire desde abajo.']);
    if (S.stor > 0) r.push(['-', 'Los fogoneros están ocupados en otra cosa. El fuego está mal atendido.']);
  } else if (zon === 'panna') {
    r.push(['', 'El manómetro marca ' + S.P.toFixed(2).replace('.', ',') + ' atmósferas. La raya roja está en 2,5.']);
    r.push(S.pset > 2.5 ? ['-', '¡Alguien ha colgado una bolsa con cadenas en la palanca de la válvula de seguridad! La válvula no puede levantarse.'] : ['+', 'El peso de la válvula de seguridad está en su lugar.']);
    r.push(S.W < 35 ? ['-', 'El tubo de nivel marca apenas ' + Math.round(S.W) + ' por ciento. ¡El agua baja!'] : ['+', 'El tubo de nivel marca ' + Math.round(S.W) + ' por ciento.']);
    r.push(S.lacka.flans ? ['-', 'Sale un chorro de vapor de la brida del tubo. Los pernos se aflojaron con el temblor.'] : ['+', 'El tubo de vapor está hermético.']);
  } else if (zon === 'pump') {
    r.push(S.pumpOK ? ['+', 'El émbolo de la bomba sube y baja, y la válvula de retención hace clic a compás.'] : ['-', 'El émbolo de la bomba está quieto. La válvula de retención se trabó con barro. Viene del ' + (S.ovning ? 'agua del puerto' : 'agua del río') + '.']);
  } else if (zon === 'cyl') {
    r.push(S.lacka.pack ? ['-', 'Se escapa vapor alrededor del vástago en el prensaestopas. El cáñamo se secó y encogió.'] : ['+', 'El prensaestopas está hermético. El vástago brilla de sebo.']);
  } else if (zon === 'glid') {
    r.push(S.torr.glid > 0.33 ? ['-', 'Las guías están opacas y calientes. Huele a aceite quemado.'] : ['+', 'Las guías brillan de aceite.']);
  } else if (zon === 'vev') {
    r.push(S.torr.vev > 0.33 ? ['-', 'La aceitera del cojinete está vacía, y el cojinete está caliente.'] : ['+', 'La aceitera está llena y el cojinete está fresco.']);
    r.push(S.knack > 0 ? ['-', 'El cojinete salta en cada vuelta. La cuña se aflojó.'] : ['+', 'La manivela gira suave.']);
  }
  return r;
};

MK.kan = function (S) { return !S.over && !S.pagaende; };
MK.atgard = function (S, id) {
  if (!MK.kan(S)) return null;
  var a = MK.ATGARD[id], tid = MK.tidFor(S, id);
  if (tid > a.tid) {
    S.stat.letat++;
    if (id === 'oljaglid' || id === 'oljavev') { S.stok.kanna = false; logg(S, 'onodig', 'La aceitera no está en su estante. La encuentras volcada debajo de la bancada, medio vacía, y la pones donde debe estar.'); }
    else { var bada = id === 'kil' && S.stok.hammare && S.stok.nyckel, ham = id === 'kil' && S.stok.hammare && !S.stok.nyckel; if (id === 'kil') S.stok.hammare = false; S.stok.nyckel = false;
      logg(S, 'onodig', (bada ? 'Ni la llave ni el martillo cuelgan del tablero. Tienes que buscarlos' : ham ? 'El martillo no cuelga del tablero. Tienes que buscarlo' : 'La llave no cuelga del tablero. Tienes que buscarla') + ' en la penumbra. Después cuelgas en su lugar ' + (bada ? 'ambas herramientas' : 'la herramienta') + '.'); }
  }
  if (S.snubbla) { tid += S.snubbla; S.snubbla = 0; S.stat.stok++; logg(S, 'ont', 'Tropiezas con la jarra de aceite en la oscuridad y te golpeas la rodilla contra el piso.'); }
  S.pagaende = { id: id, kvar: tid, tot: tid };
  return a;
};
function utfor(S, id) {
  var behov = false, text = '';
  switch (id) {
    case 'torrved': if (S.blot) { S.blot = false; losa(S, 'blot_ved'); behov = true; text = 'El fogonero recibe la orden de sacar solo del cajón seco. El fuego toma fuerza.'; } else text = 'El fogonero ya está sacando leña seca.'; break;
    case 'merved': S.hard = 15; text = 'Los fogoneros echan más leña. El fuego arde fuerte un rato.'; behov = true; break;
    case 'spjall': S.spjall = !S.spjall; text = S.spjall ? 'Se cierra el registro. El fuego se debilita.' : 'Se abre otra vez el registro.'; behov = true; break;
    case 'vikt': if (S.pset > 2.5) { S.pset = 2.1; S.hard = 0; losa(S, 'extravikt'); behov = true; text = 'Quitas la bolsa con cadenas. "Solo queríamos ir más rápido, maquinista." La válvula funciona de nuevo.'; } else text = 'No hay peso extra en la válvula.'; break;
    case 'ventil': S.P = Math.max(0.6, S.P - 0.3); text = 'La válvula se levanta. El vapor sale rugiendo por el tubo, y la presión baja.'; behov = true; break;
    case 'flans': if (S.lacka.flans) { S.lacka.flans = 0; losa(S, 'lacka_flans'); behov = true; text = 'Se aprietan los pernos de la brida. El tubo de vapor queda hermético otra vez.'; } else text = 'La brida ya estaba hermética.'; break;
    case 'pump': if (!S.pumpOK) { S.pumpOK = true; losa(S, 'pump'); behov = true; text = 'Se limpia el barro de la válvula de retención. La bomba hace clic otra vez, y el agua sube en el tubo.'; } else text = 'La bomba ya andaba como debía.'; break;
    case 'packbox': if (S.lacka.pack) { S.lacka.pack = 0; losa(S, 'lacka_pack'); behov = true; text = 'Se pone cáñamo nuevo mojado en sebo en el prensaestopas y se aprieta la tuerca. Deja de silbar.'; } else text = 'El prensaestopas ya estaba hermético.'; break;
    case 'talg': text = 'Se engrasa el cilindro con sebo. No hace daño, pero no era eso lo que fallaba.'; break;
    case 'oljaglid': if (S.torr.glid > 0.35 || S.fel.torr_glid) behov = true; if (S.fel.torr_glid) losa(S, 'torr_glid'); S.torr.glid = 0; text = behov ? 'Se aceitan las guías. El chirrido se calla.' : 'Las guías ya estaban aceitadas.'; break;
    case 'oljavev': if (S.torr.vev > 0.35 || S.fel.torr_vev) behov = true; if (S.fel.torr_vev) losa(S, 'torr_vev'); S.torr.vev = 0; text = behov ? 'Se llena la aceitera. El cojinete gira en silencio otra vez.' : 'La aceitera ya estaba llena.'; break;
    case 'aska': if (S.aska) { S.aska = false; S.stok.aska = false; behov = true; text = 'Se saca la ceniza y se la llevan. El fuego recibe aire desde abajo, y las llamas se levantan.'; } else text = 'El cenicero ya estaba libre.'; break;
    case 'kil': if (S.knack > 0) { S.knack = 0; losa(S, 'knack'); behov = true; text = 'Se para la máquina un momento mientras se fija la cuña. El golpeteo desaparece.'; } else { S.totalStopp += 4; text = 'La cuña estaba firme. Cuatro minutos para nada.'; } break;
  }
  if (!behov && id !== 'talg') S.stat.fel_atgard++;
  if (id === 'talg') S.stat.fel_atgard++;
  logg(S, behov ? 'bra' : 'onodig', text);
}
MK.betyg = function (S) {
  var o = S.over; if (!o) return null;
  var g = o.grad || 'nederlag', ank = o.typ === 'framme' ? MK.klocka(o.t, S.bas) : null;
  var overr = o.typ !== 'framme' ? 0 : o.t <= 180 ? 3 : o.t <= 240 ? 2 : o.t <= 315 ? 1 : 0;
  return { grad: g, ankomst: ank, overraskning: overr, stat: S.stat, typ: o.typ, orsak: o.orsak };
};

if (typeof module !== 'undefined' && module.exports) module.exports = FT;
})(typeof window !== 'undefined' ? window : globalThis);
