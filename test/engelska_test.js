/* Den engelska versionen: en/js följer js/, och ordtolkarna förstår engelska. Kör: node test/engelska_test.js
   Faller den första punkten: kör node verktyg/oversatt.js (se docs/SPRAK.md). */
var fs = require('fs'), path = require('path'), ROT = path.join(__dirname, '..'), fel = 0;
function koll(namn, ok, info) { console.log((ok ? '  ok   ' : '  FEL  ') + namn + (info ? '  (' + info + ')' : '')); if (!ok) fel++; }
function filer(m) { return fs.readdirSync(path.join(ROT, m), { withFileTypes: true }).reduce(function (a, d) { return a.concat(d.isDirectory() ? (d.name === 'lib' ? [] : filer(m + '/' + d.name)) : /\.js$/.test(d.name) && !/^sprak/.test(d.name) ? [m + '/' + d.name] : []); }, []); }      // sprak.js och sprakval.js är desamma på alla språk
var B0 = require('../verktyg/sprak_bas.js'), S = JSON.parse(fs.readFileSync(path.join(ROT, 'en/summor.json'), 'utf8'));
var gamla = filer('js').filter(function (f) { return !fs.existsSync(path.join(ROT, 'en', f)) || S[f] !== B0.summa(fs.readFileSync(path.join(ROT, f), 'utf8')); });
koll('den engelska kopian är byggd efter den senaste ändringen i js/', !gamla.length, gamla.length ? 'kör node verktyg/oversatt.js: ' + gamla.slice(0, 4).join(', ') : '');
// ingen svenska kvar: inga å, ä eller ö i text som visas (namn på guaraní och spanska har andra tecken).
// Byggfrågornas svar i ft_krig.js syns inte i spelet, och mönster är inte text.
var kvar = []; filer('en/js').forEach(function (f) { if (/sidor\.js$/.test(f)) return; var src = fs.readFileSync(path.join(ROT, f), 'utf8'); B0.strangar(src, f, function (x, v, p, pk) { if (!v || B0.logik(x, p, pk) === true || /ft_krig\.js$/.test(f) && p.type === 'Property' && p.key.name === 'svar' && v.length > 90 || /^\S*[\[\]^|]\S*$/.test(v)) return; B0.bitar(v).forEach(function (b) { if (/[åäöÅÄÖ]/.test(b.t) && /[a-zåäö]{3}/.test(b.t) && !/^(ridå|trä)$|^[a-zåäö_]+$/.test(b.t)) kvar.push(f.replace(/^en\/js\//, '') + ': ' + b.t.slice(0, 50)); }); }); });
koll('ingen svensk text står kvar i de engelska filerna', !kvar.length, kvar.slice(0, 5).join(' | '));
globalThis.window = globalThis; globalThis.SPRAK = 'en';
var E = path.join(ROT, 'en', 'js', 'falttag'); ['ft_regler.js', 'ft_ai.js', 'ft_scen.js', 'ft_tal_data.js', 'ft_krig.js', 'ft_chile_manus.js'].forEach(function (f) { require(path.join(E, f)); });
var B = require(path.join(E, 'ft_bord_logik.js')), O = require(path.join(E, 'ft_officer.js')), C = require(path.join(E, 'ft_chile_order.js')), CO = globalThis.FT.CHILE.ORDER; B = B.tolka ? B : globalThis.FT.Bord; O = O.tolka ? O : globalThis.FT.Officer; C = C.tolka ? C : globalThis.FT.ChileOrder;
// orderna till officerarna: de färdiga orderna ska tolkas till samma plan som de är märkta med
['duarte', 'estigarribia'].forEach(function (v) { O.FARDIGA[v].forEach(function (f) { var p = O.tolka(f.text, v); koll('officeren: "' + f.text + '"', p.hallning === f.plan.hallning && (!f.plan.nar || p.nar === f.plan.nar) && (!f.plan.kontakt || p.kontakt === f.plan.kontakt), p.hallning + '/' + p.nar + '/' + p.kontakt + ' mot ' + JSON.stringify(f.plan)); }); });
var o = O.tolka('Withdraw northwards tonight, leave the fires burning and let the cavalry cover the march. Do not give battle. Send scouts to the south.', 'duarte');
koll('en egen order till Duarte', o.hallning === 'vik' && o.nar === 'natt' && o.list && o.eftertrupp && o.spaning && o.kontakt === 'undvik', JSON.stringify(o));
koll('villkoret känns igen', O.tolka('If possible, cross the river', 'estigarribia').villkor === true && O.tolka('If possible, cross the river', 'estigarribia').hallning === 'forena');
koll('att gräva är inte att stå kvar', O.tolka('Stay where you are and dig in behind the stream at once', 'duarte').hallning === 'grav');
// Chile
['dipl', 'strid'].forEach(function (k) { CO[k].fardiga.forEach(function (m, i) { var u = C.tolka(m[1], k), n = CO[k].led.filter(function (l) { return u[l]; }).length; koll('Chile, ' + k + ': ' + m[1].slice(0, 40), i === 0 ? n === 4 : n <= 1, n + ' led'); }); });
// äntringen
var D = B.nytt({ folk: B.ORDNING, vakter: 6, par: 3 }); B.relingen(D);
var t1 = B.tolka('Ramón and Ka\u2019i wedge the hatches, Silvestre takes the guard in the stern, the rest to the capstan', D);
koll('äntringen: namn, syssla, resten', t1.order.ramon.typ === 'lucka' && t1.order.kai.typ === 'lucka' && t1.order.silvestre.typ === 'vakt' && t1.order.silvestre.mal != null && t1.order.toro.typ === 'ankare' && t1.order.practico.typ === 'ankare' && !t1.order.du && t1.veva == null, JSON.stringify(t1));
var t2 = B.tolka('Toro to the capstan and start cranking. I will deal with the guard. The pilot answers them in Portuguese, then he takes the helm', D);
koll('äntringen: ankaret, du själv, portugisiska', t2.veva === true && t2.order.du && t2.order.du.typ === 'vakt' && t2.svara === true && t2.order.practico && t2.order.practico.typ === 'roder' && t2.order.toro.typ === 'ankare', JSON.stringify(t2));
var t4 = B.tolka('Kai wedges the stern hatch and Silvestre follows me. Do not weigh anchor yet', D);
koll('äntringen: luckan i aktern, följ mig, vänta', t4.order.kai.typ === 'lucka' && t4.order.kai.mal === 2 && t4.order.silvestre.typ === 'folj' && t4.veva === false, JSON.stringify(t4));
koll('det obegripliga blir ingen order', !Object.keys(B.tolka('Sing a song for mother all together', D).order).length);
// rösterna
var ix = JSON.parse(fs.readFileSync(path.join(ROT, 'ljud/tal/textindex_en.json'), 'utf8')), sv = JSON.parse(fs.readFileSync(path.join(ROT, 'ljud/tal/textindex.json'), 'utf8')), id = {}, med = {}; Object.keys(sv).forEach(function (k) { id[sv[k]] = 1; }); Object.keys(ix).forEach(function (k) { med[ix[k]] = 1; });
koll('rösterna pekar på inspelningar som finns', Object.keys(ix).every(function (k) { return id[ix[k]]; }), Object.keys(ix).length + ' texter');
koll('nästan alla inspelade rader går att hitta på den engelska texten', Object.keys(med).length >= 0.95 * Object.keys(id).length, Object.keys(med).length + ' av ' + Object.keys(id).length);
console.log(fel ? '\n' + fel + ' fel.' : '\nAllt stämmer.'); process.exit(fel ? 1 : 0);
