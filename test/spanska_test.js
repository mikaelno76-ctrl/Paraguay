/* Den spanska versionen: es/js följer js/, och ordtolkarna förstår spanska. Kör: node test/spanska_test.js
   Faller den första punkten: kör node verktyg/oversatt.js (se docs/SPRAK.md). */
var fs = require('fs'), path = require('path'), ROT = path.join(__dirname, '..'), fel = 0;
function koll(namn, ok, info) { console.log((ok ? '  ok   ' : '  FEL  ') + namn + (info ? '  (' + info + ')' : '')); if (!ok) fel++; }
function filer(m) { return fs.readdirSync(path.join(ROT, m), { withFileTypes: true }).reduce(function (a, d) { return a.concat(d.isDirectory() ? (d.name === 'lib' ? [] : filer(m + '/' + d.name)) : /\.js$/.test(d.name) && !/^sprak/.test(d.name) ? [m + '/' + d.name] : []); }, []); }      // sprak.js och sprakval.js är desamma på alla språk
var B0 = require('../verktyg/sprak_bas.js'), S = JSON.parse(fs.readFileSync(path.join(ROT, 'es/summor.json'), 'utf8'));
var gamla = filer('js').filter(function (f) { return !fs.existsSync(path.join(ROT, 'es', f)) || S[f] !== B0.summa(fs.readFileSync(path.join(ROT, f), 'utf8')); });
koll('den spanska kopian är byggd efter den senaste ändringen i js/', !gamla.length, gamla.length ? 'kör node verktyg/oversatt.js: ' + gamla.slice(0, 4).join(', ') : '');
globalThis.window = globalThis; globalThis.SPRAK = 'es';
var E = path.join(ROT, 'es', 'js', 'falttag'); ['ft_regler.js', 'ft_ai.js', 'ft_scen.js', 'ft_tal_data.js', 'ft_krig.js', 'ft_chile_manus.js'].forEach(function (f) { require(path.join(E, f)); });
var B = require(path.join(E, 'ft_bord_logik.js')), O = require(path.join(E, 'ft_officer.js')), C = require(path.join(E, 'ft_chile_order.js')), CO = globalThis.FT.CHILE.ORDER; B = B.tolka ? B : globalThis.FT.Bord; O = O.tolka ? O : globalThis.FT.Officer; C = C.tolka ? C : globalThis.FT.ChileOrder;
// orderna till officerarna: de färdiga orderna ska tolkas till samma plan som de är märkta med
['duarte', 'estigarribia'].forEach(function (v) { O.FARDIGA[v].forEach(function (f) { var p = O.tolka(f.text, v); koll('officeren: «' + f.text + '»', p.hallning === f.plan.hallning && (!f.plan.nar || p.nar === f.plan.nar) && (!f.plan.kontakt || p.kontakt === f.plan.kontakt), p.hallning + '/' + p.nar + '/' + p.kontakt + ' mot ' + JSON.stringify(f.plan)); }); });
var o = O.tolka('Retírese esta noche hacia el norte, deje las fogatas encendidas y que la caballería cubra la marcha. No busque combate. Mande exploradores al sur.', 'duarte');
koll('en egen order till Duarte', o.hallning === 'vik' && o.nar === 'natt' && o.list && o.eftertrupp && o.spaning && o.kontakt === 'undvik');
koll('villkoret känns igen', O.tolka('Si es posible, cruce el río', 'estigarribia').villkor === true && O.tolka('Si es posible, cruce el río', 'estigarribia').hallning === 'forena');
// Chile
['dipl', 'strid'].forEach(function (k) { CO[k].fardiga.forEach(function (m, i) { var u = C.tolka(m[1], k), n = CO[k].led.filter(function (l) { return u[l]; }).length; koll('Chile, ' + k + ': ' + m[1].slice(0, 40), i === 0 ? n === 4 : n <= 1, n + ' led'); }); });
// äntringen
function rng(a) { return function () { a = a * 16807 % 2147483647; return a / 2147483647; }; }
var D = B.nytt({ folk: B.ORDNING, vakter: 6, par: 3 }); B.relingen(D);
var t1 = B.tolka('Ramón y Ka\u2019i traban las escotillas, Silvestre toma al guardia de popa, el resto al cabrestante', D);
koll('äntringen: namn, syssla, resten', t1.order.ramon.typ === 'lucka' && t1.order.kai.typ === 'lucka' && t1.order.silvestre.typ === 'vakt' && t1.order.silvestre.mal != null && t1.order.toro.typ === 'ankare' && t1.order.practico.typ === 'ankare' && !t1.order.du && t1.veva == null, JSON.stringify(t1));
var t2 = B.tolka('Toro al cabrestante y empiecen a virar. Yo me encargo del guardia. El práctico les contesta en portugués, después va al timón', D);
koll('äntringen: ankaret, du själv, portugisiska', t2.veva === true && t2.order.du && t2.order.du.typ === 'vakt' && t2.svara === true && t2.order.practico && t2.order.practico.typ === 'roder' && t2.order.toro.typ === 'ankare', JSON.stringify(t2));
var t4 = B.tolka('Kai traba la escotilla de popa y Silvestre me sigue conmigo. No viren todavía', D);
koll('äntringen: luckan i aktern, följ mig, vänta', t4.order.kai.typ === 'lucka' && t4.order.kai.mal === 2 && t4.order.silvestre.typ === 'folj' && t4.veva === false, JSON.stringify(t4));
koll('det obegripliga blir ingen order', !Object.keys(B.tolka('Canten una canción para mamá todos juntos', D).order).length);
// rösterna
var ix = JSON.parse(fs.readFileSync(path.join(ROT, 'ljud/tal/textindex_es.json'), 'utf8')), sv = JSON.parse(fs.readFileSync(path.join(ROT, 'ljud/tal/textindex.json'), 'utf8')), id = {}; Object.keys(sv).forEach(function (k) { id[sv[k]] = 1; });
koll('rösterna pekar på inspelningar som finns', Object.keys(ix).length > 1300 && Object.keys(ix).every(function (k) { return id[ix[k]]; }), Object.keys(ix).length + ' texter');
console.log(fel ? '\n' + fel + ' fel.' : '\nAllt stämmer.'); process.exit(fel ? 1 : 0);
