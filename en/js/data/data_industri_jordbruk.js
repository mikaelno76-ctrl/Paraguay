// === DATABLAD 3: FABRIKER, KRIGSINDUSTRI & JORDBRUK (data_industri_jordbruk.js) ===
// Styr Paraguays unika statsägda ekonomi, fabriker och jordbruk:
// - Vilka industrier och jordbruk som fanns från början i november 1864
// - Vilka som tillkom under kriget (t.ex. när blockaden tvingade fram inhemsk produktion)
// - Vilka avancerade fabriker man kan bygga om man satsar hårt på teknologiutveckling!

window.DataIndustriJordbruk = {
    // =========================================================================
    // A. FABRIKER & MILITÄR INFRASTRUKTUR
    // =========================================================================
    factories: {
        // --- FANNS REDAN VID KRIGSUTBROTTET 1864 ---
        ybycui_foundry: {
            id: 'ybycui_foundry',
            name: 'The Ironworks & Cannon Foundry La Rosada at Ybycuí',
            location: 'asuncion',
            builtAtStart: true,
            maxLevel: 3,
            startLevel: 1,
            requiredTech: 'smoothbore_foundry',
            buildCost: { gold: 180, yerba: 60 },
            monthlyOutput: { modern_weapons: 8, cannons_cast: 2, researchPoints: 10 },
            desc: 'Founded by Carlos Antonio López with the help of British engineers (Whytehead & Godwin). Smelts native iron ore and church bells into cannon and shot!'
        },
        arsenal_asuncion: {
            id: 'arsenal_asuncion',
            name: 'The Arsenal & Weapon Workshops in Asunción',
            location: 'asuncion',
            builtAtStart: true,
            maxLevel: 3,
            startLevel: 1,
            requiredTech: null,
            buildCost: { gold: 160, yerba: 50 },
            monthlyOutput: { modern_weapons: 10, rifles_repaired: 35, researchPoints: 12 },
            desc: 'Makes gun carriages, sabres and lances, and converts flintlock muskets to percussion locks and rifled barrels.'
        },
        asuncion_shipyard: {
            id: 'asuncion_shipyard',
            name: 'The Shipyard & Steam Engine Works (Astillero de Asunción)',
            location: 'asuncion',
            builtAtStart: true,
            maxLevel: 3,
            startLevel: 1,
            requiredTech: 'river_steamers',
            buildCost: { gold: 170, yerba: 70 },
            monthlyOutput: { gold: 20, naval_repair: 1, researchPoints: 8 },
            desc: 'Builds and arms river steamers and gun barges (chatas) of indestructible Paraguayan lapacho and quebracho wood.'
        },
        valenzuela_powder_works: {
            id: 'valenzuela_powder_works',
            name: 'The Black Powder Mill & Sulphur Mine at Valenzuela',
            location: 'asuncion',
            builtAtStart: true,
            maxLevel: 3,
            startLevel: 1,
            requiredTech: null,
            buildCost: { gold: 140, yerba: 50 },
            monthlyOutput: { ammo_supply: 20, modern_weapons: 5 },
            desc: 'Produces powder from native sulphur and charcoal for the army\'s muskets and the batteries at Humaitá.'
        },

        // --- TILLKOM UNDER KRIGET / KAN BYGGAS UT ---
        textile_arsenal: {
            id: 'textile_arsenal',
            name: 'The Textile, Uniform & Maize Paper Factory (Caraguatá)',
            location: 'asuncion',
            builtAtStart: false,
            maxLevel: 2,
            startLevel: 0,
            requiredTech: 'corn_paper_and_textiles',
            buildCost: { gold: 150, yerba: 80 },
            monthlyOutput: { gold: 45, moraleBonus: 5 },
            desc: 'Replaces imported European cloth and paper during the blockade by weaving uniforms of wild pineapple fibre and cotton.'
        },
        modern_powder_mill: {
            id: 'modern_powder_mill',
            name: 'Chemical Saltpetre & Percussion Cap Works (Atacama Import)',
            location: 'chaco_bolivia',
            builtAtStart: false,
            maxLevel: 2,
            startLevel: 0,
            requiredTech: 'chilean_saltpeter_powder',
            buildCost: { gold: 220, yerba: 100 },
            monthlyOutput: { modern_weapons: 18, ammo_supply: 45, researchPoints: 15 },
            desc: 'Refines Chilean saltpetre and Bolivian mercury into high-explosive artillery powder and fulminate-of-mercury percussion caps!'
        },
        ironclad_shipyard: {
            id: 'ironclad_shipyard',
            name: 'Ironclad Yard & Rolling Mill for Armour Plate',
            location: 'asuncion',
            builtAtStart: false,
            maxLevel: 2,
            startLevel: 0,
            requiredTech: 'ironclad_hulls',
            buildCost: { gold: 320, yerba: 120 },
            monthlyOutput: { modern_weapons: 20, researchPoints: 20 },
            desc: 'Advanced plant that rolls thick iron plates to build our own armoured monitors on the River Paraguay.'
        },
        military_rail_network: {
            id: 'military_rail_network',
            name: 'Armoured Railway & Locomotive Works (Asunción–Paraguarí–Humaitá)',
            location: 'asuncion',
            builtAtStart: false,
            maxLevel: 2,
            startLevel: 0,
            requiredTech: 'armored_war_trains',
            buildCost: { gold: 350, yerba: 140 },
            monthlyOutput: { gold: 50, modern_weapons: 15, researchPoints: 18 },
            desc: 'Extends the railway all the way to the southern front and builds armoured artillery trains.'
        },
        cerro_leon_academy: {
            id: 'cerro_leon_academy',
            name: 'Campamento Cerro León (Sharpshooting & Officers\' School)',
            location: 'asuncion',
            builtAtStart: true,
            maxLevel: 3,
            startLevel: 1,
            requiredTech: 'cerro_leon_sharpshooters',
            buildCost: { gold: 140, yerba: 50 },
            monthlyOutput: { researchPoints: 14, unitTrainingXP: 10 },
            desc: 'Paraguay\'s great training camp in the Pirayú valley. Every extension increases the accuracy and discipline of all our troops by +10%!'
        },
        kaaguy_guerrilla_school: {
            id: 'kaaguy_guerrilla_school',
            name: 'The Ka\'aguy Academy & Bowyer\'s Workshop at Ybycuí (Guaraní Hybrid)',
            location: 'matogrosso_sur',
            builtAtStart: false,
            maxLevel: 3,
            startLevel: 0,
            requiredTech: 'guarani_shadow_doctrine',
            buildCost: { gold: 170, yerba: 70 },
            monthlyOutput: { modern_weapons: 12, researchPoints: 15, guerrillaSkillBonus: 15 },
            desc: 'Where Guaraní masters and metallurgists forge compound bows of spring steel and lapacho and train elite scouts in total invisibility and infiltration by night!'
        }
    },

    // =========================================================================
    // B. JORDBRUK, BOSKAPSSKÖTSEL & LIVSMEDELSFÖRSÖRJNING
    // =========================================================================
    agriculture: {
        estancias_patria: {
            id: 'estancias_patria',
            name: 'Estancias de la Patria (64 State Cattle Estates)',
            location: 'matogrosso_sur',
            builtAtStart: true,
            maxLevel: 3,
            startLevel: 1,
            requiredTech: 'state_estancias',
            buildCost: { gold: 120, yerba: 40 },
            monthlyOutput: { food: 120, manpower: 25, gold: 20 },
            desc: 'Enormous herds of tens of thousands of cattle and horses in the disputed land north of the Apa and in Misiones that supply the army with fresh meat and remounts.'
        },
        chacras_mandioca: {
            id: 'chacras_mandioca',
            name: 'Chacras de Mandioca (State Cassava Plantations)',
            location: 'asuncion',
            builtAtStart: true,
            maxLevel: 3,
            startLevel: 1,
            requiredTech: null,
            buildCost: { gold: 100, yerba: 30 },
            monthlyOutput: { food: 140, manpower: 10 },
            desc: 'Cassava, maize and beans grown by peasants and women\'s cooperatives round Asunción. The basis of the army\'s daily provisions.'
        },
        yerba_mate_forests: {
            id: 'yerba_mate_forests',
            name: 'The Yerba Mate Forests (State Trade Monopoly)',
            location: 'misiones',
            builtAtStart: true,
            maxLevel: 3,
            startLevel: 1,
            requiredTech: null,
            buildCost: { gold: 110, yerba: 20 },
            monthlyOutput: { yerba: 80, gold: 15 },
            desc: 'Yerba mate from Misiones and from the forests north of the Apa. The Republic\'s most important export and a source of goods and gold.'
        },
        mechanized_estancia: {
            id: 'mechanized_estancia',
            name: 'Mechanised Estates & the Women\'s Farming Brigades',
            location: 'misiones',
            builtAtStart: false,
            maxLevel: 2,
            startLevel: 0,
            requiredTech: 'womens_agrarian_brigades',
            buildCost: { gold: 200, yerba: 90 },
            monthlyOutput: { food: 240, manpower: 70 },
            desc: 'Iron ploughs from Ybycuí and organised women\'s brigades give several harvests a year while the men are at the front.'
        },
        meat_cannery: {
            id: 'meat_cannery',
            name: 'The Meat Extract & Canning Factory (the Liebig Method)',
            location: 'matogrosso_sur',
            builtAtStart: false,
            maxLevel: 2,
            startLevel: 0,
            requiredTech: 'liebig_meat_extract',
            buildCost: { gold: 240, yerba: 100 },
            monthlyOutput: { food: 280, gold: 30 },
            desc: 'Turns the state\'s cattle herds into preserved meat and meat extract that keep on long marches and in besieged forts.'
        }
    }
};
