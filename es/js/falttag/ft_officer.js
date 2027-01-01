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
  duarte: { id: 'duarte', kolonn: 'yatay', nod: 'order_yatay', namn: 'Mayor Pedro Duarte', kort: 'Duarte', man: 3200, kanoner: 0, strand: 'orilla occidental',
    halsning: 'A la orden.', halsningSv: 'Como usted ordene.',
    sinne: 'Prefiere avanzar a retroceder. Una orden de retirada la cumple, pero solo si es clara. Lo que no escribas lo decide él, y entonces elige el combate.',
    lage: 'Está junto al arroyo Yatay, en las afueras de Paso de los Libres, de espaldas al río Uruguay. Desde el sur viene Flores con unos 10 500 hombres y 32 cañones. Se lo espera el 17 de agosto.',
    trupp: ['3200 hombres: dos batallones de infantería y dos regimientos de caballería', 'Ningún cañón', 'Fusiles de chispa, lanzas y sables', 'Una decena de canoas en la orilla'],
    styrkor: ['Rápidos y resistentes en la marcha', 'Leales hasta la muerte', 'La caballería puede cubrir y demorar'],
    svagheter: ['Ningún cañón contra 32', 'Los fusiles alcanzan apenas un cuarto de lo que alcanzan los del enemigo', 'El río a la espalda: el que se queda no puede escapar'] },
  estigarribia: { id: 'estigarribia', kolonn: 'uruguaiana', nod: 'order_uruguaiana', namn: 'Teniente coronel Antonio Estigarribia', kort: 'Estigarribia', man: 7000, kanoner: 6, strand: 'orilla oriental',
    halsning: 'Se hará lo posible.', halsningSv: 'Se hará lo que sea posible.',
    sinne: 'Prudente y lento. Si no dices exactamente cuándo debe pasar algo, espera mejor tiempo, más comida y noticias más seguras. Si escribes «si es posible», descubre que no es posible.',
    lage: 'Entra en la ciudad de Uruguaiana, en la orilla brasileña. Los jinetes de Canabarro lo siguen a distancia, y cada día llegan más brasileños. Hay cañoneras en camino río arriba; se las espera hacia el 20 de agosto.',
    trupp: ['7000 hombres: cinco batallones de infantería y tres regimientos de caballería', 'Seis cañones livianos de ánima lisa', 'Fusiles de chispa', 'Comida para tres semanas, más si reúne ganado'],
    styrkor: ['La mayor de las dos columnas', 'Tiene cañones y una ciudad con muros de ladrillo', 'Todavía puede moverse libremente, unos días más'],
    svagheter: ['Si se queda en la ciudad, lo encierran y lo rinden por hambre', 'Cuando lleguen las cañoneras, el río queda cerrado', 'Si duda lo suficiente, el enemigo decide por él'] }
};
// Vad tidens vapen kunde och inte kunde
O.VAPEN = [
  ['Fusil de chispa (el de los nuestros)', 'Le acierta a un batallón a 80 o 100 metros. Dos o tres tiros por minuto. Falla con la lluvia.'],
  ['Fusil Minié (el del enemigo)', 'Rayado. Acierta a 300 o 400 metros. Quien avanza a campo abierto contra ellos recibe fuego durante cuatro veces más tiempo.'],
  ['Cañón de campaña de ánima lisa', 'La metralla barre todo dentro de los 300 metros. La bala rasa alcanza unos 1000 metros.'],
  ['Cañón rayado (el del enemigo)', 'Alcanza de dos a tres kilómetros y acierta donde apunta. Las trincheras de tierra lo aguantan; las filas al descubierto, no.'],
  ['Caballería con lanza', 'Peligrosa contra infantería desordenada o en marcha. Impotente contra un cuadro, una trinchera o la barranca de un arroyo.'],
  ['Cañonera', 'Domina el río hasta donde llegan sus cañones. Ninguna columna cruza un río bajo el fuego de una cañonera.'],
  ['Trinchera y barranca de arroyo', 'Una noche de palas duplica el valor de una tropa en la defensa. Los esteros en los flancos obligan al enemigo a venir de frente.'],
  ['La noche', 'Nadie ve una columna que parte en la oscuridad y deja las fogatas encendidas. Pero la marcha nocturna es lenta y cansa.']
];
O.MOJLIGT = { duarte: ['Quedarse a campo abierto y pelear', 'Atrincherarse detrás del arroyo, con los esteros en los flancos', 'Retirarse hacia el norte por el río, a Santo Tomé, donde cruzaron', 'Cruzar el río en las canoas y unirse a Estigarribia', 'Atacar a la vanguardia de Flores antes de que junte sus columnas'],
  estigarribia: ['Defender la ciudad de Uruguaiana', 'Fortificar la ciudad y reunir ganado para un sitio largo', 'Retirarse al norte, hacia São Borja, antes de que se cierre el cerco', 'Cruzar el río y unirse a Duarte antes de que lleguen las cañoneras', 'Atacar a Canabarro antes de que le lleguen los refuerzos'] };
// Färdiga order: enkla och tydliga, men ingen av dem är fullständig
O.FARDIGA = {
  duarte: [
    { id: 'sta', text: 'Quédese en Yatay y combata.', hjalp: 'Como en la historia.', plan: { hallning: 'sta' } },
    { id: 'grav', text: 'Atrinchérese detrás del arroyo y defienda la posición.', hjalp: 'Trincheras en vez de campo abierto.', plan: { hallning: 'grav' } },
    { id: 'vik', text: 'Retírese de inmediato hacia el norte por el río. No busque combate.', hjalp: 'Salvar la columna.', plan: { hallning: 'vik', nar: 'genast', kontakt: 'undvik' } },
    { id: 'forena', text: 'Cruce el río de inmediato y únase a Estigarribia.', hjalp: 'Una columna en lugar de dos.', plan: { hallning: 'forena', nar: 'genast' } }],
  estigarribia: [
    { id: 'sta', text: 'Entre en Uruguaiana y defienda la ciudad.', hjalp: 'Como en la historia.', plan: { hallning: 'sta' } },
    { id: 'grav', text: 'Fortifique Uruguaiana y reúna todo el ganado que pueda.', hjalp: 'Un sitio largo.', plan: { hallning: 'grav', forrad: true } },
    { id: 'vik', text: 'Retírese de inmediato hacia el norte, a São Borja. No busque combate.', hjalp: 'Salvar la columna.', plan: { hallning: 'vik', nar: 'genast', kontakt: 'undvik' } },
    { id: 'forena', text: 'Cruce el río de inmediato y únase a Duarte.', hjalp: 'Una columna en lugar de dos.', plan: { hallning: 'forena', nar: 'genast' } }]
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
var DATUM = function (d) { var dag = 2 + d; return dag <= 31 ? dag + ' de agosto' : (dag - 31) + ' de septiembre'; };
O.avgor = function (vemId, plan, flag, fro) {
  var V = O.VEM[vemId], p = {}, k, fyllt = [], dagar = [], r = rng(fro == null ? 1865 : fro), grad, slump = 0.88 + r() * 0.24;
  for (k in plan) p[k] = plan[k];
  flag = flag || {};
  var svag = (flag.urquiza ? 0.5 : 1) * (flag.blancos ? 0.55 : 1), hjalp = svag < 1;        // fienden är svagare om Urquizas ryttare ridit hem eller Paysandú håller
  function d(dag, text) { dagar.push({ dag: dag, datum: DATUM(dag), text: text }); }
  if (vemId === 'duarte') {
    // det han själv bestämmer
    if (!p.hallning) { p.hallning = 'sta'; fyllt.push('La orden no decía qué debía hacer. Se quedó y combatió.'); }
    if (p.villkor && (p.hallning === 'vik' || p.hallning === 'forena')) { p.hallning = 'sta'; fyllt.push('La orden lo dejó elegir. Consideró que la situación no exigía retirarse.'); }
    if ((p.hallning === 'vik' || p.hallning === 'forena') && !p.nar) { p.nar = 'vanta'; fyllt.push('La orden no decía cuándo. Esperó hasta ver al enemigo.'); }
    if (!p.kontakt && p.hallning !== 'sta' && p.hallning !== 'anfall') { p.kontakt = 'sla'; fyllt.push('La orden no decía nada de qué hacer si lo alcanzaban. Dio media vuelta y combatió.'); }
    var fi = 10500 * svag, egen = 3200;
    if (p.hallning === 'sta') {
      d(15, 'Flores ataca a campo abierto con 32 cañones. Duarte resiste con el río a la espalda.');
      var kv = egen * slump / fi;
      if (hjalp && kv > 0.5) { grad = 'seger'; d(15, 'El enemigo es la mitad de lo esperado' + (flag.urquiza ? ', porque los jinetes de Urquiza se volvieron a casa' : ', porque los blancos retienen a Flores en Paysandú') + '. El ataque se apaga, y al anochecer Duarte es dueño del campo.'); }
      else if (kv > 0.52) { grad = 'taktisk'; d(15, 'El enemigo es menos numeroso de lo esperado. La columna resiste hasta la noche y después se retira al norte con la mitad de sus fuerzas.'); }
      else { grad = 'nederlag'; d(15, 'A las cuatro horas la columna ya no existe. Los que no caen son empujados al río o hechos prisioneros.'); }
    } else if (p.hallning === 'grav') {
      var f = (p.spaning ? 2.15 : 1.8) * slump, kv2 = egen * f / fi;
      d(p.spaning ? 9 : 12, p.spaning ? 'Los exploradores ven a la vanguardia de Flores a dos días de marcha. Las palas trabajan día y noche detrás del arroyo.' : 'La columna se atrinchera detrás del arroyo Yatay, con los esteros en los flancos.');
      d(15, 'Flores ataca de frente a través del arroyo. Los cañones hacen menos daño contra los terraplenes que contra las filas al descubierto.');
      if (kv2 >= (hjalp ? 0.85 : 1.02)) { grad = kv2 >= 1.3 ? 'lysande' : 'seger'; d(15, 'Tres ataques son rechazados en la barranca. Al anochecer Flores se retira a esperar más cañones.'); }
      else if (kv2 >= 0.6 && (p.kontakt === 'undvik' || p.eftertrupp || p.nar === 'natt')) { grad = 'taktisk'; d(16, 'Las trincheras resisten hasta la noche. A oscuras, la columna deja la posición y marcha al norte. Perdió a uno de cada tres hombres.'); }
      else if (kv2 >= 0.6) { grad = 'nederlag'; d(16, 'Las trincheras resisten el primer día. Ninguna orden dice que pueda irse, así que Duarte se queda. A la mañana siguiente está rodeado.'); fyllt.push('La orden no decía nada de dejar las trincheras. Se quedó.'); }
      else { grad = 'nederlag'; d(15, 'Los terraplenes no alcanzan contra tres veces más hombres. Hacia la tarde Flores los atraviesa.'); }
    } else if (p.hallning === 'vik') {
      var poang = (p.nar === 'natt' ? 2 : p.nar === 'genast' ? 1.4 : 0) + (p.eftertrupp ? 1.2 : 0) + (p.spaning ? 0.6 : 0) + (p.list ? 0.5 : 0) + (p.kontakt === 'undvik' ? 0.8 : 0) + (slump - 1) * 3;
      if (p.nar === 'vanta') {
        d(14, 'Duarte parte recién cuando la vanguardia de Flores asoma en el horizonte. Es demasiado tarde.');
        d(15, 'Los jinetes enemigos alcanzan a la columna en campo abierto, en orden de marcha. Resulta peor que haberse quedado.'); grad = 'nederlag';
      } else {
        d(p.nar === 'natt' ? 3 : 2, p.nar === 'natt' ? 'La columna parte en la oscuridad' + (p.list ? ' y deja las fogatas encendidas' : '') + '. A la mañana, el campamento de Yatay está vacío.' : 'La columna parte y marcha al norte por la orilla del río.');
        if (poang >= 2.6) { grad = 'taktisk'; d(9, 'Los jinetes de Flores buscan durante cuatro días' + (p.eftertrupp ? ' y solo dan con la retaguardia, que se repliega paso a paso' : '') + '. La columna llega a Santo Tomé con sus 3000 hombres.'); }
        else if (poang >= 1.9) { grad = 'taktisk'; d(8, 'Los jinetes enemigos alcanzan a las últimas compañías' + (p.kontakt === 'undvik' ? '. Duarte no se deja arrastrar al combate' : '') + '. La columna escapa, pero deja atrás los bagajes y cuatrocientos hombres.'); }
        else { grad = 'nederlag'; d(7, p.kontakt === 'sla' ? 'Los jinetes enemigos alcanzan a la columna. Duarte da media vuelta y combate en campo abierto, sin cañones y sin trincheras.' : 'Sin retaguardia, los jinetes enemigos alcanzan a la columna en campo abierto.'); d(8, 'La columna en marcha es deshecha pedazo a pedazo. Pocos llegan a Santo Tomé.'); }
      }
    } else if (p.hallning === 'forena') {
      if (p.nar === 'vanta') { d(14, 'Duarte empieza a cruzar el río recién cuando aparece Flores. Con una decena de canoas alcanza a pasar a unos doscientos hombres.'); d(15, 'Al resto lo atrapan en la orilla, de espaldas al agua.'); grad = 'nederlag'; }
      else {
        var dygn = p.batar ? 4 : 7;
        d(2, p.batar ? 'Se reúnen todas las canoas y balsas de la orilla. El cruce empieza esa misma tarde.' : 'El cruce empieza con las diez canoas que hay. Va despacio.');
        d(2 + dygn, 'Pasó el último hombre. Duarte está en Uruguaiana con toda su columna, y Flores encuentra vacía la orilla de Yatay.');
        grad = 'taktisk';
        d(15, 'Dos columnas son ahora una, de diez mil hombres. Pero está metida en la misma ciudad, con el mismo río a la espalda.');
      }
    } else {  // anfall
      d(8, p.spaning ? 'Los exploradores encuentran a la vanguardia de Flores a dos días de marcha al sur, antes de que hayan llegado los argentinos.' : 'Duarte marcha al sur al encuentro de Flores. No sabe con certeza dónde está el enemigo.');
      var kv3 = egen * slump * (p.spaning ? 1.25 : 0.95) * (p.nar === 'natt' ? 1.2 : 1) / (4800 * svag);
      if (kv3 >= 1.02) { grad = 'seger'; d(10, 'El ataque llega al amanecer. La vanguardia queda deshecha antes de poner sus cañones en posición, y Flores se retira al sur para reagruparse.'); }
      else if (kv3 >= 0.72) { grad = 'taktisk'; d(10, 'El ataque se detiene bajo el fuego de los fusiles rayados. Duarte se retira en buen orden, y Flores lo sigue con más cautela que antes.'); }
      else { grad = 'nederlag'; d(10, 'La columna se mete de lleno contra 32 cañones. Lo que queda de ella es alcanzado en Yatay.'); }
    }
  } else {
    if (!p.hallning) { p.hallning = 'sta'; fyllt.push('La orden no decía qué debía hacer. Entró en la ciudad y se quedó allí.'); }
    if (p.villkor && p.hallning !== 'sta' && p.hallning !== 'grav') { p.hallning = 'sta'; fyllt.push('La orden lo dejó elegir. Consideró que no era posible.'); }
    if ((p.hallning === 'vik' || p.hallning === 'forena' || p.hallning === 'anfall') && !p.nar) { p.nar = 'vanta'; fyllt.push('La orden no decía cuándo. Esperó mejores noticias.'); }
    var fi2 = 17000 * svag, egen2 = 7000;
    if (p.hallning === 'sta' || p.hallning === 'grav') {
      var dagarMat = (p.forrad ? 55 : 34) + (hjalp ? 30 : 0), vall = p.hallning === 'grav' ? 2.0 : 1.7;
      d(3, 'Estigarribia entra en Uruguaiana' + (p.hallning === 'grav' ? ' y hace cavar fosos alrededor de toda la ciudad' : '') + (p.forrad ? '. Los jinetes arrean todo el ganado que encuentran' : '') + '.');
      d(19, 'Las cañoneras suben por el río. El camino a la otra orilla queda cerrado.');
      if (egen2 * vall * slump >= fi2 * 0.98 && dagarMat > 47) { grad = 'seger'; d(40, 'Los sitiadores son muy pocos para asaltar los terraplenes, y la comida dura más que su paciencia. A fines de septiembre levantan el sitio.'); }
      else if (dagarMat > 47) { grad = 'nederlag'; d(47, 'El ganado alcanza más de lo esperado, pero no llega ningún socorro. El 18 de septiembre Estigarribia se rinde, con el emperador del Brasil como espectador.'); }
      else { grad = 'nederlag'; d(40, 'Se acabó la comida. Los soldados se comen los caballos y después sus correas de cuero.'); d(47, 'El 18 de septiembre Estigarribia se rinde sin combatir, como en la historia.'); }
    } else if (p.hallning === 'vik') {
      if (p.nar === 'vanta') { d(10, 'Estigarribia espera noticias más seguras. Cada día los jinetes de Canabarro son más.'); d(19, 'Cuando al fin quiere irse, el cerco está cerrado y las cañoneras ya llegaron.'); d(47, 'El 18 de septiembre se rinde, como en la historia.'); grad = 'nederlag'; }
      else {
        var pg = (p.nar === 'natt' ? 1.6 : 1.2) + (p.eftertrupp ? 1.1 : 0) + (p.spaning ? 0.5 : 0) + (p.kontakt === 'undvik' ? 0.7 : 0) + (p.list ? 0.4 : 0) + (slump - 1) * 3;
        d(4, 'La columna deja Uruguaiana' + (p.nar === 'natt' ? ' en la oscuridad' : '') + ' y marcha al norte por la orilla del río, con los cañones en el centro.');
        if (pg >= 2.3) { grad = 'taktisk'; d(12, 'Canabarro la sigue, pero no se atreve a atacar seis cañones' + (p.eftertrupp ? ' detrás de una retaguardia despierta' : '') + '. La columna llega a São Borja con 7000 hombres y cruza a la orilla propia.'); }
        else if (pg >= 1.75) { grad = 'taktisk'; d(11, 'Los jinetes brasileños hostigan a la retaguardia todo el camino. La columna llega a São Borja, pero dos cañones y ochocientos hombres quedan en la llanura.'); }
        else { grad = 'nederlag'; d(9, 'La columna es alcanzada en Itaquí y obligada a volver a Uruguaiana. Allí se cierra el cerco.'); d(47, 'El 18 de septiembre Estigarribia se rinde.'); }
      }
    } else if (p.hallning === 'forena') {
      if (p.nar === 'vanta') { d(15, 'Estigarribia posterga el cruce. El 17 de agosto sus hombres ven el humo de Yatay en la otra orilla.'); d(19, 'Dos días después llegan las cañoneras, y desde entonces nadie cruza ese río.'); d(47, 'El 18 de septiembre se rinde.'); grad = 'nederlag'; }
      else {
        var dg = p.batar ? 7 : 11;
        d(3, p.batar ? 'Se reúnen todas las canoas, balsas y lanchones de la orilla. El cruce empieza de inmediato.' : 'El cruce empieza con los botes que hay. Los cañones son lo que más tarda.');
        if (3 + dg <= 13) { grad = 'seger'; d(3 + dg, 'Toda la columna está en la orilla occidental, con sus seis cañones. Cuando llega Flores, encuentra a diez mil hombres detrás del arroyo en lugar de tres mil.'); }
        else { grad = 'taktisk'; d(15, 'La mitad de la columna ya cruzó cuando Flores ataca en Yatay. Alcanza para cubrir la retirada al norte, pero no para vencer.'); }
      }
    } else {  // anfall
      if (p.nar === 'vanta') { d(12, 'Estigarribia espera el momento oportuno. No llega. Canabarro recibe refuerzos todos los días.'); d(47, 'El 18 de septiembre se rinde en Uruguaiana.'); grad = 'nederlag'; }
      else {
        var kv4 = egen2 * slump * (p.spaning ? 1.2 : 1) / (8000 * svag);
        d(5, 'Estigarribia se vuelve contra Canabarro, que está solo a un día de marcha al este.');
        if (kv4 >= 1.02) { grad = 'seger'; d(6, 'Canabarro nunca creyó que los paraguayos fueran a buscarlo a él. Sus jinetes se dispersan en todas direcciones, y el camino hacia Rio Grande queda abierto.'); }
        else if (kv4 >= 0.8) { grad = 'taktisk'; d(6, 'Canabarro se niega a combatir y se retira. La columna ganó una semana y campo libre, pero ninguna victoria.'); }
        else { grad = 'nederlag'; d(6, 'Canabarro atrae a la columna lejos por la llanura y le cierra el camino de vuelta.'); d(30, 'Sin comida y sin ciudad, Estigarribia se rinde a fines de agosto.'); }
      }
    }
  }
  var namn = vemId === 'duarte' ? 'La columna de Duarte' : 'La columna de Estigarribia';
  var rapport = [namn + ': ' + dagar.map(function (x) { return x.text; }).join(' ')];
  if (fyllt.length) rapport.push(fyllt.join(' '));
  return { grad: grad, plan: p, rapport: rapport, dagar: dagar, fyllt: fyllt };
};
// En mening om hur officeren uppfattade ordern (när ingen AI skriver svaret)
O.svar = function (vemId, plan) {
  var p = plan, t = [];
  var H = { sta: 'Me quedo y los recibo.', grav: 'Esta noche mando cavar.', vik: 'Me retiro hacia el norte.', forena: 'Cruzo el río.', anfall: 'Salgo a su encuentro.' };
  if (!p.hallning) return vemId === 'duarte' ? 'La orden no dice qué debo hacer. Entonces hago lo que hace un soldado: me quedo y peleo.' : 'La orden no dice qué debo hacer. Entro en la ciudad y espero.';
  t.push(H[p.hallning]);
  if (p.hallning === 'vik' || p.hallning === 'forena' || p.hallning === 'anfall') t.push(p.nar === 'natt' ? 'Partimos en la oscuridad.' : p.nar === 'genast' ? 'Partimos de inmediato.' : vemId === 'duarte' ? 'Cuándo, que me lo muestre el enemigo.' : 'Cuando sea el momento.');
  if (p.villkor) t.push(vemId === 'duarte' ? 'Usted escribe «si es posible». Entonces lo decido yo.' : 'Usted escribe «si es posible». Voy a estudiar el asunto con cuidado.');
  if (p.eftertrupp) t.push('La caballería va al final.'); if (p.spaning) t.push('Los exploradores salen esta noche.');
  if (p.kontakt === 'undvik') t.push(vemId === 'duarte' ? 'Sin combate, si usted lo dice. Me cuesta.' : 'Sin combate. Eso me conviene.');
  if (p.batar) t.push('Que se reúnan todas las canoas de la orilla.'); if (p.forrad) t.push('Se arrea el ganado.');
  return t.join(' ');
};
if (typeof module !== 'undefined' && module.exports) module.exports = FT;
})(typeof window !== 'undefined' ? window : globalThis);
