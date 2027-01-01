// === DATABLAD 2: TRUPPKATALOG, BEFÄLHAVARE & ENHETSSTATISTIK v6 (data_trupper.js) ===
// Expanderad för 1864-start + forskning. Innehåller:
// - Autentiska och påhittade befälhavare med egenskaper
// - Erfarenhetssystem (veteranbonusar efter slag)
// - Rika stats för strateginördar (morale, accuracy, shock, cohesion, etc.)
// - Starttrupper + researchbara för alla huvudfaktioner

window.DataTrupper = {
    commanders: {
        lopez: {
            id: 'lopez',
            name: 'Marshal Francisco Solano López',
            faction: 'PAR',
            rank: 'Mariscal',
            portrait: 'portraits/commanders/lopez.jpg',
            traits: ['inspiring', 'stubborn', 'centralised_command'],
            bonuses: { morale: +12, cohesion: +8, initiative: +1 },
            desc: 'Paraguay\'s commander-in-chief. His personal presence raises morale, but he can be inflexible.'
        },
        diaz: {
            id: 'diaz',
            name: 'General José Eduvigis Díaz',
            faction: 'PAR',
            rank: 'Brigadier',
            portrait: 'portraits/commanders/diaz.jpg',
            traits: ['aggressive', 'master_of_defence', 'artillery_instinct'],
            bonuses: { defense: +15, artillery_accuracy: +10, morale: +8 },
            desc: 'Hero of Curupayty. Excellent in defence and in coordinating artillery.'
        },
        robles: {
            id: 'robles',
            name: 'General Wenceslao Robles',
            faction: 'PAR',
            rank: 'General',
            portrait: 'portraits/commanders/robles.jpg',
            traits: ['river_warrior', 'offensive'],
            bonuses: { movement: +1, shock: +8, naval_support: +5 },
            desc: 'Led the invasion of Corrientes. Strong in river operations.'
        },
        barrios: {
            id: 'barrios',
            name: 'Colonel Vicente Barrios',
            faction: 'PAR',
            rank: 'Coronel',
            portrait: 'portraits/commanders/barrios.jpg',
            traits: ['jungle_expert', 'swift_manoeuvre'],
            bonuses: { movement: +1, stealth: +10, guerrilla: +5 },
            desc: 'Led the column against Mato Grosso. Good in difficult terrain.'
        },
        takeda: {
            id: 'takeda',
            name: '”Sensei” Takeda Hiroshi',
            faction: 'PAR',
            rank: 'Samurai & Close-Combat Master (Santiago)',
            portrait: 'portraits/takeda.jpg',
            traits: ['kenjutsu', 'tamahagane_steel', 'deadly_close_combat'],
            bonuses: { shock: +22, morale: +12, defense: +10 },
            desc: 'Former samurai recruited in a tavern in Santiago through the alliance with Chile. Gives Paraguayan troops deadly striking power with machete, sabre and bayonet.'
        },
        caxias: {
            id: 'caxias',
            name: 'Duque de Caxias',
            faction: 'BRA',
            rank: 'Marechal',
            portrait: 'portraits/commanders/caxias.jpg',
            traits: ['methodical', 'master_of_logistics', 'discipline'],
            bonuses: { cohesion: +12, supply_efficiency: +10, defense: +5 },
            desc: 'Brazil\'s foremost field marshal. Slow but extremely reliable.'
        },
        osorio: {
            id: 'osorio',
            name: 'General Osório',
            faction: 'BRA',
            rank: 'General',
            portrait: 'portraits/commanders/osorio.jpg',
            traits: ['cavalryman', 'bold'],
            bonuses: { shock: +12, cavalry_charge: +15, morale: +6 },
            desc: 'Aggressive Brazilian commander, excellent with cavalry.'
        },
        mitre: {
            id: 'mitre',
            name: 'President Bartolomé Mitre',
            faction: 'ARG',
            rank: 'General',
            portrait: 'portraits/commanders/mitre.jpg',
            traits: ['political_commander', 'defensive'],
            bonuses: { morale: +5, defense: +8 },
            desc: 'Argentina\'s president and commander-in-chief. More a politician than a true field general.'
        },
        flores: {
            id: 'flores',
            name: 'General Venancio Flores',
            faction: 'URU',
            rank: 'General',
            portrait: 'portraits/commanders/flores.jpg',
            traits: ['partisan', 'fast'],
            bonuses: { movement: +1, initiative: +2, morale: +4 },
            desc: 'Uruguay\'s Colorado leader. A small force but mobile.'
        }
    },

    units: {
        // ==================== PARAGUAY START 1864 ====================
        par_line: {
            id: 'par_line',
            name: 'Batallón de Línea',
            faction: 'PAR',
            availableFromStart: true,
            requiredTech: null,
            requiredBuilding: 'barracks_asuncion',
            category: 'infantry',
            preferredCommander: 'diaz',
            cost: { gold: 50, manpower: 520, food: 40, modern_weapons: 0 },
            stats: {
                men: 480, women: 40,
                muskets: 380, rifles: 100, repeaters: 0,
                machetes: 480, cannons: 0, whitworths: 0, gatlings: 0,
                movePoints: 3, range: 1,
                defenseBase: 5, attackBase: 4, accuracy: 55, shock: 40,
                cohesion: 70, moraleBase: 75, experienceGain: 8,
                foodConsumptionPerMonth: 15
            },
            desc: 'The backbone of the army. Disciplined soldiers in red shirts.'
        },
        par_line_2: {
            id: 'par_line_2',
            name: '2nd Line Battalion',
            faction: 'PAR',
            availableFromStart: true,
            requiredTech: null,
            category: 'infantry',
            preferredCommander: 'robles',
            cost: { gold: 48, manpower: 500, food: 38, modern_weapons: 0 },
            stats: {
                men: 460, women: 35,
                muskets: 400, rifles: 60, repeaters: 0,
                machetes: 460, cannons: 0, whitworths: 0, gatlings: 0,
                movePoints: 3, range: 1,
                defenseBase: 5, attackBase: 4, accuracy: 52, shock: 38,
                cohesion: 68, moraleBase: 72, experienceGain: 8,
                foodConsumptionPerMonth: 14
            },
            desc: 'A further line battalion from the mobilisation of 1864.'
        },
        par_cavalry: {
            id: 'par_cavalry',
            name: 'Regimiento de Caballería',
            faction: 'PAR',
            availableFromStart: true,
            requiredTech: null,
            requiredBuilding: 'cavalry_estancia',
            category: 'cavalry',
            preferredCommander: 'barrios',
            cost: { gold: 70, manpower: 380, food: 55, modern_weapons: 5 },
            stats: {
                men: 360, women: 0,
                muskets: 100, rifles: 80, repeaters: 0,
                machetes: 360, cannons: 0, whitworths: 0, gatlings: 0,
                movePoints: 5, range: 1,
                defenseBase: 3, attackBase: 6, accuracy: 48, shock: 65,
                cohesion: 60, moraleBase: 78, experienceGain: 10,
                foodConsumptionPerMonth: 20
            },
            desc: 'Regular cavalry with lances and machetes. Strong shock.'
        },
        par_aca_caraya: {
            id: 'par_aca_caraya',
            name: 'Regimiento Acá Carayá',
            faction: 'PAR',
            availableFromStart: true,
            requiredTech: null,
            requiredBuilding: 'cavalry_estancia',
            category: 'cavalry',
            preferredCommander: 'lopez',
            cost: { gold: 90, manpower: 320, food: 60, modern_weapons: 10 },
            stats: {
                men: 320, women: 0,
                muskets: 80, rifles: 160, repeaters: 0,
                machetes: 320, cannons: 0, whitworths: 0, gatlings: 0,
                movePoints: 5, range: 1,
                defenseBase: 4, attackBase: 7, accuracy: 58, shock: 75,
                cohesion: 80, moraleBase: 85, experienceGain: 12,
                foodConsumptionPerMonth: 22
            },
            desc: 'Elite cavalry and the President\'s escort, with howler-monkey helmets.'
        },
        par_militia: {
            id: 'par_militia',
            name: 'Guardia Nacional / Militia',
            faction: 'PAR',
            availableFromStart: true,
            requiredTech: null,
            category: 'militia',
            preferredCommander: null,
            cost: { gold: 25, manpower: 600, food: 30, modern_weapons: 0 },
            stats: {
                men: 420, women: 180,
                muskets: 350, rifles: 20, repeaters: 0,
                machetes: 600, cannons: 0, whitworths: 0, gatlings: 0,
                movePoints: 2, range: 1,
                defenseBase: 3, attackBase: 3, accuracy: 40, shock: 30,
                cohesion: 45, moraleBase: 60, experienceGain: 6,
                foodConsumptionPerMonth: 12
            },
            desc: 'Mobilised militia. Cheap but weaker than the line. Can become veterans.'
        },
        par_artillery: {
            id: 'par_artillery',
            name: 'Ybycuí Artillery Battery',
            faction: 'PAR',
            availableFromStart: true,
            requiredTech: 'smoothbore_foundry',
            requiredBuilding: 'ybycui_foundry',
            category: 'artillery',
            preferredCommander: 'diaz',
            cost: { gold: 120, manpower: 165, food: 30, modern_weapons: 15 },
            stats: {
                men: 140, women: 25,
                muskets: 60, rifles: 20, repeaters: 0,
                machetes: 100, cannons: 12, whitworths: 2, gatlings: 0,
                movePoints: 2, range: 3,
                defenseBase: 3, attackBase: 8, accuracy: 62, shock: 20,
                cohesion: 65, moraleBase: 70, experienceGain: 9,
                foodConsumptionPerMonth: 12
            },
            desc: 'Locally cast guns, including the giant gun El Cristiano.'
        },
        par_ironclad: {
            id: 'par_ironclad',
            name: 'The Steam Corvette Tacuarí',
            faction: 'PAR',
            availableFromStart: true,
            requiredTech: 'river_steamers',
            requiredBuilding: 'asuncion_shipyard',
            category: 'naval',
            preferredCommander: 'robles',
            cost: { gold: 180, manpower: 180, food: 35, modern_weapons: 25 },
            stats: {
                men: 180, women: 0,
                muskets: 60, rifles: 80, repeaters: 0,
                machetes: 150, cannons: 8, whitworths: 2, gatlings: 0,
                movePoints: 4, range: 2,
                navalOnly: true,
                defenseBase: 7, attackBase: 6, accuracy: 60, shock: 15,
                cohesion: 75, moraleBase: 80, experienceGain: 7,
                foodConsumptionPerMonth: 14
            },
            desc: 'Paraguay\'s flagship on the river.'
        },

        // ==================== PARAGUAY RESEARCHBARA ====================
        par_residentas: {
            id: 'par_residentas',
            name: 'Las Residentas',
            faction: 'PAR',
            availableFromStart: false,
            requiredTech: 'womens_agrarian_brigades',
            requiredBuilding: 'mechanized_estancia',
            category: 'militia',
            cost: { gold: 30, manpower: 450, food: 25, modern_weapons: 0 },
            stats: {
                men: 90, women: 360,
                muskets: 210, rifles: 40, repeaters: 0,
                machetes: 450, cannons: 0, whitworths: 0, gatlings: 0,
                movePoints: 3, range: 1,
                defenseBase: 6, attackBase: 4, accuracy: 50, shock: 35,
                cohesion: 70, moraleBase: 82, experienceGain: 10,
                foodConsumptionPerMonth: 10
            },
            desc: 'The women who followed the army. They cooked, carried and nursed, and defended themselves when the camp was attacked. Units next to them get back some of their wounded every round.'
        },
        par_whitworth_battery: {
            id: 'par_whitworth_battery',
            name: 'Whitworth & Krupp Battery',
            faction: 'PAR',
            availableFromStart: false,
            requiredTech: 'whitworth_rifled_artillery',
            requiredBuilding: 'arsenal_asuncion',
            category: 'artillery',
            cost: { gold: 200, manpower: 160, food: 35, modern_weapons: 40 },
            stats: {
                men: 145, women: 15,
                muskets: 0, rifles: 80, repeaters: 0,
                machetes: 80, cannons: 4, whitworths: 12, gatlings: 0,
                movePoints: 2, range: 4,
                defenseBase: 4, attackBase: 10, accuracy: 78, shock: 25,
                cohesion: 72, moraleBase: 75, experienceGain: 11,
                foodConsumptionPerMonth: 14
            },
            desc: 'Rifled precision guns with long range.'
        },
        par_repeater_cavalry: {
            id: 'par_repeater_cavalry',
            name: 'Escuadrón Andino (Spencer)',
            faction: 'PAR',
            availableFromStart: false,
            requiredTech: 'spencer_repeating_rifles',
            requiredBuilding: 'cavalry_estancia',
            category: 'cavalry',
            cost: { gold: 160, manpower: 300, food: 55, modern_weapons: 35 },
            stats: {
                men: 300, women: 0,
                muskets: 0, rifles: 50, repeaters: 250,
                machetes: 300, cannons: 0, whitworths: 0, gatlings: 0,
                movePoints: 5, range: 1,
                defenseBase: 5, attackBase: 8, accuracy: 70, shock: 70,
                cohesion: 75, moraleBase: 80, experienceGain: 12,
                foodConsumptionPerMonth: 20
            },
            desc: 'Cavalry with repeating carbines. Extreme firepower.'
        },
        par_torpedo_canoes: {
            id: 'par_torpedo_canoes',
            name: 'Torpedo Canoes & Chatas',
            faction: 'PAR',
            availableFromStart: false,
            requiredTech: 'spar_torpedoes',
            requiredBuilding: 'asuncion_shipyard',
            category: 'naval',
            cost: { gold: 85, manpower: 120, food: 20, modern_weapons: 15 },
            stats: {
                men: 120, women: 0,
                muskets: 20, rifles: 40, repeaters: 0,
                machetes: 120, cannons: 2, whitworths: 0, gatlings: 0,
                movePoints: 4, range: 1,
                navalOnly: true,
                defenseBase: 5, attackBase: 9, accuracy: 55, shock: 40,
                cohesion: 68, moraleBase: 78, experienceGain: 10,
                foodConsumptionPerMonth: 8
            },
            desc: 'Night-time ironclad hunters with spar torpedoes.'
        },
        par_gatling_battery: {
            id: 'par_gatling_battery',
            name: 'The Gatling Gun Company',
            faction: 'PAR',
            availableFromStart: false,
            requiredTech: 'gatling_gun_tech',
            requiredBuilding: 'arsenal_asuncion',
            category: 'artillery',
            cost: { gold: 240, manpower: 140, food: 30, modern_weapons: 55 },
            stats: {
                men: 120, women: 20,
                muskets: 0, rifles: 60, repeaters: 60,
                machetes: 100, cannons: 0, whitworths: 2, gatlings: 10,
                movePoints: 3, range: 2,
                defenseBase: 6, attackBase: 12, accuracy: 65, shock: 30,
                cohesion: 70, moraleBase: 76, experienceGain: 10,
                foodConsumptionPerMonth: 12
            },
            desc: 'Experimental wall of fire. Devastating in defence.'
        },

        // ==================== TILLÄGG: ENHETER SOM TEKNIKTRÄDET LOVAR ====================
        par_true_ironclad: {
            id: 'par_true_ironclad',
            name: 'Armoured Monitor (Paraguayan)',
            faction: 'PAR',
            availableFromStart: false,
            requiredTech: 'ironclad_hulls',
            requiredBuilding: 'ironclad_shipyard',
            category: 'naval',
            cost: { gold: 300, manpower: 200, food: 35, modern_weapons: 45 },
            stats: {
                men: 200, women: 0,
                muskets: 0, rifles: 60, repeaters: 0,
                machetes: 100, cannons: 6, whitworths: 4, gatlings: 0,
                movePoints: 3, range: 3,
                navalOnly: true,
                defenseBase: 10, attackBase: 9, accuracy: 62, shock: 20,
                cohesion: 80, moraleBase: 82, experienceGain: 8,
                foodConsumptionPerMonth: 16
            },
            desc: 'Locally built armoured monitor with rolled iron plate. Withstands fire that wooden ships do not survive.'
        },
        par_guardia_elite: {
            id: 'par_guardia_elite',
            name: 'Guardia de Élite (Breech-Loaders)',
            faction: 'PAR',
            availableFromStart: false,
            requiredTech: 'breechloading_rifles',
            category: 'infantry',
            cost: { gold: 110, manpower: 420, food: 45, modern_weapons: 40 },
            stats: {
                men: 400, women: 0,
                muskets: 0, rifles: 200, repeaters: 120,
                machetes: 400, cannons: 0, whitworths: 0, gatlings: 0,
                movePoints: 3, range: 2,
                defenseBase: 7, attackBase: 8, accuracy: 72, shock: 50,
                cohesion: 82, moraleBase: 88, experienceGain: 11,
                foodConsumptionPerMonth: 16
            },
            desc: 'Hand-picked elite infantry with breech-loading rifles. Superior firepower.'
        },
        par_armored_train: {
            id: 'par_armored_train',
            name: 'Armoured Train (the Humaitá Line)',
            faction: 'PAR',
            availableFromStart: false,
            requiredTech: 'armored_war_trains',
            requiredBuilding: 'military_rail_network',
            category: 'artillery',
            cost: { gold: 280, manpower: 150, food: 30, modern_weapons: 50 },
            stats: {
                men: 130, women: 10,
                muskets: 0, rifles: 60, repeaters: 0,
                machetes: 60, cannons: 8, whitworths: 2, gatlings: 0,
                movePoints: 4, range: 3,
                defenseBase: 8, attackBase: 10, accuracy: 60, shock: 40,
                cohesion: 75, moraleBase: 78, experienceGain: 9,
                foodConsumptionPerMonth: 14
            },
            desc: 'Armoured artillery train that quickly moves firepower along the railway.'
        },
        par_rocket_corps: {
            id: 'par_rocket_corps',
            name: 'The Congreve Rocket Corps',
            faction: 'PAR',
            availableFromStart: false,
            requiredTech: 'congreve_hale_rockets',
            category: 'artillery',
            cost: { gold: 150, manpower: 120, food: 25, modern_weapons: 30 },
            stats: {
                men: 110, women: 10,
                muskets: 0, rifles: 40, repeaters: 0,
                machetes: 80, cannons: 2, whitworths: 0, gatlings: 0,
                movePoints: 3, range: 3,
                defenseBase: 3, attackBase: 9, accuracy: 45, shock: 70,
                cohesion: 62, moraleBase: 72, experienceGain: 9,
                foodConsumptionPerMonth: 10
            },
            desc: 'Rocket salvoes have a great shock effect on morale even though accuracy is low.'
        },
        par_kaaguy_ghosts: {
            id: 'par_kaaguy_ghosts',
            name: "The Ka'aguy Ghosts (Guaraní Guerrillas)",
            faction: 'PAR',
            availableFromStart: false,
            requiredTech: 'ybycui_compound_bows',
            requiredBuilding: 'kaaguy_guerrilla_school',
            category: 'guerrilla',
            cost: { gold: 90, manpower: 160, food: 15, modern_weapons: 10 },
            stats: {
                men: 160, women: 0,
                muskets: 0, rifles: 0, repeaters: 0,
                machetes: 160, cannons: 0, whitworths: 0, gatlings: 0,
                movePoints: 4, range: 2,
                stealthGuerrilla: true,
                defenseBase: 4, attackBase: 9, accuracy: 75, shock: 35,
                cohesion: 85, moraleBase: 90, experienceGain: 14,
                foodConsumptionPerMonth: 6
            },
            desc: 'Invisible Guaraní scouts with compound bows. Can slip into the enemy\'s square and decimate it by night.'
        },

        // ==================== BRASILIEN ====================
        bra_line: {
            id: 'bra_line',
            name: 'Batalhão de Fuzileiros',
            faction: 'BRA',
            availableFromStart: true,
            requiredTech: null,
            category: 'infantry',
            preferredCommander: 'caxias',
            cost: { gold: 65, manpower: 600, food: 50, modern_weapons: 20 },
            stats: {
                men: 550, women: 0,
                muskets: 150, rifles: 400, repeaters: 0,
                machetes: 200, cannons: 0, whitworths: 0, gatlings: 0,
                movePoints: 3, range: 1,
                defenseBase: 5, attackBase: 5, accuracy: 65, shock: 42,
                cohesion: 72, moraleBase: 70, experienceGain: 7,
                foodConsumptionPerMonth: 18
            },
            desc: 'Brazilian line infantry with Minié rifles.'
        },
        bra_cacadores: {
            id: 'bra_cacadores',
            name: 'Batalhão de Caçadores',
            faction: 'BRA',
            availableFromStart: true,
            requiredTech: null,
            category: 'infantry',
            preferredCommander: 'osorio',
            cost: { gold: 70, manpower: 480, food: 45, modern_weapons: 25 },
            stats: {
                men: 450, women: 0,
                muskets: 50, rifles: 400, repeaters: 0,
                machetes: 150, cannons: 0, whitworths: 0, gatlings: 0,
                movePoints: 3, range: 1,
                defenseBase: 4, attackBase: 6, accuracy: 70, shock: 45,
                cohesion: 68, moraleBase: 72, experienceGain: 8,
                foodConsumptionPerMonth: 16
            },
            desc: 'Light infantry / sharpshooters. Good accuracy.'
        },
        bra_cavalry: {
            id: 'bra_cavalry',
            name: 'Regimento de Cavalaria',
            faction: 'BRA',
            availableFromStart: true,
            requiredTech: null,
            category: 'cavalry',
            preferredCommander: 'osorio',
            cost: { gold: 85, manpower: 400, food: 65, modern_weapons: 15 },
            stats: {
                men: 380, women: 0,
                muskets: 80, rifles: 120, repeaters: 0,
                machetes: 380, cannons: 0, whitworths: 0, gatlings: 0,
                movePoints: 5, range: 1,
                defenseBase: 3, attackBase: 7, accuracy: 50, shock: 72,
                cohesion: 65, moraleBase: 75, experienceGain: 9,
                foodConsumptionPerMonth: 24
            },
            desc: 'Brazilian cavalry from Rio Grande do Sul.'
        },

        // ==================== ARGENTINA ====================
        arg_line: {
            id: 'arg_line',
            name: 'Batallón de Línea Argentino',
            faction: 'ARG',
            availableFromStart: true,
            requiredTech: null,
            category: 'infantry',
            preferredCommander: 'mitre',
            cost: { gold: 55, manpower: 450, food: 40, modern_weapons: 10 },
            stats: {
                men: 420, women: 0,
                muskets: 200, rifles: 220, repeaters: 0,
                machetes: 200, cannons: 0, whitworths: 0, gatlings: 0,
                movePoints: 3, range: 1,
                defenseBase: 4, attackBase: 4, accuracy: 58, shock: 38,
                cohesion: 60, moraleBase: 65, experienceGain: 7,
                foodConsumptionPerMonth: 15
            },
            desc: 'Argentine line infantry. Limited strength in 1864.'
        },

        // ==================== URUGUAY ====================
        uru_colorado: {
            id: 'uru_colorado',
            name: 'División Colorada de Flores',
            faction: 'URU',
            availableFromStart: true,
            requiredTech: null,
            category: 'infantry',
            preferredCommander: 'flores',
            cost: { gold: 40, manpower: 280, food: 25, modern_weapons: 5 },
            stats: {
                men: 260, women: 0,
                muskets: 120, rifles: 140, repeaters: 0,
                machetes: 200, cannons: 0, whitworths: 0, gatlings: 0,
                movePoints: 3, range: 1,
                defenseBase: 4, attackBase: 4, accuracy: 55, shock: 40,
                cohesion: 55, moraleBase: 70, experienceGain: 8,
                foodConsumptionPerMonth: 10
            },
            desc: 'Small but motivated Uruguayan force under Flores.'
        }
    },

    // Erfarenhetssystem
    experienceLevels: [
        { level: 0, name: 'Recruit', bonus: 0 },
        { level: 1, name: 'Trained', bonus: 5 },
        { level: 2, name: 'Experienced', bonus: 12 },
        { level: 3, name: 'Veteran', bonus: 20 },
        { level: 4, name: 'Elite', bonus: 30 },
        { level: 5, name: 'Legendary', bonus: 42 }
    ],

    getExperienceBonus: function(xp) {
        const thresholds = [0, 30, 80, 160, 280, 450];
        let level = 0;
        for (let i = thresholds.length - 1; i >= 0; i--) {
            if (xp >= thresholds[i]) { level = i; break; }
        }
        return this.experienceLevels[level] || this.experienceLevels[0];
    }
};
