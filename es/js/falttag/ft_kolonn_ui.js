/* Fälttåget – kolonnerna, skärmen (ft_kolonn_ui.js). Reglerna står i ft_kolonn.js.

   FT.KolUI.plan(G, A, D)   anfallsplanen: vad varje del av kolonnen ska göra. Löfte om planen, eller null om spelaren ångrar sig.
   FT.KolUI.rad(G, u)       raden i panelen: kolonnens delar, eller det som är känt om en fiende
   FT.KolUI.status(G, u)    en rad om den egna kolonnen när något hindrar den (ammunitionen är slut), annars null
   FT.KolUI.brief(sc)       genomgången före slaget: forskningen som märks här, med knappar för att prova med och utan
   FT.KolUI.rapport(G)      förtruppens rapport när slaget börjar
   FT.KolUI.dragOrd(G, ev)  fiendens drag i ord: en rad per anfall, [{ fore, kort, text }]
   FT.KolUI.drag(G, rader, tur)  sammanfattningen när fiendens drag är över. Löfte som uppfylls när spelaren har läst
   FT.KolUI.karta(c, G, t)  det som ritas på slagkartan: kända gravar och förband som förtruppen har sett
   FT.KolUI.resultat(G, g)  efter slaget: varje kolonn som finns kvar väljer vad den ska öva

   Forskningen läses ur det sparade kriget (PARAGUAY_CAMPAIGN_1864, bara läsning). Det som provas och det som är tränat
   sparas i slagens egen fil genom FT.UI.minne. */
(function () {
'use strict';
var FT = window.FT, Kol = FT.Kol, Dr = FT.Drabb, K = FT.Karta, E = FT.Enh, KU = FT.KolUI = {};
if (!Kol) return;
function $(id) { return document.getElementById(id); }
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
function klick() { if (FT.Ljud) FT.Ljud.klick(); }
var TEST = /[?&]test=1/.test(location.search);
var TEK = { fortrupp: 'forward_scouts', hinderritt: 'obstacle_riding' };

// ═════════ Orden ═════════
var ROLL = {
  eld: ['Preparar con fuego', 'Tira antes del ataque'],
  av: ['Se queda', 'Ahorra munición'],
  vag: ['Sigue de cerca', 'Como segunda oleada: más empuje, más bajas'],
  reserv: ['En reserva', 'Entra cuando lo ordenes, y cubre una retirada'],
  flank: ['Al flanco', 'Se abre y entra por el costado'],
  jakt: ['Se retiene', 'Para la persecución, o para cubrir una retirada']
};
// Utsikten i anfallsplanen: fem grader ur sannolikheten att de ger vika (FT.Drabb.grad)
var UTSIKT = { saker: 'Muy buenas perspectivas de quebrarlos', god: 'Buenas perspectivas de quebrarlos', oviss: 'Incierto si ceden', liten: 'Pocas perspectivas de quebrarlos', ingen: 'Con esto no ceden' };
var UTSIKT_KORT = { saker: 'muy buenas perspectivas', god: 'buenas perspectivas', oviss: 'incierto', liten: 'pocas perspectivas', ingen: 'sin esperanza' };
function spann(r) { return r[0] === r[1] ? String(r[0]) : r[0] + '–' + r[1]; }
var OMRADE = {
  skytte: ['Tiro', 'Fuego más certero a toda distancia.'],
  fysik: ['Carrera', 'Aguanta las carreras y las cabalgatas largas. Con dos pasos, una casilla más en el mapa.'],
  narstrid: ['Bayoneta y sable', 'Más fuerte cuando chocan las líneas.'],
  exercis: ['Instrucción', 'Más moral de combate, y la línea aguanta más sin disparar.']
};

// ═════════ Stilen ═════════
var byggd = false;
function bygg() {
  if (byggd) return; byggd = true;
  var st = document.createElement('style');
  st.textContent = '#kp{position:fixed;inset:0;z-index:58;background:rgba(10,7,3,.66);display:none;align-items:flex-end;justify-content:center;font-family:Georgia,"Times New Roman",serif;color:#f1e6c8}' +
    '#kp .ruta{width:100%;max-width:620px;max-height:100%;overflow-y:auto;background:linear-gradient(180deg,#33271a,#221a10);border:1px solid #8a7044;border-bottom:none;border-radius:12px 12px 0 0;padding:10px max(12px,env(safe-area-inset-right)) max(10px,env(safe-area-inset-bottom)) max(12px,env(safe-area-inset-left));box-sizing:border-box}' +
    '#kp h2{margin:0;font-size:17px;font-weight:normal;color:#f3e2a0}#kp .under{font-size:12.5px;color:#c9b98e;margin:2px 0 6px;line-height:1.35}' +
    '#kp .del{display:flex;align-items:center;gap:8px;padding:5px 0;border-top:1px solid rgba(138,112,68,.35)}#kp .del .n{flex:1 1 auto;min-width:0;font-size:14px}#kp .del .n small{display:block;font-size:11.5px;color:#b9aa82;font-style:italic}' +
    '.kp-pip{display:inline-flex;gap:2px;vertical-align:middle;margin-left:6px}.kp-pip i{width:7px;height:9px;background:#3a2e1c;border:1px solid #5d4a2c;border-radius:1px}.kp-pip i.pa{background:#e0c46a;border-color:#f3e2a0}.kp-pip.r i{border-radius:50%}.kp-pip.c i{transform:rotate(45deg) scale(.82)}' +
    '#kp .val{display:flex;gap:5px;flex:none}#kp .val button{background:#3a2e1c;color:#e9dcb6;border:1px solid #6b5330;border-radius:7px;padding:7px 9px;font-family:inherit;font-size:13px;min-height:36px}#kp .val button.pa{background:#6a5230;border-color:#e0c46a;color:#fff3c8}' +
    '#kp .vet{font-size:12.5px;line-height:1.4;color:#e2d5b0;background:rgba(24,17,8,.6);border-left:3px solid #b8975a;border-radius:4px;padding:5px 9px;margin:7px 0 0}#kp .vet.varn{border-left-color:#d2644f;color:#f4c9bd}' +
    '#kp .utsikt{font-size:14.5px;color:#bfe3a8;margin:8px 0 2px}#kp .utsikt.u-oviss{color:#f3e2a0}#kp .utsikt.u-liten,#kp .utsikt.u-ingen{color:#f7c4b4}#kp .utsikt span{display:block;font-size:13.5px;color:#e9dcb6}#kp .utsikt small{display:block;font-size:11.5px;color:#a3967a;font-style:italic;line-height:1.35}' +
    '#kp .knappar{display:flex;gap:8px;margin-top:8px}#kp .knappar button{flex:1;font-family:inherit;font-size:15px;min-height:44px;border-radius:8px;border:1px solid #8a8064;background:linear-gradient(180deg,#4a4334,#353024);color:#f6e7bf}#kp .knappar button.ga{flex:2;background:linear-gradient(180deg,#b3382c,#7c1f17);border-color:#f0a08a}' +
    '@media (max-height:480px){#kp .ruta{max-width:880px;padding-top:7px}#kp .delar{display:grid;grid-template-columns:1fr 1fr;column-gap:16px}#kp .del .n small{display:none}#kp .val button{min-height:32px;padding:5px 8px}#kp .knappar button{min-height:38px}#kp .under{margin-bottom:3px}}' +
    '@media (max-width:420px){#kp .del{flex-wrap:wrap;gap:4px}#kp .val{width:100%}#kp .val button{flex:1}}' +
    '#kr,#kd{position:fixed;inset:0;z-index:57;background:rgba(10,7,3,.6);display:none;align-items:center;justify-content:center;padding:12px;box-sizing:border-box;font-family:Georgia,"Times New Roman",serif;color:#f1e6c8}' +
    '#kr .ruta,#kd .ruta{max-width:520px;max-height:100%;overflow-y:auto;background:linear-gradient(180deg,#33271a,#221a10);border:1px solid #8a7044;border-radius:12px;padding:14px 16px}#kr h2,#kd h2{margin:0 0 6px;font-size:18px;font-weight:normal;color:#f3e2a0}#kr p{font-size:14.5px;line-height:1.45;margin:6px 0}#kr ul,#kd ul{margin:6px 0;padding-left:20px;font-size:14.5px;line-height:1.45}#kr li,#kd li{margin:4px 0}#kd li{margin:7px 0}#kd h2 small{font-size:13px;color:#c9b98e;margin-left:8px}' +
    '#kr button,#kd button{margin-top:8px;width:100%;font-family:inherit;font-size:15px;min-height:44px;border-radius:8px;border:1px solid #8fbf7c;background:linear-gradient(180deg,#3d6b3a,#27482a);color:#f6e7bf}' +
    '.kol-prov{margin:8px 0;padding:8px 10px;background:rgba(24,17,8,.5);border-left:3px solid #b8975a;border-radius:4px;font-size:14px;line-height:1.4}.kol-prov b{display:block;font-weight:normal;color:#f3e2a0;margin-bottom:3px}.kol-prov .rad{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 2px}' +
    '.kol-prov button{background:#3a2e1c;color:#e9dcb6;border:1px solid #6b5330;border-radius:7px;padding:7px 11px;font-family:inherit;font-size:13.5px}.kol-prov button.pa{background:#6a5230;border-color:#e0c46a;color:#fff3c8}.kol-prov small{display:block;color:#b9aa82;font-size:12.5px}' +
    '#r-tran{margin:10px 0;text-align:left}#r-tran h3{font-size:15px;font-weight:normal;color:#f3e2a0;margin:0 0 3px}#r-tran p{font-size:13.5px;margin:3px 0 6px}#r-tran .kol{padding:6px 0;border-top:1px solid rgba(138,112,68,.35)}#r-tran .kol b{font-weight:normal}#r-tran .kol small{color:#b9aa82;margin-left:6px;font-size:12.5px}' +
    '#r-tran .rad{display:flex;flex-wrap:wrap;gap:5px;margin-top:5px}#r-tran .rad button{flex:1 1 46%;text-align:left;background:#3a2e1c;color:#e9dcb6;border:1px solid #6b5330;border-radius:7px;padding:6px 9px;font-family:inherit;font-size:13.5px}#r-tran .rad button small{display:block;margin:0;font-size:11.5px;font-style:italic}' +
    '#r-tran .rad button.pa{background:#3d6b3a;border-color:#8fbf7c;color:#f3ffe9}#r-tran .rad button:disabled{opacity:.4}';
  document.head.appendChild(st);
}
function pip(p, okand) {
  var n = Math.ceil(p.str0 / 2), k = Math.ceil(p.str / 2), h = '', kl = p.T.kl;
  for (var i = 0; i < n; i++) h += '<i class="' + (i < k ? 'pa' : '') + '"></i>';
  return '<span class="kp-pip' + (kl === 'art' ? ' r' : kl === 'cav' ? ' c' : '') + '">' + h + '</span>' + (okand ? '' : ' <span style="font-size:12px;color:#c9b98e">' + p.str + '</span>');
}

// ═════════ Raden i panelen ═════════
function delText(p) { return p.namn + ' ' + p.str + (p.T.kl === 'art' ? ' (' + p.ammo + ' tiros)' : ''); }
KU.rad = function (G, u) {
  var d = Kol.delar(u).filter(function (p) { return p.str > 0; });
  if (u.sida === G.spelare || u.kand) return d.map(delText).join(' · ') + ' · Munición ' + u.ammo + '/' + u.T.ammo + ' · Trinchera ' + u.ent + (Kol.steg(u.tr) ? ' · Entrenada: ' + tranText(u.tr) : '');
  var f = Kol.fram(u); return (f ? f.namn + ' unos ' + f.str : '') + ' · Detrás de la línea: se ignora · Trinchera ' + u.ent;
};
// Det spelaren behöver veta om sin egen kolonn just nu, om det inte redan syns. null = inget att tillägga.
KU.status = function (G, u) {
  if (!u.delar || u.sida !== G.spelare || u.fired || u.ammo > 0) return null;
  return FT.kanFyllaPa(G, u) ? 'No queda munición. Hay que reabastecer antes de que la columna pueda atacar.' : 'No queda munición. La columna puede reabastecerse el próximo turno, si no se mueve.';
};
function tranText(tr) { return Kol.OMRADEN.filter(function (k) { return tr && tr[k]; }).map(function (k) { return OMRADE[k][0].toLowerCase() + (tr[k] > 1 ? ' ×2' : ''); }).join(', '); }

// ═════════ Anfallsplanen ═════════
var planSlut = null, dragSlut = null;
// Stänger det som ligger över slagkartan, när spelaren lämnar slaget
KU.stang = function () { if ($('kr')) $('kr').style.display = 'none'; if (planSlut) planSlut(null); if (dragSlut) dragSlut(); };
// Vad som är känt om graven framför fienden: 'kand', 'trolig' (förtruppen tror det) eller ''
function gravVet(G, D) {
  var g = G.gravar && G.gravar[D.q + ',' + D.r]; if (g && g.kand) return 'kand';
  var r = G.rapport && G.rapport.gravar.filter(function (x) { return x.q === D.q && x.r === D.r; })[0];
  return r ? (r.saker ? 'kand' : 'trolig') : '';
}
KU.plan = function (G, A, D) {
  if (TEST) return Promise.resolve(Kol.plan0(G, A, D, false));      // de automatiska proven väntar inte på ett tryck
  bygg();
  var el = $('kp'); if (!el) { el = document.createElement('div'); el.id = 'kp'; document.body.appendChild(el); }
  var plan = Kol.plan0(G, A, D, false), roller = Kol.roller(G, A, D), huvud = Kol.huvud(A), grannar = Kol.grannar(G, A, D), tD = FT.terr(G, D.q, D.r), gv = gravVet(G, D), hopp = !!(G.kolForsk && G.kolForsk.hinderritt);
  if (gv === 'trolig' && !hopp) roller.forEach(function (r) { if (plan.roller[r.del.id] === 'flank') plan.roller[r.del.id] = 'jakt'; });      // förtruppen tror att det ligger en grav där: förslaget är att hålla rytteriet
  var fro = ((G.tur * 7919) ^ (A.id * 104729) ^ (D.id * 1299709) ^ (A.str * 31 + D.str * 17)) >>> 0;      // samma frö så länge kortet är öppet: samma plan visar samma tal, och två planer jämförs på lika villkor
  return new Promise(function (klar) {
    function fiende() {
      var d = Kol.delar(D).filter(function (p) { return p.str > 0; }), f = Kol.fram(D), t = tD.namn + ' · Trinchera ' + D.ent;
      if (D.kand) return t + '<br>' + d.map(function (p) { return esc(p.namn) + pip(p); }).join(' &nbsp; ');
      return t + '<br>' + esc(f.namn) + pip(f, true) + ' &nbsp; Detrás de la línea: se ignora';
    }
    function rita() {
      var h = '<div class="ruta"><h2>Plan de ataque: ' + esc(A.namn) + ' contra ' + esc(D.namn) + '</h2><div class="under">' + fiende() + '</div><div class="delar">';
      h += '<div class="del"><div class="n">Al frente: ' + esc(huvud.namn) + pip(huvud) + '<small>' + (A.trottTur === G.tur ? 'Cansados tras la marcha de la noche' : A.oreda === G.tur ? 'En desorden tras el ataque anterior' : 'La línea más entera va siempre adelante') + '</small></div></div>';
      roller.forEach(function (r) {
        var p = r.del, v = plan.roller[p.id] || '';
        h += '<div class="del"><div class="n">' + esc(p.namn) + pip(p) + '<small>' + esc(ROLL[v || 'av'][1]) + (p.T.kl === 'art' ? ' · ' + p.ammo + ' tiros restantes' : '') + '</small></div><div class="val">' +
          r.val.map(function (x) { return '<button data-d="' + p.id + '" data-v="' + x + '"' + (x === v ? ' class="pa"' : '') + '>' + esc(x === 'eld' && p.T.raket ? 'Preparar con cohetes' : ROLL[x || 'av'][0]) + '</button>'; }).join('') + '</div></div>';
      });
      grannar.forEach(function (n, i) {
        var pa = plan.med.indexOf(n) >= 0, nh = Kol.huvud(n), nart = Kol.delar(n).some(function (p) { return p.T.kl === 'art' && p.str > 0 && p.ammo > 0; });
        h += '<div class="del"><div class="n">' + esc(n.namn) + ' está al lado<small>' + (pa ? 'Se suma: ' + esc(nh.namn) + ' como ' + (nh.T.kl === 'cav' && huvud.T.kl !== 'cav' ? 'fuerza de flanco' : 'segunda oleada') + (nart ? '. Su artillería prepara el ataque' : '') + '. Después ya no hace nada más este turno' : 'Puede sumarse a un ataque conjunto') + '</small></div><div class="val"><button data-g="' + i + '"' + (pa ? ' class="pa"' : '') + '>' + (pa ? '✓ Se suma' : '+ Sumar') + '</button></div></div>';
      });
      h += '</div>';
      var flank = roller.some(function (r) { return plan.roller[r.del.id] === 'flank'; }) || huvud.T.kl === 'cav';
      if (gv === 'kand') h += '<div class="vet' + (flank && !hopp ? ' varn' : '') + '">Tienen un foso delante. ' + (hopp ? 'La caballería aprendió a saltar obstáculos y lo pasa de un salto.' : 'La caballería no lo cruza, y la infantería pierde el impulso.') + '</div>';
      else if (gv === 'trolig') h += '<div class="vet' + (flank && !hopp ? ' varn' : '') + '">La avanzada vio tierra removida aquí. Quizá un foso. ' + (hopp ? 'La caballería aprendió a saltar obstáculos.' : 'En ese caso, la caballería se detiene en el borde.') + '</div>';
      if (!roller.some(function (r) { return r.val.indexOf('flank') >= 0; }) && huvud.T.kl !== 'cav' && roller.some(function (r) { return r.del.T.kl === 'cav'; })) h += '<div class="vet">La caballería no los alcanza aquí: ' + (tD.works ? 'están detrás de un parapeto' : tD.bog ? 'el terreno es pantanoso' : 'el terreno es demasiado cerrado') + '.</div>';
      if (huvud.T.kl === 'cav' && Kol.fram(D).T.kl !== 'cav' && (tD.works || tD.bog || tD.close || D.ent >= 2)) h += '<div class="vet varn">La caballería va al frente, pero aquí se pierde el choque: ' + (tD.works ? 'están detrás de un parapeto' : tD.bog ? 'el terreno es pantanoso' : tD.close ? 'el terreno es demasiado cerrado' : 'se han atrincherado') + '.</div>';
      // Utsikten i ord och hela tal. Är det okänt vad som står bakom linjen visas också det värsta rimliga fallet (Kol.utsikt med tank).
      var u = Kol.utsikt(G, A, D, plan, 60, { fro: fro }), gr = Dr.grad(u.viker), under = 'Calculado con lo que sabemos de ellos.';
      if (!D.kand) { var w = Kol.utsikt(G, A, D, plan, 60, { fro: fro, tank: true }); under = (Kol.fram(D).T.kl === 'inf' ? 'Vale si la línea está sola. Si tienen una reserva y cañones detrás: ' : 'Vale si están solos. Si tienen una reserva detrás: ') + UTSIKT_KORT[Dr.grad(w.viker)] + ', y perdemos ' + spann(w.a) + '.'; }
      if (!G.rapport && Kol.gravMojlig(G, D)) under += ' Nadie ha explorado el terreno que tienen delante.';      // ingen förtrupp har varit ute, och ingen har stått vid deras ställning
      h += '<div class="utsikt u-' + gr + '">' + UTSIKT[gr] + ' (' + Math.round(u.viker * 100) + ' %)<span>Perdemos ' + spann(u.a) + ', ellos ' + spann(u.d) + '.</span><small>' + under + '</small></div>';
      h += '<div class="knappar"><button data-k="av">Cancelar</button><button data-k="ga" class="ga">Al ataque ›</button></div></div>';
      el.innerHTML = h;
    }
    function slut(p) { planSlut = null; el.style.display = 'none'; el.onclick = null; window.removeEventListener('keydown', tangent, true); klar(p); }
    planSlut = slut;
    function tangent(e) { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); slut(null); } else if ((e.key === 'Enter' || e.key === ' ') && !e.repeat && !(document.activeElement && el.contains(document.activeElement) && document.activeElement.tagName === 'BUTTON')) { e.preventDefault(); e.stopPropagation(); slut(plan); } }
    el.onclick = function (e) {
      var b = e.target.closest('button'); if (!b) { if (e.target === el) slut(null); return; }
      klick();
      if (b.dataset.k) { slut(b.dataset.k === 'ga' ? plan : null); return; }
      if (b.dataset.g != null) {      // en grannkolonn går med, högst en
        var n = grannar[+b.dataset.g], i = plan.med.indexOf(n); plan.med = i >= 0 ? [] : [n];
        if (plan.med.length) { var nh = Kol.huvud(n), tar = nh.T.kl === 'cav' && huvud.T.kl !== 'cav' ? 'flank' : 'vag'; roller.forEach(function (r) { if (plan.roller[r.del.id] === tar) plan.roller[r.del.id] = r.val[r.val.length - 1]; }); }
        rita(); return;
      }
      var id = b.dataset.d, v = b.dataset.v, upptagen = plan.med.length ? (Kol.huvud(plan.med[0]).T.kl === 'cav' && huvud.T.kl !== 'cav' ? 'flank' : 'vag') : '';
      if (v === upptagen) plan.med = [];      // grannen hade den rollen: då får den stå över
      if (v && v !== 'eld') roller.forEach(function (r) { if (r.del.id !== id && plan.roller[r.del.id] === v) plan.roller[r.del.id] = r.val[r.val.length - 1]; });      // en andra våg, en flankstyrka, en reserv
      plan.roller[id] = v; rita();
    };
    window.addEventListener('keydown', tangent, true);
    rita(); el.style.display = 'flex';
  });
};

// ═════════ Forskningen och genomgången ═════════
function forskat() { try { var g = JSON.parse(localStorage.getItem('PARAGUAY_CAMPAIGN_1864')); return (g && g.unlockedTechs) || []; } catch (e) { return []; } }
// Det som gäller i nästa slag: det som är forskat i kriget, om inte spelaren har slagit av eller på det för att prova
KU.forsk = function () {
  var har = forskat(), prov = (FT.UI && FT.UI.minne('kolProv')) || {}, ut = {};
  for (var k in TEK) ut[k] = prov[k] == null ? har.indexOf(TEK[k]) >= 0 : !!prov[k];
  return ut;
};
KU.brief = function (sc) {
  var gammal = $('br-kol'); if (gammal) gammal.remove();
  if (!sc || !sc.kolonner) return;
  bygg();
  var e = document.createElement('div'); e.id = 'br-kol'; e.className = 'kol-prov';
  function rita() {
    var f = KU.forsk(), har = forskat();
    e.innerHTML = '<b>Investigación que se nota en esta batalla</b>' +
      '<div class="rad"><button data-k="fortrupp"' + (f.fortrupp ? ' class="pa"' : '') + '>Avanzada: ' + (f.fortrupp ? 'sí' : 'no') + '</button><button data-k="hinderritt"' + (f.hinderritt ? ' class="pa"' : '') + '>Salto de obstáculos: ' + (f.hinderritt ? 'sí' : 'no') + '</button></div>' +
      '<small>La avanzada explora antes del amanecer: fosos en el pasto y lo que hay detrás de las líneas enemigas. El salto de obstáculos enseña a la caballería a pasar un foso de un salto. ' +
      'En la guerra se investigan en Tecnología e industria' + (har.indexOf(TEK.fortrupp) >= 0 || har.indexOf(TEK.hinderritt) >= 0 ? '' : ' (ninguna está investigada todavía)') + '. La batalla es una prueba, así que aquí se pueden activar y desactivar.</small>';
  }
  e.onclick = function (ev) { var b = ev.target.closest('button'); if (!b) return; klick(); var f = KU.forsk(), p = FT.UI.minne('kolProv') || {}; p[b.dataset.k] = !f[b.dataset.k]; FT.UI.minne('kolProv', p); rita(); };
  rita();
  var efter = $('br-dokt') || $('br-tips'); efter.parentNode.insertBefore(e, efter.nextSibling);
};

// ═════════ Förtruppens rapport ═════════
function vidRuta(G, q, r) { var u = G.at[r * G.W + q]; return u ? u.namn : FT.terr(G, q, r).namn; }
KU.rapportRader = function (G) {
  var R = G.rapport, ut = [], hopp = !!(G.kolForsk && G.kolForsk.hinderritt); if (!R) return ut;
  ut.push(R.tagna ? 'Dos de los hombres no volvieron, y el informe es más pobre de lo que debería.' : 'Todos volvieron antes del amanecer.');
  R.gravar.forEach(function (g) { ut.push(g.saker ? 'Un foso en el pasto alto frente a ' + vidRuta(G, g.q, g.r) + (hopp ? '. Es ancho, pero nuestros caballos han aprendido a pasar uno así de un salto.' : '. Es demasiado ancho para un caballo.') : 'Tierra removida frente a ' + vidRuta(G, g.q, g.r) + '. Quizá un foso. No llegaron tan cerca como para verlo.'); });
  if (!R.gravar.length) ut.push('No vieron ningún foso.');
  ut.push('Contaron ' + R.sedda.length + ' unidades, y están dibujadas en el mapa donde estaban anoche.' + (R.kanda ? ' De ' + R.kanda + ' de ellas sabemos qué hay detrás de la línea.' : ''));
  return ut;
};
KU.rapport = function (G) {
  bygg(); var el = $('kr'); if (!el) { el = document.createElement('div'); el.id = 'kr'; document.body.appendChild(el); }
  el.innerHTML = '<div class="ruta"><h2>Informe de la avanzada</h2><p>La avanzada salió en la oscuridad y se acercó al campamento todo lo que pudo.</p><ul>' + KU.rapportRader(G).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') +
    '</ul><p style="color:#c9b98e;font-size:13px">Lo que vieron tiene unas horas. Las reservas pueden haberse movido.</p><button>A la batalla ›</button></div>';
  el.style.display = 'flex'; el.onclick = function (e) { if (e.target.closest('button')) { klick(); el.style.display = 'none'; } };
};

// ═════════ Fiendens drag i ord ═════════
// Fiendens anfall visas inte i närbild. I stället berättas varje anfall med en rad: vem som slog vem och hur det gick.
// KU.dragOrd ger raderna för det datorn just gjorde, [{ fore, kort, text }]: fore visas på kartan när anfallet börjar, kort när det
// är över (utfallet och förlusterna), och text är hela raden till sammanfattningen.
function stridOrd(G, e) {
  var A = FT.enhet(G, e.a), D = FT.enhet(G, e.d); if (!A || !D || A.sida === G.spelare || D.sida !== G.spelare) return null;
  var vi = e.real ? e.real.d : e.res.dF, de = e.real ? e.real.a : e.res.aF, k = e.kort, eld = !k && (e.res.fjarr || FT.dist(e.aq, e.ar, e.dq, e.dr) > 1);
  var fore = A.namn + (eld ? ' cañonea a ' : ' ataca a ') + D.namn + '.', mitt = '', ut = '';
  if (eld) ut = (vi > 0 ? 'Perdimos ' + vi + '.' : 'Sin efecto.') + (e.retratt && !e.dDod ? ' La columna se retiró.' : '');
  else {
    if (k && k.grav) mitt += 'El foso los detuvo. ';
    if (k && k.reserv) mitt += 'Entró nuestra reserva. ';
    if (k && k.hand) mitt += 'Se llegó al cuerpo a cuerpo. ';
    if (!e.dDod) ut += e.retratt ? 'La columna se retiró. ' : e.fast ? 'La columna no tenía salida, pero aguantó. ' : k && k.slut === 'brot' ? 'El ataque se quebró antes del choque. ' : 'La columna mantuvo la posición. ';
    if (k && k.jaktA) ut += 'Su caballería nos persiguió. ';
    if (k && k.jaktD) ut += 'Nuestra caballería los persiguió. ';
    ut += 'Perdimos ' + vi + ', ellos ' + de + '.';
  }
  ut += slutOrd(G, e, A, D);
  return { fore: fore, kort: ut, text: fore + ' ' + mitt + ut };
}
function slutOrd(G, e, A, D) {
  var t = '';
  if (e.dDod) t += ' ' + D.namn + (e.evak === D.id ? ' se quiebra, y los camilleros llevan a los heridos al hospital de campaña.' : e.kapitulerar ? ' no tenía salida y se rindió.' : ' se deshizo.');
  if (e.aDod) t += ' ' + A.namn + ' se deshizo.';
  return t;
}
KU.dragOrd = function (G, ev) {
  var ut = [];
  (ev || []).forEach(function (e) {
    if (!e) return;
    if (e.t === 'strid') { var s = stridOrd(G, e); if (s) ut.push(s); }
    else if (e.t === 'mal' && e.sida !== G.spelare) { var m = G.mal.filter(function (x) { return x.id === e.mal; })[0]; if (m) { var t1 = (m.forst === e.sida ? 'Recuperaron: ' : 'Tomaron: ') + m.namn + '.'; ut.push({ fore: '', kort: t1, text: t1 }); } }
    else if (e.t === 'forstark' && e.n > 0) { var u = FT.enhet(G, e.id); if (u && u.sida !== G.spelare && u.synlig) { var t2 = u.namn + ' reunió sus filas y vuelve a tener más fuerza (+' + e.n + ').'; ut.push({ fore: '', kort: t2, text: t2 }); } }
  });
  return ut;
};
// Sammanfattningen när fiendens drag är över. Löfte som uppfylls när spelaren har läst.
KU.drag = function (G, rader, tur) {
  if (TEST || !rader || !rader.length) return Promise.resolve();
  bygg();
  var el = $('kd'); if (!el) { el = document.createElement('div'); el.id = 'kd'; document.body.appendChild(el); }
  el.innerHTML = '<div class="ruta"><h2>El turno enemigo<small>Turno ' + (tur || G.tur) + '</small></h2><ul>' + rader.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul><button>Te toca ›</button></div>';
  el.style.display = 'flex';
  return new Promise(function (klar) {
    function tangent(e) { if ((e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') && !e.repeat) { e.preventDefault(); e.stopPropagation(); dragSlut(); } }
    dragSlut = function () { dragSlut = null; el.style.display = 'none'; el.onclick = null; window.removeEventListener('keydown', tangent, true); klar(); };
    el.onclick = function (e) { if (e.target.closest('button') || e.target === el) { klick(); dragSlut(); } };
    window.addEventListener('keydown', tangent, true);
  });
};

// ═════════ På slagkartan ═════════
KU.karta = function (c, G, tid) {
  var R = G.rapport, W = G.W, k, p, x, y;
  function skylt(q, r, t, farg) {
    x = K.cx(q); y = K.cy(q, r) - K.R * 0.62;
    c.font = 'bold 9.5px Arial, Helvetica, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(t).width + 8; c.fillStyle = 'rgba(30,22,10,0.82)'; c.beginPath(); c.rect(x - w / 2, y - 6.5, w, 13); c.fill(); c.fillStyle = farg; c.fillText(t, x, y + 0.5);
  }
  function grav(q, r, saker) {      // en taggig brun linje längs rutans övre kant
    x = K.cx(q); y = K.cy(q, r);
    c.strokeStyle = saker ? 'rgba(84,58,26,0.95)' : 'rgba(84,58,26,0.55)'; c.lineWidth = saker ? 3 : 2; if (!saker) c.setLineDash([4, 3]);
    c.beginPath(); for (var i = 0; i <= 8; i++) { var a = Math.PI * (1.08 + 0.84 * i / 8), rr = K.R * (0.8 + (i % 2 ? 0.05 : 0)); if (i) c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr * 0.92); else c.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr * 0.92); }
    c.stroke(); c.setLineDash([]);
  }
  var ritad = {};
  for (k in G.gravar || {}) if (G.gravar[k].kand) { p = k.split(','); grav(+p[0], +p[1], true); skylt(+p[0], +p[1], 'foso', '#f3d9a0'); ritad[k] = 1; }
  if (!R) return;
  R.gravar.forEach(function (g) { if (!ritad[g.q + ',' + g.r] && !g.saker) { grav(g.q, g.r, false); skylt(g.q, g.r, '¿foso?', '#d9c48a'); } });
  R.sedda.forEach(function (s) {      // förband som förtruppen såg i natt och som inte syns nu: en blek bricka där de stod
    if (s.klar) return; var u = FT.enhet(G, s.id);
    if (!u || !u.alive || u.synlig || (G.synHex && G.synHex[G.spelare][s.r * W + s.q])) { s.klar = true; return; }
    E.rita(c, u, K.cx(s.q), K.cy(s.q, s.r), { alpha: 0.42, dolt: !u.kand, liten: false });
  });
};

// ═════════ Träningen efter slaget ═════════
KU.resultat = function (G, grad) {
  var gammal = $('r-tran'); if (gammal) gammal.remove();
  if (!G || !G.kol) return;
  bygg();
  var kol = G.enh.filter(function (u) { return u.alive && u.delar && u.sida === G.spelare && u.karna; }), e = document.createElement('div'); e.id = 'r-tran';
  var sparat = FT.UI.minne('traning') || {}, valt = {};
  function rita() {
    var h = '<h3>Las columnas se ejercitan</h3>';
    if (grad === 'nederlag') h += '<p>Tras una derrota no hay ejercicios. Las que quedan conservan lo que saben.</p>';
    else if (!kol.length) h += '<p>No queda ninguna columna para ejercitar.</p>';
    else h += '<p>Cada columna que queda elige en qué mejorar. Una columna puede dar ' + Kol.TAK + ' pasos en total, como máximo ' + Kol.MAX + ' en lo mismo, y los lleva consigo a la próxima batalla.</p>';
    if (grad !== 'nederlag') kol.forEach(function (u) {
      var tr = sparat[u.karna] || {}, full = Kol.steg(tr) >= Kol.TAK;
      h += '<div class="kol"><b>' + esc(u.namn) + '</b><small>' + (Kol.steg(tr) ? 'Sabe: ' + esc(tranText(tr)) : 'Sin entrenar') + (full && !valt[u.karna] ? ' · ya no aprende más' : '') + '</small><div class="rad">';
      Kol.OMRADEN.forEach(function (k) {
        var pa = valt[u.karna] === k, gar = pa || (!valt[u.karna] && Kol.kanTrana(tr, k));
        h += '<button data-u="' + u.karna + '" data-k="' + k + '"' + (pa ? ' class="pa"' : '') + (gar ? '' : ' disabled') + '>' + (pa ? '✓ ' : '') + esc(OMRADE[k][0]) + '<small>' + esc(OMRADE[k][1]) + '</small></button>';
      });
      h += '</div></div>';
    });
    e.innerHTML = h;
  }
  e.onclick = function (ev) {
    var b = ev.target.closest('button'); if (!b || b.disabled) return; klick();
    var id = b.dataset.u, k = b.dataset.k, tr = sparat[id] || (sparat[id] = {});
    if (valt[id] === k) { tr[k]--; delete valt[id]; } else { tr[k] = (tr[k] || 0) + 1; valt[id] = k; }      // ett val per kolonn och slag, och det går att ångra innan man går vidare
    FT.UI.minne('traning', sparat); rita();
  };
  rita();
  var fore = $('r-nasta') || $('r-om'); fore.parentNode.insertBefore(e, fore);
};
KU.OMRADE = OMRADE; KU.ROLL = ROLL;
})();
