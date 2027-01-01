/* Prov för den delade styrningen. Kör: node test/styr_test.js
   Styrningen (js/styr.js) ska vara lika i alla moment: pilarna är riktningar, vänster musknapp gör det,
   höger gör det andra, Enter avslutar aldrig något av sig självt och Escape pausar. Se docs/KONTROLLERNA.md. */
'use strict';
var fs = require('fs'), path = require('path'), ROT = path.join(__dirname, '..');
function las(f) { return fs.readFileSync(path.join(ROT, f), 'utf8'); }
var fel = 0;
function koll(namn, ok, info) { console.log((ok ? '  ok   ' : '  FEL  ') + namn + (info ? '  (' + info + ')' : '')); if (!ok) fel++; }

// ── en liten låtsad sida, så att filen går att köra utan webbläsare ──
var lyss = {};
function El(tag, r, klass) {
  return { tagName: tag, disabled: false, type: '', _r: r || [0, 0, 10, 10], klasser: (klass || '').split(' '), barn: [], textContent: '', style: {},
    classList: { toggle: function () {}, add: function () {}, remove: function () {}, contains: function () { return false; } },
    getClientRects: function () { return [1]; }, getAttribute: function () { return null; }, hasAttribute: function () { return false; }, setAttribute: function () {}, appendChild: function (b) { this.barn.push(b); }, closest: function () { return null; },
    getBoundingClientRect: function () { var q = this._r; return { left: q[0], top: q[1], width: q[2], height: q[3], right: q[0] + q[2], bottom: q[1] + q[3] }; },
    querySelectorAll: function () { return this.barn; }, focus: function () { document.activeElement = this; }, click: function () { this.tryckt = (this.tryckt || 0) + 1; }, scrollHeight: 0, clientHeight: 0, scrollBy: function () {} };
}
function knapp(x, y, klass) { var b = El('BUTTON', [x, y, 100, 40], klass); b.classList.contains = function (k) { return b.klasser.indexOf(k) >= 0; }; return b; }
var g = globalThis; g.window = g; g.location = { search: '?test=1' }; g.localStorage = { getItem: function () { return null; }, setItem: function () {} };
g.addEventListener = function (t, f, c) { (lyss[t] = lyss[t] || []).push([f, !!c]); }; g.removeEventListener = function () {}; g.innerWidth = 1280; g.innerHeight = 800; g.getComputedStyle = function () { return { visibility: 'visible', overflowY: 'visible' }; };
g.document = { documentElement: El('HTML'), head: El('HEAD'), body: El('BODY'), activeElement: null, currentScript: null, hidden: false, createElement: function (t) { return El(t.toUpperCase()); }, getElementById: function () { return null; }, querySelector: function () { return null; }, querySelectorAll: function () { return []; }, addEventListener: function (t, f, c) { (lyss[t] = lyss[t] || []).push([f, !!c]); }, elementFromPoint: function () { return null; } };
g.matchMedia = function () { return { matches: false }; };
require(path.join(ROT, 'js/styr.js')); var S = g.STYR;
function ev(code, key, extra) { return Object.assign({ code: code, key: key || code, target: document.body, ctrlKey: false, metaKey: false, altKey: false, repeat: false, stoppad: false, defaultPrevented: false, preventDefault: function () { this.defaultPrevented = true; }, stopImmediatePropagation: function () { this.stoppad = true; }, stopPropagation: function () {} }, extra || {}); }
function skicka(t, e) { (lyss[t] || []).filter(function (l) { return l[1]; }).concat((lyss[t] || []).filter(function (l) { return !l[1]; })).forEach(function (l) { if (!e.stoppad) l[0](e); }); return e; }

koll('pil upp är upp, och W är samma sak', S.riktning(ev('ArrowUp')) === 'upp' && S.riktning(ev('KeyW', 'w')) === 'upp' && S.riktning(ev('ArrowLeft')) === 'vanster' && S.riktning(ev('KeyB', 'b')) === null);
koll('genvägar med Ctrl är inte riktningar', S.riktning(ev('KeyS', 's', { ctrlKey: true })) === null);
skicka('keydown', ev('ArrowRight')); skicka('keydown', ev('ArrowDown')); koll('nedhållna pilar blir en vektor', S.ner.x === 1 && S.ner.y === 1);
skicka('keyup', ev('ArrowRight')); skicka('keyup', ev('ArrowDown')); koll('släppta pilar står still', S.ner.x === 0 && S.ner.y === 0);
koll('musen får glida 5 punkter och fingret 16 innan det räknas som drag', !S.arDrag(4, 0, { pointerType: 'mouse' }) && S.arDrag(6, 0, { pointerType: 'mouse' }) && !S.arDrag(11, 11, { pointerType: 'touch' }) && S.arDrag(17, 0, { pointerType: 'touch' }));
S.val.skakigt = true; koll('i skakigt läge får fingret glida mer och tiden räcker längre', !S.arDrag(20, 0, { pointerType: 'touch' }) && S.tid(1) === 1.5); S.val.skakigt = false;
koll('texten väljs efter sättet att styra', S.text({ finger: 'f', mus: 'm' }) === 'm');

var rot = El('DIV'), A = knapp(0, 0), B = knapp(110, 0), C = knapp(0, 50), D = knapp(110, 50, 'gron'); rot.barn = [A, B, C, D]; document.activeElement = null;
S.vandra(ev('ArrowDown'), rot); koll('utan markering börjar pilen på den gröna knappen', document.activeElement === D);
S.vandra(ev('ArrowUp'), rot); koll('pil upp går till knappen rakt ovanför', document.activeElement === B);
S.vandra(ev('ArrowLeft'), rot); koll('pil vänster går åt vänster', document.activeElement === A);
var kvar = S.vandra(ev('ArrowLeft'), rot); koll('finns ingen knapp åt det hållet står markeringen kvar', document.activeElement === A && !kvar);
koll('mellanslag väljer inte när det finns flera svar', S.valj(ev('Space', ' '), rot) === true && !A.tryckt && !B.tryckt && !C.tryckt && !D.tryckt);
S.valj(ev('Digit3', '3'), rot); koll('siffran 3 väljer det tredje svaret', C.tryckt === 1);

// ── reglerna i filerna ──
var ui = las('js/falttag/ft_ui.js'), i = ui.indexOf("window.addEventListener('keydown'"), tang = ui.slice(i, i + 1600);
koll('Enter avslutar aldrig en tur i slagen', i > 0 && !/slutaTur/.test(tang));
koll('krigssidan, arkaden och Åskstenen laddar styrningen', ['falttag.html', 'arkad.html', 'askstenen.html'].every(function (f) { return las(f).indexOf("'js/styr.js'") > 0; }));
koll('styrningen laddas före det som använder den', las('falttag.html').indexOf("'js/styr.js'") < las('falttag.html').indexOf("'js/falttag/ft_regler.js'"));
koll('handkontrollens fil laddas bara när en kontroll kopplas in', !/styr_kontroll\.js/.test(las('falttag.html') + las('arkad.html') + las('askstenen.html')) && /gamepadconnected[\s\S]*styr_kontroll\.js/.test(las('js/styr.js')) && fs.existsSync(path.join(ROT, 'js/styr_kontroll.js')));
function filer(d) { return fs.readdirSync(path.join(ROT, d)).filter(function (f) { return /\.js$/.test(f); }).map(function (f) { return d + '/' + f; }); }
var med = filer('js/falttag').concat(filer('js/aventyr')).filter(function (f) { return las(f).split('\n').some(function (r) { var t = r.replace(/\/\/.*$/, ''); return /['"`>][^'"`]*(W A S D|WASD)/.test(t); }); });
koll('inga texter ber spelaren trycka på W A S D', !med.length, med.join(' '));
koll('det som inte går att ångra hålls in', (las('falttag.html').match(/data-tungt/g) || []).length >= 2 && /data-tungt/.test(las('js/falttag/ft_bron.js')));
var M = (las('js/aventyr/av_flod.js').match(/vanster: '(\w+)', hoger: '(\w+)'/) || []);
koll('i floden är vänster musknapp kniven och höger dyker', M[1] === 'kniv' && M[2] === 'dyk');

console.log(fel ? '\n' + fel + ' fel.' : '\nAllt gick igenom.');
if (fel) process.exit(1);
