/* Åskstenen – allt som sägs och står. Texten ligger här, så att den är lätt att ändra. */
(function () {
'use strict';
var AV = window.AV;
AV.VEM = {
  rojas: { namn: 'Teniente Rojas', bild: 'portraits/elite/rojas.jpg' },
  bloom: { namn: 'Sargento Bloom', bild: 'portraits/elite/bloom.jpg' },
  gomez: { namn: 'Capitana Gómez', bild: 'portraits/elite/gomez.jpg' },
  villalba: { namn: 'Cabo Villalba', bild: 'portraits/elite/villalba.jpg' },
  arandu: { namn: 'Payé Arandú', bild: 'portraits/elite/arandu.jpg' },
  takeda: { namn: 'Sensei Takeda', bild: 'portraits/takeda.jpg' },
  capitao: { namn: 'Capitão Duarte' }, rost: { namn: 'En röst i mörkret' }, soldat: { namn: 'Brasiliansk jägare' }
};
var MA = AV.MANUS = {
  start: 'Tupãs åsksten ligger i ett hus av sten norr om Río Apa. Mellan er och den finns en flod, en skog, ett brasilianskt jägarläger och några som har legat begravda i trehundra år och inte trivs med det.',
  flod: [
    ['rojas', 'Río Apa. Del otro lado está Mato Grosso, y en algún lugar de ahí está el templo de Tamói.'],
    ['villalba', 'Y entre nosotros y eso hay unos veinte yacarés. Conté los ojos y dividí por dos.'],
    ['rojas', 'Alguien tiene que cruzar a nado con la soga y atarla, y los demás pasamos colgados de las manos. Con gusto iría yo, pero no sé nadar.'],
    ['bloom', 'Yo sé. Derecho para abajo.'],
    ['arandu', 'El río es pariente de mi mujer. No nos hablamos.'],
    ['takeda', 'Yo llevo la cosa.'],
    ['rojas', '¿Qué cosa?'],
    ['takeda', 'La cosa. Del Japón. No se puede mojar.'],
    ['gomez', 'Soy la médica de ustedes. Si me muerden, aquí no hay nadie que pueda coserme.'],
    ['rojas', 'Entonces le recomiendo que no se deje morder, mi capitana.'],
    ['gomez', 'Deme la soga. Y mi cuchillo.'],
    ['villalba', 'Eso no es un cuchillo. Es una espada con poca confianza en sí misma.']
  ],
  flodRop: {
    kajV: ['¡Ojos a la izquierda! ¡Pase por debajo!', '¡Yacaré a la izquierda! ¡Abajo!'], kajH: ['¡Ojos a la derecha! ¡Pase por debajo!', '¡Yacaré a la derecha! ¡Abajo!'], kajF: ['¡Yacaré al frente! ¡Zambúllase!', '¡Al frente! ¡Está en la superficie, pase por debajo!'],
    pirV: ['El agua hierve a la izquierda. ¡Pirañas! ¡Manténgase a la derecha!'], pirH: ['El agua hierve a la derecha. ¡Pirañas! ¡Manténgase a la izquierda!'], pirF: ['¡Los pájaros dan vueltas al frente! ¡Pirañas! ¡Nade alrededor!'],
    stockV: ['¡Tronco por la izquierda! ¡Zambúllase!'], sten: ['Detrás de la piedra está tranquilo. ¡Tome aire ahí!'], grepp: ['¡CÓRTELO! ¡DELE EN EL HOCICO!'], fri: ['¡Se va nadando a casa a quejarse!', '¡Bien! ¡Se va a acordar de usted mucho tiempo!'], luft: ['¡Le falta aire!'], blod: ['¡Está sangrando! ¡Las pirañas lo sienten!'], halv: ['¡A mitad de camino! ¡Aquí es donde el río está más furioso!'], nara: ['¡Ya casi llega! ¡El árbol se inclina hacia usted!']
  },
  over: [
    ['gomez', '¡La soga está firme! ¡Vengan, de a uno!'],
    ['villalba', 'No mires para abajo, Bloom.'],
    ['bloom', 'No miro para abajo. Algo ahí abajo mira para arriba.'],
    ['takeda', 'La cosa está seca.']
  ],
  flodDod: { kaj: 'Kniven räckte långt, men inte hela vägen. Bloom drog in repet, och Gómez satt i andra änden, svor och krävde ett nytt försök.', pir: 'Pirajerna var sexhundra och Gómez var en. De andra drog henne i land i repet medan hon höll föredrag om sårvård.', luft: 'Luften tog slut mitt under en kajman. De andra halade in Gómez som en fisk, och hon var inte tacksam.', stock: 'En drivande stock vann på poäng. De andra halade in Gómez i repet.' },
  djungel: [
    ['arandu', 'De aquí en adelante vamos por donde el monte nos deje pasar. Las marcas de Tamói están en los árboles. Tres tajos, siempre del lado derecho.'],
    ['bloom', 'Hay mucho silencio.'],
    ['arandu', 'El monte solo calla cuando otro está cazando.'],
    ['rojas', 'Yo voy primero. No se separen, y nadie le dispara a nada que sea lindo.']
  ],
  djungelRop: { lian: ['arandu', 'Lianas. El machete, teniente. Ábrase paso.'], marke: ['arandu', 'Tres tajos. Vamos bien.'], tyst: ['villalba', 'Algo se movió. Grande. Camina en dos patas.'], ava: ['arandu', '¡Jaguareté-avá! ¡El hombre jaguar! ¡Apunte al pecho!'], avaDod: ['bloom', 'Ese no era lindo.'], ras: ['rojas', '¡El suelo cede! ¡Agárrense!'], ras2: ['villalba', '¡No hay de qué agarrarse!'] },
  djungelDod: 'Människojaguaren tog Rojas bakifrån. De andra bar honom till en källa, och han påstår att han bara vilade.',
  lager: [
    ['soldat', 'Meu Deus.'],
    ['rojas', 'Buenas noches. Buscamos un templo.']
  ],
  lagerRop: { strid: ['villalba', '¡El batallón de cazadores! ¡Son muy buenos! ¡A cubierto!'], tunna: ['villalba', '¡Los barriles de pólvora! ¡Tiren a los barriles de pólvora!'], kapten: ['bloom', '¡El oficial junto a la carpa grande! ¡El del sable!'], vagn: ['bloom', 'El portón está cerrado. Agarro su carro de pólvora y lo empujo hasta ahí. ¡Cúbranme!'], vagn2: ['gomez', '¡Vienen por los dos lados! ¡Protejan a Bloom!'], framme: ['bloom', '¡Ya está en el portón! ¡Todos atrás! ¡TIREN AL CARRO!'], nara: ['gomez', '¡Más lejos! ¡Aléjense más del carro!'], bom: ['takeda', 'El portón está abierto.'], lagtLiv: ['gomez', '¡Rojas! ¡Cúbrase un momento y pare esa hemorragia!'] },
  lagerEfter: [
    ['capitao', 'Basta. Mis muchachos ya tuvieron bastante.'],
    ['rojas', 'Entonces opinamos lo mismo, capitán.'],
    ['gomez', 'Acuéstese, ese hombro hay que coserlo. Usted también. Y ustedes, los de allá, dejen de sangrar sobre mis vendas.'],
    ['capitao', '¿Primero nos disparan y después nos remiendan?'],
    ['gomez', 'Con gusto habría empezado por la otra punta.'],
    ['capitao', 'El templo está allá arriba. Mandamos doce hombres anteayer. Ya dejamos de esperar.']
  ],
  lagerDod: 'Jägarna var fler, och de sköt bra. De andra släpade Rojas i skydd och väntade ut natten.',
  tempel: [
    ['arandu', 'La casa es más vieja que los españoles. Los que vinieron a llevarse la piedra siguen acostados ahí adentro.'],
    ['rojas', 'Acostados está bien.'],
    ['arandu', 'No dije que estuvieran quietos.']
  ],
  tempelRop: { port: ['bloom', '¡La puerta! ¡Rojas! ¡No se mueve!'], port2: ['arandu', '¡Buscamos otra entrada! ¡Encuentre el sol y la luna, ellos abren la puerta grande!'], forsta: ['rojas', 'Buenas noches. No. No, quédese acostado.'], spjut: ['rojas', 'Agujeros en el piso. Los agujeros suelen querer decir algo.'], bossa: ['rojas', 'La escopeta de elefantes de Bloom tiene un pariente. Muchas gracias.'], fyllt: ['rojas', 'Por supuesto. Todos al mismo tiempo.'], sol: ['rojas', 'El sol. Falta una.'], mane: ['rojas', 'La luna. Falta una.'], bada: ['rojas', 'Sol y luna. Ahora, a la puerta grande.'], last: ['rojas', 'Dos huecos en la puerta. Uno redondo, otro como una hoz.'], hopp: ['rojas', 'Eso sonó como una compañía entera que se levanta.'], kapten: ['rojas', 'Ese era alguien importante. Antes.'], dorr: ['rojas', 'Se abre.'] },
  tempelDod: 'De döda har tålamod. De andra bröt sig in genom taket, bar ut Rojas och frågade inget.',
  final: [
    ['rojas', 'El altar está vacío. Alguien se llevó la piedra del trueno y dejó una colilla.'],
    ['arandu', 'Humo. Tabaco. Y huellas que caminan para atrás. Ya sé quién estuvo aquí.'],
    ['villalba', 'Primero tenemos compañía. Los últimos cazadores siguieron nuestro rastro todo el camino.'],
    ['bloom', 'Y el piso se mueve.'],
    ['takeda', 'Yo sostengo la cosa.'],
    ['rojas', 'El cuarto es muy chico para seis. Uno de nosotros se adelanta. Los demás cuidan la puerta.']
  ],
  beratta: [
    'De sista jägarna hinner fram till altaret samtidigt som golvet öppnar sig. Conquistadorerna klättrar upp, och de har inte ätit på trehundra år. Efter det är det ingen som minns ordningen riktigt.',
    'När dammet lägger sig sitter en liten luden man på altaret med hatten i nacken och en cigarr i mungipan. Runt halsen hänger Tupãs åsksten. Han letar efter sin caña, och han är inte på humör.',
    'Då harklar sig Takeda. ”Saken”, säger han, och räcker fram flaskan. El Pombero dricker, blundar länge och tar av sig stenen. Den mullrar ändå bara och väcker honom.'
  ],
  // Lägerelden. Närstriden vid altaret spelas inte som om den händer: den är det som elitstyrkan berättar
  // om kvällen, och elitsoldater skryter. Skaparens idé. skryt står under porträttet när man väljer berättare,
  // borjan sägs innan striden börjar, slut när den är över, och sist avslutar oavsett vem som berättade.
  eld: {
    rubrik: 'Vem får berätta?',
    text: ['Samma natt, en halv dagsmarsch från templet. Åskstenen ligger inlindad i Rojas poncho, och alla sex vill berätta hur de fick den.', 'Det som följer är skryt vid en lägereld: tecknat splatter, svordomar och svart humor. Ingenting av det behöver ha hänt. Det är inget för barn.'],
    intro: [
      ['villalba', 'La piedra está caliente. Está ahí en el poncho, ronroneando como un gato.'],
      ['gomez', 'Mañana uno de nosotros tiene que informar cómo la conseguimos. Más vale que nos pongamos de acuerdo sobre lo que pasó.'],
      ['rojas', 'Es simple. Cuento yo.'],
      ['arandu', 'Cuentan todos. Después elegimos al que menos miente.'],
      ['bloom', 'Yo estuve ahí.'],
      ['takeda', 'Sake.']
    ],
    skryt: { rojas: 'Det var fyrtio. Minst.', bloom: 'Tre ord. Resten med nävarna.', gomez: 'Berättar det som en obduktion.', villalba: 'Minst av alla, och värst.', arandu: 'Andarna gjorde det mesta.', takeda: 'Ett hugg. Sedan te.' },
    borjan: {
      rojas: [['rojas', 'El altar estaba vacío, y por la puerta entraron cuarenta cazadores. Les pedí a los demás que cuidaran la puerta. No hizo falta.'], ['gomez', 'Cuarenta.'], ['rojas', 'Los conté después. Me llevó un rato.']],
      bloom: [['bloom', 'Vinieron. Pegué.'], ['rojas', 'Podés explayarte un poco, si querés.'], ['bloom', 'Vinieron los muertos. A esos también les pegué.']],
      gomez: [['gomez', 'Me adelanté sola, porque soy la única acá que sabe dónde duele. El primero recibió un diagnóstico. El segundo, una derivación.'], ['rojas', '¿Y los conquistadores?'], ['gomez', 'Fallecidos al llegar. Los hice fallecer una vez más, por las dudas.']],
      villalba: [['villalba', 'Soy la más chica, así que nunca me vieron venir. Lo último que vio el primer cazador fue mi rodilla.'], ['rojas', 'Y después lo viste al Pombero.'], ['villalba', 'Después peleé con el Pombero. Esa es toda la historia, Rojas.']],
      arandu: [['arandu', 'Les pedí ayuda a los espíritus, y mandaron un jaguar. El resto lo hizo él.'], ['villalba', 'Yo no vi ningún jaguar.'], ['arandu', 'Él te vio a vos. Le pareció que tenías cara de hambre, y te dejó tranquila.']],
      takeda: [['takeda', 'Me adelanté. Un tajo. Después tomamos té.'], ['rojas', 'No tomamos ningún té.'], ['takeda', 'Ustedes no tomaron té.']]
    },
    slut: {
      rojas: [['gomez', 'Eran dos cazadores, Rojas.'], ['rojas', 'Dos que peleaban como cuarenta. Así se cuenta.'], ['villalba', '¿Y el cañón? ¿Adentro de un templo?'], ['rojas', 'Estaba ahí.']],
      bloom: [['villalba', '¿Y el chiquito peludo?'], ['bloom', 'A ese le pegué último.']],
      gomez: [['bloom', 'La jeringa.'], ['gomez', 'La jeringa era exactamente de ese tamaño. Soy médica. Yo no exagero las medidas.']],
      villalba: [['rojas', 'Fue un poema hermoso, Villalba.'], ['villalba', 'Dormí con un ojo abierto esta noche.']],
      arandu: [['gomez', 'Llevo veinte años remendando gente. Esas heridas no las hace ningún jaguar.'], ['arandu', 'No. Fue un espíritu.']],
      takeda: [['rojas', '¿Y la piedra? ¿Cómo conseguimos la piedra, al final?'], ['takeda', 'Sake.']]
    },
    sist: [['arandu', 'La piedra la cambiamos por el sake de Takeda. Es lo único cierto que se dijo esta noche.'], ['gomez', 'En el informe voy a poner que nos la regalaron.'], ['rojas', 'Poné cuarenta cazadores.']],
    rad: 'Vid lägerelden: {namn} berättar',
    sant: 'Hoppa över skrytet: säg bara hur det gick',
    paus: 'Paus i berättelsen', om: 'Börja om berättelsen', byt: 'Låt någon annan berätta'
  },
  slutRubrik: 'Åskstenen är er',
  slut: [
    'El Pombero sitter kvar på altaret med sakeflaskan mellan knäna och nynnar. Han vinkar inte, men han kastar inget efter er heller.',
    'Tupãs åsksten är tyngre än den ser ut. Rojas lindar in den i sin poncho. Ute har regnet slutat, och långt borta, åt Humaitá till, mullrar det som om något har vaknat och är på gott humör.'
  ]
};
// Alla repliker som en lista med fasta id, för röstmanuset (tts/exportera.js) och för uppspelningen
var karta = null;
MA.allaRepliker = function () {
  var ut = [], sett = {}; function lagg(scen, id, vem, text) { if (sett[text]) return; sett[text] = 1; ut.push({ id: 'ask_' + id, scen: 'Åskstenen: ' + scen, vem: vem, text: text }); }
  [['flod', 'Floden'], ['over', 'Floden'], ['djungel', 'Djungeln'], ['lager', 'Lägret'], ['lagerEfter', 'Lägret'], ['tempel', 'Templet'], ['final', 'Vid altaret']].forEach(function (g) { MA[g[0]].forEach(function (r, i) { lagg(g[1], g[0].toLowerCase() + '_' + (i < 9 ? '0' : '') + (i + 1), r[0], r[1]); }); });
  Object.keys(MA.flodRop).forEach(function (k) { MA.flodRop[k].forEach(function (t, i) { lagg('Floden, rop', 'rop_' + k.toLowerCase() + '_' + (i + 1), MA.flodVem(k), t); }); });
  [['djungelRop', 'Djungeln, rop'], ['lagerRop', 'Lägret, rop'], ['tempelRop', 'Templet, rop']].forEach(function (g) { Object.keys(MA[g[0]]).forEach(function (k) { lagg(g[1], g[0].replace('Rop', '').toLowerCase() + '_rop_' + k.toLowerCase(), MA[g[0]][k][0], MA[g[0]][k][1]); }); });
  // lägerelden
  var E = MA.eld; E.intro.forEach(function (r, i) { lagg('Lägerelden', 'eld_intro_' + (i + 1), r[0], r[1]); });
  Object.keys(E.borjan).forEach(function (k) { E.borjan[k].forEach(function (r, i) { lagg('Lägerelden, ' + k + ' berättar', 'eld_' + k + '_b' + (i + 1), r[0], r[1]); }); E.slut[k].forEach(function (r, i) { lagg('Lägerelden, efter ' + k, 'eld_' + k + '_s' + (i + 1), r[0], r[1]); }); });
  E.sist.forEach(function (r, i) { lagg('Lägerelden', 'eld_sist_' + (i + 1), r[0], r[1]); });
  return ut;
};
MA.flodVem = function (k) { return /^fri/.test(k) || k === 'luft' ? 'bloom' : /^pir|blod/.test(k) ? 'arandu' : k === 'sten' || k === 'nara' ? 'rojas' : k === 'halv' ? 'takeda' : 'villalba'; };
MA.tal = function (text) { if (!karta) { karta = {}; MA.allaRepliker().forEach(function (r) { karta[r.text] = r.id; }); } return karta[text] || null; };
})();
