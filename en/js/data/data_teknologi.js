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
            name: 'Flintlock & Percussion Muskets (Chispa)',
            era: 1864,
            category: 'infantry',
            origin: 'PAR',
            researchCost: 0,
            desc: 'Smoothbore muskets. Short range and sensitive to rain in the marshes, but can be made locally.',
            effects: { infantryRange: 1, infantryFirepower: 1.0 }
        },
        smoothbore_foundry: {
            id: 'smoothbore_foundry',
            name: 'The Bronze & Iron Foundry at Ybycuí',
            era: 1864,
            category: 'artillery',
            origin: 'PAR',
            researchCost: 0,
            desc: 'Lets us cast heavy smoothbore guns (including the 80-pounder El Cristiano from church bells).',
            effects: { unlocksUnits: ['par_artillery'], factoryBonus: 1.1 }
        },
        river_steamers: {
            id: 'river_steamers',
            name: ' Armed Paddle Steamers (Vapor Tacuarí)',
            era: 1864,
            category: 'naval',
            origin: 'PAR',
            researchCost: 0,
            desc: 'Converted wooden mail and passenger steamers with gun decks. Fast on the River Paraguay but vulnerable to ironclads.',
            effects: { unlocksUnits: ['par_ironclad'] }
        },
        state_estancias: {
            id: 'state_estancias',
            name: 'Estancias de la Patria (Great State Estates)',
            era: 1864,
            category: 'agriculture',
            origin: 'PAR',
            researchCost: 0,
            desc: 'The state owns the land and the cattle herds. The basis of the army\'s supply of meat, cassava and yerba mate.',
            effects: { foodProduction: 1.0 }
        },

        // === MILITÄR UTVECKLING (1865-1868) ===
        minie_rifles: {
            id: 'minie_rifles',
            name: 'Rifled Minié & Enfield Muskets (M1853)',
            era: 1865,
            category: 'infantry',
            origin: 'BRA/ARG/EUR',
            prereq: ['flintlock_muskets'],
            researchCost: 180,
            desc: 'Conical Minié ball that expands in the rifled barrel. Triples the accuracy compared with smoothbore muskets!',
            effects: { rifleConversionRate: 0.35, infantryFirepower: 1.35 }
        },
        morse_telegraph: {
            id: 'morse_telegraph',
            name: 'Electric Field Telegraph (Fischer von Treuenfeld)',
            era: 1865,
            category: 'command',
            origin: 'PAR/EUR',
            researchCost: 140,
            desc: 'Links Asunción, Humaitá and the front line at Paso Pucú in real time. Gives an enormous advantage in coordination!',
            effects: { initiativeBonus: 2, artilleryAccuracy: 1.15 }
        },
        whitworth_rifled_artillery: {
            id: 'whitworth_rifled_artillery',
            name: 'Hexagonally Rifled Whitworth Guns',
            era: 1866,
            category: 'artillery',
            origin: 'BRA/UK',
            prereq: ['smoothbore_foundry'],
            researchCost: 260,
            canStealFrom: 'BRA',
            desc: 'British breech-loading/rifled precision artillery with hexagonal shells. Shoots further and breaks through entrenchments!',
            effects: { artilleryRangeBonus: 1, unlocksUnits: ['par_whitworth_battery'] }
        },
        spar_torpedoes: {
            id: 'spar_torpedoes',
            name: 'River Mines & Spar Torpedoes (Torpedos de Botalón)',
            era: 1866,
            category: 'naval',
            origin: 'PAR/USA',
            prereq: ['river_steamers'],
            researchCost: 200,
            desc: 'Floating powder mines and canoes with explosive charges on long spars. Can sink Brazilian ironclads such as the Rio de Janeiro!',
            effects: { unlocksUnits: ['par_torpedo_canoes'], blockadeBreakChance: 0.25 }
        },
        ironclad_hulls: {
            id: 'ironclad_hulls',
            name: 'Armour-Clad River Monitors (Encorazados)',
            era: 1866,
            category: 'naval',
            origin: 'BRA/EUR',
            prereq: ['river_steamers', 'smoothbore_foundry'],
            researchCost: 340,
            canStealFrom: 'BRA',
            desc: 'Rolled iron plates from Ybycuí and the yard in Asunción mean that we can build real ironclads of our own!',
            effects: { unlocksUnits: ['par_true_ironclad'], unlocksBuildings: ['ironclad_shipyard'] }
        },
        observation_balloons: {
            id: 'observation_balloons',
            name: 'Tethered Observation Balloons & Smoke Screens',
            era: 1867,
            category: 'command',
            origin: 'BRA/USA',
            researchCost: 190,
            canStealFrom: 'BRA',
            desc: 'Hydrogen balloons (like the Allen brothers\' balloon at Tuyutí) and Paraguayan fires that lay out dense smoke to blind them!',
            effects: { fogOfWarVision: 2, entrenchmentDefenseBonus: 0.15 }
        },

        // === CHILE, BOLIVIA & PERU-TEKNOLOGIER (FÅS VIA ALLIANS/HANDEL I DIPLOMATI.HTML) ===
        chilean_saltpeter_powder: {
            id: 'chilean_saltpeter_powder',
            name: 'Chilean Saltpetre & High-Explosive Powder (Atacama)',
            era: 1865,
            category: 'industry',
            origin: 'CHL',
            allyRequired: 'chile',
            researchCost: 160,
            desc: 'Pure saltpetre from the desert by the Pacific, on the coast of Peru and Bolivia, bought through the trading houses in Chile. Doubles powder production at Valenzuela and gives the artillery +25% explosive power!',
            effects: { ammoPerTurnBonus: 3, artilleryFirepower: 1.25, unlocksBuildings: ['modern_powder_mill'] }
        },
        spencer_repeating_rifles: {
            id: 'spencer_repeating_rifles',
            name: 'Spencer & Henry Repeating Carbines (7-Shot Magazine)',
            era: 1866,
            category: 'infantry',
            origin: 'CHL/USA',
            allyRequired: 'chile',
            prereq: ['minie_rifles'],
            researchCost: 300,
            desc: 'Imported by way of Valparaíso. A trooper of the Acá Carayá can fire 14 shots a minute instead of 2!',
            effects: { cavalryFirepower: 1.60, unlocksUnits: ['par_repeater_cavalry'] }
        },
        andean_mule_logistics: {
            id: 'andean_mule_logistics',
            name: 'Andean High-Mountain Logistics & Coca Rations',
            era: 1865,
            category: 'logistics',
            origin: 'BOL',
            allyRequired: 'bolivia',
            researchCost: 130,
            desc: 'Bolivian expertise in taking guns and troops above 4,000 metres without exhaustion.',
            effects: { mountainMoveCostReduction: 1, staminaRegenBonus: 15 }
        },
        cinchona_quinine: {
            id: 'cinchona_quinine',
            name: 'Bolivian Quinine (Cinchona Bark against Malaria)',
            era: 1865,
            category: 'agriculture',
            origin: 'BOL',
            allyRequired: 'bolivia',
            researchCost: 150,
            desc: 'The quinine from cinchona bark cures and prevents malaria, the swamp fever in the camps at Humaitá and Corrientes. Against dysentery and cholera it does not help.',
            effects: { monthlyDiseaseAttritionReduction: 0.85, manpowerRetention: 1.15, march: { feberRisk: 0.75, feberTillfrisk: 0.05 } }
        },


        // === FÄLTMEDICIN & FÖRSÖRJNING (påverkar marscherna i Fälttåget) ===
        camp_sanitation: {
            id: 'camp_sanitation',
            name: 'Camp hygiene & latrine discipline',
            era: 1864,
            category: 'field_medicine',
            origin: 'EUR (the Crimean War)',
            researchCost: 70,
            desc: 'During the Crimean War of 1854–56 Florence Nightingale and the British Sanitary Commission showed that order in latrines, drains and beds saved more soldiers than the doctors did. Corporals are responsible for the latrines and punish anyone who relieves himself where he stands.',
            effects: { march: { dysRisk: 0.8, bivackDys: 0.85 } }
        },
        boiled_water: {
            id: 'boiled_water',
            name: 'Boiled water & sand filters',
            era: 1865,
            category: 'field_medicine',
            origin: 'EUR (John Snow, London 1854)',
            prereq: ['camp_sanitation'],
            researchCost: 110,
            desc: 'In 1854 John Snow showed that the cholera in London was spread by a contaminated water pump. Nobody yet knows why, but the rule is simple: all drinking water is boiled or strained through sand and charcoal. Costs firewood, saves lives.',
            effects: { march: { dysRisk: 0.8, uppstromsHalv: true } }
        },
        quarantine_camps: {
            id: 'quarantine_camps',
            name: 'Quarantine & isolation of the infected',
            era: 1864,
            category: 'field_medicine',
            origin: 'PAR/EUR',
            researchCost: 90,
            desc: 'Measles and smallpox ravage the recruits from the countryside, who have never met them. Separate tents, their own carts and their own fires for the sick, and guards who keep the healthy away.',
            effects: { march: { massRisk: 0.8, isoleringBonus: 0.15 } }
        },
        field_ambulances: {
            id: 'field_ambulances',
            name: 'Field hospital & ambulance carts (Larrey\'s system)',
            era: 1865,
            category: 'field_medicine',
            origin: 'FRA (Dominique-Jean Larrey)',
            prereq: ['quarantine_camps'],
            researchCost: 140,
            desc: 'Napoleon\'s field surgeon Larrey introduced light, sprung carts that fetch the wounded and the sick and a hospital that follows the army. The orderlies go round to more, and fewer die jolting on the ox-carts.',
            effects: { march: { vardKap: 1.5, marschDodSjuka: 0.6 } }
        },
        charqui_rations: {
            id: 'charqui_rations',
            name: 'Charqui: sun-dried salt meat',
            era: 1864,
            category: 'field_medicine',
            origin: 'PAR/ARG',
            researchCost: 80,
            desc: 'The gauchos\' old method: the meat is cut into thin slices, salted and dried in the sun. It weighs a fraction of a live ox, does not rot and needs neither grazing nor water. Requires salt, which the blockade makes dear.',
            effects: { march: { atFaktor: 0.82, startBoskap: 300 } }
        },
        citrus_mandioca: {
            id: 'citrus_mandioca',
            name: 'Oranges, mandioca & chipa in the ration',
            era: 1864,
            category: 'field_medicine',
            origin: 'PAR',
            researchCost: 60,
            desc: 'The British naval surgeon James Lind showed as early as 1753 that citrus fruit prevents scurvy. Nobody yet knows what a vitamin is, but Paraguay is full of orange trees, and mandioca and chipa keep the stomach in order. The soldiers fart vitamins in pure empirical ignorance.',
            effects: { march: { dodsFaktor: 0.85, moralNatt: 1, hungerFaktor: 0.8 } }
        },
        guarani_herbs: {
            id: 'guarani_herbs',
            name: 'The healing herbs of the Guaraní (pohã ñana)',
            era: 1865,
            category: 'field_medicine',
            origin: 'PAR (guaraní)',
            prereq: ['citrus_mandioca'],
            researchCost: 100,
            desc: 'Women who know their herbs and curanderos follow the baggage train with burrito, cedrón and other plants in the cold maté of the tereré. Against fever and stomach ache they do more good than much of what stood in the field surgeon\'s chest, and morale rises when it tastes of home.',
            effects: { march: { feberTillfrisk: 0.04, dysTillfrisk: 0.03, moralNatt: 1 } }
        },
        drying_fires: {
            id: 'drying_fires',
            name: 'Drying fires & camp routine for wet clothes',
            era: 1865,
            category: 'field_medicine',
            origin: 'PAR',
            prereq: ['camp_sanitation'],
            researchCost: 70,
            desc: 'Each company gets a drying fire of its own with racks on the windward side. Anyone who walks in wet clothes through the marshes of Corrientes day after day falls ill. Anyone who gets to sleep dry seldom does. Improves the effect of the camp\'s drying racks.',
            effects: { march: { torkFaktor: 1.4 } }
        },

        // === JORDBRUK, LIVSMEDEL & INDUSTRI (HEMMAFRONTEN) ===
        womens_agrarian_brigades: {
            id: 'womens_agrarian_brigades',
            name: 'The Women\'s Fields',
            era: 1866,
            category: 'agriculture',
            origin: 'PAR',
            prereq: ['state_estancias'],
            researchCost: 140,
            desc: 'The women already work the land, and the state decides what is to be sown. Iron ploughs from Ybycuí make the work lighter and give three harvests a year of maize, manioc (mandioca) and beans.',
            effects: { foodProduction: 1.50, unlocksUnits: ['par_residentas'], unlocksBuildings: ['mechanized_estancia'] }
        },
        corn_paper_and_textiles: {
            id: 'corn_paper_and_textiles',
            name: 'Native Textile & Maize Paper Industry (Caraguatá)',
            era: 1866,
            category: 'industry',
            origin: 'PAR',
            researchCost: 120,
            desc: 'When the blockade stops cloth and paper we spin uniforms of wild pineapple fibre (caraguatá) and cotton and boil paper from maize leaves!',
            effects: { goldMaintenanceReduction: 0.25, unlocksBuildings: ['textile_arsenal'] }
        },
        liebig_meat_extract: {
            id: 'liebig_meat_extract',
            name: 'Preserved Meat Extract & Charqui Factories',
            era: 1867,
            category: 'agriculture',
            origin: 'URU/EUR',
            prereq: ['womens_agrarian_brigades'],
            researchCost: 210,
            desc: 'Industrial preserving of Paraguayan beef (as at Fray Bentos). Means that armies can march deep into Brazil without starving!',
            effects: { supplyRangeBonus: 2, unitHpRecoveryInField: 15, unlocksBuildings: ['meat_cannery'] }
        },

        // === SENA & EXPERIMENTELLA "TÄNK OM"-TEKNOLOGIER (1868-1870+ OM DU SPELAR KORTEN RÄTT!) ===
        breechloading_rifles: {
            id: 'breechloading_rifles',
            name: 'Breech-Loading Chassepot & Dreyse Rifles',
            era: 1867,
            category: 'infantry',
            origin: 'FRA/EUR',
            prereq: ['minie_rifles'],
            researchCost: 350,
            desc: 'The soldiers can load lying down under cover in the trenches at Curupayty instead of standing up with a ramrod!',
            effects: { infantryFirepower: 1.75, entrenchmentDefenseBonus: 0.25, unlocksUnits: ['par_guardia_elite'] }
        },
        gatling_gun_tech: {
            id: 'gatling_gun_tech',
            name: 'Machine Guns: Gatling & French Mitrailleuse',
            era: 1868,
            category: 'artillery',
            origin: 'USA/FRA',
            prereq: ['breechloading_rifles', 'smoothbore_foundry'],
            researchCost: 450,
            desc: 'Crank-driven multi-shot guns (200 rounds a minute). Make mincemeat of Brazilian mass attacks through the marsh passes!',
            effects: { unlocksUnits: ['par_gatling_battery'], suppressionMultiplier: 2.0 }
        },
        armored_war_trains: {
            id: 'armored_war_trains',
            name: 'Armoured Railway Batteries (Ferrocarril de Asunción)',
            era: 1868,
            category: 'artillery',
            origin: 'PAR',
            prereq: ['ironclad_hulls', 'whitworth_rifled_artillery'],
            researchCost: 420,
            desc: 'We extend Paraguay\'s railway (one of South America\'s first!) all the way down to the front and mount armour plate and heavy guns on the wagons!',
            effects: { unlocksUnits: ['par_armored_train'], unlocksBuildings: ['military_rail_network'] }
        },
        congreve_hale_rockets: {
            id: 'congreve_hale_rockets',
            name: 'Spin-Stabilised Hale Rockets & Jungle Incendiaries',
            era: 1869,
            category: 'artillery',
            origin: 'PAR/UK',
            prereq: ['chilean_saltpeter_powder'],
            researchCost: 380,
            desc: 'A further development of the war rockets of the 1860s with Chilean saltpetre. Sets fire to the enemy\'s camps and stampedes their cavalry horses!',
            effects: { unlocksUnits: ['par_rocket_corps'], moraleShockDamage: 25 }
        },

        // === MÄNSKLIG UTVECKLING, TRÄNING & GUARANÍ-VÄSTERLÄNDSK HYBRIDTEKNIK ===
        cerro_leon_sharpshooters: {
            id: 'cerro_leon_sharpshooters',
            name: 'The Sharpshooting School at Cerro León (Ballistics & Range Estimation)',
            era: 1865,
            category: 'training',
            origin: 'PAR',
            prereq: ['flintlock_muskets'],
            researchCost: 150,
            desc: 'Systematic musketry training in which the recruits learn windage, trajectories and to squeeze the trigger. Works wonders even with older weapons!',
            effects: { accuracyMultiplier: 1.25, unlocksBuildings: ['cerro_leon_academy'] }
        },
        guarani_shadow_doctrine: {
            id: 'guarani_shadow_doctrine',
            name: 'Ka\'aguy Póra (woodcraft and sound signals)',
            era: 1865,
            category: 'hybrid',
            origin: 'PAR',
            researchCost: 160,
            desc: 'Soldiers are trained to read the sounds of the forest, to signal with bird calls and to move without being seen. It is brought together with military reconnaissance.',
            effects: { stealthInfiltration: true, unlocksBuildings: ['kaaguy_guerrilla_school'] }
        },
        // Märks i slagen i kolonnskala (js/falttag/ft_kolonn.js): förtruppen spanar före slaget, hinderritten tar rytteriet över gravar
        forward_scouts: {
            id: 'forward_scouts',
            name: 'Advance party (reconnaissance before the battle)',
            era: 1865,
            category: 'training',
            origin: 'PAR',
            researchCost: 140,
            desc: 'A small unit trained to move silently in the dark and in tall grass, to count the enemy\'s ranks and find ditches before dawn. The report is on the table when the battle begins. Sometimes not all of them come back, and then it is thinner.',
            effects: { battle: { scouting: true } }
        },
        obstacle_riding: {
            id: 'obstacle_riding',
            name: 'Obstacle riding (cavalry that takes a ditch at the jump)',
            era: 1865,
            category: 'training',
            origin: 'PAR',
            researchCost: 260,
            desc: 'Months of practice over ditches and logs. Cavalry that has learnt it does not stop at a ditch, and the defender has not reckoned with that. Costly in both horses and time, and some always fall.',
            effects: { battle: { jumpsDitches: true } }
        },
        ybycui_compound_bows: {
            id: 'ybycui_compound_bows',
            name: 'Ybycuí-Guaraní Composite & Pulley Bow (Guyrapa-Pyatã)',
            era: 1866,
            category: 'hybrid',
            origin: 'PAR (Guaraní + Ybycuí)',
            prereq: ['guarani_shadow_doctrine', 'smoothbore_foundry'],
            researchCost: 240,
            desc: 'The legendary longbows of the Guaraní people in ultra-hard lapacho and yvyrapytã wood are joined with British engineering from Ybycuí: eccentric bronze pulleys (cam wheels) and spring steel! Silent, unaffected by wet powder in the rainforest and with the penetration of a rifle!',
            effects: { silentLethality: 1.50, unlocksUnits: ['par_kaaguy_ghosts'] }
        },
        botanical_curare_alchemy: {
            id: 'botanical_curare_alchemy',
            name: 'Chemical Plant Alchemy & Curare Tips (Payé & Modern Chemistry)',
            era: 1867,
            category: 'hybrid',
            origin: 'PAR/BOL',
            prereq: ['ybycui_compound_bows'],
            researchCost: 220,
            desc: 'The shamans\' knowledge of neurotoxic lianas (Strychnos) and poison dart frogs is distilled in chemical laboratories into deadly steel arrowheads and silent blowpipes.',
            effects: { guerrillaAttritionDamageBonus: 0.45 }
        },
        takeda_tamahagane_blades: {
            id: 'takeda_tamahagane_blades',
            name: 'Takeda\'s Tamahagane Steel & Japanese Swords (Santiago)',
            era: 1865,
            category: 'hybrid',
            origin: 'CHL/JPN (Sensei Takeda)',
            allyRequired: 'chile',
            researchCost: 150,
            desc: 'Through the alliance with Chile we meet the former samurai "Sensei" Takeda Hiroshi in a tavern in Santiago. His rare Japanese swords, better steel and tantō knives give our forces a superior edge in close combat!',
            effects: { meleeDamageBonus: 0.20 }
        },
        takeda_kenjutsu_doctrine: {
            id: 'takeda_kenjutsu_doctrine',
            name: 'Fighting Art: Sensei Takeda\'s Kenjutsu & Iaijutsu Training',
            era: 1866,
            category: 'training',
            origin: 'CHL/JPN (Sensei Takeda)',
            allyRequired: 'chile',
            prereq: ['takeda_tamahagane_blades'],
            researchCost: 180,
            desc: 'Sensei Takeda Hiroshi trains our elite soldiers (Villalba and La Residente in particular) in the Japanese fighting arts: better parrying, more damage with machete/bayonet and a deadly, unique finishing move in the melee scenes!',
            effects: { parryBonus: 0.45, meleeCritBonus: 0.25 }
        }
    }
};