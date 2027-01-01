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
  capitao: { namn: 'Capitão Duarte' }, rost: { namn: 'Una voz en la oscuridad' }, soldat: { namn: 'Cazador brasileño' }
};
var MA = AV.MANUS = {
  start: 'La piedra del trueno de Tupã está en una casa de piedra al norte del río Apa. Entre ustedes y ella hay un río, una selva, un campamento de cazadores brasileños y unos cuantos que llevan trescientos años enterrados y no están a gusto.',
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
  flodDod: { kaj: 'El cuchillo llegó lejos, pero no hasta el final. Bloom recogió la cuerda, y Gómez venía en la otra punta, maldiciendo y exigiendo otro intento.', pir: 'Las pirañas eran seiscientas y Gómez era una. Los demás la sacaron a tierra con la cuerda mientras ella daba una charla sobre curación de heridas.', luft: 'El aire se acabó justo debajo de un yacaré. Los demás sacaron a Gómez como a un pez, y ella no lo agradeció.', stock: 'Un tronco a la deriva ganó por puntos. Los demás sacaron a Gómez con la cuerda.' },
  djungel: [
    ['arandu', 'De aquí en adelante vamos por donde el monte nos deje pasar. Las marcas de Tamói están en los árboles. Tres tajos, siempre del lado derecho.'],
    ['bloom', 'Hay mucho silencio.'],
    ['arandu', 'El monte solo calla cuando otro está cazando.'],
    ['rojas', 'Yo voy primero. No se separen, y nadie le dispara a nada que sea lindo.']
  ],
  djungelRop: { lian: ['arandu', 'Lianas. El machete, teniente. Ábrase paso.'], marke: ['arandu', 'Tres tajos. Vamos bien.'], tyst: ['villalba', 'Algo se movió. Grande. Camina en dos patas.'], ava: ['arandu', '¡Jaguareté-avá! ¡El hombre jaguar! ¡Apunte al pecho!'], avaDod: ['bloom', 'Ese no era lindo.'], ras: ['rojas', '¡El suelo cede! ¡Agárrense!'], ras2: ['villalba', '¡No hay de qué agarrarse!'] },
  djungelDod: 'El hombre jaguar agarró a Rojas por la espalda. Los demás lo cargaron hasta una vertiente, y él asegura que solo estaba descansando.',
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
  lagerDod: 'Los cazadores eran más, y tiraban bien. Los demás arrastraron a Rojas a cubierto y esperaron a que pasara la noche.',
  tempel: [
    ['arandu', 'La casa es más vieja que los españoles. Los que vinieron a llevarse la piedra siguen acostados ahí adentro.'],
    ['rojas', 'Acostados está bien.'],
    ['arandu', 'No dije que estuvieran quietos.']
  ],
  tempelRop: { port: ['bloom', '¡La puerta! ¡Rojas! ¡No se mueve!'], port2: ['arandu', '¡Buscamos otra entrada! ¡Encuentre el sol y la luna, ellos abren la puerta grande!'], forsta: ['rojas', 'Buenas noches. No. No, quédese acostado.'], spjut: ['rojas', 'Agujeros en el piso. Los agujeros suelen querer decir algo.'], bossa: ['rojas', 'La escopeta de elefantes de Bloom tiene un pariente. Muchas gracias.'], fyllt: ['rojas', 'Por supuesto. Todos al mismo tiempo.'], sol: ['rojas', 'El sol. Falta una.'], mane: ['rojas', 'La luna. Falta una.'], bada: ['rojas', 'Sol y luna. Ahora, a la puerta grande.'], last: ['rojas', 'Dos huecos en la puerta. Uno redondo, otro como una hoz.'], hopp: ['rojas', 'Eso sonó como una compañía entera que se levanta.'], kapten: ['rojas', 'Ese era alguien importante. Antes.'], dorr: ['rojas', 'Se abre.'] },
  tempelDod: 'Los muertos tienen paciencia. Los demás entraron por el techo, sacaron a Rojas y no preguntaron nada.',
  final: [
    ['rojas', 'El altar está vacío. Alguien se llevó la piedra del trueno y dejó una colilla.'],
    ['arandu', 'Humo. Tabaco. Y huellas que caminan para atrás. Ya sé quién estuvo aquí.'],
    ['villalba', 'Primero tenemos compañía. Los últimos cazadores siguieron nuestro rastro todo el camino.'],
    ['bloom', 'Y el piso se mueve.'],
    ['takeda', 'Yo sostengo la cosa.'],
    ['rojas', 'El cuarto es muy chico para seis. Uno de nosotros se adelanta. Los demás cuidan la puerta.']
  ],
  beratta: [
    'Los últimos cazadores llegan al altar en el momento en que se abre el suelo. Los conquistadores suben trepando, y no comen desde hace trescientos años. Después de eso nadie recuerda bien el orden.',
    'Cuando se asienta el polvo hay un hombrecito peludo sentado en el altar, con el sombrero en la nuca y un cigarro en la comisura. Del cuello le cuelga la piedra del trueno de Tupã. Busca su caña, y no está de humor.',
    'Entonces Takeda carraspea. «El asunto», dice, y le alcanza la botella. El Pombero bebe, cierra los ojos largo rato y se saca la piedra. De todos modos solo retumba y lo despierta.'
  ],
  // Lägerelden. Närstriden vid altaret spelas inte som om den händer: den är det som elitstyrkan berättar
  // om kvällen, och elitsoldater skryter. Skaparens idé. skryt står under porträttet när man väljer berättare,
  // borjan sägs innan striden börjar, slut när den är över, och sist avslutar oavsett vem som berättade.
  eld: {
    rubrik: '¿Quién lo cuenta?',
    text: ['Esa misma noche, a media jornada del templo. La Piedra del Trueno está envuelta en el poncho de Rojas, y los seis quieren contar cómo la consiguieron.', 'Lo que sigue son fanfarronadas de fogón: sangre de historieta, malas palabras y humor negro. Nada de eso tiene por qué haber pasado. No es para niños.'],
    intro: [
      ['villalba', 'La piedra está caliente. Está ahí en el poncho, ronroneando como un gato.'],
      ['gomez', 'Mañana uno de nosotros tiene que informar cómo la conseguimos. Más vale que nos pongamos de acuerdo sobre lo que pasó.'],
      ['rojas', 'Es simple. Cuento yo.'],
      ['arandu', 'Cuentan todos. Después elegimos al que menos miente.'],
      ['bloom', 'Yo estuve ahí.'],
      ['takeda', 'Sake.']
    ],
    skryt: { rojas: 'Eran cuarenta. Mínimo.', bloom: 'Tres palabras. Lo demás, con los puños.', gomez: 'Lo cuenta como una autopsia.', villalba: 'La más chica de todos, y la peor.', arandu: 'Los espíritus hicieron casi todo.', takeda: 'Un tajo. Después, té.' },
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
    rad: 'Junto al fogón: cuenta {namn}',
    sant: 'Saltar las fanfarronadas: di nada más cómo salió',
    paus: 'Pausa en el relato', om: 'Empezar el relato de nuevo', byt: 'Que lo cuente otro'
  },
  slutRubrik: 'La Piedra del Trueno es de ustedes',
  slut: [
    'El Pombero se queda sentado en el altar con la botella de sake entre las rodillas, tarareando. No saluda, pero tampoco les tira nada.',
    'La piedra del trueno de Tupã pesa más de lo que parece. Rojas la envuelve en su poncho. Afuera dejó de llover, y a lo lejos, hacia Humaitá, retumba como si algo hubiera despertado de buen humor.'
  ]
};
// Alla repliker som en lista med fasta id, för röstmanuset (tts/exportera.js) och för uppspelningen
var karta = null;
MA.allaRepliker = function () {
  var ut = [], sett = {}; function lagg(scen, id, vem, text) { if (sett[text]) return; sett[text] = 1; ut.push({ id: 'ask_' + id, scen: 'La Piedra del Trueno: ' + scen, vem: vem, text: text }); }
  [['flod', 'El río'], ['over', 'El río'], ['djungel', 'La selva'], ['lager', 'El campamento'], ['lagerEfter', 'El campamento'], ['tempel', 'El templo'], ['final', 'Junto al altar']].forEach(function (g) { MA[g[0]].forEach(function (r, i) { lagg(g[1], g[0].toLowerCase() + '_' + (i < 9 ? '0' : '') + (i + 1), r[0], r[1]); }); });
  Object.keys(MA.flodRop).forEach(function (k) { MA.flodRop[k].forEach(function (t, i) { lagg('El río, grito', 'rop_' + k.toLowerCase() + '_' + (i + 1), MA.flodVem(k), t); }); });
  [['djungelRop', 'La selva, grito'], ['lagerRop', 'El campamento, grito'], ['tempelRop', 'El templo, grito']].forEach(function (g) { Object.keys(MA[g[0]]).forEach(function (k) { lagg(g[1], g[0].replace('Grito', '').toLowerCase() + '_rop_' + k.toLowerCase(), MA[g[0]][k][0], MA[g[0]][k][1]); }); });
  // lägerelden
  var E = MA.eld; E.intro.forEach(function (r, i) { lagg('El fogón', 'eld_intro_' + (i + 1), r[0], r[1]); });
  Object.keys(E.borjan).forEach(function (k) { E.borjan[k].forEach(function (r, i) { lagg('El fogón, ' + k + ' cuenta', 'eld_' + k + '_b' + (i + 1), r[0], r[1]); }); E.slut[k].forEach(function (r, i) { lagg('El fogón, después ' + k, 'eld_' + k + '_s' + (i + 1), r[0], r[1]); }); });
  E.sist.forEach(function (r, i) { lagg('El fogón', 'eld_sist_' + (i + 1), r[0], r[1]); });
  return ut;
};
MA.flodVem = function (k) { return /^fri/.test(k) || k === 'luft' ? 'bloom' : /^pir|blod/.test(k) ? 'arandu' : k === 'sten' || k === 'nara' ? 'rojas' : k === 'halv' ? 'takeda' : 'villalba'; };
MA.tal = function (text) { if (!karta) { karta = {}; MA.allaRepliker().forEach(function (r) { karta[r.text] = r.id; }); } return karta[text] || null; };
})();
