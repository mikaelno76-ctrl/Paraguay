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
  duarte: { id: 'duarte', kolonn: 'yatay', nod: 'order_yatay', namn: 'Major Pedro Duarte', kort: 'Duarte', man: 3200, kanoner: 0, strand: 'västra',
    halsning: 'A la orden.', halsningSv: 'Som ni befaller.',
    sinne: 'Går hellre fram än tillbaka. En order om reträtt lyder han, men bara om den är tydlig. Det du inte skriver avgör han själv, och då väljer han striden.',
    lage: 'Står vid bäcken Yatay utanför Paso de los Libres med ryggen mot Uruguayfloden. Söderifrån kommer Flores med omkring 10 500 man och 32 kanoner. Han väntas den 17 augusti.',
    trupp: ['3 200 man: två bataljoner infanteri och två regementen kavalleri', 'Inga kanoner', 'Flintlåsmusköter, lansar och sablar', 'Ett tiotal kanoter vid stranden'],
    styrkor: ['Snabba och uthålliga på marsch', 'Lojala intill döden', 'Kavalleriet kan skärma av och fördröja'],
    svagheter: ['Inga kanoner mot 32', 'Musköterna når bara en fjärdedel så långt som fiendens gevär', 'Floden i ryggen: den som står kvar kan inte komma undan'] },
  estigarribia: { id: 'estigarribia', kolonn: 'uruguaiana', nod: 'order_uruguaiana', namn: 'Överstelöjtnant Antonio Estigarribia', kort: 'Estigarribia', man: 7000, kanoner: 6, strand: 'östra',
    halsning: 'Se hará lo posible.', halsningSv: 'Det som är möjligt ska göras.',
    sinne: 'Försiktig och långsam. Säger du inte exakt när något ska ske väntar han på bättre väder, mer mat och säkrare besked. Skriver du "om möjligt" finner han att det inte är möjligt.',
    lage: 'Går in i staden Uruguaiana på den brasilianska stranden. Canabarros ryttare följer honom på avstånd, och varje dag kommer fler brasilianer. Kanonbåtar är på väg uppför floden och väntas omkring den 20 augusti.',
    trupp: ['7 000 man: fem bataljoner infanteri och tre regementen kavalleri', 'Sex lätta slätborrade kanoner', 'Flintlåsmusköter', 'Mat för tre veckor, mer om han samlar boskap'],
    styrkor: ['Störst av de två kolonnerna', 'Har kanoner och en stad med murar av tegel', 'Kan ännu röra sig fritt, i några dagar till'],
    svagheter: ['Blir han kvar i staden stängs han in och svälts ut', 'När kanonbåtarna kommer är floden stängd', 'Tvekar han tillräckligt länge fattar fienden besluten åt honom'] }
};
// Vad tidens vapen kunde och inte kunde
O.VAPEN = [
  ['Flintlåsmusköt (era egna)', 'Träffar en bataljon på 80 till 100 meter. Två till tre skott i minuten. Klickar i regn.'],
  ['Miniégevär (fiendens)', 'Räfflat. Träffar på 300 till 400 meter. Den som går fram över öppen mark mot dem blir beskjuten fyra gånger så länge.'],
  ['Slätborrad fältkanon', 'Kartesch (hagel) sopar rent inom 300 meter. Rundkula når omkring 1 000 meter.'],
  ['Räfflad kanon (fiendens)', 'Når två till tre kilometer och träffar det den siktar på. Skansar av jord tål den, öppna led gör det inte.'],
  ['Kavalleri med lans', 'Farligt mot infanteri i oordning eller på marsch. Hjälplöst mot en fyrkant, en skans eller en bäckravin.'],
  ['Kanonbåt', 'Behärskar floden så långt kanonerna når. Ingen kolonn går över en flod under en kanonbåts eld.'],
  ['Skans och bäckravin', 'En natt med spadar fördubblar en trupps värde i försvar. Träsk på flankerna tvingar fienden att komma rakt framifrån.'],
  ['Natten', 'Ingen ser en kolonn som bryter upp i mörker och lämnar eldarna brinnande. Men en nattmarsch går långsamt och tröttar.']
];
O.MOJLIGT = { duarte: ['Stå kvar på öppen mark och slåss', 'Gräva ner sig bakom bäcken, med träsken på flankerna', 'Dra sig norrut längs floden mot Santo Tomé, där ni gick över', 'Gå över floden i kanoterna och förena sig med Estigarribia', 'Anfalla Flores förtrupp innan hans kolonner har slagit ihop sig'],
  estigarribia: ['Hålla staden Uruguaiana', 'Befästa staden och samla boskap för en lång belägring', 'Dra sig norrut mot São Borja innan ringen sluts', 'Gå över floden och förena sig med Duarte innan kanonbåtarna kommer', 'Anfalla Canabarro innan förstärkningarna når honom'] };
// Färdiga order: enkla och tydliga, men ingen av dem är fullständig
O.FARDIGA = {
  duarte: [
    { id: 'sta', text: 'Stå kvar vid Yatay och slåss.', hjalp: 'Som i historien.', plan: { hallning: 'sta' } },
    { id: 'grav', text: 'Gräv ner dig bakom bäcken och håll ställningen.', hjalp: 'Skansar i stället för öppen mark.', plan: { hallning: 'grav' } },
    { id: 'vik', text: 'Dra dig genast norrut längs floden. Sök inte strid.', hjalp: 'Rädda kolonnen.', plan: { hallning: 'vik', nar: 'genast', kontakt: 'undvik' } },
    { id: 'forena', text: 'Gå genast över floden och förena dig med Estigarribia.', hjalp: 'En kolonn i stället för två.', plan: { hallning: 'forena', nar: 'genast' } }],
  estigarribia: [
    { id: 'sta', text: 'Gå in i Uruguaiana och håll staden.', hjalp: 'Som i historien.', plan: { hallning: 'sta' } },
    { id: 'grav', text: 'Befäst Uruguaiana och samla all boskap du kan.', hjalp: 'En lång belägring.', plan: { hallning: 'grav', forrad: true } },
    { id: 'vik', text: 'Dra dig genast norrut mot São Borja. Sök inte strid.', hjalp: 'Rädda kolonnen.', plan: { hallning: 'vik', nar: 'genast', kontakt: 'undvik' } },
    { id: 'forena', text: 'Gå genast över floden och förena dig med Duarte.', hjalp: 'En kolonn i stället för två.', plan: { hallning: 'forena', nar: 'genast' } }]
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
var DATUM = function (d) { var dag = 2 + d; return dag <= 31 ? dag + ' augusti' : (dag - 31) + ' september'; };
O.avgor = function (vemId, plan, flag, fro) {
  var V = O.VEM[vemId], p = {}, k, fyllt = [], dagar = [], r = rng(fro == null ? 1865 : fro), grad, slump = 0.88 + r() * 0.24;
  for (k in plan) p[k] = plan[k];
  flag = flag || {};
  var svag = (flag.urquiza ? 0.5 : 1) * (flag.blancos ? 0.55 : 1), hjalp = svag < 1;        // fienden är svagare om Urquizas ryttare ridit hem eller Paysandú håller
  function d(dag, text) { dagar.push({ dag: dag, datum: DATUM(dag), text: text }); }
  if (vemId === 'duarte') {
    // det han själv bestämmer
    if (!p.hallning) { p.hallning = 'sta'; fyllt.push('Ordern sa inte vad han skulle göra. Han stannade och slogs.'); }
    if (p.villkor && (p.hallning === 'vik' || p.hallning === 'forena')) { p.hallning = 'sta'; fyllt.push('Ordern lät honom välja. Han fann att läget inte krävde reträtt.'); }
    if ((p.hallning === 'vik' || p.hallning === 'forena') && !p.nar) { p.nar = 'vanta'; fyllt.push('Ordern sa inte när. Han väntade tills han såg fienden.'); }
    if (!p.kontakt && p.hallning !== 'sta' && p.hallning !== 'anfall') { p.kontakt = 'sla'; fyllt.push('Ordern sa inget om vad han skulle göra om han blev upphunnen. Han vände och slogs.'); }
    var fi = 10500 * svag, egen = 3200;
    if (p.hallning === 'sta') {
      d(15, 'Flores går till anfall över öppen mark med 32 kanoner. Duarte står kvar med floden i ryggen.');
      var kv = egen * slump / fi;
      if (hjalp && kv > 0.5) { grad = 'seger'; d(15, 'Fienden är hälften så stor som väntat' + (flag.urquiza ? ', för Urquizas ryttare har ridit hem' : ', för Blancos binder Flores vid Paysandú') + '. Anfallet ebbar ut, och i skymningen håller Duarte fältet.'); }
      else if (kv > 0.52) { grad = 'taktisk'; d(15, 'Fienden är färre än väntat. Kolonnen håller till mörkret och drar sig sedan norrut med halva styrkan i behåll.'); }
      else { grad = 'nederlag'; d(15, 'Efter fyra timmar finns kolonnen inte mer. De som inte stupar drivs ut i floden eller tas till fånga.'); }
    } else if (p.hallning === 'grav') {
      var f = (p.spaning ? 2.15 : 1.8) * slump, kv2 = egen * f / fi;
      d(p.spaning ? 9 : 12, p.spaning ? 'Spanarna ser Flores förtrupp på två dagsmarschers håll. Spadarna går dag och natt bakom bäcken.' : 'Kolonnen gräver sig ner bakom bäcken Yatay, med träsken på flankerna.');
      d(15, 'Flores anfaller rakt över bäcken. Kanonerna gör mindre mot jordvallar än mot öppna led.');
      if (kv2 >= (hjalp ? 0.85 : 1.02)) { grad = kv2 >= 1.3 ? 'lysande' : 'seger'; d(15, 'Tre anfall slås tillbaka i bäckravinen. I skymningen drar sig Flores undan för att vänta på fler kanoner.'); }
      else if (kv2 >= 0.6 && (p.kontakt === 'undvik' || p.eftertrupp || p.nar === 'natt')) { grad = 'taktisk'; d(16, 'Skansarna håller till mörkret. Under natten lämnar kolonnen ställningen och går norrut. Den har förlorat var tredje man.'); }
      else if (kv2 >= 0.6) { grad = 'nederlag'; d(16, 'Skansarna håller den första dagen. Ingen order säger att han får gå, så Duarte står kvar. Nästa morgon är han kringränd.'); fyllt.push('Ordern sa inget om att lämna skansarna. Han stannade.'); }
      else { grad = 'nederlag'; d(15, 'Vallarna räcker inte mot tre gånger så många. Mot kvällen bryter Flores igenom.'); }
    } else if (p.hallning === 'vik') {
      var poang = (p.nar === 'natt' ? 2 : p.nar === 'genast' ? 1.4 : 0) + (p.eftertrupp ? 1.2 : 0) + (p.spaning ? 0.6 : 0) + (p.list ? 0.5 : 0) + (p.kontakt === 'undvik' ? 0.8 : 0) + (slump - 1) * 3;
      if (p.nar === 'vanta') {
        d(14, 'Duarte bryter upp först när Flores förtrupp syns vid horisonten. Det är för sent.');
        d(15, 'Fiendens ryttare hinner upp kolonnen på öppen slätt, i marschordning. Det blir värre än att stå kvar.'); grad = 'nederlag';
      } else {
        d(p.nar === 'natt' ? 3 : 2, p.nar === 'natt' ? 'Kolonnen bryter upp i mörkret' + (p.list ? ' och lämnar eldarna brinnande' : '') + '. På morgonen är lägret vid Yatay tomt.' : 'Kolonnen bryter upp och går norrut längs floden.');
        if (poang >= 2.6) { grad = 'taktisk'; d(9, 'Flores ryttare söker i fyra dagar' + (p.eftertrupp ? ' och stöter bara på eftertruppen, som drar sig undan steg för steg' : '') + '. Kolonnen når Santo Tomé med alla sina 3 000 man.'); }
        else if (poang >= 1.9) { grad = 'taktisk'; d(8, 'Fiendens ryttare hinner upp de sista kompanierna' + (p.kontakt === 'undvik' ? '. Duarte låter dem inte dra in honom i strid' : '') + '. Kolonnen kommer undan, men lämnar trossen och fyrahundra man efter sig.'); }
        else { grad = 'nederlag'; d(7, p.kontakt === 'sla' ? 'Fiendens ryttare hinner upp kolonnen. Duarte vänder och tar strid på öppen slätt, utan kanoner och utan skans.' : 'Utan eftertrupp hinner fiendens ryttare upp kolonnen på öppen slätt.'); d(8, 'Marschkolonnen rivs upp bit för bit. Få når Santo Tomé.'); }
      }
    } else if (p.hallning === 'forena') {
      if (p.nar === 'vanta') { d(14, 'Duarte börjar sätta över floden först när Flores syns. Med ett tiotal kanoter hinner han få över ett par hundra man.'); d(15, 'Resten fångas på stranden med ryggen mot vattnet.'); grad = 'nederlag'; }
      else {
        var dygn = p.batar ? 4 : 7;
        d(2, p.batar ? 'Alla kanoter och flottar längs stranden samlas in. Överfarten börjar samma kväll.' : 'Överfarten börjar med de tio kanoter som finns. Det går långsamt.');
        d(2 + dygn, 'Den siste mannen är över. Duarte står i Uruguaiana med hela sin kolonn, och Flores finner stranden vid Yatay tom.');
        grad = 'taktisk';
        d(15, 'Två kolonner har blivit en, tiotusen man stark. Men nu sitter den i samma stad, med samma flod bakom sig.');
      }
    } else {  // anfall
      d(8, p.spaning ? 'Spanarna hittar Flores förtrupp två dagsmarscher söderut, innan argentinarna har hunnit fram.' : 'Duarte går söderut för att möta Flores. Han vet inte säkert var fienden står.');
      var kv3 = egen * slump * (p.spaning ? 1.25 : 0.95) * (p.nar === 'natt' ? 1.2 : 1) / (4800 * svag);
      if (kv3 >= 1.02) { grad = 'seger'; d(10, 'Anfallet kommer i gryningen. Förtruppen kastas över ända innan den har fått sina kanoner i ställning, och Flores drar sig söderut för att samla sig.'); }
      else if (kv3 >= 0.72) { grad = 'taktisk'; d(10, 'Anfallet stannar i elden från de räfflade gevären. Duarte drar sig tillbaka i god ordning, och Flores följer försiktigare än förut.'); }
      else { grad = 'nederlag'; d(10, 'Kolonnen går rakt in i 32 kanoner. Det som blir kvar av den hinns upp vid Yatay.'); }
    }
  } else {
    if (!p.hallning) { p.hallning = 'sta'; fyllt.push('Ordern sa inte vad han skulle göra. Han gick in i staden och blev där.'); }
    if (p.villkor && p.hallning !== 'sta' && p.hallning !== 'grav') { p.hallning = 'sta'; fyllt.push('Ordern lät honom välja. Han fann att det inte var möjligt.'); }
    if ((p.hallning === 'vik' || p.hallning === 'forena' || p.hallning === 'anfall') && !p.nar) { p.nar = 'vanta'; fyllt.push('Ordern sa inte när. Han väntade på bättre besked.'); }
    var fi2 = 17000 * svag, egen2 = 7000;
    if (p.hallning === 'sta' || p.hallning === 'grav') {
      var dagarMat = (p.forrad ? 55 : 34) + (hjalp ? 30 : 0), vall = p.hallning === 'grav' ? 2.0 : 1.7;
      d(3, 'Estigarribia går in i Uruguaiana' + (p.hallning === 'grav' ? ' och låter gräva vallgravar runt hela staden' : '') + (p.forrad ? '. Ryttarna driver in all boskap de hittar' : '') + '.');
      d(19, 'Kanonbåtarna kommer uppför floden. Vägen till den andra stranden är stängd.');
      if (egen2 * vall * slump >= fi2 * 0.98 && dagarMat > 47) { grad = 'seger'; d(40, 'Belägrarna är för få för att storma vallarna, och maten räcker längre än deras tålamod. I slutet av september bryter de upp.'); }
      else if (dagarMat > 47) { grad = 'nederlag'; d(47, 'Boskapen räcker längre än väntat, men ingen undsättning kommer. Den 18 september ger sig Estigarribia, med kejsaren av Brasilien som åskådare.'); }
      else { grad = 'nederlag'; d(40, 'Maten är slut. Soldaterna äter hästarna och sedan sina läderremmar.'); d(47, 'Den 18 september ger sig Estigarribia utan strid, som i historien.'); }
    } else if (p.hallning === 'vik') {
      if (p.nar === 'vanta') { d(10, 'Estigarribia väntar på säkrare besked. Varje dag blir Canabarros ryttare fler.'); d(19, 'När han till sist vill gå är ringen sluten och kanonbåtarna framme.'); d(47, 'Den 18 september ger han sig, som i historien.'); grad = 'nederlag'; }
      else {
        var pg = (p.nar === 'natt' ? 1.6 : 1.2) + (p.eftertrupp ? 1.1 : 0) + (p.spaning ? 0.5 : 0) + (p.kontakt === 'undvik' ? 0.7 : 0) + (p.list ? 0.4 : 0) + (slump - 1) * 3;
        d(4, 'Kolonnen lämnar Uruguaiana' + (p.nar === 'natt' ? ' i mörkret' : '') + ' och går norrut längs floden, med kanonerna i mitten.');
        if (pg >= 2.3) { grad = 'taktisk'; d(12, 'Canabarro följer efter men vågar inte anfalla sex kanoner' + (p.eftertrupp ? ' bakom en vaken eftertrupp' : '') + '. Kolonnen når São Borja med 7 000 man och går över till den egna sidan.'); }
        else if (pg >= 1.75) { grad = 'taktisk'; d(11, 'Brasilianska ryttare river i eftertruppen hela vägen. Kolonnen når São Borja, men två kanoner och åttahundra man blir kvar på slätten.'); }
        else { grad = 'nederlag'; d(9, 'Kolonnen hinns upp vid Itaquí och tvingas tillbaka in i Uruguaiana. Där sluts ringen.'); d(47, 'Den 18 september ger sig Estigarribia.'); }
      }
    } else if (p.hallning === 'forena') {
      if (p.nar === 'vanta') { d(15, 'Estigarribia skjuter på överfarten. Den 17 augusti ser hans män röken från Yatay på andra stranden.'); d(19, 'Två dagar senare kommer kanonbåtarna, och sedan går ingen över den floden.'); d(47, 'Den 18 september ger han sig.'); grad = 'nederlag'; }
      else {
        var dg = p.batar ? 7 : 11;
        d(3, p.batar ? 'Varje kanot, flotte och pråm längs stranden samlas in. Överfarten börjar genast.' : 'Överfarten börjar med de båtar som finns. Kanonerna tar längst tid.');
        if (3 + dg <= 13) { grad = 'seger'; d(3 + dg, 'Hela kolonnen står på den västra stranden, med sina sex kanoner. När Flores kommer möter han tiotusen man bakom bäcken i stället för tretusen.'); }
        else { grad = 'taktisk'; d(15, 'Halva kolonnen är över när Flores anfaller vid Yatay. Den räcker för att täcka reträtten norrut, men inte för att vinna.'); }
      }
    } else {  // anfall
      if (p.nar === 'vanta') { d(12, 'Estigarribia väntar på rätt tillfälle. Det kommer inte. Canabarro får förstärkningar varje dag.'); d(47, 'Den 18 september ger han sig i Uruguaiana.'); grad = 'nederlag'; }
      else {
        var kv4 = egen2 * slump * (p.spaning ? 1.2 : 1) / (8000 * svag);
        d(5, 'Estigarribia vänder mot Canabarro, som står ensam en dagsmarsch österut.');
        if (kv4 >= 1.02) { grad = 'seger'; d(6, 'Canabarro har aldrig trott att paraguayanerna skulle komma till honom. Hans ryttare sprids åt alla håll, och vägen in i Rio Grande ligger öppen.'); }
        else if (kv4 >= 0.8) { grad = 'taktisk'; d(6, 'Canabarro vägrar strid och drar sig undan. Kolonnen har vunnit en vecka och fritt fält, men ingen seger.'); }
        else { grad = 'nederlag'; d(6, 'Canabarro lockar kolonnen långt ut på slätten och stänger vägen tillbaka.'); d(30, 'Utan mat och utan stad ger sig Estigarribia i slutet av augusti.'); }
      }
    }
  }
  var namn = vemId === 'duarte' ? 'Duartes kolonn' : 'Estigarribias kolonn';
  var rapport = [namn + ': ' + dagar.map(function (x) { return x.text; }).join(' ')];
  if (fyllt.length) rapport.push(fyllt.join(' '));
  return { grad: grad, plan: p, rapport: rapport, dagar: dagar, fyllt: fyllt };
};
// En mening om hur officeren uppfattade ordern (när ingen AI skriver svaret)
O.svar = function (vemId, plan) {
  var p = plan, t = [];
  var H = { sta: 'Jag står kvar och tar emot dem.', grav: 'Jag låter gräva i natt.', vik: 'Jag drar mig norrut.', forena: 'Jag går över floden.', anfall: 'Jag går dem till mötes.' };
  if (!p.hallning) return vemId === 'duarte' ? 'Ordern säger inte vad jag ska göra. Då gör jag det en soldat gör: jag står kvar och slåss.' : 'Ordern säger inte vad jag ska göra. Jag går in i staden och avvaktar.';
  t.push(H[p.hallning]);
  if (p.hallning === 'vik' || p.hallning === 'forena' || p.hallning === 'anfall') t.push(p.nar === 'natt' ? 'Vi bryter upp i mörkret.' : p.nar === 'genast' ? 'Vi bryter upp genast.' : vemId === 'duarte' ? 'När, det får fienden visa mig.' : 'När tiden är mogen.');
  if (p.villkor) t.push(vemId === 'duarte' ? 'Ni skriver "om möjligt". Jag får alltså avgöra det själv.' : 'Ni skriver "om möjligt". Jag ska pröva saken noga.');
  if (p.eftertrupp) t.push('Kavalleriet går sist.'); if (p.spaning) t.push('Spanare rider ut i kväll.');
  if (p.kontakt === 'undvik') t.push(vemId === 'duarte' ? 'Ingen strid, om ni säger det. Det tar emot.' : 'Ingen strid. Det passar mig.');
  if (p.batar) t.push('Varje kanot längs stranden ska samlas in.'); if (p.forrad) t.push('Boskapen drivs in.');
  return t.join(' ');
};
if (typeof module !== 'undefined' && module.exports) module.exports = FT;
})(typeof window !== 'undefined' ? window : globalThis);
