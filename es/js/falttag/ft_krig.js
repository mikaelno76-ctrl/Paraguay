/* Fälttåget – KRIGET (ft_krig.js): trädet som knyter ihop hela spelet.
   Förlagan är tavlan "Krigets träd". Här står vad som följer på vad:

   - Fem akter med historiska slag och moment i tur och ordning. Ingen öppen karta.
   - Betyget avgör grenen: en lysande seger (ibland seger) öppnar en "vad om"-gren,
     annars följer kriget historien. Går det bättre eller sämre än i historien flyttas
     LÄGET ett steg, och läget ger fler eller färre prestige i nästa slag.
   - Vägval: några få ställen där spelaren väljer mellan två vägar.
   - Uppdrag knackar på mellan slagen. Spelaren väljer om elitstyrkan ger sig ut.
   - Dörrar: ställen där kriget kan ta slut. De sena dörrarna kräver sparade poäng:
     TEKNIK (Svärdet), DIPLOMATI (Bordet) och FOLKETS STÖD (Folket).
     Poängen kommer från Pulsens besökare, uppdragen, vissa segrar och (i hela spelet)
     från forskning och fördrag.

   Märkning av det som inte är färdigt:
     status 'klar'   går att spela nu
     status 'skiss'  inte byggt: avgörs tills vidare genom att spelaren väljer utfall
     status 'utkast' texten finns, men bild, ljud eller form saknas
     oklart: '...'   en fråga som behöver bestämmas (visas i spelet och i docs/KRIGETS_TRAD.md)
     svar: '...'     det som har bestämts, i stället för oklart (samlas i docs/KRIGETS_TRAD.md)

   Ren logik utan DOM, så den kan provköras i Node (test/krig_test.js).
   Tillståndet S sparas av ft_krig_ui.js under nyckeln falttag_krig_v1. */
(function (root) {
'use strict';
var FT = root.FT = root.FT || {};
var K = FT.Krig = {};
var RANG = { nederlag: 0, taktisk: 1, seger: 2, lysande: 3 };
K.RANG = RANG;
K.GRAD = { lysande: 'Victoria brillante', seger: 'Victoria', taktisk: 'Victoria táctica', nederlag: 'Derrota' };
function minst(g, krav) { return g != null && RANG[g] >= RANG[krav]; }
function sg(g) { return minst(g, 'seger'); }
function klam(v, a, b) { return Math.max(a, Math.min(b, v)); }

K.AKTER = [
  { nr: 'I', namn: 'La ofensiva', ar: '1864–1865' },
  { nr: 'II', namn: 'La invasión', ar: '1866' },
  { nr: 'III', namn: 'Humaitá', ar: '1867–1868' },
  { nr: 'IV', namn: 'Campaña de Pikysyry', ar: 'diciembre de 1868' },
  { nr: 'V', namn: 'La cordillera', ar: '1869–1870' }
];
// Så mycket sparat som dörrarna kräver. Siffrorna är en första gissning (se K.FRAGOR).
K.TROSKEL = { svard1867: 3, svard1868: 5, bord1866: 3, bord1867: 6, folket: 5, resning: 3 };
var T = K.TROSKEL;
var LAGE = { '3': 'gran ventaja', '2': 'ventaja', '1': 'ligera ventaja', '0': 'pareja', '-1': 'difícil', '-2': 'muy difícil', '-3': 'desesperada' };
K.lageText = function (l) { return LAGE[String(klam(l || 0, -3, 3))]; };
K.PRESTIGE_PER_LAGE = 8;
// Vad varje vän i Anderna ger när fördraget är undertecknat. Ingen av dem ger samma sak.
K.ALLIERAD = {
  bolivia: { namn: 'Bolivia', ger: 'Tropas: un cuerpo boliviano baja por el Chaco después del cólera.' },
  peru: { namn: 'Perú', ger: 'La escuadra: corsarios peruanos hostigan la navegación de la alianza. Técnica +1.' },
  chile: { namn: 'Chile', ger: 'Los puertos: armas y medicinas por los Andes desde Valparaíso. 6 de prestigio extra en cada batalla.' },
  ecuador: { namn: 'Ecuador', ger: 'La mediación: cartas a cada capital de la costa del Pacífico. Diplomacia +1.' }
};
K.CHILE_PRESTIGE = 6;

function flyttaLage(S, d, not, varfor) {
  var fore = S.lage; S.lage = klam(S.lage + d, -3, 3);
  if (S.lage !== fore) not.push(varfor + ' Situación: ' + K.lageText(S.lage) + '.');
}
function poang(S, slag, v, not, varfor) {
  S.bonus[slag] += v;
  var namn = { teknik: 'Técnica', dipl: 'Diplomacia', folk: 'Apoyo del pueblo' }[slag];
  not.push(namn + ' +' + v + (varfor ? ': ' + varfor : '') + '.');
}
// Den kolonn spelaren inte leder vid Uruguayfloden 1865. Har spelaren skrivit en order (momentet
// officer, ft_officer.js) gäller det ordern ledde till. Annars står kolonnen kvar som i historien.
function andraKolonnen(S, annan, not) {
  var namn = annan === 'yatay' ? 'La columna de Duarte en Yatay' : 'La columna de Estigarribia en Uruguayana', o = S.order && S.order.annan === annan ? S.order : null;
  if (o && o.grad in RANG) {
    S.res[annan] = o.grad;
    (o.rapport || []).forEach(function (t) { not.push(t); });
    if (o.grad !== 'nederlag') flyttaLage(S, 1, not, namn + ' le fue mejor que en la historia.');
    return;
  }
  if (S.flag.urquiza || S.flag.blancos) {
    S.res[annan] = 'seger';
    not.push(namn + ' pelea sin ti y vence: ' + (S.flag.urquiza ? 'los jinetes de Urquiza se han vuelto a casa' : 'los blancos resisten en Paysandú y retienen al ejército de Flores') + '.');
  } else {
    S.res[annan] = 'nederlag';
    not.push(namn + ' pelea sin ti y sucumbe, como en la historia.');
  }
}
function efterKoleran(S, x, not) { if (x.bolivia) { not.push('La alianza con Bolivia da frutos: un cuerpo boliviano baja por el Chaco.'); return 'h_bolivia'; } return 'taltet'; }
function motiv(S, egen, fiende) { K.laga(S); S.mot.egen += egen; S.mot.fiende += fiende; }

var PROLOG_SLUT = K.PROLOG_SLUT = 'Noviembre de mil ochocientos sesenta y cuatro. El vapor brasileño Marquês de Olinda remonta el río Paraguay con el nuevo gobernador de Mato Grosso a bordo. López manda tras él a la cañonera Tacuarí. Cuando el vapor es llevado de vuelta a Asunción, ya no hay camino de regreso.';

// ═════════ Noderna ═════════
var N = [
  // ── Akt I: Offensiven ──
  { id: 'prolog', akt: 0, typ: 'scen', krita: true, namn: 'Prólogo: el aula', datum: 'noviembre de 1864', ym: [1864, 11],
    kort: 'Un cuento sobre una clase junto a los grandes ríos, y sobre un vapor que llevan de vuelta a Asunción.',
    text: function () { var t = FT.TAL && FT.TAL.scen ? FT.TAL.scen('La introducción').map(function (r) { return r.text; }) : []; t.push(PROLOG_SLUT); return t; },
    tal: function () { var t = FT.TAL && FT.TAL.scen ? FT.TAL.scen('La introducción').map(function (r) { return r.id; }) : []; t.push('krig_prolog_1'); return t; },
    egenText: [PROLOG_SLUT],
    svar: 'Krita på svarta tavlan, animerat. Spelaren ska förstå vad Paraguay var före kriget och vad som gick förlorat: skuldfriheten, järnvägen, industrin och en stor del av landet. Järnvägsstationen i Asunción ska vara med, där vagnarna står kvar men spåren är borta. Det ska märkas att landet gjorde något rätt, utan att López glorifieras. Byggt.',
    till: function () { return 'chile'; } },
  // Första uppdraget, och spelets övning: resan till Chile sju månader före kriget (ft_chile.js). maste = går inte att gå förbi första gången.
  { id: 'chile', akt: 0, typ: 'scen', spel: 'chile', maste: true, namn: 'El viaje a Chile', datum: 'abril de 1864, siete meses antes', ym: [1864, 11],
    kort: 'Siete meses antes de que el vapor fuera llevado a Asunción todavía había paz, y cruzaste los Andes a caballo con cuatro soldados para hablar con el presidente de Chile. Casi todo lo que vas a necesitar en la guerra lo probaste primero allá.',
    text: ['Siete meses antes de que el vapor fuera llevado a Asunción todavía había paz, y cruzaste los Andes a caballo con cuatro soldados para hablar con el presidente de Chile.', 'Fueron tres días en Santiago y Valparaíso: una conversación, una lancha a vapor que no quería andar, un tendedero en una playa, un ejercicio con tiros de fogueo y otro con sacos de algodón. Y en una taberna del puerto había un hombre con dos espadas.'],
    svar: 'Spelets första uppdrag är en resa till Chile i april 1864, och den går inte att hoppa över första gången. Där prövas varje sorts moment i lugn och ro: samtalet med president Pérez, som efter varje svar säger varför det var bra eller dåligt, en ångslup (maskinrummet), en torkställning (lägret), en fältövning med lösa skott (slagen) och bomullssäckar mot Esmeralda (sjöslaget). På en krog i Valparaíso sluter sig Takeda till styrkan. Ingenting går att misslyckas med. Ett gott samtal ger en poäng i Diplomati. Presidenten, järnvägen, Chinchaöarna, Esmeralda, Williams och kadetten Prat är historia; gudsonen Tomás och övningarna är påhittade. Byggt.',
    efter: function (S, g, x, not) {
      K.laga(S); var d = S.mom.chile; if (!d || !d.klar) return;
      S.flag.chile = true; not.push('Takeda cabalga con ustedes de vuelta por los Andes.');
      if (d.samtal >= 6) poang(S, 'dipl', 1, not, 'el presidente en Santiago recuerda una buena conversación');
    },
    till: function () { return 'val_ns'; } },
  { id: 'val_ns', akt: 0, typ: 'val', namn: '¿Norte o sur?', datum: 'diciembre de 1864', ym: [1864, 12],
    kort: 'El ejército está listo. ¿Mato Grosso al norte, o los amigos del Paraguay en Uruguay, al sur?',
    text: ['El ejército está listo. Al norte queda Mato Grosso, casi indefenso y lleno de armas y pólvora. Al sur, a seiscientos veinte kilómetros por los esteros de Corrientes, los amigos del Paraguay en el Uruguay están perdiendo Paysandú.', 'Solo alcanzas a hacer una de las dos cosas.'],
    val: [
      { id: 'norr', text: 'Al norte, hacia Mato Grosso', hjalp: 'Como en la historia: el fuerte Coimbra y los polvorines.', till: 'coimbra', puls: ['svard', 0.6] },
      { id: 'soder', text: 'Al sur, hacia Paysandú', hjalp: '¿Y si…? Una marcha forzada para salvar a los blancos antes de que caiga la ciudad.', till: 'h_paysandu', puls: ['bordet', 0.5] }] },
  { id: 'coimbra', akt: 0, typ: 'slag', hist: 'seger', namn: 'El fuerte Coimbra', datum: '27–28 de diciembre de 1864', ym: [1864, 12],
    efter: function (S, g, x, not) { if (g === 'lysande') not.push('Victoria brillante: queda abierto el camino río arriba hacia Cuiabá.'); },
    till: function (S, g) { return g === 'lysande' ? 'h_cuiaba' : 'corrientes'; } },
  { id: 'h_cuiaba', akt: 0, typ: 'slag', hyp: true, namn: 'La marcha a Cuiabá', datum: 'enero de 1865', ym: [1865, 1],
    efter: function (S, g, x, not) { if (sg(g)) poang(S, 'teknik', 1, not, 'los polvorines de Cuiabá'); },
    till: function () { return 'corrientes'; } },
  { id: 'h_paysandu', akt: 0, typ: 'moment', hyp: true, spel: 'marsch', namn: 'La marcha forzada a Paysandú', datum: 'diciembre de 1864', ym: [1864, 12],
    efter: function (S, g, x, not) { if (sg(g)) { S.flag.blancos = true; poang(S, 'dipl', 1, not, 'Los blancos resisten en Paysandú'); } },
    till: function () { return 'corrientes'; } },
  { id: 'corrientes', akt: 0, typ: 'slag', hist: 'seger', namn: 'Corrientes', datum: '13–14 de abril de 1865', ym: [1865, 4],
    till: function () { return 'riachuelo'; } },
  { id: 'riachuelo', akt: 0, typ: 'moment', hist: 'nederlag', spel: 'riachuelo', namn: 'Riachuelo', datum: '11 de junio de 1865', ym: [1865, 6],
    kort: 'La batalla naval decisiva de la guerra, en tres partes: la sala de máquinas del Yberá, el viaje Paraná abajo en la oscuridad y la batalla en la que gobiernas el Tacuarí.',
    efter: function (S, g, x, not) { if (sg(g)) { S.flag.floden = true; poang(S, 'teknik', 1, not, 'buques brasileños capturados'); } },
    till: function (S, g) { return sg(g) ? 'h_goya' : 'val_kolonn'; } },
  { id: 'h_goya', akt: 0, typ: 'slag', hyp: true, spel: 'goya', namn: 'La batalla naval de Goya', datum: 'julio de 1865', ym: [1865, 7],
    kort: 'Lo que queda de la escuadra brasileña se ha reunido aguas abajo de Goya. Vas contra ella con tu propia flota, y los barcos que tomaste en Riachuelo están en tu línea.',
    till: function () { return 'val_kolonn'; } },
  { id: 'val_kolonn', akt: 0, typ: 'val', namn: '¿Qué columna?', datum: 'agosto de 1865', ym: [1865, 8], fore: ['cuevas'],
    kort: 'Dos columnas van al sur por el río Uruguay, una en cada orilla. Solo puedes conducir una.',
    text: ['Dos columnas marchan al sur a lo largo del río Uruguay, una por cada orilla: Estigarribia con el grueso hacia Uruguayana por la oriental, el mayor Duarte con unos tres mil hombres hacia Yatay por la occidental.', 'Solo puedes estar en un lugar. La otra columna tendrá que arreglárselas sola.'],
    svar: 'Spelaren leder alltid den ena kolonnen själv. Den andra leds av en AI-officer som får sin order i fritext, som kaptenerna vid Riachuelo. Med ordern följer en gammal karta över området, truppens styrkor och svagheter och en kort lathund om tidens vapen (räckvidd, och vad de klarar och inte klarar). Den som inte vill skriva väljer en färdig order. Förslag från Claude: officerarna tolkar ordern efter sitt temperament.',
    val: [
      { id: 'uruguaiana', text: 'Conducir a Estigarribia hacia Uruguayana', hjalp: 'La orilla oriental, hacia el interior de Rio Grande do Sul.', till: 'order_yatay' },
      { id: 'yatay', text: 'Conducir a Duarte en Yatay', hjalp: 'La orilla occidental, contra el ejército de Flores, muchas veces más fuerte.', till: 'order_uruguaiana' }] },
  { id: 'order_yatay', akt: 0, typ: 'scen', spel: 'officer', mottagare: 'duarte', namn: 'Órdenes para el mayor Duarte', datum: 'agosto de 1865', ym: [1865, 8],
    kort: 'Cabalgas con Estigarribia por la orilla oriental. El mayor Duarte manda la columna de la occidental, y hace lo que tú escribas. Lo que no escribas lo decide él.',
    text: ['Cabalgas con Estigarribia por la orilla oriental. En la occidental está el mayor Pedro Duarte con unos tres mil hombres y ningún cañón, y desde el sur viene Flores con tres veces más.', 'Duarte hace lo que escribas. Lo que no escribas lo decide él, y prefiere avanzar antes que retroceder.'],
    efter: function (S) { K.laga(S); S.order = S.mom.order_yatay || null; },
    till: function () { return 'uruguaiana'; } },
  { id: 'order_uruguaiana', akt: 0, typ: 'scen', spel: 'officer', mottagare: 'estigarribia', namn: 'Órdenes para el teniente coronel Estigarribia', datum: 'agosto de 1865', ym: [1865, 8],
    kort: 'Cabalgas con Duarte por la orilla occidental. Estigarribia manda la fuerza principal en la oriental, y hace lo que tú escribas. Lo que no escribas lo decide él.',
    text: ['Cabalgas con Duarte por la orilla occidental. Por la oriental marcha el teniente coronel Antonio Estigarribia con el grueso hacia la ciudad de Uruguayana, y los brasileños se van juntando a su alrededor.', 'Estigarribia hace lo que escribas. Lo que no escribas lo decide él, y suele dudar hasta que es demasiado tarde.'],
    efter: function (S) { K.laga(S); S.order = S.mom.order_uruguaiana || null; },
    till: function () { return 'yatay'; } },
  { id: 'uruguaiana', akt: 0, typ: 'slag', hist: 'nederlag', namn: 'Uruguayana', datum: 'agosto–18 de septiembre de 1865', ym: [1865, 9],
    efter: function (S, g, x, not) { andraKolonnen(S, 'yatay', not); if (sg(g)) not.push('Estigarribia rompe el sitio: queda abierto el camino a Porto Alegre.'); },
    till: function (S, g) { return sg(g) ? 'h_alegrete' : 'patria'; } },
  { id: 'yatay', akt: 0, typ: 'slag', hist: 'nederlag', namn: 'Yatay', datum: '17 de agosto de 1865', ym: [1865, 8],
    efter: function (S, g, x, not) { andraKolonnen(S, 'uruguaiana', not); if (sg(g)) not.push('Duarte vence a Flores: queda abierto el camino a Concordia.'); },
    till: function (S, g) { return sg(g) ? 'h_concordia' : 'patria'; } },
  { id: 'h_alegrete', akt: 0, typ: 'slag', hyp: true, namn: 'El camino a Porto Alegre', datum: 'octubre de 1865', ym: [1865, 10],
    till: function (S, g, x, not) { if (sg(g) && sg(S.res.yatay)) { not.push('Las dos columnas han vencido. Se encuentran junto al río Uruguay y marchan hacia Montevideo.'); return 'h_montevideo'; } return 'patria'; } },
  { id: 'h_concordia', akt: 0, typ: 'slag', hyp: true, namn: 'Concordia', datum: 'septiembre de 1865', ym: [1865, 9],
    till: function (S, g, x, not) { if (sg(g) && sg(S.res.uruguaiana)) { not.push('Las dos columnas han vencido. Se encuentran junto al río Uruguay y marchan hacia Montevideo.'); return 'h_montevideo'; } return 'patria'; } },
  { id: 'h_montevideo', akt: 0, typ: 'slag', hyp: true, namn: 'Montevideo', datum: 'noviembre de 1865', ym: [1865, 11],
    till: function (S, g) { return sg(g) ? 'd_svard_1865' : 'patria'; } },
  { id: 'd_svard_1865', akt: 0, typ: 'dorr', slut: 'svard', ar: 1865, namn: 'Puerta: la Espada, 1865', kort: 'Cae Montevideo. Los aliados se rinden antes de que la guerra llegue lejos.' },

  // ── Akt II: Invasionen ──
  { id: 'patria', akt: 1, typ: 'slag', hist: 'nederlag', namn: 'Paso de la Patria', datum: '16–23 de abril de 1866', ym: [1866, 4], fore: ['corrales'],
    till: function () { return 'bellaco'; } },
  { id: 'bellaco', akt: 1, typ: 'slag', hist: 'taktisk', spel: 'slag', namn: 'Estero Bellaco', datum: '2 de mayo de 1866', ym: [1866, 5],
    till: function () { return 'tuyuti'; } },
  { id: 'tuyuti', akt: 1, typ: 'slag', hist: 'nederlag', spel: 'slag', namn: 'Primera batalla de Tuyutí', datum: '24 de mayo de 1866', ym: [1866, 5],
    efter: function (S, g, x, not) { if (g === 'lysande') not.push('Victoria brillante: el ejército aliado se tambalea. ¡Empújalos al río!'); },
    till: function (S, g) { return g === 'lysande' ? 'h_patria' : 'samtal_mitre'; } },
  { id: 'h_patria', akt: 1, typ: 'slag', hyp: true, spel: 'slag', namn: 'Empújalos al río', datum: 'fines de mayo de 1866', ym: [1866, 5],
    till: function () { return 'samtal_mitre'; } },
  { id: 'samtal_mitre', akt: 1, typ: 'samtal', hist: 'taktisk', lageFri: true, spel: 'mitre', namn: 'Yataytí Corá: la conversación con Mitre', datum: '12 de septiembre de 1866', ym: [1866, 9], fore: ['yatayti', 'boqueron', 'curuzu'],
    kort: 'López invita al comandante aliado a hablar de paz entre las líneas. Una buena conversación puede abrir el camino a la paz con la Argentina.',
    svar: 'Spelaren väljer mellan färdiga repliker och ett riktigt AI-samtal. Mitre har lovat sina allierade att inte sluta fred på egen hand. Målet är därför att få honom att vilja ha fred, inte att lova den. Vill han inte är samtalet misslyckat. Lovar han fred bryter han sitt ord, och då störtas han i en kupp som Brasilien och Coloradopartiet i Uruguay ligger bakom. Den nya regeringen viker aldrig, och diplomatin är förlorad om inte Bolivia, Peru, Chile och Ecuador alla går med. Hela idén står i docs/MITRE.md. Byggt.',
    utfall: [{ g: 'seger', t: 'Una buena conversación' }, { g: 'taktisk', t: 'Cordial, pero sin resultado', hist: true }, { g: 'nederlag', t: 'Una conversación demasiado buena' }],
    efter: function (S, g, x, not) {
      var d = S.mom.samtal_mitre || {};
      if (sg(g)) { S.flag.samtal_bra = true; poang(S, 'dipl', 2, not, 'Mitre escuchó en Yataytí Corá'); }
      else if (g === 'nederlag') {
        S.flag.kupp = true;
        not.push('¿Y si…? Mitre te dio su palabra de que la Argentina dejaría las armas, y la palabra llegó a Río antes que él. En menos de un mes, el Brasil y el Partido Colorado del Uruguay han ayudado a sus adversarios a tomar el poder en Buenos Aires.' + (d.flores ? ' Flores, a quien insultaste en el palmar, movió los hilos.' : ''));
        not.push('El nuevo gobierno está puesto para llevar la guerra hasta el final, y no negocia. Ahora solo queda un camino en la Mesa: conseguir el apoyo de Bolivia, Perú, Chile y Ecuador, los cuatro.');
      }
    },
    till: function () { return 'curupayty'; } },
  { id: 'curupayty', akt: 1, typ: 'slag', hist: 'seger', spel: 'slag', namn: 'Curupayty', datum: '22 de septiembre de 1866', ym: [1866, 9],
    till: function (S, g, x, not) {
      if (g === 'nederlag') return 'h_genombrott';
      if (g === 'lysande' || (S.flag.samtal_bra && sg(g))) return 'val_curupayty';
      not.push('López deja que la victoria se pierda en la arena, como en la historia. El ejército se atrinchera.');
      return 'koleran';
    } },
  // Vad om linjen brast: antingen är kriget förlorat redan 1867, eller så reser sig folket
  { id: 'h_genombrott', akt: 1, typ: 'scen', hyp: true, namn: 'La línea se rompe', datum: 'septiembre de 1866', ym: [1866, 9],
    kort: '¿Y si Curupayty hubiera caído? Los aliados atraviesan las trincheras, y queda abierto el camino a Humaitá.',
    text: function () { return ['¿Y si…? Las trincheras de Curupayty no aguantan. Los aliados pasan el terraplén al anochecer, y en una sola tarde queda abierto el camino a Humaitá.', 'El ejército se retira al norte en desorden. En Asunción leen las listas de caídos en las gradas de la iglesia, y por primera vez alguien dice en voz alta lo que todos piensan.']; },
    tal: function () { return []; },
    till: function (S, g, x, not) {
      if (x.sp.folk >= T.resning) { not.push('El pueblo no ha olvidado quién se preocupó por él (apoyo del pueblo ' + x.sp.folk + '). En la plaza se juntan miles, y no aclaman al mariscal.'); return 'resningen'; }
      not.push('Nadie se levanta. El pueblo no tiene motivos para creer que exista otra cosa que el mariscal (apoyo del pueblo ' + x.sp.folk + ' de ' + T.resning + ').'); return 'd_forlorat';
    } },
  { id: 'resningen', akt: 1, typ: 'samtal', hyp: true, lageFri: true, spel: 'duellen', variant: 'resning', namn: 'El levantamiento', datum: 'enero de 1867', ym: [1867, 1],
    kort: 'El pueblo está en la plaza, y López te ha llamado al palacio. Junto con el movimiento tienes una sola oportunidad de lograr que entregue el poder.',
    utfall: [{ g: 'seger', t: 'López entrega el poder' }, { g: 'nederlag', t: 'López no cede' }],
    till: function (S, g, x, not) { if (sg(g)) return 'd_folket_1867'; not.push('López no cede. Los guardias vacían la plaza, y lo que queda del ejército no aguanta ni un mes más.'); return 'd_forlorat'; } },
  { id: 'd_folket_1867', akt: 1, typ: 'dorr', slut: 'folket', ar: 1867, namn: 'Puerta: el Pueblo, 1867', kort: 'López entrega el poder, y un gobierno elegido hace la paz.' },
  { id: 'd_forlorat', akt: 1, typ: 'dorr', slut: 'historia', ar: 1867, tidigt: true, namn: 'Puerta: perdida en 1867', kort: 'Los aliados están en Asunción ya en 1867. La guerra está perdida, tres años antes que en la historia.' },
  { id: 'val_curupayty', akt: 1, typ: 'val', namn: '¿Perseguir o negociar?', datum: 'septiembre de 1866', ym: [1866, 9],
    kort: 'El ejército aliado está sacudido después de Curupayty. ¿Qué haces con la victoria?',
    text: ['El ejército aliado está sacudido después de Curupayty, y en Buenos Aires los diarios claman por la paz. En la historia, López no hizo nada con la victoria.', '¿Qué haces tú?'],
    val: [
      { id: 'forfolj', text: 'Perseguir: contraataque a Curuzú', hjalp: 'Díaz ataca antes de que el cuerpo de Porto Alegre alcance a recuperarse.', till: 'h_curuzu', puls: ['svard', 1.0],
        krav: function (S) { return S.res.curupayty === 'lysande'; }, kravText: 'Exige una victoria brillante en Curupayty.' },
      { id: 'forhandla', text: 'Negociar: una segunda conferencia con Mitre', hjalp: 'Intentar sacar a la Argentina de la guerra.', till: 'h_fred', puls: ['bordet', 1.0],
        krav: function (S) { return !!S.flag.samtal_bra && !S.flag.kupp && sg(S.res.curupayty); }, kravText: function (S) { return S.flag.kupp ? 'Mitre ha caído. El gobierno de Buenos Aires no negocia.' : 'Exige una buena conversación en Yataytí Corá y una victoria en Curupayty.'; } },
      { id: 'vanta', text: 'Atrincherarse y esperar', hjalp: 'Como en la historia.', till: 'koleran' }] },
  { id: 'h_curuzu', akt: 1, typ: 'slag', hyp: true, namn: 'El contraataque a Curuzú', datum: 'octubre de 1866', ym: [1866, 10],
    krav: { slag: 'teknik', n: T.svard1867, text: 'Una victoria aquí termina la guerra si has guardado Técnica' },
    till: function (S, g, x, not) {
      if (!sg(g)) return 'koleran';
      if (x.sp.teknik >= T.svard1867) return 'd_svard_1867';
      not.push('El cuerpo de Porto Alegre está batido, pero sin más cañones el ejército no puede seguirlo hasta el río (Técnica ' + x.sp.teknik + ' de ' + T.svard1867 + '). La guerra continúa.');
      return 'koleran';
    } },
  { id: 'd_svard_1867', akt: 1, typ: 'dorr', slut: 'svard', ar: 1867, namn: 'Puerta: la Espada, 1867', kort: 'El ejército aliado se quiebra junto al Paraná.' },
  { id: 'h_fred', akt: 1, typ: 'samtal', hyp: true, lageFri: true, spel: 'fred', namn: 'Paz con la Argentina', datum: 'fines de 1866', ym: [1866, 12],
    kort: 'Una segunda conferencia en Yataytí Corá. Mitre tiene rebeliones en las provincias y un ejército batido, y esta vez tiene poderes para negociar solo por la Argentina. La pregunta es cuánto puede costar la paz.',
    svar: 'En förhandling att spela, med tre saker att lägga på bordet: omstritt land som Misiones, fri sjöfart på floden, och att López själv avgår. Det tredje är det enda som säkert övertygar Mitre. Den som vill behålla López måste betala med land och flod, ha sparat mycket diplomati och förhandla nästan felfritt. Gratis blir freden aldrig. Det ska vara extremt svårt, en fjäder i hatten för den som vill vinna på alla sätt. Se docs/MITRE.md. Byggt.',
    utfall: [{ g: 'lysande', t: 'Paz, y López se queda' }, { g: 'seger', t: 'Paz: López renuncia' }, { g: 'nederlag', t: 'No hay paz' }],
    efter: function (S, g, x, not) {
      var d = S.mom.h_fred || {};
      if (sg(g)) S.flag.fred = { lopez: g !== 'lysande', land: d.land == null ? (g === 'lysande' ? 2 : 0) : d.land, flod: d.flod == null ? (g === 'lysande' ? 2 : 0) : d.flod };
      else { not.push('Mitre quería, pero no se pusieron de acuerdo en el precio. Aun así, después de esto la Argentina hace la guerra con desgano.'); flyttaLage(S, 1, not, 'La Argentina duda.'); }
    },
    till: function (S, g) { return sg(g) ? 'd_bord_1866' : 'koleran'; } },
  { id: 'd_bord_1866', akt: 1, typ: 'dorr', slut: 'bordet', ar: 1866, namn: 'Puerta: la Mesa, 1866', kort: 'La Argentina hace la paz, y el Brasil queda solo.' },

  // ── Akt III: Humaitá ──
  { id: 'koleran', akt: 2, typ: 'moment', hist: 'taktisk', spel: 'kolera', namn: 'El cólera', datum: 'abril de 1867', ym: [1867, 4],
    svarBana: { spel: 'febrar', knapp: 'El nivel difícil: las fiebres ›', text: 'Tres enfermedades a la vez. Quien lo supera le enseña al campamento a cargar a sus enfermos, y habrá evacuación en las batallas.' },
    kort: 'El cólera llega a los campamentos de los dos lados. Nadie sabe por qué muere la gente. Encuentra el patrón antes de que el campamento se vacíe.',
    svar: 'En deckare i lägret där mördaren är vattnet. Spelaren ska se mönstret i vilka tält som blir sjuka och hinner bara med ett par saker om dagen. Fältmedicin ger ledtrådarna tidigare, och betyget är hur många som överlever. Efteråt kan man skicka ett bud om vattnet över linjerna: Mitre blir välvilligare, de egna får högre motivation, eftersom de känner att de är de goda, och fiendens soldater förlorar 5, så att de träffar sämre. Den som tiger möter en uttunnad fiende i nästa slag. Vid sidan av finns en svår bana, febrarna: kolera, frossa och fläckfeber på en gång, som följer vattnet, marken och filtarna. Den som klarar den lär sig evakuering: i varje slag bärs den första trupp som bryts till fältsjukhuset och kommer tillbaka efter tre rundor med tre tiondelar av styrkan. Se docs/KOLERAN.md. Byggt.',
    efter: function (S, g, x, not) {
      var d = S.mom.koleran;
      if (sg(g)) poang(S, 'folk', 1, not, 'el campamento se mantuvo sano');
      S.flag.vattnet = d ? !!d.lost : sg(g);
      if (d && d.evak) { S.flag.evak = 1; not.push('Los camilleros de las fiebres te acompañan en campaña. En cada batalla llevan al hospital de campaña a la primera tropa que se quiebra, y a los tres turnos tres de cada diez vuelven a la fila.'); }
      if (S.flag.vattnet) not.push('La Capitana Gómez tenía razón: era el agua. Del otro lado de las líneas siguen muriendo, y nadie allá sabe por qué.');
    },
    till: function (S, g, x, not) { return S.flag.vattnet ? 'val_budet' : efterKoleran(S, x, not); } },
  { id: 'val_budet', akt: 2, typ: 'val', namn: 'El mensaje al otro lado', datum: 'mayo de 1867', ym: [1867, 5],
    kort: 'Ahora saben que es el agua. Del otro lado de las líneas siguen muriendo.',
    text: ['Ahora saben que es el agua. Del otro lado de las líneas, a media legua, sacan a sus muertos cada mañana, y sus médicos queman barriles de brea contra el mal aire.', 'Bastaría un jinete con bandera blanca y una carta de la capitana Gómez. ¿Lo mandas?'],
    val: [
      { id: 'skicka', text: 'Enviar el mensaje sobre el agua', hjalp: 'Salva a los soldados enemigos. Piensa en lo que les hace a ellos, y a los tuyos.', till: function (S, x, not) { return efterKoleran(S, x, not); }, puls: ['folket', 0.8],
        gor: function (S, x, not) {
          S.flag.bud = true; motiv(S, 1, -5);
          not.push('El jinete vuelve con una canasta de naranjas y una carta corta en portugués: gracias.');
          not.push('Motivación propia +1: ayudamos hasta al enemigo, así que los buenos somos nosotros. Enemigo −5: "Le salvaron la vida a mi mejor amigo. ¿Por qué les vamos a disparar?" Su fuego acierta menos en las próximas batallas.');
          poang(S, 'dipl', 1, not, 'Mitre no olvida el mensaje sobre el agua');
        } },
      { id: 'tig', text: 'No decir nada', hjalp: 'El cólera hace el trabajo por ustedes. El enemigo será menos en la próxima batalla.', till: function (S, x, not) { return efterKoleran(S, x, not); }, puls: ['svard', 0.6],
        gor: function (S, x, not) { K.laga(S); S.tunn = 1; not.push('El cólera sigue haciendo estragos del otro lado. El enemigo es menos en la próxima batalla, pero los que quedan pelean con todo.'); } }] },
  { id: 'h_bolivia', akt: 2, typ: 'slag', hyp: true, namn: 'El ejército de Bolivia', datum: 'junio de 1867', ym: [1867, 6],
    efter: function (S, g, x, not) { if (sg(g)) poang(S, 'dipl', 1, not, 'Bolivia pelea a su lado'); },
    till: function () { return 'taltet'; } },
  { id: 'taltet', akt: 2, typ: 'scen', spel: 'talt', namn: 'La noche en la carpa', datum: 'septiembre de 1867', ym: [1867, 9],
    kort: 'El inglés Gould ha presentado una propuesta de paz, y mañana López tiene que contestar. Esta noche arde una vela en su carpa.',
    text: ['En mil ochocientos sesenta y siete llegan dos extranjeros a través de las líneas. Washburn, ministro de los Estados Unidos en Asunción, intenta mediar en marzo. En agosto llega Gould, secretario de la legación británica en Buenos Aires, con una propuesta lista: la paz, y López se va a Europa.', 'Mañana el mariscal dará su respuesta. Esta noche arde una sola vela en su carpa, y el centinela te deja pasar.'],
    svar: 'Natten innan López ska svara Gould får spelaren tala med honom i hans tält. Han går inte med på att lämna landet, och samtalet leder inte till något där och då. Vinsten är argument för demokratin till duellen i palatset, fler ju längre samtalet hålls vid liv. Ett stearinljus mäter tiden, och man lär sig hans motargument. Vägen till Bordet 1867 finns kvar vid sidan av. Se docs/MEDLARNA.md. Byggt.',
    efter: function (S, g, x, not) {
      K.laga(S); var d = S.mom.taltet, n0 = S.arg.length;
      if (d && d.arg) d.arg.forEach(function (a) { if (S.arg.indexOf(a) < 0) S.arg.push(a); });
      if (S.arg.length > n0) not.push('Te llevas ' + (S.arg.length - n0) + ' argumentos de la noche en la carpa, y sabes qué contesta a cada uno.');
    },
    till: function () { return 'medlarna'; } },
  { id: 'medlarna', akt: 2, typ: 'val', namn: 'Los mediadores', datum: '1867', ym: [1867, 9], fore: ['laguna'],
    kort: 'A la mañana siguiente López le da su respuesta a Gould. Todo depende del último punto.',
    text: ['A la mañana siguiente López da su respuesta a Gould. Los aliados podrían aceptar las condiciones. Todo depende del último punto: que el mariscal deje el país.', 'Piensa decir que no. Lo único que puede cambiarlo es que tengas tantos amigos detrás de ti que puedas exigir otro último punto.'],
    val: [
      { id: 'spela', text: 'Poner sobre la mesa todo lo que has guardado', hjalp: 'Con Lima, La Paz y Santiago detrás de ti puedes exigir otro último punto.', till: 'd_bord_1867', puls: ['bordet', 1.2],
        krav: function (S, x) { return x.sp.dipl >= T.bord1867 && (!S.flag.kupp || x.allaFyra); },
        kravText: function (S, x) { return S.flag.kupp && !x.allaFyra ? 'Después del golpe en Buenos Aires solo alcanza si Bolivia, Perú, Chile y Ecuador están todos contigo.' : 'Exige Diplomacia ' + T.bord1867 + ' (tienes ' + x.sp.dipl + ').'; } },
      { id: 'avsta', text: 'Rechazar', hjalp: 'Como en la historia.', till: 'tuyuti2' }] },
  { id: 'd_bord_1867', akt: 2, typ: 'dorr', slut: 'bordet', ar: 1867, namn: 'Puerta: la Mesa, 1867', kort: 'Con amigos en los Andes, el Paraguay puede hacer la paz en sus propios términos.' },
  { id: 'tuyuti2', akt: 2, typ: 'slag', hist: 'taktisk', namn: 'Segunda batalla de Tuyutí', datum: '3 de noviembre de 1867', ym: [1867, 11], fore: ['tatayiba'],
    till: function () { return 'humaita'; } },
  { id: 'humaita', akt: 2, typ: 'slag', hist: 'nederlag', spel: 'passagen', namn: 'El paso de Humaitá', datum: '19 de febrero de 1868', ym: [1868, 2],
    kort: 'La noche del 18 al 19 de febrero, seis acorazados brasileños van hacia la cadena de Humaitá. Tú estás en las baterías de la costa.',
    svar: 'Ett eget moment, som strandkanonerna i resan nerför floden fast från andra hållet. Det är natt, kulorna studsar mot pansaret, och man försöker skjuta loss skeppen från varandra och hålla dem kvar framför kedjan. Betyget är hur många som kommer förbi. Se docs/HUMAITA.md. Byggt.',
    efter: function (S, g, x, not) {
      var d = S.mom.humaita || {};
      if (d.loss) { S.flag.loss = d.loss; not.push(d.loss === 1 ? 'Un monitor que soltaron a tiros está dañado y solo, río abajo.' : d.loss + ' monitores que soltaron a tiros están dañados río abajo.'); }
      if (g === 'lysande') not.push('La cadena aguanta. Ningún acorazado pasa Humaitá.');
      else if (g === 'seger') not.push('La cadena casi aguanta. Los pocos buques que se escurrieron no se animan a ir lejos sin los otros.');
    },
    till: function (S, g) { return sg(g) ? 'h_kedjan' : 'kanoterna'; } },
  { id: 'h_kedjan', akt: 2, typ: 'slag', hyp: true, namn: 'La cadena aguanta', datum: 'febrero de 1868', ym: [1868, 2],
    efter: function (S, g, x, not) { if (sg(g)) poang(S, 'teknik', 1, not, 'Las baterías de Humaitá siguen en pie'); },
    till: function () { return 'kanoterna'; } },
  { id: 'kanoterna', akt: 2, typ: 'slag', hist: 'nederlag', spel: 'kanoter', namn: 'Las canoas contra los acorazados', datum: '2 de marzo de 1868', ym: [1868, 3],
    kort: 'La noche del 1 al 2 de marzo bajan canoas por el río, disfrazadas de islas flotantes. A los remos va la gente del río.',
    svar: 'Ett eget moment. Flodens ursprungsfolk i kanoter, sämst beväpnade av alla, är de enda som klarar av Brasiliens mest avancerade skepp. De gör det för att de kan floden. Den som har forskat fram blockbågen får ett ljudlöst skjutmoment före äntringen. Se docs/HUMAITA.md. Byggt.',
    efter: function (S, g, x, not) {
      var d = S.mom.kanoterna || {};
      if (sg(g)) S.flag.pansar = d.monitor || (d.monitor == null && S.flag.loss) ? 'monitor' : 'lima';
      else if (g === 'taktisk') not.push(d.sankt ? 'El buque está en el fondo del río. No fue de ustedes, pero no vuelve a disparar.' : 'Tomaron la cubierta, pero no el buque. Los brasileños duermen peor después de esta noche.');
    },
    till: function (S, g) { return sg(g) ? 'h_pansar' : 'humaitas_fall'; } },
  { id: 'h_pansar', akt: 2, typ: 'slag', hyp: true, spel: 'pansar', namn: 'Segundo Riachuelo', datum: 'marzo de 1868', ym: [1868, 3],
    kort: 'Los brasileños vienen a buscar el barco que tomaron. En el recodo de Humaitá se enfrentan blindaje y blindaje, y esta vez estás tú en el puente.',
    efter: function (S, g, x, not) { if (sg(g)) poang(S, 'teknik', 1, not, 'acorazados propios'); },
    till: function () { return 'humaitas_fall'; } },
  { id: 'humaitas_fall', akt: 2, typ: 'slag', hist: 'taktisk', spel: 'festen', namn: 'La caída de Humaitá', datum: 'julio–agosto de 1868', ym: [1868, 8], fore: ['acayuaza'],
    kort: 'La fortaleza se muere de hambre y hay que evacuarla en secreto. En el cumpleaños del mariscal, una fortaleza casi vacía tiene que sonar como una fiesta.',
    svar: 'Ett reträttmoment: festen som inte finns. Spelaren får en nästan tom fästning att verka full, med eldar, musik och en och annan kanon, medan folket smyger ut över floden. Var och en som räddas är en mindre som håller elden vid liv. Det slutar stilla, när en brasiliansk fältpräst vädjar till de sista att ge sig. Se docs/HUMAITA.md. Byggt.',
    efter: function (S, g, x, not) {
      var d = S.mom.humaitas_fall;
      if (d && d.over != null) not.push(d.over + ' de ' + d.alla + ' cruzaron el río antes de que se descubriera el engaño. ' + (d.fram >= d.over && d.over > 0 ? 'Todos los que cruzaron alcanzaron a llegar al ejército por los esteros.' : (d.fram ? d.fram + ' de ellos llegaron al ejército por los esteros. ' : '') + 'Los otros se rindieron en Isla Poí y fueron bien tratados.'));
    },
    till: function () { return 'ytororo'; } },
  // ── Akt IV: Dezembrada ──
  { id: 'ytororo', akt: 3, typ: 'slag', hist: 'nederlag', spel: 'slag', namn: 'Ytororó', datum: '6 de diciembre de 1868', ym: [1868, 12],
    efter: function (S, g, x, not) { if (sg(g)) not.push((S.flag.bron ? 'La línea del arroyo resiste.' : 'El puente resiste.') + ' El ejército de Caxias queda de espaldas al río.'); },
    till: function (S, g) { return sg(g) ? 'h_villeta' : 'vandpunkten'; } },
  { id: 'h_villeta', akt: 3, typ: 'slag', hyp: true, spel: 'slag', namn: 'La trampa de Villeta', datum: 'diciembre de 1868', ym: [1868, 12],
    krav: { slag: 'teknik', n: T.svard1868, text: 'Una victoria aquí termina la guerra si has guardado Técnica' },
    till: function (S, g, x, not) {
      if (!sg(g)) return 'vandpunkten';
      if (x.sp.teknik >= T.svard1868) return 'd_svard_1868';
      not.push('El cuerpo de Caxias está cercado, pero sin artillería suficiente para forzar una capitulación se abre paso por el Chaco (Técnica ' + x.sp.teknik + ' de ' + T.svard1868 + '). La guerra continúa.');
      return 'vandpunkten';
    } },
  { id: 'd_svard_1868', akt: 3, typ: 'dorr', slut: 'svard', ar: 1868, namn: 'Puerta: la Espada, 1868', kort: 'El cuerpo de Caxias queda atrapado en Villeta.' },
  // Vändpunkten: efter Ytororó och Villeta finns ingen dörr kvar som leder till seger. Spelet säger det, och uppdraget byts: nu räknas det som finns kvar (K.KVAR).
  // Den 8 december 1868 flyttades huvudstaden till Piribebuy, och med den arkivet, statskassan och tryckpressen.
  { id: 'vandpunkten', akt: 3, typ: 'val', kvar: true, namn: 'El punto de inflexión', datum: '8 de diciembre de 1868', ym: [1868, 12],
    kort: 'La guerra ya no se puede ganar. Entonces la pregunta es otra: ¿qué va a quedar cuando termine?',
    text: ['Contaste los batallones, y después los volviste a contar. La guerra ya no se puede ganar.', 'Entonces la pregunta es otra: ¿qué va a quedar cuando termine? Cuenta todo lo que pongas a salvo. Puede crecer, pero nunca disminuir, salgan como salgan las batallas.',
      'Esta noche la capital se muda a Piribebuy. Tres columnas van hacia allá en la oscuridad, y tienes una sola escolta para dar.'],
    svar: 'Ägaren spelade aldrig de slag i Panzer General som bara ledde till nederlag. Därför byter spelet uppdrag när kriget är förlorat: en mätare som bara kan stiga, i tre rader, och ett slut som beror på den. Den syns i högkvarteret från början. Byggt.',
    val: [
      { id: 'folk', text: 'La escolta para las familias', hjalp: 'Mujeres, viejos y heridos que caminan desde esta mañana.', till: 'avay', puls: ['folket', 0.8] },
      { id: 'press', text: 'La escolta para los tipógrafos', hjalp: 'Una imprenta es solo hierro. Estos seis hombres saben hacerla hablar.', till: 'avay', puls: ['folket', 0.8] },
      { id: 'arkiv', text: 'La escolta para el archivo', hjalp: 'Las carretas más pesadas. Llevan fronteras, tratados y nombres.', till: 'avay', puls: ['bordet', 0.8] }] },
  { id: 'avay', akt: 3, typ: 'slag', hist: 'nederlag', spel: 'slag', namn: 'Avay', datum: '11 de diciembre de 1868', ym: [1868, 12],
    svar: 'Slaget går inte att vinna i vanlig mening. Målet är att få ut så många som möjligt söderut, och varje tur som höjden hålls räknas också. Det kan se ut på två sätt: utan gevären från Cerrito slår flintlåsen klick i regnet, och då är det bäst att gå tidigt. Med dem går det att stanna och hålla anfallet nere med eld, så länge patronerna räcker. Byggt.',
    efter: function (S, g, x, not) { var d = S.mom && S.mom.avay; if (d && d.ute) not.push(d.ute.length ? 'Se salvaron de Avay: ' + d.ute.join(', ') + '.' : 'Casi nadie se salvó de Avay.'); delete S.flag.spencer; },
    till: function () { return 'lomas'; } },
  { id: 'lomas', akt: 3, typ: 'slag', hist: 'nederlag', spel: 'slag', namn: 'Lomas Valentinas', datum: '21–27 de diciembre de 1868', ym: [1868, 12],
    svar: 'Förbanden som kom undan vid Avay står med i linjen, med den styrka de hade kvar, och lite till. Har de patroner kvar till gevären från Cerrito följer de med. Slaget har två stormningar, den 21 och den 27, och däremellan några dagar då spelaren hinner med två saker av fyra. Pojkarna från Cerro León nämns, för de fanns där, men de blir aldrig förband som spelaren flyttar. Byggt.',
    efter: function (S, g, x, not) { var d = S.mom && S.mom.lomas; if (d && d.val && d.val.indexOf('pojkar') >= 0) poang(S, 'folk', 1, not, 'los muchachos y los heridos llegaron a Cerro León'); if (sg(g)) not.push('El cuartel general resiste. Los aliados tienen que tomar Asunción calle por calle.'); },
    till: function (S, g) { return sg(g) ? 'h_asuncion' : 'val_lopez'; } },
  { id: 'h_asuncion', akt: 3, typ: 'slag', hyp: true, namn: 'La defensa de Asunción', datum: 'enero de 1869', ym: [1869, 1],
    till: function () { return 'val_lopez'; } },
  { id: 'val_lopez', akt: 3, typ: 'val', namn: '¿Seguir a López o quedarse?', datum: 'fin de año, 1868–1869', ym: [1869, 1],
    kort: 'López cabalga hacia las sierras para armar un ejército nuevo con los que quedan. ¿Lo sigues?',
    text: ['A fin de año López cabalga al este, hacia las sierras, con un puñado de jinetes, para armar un ejército nuevo con los que quedan.', 'Tienes que decidirte esta noche.'],
    val: [
      { id: 'folj', text: 'Seguirlo a las sierras', hjalp: 'Como en la historia. La guerra continúa en la cordillera.', till: 'caxias', puls: ['svard', 0.4] },
      { id: 'stanna', text: 'Quedarse con el pueblo en Asunción', hjalp: '¿Y si…? La red intenta terminar la guerra desde adentro.', till: 'h_stanna', puls: ['folket', 1.2],
        krav: function (S, x) { return x.sp.folk >= T.folket; }, kravText: function (S, x) { return 'Exige apoyo del pueblo ' + T.folket + ' (tienes ' + x.sp.folk + ').'; } }] },
  { id: 'h_stanna', akt: 3, typ: 'scen', hyp: true, status: 'utkast', namn: 'Quedarse con el pueblo', datum: 'enero de 1869', ym: [1869, 1],
    kort: 'No cabalgas detrás de López. En Asunción están todos los que han leído los papelitos.',
    text: ['¿Y si…? No cabalgas tras López. En Asunción están el impresor, el teniente que duda y todos los que han leído los papeles bajo las puertas. Han estado esperando que alguien se quede.', 'Antes de dejar la llanura, López cabalga una última noche hasta el palacio vacío para buscar lo que no quiere dejar atrás. Es allí donde lo esperas, con una espada y todo lo que has aprendido.'],
    till: function () { return 'duellen'; } },
  { id: 'duellen', akt: 3, typ: 'samtal', hyp: true, lageFri: true, spel: 'duellen', namn: 'El duelo en el palacio', datum: 'enero de 1869', ym: [1869, 1],
    kort: 'Un duelo de espadas y palabras contra López: ¿por qué es el gobierno del pueblo el único camino?',
    svar: 'Duell i Monkey Island-stil. Bra argument gör ingen till en bättre fäktare, men den som håller ut så länge att alla argument blir sagda vinner över de tre som står runt omkring. Byggt.',
    utfall: [{ g: 'seger', t: 'Los argumentos se sostienen' }, { g: 'nederlag', t: 'López gana el duelo de palabras' }],
    till: function (S, g, x, not) { if (sg(g)) return 'd_folket'; not.push('López tiene respuesta para todo. Te llevan encadenado detrás de él a las sierras.'); return 'caxias'; } },
  { id: 'd_folket', akt: 3, typ: 'dorr', slut: 'folket', ar: 1869, namn: 'Puerta: el Pueblo', kort: 'Los guardias bajan las armas, y el pueblo termina la guerra.' },

  // ── Akt V: Cordilleran ──
  { id: 'caxias', akt: 4, typ: 'scen', status: 'utkast', namn: 'Caxias se va', datum: 'enero de 1869', ym: [1869, 1],
    kort: 'Los aliados entran en Asunción. El mariscal Caxias considera ganada la guerra y se vuelve a casa. El emperador lo ve de otra manera.',
    text: ['Enero de mil ochocientos sesenta y nueve. Los aliados entran en una Asunción casi vacía. El mariscal Caxias, enfermo y cansado de la guerra, la da por ganada: el ejército está vencido y la capital tomada. Pide dejar el mando y se vuelve a casa.', 'En Río de Janeiro el emperador lo ve de otro modo. El tratado dice que López debe irse, y López vive. En abril, el yerno del emperador, el conde de Eu, toma el mando del ejército.', 'En algún punto entre esos dos hombres se decide cómo va a terminar la guerra.'],
    till: function (S, g, x, not) { if (S.flag.brevet) return 'h_brevet'; return 'piribebuy'; } },
  { id: 'h_brevet', akt: 4, typ: 'scen', hyp: true, spel: 'kejsaren', namn: 'El emperador escucha', datum: 'marzo de 1869', ym: [1869, 3],
    kort: '¿Y si la carta llegó? Las listas terminan en la mesa del emperador.',
    text: ['¿Y si…? La carta llegó. Adentro estaban las listas: caídos, enfermos, muchachos con uniformes demasiado grandes, anotados por oficiales paraguayos que ya no creían en la guerra. Caxias las dejó sobre la mesa del emperador antes de retirarse.', 'El emperador cede en un punto. Cuando López esté preso, el ejército se irá a casa. No habrá cacería por las sierras de lo que queda de un pueblo.'],
    svar: 'Ett skrivbord, inte ett hov: bordet uppifrån i lampljus och av kejsaren bara händerna. Spelaren bläddrar i listorna, som handlar om det egna kriget, och sist kommer en pojkes namn, ålder och en för stor mössa. Pennan stryker en rad i ordern: jakten genom bergen. Omkring en minut, inga val. Byggt.',
    till: function () { return 'piribebuy'; } },
  { id: 'piribebuy', akt: 4, typ: 'slag', hist: 'nederlag', spel: 'slag', namn: 'Piribebuy', datum: '12 de agosto de 1869', ym: [1869, 8],
    svar: 'Ett räddningsslag. Staden går inte att hålla. Så länge kyrkan hålls står en ny vagn förspänd varje tur, sex sammanlagt, och spelaren bestämmer vad den ska lasta: människor, arkivet, tryckpressen eller marskalkens silver. Det som kommer ut räknas i det som finns kvar. Byggt.',
    efter: function (S, g, x, not) { var r = K.urPiribebuy(S), t = []; if (r.folk) t.push(r.folk === 1 ? 'una carreta con gente' : r.folk + ' carretas con gente'); if (r.arkiv) t.push(r.arkiv === 1 ? 'una carga del archivo' : r.arkiv + ' cargas del archivo'); if (r.press) t.push('la imprenta'); if (r.silver) t.push('la plata del mariscal'); not.push(t.length ? 'Salió de Piribebuy: ' + t.join(', ') + '.' : 'Nada salió de Piribebuy.'); },
    till: function (S, g, x, not) { if (S.flag.brevet) { not.push('Piribebuy ha caído, y a López lo apresan camino al este. El ejército no sigue hacia las sierras.'); return 'd_mildare'; } return 'acosta'; } },
  { id: 'd_mildare', akt: 4, typ: 'dorr', slut: 'mildare', ar: 1869, namn: 'Puerta: un final más benigno', kort: 'La guerra se pierde, pero termina en 1869. La batalla de Acosta Ñu nunca ocurre.' },
  { id: 'acosta', akt: 4, typ: 'scen', minne: true, spel: 'acosta', namn: 'Acosta Ñu', datum: '16 de agosto de 1869', ym: [1869, 8],
    kort: 'Un momento de memoria por los niños soldados y los ancianos que fueron obligados a pelear y murieron.',
    text: ['Dieciséis de agosto de mil ochocientos sesenta y nueve. El campo de Acosta Ñu.', 'Para darle tiempo a López de escapar, el general Caballero forma la retaguardia frente a todo el ejército aliado. Lo que queda para formar son sobre todo niños y ancianos. Resisten un día entero.', 'En el Paraguay, el dieciséis de agosto es el Día del Niño.', 'Esta batalla no se juega. Aquí no hay nada que ganar.'],
    svar: 'En enda stilla bild: slätten i gryningen, högt gräs, inga lik och inga kors. I gräset ligger en för stor mössa. Rojas och Bloom står långt borta med ryggen till och mössorna i handen, utan att säga något. Sist en rad om att barnens dag i Paraguay firas den 16 augusti till minne av dagen. Inga namn. Byggt.',
    till: function () { return 'cerro'; } },
  { id: 'cerro', akt: 4, typ: 'slag', hist: 'nederlag', namn: 'Cerro Corá', datum: '1 de marzo de 1870', ym: [1870, 3],
    efter: function (S, g, x, not) { if (sg(g)) not.push('Los restos del ejército se abren paso hacia el norte.'); },
    till: function (S, g) { return sg(g) ? 'h_cerro' : 'd_historia'; } },
  { id: 'h_cerro', akt: 4, typ: 'slag', hyp: true, namn: 'La ruptura', datum: 'marzo de 1870', ym: [1870, 3],
    svar: 'Inget eget slut. Det förblir en variant av det historiska slutet, men får en egen kritbild: klassrummet med en tom bänk och dörren på glänt. Ingen fanfar. Byggt.',
    efter: function (S, g) { if (sg(g)) S.flag.exil = true; },
    till: function () { return 'd_historia'; } },
  { id: 'd_historia', akt: 4, typ: 'dorr', slut: 'historia', ar: 1870, namn: 'Puerta: el final histórico', kort: 'Cerro Corá, 1 de marzo de 1870. Como pasó de verdad.' }
];
var NOD = {};
N.forEach(function (n, i) { n.ord = i; NOD[n.id] = n; });
K.NODER = N;
K.nod = function (id) { return NOD[id] || null; };

// ═════════ Sluten ═════════
K.SLUT = {
  svard: { namn: 'La Espada', rubrik: 'La victoria militar', tal: 'slut_militar', status: 'utkast' },
  bordet: { namn: 'La Mesa', rubrik: 'La victoria diplomática', tal: 'slut_diplomati', status: 'utkast' },
  folket: { namn: 'El Pueblo', rubrik: 'La democracia', tal: 'slut_demokrati', status: 'utkast' },
  mildare: { namn: 'Un final más benigno', rubrik: 'Un final más benigno', tal: 'slut_mildare', status: 'utkast' },
  historia: { namn: 'El final histórico', rubrik: 'Como pasó de verdad', tal: 'slut_historia', talExil: 'slut_exil', status: 'utkast' },
  dolt: { namn: 'Final oculto', rubrik: 'El final oculto', tal: 'slut_dolt', status: 'utkast', svar: 'En kort spelbar scen i det tomma klassrummet: man får svampen och kritan, suddar och ritar vad man vill, och sedan läser lärarens röst talet. Nästa gång spelet startas står teckningen kvar på tavlan. Byggt.' }
};
K.SLUTORDNING = ['svard', 'bordet', 'folket', 'mildare', 'historia', 'dolt'];
K.doltOppet = function (sett) { return !!(sett && sett.svard && sett.bordet && sett.folket); };

// ═════════ Uppdragen som knackar på ═════════
// vid = de noder där uppdraget kan knacka på (när noden står på tur). axel = Pulsens väg.
K.UPPDRAG = [
  { id: 'templet', akt: 0, axel: 'svard', namn: 'El chamán y el templo', vid: ['corrientes', 'riachuelo'], status: 'klar', moment: 'askstenen', langd: 'cerca de un cuarto de hora', svar: 'Ett äventyr i fem moment: floden, djungeln, lägret, templet och närstriden. El Pombero har åskstenen och byter den mot sake. Byggt.',
    kort: 'A través del río Apa entre yacarés y pirañas, por la selva, derecho a un campamento de cazadores, abajo en el templo y al final un cuerpo a cuerpo. El Pombero tiene la piedra del trueno, y tiene sed.',
    besok: { titel: 'Tamói, un viejo payé', plats: 'El viejo maestro del payé Arandú, de los montes al norte del río Apa', figur: 'halmhatt', halsning: "Mba'éichapa, che ra'y.", halsningSv: '¿Cómo estás, hijo mío? (guaraní)',
      halsningEs: '¿Cómo estás, hijo mío?', textEs: 'Lejos hacia el norte, donde el río baja de la montaña, hay una casa de piedra más vieja que los españoles. Allí está la piedra del trueno de Tupã. Los que fueron a llevársela siguen allí, y no duermen. Pero quien lleve la piedra a casa lleva el trueno consigo. Y lleven algo fuerte para beber. No lo digo por mí.',
      text: 'Lejos hacia el norte, donde el río baja de la montaña, hay una casa de piedra más vieja que los españoles. Allí está la piedra del trueno de Tupã. Los que fueron a llevársela siguen allí, y no duermen. Pero quien lleve la piedra a casa lleva el trueno consigo. Y lleven algo fuerte para beber. No lo digo por mí.',
      ja: 'Enviar a la tropa de élite', nej: 'Ahora no' },
    lyckat: { text: 'Rojas vuelve con una piedra envuelta en un poncho y una mirada que no invita a preguntar. Los artilleros de Humaitá aseguran después que los cañones suenan distinto.', fn: function (S, not) { S.flag.templet = true; poang(S, 'teknik', 1, not, 'La piedra del trueno de Tupã acompaña a la artillería'); } },
    misslyckat: { text: 'La patrulla vuelve sin la piedra y no quiere hablar de lo que vio. Tamói solo asiente, como si lo hubiera esperado.' } },
  { id: 'urquiza', akt: 0, axel: 'bordet', namn: 'Urquiza en Entre Ríos', vid: ['riachuelo', 'val_kolonn'], status: 'klar', moment: 'urquiza', langd: 'de cinco a diez minutos', med: ['rojas'],
    dyrt: 'Unos cientos se volvieron a casa, y Rojas tuvo que cabalgar toda la noche para escapar.',
    kort: 'Detrás de las líneas: lograr que los jinetes de Urquiza se nieguen a marchar contra el Paraguay.',
    svar: 'Båda i en kedja: smyg mellan lägereldarna och tjuvlyssna vid tre av dem, sedan ett samtal med en gammal förman vid den sista, med det man har hört som argument. Upptäckt ger flykt till häst, utan strid. Färdiga svar. Det är Rojas som både lyssnar och sköter snacket: han är ful nog att sprida rykten, dra nödlögner och spela på alla psykologiska strängar. Byggt.',
    besok: { titel: 'Un jinete de Entre Ríos', plats: 'Poncho, espuelas y una carta cosida en la montura', figur: 'hatt', halsning: 'Buenas noches, señor.', halsningSv: 'Buenas noches, señor.',
      text: 'El general Urquiza le ha prometido a Mitre su caballería, pero los jinetes no han prometido nada. Han peleado contra Buenos Aires toda su vida, y ahora tienen que morir por Buenos Aires en una guerra contra ustedes. Manden a algunos que sepan hablarles alrededor de los fogones, y se volverán a sus casas.',
      ja: 'Enviar a la tropa de élite', nej: 'Ahora no' },
    lyckat: { text: 'Tres noches después el campamento está medio vacío. Los jinetes se han vuelto a casa en grupos de diez y de veinte, y ningún oficial se atreve a detenerlos.', fn: function (S, not) { S.flag.urquiza = true; poang(S, 'dipl', 1, not, 'Entre Ríos se niega a marchar'); not.push('La columna que no conduces tú en el río Uruguay la tendrá más fácil.'); } },
    misslyckat: { text: 'Reconocen a la tropa de élite, que tiene que cabalgar para salvar la vida. Los jinetes de Urquiza marchan, descontentos pero en orden.' } },
  { id: 'pombero', akt: 1, axel: 'folket', namn: 'La noche en el monte del Chaco', vid: ['bellaco', 'tuyuti', 'samtal_mitre'], status: 'klar', moment: 'natten', langd: 'unos cinco minutos', med: ['rojas'],
    dyrt: 'Rojas trajo a sus hombres de vuelta, pero no duerme en varias noches.',
    kort: 'Una patrulla se pierde y algo silba en la oscuridad. El Pombero tiene sus propias reglas.',
    svar: 'En kort berättelse med val och krypande skräck: visslingar, mörker, vilsenhet, så att man nästan ser sig om i rummet. Vissla tillbaka, håna eller lämna tobak, honung och caña. Offergåvan gör inte natten ofarlig, men den behöver inte bli splatter; närstriden får den som har brutit reglerna. Utgången räknas i kriget (folkets stöd). Byggt, utom närstriden för den som bryter reglerna: där slutar natten illa utan strid tills vidare.',
    besok: { titel: 'El cabo Ayala', plats: 'Pálido, y mira por encima del hombro', figur: 'kepi', halsning: 'Con permiso, señor.', halsningSv: 'Con permiso, señor.',
      text: 'La patrulla no volvió del monte del Chaco. Los que estábamos de guardia solo oímos un silbido, largo y bajo, y después nada. Los viejos dicen que hay que dejar tabaco y caña, y nunca contestar el silbido. El teniente Rojas dice que piensa entrar a buscarlos.',
      ja: 'Que entre Rojas', nej: 'Ahora no' },
    lyckat: { text: 'Rojas encuentra a la patrulla al amanecer, ilesa y muy callada. Lo que pasó en el monte no lo cuenta nunca, pero desde esa noche siempre hay un poco de tabaco sobre un tocón fuera del campamento.', fn: function (S, not) { poang(S, 'folk', 1, not, 'los soldados duermen más tranquilos'); } },
    misslyckat: { text: 'Rojas sale del monte solo, sin sombrero y con las costillas rotas. La patrulla encuentra sola el camino a casa dos días después. Ninguno quiere hablar del asunto.' } },
  // Upproren i de argentinska provinserna kom efter Curupayty (Varelas proklamation är från december 1866)
  { id: 'pampan', akt: 1, axel: 'bordet', namn: 'Bajar a la pampa', vid: ['val_curupayty', 'koleran', 'medlarna'], status: 'klar', moment: 'pampan', langd: 'de cinco a diez minutos', med: ['takeda', 'rojas'],
    dyrt: 'Varela quedó dueño del campo, pero costó demasiados jinetes, y Takeda volvió con una bala en el hombro.',
    kort: 'Felipe Varela levanta las provincias contra Mitre y quiere la paz con el Paraguay. Ayúdalo, y la paz será más fácil de ganar.',
    svar: 'Ritt och sedan strid, ingen förhandling. I ritten får man tänka efter: hästarna kan inte jagas hur som helst, de behöver vatten och har en begränsad ork. Striden är lansar mot gevär, i skydd av dammet och medan fienden laddar om. Byggt.',
    besok: { titel: 'Un montonero de Cuyo', plats: 'Cubierto de polvo tras semanas de pampa, con una proclama en el cinto', figur: 'hatt', halsning: '¡Viva la Unión Americana!', halsningSv: '¡Viva la Unión Americana!',
      text: 'El coronel Felipe Varela levanta las provincias contra Mitre. En su proclama dice paz y amistad con el Paraguay. Pero las lanzas no alcanzan contra los fusiles. Ayúdennos con gente que sepa de pelea, y Mitre tendrá otra cosa en qué pensar.',
      ja: 'Enviar a la tropa de élite al sur', nej: 'Ahora no' },
    lyckat: { text: 'La tropa de élite cabalga con los montoneros durante seis semanas. Cuando vuelve, Mitre ha tenido que sacar regimientos del frente, y en Buenos Aires los diarios hablan de paz.', fn: function (S, not) { S.flag.varela = true; poang(S, 'dipl', 2, not, 'las provincias se levantan contra la guerra'); } },
    misslyckat: { text: 'Aplastan la rebelión antes de que llegue la tropa de élite. Dan la vuelta en el río y cabalgan a casa con las manos vacías.' } },
  { id: 'lappar', akt: 2, axel: 'folket', namn: 'Los papelitos', vid: ['koleran', 'medlarna', 'tuyuti2', 'humaita'], status: 'klar', moment: 'lappar', langd: 'cerca de un cuarto de hora', med: ['gomez', 'rojas'],
    dyrt: 'Quedan dos de tres, y costó noches que nadie tenía.',
    kort: 'Papelitos bajo las puertas y una imprenta en un sótano: el movimiento en Asunción toma forma.',
    svar: 'Peka-och-klicka i tre korta kapitel (tryckpressen i källaren, torget och porten vid palatset), fem till tio minuter var. I varje kapitel lär man känna och hjälper en människa; de tre står sedan runt omkring i duellen. Argumenten hittas här, och fler kan fås vid andra tillfällen, framför allt natten i tältet. Byggt, men kapitlen är kortare än fem minuter var.',
    besok: { titel: 'Un papelito bajo la puerta', plats: 'Papel barato, y tinta corrida', figur: 'kuvert', halsning: 'Esta noche. Detrás de la imprenta. Venga solo.',
      text: 'Alguien ha empezado a dejar papelitos en Asunción: debajo de las puertas, en los libros de salmos, en el bolsillo de un uniforme tendido a secar. Hacen preguntas que nadie se atreve a hacer en voz alta. Este es el primero dirigido a usted.',
      ja: 'Ir allá', nej: 'Quemar el papelito' },
    lyckat: { text: 'Detrás de la imprenta esperan siete personas y un farol. Nadie dice su nombre. Cuando te vas de ahí, llevas tres argumentos, dos direcciones y la sensación de que esto es más grande de lo que creías.', spelat: 'Un impresor, una mujer en la plaza y un teniente en el portón. Ninguno de ellos sabe cómo se llaman los otros.',
      fn: function (S, not, data) { K.laga(S); S.flag.lappar = true; poang(S, 'folk', 2, not, 'la red en Asunción toma forma'); var n0 = S.arg.length; ((data && data.hjalpta) || ['tidningen', 'folket', 'soldater']).forEach(function (a) { if (S.arg.indexOf(a) < 0) S.arg.push(a); }); if (S.arg.length > n0) not.push('Te llevas ' + (S.arg.length - n0) + ' argumentos de los que ayudaste.'); } },
    misslyckat: { text: 'Alguien avisó a la policía. Ves los faroles a tiempo y pasas de largo como si fueras a otra parte. Los papeles dejan de llegar por un tiempo.' } },
  { id: 'krut', akt: 2, axel: 'svard', namn: 'El polvorín de Tuyutí', vid: ['medlarna', 'tuyuti2'], status: 'klar', moment: 'krut', langd: 'de cinco a diez minutos', med: ['villalba', 'bloom', 'takeda'],
    dyrt: 'El polvorín voló, pero el disparo de Villalba despertó al campamento.',
    kort: 'Entrar a escondidas en el campamento aliado y volar el depósito la noche antes del ataque.',
    svar: 'Tidspussel med ett enda skott: spana på vakternas ronder i kikaren, ge var och en av de fyra en väg och ett klockslag, se planen rulla, och Villalba har en kula om något går snett. Det ska förklaras väl, så att ingen undrar vad man ska göra: man får tid att titta och läsa innan något sätter igång. Byggt.',
    besok: { titel: 'Cabo Elena Villalba', plats: 'La tiradora ha pasado tres días en el pasto frente a las líneas aliadas', figur: 'hatt', halsning: 'Mi señor.', halsningSv: 'Mi señor.',
      text: 'He contado los carros. Toda su pólvora está en un solo depósito en medio del campamento de Tuyutí, y la guardia se releva a medianoche. Deme cuatro hombres y una noche oscura, y el general Barrios atacará un campamento sin pólvora.',
      ja: 'Darle la noche', nej: 'Ahora no' },
    lyckat: { text: 'El estruendo se oye hasta Humaitá. Cuando Barrios ataca al amanecer, la mitad de la artillería aliada está sin pólvora.', fn: function (S, not) { S.flag.krut = true; poang(S, 'teknik', 1, not, 'la pólvora aliada ya no existe'); flyttaLage(S, 1, not, 'El campamento de Tuyutí se queda sin pólvora.'); } },
    misslyckat: { text: 'Un centinela tose en el momento equivocado. Villalba trae a todos de vuelta, pero el polvorín sigue en pie.' } },
  { id: 'cerrito', akt: 2, axel: 'svard', namn: 'La incursión en Cerrito', vid: ['kanoterna', 'humaitas_fall'], status: 'klar', moment: 'cerrito', langd: 'unos diez minutos', med: ['takeda', 'rojas', 'bloom'],
    dyrt: 'Los cajones llegaron, pero no todos, y alguien tuvo que pagarlo.',
    kort: 'Desembarca en silencio en la isla donde se juntan los ríos y saca tantos fusiles de repetición como aguanten las canoas.',
    svar: 'Vad om. Ön tas aldrig och blockaden består. Takeda smyger och slår ut rätt vakter: fyra ropar till varandra, och bara en av dem går att ersätta. Sedan bär kanotfolket lådor medan spelaren säger ner och upp, väljer gevär eller patroner och bestämmer när det är nog. Sist en flykt i kanot, där varje låda gör dem långsammare. Gevären används vid Avay. Cerrito var Brasiliens bas från 1866, med arsenal, varv, kyrka och sjukstuga, och Spencers karbiner fanns i den brasilianska armén. Att de låg just där är påhittat. Byggt.',
    besok: { titel: 'Doña Jacinta', plats: 'Vivandera de Corrientes. Vende tabaco a todo el que pueda pagar', figur: 'sjal', halsning: 'Buenas noches, señor.', halsningSv: 'Buenas noches, señor.',
      text: 'Yo vendo tabaco en Cerrito, la isla donde se juntan los dos ríos. La semana pasada desembarcaron cajones de Boston. Carabinas que se cargan por atrás, con siete tiros en el depósito y cartuchos de metal. Los centinelas son muchachos cansados que se llaman entre sí para no dormirse. La isla no la van a tomar nunca. Pero en una noche oscura el almacén no queda tan lejos del juncal.',
      ja: 'Enviar a la tropa de élite', nej: 'Ahora no' },
    lyckat: { text: 'Al amanecer la gente de las canoas lleva cajones por el juncal. Bloom abre el primero, carga, apunta a una palmera y dispara siete veces sin recargar. Por un rato nadie dice nada.', spelat: 'Los cajones ya están en casa. Bloom dispara siete tiros a una palmera sin recargar, y por un rato nadie dice nada.',
      fn: function (S, not, data) { var d = data && data.forband ? data : { forband: 2, skott: 4 }; S.flag.spencer = { n: Math.max(1, Math.min(3, d.forband)), skott: Math.max(1, Math.min(8, d.skott)) }; not.push((S.flag.spencer.n === 1 ? 'Un batallón' : S.flag.spencer.n === 2 ? 'Dos batallones' : 'Tres batallones') + ' podrá tener fusiles de repetición. Los cartuchos alcanzan para una sola batalla, y en Paraguay no se pueden hacer nuevos. El general Caballero los guarda bajo llave. Piensa esperar a que llueva.'); } },
    misslyckat: { text: 'Las canoas vuelven vacías. Doña Jacinta se encoge de hombros y dice que al menos el tabaco está seco.' } },
  { id: 'bron', akt: 3, axel: 'svard', namn: 'El puente de Ytororó', vid: ['ytororo'], status: 'klar', moment: 'bron', langd: 'unos minutos', med: ['bloom'],
    dyrt: 'Bloom estaba demasiado cerca cuando estalló.',
    kort: 'Minar el puente antes de que cruce el cuerpo de Caxias.',
    svar: 'Ja, ett val i sista stund. Laddningarna läggs på natten; på morgonen ser man Caxias soldater komma med stubintråden i handen. Spräng i rätt ögonblick och kåren delas, eller låt bron stå så hinner fler av de egna hem (folkets stöd). Inget val är fel, och man får inte veta vad det andra hade gett. Byggt.',
    besok: { titel: 'El capitán Medina, de los ingenieros', plats: 'Con barro hasta las rodillas y un barril de pólvora bajo el brazo', figur: 'kepi', halsning: 'Señor.', halsningSv: 'Señor.',
      text: 'Caxias nos ha rodeado por el Chaco, desembarcó a nuestra espalda y viene del norte. Hay un solo puente sobre el arroyo Ytororó. Deme una noche y lo mino. Si volamos en el momento justo, su cuerpo queda partido, una mitad de cada lado.',
      ja: 'Minar el puente', nej: 'Ahora no' },
    lyckat: { text: 'Las cargas están en su lugar antes del alba, secas y bien escondidas.', spelat: 'Fue como tú elegiste junto al arroyo.',
      fn: function (S, not, data) { if (data && data.star) { S.flag.bron_star = true; poang(S, 'folk', 1, not, 'la gente de los pueblos cruzó el puente'); } else { S.flag.bron = true; flyttaLage(S, 1, not, 'El puente de Ytororó voló.'); } } },
    misslyckat: { text: 'La lluvia llega antes que la mecha. La pólvora está mojada cuando los brasileños alcanzan el puente.' } },
  { id: 'typen', akt: 3, axel: 'folket', namn: 'El tipo sospechoso del puerto', vid: ['avay', 'lomas', 'val_lopez'], status: 'klar', moment: 'typen', langd: 'unos cinco minutos', med: ['rojas'],
    dyrt: 'Uno de los nombres era falso, y a Rojas le atravesaron la manga de un balazo al salir de ahí.',
    kort: 'Sabe dónde duerme López y qué guardias dudan. Quiere que le paguen en yerba y miente en casi todo.',
    svar: 'Ja på båda. Ett samtal där man måste skilja lögn från sanning, med påståenden som går att pröva mot vad man själv har varit med om i kriget. Varje fråga kostar en säck yerba som annars hade gått till soldaterna. Rojas sköter snacket. Byggt.',
    besok: { titel: 'Un hombre que se hace llamar Don Nadie', plats: 'El puerto de Asunción. Huele a caña y a loción cara', figur: 'cylinder', halsning: 'Psst. Amigo.', halsningSv: 'Psst. Amigo.',
      text: 'Yo sé cosas. Sé dónde duerme el mariscal, qué guardias han dejado de creer y quién lleva las llaves del palacio. Miento en casi todo, pero en esto no. Mi precio es yerba. Mucha yerba.',
      ja: 'Pagarle', nej: 'Dejarlo ahí' },
    lyckat: { text: 'La mitad de lo que dice es invento. La otra mitad son tres nombres de la guardia del palacio, y los tres son ciertos.', fn: function (S, not) { S.flag.typen = true; poang(S, 'folk', 2, not, 'tres nombres en la guardia del palacio'); } },
    misslyckat: { text: 'Se lleva la yerba y desaparece en el barco de la mañana. Los nombres que te dio son de dos muertos y un caballo.' } },
  { id: 'brevet', akt: 4, axel: 'bordet', namn: 'La carta a Caxias', vid: ['caxias'], status: 'klar', moment: 'brevet', langd: 'unos cinco minutos', med: ['gomez'],
    dyrt: 'La carta llegó, pero la habían leído en el camino, y Gómez tuvo que responder por ello.',
    kort: 'Hacer llegar pruebas de que el ejército está vencido, para que Caxias tenga más peso ante el emperador, que quiere continuar.',
    svar: 'Ett pussel om tillit: vid varje led två möjliga bärare att iaktta en stund innan man väljer, och ett fel val märks först längre fram. Kapten Gómez bär det första ledet; hennes ärlighet är en styrka. Det får vara svårt, men ledtrådarna ska räcka för den som tittar noga. Byggt.',
    besok: { titel: 'El teniente Ocampos', plats: 'Ha cabalgado toda la noche', figur: 'kepi', halsning: '¿Puedo hablar con franqueza?', halsningSv: '¿Puedo hablar con franqueza?',
      text: 'Se dice que el mariscal Caxias quiere volver a su casa, y que el emperador quiere seguir hasta que no quede nadie en pie. Tengo listas: caídos, enfermos, muchachos con uniformes demasiado grandes. Si esas listas llegan a Caxias antes de que se vaya, puede ponerlas sobre la mesa del emperador. Alguien tiene que llevarlas a través de las líneas.',
      ja: 'Enviar a la tropa de élite con la carta', nej: 'Ahora no' },
    lyckat: { text: 'La carta cambia de manos cuatro veces: una lavandera, un capellán, un ayudante que finge no ver. La quinta mano es la del mariscal.', fn: function (S, not) { S.flag.brevet = true; not.push('La carta ha llegado a Caxias.'); } },
    misslyckat: { text: 'Al correo lo detienen en el tercer puesto. Las listas van a parar a un cajón, en poder de un oficial que nunca las lee.' } },
  { id: 'sjukhuset', akt: 4, axel: 'folket', namn: 'El hospital de Piribebuy', vid: ['piribebuy'], status: 'klar', moment: 'sjukhuset', langd: 'unos diez minutos',
    kort: 'Rojas y Bloom sacan a los heridos antes del asalto a la ciudad. Bloom carga a un niño pequeño, con los dientes apretados y una lágrima en el rabillo del ojo.',
    svar: 'Gómez plåstrar om barnen i ett minispel med bandage, där den som är tyst behöver hjälp först. Bloom och Takeda bär. Villalba rasar i köket och bryter ihop i Blooms famn, och sedan lyfter hon upp flickan i hörnet. Hon bär också ut en sårad brasiliansk fånge. Vid dörren ställer sig Rojas framför en brasiliansk förtrupp, som släpper förbi dem och ljuger för sitt befäl att sjukhuset var tomt. I det mildare slutet står flickan på perrongen. Styrningen på bakvägen, att spelaren håller kvar under omfamningen och fångens replik vid dörren är Claudes val och kan ändras. Se docs/SJUKHUSET.md. Byggt.',
    besok: { titel: 'Doña Isabel', plats: 'El hospital de Piribebuy. Ya se oyen los cañones desde el oeste', figur: 'sjal', halsning: 'Con todo respeto, señor.', halsningSv: 'Con todo respeto, señor.',
      text: 'Aquí hay cientos de heridos y enfermos, y la ciudad no aguanta un día más. Tengo camillas pero no quien las cargue, y una salida trasera que se hace barro cuando llueve. No pido soldados que sepan pelear. Pido algunos que sepan cargar.',
      ja: 'Enviar a Rojas y a Bloom', nej: 'No hay tiempo' },
    lyckat: { text: 'Sin combate, sin música. Solo la lluvia, los pasos en el barro y los cañones que se acercan. Rojas va primero y muestra el camino. Bloom carga a una criatura en las manos que han quebrado espinazos, con los dientes apretados, con una lágrima en el rabillo del ojo que nadie finge ver. Cuando la última camilla cruza la loma, se queda un momento parado con las manos vacías.', spelat: 'Antes del alba la última carreta ha cruzado la loma. En Piribebuy queda vacío un galpón largo con techo de paja.', fn: function (S, not) { S.flag.sjukhus = true; poang(S, 'folk', 1, not, 'nadie quedó en el hospital'); } },
    misslyckat: { text: 'Alcanzan a sacar a la mayoría. No a todos. Bloom no dice nada en el camino de vuelta, y nadie pregunta.' } }
];
// Elitstyrkan. Alla fem är alltid med; uppdragets "med" är de som bär det och får erfarenheten.
K.ELIT = { rojas: 'Teniente Rojas', villalba: 'Cabo Villalba', bloom: 'Sargento Bloom', gomez: 'Capitana Gómez', takeda: 'Takeda' };
// Personliga föremål från omvägar. De hjälper i ett senare uppdrag.
K.SAKER = {
  kikare: { namn: 'El catalejo del capataz', agare: 'villalba', hjalper: 'krut', text: 'Un catalejo de bronce de Entre Ríos. Con él se ven las rondas de los guardias del polvorín desde el primer momento.' },
  yerba: { namn: 'Tres bolsas de yerba de Cuyo', agare: 'rojas', hjalper: 'typen', text: 'Las mandó la gente de Varela. Las tres primeras preguntas al tipo del puerto no cuestan la yerba de los soldados.' },
  stubin: { namn: 'Un rollo de mecha inglesa', agare: 'bloom', hjalper: 'bron', text: 'Sacado del depósito de Tuyutí. Arde parejo, así que es más fácil acertar el momento en el puente.' },
  sigill: { namn: 'El sello del impresor', agare: 'gomez', hjalper: 'brevet', text: 'Un pequeño sello de plomo del sótano de Asunción. Quien lo reconoce es amigo: se puede poner a prueba a uno de los mensajeros.' },
  tobak: { namn: 'Una bolsita de tabaco negro', agare: 'rojas', hjalper: 'pombero', text: 'De los fogones de Entre Ríos. Conviene tenerla si uno se encuentra con alguien que fuma en la oscuridad.' }
};
var UPP = {};
K.UPPDRAG.forEach(function (u) { UPP[u.id] = u; });
K.uppdrag = function (id) { return UPP[id] || null; };

// Frågor som gäller hela spelet och inte en enskild nod
K.FRAGOR = [
  { svar: 'Dörrarnas svårighet: lagom svårt tills vidare. En uppmärksam spelare bör lyckas första gången ungefär: det mildare slutet 1869 en av tre, folket eller svärdet de sena åren en av tio, bordet 1866 en av tjugo, svärdet 1865 en av tjugo. Trösklarna är inte omräknade än och behöver speltestas av människor.' },
  { svar: 'Sparade poäng i slagen: ja. De poäng som annars räknas mot en dörr får läggas på ett slag för att göra det lättare, och räknas sedan inte längre mot dörren. Forskade tekniker i teknikträdet förbrukas inte, de finns kvar. Byggt: varje poäng ger 10 prestige, högst tre per slag.' },
  { svar: 'Storkartan finns kvar som överblick. Chile, Bolivia, Peru och Ecuador skiftar färg efter hur de står gentemot Paraguay och gentemot alliansen, så att man snabbt ser var diplomatin behöver resurser. Varje land som allierad kan ge olika fördelar, för något kanske trupper. Byggt: Bolivia ger trupper, Peru teknik, Chile prestige i slagen och Ecuador diplomati.' },
  { svar: 'Den nya diplomatin (AI-samtal i flera rundor) kommer in när Bordet får besök: man förhandlar själv med ett land och skickar sändebud till de andra, och resultatet syns som färger på storkartan. Samtalet med Mitre och Medlarna förblir egna stunder. Byggt, med färdiga repliker eller fritt samtal med AI.' },
  { svar: 'Elituppdragen får början, mål och ett av tre slut: lyckat, lyckat men dyrt (någon är skadad och svagare nästa gång) eller misslyckat (kriget går vidare). Ett moment får göras om men drar ner resultatet till dyrt. Alla i styrkan är alltid med, eftersom brevet till Caxias och sjukhuset behöver dem. Omvägar, extra tält och utforskande kan ge fler strider med erfarenhetspoäng som höjer färdigheterna, och personliga föremål som hjälper i senare uppdrag. Byggt.' },
  { svar: 'Knappen Hoppa över finns kvar för spelarna men måste förtjänas: den visas efter tre misslyckanden och ger det sämsta resultatet utan belöning. Ett moment man redan klarat får hoppas över fritt. Medan vi bygger finns den alltid. Byggt, och styrs av K.BYGGE i ft_krig.js.' },
  { svar: 'Det äldre slagläget (slag.html) och den äldre diplomatisidan städas bort när ersättarna fungerar och har provats. Först ska hela spelet bli ett. Om någon del senare är värd att bryta ut till något eget är en senare fråga. Inte gjort.' },
  { svar: 'Ett förlorat slag vid Curupayty öppnar en egen gren med två vägar. Antingen rycker fienden fram mycket snabbt och kriget är förlorat redan 1867. Eller, om man har brytt sig om folket och samlat Folkets stöd, reser sig folket, och tillsammans med demokratirörelsen får man chansen att övertyga López att lämna ifrån sig makten. Byggt: Linjen brister, Resningen och två nya dörrar.' },
  { svar: 'Besökarna och uppdragsgivarna får röster: spanska med svensk text, och de skrivs in i röstmanuset. Shamanen talar guaraní, med svensk text och spansk text under. Byggt för uppdragsgivarna, samtalen, duellen och momentens inledningar. Pulsens besökare är inte inspelade än.' },
  { svar: 'Omspel: spelet ska vara svårt, så ett slag får ett enda försök. Sparfunktionen tas upp senare: hård men rättvis, så att man vill spela vidare även efter en förlust och inte avinstallerar i ilska. Byggt så långt: ett försök per slag på kartan. Sparningen är byggd: man får spara, under vilket namn som helst och hur många gånger som helst, när ett elituppdrag har tagit slut och före ett slag om lägret är väl lagt. Annars inte.' }
];

// ═════════ Tillståndet ═════════
K.nytt = function () {
  return { v: 1, pos: 'prolog', steg: 0, logg: [], res: {}, val: {}, flag: {}, upp: {}, bonus: { teknik: 0, dipl: 0, folk: 0 }, lage: 0, slut: null, senast: [], rapp: {}, mot: { egen: 0, fiende: 0 }, arg: [], mom: {}, tunn: 0, fors: {}, insats: {}, elit: { xp: {}, saker: [], skadad: null } };
};
// ext = det som kommer utifrån: Pulsens steg, forskning och fördrag.
// { svard, bordet, folket, ordning: [axlar], tekKrig, tekFolk, fordrag, bolivia }
K.sparat = function (S, ext) {
  ext = ext || {};
  return {
    teknik: (ext.svard || 0) + S.bonus.teknik + Math.min(4, ext.tekKrig || 0) + (ext.allierade && ext.allierade.peru ? 1 : 0),
    dipl: (ext.bordet || 0) + S.bonus.dipl + 2 * Math.min(3, ext.fordrag || 0) + (ext.allierade && ext.allierade.ecuador ? 1 : 0),
    folk: (ext.folket || 0) + S.bonus.folk + Math.min(2, Math.floor((ext.tekFolk || 0) / 2))
  };
};
K.laga = function (S) { if (!S.mot) S.mot = { egen: 0, fiende: 0 }; if (!S.arg) S.arg = []; if (!S.mom) S.mom = {}; if (!S.tunn) S.tunn = 0; if (!S.rapp) S.rapp = {}; if (!S.fors) S.fors = {}; if (!S.insats) S.insats = {}; if (!S.elit) S.elit = { xp: {}, saker: [], skadad: null }; return S; };
function xav(S, ext) { ext = ext || {}; return { sp: K.sparat(S, ext), bolivia: !!ext.bolivia, allaFyra: !!ext.allaFyra, ordning: ext.ordning || [] }; }
K.nu = function (S) { return NOD[S.pos]; };
K.status = function (n) {
  if (n.status) return n.status;
  if (n.typ === 'slag' || n.typ === 'moment') return n.spel ? 'klar' : 'skiss';
  return 'klar';
};
K.spelbar = function (n) { return !!n.spel; };
// De utfall spelaren kan välja mellan när en nod avgörs utan att spelas
K.utfall = function (n) {
  if (n.utfall) return n.utfall;
  return ['lysande', 'seger', 'taktisk', 'nederlag'].map(function (g) { return { g: g, t: K.GRAD[g], hist: n.hist === g }; });
};
K.alternativ = function (S, ext) {
  var n = K.nu(S), x = xav(S, ext);
  if (!n || n.typ !== 'val') return [];
  return n.val.map(function (v) {
    var oppen = !v.krav || !!v.krav(S, x);
    return { id: v.id, text: v.text, hjalp: v.hjalp, oppen: oppen, krav: oppen || !v.kravText ? '' : (typeof v.kravText === 'function' ? v.kravText(S, x) : v.kravText) };
  });
};
// Vad noden kräver av sparade poäng för att en seger ska öppna dörren (visas i förväg)
K.kravNu = function (S, ext) {
  var n = K.nu(S); if (!n || !n.krav) return null;
  var sp = K.sparat(S, ext);
  return { text: n.krav.text + ' ' + n.krav.n + ' (tienes ' + sp[n.krav.slag] + ').', ok: sp[n.krav.slag] >= n.krav.n };
};
function ga(S, id) {
  var m = NOD[id]; if (!m) throw new Error('Nodo desconocido: ' + id);
  S.pos = id;
  if (m.typ === 'dorr') S.slut = { typ: m.slut, ar: m.ar, dorr: id, exil: m.slut === 'historia' && !!S.flag.exil, sjukhus: !!S.flag.sjukhus, tidigt: !!m.tidigt };
}
// Avgör noden som står på tur. grad = betyget (slag, moment, samtal) eller null (scen).
K.avgor = function (S, grad, ext) {
  var n = K.nu(S), not = [];
  if (!n || S.slut) return not;
  var kvar0 = S.kvar0 || K.kvar(S); delete S.kvar0;      // S.kvar0: hur det stod innan momentet rapporterade det som kom undan
  if (n.typ === 'val' || n.typ === 'dorr') throw new Error('El nodo ' + n.id + ' no se decide con una nota');
  if (n.typ === 'scen') grad = null;
  else if (!(grad in RANG)) throw new Error('Nota desconocida: ' + grad);
  if (grad && n.typ === 'slag' && S.tunn) S.tunn = 0;
  if (grad) {
    S.res[n.id] = grad;
    if (!n.lageFri) {
      if (n.hyp) { if (sg(grad)) flyttaLage(S, 1, not, 'Una batalla que nunca ocurrió, y la ganaste.'); }
      else if (n.hist) {
        var d = RANG[grad] - RANG[n.hist];
        if (d > 0) flyttaLage(S, 1, not, 'Salió mejor que en la historia.');
        else if (d < 0) flyttaLage(S, -1, not, 'Salió peor que en la historia.');
      }
    }
  }
  if (n.efter) n.efter(S, grad, xav(S, ext), not);
  nyttKvar(S, kvar0, not);
  S.andring = K.nyAndring(S, n.id, grad);
  var till = n.till(S, grad, xav(S, ext), not);
  S.logg.push({ id: n.id, grad: grad, not: not.slice() });
  S.steg++; delete S.rapp[n.id];
  ga(S, till);
  S.senast = not;
  return not;
};
// ═════════ Det du har ändrat ═════════
// Varje rad är något som gick annorlunda än i verkligheten, och vad det gör med slagen som kommer. nod är uppdraget som avgjorde
// saken, uteblev är det som sägs när det blev som i historien. slag: vilka fiendeförband som fattas i ett senare slag (ft_regler.js,
// opt.bort) och raden som står i genomgången. Kartan läser samma lista (K.andrat) och flyttar styrkorna (ft_lagekarta.js).
function pansarnamn(S) { return S.flag.pansar === 'monitor' ? 'monitorn' : 'Lima Barros'; }
K.pansarnamn = pansarnamn;
// Blancos frivilliga (typen inf_ub i ft_regler.js), samma förband i båda slagen
var PAYSANDU = 'Voluntarios de Paysandú';
// Skeppen som kommer till Paso de la Patria: Tacuarí om hon flyter, och ett taget skepp om det finns något (S.mom.h_goya, skrivet av ft_sjoslag_ui.js).
// Utan uppgifter, när slaget hoppades över eller vanns före det här fanns, kommer två av Paraguays egna.
K.skeppVidPatria = function (S) {
  var d = (S.mom && S.mom.h_goya) || {}, egna = d.egna && d.egna.length ? d.egna.slice() : ['Tacuarí', 'Ygureí'], tagna = (d.tagna || []).slice(), i = egna.indexOf('Tacuarí');
  if (i > 0) { egna.splice(i, 1); egna.unshift('Tacuarí'); }
  return egna.map(function (n) { return ['vap_py', n]; }).slice(0, 1).concat(tagna.map(function (n) { return ['tag_py', n]; }), egna.slice(1).map(function (n) { return ['vap_py', n]; })).slice(0, 2);
};
// slag: bort = fiendeförband som fattas, till = egna som står med från början, mer(S) = { bort, senare, strand, rad } som beror på hur det gick: senare är egna som kommer under slaget, strand slår på fiendens svar (scen.strand)
K.ANDRAT = [
  { id: 'blancos', nod: 'h_paysandu', krav: function (S) { return !!S.flag.blancos; }, namn: 'Los blancos siguen gobernando en Montevideo',
    text: 'Paysandú recibió auxilio. Flores nunca llegó al poder, y la guerra civil en Uruguay no ha terminado.',
    framat: ['Flores tiene que dejar gente en casa. En Estero Bellaco faltan dos de sus tres batallones, y en Tuyutí uno de dos.', 'Voluntarios de Paysandú pelean en tus filas en Estero Bellaco y Tuyutí. Después vuelven a casa: a Flores todavía le queda gente.', 'La columna que no mandas en el río Uruguay tendrá un enemigo más débil.'],
    uteblev: { namn: 'Flores tomó el poder en Uruguay', text: 'Fue como en la realidad. Un año después su división está al frente en Estero Bellaco, con los tres batallones.' },
    slag: { bellaco: { bort: ['24 de Abril', 'Libertad'], till: [['inf_ub', PAYSANDU, 10, 1, { str: 6, exp: 100 }]], text: 'Los blancos gobiernan en Montevideo: Flores tuvo que dejar dos batallones en casa, y voluntarios de Paysandú están en tus filas.' },
      tuyuti: { bort: ['24 de Abril'], till: [['inf_ub', PAYSANDU, 9, 1, { str: 6, exp: 100, kol: 'Díaz' }]], text: 'Los blancos gobiernan en Montevideo: falta uno de los batallones de Flores, y voluntarios de Paysandú marchan con la columna de Díaz.' } } },
  { id: 'floden', nod: 'riachuelo', krav: function (S) { return !!S.flag.floden; }, namn: 'El río Paraná es de ustedes',
    text: 'La escuadra de Brasil está vencida, y el bloqueo tendrá que esperar. Pero las armas de Europa igual no llegan: allá abajo, en la desembocadura, el enemigo tiene la isla Martín García.',
    framat: ['La flota va hacia Goya, y los barcos que tomaste van con ella bajo tu bandera.', 'Brasil tiene que construir una flota nueva. En Curupayty enfrentas dos acorazados en vez de tres, y en Paso de la Patria falta una cañonera.'],
    uteblev: { namn: 'El bloqueo se cierra', text: 'Fue como en la realidad. Por ese camino no entran armas al país, y en Curupayty los tres acorazados están en el río.' },
    slag: { curupayty: { bort: ['Barroso'], text: 'La victoria de Riachuelo: el acorazado Barroso tiene que quedarse a cuidar Buenos Aires.' },
      h_patria: { bort: ['Araguari'], text: 'La victoria de Riachuelo: falta una de las cañoneras en el río.' } } },
  { id: 'goya', nod: 'h_goya', krav: function (S) { return sg(S.res.h_goya); }, namn: 'El río está abierto hacia Rosario',
    text: 'Los pertrechos de los aliados ya no pueden ir por agua. Todo lo pesado tiene que ir con bueyes por Corrientes.',
    framat: ['Los cañones no llegan a tiempo. Falta la batería de Osório en Estero Bellaco, y la de Sampaio en Tuyutí.', 'Si quiebras al ejército en Tuyutí, tus propios barcos suben hasta Paso de la Patria y disparan desde el río.'],
    uteblev: { namn: 'La flota dio la vuelta en Goya', text: 'La victoria de Riachuelo sigue en pie, pero no llegaron más lejos. Los cañones de los aliados van por el río y llegan a tiempo a Estero Bellaco y a Tuyutí.' },
    slag: { bellaco: { bort: ['Batería Osório'], text: 'La victoria de Goya: la batería de Osório está atascada en el barro de Corrientes.' },
      tuyuti: { bort: ['Batería Sampaio'], text: 'La victoria de Goya: la batería de Sampaio está atascada en el barro de Corrientes.' },
      h_patria: { bort: ['Batería Sampaio'], text: 'La victoria de Goya: la batería de Sampaio nunca llegó, y en el turno 4 tus propios barcos suben por el río. Ni la infantería ni la caballería los alcanzan, pero los cañones sí, y el enemigo lo sabe. Vigila también las carretas de munición al norte del estero.',
        mer: function (S) {
          var sk = K.skeppVidPatria(S), iv = ((S.mom && S.mom.h_goya || {}).borta || []).indexOf('Ivaí') >= 0;      // kanonbåten Ivaí kan inte ligga här om hon togs eller sänktes vid Goya
          return { strand: true, bort: iv ? ['Ivaí'] : [], rad: iv ? 'Falta la cañonera Ivaí: ya la perdieron en Goya.' : '', senare: [{ tur: 4, sida: 'py', text: '¡Humo sobre el río, al oeste! ' + sk.map(function (s) { return s[1]; }).join(' y ') + ' con la bandera del Paraguay en el tope.', enheter: [[sk[0][0], sk[0][1], 1, 11, { str: 7 }]].concat(sk[1] ? [[sk[1][0], sk[1][1], 0, 12, { str: 7 }]] : []) }] };
        } } } },
  { id: 'pansar', nod: 'kanoterna', krav: function (S) { return !!S.flag.pansar; }, namn: 'Un acorazado propio',
    text: function (S) { return S.flag.pansar === 'monitor' ? 'El monitor está en la orilla de ustedes. Al amanecer alguien arría la bandera, y en los terraplenes de Humaitá se ponen de pie para ver.' : 'El Lima Barros está en la orilla de ustedes. El propio López lo encargó antes de la guerra, pero nunca lo recibió. Al amanecer alguien arría la bandera, y en los terraplenes de Humaitá se ponen de pie para ver.'; },
    framat: ['Tú lo mandas en la próxima batalla: Segundo Riachuelo.', 'Si ganas ahí, seguirá en el recodo del río cuando se evacúe Humaitá.'],
    uteblev: function (S) { var d = (S.mom && S.mom.kanoterna) || {}; return d.sankt ? { namn: 'Un acorazado menos', text: 'Está en el fondo del río y no volverá a disparar. Pero el río sigue siendo de los otros, y Humaitá está aislada.' } : { namn: 'Los acorazados siguen ahí', text: 'Fue como en la realidad. El río es de Brasil aguas arriba y aguas abajo de Humaitá, y la fortaleza no recibe provisiones.' }; },
    slag: {} },
  { id: 'kroken', nod: 'h_pansar', krav: function (S) { return sg(S.res.h_pansar); }, namn: 'El recodo de Humaitá es de ustedes',
    text: 'Blindaje contra blindaje, y fue el de ellos el que dio la vuelta. Ningún almirante brasileño volverá a entrar en el recodo por voluntad propia.',
    framat: ['Cuando se evacúe Humaitá, tu acorazado estará entre las canoas y el enemigo. Una tercera barca se atreve a salir, y cruza más gente.', 'Si el puente de Ytororó resiste, el barco participa en La trampa de Villeta. Las balas de los cañones de campaña rebotan en el blindaje.'],
    uteblev: { namn: 'El río volvió a cerrarse', text: function (S) { return S.flag.pansar === 'monitor' ? 'El monitor se perdió, y Humaitá está aislada. Una sola noche fue de ustedes.' : 'El Lima Barros se perdió, y Humaitá está aislada. Por poco tiempo fue de ustedes.'; } },
    slag: { h_villeta: { bort: [], text: 'La victoria en el recodo: tu acorazado está en el río. Las balas de cañón rebotan, y si el barco se pone en medio no cruza ninguna balsa. Los aliados enviaron al acorazado Barroso a enfrentarlo, y más tropas al desembarcadero.',
      mer: function (S) { return { till: [S.flag.pansar === 'monitor' ? ['mon_py', 'El monitor', 2, 11, {}] : ['enc_py', 'Lima Barros', 2, 11, { exp: 100 }], ['enc_br', 'Barroso', 3, 8], ['art_br', 'Mallet III', 5, 7, { str: 8 }], ['inf_br', '4º Voluntários', 5, 5, { str: 8, grav: 1 }]] }; } } } }
];
function ut(v, S) { return typeof v === 'function' ? v(S) : v; }
// Allt som har gått annorlunda hittills
K.andrat = function (S) { return K.ANDRAT.filter(function (a) { return a.krav(S); }).map(function (a) { return { id: a.id, namn: ut(a.namn, S), text: ut(a.text, S), framat: a.framat.slice() }; }); };
// Det som just avgjordes: plus när historien tog en annan väg, minus när den gick som den gick. null när uppdraget inte rör listan.
K.nyAndring = function (S, nodId, grad) {
  var a = K.ANDRAT.filter(function (x) { return x.nod === nodId; })[0]; if (!a || !grad) return null;
  if (a.krav(S)) return { typ: 'plus', namn: ut(a.namn, S), text: ut(a.text, S), framat: a.framat.slice() };
  var u = ut(a.uteblev, S); return { typ: 'minus', namn: u.namn, text: ut(u.text, S), framat: [] };
};
// Det elitstyrkan gjorde natten före märks i slaget efter: bron vid Ytororó, sprängd eller lämnad åt folket på höjden
K.FORARBETE = [
  { slag: 'ytororo', krav: function (S) { return !!S.flag.bron; }, text: 'El puente está volado. La vanguardia de Caxias quedó cortada de tu lado del arroyo, y el resto del cuerpo tiene que vadear.', terr: [[10, 5, 'a', 'El puente volado']],
    bort: ['1º de Linha', '13º de Linha'], till: [['inf_br', '1º de Linha', 10, 7, { str: 5 }], ['inf_br', '13º de Linha', 9, 7, { str: 5 }]] },
  { slag: 'ytororo', krav: function (S) { return !!S.flag.bron_star; }, text: 'El puente sigue en pie. En la altura, detrás de Caxias, la gente de las aldeas espera para poder cruzar.' },
  { slag: 'avay', krav: function (S) { return !!S.flag.spencer; }, mer: function (S) { return FT.SCEN.avay.gevar(S.flag.spencer.n, S.flag.spencer.skott); },
    text: function (S) { var f = S.flag.spencer; return 'La incursión en Cerrito: Caballero abre los cajones. ' + (f.n === 1 ? 'Un batallón recibe' : f.n === 2 ? 'Dos batallones reciben' : 'Tres batallones reciben') + ' fusiles de repetición que disparan con lluvia, con cartuchos para ' + f.skott + (f.skott === 1 ? ' turno' : ' turnos') + '. Con ellos es posible quedarse y tener clavado el ataque mientras los demás se salvan.'; } },
  { slag: 'avay', krav: function (S) { return !S.flag.spencer; }, text: 'Solo tienen fusiles de chispa y lanzas. Cuando llegue la lluvia las llaves no van a dar fuego, y entonces será tarde para pensar en la retirada. Váyanse a tiempo.' },
  { slag: 'lomas', krav: function () { return true; }, mer: function (S) { return { till: FT.SCEN.lomas.veteraner(K.franAvay(S)) }; },
    text: function (S) { var l = K.franAvay(S, true); return !l.length ? 'De Avay llegaron Caballero y un puñado de jinetes. No hay nadie más, y los otros puestos de la trinchera están vacíos.' : 'De Avay: ' + l.map(function (v) { return v[0]; }).join(', ') + '. Están en la línea.' + (l.some(function (v) { return v[1] === 'spe_py'; }) ? ' Todavía quedan cartuchos para los fusiles de Cerrito.' : ''); } },
  { slag: 'lomas', krav: function (S) { return K.karror(S) > 0; }, text: 'Los heridos que se salvaron en las carretas tuvieron diez días. Algunos están aquí de nuevo, de pie.' },
  { slag: 'piribebuy', krav: function (S) { return !!S.flag.sjukhus; }, lager: { folk: 1 }, text: 'El hospital ya está vacío. Solo faltan las familias, así que más carretas pueden llevar otra cosa.' }
];
// ═════════ Det som finns kvar ═════════
// Mätaren som bara kan stiga: tre rader, och varje post är något spelaren har fått undan. Allt räknas ur det som redan är sparat, så äldre krig får med sitt.
// n(S): hur mycket posten ger. bild: hur den ser ut i vagntåget (ft_kvar.js).
K.KVARRAD = { folk: 'La gente', press: 'Las voces', arkiv: 'El archivo' };
function eskort(id) { return function (S) { return S.val.vandpunkten === id ? 1 : 0; }; }
K.urPiribebuy = function (S) {      // det som kom ut. Den som hoppade över slaget får det som betyget brukar betyda.
  var d = S.mom && S.mom.piribebuy; if (d && d.ut) return { folk: d.ut.folk || 0, arkiv: d.ut.arkiv || 0, press: d.ut.press || 0, silver: d.ut.silver || 0 };
  return { lysande: { folk: 2, arkiv: 2, press: 1, silver: 0 }, seger: { folk: 1, arkiv: 2, press: 1, silver: 0 }, taktisk: { folk: 1, arkiv: 1, press: 0, silver: 0 } }[S.res.piribebuy] || { folk: 0, arkiv: 0, press: 0, silver: 0 };
};
K.KVAR = [
  { id: 'koleran', rad: 'folk', bild: 'grupp', text: 'El campamento que superó el cólera', n: function (S) { return S.res.koleran && sg(S.res.koleran) ? 1 : 0; } },
  { id: 'humaita', rad: 'folk', bild: 'grupp', text: 'Los que cruzaron el río en Humaitá', n: function (S) { var d = S.mom && S.mom.humaitas_fall; return d && d.over != null && d.alla ? (2 * d.over >= d.alla ? 1 : 0) : sg(S.res.humaitas_fall) ? 1 : 0; } },
  { id: 'byarna', rad: 'folk', bild: 'grupp', text: 'Los pueblos que cruzaron el puente de Ytororó', n: function (S) { return S.flag.bron_star ? 1 : 0; } },
  { id: 'luque', rad: 'folk', bild: 'grupp', text: 'Las familias en el camino nocturno a Piribebuy', n: eskort('folk') },
  { id: 'avay', rad: 'folk', bild: 'karra', text: 'Las carretas de heridos de Avay', n: function (S) { return K.karror(S); } },
  { id: 'lomas', rad: 'folk', bild: 'grupp', text: 'Los muchachos y los heridos de Itá Ybaté', n: function (S) { var d = S.mom && S.mom.lomas; return d && d.val && d.val.indexOf('pojkar') >= 0 ? 1 : 0; } },
  { id: 'sjukhuset', rad: 'folk', bild: 'karra', text: 'El hospital de Piribebuy', n: function (S) { return S.flag.sjukhus ? 2 : 0; } },
  { id: 'vagnar', rad: 'folk', bild: 'karra', text: 'Las carretas que salieron de Piribebuy', n: function (S) { return K.urPiribebuy(S).folk; } },
  { id: 'lappar', rad: 'press', bild: 'rost', text: 'La red detrás de la imprenta de Asunción', n: function (S) { return S.flag.lappar ? 1 : 0; } },
  { id: 'argumenten', rad: 'press', bild: 'rost', text: 'Los argumentos que reuniste, por escrito', n: function (S) { return (S.arg || []).length >= 3 ? 1 : 0; } },
  { id: 'typen', rad: 'press', bild: 'rost', text: 'Tres guardias del palacio que dejaron de callar', n: function (S) { return S.flag.typen ? 1 : 0; } },
  { id: 'sattarna', rad: 'press', bild: 'rost', text: 'Los tipógrafos que llegaron a Piribebuy', n: eskort('press') },
  { id: 'pressen', rad: 'press', bild: 'press', text: 'La imprenta del Estado', n: function (S) { return K.urPiribebuy(S).press ? 2 : 0; } },
  { id: 'forsta', rad: 'arkiv', bild: 'kistor', text: 'Las carretas del archivo en el camino nocturno', n: eskort('arkiv') },
  { id: 'listorna', rad: 'arkiv', bild: 'rost', text: 'Las listas de los caídos, copiadas a mano', n: function (S) { return S.flag.brevet ? 1 : 0; } },
  { id: 'kistorna', rad: 'arkiv', bild: 'kistor', text: 'Los arcones que salieron de Piribebuy', n: function (S) { return K.urPiribebuy(S).arkiv; } }
];
K.kvar = function (S) { var r = { folk: 0, press: 0, arkiv: 0, summa: 0, lista: [] }; K.KVAR.forEach(function (k) { var n = k.n(S); if (!n) return; r[k.rad] += n; r.summa += n; r.lista.push({ id: k.id, rad: k.rad, n: n, text: k.text, bild: k.bild }); }); return r; };
// Det som har kommit till sedan fore (K.kvar innan något avgjordes), som en rad till spelaren
function nyttKvar(S, fore, not) { var nu = K.kvar(S), t = []; Object.keys(K.KVARRAD).forEach(function (r) { if (nu[r] > fore[r]) t.push(K.KVARRAD[r].toLowerCase() + ' +' + (nu[r] - fore[r])); }); if (t.length) not.push('Lo que queda: ' + t.join(', ') + '.'); }
K.vant = function (S) { return !!S.val.vandpunkten || (!!NOD[S.pos] && NOD[S.pos].ord > NOD.vandpunkten.ord); };
// Vad som går att rädda i slaget som står på tur. Det sägs i genomgången efter vändpunkten.
K.RADDA = { avay: 'Cada carreta de heridos que se salve cuenta en lo que queda.', lomas: 'En Nochebuena puedes sacar de allí a los muchachos y a los heridos. Cuenta en lo que queda.', piribebuy: 'Lo que salga hacia el norte cuenta en lo que queda.' };
// Så blev det i ditt krig: en text per rad, och vilken beror på hur mycket som kom undan (ingenting, något, mycket)
K.EFTERORD = {
  folk: ['Nadie a quien pudiste poner a salvo se salvó. Los que viven lo hacen sin tu ayuda. En octubre las mujeres salen a sembrar de todos modos, porque es cuando se siembra.',
    'En algunos pueblos hay luz en las ventanas. Allí hay alguien que recuerda cómo se cavó el pozo, y alguien a quien contárselo.',
    'Hay luz en los pueblos del camino al norte. En la plaza de Caraguatay las mujeres venden maíz que nadie creyó que alcanzarían a sembrar. Un hombre con una sola pierna enseña el abecedario.'],
  press: ['En octubre de 1869 empieza a salir un periódico nuevo en Asunción. Lo hacen los que volvieron del exilio, en una ciudad llena de soldados extranjeros. De tu lado no hay nadie que pueda responder.',
    'Cuando el nuevo periódico sale en Asunción en octubre de 1869, hay lectores que ya saben cómo pasar un papel por debajo de una puerta. En julio del año siguiente el país elige una asamblea para escribir una constitución.',
    'A fines de 1869 salen dos periódicos en Asunción, y uno se imprime en la imprenta de ustedes. Cuando en agosto de 1870 se reúne la asamblea que escribirá la constitución, alguien lee desde la tribuna uno de sus papelitos. La constitución rige setenta años.'],
  arkiv: ['Los papeles se van a Río de Janeiro. Cuando en 1878 hay que resolver la frontera con la Argentina, el archivero José Falcón tiene que rescatar lo que quedó y recordar el resto. Alcanza para Villa Occidental, pero apenas.',
    'Cuando termina la guerra, unos cuantos arcones están bajo techo en Asunción. En 1878 Benjamín Aceval viaja a Washington con mapas de uno de ellos. El 12 de noviembre Paraguay gana el pleito con la Argentina por Villa Occidental.',
    'Los arcones vuelven a casa en carreta, casi todos. En Washington, en 1878, Benjamín Aceval no tiene que pedirle a nadie que confíe en su palabra. Presenta papel tras papel, y el 12 de noviembre Paraguay gana el pleito con la Argentina por Villa Occidental. Nadie disparó un tiro.']
};
K.efterord = function (S) { var k = K.kvar(S); return { kvar: k, rader: Object.keys(K.KVARRAD).map(function (r) { var niva = k[r] >= 3 ? 2 : k[r] >= 1 ? 1 : 0; return { rad: r, namn: K.KVARRAD[r], n: k[r], niva: niva, text: K.EFTERORD[r][niva] }; }), sist: k.folk >= 3 && k.press >= 3 && k.arkiv >= 3 ? 'Perdiste la guerra y salvaste el país.' : k.summa >= 5 ? 'Perdiste la guerra. Esto es lo que queda, y no es poco.' : k.summa ? 'Perdiste la guerra. Esto es lo que queda.' : 'Perdiste la guerra, y nada se salvó.' }; };
// De som kom undan vid Avay, som [[namn, typ, styrka, omgångar]]. De har fått tio dagar på sig att samla folk. Utan dem: den lilla skara som följde Caballero.
function kvarAvay(S) { var d = S.mom && S.mom.avay; return (d && (d.kvar || (d.ute || []).map(function (n) { var e = FT.SCEN.avay.enheter.filter(function (x) { return x[1] === n; })[0]; return [n, e ? e[0] : 'inf_py', 5, 0]; }))) || []; }
function tross(v) { return !FT.TYP[v[1]] || !!FT.TYP[v[1]].tross; }
K.karror = function (S) { return kvarAvay(S).filter(tross).length; };
K.franAvay = function (S, bara) {
  var l = kvarAvay(S).filter(function (v) { return !tross(v); }), k = K.karror(S);
  if (bara) return l;
  l = l.length ? l.map(function (v) { return [v[0], v[1], Math.min(9, v[2] + 2), v[3]]; }) : FT.SCEN.lomas.skaran.slice();
  if (k) l.push(['Los curados de Avay', 'inf_py', 2 + 2 * k]);
  return l;
};
// Vad ändringarna gör med ett slag: förband som fattas, egna som kommer till, och raderna som säger varför
K.slagAndring = function (S, scen) {
  var r = { bort: [], till: [], senare: [], strand: false, terr: [], rader: [], lager: null };
  K.ANDRAT.forEach(function (a) { var s = a.slag[scen]; if (!s || !a.krav(S)) return; var m = s.mer ? s.mer(S) : {}; s.bort.concat(m.bort || []).forEach(function (n) { if (r.bort.indexOf(n) < 0) r.bort.push(n); }); r.till = r.till.concat(s.till || [], m.till || []); r.senare = r.senare.concat(m.senare || []); if (m.strand) r.strand = true; r.rader.push(s.text); if (m.rad) r.rader.push(m.rad); });
  K.FORARBETE.forEach(function (f) { if (f.slag !== scen || !f.krav(S)) return; var m = f.mer ? f.mer(S) : f; r.bort = r.bort.concat(m.bort || []); r.till = r.till.concat(m.till || []); r.terr = r.terr.concat(m.terr || []); if (m.lager) r.lager = m.lager; r.rader.push(ut(f.text, S)); });
  if (K.RADDA[scen] && K.vant(S)) r.rader.push(K.RADDA[scen]);
  return r;
};
K.valj = function (S, valId, ext) {
  var n = K.nu(S), x = xav(S, ext), not = [];
  if (!n || n.typ !== 'val') throw new Error('Aquí no hay encrucijada');
  var v = n.val.filter(function (a) { return a.id === valId; })[0];
  if (!v) throw new Error('Opción desconocida: ' + valId);
  if (v.krav && !v.krav(S, x)) throw new Error('La opción no está abierta: ' + valId);
  var kvar0 = K.kvar(S);
  S.val[n.id] = valId;
  if (v.gor) v.gor(S, x, not);
  nyttKvar(S, kvar0, not);
  var till = typeof v.till === 'function' ? v.till(S, x, not) : v.till;
  S.logg.push({ id: n.id, val: valId, valText: v.text, not: not.slice() });
  S.steg++;
  ga(S, till);
  S.senast = not;
  return v;
};
// Ett spelat moment rapporterar sitt betyg. Det bästa försöket räknas när spelaren går vidare.
K.rapport = function (S, id, grad) {
  if (S.slut || S.pos !== id || !(grad in RANG)) return false;
  K.laga(S);
  if (K.ettForsok(NOD[id]) && S.rapp[id]) return false;        // slaget är redan utkämpat
  if (grad === 'nederlag') S.fors[id] = (S.fors[id] || 0) + 1;
  if (!S.rapp[id] || RANG[grad] > RANG[S.rapp[id]]) S.rapp[id] = grad;
  return true;
};
// Ett slag på kartan får ett enda försök i kriget. Momenten får göras om, och det bästa försöket räknas.
K.ettForsok = function (n) { return !!n && n.spel === 'slag'; };
K.misslyckat = function (S, id, n) { K.laga(S); S.fors[id] = (S.fors[id] || 0) + (n == null ? 1 : n); };

// ═════════ Hoppa över ═════════
// Medan spelet byggs går allt att hoppa över. Sedan måste knappen förtjänas: den visas efter tre
// misslyckanden och ger då det sämsta resultatet. Ett moment man redan har klarat hoppas över fritt.
K.BYGGE = true;
K.HOPPA_EFTER = 3;
K.samst = function (n) { var u = K.utfall(n); return u[u.length - 1].g; };
K.hoppa = function (S, klarat) {
  var n = K.nu(S); K.laga(S);
  if (!n || S.slut || n.typ === 'val' || n.typ === 'dorr') return { far: false };
  if (K.BYGGE) return { far: true, typ: 'bygge' };
  var k = klarat && (klarat[n.spel || n.id] || klarat[n.id]);
  if (k) return { far: true, typ: 'klarat', grad: k };
  var f = S.fors[n.id] || 0;
  if (f >= K.HOPPA_EFTER) return { far: true, typ: 'tre', grad: K.samst(n) };
  return { far: false, kvar: K.HOPPA_EFTER - f };
};

// ═════════ Rätten att spara ═════════
// Det finns två tillfällen då kriget får sparas, under vilket namn som helst och hur många gånger som helst:
// när ett elituppdrag har tagit slut, och före ett slag om lägret är väl lagt. Rätten gäller tills kriget går vidare.
K.LAGER_KRAV = 4;                 // så många av de fem måtten (feber, mässling, dysenteri, vila, säkerhet) måste hålla
// B = bedömningen från marschens lägerplanering (FT.M.bedom), L = det som placerades
K.lagerBetyg = function (B, L) {
  L = L || []; function har(t) { return L.some(function (x) { return x.typ === t; }); }
  var matt = [['Fiebre', B.feber <= 0.8], ['Sarampión', B.mass <= 0.62], ['Disentería', B.dys <= 1.1], ['Descanso', B.vila >= 0.6], ['Seguridad', B.sak >= 0.5]];
  var n = matt.filter(function (m) { return m[1]; }).length, forsok = har('lat') && har('vat') && har('kok');
  return { n: n, av: matt.length, matt: matt, forsok: forsok, godkant: forsok && n >= K.LAGER_KRAV };
};
K.kanSlaLager = function (S) { var n = K.nu(S); K.laga(S); return !!n && !S.slut && n.typ === 'slag' && n.spel === 'slag' && !S.rapp[n.id]; };
K.lagerKlart = function (S, betyg) {
  if (!K.kanSlaLager(S)) return false;
  S.lager = { pos: S.pos, n: betyg.n, av: betyg.av, godkant: !!betyg.godkant };
  if (betyg.godkant) S.spar = { typ: 'lager', steg: S.steg, vad: 'El campamento antes de ' + K.info(S.pos).namn };
  return !!betyg.godkant;
};
K.lagerNu = function (S) { return S.lager && S.lager.pos === S.pos ? S.lager : null; };
K.farSpara = function (S) {
  var r = S.spar; if (!r || S.slut || r.steg !== S.steg) return null;
  if (r.typ === 'lager' && S.rapp && S.rapp[S.pos]) return null;      // slaget är redan utkämpat
  return r;
};

// ═════════ Sparade poäng på ett slag ═════════
// De poäng som annars räknas mot en dörr får läggas på slaget som står på tur. Varje poäng ger prestige,
// och den räknas sedan inte längre mot dörren. Forskad teknik förbrukas inte: den finns kvar i teknikträdet.
K.INSATS_PRESTIGE = 10; K.INSATS_MEST = 3;
K.insatsNu = function (S) { K.laga(S); return S.insats[S.pos] || 0; };
K.kanSatsa = function (S, slag, ext) {
  var n = K.nu(S); K.laga(S);
  return !!n && !S.slut && n.typ === 'slag' && n.spel === 'slag' && !S.rapp[n.id] && K.insatsNu(S) < K.INSATS_MEST && K.sparat(S, ext)[slag] >= 1;
};
K.satsa = function (S, slag, ext) {
  if (!K.kanSatsa(S, slag, ext)) return false;
  S.bonus[slag]--; S.insats[S.pos] = K.insatsNu(S) + 1;
  return true;
};
K.vantar = function (S) { return S.rapp[S.pos] || null; };
K.momData = function (S, id, data) { K.laga(S); if (S.slut || S.pos !== id) return false; if (!S.kvar0) S.kvar0 = K.kvar(S); S.mom[id] = data; return true; };
K.motiv = motiv;
// Vart leder ett visst betyg? (ändrar inget, används för att visa följden i förväg)
K.titta = function (S, grad, ext) {
  var C = JSON.parse(JSON.stringify(S)); K.avgor(C, grad, ext);
  var n = NOD[C.pos]; return { id: C.pos, namn: K.info(C.pos).namn, hyp: !!n.hyp, dorr: n.typ === 'dorr' };
};

// Uppdragen
function us(S, id) { return S.upp[id] || (S.upp[id] = { erbjuden: 0, svar: null, utfall: null, steg: -1 }); }
K.uppdragNu = function (S, ext) {
  if (S.slut) return null;
  var ordning = (ext && ext.ordning) || [];
  var kand = K.UPPDRAG.filter(function (u) {
    if (u.vid.indexOf(S.pos) < 0) return false;
    var t = S.upp[u.id];
    return !t || (t.svar !== 'ja' && t.erbjuden < 2 && t.steg !== S.steg);
  });
  if (!kand.length) return null;
  kand.sort(function (a, b) { var ia = ordning.indexOf(a.axel), ib = ordning.indexOf(b.axel); return (ia < 0 ? 9 : ia) - (ib < 0 ? 9 : ib); });
  return kand[0];
};
K.uppdragVisat = function (S, id) { var t = us(S, id); t.erbjuden++; t.steg = S.steg; };
K.uppdragSvar = function (S, id, ja) { us(S, id).svar = ja ? 'ja' : 'nej'; };
// utfall: 'lyckat', 'dyrt' (lyckat, men någon är skadad och svagare nästa gång) eller 'misslyckat'.
// true och false går också bra. data: { saker: [id], xp: n } från omvägar i uppdraget.
K.uppdragUtfall = function (S, id, utfall, data) {
  var u = UPP[id], t = us(S, id), not = [], E = K.laga(S).elit;
  if (utfall === true) utfall = 'lyckat'; else if (!utfall) utfall = 'misslyckat';
  t.svar = 'ja'; t.utfall = utfall; delete t.aktiv;
  S.spar = { typ: 'uppdrag', steg: S.steg, vad: u.namn };                 // ett avslutat elituppdrag ger rätt att spara
  var lakt = E.skadad; E.skadad = null;                      // den som var skadad har hunnit läka till nästa gång
  var kvar0 = K.kvar(S);
  if (utfall !== 'misslyckat' && u.lyckat.fn) u.lyckat.fn(S, not, data);
  nyttKvar(S, kvar0, not);
  if (utfall !== 'misslyckat') (u.med || ['rojas']).forEach(function (v) { E.xp[v] = (E.xp[v] || 0) + (utfall === 'lyckat' ? 2 : 1) + ((data && data.xp) || 0); });
  if (utfall === 'dyrt') { var v = (data && data.skadad) || (u.med || ['rojas'])[0]; E.skadad = v; not.push(K.ELIT[v] + ' está herido y no será el mismo hasta después de la próxima misión.'); }
  else if (lakt) not.push(K.ELIT[lakt] + ' ya está en pie.');
  if (data && data.saker) data.saker.forEach(function (sk) { if (K.SAKER[sk] && E.saker.indexOf(sk) < 0) { E.saker.push(sk); not.push('Se trajeron algo: ' + K.SAKER[sk].namn.toLowerCase() + '.'); } });
  S.logg.push({ upp: id, lyckat: utfall !== 'misslyckat', utfall: utfall, not: not.slice() });
  return not;
};
// Betyget i ett spelat uppdrag blir ett av de tre sluten
K.uppdragSlut = function (grad) { return grad === 'nederlag' || !grad ? 'misslyckat' : grad === 'taktisk' ? 'dyrt' : 'lyckat'; };
// Det ett uppdrag får veta om styrkan: färdighet (1–3) för var och en, vem som är skadad och vad de bär med sig
K.elitNu = function (S) {
  var E = K.laga(S).elit, niva = {};
  Object.keys(K.ELIT).forEach(function (v) { niva[v] = Math.min(3, 1 + Math.floor((E.xp[v] || 0) / 3)); });
  return { niva: niva, skadad: E.skadad, saker: E.saker.slice(), xp: JSON.parse(JSON.stringify(E.xp)) };
};
K.uppdragLage = function (S, id) { return S.upp[id] || null; };
// Ett uppdrag som har visats eller antagits men inte fått något utfall, till exempel om sidan
// laddades om mitt i. lage: 'fraga' (visa kortet igen) eller 'genomfor' (antaget, utfall saknas).
K.uppdragPagar = function (S) {
  if (S.slut) return null;
  for (var i = 0; i < K.UPPDRAG.length; i++) {
    var u = K.UPPDRAG[i], t = S.upp[u.id];
    if (!t) continue;
    if (t.svar === 'ja' && !t.utfall) return { u: u, lage: 'genomfor' };
    if (!t.svar && t.erbjuden > 0 && t.steg === S.steg && u.vid.indexOf(S.pos) >= 0) return { u: u, lage: 'fraga' };
  }
  return null;
};
// Månad och år för en nod, till exempel "december 1864"
var MANAD = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
K.manad = function (n) { return n && n.ym ? MANAD[n.ym[1] - 1] + ' ' + n.ym[0] : ''; };

// Krönikan: mindre händelser som inte spelas men nämns på vägen
K.fore = function (n) { return n.fore || []; };

// Uppgifter om en nod för skärmen: namn, datum och en kort text. Äldre texter hämtas ur FT.KAMPANJ.
var gamla = null;
function gammal(id) {
  if (!gamla) { gamla = {}; (FT.KAMPANJ || []).forEach(function (d) { d.noder.forEach(function (n) { gamla[n.id] = n; }); }); }
  return gamla[id] || null;
}
K.info = function (id) {
  var n = NOD[id], g = gammal(id), sc = (FT.SCEN && FT.SCEN[id]) || null;
  if (!n) return g ? { namn: g.namn, datum: g.datum || '', kort: g.text || '' } : { namn: id, datum: '', kort: '' };
  return { namn: n.namn || (sc && sc.namn) || (g && g.namn) || id, datum: n.datum || (sc && sc.datum) || (g && g.datum) || '', kort: n.kort || (g && g.text) || (sc && (sc.kort || sc.hist)) || '' };
};
K.text = function (n) { return typeof n.text === 'function' ? n.text() : (n.text || []); };
K.tal = function (n) { if (typeof n.tal === 'function') return n.tal(); return K.text(n).map(function (t, i) { return 'krig_' + n.id + '_' + (i + 1); }); };

// Allt som är oklart, samlat (för spelet och för docs/KRIGETS_TRAD.md)
function fragor() {
  var ut = [];
  N.forEach(function (n) { if (n.oklart || n.svar) ut.push({ var: 'Acto ' + K.AKTER[n.akt].nr + ': ' + K.info(n.id).namn, fraga: n.oklart, id: n.id, klar: !n.oklart, svar: n.svar }); });
  K.UPPDRAG.forEach(function (u) { if (u.oklart || u.svar) ut.push({ var: 'Misión: ' + u.namn, fraga: u.oklart, id: u.id, klar: !u.oklart, svar: u.svar }); });
  K.SLUTORDNING.forEach(function (k) { var sl = K.SLUT[k]; if (sl.oklart || sl.svar) ut.push({ var: 'Final: ' + sl.namn, fraga: sl.oklart, id: k, klar: !sl.oklart, svar: sl.svar }); });
  K.FRAGOR.forEach(function (f, i) { ut.push({ var: 'Todo el juego', fraga: f.svar ? null : f, id: 'fraga' + (i + 1), klar: !!f.svar, svar: f.svar }); });
  // Numren ligger fast även när en fråga har fått sitt svar, så att de stämmer med tavlan
  ut.forEach(function (o, i) { o.nr = i + 1; });
  return ut;
}
K.oklart = function () { return fragor().filter(function (o) { return !o.klar; }); };
K.bestamt = function () { return fragor().filter(function (o) { return o.klar; }); };

if (typeof module !== 'undefined' && module.exports) module.exports = FT;
})(typeof window !== 'undefined' ? window : globalThis);
