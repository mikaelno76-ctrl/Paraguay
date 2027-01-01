/* Fälttåget – manuset till sjukhuset i Piribebuy (ft_sjukhus_manus.js). Bara text.
   Spelet (ft_sjukhus.js) visar raderna, och tts/exportera.js tar med dem i röstmanuset.
   Finns ljudfilen ljud/tal/sjh_<nyckel>.mp3 spelas den när raden visas.
   En rad är [vem, text, översättning, stil]: vem = null är berättaren, översättningen finns
   bara när repliken sägs på portugisiska, och stilen är en egen anvisning till rösten. */
(function (root) {
'use strict';
var FT = root.FT = root.FT || {};
var GO = 'in Swedish, low and tender, tired but steady, the usual sarcasm gone tonight; a slight Spanish accent';
var VR = 'in Swedish, screaming in helpless rage, the voice breaking; a slight Spanish accent';
var VL = 'in Swedish, hoarse after crying, very quiet and absolutely determined, speaking to a small child; a slight Spanish accent';
var RO = 'in Swedish, very low and calm, no anger left, absolute resolve, standing in the rain; a slight Spanish accent';
FT.SJUKHUS = {
  scen: 'Misión: el hospital de Piribebuy',
  roller: { gomez: 'ask_gomez', villalba: 'ask_villalba', rojas: 'ask_rojas', isabel: 'sjh_isabel', tyst: 'sjh_pojken', sergeant: 'sjh_sergeant', fange: 'sjh_fange' },
  berattare: 'in Swedish, very quietly and slowly, close to the listener, like someone telling what happened one night long ago; no drama in the voice',
  rader: {
    // ── salen ──
    in1: [null, 'Piribebuy, la noche del once de agosto de mil ochocientos sesenta y nueve. El hospital es un galpón largo con techo de paja. Al oeste se oyen los cañones, por ahora como truenos.'],
    in2: ['isabel', 'Los que pueden caminar ya se fueron. Aquí están los que no pueden. Y los niños.'],
    in3: [null, 'A la capitana Gómez la temen a lo largo de todo el Paraná por sus cuchillos. Esta noche tiene un rollo de lienzo en las manos.'],
    liten: ['gomez', 'No estás herida, mi chiquita. Solo tienes miedo. Yo también.', null, GO],
    tystforst: ['gomez', 'El que grita tiene aire en los pulmones. Empiezo por el que calla.', null, GO],
    blek1: [null, 'Mientras ella venda, el niño de al lado se ha puesto cada vez más pálido. No ha dicho una palabra en todo este tiempo.'],
    blek2: ['gomez', 'Perdóname. A ti debí haberte visto primero.', null, GO],
    ont1: ['tyst', '¿A ti también te duele?'],
    ont2: ['gomez', 'A veces.', null, GO],
    ont3: [null, 'Asiente, como si fuera la respuesta que esperaba.'],
    ut1: [null, 'El niño de la rodilla deja de gritar cuando le dan el rollo para que lo sostenga él mismo.'],
    ut2: [null, 'A la más pequeña le toca una tira alrededor de la mano, por justicia, y se duerme contra el hombro de Gómez antes de que el nudo esté hecho.'],
    ut3: [null, 'Un cañón, más cerca ahora. La paja del techo se mueve.'],
    ut4: ['gomez', 'Sáquenlos. Por atrás. Ahora.', null, 'in Swedish, low and urgent, an order given quietly so the children are not frightened; a slight Spanish accent'],
    // ── bakvägen (texterna svävar förbi medan man går) ──
    vag1: [null, 'El camino de atrás es barro. Rojas va primero, con el farol protegido bajo la capa.'],
    vag2: [null, 'Bloom carga a una criatura en las manos que han quebrado espinazos.'],
    vag3: [null, 'Con los dientes apretados. Con una lágrima en el rabillo del ojo que nadie finge ver.'],
    vag4: [null, 'Takeda va detrás, callado como un fantasma. Un niño sobre cada hombro, en vez de uno en brazos.'],
    vag5: [null, 'Uno de los niños se ha dormido contra su cuello. Él, que nunca cambia el paso, camina más despacio.'],
    vag6: [null, 'Detrás de ellos otros han empezado a cargar: mujeres del pueblo, ancianos, heridos que sostienen a heridos.'],
    vag7: [null, 'Los cañones del oeste han empezado a afinar la puntería.'],
    as1: [null, 'Arriba, en la loma, esperan las carretas de bueyes. Bloom deja a la criatura en brazos de una mujer y se queda parado con las manos vacías.'],
    as2: [null, 'Después baja otra vez. Quedan muchos.'],
    // ── köket ──
    kok1: [null, 'Tarde en la noche la sala está casi vacía. De la cocina llega ruido de loza.'],
    kok2: [null, 'La cabo Villalba ha encontrado las tazas de café del hospital. Las va tomando de a una.'],
    kok3: ['villalba', '¡Argentinos! ¡Brasileños!', null, VR],
    kok4: ['villalba', '¡Emperadores, presidentes, generales! ¡Al diablo con todos ustedes!', null, VR],
    kok5: [null, 'Los maldice a todos, una taza para cada uno.'],
    vagg: [null, 'Cuando se acaban las tazas, golpea la pared. Una y otra vez.'],
    hand: [null, 'Él no dice nada. Lo dice su cara: ya basta. Seguimos adelante.'],
    kast: [null, 'La rabia afloja. Ella se le echa al cuello.'],
    famn1: [null, 'Los dedos se le clavan en la espalda. No quiere soltarlo.'],
    famn2: [null, 'Que él esté ahí parado es, en este momento, su única razón para existir.'],
    famn3: [null, 'Más pena de la que una persona común alcanza a sacar en diez vidas.'],
    efter: [null, 'Lo suelta y se seca la cara con la manga. No le queda nada adentro.'],
    ogon: [null, 'En el rincón hay una niña pequeña. Lo ha visto todo, con los ojos muy abiertos.'],
    reser: [null, 'Villalba la ve. Algo vuelve. Endereza la espalda.'],
    lyft1: [null, 'Se acerca y levanta a la niña.'],
    lofte1: ['villalba', 'Nunca más vas a sufrir una injusticia en toda tu vida.', null, VL],
    lofte2: ['villalba', 'Tendrá que ser sobre mi cadáver.', null, VL],
    lofte3: ['villalba', 'Yo te voy a cuidar, pase lo que pase.', null, VL],
    lyft2: [null, 'Después sigue adelante, con la niña en brazos.'],
    // ── den sista britsen ──
    fange1: [null, 'En el último catre hay un prisionero brasileño con la pierna entablillada. La mira y espera que lo dejen.'],
    fange2: [null, 'Villalba, que hace un momento maldecía a todos los brasileños, se queda largo rato mirándolo.'],
    fange3: ['villalba', 'Tú también.', null, 'in Swedish, hoarse and flat, almost reluctant, two words; a slight Spanish accent'],
    fange4: [null, 'Envuelve a la niña en su casaca, se la acomoda en la cadera, pasa el brazo de él sobre sus hombros y lo levanta.'],
    fange5: [null, 'Fue esclavo hasta que el ejército lo necesitó. Toda su vida ha cargado a otros. Nadie lo había cargado a él.'],
    // ── bakdörren ──
    port1: [null, 'Es la última vuelta. Frente a la puerta de atrás hay una avanzada brasileña: cuatro hombres, empapados, con los fusiles en alto.'],
    alto: ['sergeant', 'Alto! Ninguém passa!', '¡Alto! ¡Nadie pasa!', 'in Brazilian Portuguese, a sergeant shouting a sharp order in heavy rain, tense'],
    rojas1: ['rojas', 'Fuera del camino.', null, RO],
    rojas2: ['rojas', 'La injusticia ya ha ganado bastantes victorias en esta guerra. Esta no se la lleva.', null, RO],
    rojas3: ['rojas', 'Pueden disparar. Pero sepan que jamás he peleado limpio un solo día, y no pienso empezar esta noche.', null, RO],
    port2: [null, 'Nadie se mueve. La lluvia corre por el cañón del fusil del sargento.'],
    port3: [null, 'Entonces la ven: la pequeña cabo en mangas de camisa, con una criatura en la cadera, y sobre sus hombros un hombre con la casaca azul de ellos.'],
    fangen: ['fange', 'Deixe-os passar, sargento. Ela me carregou.', 'Déjelos pasar, sargento. Ella me cargó.'],
    port4: [null, 'El sargento baja el fusil. Uno de los otros se quita la gorra.'],
    port5: [null, 'Se hacen a un lado, y nadie dice nada.'],
    // ── det brasilianska lägret, och morgonen efter ──
    lager1: [null, 'Una hora después, en el campamento brasileño.'],
    lager2: ['sergeant', 'El hospital estaba vacío, senhor capitão. Allí no hace falta que vaya nadie.'],
    lager3: ['sergeant', 'Al sur del pueblo hay una loma desierta. Ahí deberíamos atrincherarnos. Ahí difícilmente encontremos resistencia.'],
    lager4: [null, 'Le mintieron a su jefe.'],
    tom: [null, 'Al día siguiente, cuando cayó la ciudad, era verdad.', null, 'in Swedish, almost a whisper, then silence']
  }
};
})(typeof window !== 'undefined' ? window : globalThis);
