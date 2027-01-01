/* Fälttåget – kolonnerna (ft_kolonn.js). Ren logik utan DOM, så att den går att prova i Node.

   Ett slag i kolonnskala har färre och större förband. Ett förband på kartan är då en hel kolonn eller division, och den
   består av delar: två linjer fotfolk, rytteri och raketer eller kanoner. På kartan flyttar och syns den som ett enda
   förband. När den anfaller blir det ett minislag: spelaren bestämmer vad varje del ska göra (anfallsplanen), och sedan
   spelas sammanstötningen med närbildens regler (ft_drabbning.js).

     u.delar          delarna, i ordning. Den första som lever och är fotfolk eller rytteri går främst (Kol.huvud).
     u.str            hela kolonnens styrka på den vanliga skalan 0–10, uträknad ur delarna (synk). Datorn och kartan ser den.
     Kol.roller       vad varje del får göra i ett anfall: eld (förbereda), vag (andra våg), reserv (hålls tillbaka),
                      flank (rytteri mot flanken), jakt (rytteri som hålls för förföljelsen och täcker ett återtåg)
     Kol.ny           ett minislag: ger samma S som FT.Drabb.ny, med delarna i stället för förbanden
     Kol.verkstall    för in utfallet: förlusterna skrivs på delarna, och kartans följder sköts av FT.verkstall som vanligt

   Datorn anfaller med samma regler men utan frågor (Kol.strid). FT.strid, FT.uppskatta, FT.nyEnhet, FT.fyllPa, FT.forstarkAntal
   och FT.forstark får här ett skal som skickar kolonner hit och låter alla andra förband gå den gamla vägen, så att de vanliga
   slagen är orörda.

   Graven (G.gravar): en ruta kan ha en grav framför sig. Den stoppar rytteri som inte har lärt sig hinderritt och tar farten
   ur fotfolk. Spelaren känner inte till den förrän någon har stått vid kanten, eller förtruppen har sett den (Kol.spana).
   Mallets grav vid Tuyutí fanns på riktigt. Att det kan finnas en till är spelets tillägg, för att spaningen ska ha ett värde.

   Träningen (u.tr): skytte, fysik, narstrid och exercis, högst två steg i varje och fyra steg sammanlagt (Kol.TAK). */
(function (root) {
'use strict';
var FT = root.FT, Dr = FT.Drabb, Kol = FT.Kol = {};
Kol.TAK = 4; Kol.MAX = 2; Kol.OMRADEN = ['skytte', 'fysik', 'narstrid', 'exercis'];
var KONST = Kol.K = { tagna: 0.25, extraGrav: 0.6, jaktRisk: 0.15, overKanon: 0.3, oreda: -10, trott: -8, exercis: 5 };

// ── Förbandstyper i kolonnskala: samma tal som grundtypen, men eget namn, pris och i några fall egen räckvidd ──
function typ(id, bas, o) { var T = {}, B = FT.TYP[bas], k; for (k in B) T[k] = B[k]; for (k in o) T[k] = o[k]; T.id = id; T.bas = bas; T.kolonn = true; FT.TYP[id] = T; }
typ('kol_py', 'inf_py', { namn: 'Columna', kost: 24, text: 'Una columna de ataque entera: infantería en dos líneas, caballería y cohetes. Cada ataque es una batalla en pequeño.' });
typ('ryt_py', 'cav_py', { namn: 'Columna de caballería', mov: 5, kost: 26, text: 'Caballería en dos líneas, con infantería y cohetes detrás. Rápida, pero no puede con fosos ni trincheras.' });
typ('div_br', 'inf_br', { namn: 'División', kost: 26, text: 'Infantería brasileña con fusiles rayados, a menudo con una batería y una reserva detrás de la línea.' });
typ('div_ar', 'inf_ar', { namn: 'Cuerpo', kost: 24, text: 'Infantería de línea y Guardia Nacional argentinas.' });
typ('div_uy', 'inf_uy', { namn: 'Vanguardia', kost: 26, text: 'Los veteranos de Flores, al frente del campamento.' });
typ('ryt_br', 'cav_br', { namn: 'Caballería', mov: 5, kost: 22, text: 'Caballería brasileña. Muchos pelean a pie por falta de caballos.' });
typ('ryt_ar', 'cav_ar', { namn: 'Caballería', mov: 5, kost: 20, text: 'Caballería correntina en el ala derecha.' });
typ('bat_br', 'art_br', { namn: 'Artillería', mov: 0, rng: 2, kost: 34, text: 'Cañones rayados que tiran a dos casillas y apoyan a los vecinos. No se mueven de donde están.' });

function kl(p) { return p.T.kl; }
function summa(u) { var n = 0; u.delar.forEach(function (p) { n += Math.max(0, p.str); }); return n; }
function summa0(u) { var n = 0; u.delar.forEach(function (p) { n += p.str0; }); return n; }
function strider(u) { return u.delar.some(function (p, i) { return p.str > 0 && (kl(p) !== 'art' || (i === 0 && !p.T.raket)); }); }
// Kolonnens styrka på kartans skala, uträknad ur delarna
function synk(u) { u.str = strider(u) ? Math.max(1, Math.round(10 * summa(u) / summa0(u))) : 0; u._agg = u.str; }
// Har de vanliga reglerna ändrat kolonnens styrka (förstärkning, en trupp som inte ger vika)? Då följer delarna efter.
function jamka(u) {
  if (!u.delar || u.str === u._agg || !u.alive) return;
  var d = Math.round((u.str - u._agg) * summa0(u) / 10), i, p, x;
  for (i = 0; i < u.delar.length && d > 0; i++) { p = u.delar[i]; x = Math.min(p.str0 - p.str, d); if (x > 0) { p.str += x; d -= x; } }
  var kvar = u.delar.filter(function (q, j) { return q.str > 0 && (kl(q) !== 'art' || (j === 0 && !q.T.raket)); })[0];      // en del som strider ska finnas kvar: kartans regler har låtit kolonnen leva
  for (i = 0; i < u.delar.length && d < 0; i++) { p = u.delar[i]; x = Math.min(Math.max(0, p.str - (p === kvar ? 1 : 0)), -d); if (x > 0) { p.str -= x; d += x; } }
  synk(u);
}
Kol.synk = synk;
Kol.delar = function (u) { if (!u.delar) return null; jamka(u); return u.delar; };
Kol.summa = function (u) { return u.delar ? summa(u) : u.str; };
Kol.hitta = function (G, id) { var m = /^k(\d+)_(\d+)$/.exec(String(id)); if (!m) return null; var u = FT.enhet(G, +m[1]); return u && u.delar ? u.delar[+m[2]] : null; };
// Den del som går främst i ett anfall, och delarna som försvarar
// Den friskaste linjen går främst: av kolonnens eget slag (fotfolk i en fotkolonn, rytteri i en rytterikolonn) i första hand.
function starkast(d, slag) { var b = null; d.forEach(function (p) { if (p.str > 0 && kl(p) !== 'art' && (!slag || kl(p) === slag) && (!b || p.str > b.str)) b = p; }); return b; }
Kol.huvud = function (u) {
  var d = Kol.delar(u); if (kl(d[0]) === 'art' && !d[0].T.raket && d[0].str > 0) return null;      // ett batteri med sin täcktrupp stormar inte: det skjuter
  return starkast(d, kl(d[0]) === 'art' ? 'inf' : kl(d[0])) || starkast(d);
};
Kol.fram = function (u) {
  var d = Kol.delar(u); if (kl(d[0]) === 'art' && !d[0].T.raket && d[0].str > 0) return d[0];      // kanonerna står främst så länge de finns
  var b = starkast(d, kl(d[0]) === 'art' ? 'inf' : kl(d[0])) || starkast(d); if (b) return b;
  for (var i = 0; i < d.length; i++) if (d[i].str > 0) return d[i]; return null;
};
// En reserv som redan har satts in den här turen (p.insatt) står inte till buds en gång till: den som anfaller som nummer två möter en tunnare fiende.
Kol.forsv = function (u, nu) {
  var f = Kol.fram(u), ut = { fram: f, batt: null, res: null };
  u.delar.forEach(function (p) { if (p === f || p.str <= 0) return; if (kl(p) === 'art') { if (!ut.batt && !p.T.raket) ut.batt = p; } else if (!ut.res && !(nu && p.insatt === nu)) ut.res = p; });
  return ut;
};

// ── Skal runt de vanliga reglerna ──
var strid0 = FT.strid, uppsk0 = FT.uppskatta, ny0 = FT.nyEnhet, fyll0 = FT.fyllPa;
FT.strid = function (G, A, D, o) { return A.delar && D.delar ? Kol.strid(G, A, D, o) : strid0(G, A, D, o); };
FT.uppskatta = function (G, A, D, n, o) { return A.delar && D.delar ? Kol.uppskatta(G, A, D, n, o) : uppsk0(G, A, D, n, o); };
FT.fyllPa = function (G, u) { var e = fyll0(G, u); if (u.delar) u.delar.forEach(function (p) { p.ammo = p.T.ammo; }); return e; };
FT.nyEnhet = function (G, s) {
  var u = ny0(G, s), o = s[4] || {}, spec = o.delar || (G.kolSpec && G.kolSpec[u.namn]);
  if (!spec) return u;
  G.kol = true; (G.kolSpec = G.kolSpec || {})[u.namn] = spec;
  var skala = u.str / 10;      // lätt nivå och fältsjukhuset ger en tunnare kolonn
  u.delar = spec.map(function (d, i) {
    var T = FT.TYP[d[0]]; if (!T) throw new Error('Tipo de unidad desconocido ' + d[0] + ' i ' + u.namn);
    return { id: 'k' + u.id + '_' + i, del: i, typ: d[0], T: T, nat: T.nat, sida: u.sida, namn: d[1], str: Math.max(i === 0 ? 1 : 0, Math.round(d[2] * skala)), str0: d[2], exp: u.exp, ammo: T.ammo, ent: 0, supp: 0, q: u.q, r: u.r, alive: true, fired: false, moved: false, face: u.face };
  });
  G.start[u.sida] += summa(u) - u.str; u.str0 = 10; synk(u);
  if (o.trott) u.trottTur = G.tur;      // kommer fram utmattad: slåss sämre den turen
  return u;
};

// ── Förstärkning i kolonnskala ──
// Ett slag i kolonner varar en dag. Det som kommer tillbaka är spridda led som samlas, inte nya bataljoner, så det går långsamt och
// aldrig hela vägen: högst två steg per tur (ett med fienden intill) och aldrig över sju av tio. Pjäser som har gått förlorade
// kommer inte tillbaka. Samma regel gäller datorn. Utan taket kunde en kolonn gå från 2 till 10 på en tur, och ett vunnet minislag
// var borta nästa tur.
Kol.FORST = { steg: 2, nara: 1, tak: 7 };
// Hur många steg går att samla nu (n), och hur många man i delarnas skala det är (d). Räknat så att plattan visar just det knappen lovar.
function samla(G, u) {
  jamka(u);
  var F = Kol.FORST, s0 = summa0(u), nu = summa(u), finns = 0, rad = Math.floor(G.prestige[u.sida] / (u.T.kost / 2));
  if (!u.alive || u.str >= F.tak) return { n: 0, d: 0 };
  u.delar.forEach(function (p) { if (kl(p) !== 'art') finns += p.str0 - Math.max(0, p.str); });
  for (var mal = Math.min(F.tak, u.str + (FT.fiendeIntill(G, u) ? F.nara : F.steg), u.str + rad); mal > u.str; mal--) {
    var d = Math.ceil((mal - 0.5) * s0 / 10) - nu;      // så många fattas för att kartans styrka ska bli mal
    if (d >= 1 && d <= finns && Math.round(10 * (nu + d) / s0) === mal) return { n: mal - u.str, d: d };
  }
  return { n: 0, d: 0 };
}
var antal0 = FT.forstarkAntal, forst0 = FT.forstark;
FT.forstarkAntal = function (G, u) { return u.delar ? samla(G, u).n : antal0(G, u); };
FT.forstark = function (G, u) {
  if (!u.delar) return forst0(G, u);
  var x = samla(G, u), pris = Math.ceil(x.n * u.T.kost / 2), kvar = x.d, tot = 0;
  if (x.n <= 0) { u.moved = u.fired = true; G.angra = null; return { t: 'forstark', id: u.id, n: 0, pris: 0 }; }
  var lista = u.delar.filter(function (p) { return kl(p) !== 'art' && Math.max(0, p.str) < p.str0; });
  lista.forEach(function (p) { p.str = Math.max(0, p.str); tot += p.str0 - p.str; });
  lista.forEach(function (p) { var a = Math.floor(x.d * (p.str0 - p.str) / tot); p._lucka = p.str0 - p.str - a; p.str += a; kvar -= a; });      // leden samlas där de fattas: varje del får sin andel
  while (kvar > 0) { var b = null; lista.forEach(function (p) { if (p._lucka > 0 && (!b || p._lucka > b._lucka)) b = p; }); if (!b) break; b.str++; b._lucka--; kvar--; }      // och resten går dit luckan är störst
  lista.forEach(function (p) { delete p._lucka; });
  G.prestige[u.sida] -= pris; u.exp = Math.round(u.exp * u.str / (u.str + x.n)); synk(u); u.moved = u.fired = true; G.angra = null;
  return { t: 'forstark', id: u.id, n: x.n, pris: pris };
};

// ── Slaget börjar: forskning, träning, gravar och förtruppens rapport. o: { forsk: { fortrupp, hinderritt }, traning: { karna: { skytte, … } } } ──
Kol.borja = function (G, o) {
  o = o || {}; G.kolForsk = o.forsk || {}; G.gravar = {};
  var gs = G.scen.gravar || {}, extra = gs.kanske || [];
  (gs.fasta || []).forEach(function (p) { G.gravar[p[0] + ',' + p[1]] = { kand: false }; });
  if (extra.length && G.rnd() < (gs.chans == null ? KONST.extraGrav : gs.chans)) { var x = extra[Math.floor(G.rnd() * extra.length)]; G.gravar[x[0] + ',' + x[1]] = { kand: false }; }
  G.enh.forEach(function (u) { if (u.delar) Kol.trana(u, o.traning && u.karna ? o.traning[u.karna] : null); });
  G.rapport = G.kolForsk.fortrupp ? Kol.spana(G) : null;
  return G;
};
Kol.steg = function (tr) { var n = 0; Kol.OMRADEN.forEach(function (k) { n += (tr && tr[k]) || 0; }); return n; };
Kol.kanTrana = function (tr, k) { return Kol.steg(tr) < Kol.TAK && ((tr && tr[k]) || 0) < Kol.MAX; };
Kol.trana = function (u, tr) {
  u.tr = {}; Kol.OMRADEN.forEach(function (k) { u.tr[k] = Math.min(Kol.MAX, (tr && tr[k]) || 0); });
  if (u.tr.fysik >= 2 && !u.T.egen) { var T = {}, k; for (k in u.T) T[k] = u.T[k]; T.mov = u.T.mov + 1; T.egen = true; u.T = T; }      // andra steget i fysik: en ruta längre på kartan
};
// Förtruppen: vad den såg före gryningen. Ibland blir några tagna, och då är rapporten tunnare.
Kol.spana = function (G) {
  var rnd = G.rnd, R = { tagna: rnd() < KONST.tagna, gravar: [], sedda: [], kanda: 0 }, k, p;
  for (k in G.gravar) { p = k.split(','); if (!R.tagna) G.gravar[k].kand = true; R.gravar.push({ q: +p[0], r: +p[1], saker: !R.tagna }); }
  if (R.tagna) ((G.scen.gravar || {}).kanske || []).forEach(function (c) { if (!G.gravar[c[0] + ',' + c[1]] && R.gravar.length < 3) R.gravar.push({ q: c[0], r: c[1], saker: false }); });
  var egna = FT.levande(G, G.spelare), fi = G.enh.filter(function (u) { return u.alive && u.sida !== G.spelare && u.delar; });
  function nar(u) { var b = 99; egna.forEach(function (e) { b = Math.min(b, FT.dist(u.q, u.r, e.q, e.r)); }); return b; }
  fi.sort(function (a, b) { return nar(a) - nar(b) || a.id - b.id; });
  fi.forEach(function (u, i) {
    if (R.tagna && i >= Math.ceil(fi.length / 2)) return;
    R.sedda.push({ id: u.id, q: u.q, r: u.r }); if (!R.tagna || i < 3) { u.kand = true; R.kanda++; }
  });
  return R;
};
Kol.grav = function (G, A, D) {
  var g = G.gravar && G.gravar[D.q + ',' + D.r]; if (!g) return null;
  var egen = A.sida === G.spelare;
  return { kand: !egen || !!g.kand, hopp: egen && !!(G.kolForsk && G.kolForsk.hinderritt), forsta: !G.hoppSett };
};

// Kan det, så vitt spelaren vet, ligga en grav framför den här fienden som ingen har sett? Ja, om marken är öppen, ingen har stått
// vid kanten, och antingen ingen förtrupp har varit ute eller förtruppen bara såg uppkastad jord. Anfallsplanen säger då att marken
// inte är spanad. Graven räknas inte in i utsikten: den är slagets överraskning, och förtruppen är sättet att slippa den.
Kol.gravMojlig = function (G, D) {
  var k = D.q + ',' + D.r, g = G.gravar && G.gravar[k], t = FT.terr(G, D.q, D.r);
  if ((g && g.kand) || (G.markSedd && G.markSedd[k]) || t.works || t.close || t.bog) return false;
  if (!G.rapport) return true;
  return G.rapport.gravar.some(function (x) { return x.q === D.q && x.r === D.r && !x.saker; });
};

// ── Anfallsplanen ──
function oppet(G, A, D) { var tA = FT.terr(G, A.q, A.r), tD = FT.terr(G, D.q, D.r); return !(tD.close || tD.works || tD.bog || tA.bog); }
// Vad varje del utom den främsta får göra. Ger [{ del, val: [roller] }]
Kol.roller = function (G, A, D) {
  var h = Kol.huvud(A), ut = [], op = oppet(G, A, D);
  if (!h) return ut;
  A.delar.forEach(function (p) {
    if (p === h || p.str <= 0) return;
    var val = kl(p) === 'art' ? (p.ammo > 0 ? ['eld', ''] : ['']) : kl(p) === 'inf' ? ['vag', 'reserv'] : (kl(h) === 'cav' ? ['vag'] : op ? ['flank'] : []).concat(['jakt']);
    ut.push({ del: p, val: val });
  });
  return ut;
};
// Andra kolonner som står intill målet och kan gå med
Kol.grannar = function (G, A, D) {
  return G.enh.filter(function (e) { return e !== A && e.alive && e.delar && e.sida === A.sida && FT.dist(e.q, e.r, D.q, D.r) === 1 && FT.kanAnfalla(G, e, D) && !!Kol.huvud(e); });
};
// Ett förslag till plan. Spelarens förslag är försiktigt (andra linjen i reserv), datorns sätter in allt.
Kol.plan0 = function (G, A, D, ai) {
  var g = Kol.grav(G, A, D), h = Kol.huvud(A), plan = { roller: {}, med: [] }, tagen = {};
  var vetGrav = g && g.kand && !g.hopp;
  Kol.roller(G, A, D).forEach(function (r) {
    var p = r.del, k = kl(p), v;
    if (k === 'art') v = r.val[0];
    else if (k === 'inf') v = ai && !tagen.vag ? 'vag' : 'reserv';
    else v = kl(h) === 'cav' ? (ai && !tagen.vag ? 'vag' : 'jakt') : (r.val.indexOf('flank') >= 0 && !vetGrav ? 'flank' : 'jakt');
    if (v && v !== 'eld' && tagen[v]) v = '';
    if (v) tagen[v] = 1; plan.roller[p.id] = v;
  });
  return plan;
};

// Delarna görs klara för strid: plats, erfarenhet, skans, och det som kolonnen har tränat
function rusta(G, u, anfaller) {
  var tr = u.tr || {}, fram = anfaller ? Kol.huvud(u) : Kol.fram(u);
  var m = KONST.exercis * (tr.exercis || 0) + (!anfaller && u.oreda === G.tur ? KONST.oreda : 0) + (anfaller && u.trottTur === G.tur ? KONST.trott : 0);
  u.delar.forEach(function (p) {
    p.q = u.q; p.r = u.r; p.exp = u.exp; p.ent = anfaller ? 0 : u.ent; p.sida = u.sida; p.alive = p.str > 0; p.fired = false;
    p.supp = p === fram ? Math.min(u.supp, p.str) : 0; if (p === fram) p.ammo = u.ammo;
    p.eplus = kl(p) === 'inf' ? (tr.skytte || 0) : 0; p.nplus = tr.narstrid || 0; p.mplus = m; p.uthallig = (tr.fysik || 0) >= 1;
  });
}
function klon(u) { var c = {}, k; for (k in u) c[k] = u[k]; c.delar = u.delar.map(function (p) { var q = {}; for (var j in p) q[j] = p[j]; return q; }); return c; }

// Det värsta som rimligen står bakom en linje som spelaren inte har sett bakom: en reserv, och kanoner om linjen är fotfolk.
// Används bara i utsikten (o.tank), och bygger bara på det som syns (vilket vapenslag som står främst), så att den inte röjer något.
Kol.TANKT = { res: 6, batt: 5, ryt: 5 };
function tankt(D, fram) {
  function ny(typ, str, i) {
    var T = FT.TYP[typ];
    return { id: 'x' + D.id + '_' + i, del: 90 + i, typ: typ, T: T, nat: T.nat, sida: D.sida, namn: '', str: str, str0: str, exp: fram.exp, ammo: T.ammo, ent: fram.ent, supp: 0, q: D.q, r: D.r,
      alive: true, fired: false, moved: false, face: fram.face, eplus: 0, nplus: 0, mplus: 0, uthallig: false };
  }
  function typ(slag, annars) { return FT.TYP[slag + '_' + fram.nat] ? slag + '_' + fram.nat : annars; }
  var k = kl(fram), N = Kol.TANKT;
  return { res: k === 'cav' ? ny(typ('cav', fram.typ), N.ryt, 0) : ny(typ('inf', 'inf_br'), N.res, 0), batt: k === 'inf' ? ny(typ('art', 'art_br'), N.batt, 1) : null };
}

/* Ett minislag. plan: { roller: { delens id: roll }, med: [grannkolonner] }.
   o.sim: räkna på kopior, så att ingenting ändras (utsikten). o.vet: räkna bara med det spelaren vet om fienden.
   o.tank: som o.vet, men med det värsta som rimligen står bakom en okänd linje (se tankt). */
Kol.ny = function (G, A, D, plan, o) {
  o = o || {}; plan = plan || Kol.plan0(G, A, D, A.sida !== G.spelare);
  jamka(A); jamka(D);
  var a0 = A, d0 = D; if (o.sim) { A = klon(A); D = klon(D); if (o.aq != null) { A.q = o.aq; A.r = o.ar; } }      // aq, ar: datorn räknar på ett anfall från en ruta den inte har gått till än
  rusta(G, A, true); rusta(G, D, false);
  var h = Kol.huvud(A), fd = Kol.forsv(D, G.tur + G.sida); if (!h || !fd.fram) return null;
  var egen = a0.sida === G.spelare, vetAllt = !egen || !!d0.kand, stod = [], eld = [], med = [];
  (plan.med || []).slice(0, 1).forEach(function (n0) {      // en grannkolonn går med: dess främsta del som andra våg (rytteri mot flanken), och raketerna förbereder
    var n = o.sim ? klon(n0) : n0; rusta(G, n, true); var nh = Kol.huvud(n); if (!nh) return;
    stod.push({ u: nh, roll: kl(nh) === 'cav' && kl(h) !== 'cav' ? 'flank' : 'vag' });
    n.delar.forEach(function (p) { if (kl(p) === 'art' && p.str > 0 && p.ammo > 0) eld.push(p); });
    med.push({ kol: n0, kopia: n, s0: summa(n) });
  });
  Kol.roller(G, A, D).forEach(function (r) {
    var v = plan.roller[r.del.id]; if (v == null || r.val.indexOf(v) < 0) v = r.val[r.val.length - 1];
    if (v === 'eld') eld.push(r.del); else if (v) stod.push({ u: r.del, roll: v });
  });
  var g = Kol.grav(G, a0, d0); if (g && o.vet && !g.kand) g = null;
  var okant = o.vet && !vetAllt, tk = okant && o.tank ? tankt(D, fd.fram) : null;
  var S = Dr.ny(G, h, fd.fram, { stod: stod, rnd: o.rnd, grav: g, kolA: a0, kolD: d0,
    fdel: { batt: tk ? tk.batt : okant ? null : fd.batt, res: tk ? tk.res : okant ? null : fd.res, battKand: vetAllt, resKand: vetAllt } });
  S.prep = []; S.kol = { A: A, D: D, plan: plan, eld: eld, med: med, sim: !!o.sim, a0: summa(A), d0: summa(D), vetAllt: vetAllt, fd: fd };
  var runt = 0; FT.nb(G, d0.q, d0.r).forEach(function (p) { var e = G.at[p[1] * G.W + p[0]]; if (e && e.alive && e.sida === d0.sida) runt++; });
  S.jaktRisk = Math.min(0.5, KONST.jaktRisk * runt + (fd.res && kl(fd.res) === 'cav' ? 0.2 : 0));
  return S;
};
// Förberedande eld ur kolonnens egna raketer och kanoner. De skjuter på batteriet om de vet att det finns ett, annars på linjen.
Kol.forbered = function (S) {
  var G = S.G, ut = [], K = S.kol, tA = FT.terr(G, K.A.q, K.A.r), tD = FT.terr(G, K.D.q, K.D.r);
  K.eld.forEach(function (b) {
    var T = K.vetAllt && K.fd.batt && K.fd.batt.str > 0 ? K.fd.batt : K.fd.fram; if (b.str <= 0 || b.ammo <= 0 || T.str <= 0) return;
    var v = FT._anfall(G, b, T, { d: 2, tX: tA, tY: tD }) - FT._forsvar(G, T, b, { d: 2, tY: tD, tX: tA });
    var x = FT._eld(Math.max(0, b.str - (b.supp || 0)), v, S.rnd, b.T.raket ? 19 : 18, b.T.raket ? 8 : 9), f = Math.min(x.f, T.str), s = Math.min(x.s, T.str - f);
    T.str -= f; T.supp = Math.min(T.str, (T.supp || 0) + s); b.ammo--; K.prepF = (K.prepF || 0) + f;
    Dr._logga(S, ut, { k: 'prep', u: b.id, mal: T.id, f: f, s: s, raket: !!b.T.raket, dod: false, efter: T.str, band: 0 });
  });
  return ut;
};
Kol.oppna = function (S) { return Dr.oppna(S); };

// För in minislaget i slaget. Ger händelsen som kartan visar.
Kol.verkstall = function (S) {
  var G = S.G, K = S.kol, A = S.kolA, D = S.kolD;
  if (!S.slut || S.infort || K.sim) return [];
  S.infort = true;
  if (S.slut.tom) { synk(A); synk(D); return []; }
  var h = S.an[0], fo = S.fo, fl0 = { py: G.forlust.py, al: G.forlust.al }, fd = K.fd, hallna = 0;
  S.an.forEach(function (p) { p.u.str = Math.max(0, p.u.str - p.F); if (p.roll === 'reserv' || p.roll === 'jakt') hallna++; });
  // försvararen: linjen, reserven som gick in, batteriet
  var linje = fo.F, r = S.fres;
  if (r && r.ihop) { var efter = fo.F - (fo.F0 || 0), rf = Math.min(r.str, Math.round(efter * r.str / Math.max(1, r.fore + r.str))); linje -= rf; r.u.str = Math.max(0, r.u.str - rf); }
  else if (r && r.F) r.u.str = Math.max(0, r.u.str - r.F);
  var over = Math.max(0, linje - fd.fram.str); fd.fram.str = Math.max(0, fd.fram.str - linje); if (over && r && r.u.str > 0) r.u.str = Math.max(0, r.u.str - over);
  if (S.batt) { var bf = S.batt.F + (S.slut.retratt && S.slut.kontakt && !S.batt.F ? Math.ceil(S.batt.str * KONST.overKanon) : 0); S.batt.u.str = Math.max(0, S.batt.u.str - bf); S.batt.u.supp = 0; S.tagnaKanoner = bf; }
  var a1 = strider(A) ? Math.max(1, Math.round(10 * summa(A) / summa0(A))) : 0, d1 = strider(D) ? Math.max(1, Math.round(10 * summa(D) / summa0(D))) : 0;
  var borta = fd.fram.str <= 0 && d1 > 0 && !(r && r.ihop && fo.str > 0);      // linjen är slagen men något står kvar: resten drar sig undan. Har reserven gått upp i linjen och håller den, står förbandet kvar
  if (a1 > A.str) A.str = a1; if (d1 > D.str) D.str = d1;
  var res = { fjarr: false, stod: S.fstod ? [S.fstod] : [], aF: A.str - a1, dF: D.str - d1, dS: 0, forst: 'S', seg: !!S.seg, svar: !!fo.skjutit, retratt: !!S.slut.retratt || borta, knip: !!h.knip,
    sparad: h.kl === 'inf' && !h.skjutit, narbild: true, kolonn: true };
  var ev = FT.verkstall(G, A, D, res, {});
  A._agg = a1; D._agg = d1; jamka(A); jamka(D);      // en trupp som inte ger vika förlorar ett steg till i de vanliga reglerna
  if (!D.alive) D.delar.forEach(function (p) { p.str = 0; });
  if (!A.alive) A.delar.forEach(function (p) { p.str = 0; });
  var realA = K.a0 - summa(A), realD = K.d0 - summa(D);
  ev.narbild = true; ev.extra = [];
  K.med.forEach(function (m) {      // grannkolonnen som gick med
    var n = m.kol, fore = n.str, f = m.s0 - summa(n); realA += f; synk(n);
    n.fired = true; if (n.T.stilla) n.moved = true; n.ammo = Math.max(0, n.ammo - 1); n.exp = Math.min(500, n.exp + 3 + 2 * res.dF);
    var x = { id: n.id, f: fore - n.str, roll: 'vag', efter: n.str }; if (n.str <= 0) { FT._doda(G, n); x.dod = true; } ev.extra.push(x);
  });
  G.forlust[A.sida] = fl0[A.sida] + realA; G.forlust[D.sida] = fl0[D.sida] + realD;
  if (S.fresIn && r) r.u.insatt = G.tur + G.sida;
  if (A.sida === G.spelare) D.kand = true;
  if (A.sida === G.spelare && S.vidKanten) (G.markSedd = G.markSedd || {})[ev.dq + ',' + ev.dr] = true;      // vi har stått vid deras ställning: marken framför den är känd
  if (S.gravSedd && G.gravar[ev.dq + ',' + ev.dr]) { if (A.sida === G.spelare) G.gravar[ev.dq + ',' + ev.dr].kand = true; if (S.grav && S.grav.hopp) G.hoppSett = true; }
  if (S.slut.vinner === 'd' && !hallna && A.alive) A.oreda = G.tur + (A.sida === G.forst ? 0 : 1);      // allt var insatt och anfallet slogs tillbaka: kolonnen är i oordning när motanfallet kommer
  ev.aEfter = A.str; ev.dEfter = D.str; ev.real = { a: realA, d: realD }; ev.kort = Kol.kort(S);
  if (ev.extra.length) FT.synfalt(G);
  return [ev];
};
// Minislaget i korthet, för den som inte såg det i närbild (fiendens drag berättas i ord): vad som hände och hur det slutade
Kol.kort = function (S) {
  var s = S.slut, L = S.logg || [];
  function har(k, f) { for (var i = 0; i < L.length; i++) if (L[i].k === k && (!f || f(L[i]))) return true; return false; }
  var jaktD = har('jakt', function (h) { return h.vem === 'd'; });
  return { slut: s.tom ? 'tom' : s.gerSig ? 'gersig' : s.utplanad ? 'upplost' : s.retratt ? 'vek' : s.avbrot ? 'brot' : 'holl', hand: !!s.kontakt,
    reserv: !!S.fresIn && !jaktD,      // försvararens reserv gick in i striden (eller tog emot den som kom runt flanken)
    grav: har('grav', function (h) { return !h.hopp; }),      // graven hejdade anfallaren
    jaktA: har('jakt', function (h) { return h.vem === 'a'; }), jaktD: jaktD };      // anfallarens rytteri förföljde, eller försvararens satte efter den som slogs tillbaka
};

// ── Datorns anfall, och eld på håll ──
Kol.strid = function (G, A, D, o) {
  o = o || {}; jamka(A); jamka(D);
  var d = FT.dist(o.aq == null ? A.q : o.aq, o.ar == null ? A.r : o.ar, D.q, D.r), h = Kol.huvud(A);
  if (d > 1 || !h || o.bakhall) {      // batteriet skjuter (på håll, eller intill utan att storma). Bakhåll räknas med de vanliga reglerna.
    rusta(G, A, true); rusta(G, D, false);
    var pa = d > 1 || !h ? A.delar.filter(function (p) { return kl(p) === 'art' && p.str > 0; })[0] : h, pd = Kol.fram(D);
    if (!pa || !pd) return strid0(G, A, D, o);
    var s0 = FT.strid_sim(G, pa, pd, G.rnd, o), fl0 = { py: G.forlust.py, al: G.forlust.al }, sa = summa(A), sd = summa(D);
    pa.str = Math.max(0, pa.str - s0.aF); pd.str = Math.max(0, pd.str - s0.dF);
    var a1 = strider(A) ? Math.max(1, Math.round(10 * summa(A) / summa0(A))) : 0, d1 = strider(D) ? Math.max(1, Math.round(10 * summa(D) / summa0(D))) : 0;
    if (a1 > A.str) A.str = a1; if (d1 > D.str) D.str = d1;
    var res = { fjarr: s0.fjarr, stod: s0.stod, aF: A.str - a1, dF: D.str - d1, dS: Math.min(s0.dS, d1), forst: s0.forst, seg: s0.seg, svar: s0.svar, retratt: s0.retratt, knip: s0.knip };
    var ra = sa - summa(A), rd = sd - summa(D), ev = FT.verkstall(G, A, D, res, o);
    A._agg = a1; D._agg = d1; jamka(A); jamka(D);
    if (!D.alive) { rd = sd; D.delar.forEach(function (p) { p.str = 0; }); } if (!A.alive) { ra = sa; A.delar.forEach(function (p) { p.str = 0; }); }
    G.forlust[A.sida] = fl0[A.sida] + ra; G.forlust[D.sida] = fl0[D.sida] + rd; ev.real = { a: ra, d: rd };
    return ev;
  }
  var S = Kol.ny(G, A, D, o.plan || null, {}); if (!S) return strid0(G, A, D, o);
  Kol.forbered(S); Kol.oppna(S); Dr.auto(S, o.pol || 'standard');
  var ev2 = Kol.verkstall(S); Kol._senast = S;
  return ev2[ev2.length - 1];
};
// Vad väntar om kolonnen anfaller? Räknar på kopior, och för spelaren bara med det som är känt om fienden.
// o.tank: räkna i stället med det värsta som rimligen står bakom en okänd linje. o.sant: räkna med det som verkligen står där (proven).
Kol.utsikt = function (G, A, D, plan, n, o) {
  n = n || 30; o = o || {}; var s = { aF: 0, dF: 0, viker: 0, avslag: 0, dS: 0, dod: 0, adod: 0 }, egen = A.sida === G.spelare;
  var rnd = o.fro == null ? G.prnd : FT.rng(o.fro), va = [], vd = [];      // fro: eget frö, så att samma plan ger samma tal varje gång den visas
  for (var i = 0; i < n; i++) {
    var S = Kol.ny(G, A, D, plan, { sim: true, vet: egen && !o.sant, tank: !!o.tank, rnd: rnd, aq: o.aq, ar: o.ar }); if (!S) { s.a = [0, 0]; s.d = [0, 0]; return s; }
    var pre = Kol.forbered(S), pf = 0; pre.forEach(function (h) { pf += h.f; });
    Kol.oppna(S); Dr.auto(S, 'standard');
    var a = 0; if (S.an) S.an.forEach(function (p) { a += p.F; });
    var df = pf + (S.fo ? S.fo.F : 0) + (S.fres ? S.fres.F : 0); va.push(a); vd.push(df);
    s.aF += a; s.dF += df; if (S.slut && (S.slut.retratt || S.slut.utplanad)) s.viker++; else if (S.slut && S.slut.vinner === 'd') s.avslag++;
    if (S.fo && S.fo.str <= 0 && !S.fres) s.dod++; if (S.an && S.an[0].str <= 0) s.adod++;
  }
  for (var k in s) s[k] /= n;
  s.a = Dr.spann(va); s.d = Dr.spann(vd);      // spannet i hela tal: mellan vilka förluster det hamnar i åtta försök av tio
  return s;
};
Kol.uppskatta = function (G, A, D, n, o) {
  o = o || {}; jamka(A); jamka(D);
  var d = FT.dist(o.aq == null ? A.q : o.aq, o.ar == null ? A.r : o.ar, D.q, D.r), h = Kol.huvud(A);
  if (d > 1 || !h || o.bakhall) {
    var a = klon(A), b = klon(D); rusta(G, a, true); rusta(G, b, false);
    var pa = d > 1 || !h ? a.delar.filter(function (p) { return kl(p) === 'art' && p.str > 0; })[0] : h, pd = Kol.fram(b);
    return pa && pd ? uppsk0(G, pa, pd, n, o) : { aF: 0, dF: 0, dS: 0, dod: 0, adod: 0 };
  }
  return Kol.utsikt(G, A, D, null, Math.min(n, 24), o);
};

if (typeof module !== 'undefined' && module.exports) module.exports = Kol;
})(typeof window !== 'undefined' ? window : globalThis);
