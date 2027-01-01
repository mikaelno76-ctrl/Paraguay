window.BattleController = {
    turn: 1,
    selectedUnit: null,
    selectedHex: null,
    reachableHexes: {},
    attackableHexes: {},
    logs: [],

    init: function() {
        const canvas = document.getElementById('hex-canvas');
        window.SlagGrafik.init(canvas);

        canvas.addEventListener('mousedown', e => {
            const rect = canvas.getBoundingClientRect();
            const hex = window.SlagGrafik.pixelToHex(e.clientX - rect.left, e.clientY - rect.top);
            if (hex) this.onHexClick(hex.col, hex.row);
        });

        canvas.addEventListener('mousemove', e => {
            const rect = canvas.getBoundingClientRect();
            const hex = window.SlagGrafik.pixelToHex(e.clientX - rect.left, e.clientY - rect.top);
            this.onHexHover(hex);
        });

        this.populateDeployDropdown();

        // Om man kom hit via "Inled fälttåg" på Storkartan, välj passande krigsteater automatiskt!
        let startTh = 'corrientes';
        if (window.GameState && window.GameState.data && window.GameState.data.activeBattle) {
            const pk = window.GameState.data.activeBattle.provinceKey;
            if (pk === 'matogrosso_nor' || pk === 'riogrande' || pk === 'amazonas') startTh = 'brazil_jungle';
            else if (pk === 'chaco_bolivia' || pk === 'peru') startTh = 'andes_bolivia';
        }
        this.loadTheater(startTh);
    },

    populateDeployDropdown: function() {
        const sel = document.getElementById('deploy-select');
        if (!sel || !window.DataTrupper) return;
        sel.innerHTML = '';
        const unlocked = (window.GameState && window.GameState.data && window.GameState.data.unlockedTechs) || [];

        for (let k in window.DataTrupper.units) {
            const u = window.DataTrupper.units[k];
            if (u.faction !== 'PAR') continue;
            const isOk = u.availableFromStart || !u.requiredTech || unlocked.includes(u.requiredTech);
            const opt = document.createElement('option');
            opt.value = k;
            opt.disabled = !isOk;
            opt.textContent = (isOk ? '✔ ' : '🔒 [Locked] ') + u.name;
            sel.appendChild(opt);
        }
    },

    deployReinforcement: function() {
        if (!this.selectedHex) return alert("First click an empty hex on the map where you want to commit the unit!");
        const occ = window.SlagData.activeUnits.find(u =>
            window.SlagData.getTotalPersonnel(u) > 0 && u.col === this.selectedHex.col && u.row === this.selectedHex.row
        );
        if (occ) return alert("That hex is already occupied by a unit!");

        const uKey = document.getElementById('deploy-select').value;
        const terr = window.SlagGeografi.getTerrainAt(this.selectedHex.col, this.selectedHex.row);
        const tmpl = window.SlagData.getTemplate(uKey);

        if (tmpl.navalOnly && !terr.navalPassable) {
            return alert("Ships and torpedo canoes must be placed in a river hex!");
        }
        if (!tmpl.navalOnly && terr.navalPassable) {
            return alert("Land units cannot be placed in the middle of the river!");
        }

        const newUnit = window.SlagData.createUnit('reinf_' + Date.now(), uKey, this.selectedHex.col, this.selectedHex.row, 1);
        window.SlagData.activeUnits.push(newUnit);
        this.addLog(`📯 Reinforcements arrived on the battlefield: ${newUnit.name} at hex (${this.selectedHex.col},${this.selectedHex.row})!`);
        this.selectUnit(newUnit);
        this.updateUI();
    },

    loadTheater: function(thKey) {
        window.SlagGeografi.currentTheaterKey = thKey;
        const th = window.SlagGeografi.theaters[thKey];
        document.getElementById('th-title').textContent = th.title;
        document.getElementById('th-sub').textContent = th.subtitle;

        window.SlagData.activeUnits = th.initialUnits.map(item =>
            window.SlagData.createUnit(item.id, item.type, item.col, item.row, item.entrench)
        );

        this.turn = 1;
        this.selectedUnit = null;
        this.selectedHex = null;
        this.reachableHexes = {};
        this.attackableHexes = {};
        this.logs = ["The battle has begun: " + th.title];
        this.updateUI();
    },

    addLog: function(msg) {
        this.logs.unshift("Round " + this.turn + ": " + msg);
        if (this.logs.length > 25) this.logs.pop();
    },

    onHexClick: function(col, row) {
        const key = `${col},${row}`;
        const clickedUnit = window.SlagData.activeUnits.find(u =>
            window.SlagData.getTotalPersonnel(u) > 0 && u.col === col && u.row === row
        );

        if (this.selectedUnit && this.selectedUnit.faction === 'PAR' && this.attackableHexes[key] && clickedUnit) {
            const dist = window.SlagGeografi.getHexDistance(this.selectedUnit.col, this.selectedUnit.row, col, row);
            const defTerr = window.SlagGeografi.getTerrainAt(col, row);
            const res = window.SlagData.executeCombat(this.selectedUnit, clickedUnit, dist, defTerr);

            this.addLog(`⚔️ ${this.selectedUnit.name} fired on ${clickedUnit.name}! The enemy lost ${res.defLoss} men (${res.suppAdded} suppressed). Own losses: ${res.attLoss} men.`);

            if (window.SlagData.getTotalPersonnel(clickedUnit) <= 0) {
                this.addLog(`🏆 ${clickedUnit.name} has been destroyed or has surrendered!`);
            }

            this.selectUnit(this.selectedUnit);
            this.updateUI();
            return;
        }

        // 1b. SPECIAL: Om den valda enheten är Guaraní-gerilla (stealthGuerrilla) och klickar på en nåbar ruta (även om det står en fiende där!):
        if (this.selectedUnit && this.selectedUnit.stealthGuerrilla && this.reachableHexes[key] !== undefined) {
            this.selectedUnit.col = col;
            this.selectedUnit.row = row;
            this.selectedUnit.moveLeft = this.reachableHexes[key];

            const enemyOnHex = window.SlagData.activeUnits.find(u =>
                u.faction !== 'PAR' && window.SlagData.getTotalPersonnel(u) > 0 && u.col === col && u.row === row
            );

            if (enemyOnHex) {
                const terr = window.SlagGeografi.getTerrainAt(col, row);
                const dec = window.SlagData.executeSameHexGuerrillaDecimation(this.selectedUnit, enemyOnHex, terr);
                if (dec) {
                    this.addLog(`🏹🌿 [STEALTH INFILTRATION OF THE SAME HEX!] ${this.selectedUnit.name} slipped silently into ${enemyOnHex.name}'s camp with Ybycuí compound bows! The enemy was decimated by -${dec.enemyDecimated} men (+${dec.panicAdded} in panic, own losses: ${dec.ownLoss})!`);
                }
            } else {
                this.addLog(`🌿 ${this.selectedUnit.name} crept silently through the terrain to (${col},${row}).`);
            }
            this.selectUnit(this.selectedUnit);
            this.updateUI();
            return;
        }

        if (this.selectedUnit && this.selectedUnit.faction === 'PAR' && this.reachableHexes[key] !== undefined && !clickedUnit) {
            this.selectedUnit.col = col;
            this.selectedUnit.row = row;
            this.selectedUnit.moveLeft = this.reachableHexes[key];
            this.selectedUnit.entrenchment = 0;
            this.addLog(`👟 ${this.selectedUnit.name} advanced to hex (${col},${row}).`);
            this.selectUnit(this.selectedUnit);
            this.updateUI();
            return;
        }

        this.selectedHex = { col, row };
        if (clickedUnit) {
            this.selectUnit(clickedUnit);
        } else {
            this.selectedUnit = null;
            this.reachableHexes = {};
            this.attackableHexes = {};
        }
        this.updateUI();
    },

    selectUnit: function(u) {
        this.selectedUnit = u;
        this.selectedHex = { col: u.col, row: u.row };
        this.reachableHexes = {};
        this.attackableHexes = {};

        if (u.faction === 'PAR') {
            if (u.moveLeft > 0) {
                this.reachableHexes = window.SlagGeografi.getReachableHexes(u, window.SlagData.activeUnits);
            }
            if (!u.hasAttacked && u.ammo > 0) {
                window.SlagData.activeUnits.forEach(en => {
                    if (en.faction !== 'PAR' && window.SlagData.getTotalPersonnel(en) > 0) {
                        const d = window.SlagGeografi.getHexDistance(u.col, u.row, en.col, en.row);
                        if (d <= u.range) {
                            this.attackableHexes[`${en.col},${en.row}`] = en;
                        }
                    }
                });
            }
        }
    },

    onHexHover: function(hex) {
        const fBox = document.getElementById('forecast-box');
        if (!hex || !this.selectedUnit || this.selectedUnit.faction !== 'PAR') {
            fBox.style.display = 'none';
            return;
        }
        const target = this.attackableHexes[`${hex.col},${hex.row}`];
        if (!target) {
            fBox.style.display = 'none';
            return;
        }

        const dist = window.SlagGeografi.getHexDistance(this.selectedUnit.col, this.selectedUnit.row, hex.col, hex.row);
        const terr = window.SlagGeografi.getTerrainAt(hex.col, hex.row);
        const pred = window.SlagData.predictCombat(this.selectedUnit, target, dist, terr);

        fBox.style.display = 'block';
        document.getElementById('forecast-text').innerHTML = `
            <strong>${this.selectedUnit.name} &rarr; ${target.name}</strong><br>
            Distance: ${dist} hex | Terrain cover: ${terr.name}<br>
            • Estimated enemy losses: <strong style="color:#69f0ae;">~${pred.estDefenderLosses} man</strong> (+${pred.estSuppression} suppressed)<br>
            • Estimated own losses: <strong style="color:#ff8a80;">~${pred.estAttackerLosses} man</strong>
        `;
    },

    digInSelected: function() {
        if (!this.selectedUnit || this.selectedUnit.faction !== 'PAR') return;
        this.selectedUnit.entrenchment = Math.min(5, this.selectedUnit.entrenchment + 1);
        this.selectedUnit.moveLeft = 0;
        this.selectedUnit.hasAttacked = true;
        this.addLog(`⛏️ ${this.selectedUnit.name} dug deeper trenches (Level ${this.selectedUnit.entrenchment}).`);
        this.selectUnit(this.selectedUnit);
        this.updateUI();
    },

    endPlayerTurn: function() {
        // 0. Guaraní-gerilla som befinner sig på SAMMA RUTA som ett fiendeförband decimerar fienden ur skuggorna varje runda!
        window.SlagData.activeUnits.forEach(g => {
            if (!g.stealthGuerrilla || window.SlagData.getTotalPersonnel(g) <= 0) return;
            const coEnemy = window.SlagData.activeUnits.find(e =>
                e.faction !== 'PAR' && window.SlagData.getTotalPersonnel(e) > 0 && e.col === g.col && e.row === g.row
            );
            if (coEnemy) {
                const terr = window.SlagGeografi.getTerrainAt(g.col, g.row);
                const dec = window.SlagData.executeSameHexGuerrillaDecimation(g, coEnemy, terr);
                if (dec) {
                    this.addLog(`🏹🌙 [NIGHT DECIMATION IN THE SAME HEX!] ${g.name} loosed silent volleys with compound bows from inside ${coEnemy.name}'s formation (-${dec.enemyDecimated} enemies)!`);
                }
            }
        });
        window.SlagData.activeUnits.forEach(ai => {
            if (ai.faction === 'PAR' || window.SlagData.getTotalPersonnel(ai) <= 0) return;

            let closestPar = null;
            let minDist = 999;
            window.SlagData.activeUnits.forEach(par => {
                if (par.faction === 'PAR' && window.SlagData.getTotalPersonnel(par) > 0) {
                    const d = window.SlagGeografi.getHexDistance(ai.col, ai.row, par.col, par.row);
                    if (d < minDist) { minDist = d; closestPar = par; }
                }
            });

            if (closestPar && minDist <= ai.range) {
                const terr = window.SlagGeografi.getTerrainAt(closestPar.col, closestPar.row);
                const res = window.SlagData.executeCombat(ai, closestPar, minDist, terr);
                this.addLog(`💥 The enemy's ${ai.name} attacked ${closestPar.name} (-${res.defLoss} Paraguayans, -${res.attLoss} enemies).`);
            }
        });

        // Las Residentas bär tillbaka sårade till förbanden som står intill dem: en tiondel av det som förbandet har förlorat
        window.SlagData.activeUnits.forEach(r => {
            if (r.type !== 'par_residentas' || window.SlagData.getTotalPersonnel(r) <= 0) return;
            window.SlagData.activeUnits.forEach(u => {
                if (u === r || u.faction !== 'PAR' || u.navalOnly || window.SlagData.getTotalPersonnel(u) <= 0) return;
                if (window.SlagGeografi.getHexDistance(r.col, r.row, u.col, u.row) > 1) return;
                const tillbaka = Math.min(25, Math.floor(((u.menStart || u.men) - u.men) * 0.1));
                if (tillbaka > 0) { u.men += tillbaka; this.addLog(`🤲 Las Residentas carried back ${tillbaka} wounded to ${u.name}.`); }
            });
        });

        this.turn++;
        window.SlagData.activeUnits.forEach(u => {
            if (window.SlagData.getTotalPersonnel(u) <= 0) return;
            if (u.moveLeft === u.maxMove && !u.hasAttacked && !u.navalOnly) {
                u.entrenchment = Math.min(5, u.entrenchment + 1);
            }
            u.moveLeft = u.maxMove;
            u.hasAttacked = false;
            u.suppression = Math.floor(u.suppression * 0.35);
        });

        document.getElementById('turn-indicator').textContent = `Round ${this.turn} – Paraguay's Turn`;
        this.selectedUnit = null;
        this.reachableHexes = {};
        this.attackableHexes = {};
        this.updateUI();
    },

    updateUI: function() {
        window.SlagGrafik.renderBoard(this);

        const terrEl = document.getElementById('terrain-info');
        const detEl = document.getElementById('unit-details');

        if (this.selectedHex) {
            const t = window.SlagGeografi.getTerrainAt(this.selectedHex.col, this.selectedHex.row);
            terrEl.innerHTML = `Hex (${this.selectedHex.col}, ${this.selectedHex.row}): <strong>${t.name}</strong> (Defence: +${Math.round(t.defenseBonus*100)}%, Cost: ${t.moveCost})`;
        }

        if (this.selectedUnit && window.SlagData.getTotalPersonnel(this.selectedUnit) > 0) {
            const u = this.selectedUnit;
            detEl.style.display = 'block';
            document.getElementById('unit-title').textContent = u.name;
            document.getElementById('u-pg').textContent = window.SlagData.getPGStrengthBadge(u);
            document.getElementById('u-morale').textContent = u.morale + '%';
            document.getElementById('u-entrench').textContent = '⛏' + u.entrenchment;
            document.getElementById('u-men').textContent = u.men;
            document.getElementById('u-women').textContent = u.women;
            document.getElementById('u-muskets').textContent = u.muskets;
            document.getElementById('u-rifles').textContent = u.rifles;
            document.getElementById('u-repeaters').textContent = u.repeaters || 0;
            if (document.getElementById('u-bows')) document.getElementById('u-bows').textContent = u.compoundBows || 0;
            if (document.getElementById('u-skill')) document.getElementById('u-skill').textContent = u.skill || 60;
            document.getElementById('u-machetes').textContent = u.machetes;
            document.getElementById('u-cannons').textContent = `${u.cannons} + ${u.whitworths} Whitworth`;
            document.getElementById('u-gatlings').textContent = u.gatlings || 0;
            document.getElementById('u-move').textContent = `${u.moveLeft}/${u.maxMove}`;
            document.getElementById('u-ammo').textContent = u.ammo;

            const actDiv = document.getElementById('unit-actions');
            actDiv.innerHTML = '';
            if (u.faction === 'PAR' && !u.hasAttacked && !u.navalOnly) {
                const btnDig = document.createElement('button');
                btnDig.textContent = "⛏️ Dig trench (+1 Defence)";
                btnDig.onclick = () => this.digInSelected();
                actDiv.appendChild(btnDig);
            }
        } else {
            detEl.style.display = 'none';
        }

        document.getElementById('battle-log').innerHTML = this.logs.map(l => `<div class="log-entry">${l}</div>`).join('');
    }
};

window.onload = () => window.BattleController.init();
