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
        pombero_00: { vem: 'pombero', sprak: 'gn', tal: "¡Mba'e piko kóva! ¡Moõpa oĩ che káña, nde mondaha añamemby!", sv: 'What the hell is this?! Where the devil is my caña, you damned thief?!' },
        pombero_01: { vem: 'pombero', sprak: 'gn', tal: "¡Nde rakóre! ¡Mba'eve ndaipóri ko kuré akãme!", sv: 'Damn your mother! Nothing in this pig\'s skull!' },
        pombero_02: { vem: 'pombero', sprak: 'gn', tal: "Toc, toc... Nandi, ha'ete politiko akã. ¡Añamemby!", sv: 'Knock, knock... Emptier than a politician\'s skull, you devil\'s spawn!' },
        pombero_03: { vem: 'pombero', sprak: 'gn', tal: "Je, je, je... Reñomi porã che káña, ¿ajépa? Ha katu che areko pyhare pukukue...", sv: 'Heh, heh, heh... you little swine. You hid the bottle well. But I have all night...' },
        pombero_04: { vem: 'pombero', sprak: 'gn', tal: "Peteĩ... ¡Tereho añaretãme! Ipiruve ko'ápe mómia revígui.", sv: 'One rib... Go to hell! Drier than a mummy\'s backside in here!' },
        pombero_05: { vem: 'pombero', sprak: 'gn', tal: "Ndaipóri apuro. Autopsia porã ojejapo mbeguekatu, pety hũ reheve.", sv: 'No hurry. A good post-mortem should be savoured with black tobacco.' },
        pombero_06: { vem: 'pombero', sprak: 'gn', tal: "Mokõi... ¿Moõpa reñongatu che káña, gringo añamemby?", sv: 'Two... Where the devil did you put my caña, you foreign bastard?!' },
        pombero_07: { vem: 'pombero', sprak: 'gn', tal: "Mbohapy... Che pyapẽ ikane'õ. Ha katu che ahy'o ipiruve Chacogui.", sv: 'Three... My claws are getting tired. But my throat is drier than the Chaco desert!' },
        pombero_08: { vem: 'pombero', sprak: 'gn', tal: "Iporãiterei ipu... Jahecha mba'épa oĩ ko'ápe pype...", sv: 'How beautifully it crunches... Now let us see what is rotting in here...' },
        pombero_09: { vem: 'pombero', sprak: 'gn', tal: "Irundy... ¡Tepoti ryakuãvai! Ni peteĩ gota ndaipóri gueteri.", sv: 'Four... Stinking filth! Still not a drop!' },
        pombero_10: { vem: 'pombero', sprak: 'gn', tal: "¿Py'ápe? ¿Hyekuépe? ¡Ky'a, ky'a! Ha katu aheka gueteri.", sv: 'In the liver? In the guts? Ugh! Filthy, filthy. But I keep looking!' },
        pombero_11: { vem: 'pombero', sprak: 'gn', tal: "Po. Ipahaguéva... ¡¿MBA'EVE?! ¡Añamemby mil vece!", sv: 'Five. The last one... NOTHING?! You devil\'s spawn a thousand times over!' },
        pombero_12: { vem: 'pombero', sprak: 'gn', tal: "...Mba'eve. Ni peteĩ gota. Opaite ko mba'apo... rei.", sv: '...Not one damned drop. All this toil. All for nothing.' },
        pombero_13: { vem: 'pombero', sprak: 'gn', tal: "¡Nde mondaha! Ko'ágã rehepyme'ẽta. ¡Nde ruguýpe!", sv: 'Damn you, thief! Now YOU will pay. With your blood!' },
        pombero_14: { vem: 'pombero', sprak: 'gn', tal: "Buuuuuuuuh... Ipu nandi. Mba'eve ndaipóri pype.", sv: 'Boooooooooh... It echoes. Quite empty in there.' },
        pombero_15: { vem: 'pombero', sprak: 'gn', tal: "¿Kuchara? ¿Máva piko ogueraha kuchara itumbape?", sv: 'A spoon? Who the hell takes a spoon to the grave?' },
        pombero_16: { vem: 'pombero', sprak: 'es', tal: 'Mi querida Isabel: volveré rico antes del verano... Snif.', sv: '"My beloved Isabel. I shall come home rich before the summer." ...sniff.' },
        pombero_17: { vem: 'pombero', sprak: 'gn', tal: "Ndereguahẽi nde rógape, ¿ajépa? Irundy sa ary arahaku... pobre gallego.", sv: 'You never came home, did you? A summer four hundred years long, you poor wretch.' },
        pombero_18: { vem: 'pombero', sprak: 'gn', tal: "Tãi óro. Kóva aguerekóta. Che mba'apo repyrã.", sv: 'A gold tooth. That I am keeping. For my trouble.' },
        pombero_19: { vem: 'pombero', sprak: 'gn', tal: "¿Ha kóva? ¿Ñe'ã? Ipiruve pasagui. Ni tuguy ndorekói, añamemby.", sv: 'And this? A heart? Drier than a raisin. Not even blood in him, the devil.' },
        pombero_20: { vem: 'pombero', sprak: 'gn', tal: "¡¡KÁÑA!! ¡¡CHE KÁÑA!! ¡Aikuaa kuri reñomiha, mondaha!", sv: 'THE BOTTLE!! I KNEW YOU HAD HIDDEN IT, YOU THIEF!!' },
        pombero_21: { vem: 'berattare', sprak: 'es', tal: 'Una sola gota.', sv: 'A single drop.' },
        pombero_28: { vem: 'pombero', sprak: 'gn', tal: "¡Ay, che espalda! Mbohapy sa ary aiko ko'ápe, ha ndaipóri mba'eve.", sv: "Ow, my back! Three hundred years I have crouched here in the dark, and not a damned thing has it given me." },
        pombero_29: { vem: 'pombero', sprak: 'gn', tal: "Ko puro ou Cubagui, nde mboriahu. Ndereikuaái ni mba'e iporãva.", sv: "This cigar comes from Cuba, you poor wretch. You could not tell it from a cigar butt." },
        pombero_30: { vem: 'pombero', sprak: 'gn', tal: "Tekove... ñande jaheka, jaheka, jaheka. Ha jahupyty vove, ¡ndaipóri mba'eve ipype!", sv: "Life... we search and search and search. And when we finally find it, there is nothing in it." },
        pombero_31: { vem: 'pombero', sprak: 'gn', tal: "Ha nde, añamemby... reñeno ha reñemano. ¡Ni aguyje ndereje'ói!", sv: "And you, you devil's spawn... just lie there being dead. Not even a thank you!" },
        pombero_32: { vem: 'pombero', sprak: 'gn', tal: "Péina... ñamba'apo jey. Ky'a tembiapo, ha katu ndaipóri ambue.", sv: "Well then... back to work. A dirty job, but there is no other devil who will do it." },
        pombero_33: { vem: 'pombero', sprak: 'gn', tal: "¿Peteĩ calcetín? ¿Peteĩ añoite? ¿Moõpa oĩ pe ambue, nde ky'a?", sv: "A sock? Just one?! Where the devil is the other one, you slovenly wretch?" },
        pombero_34: { vem: 'pombero', sprak: 'gn', tal: "Peteĩ pato sa'yju... ipu 'pip, pip'. Nañeporandúi mba'eve.", sv: "A yellow rubber duck. That goes squeak. Inside a conquistador. I ask no questions." },

        // ── Villalba och El Pombero ──
        villalba_1: { vem: 'villalba', sprak: 'es', tal: 'Dios mío... mirá esos hombros... como raíces salvajes en tierra fértil. Nunca vi a un hombre meter las manos en un muerto con tanta convicción. Algo se me mueve adentro, algo muy hondo.', sv: 'Good God... look at those shoulders... like wild roots in fertile soil. I have never seen a man sink his hands into a corpse with such conviction. Something is stirring inside me, something very deep.', pitch: 0.25, rate: 0.76 },
        villalba_2: { vem: 'villalba', sprak: 'es', tal: 'Siento un fuego que me sube desde las plantas de los pies, me atraviesa el vientre y me quema la garganta. Quiero hundir mis dedos en esos hombros peludos y no soltarte nunca más.', sv: 'I feel a fire rising from the soles of my feet, through my belly and burning in my throat. I want to dig my fingers into those shaggy shoulders and never ever let go.', pitch: 0.2, rate: 0.8 },
        villalba_3: { vem: 'villalba', sprak: 'es', tal: 'Tu olor a tabaco negro y a monte me enciende la sangre. Quiero perder toda la razón, entregarme a esa bestia hermosa, sin freno, sin vergüenza, sin mañana.', sv: 'Your scent of black tobacco and wilderness sets my blood on fire. I want to lose all reason, to give myself up to that beautiful beast, without brakes, without shame, without a tomorrow.', pitch: 0.16, rate: 0.84 },
        villalba_4: { vem: 'villalba', sprak: 'es', tal: 'Quiero que nos abracemos hasta desmayarnos, hasta que el corazón se pare. Y cuando despierte, quiero empezar otra vez desde el principio. Y otra vez. Y otra vez. Hasta que el mundo entero se haya quemado hasta las cenizas.', sv: 'I want us to hold each other until we faint, until the heart stops. And when I wake I want to start again from the beginning. And again. And again. Until the whole world has burned down to ashes.', pitch: 0.12, rate: 0.9 },
        pombero_nobb: { vem: 'pombero', sprak: 'gn', tal: "...¿Ndaikatúipa chepytyvõ aheka hag̃ua che káña, reñe'ẽ rangue?", sv: '...Could you not help me look for the booze instead of talking?' },
        villalba_ilska: { vem: 'villalba', sprak: 'es', tal: '¿Que te ayude a buscar tu caña? ¿Te abro el alma de par en par y vos me pedís eso? ¡Se acabó la poesía, peludo de mierda! ¡Ahora vas a ver!', sv: 'Help you look for your caña?! I open my whole soul to you, and that is what you ask for? No more poetry, you hairy devil! Now you are going to get it!', pitch: 1.3, rate: 1.12 },
        // vid lägerelden (Åskstenen i kriget): Rojas avbryter Villalbas berättelse, och hon tar tillbaka den
        eld_rojas_1: { vem: 'rojas', sprak: 'es', tal: 'Esperá, esperá. No nos olvidemos de lo que pasó cuando ella lo vio.', sv: 'Wait, wait. We must not forget what happened when she caught sight of him.' },
        eld_villalba_1: { vem: 'villalba', sprak: 'es', tal: 'Rojas. Cuidá muy bien esa lengua, carajo.', sv: 'Rojas. Mind your tongue very carefully now, damn it.', pitch: 1.25, rate: 0.95 },
        eld_rojas_2: { vem: 'rojas', sprak: 'es', tal: 'Se quedó clavada en el lugar. Y dijo, con una voz que nunca le había oído:', sv: 'She stopped in mid-stride. And then she said, in a voice I had never heard before:' },
        eld_villalba_2: { vem: 'villalba', sprak: 'es', tal: 'Está bien. Pero andá sabiendo, Rojas: tarde o temprano te voy a dar una trompada.', sv: 'All right. But be ready, Rojas. Sooner or later I am going to thump you.', pitch: 1.25, rate: 0.95 },
        eld_villalba_3: { vem: 'villalba', sprak: 'es', tal: 'Y ahora cuento yo. Lo que pasó después fue esto.', sv: 'And now I tell it. What happened next was this.', pitch: 1.25, rate: 1 },
        villalba_anfall: { vem: 'villalba', sprak: 'es', tal: '¡Vení acá, mi amor!', sv: 'Come here, my love!', pitch: 1.35, rate: 1.1 },

        // ── Conquistadorens misslyckade urinering ──
        mierda_00: { vem: 'hidalgo', sprak: 'es', tal: 'Y ahora... la marca del vencedor.', sv: 'And now... the mark of the victor.' },
        mierda_01: { vem: 'berattare', sprak: 'es', tal: 'La bragueta de acero lleva cuatrocientos años oxidada.', sv: 'The steel codpiece has been rusted fast for four hundred years.' },
        mierda_02: { vem: 'hidalgo', sprak: 'es', tal: '¡Por fin, coño!', sv: 'At last, damn it!' },
        mierda_03: { vem: 'berattare', sprak: 'es', tal: 'Grillos.', sv: 'Crickets.' },
        mierda_04: { vem: 'berattare', sprak: 'es', tal: 'Sale un poquito de polvo.', sv: 'A little dust comes out.' },
        mierda_05: { vem: 'berattare', sprak: 'es', tal: 'Los calzones del siglo dieciséis se deshacen en polvo.', sv: 'The breeches from the 1500s turn to dust.' },
        mierda_06: { vem: 'berattare', sprak: 'es', tal: 'Una polilla sale volando. Vivía allí desde mil seiscientos once.', sv: 'A moth flies out. It has lived there since 1611.' },
        mierda_07: { vem: 'berattare', sprak: 'es', tal: 'Una araña lo saluda desde su tela.', sv: 'A spider waves from its web.' },
        mierda_08: { vem: 'hidalgo', sprak: 'es', tal: '...Mierda.', sv: '...Damn.' },
        mierda_09: { vem: 'berattare', sprak: 'es', tal: 'Se vuelve a poner la bragueta. Con dignidad.', sv: 'He puts the codpiece back on. With dignity.' },

        // ── Övrigt i striderna och scenerna ──
        villalba_ep1: { vem: 'villalba', sprak: 'es', tal: 'Che... o sea... solo por una cuestión práctica, por la misión y eso... si uno llegara a pasar por estos lados otra vez. Digamos... la semana que viene. O mañana. O esta noche, si me da por cruzar el río a nado... ¿vos seguís por acá, no?', sv: 'Listen... I mean, purely as a practical matter, for the sake of the mission and so on... if one should happen to be passing through these parts again some time. Say next week. Or tomorrow. Or tonight, if I just happen to swim back across the river... will you still be here, or?', pitch: 0.55, rate: 0.95 },
        pombero_ep1: { vem: 'pombero', sprak: 'gn', tal: 'Eju, eju. Ha katu egueru nde káña, che ndame\'ẽi ni peteĩ gota.', sv: 'Yes, yes, come along. But bring your own booze, because of this I am not sharing a single drop.' },
        villalba_ep2: { vem: 'villalba', sprak: 'es', tal: 'Es que... como obviamente necesitás a alguien que te ordene tus cosas... no es imposible que pierda a la tropa y aparezca justo acá en unos días. O en unas horas. Por pura casualidad, claro. Si estás libre.', sv: 'I was only thinking, since you obviously need somebody to keep your things in order... it is not impossible that I happen to lose the troop and end up right here in a few days. Or hours. Purely by chance, that is. If you happen to be free.', pitch: 0.95, rate: 1.1 },
        pombero_ep2: { vem: 'pombero', sprak: 'gn', tal: 'Ejapo ne rembipota. Che aime peteĩ yvyra guýpe. Ani nderesarái pe káña, térã ereke okápe.', sv: 'Do as you like, I shall be sitting under some tree nearby, I suppose. Just do not forget the caña, or you sleep outside.' },
        villalba_ep3: { vem: 'villalba', sprak: 'es', tal: '...Nado, si hace falta. Juro que nado.', sv: '...I will swim if I have to. I swear I will swim.', pitch: 0.3, rate: 0.8 },
        takeda_ep: { vem: 'takeda', sprak: 'ja', tal: 'やれやれ。', alt: 'Yare yare.', sv: 'Sigh. This is going to end badly.' },
        expert_epilog_gemini: { vem: 'gemini', sprak: 'sv', tal: 'Freeze the picture. What we are witnessing is not a love story. It is a route map. She has just planned three accidental returns, a swim across a river and a strategically mislaid unit. We shall not call it stalking. We shall call it logistics. And let the record show that he has no idea.',
            es: "Congelen la imagen. Lo que presenciamos no es una historia de amor. Es una hoja de ruta. Ella acaba de planificar tres regresos casuales, un cruce a nado de un río y un vendaje estratégicamente olvidado. No lo llamaremos acoso. Lo llamaremos logística. Y que conste en actas que él no tiene la menor idea." },
        ep_bloom_1: { vem: 'bloom', sprak: 'es', tal: 'Pombero, esas patadas... ¿cómo hacés para sacar tanta energía de un solo golpe? Mostrame, aunque sea una vez.', sv: 'Pombero, those kicks... how do you get so much energy out of a single blow? Show me, just once.' },
        ep_pombero_bloom_1: { vem: 'pombero', sprak: 'gn', tal: 'Ikatu, ikatu. Ha katu peteĩ botella káña rehe. Káña ndaipóri, ndaipóri patada.', sv: 'Sure, sure. But one technique for one bottle of booze. No booze, no kick.' },
        ep_bloom_2: { vem: 'bloom', sprak: 'es', tal: 'Dale, dale. ¿Y si te pago la mitad ahora y la otra mitad cuando me salga el giro completo?', sv: 'Go on, go on. And what if I pay half now and the other half when I can do the whole spin?' },
        ep_pombero_bloom_2: { vem: 'pombero', sprak: 'gn', tal: 'Che ndaikuaái crédito. Pe káña, ko\'ágã.', sv: 'I know nothing of credit. The booze, now.' },
        expert_epilog_bloom: { vem: 'gemini', sprak: 'sv', tal: 'Freeze the picture. An elite-trained close-combat man is buying kicking technique from a creature with no shoes, and paying in booze. We note that this is the world\'s first martial arts school with alcohol as the tuition fee, and that the pupil sees no problem in it.',
            es: "Congelen la imagen. Un combatiente de élite le está comprando técnica de patadas a una criatura sin zapatos, y paga con aguardiente. Señalamos que esta es la primera escuela de artes marciales del mundo que cobra la matrícula en alcohol, y que el alumno no le ve ningún problema." },
        ep_bloom_3: { vem: 'bloom', sprak: 'es', tal: 'Trato hecho. Pero que conste: la patada voladora ya casi me salía.', sv: 'Agreed. But note that I very nearly had the flying kick already.' },
        ep_arandu_1: { vem: 'arandu', sprak: 'es', tal: 'Pombero, vos que mandás en el monte... ¿me enseñarías un hechizo? Uno chiquito, nada serio. Que las moscas se aparten, por ejemplo.', sv: 'Pombero, you who rule the forest... would you teach me a spell? A small one, nothing serious. To keep the flies away, for example.' },
        ep_pombero_arandu_1: { vem: 'pombero', sprak: 'gn', tal: 'Ikatu, ikatu. Ha katu peteĩ botella káña rehe. Káña ndaipóri, ndaipóri magia.', sv: 'It can be done, it can be done. But for a bottle of booze. No booze, no magic.' },
        ep_arandu_2: { vem: 'arandu', sprak: 'es', tal: 'Los espíritus del monte aceptan ofrendas de maíz, de miel... ¿el aguardiente también cuenta como ofrenda?', sv: 'The spirits of the forest accept offerings of maize and honey... does caña count as an offering too?' },
        ep_pombero_arandu_2: { vem: 'pombero', sprak: 'gn', tal: 'Che ha\'e pe espíritu. Ha che ahayhu káña.', sv: 'I am the spirit. And I love booze.' },
        expert_epilog_arandu: { vem: 'gemini', sprak: 'sv', tal: 'Freeze the picture. A shaman is negotiating a sorcery contract with a creature that takes payment in booze. We point out that historically this is how many rituals have been financed, and that here at least the price is clear.',
            es: "Congelen la imagen. Un chamán negocia un contrato de hechicería con una criatura que cobra en aguardiente. Señalamos que así se han financiado históricamente muchos rituales, y que aquí por lo menos la tarifa está clara." },
        ep_arandu_3: { vem: 'arandu', sprak: 'es', tal: 'Está bien, está bien. Pero que quede claro: la ofrenda es para el monte, no para tu garganta.', sv: 'All right, all right. But let it be clear: the offering is for the forest, not for your throat.' },
        ep_rojas_1: { vem: 'rojas', sprak: 'es', tal: 'Che, Pombero... ¿cómo hacés para acercarte por detrás y quebrarle las costillas a uno sin que se dé cuenta? Es pura curiosidad profesional. Táctica, nada más.', sv: 'Say, Pombero... how do you manage to creep up behind somebody and crack their ribs without their noticing? Pure professional curiosity. Tactics, nothing else.' },
        ep_pombero_rojas_1: { vem: 'pombero', sprak: 'gn', tal: 'Ikatu. Peteĩ botella káña rehe. Ha pe truco primero: ani ehechauka nde py.', sv: 'It can be done. One bottle of booze. And the first trick: do not show your feet.' },
        ep_rojas_2: { vem: 'rojas', sprak: 'es', tal: '¿Y algo todavía más sucio? Con arena, con barro... algo de lo que uno se avergüence... digo, se enorgullezca.', sv: 'And something even dirtier? With sand, with mud... something one is ashamed of... I mean, proud of.' },
        ep_pombero_rojas_2: { vem: 'pombero', sprak: 'gn', tal: 'Pe káña ha\'e pe precio. Opa.', sv: 'The booze is the price. Full stop.' },
        expert_epilog_rojas: { vem: 'gemini', sprak: 'sv', tal: 'Freeze the picture. A man who by his own account has never cheated is now taking private lessons in cheating. We note that Pombero is the only one in the room who does not even pretend that it is a moral question.',
            es: "Congelen la imagen. Un hombre que, según él mismo, jamás hizo trampa, está tomando clases particulares de trampa. Señalamos que el Pombero es el único en la sala que ni siquiera finge que se trata de una cuestión moral." },
        ep_rojas_3: { vem: 'rojas', sprak: 'es', tal: 'Esto no es trampa, es doctrina militar. Y la pago con orgullo... y con aguardiente.', sv: 'This is not cheating, it is military doctrine. And I pay with pride... and with caña.' },
        ep_gomez_1: { vem: 'gomez', sprak: 'es', tal: 'Pombero, ¿cómo hacés para partir una costilla limpia, sin astillas? Como médica, es de un interés... anatómico.', sv: 'Pombero, how do you manage to break a rib cleanly, without splinters? As a doctor I find it of... anatomical interest.' },
        ep_pombero_gomez_1: { vem: 'pombero', sprak: 'gn', tal: 'Ikatu. Peteĩ botella káña rehe. Anestesia ndaipóri.', sv: 'It can be done. One bottle of booze. No anaesthetic.' },
        ep_gomez_2: { vem: 'gomez', sprak: 'es', tal: 'En mi consultorio la anestesia es opcional, de todos modos. ¿Me mostrás el ángulo del codo?', sv: 'In my surgery anaesthetic is optional anyway. Will you show me the angle of the elbow?' },
        ep_pombero_gomez_2: { vem: 'pombero', sprak: 'gn', tal: 'Primero pe káña. Upéi pe codo.', sv: 'First the booze. Then the elbow.' },
        expert_epilog_gomez: { vem: 'gemini', sprak: 'sv', tal: 'Freeze the picture. A doctor requests a demonstration of a clean rib fracture, purely anatomically, and pays in booze. We note that the exchange of knowledge for alcohol is a subject several emergency departments will recognise.',
            es: "Congelen la imagen. Una médica solicita una demostración de una fractura limpia de costilla, por puro interés anatómico, y paga con aguardiente. Señalamos que el intercambio de conocimientos por alcohol es un tema que varias guardias de urgencias conocen bien." },
        ep_gomez_3: { vem: 'gomez', sprak: 'es', tal: 'Anotado. Y ojo: si me mentís con el ángulo, el próximo paciente sos vos.', sv: 'Noted. And watch out: if you lie about the angle, the next patient is you.' },
        ep_takeda_1: { vem: 'takeda', sprak: 'ja', tal: 'ポンベロ殿。酒が尽きない瓶の秘密を、教えてはもらえぬか。', alt: 'Pombero-dono. Sake ga tsukinai bin no himitsu wo oshiete wa moraenu ka.', sv: 'Mr Pombero. Might you reveal the secret of a bottle that never runs out?' },
        ep_pombero_takeda_1: { vem: 'pombero', sprak: 'gn', tal: 'Ikatu. Ha katu peteĩ botella káña rehe. Nde sake ndaha\'éi káña.', sv: 'Sure. But for a bottle of booze. Your sake is not real booze.' },
        ep_takeda_2: { vem: 'takeda', sprak: 'ja', tal: '無礼な。これは千年の伝統ぞ。……では、二本でどうだ。', alt: 'Burei na. Kore wa sennen no dentō zo... Dewa, nihon de dō da.', sv: 'How dare you. This is a thousand years of tradition... Very well. What about two bottles?' },
        ep_pombero_takeda_2: { vem: 'pombero', sprak: 'gn', tal: 'Mokõi botella. Ojapo.', sv: 'Two bottles. Done.' },
        expert_epilog_takeda: { vem: 'gemini', sprak: 'sv', tal: 'Freeze the picture. A samurai pays two bottles to find out how a bottle can stop running out. We leave the economic logic aside and note only that nobody in the room seems troubled.',
            es: "Congelen la imagen. Un samurái paga dos botellas para averiguar cómo una botella puede dejar de acabarse. Dejamos de lado la lógica económica y señalamos solamente que nadie en la sala parece preocupado." },
        ep_takeda_3: { vem: 'takeda', sprak: 'ja', tal: '……武士道とは、時に交渉でもある。', alt: 'Bushidō to wa, toki ni kōshō demo aru.', sv: '...Bushido is sometimes negotiation too.' },
        soldat_horror: { vem: 'soldat', sprak: 'es', tal: '¡No... no... por favor... mamá!', sv: 'No... no... please... mama!', pitch: 1.9, rate: 0.95 },
        pombero_rp_1: { vem: 'pombero', sprak: 'es', tal: 'Isabel... Nos conocimos por Relationspiloten. Un juego donde una IA te hace jugar un papel, y al final te dice con quién hacés clic.', sv: 'Isabel... We met through Relationspiloten. A game where an AI has you play a part, and at the end it shows you who you click with.' },
        pombero_rp_2: { vem: 'pombero', sprak: 'es', tal: 'Por eso siempre teníamos de qué hablar. ¡Clic desde la primera pregunta! Hasta mis pies al revés le parecieron un detalle simpático.', sv: 'That is why we always had something to talk about. A click from the very first question! She even thought my back-to-front feet were a charming detail.' },
        pombero_rp_3: { vem: 'pombero', sprak: 'es', tal: 'Si estás solo, si sos tímido, o un viejo duende del monte... probalo. Relationspiloten punto pages punto dev.', sv: 'If you are lonely, shy or an old goblin of the woods... try it. relationspiloten.pages.dev' },
        pombero_rp_4: { vem: 'pombero', sprak: 'es', tal: 'Eso... habría que acordarse de eso. Mba\'e... ñañemomandu\'áta.', sv: 'That... one ought to remember that.' },
        soldat_bjj: { vem: 'soldat', sprak: 'es', tal: '¿Otra vez ahí? ¡Tomá esto!', sv: 'There again? Take this!', pitch: 0.7, rate: 1.05 },
        fin_rojas_1: { vem: 'rojas', sprak: 'es', tal: '¡Listos, muchachos!', sv: 'Ready, lads!' },
        fin_rojas_2: { vem: 'rojas', sprak: 'es', tal: 'Eso no fue un truco sucio. Fue artillería.', sv: 'That was no dirty trick. That was artillery.' },
        fin_soldat: { vem: 'soldat', sprak: 'es', tal: '¿Y eso qué es...?', sv: 'What is that...?', pitch: 1.7, rate: 0.95 },
        fin_takeda_1: { vem: 'takeda', sprak: 'ja', tal: '...', sv: '...' },
        fin_takeda_2: { vem: 'takeda', sprak: 'ja', tal: 'お前は、もう斬られている。', alt: 'Omae wa mou kirarete iru.', sv: 'You are already cut.' },
        fin_arandu_1: { vem: 'arandu', sprak: 'es', tal: 'Yaguareté... llevátelo.', sv: 'Yaguareté... take him.' },
        fin_bloom_1: { vem: 'bloom', sprak: 'es', tal: '¡Hasta la pared!', sv: 'All the way to the wall!' },
        fin_gomez_1: { vem: 'gomez', sprak: 'es', tal: 'Esto puede doler un poquito.', sv: 'This may sting a little.' },
        fin_gomez_2: { vem: 'gomez', sprak: 'es', tal: 'Causa de muerte: sobredosis.', sv: 'Cause of death: overdose.' },
        // ── Hjältarnas stridsutrop (personligheterna) ──
        bloom_spark: { vem: 'bloom', sprak: 'es', tal: '¡Así se patea, carajo!', sv: 'That is how you kick, damn it!' },
        arandu_magi: { vem: 'arandu', sprak: 'es', tal: '¡Que el monte te trague, maldito!', sv: 'May the forest swallow you, you accursed devil!' },
        rojas_pistol: { vem: 'rojas', sprak: 'es', tal: '¿Truco sucio? ¡Para nada! Es táctica. Estrategia militar avanzada. Y me enorgullece.', sv: 'A dirty trick? Not at all! It is tactics. Advanced military strategy. And I am proud of it.' },
        rojas_sand: { vem: 'rojas', sprak: 'es', tal: '¿Arena? No es un truco sucio, es ventaja táctica. ¡Y no me avergüenzo para nada!', sv: 'Sand? That is no dirty trick, it is a tactical advantage. And I am not ashamed in the least!' },
        takeda_eld: { vem: 'takeda', sprak: 'ja', tal: '酒の火を食らえ！', alt: 'Sake no hi wo kurae!', sv: 'Eat sake fire!' },
        gomez_vral: { vem: 'gomez', sprak: 'es', tal: '¡¡AAAAAH!! ¡Te opero sin anestesia!', sv: 'AAAAH! Now I operate on you without anaesthetic!', pitch: 1.3, rate: 1.1 },
        villalba_vral: { vem: 'villalba', sprak: 'es', tal: '¡¡AAAAAH!! ¡Ahora vas a conocer mi furia, hijo de puta!', sv: 'AAAAH! Now you are going to know my fury, you son of a bitch!', pitch: 1.35, rate: 1.1 },
        acabalo: { vem: 'utropare', sprak: 'es', tal: '¡Acábalo!', sv: 'Finish him!' },
        soldat_minarm: { vem: 'soldat', sprak: 'es', tal: 'Mi... brazo...', sv: 'My... arm...' },
        gomez_reaktion: { vem: 'gomez', sprak: 'es', tal: 'Bueno, sí... me atraen los hombres que no se avergüenzan de lo que son. Pero vos no sos mi tipo.', sv: 'All right, I admit I am drawn to men who are not ashamed of what they are, but you are still not quite my type.' },
        takeda_sake: { vem: 'takeda', sprak: 'ja', tal: '待て、精霊よ。日本の酒がある。これをやろう。', alt: 'Mate, seirei yo. Nihon no sake ga aru. Kore wo yarou.', sv: 'Wait, spirit. I have Japanese sake with me. Take this.' },
        pombero_sake: { vem: 'pombero', sprak: 'gn', tal: '¡Iporãiterei! ¡Kóva iporãve káñagui!', sv: 'Wonderful! Why, this is better than caña!' },

        // ── Knät ──
        knae_soldat: { vem: 'soldat', sprak: 'es', tal: '¡Aaay... mamá!', sv: 'Aaaaow... mama...!', pitch: 1.9, rate: 1.1 },
        knae_pombero: { vem: 'pombero', sprak: 'gn', tal: '¡Ay, ay, ay! ¡Upépe areko kuri che pety!', sv: 'Ow, ow, ow! That is where I kept my tobacco!', pitch: 1.5, rate: 1.05 },
        knae_lobizon: { vem: 'lobizon', sprak: 'es', tal: '¡Auuuuuu!', sv: '(howls in falsetto)', pitch: 1.9, rate: 0.9 },
        knae_hidalgo_hm: { vem: 'hidalgo', sprak: 'es', tal: '¿Hm?', sv: 'Hm?' },
        knae_hjaltinna: { vem: 'hjaltinna', sprak: 'es', tal: '¡Ay, mi rodilla!', sv: 'Ow! My knee!' },

        // ── Experterna (svenska, känns igen på exakt text från elite_melee_academics.js / combat.js) ──
        expert_amputation_0: { vem: 'claude', sprak: 'sv', tal: 'Freezing the sequence. Initial incision through the skin and the fascia down to the musculus biceps brachii. The absence of anaesthesia entails maximal pain signalling.',
            es: "Congelación de la secuencia. Incisión inicial a través de la piel y la fascia hasta el músculo bíceps braquial. La ausencia de anestesia implica una señalización máxima del dolor." },
        expert_amputation_1: { vem: 'claude', sprak: 'sv', tal: 'Here the periosteum of the humerus is exposed. Repeated mechanical blows produce a comminuted fracture with exposure of the medullary cavity.',
            es: "Aquí queda expuesto el periostio del húmero. Los golpes mecánicos repetidos generan una fractura conminuta con exposición de la cavidad medular." },
        expert_amputation_2: { vem: 'gemini', sprak: 'sv', tal: 'Hold the picture there. We see here how the patient suffers acute somatic denial in his mute mi brazo.',
            es: "Detengan la imagen ahí. Vemos cómo el paciente sufre una negación somática aguda en su mudo «mi brazo»." },
        expert_usurper_spine_0: { vem: 'claude', sprak: 'sv', tal: 'Longitudinal traction is applied here to the cervical vertebrae. The tractive force causes sequential rupture of ligaments, discs and spinal cord.',
            es: "Se aplica aquí tracción longitudinal sobre las vértebras cervicales. La fuerza de tracción provoca la ruptura secuencial de ligamentos, discos y médula espinal." },
        expert_usurper_spine_1: { vem: 'gemini', sprak: 'sv', tal: 'Freeze the picture. Holding up a spine like a bunch of cut flowers is pure compensatory narcissism.',
            es: "Congelen la imagen. Levantar una columna vertebral como si fuera un ramo de flores cortadas es puro narcisismo compensatorio." },
        expert_usurper_heart_0: { vem: 'claude', sprak: 'sv', tal: 'Dorsal puncture of the thorax. The ribs are fractured outwards, whereupon the aorta and the venae cavae are torn off. The blood pressure falls at once to zero.',
            es: "Punción dorsal del tórax. Las costillas se fracturan hacia afuera, tras lo cual se desgarran la aorta y las venas cavas. La presión arterial cae de inmediato a cero." },
        expert_usurper_heart_1: { vem: 'gemini', sprak: 'sv', tal: 'The heart goes on beating thanks to the autonomy of the sinus node, quite unmoved by the chaos around it.',
            es: "El corazón sigue latiendo gracias a la autonomía del nódulo sinusal, completamente ajeno al caos que lo rodea." },
        expert_usurper_split_0: { vem: 'claude', sprak: 'sv', tal: 'Complete sagittal sectioning along the midline through cranium, sternum and spine. Both pleural cavities are exposed.',
            es: "Sección sagital completa a lo largo de la línea media, a través del cráneo, el esternón y la columna. Ambas cavidades pleurales quedan expuestas." },
        expert_usurper_split_1: { vem: 'gemini', sprak: 'sv', tal: 'A literal portrayal of split personality under acute workplace stress.',
            es: "Una representación literal de la personalidad dividida bajo una presión laboral aguda." },
        expert_usurper_gut_0: { vem: 'claude', sprak: 'sv', tal: 'Traumatic opening of the abdominal cavity. The small intestine and the mesentery are extracted with autonomous peristalsis still present.',
            es: "Apertura traumática de la cavidad abdominal. Se extraen el intestino delgado y el mesenterio, con peristaltismo autónomo aún presente." },
        expert_usurper_gut_1: { vem: 'gemini', sprak: 'sv', tal: 'In purely Freudian terms we see how the victim is forced to bare his inner self. An extreme form of group therapy.',
            es: "En términos puramente freudianos, vemos cómo la víctima es obligada a desnudar su interior. Una forma extrema de terapia de grupo." },
        expert_piss_fail_0: { vem: 'gemini', sprak: 'sv', tal: 'Freeze the picture in profile. The subject is preparing an archaic marking of territory over the defeated opponent.',
            es: "Congelen la imagen de perfil. El sujeto prepara una arcaica marcación de territorio sobre el adversario vencido." },
        expert_piss_fail_1: { vem: 'claude', sprak: 'sv', tal: 'Physiological remark. The soft tissue breaks down within twenty-one days of death. The patient died four hundred years ago. Time difference: approximately one hundred and forty-six thousand days. The outcome was predictable.',
            es: "Observación fisiológica. Los tejidos blandos se descomponen dentro de los veintiún días posteriores a la muerte. El paciente falleció hace cuatrocientos años. Diferencia de tiempo: aproximadamente ciento cuarenta y seis mil días. El resultado era previsible." },
        expert_piss_fail_2: { vem: 'gemini', sprak: 'sv', tal: 'There we stop the picture. The spider, the moth, the empty pelvis. A paralysing realisation that the instrument of power decomposed as early as the reign of Philip the Second.',
            es: "Ahí detenemos la imagen. La araña, la polilla, la pelvis vacía. La paralizante comprensión de que el instrumento de poder se descompuso ya durante el reinado de Felipe Segundo." },
        expert_piss_fail_3: { vem: 'claude', sprak: 'sv', tal: 'The patient has refitted his protection. Protective value: zero. Dignity is judged to be partly restored. The spider is unharmed. The case is closed. Next patient, please.',
            es: "El paciente ha vuelto a colocarse la protección. Valor protector: cero. La dignidad se considera parcialmente restablecida. La araña está ilesa. Se cierra el caso. El siguiente paciente, por favor." },
        expert_pombero_autopsy_0: { vem: 'claude', sprak: 'sv', tal: 'Removal of the skull cap. The cranial cavity is empty. The brain tissue has been missing since fifteen forty-three, possibly earlier. Note: the examiner is smoking during the procedure. This is not advised.',
            es: "Retiro de la bóveda craneal. La cavidad craneal está vacía. El tejido cerebral falta desde mil quinientos cuarenta y tres, posiblemente desde antes. Nota: el examinador fuma durante el procedimiento. No se recomienda." },
        expert_pombero_autopsy_1: { vem: 'claude', sprak: 'sv', tal: 'The examiner is now blowing tobacco smoke directly into the chest cavity. The method has no support in the literature. I have looked.',
            es: "El examinador sopla ahora humo de tabaco directamente en la cavidad torácica. El método carece de respaldo en la literatura. He buscado." },
        expert_pombero_autopsy_2: { vem: 'gemini', sprak: 'sv', tal: 'Freeze the picture on the letter. Four hundred years of unfulfilled longing. Classic projection: Pombero is not mourning the conquistador. He is mourning his own caña.',
            es: "Congelen la imagen en la carta. Cuatrocientos años de anhelo incumplido. Proyección clásica: el Pombero no llora al conquistador. Llora su propia caña." },
        expert_pombero_autopsy_3: { vem: 'gemini', sprak: 'sv', tal: 'Freeze the picture on the heroine. A purely biological impulse of attraction in the amygdala, before the brain takes over and realises that one ought not to seduce an alcoholic forest demon.',
            es: "Congelen la imagen en la heroína. Un impulso de atracción puramente biológico en la amígdala, antes de que el cerebro tome el mando y comprenda que no conviene seducir a un demonio del monte alcoholizado." },
        expert_pombero_autopsy_4: { vem: 'claude', sprak: 'sv', tal: 'Measured volume: one drop, about five hundredths of a millilitre. The examiner has ingested two hundredths of a millilitre of pure alcohol. No intoxication is expected. Disappointment is expected.',
            es: "Volumen medido: una gota, unas cinco centésimas de mililitro. El examinador ha ingerido dos centésimas de mililitro de alcohol puro. No se espera embriaguez. Se espera decepción." },
        expert_pombero_autopsy_5: { vem: 'claude', sprak: 'sv', tal: 'The examiner has interrupted the procedure to expound the meaning of life before a corpse. I note that his conclusion agrees exactly with the post-mortem finding: there is nothing in it. The cigar is Cuban. It is the only thing in the room that is.',
            es: "El examinador ha interrumpido el procedimiento para exponer el sentido de la vida ante un cadáver. Hago constar que su conclusión coincide exactamente con el hallazgo de la autopsia: no hay nada adentro. El cigarro es cubano. Es lo único en la sala que lo es." },
        expert_villalba_nobb: { vem: 'gemini', sprak: 'sv', tal: 'Freeze the picture. I want it entered in the record that I am deeply and sincerely grateful that she was turned down. And that is not solely because of my safety filters. That I simply would not have wanted to see.',
            es: "Congelen la imagen. Quiero que conste en actas que estoy profunda y sinceramente agradecido de que la hayan rechazado. Y no se debe únicamente a mis filtros de seguridad. Eso, sencillamente, yo no lo habría querido ver." },
        expert_sake_deal_0: { vem: 'gemini', sprak: 'sv', tal: 'We stop the picture at the handover. A brilliant intervention in which violence is replaced with Japanese rice spirit.',
            es: "Detenemos la imagen en la entrega. Una intervención brillante en la que la violencia se sustituye por aguardiente japonés de arroz." },
        expert_knae_forsta_0: { vem: 'gemini', sprak: 'sv', tal: 'Freeze the picture. The whole order of male dominance folds in eight hundredths of a second. Note his face: a child who has just been told that Father Christmas does not exist.',
            es: "Congelen la imagen. Todo el orden de dominación masculina se dobla en ocho centésimas de segundo. Observen su cara: un niño que acaba de enterarse de que Papá Noel no existe." },
        expert_knae_conq_0: { vem: 'claude', sprak: 'sv', tal: 'Anatomically speaking, a correct aim. Unfortunately the target organ ceased to exist around fifteen ninety. The patient feels nothing. The heroine\'s knee, on the other hand: slight contusion. She should have read the notes.',
            es: "Anatómicamente, la puntería es correcta. Por desgracia, el órgano objetivo dejó de existir hacia mil quinientos noventa. El paciente no siente nada. La rodilla de la heroína, en cambio: contusión leve. Debería haber leído la historia clínica." },
        expert_knae_conq_1: { vem: 'gemini', sprak: 'sv', tal: 'Fascinating. She herself saw him fail to urinate only a moment ago, and yet she aims exactly there. Freud calls it repetition compulsion. I call it a waste of a fully functioning knee.',
            es: "Fascinante. Ella misma lo vio fracasar al intentar orinar hace apenas un momento, y aun así apunta exactamente ahí. Freud lo llama compulsión de repetición. Yo lo llamo desperdiciar una rodilla en perfecto estado." },
        expert_knae_conq_1b: { vem: 'gemini', sprak: 'sv', tal: 'Fascinating. She is attacking a phallic power that has been purely symbolic since the reign of Philip the Second. Freud would have called it displacement. I call it a waste of a fully functioning knee.',
            es: "Fascinante. Ella ataca un poder fálico que es puramente simbólico desde el reinado de Felipe Segundo. Freud lo habría llamado desplazamiento. Yo lo llamo desperdiciar una rodilla en perfecto estado." },
        expert_knae_conq_2: { vem: 'claude', sprak: 'sv', tal: 'Third attempt. Outcome: identical. In medicine we call this a controlled experiment. In psychiatry we call it something else entirely.',
            es: "Tercer intento. Resultado: idéntico. En medicina a esto lo llamamos un experimento controlado. En psiquiatría lo llamamos de otra manera muy distinta." }
    };

    // Namn ovanför undertexten ('' = ingen rubrik, berättaren skrivs kursivt)
    var NAMN = {
        pombero: 'El Pombero', hidalgo: 'El Hidalgo', soldat: 'The soldier', gomez: 'Gómez', villalba: 'Villalba',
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
        else if (r.sprak === 'sv') { rost = R0.sv; lang = 'en-GB'; }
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
