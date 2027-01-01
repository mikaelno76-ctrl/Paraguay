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
                    ${d.treaty ? '<span class="treaty-badge">Alianza y tránsito</span>' : ''}
                </h3>
                <p style="font-size:0.9rem; color:#cbb999;">${d.desc}</p>
                <div>Relación: <strong>${d.relation} / 100</strong></div>
                <div class="rel-bar-bg"><div class="rel-bar-fill" style="width:${d.relation}%;"></div></div>
            </div>
            <div class="actions">
                <button onclick="sendYerbaGift('${k}')">Enviar caravana de yerba mate (+12 relación, 80 mercancías)</button>
                <button onclick="sendGoldEnvoy('${k}')">Enviar delegación diplomática (+15 relación, 100 de oro)</button>
                <button onclick="signTreaty('${k}')" ${d.treaty || d.relation < 75 ? 'disabled' : ''}>
                    ${d.treaty ? 'Tratado de tránsito y alianza firmado' : 'Firmar tratado de tránsito y alianza (exige relación 75)'}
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
        rTitle.textContent = "✅ ¡La ruta del Pacífico por Bolivia y Chile/Perú está ABIERTA!";
        rDesc.textContent = "¡Rodeamos el bloqueo brasileño! Ahora puedes exportar yerba mate libremente y comprar armas pesadas de Europa y Estados Unidos.";
    } else {
        banner.className = "route-banner banner-closed";
        rTitle.textContent = "⚓ El Río de la Plata está bloqueado: ¡hace falta el corredor del Pacífico!";
        rDesc.textContent = "Ve a la pestaña Diplomacia de Estado y firma tratados con Bolivia Y con Chile (o el Perú) para abrir el comercio legal, o usa a los caros contrabandistas de abajo.";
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
                    Exportar 120 de yerba/algodón → recibir +180 de oro ${!canTrade ? '(Cerrado por el bloqueo)' : ''}
                </button>
                <button onclick="buyWeapons('${k}')" ${!canTrade ? 'disabled' : ''}>
                    Comprar 25 armas modernas / artillería (150 de oro y 50 mercancías)
                </button>
                <button onclick="smuggleWeapons('${k}')">
                    Contratar burladores nocturnos del bloqueo (+10 armas, cuesta 220 de oro; funciona a pesar del bloqueo)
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
                ${s.covert.urquiza_rebelled ? '<span class="treaty-badge">¡EN REBELIÓN CONTRA MITRE!</span>' : '<span class="elite-tag">Intriga política</span>'}
            </h3>
            <p style="font-size:0.9rem; color:#cbb999;">¡Hazle cosquillas al caudillo Justo José de Urquiza con oro, halagos y promesas de autonomía, para que vuelva su temida caballería contra Bartolomé Mitre en Buenos Aires!</p>
            <div>Ganas de rebelarse: <strong>${s.covert.urquiza_loyalty} / 100</strong></div>
            <div class="rel-bar-bg"><div class="rel-bar-fill" style="width:${s.covert.urquiza_loyalty}%;"></div></div>
        </div>
        <div class="actions">
            <button onclick="tickleUrquiza()" ${s.covert.urquiza_rebelled ? 'disabled' : ''}>
                Enviar emisarios secretos y oro (+20 lealtad, 120 de oro y 60 de yerba)
            </button>
            <button onclick="triggerUrquizaRevolt()" ${s.covert.urquiza_rebelled || s.covert.urquiza_loyalty < 100 ? 'disabled' : ''}>
                ${s.covert.urquiza_rebelled ? '¡Entre Ríos rompió con Mitre!' : '🔥 ¡Desatar el levantamiento federal en Entre Ríos! (Exige 100)'}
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
                <span>Las tribus de Mato Grosso y del Amazonas</span>
                ${s.covert.mato_grosso_tribes_armed ? '<span class="treaty-badge">Armados</span>' : '<span class="elite-tag">¡Exige tropa de élite!</span>'}
            </h3>
            <p style="font-size:0.9rem; color:#cbb999;">Lleva fusiles y pólvora por la selva, detrás de las líneas enemigas, a los pueblos originarios del Brasil, para que saboteen los transportes de tropas brasileños cada mes.</p>
        </div>
        <div class="actions">
            <button class="btn-elite" onclick="launchEliteMission('amazon_weapons', null, 15)" ${s.covert.mato_grosso_tribes_armed ? 'disabled' : ''}>
                🗿 Enviar a la tropa de élite con 15 armas → abre elituppdrag.html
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
                <span>Guerreros guaicurúes en la Argentina</span>
                ${s.covert.chaco_tribes_armed ? '<span class="treaty-badge">Armados</span>' : '<span class="elite-tag">¡Exige tropa de élite!</span>'}
            </h3>
            <p style="font-size:0.9rem; color:#cbb999;">Cruza a escondidas el río Bermejo con la tropa de élite para entregar armas y sellar un pacto de sangre con pueblos de a caballo que golpean los depósitos de Mitre en Corrientes y Santa Fe.</p>
        </div>
        <div class="actions">
            <button class="btn-elite" onclick="launchEliteMission('chaco_raiders', null, 15)" ${s.covert.chaco_tribes_armed ? 'disabled' : ''}>
                🗿 Enviar a la tropa de élite con 15 armas → abre elituppdrag.html
            </button>
        </div>
    `;
    cGrid.appendChild(chacoCard);
}

// === ACTIONS ===
function sendYerbaGift(k) {
    const s = GameState.data;
    if (s.resources.yerba < 80) return alert("¡Hacen falta 80 de yerba mate/mercancías!");
    s.resources.yerba -= 80;
    s.diplomacy[k].relation = Math.min(100, s.diplomacy[k].relation + 12);
    GameState.addLog("Se envió una caravana comercial. Destino: " + s.diplomacy[k].name + " (+12 relación).");
    renderAllTabs();
}

function sendGoldEnvoy(k) {
    const s = GameState.data;
    if (s.resources.gold < 100) return alert("¡Hacen falta 100 de oro!");
    s.resources.gold -= 100;
    s.diplomacy[k].relation = Math.min(100, s.diplomacy[k].relation + 15);
    GameState.addLog("Se enviaron diplomáticos. Destino: " + s.diplomacy[k].name + " (+15 relación).");
    renderAllTabs();
}

function signTreaty(k) {
    const s = GameState.data;
    if (s.diplomacy[k].relation < 75) return;
    s.diplomacy[k].treaty = true;
    GameState.addLog("TRATADO: " + s.diplomacy[k].name + " firmó un tratado de tránsito y alianza con el Paraguay.");
    GameState.save();
    renderAllTabs();
}

function exportYerbaForGold(k) {
    const s = GameState.data;
    if (s.resources.yerba < 120) return alert("¡Hacen falta 120 mercancías!");
    s.resources.yerba -= 120;
    s.resources.gold += 180;
    GameState.addLog("Se exportaron 120 de yerba mate. Destino: " + s.diplomacy[k].name + " (+180 de oro).");
    renderAllTabs();
}

function buyWeapons(k) {
    const s = GameState.data;
    if (s.resources.gold < 150 || s.resources.yerba < 50) return alert("¡Hacen falta 150 de oro y 50 mercancías!");
    s.resources.gold -= 150;
    s.resources.yerba -= 50;
    s.resources.modern_weapons += 25;
    GameState.addLog("Se importaron 25 armas modernas. Origen: " + s.diplomacy[k].name + " , por el Pacífico.");
    renderAllTabs();
}

function smuggleWeapons(k) {
    const s = GameState.data;
    if (s.resources.gold < 220) return alert("¡Los contrabandistas piden 220 de oro!");
    s.resources.gold -= 220;
    s.resources.modern_weapons += 10;
    GameState.addLog("Contrabandistas nocturnos entregaron +10 armas modernas. Origen: " + s.diplomacy[k].name + ".");
    renderAllTabs();
}

function tickleUrquiza() {
    const s = GameState.data;
    if (s.resources.gold < 120 || s.resources.yerba < 60) {
        return alert("¡Necesitas 120 de oro y 60 mercancías para cortejar a Urquiza en Entre Ríos!");
    }
    s.resources.gold -= 120;
    s.resources.yerba -= 60;
    s.covert.urquiza_loyalty = Math.min(100, s.covert.urquiza_loyalty + 20);
    GameState.addLog("Gabinete negro: Urquiza, en Entre Ríos, está encantado con nuestros regalos y promesas (+20 lealtad).");
    renderAllTabs();
}

function triggerUrquizaRevolt() {
    const s = GameState.data;
    if (s.covert.urquiza_loyalty < 100) return;
    s.covert.urquiza_rebelled = true;
    s.provinces.entrerios.owner = "ALLY";
    GameState.addLog("PUNTO DE INFLEXIÓN HISTÓRICO: ¡El general Urquiza y Entre Ríos se levantan contra Bartolomé Mitre y se unen al Paraguay!");
    GameState.save();
    renderAllTabs();
}

// Uppdragens beskrivning står här och inte i knappens onclick, så att den följer med i översättningen.
const ELITUPPDRAG_TEXT = {
    amazon_weapons: 'Lleva 15 armas modernas por las selvas de Mato Grosso hasta tribus indígenas rebeldes y busca reliquias antiguas a lo largo del río.',
    chaco_raiders: 'Cruza los esteros del Gran Chaco con la tropa de élite para armar a los guerreros guaicurúes detrás de las líneas argentinas.'
};
function launchEliteMission(missionId, desc, weaponCost) {
    const s = GameState.data; desc = desc || ELITUPPDRAG_TEXT[missionId] || '';
    if (s.resources.modern_weapons < weaponCost) {
        return alert("Necesitas al menos " + weaponCost + " armas modernas en el depósito para equipar la expedición y armar a las tribus.");
    }
    s.resources.modern_weapons -= weaponCost;
    s.activeEliteMission = {
        id: missionId,
        description: desc,
        weaponsCarried: weaponCost
    };
    if (missionId === 'amazon_weapons') s.covert.mato_grosso_tribes_armed = true;
    if (missionId === 'chaco_raiders') s.covert.chaco_tribes_armed = true;

    GameState.addLog("EXPEDICIÓN DE ÉLITE EN MARCHA: " + desc);
    GameState.save();
    alert("La expedición fue equipada con " + weaponCost + " armas y guardada en GameState.activeEliteMission.\n\n(Desde aquí pasas directamente a la misión en la selva, elituppdrag.html.)");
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
    chile: { name: 'José Joaquín Pérez', title: 'Presidente de Chile', portrait: 'portraits/commanders/perez.jpg', desc: 'Chile es neutral, pero de importancia estratégica para un corredor al Pacífico.' },
    bolivia: { name: 'José María de Achá', title: 'Presidente de Bolivia', portrait: '', desc: 'Bolivia controla el camino por tierra a través de los Andes.' },
    peru: { name: 'Juan Antonio Pezet', title: 'Presidente del Perú', portrait: '', desc: 'El Perú también puede abrir una ruta al Pacífico.' }
};

function openNegotiation(countryKey) {
    const info = leaderInfo[countryKey];
    if (!info) return;
    const s = GameState.data;
    const rel = s.diplomacy[countryKey]?.relation || 0;

    document.getElementById('modal-other-portrait').src = info.portrait || '';
    document.getElementById('modal-other-portrait').style.display = info.portrait ? 'block' : 'none';
    document.getElementById('modal-other-name').innerHTML = `${info.name}<br><small>${info.title}</small>`;
    document.getElementById('modal-title').textContent = `Negociación con ${info.name}`;
    document.getElementById('modal-desc').textContent = `${info.desc} Relación actual: ${rel}/100.`;

    const options = document.getElementById('modal-options');
    options.innerHTML = `
        <button onclick="negotiateChoice('${countryKey}', 'flattery')">Decir: «Nuestras naciones comparten el interés de mantener a raya al Brasil». (+5 relación)</button>
        <button onclick="negotiateChoice('${countryKey}', 'trade')">Ofrecer ventajas comerciales y yerba mate. (+8 relación, -40 mercancías)</button>
        <button onclick="negotiateChoice('${countryKey}', 'threat')">Amenazar con que el Paraguay puede ser un aliado más fuerte que el Brasil. (Arriesgado)</button>
        <button onclick="negotiateChoice('${countryKey}', 'alliance')">Hablar de un tratado formal de alianza y tránsito.</button>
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
        msg = 'El halago cayó bien. La relación mejoró un poco.';
    } else if (choice === 'trade') {
        if (s.resources.yerba >= 40) {
            s.resources.yerba -= 40;
            d.relation = Math.min(100, d.relation + 8);
            msg = 'La promesa comercial fue aceptada. Relación +8.';
        } else {
            msg = 'No tienes suficiente yerba mate para ofrecer.';
        }
    } else if (choice === 'threat') {
        const success = Math.random() > 0.4;
        if (success) {
            d.relation = Math.min(100, d.relation + 10);
            msg = 'La amenaza se tomó en serio y fue respetada. Relación +10.';
        } else {
            d.relation = Math.max(0, d.relation - 8);
            msg = 'La amenaza salió mal. La relación empeoró.';
        }
    } else if (choice === 'alliance') {
        if (d.relation >= 75) {
            msg = 'Están abiertos a un tratado formal. Usa el botón para firmarlo.';
        } else {
            msg = 'La relación es demasiado baja para un tratado de alianza por ahora.';
        }
    }

    GameState.addLog(`DIPLOMACIA (${countryKey.toUpperCase()}): ${msg}`);
    GameState.save();
    closeNegotiation();
    renderAllTabs();
    alert(msg);
}
