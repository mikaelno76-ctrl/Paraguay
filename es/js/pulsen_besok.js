/* === PULSENS BESÖKARE (pulsen_besok.js) ===
   Människor som knackar på i lugna lägen. Pulsen väljer vem som kommer utifrån vad den
   tror om spelaren (se pulsen.js). Alla är påhittade personer i en historisk miljö.

   Fält: id, axel (svard/bordet/folket), namn, titel, plats, figur (siluett i rutan),
   halsning (+ halsningSv), text (vad besökaren säger), ja/nej (knapparna), svar (vad som
   händer när spelaren tar emot), effekt (det konkreta utfallet i en mening),
   utfall (kö till storkartans spelläge), steg (sparas i Pulsens vägar), krav (vem som
   måste ha kommit före).

   Svärdet ger doktriner som gäller i fälttågets slag. Folket ger folkets stöd: +8 prestige
   per steg i fälttågets slag (högst +40) och mat på storkartan. Bordet förbättrar
   relationerna på storkartan och i diplomatin, och lägger grunden till den diplomatiska segern. */
(function (root) {
'use strict';
var lista = [
  // ═════ Svärdet ═════
  { id: 'knip', axel: 'svard', namn: 'Mayor Cañete', titel: 'Mayor Ramón Cañete, de infantería', plats: 'El campamento de Paso Pucú, al anochecer', figur: 'kepi',
    halsning: 'Con permiso, señor.', halsningSv: 'Con permiso, señor.',
    text: 'Pasé toda la noche dibujando en la arena. El enemigo se forma como si solo pudiéramos llegar de frente. Deme un batallón delante de ellos y otro detrás, y los partimos como una nuez.',
    ja: 'Que lo muestre', nej: 'Ahora no, mayor',
    svar: 'El mayor traza la maniobra con la punta del sable. Los oficiales se amontonan alrededor de la arena, y alguien empieza a sonreír.',
    effekt: 'Nueva doctrina en las batallas de la campaña, la Tenaza: cuando atacas a una unidad que ya tiene a una de las tuyas del otro lado, el ataque recibe +2.' },
  { id: 'natt', axel: 'svard', namn: 'El baqueano Benítez', titel: 'Tomás Benítez, conocedor de senderos', plats: 'De los esteros de Ñeembucú', figur: 'halmhatt',
    halsning: 'Mba\'éichapa, karai.', halsningSv: '¿Cómo está, señor? (guaraní)',
    text: 'Conozco cada sendero de los esteros, también los que solo se ven a la luz de la luna. Déjeme guiar a los soldados mientras el enemigo duerme, y al salir el sol estarán donde tienen que estar.',
    ja: 'Aceptarlo', nej: 'Ahora no',
    svar: 'Benítez se quita el sombrero, se pone en cuclillas y empieza a dibujar senderos con una paja: aquí hay tierra firme, aquí un caballo se hunde hasta el pecho.',
    effekt: 'Nueva doctrina en las batallas de la campaña, la Marcha nocturna: tus unidades de tierra se mueven un paso más durante el primer turno de la batalla.' },
  { id: 'spaning', axel: 'svard', namn: 'El capitán Insfrán', titel: 'Capitán Juan Insfrán, de caballería', plats: 'Con un catalejo francés en la mano', figur: 'kepi',
    halsning: 'Mi señor.', halsningSv: 'Mi señor.',
    text: 'Peleamos a ciegas. Quiero jinetes en cada loma y un hombre en cada palmera antes de que empiece la batalla. Cuesta caballos, pero ahorra batallones.',
    ja: 'Darle los jinetes', nej: 'Ahora no, capitán',
    svar: 'Insfrán saluda y desaparece antes de que se asiente el polvo. Esa misma tarde hay un muchacho con un espejo en la copa de la palmera más alta.',
    effekt: 'Nueva doctrina en las batallas de la campaña, la Exploración: tus unidades ven una casilla más lejos.' },
  { id: 'klockor', axel: 'svard', namn: 'El maestro fundidor Ortiz', titel: 'Maestro Pedro Ortiz, de la fundición de Ybycuí', plats: 'Tiznado hasta los codos', figur: 'mossa',
    halsning: 'Buenas, señor.', halsningSv: 'Buenas, señor.',
    text: 'El alto horno trabaja día y noche, pero falta metal. En cada pueblo cuelga una campana de buen bronce. Diga una palabra y las campanas serán cañones. Los curas no se lo van a agradecer.',
    ja: 'Fundir las campanas', nej: 'Dejar las campanas donde están',
    svar: 'Ese domingo hay silencio en los pueblos. En Ybycuí arden los hornos, y los cañones llevan el nombre de los santos cuyas campanas fueron.',
    effekt: 'El gran mapa: +25 armas modernas en el depósito.',
    utfall: [{ typ: 'resurs', nyckel: 'modern_weapons', v: 25, text: 'las campanas de las iglesias se volvieron cañones, +25 armas modernas' }] },
  { id: 'fastning', axel: 'svard', namn: 'El ingeniero Hale', titel: 'Edward Hale, ingeniero británico al servicio del Paraguay', plats: 'Con planos bajo el brazo', figur: 'cylinder',
    halsning: 'Sir. Señor, I mean.', halsningSv: 'Sir. Señor, quiero decir.',
    text: 'Humaitá es fuerte, pero toda fortaleza tiene un punto débil, y yo encontré el de ustedes. Déjeme reconstruir las baterías que dan al río antes de que los brasileños también lo encuentren.',
    ja: 'Reconstruir las baterías', nej: 'Ahora no',
    svar: 'Hale trabaja tres semanas con mil hombres y una paciencia infinita. Después dice que es lo único en Sudamérica construido según los planos.',
    effekt: 'El gran mapa: las fortificaciones de Asunción y Humaitá suben un nivel.',
    utfall: [{ typ: 'fort', prov: 'asuncion', v: 1 }] },

  // ═════ Bordet ═════
  { id: 'lima', axel: 'bordet', namn: 'El enviado de Lima', titel: 'Don Manuel Ugarte, enviado del Perú', plats: 'Cubierto de polvo tras tres semanas cruzando los Andes', figur: 'cylinder',
    halsning: 'Excelencia.', halsningSv: 'Excelencia.',
    text: 'El Perú no ha olvidado cómo España entró en nuestros puertos. A un país pequeño que está solo se lo comen; a un país pequeño con amigos se lo respeta. Mi gobierno quiere oír lo que el Paraguay tiene para decir.',
    ja: 'Convidarlo con mate', nej: 'Ahora no',
    svar: 'Hablan hasta mucho después de medianoche. Don Manuel no dice mucho, pero lo escribe todo.',
    effekt: 'El gran mapa y la diplomacia: relación con el Perú +10.',
    utfall: [{ typ: 'relation', land: 'peru', v: 10 }] },
  { id: 'santacruz', axel: 'bordet', namn: 'Doña Carmen, de Santa Cruz', titel: 'Doña Carmen Suárez, viuda de comerciante', plats: 'De Santa Cruz de la Sierra, con cuarenta mulas', figur: 'sjal',
    halsning: 'Buenas tardes, señor.', halsningSv: 'Buenas tardes, señor.',
    text: 'Mis mulas cruzan el Chaco más seguido que sus soldados. Déjeme llevar sus cartas a La Paz, y yerba de regreso, y Bolivia será una vecina en vez de una extraña.',
    ja: 'Cerrar trato con ella', nej: 'Ahora no',
    svar: 'Doña Carmen regatea como un general y paga como un banco. Cuando se va, ustedes tienen una ruta comercial y una carta para La Paz.',
    effekt: 'El gran mapa y la diplomacia: relación con Bolivia +8 y +40 mercancías.',
    utfall: [{ typ: 'relation', land: 'bolivia', v: 8 }, { typ: 'resurs', nyckel: 'yerba', v: 40, text: 'comercio por el Chaco, +40 mercancías' }] },
  { id: 'quito', axel: 'bordet', namn: 'El padre Andrade', titel: 'Padre Vicente Andrade, de Quito', plats: 'De regreso de Roma', figur: 'prast',
    halsning: 'La paz sea con usted.', halsningSv: 'La paz sea con usted.',
    text: 'He visto Europa. Allá las grandes potencias arreglan la suerte de los países pequeños con una copa de vino. Aquí podríamos hacerlo distinto, si tan solo habláramos primero entre nosotros.',
    ja: 'Escucharlo', nej: 'Ahora no, padre',
    svar: 'El padre se queda una semana. Cuando se va lleva una carta para Quito y una lista de nombres que deberían conocerse.',
    effekt: 'El gran mapa y la diplomacia: relación con el Ecuador +10.',
    utfall: [{ typ: 'relation', land: 'ecuador', v: 10 }] },
  { id: 'santiago', axel: 'bordet', namn: 'El correo de Santiago', titel: 'Ignacio Rojas, correo del cónsul de Chile', plats: 'Reventó dos caballos', figur: 'hatt',
    halsning: 'Señor.', halsningSv: 'Señor.',
    krav: function (P) { return P.harSteg('bordet', 'lima'); },
    text: 'El cónsul manda saludos, y una pregunta. Ha oído que el Paraguay habla con Lima. Si es cierto, Chile no quiere ser el último en saberlo.',
    ja: 'Responderle al cónsul', nej: 'Que espere',
    svar: 'Escribes una respuesta corta y cortés. Lo largo y lo importante está entre líneas, y el correo parte antes de que se seque la tinta.',
    effekt: 'El gran mapa y la diplomacia: relación con Chile +10.',
    utfall: [{ typ: 'relation', land: 'chile', v: 10 }] },
  { id: 'kongressen', axel: 'bordet', namn: 'El congreso de Lima', titel: 'Una invitación sellada', plats: 'Lacre rojo con el escudo del Perú', figur: 'kuvert',
    halsning: 'Al Gobierno del Paraguay.', halsningSv: 'Al Gobierno del Paraguay.',
    krav: function (P) { return P.antalSteg('bordet') >= 2; },
    text: 'Representantes de las repúblicas americanas se reúnen en Lima para hablar de defensa común. El lugar del Paraguay en la mesa está vacío. La carta pregunta si va a seguir así.',
    ja: 'Enviar un delegado', nej: 'Dejar la carta a un lado',
    svar: 'Eliges a tu mejor orador y a tu enviado menos belicoso, y los mandas a través de los Andes. Este es el comienzo de otro camino para salir de la guerra.',
    effekt: 'El gran mapa y la diplomacia: relaciones con el Perú, Bolivia, Chile y el Ecuador +5.',
    utfall: [{ typ: 'relation', land: 'peru', v: 5 }, { typ: 'relation', land: 'bolivia', v: 5 }, { typ: 'relation', land: 'chile', v: 5 }, { typ: 'relation', land: 'ecuador', v: 5 }] },

  // ═════ Folket ═════
  { id: 'flygblad', axel: 'folket', namn: 'El estudiante Riquelme', titel: 'Mateo Riquelme, estudiante', plats: 'Con un fajo de volantes bajo la chaqueta', figur: 'mossa',
    halsning: 'Buenas noches, señor.', halsningSv: 'Buenas noches, señor.',
    text: 'Los soldados saben dónde pelear, pero no por qué. Déjeme leerles las noticias en voz alta por las noches, en guaraní, para que entiendan por qué arriesgan la vida.',
    ja: 'Dejar que lea', nej: 'Ahora no',
    svar: 'La primera noche escuchan doce hombres. La cuarta tiene que subirse a un carro para que lo oigan.',
    effekt: 'Apoyo del pueblo en las batallas de la campaña: +8 de prestigio para refuerzos.' },
  { id: 'sjukvard', axel: 'folket', namn: 'Doña Isabel', titel: 'Doña Isabel Gaona', plats: 'Que reúne a las mujeres de Asunción', figur: 'sjal',
    halsning: 'Con todo respeto, señor.', halsningSv: 'Con todo respeto, señor.',
    text: 'No podemos llevar fusiles, dicen. Bien. Entonces llevamos vendas, sopa y sábanas limpias. Denos una casa en cada ciudad, y cuidaremos de los que vuelvan.',
    ja: 'Darle las casas', nej: 'Ahora no',
    svar: 'En un mes hay un hospital en cada ciudad a orillas del río. No tienen médicos, pero tienen jabón, agua hervida y una voluntad de hierro.',
    effekt: 'El gran mapa: +80 alimentos. Las batallas de la campaña: +8 de prestigio.',
    utfall: [{ typ: 'resurs', nyckel: 'food', v: 80, text: 'los hospitales y cocinas de las mujeres, +80 alimentos' }] },
  { id: 'bonden', axel: 'folket', namn: 'Don Ciriaco', titel: 'Don Ciriaco, campesino de Caacupé', plats: 'Con una carreta de bueyes llena de maíz', figur: 'halmhatt',
    halsning: 'Mba\'éichapa.', halsningSv: '¿Cómo está? (guaraní)',
    text: 'Mi hijo está en Humaitá. No tengo nada que darle al ejército más que maíz y mandioca, pero de eso tengo mucho. Llévenlo. Solo pido que alguien me escriba si está vivo.',
    ja: 'Aceptar el regalo y prometerlo', nej: 'Ahora no',
    svar: 'Lo prometes. Y te ocupas de que alguien de verdad escriba. La noticia corre más rápido que cualquier volante.',
    effekt: 'El gran mapa: +100 alimentos. Las batallas de la campaña: +8 de prestigio.',
    utfall: [{ typ: 'resurs', nyckel: 'food', v: 100, text: 'los campesinos de Caacupé regalan la cosecha, +100 alimentos' }] },
  { id: 'tryckaren', axel: 'folket', namn: 'El impresor Duarte', titel: 'Anselmo Duarte, impresor', plats: 'Con una prensa de mano de Corrientes', figur: 'mossa',
    halsning: 'Señor.', halsningSv: 'Señor.',
    krav: function (P) { return P.harSteg('folket', 'flygblad'); },
    text: 'Imprimía almanaques para los comerciantes de Corrientes. Ahora quiero imprimir algo que la gente lea de verdad. Deme papel y plomo, y cada pueblo sabrá qué pasa en la guerra, también lo que no va bien.',
    ja: 'Darle papel', nej: 'Ahora no',
    svar: 'El primer diario tiene cuatro páginas, mitad en español y mitad en guaraní. El segundo trae cartas de lectores.',
    effekt: 'Apoyo del pueblo en las batallas de la campaña: +8 de prestigio.' },
  { id: 'tvivlaren', axel: 'folket', namn: 'El teniente Ocampos', titel: 'Teniente Andrés Ocampos', plats: 'Mira a su alrededor antes de hablar', figur: 'kepi',
    halsning: '¿Puedo hablar con franqueza?', halsningSv: '¿Puedo hablar con franqueza?',
    krav: function (P) { return P.harSteg('folket', 'tryckaren'); },
    text: 'He visto desaparecer hombres por hacer la pregunta equivocada. No soy un traidor. Pero un país donde nadie puede preguntar nada tampoco puede aprender nada. Hay otros que piensan como yo.',
    ja: 'Escucharlo hasta el final', nej: 'Hacer como que no oíste',
    svar: 'Hablan largo rato, en voz baja. Cuando se va, sabes los nombres de siete oficiales y un cura. Este es el comienzo de otro camino para salir de la guerra.',
    effekt: 'Una red secreta empieza a tomar forma. Las batallas de la campaña: +8 de prestigio.' }
];
var api = { lista: lista, hitta: function (id) { for (var i = 0; i < lista.length; i++) if (lista[i].id === id) return lista[i]; return null; } };
root.PulsenBesok = api;
if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
