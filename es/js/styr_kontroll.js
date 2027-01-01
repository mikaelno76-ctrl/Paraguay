/* Handkontrollen. Laddas av js/styr.js först när en handkontroll har kopplats in.
   Den översätter kontrollen till det som momenten redan förstår, så att inget moment behöver känna till den:
     vänster spak och styrkorset   pilarna
     A och höger avtryckare        vänster musknapp (mellanslag), i menyer den markerade knappen
     B och vänster avtryckare      höger musknapp, i menyer tillbaka
     X, Y, LB, RB                  ladda, byt, babord, styrbord
     höger spak                    blicken i 3D, annars en pekare som A klickar med
     Start                         paus
   I 3D går spaken steglöst in i AV.in. Se docs/KONTROLLERNA.md. */
(function () {
'use strict';
var S = window.STYR, PID = 7771, DOD = 0.18, FULL = 0.95; if (!S || S.kontroll) return; S.kontroll = true;
function klam(v, a, b) { return v < a ? a : v > b ? b : v; }
// En egen pekare finns inte på riktigt, och då går den inte att fånga
['setPointerCapture', 'releasePointerCapture'].forEach(function (n) { var o = Element.prototype[n]; Element.prototype[n] = function (id) { if (id === PID) return; return o.call(this, id); }; });

// Spaken: inget händer närmast mitten, och små utslag blir ännu mindre
function kurva(x, y) { var l = Math.hypot(x, y); if (l < DOD) return [0, 0]; var k = Math.pow(klam((l - DOD) / (FULL - DOD), 0, 1), 1.6) / l; return [x * k, y * k]; }

// ═════════ Tangenter och pekare ═════════
function mal() { var a = document.activeElement; return a && a !== document.documentElement ? a : document.body; }
function tangent(typ, code, key, igen) { return mal().dispatchEvent(new KeyboardEvent(typ, { code: code, key: key, repeat: !!igen, bubbles: true, cancelable: true })); }
var pek = { x: innerWidth / 2, y: innerHeight / 2, syns: false, e: null, over: null, ner: null };
function pekare(typ, knapp, knappar) {
  var t = pek.ner || document.elementFromPoint(pek.x, pek.y) || document.body, o = { pointerId: PID, pointerType: 'mouse', isPrimary: true, clientX: pek.x, clientY: pek.y, button: knapp, buttons: knappar, bubbles: true, cancelable: true, view: window };
  t.dispatchEvent(new PointerEvent(typ, o)); if (typ === 'pointerdown') pek.ner = t; if (typ === 'pointerup') pek.ner = null; return t;
}
function visaPek(pa) {
  if (pa && !pek.e) { var e = pek.e = document.createElement('div'); e.setAttribute('aria-hidden', 'true'); e.style.cssText = 'position:fixed;left:0;top:0;width:26px;height:26px;margin:-13px 0 0 -13px;border-radius:50%;border:3px solid #ffd76a;box-shadow:0 0 0 2px rgba(0,0,0,.7),0 0 10px #000;z-index:100001;pointer-events:none'; document.body.appendChild(e); }
  pek.syns = pa; if (pek.e) { pek.e.style.display = pa ? '' : 'none'; pek.e.style.transform = 'translate(' + pek.x + 'px,' + pek.y + 'px)'; }
}
// Nära en knapp går pekaren långsammare, så att den är lätt att träffa
function bromsad() { var L = document.querySelectorAll('button,a[href],summary'); for (var i = 0; i < L.length && i < 300; i++) { var r = L[i].getBoundingClientRect(); if (r.width && Math.max(r.left - pek.x, pek.x - r.right, r.top - pek.y, pek.y - r.bottom) < 40) return 0.45; } return 1; }

// ═════════ Vad är det som spelas? ═════════
function tre() { var A = window.AV; return !!(A && A.aktiv && A.nu && !A.iFinal && !A.nu.egenBild) && !S.pausad() && !kort() && !A.pausad && !A.iPrat(); }
function kort() { var k = document.getElementById('av-kort'); return !!(k && k.classList.contains('syns')); }
function arkad() { var a = window.Arkad, E = window.EliteMelee; return !!(a && a.playing && E && E.phase !== 'over') && !S.pausad(); }
function knappen() { var a = document.activeElement; return a && /^(BUTTON|A|SUMMARY|INPUT)$/.test(a.tagName) && a.getClientRects().length ? a : null; }

// Knapparnas ordning i webbläsarnas standard: 0 A, 1 B, 2 X, 3 Y, 4 LB, 5 RB, 6 LT, 7 RT, 8 välj, 9 start, 12 till 15 styrkorset
var slappFn = {};
function hall(code, key) { tangent('keydown', code, key); return function () { tangent('keyup', code, key); }; }
function hoger() { if (!pek.syns) { pek.x = innerWidth / 2; pek.y = innerHeight * 0.45; } pekare('pointerdown', 2, 2); return function () { pekare('pointerup', 2, 0); }; }
var TRE = { 0: 'pada', 1: 'padb', 2: 'padx', 3: 'pady', 4: 'padlb', 5: 'padrb', 6: 'padlt', 7: 'padrt' };
function tryck(n) {
  if (n === 9) { tangent('keydown', 'Escape', 'Escape'); return null; }
  if (tre()) return TRE[n] ? hall(TRE[n], TRE[n]) : null;
  if (arkad()) return n === 0 || n === 7 ? hall('Space', ' ') : n === 1 || n === 2 ? hoger() : n === 3 ? hall('ArrowUp', 'ArrowUp') : n === 4 || n === 6 || n === 5 ? hall('ArrowDown', 'ArrowDown') : null;
  if (n === 0) {
    if (pek.syns) { var t = pekare('pointerdown', 0, 1); return function () { pekare('pointerup', 0, 0); if (t.isConnected) t.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, clientX: pek.x, clientY: pek.y, detail: 1, view: window })); }; }
    var b = knappen(); if (b) { if (b.hasAttribute('data-tungt')) { if (b._padTva && performance.now() - b._padTva < 3000) { b._padTva = 0; b._hallt = true; b.click(); b._hallt = false; } else { b._padTva = performance.now(); b.classList.add('styr-hint'); setTimeout(function () { b.classList.remove('styr-hint'); }, 1400); } } else b.click(); return null; }
    var g = S.gron(); if (g) { g.click(); return null; }
    return hall('Space', ' ');
  }
  if (n === 7) return hall('Space', ' ');
  if (n === 1) { if (S.pausad() || kort()) { tangent('keydown', 'Escape', 'Escape'); return null; } return hoger(); }
  if (n === 6) return hoger();
  if (n === 2) return hall('KeyR', 'r');
  if (n === 3) return hall('KeyN', 'n');
  if (n === 4) return hall('KeyQ', 'q');
  if (n === 5) return hall('KeyE', 'e');
  return null;
}

// ═════════ Klockan ═════════
var PIL = { upp: 'ArrowUp', ner: 'ArrowDown', vanster: 'ArrowLeft', hoger: 'ArrowRight' }, rikt = { upp: 0, ner: 0, vanster: 0, hoger: 0 }, forr = {}, sist = 0, igang = false;
function spak(d, pa, nu) {      // en riktning: nere, sedan upprepning efter 350 ms och var 120:e
  if (pa && !rikt[d]) { rikt[d] = nu + 350; tangent('keydown', PIL[d], PIL[d]); }
  else if (pa && nu >= rikt[d]) { rikt[d] = nu + 120; tangent('keydown', PIL[d], PIL[d], true); }
  else if (!pa && rikt[d]) { rikt[d] = 0; tangent('keyup', PIL[d], PIL[d]); }
}
function varv(nu) {
  var P = [].filter.call(navigator.getGamepads ? navigator.getGamepads() : [], function (p) { return p && p.connected !== false && p.buttons.length >= 10; })[0];
  if (!P) { igang = false; for (var d0 in rikt) spak(d0, false, nu); return; }
  requestAnimationFrame(varv); if (document.hidden) return;
  var dt = Math.min(0.05, (nu - sist) / 1000); sist = nu;
  var v = kurva(P.axes[0] || 0, P.axes[1] || 0), h = kurva(P.axes[2] || 0, P.axes[3] || 0), B = P.buttons, n, treD = tre(), kors = function (k) { return !!(B[k] && B[k].pressed); };
  if (S.val.vanster) { var t = v; v = h; h = t; }
  var rort = Math.hypot(v[0], v[1]) > 0.05 || Math.hypot(h[0], h[1]) > 0.05;
  for (n = 0; n < B.length; n++) {
    var ner = B[n].pressed || B[n].value > 0.5; if (ner) rort = true;
    if (ner && !forr[n]) { S.sattSort('pad'); if (n < 12) { slappFn[n] = tryck(n); } } else if (!ner && forr[n] && slappFn[n]) { slappFn[n](); slappFn[n] = null; }
    forr[n] = ner;
  }
  if (rort && S.sort !== 'pad') S.sattSort('pad');
  // riktningarna. I 3D går spaken steglöst, och full fart framåt springer.
  if (treD) {
    var I = window.AV['in']; if (v[0] || v[1]) { I.spak = { x: v[0], y: v[1], kant: false, pad: true }; I.dubbel = v[1] < -0.97 && Math.abs(v[0]) < 0.35; } else if (I.spak && I.spak.pad) { I.spak = null; I.dubbel = false; }
    I.dx += h[0] * 1500 * dt; I.dy += h[1] * 900 * dt; v = [0, 0];
  }
  var g = 0.45; spak('vanster', kors(14) || v[0] < -g, nu); spak('hoger', kors(15) || v[0] > g, nu); spak('upp', kors(12) || v[1] < -g, nu); spak('ner', kors(13) || v[1] > g, nu);
  if ((kors(12) || kors(13) || kors(14) || kors(15) || v[0] || v[1] || treD) && pek.syns && !pek.ner) visaPek(false);
  // höger spak är en pekare överallt utom i 3D och närstriden
  if (!treD && !arkad() && (h[0] || h[1])) {
    var l = Math.hypot(h[0], h[1]), fart = (120 + 580 * l) * bromsad() * S.val.sikta; pek.x = klam(pek.x + h[0] / l * fart * dt, 2, innerWidth - 3); pek.y = klam(pek.y + h[1] / l * fart * dt, 2, innerHeight - 3); visaPek(true); pekare('pointermove', -1, pek.ner ? 1 : 0);
  }
}
function starta() { if (igang) return; igang = true; sist = performance.now(); requestAnimationFrame(varv); }
addEventListener('gamepadconnected', starta); starta();
S.padSkaka = function (ms) {
  if (!S.val.vibration || S.sort !== 'pad') return; var P = [].filter.call(navigator.getGamepads(), Boolean)[0], m = P && P.vibrationActuator;
  if (m && m.playEffect) try { m.playEffect('dual-rumble', { duration: ms, strongMagnitude: ms > 60 ? 0.8 : 0.35, weakMagnitude: 0.5 }).catch(function () {}); } catch (e) {}
};
S._pad = { pek: pek, tre: tre };
})();
