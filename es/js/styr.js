/* Styrningen: det som är lika i hela spelet (STYR). Laddas först på varje sida.

   Språket:  pilarna går eller styr, och W A S D är alltid samma sak som pilarna. Vänster musknapp gör det, höger gör det andra
             eller det försiktiga. Mellanslag är vänster knapp. Enter trycker på den gröna knappen när en ruta är framme och
             avslutar aldrig något. Escape är paus. Reglerna och tabellen står i docs/KONTROLLERNA.md.

   Det här sköts för alla moment:
   - sättet spelaren styr på just nu (finger, mus eller handkontroll) → STYR.sort, STYR.text({ finger, mus }), och klasserna
     styr-finger, styr-mus, styr-pad på <html>, så att stilmallen kan visa rätt tangenter
   - ett tryck i takt som råkar träffa en ny knapp på samma ställe räknas inte (Vidare, Vidare → ett svar man inte menade)
   - en knapp man klickat på med musen behåller inte tangentbordet, så att mellanslag inte trycker på den igen
   - höger musknapp öppnar inte webbläsarens meny
   - Escape öppnar pausrutan på de skärmar som har anmält sig med STYR.skarm(id, { … })
   - inställningarna: känslighet, skakigt läge, vänsterhänt, blicken upp och ner, vibration (STYR.val, sparas som paraguay_styrning) */
(function () {
'use strict';
var S = window.STYR = {}, rot = document.documentElement, NYCKEL = 'paraguay_styrning', TEST = /[?&]test=1/.test(location.search);
function klam(v, a, b) { return v < a ? a : v > b ? b : v; }

// Handkontrollen har en egen fil. Den hämtas först när någon kopplar in en (js/styr_kontroll.js).
var BAS = ((document.currentScript && document.currentScript.src) || 'js/styr.js').replace(/styr\.js.*$/, '');
addEventListener('gamepadconnected', function () { if (S.kontroll || document.getElementById('styr-kontroll-fil')) return; var s = document.createElement('script'); s.id = 'styr-kontroll-fil'; s.src = BAS + 'styr_kontroll.js'; document.head.appendChild(s); });

// ═════════ Inställningarna ═════════
S.val = { titta: 1, sikta: 1, skakigt: false, vanster: false, omvand: false, vibration: true, plan: false };
try { var sp = TEST ? null : JSON.parse(localStorage.getItem(NYCKEL)); if (sp) for (var k0 in S.val) if (typeof sp[k0] === typeof S.val[k0]) S.val[k0] = sp[k0]; } catch (e) {}
S.val.titta = klam(S.val.titta, 0.5, 2); S.val.sikta = klam(S.val.sikta, 0.5, 2);
function spara() { rot.classList.toggle('styr-vanster', S.val.vanster); rot.classList.toggle('styr-skakigt', S.val.skakigt); if (!TEST) try { localStorage.setItem(NYCKEL, JSON.stringify(S.val)); } catch (e) {} if (S.bytt) S.bytt(); }
S.satt = function (k, v) { S.val[k] = v; spara(); };

// ═════════ Vad styr spelaren med? ═════════
S.sort = null; S.wasd = false;
function satt(n) { if (S.sort === n) return; S.sort = n; ['finger', 'mus', 'pad'].forEach(function (x) { rot.classList.toggle('styr-' + x, x === n); }); lyss.forEach(function (f) { f(n); }); }
var lyss = []; S.narBytt = function (f) { lyss.push(f); };
S.sattSort = satt;
S.finger = function () { return S.sort === 'finger'; };
// Rätt text för sättet: STYR.text({ finger: '…', mus: '…', pad: '…' })
S.text = function (o) { return o[S.sort] || o.mus || o.finger; };
// En liten mus med rätt knapp tänd. Syns bara när man spelar med mus: v = vänster, h = höger, d = dra, r = hjulet.
S.ikon = function (k) { return '<svg class="styr-mus-ikon styr-tangent" viewBox="0 0 20 26" aria-hidden="true"><rect x="1.5" y="1.5" width="17" height="23" rx="8.5" fill="#241c12" stroke="#d8c08a" stroke-width="1.6"/>' + (k === 'v' ? '<path d="M9.4 2.3v9H2.3v-1.4A7.6 7.6 0 0 1 9.4 2.3z" fill="#ffd76a"/>' : k === 'h' ? '<path d="M10.6 2.3v9h7.1v-1.4a7.6 7.6 0 0 0-7.1-7.6z" fill="#ffd76a"/>' : k === 'r' ? '<rect x="8" y="4.5" width="4" height="7" rx="2" fill="#ffd76a"/>' : '') + '<path d="M2 11.6h16M10 2v9.6" stroke="#d8c08a" stroke-width="1" fill="none"/></svg>'; };
S.pil = function () { return S.wasd ? 'W A S D' : S.PILAR; }; S.PILAR = 'Flechas';
stil(); satt(window.matchMedia && matchMedia('(pointer: coarse)').matches ? 'finger' : 'mus'); spara();

// ═════════ Riktningar: pilarna, och W A S D som är exakt samma sak ═════════
var RIKT = { ArrowUp: 'upp', ArrowDown: 'ner', ArrowLeft: 'vanster', ArrowRight: 'hoger', KeyW: 'upp', KeyS: 'ner', KeyA: 'vanster', KeyD: 'hoger' };
S.riktning = function (ev) { return ev.ctrlKey || ev.metaKey || ev.altKey ? null : RIKT[ev.code] || RIKT[ev.key] || null; };
S.skriver = function (ev) { var t = ev && ev.target; return !!(t && t.tagName && (/^(TEXTAREA|SELECT)$/.test(t.tagName) || (t.tagName === 'INPUT' && !/^(range|checkbox|radio|button)$/.test(t.type)) || t.isContentEditable)); };
// Nedtryckta riktningar som en vektor, för moment som styr steglöst. STYR.ner.x och .y är −1, 0 eller 1.
S.ner = { upp: false, ner: false, vanster: false, hoger: false, get x() { return (this.hoger ? 1 : 0) - (this.vanster ? 1 : 0); }, get y() { return (this.ner ? 1 : 0) - (this.upp ? 1 : 0); } };
function slapp() { S.ner.upp = S.ner.ner = S.ner.vanster = S.ner.hoger = false; }

// ═════════ Tryck eller drag ═════════
// Så långt får fingret glida och ändå räknas som ett tryck. Musen är stadigare.
S.dragGrans = function (ev) { var mus = ev ? ev.pointerType === 'mouse' : S.sort !== 'finger'; return mus ? 5 : S.val.skakigt ? 24 : 16; };
S.arDrag = function (dx, dy, ev) { return Math.hypot(dx, dy) > S.dragGrans(ev); };
S.tid = function (t) { return S.val.skakigt ? t * 1.5 : t; };      // tidsfönster i reaktionsprov
S.skaka = function (ms) { if (S.val.vibration && S.sort === 'finger' && navigator.vibrate && !TEST) try { navigator.vibrate(ms); } catch (e) {} if (S.padSkaka) S.padSkaka(ms); };

// ═════════ Spärren: ett tryck i takt får inte träffa en ny knapp ═════════
var forra = null, sparrad = null, KNAPP = 'button,a[href],summary,[role=button],[data-a],[data-k],[data-kr],[data-mo]';
function nyckel(b) { return b.tagName + '|' + (b.id || '') + '|' + (b.textContent || '').trim().replace(/\d+/g, '#').slice(0, 60); }      // siffrorna räknas inte: +1 får hamras
function plats(b) { var r = b.getClientRects()[0]; return r ? Math.round((r.left + r.width / 2) / 12) + ',' + Math.round((r.top + r.height / 2) / 12) : ''; }
function synliga() { var L = document.querySelectorAll(KNAPP), m = new Map(); for (var i = 0; i < L.length && i < 400; i++) if (L[i].getClientRects().length) { var n = nyckel(L[i]); m.set(L[i], n); m.set(n + '@' + plats(L[i]), n); } return m; }
function ner(ev) {
  if (!ev.isTrusted || ev.button > 0) return; satt(ev.pointerType === 'mouse' ? 'mus' : 'finger'); sparrad = null;
  var nu = performance.now(), b = ev.target.closest ? ev.target.closest(KNAPP) : null, tak = S.val.skakigt ? 900 : 600;
  if (b && forra && nu - forra.t < tak && Math.hypot(ev.clientX - forra.x, ev.clientY - forra.y) < 70) {
    var n = nyckel(b), fanns = forra.syn.get(b) || forra.syn.get(n + '@' + plats(b));      // samma knapp på samma plats är inte ny, även om panelen har ritats om
    if (fanns !== n && n !== forra.n && !b.hasAttribute('data-snabb')) { sparrad = b; ev.preventDefault(); ev.stopImmediatePropagation(); return; }      // knappen är ny eller har bytt betydelse
  }
  forra = { t: nu, x: ev.clientX, y: ev.clientY, n: b ? nyckel(b) : '', syn: synliga() };
}
function klickat(ev) {
  if (!ev.isTrusted) return;
  if (sparrad && ev.target.closest && ev.target.closest(KNAPP) === sparrad) { sparrad = null; ev.preventDefault(); ev.stopImmediatePropagation(); return; }
  // tryckt från tangentbordet: ritas panelen om ligger markeringen kvar på samma plats
  var rot = ev.detail === 0 && ev.target.closest ? ev.target.closest('[data-pilar]') : null;
  if (rot) { var L0 = S.knappar(rot), i0 = L0.indexOf(ev.target.closest('button')); if (i0 >= 0) setTimeout(function () { if (!syns(rot) || (document.activeElement && document.activeElement !== document.body)) return; var L1 = S.knappar(rot); if (L1.length) fokus(L1[Math.min(i0, L1.length - 1)]); }, 0); }
  // efter ett klick med musen ligger inte tangentbordet kvar på knappen
  if (ev.detail > 0) { var a = document.activeElement; if (a && (a.tagName === 'BUTTON' || a.tagName === 'SUMMARY')) a.blur(); }
}
addEventListener('pointerdown', ner, true); addEventListener('click', klickat, true);
// Det som inte går att ångra (data-tungt) hålls in 0,6 sekunder. Från tangentbordet trycker man två gånger.
addEventListener('pointerdown', function (ev) {
  var b = ev.target.closest ? ev.target.closest('[data-tungt]') : null; if (!b || ev.button > 0 || b.disabled) return; b.classList.add('styr-hall');
  var t = setTimeout(function () { slut(); b._hallt = true; S.skaka(30); b.click(); b._hallt = false; }, 600);
  function slut() { clearTimeout(t); b.classList.remove('styr-hall'); ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (n) { b.removeEventListener(n, slapptes); }); }
  function slapptes() { slut(); if (b.isConnected) { b.classList.add('styr-hint'); setTimeout(function () { b.classList.remove('styr-hint'); }, 1400); } }
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (n) { b.addEventListener(n, slapptes); });
}, true);
addEventListener('click', function (ev) {
  var b = ev.target.closest ? ev.target.closest('[data-tungt]') : null; if (!b || b._hallt || !ev.isTrusted) return;
  if (ev.detail === 0) { if (b._tva && performance.now() - b._tva < 3000) { b._tva = 0; return; } b._tva = performance.now(); b.classList.add('styr-hint'); setTimeout(function () { b.classList.remove('styr-hint'); }, 1400); }
  ev.preventDefault(); ev.stopImmediatePropagation();
}, true);
addEventListener('pointerup', function () { var a = document.activeElement; if (a && a.tagName === 'INPUT' && a.type === 'range') setTimeout(function () { a.blur(); }, 0); }, true);      // ett reglage som släppts äter inte pilarna
addEventListener('contextmenu', function (ev) { if (S.skriver(ev) || (ev.target.closest && ev.target.closest('a[href]'))) return; ev.preventDefault(); });
addEventListener('blur', slapp);

// ═════════ Val med tangenterna ═════════
// Pil upp och ner går mellan knapparna i rot, siffrorna väljer, Enter trycker på den markerade. Mellanslag väljer aldrig när det finns flera svar.
S.knappar = function (rot) { return [].filter.call(rot.querySelectorAll('button'), function (b) { return !b.disabled && b.getClientRects().length > 0 && b.getAttribute('aria-hidden') !== 'true'; }); };
S.valj = function (ev, rot, opt) {
  if (!rot || S.skriver(ev)) return false; opt = opt || {}; var k = ev.key, r = S.riktning(ev), L = S.knappar(rot), i = L.indexOf(document.activeElement);
  if (!L.length) return false;
  if (/^[1-9]$/.test(k) && !ev.ctrlKey && !ev.metaKey && !ev.altKey) { var b = L[+k - 1]; if (!b || ev.repeat) return !!b; b.click(); return true; }
  if (r && (L.length > 1 || i < 0)) { var d = r === 'ner' || r === 'hoger' ? 1 : -1, n = L[i < 0 ? (d > 0 ? 0 : L.length - 1) : (i + d + L.length) % L.length]; try { n.focus({ focusVisible: true }); } catch (e) { n.focus(); } return true; }
  if (k === 'Enter' && i < 0 && !ev.repeat) { var g = L.filter(function (b) { return b.classList.contains('gron'); }); g = g.length === 1 ? g[0] : L.length === 1 ? L[0] : null; if (g) { g.click(); return true; } if (L.length > 1) { L[0].focus(); return true; } }
  if (k === ' ' && !ev.repeat) { if (L.length === 1) { L[0].click(); return true; } return !opt.slappMellanslag; }
  return false;
};

// Pilarna i en panel (data-pilar): till den närmaste knappen åt det hållet. Finns ingen dit rullar panelen.
S.vandra = function (ev, rot) {
  var r = S.riktning(ev); if (!r || !rot) return false;
  var L = [].filter.call(rot.querySelectorAll('button,input,select,summary,a[href]'), function (b) { return !b.disabled && b.getClientRects().length > 0; }), a = document.activeElement, i = L.indexOf(a);
  if (i >= 0 && a.tagName === 'INPUT' && a.type === 'range' && (r === 'vanster' || r === 'hoger')) return false;
  if (i < 0) { var g = L.filter(function (b) { return b.classList.contains('vald') || b.classList.contains('pa'); })[0] || L.filter(function (b) { return b.classList.contains('gron'); })[0] || L[0]; if (L.length > 1 && g) { fokus(g); return true; } }
  else {
    var q = a.getBoundingClientRect(), x = q.left + q.width / 2, y = q.top + q.height / 2, bast = null, bd = 1e9, dx = r === 'hoger' ? 1 : r === 'vanster' ? -1 : 0, dy = r === 'ner' ? 1 : r === 'upp' ? -1 : 0;
    L.forEach(function (b) { if (b === a) return; var t = b.getBoundingClientRect(), fram = dx ? (dx > 0 ? t.left - q.right : q.left - t.right) : (dy > 0 ? t.top - q.bottom : q.top - t.bottom), vid = dx ? Math.max(0, t.top - y, y - t.bottom) : Math.max(0, t.left - x, x - t.right); if (fram < -6) return; var d = Math.max(0, fram) + vid * 2.5; if (d < bd) { bd = d; bast = b; } });
    if (bast && !(dx && bd > 400)) { fokus(bast); return true; }
  }
  if (r === 'upp' || r === 'ner') { for (var e = rot; e && e !== document.body; e = e.parentElement) if (e.scrollHeight > e.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(e).overflowY)) { e.scrollBy(0, r === 'ner' ? 90 : -90); return true; } }
  return false;
};
function fokus(b) { try { b.focus({ focusVisible: true }); } catch (e) { b.focus(); } }

// En rad med knapparna när ett moment börjar, bara på dator: [[symbol, text], …]. Den tonar bort av sig själv.
var tipsT = 0;
S.tips = function (lista, sek, bott) {
  var e = document.getElementById('styr-tips'); clearTimeout(tipsT); if (!lista || S.sort !== 'mus' || TEST) { if (e) e.remove(); return; }
  if (!e) { e = document.createElement('div'); e.id = 'styr-tips'; e.setAttribute('aria-hidden', 'true'); document.body.appendChild(e); }
  e.style.bottom = (bott || 16) + 'px'; e.style.opacity = 1; e.innerHTML = lista.map(function (r) { return '<span>' + r[0] + ' ' + esc(r[1]) + '</span>'; }).join('');
  tipsT = setTimeout(function () { e.style.opacity = 0; tipsT = setTimeout(function () { e.remove(); }, 900); }, (sek || 9) * 1000);
};

// ═════════ Skärmarna och pausen ═════════
// STYR.skarm('s-jakt', { titel, rader: function () { return ['…'] }, stanna(), fortsatt(), lamna(), lamnaText })
var skarmar = {}, paus = null;
S.skarm = function (id, o) { skarmar[id] = o; };
function syns(e) { return !!e && e.getClientRects().length > 0 && getComputedStyle(e).visibility !== 'hidden'; }
function aktiv() { for (var id in skarmar) { var e = document.getElementById(id); if (syns(e) && (!skarmar[id].aktiv || skarmar[id].aktiv())) return skarmar[id]; } return null; }
function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function stil() {
  if (document.getElementById('styr-stil')) return; var s = document.createElement('style'); s.id = 'styr-stil';
  s.textContent = '#styr-lager{position:fixed;inset:0;z-index:100000;background:rgba(8,7,4,.72);display:flex;align-items:center;justify-content:center;padding:14px;box-sizing:border-box}' +
    '#styr-lager .styr-kort{width:min(560px,100%);max-height:100%;overflow-y:auto;box-sizing:border-box;background:#1c1710;color:#f3e6c4;border:1px solid #b8975a;border-radius:12px;padding:16px 18px;font:16px/1.45 Georgia,serif}' +
    '#styr-lager h2{margin:0 0 8px;color:#f0d48a;font-size:22px;font-weight:normal;border:0}#styr-lager ul{margin:6px 0 12px;padding-left:20px}#styr-lager li{margin:5px 0}' +
    '#styr-lager button{display:block;width:100%;min-height:48px;margin:8px 0 0;padding:10px 12px;border-radius:8px;border:1px solid #8a6a40;background:#4a3620;color:#f3e6c4;font:inherit;cursor:pointer}#styr-lager button.gron{background:#2f5a30;border-color:#7fb37a;color:#dfffd8}#styr-lager button:focus-visible{outline:3px solid #ffd76a;outline-offset:2px}' +
    '#styr-lager .styr-rad{display:flex;align-items:center;gap:12px;min-height:48px;border-top:1px solid #3a2f1e}#styr-lager .styr-rad span{flex:1}#styr-lager .styr-rad small{display:block;color:#c9b98e;font-size:13px;line-height:1.3}#styr-lager .styr-rad input[type=range]{width:130px;accent-color:#d8b060}#styr-lager .styr-rad input[type=checkbox]{width:26px;height:26px;accent-color:#7fb37a}' +
    '.styr-mus-ikon{width:17px;height:22px;margin-left:8px;vertical-align:-5px}kbd{display:inline-block;min-width:1.2em;padding:1px 6px;border:1px solid #b8975a;border-bottom-width:3px;border-radius:5px;background:#2c2316;color:#ffe9b0;font:bold .82em Arial,sans-serif;text-align:center;white-space:nowrap}.styr-finger .styr-tangent,.styr-pad .styr-tangent{display:none}' +
    '.styr-mus .sg-val,.styr-mus .styr-lista{counter-reset:val}.styr-mus .sg-val>button:not(:only-child)::before,.styr-mus .styr-lista>button:not(:only-child)::before{counter-increment:val;content:counter(val);display:inline-block;min-width:1.25em;margin-right:9px;padding:0 4px;border:1px solid rgba(216,192,138,.55);border-radius:5px;color:#ffe9b0;font:bold .76em Arial,sans-serif;text-align:center;box-sizing:border-box}' +
    '[data-tungt]{position:relative;overflow:hidden;touch-action:none}[data-tungt]::after{content:"";position:absolute;left:0;bottom:0;height:5px;width:0;background:#ffd76a}[data-tungt].styr-hall::after{width:100%;transition:width .6s linear}[data-tungt].styr-hint{outline:2px solid #ffd76a;outline-offset:-3px}' +
    '#styr-tips{position:fixed;left:50%;transform:translateX(-50%);z-index:99999;display:flex;gap:6px 18px;flex-wrap:wrap;justify-content:center;width:max-content;max-width:min(900px,94vw);box-sizing:border-box;padding:9px 16px;border-radius:12px;background:rgba(14,10,6,.85);border:1px solid rgba(255,210,130,.4);color:#f5e6d3;font:15px/1.4 Georgia,serif;pointer-events:none;transition:opacity .8s}#styr-tips span{white-space:nowrap}' +
    '@keyframes styrPuls{50%{box-shadow:0 0 0 5px rgba(255,215,106,.45)}}.styr-nu{animation:styrPuls .7s infinite}';
  document.head.appendChild(s);
}
function lager(h) { stil(); var e = document.getElementById('styr-lager'); if (!e) { e = document.createElement('div'); e.id = 'styr-lager'; e.setAttribute('role', 'dialog'); e.setAttribute('aria-modal', 'true'); document.body.appendChild(e); } e.innerHTML = '<div class="styr-kort">' + h + '</div>'; var g = e.querySelector('button.gron'); if (g && S.sort !== 'finger') g.focus({ preventScroll: true }); return e; }
function stang() { var e = document.getElementById('styr-lager'); if (e) e.remove(); }
S.pausad = function () { return !!document.getElementById('styr-lager'); };
S.paus = function (o) {
  if (S.pausad()) return; paus = o; if (o.stanna) o.stanna(); slapp();
  var r = (typeof o.rader === 'function' ? o.rader() : o.rader) || []; if (S.sort === 'pad') r = S.padRader().concat(r);
  var e = lager('<h2>' + esc(o.titel ? o.titel + ': pausa' : 'Pausa') + '</h2>' + (r.length ? '<ul>' + r.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' : '') +
    '<button class="gron" data-styr="ga">Sigue.</button><button data-styr="kontroll">Controles</button>' + (o.lamna ? '<button data-styr="ut">' + esc(o.lamnaText || 'Salir') + '</button>' : ''));
  e.onclick = function (ev) { var b = ev.target.closest('[data-styr]'); if (!b) return; var a = b.getAttribute('data-styr'); if (a === 'ga') S.fortsatt(); else if (a === 'kontroll') S.sida(function () { var p = paus; paus = null; stang(); if (p) { var st = p.stanna; p.stanna = null; S.paus(p); p.stanna = st; } }); else if (a === 'ut') { var p = paus; paus = null; stang(); p.lamna(); } };
};
// Med handkontroll: samma sak som raderna under, men så här hittar man dem på kontrollen
S.padRader = function () { return ['La palanca izquierda hace de flechas. El botón A o el gatillo derecho es el botón izquierdo del ratón; B o el gatillo izquierdo es el derecho.', 'La palanca derecha es la mirada, o un puntero con el que A hace clic. Start pone la pausa.']; };
S.fortsatt = function () { var p = paus; paus = null; stang(); if (p && p.fortsatt) p.fortsatt(); };
// Sidan Kontroller: samma för hela spelet
S.sida = function (klar) {
  function rad(id, typ, namn, under) { var v = S.val[id]; return '<label class="styr-rad"><span>' + esc(namn) + (under ? '<small>' + esc(under) + '</small>' : '') + '</span>' + (typ === 'r' ? '<input type="range" min="0.5" max="2" step="0.1" value="' + v + '" data-val="' + id + '">' : '<input type="checkbox" data-val="' + id + '"' + (v ? ' checked' : '') + '>') + '</label>'; }
  var e = lager('<h2>Controles</h2><p>Vale para todo el juego y se guarda en este dispositivo.</p>' + rad('titta', 'r', 'Velocidad de la mirada', 'En la selva, el campamento, el templo y el sótano') + rad('sikta', 'r', 'Velocidad de la mira', 'El cañón, el arco y la antorcha') +
    rad('skakigt', 'c', 'Modo traqueteo', 'Para el auto: los toques que resbalan también cuentan, los blancos son más fáciles y hay más tiempo') + rad('vanster', 'c', 'Zurdo', 'Cambia de lado la palanca y los botones') + rad('omvand', 'c', 'Invertir arriba y abajo al mirar', '') + rad('plan', 'c', 'Panel táctil en la computadora', 'La barra espaciadora hace de botón derecho') + rad('vibration', 'c', 'Vibrar al acertar', 'En el teléfono y el mando') +
    '<button class="gron" data-styr="klar">Listo</button>');
  e.oninput = e.onchange = function (ev) { var i = ev.target, k = i.getAttribute('data-val'); if (k) S.satt(k, i.type === 'checkbox' ? i.checked : +i.value); };
  e.onclick = function (ev) { if (ev.target.closest('[data-styr=klar]')) { if (klar) klar(); else stang(); } };
  e._klar = function () { if (klar) klar(); else stang(); };
};

// ═════════ Tangenterna ═════════
// Den gröna knappen i den ruta som ligger överst, om det finns precis en
var RUTOR = '.ruta,[data-pilar],#kr-ruta,#sj-plan,#sk-text,.mo-kort,.mo-blad,#nb,#styr-lager,.skarm,[role=dialog]';
function gron() {
  var L = [].filter.call(document.querySelectorAll('button.gron'), function (b) {
    if (b.disabled || !syns(b) || b.hasAttribute('data-tungt') || !b.closest(RUTOR)) return false; var r = b.getBoundingClientRect(), m = document.elementFromPoint(klam(r.left + r.width / 2, 1, innerWidth - 2), klam(r.top + r.height / 2, 1, innerHeight - 2)); return !!m && (m === b || b.contains(m));
  }); return L.length === 1 ? L[0] : null;
}
S.gron = gron;
addEventListener('keydown', function (ev) {
  var r = S.riktning(ev); if (r && !S.skriver(ev)) { S.ner[r] = true; S.wasd = /^Key/.test(ev.code); }
  if (!S.skriver(ev) && S.sort === 'finger') satt('mus');
  // en tangent som hålls nere ska inte trycka på knapp efter knapp
  if (ev.repeat && (ev.key === 'Enter' || ev.key === ' ') && ev.target && ev.target.tagName === 'BUTTON') { ev.preventDefault(); ev.stopImmediatePropagation(); }
  if (ev.key === 'Escape' && S.pausad()) { ev.preventDefault(); ev.stopImmediatePropagation(); var e = document.getElementById('styr-lager'); if (e._klar) e._klar(); else S.fortsatt(); return; }
  if (S.pausad() && r && S.vandra(ev, document.getElementById('styr-lager'))) { ev.preventDefault(); ev.stopImmediatePropagation(); return; }
  if (S.pausad() && ev.key !== 'Tab' && ev.key !== 'Enter' && ev.key !== ' ' && !S.skriver(ev)) ev.stopImmediatePropagation();
}, true);
addEventListener('keyup', function (ev) { var r = RIKT[ev.code]; if (r) S.ner[r] = false; }, true);
addEventListener('keydown', function (ev) {      // efter momentens egna lyssnare
  if (ev.defaultPrevented || ev.ctrlKey || ev.metaKey || ev.altKey || S.skriver(ev)) return;
  if (ev.key === 'Escape') { var s = aktiv(); if (s) { ev.preventDefault(); if (s.escape && s.escape()) return; S.paus(s); } return; }
  if (S.riktning(ev)) { var P = [].filter.call(document.querySelectorAll('.ruta,[data-pilar]'), syns), rot = P.filter(function (e) { return e.classList.contains('ruta'); }).pop() || P.pop(); if (rot && S.vandra(ev, rot)) { ev.preventDefault(); return; } }
  var a = document.activeElement, fri = !a || a === document.body || !/^(BUTTON|A|INPUT|SUMMARY|SELECT|TEXTAREA)$/.test(a.tagName);
  if ((ev.key === 'Enter' || ev.key === ' ') && !ev.repeat && fri) { var g = gron(); if (g) { ev.preventDefault(); g.click(); } else if (ev.key === ' ') ev.preventDefault(); return; }
  if (/^Arrow/.test(ev.key) && fri && aktiv()) ev.preventDefault();      // pilarna rullar inte sidan mitt i ett moment
});
document.addEventListener('visibilitychange', function () { if (!document.hidden) return; slapp(); var s = aktiv(); if (s && s.stanna && !s.egenVila && !S.pausad() && !TEST) S.paus(s); });

// Musen: knapparna som ord. Höger knapp släpps även om pekaren lämnar fönstret.
S.hoger = function (ev) { return ev.pointerType === 'mouse' && ev.button === 2; };
S.vanster = function (ev) { return ev.pointerType !== 'mouse' || ev.button === 0; };
S._test = { nyckel: nyckel, aktiv: aktiv, forra: function () { return forra; } };
})();
