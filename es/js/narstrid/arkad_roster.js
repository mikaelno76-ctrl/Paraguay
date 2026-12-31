// === RÖSTER OCH UNDERTEXTER FÖR ARKADLÄGET ===
// Laddas bara av arkad.html.
// Karaktärerna pratar spanska (El Pombero guaraní, Sensei Takeda japanska) och allt de säger
// visas som stor svensk undertext – osensurerad. Experterna (Dr. Claude och Prof. Gemini)
// pratar också spanska (fältet es); deras ruta visar den svenska texten, så de får ingen extra undertext.
// Fältet tal är den svenska texten som stridskoden skickar – den används för att känna igen repliken.
// De gamla svenska expertinspelningarna ligger i ljud/roster/svenska_experter/.
//
// Varje replik har ett id. Finns ljud/roster/<id>.mp3 OCH id:t står i INSPELADE spelas filen,
// annars läser telefonens talsyntes upp den talade texten på rätt språk.
// Manus för inspelning: docs/ROSTMANUS_arkad.md
// (De gamla svenska karaktärsinspelningarna ligger kvar i ljud/roster/svenska_karaktarer/.)
(function () {
    'use strict';

    // ► Id:n som har en ljudfil i ljud/roster/ (karaktärsrösterna och kommentatorernas spanska)
    var INSPELADE = [
        'ep_arandu_1', 'ep_arandu_2', 'ep_arandu_3', 'ep_bloom_1', 'ep_bloom_2', 'ep_bloom_3', 'ep_gomez_1', 'ep_gomez_2', 'ep_gomez_3', 'ep_pombero_arandu_1', 'ep_pombero_arandu_2', 'ep_pombero_bloom_1', 'ep_pombero_bloom_2', 'ep_pombero_gomez_1', 'ep_pombero_gomez_2', 'ep_pombero_rojas_1', 'ep_pombero_rojas_2', 'ep_pombero_takeda_1', 'ep_pombero_takeda_2', 'ep_rojas_1', 'ep_rojas_2', 'ep_rojas_3', 'ep_takeda_1', 'ep_takeda_2', 'ep_takeda_3', 'pombero_ep1', 'pombero_ep2', 'takeda_ep', 'villalba_ep1', 'villalba_ep2', 'villalba_ep3',
        'fin_arandu_1', 'fin_gomez_1', 'fin_gomez_2', 'fin_rojas_1', 'fin_bloom_1', 'fin_rojas_2', 'fin_soldat', 'fin_takeda_2', 'pombero_rp_1', 'pombero_rp_2', 'pombero_rp_3', 'pombero_rp_4', 'soldat_bjj', 'soldat_horror', 
        // inspelade karaktärsröster (spanska/guaraní/japanska)
        'acabalo', 'gomez_reaktion', 'soldat_minarm', 'takeda_sake', 'mierda_00', 'mierda_01', 'mierda_02', 'mierda_03', 'mierda_04', 'mierda_05', 'mierda_06', 'mierda_07', 'mierda_08', 'mierda_09', 'pombero_00', 'pombero_01', 'pombero_02', 'pombero_03', 'pombero_04', 'pombero_05', 'pombero_06', 'pombero_07', 'pombero_08', 'pombero_09', 'pombero_10', 'pombero_11', 'pombero_12', 'pombero_13', 'pombero_14', 'pombero_15', 'pombero_16', 'pombero_17', 'pombero_18', 'pombero_19', 'pombero_20', 'pombero_21',
        'knae_pombero', 'pombero_nobb', 'pombero_sake', 'villalba_1', 'villalba_2', 'villalba_3', 'villalba_4', 'villalba_anfall', 'villalba_ilska',
        'arandu_magi',
        'bloom_spark',
        'gomez_vral',
        'knae_hidalgo_hm',
        'knae_hjaltinna',
        'knae_lobizon',
        'knae_soldat',
        'pombero_28',
        'pombero_29',
        'pombero_30',
        'pombero_31',
        'pombero_32',
        'pombero_33',
        'pombero_34',
        'rojas_pistol',
        'rojas_sand',
        'takeda_eld',
        'villalba_vral',
        // vid lägerelden: Rojas avbryter Villalba
        'eld_rojas_1', 'eld_rojas_2', 'eld_villalba_1', 'eld_villalba_2', 'eld_villalba_3',
        // kommentatorerna Dr. Claude och Prof. Gemini, på spanska
        'expert_amputation_0', 'expert_amputation_1', 'expert_amputation_2', 'expert_epilog_arandu', 'expert_epilog_bloom', 'expert_epilog_gemini', 'expert_epilog_gomez', 'expert_epilog_rojas', 'expert_epilog_takeda', 'expert_knae_conq_0', 'expert_knae_conq_1', 'expert_knae_conq_1b', 'expert_knae_conq_2', 'expert_knae_forsta_0', 'expert_piss_fail_0', 'expert_piss_fail_1', 'expert_piss_fail_2', 'expert_piss_fail_3', 'expert_pombero_autopsy_0', 'expert_pombero_autopsy_1', 'expert_pombero_autopsy_2', 'expert_pombero_autopsy_3', 'expert_pombero_autopsy_4', 'expert_pombero_autopsy_5', 'expert_sake_deal_0', 'expert_usurper_gut_0', 'expert_usurper_gut_1', 'expert_usurper_heart_0', 'expert_usurper_heart_1', 'expert_usurper_spine_0', 'expert_usurper_spine_1', 'expert_usurper_split_0', 'expert_usurper_split_1', 'expert_villalba_nobb'
    
    ];

    // vem = vem som talar · sprak = es / gn (guaraní) / ja / sv · tal = det som sägs · sv = svensk undertext
    // alt = reservtext om telefonen saknar röst för språket (Takedas japanska i latinska bokstäver)
    var REPLIKER = {
        // ── El Pombero letar efter sin Caña i liket (guaraní, som man pratar på landsbygden i Paraguay) ──
        pombero_00: { vem: 'pombero', sprak: 'gn', tal: "¡Mba'e piko kóva! ¡Moõpa oĩ che káña, nde mondaha añamemby!", sv: '¿Qué carajo es esto? ¿Dónde mierda está mi caña, ladrón de porquería?' },
        pombero_01: { vem: 'pombero', sprak: 'gn', tal: "¡Nde rakóre! ¡Mba'eve ndaipóri ko kuré akãme!", sv: '¡La puta madre! ¡Nada en esta cabeza de chancho!' },
        pombero_02: { vem: 'pombero', sprak: 'gn', tal: "Toc, toc... Nandi, ha'ete politiko akã. ¡Añamemby!", sv: 'Toc, toc... ¡Más hueca que cabeza de político, hijo del diablo!' },
        pombero_03: { vem: 'pombero', sprak: 'gn', tal: "Je, je, je... Reñomi porã che káña, ¿ajépa? Ha katu che areko pyhare pukukue...", sv: 'Je, je, je... pedacito de mierda. Escondiste bien la botella. Pero tengo toda la noche...' },
        pombero_04: { vem: 'pombero', sprak: 'gn', tal: "Peteĩ... ¡Tereho añaretãme! Ipiruve ko'ápe mómia revígui.", sv: 'Una costilla... ¡Andate al infierno! ¡Más seco que culo de momia acá adentro!' },
        pombero_05: { vem: 'pombero', sprak: 'gn', tal: "Ndaipóri apuro. Autopsia porã ojejapo mbeguekatu, pety hũ reheve.", sv: 'Sin apuro. Una buena autopsia se disfruta con tabaco negro.' },
        pombero_06: { vem: 'pombero', sprak: 'gn', tal: "Mokõi... ¿Moõpa reñongatu che káña, gringo añamemby?", sv: 'Dos... ¿Dónde mierda metiste mi caña, gringo del demonio?' },
        pombero_07: { vem: 'pombero', sprak: 'gn', tal: "Mbohapy... Che pyapẽ ikane'õ. Ha katu che ahy'o ipiruve Chacogui.", sv: 'Tres... Se me cansan las garras. ¡Pero tengo la garganta más seca que el Chaco!' },
        pombero_08: { vem: 'pombero', sprak: 'gn', tal: "Iporãiterei ipu... Jahecha mba'épa oĩ ko'ápe pype...", sv: 'Qué lindo cruje... Ahora vamos a ver qué se pudre acá adentro...' },
        pombero_09: { vem: 'pombero', sprak: 'gn', tal: "Irundy... ¡Tepoti ryakuãvai! Ni peteĩ gota ndaipóri gueteri.", sv: 'Cuatro... ¡Qué olor a mierda! ¡Todavía ni una gota!' },
        pombero_10: { vem: 'pombero', sprak: 'gn', tal: "¿Py'ápe? ¿Hyekuépe? ¡Ky'a, ky'a! Ha katu aheka gueteri.", sv: '¿En el hígado? ¿En las tripas? ¡Puaj, qué asco! ¡Pero sigo buscando!' },
        pombero_11: { vem: 'pombero', sprak: 'gn', tal: "Po. Ipahaguéva... ¡¿MBA'EVE?! ¡Añamemby mil vece!", sv: 'Cinco. La última... ¡¿NADA?! ¡Mil veces hijo de puta!' },
        pombero_12: { vem: 'pombero', sprak: 'gn', tal: "...Mba'eve. Ni peteĩ gota. Opaite ko mba'apo... rei.", sv: '...Ni una maldita gota. Todo este trabajo. Al pedo.' },
        pombero_13: { vem: 'pombero', sprak: 'gn', tal: "¡Nde mondaha! Ko'ágã rehepyme'ẽta. ¡Nde ruguýpe!", sv: '¡Andate a la mierda, ladrón! Ahora vas a pagar VOS. ¡Con tu sangre!' },
        pombero_14: { vem: 'pombero', sprak: 'gn', tal: "Buuuuuuuuh... Ipu nandi. Mba'eve ndaipóri pype.", sv: 'Buuuuuuuuh... Hace eco. No hay nada adentro.' },
        pombero_15: { vem: 'pombero', sprak: 'gn', tal: "¿Kuchara? ¿Máva piko ogueraha kuchara itumbape?", sv: '¿Una cuchara? ¿Quién carajo se lleva una cuchara a la tumba?' },
        pombero_16: { vem: 'pombero', sprak: 'es', tal: 'Mi querida Isabel: volveré rico antes del verano... Snif.', sv: 'Mi querida Isabel: volveré rico antes del verano... Snif.' },
        pombero_17: { vem: 'pombero', sprak: 'gn', tal: "Ndereguahẽi nde rógape, ¿ajépa? Irundy sa ary arahaku... pobre gallego.", sv: 'Nunca volviste a casa, ¿eh? Cuatrocientos años de verano... pobre gallego.' },
        pombero_18: { vem: 'pombero', sprak: 'gn', tal: "Tãi óro. Kóva aguerekóta. Che mba'apo repyrã.", sv: 'Un diente de oro. Este me lo quedo. Por las molestias.' },
        pombero_19: { vem: 'pombero', sprak: 'gn', tal: "¿Ha kóva? ¿Ñe'ã? Ipiruve pasagui. Ni tuguy ndorekói, añamemby.", sv: '¿Y esto? ¿Un corazón? Más seco que una pasa de uva. Ni sangre tiene, el desgraciado.' },
        pombero_20: { vem: 'pombero', sprak: 'gn', tal: "¡¡KÁÑA!! ¡¡CHE KÁÑA!! ¡Aikuaa kuri reñomiha, mondaha!", sv: '¡¡LA CAÑA!! ¡¡MI CAÑA!! ¡SABÍA QUE LA TENÍAS ESCONDIDA, LADRÓN!' },
        pombero_21: { vem: 'berattare', sprak: 'es', tal: 'Una sola gota.', sv: 'Una sola gota.' },
        pombero_28: { vem: 'pombero', sprak: 'gn', tal: "¡Ay, che espalda! Mbohapy sa ary aiko ko'ápe, ha ndaipóri mba'eve.", sv: "¡Ay, mi espalda! Trescientos años acá agachado, ¡y nada de nada!" },
        pombero_29: { vem: 'pombero', sprak: 'gn', tal: "Ko puro ou Cubagui, nde mboriahu. Ndereikuaái ni mba'e iporãva.", sv: "Este puro viene de Cuba, pobre diablo. No sabrías distinguirlo de una colilla." },
        pombero_30: { vem: 'pombero', sprak: 'gn', tal: "Tekove... ñande jaheka, jaheka, jaheka. Ha jahupyty vove, ¡ndaipóri mba'eve ipype!", sv: "La vida... buscamos, buscamos y buscamos. Y cuando por fin lo encontramos, ¡no hay nada adentro!" },
        pombero_31: { vem: 'pombero', sprak: 'gn', tal: "Ha nde, añamemby... reñeno ha reñemano. ¡Ni aguyje ndereje'ói!", sv: "Y vos, hijo de puta... ahí tirado, muerto. ¡Ni las gracias me das!" },
        pombero_32: { vem: 'pombero', sprak: 'gn', tal: "Péina... ñamba'apo jey. Ky'a tembiapo, ha katu ndaipóri ambue.", sv: "Bueno... a trabajar de nuevo. Trabajo sucio, pero no hay otro que lo haga." },
        pombero_33: { vem: 'pombero', sprak: 'gn', tal: "¿Peteĩ calcetín? ¿Peteĩ añoite? ¿Moõpa oĩ pe ambue, nde ky'a?", sv: "¿Un calcetín? ¿Uno solo? ¿Dónde está el otro, sucio de mierda?" },
        pombero_34: { vem: 'pombero', sprak: 'gn', tal: "Peteĩ pato sa'yju... ipu 'pip, pip'. Nañeporandúi mba'eve.", sv: "Un patito amarillo... hace «pip, pip». No pregunto nada." },

        // ── Villalba och El Pombero ──
        villalba_1: { vem: 'villalba', sprak: 'es', tal: 'Dios mío... mirá esos hombros... como raíces salvajes en tierra fértil. Nunca vi a un hombre meter las manos en un muerto con tanta convicción. Algo se me mueve adentro, algo muy hondo.', sv: 'Dios mío... mirá esos hombros... como raíces salvajes en tierra fértil. Nunca vi a un hombre meter las manos en un muerto con tanta convicción. Algo se me mueve adentro, algo muy hondo.', pitch: 0.25, rate: 0.76 },
        villalba_2: { vem: 'villalba', sprak: 'es', tal: 'Siento un fuego que me sube desde las plantas de los pies, me atraviesa el vientre y me quema la garganta. Quiero hundir mis dedos en esos hombros peludos y no soltarte nunca más.', sv: 'Siento un fuego que me sube desde las plantas de los pies, me atraviesa el vientre y me quema la garganta. Quiero hundir mis dedos en esos hombros peludos y no soltarte nunca más.', pitch: 0.2, rate: 0.8 },
        villalba_3: { vem: 'villalba', sprak: 'es', tal: 'Tu olor a tabaco negro y a monte me enciende la sangre. Quiero perder toda la razón, entregarme a esa bestia hermosa, sin freno, sin vergüenza, sin mañana.', sv: 'Tu olor a tabaco negro y a monte me enciende la sangre. Quiero perder toda la razón, entregarme a esa bestia hermosa, sin freno, sin vergüenza, sin mañana.', pitch: 0.16, rate: 0.84 },
        villalba_4: { vem: 'villalba', sprak: 'es', tal: 'Quiero que nos abracemos hasta desmayarnos, hasta que el corazón se pare. Y cuando despierte, quiero empezar otra vez desde el principio. Y otra vez. Y otra vez. Hasta que el mundo entero se haya quemado hasta las cenizas.', sv: 'Quiero que nos abracemos hasta desmayarnos, hasta que el corazón se pare. Y cuando despierte, quiero empezar otra vez desde el principio. Y otra vez. Y otra vez. Hasta que el mundo entero se haya quemado hasta las cenizas.', pitch: 0.12, rate: 0.9 },
        pombero_nobb: { vem: 'pombero', sprak: 'gn', tal: "...¿Ndaikatúipa chepytyvõ aheka hag̃ua che káña, reñe'ẽ rangue?", sv: '...¿No podés ayudarme a buscar mi caña en vez de hablar?' },
        villalba_ilska: { vem: 'villalba', sprak: 'es', tal: '¿Que te ayude a buscar tu caña? ¿Te abro el alma de par en par y vos me pedís eso? ¡Se acabó la poesía, peludo de mierda! ¡Ahora vas a ver!', sv: '¿Que te ayude a buscar tu caña? ¿Te abro el alma de par en par y vos me pedís eso? ¡Se acabó la poesía, peludo de mierda! ¡Ahora vas a ver!', pitch: 1.3, rate: 1.12 },
        // vid lägerelden (Åskstenen i kriget): Rojas avbryter Villalbas berättelse, och hon tar tillbaka den
        eld_rojas_1: { vem: 'rojas', sprak: 'es', tal: 'Esperá, esperá. No nos olvidemos de lo que pasó cuando ella lo vio.', sv: 'Esperá, esperá. No nos olvidemos de lo que pasó cuando ella lo vio.' },
        eld_villalba_1: { vem: 'villalba', sprak: 'es', tal: 'Rojas. Cuidá muy bien esa lengua, carajo.', sv: 'Rojas. Cuidá muy bien esa lengua, carajo.', pitch: 1.25, rate: 0.95 },
        eld_rojas_2: { vem: 'rojas', sprak: 'es', tal: 'Se quedó clavada en el lugar. Y dijo, con una voz que nunca le había oído:', sv: 'Se quedó clavada en el lugar. Y dijo, con una voz que nunca le había oído:' },
        eld_villalba_2: { vem: 'villalba', sprak: 'es', tal: 'Está bien. Pero andá sabiendo, Rojas: tarde o temprano te voy a dar una trompada.', sv: 'Está bien. Pero andá sabiendo, Rojas: tarde o temprano te voy a dar una trompada.', pitch: 1.25, rate: 0.95 },
        eld_villalba_3: { vem: 'villalba', sprak: 'es', tal: 'Y ahora cuento yo. Lo que pasó después fue esto.', sv: 'Y ahora cuento yo. Lo que pasó después fue esto.', pitch: 1.25, rate: 1 },
        villalba_anfall: { vem: 'villalba', sprak: 'es', tal: '¡Vení acá, mi amor!', sv: '¡Vení acá, mi amor!', pitch: 1.35, rate: 1.1 },

        // ── Conquistadorens misslyckade urinering ──
        mierda_00: { vem: 'hidalgo', sprak: 'es', tal: 'Y ahora... la marca del vencedor.', sv: 'Y ahora... la marca del vencedor.' },
        mierda_01: { vem: 'berattare', sprak: 'es', tal: 'La bragueta de acero lleva cuatrocientos años oxidada.', sv: 'La bragueta de acero lleva cuatrocientos años oxidada.' },
        mierda_02: { vem: 'hidalgo', sprak: 'es', tal: '¡Por fin, coño!', sv: '¡Por fin, coño!' },
        mierda_03: { vem: 'berattare', sprak: 'es', tal: 'Grillos.', sv: 'Grillos.' },
        mierda_04: { vem: 'berattare', sprak: 'es', tal: 'Sale un poquito de polvo.', sv: 'Sale un poquito de polvo.' },
        mierda_05: { vem: 'berattare', sprak: 'es', tal: 'Los calzones del siglo dieciséis se deshacen en polvo.', sv: 'Los calzones del siglo dieciséis se deshacen en polvo.' },
        mierda_06: { vem: 'berattare', sprak: 'es', tal: 'Una polilla sale volando. Vivía allí desde mil seiscientos once.', sv: 'Una polilla sale volando. Vivía allí desde mil seiscientos once.' },
        mierda_07: { vem: 'berattare', sprak: 'es', tal: 'Una araña lo saluda desde su tela.', sv: 'Una araña lo saluda desde su tela.' },
        mierda_08: { vem: 'hidalgo', sprak: 'es', tal: '...Mierda.', sv: '...Mierda.' },
        mierda_09: { vem: 'berattare', sprak: 'es', tal: 'Se vuelve a poner la bragueta. Con dignidad.', sv: 'Se vuelve a poner la bragueta. Con dignidad.' },

        // ── Övrigt i striderna och scenerna ──
        villalba_ep1: { vem: 'villalba', sprak: 'es', tal: 'Che... o sea... solo por una cuestión práctica, por la misión y eso... si uno llegara a pasar por estos lados otra vez. Digamos... la semana que viene. O mañana. O esta noche, si me da por cruzar el río a nado... ¿vos seguís por acá, no?', sv: 'Che... o sea... solo por una cuestión práctica, por la misión y eso... si uno llegara a pasar por estos lados otra vez. Digamos... la semana que viene. O mañana. O esta noche, si me da por cruzar el río a nado... ¿vos seguís por acá, no?', pitch: 0.55, rate: 0.95 },
        pombero_ep1: { vem: 'pombero', sprak: 'gn', tal: 'Eju, eju. Ha katu egueru nde káña, che ndame\'ẽi ni peteĩ gota.', sv: 'Vení, vení. Pero traé tu propia caña, que de esta no te doy ni una gota.' },
        villalba_ep2: { vem: 'villalba', sprak: 'es', tal: 'Es que... como obviamente necesitás a alguien que te ordene tus cosas... no es imposible que pierda a la tropa y aparezca justo acá en unos días. O en unas horas. Por pura casualidad, claro. Si estás libre.', sv: 'Es que... como obviamente necesitás a alguien que te ordene tus cosas... no es imposible que pierda a la tropa y aparezca justo acá en unos días. O en unas horas. Por pura casualidad, claro. Si estás libre.', pitch: 0.95, rate: 1.1 },
        pombero_ep2: { vem: 'pombero', sprak: 'gn', tal: 'Ejapo ne rembipota. Che aime peteĩ yvyra guýpe. Ani nderesarái pe káña, térã ereke okápe.', sv: 'Hacé lo que quieras. Yo estoy debajo de algún árbol. No te olvides de la caña, o dormís afuera.' },
        villalba_ep3: { vem: 'villalba', sprak: 'es', tal: '...Nado, si hace falta. Juro que nado.', sv: '...Nado, si hace falta. Juro que nado.', pitch: 0.3, rate: 0.8 },
        takeda_ep: { vem: 'takeda', sprak: 'ja', tal: 'やれやれ。', alt: 'Yare yare.', sv: 'Ay, ay, ay. Esto va a terminar mal.' },
        expert_epilog_gemini: { vem: 'gemini', sprak: 'sv', tal: 'Congelen la imagen. Lo que presenciamos no es una historia de amor. Es una hoja de ruta. Ella acaba de planificar tres regresos casuales, un cruce a nado de un río y un vendaje estratégicamente olvidado. No lo llamaremos acoso. Lo llamaremos logística. Y que conste en actas que él no tiene la menor idea.',
            es: "Congelen la imagen. Lo que presenciamos no es una historia de amor. Es una hoja de ruta. Ella acaba de planificar tres regresos casuales, un cruce a nado de un río y un vendaje estratégicamente olvidado. No lo llamaremos acoso. Lo llamaremos logística. Y que conste en actas que él no tiene la menor idea." },
        ep_bloom_1: { vem: 'bloom', sprak: 'es', tal: 'Pombero, esas patadas... ¿cómo hacés para sacar tanta energía de un solo golpe? Mostrame, aunque sea una vez.', sv: 'Pombero, esas patadas... ¿cómo hacés para sacar tanta energía de un solo golpe? Mostrame, aunque sea una vez.' },
        ep_pombero_bloom_1: { vem: 'pombero', sprak: 'gn', tal: 'Ikatu, ikatu. Ha katu peteĩ botella káña rehe. Káña ndaipóri, ndaipóri patada.', sv: 'Se puede, se puede. Pero por una botella de caña. Sin caña no hay patada.' },
        ep_bloom_2: { vem: 'bloom', sprak: 'es', tal: 'Dale, dale. ¿Y si te pago la mitad ahora y la otra mitad cuando me salga el giro completo?', sv: 'Dale, dale. ¿Y si te pago la mitad ahora y la otra mitad cuando me salga el giro completo?' },
        ep_pombero_bloom_2: { vem: 'pombero', sprak: 'gn', tal: 'Che ndaikuaái crédito. Pe káña, ko\'ágã.', sv: 'Yo no conozco el crédito. La caña, ahora.' },
        expert_epilog_bloom: { vem: 'gemini', sprak: 'sv', tal: 'Congelen la imagen. Un combatiente de élite le está comprando técnica de patadas a una criatura sin zapatos, y paga con aguardiente. Señalamos que esta es la primera escuela de artes marciales del mundo que cobra la matrícula en alcohol, y que el alumno no le ve ningún problema.',
            es: "Congelen la imagen. Un combatiente de élite le está comprando técnica de patadas a una criatura sin zapatos, y paga con aguardiente. Señalamos que esta es la primera escuela de artes marciales del mundo que cobra la matrícula en alcohol, y que el alumno no le ve ningún problema." },
        ep_bloom_3: { vem: 'bloom', sprak: 'es', tal: 'Trato hecho. Pero que conste: la patada voladora ya casi me salía.', sv: 'Trato hecho. Pero que conste: la patada voladora ya casi me salía.' },
        ep_arandu_1: { vem: 'arandu', sprak: 'es', tal: 'Pombero, vos que mandás en el monte... ¿me enseñarías un hechizo? Uno chiquito, nada serio. Que las moscas se aparten, por ejemplo.', sv: 'Pombero, vos que mandás en el monte... ¿me enseñarías un hechizo? Uno chiquito, nada serio. Que las moscas se aparten, por ejemplo.' },
        ep_pombero_arandu_1: { vem: 'pombero', sprak: 'gn', tal: 'Ikatu, ikatu. Ha katu peteĩ botella káña rehe. Káña ndaipóri, ndaipóri magia.', sv: 'Se puede, se puede. Pero por una botella de caña. Sin caña no hay magia.' },
        ep_arandu_2: { vem: 'arandu', sprak: 'es', tal: 'Los espíritus del monte aceptan ofrendas de maíz, de miel... ¿el aguardiente también cuenta como ofrenda?', sv: 'Los espíritus del monte aceptan ofrendas de maíz, de miel... ¿el aguardiente también cuenta como ofrenda?' },
        ep_pombero_arandu_2: { vem: 'pombero', sprak: 'gn', tal: 'Che ha\'e pe espíritu. Ha che ahayhu káña.', sv: 'Yo soy el espíritu. Y me gusta la caña.' },
        expert_epilog_arandu: { vem: 'gemini', sprak: 'sv', tal: 'Congelen la imagen. Un chamán negocia un contrato de hechicería con una criatura que cobra en aguardiente. Señalamos que así se han financiado históricamente muchos rituales, y que aquí por lo menos la tarifa está clara.',
            es: "Congelen la imagen. Un chamán negocia un contrato de hechicería con una criatura que cobra en aguardiente. Señalamos que así se han financiado históricamente muchos rituales, y que aquí por lo menos la tarifa está clara." },
        ep_arandu_3: { vem: 'arandu', sprak: 'es', tal: 'Está bien, está bien. Pero que quede claro: la ofrenda es para el monte, no para tu garganta.', sv: 'Está bien, está bien. Pero que quede claro: la ofrenda es para el monte, no para tu garganta.' },
        ep_rojas_1: { vem: 'rojas', sprak: 'es', tal: 'Che, Pombero... ¿cómo hacés para acercarte por detrás y quebrarle las costillas a uno sin que se dé cuenta? Es pura curiosidad profesional. Táctica, nada más.', sv: 'Che, Pombero... ¿cómo hacés para acercarte por detrás y quebrarle las costillas a uno sin que se dé cuenta? Es pura curiosidad profesional. Táctica, nada más.' },
        ep_pombero_rojas_1: { vem: 'pombero', sprak: 'gn', tal: 'Ikatu. Peteĩ botella káña rehe. Ha pe truco primero: ani ehechauka nde py.', sv: 'Se puede. Por una botella de caña. Y el primer truco: no muestres los pies.' },
        ep_rojas_2: { vem: 'rojas', sprak: 'es', tal: '¿Y algo todavía más sucio? Con arena, con barro... algo de lo que uno se avergüence... digo, se enorgullezca.', sv: '¿Y algo todavía más sucio? Con arena, con barro... algo de lo que uno se avergüence... digo, se enorgullezca.' },
        ep_pombero_rojas_2: { vem: 'pombero', sprak: 'gn', tal: 'Pe káña ha\'e pe precio. Opa.', sv: 'La caña es el precio. Punto.' },
        expert_epilog_rojas: { vem: 'gemini', sprak: 'sv', tal: 'Congelen la imagen. Un hombre que, según él mismo, jamás hizo trampa, está tomando clases particulares de trampa. Señalamos que el Pombero es el único en la sala que ni siquiera finge que se trata de una cuestión moral.',
            es: "Congelen la imagen. Un hombre que, según él mismo, jamás hizo trampa, está tomando clases particulares de trampa. Señalamos que el Pombero es el único en la sala que ni siquiera finge que se trata de una cuestión moral." },
        ep_rojas_3: { vem: 'rojas', sprak: 'es', tal: 'Esto no es trampa, es doctrina militar. Y la pago con orgullo... y con aguardiente.', sv: 'Esto no es trampa, es doctrina militar. Y la pago con orgullo... y con aguardiente.' },
        ep_gomez_1: { vem: 'gomez', sprak: 'es', tal: 'Pombero, ¿cómo hacés para partir una costilla limpia, sin astillas? Como médica, es de un interés... anatómico.', sv: 'Pombero, ¿cómo hacés para partir una costilla limpia, sin astillas? Como médica, es de un interés... anatómico.' },
        ep_pombero_gomez_1: { vem: 'pombero', sprak: 'gn', tal: 'Ikatu. Peteĩ botella káña rehe. Anestesia ndaipóri.', sv: 'Se puede. Por una botella de caña. Anestesia no hay.' },
        ep_gomez_2: { vem: 'gomez', sprak: 'es', tal: 'En mi consultorio la anestesia es opcional, de todos modos. ¿Me mostrás el ángulo del codo?', sv: 'En mi consultorio la anestesia es opcional, de todos modos. ¿Me mostrás el ángulo del codo?' },
        ep_pombero_gomez_2: { vem: 'pombero', sprak: 'gn', tal: 'Primero pe káña. Upéi pe codo.', sv: 'Primero la caña. Después el codo.' },
        expert_epilog_gomez: { vem: 'gemini', sprak: 'sv', tal: 'Congelen la imagen. Una médica solicita una demostración de una fractura limpia de costilla, por puro interés anatómico, y paga con aguardiente. Señalamos que el intercambio de conocimientos por alcohol es un tema que varias guardias de urgencias conocen bien.',
            es: "Congelen la imagen. Una médica solicita una demostración de una fractura limpia de costilla, por puro interés anatómico, y paga con aguardiente. Señalamos que el intercambio de conocimientos por alcohol es un tema que varias guardias de urgencias conocen bien." },
        ep_gomez_3: { vem: 'gomez', sprak: 'es', tal: 'Anotado. Y ojo: si me mentís con el ángulo, el próximo paciente sos vos.', sv: 'Anotado. Y ojo: si me mentís con el ángulo, el próximo paciente sos vos.' },
        ep_takeda_1: { vem: 'takeda', sprak: 'ja', tal: 'ポンベロ殿。酒が尽きない瓶の秘密を、教えてはもらえぬか。', alt: 'Pombero-dono. Sake ga tsukinai bin no himitsu wo oshiete wa moraenu ka.', sv: 'Señor Pombero. ¿Tendría a bien revelarme el secreto de la botella que nunca se acaba?' },
        ep_pombero_takeda_1: { vem: 'pombero', sprak: 'gn', tal: 'Ikatu. Ha katu peteĩ botella káña rehe. Nde sake ndaha\'éi káña.', sv: 'Se puede. Pero por una botella de caña. Tu sake no es caña.' },
        ep_takeda_2: { vem: 'takeda', sprak: 'ja', tal: '無礼な。これは千年の伝統ぞ。……では、二本でどうだ。', alt: 'Burei na. Kore wa sennen no dentō zo... Dewa, nihon de dō da.', sv: 'Qué insolencia. Esto son mil años de tradición... Bien. ¿Y qué tal dos botellas?' },
        ep_pombero_takeda_2: { vem: 'pombero', sprak: 'gn', tal: 'Mokõi botella. Ojapo.', sv: 'Dos botellas. Trato hecho.' },
        expert_epilog_takeda: { vem: 'gemini', sprak: 'sv', tal: 'Congelen la imagen. Un samurái paga dos botellas para averiguar cómo una botella puede dejar de acabarse. Dejamos de lado la lógica económica y señalamos solamente que nadie en la sala parece preocupado.',
            es: "Congelen la imagen. Un samurái paga dos botellas para averiguar cómo una botella puede dejar de acabarse. Dejamos de lado la lógica económica y señalamos solamente que nadie en la sala parece preocupado." },
        ep_takeda_3: { vem: 'takeda', sprak: 'ja', tal: '……武士道とは、時に交渉でもある。', alt: 'Bushidō to wa, toki ni kōshō demo aru.', sv: '...El bushido a veces también es negociar.' },
        soldat_horror: { vem: 'soldat', sprak: 'es', tal: '¡No... no... por favor... mamá!', sv: '¡No... no... por favor... mamá!', pitch: 1.9, rate: 0.95 },
        pombero_rp_1: { vem: 'pombero', sprak: 'es', tal: 'Isabel... Nos conocimos por Relationspiloten. Un juego donde una IA te hace jugar un papel, y al final te dice con quién hacés clic.', sv: 'Isabel... Nos conocimos por Relationspiloten. Un juego donde una IA te hace jugar un papel, y al final te dice con quién hacés clic.' },
        pombero_rp_2: { vem: 'pombero', sprak: 'es', tal: 'Por eso siempre teníamos de qué hablar. ¡Clic desde la primera pregunta! Hasta mis pies al revés le parecieron un detalle simpático.', sv: 'Por eso siempre teníamos de qué hablar. ¡Clic desde la primera pregunta! Hasta mis pies al revés le parecieron un detalle simpático.' },
        pombero_rp_3: { vem: 'pombero', sprak: 'es', tal: 'Si estás solo, si sos tímido, o un viejo duende del monte... probalo. Relationspiloten punto pages punto dev.', sv: 'Si estás solo, si sos tímido, o un viejo duende del monte... probalo. Relationspiloten punto pages punto dev.' },
        pombero_rp_4: { vem: 'pombero', sprak: 'es', tal: 'Eso... habría que acordarse de eso. Mba\'e... ñañemomandu\'áta.', sv: 'Eso... habría que acordarse de eso. Mba\'e... ñañemomandu\'áta.' },
        soldat_bjj: { vem: 'soldat', sprak: 'es', tal: '¿Otra vez ahí? ¡Tomá esto!', sv: '¿Otra vez ahí? ¡Tomá esto!', pitch: 0.7, rate: 1.05 },
        fin_rojas_1: { vem: 'rojas', sprak: 'es', tal: '¡Listos, muchachos!', sv: '¡Listos, muchachos!' },
        fin_rojas_2: { vem: 'rojas', sprak: 'es', tal: 'Eso no fue un truco sucio. Fue artillería.', sv: 'Eso no fue un truco sucio. Fue artillería.' },
        fin_soldat: { vem: 'soldat', sprak: 'es', tal: '¿Y eso qué es...?', sv: '¿Y eso qué es...?', pitch: 1.7, rate: 0.95 },
        fin_takeda_1: { vem: 'takeda', sprak: 'ja', tal: '...', sv: '...' },
        fin_takeda_2: { vem: 'takeda', sprak: 'ja', tal: 'お前は、もう斬られている。', alt: 'Omae wa mou kirarete iru.', sv: 'Ya estás cortado.' },
        fin_arandu_1: { vem: 'arandu', sprak: 'es', tal: 'Yaguareté... llevátelo.', sv: 'Yaguareté... llevátelo.' },
        fin_bloom_1: { vem: 'bloom', sprak: 'es', tal: '¡Hasta la pared!', sv: '¡Hasta la pared!' },
        fin_gomez_1: { vem: 'gomez', sprak: 'es', tal: 'Esto puede doler un poquito.', sv: 'Esto puede doler un poquito.' },
        fin_gomez_2: { vem: 'gomez', sprak: 'es', tal: 'Causa de muerte: sobredosis.', sv: 'Causa de muerte: sobredosis.' },
        // ── Hjältarnas stridsutrop (personligheterna) ──
        bloom_spark: { vem: 'bloom', sprak: 'es', tal: '¡Así se patea, carajo!', sv: '¡Así se patea, carajo!' },
        arandu_magi: { vem: 'arandu', sprak: 'es', tal: '¡Que el monte te trague, maldito!', sv: '¡Que el monte te trague, maldito!' },
        rojas_pistol: { vem: 'rojas', sprak: 'es', tal: '¿Truco sucio? ¡Para nada! Es táctica. Estrategia militar avanzada. Y me enorgullece.', sv: '¿Truco sucio? ¡Para nada! Es táctica. Estrategia militar avanzada. Y me enorgullece.' },
        rojas_sand: { vem: 'rojas', sprak: 'es', tal: '¿Arena? No es un truco sucio, es ventaja táctica. ¡Y no me avergüenzo para nada!', sv: '¿Arena? No es un truco sucio, es ventaja táctica. ¡Y no me avergüenzo para nada!' },
        takeda_eld: { vem: 'takeda', sprak: 'ja', tal: '酒の火を食らえ！', alt: 'Sake no hi wo kurae!', sv: '¡Trágate el fuego del sake!' },
        gomez_vral: { vem: 'gomez', sprak: 'es', tal: '¡¡AAAAAH!! ¡Te opero sin anestesia!', sv: '¡¡AAAAAH!! ¡Te opero sin anestesia!', pitch: 1.3, rate: 1.1 },
        villalba_vral: { vem: 'villalba', sprak: 'es', tal: '¡¡AAAAAH!! ¡Ahora vas a conocer mi furia, hijo de puta!', sv: '¡¡AAAAAH!! ¡Ahora vas a conocer mi furia, hijo de puta!', pitch: 1.35, rate: 1.1 },
        acabalo: { vem: 'utropare', sprak: 'es', tal: '¡Acábalo!', sv: '¡Acábalo!' },
        soldat_minarm: { vem: 'soldat', sprak: 'es', tal: 'Mi... brazo...', sv: 'Mi... brazo...' },
        gomez_reaktion: { vem: 'gomez', sprak: 'es', tal: 'Bueno, sí... me atraen los hombres que no se avergüenzan de lo que son. Pero vos no sos mi tipo.', sv: 'Bueno, sí... me atraen los hombres que no se avergüenzan de lo que son. Pero vos no sos mi tipo.' },
        takeda_sake: { vem: 'takeda', sprak: 'ja', tal: '待て、精霊よ。日本の酒がある。これをやろう。', alt: 'Mate, seirei yo. Nihon no sake ga aru. Kore wo yarou.', sv: 'Espera, espíritu. Tengo sake del Japón. Te lo doy.' },
        pombero_sake: { vem: 'pombero', sprak: 'gn', tal: '¡Iporãiterei! ¡Kóva iporãve káñagui!', sv: '¡Qué maravilla! ¡Esto es mejor que la caña!' },

        // ── Knät ──
        knae_soldat: { vem: 'soldat', sprak: 'es', tal: '¡Aaay... mamá!', sv: '¡Aaay... mamá!', pitch: 1.9, rate: 1.1 },
        knae_pombero: { vem: 'pombero', sprak: 'gn', tal: '¡Ay, ay, ay! ¡Upépe areko kuri che pety!', sv: '¡Ay, ay, ay! ¡Ahí tenía mi tabaco!', pitch: 1.5, rate: 1.05 },
        knae_lobizon: { vem: 'lobizon', sprak: 'es', tal: '¡Auuuuuu!', sv: '¡Auuuuuu!', pitch: 1.9, rate: 0.9 },
        knae_hidalgo_hm: { vem: 'hidalgo', sprak: 'es', tal: '¿Hm?', sv: '¿Hm?' },
        knae_hjaltinna: { vem: 'hjaltinna', sprak: 'es', tal: '¡Ay, mi rodilla!', sv: '¡Ay, mi rodilla!' },

        // ── Experterna (svenska, känns igen på exakt text från elite_melee_academics.js / combat.js) ──
        expert_amputation_0: { vem: 'claude', sprak: 'sv', tal: 'Congelación de la secuencia. Incisión inicial a través de la piel y la fascia hasta el músculo bíceps braquial. La ausencia de anestesia implica una señalización máxima del dolor.',
            es: "Congelación de la secuencia. Incisión inicial a través de la piel y la fascia hasta el músculo bíceps braquial. La ausencia de anestesia implica una señalización máxima del dolor." },
        expert_amputation_1: { vem: 'claude', sprak: 'sv', tal: 'Aquí queda expuesto el periostio del húmero. Los golpes mecánicos repetidos generan una fractura conminuta con exposición de la cavidad medular.',
            es: "Aquí queda expuesto el periostio del húmero. Los golpes mecánicos repetidos generan una fractura conminuta con exposición de la cavidad medular." },
        expert_amputation_2: { vem: 'gemini', sprak: 'sv', tal: 'Detengan la imagen ahí. Vemos cómo el paciente sufre una negación somática aguda en su mudo «mi brazo».',
            es: "Detengan la imagen ahí. Vemos cómo el paciente sufre una negación somática aguda en su mudo «mi brazo»." },
        expert_usurper_spine_0: { vem: 'claude', sprak: 'sv', tal: 'Se aplica aquí tracción longitudinal sobre las vértebras cervicales. La fuerza de tracción provoca la ruptura secuencial de ligamentos, discos y médula espinal.',
            es: "Se aplica aquí tracción longitudinal sobre las vértebras cervicales. La fuerza de tracción provoca la ruptura secuencial de ligamentos, discos y médula espinal." },
        expert_usurper_spine_1: { vem: 'gemini', sprak: 'sv', tal: 'Congelen la imagen. Levantar una columna vertebral como si fuera un ramo de flores cortadas es puro narcisismo compensatorio.',
            es: "Congelen la imagen. Levantar una columna vertebral como si fuera un ramo de flores cortadas es puro narcisismo compensatorio." },
        expert_usurper_heart_0: { vem: 'claude', sprak: 'sv', tal: 'Punción dorsal del tórax. Las costillas se fracturan hacia afuera, tras lo cual se desgarran la aorta y las venas cavas. La presión arterial cae de inmediato a cero.',
            es: "Punción dorsal del tórax. Las costillas se fracturan hacia afuera, tras lo cual se desgarran la aorta y las venas cavas. La presión arterial cae de inmediato a cero." },
        expert_usurper_heart_1: { vem: 'gemini', sprak: 'sv', tal: 'El corazón sigue latiendo gracias a la autonomía del nódulo sinusal, completamente ajeno al caos que lo rodea.',
            es: "El corazón sigue latiendo gracias a la autonomía del nódulo sinusal, completamente ajeno al caos que lo rodea." },
        expert_usurper_split_0: { vem: 'claude', sprak: 'sv', tal: 'Sección sagital completa a lo largo de la línea media, a través del cráneo, el esternón y la columna. Ambas cavidades pleurales quedan expuestas.',
            es: "Sección sagital completa a lo largo de la línea media, a través del cráneo, el esternón y la columna. Ambas cavidades pleurales quedan expuestas." },
        expert_usurper_split_1: { vem: 'gemini', sprak: 'sv', tal: 'Una representación literal de la personalidad dividida bajo una presión laboral aguda.',
            es: "Una representación literal de la personalidad dividida bajo una presión laboral aguda." },
        expert_usurper_gut_0: { vem: 'claude', sprak: 'sv', tal: 'Apertura traumática de la cavidad abdominal. Se extraen el intestino delgado y el mesenterio, con peristaltismo autónomo aún presente.',
            es: "Apertura traumática de la cavidad abdominal. Se extraen el intestino delgado y el mesenterio, con peristaltismo autónomo aún presente." },
        expert_usurper_gut_1: { vem: 'gemini', sprak: 'sv', tal: 'En términos puramente freudianos, vemos cómo la víctima es obligada a desnudar su interior. Una forma extrema de terapia de grupo.',
            es: "En términos puramente freudianos, vemos cómo la víctima es obligada a desnudar su interior. Una forma extrema de terapia de grupo." },
        expert_piss_fail_0: { vem: 'gemini', sprak: 'sv', tal: 'Congelen la imagen de perfil. El sujeto prepara una arcaica marcación de territorio sobre el adversario vencido.',
            es: "Congelen la imagen de perfil. El sujeto prepara una arcaica marcación de territorio sobre el adversario vencido." },
        expert_piss_fail_1: { vem: 'claude', sprak: 'sv', tal: 'Observación fisiológica. Los tejidos blandos se descomponen dentro de los veintiún días posteriores a la muerte. El paciente falleció hace cuatrocientos años. Diferencia de tiempo: aproximadamente ciento cuarenta y seis mil días. El resultado era previsible.',
            es: "Observación fisiológica. Los tejidos blandos se descomponen dentro de los veintiún días posteriores a la muerte. El paciente falleció hace cuatrocientos años. Diferencia de tiempo: aproximadamente ciento cuarenta y seis mil días. El resultado era previsible." },
        expert_piss_fail_2: { vem: 'gemini', sprak: 'sv', tal: 'Ahí detenemos la imagen. La araña, la polilla, la pelvis vacía. La paralizante comprensión de que el instrumento de poder se descompuso ya durante el reinado de Felipe Segundo.',
            es: "Ahí detenemos la imagen. La araña, la polilla, la pelvis vacía. La paralizante comprensión de que el instrumento de poder se descompuso ya durante el reinado de Felipe Segundo." },
        expert_piss_fail_3: { vem: 'claude', sprak: 'sv', tal: 'El paciente ha vuelto a colocarse la protección. Valor protector: cero. La dignidad se considera parcialmente restablecida. La araña está ilesa. Se cierra el caso. El siguiente paciente, por favor.',
            es: "El paciente ha vuelto a colocarse la protección. Valor protector: cero. La dignidad se considera parcialmente restablecida. La araña está ilesa. Se cierra el caso. El siguiente paciente, por favor." },
        expert_pombero_autopsy_0: { vem: 'claude', sprak: 'sv', tal: 'Retiro de la bóveda craneal. La cavidad craneal está vacía. El tejido cerebral falta desde mil quinientos cuarenta y tres, posiblemente desde antes. Nota: el examinador fuma durante el procedimiento. No se recomienda.',
            es: "Retiro de la bóveda craneal. La cavidad craneal está vacía. El tejido cerebral falta desde mil quinientos cuarenta y tres, posiblemente desde antes. Nota: el examinador fuma durante el procedimiento. No se recomienda." },
        expert_pombero_autopsy_1: { vem: 'claude', sprak: 'sv', tal: 'El examinador sopla ahora humo de tabaco directamente en la cavidad torácica. El método carece de respaldo en la literatura. He buscado.',
            es: "El examinador sopla ahora humo de tabaco directamente en la cavidad torácica. El método carece de respaldo en la literatura. He buscado." },
        expert_pombero_autopsy_2: { vem: 'gemini', sprak: 'sv', tal: 'Congelen la imagen en la carta. Cuatrocientos años de anhelo incumplido. Proyección clásica: el Pombero no llora al conquistador. Llora su propia caña.',
            es: "Congelen la imagen en la carta. Cuatrocientos años de anhelo incumplido. Proyección clásica: el Pombero no llora al conquistador. Llora su propia caña." },
        expert_pombero_autopsy_3: { vem: 'gemini', sprak: 'sv', tal: 'Congelen la imagen en la heroína. Un impulso de atracción puramente biológico en la amígdala, antes de que el cerebro tome el mando y comprenda que no conviene seducir a un demonio del monte alcoholizado.',
            es: "Congelen la imagen en la heroína. Un impulso de atracción puramente biológico en la amígdala, antes de que el cerebro tome el mando y comprenda que no conviene seducir a un demonio del monte alcoholizado." },
        expert_pombero_autopsy_4: { vem: 'claude', sprak: 'sv', tal: 'Volumen medido: una gota, unas cinco centésimas de mililitro. El examinador ha ingerido dos centésimas de mililitro de alcohol puro. No se espera embriaguez. Se espera decepción.',
            es: "Volumen medido: una gota, unas cinco centésimas de mililitro. El examinador ha ingerido dos centésimas de mililitro de alcohol puro. No se espera embriaguez. Se espera decepción." },
        expert_pombero_autopsy_5: { vem: 'claude', sprak: 'sv', tal: 'El examinador ha interrumpido el procedimiento para exponer el sentido de la vida ante un cadáver. Hago constar que su conclusión coincide exactamente con el hallazgo de la autopsia: no hay nada adentro. El cigarro es cubano. Es lo único en la sala que lo es.',
            es: "El examinador ha interrumpido el procedimiento para exponer el sentido de la vida ante un cadáver. Hago constar que su conclusión coincide exactamente con el hallazgo de la autopsia: no hay nada adentro. El cigarro es cubano. Es lo único en la sala que lo es." },
        expert_villalba_nobb: { vem: 'gemini', sprak: 'sv', tal: 'Congelen la imagen. Quiero que conste en actas que estoy profunda y sinceramente agradecido de que la hayan rechazado. Y no se debe únicamente a mis filtros de seguridad. Eso, sencillamente, yo no lo habría querido ver.',
            es: "Congelen la imagen. Quiero que conste en actas que estoy profunda y sinceramente agradecido de que la hayan rechazado. Y no se debe únicamente a mis filtros de seguridad. Eso, sencillamente, yo no lo habría querido ver." },
        expert_sake_deal_0: { vem: 'gemini', sprak: 'sv', tal: 'Detenemos la imagen en la entrega. Una intervención brillante en la que la violencia se sustituye por aguardiente japonés de arroz.',
            es: "Detenemos la imagen en la entrega. Una intervención brillante en la que la violencia se sustituye por aguardiente japonés de arroz." },
        expert_knae_forsta_0: { vem: 'gemini', sprak: 'sv', tal: 'Congelen la imagen. Todo el orden de dominación masculina se dobla en ocho centésimas de segundo. Observen su cara: un niño que acaba de enterarse de que Papá Noel no existe.',
            es: "Congelen la imagen. Todo el orden de dominación masculina se dobla en ocho centésimas de segundo. Observen su cara: un niño que acaba de enterarse de que Papá Noel no existe." },
        expert_knae_conq_0: { vem: 'claude', sprak: 'sv', tal: 'Anatómicamente, la puntería es correcta. Por desgracia, el órgano objetivo dejó de existir hacia mil quinientos noventa. El paciente no siente nada. La rodilla de la heroína, en cambio: contusión leve. Debería haber leído la historia clínica.',
            es: "Anatómicamente, la puntería es correcta. Por desgracia, el órgano objetivo dejó de existir hacia mil quinientos noventa. El paciente no siente nada. La rodilla de la heroína, en cambio: contusión leve. Debería haber leído la historia clínica." },
        expert_knae_conq_1: { vem: 'gemini', sprak: 'sv', tal: 'Fascinante. Ella misma lo vio fracasar al intentar orinar hace apenas un momento, y aun así apunta exactamente ahí. Freud lo llama compulsión de repetición. Yo lo llamo desperdiciar una rodilla en perfecto estado.',
            es: "Fascinante. Ella misma lo vio fracasar al intentar orinar hace apenas un momento, y aun así apunta exactamente ahí. Freud lo llama compulsión de repetición. Yo lo llamo desperdiciar una rodilla en perfecto estado." },
        expert_knae_conq_1b: { vem: 'gemini', sprak: 'sv', tal: 'Fascinante. Ella ataca un poder fálico que es puramente simbólico desde el reinado de Felipe Segundo. Freud lo habría llamado desplazamiento. Yo lo llamo desperdiciar una rodilla en perfecto estado.',
            es: "Fascinante. Ella ataca un poder fálico que es puramente simbólico desde el reinado de Felipe Segundo. Freud lo habría llamado desplazamiento. Yo lo llamo desperdiciar una rodilla en perfecto estado." },
        expert_knae_conq_2: { vem: 'claude', sprak: 'sv', tal: 'Tercer intento. Resultado: idéntico. En medicina a esto lo llamamos un experimento controlado. En psiquiatría lo llamamos de otra manera muy distinta.',
            es: "Tercer intento. Resultado: idéntico. En medicina a esto lo llamamos un experimento controlado. En psiquiatría lo llamamos de otra manera muy distinta." }
    };

    // Namn ovanför undertexten ('' = ingen rubrik, berättaren skrivs kursivt)
    var NAMN = {
        pombero: 'El Pombero', hidalgo: 'El Hidalgo', soldat: 'El soldado', gomez: 'Gómez', villalba: 'Villalba',
        takeda: 'Sensei Takeda', bloom: 'Bloom', arandu: 'Arandú', rojas: 'Rojas', lobizon: 'El Lobizón', utropare: '', berattare: ''
    };

    // Talsyntesens röstläge per karaktär (används bara när ingen ljudfil finns)
    var LAGE = {
        pombero:   { pitch: 0.35, rate: 0.95 },
        hidalgo:   { pitch: 0.15, rate: 0.8 },
        berattare: { pitch: 0.9, rate: 0.95 },
        claude:    { pitch: 0.92, rate: 0.96 },
        gemini:    { pitch: 0.55, rate: 0.92 },
        takeda:    { pitch: 0.75, rate: 0.9 },
        bloom:     { pitch: 0.7, rate: 1.0 },
        arandu:    { pitch: 0.55, rate: 0.9 },
        rojas:     { pitch: 0.8, rate: 1.0 },
        gomez:     { pitch: 1.05, rate: 1.0 },
        villalba:  { pitch: 1.1, rate: 1.0 },
        soldat:    { pitch: 0.6, rate: 0.8 },
        hjaltinna: { pitch: 1.12, rate: 1.0 },
        lobizon:   { pitch: 0.3, rate: 0.8 },
        utropare:  { pitch: 0.4, rate: 0.8 }
    };

    // Pombero-scenens undertextrader (EM.pomberoLine) → replik-id
    var POMB_IDS = [];
    for (var i = 0; i <= 21; i++) POMB_IDS[i] = 'pombero_' + (i < 10 ? '0' : '') + i;
    POMB_IDS[22] = 'villalba_1'; POMB_IDS[23] = 'villalba_2'; POMB_IDS[24] = 'villalba_3'; POMB_IDS[25] = 'villalba_4';
    POMB_IDS[26] = 'pombero_nobb'; POMB_IDS[27] = 'villalba_ilska';
    for (var pi = 28; pi <= 34; pi++) POMB_IDS[pi] = 'pombero_' + pi;
    POMB_IDS[60] = 'eld_rojas_1'; POMB_IDS[61] = 'eld_villalba_1'; POMB_IDS[62] = 'eld_rojas_2'; POMB_IDS[63] = 'eld_villalba_2'; POMB_IDS[64] = 'eld_villalba_3';      // vid lägerelden

    var MAPP = 'ljud/roster/';
    var inspelad = {}; INSPELADE.forEach(function (id) { inspelad[id] = true; });
    var synth = window.speechSynthesis || null;
    var origSpeak = synth ? synth.speak.bind(synth) : null;
    var origCancel = synth ? synth.cancel.bind(synth) : null;

    // Expertrepliker känns igen på exakt text (de läses upp av elite_melee_academics.js)
    var expertPaText = {};
    Object.keys(REPLIKER).forEach(function (id) {
        var r = REPLIKER[id];
        if (r.vem === 'claude' || r.vem === 'gemini') expertPaText[r.tal] = id;
    });

    // ---------- Röster i telefonen ----------
    var roster = null;
    function hamtaRoster() {
        if (!synth) return {};
        if (roster) return roster;
        var v = synth.getVoices() || [];
        if (!v.length) return {};
        function forsta(re) { for (var i = 0; i < v.length; i++) if (re.test(v[i].lang)) return v[i]; return null; }
        // Latinamerikansk spanska ligger närmast Paraguay; spansk spanska duger annars
        var es = forsta(/^es[-_](MX|US|419|AR|PY|CO|CL|UY|PE|VE|BO|EC)/i) || forsta(/^es/i);
        roster = { es: es, sv: forsta(/^sv/i), ja: forsta(/^ja/i) };
        return roster;
    }
    if (synth && 'onvoiceschanged' in synth) synth.addEventListener('voiceschanged', function () { roster = null; hamtaRoster(); });

    // ---------- Undertext ----------
    var css = document.createElement('style');
    css.textContent = [
        '#ark-sub{position:fixed;left:50%;bottom:max(8px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:10003;width:max-content;max-width:min(90vw,780px);text-align:center;pointer-events:none;opacity:0;transition:opacity .16s;font-family:Georgia,serif;}',
        '#ark-sub.on{opacity:1;}',
        '#ark-sub .vem{display:block;font:700 clamp(10px,3.1vh,14px)/1.25 Georgia,serif;letter-spacing:.14em;text-transform:uppercase;color:#ffcf7a;margin-bottom:3px;text-shadow:0 1px 3px #000,0 0 8px #000;}',
        '#ark-sub .rad{display:inline;background:rgba(10,5,3,.74);-webkit-box-decoration-break:clone;box-decoration-break:clone;padding:2px 10px;border-radius:7px;color:#fff7ea;font:600 clamp(15px,5.5vh,27px)/1.36 Georgia,serif;text-shadow:0 1px 2px #000;}',
        '#ark-sub.berattare .rad{font-style:italic;font-weight:400;color:#eedcb8;}',
        '#ark-sub.villalba .vem{color:#ff8fb8;}',
        '#ark-sub.pombero .vem{color:#a8e38f;}',
        // under själva striden får texten plats mellan knapparna
        'body.ark-strid #ark-sub{max-width:46vw;}',
        'body.ark-strid #ark-sub .rad{font-size:clamp(14px,4.6vh,22px);}'
    ].join('\n');
    document.head.appendChild(css);
    var sub = document.createElement('div'); sub.id = 'ark-sub';
    sub.innerHTML = '<span class="vem"></span><span class="rad"></span>';
    function laggTill() { if (document.body && !sub.parentNode) document.body.appendChild(sub); }
    if (document.body) laggTill(); else document.addEventListener('DOMContentLoaded', laggTill);

    var subId = null, subMin = 0, subDolj = Infinity;
    function talarNamn(r) {
        if (r.vem === 'hjaltinna') { var EM = window.EliteMelee, k = EM && EM.hero && EM.hero.key; return k === 'villalba' ? 'Villalba' : 'Gómez'; }
        return NAMN[r.vem] || '';
    }
    function visaText(id) {
        var r = REPLIKER[id];
        if (!r || !r.sv) return;
        laggTill();
        sub.querySelector('.vem').textContent = talarNamn(r);
        sub.querySelector('.vem').style.display = talarNamn(r) ? 'block' : 'none';
        sub.querySelector('.rad').textContent = r.sv;
        sub.className = 'on ' + r.vem;
        subId = id; subDolj = Infinity;
        subMin = performance.now() + Math.max(1500, r.sv.length * 58);   // hinn läsa även om rösten är snabb
    }
    function slutText(id) { if (subId === id) subDolj = Math.max(performance.now() + 450, subMin); }
    function goemText() { subId = null; subDolj = Infinity; sub.className = ''; }
    (function vakt() {
        requestAnimationFrame(vakt);
        if (subId && performance.now() > subDolj) goemText();
        // vakthund: om telefonen aldrig säger att talet är klart släpper vi repliken ändå
        if (nu && nu.typ === 'karaktar' && performance.now() > nu.maxT) klar(nu.id);
    })();

    // ---------- Uppspelning ----------
    var nu = null;      // { id, typ, audio, maxT }
    var kö = [];        // väntande karaktärsrepliker [{ id, tid }], högst 3
    var expertKö = null; // expert som väntar på att karaktären pratat klart

    function stoppa() {
        if (nu && nu.audio) { try { nu.audio.pause(); } catch (e) {} }
        if (origCancel) origCancel();
        nu = null;
    }

    function klar(id) {
        if (!nu || nu.id !== id) return;
        var cb = nu.onend; nu = null;
        slutText(id);
        if (cb) cb();
        if (expertKö) { var e = expertKö; expertKö = null; spela(e.id, 'expert', e.onend); return; }
        kö = kö.filter(function (k) { return performance.now() - k.tid < 8000; });
        if (kö.length) spela(kö.shift().id, 'karaktar');
    }

    function talsyntes(id) {
        var r = REPLIKER[id];
        if (!origSpeak || !r) { klar(id); return; }
        var R0 = hamtaRoster(), rost = null, text = r.tal, lang = 'es-MX';
        if (r.es) { rost = R0.es; lang = R0.es ? R0.es.lang : 'es-MX'; text = r.es; }
        else if (r.sprak === 'sv') { rost = R0.sv; lang = 'sv-SE'; }
        else if (r.sprak === 'ja') {
            if (R0.ja) { rost = R0.ja; lang = R0.ja.lang; }
            else { rost = R0.es; lang = R0.es ? R0.es.lang : 'es-MX'; text = r.alt || r.tal; }
        } else { rost = R0.es; lang = R0.es ? R0.es.lang : 'es-MX'; } // guaraní läses av en spansk röst – uttalet ligger nära
        if ((r.sprak !== 'sv' || r.es) && !rost) { setTimeout(function () { klar(id); }, r.es ? Math.max(4500, r.tal.length * 60) : 400); return; } // ingen spansk röst på telefonen: tyst, undertexten bär repliken
        var u = new SpeechSynthesisUtterance(text);
        u.lang = lang; if (rost) u.voice = rost;
        var l = LAGE[r.vem] || {}; u.pitch = r.pitch || l.pitch || 1; u.rate = r.rate || l.rate || 1; u.volume = 0.98;
        u.onend = u.onerror = function () { klar(id); };
        origSpeak(u);
    }

    // Ljudfilerna laddas i förväg grupp för grupp (pombero_, mierda_, expert_piss_fail_ ...)
    var cache = {}, laddadeGrupper = {};
    function grupp(id) { return id.replace(/_?\d+$/, ''); }
    function ljud(id) {
        if (!cache[id]) { cache[id] = new Audio(MAPP + id + '.mp3'); cache[id].preload = 'auto'; }
        return cache[id];
    }
    function forladdaGrupp(id) {
        var g = grupp(id);
        if (laddadeGrupper[g]) return; laddadeGrupper[g] = true;
        INSPELADE.forEach(function (x) { if (grupp(x) === g) ljud(x); });
    }

    function spela(id, typ, onend) {
        var r = REPLIKER[id];
        if (!r) return;
        stoppa();
        // längsta rimliga tid för repliken (vakthunden ovan)
        var langd = (r.es || r.tal || '').length * 0.085 / (r.rate || (LAGE[r.vem] || {}).rate || 1);
        nu = { id: id, typ: typ, onend: onend || null, t0: performance.now(), maxT: performance.now() + (Math.max(2.5, langd) + 3) * 1000 };
        if (typ === 'expert') goemText(); else visaText(id);
        if (inspelad[id]) {
            forladdaGrupp(id);
            var a = ljud(id);
            try { a.currentTime = 0; } catch (e) {}
            nu.audio = a;
            a.onended = function () { klar(id); };
            a.onerror = function () { if (nu && nu.id === id) { nu.audio = null; talsyntes(id); } };
            var p = a.play(); if (p && p.catch) p.catch(function () { if (nu && nu.id === id) { nu.audio = null; talsyntes(id); } });
        } else talsyntes(id);
    }

    var R = window.ArkadRoster = {
        REPLIKER: REPLIKER,
        aktiv: false,
        // Karaktärsrepliker köas så att de inte klipper av varandra
        sag: function (id) {
            if (!R.aktiv || !REPLIKER[id]) return;
            if (nu || expertKö) { kö.push({ id: id, tid: performance.now() }); if (kö.length > 3) kö.shift(); return; }
            spela(id, 'karaktar');
        },
        tyst: function () { kö = []; expertKö = null; stoppa(); goemText(); },
        pratar: function () { return !!nu; },
        pombId: function (line) { return POMB_IDS[line] || null; },
        // Har en karaktär pratat längre än ms millisekunder och pratar fortfarande?
        karaktarPratarSedan: function (ms) { return !!(nu && nu.typ === 'karaktar' && performance.now() - nu.t0 > ms); },
        // (max 25 s med telefonens talsyntes och 40 s med ljudfil, ifall telefonen aldrig rapporterar att talet är klart)
        expertPratar: function () { return !!(expertKö || (nu && nu.typ === 'expert' && performance.now() - nu.t0 < (nu.audio ? 40000 : 25000))); }
    };

    // Expertkommentarerna går direkt till speechSynthesis.speak – vi fångar dem här
    // och byter mot ljudfil om en sådan finns. Experter avbryter alltid karaktärerna.
    if (synth) {
        synth.speak = function (u) {
            var id = R.aktiv && u && expertPaText[u.text];
            if (!id) return origSpeak(u);
            kö = [];
            // Låt karaktären tala färdigt sin mening – bilden står ändå still under tiden
            if (nu && nu.typ === 'karaktar') { expertKö = { id: id, onend: u.onend }; return; }
            spela(id, 'expert', u.onend);
        };
        synth.cancel = function () { if (R.aktiv && nu && nu.typ === 'expert') return; origCancel(); };
    }

    // Utrop i stridskoden (EM.speakLine) → replik-id. null = tyst här (repliken spelas via scenens undertextrad).
    R.SPEAK_MAP = {
        'mierda...': null,
        '¡Acábalo!': 'acabalo',
        'mi... brazo...': 'soldat_minarm',
        'Moõpa oĩ che káña, nde mondaha!': null,
        'je, je, je...': null,
        'Iporãiterei... je, je.': null,
        "Mba'eve...": null,
        'Nde mondaha!': null,
        'Bueno, sí... me atraen los hombres que no se avergüenzan de lo que son. Pero vos no sos mi tipo.': 'gomez_reaktion',
        'Mate, seirei yo. Nihon no Sake ga aru. Kore wo yarou.': 'takeda_sake',
        'Iporãiterei! Kóva iporãve káñagui!': 'pombero_sake',
        // knät
        '¡Aaay... mamá!': 'knae_soldat',
        '¡Ay, ay, ay! ¡Upépe areko kuri che pety!': 'knae_pombero',
        '¡Auuuuu!': 'knae_lobizon',
        '¿Hm?': 'knae_hidalgo_hm',
        '¡Ay, mi rodilla!': 'knae_hjaltinna',
        // Villalba (hennes repliker i Pombero-scenen går via undertextraderna 22–27)
        '¡Vení acá, mi amor!': 'villalba_anfall',
        // personligheterna
        '¡Así se patea, carajo!': 'bloom_spark',
        '¡Que el monte te trague, maldito!': 'arandu_magi',
        '¿Truco sucio? ¡Para nada! Es táctica. Estrategia militar avanzada. Y me enorgullece.': 'rojas_pistol',
        '¿Arena? No es un truco sucio, es ventaja táctica. ¡Y no me avergüenzo para nada!': 'rojas_sand',
        '酒の火を食らえ！': 'takeda_eld',
        '¡¡AAAAAH!! ¡Te opero sin anestesia!': 'gomez_vral',
        '¡¡AAAAAH!! ¡Ahora vas a conocer mi furia, hijo de puta!': 'villalba_vral'
    };
    // Villalba-scenens repliker och Pomberos nobb är tysta här – de spelas via undertextraden
    ['villalba_1', 'villalba_2', 'villalba_3', 'villalba_4', 'pombero_nobb', 'villalba_ilska', 'eld_rojas_1', 'eld_villalba_1', 'eld_rojas_2', 'eld_villalba_2', 'eld_villalba_3'].forEach(function (id) { R.SPEAK_MAP[REPLIKER[id].tal] = null; });
})();
