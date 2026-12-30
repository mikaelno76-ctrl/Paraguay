// node test/chile_utfylld_test.js – den utfyllda resan till Chile (grenen utfylld-tutorial):
// de nya delarnas manus hänger ihop, lektionerna går alltid att komma igenom, och källarens karta har en väg in och ut.
globalThis.window = globalThis;
var fs = require('fs'), path = require('path'), J = path.join(__dirname, '..', 'js', 'falttag'), fel = 0;
['ft_febrar.js', 'ft_chile_manus.js', 'ft_chile_manus2.js', 'ft_chile_lakare.js'].forEach(function (f) { require(path.join(J, f)); });
var FT = globalThis.FT, C = FT.CHILE, L = FT.ChileLakare, F = FT.Febrar;
function koll(namn, ok, extra) { console.log((ok ? '  ok   ' : '  FEL  ') + namn + (extra ? '  (' + extra + ')' : '')); if (!ok) fel++; }

// ── Delarna ──
var ids = C.DELAR.map(function (d) { return d.id; }), nya = C.DELAR.filter(function (d) { return d.ny; }).map(function (d) { return d.id; });
koll('tjugo delar, och åtta av dem är nya', C.DELAR.length === 20 && nya.join() === 'styrkan,logn,trappan,kallare,salen,lakare,mardones,vakten', nya.join());
koll('presentationen kommer först och vägen hem sist', ids[0] === 'styrkan' && ids[ids.length - 1] === 'hem');
koll('varje övning har en berättelse före sig', C.DELAR.every(function (d, i) { return d.typ !== 'ovning' || C.DELAR[i - 1].typ === 'saga'; }));
var kod = fs.readFileSync(path.join(J, 'ft_chile.js'), 'utf8');
function kors(d) { return d.typ === 'saga' ? new RegExp('\\n  ' + d.id + ': function').test(kod) : kod.indexOf("del.id === '" + d.id + "'") > 0; }
koll('varje del har någon som kör den', C.DELAR.every(kors), C.DELAR.filter(function (d) { return !kors(d); }).map(function (d) { return d.id; }).join());

// ── Märkena: den som talar finns bland rollerna ──
var okanda = []; (function ga(o) { if (typeof o === 'string') { var m = /^([A-Z]):\s/.exec(o); if (m && !C.ROLLER[m[1]]) okanda.push(o.slice(0, 30)); } else if (o && typeof o === 'object') Object.keys(o).forEach(function (k) { ga(o[k]); }); })([C.STYRKAN, C.LOGN, C.KALLARE, C.LAKARE, C.VAKTEN]);
koll('alla märken först i styckena är kända roller', okanda.length === 0, okanda.join(' | '));
koll('märket syns inte i texten, och rösten hittar rätt roll', C.ren('S: – Arandú.') === '– Arandú.' && C.vem('L: – Ni för befälet.') === 'lopez' && C.vem('Ingen talar här.') === 'berattare' && C.ren('Q: okänd') === 'Q: okänd');

// ── Elitstyrkan ──
var S = C.STYRKAN, fram = ['rojas', 'bloom', 'gomez', 'villalba', 'arandu'];
koll('fem stiger fram, var och en med namn och en rad om vad de gör', fram.every(function (k) { return S[k] && S[k].vem === k && S[k].rubrik.length === 2 && S[k].text.length >= 2; }));
var gang = ['lagret'], n = S.lagret; while (n && n.val && n.val[0].till) { gang.push(n.val[0].till); n = S[n.val[0].till]; }
koll('presentationen går från lägret genom alla fem till uppdraget', gang.join() === 'lagret,rojas,bloom,gomez,villalba,arandu,uppdraget', gang.join());
koll('Arandú stannar hemma, så att det blir fyra över bergen', /följer jag inte med/.test(S.arandu.text.join(' ')) && /fyra soldater/.test(C.INTRO[0]));

// ── Rådgivarna ──
var V = C.LOGN.varv;
koll('tre varv, och en ny lögnare i varje', V.length === 3 && V.map(function (v) { return v.ljuger; }).sort().join('') === 'XYZ');
koll('den som pekar fel får alltid en förklaring', V.every(function (v) { return ['X', 'Y', 'Z'].every(function (k) { return k === v.ljuger ? v.ratt.length >= 2 : v.fel[k] && v.fel[k].length >= 2; }); }));
koll('i varje felförklaring träder den som ljög fram', V.every(function (v) { return Object.keys(v.fel).every(function (k) { return v.fel[k].some(function (t) { return t.indexOf(v.ljuger + ': – Det var jag') === 0; }); }); }));
koll('varvet med en fråga har tre svar', V.filter(function (v) { return v.fraga; }).every(function (v) { return v.svar.length === 3; }) && V.filter(function (v) { return v.fraga; }).length === 1);
koll('första varvet går att lösa på det spelaren fick veta', /regnade/.test(V[0].vet) && /solen/.test(V[0].lage.join(' ')));

// ── Tre sängar ──
var Q = L.fragor(C.LAKARE.ov);
koll('sex frågor: tre sängar och tre ställen', Q.length === 6 && Q.filter(function (q) { return q.typ === 'sang'; }).length === 3);
koll('de tre sängarna är tre olika sjukdomar, och de tre ställena tre olika åtgärder', Q.slice(0, 3).map(function (q) { return q.d.ratt; }).sort().join() === 'flack,frossa,kolera' && Q.slice(3).map(function (q) { return q.d.ratt; }).sort().join() === 'brunn,flytta,koka');
koll('varje fel svar har doktorns förklaring', Q.every(function (q) { return q.val.every(function (v) { var s = L.svar(q.d, v); return v === q.d.ratt ? s.ratt && s.text.length > 20 : !s.ratt && s.text.length > 20; }); }));
koll('läkarboken är samma som i febrarna', F.SLAG.every(function (d) { return F.SJUK[d].bok.length > 30; }) && Q.slice(0, 3).every(function (q) { return F.SJUK[q.d.ratt]; }));

// ── Källarens karta ──
var kk = fs.readFileSync(path.join(__dirname, '..', 'js', 'aventyr', 'av_kallare.js'), 'utf8'), KARTA = kk.match(/var KARTA = \[([\s\S]*?)\];/)[1].match(/'[^']+'/g).map(function (x) { return x.slice(1, -1); });
var NX = KARTA[0].length, R4 = [[1, 0], [0, 1], [-1, 0], [0, -1]];
function t(i, j) { return j < 0 || j >= KARTA.length || i < 0 || i >= NX ? '#' : KARTA[j][i]; }
function gar(i, j) { return !/[#MBH]/.test(t(i, j)); }
var d = {}, ko = [[1, 2]]; d['1,2'] = 0; for (var a = 0; a < ko.length; a++) R4.forEach(function (r) { var i = ko[a][0] + r[0], j = ko[a][1] + r[1]; if (gar(i, j) && d[i + ',' + j] == null) { d[i + ',' + j] = d[ko[a][0] + ',' + ko[a][1]] + 1; ko.push([i, j]); } });
koll('kartan är rak i kanterna och trappan står där den ska', KARTA.every(function (r) { return r.length === NX; }) && t(1, 2) === 'S');
koll('det finns en väg från trappan till vinkistan', d['9,12'] != null, d['9,12'] + ' rutor, ' + d['9,12'] * 3 + ' meter');
var vag = [[9, 12]]; while (d[vag[0][0] + ',' + vag[0][1]] > 0) { var c = vag[0]; for (var q = 0; q < 4; q++) { var i2 = c[0] + R4[q][0], j2 = c[1] + R4[q][1]; if (gar(i2, j2) && d[i2 + ',' + j2] === d[c[0] + ',' + c[1]] - 1) { vag.unshift([i2, j2]); break; } } }
var skal = vag.filter(function (c) { return R4.filter(function (r) { return gar(c[0] + r[0], c[1] + r[1]); }).length >= 3; });
koll('fyra vägskäl på vägen, och vid de tre första står ett märke i en nisch', skal.length >= 4 && [[7, 1, 'M'], [7, 7, 'B'], [13, 6, 'H']].every(function (m) { return t(m[0], m[1]) === m[2] && skal.some(function (c) { return Math.abs(c[0] - m[0]) + Math.abs(c[1] - m[1]) === 1; }); }), skal.map(function (c) { return c.join(','); }).join(' · '));
var alla = 0; KARTA.forEach(function (r, j) { for (var i = 0; i < NX; i++) if (gar(i, j)) alla++; }); koll('varje gång går att nå, och de blinda gångarna är fler rutor än hälften av vägen', Object.keys(d).length === alla && alla - vag.length > 12, alla + ' rutor, ' + vag.length + ' på vägen');
koll('källarens ord finns: mål, märken, hjälp och slut', ['in', 'ut', 'hjalp'].every(function (k) { return C.KALLARE.mal[k]; }) && ['press', 'brunn', 'helgon', 'tunnor'].every(function (k) { return C.KALLARE.marke[k]; }) && C.KALLARE.ropHjalp.length === 2 && ['bra', 'fel', 'hjalp', 'ingen'].every(function (k) { return C.KALLARE.efter[k].length; }));

// ── Vänskapsmatchen ──
var ao = fs.readFileSync(path.join(__dirname, '..', 'js', 'narstrid', 'arkad_ovning.js'), 'utf8'), omslag = (ao.match(/var orig\w+ = EM\.(\w+)/g) || []).length, vakter = (ao.match(/if \(!O\.pa\) return/g) || []).length;
koll('allt som matchen ändrar i närstriden gäller bara medan den pågår', omslag >= 6 && vakter === omslag, omslag + ' omslag, ' + vakter + ' kontroller');
koll('matchens kort och slutord finns', C.VAKTEN.kort.rad.length === 3 && C.VAKTEN.seger.length === 2 && C.VAKTEN.forlust.length === 2 && ['vann', 'forlorade', 'hoppade'].every(function (k) { return C.VAKTEN.efterKort[k].length; }));

// ── Sparpunkten ──
var chjs = fs.readFileSync(path.join(__dirname, '..', 'js', 'falttag', 'ft_chile.js'), 'utf8'), kui = fs.readFileSync(path.join(__dirname, '..', 'js', 'falttag', 'ft_krig_ui.js'), 'utf8');
var nyckel = (chjs.match(/var NYCKEL = '(\w+)'/) || [])[1], laser = (kui.match(/function chileSteg\(\) \{ var p = las\('(\w+)'\)/) || [])[1];
koll('krigsskärmen läser samma sparpunkt som resan skriver, och ett nytt krig tar bort den', !!nyckel && nyckel === laser && kui.indexOf("localStorage.removeItem('" + nyckel + "')") >= 0, nyckel + ' / ' + laser);
console.log(fel ? '\n' + fel + ' fel.' : '\nAllt gick igenom.');
if (fel) process.exit(1);
