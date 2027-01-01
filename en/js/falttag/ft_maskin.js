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
  nod: 'riachuelo', id: 'maskin', namn: 'Riachuelo: the engine room and the journey', datum: 'the night before 11 June 1865', plats: 'The River Paraná between Humaitá and Corrientes',
  befal: 'lopez', befalNamn: 'Commodore Pedro Ignacio Meza, aboard the Tacuarí',
  hist: 'The Brazilian fleet lies at anchor on the Chaco side below Corrientes, just above the Riachuelo stream, and the crews are asleep. López\'s plan is for Meza to go down the river in the dark with nine steamers and seven chatas in tow and board the ships before dawn. In reality the Yberá\'s engine broke down at Nuatá-pytá, two leagues from Humaitá. Hours were lost, and the fleet arrived in full daylight. Fire was opened at 9.25, the surprise was gone and the battle lost.',
  uppdrag: 'You are the engineer on the Yberá. Keep the engine running all night, so that the fleet does not have to wait for you. Listen for squealing, crackling, hissing and knocking, keep an eye on the pressure gauge and the water gauge glass, and fix the faults in the right part of the engine. If you are there by 05.00 the surprise is complete.',
  tips: 'The episode has three parts. Part 1 is the engine room of the Yberá, part 2 the journey down the river where you steer the fleet through the bends, and part 3 the battle itself (to be built next). Begin in the learning mode in the engine room: tap the parts and listen to the sound samples. With headphones you hear where the sounds come from. The most dangerous fault is the one that makes no sound.'
};
MK.STRACKA = 150;           // fullfart hela vägen = framme 04.30
MK.START = 120;             // klockan 02.00 i minuter efter midnatt
MK.OVSTRACKA = 40;          // provturen i övningen: fyrtio minuter i full fart
MK.LAMNAS = 75;             // så många minuters försening innan Meza går vidare utan Yberá
MK.GRADER = [[180, 'lysande'], [240, 'seger'], [315, 'taktisk']];   // ankomst senast 05.00, 06.00, 07.15

// Maskinens delar (zoner). Texterna är spelets lilla lärobok.
MK.ZON = {
  eld: { namn: 'The firebox and the wood bins', text: 'Here the stokers fire with wood, which in Paraguay was more common than coal. Dry wood from the bins gives an even, hot fire. Wet wood hisses and crackles, gives smoke instead of heat, and the pressure falls. The damper regulates the draught.' },
  panna: { namn: 'The boiler, the pressure gauge and the safety valve', text: 'The boiler is an iron box of water that boils into steam. The pressure gauge shows the pressure, and the red line is the limit. The safety valve is a lever with a weight: when the pressure gets too high it lifts and the steam blows off. If somebody adds extra weight to get more speed the boiler can burst. The water gauge glass shows how much water is left. If the boiler boils dry the plates glow, and then it can explode.' },
  pump: { namn: 'The feed pump', text: 'The pump forces fresh water into the boiler in time with the engine. It clicks evenly all the time. If it falls silent that is dangerous, because then the water in the boiler sinks without a sound.' },
  cyl: { namn: 'The cylinder and the stuffing box', text: 'The steam is led by the slide valve alternately to either side of the piston, which is pushed back and forth. Where the piston rod leaves the cylinder sits the stuffing box, a nut with hemp and tallow that seals it. If it is loose the steam hisses out, and the pressure is not enough.' },
  glid: { namn: 'The crosshead and the slide bars', text: 'The crosshead slides back and forth between the slide bars and guides the piston rod straight. It must be oiled. Dry slide bars squeal twice every turn, once at each dead centre, and grow hot.' },
  vev: { namn: 'The connecting rod, the crank and the paddle wheel', text: 'The connecting rod turns back-and-forth into rotation. The crank turns the shaft to the paddle wheels. The crank bearing is oiled from a lubricator cup. A dry bearing squeals once every turn and can seize. A loose cotter in the bearing knocks once every turn, and in the end the crank pin can shear off.' }
};
MK.ATGARD = {
  torrved: { zon: 'eld', namn: 'Wood from the dry bin', tid: 1 },
  merved: { zon: 'eld', namn: 'Fire harder', tid: 1 },
  spjall: { zon: 'eld', namn: 'Close the damper (weaker fire)', tid: 0.5 },
  vikt: { zon: 'panna', namn: 'Take the extra weight off the valve', tid: 1 },
  ventil: { zon: 'panna', namn: 'Lift the valve and blow off steam', tid: 0.5 },
  flans: { zon: 'panna', namn: 'Tighten the flange on the steam pipe', tid: 3 },
  pump: { zon: 'pump', namn: 'Clear the check valve, start the pump', tid: 3 },
  packbox: { zon: 'cyl', namn: 'Tighten the stuffing box, fresh hemp and tallow', tid: 2 },
  talg: { zon: 'cyl', namn: 'Grease the cylinder with tallow', tid: 1 },
  oljaglid: { zon: 'glid', namn: 'Oil the slide bars', tid: 1 },
  oljavev: { zon: 'vev', namn: 'Fill the lubricator cup on the crank bearing', tid: 1 },
  kil: { zon: 'vev', namn: 'Stop and drive the cotter home', tid: 4, stopp: true },
  aska: { zon: 'eld', namn: 'Rake out the ash in front of the ash door', tid: 3, visa: function (S) { return !!S.aska; } }
};
// Städningen före avgång. Förra vakten lämnade maskinrummet som det stod. Varje sak som ligger kvar
// kan ställa till det under natten. Tiden är minuter; de första tio är gratis (01.50 till 02.00).
MK.STADFRI = 10;
MK.STAD = {
  nyckel: { namn: 'The spanner', mal: 'tavla', tid: 1, text: 'It lay on the engine bed, a hand\'s breadth from the crank. A tool that shakes down into a running engine wrecks it. On the board the spanner has its place, and there you will find it in the dark.' },
  hammare: { namn: 'The hammer', mal: 'tavla', tid: 1, text: 'Somebody put it on the valve chest cover when he had finished. Everything that lies loose on a shaking engine ends up somewhere else in the end. If it hangs on the board everybody knows where it is.' },
  kanna: { namn: 'The oil can', mal: 'tavla', tid: 1, text: 'A can knocked over runs empty on the floor plates. On its shelf it stands full the moment a bearing begins to squeal.' },
  trassel: { namn: 'The cotton waste on the slide bar', mal: 'tunna', tid: 1, text: 'Cotton waste and rags lying next to moving parts get drawn into them. A single wad in the crosshead is enough for the engine to have to stop.' },
  trasor: { namn: 'The oily rags', mal: 'tunna', tid: 2, text: 'Oily rags in a heap grow warm by themselves and can catch fire, and here they lay next to the firebox besides. They belong in the tin drum, with the lid on.' },
  spill: { namn: 'The spilt oil on the floor plates', mal: 'har', tid: 2, text: 'You strew sand over the oil and sweep it up. The stoker walks here all night with his arms full of wood, and floor plates with oil on them are as slippery as soap.' },
  krus: { namn: 'The empty oil jars', mal: 'har', tid: 2, text: 'The jars are put on the shelf. Whatever lies in the gangway somebody trips over, and it always happens when it is dark and there is a hurry.' },
  aska: { namn: 'The ash in front of the ash door', mal: 'har', tid: 3, text: 'The fire draws its air from below, through the ash door. If the ash is left lying the draught is choked, and then the wood burns badly however dry it is.' }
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
  torr_glid: { zon: 'glid', ljud: 'Squealing, twice every turn, from the engine side', fix: 'oljaglid' },
  torr_vev: { zon: 'vev', ljud: 'Squealing, once every turn, furthest to the right', fix: 'oljavev' },
  blot_ved: { zon: 'eld', ljud: 'Hissing crackle from the firebox', fix: 'torrved' },
  lacka_pack: { zon: 'cyl', ljud: 'Hissing steam at the cylinder', fix: 'packbox' },
  lacka_flans: { zon: 'panna', ljud: 'Hissing steam high up, at the steam pipe', fix: 'flans' },
  extravikt: { zon: 'panna', ljud: 'Nothing to hear, until the boiler begins to creak', fix: 'vikt' },
  pump: { zon: 'pump', ljud: 'The clicking of the pump has fallen silent', fix: 'pump' },
  knack: { zon: 'vev', ljud: 'Thudding knock, once every turn, to the right', fix: 'kil' }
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
  if (id === 'spill') { S.stor = 8; S.storK = 0.6; logg(S, 'ont', 'The stoker slipped in the oil on the floor plates with his arms full of wood. It will be a while before he stokes as before.'); }
  else if (id === 'trassel') { S.stopp = Math.max(S.stopp, 6); S.stok.trassel = false; logg(S, 'ont', 'The cotton waste on the slide bar was drawn into the crosshead. The engine stands while it is cut loose.'); }
  else if (id === 'trasor') { S.stor = 7; S.storK = 0.5; S.stok.trasor = false; logg(S, 'ont', 'Smoke is rising from the heap of oily rags by the firebox. The stokers drop the wood and stamp out the embers.'); }
  else if (id === 'nyckel') { S.stopp = Math.max(S.stopp, 9); S.stok.nyckel = false; logg(S, 'ont', 'The spanner shook down from the engine bed and struck the crank. The engine must be stopped while it is prised loose.'); }
  else if (id === 'krus') { S.snubbla = 2; logg(S, 'onodig', 'An empty oil jar rolls about in the gangway every time the boat heels.'); }
  else if (id === 'hammare') { S.stat.stok--; S.stok.hammare = false; logg(S, 'onodig', 'The hammer shook down from the valve chest cover and hit the floor plates, an inch from the greaser\'s foot.'); }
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
  if (S.ovning && S.fel.blot_ved && S.t - S.fel.blot_ved.t0 > 12) { S.blot = false; delete S.fel.blot_ved; S.stat.raddad = (S.stat.raddad || 0) + 1; logg(S, 'ont', 'Tomás points at the wood bin by the bilge. "He is taking the wet wood! Hear how it hisses." The stoker changes bin.'); }
  // pågående arbete
  if (S.pagaende) { S.pagaende.kvar -= dt; if (S.pagaende.kvar <= 0) { var p = S.pagaende; S.pagaende = null; utfor(S, p.id); } }
  // smörjning
  S.torr.glid = Math.min(1.05, S.torr.glid + dt * (S.fel.torr_glid ? 0.04 : 0.0022));
  S.torr.vev = Math.min(1.05, S.torr.vev + dt * (S.fel.torr_vev ? 0.04 : 0.0022));
  ['glid', 'vev'].forEach(function (k) {
    if (S.torr[k] >= 1 && S.ovning) { S.stopp = Math.max(S.stopp, 5); S.torr[k] = 0; delete S.fel[k === 'glid' ? 'torr_glid' : 'torr_vev']; S.stat.raddad = (S.stat.raddad || 0) + 1; logg(S, 'ont', (k === 'glid' ? 'The crosshead' : 'The crank bearing') + ' seized with the heat. Tomás pours oil over it while it cools. "It was squealing, after all. That is how an engine asks for oil."'); }
    else if (S.torr[k] >= 1) { S.stopp = Math.max(S.stopp, 10); S.torr[k] = 0.75; logg(S, 'ont', (k === 'glid' ? 'The crosshead' : 'The crank bearing') + ' seized with the heat. The engine must stand and cool.'); }
  });
  if (S.knack > 0) { S.knack += dt / 30; if (S.knack >= 1) { S.knack = 0; delete S.fel.knack; S.stopp = Math.max(S.stopp, 28); logg(S, 'ont', 'The crank pin sheared off! It takes half an hour to change it for the spare.'); } }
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
  if (S.ovning && S.W < 26 && !S.pumpOK) { S.pumpOK = true; delete S.fel.pump; S.W = 46; S.skada = 0; S.stopp = Math.max(S.stopp, 6); S.stat.raddad = (S.stat.raddad || 0) + 1; logg(S, 'ont', 'Tomás rakes out the fire and clears the pump himself. "The water! The pump had fallen silent, and neither of us heard it."'); }
  if (S.W < 5 || S.skada >= 1) { S.over = { typ: 'explosion', orsak: 'torr', t: S.t }; logg(S, 'ont', 'The boiler boiled dry. The plates glowed, and when the water finally came back it exploded.'); return; }
  if (S.P >= 3.05) { S.over = { typ: 'explosion', orsak: 'tryck', t: S.t }; logg(S, 'ont', 'The pressure got too high. The boiler burst.'); return; }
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
  } else if (!S.ovning && MK.forsening(S) > MK.LAMNAS) { S.over = { typ: 'lamnad', grad: 'nederlag', t: S.t }; logg(S, 'ont', 'Commodore Meza waits no longer. The fleet carries on without the Yberá, just as in reality.'); }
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
    r.push(S.blot ? ['-', 'The stoker is taking the wood from the wet bin by the bilge. It hisses and smokes, and the flames are red and low. "It is only a little damp, maquinista!"'] : ['+', 'The fire burns yellow and even. The stoker is taking dry wood from the covered bin.']);
    if (S.spjall) r.push(['', 'The damper is closed. The fire is weak.']);
    if (S.aska) r.push(['-', 'The ash is still lying in a heap in front of the ash door. The fire gets too little air from below.']);
    if (S.stor > 0) r.push(['-', 'The stokers have their hands full with other things just now. The fire is badly tended.']);
  } else if (zon === 'panna') {
    r.push(['', 'The pressure gauge shows ' + S.P.toFixed(2).replace('.', '.') + ' atmospheres. The red line is at 2.5.']);
    r.push(S.pset > 2.5 ? ['-', 'Somebody has hung a sack of chains on the lever of the safety valve! The valve cannot lift.'] : ['+', 'The weight of the safety valve sits where it should.']);
    r.push(S.W < 35 ? ['-', 'The water gauge glass shows only ' + Math.round(S.W) + ' per cent. The water is sinking!'] : ['+', 'The water gauge glass shows ' + Math.round(S.W) + ' per cent.']);
    r.push(S.lacka.flans ? ['-', 'Steam is spurting from the flange on the steam pipe. The bolts have worked loose with the shaking.'] : ['+', 'The steam pipe is tight.']);
  } else if (zon === 'pump') {
    r.push(S.pumpOK ? ['+', 'The pump plunger goes up and down, and the check valve clicks in time.'] : ['-', 'The pump plunger stands still. The check valve has stuck with sludge from ' + (S.ovning ? 'the harbour water' : 'the river water') + '.']);
  } else if (zon === 'cyl') {
    r.push(S.lacka.pack ? ['-', 'Steam is hissing out round the piston rod at the stuffing box. The hemp has dried and shrunk.'] : ['+', 'The stuffing box is tight. The piston rod gleams with tallow.']);
  } else if (zon === 'glid') {
    r.push(S.torr.glid > 0.33 ? ['-', 'The slide bars are dull and hot. There is a smell of burnt oil.'] : ['+', 'The slide bars are shiny with oil.']);
  } else if (zon === 'vev') {
    r.push(S.torr.vev > 0.33 ? ['-', 'The lubricator cup on the crank bearing is empty, and the bearing is hot.'] : ['+', 'The lubricator cup is full and the bearing is cool.']);
    r.push(S.knack > 0 ? ['-', 'The bearing jumps at every turn. The cotter has worked loose.'] : ['+', 'The crank runs smoothly.']);
  }
  return r;
};

MK.kan = function (S) { return !S.over && !S.pagaende; };
MK.atgard = function (S, id) {
  if (!MK.kan(S)) return null;
  var a = MK.ATGARD[id], tid = MK.tidFor(S, id);
  if (tid > a.tid) {
    S.stat.letat++;
    if (id === 'oljaglid' || id === 'oljavev') { S.stok.kanna = false; logg(S, 'onodig', 'The oil can is not on its shelf. You find it knocked over under the bed, half empty, and put it where it should stand.'); }
    else { var bada = id === 'kil' && S.stok.hammare && S.stok.nyckel, ham = id === 'kil' && S.stok.hammare && !S.stok.nyckel; if (id === 'kil') S.stok.hammare = false; S.stok.nyckel = false;
      logg(S, 'onodig', (bada ? 'Neither the spanner nor the hammer is hanging on the board. You have to look for them' : ham ? 'The hammer is not hanging on the board. You have to look for it' : 'The spanner is not hanging on the board. You have to look for it') + ' in the half-dark. Afterwards you hang up ' + (bada ? 'them' : 'it') + '.'); }
  }
  if (S.snubbla) { tid += S.snubbla; S.snubbla = 0; S.stat.stok++; logg(S, 'ont', 'You trip over the oil jar in the dark and bang your knee on the floor plates.'); }
  S.pagaende = { id: id, kvar: tid, tot: tid };
  return a;
};
function utfor(S, id) {
  var behov = false, text = '';
  switch (id) {
    case 'torrved': if (S.blot) { S.blot = false; losa(S, 'blot_ved'); behov = true; text = 'The stoker is ordered to take only from the dry bin. The fire picks up.'; } else text = 'The stoker is already taking dry wood.'; break;
    case 'merved': S.hard = 15; text = 'The stokers put on more wood. The fire burns hard for a while.'; behov = true; break;
    case 'spjall': S.spjall = !S.spjall; text = S.spjall ? 'The damper is closed. The fire grows weaker.' : 'The damper is opened again.'; behov = true; break;
    case 'vikt': if (S.pset > 2.5) { S.pset = 2.1; S.hard = 0; losa(S, 'extravikt'); behov = true; text = 'You lift off the sack of chains. "We only wanted to go faster, maquinista." The valve works again.'; } else text = 'There is no extra weight on the valve.'; break;
    case 'ventil': S.P = Math.max(0.6, S.P - 0.3); text = 'The valve is lifted. The steam roars out through the pipe, and the pressure falls.'; behov = true; break;
    case 'flans': if (S.lacka.flans) { S.lacka.flans = 0; losa(S, 'lacka_flans'); behov = true; text = 'The bolts in the flange are tightened. The steam pipe is tight again.'; } else text = 'The flange was already tight.'; break;
    case 'pump': if (!S.pumpOK) { S.pumpOK = true; losa(S, 'pump'); behov = true; text = 'The check valve is cleared of sludge. The pump clicks again, and the water rises in the glass.'; } else text = 'The pump was already working as it should.'; break;
    case 'packbox': if (S.lacka.pack) { S.lacka.pack = 0; losa(S, 'lacka_pack'); behov = true; text = 'Fresh hemp dipped in tallow is packed into the stuffing box and the nut is tightened. The hissing stops.'; } else text = 'The stuffing box was already tight.'; break;
    case 'talg': text = 'The cylinder is greased with tallow. It does no harm, but that was not what was wrong.'; break;
    case 'oljaglid': if (S.torr.glid > 0.35 || S.fel.torr_glid) behov = true; if (S.fel.torr_glid) losa(S, 'torr_glid'); S.torr.glid = 0; text = behov ? 'The slide bars are oiled. The squealing stops.' : 'The slide bars were already oiled.'; break;
    case 'oljavev': if (S.torr.vev > 0.35 || S.fel.torr_vev) behov = true; if (S.fel.torr_vev) losa(S, 'torr_vev'); S.torr.vev = 0; text = behov ? 'The lubricator cup is filled. The bearing runs quietly again.' : 'The lubricator cup was already full.'; break;
    case 'aska': if (S.aska) { S.aska = false; S.stok.aska = false; behov = true; text = 'The ash is raked out and carried away. The fire gets air from below, and the flames rise.'; } else text = 'The ash door was already clear.'; break;
    case 'kil': if (S.knack > 0) { S.knack = 0; losa(S, 'knack'); behov = true; text = 'The engine is stopped for a while as the cotter is driven home. The knocking is gone.'; } else { S.totalStopp += 4; text = 'The cotter was tight. Four minutes for nothing.'; } break;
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
