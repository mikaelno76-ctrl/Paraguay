/* Prov för momentkatalogen. Kör: node test/moment_test.js
   MOMENT.md är det som agenter och människor går efter när de arbetar med ett moment i taget.
   Provet kontrollerar att katalogen och spelet säger samma sak:
   - varje adress med ?moment= pekar på ett namn som direktstarten (ft_direkt.js) känner till,
   - varje moment i momentskalet (FT.Mo.FILER) står i katalogen,
   - varje slag i katalogen finns, och varje fil som katalogen nämner finns i repot. */
'use strict';
var fs = require('fs'), path = require('path'), ROT = path.join(__dirname, '..');
function las(f) { return fs.readFileSync(path.join(ROT, f), 'utf8'); }
var fel = 0;
function koll(namn, ok, info) { console.log((ok ? '  ok   ' : '  FEL  ') + namn + (info ? '  (' + info + ')' : '')); if (!ok) fel++; }

var kat = las('MOMENT.md'), mo = las('js/falttag/ft_mo.js'), dir = las('js/falttag/ft_direkt.js'), html = las('falttag.html');
var filer = (mo.match(/Mo\.FILER = \{[\s\S]*?\};/) || [''])[0], skal = [], m, re = /(\w+): (?:\[|PRAT)/g;
while ((m = re.exec(filer))) skal.push(m[1]);
var egnaBlock = (dir.match(/var EGNA = \{[\s\S]*?\n\};/) || [''])[0], egna = [], re2 = /\n  (\w+): function/g;
while ((m = re2.exec(egnaBlock))) egna.push(m[1]);
koll('momentskalet och direktstarten går att läsa', skal.length >= 20 && egna.length >= 8, skal.length + ' moment i skalet, ' + egna.length + ' egna starter');
koll('direktstarten laddas sist på krigssidan', /ft_direkt\.js'\)<\/script>\s*<\/body>/.test(html));

var adr = [], re3 = /`falttag\.html\?moment=([a-z_0-9]+)[^`]*`/g; while ((m = re3.exec(kat))) adr.push(m[1]);
var okanda = adr.filter(function (a) { return skal.indexOf(a) < 0 && egna.indexOf(a) < 0; });
koll('varje adress i katalogen pekar på ett moment som finns', adr.length >= 30 && !okanda.length, adr.length + ' adresser' + (okanda.length ? ', okända: ' + okanda.join(' ') : ''));
var utan = skal.concat(egna).filter(function (n) { return adr.indexOf(n) < 0; });
koll('varje moment som går att starta står i katalogen', !utan.length, utan.join(' '));

require(path.join(ROT, 'js/falttag/ft_regler.js')); require(path.join(ROT, 'js/falttag/ft_ai.js')); require(path.join(ROT, 'js/falttag/ft_scen.js'));
var SCEN = globalThis.FT.SCEN, slag = [], rad = (kat.match(/\| `falttag\.html\?slag=[^|]*\|/) || [''])[0];
rad.replace(/`(?:falttag\.html\?slag=)?([a-z_0-9]+)`/g, function (_, s) { slag.push(s); });
var spelbara = Object.keys(SCEN).filter(function (k) { return !SCEN[k].ovning; });
koll('slagen i katalogen är de som går att spela', slag.length === spelbara.length && slag.every(function (s) { return SCEN[s] && !SCEN[s].ovning; }), slag.join(' '));

var namn = [], re5 = /`((?:js\/)?[a-z_0-9\/]+\.js)`/g; while ((m = re5.exec(kat))) if (namn.indexOf(m[1]) < 0) namn.push(m[1]);
var saknas = namn.filter(function (f) { return !['', 'js/falttag/', 'js/aventyr/', 'js/narstrid/'].some(function (d) { return fs.existsSync(path.join(ROT, d + f)); }); });
koll('varje fil som katalogen nämner finns', namn.length >= 50 && !saknas.length, namn.length + ' filer' + (saknas.length ? ', saknas: ' + saknas.join(' ') : ''));
var sidor = [], re6 = /`([a-z_]+\.html)/g; while ((m = re6.exec(kat))) if (sidor.indexOf(m[1]) < 0) sidor.push(m[1]);
koll('varje sida som katalogen nämner finns', sidor.every(function (s) { return fs.existsSync(path.join(ROT, s)); }), sidor.join(' '));

var ag = las('AGENTS.md');
koll('regelfilen pekar på katalogen och nämner proven', ag.indexOf('MOMENT.md') >= 0 && ag.indexOf('test/*.js') >= 0);

console.log(fel ? '\n' + fel + ' fel.' : '\nAllt gick igenom.');
if (fel) process.exit(1);
