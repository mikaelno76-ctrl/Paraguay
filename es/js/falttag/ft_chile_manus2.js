/* Fälttåget – resan till Chile, den utfyllda övningen (ft_chile_manus2.js). Bara på grenen utfylld-tutorial.

   Skaparens idé: spelet är ett sammelsurium av olika moment, och resan ska låta spelaren pröva fler av dem.
   Fem nya delar, och ordningen i C.DELAR skrivs om längst ner:

     styrkan    elitstyrkan presenterar sig i lägret vid Cerro León, innan resan börjar
     logn       presidentens rådgivare, som var tjuvar förut, lär ut hur man hör en lögn
     kallare    myntvalven under La Moneda, i mörker: att hitta in och hitta ut igen (förstaperson)
     lakare     Capitana Gómez hos presidentens läkare: symtom, läkarbok och smittvägar
     vakten     Bloom mot presidentens vakt: närstriden, som vänskapsmatch

   Nya märken först i stycket:  L: López  S: Arandú  X: Lagos  Y: Machuca  Z: Recabarren  D: doktor Fuenzalida
   Påhittat: rådgivarna, doktor Fuenzalida, sargento Mardones och allt som sägs. Historia: lägret vid Cerro León
   upprättades 1864, La Moneda byggdes som myntverk, och sjukhuset San Juan de Dios fanns i Santiago. */
(function (root) {
'use strict';
var FT = root.FT, C = FT.CHILE;
C.ROLLER.L = 'lopez'; C.ROLLER.S = 'ask_arandu'; C.ROLLER.X = 'chile_lagos'; C.ROLLER.Y = 'chile_machuca'; C.ROLLER.Z = 'chile_recabarren'; C.ROLLER.D = 'chile_fuenzalida';

// ═════════ Elitstyrkan presenterar sig ═════════
// vem: den som står framme i bilden. rubrik: namn och en rad om vad hon eller han gör.
C.STYRKAN = {
  lagret: { text: [
    'Cerro León, marzo de mil ochocientos sesenta y cuatro. Treinta mil hombres hacen ejercicios en el campamento, y el polvo cuelga como humo sobre el llano desde el amanecer hasta la noche.',
    'Cinco de ellos no se ejercitan con los demás. Francisco Solano López los eligió él mismo, uno por uno, y los hizo adiestrar en cosas que no figuran en ningún reglamento. En las listas constan como ordenanzas.',
    'L: – Treinta mil hombres hacen lo mismo al mismo tiempo. Eso es un ejército. Estos cinco hacen lo que nadie más hace, y para eso no tengo nombre.',
    'L: – Usted los manda. Que digan ellos mismos quiénes son.'],
    val: [{ t: 'Que den un paso al frente ›', till: 'rojas' }] },
  rojas: { vem: 'rojas', rubrik: ['Teniente Emiliano Rojas', 'Va primero. Entra y sale de casi todo hablando.'], text: [
    'R: – Teniente Rojas. Yo voy primero, y hablo. Casi todo se arregla con una conversación, si uno no es demasiado escrupuloso con la verdad.',
    'R: – Para lo demás tengo el sable. Nadar no sé, y hasta ahora me ha ido bien.'],
    val: [{ t: 'Siguiente ›', till: 'bloom' }] },
  bloom: { vem: 'bloom', rubrik: ['Sargento «Bloom» Brizuela', 'Carga lo que pesa. Se queda parado donde truena.'], text: [
    'B: – Bloom. Cargo lo que pesa, y me quedo parado donde truena.',
    'No dice más. Por qué le dicen Bloom no lo sabe nadie, y el último que preguntó ya olvidó qué le contestaron.'],
    val: [{ t: 'Siguiente ›', till: 'gomez' }] },
  gomez: { vem: 'gomez', rubrik: ['Capitana María Gómez', 'Médica. Arregla lo que los demás rompen.'], text: [
    'G: – Capitana Gómez, médica. Yo coso lo que los demás rompen. Tengo el grado más alto aquí, y eso ninguno de ellos suele recordarlo.',
    'G: – El que me mienta sobre dónde le duele se va a enterar de otra manera.'],
    val: [{ t: 'Siguiente ›', till: 'villalba' }] },
  villalba: { vem: 'villalba', rubrik: ['Cabo Juana Villalba', 'Tiradora. Ve lo que a los demás se les escapa.'], text: [
    'V: – Cabo Villalba. Yo veo lo que a ustedes se les escapa, y después le acierto.',
    'V: – Soy la más chica aquí. Por eso siempre me toca a mí meterme donde no cabe nadie más, y sobre eso tengo mis opiniones.'],
    val: [{ t: 'Siguiente ›', till: 'arandu' }] },
  arandu: { vem: 'arandu', rubrik: ['Payé Arandú', 'Payé. Lee huellas, humo y personas.'], text: [
    'S: – Arandú. Yo leo lo que no está escrito: huellas, humo, y gente que dice una cosa y piensa otra.',
    'S: – Los espíritus vienen conmigo. No comen nada, así que no les cuesta.',
    'S: – Pero al otro lado de la cordillera no voy. Esos espíritus no me conocen, y a esa altura no pienso presentarme. Yo cuido el campamento hasta que vuelvan.'],
    val: [{ t: 'Seguir ›', till: 'uppdraget' }] },
  uppdraget: { vem: 'alla', text: [
    'Van adonde un ejército no puede ir: a cruzar un río de noche, a meterse en un campamento donde nadie los espera, a sentarse a una mesa donde se habla bajo.',
    'Son muy pocos para ganar una batalla. Están para lo que decide la batalla antes de que empiece.',
    'L: – Su primera misión no es una guerra. Cruce la cordillera hasta Chile y hable con su presidente. Vuelva con todos.'] }
};

// ═════════ Rådgivarna som var tjuvar: att höra en lögn ═════════
// Tre varv. I varje varv ljuger en av de tre (ljuger), och den som ljög förklarar efteråt hur det hördes.
C.LOGN = {
  rummet: { text: [
    'El tren no sale hasta mañana. El presidente mira el reloj y después lo mira a usted, como un hombre al que se le acaba de ocurrir una idea.',
    'P: – Contestó bien mis preguntas. Pero yo dije la verdad todo el tiempo, y eso no lo hace casi nadie de los que va a encontrar.',
    'Abre la puerta de una sala contigua. Tres personas están sentadas a una mesa, con una baraja.',
    'P: – Mis consejeros. Lagos fue carterista en Valparaíso. Machuca vendió la misma mina de plata cuatro veces. La señora Recabarren llevaba los libros de la aduana por duplicado. Los contraté porque saben cómo miente la gente.',
    'P: – Ayer desapareció mi tabaquera del escritorio, y hoy estaba otra vez en su lugar. Uno de ellos se la llevó, porque yo se lo pedí. Los tres van a decir dónde estuvieron. Dos dicen la verdad.'],
    val: [{ t: 'Sentarse a la mesa ›', till: 'v0' }] },
  varv: [
    { ljuger: 'X', vet: 'Esto usted lo sabe con certeza: ayer llovió todo el día sobre Santiago.', lage: [
      'Primera vuelta. No puede preguntar nada. Escuche, y mírelos.',
      'X: – Estuve sentado en la escalinata de la catedral, leyendo el diario al sol. El guardia de ahí me vio, así que pueden preguntarle a él.',
      'Lagos lo mira derecho a los ojos mientras habla, y sonríe un poco.',
      'Y: – Yo estuve... en el Café del Comercio. O no, primero donde el sastre. No, eso fue anteayer. En el café estuve.',
      'Machuca se seca la frente y baja la vista a la mesa.',
      'Z: – Estuve en el archivo de la aduana con dos escribientes. Revisamos el mes de marzo.'],
      ratt: ['X: – Correcto. Y no se dejó llevar por los ojos. Todos creen que el que miente desvía la mirada, y por eso todo ladrón aprendió a mirar a la gente a los ojos y sonreír.',
        'X: – Machuca suda cuando pide un café. No significa nada. Yo caí por el sol. Llovió todo el día, y eso usted lo podía averiguar.'],
      fel: { Y: ['Y: – ¿Yo? Yo sudo siempre. Sudo cuando pido un café.', 'X: – Fui yo. Usted se guió porque él parecía culpable, y porque yo lo miré a los ojos. Eso lo aprende todo ladrón el primer año.', 'X: – Escuche, en cambio, lo que se puede averiguar. Dije que estuve sentado al sol. Llovió todo el día.'],
        Z: ['Z: – Dos escribientes me vieron toda la tarde. Vaya y pregúnteles.', 'X: – Fui yo. Ella sonó fría, pero le dio algo que se puede comprobar. Yo le di un guardia, una sonrisa y sol. Llovió todo el día.'] } },
    { ljuger: 'Y', fraga: 'Pedirles que lo cuenten otra vez, desde el final', lage: [
      'Segunda vuelta, y ahora miente otro. Se trata de esta mañana, y esta vez puede hacerles una pregunta a los tres.',
      'X: – Desayuné y vine para acá. Paré en algún lado por el camino. En la barbería, creo. Había cola.',
      'Y: – Me levanté a las seis, tomé una taza de chocolate con dos galletas, bajé por la calle Ahumada por la vereda izquierda, saludé a un cura de sotana marrón y llegué acá a las ocho menos diez.',
      'Z: – Llegué tarde. Mi hermana está enferma. Por qué calle vine, no me acuerdo.'],
      svar: [
      'X: – ¿Desde el final? Llegué acá. Antes de eso la barbería, y había cola. Antes de eso el desayuno. Huevos, creo.',
      'Y: – Me levanté a las seis, tomé una taza de chocolate con... Desde el final, sí. A las ocho menos diez estaba acá. Y antes de eso... me levanté a las seis.',
      'Z: – Llegué tarde. Antes de eso estuve con mi hermana. No hubo más.'],
      ratt: ['Y: – Correcto, y fue el camino de vuelta lo que me perdió. El que vivió algo tiene un recuerdo por donde caminar, para cualquier lado. Yo tenía una retahíla, y esa solo va para adelante.',
        'Y: – Y dos galletas. El que dice la verdad no se acuerda de las galletas. La verdad tiene agujeros. Una mentira viene ensayada.'],
      fel: { X: ['X: – Ni siquiera sé si eran huevos. Así es un recuerdo.', 'Y: – Fui yo. El relato de él tenía agujeros, y la verdad siempre los tiene. El mío estaba ensayado: horas, galletas y un cura de sotana marrón. Y al revés no me lo sabía.'],
        Z: ['Z: – Yo no dije casi nada. Eso hace el que no tiene nada que esconder.', 'Y: – Fui yo. Ella recordaba poco y se hizo cargo. Yo recordaba todo, en orden, y al revés no me lo sabía.'] } },
    { ljuger: 'Z', lage: [
      'Tercera vuelta. Una sola pregunta, de frente: ¿se llevó usted la tabaquera del presidente?',
      'X: – No. Y si lo hubiera hecho, nadie habría notado que faltaba.',
      'Y: – ¡No! No, no. Yo acá adentro no toco nada. Apenas me animo a pedir prestada una pluma.',
      'Z: – Llevo seis años con los libros de esta república sin una sola observación. ¿De verdad me pregunta eso a mí?'],
      ratt: ['La señora Recabarren empuja la tabaquera por encima de la mesa.', 'Z: – Correcto. Nunca dije que no. Me ofendí, en cambio, y entonces la gente suele pedir disculpas y seguir de largo.',
        'Z: – El que no lo hizo dice primero que no. Ofenderse, se ofende después.'],
      fel: { X: ['X: – Yo fanfarroneé, pero primero dije que no.', 'La señora Recabarren empuja la tabaquera por encima de la mesa.', 'Z: – Fui yo. ¿Oyó que nunca contesté? Me ofendí, en cambio, y entonces la gente suele pedir disculpas y seguir de largo.'],
        Y: ['Y: – ¡Yo dije que no tres veces!', 'La señora Recabarren empuja la tabaquera por encima de la mesa.', 'Z: – Fui yo. Él tenía miedo, pero contestó. Yo no contesté nada. Devolví la pregunta.'] } }
  ],
  namn: { X: 'Lagos', Y: 'Machuca', Z: 'Señora Recabarren' },
  slut: {
    alla: ['P: – Tres de tres. A estos suele llevar una semana descubrirlos, y para entonces ya me vendieron algo.'],
    nagon: ['P: – Nada mal. A mí me engañaron medio año, y eso que fui enviado en tres países.'],
    ingen: ['El presidente se ríe tanto que tiene que sentarse.', 'P: – Usted es una persona honesta, y es el único defecto que le he encontrado. Menos mal que lo explicaron después.'],
    rad: 'P: – Tres cosas para llevarse. No se fíe de los ojos: escuche lo que se puede averiguar. La verdad tiene agujeros, y una mentira viene ensayada. Y el que no contesta que no, ya contestó.',
    sist: 'P: – Nada de eso es seguro. Solo es mejor que clavarle la vista a la gente. Y los que usted va a encontrar no explican nada después.' }
};

// ═════════ Myntvalven under La Moneda ═════════
C.KALLARE = {
  trappan: { text: [
    'P: – Una cosa más, mientras haya luz. La Moneda se construyó para acuñar monedas. Debajo de nosotros están las bóvedas donde se fundía la plata, y ahí no limpia nadie desde que se fueron los españoles.',
    'P: – Al fondo hay un arcón con mi mejor vino. Tráigame una botella. Una sola. Tengo los ojos del médico encima.',
    'P: – No se trata del vino. Ustedes van a hacer cosas detrás de las líneas enemigas, en lugares que no se parecen a su pueblo. Entonces tienen que poder entrar en lo oscuro y encontrar la salida.',
    'P: – Dese vuelta en cada encrucijada y mire cómo se ve desde el otro lado. Esa es la imagen que va a necesitar a la vuelta. Y fíjese en lo que hay en un solo lugar.',
    'Le alcanza una linterna y un pedazo de tiza.'] },
  // det som sägs och står nere i valven (av_kallare.js)
  start: [['villalba', 'Cuento hasta mil. Después mando a Bloom a buscarlos.'], ['bloom', 'Yo quepo.'], ['gomez', 'No cabés. Medí la escalera.']],
  mal: { in: 'Encuentra el arcón del vino, al fondo de todo. Mira a tu alrededor en cada encrucijada.', ut: 'Vuelve a encontrar la escalera.', hjalp: 'Camina hacia la voz de Villalba.' },
  marke: { press: 'La prensa de monedas', brunn: 'El pozo', helgon: 'El santo sin cabeza', tunnor: 'Los barriles con cruces rojas' },
  flaskan: 'Una botella, cosecha 1851',
  draget: 'Una corriente de aire recorre las bóvedas. Las antorchas se apagan, una tras otra.',
  krita: ['Una marca de tiza en el suelo.', 'Se acabó la tiza.'],
  ropHjalp: ['villalba', '¡Novecientos! ¡Acá arriba! ¡Vení hacia la voz!'],
  slut: [['villalba', 'Llegaste. Yo iba por ochocientos cuarenta.'], ['rojas', '¿Olía a vino ahí abajo?'], ['gomez', 'Olía a trescientos años. Lo siento desde acá.']],
  styrning: { pek: 'El pulgar izquierdo camina, el derecho mira alrededor. El botón Tiza hace una marca en el suelo donde estás.', tang: 'Las flechas andan y el ratón mira alrededor. El botón izquierdo del ratón hace una marca de tiza en el suelo donde estás.' },
  efter: {
    bra: ['El presidente levanta la botella a contraluz y parece satisfecho, sobre todo con usted.', 'P: – Volvió sin equivocarse una sola vez. Eso no lo hace casi nadie la primera vez.'],
    fel: ['El presidente levanta la botella a contraluz y parece satisfecho.', 'P: – Subió, y eso es lo principal. ¿Se equivocó alguna vez? Bien. Entonces ya sabe cómo se siente, y la próxima se da vuelta en la encrucijada.'],
    hjalp: ['El presidente recibe la botella y hace como que no oyó gritar a Villalba.', 'P: – Eso estaba más oscuro de lo que pensaba. Siempre es así. La próxima vez mire hacia atrás a la ida, mientras todavía hay luz.'],
    ingen: ['P: – El vino se queda donde está. Así no hace más que mejorar.'] }
};

// ═════════ Capitana Gómez hos presidentens läkare ═════════
C.LAKARE = {
  salen: { text: [
    'Por la noche, el médico del presidente lleva a la capitana Gómez al hospital San Juan de Dios. Usted los acompaña y se queda junto a la puerta.',
    'D: – Capitana. Me han dicho que usted saca una bala en cuatro minutos. Yo no puedo. Pero una bala se ve. Entra por un lugar y ahí se queda.',
    'D: – Una enfermedad es más traicionera. No se la ve llegar, se parece a otra, y el que la trae suele ser el que mejor se siente de todos.',
    'G: – He visto gangrena y fiebre de heridas.',
    'D: – Sin duda. En un campamento de treinta mil hombres va a ver otra cosa. Empezamos con tres camas.'] },
  ov: {
    rubrik: 'El hospital San Juan de Dios',
    steg1: 'Tres camas. Escucha al enfermo, míralo tú y búscalo en el libro del médico. ¿Qué es?',
    sangar: [
      { namn: 'Cama 4', vem: 'Un aguatero de La Chimba', sager: '«Se me va todo como agua, doctor. Tengo calambres en las pantorrillas que me hacen gritar. Pero calor no tengo. Tengo frío.»', ser: 'Los ojos están hundidos. La piel del dorso de la mano se queda levantada cuando usted la pellizca.', ratt: 'kolera',
        bra: 'Cólera. Sin fiebre, y en un día toda el agua abandonó el cuerpo. A este le damos de beber. Después le preguntamos de dónde saca el agua.',
        fel: { frossa: 'La terciana viene con calor en medio, y él no tiene nada de fiebre. Lea otra vez lo que dice el libro sobre las deposiciones.', flack: 'Mírele el pecho: ni una mancha, y nada de fiebre. Esto está en el vientre.' } },
      { namn: 'Cama 7', vem: 'Un arriero que llegó de Arica el mes pasado', sager: '«Anteayer temblaba tanto que se movía la cama. Después me dio un calor y empapé la sábana. Ayer estaba sano y quería irme a casa. Ahora empieza otra vez.»', ser: 'Debajo de las costillas, del lado izquierdo, está hinchado y dolorido.', ratt: 'frossa',
        bra: 'Terciana. Viene y se va cada tres días, y entre los ataques creen que están sanos. A este lo ayuda la quina. Después le preguntamos dónde ha dormido.',
        fel: { kolera: 'No dijo una palabra del vientre. Escuche lo que le pasa cada tres días.', flack: 'El tabardillo no suelta nunca. Él estaba sano ayer. ¿Cuál de las tres viene y se va?' } },
      { namn: 'Cama 12', vem: 'Una mujer de la cárcel de la ciudad', sager: 'La enfermera contesta por ella: «Hace cuatro días que no dice nada con sentido. Cree que está en un barco.»', ser: 'La fiebre no ha cedido ni una hora. Sobre el pecho y la espalda tiene pequeñas manchas rojas.', ratt: 'flack',
        bra: 'Tabardillo. Fiebre pareja, manchas y delirio. Acá lo llaman fiebre de cárcel, y eso dice algo de dónde se encuentra a gusto. Después preguntamos con qué se ha tapado para dormir.',
        fel: { kolera: 'El cólera no da fiebre. Ella arde, y tiene manchas en el pecho.', frossa: 'La terciana les deja un día sano en medio. Ella no ha tenido una hora sana en cuatro días.' } }],
    steg2: 'Ahora las vías de contagio. Tres lugares, y en cada uno se enfermaron muchos al mismo tiempo. ¿Qué hay que hacer?',
    val: { brunn: 'Cerrar el pozo', flytta: 'Mudarlos a terreno seco', koka: 'Hervir la ropa y las sábanas' },
    stallen: [
      { namn: 'Una curtiembre junto al Mapocho', text: 'Nueve de doce tienen deposiciones como agua. Los tres sanos son los aprendices. Viven en su casa y solo toman el té que les hierve la mujer del maestro. Los doce duermen en seco y tienen frazadas propias.', ratt: 'brunn',
        bra: 'El pozo. Los sanos toman té hervido, y los enfermos toman del pozo del patio. Fíjese que fueron los sanos los que mostraron el camino.',
        fel: { flytta: 'Ya duermen en seco, los doce. Mire qué hacen los tres sanos que los nueve enfermos no hacen.', koka: 'Tienen frazadas propias, y los tres sanos tienen las mismas. ¿Qué es lo que toman los aprendices?' } },
      { namn: 'La cárcel de la ciudad', text: 'Seis enfermos en la misma celda, todos con manchas y fiebre pareja. Comparten tres frazadas que nunca se lavaron. El agua sale del mismo barril que la de los guardias, y los guardias están sanos.', ratt: 'koka',
        bra: 'Hervir las frazadas, y la ropa también. El agua la comparten con los guardias, así que no es el agua. Las frazadas solo las comparten entre ellos.',
        fel: { brunn: 'Los guardias toman del mismo barril y están sanos. Entonces no es el agua. ¿Qué tienen los presos que los guardias no tienen?', flytta: 'La celda está seca. Lo único que comparten los seis, y nadie más, son las tres frazadas.' } },
      { namn: 'Una carta de un colega de Lima', text: 'Una hacienda azucarera. Cuatro peones tienen terciana cada tres días. Duermen abajo, junto al estanque de riego, donde de noche se asienta la niebla. Los que duermen arriba, en la casa de la loma, están sanos. Todos comen lo mismo y toman la misma agua.', ratt: 'flytta',
        bra: 'Mudarlos a la loma. La misma comida y la misma agua, pero solo se enferman los que duermen junto al estanque. Por qué la niebla hace eso, nadie lo sabe. Basta con saber que lo hace.',
        fel: { brunn: 'Los de la loma toman la misma agua y están sanos. ¿Qué es lo que los distingue de noche?', koka: 'No se dice nada de frazadas, y la terciana nunca pasó de una cama a otra. ¿Dónde duermen los enfermos?' } }],
    bok: 'El libro del médico',
    barare: ['Una cosa más, y esa no está en el libro. En la curtiembre había una que nunca se enfermó: la cocinera. Era ella la que les llevaba el agua a los nueve.',
      'No puedo probar nada. Pero lo he visto demasiadas veces. El que lleva el contagio de una casa a otra no siempre es uno de los que están en cama.'],
    slut: ['D: – Acá yo estuve al lado y dije lo que estaba mal. En su campamento no hay nadie al lado, y ahí tiene doce compañías en lugar de tres camas.',
      'G: – Entonces llevo un cuaderno.',
      'D: – Hágalo. Anote lo que los enfermos tienen en común. Y anote lo que los sanos hacen distinto.'] }
};

// ═════════ Bloom mot presidentens vakt ═════════
C.VAKTEN = {
  angen: { text: [
    'El ejercicio terminó. El guardaespaldas del presidente ha estado firme toda la mañana, viendo cómo se divertían los demás.',
    'P: – El sargento Mardones no pierde una lucha desde los quince años. Me ha pedido un favor, y yo soy demasiado cortés para decir que no en nombre de ustedes.',
    'Mardones se quita la casaca, la dobla y la deja en el pasto. Mira a Bloom como un carpintero mira un árbol.',
    'B: – ¿Yo?',
    'G: – Sin cuchillos, sin mordiscos, y nadie a quien haya que coser. Ya guardé las agujas.',
    'Takeda deja el cántaro en el suelo. Eso nadie se lo había visto hacer.',
    'K: – Los pies. Primero.'] },
  kort: { rubrik: 'Bloom contra Mardones', text: ['Una pelea amistosa en Playa Ancha. Pierde el que queda en el suelo, y nadie sale herido de verdad.', 'En la guerra el cuerpo a cuerpo es otra cosa, y allí no hay ningún médico al lado contando.'],
    rad: ['Avanza y retrocede para mantener la distancia. Eso quería decir Takeda.', 'Bloquea cuando él pega. Devuelve el golpe justo después de que haya pegado.', 'Alterna golpes, patadas y agarres. Al que hace una sola cosa lo leen.'],
    pek: 'Las flechas mueven. Mantén el escudo para bloquear. Los botones de la derecha golpean, patean y agarran.', tang: 'Las flechas andan, abajo bloquea y arriba agarra. El botón izquierdo del ratón golpea y el derecho da patadas.',
    start: 'Aceptar ›', hoppa: 'Librar a Bloom' },
  motst: 'Sargento Mardones, guardaespaldas del presidente',
  seger: ['MARDONES SE RINDE', 'Golpea el pasto con la palma, dos veces.'],
  forlust: ['BLOOM EN EL PASTO', 'Mardones le tiende la mano.'],
  efterKort: { vann: ['Mardones está sentado en el pasto, agarrándose la mandíbula. Se lo ve más contento que en todo el día.', 'Takeda asiente, una vez.'],
    forlorade: ['Bloom está sentado en el pasto, tanteándose la nariz para ver si sigue en su lugar. Mardones ya le tendió la mano dos veces.', 'Takeda no dice nada. No es el mismo silencio que ayer.'],
    hoppade: ['Bloom niega con la cabeza, y Mardones hace una reverencia y vuelve a ponerse la casaca. Será otro día.'] },
  igen: 'Otra vez', vidare: 'Seguir',
  lunchen: { vann: 'Mardones come con la mano izquierda y levanta el vaso hacia Bloom cada vez que bebe.', forlorade: 'Bloom come con un trapo mojado contra la nariz. Mardones le ha puesto en el plato el mejor pedazo de carne.' }
};

// ═════════ Ordningen i den utfyllda resan ═════════
// ═════════ Inbjudningarna ═════════
// Resans kärna är kort: elitstyrkan, presidenten, Takeda och hemresan. Allt annat är en inbjudan från värden,
// och den går att tacka nej till. Den som tackar nej får frågan en gång till i kriget, som ett minne från Chile,
// precis före det första momentet av samma slag (ft_krig_ui.js).
//   text    frågan, när den ställs i en egen bild. De flesta raderna är lånade ur delen som följer,
//           så att den som tackar ja inte får höra dem två gånger.
//   iForra  frågan ställs med två knappar i slutet av delen före, utan egen bild
//   avbojt  det som sägs i nästa del om man tackade nej
//   minne   ramen när övningen spelas senare, som ett minne
C.BJUD = {
  logn: { namn: 'Los asesores que eran ladrones', plats: 'moneda',
    text: C.LOGN.rummet.text.slice(0, 2).concat(['P: – En la sala de al lado hay tres que pueden enseñarle la diferencia. ¿Tiene media hora?']),
    ja: 'Sí, muéstremelos ›', nej: 'Gracias, pero hoy no',
    minne: ['Santiago, abril de 1864. Usted recuerda la sala contigua a la del presidente, y a los tres que estaban sentados ahí con una baraja.'] },
  kallare: { namn: 'El sótano de La Moneda', plats: 'moneda',
    text: C.KALLARE.trappan.text.slice(0, 3), ja: 'Voy por la botella ›', nej: 'Decir que no: el vino se queda',
    minne: ['Santiago, abril de 1864. Usted recuerda la escalera que baja por debajo de La Moneda, y al presidente, que quería una botella de su mejor vino.'] },
  lakare: { namn: 'Tres camas', plats: 'moneda',
    text: ['Esa misma noche hay un hombre flaco en la puerta, con el sombrero en la mano. No lo mira a usted. Mira a la capitana Gómez.',
      'D: – Fuenzalida, médico del presidente. Tengo tres camas en San Juan de Dios que quiero mostrarle, capitana. Es una hora, y lo que va a ver ahí no se puede cortar con bisturí.'],
    ja: 'Ir con él al hospital ›', nej: 'Decir que no: es tarde',
    minne: ['Santiago, abril de 1864. Usted recuerda la noche en que el médico del presidente quiso mostrarle tres camas a la capitana Gómez.'] },
  maskin: { namn: 'La lancha a vapor Copihue', plats: 'hamn', iForra: true, ja: 'Bajar a la sala de máquinas ›', nej: 'Dejar que Tomás pruebe solo',
    avbojt: ['Tomás baja solo, con el libro bajo el brazo. Se oyen golpes un buen rato. Al final sale un soplido de la chimenea, y el presidente aplaude desde el muelle, tranquilo, como en el teatro.'],
    minne: ['Valparaíso, abril de 1864. Usted recuerda la lancha a vapor Copihue, y al ahijado que había leído un libro sobre máquinas de vapor. Uno.'] },
  tork: { namn: 'El tendedero', plats: 'strand', iForra: true, ja: 'Armar un tendedero en la playa ›', nej: 'Dejar que lo arme Gómez',
    // receptet hör hemma här, när hon bygger själv. Den som bygger får lista ut det (docs/TORKSTALLNINGEN.md)
    avbojt: ['G: – Dos postes con horqueta, un travesaño entre ellos, y los pies clavados para que el viento no se lo lleve. Después colgamos lo mojado y vemos si aguanta.',
      'Gómez arma el tendedero ella sola. Le lleva lo mismo que al presidente encender un cigarro, y después la casaca cuelga al viento, goteando.',
      'G: – Fijate cómo queda parado. La próxima lo armás vos.'],
    minne: ['Valparaíso, abril de 1864. Usted recuerda la playa, la madera que trae el mar y una casaca empapada que tenía que estar seca antes de la noche.'] },
  order: { namn: 'El asesor', plats: 'hamn', blad: true, text: C.ORDER.intro.slice(0, 2), ja: 'Sentarse junto al pozo ›', nej: 'Disculparse: las cornetas no esperan',
    minne: ['Valparaíso, abril de 1864. Usted recuerda la mañana después de la taberna, y lo que el secretario del presidente tenía para decir sobre las órdenes.'] },
  slag: { namn: 'El ejercicio de campo', plats: 'falt', iForra: true, ja: 'Tomar el mando de los azules ›', nej: 'Dejar que el coronel mande a los azules',
    avbojt: 'P: – El coronel mandó a los azules él mismo. Al final tomó la loma, de frente, al tercer intento. No digo nada. Está casado con mi prima.',
    minne: ['Valparaíso, abril de 1864. Usted recuerda el llano de Playa Ancha: los azules, los rojos y una loma con una bandera encima.'] },
  vakten: { namn: 'Bloom contra Mardones', plats: 'falt', text: C.VAKTEN.angen.text.slice(0, 2), ja: 'Dejar que Bloom acepte ›', nej: 'Decirle que no a Bloom',
    minne: ['Valparaíso, abril de 1864. Usted recuerda el pasto de Playa Ancha y al guardaespaldas del presidente, que no perdía una lucha desde los quince años.'] },
  sjo: { namn: 'Los sacos de algodón', plats: 'bukt', iForra: true, ja: 'Subir a bordo del Maipú ›', nej: 'Dejar que Bloom gobierne el Maipú',
    minne: ['Valparaíso, abril de 1864. Usted recuerda la bahía, el vapor Maipú y los sacos de algodón cuyas manchas contaban los cadetes.'] }
};
// Källaren har ett efterord: presidenten tar emot flaskan, eller blir utan
C.BJUD.kallare.efter = function (res) { var k = res.kallare, E = C.KALLARE.efter; return !k || !k.flaska ? E.ingen : k.hjalp ? E.hjalp : k.fel ? E.fel : E.bra; };
// Kortet när en övning lämnas halvvägs (ejKlar i ft_chile.js)
C.EJKLAR = {
  text: 'No llegaron a terminar. No importa: en este viaje no se puede fracasar.',
  ater: 'Estaban en medio de este ejercicio cuando hicieron la pausa.',
  minne: 'Si sigues sin él, volverá como un recuerdo de Chile cuando haga falta en la guerra.',
  vidare: 'Seguir sin el ejercicio ›', igen: 'Intentar otra vez', borja: 'Empezar el ejercicio', paus: 'Pausar el viaje'
};
C.MINNE = { rubrik: 'Un recuerdo de Chile', knapp: 'Volver a la guerra ›' };

// Avskedet räknar upp det man faktiskt gjorde. Har man gjort de fyra gamla övningarna och inget annat blir
// meningen ordagrant den som stod där förut.
C.HEM2 = {
  gjort: { logn: 'desenmascarado a un carterista', kallare: 'encontrado la salida de mi bodega', lakare: 'estado junto a tres camas de enfermos', maskin: 'arreglado una máquina', tork: 'levantado algo que debía aguantar el viento',
    order: 'escrito una orden', slag: 'atacado una loma', vakten: 'visto a su sargento luchar con mi guardaespaldas', sjo: 'tirado algodón a la armada de Chile' },
  inget: 'P: – Usted habló con un presidente y le dijo que no a todo lo demás que él propuso. También es una manera de viajar, y se llega antes.',
  rest: 'P: – Lo que no alcanzó a hacer acá lo va a recordar cuando de veras haga falta. Así suele pasar con los buenos consejos.'
};
C.hemRad = function (gjorda) {
  var l = C.ORDNING.filter(function (id) { return gjorda[id]; }).map(function (id) { return C.HEM2.gjort[id]; });
  if (!l.length) return C.HEM2.inget;
  l.unshift('hablado con un presidente');
  return 'P: – Usted ha ' + l.slice(0, -1).join(', ') + ' y ' + l[l.length - 1] + '. Todo en tres días.';
};
// Kortet hemma i Asunción: en rad per sak man gjorde
C.SLUTKORT2 = {
  rad: { maskin: C.SLUTKORT.rader[1], tork: C.SLUTKORT.rader[2], slag: C.SLUTKORT.rader[3], sjo: C.SLUTKORT.rader[4],
    logn: 'La mentira: escuche lo que se puede averiguar. El que nunca contesta que no, ya contestó.',
    kallare: 'La oscuridad: dese vuelta en cada encrucijada, y fíjese en lo que hay en un solo lugar.',
    lakare: 'Las enfermedades: mire qué hacen distinto los sanos.',
    order: 'La orden: qué hay que lograr, dónde y cuándo, qué no se debe hacer, y qué vale si todo sale mal.',
    vakten: 'El cuerpo a cuerpo: mantenga la distancia, bloquee, y pegue cuando el otro acaba de pegar.' },
  rest: 'Lo que usted rechazó vuelve como un recuerdo de Chile, cuando haga falta en la guerra.'
};
C.HJALP = C.HJALP.concat(['Los ejercicios del viaje son invitaciones. Quien quiera seguir de largo dice que no, y se le vuelve a preguntar cuando haga falta en la guerra.']);

// ═════════ Delarna ═════════
// bjud: delen hör till en inbjudan (C.BJUD). Delar utan bjud är resans kärna och spelas alltid.
C.DELAR = [
  { id: 'styrkan', typ: 'saga', namn: 'Tropa de élite', ny: true },
  { id: 'ankomst', typ: 'saga', namn: 'A través de la cordillera, y la conversación con el presidente' },
  { id: 'logn', typ: 'saga', namn: 'Los asesores que eran ladrones', ny: true, bjud: 'logn' },
  { id: 'trappan', typ: 'saga', namn: 'Las bóvedas de la moneda', ny: true, bjud: 'kallare' },
  { id: 'kallare', typ: 'ovning', namn: 'El sótano de La Moneda', ny: true, bjud: 'kallare' },
  { id: 'salen', typ: 'saga', namn: 'El hospital San Juan de Dios', ny: true, bjud: 'lakare' },
  { id: 'lakare', typ: 'ovning', namn: 'Tres camas', ny: true, bjud: 'lakare' },
  { id: 'slupen', typ: 'saga', namn: 'El tren a Valparaíso' },
  { id: 'maskin', typ: 'ovning', namn: 'La lancha a vapor Copihue', bjud: 'maskin' },
  { id: 'stranden', typ: 'saga', namn: 'La playa' },
  { id: 'tork', typ: 'ovning', namn: 'El tendedero', bjud: 'tork' },
  { id: 'krogen', typ: 'saga', namn: 'La taberna del callejón' },
  { id: 'order', typ: 'ovning', namn: 'El asesor', bjud: 'order' },
  { id: 'faltet', typ: 'saga', namn: 'Playa Ancha' },
  { id: 'slag', typ: 'ovning', namn: 'El ejercicio de campo', bjud: 'slag' },
  { id: 'mardones', typ: 'saga', namn: 'El guardaespaldas del presidente', ny: true, bjud: 'vakten' },
  { id: 'vakten', typ: 'ovning', namn: 'Bloom contra Mardones', ny: true, bjud: 'vakten' },
  { id: 'bukten', typ: 'saga', namn: 'La bahía' },
  { id: 'sjo', typ: 'ovning', namn: 'Los sacos de algodón', bjud: 'sjo' },
  { id: 'hem', typ: 'saga', namn: 'La despedida y el camino a casa' }
];
// Inbjudningarna i den ordning de kommer på resan
C.ORDNING = C.DELAR.filter(function (d) { return d.bjud; }).map(function (d) { return d.bjud; }).filter(function (g, i, l) { return l.indexOf(g) === i; });

if (typeof module !== 'undefined' && module.exports) module.exports = FT;
})(typeof window !== 'undefined' ? window : globalThis);
