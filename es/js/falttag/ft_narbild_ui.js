/* Fälttåget – närbilden, skärmen (ft_narbild_ui.js). Lägger närbilden över slagkartan, spelar upp sammanstötningen skede för
   skede och frågar spelaren vad som ska göras. Reglerna står i ft_drabbning.js och bilden målas av ft_narbild.js.

   FT.NarUI.spela(G, A, D, stod, opt) → löfte om händelserna som kartan ska visa (samma slag som FT.strid ger).
   FT.NarUI.bank(klar)                → provbänken: välj förband, terräng och understöd och se en sammanstötning utan att spela ett slag.

   Minislaget (slagen i kolonner, ft_kolonn.js): opt.kol är anfallsplanen. Då är det kolonnens delar som står i bilden, det
   som hålls tillbaka kan sättas in när en order ska ges, och efter striden frågas om rytteriet ska förfölja.

   Ropen i bilden (¡Fuego!, Fogo!) står på det språk som talades i leden och översätts inte. */
(function () {
'use strict';
var STY = window.STYR;
var FT = window.FT, Dr = FT.Drabb, NB = FT.Narbild, E = FT.Enh, Kol = FT.Kol, NU = FT.NarUI = {};
var TEST = /[?&]test=1/.test(location.search);
var el = null, N = null, raf = 0, sist = 0, haller = false, fort = false, oppen = false, auto = false, fartFn = null, sagt = {}, valOk = null, stannat = false;
function $(id) { return document.getElementById(id); }
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
function enh(G, id) { return typeof id === 'string' && Kol ? Kol.hitta(G, id) : FT.enhet(G, id); }      // en kolonns delar har namn som k3_1
function ute(p) { return p.roll === 'reserv' || p.roll === 'jakt'; }
function delI(S, id) { return S.an ? S.an.filter(function (q) { return q.id === id; })[0] : null; }
// Korten överst visar kolonnens namn, och styrkan hos den del som går främst
function visA(S) { return S.kolA ? { namn: S.kolA.namn, nat: S.A.nat, str0: S.A.str0, str: S.A.str } : S.A; }
function visD(S) { return S.kolD ? { namn: S.kolD.namn, nat: S.D.nat, str0: S.D.str0, str: S.D.str } : S.D; }
function lugnt() { return TEST || !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); }

// ═════════ Orden ═════════
var ORDER = {
  eld: ['¡Alto! Fuego', 'Tiroteo a ciento cincuenta pasos'],
  fram1: ['Adelante, sin disparar', 'Llega a sesenta pasos con los fusiles cargados'],
  storm: ['Carga a la bayoneta a la carrera', 'Rápido y sin un solo tiro'],
  ater: ['Retirarse', 'Suspende el ataque'],
  salva: ['Descarga y luego bayoneta', 'Fuego a sesenta pasos y encima de ellos'],
  fram2: ['Guarda el fuego hasta veinte pasos', 'Peligroso, pero la descarga será mortífera'],
  bajonett: ['Bayoneta, sin disparar', 'Ahorra munición'],
  rakt: ['De frente al trote', 'Galope solo en los últimos trancos'],
  flank: ['Por el flanco', 'Un rodeo amplio y después de costado'],
  chock: ['¡Lanzas en ristre, a la carga!', 'Ahora o nunca'],
  om: ['Media vuelta', 'Corta el ataque antes de que cueste más'],
  reserv: ['Meter la reserva', 'Filas frescas al frente. Después no queda nada más que meter'],
  forfolj: ['Perseguir con la caballería', 'Convierte la retirada en huida'],
  ordna: ['Dejarlos ir', 'Ordenar las filas y mantener unida la columna']
};
var FAKTA = {
  flinta: 'Fusil de chispa: el pedernal saca chispas sobre la cazoleta. El ánima es lisa, y el fuego recién es seguro a sesenta pasos.',
  slag: 'El fusil de percusión, con su fulminante, casi nunca falla, pero el ánima es lisa. A ciento cincuenta pasos la mayoría de las balas pasan de largo.',
  minie: 'El fusil Minié tiene el ánima rayada y acierta a trescientos pasos. Lo llevaba la infantería del Brasil.',
  ladda: 'Dos o tres tiros por minuto: se muerde el cartucho, se echa la pólvora y se ataca la bala con la baqueta.',
  rok: 'La pólvora negra da un humo blanco y espeso. Después de un par de descargas nadie ve ya a qué le tira.',
  bajonett: 'En campo abierto las bayonetas rara vez se cruzaban. Casi siempre uno de los dos cedía antes del choque.',
  fyrkant: 'El cuadro: los caballos no entran en un muro de bayonetas. Pero es un blanco grande para fusiles y cañones.',
  lans: 'La caballería paraguaya llevaba lanza, sable y carabina de chispa. La lanza se bajaba recién en los últimos trancos.',
  kartesch: 'El bote de metralla es una lata llena de balas. A menos de trescientos pasos convierte el cañón en una escopeta gigante.',
  lunta: 'El botafuego: se arrima una mecha encendida al oído del cañón, y el fogonazo salta cuando sale el tiro.',
  friktion: 'Estopín de fricción: un tirón de la cuerda prende el tubo, como un fósforo, y sale el tiro.',
  raket: 'El cohete a la Congreve vuela en espiral y rara vez acierta. Pero espanta a los caballos y a la gente.',
  regn: 'Con lluvia se moja la pólvora de la cazoleta. Los fusiles de chispa que fallaban fueron una de las grandes debilidades del Paraguay.',
  vall: 'Detrás de un parapeto solo se ven la cabeza y los hombros. El que asalta va al descubierto todo el camino.',
  kolonn: 'En Tuyutí, el Paraguay atacó en columnas que debían golpear a la vez. Llegaron de a una.',
  grav: 'En Tuyutí, Mallet había hecho cavar un foso delante de los cañones, oculto en el pasto alto. Los ataques se detuvieron en el borde y los recibió la metralla.',
  hinder: 'Pasar un foso de un salto exige caballos y jinetes ejercitados. Siempre cae alguno.',
  reserv: 'Una reserva es para lo imprevisto. El que lo metió todo no tiene con qué responder.',
  forfolj: 'Cuando una línea se deshace, es la caballería la que agranda las bajas. El que huye no puede defenderse.'
};
// Utsikten på knapparna, i ord och hela tal: hur troligt det är att de ger vika, och vad det kostar i åtta försök av tio
var UTSIKT = { saker: 'Muy buenas perspectivas', god: 'Buenas perspectivas', oviss: 'Incierto', liten: 'Pocas perspectivas', ingen: 'Sin esperanza' };
function spannText(r) { return r[0] === r[1] ? String(r[0]) : r[0] + '–' + r[1]; }
function utsikt(u) { var g = Dr.grad(u.viker); return '<em class="u-' + g + '">' + UTSIKT[g] + ' (' + Math.round(u.viker * 100) + ' %) · nosotros ' + spannText(u.a) + ', ellos ' + spannText(u.d) + '</em>'; }
var ROP = {
  py: { eld: '¡Fuego!', baj: '¡A la bayoneta!', chock: '¡A la carga!', fyr: '¡Formen cuadro!' },
  ar: { eld: '¡Fuego!', baj: '¡A la bayoneta!', chock: '¡A la carga!', fyr: '¡Formen cuadro!' },
  uy: { eld: '¡Fuego!', baj: '¡A la bayoneta!', chock: '¡A la carga!', fyr: '¡Formen cuadro!' },
  ub: { eld: '¡Fuego!', baj: '¡A la bayoneta!', chock: '¡A la carga!', fyr: '¡Formen cuadro!' },
  br: { eld: 'Fogo!', baj: 'À baioneta!', chock: 'Carregar!', fyr: 'Formar quadrado!' }
};
function rop(u, k) { return (ROP[u.nat] || ROP.py)[k]; }
function tand(u) { return u.nat === 'py' ? 'lunta' : 'friktion'; }      // antagande: Paraguays äldre pjäser med luntstake, de allierades med friktionständrör

// ═════════ Sidan ═════════
// Bilden fyller hela skärmen. Korten ligger överst och texten, frågan och faktaraden längst ner, ovanpå bilden.
// Kameran får veta hur mycket som är täckt längst ner (N.botten) och håller leden ovanför.
function bygg() {
  if (el) return;
  var st = document.createElement('style');
  st.textContent = '#nb{position:fixed;inset:0;z-index:60;background:#16110a;display:none;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:Georgia,"Times New Roman",serif;color:#f1e6c8}' +
    '#nb-duk{position:absolute;left:0;top:0;display:block;touch-action:none}' +
    '.nb-kort{position:absolute;top:max(6px,env(safe-area-inset-top));display:flex;gap:7px;align-items:center;background:rgba(24,17,8,.82);border:1px solid #6b5330;border-radius:9px;padding:5px 9px;max-width:44%;pointer-events:none}' +
    '.nb-a{left:max(6px,env(safe-area-inset-left))}.nb-d{right:max(6px,env(safe-area-inset-right));flex-direction:row-reverse;text-align:right}' +
    '.nb-kort canvas{width:30px;height:20px;flex:none;border-radius:2px}.nb-kort b{display:block;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:34vw}' +
    '.nb-pip{display:flex;gap:2px;margin:3px 0 2px}.nb-d .nb-pip{justify-content:flex-end}.nb-pip i{width:9px;height:9px;border-radius:2px;background:#3a2e1c;border:1px solid #5d4a2c}.nb-pip i.pa{background:#e0c46a;border-color:#f3e2a0}.nb-pip i.ny{background:#b3382c;border-color:#f0a08a}' +
    '.nb-moral{height:5px;width:108px;max-width:30vw;background:#3a2e1c;border-radius:3px;overflow:hidden}.nb-d .nb-moral{margin-left:auto}.nb-moral i{display:block;height:100%;width:50%;background:#8fbf7c;transition:width .5s,background .5s}' +
    '.nb-kort small{display:block;font-size:10.5px;color:#c9b98e;margin-top:1px;white-space:nowrap}.nb-med{font-size:11px;color:#d9cba2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:38vw}' +
    '#nb-avst{position:absolute;left:50%;top:max(8px,env(safe-area-inset-top));transform:translateX(-50%);z-index:2;background:rgba(24,17,8,.8);border:1px solid #6b5330;border-radius:14px;padding:3px 12px;font-size:13px;white-space:nowrap;pointer-events:none}' +
    '#nb-nere{position:absolute;left:0;right:0;bottom:0;display:flex;flex-direction:column;pointer-events:none}' +
    '#nb-rad{display:flex;align-items:flex-end;gap:8px;padding:0 max(8px,env(safe-area-inset-right)) 6px max(8px,env(safe-area-inset-left))}' +
    '#nb-fakta{flex:0 1 580px;min-width:0;background:rgba(24,17,8,.8);border-left:3px solid #b8975a;border-radius:4px;padding:5px 9px;font-size:12.5px;line-height:1.35;font-style:italic;color:#e9dcb6;opacity:0;transition:opacity .5s}#nb-fakta.pa{opacity:1}' +
    '#nb-hoger{margin-left:auto;display:flex;gap:6px;flex:none;pointer-events:auto}#nb-hoger button{background:rgba(40,30,16,.85);color:#e9dcb6;border:1px solid #8a7044;border-radius:7px;padding:6px 10px;font-size:12.5px;font-family:inherit;min-height:30px}#nb-hoger button.pa{background:#6a5230;border-color:#e0c46a;color:#fff3c8}' +
    '#nb-panel{pointer-events:auto;background:linear-gradient(0deg,rgba(28,20,10,.98),rgba(34,25,13,.95));border-top:1px solid #6b5330;padding:7px max(10px,env(safe-area-inset-right)) max(8px,env(safe-area-inset-bottom)) max(10px,env(safe-area-inset-left))}' +
    '#nb-text{margin:0;font-size:15px;line-height:1.35;min-height:1.35em}' +
    '#nb-logg{overflow:hidden;margin-top:5px;font-size:12.5px;line-height:1.4;color:#a3967a}#nb-logg div{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#nb-logg div+div{opacity:.75}#nb-logg div+div+div{opacity:.5}#nb-val:not(:empty)+#nb-logg{display:none}' +
    '#nb-val{display:flex;gap:7px;flex-wrap:wrap}#nb-val:not(:empty){margin-top:6px}#nb-val button{flex:1 1 150px;text-align:left;background:linear-gradient(180deg,#6a5230,#4a3820);color:#f6e7bf;border:1px solid #a8884e;border-radius:8px;padding:7px 10px;font-family:inherit;font-size:14.5px;min-height:46px}' +
    '#nb-val button b{display:block;font-weight:normal}#nb-val button small{display:block;font-size:11.5px;color:#d6c79a;font-style:italic;margin-top:1px}#nb-val button small.vikt{color:#f3e2a0;font-style:normal}#nb-val button em{display:block;font-size:11.5px;color:#bfe3a8;font-style:normal;margin-top:1px}#nb-val button em.u-oviss{color:#f3e2a0}#nb-val button em.u-liten,#nb-val button em.u-ingen{color:#f7c4b4}' +
    '#nb-val button.in{flex:1 1 100%;min-height:34px;padding:5px 10px;background:linear-gradient(180deg,#34506a,#223649);border-color:#8fb4d6}#nb-val button.in small{display:inline;margin-left:8px}#nb-val button.in em{display:inline;margin-left:8px}' +
    '#nb-val button.rod{background:linear-gradient(180deg,#b3382c,#7c1f17);border-color:#f0a08a}#nb-val button.gra{background:linear-gradient(180deg,#4a4334,#353024);border-color:#8a8064}#nb-val button.gron{background:linear-gradient(180deg,#3d6b3a,#27482a);border-color:#8fbf7c;text-align:center}' +
    '@media (max-height:480px){#nb-text{font-size:13.5px}#nb-val button{min-height:40px;padding:5px 9px;font-size:13.5px}#nb-val button small{display:none}#nb-val button small.vikt{display:block}#nb-fakta{font-size:11.5px;padding:4px 8px}#nb-panel{padding-top:5px}#nb-rad{padding-bottom:4px}}' +
    '@media (max-width:520px){#nb-val button{flex:1 1 46%}.nb-kort{max-width:47%;padding:5px 7px;gap:5px}.nb-kort b{font-size:12px;max-width:36vw}.nb-kort canvas{width:24px;height:16px}.nb-pip i{width:8px;height:8px}.nb-moral{width:84px}.nb-med{white-space:normal;line-height:1.2}#nb-avst{top:calc(max(6px,env(safe-area-inset-top)) + 88px);font-size:12px}#nb-rad{flex-wrap:wrap}#nb-fakta{flex:1 1 100%;font-size:12px}#nb-val button{padding:6px 9px}#nb-val button small{display:none}#nb-val button small.vikt{display:block}}' +
    '#nb-bank{position:fixed;inset:0;z-index:61;overflow-y:auto;background:radial-gradient(ellipse at top,#3a2c18,#17130d 70%);padding:max(14px,env(safe-area-inset-top)) 14px 40px;color:#f1e6c8;font-family:Georgia,"Times New Roman",serif}' +
    '#nb-bank .inne{max-width:720px;margin:0 auto}#nb-bank h2{margin:4px 0 6px}#nb-bank h3{font-size:14px;margin:14px 0 5px;color:#d9c48a;font-weight:normal;text-transform:uppercase;letter-spacing:.6px}' +
    '#nb-bank .rad{display:flex;flex-wrap:wrap;gap:6px}#nb-bank .rad button{background:#3a2e1c;color:#e9dcb6;border:1px solid #6b5330;border-radius:7px;padding:8px 11px;font-family:inherit;font-size:14px}#nb-bank .rad button.vald{background:#6a5230;border-color:#e0c46a;color:#fff3c8}' +
    '#nb-bank p{font-size:14.5px;line-height:1.45;color:#e2d5b0;margin:6px 0}#nb-bank .res{background:rgba(24,17,8,.7);border-left:3px solid #b8975a;padding:8px 11px;border-radius:4px}';
  document.head.appendChild(st);
  el = document.createElement('div'); el.id = 'nb';
  function kort(k) { return '<div class="nb-kort nb-' + k + '" id="nb-k' + k + '"><canvas width="48" height="32"></canvas><div><b></b><div class="nb-pip"></div><div class="nb-moral"><i></i></div><small></small><div class="nb-med"></div></div></div>'; }
  el.innerHTML = '<canvas id="nb-duk"></canvas>' + kort('a') + kort('d') + '<div id="nb-avst"></div>' +
    '<div id="nb-nere"><div id="nb-rad"><div id="nb-fakta"></div><div id="nb-hoger"><button id="nb-fort">Más rápido ››</button><button id="nb-over">Saltar ›</button></div></div>' +
    '<div id="nb-panel"><p id="nb-text" aria-live="polite"></p><div id="nb-val" class="styr-lista"></div><div id="nb-logg"></div></div></div>';
  document.body.appendChild(el);
  var duk = $('nb-duk');
  duk.addEventListener('pointerdown', function () { haller = true; });      // håll fingret på bilden: fyra gånger farten
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (n) { duk.addEventListener(n, function () { haller = false; }); });
  $('nb-over').onclick = function () { spola(); };
  $('nb-fort').onclick = function () { fort = !fort; $('nb-fort').classList.toggle('pa', fort); $('nb-fort').textContent = fort ? 'Más rápido ✓' : 'Más rápido ››'; };
  $('nb-val').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b && valOk) { var f = valOk; valOk = null; if (FT.Ljud) FT.Ljud.klick(); f(b.dataset.id); } });
  window.addEventListener('resize', storlek);
  if (window.ResizeObserver) new ResizeObserver(botten).observe($('nb-nere'));
  window.addEventListener('keydown', function (e) { if (!oppen || STY.pausad()) return; var val = $('nb-val').querySelector('button');
    if (e.key === 'Escape') spola(); else if (e.key === ' ' && !val) haller = true; else if (!(val && STY.valj(e, $('nb-val')))) return; e.preventDefault(); e.stopPropagation(); }, true);
  window.addEventListener('keyup', function (e) { if (e.key === ' ') haller = false; });
}
// Så mycket av bilden som texten, frågan och faktaraden täcker längst ner. Måttet tas med en fråga på plats redan från början
// (matt), så att kameran står still när frågan sedan kommer. Blir något högre än så följer kameran efter.
var minst = 0;
function matt() {
  var box = $('nb-val'), f = $('nb-fakta'), t = $('nb-text'), pan = $('nb-panel'), v0 = box.innerHTML, f0 = f.textContent, t0 = t.textContent;
  pan.style.minHeight = '';
  box.innerHTML = ['salva', 'fram2', 'bajonett', 'ater'].map(function (n) { return '<button><b>' + esc(ORDER[n][0]) + '</b><small' + (n === 'fram2' ? ' class="vikt">88' + ' % de que aguanten sin disparar' : '>' + esc(ORDER[n][1])) + '</small>' + (n === 'ater' ? '' : utsikt({ viker: 1, a: [2, 4], d: [3, 6] })) + '</button>'; }).join('');
  f.textContent = FAKTA.flinta; t.textContent = 'La línea se detuvo sin orden y empezó a disparar. ' + 'Pierden ' + 1 + '.';
  minst = $('nb-nere').offsetHeight + 4; pan.style.minHeight = pan.offsetHeight + 'px'; $('nb-logg').style.maxHeight = Math.max(0, box.offsetHeight - 2) + 'px';
  box.innerHTML = v0; f.textContent = f0; t.textContent = t0;
}
function botten() { if (!oppen || !N) return; var h = Math.max(minst, $('nb-nere').offsetHeight + 4); if (Math.abs(h - N.botten) < 2) return; N.botten = h; if (N.lugn) { N.kameraNu(); N.rita(); } }
function storlek() { if (!oppen || !N) return; matt(); N.botten = Math.max(minst, $('nb-nere').offsetHeight + 4); N.storlek(Math.max(120, el.clientWidth), Math.max(100, el.clientHeight), Math.min(skarpa, window.devicePixelRatio || 1)); if (N.lugn) N.rita(); }
// Går det trögt (under drygt trettio bilder i sekunden) målas bilden först med färre bildpunkter och sedan med enklare figurer.
var skarpa = 2, bildN = 0, bildT = 0;
function slinga(ts) {
  if (!oppen) return; raf = requestAnimationFrame(slinga);
  var ra = sist ? ts - sist : 16;
  if (ra < 250) { bildN++; bildT += ra; if (bildN >= 50) { if (bildT / bildN > 30) { if (skarpa > 1 && (window.devicePixelRatio || 1) > 1) { skarpa = 1; storlek(); } else NB.enkelt = true; } bildN = 0; bildT = 0; } }
  var dt = sist ? Math.min(0.1, (ts - sist) / 1000) : 0.016; sist = ts; dt *= (fartFn ? fartFn() : 1) * (fort ? 2.5 : 1) * (haller ? 4 : 1);
  while (dt > 0) { N.steg(Math.min(0.034, dt)); dt -= 0.034; }
  N.rita(); avstand();
}
function spola() { auto = true; if (N) N.spola(); if (valOk) { var f = valOk; valOk = null; f(null); } }
function ljud(n, i) {
  var L = FT.Ljud; if (!L || !L.pa || (N && N.lugn)) return; var k;
  if (n === 'salva') L.salva(); else if (n === 'spridd') { for (k = 0; k < 5; k++) L.ett('skott', 0.2, { t0: k * 0.16 + Math.random() * 0.1 }); }
  else if (n === 'kanon') { if (!(i % 2)) L.kanon(); } else if (n === 'raket') L.raket(); else if (n === 'kreve') L.small(); else if (n === 'nedslag') L.ett('fjarran', 0.1);
  else if (n === 'klang') L.klang(); else if (n === 'trumma') L.trumma(); else if (n === 'takt') L.ett('trumma', 0.15); else if (n === 'hovar') L.hovar(); else if (n === 'signal') L.signal();
}

// ═════════ Korten överst ═════════
function kort(k, u, str, moral, extra) {
  var e = $('nb-k' + k), c = e.querySelector('canvas').getContext('2d'), fb = E.flaggBild(u.nat);
  c.clearRect(0, 0, 48, 32); c.drawImage(fb, 0, 0, fb.width, fb.height, 0, 0, 48, 32);
  e.querySelector('b').textContent = u.namn;
  var h = '', n0 = Math.min(10, Math.max(u.str0 || 10, u.str)); for (var i = 0; i < n0; i++) h += '<i class="' + (i < str ? 'pa' : i < (e._str == null ? str : e._str) ? 'ny' : '') + '"></i>';
  e.querySelector('.nb-pip').innerHTML = h; e._str = str;
  var m = e.querySelector('.nb-moral i'); m.style.width = Math.max(3, Math.min(100, moral)) + '%'; m.style.background = moral >= 60 ? '#8fbf7c' : moral >= 38 ? '#e0c46a' : '#d2644f';
  e.querySelector('small').textContent = 'Moral de combate ' + Math.max(0, Math.round(moral));
  e.querySelector('.nb-med').textContent = extra || '';
}
function kortFran(S, h) {
  if (!h.an || !h.fo) return;
  var med = h.an.slice(1).map(function (x) { var p = delI(S, x[0]); return p ? '+ ' + p.u.namn + ' (' + x[1] + ')' + (p.roll === 'reserv' ? ' en reserva' : p.roll === 'jakt' ? ' retenida' : '') : ''; }).filter(Boolean).join(' · ');
  kort('a', visA(S), h.an[0][1], h.an[0][2], med);
  var dx = [h.fo[2] === 'fyrkant' ? 'En cuadro' : h.fo[2] === 'verk' ? 'Tras el parapeto' : ''];
  if (S.batt && (S.batt.kand || S.batt.skjutit) && S.batt.str > 0) dx.push('+ ' + S.batt.u.namn + ' (' + S.batt.str + ')');
  if (S.fres && (S.fres.kand || S.fresIn)) dx.push('+ ' + S.fres.u.namn + (S.fres.ihop ? ' en la línea' : ' (' + S.fres.str + ')'));
  kort('d', visD(S), h.fo[0], h.fo[1], dx.filter(Boolean).join(' · '));
}
// Försvararens styrka i bilden. Har reserven gått in i linjen delas talet mellan de två grupperna.
function foStyrka(S, h) {
  var f = h.fo[0], r = S.fres;
  if (r && r.ihop && N.grupper[r.id]) { var l = Math.round(f * r.fore / Math.max(1, r.fore + r.str)); N.styrka(S.D.id, l); N.styrka(r.id, f - l); }
  else N.styrka(S.D.id, f);
}
function avstand() {
  if (!N || !N._S) return; var g = N.grupper[N._S.A.id], d = N.grupper[N._S.D.id], e = $('nb-avst'); if (!g || !d) return;
  var n = Math.max(0, Math.round((d.x - g.x - 8) / 10) * 10), t = N._S.slut || d.borta || d.flyr || g.om ? '' : n > 15 ? n + ' pasos' : 'Cuerpo a cuerpo';
  if (e._t !== t) { e._t = t; e.textContent = t; e.style.display = t ? '' : 'none'; }
}
// Texten om det som händer nu. Det som stod där nyss flyttas ner i en kort logg, som syns när ingen fråga är ställd.
var logg = [];
function sag(s) {
  var t = $('nb-text'), f = t.textContent; if (f === s) return;
  if (f) { logg.unshift(f); if (logg.length > 6) logg.pop(); }
  t.textContent = s; $('nb-logg').innerHTML = logg.map(function (x) { return '<div>' + esc(x) + '</div>'; }).join(''); botten();
}
// En rad om hur det gick till på riktigt. Den står kvar tills nästa kommer, så att den hinner läsas när frågan ställs.
function fakta(k) { if (!FAKTA[k] || sagt[k] || auto) return; sagt[k] = 1; var f = $('nb-fakta'); f.textContent = FAKTA[k]; f.classList.add('pa'); botten(); }

// ═════════ Scenen ställs upp ═════════
var XB = { 1: -150, 1.5: -104, 2: -60, 3: -22 }, NARA = -11;
function scen(S, o) {
  var G = S.G, A = S.A, D = S.D, i = 0;
  N = NB.ny($('nb-duk'), { tA: S.tA, tD: S.tD, regn: G.vader === 'regn', lugn: lugnt(), ljud: ljud, fro: (S.kolA || A).id * 31 + (S.kolD || D).id * 7 + G.tur });
  N._S = S;
  function nat(u) { return u.nat; }
  N.grupp({ id: D.id, sida: 'd', kl: D.T.kl, nat: nat(D), str: D.str, x: D.T.kl === 'art' ? 9 : 5, raket: D.T.raket, tung: D.T.tung, tand: tand(D) });
  N.grupp({ id: A.id, sida: 'a', kl: A.T.kl, nat: nat(A), str: A.str, x: -300 });
  S.valda.forEach(function (s) {
    var u = s.u;
    if (s.roll === 'eld') N.grupp({ id: u.id, sida: 'a', kl: 'art', nat: nat(u), str: u.str, x: -455 - 58 * i++, z0: -36, z1: 74, raket: u.T.raket, tung: u.T.tung, tand: tand(u), kamera: false });
    else if (s.roll === 'flank') N.grupp({ id: u.id, sida: 'a', kl: 'cav', nat: nat(u), str: u.str, x: -300 - bakom(S), z0: -58, z1: -16, roll: 'flank' });
    else if (s.roll === 'jakt') N.grupp({ id: u.id, sida: 'a', kl: 'cav', nat: nat(u), str: u.str, x: -515, z0: -58, z1: -16, roll: 'jakt', kamera: false });      // hålls tillbaka: följer med på avstånd
    else if (s.roll === 'reserv') N.grupp({ id: u.id, sida: 'a', kl: u.T.kl, nat: nat(u), str: u.str, x: -450, roll: 'reserv', kamera: false });
    else N.grupp({ id: u.id, sida: 'a', kl: u.T.kl, nat: nat(u), str: u.str, x: -362, roll: 'vag' });
  });
  if (S.kol) {      // minislaget: kolonnens egna pjäser, och det som är känt av försvararens batteri och reserv
    S.kol.eld.forEach(function (u) { N.grupp({ id: u.id, sida: 'a', kl: 'art', nat: nat(u), str: u.str, x: -455 - 58 * i++, z0: -36, z1: 74, raket: u.T.raket, tung: u.T.tung, tand: tand(u), kamera: false }); });
    if (S.fdel && S.fdel.batt && S.fdel.battKand) fbatt(S);
    if (S.fdel && S.fdel.res && S.fdel.resKand) fres(S);
    var g = S.grav || (Kol.grav(G, S.kolA, S.kolD)); if (g) N.gravNy(!!g.kand);
  }
  var us = FT.understod(G, S.kolA || A, S.kolD || D, A.q, A.r, function () { return 0.5; }, A.str);      // vilket batteri som stöttar försvararen går att veta i förväg
  if (us) { var b = FT.enhet(G, us.id); N.grupp({ id: b.id, sida: 'd', kl: 'art', nat: nat(b), str: b.str, x: S.kol ? 132 : 74, z0: -30, z1: 64, raket: b.T.raket, tung: b.T.tung, tand: tand(b), kamera: false }); }
  N.kameraNu();
}
// Försvararens eget batteri och reserv ställs upp bakom linjen. Är de okända kommer de fram först när de märks.
function fbatt(S) { var u = S.fdel.batt; if (!N.grupper[u.id]) N.grupp({ id: u.id, sida: 'd', kl: 'art', nat: u.nat, str: u.str, x: 84, z0: -30, z1: 64, raket: u.T.raket, tung: u.T.tung, tand: tand(u), kamera: false }); return N.grupper[u.id]; }
function fres(S) { var u = S.fdel.res; if (!N.grupper[u.id]) N.grupp({ id: u.id, sida: 'd', kl: u.T.kl, nat: u.nat, str: u.str, x: 46, roll: 'reserv', kamera: false }); return N.grupper[u.id]; }
function medfoljare(S) { return S.an ? S.an.slice(1) : []; }
// Flankrytteriet väntar bakom ledets närmaste ände, och bakom andra vågen om det finns en
function bakom(S) { return S.valda.some(function (s) { return s.roll === 'vag'; }) ? 126 : 64; }
function allaAnf(S) { return (S.an || []).filter(function (p) { return p.str > 0 || p === S.an[0]; }).map(function (p) { return p.id; }); }
function strI(h, id) { if (!h.an) return null; for (var i = 0; i < h.an.length; i++) if (h.an[i][0] === id) return h.an[i][1]; return null; }
function takt(ms) { var n = Math.floor(ms / 520); for (var i = 0; i < n; i++) N.vanta(i * 520).then(function () { ljud('takt'); }); }
function hovar(ms) { var n = Math.max(1, Math.floor(ms / 420)); for (var i = 0; i < n; i++) N.vanta(i * 420).then(function () { ljud('hovar'); }); }

// ═════════ En händelse i taget ═════════
var prepNr = 0;
async function visa(S, h) {
  var G = S.G, A = S.A, D = S.D, kav = S.kav, ga = N.grupper[A.id], i, med = medfoljare(S), dArt = D.T.kl === 'art';
  if (h.k === 'prep') {
    var b = enh(G, h.u), ev = h.mal ? null : S.handelser[prepNr++], gb = N.grupper[b.id], mal = h.mal && N.grupper[h.mal] ? h.mal : D.id, kvar = h.mal ? h.efter : ev ? ev.dEfter : D.str;
    sag(b.T.raket ? b.namn + ': apuntan los caballetes de los cohetes.' : b.namn + ' se prepara para abrir fuego.'); fakta(b.T.raket ? 'raket' : tand(b));
    await N.kameraPa([b.id], 700);
    await N.kanon(b.id, { mot: N.grupper[mal].x, typ: S.tD.works ? 'granat' : 'kula' });
    await N.kameraPa([mal], 600); await N.vanta(350);
    N.styrka(mal, kvar); N.siffra(mal, h.f);
    sag((mal !== D.id ? 'El fuego cae sobre su batería. ' : '') + (h.dod ? 'Bastó el fuego. La unidad se deshizo.' : h.f ? 'El fuego acierta. Pierden ' + h.f + (h.s ? ', y ' + h.s + ' al suelo.' : '.') : h.s ? 'No cae nadie, pero ' + h.s + ' cuerpo a tierra.' : 'Los tiros pasan altos y de largo.'));
    if (mal === D.id) kort('d', visD(S), kvar, 60, '');
    await N.vanta(1000);
  } else if (h.k === 'tom') { sag('No queda nadie a quien atacar.'); await N.vanta(900); }
  else if (h.k === 'stodeld') {
    var sb = FT.enhet(G, h.u); sag('Una batería a su lado nos toma bajo su fuego.'); N.grupper[sb.id].kamera = true;
    await N.vanta(500); await N.kanon(sb.id, { mot: ga.x, typ: 'kula', fort: true }); await N.vanta(250);
    N.styrka(A.id, strI(h, A.id)); N.siffra(A.id, h.f, '#ff8a7a'); N.grupper[sb.id].kamera = false; await N.vanta(600);
  } else if (h.k === 'seg') { sag('Se han atrincherado y guardan el fuego.'); fakta('vall'); await N.vanta(900); }
  else if (h.k === 'fram') {
    var x = h.till === 3 ? XB[3] : XB[h.till], tempo = h.tempo, d0 = Math.abs(x - ga.x), ms;
    if (tempo === 'takt') { ms = d0 * 17; sag(S.tA.bog && ga.x < -200 ? 'El agua llega a las rodillas. Aquí nadie puede correr.' : h.till === 1 ? 'El tambor marca el paso. La línea avanza con el fusil al hombro.' : h.till === 2 ? 'Faltan ciento cincuenta pasos. Siguen adelante sin disparar.' : h.till === 3 ? 'Veinte pasos. Se les ve el blanco de los ojos.' : 'La línea avanza.'); takt(ms); }
    else if (tempo === 'sprang') { ms = d0 * 9; x = NARA - 9; N.skrik(A.id, rop(A, 'baj')); sag('Calan bayonetas. ¡A paso de carga!'); fakta('bajonett'); ljud('signal'); }
    else if (tempo === 'trav') { ms = d0 * 10; sag(h.till === 1 ? 'Al paso y luego al trote. Las lanzas van derechas hacia arriba.' : 'Trote corto. ¡Sujétenlos!'); fakta('lans'); hovar(ms); }
    else if (tempo === 'flank') { ms = 3000; sag('Los escuadrones se abren en un rodeo amplio.'); hovar(ms); N.sidleds(A.id, -46, ms); }
    else { ms = d0 * 6.5; x = NARA - 12; N.skrik(A.id, rop(A, 'chock')); sag('Lanzas en ristre. ¡Al galope!'); ljud('signal'); hovar(ms); if (S.flankad) N.sidleds(A.id, 30, ms); }
    med.forEach(function (p) {
      if (p.str <= 0) return;
      if (ute(p)) { N.flytta(p.id, Math.min(-60, x) - (p.roll === 'jakt' ? 215 : 150), ms, p.kl === 'cav' ? 'trav' : 'takt'); return; }      // det som hålls tillbaka följer efter på avstånd
      if (p.roll === 'flank') {
        var gp = N.grupper[p.id]; if (h.till >= 2 && !gp.ute) { gp.ute = true; N.sidleds(p.id, -66, ms * 0.85); }      // ut mot flygeln när det drar ihop sig
        N.flytta(p.id, h.till === 3 ? -72 : h.till === 2 ? x - 26 : x - bakom(S), ms, 'trav'); hovar(ms);
      }
      else N.flytta(p.id, h.till === 3 ? (p.kl === 'cav' ? NARA - 14 : NARA - 16) : x - 54, ms * (h.till === 3 ? 1.15 : 1), h.till === 3 ? (p.kl === 'cav' ? 'galopp' : 'sprang') : (p.kl === 'cav' ? 'trav' : 'takt'));
    });
    await N.flytta(A.id, x, ms, tempo === 'flank' ? 'trav' : tempo);
  } else if (h.k === 'eld' && h.vem === 'd') {
    var mx = ga.x, egetBatt = h.av != null;
    if (egetBatt) { var gbt = fbatt(S); gbt.kamera = true; dArt = true; fakta(h.slag === 'kartesch' ? 'kartesch' : tand(S.batt.u)); sag(h.slag === 'kartesch' ? '¡Metralla de su batería!' : 'Su batería abre fuego.'); await N.kanon(h.av, { mot: mx, typ: h.slag, fort: true }); await N.vanta(200); gbt.kamera = false; }
    else if (dArt) { fakta(h.slag === 'kartesch' ? 'kartesch' : tand(D)); sag(h.slag === 'kartesch' ? '¡Metralla! Las balas barren el campo delante de los cañones.' : 'Sus cañones abren fuego.'); await N.kanon(D.id, { mot: mx, typ: h.slag, fort: true }); await N.vanta(200); }
    else if (D.T.kl === 'cav') { await N.salva(D.id, { spridd: true, andel: 0.3 }); }
    else { N.skrik(D.id, rop(D, 'eld')); await N.salva(D.id, { spridd: h.slag === 'spridd', klick: h.klick, andel: h.slag === 'spridd' ? 0.5 : 1 }); if (h.klick) fakta('regn'); else fakta(Dr.gevar(D)); }
    h.traff.forEach(function (t) { N.styrka(t.id, strI(h, t.id)); N.siffra(t.id, t.f, '#ff8a7a'); });
    if (!dArt) sag(h.f ? (h.slag === 'spridd' ? 'Tiros sueltos desde su línea. Perdemos ' + h.f + '.' : 'Su línea desaparece en el humo de la pólvora. Perdemos ' + h.f + '.') : 'Su fuego nos pasa por encima de la cabeza.');
    else if (h.f) sag((h.slag === 'kartesch' ? '¡Metralla! ' : '') + 'Perdemos ' + h.f + '.');
    await N.vanta(700);
  } else if (h.k === 'eld' && h.vem === 'a') {
    N.skrik(A.id, rop(A, 'eld')); var lof = [];
    h.delar.forEach(function (id) { lof.push(N.salva(id, { spridd: h.slag === 'spridd', klick: h.klick, andel: h.slag === 'spridd' ? 0.55 : 1 })); });
    await Promise.all(lof);
    foStyrka(S, h); N.siffra(D.id, h.f);
    sag((stannat ? 'La línea se detuvo sin orden y empezó a disparar. ' : h.slag === 'spridd' ? 'El fuego sale desparejo. ' : h.band === 3 ? 'Descarga a veinte pasos, en plena cara. ' : h.band === 1 ? 'Descarga a ciento cincuenta pasos. ' : 'Descarga a sesenta pasos. ') + (h.f ? 'Pierden ' + h.f + '.' : 'No cae nadie.'));
    if (h.klick) fakta('regn'); else if (!sagt.ladda) fakta('ladda'); else fakta(h.band === 1 ? Dr.gevar(A) : 'rok');
    stannat = false; await N.vanta(750);
  } else if (h.k === 'stall') { stannat = true; sag('La línea se detiene sin orden y empieza a disparar.'); await N.vanta(700); }
  else if (h.k === 'fyrkant') { N.skrik(D.id, rop(D, 'fyr')); sag('Forman cuadro: bayonetas hacia todos lados.'); fakta('fyrkant'); await N.fyrkant(D.id); await N.vanta(300); }
  else if (h.k === 'motchock') { sag('Su caballería no espera. Se nos viene encima al galope.'); hovar(900); N.grupper[D.id].kamera = true; await N.flytta(D.id, ga.x + 30, 1000, 'galopp'); }
  else if (h.k === 'vander') { sag('Alcanzan a cambiar de frente. Ya no hay flanco, y los caballos están sin aliento.'); await N.vanta(1000); }
  else if (h.k === 'flank' && h.reserv) {      // deras reserv stod orörd och tar emot den som kommer runt
    var grs = fres(S); grs.kamera = true;
    sag(h.huvud ? 'Su reserva se vuelve contra nosotros. El flanco está cerrado.' : 'Su reserva se vuelve contra la caballería. El flanco está cerrado.');
    if (!h.huvud) { hovar(700); await N.flytta(h.id, -44, 800, 'trav'); } else await N.vanta(500);
    N.styrka(h.id, strI(h, h.id)); if (h.fa) N.siffra(h.id, h.fa, '#ff8a7a'); if (h.fr) { N.styrka(h.reserv, S.fres.str); N.siffra(h.reserv, h.fr); }
    await N.vanta(800); grs.kamera = false;
  } else if (h.k === 'flank') {
    if (h.huvud) { sag('Las lanzas les entran por el costado.'); await N.vanta(300); }
    else if (h.traff) { sag('La caballería les cae sobre el flanco.'); hovar(800); N.skrik(h.id, rop(A, 'chock')); N.sidleds(h.id, 40, 900); await N.flytta(h.id, 5, 900, 'galopp'); N.strid([h.id], true); }
    else { sag(h.fo && h.fo[2] === 'fyrkant' ? 'El cuadro mantiene lejos a los caballos. La caballería pasa de largo.' : 'Ahí los caballos no los alcanzan.'); hovar(700); await N.flytta(h.id, -44, 800, 'trav'); }
  } else if (h.k === 'viker') {
    if (h.vem === 'd') {
      if (h.fd) { foStyrka(S, h); N.siffra(D.id, h.fd); } N.strid(allaAnf(S), false); fakta('bajonett');
      if (!S.instangd) { sag('No esperan las bayonetas. La línea se deshace.'); await N.fly(D.id, 1700); }
      else await instangd(S, 'No esperan las bayonetas. ');
    }
    else { sag('El ataque se frena. La línea se retira en desorden.'); await Promise.all(allaAnf(S).map(function (id) { return N.ater(id, 70, 1500); })); }
  } else if (h.k === 'hand') {
    var ids = allaAnf(S).filter(function (id) { var p = delI(S, id); return p && !p.utanfor && !ute(p); });
    ids.forEach(function (id) { var g = N.grupper[id]; if (g && g.x < NARA - 4 && !S.motchock) N.flytta(id, NARA + (g.kl === 'cav' ? -4 : 0), 380, g.kl === 'cav' ? 'galopp' : 'sprang'); });
    await N.vanta(400); N.strid(ids.concat([D.id]), true);
    sag(kav && D.T.kl === 'cav' ? 'Sable contra sable. Jinetes y caballos revueltos.' : kav || D.T.kl === 'cav' ? 'Sable contra bayoneta. Caballos y hombres revueltos.' : 'Cuerpo a cuerpo, a bayoneta y culata.');
    await N.vanta(h.hart ? 1900 : 1100);
    S.an.forEach(function (p) { var s = strI(h, p.id); if (s != null) N.styrka(p.id, s); }); foStyrka(S, h);
    if (h.fa) N.siffra(A.id, h.fa, '#ff8a7a'); if (h.fd) N.siffra(D.id, h.fd);
    if (h.vantar) {      // minislaget: ingen har gett sig än, och något hålls tillbaka. Striden står kvar i bilden medan frågan ställs.
      sag((h.tappar ? 'La línea retrocede, paso a paso. ' : 'Está en la balanza. ') + 'Hasta ahora perdimos ' + h.fa + ', ellos ' + h.fd + '.');
      await N.vanta(900); kortFran(S, h); return;
    }
    await N.vanta(700); N.strid(ids.concat([D.id]), false);
    if (h.utfall === 'a') { var gv = (h.hart ? 'La cosa está pareja, pero al final ceden. ' : 'Ceden. ') + 'Perdemos ' + h.fa + ', ellos ' + h.fd + '.'; if (h.fo[0] > 0 && S.instangd) await instangd(S, gv + ' '); else { sag(gv); if (h.fo[0] > 0) await N.fly(D.id, 1700); } }
    else { sag((h.hart ? 'La cosa está pareja, pero aguantan. ' : 'Aguantan. ') + 'Nos rechazan y perdemos ' + h.fa + '.'); await Promise.all(ids.map(function (id) { return N.ater(id, 70, 1500); })); }
  } else if (h.k === 'ater') {
    if (h.hand) { N.strid(allaAnf(S).concat([D.id]), false); sag('La línea sale del cuerpo a cuerpo, y lo que se retuvo la cubre.' + (h.fa ? ' Perdemos ' + h.fa + ' más.' : '')); if (h.fa) { N.styrka(A.id, strI(h, A.id)); N.siffra(A.id, h.fa, '#ff8a7a'); } }
    else sag(h.tackt ? 'Media vuelta. La línea se retira, y lo que se retuvo la cubre.' : 'Media vuelta. La línea se retira en orden.');
    await Promise.all(allaAnf(S).map(function (id) { return N.ater(id, 80, 1500); }));
  }
  else await visaKol(S, h);
  kortFran(S, h);
}
// Det som bara finns i minislaget: krisen, reserverna, graven och förföljelsen
async function visaKol(S, h) {
  var A = S.A, D = S.D, ga = N.grupper[A.id], p, g;
  if (h.k === 'kris') { sag(h.hand ? (h.tappar ? A.namn + ' está por ceder. Ahora o nunca.' : 'Nadie cede. Lo que entre ahora decide.') : A.namn + ' vacila. La línea no aguanta mucho más.'); fakta('reserv'); await N.vanta(h.hand ? 500 : 800); }
  else if (h.k === 'reserv') {      // vi sätter in det som har hållits tillbaka
    p = delI(S, h.id); g = N.grupper[h.id]; if (!p || !g) return; g.kamera = true; g.roll = h.roll;
    if (h.hand) {      // rakt in i handgemänget
      sag(h.roll === 'flank' ? p.u.namn + ' les cae por el costado.' : p.u.namn + ' entra en el cuerpo a cuerpo.'); if (p.kl === 'cav') { hovar(900); N.skrik(h.id, rop(A, 'chock')); if (h.roll === 'flank') N.sidleds(h.id, 30, 900); } else N.skrik(h.id, rop(A, 'baj'));
      await N.flytta(h.id, NARA - (p.kl === 'cav' ? 6 : 8), 950, p.kl === 'cav' ? 'galopp' : 'sprang'); N.strid([h.id], true);
    }
    else if (h.roll === 'flank') { sag(p.u.namn + ' recibe la orden: al flanco.'); hovar(900); await N.flytta(h.id, ga.x - 40, 900, 'trav'); }
    else { sag(p.u.namn + ' avanza.' + (h.kris ? ' Las filas se completan, y vuelve el ánimo.' : '')); if (p.kl === 'cav') hovar(1000); else takt(1000); await N.flytta(h.id, ga.x - 54, 1000, p.kl === 'cav' ? 'trav' : 'takt'); }
  } else if (h.k === 'freserv') {      // deras reserv går in
    g = fres(S); g.kamera = true;
    if (h.kav) {
      sag(h.mott ? 'Su caballería irrumpe, pero la nuestra le sale al encuentro.' : 'Su caballería irrumpe del humo, derecho hacia nosotros.'); hovar(1000);
      await N.flytta(h.id, ga.x + 30, 1000, 'galopp'); N.strid([h.id, h.mott || A.id], true); await N.vanta(800);
      if (h.mott) { N.styrka(h.mott, strI(h, h.mott)); N.siffra(h.mott, h.fa, '#ff8a7a'); N.styrka(h.id, S.fres.str); N.siffra(h.id, h.fr); }
      else if (h.f) { N.styrka(A.id, strI(h, A.id)); N.siffra(A.id, h.f, '#ff8a7a'); sag('El contraataque nos cuesta ' + h.f + '.'); }
      N.strid([h.id, h.mott || A.id], false); await N.ater(h.id, 70, 900); g.kamera = false;
    } else { sag(h.vacklar ? 'La línea vacila, y su reserva avanza a tapar los huecos.' : 'Su reserva entra en el cuerpo a cuerpo.'); takt(900); await N.flytta(h.id, 15, 950, 'takt'); foStyrka(S, h); }
  } else if (h.k === 'grav') {
    p = delI(S, h.id); N.gravFram(450); fakta('grav');
    if (h.fot) { sag(h.overraskad ? '¡Un foso en el pasto alto! La línea tiene que bajar y volver a subir, delante de los fusiles.' : 'El foso. Abajo, y arriba por el otro lado.'); await N.vanta(1000); }
    else if (h.hopp) {
      sag('¡El foso! Los caballos lo pasan de un salto.' + (h.forsta ? ' Con eso no contaban.' : '')); fakta('hinder'); hovar(800); N.skrik(h.id, rop(A, 'chock'));
      if (N.grupper[h.id].x > -23) await N.flytta(h.id, -30, 250, 'galopp');
      N.hopp(h.id, true); await N.flytta(h.id, -6, 750, 'galopp'); N.hopp(h.id, false);
      if (h.f) { N.styrka(h.id, strI(h, h.id)); N.siffra(h.id, h.f, '#ff8a7a'); sag('Algunos caen en el foso. Perdemos ' + h.f + '.'); await N.vanta(600); }
    } else { sag(h.overraskad ? '¡Un foso en el pasto alto! Los caballos se clavan en el borde.' : 'El foso detiene a los caballos, como sabíamos.'); hovar(500); await N.flytta(h.id, -25, 600, 'galopp'); await N.vanta(500); }
  } else if (h.k === 'jakt' && h.vem === 'a') {
    g = N.grupper[h.id]; if (g) { g.kamera = true; fakta('forfolj'); sag('La caballería sale tras ellos.'); hovar(1300); N.skrik(h.id, rop(A, 'chock')); await N.flytta(h.id, 70, 1400, 'galopp'); }
    N.siffra(D.id, h.f); if (h.fa) { N.styrka(h.id, strI(h, h.id)); N.siffra(h.id, h.fa, '#ff8a7a'); }
    sag((h.f ? 'La persecución les cuesta ' + h.f + ' más.' : 'Logran escapar.') + (h.kanoner ? ' Las piezas que no alcanzaron a irse son nuestras.' : '') + (h.fa ? ' Pero los jinetes fueron demasiado lejos, y perdemos ' + h.fa + '.' : ''));
    await N.vanta(1100);
  } else if (h.k === 'jakt') {
    g = fres(S); g.kamera = true; sag('Su caballería sale tras nosotros.'); hovar(1100); await N.flytta(h.id, ga.x + 26, 1100, 'galopp');
    S.an.forEach(function (q) { var s = strI(h, q.id); if (s != null) N.styrka(q.id, s); }); N.siffra(A.id, h.f, '#ff8a7a'); sag('Su caballería sale tras nosotros. Perdemos ' + h.f + ' más.'); await N.vanta(1000);
  } else if (h.k === 'tacker') { p = delI(S, h.id); sag((p ? p.u.namn : 'Reserva') + ' cubre la retirada. Su caballería se mantiene lejos.'); await N.vanta(1000); }
  else if (h.k === 'ordna') { sag('Se ordenan las filas. Nadie los persigue.'); await N.vanta(600); }
}

// Försvararen viker men har ingen ruta att dra sig till: förbandet ger sig. (De sega förbanden står kvar och slåss.)
async function instangd(S, fore) {
  var seg = S.D.T.tenaz && S.D.T.mov > 0, fast = (S.kolD || S.D).T.mov === 0;
  sag(fore + (seg ? 'Pero no tienen adónde ir, y se quedan en su lugar.' : fast ? 'Los cañones no se mueven. Los sirvientes rinden las armas.' : 'Pero tienen cortada la retirada. Rinden las armas.'));
  if (!seg) { N.gersig(S.D.id); allaAnf(S).forEach(function (id) { var g = N.grupper[id]; if (g && g.x > -40 && g.x < 0) N.ater(id, 20, 900); }); }      // anfallarna tar ett steg tillbaka, så att de som ger sig syns
  await N.vanta(1900);
}

// ═════════ Frågan ═════════
function fraga(S) {
  var v = Dr.val(S), box = $('nb-val'), kris = S.lage === 'kris', hall = Dr.hallna(S); if (!v.length) return Promise.resolve(null);
  if (auto) return Promise.resolve(kris ? 'reserv' : Dr.POL.standard(S, v));
  var h = '';
  if (kris && hall.length) {      // i krisen: allt som hålls tillbaka på en gång, eller en del i taget
    v = ['ater'];
    if (hall.length > 1) { var ua = Dr.utsikt(S, 'reserv', 30); h += '<button data-id="reserv" class="rod"><b>Meter todo lo retenido</b><small>' + esc(hall.map(function (x) { return delI(S, x.id).u.namn; }).join(' y ')) + '</small>' + utsikt(ua) + '</button>'; }
  }
  hall.forEach(function (x) {      // minislaget: det som hålls tillbaka kan sättas in nu
    var p = delI(S, x.id), u = Dr.utsikt(S, 'in:' + x.id, 30);
    h += '<button data-id="in:' + x.id + '"' + (kris ? '' : ' class="in"') + '><b>' + esc(x.roll === 'flank' ? p.u.namn + ' al flanco ahora' : 'Al combate: ' + p.u.namn) + ' (' + p.str + ')</b>' + (kris ? '<small>' + esc(x.roll === 'flank' ? 'Por el costado' : 'Filas frescas al combate') + '</small>' : '') + utsikt(u) + '</button>';
  });
  v.forEach(function (id) {
    var n = id === 'fram' ? (S.band === 1 ? 'fram1' : 'fram2') : id === 'ater' && S.kav ? 'om' : id, o = ORDER[n], rad = o[1], vikt = false, u = Dr.utsikt(S, id, 36);
    if (id === 'ater' && hall.length) rad = 'Lo retenido cubre la retirada';
    if (id === 'fram') { rad = Math.round(Dr.hall(S, S.band === 1 ? 1 : 2) * 100) + ' % de que aguanten sin disparar'; vikt = true; }
    else if (id === 'flank') { rad = Math.round(Dr.flankchans(S) * 100) + ' % de llegar a rodearlos'; vikt = true; }
    else if (id === 'eld' && Dr.gevar(S.A) !== 'minie') rad = 'El ánima lisa acierta poco a esta distancia';
    else if (id === 'chock' && S.fo.form === 'fyrkant') { rad = u.viker < 0.4 ? 'Contra un cuadro: casi sin esperanza' : 'Están en cuadro, pero tambalean'; vikt = true; }
    var ut = id === 'ater' ? '' : utsikt(u);
    h += '<button data-id="' + id + '" class="' + (id === 'ater' ? 'gra' : id === 'storm' || id === 'bajonett' || id === 'chock' ? 'rod' : '') + '"><b>' + esc(o[0]) + '</b><small' + (vikt ? ' class="vikt"' : '') + '>' + esc(rad) + '</small>' + ut + '</button>';
  });
  box.innerHTML = h; botten();
  return new Promise(function (ok) { valOk = function (id) { box.innerHTML = ''; botten(); ok(id || (kris ? 'reserv' : Dr.POL.standard(S, v))); }; });
}
// Efter striden: ska rytteriet som har hållits tillbaka sätta efter dem?
function fragaEfter(S) {
  var v = Dr.efterVal(S), box = $('nb-val'); if (!v.length) return Promise.resolve(null);
  if (auto) return Promise.resolve('forfolj');
  var u = Dr.utsikt(S, 'forfolj', 40), risk = Math.round((S.jaktRisk || 0) * 100);
  box.innerHTML = '<button data-id="forfolj" class="rod"><b>' + esc(ORDER.forfolj[0]) + '</b><small class="vikt">' + (risk ? risk + ' % de riesgo de que vayan demasiado lejos' : esc(ORDER.forfolj[1])) + '</small><em>Pierden ' + spannText(u.d) + ' till</em></button>' +
    '<button data-id="ordna" class="gra"><b>' + esc(ORDER.ordna[0]) + '</b><small>' + esc(ORDER.ordna[1]) + '</small></button>';
  botten();
  return new Promise(function (ok) { valOk = function (id) { box.innerHTML = ''; botten(); ok(id || 'ordna'); }; });
}
function slutord(S) {
  var s = S.slut, h = S.an ? S.an[0] : null, a = 0; if (S.an) S.an.forEach(function (p) { a += p.F; });
  if (s.tom) return 'El apoyo hizo el trabajo. Nadie tuvo que avanzar.';
  var kvar = S.kol && S.batt && !S.batt.F && s.retratt && s.kontakt ? Math.ceil(S.batt.str * Kol.K.overKanon) : 0;      // pjäser som blir stående när linjen bryts i handgemänget
  var de = S.fo.F + (S.fres ? S.fres.F : 0) + (S.batt ? S.batt.F : 0) + (S.kol ? S.kol.prepF || 0 : 0) + kvar;
  var t = 'Perdimos ' + a + ', ellos ' + de + '. ';
  if (s.utplanad && S.kol && ((S.fres && !S.fres.ihop && S.fres.str > 0) || (S.batt && S.batt.str > 0))) t += 'La línea está deshecha. El resto se retira.';
  else if (s.utplanad) t += 'La unidad se deshizo.'; else if (s.gerSig) t += (S.kolD || S.D).T.mov === 0 ? 'La batería está tomada.' : 'Estaban cercados y se rindieron.'; else if (s.instangd) t += 'Estaban cercados y siguen en su lugar.'; else if (s.retratt) t += 'Abandonan la posición.'; else if (s.avbrot) t += 'El ataque se suspendió.'; else t += 'La posición aguantó.';
  if (kvar) t += ' Las piezas que no alcanzaron a irse son nuestras.';
  if (h && h.kl === 'inf' && !h.skjutit) t += ' No se gastó ni un tiro.';
  return t;
}

// ═════════ Hela anfallet ═════════
NU.oppen = function () { return oppen; };
NU.spela = async function (G, A, D, stod, o) {
  o = o || {}; bygg(); auto = !!o.auto || TEST; fartFn = o.fart || null; sagt = {}; prepNr = 0; valOk = null; stannat = false; haller = false;
  var S = o.kol && Kol ? Kol.ny(G, A, D, o.kol, {}) : Dr.ny(G, A, D, { stod: stod || [] }), ut, i;
  el.style.display = 'block'; oppen = true; logg = []; $('nb-text').textContent = ''; $('nb-logg').innerHTML = ''; $('nb-val').innerHTML = ''; $('nb-fakta').classList.remove('pa'); $('nb-fakta').textContent = ''; $('nb-hoger').style.display = '';
  $('nb-ka')._str = null; $('nb-kd')._str = null;
  scen(S, o); storlek(); N.kameraNu();
  kort('a', visA(S), S.A.str, 70, S.valda.filter(function (s) { return s.roll !== 'eld'; }).map(function (s) { return '+ ' + s.u.namn + (s.roll === 'reserv' ? ' en reserva' : s.roll === 'jakt' ? ' retenida' : ''); }).join(' · ')); kort('d', visD(S), S.D.str, 70, '');
  sag(A.namn + ' contra ' + D.namn + '.'); if (S.kol) fakta('kolonn');
  sist = 0; bildN = 0; bildT = 0; cancelAnimationFrame(raf); if (!N.lugn) raf = requestAnimationFrame(slinga); else { N.steg(0.01); N.rita(); }
  try {
    await N.vanta(700);
    ut = S.kol ? Kol.forbered(S) : Dr.forbered(S); for (i = 0; i < ut.length; i++) await visa(S, ut[i]);
    if (ut.length) { N.kameraAuto(); await N.vanta(300); }
    ut = Dr.oppna(S); for (i = 0; i < ut.length; i++) await visa(S, ut[i]);
    var varv = 0;
    while (!S.slut && varv++ < 20) {
      if (N.lugn) { N.steg(0.05); N.kameraNu(); N.rita(); avstand(); }
      var id = await fraga(S); if (!id) break;
      if (N.lugn) N.text.length = 0;
      ut = Dr.gor(S, id); for (i = 0; i < ut.length; i++) await visa(S, ut[i]);
    }
    if (!S.slut) Dr.auto(S, 'standard');
    else if (Dr.efterVal(S).length) {      // minislaget: förföljelsen
      if (N.lugn) { N.steg(0.05); N.kameraNu(); N.rita(); }
      var ef = await fragaEfter(S); ut = Dr.efter(S, ef || 'ordna'); for (i = 0; i < ut.length; i++) await visa(S, ut[i]);
    }
    sag(slutord(S)); $('nb-hoger').style.display = 'none';
    if (N.lugn) { N.steg(0.6); N.kameraNu(); N.rita(); }
    if (!TEST && !o.direkt) {
      $('nb-val').innerHTML = '<button data-id="klar" class="gron"><b>' + (o.knapp || 'Volver al mapa ›') + '</b></button>'; botten();
      await new Promise(function (ok) { valOk = function () { ok(); }; });
    }
  } catch (fel) { if (window.console) console.error('primer plano', fel); if (!S.slut) { if (!S.an) Dr.oppna(S); Dr.auto(S, 'standard'); } }
  var hand = S.kol ? Kol.verkstall(S) : Dr.verkstall(S);
  oppen = false; cancelAnimationFrame(raf); el.style.display = 'none'; $('nb-val').innerHTML = ''; valOk = null; NU._senast = S;
  return hand;
};

// ═════════ Provbänken ═════════
var BANK = { a: 'inf_py', d: 'inf_br', t: '.', v: 'torrt', s: {}, ent: 1 };
var B_A = ['inf_py', 'cav_py'], B_D = ['inf_br', 'inf_ar', 'inf_uy', 'cav_br', 'art_br'], B_T = ['.', 'p', 'l', 't', 'f', 'c', 'e', 'v', 'm'];
var B_S = [['art', 'Batería de campaña'], ['raket', 'Cohetes Congreve'], ['vag', 'Infantería como segunda línea'], ['flank', 'Caballería contra el flanco'], ['fiende', 'El enemigo tiene una batería al lado']];
function typnamn(k) { return [k, FT.TYP[k].namn + ' · ' + FT.NAT[FT.TYP[k].nat].namn]; }
NU.bank = function (klar) {
  bygg(); var b = $('nb-bank'); if (!b) { b = document.createElement('div'); b.id = 'nb-bank'; document.body.appendChild(b); }
  function rad(namn, lista, nyckel, flera) { return '<h3>' + namn + '</h3><div class="rad">' + lista.map(function (x) { var pa = flera ? BANK.s[x[0]] : BANK[nyckel] === x[0]; return '<button data-n="' + nyckel + '" data-v="' + x[0] + '"' + (pa ? ' class="vald"' : '') + '>' + esc(x[1]) + '</button>'; }).join('') + '</div>'; }
  function rita(res) {
    b.innerHTML = '<div class="inne"><h2>Primer plano: banco de pruebas</h2><p>Aquí puedes ver un choque sin jugar una batalla entera. Elige quién ataca, quién se defiende, dónde están y qué apoyo los acompaña.</p>' +
      (res ? '<p class="res">' + esc(res) + '</p>' : '') + rad('Atacas con', B_A.map(typnamn), 'a') + rad('Atacas a', B_D.map(typnamn), 'd') + rad('El defensor está en', B_T.map(function (k) { return [k, FT.TERR[k].namn]; }), 't') + rad('Tiempo', [['torrt', 'Tiempo seco'], ['regn', 'Lluvia']], 'v') + rad('Los que acompañan', B_S, 's', true) +
      '<div class="rad" style="margin-top:18px"><button data-n="start" class="vald" style="font-size:16px;padding:11px 20px">Al ataque ›</button><button data-n="ut">Volver</button></div></div>';
  }
  b.onclick = function (e) {
    var k = e.target.closest('button'); if (!k) return; var n = k.dataset.n, v = k.dataset.v;
    if (n === 's') { BANK.s[v] = !BANK.s[v]; rita(); } else if (n === 'start') kor(); else if (n === 'ut') { b.style.display = 'none'; if (klar) klar(); } else { BANK[n] = v; rita(); }
  };
  async function kor() {
    if (FT.Ljud) FT.Ljud.vack();
    var kar = ['.........', '.........', '.........', '.........', '.........'].map(function (r) { return r.split(''); }); kar[2][5] = BANK.t; if (BANK.t === 't' || BANK.t === 'f') { kar[1][5] = BANK.t; kar[3][5] = BANK.t; }
    var enh = [[BANK.a, BANK.a === 'cav_py' ? 'Regimiento 21' : 'Batallón 40', 4, 2, {}], [BANK.d, BANK.d.indexOf('art') === 0 ? 'La Hitte' : BANK.d === 'cav_br' ? 'Cavalaria' : BANK.d === 'inf_ar' ? '1º de Línea' : BANK.d === 'inf_uy' ? 'Florida' : '7º Voluntários', 5, 2, { grav: 1 }]];
    if (BANK.s.art) enh.push(['art_py', 'Batería Bruguez', 3, 1, {}]); if (BANK.s.raket) enh.push(['coh_py', 'Cohetes Congreve', 3, 3, {}]);
    if (BANK.s.vag) enh.push(['inf_py', 'Batallón 7', 4, 3, {}]); if (BANK.s.flank) enh.push(['cav_py', 'Regimiento 13', 5, 1, {}]);
    if (BANK.s.fiende) enh.push(['art_br', 'Mallet', 6, 2, {}]);
    var sc = { id: 'bank', namn: 'El banco de pruebas', karta: kar.map(function (r) { return r.join(''); }), enheter: enh, mal: [], turer: 3, seger: { typ: 'ta', lysande: 1, seger: 2, slut: [[0, 'nederlag']] }, vader: BANK.v === 'regn' ? { 1: 'regn' } : null, prestige: { py: 0, al: 0 } };
    var G = FT.nytt(sc, { spelare: 'py', niva: 1 }); G.enh.forEach(function (u) { u.synlig = true; });
    var A = G.enh[0], D = G.enh[1], stod = Dr.stodMojliga(G, A, D);
    b.style.display = 'none';
    var hand = await NU.spela(G, A, D, stod, { knapp: 'Al banco de pruebas ›', fart: null });
    var sista = hand[hand.length - 1], S = NU._senast;
    b.style.display = ''; rita(S && S.slut ? slutord(S) : '');
  }
  b.style.display = ''; rita();
};
})();
