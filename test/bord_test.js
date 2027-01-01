/* Provspelare för äntringen (js/falttag/ft_bord_logik.js). Kör: node test/bord_test.js
   Ställer in svårigheten och vaktar reglerna. Din egen kniv spelas av B.duAuto med en given skicklighet. */
var B = require('../js/falttag/ft_bord_logik.js');
var fel = 0;
function koll(namn, ok, info) { console.log((ok ? '  ok   ' : '  FEL  ') + namn + (info ? '  (' + info + ')' : '')); if (!ok) fel++; }
function rng(a) { a = a >>> 0; return function () { a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function har(D, id) { return B.kan(B.mannen(D, id)); }
function ledig(D, m) { return B.kan(m) && m.strid == null && m.order.typ === 'vanta'; }
// Sätter de som saknar syssla i arbete. Mot en vakt som inget vet duger bara knivarna; är det redan öppen strid går alla.
function fyllPa(D) {
  var vk = B.vakterKvar(D), oppet = vk.some(function (g) { return g.vaken; }), harKorp = har(D, 'silvestre');
  D.man.forEach(function (m) {
    if (!ledig(D, m)) return;
    var kniv = m.id === 'silvestre' || (!harKorp && (m.id === 'du' || m.id === 'kai'));
    if (vk.length && (oppet || kniv)) B.order(D, m.id, 'vakt');
    else if (!D.loss) B.order(D, m.id, 'ankare');
    else if (!D.man.some(function (o) { return B.kan(o) && o.order.typ === 'roder'; })) B.order(D, m.id, 'roder');
    else B.order(D, m.id, 'lucka');
  });
}
var BOT = {
  // Gör som kapten Genes sa: tyst först, luckorna, och spelet först när däcket är ert.
  klok: function (D, st) {
    if (!st.borjat) {
      st.borjat = true; B.utfor(D, B.plan(D, 'tyst'));
      var ak = B.vakterKvar(D).filter(function (g) { return g.utkik === 'akter' && !g.vaken; })[0]; if (ak && har(D, 'kai') && har(D, 'silvestre')) B.order(D, 'kai', 'vakt', ak.id);      // apan tar utkiken i aktern
      if (!har(D, 'ramon')) D.man.forEach(function (m) { if (m.id !== 'du' && m.order.typ === 'vanta') B.order(D, m.id, 'lucka'); });
    }
    var vk = B.vakterKvar(D).length, kil = B.kilade(D);
    if (!D.veva && !D.loss && ((!vk && kil === 3) || (D.vakna && kil === 3 && vk <= 1) || D.larm > 0.7 || D.t > 75)) B.lattaAnkar(D);
    if (D.larm > 0.55 && B.kanSvara(D)) B.svara(D);
    if (D.loss && !D.man.some(function (m) { return B.kan(m) && m.order.typ === 'roder'; })) { var r = ['practico', 'kai', 'silvestre', 'toro', 'ramon', 'du'].filter(function (id) { var m = B.mannen(D, id); return B.kan(m) && m.strid == null; })[0]; if (r) B.order(D, r, 'roder'); }
    fyllPa(D);
  },
  // Trycker på den färdiga ordern och sedan på ankaret när det ser lugnt ut. Står själv kvar i fören.
  knapp: function (D, st) {
    if (!st.borjat) { st.borjat = true; B.utfor(D, B.plan(D, 'tyst')); }
    if (!D.veva && !D.loss && ((!B.vakterKvar(D).length && B.kilade(D) === 3) || D.t > 45)) B.lattaAnkar(D);
  },
  // Allt på ankaret från första stund
  slarv: function (D, st) { if (!st.borjat) { st.borjat = true; B.utfor(D, B.plan(D, 'ankar')); } },
  // Som den kloke, men ingen kilar
  utanLuckor: function (D, st) {
    if (!st.borjat) { st.borjat = true; B.utfor(D, B.plan(D, 'tyst')); D.man.forEach(function (m) { if (m.order.typ === 'lucka') B.order(D, m.id, 'vanta'); }); }
    if (!D.veva && !D.loss && (!B.vakterKvar(D).length || D.larm > 0.7 || D.t > 75)) B.lattaAnkar(D);
    if (D.loss && !D.man.some(function (m) { return B.kan(m) && m.order.typ === 'roder'; }) && har(D, 'kai')) B.order(D, 'kai', 'roder');
    D.man.forEach(function (m) { if (!ledig(D, m)) return; if (B.vakterKvar(D).some(function (g) { return g.vaken; }) || (m.id === 'silvestre' && B.vakterKvar(D).length)) B.order(D, m.id, 'vakt'); else if (!D.loss) B.order(D, m.id, 'ankare'); });
  },
  // Som den kloke, men ingen går till rodret
  utanRoder: function (D, st) {
    if (!st.borjat) { st.borjat = true; B.utfor(D, B.plan(D, 'tyst')); if (har(D, 'practico')) B.order(D, 'practico', 'ankare'); }
    var vk = B.vakterKvar(D).length, kil = B.kilade(D);
    if (!D.veva && !D.loss && ((!vk && kil === 3) || (D.vakna && kil === 3 && vk <= 1) || D.larm > 0.7 || D.t > 75)) B.lattaAnkar(D);
    D.man.forEach(function (m) { if (!ledig(D, m)) return; if (B.vakterKvar(D).some(function (g) { return g.vaken; }) || (m.id === 'silvestre' && B.vakterKvar(D).length)) B.order(D, m.id, 'vakt'); else if (!D.loss) B.order(D, m.id, 'ankare'); else B.order(D, m.id, 'lucka'); });
  }
};
function spela(bot, o, seed) {
  var r = rng(seed), D = B.nytt(o), st = {}, v = 0;
  if (B.relingen(D)) B.duAuto(D, r, o.skick == null ? 0.6 : o.skick);      // vakten vid relingen möter du själv
  while (!D.slut && v++ < 12000) { BOT[bot](D, st); B.steg(D, 0.05, r); if (D.vantar) B.duAuto(D, r, o.skick == null ? 0.6 : o.skick); }
  if (!D.slut) D.slut = 'tid'; return D;
}
function kor(bot, o) {
  var g = { lysande: 0, seger: 0, taktisk: 0, nederlag: 0 }, N = 400, kvar = 0, tid = 0, vakna = 0;
  for (var i = 0; i < N; i++) { var D = spela(bot, o, 700 + i * 13); g[B.betyg(D).grad]++; kvar += B.uppe(D).length; tid += D.t; if (D.vakna) vakna++; }
  return { g: g, N: N, vinst: (g.lysande + g.seger) / N, lys: g.lysande / N, kvar: kvar / N, tid: tid / N };
}
function rad(namn, x) { function pr(n) { return ('  ' + Math.round(100 * n / x.N)).slice(-3) + ' %'; } return ('   ' + namn + '                                                  ').slice(0, 50) + 'L ' + pr(x.g.lysande) + '  S ' + pr(x.g.seger) + '  T ' + pr(x.g.taktisk) + '  N ' + pr(x.g.nederlag) + '   kvar ' + x.kvar.toFixed(1) + '  ' + Math.round(x.tid) + ' s'; }
var ALLA = B.ORDNING, R = {};
[['klok, alla sex mot 6', 'klok', { folk: ALLA, vakter: 6, par: 3 }],
 ['klok, alla sex mot 6, dålig med kniven', 'klok', { folk: ALLA, vakter: 6, par: 3, skick: 0.1 }],
 ['klok, alla sex mot 6, bra med kniven', 'klok', { folk: ALLA, vakter: 6, par: 3, skick: 1 }],
 ['klok, alla sex mot 3 (bågen)', 'klok', { folk: ALLA, vakter: 3, par: 3 }],
 ['klok, alla sex mot 6, stål', 'klok', { folk: ALLA, vakter: 6, par: 3, stal: true }],
 ['klok, fyra man mot 6', 'klok', { folk: B.ombord('hel', 1), vakter: 6, par: 2 }],
 ['klok, fyra man mot 3 (bågen)', 'klok', { folk: B.ombord('hel', 1), vakter: 3, par: 2 }],
 ['klok, två man mot 6', 'klok', { folk: B.ombord('hel', 0), vakter: 6, par: 1 }],
 ['klok, fem man mot 6 (halv fångst)', 'klok', { folk: B.ombord('halv', 2), vakter: 6, par: 3 }],
 ['klok, två man mot 12, larm', 'klok', { folk: B.ombord('hel', 0), vakter: 12, par: 1, larm: 1 }],
 ['klok, alla sex mot 12, larm', 'klok', { folk: ALLA, vakter: 12, par: 3, larm: 1 }],
 ['klok, alla sex mot 4, ensam', 'klok', { folk: ALLA, vakter: 4, par: 3, ensam: true }],
 ['klok, fyra man mot 4, ensam', 'klok', { folk: B.ombord('hel', 1), vakter: 4, par: 2, ensam: true }],
 ['knapp, alla sex mot 6', 'knapp', { folk: ALLA, vakter: 6, par: 3 }],
 ['knapp, alla sex mot 3 (bågen)', 'knapp', { folk: ALLA, vakter: 3, par: 3 }],
 ['slarv, alla sex mot 6', 'slarv', { folk: ALLA, vakter: 6, par: 3 }],
 ['utan luckor, alla sex mot 6', 'utanLuckor', { folk: ALLA, vakter: 6, par: 3 }],
 ['utan roder, alla sex mot 6', 'utanRoder', { folk: ALLA, vakter: 6, par: 3 }],
 ['utan roder, fyra man mot 3', 'utanRoder', { folk: B.ombord('hel', 1), vakter: 3, par: 2 }]
].forEach(function (q) { R[q[0]] = kor(q[1], q[2]); console.log(rad(q[0], R[q[0]])); });

function v(n) { return R[n].vinst; }
console.log('');
koll('sex man som leds klokt tar skeppet oftare än inte', v('klok, alla sex mot 6') > 0.55 && v('klok, alla sex mot 6') < 0.88, Math.round(100 * v('klok, alla sex mot 6')) + ' %');
koll('lysande går att nå, men sällan', R['klok, alla sex mot 6'].lys > 0.03 && R['klok, alla sex mot 6'].lys < 0.35, Math.round(100 * R['klok, alla sex mot 6'].lys) + ' %');
koll('den som bara trycker på den färdiga ordern klarar sig sämre', v('knapp, alla sex mot 6') < v('klok, alla sex mot 6') - 0.12 && v('knapp, alla sex mot 6') > 0.05, Math.round(100 * v('knapp, alla sex mot 6')) + ' %');
koll('din egen kniv gör skillnad', v('klok, alla sex mot 6, bra med kniven') > v('klok, alla sex mot 6, dålig med kniven') + 0.2);
koll('bågen gör skillnad', v('klok, alla sex mot 3 (bågen)') > v('klok, alla sex mot 6') + 0.1 && v('klok, fyra man mot 3 (bågen)') > v('klok, fyra man mot 6') + 0.1);
koll('Takedas stål gör skillnad', R['klok, alla sex mot 6, stål'].lys > R['klok, alla sex mot 6'].lys + 0.05 || v('klok, alla sex mot 6, stål') > v('klok, alla sex mot 6') + 0.05);
koll('fyra man är en högoddsare, två klarar det inte', v('klok, fyra man mot 6') < v('klok, alla sex mot 6') - 0.2 && v('klok, två man mot 6') < 0.05);
koll('utan korpralen blir det svårare', v('klok, fem man mot 6 (halv fångst)') < v('klok, alla sex mot 6') - 0.08);
koll('går larmet redan på floden går det som i historien', v('klok, alla sex mot 12, larm') < 0.08 && v('klok, två man mot 12, larm') < 0.03);
koll('den ensamma monitorn är lättare att ta', v('klok, alla sex mot 4, ensam') > v('klok, alla sex mot 6') + 0.05);
koll('den som bara tänker på ankaret förlorar', v('slarv, alla sex mot 6') < 0.08);
koll('den som glömmer luckorna förlorar', v('utan luckor, alla sex mot 6') < 0.08);
koll('utan någon vid rodret driver skeppet på en bank', v('utan roder, alla sex mot 6') < 0.1 && R['utan roder, alla sex mot 6'].g.taktisk / R['utan roder, alla sex mot 6'].N > 0.5);

// ── reglerna ──
var D = B.nytt({ folk: B.ORDNING, vakter: 6, par: 3 });
koll('sex man ombord, utkik i stäv och akter och fyra på rond', D.man.length === 6 && D.vakter.filter(function (g) { return g.post != null; }).length === 2 && D.vakter.length === 6);
koll('vilka som kommer fram följer kanotparen', B.ombord('hel', 2).length === 6 && B.ombord('halv', 2).indexOf('silvestre') < 0 && B.ombord('hel', 1).join() === 'du,silvestre,ramon,kai' && B.ombord('halv', 0).join() === 'du');
koll('en order till någon som inte är ombord tas inte emot', B.order(B.nytt({ folk: ['du', 'ramon'], vakter: 2 }), 'toro', 'ankare') === false);
koll('du kan inte följa dig själv, och ingen kan veva när kättingen har gått', B.order(D, 'du', 'folj') === false && (function () { var E = B.nytt({ folk: B.ORDNING, vakter: 0 }); E.loss = true; return B.order(E, 'toro', 'ankare') === false; })());
var vr = B.relingen(D);
koll('vakten vid relingen är utkiken i stäven, och reglerna väntar på dig', vr && B.vakten(D, vr.vakt).utkik === 'for' && vr.ovetande === true && (B.steg(D, 0.1, rng(1)), D.t === 0));
B.duUtfall(D, { nere: true, tyst: true, sar: 0 });
koll('är utkiken redan fälld och ingen står nära kommer ni upp osedda', (function () { var E = B.nytt({ folk: B.ORDNING, vakter: [{ post: 290, ru: 1, utkik: 'akter' }, { p: 0.5 }], par: 3, forst: 'pil' }); return B.relingen(E) === null && !E.vantar; })());
koll('ett tyst hugg väcker ingen och räknas som ditt första', !D.vakna && D.forst === 'kniv' && B.vakterKvar(D).length === 5 && !D.vantar);
var D2 = B.nytt({ folk: B.ORDNING, vakter: 6, par: 3, forst: 'pil' }); B.relingen(D2); B.duUtfall(D2, { nere: true, tyst: false, sar: 1 });
koll('ett öppet möte väcker skeppet och kan kosta ett sår, och bågen räknas som din första', D2.vakna && B.mannen(D2, 'du').sar === 1 && D2.forst === 'pil' && D2.larm > 0);
var D3 = B.nytt({ folk: B.ORDNING, vakter: 2 }); B.relingen(D3); B.duUtfall(D3, { nere: false, tyst: false, sar: 2 });
koll('faller du själv är det slut', D3.slut === 'slagna' && B.betyg(D3).grad === 'nederlag');
var t1 = B.tolka('Ramón och Ka\u2019i kilar luckorna, Silvestre tar vakten i aktern, resten till ankarspelet', D);
koll('en egen order tolkas: namn, syssla, resten', t1.order.ramon.typ === 'lucka' && t1.order.kai.typ === 'lucka' && t1.order.silvestre.typ === 'vakt' && t1.order.silvestre.mal != null && t1.order.toro.typ === 'ankare' && t1.order.practico.typ === 'ankare' && !t1.order.du && t1.veva == null);
var t2 = B.tolka('Toro till ankarspelet och börja veva. Jag tar vakten själv. Práctico svarar dem på portugisiska, sen går han till rodret', D);
koll('ankaret, du själv, svaret på portugisiska och "han"', t2.veva === true && t2.order.du.typ === 'vakt' && t2.svara === true && t2.order.practico.typ === 'roder' && t2.order.toro.typ === 'ankare');
var t3 = B.tolka('Sjung en sång allihopa för mamma', D);
koll('det obegripliga blir ingen order', Object.keys(t3.order).length === 0 && t3.oklart.length === 1);
var t4 = B.tolka('Kai kilar luckan i aktern och Silvestre följer mig. Vänta med att veva', D);
koll('luckan i aktern, följ mig, vänta med spelet', t4.order.kai.typ === 'lucka' && t4.order.kai.mal === 2 && t4.order.silvestre.typ === 'folj' && t4.veva === false);
var j = B.orderFran({ order: [{ vem: 'Ramon', gor: 'lucka', mal: 'akter' }, { vem: 'spöket', gor: 'vakt' }, { vem: 'toro', gor: 'dansa' }, { vem: 'du', gor: 'folj' }, { vem: 'kai', gor: 'vakt', mal: 'akter' }], veva: true, svar: { ramon: 'Luckan är min.', du: 'x', spöket: 'bu' } }, D);
koll('en AI-tolkad order kontrolleras', j.order.ramon.mal === 2 && !j.order['spöket'] && !j.order.toro && !j.order.du && j.order.kai.mal != null && j.veva === true && j.svar.ramon && !j.svar.du && Object.keys(j.svar).length === 1);
var gj = B.utfor(D, t1);
koll('ordern verkställs och männen kvitterar', gj.length === 5 && B.mannen(D, 'toro').order.typ === 'ankare' && B.kvitto('toro', 'ankare').length > 3 && B.kvitto('practico', 'svara').indexOf('Não foi') === 0 && B.kvitto('practico', 'vanta') !== B.kvitto('ramon', 'vanta'));
koll('ankarspelet går inte förrän du säger till', (function () { var E = B.nytt({ folk: B.ORDNING, vakter: 0, par: 3 }), r = rng(5); B.order(E, 'toro', 'ankare'); for (var i = 0; i < 200; i++) B.steg(E, 0.05, r); var a0 = E.ankare, v0 = E.vakna; B.lattaAnkar(E); for (i = 0; i < 100; i++) B.steg(E, 0.05, r); return a0 === 0 && !v0 && E.ankare > 0 && E.vakna; })());
koll('den som ligger still syns inte', (function () { var E = B.nytt({ folk: B.ORDNING, vakter: 6, par: 3 }), r = rng(9); for (var i = 0; i < 600; i++) B.steg(E, 0.05, r); return !E.vakna && E.vakter.every(function (g) { return !g.vaken; }); })());
koll('Práctico kan svara en gång', (function () { var E = B.nytt({ folk: B.ORDNING, vakter: 0 }); E.larm = 0.6; var a = B.svara(E), l = E.larm, b = B.svara(E); return a && !b && Math.abs(l - 0.3) < 1e-9; })());
var sr = B.slutroller(B.nytt({ folk: B.ORDNING, vakter: 0 }));
koll('slutscenen: Toro bjuder, Ramón står för sig själv', sr.rom === 'toro' && sr.tyst === 'ramon');
var E5 = B.nytt({ folk: ['du', 'silvestre'], vakter: 0 }), sr2 = B.slutroller(E5);
koll('saknas de går rollerna vidare, och till sist till en soldat från stranden', sr2.tyst === 'silvestre' && sr2.rom === 'soldat' && B.slutroller(B.nytt({ folk: ['du'], vakter: 0 })).tyst === 'soldat');
koll('varje man har förmåga och bakgrund, och bara en av dem nämner ett barn', B.NAMNGIVNA.every(function (id) { return B.FOLK[id].formaga && B.FOLK[id].bakgrund; }) && B.NAMNGIVNA.filter(function (id) { return /dotter|son\b|barn/.test(B.FOLK[id].bakgrund); }).join() === 'ramon');
console.log(fel ? '\n' + fel + ' fel.' : '\nAllt gick igenom.');
if (fel) process.exit(1);
