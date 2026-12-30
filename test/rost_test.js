/* Prov för rösterna. Kör: node test/rost_test.js
   Kontrollerar att varje inspelad replik har sin fil, att ingen fil är herrelös, och att regin till en spansk replik
   aldrig ber om svenska (det hände i december 2026: berättaren ombord på kanoterna läste på svenska). */
'use strict';
var fs = require('fs'), path = require('path'), ROT = path.join(__dirname, '..'), fel = 0;
function las(f) { return fs.readFileSync(path.join(ROT, f), 'utf8'); }
function koll(namn, lista, info) { var ok = !lista.length; console.log((ok ? '  ok   ' : '  FEL  ') + namn + (ok ? (info ? '  (' + info + ')' : '') : '  ' + lista.slice(0, 6).join(', '))); if (!ok) fel++; }
var man = JSON.parse(las('tts/manus.json')).rader, reg = JSON.parse(las('ljud/tal/manifest.json')).rader, finns = {}, ids = {};
fs.readdirSync(path.join(ROT, 'ljud/tal')).forEach(function (f) { if (/\.mp3$/.test(f)) finns[f] = 1; });
man.forEach(function (r) { ids[r.id] = 1; });
koll('ingen spansk replik har regi på svenska', man.filter(function (r) { return r.sprak !== 'sv' && /Swedish/.test(r.stil); }).map(function (r) { return r.id; }), man.length + ' repliker');
koll('varje inspelad replik har sin ljudfil', Object.keys(reg).filter(function (i) { return !finns[reg[i].fil]; }), Object.keys(reg).length + ' inspelade');
koll('varje inspelad replik står i manuset', Object.keys(reg).filter(function (i) { return !ids[i]; }));
var med = {}; Object.keys(reg).forEach(function (i) { med[reg[i].fil] = 1; });
koll('ingen ljudfil saknar rad i registret', Object.keys(finns).filter(function (f) { return !med[f]; }));
var ros = las('js/narstrid/arkad_roster.js'), insp = (ros.match(/INSPELADE = \[([\s\S]*?)\];/) || ['', ''])[1].replace(/\/\/.*$/gm, '').match(/'[^']+'/g).map(function (s) { return s.slice(1, -1); });
koll('närstridens påslagna röster finns som filer', insp.filter(function (i) { return !fs.existsSync(path.join(ROT, 'ljud/roster', i + '.mp3')); }), insp.length + ' röster');
koll('kommentatorernas alla repliker är påslagna', man.filter(function (r) { return /^ark_/.test(r.id) && insp.indexOf(r.id.slice(4)) < 0; }).map(function (r) { return r.id; }));
console.log(fel ? '\n' + fel + ' fel.' : '\nAllt gick igenom.');
if (fel) process.exit(1);
