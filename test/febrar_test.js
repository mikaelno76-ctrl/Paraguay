/* Provspelare för febrarna (js/falttag/ft_febrar.js) och för evakueringen i slagen (js/falttag/ft_regler.js).
   Kör: node test/febrar_test.js */
var F = require('../js/falttag/ft_febrar.js');
var fel = 0;
function koll(namn, ok, info) { console.log((ok ? '  ok   ' : '  FEL  ') + namn + (info ? '  (' + info + ')' : '')); if (!ok) fel++; }
function sjuka(c) { return F.sjuka(c); }
// Undersöker de kompanier som har flest sjuka och inte är undersökta i dag (helst de som aldrig har blivit det)
function fraga(G) { var l = G.komp.filter(function (c) { return F.kanUndersoka(G, c.id); }).sort(function (a, b) { return (a.sett ? 1 : 0) - (b.sett ? 1 : 0) || sjuka(b) - sjuka(a); }); while (G.fragor > 0 && l.length) F.undersok(G, l.shift().id); }
var BOT = {
  // Läser mönstret: vattnet för koleran, sänkan för frossan, filtarna för fläckfebern, och åtgärdar också dem som ännu inte är sjuka.
  // Var tälten står syns på kartan, så den som har sett frossa i sänkan flyttar alla som ligger där.
  klok: function (G) {
    fraga(G); var sedda = G.komp.filter(function (c) { return c.sett; });
    var kol = sedda.filter(function (c) { return c.sett.symtom.indexOf('kolera') >= 0; }), kallor = {}; kol.forEach(function (c) { kallor[c.sett.vatten] = (kallor[c.sett.vatten] || 0) + 1; });
    var k = Object.keys(kallor).filter(function (x) { return x !== 'vadet'; }).sort(function (a, b) { return kallor[b] - kallor[a]; })[0]; if (k && F.kan(G, 'vakt', k)) F.gor(G, 'vakt', k);
    G.komp.filter(function (c) { return ((c.sett && c.sett.filt) || c.lan) && !c.kokad; }).sort(function (a, b) { return sjuka(b) - sjuka(a); }).forEach(function (c) { if (F.kan(G, 'koka', c.id)) F.gor(G, 'koka', c.id); });
    (sedda.some(function (c) { return c.sett.symtom.indexOf('frossa') >= 0 && c.sett.mark === 'sanka'; }) ? G.komp : []).filter(function (c) { return c.mark === 'sanka' && !c.flyttad; }).sort(function (a, b) { return sjuka(b) - sjuka(a); }).forEach(function (c) { if (F.kan(G, 'flytta', c.id)) F.gor(G, 'flytta', c.id); });
    sedda.filter(function (c) { return c.sett.symtom.indexOf('frossa') >= 0 && !c.kina; }).sort(function (a, b) { return b.sjuk.frossa - a.sjuk.frossa; }).forEach(function (c) { if (F.kan(G, 'kina', c.id)) F.gor(G, 'kina', c.id); });
  },
  // Rätt bot, men bara för dem som redan visar symtomen
  symtom: function (G) {
    fraga(G); var sedda = G.komp.filter(function (c) { return c.sett; });
    var kol = sedda.filter(function (c) { return c.sett.symtom.indexOf('kolera') >= 0; })[0]; if (kol && F.kan(G, 'vakt', kol.sett.vatten)) F.gor(G, 'vakt', kol.sett.vatten);
    sedda.forEach(function (c) { if (c.sett.symtom.indexOf('flack') >= 0 && F.kan(G, 'koka', c.id)) F.gor(G, 'koka', c.id); if (c.sett.symtom.indexOf('frossa') >= 0) { if (F.kan(G, 'flytta', c.id)) F.gor(G, 'flytta', c.id); if (F.kan(G, 'kina', c.id)) F.gor(G, 'kina', c.id); } });
  },
  // Ser bara "feber": flyttar tälten för båda febrarna, kokar aldrig något, och ger kinabark till den som har prickar
  fel: function (G) {
    fraga(G); var sedda = G.komp.filter(function (c) { return c.sett; });
    var kol = sedda.filter(function (c) { return c.sett.symtom.indexOf('kolera') >= 0; })[0]; if (kol && F.kan(G, 'vakt', kol.sett.vatten)) F.gor(G, 'vakt', kol.sett.vatten);
    sedda.forEach(function (c) { if (c.sett.symtom.indexOf('flack') >= 0 || c.sett.symtom.indexOf('frossa') >= 0) { if (F.kan(G, 'flytta', c.id)) F.gor(G, 'flytta', c.id); if (c.sett.symtom.indexOf('flack') >= 0 && F.kan(G, 'kina', c.id)) F.gor(G, 'kina', c.id); } });
  },
  // Tittar i två dagar innan något görs, och spelar sedan klokt
  sen: function (G) { if (G.dag <= 2) return fraga(G); BOT.klok(G); },
  // Hittar vattnet och sänkan men förstår aldrig filtarna
  utanFilt: function (G) { var kan = F.kan; F.kan = function (g, a, m) { return a !== 'koka' && kan(g, a, m); }; BOT.klok(G); F.kan = kan; },
  ingen: function () {}
};
function spela(bot, seed, tek) { var G = F.nytt(seed, tek), v = 0; while (!G.slut && v++ < 20) { BOT[bot](G); F.natt(G); } return G; }
function kor(bot, tek) { var g = { lysande: 0, seger: 0, taktisk: 0, nederlag: 0 }, N = 300, dod = 0, lista = []; for (var i = 0; i < N; i++) { var b = F.betyg(spela(bot, 100 + i * 7, tek)); g[b.grad]++; dod += b.dod; lista.push(b.dod); } lista.sort(function (a, b) { return a - b; }); return { g: g, N: N, dod: dod / N, klarar: 1 - g.nederlag / N, p10: lista[Math.floor(N * 0.1)], p50: lista[Math.floor(N * 0.5)], p90: lista[Math.floor(N * 0.9)] }; }
function rad(n, x) { function pr(k) { return ('  ' + Math.round(100 * x.g[k] / x.N)).slice(-3) + ' %'; } return ('   ' + n + '                         ').slice(0, 26) + 'L ' + pr('lysande') + '  S ' + pr('seger') + '  T ' + pr('taktisk') + '  N ' + pr('nederlag') + '   döda ' + Math.round(x.dod) + ' (' + x.p10 + '–' + x.p50 + '–' + x.p90 + ')'; }
var R = {}; [['klok', 'klok'], ['klok med fältmedicin', 'klok', { hygien: 1, kokt: 1 }], ['bara symtomen', 'symtom'], ['väntar två dagar', 'sen'], ['missar filtarna', 'utanFilt'], ['ser bara feber', 'fel'], ['gör ingenting', 'ingen']].forEach(function (q) { R[q[0]] = kor(q[1], q[2]); console.log(rad(q[0], R[q[0]])); });

console.log('');
koll('den som läser mönstren klarar banan, och ofta lysande', R.klok.klarar === 1 && R.klok.g.lysande / R.klok.N > 0.25 && R.klok.g.lysande / R.klok.N < 0.7, Math.round(R.klok.dod) + ' döda');
koll('den som bara behandlar dem som redan är sjuka klarar sig sämre', R['bara symtomen'].dod > R.klok.dod + 12 && R['bara symtomen'].klarar > 0.9);
koll('den som tvekar i två dagar klarar det ibland, den som aldrig förstår filtarna gör det inte', R['väntar två dagar'].klarar > 0.3 && R['väntar två dagar'].klarar < 0.9 && R['missar filtarna'].klarar < 0.15, Math.round(100 * R['väntar två dagar'].klarar) + ' % och ' + Math.round(100 * R['missar filtarna'].klarar) + ' %');
koll('den som blandar ihop febrarna förlorar', R['ser bara feber'].g.nederlag / R['ser bara feber'].N > 0.9);
koll('den som inget gör förlorar', R['gör ingenting'].klarar === 0);
koll('fältmedicinen hjälper', R['klok med fältmedicin'].dod < R.klok.dod - 5);
var G = F.nytt(7);
koll('tolv kompanier, en dålig vattenplats som inte är vadet, fyra i sänkan och fyra med filtar ur bytet', G.komp.length === 12 && G.kalla !== 'vadet' && G.komp.filter(function (c) { return c.mark === 'sanka'; }).length === 4 && G.komp.filter(function (c) { return c.filt; }).length === 4);
koll('minst ett kompani har två febrar på en gång', [3, 9, 21, 40, 77].every(function (s) { var H = F.nytt(s); return H.komp.some(function (c) { return c.mark === 'sanka' && c.filt; }); }));
koll('det har redan börjat när Gómez kommer dit', F.summa(G).sjuk > 20);
var sj = G.komp.filter(function (c) { return c.mark === 'sanka' && c.filt; })[0], r0 = F.undersok(G, sj.id), rp = F.rapport(G, sj.id);
koll('en undersökning kostar en fråga och visar symtom och vanor', G.fragor === F.FRAGOR - 1 && r0.symtom.indexOf('frossa') >= 0 && r0.symtom.indexOf('flack') >= 0 && /sänkan/.test(rp.vanor) && /filtar ur bytet/.test(rp.vanor) && rp.symtom.length === r0.symtom.length);
koll('samma kompani undersöks inte två gånger samma dag', !F.kanUndersoka(G, sj.id));
var fl = G.komp.filter(function (c) { return c.mark === 'hojd' && !c.filt; })[0], a1 = F.gor(G, 'flytta', fl.id), a2 = F.gor(G, 'koka', sj.id);
koll('fel åtgärd kostar ett arbetslag och gör ingen nytta, rätt åtgärd stänger vägen', a1.ok && !a1.nytta && a2.ok && a2.nytta && G.arbete === 0 && G.fel === 1 && !F.utsatt(G, sj, 'flack') && F.utsatt(G, sj, 'frossa'));
koll('utan arbetslag går inget mer att göra, men kinabarken räknas för sig', !F.kan(G, 'vakt', 'brunnen') && F.kan(G, 'kina', sj.id) && F.gor(G, 'kina', sj.id).nytta && G.kina === F.KINA - 1);
F.natt(G); koll('natten ger nya frågor och arbetslag', G.dag === 2 && G.arbete === F.ARBETE && G.fragor === F.FRAGOR && G.natten.dag === 1);
var fel0 = F.gor(G, 'vakt', G.kalla === 'brunnen' ? 'lagunen' : 'brunnen'), ratt = F.gor(G, 'vakt', G.kalla);
koll('vakt vid fel vatten hjälper inte, vakt vid rätt stoppar koleran', !fel0.nytta && ratt.nytta && F.stoppad(G).kolera && !F.kan(G, 'vakt', 'vadet'));
var b0 = F.betyg(spela('klok', 5)); koll('betyget säger om evakueringen är lärd och om vattnet hittades', b0.evak === (b0.grad !== 'nederlag') && b0.lost === true && F.betyg(spela('ingen', 5)).evak === false);

// ── evakueringen i slagen ──
var path = require('path'), J = path.join(__dirname, '..', 'js', 'falttag'); ['ft_regler.js', 'ft_ai.js', 'ft_scen.js'].forEach(function (f) { require(path.join(J, f)); });
var FT = globalThis.FT, sc = FT.SCEN.ovning;
function slag(evak) { return FT.nytt(sc, { seed: 3, niva: 0, evak: evak }); }
function egna(S) { return FT.levande(S, S.spelare); }
function tillTur(S, t) { var v = 0, ev = []; while (S.tur < t && !S.over && v++ < 40) ev = ev.concat(FT.slutaTur(S)); while (S.sida !== S.spelare && !S.over && v++ < 60) ev = ev.concat(FT.slutaTur(S)); return ev; }
var S1 = slag(true), u = egna(S1)[0], n0 = egna(S1).length, str0 = u.str0; FT._doda(S1, u);
koll('en utplånad trupp bärs till fältsjukhuset', !u.alive && S1.evak.kvar === 0 && S1.evak.pa && S1.evak.pa.tur === 4 && egna(S1).length === n0 - 1);
var ev1 = tillTur(S1, 3); koll('den är borta i tre rundor', egna(S1).length === n0 - 1 && S1.evak.pa !== null);
var ev2 = tillTur(S1, 4), tb = egna(S1).filter(function (x) { return x.aterkom; })[0];
koll('sedan kommer den tillbaka med tre tiondelar av styrkan', !!tb && tb.str === Math.max(1, Math.round(0.3 * str0)) && tb.namn === u.namn && egna(S1).length === n0 && ev2.some(function (e) { return e.evak; }), tb ? tb.str + ' av ' + str0 : '');
var u2 = egna(S1).filter(function (x) { return !x.aterkom; })[0]; FT._doda(S1, u2); FT._doda(S1, tb);
koll('det händer bara en gång per slag', S1.evak.pa === null && egna(S1).length === n0 - 2);
var S2 = slag(true), k = egna(S2)[0]; FT._doda(S2, k, true); koll('den som ger sig bärs inte bort', S2.evak.kvar === 1 && S2.evak.pa === null);
var fi = FT.levande(S2, 'al')[0]; FT._doda(S2, fi); koll('fiendens trupper evakueras inte', S2.evak.kvar === 1);
// genom en riktig strid: händelsen säger vem som bars bort, och förlusterna räknas om när truppen kommer tillbaka
var S4 = slag(true), d4 = egna(S4)[0], a4 = FT.levande(S4, 'al')[0], e4 = null, v4 = 0; d4.str = 1; d4.ent = 0;
while (d4.alive && v4++ < 60) { a4.str = 10; a4.ammo = 9; a4.fired = false; e4 = FT.strid(S4, a4, d4); }
koll('striden säger vem som bärs till fältsjukhuset', !d4.alive && e4 && e4.dDod && (e4.kapitulerar ? e4.evak == null : e4.evak === d4.id), e4 && e4.kapitulerar ? 'gav sig' : 'bars bort');
if (e4 && !e4.kapitulerar) { var f0 = S4.forlust.py, s0 = S4.start.py; tillTur(S4, 4); var t4 = egna(S4).filter(function (x) { return x.aterkom; })[0]; koll('de som kommer tillbaka räknas inte längre som förlorade', !!t4 && S4.start.py === s0 && S4.forlust.py === Math.max(0, f0 - t4.str), f0 + ' blir ' + S4.forlust.py); }
var S3 = slag(false), w = egna(S3)[0]; FT._doda(S3, w); koll('utan lärdomen är en utplånad trupp borta', !S3.evak && !w.alive);
console.log(fel ? '\n' + fel + ' fel.' : '\nAllt gick igenom.');
if (fel) process.exit(1);
