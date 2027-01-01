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
            name: 'Fundición de hierro y cañones La Rosada, de Ybycuí',
            location: 'asuncion',
            builtAtStart: true,
            maxLevel: 3,
            startLevel: 1,
            requiredTech: 'smoothbore_foundry',
            buildCost: { gold: 180, yerba: 60 },
            monthlyOutput: { modern_weapons: 8, cannons_cast: 2, researchPoints: 10 },
            desc: 'Fundada por Carlos Antonio López con ayuda de ingenieros británicos (Whytehead y Godwin). ¡Funde mineral de hierro nacional y campanas de iglesia para hacer cañones y balas!'
        },
        arsenal_asuncion: {
            id: 'arsenal_asuncion',
            name: 'Arsenal y talleres de armas de Asunción',
            location: 'asuncion',
            builtAtStart: true,
            maxLevel: 3,
            startLevel: 1,
            requiredTech: null,
            buildCost: { gold: 160, yerba: 50 },
            monthlyOutput: { modern_weapons: 10, rifles_repaired: 35, researchPoints: 12 },
            desc: 'Fabrica cureñas, sables y lanzas, y convierte fusiles de chispa en fusiles de percusión y de ánima rayada.'
        },
        asuncion_shipyard: {
            id: 'asuncion_shipyard',
            name: 'Astillero y taller de máquinas de vapor (Astillero de Asunción)',
            location: 'asuncion',
            builtAtStart: true,
            maxLevel: 3,
            startLevel: 1,
            requiredTech: 'river_steamers',
            buildCost: { gold: 170, yerba: 70 },
            monthlyOutput: { gold: 20, naval_repair: 1, researchPoints: 8 },
            desc: 'Construye y arma vapores de río y chatas cañoneras de lapacho y quebracho paraguayos, maderas indestructibles.'
        },
        valenzuela_powder_works: {
            id: 'valenzuela_powder_works',
            name: 'Fábrica de pólvora negra y mina de azufre de Valenzuela',
            location: 'asuncion',
            builtAtStart: true,
            maxLevel: 3,
            startLevel: 1,
            requiredTech: null,
            buildCost: { gold: 140, yerba: 50 },
            monthlyOutput: { ammo_supply: 20, modern_weapons: 5 },
            desc: 'Produce pólvora con azufre nacional y carbón de leña para los fusiles del ejército y las baterías de Humaitá.'
        },

        // --- TILLKOM UNDER KRIGET / KAN BYGGAS UT ---
        textile_arsenal: {
            id: 'textile_arsenal',
            name: 'Fábrica de tejidos, uniformes y papel de maíz (caraguatá)',
            location: 'asuncion',
            builtAtStart: false,
            maxLevel: 2,
            startLevel: 0,
            requiredTech: 'corn_paper_and_textiles',
            buildCost: { gold: 150, yerba: 80 },
            monthlyOutput: { gold: 45, moraleBonus: 5 },
            desc: 'Reemplaza los paños y papeles importados de Europa durante el bloqueo tejiendo uniformes de fibra de piña silvestre y algodón.'
        },
        modern_powder_mill: {
            id: 'modern_powder_mill',
            name: 'Fábrica química de salitre y fulminantes (importación de Atacama)',
            location: 'chaco_bolivia',
            builtAtStart: false,
            maxLevel: 2,
            startLevel: 0,
            requiredTech: 'chilean_saltpeter_powder',
            buildCost: { gold: 220, yerba: 100 },
            monthlyOutput: { modern_weapons: 18, ammo_supply: 45, researchPoints: 15 },
            desc: 'Transforma salitre chileno y mercurio boliviano en pólvora de artillería de gran potencia y cápsulas fulminantes.'
        },
        ironclad_shipyard: {
            id: 'ironclad_shipyard',
            name: 'Astillero de acorazados y laminadora de blindaje',
            location: 'asuncion',
            builtAtStart: false,
            maxLevel: 2,
            startLevel: 0,
            requiredTech: 'ironclad_hulls',
            buildCost: { gold: 320, yerba: 120 },
            monthlyOutput: { modern_weapons: 20, researchPoints: 20 },
            desc: 'Instalación avanzada que lamina gruesas planchas de hierro para construir nuestros propios monitores acorazados en el río Paraguay.'
        },
        military_rail_network: {
            id: 'military_rail_network',
            name: 'Ferrocarril blindado y taller de locomotoras (Asunción–Paraguarí–Humaitá)',
            location: 'asuncion',
            builtAtStart: false,
            maxLevel: 2,
            startLevel: 0,
            requiredTech: 'armored_war_trains',
            buildCost: { gold: 350, yerba: 140 },
            monthlyOutput: { gold: 50, modern_weapons: 15, researchPoints: 18 },
            desc: 'Prolonga el ferrocarril hasta el frente sur y construye trenes de artillería blindados.'
        },
        cerro_leon_academy: {
            id: 'cerro_leon_academy',
            name: 'Campamento Cerro León (escuela de tiradores y de oficiales)',
            location: 'asuncion',
            builtAtStart: true,
            maxLevel: 3,
            startLevel: 1,
            requiredTech: 'cerro_leon_sharpshooters',
            buildCost: { gold: 140, yerba: 50 },
            monthlyOutput: { researchPoints: 14, unitTrainingXP: 10 },
            desc: 'El gran campo de instrucción del Paraguay en el valle de Pirayú. ¡Cada ampliación aumenta la puntería y la disciplina de todas nuestras tropas en +10%!'
        },
        kaaguy_guerrilla_school: {
            id: 'kaaguy_guerrilla_school',
            name: 'Academia Ka\'aguy y taller de arcos de Ybycuí (híbrido guaraní)',
            location: 'matogrosso_sur',
            builtAtStart: false,
            maxLevel: 3,
            startLevel: 0,
            requiredTech: 'guarani_shadow_doctrine',
            buildCost: { gold: 170, yerba: 70 },
            monthlyOutput: { modern_weapons: 12, researchPoints: 15, guerrillaSkillBonus: 15 },
            desc: 'Donde maestros guaraníes y metalúrgicos forjan arcos compuestos de acero de resorte y lapacho, y entrenan a exploradores de élite en invisibilidad total e infiltración nocturna.'
        }
    },

    // =========================================================================
    // B. JORDBRUK, BOSKAPSSKÖTSEL & LIVSMEDELSFÖRSÖRJNING
    // =========================================================================
    agriculture: {
        estancias_patria: {
            id: 'estancias_patria',
            name: 'Estancias de la Patria (64 estancias ganaderas del Estado)',
            location: 'matogrosso_sur',
            builtAtStart: true,
            maxLevel: 3,
            startLevel: 1,
            requiredTech: 'state_estancias',
            buildCost: { gold: 120, yerba: 40 },
            monthlyOutput: { food: 120, manpower: 25, gold: 20 },
            desc: 'Enormes rodeos con decenas de miles de vacunos y caballos en la tierra en disputa al norte del Apa y en Misiones que dan al ejército carne fresca y remontas.'
        },
        chacras_mandioca: {
            id: 'chacras_mandioca',
            name: 'Chacras de mandioca (cultivos estatales)',
            location: 'asuncion',
            builtAtStart: true,
            maxLevel: 3,
            startLevel: 1,
            requiredTech: null,
            buildCost: { gold: 100, yerba: 30 },
            monthlyOutput: { food: 140, manpower: 10 },
            desc: 'Mandioca, maíz y porotos cultivados por campesinos y cooperativas de mujeres alrededor de Asunción. La base del alimento diario del ejército.'
        },
        yerba_mate_forests: {
            id: 'yerba_mate_forests',
            name: 'Los yerbales (monopolio comercial del Estado)',
            location: 'misiones',
            builtAtStart: true,
            maxLevel: 3,
            startLevel: 1,
            requiredTech: null,
            buildCost: { gold: 110, yerba: 20 },
            monthlyOutput: { yerba: 80, gold: 15 },
            desc: 'Yerba mate de Misiones y de los montes al norte del Apa. El principal producto de exportación de la República y fuente de mercancías y oro.'
        },
        mechanized_estancia: {
            id: 'mechanized_estancia',
            name: 'Estancias mecanizadas y brigadas agrícolas de mujeres',
            location: 'misiones',
            builtAtStart: false,
            maxLevel: 2,
            startLevel: 0,
            requiredTech: 'womens_agrarian_brigades',
            buildCost: { gold: 200, yerba: 90 },
            monthlyOutput: { food: 240, manpower: 70 },
            desc: 'Los arados de hierro de Ybycuí y las brigadas organizadas de mujeres dan varias cosechas al año mientras los hombres están en el frente.'
        },
        meat_cannery: {
            id: 'meat_cannery',
            name: 'Fábrica de extracto de carne y conservas (método Liebig)',
            location: 'matogrosso_sur',
            builtAtStart: false,
            maxLevel: 2,
            startLevel: 0,
            requiredTech: 'liebig_meat_extract',
            buildCost: { gold: 240, yerba: 100 },
            monthlyOutput: { food: 280, gold: 30 },
            desc: 'Transforma los rodeos del Estado en carne en conserva y extracto de carne que aguantan largas marchas y fortalezas sitiadas.'
        }
    }
};
