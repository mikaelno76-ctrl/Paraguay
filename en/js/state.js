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
        bolivia: { name: "Bolivia", relation: 55, treaty: false, desc: "Neighbour to the north-west. The key through the Chaco and up into the Andes." },
        chile: { name: "Chile", relation: 65, treaty: false, desc: "Fought a war against Spain (the Chincha Islands). Controls the Pacific ports." },
        peru: { name: "Peru", relation: 60, treaty: false, desc: "Strong Pacific fleet (Huáscar). Well disposed towards Paraguay." },
        ecuador: { name: "Ecuador", relation: 50, treaty: false, desc: "Andean state along the Pacific coast." },
        colombia: { name: "The United States of Colombia", relation: 45, treaty: false, desc: "Northern great power (the Rionegro Constitution of 1863). Can open a privateering war against Brazil." },
        venezuela: { name: "Venezuela", relation: 40, treaty: false, desc: "Controls the Orinoco basin and the Caribbean coast." },
        uk: { name: "Great Britain (City of London)", relation: 40, treaty: false, desc: "Sells Whitworth guns, but finances Brazil at the same time." },
        france: { name: "France", relation: 45, treaty: false, desc: "Sells rifles and uniforms, and sends military advisers." },
        usa: { name: "North America (USA)", relation: 50, treaty: false, desc: "Can invoke the Monroe Doctrine and deliver Gatling guns & Spencer carbines." }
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
            name: "The United States of Colombia (Bogotá)", owner: "COL", garrison: 350, fort: 2,
            resources: "Coffee, Gold & Caribbean ports", unrest: "Federal tensions",
            desc: "Governed under the Rionegro Constitution of 1863."
        },
        venezuela: {
            name: "Venezuela (Caracas & Orinoco)", owner: "VEN", garrison: 280, fort: 2,
            resources: "Cocoa, Cattle & Privateer ports", unrest: "Aftermath of the Federal War",
            desc: "Borders northern Brazil through the rainforest."
        },
        ecuador: {
            name: "Ecuador (Quito & Guayaquil)", owner: "ECU", garrison: 200, fort: 2,
            resources: "Shipyards at Guayaquil & Cocoa", unrest: "Threatened by the Spanish fleet",
            desc: "Allied with Peru and Chile in the Pacific."
        },
        peru: {
            name: "Peru (Lima & Callao)", owner: "PER", garrison: 420, fort: 3,
            resources: "Guano riches & Armoured frigates", unrest: "The Spanish fleet at the Chincha Islands",
            desc: "Sympathises deeply with Paraguay."
        },
        amazonas: {
            name: "The Amazon & Grão-Pará (Manaus/Belém)", owner: "BRA", garrison: 160, fort: 1,
            resources: "Rubber, River routes & Jungle", unrest: "Free tribes in the rainforest",
            desc: "Enormous rainforest that separates Colombia and Peru from the heart of Brazil."
        },
        bahia_nordeste: {
            name: "North-Eastern Brazil (Bahia & Recife)", owner: "BRA", garrison: 320, fort: 2,
            resources: "Sugar plantations & Recruits", unrest: "Slave revolts & war-weariness",
            desc: "The plantation coast of the Empire of Brazil."
        },
        rio_janeiro: {
            name: "Rio de Janeiro & Minas Gerais", owner: "BRA", garrison: 600, fort: 4,
            resources: "The Imperial court, Gold & British loans", unrest: "Stronghold of the London banks",
            desc: "The capital of Emperor Pedro II."
        },
        chaco_bolivia: {
            name: "Bolivia (La Paz, Sucre & Santa Cruz)", owner: "BOL", garrison: 240, fort: 2,
            resources: "Silver mines (Potosí) & Andean passes", unrest: "Smuggling routes towards the Pacific",
            desc: "Paraguay's lifeline westwards across the Andes."
        },
        chile: {
            name: "Chile (Santiago, Valparaíso & Antofagasta)", owner: "CHL", garrison: 380, fort: 3,
            resources: "Copper, Saltpetre & Pacific ports", unrest: "Spanish blockade at Valparaíso",
            desc: "Controls the trading ports on the Pacific."
        },
        matogrosso_nor: {
            name: "Northern Mato Grosso (Cuiabá & Coimbra)", owner: "BRA", garrison: 180, fort: 2,
            resources: "Gold & Powder stores (Forte Novo de Coimbra)", unrest: "Rebellious tribes in the jungle!",
            desc: "Brazilian province with rich powder stores."
        },
        matogrosso_sur: {
            name: "The land north of the Apa (disputed in 1864)", owner: "PAR", garrison: 200, fort: 1,
            resources: "Cattle & Yerba Mate (+45 Goods)", unrest: "Guaraní/Guaicurú scouts",
            desc: "Disputed border area between the Río Apa and the Río Miranda."
        },
        formosa: {
            name: "Formosa & Gran Chaco (Paraguayan in 1864!)", owner: "PAR", garrison: 150, fort: 1,
            resources: "Quebracho timber & Wilderness (+25 Goods)", unrest: "Toba/Guaicurú warriors",
            desc: "Paraguayan territory between the Río Pilcomayo and the Río Bermejo."
        },
        asuncion: {
            name: "Asunción, Ybycuí & Humaitá (Paraguay)", owner: "PAR", garrison: 450, fort: 3,
            resources: "Ironworks (Ybycuí), Shipyards & Arsenals", unrest: "Calm (Total mobilisation)",
            desc: "The heart of the Republic, with the iron foundry at Ybycuí and the river lock at Humaitá."
        },
        misiones: {
            name: "Misiones (Paraguayan in 1864!)", owner: "PAR", garrison: 250, fort: 1,
            resources: "Yerba Mate plantations (+40 Goods)", unrest: "Border patrols on the River Uruguay",
            desc: "Strategic corridor south of the Paraná."
        },
        corrientes: {
            name: "Corrientes (Argentina)", owner: "ARG", garrison: 320, fort: 2,
            resources: "River ports & Cavalry horses", unrest: "Federal rebels (Anti-Mitre)",
            desc: "Argentine province that controls the bend of the Paraná."
        },
        entrerios: {
            name: "Entre Ríos (General Urquiza)", owner: "ARG", garrison: 380, fort: 2,
            resources: "Elite cavalry & Cattle", unrest: "Urquiza wavers (Loyalty: 45%)",
            desc: "Ruled by the caudillo Justo José de Urquiza."
        },
        riogrande: {
            name: "Rio Grande do Sul (Porto Alegre & Uruguaiana)", owner: "BRA", garrison: 400, fort: 2,
            resources: "War chest, Cattle & Stores", unrest: "The legacy of the Farrapos republic",
            desc: "Brazil's southern military assembly area."
        },
        uruguay: {
            name: "Uruguay (Montevideo & Paysandú)", owner: "ALLY", garrison: 300, fort: 3,
            resources: "Atlantic coast & River mouth", unrest: "The Blanco government under siege!",
            desc: "Our allies in the Blanco party defend Paysandú and Montevideo."
        },
        buenos_aires: {
            name: "Buenos Aires & the Pampas (Bartolomé Mitre)", owner: "ARG", garrison: 520, fort: 3,
            resources: "Customs revenue, Merchant fleet & British capital", unrest: "Mapuche/Ranquel raids in the south",
            desc: "President Bartolomé Mitre's stronghold on the Río de la Plata."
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
        title: "The jungle path to Mato Grosso",
        description: "Carry rifles through the jungle to rebellious tribes, blow up Brazilian depots and explore the ancient ruin in the mountains.",
        weaponsCarried: 15
    },
    log: [
        "November 1864: All 5 main views (Big Map, Diplomacy, Technology/Industry, Elite Missions 3D and the Battlefield) are now linked together!",
        "Tip: Visit 'Technology & Industry' to research new weapons and unlock elite units for the Battlefield."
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
                this.data.provinces.entrerios.unrest = "ALLIED (Urquiza in revolt against Mitre!)";
            } else {
                this.data.provinces.entrerios.unrest = "Urquiza (" + this.data.covert.urquiza_loyalty + "% towards revolt)";
            }
        }
    },

    addRelic: function(relicObj) {
        if (!this.data.relics.some(r => r.id === relicObj.id)) {
            this.data.relics.push(relicObj);
            this.addLog("MYTHICAL RELIC RECOVERED: " + relicObj.name + " (" + relicObj.bonus + ")!");
            this.save();
            return true;
        }
        return false;
    },

    addLog: function(msg) {
        const mNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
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

        let extraMsg = ` Industry & Farming: +${weapGain} Weapons, +${rpGain} Research, +${foodGain} Food.`;
        if (this.data.pacificRouteOpen) {
            this.data.resources.gold += 45;
            extraMsg += " The Andean route: +45 Gold.";
        }
        if (this.data.covert.mato_grosso_tribes_armed && this.data.provinces.matogrosso_nor.owner === "BRA") {
            this.data.provinces.matogrosso_nor.garrison = Math.max(30, this.data.provinces.matogrosso_nor.garrison - 25);
            extraMsg += " Tribal raids in Mato Grosso (-25 BRA)!";
        }
        if (this.data.covert.chaco_tribes_armed && this.data.provinces.corrientes.owner === "ARG") {
            this.data.provinces.corrientes.garrison = Math.max(40, this.data.provinces.corrientes.garrison - 20);
            extraMsg += " Guaicurú raids in Corrientes (-20 ARG)!";
        }

        if (parCount >= 5 || this.data.covert.urquiza_rebelled) {
            this.data.britishInterventionRisk = Math.min(100, (this.data.britishInterventionRisk || 15) + 8);
            if (this.data.britishInterventionRisk >= 70 && !this.data.britishIntervened) {
                extraMsg += " [WARNING: The bankers of the City of London threaten British intervention (" + this.data.britishInterventionRisk + "%)]";
            }
        }

        this.addLog("New month. +" + goldGain + " Gold, +" + yerbaGain + " Goods." + extraMsg);
        this.save();
    }
};

window.GameState.init();
