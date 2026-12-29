/* Skriver docs/KRIGETS_TRAD.md ur trädet i js/falttag/ft_krig.js, så att dokumentet alltid
   stämmer med spelet. Kör: node verktyg/krigets_trad.js */
'use strict';
var fs = require('fs'), path = require('path');
var ROT = path.join(__dirname, '..'), JS = path.join(ROT, 'js', 'falttag');
['ft_regler.js', 'ft_ai.js', 'ft_scen.js', 'ft_marsch.js', 'ft_maskin.js', 'ft_tal_data.js', 'ft_krig.js'].forEach(function (f) { require(path.join(JS, f)); });
var FT = globalThis.FT, K = FT.Krig, T = K.TROSKEL;
var GRADER = ['lysande', 'seger', 'taktisk', 'nederlag'];
var TYP = { scen: 'scen', val: 'vägval', slag: 'slag', moment: 'moment', samtal: 'samtal', dorr: 'dörr' };
var AXEL = { svard: 'Svärdet', bordet: 'Bordet', folket: 'Folket' };
function namn(id) { return K.info(id).namn; }
function status(n) {
  var s = K.status(n), ut = [];
  if (n.typ === 'slag' || n.typ === 'moment' || n.typ === 'samtal') ut.push(s === 'klar' ? '**SPELBART**' : s === 'skiss' ? 'SKISS' : 'UTKAST');
  else if (s !== 'klar') ut.push(s === 'skiss' ? 'SKISS' : 'UTKAST');
  if (n.hyp) ut.push('vad om');
  return ut.join(' · ');
}
// Vart leder noden? Prövas med ett tomt läge och med ett läge där allt är uppfyllt.
function lage(n, rik) {
  var S = K.nytt(); S.pos = n.id;
  if (rik) { ['urquiza', 'blancos', 'samtal_bra', 'brevet', 'varela'].forEach(function (f) { S.flag[f] = true; }); K.NODER.forEach(function (m) { if (m.id !== n.id && (m.typ === 'slag' || m.typ === 'moment')) S.res[m.id] = 'lysande'; }); }
  return S;
}
var RIK = { svard: 9, bordet: 9, folket: 9, bolivia: true }, FATTIG = {};
function mal(n, g, rik) { try { return K.titta(lage(n, rik), g, rik ? RIK : FATTIG).id; } catch (e) { return null; } }
function grenar(n) {
  if (n.typ === 'dorr') return '';
  if (n.typ === 'val') return n.val.map(function (v) { var kt = typeof v.kravText === 'function' ? v.kravText(lage(n, false), { sp: { teknik: 0, dipl: 0, folk: 0 } }).replace(/ \(du har \d+\)/, '') : v.kravText; return '    - *' + v.text + '* → ' + namn(v.till) + '. ' + v.hjalp + (kt ? ' ' + kt : ''); }).join('\n');
  if (n.typ === 'scen') { var a = mal(n, null, false), b = mal(n, null, true); return '    - → ' + namn(a) + (b !== a ? ' (eller ' + namn(b) + ' när villkoret är uppfyllt)' : ''); }
  var ut = K.utfall(n).map(function (u) { return { g: u.g, t: u.t, hist: u.hist, a: mal(n, u.g, false), b: mal(n, u.g, true) }; }), grupper = [];
  ut.forEach(function (u) {
    var nyckel = u.a + '|' + u.b, gr = grupper.filter(function (x) { return x.nyckel === nyckel; })[0];
    if (!gr) grupper.push(gr = { nyckel: nyckel, a: u.a, b: u.b, t: [] });
    gr.t.push((K.GRAD[u.g] === u.t ? u.t.toLowerCase() : u.t) + (u.hist ? ' (som i historien)' : ''));
  });
  return grupper.map(function (gr) { return '    - ' + (grupper.length === 1 ? 'alla utfall' : gr.t.join(', ')) + ' → ' + namn(gr.a) + (gr.b !== gr.a ? ' (eller ' + namn(gr.b) + ' när villkoret är uppfyllt)' : ''); }).join('\n');
}
function krav(n) { return n.krav ? ' Kräver ' + { teknik: 'Teknik', dipl: 'Diplomati', folk: 'Folkets stöd' }[n.krav.slag] + ' ' + n.krav.n + ' för att dörren ska öppnas.' : ''; }

var noder = K.NODER, spel = noder.filter(function (n) { return K.spelbar(n); });
var slagNoder = noder.filter(function (n) { return n.typ === 'slag' || n.typ === 'moment' || n.typ === 'samtal'; });
var skiss = slagNoder.filter(function (n) { return K.status(n) === 'skiss'; }), utkast = noder.filter(function (n) { return K.status(n) === 'utkast'; });
var ok = K.oklart();
var u = [];
u.push('# Krigets träd');
u.push('');
u.push('Det här dokumentet skrivs av `node verktyg/krigets_trad.js` ur trädet i `js/falttag/ft_krig.js`. Ändra i trädet och kör skriptet igen, så stämmer dokumentet med spelet. Samma träd finns som tavla (Krigets träd) och inne i spelet under rubriken Krigets träd.');
u.push('');
u.push('## Så hänger spelet ihop');
u.push('');
u.push('- **Ingen öppen karta.** Kriget går i fem akter, slag för slag och moment för moment. Krigsskärmen (`falttag.html`) visar alltid en enda sak som ska göras härnäst.');
u.push('- **Betyget avgör grenen.** Varje slag slutar i lysande seger, seger, taktisk seger eller nederlag. Går det som i historien följer kriget historien. En seger där historien förlorade öppnar oftast ett slag som aldrig ägde rum (vad om).');
u.push('- **Läget** flyttas ett steg när det går bättre eller sämre än i historien, mellan desperat (−3) och stort övertag (+3). Varje steg ger ' + K.PRESTIGE_PER_LAGE + ' prestige mer eller mindre i nästa slag.');
u.push('- **Vägval.** På ' + noder.filter(function (n) { return n.typ === 'val'; }).length + ' ställen väljer spelaren mellan två eller tre vägar.');
u.push('- **Uppdrag knackar på.** Mellan slagen kommer någon med ett uppdrag åt elitstyrkan. Spelaren tackar ja eller nej. Den som tackar nej får frågan en gång till.');
u.push('- **Sparat.** Teknik, Diplomati och Folkets stöd samlas under kriget: av Pulsens besökare, av uppdragen, av vissa segrar och (i hela spelet) av forskning och fördrag. De sena dörrarna kräver sparade poäng.');
u.push('- **Dörrar.** Kriget kan ta slut på ' + noder.filter(function (n) { return n.typ === 'dorr'; }).length + ' ställen, i ' + (K.SLUTORDNING.length - 1) + ' olika slut och ett dolt.');
u.push('');
u.push('| Dörr | Krav |');
u.push('|---|---|');
u.push('| Svärdet 1865 | Båda kolonnerna segrar vid Uruguayfloden, sedan seger på vägen mot Porto Alegre eller vid Concordia och vid Montevideo. Inga sparade poäng. |');
u.push('| Svärdet 1867 | Lysande seger vid Curupayty, välj att förfölja, seger vid Curuzú och Teknik ' + T.svard1867 + '. |');
u.push('| Bordet 1866 | Ett bra samtal i Yataytí Corá, seger vid Curupayty, välj att förhandla och Diplomati ' + T.bord1866 + '. |');
u.push('| Bordet 1867 | Diplomati ' + T.bord1867 + ' när medlarna kommer. |');
u.push('| Svärdet 1868 | Seger vid Ytororó, seger i fällan vid Villeta och Teknik ' + T.svard1868 + '. |');
u.push('| Folket 1869 | Folkets stöd ' + T.folket + ' i december 1868, välj att stanna i Asunción och vinn duellen i palatset. |');
u.push('| Ett mildare slut 1869 | Uppdraget Brevet till Caxias lyckas. Kriget förloras, men Acosta Ñu äger aldrig rum. |');
u.push('| Historiskt slut 1870 | Allt annat. Ett genombrott vid Cerro Corá ger varianten Exilen. |');
u.push('| Dolt slut | Öppnas när Svärdet, Bordet och Folket har setts. |');
u.push('');
u.push('## Vad som är byggt');
u.push('');
var byggda = K.UPPDRAG.filter(function (x) { return x.status === 'klar'; });
u.push('- **Spelbart nu (' + spel.length + ' slag och moment, ' + byggda.length + ' uppdrag):** ' + spel.map(function (n) { return namn(n.id); }).concat(byggda.map(function (x) { return x.namn; })).join(', ') + '.');
u.push('- **Skisser (' + skiss.length + ' slag, moment och samtal, och ' + (K.UPPDRAG.length - byggda.length) + ' uppdrag):** de finns i trädet och påverkar kriget, men spelas inte. Spelaren väljer själv hur det gick.');
u.push('- **Utkast (' + utkast.length + ' scener och vägval, och alla slut):** texten finns, men bild, ljud eller form saknas.');
u.push('- Märkningen syns i spelet som SKISS, UTKAST och VAD OM, och varje oklar punkt står under sin nod.');
u.push('');
u.push('## Trädet akt för akt');
K.AKTER.forEach(function (a, ai) {
  u.push('');
  u.push('### Akt ' + a.nr + ': ' + a.namn + ' (' + a.ar + ')');
  u.push('');
  noder.forEach(function (n) {
    if (n.akt !== ai) return;
    var inf = K.info(n.id), st = status(n);
    K.fore(n).forEach(function (id) { var f = K.info(id); u.push('- *Under tiden: ' + f.namn + ' (' + f.datum + '). ' + f.kort + '*'); });
    u.push('- **' + inf.namn + '**' + (n.typ === 'dorr' ? '' : ' (' + inf.datum + ')') + ' · ' + TYP[n.typ] + (st ? ' · ' + st : '') + '  ');
    u.push('  ' + inf.kort + krav(n));
    var g = grenar(n); if (g) u.push(g);
    if (n.oklart) u.push('    - **Oklart:** ' + n.oklart);
    if (n.svar) u.push('    - **Bestämt:** ' + n.svar);
  });
  var upp = K.UPPDRAG.filter(function (x) { return x.akt === ai; });
  if (upp.length) { u.push(''); u.push('Uppdrag som kan knacka på i akten: ' + upp.map(function (x) { return x.namn; }).join(', ') + '.'); }
});
u.push('');
u.push('## Uppdragen');
u.push('');
u.push(byggda.map(function (x) { return x.namn; }).join(', ') + ' går att spela. De andra uppdragen är skisser: kortet med uppdragsgivaren finns, och utfallet påverkar kriget, men själva uppdraget är inte byggt. Där väljer spelaren tills vidare om det lyckades.');
K.UPPDRAG.forEach(function (x) {
  var S = K.nytt(), not = []; x.lyckat.fn(S, not);
  u.push('');
  u.push('### ' + x.namn);
  u.push('');
  u.push('- **Akt ' + K.AKTER[x.akt].nr + '**, väg: ' + AXEL[x.axel] + '. Knackar på inför: ' + x.vid.map(namn).join(', ') + '.');
  u.push('- **Uppdragsgivare:** ' + x.besok.titel + '. ' + x.besok.plats + '.');
  u.push('- **Vad det gäller:** ' + x.kort);
  u.push('- **Om det lyckas:** ' + (not.join(' ') || 'ingen direkt följd') + (x.id === 'brevet' ? ' Öppnar scenen Kejsaren lyssnar och dörren till ett mildare slut.' : '') + (x.id === 'sjukhuset' ? ' Slutet får ett eget stycke om sjukhuset.' : ''));
  u.push(x.status === 'klar' ? '- **Byggt:** se `docs/ASKSTENEN.md`.' : x.svar ? '- **Bestämt:** ' + x.svar : '- **Oklart:** ' + x.oklart);
});
u.push('');
u.push('## Sluten');
u.push('');
K.SLUTORDNING.forEach(function (k) {
  var sl = K.SLUT[k], r = FT.TAL.rad(sl.tal);
  u.push('- **' + sl.namn + '** (' + sl.rubrik + ') · UTKAST. Berättarröst: `' + sl.tal + '`' + (sl.talExil ? ' och `' + sl.talExil + '` (Exilen)' : '') + (k === 'mildare' || k === 'historia' ? ', med tillägget `slut_sjukhus` om sjukhuset i Piribebuy tömdes' : '') + '.' + (r ? ' Texten börjar: "' + r.text.split('. ').slice(0, 2).join('. ') + '."' : '') + (sl.oklart ? ' **Oklart:** ' + sl.oklart : sl.svar ? ' **Bestämt:** ' + sl.svar : ''));
});
u.push('');
u.push('## Det som är bestämt');
u.push('');
u.push('Frågor som har fått sitt svar. Numren ligger fast.');
u.push('');
K.bestamt().forEach(function (o) { u.push(o.nr + '. **' + o.var + '.** ' + o.svar); });
u.push('');
u.push('## Det som är oklart');
u.push('');
u.push(!ok.length ? 'Alla frågor har fått sina svar.' : 'Här är alla ' + ok.length + ' frågor samlade och numrerade, så att det går att svara med bara numret. Samma lista finns i spelet under Mer, Vad är oklart? Fråga 1–24 hör till en plats i trädet. De står också på tavlan Krigets träd, i kortare form och med en rad att svara på, och rutorna de gäller har röd ram.');
['Akt', 'Uppdrag', 'Slut', 'Hela spelet'].forEach(function (grupp) {
  var del = ok.filter(function (o) { return o.var.indexOf(grupp) === 0; });
  if (!del.length) return;
  u.push('');
  u.push('### ' + { Akt: 'I trädet', Uppdrag: 'Uppdragen', Slut: 'Sluten', 'Hela spelet': 'Hela spelet' }[grupp]);
  u.push('');
  del.forEach(function (o) { u.push(o.nr + '. **' + o.var.replace(/^Hela spelet$/, 'Hela spelet') + '.** ' + o.fraga); });
});
u.push('');
fs.writeFileSync(path.join(ROT, 'docs', 'KRIGETS_TRAD.md'), u.join('\n').replace(/\?\./g, '?'));
console.log('docs/KRIGETS_TRAD.md: ' + noder.length + ' noder, ' + K.UPPDRAG.length + ' uppdrag, ' + ok.length + ' frågor, ' + u.length + ' rader.');
