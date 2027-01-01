// === DATABLAD 1: TEKNOLOGIER, FORSKNING & HANDEL 1864-1870+ (data_teknologi.js) ===
// Styr hela teknologiträdet i bakgrunden:
// - Vilka teknologier som fanns 1864 och hur de utvecklades (eller kan påskyndas!)
// - Vilka länder som sitter på vilka teknologier (för handel, allianser i diplomati.html eller stöld i elituppdrag.html)
// - Vad varje teknologi låser upp i form av nya trupper (data_trupper.js) och fabriker/jordbruk (data_industri_jordbruk.js)

window.DataTeknologi = {
    // Vilka teknologier respektive land startar med i november 1864
    countryStartingTechs: {
        PAR: ['flintlock_muskets', 'smoothbore_foundry', 'optical_telegraph', 'river_steamers', 'state_estancias'],
        BRA: ['minie_rifles', 'whitworth_rifled_artillery', 'ironclad_hulls', 'morse_telegraph', 'observation_balloons'],
        ARG: ['minie_rifles', 'krupp_steel_artillery', 'morse_telegraph', 'barbed_wire_fencing', 'railroad_logistics'],
        CHL: ['chilean_saltpeter_powder', 'mountain_howitzers', 'spencer_repeating_rifles', 'pacific_steam_fleet', 'takeda_tamahagane_blades', 'takeda_kenjutsu_doctrine'],
        BOL: ['andean_mule_logistics', 'quicksilver_fulminate', 'high_altitude_warfare', 'cinchona_quinine'],
        PER: ['ironclad_turret_ships', 'callao_heavy_coastal_guns', 'guano_fertilizer'],
        EUR_USA: ['gatling_gun_tech', 'breechloading_rifles', 'bessemer_steel', 'spar_torpedoes', 'liebig_meat_extract', 'submersible_prototype']
    },

    // Komplett katalog över alla teknologier (Historiska 1864-1870 + Allians/Handel + Experimentella "What-If")
    catalog: {
        // === BAS-TEKNOLOGIER (1864 START FÖR PARAGUAY) ===
        flintlock_muskets: {
            id: 'flintlock_muskets',
            name: 'Fusiles de chispa y de percusión',
            era: 1864,
            category: 'infantry',
            origin: 'PAR',
            researchCost: 0,
            desc: 'Fusiles de ánima lisa. De corto alcance y sensibles a la lluvia en los esteros, pero se pueden fabricar en el país.',
            effects: { infantryRange: 1, infantryFirepower: 1.0 }
        },
        smoothbore_foundry: {
            id: 'smoothbore_foundry',
            name: 'Fundición de bronce y hierro de Ybycuí',
            era: 1864,
            category: 'artillery',
            origin: 'PAR',
            researchCost: 0,
            desc: 'Nos permite fundir cañones pesados de ánima lisa (incluido El Cristiano, de 80 libras, hecho con campanas de iglesia).',
            effects: { unlocksUnits: ['par_artillery'], factoryBonus: 1.1 }
        },
        river_steamers: {
            id: 'river_steamers',
            name: ' Vapores de ruedas armados (vapor Tacuarí)',
            era: 1864,
            category: 'naval',
            origin: 'PAR',
            researchCost: 0,
            desc: 'Vapores de correo y pasajeros de madera, reformados con cubierta de cañones. Rápidos en el río Paraguay, pero vulnerables ante los acorazados.',
            effects: { unlocksUnits: ['par_ironclad'] }
        },
        state_estancias: {
            id: 'state_estancias',
            name: 'Estancias de la Patria (grandes estancias del Estado)',
            era: 1864,
            category: 'agriculture',
            origin: 'PAR',
            researchCost: 0,
            desc: 'El Estado es dueño de la tierra y del ganado. La base del abastecimiento de carne, mandioca y yerba mate del ejército.',
            effects: { foodProduction: 1.0 }
        },

        // === MILITÄR UTVECKLING (1865-1868) ===
        minie_rifles: {
            id: 'minie_rifles',
            name: 'Fusiles rayados Minié y Enfield (M1853)',
            era: 1865,
            category: 'infantry',
            origin: 'BRA/ARG/EUR',
            prereq: ['flintlock_muskets'],
            researchCost: 180,
            desc: 'Bala Minié cónica que se expande en el ánima rayada. ¡Triplica la puntería frente a los fusiles de ánima lisa!',
            effects: { rifleConversionRate: 0.35, infantryFirepower: 1.35 }
        },
        morse_telegraph: {
            id: 'morse_telegraph',
            name: 'Telégrafo eléctrico de campaña (Fischer von Treuenfeld)',
            era: 1865,
            category: 'command',
            origin: 'PAR/EUR',
            researchCost: 140,
            desc: 'Conecta en tiempo real Asunción, Humaitá y el frente de Paso Pucú. ¡Da una enorme ventaja de coordinación!',
            effects: { initiativeBonus: 2, artilleryAccuracy: 1.15 }
        },
        whitworth_rifled_artillery: {
            id: 'whitworth_rifled_artillery',
            name: 'Cañones Whitworth de rayado hexagonal',
            era: 1866,
            category: 'artillery',
            origin: 'BRA/UK',
            prereq: ['smoothbore_foundry'],
            researchCost: 260,
            canStealFrom: 'BRA',
            desc: 'Artillería británica de precisión con proyectiles hexagonales. ¡Tira más lejos y atraviesa las trincheras!',
            effects: { artilleryRangeBonus: 1, unlocksUnits: ['par_whitworth_battery'] }
        },
        spar_torpedoes: {
            id: 'spar_torpedoes',
            name: 'Minas de río y torpedos de botalón',
            era: 1866,
            category: 'naval',
            origin: 'PAR/USA',
            prereq: ['river_steamers'],
            researchCost: 200,
            desc: 'Minas flotantes de pólvora y canoas con cargas explosivas en largas pértigas. ¡Pueden hundir acorazados brasileños como el Rio de Janeiro!',
            effects: { unlocksUnits: ['par_torpedo_canoes'], blockadeBreakChance: 0.25 }
        },
        ironclad_hulls: {
            id: 'ironclad_hulls',
            name: 'Monitores fluviales acorazados (encorazados)',
            era: 1866,
            category: 'naval',
            origin: 'BRA/EUR',
            prereq: ['river_steamers', 'smoothbore_foundry'],
            researchCost: 340,
            canStealFrom: 'BRA',
            desc: '¡Las planchas de hierro laminadas de Ybycuí y el astillero de Asunción nos permiten construir verdaderos acorazados propios!',
            effects: { unlocksUnits: ['par_true_ironclad'], unlocksBuildings: ['ironclad_shipyard'] }
        },
        observation_balloons: {
            id: 'observation_balloons',
            name: 'Globos cautivos de observación y cortinas de humo',
            era: 1867,
            category: 'command',
            origin: 'BRA/USA',
            researchCost: 190,
            canStealFrom: 'BRA',
            desc: 'Globos de hidrógeno (como el de los hermanos Allen en Tuyutí) y fogatas paraguayas que echan humo espeso para cegarlos.',
            effects: { fogOfWarVision: 2, entrenchmentDefenseBonus: 0.15 }
        },

        // === CHILE, BOLIVIA & PERU-TEKNOLOGIER (FÅS VIA ALLIANS/HANDEL I DIPLOMATI.HTML) ===
        chilean_saltpeter_powder: {
            id: 'chilean_saltpeter_powder',
            name: 'Salitre chileno y pólvora de gran potencia (Atacama)',
            era: 1865,
            category: 'industry',
            origin: 'CHL',
            allyRequired: 'chile',
            researchCost: 160,
            desc: 'Salitre puro del desierto del Pacífico, en la costa del Perú y de Bolivia, comprado a través de las casas de comercio de Chile. ¡Duplica la producción de pólvora de Valenzuela y da a la artillería +25% de potencia explosiva!',
            effects: { ammoPerTurnBonus: 3, artilleryFirepower: 1.25, unlocksBuildings: ['modern_powder_mill'] }
        },
        spencer_repeating_rifles: {
            id: 'spencer_repeating_rifles',
            name: 'Carabinas de repetición Spencer y Henry (cargador de 7 tiros)',
            era: 1866,
            category: 'infantry',
            origin: 'CHL/USA',
            allyRequired: 'chile',
            prereq: ['minie_rifles'],
            researchCost: 300,
            desc: 'Importadas por Valparaíso. ¡Un jinete de los Acá Carayá puede disparar 14 tiros por minuto en lugar de 2!',
            effects: { cavalryFirepower: 1.60, unlocksUnits: ['par_repeater_cavalry'] }
        },
        andean_mule_logistics: {
            id: 'andean_mule_logistics',
            name: 'Logística andina de altura y raciones de coca',
            era: 1865,
            category: 'logistics',
            origin: 'BOL',
            allyRequired: 'bolivia',
            researchCost: 130,
            desc: 'Experiencia boliviana en llevar cañones y tropas a más de 4000 metros de altura sin agotarse.',
            effects: { mountainMoveCostReduction: 1, staminaRegenBonus: 15 }
        },
        cinchona_quinine: {
            id: 'cinchona_quinine',
            name: 'Quinina boliviana (corteza de quina contra la malaria)',
            era: 1865,
            category: 'agriculture',
            origin: 'BOL',
            allyRequired: 'bolivia',
            researchCost: 150,
            desc: 'La quinina de la corteza de quina cura y previene la malaria, la fiebre de los esteros en los campamentos de Humaitá y Corrientes. Contra la disentería y el cólera no sirve.',
            effects: { monthlyDiseaseAttritionReduction: 0.85, manpowerRetention: 1.15, march: { feberRisk: 0.75, feberTillfrisk: 0.05 } }
        },


        // === FÄLTMEDICIN & FÖRSÖRJNING (påverkar marscherna i Fälttåget) ===
        camp_sanitation: {
            id: 'camp_sanitation',
            name: 'Higiene del campamento y disciplina de letrinas',
            era: 1864,
            category: 'field_medicine',
            origin: 'EUR (guerra de Crimea)',
            researchCost: 70,
            desc: 'Durante la guerra de Crimea, en 1854–56, Florence Nightingale y la comisión sanitaria británica demostraron que el orden en letrinas, desagües y camas salvaba a más soldados que los médicos. Los cabos responden por las letrinas y castigan al que hace sus necesidades donde está parado.',
            effects: { march: { dysRisk: 0.8, bivackDys: 0.85 } }
        },
        boiled_water: {
            id: 'boiled_water',
            name: 'Agua hervida y filtros de arena',
            era: 1865,
            category: 'field_medicine',
            origin: 'EUR (John Snow, Londres 1854)',
            prereq: ['camp_sanitation'],
            researchCost: 110,
            desc: 'John Snow demostró en 1854 que el cólera de Londres se propagaba por una bomba de agua contaminada. Nadie sabe todavía por qué, pero la regla es simple: toda el agua de beber se hierve o se filtra con arena y carbón. Cuesta leña, salva vidas.',
            effects: { march: { dysRisk: 0.8, uppstromsHalv: true } }
        },
        quarantine_camps: {
            id: 'quarantine_camps',
            name: 'Cuarentena y aislamiento de los contagiados',
            era: 1864,
            category: 'field_medicine',
            origin: 'PAR/EUR',
            researchCost: 90,
            desc: 'El sarampión y la viruela hacen estragos entre los reclutas del campo, que nunca los habían tenido. Carpas separadas, carros propios y fuegos propios para los enfermos, y guardias que mantienen lejos a los sanos.',
            effects: { march: { massRisk: 0.8, isoleringBonus: 0.15 } }
        },
        field_ambulances: {
            id: 'field_ambulances',
            name: 'Hospital de campaña y ambulancias (sistema de Larrey)',
            era: 1865,
            category: 'field_medicine',
            origin: 'FRA (Dominique-Jean Larrey)',
            prereq: ['quarantine_camps'],
            researchCost: 140,
            desc: 'Larrey, cirujano de campaña de Napoleón, introdujo carros livianos con elásticos que recogen a heridos y enfermos, y un hospital que sigue al ejército. Los enfermeros alcanzan para más gente, y menos mueren sacudidos en las carretas de bueyes.',
            effects: { march: { vardKap: 1.5, marschDodSjuka: 0.6 } }
        },
        charqui_rations: {
            id: 'charqui_rations',
            name: 'Charqui: carne salada y secada al sol',
            era: 1864,
            category: 'field_medicine',
            origin: 'PAR/ARG',
            researchCost: 80,
            desc: 'El viejo método de los gauchos: la carne se corta en lonjas finas, se sala y se seca al sol. Pesa una fracción de un buey vivo, no se pudre y no necesita ni pasto ni agua. Exige sal, que el bloqueo encarece.',
            effects: { march: { atFaktor: 0.82, startBoskap: 300 } }
        },
        citrus_mandioca: {
            id: 'citrus_mandioca',
            name: 'Naranjas, mandioca y chipa en la ración',
            era: 1864,
            category: 'field_medicine',
            origin: 'PAR',
            researchCost: 60,
            desc: 'El médico naval británico James Lind demostró ya en 1753 que los cítricos previenen el escorbuto. Nadie sabe todavía qué es una vitamina, pero el Paraguay está lleno de naranjos, y la mandioca y la chipa mantienen el estómago en orden.',
            effects: { march: { dodsFaktor: 0.85, moralNatt: 1, hungerFaktor: 0.8 } }
        },
        guarani_herbs: {
            id: 'guarani_herbs',
            name: 'Las hierbas medicinales guaraníes (pohã ñana)',
            era: 1865,
            category: 'field_medicine',
            origin: 'PAR (guaraní)',
            prereq: ['citrus_mandioca'],
            researchCost: 100,
            desc: 'Mujeres conocedoras de yuyos y curanderos siguen a los bagajes con burrito, cedrón y otras plantas para el tereré. Contra la fiebre y el dolor de barriga hacen más que mucho de lo que había en el botiquín del cirujano, y la moral sube cuando sabe a casa.',
            effects: { march: { feberTillfrisk: 0.04, dysTillfrisk: 0.03, moralNatt: 1 } }
        },
        drying_fires: {
            id: 'drying_fires',
            name: 'Fogones de secado y orden para la ropa mojada',
            era: 1865,
            category: 'field_medicine',
            origin: 'PAR',
            prereq: ['camp_sanitation'],
            researchCost: 70,
            desc: 'Cada compañía recibe su propio fogón de secado con armazones del lado del viento. El que camina día tras día con la ropa mojada por los esteros de Corrientes se enferma. El que puede dormir seco se enferma pocas veces. Mejora el efecto de los tendederos del campamento.',
            effects: { march: { torkFaktor: 1.4 } }
        },

        // === JORDBRUK, LIVSMEDEL & INDUSTRI (HEMMAFRONTEN) ===
        womens_agrarian_brigades: {
            id: 'womens_agrarian_brigades',
            name: 'Las chacras de las mujeres',
            era: 1866,
            category: 'agriculture',
            origin: 'PAR',
            prereq: ['state_estancias'],
            researchCost: 140,
            desc: 'Las mujeres ya trabajan la tierra, y el Estado decide qué se siembra. Los arados de hierro de Ybycuí alivian el trabajo y dan tres cosechas al año de maíz, mandioca y porotos.',
            effects: { foodProduction: 1.50, unlocksUnits: ['par_residentas'], unlocksBuildings: ['mechanized_estancia'] }
        },
        corn_paper_and_textiles: {
            id: 'corn_paper_and_textiles',
            name: 'Industria nacional de tejidos y papel de maíz (caraguatá)',
            era: 1866,
            category: 'industry',
            origin: 'PAR',
            researchCost: 120,
            desc: 'Cuando el bloqueo corta las telas y el papel, hilamos uniformes de fibra de piña silvestre (caraguatá) y algodón, y hacemos papel con hojas de maíz.',
            effects: { goldMaintenanceReduction: 0.25, unlocksBuildings: ['textile_arsenal'] }
        },
        liebig_meat_extract: {
            id: 'liebig_meat_extract',
            name: 'Extracto de carne en conserva y fábricas de charqui',
            era: 1867,
            category: 'agriculture',
            origin: 'URU/EUR',
            prereq: ['womens_agrarian_brigades'],
            researchCost: 210,
            desc: 'Conservación industrial de la carne vacuna paraguaya (como en Fray Bentos). ¡Permite que los ejércitos se adentren en el Brasil sin pasar hambre!',
            effects: { supplyRangeBonus: 2, unitHpRecoveryInField: 15, unlocksBuildings: ['meat_cannery'] }
        },

        // === SENA & EXPERIMENTELLA "TÄNK OM"-TEKNOLOGIER (1868-1870+ OM DU SPELAR KORTEN RÄTT!) ===
        breechloading_rifles: {
            id: 'breechloading_rifles',
            name: 'Fusiles de retrocarga Chassepot y Dreyse',
            era: 1867,
            category: 'infantry',
            origin: 'FRA/EUR',
            prereq: ['minie_rifles'],
            researchCost: 350,
            desc: '¡Los soldados pueden cargar acostados y a cubierto en las trincheras de Curupayty, en lugar de hacerlo de pie con la baqueta!',
            effects: { infantryFirepower: 1.75, entrenchmentDefenseBonus: 0.25, unlocksUnits: ['par_guardia_elite'] }
        },
        gatling_gun_tech: {
            id: 'gatling_gun_tech',
            name: 'Ametralladoras: Gatling y mitrailleuse francesa',
            era: 1868,
            category: 'artillery',
            origin: 'USA/FRA',
            prereq: ['breechloading_rifles', 'smoothbore_foundry'],
            researchCost: 450,
            desc: 'Cañones de varios tubos a manivela (200 tiros por minuto). ¡Detienen en seco los ataques en masa por los pasos del estero!',
            effects: { unlocksUnits: ['par_gatling_battery'], suppressionMultiplier: 2.0 }
        },
        armored_war_trains: {
            id: 'armored_war_trains',
            name: 'Baterías de ferrocarril blindadas (Ferrocarril de Asunción)',
            era: 1868,
            category: 'artillery',
            origin: 'PAR',
            prereq: ['ironclad_hulls', 'whitworth_rifled_artillery'],
            researchCost: 420,
            desc: '¡Ampliamos el ferrocarril del Paraguay (¡de los primeros de Sudamérica!) hasta el frente y montamos planchas blindadas y cañones pesados en los vagones!',
            effects: { unlocksUnits: ['par_armored_train'], unlocksBuildings: ['military_rail_network'] }
        },
        congreve_hale_rockets: {
            id: 'congreve_hale_rockets',
            name: 'Cohetes Hale y proyectiles incendiarios de selva',
            era: 1869,
            category: 'artillery',
            origin: 'PAR/UK',
            prereq: ['chilean_saltpeter_powder'],
            researchCost: 380,
            desc: 'Evolución de los cohetes de guerra de la década de 1860 con salitre chileno. ¡Prenden fuego a los campamentos enemigos y espantan a los caballos de su caballería!',
            effects: { unlocksUnits: ['par_rocket_corps'], moraleShockDamage: 25 }
        },

        // === MÄNSKLIG UTVECKLING, TRÄNING & GUARANÍ-VÄSTERLÄNDSK HYBRIDTEKNIK ===
        cerro_leon_sharpshooters: {
            id: 'cerro_leon_sharpshooters',
            name: 'Escuela de tiradores de Cerro León (balística y cálculo de distancias)',
            era: 1865,
            category: 'training',
            origin: 'PAR',
            prereq: ['flintlock_muskets'],
            researchCost: 150,
            desc: 'Entrenamiento sistemático de tiro donde los reclutas aprenden la deriva del viento, la trayectoria y a apretar el gatillo con suavidad. ¡Hace maravillas incluso con armas viejas!',
            effects: { accuracyMultiplier: 1.25, unlocksBuildings: ['cerro_leon_academy'] }
        },
        guarani_shadow_doctrine: {
            id: 'guarani_shadow_doctrine',
            name: 'Ka\'aguy Póra (marcha por el monte y señales sonoras)',
            era: 1865,
            category: 'hybrid',
            origin: 'PAR',
            researchCost: 160,
            desc: 'Los soldados se ejercitan en leer los sonidos del monte, dar señales con cantos de pájaros y moverse sin ser vistos. Se combina con la exploración militar.',
            effects: { stealthInfiltration: true, unlocksBuildings: ['kaaguy_guerrilla_school'] }
        },
        // Märks i slagen i kolonnskala (js/falttag/ft_kolonn.js): förtruppen spanar före slaget, hinderritten tar rytteriet över gravar
        forward_scouts: {
            id: 'forward_scouts',
            name: 'Avanzada (exploración antes de la batalla)',
            era: 1865,
            category: 'training',
            origin: 'PAR',
            researchCost: 140,
            desc: 'Un pequeño destacamento que se ejercita en moverse en silencio en la oscuridad y el pasto alto, contar las filas del enemigo y encontrar fosos antes del amanecer. El informe está sobre la mesa cuando empieza la batalla. A veces no vuelven todos, y entonces es más pobre.',
            effects: { battle: { scouting: true } }
        },
        obstacle_riding: {
            id: 'obstacle_riding',
            name: 'Salto de obstáculos (caballería que pasa un foso de un salto)',
            era: 1865,
            category: 'training',
            origin: 'PAR',
            researchCost: 260,
            desc: 'Meses de ejercicio sobre zanjas y troncos. La caballería que lo aprendió no se detiene ante un foso, y con eso el defensor no contaba. Caro en caballos y en tiempo, y siempre cae alguno.',
            effects: { battle: { jumpsDitches: true } }
        },
        ybycui_compound_bows: {
            id: 'ybycui_compound_bows',
            name: 'Arco compuesto de poleas Ybycuí-guaraní (Guyrapa-Pyatã)',
            era: 1866,
            category: 'hybrid',
            origin: 'PAR (Guaraní + Ybycuí)',
            prereq: ['guarani_shadow_doctrine', 'smoothbore_foundry'],
            researchCost: 240,
            desc: 'Los legendarios arcos largos guaraníes de lapacho e yvyrapytã, durísimos, se unen a la ingeniería británica de Ybycuí: ¡poleas excéntricas de bronce y acero de resorte! ¡Silencioso, inmune a la pólvora mojada de la selva y con la fuerza de penetración de un fusil!',
            effects: { silentLethality: 1.50, unlocksUnits: ['par_kaaguy_ghosts'] }
        },
        botanical_curare_alchemy: {
            id: 'botanical_curare_alchemy',
            name: 'Alquimia vegetal y puntas de curare (payé y química moderna)',
            era: 1867,
            category: 'hybrid',
            origin: 'PAR/BOL',
            prereq: ['ybycui_compound_bows'],
            researchCost: 220,
            desc: 'El saber de los payés sobre lianas y ranas venenosas se une a los laboratorios: puntas de flecha y cerbatanas silenciosas.',
            effects: { guerrillaAttritionDamageBonus: 0.45 }
        },
        takeda_tamahagane_blades: {
            id: 'takeda_tamahagane_blades',
            name: 'Acero tamahagane de Takeda y espadas japonesas (Santiago)',
            era: 1865,
            category: 'hybrid',
            origin: 'CHL/JPN (Sensei Takeda)',
            allyRequired: 'chile',
            researchCost: 150,
            desc: 'Por la alianza con Chile conocemos al antiguo samurái «Sensei» Takeda Hiroshi en una taberna de Santiago. Sus raras espadas japonesas, su mejor acero y sus dagas tantō dan a nuestras fuerzas un filo superior en el cuerpo a cuerpo.',
            effects: { meleeDamageBonus: 0.20 }
        },
        takeda_kenjutsu_doctrine: {
            id: 'takeda_kenjutsu_doctrine',
            name: 'Arte de combate: entrenamiento de kenjutsu e iaijutsu con Sensei Takeda',
            era: 1866,
            category: 'training',
            origin: 'CHL/JPN (Sensei Takeda)',
            allyRequired: 'chile',
            prereq: ['takeda_tamahagane_blades'],
            researchCost: 180,
            desc: 'Sensei Takeda Hiroshi entrena a nuestros soldados de élite (sobre todo a Villalba y a La Residente) en el arte de combate japonés: mejor parada, más daño con machete y bayoneta y un remate propio en las escenas de cuerpo a cuerpo.',
            effects: { parryBonus: 0.45, meleeCritBonus: 0.25 }
        }
    }
};