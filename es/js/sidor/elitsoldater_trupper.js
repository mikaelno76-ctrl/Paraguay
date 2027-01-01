function ensureRosterState() {
    const s = GameState.data;
    if (!s.eliteRoster) {
        s.eliteRoster = JSON.parse(JSON.stringify(window.DataElitSoldater.defaultRoster));
    } else {
        // Säkerställ att alla 6 finns med och har rätt porträttsökväg
        for (let k in window.DataElitSoldater.defaultRoster) {
            if (!s.eliteRoster[k]) {
                s.eliteRoster[k] = JSON.parse(JSON.stringify(window.DataElitSoldater.defaultRoster[k]));
            } else {
                s.eliteRoster[k].portrait = window.DataElitSoldater.defaultRoster[k].portrait;
            }
        }
    }

    if (!s.unitProgress) {
        s.unitProgress = {};
    }
    for (let uk in window.DataTrupper.units) {
        const u = window.DataTrupper.units[uk];
        if (!s.unitProgress[uk]) {
            s.unitProgress[uk] = {
                xp: u.faction === 'PAR' ? 45 : 30,
                battles: 1,
                kills: u.faction === 'PAR' ? 120 : 80,
                commander: u.preferredCommander || (u.faction === 'PAR' ? 'diaz' : 'caxias'),
                extraRifles: 0,
                extraRepeaters: 0
            };
        }
    }
    GameState.save();
}

function switchView(viewName) {
    ['elite', 'army'].forEach(v => {
        document.getElementById('view-' + v).classList.toggle('active', v === viewName);
        document.getElementById('tbtn-' + v).classList.toggle('active', v === viewName);
    });
}

function getEffectiveHeroStats(hero) {
    const base = Object.assign({}, hero.stats);
    let totalPower = 20 + Math.round(base.strength * 0.15 + base.marksmanship * 0.15 + base.melee * 0.15 + base.spiritPaye * 0.12);
    let critChance = 5 + Math.round(base.agility * 0.12 + base.marksmanship * 0.1);

    const armory = window.DataElitSoldater.exclusiveArmory;
    ['primary', 'secondary', 'relic'].forEach(slot => {
        const itemId = hero.equipped && hero.equipped[slot];
        const item = armory[itemId];
        if (item && item.bonuses) {
            for (let bKey in item.bonuses) {
                if (bKey === 'power') totalPower += item.bonuses[bKey];
                else if (bKey === 'critChance') critChance += item.bonuses[bKey];
                else if (base[bKey] !== undefined) base[bKey] += item.bonuses[bKey];
            }
        }
    });

    return {
        strength: base.strength,
        agility: base.agility,
        marksmanship: base.marksmanship,
        melee: base.melee,
        endurance: base.endurance,
        spiritPaye: base.spiritPaye,
        totalPower,
        critChance
    };
}

function renderAll() {
    ensureRosterState();
    const s = GameState.data;

    document.getElementById('hdr-gold').textContent = s.resources.gold;
    document.getElementById('hdr-weap').textContent = s.resources.modern_weapons;
    document.getElementById('hdr-rp').textContent = s.resources.researchPoints || 0;
    document.getElementById('hdr-man').textContent = s.resources.manpower;

    renderEliteRoster();
    renderArmyRegiments();
}

function renderEliteRoster() {
    const s = GameState.data;
    const grid = document.getElementById('elite-roster-grid');
    grid.innerHTML = '';

    const armory = window.DataElitSoldater.exclusiveArmory;
    const statLabels = {
        strength:     { name: '💪 Fuerza y poder bruto',        col: '#e53935' },
        agility:      { name: '🐆 Agilidad y sigilo',        col: '#43a047' },
        marksmanship: { name: '🎯 Puntería y balística', col: '#1e88e5' },
        melee:        { name: '🗡️ Cuerpo a cuerpo y machete',      col: '#fb8c00' },
        endurance:    { name: '🛡️ Resistencia y blindaje',    col: '#8d6e63' },
        spiritPaye:   { name: '🔮 Poder sobrenatural de payé', col: '#ab47bc' }
    };

    for (let hk in s.eliteRoster) {
        const h = s.eliteRoster[hk];
        const eff = getEffectiveHeroStats(h);
        const xpPct = Math.min(100, Math.round((h.xp / h.xpToNext) * 100));

        // Bygg rullgardinsmenyer för de 3 exklusiva utrustningsfacken
        const buildSlotSelect = (slotType) => {
            const opts = Object.values(armory).filter(it => it.slot === slotType).map(it => {
                const sel = (h.equipped && h.equipped[slotType] === it.id) ? 'selected' : '';
                return `<option value="${it.id}" ${sel}>★ ${it.name} [${it.rarity}]</option>`;
            }).join('');
            return `<select onchange="equipHeroItem('${hk}', '${slotType}', this.value)">${opts}</select>`;
        };

        const pItem = armory[h.equipped.primary];
        const sItem = armory[h.equipped.secondary];
        const rItem = armory[h.equipped.relic];

        const statsHtml = Object.keys(statLabels).map(sk => {
            const meta = statLabels[sk];
            const rawVal = h.stats[sk];
            const effVal = eff[sk];
            const bonusDiff = effVal - rawVal;
            const barW = Math.min(100, effVal);
            return `
                <div class="stat-row">
                    <div class="stat-header">
                        <span>${meta.name}</span>
                        <span>
                            <span class="stat-val">${effVal}</span>
                            ${bonusDiff > 0 ? `<small style="color:#69f0ae;">(+${bonusDiff})</small>` : ''}
                            ${h.skillPoints > 0 ? `<button class="btn-plus" onclick="upgradeHeroStat('${hk}', '${sk}')" title="Gastar 1 punto de habilidad (+4)">+4</button>` : ''}
                        </span>
                    </div>
                    <div class="stat-bar-bg">
                        <div class="stat-bar-fill" style="width:${barW}%; background:${meta.col};"></div>
                    </div>
                </div>
            `;
        }).join('');

        const card = document.createElement('div');
        card.className = 'hero-card';
        card.innerHTML = `
            <div class="hero-top">
                <div class="hero-portrait-wrap">
                    <img class="hero-portrait" src="${h.portrait}" alt="${h.name}">
                    <div class="lvl-badge">NIVEL ${h.level}</div>
                </div>
                <div class="hero-info">
                    <h3 class="hero-name">
                        <span>${h.name}</span>
                        <span class="role-pill">${h.roleBadge}</span>
                    </h3>
                    <div style="font-size:0.84rem; color:#d4a73b; margin:2px 0 6px 0;">${h.title}</div>
                    <p style="font-size:0.81rem; color:#cbb999; margin:0 0 8px 0; line-height:1.4;">${h.bio}</p>

                    <div style="display:flex; justify-content:space-between; font-size:0.79rem;">
                        <span>Experiencia (XP): <strong>${h.xp} / ${h.xpToNext}</strong></span>
                        <span style="color:#69f0ae; font-weight:bold;">
                            ${h.skillPoints > 0 ? `✨ ${h.skillPoints} ¡Puntos de habilidad para repartir!` : 'Entrenamiento completo en este nivel'}
                        </span>
                    </div>
                    <div class="xp-bar-bg"><div class="xp-bar-fill" style="width:${xpPct}%;"></div></div>

                    <div style="display:flex; gap:12px; margin-top:6px; font-size:0.82rem; background:rgba(0,0,0,0.45); padding:6px 10px; border-radius:4px; border:1px solid #574128;">
                        <span>❤️ Vida: <strong style="color:#ff8a80;">${h.hp}/${h.maxHp}</strong></span>
                        <span>⚔️ Poder de combate: <strong style="color:#ffd54f;">${eff.totalPower}</strong></span>
                        <span>💥 Golpe crítico: <strong style="color:#80d8ff;">${eff.critChance}%</strong></span>
                    </div>
                </div>
            </div>

            <div class="stats-table">
                ${statsHtml}
            </div>

            <div class="abilities-box">
                <strong style="color:#ea80fc; display:block; margin-bottom:4px;">🔮 Habilidades especiales y dones sobrenaturales:</strong>
                ${h.abilities.map(ab => `<div style="margin-bottom:3px;">• <strong style="color:#ffd584;">${ab.name}:</strong> <span style="color:#d8c39e;">${ab.desc}</span></div>`).join('')}
            </div>

            <div class="inventory-box">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                    <strong style="color:#a5d6a7; font-size:0.86rem;">🎒 Equipo personal de élite (inventario: solo obras maestras y reliquias):</strong>
                    <button onclick="grantHeroBattleXP('${hk}')" style="padding:3px 9px; font-size:0.75rem;">🎖️ Otorgar medalla de campaña (+75 XP, 30 de oro)</button>
                </div>
                <div class="inv-row">
                    <span>🔫 Arma principal:</span>
                    ${buildSlotSelect('primary')}
                </div>
                <div class="inv-row">
                    <span>🗡️ Hoja para el cuerpo a cuerpo:</span>
                    ${buildSlotSelect('secondary')}
                </div>
                <div class="inv-row">
                    <span>🗿 Reliquia / payé:</span>
                    ${buildSlotSelect('relic')}
                </div>
                <div style="font-size:0.75rem; color:#b8cca4; margin-top:6px; line-height:1.35;">
                    <em>Bono activo:</em> ${pItem ? pItem.desc : ''}
                </div>
            </div>
        `;
        grid.appendChild(card);
    }
}

function upgradeHeroStat(heroKey, statKey) {
    const s = GameState.data;
    const h = s.eliteRoster[heroKey];
    if (!h || h.skillPoints <= 0) return;
    h.stats[statKey] += 4;
    if (statKey === 'endurance') {
        h.maxHp += 8;
        h.hp += 8;
    }
    h.skillPoints -= 1;
    GameState.save();
    renderAll();
}

function equipHeroItem(heroKey, slotType, itemId) {
    const s = GameState.data;
    const h = s.eliteRoster[heroKey];
    if (!h) return;
    h.equipped[slotType] = itemId;
    const itemObj = window.DataElitSoldater.exclusiveArmory[itemId];
    GameState.addLog(`EQUIPO DE ÉLITE: ${h.name} fue equipado con [${itemObj.name}]!`);
    GameState.save();
    renderAll();
}

function grantHeroBattleXP(heroKey) {
    const s = GameState.data;
    if (s.resources.gold < 30) return alert("¡Hacen falta 30 de oro!");
    s.resources.gold -= 30;
    addXPToHero(s.eliteRoster[heroKey], 75);
    GameState.save();
    renderAll();
}

function trainAllEliteSoldiers() {
    const s = GameState.data;
    if (s.resources.gold < 100) return alert("¡Hacen falta 100 de oro!");
    s.resources.gold -= 100;
    for (let k in s.eliteRoster) {
        addXPToHero(s.eliteRoster[k], 80);
    }
    GameState.addLog("CERRO LEÓN: ¡Toda la tropa de élite completó el entrenamiento de puntería, cuerpo a cuerpo y payé (+80 XP)!");
    GameState.save();
    renderAll();
}

function addXPToHero(h, amount) {
    h.xp += amount;
    while (h.xp >= h.xpToNext) {
        h.xp -= h.xpToNext;
        h.level += 1;
        h.xpToNext = Math.round(h.xpToNext * 1.35);
        h.skillPoints += 2;
        h.maxHp += 10;
        h.hp = h.maxHp;
        // Automatisk ökning vid Level Up
        for (let sk in h.stats) {
            h.stats[sk] += 2;
        }
    }
}

// === VY 2: ARMÉRULLAN & BEFÄLHAVARE ===
function renderArmyRegiments() {
    const s = GameState.data;
    const grid = document.getElementById('army-regiments-grid');
    grid.innerHTML = '';

    const unlocked = s.unlockedTechs || [];
    const cmdCatalog = window.DataTrupper.commanders;

    for (let uk in window.DataTrupper.units) {
        const u = window.DataTrupper.units[uk];
        const prog = s.unitProgress[uk];
        const isUnlocked = u.availableFromStart || !u.requiredTech || unlocked.includes(u.requiredTech);
        const expInfo = window.DataTrupper.getExperienceBonus(prog.xp);

        const cmdKey = prog.commander || u.preferredCommander || 'lopez';
        const cmd = cmdCatalog[cmdKey] || cmdCatalog['lopez'];

        // Bygg befälhavar-väljare för paraguayanska förband
        let cmdSelectHtml = '';
        if (u.faction === 'PAR') {
            const opts = Object.values(cmdCatalog).filter(c => c.faction === 'PAR').map(c =>
                `<option value="${c.id}" ${c.id === cmdKey ? 'selected' : ''}>🎖️ ${c.name} (${c.rank})</option>`
            ).join('');
            cmdSelectHtml = `
                <div style="margin-top:6px; font-size:0.8rem;">
                    <strong>Asignar comandante:</strong>
                    <select onchange="assignCommander('${uk}', this.value)" style="width:100%; margin-top:4px; background:#1c1610; color:#ffd584;">
                        ${opts}
                    </select>
                </div>
            `;
        }

        const st = u.stats;
        const effAccuracy = st.accuracy + expInfo.bonus + (cmd && cmd.bonuses && cmd.bonuses.artillery_accuracy ? cmd.bonuses.artillery_accuracy : 0);
        const effMorale = st.moraleBase + (cmd && cmd.bonuses && cmd.bonuses.morale ? cmd.bonuses.morale : 0);
        const effShock = st.shock + (cmd && cmd.bonuses && cmd.bonuses.shock ? cmd.bonuses.shock : 0);

        const card = document.createElement('div');
        card.className = 'regiment-card';
        card.style.borderColor = u.faction === 'PAR' ? (isUnlocked ? '#4caf50' : '#755b38') : '#8c2d2d';

        const fallbackPortrait = u.faction === 'PAR' ? 'portraits/commanders/lopez.jpg' : (u.faction === 'BRA' ? 'portraits/commanders/pedro_ii.jpg' : (u.faction === 'ARG' ? 'portraits/commanders/mitre.jpg' : 'portraits/commanders/flores.jpg'));

        card.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #4a3723; padding-bottom:8px;">
                <div>
                    <strong style="font-size:1.08rem; color:#ffd584;">${u.name}</strong>
                    <span class="role-pill" style="margin-left:6px;">${u.faction} • ${u.category.toUpperCase()}</span>
                </div>
                <span class="role-pill" style="background:#5a1912; border-color:#ffd54f; color:#ffeb99;">
                    ★ ${expInfo.name} (${prog.xp} XP | +${expInfo.bonus}% valor de combate)
                </span>
            </div>

            <div style="display:flex; gap:14px; align-items:flex-start;">
                <img class="cmd-portrait" src="${(cmd && cmd.portrait) ? cmd.portrait : fallbackPortrait}" onerror="this.src='${fallbackPortrait}'" alt="comandante">
                <div style="flex:1; font-size:0.82rem;">
                    <div style="color:#f3cf8a; font-weight:bold;">Comandante: ${cmd ? cmd.name : 'Oficial de campaña'}</div>
                    <div style="color:#b8cca4; margin:2px 0;">Cualidades: ${cmd && cmd.traits ? cmd.traits.join(', ') : 'Estándar'}</div>
                    <p style="margin:4px 0; color:#cbb999;">${u.desc}</p>
                    ${cmdSelectHtml}
                </div>
            </div>

            <div class="num-grid">
                <div class="num-cell">👨 Hombres: <strong>${st.men}</strong> hombres / <strong>${st.women}</strong> mujeres</div>
                <div class="num-cell">🎯 Puntería: <strong style="color:#69f0ae;">${effAccuracy}%</strong></div>
                <div class="num-cell">🔥 Moral y disciplina: <strong style="color:#ffd54f;">${effMorale}%</strong></div>
                <div class="num-cell">⚡ Efecto de choque: <strong style="color:#ff8a80;">${effShock}</strong></div>
                <div class="num-cell">🛡️ Cohesión: <strong>${st.cohesion}%</strong></div>
                <div class="num-cell">👟 Movilidad / alcance: <strong>${st.movePoints} hex / ${st.range} hex</strong></div>
                <div class="num-cell">🔫 Fusiles: <strong>${Math.max(0, st.muskets - prog.extraRifles)}</strong></div>
                <div class="num-cell">🎯 Fusiles rayados: <strong style="color:#80d8ff;">${st.rifles + prog.extraRifles}</strong></div>
                <div class="num-cell">💥 Carabinas de repetición: <strong style="color:#ea80fc;">${(st.repeaters || 0) + prog.extraRepeaters}</strong></div>
                <div class="num-cell">🗡️ Machetes/lanzas: <strong>${st.machetes}</strong></div>
                <div class="num-cell">💣 Cañones/Whitworth: <strong>${st.cannons} / ${st.whitworths}</strong></div>
                <div class="num-cell">⚙️ Gatling / arcos: <strong>${st.gatlings || 0} / ${st.compoundBows || 0}</strong></div>
            </div>

            ${u.faction === 'PAR' ? `
                <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:4px;">
                    <button onclick="upgradeRegimentWeapons('${uk}')" style="flex:1;">🔫 Asignar +50 fusiles rayados Minié y +15 Spencer (15 armas modernas)</button>
                    <button onclick="drillSingleRegiment('${uk}')">📯 Instrucción de élite (+60 XP, 40 de oro)</button>
                </div>
            ` : ''}
        `;
        grid.appendChild(card);
    }
}

function assignCommander(unitKey, cmdId) {
    const s = GameState.data;
    s.unitProgress[unitKey].commander = cmdId;
    if (window.DataTrupper && window.DataTrupper.units[unitKey]) {
        window.DataTrupper.units[unitKey].preferredCommander = cmdId;
    }
    GameState.addLog(`CAMBIO DE MANDO: ${window.DataTrupper.commanders[cmdId].name} toma el mando de ${window.DataTrupper.units[unitKey].name}!`);
    GameState.save();
    renderAll();
}

function upgradeRegimentWeapons(unitKey) {
    const s = GameState.data;
    if (s.resources.modern_weapons < 15) return alert("¡Necesitas 15 armas modernas en el depósito!");
    s.resources.modern_weapons -= 15;
    s.unitProgress[unitKey].extraRifles += 50;
    s.unitProgress[unitKey].extraRepeaters += 15;
    s.unitProgress[unitKey].xp += 25;
    GameState.addLog(`ARMAMENTO: ${window.DataTrupper.units[unitKey].name} recibió nuevos fusiles rayados y carabinas Spencer.`);
    GameState.save();
    renderAll();
}

function drillSingleRegiment(unitKey) {
    const s = GameState.data;
    if (s.resources.gold < 40) return alert("¡Hacen falta 40 de oro!");
    s.resources.gold -= 40;
    s.unitProgress[unitKey].xp += 60;
    GameState.addLog(`INSTRUCCIÓN DE CAMPAÑA: ${window.DataTrupper.units[unitKey].name} recibió dura instrucción (+60 XP).`);
    GameState.save();
    renderAll();
}

function drillAllRegiments() {
    const s = GameState.data;
    if (s.resources.gold < 120) return alert("¡Hacen falta 120 de oro!");
    s.resources.gold -= 120;
    for (let uk in s.unitProgress) {
        if (window.DataTrupper.units[uk] && window.DataTrupper.units[uk].faction === 'PAR') {
            s.unitProgress[uk].xp += 45;
        }
    }
    GameState.addLog("GRAN MANIOBRA: ¡Todos los regimientos paraguayos hicieron ejercicios de campaña (+45 XP a todo el ejército)!");
    GameState.save();
    renderAll();
}

window.onload = function() {
    if (window.location.hash === '#army') {
        switchView('army');
    }
    renderAll();
};
