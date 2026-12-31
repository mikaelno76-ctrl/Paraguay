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
    'L: – Trettiotusen man gör samma sak på en gång. Det är en armé. De här fem gör det som ingen annan gör, och det har jag inget namn på.',
    'L: – Ni för befälet över dem. Låt dem säga själva vilka de är.'],
    val: [{ t: 'Låt dem stiga fram ›', till: 'rojas' }] },
  rojas: { vem: 'rojas', rubrik: ['Teniente Emiliano Rojas', 'Går först. Talar sig in och ut ur det mesta.'], text: [
    'R: – Teniente Rojas. Jag går först, och jag pratar. Det mesta går att lösa med ett samtal, om man inte är för noga med sanningen.',
    'R: – Resten har jag värjan till. Simma kan jag inte, och det har gått bra hittills.'],
    val: [{ t: 'Nästa ›', till: 'bloom' }] },
  bloom: { vem: 'bloom', rubrik: ['Sargento ”Bloom” Brizuela', 'Bär det som är tungt. Står kvar där det smäller.'], text: [
    'B: – Bloom. Jag bär det som är tungt, och jag står kvar när det smäller.',
    'No dice más. Por qué le dicen Bloom no lo sabe nadie, y el último que preguntó ya olvidó qué le contestaron.'],
    val: [{ t: 'Nästa ›', till: 'gomez' }] },
  gomez: { vem: 'gomez', rubrik: ['Capitana María Gómez', 'Läkare. Lagar det de andra har sönder.'], text: [
    'G: – Capitana Gómez, läkare. Jag syr ihop det de andra har sönder. Jag har högst grad här, och det brukar ingen av dem minnas.',
    'G: – Den som ljuger för mig om var det gör ont får veta det på annat sätt.'],
    val: [{ t: 'Nästa ›', till: 'villalba' }] },
  villalba: { vem: 'villalba', rubrik: ['Cabo Juana Villalba', 'Prickskytt. Ser det ni andra missar.'], text: [
    'V: – Cabo Villalba. Jag ser det ni andra missar, och sedan träffar jag det.',
    'V: – Jag är minst här. Därför är det alltid jag som får krypa in där ingen annan får plats, och det har jag synpunkter på.'],
    val: [{ t: 'Nästa ›', till: 'arandu' }] },
  arandu: { vem: 'arandu', rubrik: ['Payé Arandú', 'Shaman. Läser spår, rök och människor.'], text: [
    'S: – Arandú. Jag läser det som inte står skrivet: spår, rök, och folk som säger en sak och menar en annan.',
    'S: – Andarna går med mig. De äter ingenting, så det kostar er inget.',
    'S: – Men över bergen följer jag inte med. De andarna känner mig inte, och på den höjden tänker jag inte presentera mig. Jag vaktar lägret tills ni kommer hem.'],
    val: [{ t: 'Seguir ›', till: 'uppdraget' }] },
  uppdraget: { vem: 'alla', text: [
    'Van adonde un ejército no puede ir: a cruzar un río de noche, a meterse en un campamento donde nadie los espera, a sentarse a una mesa donde se habla bajo.',
    'Son muy pocos para ganar una batalla. Están para lo que decide la batalla antes de que empiece.',
    'L: – Ert första uppdrag är inget krig. Rid över bergen till Chile och tala med deras president. Kom hem med allihop.'] }
};

// ═════════ Rådgivarna som var tjuvar: att höra en lögn ═════════
// Tre varv. I varje varv ljuger en av de tre (ljuger), och den som ljög förklarar efteråt hur det hördes.
C.LOGN = {
  rummet: { text: [
    'El tren no sale hasta mañana. El presidente mira el reloj y después lo mira a usted, como un hombre al que se le acaba de ocurrir una idea.',
    'P: – Ni svarade bra på mina frågor. Men jag talade sanning hela tiden, och det gör nästan ingen ni kommer att möta.',
    'Abre la puerta de una sala contigua. Tres personas están sentadas a una mesa, con una baraja.',
    'P: – Mina rådgivare. Lagos var ficktjuv i Valparaíso. Machuca sålde samma silvergruva fyra gånger. Señora Recabarren förde tullens böcker i två exemplar. Jag anställde dem för att de vet hur folk ljuger.',
    'P: – I går försvann min snusdosa från skrivbordet, och i dag låg den där igen. En av dem tog den, för att jag bad om det. Alla tre ska säga var de var. Två talar sanning.'],
    val: [{ t: 'Sätt dig vid bordet ›', till: 'v0' }] },
  varv: [
    { ljuger: 'X', vet: 'Esto usted lo sabe con certeza: ayer llovió todo el día sobre Santiago.', lage: [
      'Primera vuelta. No puede preguntar nada. Escuche, y mírelos.',
      'X: – Jag satt på trappan till katedralen och läste tidningen i solen. Vakten där såg mig, så honom kan ni fråga.',
      'Lagos lo mira derecho a los ojos mientras habla, y sonríe un poco.',
      'Y: – Jag var ... på Café del Comercio. Eller, först hos skräddaren. Nej, det var i förrgår. På kaféet var jag.',
      'Machuca se seca la frente y baja la vista a la mesa.',
      'Z: – Jag var i tullkammarens arkiv med två skrivare. Vi gick igenom mars månad.'],
      ratt: ['X: – Rätt. Och ni gick inte på ögonen. Alla tror att den som ljuger tittar bort, och därför har varje tjuv lärt sig att se folk i ögonen och le.',
        'X: – Machuca svettas när han beställer kaffe. Det betyder ingenting. Jag föll på solen. Det regnade hela dagen, och det hade ni kunnat slå upp.'],
      fel: { Y: ['Y: – Jag? Jag svettas alltid. Jag svettas när jag beställer kaffe.', 'X: – Det var jag. Ni gick på att han såg skyldig ut, och på att jag såg er i ögonen. Det lär sig varje tjuv första året.', 'X: – Lyssna i stället efter det som går att slå upp. Jag satt i solen, sade jag. Det regnade hela dagen.'],
        Z: ['Z: – Två skrivare såg mig hela eftermiddagen. Gå och fråga dem.', 'X: – Det var jag. Hon lät kall, men hon gav er något som går att kontrollera. Jag gav er en vakt, ett leende och solsken. Det regnade hela dagen.'] } },
    { ljuger: 'Y', fraga: 'Be dem berätta det en gång till, från slutet', lage: [
      'Segunda vuelta, y ahora miente otro. Se trata de esta mañana, y esta vez puede hacerles una pregunta a los tres.',
      'X: – Jag åt frukost och gick hit. Jag stannade någonstans på vägen. Hos barberaren, tror jag. Det var kö.',
      'Y: – Jag steg upp klockan sex, drack en kopp choklad med två skorpor, gick nedför Calle Ahumada på vänster sida, hälsade på en präst i brun kåpa och var här tio minuter i åtta.',
      'Z: – Jag kom sent. Min syster är sjuk. Vilken väg jag gick minns jag inte.'],
      svar: [
      'X: – Från slutet? Jag kom hit. Före det barberaren, och det var kö. Före det frukost. Ägg, tror jag.',
      'Y: – Jag steg upp klockan sex, drack en kopp choklad med ... Från slutet, ja. Tio i åtta var jag här. Och före det ... steg jag upp klockan sex.',
      'Z: – Jag kom sent. Före det satt jag hos min syster. Mer var det inte.'],
      ratt: ['Y: – Rätt, och det var bakvägen som fällde mig. Den som har varit med om något har ett minne att gå omkring i, åt vilket håll som helst. Jag hade en ramsa, och den går bara framåt.',
        'Y: – Och två skorpor. Den som talar sanning minns inte skorporna. Sanningen har hål i sig. En lögn är färdigövad.'],
      fel: { X: ['X: – Jag vet inte ens om det var ägg. Det är så ett minne ser ut.', 'Y: – Det var jag. Hans berättelse hade hål, och det har sanningen alltid. Min var färdigövad: klockslag, skorpor och en präst i brun kåpa. Och baklänges kunde jag den inte.'],
        Z: ['Z: – Jag sade nästan ingenting. Det gör den som inte har något att dölja.', 'Y: – Det var jag. Hon mindes lite och stod för det. Jag mindes allt, i ordning, och baklänges kunde jag det inte.'] } },
    { ljuger: 'Z', lage: [
      'Tercera vuelta. Una sola pregunta, de frente: ¿se llevó usted la tabaquera del presidente?',
      'X: – Nej. Och hade jag gjort det hade ingen märkt att den var borta.',
      'Y: – Nej! Nej, nej. Jag rör ingenting här inne. Jag vågar knappt låna en penna.',
      'Z: – Jag har fört den här republikens böcker i sex år utan en anmärkning. Frågar ni verkligen mig det?'],
      ratt: ['La señora Recabarren empuja la tabaquera por encima de la mesa.', 'Z: – Rätt. Jag sade aldrig nej. Jag blev förnärmad i stället, och då brukar folk be om ursäkt och gå vidare.',
        'Z: – Den som inte har gjort det säger nej först. Förnärmad blir han sedan.'],
      fel: { X: ['X: – Jag skröt, men jag sade nej först.', 'La señora Recabarren empuja la tabaquera por encima de la mesa.', 'Z: – Det var jag. Hörde ni att jag aldrig svarade? Jag blev förnärmad i stället, och då brukar folk be om ursäkt och gå vidare.'],
        Y: ['Y: – Jag sade nej tre gånger!', 'La señora Recabarren empuja la tabaquera por encima de la mesa.', 'Z: – Det var jag. Han var rädd, men han svarade. Jag svarade inte alls. Jag frågade tillbaka.'] } }
  ],
  namn: { X: 'Lagos', Y: 'Machuca', Z: 'Señora Recabarren' },
  slut: {
    alla: ['P: – Tre av tre. Dem brukar det ta en vecka att genomskåda, och då har de redan sålt mig något.'],
    nagon: ['P: – Inte illa. Mig lurade de i ett halvår, och då har jag ändå varit sändebud i tre länder.'],
    ingen: ['El presidente se ríe tanto que tiene que sentarse.', 'P: – Ni är en ärlig människa, och det är det enda fel jag har hittat hos er. Tur att de förklarade efteråt.'],
    rad: 'P: – Tre saker att ta med sig. Lita inte på ögonen, lyssna efter det som går att slå upp. Sanningen har hål, och en lögn är färdigövad. Och den som inte svarar nej har redan svarat.',
    sist: 'P: – Inget av det är säkert. Det är bara bättre än att stirra folk i ögonen. Och de ni möter förklarar ingenting efteråt.' }
};

// ═════════ Myntvalven under La Moneda ═════════
C.KALLARE = {
  trappan: { text: [
    'P: – En sak till, medan det är ljust. La Moneda byggdes för att slå mynt. Under oss ligger valven där silvret smältes, och där har ingen städat sedan spanjorerna gav sig av.',
    'P: – Längst in står en kista med mitt bästa vin. Hämta en flaska åt mig. Bara en. Jag har läkarens ögon på mig.',
    'P: – Det är inte vinet det gäller. Ni ska göra saker bakom fiendens linjer, på ställen som inte liknar er hemby. Då måste ni kunna gå in någonstans i mörker och hitta ut igen.',
    'P: – Vänd er om vid varje vägskäl och se hur det ser ut från andra hållet. Det är den bilden ni behöver på hemvägen. Och lägg märke till det som bara finns på ett ställe.',
    'Le alcanza una linterna y un pedazo de tiza.'] },
  // det som sägs och står nere i valven (av_kallare.js)
  start: [['villalba', 'Cuento hasta mil. Después mando a Bloom a buscarlos.'], ['bloom', 'Yo quepo.'], ['gomez', 'No cabés. Medí la escalera.']],
  mal: { in: 'Hitta vinkistan längst in. Se dig om vid varje vägskäl.', ut: 'Hitta tillbaka till trappan.', hjalp: 'Gå mot Villalbas röst.' },
  marke: { press: 'Myntpressen', brunn: 'El pozo', helgon: 'Helgonet utan huvud', tunnor: 'Tunnorna med röda kors' },
  flaskan: 'En flaska, årgång 1851',
  draget: 'Una corriente de aire recorre las bóvedas. Las antorchas se apagan, una tras otra.',
  krita: ['Ett kritstreck på golvet.', 'Kritan är slut.'],
  ropHjalp: ['villalba', '¡Novecientos! ¡Acá arriba! ¡Vení hacia la voz!'],
  slut: [['villalba', 'Llegaste. Yo iba por ochocientos cuarenta.'], ['rojas', '¿Olía a vino ahí abajo?'], ['gomez', 'Olía a trescientos años. Lo siento desde acá.']],
  styrning: { pek: 'Vänster tumme går, höger tumme ser sig om. Knappen Krita sätter ett streck på golvet där du står.', tang: 'WASD eller pilarna går, musen ser sig om. Klicka för att sätta ett kritstreck på golvet där du står.' },
  efter: {
    bra: ['El presidente levanta la botella a contraluz y parece satisfecho, sobre todo con usted.', 'P: – Ni gick rätt hela vägen hem. Det gör nästan ingen första gången.'],
    fel: ['El presidente levanta la botella a contraluz y parece satisfecho.', 'P: – Ni kom upp, och det är huvudsaken. Gick ni fel någon gång? Bra. Då vet ni hur det känns, och nästa gång vänder ni er om vid vägskälet.'],
    hjalp: ['El presidente recibe la botella y hace como que no oyó gritar a Villalba.', 'P: – Det där var mörkare än ni trodde. Så är det alltid. Nästa gång ser ni er om på vägen in, medan det ännu finns ljus.'],
    ingen: ['P: – Vinet får stå kvar. Det blir bara bättre av det.'] }
};

// ═════════ Capitana Gómez hos presidentens läkare ═════════
C.LAKARE = {
  salen: { text: [
    'Por la noche, el médico del presidente lleva a la capitana Gómez al hospital San Juan de Dios. Usted los acompaña y se queda junto a la puerta.',
    'D: – Capitana. Jag har hört att ni tar ut en kula på fyra minuter. Det kan inte jag. Men en kula ser man. Den går in på ett ställe och stannar där.',
    'D: – En sjukdom är lömskare. Den syns inte när den kommer, den liknar en annan, och den som bär den dit mår ofta bäst av alla.',
    'G: – Jag har sett kallbrand och sårfeber.',
    'D: – Det har ni. I ett läger med trettiotusen man får ni se annat. Vi börjar med tre sängar.'] },
  ov: {
    rubrik: 'Sjukhuset San Juan de Dios',
    steg1: 'Tre sängar. Lyssna på den sjuke, se efter själv och slå upp det i läkarboken. Vad är det?',
    sangar: [
      { namn: 'Säng 4', vem: 'En vattenbärare från La Chimba', sager: '«Se me va todo como agua, doctor. Tengo calambres en las pantorrillas que me hacen gritar. Pero calor no tengo. Tengo frío.»', ser: 'Los ojos están hundidos. La piel del dorso de la mano se queda levantada cuando usted la pellizca.', ratt: 'kolera',
        bra: 'Cólera. Sin fiebre, y en un día toda el agua abandonó el cuerpo. A este le damos de beber. Después le preguntamos de dónde saca el agua.',
        fel: { frossa: 'La terciana viene con calor en medio, y él no tiene nada de fiebre. Lea otra vez lo que dice el libro sobre las deposiciones.', flack: 'Mírele el pecho: ni una mancha, y nada de fiebre. Esto está en el vientre.' } },
      { namn: 'Säng 7', vem: 'En muldrivare som kom från Arica i förra månaden', sager: '«Anteayer temblaba tanto que se movía la cama. Después me dio un calor y empapé la sábana. Ayer estaba sano y quería irme a casa. Ahora empieza otra vez.»', ser: 'Debajo de las costillas, del lado izquierdo, está hinchado y dolorido.', ratt: 'frossa',
        bra: 'Terciana. Viene y se va cada tres días, y entre los ataques creen que están sanos. A este lo ayuda la quina. Después le preguntamos dónde ha dormido.',
        fel: { kolera: 'No dijo una palabra del vientre. Escuche lo que le pasa cada tres días.', flack: 'El tabardillo no suelta nunca. Él estaba sano ayer. ¿Cuál de las tres viene y se va?' } },
      { namn: 'Säng 12', vem: 'En kvinna från stadshäktet', sager: 'La enfermera contesta por ella: «Hace cuatro días que no dice nada con sentido. Cree que está en un barco.»', ser: 'La fiebre no ha cedido ni una hora. Sobre el pecho y la espalda tiene pequeñas manchas rojas.', ratt: 'flack',
        bra: 'Tabardillo. Fiebre pareja, manchas y delirio. Acá lo llaman fiebre de cárcel, y eso dice algo de dónde se encuentra a gusto. Después preguntamos con qué se ha tapado para dormir.',
        fel: { kolera: 'El cólera no da fiebre. Ella arde, y tiene manchas en el pecho.', frossa: 'La terciana les deja un día sano en medio. Ella no ha tenido una hora sana en cuatro días.' } }],
    steg2: 'Nu smittvägarna. Tre ställen, och på vart och ett har många blivit sjuka på en gång. Vad ska göras?',
    val: { brunn: 'Stäng brunnen', flytta: 'Flytta dem till torr mark', koka: 'Koka kläder och sängkläder' },
    stallen: [
      { namn: 'Ett garveri vid Mapocho', text: 'Nueve de doce tienen deposiciones como agua. Los tres sanos son los aprendices. Viven en su casa y solo toman el té que les hierve la mujer del maestro. Los doce duermen en seco y tienen frazadas propias.', ratt: 'brunn',
        bra: 'El pozo. Los sanos toman té hervido, y los enfermos toman del pozo del patio. Fíjese que fueron los sanos los que mostraron el camino.',
        fel: { flytta: 'Ya duermen en seco, los doce. Mire qué hacen los tres sanos que los nueve enfermos no hacen.', koka: 'Tienen frazadas propias, y los tres sanos tienen las mismas. ¿Qué es lo que toman los aprendices?' } },
      { namn: 'Stadshäktet', text: 'Seis enfermos en la misma celda, todos con manchas y fiebre pareja. Comparten tres frazadas que nunca se lavaron. El agua sale del mismo barril que la de los guardias, y los guardias están sanos.', ratt: 'koka',
        bra: 'Hervir las frazadas, y la ropa también. El agua la comparten con los guardias, así que no es el agua. Las frazadas solo las comparten entre ellos.',
        fel: { brunn: 'Los guardias toman del mismo barril y están sanos. Entonces no es el agua. ¿Qué tienen los presos que los guardias no tienen?', flytta: 'La celda está seca. Lo único que comparten los seis, y nadie más, son las tres frazadas.' } },
      { namn: 'Ett brev från en kollega i Lima', text: 'Una hacienda azucarera. Cuatro peones tienen terciana cada tres días. Duermen abajo, junto al estanque de riego, donde de noche se asienta la niebla. Los que duermen arriba, en la casa de la loma, están sanos. Todos comen lo mismo y toman la misma agua.', ratt: 'flytta',
        bra: 'Mudarlos a la loma. La misma comida y la misma agua, pero solo se enferman los que duermen junto al estanque. Por qué la niebla hace eso, nadie lo sabe. Basta con saber que lo hace.',
        fel: { brunn: 'Los de la loma toman la misma agua y están sanos. ¿Qué es lo que los distingue de noche?', koka: 'No se dice nada de frazadas, y la terciana nunca pasó de una cama a otra. ¿Dónde duermen los enfermos?' } }],
    bok: 'Läkarboken',
    barare: ['Una cosa más, y esa no está en el libro. En la curtiembre había una que nunca se enfermó: la cocinera. Era ella la que les llevaba el agua a los nueve.',
      'No puedo probar nada. Pero lo he visto demasiadas veces. El que lleva el contagio de una casa a otra no siempre es uno de los que están en cama.'],
    slut: ['D: – Här stod jag bredvid och sade vad som var fel. I ert läger står ingen bredvid, och där har ni tolv kompanier i stället för tre sängar.',
      'G: – Då för jag bok.',
      'D: – Gör det. Skriv upp vad de sjuka har gemensamt. Och skriv upp vad de friska gör annorlunda.'] }
};

// ═════════ Bloom mot presidentens vakt ═════════
C.VAKTEN = {
  angen: { text: [
    'El ejercicio terminó. El guardaespaldas del presidente ha estado firme toda la mañana, viendo cómo se divertían los demás.',
    'P: – Sargento Mardones har inte förlorat en brottningsmatch sedan han var femton. Han har bett mig om en tjänst, och jag är för artig för att säga nej å era vägnar.',
    'Mardones se quita la casaca, la dobla y la deja en el pasto. Mira a Bloom como un carpintero mira un árbol.',
    'B: – Jag?',
    'G: – Inga knivar, inga bett, och ingen som behöver sys. Jag har packat ner nålarna.',
    'Takeda deja el cántaro en el suelo. Eso nadie se lo había visto hacer.',
    'K: – Fötterna. Först.'] },
  kort: { rubrik: 'Bloom contra Mardones', text: ['En vänskapsmatch på Playa Ancha. Den som ligger har förlorat, och ingen blir skadad på riktigt.', 'I kriget är närstriden något annat, och där står ingen läkare bredvid och räknar.'],
    rad: ['Gå fram och tillbaka för att hålla avståndet. Det var det Takeda menade.', 'Blockera när han slår. Slå tillbaka när han just har slagit.', 'Varva slag, spark och grepp. Den som bara gör en sak blir läst.'],
    pek: 'Pilarna går. Håll skölden för att blockera. Knapparna till höger slår, sparkar och greppar.', tang: 'Piltangenterna går. A slår, S sparkar, D greppar och Q blockerar.',
    start: 'Ställ upp ›', hoppa: 'Låt Bloom slippa' },
  motst: 'Sargento Mardones, presidentens livvakt',
  seger: ['MARDONES GER SIG', 'Han slår handflatan i gräset, två gånger.'],
  forlust: ['BLOOM I GRÄSET', 'Mardones räcker honom handen.'],
  efterKort: { vann: ['Mardones está sentado en el pasto, agarrándose la mandíbula. Se lo ve más contento que en todo el día.', 'Takeda asiente, una vez.'],
    forlorade: ['Bloom está sentado en el pasto, tanteándose la nariz para ver si sigue en su lugar. Mardones ya le tendió la mano dos veces.', 'Takeda no dice nada. No es el mismo silencio que ayer.'],
    hoppade: ['Bloom niega con la cabeza, y Mardones hace una reverencia y vuelve a ponerse la casaca. Será otro día.'] },
  igen: 'En gång till', vidare: 'Seguir',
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
    text: C.LOGN.rummet.text.slice(0, 2).concat(['P: – I rummet bredvid sitter tre som kan lära er skillnaden. Har ni en halvtimme?']),
    ja: 'Ja, visa mig dem ›', nej: 'Tack, men inte i dag',
    minne: ['Santiago, abril de 1864. Usted recuerda la sala contigua a la del presidente, y a los tres que estaban sentados ahí con una baraja.'] },
  kallare: { namn: 'El sótano de La Moneda', plats: 'moneda',
    text: C.KALLARE.trappan.text.slice(0, 3), ja: 'Jag hämtar flaskan ›', nej: 'Tacka nej: vinet får stå',
    minne: ['Santiago, abril de 1864. Usted recuerda la escalera que baja por debajo de La Moneda, y al presidente, que quería una botella de su mejor vino.'] },
  lakare: { namn: 'Tre sängar', plats: 'moneda',
    text: ['Esa misma noche hay un hombre flaco en la puerta, con el sombrero en la mano. No lo mira a usted. Mira a la capitana Gómez.',
      'D: – Fuenzalida, presidentens läkare. Jag har tre sängar på San Juan de Dios som jag vill visa er, capitana. Det tar en timme, och det ni får se där går inte att skära bort.'],
    ja: 'Följ med till sjukhuset ›', nej: 'Tacka nej: det är sent',
    minne: ['Santiago, abril de 1864. Usted recuerda la noche en que el médico del presidente quiso mostrarle tres camas a la capitana Gómez.'] },
  maskin: { namn: 'La lancha a vapor Copihue', plats: 'hamn', iForra: true, ja: 'Gå ner i maskinrummet ›', nej: 'Låt Tomás försöka själv',
    avbojt: ['Tomás baja solo, con el libro bajo el brazo. Se oyen golpes un buen rato. Al final sale un soplido de la chimenea, y el presidente aplaude desde el muelle, tranquilo, como en el teatro.'],
    minne: ['Valparaíso, abril de 1864. Usted recuerda la lancha a vapor Copihue, y al ahijado que había leído un libro sobre máquinas de vapor. Uno.'] },
  tork: { namn: 'Torkställningen', plats: 'strand', iForra: true, ja: 'Bygg en torkställning på stranden ›', nej: 'Låt Gómez bygga den',
    avbojt: ['Gómez arma el tendedero ella sola. Le lleva lo mismo que al presidente encender un cigarro, y después la casaca cuelga al viento, goteando.',
      'G: – Se efter hur den står. Nästa gång är det du som bygger.'],
    minne: ['Valparaíso, abril de 1864. Usted recuerda la playa, la madera que trae el mar y una casaca empapada que tenía que estar seca antes de la noche.'] },
  order: { namn: 'Rådgivaren', plats: 'hamn', blad: true, text: C.ORDER.intro.slice(0, 2), ja: 'Slå dig ner vid brunnen ›', nej: 'Be om ursäkt: trumpeterna väntar inte',
    minne: ['Valparaíso, abril de 1864. Usted recuerda la mañana después de la taberna, y lo que el secretario del presidente tenía para decir sobre las órdenes.'] },
  slag: { namn: 'Fältövningen', plats: 'falt', iForra: true, ja: 'Ta befälet över de blå ›', nej: 'Låt översten föra de blå',
    avbojt: 'P: – Översten förde de blå själv. Han tog kullen till slut, framifrån, på tredje försöket. Jag säger ingenting. Han är gift med min kusin.',
    minne: ['Valparaíso, abril de 1864. Usted recuerda el llano de Playa Ancha: los azules, los rojos y una loma con una bandera encima.'] },
  vakten: { namn: 'Bloom contra Mardones', plats: 'falt', text: C.VAKTEN.angen.text.slice(0, 2), ja: 'Låt Bloom ställa upp ›', nej: 'Säg nej åt Bloom',
    minne: ['Valparaíso, abril de 1864. Usted recuerda el pasto de Playa Ancha y al guardaespaldas del presidente, que no perdía una lucha desde los quince años.'] },
  sjo: { namn: 'Bomullssäckarna', plats: 'bukt', iForra: true, ja: 'Gå ombord på Maipú ›', nej: 'Låt Bloom föra Maipú',
    minne: ['Valparaíso, abril de 1864. Usted recuerda la bahía, el vapor Maipú y los sacos de algodón cuyas manchas contaban los cadetes.'] }
};
// Källaren har ett efterord: presidenten tar emot flaskan, eller blir utan
C.BJUD.kallare.efter = function (res) { var k = res.kallare, E = C.KALLARE.efter; return !k || !k.flaska ? E.ingen : k.hjalp ? E.hjalp : k.fel ? E.fel : E.bra; };
C.MINNE = { rubrik: 'Ett minne från Chile', knapp: 'Volver a la guerra ›' };

// Avskedet räknar upp det man faktiskt gjorde. Har man gjort de fyra gamla övningarna och inget annat blir
// meningen ordagrant den som stod där förut.
C.HEM2 = {
  gjort: { logn: 'genomskådat en ficktjuv', kallare: 'hittat ut ur min källare', lakare: 'stått vid tre sjuksängar', maskin: 'lagat en maskin', tork: 'byggt något som skulle stå i vinden',
    order: 'skrivit en order', slag: 'anfallit en kulle', vakten: 'sett er sergeant brottas med min livvakt', sjo: 'skjutit bomull på Chiles flotta' },
  inget: 'P: – Ni har talat med en president och tackat nej till allt annat han föreslog. Det är också ett sätt att resa, och det går fortare.',
  rest: 'P: – Det ni inte hann med här kommer ni att tänka på när det väl gäller. Så brukar det vara med goda råd.'
};
C.hemRad = function (gjorda) {
  var l = C.ORDNING.filter(function (id) { return gjorda[id]; }).map(function (id) { return C.HEM2.gjort[id]; });
  if (!l.length) return C.HEM2.inget;
  l.unshift('talat med en president');
  return 'P: – Ni har ' + l.slice(0, -1).join(', ') + ' y ' + l[l.length - 1] + '. Allt på tre dagar.';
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
C.HJALP = C.HJALP.concat(['Övningarna på resan är inbjudningar. Den som vill vidare tackar nej, och får frågan en gång till när det behövs i kriget.']);

// ═════════ Delarna ═════════
// bjud: delen hör till en inbjudan (C.BJUD). Delar utan bjud är resans kärna och spelas alltid.
C.DELAR = [
  { id: 'styrkan', typ: 'saga', namn: 'Tropa de élite', ny: true },
  { id: 'ankomst', typ: 'saga', namn: 'Över bergen, och samtalet med presidenten' },
  { id: 'logn', typ: 'saga', namn: 'Los asesores que eran ladrones', ny: true, bjud: 'logn' },
  { id: 'trappan', typ: 'saga', namn: 'Myntvalven', ny: true, bjud: 'kallare' },
  { id: 'kallare', typ: 'ovning', namn: 'El sótano de La Moneda', ny: true, bjud: 'kallare' },
  { id: 'salen', typ: 'saga', namn: 'Sjukhuset San Juan de Dios', ny: true, bjud: 'lakare' },
  { id: 'lakare', typ: 'ovning', namn: 'Tre sängar', ny: true, bjud: 'lakare' },
  { id: 'slupen', typ: 'saga', namn: 'Tåget till Valparaíso' },
  { id: 'maskin', typ: 'ovning', namn: 'La lancha a vapor Copihue', bjud: 'maskin' },
  { id: 'stranden', typ: 'saga', namn: 'Stranden' },
  { id: 'tork', typ: 'ovning', namn: 'Torkställningen', bjud: 'tork' },
  { id: 'krogen', typ: 'saga', namn: 'Krogen i gränden' },
  { id: 'order', typ: 'ovning', namn: 'Rådgivaren', bjud: 'order' },
  { id: 'faltet', typ: 'saga', namn: 'Playa Ancha' },
  { id: 'slag', typ: 'ovning', namn: 'Fältövningen', bjud: 'slag' },
  { id: 'mardones', typ: 'saga', namn: 'Presidentens vakt', ny: true, bjud: 'vakten' },
  { id: 'vakten', typ: 'ovning', namn: 'Bloom contra Mardones', ny: true, bjud: 'vakten' },
  { id: 'bukten', typ: 'saga', namn: 'Bukten' },
  { id: 'sjo', typ: 'ovning', namn: 'Bomullssäckarna', bjud: 'sjo' },
  { id: 'hem', typ: 'saga', namn: 'Avskedet och vägen hem' }
];
// Inbjudningarna i den ordning de kommer på resan
C.ORDNING = C.DELAR.filter(function (d) { return d.bjud; }).map(function (d) { return d.bjud; }).filter(function (g, i, l) { return l.indexOf(g) === i; });

if (typeof module !== 'undefined' && module.exports) module.exports = FT;
})(typeof window !== 'undefined' ? window : globalThis);
