// node test/krut_test.js – krutförrådet i Tuyutí: varje utprovat läge går att lösa, är svårt att gissa och ordningen spelar roll
globalThis.window = globalThis;
var K = require('../js/falttag/ft_krut_logik.js'), fel = 0;
function koll(namn, ok, extra) { console.log((ok ? '  ok   ' : '  FEL  ') + namn + (extra ? '  (' + extra + ')' : '')); if (!ok) fel++; }
K.FOLK.forEach(function (f) { f.vagar.forEach(function (v, i) { for (var k = 1; k < v.rutor.length; k++) { var a = v.rutor[k - 1], b = v.rutor[k]; if (Math.max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1])) !== 1) koll(f.id + ' väg ' + i + ' hänger ihop', false, a + ' → ' + b); } }); });
K.FASER.forEach(function (fas, n) {
  K.FAS = fas; var alla = 0, bra = 0, dyrt = 0, P = {}, ids = K.FOLK.map(function (f) { return f.id; }), ord = { ja: 0, nej: 0 };
  (function rek(i) {
    if (i === ids.length) { alla++; var r = K.kor(P); if (r.fel === 0) bra++; else if (r.fel === 1) dyrt++; if (r.sedda.length === 0) ord[r.ordning ? 'ja' : 'nej']++; return; }
    for (var vag = 0; vag < 2; vag++) for (var tid = 0; tid <= K.SENAST; tid++) { P[ids[i]] = { vag: vag, tid: tid }; rek(i + 1); }
  })(0);
  koll('läge ' + n + ' går att lösa', bra > 0, bra + ' av ' + alla + ' planer');
  koll('läge ' + n + ' är svårt att gissa', bra / alla < 0.01, (100 * bra / alla).toFixed(2) + ' % lyckas, ' + (100 * dyrt / alla).toFixed(1) + ' % med Villalbas kula');
  koll('läge ' + n + ': ordningen spelar roll', ord.nej > 0 && ord.ja > 0, ord.ja + ' osedda planer i rätt ordning, ' + ord.nej + ' i fel');
  koll('läge ' + n + ': var och en har en trygg väg', K.FOLK.every(function (f) { return K.trygga(f.id).length > 0; }), K.FOLK.map(function (f) { return f.id + ' ' + K.trygga(f.id).length; }).join(', '));
});
console.log(fel ? '\n' + fel + ' FEL' : '\nAllt gick igenom.'); process.exit(fel ? 1 : 0);
