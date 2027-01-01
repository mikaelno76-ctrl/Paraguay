/* Fälttåget – uppdraget Den skumma typen i hamnen (ft_typen.js).

   Don Nadie vet vilka i palatsvakten som tvivlar. Han vill ha betalt i yerba, och han ljuger om det
   mesta. Varje fråga kostar en säck som annars hade gått till soldaterna. Rojas sköter snacket.

   Så skiljer man lögn från sanning: en lögnare ljuger sällan om en sak i taget. I samma andetag som
   han nämner ett namn säger han något om kriget, och kriget var spelaren själv med om. Stämmer det
   han säger om kriget stämmer namnet också. Tre av sex namn är riktiga. */
(function () {
'use strict';
var FT = window.FT, Mo = FT.Mo, U = Mo.U;
function sg(g) { return g === 'seger' || g === 'lysande'; }

// Det han kan säga om kriget. vet = hur det faktiskt gick för spelaren; a sägs om det är sant, b om det inte är det.
function fakta(k) {
  var r = k.res || {}, f = k.flag || {}, v = k.val || {}, u = k.upp || {}, L = [];
  function lagg(vet, a, b) { if (vet != null) L.push({ vet: !!vet, a: a, b: b }); }
  var fritt = !Object.keys(r).length;                                   // fritt spel: han prövas mot historien som den gick
  lagg(fritt ? false : r.riachuelo ? sg(r.riachuelo) : null, 'I stood on the quay at Humaitá when the fleet came home from Riachuelo with Brazilian flags in tow.', 'I stood on the quay at Humaitá when what was left of the fleet came home from Riachuelo. Four steamers, I think it was.');
  lagg(fritt ? true : v.val_ns ? v.val_ns === 'norr' : null, 'I sold mules to the army when it went north towards Mato Grosso, the first year.', 'I sold mules to the army when it went south towards Paysandú, the first year.');
  lagg(fritt ? false : r.tuyuti ? sg(r.tuyuti) : null, 'After Tuyutí, when you had chased them back to the river, you could get anything for a bottle.', 'After Tuyutí, when half the army was left lying in the marsh, you could not sell a bottle to anyone.');
  lagg(fritt ? true : r.curupayty ? r.curupayty !== 'nederlag' : null, 'At Curupayty I stood behind the rampart selling water. They never got over it.', 'At Curupayty they came over the rampart before evening. I ran like everybody else.');
  lagg(fritt ? false : r.koleran ? !!f.vattnet : null, 'It was your doctor, the lady captain, who worked out that the cholera was in the water. The whole harbour knows that.', 'The cholera, yes. Nobody ever understood what it was. Bad air, the doctors said.');
  if (f.vattnet) lagg(!!f.bud, 'And then a man with a white flag rode over to the Brazilians and told them about the water. I saw him ride.', 'And about the water you kept quiet towards the Brazilians. Wise. Let them die, I say.');
  lagg(fritt ? false : r.humaita ? sg(r.humaita) : null, 'The chain at Humaitá held, the night the ironclads came. I heard them turn back.', 'The ironclads went past Humaitá as if the chain were a piece of string. I counted them.');
  lagg(fritt ? false : r.kanoterna ? sg(r.kanoterna) : null, 'The canoe people took a whole ironclad for you. She lies at your bank still.', 'The canoe people paddled out towards the ironclads, and none of them came back with anything.');
  if (r.samtal_mitre) lagg(!!f.kupp, 'Mitre was overthrown, of course, after your meeting in the palm grove. It was in a newspaper from Buenos Aires.', 'Mitre is still in his seat in Buenos Aires, as secure as before. It was in a newspaper.');
  if (u.krut && u.krut.utfall) lagg(u.krut.utfall !== 'misslyckat', 'It was your people who blew up the powder at Tuyutí. The blast was heard all the way here.', 'The powder store at Tuyutí? It stands there to this day, as far as I know.');
  if (u.pombero && u.pombero.utfall) lagg(u.pombero.utfall !== 'misslyckat', 'The patrol that lost its way in the Chaco forest came home again, all four. People are talking about it.', 'The patrol that lost its way in the Chaco forest came home barefoot and out of their wits. People are talking about it.');
  return L;
}
var POSTER = [
  { q: 'Who stands at the east gate at night?', sann: ['Sergeant Núñez', 'At the east gate stands Sergeant Núñez. His brother was shot for saying that the war was lost. Núñez says nothing, but he does not sleep either.'], falsk: ['Sergeant Vera', 'At the east gate stands Sergeant Vera. He hates the Marshal, everybody knows that. Ask anyone.'] },
  { q: 'Who has the keys to the stables?', sann: ['Corporal Franco', 'The stables are Corporal Franco\'s. He has three sons in the army, and the youngest is eleven. He has stopped polishing his buttons.'], falsk: ['Corporal Insfrán', 'The stables, that is Corporal Insfrán. A good friend of mine. He opens for anyone who mentions my name.'] },
  { q: 'Who guards the stairs to the Marshal\'s room?', sann: ['Lieutenant Aquino', 'On the stairs stands Lieutenant Aquino. He writes letters that he never sends. I have seen him burn them.'], falsk: ['Lieutenant Lezcano', 'On the stairs stands Lieutenant Lezcano. He has told me, straight out, that he is waiting for someone like you.'] },
  { q: 'Who counts the ammunition in the cellar?', sann: ['Ensign Duarte', 'In the cellar sits Ensign Duarte, counting. He counts correctly, and that is what torments him. He knows how little there is.'], falsk: ['Ensign Ortigoza', 'In the cellar sits Ensign Ortigoza. He will gladly sell a box or two. Just say that I sent you.'] },
  { q: 'Who carries the post to the telegraph?', sann: ['the orderly Giménez', 'The post is carried by an orderly called Giménez. He does not read the letters. But he has begun to walk slowly.'], falsk: ['the orderly Rolón', 'The post is carried by Rolón. He opens every letter and tells me everything. He will gladly tell you too.'] },
  { q: 'Who walks the night round in the garden?', sann: ['Sergeant Benegas', 'The garden is walked by Sergeant Benegas. He used to be a schoolteacher. He no longer salutes the portrait in the hall.'], falsk: ['Sergeant Cabañas', 'The garden is walked by Sergeant Cabañas. He has promised me to look the other way, any night you like.'] }
];

function fraga(S, i) {
  var p = S.poster[i], sann = p.arlig, f = p.fakta, krig = sann ? (f.vet ? f.a : f.b) : (f.vet ? f.b : f.a), namn = sann ? p.sann[1] : p.falsk[1];
  return p.krigForst ? ['– ' + krig + ' ' + namn] : ['– ' + namn + ' ' + krig];
}
var NODER = {
  kaj: {
    text: function (S) { return ['The harbour at Asunción, after midnight. He sits on a crate under the only lantern that is burning, with his hat pulled down, and he does not get up.',
      '– I know things, he says. I know which men in the palace guard have stopped believing. I lie about most things, but not about this. My price is yerba. One sack for each answer.',
      S.gratis ? 'Rojas sets down three sacks from Cuyo in front of him. Behind them stand the soldiers\' six. – These first, he says.' : 'Rojas has six sacks with him. It is what the company would have drunk this week.',
      'Rojas leans towards you and says in a low voice: a liar seldom lies about one thing at a time. Listen to what he says about the war. We were there.']; },
    val: [{ t: 'Start asking', till: 'meny' }]
  },
  meny: {
    text: function (S) { var n = S.fragade.length; return [n === 0 ? 'Don Nadie waits, with his hand on the nearest sack.' : 'Don Nadie pulls the sack towards him and waits for the next question. You have heard ' + n + (n === 1 ? ' name.' : ' names.')]; },
    val: function (S) {
      var v = S.poster.map(function (p, i) { return { t: p.q, liten: S.gratis > 0 ? 'Costs one of the sacks from Cuyo.' : 'Costs one sack of the soldiers\' yerba.', om: function () { return S.fragade.indexOf(i) < 0 && S.yerba + S.gratis > 0; }, gor: function (S, M) { S.nu = i; S.fragade.push(i); if (S.gratis > 0) S.gratis--; else S.yerba--; S.pratar = 1; M.ljud.brus(0.25, 500, 0.7, 0.12, 0, 'lowpass'); }, till: 'svar' }; });
      v.push({ t: 'I have heard enough', liten: 'Choose which names you take with you.', om: function () { return S.fragade.length > 0; }, gron: true, till: 'valj' });
      return v;
    }
  },
  svar: {
    text: function (S) { return fraga(S, S.nu).concat(S.pressad === S.nu ? [S.pressSvar] : []); },
    val: function (S) { return [
      { t: 'Let Rojas test him', liten: 'Rojas gets the war wrong on purpose and sees whether the character corrects him. Works only once.', om: function () { return S.pressad == null; },
        gor: function (S) { var p = S.poster[S.nu], f = p.fakta, fel = f.vet ? f.b : f.a; S.pressad = S.nu;
          S.pressSvar = p.arlig ? 'Rojas nods slowly and repeats what the character said about the war, but the other way round. Don Nadie snorts. – No, no, teniente. That was not how it was, and you know it. He looks almost hurt.' : 'Rojas nods slowly and repeats what the character said about the war, but the other way round. – Exactly, says Don Nadie quickly. That is exactly how it was. He does not even notice that he has changed his story.'; } },
      { t: 'Next question', till: 'meny' }]; }
  },
  valj: {
    text: function (S) { return ['Which names do you take with you to the movement? Three real names open the palace. A single false one, and somebody will be waiting for you at the gate.', S.valda.length ? 'You have chosen ' + S.valda.length + ' of at most three.' : 'Tap the names you trust.']; },
    val: function (S) {
      var v = S.fragade.map(function (i) { var p = S.poster[i], namn = (p.arlig ? p.sann : p.falsk)[0], vald = S.valda.indexOf(i) >= 0; return { t: (vald ? '✓ ' : '') + namn.charAt(0).toUpperCase() + namn.slice(1), liten: p.q, gron: vald, gor: function (S) { var k = S.valda.indexOf(i); if (k >= 0) S.valda.splice(k, 1); else if (S.valda.length < 3) S.valda.push(i); } }; });
      v.push({ t: 'Ask more', om: function () { return S.fragade.length < 6 && S.yerba + S.gratis > 0; }, till: 'meny' });
      v.push({ t: S.valda.length ? 'Leave with ' + (S.valda.length === 1 ? 'one name' : S.valda.length + ' names') : 'Leave without any name', till: 'slut' });
      return v;
    }
  },
  slut: {
    slut: function (S) {
      var ratt = S.valda.filter(function (i) { return S.poster[i].arlig; }).length, fel = S.valda.length - ratt, grad, rader, kvar = S.yerba;
      var yr = kvar === 6 ? 'The soldiers get their yerba, every single sack.' : kvar === 0 ? 'The company drinks hot water this week. Nobody complains aloud.' : 'The soldiers get ' + kvar + (kvar === 1 ? ' sack' : ' sacks') + ' of six.';
      if (fel) { grad = ratt >= 2 ? 'taktisk' : 'nederlag'; rader = [ratt >= 2 ? 'Two of the names are right. The third belongs to a man who reports to headquarters that same night, and Rojas has to run along the quay with a bullet through his coat sleeve.' : 'The names were inventions, or worse: informers. At the gate somebody is waiting, and the movement has to lie low for weeks.', yr]; }
      else if (ratt === 3) { grad = kvar >= 2 ? 'lysande' : 'seger'; rader = ['Half of what he said was invention. The other half is three names in the palace guard, and all three are right.', yr]; }
      else if (ratt === 2) { grad = 'taktisk'; rader = ['Two names, and both are right. It is a door ajar, no more, and you will have to find the third man yourselves. That takes time nobody has.', yr]; }
      else { grad = 'nederlag'; rader = ['You leave with too little. Don Nadie raises his hat and carries his yerba home.', yr]; }
      return { grad: grad, rubrik: 'The character in the harbour', rader: rader, data: { skadad: 'rojas', yerba: kvar, xp: S.pressad != null && ratt === 3 && !fel ? 1 : 0 } };
    }
  }
};

// ═════════ Bilden ═════════
// Härifrån målas allt. Samtalet, säckarna och namnen står ovanför och läses bara av.
var TAU = Math.PI * 2, KONTUR = '#07080c';
function fyll(c, f) { c.fillStyle = f; c.fill(); }
function drag(c, f, b) { c.strokeStyle = f; c.lineWidth = b; c.stroke(); }
// det som står stilla målas en gång per storlek
function forrad(M, namn, giltig) { var F = M._tf || (M._tf = {}); if (!F[namn] || F[namn].k !== giltig) F[namn] = { k: giltig, b: {} }; return F[namn].b; }
function matt(M) { return M.B + 'x' + M.H + '@' + M.dpr; }
function duk(M, namn, mala) { var b = forrad(M, 'duk', matt(M)); if (!b[namn]) { var cv = U.duk(M.B * M.dpr, M.H * M.dpr), x = cv.getContext('2d'); x.setTransform(M.dpr, 0, 0, M.dpr, 0, 0); mala(x); b[namn] = cv; } return b[namn]; }
// en figur målas en gång, i bildens skala, med ljuset från lyktan lagt över: (x0, y0, b, h) är rutan i figurens egna mått
function figur(M, namn, s, x0, y0, b, h, mala) {
  var f = forrad(M, 'fig', matt(M)); if (f[namn]) return f[namn];
  var k = s * M.dpr, cv = U.duk(b * k, h * k), x = cv.getContext('2d'); x.scale(k, k); x.translate(-x0, -y0); x.lineJoin = 'round'; x.lineCap = 'round'; mala(x);
  return (f[namn] = { cv: cv, x0: x0, y0: y0, b: b, h: h });
}
function stall(c, f, x, y, s) { c.drawImage(f.cv, x + f.x0 * s, y + f.y0 * s, f.b * s, f.h * s); }
// lyktans sken över en färdig figur: varmt på sidan mot lyktan, mörkt på den andra
function sken(x, fran, till, y0, y1) {
  x.globalCompositeOperation = 'source-atop';
  var g = x.createLinearGradient(fran, 0, till, 0); g.addColorStop(0, 'rgba(255,186,104,0.34)'); g.addColorStop(0.3, 'rgba(120,80,40,0.05)'); g.addColorStop(0.62, 'rgba(8,9,16,0.6)'); g.addColorStop(1, 'rgba(5,6,12,0.86)'); x.fillStyle = g; x.fillRect(-200, y0, 400, y1 - y0);
  var n = x.createLinearGradient(0, y0, 0, y1); n.addColorStop(0, 'rgba(0,0,0,0)'); n.addColorStop(0.65, 'rgba(0,0,0,0)'); n.addColorStop(1, 'rgba(4,5,10,0.4)'); x.fillStyle = n; x.fillRect(-200, y0, 400, y1 - y0);
  x.globalCompositeOperation = 'source-over';
}
var stampel = {};
function tuss(farg) {
  if (stampel[farg]) return stampel[farg];
  var d = U.duk(96, 96), x = d.getContext('2d'), g = x.createRadialGradient(48, 48, 2, 48, 48, 48);
  g.addColorStop(0, 'rgba(' + farg + ',0.9)'); g.addColorStop(0.4, 'rgba(' + farg + ',0.45)'); g.addColorStop(0.75, 'rgba(' + farg + ',0.12)'); g.addColorStop(1, 'rgba(' + farg + ',0)');
  x.fillStyle = g; x.fillRect(0, 0, 96, 96); return (stampel[farg] = d);
}
function dis(c, M, x, y, rx, ry, a, farg) {
  if (a <= 0.004) return; var b = forrad(M, 'dis', matt(M)), w = Math.max(2, Math.round(rx * 2 * M.dpr)), h = Math.max(2, Math.round(ry * 2 * M.dpr)), id = farg + ':' + w + 'x' + h;
  if (!b[id]) { var d = U.duk(w, h); d.getContext('2d').drawImage(tuss(farg), 0, 0, w, h); b[id] = d; }
  c.globalAlpha = Math.min(1, a); c.drawImage(b[id], x - rx, y - ry, w / M.dpr, h / M.dpr); c.globalAlpha = 1;
}

// ── natten, floden och fartygen ──
function malaNatt(c, M, ky, s) {
  var B = M.B, H = M.H, hy = ky - 52 * s, i, r = U.rng(7);
  var g = c.createLinearGradient(0, 0, 0, hy); g.addColorStop(0, '#050812'); g.addColorStop(0.5, '#0f1c33'); g.addColorStop(0.85, '#22364f'); g.addColorStop(1, '#324a63'); c.fillStyle = g; c.fillRect(0, 0, B, hy + 1);
  for (i = 0; i < 70; i++) { var sx = r() * B, sy = r() * hy * 0.8, a = (0.25 + r() * 0.6) * (1 - sy / hy); c.fillStyle = 'rgba(214,224,240,' + a + ')'; c.beginPath(); c.arc(sx, sy, (0.5 + r() * 0.8) * Math.max(0.8, s * 0.8), 0, TAU); c.fill(); }
  // månen bakom diset, långt till vänster
  var mx = B * 0.2, my = hy - 96 * s; U.glod(c, mx, my, 150 * s, '176,196,220', 0.3); U.glod(c, mx, my, 30 * s, '214,226,238', 0.5); c.fillStyle = 'rgba(226,234,242,0.85)'; c.beginPath(); c.arc(mx, my, 9 * s, 0, TAU); c.fill(); c.fillStyle = 'rgba(150,168,190,0.35)'; c.beginPath(); c.arc(mx - 2.4 * s, my - 1.6 * s, 2.2 * s, 0, TAU); c.arc(mx + 2.8 * s, my + 2.4 * s, 1.6 * s, 0, TAU); c.fill();
  // den andra stranden
  c.fillStyle = '#0c131e'; c.beginPath(); c.moveTo(0, hy + 1); for (i = 0; i <= 60; i++) c.lineTo(B * i / 60, hy - (3 + 2.5 * Math.sin(i * 0.9) + 2 * Math.sin(i * 2.3 + 1) + r() * 2) * s); c.lineTo(B, hy + 1); c.closePath(); c.fill();
  // floden
  var v = c.createLinearGradient(0, hy, 0, ky); v.addColorStop(0, '#2c4259'); v.addColorStop(0.35, '#182a40'); v.addColorStop(1, '#0a121e'); c.fillStyle = v; c.fillRect(0, hy, B, ky - hy);
  c.fillStyle = 'rgba(196,212,230,0.3)'; for (i = 0; i < 9; i++) { c.beginPath(); c.ellipse(mx + (r() - 0.5) * 30 * s, hy + (3 + i * 4.6) * s, (10 + i * 5 + r() * 10) * s, 0.8 * s, 0, 0, TAU); c.fill(); }
  for (i = 0; i < 3; i++) { c.save(); c.translate(B * (0.08 + i * 0.3), ky - 15 * s); c.scale(s, -0.22 * s); c.globalAlpha = 0.28; fartyg(c, i); c.restore(); }
  c.strokeStyle = 'rgba(120,146,172,0.13)'; c.lineWidth = Math.max(0.6, 0.8 * s); for (i = 0; i < 46; i++) { var wy = hy + 2 * s + Math.pow(r(), 0.8) * (ky - hy - 14 * s), wx = r() * B, wl = (8 + r() * 30) * s; c.beginPath(); c.moveTo(wx, wy); c.lineTo(wx + wl, wy); c.stroke(); }
}
// ett fartyg som mörk kontur. slag 0 skonare, 1 hjulångare, 2 slup. Vattenlinjen ligger på y = 0.
function fartyg(x, slag) {
  var skrov = '#06080d', reling = '#2a3648', rigg = 'rgba(5,7,11,0.9)';
  function mast(mx, h, rar) {
    x.strokeStyle = '#05070b'; x.lineWidth = 3.4; x.beginPath(); x.moveTo(mx, -20); x.lineTo(mx, -h); x.stroke();
    rar.forEach(function (rr) { x.strokeStyle = '#05070b'; x.lineWidth = 2.2; x.beginPath(); x.moveTo(mx - rr[1], -rr[0]); x.lineTo(mx + rr[1], -rr[0] - 2); x.stroke(); x.fillStyle = '#0c1018'; x.beginPath(); x.moveTo(mx - rr[1] + 2, -rr[0] + 1); x.quadraticCurveTo(mx, -rr[0] + 7, mx + rr[1] - 2, -rr[0] - 1); x.lineTo(mx + rr[1] - 2, -rr[0] - 1.5); x.lineTo(mx - rr[1] + 2, -rr[0] + 0.5); x.closePath(); x.fill(); });
    x.strokeStyle = rigg; x.lineWidth = 0.9; x.beginPath(); x.moveTo(mx, -h + 6); x.lineTo(mx - 16, -22); x.moveTo(mx, -h + 6); x.lineTo(mx + 16, -22); x.moveTo(mx, -h + 30); x.lineTo(mx - 11, -22); x.moveTo(mx, -h + 30); x.lineTo(mx + 11, -22); x.stroke();
    for (var q = 0; q < 7; q++) { var yy = -28 - q * 13, bb = 15 * (1 - (q * 13 + 6) / (h - 22)); x.beginPath(); x.moveTo(mx - bb, yy); x.lineTo(mx + bb, yy); x.stroke(); }
  }
  if (slag === 1) {
    x.beginPath(); x.moveTo(-62, -18); x.lineTo(70, -19); x.quadraticCurveTo(64, -6, 52, 0); x.lineTo(-50, 0); x.quadraticCurveTo(-60, -6, -62, -18); x.closePath(); fyll(x, skrov);
    x.fillStyle = '#080b11'; x.fillRect(-30, -32, 44, 14); x.fillRect(22, -27, 20, 9);
    x.beginPath(); x.arc(-4, -18, 19, Math.PI, 0); x.closePath(); fyll(x, '#0a0e15'); drag(x, reling, 1); x.strokeStyle = reling; x.lineWidth = 0.7; for (var a = 0; a < 7; a++) { x.beginPath(); x.moveTo(-4, -18); x.lineTo(-4 + Math.cos(Math.PI + a * Math.PI / 6) * 18, -18 + Math.sin(Math.PI + a * Math.PI / 6) * 18); x.stroke(); }
    x.fillStyle = '#06080d'; x.fillRect(-20, -74, 9, 44); x.fillStyle = '#141b26'; x.fillRect(-21, -76, 11, 3); x.fillRect(-20, -60, 9, 2);
    mast(40, 128, [[96, 22]]);
    x.strokeStyle = reling; x.lineWidth = 1.2; x.beginPath(); x.moveTo(-62, -18); x.lineTo(70, -19); x.stroke();
  } else {
    x.beginPath(); x.moveTo(-56, -22); x.quadraticCurveTo(0, -17, 60, -24); x.lineTo(74, -27); x.quadraticCurveTo(60, -8, 46, 0); x.lineTo(-42, 0); x.quadraticCurveTo(-54, -8, -56, -22); x.closePath(); fyll(x, skrov);
    x.strokeStyle = reling; x.lineWidth = 1.2; x.beginPath(); x.moveTo(-56, -22); x.quadraticCurveTo(0, -17, 60, -24); x.lineTo(74, -27); x.stroke();
    x.strokeStyle = '#05070b'; x.lineWidth = 2.2; x.beginPath(); x.moveTo(70, -26); x.lineTo(104, -38); x.stroke();
    x.fillStyle = '#080b11'; x.fillRect(-36, -29, 22, 8);
    if (slag === 0) { mast(18, 176, [[136, 24], [96, 30]]); mast(-28, 150, [[112, 22]]); x.strokeStyle = rigg; x.lineWidth = 0.9; x.beginPath(); x.moveTo(18, -172); x.lineTo(104, -38); x.moveTo(18, -120); x.lineTo(88, -33); x.moveTo(-28, -148); x.lineTo(18, -150); x.moveTo(-28, -146); x.lineTo(-56, -24); x.stroke(); }
    else { mast(4, 160, [[118, 26]]); x.strokeStyle = rigg; x.lineWidth = 0.9; x.beginPath(); x.moveTo(4, -156); x.lineTo(104, -38); x.moveTo(4, -156); x.lineTo(-54, -24); x.stroke(); x.strokeStyle = '#05070b'; x.lineWidth = 2; x.beginPath(); x.moveTo(4, -40); x.lineTo(-48, -34); x.stroke(); x.fillStyle = '#0c1018'; x.beginPath(); x.moveTo(2, -41); x.quadraticCurveTo(-22, -33, -46, -35); x.lineTo(-46, -37); x.closePath(); x.fill(); }
  }
  x.strokeStyle = 'rgba(54,66,84,0.6)'; x.lineWidth = 0.8; x.beginPath(); x.moveTo(-44, -9); x.lineTo(50, -10); x.stroke();
}
// ── kajen och lyktstolpen ──
function malaKaj(c, M, ky, s, lx, ly) {
  var B = M.B, H = M.H, ey = ky - 13 * s, i, r = U.rng(21), vx = lx + 26 * s, vy = ky - 110 * s;
  var g = c.createLinearGradient(0, ey, 0, H); g.addColorStop(0, '#2b2117'); g.addColorStop(0.25, '#231a11'); g.addColorStop(1, '#0d0906'); c.fillStyle = g; c.fillRect(0, ey, B, H - ey);
  // plankorna löper bort från oss, mot en punkt bakom lyktan
  for (i = -30; i <= 30; i++) { var xt = vx + i * 34 * s, xb = vx + (xt - vx) * ((H - vy) / (ey - vy)); c.strokeStyle = 'rgba(0,0,0,0.5)'; c.lineWidth = Math.max(1, 1.3 * s); c.beginPath(); c.moveTo(xt, ey + 5 * s); c.lineTo(xb, H); c.stroke(); c.strokeStyle = 'rgba(120,92,56,0.1)'; c.lineWidth = Math.max(0.6, 0.8 * s); c.beginPath(); c.moveTo(xt + 1.5 * s, ey + 5 * s); c.lineTo(xb + 3 * s, H); c.stroke(); }
  for (i = 0; i < 90; i++) { var dj = Math.pow(r(), 1.7), yy = ey + 6 * s + dj * (H - ey), kk = (yy - vy) / (ey - vy), n = Math.floor((r() - 0.5) * 50), xa = vx + n * 34 * s * kk, xb2 = vx + (n + 1) * 34 * s * kk; c.strokeStyle = 'rgba(0,0,0,0.42)'; c.lineWidth = Math.max(0.8, (0.6 + dj) * s); c.beginPath(); c.moveTo(xa, yy); c.lineTo(xb2, yy); c.stroke(); }
  for (i = 0; i < 160; i++) { var dj2 = Math.pow(r(), 1.5), y2 = ey + 6 * s + dj2 * (H - ey), x2 = r() * B, l2 = (6 + 30 * dj2) * s; c.strokeStyle = r() < 0.5 ? 'rgba(150,116,70,0.07)' : 'rgba(0,0,0,0.16)'; c.lineWidth = Math.max(0.5, 0.7 * s); c.beginPath(); c.moveTo(x2, y2); c.lineTo(x2 + (x2 - vx) * 0.02, y2 + l2); c.stroke(); }
  // kajkanten av sten, med pollare och förtöjningar
  var k = c.createLinearGradient(0, ey - 4 * s, 0, ey + 6 * s); k.addColorStop(0, '#4a4238'); k.addColorStop(0.5, '#332c24'); k.addColorStop(1, '#17120d'); c.fillStyle = k; c.fillRect(0, ey - 4 * s, B, 10 * s);
  c.strokeStyle = 'rgba(0,0,0,0.5)'; c.lineWidth = Math.max(0.7, s); for (i = 0; i < 40; i++) { var kx = (i + r() * 0.3) * B / 38; c.beginPath(); c.moveTo(kx, ey - 4 * s); c.lineTo(kx, ey + 6 * s); c.stroke(); }
  c.strokeStyle = 'rgba(150,140,124,0.25)'; c.lineWidth = Math.max(0.7, s); c.beginPath(); c.moveTo(0, ey - 4 * s); c.lineTo(B, ey - 4 * s); c.stroke();
  [0.03, 0.27, 0.62, 0.86].forEach(function (p) { var px = B * p, py = ey - 3 * s; c.fillStyle = '#14110e'; c.beginPath(); c.moveTo(px - 5 * s, py + 3 * s); c.lineTo(px - 3.4 * s, py - 9 * s); c.lineTo(px + 3.4 * s, py - 9 * s); c.lineTo(px + 5 * s, py + 3 * s); c.closePath(); c.fill(); c.beginPath(); c.ellipse(px, py - 10 * s, 5.4 * s, 2.4 * s, 0, 0, TAU); c.fill(); c.strokeStyle = 'rgba(160,150,130,0.28)'; c.lineWidth = Math.max(0.6, 0.8 * s); c.beginPath(); c.ellipse(px, py - 10.4 * s, 5.2 * s, 2.2 * s, 0, Math.PI, TAU); c.stroke(); });
  // lådor och tunnor i mörkret vid sidorna
  function lada(x0, y0, b, h) { c.fillStyle = '#1a140e'; c.fillRect(x0, y0 - h, b, h); c.strokeStyle = 'rgba(0,0,0,0.6)'; c.lineWidth = Math.max(0.8, s); c.strokeRect(x0, y0 - h, b, h); c.beginPath(); c.moveTo(x0, y0 - h * 0.5); c.lineTo(x0 + b, y0 - h * 0.5); c.moveTo(x0 + b * 0.18, y0 - h); c.lineTo(x0 + b * 0.18, y0); c.moveTo(x0 + b * 0.82, y0 - h); c.lineTo(x0 + b * 0.82, y0); c.stroke(); c.strokeStyle = 'rgba(140,120,90,0.14)'; c.beginPath(); c.moveTo(x0, y0 - h); c.lineTo(x0 + b, y0 - h); c.stroke(); }
  function tunna(x0, y0, k2) { c.fillStyle = '#17110b'; c.beginPath(); c.moveTo(x0 - 9 * k2, y0); c.quadraticCurveTo(x0 - 13 * k2, y0 - 14 * k2, x0 - 9 * k2, y0 - 28 * k2); c.lineTo(x0 + 9 * k2, y0 - 28 * k2); c.quadraticCurveTo(x0 + 13 * k2, y0 - 14 * k2, x0 + 9 * k2, y0); c.closePath(); c.fill(); c.strokeStyle = 'rgba(90,84,74,0.5)'; c.lineWidth = Math.max(0.8, 1.2 * k2); c.beginPath(); c.moveTo(x0 - 11 * k2, y0 - 7 * k2); c.lineTo(x0 + 11 * k2, y0 - 7 * k2); c.moveTo(x0 - 11 * k2, y0 - 21 * k2); c.lineTo(x0 + 11 * k2, y0 - 21 * k2); c.stroke(); c.beginPath(); c.ellipse(x0, y0 - 28 * k2, 9 * k2, 2.6 * k2, 0, 0, TAU); c.fillStyle = '#0f0b07'; c.fill(); }
  lada(B * 0.01, ky + 8 * s, 44 * s, 34 * s); lada(B * 0.01 + 30 * s, ky + 16 * s, 38 * s, 26 * s); tunna(B * 0.01 + 86 * s, ky + 10 * s, 1.1 * s);
  tunna(B * 0.955, ky + 6 * s, 1.15 * s); tunna(B * 0.955 - 26 * s, ky + 12 * s, 1.05 * s); lada(B * 0.965, ky + 22 * s, 46 * s, 30 * s);
  // en ringlad tross
  c.strokeStyle = '#3a2f20'; c.lineWidth = Math.max(1, 2.2 * s); for (i = 0; i < 4; i++) { c.beginPath(); c.ellipse(B * 0.78, ky + 20 * s, (14 - i * 3) * s, (4.5 - i) * s, 0, 0, TAU); c.stroke(); }
}
function stolpen(c, ky, s, lx, ly) {
  // lyktstolpen av järn
  c.fillStyle = '#0e0b08'; c.beginPath(); c.moveTo(lx - 8 * s, ky + 3 * s); c.lineTo(lx - 5 * s, ky - 8 * s); c.lineTo(lx - 2.6 * s, ky - 12 * s); c.lineTo(lx - 2 * s, ly); c.lineTo(lx + 2 * s, ly); c.lineTo(lx + 2.6 * s, ky - 12 * s); c.lineTo(lx + 5 * s, ky - 8 * s); c.lineTo(lx + 8 * s, ky + 3 * s); c.closePath(); c.fill();
  c.strokeStyle = '#0e0b08'; c.lineWidth = Math.max(1.4, 2.4 * s); c.lineCap = 'round'; c.beginPath(); c.moveTo(lx, ly + 2 * s); c.lineTo(lx + 26 * s, ly + 2 * s); c.moveTo(lx, ly + 16 * s); c.quadraticCurveTo(lx + 16 * s, ly + 14 * s, lx + 18 * s, ly + 2 * s); c.stroke(); c.lineWidth = Math.max(1, 1.2 * s); c.beginPath(); c.arc(lx + 9 * s, ly + 8 * s, 3.4 * s, 0, TAU); c.stroke();
  c.beginPath(); c.arc(lx, ly - 1 * s, 3 * s, 0, TAU); c.fill();
  c.strokeStyle = 'rgba(255,196,120,0.45)'; c.lineWidth = Math.max(0.7, s); c.beginPath(); c.moveTo(lx + 2.2 * s, ly + 20 * s); c.lineTo(lx + 2.8 * s, ky - 12 * s); c.stroke();
}
function lyktan(c, lx, ly, s, fl) {
  var x = lx + 26 * s, y = ly + 16 * s;
  c.fillStyle = '#0e0b08'; c.beginPath(); c.moveTo(x - 1 * s, ly + 2 * s); c.lineTo(x + 1 * s, ly + 2 * s); c.lineTo(x + 1 * s, y - 10 * s); c.lineTo(x + 7 * s, y - 7 * s); c.lineTo(x - 7 * s, y - 7 * s); c.lineTo(x - 1 * s, y - 10 * s); c.closePath(); c.fill();
  var g = c.createRadialGradient(x, y, 0, x, y, 8 * s); g.addColorStop(0, 'rgba(255,246,214,' + (0.96 * fl) + ')'); g.addColorStop(0.5, 'rgba(255,214,140,0.92)'); g.addColorStop(1, 'rgba(226,150,60,0.85)');
  c.beginPath(); c.moveTo(x - 6 * s, y - 7 * s); c.lineTo(x + 6 * s, y - 7 * s); c.lineTo(x + 4 * s, y + 7 * s); c.lineTo(x - 4 * s, y + 7 * s); c.closePath(); c.fillStyle = g; c.fill();
  c.strokeStyle = '#0e0b08'; c.lineWidth = Math.max(0.8, 1.1 * s); c.stroke(); c.beginPath(); c.moveTo(x, y - 7 * s); c.lineTo(x, y + 7 * s); c.stroke(); c.fillStyle = '#0e0b08'; c.fillRect(x - 5 * s, y + 7 * s, 10 * s, 2 * s);
}
// ── säckarna ──
function sack(c, x, y, s, cuyo) {
  var g = c.createLinearGradient(x - 11 * s, y - 15 * s, x + 11 * s, y); g.addColorStop(0, cuyo ? '#6f6a3e' : '#5a4626'); g.addColorStop(0.55, cuyo ? '#a39a62' : '#8a6e3e'); g.addColorStop(1, cuyo ? '#c4b878' : '#a8864c');
  c.beginPath(); c.moveTo(x - 10 * s, y - 1 * s); c.quadraticCurveTo(x - 12.5 * s, y - 8 * s, x - 9.5 * s, y - 13.4 * s); c.lineTo(x - 11.6 * s, y - 16 * s); c.lineTo(x - 7 * s, y - 14.6 * s); c.quadraticCurveTo(x, y - 16.4 * s, x + 7 * s, y - 14.6 * s); c.lineTo(x + 11.6 * s, y - 16 * s); c.lineTo(x + 9.5 * s, y - 13.4 * s); c.quadraticCurveTo(x + 12.5 * s, y - 8 * s, x + 10 * s, y - 1 * s); c.quadraticCurveTo(x, y + 0.8 * s, x - 10 * s, y - 1 * s); c.closePath();
  c.fillStyle = g; c.fill(); c.strokeStyle = 'rgba(10,8,5,0.85)'; c.lineWidth = Math.max(0.8, 1.1 * s); c.stroke();
  c.strokeStyle = 'rgba(30,22,10,0.4)'; c.lineWidth = Math.max(0.5, 0.6 * s); c.beginPath(); c.moveTo(x - 8 * s, y - 11 * s); c.quadraticCurveTo(x, y - 12.6 * s, x + 8 * s, y - 11 * s); c.moveTo(x - 5 * s, y - 9 * s); c.lineTo(x - 6 * s, y - 2.5 * s); c.moveTo(x + 2 * s, y - 9.6 * s); c.lineTo(x + 2.4 * s, y - 2 * s); c.stroke();
  c.strokeStyle = cuyo ? 'rgba(150,50,36,0.9)' : 'rgba(40,30,14,0.8)'; c.lineWidth = Math.max(0.7, 1.1 * s); c.beginPath(); c.moveTo(x - 9.6 * s, y - 13.6 * s); c.lineTo(x - 7.4 * s, y - 14.4 * s); c.moveTo(x + 9.6 * s, y - 13.6 * s); c.lineTo(x + 7.4 * s, y - 14.4 * s); c.stroke();
  c.strokeStyle = 'rgba(255,226,170,0.3)'; c.lineWidth = Math.max(0.6, 0.9 * s); c.beginPath(); c.moveTo(x + 2 * s, y - 15.4 * s); c.quadraticCurveTo(x + 6 * s, y - 15 * s, x + 9 * s, y - 13.2 * s); c.stroke();
}
// ── de tre på kajen ── alla mått är i figurens egna enheter, med fötterna på y = 0
function malaRojas(x) {
  // sabeln bakom benen
  x.strokeStyle = KONTUR; x.lineWidth = 4.2; x.beginPath(); x.moveTo(-11, -56); x.lineTo(-25, -12); x.stroke(); x.strokeStyle = '#3a3a40'; x.lineWidth = 2.6; x.beginPath(); x.moveTo(-11, -56); x.lineTo(-25, -12); x.stroke(); x.strokeStyle = '#b89a4a'; x.lineWidth = 1.4; x.beginPath(); x.moveTo(-23.4, -17); x.lineTo(-25, -12); x.stroke();
  // stövlarna och byxorna
  x.beginPath(); x.moveTo(-11, -30); x.lineTo(-3, -30); x.lineTo(-2.5, -3); x.lineTo(2, -1.4); x.lineTo(2, 0); x.lineTo(-11.5, 0); x.closePath(); fyll(x, '#17120e'); drag(x, KONTUR, 1.1);
  x.beginPath(); x.moveTo(3, -30); x.lineTo(11, -30); x.lineTo(11, -4); x.lineTo(17, -1.6); x.lineTo(17, 0); x.lineTo(3, 0); x.closePath(); fyll(x, '#1c1611'); drag(x, KONTUR, 1.1);
  x.beginPath(); x.moveTo(-12, -54); x.lineTo(-0.5, -54); x.lineTo(-2.6, -28); x.lineTo(-11, -28); x.closePath(); fyll(x, '#b9b4aa'); drag(x, KONTUR, 1.1);
  x.beginPath(); x.moveTo(0.5, -54); x.lineTo(12, -54); x.lineTo(11.4, -28); x.lineTo(2.8, -28); x.closePath(); fyll(x, '#c9c4b8'); drag(x, KONTUR, 1.1);
  x.strokeStyle = '#9a3028'; x.lineWidth = 1.2; x.beginPath(); x.moveTo(10, -53); x.lineTo(9.6, -29); x.stroke();
  // rocken
  x.beginPath(); x.moveTo(-15.5, -95); x.quadraticCurveTo(0, -100, 15.5, -95); x.lineTo(14, -62); x.lineTo(17.5, -41); x.lineTo(-17.5, -41); x.lineTo(-14, -62); x.closePath(); fyll(x, '#34466e'); drag(x, KONTUR, 1.2);
  x.strokeStyle = 'rgba(8,10,20,0.6)'; x.lineWidth = 1; x.beginPath(); x.moveTo(4, -96); x.lineTo(5.5, -41); x.stroke();
  x.fillStyle = '#d2b060'; [-90, -83, -68, -61, -52, -45].forEach(function (y) { x.beginPath(); x.arc(7.6, y, 1.15, 0, TAU); x.fill(); });
  x.fillStyle = '#0f0c0a'; x.fillRect(-14.4, -64.5, 28.6, 4); x.fillStyle = '#d2b060'; x.fillRect(4, -65.2, 5, 5.4);
  x.beginPath(); x.moveTo(-6, -99); x.lineTo(7, -99); x.lineTo(8, -94.5); x.lineTo(-6.5, -94.5); x.closePath(); fyll(x, '#a8332a'); drag(x, KONTUR, 0.9);
  // armarna i kors
  x.beginPath(); x.moveTo(-15.5, -94); x.quadraticCurveTo(-21, -84, -17.5, -73); x.lineTo(6, -70); x.lineTo(7, -77); x.lineTo(-10, -80); x.quadraticCurveTo(-9, -88, -10, -93); x.closePath(); fyll(x, '#2e3f64'); drag(x, KONTUR, 1.1);
  x.beginPath(); x.moveTo(15.5, -94); x.quadraticCurveTo(21.5, -84, 18, -72); x.lineTo(-7, -75.5); x.lineTo(-6.4, -82); x.lineTo(11, -80.5); x.quadraticCurveTo(10, -88, 10.5, -93); x.closePath(); fyll(x, '#3a4d78'); drag(x, KONTUR, 1.1);
  x.fillStyle = '#a8332a'; x.beginPath(); x.moveTo(-7, -75.5); x.lineTo(-6.4, -82); x.lineTo(-2.4, -81.6); x.lineTo(-3, -75); x.closePath(); x.fill(); x.beginPath(); x.ellipse(-9.4, -78.6, 3.4, 3, 0, 0, TAU); fyll(x, '#b78a62'); drag(x, KONTUR, 0.8);
  // huvudet: vänt mot typen, med mustasch och röd mössa
  x.fillStyle = '#9a7250'; x.fillRect(-3.5, -101, 8, 5);
  x.beginPath(); x.moveTo(-8.6, -110); x.quadraticCurveTo(-9.6, -119, 0, -119.6); x.quadraticCurveTo(9, -119.4, 9.6, -111); x.lineTo(12.2, -107); x.lineTo(9.8, -105.6); x.quadraticCurveTo(10, -99.4, 3.4, -97.4); x.quadraticCurveTo(-6, -97, -8.6, -110); x.closePath(); fyll(x, '#bd9068'); drag(x, KONTUR, 1);
  x.fillStyle = '#17110c'; x.beginPath(); x.moveTo(-8.8, -112); x.quadraticCurveTo(-10.4, -104, -5.6, -100); x.quadraticCurveTo(-5.6, -108, -2.6, -113.4); x.closePath(); x.fill();
  x.beginPath(); x.ellipse(-4.6, -107.4, 1.7, 2.6, 0, 0, TAU); fyll(x, '#a87c58'); drag(x, KONTUR, 0.6);
  x.strokeStyle = '#17110c'; x.lineWidth = 1.3; x.beginPath(); x.moveTo(3.4, -111.6); x.lineTo(8, -112); x.stroke(); x.fillStyle = '#0d0907'; x.beginPath(); x.arc(6, -109.6, 0.95, 0, TAU); x.fill();
  x.fillStyle = '#17110c'; x.beginPath(); x.moveTo(3.4, -103.6); x.quadraticCurveTo(8, -105.4, 11.4, -102.4); x.quadraticCurveTo(7.6, -102.6, 3.6, -101.6); x.closePath(); x.fill();
  x.beginPath(); x.moveTo(-9.6, -114); x.lineTo(-8.4, -122.6); x.quadraticCurveTo(0, -125.4, 9.4, -123); x.lineTo(10.6, -114.6); x.closePath(); fyll(x, '#a8332a'); drag(x, KONTUR, 1);
  x.fillStyle = '#120e0b'; x.fillRect(-9.6, -116.8, 20.2, 3); x.beginPath(); x.moveTo(5, -114.4); x.lineTo(19.5, -112.4); x.quadraticCurveTo(13, -110.6, 5.6, -112); x.closePath(); fyll(x, '#120e0b'); drag(x, KONTUR, 0.7);
  x.fillStyle = '#d2b060'; x.beginPath(); x.arc(4.6, -119.6, 1.3, 0, TAU); x.fill();
  sken(x, 22, -24, -130, 4);
}
function malaDu(x) {
  // du, i kappa, halvt bortvänd och i mörkret bredvid Rojas
  x.beginPath(); x.moveTo(-9, -8); x.lineTo(-1.6, -8); x.lineTo(-1.6, -1.4); x.lineTo(2.6, 0); x.lineTo(-9, 0); x.closePath(); fyll(x, '#141110'); x.beginPath(); x.moveTo(2, -8); x.lineTo(9, -8); x.lineTo(9, -1.6); x.lineTo(14, 0); x.lineTo(2, 0); x.closePath(); fyll(x, '#141110');
  x.beginPath(); x.moveTo(-13.5, -90); x.quadraticCurveTo(0, -96, 13.5, -90); x.quadraticCurveTo(18, -50, 19.5, -6); x.quadraticCurveTo(0, -2.6, -19.5, -6); x.quadraticCurveTo(-18, -50, -13.5, -90); x.closePath(); fyll(x, '#2a303c'); drag(x, KONTUR, 1.2);
  x.strokeStyle = 'rgba(6,8,14,0.55)'; x.lineWidth = 1.1; x.beginPath(); x.moveTo(-6, -88); x.quadraticCurveTo(-9, -50, -11, -6); x.moveTo(5, -90); x.quadraticCurveTo(8, -50, 9, -5); x.moveTo(11, -84); x.quadraticCurveTo(15, -50, 16, -8); x.stroke();
  x.beginPath(); x.moveTo(-10, -92); x.quadraticCurveTo(0, -86, 10.5, -92); x.lineTo(9, -98); x.quadraticCurveTo(0, -94, -8.6, -98); x.closePath(); fyll(x, '#1c212a'); drag(x, KONTUR, 0.9);
  x.beginPath(); x.ellipse(0.6, -102, 8.8, 9.6, 0, 0, TAU); fyll(x, '#1a1512'); drag(x, KONTUR, 1);
  x.beginPath(); x.moveTo(6.6, -107); x.quadraticCurveTo(10.6, -103, 8.6, -98); x.quadraticCurveTo(6, -101, 6.6, -107); x.closePath(); fyll(x, '#a17a58');
  x.beginPath(); x.moveTo(-8.6, -106); x.lineTo(-7.6, -113.4); x.quadraticCurveTo(0.6, -116, 9, -113.6); x.lineTo(10, -106.4); x.closePath(); fyll(x, '#2a303c'); drag(x, KONTUR, 0.9); x.beginPath(); x.moveTo(5, -106.6); x.lineTo(16, -104.8); x.quadraticCurveTo(11, -103.4, 5.4, -104.6); x.closePath(); fyll(x, '#141110');
  sken(x, 34, -16, -120, 4);
}
function malaNadie(x, lyft) {
  // lådan
  x.beginPath(); x.rect(-29, -26, 58, 26); fyll(x, '#5a4630'); drag(x, KONTUR, 1.2);
  x.strokeStyle = 'rgba(12,8,4,0.7)'; x.lineWidth = 0.9; x.beginPath(); x.moveTo(-29, -17.4); x.lineTo(29, -17.4); x.moveTo(-29, -8.6); x.lineTo(29, -8.6); x.stroke();
  x.fillStyle = '#4a3826'; x.fillRect(-24, -26, 6, 26); x.fillRect(17, -26, 6, 26); x.strokeStyle = KONTUR; x.lineWidth = 0.8; x.strokeRect(-24, -26, 6, 26); x.strokeRect(17, -26, 6, 26);
  x.fillStyle = 'rgba(10,8,5,0.8)'; [[-21, -22], [-21, -4], [20, -22], [20, -4]].forEach(function (p) { x.beginPath(); x.arc(p[0], p[1], 0.8, 0, TAU); x.fill(); });
  // benen: han sitter vänd mot Rojas, med ena stöveln fram
  x.beginPath(); x.moveTo(-6, -34); x.lineTo(-22, -38); x.quadraticCurveTo(-27, -36, -26.4, -30); x.lineTo(-23, -8); x.lineTo(-15, -8); x.lineTo(-16.4, -26); x.lineTo(-4, -25); x.closePath(); fyll(x, '#2c2622'); drag(x, KONTUR, 1.1);
  x.beginPath(); x.moveTo(-14.4, -9); x.lineTo(-23.6, -9); x.lineTo(-24.4, -3); x.lineTo(-33, -1.6); x.lineTo(-33, 0); x.lineTo(-14.6, 0); x.closePath(); fyll(x, '#17120d'); drag(x, KONTUR, 1.1);
  x.beginPath(); x.moveTo(-8, -37); x.lineTo(-30, -41); x.quadraticCurveTo(-36, -39, -35.4, -32); x.lineTo(-33, -9); x.lineTo(-24.6, -9); x.lineTo(-25.6, -28); x.lineTo(-6, -27); x.closePath(); fyll(x, '#38302a'); drag(x, KONTUR, 1.1);
  x.beginPath(); x.moveTo(-24, -10); x.lineTo(-33.6, -10); x.lineTo(-34.6, -3.4); x.lineTo(-43.4, -1.8); x.lineTo(-43.4, 0); x.lineTo(-24.4, 0); x.closePath(); fyll(x, '#1d1711'); drag(x, KONTUR, 1.1);
  x.strokeStyle = '#8a8478'; x.lineWidth = 0.9; x.beginPath(); x.arc(-25.4, -3.4, 2, 0, TAU); x.stroke();
  // ponchon, tung och randig
  x.beginPath(); x.moveTo(-5, -85); x.quadraticCurveTo(-17, -84, -21, -76); x.quadraticCurveTo(-32, -58, -37, -42); x.quadraticCurveTo(-22, -34, -6, -31); x.quadraticCurveTo(12, -26, 30, -27); x.quadraticCurveTo(31, -56, 21, -77); x.quadraticCurveTo(15, -85, 2, -86); x.closePath(); fyll(x, '#4d342a'); drag(x, KONTUR, 1.2);
  x.save(); x.clip();
  x.strokeStyle = '#8a4630'; x.lineWidth = 3.4; x.beginPath(); x.moveTo(-40, -49); x.quadraticCurveTo(-22, -41, -6, -38); x.quadraticCurveTo(12, -33, 32, -34); x.stroke();
  x.strokeStyle = '#c9a050'; x.lineWidth = 1; x.beginPath(); x.moveTo(-40, -53.4); x.quadraticCurveTo(-22, -45.4, -6, -42.4); x.quadraticCurveTo(12, -37.4, 32, -38.4); x.stroke(); x.beginPath(); x.moveTo(-40, -44.6); x.quadraticCurveTo(-22, -36.6, -6, -33.6); x.quadraticCurveTo(12, -28.6, 32, -29.6); x.stroke();
  x.strokeStyle = 'rgba(14,8,6,0.55)'; x.lineWidth = 1.2; x.beginPath(); x.moveTo(-12, -82); x.quadraticCurveTo(-22, -60, -27, -40); x.moveTo(-2, -84); x.quadraticCurveTo(-6, -58, -8, -33); x.moveTo(10, -84); x.quadraticCurveTo(14, -58, 15, -28); x.moveTo(18, -78); x.quadraticCurveTo(25, -56, 26, -28); x.stroke();
  x.restore();
  x.strokeStyle = 'rgba(14,8,6,0.8)'; x.lineWidth = 0.7; for (var q = 0; q < 16; q++) { var fx = -36 + q * 4.2, fy = fx < -6 ? -42 + (fx + 36) * 0.36 : -31 + (fx + 6) * 0.12; x.beginPath(); x.moveTo(fx, fy); x.lineTo(fx - 0.6, fy + 2.6); x.stroke(); }
  // handen med matekoppen
  x.beginPath(); x.moveTo(-27, -52); x.lineTo(-33, -55); x.lineTo(-35.4, -51); x.lineTo(-29, -47.6); x.closePath(); fyll(x, '#3a2a22'); drag(x, KONTUR, 0.9);
  x.strokeStyle = '#c9ced4'; x.lineWidth = 0.9; x.beginPath(); x.moveTo(-36.6, -54); x.lineTo(-32.4, -65); x.stroke();
  x.beginPath(); x.ellipse(-37, -51, 4.4, 4.9, 0, 0, TAU); fyll(x, '#5a3a20'); drag(x, KONTUR, 0.9); x.strokeStyle = '#c9ced4'; x.lineWidth = 1; x.beginPath(); x.ellipse(-37, -55, 3.2, 1.1, 0, 0, TAU); x.stroke();
  x.beginPath(); x.ellipse(-33.6, -51.6, 3, 2.6, 0.3, 0, TAU); fyll(x, '#a87c58'); drag(x, KONTUR, 0.8);
  // halsduken och huvudet, som lyfter sig en aning när han talar
  x.beginPath(); x.moveTo(-9, -86); x.quadraticCurveTo(-2, -80, 6, -86); x.lineTo(4, -90); x.lineTo(-7, -90); x.closePath(); fyll(x, '#7a2e26'); drag(x, KONTUR, 0.9);
  x.save(); x.translate(-2, -88); x.rotate(0.11 - 0.17 * lyft); x.translate(2, 88);
  x.beginPath(); x.moveTo(-11.6, -97); x.quadraticCurveTo(-13.6, -92, -12.4, -89.4); x.lineTo(-13.6, -88.6); x.quadraticCurveTo(-11, -84, -4, -83.4); x.quadraticCurveTo(6, -84, 8, -92); x.quadraticCurveTo(9, -100, 4, -103); x.lineTo(-9, -103); x.closePath(); fyll(x, '#a67a56'); drag(x, KONTUR, 1);
  x.fillStyle = 'rgba(30,20,14,0.75)'; x.beginPath(); x.moveTo(-12.6, -91); x.quadraticCurveTo(-10, -84.4, -4, -83.6); x.quadraticCurveTo(4, -84, 7.4, -91); x.quadraticCurveTo(0, -87.6, -6, -88.6); x.closePath(); x.fill();
  x.fillStyle = '#16100c'; x.beginPath(); x.moveTo(2, -103); x.quadraticCurveTo(9.6, -100, 8, -90); x.quadraticCurveTo(5, -94, 3, -99); x.closePath(); x.fill();
  // cigarren
  x.strokeStyle = KONTUR; x.lineWidth = 2.6; x.beginPath(); x.moveTo(-11.4, -89.6); x.lineTo(-18, -88.4); x.stroke(); x.strokeStyle = '#6a4426'; x.lineWidth = 1.6; x.beginPath(); x.moveTo(-11.4, -89.6); x.lineTo(-18, -88.4); x.stroke();
  // hatten, neddragen över ögonen
  x.beginPath(); x.ellipse(-3, -100.4, 27, 5.6, -0.08, 0, TAU); fyll(x, '#1b140d'); drag(x, KONTUR, 1);
  x.beginPath(); x.moveTo(-14, -102); x.quadraticCurveTo(-15, -114, -7, -116); x.quadraticCurveTo(-2, -113.6, 3, -116.4); x.quadraticCurveTo(10.6, -114.6, 10.4, -103); x.quadraticCurveTo(-2, -99.6, -14, -102); x.closePath(); fyll(x, '#221910'); drag(x, KONTUR, 1);
  x.strokeStyle = '#6a2a22'; x.lineWidth = 1.8; x.beginPath(); x.moveTo(-13.8, -104); x.quadraticCurveTo(-2, -101.4, 10.4, -104.6); x.stroke();
  x.strokeStyle = 'rgba(255,200,130,0.35)'; x.lineWidth = 0.9; x.beginPath(); x.ellipse(-3, -100.6, 26.6, 5.2, -0.08, Math.PI * 0.62, Math.PI * 1.2); x.stroke();
  x.restore();
  sken(x, -46, 34, -124, 4);
}
// glödens plats i figurens mått, när huvudet har lyft sig så mycket
function glodpunkt(lyft) { var a = 0.11 - 0.17 * lyft, dx = -18.4 + 2, dy = -88.4 + 88; return [-2 + dx * Math.cos(a) - dy * Math.sin(a), -88 + dx * Math.sin(a) + dy * Math.cos(a)]; }

function rita(M, c, S) {
  var B = M.B, H = M.H, ky = H * 0.36, s = Math.max(0.75, Math.min(B / 560, H / 640)), i, lx = B * 0.5, ly = ky - 120 * s, t = M.lugn ? 0 : M.t, vl = ky - 15 * s;
  c.drawImage(duk(M, 'natt', function (x) { malaNatt(x, M, ky, s); }), 0, 0, B, H);
  var fl = M.lugn ? 1 : 0.92 + 0.08 * Math.sin(M.t * 9) * Math.sin(M.t * 4.1);
  // fartygen gungar svagt vid sina förtöjningar
  for (i = 0; i < 3; i++) {
    var f = figur(M, 'fartyg' + i, s, -70, -184, 180, 190, (function (n) { return function (x) { fartyg(x, n); }; })(i));
    stall(c, f, Math.round((B * (0.08 + i * 0.3) + Math.sin(t * 0.4 + i) * 3) * M.dpr) / M.dpr, Math.round((vl + Math.sin(t * 0.6 + i) * 1 * s) * M.dpr) / M.dpr, s);
  }
  // lyktans sken på vattnet bakom kajen
  c.fillStyle = 'rgba(255,190,110,' + 0.1 * fl + ')'; for (i = 0; i < 5; i++) { c.beginPath(); c.ellipse(lx + 26 * s + Math.sin(t * 1.1 + i * 2) * 3 * s, vl - (3 + i * 6) * s, (26 - i * 4) * s, 1.1 * s, 0, 0, TAU); c.fill(); }
  var ek = Math.round(ky - 40 * s); c.drawImage(duk(M, 'kaj', function (x) { malaKaj(x, M, ky, s, lx, ly); }), 0, ek * M.dpr, B * M.dpr, (H - ek) * M.dpr, 0, ek, B, H - ek);
  stolpen(c, ky, s, lx, ly);
  // ljuset: skenet runt lyktan, ljuspölen på plankorna och strålen i diset. Det är målat en gång och flämtar med lågan
  var lj = figur(M, 'ljus', s, -254, -254, 508, 520, function (x) {
    U.glod(x, 0, 0, 250, '255,196,110', 0.42);
    var lm = x.createRadialGradient(0, 116, 0, 0, 116, 230); lm.addColorStop(0, 'rgba(226,160,76,0.62)'); lm.addColorStop(0.45, 'rgba(160,106,48,0.26)'); lm.addColorStop(1, 'rgba(0,0,0,0)');
    x.save(); x.beginPath(); x.rect(-254, 91, 508, 180); x.clip(); x.translate(0, 116); x.scale(1, 0.34); x.translate(0, -116); x.fillStyle = lm; x.beginPath(); x.arc(0, 116, 230, 0, TAU); x.fill(); x.restore();
    var st = x.createLinearGradient(0, 4, 0, 114); st.addColorStop(0, 'rgba(255,206,130,0.1)'); st.addColorStop(1, 'rgba(255,206,130,0)'); x.fillStyle = st; x.beginPath(); x.moveTo(-5, 8); x.lineTo(5, 8); x.lineTo(94, 114); x.lineTo(-96, 114); x.closePath(); x.fill();
  });
  c.globalAlpha = Math.min(1, 0.5 + 0.5 * fl); stall(c, lj, lx + 26 * s, ly + 16 * s, s); c.globalAlpha = 1;
  U.glod(c, lx + 26 * s, ly + 16 * s, 46 * s * fl, '255,226,160', 0.5);
  lyktan(c, lx, ly, s, fl);
  // nattfjärilar kring ljuset
  for (i = 0; i < 4; i++) { var fa = t * (2.1 + i * 0.5) + i * 1.9, fr = (9 + i * 4 + Math.sin(t * 1.7 + i) * 3) * s; c.fillStyle = 'rgba(255,236,190,0.8)'; c.beginPath(); c.ellipse(lx + 26 * s + Math.cos(fa) * fr, ly + 16 * s + Math.sin(fa * 1.3) * fr * 0.7, 1.3 * s, 0.8 * s, fa, 0, TAU); c.fill(); }
  // Rojas, stående, och du bredvid
  var rx = lx - 92 * s, ux = rx - 46 * s;
  c.fillStyle = 'rgba(0,0,0,0.4)'; c.beginPath(); c.ellipse(ux - 14 * s, ky + 3 * s, 30 * s, 4.5 * s, 0, 0, TAU); c.fill(); c.beginPath(); c.ellipse(rx - 18 * s, ky + 3 * s, 34 * s, 5 * s, 0, 0, TAU); c.fill();
  stall(c, figur(M, 'du', s, -24, -120, 48, 124, malaDu), ux, ky + 2 * s, s);
  stall(c, figur(M, 'rojas', s, -30, -130, 56, 134, malaRojas), rx, ky, s);
  // säckarna mellan dem: de som finns kvar
  c.fillStyle = 'rgba(0,0,0,0.45)'; c.beginPath(); c.ellipse(lx + 12 * s, ky + 4 * s, 44 * s, 5 * s, 0, 0, TAU); c.fill();
  var sk = [figur(M, 'sack0', s, -14, -18, 28, 20, function (x) { sack(x, 0, 0, 1, false); }), figur(M, 'sack1', s, -14, -18, 28, 20, function (x) { sack(x, 0, 0, 1, true); })];
  for (i = 0; i < S.yerba + S.gratis; i++) stall(c, sk[i >= S.yerba ? 1 : 0], lx - 8 * s + (i % 3) * 24 * s, ky + 2 * s - Math.floor(i / 3) * 15 * s, s);
  // Don Nadie på sin låda, med hatten neddragen
  var dx = lx + 112 * s, dy = ky + 1 * s, lyft = Math.round(U.klam(S.pratar, 0, 1) * 4) / 4, gp = glodpunkt(lyft);
  c.fillStyle = 'rgba(0,0,0,0.45)'; c.beginPath(); c.ellipse(dx + 12 * s, dy + 3 * s, 48 * s, 5.5 * s, 0, 0, TAU); c.fill();
  stall(c, figur(M, 'nadie' + lyft, s, -48, -124, 84, 128, function (x) { malaNadie(x, lyft); }), dx, dy, s);
  var ex = dx + gp[0] * s, ey = dy + gp[1] * s, gl = 0.5 + 0.5 * Math.sin(t * 1.3) + S.pratar * 0.4;
  U.glod(c, ex, ey, 13 * s, '255,120,40', 0.55 * U.klam(gl, 0.2, 1)); c.fillStyle = '#ffb060'; c.beginPath(); c.arc(ex, ey, 1.6 * s, 0, TAU); c.fill();
  // röken från cigarren
  c.strokeStyle = 'rgba(196,202,210,0.22)'; c.lineWidth = Math.max(0.8, 1.3 * s); c.lineCap = 'round'; c.beginPath(); c.moveTo(ex - 1 * s, ey - 2 * s);
  for (i = 1; i <= 9; i++) c.lineTo(ex - 1 * s + Math.sin(i * 0.9 + t * 1.4) * (1 + i * 0.9) * s - i * 1.2 * s, ey - 2 * s - i * 6.5 * s); c.stroke();
  // dimman från floden
  for (i = 0; i < 7; i++) { var fx = ((i * 0.19 + 0.05) * B + t * (5 + (i % 3) * 3) * s) % (B * 1.4) - B * 0.2, fy = ky - 34 * s + (i % 4) * 19 * s, na = U.klam(1 - Math.abs(fx - (lx + 26 * s)) / (260 * s), 0, 1); dis(c, M, fx, fy, (150 + (i % 3) * 40) * s, (22 + (i % 2) * 8) * s, 0.13 + 0.02 * Math.sin(t * 0.3 + i), na > 0.5 ? '206,186,150' : '150,168,186'); }
  // diset i två band och mörkret i kanterna: en färdig slöja över allt
  c.drawImage(duk(M, 'sloja', function (x) {
    for (var q = 0; q < 2; q++) { var d = x.createLinearGradient(0, ky - 60 * s + q * 24 * s, 0, ky + 10 * s + q * 24 * s); d.addColorStop(0, 'rgba(160,176,190,0)'); d.addColorStop(0.5, 'rgba(160,176,190,0.05)'); d.addColorStop(1, 'rgba(160,176,190,0)'); x.fillStyle = d; x.fillRect(0, ky - 60 * s, B, 120 * s); }
    var vg = x.createRadialGradient(lx + 20 * s, ky - 30 * s, Math.min(B, H) * 0.3, lx + 20 * s, ky - 30 * s, Math.max(B, H) * 0.75); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.55)'); x.fillStyle = vg; x.fillRect(0, 0, B, H);
  }), 0, 0, B, H);
}

var SAGA = {
  id: 'typen', titel: 'The shady character in the harbour', start: 'kaj', noder: NODER,
  intro: ['December 1868. Asunción has been evacuated since February, but in the harbour there is still a man who calls himself Don Nadie, Mr Nobody. He says he knows which men in the palace guard have doubts.', 'Teniente Rojas does the talking. You decide what is true.'],
  hjalp: ['Every question costs a sack of yerba that would otherwise have gone to the soldiers.', 'He lies about half of it. Listen to what he says about the war: you were there yourself.', 'Three real names are the goal. A false name is worse than none.'],
  rad: function (S) { return 'The soldiers\' yerba: ' + S.yerba + ' of 6 sacks' + (S.gratis ? ' · from Cuyo: ' + S.gratis : ''); },
  init: function (S, M) {
    var r = M.rnd, F = fakta(M.krig || {}), i, j, t;
    for (i = F.length - 1; i > 0; i--) { j = Math.floor(r() * (i + 1)); t = F[i]; F[i] = F[j]; F[j] = t; }
    var arlig = [true, true, true, false, false, false]; for (i = 5; i > 0; i--) { j = Math.floor(r() * (i + 1)); t = arlig[i]; arlig[i] = arlig[j]; arlig[j] = t; }
    S.poster = POSTER.map(function (p, k) { return { q: p.q, sann: p.sann, falsk: p.falsk, arlig: arlig[k], fakta: F[k % F.length], krigForst: r() < 0.5 }; });
    S.yerba = 6; S.gratis = Mo.harSak(M.krig, 'yerba') ? 3 : 0; S.fragade = []; S.valda = []; S.pressad = null; S.pratar = 0;
    M.ljud.slinga('hamn', 260, 0.5, 'lowpass'); M.ljud.styrka('hamn', 0.05, 1);
  },
  steg: function (M, dt, S) { if (S.pratar > 0) S.pratar = Math.max(0, S.pratar - dt * 0.5); if (Math.floor(M.t / 5.5) !== Math.floor((M.t - dt) / 5.5)) M.ljud.brus(0.6, 380, 0.6, 0.05, 0, 'lowpass'); },
  rita: function (M, c, S) { rita(M, c, S); }
};
Mo.spel.typen = function (opt) { return Mo.scen(Mo.Saga(SAGA), opt); };
Mo.spel.typen._fakta = fakta;
})();
