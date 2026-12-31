/* Fälttåget – sammanstötningen (ft_drabbning.js). Ren logik utan DOM, så att den går att prova i Node.

   När spelaren anfaller en fiende på en rutas håll kan striden spelas i närbild (ft_narbild.js ritar, ft_narbild_ui.js frågar).
   Den går då i skeden i stället för i ett enda tärningsslag:

     300 steg  Framryckningen börjar. Understödet skjuter först (FT.strid, alltså samma regler som på kartan).
     150 steg  Infanteri: ge eld härifrån, gå vidare med elden sparad, eller storma med bajonett.
      60 steg  Salva och bajonett, håll elden till tjugo steg, eller bajonett utan ett skott.
      20 steg  Sista salvan, och sedan viker någon. Bajonetter korsades sällan på riktigt.

   Kavalleri väljer rakt på eller runt flanken, och vid sextio steg chock eller helt om. Fotfolk som hinner bildar fyrkant.

   Talen kommer ur de vanliga reglerna (FT._anfall, FT._forsvar, FT._eld), så terräng, skans, erfarenhet, regn och doktriner
   väger som förut, och utfallet förs in med FT.verkstall precis som ett vanligt anfall. Datorn anfaller med de vanliga reglerna.

   Stridsmoralen (0–100) är det nya. Förluster, löpning, flankanfall och eld på nära håll tär på den, och den som har minst
   kvar när leden möts ger vika.

   Samordnat anfall: batterier och raketer inom skotthåll förbereder med eld, ett infanteriförband intill går med som andra
   våg och ett kavalleriförband intill går mot flanken. Alla som är med har gjort sitt för turen.

   Den som viker drar sig till en ruta bakåt, som i de vanliga reglerna (FT.vikruta). Finns ingen sådan ruta är förbandet
   instängt och ger sig. Det står i S.instangd redan när anfallet börjar, så att bilden kan visa det. */
(function (root) {
'use strict';
var FT = root.FT, Dr = FT.Drabb = {};

Dr.BAND = [300, 150, 60, 20];
// Eldens verkan på varje avstånd, som tillägg till skillnaden mellan anfall och försvar. null = når inte dit.
// flinta = slätborrad flintlåsmuskött, slag = slätborrat slaglåsgevär, minie = räfflat Minié-gevär, pjas = kanon (kula, sedan kartesch)
var ELD = Dr.ELD = { flinta: [null, -5, 0, 4], slag: [null, -4, 0, 4], minie: [-4, -1, 1, 4], pjas: [-2, 1, 3, 4], karbin: [null, null, -4, -2] };
// Hur stor del av sin eld försvararen hinner ge på varje sträcka: 300→150, 150→60, vid 60, vid 20
var DEL = Dr.DEL = { flinta: [0, 0.22, 0.4, 0.3], slag: [0, 0.26, 0.4, 0.28], minie: [0.18, 0.26, 0.34, 0.22], pjas: [0.12, 0.2, 0.28, 0.1], karbin: [0, 0, 0.12, 0.08] };
// Vad som tär på stridsmoralen, och var gränserna går
var K = Dr.K = { forlust: 8, nedtryckt: 3, sprang: 12, stall: 8, flank: 22, flankKav: 18, andfadd: 6, nara: 12, skrack: 8, fyrkant: 10, seg: 12, stjMoral: 3, brytA: 22, brytD: 15,
  vikFore: 34, vikBredd: 15, genombrott: 1.34, avslag: 0.83, andra: 1.32, moralvikt: 0.24, varde: 0.058, verk: 0.18, medkraft: 0.35, efterEld: [1, 0.7, 0.5],
  huggInf: 0.22, huggKall: 0.42, huggKav: 0.94, huggPjas: 0.14, huggFlank: 0.45, jakt: 0.25, tak: 0.65, takMinst: 3, motchock: 1,
  oredo: 0.2, oredoPjas: 0.3, spill: 0.5, vagEld: 0.7, flankEld: 0.4 };

function stj(u) { return FT.stj(u); }
function kl(u) { return u.T.kl; }
function klam(v, a, b) { return Math.max(a, Math.min(b, v)); }
function hel(S, x) { var n = Math.floor(x); return n + (S.rnd() < x - n ? 1 : 0); }      // slumpad avrundning, rättvis i längden
// Varje händelse bär med sig läget efteråt, så att bilden kan följa med steg för steg
function logga(S, ut, h) {
  h.band = h.band == null ? S.band : h.band;
  if (S.an) h.an = S.an.map(function (p) { return [p.id, p.str, Math.round(p.moral)]; });
  if (S.fo) h.fo = [S.fo.str, Math.round(S.fo.moral), S.fo.form];
  S.logg.push(h); ut.push(h); return h;
}

Dr.gevar = function (u) { if (kl(u) === 'art') return 'pjas'; if (kl(u) !== 'inf') return 'karbin'; return u.T.flinta ? 'flinta' : (u.nat === 'br' || u.nat === 'cl') ? 'minie' : 'slag'; };
// Kan anfallet spelas i närbild? Landförband på en rutas håll, fotfolk eller rytteri som anfaller.
Dr.galler = function (G, A, D) {
  return A.T.mt !== 3 && D.T.mt !== 3 && (kl(A) === 'inf' || kl(A) === 'cav') && (kl(D) === 'inf' || kl(D) === 'cav' || kl(D) === 'art') && FT.dist(A.q, A.r, D.q, D.r) === 1;
};
// Vilka egna förband kan gå med i ett samordnat anfall mot D? roll: eld (batteri inom skotthåll), vag (infanteri intill), flank (kavalleri intill)
Dr.stodMojliga = function (G, A, D) {
  var ut = [];
  G.enh.forEach(function (e) {
    if (!e.alive || e === A || e.sida !== A.sida || e.T.mt === 3 || !FT.kanAnfalla(G, e, D)) return;
    if (kl(e) === 'art') ut.push({ u: e, roll: 'eld' });
    else if (FT.dist(e.q, e.r, D.q, D.r) === 1 && (kl(e) === 'inf' || kl(e) === 'cav')) ut.push({ u: e, roll: kl(e) === 'cav' ? 'flank' : 'vag' });
  });
  return ut;
};

function moral0(S, u, forsvarar) {
  var G = S.G, t = FT.terr(G, u.q, u.r), v = 60 + K.stjMoral * stj(u) + (u.T.tenaz ? 8 : 0) + 1.6 * Math.min(10, u.str) - 5 * Math.min(u.supp, u.str);
  if (forsvarar) v += 4 * u.ent + (t.works ? 6 : 0);
  if (t.bog) v -= 8;
  if (G.mot) v += 2 * (u.sida === G.spelare ? (G.mot.egen || 0) : (G.mot.fiende || 0));
  return klam(v, 20, 100);
}
function del(S, u, roll) {
  var G = S.G, D = S.D, tX = FT.terr(G, u.q, u.r), tD = S.tD, omf = FT._omf(G, u, D, u.q, u.r);
  var knip = !!(G.dokt && G.dokt.knip && u.sida === G.spelare && FT.kniptang(G, u, D));
  var p = { u: u, id: u.id, roll: roll, kl: kl(u), str: u.str, F: 0, vapen: Dr.gevar(u), skjutit: false, tX: tX, knip: knip };
  var fD = FT._forsvar(G, D, u, { d: 1, tY: tD, tX: tX });
  p.moral = moral0(S, u, false);
  p.eldkraft = p.kl === 'inf' && u.ammo > 0 ? 1 : 0;
  p.vE = FT._anfall(G, u, D, { d: 1, svar: true, tX: tX, tY: tD }) - fD;                              // eld mot försvararen
  p.vM = FT._anfall(G, u, D, { d: 1, tX: tX, tY: tD, omf: omf, knip: knip }) - fD;                     // närstrid: bajonett, chock, omfattning, kniptång
  p.vD = FT._anfall(G, D, u, { d: 1, tX: tD, tY: tX, svar: true }) - FT._forsvar(G, u, D, { d: 1, tY: tX, tX: tD, oskyddad: true });      // försvararens eld mot den här delen
  return p;
}
function forsv(S) {
  var D = S.D, fo = { u: D, id: D.id, kl: kl(D), str: D.str, F: 0, supp: Math.min(D.supp, D.str), ner: 0, vapen: Dr.gevar(D), skjutit: false, form: S.tD.works ? 'verk' : kl(D) === 'art' ? 'pjas' : 'linje' };
  fo.moral = moral0(S, D, true); fo.eldkraft = D.ammo > 0 ? 1 : 0;
  return fo;
}

// ── Nytt anfall. o.stod = [{ u, roll }] ur stodMojliga, o.rnd = egen slump (annars slagets) ──
Dr.ny = function (G, A, D, o) {
  o = o || {};
  var S = { G: G, A: A, D: D, tA: FT.terr(G, A.q, A.r), tD: FT.terr(G, D.q, D.r), rnd: o.rnd || G.rnd, band: 0, logg: [], slut: null, eldat: 0, stall: 0, kav: kl(A) === 'cav',
    valda: [], prep: [], handelser: [], lage: 'prep', regn: G.vader === 'regn' };
  var har = {};      // hur många batterier som helst får förbereda, men det går bara en andra våg och en flankstyrka
  (o.stod || []).forEach(function (s) { if (s.roll !== 'eld') { if (har[s.roll]) return; har[s.roll] = 1; } S.valda.push(s); });
  S.valda.forEach(function (s) { if (s.roll === 'eld') S.prep.push(s.u); });
  return S;
};
// Förberedande eld: varje valt batteri skjuter med de vanliga reglerna. Ändrar slaget direkt.
Dr.forbered = function (S) {
  var G = S.G, D = S.D, ut = [];
  S.prep.forEach(function (b) {
    if (!D.alive || !FT.kanAnfalla(G, b, D)) return;
    var ev = FT.strid(G, b, D); S.handelser.push(ev);
    logga(S, ut, { k: 'prep', u: b.id, f: ev.res.dF, s: ev.res.dS, raket: !!b.T.raket, dod: !!ev.dDod });
  });
  return ut;
};
// Leden ställs upp och framryckningen börjar
Dr.oppna = function (S) {
  var G = S.G, A = S.A, D = S.D, ut = [];
  if (!D.alive) { S.slut = { tom: true }; S.lage = 'slut'; logga(S, ut, { k: 'tom' }); return ut; }
  S.fo = forsv(S); S.an = [del(S, A, 'huvud')];
  S.instangd = !FT.vikruta(G, D, A.q, A.r);      // ingen ruta att dra sig till: den som viker ger sig (eller står kvar, om förbandet är av det sega slaget)
  S.valda.forEach(function (s) { if (s.roll !== 'eld' && s.u.alive && !s.u.fired) S.an.push(del(S, s.u, s.roll)); });
  var fo = S.fo, h = S.an[0];
  var us = FT.understod(G, A, D, A.q, A.r, S.rnd, h.str);      // fiendens batteri intill försvararen
  if (us) { S.fstod = us; h.str -= us.f; h.F += us.f; h.moral -= K.forlust * us.f; logga(S, ut, { k: 'stodeld', u: us.id, f: us.f, raket: !!FT.enhet(G, us.id).T.raket }); }
  if (fo.kl === 'inf' && D.ent >= 3 && D.ammo > 0 && S.rnd() < (D.ent - stj(A)) * 0.1) {      // seg försvar, som i de vanliga reglerna
    S.seg = true; fo.moral = klam(fo.moral + K.seg, 0, 100); S.an.forEach(function (p) { p.vD += 2; p.vE -= 1; }); logga(S, ut, { k: 'seg' });
  }
  if (klar(S, ut)) return ut;
  if (S.kav) { S.lage = 'val'; return ut; }
  logga(S, ut, { k: 'fram', till: 1, tempo: 'takt' });
  ben(S, ut, 0, 1); S.band = 1;
  if (!klar(S, ut)) S.lage = 'val';
  return ut;
};

// Försvararens eld under en sträcka (i = index i DEL). faktor = tal eller funktion av delen. o.mod, o.slag, o.mal(p)
function ben(S, ut, i, faktor, o) {
  o = o || {};
  var fo = S.fo, andel = DEL[fo.vapen][i] * fo.eldkraft * (fo.form === 'fyrkant' ? 0.5 : 1) * (1 - (fo.vapen === 'pjas' ? K.oredoPjas : K.oredo) * Math.max(0, 2 - S.D.ent)), mod = ELD[fo.vapen][i];
  if (!andel || mod == null || fo.str <= 0) return null;
  var skyttar = Math.max(0, fo.str - fo.supp - fo.ner), tot = 0; fo.ner = 0;
  var mal = S.an.filter(function (p) { return p.str > 0 && (o.mal ? o.mal(p) : p.roll !== 'flank'); });
  mal.forEach(function (p) { tot += p.str; });
  if (!mal.length || !skyttar) return null;
  var tatt = 1 + K.spill * (mal.length - 1);      // flera anfallare på en gång är ett tätare mål, men elden räcker inte till alla fullt ut
  var h = { k: 'eld', vem: 'd', band: i, slag: fo.vapen === 'pjas' ? (i >= 1 ? 'kartesch' : 'kula') : (o.slag || 'salva'), traff: [], n: 0, f: 0, klick: S.regn && fo.vapen === 'flinta' };
  mal.forEach(function (p) {
    var fk = typeof faktor === 'function' ? faktor(p) : faktor;
    var n = hel(S, skyttar * andel * fk * tatt * p.str / tot), r = FT._eld(n, p.vD + mod + (o.mod || 0), S.rnd, 14, 11), f = Math.min(r.f, p.str);
    p.str -= f; p.F += f; p.moral -= K.forlust * f + K.nedtryckt * r.s; h.n += n; h.f += f; h.traff.push({ id: p.id, f: f, s: r.s });
  });
  if (!h.n) return null;
  fo.skjutit = true; logga(S, ut, h); return h;
}
// Anfallarnas eld på avstånd i. andel = hur stor del av leden som skjuter
function eldA(S, ut, andel, i, o) {
  o = o || {};
  var fo = S.fo, h = { k: 'eld', vem: 'a', band: i, slag: o.slag || 'salva', delar: [], n: 0, f: 0, s: 0, klick: false };
  S.an.forEach(function (p) {
    var mod = ELD[p.vapen][i]; if (!p.eldkraft || p.str <= 0 || p.roll === 'flank' || mod == null || fo.str <= 0) return;
    var n = hel(S, Math.max(0, p.str - Math.min(p.u.supp, p.str)) * andel * (p.roll === 'vag' ? K.vagEld : 1)), r = FT._eld(n, p.vE + mod + (fo.form === 'fyrkant' ? 3 : 0) + (o.mod || 0), S.rnd, 14, 11), f = Math.min(r.f, fo.str);
    fo.str -= f; fo.F += f; fo.moral -= K.forlust * f + K.nedtryckt * r.s; fo.ner += r.s; p.skjutit = true; h.n += n; h.f += f; h.s += r.s; h.delar.push(p.id);
    if (S.regn && p.vapen === 'flinta') h.klick = true;
  });
  fo.ner = Math.min(fo.ner, Math.max(0, fo.str - fo.supp));
  if (!h.delar.length) return null;
  logga(S, ut, h); return h;
}
function avsluta(S, ut, o) {
  var h = S.an[0], fo = S.fo; o = o || {};
  S.slut = { retratt: !!o.retratt && fo.str > 0, kontakt: !!o.kontakt, avbrot: !!o.avbrot, hart: !!o.hart, vinner: o.vinner || (o.retratt || fo.str <= 0 ? 'a' : 'd'), utplanad: fo.str <= 0 };
  S.lage = 'slut';
  S.slut.instangd = S.slut.retratt && !!S.instangd; S.slut.gerSig = S.slut.instangd && !(S.D.T.tenaz && S.D.T.mov > 0);
  logga(S, ut, { k: 'slut', aF: h.F, dF: fo.F, retratt: S.slut.retratt, vinner: S.slut.vinner, utplanad: S.slut.utplanad, avbrot: S.slut.avbrot, instangd: S.slut.instangd, gerSig: S.slut.gerSig });
  return ut;
}
// Är striden avgjord innan leden möts?
function klar(S, ut) {
  if (S.slut) return true;
  var h = S.an[0], fo = S.fo;
  if (fo.str <= 0) { avsluta(S, ut, { vinner: 'a' }); return true; }
  if (h.str <= 0) { avsluta(S, ut, { vinner: 'd' }); return true; }
  if (fo.moral < K.brytD && fo.form !== 'verk') { logga(S, ut, { k: 'viker', vem: 'd', fore: true }); avsluta(S, ut, { retratt: true }); return true; }
  if (h.moral < K.brytA) { logga(S, ut, { k: 'viker', vem: 'a' }); ben(S, ut, Math.min(S.band, 2), 0.3, { slag: 'spridd' }); avsluta(S, ut, { avbrot: true, vinner: 'd' }); return true; }
  return false;
}
// Bildar försvararen fyrkant när rytteriet kommer?
function reaktion(S, ut, flank, brattom) {
  var fo = S.fo, D = S.D; if (S.reagerat || fo.kl !== 'inf' || fo.form !== 'linje' || S.tD.close || S.tD.bog || D.ent >= 3) return;
  S.reagerat = true;
  var fot = S.an.some(function (p) { return p.kl === 'inf' && p.str > 0; });
  var p = klam(0.04 + 0.16 * Math.min(2, D.ent) + 0.1 * stj(D) + (fo.moral - 70) / 120 - (flank ? 0.15 : 0) - 0.06 * fo.supp - (fot ? 0.1 : 0) - (brattom ? 0.1 : 0), 0.04, 0.85);
  if (S.rnd() < p) { fo.form = 'fyrkant'; fo.moral = klam(fo.moral + K.fyrkant, 0, 100); logga(S, ut, { k: 'fyrkant' }); }
}
function fart(k) { return function (p) { return p.kl === 'cav' ? k : 1; }; }      // ryttare är kortare tid under eld än fotfolk
function harFlank(S) { return S.an.some(function (p) { return p.roll === 'flank' && p.str > 0; }); }
function iKontakt(p) { return p.str > 0 && !p.utanfor; }

// Hur troligt är det att leden håller elden hela vägen till nästa avstånd?
Dr.hall = function (S, steg) { var m = S.an[0].moral; return klam(steg === 1 ? (m - 28) / 52 : (m - 40) / 50, 0.12, 0.97); };
// Hur troligt är det att ryttarna hinner runt innan försvararen har vänt fronten?
Dr.flankchans = function (S) { var D = S.D; return klam(0.72 - 0.12 * stj(D) - 0.08 * Math.min(2, D.ent) + 0.1 * stj(S.A) - (kl(D) === 'cav' ? 0.25 : 0) - (kl(D) === 'art' ? -0.1 : 0), 0.2, 0.92); };
Dr.kanFlankera = function (S) { return S.kav && !(S.tD.close || S.tD.works || S.tD.bog || S.tA.bog); };

// Vilka order finns att ge just nu?
Dr.val = function (S) {
  if (S.slut || S.lage !== 'val') return [];
  var ut = [], h = S.an[0];
  if (S.kav) { if (S.band === 0) { ut.push('rakt'); if (Dr.kanFlankera(S)) ut.push('flank'); } else ut.push('chock', 'ater'); return ut; }
  if (S.band === 1) {
    if (h.eldkraft && S.eldat < 2 && ELD[h.vapen][1] != null) ut.push('eld');
    ut.push('fram'); if (!S.tA.bog && !S.tD.bog) ut.push('storm'); ut.push('ater');
  } else {
    if (h.eldkraft && !S.tomt) ut.push('salva');
    if (h.eldkraft && !S.tomt && S.stall < 2) ut.push('fram');
    ut.push('bajonett', 'ater');
  }
  return ut;
};

// Vem hugger först när leden möts? Samma initiativ som i de vanliga reglerna.
function forst(S) {
  var A = S.A, D = S.D, tA = S.tA, tD = S.tD, rnd = S.rnd;
  var laddar = kl(A) === 'cav' && !(tD.close || tD.works || tD.bog || D.ent >= 3) && D.ent <= 1 && kl(D) !== 'cav' && S.fo.form !== 'fyrkant';
  var iA = A.T.ini + (laddar ? 2 : 0) + (A.T.blank ? 2 : 0) - (tA.bog ? 3 : 0) + Math.floor(rnd() * 3) + (S.impuls ? 1 : 0) + (S.flankad ? 2 : 0);
  var iD = D.T.ini + (D.ent >= 2 ? 2 : 0) + (tD.close ? 1 : 0) - (tD.bog ? 2 : 0) + Math.floor(rnd() * 3) + (S.seg ? 3 : 0) + (S.motchock ? 3 : 0);
  return iA > iD ? 'a' : iD > iA ? 'd' : 's';
}
// Leden möts: hugg och stötar räknas som eld på en armlängds håll, och sedan avgör stridsmoralen vem som ger vika
function kontakt(S, ut) {
  var fo = S.fo, rnd = S.rnd, oppet = !(S.tD.close || S.tD.works || S.tD.bog);
  S.band = 3;
  if (klar(S, ut)) return ut;
  S.an.forEach(function (p) {      // rytteriet på flygeln
    if (p.roll !== 'flank' || p.str <= 0) return;
    if (fo.form === 'fyrkant' || !oppet) { p.utanfor = true; logga(S, ut, { k: 'flank', id: p.id, traff: false }); return; }
    fo.moral -= K.flank; p.inne = true; logga(S, ut, { k: 'flank', id: p.id, traff: true });
    ben(S, ut, 2, K.flankEld, { slag: 'spridd', mal: function (x) { return x === p; } });
  });
  var takKvar = Math.max(K.takMinst, Math.ceil(fo.str * K.tak));      // så många kan som mest falla i handgemänget; resten hinner undan eller ger sig
  function varde(p) { return p.vM + (S.impuls && p.kl === 'inf' ? 1 : 0) + (p.inne ? 2 : 0) - (S.andfadd && p === S.an[0] ? 2 : 0) - (fo.form === 'fyrkant' && p.kl === 'cav' ? 6 : 0); }
  // anfallarnas hugg: del = hur stor del av styrkan som kommer åt, plus = tillägg
  function huggA(del, plus) {
    var f = 0; S.an.forEach(function (p) {
      if (!iKontakt(p) || fo.str <= 0) return;
      var a = (p.roll === 'flank' ? K.huggFlank : p.kl === 'cav' ? K.huggKav : p.skjutit ? K.huggInf : K.huggKall) * del * (fo.form === 'fyrkant' && p.kl === 'cav' ? 0.5 : 1);
      var r = FT._eld(hel(S, p.str * a), varde(p) + (plus || 0), rnd, 14, 11), x = Math.min(r.f, fo.str, takKvar); takKvar -= x; fo.str -= x; fo.F += x; fo.moral -= K.forlust * x; fo.ner += r.s; f += x;
    });
    fo.ner = Math.min(fo.ner, Math.max(0, fo.str)); return f;
  }
  function huggD(del) {
    var med = S.an.filter(iKontakt), tot = 0, f = 0, kan = Math.max(0, fo.str - fo.ner); fo.ner = 0; med.forEach(function (p) { tot += p.str; });
    if (!med.length || !tot) return 0;
    med.forEach(function (p) {
      var a = (fo.kl === 'cav' ? K.huggKav : fo.kl === 'art' ? K.huggPjas : K.huggInf) * del;
      var r = FT._eld(hel(S, kan * a * p.str / tot), p.vD + (fo.form === 'fyrkant' && p.kl === 'cav' ? 3 : 0) + (S.motchock ? K.motchock : 0), rnd, 14, 11), x = Math.min(r.f, p.str); p.str -= x; p.F += x; p.moral -= K.forlust * x; f += x;
    });
    return f;
  }
  function kvot() {
    function m(v) { return 1 - K.moralvikt + K.moralvikt * klam(v, 5, 100) / 100; }
    var storst = 0, sum = 0; S.an.forEach(function (p) { if (!iKontakt(p)) return; var k = m(p.moral) * Math.sqrt(p.str) * Math.max(0.25, 1 + K.varde * varde(p)); sum += k; if (k > storst) storst = k; });
    var kD = m(fo.moral) * Math.sqrt(Math.max(0.2, fo.str)) * (S.tD.works || S.tD.close ? 1 + K.verk * S.D.ent : 1);
    return (storst + K.medkraft * (sum - storst)) / kD * (0.85 + 0.3 * rnd());
  }
  var ryttare = oppet && fo.form !== 'fyrkant' && S.an.some(function (p) { return p.kl === 'cav' && iKontakt(p); });
  // viker försvararen innan bajonetterna är framme?
  if ((fo.form !== 'verk' || fo.moral < K.brytD + 10) && rnd() < klam((K.vikFore - fo.moral) / K.vikBredd, 0, 1)) {
    var f0 = huggA(ryttare ? K.jakt * 2 : K.jakt, 2);
    logga(S, ut, { k: 'viker', vem: 'd', fore: true, fd: f0 });
    return avsluta(S, ut, { retratt: true, kontakt: false });
  }
  var ord = forst(S), fa = 0, fd = 0, h;
  if (ord === 'd') { fa += huggD(1); fd += huggA(1); } else if (ord === 'a') { fd += huggA(1); fa += huggD(1); } else { var s0 = fo.ner; fd += huggA(1); fo.ner = s0; fa += huggD(1); }
  var levA = S.an.some(iKontakt), q = fo.str <= 0 ? 9 : !levA ? 0 : kvot();
  h = { k: 'hand', forst: ord, utfall: q >= K.genombrott ? 'a' : q <= K.avslag ? 'd' : null, fa: fa, fd: fd };
  if (!h.utfall) {      // ingen ger sig: en omgång till
    h.hart = true; fa = huggD(0.5); fd = huggA(0.5); h.fa += fa; h.fd += fd;
    levA = S.an.some(iKontakt); q = fo.str <= 0 ? 9 : !levA ? 0 : kvot(); h.utfall = q >= K.andra ? 'a' : 'd';
  }
  if (h.utfall === 'a' && fo.str > 0) h.fd += huggA(ryttare ? K.jakt * 2 : K.jakt, 2);      // de som viker får ryggen full
  else if (h.utfall === 'd') h.fa += huggD(K.jakt * 0.6);
  logga(S, ut, h);
  return avsluta(S, ut, { retratt: h.utfall === 'a', kontakt: true, hart: !!h.hart, vinner: h.utfall });
}

// ── En order ──
Dr.gor = function (S, id) {
  var ut = [], h, fo = S.fo, f;
  if (S.slut || Dr.val(S).indexOf(id) < 0) return ut;
  h = S.an[0]; S.lage = 'gar'; S.senast = id;
  if (id === 'ater') { logga(S, ut, { k: 'ater' }); ben(S, ut, Math.min(S.band, 2), 0.4, { slag: 'spridd' }); if (!S.slut) avsluta(S, ut, { avbrot: true, vinner: 'd' }); return ut; }
  if (!S.kav) {
    if (S.band === 1 && fo.kl === 'cav' && fo.moral >= 50 && !(S.tD.close || S.tD.works || S.tD.bog)) {      // rytteriet väntar inte: motanfall
      S.motchock = true; logga(S, ut, { k: 'motchock' }); eldA(S, ut, id === 'storm' ? 0.25 : 0.5, 2, { slag: 'spridd' }); if (id === 'storm') S.impuls = 1;
      return kontakt(S, ut);
    }
    if (S.band === 1) {
      if (id === 'eld') {      // eldstrid på 150 steg
        S.eldat++; if (fo.moral >= 70 || fo.form === 'verk') { ben(S, ut, 1, 1); eldA(S, ut, 0.6, 1); } else { eldA(S, ut, 0.6, 1); ben(S, ut, 1, 1); }
      } else if (id === 'fram') {
        if (S.rnd() < Dr.hall(S, 1)) {
          logga(S, ut, { k: 'fram', till: 2, tempo: 'takt' }); ben(S, ut, 1, 1); S.band = 2;
          if (harFlank(S)) reaktion(S, ut, true, false);
        } else {      // leden stannar av sig själva och börjar skjuta
          logga(S, ut, { k: 'fram', till: 1.5, tempo: 'takt' }); ben(S, ut, 1, 0.7); logga(S, ut, { k: 'stall' });
          eldA(S, ut, 0.5, 1, { slag: 'spridd', mod: 1 }); S.eldat++; S.stall++; h.moral -= K.stall;
        }
      } else if (id === 'storm') {      // bajonettanfall i språng hela vägen
        logga(S, ut, { k: 'fram', till: 3, tempo: 'sprang' });
        S.an.forEach(function (p) { if (p.roll !== 'flank') p.moral -= K.sprang; });
        if (harFlank(S)) reaktion(S, ut, true, true);
        ben(S, ut, 1, 0.55); if (!klar(S, ut)) ben(S, ut, 2, 0.6);
        if (!S.slut && h.moral >= 45) fo.moral -= K.skrack;
        S.impuls = 1; return kontakt(S, ut);
      }
    } else if (S.band === 2) {
      f = K.efterEld[Math.min(2, S.eldat)];
      if (id === 'salva') {
        if (fo.moral >= 70 || fo.form === 'verk') { ben(S, ut, 2, 1); if (!klar(S, ut)) eldA(S, ut, f, 2); } else { eldA(S, ut, f, 2); if (!klar(S, ut)) ben(S, ut, 2, 1); }
        if (klar(S, ut)) return ut;
        logga(S, ut, { k: 'fram', till: 3, tempo: 'sprang' }); return kontakt(S, ut);
      } else if (id === 'fram') {
        ben(S, ut, 2, 1); if (klar(S, ut)) return ut;
        if (S.rnd() < Dr.hall(S, 2)) {
          logga(S, ut, { k: 'fram', till: 3, tempo: 'takt' }); fo.moral -= K.nara;
          eldA(S, ut, f, 3); if (klar(S, ut)) return ut;
          if (fo.moral >= 55) ben(S, ut, 3, 1);
          return kontakt(S, ut);
        }
        logga(S, ut, { k: 'stall' }); eldA(S, ut, 0.6 * f, 2, { slag: 'spridd' }); S.stall++; S.tomt = true; h.moral -= K.stall;
      } else if (id === 'bajonett') {
        logga(S, ut, { k: 'fram', till: 3, tempo: 'sprang' }); ben(S, ut, 2, S.tomt ? 0.4 : 0.7); if (!S.slut && h.moral >= 45) fo.moral -= K.skrack; S.impuls = 1; return kontakt(S, ut);
      }
    }
  } else if (S.band === 0) {
    if (id === 'rakt') {
      logga(S, ut, { k: 'fram', till: 1, tempo: 'trav' }); ben(S, ut, 0, fart(0.6));
      if (!klar(S, ut)) { logga(S, ut, { k: 'fram', till: 2, tempo: 'trav' }); ben(S, ut, 1, fart(0.45)); reaktion(S, ut, false, false); }
    } else {      // runt flanken
      logga(S, ut, { k: 'fram', till: 2, tempo: 'flank' }); ben(S, ut, 0, fart(1.2)); h.moral -= K.andfadd;
      if (!klar(S, ut)) {
        reaktion(S, ut, true, false);
        if (fo.form !== 'fyrkant' && S.rnd() < Dr.flankchans(S)) { S.flankad = true; ben(S, ut, 1, fart(0.3)); }
        else { if (fo.form !== 'fyrkant') logga(S, ut, { k: 'vander' }); S.andfadd = true; ben(S, ut, 1, fart(0.7)); }
      }
    }
    if (!S.slut) { eldA(S, ut, 1, 2); S.band = 2; }      // fotfolk som är med ger sin salva på sextio steg
  } else if (id === 'chock') {
    logga(S, ut, { k: 'fram', till: 3, tempo: 'galopp' }); ben(S, ut, 2, fart(S.flankad ? 0.2 : 0.5));
    if (S.flankad && !klar(S, ut)) { fo.moral -= K.flankKav; h.inne = true; logga(S, ut, { k: 'flank', id: h.id, traff: true, huvud: true }); }
    return kontakt(S, ut);
  }
  if (!klar(S, ut)) S.lage = 'val';
  return ut;
};

// ── Datorn väljer (för utsikten, snabbspelet och proven) ──
Dr.POL = {
  standard: function (S, v) { if (S.kav) return S.band === 0 ? 'rakt' : S.fo.form === 'fyrkant' ? 'ater' : 'chock'; return S.band === 1 ? 'fram' : v.indexOf('salva') >= 0 ? 'salva' : 'bajonett'; },
  storm: function (S, v) { if (S.kav) return S.band === 0 ? 'rakt' : 'chock'; return v.indexOf('storm') >= 0 ? 'storm' : S.band === 1 ? 'fram' : 'bajonett'; },
  djarv: function (S, v) { if (S.kav) return S.band === 0 ? (v.indexOf('flank') >= 0 ? 'flank' : 'rakt') : S.fo.form === 'fyrkant' ? 'ater' : 'chock'; return v.indexOf('fram') >= 0 ? 'fram' : 'bajonett'; },
  eld: function (S, v) { if (S.kav) return S.band === 0 ? 'rakt' : 'chock'; return v.indexOf('eld') >= 0 ? 'eld' : S.band === 1 ? 'fram' : v.indexOf('salva') >= 0 ? 'salva' : 'bajonett'; }
};
Dr.auto = function (S, pol) { var f = Dr.POL[pol || 'standard'], n = 0; while (!S.slut && n++ < 24) { var v = Dr.val(S); if (!v.length) break; Dr.gor(S, f(S, v)); } return S; };
Dr.kopia = function (S, rnd) {
  var C = {}, k; for (k in S) C[k] = S[k];
  C.rnd = rnd || S.rnd; C.logg = []; C.handelser = []; C.slut = null;
  C.an = S.an.map(function (p) { var q = {}; for (var j in p) q[j] = p[j]; return q; });
  C.fo = {}; for (k in S.fo) C.fo[k] = S.fo[k];
  return C;
};
// Vad väntar om den här ordern ges, och resten sköts som en försiktig överste skulle? Ändrar ingenting.
Dr.utsikt = function (S, id, n) {
  n = n || 40; var s = { aF: 0, dF: 0, viker: 0, avslag: 0 }, a0 = 0, d0 = S.fo.F; S.an.forEach(function (p) { a0 += p.F; });
  for (var i = 0; i < n; i++) {
    var C = Dr.kopia(S, S.G.prnd), a1 = 0; Dr.gor(C, id); Dr.auto(C, 'standard'); C.an.forEach(function (p) { a1 += p.F; });
    s.aF += a1 - a0; s.dF += C.fo.F - d0; if (C.slut && (C.slut.retratt || C.slut.utplanad)) s.viker++; else if (C.slut && C.slut.vinner === 'd') s.avslag++;
  }
  s.aF /= n; s.dF /= n; s.viker /= n; s.avslag /= n; return s;
};

// ── För in utfallet i slaget. Ger händelserna som kartan ska visa (förberedande eld först). ──
Dr.verkstall = function (S) {
  var G = S.G, A = S.A, D = S.D, ut = S.handelser.slice();
  if (!S.slut || S.slut.tom || S.infort) return ut;
  S.infort = true;
  var h = S.an[0], fo = S.fo;
  var res = { fjarr: false, stod: S.fstod ? [S.fstod] : [], aF: Math.min(h.F, A.str), dF: Math.min(fo.F, D.str), dS: 0, forst: 'S', seg: !!S.seg, svar: !!fo.skjutit, retratt: !!S.slut.retratt, knip: !!h.knip,
    sparad: h.kl === 'inf' && !h.skjutit, narbild: true };
  var ev = FT.verkstall(G, A, D, res, {});
  ev.narbild = true; ev.extra = [];
  S.an.slice(1).forEach(function (p) {
    var u = p.u, f = Math.min(p.F, u.str); u.str -= f; G.forlust[u.sida] += f;
    if (p.skjutit || p.inne) u.ammo = Math.max(0, u.ammo - 1);
    u.fired = true; if (u.T.stilla) u.moved = true; u.exp = Math.min(500, u.exp + 3 + 2 * res.dF);
    if (u.q !== ev.dq) u.face = ev.dq > u.q ? 1 : -1;
    var x = { id: u.id, f: f, roll: p.roll, efter: u.str };
    if (u.str <= 0) { FT._doda(G, u); x.dod = true; }
    ev.extra.push(x);
  });
  if (ev.extra.length) FT.synfalt(G);
  ut.push(ev); return ut;
};
// Hela anfallet på en gång, utan närbild (proven och den som vill spela fort)
Dr.snabbt = function (G, A, D, o) { o = o || {}; var S = Dr.ny(G, A, D, o); Dr.forbered(S); Dr.oppna(S); Dr.auto(S, o.pol); return Dr.verkstall(S); };

if (typeof module !== 'undefined' && module.exports) module.exports = Dr;
})(typeof window !== 'undefined' ? window : globalThis);
