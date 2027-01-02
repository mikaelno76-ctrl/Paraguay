// Washington 1878 (ft_washington.js): varje val leder någonstans, den som räddade ingenting kan ändå vinna,
// och den som räddade allt kan få bästa betyget. Körs utan webbläsare: momentskalet ersätts av stubbar.
'use strict';
var assert = require('assert');
var el = function () { return { style: {}, appendChild: function () {} }; };
global.window = global;
global.document = { createElement: el, head: el() };
var res = null;
window.FT = { Mo: { spel: {}, U: { klam: function (v, a, b) { return v < a ? a : v > b ? b : v; } }, Saga: function (def) { return def; } } };
require('../js/falttag/ft_washington.js');
var NODER = window.FT.Mo.spel.washington._NODER, DEF = window.FT.Mo.spel.washington._DEF;

function spela(kvar, rng) {
  var S = {}, M = { opt: { kvar: kvar }, krig: {}, ljud: { slinga: function () {}, styrka: function () {}, bra: function () {}, illa: function () {}, plask: function () {} } };
  DEF.init(S, M);
  var nod = DEF.start, steg = 0, vag = [];
  for (;;) {
    var n = NODER[nod]; assert(n, 'noden ' + nod + ' saknas'); vag.push(nod);
    assert(++steg < 400, 'fastnade: ' + vag.slice(-12).join(' > '));
    if (n.vid) n.vid(S, M);
    var text = typeof n.text === 'function' ? n.text(S, M) : n.text;
    assert((text || []).filter(Boolean).length, 'noden ' + nod + ' har ingen text');
    if (n.slut) return { res: n.slut(S, M), S: S };
    if (nod === 'sprang') { S.lopp.stank = rng.stank; nod = 'framme'; continue; }
    var val = (typeof n.val === 'function' ? n.val(S, M) : n.val).filter(function (v) { return !v.om || v.om(S, M); });
    assert(val.length, 'inget val i ' + nod);
    var v = rng.valj(nod, val, S);
    if (v.gor) v.gor(S, M);
    nod = typeof v.till === 'function' ? v.till(S, M) : v.till;
  }
}
var tom = { folk: 0, press: 0, arkiv: 0 }, rik = { folk: 3, press: 3, arkiv: 3 };

// 2000 slumpade kvällar: ingen fastnar
var fro = 7; function slump() { fro = (fro * 48271) % 2147483647; return fro / 2147483647; }
for (var i = 0; i < 2000; i++) spela(i % 2 ? tom : { folk: i % 4, press: i % 3, arkiv: i % 5 }, { stank: i % 7, valj: function (nod, val) { return val[Math.floor(slump() * val.length)]; } });

// En uppmärksam spelare: rätt dörr, rätt papper, torra skor
var RATT = [/Öppna/, /Sätt på/, /Gå ut$/, /antikvariatet/, /Betala/, /Berätta/, /köksdörren/, /Mba/, /sanningen/];
function klok(nod, val, S) {
  var m = /^duell(\d)$/.exec(nod);
  if (m) { var p = ['översättning', 'vittnesmål', 'Dekretet', 'Gratys', 'Varelas'][+m[1]], t = val.filter(function (v) { return v.t.indexOf(p) >= 0; })[0]; assert(t, 'pappret ' + p + ' saknas i ' + nod); return t; }
  for (var i = 0; i < RATT.length; i++) { var x = val.filter(function (v) { return RATT[i].test(v.t); })[0]; if (x) return x; }
  return val[0];
}
[tom, { folk: 1, press: 1, arkiv: 1 }, rik].forEach(function (kv) {
  var r = spela(kv, { stank: 0, valj: klok });
  assert.strictEqual(r.res.grad, 'lysande', 'den uppmärksamma ska kunna vinna fullt ut: ' + JSON.stringify(kv) + ' gav ' + r.res.grad);
  assert.strictEqual(r.S.traff, 5);
});
// Den som tiger sig genom mottagningen och går in stora vägen förlorar
var r = spela(tom, { stank: 6, valj: function (nod, val) { var x = val.filter(function (v) { return /stora dörren|Le artigt/.test(v.t); })[0]; return x || klok(nod, val); } });
assert.strictEqual(r.res.grad, 'nederlag');
console.log('Washington: klart');
