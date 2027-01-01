function switchTab(tabName) {
    ['diplomacy', 'trade', 'covert'].forEach(t => {
        document.getElementById('tab-' + t).classList.toggle('active', t === tabName);
        document.getElementById('tabbtn-' + t).classList.toggle('active', t === tabName);
    });
}

function renderAllTabs() {
    GameState.updateTradeRouteStatus();
    const s = GameState.data;

    document.getElementById('res-gold').textContent = s.resources.gold;
    document.getElementById('res-yerba').textContent = s.resources.yerba;
    document.getElementById('res-man').textContent = s.resources.manpower;
    document.getElementById('res-weap').textContent = s.resources.modern_weapons;

    // 1. Render Diplomacy
    const neighborKeys = ['bolivia', 'chile', 'peru'];
    const nGrid = document.getElementById('neighbors-grid');
    nGrid.innerHTML = '';

    neighborKeys.forEach(k => {
        const d = s.diplomacy[k];
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div>
                <h3>
                    <span>${d.name}</span>
                    ${d.treaty ? '<span class="treaty-badge">Alliance &amp; Transit</span>' : ''}
                </h3>
                <p style="font-size:0.9rem; color:#cbb999;">${d.desc}</p>
                <div>Relations: <strong>${d.relation} / 100</strong></div>
                <div class="rel-bar-bg"><div class="rel-bar-fill" style="width:${d.relation}%;"></div></div>
            </div>
            <div class="actions">
                <button onclick="sendYerbaGift('${k}')">Send Yerba Mate caravan (+12 Relations, 80 Goods)</button>
                <button onclick="sendGoldEnvoy('${k}')">Send diplomatic delegation (+15 Relations, 100 Gold)</button>
                <button onclick="signTreaty('${k}')" ${d.treaty || d.relation < 75 ? 'disabled' : ''}>
                    ${d.treaty ? 'Transit & Alliance Treaty signed' : 'Sign Transit & Alliance Treaty (Requires 75 Relations)'}
                </button>
            </div>
        `;
        nGrid.appendChild(card);
    });

    // 2. Render Trade
    const banner = document.getElementById('route-banner');
    const rTitle = document.getElementById('route-title');
    const rDesc = document.getElementById('route-desc');

    if (s.pacificRouteOpen) {
        banner.className = "route-banner banner-open";
        rTitle.textContent = "✅ The Pacific route by way of Bolivia & Chile/Peru is OPEN!";
        rDesc.textContent = "We are getting round the Brazilian blockade! You can now freely export Yerba Mate and buy heavy weapons from Europe and the USA.";
    } else {
        banner.className = "route-banner banner-closed";
        rTitle.textContent = "⚓ The Río de la Plata is blockaded – the Pacific corridor is needed!";
        rDesc.textContent = "Go to the State Diplomacy tab and sign treaties with BOTH Bolivia and Chile (or Peru) to open lawful trade, or use expensive smugglers below.";
    }

    const westKeys = ['uk', 'france', 'usa'];
    const wGrid = document.getElementById('western-grid');
    wGrid.innerHTML = '';

    westKeys.forEach(k => {
        const d = s.diplomacy[k];
        const canTrade = s.pacificRouteOpen;
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div>
                <h3><span>${d.name}</span></h3>
                <p style="font-size:0.9rem; color:#cbb999;">${d.desc}</p>
            </div>
            <div class="actions">
                <button onclick="exportYerbaForGold('${k}')" ${!canTrade ? 'disabled' : ''}>
                    Export 120 Yerba/Cotton &rarr; Get +180 Gold ${!canTrade ? '(Closed by the blockade)' : ''}
                </button>
                <button onclick="buyWeapons('${k}')" ${!canTrade ? 'disabled' : ''}>
                    Buy 25 Modern Weapons / Artillery (150 Gold &amp; 50 Goods)
                </button>
                <button onclick="smuggleWeapons('${k}')">
                    Hire night blockade runners (+10 Weapons, costs 220 Gold – works despite the blockade)
                </button>
            </div>
        `;
        wGrid.appendChild(card);
    });

    // 3. Render Covert Ops
    const cGrid = document.getElementById('covert-grid');
    cGrid.innerHTML = '';

    // Kort 1: General Urquiza i Entre Ríos
    const urqCard = document.createElement('div');
    urqCard.className = 'card';
    urqCard.innerHTML = `
        <div>
            <h3>
                <span>General Urquiza (Entre Ríos)</span>
                ${s.covert.urquiza_rebelled ? '<span class="treaty-badge">IN REVOLT AGAINST MITRE!</span>' : '<span class="elite-tag">Political intrigue</span>'}
            </h3>
            <p style="font-size:0.9rem; color:#cbb999;">Tickle the caudillo Justo José de Urquiza under the chin a little with gold, flattery and promises of self-rule so that he turns his dreaded cavalry against Bartolomé Mitre in Buenos Aires!</p>
            <div>Will to revolt: <strong>${s.covert.urquiza_loyalty} / 100</strong></div>
            <div class="rel-bar-bg"><div class="rel-bar-fill" style="width:${s.covert.urquiza_loyalty}%;"></div></div>
        </div>
        <div class="actions">
            <button onclick="tickleUrquiza()" ${s.covert.urquiza_rebelled ? 'disabled' : ''}>
                Send secret envoys &amp; bribe gold (+20 Loyalty, 120 Gold &amp; 60 Yerba)
            </button>
            <button onclick="triggerUrquizaRevolt()" ${s.covert.urquiza_rebelled || s.covert.urquiza_loyalty < 100 ? 'disabled' : ''}>
                ${s.covert.urquiza_rebelled ? 'Entre Ríos has broken with Mitre!' : '🔥 Trigger the Federalists\' Revolt in Entre Ríos! (Requires 100)'}
            </button>
        </div>
    `;
    cGrid.appendChild(urqCard);

    // Kort 2: Beväpna stammar i Mato Grosso / Amazonas (Leder till Elituppdrag!)
    const matoCard = document.createElement('div');
    matoCard.className = 'card';
    matoCard.innerHTML = `
        <div>
            <h3>
                <span>The tribes of Mato Grosso &amp; the Amazon</span>
                ${s.covert.mato_grosso_tribes_armed ? '<span class="treaty-badge">Armed</span>' : '<span class="elite-tag">Requires Elite Troops!</span>'}
            </h3>
            <p style="font-size:0.9rem; color:#cbb999;">Carry rifles and powder through the jungle behind enemy lines to indigenous tribes in Brazil so that they sabotage Brazilian troop transports every month.</p>
        </div>
        <div class="actions">
            <button class="btn-elite" onclick="launchEliteMission('amazon_weapons', null, 15)" ${s.covert.mato_grosso_tribes_armed ? 'disabled' : ''}>
                🗿 Send the Elite Squad with 15 Weapons &rarr; Opens elituppdrag.html
            </button>
        </div>
    `;
    cGrid.appendChild(matoCard);

    // Kort 3: Beväpna Guaicurú/Toba i Chaco & norra Argentina (Leder till Elituppdrag!)
    const chacoCard = document.createElement('div');
    chacoCard.className = 'card';
    chacoCard.innerHTML = `
        <div>
            <h3>
                <span>Guaicurú warriors in Argentina</span>
                ${s.covert.chaco_tribes_armed ? '<span class="treaty-badge">Armed</span>' : '<span class="elite-tag">Requires Elite Troops!</span>'}
            </h3>
            <p style="font-size:0.9rem; color:#cbb999;">Slip across the Río Bermejo with elite soldiers to deliver weapons and seal a blood pact with mounted tribes that strike at Mitre's stores in Corrientes and Santa Fe.</p>
        </div>
        <div class="actions">
            <button class="btn-elite" onclick="launchEliteMission('chaco_raiders', null, 15)" ${s.covert.chaco_tribes_armed ? 'disabled' : ''}>
                🗿 Send the Elite Squad with 15 Weapons &rarr; Opens elituppdrag.html
            </button>
        </div>
    `;
    cGrid.appendChild(chacoCard);
}

// === ACTIONS ===
function sendYerbaGift(k) {
    const s = GameState.data;
    if (s.resources.yerba < 80) return alert("Requires 80 Yerba Mate/Goods!");
    s.resources.yerba -= 80;
    s.diplomacy[k].relation = Math.min(100, s.diplomacy[k].relation + 12);
    GameState.addLog("Sent a trade caravan to " + s.diplomacy[k].name + " (+12 relations).");
    renderAllTabs();
}

function sendGoldEnvoy(k) {
    const s = GameState.data;
    if (s.resources.gold < 100) return alert("Requires 100 Gold!");
    s.resources.gold -= 100;
    s.diplomacy[k].relation = Math.min(100, s.diplomacy[k].relation + 15);
    GameState.addLog("Sent diplomats to " + s.diplomacy[k].name + " (+15 relations).");
    renderAllTabs();
}

function signTreaty(k) {
    const s = GameState.data;
    if (s.diplomacy[k].relation < 75) return;
    s.diplomacy[k].treaty = true;
    GameState.addLog("TREATY: " + s.diplomacy[k].name + " has signed a transit and alliance treaty with Paraguay!");
    GameState.save();
    renderAllTabs();
}

function exportYerbaForGold(k) {
    const s = GameState.data;
    if (s.resources.yerba < 120) return alert("Requires 120 Goods!");
    s.resources.yerba -= 120;
    s.resources.gold += 180;
    GameState.addLog("Exported 120 Yerba Mate to " + s.diplomacy[k].name + " (+180 Gold).");
    renderAllTabs();
}

function buyWeapons(k) {
    const s = GameState.data;
    if (s.resources.gold < 150 || s.resources.yerba < 50) return alert("Requires 150 Gold and 50 Goods!");
    s.resources.gold -= 150;
    s.resources.yerba -= 50;
    s.resources.modern_weapons += 25;
    GameState.addLog("Imported 25 modern weapons from " + s.diplomacy[k].name + " by way of the Pacific!");
    renderAllTabs();
}

function smuggleWeapons(k) {
    const s = GameState.data;
    if (s.resources.gold < 220) return alert("The smugglers demand 220 Gold!");
    s.resources.gold -= 220;
    s.resources.modern_weapons += 10;
    GameState.addLog("Night smugglers delivered +10 modern weapons from " + s.diplomacy[k].name + ".");
    renderAllTabs();
}

function tickleUrquiza() {
    const s = GameState.data;
    if (s.resources.gold < 120 || s.resources.yerba < 60) {
        return alert("You need 120 Gold and 60 Goods to court Urquiza in Entre Ríos!");
    }
    s.resources.gold -= 120;
    s.resources.yerba -= 60;
    s.covert.urquiza_loyalty = Math.min(100, s.covert.urquiza_loyalty + 20);
    GameState.addLog("The Black Cabinet: Urquiza in Entre Ríos purrs at our gifts and promises (+20 loyalty).");
    renderAllTabs();
}

function triggerUrquizaRevolt() {
    const s = GameState.data;
    if (s.covert.urquiza_loyalty < 100) return;
    s.covert.urquiza_rebelled = true;
    s.provinces.entrerios.owner = "ALLY";
    GameState.addLog("HISTORIC TURNING POINT: General Urquiza and Entre Ríos rise against Bartolomé Mitre and join Paraguay!");
    GameState.save();
    renderAllTabs();
}

// Uppdragens beskrivning står här och inte i knappens onclick, så att den följer med i översättningen.
const ELITUPPDRAG_TEXT = {
    amazon_weapons: 'Carry 15 Modern Weapons through the jungles of Mato Grosso to rebellious indigenous tribes and search for ancient relics along the river.',
    chaco_raiders: 'Cross the marshlands of the Gran Chaco with the elite squad to arm the Guaicurú warriors behind Argentine lines.'
};
function launchEliteMission(missionId, desc, weaponCost) {
    const s = GameState.data; desc = desc || ELITUPPDRAG_TEXT[missionId] || '';
    if (s.resources.modern_weapons < weaponCost) {
        return alert("You need at least " + weaponCost + " Modern Weapons in store to equip the expedition and arm the tribes!");
    }
    s.resources.modern_weapons -= weaponCost;
    s.activeEliteMission = {
        id: missionId,
        description: desc,
        weaponsCarried: weaponCost
    };
    if (missionId === 'amazon_weapons') s.covert.mato_grosso_tribes_armed = true;
    if (missionId === 'chaco_raiders') s.covert.chaco_tribes_armed = true;

    GameState.addLog("ELITE EXPEDITION UNDER WAY: " + desc);
    GameState.save();
    alert("The expedition has been equipped with " + weaponCost + " weapons and saved in GameState.activeEliteMission!\n\n(As soon as we have created the file elituppdrag.html you will be sent straight into the jungle mission from here!)");
    renderAllTabs();
}

window.onload = function() {
    if (window.location.hash === '#covert') {
        switchTab('covert');
    }
    renderAllTabs();
};

// --- Förhandlingsmodal med ledarporträtt ---
const leaderInfo = {
    chile: { name: 'José Joaquín Pérez', title: 'President of Chile', portrait: 'portraits/commanders/perez.jpg', desc: 'Chile is neutral but strategically important for a Pacific corridor.' },
    bolivia: { name: 'José María de Achá', title: 'President of Bolivia', portrait: '', desc: 'Bolivia controls the overland route across the Andes.' },
    peru: { name: 'Juan Antonio Pezet', title: 'President of Peru', portrait: '', desc: 'Peru can also open a route to the Pacific.' }
};

function openNegotiation(countryKey) {
    const info = leaderInfo[countryKey];
    if (!info) return;
    const s = GameState.data;
    const rel = s.diplomacy[countryKey]?.relation || 0;

    document.getElementById('modal-other-portrait').src = info.portrait || '';
    document.getElementById('modal-other-portrait').style.display = info.portrait ? 'block' : 'none';
    document.getElementById('modal-other-name').innerHTML = `${info.name}<br><small>${info.title}</small>`;
    document.getElementById('modal-title').textContent = `Negotiation with ${info.name}`;
    document.getElementById('modal-desc').textContent = `${info.desc} Current relations: ${rel}/100.`;

    const options = document.getElementById('modal-options');
    options.innerHTML = `
        <button onclick="negotiateChoice('${countryKey}', 'flattery')">Say: "Our nations share an interest in keeping Brazil in check." (+5 Relations)</button>
        <button onclick="negotiateChoice('${countryKey}', 'trade')">Offer trade concessions and yerba mate. (+8 Relations, -40 Goods)</button>
        <button onclick="negotiateChoice('${countryKey}', 'threat')">Threaten that Paraguay may become a stronger ally than Brazil. (Risky)</button>
        <button onclick="negotiateChoice('${countryKey}', 'alliance')">Discuss a formal alliance and transit treaty.</button>
    `;

    document.getElementById('negotiation-modal').classList.add('active');
}

function closeNegotiation() {
    document.getElementById('negotiation-modal').classList.remove('active');
}

function negotiateChoice(countryKey, choice) {
    const s = GameState.data;
    const d = s.diplomacy[countryKey];
    if (!d) return;

    let msg = '';
    if (choice === 'flattery') {
        d.relation = Math.min(100, d.relation + 5);
        msg = 'The flattery was well received. Relations improved a little.';
    } else if (choice === 'trade') {
        if (s.resources.yerba >= 40) {
            s.resources.yerba -= 40;
            d.relation = Math.min(100, d.relation + 8);
            msg = 'The trade promise was accepted. Relations +8.';
        } else {
            msg = 'You do not have enough yerba mate to offer.';
        }
    } else if (choice === 'threat') {
        const success = Math.random() > 0.4;
        if (success) {
            d.relation = Math.min(100, d.relation + 10);
            msg = 'The threat was taken seriously and respected. Relations +10.';
        } else {
            d.relation = Math.max(0, d.relation - 8);
            msg = 'The threat backfired. Relations worsened.';
        }
    } else if (choice === 'alliance') {
        if (d.relation >= 75) {
            msg = 'They are open to a formal treaty. Use the button to sign it.';
        } else {
            msg = 'Relations are too low for an alliance treaty just now.';
        }
    }

    GameState.addLog(`DIPLOMACY (${countryKey.toUpperCase()}): ${msg}`);
    GameState.save();
    closeNegotiation();
    renderAllTabs();
    alert(msg);
}
