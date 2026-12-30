/* Prov för lägerelden. Kör: node test/eld_test.js
   Närstriden om åskstenen är en berättelse vid en lägereld (js/aventyr/av_final.js, av_eld.js, av_manus.js).
   Provet kontrollerar att alla sex kan berätta, att orden hänger ihop med röstmanuset, och att Rojas avbrott
   hos Villalba bara finns när elden finns: arkaden och den fria närstriden ska vara som förut. */
'use strict';
var fs = require('fs'), path = require('path'), ROT = path.join(__dirname, '..');
function las(f) { return fs.readFileSync(path.join(ROT, f), 'utf8'); }
var fel = 0;
function koll(namn, ok, info) { console.log((ok ? '  ok   ' : '  FEL  ') + namn + (info ? '  (' + info + ')' : '')); if (!ok) fel++; }
globalThis.window = globalThis; globalThis.AV = {};
require(path.join(ROT, 'js/aventyr/av_manus.js'));
var MA = globalThis.AV.MANUS, E = MA.eld, VEM = globalThis.AV.VEM, SEX = ['rojas', 'bloom', 'gomez', 'villalba', 'arandu', 'takeda'];

koll('alla sex säger något i inledningen, en gång var', E.intro.length === 6 && SEX.every(function (k) { return E.intro.filter(function (r) { return r[0] === k; }).length === 1; }));
koll('var och en har ett skryt, en början och ett slut', SEX.every(function (k) { return E.skryt[k] && E.borjan[k] && E.borjan[k].length >= 2 && E.slut[k] && E.slut[k].length >= 2; }));
koll('den som berättar börjar själv, och någon annan säger emot', SEX.every(function (k) { return E.borjan[k][0][0] === k && E.borjan[k].some(function (r) { return r[0] !== k; }); }));
koll('efteråt säger någon annan sitt först', SEX.every(function (k) { return E.slut[k][0][0] !== k; }));
var alla = E.intro.concat(E.sist); SEX.forEach(function (k) { alla = alla.concat(E.borjan[k], E.slut[k]); });
koll('alla som talar vid elden finns bland rollerna', alla.every(function (r) { return VEM[r[0]] && r[1] && r[1].length > 3; }), alla.length + ' repliker');
koll('kortet säger att det är skryt och inget för barn', /skryt/.test(E.text.join(' ')) && /inget för barn/.test(E.text.join(' ')) && E.rubrik && E.sant);
var rep = MA.allaRepliker(), eld = rep.filter(function (r) { return /^ask_eld_/.test(r.id); }), ids = {}; rep.forEach(function (r) { ids[r.id] = (ids[r.id] || 0) + 1; });
koll('eldens repliker står i röstmanuset med egna id', eld.length >= 38 && Object.keys(ids).every(function (k) { return ids[k] === 1; }), eld.length + ' repliker');
koll('varje replik vid elden hittar sitt id på texten', alla.every(function (r) { return /^ask_/.test(MA.tal(r[1]) || ''); }));

var fin = las('js/aventyr/av_final.js'), bas = las('js/aventyr/av_bas.js'), vil = las('js/narstrid/elite_melee_villalba.js'), ros = las('js/narstrid/arkad_roster.js'), lage = las('js/narstrid/arkad_lage.js');
koll('elden laddas före slutet', /'av_eld', 'av_final'/.test(bas) && fs.existsSync(path.join(ROT, 'js/aventyr/av_eld.js')));
koll('ramen gäller uppdraget, inte den fria närstriden eller övningen', /o\.ovning \? ovKort : o\.strid \? val : vidElden/.test(fin) && /ram = !o\.strid/.test(fin) && /ram = !AV\.lage\(\)\.strid/.test(fin));
koll('striden vet om elden bara medan den pågår', /EM\.lagereld = vald/.test(fin) && /EM\.lagereld = null; EM\._eld = null/.test(fin) && !/lagereld/.test(lage));
koll('det går att slippa skrytet och få veta hur det gick', /t: E\.sant, f: beratta/.test(fin) && MA.beratta.length >= 2);

// Rojas avbrott hos Villalba
var eldText = {}; (vil.match(/const ELD = \{[\s\S]*?\n    \};/) || [''])[0].replace(/(\w+): '((?:[^'\\]|\\.)*)'/g, function (_, k, t) { eldText[k] = t; });
var par = { r1: 'eld_rojas_1', v1: 'eld_villalba_1', r2: 'eld_rojas_2', v2: 'eld_villalba_2', v3: 'eld_villalba_3' };
koll('de fem replikerna står likadant i stridskoden och i röstlistan', Object.keys(par).length === 5 && Object.keys(par).every(function (k) { return eldText[k] && ros.indexOf(par[k] + ": { vem: '" + (k[0] === 'r' ? 'rojas' : 'villalba') + "', sprak: 'es', tal: '" + eldText[k] + "'") > 0; }));
koll('undertextraderna 60 till 64 pekar på dem', [60, 61, 62, 63, 64].every(function (n, i) { return ros.indexOf('POMB_IDS[' + n + "] = '" + par[Object.keys(par)[i]] + "'") > 0; }) && /60: \{ g: '', e: '«' \+ ELD\.r1/.test(vil));
koll('avbrottet kommer före monologen och hotet före hennes utbrott', /t: 41\.0, run: \(\) => medEld\(S, 'fore'/.test(vil) && /t: 74\.4, run: \(\) => medEld\(S, 'efter'/.test(vil));
koll('utan lägereld går scenen som förut', /if \(!S\.lagereld\) \{ fn\(\); return; \}/.test(vil) && /if \(this\._eld\) \{ eldSteg/.test(vil));
koll('avbrottet väntar tills den som talar är klar', /function eldSteg[\s\S]*?karaktarPratarSedan\(0\)[\s\S]*?return; \}\s*e\.tid \+= dt/.test(vil));
koll('de fem inspelade replikerna finns som filer och är påslagna', Object.keys(par).every(function (k) { return fs.existsSync(path.join(ROT, 'ljud/roster/' + par[k] + '.mp3')) && new RegExp("INSPELADE = \\[[\\s\\S]*?'" + par[k] + "'[\\s\\S]*?\\];").test(ros); }));
koll('Rojas säger två saker och Villalba tre, i rätt ordning', /fore: \{[^}]*rad: 60[^}]*vem: 'rojas'[\s\S]*?rad: 61[^}]*vem: 'villalba'[\s\S]*?rad: 62[^}]*vem: 'rojas'/.test(vil) && /efter: \{[^}]*rad: 63[^}]*vem: 'villalba'[\s\S]*?rad: 64[^}]*vem: 'villalba'/.test(vil));
koll('arkadens röstmanus har de fem nya filerna', ['eld_rojas_1', 'eld_villalba_1', 'eld_rojas_2', 'eld_villalba_2', 'eld_villalba_3'].every(function (id) { return las('docs/ROSTMANUS_arkad.md').indexOf('`' + id + '.mp3`') > 0; }));

console.log(fel ? '\n' + fel + ' fel.' : '\nAllt gick igenom.');
if (fel) process.exit(1);
