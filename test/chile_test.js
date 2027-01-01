// node test/chile_test.js – resan till Chile: manuset hänger ihop, övningarna går alltid att komma igenom,
// och de riktiga momenten är orörda när övningsläget inte är påslaget.
globalThis.window = globalThis;
var fs = require('fs'), path = require('path'), J = path.join(__dirname, '..', 'js', 'falttag'), fel = 0;
['ft_regler.js', 'ft_ai.js', 'ft_scen.js', 'ft_maskin.js', 'ft_sjoslag.js', 'ft_tal_data.js', 'ft_krig.js', 'ft_chile_manus.js'].forEach(function (f) { require(path.join(J, f)); });
var FT = globalThis.FT, C = FT.CHILE, MK = FT.Maskin, S = FT.Sjo, K = FT.Krig;
function koll(namn, ok, extra) { console.log((ok ? '  ok   ' : '  FEL  ') + namn + (extra ? '  (' + extra + ')' : '')); if (!ok) fel++; }

// ── Manuset ──
var sagor = { ANKOMST: C.ANKOMST, SLUPEN: C.SLUPEN, STRANDEN: C.STRANDEN, KROGEN: C.KROGEN, FALTET: C.FALTET, BUKTEN: C.BUKTEN, HEM: C.HEM }, trasiga = [], tomma = [];
Object.keys(sagor).forEach(function (k) { var N = sagor[k]; Object.keys(N).forEach(function (id) { var n = N[id];
  (n.val || []).forEach(function (v) { if (v.till && !N[v.till] && !/^(r0|slut)$/.test(v.till)) trasiga.push(k + '.' + id + ' → ' + v.till); });
  if (!(n.text || n.holl || []).length) tomma.push(k + '.' + id); }); });
koll('varje val i berättelsen leder till en nod som finns', !trasiga.length, trasiga.join(', '));
koll('ingen nod är tom', !tomma.length, tomma.join(', '));
koll('samtalet har fyra frågor med ett bra, ett tomt och ett dåligt svar var', C.SAMTAL.length === 4 && C.SAMTAL.every(function (Q) { return Q.val.map(function (v) { return v.p; }).sort().join() === '-1,0,2' && Q.val.every(function (v) { return v.svar.length >= 2 && /^"/.test(v.t); }); }));
koll('presidenten säger varför efter varje svar', C.SAMTAL.every(function (Q) { return Q.val.every(function (v) { return v.svar.filter(function (s) { return C.vem(s) === 'perez'; }).length >= 2; }); }));
(function () {      // ingen får fastna: den som lämnar en övning ska alltid få frågan om att gå vidare utan den
  var src = require('fs').readFileSync(path.join(J, 'ft_chile.js'), 'utf8'), i = src.indexOf('function ovning(del)'), ov = src.slice(i, src.indexOf('function minnetStart()', i));
  koll('en övning som lämnas leder till valet att gå vidare', i > 0 && ov.indexOf('lamnat()') < 0 && (ov.match(/ejKlar\(del\)/g) || []).length >= 3 && /st\.val\[g\] = 'nej'/.test(src.slice(src.indexOf('function ejKlar'), i)));
})();
koll('delarna växlar mellan berättelse och övning', C.DELAR.length === 12 && C.DELAR.filter(function (d) { return d.typ === 'ovning'; }).map(function (d) { return d.id; }).join() === 'maskin,tork,order,slag,sjo');
// allt som läses upp har spanska
var rader = []; require(path.join(__dirname, '..', 'tts', 'tillagg_chile.js'))(FT, FT.TAL.roller, function (r) { rader.push(r); });
var ES = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'tts', 'spanska', 'del11.json'), 'utf8')), ES13 = path.join(__dirname, '..', 'tts', 'spanska', 'del13.json');
[ES13, path.join(__dirname, '..', 'tts', 'spanska', 'del14.json')].forEach(function (f) { if (fs.existsSync(f)) { var e = JSON.parse(fs.readFileSync(f, 'utf8')); Object.keys(e).forEach(function (k) { ES[k] = e[k]; }); } });      // del13: elitstyrkans presentation, del14: resans nya delar och lägerelden
var utan = rader.filter(function (r) { return !ES[r.id]; });
koll('varje stycke som läses upp har en spansk översättning', rader.length > 130 && !utan.length, rader.length + ' stycken' + (utan.length ? ', saknas: ' + utan.map(function (r) { return r.id; }).join(' ') : ''));
koll('rösterna finns: presidenten, Tomás och elitstyrkan', ['perez', 'tomas', 'ask_rojas', 'ask_bloom', 'ask_villalba', 'ask_gomez'].every(function (k) { return FT.TAL.roller[k] && rader.some(function (r) { return r.roll === k; }); }));

// ── Kriget: prologen → Chile → norr eller söder ──
function efter(data) { var St = K.nytt(); K.avgor(St, null, {}); var pa = St.pos; if (data) K.momData(St, 'chile', data); K.avgor(St, null, {}); return { pa: pa, pos: St.pos, dipl: St.bonus.dipl, flag: !!St.flag.chile }; }
var bra = efter({ klar: true, samtal: 8 }), svagt = efter({ klar: true, samtal: 2 }), forbi = efter(null);
koll('resan kommer direkt efter prologen och leder till första vägvalet', bra.pa === 'chile' && bra.pos === 'val_ns' && K.nod('chile').maste === true);
koll('ett gott samtal ger en poäng i Diplomati, ett svagt ingen', bra.dipl === 1 && svagt.dipl === 0 && bra.flag && svagt.flag);
koll('den som hoppar över resan får ingenting', forbi.pos === 'val_ns' && forbi.dipl === 0 && !forbi.flag);

// ── Ångslupen ──
function provtur(vantan, stadat) {
  var St = MK.nytt({ ovning: true, seed: 11, niva: 0, stad: stadat ? { nyckel: 1, hammare: 1, kanna: 1, trassel: 1, trasor: 1, spill: 1, krus: 1, aska: 1 } : { hammare: 1, kanna: 1, trassel: 1, krus: 1, aska: 1 } }), gjort = {};
  for (var i = 0; i < 20000 && !St.over; i++) { MK.steg(St, 0.05); if (vantan) for (var id in St.fel) if (St.t - St.fel[id].t0 > vantan && MK.kan(St) && !gjort[id]) { gjort[id] = 1; MK.atgard(St, MK.FEL[id].fix); } }
  return St.over ? MK.betyg(St) : null;
}
var snabb = provtur(1.5, true), inget = provtur(0, false), stokig = provtur(1.5, false);
koll('provturen: den som lyssnar och har städat får högsta betyg', snabb && snabb.grad === 'lysande' && snabb.stat.ratt === 3, snabb && snabb.grad + ', framme ' + snabb.ankomst);
koll('provturen: den som inte gör något kommer ändå fram, och pannan sprängs aldrig', inget && inget.typ === 'framme' && inget.stat.raddad === 3, inget && inget.typ + ', Tomás grep in ' + inget.stat.raddad + ' gånger');
koll('provturen: det som låg kvar märks i betyget', stokig && stokig.grad !== 'lysande' && stokig.stat.stok + stokig.stat.letat > 0, stokig && stokig.grad);
var vanlig = MK.nytt({ seed: 3 });
koll('det riktiga maskinrummet är orört', !vanlig.ovning && vanlig.stracka === MK.STRACKA && vanlig.schema.length === 8 && MK.klocka(0) === '02.00');

// ── Fältövningen ──
var sc = FT.SCEN.ovning, ut = [];
for (var fro = 1; fro <= 8; fro++) { var G = FT.nytt(sc, { niva: 0, seed: fro }), n = 0; G.aiConf = { py: { stans: 'anfall' } }; while (!G.over && n++ < 4000) { if (!FT.AI.nasta(G)) FT.slutaTur(G); } ut.push(G.over ? G.over.grad : 'ej klar'); }
koll('fältövningen går att vinna, och tar alltid slut', ut.every(function (g) { return g === 'lysande' || g === 'seger' || g === 'taktisk'; }), ut.join(' '));
var G0 = FT.nytt(sc, { niva: 0, seed: 1 }), m = 0; while (!G0.over && m++ < 60) FT.slutaTur(G0);
koll('den som inte rör ett förband får ett slut ändå', G0.over && G0.over.grad === 'nederlag' && G0.over.tur === sc.turer);
koll('övningen syns inte bland slagen, och sidorna heter blå och röd', sc.ovning === true && sc.sidor.py === 'Blå sidan' && FT.NAT.cl.sida === 'py' && FT.NAT.cr.sida === 'al');

// ── Bomullssäckarna ──
function sjo(fro, spela) {
  S.byKarta(S.KARTA_BUKT); var B = S.nyOvning({ seed: fro }); S.starta(B); var t = S.spelare(B), e = S.hitta(B, 'esmeralda'), k = 0;
  while (B.fas === 'strid' && k++ < 20000) {
    if (spela) { t.ord = 3; var dx = e.x - t.x, dy = e.y - t.y, d = Math.hypot(dx, dy), rel = S.vinkel(Math.atan2(dy, dx) - t.h); t.rodMal = Math.max(-1, Math.min(1, (d > 260 ? rel : S.vinkel(rel - (rel > 0 ? 1 : -1) * Math.PI / 2)) * 2)); ['bab', 'sty'].forEach(function (s) { if (S.ibagen(B, t, s).length) S.eld(B, t, s); }); }
    S.steg(B, 0.1); B.hand = [];
  }
  return { r: B.slut, hela: B.skepp.every(function (s) { return s.hp === 1 && s.status !== 'sjunker' && s.status !== 'sjunken'; }) };
}
var vinster = 0, allaSlut = true, ingenSkada = true;
for (fro = 1; fro <= 8; fro++) { var x = sjo(fro, true); if (!x.r) allaSlut = false; else if (x.r.grad === 'lysande' || x.r.grad === 'seger') vinster++; if (!x.hela) ingenSkada = false; }
var stilla = sjo(3, false);
koll('den som styr och skjuter vinner för det mesta över Esmeralda', vinster >= 6, vinster + ' av 8');
koll('övningen tar alltid slut, också för den som står still', allaSlut && stilla.r && stilla.r.tid === true, stilla.r && stilla.r.py + '–' + stilla.r.br);
koll('bomull skadar inga fartyg', ingenSkada && stilla.hela);
S.byKarta(S.KARTA_RIACHUELO); var Br = S.nytt({ seed: 3 });
koll('det riktiga sjöslaget är orört', !Br.ovning && Br.skepp.length === 17 && S.spelare(Br).id === 'tacuari' && S.KARTA.oar[0].namn === 'Ön');

// ── rådgivaren: att skriva en order ──
var OR = require('../js/falttag/ft_chile_order.js'), CO = C.ORDER;
koll('rådgivarens två övningar har fyra led var, med rapport för både det som står och det som saknas', ['dipl', 'strid'].every(function (k) { var X = CO[k]; return X.led.length === 4 && X.led.every(function (l) { return X.ja[l] && X.nej[l] && X.namn[l]; }) && X.dom.length === 3 && X.fardiga.length === 2; }));
koll('den genomtänkta färdiga ordern har alla fyra led, den hastiga inget', ['dipl', 'strid'].every(function (k) { return OR.utfall(k, OR.tolka(CO[k].fardiga[0][1], k)).n === 4 && OR.utfall(k, OR.tolka(CO[k].fardiga[1][1], k)).n === 0; }));
var u1 = OR.utfall('strid', OR.tolka('Ta kanonerna när trumpeten blåser.', 'strid'));
koll('det som saknas fyller mottagaren i själv, och det syns i rapporten', u1.n === 2 && u1.saknas.length === 2 && u1.rader.length === 4 && u1.rader[1] === CO.strid.nej['var'] && u1.rader[0] === CO.strid.ja.mal && u1.dom === CO.strid.dom[1]);
koll('ett svar från en AI räknar bara övningens egna led', JSON.stringify(OR.fran({ mal: true, ton: 'ja', grans: false, hittepa: true }, 'dipl')) === '{"mal":true,"ton":true,"grans":false,"fel":false}');
koll('uppdraget till AI:n nämner mottagaren och de fyra leden', /kapten Urrutia/.test(OR.aiSystem('strid')) && /"nar"/.test(OR.aiSystem('strid')) && /Rojas/.test(OR.aiSystem('dipl')));

console.log(fel ? '\n' + fel + ' FEL' : '\nAllt gick igenom.'); process.exit(fel ? 1 : 0);
