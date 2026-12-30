/* Samlar allt tal i Fälttåget till ett manus.
   Källor: js/falttag/ft_tal_data.js (repliker och berättarröst), slagens texter
   i ft_scen.js, ft_marsch.js och ft_maskin.js (genomgångar, efterord, budbärare)
   samt krigets scener och vägval i ft_krig.js.
   Skriver tts/manus.json (för tts/gor_tal.py) och docs/tal/MANUS.md (för att läsa).
   Kör: node tts/exportera.js */
'use strict';
var fs = require('fs'), path = require('path');
var ROT = path.join(__dirname, '..'), JS = path.join(ROT, 'js', 'falttag');
['ft_regler.js', 'ft_ai.js', 'ft_scen.js', 'ft_marsch.js', 'ft_maskin.js', 'ft_tal_data.js', 'ft_krig.js'].forEach(function (f) { require(path.join(JS, f)); });
var FT = globalThis.FT, TAL = FT.TAL;
var GRAD = { lysande: 'lysande seger', seger: 'seger', taktisk: 'taktisk seger', nederlag: 'nederlag' };

var KN = require('./kanslor.js');
var rader = TAL.rader.map(function (r) { return Object.assign({ kalla: 'ft_tal_data.js' }, r); });
function lagg(r) { rader.push(r); }
function slag(nod, sc, kalla) {
  var scen = 'Slaget: ' + sc.namn;
  if (sc.hist) lagg({ id: 'brief_' + nod, scen: scen, roll: 'berattare', sprak: 'sv', text: sc.hist, kalla: kalla, nar: 'genomgången' });
  (sc.forst_trupper || []).forEach(function (f) {
    if (f.text) lagg({ id: 'forst_' + nod + '_' + f.tur, scen: scen, roll: 'bud', sprak: 'sv', text: f.text, kalla: kalla, nar: 'tur ' + f.tur });
  });
  if (sc.efter) Object.keys(GRAD).forEach(function (g) {
    if (sc.efter[g]) lagg({ id: 'efter_' + nod + '_' + g, scen: scen, roll: 'berattare', sprak: 'sv', text: sc.efter[g], kalla: kalla, nar: 'efter slaget, ' + GRAD[g] });
  });
}
Object.keys(FT.SCEN).forEach(function (id) { if (!FT.SCEN[id].ovning) slag(id, FT.SCEN[id], 'ft_scen.js'); });      // övningsslaget i Chile läses inte upp
if (FT.M) Object.keys(FT.M.SCEN).forEach(function (k) { var sc = FT.M.SCEN[k]; slag(sc.nod || k, sc, 'ft_marsch.js'); });
if (FT.Maskin) { var mo = FT.Maskin.MOMENT; slag(mo.nod, mo, 'ft_maskin.js'); }
// Krigets scener och vägval (ft_krig.js): berättarröst. Introts rader finns redan i ft_tal_data.js.
if (FT.Krig) {
  var finns = {}; rader.forEach(function (r) { finns[r.id] = 1; });
  FT.Krig.NODER.forEach(function (n) {
    if (n.typ !== 'scen' && n.typ !== 'val') return;
    var texter = FT.Krig.text(n), ids = FT.Krig.tal(n), namn = FT.Krig.info(n.id).namn;
    texter.forEach(function (t, i) {
      if (!ids[i] || finns[ids[i]]) return;
      lagg({ id: ids[i], scen: 'Kriget: ' + namn, roll: 'berattare', sprak: 'sv', utkast: true, text: t, kalla: 'ft_krig.js', nar: n.typ === 'val' ? 'vägval' : n.hyp ? 'vad om' : 'scen',
        stil: n.minne ? 'in Swedish, very slowly and quietly, with long pauses, as at a memorial' : undefined });
    });
  });
}

// Elituppdraget Åskstenen (js/aventyr/av_manus.js): replikerna sägs på svenska, eftersom
// ordleken med sake ("Jag bär saken") bara går på svenska.
globalThis.window = globalThis; globalThis.AV = globalThis.AV || {};
require(path.join(ROT, 'js', 'aventyr', 'av_manus.js'));
globalThis.AV.MANUS.allaRepliker().forEach(function (r) { lagg({ id: r.id, scen: r.scen, roll: 'ask_' + r.vem, sprak: 'sv', text: r.text, kalla: 'js/aventyr/av_manus.js', nar: / rop$/.test(r.scen) ? 'ropas under spelet' : 'samtal' }); });

// Elituppdraget Sjukhuset i Piribebuy (ft_sjukhus_manus.js): berättarröst och repliker på svenska,
// förtruppens rop och fångens replik på portugisiska.
require(path.join(JS, 'ft_sjukhus_manus.js'));
(function () {
  var SJ = FT.SJUKHUS;
  Object.keys(SJ.rader).forEach(function (k) {
    var r = SJ.rader[k];
    lagg({ id: 'sjh_' + k, scen: SJ.scen, roll: r[0] ? SJ.roller[r[0]] : 'berattare', sprak: r[2] ? 'pt' : 'sv', text: r[1], sv: r[2] || undefined, stil: r[3] || (r[0] ? undefined : SJ.berattare), kalla: 'ft_sjukhus_manus.js', nar: /^(vag|famn)\d/.test(k) ? 'medan man spelar' : undefined });
  });
})();

// Besökarna, samtalen och momenten (tts/tillagg.js)
require(path.join(JS, 'ft_prat_data.js'));
require('./tillagg.js')(FT, TAL.roller, lagg);
// Resan till Chile (tts/tillagg_chile.js)
require('./tillagg_chile.js')(FT, TAL.roller, lagg);
// Äntringen av pansarskeppet (tts/tillagg_bord.js)
require('./tillagg_bord.js')(FT, TAL.roller, lagg);

// kontroller
var sett = {};
rader.forEach(function (r) {
  if (sett[r.id]) throw new Error('Dubbelt id: ' + r.id); sett[r.id] = 1;
  if (!TAL.roller[r.roll]) throw new Error('Okänd roll ' + r.roll + ' i ' + r.id);
  if (!r.text || /\s{2,}/.test(r.text.trim())) throw new Error('Tom eller trasig text i ' + r.id);
  r.kansla = r.kansla || KN.kansla(r.id);
  if (!r.kansla || !KN.K[r.kansla]) throw new Error('Saknar känsla: ' + r.id + ' (' + r.kansla + ')');
});

// Allt tal på spanska (tts/spanska/del*.json): det som förut lästes på svenska läses nu på spanska.
// Den svenska texten ligger kvar i fältet sv och är det som spelet visar på skärmen.
var ES = {}, saknar = [];
fs.readdirSync(path.join(__dirname, 'spanska')).filter(function (f) { return /\.json$/.test(f); }).sort().forEach(function (f) { Object.assign(ES, JSON.parse(fs.readFileSync(path.join(__dirname, 'spanska', f), 'utf8'))); });
function stilEs(s) { return s.replace(/\bin Swedish\b/, 'in Latin American Spanish').replace(/[,;] a slight Spanish accent/, ', Paraguayan accent').replace(/a slight Portuguese accent/, 'a Brazilian Portuguese accent'); }
rader.forEach(function (r) {
  if (r.sprak !== 'sv') return;
  if (!ES[r.id]) { saknar.push(r.id); return; }
  r.sv = r.text; r.text = ES[r.id]; r.sprak = 'es'; r.stil = stilEs(r.stil || TAL.roller[r.roll].stil);
});
// En replik som redan står på spanska (tillagg_bord.js) får inte behålla en rollregi som ber om svenska: då läser rösten på svenska.
rader.forEach(function (r) { if (r.sprak === 'es') r.stil = stilEs(r.stil || TAL.roller[r.roll].stil); });
if (saknar.length) console.warn('Saknar spansk översättning (läses på svenska): ' + saknar.join(', '));

var tecken = rader.reduce(function (a, r) { return a + r.text.length; }, 0);
var sek = Math.round(tecken / 14);   // ungefär 14 tecken per sekund i lugnt tal
var ut = { skapad: new Date().toISOString().slice(0, 10), modell: 'gemini-3.8-flash-tts', roller: TAL.roller, rader: rader.map(function (r) {
  var rl = TAL.roller[r.roll];
  return { id: r.id, scen: r.scen, roll: r.roll, kon: KN.kon(r.roll), rost: rl.rost, sprak: r.sprak, kansla: KN.K[r.kansla][0], stil: (r.stil || rl.stil) + '. Emotion: ' + KN.K[r.kansla][1], text: r.text, sv: r.sv || null, es: r.es || null, utkast: !!r.utkast };
}) };
fs.writeFileSync(path.join(__dirname, 'manus.json'), JSON.stringify(ut, null, 1) + '\n');

// Läsbart manus
var md = [];
md.push('# Fälttåget 1864–1870: allt tal i spelet');
md.push('');
md.push('Det här manuset samlar varje replik och all berättarröst i fälttåget, utom närstriden (Elite Melee), som redan har egna röster i `ljud/roster/`. Filen skapas av `node tts/exportera.js` och ska inte redigeras för hand. Ändra i stället texten i källan som står vid varje replik och kör skriptet igen.');
md.push('');
md.push('Allt tal är på spanska, också berättaren, och spelet visar den svenska texten på skärmen. Undantagen är två repliker på portugisiska på sjukhuset och shamanen Tamói, som talar guaraní med svensk och spansk text. De spanska översättningarna av det som förut lästes på svenska ligger i `tts/spanska/`.');
md.push('');
md.push('På varje replik står **vem**, **kön** och **känsla**, till exempel `Capitana Gómez · kvinna · ledsen`. Texten efter `>` är det som ska läsas upp. Kursiv text under är översättning och ska inte läsas upp.');
md.push('');
md.push('## Till den som gör rösterna (Gemini eller OpenAI)');
md.push('');
md.push('- En ljudfil per replik, döpt efter replikens id: `<id>.mp3` (till exempel `mitre_l2.mp3`). Spelet hittar filerna på namnet.');
md.push('- Samma roll ska ha samma röst i hela spelet. Språket framgår av replikens stilanvisning.');
md.push('- Gemini: röstnamnen står i tabellen. OpenAI: välj en röst med rätt kön och ålder till varje roll och håll fast vid den. Skicka stilanvisningen (fältet `stil` i `manus.json`) som instruktion, inte som text att läsa upp.');
md.push('- Obs: OpenAI stänger de gamla tal-modellerna (`gpt-4o-mini-tts`, `tts-1`) den 6 januari 2027. Deras dokumentation hänvisar till `gpt-realtime-2.1-mini` i Realtime API.');
md.push('- Filen `manus.json` har samma innehåll som maskinläsbar lista.');
md.push('');
md.push('**Omfång:** ' + rader.length + ' repliker, ' + tecken.toLocaleString('sv-SE') + ' tecken, ungefär ' + Math.round(sek / 60) + ' minuter tal. Repliker märkta *utkast* hör till delar som inte är färdiga än (som sluten).');
md.push('');
md.push('## Röster');
md.push('');
md.push('| Roll | Kön | Röst i Gemini | Hur rösten ska låta | Repliker |');
md.push('|---|---|---|---|---|');
Object.keys(TAL.roller).forEach(function (k) { var r = TAL.roller[k], n = rader.filter(function (x) { return x.roll === k; }).length; if (n) md.push('| ' + r.namn + ' | ' + KN.kon(k) + ' | ' + r.rost + ' | ' + r.stil + ' | ' + n + ' |'); });
md.push('');
md.push('## Så gör du rösterna');
md.push('');
md.push('1. Skaffa en API-nyckel för Gemini i Google AI Studio.');
md.push('2. På GitHub, i repot chaco-commander: **Settings → Secrets and variables → Actions → New repository secret**. Namn: `GEMINI_API_KEY`, värde: nyckeln.');
md.push('3. Gå till fliken **Actions**, välj **Röster med Gemini TTS** och tryck **Run workflow**. Pröva gärna först med två repliker i rutan "Bara dessa id", till exempel `resa_samtal_01,resa_samtal_02`.');
md.push('4. När körningen är klar ligger ljudfilerna i `ljud/tal/`, och spelet börjar använda dem direkt.');
md.push('');
md.push('Skriptet gör bara om repliker vars text, röst eller stil har ändrats sedan förra gången.');
md.push('');
var scen = null;
rader.forEach(function (r) {
  if (r.scen !== scen) { scen = r.scen; md.push('## ' + scen); md.push(''); }
  var rl = TAL.roller[r.roll];
  md.push('**' + rl.namn + '** · ' + KN.kon(r.roll) + ' · **' + KN.K[r.kansla][0] + '**' + (r.utkast ? ' *(utkast)*' : '') + (r.forfattare ? ' *(skriven av ' + r.forfattare + ')*' : '') + ' · `' + r.id + '`' + (r.nar ? ' · ' + r.nar : ''));
  md.push('');
  if (r.regi_es) md.push('*(' + r.regi_es + ')*');
  if (r.regi_es) md.push('');
  md.push('> ' + r.text);
  if (r.sv) { md.push('>'); md.push('> *' + r.sv + '*'); }
  if (r.es) { md.push('>'); md.push('> *Spanska undertexten: ' + r.es + '*'); }
  md.push('');
});
md.push('## Ord från 1860-talet');
md.push('');
md.push('Geminis anteckningar om uttrycken i samtalet på bryggan:');
md.push('');
TAL.ordlista.forEach(function (o) { md.push('- **' + o[0] + '**: ' + o[1]); });
md.push('');
md.push('## Guaraní');
md.push('');
md.push('Generalen och besättningen blandar in guaraní, som paraguayanska soldater och sjömän talade. Kommendör Meza håller sig till korrekt kastiljanska. Guaraní-orden i Geminis samtal är tillagda efteråt.');
md.push('');
TAL.guarani.forEach(function (o) { md.push('- **' + o[0] + '**: ' + o[1]); });
md.push('');
fs.mkdirSync(path.join(ROT, 'docs', 'tal'), { recursive: true });
fs.writeFileSync(path.join(ROT, 'docs', 'tal', 'MANUS.md'), md.join('\n'));
console.log(rader.length + ' repliker, ' + tecken + ' tecken, cirka ' + Math.round(sek / 60) + ' min tal.');
