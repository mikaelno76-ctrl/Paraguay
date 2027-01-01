// === MASTER STATE: PARAGUAY 1864 v5 (state.js) ===
// Integrerar Storkartan, Diplomatin, Elituppdragen, Slagfältet samt Teknologi, Fabriker & Jordbruk!
const STORAGE_KEY = 'PARAGUAY_CAMPAIGN_1864';

const DEFAULT_STATE = {
    date: { month: 11, year: 1864, turn: 1 },
    resources: {
        gold: 650,
        yerba: 420,
        food: 500,
        manpower: 1200,
        modern_weapons: 45,
        researchPoints: 220
    },
    unlockedTechs: [
        'flintlock_muskets',
        'smoothbore_foundry',
        'optical_telegraph',
        'river_steamers',
        'state_estancias'
    ],
    buildings: {
        ybycui_foundry: 1,
        arsenal_asuncion: 1,
        asuncion_shipyard: 1,
        valenzuela_powder_works: 1,
        textile_arsenal: 0,
        modern_powder_mill: 0,
        ironclad_shipyard: 0,
        military_rail_network: 0,
        estancias_patria: 1,
        chacras_mandioca: 1,
        yerba_mate_forests: 1,
        mechanized_estancia: 0,
        meat_cannery: 0
    },
    blockadeRioDeLaPlata: true,
    pacificRouteOpen: false,
    britishInterventionRisk: 15,
    britishIntervened: false,
    diplomacy: {
        bolivia: { name: "Bolivia", relation: 55, treaty: false, desc: "Vecino del noroeste. La llave del Chaco y de los Andes." },
        chile: { name: "Chile", relation: 65, treaty: false, desc: "Peleó una guerra contra España (islas Chincha). Controla los puertos del Pacífico." },
        peru: { name: "Perú", relation: 60, treaty: false, desc: "Fuerte escuadra del Pacífico (Huáscar). Bien dispuesto hacia el Paraguay." },
        ecuador: { name: "Ecuador", relation: 50, treaty: false, desc: "Estado andino en la costa del Pacífico." },
        colombia: { name: "Estados Unidos de Colombia", relation: 45, treaty: false, desc: "Potencia del norte (Constitución de Rionegro, 1863). Puede abrir una guerra de corso contra el Brasil." },
        venezuela: { name: "Venezuela", relation: 40, treaty: false, desc: "Controla la cuenca del Orinoco y la costa del Caribe." },
        uk: { name: "Gran Bretaña (la City de Londres)", relation: 40, treaty: false, desc: "Vende cañones Whitworth, pero al mismo tiempo financia al Brasil." },
        france: { name: "Francia", relation: 45, treaty: false, desc: "Vende fusiles rayados y uniformes, y envía asesores militares." },
        usa: { name: "Estados Unidos de América", relation: 50, treaty: false, desc: "Puede invocar la doctrina Monroe y entregar ametralladoras Gatling y carabinas Spencer." }
    },
    covert: {
        urquiza_loyalty: 45,
        urquiza_rebelled: false,
        chaco_tribes_armed: false,
        mato_grosso_tribes_armed: false,
        corrientes_spy_ring: false
    },
    provinces: {
        colombia: {
            name: "Estados Unidos de Colombia (Bogotá)", owner: "COL", garrison: 350, fort: 2,
            resources: "Café, oro y puertos del Caribe", unrest: "Tensiones federales",
            desc: "Se gobierna según la Constitución de Rionegro de 1863."
        },
        venezuela: {
            name: "Venezuela (Caracas y Orinoco)", owner: "VEN", garrison: 280, fort: 2,
            resources: "Cacao, ganado y puertos corsarios", unrest: "Secuelas de la Guerra Federal",
            desc: "Limita con el norte del Brasil a través de la selva."
        },
        ecuador: {
            name: "Ecuador (Quito y Guayaquil)", owner: "ECU", garrison: 200, fort: 2,
            resources: "Astilleros de Guayaquil y cacao", unrest: "Amenazado por la escuadra española",
            desc: "Aliado del Perú y de Chile en el Pacífico."
        },
        peru: {
            name: "Perú (Lima y Callao)", owner: "PER", garrison: 420, fort: 3,
            resources: "Riquezas del guano y fragatas blindadas", unrest: "La escuadra española en las islas Chincha",
            desc: "Simpatiza profundamente con el Paraguay."
        },
        amazonas: {
            name: "Amazonas y Grão-Pará (Manaos/Belém)", owner: "BRA", garrison: 160, fort: 1,
            resources: "Caucho, ríos y selva", unrest: "Tribus libres en la selva",
            desc: "Enorme selva que separa a Colombia y al Perú del corazón del Brasil."
        },
        bahia_nordeste: {
            name: "Nordeste del Brasil (Bahía y Recife)", owner: "BRA", garrison: 320, fort: 2,
            resources: "Plantaciones de azúcar y reclutas", unrest: "Rebeliones de esclavos y cansancio de guerra",
            desc: "La costa de plantaciones del Imperio del Brasil."
        },
        rio_janeiro: {
            name: "Río de Janeiro y Minas Gerais", owner: "BRA", garrison: 600, fort: 4,
            resources: "La corte imperial, oro y préstamos británicos", unrest: "Bastión de los banqueros de Londres",
            desc: "La capital del emperador Pedro II."
        },
        chaco_bolivia: {
            name: "Bolivia (La Paz, Sucre y Santa Cruz)", owner: "BOL", garrison: 240, fort: 2,
            resources: "Minas de plata (Potosí) y pasos andinos", unrest: "Rutas de contrabando hacia el Pacífico",
            desc: "La vía de salvación del Paraguay hacia el oeste, a través de los Andes."
        },
        chile: {
            name: "Chile (Santiago, Valparaíso y Antofagasta)", owner: "CHL", garrison: 380, fort: 3,
            resources: "Cobre, salitre y puertos del Pacífico", unrest: "Bloqueo español en Valparaíso",
            desc: "Controla los puertos comerciales del Pacífico."
        },
        matogrosso_nor: {
            name: "Norte de Mato Grosso (Cuiabá y Coimbra)", owner: "BRA", garrison: 180, fort: 2,
            resources: "Oro y polvorines (Forte Novo de Coimbra)", unrest: "¡Tribus rebeldes en la selva!",
            desc: "Provincia brasileña con ricos depósitos de pólvora."
        },
        matogrosso_sur: {
            name: "La tierra al norte del Apa (en disputa en 1864)", owner: "PAR", garrison: 200, fort: 1,
            resources: "Ganado y yerba mate (+45 mercancías)", unrest: "Exploradores guaraníes y guaicurúes",
            desc: "Zona fronteriza en disputa entre el río Apa y el río Miranda."
        },
        formosa: {
            name: "Formosa y Gran Chaco (¡paraguayo en 1864!)", owner: "PAR", garrison: 150, fort: 1,
            resources: "Madera de quebracho y tierras vírgenes (+25 mercancías)", unrest: "Guerreros tobas y guaicurúes",
            desc: "Territorio paraguayo entre el río Pilcomayo y el río Bermejo."
        },
        asuncion: {
            name: "Asunción, Ybycuí y Humaitá (Paraguay)", owner: "PAR", garrison: 450, fort: 3,
            resources: "Fundición de hierro (Ybycuí), astillero y arsenales", unrest: "Tranquila (movilización total)",
            desc: "El corazón de la República, con la fundición de Ybycuí y el cerrojo del río en Humaitá."
        },
        misiones: {
            name: "Misiones (¡paraguayo en 1864!)", owner: "PAR", garrison: 250, fort: 1,
            resources: "Plantaciones de yerba mate (+40 mercancías)", unrest: "Patrullas de frontera en el río Uruguay",
            desc: "Corredor estratégico al sur del río Paraná."
        },
        corrientes: {
            name: "Corrientes (Argentina)", owner: "ARG", garrison: 320, fort: 2,
            resources: "Puertos de río y caballos de caballería", unrest: "Rebeldes federales (contra Mitre)",
            desc: "Provincia argentina que controla el recodo del Paraná."
        },
        entrerios: {
            name: "Entre Ríos (general Urquiza)", owner: "ARG", garrison: 380, fort: 2,
            resources: "Caballería de élite y ganado", unrest: "Urquiza vacila (lealtad: 45%)",
            desc: "Gobernada por el caudillo Justo José de Urquiza."
        },
        riogrande: {
            name: "Rio Grande do Sul (Porto Alegre y Uruguayana)", owner: "BRA", garrison: 400, fort: 2,
            resources: "Caja de guerra, ganado y depósitos", unrest: "La herencia de la República Farroupilha",
            desc: "Zona de concentración militar del sur del Brasil."
        },
        uruguay: {
            name: "Uruguay (Montevideo y Paysandú)", owner: "ALLY", garrison: 300, fort: 3,
            resources: "Costa atlántica y boca del río", unrest: "¡El gobierno blanco, sitiado!",
            desc: "Nuestros aliados del Partido Blanco defienden Paysandú y Montevideo."
        },
        buenos_aires: {
            name: "Buenos Aires y la Pampa (Bartolomé Mitre)", owner: "ARG", garrison: 520, fort: 3,
            resources: "Rentas de aduana, flota mercante y capital británico", unrest: "Malones mapuches y ranqueles en el sur",
            desc: "El bastión del presidente Bartolomé Mitre en el Río de la Plata."
        }
    },
    customPolygonPoints: {},
    mapBgImage: "assets/karta1864.jpg",
    relics: [],
    eliteSquad: {
        hp: 100,
        maxHp: 100,
        stamina: 100,
        ammo: 12,
        veterancy: 1
    },
    activeBattle: null,
    activeEliteMission: {
        id: "amazon_weapons",
        title: "El sendero de la selva a Mato Grosso",
        description: "Lleva fusiles por la selva a las tribus rebeldes, vuela depósitos brasileños y explora la ruina antiquísima de las montañas.",
        weaponsCarried: 15
    },
    log: [
        "Noviembre de 1864: ¡Las 5 pantallas principales (Gran mapa, Diplomacia, Tecnología/Industria, Misiones de élite 3D y Campo de batalla) están ahora conectadas!",
        "Consejo: visita «Tecnología e industria» para investigar armas nuevas y desbloquear unidades de élite para el campo de batalla."
    ]
};

window.GameState = {
    data: null,

    init: function() {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                this.data = Object.assign({}, DEFAULT_STATE, parsed);
                this.data.resources = Object.assign({}, DEFAULT_STATE.resources, parsed.resources || {});
                this.data.buildings = Object.assign({}, DEFAULT_STATE.buildings, parsed.buildings || {});
                this.data.provinces = Object.assign({}, DEFAULT_STATE.provinces, parsed.provinces || {});
                for (let pk in DEFAULT_STATE.provinces) {
                    if (!this.data.provinces[pk]) {
                        this.data.provinces[pk] = JSON.parse(JSON.stringify(DEFAULT_STATE.provinces[pk]));
                    }
                }
                this.data.covert = Object.assign({}, DEFAULT_STATE.covert, parsed.covert || {});
                this.data.diplomacy = Object.assign({}, DEFAULT_STATE.diplomacy, parsed.diplomacy || {});
                // Namn och beskrivningar hör till spelets språk, inte till sparfilen
                ['provinces', 'diplomacy'].forEach(del => Object.keys(DEFAULT_STATE[del]).forEach(k => ['name', 'resources', 'desc'].concat(k === 'entrerios' ? [] : ['unrest']).forEach(f => { if (this.data[del][k] && typeof DEFAULT_STATE[del][k][f] === 'string') this.data[del][k][f] = DEFAULT_STATE[del][k][f]; })));
                this.data.eliteSquad = Object.assign({}, DEFAULT_STATE.eliteSquad, parsed.eliteSquad || {});
                this.data.customPolygonPoints = parsed.customPolygonPoints || {};
                if (!Array.isArray(this.data.relics)) this.data.relics = [];
                if (!Array.isArray(this.data.unlockedTechs)) {
                    this.data.unlockedTechs = [...DEFAULT_STATE.unlockedTechs];
                }
            } catch (e) {
                this.data = JSON.parse(JSON.stringify(DEFAULT_STATE));
            }
        } else {
            this.data = JSON.parse(JSON.stringify(DEFAULT_STATE));
            this.save();
        }
        this.updateTradeRouteStatus();
        return this.data;
    },

    save: function() {
        this.updateTradeRouteStatus();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
    },

    reset: function() {
        localStorage.removeItem(STORAGE_KEY);
        this.init();
        window.location.reload();
    },

    updateTradeRouteStatus: function() {
        if (!this.data) return;
        const bolOk = this.data.diplomacy.bolivia && (this.data.diplomacy.bolivia.treaty || this.data.diplomacy.bolivia.relation >= 75);
        const pacOk = (this.data.diplomacy.chile && (this.data.diplomacy.chile.treaty || this.data.diplomacy.chile.relation >= 80)) ||
                      (this.data.diplomacy.peru && (this.data.diplomacy.peru.treaty || this.data.diplomacy.peru.relation >= 80));
        this.data.pacificRouteOpen = (bolOk && pacOk) || !this.data.blockadeRioDeLaPlata;
        if (this.data.provinces.entrerios) {
            if (this.data.covert.urquiza_rebelled) {
                this.data.provinces.entrerios.unrest = "ALIADA (¡Urquiza en rebelión contra Mitre!)";
            } else {
                this.data.provinces.entrerios.unrest = "Urquiza (" + this.data.covert.urquiza_loyalty + "% hacia la rebelión)";
            }
        }
    },

    addRelic: function(relicObj) {
        if (!this.data.relics.some(r => r.id === relicObj.id)) {
            this.data.relics.push(relicObj);
            this.addLog("RELIQUIA MÍTICA RECUPERADA: " + relicObj.name + " (" + relicObj.bonus + ")!");
            this.save();
            return true;
        }
        return false;
    },

    addLog: function(msg) {
        const mNames = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
        const stamp = mNames[this.data.date.month - 1] + " " + this.data.date.year;
        this.data.log.unshift(stamp + ": " + msg);
        if (this.data.log.length > 35) this.data.log.pop();
        this.save();
    },

    nextTurn: function() {
        this.data.date.month++;
        if (this.data.date.month > 12) {
            this.data.date.month = 1;
            this.data.date.year++;
        }
        this.data.date.turn++;

        let parCount = 0;
        for (let k in this.data.provinces) {
            if (this.data.provinces[k].owner === "PAR") parCount++;
        }

        const b = this.data.buildings || {};
        const goldGain = parCount * 25 + (b.asuncion_shipyard || 1) * 20 + (b.textile_arsenal || 0) * 45 + (b.military_rail_network || 0) * 50;
        const yerbaGain = parCount * 25 + (b.yerba_mate_forests || 1) * 40;
        const foodGain = (b.estancias_patria || 1) * 60 + (b.chacras_mandioca || 1) * 70 + (b.mechanized_estancia || 0) * 120 + (b.meat_cannery || 0) * 140;
        const weapGain = (b.ybycui_foundry || 1) * 6 + (b.arsenal_asuncion || 1) * 8 + (b.modern_powder_mill || 0) * 15 + (b.ironclad_shipyard || 0) * 15;
        const rpGain = 25 + (b.ybycui_foundry || 1) * 10 + (b.arsenal_asuncion || 1) * 12 + (b.asuncion_shipyard || 1) * 8 + (b.ironclad_shipyard || 0) * 20;
        const manGain = parCount * 20 + (b.mechanized_estancia || 0) * 35;

        this.data.resources.gold += goldGain;
        this.data.resources.yerba += yerbaGain;
        this.data.resources.food = (this.data.resources.food || 400) + foodGain;
        this.data.resources.modern_weapons += weapGain;
        this.data.resources.researchPoints = (this.data.resources.researchPoints || 150) + rpGain;
        this.data.resources.manpower += manGain;

        this.data.eliteSquad.hp = Math.min(this.data.eliteSquad.maxHp, this.data.eliteSquad.hp + 20);
        this.data.eliteSquad.stamina = 100;

        let extraMsg = ` Industria y agricultura: +${weapGain} armas, +${rpGain} investigación, +${foodGain} alimentos.`;
        if (this.data.pacificRouteOpen) {
            this.data.resources.gold += 45;
            extraMsg += " Ruta andina: +45 de oro.";
        }
        if (this.data.covert.mato_grosso_tribes_armed && this.data.provinces.matogrosso_nor.owner === "BRA") {
            this.data.provinces.matogrosso_nor.garrison = Math.max(30, this.data.provinces.matogrosso_nor.garrison - 25);
            extraMsg += " Incursiones de tribus en Mato Grosso (-25 BRA).";
        }
        if (this.data.covert.chaco_tribes_armed && this.data.provinces.corrientes.owner === "ARG") {
            this.data.provinces.corrientes.garrison = Math.max(40, this.data.provinces.corrientes.garrison - 20);
            extraMsg += " Incursiones guaicurúes en Corrientes (-20 ARG).";
        }

        if (parCount >= 5 || this.data.covert.urquiza_rebelled) {
            this.data.britishInterventionRisk = Math.min(100, (this.data.britishInterventionRisk || 15) + 8);
            if (this.data.britishInterventionRisk >= 70 && !this.data.britishIntervened) {
                extraMsg += " [AVISO: Los banqueros de la City de Londres amenazan con una intervención británica (" + this.data.britishInterventionRisk + "%)]";
            }
        }

        this.addLog("Nuevo mes. +" + goldGain + " de oro, +" + yerbaGain + " mercancías." + extraMsg);
        this.save();
    }
};

window.GameState.init();
