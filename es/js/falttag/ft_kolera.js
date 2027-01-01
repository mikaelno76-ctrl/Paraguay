/* Fälttåget – koleran i lägret, våren 1867 (ft_kolera.js). Ren logik utan skärm, går att
   köra i Node (test/kolera_test.js). Skärmen finns i ft_kolera_ui.js.

   En deckare där mördaren är vattnet. Lägret har fyra vattenplatser och tolv kompanier.
   En av platserna är förorenad, och det växlar från gång till gång vilken:
     B  tvättstenarna nedströms   – latrinen vid strandbrinken
     C  brunnen vid köket         – sjukhusets slaskgrop
     D  lagunen                   – latrinen vid lagunens kant
   Vadet uppströms (A) är alltid rent. Tre kompanier dricker av det dåliga vattnet. Ett fjärde
   hämtar där men kokar allt till maté och håller sig friskt, och ett av de sjuka kompanierna
   ligger långt bort och går dit ändå. Det är de två undantagen som löser gåtan.

   Varje dag har Capitana Gómez några frågor (K.fraga) och lägret två arbetslag (K.gor).
   K.natt räknar natten. Betyget är hur många som dör. */
(function (rot) {
'use strict';
var FT = rot.FT = rot.FT || {}, K = FT.Kolera = {};
function rng(a) { a = a >>> 0; return function () { a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
K.DAGAR = 10; K.STORLEK = 100; K.ARBETE = 2;
// Vattenplatserna. x, y i en karta som är 1000 × 1000.
K.PLATS = {
  A: { id: 'A', namn: 'El vado de arriba', kort: 'el vado de arriba', x: 300, y: 130, text: 'Agua clara y corriente, arriba del campamento. Para la mayoría es el lugar más lejano.' },
  B: { id: 'B', namn: 'Las piedras de lavar', kort: 'las piedras de lavar, arroyo abajo', x: 655, y: 560, text: 'Piedras planas donde el arroyo sale del campamento. Aquí se lava la ropa, y aquí se llenan los baldes.' },
  C: { id: 'C', namn: 'El pozo de la cocina', kort: 'el pozo de la cocina', x: 262, y: 612, text: 'Un pozo cavado, con torno, de tres brazas de hondo. Los cocineros sacan toda su agua de aquí.' },
  D: { id: 'D', namn: 'La laguna', kort: 'la laguna', x: 796, y: 272, text: 'Agua quieta con camalotes. Es lo más cercano para las compañías del este.' }
};
K.PLATSER = ['A', 'B', 'C', 'D'];
// Kompanierna: var de ligger, var de hämtar vatten och vart de går om platsen stängs.
var KOMP = [
  { id: 1, x: 105, y: 150, v: 'A', v2: 'C' }, { id: 2, x: 120, y: 330, v: 'A', v2: 'C' }, { id: 3, x: 480, y: 120, v: 'A', v2: 'D' },
  { id: 4, x: 560, y: 345, v: 'B', v2: 'D' }, { id: 5, x: 800, y: 470, v: 'B', v2: 'D' }, { id: 6, x: 520, y: 690, v: 'B', v2: 'C' },
  { id: 7, x: 420, y: 520, v: 'C', v2: 'B' }, { id: 8, x: 110, y: 720, v: 'C', v2: 'A' }, { id: 9, x: 330, y: 800, v: 'C', v2: 'B' },
  { id: 10, x: 660, y: 130, v: 'D', v2: 'A' }, { id: 11, x: 920, y: 420, v: 'D', v2: 'B' }, { id: 12, x: 700, y: 760, v: 'D', v2: 'B' }
];
// Den som går långt: ett kompani som ligger vid en annan plats men hämtar vid den dåliga
var LANGT = { B: [3, 9, 10], C: [2, 6, 1], D: [4, 3, 5] };
// Var boven ligger i varje fall, och var samma sak ligger annars (ofarligt)
K.ORSAK = { B: 'latrin1', C: 'sjukhus', D: 'latrin2' };
K.LAGE = {
  latrin1: { farlig: { x: 548, y: 452 }, ofarlig: { x: 232, y: 236 }, ny: { x: 462, y: 938 }, namn: 'La letrina del arroyo', namnOfarlig: 'La letrina del oeste' },
  latrin2: { farlig: { x: 752, y: 196 }, ofarlig: { x: 918, y: 612 }, ny: { x: 950, y: 925 }, namn: 'La letrina de la laguna', namnOfarlig: 'La letrina del este' },
  sjukhus: { farlig: { x: 196, y: 548 }, ofarlig: { x: 232, y: 452 }, ny: { x: 62, y: 520 }, namn: 'El hospital' }
};
// Var saken ligger just nu
K.var = function (G, sak) {
  var L = K.LAGE[sak], flyttad = sak === 'sjukhus' ? G.sjukhusFlyttat : G.latrin[sak === 'latrin1' ? 1 : 2];
  return flyttad ? L.ny : G.orsak === sak ? L.farlig : L.ofarlig;
};
K.sakText = function (G, sak) {
  var flyttad = sak === 'sjukhus' ? G.sjukhusFlyttat : G.latrin[sak === 'latrin1' ? 1 : 2], farlig = G.orsak === sak;
  if (sak === 'sjukhus') return flyttad ? 'El hospital está en tierra seca y al reparo, y el pozo de desagüe es nuevo.' : farlig ? 'La carpa está pegada al pozo, para que los enfermeros tengan el agua cerca. El desagüe queda unos pasos cuesta arriba.' : 'Las carpas están solas en una loma, a buena distancia del pozo y del arroyo.';
  if (flyttad) return 'Una fosa nueva entre los matorrales, lejos de toda agua. La vieja está tapada con cal.';
  if (sak === 'latrin1') return farlig ? 'La fosa está en la barranca, un poco arriba de las piedras de lavar. Cuando llueve, escurre hacia el arroyo.' : 'La fosa está entre los matorrales al oeste del arroyo, lejos del agua.';
  return farlig ? 'La fosa está entre los juncos al borde de la laguna. El suelo es blando, y el agua llega casi hasta arriba.' : 'La fosa está en tierra seca al este del campamento, lejos del arroyo y de la laguna.';
};
K.ORDNING = ['1.ª', '2.ª', '3.ª', '4.ª', '5.ª', '6.ª', '7.ª', '8.ª', '9.ª', '10.ª', '11.ª', '12.ª'];
K.kompNamn = function (id) { return K.ORDNING[id - 1] + ' compañía'; };
var SERG = ['Benítez', 'Caballero', 'Duré', 'Insfrán', 'Ortigoza', 'Samaniego', 'Vera', 'Zarza', 'Ayala', 'Giménez', 'Rolón', 'Aquino'];
var PRAT = ['La comida alcanza, pero es la misma todos los días: maíz y charque.', 'Hemos vuelto a cavar las zanjas alrededor de las carpas, así que aquí no se junta agua.', 'La mitad de la compañía son muchachos de Villarrica. Nunca habían salido de su casa.',
  'El sargento ya no nos deja ir descalzos a la letrina.', 'Por las noches cantamos. Mantiene el ánimo, dice el cabo.', 'Los caballos beben antes que nosotros por las mañanas. Siempre ha sido así.',
  'No nos han dado paja nueva desde marzo.', 'El cura estuvo ayer y rezó sobre las carpas.'];

// ═════════ Ett nytt utbrott ═════════
// tek: { hygien, kokt, karantan }. fall: 'B' | 'C' | 'D' (annars slumpat)
K.nytt = function (seed, tek, fall) {
  var r = rng(seed || 1), G = { seed: seed || 1, tek: { hygien: !!(tek && tek.hygien), kokt: !!(tek && tek.kokt), karantan: !!(tek && tek.karantan) }, dag: 1, slut: false, journal: [], hint: {}, logg: [], rena: 0 };
  G.kalla = fall || ['B', 'C', 'D'][Math.floor(r() * 3)]; G.orsak = K.ORSAK[G.kalla]; G.smitta = 1;
  var bas = KOMP.filter(function (k) { return k.v === G.kalla; }), mate = bas[Math.floor(r() * 3)].id, langt = LANGT[G.kalla][Math.floor(r() * 3)], prat = PRAT.slice(), namn = SERG.slice();
  function dra(a) { return a.splice(Math.floor(r() * a.length), 1)[0]; }
  G.komp = KOMP.map(function (k) {
    var c = { id: k.id, x: k.x, y: k.y, v: k.id === langt ? G.kalla : k.v, v2: k.id === langt ? k.v : k.v2, hem: k.v, mate: k.id === mate, langt: k.id === langt, frisk: K.STORLEK, sjuk: 0, dod: 0, nya: 0, fragad: false, serg: dra(namn), prat: dra(prat) };
    return c;
  });
  G.mate = mate; G.langt = langt;
  G.plats = {}; K.PLATSER.forEach(function (p) { G.plats[p] = { vakt: false, kokas: false, staende: false }; });
  G.latrin = { 1: false, 2: false }; G.sjukhusFlyttat = false; G.tjara = 0; G.flytt = 0; G.flyttat = false;
  // De första dagarna, innan någon förde bok
  // Det började i ett enda kompani. De andra som dricker samma vatten har bara sina första fall,
  // och 2:a kompaniet, där sjukvårdarna sover, har några som inte har med vattnet att göra.
  // Ett kompani till har ett par sjuka av en slump: allt som ser ut som kolera är inte vattnets fel.
  var forst = bas.filter(function (k) { return k.id !== mate; })[Math.floor(r() * 2)].id, ovriga = G.komp.filter(function (c) { return c.v !== G.kalla && c.id !== 2; }), slump = ovriga[Math.floor(r() * ovriga.length)].id;
  G.komp.forEach(function (c) {
    var n = 0, d = 0;
    if (c.id === forst) { n = 9 + Math.floor(r() * 4); d = 3; } else if (c.v === G.kalla && !c.mate) { n = 2 + Math.floor(r() * 2); d = 1; } else if (c.id === 2) n = 4; else if (c.id === slump) n = 2; else if (c.mate) n = r() < 0.5 ? 1 : 0;
    c.sjuk = n; c.dod = d; c.frisk -= n + d; c.nya = n;
  });
  G.forst = forst;
  G.fragor = K.fragorPerDag(G); G.arbete = K.ARBETE;
  not(G, 'gomez', 'Empezó en ' + K.kompNamn(forst) + '. Ahora hay más de veinte enfermos y cinco muertos, en varias compañías de distintos lados del campamento. He pedido permiso para llevar un libro con los que se enferman.');
  not(G, 'lakare', 'Es miasma, mal aire del estero. Enciendan barriles de brea a barlovento, que el humo se lo lleva.');
  hintar(G);
  return G;
};
function not(G, vem, text) { G.journal.push({ dag: G.dag, vem: vem, text: text }); }
K.fragorPerDag = function (G) { return G.tek.hygien ? 3 : 2; };
// Den dag Gómez själv har räknat ut det och skriver det rakt ut
K.sagtDag = function (G) { return G.tek.kokt ? 5 : 7; };
K.komp = function (G, id) { return G.komp[id - 1]; };
// Var hämtar kompaniet sitt vatten just nu? Vaktas platsen går de till nästa.
K.hamtar = function (G, c) {
  if (G.flyttat) return 'A';
  if (!G.plats[c.v].vakt) return c.v;
  if (!G.plats[c.v2].vakt) return c.v2;
  var b = null, bd = 1e9; K.PLATSER.forEach(function (p) { if (G.plats[p].vakt) return; var d = Math.hypot(K.PLATS[p].x - c.x, K.PLATS[p].y - c.y); if (d < bd) { bd = d; b = p; } });
  return b;      // null: alla platser vaktas, och då smyger de till den närmaste ändå
};
K.kokas = function (G, p) { return !!(p && (G.plats[p].kokas || G.plats[p].staende)); };
// Är källan oskadliggjord för gott (inte bara kokad i dag)?
K.oskadlig = function (G) { return G.flyttat || G.smitta <= 0.01 || G.plats[G.kalla].vakt || G.plats[G.kalla].staende; };
K.summa = function (G) { var s = { frisk: 0, sjuk: 0, dod: 0, nya: 0 }; G.komp.forEach(function (c) { s.frisk += c.frisk; s.sjuk += c.sjuk; s.dod += c.dod; s.nya += c.nya; }); s.alla = s.frisk + s.sjuk + s.dod; return s; };

// ═════════ Capitana Gómez frågar ═════════
K.kanFraga = function (G, id) { var c = K.komp(G, id); return !G.slut && !G.flytt && G.fragor > 0 && !c.fragad; };
K.svar = function (G, c) {
  var p = K.PLATS[c.v], t = 'Sacamos nuestra agua en ' + p.kort + '.';
  if (c.mate) t += ' Pero el sargento ' + c.serg + ' dice que el agua fría es para los caballos. Nosotros tomamos mate, bien caliente, mañana y tarde. Nada de tereré en su compañía.';
  else if (c.langt) t += ' Queda más lejos que ' + K.PLATS[c.hem].kort + ', pero ' + (c.v === 'C' ? 'el agua del pozo es la más fresca del campamento' : c.v === 'D' ? 'ahí no hay que hacer fila, y el agua está quieta y clara' : 'ahí uno aprovecha y lava la camisa') + '.';
  else if (c.id === 2 && !G.sjukhusFlyttat) t += ' Los enfermeros duermen con nosotros. Dos de ellos ya se enfermaron.';
  else if (c.prat) t += ' ' + c.prat;      // åtta repliker på tolv kompanier: resten säger bara var de hämtar vattnet
  return t;
};
K.fraga = function (G, id) {
  if (!K.kanFraga(G, id)) return null;
  var c = K.komp(G, id); c.fragad = true; G.fragor--; G.logg.push({ dag: G.dag, typ: 'fraga', id: id });
  return K.svar(G, c);
};
// Gómez bok: det hon vet om de utfrågade kompanierna, plats för plats
K.bok = function (G) {
  return K.PLATSER.map(function (p) { return { plats: p, komp: G.komp.filter(function (c) { return c.fragad && c.v === p; }).map(function (c) { return { id: c.id, sjuka: c.sjuk + c.dod, mate: c.mate }; }) }; });
};

// ═════════ Arbetslagen ═════════
K.ATGARD = {
  vakt: { namn: 'Poner guardias', kostar: 1, text: 'Nadie puede sacar agua aquí. Los que suelen hacerlo tendrán que ir a otro lugar.' },
  vaktbort: { namn: 'Retirar los guardias', kostar: 0, text: 'El lugar se abre de nuevo.' },
  koka: { namn: 'Hervir hoy el agua de aquí', kostar: 1, text: 'Una cuadrilla corta leña y hierve toda el agua que se saque aquí hoy.' },
  latrin: { namn: 'Cavar una letrina nueva más lejos', kostar: 1, text: 'La fosa vieja se tapa con cal y tierra.' },
  sjukhus: { namn: 'Mudar el hospital', kostar: 2, text: 'Las carpas, los enfermos y el desagüe se mudan a tierra seca y al reparo. Ocupa a las dos cuadrillas.' },
  tjara: { namn: 'Encender barriles de brea', kostar: 1, text: 'El consejo del cirujano mayor: el humo se llevará el mal aire.' },
  flytta: { namn: 'Mudar todo el campamento', kostar: 2, text: 'Todo el campamento se levanta y se arma en tierra nueva, río arriba. Tarda dos días, y los enfermos sufren con la mudanza.' }
};
K.kan = function (G, a, mal) {
  var A = K.ATGARD[a]; if (!A || G.slut || G.flytt) return false;
  if (G.arbete < A.kostar) return false;
  if (a === 'vakt') return !!G.plats[mal] && !G.plats[mal].vakt && !G.flyttat;
  if (a === 'vaktbort') return !!G.plats[mal] && G.plats[mal].vakt;
  if (a === 'koka') return !!G.plats[mal] && !G.plats[mal].kokas && !G.plats[mal].staende && !G.plats[mal].vakt && !G.flyttat;
  if (a === 'latrin') return (mal === 1 || mal === 2) && !G.latrin[mal] && !G.flyttat;
  if (a === 'sjukhus') return !G.sjukhusFlyttat && !G.flyttat;
  if (a === 'flytta') return !G.flyttat && G.arbete >= K.ARBETE;
  return true;
};
K.gor = function (G, a, mal) {
  if (!K.kan(G, a, mal)) return null;
  var A = K.ATGARD[a], t = ''; G.arbete -= A.kostar; G.logg.push({ dag: G.dag, typ: a, mal: mal });
  if (a === 'vakt') { G.plats[mal].vakt = true; G.plats[mal].kokas = false; t = 'Hay guardias con bayoneta en ' + K.PLATS[mal].kort + '. Los que suelen sacar agua ahí tendrán que ir a otro lugar.'; }
  else if (a === 'vaktbort') { G.plats[mal].vakt = false; t = 'Los guardias que vigilaban ' + K.PLATS[mal].kort + ' se retiran.'; }
  else if (a === 'koka') { if (G.tek.kokt) { G.plats[mal].staende = true; t = 'Se instalan ollas y filtros de arena en ' + K.PLATS[mal].kort + '. Desde ahora toda el agua que se saque ahí se hierve.'; } else { G.plats[mal].kokas = true; t = 'Toda el agua que sale de ahí ( ' + K.PLATS[mal].kort + ' ) se hierve hoy. Mañana harán falta más leña y otra cuadrilla.'; } }
  else if (a === 'latrin') { G.latrin[mal] = true; t = (G.orsak === 'latrin' + mal ? K.LAGE['latrin' + mal].namn : K.LAGE['latrin' + mal].namnOfarlig) + ' se tapa con cal, y se cava una nueva entre los matorrales, lejos del agua.'; }
  else if (a === 'sjukhus') { G.sjukhusFlyttat = true; t = 'El hospital se muda a tierra seca y al reparo, y el desagüe viejo se tapa.'; }
  else if (a === 'tjara') { G.tjara++; t = 'Los barriles de brea arden a barlovento. El humo pesa sobre las carpas, y el cirujano mayor está satisfecho.'; }
  else if (a === 'flytta') { G.flytt = 2; G.arbete = 0; G.fragor = 0; t = 'Sale la orden: se levanta el campamento. Tarda dos días pasar todo, y a todos, a tierra nueva río arriba.'; }
  return t;
};

// ═════════ Natten ═════════
function hintar(G) {
  var t = G.tek, d = G.dag, k = G.komp, sjuka = k.filter(function (c) { return c.v === G.kalla && !c.mate; }), m = K.komp(G, G.mate);
  if (!G.hint.h1 && d >= (t.hygien ? 2 : 4)) {
    // två grannar: ett sjukt kompani och ett friskt som ligger nära
    var par = null, bd = 1e9; sjuka.forEach(function (s) { k.forEach(function (f) { if (f.v === G.kalla || f.sjuk + f.dod > 3) return; var dd = Math.hypot(s.x - f.x, s.y - f.y); if (dd < bd) { bd = dd; par = [s, f]; } }); });
    if (par) { G.hint.h1 = true; not(G, 'gomez', 'Si fuera el aire, los vecinos se enfermarían al mismo tiempo. Pero ' + K.kompNamn(par[1].id) + ' está al alcance de la voz de ' + K.kompNamn(par[0].id) + ', respira el mismo aire y casi no tiene enfermos.'); }
  }
  if (!G.hint.h2 && d >= (t.kokt ? 3 : 5)) { G.hint.h2 = true; not(G, 'gomez', K.kompNamn(m.id).replace(/^./, function (x) { return x.toUpperCase(); }) + ' está sana, aunque saca su agua del mismo lugar que los más enfermos. Su sargento solo permite mate bien caliente. Esa agua ha hervido.'); }
  if (!G.hint.h3 && d >= K.sagtDag(G)) {
    var nya = 0, av = 0; k.forEach(function (c) { nya += c.nya; if (c.v === G.kalla || K.hamtar(G, c) === G.kalla) av += c.nya; });
    G.hint.h3 = true; not(G, 'gomez', 'Le he preguntado a cada enfermo nuevo de dónde saca su agua. ' + (nya > 0 ? av + ' de ' + nya : 'Casi todos los de') + ' responden lo mismo: ' + K.PLATS[G.kalla].kort + '. No es el aire. Es el agua.');
  }
}
K.natt = function (G) {
  if (G.slut) return null;
  var r = rng(G.seed * 7919 + G.dag * 104729), t = G.tek, rap = { dag: G.dag, nya: 0, doda: 0, friska: 0, rader: [] }, flyttar = G.flytt > 0;
  function ant(n, p) { var x = n * p * (0.7 + 0.6 * r()), h = Math.floor(x); return Math.min(n, h + (r() < x - h ? 1 : 0)); }
  // boven: en flyttad latrin eller ett flyttat sjukhus slutar förorena. Vattnet behöver en natt på sig att klarna.
  var borta = (G.orsak === 'latrin1' && G.latrin[1]) || (G.orsak === 'latrin2' && G.latrin[2]) || (G.orsak === 'sjukhus' && G.sjukhusFlyttat);
  if (borta) G.smitta = G.smitta > 0.5 ? 0.3 : 0;
  G.komp.forEach(function (c) {
    var p = K.hamtar(G, c), smyger = p == null; if (smyger) p = c.v;
    var e = 0; if (p === G.kalla && G.smitta > 0.01) e = 0.085 * G.smitta * (c.mate ? 0.05 : 1) * (K.kokas(G, p) ? 0.08 : 1);
    var sek = 0.0015 + 0.03 * c.sjuk / K.STORLEK; if (c.id === 2 && !G.sjukhusFlyttat && !G.flyttat) sek += 0.01;
    if (t.hygien) sek *= 0.7; if (t.karantan) sek *= 0.4;
    var d = (t.karantan ? 0.15 : 0.2) * (flyttar ? 1.5 : 1), dod = ant(c.sjuk, d), frisk = ant(c.sjuk - dod, 0.22), nya = ant(c.frisk, e + sek);
    c.sjuk += nya - dod - frisk; c.dod += dod; c.frisk += frisk - nya; c.nya = nya;
    rap.nya += nya; rap.doda += dod; rap.friska += frisk;
  });
  G.kokSist = K.kokas(G, G.kalla);
  K.PLATSER.forEach(function (p) { G.plats[p].kokas = false; });
  if (G.flytt > 0) { G.flytt--; if (G.flytt === 0) { G.flyttat = true; rap.rader.push('El campamento está en tierra nueva, río arriba. Toda el agua se saca ahora más arriba de las carpas viejas.'); } }
  if (G.tjara && G.dag === G.logg.filter(function (l) { return l.typ === 'tjara'; })[0].dag) not(G, 'gomez', 'Los barriles de brea ardieron toda la noche. Se enfermaron tantos como antes.');
  G.rena = K.oskadlig(G) ? G.rena + 1 : 0;
  G.dag++; G.fragor = G.flytt ? 0 : K.fragorPerDag(G); G.arbete = G.flytt ? 0 : K.ARBETE;
  var s = K.summa(G);
  // slut: tio dagar, eller två rena nätter och bara ett fåtal nya sjuka
  if (G.dag > K.DAGAR || (G.rena >= 2 && rap.nya <= 3)) { G.slut = true; K.ebba(G); }
  else hintar(G);
  rap.summa = s; G.senast = rap;
  return rap;
};
// När utbrottet är över: de som redan är sjuka dör eller blir friska. Är källan kvar fortsätter det en vecka till.
K.ebba = function (G) {
  var r = rng(G.seed * 31 + 5), kvar = !K.oskadlig(G) && !G.kokSist, t = G.tek;
  G.komp.forEach(function (c) {
    if (kvar && K.hamtar(G, c) === G.kalla && !c.mate) { var mer = Math.round(c.frisk * 0.3 * (0.8 + 0.4 * r())); c.frisk -= mer; c.sjuk += mer; }
    var dod = Math.round(c.sjuk * (t.karantan ? 0.38 : 0.47) * (0.85 + 0.3 * r())); c.dod += dod; c.frisk += c.sjuk - dod; c.sjuk = 0;
  });
};
K.GRANS = { lysande: 45, seger: 70, taktisk: 110 };      // högst så många döda
K.betyg = function (G) {
  var s = K.summa(G), d = s.dod, g = d <= K.GRANS.lysande ? 'lysande' : d <= K.GRANS.seger ? 'seger' : d <= K.GRANS.taktisk ? 'taktisk' : 'nederlag';
  // löst: spelaren har gett sig på rätt vatten (vakter, kokning eller boven själv), eller så har Gómez hunnit räkna ut det.
  // sjalv: spelaren gjorde det innan hon skrev det rakt ut.
  var mot = G.logg.filter(function (l) { return ((l.typ === 'vakt' || l.typ === 'koka') && l.mal === G.kalla) || (l.typ === 'latrin' && G.orsak === 'latrin' + l.mal) || (l.typ === 'sjukhus' && G.orsak === 'sjukhus'); });
  var hintDag = K.sagtDag(G);
  return { grad: g, doda: d, lever: s.alla - d, alla: s.alla, lost: mot.length > 0 || !!G.hint.h3, sjalv: mot.some(function (l) { return l.dag < hintDag; }), dag: mot.length ? mot[0].dag : null };
};
if (typeof module !== 'undefined' && module.exports) module.exports = K;
})(typeof window !== 'undefined' ? window : globalThis);
