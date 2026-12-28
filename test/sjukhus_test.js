/* Sjukhuset i Piribebuy: manuset och scenen hänger ihop. node test/sjukhus_test.js
   Scenen har inga regler att räkna på (den går inte att misslyckas), så det som prövas här
   är att varje rad scenen visar finns i manuset, att ingen rad i manuset blir över, att
   rösterna har en roll, och att skaparens egna repliker står ordagrant. */
var path = require('path'), fs = require('fs'), JS = path.join(__dirname, '..', 'js', 'falttag');
require(path.join(JS, 'ft_tal_data.js')); require(path.join(JS, 'ft_sjukhus_manus.js'));
var FT = globalThis.FT, SJ = FT.SJUKHUS, R = SJ.rader, kod = fs.readFileSync(path.join(JS, 'ft_sjukhus.js'), 'utf8');
var fel = 0;
function koll(namn, ok, info) { console.log((ok ? '  ok   ' : '  FEL  ') + namn + (info ? '  (' + info + ')' : '')); if (!ok) fel++; }

console.log('== Manuset ==');
var nycklar = Object.keys(R);
koll('manuset har rader', nycklar.length >= 55, nycklar.length + ' rader');
var trasiga = nycklar.filter(function (k) { var r = R[k]; return !Array.isArray(r) || typeof r[1] !== 'string' || !r[1].trim() || /\s{2,}/.test(r[1]) || (r[0] !== null && typeof r[0] !== 'string'); });
koll('varje rad är [vem, text, …] med en hel text', !trasiga.length, trasiga.join(', '));
var utanRoll = nycklar.filter(function (k) { var v = R[k][0]; return v && !(SJ.roller[v] && FT.TAL.roller[SJ.roller[v]]); });
koll('alla som talar har en röst i röstmanuset', !utanRoll.length, utanRoll.join(', '));
var langa = nycklar.filter(function (k) { return R[k][1].length > 150; });
koll('ingen rad är längre än 150 tecken (den ska få plats i rutan på en telefon)', !langa.length, langa.map(function (k) { return k + ' ' + R[k][1].length; }).join(', '));
var pt = nycklar.filter(function (k) { return R[k][2]; });
koll('replikerna på portugisiska har svensk text', pt.length === 2 && pt.every(function (k) { return R[k][2].length > 5; }), pt.join(', '));

console.log('== Scenen ==');
// nycklar som scenen använder: i stegen (rader: [...]), i bakvägens texter, omfamningen, Rojas repliker och raden till den minsta
var anvanda = {};
(kod.match(/rader: \[[^\]]*\]/g) || []).forEach(function (m) { (m.match(/'([a-z0-9]+)'/g) || []).forEach(function (q) { anvanda[q.slice(1, -1)] = 1; }); });
['VTEXT', 'FRAD', 'RREP'].forEach(function (n) { var m = kod.match(new RegExp(n + ' = ([^;]*);')); if (m) (m[1].match(/'([a-z0-9]+)'/g) || []).forEach(function (q) { anvanda[q.slice(1, -1)] = 1; }); });
(kod.match(/S\.mellan = '([a-z0-9]+)'/g) || []).forEach(function (m) { anvanda[m.match(/'([a-z0-9]+)'/)[1]] = 1; });
var saknas = Object.keys(anvanda).filter(function (k) { return !R[k]; }), over = nycklar.filter(function (k) { return !anvanda[k]; });
koll('scenen använder många rader', Object.keys(anvanda).length >= 55, Object.keys(anvanda).length + ' nycklar');
koll('varje rad som scenen visar finns i manuset', !saknas.length, saknas.join(', '));
koll('ingen rad i manuset blir över', !over.length, over.join(', '));
var hak = (kod.match(/var HAK = \{(.*?)\};/) || ['', ''])[1].match(/([a-z0-9]+): function/g) || [];
koll('det som händer vid en viss rad pekar på rader som finns', hak.length > 0 && hak.every(function (h) { return R[h.split(':')[0]]; }), hak.join(' '));
koll('scenen kan inte misslyckas: slutet ger alltid ett betyg, utan medalj', /M\.klar\(\{ grad: 'seger', tyst: true/.test(kod));

console.log('== Skaparens egna ord ==');
koll('löftet står ordagrant', R.lofte1[1] === 'Du kommer aldrig mer att drabbas av orättvisor i hela ditt liv.' && R.lofte2[1] === 'Det får ske över min döda kropp.' && R.lofte3[1] === 'Jag tar hand om dig, vad som än händer.');
koll('det är Villalba som lovar', R.lofte1[0] === 'villalba' && R.lofte2[0] === 'villalba' && R.lofte3[0] === 'villalba');
koll('Rojas säger "Ur vägen."', R.rojas1[0] === 'rojas' && R.rojas1[1] === 'Ur vägen.');
koll('Rojas har aldrig slagits rent', /aldrig har slagits rent en enda dag/.test(R.rojas3[1]));
koll('Takeda bär ett barn över var axel', /över var axel/.test(R.vag4[1]));
koll('soldaterna ljuger att sjukhuset var tomt', /Sjukhuset var tomt/.test(R.lager2[1]) && R.lager2[0] === 'sergeant');
koll('lögnen blir sann', /var det sant/.test(R.tom[1]));
koll('ingen rad förhärligar eller pekar ut: varken "hjälte" eller "fega"', !nycklar.some(function (k) { return /hjält|fega |feg\b/i.test(R[k][1]); }));

console.log(fel ? '\n' + fel + ' FEL' : '\nAllt gick igenom.');
process.exit(fel ? 1 : 0);
