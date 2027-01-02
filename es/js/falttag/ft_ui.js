/* Fälttåget – spelet på skärmen: fälttågslistan, genomgången före slaget, kameran,
   pekstyrningen, animationerna, panelen och resultatet. Reglerna ligger i ft_regler.js. */
(function () {
'use strict';
var STY = window.STYR, mellanslag = false, nejTill = null;
var FT = window.FT, K = FT.Karta, E = FT.Enh, L = FT.Ljud, UI = FT.UI = {};
function $(id) { return document.getElementById(id); }
var TEST = /[?&]test=1/.test(location.search);
var G = null, duk, c, DPR = 1, vw = 0, vh = 0, karta = null, kSkala = 1.5, aktuell = null;
var cam = { x: 0, y: 0, z: 1 }, sel = null, rv = null, mal = [], sikte = null, info = null, las = false, fx = [], tid = 0, dimma = null, slutTryck = 0;
var pekare = {}, nyp = null, toastT = 0;
// Övningen (resan till Chile): ov = { klar(res), tips: { valj, flytta, anfall, bekrafta, narmare, avsluta, fritt, bratt, vanta }, grad: { betyg: rubrik }, steg: {} }
var ov = null;
function sidn(s) { return (G && G.scen.sidor && G.scen.sidor[s]) || FT.SIDA[s]; }
var RANG = { nederlag: 0, taktisk: 1, seger: 2, lysande: 3 }, NIVA = ['Fácil', 'Normal', 'Difícil'];
var spar = (function () { var d = { res: {}, karna: {}, niva: 1, ljud: true, snabb: false, narbild: false }; try { var s = JSON.parse(localStorage.getItem('falttag_v1')); if (s) for (var k in s) d[k] = s[k]; } catch (e) {} return d; })();
// Riachuelos medalj ska bara komma från sjöslaget (del 3). Äldre sparningar från maskinrummet tas bort.
if (spar.res.riachuelo && !spar.res.riachuelo.del3) delete spar.res.riachuelo;
function spara() { if (TEST) return; try { localStorage.setItem('falttag_v1', JSON.stringify(spar)); } catch (e) {} }
(function () { var m = /[?&]narbild=([01])/.exec(location.search); if (m) { spar.narbild = m[1] === '1'; spara(); } })();      // narbild=1 i adressen slår på närbilden i slagen (ft_narbild_ui.js) och sparar valet, narbild=0 slår av den

// ═════════ Skärmar ═════════
function visa(id) {
  if (FT.Tal) FT.Tal.tyst();
  ['s-kampanj', 's-brief', 's-resultat', 's-slut', 'spel', 's-marsch', 's-lager', 's-tork', 's-jakt', 's-maskin', 's-resa', 's-sjo'].forEach(function (s) { if (!$(s)) return; $(s).style.display = s === id ? '' : 'none'; });
  $('s-meny').style.display = 'none'; $('s-hjalp').style.display = 'none';
  if (FT.KolUI && FT.KolUI.stang) FT.KolUI.stang();      // anfallsplanen och förtruppens rapport hör till slaget man lämnar
  if (id === 'spel') storlek();
  if (id === 's-kampanj' && FT.KrigUI && FT.KrigUI.vaken) FT.KrigUI.vaken();      // kartan på krigsskärmen vaknar
}
function mscen(id) { if (!FT.M) return null; for (var k in FT.M.SCEN) if (FT.M.SCEN[k].nod === id) return FT.M.SCEN[k]; return null; }
function moment(id) { return FT.Maskin && FT.Maskin.MOMENT.nod === id ? FT.Maskin.MOMENT : null; }
function scenFor(id) { return FT.SCEN[id] || mscen(id) || moment(id); }
function hittaNod(id) { var ut = null; FT.KAMPANJ.forEach(function (d) { d.noder.forEach(function (n) { if (n.id === id) ut = n; }); }); return ut; }
function last(n) { if (!n || !n.efter || !n.kravGrad) return false; var r = spar.res[n.efter]; return !(r && RANG[r.grad] >= RANG[n.kravGrad]); }
function byggKampanj() {
  var h = '', klara = 0, spelbara = 0;
  FT.KAMPANJ.forEach(function (del) {
    h += '<h2><span>' + del.ar + '</span>' + del.rubrik + '</h2>';
    del.noder.forEach(function (n) {
      var sc = scenFor(n.id), hyp = !!(n.hyp || (sc && sc.hyp)), r = spar.res[n.id], l = sc && last(n);
      if (sc) { spelbara++; if (r && r.grad !== 'nederlag') klara++; }
      h += '<div class="nod' + (hyp ? ' hyp' : '') + (sc ? ' spelbar' : '') + '"' + (sc ? ' data-id="' + n.id + '"' : '') + '>' +
        '<div class="n-huvud"><b>' + (sc ? sc.namn : n.namn) + '</b><span class="n-datum">' + (hyp ? 'hipotético' : (sc ? sc.datum : n.datum)) + '</span>' +
        (r ? '<span class="medalj m-' + r.grad + '">' + FT.GRAD[r.grad] + '</span>' : '') +
        (sc ? '<span class="spela">' + (l ? '🔒 Probar' : mscen(n.id) ? 'Marchar' : 'Jugar') + ' ›</span>' : '<span class="kommer">se hará más adelante</span>') + '</div>' +
        '<div class="n-text">' + (n.text || sc.kort || sc.hist) + '</div>' + (n.krav ? '<div class="n-krav">Se abre con: ' + n.krav + '</div>' : '') + '</div>';
    });
  });
  $('k-lista').innerHTML = FT.KrigUI ? FT.KrigUI.trad() : h;
  var snabb = Object.keys(FT.SCEN).filter(function (k) { return !FT.SCEN[k].ovning; }); if (FT.M) for (var mk in FT.M.SCEN) snabb.push(FT.M.SCEN[mk].nod); if (FT.Maskin) snabb.push(FT.Maskin.MOMENT.nod);
  $('k-snabb').innerHTML = snabb.map(function (id) { return '<button class="knapp liten nod spelbar" data-id="' + id + '" style="opacity:1">' + scenFor(id).namn + ' ›</button>'; }).join('') + (window.AV ? '<button class="knapp liten" data-aventyr="1">La misión de élite La Piedra del Trueno ›</button>' : '') + (FT.NarUI ? '<button class="knapp liten" data-narbild="1">Primer plano: banco de pruebas ›</button>' : '');
  $('k-lage').textContent = 'Los ' + snabb.length + ' batallas y episodios terminados. Aquí el resultado no cuenta en la guerra, salvo el del que está en turno.';
  if (TEST && $('kr-fritt')) $('kr-fritt').open = true;
}
function nivaKnappar() {
  var h = ''; NIVA.forEach(function (n, i) { h += '<button class="niva' + (spar.niva === i ? ' vald' : '') + '" data-n="' + i + '">' + n + '</button>'; });
  $('br-niva').innerHTML = h;
}
function brief(id) {
  var sc = scenFor(id), nod = hittaNod(id), l = last(nod), ms = mscen(id); aktuell = id;
  var pb = sc.befal || 'lopez'; $('br-bild').style.display = sc.befal === null ? 'none' : ''; $('br-bild').src = (window.FT_PORTRATT && window.FT_PORTRATT[pb]) || ('portraits/commanders/' + pb + '.jpg');
  $('br-namn').textContent = sc.namn; $('br-datum').textContent = sc.datum + ' · ' + sc.plats; $('br-befal').textContent = sc.befalNamn || '';
  $('br-hist').textContent = sc.hist; $('br-uppdrag').textContent = sc.uppdrag; $('br-tips').textContent = sc.tips || '';
  $('br-hyp').style.display = sc.hyp ? '' : 'none';
  var ikrig = FT.KrigUI && FT.KrigUI.arNu(id); if (FT.KrigUI) l = false;
  $('br-las').style.display = FT.KrigUI || l ? '' : 'none';
  if (FT.KrigUI) $('br-las').textContent = ikrig ? 'Esto es lo que sigue en la guerra. El resultado decide hacia dónde va la guerra.' : 'Juego libre: el resultado no cuenta en la guerra.';
  else if (l) $('br-las').textContent = 'Bloqueado en la campaña: ' + nod.krav + '. Puedes probarlo de todos modos.';
  var sdag = ms && FT.MUI ? FT.MUI.sparadDag(ms.id) : 0;
  $('br-start').textContent = sdag ? 'Continuar la marcha (día ' + sdag + ')' : l ? 'Probar de todos modos' : ms ? 'Partir de Trinchera' : moment(id) ? 'Parte 1: Bajar a la sala de máquinas' : 'Al campo de batalla';
  $('br-om').style.display = sdag ? '' : 'none';
  if ($('br-del2')) $('br-del2').style.display = moment(id) && FT.ResaUI ? '' : 'none';
  if ($('br-del3')) $('br-del3').style.display = moment(id) && FT.SjoUI ? '' : 'none';
  $('br-niva-rubrik').textContent = ms ? 'Dificultad (influye en cuánto resiste Paysandú)' : 'Dificultad';
  if ($('br-dokt')) { var dt = FT.SCEN[id] ? doktrinText() : ''; if (FT.KrigUI && FT.SCEN[id]) { var lr = FT.KrigUI.lageRad(id); if (lr) dt += (dt ? ' ' : '') + lr; } $('br-dokt').style.display = dt ? '' : 'none'; $('br-dokt').textContent = dt; }
  if (FT.KolUI) FT.KolUI.brief(sc);
  gevarKnapp(sc, ikrig);
  nivaKnappar(); visa('s-brief');
  if (FT.Tal && $('br-tal')) { $('br-tal').setAttribute('data-tal', 'brief_' + id); FT.Tal.visaKnappar($('s-brief')); FT.Tal.spela('brief_' + id); }
}

// Fritt spel: ett slag som kriget kan ha ändrat går att prova på båda sätten (scen.prova). I kriget avgör det du har gjort.
function gevarKnapp(sc, ikrig) {
  var d = $('br-prova'), b = $('br-dokt'); if (d) d.remove(); if (!sc.prova || ikrig || !b) return;
  d = document.createElement('button'); d.id = 'br-prova'; d.type = 'button'; d.className = 'knapp liten'; d.style.margin = '8px 0';
  function text() { d.textContent = UI.prova ? sc.prova.pa : sc.prova.av; } d.onclick = function () { L.klick(); UI.prova = !UI.prova; text(); }; text(); b.parentNode.insertBefore(d, b.nextSibling);
}
UI.prova = /[?&]gevar=1/.test(location.search);

// ═════════ Start av slag ═════════
function synka(u) { u.vx = K.cx(u.q); u.vy = K.cy(u.q, u.r); u.vs = u.str; if (u.va == null) u.va = 1; }
UI.ovning = function (id, o) { ov = { klar: o.klar, tips: o.tips, grad: o.grad, efter: o.efter || '', steg: {}, res: null }; UI.starta(id); };
function ovHud() {
  var e = $('ov-tips'); if (!e) return;
  if (!ov || !G || G.over) { e.style.display = 'none'; return; }
  var t = ov.tips, s = ov.steg, x;
  if (G.sida !== G.spelare) x = t.vanta;
  else if (!s.flytt) x = sel ? t.flytta : t.valj;
  else if (!s.anfall) x = sikte ? t.bekrafta : sel && mal.length ? t.anfall : t.narmare;
  else if (!s.tur) x = t.avsluta;
  else x = G.tur >= G.scen.turer - 1 ? t.bratt : t.fritt;
  if (e.textContent !== x) e.textContent = x; e.style.display = '';
}
function lamnaOvning(res) { var o = ov; ov = null; ovHud(); G = null; if (o && o.klar) o.klar(res); else tillKampanj(true); }
UI.starta = function (id) {
  var sc = FT.SCEN[id]; aktuell = id; if (ov && !sc.ovning) ov = null; if (ov) { ov.steg = {}; ov.res = null; }
  var dk = puls();
  var kb = FT.KrigUI ? FT.KrigUI.bonus(id) : 0;   // läget i kriget ger fler eller färre prestige
  var an = !ov && FT.KrigUI && FT.KrigUI.slagAndring ? FT.KrigUI.slagAndring(id) : {};      // det du har ändrat i kriget: fiender som fattas och egna som kommer till
  if (!ov && sc.prova && (UI.prova || sc.prova.annars) && !(FT.KrigUI && FT.KrigUI.arNu(id))) an = UI.prova ? sc.prova.med() : sc.prova.annars();
  G = FT.nytt(sc, { niva: ov ? 0 : spar.niva, karna: spar.karna, seed: TEST ? 4242 : undefined, dokt: dk, evak: !ov && !!(FT.KrigUI && FT.KrigUI.evak && FT.KrigUI.evak()), bonus: Math.max(-sc.prestige.py, Math.min(40, 8 * (dk.folk || 0)) + kb), mot: FT.KrigUI && FT.KrigUI.mot ? FT.KrigUI.mot(id) : null, bort: an.bort, till: an.till, senare: an.senare, strand: an.strand, terr: an.terr, lager: an.lager });
  if (sc.kolonner && FT.Kol) FT.Kol.borja(G, { forsk: FT.KolUI ? FT.KolUI.forsk() : {}, traning: spar.traning || {} });      // slag i kolonnskala (ft_kolonn.js): forskning, träning, gravar och förtruppens rapport
  if (!ov && window.Pulsen && window.PulsenUI && PulsenUI.pa) { Pulsen.signal(spar.res[id] ? 'slag_omspel' : 'slag_start'); if (spar.niva === 2) Pulsen.signal('niva_svar'); }
  sel = null; rv = null; mal = []; sikte = null; info = null; fx = []; las = false; slutTryck = 0;
  G.enh.forEach(synka);
  G.mal.forEach(function (m) { var u = G.at[m.r * G.W + m.q]; m.nat = u ? u.nat : (m.agare === 'py' ? 'py' : 'br'); });
  kSkala = Math.min(2, Math.max(1, Math.sqrt(5.5e6 / (K.bredd(G) * K.hojd(G)))));
  karta = K.mala(G, kSkala);
  visa('spel');
  cam.z = Math.max(0.7, Math.min(1.3, vh / 430));
  var mx = 0, my = 0, n = 0; FT.levande(G, G.spelare).forEach(function (u) { mx += u.vx; my += u.vy; n++; });
  if (sc.borja) centrera(K.cx(sc.borja[0]), K.cy(sc.borja[0], sc.borja[1])); else centrera(mx / n, my / n);      // står du på flera håll hamnar mitten där ingen står
  byggDimma(); hud();
  toast(sc.namn + ' · ' + sc.datum, 2800); L.trumma();
  var gNu = G; if (!ov && !TEST && sc.uppdrag) setTimeout(function () { if (G === gNu && !overlagg() && G.tur === 1) toast(sc.uppdrag.replace(/^([^.]+\.) .*$/, '$1'), 7000, true); }, 3000);      // bara första meningen: hela uppdraget står under målet högst upp
  if (G.rapport && FT.KolUI && !TEST) FT.KolUI.rapport(G);
  if (G.sida !== G.spelare) { las = true; motdrag().then(efterMotdrag); }
  else if (G.vagn) setTimeout(function () { if (G === gNu && G.vagn) vagnKort(); }, TEST ? 0 : 1500);
};
// Ett värde i den sparade filen (för ft_kolonn_ui.js: träningen och det som provas). Med två argument sparas det.
UI.minne = function (k, v) { if (arguments.length > 1) { spar[k] = v; spara(); } return spar[k]; };
function centrera(x, y) { cam.x = x - vw / (2 * cam.z); cam.y = y - (vh - 40) / (2 * cam.z); klam(); }
function klam() {
  if (!G) return;
  var bw = K.bredd(G), bh = K.hojd(G), sw = vw / cam.z, sh = vh / cam.z, m = 46, topp = 50 / cam.z, bott = 104 / cam.z;
  cam.x = bw + 2 * m <= sw ? (bw - sw) / 2 : Math.max(-m, Math.min(bw - sw + m, cam.x));
  cam.y = bh + topp + bott <= sh ? (bh - sh) / 2 + (bott - topp) / 2 : Math.max(-topp, Math.min(bh - sh + bott, cam.y));
}
function storlek() {
  if (!duk) return;
  DPR = Math.min(window.devicePixelRatio || 1, 2.5); vw = window.innerWidth; vh = window.innerHeight;
  duk.width = Math.round(vw * DPR); duk.height = Math.round(vh * DPR); duk.style.width = vw + 'px'; duk.style.height = vh + 'px';
  klam();
}
function byggDimma() {
  if (!G) return;
  var a = G.synHex[G.spelare], p = new Path2D(), n = 0;
  for (var i = 0; i < a.length; i++) if (!a[i]) { var q = i % G.W, r = (i / G.W) | 0; p.moveTo(K.cx(q) + K.R, K.cy(q, r)); for (var k = 1; k < 6; k++) p.lineTo(K.cx(q) + K.R * Math.cos(k * Math.PI / 3), K.cy(q, r) + K.R * Math.sin(k * Math.PI / 3)); p.closePath(); n++; }
  dimma = n ? p : null;
}

// ═════════ Tid och effekter ═════════
function fartNu() { var f = TEST ? 40 : (spar.snabb ? 2.6 : 1); if (las && G && G.sida !== G.spelare) f *= 1.5; if ((Object.keys(pekare).length || mellanslag) && las) f *= 4;      // håll fingret, musknappen eller mellanslag för att snabbspola
  return f; }
function vanta(ms) { return new Promise(function (ok) { setTimeout(ok, ms / fartNu()); }); }
function tween(ms, fn) {
  return new Promise(function (ok) {
    var t0 = performance.now();
    (function steg() { var k = Math.min(1, (performance.now() - t0) * fartNu() / ms); fn(k); if (k < 1) (TEST ? setTimeout : requestAnimationFrame)(steg, 4); else ok(); })();
  });
}
function rokMoln(x, y, n, spr) { for (var i = 0; i < n; i++) fx.push({ t: 'rok', x: x + (Math.random() - 0.5) * spr, y: y + (Math.random() - 0.5) * spr * 0.5, r: 3 + Math.random() * 3, t0: tid + Math.random() * 120, dur: 800 + Math.random() * 500, vx: (Math.random() - 0.5) * 6, vy: -5 - Math.random() * 7 }); }
function blixt(x, y, r) { fx.push({ t: 'blixt', x: x, y: y, r: r, t0: tid, dur: 120 }); }
function tal(u, text, farg, dy) { fx.push({ t: 'tal', x: u.vx, y: u.vy - 30 - (dy || 0), text: text, farg: farg || '#ffe07a', t0: tid, dur: 1200 }); }
function kula(x0, y0, x1, y1, dur, raket) { fx.push({ t: 'kula', x0: x0, y0: y0, x1: x1, y1: y1, t0: tid, dur: dur / fartNu(), raket: raket }); }
function small(x, y) { fx.push({ t: 'small', x: x, y: y, t0: tid, dur: 520 }); rokMoln(x, y, 5, 14); }
function toast(text, ms, bred) { var t = $('toast'); t.textContent = text; t.className = 'pa'; if (bred) t.classList.add('bred'); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('pa'); }, ms || 2200); }      // bred: en berättande rad över hela bredden
function baner(text) { var b = $('baner'); b.textContent = text; b.style.display = text ? '' : 'none'; }
async function kameraTill(x, y, topp, bott) {
  var sx = (x - cam.x) * cam.z, sy = (y - cam.y) * cam.z;
  if (sx > vw * 0.12 && sx < vw * 0.88 && sy > (topp || 80) && sy < vh - (bott || 140)) return;
  var x0 = cam.x, y0 = cam.y; centrera(x, y); var x1 = cam.x, y1 = cam.y;
  await tween(260, function (k) { var e = k * k * (3 - 2 * k); cam.x = x0 + (x1 - x0) * e; cam.y = y0 + (y1 - y0) * e; });
}

async function skjut(X, Y, f, visa) {      // visa: talet som ska stå över förbandet, om det är ett annat än f (kolonnernas förluster räknas i delarnas skala)
  var x0 = X.vx, y0 = X.vy - 8, x1 = Y.vx, y1 = Y.vy - 6, dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / l, uy = dy / l, i;
  if (X.T.kl === 'inf') {
    L.salva();
    for (i = 0; i < 5; i++) blixt(x0 + ux * 17 + (Math.random() - 0.5) * 16, y0 + uy * 17 + (Math.random() - 0.5) * 8, 2.6);
    rokMoln(x0 + ux * 19, y0 + uy * 19, 8, 20); await vanta(300);
  } else if (X.T.kl === 'cav') {
    L.hovar(); var bx = X.vx, by = X.vy;
    await tween(180, function (k) { X.vx = bx + dx * 0.44 * k; X.vy = by + dy * 0.44 * k; });
    L.klang(); blixt(x1 - ux * 10, y1 - uy * 10, 5); rokMoln(x1 - ux * 12, y1 + 8, 3, 10);
    await tween(200, function (k) { X.vx = bx + dx * 0.44 * (1 - k); X.vy = by + dy * 0.44 * (1 - k); });
  } else if (X.T.raket) {
    L.raket(); kula(x0 + 6 * X.face, y0 - 14, x1, y1, 460, true); await vanta(460); L.small(); small(x1, y1);
  } else {
    L.kanon(); blixt(x0 + ux * 15, y0 + uy * 15, 8); rokMoln(x0 + ux * 17, y0 + uy * 17, 7, 12);
    kula(x0 + ux * 15, y0 + uy * 15, x1, y1, 320); await vanta(320); L.small(); small(x1, y1);
  }
  var tf = visa == null ? f : visa;
  tal(Y, tf > 0 ? '−' + tf : '0', tf > 0 ? (Y.sida === G.spelare ? '#ff7a6b' : '#ffe07a') : 'rgba(230,230,230,0.8)');
  Y.vs = Math.max(0, Y.vs - f);
  await vanta(230);
}

var HAND = {
  flytt: async function (e, ai) {
    var u = FT.enhet(G, e.id), W = G.W, syns = u.sida === G.spelare || u.synlig || u._syntes;
    if (!syns || e.vag.length < 2) { synka(u); return; }
    if (ai) await kameraTill(K.cx(e.vag[e.vag.length - 1] % W), K.cy(e.vag[e.vag.length - 1] % W, (e.vag[e.vag.length - 1] / W) | 0));
    u._visa = true; var slutFace = u.face;
    for (var s = 1; s < e.vag.length; s++) {
      var a = e.vag[s - 1], b = e.vag[s], x0 = K.cx(a % W), y0 = K.cy(a % W, (a / W) | 0), x1 = K.cx(b % W), y1 = K.cy(b % W, (b / W) | 0);
      if (x1 !== x0) u.face = x1 > x0 ? 1 : -1;
      if (s % 2) (u.T.kl === 'cav' ? L.hovar : L.steg)();
      await tween(u.T.kl === 'cav' || u.T.mt === 3 ? 85 : 125, function (k) { u.vx = x0 + (x1 - x0) * k; u.vy = y0 + (y1 - y0) * k - Math.sin(k * Math.PI) * 1.6; });
    }
    u.face = slutFace; u._visa = false; synka(u);
    if (!ai) await kameraTill(u.vx, u.vy, 70, 150);
  },
  upptackt: async function (e) {
    var av = FT.enhet(G, e.av); toast(av.sida === G.spelare ? '¡Enemigo a la vista!' : '¡El enemigo nos ha visto!');
    e.ids.forEach(function (id) { var u = FT.enhet(G, id); if (u.vx == null) synka(u); });
    await vanta(350);
  },
  mal: async function (e) {
    var m = G.mal.filter(function (x) { return x.id === e.mal; })[0], u = G.at[m.r * G.W + m.q]; if (u) m.nat = u.nat;
    if (e.sida === G.spelare) { toast('Tomado: ' + m.namn + '  (+' + e.v + ' de prestigio)', 2600); L.flagga(); } else { toast('Perdido: ' + m.namn + (m.egen ? '. ' + m.egen.forlust : ''), m.egen ? 4200 : 2600); L.fel(); if (m.egen) await vanta(1600); }
    fx.push({ t: 'ring', x: K.cx(m.q), y: K.cy(m.q, m.r), t0: tid, dur: 700 }); await vanta(450);
  },
  strid: async function (e, ai) {
    var A = FT.enhet(G, e.a), D = FT.enhet(G, e.d), res = e.res, stodF = 0, i;
    A._visa = D._visa = true;
    if (D.vx !== A.vx) { A.face = D.vx > A.vx ? 1 : -1; D.face = -A.face; }
    if (!e.tyst) {      // tyst: striden har redan visats i närbild (ft_narbild_ui.js), här förs bara följderna in på kartan
      await kameraTill((A.vx + D.vx) / 2, (A.vy + D.vy) / 2, 90, 150);
      if (e.bakhall) { toast('¡Emboscada! ' + A.namn + ' estaba escondida.', 2400); await vanta(300); }
      if (e.ord && !TEST) { toast(e.ord.fore, 6000, true); await vanta(1500); }      // slaget i kolonner, fiendens drag: först vem som anfaller vem
      for (i = 0; i < res.stod.length; i++) { var S = FT.enhet(G, res.stod[i].id); stodF += res.stod[i].f; tal(S, 'apoyo', '#c8e6ff', 8); await skjut(S, A, res.stod[i].f); }
      var aF = res.aF - stodF, vA = e.real ? Math.max(0, e.real.a - stodF) : null, vD = e.real ? e.real.d : null;      // e.real: kolonnernas verkliga förluster, samma tal som orden och närbilden ger
      if (res.seg) { tal(D, '¡Defensa tenaz!', '#ffffff', 12); await vanta(200); }
      if (res.fjarr) { await skjut(A, D, res.dF, vD); if (res.dS) tal(D, '▼ ' + res.dS + ' aplastada', '#ffb347', 13); }
      else if (res.forst === 'D') { if (res.svar) await skjut(D, A, aF, vA); if (A.vs > 0) await skjut(A, D, res.dF, vD); }
      else if (res.forst === 'A') { await skjut(A, D, res.dF, vD); if (res.svar && D.vs > 0) await skjut(D, A, aF, vA); }
      else { if (res.svar) { var p = skjut(D, A, aF, vA); await skjut(A, D, res.dF, vD); await p; } else await skjut(A, D, res.dF, vD); }
    }
    A.vs = e.aEfter; D.vs = e.dEfter;
    (e.extra || []).forEach(function (x) { var xu = FT.enhet(G, x.id); if (xu) xu.vs = x.efter; });
    if (e.retratt && !e.dDod) {
      var x0 = D.vx, y0 = D.vy, x1 = K.cx(D.q), y1 = K.cy(D.q, D.r); tal(D, 'cede', '#ffffff', 10);
      await tween(260, function (k) { D.vx = x0 + (x1 - x0) * k; D.vy = y0 + (y1 - y0) * k; });
    }
    if (e.fast) tal(D, '¡no cede!', '#ffffff', 10);
    if (e.nere) { var nu = FT.enhet(G, e.nere); tal(nu, 'cuerpo a tierra', '#ffb347', 2); }
    var doda = []; if (e.dDod) doda.push(D); if (e.aDod) doda.push(A);
    (e.extra || []).forEach(function (x) { if (x.dod) doda.push(FT.enhet(G, x.id)); });
    for (i = 0; i < doda.length; i++) {
      var u = doda[i]; rokMoln(u.vx, u.vy, 8, 26);
      toast(u.namn + (e.evak === u.id ? ' se quiebra. Los camilleros llevan a los heridos al hospital de campaña' + (G.evak && G.evak.pa ? ', y en el turno ' + G.evak.pa.tur + ' estarán los que puedan volver.' : '.') : e.kapitulerar && u === D ? (u.T.tung ? ': batería tomada' : u.T.tross ? ' no lograron escapar. Los heridos ahora son prisioneros.' : ' se rinde') : ' está eliminada'), e.evak === u.id ? 3400 : 2200);
      await tween(420, function (k) { u.va = 1 - k; }); u._dor = false;
    }
    A._visa = D._visa = false; await vanta(120);
    if (e.ord && !TEST) { toast(e.ord.kort, 6000, true); await vanta(2400); }      // och sedan hur det gick. Hela raden kommer i sammanfattningen efter draget
  },
  forst: async function (e) {
    if (e.evak) baner('');      // motståndarens drag är över, och skylten skulle täcka texten
    var ft = (G.scen.forst_trupper || []).filter(function (f) { return f.text === e.text; })[0];
    toast(e.text, e.lang ? 6500 : ft ? 3600 : 4200); L.signal();      // utan röst som läser får texten stå längre
    if (FT.Tal) { if (e.tal) FT.Tal.spela(e.tal, { avbryt: true }); else if (ft) FT.Tal.spela('forst_' + G.scen.id + '_' + ft.tur, { avbryt: true }); }
    var forsta = FT.enhet(G, e.ids[0]), egenM = e.visa && G.mal.filter(function (m) { return m.id === e.visa; })[0]; e.ids.forEach(function (id) { var u = FT.enhet(G, id); synka(u); u.va = 0; });
    if (egenM) { await kameraTill(K.cx(egenM.q), K.cy(egenM.q, egenM.r)); fx.push({ t: 'ring', x: K.cx(egenM.q), y: K.cy(egenM.q, egenM.r), t0: tid, dur: 1400 }); }      // det gäller ett mål: visa var det ligger
    else if (forsta && (forsta.sida === G.spelare || forsta.synlig)) await kameraTill(forsta.vx, forsta.vy);
    await tween(600, function (k) { e.ids.forEach(function (id) { FT.enhet(G, id).va = k; }); });
    await vanta(e.lang ? 5200 : ft ? 500 : 3200);
  },
  fyll: async function (e) { var u = FT.enhet(G, e.id); if (u.sida === G.spelare) { tal(u, 'munición +' + e.n, '#bfe8ff'); L.klick(); await vanta(160); } },
  forstark: async function (e) { var u = FT.enhet(G, e.id); u.vs = u.str; if (u.sida === G.spelare || u.synlig) { tal(u, 'reforzada +' + e.n, '#b6ffb0'); L.klick(); await vanta(160); } },
  ute: async function (e) {      // förband som har nått vägen ut: de är undan, och räknas inte som förlorade
    var l = e.ids.map(function (id) { var u = FT.enhet(G, id); u._dor = true; return u; }); await kameraTill(l[0].vx, l[0].vy); toast(l.map(function (u) { return u.namn; }).join(', ') + (l.length > 1 ? ' a salvo.' : l[0].T.tross ? ' llegaron a la salida.' : ' a salvo.'), 2400); L.klick();
    await tween(520, function (k) { l.forEach(function (u) { u.va = 1 - k; u.vy = K.cy(u.q, u.r) + 26 * k; }); }); l.forEach(function (u) { u._dor = false; }); hud();
  },
  vagn: async function () {},
  bomb: async function (e) {      // bombardemanget: salva efter salva från kullarna, och sedan vad det kostade
    baner(''); toast(e.text, 9000); await kameraTill(K.cx(G.scen.bomb.runt[0]), K.cy(G.scen.bomb.runt[0], G.scen.bomb.runt[1])); var n = e.traff.length, i;
    for (i = 0; i < Math.max(n, 8); i++) { var t = e.traff[i], u = t && FT.enhet(G, t.id), x = u ? u.vx : K.cx(G.scen.bomb.runt[0]) + (Math.random() - 0.5) * 300, y = u ? u.vy : K.cy(G.scen.bomb.runt[0], G.scen.bomb.runt[1]) + (Math.random() - 0.5) * 200; if (i % 2 === 0) L.kanon(); rokMoln(x, y, 6, 30); if (u) { u.vs = Math.max(1, u.vs - t.f); if (u.sida === G.spelare || u.synlig) tal(u, '−' + t.f, '#ff9a7a'); } await vanta(190); }
    await vanta(900); $('toast').classList.remove('pa'); await vanta(200);      // skylten om motståndarens drag kommer på samma plats
  },
  slutskjutet: async function (e) { var u = FT.enhet(G, e.id); tal(u, 'sin cartuchos', '#ffb347', 10); toast(u.namn + ' gastó los cartuchos y vuelve a tomar los fusiles de chispa.', 3200); await vanta(900); },
  vader: async function (e) { toast(e.vader === 'regn' ? 'Llueve a cántaros. Las llaves de chispa fallan.' : 'Está aclarando.', 3000); await vanta(300); }
};
async function spela(ev, ai) {
  var i;
  for (i = 0; i < ev.length; i++) if (ev[i].t === 'ute') ev[i].ids.forEach(function (id) { FT.enhet(G, id)._dor = true; });
  for (i = 0; i < ev.length; i++) if (ev[i].t === 'strid') { if (ev[i].dDod) FT.enhet(G, ev[i].d)._dor = true; if (ev[i].aDod) FT.enhet(G, ev[i].a)._dor = true; (ev[i].extra || []).forEach(function (x) { if (x.dod) FT.enhet(G, x.id)._dor = true; }); }
  for (i = 0; i < ev.length; i++) if (HAND[ev[i].t]) await HAND[ev[i].t](ev[i], ai);
  G.enh.forEach(function (u) { u._dor = false; u._visa = false; u._syntes = u.synlig; if (u.alive) synka(u); });
  byggDimma();
}

// ═════════ Spelarens handlingar ═════════
function valj(u) { sel = u; info = null; sikte = null; rv = u && !u.moved ? FT.rackvidd(G, u) : null; mal = u ? FT.malFor(G, u) : []; hud(); if (u && !las) kameraTill(u.vx, u.vy, 56, 112); }
function efter(u) { if (u && u.alive) valj(u); else valj(null); }
function tryck(q, r) {
  if (las || !G || G.over || G.sida !== G.spelare) return;
  var i = r * G.W + q, u = G.at[i];
  if (u && u.sida !== G.spelare && !u.synlig) u = null;
  if (u && u.sida === G.spelare) { L.klick(); valj(sel === u ? null : u); return; }
  if (u && sel && mal.indexOf(u) >= 0) {
    if (sikte && sikte.e === u) { anfall(); return; }
    sikte = { e: u, est: FT.uppskatta(G, sel, u, 60), stod: narbildPa() && !sel.delar && FT.Drabb.galler(G, sel, u) ? FT.Drabb.stodMojliga(G, sel, u) : [] }; L.klick(); hud(); kameraTill((sel.vx + u.vx) / 2, (sel.vy + u.vy) / 2, 90, 150); return;
  }
  // en fiende som inte går att anfalla: säg varför, och behåll förbandet. Ett tryck till på samma fiende visar vem det är.
  if (u && sel && nejTill !== u) { nejTill = u; sikte = null; hud(); L.fel(); toast(sel.fired ? sel.namn + ' ya ha disparado en este turno.' : sel.ammo <= 0 ? sel.namn + ' no tiene munición.' : 'Demasiado lejos.' + (sel.moved ? '' : ' Acércate antes.'), 2000); return; }
  nejTill = null;
  if (u) { sel = null; rv = null; mal = []; sikte = null; info = { u: u }; hud(); return; }
  if (sel && rv && rv[i] && rv[i].stopp && !sel.moved) { flytta(q, r); return; }
  sel = null; rv = null; mal = []; sikte = null; info = { q: q, r: r }; hud();
}
async function flytta(q, r) { las = true; var u = sel, ev = FT.flytta(G, u, q, r, rv); sikte = null; if (ev) await spela(ev); las = false; if (ov && ev) ov.steg.flytt = 1; efter(u); }
// Närbilden (ft_narbild_ui.js): spelarens anfall på en rutas håll spelas skede för skede, med de förband som valts att gå med.
// Den är ett prov än så länge och därför avstängd från början. Den slås på i slagets meny, eller med narbild=1 i adressen (valet sparas).
function narbildPa() { return spar.narbild === true && !ov && !!FT.NarUI && !!FT.Drabb && G && !G.scen.ovning; }
// Slag i kolonnskala: en kolonn som stormar en fiende intill gör det alltid som ett minislag (ft_kolonn.js, ft_kolonn_ui.js)
function minislag(u, e) { return !!(u.delar && e.delar && FT.Kol && FT.KolUI && FT.NarUI && FT.Kol.huvud(u) && FT.dist(u.q, u.r, e.q, e.r) === 1); }
function stodHud() {
  var e = $('stod'); if (!e) return;
  if (!sikte || !sikte.stod || !sikte.stod.length || las) { e.style.display = 'none'; e.innerHTML = ''; return; }
  var h = '<span>Coordinar el ataque:</span>';
  sikte.stod.forEach(function (s, i) { h += '<button data-i="' + i + '"' + (s.pa ? ' class="pa"' : '') + '>' + (s.pa ? '✓ ' : '+ ') + s.u.namn.replace(/</g, '&lt;') + ' · ' + (s.roll === 'eld' ? (s.u.T.raket ? 'cohetes primero' : 'fuego primero') : s.roll === 'flank' ? 'contra el flanco' : 'segunda línea') + '</button>'; });
  e.innerHTML = h; e.style.display = '';
}
async function anfall() {
  if (!sel || !sikte || las) return; las = true; var u = sel, e = sikte.e, stod = (sikte.stod || []).filter(function (s) { return s.pa; });
  if (minislag(u, e)) {      // en kolonn anfaller: först anfallsplanen, sedan minislaget i närbild
    var plan = await FT.KolUI.plan(G, u, e);
    if (!plan) { las = false; hud(); return; }
    sikte = null; hud();
    var hk = await FT.NarUI.spela(G, u, e, [], { kol: plan, fart: function () { return spar.snabb ? 2 : 1; } });
    hk.forEach(function (h) { h.tyst = true; }); await spela(hk);
    las = false; efter(u); return;
  }
  sikte = null; hud();
  if (narbildPa() && FT.Drabb.galler(G, u, e)) {
    var hand = await FT.NarUI.spela(G, u, e, stod, { fart: function () { return spar.snabb ? 2 : 1; } });
    hand.forEach(function (h) { h.tyst = true; }); await spela(hand);
  } else await spela([FT.strid(G, u, e)]);
  las = false; if (ov) { ov.steg.anfall = 1; ov.steg.flytt = 1; } efter(u); }
async function motdrag() {
  var rader = [], ord = G.kol && FT.KolUI ? FT.KolUI : null, tur0 = G.tur;      // slaget i kolonner: fiendens drag berättas i ord (ft_kolonn_ui.js)
  while (!G.over && G.sida !== G.spelare) {
    if (!ord) baner(sidn(G.sida) + ' juega…');      // i slaget i kolonner står raderna om anfallen där skylten annars sitter, och panelen säger vem som drar
    var n = 0;
    while (!G.over) {
      var ev = FT.AI.nasta(G); if (!ev) break;
      if (ord) ev.forEach(function (e) { var x = ord.dragOrd(G, [e])[0]; if (x) { rader.push(x.text); if (e.t === 'strid') e.ord = x; } });      // e.ord: orden som kartan visar medan anfallet spelas
      await spela(ev, true);
      if (++n > 300) break;
    }
    await spela(FT.slutaTur(G), true);
  }
  baner('');
  if (ord && rader.length && !G.over) await ord.drag(G, rader, tur0);
}
function efterMotdrag() {
  las = false; byggDimma(); hud();
  if (G.over) { resultat(); return; }
  if (G.paus) { uppehall(); return; }
  toast('Turno ' + G.tur + ' de ' + G.scen.turer + ' · te toca', 2000); L.trumma();
  if (G.vagn) vagnKort();
  if (G.strand && !G.strandKort && G.tur > G.strand.senare[0].tur) { G.strandKort = true; if (!TEST) UI.kort(G.strand.rubrik, G.strand.text); }      // valet, en gång, när kanonerna är på väg
}
// En ny vagn står vid kyrkan (scen.vagnar): spelaren bestämmer vad den ska lasta. Den går att köra samma tur.
function vagnKort() {
  var v = G.scen.vagnar, lista = FT.laster(G), d;
  function lasta(id) { var u = FT.lasta(G, id); if (d) d.remove(); las = false; if (!u) return; synka(u); u.va = 1; byggDimma(); L.klick(); toast(u.namn + '. La carreta está cargada: llévala al norte.', 2600); valj(u); }
  if (!lista.length) return; if (TEST) { lasta(lista[0].id); return; }
  if ($('vagnkort')) $('vagnkort').remove();
  las = true; valj(null); d = document.createElement('div'); d.classList.add('skarm', 'lager'); d.id = 'vagnkort'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true');
  d.innerHTML = '<div class="ruta"><h2></h2><p></p><div class="up-val"></div></div>'; d.querySelector('h2').textContent = 'Carreta ' + G.vagn.nr + ' de ' + v.antal;
  d.querySelector('p').textContent = G.vagn.nr === 1 ? 'Está en la puerta norte, con los bueyes uncidos. Si sostienen la iglesia, el próximo turno viene otra. ¿Qué carga?' : G.vagn.nr === v.antal ? 'Es la última. ¿Qué carga?' : '¿Qué carga?';
  lista.forEach(function (l) { var k = document.createElement('button'), n = G.lager[l.id]; k.type = 'button'; k.className = 'up-v'; k.dataset.id = l.id; k.innerHTML = '<em></em><b></b><span></span>'; k.children[0].textContent = n === 1 ? 'queda una carga' : n + ' cargas quedan'; k.children[1].textContent = l.rubrik; k.children[2].textContent = n === 1 && l.sist ? l.sist : l.text; k.onclick = function () { lasta(l.id); }; d.querySelector('.up-val').appendChild(k); });
  document.body.appendChild(d);
}
// Uppehållet mitt i slaget (scen.uppehall): kortet berättar vad som händer, och spelaren väljer vad dagarna ska användas till
function uppehall() {
  var up = G.scen.uppehall, valda = [], d = document.createElement('div'), b;
  function klar() { FT.uppehall(G, valda); d.remove(); G.enh.forEach(function (u) { if (u.alive) { u.va = 1; synka(u); } }); G.mal.forEach(function (m) { var u = G.at[m.r * G.W + m.q]; m.nat = u && u.sida === m.agare ? u.nat : null; }); fx = []; centrera(K.cx(G.scen.borja[0]), K.cy(G.scen.borja[0], G.scen.borja[1])); efterMotdrag(); }
  if (TEST) { valda = up.val.slice(0, up.antal).map(function (v) { return v.id; }); klar(); return; }
  las = true; d.classList.add('skarm', 'lager'); d.id = 'uppehall'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true');
  d.innerHTML = '<div class="ruta"><h2></h2><div class="up-text"></div><div class="up-val"></div><button class="knapp gron" type="button"></button></div>'; d.querySelector('h2').textContent = up.rubrik;
  up.text.forEach(function (t) { var p = document.createElement('p'); p.textContent = t; d.querySelector('.up-text').appendChild(p); });
  b = d.querySelector('.knapp.gron');
  function visaVal() { var n = up.antal - valda.length; d.querySelectorAll('.up-v').forEach(function (k) { var pa = valda.indexOf(k.dataset.id) >= 0; k.setAttribute('aria-pressed', pa); k.disabled = !pa && !n; }); b.disabled = n > 0; b.textContent = n === up.antal ? 'Elige dos' : n ? 'Elige una más' : 'Así lo hacemos ›'; }
  up.val.forEach(function (v) { var k = document.createElement('button'); k.type = 'button'; k.className = 'up-v'; k.dataset.id = v.id; k.innerHTML = '<b></b><span></span>'; k.firstChild.textContent = v.namn; k.lastChild.textContent = v.text; k.onclick = function () { var i = valda.indexOf(v.id); if (i >= 0) valda.splice(i, 1); else if (valda.length < up.antal) valda.push(v.id); L.klick(); visaVal(); }; d.querySelector('.up-val').appendChild(k); });
  b.onclick = function () { L.trumma(); klar(); }; visaVal(); document.body.appendChild(d); b.parentNode.scrollTop = 0;
}
async function slutaTur() {
  if (las || !G || G.over || G.sida !== G.spelare) return;
  var kvar = FT.levande(G, G.spelare).filter(function (u) { return !u.moved && !u.fired; }).length;
  if (kvar && !TEST && Date.now() - slutTryck > 2600) { slutTryck = Date.now(); $('b-slut').textContent = kvar + ' sin mover. ¿Seguro?'; setTimeout(hud, 2600); return; }
  slutTryck = 0; las = true; if (ov) ov.steg.tur = 1; valj(null);
  await spela(FT.slutaTur(G));
  await motdrag(); efterMotdrag();
}
function nastaEnhet() {
  var l = FT.levande(G, G.spelare).filter(function (u) { return !(u.fired && (u.moved || !u.T.mov)) && !(u.moved && !FT.malFor(G, u).length); });
  if (!l.length) { toast('Todas las unidades han hecho lo suyo. Termina el turno.'); return; }
  var i = l.indexOf(sel); var u = l[(i + 1) % l.length]; valj(u); kameraTill(u.vx, u.vy);
}

// ═════════ Panel ═════════
// Färjorna över floden (scen.farja): går de fortfarande?
function farjaGar() { var f = G.scen.farja; return !!f && G.tur <= f.fran + 2 * (f.enheter.length - 1) && G.mal.some(function (m) { return m.id === f.mal && m.agare === f.sida; }); }
// Leden är streckad mellan stränderna, med två roddfärjor på väg. Ligger ett av dina skepp i vägen vänder de och leden blir röd.
function ritaFarja() {
  if (!farjaGar()) return;
  var f = G.scen.farja, m = G.mal.filter(function (x) { return x.id === f.mal; })[0], a = f.led[0], x0 = K.cx(a[0]) - K.R * 0.8, y0 = K.cy(a[0], a[1]), x1 = K.cx(m.q) - K.R * 0.75, y1 = K.cy(m.q, m.r), st = FT.farjaStopp(G);
  c.save(); c.setLineDash([5, 5]); c.lineWidth = 1.6; c.strokeStyle = st ? 'rgba(230,80,60,0.9)' : 'rgba(250,240,205,0.8)'; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); c.setLineDash([]);
  for (var i = 0; i < 2; i++) {
    var k = st ? 0.04 + i * 0.09 : (tid / 14000 + i * 0.5) % 1, x = x0 + (x1 - x0) * k, y = y0 + (y1 - y0) * k + Math.sin(tid / 500 + i * 2) * 0.7;
    c.fillStyle = 'rgba(10,26,34,0.4)'; c.beginPath(); c.ellipse(x + 1, y + 3, 9, 2.6, 0, 0, 7); c.fill();
    c.fillStyle = '#6b4a2a'; c.beginPath(); c.moveTo(x - 9, y - 1); c.lineTo(x + 9, y - 1); c.lineTo(x + 6.5, y + 3); c.lineTo(x - 6.5, y + 3); c.closePath(); c.fill();
    if (!st || i) { c.fillStyle = '#26406f'; for (var n = 0; n < 5; n++) c.fillRect(x - 6 + n * 2.7, y - 4.6, 1.7, 3.8); c.fillStyle = '#b08a62'; for (n = 0; n < 5; n++) c.fillRect(x - 6 + n * 2.7, y - 6, 1.7, 1.5); }
  }
  c.restore();
}
// Fiendens kanoner och fartyg som syns och når rutan (för dina skepp på floden)
// Vägen ut (scen.utgang): rutorna vid kartkanten där ett förband är undan när turen är slut
function ritaUtgang() {
  var ug = G.scen.utgang; if (!ug) return; var p = 0.5 + 0.5 * Math.sin(tid / 420);
  ug.rutor.forEach(function (h) { var x = K.cx(h[0]), y = K.cy(h[0], h[1]); hexKant(h[0], h[1], K.R - 2.4); c.fillStyle = 'rgba(120,214,120,' + (0.16 + 0.1 * p) + ')'; c.fill(); c.strokeStyle = 'rgba(150,232,140,0.95)'; c.lineWidth = 2; c.stroke(); c.lineWidth = 3; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(x - 7, y + 4 + 3 * p); c.lineTo(x, y + 11 + 3 * p); c.lineTo(x + 7, y + 4 + 3 * p); c.stroke(); });
}
function dagen(sc) { var d = '', t; if (!sc.dagar) return d; for (t = 1; t <= G.tur; t++) if (sc.dagar[t]) d = ' · ' + sc.dagar[t]; return d; }      // slag som varar i flera dagar säger vilken dag det är
function skotthall(q, r) { return G.enh.filter(function (e) { return e.alive && e.sida !== G.spelare && e.synlig && e.ammo > 0 && (e.T.kl === 'art' || e.T.kl === 'nav') && FT.dist(q, r, e.q, e.r) <= e.T.rng; }); }
function hud() {
  if (!G) return;
  var sc = G.scen, P = G.spelare, minTur = G.sida === P && !G.over, egetMal = G.mal.filter(function (m) { return m.egen; })[0];
  $('t-namn').textContent = sc.namn; $('t-tur').textContent = 'Turno ' + G.tur + '/' + sc.turer + dagen(sc) + (G.vader === 'regn' ? ' · lluvia' : G.lera ? ' · barro' : '') + (G.glod && G.glod.namn && G.tur <= G.glod.till ? ' · ' + G.glod.namn : '');
  $('t-mal').textContent = sc.malText ? sc.malText(G) : '⚑ ' + G.mal.filter(function (m) { return !m.egen && m.agare === P; }).length + '/' + G.mal.filter(function (m) { return !m.egen; }).length + (egetMal ? ' · ' + (egetMal.agare === P ? egetMal.egen.hall : egetMal.egen.taget) : '');
  $('t-pre').textContent = '★ ' + G.prestige[P];
  var u = sel || (info && info.u), pc = $('p-bild').getContext('2d'); pc.clearRect(0, 0, 112, 96);
  $('p-rad').classList.remove('kol');
  if (u) {
    pc.drawImage(E.bild(u.T.bild, u.nat, u.T), 0, 0, 112, 96);
    $('p-namn').textContent = u.namn + ' · ' + (window.SPRAK && window.SPRAK !== 'sv' ? u.T.namn + ' · ' + FT.NAT[u.nat].namn : FT.NAT[u.nat].namn + 's ' + u.T.namn.toLowerCase());
    $('p-rad').textContent = 'Fuerza ' + u.str + ' · Munición ' + u.ammo + '/' + u.T.ammo + ' · Trinchera ' + u.ent + ' · Experiencia ' + (FT.stj(u) ? '★★★★★'.slice(0, FT.stj(u)) : '–');
    if (u.T.tross) $('p-rad').textContent = 'Fuerza ' + u.str + ' · no puede pelear';
    if (u.delar && FT.KolUI) { $('p-rad').textContent = FT.KolUI.rad(G, u); $('p-rad').classList.add('kol'); }      // kolonnens rad får gå över två rader
    var st = u.T.text;
    if (u.sida === P && minTur) {
      if (sikte) { var a = Math.round(sikte.est.aF), d = Math.round(sikte.est.dF); st = 'Ataque contra ' + sikte.e.namn + ': pierdes más o menos ' + a + ', el enemigo ' + d + (sikte.est.dS >= 1 ? ' (y ' + Math.round(sikte.est.dS) + ' queda aplastada)' : '') + (minislag(u, sikte.e) ? '. Toca otra vez para el plan de ataque.' : narbildPa() && FT.Drabb.galler(G, u, sikte.e) ? '. Toca otra vez: el combate se ve en primer plano.' : '. Toca otra vez para atacar.'); }
      else if (u.fired && (u.moved || !u.T.mov)) st = 'Listo por este turno.';
      else if (mal.length && !u.moved) st = 'Casillas claras: adonde puedes ir. Círculos rojos: enemigos que puedes atacar.';
      else if (mal.length) st = 'Ya se movió. Círculos rojos: enemigos que puedes atacar.';
      else if (!u.moved && u.T.mov) st = (u.T.stilla ? 'Puede moverse o disparar, no las dos cosas. ' : '') + 'Casillas claras: adonde puedes ir.';
      else if (!u.T.mov) st = u.T.text;
      else st = 'Ya se movió. Ningún enemigo al alcance.';
      if (!sikte && G.strand && u.T.mt === 3) { var far = skotthall(u.q, u.r); st = (far.length ? 'Hay cañones que llegan hasta aquí: ' + far.map(function (e) { return e.namn; }).join(', ') + '. ' : '') + (u.moved ? far.length ? '' : st : 'Casillas rojas: a tiro de cañón.'); }
      else if (!sikte && G.scen.farja && u.T.mt === 3) st = (farjaGar() ? FT.farjaStopp(G) ? 'El barco detiene las balsas. ' : 'Ve a la ruta punteada para detener las balsas. ' : '') + u.T.text;
      else if (!sikte && !u.moved && !u.fired && u.ammo < u.T.ammo && FT.utanVagnar(G, P)) st = 'Las carretas fueron tomadas: no se puede reponer munición.';
      if (!sikte && u.delar && FT.KolUI) st = FT.KolUI.status(G, u) || st;      // kolonnen: ammunitionen är slut
    }
    if (!sikte && (u.nere || u.ligger)) st = u.sida === P ? 'Cuerpo a tierra bajo el fuego.' : 'Cuerpo a tierra bajo el fuego: no puede moverse ni disparar ' + (u.ligger ? 'este turno.' : 'en su próximo turno.');
    else if (!sikte && G.scen.utgang && u.sida === P && G.scen.utgang.rutor.some(function (p) { return p[0] === u.q && p[1] === u.r; })) st = 'Está en la salida, y queda a salvo cuando termines el turno.';
    $('p-status').textContent = st;
    if (u.sida !== P && /Volunt/.test(u.namn) && FT.TAL.rad('ber_curupayty_mer')) { var fr = document.createElement('button'); fr.classList.add('lank', 'p-vilka'); fr.textContent = '¿Quiénes eran?'; fr.onclick = function () { var r = FT.TAL.rad('ber_curupayty_mer'); UI.kort(r.rubrik, [r.text]); }; $('p-status').appendChild(document.createTextNode(' ')); $('p-status').appendChild(fr); }
  } else if (info) {
    var t = FT.terr(G, info.q, info.r), m = G.mal.filter(function (x) { return x.q === info.q && x.r === info.r; })[0];
    $('p-namn').textContent = (m ? m.namn + ' · ' : '') + t.namn; $('p-rad').textContent = t.info + (G.vag[info.r * G.W + info.q] && !t.bro ? ' Camino.' : '');
    $('p-status').textContent = m ? m.egen ? (m.agare === P ? m.egen.kort : m.egen.tillbaka) : 'Objetivo. En manos de ' + sidn(m.agare) + '.' : '';
  } else {
    $('p-rad').classList.add('kol');      // hela raden ska gå att läsa
    $('p-namn').textContent = minTur ? 'Te toca' : (G.over ? (ov ? 'La maniobra terminó' : 'La batalla terminó') : sidn(G.sida) + ' juega');
    $('p-rad').textContent = minTur ? STY.text({ finger: 'Toca una de tus unidades. Arrastra para mover el mapa, pellizca para acercar.', mus: 'Haz clic en una de tus unidades. Las flechas mueven el mapa, la rueda acerca y aleja, el botón derecho quita la selección.' }) : '';
    $('p-status').textContent = '';
  }
  function knapp(id, pa, text) { var b = $(id); b.style.display = pa ? '' : 'none'; if (text) b.textContent = text; }
  var eget = sel && sel.sida === P && minTur && !las;
  knapp('b-anfall', eget && !!sikte, 'ATACAR');
  knapp('b-fyll', eget && FT.kanFyllaPa(G, sel) && !sikte, 'Reabastecer');
  knapp('b-forst', eget && FT.kanForstarka(G, sel) && !sikte, eget && FT.kanForstarka(G, sel) ? 'Reforzar +' + FT.forstarkAntal(G, sel) + ' (' + FT.forstarkPris(G, sel) + '★)' : '');
  knapp('b-angra', eget && G.angra && G.angra.id === sel.id, 'Deshacer');
  $('kn-forband').style.display = ['b-anfall', 'b-fyll', 'b-forst', 'b-angra'].some(function (id) { return $(id).style.display !== 'none'; }) ? '' : 'none';
  knapp('b-nasta', minTur && !las, 'Siguiente');
  knapp('b-slut', minTur && !las, 'Terminar turno');
  stodHud(); ovHud();
}

// ═════════ Resultat ═════════
function resultat() {
  var g = G.over.grad, sc = G.scen, gammal = spar.res[sc.id];
  if (ov) {      // övningen: inget sparas och inget rapporteras till kriget
    ovHud(); ov.res = { grad: g, tur: G.over.tur, forlust: G.forlust.py };
    $('r-grad').textContent = ov.grad[g]; $('r-grad').className = 'm-' + (g === 'nederlag' ? 'taktisk' : g); $('r-namn').textContent = sc.namn + ' · ' + sc.datum; $('r-text').textContent = sc.efter[g];
    $('r-stat').textContent = 'Los árbitros descontaron ' + G.forlust.py + ' de ' + G.start.py + ' del lado azul y ' + G.forlust.al + ' de ' + G.start.al + ' del rojo. La maniobra duró ' + G.over.tur + (G.over.tur === 1 ? ' turno.' : ' turnos.');
    $('r-nasta').style.display = 'none'; $('r-kommer').textContent = ov.efter; $('r-om').style.display = ''; $('r-om').textContent = 'Practicar otra vez'; $('r-kampanj').textContent = 'Seguir ›'; $('r-kampanj').className = 'knapp gron';
    if ($('r-tal')) $('r-tal').style.display = 'none'; L.fanfar(); setTimeout(function () { visa('s-resultat'); }, TEST ? 0 : 900); return;
  }
  $('r-om').textContent = 'Repetir la batalla';
  if (FT.KolUI) FT.KolUI.resultat(G, g);
  if (window.Pulsen && window.PulsenUI && PulsenUI.pa) { Pulsen.signal('slag_klart'); Pulsen.steg(sc.namn, 'en'); }
  if (!gammal || RANG[g] > RANG[gammal.grad]) spar.res[sc.id] = { grad: g, niva: G.niva };
  var ett = FT.KrigUI && FT.KrigUI.ettForsok(sc.id), ikrig = FT.KrigUI && FT.KrigUI.rapport(sc.id, g);
  if ($('r-om')) $('r-om').style.display = ett ? 'none' : '';
  if (g !== 'nederlag') G.enh.forEach(function (u) { if ((u.alive || u.ute) && u.karna) spar.karna[u.karna] = Math.max(spar.karna[u.karna] || 0, u.exp); });
  spara();
  $('r-grad').textContent = sc.gradNamn ? sc.gradNamn[g] : FT.GRAD[g]; $('r-grad').className = 'm-' + g;
  $('r-namn').textContent = sc.namn + ' · ' + sc.datum;
  $('r-text').textContent = sc.efter[g];
  $('r-stat').textContent = 'Paraguay perdió ' + G.forlust.py + ' puntos de fuerza de ' + G.start.py + ', la alianza ' + G.forlust.al + ' de ' + G.start.al + '. La batalla duró ' + G.over.tur + (G.over.tur === 1 ? ' turno' : ' turnos') + ' en el nivel ' + NIVA[G.niva].toLowerCase() + '.';
  if ($('r-kvar')) $('r-kvar').remove();
  if (sc.vagnar) {      // ett räddningsslag: det som kom ut är resultatet
    var ut = FT.raddat(G), vag = G.ute.filter(function (u) { return FT.TYP[u.typ].last; });
    $('r-stat').textContent = (vag.length ? 'Salieron: ' + vag.map(function (u) { return u.namn; }).join(', ') + '. ' : 'No salió ninguna carreta. ') + 'La iglesia resistió ' + G.hallt + (G.hallt === 1 ? ' turno' : ' turnos') + '. ' + Math.round(100 * sc.vallen(G)) + ' % de los que estaban en el terraplén vivían cuando todo terminó. Nivel: ' + NIVA[G.niva].toLowerCase() + '.';
    if (ikrig && FT.KrigUI.data) FT.KrigUI.data(sc.id, { ut: ut, vallen: Math.round(100 * sc.vallen(G)) });
  }
  if (sc.utgang && !sc.vagnar) {      // ett slag där det gäller att komma undan: säg vilka som gjorde det
    $('r-stat').textContent = (G.ute.length ? 'A salvo: ' + G.ute.map(function (u) { return u.namn; }).join(', ') + '. Es el ' : 'Nadie se salvó: ') + Math.round(100 * sc.undan(G)) + ' % del cuerpo. La loma se sostuvo ' + G.hallt + (G.hallt === 1 ? ' turno' : ' turnos') + '. La Alianza perdió ' + G.forlust.al + ' de ' + G.start.al + ' puntos de fuerza. Nivel: ' + NIVA[G.niva].toLowerCase() + '.';
    if (ikrig && FT.KrigUI.data) FT.KrigUI.data(sc.id, { ute: G.ute.map(function (u) { return u.namn; }), kvar: G.ute.map(function (u) { return [u.namn, u.typ, u.str, u.ammo]; }), andel: Math.round(100 * sc.undan(G)), hallt: G.hallt });
  }
  if (ikrig && G.uppehallVal && FT.KrigUI.data) FT.KrigUI.data(sc.id, { val: G.uppehallVal });      // vad dagarna mellan stormningarna användes till
  var tappat = FT.tappat(G, 'py'); if (tappat) $('r-stat').textContent += ' ' + tappat.egen.slut + (g === 'seger' && G.over.tur <= sc.seger.lysande ? ', y por eso la victoria no fue brillante.' : '.');
  if (FT.Kvar && FT.KrigUI && FT.KrigUI.kvarResultat) FT.KrigUI.kvarResultat(sc, G, ikrig);      // det som finns kvar: vagntåget, med det nya sist i ledet
  var nid = sc.nasta && sc.nasta[g], ns = nid && FT.SCEN[nid], nn = nid && hittaNod(nid);
  $('r-nasta').style.display = ns && g !== 'nederlag' && !FT.KrigUI ? '' : 'none'; if (ns) { $('r-nasta').textContent = 'Próxima batalla: ' + ns.namn + ' ›'; $('r-nasta').dataset.id = nid; }
  $('r-kommer').textContent = FT.KrigUI ? (ikrig ? (ett ? 'En la guerra la batalla tiene un solo intento. Este resultado es el que vale.' : 'La guerra sigue con el mejor resultado que hayas logrado aquí.') : ett ? 'La batalla ya se peleó en la guerra. Esto no cuenta.' : 'Juego libre: el resultado no cuenta en la guerra.') : nid && !ns && nn && g !== 'nederlag' ? 'Esto abre ' + nn.namn + ', que todavía no está hecho.' : (ns && ns.hyp && g !== 'nederlag' ? 'Has abierto una batalla hipotética que nunca ocurrió.' : '');
  if (FT.KrigUI) { $('r-kampanj').textContent = ikrig ? 'Seguir en la guerra ›' : 'A la guerra'; $('r-kampanj').className = ikrig ? 'knapp gron' : 'knapp'; }
  if (g === 'nederlag') L.sorg(); else if (sc.vagnar) L.flagga(); else L.fanfar();      // ingen fanfar för en stad som föll
  setTimeout(function () {
    visa('s-resultat');
    if (FT.Tal && $('r-tal')) { $('r-tal').setAttribute('data-tal', 'efter_' + sc.id + '_' + g); FT.Tal.visaKnappar($('s-resultat')); setTimeout(function () { FT.Tal.spela('efter_' + sc.id + '_' + g); }, 1400); }
  }, TEST ? 0 : 900);
}

// ═════════ Ritning ═════════
function hexKant(q, r, rr) { c.beginPath(); K.hex(c, K.cx(q), K.cy(q, r), rr); }
function rita() {
  tid = performance.now();
  c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#17130d'; c.fillRect(0, 0, duk.width, duk.height);
  if (!G || !karta) return;
  var z = cam.z * DPR, W = G.W, i, key, P = G.spelare, puls = 0.5 + 0.5 * Math.sin(tid / 260);
  c.setTransform(z, 0, 0, z, -cam.x * z, -cam.y * z); c.imageSmoothingQuality = 'high';
  c.drawImage(karta, 0, 0, karta.width / kSkala, karta.height / kSkala);
  if (sel && rv && !las && !sel.moved) {
    var egen = sel.r * W + sel.q; c.beginPath();
    for (key in rv) { i = +key; if (!rv[i].stopp || i === egen) continue; K.hex(c, K.cx(i % W), K.cy(i % W, (i / W) | 0), K.R - 1.6); }
    c.fillStyle = 'rgba(255,250,214,0.22)'; c.fill(); c.strokeStyle = 'rgba(255,246,196,0.8)'; c.lineWidth = 1.1; c.stroke();
    if (G.strand && sel.T.mt === 3) {      // rutor där kanonerna når skeppet
      c.beginPath(); for (key in rv) { i = +key; if (rv[i].stopp && i !== egen && skotthall(i % W, (i / W) | 0).length) K.hex(c, K.cx(i % W), K.cy(i % W, (i / W) | 0), K.R - 1.6); }
      c.fillStyle = 'rgba(214,52,36,0.34)'; c.fill();
    }
  }
  if (dimma) { c.fillStyle = 'rgba(8,12,22,0.4)'; c.fill(dimma); }
  ritaFarja(); ritaUtgang();
  G.mal.forEach(function (m) { hexKant(m.q, m.r, K.R - 3); c.setLineDash([5, 4]); c.strokeStyle = m.agare === P ? 'rgba(255,214,90,0.95)' : 'rgba(255,236,170,0.7)'; c.lineWidth = 1.6; c.stroke(); c.setLineDash([]); });
  if (sel && sel.alive) { hexKant(sel.q, sel.r, K.R - 1); c.strokeStyle = 'rgba(255,221,110,' + (0.6 + 0.4 * puls) + ')'; c.lineWidth = 2.4; c.stroke(); }
  var lista = G.enh.filter(function (u) { return u.vx != null && (u.alive || u._dor) && u.va > 0.01 && (u.sida === P || u.synlig || u._visa || u._dor); });
  lista.sort(function (a, b) { return a.vy - b.vy || a.vx - b.vx; });
  lista.forEach(function (u) {
    var klar = u.sida === P && G.sida === P && u.fired && (u.moved || !u.T.mov);
    E.rita(c, u, u.vx, u.vy, { str: u.vs, klar: klar, vald: u === sel, alpha: u.va, dolt: !!u.delar && u.sida !== P && !u.kand });
  });
  if (G.kol && FT.KolUI) FT.KolUI.karta(c, G, tid);
  G.mal.forEach(function (m) {
    var x = K.cx(m.q) + 15, y = K.cy(m.q, m.r) - 8;
    c.strokeStyle = '#2e2216'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - 22); c.stroke();
    E.flagga(c, G.scen.flaggor ? G.scen.flaggor[m.agare] : m.agare === 'py' ? 'py' : (m.nat === 'py' ? 'br' : m.nat), x + 0.6, y - 22, 13, 8.6, tid / 1000 + m.q);
  });
  if (sel && !las) mal.forEach(function (e) {
    var vald = sikte && sikte.e === e; hexKant(e.q, e.r, K.R - 2.5 - puls * 1.5);
    c.strokeStyle = vald ? 'rgba(255,90,70,1)' : 'rgba(235,60,48,' + (0.55 + 0.45 * puls) + ')'; c.lineWidth = vald ? 3 : 2; c.stroke();
  });
  if (sikte && sel && !las) {
    [[sel, sikte.est.aF, '#ff8a7a'], [sikte.e, sikte.est.dF, '#ffe07a']].forEach(function (p) {
      var t = '≈ −' + Math.round(p[1]), x = p[0].vx, y = p[0].vy - 42;
      c.font = 'bold 11px Arial, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      var w = c.measureText(t).width + 10; c.fillStyle = 'rgba(20,14,8,0.86)'; c.beginPath(); c.rect(x - w / 2, y - 8, w, 16); c.fill(); c.fillStyle = p[2]; c.fillText(t, x, y + 0.5);
    });
  }
  // effekter
  for (i = fx.length - 1; i >= 0; i--) {
    var f = fx[i], k = (tid - f.t0) / f.dur;
    if (k >= 1) { fx.splice(i, 1); continue; }
    if (k < 0) continue;
    if (f.t === 'rok') { c.fillStyle = 'rgba(236,232,222,' + (0.55 * (1 - k)) + ')'; c.beginPath(); c.arc(f.x + f.vx * k, f.y + f.vy * k, f.r * (1 + k * 1.8), 0, 7); c.fill(); }
    else if (f.t === 'blixt') { c.fillStyle = 'rgba(255,236,150,' + (1 - k) + ')'; c.beginPath(); c.arc(f.x, f.y, f.r * (1 + k), 0, 7); c.fill(); }
    else if (f.t === 'kula') {
      var x = f.x0 + (f.x1 - f.x0) * k, y = f.y0 + (f.y1 - f.y0) * k - Math.sin(k * Math.PI) * (f.raket ? 26 : 14) + (f.raket ? Math.sin(k * 20) * 2 : 0);
      if (f.raket) { c.strokeStyle = 'rgba(240,236,226,0.7)'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x, y); c.lineTo(x - (f.x1 - f.x0) * 0.08, y - (f.y1 - f.y0) * 0.08 + 3); c.stroke(); c.fillStyle = '#ffb347'; } else c.fillStyle = '#1a1a1a';
      c.beginPath(); c.arc(x, y, f.raket ? 2 : 1.7, 0, 7); c.fill();
    } else if (f.t === 'small') {
      c.fillStyle = 'rgba(255,' + (200 - 120 * k | 0) + ',60,' + (1 - k) + ')'; c.beginPath(); c.arc(f.x, f.y, 4 + k * 13, 0, 7); c.fill();
      c.strokeStyle = 'rgba(60,50,40,' + (0.7 * (1 - k)) + ')'; c.lineWidth = 2; c.beginPath(); c.arc(f.x, f.y, 6 + k * 16, 0, 7); c.stroke();
    } else if (f.t === 'ring') { c.strokeStyle = 'rgba(255,224,110,' + (1 - k) + ')'; c.lineWidth = 3; c.beginPath(); c.arc(f.x, f.y, K.R * (0.4 + k * 0.9), 0, 7); c.stroke(); }
    else if (f.t === 'tal') {
      c.font = 'bold 13px Arial, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.globalAlpha = k < 0.75 ? 1 : (1 - k) * 4;
      c.lineWidth = 3; c.strokeStyle = 'rgba(16,10,4,0.9)'; c.strokeText(f.text, f.x, f.y - k * 20); c.fillStyle = f.farg; c.fillText(f.text, f.x, f.y - k * 20); c.globalAlpha = 1;
    }
  }
  if (G.vader === 'regn') {
    c.setTransform(DPR, 0, 0, DPR, 0, 0); c.strokeStyle = 'rgba(200,214,230,0.35)'; c.lineWidth = 1; c.beginPath();
    for (i = 0; i < 90; i++) { var rx = (i * 137.5 + tid * 0.5) % (vw + 40) - 20, ry = (i * 71.3 + tid * 1.1) % (vh + 40) - 20; c.moveTo(rx, ry); c.lineTo(rx - 4, ry + 12); }
    c.stroke();
  }
}
var sistRam = 0;
function slinga(ts) {      // pilarna flyttar kartan
  var dt = sistRam ? Math.min(0.05, (ts - sistRam) / 1000) : 0; sistRam = ts || 0;
  if (G && dt && (STY.ner.x || STY.ner.y) && $('spel').style.display !== 'none' && !STY.pausad() && !overlagg()) { cam.x += STY.ner.x * 720 * dt / cam.z; cam.y += STY.ner.y * 720 * dt / cam.z; klam(); }
  rita(); requestAnimationFrame(slinga);
}
// Ligger något kort ovanpå slaget? Då hör tangenterna till det.
function overlagg() { return !!document.querySelector('#mo,#krita,#nb') || [].some.call(document.querySelectorAll('.skarm.lager'), function (e) { return e.style.display !== 'none' && e.getClientRects().length > 0; }); }

// ═════════ Pekare ═════════
function tillVarld(e) { var b = duk.getBoundingClientRect(); return [(e.clientX - b.left) / cam.z + cam.x, (e.clientY - b.top) / cam.z + cam.y]; }
function zooma(nz, sx, sy) { nz = Math.max(0.5, Math.min(1.9, nz)); var wx = sx / cam.z + cam.x, wy = sy / cam.z + cam.y; cam.z = nz; cam.x = wx - sx / nz; cam.y = wy - sy / nz; klam(); }
function bindPekare() {
  duk.addEventListener('pointerdown', function (e) {
    L.vack(); if (e.pointerType === 'mouse' && e.button === 2) { if (!las) { L.klick(); info = null; valj(null); } return; } if (e.button > 0) return;      // höger knapp avmarkerar
    try { duk.setPointerCapture(e.pointerId); } catch (x) {}
    pekare[e.pointerId] = { x: e.clientX, y: e.clientY, flyttad: false, ned: Date.now() };
    var ids = Object.keys(pekare);
    if (ids.length === 2) { var a = pekare[ids[0]], b = pekare[ids[1]]; nyp = { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, z: cam.z }; a.flyttad = b.flyttad = true; }
  });
  duk.addEventListener('pointermove', function (e) {
    var p = pekare[e.pointerId]; if (!p || !G) return;
    var dx = e.clientX - p.x, dy = e.clientY - p.y, ids = Object.keys(pekare);
    if (ids.length >= 2 && nyp) {
      p.x = e.clientX; p.y = e.clientY; var a = pekare[ids[0]], b = pekare[ids[1]];
      zooma(nyp.z * Math.hypot(a.x - b.x, a.y - b.y) / nyp.d, (a.x + b.x) / 2, (a.y + b.y) / 2); return;
    }
    if (!p.flyttad && !STY.arDrag(dx, dy, e)) return;
    p.flyttad = true; p.x = e.clientX; p.y = e.clientY; cam.x -= dx / cam.z; cam.y -= dy / cam.z; klam();
  });
  function upp(e) {
    var p = pekare[e.pointerId]; if (!p) return; delete pekare[e.pointerId];
    if (Object.keys(pekare).length < 2) nyp = null;
    if (!p.flyttad && G && e.type === 'pointerup') { var w = tillVarld(e), h = K.tillHex(G, w[0], w[1]); if (h) tryck(h[0], h[1]); else if (!las) { valj(null); } }
  }
  duk.addEventListener('pointerup', upp); duk.addEventListener('pointercancel', upp);
  duk.addEventListener('wheel', function (e) { e.preventDefault(); zooma(cam.z * (e.deltaY < 0 ? 1.12 : 0.89), e.clientX, e.clientY); }, { passive: false });
  window.addEventListener('resize', storlek);
  window.addEventListener('keydown', function (e) {
    if (!G || $('spel').style.display === 'none' || STY.skriver(e) || overlagg()) { if (e.key === 'Escape' && $('s-meny').style.display !== 'none') { e.preventDefault(); $('s-meny').style.display = 'none'; } return; }
    var paKnapp = document.activeElement && document.activeElement.tagName === 'BUTTON';
    // Enter och mellanslag anfaller det man har siktat på. De avslutar aldrig turen: det gör bara knappen.
    if ((e.key === 'Enter' || e.key === ' ') && !paKnapp) { e.preventDefault(); if (e.key === ' ') mellanslag = true; if (sikte && !e.repeat) anfall(); }
    else if (e.key === 'n' || (e.key === 'Tab' && !paKnapp)) { e.preventDefault(); nastaEnhet(); } else if (e.key === 'z' && G.angra) $('b-angra').click();
    else if (e.key === 'Escape') { e.preventDefault(); $('b-meny').click(); } else if (STY.riktning(e)) e.preventDefault();
  });
  window.addEventListener('keyup', function (e) { if (e.key === ' ') mellanslag = false; });
}

// ═════════ Start ═════════
UI.init = function () {
  duk = $('duk'); c = duk.getContext('2d'); L.pa = spar.ljud;
  bindPekare();
  $('k-snabb').addEventListener('click', function (e) { if (e.target.closest('[data-narbild]')) { L.vack(); if (FT.Tal) FT.Tal.tyst(); FT.NarUI.bank(); return; } if (e.target.closest('[data-aventyr]')) { if (FT.Tal) FT.Tal.tyst(); AV.starta({ fritt: true }); return; } var n = e.target.closest('[data-id]'); if (n) { L.vack(); L.klick(); brief(n.dataset.id); } });
  $('k-lista').addEventListener('click', function (e) { var n = e.target.closest('.nod.spelbar'); if (n) { L.vack(); L.klick(); brief(n.dataset.id); } });
  $('br-niva').addEventListener('click', function (e) { var b = e.target.closest('.niva'); if (b) { spar.niva = +b.dataset.n; spara(); nivaKnappar(); } });
  if ($('br-del2')) $('br-del2').onclick = function () { L.vack(); FT.ResaUI.starta(); };
  if ($('br-del3')) $('br-del3').onclick = function () { L.vack(); FT.SjoUI.starta(); };
  $('br-start').onclick = function () { L.vack(); var ms = mscen(aktuell); if (ms) { FT.MUI.starta(ms.id, true); return; } if (moment(aktuell)) { FT.MaskinUI.starta(); return; } $('br-start').textContent = 'Pintando el campo de batalla…'; setTimeout(function () { UI.starta(aktuell); }, 40); };
  $('br-om').onclick = function () { L.vack(); var ms = mscen(aktuell); if (ms) FT.MUI.starta(ms.id, false); };
  $('br-tillbaka').onclick = function () { tillKampanj(false); };
  $('b-slut').onclick = slutaTur; $('b-nasta').onclick = nastaEnhet; $('b-anfall').onclick = anfall;
  $('b-fyll').onclick = async function () { if (las || !sel) return; las = true; var u = sel; await spela([FT.fyllPa(G, u)]); las = false; efter(u); };
  $('b-forst').onclick = async function () { if (las || !sel) return; las = true; var u = sel; await spela([FT.forstark(G, u)]); las = false; efter(u); };
  $('b-angra').onclick = function () { if (las || !G.angra) return; var u = FT.enhet(G, G.angra.id); if (FT.angra(G)) { synka(u); byggDimma(); valj(u); } };
  if ($('stod')) $('stod').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b || !sikte || !sikte.stod) return; var s = sikte.stod[+b.dataset.i]; if (s) { s.pa = !s.pa; if (s.pa && s.roll !== 'eld') sikte.stod.forEach(function (x) { if (x !== s && x.roll === s.roll) x.pa = false; }); L.klick(); stodHud(); } });      // en andra våg och en flankstyrka åt gången
  if ($('m-narbild')) $('m-narbild').onclick = function () { spar.narbild = spar.narbild !== true; spara(); $('m-narbild').textContent = 'Primer plano al atacar: ' + (spar.narbild === true ? 'activado' : 'desactivado'); };
  $('t-mal').onclick = function () { if (G && G.scen.uppdrag) { L.klick(); UI.kort('La misión', [G.scen.uppdrag].concat(G.scen.tips ? [G.scen.tips] : [], G.strand && G.strandKort ? G.strand.text : [])); } };
  $('b-meny').onclick = function () { $('m-ljud').textContent = 'Sonido: ' + (spar.ljud ? 'activado' : 'desactivado'); $('m-snabb').textContent = 'Velocidad: ' + (spar.snabb ? 'rápido' : 'normal'); if ($('m-narbild')) $('m-narbild').textContent = 'Primer plano al atacar: ' + (spar.narbild === true ? 'activado' : 'desactivado'); $('s-meny').style.display = ''; };
  $('m-fortsatt').onclick = function () { $('s-meny').style.display = 'none'; };
  $('m-om').onclick = function () { UI.starta(aktuell); };
  $('m-ljud').onclick = function () { spar.ljud = !spar.ljud; L.pa = spar.ljud; spara(); $('m-ljud').textContent = 'Sonido: ' + (spar.ljud ? 'activado' : 'desactivado'); };
  $('m-snabb').onclick = function () { spar.snabb = !spar.snabb; spara(); $('m-snabb').textContent = 'Velocidad: ' + (spar.snabb ? 'rápido' : 'normal'); };
  $('m-hjalp').onclick = function () { $('s-meny').style.display = 'none'; $('s-hjalp').style.display = ''; };
  $('k-hjalp').onclick = function () { $('s-hjalp').style.display = ''; };
  $('k-verkstad').onclick = function () { L.vack(); FT.TorkUI.oppna(null); };
  $('h-stang').onclick = function () { $('s-hjalp').style.display = 'none'; };
  $('m-kampanj').onclick = function () { if (ov) { $('s-meny').style.display = 'none'; lamnaOvning(null); return; } tillKampanj(true); };
  $('r-om').onclick = function () { UI.starta(aktuell); };
  $('r-kampanj').onclick = function () { if (ov) { lamnaOvning(ov.res); return; } tillKampanj(true); };
  $('r-nasta').onclick = function () { brief($('r-nasta').dataset.id); };
  tillKampanj(false);
  var m = /[?&]slag=([a-z_0-9]+)/.exec(location.search); if (m && FT.SCEN[m[1]]) UI.starta(m[1]);
  slinga();
};
UI.visa = visa;
// Ett kort med läsning ovanpå slaget: rubrik, stycken och en knapp
UI.kort = function (rubrik, stycken) {
  var d = document.createElement('div'); d.classList.add('skarm', 'lager'); d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.innerHTML = '<div class="ruta"><h2></h2><div></div><button class="knapp gron">Cerrar</button></div>';
  d.querySelector('h2').textContent = rubrik; stycken.forEach(function (t) { var p = document.createElement('p'); p.textContent = t; d.querySelector('.ruta > div').appendChild(p); });
  d.addEventListener('click', function (e) { if (e.target === d || e.target.tagName === 'BUTTON') d.remove(); }); document.body.appendChild(d); return d;
};
UI.brief = brief;
UI.niva = function () { return spar.niva; };
UI.tillKampanj = function () { tillKampanj(true); };
// Pulsen (pulsen.js): doktriner och folkets stöd i slagen, besökare när man är tillbaka på kampanjkartan
function puls() { return window.Pulsen ? Pulsen.doktriner() : {}; }
function doktrinText() {
  var d = puls(), t = [];
  if (d.knip) t.push('La pinza'); if (d.natt) t.push('La marcha nocturna'); if (d.spaning) t.push('El reconocimiento');
  var s = t.length ? 'Doctrinas en vigor: ' + t.join(', ') + '.' : '';
  if (d.folk) s += (s ? ' ' : '') + 'Apoyo del pueblo: +' + Math.min(40, 8 * d.folk) + ' de prestigio.';
  return s;
}
function tillKampanj(besok) {
  G = null; byggKampanj(); visa('s-kampanj');
  if (FT.KrigUI) { FT.KrigUI.visa(besok); return; }   // kriget sköter brevet, uppdragen och besökarna
  if (window.PulsenUI) { PulsenUI.brev($('k-pulsen')); if (besok) setTimeout(function () { if ($('s-kampanj').classList.contains('pa') || $('s-kampanj').style.display !== 'none') PulsenUI.kanske(); }, 500); }
}
UI.sattRes = function (id, g) { if (FT.KrigUI) FT.KrigUI.rapport(id, g); if (window.Pulsen && window.PulsenUI && PulsenUI.pa && id === 'riachuelo') { Pulsen.signal('sjoslag'); Pulsen.steg('Riachuelo', 'en'); } var gammal = spar.res[id]; if (!gammal || !gammal.del3 || RANG[g] > RANG[gammal.grad]) spar.res[id] = { grad: g, niva: spar.niva, del3: true }; spara(); };
UI.sparaRes = function (id, g) { if (FT.KrigUI) FT.KrigUI.rapport(id, g); if (window.Pulsen && window.PulsenUI && PulsenUI.pa) { var sn = scenFor(id); Pulsen.signal(id === 'riachuelo_maskin' ? 'maskin' : 'marsch'); if (id === 'riachuelo_maskin') Pulsen.steg('la sala de máquinas del Yberá', 'en'); else { var mn = (sn && sn.namn) || 'la marcha'; Pulsen.steg(mn.charAt(0).toLowerCase() + mn.slice(1), 'durante'); } } var gammal = spar.res[id]; if (!gammal || RANG[g] > RANG[gammal.grad]) spar.res[id] = { grad: g, niva: spar.niva }; spara(); };
UI._test = { G: function () { return G; }, spela: spela, tryck: tryck, slutaTur: slutaTur, ledig: function () { return !las; }, cam: cam, centrera: function (q, r) { centrera(K.cx(q), K.cy(q, r)); }, valj: valj, resultat: function (g) { G.over = { grad: g, tur: G.tur }; resultat(); } };
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', UI.init); else UI.init();
})();
