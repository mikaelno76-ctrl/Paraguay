// node verktyg/oversatt.js – bygger de översatta versionerna: spanska (es/) och engelska (en/).
// Svenskan i js/ och i html-filerna är källan. Översättningen står för varje språk i sprak/<språk>.json (text → text) och
// sprak/<språk>_kort.json (korta ord, per fil: hela strängen, '§ord' när ordet står med blanktecken runt, '=ord' för en bit av en sträng,
// '?ord' bara i villkor ? a : b ('?+ord' bara i första grenen och '?-ord' bara i andra, när svenskan har samma ord i ental och flertal),
// '(ord' bara som argument i ett anrop ('(1:ord' bara som anropets andra argument, räknat från noll), 'nyckel:ord' bara som värde på den nyckeln).
// Ut kommer <språk>/js/… (samma filer med översatta strängar), <språk>/js/sidor.js (sidornas fasta text)
// och ljud/tal/textindex_<språk>.json (så att rösterna hittas på den översatta texten).
// Kör efter varje ändring av en text eller en js-fil. --brist skriver ut det som saknar översättning.
// node verktyg/oversatt.js es bygger bara spanskan, node verktyg/oversatt.js en bara engelskan.
'use strict';
var B = require('./sprak_bas.js'), fs = require('fs'), path = require('path'); process.chdir(B.rot);
var hoppa = /^(js\/sprak\.js|index\.html)$/;
function esc(s, q) { return q + s.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/\r/g, '\\r').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029').split(q).join('\\' + q) + q; }
function mall(s) { return s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${'); }
function skriv(f, s) { fs.mkdirSync(path.dirname(f), { recursive: true }); if (!fs.existsSync(f) || fs.readFileSync(f, 'utf8') !== s) fs.writeFileSync(f, s); }
function avk(t) { return t.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&laquo;/g, '«').replace(/&raquo;/g, '»').replace(/&nbsp;/g, '\u00a0').replace(/&quot;/g, '"').replace(/&middot;/g, '·').replace(/&ndash;/g, '–').replace(/&hellip;/g, '…').replace(/\s+/g, ' ').trim(); }

// Datum skrivs olika: '16–23 april 1866' → '16–23 de abril de 1866' på spanska och '16–23 April 1866' på engelska
var DATUM = /^(\d+(?:–\d+)? )?(januari|februari|mars|april|maj|juni|juli|augusti|september|oktober|november|december|jan|feb|mar|apr|jun|jul|aug|sep|okt|nov|dec)( \d{4})?$/;
var MAN = {
  es: { jan: 'enero', feb: 'febrero', mar: 'marzo', apr: 'abril', maj: 'mayo', jun: 'junio', jul: 'julio', aug: 'agosto', sep: 'septiembre', okt: 'octubre', nov: 'noviembre', dec: 'diciembre' },
  en: { jan: 'January', feb: 'February', mar: 'March', apr: 'April', maj: 'May', jun: 'June', jul: 'July', aug: 'August', sep: 'September', okt: 'October', nov: 'November', dec: 'December' }
};
var DATUMEN = {
  es: function (v) {
    var m = DATUM.exec(v); if (!m || !(m[1] || m[3])) return null;
    var lang = m[2].length > 3 || m[2] === 'maj', n = MAN.es[m[2].slice(0, 3)]; if (!lang) return (m[1] || '') + n.slice(0, 3) + (m[3] || ''); return (m[1] ? m[1] + 'de ' : '') + n + (m[3] ? ' de' + m[3] : '');
  },
  en: function (v) {
    var m = DATUM.exec(v); if (!m || !(m[1] || m[3])) return null;
    var lang = m[2].length > 3 || m[2] === 'maj', n = MAN.en[m[2].slice(0, 3)]; return (m[1] || '') + (lang ? n : n.slice(0, 3)) + (m[3] || '');
  }
};

// Rösterna talar spanska. På ett annat språk än spanska visas översättningen av den svenska texten, och rösten ska hittas på den.
// En inspelad rad är inte alltid en hel text i spelet: den kan vara replikerna i ett stycke (det som står inom citattecken),
// berättelsen runt replikerna, några av styckets meningar eller en mening som spelet sätter ihop av bitar och ett namn.
// rostText(ORD, KORT) ger en funktion (svensk rad, radens nyckel i det svenska indexet) → den översatta texten, eller null.
function rostText(ORD, KORT) {
  var CIT = /"[^"]*"|«[^»]*»|”[^”]*”|“[^”]*”/g, CIT2 = /"[^"]*"|«[^»]*»/g;      // CIT2 är det ft_tal.js läser som citat
  function citat(t, re) { return (t.match(re) || []).map(function (x) { return x.slice(1, -1); }).join(' '); }
  function utan(t, re) { return t.replace(re, ' '); }
  function men(s) { var ut = [], re = new RegExp(CIT.source, 'g'), i = 0, m; function b(t) { t.split(/(?<=[.!?…:])\s+(?=[A-ZÅÄÖÉÁÍÓÚÑ¡¿–"«(”“])/).forEach(function (x) { if (/[A-Za-zåäö0-9]/.test(x)) ut.push(x); }); }
    while ((m = re.exec(s))) { if (m.index > i) b(s.slice(i, m.index)); ut.push(m[0].slice(1, -1)); i = m.index + m[0].length; } if (i < s.length) b(s.slice(i)); return ut; }
  var hel = {}, cit = {}, ber = {}, del = {}, K = Object.keys(ORD);
  K.forEach(function (k) { var n = B.norm(k); if (n.length >= 4 && !hel[n]) hel[n] = k; if (!CIT.test(k)) return; CIT.lastIndex = 0; var c = B.norm(citat(k, CIT)), u = B.norm(utan(k, CIT)); if (c.length >= 4 && c !== n && !cit[c]) cit[c] = k; if (u.length >= 4 && u !== n && !ber[u]) ber[u] = k; });
  K.forEach(function (k) { var s = men(k.replace(/<[^>]*>/g, ' ')); if (s.length < 2 || s.length > 40) return; var ns = s.map(B.norm); for (var i = 0; i < s.length; i++) { var acc = ''; for (var j = i; j < s.length; j++) { acc += ns[j]; if (i === 0 && j === s.length - 1) break; if (acc.length >= 6 && !del[acc]) del[acc] = [k, i, j, s.length]; } } });
  // korta bitar ur kortfilen, för rader som spelet sätter ihop: 'Luckan i ' + 'fören' + ' är kilad.'
  var EXTRA = {}; Object.keys(KORT).forEach(function (f) { Object.keys(KORT[f]).forEach(function (k) { var t = k.replace(/^[§=?(]|^\(\d:|^\?[+-]/, '').trim(), v = String(KORT[f][k]).trim(); if (/^[A-Za-zåäöÅÄÖ][A-Za-zåäöÅÄÖ ]*$/.test(t) && !ORD[t] && !EXTRA[t] && v) EXTRA[t] = v; }); });
  function hopsatt(T) { var ord = T.split(/\s+/), ut = [], i = 0, kanda = 0, okanda = [];
    while (i < ord.length) { var hit = null; for (var j = ord.length; j > i; j--) { var bit = ord.slice(i, j).join(' '), ren = bit.replace(/[.!?,:]+$/, ''), slut = bit.slice(ren.length);
        if (j - i >= 2 && ORD.hasOwnProperty(bit)) { hit = [j, ORD[bit]]; break; } if (j - i >= 2 && ORD.hasOwnProperty(ren)) { hit = [j, ORD[ren] + slut]; break; } if (j - i === 1 && EXTRA[ren]) { hit = [j, EXTRA[ren] + slut]; break; } if (j - i === 1 && ren.length > 4 && ORD.hasOwnProperty(ren)) { hit = [j, ORD[ren] + slut]; break; } }
      if (hit) { ut.push(hit[1]); kanda += hit[0] - i; i = hit[0]; } else { okanda.push(ord[i]); ut.push(ord[i]); i++; } }
    return kanda >= 2 && okanda.length <= 1 && okanda.every(function (w) { return /^[A-ZÁÉÍÓÚÑ][a-záéíóúñ\u2019']+[.!?,]?$/.test(w) && !/^(En|Ett|De|Det|Den|Allt|Alla|Och|Men|Bara|Utan|Inte|Här|Där|När|Nu)[.!?,]?$/.test(w); }) ? ut.join(' ') : null; }
  return function (svText, n) {
    if (svText && ORD[svText]) return ORD[svText]; if (hel[n]) return ORD[hel[n]];
    if (cit[n]) return citat(ORD[cit[n]], CIT2) || null;
    if (ber[n]) return utan(ORD[ber[n]], CIT2);
    if (del[n]) { var d = del[n], e = men(ORD[d[0]].replace(/<[^>]*>/g, ' ')); return e.length === d[3] ? e.slice(d[1], d[2] + 1).join(' ') : null; }
    return svText ? hopsatt(svText) : null;
  };
}

function bygg(L) {
  var ORD = JSON.parse(fs.readFileSync('sprak/' + L + '.json', 'utf8')), KORT = JSON.parse(fs.readFileSync('sprak/' + L + '_kort.json', 'utf8')), brist = {}, antal = 0, datum = DATUMEN[L];
  function helt(v, f, p, x) { var k = KORT[f] || {}, a = KORT['*'] || {}; if (p && p.type === 'ConditionalExpression') { var g = x && p.consequent === x ? '?+' + v : x && p.alternate === x ? '?-' + v : null; if (g && k.hasOwnProperty(g)) return k[g]; if (k.hasOwnProperty('?' + v)) return k['?' + v]; } if (p && p.type === 'Property' && p.key && k.hasOwnProperty(p.key.name + ':' + v)) return k[p.key.name + ':' + v]; if (p && p.type === 'CallExpression') { var nr = x ? p.arguments.indexOf(x) : -1; if (nr >= 0 && k.hasOwnProperty('(' + nr + ':' + v)) return k['(' + nr + ':' + v]; if (k.hasOwnProperty('(' + v)) return k['(' + v]; } return k.hasOwnProperty(v) ? k[v] : a.hasOwnProperty(v) ? a[v] : null; }
  function overs(v, f, p, x) {      // en hel sträng
    var h = helt(v, f, p, x) || datum(v); if (h != null) return h;
    var b = B.bitar(v), ut = '', i = 0, k = KORT[f] || {}, a = KORT['*'] || {};
    b.forEach(function (x) { var t = ORD.hasOwnProperty(x.t) ? ORD[x.t] : (v.trim() !== v || v.length > x.n) && k.hasOwnProperty('§' + x.t) ? k['§' + x.t] : null; if (k.hasOwnProperty('=' + x.t)) t = k['=' + x.t]; if (t == null) { if (B.sokert(x.t) && (B.text(x.t) || /^\. ?[A-ZÅÄÖ]/.test(x.t))) (brist[f] = brist[f] || {})[x.t] = 1; return; } ut += v.slice(i, x.i) + t; i = x.i + x.n; antal++; });
    return ut + v.slice(i);
  }
  function kod(src, f) {
    var byt = [];
    B.strangar(src, f, function (x, v, p, pk, tpl) {
      if (!v || (f === 'js/falttag/ft_krig.js' && p.type === 'Property' && p.key.name === 'svar' && v.length > 90)) return;      // byggfrågornas svar syns inte i spelet
      var l = B.logik(x, p, pk), n;
      if (l) { if (l === true && !(p.type === 'BinaryExpression')) return; n = helt(v, f); if (n == null && /[åäöÅÄÖ]|\s/.test(v) && ORD.hasOwnProperty(v)) n = ORD[v]; if (n == null) return; }      // jämförelser följer med när just den strängen är översatt
      else n = overs(v, f, p, x);
      if (n === v) return;
      byt.push([x.start, x.end, tpl ? mall(n) : esc(n, src[x.start])]);
    });
    byt.sort(function (a, b) { return b[0] - a[0]; }).forEach(function (b) { src = src.slice(0, b[0]) + b[2] + src.slice(b[1]); });
    return src;
  }
  var sidor = {}, summor = {}, n = 0;
  B.filer().forEach(function (f) {
    if (hoppa.test(f)) return; var src = fs.readFileSync(f, 'utf8');
    if (/\.html$/.test(f)) { B.html(src).forEach(function (b) { var k = KORT[f] || {}, t = ORD[b.t] != null ? ORD[b.t] : k[b.t]; if (t == null) { if (B.text(b.t) && B.sokert(b.t)) (brist[f] = brist[f] || {})[b.t] = 1; return; } if (t !== b.t) sidor[avk(b.t)] = avk(t); }); return; }
    skriv(L + '/' + f, kod(src, f)); summor[f] = B.summa(src); n++;
  });
  skriv(L + '/js/sidor.js', '// Byggd av verktyg/oversatt.js. Ändra i sprak/' + L + '.json i stället.\nwindow.SPRAK_SIDA = ' + JSON.stringify(sidor) + ';\n');
  skriv(L + '/summor.json', JSON.stringify(summor, null, 0).replace(/,/g, ',\n') + '\n');      // test/spanska_test.js och test/engelska_test.js ser på dem om kopian är gammal
  // rösterna: samma id, uppslagna på den översatta texten. Rösterna talar spanska; på engelska visas den engelska texten till samma röst.
  var man = JSON.parse(fs.readFileSync('tts/manus.json', 'utf8')).rader, sv = JSON.parse(fs.readFileSync('ljud/tal/textindex.json', 'utf8')), ids = {}, ix = {}; Object.keys(sv).forEach(function (k) { ids[sv[k]] = k; });
  var hitta = L === 'es' ? null : rostText(ORD, KORT);
  man.forEach(function (r) { if (!ids[r.id]) return; (L === 'es' ? [r.sprak === 'es' ? r.text : r.es, r.sv && ORD[r.sv]] : [hitta(r.sv, ids[r.id])]).forEach(function (t) { var k = t && B.norm(t); if (k && k.length >= 6 && !ix[k]) ix[k] = r.id; }); });
  skriv('ljud/tal/textindex_' + L + '.json', JSON.stringify(ix));
  var kvar = 0, tecken = 0; Object.keys(brist).forEach(function (f) { var a = Object.keys(brist[f]); kvar += a.length; tecken += a.join('').length; });
  console.log(L + ': ' + n + ' filer, ' + antal + ' bitar översatta, ' + Object.keys(sidor).length + ' i sidorna, ' + Object.keys(ix).length + ' röster. Saknas: ' + kvar + ' bitar (' + tecken + ' tecken).');
  if (process.argv.indexOf('--brist') >= 0) Object.keys(brist).forEach(function (f) { console.log('## ' + f); Object.keys(brist[f]).forEach(function (t) { console.log(t); }); });
}
var vilka = B.SPRAK.filter(function (L) { return process.argv.indexOf(L) >= 0; });
(vilka.length ? vilka : B.SPRAK).forEach(function (L) { if (fs.existsSync('sprak/' + L + '.json')) bygg(L); });
