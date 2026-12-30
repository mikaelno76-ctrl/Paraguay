/* Fälttåget – resan till Chile (ft_chile.js): spelets första uppdrag och dess övning.

   Resan består av elva delar i tur och ordning (FT.CHILE.DELAR). Varannan del berättas i text över en
   målad bild, och varannan är en övning i ett av krigets riktiga moment, startad i ett övningsläge:

     samtalet med presidenten   berättas här, och han säger efter varje svar varför det var bra eller dåligt
     ångslupen Copihue          maskinrummet       FT.MaskinUI.starta(klar, { ovning })
     torkställningen            verkstaden         FT.TorkUI.oppna(klar, { ovning })
     fältövningen               slagen             FT.UI.ovning('ovning', { … })
     bomullssäckarna            sjöslaget          FT.SjoUI.ovning({ … })

   Ingenting går att misslyckas med. Var spelaren står sparas efter varje del (falttag_chile_v1), så att
   den som lämnar fortsätter där den var. I fritt spel väljer man själv var resan börjar, och inget sparas.
   Texterna ligger i ft_chile_manus.js och bilderna i ft_chile_rit.js. */
(function () {
'use strict';
var FT = window.FT, Mo = FT.Mo, U = Mo.U, C = FT.CHILE, R = FT.ChileRit;
var NYCKEL = 'falttag_chile_v1';
function las() { if (Mo.TEST) return null; try { var p = JSON.parse(localStorage.getItem(NYCKEL)); return p && p.v === 1 && p.steg >= 0 && p.steg < C.DELAR.length ? p : null; } catch (e) { return null; } }
function skriv(p) { if (Mo.TEST) return; try { if (p) localStorage.setItem(NYCKEL, JSON.stringify(p)); else localStorage.removeItem(NYCKEL); } catch (e) {} }
function T(l) { return (l || []).map(C.ren); }
function blanda(n, r) { var a = [], i, j, t; for (i = 0; i < n; i++) a.push(i); for (i = n - 1; i > 0; i--) { j = Math.floor(r() * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
var LJUD = { anderna: [0.07, 0], moneda: [0, 0], tag: [0.05, 0], hamn: [0.02, 0.06], bukt: [0.02, 0.07], kaj: [0.01, 0.05], strand: [0.04, 0.09], krog: [0, 0.015], falt: [0.05, 0.02] };

// ═════════ Berättelsens delar: noder till FT.Mo.Saga ═════════
// Varje funktion ger { start, noder }. vidare(text) ger knappen som avslutar delen.
var SAGA = {
  ankomst: function (st, vidare) {
    var N = { berget: { plats: 'anderna', text: T(C.ANKOMST.berget.text), val: C.ANKOMST.berget.val }, moneda: { plats: 'moneda', text: T(C.ANKOMST.moneda.text), val: C.ANKOMST.moneda.val, vid: function (S) { S.min = 'glad'; S.poang = 0; } } };
    C.SAMTAL.forEach(function (Q, i) {
      N['r' + i] = { plats: 'moneda', text: T(Q.lage), vid: function (S) { S.min = 'lyssnar'; if (i === 0) S.poang = 0; },
        val: function (S) { return S.ordn[i].map(function (k) { var v = Q.val[k]; return { t: v.t, gor: function (S) { S.poang += v.p; S.svar = T(v.svar); S.min = v.min; S.sagt = (S.sagt || 0) + 1; }, till: 'k' + i }; }); } };
      N['k' + i] = { plats: 'moneda', text: function (S) { return S.svar; }, val: [{ t: i < C.SAMTAL.length - 1 ? 'Nästa fråga ›' : 'Vidare ›', till: i < C.SAMTAL.length - 1 ? 'r' + (i + 1) : 'omdome' }] };
    });
    N.omdome = { plats: 'moneda', vid: function (S) { S.min = S.poang >= 0 ? 'glad' : 'skratt'; },
      text: function (S) { return T(C.SAMTAL_SLUT[S.poang >= 6 ? 'hog' : S.poang >= 0 ? 'mellan' : 'lag']).concat([C.ren(C.SAMTAL_SLUT.rad)]); },
      val: [{ t: 'Tacka presidenten ›', gron: true, gor: function (S) { st.res.samtal = S.poang; }, till: 'gudson' }, { t: 'Ta samtalet en gång till', liten: 'Presidenten har gott om te.', till: 'r0' }] };
    N.gudson = { plats: 'moneda', vid: function (S) { S.min = 'glad'; }, text: T(C.GUDSON.text), val: [vidare('Till Valparaíso ›')] };
    return { start: 'berget', noder: N };
  },
  slupen: function (st, vidare) {
    return { start: 'taget', noder: { taget: { plats: 'tag', text: T(C.SLUPEN.taget.text), val: C.SLUPEN.taget.val }, hamnen: { plats: 'hamn', vid: function (S) { S.kall = true; S.plask = false; }, text: T(C.SLUPEN.hamnen.text), val: [vidare('Gå ner i maskinrummet ›')] } } };
  },
  stranden: function (st, vidare) {
    return { start: 'plask', noder: { plask: { plats: 'hamn', vid: function (S) { S.plask = true; S.kall = false; }, text: T(C.STRANDEN.plask.text), val: C.STRANDEN.plask.val }, veden: { plats: 'strand', vid: function (S) { S.rack = null; }, text: T(C.STRANDEN.veden.text), val: [vidare('Bygg en torkställning på stranden ›')] } } };
  },
  krogen: function (st, vidare) {
    var K = C.KROGEN, holl = !!(st.res.tork && st.res.tork.holl), N = { rocken: { plats: 'strand', vid: function (S) { S.rack = holl; }, text: T(holl ? K.rocken.holl : K.rocken.inte), val: K.rocken.val },
      granden: { plats: 'krog', vid: function (S) { S.fylld = false; S.bugar = 0; }, text: T(K.granden.text), val: K.granden.val.map(function (v) { return { t: v.t, liten: v.liten, gor: function (S, M) { st.res.sake = v.sake; S.fylld = true; S.bugar = M.t + 1.2; }, till: v.till }; }) } };
    ['ratt', 'sjalv', 'nej', 'stalet'].forEach(function (id) { N[id] = { plats: 'krog', text: T(K[id].text), val: K[id].val }; });
    N.foljer = { plats: 'krog', text: T(K.foljer.text), val: [vidare('Till härbärget. I morgon är det övning ›')] };
    return { start: 'rocken', noder: N };
  },
  faltet: function (st, vidare) {
    return { start: 'angen', noder: { angen: { plats: 'falt', text: T(C.FALTET.angen.text), val: C.FALTET.angen.val }, kullen: { plats: 'falt', text: T(C.FALTET.kullen.text), val: [vidare('Ta befälet över de blå ›')] } } };
  },
  bukten: function (st, vidare) {
    var B = C.BUKTEN, g = (st.res.slag && st.res.slag.grad) || 'seger';
    return { start: 'lunchen', noder: { lunchen: { plats: 'falt', text: T(B.lunchen.text.concat([B.lunchen.grad[g], B.lunchen.sist])), val: B.lunchen.val }, redden: { plats: 'bukt', text: T(B.redden.text), val: B.redden.val }, ombord: { plats: 'bukt', text: T(B.ombord.text), val: [vidare('Gå ombord på Maipú ›')] } } };
  },
  hem: function (st, vidare, slut) {
    return { start: 'kajen', noder: { kajen: { plats: 'kaj', text: T(C.HEM.kajen.text), val: C.HEM.kajen.val }, passet: { plats: 'anderna', vid: function (S) { S.hem = true; }, text: T(C.HEM.passet.text), val: [{ t: 'Vidare ›', gron: true, till: 'slut' }] }, slut: { plats: 'anderna', slut: slut } } };
  }
};

// ═════════ Övningarnas texter, i den form momenten vill ha dem ═════════
function ovMaskin() {
  var O = C.OV_MASKIN, o = {}; for (var k in O) o[k] = O[k];
  o.slut = function (b, x) { var s = O.slut[b.grad] || O.slut.seger, text = s.slice(1); if (b.stat.stok + b.stat.letat > 0) text.push(O.slut.stok); text.push(O.slut.sist); return { titel: s[0], text: text }; };
  return o;
}
function ovSjo(klar) {
  var O = C.OV_SJO; return { klar: klar, dag: O.dag, rubrik: O.rubrik, text: O.text, punkter: O.punkter, startText: O.startText, tips: O.tips, stot: O.stot, grans: O.grans,
    traff: function (py, br) { return O.traff + ' ' + py + '–' + br + '.'; }, mot: function (py, br) { return O.mot + ' ' + py + '–' + br + '.'; },
    slut: function (r) { var s = O.slut[r.grad] || O.slut.seger; return { titel: s[0], text: s.slice(1).concat([O.slut.sist]) }; } };
}

// ═════════ Resan ═════════
// opt: { fritt, klar(res), krig }. res.data = { klar: true, samtal, maskin, tork, slag, sjo } när hela resan är gjord.
Mo.spel.chile = function (opt) {
  opt = opt || {};
  var fritt = !!opt.fritt, sparad = fritt ? null : las(), st = sparad || { v: 1, steg: 0, res: {} }, forsta = !sparad, slutat = false, M = null;
  function spara() { if (!fritt) skriv(st); }
  function hem() { if (FT.UI && FT.UI.visa) FT.UI.visa('s-kampanj'); }
  function lamnat() { if (slutat) return; slutat = true; hem(); if (opt.klar) opt.klar(null); }
  function nasta() { st.steg++; spara(); kor(); }
  function slutRes() {
    var r = st.res, K = C.SLUTKORT, rader = [K.ingress].concat(K.rader);
    if (!fritt && r.samtal >= 6) rader.push(K.brev);
    return { grad: null, igen: false, vanta: 400, rubrik: K.rubrik, rader: rader, knapp: fritt ? 'Klar' : K.knapp,
      data: { klar: true, samtal: r.samtal == null ? null : r.samtal, maskin: r.maskin ? r.maskin.grad : null, tork: !!(r.tork && r.tork.holl), slag: r.slag ? r.slag.grad : null, sjo: r.sjo ? r.sjo.grad : null, sake: r.sake || null, order: r.order ? [r.order.dipl, r.order.strid] : null } };
  }
  function saga(del) {
    var bytt = false;
    function vidare(t) { return { t: t, gron: true, gor: function () { if (bytt) return; bytt = true; setTimeout(function () { if (M) M.stang(); M = null; nasta(); }, 0); } }; }
    var d = SAGA[del.id](st, vidare, slutRes);
    // platsen följer noden, och ljudet följer platsen
    Object.keys(d.noder).forEach(function (id) { var n = d.noder[id], vid0 = n.vid; n.vid = function (S, Mx) { if (n.plats && n.plats !== S.plats) { S.plats = n.plats; S.tPlats = Mx.t; var l = LJUD[n.plats] || [0, 0]; Mx.ljud.styrka('vind', l[0], 0.8); Mx.ljud.styrka('hav', l[1], 0.8); } if (vid0) vid0(S, Mx); }; });
    var def = Mo.Saga({ id: 'chile', titel: C.TITEL, intro: C.INTRO, hjalp: C.HJALP, noder: d.noder, start: d.start,
      rad: function (S) { return del.namn + ' · ' + (st.steg + 1) + ' av ' + C.DELAR.length; },
      init: function (S, Mx) {
        S.plats = null; S.tPlats = null; S.min = 'glad'; S.poang = 0; S.rack = null; S.hem = false;
        S.ordn = C.SAMTAL.map(function (Q) { return blanda(Q.val.length, Mx.rnd); });
        Mx.ljud.slinga('vind', 520, 0.5, 'bandpass'); Mx.ljud.slinga('hav', 240, 0.5, 'lowpass');
        var l = LJUD[d.noder[d.start].plats] || [0, 0]; Mx.ljud.styrka('vind', l[0], 1); Mx.ljud.styrka('hav', l[1], 1);
      },
      steg: function (Mx, dt, S) { if (S.plats === 'strand' || S.plats === 'hamn' || S.plats === 'bukt') { if (Math.floor(Mx.t / 6.5) !== Math.floor((Mx.t - dt) / 6.5)) Mx.ljud.brus(1.4, 420, 0.5, 0.035, 0, 'lowpass'); } },
      rita: function (Mx, c, S) { if (!S.plats) S.plats = d.noder[d.start].plats; R.rita(Mx, c, S); } });
    def.direkt = !(forsta && st.steg === 0 && !fritt);
    forsta = false;
    M = Mo.scen(def, { nod: opt.nod, krig: opt.krig, fritt: fritt, klar: function (res) {
      M = null;
      if (res && res.data && res.data.klar) { slutat = true; skriv(null); hem(); if (opt.klar) opt.klar({ grad: null, data: res.data }); }
      else lamnat();
    } });
    return M;
  }
  function ovning(del) {
    function tillbaka(nyckel) { return function (r) { hem(); if (!r) { lamnat(); return; } st.res[nyckel] = r; nasta(); }; }
    if (del.id === 'maskin') FT.MaskinUI.starta(tillbaka('maskin'), { ovning: ovMaskin() });
    else if (del.id === 'tork') FT.TorkUI.oppna(tillbaka('tork'), { ovning: C.OV_TORK });
    else if (del.id === 'slag') FT.UI.ovning('ovning', { klar: tillbaka('slag'), tips: C.OV_SLAG.tips, grad: C.OV_SLAG.grad, efter: C.OV_SLAG.efter });
    else if (del.id === 'sjo') FT.SjoUI.ovning(ovSjo(tillbaka('sjo')));
    else if (del.id === 'order') FT.ChileOrder.oppna(tillbaka('order'));
  }
  function kor() { var del = C.DELAR[st.steg]; if (!del) { lamnat(); return; } if (del.typ === 'saga') saga(del); else ovning(del); }
  // fritt spel: välj var resan börjar
  function meny() {
    var B = Mo.blad(C.TITEL, { stangText: 'Tillbaka', lamna: function () { B.stang(); lamnat(); } });
    B.inne.innerHTML = '<h2>' + U.esc(C.TITEL) + '</h2><p>Fritt spel: välj var resan börjar. Den fortsätter sedan till slutet, och ingenting räknas i kriget.</p>' +
      C.DELAR.map(function (d, i) { return '<button class="mo-b mo-val" data-i="' + i + '">' + (i + 1) + '. ' + U.esc(d.namn) + '<small>' + (d.typ === 'saga' ? 'Berättelse' : 'Övning') + '</small></button>'; }).join('');
    B.inne.addEventListener('click', function (ev) { var b = ev.target.closest('[data-i]'); if (!b) return; B.stang(); st.steg = +b.getAttribute('data-i'); kor(); });
    if (Mo.TEST) Mo._test = { meny: B, valj: function (i) { B.stang(); st.steg = i; kor(); } };
    return B;
  }
  if (Mo.TEST) Mo.spel.chile._st = st;
  return fritt && !opt.steg ? meny() : (opt.steg ? (st.steg = opt.steg, kor()) : kor());
};
Mo.spel.chile.sparad = function () { var p = las(); return p ? p.steg : 0; };
Mo.spel.chile.rensa = function () { skriv(null); };
})();
