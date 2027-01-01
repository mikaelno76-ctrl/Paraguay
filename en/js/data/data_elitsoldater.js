// === DATABLAD 4: ELIDFÖRBANDETS SPECIALSOLDATER, STATS, LEVELS, FÖRMÅGOR & EXKLUSIVA VAPENKAMMARE (data_elitsoldater.js) ===
// Hanterar dina 6 handplockade specialister, deras porträtt, attribut (Styrka, Smidighet, Prickskytte, Närstrid, Uthållighet, Andlig Kraft / Payé),
// XP, Levels, Färdighetspoäng (Skill Points) och personliga 3-facks Inventory med 1860-talets mest exklusiva vapen och ockulta reliker!

window.DataElitSoldater = {
    // Exklusiv Katalog av Masterwork-vapen, prototyper och schamanska artefakter (Inget dussinkrams!)
    exclusiveArmory: {
        // --- EXKLUSIVA SKJUTVAPEN & PROTOTYPER ---
        whitworth_hex_sniper: {
            id: 'whitworth_hex_sniper',
            name: 'Whitworth Hexagonal Sharpshooter\'s Rifle (With Brass Telescope)',
            slot: 'primary',
            rarity: 'Legendary Masterpiece',
            cost: { gold: 0, modern_weapons: 0 },
            bonuses: { marksmanship: +18, critChance: +15, power: +12 },
            desc: 'Specially imported from Manchester by blockade runner. Hexagonal rifled bore and calibrated telescopic sight in polished brass. Hits a button at 800 paces.'
        },
        spencer_carbine_gold: {
            id: 'spencer_carbine_gold',
            name: 'Spencer 7-Shot Repeating Carbine (Gold-Engraved Special Edition)',
            slot: 'primary',
            rarity: 'Exclusive Import',
            cost: { gold: 140, modern_weapons: 12 },
            bonuses: { marksmanship: +12, agility: +6, power: +14 },
            desc: 'American lever-action repeater with 7 copper cartridges in the butt. Lets the bearer empty a whole volley in a few seconds in the middle of the jungle mist.'
        },
        ybycui_compound_bow: {
            id: 'ybycui_compound_bow',
            name: 'Guyrapa-Pyatã (Ybycuí-Guaraní Pulley Bow with Curare Arrows)',
            slot: 'primary',
            rarity: 'Secret Hybrid Prototype',
            cost: { gold: 110, modern_weapons: 8 },
            bonuses: { agility: +12, marksmanship: +14, spiritPaye: +8, power: +15 },
            desc: 'Frame of rock-hard lapacho wood combined with eccentric bronze pulleys from the foundry at Ybycuí. Completely silent and coated with liana curare.'
        },
        lefaucheux_duel_pair: {
            id: 'lefaucheux_duel_pair',
            name: 'Pair of French Lefaucheux Pinfire Revolvers (Silver-Inlaid)',
            slot: 'primary',
            rarity: 'Officer\'s Special',
            cost: { gold: 0, modern_weapons: 0 },
            bonuses: { agility: +10, marksmanship: +10, melee: +6, power: +10 },
            desc: 'Twin 12 mm officer\'s revolvers from Paris with ivory grips. Deadly in cramped catacombs and river crossings.'
        },
        double_elephant_gun: {
            id: 'double_elephant_gun',
            name: 'Double-Barrelled British .577 Calibre Express Rifle ("The Jaguar Killer")',
            slot: 'primary',
            rarity: 'Masterpiece',
            cost: { gold: 160, modern_weapons: 15 },
            bonuses: { strength: +8, power: +22, marksmanship: +6 },
            desc: 'Loaded with heavy lead bullets and Chilean saltpetre powder. Goes straight through Spanish breastplates and crushes the ribs behind.'
        },

        // --- EXKLUSIVA NÄRSTRIDSVAPEN ---
        toledo_machete_acacaraya: {
            id: 'toledo_machete_acacaraya',
            name: 'Toledo-Forged Acá Carayá Sabre Machete',
            slot: 'secondary',
            rarity: 'Elite Weapon',
            cost: { gold: 0, modern_weapons: 0 },
            bonuses: { melee: +15, strength: +6, power: +11 },
            desc: 'Blade of Spanish spring steel with a brass basket hilt. Cleaves an enemy helmet without the edge taking a single scratch.'
        },
        bloom_iron_gauntlets: {
            id: 'bloom_iron_gauntlets',
            name: 'Ybycuí Iron-Shod Battle Gloves & Knuckledusters ("Los Martillos")',
            slot: 'secondary',
            rarity: 'Unique Special Forging',
            cost: { gold: 0, modern_weapons: 0 },
            bonuses: { strength: +18, melee: +20, endurance: +10, power: +16 },
            desc: 'Specially cast for Sargento Bloom at Ybycuí from melted-down Brazilian cannonballs. Every punch lands like a sledgehammer.'
        },
        residenta_silver_facon: {
            id: 'residenta_silver_facon',
            name: 'Capitana Gómez\'s Twin Silver Facóns (Gaucho Daggers)',
            slot: 'secondary',
            rarity: 'Heirloom',
            cost: { gold: 0, modern_weapons: 0 },
            bonuses: { melee: +17, agility: +12, critChance: +14, power: +13 },
            desc: 'Razor-sharp Paraguayan fighting knives with hilts of wrought silver from Potosí. Light, lightning-fast and merciless in close combat.'
        },
        conquistador_halberd_relic: {
            id: 'conquistador_halberd_relic',
            name: 'Alvarado\'s Cursed Blood Halberd (1542)',
            slot: 'secondary',
            rarity: 'Mythical Spoils of War',
            cost: { gold: 180, modern_weapons: 10 },
            bonuses: { strength: +14, melee: +18, spiritPaye: +10, power: +19 },
            desc: 'Salvaged from the crypt of the undead conquistadors. The edge glows faintly in the dark and drinks the enemy\'s life force at every blow.'
        },
        takeda_katana_masamune: {
            id: 'takeda_katana_masamune',
            name: 'Sensei Takeda\'s Katana ("Kuro-Kaze" – Rare Tamahagane Steel)',
            slot: 'secondary',
            rarity: 'Japanese Masterpiece (Santiago)',
            cost: { gold: 150, modern_weapons: 5 },
            bonuses: { melee: +24, agility: +14, critChance: +18, power: +18 },
            desc: 'Forged in Edo of folded tamahagane steel and acquired from Sensei Takeda Hiroshi in Santiago. Cleaves Spanish breastplates and Brazilian bayonets in a single cut.'
        },
        takeda_tanto_pair: {
            id: 'takeda_tanto_pair',
            name: 'Takeda\'s Yoroidoshi Tantō Knives (Armour-Piercing Fighting Knives)',
            slot: 'secondary',
            rarity: 'Samurai Forging (Santiago)',
            cost: { gold: 120, modern_weapons: 0 },
            bonuses: { melee: +19, agility: +16, critChance: +20, power: +15 },
            desc: 'Unusual Japanese close-combat knives with an extra-thick spine that go straight through gaps in armour and give a bonus in man-to-man fighting.'
        },

        // --- ÖVERNATURLIGA TALISMANER, RELIKER & SPECIALUTRUSTNING ---
        kurupi_jaguar_totem: {
            id: 'kurupi_jaguar_totem',
            name: 'Jaguareté-Avá Blood Totem & Shaman\'s Feathers',
            slot: 'relic',
            rarity: 'Supernatural Guaraní Relic',
            cost: { gold: 0, modern_weapons: 0 },
            bonuses: { spiritPaye: +24, agility: +10, endurance: +8, power: +12 },
            desc: 'Sacred amulet blessed by Payé Arandú. Summons a shadow mist that hides the patrol and lets the bearer hear the enemy\'s heartbeat through stone.'
        },
        tupas_thunder_shard: {
            id: 'tupas_thunder_shard',
            name: 'Shard of Tupã\'s Thunderstone (Sun Amulet)',
            slot: 'relic',
            rarity: 'Mythical Artefact',
            cost: { gold: 150, modern_weapons: 5 },
            bonuses: { spiritPaye: +20, strength: +10, critChance: +12, power: +15 },
            desc: 'Discharges electric bolts of lightning along the bearer\'s weapon on critical hits and burns undead Spanish conquistadors to ashes.'
        },
        cerro_leon_chronometer: {
            id: 'cerro_leon_chronometer',
            name: 'British Ballistic Chronometer & Wind Gauge (City of London)',
            slot: 'relic',
            rarity: ' Prototype Instrument',
            cost: { gold: 120, modern_weapons: 5 },
            bonuses: { marksmanship: +16, agility: +8, critChance: +10 },
            desc: 'Precision instrument that works out trajectory, humidity and powder charge in a fraction of a second.'
        },
        bolivian_coca_elixir: {
            id: 'bolivian_coca_elixir',
            name: 'Andean Coca & Quinine Elixir in a Silver Flask',
            slot: 'relic',
            rarity: 'Alchemical Preparation',
            cost: { gold: 90, modern_weapons: 0 },
            bonuses: { endurance: +22, agility: +10, strength: +6 },
            desc: 'Numbs all pain, stops swamp fever and gives superhuman endurance during ambushes that last round the clock.'
        },
        takeda_kenjutsu_scroll: {
            id: 'takeda_kenjutsu_scroll',
            name: 'Sensei Takeda\'s Kenjutsu Scroll & Tsuba Amulet',
            slot: 'relic',
            rarity: 'Samurai Relic (Santiago)',
            cost: { gold: 130, modern_weapons: 0 },
            bonuses: { melee: +16, agility: +12, spiritPaye: +12, critChance: +14 },
            desc: 'Secret manual of the fighting arts from Takeda Hiroshi that grants superhuman parrying and deadly precision with machete, bayonet and sword.'
        }
    },

    // De 6 Elitsoldaterna med dina porträtt och skräddarsydda stats!
    defaultRoster: {
        rojas: {
            id: 'rojas',
            squadSlot: 'front',
            name: 'Teniente Tomás Rojas',
            title: 'Spearhead & Patrol Commander',
            roleBadge: '⚔️ SPEARHEAD (FRONT)',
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
                { name: 'Bloody Front-Breaker', desc: '+25% damage with machete and revolvers when he leads the group at the front.' },
                { name: 'Iron Will from Humaitá', desc: 'Immune to panic; raises the accuracy of the whole diamond formation by +10%.' }
            ],
            equipped: {
                primary: 'lefaucheux_duel_pair',
                secondary: 'toledo_machete_acacaraya',
                relic: 'bolivian_coca_elixir'
            },
            bio: 'Scarred cavalry and elite officer who has personally sworn loyalty to Mariscal López. Leads the patrol in the 3D catacombs with the sabre in one hand and the revolver in the other.'
        },

        arandu: {
            id: 'arandu',
            squadSlot: 'left',
            name: 'Payé Arandú',
            title: 'Guaraní Shaman & Spirit Seer',
            roleBadge: '🔮 SHAMAN (LEFT FLANK)',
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
                { name: 'Tupã\'s Sacred Sulphur Smoke (Supernatural)', desc: 'Wraps the left flank in a dense spirit mist that blinds enemies and burns undead conquistadors.' },
                { name: 'The Sight of the Jaguareté-Avá (Supernatural)', desc: 'Sees enemies and cursed relics straight through catacomb walls and heals the patrol after a fight.' },
                { name: 'Curare Curse', desc: 'Every hit poisons the target\'s blood and lowers its speed and attack power by 40%.' }
            ],
            equipped: {
                primary: 'ybycui_compound_bow',
                secondary: 'toledo_machete_acacaraya',
                relic: 'kurupi_jaguar_totem'
            },
            bio: 'Ancient medicine man and warrior from the deep forests of Misiones. Masters both the blood magic of the Guaraní people (Payé) and the deadly composite bows of Ybycuí.'
        },

        villalba: {
            id: 'villalba',
            squadSlot: 'right',
            name: 'Cabo Elena Villalba',
            title: 'Crack Shot from Cerro León',
            roleBadge: '🎯 SHARPSHOOTER (RIGHT FLANK)',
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
                { name: 'Shot Through the Eye Socket', desc: '35% chance of an immediate critical direct hit that ignores the conquistadors\' breastplates.' },
                { name: 'Cold-Blooded Watch', desc: 'Automatically shoots down enemies who try to flank the patrol from the right.' }
            ],
            equipped: {
                primary: 'whitworth_hex_sniper',
                secondary: 'residenta_silver_facon',
                relic: 'cerro_leon_chronometer'
            },
            bio: 'The best sharpshooter ever to pass out of Campamento Cerro León. With her hexagonally rifled Whitworth she puts out a torch – or a glowing skeleton eye – at 600 metres.'
        },

        bloom: {
            id: 'bloom',
            squadSlot: 'back',
            name: 'Sargento "Bloom" Brizuela',
            title: 'The Blacksmith & Rearguard (1865)',
            roleBadge: '🥊 REARGUARD (180° / BLOOM)',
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
                { name: 'The Spine-Breaker (Fatality)', desc: 'Catches ambushing enemies behind the patrol\'s back and crushes them with his iron-shod fists.' },
                { name: 'Living Armoured Wall', desc: 'Takes 40% more punishment than any other soldier and protects the whole of the patrol\'s rear sector.' }
            ],
            equipped: {
                primary: 'double_elephant_gun',
                secondary: 'bloom_iron_gauntlets',
                relic: 'tupas_thunder_shard'
            },
            bio: 'Formerly master smith at the cannon foundry at Ybycuí, with ritual neck tattoos and fists like anvils. Anyone who creeps up on the patrol from behind meets Sargento Bloom.'
        },

        gomez: {
            id: 'gomez',
            squadSlot: 'reserve_melee',
            name: 'Capitana María "La Residente" Gómez',
            title: 'Close-Combat Commander & Duellist',
            roleBadge: '🗡️ CLOSE-COMBAT SPECIALIST',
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
                { name: 'The Two Knives', desc: 'Does double damage in close combat (Lost Patrol fighting) and opens arteries with twin facón knives.' },
                { name: 'Acrobatic Parry', desc: '40% chance of avoiding the enemy\'s blow altogether and countering straight at the throat.' }
            ],
            equipped: {
                primary: 'spencer_carbine_gold',
                secondary: 'residenta_silver_facon',
                relic: 'bolivian_coca_elixir'
            },
            bio: 'Gómez came to the army as a residenta, one of the women who followed the troops, cooked, carried and nursed. Now she commands. The knives are the game\'s invention. The other women are not.'
        },

        acosta: {
            id: 'acosta',
            squadSlot: 'reserve_scout',
            name: 'Soldado Pedro "El Joven" Acosta',
            title: '19-Year-Old Elite Scout & Spy',
            roleBadge: '🦅 ELITE SCOUT',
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
                { name: 'Invisible Shadow in Mato Grosso', desc: 'Spots all hidden traps, powder kegs and secret Brazilian drawings at twice the distance.' },
                { name: 'Fleet-Footed Courier', desc: 'Increases the marching speed of the whole patrol in the 3D missions by +20%.' }
            ],
            equipped: {
                primary: 'ybycui_compound_bow',
                secondary: 'toledo_machete_acacaraya',
                relic: 'cerro_leon_chronometer'
            },
            bio: 'Only 19 years old but already a veteran of three jungle raids. Gets silently past Brazilian sentries and brings back secret technology.'
        },

        takeda: {
            id: 'takeda',
            squadSlot: 'mentor_melee',
            name: '”Sensei” Takeda Hiroshi',
            title: 'Japanese Merchant & Former Samurai (Santiago)',
            roleBadge: '🏮 SENSEI & MASTER-AT-ARMS',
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
                { name: 'Fighting Art: Master of Kenjutsu & Iaijutsu', desc: 'Better parrying (45% chance to parry and counter at once), +25% damage with machete/bayonet/katana and a unique Iaijutsu Finishing Move in the melee scenes.' },
                { name: 'Tamahagane Swordsmith', desc: 'Supplies the elite squad with rare Japanese swords, better steel and tantō knives that give a bonus in close combat.' }
            ],
            equipped: {
                primary: 'spencer_carbine_gold',
                secondary: 'takeda_katana_masamune',
                relic: 'takeda_kenjutsu_scroll'
            },
            bio: 'A former samurai who has ended up in South America by way of the trade routes across the Pacific. Met in a tavern in Santiago when the alliance with Chile is being built, and trains Villalba, La Residente and the elite in deadly close combat.'
        }
    }
};
