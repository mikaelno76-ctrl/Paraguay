/* === PULSENS RUTOR (pulsen_ui.js) ===
   Visar besökarna ("Någon vill tala med dig"), det förseglade brevet och avslöjandet.
   Kräver pulsen.js och pulsen_besok.js. Fungerar på alla sidor och lägger själv in sin CSS.

   PulsenUI.kanske(opt)      visar en besökare om det är dags (lugnt läge, t.ex. ny månad)
   PulsenUI.tillampa(cb)     för över utfall till storkartans spelläge (GameState) om det finns
   PulsenUI.koppla(karta)    kopplar sidans egna funktioner till Pulsens signaler
   PulsenUI.brev(el)         ritar det förseglade brevet i el
   PulsenUI.avslojande()     öppnar avslöjandet

   I testläge (?test=1) är besöken avstängda, utom med ?pulsen=1. */
(function () {
'use strict';
var U = window.PulsenUI = {};
var q = location.search;
U.av = /[?&]test=1/.test(q) && !/[?&]pulsen=1/.test(q);
U.pa = !U.av;   // signaler och besök är på (av i testläge utan ?pulsen=1)
var oppen = false;
var MANAD = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

var CSS = '' +
'.pls-bak{position:fixed;inset:0;background:rgba(8,6,3,.74);z-index:99999;display:flex;align-items:center;justify-content:center;padding:14px;animation:plsIn .35s ease}' +
'.pls-kort{max-width:470px;width:100%;max-height:92vh;overflow:auto;background:linear-gradient(#2f2416,#1f170f);border:1px solid #b8955a;border-radius:10px;box-shadow:0 12px 44px rgba(0,0,0,.65),inset 0 0 0 4px rgba(216,181,106,.07);color:#eadfc4;font-family:Georgia,"Times New Roman",serif;padding:18px 18px 16px;text-align:left;animation:plsUpp .4s ease}' +
'.pls-rubrik{font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:#d8b56a;margin:0 0 12px}' +
'.pls-topp{display:flex;gap:14px;align-items:center}' +
'.pls-portratt{flex:0 0 78px;width:78px;height:92px}' +
'.pls-namn{font-size:18px;font-weight:bold;color:#f3e2b8;line-height:1.25}' +
'.pls-plats{font-size:13px;font-style:italic;color:#bba57a;margin-top:4px}' +
'.pls-halsning{margin:14px 0 0;font-style:italic;color:#e9cf8e;font-size:15.5px}' +
'.pls-halsning small{display:block;font-style:normal;color:#9f8c66;font-size:12px;margin-top:2px}' +
'.pls-text{font-size:15.5px;line-height:1.55;margin:10px 0 16px}' +
'.pls-knappar{display:flex;gap:8px;flex-wrap:wrap}' +
'.pls-knapp{flex:1 1 140px;padding:12px 14px;border-radius:8px;border:1px solid #7a6440;background:#3a2c18;color:#efe3c6;font:inherit;font-size:15px;cursor:pointer;min-height:46px}' +
'.pls-knapp:hover{filter:brightness(1.15)}.pls-knapp.ja{background:#4a6a2e;border-color:#93b45d}' +
'.pls-effekt{margin:4px 0 16px;padding:10px 12px;border-left:3px solid #d8b56a;background:rgba(216,181,106,.09);font-size:14px;line-height:1.45}' +
'.pls-stycke{font-size:15.5px;line-height:1.55;margin:0 0 12px}' +
'.pls-brev{display:inline-flex;align-items:center;gap:9px;margin:10px 0 4px;padding:9px 14px;border-radius:8px;border:1px solid #6d5634;background:rgba(40,30,18,.85);color:#e8dcc0;font-family:Georgia,serif;font-size:14px;cursor:pointer}' +
'.pls-brev small{color:#a99470;font-style:italic}' +
'.pls-sigill{display:inline-block;width:16px;height:16px;border-radius:50%;background:radial-gradient(#c83a2c,#7d130c);box-shadow:0 0 0 2px #5e0f09;flex:0 0 16px}' +
'.pls-sigill.brutet{background:radial-gradient(#7a3a32,#3e1a14);clip-path:polygon(0 0,60% 0,45% 50%,70% 100%,0 100%)}' +
'.pls-toast{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);max-width:92vw;width:440px;background:#2b2014;border:1px solid #b8955a;color:#efe3c6;font-family:Georgia,serif;font-size:14px;line-height:1.4;padding:11px 14px;border-radius:9px;z-index:99998;box-shadow:0 8px 30px rgba(0,0,0,.5);animation:plsIn .3s ease}' +
'@keyframes plsIn{from{opacity:0}to{opacity:1}}@keyframes plsUpp{from{transform:translateY(14px);opacity:0}to{transform:none;opacity:1}}';
function stil() { if (document.getElementById('pls-css')) return; var s = document.createElement('style'); s.id = 'pls-css'; s.textContent = CSS; document.head.appendChild(s); }

// Siluetter i en gammaldags kamé
function figur(typ) {
  var bust = '<path d="M14 96 C14 74 26 64 40 64 C54 64 66 74 66 96 Z"/><ellipse cx="40" cy="44" rx="13" ry="15"/><rect x="35" y="55" width="10" height="11"/>';
  var hatt = {
    kepi: '<path d="M27 34 L28 22 Q40 18 52 22 L53 34 Z"/><path d="M24 35 Q34 39 50 35 L56 35 Q48 41 26 38 Z"/>',
    halmhatt: '<ellipse cx="40" cy="33" rx="25" ry="5"/><path d="M29 33 Q30 20 40 19 Q50 20 51 33 Z"/>',
    hatt: '<ellipse cx="40" cy="33" rx="22" ry="4.5"/><path d="M29 33 Q29 22 40 21 Q51 22 51 33 Z"/>',
    mossa: '<path d="M26 36 Q27 23 41 23 Q54 24 54 33 L58 35 Q48 39 26 37 Z"/>',
    cylinder: '<ellipse cx="40" cy="32" rx="19" ry="3.6"/><rect x="30" y="12" width="20" height="21" rx="2"/>',
    prast: '<ellipse cx="40" cy="31" rx="24" ry="6"/><ellipse cx="40" cy="27" rx="10" ry="7"/>',
    sjal: '<path d="M23 50 Q22 26 40 25 Q58 26 57 50 Q60 64 70 72 L10 72 Q20 64 23 50 Z"/>'
  };
  var inre;
  if (typ === 'kuvert') inre = '<rect x="13" y="30" width="54" height="36" rx="2" fill="#e5d3a6"/><path d="M13 30 L40 52 L67 30" fill="none" stroke="#8b7448" stroke-width="2"/><circle cx="40" cy="52" r="7" fill="#9b1c1c"/><circle cx="40" cy="52" r="4" fill="#c33"/>';
  else inre = '<g fill="#140e08">' + bust + (hatt[typ] || '') + (typ === 'prast' ? '<rect x="36" y="62" width="8" height="5" fill="#d9ccb0"/>' : '') + '</g>';
  return '<svg class="pls-portratt" viewBox="0 0 80 96" aria-hidden="true"><defs><radialGradient id="plsKame" cx="50%" cy="40%" r="65%"><stop offset="0" stop-color="#d8bb7e"/><stop offset="1" stop-color="#6f5229"/></radialGradient><clipPath id="plsOval"><ellipse cx="40" cy="48" rx="38" ry="46"/></clipPath></defs>' +
    '<ellipse cx="40" cy="48" rx="38" ry="46" fill="url(#plsKame)" stroke="#3a2a14" stroke-width="2"/><g clip-path="url(#plsOval)">' + inre + '</g></svg>';
}
function ruta(html, rubrik) {
  stil(); oppen = true;
  var bak = document.createElement('div'); bak.className = 'pls-bak'; bak.setAttribute('role', 'dialog'); bak.setAttribute('aria-modal', 'true');
  bak.innerHTML = '<div class="pls-kort">' + (rubrik ? '<div class="pls-rubrik">' + rubrik + '</div>' : '') + html + '</div>';
  document.body.appendChild(bak);
  return bak;
}
function stang(bak) { if (bak && bak.parentNode) bak.parentNode.removeChild(bak); oppen = false; }
function toast(text) {
  stil(); var t = document.createElement('div'); t.className = 'pls-toast'; t.textContent = text; document.body.appendChild(t);
  setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 6500);
}
U.oppen = function () { return oppen; };
// Samma ruta och siluetter används av uppdragen i kriget (ft_krig_ui.js)
U.ruta = ruta; U.stang = stang; U.figur = figur; U.toast = toast;
U.manad = function () { var d = window.GameState && GameState.data && GameState.data.date; return d ? MANAD[d.month - 1] + ' ' + d.year : ''; };

// Visa en besökare om det är dags. opt.efter(besokare, ja) körs när rutan stängs.
U.kanske = function (opt) {
  if (U.av || oppen || !window.Pulsen || !window.PulsenBesok) return false;
  if (!Pulsen.dags()) return false;
  var b = Pulsen.valjBesok(PulsenBesok.lista);
  if (!b) return false;
  U.visa(b, opt);
  return true;
};
U.visa = function (b, opt) {
  opt = opt || {};
  Pulsen.visat(b);
  var bak = ruta('<div class="pls-topp">' + figur(b.figur) + '<div><div class="pls-namn">' + b.titel + '</div><div class="pls-plats">' + b.plats + '</div></div></div>' +
    '<div class="pls-halsning">' + b.halsning + (b.halsningSv && b.halsningSv !== b.halsning ? '<small>' + b.halsningSv + '</small>' : '') + '</div>' +
    '<p class="pls-text">' + b.text + '</p>' +
    '<div class="pls-knappar"><button class="pls-knapp ja" data-pls="ja">' + b.ja + '</button><button class="pls-knapp" data-pls="nej">' + b.nej + '</button></div>',
    b.axel === 'bordet' && b.figur === 'kuvert' ? 'A letter has arrived' : 'Somebody wants to speak to you');
  bak.addEventListener('click', function (e) {
    var k = e.target.closest && e.target.closest('[data-pls]'); if (!k) return;
    var v = k.getAttribute('data-pls');
    if (v === 'ja') {
      Pulsen.svara(b, true);
      bak.querySelector('.pls-kort').innerHTML = '<div class="pls-rubrik">' + b.namn + '</div><p class="pls-stycke">' + b.svar + '</p>' +
        '<div class="pls-effekt">' + b.effekt + '</div><div class="pls-knappar">' + (forhandlaLand(b) ? '<button class="pls-knapp ja" style="flex-basis:100%" data-pls="forhandla">Negotiate in person with ' + LANDNAMN[forhandlaLand(b)] + ' ›</button>' : '') + '<button class="pls-knapp" data-pls="klar">Back to the war</button></div>';
    } else if (v === 'nej') {
      Pulsen.svara(b, false); stang(bak);
      if (opt.efter) opt.efter(b, false);
    } else if (v === 'klar') {
      stang(bak);
      U.tillampa(opt.uppdatera);
      if (opt.efter) opt.efter(b, true);
    } else if (v === 'forhandla') {          // Bordets nya diplomati: förhandla själv med landet, och skicka sändebud till de andra
      var land = forhandlaLand(b); stang(bak); U.tillampa(opt.uppdatera);
      FT.Mo.starta('sandebud', { land: land, krig: {}, klar: function (res) {
        if (res && res.data && res.data.delta) U.relationer(res.data.delta);
        if (opt.uppdatera) try { opt.uppdatera([]); } catch (x) {}
        if (opt.efter) opt.efter(b, true);
      } });
    }
  });
  return bak;
};

// Vilket land en besökare från Bordet talar för, om det går att förhandla själv med det
var LANDNAMN = { peru: 'Peru', bolivia: 'Bolivia', ecuador: 'Ecuador', chile: 'Chile' };
function forhandlaLand(b) {
  if (!b || b.axel !== 'bordet' || !window.FT || !FT.Mo || !FT.Mo.finns || !FT.Mo.finns('sandebud')) return null;
  var u = (b.utfall || []).filter(function (x) { return x.typ === 'relation' && LANDNAMN[x.land]; })[0]; return u ? u.land : null;
}
// Ändra relationen med flera länder på en gång. Vid 85 eller mer skrivs ett fördrag under på stället.
U.relationer = function (delta) {
  if (!window.GameState || !GameState.data || !GameState.data.diplomacy) return [];
  var d = GameState.data.diplomacy, nya = [];
  Object.keys(delta).forEach(function (k) { if (!d[k]) return; d[k].relation = Math.max(0, Math.min(100, (d[k].relation || 0) + delta[k])); if (!d[k].treaty && d[k].relation >= 85) { d[k].treaty = true; nya.push(LANDNAMN[k] || k); } });
  try { if (GameState.save) GameState.save(); } catch (e) {}
  if (nya.length) toast('Treaty signed with ' + nya.join(' and ') + '.');
  return nya;
};
// Utfall som gäller storkartans spelläge
U.tillampa = function (cb) {
  if (!window.GameState || !window.Pulsen || !GameState.data) return [];
  var t = Pulsen.tillampa(GameState);
  if (t.length) { toast(t.join(' ')); if (cb) try { cb(t); } catch (e) {} }
  return t;
};

// Koppla sidans funktioner till signaler. karta: { funktionsnamn: 'signal' | function(args) | {signal, alltid} }
// Med opt.andring räknas anropet bara om spelläget faktiskt ändrades (inget räknas när det saknas guld).
U.koppla = function (karta, opt) {
  opt = opt || {};
  function bild() { var d = window.GameState && GameState.data; return d ? JSON.stringify([d.resources, d.unlockedTechs, d.diplomacy, d.buildings, d.covert, d.provinces]) : ''; }
  Object.keys(karta).forEach(function (namn) {
    var orig = window[namn], spec = karta[namn];
    if (typeof orig !== 'function' || orig.__pulsen) return;
    var ny = function () {
      var fore = opt.andring && !(spec && spec.alltid) ? bild() : null;
      var r = orig.apply(this, arguments);
      try {
        if (!window.Pulsen || (fore !== null && bild() === fore)) return r;
        if (typeof spec === 'string') Pulsen.signal(spec);
        else if (typeof spec === 'function') spec.apply(this, arguments);
        else if (spec && spec.signal) Pulsen.signal(spec.signal);
      } catch (e) {}
      return r;
    };
    ny.__pulsen = true;
    window[namn] = ny;
  });
};

// Det förseglade brevet. Öppnas när kriget är slut, eller i förtid om spelaren bryter sigillet.
U.brev = function (el) {
  if (!el || !window.Pulsen) return;
  stil();
  var b = Pulsen.brev(), oppet = b.brutet || b.krigetSlut;
  el.innerHTML = '<button class="pls-brev" type="button"><span class="pls-sigill' + (oppet ? ' brutet' : '') + '"></span>' +
    (oppet ? 'The letter <small>the seal is broken</small>' : 'A sealed letter <small>to be opened when the war is over</small>') + '</button>';
  el.firstChild.onclick = function () {
    if (Pulsen.brev().brutet || Pulsen.brev().krigetSlut) { U.avslojande(); return; }
    var bak = ruta('<div class="pls-topp">' + figur('kuvert') + '<div><div class="pls-namn">A sealed letter</div><div class="pls-plats">Red sealing wax, and a hand you do not recognise</div></div></div>' +
      '<p class="pls-text">On the envelope it says: <i>To be opened when the war is over.</i> Somebody has followed you all the way and written down what they think of you.</p>' +
      '<div class="pls-knappar"><button class="pls-knapp" data-pls="vanta">Leave it be</button><button class="pls-knapp" data-pls="bryt">Break the seal anyway</button></div>', 'The letter');
    bak.addEventListener('click', function (e) {
      var k = e.target.closest && e.target.closest('[data-pls]'); if (!k) return;
      stang(bak);
      if (k.getAttribute('data-pls') === 'bryt') { Pulsen.brytBrev(); U.brev(el); U.avslojande(); }
    });
  };
};
U.avslojande = function () {
  if (!window.Pulsen) return;
  var st = Pulsen.avslojande();
  var bak = ruta(st.map(function (s) { return '<p class="pls-stycke">' + s + '</p>'; }).join('') +
    '<div class="pls-knappar"><button class="pls-knapp" data-pls="klar">Fold up the letter</button></div>', 'What the game thought of you');
  bak.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('[data-pls]')) stang(bak); });
};
})();
