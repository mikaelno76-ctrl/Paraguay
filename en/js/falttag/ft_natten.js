/* Fälttåget – uppdraget Natten i Chacoskogen (ft_natten.js).

   En patrull har inte kommit tillbaka, och något i mörkret visslar. Rojas går in ensam med en lykta.
   En kort berättelse med val och krypande skräck: visslingar, mörker och vilsenhet. Han som bor i
   skogen har regler: svara aldrig på visslingen, säg aldrig hans namn efter mörkrets inbrott, och
   den som tar något ur skogen lämnar något kvar. Tobak, honung och caña gör honom vänligare.
   Gåvan gör inte natten ofarlig, men den som håller reglerna får sina män tillbaka. Ingen splatter. */
(function () {
'use strict';
var FT = window.FT, Mo = FT.Mo, U = Mo.U;

function brott(S, vad) { if (S.brott.indexOf(vad) < 0) S.brott.push(vad); }
function gavor(S) { return ['tobak', 'cana', 'honung'].filter(function (g) { return S[g]; }); }
var GNAMN = { tobak: 'the tobacco', cana: 'the gourd of caña', honung: 'the honey' };
function rakna(l) { return l.length === 1 ? l[0] : l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1]; }
function vissla(M, S, sida) { S.vis = { sida: sida, t: 0 }; M.ljud.ton(760, 560, 1.5, 'sine', 0.07, 0, 0.25); M.ljud.ton(764, 566, 1.5, 'sine', 0.03, 0.02, 0.25); }
function steg_(M, n) { for (var i = 0; i < n; i++) M.ljud.brus(0.09, 160, 0.8, 0.16, i * 0.42, 'lowpass'); }
function ga(S, hur) { S.gang += hur == null ? 1 : hur; }

var NODER = {
  bryn: {
    vid: function (S) { S.plats = 'bryn'; },
    text: function (S) { return ['The forest begins where the light of the camp\'s last fire ends. Corporal Ayala stops at the edge. He does not intend to go a step further, and he is not ashamed of it.',
      '– The patrol was four men, he says. Sergeant Benítez and three boys from Caazapá. They were going to fetch wood.',
      'An old soldier hands you the lantern. – Three things, teniente. Never answer when it whistles. Never say his name after dark. And whoever takes something out of the forest leaves something behind.',
      S.tobak ? 'The tobacco pouch from Entre Ríos is already in your coat pocket. You have one hand free for one more thing.' : 'You have the lantern in one hand. The other is free for a single thing.']; },
    val: function (S) { return [
      S.tobak ? { t: 'A gourd of caña', liten: 'The old ones say he likes it.', gor: function (S) { S.cana = true; }, till: 'in' } : { t: 'Tobacco and a gourd of caña', liten: 'The old ones say he likes it.', gor: function (S) { S.tobak = true; S.cana = true; }, till: 'in' },
      { t: 'A bottle of lamp oil', liten: 'The lantern lasts longer.', gor: function (S) { S.olja = 1.5; }, till: 'in' },
      { t: 'The rifle', liten: 'Against what is in the forest.', gor: function (S) { S.gevar = true; }, till: 'in' }]; }
  },
  'in': {
    vid: function (S, M) { S.plats = 'skog'; ga(S, 2); steg_(M, 4); S.syrsor = 1; S.visVid = 2; S.visSida = -1; },
    text: ['You go in. After twenty paces the fire can no longer be seen. After forty it can no longer be heard.', 'The lantern reaches three paces in each direction. Beyond are trunks, and between the trunks something that is blacker than the night.',
      'Then it comes. A whistle, long and low, from the left. It does not sound like a bird, and not like a person who wants to sound like a bird.'],
    val: [{ t: 'Go towards the whistle', till: 'mot1' }, { t: 'Go the other way', till: 'bort1' }, { t: 'Stand still and listen', till: 'lyssna' }]
  },
  lyssna: {
    vid: function (S) { S.ledtrad = true; S.tyst = 0.6; },
    text: function (S) { return [S.vilse ? 'You force yourself to stand still until your own heart has calmed down. The lantern sings faintly. All around the crickets are rasping, thousands of them, everywhere.' : 'You stand still. The lantern sings faintly. All around you the crickets are rasping, thousands of them, everywhere.',
      'Everywhere except straight ahead, a little to the right. There it is silent, as round a stone in a stream.']; },
    val: [{ t: 'Go towards the silence', till: 'mossan' }, { t: 'Go towards the whistle', till: 'mot1', om: function (S) { return S.vilse < 2; } }]
  },
  mot1: {
    vid: function (S, M) { S.vilse++; S.olja -= 0.18; ga(S, 3); steg_(M, 5); S.visVid = 0; S.visSida = -1; },
    text: ['You go towards the sound. It moves as fast as you do, always as far away, always a little to the left.', 'After a while you recognise a tree with a forked branch. You have passed it before. Twice.'],
    val: [{ t: 'Stop and listen', till: 'lyssna' }, { t: 'Keep following the whistle', till: 'mot2' }]
  },
  mot2: {
    vid: function (S, M) { S.vilse++; S.olja -= 0.22; S.plats = 'trask'; ga(S, 3); steg_(M, 5); S.visVid = 0; S.visSida = 1; },
    text: ['The ground turns soft. The lantern is mirrored in black water between the roots, and the whistle now comes from the other side of the marsh, cheerful, almost like a tune.', 'That is when you understand that it has never meant to let itself be found. It is leading.'],
    val: [{ t: 'Turn back, and listen for something other than the whistle', till: 'lyssna' }]
  },
  bort1: {
    vid: function (S, M) { ga(S, 2); steg_(M, 4); M.ljud.brus(0.09, 160, 0.8, 0.2, 2.3, 'lowpass'); S.syrsor = 1; },
    text: ['You turn your back on the sound and walk. Three steps, four. The whistle falls silent.', 'When you stop, something takes one more step behind you.', 'You turn round with the lantern. Trunks. A fern that is moving, though there is no wind.'],
    val: [{ t: 'Stand still and listen', till: 'lyssna' }, { t: 'Call out: who goes there?', till: 'ropa' }, { t: 'Go on, faster', till: 'mot1' }]
  },
  ropa: {
    vid: function (S, M) { S.syrsor = 0; M.ljud.ton(190, 150, 0.5, 'triangle', 0.05, 2.6); },
    text: ['– Who goes there? Your voice sounds small. The forest does not answer.', 'Then, very close, somebody says the same thing. Who goes there. It is your own voice, the intonation too. But it comes from below, at knee height.'],
    val: [{ t: 'Stand perfectly still and listen', till: 'lyssna' }]
  },
  mossan: {
    vid: function (S, M) { S.plats = 'mossan'; S.tyst = 1; S.syrsor = 0.15; ga(S, 2); steg_(M, 4); S.visVid = 2; S.visSida = 0; },
    text: ['In the silence you find the first thing. A soldier\'s cap hangs on a branch at eye level. It has not been dropped. Somebody has hung it there.', 'Under it, on the ground, lie a box of matches and a half-smoked cigar, neatly side by side.',
      'The whistle comes back, behind you now, and closer. It ends on a note that sounds like a question.'],
    val: [{ t: 'Whistle back', till: 'visslat' }, { t: 'Go on without touching anything', till: 'rosten' }, { t: 'Take the cap with you for the boy who owns it', gor: function (S) { S.mossa = true; }, till: 'rosten' }]
  },
  visslat: {
    vid: function (S, M) { brott(S, 'vissla'); S.syrsor = 0; S.hand = true; M.ljud.ton(700, 540, 1.1, 'sine', 0.06, 0, 0.2); [0, 0.13, 0.26, 0.39].forEach(function (d, i) { M.ljud.ton(520 - i * 50, 470 - i * 50, 0.11, 'triangle', 0.05, 4.2 + d); }); },
    text: ['You purse your lips and answer, the same note. It happens by itself, like nodding to somebody who greets you.', 'It goes silent. The crickets, the leaves, your own lantern. Everything.',
      'Then somebody gives a laugh, low and delighted, right behind your left shoulder. When you spin round nobody is standing there. But the lantern glass has a small handprint in the soot, no bigger than a child\'s.'],
    val: [{ t: 'Go on', till: 'rosten' }]
  },
  rosten: {
    vid: function (S, M) { S.plats = 'gevar'; ga(S, 2); steg_(M, 4); S.syrsor = 0.15; },
    text: function (S) { return [(S.mossa ? 'You tuck the cap inside your coat. ' : '') + 'Further in a rifle hangs by its sling on a twig. Then another. They have been polished.',
      '– Teniente. The voice comes from the left, where the ground slopes towards the marsh. It is Sergeant Benítez, you recognise the hoarse place in his voice. – Teniente, this way. We are all here.']; },
    val: [{ t: 'Go towards the voice', till: 'trask' }, { t: 'Ask: what is your mother\'s name, sergeant?', till: 'mor' }, { t: 'Say nothing. Go where the crickets are silent', om: function (S) { return S.ledtrad; }, till: 'bitradet' }]
  },
  mor: {
    text: ['– What is your mother\'s name, sergeant?', 'There is a pause. – Teniente, this way, says the voice again, in exactly the same way. The same hoarse place in the same words, like a parrot that has learnt only one sentence.', 'You do not go there.'],
    val: [{ t: 'Go where the crickets are silent', gor: function (S) { S.ledtrad = true; S.klok = true; }, till: 'bitradet' }]
  },
  trask: {
    vid: function (S, M) { S.vilse++; S.olja -= 0.3; S.plats = 'trask'; ga(S, 3); M.ljud.plask(0.7); M.ljud.plask(0.5); },
    text: ['You go towards the voice. After ten paces you are standing in water to the knees, and the lantern shows only its own glow on the surface. – This way, says the sergeant, from a place where nobody can stand.', 'It takes a long time to get out again. The oil will not last for ever.'],
    val: [{ t: 'Go back, to where the crickets are silent', gor: function (S) { S.ledtrad = true; }, till: 'bitradet' }]
  },
  bitradet: {
    vid: function (S, M) { S.plats = 'bi'; ga(S, 2); steg_(M, 4); S.syrsor = 0.1; M.ljud.slinga('bin', 210, 6); M.ljud.styrka('bin', 0.03, 1.5); },
    text: ['Four pairs of boots stand in a row by a big trunk, with the toes pointing the same way. The laces are tied.', 'There is a sweet smell. High up in the trunk a colony of bees is humming in its sleep, and from a crack in the bark honey has run and set like amber.'],
    val: [{ t: 'Take a piece of honey, and leave something in its place', liten: 'A brass button from your uniform.', gor: function (S) { S.honung = true; S.bytt = true; }, till: 'glantan' },
      { t: 'Take a piece of honey', gor: function (S) { S.honung = true; brott(S, 'tog'); }, till: 'glantan' }, { t: 'Leave it be', till: 'glantan' }]
  },
  glantan: {
    vid: function (S, M) { S.plats = 'glanta'; ga(S, 2); steg_(M, 4); S.syrsor = 0; S.glod = 1; M.ljud.styrka('bin', 0, 1); },
    text: function (S) { return [(S.bytt ? 'You break off a piece with your knife and put a button in the crack. It feels silly. It also feels as if somebody is watching, and nodding. ' : S.honung ? 'You break off a piece with your knife. The bees do not wake. Something else does. ' : '') + 'Then the forest opens into a glade, no bigger than a room. In the middle of it stands a stump, and on the stump lie dry tobacco leaves and an empty gourd. Somebody has left things here before.',
      'On the other side of the stump, just where the lantern light ends, a cigar glows. Under the glow you can make out the brim of a straw hat, at waist height.', 'The whistle has fallen silent. So has everything else.']; },
    val: [{ t: 'Lay the gifts on the stump, and give thanks', liten: function (S) { return 'You have ' + rakna(gavor(S).map(function (g) { return GNAMN[g]; })) + '.'; }, om: function (S) { return gavor(S).length > 0; }, till: 'gava' },
      { t: 'Say: I have nothing with me. But I ask for my men', om: function (S) { return gavor(S).length === 0; }, till: 'tomhant' },
      { t: 'Taunt him: come out, you little thief', gor: function (S) { brott(S, 'hana'); }, till: 'morker' },
      { t: 'Say his name, and command him to give back the patrol', gor: function (S) { brott(S, 'namn'); }, till: 'morker' },
      { t: 'Raise the rifle', om: function (S) { return S.gevar; }, gor: function (S) { brott(S, 'gevar'); }, till: 'morker' }]
  },
  gava: {
    vid: function (S) { S.gett = true; S.handT = 0.001; },
    text: function (S) { var g = gavor(S).map(function (x) { return GNAMN[x]; }); return ['You lay ' + rakna(g) + ' on the stump, step back three paces and say thank you. You do not say to whom.',
      'The glow moves. A small hand, dark and hairy like a monkey\'s, comes into the light and takes ' + g[0] + (g.length > 1 ? ' first. Then ' + rakna(g.slice(1)) + '.' : '.') + (S.honung ? ' The honey it sniffs at for a long time.' : ''),
      S.brott.length ? 'Then the hand points at you, once, slowly. It has not forgotten.' : 'Then it knocks twice on the stump, lightly, as one does when one is pleased with a bargain.']; },
    val: [{ t: 'Wait for dawn', till: 'gryning' }]
  },
  tomhant: {
    vid: function (S) { S.tomt = true; S.handT = 0.001; },
    text: ['– I have nothing with me. But I ask for my men.', 'There is a long silence. Then something knocks three times on the stump, impatiently, like an innkeeper who wants paying.', 'You empty your pockets. A comb. A piece of string. The last button on your coat. The hand that takes the button is no bigger than a child\'s.'],
    val: [{ t: 'Wait for dawn', till: 'gryning' }]
  },
  morker: {
    vid: function (S, M) { S.glod = 0; S.slackt = 0.001; M.ljud.ton(300, 60, 0.9, 'sawtooth', 0.05, 1.2); },
    text: function (S) { return [S.brott.indexOf('gevar') >= 0 ? 'You raise the rifle towards the glow. The hammer clicks. It does nothing else.' : S.brott.indexOf('namn') >= 0 ? 'You say his name, aloud, and command. The last word never comes out.' : '– Come out, you little thief. It sounds braver in your head than in the forest.',
      'The glow goes out. Then the lantern goes out, though there is oil left.', 'Something small and very strong takes hold of your belt from behind. The rest of the night you do not remember in the right order.']; },
    val: function (S) { return S.slass ? [] : [{ t: 'Fight your way free', liten: 'Close combat. Rough, cartoonish and not for children', gor: slass }, { t: 'Let the darkness take the night', till: 'gryning' }]; }
  },
  gryning: {
    vid: function (S) { S.plats = 'gryning'; S.syrsor = 0; },
    slut: function (S, M) {
      var g = gavor(S).length, stort = S.brott.some(function (b) { return b === 'hana' || b === 'namn' || b === 'gevar'; }), litet = S.brott.length && !stort, grad, rader;
      if (S.slogs) return { grad: 'taktisk', rubrik: 'Dawn', rader: ['You come out of the forest at dawn with four sleeping men on a stretcher of branches, an empty sake bottle that is not yours and a bruise in the shape of a very small hand.', 'Nobody asks. But you have broken the rules and paid with your knuckles, and he who lives in there does not forget a face.'], data: { xp: 1, skadad: 'rojas' } };
      if (stort || (!S.gett && !S.tomt)) { grad = 'nederlag'; rader = ['You are found at the edge of the forest at dawn with your coat on back to front and all the buttons gone. You say you fell.', 'The patrol comes back by itself two days later, ten kilometres away, barefoot and unable to say where they have been. In the camp there is more whispering than before.']; }
      else if (S.gett && g >= 2 && !litet) { grad = g === 3 && !S.vilse ? 'lysande' : 'seger'; rader = ['When it grows light four men are sitting each against his own trunk at the edge of the glade, sleeping like children. Their boots stand beside them. They remember nothing, except that somebody has treated them to honey.', 'You never tell what happened. But after that night there is always a little tobacco on a stump outside the camp, and no patrol loses its way again.']; }
      else { grad = 'taktisk'; rader = ['When it grows light four men are sitting at the edge of the glade asleep. Their boots stand beside them, and the youngest is missing his cap.', litet ? 'You get them home with you. But something followed you to the edge of the forest, and for three nights there is whistling outside your tent. You do not sleep much.' : 'You get them home with you. What you left was enough, but only just, and it takes days before your hands stop shaking.']; }
      return { grad: grad, rubrik: grad === 'nederlag' ? 'The forest kept the night' : 'Dawn', rader: rader, data: { xp: S.bytt ? 1 : 0, skadad: 'rojas' } };
    }
  }
};

// Den som bryter mot reglerna får slåss: närstriden i arkadform (två soldater, två odöda, El Pombero).
// Vinner Rojas blir natten lyckad men dyr. Avstår han, eller finns närstriden inte, tar mörkret natten.
function slass(S, M) {
  if (!window.AV) { S.slass = false; M.sg.ga('gryning'); return; }
  S.slass = true; if (FT.Tal) FT.Tal.tyst(); M.paus = true;
  AV.starta({ strid: true, hjalte: 'rojas', stridText: 'Something small and very strong has taken your belt. Between you and him stand first two soldiers who have also lost their way, and two who have been dead since the time of the Spaniards.',
    stridSlut: ['El Pombero takes the thing, sniffs at it and lets go of your belt.', 'Four men lie asleep at the edge of the glade. You have to carry them yourself.'],
    klar: function (res) { M.paus = false; S.slogs = !!(res && res.lyckat); M.sg.ga('gryning'); } });
}

// ═════════ Bilden ═════════
// En lykta i en skog som är svartare än natten. Härifrån målas allt, och berättelsen ovanför läses bara av.
// Skenets storlek, var saker ligger och hur fort allt går är som förut: det som syns är det som lyktan når.
var TAU = Math.PI * 2;
function fyll(c, f) { c.fillStyle = f; c.fill(); }
function drag(c, f, b) { c.strokeStyle = f; c.lineWidth = b; c.stroke(); }
var forrad = {};
var stampel = {};
function tuss(farg) {
  if (stampel[farg]) return stampel[farg];
  var d = U.duk(96, 96), x = d.getContext('2d'), g = x.createRadialGradient(48, 48, 2, 48, 48, 48);
  g.addColorStop(0, 'rgba(' + farg + ',0.9)'); g.addColorStop(0.4, 'rgba(' + farg + ',0.45)'); g.addColorStop(0.75, 'rgba(' + farg + ',0.12)'); g.addColorStop(1, 'rgba(' + farg + ',0)');
  x.fillStyle = g; x.fillRect(0, 0, 96, 96); return (stampel[farg] = d);
}
function moln(c, x, y, rx, ry, a, farg) { if (a <= 0.004) return; c.globalAlpha = Math.min(1, a); c.drawImage(tuss(farg), x - rx, y - ry, rx * 2, ry * 2); c.globalAlpha = 1; }
// Barken målas en gång, i fyra sorter: ett lager som lyktan lyser upp från vänster och som läggs över stammens mörka kropp.
// Rutan är 136 bred och 512 hög. Stammen står mellan x = 20 och x = 116 vid roten, smalare upptill, som förut.
function stambild(nr) {
  var id = 's' + nr; if (forrad[id]) return forrad[id];
  var d = U.duk(136, 512), x = d.getContext('2d'), r = U.rng(40 + nr * 7), i;
  function form() { x.beginPath(); x.moveTo(34, 0); x.lineTo(104, 0); x.bezierCurveTo(106, 200, 110, 400, 116, 480); x.quadraticCurveTo(122, 500, 136, 512); x.lineTo(0, 512); x.quadraticCurveTo(14, 500, 20, 480); x.bezierCurveTo(24, 400, 30, 200, 34, 0); x.closePath(); }
  form();
  {
    var lg = x.createLinearGradient(20, 0, 116, 0); lg.addColorStop(0, 'rgba(64,50,22,1)'); lg.addColorStop(0.2, 'rgba(48,38,18,0.8)'); lg.addColorStop(0.55, 'rgba(20,16,8,0.2)'); lg.addColorStop(0.7, 'rgba(0,0,0,0)'); x.fillStyle = lg; x.fill();
    x.save(); x.clip();
    // barken: fåror som följer stammen, mörka och ljusa om vartannat
    for (i = 0; i < 46; i++) { var bx = 22 + Math.pow(r(), 1.6) * 60, by = r() * 512, bl = 30 + r() * 110, sv = (r() - 0.5) * 8; x.strokeStyle = i % 2 ? 'rgba(0,0,0,0.5)' : 'rgba(120,96,48,' + (0.5 * (1 - (bx - 22) / 60)) + ')'; x.lineWidth = 1 + r() * 2; x.beginPath(); x.moveTo(bx, by); x.bezierCurveTo(bx + sv, by + bl * 0.3, bx - sv, by + bl * 0.7, bx + sv * 0.4, by + bl); x.stroke(); }
    // mossa och ett par kvisthål
    for (i = 0; i < 5; i++) { x.fillStyle = 'rgba(40,58,22,0.5)'; x.beginPath(); x.ellipse(24 + r() * 30, 80 + r() * 400, 5 + r() * 9, 9 + r() * 20, 0, 0, TAU); x.fill(); }
    for (i = 0; i < 2; i++) { var kx = 34 + r() * 30, ky = 100 + r() * 300; x.fillStyle = 'rgba(0,0,0,0.7)'; x.beginPath(); x.ellipse(kx, ky, 5, 8, 0, 0, TAU); x.fill(); x.strokeStyle = 'rgba(110,88,44,0.5)'; x.lineWidth = 1.5; x.beginPath(); x.ellipse(kx, ky, 7, 10, 0, 2.2, 4.4); x.stroke(); }
    // kanten närmast lyktan
    x.strokeStyle = 'rgba(150,118,58,0.55)'; x.lineWidth = 2.5; x.beginPath(); x.moveTo(34.6, 0); x.bezierCurveTo(30.6, 200, 24.6, 400, 20.6, 480); x.quadraticCurveTo(14.6, 500, 2, 511); x.stroke();
    x.restore();
  }
  return (forrad[id] = d);
}
// marken i skenet: löv, kvistar, rötter och ormbunkar, i en remsa som kan rulla när Rojas går
function markbild() {
  if (forrad.mark) return forrad.mark;
  var W = 768, Hh = 192, d = U.duk(W, Hh), x = d.getContext('2d'), r = U.rng(61), i, k;
  x.fillStyle = 'rgb(100,78,38)'; x.fillRect(0, 0, W, Hh);
  for (i = 0; i < 60; i++) { x.fillStyle = r() < 0.5 ? 'rgba(30,24,10,0.35)' : 'rgba(110,84,40,0.25)'; x.beginPath(); x.ellipse(r() * W, r() * Hh, 20 + r() * 60, 6 + r() * 14, 0, 0, TAU); x.fill(); }
  function tva(f) { f(0); f(-W); f(W); }                         // allt målas tre gånger, så att remsan går ihop i kanterna
  for (i = 0; i < 520; i++) { var lx = r() * W, ly = r() * Hh, dj = 0.5 + ly / Hh, ll = (3 + r() * 5) * dj, an = r() * TAU, fa = ['rgba(150,112,50,0.7)', 'rgba(104,76,32,0.75)', 'rgba(170,134,62,0.6)', 'rgba(46,36,16,0.7)', 'rgba(88,96,38,0.55)'][Math.floor(r() * 5)];
    tva(function (o) { x.fillStyle = fa; x.beginPath(); x.ellipse(lx + o, ly, ll, ll * 0.42, an, 0, TAU); x.fill(); x.strokeStyle = 'rgba(20,14,6,0.5)'; x.lineWidth = 0.6; x.beginPath(); x.moveTo(lx + o - Math.cos(an) * ll, ly - Math.sin(an) * ll * 0.42); x.lineTo(lx + o + Math.cos(an) * ll, ly + Math.sin(an) * ll * 0.42); x.stroke(); }); }
  for (i = 0; i < 30; i++) { var qx = r() * W, qy = r() * Hh, ql = 14 + r() * 40, qa = (r() - 0.5) * 1.2; tva(function (o) { x.strokeStyle = 'rgba(26,18,8,0.8)'; x.lineWidth = 1.2 + r() * 1.6; x.beginPath(); x.moveTo(qx + o, qy); x.lineTo(qx + o + Math.cos(qa) * ql, qy + Math.sin(qa) * ql * 0.4); x.stroke(); }); }
  for (i = 0; i < 9; i++) { var rx = r() * W, ry = 20 + r() * (Hh - 40), rl = 60 + r() * 90, ra = (r() - 0.5) * 0.5; tva(function (o) { x.strokeStyle = 'rgba(22,16,8,0.85)'; x.lineWidth = 5 + r() * 4; x.lineCap = 'round'; x.beginPath(); x.moveTo(rx + o, ry); x.bezierCurveTo(rx + o + rl * 0.3, ry + 8, rx + o + rl * 0.6, ry - 6 + ra * 20, rx + o + rl, ry + ra * 30); x.stroke(); x.strokeStyle = 'rgba(120,92,46,0.35)'; x.lineWidth = 1.2; x.stroke(); }); }
  for (i = 0; i < 14; i++) { var fx = r() * W, fy = 30 + r() * (Hh - 40), fk = 0.6 + fy / Hh; tva(function (o) { for (k = 0; k < 7; k++) { var a = -Math.PI * (0.12 + k * 0.127), l = (16 + (k % 3) * 5) * fk; x.strokeStyle = k % 2 ? 'rgba(52,74,28,0.9)' : 'rgba(70,92,36,0.9)'; x.lineWidth = 2.6 * fk; x.lineCap = 'round'; x.beginPath(); x.moveTo(fx + o, fy); x.quadraticCurveTo(fx + o + Math.cos(a) * l * 0.6, fy + Math.sin(a) * l * 0.9, fx + o + Math.cos(a) * l, fy + Math.sin(a) * l * 0.5); x.stroke(); } }); }
  return (forrad.mark = d);
}
// Rojas bakifrån, med lyktan framsträckt: en mörk gestalt med ljus längs den sida som vetter mot lyktan
function rojas(c, x, y, h, sken) {
  var K = '#030302', rock = '#14110c', kant = 'rgba(255,190,110,' + 0.55 * sken + ')';
  c.lineJoin = 'round'; c.lineCap = 'round';
  // skuggan han kastar, bort från lyktan
  c.fillStyle = 'rgba(0,0,0,' + 0.55 * sken + ')'; c.beginPath(); c.moveTo(x - h * 0.1, y); c.lineTo(x + h * 0.08, y); c.lineTo(x - h * 0.62, y + h * 0.2); c.lineTo(x - h * 0.98, y + h * 0.16); c.closePath(); c.fill();
  // sabeln, stövlarna och benen
  c.strokeStyle = K; c.lineWidth = h * 0.03; c.beginPath(); c.moveTo(x - h * 0.13, y - h * 0.44); c.lineTo(x - h * 0.27, y - h * 0.08); c.stroke();
  c.beginPath(); c.moveTo(x - h * 0.125, y - h * 0.4); c.lineTo(x - h * 0.01, y - h * 0.4); c.lineTo(x - h * 0.025, y - h * 0.02); c.lineTo(x + h * 0.02, y); c.lineTo(x - h * 0.13, y); c.closePath(); fyll(c, '#0c0a07');
  c.beginPath(); c.moveTo(x + h * 0.01, y - h * 0.4); c.lineTo(x + h * 0.125, y - h * 0.4); c.lineTo(x + h * 0.12, y - h * 0.02); c.lineTo(x + h * 0.17, y); c.lineTo(x + h * 0.02, y); c.closePath(); fyll(c, '#100d09');
  // rocken, med skört
  c.beginPath(); c.moveTo(x - h * 0.165, y - h * 0.76); c.quadraticCurveTo(x, y - h * 0.835, x + h * 0.165, y - h * 0.76); c.lineTo(x + h * 0.15, y - h * 0.5); c.lineTo(x + h * 0.2, y - h * 0.3); c.lineTo(x - h * 0.2, y - h * 0.3); c.lineTo(x - h * 0.15, y - h * 0.5); c.closePath(); fyll(c, rock);
  c.strokeStyle = 'rgba(0,0,0,0.7)'; c.lineWidth = h * 0.012; c.beginPath(); c.moveTo(x, y - h * 0.78); c.lineTo(x, y - h * 0.3); c.moveTo(x - h * 0.15, y - h * 0.5); c.lineTo(x + h * 0.15, y - h * 0.5); c.stroke();
  // nacken, huvudet och mössan
  c.fillStyle = '#16110c'; c.fillRect(x - h * 0.04, y - h * 0.82, h * 0.08, h * 0.05);
  c.beginPath(); c.ellipse(x, y - h * 0.89, h * 0.082, h * 0.09, 0, 0, TAU); fyll(c, '#16120d');
  c.beginPath(); c.moveTo(x - h * 0.09, y - h * 0.91); c.lineTo(x - h * 0.08, y - h * 0.985); c.quadraticCurveTo(x, y - h * 1.005, x + h * 0.08, y - h * 0.985); c.lineTo(x + h * 0.09, y - h * 0.91); c.closePath(); fyll(c, '#1a100c');
  c.fillStyle = '#0a0806'; c.fillRect(x - h * 0.09, y - h * 0.93, h * 0.18, h * 0.025); c.beginPath(); c.moveTo(x + h * 0.06, y - h * 0.915); c.lineTo(x + h * 0.17, y - h * 0.9); c.lineTo(x + h * 0.07, y - h * 0.9); c.closePath(); c.fill();
  // armen som håller lyktan
  c.strokeStyle = K; c.lineWidth = h * 0.075; c.beginPath(); c.moveTo(x + h * 0.14, y - h * 0.72); c.lineTo(x + h * 0.26, y - h * 0.6); c.lineTo(x + h * 0.34, y - h * 0.52); c.stroke(); c.strokeStyle = rock; c.lineWidth = h * 0.055; c.stroke();
  c.strokeStyle = K; c.lineWidth = h * 0.065; c.beginPath(); c.moveTo(x - h * 0.15, y - h * 0.72); c.lineTo(x - h * 0.19, y - h * 0.5); c.lineTo(x - h * 0.17, y - h * 0.36); c.stroke(); c.strokeStyle = '#100d09'; c.lineWidth = h * 0.048; c.stroke();
  // ljuset längs kroppen
  if (sken > 0.02) { c.strokeStyle = kant; c.lineWidth = Math.max(1, h * 0.014); c.beginPath(); c.moveTo(x + h * 0.085, y - h * 0.93); c.quadraticCurveTo(x + h * 0.1, y - h * 0.86, x + h * 0.06, y - h * 0.81); c.moveTo(x + h * 0.165, y - h * 0.755); c.lineTo(x + h * 0.15, y - h * 0.5); c.lineTo(x + h * 0.2, y - h * 0.3); c.moveTo(x + h * 0.125, y - h * 0.4); c.lineTo(x + h * 0.12, y - h * 0.03); c.moveTo(x + h * 0.17, y - h * 0.7); c.lineTo(x + h * 0.33, y - h * 0.54); c.stroke();
    c.strokeStyle = 'rgba(210,60,40,' + 0.5 * sken + ')'; c.lineWidth = Math.max(1, h * 0.016); c.beginPath(); c.moveTo(x + h * 0.03, y - h * 0.995); c.quadraticCurveTo(x + h * 0.07, y - h * 0.99, x + h * 0.085, y - h * 0.94); c.stroke(); }
}
// lyktan i hans hand: hus, glas och bygel
function lykta(c, x, y, r, tand) {
  c.strokeStyle = '#0a0806'; c.lineWidth = Math.max(1, r * 0.16); c.beginPath(); c.arc(x, y - r * 1.5, r * 0.8, Math.PI, TAU); c.stroke();
  c.fillStyle = '#0a0806'; c.fillRect(x - r * 0.9, y - r * 1.5, r * 1.8, r * 0.4); c.fillRect(x - r * 1.0, y + r * 1.1, r * 2, r * 0.4);
  if (tand) { c.fillStyle = '#ffe9b0'; c.fillRect(x - r * 0.7, y - r * 1.1, r * 1.4, r * 2.2); }
  c.strokeStyle = '#0a0806'; c.lineWidth = Math.max(0.8, r * 0.14); c.strokeRect(x - r * 0.7, y - r * 1.1, r * 1.4, r * 2.2); c.beginPath(); c.moveTo(x, y - r * 1.1); c.lineTo(x, y + r * 1.1); c.stroke();
}
function rita(M, c, S) {
  var B = M.B, H = M.H, lx = B / 2, ly = H * 0.3, gry = S.plats === 'gryning', i, t = M.lugn ? 0 : M.t, bred = B + 300;
  function stamX(s) { return ((s.x - S.gangNu * 90 * s.d) % bred + bred) % bred - 150; }
  if (gry) {           // gryning: grått ljus mellan stammarna, strålar och dimma
    var g0 = c.createLinearGradient(0, 0, 0, H); g0.addColorStop(0, '#59646a'); g0.addColorStop(0.5, '#3b473f'); g0.addColorStop(1, '#141a14'); c.fillStyle = g0; c.fillRect(0, 0, B, H);
    U.glod(c, B * 0.5, H * 0.1, Math.max(B, H) * 0.6, '236,226,196', 0.2);
    for (i = 0; i < S.stammar.length; i++) {
      var s0 = S.stammar[i], x0 = stamX(s0), bb = (12 * s0.b + 24 * s0.d), yb = H * (0.5 + 0.3 * s0.d), ljus = 1 - s0.d, fa = 'rgb(' + Math.round(20 + 30 * ljus) + ',' + Math.round(26 + 34 * ljus) + ',' + Math.round(22 + 30 * ljus) + ')';
      c.beginPath(); c.moveTo(x0 - bb * 0.42, 0); c.lineTo(x0 + bb * 0.42, 0); c.lineTo(x0 + bb * 0.52, yb - bb * 0.6); c.quadraticCurveTo(x0 + bb * 0.6, yb - bb * 0.1, x0 + bb * 1.0, yb); c.lineTo(x0 - bb * 1.0, yb); c.quadraticCurveTo(x0 - bb * 0.6, yb - bb * 0.1, x0 - bb * 0.52, yb - bb * 0.6); c.closePath(); fyll(c, fa);
      c.strokeStyle = 'rgba(190,200,186,' + (0.1 + 0.12 * s0.d) + ')'; c.lineWidth = Math.max(1, bb * 0.06); c.beginPath(); c.moveTo(x0 + bb * 0.36, 0); c.lineTo(x0 + bb * 0.46, yb - bb * 0.6); c.stroke();
      if (i % 4 === 0) moln(c, x0 + bb, H * (0.34 + 0.2 * s0.d), 190 * (0.6 + s0.d), 26 * (0.6 + s0.d), 0.28, '206,214,206');
    }
    // strålar genom lövverket
    for (i = 0; i < 5; i++) { var sx = B * (0.12 + i * 0.2), sg = c.createLinearGradient(sx, 0, sx - H * 0.3, H * 0.8); sg.addColorStop(0, 'rgba(240,232,204,0.14)'); sg.addColorStop(1, 'rgba(240,232,204,0)'); c.fillStyle = sg; c.beginPath(); c.moveTo(sx - 16, 0); c.lineTo(sx + 26 + (i % 2) * 20, 0); c.lineTo(sx - H * 0.3 + 70, H * 0.8); c.lineTo(sx - H * 0.3 - 40, H * 0.8); c.closePath(); c.fill(); }
    // lövverket överst och ormbunkarna nederst
    var r0 = U.rng(12); c.fillStyle = '#10170f'; for (i = 0; i < 46; i++) { c.beginPath(); c.arc(r0() * B, r0() * H * 0.07, (18 + r0() * 34) * (H / 700), 0, TAU); c.fill(); }
    for (i = 0; i < 9; i++) moln(c, B * (i * 0.13 - 0.02 + Math.sin(t * 0.1 + i) * 0.01), H * (0.62 + (i % 3) * 0.06), B * 0.2, H * 0.05, 0.4, '200,208,200');
    c.strokeStyle = '#0c120b'; c.lineCap = 'round'; for (i = 0; i < 40; i++) { var fx0 = r0() * B, fy0 = H * (0.84 + r0() * 0.2), fk0 = (0.8 + r0() * 0.9) * (H / 700); for (var k0 = 0; k0 < 7; k0++) { var a0 = -Math.PI * (0.12 + k0 * 0.127), l0 = (30 + (k0 % 3) * 9) * fk0; c.lineWidth = 3.4 * fk0; c.beginPath(); c.moveTo(fx0, fy0); c.quadraticCurveTo(fx0 + Math.cos(a0) * l0 * 0.6, fy0 + Math.sin(a0) * l0 * 0.9, fx0 + Math.cos(a0) * l0, fy0 + Math.sin(a0) * l0 * 0.5); c.stroke(); } }
    return;
  }
  c.fillStyle = '#020403'; c.fillRect(0, 0, B, H);
  var flim = M.lugn ? 1 : 0.94 + 0.06 * Math.sin(M.t * 13) * Math.sin(M.t * 7.3), olja = U.klam(S.olja, 0.16, 1.5), tand = S.slackt ? 1 - S.slackt : 1, R = Math.min(B, H) * (0.3 + 0.2 * Math.min(1, olja)) * flim * tand;
  if (S.plats === 'bryn') { U.glod(c, B * 0.5, H * 0.75, Math.max(B, H) * 0.7, '255,150,60', 0.16); }
  // marken i lyktskenet: löv och rötter, som mörknar ut mot kanten precis som förut
  if (R > 4) {
    var mx = lx - R * 1.25, my = ly, mw = R * 2.5, mh = R, bild = markbild(), fors = ((S.gangNu * 90 * 0.8) % mw + mw) % mw;
    c.save(); c.beginPath(); c.ellipse(lx, ly + R * 0.5, R * 1.25, R * 0.5, 0, 0, TAU); c.clip(); c.imageSmoothingEnabled = false;
    c.drawImage(bild, mx - fors, my, mw, mh); if (fors > 0.5) c.drawImage(bild, mx - fors + mw, my, mw, mh);
    if (S.plats === 'trask') {            // träsket: svart vatten, näckrosblad och vass, med lyktan speglad
      c.fillStyle = 'rgba(8,13,15,0.94)'; c.beginPath(); c.ellipse(lx - R * 0.2, ly + R * 0.6, R * 0.9, R * 0.22, 0, 0, 6.3); c.fill();
      c.strokeStyle = 'rgba(150,170,170,0.18)'; c.lineWidth = Math.max(0.7, R * 0.004); for (i = 0; i < 5; i++) { c.beginPath(); c.ellipse(lx - R * (0.5 - i * 0.22), ly + R * (0.56 + (i % 2) * 0.07), R * (0.07 + (M.lugn ? 0 : (t * 0.05 + i * 0.3) % 0.06)), R * 0.014, 0, 0, TAU); c.stroke(); }
      [[-0.62, 0.6, 1], [-0.3, 0.68, 0.8], [0.2, 0.56, 0.9], [0.42, 0.66, 1.1], [-0.05, 0.72, 0.7]].forEach(function (q) { c.fillStyle = '#1c2a14'; c.beginPath(); c.ellipse(lx + R * q[0], ly + R * q[1], R * 0.05 * q[2], R * 0.017 * q[2], 0, 0.5, 5.9); c.lineTo(lx + R * q[0], ly + R * q[1]); c.closePath(); c.fill(); });
      c.fillStyle = 'rgba(255,200,120,0.22)'; c.beginPath(); c.ellipse(lx + R * 0.1, ly + R * 0.62, R * 0.16, R * 0.03, 0, 0, 6.3); c.fill(); c.fillStyle = 'rgba(255,220,160,0.3)'; c.beginPath(); c.ellipse(lx + R * 0.12, ly + R * 0.62, R * 0.05, R * 0.012, 0, 0, 6.3); c.fill();
    }
    var gm = c.createRadialGradient(lx, ly + R * 0.5, 0, lx, ly + R * 0.5, R * 1.25); gm.addColorStop(0, 'rgba(2,4,3,0.08)'); gm.addColorStop(0.48, 'rgba(2,4,3,0.7)'); gm.addColorStop(0.86, 'rgba(2,4,3,1)'); gm.addColorStop(1, 'rgba(2,4,3,1)');
    c.imageSmoothingEnabled = true; c.translate(0, ly + R * 0.5); c.scale(1, 0.4); c.translate(0, -(ly + R * 0.5)); c.fillStyle = gm; c.beginPath(); c.arc(lx, ly + R * 0.5, R * 1.3, 0, TAU); c.fill(); c.restore();
    c.strokeStyle = '#020403'; c.lineWidth = 3; c.beginPath(); c.ellipse(lx, ly + R * 0.5, R * 1.25, R * 0.5, 0, 0, TAU); c.stroke();          // kanten där remsan klipps
    if (S.plats === 'trask') { c.strokeStyle = '#141c0e'; c.lineCap = 'round'; for (i = 0; i < 16; i++) { var vx0 = lx - R * (0.95 - i * 0.11), vh = R * (0.1 + (i % 3) * 0.04); c.lineWidth = Math.max(1, R * 0.008); c.beginPath(); c.moveTo(vx0, ly + R * (0.52 + (i % 2) * 0.03)); c.quadraticCurveTo(vx0 + R * 0.01, ly + R * 0.5 - vh * 0.6, vx0 + R * 0.02 * (i % 3 - 1), ly + R * 0.5 - vh); c.stroke(); } }
  }
  // stammar: bara de som står nära ljuset får en kant av ljus
  for (i = 0; i < S.stammar.length; i++) {
    var s = S.stammar[i], x = stamX(s), b = (10 + 34 * s.d) * s.b * (H / 700), y0 = ly + R * 0.2 + H * 0.34 * s.d;
    if (S.plats === 'glanta' && Math.abs(x - lx) < R * 0.9) continue;
    var av = Math.abs(x - lx) / Math.max(1, R * 1.5), lj = U.klam(1 - av, 0, 1) * s.d * tand, nr = i % 4, hoger = x > lx, w = b * 1.9;
    if (x < -w || x > B + w) continue;                    // utanför bilden
    c.save(); c.translate(x, 0); if (hoger) c.scale(-1, 1);
    // den mörka kroppen är en enkel form, och barken läggs bara på de stammar som lyktan når
    c.fillStyle = 'rgb(6,8,5)'; c.beginPath(); c.moveTo(-b * 0.5, 0); c.lineTo(b * 0.5, 0); c.lineTo(b * 0.67, y0 * 0.94); c.lineTo(b * 0.95, y0); c.lineTo(-b * 0.98, y0); c.lineTo(-b * 0.7, y0 * 0.94); c.closePath(); c.fill();
    if (lj > 0.02) { c.globalAlpha = Math.min(1, lj * 1.15); c.imageSmoothingEnabled = false; c.drawImage(stambild(nr), -w * (68 / 136) - b * 0.02, 0, w, y0); c.imageSmoothingEnabled = true; c.globalAlpha = 1; }      // utan utjämning: det går fortare, och barken är mörk nog att tåla det
    c.restore();
  }
  // lövverket ovanför, som lyktan nätt och jämnt når
  if (R > 4) { var r1 = U.rng(5); for (i = 0; i < 16; i++) { var qx = lx + (r1() - 0.5) * R * 2.6, qy = r1() * ly * 0.35, av2 = U.klam(1 - Math.abs(qx - lx) / (R * 1.4), 0, 1); c.fillStyle = 'rgba(' + Math.round(4 + 12 * av2) + ',' + Math.round(7 + 13 * av2) + ',' + Math.round(4 + 5 * av2) + ',1)'; for (var q2 = 0; q2 < 3; q2++) { c.beginPath(); c.ellipse(qx + (r1() - 0.5) * R * 0.22, qy + (r1() - 0.5) * R * 0.06, R * (0.05 + r1() * 0.07), R * (0.02 + r1() * 0.03), (r1() - 0.5) * 1.2, 0, TAU); c.fill(); } } }
  // något som är svartare än natten drar förbi i kanten av skenet
  if (S.skugga.t > 0) { var sx2 = lx + S.skugga.x * R * (1.25 - 0.5 * (0.6 - S.skugga.t)); c.fillStyle = 'rgba(0,0,0,0.9)'; c.beginPath(); c.ellipse(sx2, ly + R * 0.42, R * 0.07, R * 0.13, 0, 0, 6.3); c.fill(); }
  // det man hittar
  var px = lx + R * 0.5, py = ly + R * 0.1;
  if (S.plats === 'mossan' && !S.mossa) {            // en mössa på en gren
    c.strokeStyle = '#0c0d08'; c.lineWidth = Math.max(3, R * 0.014); c.lineCap = 'round'; c.beginPath(); c.moveTo(px + R * 0.34, py - R * 0.3); c.quadraticCurveTo(px + R * 0.1, py - R * 0.2, px - R * 0.12, py - R * 0.2); c.stroke(); c.strokeStyle = 'rgba(120,96,48,0.5)'; c.lineWidth = Math.max(1, R * 0.004); c.beginPath(); c.moveTo(px + R * 0.32, py - R * 0.308); c.quadraticCurveTo(px + R * 0.1, py - R * 0.21, px - R * 0.11, py - R * 0.208); c.stroke();
    c.lineWidth = Math.max(1.5, R * 0.007); c.strokeStyle = '#0c0d08'; c.beginPath(); c.moveTo(px + R * 0.14, py - R * 0.215); c.lineTo(px + R * 0.2, py - R * 0.3); c.moveTo(px - R * 0.05, py - R * 0.2); c.lineTo(px - R * 0.1, py - R * 0.14); c.stroke();
    c.beginPath(); c.moveTo(px - R * 0.085, py - R * 0.13); c.quadraticCurveTo(px - R * 0.09, py - R * 0.2, px, py - R * 0.2); c.quadraticCurveTo(px + R * 0.085, py - R * 0.2, px + R * 0.085, py - R * 0.135); c.closePath(); var mg = c.createLinearGradient(px - R * 0.09, 0, px + R * 0.09, 0); mg.addColorStop(0, '#b03a2e'); mg.addColorStop(1, '#4a1a14'); fyll(c, mg); drag(c, '#0a0604', Math.max(1, R * 0.004));
    c.fillStyle = '#15131a'; c.fillRect(px - R * 0.09, py - R * 0.14, R * 0.18, R * 0.025); c.beginPath(); c.moveTo(px - R * 0.07, py - R * 0.115); c.lineTo(px - R * 0.15, py - R * 0.1); c.lineTo(px - R * 0.06, py - R * 0.1); c.closePath(); c.fill(); c.fillStyle = '#c9a44e'; c.beginPath(); c.arc(px - R * 0.03, py - R * 0.165, R * 0.009, 0, TAU); c.fill();
  }
  if (S.plats === 'gevar') {                        // två gevär, lutade mot ett träd
    [[0, 0], [R * 0.26, R * 0.05]].forEach(function (o) { var gx = px + o[0], gy = py + o[1]; c.lineCap = 'butt'; c.strokeStyle = '#080604'; c.lineWidth = Math.max(3, R * 0.022); c.beginPath(); c.moveTo(gx, gy - R * 0.36); c.lineTo(gx + R * 0.04, gy + R * 0.2); c.stroke(); c.strokeStyle = '#4a3420'; c.lineWidth = Math.max(2, R * 0.016); c.beginPath(); c.moveTo(gx + R * 0.012, gy - R * 0.2); c.lineTo(gx + R * 0.04, gy + R * 0.2); c.stroke(); c.strokeStyle = '#6a6e74'; c.lineWidth = Math.max(1.2, R * 0.009); c.beginPath(); c.moveTo(gx, gy - R * 0.36); c.lineTo(gx + R * 0.012, gy - R * 0.2); c.stroke();
      c.strokeStyle = '#b8bcc2'; c.lineWidth = Math.max(0.8, R * 0.004); c.beginPath(); c.moveTo(gx, gy - R * 0.36); c.lineTo(gx - R * 0.006, gy - R * 0.45); c.stroke(); c.fillStyle = '#3a2816'; c.beginPath(); c.moveTo(gx + R * 0.028, gy + R * 0.1); c.lineTo(gx + R * 0.065, gy + R * 0.12); c.lineTo(gx + R * 0.06, gy + R * 0.205); c.lineTo(gx + R * 0.03, gy + R * 0.2); c.closePath(); c.fill(); });
  }
  if (S.plats === 'bi') {                           // bikupor av urholkade stockar, och honung som lyser
    for (i = 0; i < 4; i++) { var kx = px - R * 0.5 + i * R * 0.13, ky = py + R * 0.36; c.fillStyle = '#0c0906'; c.fillRect(kx + R * 0.012, ky + R * 0.06, R * 0.012, R * 0.05); c.fillRect(kx + R * 0.06, ky + R * 0.06, R * 0.012, R * 0.05);
      var kg = c.createLinearGradient(kx, 0, kx + R * 0.085, 0); kg.addColorStop(0, '#2a1e10'); kg.addColorStop(0.5, '#4a3620'); kg.addColorStop(1, '#17120c'); c.fillStyle = kg; c.fillRect(kx, ky - R * 0.01, R * 0.085, R * 0.075); c.strokeStyle = '#080604'; c.lineWidth = Math.max(1, R * 0.004); c.strokeRect(kx, ky - R * 0.01, R * 0.085, R * 0.075); c.fillStyle = '#080604'; c.beginPath(); c.arc(kx + R * 0.042, ky + R * 0.04, R * 0.01, 0, TAU); c.fill(); c.fillStyle = '#17120c'; c.fillRect(kx - R * 0.008, ky - R * 0.022, R * 0.1, R * 0.014); }
    var ha = 0.55 + 0.2 * Math.sin(t * 2); U.glod(c, px + R * 0.16, py - R * 0.16, R * 0.1, '230,160,40', 0.3 * ha); c.fillStyle = 'rgba(230,160,40,' + ha + ')'; c.beginPath(); c.ellipse(px + R * 0.16, py - R * 0.16, R * 0.02, R * 0.07, 0.1, 0, 6.3); c.fill(); c.fillStyle = 'rgba(255,220,120,' + ha * 0.8 + ')'; c.beginPath(); c.ellipse(px + R * 0.155, py - R * 0.18, R * 0.006, R * 0.03, 0.1, 0, 6.3); c.fill();
  }
  if (S.plats === 'glanta') {
    var ux = lx + R * 0.34, uy = ly + R * 0.56;                       // stubben där gåvan läggs
    var ug = c.createLinearGradient(ux - R * 0.2, 0, ux + R * 0.2, 0); ug.addColorStop(0, '#3a2c1a'); ug.addColorStop(0.6, '#2a2014'); ug.addColorStop(1, '#120d08'); c.fillStyle = ug; c.beginPath(); c.moveTo(ux - R * 0.2, uy); c.lineTo(ux - R * 0.23, uy + R * 0.15); c.quadraticCurveTo(ux, uy + R * 0.18, ux + R * 0.23, uy + R * 0.15); c.lineTo(ux + R * 0.2, uy); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(0,0,0,0.5)'; c.lineWidth = Math.max(1, R * 0.005); for (i = 0; i < 7; i++) { c.beginPath(); c.moveTo(ux - R * 0.17 + i * R * 0.055, uy + R * 0.05); c.lineTo(ux - R * 0.18 + i * R * 0.057, uy + R * 0.15); c.stroke(); }
    c.fillStyle = '#4a3a22'; c.beginPath(); c.ellipse(ux, uy, R * 0.2, R * 0.07, 0, 0, 6.3); c.fill(); c.strokeStyle = 'rgba(26,18,10,0.7)'; c.lineWidth = Math.max(0.8, R * 0.004); for (i = 1; i < 4; i++) { c.beginPath(); c.ellipse(ux - R * 0.02, uy, R * 0.05 * i, R * 0.018 * i, 0, 0, TAU); c.stroke(); }
    if (!S.gett) { c.fillStyle = '#5a4a26'; c.beginPath(); c.ellipse(ux - R * 0.06, uy - R * 0.01, R * 0.05, R * 0.018, 0.3, 0, 6.3); c.fill(); c.strokeStyle = '#2a2010'; c.lineWidth = Math.max(0.8, R * 0.004); c.stroke(); }
    var hx = ux + R * 0.4, hy = uy - R * 0.36;                      // hattkanten och glöden, precis där skenet tar slut
    if (S.glod) { c.fillStyle = 'rgba(70,58,30,0.55)'; c.beginPath(); c.ellipse(hx, hy, R * 0.15, R * 0.035, -0.05, 0, 6.3); c.fill(); c.fillStyle = 'rgba(50,40,20,0.5)'; c.beginPath(); c.ellipse(hx, hy - R * 0.03, R * 0.07, R * 0.05, 0, 3.14, 6.28); c.fill();
      U.glod(c, hx - R * 0.05, hy + R * 0.06, R * 0.07, '255,110,30', 0.5 + 0.4 * Math.sin(t * 1.7)); c.fillStyle = '#ffb060'; c.beginPath(); c.arc(hx - R * 0.05, hy + R * 0.06, Math.max(1.5, R * 0.008), 0, 6.3); c.fill();
      c.strokeStyle = 'rgba(190,196,190,0.14)'; c.lineWidth = Math.max(0.8, R * 0.005); c.lineCap = 'round'; c.beginPath(); c.moveTo(hx - R * 0.05, hy + R * 0.05); for (i = 1; i <= 7; i++) c.lineTo(hx - R * 0.05 + Math.sin(i * 0.9 + t * 1.2) * R * 0.012 * i * 0.5, hy + R * 0.05 - i * R * 0.035); c.stroke(); }
    if (S.handT) { var k = Math.sin(Math.min(1, S.handT) * Math.PI), ax = U.lerp(hx - R * 0.08, ux + R * 0.08, k), ay = U.lerp(hy + R * 0.2, uy - R * 0.02, k); c.strokeStyle = '#1a120a'; c.lineWidth = R * 0.035; c.lineCap = 'round'; c.beginPath(); c.moveTo(hx - R * 0.08, hy + R * 0.2); c.lineTo(ax, ay); c.stroke(); c.fillStyle = '#2a1c10'; c.beginPath(); c.ellipse(ax, ay, R * 0.022, R * 0.016, 0, 0, TAU); c.fill(); }
  }
  // dis som driver genom skenet
  if (R > 4) for (i = 0; i < 3; i++) { var dx = lx + Math.sin(t * 0.13 + i * 1.7) * R * 0.5, dy = ly + R * (0.34 + (i % 3) * 0.14); moln(c, dx, dy, R * 0.5, R * 0.1, 0.05 * tand, '220,206,170'); }
  // lyktans sken och Rojas
  if (R > 4) { U.glod(c, lx + R * 0.1, ly + R * 0.16, R * 1.25, '255,190,110', 0.3 * flim); }
  var rh = Math.max(46, R * 0.52);
  rojas(c, lx - R * 0.04, ly + R * 0.62, rh, R > 4 ? Math.min(1, tand) : 0);
  if (R > 4) { U.glod(c, lx + R * 0.14, ly + R * 0.38, R * 0.22, '255,214,150', 0.85 * flim); lykta(c, lx + R * 0.14, ly + R * 0.38, Math.max(2.4, R * 0.02), true); c.fillStyle = '#ffe9b0'; c.beginPath(); c.arc(lx + R * 0.14, ly + R * 0.38, Math.max(2, R * 0.022), 0, 6.3); c.fill();
    if (S.hand) { c.fillStyle = 'rgba(20,14,8,0.7)'; c.beginPath(); c.arc(lx + R * 0.15, ly + R * 0.385, Math.max(1.2, R * 0.011), 0, 6.3); c.fill(); } }
  // visslingen syns också: svaga bågar från det håll den kommer
  if (S.vis && !M.lugn) { var a = 1 - S.vis.t / 2.4, sd = S.vis.sida, vx = sd ? lx + sd * Math.min(B * 0.46, R * 1.5) : lx, vy = sd ? ly + R * 0.2 : ly + R * 1.05; c.strokeStyle = 'rgba(220,226,210,' + 0.32 * a + ')'; c.lineWidth = 1.5; for (i = 0; i < 3; i++) { c.beginPath(); c.arc(vx, vy, 10 + i * 12 + S.vis.t * 26, sd > 0 ? 2.2 : sd < 0 ? -0.95 : -2.4, sd > 0 ? 4.1 : sd < 0 ? 0.95 : -0.75); c.stroke(); } }
  if (S.slackt) { c.fillStyle = 'rgba(0,0,0,' + S.slackt + ')'; c.fillRect(0, 0, B, H); }
}

var SAGA = {
  id: 'natten', titel: 'The night in the Chaco forest',
  intro: ['A patrol did not come back from the forest. Those on guard heard only a whistle, long and low, and then nothing.', 'Teniente Rojas goes in to fetch them. He goes alone, for nobody else will.'],
  hjalp: ['Read and choose. Nothing is in a hurry, except the lantern.', 'Do listen with the sound on. Everything that is heard is also in the text.', 'There are rules in this forest. Whoever keeps them gets his men back.'],
  start: 'bryn',
  init: function (S, M) {
    S.brott = []; S.vilse = 0; S.olja = 1; S.gang = 0; S.gangNu = 0; S.syrsor = 0; S.plats = 'bryn'; S.tyst = 0; S.glod = 0; S.skugga = { nasta: 7, t: 0, x: 0 };
    S.tobak = Mo.harSak(M.krig, 'tobak');
    var r = U.rng(77), i; S.stammar = []; for (i = 0; i < 46; i++) S.stammar.push({ x: r() * 2400, d: 0.25 + r() * 0.75, b: 0.6 + r() });
    S.stammar.sort(function (a, b) { return a.d - b.d; });
    M.ljud.slinga('syrsor', 4300, 9); M.ljud.slinga('natt', 300, 0.5, 'lowpass');
  },
  rad: function (S) { return S.plats === 'bryn' || S.plats === 'gryning' ? '' : S.olja < 0.45 ? 'The lantern is burning low.' : ''; },
  steg: function (M, dt, S) {
    S.gangNu += (S.gang - S.gangNu) * Math.min(1, dt * 1.4);
    if (S.vis) { S.vis.t += dt; if (S.vis.t > 2.4) S.vis = null; }
    if (S.visVid != null && M.sg.i >= S.visVid && M.sg.tRad > 0.6) { vissla(M, S, S.visSida); S.visVid = null; }
    M.ljud.styrka('syrsor', 0.022 * S.syrsor * (0.7 + 0.3 * Math.sin(M.t * 31)), 0.4); M.ljud.styrka('natt', 0.05, 2);
    S.skugga.nasta -= dt; if (S.skugga.nasta < 0 && S.plats !== 'bryn' && S.plats !== 'gryning') { S.skugga = { nasta: 8 + M.rnd() * 9, t: 0.6, x: M.rnd() < 0.5 ? -1 : 1 }; }
    if (S.skugga.t > 0) S.skugga.t -= dt;
    if (S.handT) S.handT = Math.min(1, S.handT + dt / 3.5);
    if (S.slackt) S.slackt = Math.min(1, S.slackt + dt / 2.2);
    if (S.olja < 0.45 && S.plats !== 'gryning' && Math.floor(M.t * 1.1) !== Math.floor((M.t - dt) * 1.1)) M.ljud.ton(58, 44, 0.16, 'sine', 0.12);
  },
  rita: function (M, c, S) { rita(M, c, S); }
};
SAGA.noder = NODER;
Mo.spel.natten = function (opt) { return Mo.scen(Mo.Saga(SAGA), opt); };
})();
