// node verktyg/oversatt.js – bygger den spanska versionen.
// Svenskan i js/ och i html-filerna är källan. Översättningen står i sprak/es.json (text → text) och sprak/es_kort.json
// (korta ord, per fil: hela strängen, '§ord' när ordet står med blanktecken runt, '=ord' för en bit av en sträng, '?ord' bara i villkor ? a : b, '(ord' bara som argument i ett anrop, 'nyckel:ord' bara som värde på den nyckeln). Ut kommer es/js/… (samma filer med spanska strängar), es/js/sidor.js (sidornas fasta text)
// och ljud/tal/textindex_es.json (så att rösterna hittas på den spanska texten).
// Kör efter varje ändring av en text eller en js-fil. --brist skriver ut det som saknar översättning.
'use strict';
var B = require('./sprak_bas.js'), fs = require('fs'), path = require('path'); process.chdir(B.rot);
var ES = JSON.parse(fs.readFileSync('sprak/es.json', 'utf8')), KORT = JSON.parse(fs.readFileSync('sprak/es_kort.json', 'utf8')), brist = {}, antal = 0, hoppa = /^(js\/sprak\.js|index\.html)$/;
function esc(s, q) { return q + s.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/\r/g, '\\r').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029').split(q).join('\\' + q) + q; }
function mall(s) { return s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${'); }
function helt(v, f, p) { var k = KORT[f] || {}, a = KORT['*'] || {}; if (p && p.type === 'ConditionalExpression' && k.hasOwnProperty('?' + v)) return k['?' + v]; if (p && p.type === 'Property' && p.key && k.hasOwnProperty(p.key.name + ':' + v)) return k[p.key.name + ':' + v]; if (p && p.type === 'CallExpression' && k.hasOwnProperty('(' + v)) return k['(' + v]; return k.hasOwnProperty(v) ? k[v] : a.hasOwnProperty(v) ? a[v] : null; }
var MAN = { jan: 'enero', feb: 'febrero', mar: 'marzo', apr: 'abril', maj: 'mayo', jun: 'junio', jul: 'julio', aug: 'agosto', sep: 'septiembre', okt: 'octubre', nov: 'noviembre', dec: 'diciembre' };
function datum(v) {      // '16–23 april 1866' → '16–23 de abril de 1866'
  var m = /^(\d+(?:–\d+)? )?(januari|februari|mars|april|maj|juni|juli|augusti|september|oktober|november|december|jan|feb|mar|apr|jun|jul|aug|sep|okt|nov|dec)( \d{4})?$/.exec(v); if (!m || !(m[1] || m[3])) return null;
  var lang = m[2].length > 3 || m[2] === 'maj', n = MAN[m[2].slice(0, 3)]; if (!lang) return (m[1] || '') + n.slice(0, 3) + (m[3] || ''); return (m[1] ? m[1] + 'de ' : '') + n + (m[3] ? ' de' + m[3] : '');
}
function overs(v, f, p) {      // en hel sträng
  var h = helt(v, f, p) || datum(v); if (h != null) return h;
  var b = B.bitar(v), ut = '', i = 0, k = KORT[f] || {}, a = KORT['*'] || {};
  b.forEach(function (x) { var t = ES.hasOwnProperty(x.t) ? ES[x.t] : (v.trim() !== v || v.length > x.n) && k.hasOwnProperty('§' + x.t) ? k['§' + x.t] : null; if (k.hasOwnProperty('=' + x.t)) t = k['=' + x.t]; if (t == null) { if (B.sokert(x.t) && (B.text(x.t) || /^\. ?[A-ZÅÄÖ]/.test(x.t))) (brist[f] = brist[f] || {})[x.t] = 1; return; } ut += v.slice(i, x.i) + t; i = x.i + x.n; antal++; });
  return ut + v.slice(i);
}
function kod(src, f) {
  var byt = [];
  B.strangar(src, f, function (x, v, p, pk, tpl) {
    if (!v || (f === 'js/falttag/ft_krig.js' && p.type === 'Property' && p.key.name === 'svar' && v.length > 90)) return;      // byggfrågornas svar syns inte i spelet
    var l = B.logik(x, p, pk), n;
    if (l) { if (l === true && !(p.type === 'BinaryExpression')) return; n = helt(v, f); if (n == null && /[åäöÅÄÖ]|\s/.test(v) && ES.hasOwnProperty(v)) n = ES[v]; if (n == null) return; }      // jämförelser följer med när just den strängen är översatt
    else n = overs(v, f, p);
    if (n === v) return;
    byt.push([x.start, x.end, tpl ? mall(n) : esc(n, src[x.start])]);
  });
  byt.sort(function (a, b) { return b[0] - a[0]; }).forEach(function (b) { src = src.slice(0, b[0]) + b[2] + src.slice(b[1]); });
  return src;
}
function skriv(f, s) { fs.mkdirSync(path.dirname(f), { recursive: true }); if (!fs.existsSync(f) || fs.readFileSync(f, 'utf8') !== s) fs.writeFileSync(f, s); }
var sidor = {}, summor = {}, n = 0;
function avk(t) { return t.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&laquo;/g, '«').replace(/&raquo;/g, '»').replace(/&nbsp;/g, '\u00a0').replace(/&quot;/g, '"').replace(/&middot;/g, '·').replace(/&ndash;/g, '–').replace(/&hellip;/g, '…').replace(/\s+/g, ' ').trim(); }
B.filer().forEach(function (f) {
  if (hoppa.test(f)) return; var src = fs.readFileSync(f, 'utf8');
  if (/\.html$/.test(f)) { B.html(src).forEach(function (b) { var k = KORT[f] || {}, t = ES[b.t] != null ? ES[b.t] : k[b.t]; if (t == null) { if (B.text(b.t) && B.sokert(b.t)) (brist[f] = brist[f] || {})[b.t] = 1; return; } if (t !== b.t) sidor[avk(b.t)] = avk(t); }); return; }
  skriv('es/' + f, kod(src, f)); summor[f] = B.summa(src); n++;
});
skriv('es/js/sidor.js', '// Byggd av verktyg/oversatt.js. Ändra i sprak/es.json i stället.\nwindow.SPRAK_SIDA = ' + JSON.stringify(sidor) + ';\n');
skriv('es/summor.json', JSON.stringify(summor, null, 0).replace(/,/g, ',\n') + '\n');      // test/spanska_test.js ser på dem om es/ är gammalt
// rösterna: samma id, uppslagna på den spanska texten
var man = JSON.parse(fs.readFileSync('tts/manus.json', 'utf8')).rader, sv = JSON.parse(fs.readFileSync('ljud/tal/textindex.json', 'utf8')), ids = {}, ix = {}; Object.keys(sv).forEach(function (k) { ids[sv[k]] = 1; });
man.forEach(function (r) { if (!ids[r.id]) return; [r.sprak === 'es' ? r.text : r.es, r.sv && ES[r.sv]].forEach(function (t) { var k = t && B.norm(t); if (k && k.length >= 6 && !ix[k]) ix[k] = r.id; }); });
skriv('ljud/tal/textindex_es.json', JSON.stringify(ix));
var kvar = 0, tecken = 0; Object.keys(brist).forEach(function (f) { var a = Object.keys(brist[f]); kvar += a.length; tecken += a.join('').length; });
console.log(n + ' filer, ' + antal + ' bitar översatta, ' + Object.keys(sidor).length + ' i sidorna, ' + Object.keys(ix).length + ' röster. Saknas: ' + kvar + ' bitar (' + tecken + ' tecken).');
if (process.argv.indexOf('--brist') >= 0) Object.keys(brist).forEach(function (f) { console.log('## ' + f); Object.keys(brist[f]).forEach(function (t) { console.log(t); }); });
