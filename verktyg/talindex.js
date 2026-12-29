// node verktyg/talindex.js – bygger ljud/tal/textindex.json ur tts/manus.json.
// Indexet går från en repliks svenska text till replikens id, så att spelet kan läsa upp en rad
// som det visar utan att varje ställe i koden behöver känna till id:t (FT.Tal.sagText i ft_tal.js).
// Kör efter tts/exportera.js, när manuset har ändrats.
var fs = require('fs'), path = require('path'), rot = path.join(__dirname, '..');
var man = JSON.parse(fs.readFileSync(path.join(rot, 'tts/manus.json'), 'utf8')), rader = man.rader || man, ut = {}, dubbla = 0;
function norm(t) { return String(t).toLowerCase().replace(/[^a-z0-9åäöéñáíóúü]/g, ''); }
rader.forEach(function (r) { var k = norm(r.sv || r.text); if (k.length < 6) return; if (ut[k] && ut[k] !== r.id) { dubbla++; return; } ut[k] = r.id; });
fs.writeFileSync(path.join(rot, 'ljud/tal/textindex.json'), JSON.stringify(ut));
console.log('ljud/tal/textindex.json: ' + Object.keys(ut).length + ' rader' + (dubbla ? ', ' + dubbla + ' dubbletter hoppades över' : ''));
