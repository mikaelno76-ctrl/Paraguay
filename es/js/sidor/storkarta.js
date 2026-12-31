let selectedProvKey = 'asuncion';
let currentLayer = 'troops';
let editorActive = false;

// Kamera / Pan & Zoom-tillstånd (Startar inzoomad på södra/mellersta Sydamerika men kan zooma ut till hela kontinenten)
let viewBox = { x: 180, y: 620, w: 1250, h: 1150 };
let isPanning = false;
let panStart = { x: 0, y: 0 };

function applyViewBox() {
    const svg = document.getElementById('continent-svg');
    svg.setAttribute('viewBox', `${Math.round(viewBox.x)} ${Math.round(viewBox.y)} ${Math.round(viewBox.w)} ${Math.round(viewBox.h)}`);
}

function zoomMap(factor) {
    const nw = Math.max(350, Math.min(2400, viewBox.w / factor));
    const nh = Math.max(350, Math.min(3000, viewBox.h / factor));
    viewBox.x += (viewBox.w - nw) / 2;
    viewBox.y += (viewBox.h - nh) / 2;
    viewBox.w = nw;
    viewBox.h = nh;
    applyViewBox();
}

function focusParaguay() {
    viewBox = { x: 380, y: 820, w: 920, h: 860 };
    applyViewBox();
}

function resetView() {
    viewBox = { x: 0, y: 0, w: 1600, h: 2200 };
    applyViewBox();
}

// Mus-panorering och mushjuls-zoom
const viewportEl = document.getElementById('map-viewport');
viewportEl.addEventListener('mousedown', (e) => {
    if (e.target.classList.contains('vertex-handle') || e.target.classList.contains('label-handle')) return;
    isPanning = true;
    panStart = { x: e.clientX, y: e.clientY };
});

window.addEventListener('mousemove', (e) => {
    if (!isPanning) return;
    const svg = document.getElementById('continent-svg');
    const rect = svg.getBoundingClientRect();
    const dx = (e.clientX - panStart.x) * (viewBox.w / rect.width);
    const dy = (e.clientY - panStart.y) * (viewBox.h / rect.height);
    viewBox.x -= dx;
    viewBox.y -= dy;
    panStart = { x: e.clientX, y: e.clientY };
    applyViewBox();
});

window.addEventListener('mouseup', () => { isPanning = false; });

viewportEl.addEventListener('wheel', (e) => {
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.15 : 0.87;
    zoomMap(factor);
}, { passive: false });

function updatePolyOpacity(val) {
    document.getElementById('polygons-layer').setAttribute('opacity', (val / 100).toFixed(2));
}

function loadCustomBgFile(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(e) {
        const dataUrl = e.target.result;
        document.getElementById('bg-map-image').setAttribute('href', dataUrl);
        try {
            GameState.data.mapBgImage = dataUrl;
            GameState.save();
        } catch (err) {
            console.warn("La imagen es demasiado grande para localStorage, ¡pero se muestra durante toda la sesión!");
        }
    };
    reader.readAsDataURL(file);
}

// Beräkna tyngdpunkt (centroid) för en polygon så etiketten automatiskt hamnar i mitten
function getPolygonCenter(ptsStr) {
    const pts = ptsStr.trim().split(/\s+/).map(p => p.split(',').map(Number));
    let sx = 0, sy = 0;
    pts.forEach(([x, y]) => { sx += x; sy += y; });
    return { x: Math.round(sx / pts.length), y: Math.round(sy / pts.length) };
}

function loadSavedPolygons() {
    const custom = GameState.data.customPolygonPoints || {};
    for (let polyId in custom) {
        const el = document.getElementById(polyId);
        if (el && custom[polyId].points) {
            el.setAttribute('points', custom[polyId].points);
        }
    }
    if (GameState.data.mapBgImage) {
        document.getElementById('bg-map-image').setAttribute('href', GameState.data.mapBgImage);
    }
}

function setMapLayer(layer) {
    currentLayer = layer;
    document.getElementById('btn-layer-troops').classList.toggle('btn-active', layer === 'troops');
    document.getElementById('btn-layer-res').classList.toggle('btn-active', layer === 'resources');
    document.getElementById('btn-layer-unrest').classList.toggle('btn-active', layer === 'unrest');
    renderAll();
}

// Hur länderna i Anderna står: fördrag, varmt, avvaktande eller på väg mot alliansen
const HALL_LAND = { BOL: 'bolivia', CHL: 'chile', PER: 'peru', ECU: 'ecuador' };
function hallLage(d) { return !d ? '' : d.treaty ? 'van' : d.relation >= 70 ? 'varm' : d.relation >= 45 ? 'neutral' : 'kall'; }
function hallning(s, owner) { const k = HALL_LAND[owner]; if (!k || !s.diplomacy || !s.diplomacy[k]) return ''; return ' hall-' + hallLage(s.diplomacy[k]); }
function ritaHallning(s) {
    let r = document.getElementById('hall-ruta'); if (!r) { r = document.createElement('div'); r.id = 'hall-ruta'; document.body.appendChild(r); }
    const namn = { van: 'amigo, tratado', varm: 'amistoso', neutral: 'a la espera', kall: 'se inclina hacia la alianza' }, farg = { van: '#1f9a8a', varm: '#6fae8c', neutral: '#a39a82', kall: '#5f7f9a' };
    const ger = { bolivia: 'tropas por el Chaco', peru: 'corsarios, Técnica +1', chile: 'armas a través de los Andes', ecuador: 'mediación, Diplomacia +1' };
    let narmast = null; Object.values(HALL_LAND).forEach(k => { const d = s.diplomacy[k]; if (d && !d.treaty && (!narmast || d.relation > s.diplomacy[narmast].relation)) narmast = k; });
    r.innerHTML = '<b>Los Andes</b><br>' + Object.values(HALL_LAND).map(k => { const d = s.diplomacy[k], l = hallLage(d); return '<i style="background:' + farg[l] + '"></i>' + d.name + ': ' + namn[l] + ' (' + Math.round(d.relation) + ')' + (d.treaty ? ' · ' + ger[k] : k === narmast ? ' <span class="behov">· el más cercano a un tratado</span>' : ''); }).join('<br>') + '<br><span style="font-style:italic;color:#c9b98e">Tratado en 85. Como amigo, el país da: ' + Object.values(HALL_LAND).filter(k => !s.diplomacy[k].treaty).map(k => s.diplomacy[k].name + ' ' + ger[k]).join('; ') + '.</span>';
}
function renderAll() {
    const s = GameState.data;
    const mNames = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
    document.getElementById('date-display').textContent = mNames[s.date.month - 1] + " " + s.date.year + " (Rodear " + s.date.turn + ")";

    document.getElementById('res-gold').textContent = s.resources.gold;
    document.getElementById('res-yerba').textContent = s.resources.yerba;
    document.getElementById('res-man').textContent = s.resources.manpower;
    document.getElementById('res-weap').textContent = s.resources.modern_weapons;

    const routeBadge = document.getElementById('route-badge');
    const routeLine = document.getElementById('pacific-route-line');
    if (s.pacificRouteOpen) {
        routeBadge.textContent = "ABIERTA POR EL PACÍFICO";
        routeBadge.className = "status-tag tag-open";
        routeLine.setAttribute('stroke', '#39c24e');
    } else {
        routeBadge.textContent = "CERRADA";
        routeBadge.className = "status-tag tag-closed";
        routeLine.setAttribute('stroke', '#c92a2a');
    }

    const urqEl = document.getElementById('urquiza-status');
    if (s.covert.urquiza_rebelled) {
        urqEl.textContent = "ALIADO (¡rebelión!)";
        urqEl.style.color = "#87f598";
    } else {
        urqEl.textContent = s.covert.urquiza_loyalty + "% hacia la rebelión";
        urqEl.style.color = "#f3cf8a";
    }

    const ukRisk = s.britishInterventionRisk || 15;
    const ukBadge = document.getElementById('uk-risk-badge');
    ukBadge.textContent = ukRisk + "% (los bancos de Londres)";
    ukBadge.className = ukRisk >= 70 ? "status-tag tag-closed" : "status-tag tag-warn";

    // Rensa och rita ut etiketter baserat på aktuella polygon-positioner
    try { ritaHallning(s); } catch (e) {}
    const labelsLayer = document.getElementById('labels-layer');
    labelsLayer.innerHTML = '';

    for (let key in s.provinces) {
        const p = s.provinces[key];
        const poly = document.getElementById('prov-' + key);
        if (!poly) continue;

        poly.className.baseVal = "province owner-" + p.owner + hallning(s, p.owner);

        const savedCustom = (s.customPolygonPoints && s.customPolygonPoints['prov-' + key]) || {};
        const center = savedCustom.labelPos || getPolygonCenter(poly.getAttribute('points'));

        const titleTxt = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        titleTxt.setAttribute('x', center.x);
        titleTxt.setAttribute('y', center.y - 6);
        titleTxt.setAttribute('class', 'prov-label');
        titleTxt.textContent = p.name.split('(')[0].trim().toUpperCase();
        labelsLayer.appendChild(titleTxt);

        const badgeTxt = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        badgeTxt.setAttribute('x', center.x);
        badgeTxt.setAttribute('y', center.y + 14);
        badgeTxt.setAttribute('class', 'layer-badge');

        if (currentLayer === 'troops') {
            badgeTxt.textContent = `⚔️ ${p.garrison} | 🏰 ${p.fort}`;
        } else if (currentLayer === 'resources') {
            badgeTxt.textContent = `📦 ${p.resources}`;
        } else {
            badgeTxt.textContent = `🕵️ ${p.unrest}`;
        }
        labelsLayer.appendChild(badgeTxt);
    }

    // Reliker i sidopanelen
    const relDiv = document.getElementById('sidebar-relics');
    if (s.relics && s.relics.length > 0) {
        relDiv.innerHTML = s.relics.map(r => `<div>✨ <strong style="color:#e5b8ff;">${r.name}</strong>: ${r.bonus}</div>`).join('');
    } else {
        relDiv.textContent = "Todavía no hay reliquias. ¡Visita Misiones de élite para buscar en los templos!";
    }

    const logBox = document.getElementById('log-list');
    logBox.innerHTML = s.log.map(item => `<div class="log-entry">${item}</div>`).join('');

    if (selectedProvKey) selectProvince(selectedProvKey);
    if (editorActive) renderEditorHandles();
}

function selectProvince(key) {
    selectedProvKey = key;
    const p = GameState.data.provinces[key];
    if (!p) return;
    document.getElementById('sel-title').textContent = p.name;
    document.getElementById('sel-desc').textContent = p.desc;
    document.getElementById('sel-stats').style.display = 'block';

    const ownerNames = {
        PAR: "Paraguay (tú)",
        BRA: "Imperio del Brasil",
        ARG: "Argentina (Bartolomé Mitre)",
        BOL: "Bolivia",
        CHL: "Chile",
        PER: "Perú",
        ECU: "Ecuador",
        COL: "Estados Unidos de Colombia",
        VEN: "Venezuela",
        ALLY: "Aliado del Paraguay"
    };
    document.getElementById('sel-owner').textContent = ownerNames[p.owner] || p.owner;
    document.getElementById('sel-gar').textContent = p.garrison;
    document.getElementById('sel-fort').textContent = p.fort;
    document.getElementById('sel-res').textContent = p.resources || "-";
    document.getElementById('sel-unrest').textContent = p.unrest || "-";

    const actDiv = document.getElementById('sel-actions');
    actDiv.innerHTML = '';

    if (p.owner === 'PAR') {
        const btnRecruit = document.createElement('button');
        btnRecruit.textContent = "+100 tropas (100 hombres, 50 de oro)";
        btnRecruit.onclick = () => reinforceProvince(key);
        actDiv.appendChild(btnRecruit);

        const btnFort = document.createElement('button');
        btnFort.textContent = "Ampliar la fortaleza (150 de oro)";
        btnFort.onclick = () => fortifyProvince(key);
        actDiv.appendChild(btnFort);
    } else if (key === 'entrerios' && !GameState.data.covert.urquiza_rebelled) {
        const btnUrq = document.createElement('button');
        btnUrq.textContent = "🕵️ Hacerle cosquillas a Urquiza (operaciones encubiertas)";
        btnUrq.onclick = () => { window.location.href = "diplomati.html#covert"; };
        actDiv.appendChild(btnUrq);
    } else if (p.owner === 'BRA' || p.owner === 'ARG') {
        const btnAttack = document.createElement('button');
        btnAttack.textContent = "⚔️ Lanzar campaña contra " + p.name.split('(')[0];
        btnAttack.onclick = () => launchInvasion(key);
        actDiv.appendChild(btnAttack);
    } else {
        const btnDip = document.createElement('button');
        btnDip.textContent = "🏛️ Negociar en Diplomacia";
        btnDip.onclick = () => { window.location.href = "diplomati.html"; };
        actDiv.appendChild(btnDip);
    }
}

function reinforceProvince(key) {
    const s = GameState.data;
    if (s.resources.manpower < 100 || s.resources.gold < 50) return alert("¡Hacen falta 100 hombres y 50 de oro!");
    s.resources.manpower -= 100;
    s.resources.gold -= 50;
    s.provinces[key].garrison += 100;
    GameState.addLog("Refuerzos: " + s.provinces[key].name + " recibe 100 soldados.");
    renderAll();
}

function fortifyProvince(key) {
    const s = GameState.data;
    if (s.resources.gold < 150) return alert("¡Hacen falta 150 de oro!");
    s.resources.gold -= 150;
    s.provinces[key].fort += 1;
    GameState.addLog("Fortificaciones ampliadas: " + s.provinces[key].name + " , nivel " + s.provinces[key].fort + ".");
    renderAll();
}

function launchInvasion(key) {
    const s = GameState.data;
    const target = s.provinces[key];
    s.activeBattle = {
        provinceKey: key,
        provinceName: target.name,
        enemyGarrison: target.garrison,
        enemyFort: target.fort
    };
    GameState.save();
    window.location.href = "slag.html";
}

function advanceTurn() {
    GameState.nextTurn();
    renderAll();
}

// === AVANCERAD KARTFIPPLARE (Spara hörn, lägg till nya hörn & flytta texter) ===
function toggleMapEditor() {
    editorActive = !editorActive;
    document.getElementById('btn-edit-map').classList.toggle('btn-active', editorActive);
    document.getElementById('editor-drawer').style.display = editorActive ? 'block' : 'none';
    renderEditorHandles();
}

function savePolyState(polyId, pointsStr, labelPos) {
    if (!GameState.data.customPolygonPoints) GameState.data.customPolygonPoints = {};
    if (!GameState.data.customPolygonPoints[polyId]) GameState.data.customPolygonPoints[polyId] = {};
    if (pointsStr) GameState.data.customPolygonPoints[polyId].points = pointsStr;
    if (labelPos) GameState.data.customPolygonPoints[polyId].labelPos = labelPos;
    GameState.save();
}

function renderEditorHandles() {
    const group = document.getElementById('editor-handles');
    group.innerHTML = '';
    if (!editorActive) return;

    const svg = document.getElementById('continent-svg');
    const polys = document.querySelectorAll('polygon[id^="prov-"]');

    polys.forEach(poly => {
        const polyId = poly.id;
        let pts = poly.getAttribute('points').trim().split(/\s+/);

        // 1. Rita gula cirklar för varje hörn
        pts.forEach((pt, idx) => {
            const [x, y] = pt.split(',').map(Number);
            const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            circle.setAttribute('cx', x);
            circle.setAttribute('cy', y);
            circle.setAttribute('r', 8);
            circle.setAttribute('class', 'vertex-handle');
            circle.setAttribute('title', 'Arrastra para mover la esquina. Doble clic para crear otra esquina. Clic derecho para quitarla.');

            // Dra i hörn
            circle.onmousedown = function(ev) {
                if (ev.button !== 0) return;
                ev.stopPropagation();
                const onMove = function(moveEv) {
                    const ptSvg = svg.createSVGPoint();
                    ptSvg.x = moveEv.clientX;
                    ptSvg.y = moveEv.clientY;
                    const loc = ptSvg.matrixTransform(svg.getScreenCTM().inverse());
                    const nx = Math.round(loc.x);
                    const ny = Math.round(loc.y);
                    circle.setAttribute('cx', nx);
                    circle.setAttribute('cy', ny);
                    pts[idx] = nx + ',' + ny;
                    const joined = pts.join(' ');
                    poly.setAttribute('points', joined);
                    savePolyState(polyId, joined, null);
                };
                const onUp = function() {
                    window.removeEventListener('mousemove', onMove);
                    window.removeEventListener('mouseup', onUp);
                    renderAll();
                };
                window.addEventListener('mousemove', onMove);
                window.addEventListener('mouseup', onUp);
            };

            // Dubbelklicka: Lägg till nytt hörn mellan detta och nästa hörn!
            circle.ondblclick = function(ev) {
                ev.stopPropagation();
                const nextIdx = (idx + 1) % pts.length;
                const [x1, y1] = pts[idx].split(',').map(Number);
                const [x2, y2] = pts[nextIdx].split(',').map(Number);
                const mx = Math.round((x1 + x2) / 2);
                const my = Math.round((y1 + y2) / 2);
                pts.splice(idx + 1, 0, `${mx},${my}`);
                const joined = pts.join(' ');
                poly.setAttribute('points', joined);
                savePolyState(polyId, joined, null);
                renderAll();
            };

            // Högerklicka: Ta bort hörnet (om fler än 3 hörn finns)
            circle.oncontextmenu = function(ev) {
                ev.preventDefault();
                ev.stopPropagation();
                if (pts.length <= 3) return alert("¡Una provincia debe tener al menos 3 esquinas!");
                pts.splice(idx, 1);
                const joined = pts.join(' ');
                poly.setAttribute('points', joined);
                savePolyState(polyId, joined, null);
                renderAll();
            };

            group.appendChild(circle);
        });

        // 2. Rita turkos cirkel för att flytta provinsens text/etikett
        const savedCustom = (GameState.data.customPolygonPoints && GameState.data.customPolygonPoints[polyId]) || {};
        const center = savedCustom.labelPos || getPolygonCenter(poly.getAttribute('points'));
        const lblCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        lblCircle.setAttribute('cx', center.x);
        lblCircle.setAttribute('cy', center.y);
        lblCircle.setAttribute('r', 7);
        lblCircle.setAttribute('class', 'label-handle');

        lblCircle.onmousedown = function(ev) {
            ev.stopPropagation();
            const onMove = function(moveEv) {
                const ptSvg = svg.createSVGPoint();
                ptSvg.x = moveEv.clientX;
                ptSvg.y = moveEv.clientY;
                const loc = ptSvg.matrixTransform(svg.getScreenCTM().inverse());
                const nx = Math.round(loc.x);
                const ny = Math.round(loc.y);
                lblCircle.setAttribute('cx', nx);
                lblCircle.setAttribute('cy', ny);
                savePolyState(polyId, null, { x: nx, y: ny });
            };
            const onUp = function() {
                window.removeEventListener('mousemove', onMove);
                window.removeEventListener('mouseup', onUp);
                renderAll();
            };
            window.addEventListener('mousemove', onMove);
            window.addEventListener('mouseup', onUp);
        };
        group.appendChild(lblCircle);
    });
}

function exportPolygonCoords() {
    const out = {};
    document.querySelectorAll('polygon[id^="prov-"]').forEach(poly => {
        const savedCustom = (GameState.data.customPolygonPoints && GameState.data.customPolygonPoints[poly.id]) || {};
        out[poly.id] = {
            points: poly.getAttribute('points'),
            labelPos: savedCustom.labelPos || getPolygonCenter(poly.getAttribute('points'))
        };
    });
    navigator.clipboard.writeText(JSON.stringify(out, null, 2));
    alert("¡Todas las fronteras y posiciones de texto se copiaron al portapapeles!");
}

function resetCustomPolygons() {
    if (!confirm("¿Quieres restablecer todas las fronteras de las provincias?")) return;
    GameState.data.customPolygonPoints = {};
    GameState.save();
    window.location.reload();
}

window.onload = function() {
    loadSavedPolygons();
    applyViewBox();
    renderAll();
};
