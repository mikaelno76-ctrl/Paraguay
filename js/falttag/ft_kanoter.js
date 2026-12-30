/* Fälttåget – kanoterna mot pansarskeppen, natten till den 2 mars 1868 (ft_kanoter.js).
   Tre skeden i en och samma bild, sedd uppifrån:
     1. Färden. Kanoterna driver nerför floden två och två, förklädda till flytande öar av
        camalote. Lyktor sveper över vattnet. Paddla bara när inget ljus ser dig: en ö som
        rör sig i sidled är ingen ö. Repet mellan kanoterna ska ta i pansarskeppets stäv.
     2. Bågen (bara med blockbågen ur forskningsträdet). Ljudlösa pilar från kanoten mot
        däcksvakterna. Skjut den som ingen annan ser.
     3. Ombord. Männen fördelas på vakterna, luckorna, ankarspelet och paddlarna. Reglerna
        finns i ft_kanot_logik.js.
   Vid paddlarna sitter payaguá, flodens gamla kanotfolk. De som äntrar är guaranítalande
   soldater. Att de vinner är vår egen diktning och märks "vad om". */
(function () {
'use strict';
var FT = window.FT, Mo = FT.Mo, U = Mo.U, LG = FT.KanotLogik, e = U.esc;
var STROM = 52, RV = 300, UB = 2600, SL = 300, SB = 30;      // strömmen, flodens halva bredd, stäven, skeppets längd och halva bredd
var SNAR = [{ u: 520, v: -64 }, { u: 780, v: 150 }, { u: 1490, v: 36 }, { u: 1860, v: -172 }, { u: 2290, v: 112 }];      // döda träd som sitter fast i botten
var LUCKOR = [{ v: 0, u: 62 }, { v: 12, u: 196 }, { v: -10, u: 252 }], SPEL = { v: 0, u: 26 }, GRANNAR = [{ u: 2330, v: -236 }, { u: 2760, v: -262 }];

(function () {
  var s = document.createElement('style');
  s.textContent = '.ka-panel{position:absolute;z-index:3;display:flex;flex-direction:column;background:linear-gradient(#1c2230,#10141c);border-top:1px solid #4a5670;box-sizing:border-box;font-size:15px;line-height:1.4;color:#e4e8f0;padding:8px 12px max(8px,env(safe-area-inset-bottom));overflow-y:auto;touch-action:pan-y}' +
    '.ka-panel.sida{border-top:0;border-left:1px solid #4a5670}.ka-panel h3{margin:0 0 4px;color:#f0d48a;font-weight:normal;font-size:17px}.ka-panel p{margin:4px 0}' +
    '.ka-post{display:flex;align-items:center;gap:8px;padding:5px 0;border-top:1px solid rgba(120,136,170,.25)}.ka-post b{font-weight:normal;color:#f2ead4;flex:1;min-width:0}.ka-post small{display:block;color:#a9b4c9;font-size:12.5px;line-height:1.25}' +
    '.ka-post button{width:44px;height:40px;border-radius:8px;border:1px solid #8a94aa;background:#2a3246;color:#f2ead4;font-size:22px;font-family:inherit;flex:none}.ka-post button:disabled{opacity:.35}.ka-post .ka-n{width:30px;text-align:center;font-size:20px;color:#f0d48a;flex:none}' +
    '.ka-matare{height:9px;border-radius:5px;background:#0c0f16;border:1px solid #4a5670;overflow:hidden;margin:3px 0 6px}.ka-matare i{display:block;height:100%;background:#c8402c}.ka-liten{color:#a9b4c9;font-size:13px}.ka-rad{display:flex;gap:8px;flex-wrap:wrap;margin-top:6px}';
  document.head.appendChild(s);
})();

Mo.spel.kanoter = function (opt) {
  var krig = opt.krig || {}, tek = krig.tek || {}, ensam = !!(krig.flag && krig.flag.loss), M, panel, S, por = true, vyA = null, hall = { t: 0, gjort: false };
  var MALNAMN = ensam ? 'den ensamma monitorn' : 'pansarskeppet Lima Barros';
  function nytt(m) {
    var r = m.rnd, i;
    S = { fas: 'drift', t: 0, u: 0, v: (r() < 0.5 ? -1 : 1) * (150 + r() * 80), vv: 0, snar: {}, tappade: 0, mal: null, paddlar: false, misst: 0, larm: false, lyst: false, skydd: false, ord: [], text: [], oar: [], pilar: 4, vakter: [], D: null, kamT: 0, fangst: null, man: 0, par: 1, fx: [], ugglaT: 0, slutT: -1, tal: 0, plask: 0, sankt: false,
      ljus: [{ typ: 'bat', u: 640, fas: r() * 6, w: 0.22, sw: 0.9, amp: 0.5, r: 300, h: 0.24, a0: 0 }, { typ: 'fast', u: 1130, v: -RV + 26, sw: 0.5, amp: 0.07, r: 350, h: 0.32, a0: Math.PI / 2 - 0.22, fas: 0 },
        { typ: 'bat', u: 1560, fas: r() * 6, w: -0.24, sw: 0.8, amp: 0.55, r: 300, h: 0.24, a0: 0 }, { typ: 'stav', u: UB - 4, v: 0, sw: 0.7, amp: 0.78, r: 400, h: 0.2, a0: 0, fas: 2 }] };
    if (!ensam) { S.ljus.push({ typ: 'fast', u: 2010, v: RV - 26, sw: 0.45, amp: 0.07, r: 350, h: 0.32, a0: -Math.PI / 2 + 0.22, fas: 1 }); S.ljus.push({ typ: 'granne', u: GRANNAR[0].u, v: GRANNAR[0].v + 20, sw: 0.6, amp: 0.62, r: 440, h: 0.2, a0: Math.PI / 2 + 0.25, fas: 1 }); }
    for (i = 0; i < 18; i++) S.oar.push({ u: -150 + r() * 2600, v: (r() - 0.5) * 520, r: 18 + r() * 24, s: r() * 9 });
    S.ord = [[1.2, 'Kapten Genes', 'Mina män kan dö tyst. Kan dina paddla tyst?'], [5.2, 'Cuatí', 'Vi har paddlat tyst förbi ert folk i tvåhundra år.'], [10.5, 'Cuatí', 'Paddla inte när ljuset ser dig. Då är du en ö.']];
    var nv = ensam ? 4 : 6; for (i = 0; i < nv; i++) S.vakter.push({ p: i / nv + r() * 0.05, fart: 0.028 + r() * 0.012, nere: false, vaken: false });
    vyA = null;
  }
  // ── bildens mått: floden tvärs över skärmen. Stående: nedströms är nedåt. Liggande: åt höger. ──
  function matt(m) {
    por = m.H >= m.B; var topp = 46; if (!panel) return;
    panel.className = por ? 'ka-panel' : 'ka-panel sida'; var st = panel.style; st.display = S && S.fas !== 'drift' && S.fas !== 'forbi' ? '' : 'none';
    if (por) { st.left = '0'; st.right = '0'; st.bottom = '0'; st.top = Math.round(topp + (m.H - topp) * 0.56) + 'px'; } else { st.top = topp + 'px'; st.bottom = '0'; st.right = '0'; st.left = Math.round(m.B * 0.58) + 'px'; }
  }
  // vyn: { s: skala, e, f: förskjutning }. Under färden fyller floden skärmen; vid skeppet lämnas plats åt panelen.
  function vy(m) {
    var topp = 46, s1 = (por ? m.B : m.H - topp) / 720, flod = { s: s1 }, ku = S.u, kv = 0;
    if (por) { flod.e = m.B / 2 - kv * s1; flod.f = topp + (m.H - topp) * 0.3 - ku * s1; } else { flod.e = m.B * 0.3 - ku * s1; flod.f = topp + (m.H - topp) / 2 - kv * s1; }
    if (S.fas === 'drift') return flod;
    var D = S.D, su = UB + SL / 2 + (D ? D.drift : 0), sv = D ? D.sida * (RV - 70) : 0, bb = por ? m.B : m.B * 0.58, hh = por ? (m.H - topp) * 0.56 : m.H - topp, s2 = por ? Math.min(hh / 430, bb / 300) : Math.min(bb / 430, hh / 300), skepp = { s: s2 };
    if (por) { skepp.e = bb / 2 - sv * s2 * 0.5; skepp.f = topp + hh / 2 - su * s2; } else { skepp.e = bb / 2 - su * s2; skepp.f = topp + hh / 2 - sv * s2 * 0.5; }
    var k = U.mjuk(S.kamT); return { s: U.lerp(flod.s, skepp.s, k), e: U.lerp(flod.e, skepp.e, k), f: U.lerp(flod.f, skepp.f, k) };
  }
  function tillSkarm(V, v, u) { return por ? { x: V.e + v * V.s, y: V.f + u * V.s } : { x: V.e + u * V.s, y: V.f + v * V.s }; }
  function tillVarld(V, x, y) { return por ? { v: (x - V.e) / V.s, u: (y - V.f) / V.s } : { u: (x - V.e) / V.s, v: (y - V.f) / V.s }; }
  // ── lyktorna ──
  // Rondbåtarna ros av folk och inte av ett urverk: turen över floden blir aldrig riktigt lika lång två gånger, och båten driver lite
  // med strömmen. Den förankrade vaktbåten svänger sakta kring sitt ankare. Allt är ändå funktioner av tiden, så att det går att se framåt.
  function ojamn(x) { return 0.72 * Math.sin(x) + 0.19 * Math.sin(2.31 * x + 1.3) + 0.09 * Math.sin(4.07 * x + 0.5); }
  function ljusPos(l, t) {
    if (l.typ === 'bat') return { u: l.u + 16 * Math.sin(t * 0.29 + 2 * l.fas), v: 205 * ojamn(t * l.w + l.fas) };
    if (l.typ === 'fast') return { u: l.u + 3 * Math.sin(t * 0.47 + l.fas), v: l.v + 2.5 * Math.sin(t * 0.33 + 2 * l.fas) };
    return { u: l.u, v: l.v };
  }
  // Vinkeln från uppströms, positiv mot +v. Mannen med lyktan i en båt sveper ojämnt, hejdar sig, och kastar då och då en blick åt sidan.
  function ljusRikt(l, t) {
    var x = t * l.sw + (l.fas || 0);
    if (l.typ !== 'bat' && l.typ !== 'fast') return l.a0 + l.amp * Math.sin(x);
    var blick = Math.pow(Math.max(0, Math.sin(x * 0.21 + 1.7 * (l.fas || 0))), 14) * (Math.sin(x * 0.097 + 0.6) > 0 ? 1 : -1);
    return l.a0 + l.amp * ojamn(x) + (l.typ === 'bat' ? 0.42 : 0.1) * blick;
  }
  function iLjus(l, t, v, u, marg) { var p = ljusPos(l, t), dv = v - p.v, du = u - p.u, d = Math.hypot(dv, du); if (d > l.r + (marg || 0) || d < 1) return false; var a = ljusRikt(l, t), rv = Math.sin(a), ru = -Math.cos(a); return (dv * rv + du * ru) / d >= Math.cos(l.h + (marg ? 0.06 : 0)); }
  // Var båten ligger: lyktan sitter i fören, och fören pekar mot strömmen. Den som ror över en flod håller stäven snett uppströms för att
  // inte driva av, och därifrån ser mannen med lyktan det som kommer drivande. Bilden och krocken räknar båda härifrån.
  var BK = 1.75;      // båtens storlek på floden
  function batLage(l, t) {
    var p = ljusPos(l, t), hv, hu, fart = 0;
    if (l.typ === 'bat') { var p0 = ljusPos(l, t - 0.45), p1 = ljusPos(l, t + 0.45); hv = p1.v - p0.v; hu = -30 + (p1.u - p0.u); fart = U.klam(Math.abs(hv) / 34, 0, 1); }
    else { hv = 0.16 * Math.sin(t * 0.4 + (l.fas || 0)); hu = -1; }
    var hl = Math.hypot(hv, hu) || 1; hv /= hl; hu /= hl;
    return { p: p, hv: hv, hu: hu, fart: fart, mv: p.v - hv * 20 * BK, mu: p.u - hu * 20 * BK };      // (mv, mu) är båtens mitt
  }
  // Avståndet i sidled och längs floden från en punkt till båtens köllinje (från akter till stäv).
  function batAvst(l, t, v, u) {
    var b = batLage(l, t), s = U.klam((v - b.mv) * b.hv + (u - b.mu) * b.hu, -20 * BK, 24 * BK);
    return { dv: Math.abs(v - (b.mv + b.hv * s)), du: Math.abs(u - (b.mu + b.hu * s)) };
  }
  // 0 = mörkt, 1 = en svepande lykta, 2 = en förankrad vaktbåt som hinner titta länge
  function belyst(t, extra) { var hit = 0; S.ljus.forEach(function (l) { [-24, 24].forEach(function (o) { if (iLjus(l, t, S.v + o, S.u + (t - S.t) * STROM, extra)) hit = Math.max(hit, l.typ === 'fast' ? 2 : 1); }); }); return hit; }
  function sag(vem, text, tid) { Mo.las(text); S.text.push({ vem: vem, s: text, t: 0, T: tid || 4.2 }); if (S.text.length > 2) S.text.shift(); }
  // ── skede 1: färden ──
  function drift(m, dt) {
    var r = m.rnd; S.u += STROM * dt;
    while (S.ord.length && S.t >= S.ord[0][0]) { var o = S.ord.shift(); sag(o[1], o[2]); }
    // paddla i sidled mot dit spelaren pekar
    var vill = 0; if (S.mal != null) { var d = S.mal - S.v; if (Math.abs(d) > 4) vill = d > 0 ? 1 : -1; } if (m.tangenter.ArrowLeft || m.tangenter.a || (!por && m.tangenter.ArrowUp)) vill = -1; if (m.tangenter.ArrowRight || m.tangenter.d || (!por && m.tangenter.ArrowDown)) vill = 1;
    S.paddlar = vill !== 0; if (S.paddlar) S.vv += vill * 130 * dt; else S.vv -= S.vv * Math.min(1, 2.4 * dt); S.vv = U.klam(S.vv, -46, 46); S.v = U.klam(S.v + (S.vv + 9 * Math.sin(S.u / 330)) * dt, -RV + 46, RV - 46);      // strömmen drar också i sidled, än åt ena hållet och än åt andra
    S.plask += dt; if (S.paddlar && S.plask > 0.55) { S.plask = 0; m.ljud.brus(0.16, 900, 0.9, 0.035); }
    // öarna driver med
    S.oar.forEach(function (o) { o.u += STROM * dt; }); S.skydd = S.oar.some(function (o) { return Math.hypot(o.v - S.v, o.u - S.u) < o.r + 6; });
    S.lyst = belyst(S.t);
    // En svepande lykta hinner inte se efter. Vaktbåten som ligger still gör det: där måste man ligga bland riktiga öar, eller på den mörka sidan.
    var okning = 0; if (S.lyst) okning = S.paddlar ? 1.1 : Math.abs(S.vv) > 9 ? 0.45 : S.lyst === 2 ? 0.13 : 0.015; if (S.skydd) okning *= S.paddlar ? 0.5 : 0.25;
    S.misst = U.klam(S.misst + (S.lyst ? okning : -0.04) * dt, 0, 1);
    if (S.lyst && (S.paddlar || S.lyst === 2) && r() < dt * 4) m.ljud.ton(880, 660, 0.06, 'triangle', 0.025);
    // Ka'aguy Póra: ugglan ropar strax innan ljuset når fram
    if (tek.skog) { S.ugglaT -= dt; if (!S.lyst && S.ugglaT <= 0 && belyst(S.t + 1.1, 20) === 1) { S.ugglaT = 2.5; S.uggla = 1.2; m.ljud.ton(520, 400, 0.22, 'sine', 0.06); m.ljud.ton(400, 330, 0.3, 'sine', 0.05, 0.26); } if (S.uggla > 0) S.uggla -= dt; }
    // rondbåtarna får man inte driva in i
    S.ljus.forEach(function (l) { if (l.typ !== 'bat' && l.typ !== 'fast') return; var a = batAvst(l, S.t, S.v, S.u); if (a.du < 19 && a.dv < 43) S.misst = 1; });
    if (S.misst >= 1 && !S.larm) { S.larm = true; sag('', 'Larm! En lykta står stilla på er, och någon ropar på portugisiska.', 5); m.ljud.illa(); m.ljud.fjarran(1); }
    // döda träd i strömfåran: den som driver på ett hörs över hela floden och tappar ett kanotpar
    SNAR.forEach(function (q, n) { if (S.snar[n]) return; if (Math.abs(q.u - S.u) < 20 && (Math.abs(q.v - (S.v - 24)) < 19 || Math.abs(q.v - (S.v + 24)) < 19)) { S.snar[n] = true; S.misst = Math.min(1, S.misst + 0.35); S.tappade++; sag('', 'Kanoten slår i ett dött träd. Det dånar över vattnet, och paret bakom er fastnar.', 4); m.ljud.brus(0.4, 260, 0.9, 0.2, 0, 'lowpass'); m.ljud.klang(0.6); } });
    // framme vid stäven
    if (S.u >= UB - 16) fanga(m);
  }
  function fanga(m) {
    var av = Math.abs(S.v), trosk = tek.skog ? [0.9, 0.65, 0.4] : [0.75, 0.5, 0.25], folj = Math.max(0, (S.larm ? 0 : trosk.filter(function (x) { return S.misst < x; }).length) - S.tappade);
    if (av <= 24) { S.fangst = 'hel'; S.man = 4 + 4 * folj; } else if (av <= 54) { S.fangst = 'halv'; S.man = 2 + 4 * folj; } else { S.fangst = 'miss'; S.man = 0; }      // de bakom följer den första kanoten: missar den stäven gör alla det
    S.par = 1 + folj; S.v = U.klam(S.v, -54, 54); S.vv = 0; m.ljud.brus(0.3, 300, 0.8, 0.12, 0, 'lowpass');
    if (S.man < 2) { S.fas = 'forbi'; S.slutT = 0; sag('', 'Repet tar inte. Strömmen bär er förbi skrovet och ut i mörkret.', 5); return; }
    sag('Cuatí', S.fangst === 'hel' ? 'Nu. Repet tar, och floden lägger oss längs sidorna.' : 'Bara ena kanoten tog. Håll i er.', 4.5);
    if (S.larm) { S.vakter = []; for (var i = 0; i < (ensam ? 8 : 12); i++) S.vakter.push({ p: i / 12, fart: 0.05, nere: false, vaken: true }); }
    S.fas = tek.bage && !S.larm ? 'bage' : 'plan'; S.kamT = 0; matt(m); panelen();
  }
  // ── skede 2: bågen ──
  // vakterna går runt kasematten längs en slinga; läget p är 0..1 längs den
  function vaktPos(g) {
    var q = [[-18, 14], [18, 14], [20, 150], [18, 286], [-18, 286], [-20, 150]], n = q.length, x = (g.p % 1 + 1) % 1 * n, i = Math.floor(x), f = x - i, a = q[i], b = q[(i + 1) % n];
    return { v: a[0] + (b[0] - a[0]) * f, u: UB + a[1] + (b[1] - a[1]) * f, rv: b[0] - a[0], ru: b[1] - a[1] };
  }
  function serVakt(g, mal) { var a = vaktPos(g), b = vaktPos(mal), dv = b.v - a.v, du = b.u - a.u, d = Math.hypot(dv, du); if (d > 78) return false; var l = Math.hypot(a.rv, a.ru) || 1; return d < 16 || (dv * a.rv + du * a.ru) / (d * l) > 0.62; }
  function bage(m, dt) {
    S.kamT = Math.min(1, S.kamT + dt / 1.2);
    S.vakter.forEach(function (g) { if (!g.nere && !g.faller) g.p += g.fart * dt * (g.vaken ? 1.7 : 1); if (g.faller > 0) { g.faller -= dt; if (g.faller <= 0) { g.nere = true; } } });
    S.misst = U.klam(S.misst + 0.012 * dt, 0, 1);
    S.fx = S.fx.filter(function (f) { f.t += dt; if (f.typ === 'pil' && f.t >= f.T && !f.klar) { f.klar = true; pilTraff(m, f.g); } return f.t < f.T + 0.3; });
    if (S.misst >= 1 && !S.larm) { S.larm = true; sag('', 'En lykta höjs, och någon ropar. De har sett kanoterna.', 4); m.ljud.illa(); tillPlan(m); }
  }
  function skjutPil(m, g) {
    if (S.pilar <= 0 || g.nere || g.faller) return; S.pilar--; var p = vaktPos(g); S.fx.push({ typ: 'pil', t: 0, T: 0.34, g: g, v0: (S.v > 0 ? 1 : -1) * 34, u0: UB + 6, v1: p.v, u1: p.u }); m.ljud.brus(0.12, 2600, 2.5, 0.05, 0, 'bandpass'); panelen();
  }
  function pilTraff(m, g) {
    var sedd = S.vakter.some(function (o) { return o !== g && !o.nere && !o.faller && serVakt(o, g); }), p = vaktPos(g), vidRelingen = Math.abs(p.v) > 17;
    g.faller = tek.curare ? 0.25 : 1.1; var ropar = !tek.curare && m.rnd() < 0.3;
    if (sedd) { S.misst = Math.min(1, S.misst + 0.45); S.vakter.forEach(function (o) { if (!o.nere && serVakt(o, g)) o.vaken = true; }); sag('', 'En annan vakt såg honom falla.', 3); m.ljud.illa(); }
    else if (ropar) { S.misst = Math.min(1, S.misst + 0.3); sag('', 'Han hinner ropa till innan han faller.', 3); }
    else if (vidRelingen && m.rnd() < 0.5) { S.misst = Math.min(1, S.misst + 0.18); sag('', 'Han faller över relingen. Det plaskar.', 3); m.ljud.plask(0.8); }
    else m.ljud.ton(160, 120, 0.12, 'sine', 0.04);
    panelen();
  }
  function tillPlan(m) { S.fas = 'plan'; panelen(); }
  // ── skede 3: ombord ──
  function borda(m) {
    var kvar = S.vakter.filter(function (g) { return !g.nere && !g.faller; }).length;
    S.D = LG.nytt(S.man, kvar, { larm: S.larm ? 1 : S.misst * 0.5, stal: !!tek.stal, ensam: ensam }); S.fas = 'ombord'; S.kamT = 1; S.igang = false;
    sag('Kapten Genes', 'Luckorna först. Järn går inte att slå in, men det går att kila.', 4.5); panelen();
  }
  function torped(m) {
    S.sankt = true; S.fas = 'sprangd'; S.slutT = 0; S.fx.push({ typ: 'small', t: 0, T: 2.2 }); m.ljud.kanon(1.6); m.ljud.kanon(1.2, 0.25); m.ljud.plask(1.5); panelen();
  }
  function ombord(m, dt) {
    var D = S.D; if (!S.igang) return; LG.steg(D, dt, m.rnd);
    D.hand.forEach(function (h) {
      if (h === 'vakt') { sag('', 'En vakt övermannad.', 2.2); m.ljud.ton(200, 140, 0.1, 'triangle', 0.06); }
      else if (h === 'forlust') { sag('', 'En av de dina faller.', 2.2); m.ljud.ton(150, 90, 0.3, 'sine', 0.07); }
      else if (h === 'utfall') { sag('', 'En lucka slås upp! Besättningen kommer upp på däck.', 3.4); m.ljud.klang(1.5); m.ljud.illa(); }
      else if (h === 'ankare') { sag('Cuatí', 'Kättingen går. Nu bär floden henne.', 4); m.ljud.brus(1.2, 500, 1.4, 0.16, 0, 'bandpass'); }
      else if (h === 'larm') { sag('', 'Signalskott inifrån skrovet! ' + (ensam ? 'Långt uppströms tänds lyktor.' : 'De andra pansarskeppen lättar ankar.'), 4.5); m.ljud.fjarran(1.2); }
      else if (h === 'salva') { sag('', 'Kartescher sveper över däcket!', 2.6); S.fx.push({ typ: 'salva', t: 0, T: 0.7 }); m.ljud.kanon(1.1); m.ljud.brus(0.5, 3000, 0.8, 0.12, 0.05); }
    });
    if (D.hand.length) panelen(); else if (Math.floor(S.t * 4) !== Math.floor((S.t - dt) * 4)) matare();
    if (D.slut) { S.fas = 'klart'; S.slutT = 0; if (D.slut === 'grund') { sag('', 'Kölen tar i sanden vid den egna stranden.', 5); m.ljud.bra(); } panelen(); }
  }
  function slut(m) {
    if (m.slut) return; var rader = [], g, rub;
    if (S.fas === 'forbi') { g = 'nederlag'; rub = 'Förbi i mörkret'; rader.push('Repet tog aldrig i stäven. Kanoterna drev förbi ' + MALNAMN + ' och vidare nedströms.'); rader.push(S.larm ? 'Larmet gick redan på floden, och de som kom efter hade ingen chans.' : 'Ingen såg er. Men ingen kom ombord heller.'); }
    else if (S.sankt) { g = 'taktisk'; rub = 'På flodens botten'; rader.push('Stångtorpeden river upp bordläggningen under pansargördeln. ' + MALNAMN.replace(/^./, function (x) { return x.toUpperCase(); }) + ' lägger sig på sidan och går till botten på några minuter.'); rader.push('Det blev inte ert skepp. Men det skjuter aldrig mer, och hela floden är vaken.'); }
    else { var D = S.D, b = LG.betyg(D); g = b.grad;
      if (D.slut === 'grund') { rub = 'Ett eget pansarskepp'; rader.push('Vad om. ' + MALNAMN.replace(/^./, function (x) { return x.toUpperCase(); }) + ' står på grund vid den paraguayanska stranden, med besättningen inkilad under däck och ' + D.man + ' av ' + D.n0 + ' man kvar ovanpå.'); rader.push(D.salvor ? 'Kartescherna hann svepa däcket ' + (D.salvor === 1 ? 'en gång' : D.salvor + ' gånger') + ' innan strömmen bar er utom räckhåll.' : 'De andra skeppen hann aldrig fram. Floden var fortare än ångan.'); rader.push('De sämst beväpnade männen i hela kriget, i urholkade trädstammar, har tagit det modernaste som flyter på floden. De gjorde det med floden själv.'); }
      else if (D.slut === 'bank') { rub = 'Däcket, men inte skeppet'; rader.push('Ankaret gick, men ingen paddlade skeppet mot land. Det drev rakt nedströms och satte sig på en sandbank mitt i floden, under de andras kanoner.'); rader.push('De ' + D.man + ' som var kvar hoppade i kanoterna. Brasilianerna sover sämre efter den här natten.'); }
      else { rub = D.loss || D.vakter <= 0 ? 'Däcket, men inte skeppet' : 'Rent däck'; rader.push(D.salvor ? 'De andra pansarskeppen kom fram och sköt rent däck med kartescher. De sista hoppade i floden.' : 'Vakterna och besättningen blev för många. De sista hoppade i floden.'); rader.push('Så gick det också i verkligheten.'); }
    }
    rader.push('I verkligheten kom männen upp på däcken på Lima Barros och Cabral den natten. Besättningarna stängde luckorna, och två andra pansarskepp sköt rent däck. Kanotfolket payaguá hade då behärskat floden i över tvåhundra år.');
    m.klar({ grad: g, rubrik: rub, rader: rader, data: { sankt: S.sankt, tagen: g === 'seger' || g === 'lysande', man: S.D ? S.D.man : 0, larm: S.larm } });
  }
  // ── panelen ──
  var POST = { vakt: ['Vakterna', 'Två man per vakt.'], lucka: ['Luckorna', 'En man per lucka kilar och håller.'], ankare: ['Ankarspelet', 'Högst fyra får plats vid spakarna.'], paddel: ['Paddlarna', 'Paddlar skeppet mot er strand.'] };
  function matare() { if (!S.D || !panel) return; var a = panel.querySelector('[data-m=larm]'), b = panel.querySelector('[data-m=ankare]'), c2 = panel.querySelector('[data-m=sida]'), D = S.D; if (a) a.style.width = Math.round(D.larm * 100) + '%'; if (b) b.style.width = Math.round((D.loss ? D.sida : D.ankare) * 100) + '%'; void c2; }
  function panelen() {
    if (!panel) return; var h = '';
    if (S.fas === 'bage') {
      h = '<h3>Blockbågarna</h3><p>Kanoterna ligger dolda under stäven. Bågen är ljudlös. Gevär hade väckt hela floden.</p><p>Tryck på en vakt för att skjuta. <b style="color:#f0d48a;font-weight:normal">Skjut den som ingen annan ser</b>, och helst inte den som står vid relingen.' + (tek.curare ? ' Pilarna är doppade i curare: han hinner inte ropa.' : '') + '</p>' +
        '<p>Pilar kvar: <b style="color:#f0d48a;font-weight:normal;font-size:19px">' + S.pilar + '</b> · Vakter på däck: ' + S.vakter.filter(function (g) { return !g.nere && !g.faller; }).length + '</p><div class="ka-matare"><i style="width:' + Math.round(S.misst * 100) + '%"></i></div><div class="ka-rad"><button class="mo-b gron" data-a="plan">Det räcker. Upp på däck ›</button></div>';
    } else if (S.fas === 'plan') {
      var kvar = S.vakter.filter(function (g) { return !g.nere && !g.faller; }).length;
      h = '<h3>Under stäven</h3><p><b style="color:#f0d48a;font-weight:normal">' + S.man + ' man</b> är framme' + (S.par > 1 ? ', ur ' + S.par + ' kanotpar' : '') + '. På däck går <b style="color:#f0d48a;font-weight:normal">' + kvar + ' vakter</b>.' + (S.larm ? ' Larmet har redan gått, och vakten är fördubblad.' : '') + '</p>' +
        '<p class="ka-liten">Ombord fördelar du männen på fyra poster med plus och minus. Kila luckorna, ta vakterna, lätta ankaret och paddla sedan skeppet mot er egen strand, innan de andra skeppen skjuter rent däck.</p><div class="ka-rad"><button class="mo-b gron" data-a="borda">Upp på däck ›</button>' + (tek.torped ? '<button class="mo-b" data-a="torped">Fäst stångtorpeden i stället</button>' : '') + '</div>' + (tek.torped ? '<p class="ka-liten">Torpeden sänker skeppet. Det blir inte ert, och det hörs till Asunción.</p>' : '');
    } else if (S.fas === 'ombord' || S.fas === 'klart') {
      var D = S.D;
      h = '<div style="display:flex;gap:10px;align-items:baseline"><h3 style="flex:1">Ombord</h3><span>Fria: <b style="color:#f0d48a;font-weight:normal;font-size:19px">' + D.fri + '</b> av ' + D.man + '</span></div>' + (S.igang ? '' : '<p class="ka-liten" style="color:#f0d48a">Männen ligger tysta på fördäck. Tiden börjar gå när du sätter ut den förste.</p>') +
        LG.POSTER.map(function (p) {
          var info = p === 'vakt' ? (D.vakter ? D.vakter + ' kvar. ' + (tek.stal ? 'Med Takedas stål räcker färre.' : POST.vakt[1]) : 'Däcket är ert.') : p === 'lucka' ? D.luckor.filter(function (l) { return l.kil >= 1; }).length + ' av 3 kilade. ' + POST.lucka[1] : p === 'ankare' ? (D.loss ? 'Kättingen har gått.' : POST.ankare[1]) : (D.loss ? POST.paddel[1] : 'Först måste ankaret gå.');
          var av = (p === 'paddel' && !D.loss) || (p === 'ankare' && D.loss) || S.fas === 'klart';
          return '<div class="ka-post"><b>' + POST[p][0] + '<small>' + e(info) + '</small></b><button data-a="minus" data-p="' + p + '"' + (av || D.post[p] <= 0 ? ' disabled' : '') + ' aria-label="Färre på ' + POST[p][0] + '">−</button><span class="ka-n">' + D.post[p] + '</span><button data-a="plus" data-p="' + p + '"' + (av || D.fri <= 0 ? ' disabled' : '') + ' aria-label="Fler på ' + POST[p][0] + '">+</button></div>';
        }).join('') +
        '<p class="ka-liten" style="margin-top:8px">Larmet' + (D.larmT >= 0 ? (D.drift >= LG.P.rackhall ? ': ni är utom räckhåll' : D.larmT > 0 ? ': de skjuter om ' + Math.ceil(D.larmT) + ' s' : ': de skjuter!') : '') + '</p><div class="ka-matare"><i data-m="larm" style="width:' + Math.round(D.larm * 100) + '%"></i></div>' +
        '<p class="ka-liten">' + (D.loss ? 'Mot den egna stranden' : 'Ankarkättingen') + '</p><div class="ka-matare"><i data-m="ankare" style="background:#8fd08a;width:' + Math.round((D.loss ? D.sida : D.ankare) * 100) + '%"></i></div>';
    }
    panel.innerHTML = h;
  }
  function tryck(a, p) {
    if (M.paus || M.slut) return;
    if (a === 'plan') tillPlan(M); else if (a === 'borda') borda(M); else if (a === 'torped') torped(M);
    else if ((a === 'plus' || a === 'minus') && S.D) { if (LG.flytta(S.D, p, a === 'plus' ? 1 : -1)) S.igang = true; M.ljud.klick(); panelen(); }
  }
  // ── ritandet. Allt ritas i flodens egna mått (v tvärs, u längs) och vrids av vyn. ──
  function lov(c, v, u, r, fro, mork) {      // en flytande ö av camalote, eller en kanot som ser ut som en
    var rr = U.rng(Math.floor(fro * 1000) + 3), i; c.fillStyle = mork ? '#14261a' : '#183222'; c.beginPath(); for (i = 0; i < 9; i++) { var a = i / 9 * 6.283, q = r * (0.75 + 0.4 * rr()); c.lineTo(v + Math.cos(a) * q, u + Math.sin(a) * q * 1.15); } c.fill();
    for (i = 0; i < Math.round(r / 3); i++) { var a2 = rr() * 6.283, q2 = rr() * r * 0.8; c.fillStyle = 'rgb(' + Math.round(24 + rr() * 22) + ',' + Math.round(58 + rr() * 34) + ',' + Math.round(34 + rr() * 16) + ')'; c.beginPath(); c.ellipse(v + Math.cos(a2) * q2, u + Math.sin(a2) * q2, 3 + rr() * 3.5, 2 + rr() * 2, rr() * 3, 0, 7); c.fill(); if (i % 5 === 0) { c.fillStyle = '#9a86c8'; c.beginPath(); c.arc(v + Math.cos(a2) * q2 + 2, u + Math.sin(a2) * q2 - 1, 1.5, 0, 7); c.fill(); } }
  }
  function kon(c, l, t, ugglan) {
    var p = ljusPos(l, t), a = ljusRikt(l, t), b0 = a - l.h, b1 = a + l.h, g = c.createRadialGradient(p.v, p.u, 4, p.v, p.u, l.r), fl = 0.93 + 0.07 * Math.sin(t * 11 + (l.fas || 0) * 3) * Math.sin(t * 4.3 + l.u);      // lågan fladdrar
    g.addColorStop(0, 'rgba(255,226,150,' + 0.42 * fl + ')'); g.addColorStop(0.7, 'rgba(255,220,140,' + 0.14 * fl + ')'); g.addColorStop(1, 'rgba(255,220,140,0)');
    c.fillStyle = g; c.beginPath(); c.moveTo(p.v, p.u); for (var i = 0; i <= 10; i++) { var x = b0 + (b1 - b0) * i / 10; c.lineTo(p.v + Math.sin(x) * l.r, p.u - Math.cos(x) * l.r); } c.closePath(); c.fill();
    if (ugglan) { var a2 = ljusRikt(l, t + 1.1); c.strokeStyle = 'rgba(160,220,170,.5)'; c.lineWidth = 2; c.setLineDash([8, 8]); c.beginPath(); c.moveTo(p.v, p.u); c.lineTo(p.v + Math.sin(a2) * l.r, p.u - Math.cos(a2) * l.r); c.stroke(); c.setLineDash([]); }
    c.fillStyle = '#ffe9a8'; c.beginPath(); c.arc(p.v, p.u, 4.5, 0, 7); c.fill(); return p;
  }
  function skepp(c, v, u, lyse) {      // pansarskeppet uppifrån, stäven mot strömmen
    c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.ellipse(v + 5, u + SL / 2 + 6, SB + 6, SL / 2 + 4, 0, 0, 7); c.fill();
    c.fillStyle = lyse ? '#3a4050' : '#1c222e'; c.beginPath(); c.moveTo(v, u - 6); c.quadraticCurveTo(v + SB + 4, u + 40, v + SB, u + 120); c.lineTo(v + SB - 2, u + SL - 30); c.quadraticCurveTo(v + SB - 6, u + SL, v, u + SL + 2); c.quadraticCurveTo(v - SB + 6, u + SL, v - SB + 2, u + SL - 30); c.lineTo(v - SB, u + 120); c.quadraticCurveTo(v - SB - 4, u + 40, v, u - 6); c.fill();
    c.strokeStyle = lyse ? '#59607a' : '#2a3242'; c.lineWidth = 1.5; c.stroke();
    c.fillStyle = lyse ? '#4d5468' : '#252c3a'; U.rund(c, v - 20, u + 92, 40, 86, 5); c.fill(); c.strokeStyle = lyse ? '#6a728a' : '#323a4c'; c.lineWidth = 1; for (var i = 0; i < 4; i++) { c.beginPath(); c.moveTo(v - 20, u + 104 + i * 20); c.lineTo(v + 20, u + 104 + i * 20); c.stroke(); }
    c.fillStyle = '#10141c'; c.beginPath(); c.arc(v, u + 132, 9, 0, 7); c.fill(); c.fillStyle = lyse ? '#5a6278' : '#2c3444'; c.beginPath(); c.arc(v, u + 132, 5.5, 0, 7); c.fill();
    c.fillStyle = lyse ? '#5d657c' : '#2a3140'; c.fillRect(v - 7, u + 80, 14, 10);
    c.strokeStyle = lyse ? '#4a5266' : '#222a38'; c.lineWidth = 2; c.beginPath(); c.arc(v, u + 222, 3, 0, 7); c.stroke(); c.beginPath(); c.arc(v, u + 52, 3, 0, 7); c.stroke();
  }
  // En roddbåt sedd uppifrån, med lyktan i fören (där ljuskäglan börjar). Rondbåten ros av två man och vänder stäven dit den ska;
  // vaktbåten ligger för ankar med stäven mot strömmen och årorna inne. I fören står mannen med lyktan, vänd åt det håll han lyser.
  function vaktbat(c, l, t, p) {
    var ror = l.typ === 'bat', a = ljusRikt(l, t), b = batLage(l, t), hv = b.hv, hu = b.hu, fart = b.fart;
    var K = BK, th = Math.atan2(hv, -hu), ox = b.mv, oy = b.mu, slag = t * (1.5 + 1.6 * fart) + l.fas * 3, dra = Math.sin(slag), i_vattnet = Math.cos(slag) < 0.1;
    if (!ror) { c.strokeStyle = '#59607a'; c.lineWidth = 1.5; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(p.v + hv * 4 * K, p.u + hu * 4 * K); c.lineTo(l.v, l.u - 96); c.stroke(); c.setLineDash([]); }      // ankartrossen
    U.glod(c, p.v - hv * 12, p.u - hu * 12, 62, '255,206,130', 0.34);
    c.save(); c.translate(ox, oy); c.rotate(th); c.scale(K, K);      // härifrån pekar stäven mot −y
    if (ror) { c.strokeStyle = 'rgba(170,196,230,' + (0.08 + 0.22 * fart) + ')'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(-5, 21); c.lineTo(-11 - 9 * fart, 50); c.moveTo(5, 21); c.lineTo(11 + 9 * fart, 50); c.stroke(); }      // kölvattnet
    c.fillStyle = 'rgba(0,0,0,.4)'; c.beginPath(); c.ellipse(2.5, 2, 9.5, 23, 0, 0, 7); c.fill();
    // skrovet: spetsig stäv, tvär akter, och det ljusa virket närmast lyktan
    var gv = c.createLinearGradient(0, -24, 0, 20); gv.addColorStop(0, '#8a6c44'); gv.addColorStop(0.45, '#5a4228'); gv.addColorStop(1, '#3a2a1a');
    c.fillStyle = gv; c.beginPath(); c.moveTo(0, -24); c.quadraticCurveTo(9.5, -12, 8.5, 4); c.lineTo(6.5, 20); c.lineTo(-6.5, 20); c.lineTo(-8.5, 4); c.quadraticCurveTo(-9.5, -12, 0, -24); c.closePath(); c.fill(); c.strokeStyle = '#c9a56e'; c.lineWidth = 1.3; c.stroke();
    c.fillStyle = '#231910'; c.beginPath(); c.moveTo(0, -18.5); c.quadraticCurveTo(6.4, -10, 5.8, 4); c.lineTo(4.4, 17.5); c.lineTo(-4.4, 17.5); c.lineTo(-5.8, 4); c.quadraticCurveTo(-6.4, -10, 0, -18.5); c.closePath(); c.fill();
    c.strokeStyle = '#7a5c3a'; c.lineWidth = 2.2; [-7, 3, 12].forEach(function (y) { c.beginPath(); c.moveTo(-5.4, y); c.lineTo(5.4, y); c.stroke(); });      // tofterna
    // årorna: fyra som ros i takt, eller två som ligger inne längs relingen
    c.lineCap = 'round';
    if (ror) [-1, 1].forEach(function (sd) { [1.5, 10.5].forEach(function (y0) {
      var bx = sd * 24, by = y0 - dra * 9.5;
      if (i_vattnet) { c.strokeStyle = 'rgba(196,214,240,' + (0.16 + 0.3 * fart) + ')'; c.lineWidth = 1; c.beginPath(); c.arc(bx, by + 2, 3.2 + 2 * Math.abs(dra), 0, 7); c.stroke(); }
      c.strokeStyle = '#d6bc8c'; c.lineWidth = 1.7; c.beginPath(); c.moveTo(sd * 2.5, y0 + dra * 1.2); c.lineTo(bx, by); c.stroke();
      c.lineWidth = 3.6; c.beginPath(); c.moveTo(sd * 19, y0 - dra * 7.2); c.lineTo(bx, by); c.stroke();
    }); });
    else { c.strokeStyle = '#c0a67a'; c.lineWidth = 1.4; [-1, 1].forEach(function (sd) { c.beginPath(); c.moveTo(sd * 4.2, -8); c.lineTo(sd * 5.6, 15); c.stroke(); }); }
    // roddarna (eller den som vilar i vaktbåten), sedda uppifrån: axlar, armar och mössa
    (ror ? [3, 12] : [8]).forEach(function (y) {
      var luta = ror ? dra * 1.6 : 0;
      c.fillStyle = '#2f3d5e'; c.beginPath(); c.ellipse(0, y + 2.4 + luta, 5, 2.7, 0, 0, 7); c.fill();
      if (ror) { c.strokeStyle = '#2f3d5e'; c.lineWidth = 2; c.beginPath(); c.moveTo(-4, y + 2 + luta); c.lineTo(-2.5, y - 1.5 + dra * 1.2); c.moveTo(4, y + 2 + luta); c.lineTo(2.5, y - 1.5 + dra * 1.2); c.stroke(); }
      c.fillStyle = '#b89068'; c.beginPath(); c.arc(0, y + 1.4 + luta, 2.3, 0, 7); c.fill(); c.fillStyle = '#e9e2cf'; c.beginPath(); c.arc(0, y + 1.9 + luta, 2.3, 0.15, 2.99); c.fill();
    });
    c.restore();
    // mannen med lyktan: han står i fören, vrider sig efter ljuset och håller lyktan framför sig
    var mv = ox + hv * 13.5 * K, mu = oy + hu * 13.5 * K, lv = Math.sin(a), lu = -Math.cos(a);
    c.fillStyle = '#3a4a70'; c.beginPath(); c.ellipse(mv, mu, 4.8 * K, 3.2 * K, a, 0, 7); c.fill();
    c.strokeStyle = '#3a4a70'; c.lineWidth = 2.2 * K; c.beginPath(); c.moveTo(mv + lu * 3.6 * K, mu - lv * 3.6 * K); c.lineTo(p.v, p.u); c.moveTo(mv - lu * 3.6 * K, mu + lv * 3.6 * K); c.lineTo(p.v - lv * 2, p.u - lu * 2); c.stroke();
    c.fillStyle = '#c69a70'; c.beginPath(); c.arc(mv + lv * 1.2 * K, mu + lu * 1.2 * K, 2.4 * K, 0, 7); c.fill(); c.fillStyle = '#f0e9d6'; c.beginPath(); c.arc(mv - lv * 0.2 * K, mu - lu * 0.2 * K, 2.4 * K, a + 1.72, a + 4.56); c.fill();
    // lyktan: en mörk låda med ett glas åt det håll den lyser
    c.fillStyle = '#17120c'; c.beginPath(); c.arc(p.v - lv * 2, p.u - lu * 2, 5.4, 0, 7); c.fill(); c.fillStyle = '#fff0b8'; c.beginPath(); c.arc(p.v + lv * 2, p.u + lu * 2, 4.2, 0, 7); c.fill();
  }
  function gubbe(c, v, u, farg, st) { c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.ellipse(v + 1.5, u + 2, 4.6 * st, 3.6 * st, 0, 0, 7); c.fill(); c.fillStyle = farg; c.beginPath(); c.ellipse(v, u, 4.4 * st, 3.2 * st, 0, 0, 7); c.fill(); c.fillStyle = '#1a1410'; c.beginPath(); c.arc(v, u, 2.2 * st, 0, 7); c.fill(); }
  function kanot(c, v, u, st, paddlar, t, lov2) {
    c.fillStyle = '#2a1e14'; c.beginPath(); c.ellipse(v, u, 6 * st, 21 * st, 0, 0, 7); c.fill(); c.fillStyle = '#3c2c1c'; c.beginPath(); c.ellipse(v, u, 3.6 * st, 17 * st, 0, 0, 7); c.fill();
    for (var i = -1; i <= 1; i++) { c.fillStyle = '#6a4a34'; c.beginPath(); c.arc(v, u + i * 10 * st, 2.6 * st, 0, 7); c.fill(); if (paddlar) { var s = Math.sin(t * 7 + i) * 3 * st; c.strokeStyle = '#8a7250'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(v, u + i * 10 * st); c.lineTo(v + (i % 2 ? 9 : -9) * st, u + i * 10 * st + s); c.stroke(); } }
    if (lov2) lov(c, v, u, 15 * st, lov2, true);
  }
  function rita(m, c) {
    var t = S.t, V = vy(m), i, B = m.B, H = m.H, D = S.D; vyA = V;
    c.fillStyle = '#070b14'; c.fillRect(0, 0, B, H);
    c.save(); if (por) c.transform(V.s, 0, 0, V.s, V.e, V.f); else c.transform(0, V.s, V.s, 0, V.e, V.f);
    var su = UB + (D ? D.drift : 0), sv = D ? D.sida * (RV - 70) : 0, mitt = S.fas === 'drift' ? S.u : su + SL / 2, u0 = mitt - 1400, u1 = mitt + 1700;
    // floden och stränderna. Chaco till vänster i strömmens riktning, den egna stranden till höger.
    var g = c.createLinearGradient(-RV, 0, RV, 0); g.addColorStop(0, '#0b1320'); g.addColorStop(0.5, '#101b2c'); g.addColorStop(1, '#0c1522'); c.fillStyle = g; c.fillRect(-RV, u0, 2 * RV, u1 - u0);
    c.lineWidth = 1.4; for (i = 0; i < 90; i++) { var vv = -RV + 14 + (i * 73) % (2 * RV - 28), uu = Math.floor(mitt / 160) * 160 - 1280 + ((i * 131) % 2900), ll = 14 + (i % 5) * 9, f = ((t * 0.5 + i * 0.37) % 1); c.strokeStyle = 'rgba(150,176,214,' + (0.05 + 0.09 * Math.sin(f * 3.14)) + ')'; c.beginPath(); c.moveTo(vv, uu + f * 40); c.lineTo(vv, uu + f * 40 + ll); c.stroke(); }
    [[-1, '#060a08', '#0a140e'], [1, '#080b08', '#101a10']].forEach(function (q) { c.fillStyle = q[1]; c.fillRect(q[0] > 0 ? RV : -RV - 500, u0, 500, u1 - u0); c.fillStyle = q[2]; for (var j = 0; j < 60; j++) { var bu = Math.floor(mitt / 60) * 60 - 1500 + j * 60; c.beginPath(); c.arc(q[0] * (RV + 4 + ((bu * 7) % 13 + 13) % 13), bu, 22 + ((bu * 3) % 17 + 17) % 17, 0, 7); c.fill(); } });
    if (D && D.loss) { c.fillStyle = 'rgba(200,180,120,.16)'; c.fillRect(RV - 46, u0, 46, u1 - u0); }      // sandstranden på den egna sidan
    // riktiga öar av camalote
    S.oar.forEach(function (o) { if (o.u > u0 && o.u < u1) lov(c, o.v, o.u, o.r, o.s); });
    // grannskeppen på Chacosidan
    if (!ensam) GRANNAR.forEach(function (q, n) { skepp(c, q.v, q.u, D && D.larmat); if (D && D.larmat) { U.glod(c, q.v, q.u + 100, 60, '255,200,120', 0.4); if (D.larmT <= 0 && D.drift < LG.P.rackhall) { var fl = S.fx.filter(function (f2) { return f2.typ === 'salva'; })[0]; if (fl) { c.strokeStyle = 'rgba(255,230,170,' + (1 - fl.t / fl.T) + ')'; c.lineWidth = 2.5; for (var j = 0; j < 6; j++) { c.beginPath(); c.moveTo(q.v + 24, q.u + 110); c.lineTo(sv - 20 + j * 8, su + 40 + j * 44); c.stroke(); } } } } void n; });
    // målet
    var lyse = S.fas !== 'drift'; skepp(c, sv, su, lyse);
    // ankarkättingen uppströms
    if (!D || !D.loss) { c.strokeStyle = '#59607a'; c.lineWidth = 2; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(sv, su - 4); c.lineTo(sv + 2, su - 170); c.stroke(); c.setLineDash([]); }
    // lyktornas ljus
    if (S.fas === 'drift') { SNAR.forEach(function (q) { c.strokeStyle = '#3a3226'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(q.v - 12, q.u + 8); c.lineTo(q.v + 10, q.u - 9); c.moveTo(q.v + 2, q.u - 3); c.lineTo(q.v + 14, q.u + 6); c.moveTo(q.v - 4, q.u + 2); c.lineTo(q.v - 13, q.u - 8); c.stroke(); c.strokeStyle = 'rgba(190,206,230,.3)'; c.lineWidth = 1.2; c.beginPath(); c.arc(q.v, q.u + 14, 13, 0.3, 2.84); c.stroke(); });
      S.ljus.forEach(function (l) { var p = kon(c, l, t, tek.skog); if (l.typ === 'fast' || l.typ === 'bat') vaktbat(c, l, t, p); }); }
    // däcket: luckor, ankarspel, vakter och de egna
    if (lyse) {
      LUCKOR.forEach(function (lk, n) { var l = D ? D.luckor[n] : null, x = sv + lk.v, y = su + lk.u; c.fillStyle = l && l.kil >= 1 ? '#5c4a2a' : '#0c1018'; U.rund(c, x - 9, y - 7, 18, 14, 2); c.fill(); c.strokeStyle = l && l.kil >= 1 ? '#f0d48a' : '#6a728a'; c.lineWidth = 1.5; c.stroke(); if (l && l.kil > 0 && l.kil < 1) { c.strokeStyle = '#f0d48a'; c.lineWidth = 2.5; c.beginPath(); c.arc(x, y, 13, -1.57, -1.57 + 6.283 * l.kil); c.stroke(); } if (l && l.kil < 0.5 && l.ut > 0) { c.strokeStyle = 'rgba(255,120,90,' + (0.3 + 0.7 * l.ut / LG.P.utfall) + ')'; c.lineWidth = 2.5; c.beginPath(); c.arc(x, y, 13, -1.57, -1.57 + 6.283 * l.ut / LG.P.utfall); c.stroke(); } });
      c.fillStyle = '#6a5a3a'; c.beginPath(); c.arc(sv + SPEL.v, su + SPEL.u, 8, 0, 7); c.fill(); c.strokeStyle = '#3a2e1c'; c.lineWidth = 2; for (i = 0; i < 4; i++) { var a = i * 1.571 + (D && !D.loss ? D.ankare * 12 : 0); c.beginPath(); c.moveTo(sv + SPEL.v, su + SPEL.u); c.lineTo(sv + SPEL.v + Math.cos(a) * 14, su + SPEL.u + Math.sin(a) * 14); c.stroke(); }
      if (D && !D.loss && D.ankare > 0) { c.strokeStyle = '#8fd08a'; c.lineWidth = 3; c.beginPath(); c.arc(sv + SPEL.v, su + SPEL.u, 19, -1.57, -1.57 + 6.283 * D.ankare); c.stroke(); }
      if (S.fas === 'bage' || S.fas === 'plan') {
        S.vakter.forEach(function (gd) { if (gd.nere) return; var p = vaktPos(gd), a = Math.atan2(p.rv, -p.ru); if (!gd.faller) { var gg = c.createRadialGradient(p.v, p.u, 2, p.v, p.u, 78); gg.addColorStop(0, 'rgba(255,214,140,.4)'); gg.addColorStop(1, 'rgba(255,214,140,0)'); c.fillStyle = gg; c.beginPath(); c.moveTo(p.v, p.u); for (var j = 0; j <= 8; j++) { var x = a - 0.9 + 1.8 * j / 8; c.lineTo(p.v + Math.sin(x) * 78, p.u - Math.cos(x) * 78); } c.fill(); }
          c.globalAlpha = gd.faller ? Math.max(0.2, gd.faller) : 1; gubbe(c, p.v, p.u, gd.vaken ? '#a04a3a' : '#44548a', 1.25); c.globalAlpha = 1; });
        S.fx.forEach(function (f2) { if (f2.typ !== 'pil' || f2.t > f2.T) return; var k = f2.t / f2.T, x = f2.v0 + (f2.v1 - f2.v0) * k, y = f2.u0 + (f2.u1 - f2.u0) * k, dx = f2.v1 - f2.v0, dy = f2.u1 - f2.u0, l = Math.hypot(dx, dy); c.strokeStyle = '#e8dcc0'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(x, y); c.lineTo(x - dx / l * 14, y - dy / l * 14); c.stroke(); });
      } else if (D) {
        // vakterna samlas runt kasematten, de egna vid sina poster
        for (i = 0; i < D.vakter; i++) { var ga = i * 2.4 + t * 0.5, gv = sv + Math.cos(ga) * (10 + (i % 3) * 5), gu = su + 150 + Math.sin(ga) * 60 + (i % 2) * 30; gubbe(c, gv, gu, '#44548a', 1.2); U.glod(c, gv, gu, 22, '255,214,140', 0.25); }
        for (i = 0; i < D.post.vakt; i++) { var pa = i * 2.4 + t * 0.5 + 0.5; gubbe(c, sv + Math.cos(pa) * (14 + (i % 3) * 5), su + 150 + Math.sin(pa) * 60 + (i % 2) * 30 + 7, '#6a4a34', 1.1); }
        for (i = 0; i < Math.min(3, D.post.lucka); i++) gubbe(c, sv + LUCKOR[i].v + 12, su + LUCKOR[i].u + 4, '#6a4a34', 1.1);
        for (i = 0; i < Math.min(4, D.post.ankare); i++) { var aa = i * 1.571 + D.ankare * 12; gubbe(c, sv + SPEL.v + Math.cos(aa) * 15, su + SPEL.u + Math.sin(aa) * 15, '#6a4a34', 1.1); }
        for (i = 0; i < D.fri; i++) gubbe(c, sv - 12 + (i % 4) * 8, su + 14 + Math.floor(i / 4) * 9 - 24, '#6a4a34', 1);
      }
    }
    // kanoterna: under färden som två öar med ett rep emellan, sedan längs skeppets sidor
    if (S.fas === 'drift' || S.fas === 'forbi') {
      c.strokeStyle = 'rgba(200,190,150,.3)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(S.v - 24, S.u); c.quadraticCurveTo(S.v, S.u + 9, S.v + 24, S.u); c.stroke();
      [-24, 24].forEach(function (o, n) { kanot(c, S.v + o, S.u, 1, S.paddlar, t, 0.31 + n * 0.2); });
      if (!S.lyst) { c.strokeStyle = 'rgba(214,224,240,.22)'; c.lineWidth = 1.2; c.setLineDash([4, 7]); c.beginPath(); c.ellipse(S.v, S.u, 50, 30, 0, 0, 7); c.stroke(); c.setLineDash([]); }
      for (i = 1; i < 4; i++) { var fu = S.u - i * 210, fv = S.v * (1 - i * 0.12) + Math.sin(t * 0.4 + i) * 10; if (!S.larm || i < 2) [-24, 24].forEach(function (o, n) { kanot(c, fv + o, fu, 1, S.paddlar, t + i, 0.5 + i * 0.1 + n * 0.2); }); }
      if (S.lyst) { c.strokeStyle = 'rgba(255,' + (S.paddlar ? '110,90' : '226,150') + ',.85)'; c.lineWidth = 2; c.beginPath(); c.ellipse(S.v, S.u, 50, 30, 0, 0, 7); c.stroke(); }
    } else if (S.fas !== 'sprangd' || S.slutT < 0.4) {
      var np = Math.max(1, S.par); for (i = 0; i < np * 2; i++) { var sid = i % 2 ? 1 : -1, ku = su + 60 + Math.floor(i / 2) * 58; kanot(c, sv + sid * (SB + 11), ku, 0.95, D && D.loss && D.post.paddel > i, t, 0); }
    }
    if (S.fas === 'sprangd') { var k2 = S.slutT / 2.2; U.glod(c, sv, su + 60, 60 + 260 * k2, '255,200,120', 0.9 * (1 - k2)); c.fillStyle = 'rgba(226,236,248,' + 0.7 * (1 - k2) + ')'; c.beginPath(); c.arc(sv + SB, su + 60, 20 + 90 * k2, 0, 7); c.fill(); }
    if (S.fx.some(function (f2) { return f2.typ === 'salva'; })) { for (i = 0; i < 26; i++) { c.fillStyle = 'rgba(255,236,190,.8)'; c.fillRect(sv - SB + (i * 37) % (2 * SB), su + (i * 53) % SL, 2, 2); } }
    c.restore();
    // skyltar och röster i skärmens egen skala
    c.textAlign = 'center'; c.textBaseline = 'middle';
    if (S.fas === 'drift') {
      var kp = tillSkarm(V, S.v, S.u); c.font = 'italic 13px Georgia, serif';
      if (S.uggla > 0) { c.fillStyle = 'rgba(170,226,180,' + Math.min(1, S.uggla) + ')'; c.fillText('ugglan ropar: ljus på väg', kp.x, kp.y - 46 * (por ? 1 : -1)); }
      var bp = tillSkarm(V, 0, UB - 26); if ((por ? bp.y < H - 30 : bp.x < B - 60)) { c.fillStyle = 'rgba(240,212,138,.9)'; c.fillText('stäven', bp.x + (por ? 0 : -8), bp.y - (por ? 14 : 0)); }
      // misstanken
      var bw = Math.min(260, B * 0.5), bx = B / 2 - bw / 2, by = 58; c.fillStyle = 'rgba(8,10,14,.7)'; U.rund(c, bx, by, bw, 12, 6); c.fill(); c.fillStyle = S.misst > 0.66 ? '#c8402c' : S.misst > 0.33 ? '#e0a050' : '#c9c2a8'; U.rund(c, bx + 2, by + 2, Math.max(4, (bw - 4) * S.misst), 8, 4); c.fill(); c.font = '12px Georgia, serif'; c.fillStyle = 'rgba(232,224,200,.85)'; c.fillText(S.larm ? 'Upptäckta' : S.lyst ? (S.paddlar ? 'De ser en ö som rör sig!' : S.lyst === 2 ? (S.skydd ? 'Vaktbåten tittar. Ni ligger bland öarna.' : 'Vaktbåten tittar länge på er.') : 'I ljuset. Ligg still.') : 'Misstanke', B / 2, by + 26);
      c.fillStyle = 'rgba(232,224,200,.55)'; c.font = 'italic 12.5px Georgia, serif'; c.fillText(Math.max(0, Math.round((UB - S.u) / STROM)) + ' s till stäven', B / 2, by + 44);
    }
    var ty = H - (S.fas === 'drift' ? 86 : (por ? H - (46 + (H - 46) * 0.56) + 40 : 60));
    S.text.forEach(function (f2, n) { var a = U.klam(Math.min(f2.t / 0.25, (f2.T - f2.t) / 0.6), 0, 1), bred = Math.min(por || S.fas === 'drift' ? B - 28 : B * 0.58 - 24, 520), cx = S.fas === 'drift' || por ? B / 2 : B * 0.29; c.globalAlpha = a; c.font = 'italic 16px Georgia, serif'; var rad = (f2.vem ? f2.vem + ': ' : '') + f2.s, ord = rad.split(' '), rader = [], nu = ''; ord.forEach(function (o) { if (c.measureText(nu + ' ' + o).width > bred - 24 && nu) { rader.push(nu); nu = o; } else nu = nu ? nu + ' ' + o : o; }); rader.push(nu);
      var hh = rader.length * 21 + 12, y0 = ty - n * 0 - hh - (S.text.length - 1 - n) * (hh + 6); c.fillStyle = 'rgba(8,11,18,.82)'; U.rund(c, cx - bred / 2, y0, bred, hh, 8); c.fill(); c.fillStyle = f2.vem ? '#f0d48a' : '#e4e8f0'; rader.forEach(function (r2, q) { c.fillText(r2, cx, y0 + 17 + q * 21); }); c.globalAlpha = 1; });
  }
  var def = {
    id: 'kanoter', titel: 'Kanoterna',
    intro: ['Natten till den 2 mars 1868. ' + (ensam ? 'Monitorn som ni sköt loss i passagen ligger för ankar, ensam och skadad. Mot den' : 'De brasilianska pansarskeppen ligger för ankar i floden. Mot dem') + ' glider kanoter nerför strömmen, två och två med ett rep emellan, täckta av grenar och vattenväxter.', 'Vid paddlarna sitter payaguá, flodens gamla kanotfolk. De som ska äntra är kapten Genes soldater. Folken har varit fiender i tvåhundra år, och i natt sitter de i samma båt.'],
    hjalp: ['<b>Färden:</b> håll fingret där du vill att kanoterna ska paddla, och släpp för att driva. Paddla aldrig när en lykta lyser på er.', 'Rondbåtarna och de döda träden får ni inte driva in i. De förankrade vaktbåtarna lyser åt ett håll hela tiden och hinner se efter: lägg er på den mörka sidan i god tid, eller göm er bland de riktiga öarna. Styr så att <b>stäven hamnar mellan era två kanoter</b>: då tar repet.', 'Ju mindre misstanke, desto fler kanotpar kommer fram bakom er.', '<b>Ombord:</b> fördela männen med plus och minus. Luckorna ska kilas, vakterna tas, ankaret lättas och skeppet paddlas mot er strand, till höger i strömmens riktning.'].concat(tek.bage ? ['Ni har <b>blockbågar</b>: före äntringen kan vakter fällas ljudlöst.'] : []),
    init: function (m) { M = m; if (!panel) { panel = document.createElement('div'); panel.className = 'ka-panel'; m.el.appendChild(panel); panel.addEventListener('click', function (ev) { var b = ev.target.closest('button[data-a]'); if (!b || b.disabled) return; if (hall.gjort) { hall.gjort = false; return; } m.ljud.start(); tryck(b.getAttribute('data-a'), b.getAttribute('data-p')); });
        // håll inne plus eller minus för att flytta flera man i följd
        panel.addEventListener('pointerdown', function (ev) { var b = ev.target.closest('button[data-p]'); if (!b || b.disabled) return; var a = b.getAttribute('data-a'), p = b.getAttribute('data-p'); clearTimeout(hall.t); hall.gjort = false; hall.t = setTimeout(function rep() { hall.gjort = true; tryck(a, p); hall.t = setTimeout(rep, 130); }, 380); });
        ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (n) { panel.addEventListener(n, function () { clearTimeout(hall.t); }); }); } nytt(m); panel.innerHTML = ''; matt(m); },
    storlek: function (m) { if (panel) matt(m); },
    stang: function () { clearTimeout(hall.t); },
    borja: function (m) { m.ljud.slinga('flod', 380, 0.5, 'lowpass'); m.ljud.styrka('flod', 0.06, 1.5); },
    steg: function (m, dt) {
      S.t += dt; S.text = S.text.filter(function (f) { f.t += dt; return f.t < f.T; }); if (S.fas !== 'bage') S.fx = S.fx.filter(function (f) { f.t += dt; return f.t < f.T; });
      if (S.fas === 'drift') drift(m, dt); else if (S.fas === 'bage') bage(m, dt); else if (S.fas === 'plan') S.kamT = Math.min(1, S.kamT + dt / 1.2); else if (S.fas === 'ombord') ombord(m, dt);
      if (S.slutT >= 0) { S.slutT += dt; if (S.fas === 'forbi') S.u += STROM * dt; if (S.slutT > (Mo.TEST ? 0.05 : S.fas === 'klart' ? 2.6 : 2.4)) slut(m); }
      var D = S.D; m.status(S.fas === 'drift' ? 'Färden nerför floden' : S.fas === 'bage' ? 'Under stäven · pilar: ' + S.pilar : D ? D.man + ' man ombord · ' + D.vakter + ' vakter' : S.man + ' man framme');
    },
    rita: rita,
    ner: function (m, p) { if (S.fas === 'drift') { S.mal = tillVarld(vyA || vy(m), p.x, p.y).v; } else if (S.fas === 'bage') { var w = tillVarld(vyA || vy(m), p.x, p.y), b = null, bd = 30; S.vakter.forEach(function (g) { if (g.nere || g.faller) return; var q = vaktPos(g), d = Math.hypot(q.v - w.v, q.u - w.u); if (d < bd) { bd = d; b = g; } }); if (b) skjutPil(m, b); } },
    dra: function (m, p, nere) { if (S.fas === 'drift' && nere && S.mal != null) S.mal = tillVarld(vyA || vy(m), p.x, p.y).v; },
    upp: function () { if (S) S.mal = null; }
  };
  var sc = Mo.scen(def, opt);
  if (Mo.TEST && Mo._test) { Mo._test.S = function () { return S; }; Mo._test.tryck = tryck; Mo._test.LG = LG; Mo._test.SNAR = SNAR; Mo._test.skjutPil = function (i) { skjutPil(M, S.vakter[i]); }; Mo._test.belyst = function (dt) { return belyst(S.t + (dt || 0), 20); }; Mo._test.batar = function () { return S.ljus.filter(function (l) { return l.typ === 'bat'; }).map(function (l) { return ljusPos(l, S.t); }); }; Mo._test.batAvst = function (i, v, u) { return batAvst(S.ljus[i], S.t, v, u); }; Mo._test.batLage = function (i, dt) { return batLage(S.ljus[i], S.t + (dt || 0)); }; Mo._test.serNagon = function (i) { var g = S.vakter[i]; return S.vakter.some(function (o) { return o !== g && !o.nere && !o.faller && serVakt(o, g); }); }; }
  return sc;
};
})();
