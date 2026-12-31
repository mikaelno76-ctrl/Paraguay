/* Fälttåget – resan till Chile, manuset (ft_chile_manus.js).

   April 1864, sju månader före kriget. Spelaren rider över Anderna med elitstyrkan för att tala med
   Chiles president José Joaquín Pérez. Resan är spelets första uppdrag och dess övning: varje sorts
   moment som kommer senare i kriget får prövas här först, med någon bredvid som förklarar.

   Här står bara text. Bilderna ligger i ft_chile_rit.js och gången i ft_chile.js. Filen går att läsa i
   Node, så att röstmanuset (tts/tillagg_chile.js) hämtar replikerna härifrån.

   Vem som talar står först i varje stycke:  P: presidenten  T: Tomás  R: Rojas  B: Bloom  V: Villalba
   G: Gómez  K: Takeda.  Stycken utan märke läses av berättaren. Märket visas inte i spelet.

   Det som är historia: Pérez var president 1861–1871, hade varit diplomat i Förenta staterna, Frankrike och
   Buenos Aires och tog tidningarnas satir med gott humör. Järnvägen Santiago–Valparaíso invigdes i september 1863.
   Spanien tog Chinchaöarna från Peru den 14 april 1864. Korvetten Esmeralda var Chiles enda riktiga krigsfartyg,
   och Arturo Prat var sexton år och kadett ombord. Williams Rebolledo förde Esmeralda 1865; att han gjorde det redan våren 1864 är ett antagande.
   Det som är påhittat: gudsonen Tomás och hans ångslup, övningarna och allt som sägs. */
(function (root) {
'use strict';
var FT = root.FT = root.FT || {};
var C = FT.CHILE = {};

C.ROLLER = { P: 'perez', T: 'tomas', R: 'ask_rojas', B: 'ask_bloom', V: 'ask_villalba', G: 'ask_gomez', K: 'ask_takeda', A: 'chile_rencoret', O: 'chile_urrutia' };
C.ren = function (s) { return String(s).replace(/^([A-Z]):\s*/, function (a, b) { return C.ROLLER[b] ? '' : a; }); };
C.vem = function (s) { var m = /^([A-Z]):/.exec(s); return (m && C.ROLLER[m[1]]) || 'berattare'; };

C.TITEL = 'El viaje a Chile';
C.INTRO = [
  'Abril de 1864. Siete meses antes de que el vapor fuera llevado a Asunción todavía había paz, y te enviaron a cruzar los Andes con cuatro soldados para hablar con el presidente de Chile.',
  'Fueron tres días en Santiago y Valparaíso. Casi todo lo que después necesitaste saber en la guerra lo probaste primero allí, con calma.'];
C.HJALP = ['Lee, y elige. No hay reloj.', 'En este viaje no se puede fracasar en nada. Puedes practicar todas las veces que quieras.', 'El viaje se guarda después de cada parte. Si lo dejas, sigues donde estabas.'];

// ═════════ Del 1: över bergen, och samtalet i La Moneda ═════════
C.ANKOMST = {
  berget: { plats: 'anderna', text: [
    'Las mulas suben en fila hacia el paso de Uspallata. El aire es tan delgado que Rojas ha dejado de hablar, y eso ninguno de ustedes lo había visto nunca.',
    'Bloom lleva dos bultos. Uno es el de Villalba, y todos hacen como que no lo ven.',
    'La capitana Gómez les cuenta la respiración a todos y la anota en una libreta. Es lo más cerca que llega de la ternura.'],
    val: [{ t: 'Bajar hacia Santiago ›', till: 'moneda' }] },
  moneda: { plats: 'moneda', text: [
    'Santiago, una semana después. La Moneda se construyó para acuñar monedas, y ahora desde allí se gobierna el país.',
    'El presidente José Joaquín Pérez tiene algo más de sesenta años y ha sido diplomático en los Estados Unidos, en Francia y en Buenos Aires. Los periódicos se burlan de él cada semana, y dicen que él es quien más se ríe.',
    'No se queda sentado detrás del escritorio. Lo rodea, te toma la mano entre las dos suyas y parece haber esperado toda la semana justamente a ti.',
    'P: – ¡Paraguay! El país sin deudas. Siéntese, siéntese. He oído que ustedes tienen un ferrocarril. Nosotros también, desde septiembre. Costó más de lo debido, pero ahora puedo desayunar aquí y cenar junto al mar.',
    'P: – Bueno. Usted ha cruzado una montaña para decir algo, así que dígalo. Y no se preocupe si me entrometo. Yo me he sentado en su silla en tres capitales, y sé lo dura que es.'],
    val: [{ t: 'Empezar la conversación ›', till: 'r0' }] }
};

// Samtalet: fyra frågor, tre svar på varje. p = hur mycket svaret är värt. Presidenten säger efter varje svar varför.
C.SAMTAL = [
  { lage: ['P: – Empecemos por lo más difícil. ¿Por qué habría de importarle a Chile lo que pasa en un río al otro lado de la cordillera?'], val: [
    { t: '«Lo que se le puede hacer a un país pequeño junto a un río se le puede hacer a un país pequeño junto a un mar».', p: 2, min: 'glad', svar: [
      'P: – Eso estuvo dicho con diplomacia. ¿Sabe por qué?',
      'P: – No habló de usted. Habló de mí. Hay una escuadra española frente al Perú en este momento, y yo duermo mal. Al que empieza por la preocupación del otro siempre lo dejan terminar.'] },
    { t: '«El Paraguay es el país mejor cuidado de Sudamérica. Eso debería admirarlo».', p: 0, min: 'skratt', svar: [
      'El presidente se ríe hasta que se le tensa el chaleco.',
      'P: – Eso no fue del todo óptimo. Bien puede ser verdad, pero nadie ha conseguido jamás un amigo pidiendo admiración.',
      'P: – Dígame mejor qué tenemos en común usted y yo. Las alabanzas, que las hagan otros por usted. Suenan mejor en boca ajena.'] },
    { t: '«El que no nos ayude ahora, que no cuente con nosotros después».', p: -1, min: 'allvar', svar: [
      'Se ríe, pero poco.',
      'P: – Ay. Eso fue una amenaza, y usted ni siquiera ha terminado su té.',
      'P: – Una amenaza sirve una vez, y solo si uno tiene con qué amenazar. Usted ha cabalgado seis semanas para llegar aquí. Yo lo sé, y usted sabe que lo sé.'] }] },
  { lage: ['P: – Bien. La siguiente pregunta es la que hacen todos, aunque casi todos son demasiado corteses para decirla en voz alta. ¿Qué gana Chile por la molestia?'], val: [
    { t: '«Lo que compramos afuera puede pasar por Valparaíso: sus derechos de puerto, su ferrocarril. Y una Argentina que mira al este no mira hacia acá».', p: 2, min: 'glad', svar: [
      'P: – Eso estuvo dicho con diplomacia, y le diré por qué. Me dio tres cosas que se pueden contar, y ninguna era un regalo.',
      'P: – Un regalo vuelve desconfiado al que lo recibe. Un negocio lo tranquiliza. Recuérdelo cuando le pregunten qué tiene para ofrecer.'] },
    { t: '«La eterna amistad del Paraguay».', p: 0, min: 'skratt', svar: [
      'El presidente se ríe de buena gana y sirve más té para los dos.',
      'P: – ¡Amistad eterna! Me la han dado cuatro países, y con dos de ellos hemos estado en guerra desde entonces.',
      'P: – No estuvo mal, solo vacío. El que pregunta qué gana quiere algo que mostrarle a su ministro de Hacienda.'] },
    { t: '«Oro. Todo lo que pida».', p: -1, min: 'allvar', svar: [
      'P: – No, no, no. Nunca diga «todo lo que pida» a alguien sentado detrás de un escritorio.',
      'P: – Primero, porque entonces pedirá más de lo que usted tiene. Segundo, porque se preguntará por qué está usted tan ansioso. El que tiene prisa siempre paga más.'] }] },
  { lage: ['Se echa hacia atrás y cruza las manos sobre el vientre.', 'P: – Ahora una pregunta maliciosa. Su presidente, López. Dicen que es un hombre duro. ¿Qué dice usted de eso?'], val: [
    { t: '«Es un hombre duro, y no pienso negarlo. Pero yo hablo por el país, no por él».', p: 2, min: 'glad', svar: [
      'El presidente asiente largo rato.',
      'P: – Eso fue lo mejor que ha dicho hoy. No mintió, y aun así no dejó a nadie en la estacada.',
      'P: – Un diplomático que miente sobre lo que todos ya saben ha gastado su palabra. Después nadie le cree lo demás.'] },
    { t: '«Todo su pueblo lo ama».', p: -1, min: 'skratt', svar: [
      'Se ríe tanto que tiene que quitarse los anteojos.',
      'P: – ¡Todo! Ni siquiera mi esposa me quiere entero.',
      'P: – Eso no fue óptimo. Tengo gente en Asunción, y escriben cartas. Nunca diga algo que el otro pueda comprobar.'] },
    { t: '«No es de él de quien tenemos que hablar».', p: 0, min: 'allvar', svar: [
      'P: – Sí que lo era. Por algo lo pregunté.',
      'P: – Esquivar sirve una vez. Pero al que esquiva demasiado al final solo le quedan las preguntas que no quiere. Responda breve y con verdad, y después cambie de tema. En ese orden.'] }] },
  { lage: ['P: – La última pregunta, y la más importante. ¿Qué me pide? Dígalo en una sola frase.'], val: [
    { t: '«Que sus puertos estén abiertos para nosotros, pagando. Y que Chile alce la voz si alguien quiere repartirse un país vecino».', p: 2, min: 'glad', svar: [
      'P: – A eso puedo decirle que sí antes de la cena. ¿Sabe por qué?',
      'P: – Fue poco, fue claro, y hoy no me cuesta nada. Al que pide poco suelen darle más. Al que lo pide todo le dan una taza de té y una disculpa.'] },
    { t: '«Que Chile ponga su ejército de nuestro lado, si hay guerra».', p: -1, min: 'skratt', svar: [
      'El presidente se ríe hasta que tiene que secarse los ojos.',
      'P: – ¡Mi ejército! Cabe en un potrero, y ese potrero lo va a ver usted pasado mañana.',
      'P: – Eso no fue óptimo. Nunca pida lo que el otro no puede dar. Entonces tiene que decir que no, y después de un no es difícil decir que sí a otra cosa.'] },
    { t: '«Su buena voluntad».', p: 0, min: 'glad', svar: [
      'P: – La tiene. La tiene desde que entró por esa puerta.',
      'P: – Pero la buena voluntad no se puede firmar. Dígame qué quiere que yo haga el lunes por la mañana. Si no, solo recordaré que usted fue simpático.'] }] }
];
C.SAMTAL_SLUT = {
  hog: ['El presidente se levanta y toca una campanilla para pedir más té.',
    'P: – Usted tiene talento, y no se lo he dado yo. Yo solo le he dicho lo que hizo.',
    'P: – Una cosa más, y es la única difícil. Aquí yo le dije qué estaba bien y qué estaba mal. Nadie más lo hará. Mitre sonríe con la misma amabilidad ante una mala respuesta que ante una buena.'],
  mellan: ['P: – Nada mal. Dio un par de pasos en falso, y cada vez lo notó en mi cara. Eso es la mitad del arte.',
    'P: – La otra mitad es más difícil. Aquí yo le dije qué estaba mal. Nadie más lo hará. Mitre sonríe con la misma amabilidad ante una mala respuesta que ante una buena.'],
  lag: ['El presidente limpia los anteojos y parece casi conmovido.',
    'P: – No me divertía tanto desde que mi cuñado quiso venderme una mina. Usted dijo casi todo lo que no se debe decir, y lo hizo con buen humor.',
    'P: – Pero escuche ahora. Aquí yo me reí y le expliqué. Nadie más lo hará. Mitre sonríe con la misma amabilidad ante una mala respuesta que ante una buena, y después le escribe a Río.'],
  rad: 'P: – Tres cosas para llevarse a casa. Empiece por la preocupación del otro. Nunca mienta sobre lo que él puede comprobar. Pida poco, y dígalo claro.'
};
C.GUDSON = { plats: 'moneda', text: [
  'Los acompaña hasta la puerta, y allí se queda con la mano en el picaporte.',
  'P: – Ahora dejamos la política. Tengo una preocupación peor. Mi ahijado Tomás se ha comprado una lancha a vapor.',
  'P: – Ha leído un libro sobre máquinas de vapor. Uno. La lancha está en Valparaíso y no quiere andar, y he oído que ustedes en el Paraguay construyen sus propios vapores.',
  'P: – El tren sale mañana a las siete. Venga conmigo, y verá el mar. Suele impresionar a la gente de tierra adentro.'] };

// ═════════ Del 2: tåget, hamnen och ångslupen ═════════
C.SLUPEN = {
  taget: { plats: 'tag', text: [
    'El tren a Valparaíso cruza más puentes de los que has visto en toda tu vida. El presidente duerme todo el camino, con el sombrero sobre la cara.',
    'Rojas se agarra del banco con las dos manos.',
    'R: – Va demasiado rápido. Nada tan pesado debería ir tan rápido.',
    'G: – Tenemos uno igual en casa. Usted ya viajó en él.',
    'R: – Ese va más despacio. Tiene la decencia de avergonzarse.'],
    val: [{ t: 'Seguir ›', till: 'hamnen' }] },
  hamnen: { plats: 'hamn', text: [
    'Valparaíso rodea la bahía como un anfiteatro, con las casas trepando por los cerros. En la rada está fondeada la corbeta Esmeralda, que es casi toda la armada de Chile.',
    'En un muelle bajo la aduana hay una pequeña lancha a vapor con el nombre Copihue pintado en oro. De la escotilla asoma un par de botas.',
    'T: – ¡Padrino! No anda. He hecho todo lo que dice el libro.',
    'Tomás tiene veinte años y está negro de hollín hasta los codos. Te hace una reverencia con una llave inglesa en la mano y después la deja sobre la máquina, a un palmo de la manivela.',
    'P: – Yo me siento aquí en el muelle a mirar. Es lo que mejor hago.'] }
};
C.OV_MASKIN = {
  halsning: '«No he tocado nada desde el martes», dice Tomás con orgullo. «Todo está donde yo lo puse».',
  stadRubrik: 'La lancha a vapor Copihue en el muelle de Valparaíso',
  stadText: 'Antes de poner en marcha una máquina se mira qué hay suelto. Aquí abajo hay tres cosas que no están donde deben. Tócalas, o arrástralas a su lugar.',
  startKnapp: 'Salir del muelle',
  startText: '10.00. La Copihue zarpa. Cruza la bahía y vuelve, y Tomás está al lado, escuchando.',
  rubrik: 'Valparaíso · la salida de prueba con la Copihue',
  tips: {
    torr_glid: 'Tomás: «¿Oyes? Chirría, dos veces por vuelta». Toca la parte de la máquina donde crees que está.',
    blot_ved: 'Tomás: «Ahora silba y chisporrotea allá en el fuego». Toca el hogar y mira qué está haciendo el fogonero.',
    pump: 'Hay más silencio. Algo que antes hacía clic ya no lo hace.' },
  tips2: {
    torr_glid: 'El chirrido viene de la cruceta, donde el vástago del pistón va y viene. Toca ahí y elige aceitar las guías.',
    blot_ved: 'El fogonero saca la leña del cajón equivocado. Toca el hogar y elige leña del cajón seco.',
    pump: 'La bomba de alimentación se detuvo, y entonces el agua de la caldera baja sin un solo ruido. Toca la bomba y limpia la válvula de retención.' },
  slut: {
    lysande: ['La Copihue anda como un reloj', 'La lancha atraca sin haberse detenido ni una vez. Tomás se queda mirando la máquina largo rato, como si hubiera aprendido a hablar.', '«Tú escuchaste», dice. «Yo solo miré».'],
    seger: ['¡Anda!', 'La lancha vuelve a atracar. Las tres fallas las encontraste tú, por el sonido.'],
    taktisk: ['Ida y vuelta, con un poco de ayuda', 'La lancha vuelve a atracar. A una de las fallas llegó Tomás antes que tú, y de eso no dice nada.', 'Escucha lo que cambia. Un sonido nuevo es una falla, y un sonido que desaparece también.'],
    nederlag: ['De vuelta en el muelle, por fin', 'La lancha vuelve a atracar, tarde, y Tomás hizo casi todo él solo. Aun así, hace mucho que no se lo ve tan contento. Por fin alguien bajó a estar con él.', 'Escucha lo que cambia. Un sonido nuevo es una falla, y un sonido que desaparece también.'],
    stok: 'Lo que quedó tirado en el piso dio problemas en el camino. Una máquina no perdona lo que está suelto.',
    sist: 'Una noche, más adelante, estarás en una sala de máquinas más grande, a oscuras, y entonces no habrá nadie al lado para explicar.' }
};

// ═════════ Del 3: stranden och torkställningen ═════════
C.STRANDEN = {
  plask: { plats: 'hamn', text: [
    'El presidente aplaude desde el muelle, con calma, como en el teatro.',
    'Tomás baja a tierra para recibir las felicitaciones y en cambio se va derecho al agua, entre la lancha y el muelle.',
    'Bloom lo saca del cuello con una mano y lo para sobre el muelle. Chorrea.',
    'G: – Fuera la levita. El que anda mojado con este viento mañana está con fiebre, y entonces soy yo la que no duerme.'],
    val: [{ t: 'Seguir ›', till: 'veden' }] },
  veden: { plats: 'strand', text: [
    'P: – Hay madera de deriva por toda la playa. Ustedes que han estado en campaña sabrán cómo se seca algo, ¿no?',
    'La capitana Gómez lo mira como a un paciente que ha hecho una buena pregunta.',
    'G: – En campaña mueren más de humedad y de mugre que de balas. Un soldado con la ropa seca se mantiene sano. Por eso una compañía levanta sus tendederos antes que cualquier otra cosa.',
    'G: – Dos postes con horqueta, un travesaño entre ellos, y los pies clavados para que el viento no se lo lleve. Después colgamos lo mojado y vemos si aguanta.'] }
};
C.OV_TORK = { t: {
  klyka1: 'Empieza con un poste. La herramienta Horqueta está elegida: arrastra desde el suelo derecho hacia arriba, más o menos un metro y medio.',
  klyka2: 'Otro poste, un poco separado del primero. El travesaño va apoyado en las horquetas.',
  sla: 'Elige Rama larga o Tacuara y arrastra de una horqueta a la otra. De ahí cuelga la ropa.',
  pala: 'Elige Clavar y toca los pies de los postes. Un poste clavado sigue en pie cuando arrecia el viento.',
  prova: 'Ya se puede probar con ropa mojada. Si lo quieres más firme, refuérzalo antes con más ramas o con cuerda.',
  provar: 'Se cuelga la ropa. Ahora entra el viento del mar.',
  holl: 'Aguanta. La levita de Tomás cuelga y gotea, y Gómez asiente.',
  rasade: 'Cedió. Fíjate dónde se rompió, reconstruye y prueba otra vez. Los postes sin clavar se caen, y un travesaño largo se quiebra por el medio.',
  vidare: 'Cedió otra vez. Puedes reconstruirlo, o seguir de todos modos. En campaña tendrás más intentos.' } };

// ═════════ Del 4: krogen i gränden, och Takeda ═════════
C.KROGEN = {
  rocken: { plats: 'strand', holl: [
    'La levita cuelga al viento y gotea. Gómez palpa el travesaño, sacude un poste y no dice nada, y más fino que eso no dice ella del trabajo de nadie.',
    'G: – Dibújelo. En casa cada compañía tiene que poder levantar uno igual.'],
    inte: [
    'La levita está en la arena. Gómez la cuelga del brazo de Bloom, ya que él de todos modos está quieto.',
    'G: – En campaña tendrá más intentos. Acuérdese de qué cedió primero.'],
    val: [{ t: 'Seguir ›', till: 'granden' }] },
  granden: { plats: 'krog', text: [
    'El presidente toma el tren de la tarde a casa y promete volver para el ejercicio. Tomás quiere invitar a cenar, y conoce un lugar.',
    'El lugar está en un callejón sobre el puerto y no tiene letrero. Adentro hay balleneros, aduaneros y un inglés dormido.',
    'Junto a la pared hay un hombre solo, con la espalda recta, con una botellita de barro y una copa no más grande que un dedal. Lleva dos espadas en el cinto, y nadie ocupa las mesas vecinas.',
    'T: – Llegó cruzando el Pacífico en un barco mercante, hace un año. Se llama Takeda. Nunca ha dicho por qué se fue, y nadie se ha atrevido a preguntar dos veces.',
    'El hombre los mira, largamente. Después empuja una copa vacía sobre la mesa y pone la botella justo entre ustedes.'],
    val: [
      { t: 'Servirle primero a él', liten: 'La botella está en el medio de la mesa.', sake: 'ratt', till: 'ratt' },
      { t: 'Servirte a ti y brindar', sake: 'sjalv', till: 'sjalv' },
      { t: 'Decir que no. Están aquí de servicio.', sake: 'nej', till: 'nej' }] },
  ratt: { plats: 'krog', text: [
    'Le llenas la copa. Él espera a que dejes la botella, la toma y llena la tuya.',
    'Hace una reverencia, breve. Es la primera vez en un año que alguien en Valparaíso entiende que uno no se sirve a sí mismo.',
    'K: – Sake.',
    'Es toda su primera frase, y parece satisfecho con ella.'],
    val: [{ t: 'Seguir ›', till: 'stalet' }] },
  sjalv: { plats: 'krog', text: [
    'Te sirves a ti mismo. El hombre mira la copa y después te mira a ti, con la cara de cuando alguien entra con las botas puestas.',
    'Después llena su propia copa, despacio, para que alcances a ver lo solitario que se ve.',
    'Gómez se inclina hacia ti.',
    'G: – La botella estaba en el medio de la mesa. Esperaba que usted le sirviera a él. El presidente lo habría visto en dos segundos.',
    'Le llenas la copa. Hace una reverencia, breve, y llena la tuya.'],
    val: [{ t: 'Seguir ›', till: 'stalet' }] },
  nej: { plats: 'krog', text: [
    'Niegas con la cabeza. El hombre retira la copa sin mover un músculo, y el cuarto se pone más frío.',
    'R: – No se rechaza lo primero que a uno le convidan. Eso vale en Asunción, y seguro que vale allá de donde él viene.',
    'Rojas toma la botella, llena primero la copa del hombre y después la tuya. El hombre hace una reverencia, breve. Hacia Rojas.'],
    val: [{ t: 'Seguir ›', till: 'stalet' }] },
  stalet: { plats: 'krog', text: [
    'Rojas prueba, y su cara hace algo que ninguno de ustedes le había visto hacer.',
    'R: – Sabe a lluvia tibia. Quiero más.',
    'Villalba pregunta por las espadas. Takeda pone la corta sobre la mesa y la saca una pulgada de la vaina. El acero tiene un dibujo como de agua que corre.',
    'V: – Acero así no tenemos en casa.',
    'K: – Nej.'],
    val: [{ t: 'Seguir ›', till: 'foljer' }] },
  foljer: { plats: 'krog', text: [
    'Sabe veinte palabras de español y usa cuatro. Pero ha visto a Bloom levantar a Tomás del cuello, y ha visto quién le sirvió a quién.',
    'Cuando ustedes se levantan para irse, él también se levanta, se pone la botella bajo el brazo y se para junto a Bloom, como si el asunto estuviera resuelto hace tiempo.',
    'T: – ¿Qué dijo?',
    'R: – Nada. Eso es lo bueno que tiene.'] }
};

// ═════════ Del 5: fältövningen på Playa Ancha ═════════
C.FALTET = {
  angen: { plats: 'falt', text: [
    'Playa Ancha, el llano en las alturas sobre el puerto. Dos fuerzas chilenas están formadas en la bruma de la mañana, una con cintas azules en el brazo y la otra con rojas.',
    'El presidente está sentado en una silla plegable, con una manta sobre las rodillas y una canasta al lado.',
    'P: – Los españoles le han tomado las islas Chincha al Perú. La noticia llegó anoche con el vapor. Ahora el Congreso quiere que yo tenga un ejército, de preferencia antes del viernes.',
    'P: – Así que hacemos ejercicios. Tiros de fogueo, y árbitros con banderas blancas que señalan a los heridos. Los heridos pueden ir a sentarse a la sombra, y eso suele gustar.'],
    val: [{ t: 'Seguir ›', till: 'kullen' }] },
  kullen: { plats: 'falt', text: [
    'P: – El coronel ha prometido que usted mandará a los azules. Los rojos están en la loma con una bandera. Tómela antes de que toque la corneta.',
    'Bloom mira la loma, después los cañones y después a ti.',
    'B: – Primero los cañones.',
    'Es lo más largo que ha dicho en todo el viaje.'] }
};
C.OV_SLAG = {
  tips: {
    valj: 'Toca una de las unidades azules de la izquierda.',
    flytta: 'Las casillas claras muestran hasta dónde puede ir la unidad. Toca una casilla clara más cerca de la loma.',
    narmare: 'Adelanta más unidades. Al enemigo se lo ve recién cuando te acercas, y el que está a tu alcance lleva un anillo rojo. Los cañones alcanzan dos casillas.',
    anfall: 'Anillo rojo: un enemigo a tu alcance. Tócalo y verás lo que se espera que cueste el ataque.',
    bekrafta: 'Los números son una estimación de las pérdidas. Toca al enemigo otra vez, o ATACAR.',
    avsluta: 'Cada unidad puede moverse una vez y atacar una vez por turno. Cuando estés conforme, toca Terminar turno y juega el bando rojo.',
    vanta: 'Juega el bando rojo. Mira qué hacen con la unidad que está más cerca.',
    fritt: 'Deja que los cañones tiren sobre la loma antes de que avance la infantería. Al que está en una altura cuesta moverlo.',
    bratt: 'Pronto toca la corneta. La bandera la toma la unidad que entra en la casilla de la loma.' },
  grad: { lysande: 'La loma, tomada con brillo', seger: 'La loma, tomada', taktisk: 'La loma, tomada en el último momento', nederlag: 'La bandera roja sigue en pie' },
  efter: 'En la guerra las batallas se ven así, pero más grandes, y allí nadie puede ir a sentarse a la sombra.'
};

// ═════════ Del 6: bomullssäckarna i bukten ═════════
C.BUKTEN = {
  lunchen: { plats: 'falt', text: ['El presidente reparte pollo frío de la canasta, también a los rojos.'],
    grad: {
      lysande: 'P: – Usted tomó la loma, y dejó que los cañones trabajaran primero. Mis coroneles suelen hacerlo al revés y después le echan la culpa al terreno.',
      seger: 'P: – Usted tomó la loma, y dejó que los cañones trabajaran primero. Mis coroneles suelen hacerlo al revés y después le echan la culpa al terreno.',
      taktisk: 'P: – La tomó, en el último minuto. En una guerra de verdad el último minuto suele ser un minuto tarde, pero hoy alcanza para el almuerzo.',
      nederlag: 'P: – La bandera sigue ahí. No importa. Esa loma lleva mil años ahí y se ha acostumbrado a ganar.' },
    sist: 'P: – Coma ahora. Esta tarde sale al agua, y eso no se hace con el estómago vacío.',
    val: [{ t: 'Seguir ›', till: 'redden' }] },
  redden: { plats: 'bukt', text: [
    'Abajo en la bahía está la Esmeralda con el vapor levantado. Es el único buque de guerra de verdad que tiene Chile, y el capitán de fragata Williams la maneja como a un violín.',
    'A su lado está el vapor Maipú. En las dos cubiertas hay marineros cosiendo sacos.',
    'P: – La pólvora cuesta dinero, y el Congreso no ha aprobado nada. Así que tiramos con algodón. Un saco que acierta deja una mancha blanca, y los guardiamarinas cuentan las manchas.',
    'Uno de los guardiamarinas de la Esmeralda tiene dieciséis años y ya está con la pizarra en la mano. Se llama Prat, y cuenta con cuidado.'],
    val: [{ t: 'Seguir ›', till: 'ombord' }] },
  ombord: { plats: 'bukt', text: [
    'Rojas mira el agua largo rato.',
    'R: – Yo me quedo en tierra a cuidar la canasta.',
    'Bloom sube a bordo. Se para en medio de la cubierta, lo más lejos posible de las dos bordas, y se agarra del mástil.',
    'P: – Usted toma el Maipú. El timón gobierna, el telégrafo manda la velocidad, y los cañones están a los costados. Esto último lo olvidan todos. Un buque no dispara hacia adelante. Tiene que ponerse de costado.'] }
};
C.OV_SJO = {
  dag: 'Bahía de Valparaíso · abril de 1864', rubrik: 'Sacos de algodón contra la Esmeralda',
  text: ['Gobiernas el vapor Maipú. Enfrente está la corbeta Esmeralda. Los cañones están cargados con sacos de algodón, y gana quien acierte primero seis veces.'],
  punkter: [
    '<b>El telégrafo</b> manda la velocidad: Atrás, Alto, Despacio, Media o Toda. El buque obedece despacio.',
    '<b>El timón</b> gira. Las flechas lo mueven un paso a la vez, y Timón a la vía lo endereza.',
    '<b>Las andanadas</b> tiran derecho hacia los costados. Colócate de modo que la Esmeralda quede en el arco verde, y toca cuando se encienda el botón.',
    'Después de un tiro lleva un rato recargar. Mientras tanto, el otro costado puede estar cargado.'],
  startText: 'Se iza la señal. Pon el telégrafo en Media o Toda.',
  tips: {
    fart: 'Empieza por la velocidad. Toca Media o Toda en el telégrafo.',
    bage: 'Gira con el timón hasta que la Esmeralda quede justo a un costado, en el arco verde. Un buque no dispara hacia adelante.',
    eldB: 'Está en el arco de babor. Toca Andanada de babor.',
    eldS: 'Está en el arco de estribor. Toca Andanada de estribor.',
    eldNu: 'Está en el arco y los cañones están cargados. ¡Fuego!',
    ladda: 'Los cañones se recargan. Mientras tanto, mantente de costado a ella, o vira y dale el otro costado.',
    grund: 'Varado. Pon el telégrafo en Atrás, o toca Zafar cuando aparezca el botón.',
    fritt: 'De cerca los sacos aciertan mejor. Pero si te acercas demasiado no alcanzas a esquivar.' },
  traff: '¡Impacto! Una mancha blanca en la Esmeralda.', mot: '¡Algodón en cubierta! La Esmeralda acierta.',
  stot: 'El árbitro toca el silbato. Los que tienen que llegar son los sacos, no la proa.',
  grans: 'Las boyas. El ejercicio no puede ir más afuera.',
  slut: {
    lysande: ['La Esmeralda está blanca como un molinero', 'Seis manchas en el costado de la Esmeralda, y casi ninguna en el tuyo. El capitán de fragata Williams saluda desde el puente, y dicen que no lo hace a menudo.'],
    seger: ['Más manchas para el Maipú', 'El guardiamarina Prat cuenta dos veces y después lo anota. Ganó el Maipú.'],
    taktisk: ['La misma cantidad de manchas', 'El guardiamarina Prat cuenta dos veces. Quedó igualado, y lo anota con la misma seriedad que todo lo demás.'],
    nederlag: ['Ganó la Esmeralda', 'El Maipú está blanco de algodón de proa a popa. Williams ya ha hecho esto antes.'],
    sist: 'En un río, más adelante, las balas son de hierro. El timón, el telégrafo y las andanadas funcionan allí de la misma manera.' }
};

// ═════════ Del 7: avskedet och vägen hem ═════════
C.HEM = {
  kajen: { plats: 'kaj', text: [
    'La noche antes de partir, el presidente te lleva al muelle. La bahía está lisa, y la Esmeralda ha encendido sus faroles.',
    'P: – Usted ha hablado con un presidente, ha arreglado una máquina, ha levantado algo que debía aguantar el viento, ha atacado una loma y le ha tirado algodón a la armada de Chile. Todo en tres días.',
    'P: – He oído lo que se dice en Buenos Aires y en Río, y creo que va a necesitarlo todo. Ojalá me equivoque.',
    'P: – Escríbame. Un presidente al que nadie le escribe se vuelve como un faro tierra adentro.'],
    val: [{ t: 'Volver a casa ›', till: 'passet' }] },
  passet: { plats: 'anderna', text: [
    'Vuelven por el paso con un hombre más de los que vinieron. Takeda lleva él mismo su botella.',
    'En el equipaje va el dibujo de un tendedero, con la letra de Gómez, y una carta del presidente que empieza con las palabras «Mi buen amigo».',
    'Son seis semanas hasta casa. Después pasan el invierno y la primavera, y en noviembre hay un vapor brasileño en el puerto de Asunción, bajo vigilancia.',
    'El resto ya lo sabes.'] }
};
C.SLUTKORT = {
  rubrik: 'En casa, en Asunción',
  ingress: 'Esto es lo que te llevas de Chile:',
  rader: [
    'Las conversaciones: empieza por la preocupación del otro, nunca mientas sobre lo que se puede comprobar, y pide poco.',
    'La sala de máquinas: ordena antes de arrancar, y escucha lo que cambia.',
    'El campamento: la ropa seca mantiene sanos a los soldados.',
    'La batalla: primero los cañones. Al que está en una altura es difícil moverlo.',
    'El combate naval: un buque dispara hacia los costados.'],
  brev: 'El presidente en Santiago recuerda la conversación. Eso pesa cuando lleguen los enviados: Diplomacia +1.',
  knapp: 'A la guerra ›'
};

// Delarna i tur och ordning. typ 'saga' berättas, 'ovning' spelas i det riktiga momentet.
// ═════════ Rådgivaren: att skriva en order (ft_chile_order.js) ═════════
// Skaparens idé: innan spelaren möter AI-officerare och sändebud i kriget ska han ha fått pröva. Presidentens
// sekreterare tar honom åt sidan och förklarar, och sedan skriver han en instruktion till ett sändebud och en
// order till en officer. Det som inte står i ordern bestämmer mottagaren själv.
C.ORDER = {
  intro: [
    'A la mañana siguiente, en el patio de la posada. Un hombre pequeño de levita gris toma chocolate junto al pozo y se levanta cuando llegas.',
    'A: – Evaristo Rencoret, secretario del presidente. Su excelencia me pidió que lo apartara un momento, antes de que empiecen las cornetas.',
    'A: – Usted va a escribir órdenes, capitán. A oficiales que están a veinte leguas, y a enviados que no verá en medio año.',
    'A: – El que recibe la orden hace lo que está escrito. Lo que no está escrito lo decide él, según su propia cabeza. Y su cabeza no es la de usted.',
    'A: – Cuatro cosas deben estar ahí. Qué debe lograr. Dónde y cuándo, o en qué tono. Qué no puede hacer. Y qué vale si todo sale mal.',
    'A: – Escriba como para un hombre sensato que nunca lo ha visto. Pruebe, y verá.'],
  dipl: {
    rubrik: 'El papel para el enviado', vem: 'Rojas', led: ['mal', 'ton', 'grans', 'fel'],
    namn: { mal: 'qué debe averiguar o lograr', ton: 'en qué tono debe hablar', grans: 'qué no puede prometer', fel: 'qué hace cuando le hagan una pregunta que no sabe contestar' },
    lage: ['A: – El cónsul del Perú vive en el Hotel Aubry, junto al puerto. Desde que los españoles tomaron las islas Chincha busca amigos, y ha preguntado por usted.',
      'A: – Usted no tiene tiempo. Mande a su sargento, el de la espalda recta y la lengua suelta. ¿Qué le va a dar escrito en un papel?'],
    uppgift: 'Escribe la instrucción para Rojas.', plats: 'Por ejemplo: qué debe averiguar, cómo debe sonar, qué no puede prometer…',
    fardiga: [['Un papel bien pensado', 'Averigüe qué quiere el Perú de nosotros y qué puede dar. Sea amable y escuche más de lo que habla. No prometa nada, ni tropas ni dinero. Si pregunta qué quiere el Paraguay, diga que va a transmitir la pregunta, y vuelva a verme esta noche.'], ['Un papel apurado', 'Vaya y hable con el peruano.']],
    ja: { mal: 'R: – El Perú quiere fusiles y la promesa de que nadie deje desembarcar a los españoles más al sur. Pueden pagar en guano y en plata.',
      ton: 'R: – Lo dejé hablar. Me llenó el vaso dos veces, y eso no se hace con quien cae mal.',
      grans: 'R: – No prometí nada. Me costó, porque convidó sardinas.',
      fel: 'R: – Preguntó qué quiere el Paraguay a cambio. Le dije que iba a transmitir la pregunta, y me volví.' },
    nej: { mal: 'R: – Hablamos de su cocinero, del tiempo en el Callao y de un caballo que vendió. Usted nunca escribió qué tenía que averiguar.',
      ton: 'R: – Apreté como siempre. Preguntó si todos los paraguayos golpean la mesa, o solo los sargentos.',
      grans: 'R: – Prometí dos mil hombres para Navidad. Pareció alegrarlo.',
      fel: 'R: – Preguntó qué quiere el Paraguay a cambio. No estaba en el papel, así que dije la costa de Bolivia. Se quedó callado un rato.' },
    dom: ['A: – Usted mandó a un hombre, no una orden. Todo eso lo inventó él solo, y lo hizo de buen humor.', 'A: – Casi todo estaba ahí. Lo que faltaba lo puso él, y ya oyó cómo.', 'A: – Así se escribe. Sabía qué tenía que traer, cómo debía sonar, dónde estaba el límite y adónde ir cuando la cosa se trabara.'] },
  strid: {
    rubrik: 'La orden para el capitán', vem: 'el capitán Urrutia', led: ['mal', 'var', 'nar', 'fel'],
    namn: { mal: 'qué debe tomar o hacer', 'var': 'qué camino debe seguir', nar: 'cuándo debe salir', fel: 'qué hace si las cosas le salen mal' },
    lage: ['A: – Hoy usted manda a los azules en Playa Ancha. Detrás de la loma, a la izquierda, está el capitán Urrutia con un escuadrón de lanceros, y desde ahí no lo ve.',
      'A: – Es valiente y tiene prisa. Escriba su orden. Un jinete se la lleva.'],
    uppgift: 'Escribe la orden para el capitán Urrutia.', plats: 'Por ejemplo: qué debe tomar, qué camino, a qué señal, y qué hace si vuelven los cañones contra él…',
    fardiga: [['Una orden bien pensada', 'Quédese detrás de la loma hasta que la corneta toque dos veces. Entonces rodee el cerro por la izquierda y tome los cañones por detrás. Si vuelven los cañones contra usted, repliéguese detrás de la loma y mande aviso.'], ['Una orden apurada', 'Cabalgue y haga algo útil.']],
    ja: { mal: 'O: – Los cañones, como usted escribió. Llegamos por detrás, y los artilleros apenas alcanzaron a levantarse del desayuno.',
      'var': 'O: – Por la izquierda del cerro, por la hondonada. Nadie nos vio hasta que estuvimos encima.',
      nar: 'O: – Esperé la señal. Fue lo más difícil que hice este año.',
      fel: 'O: – Cuando nos volvieron un cañón nos replegamos detrás de la loma, como decía, y mandamos aviso.' },
    nej: { mal: 'O: – No escribió qué tenía que tomar. Tomé lo más cercano, y era el cocinero con su carro.',
      'var': 'O: – No escribió por dónde. Pasé derecho por la cresta, donde todos podían contarnos.',
      nar: 'O: – No escribió cuándo. Salí en el acto, y cuando llegué su infantería seguía atándose los zapatos.',
      fel: 'O: – Cuando nos volvieron los cañones seguimos adelante. Los árbitros señalaron hasta el último caballo.' },
    dom: ['A: – Un hombre valiente sin órdenes es una desgracia a caballo.', 'A: – Hizo lo que usted escribió. Lo demás lo hizo como lo hace un lancero.', 'A: – Esa orden se podía mandar a veinte leguas. No tuvo que preguntar nada.'] },
  slut: ['A: – Más adelante el que lea le va a contestar, y usted podrá escribir con más libertad. Pero él sigue leyendo solo lo que está escrito.',
    'A: – Ya tocan. Su excelencia ya está sentado en su silla plegable.']
};

C.DELAR = [
  { id: 'ankomst', typ: 'saga', namn: 'A través de la cordillera, y la conversación con el presidente' },
  { id: 'slupen', typ: 'saga', namn: 'El tren a Valparaíso' },
  { id: 'maskin', typ: 'ovning', namn: 'La lancha a vapor Copihue' },
  { id: 'stranden', typ: 'saga', namn: 'La playa' },
  { id: 'tork', typ: 'ovning', namn: 'El tendedero' },
  { id: 'krogen', typ: 'saga', namn: 'La taberna del callejón' },
  { id: 'order', typ: 'ovning', namn: 'El asesor' },
  { id: 'faltet', typ: 'saga', namn: 'Playa Ancha' },
  { id: 'slag', typ: 'ovning', namn: 'El ejercicio de campo' },
  { id: 'bukten', typ: 'saga', namn: 'La bahía' },
  { id: 'sjo', typ: 'ovning', namn: 'Los sacos de algodón' },
  { id: 'hem', typ: 'saga', namn: 'La despedida y el camino a casa' }
];

if (typeof module !== 'undefined' && module.exports) module.exports = FT;
})(typeof window !== 'undefined' ? window : globalThis);
