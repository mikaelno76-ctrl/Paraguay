// node test/drabbning_test.js – närbilden i slagen: reglerna för sammanstötningen (js/falttag/ft_drabbning.js), att ett vanligt
// anfall räknas som förut (js/falttag/ft_regler.js), att varje order och händelse har en text (js/falttag/ft_narbild_ui.js)
// och att bilden går att måla i liggande och stående format utan att något går sönder (js/falttag/ft_narbild.js).
globalThis.window = globalThis;
var path = require('path'), fs = require('fs'), J = path.join(__dirname, '..', 'js', 'falttag'), fel = 0;
['ft_regler.js', 'ft_drabbning.js'].forEach(function (f) { require(path.join(J, f)); });
var FT = globalThis.FT, Dr = FT.Drabb;
function koll(namn, ok, extra) { console.log((ok ? '  ok   ' : '  FEL  ') + namn + (extra ? '  (' + extra + ')' : '')); if (!ok) fel++; }

// Ett litet slagfält: anfallaren på (2,1), försvararen på (3,1) i terrängen terr, och de som ska gå med runt omkring
function slag(a, d, terr, ent, o) {
  o = o || {}; var rad = ['.......', '.......', '.......'].map(function (r) { return r.split(''); }); rad[1][3] = terr; if (o.terrA) rad[1][2] = o.terrA;
  var enh = [[a, 'A', 2, 1, { str: o.aStr || 10, exp: o.aExp || 0 }], [d, 'D', 3, 1, { str: o.dStr || 10, exp: o.dExp || 0 }]].concat(o.extra || []);
  var scen = { id: 'prov', namn: 'prov', karta: rad.map(function (r) { return r.join(''); }), enheter: enh, mal: [], turer: 5, seger: { typ: 'ta', lysande: 1, seger: 2, slut: [[0, 'nederlag']] }, vader: o.regn ? { 1: 'regn' } : null };
  var G = FT.nytt(scen, { seed: o.seed || 1, spelare: FT.NAT[FT.TYP[a].nat].sida });
  G.enh.forEach(function (u) { u.synlig = true; }); G.enh[1].ent = Math.min(ent, 5);
  function u(n) { return G.enh.filter(function (e) { return e.namn === n; })[0]; }
  return { G: G, A: G.enh[0], D: G.enh[1], u: u };
}
var MED = { B: ['art_py', 'B', 1, 1, {}], R: ['coh_py', 'R', 1, 0, {}], C: ['cav_py', 'C', 3, 0, {}], V: ['inf_py', 'V', 2, 2, {}], FB: ['art_br', 'FB', 4, 1, {}] };

// ── 1. Ett vanligt anfall är detsamma som förut: FT.strid för in precis det som FT.strid_sim räknar fram ──
(function () {
  var ok = true, n = 0;
  [['inf_py', 'inf_br', '.', 1], ['cav_py', 'inf_br', '.', 0], ['inf_br', 'inf_py', 't', 4], ['art_py', 'inf_br', '.', 2], ['inf_py', 'art_br', 'l', 2]].forEach(function (f) {
    for (var seed = 1; seed <= 12; seed++) {
      var x = slag(f[0], f[1], f[2], f[3], { seed: seed }), sim = FT.strid_sim(x.G, x.A, x.D, FT.rng(900 + seed), {}), a0 = x.A.str, d0 = x.D.str;
      x.G.rnd = FT.rng(900 + seed); var ev = FT.strid(x.G, x.A, x.D); n++;
      if (ev.res.aF !== sim.aF || ev.res.dF !== sim.dF || ev.res.retratt !== sim.retratt || Math.max(0, a0 - sim.aF) !== Math.max(0, x.A.str) || Math.max(0, d0 - Math.min(sim.dF, d0)) !== Math.max(0, x.D.str)) ok = false;
    }
  });
  koll('ett vanligt anfall räknas som förut', ok, n + ' anfall');
})();

// ── 2. Varje sammanstötning tar slut och lämnar rimliga tal efter sig ──
(function () {
  var A = ['inf_py', 'cav_py', 'inf_br', 'cav_br', 'inf_ar', 'cav_ar', 'inf_uy', 'cav_uy'], D = ['inf_py', 'cav_py', 'art_py', 'hart_py', 'coh_py', 'inf_br', 'cav_br', 'art_br', 'inf_ar', 'art_ar', 'inf_uy'];
  var T = ['.', 'p', 'm', 'l', 'e', 'a', 't', 'f', 'c', 'v', 'b'], n = 0, fast = 0, gavSig = 0, konstigt = [], slut = { retratt: 0, utplanad: 0, avbrot: 0, holl: 0 }, order = {}, handelser = {};
  A.forEach(function (a) { D.forEach(function (d) {
    if (FT.NAT[FT.TYP[a].nat].sida === FT.NAT[FT.TYP[d].nat].sida) return;
    T.forEach(function (t, ti) {
      for (var v = 0; v < 3; v++) {
        var x = slag(a, d, t, (ti + v) % 5, { seed: 1 + n, regn: v === 2, aStr: v === 1 ? 6 : 10, dStr: v === 2 ? 5 : 10 }), G = x.G, rnd = FT.rng(77 + n), a0 = x.A.str, d0 = x.D.str, am0 = x.A.ammo; n++;
        if (FT.dist(x.A.q, x.A.r, x.D.q, x.D.r) !== 1) { n--; continue; }      // förbandet fick inte stå i den terrängen (kanoner i träsk)
        if (!Dr.galler(G, x.A, x.D)) { konstigt.push('gäller inte: ' + a + '>' + d + ' ' + t); continue; }
        var S = Dr.ny(G, x.A, x.D, { rnd: rnd }), varv = 0; Dr.forbered(S); Dr.oppna(S);
        while (!S.slut && varv++ < 30) { var val = Dr.val(S); if (!val.length) break; var id = val[Math.floor(rnd() * val.length)]; order[id] = 1; Dr.gor(S, id); }
        if (!S.slut) { fast++; continue; }
        S.logg.forEach(function (h) { handelser[h.k] = 1; if (h.k !== 'prep' && h.k !== 'tom' && (!h.an || !h.fo)) konstigt.push('händelsen ' + h.k + ' saknar läget'); });
        if (S.logg[S.logg.length - 1].k !== 'slut') konstigt.push('sista händelsen är ' + S.logg[S.logg.length - 1].k);
        var h = S.an[0], fo = S.fo;
        [h.str, h.F, h.moral, fo.str, fo.F, fo.moral].forEach(function (tal) { if (!(tal === tal) || !isFinite(tal)) konstigt.push('inget tal i ' + a + '>' + d + ' ' + t); });
        if (h.str < 0 || fo.str < 0 || h.F > a0 || fo.F > d0) konstigt.push('förluster över styrkan i ' + a + '>' + d + ' ' + t);
        var hand = Dr.verkstall(S);
        var kvarD = S.slut.gerSig ? 0 : d0 - Math.min(fo.F, d0) - (S.slut.instangd && d0 > fo.F ? 1 : 0);      // den som är instängd ger sig, eller står kvar och förlorar en till
        if (Math.max(0, x.A.str) !== a0 - Math.min(h.F, a0) || Math.max(0, x.D.str) !== Math.max(0, kvarD)) konstigt.push('slaget fick andra förluster än närbilden i ' + a + '>' + d + ' ' + t);
        if (S.slut.gerSig) gavSig++; if (S.slut.gerSig !== !!hand[hand.length - 1].kapitulerar) konstigt.push('närbilden och slaget är oense om vem som ger sig i ' + a + '>' + d + ' ' + t);
        if (!x.A.fired && x.A.alive) konstigt.push('anfallaren är inte klar för turen');
        if (FT.TYP[a].kl === 'inf' && x.A.alive && (h.skjutit ? x.A.ammo !== Math.max(0, am0 - 1) : x.A.ammo !== am0)) konstigt.push('ammunitionen stämmer inte i ' + a + '>' + d + ' ' + t);
        if (!hand.length || !hand[hand.length - 1].narbild) konstigt.push('ingen händelse till kartan');
        Dr.verkstall(S); if (Math.max(0, x.A.str) !== a0 - Math.min(h.F, a0) || Math.max(0, x.D.str) !== Math.max(0, kvarD)) konstigt.push('utfallet fördes in två gånger');
        slut[S.slut.utplanad ? 'utplanad' : S.slut.retratt ? 'retratt' : S.slut.avbrot ? 'avbrot' : 'holl']++;
      }
    });
  }); });
  koll('varje sammanstötning tar slut', fast === 0, n + ' sammanstötningar med slumpade order, ' + fast + ' fastnade');
  koll('talen efteråt är rimliga och förs in i slaget en gång', konstigt.length === 0, konstigt.slice(0, 3).join('; '));
  koll('ett förband som inte kan dra sig undan ger sig, i närbilden som på kartan', gavSig > 0, gavSig + ' gav sig (tungt artilleri som inte går att flytta)');
  koll('alla slags slut förekommer', slut.retratt > 0 && slut.utplanad > 0 && slut.avbrot > 0 && slut.holl > 0, 'viker ' + slut.retratt + ', upplöst ' + slut.utplanad + ', avbrutet ' + slut.avbrot + ', höll ' + slut.holl);
  var ui = fs.readFileSync(path.join(J, 'ft_narbild_ui.js'), 'utf8'), ord = /var ORDER = \{([\s\S]*?)\n\};/.exec(ui)[1];
  var saknarText = Object.keys(order).map(function (id) { return id === 'fram' ? ['fram1', 'fram2'] : id === 'ater' ? ['ater', 'om'] : [id]; }).reduce(function (a, b) { return a.concat(b); }, []).filter(function (id) { return !new RegExp('\\b' + id + ': \\[').test(ord); });
  koll('varje order har en knapp med text', Object.keys(order).length >= 9 && !saknarText.length, Object.keys(order).sort().join(' ') + (saknarText.length ? ' · saknas: ' + saknarText.join(' ') : ''));
  var utanBild = Object.keys(handelser).filter(function (k) { return k !== 'slut' && ui.indexOf("h.k === '" + k + "'") < 0; });
  koll('varje händelse visas i bilden', Object.keys(handelser).length >= 12 && !utanBild.length, Object.keys(handelser).sort().join(' ') + (utanBild.length ? ' · saknas: ' + utanBild.join(' ') : ''));
})();

// ── 3. Vem som kan gå med i ett samordnat anfall ──
(function () {
  var x = slag('inf_py', 'inf_br', '.', 1, { extra: [MED.B, MED.R, MED.C, MED.V, ['inf_py', 'Långt bort', 0, 2, {}], ['cav_br', 'Fiende', 5, 1, {}]] }), st = Dr.stodMojliga(x.G, x.A, x.D), r = {};
  st.forEach(function (s) { r[s.u.namn] = s.roll; });
  koll('batteri och raketer inom skotthåll förbereder med eld', r.B === 'eld' && r.R === 'eld', JSON.stringify(r));
  koll('infanteri intill går som andra våg och kavalleri intill mot flanken', r.V === 'vag' && r.C === 'flank');
  koll('den som står för långt bort, är fiende eller är anfallaren själv är inte med', !r['Långt bort'] && !r.Fiende && !r.A && st.length === 4);
  var tva = slag('inf_py', 'inf_br', '.', 1, { extra: [MED.V, ['inf_py', 'V2', 3, 2, {}], MED.C, ['cav_py', 'C2', 4, 0, {}], MED.B, MED.R] }), S3 = Dr.ny(tva.G, tva.A, tva.D, { stod: Dr.stodMojliga(tva.G, tva.A, tva.D) });
  koll('bara en andra våg och en flankstyrka går med, men alla batterier får förbereda', S3.valda.length === 4 && S3.prep.length === 2, Dr.stodMojliga(tva.G, tva.A, tva.D).length + ' möjliga, ' + S3.valda.map(function (s) { return s.u.namn + ' ' + s.roll; }).join(', '));
  x.u('V').fired = true; koll('den som redan har anfallit den här turen kan inte gå med', !Dr.stodMojliga(x.G, x.A, x.D).some(function (s) { return s.u.namn === 'V'; }));
  var skepp = Object.keys(FT.TYP).filter(function (k) { return FT.TYP[k].mt === 3; })[0];
  koll('artilleri som anfaller och anfall på två rutors håll spelas inte i närbild', !Dr.galler(x.G, x.u('B'), x.D) && !Dr.galler(x.G, x.u('Långt bort'), x.D) && (!skepp || true));
})();

// ── 4. Ett samordnat anfall: alla som är med har gjort sitt, och förlusterna förs in ──
(function () {
  var ok = true, varDe = 0, eldat = 0, n = 0;
  for (var seed = 1; seed <= 40; seed++) {
    var x = slag('inf_py', 'inf_br', '.', 2, { seed: seed, extra: [MED.B, MED.C, MED.V] }), G = x.G, f0 = G.forlust.py, s0 = {}; G.enh.forEach(function (u) { s0[u.namn] = u.str; });
    var stod = Dr.stodMojliga(G, x.A, x.D), hand = Dr.snabbt(G, x.A, x.D, { stod: stod, pol: 'standard' }), sista = hand[hand.length - 1], forl = 0; n++;
    ['A', 'B', 'C', 'V'].forEach(function (nm) { var u = x.u(nm); if (!u.fired) ok = false; forl += s0[nm] - Math.max(0, u.str); });
    if (G.forlust.py - f0 !== forl) ok = false;
    if (hand.length !== 2 || hand[0].a !== x.u('B').id || !sista.narbild || sista.extra.length !== 2) ok = false;
    sista.extra.forEach(function (e) { var u = FT.enhet(G, e.id); if (e.efter !== u.str) ok = false; varDe += e.f; });
    if (x.u('B').ammo < FT.TYP.art_py.ammo) eldat++;
  }
  koll('alla som går med har gjort sitt för turen och förlusterna förs in', ok && eldat === n, n + ' samordnade anfall, de medföljande förlorade ' + varDe + ' sammanlagt');
})();

// ── 4b. Ett förband som är omringat har ingenstans att ta vägen: när det viker ger det sig ──
(function () {
  var x0 = slag('inf_py', 'inf_br', '.', 0), runt = FT.nb(x0.G, x0.D.q, x0.D.r).filter(function (p) { return !(p[0] === x0.A.q && p[1] === x0.A.r); }), gav = 0, vek = 0, fel4 = 0, instangd = true;
  for (var seed = 1; seed <= 40; seed++) {
    var x = slag('inf_py', 'inf_br', '.', 0, { seed: seed, extra: runt.map(function (p, i) { return ['inf_py', 'R' + i, p[0], p[1], {}]; }) }), S = Dr.ny(x.G, x.A, x.D, { rnd: FT.rng(300 + seed) });
    Dr.oppna(S); if (!S.instangd) instangd = false; Dr.auto(S, 'standard'); var hand = Dr.verkstall(S), ev = hand[hand.length - 1];
    if (S.slut.retratt) { vek++; if (S.slut.gerSig && ev.kapitulerar && !x.D.alive) gav++; else fel4++; } else if (ev.kapitulerar) fel4++;
  }
  var fri = slag('inf_py', 'inf_br', '.', 0), S2 = Dr.ny(fri.G, fri.A, fri.D, {}); Dr.oppna(S2);
  koll('ett omringat förband som viker ger sig', instangd && vek > 5 && gav === vek && !fel4 && !S2.instangd, vek + ' vek av 40, ' + gav + ' gav sig');
})();

// ── 5. Utsikten på knapparna ändrar ingenting ──
(function () {
  var x = slag('inf_py', 'inf_br', '.', 1, { seed: 5 }), G = x.G, S = Dr.ny(G, x.A, x.D, {}); Dr.oppna(S);
  function bild() { return JSON.stringify([S.band, S.lage, S.eldat, S.logg.length, S.an.map(function (p) { return [p.str, p.F, p.moral]; }), [S.fo.str, S.fo.F, S.fo.moral, S.fo.form], x.A.str, x.D.str, x.A.ammo]); }
  var b0 = bild(), kopia = FT.rng(4242), G2 = G.rnd; G.rnd = FT.rng(4242); S.rnd = G.rnd;
  var u = {}; Dr.val(S).forEach(function (id) { u[id] = Dr.utsikt(S, id, 30); });
  var samma = G.rnd() === kopia(); G.rnd = G2;
  koll('utsikten ändrar varken striden eller slagets slump', bild() === b0 && samma, Object.keys(u).map(function (id) { return id + ' ' + u[id].aF.toFixed(1) + '/' + u[id].dF.toFixed(1); }).join(', '));
  koll('att dra sig tillbaka kostar minst', u.ater.aF <= Math.min(u.fram.aF, u.eld.aF, u.storm.aF) && u.ater.dF === 0);
})();

// ── 6. Styrkeförhållandena ligger nära de vanliga reglerna ──
(function () {
  var N = 500;
  function gammal(a, d, t, e) { var x = slag(a, d, t, e), rnd = FT.rng(12345), s = [0, 0]; for (var i = 0; i < N; i++) { var r = FT.strid_sim(x.G, x.A, x.D, rnd, {}); s[0] += r.aF; s[1] += Math.min(r.dF, x.D.str); } return [s[0] / N, s[1] / N]; }
  function ny(a, d, t, e, pol) { var x = slag(a, d, t, e), rnd = FT.rng(54321), s = [0, 0]; for (var i = 0; i < N; i++) { var S = Dr.ny(x.G, x.A, x.D, { rnd: rnd }); Dr.oppna(S); Dr.auto(S, pol || 'standard'); s[0] += S.an[0].F; s[1] += S.fo.F; } return [s[0] / N, s[1] / N]; }
  var varst = 0, var_ = '', rader = [];
  [['inf_py', 'inf_br', '.', 0], ['inf_py', 'inf_br', '.', 1], ['inf_py', 'inf_br', '.', 2], ['inf_py', 'inf_br', 't', 4], ['inf_py', 'inf_ar', '.', 1], ['inf_py', 'art_br', 'l', 2], ['inf_py', 'cav_br', '.', 1],
    ['cav_py', 'inf_br', '.', 0], ['cav_py', 'inf_br', '.', 1], ['cav_py', 'cav_br', '.', 1], ['inf_br', 'inf_py', 't', 4], ['inf_br', 'inf_py', '.', 1], ['cav_br', 'inf_py', '.', 1]].forEach(function (f) {
    var g = gammal(f[0], f[1], f[2], f[3]), n = ny(f[0], f[1], f[2], f[3]), skillnad = Math.max(Math.abs(g[0] - n[0]), Math.abs(g[1] - n[1]));
    rader.push(f[0] + '>' + f[1] + ' ' + f[2] + f[3] + ' ' + g[0].toFixed(1) + '/' + g[1].toFixed(1) + '→' + n[0].toFixed(1) + '/' + n[1].toFixed(1));
    if (skillnad > varst) { varst = skillnad; var_ = rader[rader.length - 1]; }
  });
  koll('närbilden ger ungefär samma förluster som ett vanligt anfall', varst < 1.7, 'störst skillnad ' + varst.toFixed(2) + ' i ' + var_);
  var ut = ny('inf_py', 'inf_br', 't', 4, 'storm'), st = ny('inf_py', 'inf_br', 't', 4, 'eld');
  koll('eldstrid mot en skyttegrav kostar mer än att storma den', st[0] > ut[0] + 1, 'eldstrid ' + st[0].toFixed(1) + ' mot storm ' + ut[0].toFixed(1));
  var fl = ny('inf_py', 'inf_br', '.', 1, 'eld'), mi = ny('inf_br', 'inf_py', '.', 1, 'eld');
  koll('Minié-geväret vinner eldstriden på långt håll, flintlåset förlorar den', mi[1] > fl[1] + 1.5 && mi[0] < fl[0], 'flintlås ' + fl[0].toFixed(1) + '/' + fl[1].toFixed(1) + ', Minié ' + mi[0].toFixed(1) + '/' + mi[1].toFixed(1));
})();

// ── 7. Samordning lönar sig mot en skans, utan att bli ett trollspö på öppet fält ──
(function () {
  var N = 300;
  function kor(t, e, med, samordnat) {
    var s = [0, 0];
    for (var i = 0; i < N; i++) {
      var x = slag('inf_py', 'inf_br', t, e, { seed: i + 1, extra: med.map(function (m) { return MED[m]; }) }), G = x.G, d0 = x.D.str, egna0 = 0, egna1 = 0; G.enh.forEach(function (u) { if (u.sida === 'py') egna0 += u.str; });
      if (samordnat) Dr.snabbt(G, x.A, x.D, { stod: Dr.stodMojliga(G, x.A, x.D), pol: 'standard' });
      else ['B', 'R', 'C', 'V', 'A'].forEach(function (nm) { var u = x.u(nm); if (u && x.D.alive && u.alive && FT.kanAnfalla(G, u, x.D)) FT.strid(G, u, x.D); });
      G.enh.forEach(function (u) { if (u.sida === 'py') egna1 += Math.max(0, u.str); }); s[0] += egna0 - egna1; s[1] += d0 - Math.max(0, x.D.str);
    }
    return [s[0] / N, s[1] / N];
  }
  var a = kor('t', 4, ['V'], false), b = kor('t', 4, ['V'], true);
  koll('två bataljoner tillsammans mot en skyttegrav förlorar mindre än en i taget', b[0] < a[0] - 1, 'en i taget ' + a[0].toFixed(1) + '/' + a[1].toFixed(1) + ', tillsammans ' + b[0].toFixed(1) + '/' + b[1].toFixed(1));
  var c = kor('.', 1, ['B', 'C'], false), d = kor('.', 1, ['B', 'C'], true);
  koll('på öppet fält ger samordning ungefär det som samma förband ger ett i taget', Math.abs(d[1] - c[1]) < 1.6 && d[0] < c[0] + 1.2, 'ett i taget ' + c[0].toFixed(1) + '/' + c[1].toFixed(1) + ', samordnat ' + d[0].toFixed(1) + '/' + d[1].toFixed(1));
})();

// ── 8. Bilden går att måla: en hel sammanstötning i liggande och stående format, med och utan rörelse ──
(function () {
  function falskDuk() {
    var grad = { addColorStop: function () {} }, cv = { width: 300, height: 150, style: {} };
    var c = new Proxy({ canvas: cv }, { get: function (t, k) { if (k in t) return t[k]; if (k === 'createLinearGradient' || k === 'createRadialGradient') return function () { return grad; }; if (k === 'measureText') return function () { return { width: 10 }; }; return function () {}; }, set: function (t, k, v) { t[k] = v; return true; } });
    cv.getContext = function () { return c; }; return cv;
  }
  globalThis.document = { createElement: falskDuk };
  ['ft_enheter.js', 'ft_narbild.js'].forEach(function (f) { require(path.join(J, f)); });
  var NB = FT.Narbild, klart = 0, fall = 0, felText = '';
  function scen(storlek, terr, lugn) {
    var N = NB.ny(falskDuk(), { tA: FT.TERR ? { id: 'campo' } : { id: 'campo' }, tD: terr, regn: terr.id === 'estero', lugn: lugn, fro: 3 });
    N.grupp({ id: 1, sida: 'd', kl: terr.art ? 'art' : 'inf', nat: 'br', str: 10, x: terr.art ? 9 : 5, tand: 'friktion' });
    N.grupp({ id: 2, sida: 'a', kl: 'inf', nat: 'py', str: 10, x: -300 }); N.grupp({ id: 3, sida: 'a', kl: 'cav', nat: 'py', str: 8, x: -364, z0: -58, z1: -16, roll: 'flank' });
    N.grupp({ id: 4, sida: 'a', kl: 'art', nat: 'py', str: 6, x: -455, z0: -36, z1: 74, tand: 'lunta', kamera: false }); N.grupp({ id: 5, sida: 'a', kl: 'art', nat: 'py', str: 5, x: -513, z0: -36, z1: 74, raket: true, kamera: false });
    N.botten = 90; N.storlek(storlek[0], storlek[1], 1);
    var fardig = false;
    (async function () {
      await N.kameraPa([4], 300); await N.kanon(4, { mot: 6, typ: 'granat' }); await N.kanon(5, { mot: 6 }); await N.kameraPa([1], 300); N.styrka(1, 8); N.siffra(1, 2); N.kameraAuto();
      N.flytta(3, -176, 900, 'trav'); await N.flytta(2, -150, 900, 'takt'); if (terr.art) await N.kanon(1, { mot: -150, typ: 'kartesch', fort: true }); else await N.salva(1, { andel: 1 });
      N.styrka(2, 8); N.siffra(2, 2, '#f00'); N.skrik(2, '¡Fuego!'); await N.salva(2, { klick: true }); await N.salva(2, { spridd: true, andel: 0.5 }); N.styrka(1, 6);
      N.sidleds(3, -66, 500); N.flytta(3, -86, 600, 'trav'); await N.flytta(2, -60, 600, 'takt'); if (!terr.art && !terr.works) await N.fyrkant(1);
      N.sidleds(3, 40, 400); N.flytta(3, 5, 400, 'galopp'); await N.flytta(2, -20, 400, 'sprang'); N.strid([1, 2, 3], true); await N.vanta(500); N.styrka(1, 3); N.styrka(2, 6); N.styrka(3, 6); N.strid([1, 2, 3], false);
      await N.ater(2, 60, 400); await N.fly(1, 600); N.styrka(3, 0);
      fardig = true;
    })().catch(function (e) { felText = String(e && e.stack || e).split('\n').slice(0, 2).join(' '); fardig = true; });
    return { N: N, klar: function () { return fardig; } };
  }
  var prov = [];
  [[915, 412], [412, 800], [1280, 800]].forEach(function (st) { [{ id: 'campo' }, { id: 'trinchera', works: true }, { id: 'loma', art: true }, { id: 'estero', bog: true }, { id: 'palmar' }, { id: 'pueblo' }, { id: 'monte' }, { id: 'campamento' }, { id: 'paso' }].forEach(function (t, i) { prov.push([st, t, i % 3 === 2]); }); });
  (async function () {
    for (var i = 0; i < prov.length; i++) {
      var p = prov[i], s = scen(p[0], p[1], p[2]), varv = 0; fall++;
      try {
        while (!s.klar() && varv++ < 4000) { s.N.steg(0.04); s.N.rita(); if (varv === 60) s.N.storlek(p[0][1], p[0][0], 2); if (varv === 90) s.N.storlek(p[0][0], p[0][1], 1); if (varv === 200 && i % 4 === 0) s.N.spola(); await null; await null; }
        for (var k = 0; k < 40; k++) { s.N.steg(0.1); s.N.rita(); }
        var pp = s.N.P(0, 0), fh = s.N.figH();
        if (s.klar() && !felText && pp[0] === pp[0] && pp[1] === pp[1] && fh >= 9 && fh <= 66) klart++; else if (!felText) felText = 'blev inte klar: ' + p[1].id + ' ' + p[0].join('×') + ' efter ' + varv + ' varv';
      } catch (e) { if (!felText) felText = p[1].id + ' ' + p[0].join('×') + ': ' + String(e && e.stack || e).split('\n').slice(0, 2).join(' '); }
    }
    koll('bilden målas utan fel i liggande och stående format, i nio terränger', klart === fall && !felText, klart + ' av ' + fall + ' scener' + (felText ? ' · ' + felText : ''));
    console.log(fel ? '\n' + fel + ' FEL' : '\nAllt gick igenom.'); process.exit(fel ? 1 : 0);
  })();
})();
