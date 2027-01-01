/* Fälttåget – ordern till den andra kolonnen vid Uruguayfloden 1865 (ft_officer.js, ren logik).
   Spelaren leder den ena kolonnen själv. Den andra får en order i fritext eller en färdig order.
   Ordern tolkas till en plan (av en AI eller av nyckelord), officeren fyller i det som saknas
   efter sitt temperament, och en enkel dagssimulering avgör hur det gick. Kuriren berättar.

   O.tolka(text, vem)            → plan ur nyckelord (fungerar utan AI)
   O.planFran(json, vem)         → plan ur AI:ns JSON (kontrollerad)
   O.avgor(vem, plan, flag, fro) → { grad, rapport: [rader], dagar: [{ dag, text }], fyllt: [vad officeren själv bestämde] }
   Planen: { hallning: sta|grav|vik|forena|anfall, nar: genast|natt|vanta|null, eftertrupp, spaning,
             kontakt: sla|undvik|null, batar, forrad, villkor } */
(function (root) {
'use strict';
var FT = root.FT = root.FT || {}, O = FT.Officer = {};
function rng(a) { a = a >>> 0; return function () { a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

O.VEM = {
  duarte: { id: 'duarte', kolonn: 'yatay', nod: 'order_yatay', namn: 'Major Pedro Duarte', kort: 'Duarte', man: 3200, kanoner: 0, strand: 'western',
    halsning: 'A la orden.', halsningSv: 'As you command.',
    sinne: 'Would rather go forward than back. An order to retreat he obeys, but only if it is clear. What you do not write he decides himself, and then he chooses the fight.',
    lage: 'Stands at the Yatay stream outside Paso de los Libres with his back to the River Uruguay. From the south comes Flores with about 10,500 men and 32 guns. He is expected on 17 August.',
    trupp: ['3,200 men: two battalions of infantry and two regiments of cavalry', 'No guns', 'Flintlock muskets, lances and sabres', 'Some ten canoes at the bank'],
    styrkor: ['Fast and enduring on the march', 'Loyal unto death', 'The cavalry can screen and delay'],
    svagheter: ['No guns against 32', 'The muskets reach only a quarter as far as the enemy\'s rifles', 'The river at their back: whoever stays cannot get away'] },
  estigarribia: { id: 'estigarribia', kolonn: 'uruguaiana', nod: 'order_uruguaiana', namn: 'Lieutenant Colonel Antonio Estigarribia', kort: 'Estigarribia', man: 7000, kanoner: 6, strand: 'eastern',
    halsning: 'Se hará lo posible.', halsningSv: 'What is possible shall be done.',
    sinne: 'Cautious and slow. If you do not say exactly when something is to happen he waits for better weather, more food and surer news. If you write "if possible" he finds that it is not possible.',
    lage: 'Marches into the town of Uruguaiana on the Brazilian bank. Canabarro\'s horsemen follow him at a distance, and every day more Brazilians arrive. Gunboats are on their way up the river and are expected about 20 August.',
    trupp: ['7,000 men: five battalions of infantry and three regiments of cavalry', 'Six light smoothbore guns', 'Flintlock muskets', 'Food for three weeks, more if he gathers cattle'],
    styrkor: ['The larger of the two columns', 'Has guns and a town with walls of brick', 'Can still move freely, for a few days more'],
    svagheter: ['If he stays in the town he will be shut in and starved out', 'When the gunboats come the river is closed', 'If he hesitates long enough the enemy will make the decisions for him'] }
};
// Vad tidens vapen kunde och inte kunde
O.VAPEN = [
  ['Flintlock musket (your own)', 'Hits a battalion at 80 to 100 metres. Two to three shots a minute. Misfires in rain.'],
  ['Minié rifle (the enemy\'s)', 'Rifled. Hits at 300 to 400 metres. Whoever advances over open ground against them is under fire four times as long.'],
  ['Smoothbore field gun', 'Canister (shot) sweeps clean within 300 metres. Round shot reaches about 1,000 metres.'],
  ['Rifled gun (the enemy\'s)', 'Reaches two to three kilometres and hits what it aims at. Earthworks stand up to it, open ranks do not.'],
  ['Cavalry with lance', 'Dangerous against infantry in disorder or on the march. Helpless against a square, an entrenchment or a stream gully.'],
  ['Gunboat', 'Commands the river as far as the guns reach. No column crosses a river under a gunboat\'s fire.'],
  ['Entrenchment and stream gully', 'A night with spades doubles a force\'s value in defence. Marshes on the flanks force the enemy to come straight from the front.'],
  ['The night', 'Nobody sees a column that breaks camp in the dark and leaves the fires burning. But a night march goes slowly and is tiring.']
];
O.MOJLIGT = { duarte: ['Stand on open ground and fight', 'Dig in behind the stream, with the marshes on the flanks', 'Fall back north along the river towards Santo Tomé, where you crossed', 'Cross the river in the canoes and join Estigarribia', 'Attack Flores\'s vanguard before his columns have joined up'],
  estigarribia: ['Hold the town of Uruguaiana', 'Fortify the town and gather cattle for a long siege', 'Fall back north towards São Borja before the ring closes', 'Cross the river and join Duarte before the gunboats come', 'Attack Canabarro before the reinforcements reach him'] };
// Färdiga order: enkla och tydliga, men ingen av dem är fullständig
O.FARDIGA = {
  duarte: [
    { id: 'sta', text: 'Stand at Yatay and fight.', hjalp: 'As in history.', plan: { hallning: 'sta' } },
    { id: 'grav', text: 'Dig in behind the stream and hold the position.', hjalp: 'Entrenchments instead of open ground.', plan: { hallning: 'grav' } },
    { id: 'vik', text: 'Fall back north along the river at once. Do not seek battle.', hjalp: 'Save the column.', plan: { hallning: 'vik', nar: 'genast', kontakt: 'undvik' } },
    { id: 'forena', text: 'Cross the river at once and join Estigarribia.', hjalp: 'One column instead of two.', plan: { hallning: 'forena', nar: 'genast' } }],
  estigarribia: [
    { id: 'sta', text: 'Go into Uruguaiana and hold the town.', hjalp: 'As in history.', plan: { hallning: 'sta' } },
    { id: 'grav', text: 'Fortify Uruguaiana and gather all the cattle you can.', hjalp: 'A long siege.', plan: { hallning: 'grav', forrad: true } },
    { id: 'vik', text: 'Fall back north towards São Borja at once. Do not seek battle.', hjalp: 'Save the column.', plan: { hallning: 'vik', nar: 'genast', kontakt: 'undvik' } },
    { id: 'forena', text: 'Cross the river at once and join Duarte.', hjalp: 'One column instead of two.', plan: { hallning: 'forena', nar: 'genast' } }]
};

// ═════════ Tolka fritext med nyckelord ═════════
var HALLN = [
  ['forena', /g[åa] [öo]ver|korsa|f[öo]rena|sl[åa] ihop|[öo]ver floden|s[äa]tt [öo]ver|ansluta? (dig|er|sig)|g[åa] samman/],
  ['anfall', /anfall|angrip|g[åa] till attack|attackera|sl[åa] till mot|överraska fienden|[öo]verfall/],
  ['vik', /dra (dig|er|sig)|retir|norrut|bryt upp|marschera (bort|norr|tillbaka)|l[äa]mna (st[äa]llningen|staden|platsen|l[äa]gret)|undkom|undan|tillbaka mot|backa/],
  ['grav', /gr[äa]v|skans|bef[äa]st|f[öo]rskans|bakom b[äa]cken|v[äa]rn|barrikad|palissad/],
  ['sta', /st[åa] kvar|stanna|h[åa]ll (st[äa]llningen|staden|platsen|ut|st[åa]nd)|f[öo]rsvara|sl[åa]ss/]
];
function forst(t, re) { var m = re.exec(t); return m ? m.index : -1; }
// Samma sak på spanska, utan accenter
var HALLN_ES = [
  ['forena', /cruz(a|e|ar|en) .{0,14}rio|cruc(e|en)|unase|unirse|\bun(a|ase|irse|ete|anse) |reun(a|ase|irse|anse) con|junt(ese|arse|ate|ense) (con|a)|pas(e|ar|en) (al otro lado|el rio)/],
  ['anfall', /ataqu|atac|embist|asalt|sorprend|cargu?(e|en|ar) contra|lance(se|nse)/],
  ['vik', /retir|replieg|replegu|hacia el norte|al norte|march(e|en|ar) (al|hacia)|abandon|dej(e|en|ar) (la posicion|la ciudad|el lugar|el campamento)|retroced|escap|vuelv(a|an) (a|hacia)/],
  ['grav', /atrinch|trinchera|cav(e|en|ar)|fortifi|detras del arroyo|parapet|barricad|empalizada|fosos?/],
  ['sta', /qued(ese|ense|arse|ate)|permane|resist|defiend|defend|manten(ga|gan|er|gase) (la posicion|la ciudad|el lugar|firme)|sosten|combat|pele(e|en|ar)/]
];
function tolkaEs(text) {
  var t = ' ' + String(text || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ') + ' ', p = { hallning: null, nar: null, eftertrupp: false, spaning: false, kontakt: null, batar: false, forrad: false, villkor: false, list: false }, bast = 1e9;
  var undvik = /no (busque|busquen|acepte|acepten|presente|presenten|entre|entren en|entable|de|den) (el )?(combate|batalla|pelea)|evit(e|en|ar) .{0,8}(combat|batalla|pelea|enfrent)|sin (combatir|combate|pelear|batalla)|ningun combate|no (combata|combatan|pelee|peleen|ataque|ataquen|luche)|rehuy/.test(t);
  var u = t.replace(/no (busque|busquen|acepte|acepten|presente|presenten|entre|entren en|entable|de|den) (el )?(combate|batalla|pelea)|evit(e|en|ar) .{0,8}(combat\w*|batalla|pelea|enfrent\w*)|sin (combatir|combate|pelear|batalla)|ningun combate|no (combata|combatan|pelee|peleen|ataque|ataquen|luche)/g, ' ');
  HALLN_ES.forEach(function (h) { var i = forst(u, h[1]); if (i >= 0 && i < bast) { bast = i; p.hallning = h[0]; } });
  if (/atrinch|trinchera|cav(e|en|ar)|fortifi/.test(u) && p.hallning === 'sta') p.hallning = 'grav';
  if (/esta noche|de noche|por la noche|durante la noche|marcha nocturna|a oscuras|en la oscuridad|al oscurecer|cuando oscurezca|al anochecer|despues de la puesta|fogatas/.test(t)) p.nar = 'natt';
  else if (/de inmediato|inmediatamente|enseguida|ahora|hoy|ya mismo|\bya\b|sin demora|sin perder tiempo|cuanto antes|antes del amanecer|lo antes posible|esta (tarde|manana)|manana temprano/.test(t)) p.nar = 'genast';
  else if (/esper|aguard|cuando (el enemigo|llegue|vea|usted|flores|canabarro)|si el enemigo|primero cuando/.test(t)) p.nar = 'vanta';
  if (/si es posible|si puede|si se puede|si le parece|de ser posible|en lo posible|cuando (lo )?(considere|crea|estime|juzgue)|si la situacion|a su (juicio|criterio)|preferentemente|quizas?|tal vez|intent|trat(e|en) de/.test(t)) p.villkor = true;
  if (/fogatas|fuegos encendid|en silencio|sin ruido|sin ser vist|sin tambores|callad/.test(t)) p.list = true;
  p.eftertrupp = /retaguardia|cubr(a|an|ir|iendo) (la|su) (retirada|marcha|espalda)|caballeria (que |para )?(cubra|proteja|demore|al final|detras|atras|cierre)|la caballeria al final|demor(e|en|ar) al enemigo/.test(t);
  p.spaning = /explor|patrull|vigi[al]|reconoc|jinetes (hacia )?(adelante|al sur|afuera)|observ|ojos abiertos/.test(t);
  if (undvik) p.kontakt = 'undvik'; else if (/combat|pele(e|en|ar)|resist|hasta el (ultimo|final)|haga(n)? frente|de(n)? batalla/.test(t)) p.kontakt = 'sla';
  p.batar = /canoa|\bbotes?\b|balsa|lanchon|barcaz|embarcacion/.test(t);
  p.forrad = /ganado|viveres|provision|\bcarne\b|comida|alimento|vacas|\bmaiz\b|reses/.test(t);
  return p;
}
// Och på engelska
var HALLN_EN = [
  ['forena', /cross(es|ing)? (over|the river|to )|over the river|to the other (side|bank)|\bjoin\b|join (up|forces|him|them|with)|link up|unite|combine (with|forces)/],
  ['anfall', /attack|assault|strike (at|the)|fall (up)?on|charge|surprise the enemy|storm the/],
  ['vik', /withdraw|retreat|retire|fall back|pull (back|out)|northwards?|to the north|break camp|march (away|north|back|off)|leave (the |your )?(position|town|place|camp)|abandon|escape|get away|back towards/],
  ['grav', /\bdig\b|dig in|entrench|trench|fortif|earthworks?|behind the stream|barricade|palisade|breastwork|parapet/],
  ['sta', /\bstay\b|stand (fast|firm|your ground)|remain|hold (the |your )?(position|town|place|ground|line)|hold (out|on)|defend|fight/]
];
var UNDVIK_EN = /do(n't| not) (fight|give battle|accept battle|seek battle|offer battle|engage|attack)|avoid (all |any |a |an )?(battle|fight|fighting|combat|action|engagement)|no (battle|fight|fighting)|without (a |any )?(fight|fighting|battle)|refuse battle|decline battle|not to (fight|engage)/;
function tolkaEn(text) {
  var t = ' ' + String(text || '').toLowerCase().replace(/\u2019/g, "'").replace(/\s+/g, ' ') + ' ', p = { hallning: null, nar: null, eftertrupp: false, spaning: false, kontakt: null, batar: false, forrad: false, villkor: false, list: false }, bast = 1e9;
  var undvik = UNDVIK_EN.test(t), u = t.replace(new RegExp(UNDVIK_EN.source, 'g'), ' ');
  HALLN_EN.forEach(function (h) { var i = forst(u, h[1]); if (i >= 0 && i < bast) { bast = i; p.hallning = h[0]; } });
  if (/\bdig\b|dig in|entrench|trench|fortif/.test(u) && p.hallning === 'sta') p.hallning = 'grav';
  if (/tonight|by night|at night|during the night|under cover of (darkness|night)|night march|in the dark|after dark|when it (gets|grows) dark|at nightfall|after sunset|leave the (camp)?fires|fires burning/.test(t)) p.nar = 'natt';
  else if (/at once|immediately|straight ?away|right away|\bnow\b|today|without delay|before dawn|as soon as|this (evening|afternoon|morning)|already|shortly|within (a|a few|two|three) days?|tomorrow morning|first thing/.test(t)) p.nar = 'genast';
  else if (/\bwait|await|when (you|the enemy|flores|canabarro)|if the enemy|only when|not until|hold off/.test(t)) p.nar = 'vanta';
  if (/if possible|if you can|if need be|if necessary|when you (see|think|judge) fit|as you see fit|if the situation|at your (own )?discretion|if it can be done|preferably|perhaps|maybe|try to|attempt/.test(t)) p.villkor = true;
  if (/leave the (camp)?fires|fires burning|keep the fires|quietly|silently|in silence|unseen|without drums|no drums/.test(t)) p.list = true;
  p.eftertrupp = /rearguard|rear guard|cavalry (to |shall |will |must |should )?(cover|screen|protect|delay|last|behind|in the rear)|screen the|cover (the|your) (retreat|march|rear|back)|delay the enemy|horsemen last/.test(t);
  p.spaning = /scout|patrol|look-?outs?|reconn|riders? (out|south|ahead|forward)|horsemen (out|south|ahead|forward)|keep (your|an) eyes?|keep watch|observe|pickets?/.test(t);
  if (undvik) p.kontakt = 'undvik'; else if (/fight|give battle|resist|stand (fast|firm)|to the last|hold out/.test(t)) p.kontakt = 'sla';
  p.batar = /canoe|boat|raft|ferr(y|ies)|barge/.test(t);
  p.forrad = /cattle|stores|provisions?|supplies|\bmeat\b|food|victuals|maize|\bbeef\b/.test(t);
  return p;
}
O.tolka = function (text, vem) {
  var sprak = (typeof window === 'object' ? window : globalThis).SPRAK;
  if (sprak === 'es') return tolkaEs(text); if (sprak === 'en') return tolkaEn(text);
  var t = ' ' + String(text || '').toLowerCase().replace(/\s+/g, ' ') + ' ', p = { hallning: null, nar: null, eftertrupp: false, spaning: false, kontakt: null, batar: false, forrad: false, villkor: false, list: false }, bast = 1e9;
  HALLN.forEach(function (h) { var i = forst(t, h[1]); if (i >= 0 && i < bast) { bast = i; p.hallning = h[0]; } });
  // "slåss inte" och "undvik strid" är inte en order om att slåss
  var undvik = /sl[åa]ss inte|undvik (all )?strid|ingen strid|ta inte strid|s[öo]k inte strid|inl[åa]t (dig|er) inte|utan strid|undvik drabbning|v[äa]gra strid/.test(t);
  if (p.hallning === 'sta' && undvik && !/st[åa] kvar|stanna|h[åa]ll |f[öo]rsvara/.test(t)) p.hallning = 'vik';
  if (/gr[äa]v|skans|bef[äa]st|f[öo]rskans/.test(t) && p.hallning === 'sta') p.hallning = 'grav';
  if (/i natt|nattetid|under natten|p[åa] natten|om natten|nattmarsch|i m[öo]rk|n[äa]r det m[öo]rknar|efter solnedg|l[äa]mna eldarna|l[åa]t eldarna/.test(t)) p.nar = 'natt';
  else if (/genast|omedelbart|nu |i dag|idag|utan dr[öo]jsm[åa]l|f[öo]re gryning|s[åa] fort|i kv[äa]ll|redan|strax|inom (ett|n[åa]gra) dygn|i morgon bitti/.test(t)) p.nar = 'genast';
  else if (/v[äa]nta|avvakta|n[äa]r (du|ni|fienden)|om fienden|f[öo]rst n[äa]r/.test(t)) p.nar = 'vanta';
  if (/om m[öo]jligt|om du kan|om ni kan|vid behov|n[äa]r du finner|om l[äa]get|efter eget|om det g[åa]r|helst|kanske|f[öo]rs[öo]k/.test(t)) p.villkor = true;
  if (/l[äa]mna eldarna|l[åa]t eldarna|eldarna brinn|tyst|i tysthet|osedd|utan trummor/.test(t)) p.list = true;
  p.eftertrupp = /eftertrupp|bakre trupp|kavalleriet (som|i|ska|f[åa]r) (skydd|sk[äa]rm|t[äa]ck|efter|f[öo]rdr[öo]j|sist)|sk[äa]rma|t[äa]ck(a|er)? (retr[äa]tten|ryggen|marschen)|f[öo]rdr[öo]j|ryttarna sist|bakom er/.test(t);
  p.spaning = /spana|spanare|spaning|patrull|utkik|ryttare (ut|s[öo]derut|f[öo]rut)|rekogn|h[åa]ll [öo]gonen|bevaka/.test(t);
  if (undvik) p.kontakt = 'undvik'; else if (/sl[åa]ss|ta strid|st[åa] emot|h[åa]ll st[åa]nd|till sista/.test(t)) p.kontakt = 'sla';
  p.batar = /kanot|b[åa]t|flott|f[äa]rj/.test(t);
  p.forrad = /boskap|f[öo]rr[åa]d|proviant|k[öo]tt|samla (in )?mat|livsmedel|n[öo]tkreatur|majs/.test(t);
  return p;
};
var HALL = { sta: 1, grav: 1, vik: 1, forena: 1, anfall: 1 }, NAR = { genast: 1, natt: 1, vanta: 1 };
O.planFran = function (j) {
  j = j || {};
  function b(v) { return v === true || v === 'true' || v === 'ja'; }
  return { hallning: HALL[j.hallning] ? j.hallning : null, nar: NAR[j.nar] ? j.nar : null, eftertrupp: b(j.eftertrupp), spaning: b(j.spaning), kontakt: j.kontakt === 'sla' || j.kontakt === 'undvik' ? j.kontakt : null,
    batar: b(j.batar), forrad: b(j.forrad), villkor: b(j.villkor), list: b(j.list) };
};

// ═════════ Avgör ═════════
var DATUM = function (d) { var dag = 2 + d; return dag <= 31 ? dag + ' August' : (dag - 31) + ' September'; };
O.avgor = function (vemId, plan, flag, fro) {
  var V = O.VEM[vemId], p = {}, k, fyllt = [], dagar = [], r = rng(fro == null ? 1865 : fro), grad, slump = 0.88 + r() * 0.24;
  for (k in plan) p[k] = plan[k];
  flag = flag || {};
  var svag = (flag.urquiza ? 0.5 : 1) * (flag.blancos ? 0.55 : 1), hjalp = svag < 1;        // fienden är svagare om Urquizas ryttare ridit hem eller Paysandú håller
  function d(dag, text) { dagar.push({ dag: dag, datum: DATUM(dag), text: text }); }
  if (vemId === 'duarte') {
    // det han själv bestämmer
    if (!p.hallning) { p.hallning = 'sta'; fyllt.push('The order did not say what he was to do. He stayed and fought.'); }
    if (p.villkor && (p.hallning === 'vik' || p.hallning === 'forena')) { p.hallning = 'sta'; fyllt.push('The order let him choose. He found that the situation did not call for a retreat.'); }
    if ((p.hallning === 'vik' || p.hallning === 'forena') && !p.nar) { p.nar = 'vanta'; fyllt.push('The order did not say when. He waited until he saw the enemy.'); }
    if (!p.kontakt && p.hallning !== 'sta' && p.hallning !== 'anfall') { p.kontakt = 'sla'; fyllt.push('The order said nothing about what he was to do if he was caught up. He turned and fought.'); }
    var fi = 10500 * svag, egen = 3200;
    if (p.hallning === 'sta') {
      d(15, 'Flores attacks across open ground with 32 guns. Duarte stands with the river at his back.');
      var kv = egen * slump / fi;
      if (hjalp && kv > 0.5) { grad = 'seger'; d(15, 'The enemy is half as big as expected' + (flag.urquiza ? ', for Urquiza\'s horsemen have ridden home' : ', for the Blancos are tying Flores down at Paysandú') + '. The attack ebbs away, and at dusk Duarte holds the field.'); }
      else if (kv > 0.52) { grad = 'taktisk'; d(15, 'The enemy is fewer than expected. The column holds until dark and then falls back north with half its strength intact.'); }
      else { grad = 'nederlag'; d(15, 'After four hours the column is no more. Those who do not fall are driven out into the river or taken prisoner.'); }
    } else if (p.hallning === 'grav') {
      var f = (p.spaning ? 2.15 : 1.8) * slump, kv2 = egen * f / fi;
      d(p.spaning ? 9 : 12, p.spaning ? 'The scouts see Flores\'s vanguard two days\' march away. The spades work day and night behind the stream.' : 'The column digs in behind the Yatay stream, with the marshes on the flanks.');
      d(15, 'Flores attacks straight across the stream. The guns do less against earth ramparts than against open ranks.');
      if (kv2 >= (hjalp ? 0.85 : 1.02)) { grad = kv2 >= 1.3 ? 'lysande' : 'seger'; d(15, 'Three attacks are beaten back in the stream gully. At dusk Flores pulls back to wait for more guns.'); }
      else if (kv2 >= 0.6 && (p.kontakt === 'undvik' || p.eftertrupp || p.nar === 'natt')) { grad = 'taktisk'; d(16, 'The entrenchments hold until dark. During the night the column leaves the position and goes north. It has lost every third man.'); }
      else if (kv2 >= 0.6) { grad = 'nederlag'; d(16, 'The entrenchments hold the first day. No order says that he may leave, so Duarte stays. The next morning he is surrounded.'); fyllt.push('The order said nothing about leaving the entrenchments. He stayed.'); }
      else { grad = 'nederlag'; d(15, 'The ramparts are not enough against three times as many. Towards evening Flores breaks through.'); }
    } else if (p.hallning === 'vik') {
      var poang = (p.nar === 'natt' ? 2 : p.nar === 'genast' ? 1.4 : 0) + (p.eftertrupp ? 1.2 : 0) + (p.spaning ? 0.6 : 0) + (p.list ? 0.5 : 0) + (p.kontakt === 'undvik' ? 0.8 : 0) + (slump - 1) * 3;
      if (p.nar === 'vanta') {
        d(14, 'Duarte breaks camp only when Flores\'s vanguard appears on the horizon. It is too late.');
        d(15, 'The enemy\'s horsemen catch up with the column on the open plain, in marching order. It is worse than standing fast.'); grad = 'nederlag';
      } else {
        d(p.nar === 'natt' ? 3 : 2, p.nar === 'natt' ? 'The column breaks camp in the dark' + (p.list ? ' and leaves the fires burning' : '') + '. In the morning the camp at Yatay is empty.' : 'The column breaks camp and goes north along the river.');
        if (poang >= 2.6) { grad = 'taktisk'; d(9, 'Flores\'s horsemen search for four days' + (p.eftertrupp ? ' and come only upon the rearguard, which falls back step by step' : '') + '. The column reaches Santo Tomé with all its 3,000 men.'); }
        else if (poang >= 1.9) { grad = 'taktisk'; d(8, 'The enemy\'s horsemen catch up with the last companies' + (p.kontakt === 'undvik' ? '. Duarte does not let them draw him into a fight' : '') + '. The column gets away, but leaves the baggage train and four hundred men behind.'); }
        else { grad = 'nederlag'; d(7, p.kontakt === 'sla' ? 'The enemy\'s horsemen catch up with the column. Duarte turns and gives battle on the open plain, without guns and without entrenchments.' : 'Without a rearguard the enemy\'s horsemen catch up with the column on the open plain.'); d(8, 'The marching column is torn apart piece by piece. Few reach Santo Tomé.'); }
      }
    } else if (p.hallning === 'forena') {
      if (p.nar === 'vanta') { d(14, 'Duarte begins to cross the river only when Flores comes in sight. With some ten canoes he manages to get a couple of hundred men across.'); d(15, 'The rest are caught on the bank with their backs to the water.'); grad = 'nederlag'; }
      else {
        var dygn = p.batar ? 4 : 7;
        d(2, p.batar ? 'All canoes and rafts along the bank are gathered in. The crossing begins that same evening.' : 'The crossing begins with the ten canoes there are. It goes slowly.');
        d(2 + dygn, 'The last man is across. Duarte stands in Uruguaiana with his whole column, and Flores finds the bank at Yatay empty.');
        grad = 'taktisk';
        d(15, 'Two columns have become one, ten thousand strong. But now it sits in the same town, with the same river behind it.');
      }
    } else {  // anfall
      d(8, p.spaning ? 'The scouts find Flores\'s vanguard two days\' march to the south, before the Argentines have come up.' : 'Duarte goes south to meet Flores. He does not know for certain where the enemy stands.');
      var kv3 = egen * slump * (p.spaning ? 1.25 : 0.95) * (p.nar === 'natt' ? 1.2 : 1) / (4800 * svag);
      if (kv3 >= 1.02) { grad = 'seger'; d(10, 'The attack comes at dawn. The vanguard is bowled over before it has got its guns into position, and Flores falls back south to regroup.'); }
      else if (kv3 >= 0.72) { grad = 'taktisk'; d(10, 'The attack stalls in the fire of the rifled muskets. Duarte falls back in good order, and Flores follows more cautiously than before.'); }
      else { grad = 'nederlag'; d(10, 'The column walks straight into 32 guns. What is left of it is caught up at Yatay.'); }
    }
  } else {
    if (!p.hallning) { p.hallning = 'sta'; fyllt.push('The order did not say what he was to do. He went into the town and stayed there.'); }
    if (p.villkor && p.hallning !== 'sta' && p.hallning !== 'grav') { p.hallning = 'sta'; fyllt.push('The order let him choose. He found that it was not possible.'); }
    if ((p.hallning === 'vik' || p.hallning === 'forena' || p.hallning === 'anfall') && !p.nar) { p.nar = 'vanta'; fyllt.push('The order did not say when. He waited for better news.'); }
    var fi2 = 17000 * svag, egen2 = 7000;
    if (p.hallning === 'sta' || p.hallning === 'grav') {
      var dagarMat = (p.forrad ? 55 : 34) + (hjalp ? 30 : 0), vall = p.hallning === 'grav' ? 2.0 : 1.7;
      d(3, 'Estigarribia marches into Uruguaiana' + (p.hallning === 'grav' ? ' and has ditches dug round the whole town' : '') + (p.forrad ? '. The horsemen drive in all the cattle they find' : '') + '.');
      d(19, 'The gunboats come up the river. The way to the other bank is closed.');
      if (egen2 * vall * slump >= fi2 * 0.98 && dagarMat > 47) { grad = 'seger'; d(40, 'The besiegers are too few to storm the ramparts, and the food lasts longer than their patience. At the end of September they break camp.'); }
      else if (dagarMat > 47) { grad = 'nederlag'; d(47, 'The cattle last longer than expected, but no relief comes. On 18 September Estigarribia surrenders, with the Emperor of Brazil looking on.'); }
      else { grad = 'nederlag'; d(40, 'The food has run out. The soldiers eat the horses and then their leather straps.'); d(47, 'On 18 September Estigarribia surrenders without a fight, as in history.'); }
    } else if (p.hallning === 'vik') {
      if (p.nar === 'vanta') { d(10, 'Estigarribia waits for surer news. Every day Canabarro\'s horsemen grow in number.'); d(19, 'When at last he wants to go the ring is closed and the gunboats have arrived.'); d(47, 'On 18 September he surrenders, as in history.'); grad = 'nederlag'; }
      else {
        var pg = (p.nar === 'natt' ? 1.6 : 1.2) + (p.eftertrupp ? 1.1 : 0) + (p.spaning ? 0.5 : 0) + (p.kontakt === 'undvik' ? 0.7 : 0) + (p.list ? 0.4 : 0) + (slump - 1) * 3;
        d(4, 'The column leaves Uruguaiana' + (p.nar === 'natt' ? ' in the dark' : '') + ' and goes north along the river, with the guns in the middle.');
        if (pg >= 2.3) { grad = 'taktisk'; d(12, 'Canabarro follows but does not dare attack six guns' + (p.eftertrupp ? ' behind an alert rearguard' : '') + '. The column reaches São Borja with 7,000 men and crosses to its own side.'); }
        else if (pg >= 1.75) { grad = 'taktisk'; d(11, 'Brazilian horsemen tear at the rearguard all the way. The column reaches São Borja, but two guns and eight hundred men are left on the plain.'); }
        else { grad = 'nederlag'; d(9, 'The column is caught up at Itaquí and forced back into Uruguaiana. There the ring closes.'); d(47, 'On 18 September Estigarribia surrenders.'); }
      }
    } else if (p.hallning === 'forena') {
      if (p.nar === 'vanta') { d(15, 'Estigarribia puts off the crossing. On 17 August his men see the smoke from Yatay on the other bank.'); d(19, 'Two days later the gunboats come, and after that nobody crosses that river.'); d(47, 'On 18 September he surrenders.'); grad = 'nederlag'; }
      else {
        var dg = p.batar ? 7 : 11;
        d(3, p.batar ? 'Every canoe, raft and barge along the bank is gathered in. The crossing begins at once.' : 'The crossing begins with the boats there are. The guns take longest.');
        if (3 + dg <= 13) { grad = 'seger'; d(3 + dg, 'The whole column stands on the western bank, with its six guns. When Flores comes he meets ten thousand men behind the stream instead of three thousand.'); }
        else { grad = 'taktisk'; d(15, 'Half the column is across when Flores attacks at Yatay. It is enough to cover the retreat north, but not to win.'); }
      }
    } else {  // anfall
      if (p.nar === 'vanta') { d(12, 'Estigarribia waits for the right moment. It does not come. Canabarro gets reinforcements every day.'); d(47, 'On 18 September he surrenders in Uruguaiana.'); grad = 'nederlag'; }
      else {
        var kv4 = egen2 * slump * (p.spaning ? 1.2 : 1) / (8000 * svag);
        d(5, 'Estigarribia turns on Canabarro, who stands alone a day\'s march to the east.');
        if (kv4 >= 1.02) { grad = 'seger'; d(6, 'Canabarro never believed the Paraguayans would come to him. His horsemen scatter in every direction, and the road into Rio Grande lies open.'); }
        else if (kv4 >= 0.8) { grad = 'taktisk'; d(6, 'Canabarro refuses battle and pulls back. The column has won a week and a free field, but no victory.'); }
        else { grad = 'nederlag'; d(6, 'Canabarro lures the column far out on the plain and closes the way back.'); d(30, 'Without food and without a town Estigarribia surrenders at the end of August.'); }
      }
    }
  }
  var namn = vemId === 'duarte' ? 'Duarte\'s column' : 'Estigarribia\'s column';
  var rapport = [namn + ': ' + dagar.map(function (x) { return x.text; }).join(' ')];
  if (fyllt.length) rapport.push(fyllt.join(' '));
  return { grad: grad, plan: p, rapport: rapport, dagar: dagar, fyllt: fyllt };
};
// En mening om hur officeren uppfattade ordern (när ingen AI skriver svaret)
O.svar = function (vemId, plan) {
  var p = plan, t = [];
  var H = { sta: 'I stand fast and receive them.', grav: 'I shall have them dig tonight.', vik: 'I am falling back north.', forena: 'I am crossing the river.', anfall: 'I am going to meet them.' };
  if (!p.hallning) return vemId === 'duarte' ? 'The order does not say what I am to do. Then I do what a soldier does: I stand fast and fight.' : 'The order does not say what I am to do. I go into the town and wait.';
  t.push(H[p.hallning]);
  if (p.hallning === 'vik' || p.hallning === 'forena' || p.hallning === 'anfall') t.push(p.nar === 'natt' ? 'We break camp in the dark.' : p.nar === 'genast' ? 'We break camp at once.' : vemId === 'duarte' ? 'When, the enemy will have to show me.' : 'When the time is ripe.');
  if (p.villkor) t.push(vemId === 'duarte' ? 'You write "if possible". So I am to decide that myself.' : 'You write "if possible". I shall consider the matter carefully.');
  if (p.eftertrupp) t.push('The cavalry goes last.'); if (p.spaning) t.push('Scouts ride out this evening.');
  if (p.kontakt === 'undvik') t.push(vemId === 'duarte' ? 'No fighting, if you say so. It goes against the grain.' : 'No fighting. That suits me.');
  if (p.batar) t.push('Every canoe along the bank is to be gathered in.'); if (p.forrad) t.push('The cattle are being driven in.');
  return t.join(' ');
};
if (typeof module !== 'undefined' && module.exports) module.exports = FT;
})(typeof window !== 'undefined' ? window : globalThis);
