/* Fälttåget – krutförrådet i Tuyutí, logiken (ft_krut_logik.js). Ren logik utan DOM, provkörs i test/krut_test.js.

   Lägret är ett rutnät, 10 gånger 6. Tre vakter går sina ronder, en ruta per klockslag, runt runt.
   Fyra ur elitstyrkan har var sitt mål. Spelaren ger var och en en väg (av två) och ett klockslag att
   ge sig av. Den som står i rutan intill en vakt blir sedd. Den som väntar i vassen eller har nått sitt
   mål syns inte. Bloom får inte tända luntan förrän Takeda har skurit av klockrepet.
   Villalba ligger på höjden med en enda kula: det första som går snett tar hon hand om. */
(function (root) {
'use strict';
var FT = root.FT = root.FT || {}, K = FT.Krut = {};
K.B = 10; K.H = 6; K.SENAST = 7; K.SLUT = 20;
function rad(y, x0, x1) { var l = [], d = x1 >= x0 ? 1 : -1; for (var x = x0; x !== x1 + d; x += d) l.push([x, y]); return l; }
K.VAKTER = [
  { id: 'talt', namn: 'The guard at the tents', slinga: rad(1, 2, 6).concat([[6, 2]]).concat(rad(3, 6, 2)).concat([[2, 2]]) },
  { id: 'forrad', namn: 'The guard at the store', slinga: [[8, 1], [8, 2], [8, 3], [8, 4], [8, 3], [8, 2]] },
  { id: 'hund', namn: 'The guard with the dog', slinga: [[2, 4], [3, 4], [4, 4], [5, 4], [5, 3], [4, 3], [3, 3], [2, 3]] }
];
K.FOLK = [
  { id: 'takeda', namn: 'Takeda', mal: 'the bell rope', gor: 'cuts the rope to the alarm bell',
    vagar: [{ namn: 'Along the northern ditch', rutor: rad(0, 0, 6) }, { namn: 'Straight through the rows of tents', rutor: [[0, 2], [1, 2], [2, 2], [3, 2], [4, 2], [5, 1], [6, 0]] }] },
  { id: 'gomez', namn: 'Gómez', mal: 'the horses', gor: 'unties the horses, so that nobody can ride after you',
    vagar: [{ namn: 'Along the reeds in the south', rutor: rad(5, 0, 6) }, { namn: 'Across the open ground', rutor: [[0, 4], [1, 4], [2, 4], [3, 4], [4, 4], [5, 4], [6, 5]] }] },
  { id: 'rojas', namn: 'Rojas', mal: 'the gate', gor: 'opens the gate in the east, the way home',
    vagar: [{ namn: 'The northern ditch all the way', rutor: rad(0, 0, 9) }, { namn: 'Through the tents and past the wagons', rutor: [[0, 2], [1, 2], [2, 2], [3, 2], [4, 2], [5, 2], [6, 1], [7, 0], [8, 0], [9, 0]] }] },
  { id: 'bloom', namn: 'Bloom', mal: 'the powder store', gor: 'carries in the slow match and lights it',
    vagar: [{ namn: 'The reeds, and then round the corner', rutor: rad(5, 0, 9).concat([[9, 4], [9, 3]]) }, { namn: 'Across the open ground, straight ahead', rutor: [[0, 4], [1, 4], [2, 4], [3, 4], [4, 4], [5, 4], [6, 4], [7, 3], [8, 3], [9, 3]] }] }
];
K.FASER = [[7, 3, 0], [7, 3, 1], [6, 3, 0]];   // utprovade lägen: alla går att lösa, och i alla spelar ordningen roll
K.FAS = K.FASER[0];           // var i sin slinga varje vakt står när klockan börjar gå
K.vakt = function (v, t) { var s = K.VAKTER[v].slinga; t += K.FAS[v]; return s[((t % s.length) + s.length) % s.length]; };
// var någon står vid klockslaget t: en ruta, eller null om hon väntar i vassen eller redan är framme
K.plats = function (f, val, t) { var r = f.vagar[val.vag].rutor, i = t - val.tid; return i < 0 || i >= r.length - 1 ? null : r[i]; };
K.framme = function (f, val) { return val.tid + f.vagar[val.vag].rutor.length - 1; };
// plan = { takeda: { vag: 0|1, tid: 0..SENAST }, ... } → { sedda: [{ vem, vakt, t }], ordning: bool, tid, grad }
K.kor = function (plan) {
  var sedda = [], redan = {}, t, slut = 0;
  K.FOLK.forEach(function (f) { slut = Math.max(slut, K.framme(f, plan[f.id])); });
  for (t = 0; t <= slut; t++) K.FOLK.forEach(function (f) {
    if (redan[f.id]) return; var p = K.plats(f, plan[f.id], t); if (!p) return;
    for (var v = 0; v < K.VAKTER.length; v++) { var g = K.vakt(v, t); if (Math.abs(g[0] - p[0]) <= 1 && Math.abs(g[1] - p[1]) <= 1) { redan[f.id] = true; sedda.push({ vem: f.id, vakt: v, t: t }); return; } }
  });
  var tT = K.framme(K.FOLK[0], plan.takeda), tB = K.framme(K.FOLK[3], plan.bloom), ordning = tT < tB, sent = slut > K.SLUT;
  var fel = sedda.length + (ordning ? 0 : 1) + (sent ? 1 : 0);
  return { sedda: sedda, ordning: ordning, sent: sent, tid: slut, fel: fel, grad: fel === 0 ? (slut <= 16 ? 'lysande' : 'seger') : fel === 1 ? 'taktisk' : 'nederlag' };
};
// de val som är ofarliga för en ensam person (används i testet och för att visa en vink efter tre misslyckanden)
K.trygga = function (id) {
  var f = K.FOLK.filter(function (x) { return x.id === id; })[0], ut = [];
  for (var vag = 0; vag < f.vagar.length; vag++) for (var tid = 0; tid <= K.SENAST; tid++) {
    var ok = true; for (var t = tid; t < tid + f.vagar[vag].rutor.length - 1 && ok; t++) { var p = f.vagar[vag].rutor[t - tid]; for (var v = 0; v < K.VAKTER.length; v++) { var g = K.vakt(v, t); if (Math.abs(g[0] - p[0]) <= 1 && Math.abs(g[1] - p[1]) <= 1) ok = false; } }
    if (ok) ut.push({ vag: vag, tid: tid });
  }
  return ut;
};
if (typeof module !== 'undefined') module.exports = K;
})(typeof window !== 'undefined' ? window : globalThis);
