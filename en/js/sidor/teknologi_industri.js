// Säkerställ att GameState har fälten för tech, fabriker och mat
function ensureExtendedState() {
    const s = GameState.data;
    if (s.resources.food === undefined) s.resources.food = 450;
    if (s.resources.researchPoints === undefined) s.resources.researchPoints = 200;
    if (!Array.isArray(s.unlockedTechs)) {
        s.unlockedTechs = [...window.DataTeknologi.countryStartingTechs.PAR];
    }
    if (!s.buildings) {
        s.buildings = {};
        for (let fk in window.DataIndustriJordbruk.factories) {
            s.buildings[fk] = window.DataIndustriJordbruk.factories[fk].startLevel;
        }
        for (let ak in window.DataIndustriJordbruk.agriculture) {
            s.buildings[ak] = window.DataIndustriJordbruk.agriculture[ak].startLevel;
        }
    }
    GameState.save();
}

function showTab(name) {
    ['tech', 'ind', 'agri', 'units'].forEach(t => {
        document.getElementById('tab-' + t).classList.toggle('active', t === name);
        document.getElementById('tbtn-' + t).classList.toggle('active', t === name);
    });
}

function renderAll() {
    ensureExtendedState();
    const s = GameState.data;

    document.getElementById('r-gold').textContent = s.resources.gold;
    document.getElementById('r-yerba').textContent = s.resources.yerba;
    document.getElementById('r-food').textContent = s.resources.food;
    document.getElementById('r-rp').textContent = s.resources.researchPoints;
    document.getElementById('r-weap').textContent = s.resources.modern_weapons;

    // 1. Render Tech Tree
    const tGrid = document.getElementById('tech-grid');
    tGrid.innerHTML = '';
    for (let tk in window.DataTeknologi.catalog) {
        const tech = window.DataTeknologi.catalog[tk];
        const isUnlocked = s.unlockedTechs.includes(tk);
        const prereqOk = !tech.prereq || tech.prereq.every(p => s.unlockedTechs.includes(p));
        const allyOk = !tech.allyRequired || (s.diplomacy[tech.allyRequired] && (s.diplomacy[tech.allyRequired].treaty || s.diplomacy[tech.allyRequired].relation >= 75));

        const card = document.createElement('div');
        card.className = 'card ' + (isUnlocked ? 'card-unlocked' : '');
        card.innerHTML = `
            <div>
                <h3>
                    <span>${tech.name}</span>
                    <span class="badge ${isUnlocked ? 'b-ok' : 'b-era'}">${isUnlocked ? '✔ Unlocked' : 'Year ' + tech.era + ' (' + tech.origin + ')'}</span>
                </h3>
                <p style="font-size:0.86rem; color:#cbb999; margin:6px 0;">${tech.desc}</p>
                ${tech.allyRequired ? `<div style="font-size:0.8rem; color:#90caf9; margin-bottom:4px;">🤝 Requires alliance/treaty with: <strong>${tech.allyRequired.toUpperCase()}</strong> (${allyOk ? 'Met!' : 'Not signed in Diplomacy'})</div>` : ''}
                ${tech.effects && tech.effects.march ? `<div style="font-size:0.8rem; color:#a5d6a7; margin-bottom:4px;">⛺ Affects the marches in the Campaign (disease, food, rest)</div>` : ''}
                ${tech.effects && tech.effects.battle ? `<div style="font-size:0.8rem; color:#a5d6a7; margin-bottom:4px;">⚔ Shows in the column battles in the Campaign</div>` : ''}
                ${tech.canStealFrom ? `<div style="font-size:0.8rem; color:#ce93d8; margin-bottom:4px;">🕵️ Can also be stolen in a raid on <strong>${tech.canStealFrom}</strong> in Elite Missions!</div>` : ''}
            </div>
            <div style="margin-top:10px;">
                <button onclick="researchTech('${tk}')" ${isUnlocked || !prereqOk || !allyOk ? 'disabled' : ''} style="width:100%;">
                    ${isUnlocked ? 'Already in use in Paraguay' : `🔬 Research / Import (${tech.researchCost} Research & 100 Gold)`}
                </button>
            </div>
        `;
        tGrid.appendChild(card);
    }

    // 2. Render Factories
    const fGrid = document.getElementById('factory-grid');
    fGrid.innerHTML = '';
    for (let fk in window.DataIndustriJordbruk.factories) {
        const fac = window.DataIndustriJordbruk.factories[fk];
        const lvl = s.buildings[fk] || 0;
        const techOk = !fac.requiredTech || s.unlockedTechs.includes(fac.requiredTech);

        const card = document.createElement('div');
        card.className = 'card ' + (lvl > 0 ? 'card-unlocked' : '');
        card.innerHTML = `
            <div>
                <h3>
                    <span>${fac.name}</span>
                    <span class="badge ${lvl > 0 ? 'b-ok' : 'b-era'}">Level ${lvl} / ${fac.maxLevel}</span>
                </h3>
                <p style="font-size:0.86rem; color:#cbb999;">${fac.desc}</p>
                <div style="font-size:0.8rem; color:#a5d6a7;">
                    Requirement: ${fac.requiredTech ? window.DataTeknologi.catalog[fac.requiredTech].name : 'There from the start, 1864'}
                </div>
            </div>
            <div style="margin-top:10px;">
                <button onclick="upgradeBuilding('${fk}', 'factories')" ${lvl >= fac.maxLevel || !techOk ? 'disabled' : ''} style="width:100%;">
                    ${lvl >= fac.maxLevel ? 'Fully extended' : (lvl === 0 ? `🏗️ Build factory (${fac.buildCost.gold} Gold, ${fac.buildCost.yerba} Goods)` : `⬆️ Extend to Level ${lvl+1} (${fac.buildCost.gold} Gold)`)}
                </button>
            </div>
        `;
        fGrid.appendChild(card);
    }

    // 3. Render Agriculture
    const aGrid = document.getElementById('agri-grid');
    aGrid.innerHTML = '';
    for (let ak in window.DataIndustriJordbruk.agriculture) {
        const agr = window.DataIndustriJordbruk.agriculture[ak];
        const lvl = s.buildings[ak] || 0;
        const techOk = !agr.requiredTech || s.unlockedTechs.includes(agr.requiredTech);

        const card = document.createElement('div');
        card.className = 'card ' + (lvl > 0 ? 'card-unlocked' : '');
        card.innerHTML = `
            <div>
                <h3>
                    <span>${agr.name}</span>
                    <span class="badge ${lvl > 0 ? 'b-ok' : 'b-era'}">Level ${lvl} / ${agr.maxLevel}</span>
                </h3>
                <p style="font-size:0.86rem; color:#cbb999;">${agr.desc}</p>
                <div style="font-size:0.8rem; color:#ffe082;">
                    Base production per level: +${agr.monthlyOutput.food || 0} Food, +${agr.monthlyOutput.yerba || 0} Yerba, +${agr.monthlyOutput.manpower || 0} Manpower
                </div>
            </div>
            <div style="margin-top:10px;">
                <button onclick="upgradeBuilding('${ak}', 'agriculture')" ${lvl >= agr.maxLevel || !techOk ? 'disabled' : ''} style="width:100%;">
                    ${lvl >= agr.maxLevel ? 'Fully extended' : `🌾 Expand farming (${agr.buildCost.gold} Gold, ${agr.buildCost.yerba} Goods)`}
                </button>
            </div>
        `;
        aGrid.appendChild(card);
    }

    // 4. Render Units Datasheet
    const uGrid = document.getElementById('units-grid');
    uGrid.innerHTML = '';
    for (let uk in window.DataTrupper.units) {
        const u = window.DataTrupper.units[uk];
        const techOk = !u.requiredTech || s.unlockedTechs.includes(u.requiredTech);
        const isAvailable = u.availableFromStart || techOk;
        const st = u.stats;

        const card = document.createElement('div');
        card.className = 'card ' + (isAvailable && u.faction === 'PAR' ? 'card-unlocked' : '');
        card.innerHTML = `
            <div>
                <h3>
                    <span>${u.name}</span>
                    <span class="badge ${isAvailable ? 'b-ok' : 'b-steal'}">${u.faction === 'ALLIANCE' ? 'Enemy unit' : (isAvailable ? '✔ Ready to be committed' : '🔒 Locked')}</span>
                </h3>
                <p style="font-size:0.84rem; color:#cbb999; margin:4px 0;">${u.desc || 'Alliance force in the field.'}</p>
                <div style="font-size:0.8rem; background:rgba(0,0,0,0.35); padding:8px; border-radius:4px; margin-top:6px; line-height:1.45;">
                    👨 Men: <strong>${st.men}</strong> | 👩 Women: <strong>${st.women}</strong><br>
                    🔫 Muskets: <strong>${st.muskets}</strong> | 🎯 Rifles: <strong>${st.rifles}</strong> | 💥 Repeating rifles: <strong>${st.repeaters}</strong><br>
                    🗡️ Machetes/Sabres: <strong>${st.machetes}</strong> | 💣 Guns: <strong>${st.cannons}</strong> | 🎯 Whitworth: <strong>${st.whitworths}</strong> | ⚙️ Machine guns: <strong>${st.gatlings}</strong><br>
                    👟 Movement: <strong>${st.movePoints}</strong> | Range: <strong>${st.range} hex</strong> | Base defence: <strong>${st.defenseBase}</strong>
                </div>
                ${u.requiredTech ? `<div style="font-size:0.78rem; color:#ffcc80; margin-top:6px;">Requires technology: <strong>${window.DataTeknologi.catalog[u.requiredTech].name}</strong></div>` : ''}
            </div>
        `;
        uGrid.appendChild(card);
    }
}

function researchTech(tk) {
    const s = GameState.data;
    const tech = window.DataTeknologi.catalog[tk];
    if (s.resources.researchPoints < tech.researchCost || s.resources.gold < 100) {
        return alert(`You need ${tech.researchCost} Research Points and 100 Gold! (Extend the foundry at Ybycuí or the arsenal in Asunción for more research points every month).`);
    }
    s.resources.researchPoints -= tech.researchCost;
    s.resources.gold -= 100;
    s.unlockedTechs.push(tk);
    GameState.addLog("TECHNOLOGICAL BREAKTHROUGH: Paraguay has mastered [" + tech.name + "]!");
    GameState.save();
    renderAll();
}

function upgradeBuilding(bKey, category) {
    const s = GameState.data;
    const bObj = window.DataIndustriJordbruk[category][bKey];
    if (s.resources.gold < bObj.buildCost.gold || s.resources.yerba < bObj.buildCost.yerba) {
        return alert(`Requires ${bObj.buildCost.gold} Gold and ${bObj.buildCost.yerba} Goods!`);
    }
    s.resources.gold -= bObj.buildCost.gold;
    s.resources.yerba -= bObj.buildCost.yerba;
    s.buildings[bKey] = (s.buildings[bKey] || 0) + 1;
    GameState.addLog("EXTENSION COMPLETE: " + bObj.name + " is now at Level " + s.buildings[bKey] + "!");
    GameState.save();
    renderAll();
}

window.onload = renderAll;
