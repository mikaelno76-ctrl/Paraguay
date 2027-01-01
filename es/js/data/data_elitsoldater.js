// === DATABLAD 4: ELIDFÖRBANDETS SPECIALSOLDATER, STATS, LEVELS, FÖRMÅGOR & EXKLUSIVA VAPENKAMMARE (data_elitsoldater.js) ===
// Hanterar dina 6 handplockade specialister, deras porträtt, attribut (Styrka, Smidighet, Prickskytte, Närstrid, Uthållighet, Andlig Kraft / Payé),
// XP, Levels, Färdighetspoäng (Skill Points) och personliga 3-facks Inventory med 1860-talets mest exklusiva vapen och ockulta reliker!

window.DataElitSoldater = {
    // Exklusiv Katalog av Masterwork-vapen, prototyper och schamanska artefakter (Inget dussinkrams!)
    exclusiveArmory: {
        // --- EXKLUSIVA SKJUTVAPEN & PROTOTYPER ---
        whitworth_hex_sniper: {
            id: 'whitworth_hex_sniper',
            name: 'Fusil de precisión Whitworth hexagonal (con mira de bronce)',
            slot: 'primary',
            rarity: 'Obra maestra legendaria',
            cost: { gold: 0, modern_weapons: 0 },
            bonuses: { marksmanship: +18, critChance: +15, power: +12 },
            desc: 'Importado especialmente de Mánchester por burladores del bloqueo. Ánima de rayado hexagonal y mira calibrada de bronce pulido. Le acierta a un botón a 800 pasos.'
        },
        spencer_carbine_gold: {
            id: 'spencer_carbine_gold',
            name: 'Carabina de repetición Spencer de 7 tiros (edición especial grabada en oro)',
            slot: 'primary',
            rarity: 'Importación exclusiva',
            cost: { gold: 140, modern_weapons: 12 },
            bonuses: { marksmanship: +12, agility: +6, power: +14 },
            desc: 'Carabina americana de palanca con 7 cartuchos de cobre en la culata. Permite vaciar una carga entera en segundos en medio de la niebla de la selva.'
        },
        ybycui_compound_bow: {
            id: 'ybycui_compound_bow',
            name: 'Guyrapa-Pyatã (arco de poleas Ybycuí-guaraní con flechas de curare)',
            slot: 'primary',
            rarity: 'Prototipo híbrido secreto',
            cost: { gold: 110, modern_weapons: 8 },
            bonuses: { agility: +12, marksmanship: +14, spiritPaye: +8, power: +15 },
            desc: 'Armazón de lapacho durísimo combinado con poleas excéntricas de bronce de la fundición de Ybycuí. Totalmente silencioso y untado con curare.'
        },
        lefaucheux_duel_pair: {
            id: 'lefaucheux_duel_pair',
            name: 'Par de revólveres franceses Lefaucheux (con incrustaciones de plata)',
            slot: 'primary',
            rarity: 'Especial de oficial',
            cost: { gold: 0, modern_weapons: 0 },
            bonuses: { agility: +10, marksmanship: +10, melee: +6, power: +10 },
            desc: 'Dos revólveres de oficial de 12 mm, de París, con cachas de marfil. Temibles en catacumbas estrechas y cruces de río.'
        },
        double_elephant_gun: {
            id: 'double_elephant_gun',
            name: 'Rifle exprés británico de dos cañones calibre .577 («el Matajaguares»)',
            slot: 'primary',
            rarity: 'Obra maestra',
            cost: { gold: 160, modern_weapons: 15 },
            bonuses: { strength: +8, power: +22, marksmanship: +6 },
            desc: 'Cargado con pesadas balas de plomo y pólvora de salitre chileno. Atraviesa las corazas españolas.'
        },

        // --- EXKLUSIVA NÄRSTRIDSVAPEN ---
        toledo_machete_acacaraya: {
            id: 'toledo_machete_acacaraya',
            name: 'Machete-sable Acá Carayá forjado en Toledo',
            slot: 'secondary',
            rarity: 'Arma de élite',
            cost: { gold: 0, modern_weapons: 0 },
            bonuses: { melee: +15, strength: +6, power: +11 },
            desc: 'Hoja de acero español con guarnición de bronce. Parte un casco enemigo sin que el filo se melle.'
        },
        bloom_iron_gauntlets: {
            id: 'bloom_iron_gauntlets',
            name: 'Guanteletes y manoplas de hierro de Ybycuí («Los Martillos»)',
            slot: 'secondary',
            rarity: 'Forja especial única',
            cost: { gold: 0, modern_weapons: 0 },
            bonuses: { strength: +18, melee: +20, endurance: +10, power: +16 },
            desc: 'Fundidos en Ybycuí para el sargento Bloom con balas de cañón brasileñas derretidas. Cada puñetazo pega como una maza.'
        },
        residenta_silver_facon: {
            id: 'residenta_silver_facon',
            name: 'Los dos facones de plata de la capitana Gómez',
            slot: 'secondary',
            rarity: 'Herencia de familia',
            cost: { gold: 0, modern_weapons: 0 },
            bonuses: { melee: +17, agility: +12, critChance: +14, power: +13 },
            desc: 'Cuchillos de combate paraguayos afiladísimos, con empuñadura de plata de Potosí. Ligeros, rapidísimos e implacables de cerca.'
        },
        conquistador_halberd_relic: {
            id: 'conquistador_halberd_relic',
            name: 'La alabarda maldita de Alvarado (1542)',
            slot: 'secondary',
            rarity: 'Botín de guerra mítico',
            cost: { gold: 180, modern_weapons: 10 },
            bonuses: { strength: +14, melee: +18, spiritPaye: +10, power: +19 },
            desc: 'Recuperada de la cripta de los conquistadores no muertos. El filo brilla débilmente en la oscuridad y bebe la vida del enemigo con cada tajo.'
        },
        takeda_katana_masamune: {
            id: 'takeda_katana_masamune',
            name: 'La katana de Sensei Takeda («Kuro-Kaze», raro acero tamahagane)',
            slot: 'secondary',
            rarity: 'Obra maestra japonesa (Santiago)',
            cost: { gold: 150, modern_weapons: 5 },
            bonuses: { melee: +24, agility: +14, critChance: +18, power: +18 },
            desc: 'Forjada en Edo con acero tamahagane plegado y obtenida de Sensei Takeda Hiroshi en Santiago. Corta corazas españolas y bayonetas brasileñas de un solo tajo.'
        },
        takeda_tanto_pair: {
            id: 'takeda_tanto_pair',
            name: 'Las dagas yoroidoshi tantō de Takeda (perforan corazas)',
            slot: 'secondary',
            rarity: 'Forja samurái (Santiago)',
            cost: { gold: 120, modern_weapons: 0 },
            bonuses: { melee: +19, agility: +16, critChance: +20, power: +15 },
            desc: 'Raras dagas japonesas de lomo muy grueso que penetran por las ranuras de las armaduras y dan ventaja en el combate hombre a hombre.'
        },

        // --- ÖVERNATURLIGA TALISMANER, RELIKER & SPECIALUTRUSTNING ---
        kurupi_jaguar_totem: {
            id: 'kurupi_jaguar_totem',
            name: 'Tótem y plumas de payé del Jaguareté-Avá',
            slot: 'relic',
            rarity: 'Reliquia guaraní sobrenatural',
            cost: { gold: 0, modern_weapons: 0 },
            bonuses: { spiritPaye: +24, agility: +10, endurance: +8, power: +12 },
            desc: 'Amuleto sagrado bendecido por el payé Arandú. Invoca una niebla de sombras que oculta a la patrulla y permite oír los latidos del enemigo a través de la piedra.'
        },
        tupas_thunder_shard: {
            id: 'tupas_thunder_shard',
            name: 'Astilla de la Piedra del Trueno de Tupã (amuleto del sol)',
            slot: 'relic',
            rarity: 'Artefacto mítico',
            cost: { gold: 150, modern_weapons: 5 },
            bonuses: { spiritPaye: +20, strength: +10, critChance: +12, power: +15 },
            desc: 'Descarga rayos por el arma de quien la lleva en los golpes críticos y convierte en ceniza a los conquistadores no muertos.'
        },
        cerro_leon_chronometer: {
            id: 'cerro_leon_chronometer',
            name: 'Cronómetro balístico y anemómetro británico (City de Londres)',
            slot: 'relic',
            rarity: ' Instrumento prototipo',
            cost: { gold: 120, modern_weapons: 5 },
            bonuses: { marksmanship: +16, agility: +8, critChance: +10 },
            desc: 'Instrumento de precisión que calcula la trayectoria, la humedad del aire y la carga de pólvora en una fracción de segundo.'
        },
        bolivian_coca_elixir: {
            id: 'bolivian_coca_elixir',
            name: 'Elixir andino de coca y quinina en petaca de plata',
            slot: 'relic',
            rarity: 'Preparado de alquimista',
            cost: { gold: 90, modern_weapons: 0 },
            bonuses: { endurance: +22, agility: +10, strength: +6 },
            desc: 'Calma todo dolor, corta la fiebre de los esteros y da una resistencia sobrehumana en emboscadas de un día entero.'
        },
        takeda_kenjutsu_scroll: {
            id: 'takeda_kenjutsu_scroll',
            name: 'Rollo de kenjutsu y amuleto tsuba de Sensei Takeda',
            slot: 'relic',
            rarity: 'Reliquia samurái (Santiago)',
            cost: { gold: 130, modern_weapons: 0 },
            bonuses: { melee: +16, agility: +12, spiritPaye: +12, critChance: +14 },
            desc: 'Manual secreto de Takeda Hiroshi que otorga una parada sobrehumana y precisión con machete, bayoneta y espada.'
        }
    },

    // De 6 Elitsoldaterna med dina porträtt och skräddarsydda stats!
    defaultRoster: {
        rojas: {
            id: 'rojas',
            squadSlot: 'front',
            name: 'Teniente Tomás Rojas',
            title: 'Punta de lanza y comandante de la patrulla',
            roleBadge: '⚔️ PUNTA DE LANZA (FRENTE)',
            portrait: 'portraits/elite/rojas.jpg',
            level: 3,
            xp: 240,
            xpToNext: 300,
            skillPoints: 2,
            hp: 115,
            maxHp: 115,
            stats: {
                strength: 76,      // Styrka
                agility: 78,       // Smidighet
                marksmanship: 82,  // Prickskytte
                melee: 85,         // Närstrid
                endurance: 80,     // Uthållighet
                spiritPaye: 45     // Övernaturlig / Andlig Kraft (Payé)
            },
            abilities: [
                { name: 'Rompefrentes', desc: '+25% de daño con machete y revólveres cuando encabeza el grupo.' },
                { name: 'Voluntad de hierro de Humaitá', desc: 'Inmune al pánico; sube la puntería de toda la formación en diamante en +10%.' }
            ],
            equipped: {
                primary: 'lefaucheux_duel_pair',
                secondary: 'toledo_machete_acacaraya',
                relic: 'bolivian_coca_elixir'
            },
            bio: 'Oficial de caballería y de élite lleno de cicatrices que juró lealtad en persona al mariscal López. Dirige la patrulla en las catacumbas 3D con el sable en una mano y el revólver en la otra.'
        },

        arandu: {
            id: 'arandu',
            squadSlot: 'left',
            name: 'Payé Arandú',
            title: 'Chamán guaraní y vidente',
            roleBadge: '🔮 PAYÉ (FLANCO IZQUIERDO)',
            portrait: 'portraits/elite/arandu.jpg',
            level: 4,
            xp: 360,
            xpToNext: 400,
            skillPoints: 3,
            hp: 100,
            maxHp: 100,
            stats: {
                strength: 62,
                agility: 84,
                marksmanship: 75,
                melee: 70,
                endurance: 78,
                spiritPaye: 98 // Extremt hög övernaturlig kraft!
            },
            abilities: [
                { name: 'El sagrado humo de azufre de Tupã (sobrenatural)', desc: 'Envuelve el flanco izquierdo en una niebla de espíritus que ciega a los enemigos y quema a los conquistadores no muertos.' },
                { name: 'La vista del Jaguareté-Avá (sobrenatural)', desc: 'Ve enemigos y reliquias malditas a través de los muros de las catacumbas y cura a la patrulla después del combate.' },
                { name: 'Maldición de curare', desc: 'Cada impacto envenena al blanco y baja su velocidad y su ataque en un 40%.' }
            ],
            equipped: {
                primary: 'ybycui_compound_bow',
                secondary: 'toledo_machete_acacaraya',
                relic: 'kurupi_jaguar_totem'
            },
            bio: 'Curandero y guerrero de los montes profundos de Misiones. Domina tanto la magia guaraní (payé) como los arcos compuestos de Ybycuí.'
        },

        villalba: {
            id: 'villalba',
            squadSlot: 'right',
            name: 'Cabo Elena Villalba',
            title: 'Tiradora maestra de Cerro León',
            roleBadge: '🎯 TIRADORA (FLANCO DERECHO)',
            portrait: 'portraits/elite/villalba.jpg',
            level: 3,
            xp: 260,
            xpToNext: 300,
            skillPoints: 2,
            hp: 98,
            maxHp: 98,
            stats: {
                strength: 60,
                agility: 88,
                marksmanship: 97, // Extremt prickskytte!
                melee: 68,
                endurance: 74,
                spiritPaye: 52
            },
            abilities: [
                { name: 'Tiro por la cuenca del ojo', desc: '35% de probabilidad de un golpe crítico inmediato que ignora la coraza de los conquistadores.' },
                { name: 'Guardia a sangre fría', desc: 'Abate automáticamente a los enemigos que intentan rodear a la patrulla por la derecha.' }
            ],
            equipped: {
                primary: 'whitworth_hex_sniper',
                secondary: 'residenta_silver_facon',
                relic: 'cerro_leon_chronometer'
            },
            bio: 'La mejor tiradora egresada jamás del Campamento Cerro León. Con su Whitworth de rayado hexagonal apaga una antorcha (o el ojo ardiente de un esqueleto) a 600 metros.'
        },

        bloom: {
            id: 'bloom',
            squadSlot: 'back',
            name: 'Sargento "Bloom" Brizuela',
            title: 'El herrero de hierro y guardaespaldas (1865)',
            roleBadge: '🥊 GUARDAESPALDAS (180° / BLOOM)',
            portrait: 'portraits/elite/bloom.jpg',
            level: 4,
            xp: 380,
            xpToNext: 400,
            skillPoints: 3,
            hp: 155,
            maxHp: 155,
            stats: {
                strength: 99,      // Omänsklig råstyrka!
                agility: 66,
                marksmanship: 64,
                melee: 96,         // Brutal närstridsmästare!
                endurance: 98,
                spiritPaye: 60
            },
            abilities: [
                { name: 'El Rompeespinazos (Fatality)', desc: 'Atrapa a los emboscados por la espalda y los aplasta con sus puños de hierro.' },
                { name: 'Muro blindado viviente', desc: 'Aguanta un 40% más que cualquier otro soldado y protege toda la retaguardia de la patrulla.' }
            ],
            equipped: {
                primary: 'double_elephant_gun',
                secondary: 'bloom_iron_gauntlets',
                relic: 'tupas_thunder_shard'
            },
            bio: 'Antiguo maestro herrero de la fundición de cañones de Ybycuí, con tatuajes rituales en el cuello y puños como yunques. Quien se acerca a la patrulla por detrás se encuentra con el sargento Bloom.'
        },

        gomez: {
            id: 'gomez',
            squadSlot: 'reserve_melee',
            name: 'Capitana María "La Residente" Gómez',
            title: 'Mando de cuerpo a cuerpo y duelista',
            roleBadge: '🗡️ ESPECIALISTA EN CUERPO A CUERPO',
            portrait: 'portraits/elite/gomez.jpg',
            level: 3,
            xp: 230,
            xpToNext: 300,
            skillPoints: 2,
            hp: 110,
            maxHp: 110,
            stats: {
                strength: 78,
                agility: 94,      // Blixtsnabb smidighet!
                marksmanship: 74,
                melee: 95,        // Dödlig med kniv & sabel!
                endurance: 82,
                spiritPaye: 64
            },
            abilities: [
                { name: 'Los dos facones', desc: 'Hace el doble de daño de cerca con sus dos facones.' },
                { name: 'Parada acrobática', desc: '40% de probabilidad de esquivar por completo el tajo enemigo y contraatacar de inmediato.' }
            ],
            equipped: {
                primary: 'spencer_carbine_gold',
                secondary: 'residenta_silver_facon',
                relic: 'bolivian_coca_elixir'
            },
            bio: 'Gómez llegó al ejército como residenta, una de las mujeres que seguían a las tropas, cocinaban, cargaban y curaban. Ahora tiene mando. Los facones son invento del juego. Las otras mujeres no lo son.'
        },

        acosta: {
            id: 'acosta',
            squadSlot: 'reserve_scout',
            name: 'Soldado Pedro "El Joven" Acosta',
            title: 'Explorador y espía de élite de 19 años',
            roleBadge: '🦅 EXPLORADOR DE ÉLITE',
            portrait: 'portraits/elite/acosta.jpg',
            level: 2,
            xp: 140,
            xpToNext: 200,
            skillPoints: 2,
            hp: 92,
            maxHp: 92,
            stats: {
                strength: 64,
                agility: 96,      // Smyger ljudlöst överallt!
                marksmanship: 86,
                melee: 74,
                endurance: 84,
                spiritPaye: 58
            },
            abilities: [
                { name: 'Sombra invisible en Mato Grosso', desc: 'Descubre todas las trampas ocultas, barriles de pólvora y planos secretos brasileños al doble de distancia.' },
                { name: 'Correo veloz', desc: 'Aumenta la velocidad de marcha de toda la patrulla en las misiones 3D en +20%.' }
            ],
            equipped: {
                primary: 'ybycui_compound_bow',
                secondary: 'toledo_machete_acacaraya',
                relic: 'cerro_leon_chronometer'
            },
            bio: 'Apenas 19 años y ya veterano de tres incursiones en la selva. Pasa sin ruido junto a los centinelas brasileños y recupera tecnología secreta.'
        },

        takeda: {
            id: 'takeda',
            squadSlot: 'mentor_melee',
            name: '”Sensei” Takeda Hiroshi',
            title: 'Comerciante japonés y antiguo samurái (Santiago)',
            roleBadge: '🏮 SENSEI Y MAESTRO DE ARMAS',
            portrait: 'portraits/takeda.jpg',
            level: 4,
            xp: 350,
            xpToNext: 400,
            skillPoints: 3,
            hp: 130,
            maxHp: 130,
            stats: {
                strength: 84,
                agility: 97,
                marksmanship: 78,
                melee: 100,
                endurance: 88,
                spiritPaye: 82
            },
            abilities: [
                { name: 'Arte de combate: maestro de kenjutsu y iaijutsu', desc: 'Mejor parada (45% de probabilidad de parar y contraatacar de inmediato), +25% de daño con machete/bayoneta/katana y un remate iaijutsu propio en las escenas de cuerpo a cuerpo.' },
                { name: 'Forjador de tamahagane', desc: 'Provee a la tropa de élite de raras espadas japonesas, mejor acero y dagas tantō que dan ventaja en el cuerpo a cuerpo.' }
            ],
            equipped: {
                primary: 'spencer_carbine_gold',
                secondary: 'takeda_katana_masamune',
                relic: 'takeda_kenjutsu_scroll'
            },
            bio: 'Un antiguo samurái que llegó a Sudamérica por las rutas comerciales del Pacífico. Se lo conoce en una taberna de Santiago al construir la alianza con Chile, y entrena a Villalba, a La Residente y a la élite en el cuerpo a cuerpo.'
        }
    }
};
