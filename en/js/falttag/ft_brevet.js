/* Fälttåget – uppdraget Brevet till Caxias (ft_brevet.js).

   Ett pussel om tillit. Brevet ska gå från hand till hand genom det allierade lägret till marskalkens
   bord. Capitana Gómez bär det första ledet själv; hennes ärlighet är en styrka. Vid vart och ett av de
   tre följande leden finns två möjliga bärare. Man hinner iaktta dem tre gånger innan tillfället är
   förbi, och sedan måste man välja. Den första anblicken bedrar. Ett fel val märks först längre fram. */
(function () {
'use strict';
var FT = window.FT, Mo = FT.Mo, U = Mo.U;

// ratt = vem som går att lita på. Varje bärare har tre iakttagelser: den första bedrar, den andra och tredje säger sanningen.
var LED = [
  { plats: 'The washing place by the stream', bild: 'back',
    intro: 'By the stream below the allied camp the women wash shirts for three armies. Two of them carry clean linen all the way up to the field hospital every evening.',
    a: { namn: 'Ña Petrona', kort: 'the quiet one', ser: ['She speaks to nobody, and when a Brazilian corporal walks past she looks down into the water. It looks like fear.', 'She counts the shirts twice. One of them she puts aside, and when nobody is looking she gives it to a boy who is cold.', 'The corporal comes back and asks her something. She shakes her head without looking up. He gets nothing out of her.'] },
    b: { namn: 'Ña Ramona', kort: 'the cheerful one', ser: ['She laughs loudly and has a kind word for everyone. The soldiers like her, and she likes them.', 'A quartermaster stops beside her and gives her a coin. She gives him nothing back, except a few words in his ear.', 'When the quartermaster has gone she points out one of the other women to a sentry. The woman is led away.'] }, ratt: 'a' },
  { plats: 'The field hospital', bild: 'talt',
    intro: 'In the tents of the field hospital lie wounded from every side. Two men move freely between the hospital and headquarters: a chaplain and an orderly.',
    a: { namn: 'Orderly Lima', kort: 'the helpful one', ser: ['He is everywhere at once, carries water, changes dressings and smiles at everybody. He offers to carry anything at all.', 'When a dying man asks him to send a ring home to his wife he promises to. The ring he slips into his own pocket.', 'He reads over the shoulder of an officer writing a letter, and then goes straight to the officer of the guard.'] },
    b: { namn: 'Padre Esmerata', kort: 'the stern one', ser: ['The chaplain is curt and looks tired and stern. He scolds a soldier for swearing.', 'He sits with a Paraguayan prisoner for an hour and holds his hand. When the guard tells him to go he answers that he did not hear.', 'He takes a letter from a wounded man and tucks it inside his cassock without reading the address. He does not ask who it is for.'] }, ratt: 'b' },
  { plats: 'The Marshal\'s headquarters', bild: 'hus',
    intro: 'Outside the house where the Marshal, the Marquis of Caxias, lives stands his staff. Two men carry papers in to his table: an adjutant and an old orderly.',
    a: { namn: 'Adjutant Pinheiro', kort: 'the correct one', ser: ['The adjutant is young, with polished boots and a stiff back. He salutes everything that moves. It is hard to imagine him breaking a rule.', 'A French newspaperman asks him whether the war will soon be over. He does not answer. But he looks for a long time towards the field hospital, and he does not look happy.', 'When a colonel boasts of hunting López through the mountains, the adjutant walks away in mid-sentence. He pretends he has an errand.'] },
    b: { namn: 'Orderly Tomás', kort: 'the old one', ser: ['The orderly is old and has served the Marshal for twenty years. He looks kind, like a grandfather.', 'He opens a letter with steam over the tea kettle, reads it, and seals it again. It goes quickly. He has done it before.', 'What he has read he tells to a man in civilian clothes who is waiting behind the stables. The man writes it down.'] }, ratt: 'a' }
];
var BLICKAR = 3;

function ledNod(i) {
  return {
    vid: function (S) { S.bild = 'led'; if (S.led !== i) { S.led = i; S.blick = BLICKAR; S.sett = { a: 0, b: 0 }; S.obs = []; S.tittar = null; } },
    text: function (S) {
      var L = LED[i], t = [L.plats + '. ' + L.intro].concat(S.obs);
      if (S.blick === 0) t.push('Now they are leaving. The letter must change hands.');
      return t;
    },
    val: function (S) {
      var L = LED[i], v = [];
      ['a', 'b'].forEach(function (k) { v.push({ t: 'Watch ' + L[k].namn, om: function () { return S.blick > 0 && S.sett[k] < 3; }, gor: function (S, M) { var j = S.sett[k]++; S.blick--; S.tittar = k; S.obs.push((j === 0 ? L[k].namn + ', ' + L[k].kort + '. ' : L[k].namn + ' again. ') + L[k].ser[j]); M.ljud.ton(520, 480, 0.08, 'sine', 0.04); } }); });
      ['a', 'b'].forEach(function (k) { v.push({ t: 'Show the printer\'s seal to ' + L[k].namn, liten: 'Works only once. Whoever recognises it is a friend.', om: function () { return S.sigill; }, gor: function (S) { S.sigill = false; S.tittar = k; S.obs.push(L.ratt === k ? L[k].namn + ' looks at the seal for a brief moment and nods, almost imperceptibly.' : L[k].namn + ' looks at the seal without recognising it, and asks what it is worth.'); } }); });
      ['a', 'b'].forEach(function (k) { v.push({ t: 'Give the letter to ' + L[k].namn, gron: S.blick === 0, om: function () { return S.sett.a + S.sett.b > 0 || S.blick === 0; }, gor: function (S, M) { S.val[i] = k; S.kvar += S.blick; S.tittar = null; M.ljud.brus(0.25, 3000, 1, 0.06); }, till: i < LED.length - 1 ? 'mellan' + i : 'bordet' }); });
      return v;
    }
  };
}
var NODER = {
  gomez: {
    vid: function (S) { S.bild = 'post'; },
    text: ['January 1869. The lists are written by Paraguayan officers who no longer believe in the war: the fallen, the sick, and boys in uniforms too big for them. If Marshal Caxias gets to read them he stands stronger against the Emperor, who wants to go on.',
      'Capitana Gómez carries the letter through our own lines. At the last post a sergeant asks where she is going.',
      '– To the wounded on the other side, she says. I am a doctor. I have a letter with me that can put an end to this, and I do not intend to lie to you about it.',
      'The sergeant looks at her for a long time. Then he turns round and begins to fill his pipe, very carefully, with his back to the road.'],
    val: [{ t: 'Go down to the stream', till: 'led0' }]
  },
  led0: ledNod(0), led1: ledNod(1), led2: ledNod(2),
  mellan0: { vid: function (S) { S.bild = 'vag'; }, text: function (S) { return [LED[0][S.val[0]].namn + ' puts the letter at the bottom of the basket, under the shirts, and walks up the slope towards the field hospital. She does not look back.', 'You follow at a distance. There is no way of knowing whether it went right. Not yet.']; }, val: [{ t: 'To the field hospital', till: 'led1' }] },
  mellan1: { vid: function (S) { S.bild = 'vag'; }, text: function (S) { var fel0 = S.val[0] !== LED[0].ratt; return [LED[1][S.val[1]].namn + ' receives the letter.' + (fel0 ? ' He turns it over twice. The wax has a crack that was not there this morning.' : ' The wax is whole.'), fel0 ? 'Someone has read it on the way here. It is too late to do anything about it now.' : 'Two hands out of four. Headquarters lies on the other side of the field.']; }, val: [{ t: 'To headquarters', till: 'led2' }] },
  bordet: {
    vid: function (S) { S.bild = 'bord'; },
    slut: function (S) {
      var fel = [0, 1, 2].filter(function (i) { return S.val[i] !== LED[i].ratt; }), kedja = 'The letter passed through ' + [0, 1, 2].map(function (i) { return LED[i][S.val[i]].namn; }).join(', ') + '.', grad, rader;
      if (!fel.length) { grad = S.kvar >= 2 ? 'lysande' : 'seger'; rader = ['A washerwoman, a chaplain, an adjutant who pretends not to see. The fourth hand is the Marshal\'s.', 'Caxias reads the lists standing. Then he sits down, and reads them once more.']; }
      else if (fel.length === 1) { var L = LED[fel[0]]; grad = 'taktisk'; rader = ['The letter reaches the Marshal\'s table, but it has been opened on the way. ' + L[S.val[fel[0]]].namn + ' was not who you thought.', 'Caxias gets to read the lists. So do his enemies on the staff, and in the Paraguayan camp Capitana Gómez has to answer questions for a whole night.']; }
      else { grad = 'nederlag'; rader = ['The letter never arrives. It lies on another table tonight, with a man in civilian clothes, and he reads it with great interest.', 'The lists end up in a newspaper in Rio, as proof that the enemy is beaten and that the war ought to be seen through.']; }
      return { grad: grad, rubrik: grad === 'nederlag' ? 'The letter did not arrive' : 'The Marshal\'s table', rader: rader.concat([kedja]), data: { skadad: 'gomez' } };
    }
  }
};

var TYP = [['kvinna', 'kvinna', '#5a4a3a', '#7a3a3a'], ['vardare', 'prast', '#3a4a5a', '#1a1a1e'], ['officer', 'gammal', '#24407c', '#3a3a44']];
// ═════════ Bilden ═════════
// Härifrån målas allt. Leden, iakttagelserna och valen står ovanför och läses bara av.
// Bärarna tecknas efter det texten redan säger om dem (tvätterskor, präst, sjukvårdare, adjutant, gammal ordonnans),
// med samma neutrala hållning och ansikte. Bilden ska inte avslöja vem som går att lita på.
var TAU = Math.PI * 2, KONTUR = '#15100c';
function fyll(c, f) { c.fillStyle = f; c.fill(); }
function drag(c, f, b) { c.strokeStyle = f; c.lineWidth = b; c.stroke(); }
function forrad(M, namn, giltig) { var F = M._bf || (M._bf = {}); if (!F[namn] || F[namn].k !== giltig) F[namn] = { k: giltig, b: {} }; return F[namn].b; }
function matt(M) { return M.B + 'x' + M.H + '@' + M.dpr; }
function nyDuk(M, mala) { var cv = U.duk(M.B * M.dpr, M.H * M.dpr), x = cv.getContext('2d'); x.setTransform(M.dpr, 0, 0, M.dpr, 0, 0); x.lineJoin = 'round'; x.lineCap = 'round'; mala(x); return cv; }
function duk(M, namn, mala) { var b = forrad(M, 'duk', matt(M)); if (!b[namn]) b[namn] = nyDuk(M, mala); return b[namn]; }
// platsens egen bild (bäcken, tältet, huset, bordet): bara den som visas hålls kvar
function plats(M, namn, mala) { var b = forrad(M, 'plats', matt(M)); if (b.namn !== namn) { b.namn = namn; b.cv = nyDuk(M, mala); } return b.cv; }
var stampel = {};
function tuss(farg) {
  if (stampel[farg]) return stampel[farg];
  var d = U.duk(96, 96), x = d.getContext('2d'), g = x.createRadialGradient(48, 48, 2, 48, 48, 48);
  g.addColorStop(0, 'rgba(' + farg + ',0.9)'); g.addColorStop(0.4, 'rgba(' + farg + ',0.45)'); g.addColorStop(0.75, 'rgba(' + farg + ',0.12)'); g.addColorStop(1, 'rgba(' + farg + ',0)');
  x.fillStyle = g; x.fillRect(0, 0, 96, 96); return (stampel[farg] = d);
}
function moln(c, x, y, rx, ry, a, farg) { if (a <= 0.004) return; c.globalAlpha = Math.min(1, a); c.drawImage(tuss(farg), x - rx, y - ry, rx * 2, ry * 2); c.globalAlpha = 1; }

// ── gestalterna ── målas en gång var i bildens skala. Måtten är hundradelar av längden, med fötterna på y = 0.
function huvud(x, cy, hud) {
  x.fillStyle = hud; x.fillRect(-2.6, cy + 5, 5.2, 6); x.strokeStyle = KONTUR; x.lineWidth = 0.8; x.strokeRect(-2.6, cy + 5, 5.2, 6);
  x.beginPath(); x.ellipse(0, cy, 6.3, 7.7, 0, 0, TAU); fyll(x, hud); drag(x, KONTUR, 0.9);
  x.beginPath(); x.ellipse(-6.3, cy + 0.6, 1.2, 2, 0, 0, TAU); fyll(x, hud); drag(x, KONTUR, 0.6); x.beginPath(); x.ellipse(6.3, cy + 0.6, 1.2, 2, 0, 0, TAU); fyll(x, hud); drag(x, KONTUR, 0.6);
  x.fillStyle = '#1a120c'; x.beginPath(); x.arc(-2.4, cy - 0.4, 0.8, 0, TAU); x.arc(2.4, cy - 0.4, 0.8, 0, TAU); x.fill();
  x.strokeStyle = 'rgba(60,34,20,0.75)'; x.lineWidth = 0.7; x.beginPath(); x.moveTo(-3.6, cy - 2.2); x.lineTo(-1.2, cy - 2.2); x.moveTo(1.2, cy - 2.2); x.lineTo(3.6, cy - 2.2); x.moveTo(0, cy + 0.2); x.lineTo(-0.7, cy + 2.6); x.lineTo(0.6, cy + 2.8); x.moveTo(-1.9, cy + 4.7); x.lineTo(1.9, cy + 4.7); x.stroke();
}
function hand(x, hx, hy, hud) { x.beginPath(); x.ellipse(hx, hy, 2, 2.3, 0, 0, TAU); fyll(x, hud); drag(x, KONTUR, 0.7); }
function arm(x, pts, farg, b) { x.strokeStyle = KONTUR; x.lineWidth = b + 1.6; x.beginPath(); x.moveTo(pts[0][0], pts[0][1]); pts.slice(1).forEach(function (p) { x.lineTo(p[0], p[1]); }); x.stroke(); x.strokeStyle = farg; x.lineWidth = b; x.stroke(); }
function skor(x, farg) { x.beginPath(); x.ellipse(-4.6, -1.2, 4.2, 1.9, 0, 0, TAU); fyll(x, farg); drag(x, KONTUR, 0.8); x.beginPath(); x.ellipse(4.6, -1.2, 4.2, 1.9, 0, 0, TAU); fyll(x, farg); drag(x, KONTUR, 0.8); }
function byxor(x, farg, y0, y1) { x.beginPath(); x.moveTo(-8, y0); x.lineTo(-0.4, y0); x.lineTo(-1.6, y1); x.lineTo(-8.4, y1); x.closePath(); fyll(x, farg); drag(x, KONTUR, 0.9); x.beginPath(); x.moveTo(0.4, y0); x.lineTo(8, y0); x.lineTo(8.4, y1); x.lineTo(1.6, y1); x.closePath(); fyll(x, farg); drag(x, KONTUR, 0.9); }
function ljusare(h, d) { var n = parseInt(h.slice(1), 16), r = Math.min(255, Math.max(0, (n >> 16) + d)), g = Math.min(255, Math.max(0, ((n >> 8) & 255) + d)), b = Math.min(255, Math.max(0, (n & 255) + d)); return 'rgb(' + r + ',' + g + ',' + b + ')'; }
var HUD = ['#b98a62', '#a8774e', '#c79a72'];
function malaGestalt(x, typ, farg) {
  var hud = HUD[typ.length % 3], i;
  if (typ === 'kvinna' || typ === 'gomez') {
    var gomez = typ === 'gomez', kjol = gomez ? '#3d3a44' : farg;
    x.beginPath(); x.ellipse(-4.4, -1, 3.2, 1.6, 0, 0, TAU); fyll(x, gomez ? '#1c1612' : hud); drag(x, KONTUR, 0.7); x.beginPath(); x.ellipse(4.4, -1, 3.2, 1.6, 0, 0, TAU); fyll(x, gomez ? '#1c1612' : hud); drag(x, KONTUR, 0.7);
    x.beginPath(); x.moveTo(-8.4, -54); x.quadraticCurveTo(-15, -30, -20, -3); x.quadraticCurveTo(0, 1.6, 20, -3); x.quadraticCurveTo(15, -30, 8.4, -54); x.closePath(); fyll(x, kjol); drag(x, KONTUR, 1);
    x.strokeStyle = 'rgba(10,8,6,0.4)'; x.lineWidth = 0.8; x.beginPath(); x.moveTo(-5, -50); x.quadraticCurveTo(-9, -26, -12, -3); x.moveTo(5, -50); x.quadraticCurveTo(9, -26, 12, -3); x.moveTo(12, -40); x.quadraticCurveTo(15, -20, 17, -4); x.stroke();
    if (!gomez) { x.beginPath(); x.moveTo(-7, -54); x.lineTo(7, -54); x.lineTo(10, -12); x.quadraticCurveTo(0, -9.6, -10, -12); x.closePath(); fyll(x, '#d6cdb6'); drag(x, KONTUR, 0.8); x.strokeStyle = 'rgba(60,50,36,0.4)'; x.lineWidth = 0.6; x.beginPath(); x.moveTo(-2.6, -52); x.lineTo(-3.6, -12); x.moveTo(3, -52); x.lineTo(4, -12); x.stroke(); }
    x.beginPath(); x.moveTo(-11.6, -75); x.quadraticCurveTo(0, -79, 11.6, -75); x.lineTo(8.6, -53); x.lineTo(-8.6, -53); x.closePath(); fyll(x, gomez ? farg : '#d9d0ba'); drag(x, KONTUR, 1);
    if (gomez) {
      x.fillStyle = '#8f2f26'; x.fillRect(-8.8, -56.4, 17.6, 3.6); x.strokeStyle = KONTUR; x.lineWidth = 0.7; x.strokeRect(-8.8, -56.4, 17.6, 3.6);
      x.strokeStyle = '#5a3a22'; x.lineWidth = 2; x.beginPath(); x.moveTo(-9.6, -75); x.lineTo(10.4, -50); x.stroke();
      x.beginPath(); x.rect(7, -52, 10.6, 9.6); fyll(x, '#6a4428'); drag(x, KONTUR, 0.9); x.strokeStyle = '#3a2414'; x.lineWidth = 0.8; x.beginPath(); x.moveTo(7, -48.6); x.lineTo(17.6, -48.6); x.stroke(); x.fillStyle = '#c9a44e'; x.fillRect(11.4, -49.6, 1.8, 2.4);
      arm(x, [[10.6, -73], [14, -62], [12.6, -53]], farg, 4.2); hand(x, 12.4, -51.4, hud);
      arm(x, [[-10.6, -73], [-13.6, -63], [-5.6, -60.6]], farg, 4.2);
      x.save(); x.translate(-3.6, -61); x.rotate(-0.25); x.beginPath(); x.rect(-4.4, -3, 8.8, 6); fyll(x, '#efe6cc'); drag(x, KONTUR, 0.7); x.beginPath(); x.arc(0, 0, 1.4, 0, TAU); fyll(x, '#9a2a22'); x.restore(); hand(x, -5.6, -59.6, hud);
    } else {
      // sjalen över axlarna, och tvättkorgen på höften
      x.beginPath(); x.moveTo(-12.6, -76); x.quadraticCurveTo(-13.6, -66, -9.6, -58); x.lineTo(0, -64.6); x.lineTo(9.6, -58); x.quadraticCurveTo(13.6, -66, 12.6, -76); x.quadraticCurveTo(6, -79.6, 0, -72.6); x.quadraticCurveTo(-6, -79.6, -12.6, -76); x.closePath(); fyll(x, ljusare(farg, 26)); drag(x, KONTUR, 0.9);
      arm(x, [[-10.6, -70], [-13, -56], [4, -47.6]], '#d9d0ba', 3.8); hand(x, 5.4, -47.4, hud);
      x.beginPath(); x.ellipse(15.6, -45.6, 10, 5.4, -0.12, Math.PI, TAU); fyll(x, '#efe9da'); drag(x, KONTUR, 0.8);
      x.beginPath(); x.moveTo(5.6, -46); x.lineTo(25.8, -48.4); x.lineTo(23.4, -36.6); x.quadraticCurveTo(15, -34, 8, -35.6); x.closePath(); fyll(x, '#8a6a3c'); drag(x, KONTUR, 0.9);
      x.strokeStyle = 'rgba(40,26,12,0.6)'; x.lineWidth = 0.6; for (i = 0; i < 5; i++) { x.beginPath(); x.moveTo(8.6 + i * 3.6, -46.2 - i * 0.4); x.lineTo(9.6 + i * 3.2, -36 - (i === 2 ? -0.4 : 0)); x.stroke(); } x.beginPath(); x.moveTo(6.6, -42); x.quadraticCurveTo(15, -40, 24.6, -43.6); x.stroke();
      arm(x, [[10.6, -71], [16.6, -60], [21.6, -48]], '#d9d0ba', 3.8); hand(x, 22, -47, hud);
    }
    huvud(x, -86, hud);
    if (gomez) { x.fillStyle = '#1c1410'; x.beginPath(); x.moveTo(-6.6, -86); x.quadraticCurveTo(-7.6, -95.6, 0, -95); x.quadraticCurveTo(7.6, -95.6, 6.6, -86); x.quadraticCurveTo(4, -91.6, 0, -91.6); x.quadraticCurveTo(-4, -91.6, -6.6, -86); x.closePath(); x.fill(); x.beginPath(); x.arc(0, -96, 3.2, 0, TAU); x.fill(); }
    else { x.fillStyle = '#1c1410'; x.beginPath(); x.moveTo(-6.4, -84); x.quadraticCurveTo(-7, -92, 0, -92); x.quadraticCurveTo(7, -92, 6.4, -84); x.quadraticCurveTo(3, -89.6, 0, -89.6); x.quadraticCurveTo(-3, -89.6, -6.4, -84); x.closePath(); x.fill();
      x.beginPath(); x.moveTo(-7.2, -87); x.quadraticCurveTo(-8, -96.6, 0, -96); x.quadraticCurveTo(8, -96.6, 7.2, -87); x.quadraticCurveTo(0, -93.4, -7.2, -87); x.closePath(); fyll(x, '#ece6d6'); drag(x, KONTUR, 0.8); x.beginPath(); x.moveTo(6.6, -88.6); x.lineTo(10.6, -84); x.lineTo(7.6, -84.6); x.closePath(); fyll(x, '#ece6d6'); drag(x, KONTUR, 0.6); }
  } else if (typ === 'prast') {
    skor(x, '#120e0b');
    x.beginPath(); x.moveTo(-11.6, -76); x.quadraticCurveTo(0, -80, 11.6, -76); x.quadraticCurveTo(13, -40, 15, -3); x.quadraticCurveTo(0, 0.6, -15, -3); x.quadraticCurveTo(-13, -40, -11.6, -76); x.closePath(); fyll(x, ljusare(farg, 16)); drag(x, KONTUR, 1);
    x.strokeStyle = 'rgba(0,0,0,0.5)'; x.lineWidth = 0.7; x.beginPath(); x.moveTo(0, -74); x.lineTo(0, -3); x.moveTo(-6, -46); x.quadraticCurveTo(-8, -24, -9.6, -3); x.moveTo(6, -46); x.quadraticCurveTo(8, -24, 9.6, -3); x.stroke();
    x.fillStyle = 'rgba(210,200,180,0.5)'; for (i = 0; i < 7; i++) { x.beginPath(); x.arc(0, -70 + i * 3.4, 0.6, 0, TAU); x.fill(); }
    x.fillStyle = '#6a2a44'; x.fillRect(-9.8, -52.6, 19.6, 3);
    arm(x, [[-10.8, -73], [-13.4, -60], [-3, -52.6]], ljusare(farg, 22), 4.4); arm(x, [[10.8, -73], [13.4, -60], [3, -52.6]], ljusare(farg, 22), 4.4);
    x.beginPath(); x.rect(-4.4, -57.6, 8.8, 7.6); fyll(x, '#5a2420'); drag(x, KONTUR, 0.8); x.strokeStyle = '#c9a44e'; x.lineWidth = 0.6; x.beginPath(); x.moveTo(0, -56); x.lineTo(0, -51.6); x.moveTo(-1.6, -54.6); x.lineTo(1.6, -54.6); x.stroke(); hand(x, -3.6, -51.6, hud); hand(x, 3.6, -51.6, hud);
    x.strokeStyle = '#c9a44e'; x.lineWidth = 0.6; x.beginPath(); x.moveTo(-3.6, -76); x.lineTo(0, -66.6); x.lineTo(3.6, -76); x.stroke(); x.fillStyle = '#c9a44e'; x.fillRect(-0.7, -66.6, 1.4, 6); x.fillRect(-2.4, -65, 4.8, 1.3);
    huvud(x, -86, hud); x.fillStyle = '#ece6d6'; x.fillRect(-3.4, -79.6, 6.8, 2.2); x.strokeStyle = KONTUR; x.lineWidth = 0.6; x.strokeRect(-3.4, -79.6, 6.8, 2.2);
    x.fillStyle = '#8a8478'; x.beginPath(); x.moveTo(-6.6, -85); x.quadraticCurveTo(-7.6, -92, -3.6, -93.4); x.quadraticCurveTo(-5.2, -90, -5.4, -85.6); x.closePath(); x.fill(); x.beginPath(); x.moveTo(6.6, -85); x.quadraticCurveTo(7.6, -92, 3.6, -93.4); x.quadraticCurveTo(5.2, -90, 5.4, -85.6); x.closePath(); x.fill();
  } else if (typ === 'vardare') {
    skor(x, '#1a1410'); byxor(x, ljusare(farg, -10), -50, -3);
    x.beginPath(); x.moveTo(-12, -75); x.quadraticCurveTo(0, -79, 12, -75); x.lineTo(9.4, -47); x.lineTo(-9.4, -47); x.closePath(); fyll(x, ljusare(farg, 18)); drag(x, KONTUR, 1);
    x.beginPath(); x.moveTo(-7.4, -70); x.lineTo(7.4, -70); x.lineTo(9.6, -24); x.lineTo(-9.6, -24); x.closePath(); fyll(x, '#e6e0d0'); drag(x, KONTUR, 0.9);
    x.strokeStyle = '#e6e0d0'; x.lineWidth = 1.4; x.beginPath(); x.moveTo(-6.6, -70); x.lineTo(-3.4, -78); x.moveTo(6.6, -70); x.lineTo(3.4, -78); x.stroke(); x.strokeStyle = 'rgba(60,50,36,0.4)'; x.lineWidth = 0.6; x.beginPath(); x.moveTo(-8.6, -50); x.lineTo(8.6, -50); x.stroke();
    arm(x, [[-11, -72], [-14, -60], [-13.4, -50]], ljusare(farg, 18), 4.2); arm(x, [[-13.4, -50], [-13.6, -44]], hud, 3.2); hand(x, -13.6, -42.6, hud);
    arm(x, [[11, -72], [14, -60], [14.4, -50]], ljusare(farg, 18), 4.2); arm(x, [[14.4, -50], [15, -42]], hud, 3.2);
    x.strokeStyle = '#6a6a64'; x.lineWidth = 0.9; x.beginPath(); x.moveTo(10.6, -30.6); x.quadraticCurveTo(15, -44, 19.4, -30.6); x.stroke();
    x.beginPath(); x.moveTo(9.6, -30.6); x.lineTo(20.4, -30.6); x.lineTo(19, -18.6); x.lineTo(11, -18.6); x.closePath(); fyll(x, '#7a5a34'); drag(x, KONTUR, 0.9); x.strokeStyle = '#3a3a36'; x.lineWidth = 0.9; x.beginPath(); x.moveTo(9.9, -27.6); x.lineTo(20.1, -27.6); x.moveTo(10.6, -21.6); x.lineTo(19.4, -21.6); x.stroke(); hand(x, 15, -40.6, hud);
    huvud(x, -86, hud); x.fillStyle = '#1c1410'; x.beginPath(); x.moveTo(-6.6, -86); x.quadraticCurveTo(-7.6, -95.4, 0, -94.6); x.quadraticCurveTo(7.6, -95.4, 6.6, -86); x.quadraticCurveTo(4, -91, 0, -91); x.quadraticCurveTo(-4, -91, -6.6, -86); x.closePath(); x.fill();
  } else if (typ === 'officer' || typ === 'sergeant') {
    var sg = typ === 'sergeant';
    if (sg) { skor(x, '#1a1410'); byxor(x, '#d6d0c0', -50, -3); }
    else { byxor(x, '#d9d4c6', -50, -26); x.beginPath(); x.moveTo(-8.6, -27); x.lineTo(-1.4, -27); x.lineTo(-1.2, -3); x.lineTo(2, -1.6); x.lineTo(2, 0); x.lineTo(-8.8, 0); x.closePath(); fyll(x, '#15110e'); drag(x, KONTUR, 0.9); x.beginPath(); x.moveTo(1.4, -27); x.lineTo(8.6, -27); x.lineTo(8.8, -3); x.lineTo(12, -1.6); x.lineTo(12, 0); x.lineTo(1.2, 0); x.closePath(); fyll(x, '#15110e'); drag(x, KONTUR, 0.9); }
    if (sg) {
      // sergeanten vid posten: röd blus, vita byxor och geväret vid foten
      x.strokeStyle = KONTUR; x.lineWidth = 2.6; x.beginPath(); x.moveTo(17, -1); x.lineTo(15.6, -98); x.stroke(); x.strokeStyle = '#6a4a2a'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(17, -1); x.lineTo(16.2, -50); x.stroke(); x.strokeStyle = '#8a8e94'; x.lineWidth = 1.1; x.beginPath(); x.moveTo(16.2, -50); x.lineTo(15.6, -98); x.stroke();
      x.beginPath(); x.moveTo(-12.4, -75); x.quadraticCurveTo(0, -79, 12.4, -75); x.lineTo(10.6, -42); x.lineTo(-10.6, -42); x.closePath(); fyll(x, ljusare(farg, 26)); drag(x, KONTUR, 1);
      x.fillStyle = '#17120e'; x.fillRect(-10.2, -52.6, 20.4, 3.2); x.strokeStyle = '#efe9d8'; x.lineWidth = 1.6; x.beginPath(); x.moveTo(-9.6, -75); x.lineTo(9, -53); x.stroke();
      arm(x, [[-11.4, -72], [-14.4, -58], [-13.6, -47]], ljusare(farg, 26), 4.4); hand(x, -13.6, -45.4, hud); arm(x, [[11.4, -72], [15.4, -62], [16, -56]], ljusare(farg, 26), 4.4); hand(x, 16.2, -55, hud);
      huvud(x, -86, hud); x.fillStyle = '#1c1410'; x.beginPath(); x.moveTo(-3, -81.6); x.quadraticCurveTo(0, -83.6, 3, -81.6); x.quadraticCurveTo(0, -80.6, -3, -81.6); x.closePath(); x.fill();
      x.beginPath(); x.moveTo(-7, -89.6); x.lineTo(-6.2, -99.6); x.quadraticCurveTo(0, -101.6, 6.2, -99.6); x.lineTo(7, -89.6); x.closePath(); fyll(x, '#17120e'); drag(x, KONTUR, 0.9); x.beginPath(); x.moveTo(-7.6, -89.8); x.quadraticCurveTo(0, -87.4, 7.6, -89.8); x.quadraticCurveTo(0, -91.2, -7.6, -89.8); x.closePath(); fyll(x, '#0f0c0a'); x.fillStyle = '#c9a44e'; x.beginPath(); x.arc(0, -95, 1.4, 0, TAU); x.fill();
    } else {
      // adjutanten: blå rock med epåletter, sabel och handskar
      x.strokeStyle = KONTUR; x.lineWidth = 3; x.beginPath(); x.moveTo(-9.6, -50); x.lineTo(-17, -12); x.stroke(); x.strokeStyle = '#4a4a52'; x.lineWidth = 1.8; x.beginPath(); x.moveTo(-9.6, -50); x.lineTo(-17, -12); x.stroke();
      x.beginPath(); x.moveTo(-12.6, -75); x.quadraticCurveTo(0, -79.4, 12.6, -75); x.lineTo(10, -52); x.lineTo(11.6, -36); x.lineTo(-11.6, -36); x.lineTo(-10, -52); x.closePath(); fyll(x, ljusare(farg, 14)); drag(x, KONTUR, 1);
      x.fillStyle = '#c9a44e'; for (i = 0; i < 5; i++) { x.beginPath(); x.arc(-3, -71 + i * 5.4, 0.9, 0, TAU); x.arc(3, -71 + i * 5.4, 0.9, 0, TAU); x.fill(); }
      x.fillStyle = '#efe9d8'; x.fillRect(-10.2, -53.6, 20.4, 2.6); x.fillStyle = '#c9a44e'; x.fillRect(-1.6, -54.2, 3.2, 3.8);
      x.beginPath(); x.ellipse(-12, -75.4, 4.4, 1.9, 0.12, 0, TAU); fyll(x, '#c9a44e'); drag(x, KONTUR, 0.7); x.beginPath(); x.ellipse(12, -75.4, 4.4, 1.9, -0.12, 0, TAU); fyll(x, '#c9a44e'); drag(x, KONTUR, 0.7);
      x.fillStyle = '#a8332a'; x.fillRect(-4.2, -79.8, 8.4, 2.8); x.strokeStyle = KONTUR; x.lineWidth = 0.6; x.strokeRect(-4.2, -79.8, 8.4, 2.8);
      arm(x, [[-11.6, -72], [-13.4, -58], [-12.6, -46]], ljusare(farg, 14), 4.4); hand(x, -12.6, -44.4, '#efe9d8'); arm(x, [[11.6, -72], [13.4, -58], [12.6, -46]], ljusare(farg, 14), 4.4); hand(x, 12.6, -44.4, '#efe9d8');
      huvud(x, -86, hud);
      x.beginPath(); x.moveTo(-7, -90); x.lineTo(-6.4, -97.6); x.quadraticCurveTo(0, -99.6, 6.4, -97.6); x.lineTo(7, -90); x.closePath(); fyll(x, '#1a1a24'); drag(x, KONTUR, 0.9); x.fillStyle = '#c9a44e'; x.fillRect(-7, -92.2, 14, 1.6); x.beginPath(); x.moveTo(-7.6, -90.2); x.quadraticCurveTo(0, -86.8, 7.6, -90.2); x.quadraticCurveTo(0, -91.4, -7.6, -90.2); x.closePath(); fyll(x, '#0f0c0a');
    }
  } else {
    // den gamle ordonnansen: grå rock, vitt hår och skägg, en pärm med papper under armen
    skor(x, '#1a1410'); byxor(x, ljusare(farg, -8), -50, -3);
    x.beginPath(); x.moveTo(-12.4, -74); x.quadraticCurveTo(0, -78.6, 12.4, -74); x.lineTo(11, -50); x.lineTo(12.6, -30); x.lineTo(-12.6, -30); x.lineTo(-11, -50); x.closePath(); fyll(x, ljusare(farg, 20)); drag(x, KONTUR, 1);
    x.beginPath(); x.moveTo(-3.6, -76); x.lineTo(3.6, -76); x.lineTo(4.6, -34); x.lineTo(-4.6, -34); x.closePath(); fyll(x, '#b9b0a0'); drag(x, KONTUR, 0.7); x.fillStyle = '#3a3a36'; for (i = 0; i < 5; i++) { x.beginPath(); x.arc(0, -70 + i * 7.6, 0.8, 0, TAU); x.fill(); }
    arm(x, [[11.4, -71], [14, -58], [13.4, -46]], ljusare(farg, 20), 4.4); hand(x, 13.4, -44.4, hud);
    x.save(); x.translate(-12.6, -54); x.rotate(0.14); x.beginPath(); x.rect(-4, -9, 8, 17); fyll(x, '#5a3a22'); drag(x, KONTUR, 0.9); x.fillStyle = '#efe6cc'; x.fillRect(-3, -10.4, 6, 2); x.restore();
    arm(x, [[-11.4, -71], [-15.6, -60], [-11.6, -50]], ljusare(farg, 20), 4.4); hand(x, -10.4, -49, hud);
    huvud(x, -85, hud);
    x.fillStyle = '#e4e0d8'; x.beginPath(); x.moveTo(-6.2, -83.6); x.quadraticCurveTo(-5.6, -75.6, 0, -75); x.quadraticCurveTo(5.6, -75.6, 6.2, -83.6); x.quadraticCurveTo(3.6, -79.6, 2, -80.8); x.lineTo(-2, -80.8); x.quadraticCurveTo(-3.6, -79.6, -6.2, -83.6); x.closePath(); x.fill(); x.strokeStyle = 'rgba(60,50,40,0.6)'; x.lineWidth = 0.6; x.beginPath(); x.moveTo(-1.8, -80.2); x.lineTo(1.8, -80.2); x.stroke();
    x.beginPath(); x.moveTo(-6.6, -85); x.quadraticCurveTo(-8, -91.6, -4.4, -92.4); x.quadraticCurveTo(-5.6, -88.6, -5.6, -85); x.closePath(); x.fill(); x.beginPath(); x.moveTo(6.6, -85); x.quadraticCurveTo(8, -91.6, 4.4, -92.4); x.quadraticCurveTo(5.6, -88.6, 5.6, -85); x.closePath(); x.fill();
  }
  // kvällsljuset: varmt från solen till höger, svalt i skuggan till vänster
  x.globalCompositeOperation = 'source-atop'; var g = x.createLinearGradient(26, 0, -26, 0); g.addColorStop(0, 'rgba(255,170,96,0.3)'); g.addColorStop(0.4, 'rgba(120,80,60,0.06)'); g.addColorStop(1, 'rgba(18,20,40,0.5)'); x.fillStyle = g; x.fillRect(-40, -110, 80, 116);
  var n = x.createLinearGradient(0, -110, 0, 4); n.addColorStop(0.6, 'rgba(10,10,20,0)'); n.addColorStop(1, 'rgba(10,10,20,0.32)'); x.fillStyle = n; x.fillRect(-40, -110, 80, 116); x.globalCompositeOperation = 'source-over';
}
function gestalt(M, c, x, y, h, farg, typ, lyst, t) {
  var f = forrad(M, 'gestalt', matt(M)), id = typ + farg + Math.round(h), k = h / 100;
  if (!f[id]) { var kp = k * M.dpr, cv = U.duk(64 * kp, 112 * kp), g = cv.getContext('2d'); g.scale(kp, kp); g.translate(32, 106); g.lineJoin = 'round'; g.lineCap = 'round'; malaGestalt(g, typ, farg); f[id] = cv; }
  if (lyst) U.glod(c, x, y - h * 0.5, h * 0.7, '255,214,140', 0.3);
  c.fillStyle = 'rgba(8,8,14,0.34)'; c.beginPath(); c.ellipse(x - h * 0.2, y + h * 0.012, h * 0.36, h * 0.04, 0, 0, TAU); c.fill();
  c.drawImage(f[id], x - 32 * k, y - 106 * k, 64 * k, 112 * k);
  if (lyst) { c.strokeStyle = 'rgba(240,212,138,0.85)'; c.lineWidth = 2; c.beginPath(); c.ellipse(x, y - h * 0.45, h * 0.36, h * 0.62, 0, 0, TAU); c.stroke(); }
}

// ── lägret i skymningen ──
function talt(c, tx, ty, b, h, a) {
  c.globalAlpha = a; c.beginPath(); c.moveTo(tx - b, ty); c.lineTo(tx - b * 0.1, ty - h); c.lineTo(tx + b * 0.34, ty); c.closePath(); fyll(c, '#8d8076');
  c.beginPath(); c.moveTo(tx - b * 0.1, ty - h); c.lineTo(tx + b, ty); c.lineTo(tx + b * 0.34, ty); c.closePath(); fyll(c, '#e9c9a0');
  c.strokeStyle = 'rgba(30,22,16,0.7)'; c.lineWidth = Math.max(0.6, b * 0.035); c.beginPath(); c.moveTo(tx - b, ty); c.lineTo(tx - b * 0.1, ty - h); c.lineTo(tx + b, ty); c.moveTo(tx - b * 0.1, ty - h); c.lineTo(tx + b * 0.34, ty); c.moveTo(tx - b * 0.1, ty - h); c.lineTo(tx - b * 0.1, ty - h - b * 0.14); c.stroke();
  c.fillStyle = 'rgba(30,22,16,0.75)'; c.beginPath(); c.moveTo(tx - b * 0.36, ty); c.lineTo(tx - b * 0.26, ty - h * 0.5); c.lineTo(tx - b * 0.16, ty); c.closePath(); c.fill(); c.globalAlpha = 1;
}
function palm(c, x, y, k) {
  c.strokeStyle = '#2a2530'; c.lineWidth = 2.6 * k; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 5 * k, y - 20 * k, x + 2 * k, y - 38 * k); c.stroke();
  c.lineWidth = 1.5 * k; for (var i = 0; i < 7; i++) { var a = -2.9 + i * 0.46; c.beginPath(); c.moveTo(x + 2 * k, y - 38 * k); c.quadraticCurveTo(x + 2 * k + Math.cos(a) * 12 * k, y - 38 * k + Math.sin(a) * 12 * k - 5 * k, x + 2 * k + Math.cos(a) * 20 * k, y - 38 * k + Math.sin(a) * 10 * k + 5 * k); c.stroke(); }
}
var ELDAR = [0.19, 0.5, 0.79];
function malaLager(c, M, hz, s) {
  var B = M.B, H = M.H, i, r = U.rng(5);
  var g = c.createLinearGradient(0, 0, 0, hz); g.addColorStop(0, '#222a44'); g.addColorStop(0.45, '#5a5270'); g.addColorStop(0.8, '#c9836a'); g.addColorStop(1, '#f3b26e'); c.fillStyle = g; c.fillRect(0, 0, B, hz + 1);
  U.glod(c, B * 0.8, hz, 220 * s, '255,196,128', 0.5); c.fillStyle = '#ffe2a6'; c.beginPath(); c.arc(B * 0.8, hz + 4 * s, 24 * s, 0, TAU); c.fill();
  for (i = 0; i < 9; i++) { var mx = (0.04 + (i * 0.37 % 1) * 0.95) * B, my = hz * (0.3 + (i * 0.23 % 1) * 0.5); moln(c, mx, my + 3 * s, (70 + i * 12) * s, (7 + (i % 3) * 2) * s, 0.5, '80,70,104'); moln(c, mx + 10 * s, my + 7 * s, (60 + i * 10) * s, (4 + (i % 2) * 2) * s, 0.7, '255,160,110'); }
  c.fillStyle = '#4c4258'; c.beginPath(); c.moveTo(0, hz + 1); for (i = 0; i <= 50; i++) c.lineTo(B * i / 50, hz - (7 + 5 * Math.sin(i * 0.5) + 3 * Math.sin(i * 1.7 + 1)) * s); c.lineTo(B, hz + 1); c.closePath(); c.fill();
  c.fillStyle = '#2e2832'; c.beginPath(); c.moveTo(0, hz + 1); for (i = 0; i <= 90; i++) c.lineTo(B * i / 90, hz - (2 + 2.4 * Math.abs(Math.sin(i * 1.3)) + r() * 2.4) * s); c.lineTo(B, hz + 1); c.closePath(); c.fill();
  palm(c, B * 0.115, hz + 2 * s, s * 1.1); palm(c, B * 0.43, hz + 1 * s, s * 0.8); palm(c, B * 0.585, hz + 2 * s, s * 1); palm(c, B * 0.955, hz + 2 * s, s * 1.2);
  var m = c.createLinearGradient(0, hz, 0, H); m.addColorStop(0, '#6a5a3c'); m.addColorStop(0.12, '#4c482e'); m.addColorStop(0.45, '#2e2e1e'); m.addColorStop(1, '#10100a'); c.fillStyle = m; c.fillRect(0, hz, B, H - hz);
  // solens strimma över fältet
  var sl = c.createRadialGradient(B * 0.8, hz, 0, B * 0.8, hz, 260 * s); sl.addColorStop(0, 'rgba(255,186,110,0.34)'); sl.addColorStop(1, 'rgba(255,186,110,0)'); c.save(); c.beginPath(); c.rect(0, hz, B, H - hz); c.clip(); c.translate(0, hz); c.scale(1, 0.4); c.translate(0, -hz); c.fillStyle = sl; c.beginPath(); c.arc(B * 0.8, hz, 260 * s, 0, TAU); c.fill(); c.restore();
  // tältraderna: en liten långt bort, och de sju närmare
  for (i = 0; i < 16; i++) talt(c, B * (0.01 + i * 0.066) + r() * 8 * s, hz + 1.5 * s, 8 * s, 8 * s, 0.6);
  for (i = 0; i < 7; i++) talt(c, B * (0.04 + i * 0.15), hz + 6 * s, 20 * s, 22 * s, 0.95);
  // gevärspyramider, en flaggstång och eldstäderna
  [0.11, 0.265, 0.57, 0.875].forEach(function (p) { var px = B * p, py = hz + 9 * s; c.strokeStyle = '#1e1a18'; c.lineWidth = Math.max(0.7, s); c.beginPath(); c.moveTo(px - 4 * s, py); c.lineTo(px + 1 * s, py - 13 * s); c.moveTo(px + 4 * s, py); c.lineTo(px - 1 * s, py - 13 * s); c.moveTo(px, py + 1.4 * s); c.lineTo(px, py - 13 * s); c.stroke(); });
  c.strokeStyle = '#1e1a18'; c.lineWidth = Math.max(0.8, 1.2 * s); c.beginPath(); c.moveTo(B * 0.345, hz + 8 * s); c.lineTo(B * 0.345, hz - 40 * s); c.stroke(); c.beginPath(); c.moveTo(B * 0.345, hz - 40 * s); c.quadraticCurveTo(B * 0.345 + 7 * s, hz - 37 * s, B * 0.345 + 5 * s, hz - 28 * s); c.lineTo(B * 0.345, hz - 30 * s); c.closePath(); fyll(c, '#3f5a3a');
  ELDAR.forEach(function (p) { var ex = B * p, ey = hz + 13 * s; c.strokeStyle = '#1a120c'; c.lineWidth = Math.max(1, 1.6 * s); c.beginPath(); c.moveTo(ex - 5 * s, ey); c.lineTo(ex + 4 * s, ey - 2 * s); c.moveTo(ex + 5 * s, ey); c.lineTo(ex - 4 * s, ey - 2 * s); c.stroke(); });
  // gräs och trampad mark
  for (i = 0; i < 260; i++) { var dj = Math.pow(r(), 1.4), y = hz + 12 * s + dj * (H - hz - 12 * s), x = r() * B, h = (2 + 8 * dj) * s; c.strokeStyle = r() < 0.5 ? 'rgba(20,20,10,0.4)' : 'rgba(150,130,80,' + (0.14 + 0.1 * dj) + ')'; c.lineWidth = Math.max(0.5, (0.5 + dj) * s * 0.7); c.beginPath(); c.moveTo(x, y); c.lineTo(x + (r() - 0.3) * h * 0.5, y - h); c.stroke(); }
}
function eldar(c, M, hz, s, t) {
  ELDAR.forEach(function (p, i) { var ex = M.B * p, ey = hz + 11 * s, fl = 0.8 + 0.2 * Math.sin(t * 9 + i * 2) * Math.sin(t * 5.3 + i); U.glod(c, ex, ey - 2 * s, 30 * s * fl, '255,160,70', 0.5);
    c.fillStyle = '#ffb04a'; c.beginPath(); c.moveTo(ex - 3 * s, ey); c.quadraticCurveTo(ex - 4 * s, ey - 5 * s * fl, ex + Math.sin(t * 7 + i) * 1.2 * s, ey - 10 * s * fl); c.quadraticCurveTo(ex + 4 * s, ey - 5 * s * fl, ex + 3 * s, ey); c.closePath(); c.fill();
    c.fillStyle = '#ffe9a8'; c.beginPath(); c.ellipse(ex, ey - 2.4 * s, 1.4 * s, 2.6 * s * fl, 0, 0, TAU); c.fill();
    for (var q = 0; q < 4; q++) { var a = ((t * 0.16 + q * 0.25 + i * 0.1) % 1); moln(c, ex + (a * 16 + Math.sin(a * 5 + i) * 3) * s, ey - (12 + a * 60) * s, (5 + a * 14) * s, (5 + a * 10) * s, 0.2 * (1 - a), '70,64,80'); } });
}
// ── platserna ──
function malaBack(c, M, hz, s) {
  var B = M.B, i, r = U.rng(11);
  // tvättlinan på andra sidan vattnet
  var x0 = B * 0.36, x1 = B * 0.64, ly = hz + 18 * s; c.strokeStyle = '#2a2018'; c.lineWidth = Math.max(1, 1.6 * s); c.beginPath(); c.moveTo(x0, hz + 46 * s); c.lineTo(x0, ly - 4 * s); c.moveTo(x1, hz + 50 * s); c.lineTo(x1, ly - 2 * s); c.stroke();
  c.strokeStyle = '#3a3026'; c.lineWidth = Math.max(0.6, 0.8 * s); c.beginPath(); c.moveTo(x0, ly); c.quadraticCurveTo((x0 + x1) / 2, ly + 9 * s, x1, ly + 2 * s); c.stroke();
  for (i = 0; i < 7; i++) { var p = (i + 0.6) / 7.6, lx = U.lerp(x0, x1, p), yy = ly + (1 - Math.pow(2 * p - 1, 2)) * 4.6 * s + p * 2 * s, w = (6 + (i % 3) * 2) * s, h = (12 + (i % 2) * 5) * s;
    c.beginPath(); c.moveTo(lx - w / 2, yy); c.lineTo(lx + w / 2, yy + 0.4 * s); c.lineTo(lx + w / 2 + (i % 2 ? 1.6 : -1) * s, yy + h); c.lineTo(lx - w / 2 + (i % 2 ? 1 : -1.6) * s, yy + h - 1 * s); c.closePath(); fyll(c, i % 3 === 1 ? '#d9cdb4' : '#efe6d4'); drag(c, 'rgba(40,30,24,0.6)', Math.max(0.6, 0.7 * s));
    if (i % 3 !== 1) { c.beginPath(); c.moveTo(lx - w / 2, yy + 2 * s); c.lineTo(lx - w / 2 - 3.4 * s, yy + 6 * s); c.lineTo(lx - w / 2, yy + 7 * s); c.moveTo(lx + w / 2, yy + 2 * s); c.lineTo(lx + w / 2 + 3.4 * s, yy + 6 * s); c.lineTo(lx + w / 2, yy + 7 * s); c.closePath(); fyll(c, '#e6dcc8'); } }
  // bäcken speglar kvällshimlen
  c.beginPath(); c.moveTo(0, hz + 70 * s); c.quadraticCurveTo(B * 0.5, hz + 40 * s, B, hz + 80 * s); c.lineTo(B, hz + 108 * s); c.quadraticCurveTo(B * 0.5, hz + 70 * s, 0, hz + 100 * s); c.closePath();
  var g = c.createLinearGradient(0, hz + 44 * s, 0, hz + 106 * s); g.addColorStop(0, '#c98f72'); g.addColorStop(0.3, '#6d7f92'); g.addColorStop(1, '#2c4a5a'); fyll(c, g); drag(c, 'rgba(24,22,14,0.8)', Math.max(1, 1.6 * s));
  c.save(); c.clip(); c.strokeStyle = 'rgba(255,214,170,0.4)'; c.lineWidth = Math.max(0.6, 0.9 * s); for (i = 0; i < 44; i++) { var wx = r() * B, wy = hz + 46 * s + r() * 58 * s, wl = (8 + r() * 26) * s; c.beginPath(); c.moveTo(wx, wy); c.lineTo(wx + wl, wy + (wx / B - 0.5) * 3 * s); c.stroke(); } c.restore();
  // stenar att tvätta på, och vass
  [[0.22, 86, 9], [0.27, 92, 6], [0.5, 66, 8], [0.56, 70, 5], [0.78, 82, 9], [0.84, 88, 6]].forEach(function (q) { c.beginPath(); c.ellipse(B * q[0], hz + q[1] * s, q[2] * s, q[2] * 0.5 * s, 0, 0, TAU); fyll(c, '#6a665e'); drag(c, 'rgba(20,18,14,0.8)', Math.max(0.6, 0.8 * s)); c.strokeStyle = 'rgba(230,214,190,0.4)'; c.lineWidth = Math.max(0.5, 0.7 * s); c.beginPath(); c.ellipse(B * q[0], hz + (q[1] - 0.6) * s, q[2] * 0.8 * s, q[2] * 0.36 * s, 0, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); });
  c.lineCap = 'round'; for (i = 0; i < 46; i++) { var vx = r() * B, t2 = vx / B, vy = hz + (1 - t2) * (1 - t2) * 100 * s + 2 * t2 * (1 - t2) * 70 * s + t2 * t2 * 108 * s + 2 * s, vh = (8 + r() * 12) * s; c.strokeStyle = r() < 0.5 ? '#3a4a22' : '#56602c'; c.lineWidth = Math.max(0.7, s); c.beginPath(); c.moveTo(vx, vy); c.quadraticCurveTo(vx + (r() - 0.5) * 5 * s, vy - vh * 0.6, vx + (r() - 0.5) * 9 * s, vy - vh); c.stroke(); }
}
function malaTalt(c, M, hz, s) {
  var B = M.B, ax = B * 0.5, ay = hz - 50 * s, ey = hz + 16 * s, by = hz + 60 * s, x0 = B * 0.1, x1 = B * 0.9, i;
  // linorna
  c.strokeStyle = 'rgba(30,24,18,0.7)'; c.lineWidth = Math.max(0.7, s); for (i = 0; i < 4; i++) { c.beginPath(); c.moveTo(U.lerp(x0, ax, 0.14 + i * 0.1), U.lerp(by, ay, 0.4)); c.lineTo(x0 - (8 - i * 10) * s, by + 8 * s); c.moveTo(U.lerp(x1, ax, 0.14 + i * 0.1), U.lerp(by, ay, 0.4)); c.lineTo(x1 + (8 - i * 10) * s, by + 8 * s); c.stroke(); }
  // duken: skugga åt vänster, kvällssol åt höger
  c.beginPath(); c.moveTo(x0, by); c.quadraticCurveTo(U.lerp(x0, ax, 0.5), U.lerp(by, ay, 0.56), ax, ay); c.lineTo(ax, by); c.closePath(); fyll(c, '#a59a86');
  c.beginPath(); c.moveTo(x1, by); c.quadraticCurveTo(U.lerp(x1, ax, 0.5), U.lerp(by, ay, 0.56), ax, ay); c.lineTo(ax, by); c.closePath(); var g = c.createLinearGradient(ax, 0, x1, 0); g.addColorStop(0, '#d8c8a6'); g.addColorStop(1, '#f0cf9e'); fyll(c, g);
  c.strokeStyle = 'rgba(60,48,36,0.35)'; c.lineWidth = Math.max(0.6, 0.8 * s); for (i = 1; i < 8; i++) { var p = i / 8; c.beginPath(); c.moveTo(ax, ay); c.quadraticCurveTo(U.lerp(ax, x0, p * 0.6), U.lerp(ay, by, 0.5), U.lerp(ax, x0, p), by); c.moveTo(ax, ay); c.quadraticCurveTo(U.lerp(ax, x1, p * 0.6), U.lerp(ay, by, 0.5), U.lerp(ax, x1, p), by); c.stroke(); }
  c.beginPath(); c.moveTo(x0, by); c.quadraticCurveTo(U.lerp(x0, ax, 0.5), U.lerp(by, ay, 0.56), ax, ay); c.quadraticCurveTo(U.lerp(x1, ax, 0.5), U.lerp(by, ay, 0.56), x1, by); c.closePath(); drag(c, KONTUR, Math.max(1, 1.5 * s));
  c.strokeStyle = KONTUR; c.lineWidth = Math.max(1, 1.6 * s); c.beginPath(); c.moveTo(ax, ay + 2 * s); c.lineTo(ax, ay - 12 * s); c.stroke();
  // öppningen: lyktsken därinne och britsar i motljus
  var ob = 44 * s, ot = hz - 2 * s; c.beginPath(); c.moveTo(ax - ob, by); c.quadraticCurveTo(ax - ob * 0.5, ot + 8 * s, ax, ot); c.quadraticCurveTo(ax + ob * 0.5, ot + 8 * s, ax + ob, by); c.closePath(); var ig = c.createRadialGradient(ax, hz + 30 * s, 0, ax, hz + 30 * s, 60 * s); ig.addColorStop(0, '#ffcf86'); ig.addColorStop(0.6, '#a86a34'); ig.addColorStop(1, '#3a2414'); fyll(c, ig); drag(c, KONTUR, Math.max(1, 1.3 * s));
  c.save(); c.clip(); c.fillStyle = 'rgba(24,16,10,0.85)'; [-26, -4, 18].forEach(function (d, j) { var bx = ax + d * s, yy = hz + (44 + j * 5) * s; c.fillRect(bx - 12 * s, yy, 24 * s, 2.4 * s); c.fillRect(bx - 11 * s, yy, 1.6 * s, 8 * s); c.fillRect(bx + 9.4 * s, yy, 1.6 * s, 8 * s); c.beginPath(); c.ellipse(bx, yy - 1.6 * s, 10 * s, 2.6 * s, 0, Math.PI, TAU); c.fill(); });
  c.fillStyle = '#ffe6a8'; c.beginPath(); c.arc(ax, hz + 22 * s, 2.6 * s, 0, TAU); c.fill(); c.restore();
  c.beginPath(); c.moveTo(ax - ob, by); c.quadraticCurveTo(ax - ob * 0.5, ot + 8 * s, ax, ot); c.lineTo(ax - ob * 0.6, by); c.closePath(); fyll(c, '#958a78'); drag(c, KONTUR, Math.max(0.8, s)); c.beginPath(); c.moveTo(ax + ob, by); c.quadraticCurveTo(ax + ob * 0.5, ot + 8 * s, ax, ot); c.lineTo(ax + ob * 0.6, by); c.closePath(); fyll(c, '#e4cfa6'); drag(c, KONTUR, Math.max(0.8, s));
  // korset över öppningen
  c.fillStyle = '#a03a30'; c.fillRect(ax - 4 * s, hz - 30 * s, 8 * s, 22 * s); c.fillRect(ax - 11 * s, hz - 23 * s, 22 * s, 8 * s);
  // en bår mot duken, en tunna och en hink
  c.strokeStyle = '#3a2a1c'; c.lineWidth = Math.max(1, 1.6 * s); c.beginPath(); c.moveTo(B * 0.18, by + 2 * s); c.lineTo(B * 0.2, by - 46 * s); c.moveTo(B * 0.2, by + 2 * s); c.lineTo(B * 0.22, by - 46 * s); c.stroke(); c.beginPath(); c.moveTo(B * 0.184, by - 6 * s); c.lineTo(B * 0.202, by - 40 * s); c.lineTo(B * 0.218, by - 40 * s); c.lineTo(B * 0.202, by - 6 * s); c.closePath(); fyll(c, '#b9ad94'); drag(c, KONTUR, Math.max(0.7, 0.9 * s));
  c.beginPath(); c.moveTo(B * 0.8 - 9 * s, by + 2 * s); c.quadraticCurveTo(B * 0.8 - 12 * s, by - 12 * s, B * 0.8 - 9 * s, by - 24 * s); c.lineTo(B * 0.8 + 9 * s, by - 24 * s); c.quadraticCurveTo(B * 0.8 + 12 * s, by - 12 * s, B * 0.8 + 9 * s, by + 2 * s); c.closePath(); fyll(c, '#5a422a'); drag(c, KONTUR, Math.max(0.8, s)); c.strokeStyle = '#2a2a26'; c.lineWidth = Math.max(0.8, 1.2 * s); c.beginPath(); c.moveTo(B * 0.8 - 11 * s, by - 5 * s); c.lineTo(B * 0.8 + 11 * s, by - 5 * s); c.moveTo(B * 0.8 - 11 * s, by - 18 * s); c.lineTo(B * 0.8 + 11 * s, by - 18 * s); c.stroke();
}
function malaHus(c, M, hz, s) {
  var B = M.B, x0 = B * 0.14, bw = B * 0.72, y0 = hz - 44 * s, vh = 104 * s, i, r = U.rng(31);
  // väggen: vitkalkad lera, varm i kvällsljuset
  var g = c.createLinearGradient(x0, 0, x0 + bw, 0); g.addColorStop(0, '#a89a80'); g.addColorStop(0.5, '#cdbb92'); g.addColorStop(1, '#e6c89a'); c.fillStyle = g; c.fillRect(x0, y0, bw, vh); c.strokeStyle = KONTUR; c.lineWidth = Math.max(1, 1.5 * s); c.strokeRect(x0, y0, bw, vh);
  c.fillStyle = 'rgba(70,56,40,0.55)'; c.fillRect(x0, y0 + vh - 12 * s, bw, 12 * s); c.fillStyle = 'rgba(30,22,16,0.3)'; c.fillRect(x0, y0, bw, 9 * s);
  c.strokeStyle = 'rgba(70,56,40,0.4)'; c.lineWidth = Math.max(0.5, 0.7 * s); for (i = 0; i < 14; i++) { var cx = x0 + r() * bw, cy = y0 + 12 * s + r() * (vh - 30 * s); c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + (r() - 0.5) * 8 * s, cy + (4 + r() * 8) * s); c.lineTo(cx + (r() - 0.5) * 12 * s, cy + (10 + r() * 10) * s); c.stroke(); }
  // taket av tegel
  c.beginPath(); c.moveTo(B * 0.1, y0); c.lineTo(B * 0.5, hz - 84 * s); c.lineTo(B * 0.9, y0); c.closePath(); var tg = c.createLinearGradient(B * 0.1, 0, B * 0.9, 0); tg.addColorStop(0, '#5e2e24'); tg.addColorStop(0.5, '#8a4230'); tg.addColorStop(1, '#b0583a'); fyll(c, tg); drag(c, KONTUR, Math.max(1, 1.5 * s));
  c.save(); c.clip(); c.strokeStyle = 'rgba(30,14,10,0.45)'; c.lineWidth = Math.max(0.6, 0.9 * s); for (i = 1; i < 7; i++) { var ty = U.lerp(hz - 84 * s, y0, i / 7); c.beginPath(); c.moveTo(B * 0.1, ty); c.lineTo(B * 0.9, ty); c.stroke(); } for (i = 0; i < 70; i++) { var tx = B * 0.1 + i * B * 0.8 / 70; c.beginPath(); c.moveTo(tx, y0); c.lineTo(tx + (B * 0.5 - tx) * 0.12, hz - 84 * s); c.stroke(); } c.restore();
  c.fillStyle = '#7a6a56'; c.fillRect(B * 0.72, hz - 82 * s, 12 * s, 26 * s); c.strokeStyle = KONTUR; c.lineWidth = Math.max(0.8, s); c.strokeRect(B * 0.72, hz - 82 * s, 12 * s, 26 * s);
  // fönstren lyser, med luckorna uppslagna
  [0.26, 0.68].forEach(function (p) { var fx = B * p, fy = hz - 14 * s, fw = 22 * s, fh = 26 * s; U.glod(c, fx + fw / 2, fy + fh / 2, 60 * s, '255,200,120', 0.35);
    c.fillStyle = '#5a3a22'; c.fillRect(fx - 9 * s, fy, 8 * s, fh); c.fillRect(fx + fw + 1 * s, fy, 8 * s, fh); c.strokeStyle = KONTUR; c.lineWidth = Math.max(0.7, 0.9 * s); c.strokeRect(fx - 9 * s, fy, 8 * s, fh); c.strokeRect(fx + fw + 1 * s, fy, 8 * s, fh);
    var wg = c.createLinearGradient(0, fy, 0, fy + fh); wg.addColorStop(0, '#ffe2a0'); wg.addColorStop(1, '#f0a850'); c.fillStyle = wg; c.fillRect(fx, fy, fw, fh); c.strokeStyle = '#3a2414'; c.lineWidth = Math.max(1, 1.6 * s); c.strokeRect(fx, fy, fw, fh); c.lineWidth = Math.max(0.7, s); c.beginPath(); c.moveTo(fx + fw / 2, fy); c.lineTo(fx + fw / 2, fy + fh); c.moveTo(fx, fy + fh * 0.45); c.lineTo(fx + fw, fy + fh * 0.45); c.stroke();
    c.fillStyle = '#4a3020'; c.fillRect(fx - 3 * s, fy + fh, fw + 6 * s, 3 * s); });
  // dörren, trappsteget och lyktan bredvid
  var dx = B * 0.5 - 14 * s, dy = hz + 10 * s; c.fillStyle = '#3a2416'; c.fillRect(dx, dy, 28 * s, 50 * s); c.strokeStyle = KONTUR; c.lineWidth = Math.max(1, 1.5 * s); c.strokeRect(dx, dy, 28 * s, 50 * s); c.lineWidth = Math.max(0.7, s); c.beginPath(); c.moveTo(dx + 14 * s, dy); c.lineTo(dx + 14 * s, dy + 50 * s); c.stroke(); c.strokeStyle = 'rgba(120,84,50,0.6)'; c.strokeRect(dx + 3 * s, dy + 5 * s, 8 * s, 16 * s); c.strokeRect(dx + 17 * s, dy + 5 * s, 8 * s, 16 * s); c.strokeRect(dx + 3 * s, dy + 26 * s, 8 * s, 18 * s); c.strokeRect(dx + 17 * s, dy + 26 * s, 8 * s, 18 * s);
  c.fillStyle = '#c9a44e'; c.beginPath(); c.arc(dx + 12 * s, dy + 26 * s, 1.3 * s, 0, TAU); c.arc(dx + 16 * s, dy + 26 * s, 1.3 * s, 0, TAU); c.fill();
  c.fillStyle = '#8a8070'; c.fillRect(dx - 8 * s, dy + 50 * s, 44 * s, 5 * s); c.strokeStyle = KONTUR; c.lineWidth = Math.max(0.8, s); c.strokeRect(dx - 8 * s, dy + 50 * s, 44 * s, 5 * s);
  U.glod(c, dx + 40 * s, dy + 6 * s, 30 * s, '255,200,120', 0.5); c.fillStyle = '#1a140e'; c.fillRect(dx + 37 * s, dy - 2 * s, 6 * s, 2 * s); c.fillStyle = '#ffe2a0'; c.fillRect(dx + 37.6 * s, dy, 4.8 * s, 9 * s); c.strokeStyle = '#1a140e'; c.lineWidth = Math.max(0.7, s); c.strokeRect(dx + 37.6 * s, dy, 4.8 * s, 9 * s);
  // ljuset från fönstren faller ut över marken
  [0.26, 0.68].forEach(function (p) { var fx = B * p, yy = y0 + vh; var lg = c.createLinearGradient(0, yy, 0, yy + 50 * s); lg.addColorStop(0, 'rgba(255,196,110,0.3)'); lg.addColorStop(1, 'rgba(255,196,110,0)'); c.fillStyle = lg; c.beginPath(); c.moveTo(fx, yy); c.lineTo(fx + 22 * s, yy); c.lineTo(fx + 46 * s, yy + 50 * s); c.lineTo(fx - 24 * s, yy + 50 * s); c.closePath(); c.fill(); });
}
function malaVag(c, M, hz, s) {
  var B = M.B, y = hz + 112 * s, g = c.createLinearGradient(0, y - 12 * s, 0, y + 14 * s); g.addColorStop(0, 'rgba(150,128,90,0)'); g.addColorStop(0.5, 'rgba(150,128,90,0.4)'); g.addColorStop(1, 'rgba(150,128,90,0)'); c.fillStyle = g; c.fillRect(0, y - 12 * s, B, 26 * s);
  var r = U.rng(3); c.strokeStyle = 'rgba(30,26,16,0.4)'; c.lineWidth = Math.max(0.6, 0.8 * s); for (var i = 0; i < 30; i++) { var x = r() * B, yy = y - 6 * s + r() * 14 * s; c.beginPath(); c.moveTo(x, yy); c.lineTo(x + (6 + r() * 16) * s, yy + (r() - 0.5) * 2 * s); c.stroke(); }
}
function malaBord(c, M, hz, s) {
  var B = M.B, H = M.H, i, r = U.rng(8), x0 = B * 0.2, bw = B * 0.6, y0 = hz + 40 * s, bh = 90 * s;
  // rummet: mörk panel, och ett fönster mot kvällen
  var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1612'); g.addColorStop(0.5, '#2a2018'); g.addColorStop(1, '#0c0907'); c.fillStyle = g; c.fillRect(0, 0, B, H);
  c.strokeStyle = 'rgba(0,0,0,0.35)'; c.lineWidth = Math.max(1, 1.4 * s); for (i = 0; i < 16; i++) { c.beginPath(); c.moveTo(B * i / 15, 0); c.lineTo(B * i / 15, y0 + 20 * s); c.stroke(); }
  var fx = B * 0.07, fy = Math.max(70, hz - 70 * s), fw = 54 * s, fh = 76 * s, wg = c.createLinearGradient(0, fy, 0, fy + fh); wg.addColorStop(0, '#39405c'); wg.addColorStop(0.7, '#c9836a'); wg.addColorStop(1, '#f0b070'); c.fillStyle = wg; c.fillRect(fx, fy, fw, fh); c.strokeStyle = '#120d0a'; c.lineWidth = Math.max(1.5, 3 * s); c.strokeRect(fx, fy, fw, fh); c.lineWidth = Math.max(1, 1.6 * s); c.beginPath(); c.moveTo(fx + fw / 2, fy); c.lineTo(fx + fw / 2, fy + fh); c.moveTo(fx, fy + fh / 2); c.lineTo(fx + fw, fy + fh / 2); c.stroke();
  // bordet uppifrån
  c.fillStyle = 'rgba(0,0,0,0.5)'; c.fillRect(x0 + 6 * s, y0 + 8 * s, bw, bh); var tg = c.createLinearGradient(x0, y0, x0 + bw, y0 + bh); tg.addColorStop(0, '#5a3a1e'); tg.addColorStop(1, '#2e1c0e'); c.fillStyle = tg; c.fillRect(x0, y0, bw, bh); c.strokeStyle = '#120b06'; c.lineWidth = Math.max(1.2, 2 * s); c.strokeRect(x0, y0, bw, bh);
  c.save(); c.beginPath(); c.rect(x0, y0, bw, bh); c.clip(); c.strokeStyle = 'rgba(20,12,6,0.4)'; c.lineWidth = Math.max(0.5, 0.8 * s); for (i = 0; i < 24; i++) { var yy = y0 + r() * bh; c.beginPath(); c.moveTo(x0, yy); c.bezierCurveTo(x0 + bw * 0.3, yy + (r() - 0.5) * 8 * s, x0 + bw * 0.6, yy + (r() - 0.5) * 8 * s, x0 + bw, yy + (r() - 0.5) * 6 * s); c.stroke(); }
  // en karta, papper, bläckhorn och penna
  c.save(); c.translate(x0 + bw * 0.8, y0 + bh * 0.4); c.rotate(0.12); c.fillStyle = '#cdbf9a'; c.fillRect(-34 * s, -26 * s, 68 * s, 52 * s); c.strokeStyle = 'rgba(90,60,40,0.6)'; c.lineWidth = Math.max(0.6, 0.8 * s); c.beginPath(); c.moveTo(-28 * s, -10 * s); c.bezierCurveTo(-10 * s, -22 * s, 6 * s, 8 * s, 28 * s, -6 * s); c.moveTo(-24 * s, 12 * s); c.bezierCurveTo(-6 * s, 4 * s, 10 * s, 20 * s, 26 * s, 10 * s); c.stroke(); c.restore();
  c.save(); c.translate(x0 + bw * 0.17, y0 + bh * 0.66); c.rotate(-0.2); c.fillStyle = '#d9cdb0'; c.fillRect(-20 * s, -14 * s, 40 * s, 28 * s); c.fillStyle = '#e6dcc0'; c.fillRect(-17 * s, -17 * s, 40 * s, 28 * s); c.strokeStyle = 'rgba(40,30,24,0.45)'; c.lineWidth = Math.max(0.5, 0.6 * s); for (i = 0; i < 6; i++) { c.beginPath(); c.moveTo(-13 * s, (-12 + i * 4) * s); c.lineTo((14 + (i % 2) * 5) * s, (-12 + i * 4) * s); c.stroke(); } c.restore();
  c.fillStyle = '#16100c'; c.beginPath(); c.arc(x0 + bw * 0.36, y0 + bh * 0.2, 6 * s, 0, TAU); c.fill(); c.strokeStyle = '#4a4a52'; c.lineWidth = Math.max(0.8, 1.2 * s); c.stroke(); c.strokeStyle = '#e6e0d0'; c.lineWidth = Math.max(1, 1.6 * s); c.beginPath(); c.moveTo(x0 + bw * 0.36 + 3 * s, y0 + bh * 0.2 - 3 * s); c.quadraticCurveTo(x0 + bw * 0.44, y0 + bh * 0.02, x0 + bw * 0.5, y0 + bh * 0.06); c.stroke();
  c.restore();
}

function rita(M, c, S) {
  var B = M.B, H = M.H, hz = H * 0.34, s = Math.max(0.75, Math.min(B / 520, H / 640)), i, led = S.led, L = led != null ? LED[led] : null, valt = led != null && S.val[led] != null, t = M.lugn ? 0 : M.t, fl = M.lugn ? 1 : 0.94 + 0.06 * Math.sin(M.t * 8) * Math.sin(M.t * 3.7);
  if (S.bild === 'bord') {
    c.drawImage(plats(M, 'bord', function (x) { malaBord(x, M, hz, s); }), 0, 0, B, H);
    // lampan, och brevet mitt på bordet
    var lx = B * 0.4, ly = hz + 50 * s; U.glod(c, lx, ly, 170 * s * fl, '255,206,130', 0.55);
    c.fillStyle = '#3a2a12'; c.beginPath(); c.arc(lx - 60 * s, ly + 6 * s, 9 * s, 0, TAU); c.fill(); c.strokeStyle = '#c9a44e'; c.lineWidth = Math.max(1, 1.5 * s); c.stroke(); c.fillStyle = '#fff0c0'; c.beginPath(); c.arc(lx - 60 * s, ly + 6 * s, 4 * s * fl, 0, TAU); c.fill(); U.glod(c, lx - 60 * s, ly + 6 * s, 40 * s * fl, '255,226,160', 0.7);
    c.save(); c.translate(B * 0.5, hz + 84 * s); c.rotate(-0.08); c.fillStyle = 'rgba(0,0,0,0.45)'; c.fillRect(-34 * s, -21 * s, 72 * s, 48 * s);
    c.fillStyle = '#e9dfc4'; c.fillRect(-36 * s, -24 * s, 72 * s, 48 * s); c.strokeStyle = 'rgba(60,44,30,0.7)'; c.lineWidth = Math.max(0.8, s); c.strokeRect(-36 * s, -24 * s, 72 * s, 48 * s);
    c.strokeStyle = 'rgba(120,100,70,0.5)'; c.beginPath(); c.moveTo(-36 * s, -24 * s); c.lineTo(0, 0); c.lineTo(36 * s, -24 * s); c.moveTo(-36 * s, 24 * s); c.lineTo(0, 0); c.lineTo(36 * s, 24 * s); c.stroke();
    c.fillStyle = '#8a2a22'; c.beginPath(); for (i = 0; i <= 12; i++) { var a = i / 12 * TAU, rr = (7 + (i % 2) * 1.1) * s; c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } c.closePath(); c.fill(); c.strokeStyle = 'rgba(40,8,6,0.8)'; c.lineWidth = Math.max(0.7, s); c.stroke(); c.strokeStyle = 'rgba(230,120,100,0.6)'; c.beginPath(); c.arc(0, 0, 3.6 * s, 0, TAU); c.stroke(); c.restore();
  } else {
    c.drawImage(duk(M, 'lager', function (x) { malaLager(x, M, hz, s); }), 0, 0, B, H);
    eldar(c, M, hz, s, t);
    if (L && !valt && S.bild !== 'vag') {
      c.drawImage(plats(M, L.bild, function (x) { (L.bild === 'back' ? malaBack : L.bild === 'talt' ? malaTalt : malaHus)(x, M, hz, s); }), 0, 0, B, H);
      var T = TYP[led], gy = hz + 118 * s, hh = 104 * s;
      gestalt(M, c, B * 0.3, gy, hh, T[2], T[0], S.tittar === 'a', t); gestalt(M, c, B * 0.7, gy, hh, T[3], T[1], S.tittar === 'b', t);
      c.font = Math.round(14 * s) + 'px Georgia, serif'; c.textAlign = 'center'; c.fillStyle = '#f0d48a'; c.shadowColor = '#000'; c.shadowBlur = 6; c.fillText(L.a.namn, B * 0.3, gy + 20 * s); c.fillText(L.b.namn, B * 0.7, gy + 20 * s); c.shadowBlur = 0;
      // hur mycket du har sett av var och en
      ['a', 'b'].forEach(function (k, j) { for (var q = 0; q < 3; q++) { c.fillStyle = q < S.sett[k] ? '#f0d48a' : 'rgba(240,212,138,0.22)'; c.beginPath(); c.arc(B * (j ? 0.7 : 0.3) + (q - 1) * 12 * s, gy + 34 * s, 3.4 * s, 0, 6.3); c.fill(); } });
    } else if (S.bild === 'post') {
      // den sista posten: en bom över vägen och en vakteld mellan dem
      var py = hz + 118 * s, ex = B * 0.52, ey = hz + 112 * s;
      c.strokeStyle = KONTUR; c.lineWidth = Math.max(2, 4.4 * s); c.lineCap = 'round'; c.beginPath(); c.moveTo(B * 0.72, py - 30 * s); c.lineTo(B * 0.98, py - 36 * s); c.moveTo(B * 0.74, py + 2 * s); c.lineTo(B * 0.74, py - 34 * s); c.moveTo(B * 0.95, py + 2 * s); c.lineTo(B * 0.95, py - 38 * s); c.stroke();
      c.strokeStyle = '#8a6a44'; c.lineWidth = Math.max(1.2, 2.6 * s); c.beginPath(); c.moveTo(B * 0.72, py - 30 * s); c.lineTo(B * 0.98, py - 36 * s); c.stroke(); c.strokeStyle = '#5a4630'; c.beginPath(); c.moveTo(B * 0.74, py + 2 * s); c.lineTo(B * 0.74, py - 34 * s); c.moveTo(B * 0.95, py + 2 * s); c.lineTo(B * 0.95, py - 38 * s); c.stroke();
      gestalt(M, c, B * 0.4, py, 104 * s, '#e8e2d2', 'gomez', false, t); gestalt(M, c, B * 0.64, py, 108 * s, '#7a2c24', 'sergeant', false, t);
      var ef = M.lugn ? 1 : 0.8 + 0.2 * Math.sin(M.t * 9) * Math.sin(M.t * 5.3); U.glod(c, ex, ey - 10 * s, 96 * s * ef, '255,170,80', 0.4);
      c.strokeStyle = '#1a120c'; c.lineWidth = Math.max(1.4, 3 * s); c.beginPath(); c.moveTo(ex - 13 * s, ey + 4 * s); c.lineTo(ex + 11 * s, ey - 1 * s); c.moveTo(ex + 13 * s, ey + 4 * s); c.lineTo(ex - 11 * s, ey - 1 * s); c.stroke();
      c.fillStyle = '#ff9a3a'; c.beginPath(); c.moveTo(ex - 8 * s, ey + 1 * s); c.quadraticCurveTo(ex - 11 * s, ey - 12 * s * ef, ex + Math.sin(t * 7) * 3 * s, ey - 28 * s * ef); c.quadraticCurveTo(ex + 11 * s, ey - 12 * s * ef, ex + 8 * s, ey + 1 * s); c.closePath(); c.fill();
      c.fillStyle = '#ffd98a'; c.beginPath(); c.moveTo(ex - 4 * s, ey); c.quadraticCurveTo(ex - 5 * s, ey - 7 * s, ex - Math.sin(t * 9) * 1.6 * s, ey - 16 * s * ef); c.quadraticCurveTo(ex + 5 * s, ey - 7 * s, ex + 4 * s, ey); c.closePath(); c.fill();
      for (i = 0; i < 4; i++) { var a2 = ((t * 0.2 + i * 0.25) % 1); moln(c, ex + (a2 * 20 + Math.sin(a2 * 5 + i) * 4) * s, ey - (30 + a2 * 90) * s, (8 + a2 * 22) * s, (8 + a2 * 16) * s, 0.22 * (1 - a2), '70,64,80'); }
    } else {
      // brevet bärs vidare, av den som fick det
      c.drawImage(plats(M, 'vag', function (x) { malaVag(x, M, hz, s); }), 0, 0, B, H);
      var vx = B * (0.2 + 0.6 * ((M.sg.tNod * 0.06) % 1)), vk = led != null && S.val[led] === 'b' ? 1 : 0, VT = led != null ? TYP[led] : null, gu = M.lugn ? 0 : Math.abs(Math.sin(M.sg.tNod * 5.4)) * 1.6 * s;
      gestalt(M, c, vx, hz + 110 * s - gu, 60 * s, VT ? VT[2 + vk] : '#3a3a34', VT ? VT[vk] : 'kvinna', false, t);
    }
  }
  // kedjan: fem händer, de som brevet har gått genom lyser
  var ky = Math.max(64, hz - 96 * s), n = (S.led == null ? 0 : S.led + 1) + (valt ? 1 : 0); if (S.bild === 'bord') n = 5;
  for (i = 0; i < 5; i++) { var kx = B * (0.18 + i * 0.16); if (i < 4) { c.strokeStyle = i < n - 1 ? '#f0d48a' : 'rgba(240,212,138,0.25)'; c.lineWidth = 2; c.beginPath(); c.moveTo(kx + 9 * s, ky); c.lineTo(kx + B * 0.16 - 9 * s, ky); c.stroke(); } if (i < n) U.glod(c, kx, ky, 16 * s, '255,214,140', 0.4); c.fillStyle = i < n ? '#f0d48a' : 'rgba(240,212,138,0.25)'; c.beginPath(); c.arc(kx, ky, 7 * s, 0, 6.3); c.fill(); if (i < n) { c.strokeStyle = 'rgba(120,80,30,0.7)'; c.lineWidth = Math.max(0.8, s); c.beginPath(); c.arc(kx, ky, 4 * s, 0, TAU); c.stroke(); } }
}

var SAGA = {
  id: 'brevet', titel: 'The letter to Caxias', start: 'gomez', noder: NODER,
  intro: ['A letter is to be smuggled through the allied camp to Marshal Caxias\'s table. It must change hands four times.', 'Capitana Gómez carries the first link. After that it is you who choose who can be trusted.'],
  hjalp: ['At each link there are two possible carriers. You have time to watch them three times in all, so you cannot see everything about both.', 'The first glance deceives. Look once more.', 'A wrong choice does not show at once.'],
  rad: function (S) { return S.led == null || S.val[S.led] != null ? '' : 'Link ' + (S.led + 2) + ' of 4 · you have time to look ' + S.blick + (S.blick === 1 ? ' more time' : ' more times'); },
  init: function (S, M) { S.val = {}; S.led = null; S.kvar = 0; S.sigill = Mo.harSak(M.krig, 'sigill'); S.bild = 'post'; S.tittT = 0; M.ljud.slinga('natt', 300, 0.5, 'lowpass'); M.ljud.styrka('natt', 0.04, 1); },
  steg: function () {},
  rita: function (M, c, S) { rita(M, c, S); }
};
Mo.spel.brevet = function (opt) { return Mo.scen(Mo.Saga(SAGA), opt); };
Mo.spel.brevet._led = LED;
})();
