// node test/kolonn_test.js – slagen i kolonnskala: kolonnerna och deras delar (js/falttag/ft_kolonn.js), minislagets nya skeden
// (js/falttag/ft_drabbning.js: reserven, försvararens reserv och batteri, graven, förföljelsen), att de vanliga slagen är orörda,
// att slaget Tuyutí i fyra kolonner går att spela till slut och att skärmen har en text för varje ny händelse.
globalThis.window = globalThis;
var path = require('path'), fs = require('fs'), ROT = path.join(__dirname, '..'), J = path.join(ROT, 'js', 'falttag'), fel = 0;
['ft_regler.js', 'ft_ai.js', 'ft_drabbning.js'].forEach(function (f) { require(path.join(J, f)); });
var FT = globalThis.FT, Dr = FT.Drabb, strid0 = FT.strid;
['ft_kolonn.js', 'ft_scen.js'].forEach(function (f) { require(path.join(J, f)); });
var Kol = FT.Kol, SC = FT.SCEN.tuyuti_k;
function koll(namn, ok, extra) { console.log((ok ? '  ok   ' : '  FEL  ') + namn + (extra ? '  (' + extra + ')' : '')); if (!ok) fel++; }
function nytt(seed, o) { o = o || {}; var G = FT.nytt(SC, { seed: seed, spelare: 'py', niva: o.niva == null ? 1 : o.niva, evak: o.evak }); Kol.borja(G, { forsk: o.forsk, traning: o.traning }); G.enh.forEach(function (u) { u.synlig = true; if (o.kand) u.kand = true; }); return G; }
function u(G, n) { return G.enh.filter(function (e) { return e.namn.indexOf(n) >= 0; })[0]; }
function stall(G, A, q, r) { G.at[A.r * G.W + A.q] = null; A.q = q; A.r = r; G.at[r * G.W + q] = A; }
function summa(x) { var n = 0; x.delar.forEach(function (p) { n += p.str; }); return n; }
function plan(G, A, D, val) { var p = Kol.plan0(G, A, D, false); Kol.roller(G, A, D).forEach(function (r) { var v = val[r.del.T.kl]; if (v != null && r.val.indexOf(v) >= 0) p.roller[r.del.id] = v; }); return p; }
function spela(S, pol) { Kol.forbered(S); Kol.oppna(S); Dr.auto(S, pol || 'standard'); return S; }
function har(S, k, f) { return S.logg.some(function (h) { return h.k === k && (!f || f(h)); }); }
var ALLT = { inf: 'vag', cav: 'flank', art: 'eld' }, FORS = { inf: 'reserv', cav: 'jakt', art: 'eld' };

// ── 1. De vanliga slagen är orörda: skalet runt FT.strid släpper igenom förband utan delar ──
(function () {
  var rad = ['.......', '.......', '.......'], ok = true, n = 0;
  [['inf_py', 'inf_br'], ['cav_py', 'inf_br'], ['art_py', 'inf_br'], ['inf_br', 'inf_py']].forEach(function (f) {
    for (var seed = 1; seed <= 10; seed++) {
      var sc = { id: 'p', namn: 'p', karta: rad, enheter: [[f[0], 'A', 2, 1, {}], [f[1], 'D', 3, 1, {}]], mal: [], turer: 3, seger: { typ: 'ta', lysande: 1, seger: 2, slut: [[0, 'nederlag']] } };
      var G1 = FT.nytt(sc, { seed: seed, spelare: FT.NAT[FT.TYP[f[0]].nat].sida }), G2 = FT.nytt(sc, { seed: seed, spelare: FT.NAT[FT.TYP[f[0]].nat].sida });
      G1.enh.concat(G2.enh).forEach(function (x) { x.synlig = true; });
      var a = FT.strid(G1, G1.enh[0], G1.enh[1]), b = strid0(G2, G2.enh[0], G2.enh[1]); n++;
      if (JSON.stringify(a.res) !== JSON.stringify(b.res) || G1.enh[0].str !== G2.enh[0].str || G1.enh[1].str !== G2.enh[1].str || G1.enh[0].delar) ok = false;
    }
  });
  koll('ett vanligt anfall räknas likadant med kolonnreglerna laddade', ok, n + ' anfall');
})();

// ── 2. Uppställningen ──
(function () {
  var G = nytt(3), d = u(G, 'Díaz'), m = u(G, 'Mallet'), r = u(G, 'Resquín');
  koll('varje förband i slaget är en kolonn med delar, och styrkan på kartan är 10', G.enh.every(function (x) { return x.delar && x.delar.length >= 1 && x.str === 10 && x.alive; }), G.enh.length + ' förband');
  koll('styrkan vid slagets början räknar delarna', G.start.py === summa(d) + summa(u(G, 'Marcó')) + summa(r) && G.start.al > 120, JSON.stringify(G.start));
  koll('den friskaste linjen går främst, och rytterikolonnen leds av rytteri', Kol.huvud(d).namn === 'Första linjen' && Kol.huvud(r).T.kl === 'cav');
  d.delar[0].str = 4; Kol.synk(d);
  koll('en sliten första linje avlöses av den andra', Kol.huvud(d).namn === 'Andra linjen' && d.str === Math.round(10 * summa(d) / 29), 'styrka ' + d.str);
  koll('ett batteri med täcktrupp stormar inte', Kol.huvud(m) === null && Kol.fram(m).T.kl === 'art');
  koll('Mallets grav finns alltid', !!G.gravar['6,3'] && G.gravar['6,3'].kand === false);
  var extra = 0; for (var s = 1; s <= 40; s++) if (Object.keys(nytt(s).gravar).length > 1) extra++;
  koll('ibland ligger det en grav till, inte alltid', extra > 8 && extra < 36, extra + ' av 40');
  var G0 = nytt(3, { niva: 0 });
  koll('på lätt nivå är fiendens kolonner tunnare, delarna med', u(G0, 'Sampaio').str === 8 && summa(u(G0, 'Sampaio')) < 17 && u(G0, 'Díaz').str === 10);
})();

// ── 3. Anfallsplanen ──
(function () {
  var G = nytt(3, { kand: true }), A = u(G, 'Díaz'), D = u(G, 'Sampaio'); stall(G, A, 5, 3);
  var r = Kol.roller(G, A, D), p0 = Kol.plan0(G, A, D, false), pa = Kol.plan0(G, A, D, true);
  koll('fotfolk kan gå tätt efter eller stå i reserv, rytteri mot flanken eller hållas, kanoner förbereda eller stå över',
    r.length === 3 && r[0].val.join() === 'vag,reserv' && r[1].val.join() === 'flank,jakt' && r[2].val.join() === 'eld,');
  koll('spelarens förslag håller andra linjen i reserv, datorns sätter in allt', p0.roller[r[0].del.id] === 'reserv' && pa.roller[r[0].del.id] === 'vag' && p0.roller[r[2].del.id] === 'eld');
  var F = u(G, 'Flores'); stall(G, A, 4, 2);
  koll('mot en skyttegrav finns ingen flank för rytteriet', Kol.roller(G, A, F)[1].val.join() === 'jakt');
  var R = u(G, 'Resquín'), C = u(G, 'Cáceres'); stall(G, R, 13, 2);
  koll('i rytterikolonnen kan andra linjen rida med eller hållas', Kol.roller(G, R, C)[0].val.join() === 'vag,jakt');
  stall(G, A, 5, 3); var Mc = u(G, 'Marcó'); stall(G, Mc, 4, 4);
  koll('en kolonn som står intill målet kan gå med', Kol.grannar(G, A, D).length === 1 && Kol.grannar(G, A, D)[0] === Mc);
})();

// ── 4. Ett minislag förs in rätt ──
(function () {
  var ok = true, okSum = true, okStr = true, n = 0, vunna = 0, sista = '';
  for (var seed = 1; seed <= 60; seed++) {
    var G = nytt(seed, { kand: true }), A = u(G, 'Díaz'), D = u(G, 'Osórios'); stall(G, A, 4, 5);
    var a0 = summa(A), d0 = summa(D), fl = { py: G.forlust.py, al: G.forlust.al };
    var S = spela(Kol.ny(G, A, D, plan(G, A, D, seed % 2 ? ALLT : FORS), {}), seed % 3 ? 'standard' : 'storm'), ev = Kol.verkstall(S)[0]; n++;
    if (ev.retratt || ev.dDod) vunna++;
    if (G.forlust.py - fl.py !== a0 - summa(A) || G.forlust.al - fl.al !== d0 - summa(D) || ev.real.a !== a0 - summa(A)) { okSum = false; sista = seed + ': ' + JSON.stringify(ev.real) + ' ' + (a0 - summa(A)) + '/' + (d0 - summa(D)); }
    [A, D].forEach(function (x) { if (x.alive !== (x.str > 0) || (x.alive && x.str !== x._agg) || x.delar.some(function (p) { return p.str < 0 || p.str > p.str0 || p.str !== Math.round(p.str); })) okStr = false; });
    if (!A.fired || !ev.narbild || Kol.verkstall(S).length) ok = false;
  }
  koll('förlusterna skrivs på delarna och räknas en gång', okSum, sista);
  koll('kolonnens styrka på kartan följer delarna', okStr);
  koll('anfallaren har gjort sitt, och utfallet förs bara in en gång', ok, n + ' minislag, ' + vunna + ' vunna');
})();

// ── 5. Utsikten ändrar ingenting och håller sig till det spelaren vet ──
(function () {
  var G = nytt(7), A = u(G, 'Marcó'), D = u(G, 'Mallet'); stall(G, A, 5, 2);
  function bild() { return JSON.stringify(G.enh.map(function (x) { return [x.str, x.ammo, x.exp, x.q, x.r, x.fired, x.delar.map(function (p) { return [p.str, p.ammo, p.supp]; })]; })) + JSON.stringify(G.forlust) + JSON.stringify(G.gravar); }
  var fore = bild(), vet = Kol.utsikt(G, A, D, plan(G, A, D, ALLT), 200), sant = Kol.utsikt(G, A, D, plan(G, A, D, ALLT), 200, { sant: true });
  koll('utsikten ändrar ingenting i slaget', bild() === fore);
  koll('en okänd grav och en okänd täcktrupp finns inte i utsikten, men i verkligheten', vet.viker > sant.viker + 0.25 && sant.aF > vet.aF + 1, 'tror ' + Math.round(vet.viker * 100) + ' %, blir ' + Math.round(sant.viker * 100) + ' %');
  D.kand = true; G.gravar['6,3'].kand = true; var vet2 = Kol.utsikt(G, A, D, plan(G, A, D, ALLT), 200);
  koll('när graven och täcktruppen är kända stämmer utsikten', Math.abs(vet2.viker - sant.viker) < 0.15, Math.round(vet2.viker * 100) + ' % mot ' + Math.round(sant.viker * 100) + ' %');
  var pl = plan(G, A, D, ALLT), fore2 = bild(), f1 = Kol.utsikt(G, A, D, pl, 50, { fro: 4711 }), mellan = Kol.utsikt(G, A, D, plan(G, A, D, FORS), 50, { fro: 4711 }), f2 = Kol.utsikt(G, A, D, pl, 50, { fro: 4711 });
  koll('samma plan visar samma utsikt varje gång, och en annan plan visar en annan', JSON.stringify(f1) === JSON.stringify(f2) && JSON.stringify(f1) !== JSON.stringify(mellan) && bild() === fore2, 'vi ' + f1.aF.toFixed(1) + ' de ' + f1.dF.toFixed(1));
  koll('utsikten ger ett spann i hela tal runt medeltalet', f1.a.length === 2 && f1.a[0] <= f1.aF && f1.aF <= f1.a[1] && f1.d[0] <= f1.dF && f1.dF <= f1.d[1] && f1.a[0] === Math.round(f1.a[0]) && f1.d[1] === Math.round(f1.d[1]), 'vi ' + f1.a.join('–') + ', de ' + f1.d.join('–'));
  koll('graderna går från hopplöst till mycket goda utsikter', ['ingen', 'liten', 'oviss', 'god', 'saker'].join() === [0.05, 0.2, 0.5, 0.7, 0.9].map(Dr.grad).join() && Dr.spann([5, 1, 3, 2, 4, 9, 0, 6, 7, 8, 10]).join() === '1,9');
})();

// ── 5b. Det tänkta värsta fallet bakom en okänd linje: sämre än det vi vet, och oberoende av vad som verkligen står där ──
(function () {
  var G = nytt(9), A = u(G, 'Díaz'), D = u(G, 'Sampaio'); stall(G, A, 5, 3);
  var pl = plan(G, A, D, FORS), vet = Kol.utsikt(G, A, D, pl, 120, { fro: 31 }), tank = Kol.utsikt(G, A, D, pl, 120, { fro: 31, tank: true });
  koll('med en tänkt reserv och kanoner bakom linjen blir utsikten sämre', tank.aF > vet.aF + 0.8 && tank.viker <= vet.viker && tank.a[1] >= vet.a[1], 'vi ' + vet.a.join('–') + ' mot ' + tank.a.join('–'));
  var fore = JSON.stringify(tank); D.delar[1].str = 0; Kol.synk(D); var utan = JSON.stringify(Kol.utsikt(G, A, D, pl, 120, { fro: 31, tank: true }));
  koll('det tänkta fallet röjer inte vad som verkligen står bakom linjen', fore === utan);
  D.kand = true; var kand = Kol.utsikt(G, A, D, pl, 120, { fro: 31, tank: true }), sant = Kol.utsikt(G, A, D, pl, 120, { fro: 31 });
  koll('är fienden känd räknas det som verkligen står där, inget tänkt', JSON.stringify(kand) === JSON.stringify(sant));
  var G2 = nytt(9), R = u(G2, 'Resquín'), C = u(G2, 'Cáceres'); stall(G2, R, 12, 2);
  var S = Kol.ny(G2, R, C, plan(G2, R, C, FORS), { sim: true, vet: true, tank: true }); Kol.oppna(S);
  koll('bakom rytteri tänks en reserv av rytteri och inga kanoner', !!S.fres && S.fres.kl === 'cav' && !S.batt && C.delar.length === 1);
})();

// ── 6. Graven och hinderritten ──
(function () {
  var utan = 0, med = 0, hopp = 0, stopp = 0, kand = true, sett = true, N = 50;
  for (var seed = 1; seed <= N; seed++) {
    [false, true].forEach(function (h) {
      var G = nytt(seed, { kand: true, forsk: { hinderritt: h } }), A = u(G, 'Resquín'), D = u(G, 'Mallet'); stall(G, A, 7, 2);
      var S = spela(Kol.ny(G, A, D, plan(G, A, D, ALLT), {})), ev = Kol.verkstall(S)[0];
      if (ev.retratt || ev.dDod) { if (h) med++; else utan++; }
      if (har(S, 'grav', function (x) { return x.hopp; })) hopp++; if (har(S, 'grav', function (x) { return x.hopp === false; })) stopp++;
      if (har(S, 'grav') && !G.gravar['6,3'].kand) kand = false;
      if (h && har(S, 'grav') && !G.hoppSett) sett = false;
    });
  }
  koll('utan hinderritt kommer rytteriet aldrig över graven', utan === 0 && stopp > N * 0.8, stopp + ' gånger vid kanten');
  koll('med hinderritt tar rytteriet graven i språnget och vinner ofta', med > N * 0.5 && hopp > N * 0.8, med + ' av ' + N + ' vunna');
  koll('den som har stått vid graven känner till den sedan', kand && sett);
  var G = nytt(4, { kand: true }), A = u(G, 'Marcó'), D = u(G, 'Mallet'); stall(G, A, 5, 2); G.gravar['6,3'].kand = true;
  koll('känner spelaren till graven föreslås inte rytteriet mot flanken', Kol.plan0(G, A, D, false).roller[Kol.roller(G, A, D)[1].del.id] === 'jakt');
  var Gh = nytt(4, { kand: true, forsk: { hinderritt: true } }); stall(Gh, u(Gh, 'Marcó'), 5, 2); Gh.gravar['6,3'].kand = true;
  koll('med hinderritt föreslås flanken trots graven', Kol.plan0(Gh, u(Gh, 'Marcó'), u(Gh, 'Mallet'), false).roller[Kol.roller(Gh, u(Gh, 'Marcó'), u(Gh, 'Mallet'))[1].del.id] === 'flank');
})();

// ── 7. Reserven: krisen, att sätta in den, och återtåget ──
(function () {
  var kris = 0, ihand = 0, allt = 0, raddad = 0, okRoll = true, okMoral = true, inNu = 0, tackt = 0, otackt = 0, nT = 0, nO = 0, N = 150;
  for (var seed = 1; seed <= N; seed++) {
    var G = nytt(seed, { kand: true }), A = u(G, 'Marcó'), D = u(G, 'Sampaio'); stall(G, A, 5, 3);
    var S = Kol.ny(G, A, D, plan(G, A, D, FORS), {}); Kol.forbered(S); Kol.oppna(S);
    var n = 0, v;
    while (!S.slut && n++ < 30) {
      v = Dr.val(S); if (!v.length) break;
      if (S.lage === 'kris') {
        kris++; var m0 = S.an[0].moral, hall = Dr.hallna(S);
        if (v.join() !== 'reserv,ater' || !hall.length) okRoll = false;
        var hand = !!S.krisHand; if (hand) ihand++;
        if (seed % 2) { Dr.gor(S, 'reserv'); if (S.an.some(function (p) { return p.roll === 'reserv' || (p.roll === 'jakt' && !S.grav); })) okMoral = false; }      // allt som hålls tillbaka går in (utom rytteri framför en grav)
        else { Dr.gor(S, 'in:' + hall[0].id); if (S.an.filter(function (p) { return p.id === hall[0].id; })[0].roll !== hall[0].roll || !S.an.some(function (p) { return p.roll === 'jakt'; })) okMoral = false; }      // bara den ena
        if ((hand ? !S.slut : S.lage !== 'val') || (hand && !har(S, 'hand', function (h) { return h.andra; }))) okMoral = false;
        if (seed % 2) { allt++; if (S.slut && S.slut.vinner === 'a') raddad++; }
        continue;
      }
      Dr.gor(S, Dr.POL.standard(S, v));
    }
    // samma anfall, men andra linjen sätts in direkt när första frågan kommer
    var G2 = nytt(seed, { kand: true }), A2 = u(G2, 'Marcó'), D2 = u(G2, 'Sampaio'); stall(G2, A2, 5, 3);
    var S2 = Kol.ny(G2, A2, D2, plan(G2, A2, D2, FORS), {}); Kol.forbered(S2); Kol.oppna(S2);
    if (!S2.slut && Dr.hallna(S2).some(function (x) { return x.roll === 'vag'; })) { var id = Dr.hallna(S2).filter(function (x) { return x.roll === 'vag'; })[0].id, e = Dr.gor(S2, 'in:' + id); if (e.length === 1 && e[0].k === 'reserv' && !Dr.hallna(S2).some(function (x) { return x.id === id; })) inNu++; }
    // återtåget: med något i reserv kostar det mindre
    [FORS, ALLT].forEach(function (pl, i) {
      var G3 = nytt(seed, { kand: true }), A3 = u(G3, 'Marcó'), D3 = u(G3, 'Sampaio'); stall(G3, A3, 5, 3);
      var S3 = Kol.ny(G3, A3, D3, plan(G3, A3, D3, pl), {}); Kol.forbered(S3); Kol.oppna(S3); if (S3.slut) return;
      Dr.gor(S3, 'fram'); if (S3.slut || S3.lage !== 'val') return; var f0 = 0; S3.an.forEach(function (p) { f0 += p.F; }); Dr.gor(S3, 'ater'); var f1 = 0; S3.an.forEach(function (p) { f1 += p.F; });
      if (i) { otackt += f1 - f0; nO++; } else { tackt += f1 - f0; nT++; }
    });
  }
  koll('när det står och väger och något hålls tillbaka kommer frågan', kris > N * 0.2 && okRoll, kris + ' kriser på ' + N + ' anfall, ' + ihand + ' mitt i handgemänget');
  koll('reserven går in i rätt roll och avgör andra varvet', okMoral && raddad > allt * 0.15, raddad + ' av ' + allt + ' kriser där allt sattes in slutade med seger');
  koll('det som hålls tillbaka går att sätta in när en order ska ges', inNu > N * 0.9, inNu + ' av ' + N);
  koll('ett återtåg som täcks kostar mindre', nT > 50 && nO > 50 && tackt / nT < otackt / nO * 0.8, (tackt / nT).toFixed(2) + ' mot ' + (otackt / nO).toFixed(2));
})();

// ── 8. Försvararens reserv och batteri ──
(function () {
  var inne = 0, block = 0, flank = 0, batteld = 0, okBunden = true, N = 120;
  for (var seed = 1; seed <= N; seed++) {
    var G = nytt(seed, { kand: true }), A = u(G, 'Díaz'), D = u(G, 'Osórios'); stall(G, A, 4, 5);
    var S = spela(Kol.ny(G, A, D, plan(G, A, D, ALLT), {})); if (har(S, 'freserv')) inne++;
    var Gb = nytt(seed, { kand: true }), Ab = u(Gb, 'Díaz'), Db = u(Gb, 'Osórios'); stall(Gb, Ab, 4, 5); Db.ent = 2;      // batteriet: mot en fiende som har hunnit gräva ner sig, utan förberedande eld
    if (har(spela(Kol.ny(Gb, Ab, Db, plan(Gb, Ab, Db, { inf: 'vag', cav: 'flank', art: '' }), {})), 'eld', function (h) { return h.av != null; })) batteld++;
    if (har(S, 'flank', function (h) { return h.traff; })) flank++;
    Kol.verkstall(S);
    if (S.fresIn && D.alive) { var Mc = u(G, 'Marcó'); stall(G, Mc, 3, 5); if (FT.dist(Mc.q, Mc.r, D.q, D.r) === 1) { var S2 = Kol.ny(G, Mc, D, null, {}); if (S2 && S2.fdel.res && S2.fdel.res.id === S.fres.id) okBunden = false; } }
    // utan andra våg står deras reserv orörd när rytteriet kommer runt
    var G3 = nytt(seed, { kand: true }), A3 = u(G3, 'Díaz'), D3 = u(G3, 'Osórios'); stall(G3, A3, 4, 5); D3.ent = 2;
    var S3 = spela(Kol.ny(G3, A3, D3, plan(G3, A3, D3, { inf: 'reserv', cav: 'flank', art: '' }), {}), 'storm'); if (har(S3, 'flank', function (h) { return h.reserv; })) block++;
  }
  koll('försvararens reserv går in när anfallet kommer med en andra våg', inne > N * 0.8, inne + ' av ' + N);
  koll('då är flanken öppen för rytteriet', flank > N * 0.5, flank + ' av ' + N);
  koll('utan andra våg tar deras reserv emot den som kommer runt flanken', block > N * 0.3, block + ' av ' + N);
  koll('försvararens eget batteri skjuter jämsides med linjen', batteld > N * 0.7, batteld + ' av ' + N);
  koll('en reserv som har satts in står inte till buds en gång till samma tur', okBunden);
})();

// ── 8b. Reserven har gått upp i linjen och håller den, fast linjens egen del är förbrukad: förbandet står kvar ──
// (Fallet är sällsynt i spel, ungefär ett minislag på femhundra, så det ställs upp för hand: eld tar fyra av linjens fem, reserven på fem går in,
//  och handgemänget tar fyra till. Linjens del är slut, reserven har två kvar, och anfallet är avslaget.)
(function () {
  var G = nytt(5, { kand: true }), A = u(G, 'Marcó'), D = u(G, 'Sampaio'); stall(G, A, 5, 3);
  D.delar[0].str = 5; D.delar[1].str = 5; Kol.synk(D);
  var S = Kol.ny(G, A, D, plan(G, A, D, FORS), {}); Kol.oppna(S);
  var ratt = S.fo && S.fres && S.kol.fd.fram === D.delar[0] && S.fres.u === D.delar[1] && S.fo.str === 5 && S.fres.str === 5;
  S.fo.F0 = 4; S.fo.F = 8; S.fo.str = 2; S.fres.ihop = true; S.fres.fore = 1; S.an[0].F = 2; S.an[0].str -= 2; S.lage = 'slut';
  S.slut = { retratt: false, kontakt: true, avbrot: false, hart: true, vinner: 'd', utplanad: false, instangd: false, gerSig: false };
  var ev = Kol.verkstall(S)[0];
  koll('den sammanslagna linjen höll: försvararen står kvar, med reserven som ny linje', ratt && !ev.retratt && D.alive && D.q === 5 && D.r === 4 && D.delar[0].str === 0 && D.delar[1].str === 2 && Kol.fram(D) === D.delar[1], 'delar ' + D.delar.map(function (p) { return p.str; }).join(','));
})();

// ── 9. Förföljelsen ──
(function () {
  var erbjuds = 0, mer = 0, lika = 0, kan = 0, N = 120;
  for (var seed = 1; seed <= N; seed++) {
    var G = nytt(seed, { kand: true }), A = u(G, 'Díaz'), D = u(G, 'Osórios'); stall(G, A, 4, 5);
    var S = Kol.ny(G, A, D, plan(G, A, D, { inf: 'vag', cav: 'jakt', art: 'eld' }), {}); Kol.forbered(S); Kol.oppna(S);
    var n = 0; while (!S.slut && n++ < 30) { var v = Dr.val(S); if (!v.length) break; Dr.gor(S, S.lage === 'kris' ? 'reserv' : Dr.POL.standard(S, v)); }
    if (!Dr.efterVal(S).length) continue; erbjuds++;
    var C = Dr.kopia(S, FT.rng(seed)); C.slut = S.slut; var f0 = S.fo.F; Dr.efter(C, 'ordna'); if (C.fo.F === f0 && !Dr.efterVal(C).length) lika++;
    var e = Dr.efter(S, 'forfolj'); if (S.fo.F > f0) mer++; if (e[0].kanoner > 0) kan++;
  }
  koll('rytteri som har hållits tillbaka kan förfölja den som viker', erbjuds > N * 0.4, erbjuds + ' av ' + N);
  koll('förföljelsen kostar fienden mer, och pjäser blir kvar', mer > erbjuds * 0.6 && kan > erbjuds * 0.5, mer + ' med förluster, ' + kan + ' med tagna pjäser');
  koll('den som låter dem gå förlorar ingenting på det', lika === erbjuds);
})();

// ── 10. Träningen ──
(function () {
  koll('en kolonn kan ta fyra steg, högst två i samma sak', Kol.kanTrana({ skytte: 1 }, 'skytte') && !Kol.kanTrana({ skytte: 2 }, 'skytte') && !Kol.kanTrana({ skytte: 2, fysik: 2 }, 'exercis') && Kol.steg({ skytte: 2, fysik: 1 }) === 3);
  var G = nytt(5, { kand: true, traning: { kol_diaz: { fysik: 2 }, kol_marco: { skytte: 2, narstrid: 2 } } });
  koll('två steg löpning ger en ruta längre, bara för den kolonnen', u(G, 'Díaz').T.mov === 4 && u(G, 'Marcó').T.mov === 3 && FT.TYP.kol_py.mov === 3);
  function snitt(tr) { var G = nytt(5, { kand: true, traning: { kol_marco: tr } }), A = u(G, 'Marcó'), D = u(G, 'Sampaio'); stall(G, A, 5, 3); return Kol.utsikt(G, A, D, plan(G, A, D, ALLT), 400); }
  var a = snitt({}), b = snitt({ skytte: 2, narstrid: 2 });
  koll('skytte och närstrid märks i minislaget', b.viker > a.viker + 0.1, Math.round(a.viker * 100) + ' % otränad, ' + Math.round(b.viker * 100) + ' % tränad');
  function oppnat(tr) { var G = nytt(5, { kand: true, traning: { kol_marco: tr } }), A = u(G, 'Marcó'), D = u(G, 'Sampaio'); stall(G, A, 5, 3); var S = Kol.ny(G, A, D, plan(G, A, D, { inf: 'reserv', cav: 'jakt', art: '' }), {}); S.fstod = null; Dr.oppna(S); return S; }
  var s0 = oppnat({}), s2 = oppnat({ exercis: 2 }), s3 = oppnat({ fysik: 1 });
  koll('exercis ger högre stridsmoral, och leden håller elden längre', s2.an[0].moral >= s0.an[0].moral + 8 && Dr.hall(s2, 2) > Dr.hall(s0, 2) + 0.1, Math.round(Dr.hall(s0, 2) * 100) + ' % mot ' + Math.round(Dr.hall(s2, 2) * 100) + ' %');
  var m0 = s0.an[0].moral, m3 = s3.an[0].moral; Dr.gor(s0, 'storm'); Dr.gor(s3, 'storm');
  koll('den som har övat löpning tål språnget bättre', s3.an[0].u.uthallig === true && !s0.an[0].u.uthallig);
})();

// ── 10b. Förstärkningen: spridda led samlas, men aldrig hela vägen ──
(function () {
  var rnd = FT.rng(5), ok = true, okTak = true, okArt = true, n = 0, storst = 0, sista = '';
  function pjaser(x) { return x.delar.filter(function (p) { return p.T.kl === 'art'; }).map(function (p) { return p.str; }).join(); }
  for (var seed = 1; seed <= 12; seed++) {
    var G = nytt(seed); G.prestige.py = G.prestige.al = 999;
    G.enh.forEach(function (x) {
      x.delar.forEach(function (p) { p.str = Math.floor(rnd() * (p.str0 + 1)); }); if (!x.delar.some(function (p) { return p.str > 0 && p.T.kl !== 'art'; })) x.delar[0].str = 1;
      Kol.synk(x); x.moved = x.fired = false;
      var fore = x.str, art = pjaser(x), lovat = FT.forstarkAntal(G, x), pris = FT.forstarkPris(G, x), kassa = G.prestige[x.sida];
      if (!FT.kanForstarka(G, x)) { if (lovat > 0) ok = false; return; }
      var e = FT.forstark(G, x); n++; storst = Math.max(storst, e.n);
      if (x.str !== fore + lovat || e.n !== lovat || kassa - G.prestige[x.sida] !== pris || !x.moved || !x.fired) { ok = false; sista = x.namn + ' ' + fore + '+' + lovat + '=' + x.str; }
      if (x.str > Kol.FORST.tak || e.n > Kol.FORST.steg) okTak = false;
      if (pjaser(x) !== art || x.delar.some(function (p) { return p.str > p.str0 || p.str !== Math.round(p.str); })) okArt = false;
    });
  }
  koll('knappen Förstärk lovar det plattan sedan visar, och priset stämmer', ok && n > 50, n + ' förstärkningar' + (sista ? ', ' + sista : ''));
  koll('högst två steg per tur och aldrig över sju av tio', okTak && storst === 2);
  koll('pjäser kommer inte tillbaka, och ingen del blir större än den var', okArt);
  var G2 = nytt(3), d = u(G2, 'Díaz'); G2.prestige.py = 999;
  d.delar[0].str = 2; d.delar[1].str = 1; Kol.synk(d); var fritt = FT.forstarkAntal(G2, d);
  G2.prestige.py = 13; var fattig = FT.forstarkAntal(G2, d); G2.prestige.py = 999;
  koll('prestigen sätter gränsen som förut', fritt === 2 && fattig === 1, 'tretton prestige räcker till ' + fattig + ' steg');
  stall(G2, d, 5, 3); var intill = FT.forstarkAntal(G2, d);
  koll('med fienden intill går det bara att samla ett steg', intill === 1, fritt + ' fritt, ' + intill + ' intill');
  d.delar.forEach(function (p) { p.str = p.str0; }); d.delar[0].str = 6; Kol.synk(d);
  koll('en kolonn på sju eller mer kan inte förstärkas', d.str >= 7 && !FT.kanForstarka(G2, d), 'styrka ' + d.str);
  var sc = { id: 'p', namn: 'p', karta: ['.......', '.......', '.......'], enheter: [['inf_py', 'A', 1, 1, { str: 2 }], ['inf_br', 'D', 5, 1, {}]], mal: [], turer: 3, seger: { typ: 'ta', lysande: 1, seger: 2, slut: [[0, 'nederlag']] } };
  var G3 = FT.nytt(sc, { seed: 1, spelare: 'py' }); G3.prestige.py = 999; var lovat3 = FT.forstarkAntal(G3, G3.enh[0]);
  koll('ett vanligt förband förstärks som förut, ända upp till tio', lovat3 === 8 && FT.forstark(G3, G3.enh[0]).n === 8 && G3.enh[0].str === 10, '+' + lovat3);
})();

// ── 11. Förtruppen ──
(function () {
  var hel = 0, tunn = 0, okHel = true, okTunn = true, N = 60;
  for (var seed = 1; seed <= N; seed++) {
    var G = FT.nytt(SC, { seed: seed, spelare: 'py' }); Kol.borja(G, { forsk: { fortrupp: true } }); var R = G.rapport, fi = G.enh.filter(function (x) { return x.sida === 'al'; });
    if (!R.tagna) { hel++; if (!Object.keys(G.gravar).every(function (k) { return G.gravar[k].kand; }) || R.sedda.length !== fi.length || !fi.every(function (x) { return x.kand; }) || R.gravar.some(function (g) { return !g.saker; })) okHel = false; }
    else { tunn++; if (Object.keys(G.gravar).some(function (k) { return G.gravar[k].kand; }) || R.sedda.length >= fi.length || R.gravar.some(function (g) { return g.saker; }) || fi.filter(function (x) { return x.kand; }).length > 3) okTunn = false; }
  }
  var G0 = nytt(1);
  koll('utan förtrupp finns ingen rapport', G0.rapport === null && !G0.enh.some(function (x) { return x.sida === 'al' && x.kand && !x.synlig; }));
  koll('förtruppen ser gravarna och vad som står bakom linjerna', hel > N * 0.5 && okHel, hel + ' hela rapporter');
  koll('ibland blir några tagna, och då är rapporten tunnare och osäker', tunn > 3 && okTunn, tunn + ' tunna rapporter');
})();

// ── 11b. Marken framför fienden: är den osedd säger anfallsplanen det ──
(function () {
  var G = nytt(2), A = u(G, 'Marcó'), samp = u(G, 'Sampaio'), flores = u(G, 'Flores'); stall(G, A, 5, 3);
  koll('utan förtrupp kan det ligga en osedd grav framför den som står på öppen mark, men inte framför en skyttegrav', Kol.gravMojlig(G, samp) && !Kol.gravMojlig(G, flores));
  var sett = false;
  for (var seed = 1; seed <= 40 && !sett; seed++) {
    var G1 = nytt(seed), A1 = u(G1, 'Díaz'), D1 = u(G1, 'Osórios'); stall(G1, A1, 4, 5);
    var S = spela(Kol.ny(G1, A1, D1, plan(G1, A1, D1, ALLT), {}), 'storm'); Kol.verkstall(S);
    if (S.vidKanten) sett = !Kol.gravMojlig(G1, D1) && !!G1.markSedd['4,6'];
  }
  koll('den som har stått vid deras ställning vet hur marken ser ut', sett);
  var G2 = nytt(2, { forsk: { fortrupp: true } });
  for (var s2 = 3; s2 <= 60 && G2.rapport.tagna; s2++) G2 = nytt(s2, { forsk: { fortrupp: true } });
  koll('med förtruppens hela rapport är ingen mark osedd', !G2.rapport.tagna && G2.enh.every(function (x) { return x.sida === 'py' || !Kol.gravMojlig(G2, x); }));
  var G3 = nytt(2, { forsk: { fortrupp: true } });
  for (var s3 = 3; s3 <= 80 && !G3.rapport.tagna; s3++) G3 = nytt(s3, { forsk: { fortrupp: true } });
  var osakra = G3.rapport.gravar.filter(function (x) { return !x.saker; }), mojliga = G3.enh.filter(function (x) { return x.sida !== 'py' && Kol.gravMojlig(G3, x); });
  koll('med en tunn rapport är marken osedd bara där förtruppen såg uppkastad jord', G3.rapport.tagna && osakra.length > 0 && mojliga.length > 0 && mojliga.every(function (x) { return osakra.some(function (g) { return g.q === x.q && g.r === x.r; }); }), mojliga.length + ' av ' + osakra.length + ' ställen');
})();

// ── 12. Hela slaget, datorn mot datorn ──
(function () {
  var ok = true, slut = 0, strider = 0, fjarr = 0, grad = {}, N = 14, evak = 0, okHoll = true, mini = 0, okKort = true, kortSlut = {}, medReserv = 0;
  for (var seed = 1; seed <= N; seed++) {
    var G = FT.nytt(SC, { seed: seed * 31, spelare: 'py', niva: seed % 3, evak: true }); Kol.borja(G, { forsk: { hinderritt: seed % 2 === 0, fortrupp: seed % 4 === 0 } });
    var varv = 0;
    while (!G.over && varv++ < 300) {
      var n = 0, ev;
      while (!G.over && (ev = FT.AI.nasta(G)) && n++ < 300) ev.forEach(function (e) {
        if (e.t !== 'strid') return; strider++; if (e.res.fjarr) fjarr++;
        var S = e.narbild && Kol._senast; if (S && S.slut && !S.slut.tom) { mini++; if (e.retratt && !S.slut.retratt && !S.slut.utplanad) okHoll = false; }      // bilden säger att ställningen höll: då står försvararen kvar
        if (e.narbild) { if (!e.kort || ['tom', 'gersig', 'upplost', 'vek', 'brot', 'holl'].indexOf(e.kort.slut) < 0 || !e.real) okKort = false; else kortSlut[e.kort.slut] = 1; if (e.kort && e.kort.reserv) medReserv++; }
      });
      FT.slutaTur(G).forEach(function (e) { if (e.evak) evak++; });
      G.enh.forEach(function (x) { if (!x.delar) { ok = false; return; } if (x.alive) Kol.delar(x); if (x.alive !== (x.str > 0) || (x.alive && x.str !== x._agg) || x.delar.some(function (p) { return !(p.str >= 0) || p.str > p.str0; })) ok = false; });
    }
    if (G.over) { slut++; grad[G.over.grad] = (grad[G.over.grad] || 0) + 1; }
  }
  koll('slaget går att spela till slut, och kolonnerna håller ihop hela vägen', slut === N && ok, JSON.stringify(grad));
  koll('det blir färre och större strider än i det vanliga slaget', strider / N > 12 && strider / N < 60, (strider / N).toFixed(1) + ' per slag');
  koll('den som bärs till fältsjukhuset kommer tillbaka som en kolonn med delar', evak > 0, evak + ' gånger');
  koll('säger närbilden att ställningen höll, står försvararen kvar på kartan', okHoll && mini > 100, mini + ' minislag');
  koll('varje minislag lämnar en kort sammanfattning, så att fiendens drag kan berättas', okKort && Object.keys(kortSlut).length >= 4 && medReserv > 10, Object.keys(kortSlut).join(' ') + ', reserven gick in ' + medReserv + ' gånger');
})();

// ── 13. Skärmen har en text för varje ny händelse och varje roll ──
(function () {
  var ui = fs.readFileSync(path.join(J, 'ft_narbild_ui.js'), 'utf8'), kui = fs.readFileSync(path.join(J, 'ft_kolonn_ui.js'), 'utf8'), html = fs.readFileSync(path.join(ROT, 'falttag.html'), 'utf8');
  var saknas = ['kris', 'reserv', 'freserv', 'grav', 'jakt', 'tacker', 'ordna'].filter(function (k) { return ui.indexOf("h.k === '" + k + "'") < 0; });
  koll('närbilden har en text för varje händelse i minislaget', !saknas.length, saknas.join(' '));
  koll('anfallsplanen har ett namn för varje roll och träningen för varje område', ['eld', 'av', 'vag', 'reserv', 'flank', 'jakt'].every(function (k) { return new RegExp('\\b' + k + ": \\['").test(kui); }) && Kol.OMRADEN.every(function (k) { return new RegExp('\\b' + k + ": \\['").test(kui); }));
  koll('sidan laddar reglerna före närbilden och skärmen efter den', html.indexOf('ft_drabbning.js') < html.indexOf('ft_kolonn.js') && html.indexOf('ft_kolonn.js') < html.indexOf('ft_narbild_ui.js') && html.indexOf('ft_narbild_ui.js') < html.indexOf('ft_kolonn_ui.js') && html.indexOf('ft_kolonn_ui.js') < html.indexOf('ft_ui.js'));
  var kartui = fs.readFileSync(path.join(J, 'ft_ui.js'), 'utf8');
  koll('fiendens drag berättas: en rad per anfall och en sammanfattning efteråt', /KU\.dragOrd = /.test(kui) && /KU\.drag = /.test(kui) && kartui.indexOf('ord.dragOrd(G, [e])') > 0 && kartui.indexOf('ord.drag(G, rader, tur0)') > 0);
  koll('utsikten står i ord för alla fem grader, i planen och på närbildens knappar', ['saker', 'god', 'oviss', 'liten', 'ingen'].every(function (k) { return new RegExp('\\b' + k + ": '").test(kui) && new RegExp('\\b' + k + ": '").test(ui); }) && kui.indexOf('Väntat: vi') < 0 && ui.indexOf('Väntat: vi') < 0);
  var tek = fs.readFileSync(path.join(ROT, 'js', 'data', 'data_teknologi.js'), 'utf8');
  koll('förtruppen och hinderritten finns att forska fram, och hinderritten är dyrast', /forward_scouts: \{/.test(tek) && /obstacle_riding: \{/.test(tek) && kui.indexOf("fortrupp: 'forward_scouts'") > 0 && kui.indexOf("hinderritt: 'obstacle_riding'") > 0);
})();

console.log(fel ? '\n' + fel + ' FEL' : '\nAlla prov gick igenom.');
process.exit(fel ? 1 : 0);
