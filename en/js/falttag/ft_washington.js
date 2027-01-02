/* Fälttåget – Washington 1878 (ft_washington.js). Efterspelet till ett förlorat krig, som ett litet äventyr.

   Paraguay och Argentina har bett USA:s president avgöra vem som äger marken mellan floderna Pilcomayo och Verde.
   Spelaren är löjtnant Rojas, som sändebudet Benjamín Aceval har tagit med som sekreterare, i hög hatt och för trång kostym.
   Hotellrummet (kistorna) → Murder Bay (leta upp Porter Bliss) → mottagningen (ordduell med Argentinas sändebud)
   → språngmarschen till utrikesdepartementet → domen → hem till skolan.

   Det som räddades i kriget (K.kvar i ft_krig.js) avgör vad man har med sig: arkivet ger papper, rösterna och människorna
   gör Bliss lättare att vinna. Den som räddade lite får leta mer i staden. Alla kan vinna.
   opt.kvar = { folk, press, arkiv }; i fritt spel ?moment=washington&m=tomt eller &m=rikt. */
(function () {
'use strict';
var FT = window.FT, Mo = FT.Mo, U = Mo.U;

// Pappren. Var och ett svarar mot en av sändebudets repliker.
var PAPPER = {
  oversattning: 'Bliss\'s English translation',
  vittnen: 'Thirty testimonies from 1782',
  dekret: 'The decree for the Nueva Burdeos colony, 1855',
  karta: 'Du Graty\'s book with a map of the rivers',
  varela: 'Varela\'s words of 1869: victory gives no rights'
};
var ORDNING = ['oversattning', 'vittnen', 'dekret', 'karta', 'varela'];
var REPLIKER = [
  { svar: 'oversattning', t: '– A handsome memorial, señor. Such a pity the judge does not read Spanish.', ratt: 'Aceval lays the translation on the table, page by page. García studies the handwriting for a long time. – Industrious, he says.' },
  { svar: 'vittnen', t: '– The Chaco? Surely none of your people were ever there. Only mosquitoes.', ratt: 'You read out three names from the 1782 file, and what each of them had seen. – And twenty-seven more, you say.' },
  { svar: 'dekret', t: '– The town is ours, you know. It was our soldiers who kept its streets swept.', ratt: 'You hand over the decree. The town was founded as a French colony on Paraguay\'s orders, long before any Argentine soldier set eyes on it. García reads the date twice.' },
  { svar: 'karta', t: '– The confusion is understandable. The rivers seem to move depending on who is drawing.', ratt: 'You unfold the map. The Pilcomayo is where it has always been. An American leans in and follows it with his finger.' },
  { svar: 'varela', t: '– And then the small detail, which I am almost ashamed to mention: we won the war.', ratt: 'You read out what Argentina\'s own foreign minister wrote in 1869: that victory gives the allies no right to settle the borders by themselves. There is complete silence. García bows. – Well played.' }
];

function tre(S) { return S.kv.arkiv >= 3; }
function ansa(S, d) { S.anseende = U.klam(S.anseende + d, 0, 5); }
function har(S, p) { return !!S.papper[p]; }

var NODER = {
  rum: {
    bild: 'rum',
    text: ['Washington, the evening of 26 March 1878. A cheap hotel room on F Street. Through the window you can see the dome of the Capitol, lit up and very large.', 'The envoy Benjamín Aceval sits at the table in his shirtsleeves. – Tomorrow the memorial must be with the Secretary of State, he says. The day after is too late.', '– And the English is not finished. We have a single man in this city who can finish it, and he has every reason to hate us.'],
    val: [{ t: 'Open the chests', gron: true, till: 'kistor' }]
  },
  kistor: {
    bild: 'rum',
    text: function (S) {
      var t = [];
      if (tre(S)) t.push('The chests from the archive. Nearly everything got through: thirty testimonies from 1782, the decree for the colony on the river and a book by du Graty with a fold-out map.');
      else if (S.kv.arkiv >= 1) t.push('One chest. The testimonies from 1782 are there, and the decree for the colony on the river. The map is missing. – There are second-hand bookshops in this city, says Aceval.');
      else t.push('There is no chest. There is a portfolio that Falcón, the archivist, packed from memory, and in it are the testimonies from 1782. The decree and the map are missing.');
      if (S.kv.press >= 1) t.push('At the bottom lies a bundle of leaflets, printed by night in Asunción. Someone has saved them.');
      if (S.kv.folk >= 1) t.push('And a letter from a woman in Caraguatay, to whoever speaks for us. You put it in your inside pocket.');
      t.push('– One more thing, says Aceval, and hands you a top hat. No one must see you in the wrong place. Our good name is the only thing we have brought that is not paper.');
      return t;
    },
    val: [{ t: 'Put on the hat and go out', gron: true, till: 'gatan' }, { t: 'Look in the mirror', om: function (S) { return !S.spegel; }, gor: function (S) { S.spegel = true; }, till: 'spegel' }]
  },
  spegel: {
    bild: 'rum',
    text: ['In the mirror stands a gentleman you have never met. The sleeves stop well short of the wrists, and the collar cuts into your neck. The hat is excellent. The hat is the only thing that is excellent.'],
    val: [{ t: 'Go out', gron: true, till: 'gatan' }]
  },
  gatan: {
    bild: 'gatan',
    text: function (S) {
      var t = S.vidGatan ? [S.svar || 'You are still standing under the gas lamp in Murder Bay.'] : ['Murder Bay, a few blocks from the White House. Gas lamps, gambling dens and gentlemen who do not wish to be recognised. The police prefer to come here in pairs, and preferably not at all.', 'Somewhere here Porter Bliss spends his evenings. He wrote a book about the peoples of the Chaco, and he spent three months in López\'s prison.'];
      S.vidGatan = true; S.svar = null; return t;
    },
    val: [
      { t: 'Ask the newsboy', om: function (S) { return !S.vetDorr; }, till: 'pojken' },
      { t: 'Walk into the gambling house by the front door', om: function (S) { return !S.framme; }, till: 'stora' },
      { t: 'Knock on the kitchen door in the alley', om: function (S) { return S.vetDorr; }, till: 'koket' },
      { t: 'Play a round of three-card monte in the street', om: function (S) { return !S.spelat && S.pengar > 0; }, gor: function (S) { S.spelat = true; S.pengar -= 1; ansa(S, -1); S.svar = 'The queen was in the middle. Then she wasn\'t. A dollar poorer, you hear someone say: – Look, a diplomat.'; }, till: 'gatan' },
      { t: 'Go to the second-hand bookshop', om: function (S) { return !har(S, 'karta'); }, till: 'bocker' }
    ]
  },
  pojken: {
    bild: 'gatan',
    text: ['A boy with evening papers under his arm sizes you up from the hat down. – The tall one who talks funny languages? That costs a dollar, mister. Or a good story.'],
    val: [
      { t: 'Give him a dollar', om: function (S) { return S.pengar > 0; }, gor: function (S) { S.pengar -= 1; S.vetDorr = true; S.svar = '– The back room of the gambling house. Go through the alley to the kitchen door. He only opens for people who talk as funny as he does.'; }, till: 'gatan' },
      { t: 'Tell him about the canoes that took on an ironclad', gor: function (S) { S.vetDorr = true; S.svar = 'The boy listens open-mouthed. – You made that up, he says. But he pays: – The kitchen door in the alley. He only opens for people who talk as funny as he does.'; }, till: 'gatan' }
    ]
  },
  bocker: {
    bild: 'bocker',
    text: ['The bookshop never quite closes. Behind the counter an old man sleeps among atlases. There it is: du Graty\'s book on Paraguay, with the map still in it. – Two dollars, he says without opening his eyes.'],
    val: [
      { t: 'Pay two dollars', om: function (S) { return S.pengar >= 2; }, gor: function (S) { S.pengar -= 2; S.papper.karta = 1; S.svar = 'You have the map. It smells of cellar, and the rivers are in the right places.'; }, till: 'gatan' },
      { t: 'Ask to pay once the verdict is in', om: function (S) { return S.pengar < 2; }, gor: function (S) { ansa(S, -1); S.papper.karta = 1; S.svar = 'He opens one eye. – A country that shops on credit, he says, but hands you the book. People will hear of it.'; }, till: 'gatan' },
      { t: 'Go back out', till: 'gatan' }
    ]
  },
  stora: {
    bild: 'salong',
    vid: function (S) { S.framme = true; ansa(S, -1); },
    text: ['You walk in under the lamp with the bull\'s head. A gentleman with a notebook sees the hat, sees you, and licks his pencil. Tomorrow some column will say that Paraguay plays cards.', 'At the far end, at a table by himself, a tall man sits correcting proofs.'],
    val: [{ t: 'Walk up to him', gron: true, till: 'bliss' }]
  },
  koket: {
    bild: 'grand',
    text: ['The kitchen door in the alley has a hatch at eye level. You knock. The hatch opens and a tired eye looks at you.'],
    val: [
      { t: '”Good evening, sir.”', till: 'nej' },
      { t: '”Mba’éichapa, karai?”', gron: true, gor: function (S) { S.smog = true; }, till: 'bliss' },
      { t: 'Go back to the street', till: 'gatan' }
    ]
  },
  nej: {
    bild: 'grand',
    text: ['– We\'re closed, says the eye, and the hatch slams shut.'],
    val: [{ t: 'Knock again', till: 'koket' }, { t: 'Go back to the street', till: 'gatan' }]
  },
  bliss: {
    bild: 'bliss',
    text: function (S) {
      var t = [];
      if (S.smog) { t.push('The eye goes still. Then the bolt is drawn back. – It has been ten years since anyone greeted me like that, says Porter Bliss.'); S.smog = false; }
      if (S.svar) { t.push(S.svar); S.svar = null; }
      else t.push('– Paraguay, he says, and puts down his pencil. Your marshal kept me locked up for three months and had it tortured out of me that I was a spy. Why should I do anything for his country?');
      return t;
    },
    val: [
      { t: '”The marshal was misunderstood.”', om: function (S) { return !S.forsvarat; }, gor: function (S) { S.forsvarat = true; S.svar = 'He gets to his feet. – Did I misunderstand the rope? You sit in silence until he sits down again. It takes a good while.'; }, till: 'bliss' },
      { t: '”Write the truth about him. Including what was done to you.”', gron: true, gor: function (S) { S.hur = 'sanningen'; }, till: 'ja' },
      { t: 'Lay the leaflets from Asunción on the table', om: function (S) { return S.kv.press >= 1; }, gron: true, gor: function (S) { S.hur = 'lappar'; }, till: 'ja' },
      { t: 'Read the woman\'s letter aloud', om: function (S) { return S.kv.folk >= 1; }, gron: true, gor: function (S) { S.hur = 'brev'; }, till: 'ja' }
    ]
  },
  ja: {
    bild: 'bliss',
    vid: function (S) { S.papper.oversattning = 1; S.papper.varela = 1; if (!har(S, 'dekret')) { S.papper.dekret = 1; S.anteckning = true; } },
    text: function (S) {
      var t = [S.hur === 'lappar' ? 'He holds a leaflet up to the lamp. – Set by hand, he says. With lead from bullets. So there were people at home who stood up to him.' : S.hur === 'brev' ? 'The letter is about a well, some seed corn and two sons. He listens with his hand over his eyes. When you finish, he stays like that.' : '– That too? he says. – That first, you say. He looks at you for a long time, and you look back.', '– Get out your papers. We have until dawn.', 'Towards morning he pulls a yellowed cutting out of his wallet. – Argentina\'s own foreign minister, 1869. Save it until someone really deserves it.'];
      if (S.anteckning) t.push('From a trunk he takes his old notes from Asunción. In them is the decree for the colony on the river, copied out word for word.');
      return t;
    },
    val: [{ t: 'To the reception', gron: true, till: 'mottagning' }]
  },
  mottagning: {
    bild: 'sal',
    text: ['The next afternoon. A reception under chandeliers, and the State Department closes in a few hours. Aceval has to show himself here. To leave too early would be to admit the hurry.', 'Argentina\'s envoy, Dr Manuel García, comes to meet you with two glasses and a very friendly smile. He knows what time it is.'],
    val: [{ t: 'Bow', gron: true, till: 'duell0' }]
  }
};
// Duellen: en nod per replik
REPLIKER.forEach(function (r, i) {
  NODER['duell' + i] = {
    bild: 'sal',
    text: function (S) { var t = []; if (S.svar) { t.push(S.svar); S.svar = null; } t.push(r.t); return t; },
    val: function (S) {
      var nasta = i < REPLIKER.length - 1 ? 'duell' + (i + 1) : 'sista';
      var v = ORDNING.filter(function (p) { return har(S, p) && !S.lagt[p]; }).map(function (p) {
        return { t: PAPPER[p], till: nasta, gor: function (S) { if (p === r.svar) { S.lagt[p] = 1; S.svar = r.ratt; S.traff++; M_LJUD(true); } else { ansa(S, -1); S.svar = 'You hand over the wrong paper. García reads it politely, turns it over and gives it back. Someone titters behind a fan.'; M_LJUD(false); } } };
      });
      v.push({ t: 'Smile politely and say nothing', till: nasta, gor: function (S) { ansa(S, -1); S.svar = 'You smile. García smiles more broadly. The silence becomes his.'; M_LJUD(false); } });
      return v;
    }
  };
});
var ljudM = null;
function M_LJUD(bra) { if (ljudM) ljudM.ljud[bra ? 'bra' : 'illa'](); }

NODER.sista = {
  bild: 'sal',
  text: function (S) { var t = [S.svar]; S.svar = null; t.push('The clock on the wall strikes. Aceval goes white about the lips and shoves the bundle into your arms. – Run, lieutenant.'); return t; },
  val: [{ t: 'Run!', gron: true, till: 'sprang' }]
};
NODER.sprang = {
  bild: 'sprang',
  vid: function (S) { S.lopp = { x: 0, y: 0, vy: 0, stank: 0, nasta: 0, blink: 0 }; },
  text: ['Pennsylvania Avenue after the rain. Tap to jump the puddles.'],
  val: [{ t: 'Jump', gron: true, gor: function (S) { hoppa(S); } }]
};
NODER.framme = {
  bild: 'framme',
  vid: function (S) { if (S.lopp && S.lopp.stank >= 3) ansa(S, -1); },
  text: function (S) {
    var s = S.lopp ? S.lopp.stank : 0;
    return [s >= 3 ? 'You come through the door muddy to the knees with your hat in your hand. The doorkeeper looks at the floor, then at you.' : s ? 'You come through the door with a few splashes on your trousers and your hat still with you.' : 'You come through the door dry, straight-backed and with your hat on. The doorkeeper holds the next door for you.', 'The clerk stamps the bundle. 27 March 1878. One day to spare.', 'After that there is nothing to do but wait.'];
  },
  val: [{ t: 'Wait seven months', gron: true, till: function (S) { return S.anseende > 0 ? 'dom' : 'forlorat'; } }]
};
NODER.dom = {
  bild: 'dom',
  vid: function (S) { M_LJUD(true); },
  text: ['12 November 1878. President Rutherford B. Hayes has read the papers of both sides.', 'The land between the Pilcomayo and the Verde, with Villa Occidental, goes to the Republic of Paraguay.', 'Aceval reads the telegram once more. Then he sits down on the kerb in his finest clothes, and stays there.'],
  val: [{ t: 'Travel home', gron: true, till: 'hem' }]
};
NODER.forlorat = {
  bild: 'dom',
  text: ['12 November 1878. In your attempt no one took you seriously. The laughter at the reception followed the papers all the way into the White House, and Argentina gets to keep the town.', 'That is not how it went in reality.'],
  slut: function () { return { grad: 'nederlag', rubrik: 'Washington 1878', rader: ['The country\'s good name ran out before the judge had time to read.'] }; }
};
NODER.hem = {
  bild: 'skolan',
  text: ['Asunción. The chests are loaded onto an ox cart and driven to the Colegio Nacional, the school that opened in the midst of the ruins.', 'A teacher carries them in one at a time. Some boys and a girl stand in the doorway and want to know what is inside. – That we exist, you say, and then think it sounded too solemn.', 'At Curupaytí you won a day. In Washington you won something that still stands.'],
  val: [{ t: 'Take off the hat', gron: true, till: 'slutet' }]
};
NODER.slutet = {
  bild: 'skolan',
  text: ['In 1889 the country\'s first university opens.'],
  slut: function (S) {
    var g = S.anseende >= 5 ? 'lysande' : S.anseende >= 3 ? 'seger' : 'taktisk';
    return { grad: g, rubrik: 'Washington 1878', data: { anseende: S.anseende, traff: S.traff }, rader: [
      g === 'lysande' ? 'You won, and no one in the city can say a bad word about how.' : g === 'seger' ? 'You won. A bit of gossip goes along into the columns.' : 'You won, by the skin of your teeth and with laughter following you.',
      'True: the arbitration, the deadline, the translation that was not finished, the testimonies from 1782, Varela\'s words, Bliss\'s imprisonment and the fact that he translated for the State Department.',
      'Invented: that Rojas was there, that Bliss was living in Washington just then, the meeting in Murder Bay, the lines spoken at the reception and that the chests ended up at the school.',
      'The peoples who lived between the rivers were never asked by either side.'
    ] };
  }
};

// ═════════ Språngmarschen ═════════
var HINDER = [2.2, 3.9, 5.4, 7.3, 8.6, 10.4], MAL = 12, FART = 0.95;      // avstånd i löpsekunder
function hoppa(S) { var l = S.lopp; if (l && l.y <= 0) l.vy = 3.4; }
function lopsteg(M, dt, S) {
  var l = S.lopp; if (!l || M.sg.nod !== 'sprang') return;
  if (M.paus) return;
  l.x += dt * FART; l.vy -= 10.5 * dt; l.y = Math.max(0, l.y + l.vy * dt); if (l.y <= 0) l.vy = 0; l.blink = Math.max(0, l.blink - dt);
  var h = HINDER[l.nasta];
  if (h != null && l.x >= h) { if (l.y < 0.16) { l.stank++; l.blink = 0.5; M.ljud.plask(0.8); } l.nasta++; }
  if (l.x >= MAL) M.sg.ga('framme');
}

// ═════════ Bilderna ═════════
// På en liggande telefon står bilden till vänster och texten till höger
function bredvid(M) { return !M.portratt && M.H < 520; }
function yta(M) { if (bredvid(M)) { var bb = M.B * 0.46 - 12, hh = Math.min(M.H - 62, bb / 1.15); return { x: 10, y: 52 + (M.H - 62 - hh) / 2, b: bb, h: hh }; } var y0 = 52, h = (M.portratt ? M.H * 0.46 : M.H * 0.46) - y0, b = Math.min(M.B - 12, h * 1.8); return { x: (M.B - b) / 2, y: y0, b: b, h: h }; }
function ruta(c, x, y, b, h, f) { c.fillStyle = f; c.fillRect(x, y, b, h); }
function cirkel(c, x, y, r, f) { c.fillStyle = f; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
// En människa. y är fötterna, h hela höjden. o: rock, byxor, hud, har, hatt ('hog', 'keps', 'polis'), skagg, trang, steg
function folk(c, x, y, h, o) {
  var s = h / 100, st = o.steg || 0; c.save(); c.translate(x, y); c.scale(s, s); c.lineCap = 'round';
  c.strokeStyle = o.byxor || '#23232a'; c.lineWidth = 9; c.beginPath(); c.moveTo(-6, -40); c.lineTo(-7 - st * 12, -3); c.moveTo(6, -40); c.lineTo(7 + st * 12, -3); c.stroke();
  c.fillStyle = o.rock; c.beginPath(); c.moveTo(-14, -76); c.lineTo(14, -76); c.lineTo(15, -36); c.lineTo(-15, -36); c.closePath(); c.fill();
  c.strokeStyle = o.rock; c.lineWidth = 7.5; c.beginPath(); c.moveTo(-13, -72); c.lineTo(-19 + st * 9, -48); c.moveTo(13, -72); c.lineTo(19 - st * 9, -48); c.stroke();
  if (o.trang) { c.strokeStyle = o.hud || '#b98a66'; c.lineWidth = 5; c.beginPath(); c.moveTo(-19 + st * 9, -47); c.lineTo(-20.5 + st * 10, -41); c.moveTo(19 - st * 9, -47); c.lineTo(20.5 - st * 10, -41); c.stroke(); }
  c.fillStyle = '#e8e2d2'; c.beginPath(); c.moveTo(-5, -76); c.lineTo(5, -76); c.lineTo(0, -62); c.fill();
  cirkel(c, 0, -85, 9.5, o.hud || '#b98a66');
  c.fillStyle = o.har || '#1c1410'; c.beginPath(); c.arc(0, -87, 9.8, 3.25, 6.18); c.fill();
  if (o.skagg) { c.beginPath(); c.arc(0, -82, 7, 0.2, 2.94); c.fill(); }
  if (o.hatt === 'hog') { ruta(c, -13, -96, 26, 3.5, '#15151a'); ruta(c, -8.5, -116, 17, 21, '#15151a'); ruta(c, -8.5, -101, 17, 3.5, '#5a1f1f'); }
  else if (o.hatt === 'keps') { ruta(c, -10, -97, 19, 6, '#6a5a44'); ruta(c, 5, -93, 9, 2.5, '#6a5a44'); }
  else if (o.hatt === 'polis') { ruta(c, -10, -101, 20, 10, '#1c2440'); ruta(c, -12, -92, 24, 2.5, '#0e1220'); cirkel(c, 0, -96, 2.2, '#d8b860'); }
  c.restore();
}
var ROJAS = { rock: '#2b2630', hatt: 'hog', trang: true };
function lykta(c, x, y, h, t) { ruta(c, x - 2, y - h, 4, h, '#15151a'); U.glod(c, x, y - h, h * 0.75 * (0.94 + 0.06 * Math.sin(t * 7 + x)), '255,200,120', 0.42); cirkel(c, x, y - h, h * 0.055, '#ffe2a0'); }
function golv(c, a, vagg, mark, y) { ruta(c, a.x, a.y, a.b, a.h, vagg); ruta(c, a.x, a.y + a.h * y, a.b, a.h * (1 - y), mark); }
function kupol(c, x, y, r, f) { c.fillStyle = f; c.fillRect(x - r * 1.9, y, r * 3.8, r * 0.7); c.fillRect(x - r, y - r * 0.55, r * 2, r * 0.6); c.beginPath(); c.arc(x, y - r * 0.5, r * 0.8, 3.14, 6.28); c.fill(); c.fillRect(x - r * 0.12, y - r * 1.75, r * 0.24, r * 0.5); }

var RITA = {
  rum: function (c, a, t) {
    var H = a.h, fy = a.y + H * 0.94; golv(c, a, '#3c2c24', '#2a1c12', 0.8);
    for (var i = 0; i < 14; i++) ruta(c, a.x + i * a.b / 14, a.y, 2, H * 0.8, 'rgba(255,220,170,0.05)');
    var fx = a.x + a.b * 0.07, fb = a.b * 0.26, fh = H * 0.46; ruta(c, fx, a.y + H * 0.1, fb, fh, '#18223c'); kupol(c, fx + fb * 0.5, a.y + H * 0.1 + fh * 0.72, fb * 0.16, '#d8d2c0'); c.strokeStyle = '#6a4a2a'; c.lineWidth = 4; c.strokeRect(fx, a.y + H * 0.1, fb, fh); c.beginPath(); c.moveTo(fx + fb / 2, a.y + H * 0.1); c.lineTo(fx + fb / 2, a.y + H * 0.1 + fh); c.stroke();
    var bx = a.x + a.b * 0.56; ruta(c, bx, a.y + H * 0.64, a.b * 0.24, H * 0.05, '#5a3c22'); ruta(c, bx + 6, a.y + H * 0.69, 5, H * 0.25, '#5a3c22'); ruta(c, bx + a.b * 0.24 - 11, a.y + H * 0.69, 5, H * 0.25, '#5a3c22'); ruta(c, bx + a.b * 0.04, a.y + H * 0.61, a.b * 0.1, H * 0.03, '#eee6d0');
    U.glod(c, bx + a.b * 0.18, a.y + H * 0.55, H * 0.7, '255,190,110', 0.4); cirkel(c, bx + a.b * 0.18, a.y + H * 0.57, H * 0.03, '#ffd070'); ruta(c, bx + a.b * 0.17, a.y + H * 0.59, a.b * 0.02, H * 0.05, '#8a7444');
    folk(c, bx + a.b * 0.13, fy, H * 0.6, { rock: '#d8d2c0', skagg: true });
    var kx = a.x + a.b * 0.34; for (i = 0; i < 2; i++) { var ky = a.y + H * (0.78 - i * 0.13), kb = a.b * (0.17 - i * 0.02); ruta(c, kx + i * 6, ky, kb, H * 0.13, '#6a4422'); ruta(c, kx + i * 6, ky + H * 0.03, kb, 3, '#2a2a2a'); ruta(c, kx + i * 6 + kb / 2 - 4, ky + H * 0.02, 8, H * 0.04, '#c9a44e'); }
    folk(c, a.x + a.b * 0.9, fy, H * 0.68, ROJAS);
  },
  gatan: function (c, a, t) {
    var H = a.h, fy = a.y + H * 0.93, i, j; var g = c.createLinearGradient(0, a.y, 0, a.y + H); g.addColorStop(0, '#0e1226'); g.addColorStop(1, '#2a2432'); ruta(c, a.x, a.y, a.b, H, g);
    kupol(c, a.x + a.b * 0.86, a.y + H * 0.3, H * 0.09, '#7a7a90');
    [[0, 0.24, 0.62, '#33241f'], [0.25, 0.4, 0.74, '#3e2a24'], [0.68, 0.32, 0.54, '#2c2428']].forEach(function (k) { var x = a.x + a.b * k[0], b = a.b * k[1], h = H * k[2], y = a.y + H * 0.82 - h; ruta(c, x, y, b, h, k[3]); for (i = 0; i < 3; i++) for (j = 0; j < 2; j++) ruta(c, x + b * (0.12 + i * 0.3), y + h * (0.12 + j * 0.28), b * 0.16, h * 0.16, (i * 3 + j + Math.round(k[0] * 9)) % 4 ? '#e8b45a' : '#1a1418'); });
    ruta(c, a.x, a.y + H * 0.82, a.b, H * 0.18, '#1c1a1e');
    var dx = a.x + a.b * 0.4; ruta(c, dx, a.y + H * 0.5, a.b * 0.1, H * 0.32, '#f0c060'); U.glod(c, dx + a.b * 0.05, a.y + H * 0.6, H * 0.5, '255,180,90', 0.35);
    ruta(c, dx - a.b * 0.12, a.y + H * 0.38, a.b * 0.34, H * 0.09, '#5a1f1f'); c.fillStyle = '#f0d48a'; c.font = Math.max(9, H * 0.06) + 'px Georgia, serif'; c.textAlign = 'center'; c.fillText('BULL’S HEAD', dx + a.b * 0.05, a.y + H * 0.445);
    lykta(c, a.x + a.b * 0.2, fy, H * 0.52, t); lykta(c, a.x + a.b * 0.74, fy, H * 0.52, t);
    folk(c, a.x + a.b * 0.14, fy, H * 0.34, { rock: '#5a4a38', hatt: 'keps', byxor: '#3a3028' }); ruta(c, a.x + a.b * 0.16, fy - H * 0.2, a.b * 0.035, H * 0.07, '#e8e2d2');
    folk(c, a.x + a.b * 0.9, fy, H * 0.52, { rock: '#1c2440', hatt: 'polis' });
    folk(c, a.x + a.b * 0.7, fy, H * 0.54, ROJAS);
  },
  grand: function (c, a, t) {
    var H = a.h, fy = a.y + H * 0.93, i, j; golv(c, a, '#2a1c1a', '#16120f', 0.86);
    for (j = 0; j < 9; j++) for (i = 0; i < 12; i++) ruta(c, a.x + (i + (j % 2) * 0.5) * a.b / 12, a.y + j * H * 0.096, a.b / 12 - 2, H * 0.096 - 2, (i * 5 + j) % 3 ? '#3a2420' : '#42291f');
    var dx = a.x + a.b * 0.42; ruta(c, dx, a.y + H * 0.28, a.b * 0.17, H * 0.65, '#3a2a1a'); ruta(c, dx + a.b * 0.04, a.y + H * 0.42, a.b * 0.09, H * 0.08, '#e8b45a'); cirkel(c, dx + a.b * 0.085, a.y + H * 0.46, H * 0.022, '#2a1810'); cirkel(c, dx + a.b * 0.15, a.y + H * 0.64, H * 0.016, '#c9a44e');
    lykta(c, a.x + a.b * 0.18, fy, H * 0.6, t); ruta(c, a.x + a.b * 0.76, fy - H * 0.2, a.b * 0.1, H * 0.2, '#4a3620');
    folk(c, a.x + a.b * 0.66, fy, H * 0.62, ROJAS);
  },
  bliss: function (c, a, t) {
    var H = a.h, fy = a.y + H * 0.96; golv(c, a, '#2c2018', '#1c140e', 0.84); var lx = a.x + a.b * 0.5;
    ruta(c, lx - 1, a.y, 2, H * 0.2, '#15151a'); U.glod(c, lx, a.y + H * 0.24, H * 0.9, '255,190,110', 0.4 + 0.03 * Math.sin(t * 8)); cirkel(c, lx, a.y + H * 0.24, H * 0.035, '#ffe2a0');
    folk(c, a.x + a.b * 0.28, fy, H * 0.72, { rock: '#4a4438', skagg: true, har: '#6a5a4a', hud: '#d8b090' }); folk(c, a.x + a.b * 0.72, fy, H * 0.72, ROJAS);
    ruta(c, a.x + a.b * 0.3, a.y + H * 0.66, a.b * 0.4, H * 0.07, '#5a3c22'); ruta(c, a.x + a.b * 0.33, a.y + H * 0.73, 6, H * 0.23, '#4a3018'); ruta(c, a.x + a.b * 0.66, a.y + H * 0.73, 6, H * 0.23, '#4a3018');
    for (var i = 0; i < 4; i++) ruta(c, a.x + a.b * (0.35 + i * 0.08), a.y + H * (0.635 + (i % 2) * 0.012), a.b * 0.06, H * 0.028, '#eee6d0');
  },
  salong: function (c, a, t) {
    var H = a.h, fy = a.y + H * 0.96; golv(c, a, '#3a1c1a', '#241410', 0.84);
    var ox = a.x + a.b * 0.5, oy = a.y + H * 0.2; c.strokeStyle = '#e8e2d2'; c.lineWidth = 4; c.beginPath(); c.arc(ox - H * 0.09, oy - H * 0.04, H * 0.07, 1.4, 3.9); c.stroke(); c.beginPath(); c.arc(ox + H * 0.09, oy - H * 0.04, H * 0.07, 5.5, 8); c.stroke(); cirkel(c, ox, oy, H * 0.055, '#d8d2c0');
    [0.18, 0.82].forEach(function (k) { U.glod(c, a.x + a.b * k, a.y + H * 0.3, H * 0.6, '255,180,90', 0.4); cirkel(c, a.x + a.b * k, a.y + H * 0.3, H * 0.025, '#ffe2a0'); });
    folk(c, a.x + a.b * 0.16, fy, H * 0.62, { rock: '#3a4a3a', hatt: 'keps' }); folk(c, a.x + a.b * 0.34, fy, H * 0.66, ROJAS); folk(c, a.x + a.b * 0.62, fy, H * 0.58, { rock: '#5a4a38', skagg: true }); folk(c, a.x + a.b * 0.82, fy, H * 0.6, { rock: '#4a4438', skagg: true, har: '#6a5a4a', hud: '#d8b090' });
    ruta(c, a.x + a.b * 0.52, a.y + H * 0.72, a.b * 0.2, H * 0.06, '#1f4a32');
  },
  bocker: function (c, a, t) {
    var H = a.h, fy = a.y + H * 0.96, i, j; golv(c, a, '#2a2016', '#1a130c', 0.86);
    for (j = 0; j < 4; j++) { var y = a.y + H * (0.06 + j * 0.2); ruta(c, a.x, y + H * 0.16, a.b, 4, '#5a3c22'); for (i = 0; i < 34; i++) { var h = H * (0.11 + ((i * 7 + j * 3) % 5) * 0.01); ruta(c, a.x + i * a.b / 34 + 1, y + H * 0.16 - h, a.b / 34 - 2, h, ['#5a2a22', '#28402c', '#2a3450', '#6a5a2a'][(i * 3 + j) % 4]); } }
    folk(c, a.x + a.b * 0.22, a.y + H * 1.06, H * 0.62, { rock: '#4a4438', skagg: true, har: '#d8d4cc', hud: '#d8b090' }); ruta(c, a.x + a.b * 0.08, a.y + H * 0.74, a.b * 0.32, H * 0.22, '#4a3018');
    folk(c, a.x + a.b * 0.68, fy, H * 0.7, ROJAS); U.glod(c, a.x + a.b * 0.36, a.y + H * 0.6, H * 0.6, '255,190,110', 0.35);
  },
  sal: function (c, a, t) {
    var H = a.h, fy = a.y + H * 0.95, i, k; golv(c, a, '#d8c9a4', '#6a3a2a', 0.76);
    for (i = 0; i < 5; i++) ruta(c, a.x + a.b * (0.04 + i * 0.2), a.y + H * 0.1, a.b * 0.1, H * 0.54, '#7a2a2a');
    for (k = 0; k < 2; k++) { var cx = a.x + a.b * (0.3 + k * 0.4); ruta(c, cx - 1, a.y, 2, H * 0.1, '#8a7444'); U.glod(c, cx, a.y + H * 0.16, H * 0.4, '255,225,150', 0.55); for (i = -3; i <= 3; i++) cirkel(c, cx + i * H * 0.035, a.y + H * (0.14 + Math.abs(i) * -0.008), H * 0.012, i % 2 || Math.sin(t * 3 + i + k) > 0.6 ? '#fff6d8' : '#f0d48a'); }
    folk(c, a.x + a.b * 0.1, fy, H * 0.52, { rock: '#15151a' }); folk(c, a.x + a.b * 0.92, fy, H * 0.5, { rock: '#23232a', skagg: true, hud: '#d8b090' });
    folk(c, a.x + a.b * 0.22, fy, H * 0.62, { rock: '#23232a', skagg: true }); folk(c, a.x + a.b * 0.37, fy, H * 0.66, ROJAS);
    var gx = a.x + a.b * 0.66; folk(c, gx, fy, H * 0.68, { rock: '#15151a', har: '#3a342e', hud: '#d8a880' }); ruta(c, gx - H * 0.04, fy - H * 0.56, H * 0.08, H * 0.012, '#3a342e'); ruta(c, gx - H * 0.17, fy - H * 0.33, H * 0.022, H * 0.035, '#e8d890'); ruta(c, gx - H * 0.23, fy - H * 0.33, H * 0.022, H * 0.035, '#e8d890');
  },
  sprang: function (c, a, t, S) {
    var H = a.h, l = S.lopp || { x: 0, y: 0, stank: 0, blink: 0 }, mark = a.y + H * 0.82, i, px = a.x + a.b * 0.24, sk = a.b * 0.34;
    var g = c.createLinearGradient(0, a.y, 0, mark); g.addColorStop(0, '#7a8aa4'); g.addColorStop(1, '#d8c8a8'); ruta(c, a.x, a.y, a.b, H, g);
    kupol(c, a.x + a.b * (0.9 - l.x / MAL * 0.25), a.y + H * 0.5, H * 0.1, '#8a8894');
    for (i = 0; i < 12; i++) { var hx = a.x + ((i * a.b * 0.24 - l.x * sk * 0.4) % (a.b * 1.44) + a.b * 1.44) % (a.b * 1.44) - a.b * 0.22, hh = H * (0.26 + (i % 3) * 0.07); ruta(c, hx, mark - hh, a.b * 0.18, hh, i % 2 ? '#8a5a46' : '#a07a5a'); for (var j = 0; j < 3; j++) ruta(c, hx + a.b * (0.02 + j * 0.055), mark - hh * 0.75, a.b * 0.03, hh * 0.24, '#3a2c28'); }
    ruta(c, a.x, mark, a.b, a.y + H - mark, '#6a5a48');
    var dx = px + (MAL - l.x) * sk; if (dx < a.x + a.b + 20) { ruta(c, dx, mark - H * 0.6, a.b * 0.3, H * 0.6, '#c9c0aa'); for (i = 0; i < 4; i++) ruta(c, dx + a.b * (0.02 + i * 0.07), mark - H * 0.52, a.b * 0.022, H * 0.52, '#e8e2d2'); ruta(c, dx + a.b * 0.13, mark - H * 0.3, a.b * 0.05, H * 0.3, '#3a2a1c'); }
    HINDER.forEach(function (h, n) { var x = px + (h - l.x) * sk; if (x < a.x - 30 || x > a.x + a.b + 30) return; c.fillStyle = '#3e4a5a'; c.beginPath(); c.ellipse(x, mark + H * 0.035, sk * 0.11, H * 0.028, 0, 0, 7); c.fill(); c.fillStyle = 'rgba(210,225,240,0.5)'; c.beginPath(); c.ellipse(x - sk * 0.03, mark + H * 0.028, sk * 0.04, H * 0.007, 0, 0, 7); c.fill(); });
    var y = mark + H * 0.03 - l.y * H * 0.5; folk(c, px, y, H * 0.48, { rock: ROJAS.rock, hatt: 'hog', trang: true, steg: l.y > 0 ? 0.8 : Math.sin(l.x * 17) }); ruta(c, px + H * 0.05, y - H * 0.29, H * 0.1, H * 0.07, '#eee6d0');
    if (l.blink > 0) for (i = 0; i < 9; i++) cirkel(c, px + (i - 4) * H * 0.025, mark - H * 0.1 * l.blink * (1 + (i % 3)), H * 0.012, '#4a5568');
    ruta(c, a.x + a.b * 0.1, a.y + H * 0.93, a.b * 0.8, 5, 'rgba(0,0,0,0.35)'); ruta(c, a.x + a.b * 0.1, a.y + H * 0.93, a.b * 0.8 * U.klam(l.x / MAL, 0, 1), 5, '#f0d48a');
  },
  framme: function (c, a, t, S) {
    var H = a.h, fy = a.y + H * 0.94; golv(c, a, '#b9ae94', '#5a4a3a', 0.8); for (var i = 0; i < 4; i++) { ruta(c, a.x + a.b * (0.05 + i * 0.26), a.y + H * 0.05, a.b * 0.07, H * 0.75, '#d8d0bc'); }
    folk(c, a.x + a.b * 0.68, fy, H * 0.6, { rock: '#3a3a34', skagg: true, hud: '#d8b090' }); ruta(c, a.x + a.b * 0.52, a.y + H * 0.62, a.b * 0.34, H * 0.32, '#4a3018'); ruta(c, a.x + a.b * 0.57, a.y + H * 0.575, a.b * 0.09, H * 0.045, '#eee6d0');
    folk(c, a.x + a.b * 0.34, fy, H * 0.7, ROJAS); if (S.lopp && S.lopp.stank >= 3) ruta(c, a.x + a.b * 0.34 - H * 0.08, fy - H * 0.14, H * 0.16, H * 0.14, 'rgba(90,70,45,0.75)');
  },
  dom: function (c, a, t) {
    var H = a.h; ruta(c, a.x, a.y, a.b, H, '#e6d8b4');
    var x = function (k) { return a.x + a.b * k; }, y = function (k) { return a.y + H * k; };
    // floderna: Paraguayfloden uppifrån och ner, Verde i norr och Pilcomayo i söder
    c.fillStyle = 'rgba(120,160,90,0.55)'; c.beginPath(); c.moveTo(x(0.08), y(0.24)); c.bezierCurveTo(x(0.3), y(0.18), x(0.45), y(0.34), x(0.66), y(0.3)); c.lineTo(x(0.74), y(0.72)); c.bezierCurveTo(x(0.5), y(0.6), x(0.35), y(0.62), x(0.08), y(0.5)); c.closePath(); c.fill();
    c.strokeStyle = '#4a6a9a'; c.lineCap = 'round'; c.lineWidth = 3; c.beginPath(); c.moveTo(x(0.08), y(0.24)); c.bezierCurveTo(x(0.3), y(0.18), x(0.45), y(0.34), x(0.66), y(0.3)); c.stroke(); c.beginPath(); c.moveTo(x(0.08), y(0.5)); c.bezierCurveTo(x(0.35), y(0.62), x(0.5), y(0.6), x(0.74), y(0.72)); c.stroke(); c.lineWidth = 6; c.beginPath(); c.moveTo(x(0.62), y(0.04)); c.bezierCurveTo(x(0.72), y(0.35), x(0.62), y(0.5), x(0.74), y(0.72)); c.bezierCurveTo(x(0.8), y(0.82), x(0.72), y(0.92), x(0.76), y(0.98)); c.stroke();
    c.fillStyle = '#3a2c1c'; c.font = 'italic ' + Math.max(11, H * 0.065) + 'px Georgia, serif'; c.textAlign = 'center'; c.fillText('Verde', x(0.28), y(0.17)); c.fillText('Pilcomayo', x(0.26), y(0.68)); c.fillText('Paraguay', x(0.85), y(0.46));
    cirkel(c, x(0.66), y(0.54), 4, '#7a2a22'); c.fillText('Villa Occidental', x(0.47), y(0.52)); cirkel(c, x(0.76), y(0.77), 5, '#3a2c1c'); c.fillText('Asunción', x(0.87), y(0.79));
  },
  skolan: function (c, a, t) {
    var H = a.h, fy = a.y + H * 0.94, i; var g = c.createLinearGradient(0, a.y, 0, a.y + H); g.addColorStop(0, '#6a7aa8'); g.addColorStop(0.55, '#f0b878'); g.addColorStop(0.8, '#f8dca0'); ruta(c, a.x, a.y, a.b, H, g);
    U.glod(c, a.x + a.b * 0.82, a.y + H * 0.5, H * 0.7, '255,230,170', 0.6); cirkel(c, a.x + a.b * 0.82, a.y + H * 0.5, H * 0.06, '#fff2c4');
    ruta(c, a.x, a.y + H * 0.8, a.b, H * 0.2, '#9a6a44');
    var hx = a.x + a.b * 0.16, hb = a.b * 0.48; ruta(c, hx, a.y + H * 0.34, hb, H * 0.48, '#e8dcc0'); c.fillStyle = '#8a3a2a'; c.beginPath(); c.moveTo(hx - a.b * 0.02, a.y + H * 0.35); c.lineTo(hx + hb * 0.5, a.y + H * 0.18); c.lineTo(hx + hb + a.b * 0.02, a.y + H * 0.35); c.fill();
    for (i = 0; i < 4; i++) { if (i === 2) continue; ruta(c, hx + hb * (0.07 + i * 0.25), a.y + H * 0.46, hb * 0.12, H * 0.18, '#3a2c28'); }
    var dx = hx + hb * 0.54; ruta(c, dx, a.y + H * 0.52, hb * 0.18, H * 0.3, '#3a2412'); U.glod(c, dx + hb * 0.09, a.y + H * 0.68, H * 0.3, '255,200,120', 0.4);
    folk(c, dx + hb * 0.04, fy - H * 0.1, H * 0.22, { rock: '#d8d2c0', byxor: '#6a5a44' }); folk(c, dx + hb * 0.14, fy - H * 0.1, H * 0.2, { rock: '#a8483a', byxor: '#a8483a' });
    var ox = a.x + a.b * 0.78; ruta(c, ox - a.b * 0.07, fy - H * 0.14, a.b * 0.13, H * 0.06, '#5a3c22'); ruta(c, ox - a.b * 0.05, fy - H * 0.22, a.b * 0.09, H * 0.08, '#6a4422'); ruta(c, ox - a.b * 0.015, fy - H * 0.2, a.b * 0.02, H * 0.03, '#c9a44e'); c.strokeStyle = '#3a2412'; c.lineWidth = 3; c.beginPath(); c.arc(ox - a.b * 0.035, fy - H * 0.05, H * 0.05, 0, 7); c.stroke(); c.beginPath(); c.arc(ox + a.b * 0.035, fy - H * 0.05, H * 0.05, 0, 7); c.stroke();
    folk(c, a.x + a.b * 0.9, fy, H * 0.5, { rock: ROJAS.rock, trang: true }); folk(c, a.x + a.b * 0.64, fy, H * 0.4, { rock: '#d8d2c0', skagg: true });
  }
};

(function () { var s = document.createElement('style'); s.textContent = '.wa-bredvid .sg-ruta{max-height:calc(100vh - 66px)}'; document.head.appendChild(s); })();

var DEF = Mo.Saga({
  id: 'washington', titel: 'Washington 1878', start: 'rum',
  intro: ['The war was lost eight years ago. Argentina and Paraguay have been unable to agree about a piece of the Chaco, and have asked the President of the United States to decide the matter.', 'You are Lieutenant Rojas. Now the title is secretary.'],
  hjalp: ['Read, and choose. No clock is running unless it says so.', 'The country\'s good name is shown at the top. It must not run out.', { finger: 'When you run: tap to jump.', mus: 'When you run: click or press space to jump.' }],
  rad: function (S) { return 'The country\'s good name: ' + S.anseende + ' / 5' + (S.vidGatan && !har(S, 'oversattning') ? ' · Dollars in your pocket: ' + S.pengar : ''); },
  noder: NODER,
  init: function (S, M) {
    var k = M.opt.kvar, mot = M.krig.mottagare;
    S.kv = k ? { folk: k.folk, press: k.press, arkiv: k.arkiv } : mot === 'tomt' ? { folk: 0, press: 0, arkiv: 0 } : mot === 'rikt' ? { folk: 3, press: 3, arkiv: 3 } : { folk: 1, press: 1, arkiv: 1 };
    S.anseende = 5; S.pengar = 2; S.traff = 0; S.lagt = {};
    S.papper = { vittnen: 1 }; if (S.kv.arkiv >= 1) S.papper.dekret = 1; if (S.kv.arkiv >= 3) S.papper.karta = 1;
    ljudM = M; M.ljud.slinga('natt', 300, 0.5, 'lowpass'); M.ljud.styrka('natt', 0.03, 1);
  },
  steg: function (M, dt, S) { var v = bredvid(M) ? '46%' : ''; if (M.under.style.left !== v) { M.under.style.left = v; M.under.classList.toggle('wa-bredvid', !!v); } lopsteg(M, dt, S); },
  ner: function (M, p, S) { if (M.sg.nod === 'sprang') hoppa(S); },
  rita: function (M, c, S) {
    var a = yta(M), n = NODER[M.sg.nod], id = n ? n.bild : 'rum';
    c.fillStyle = '#0b0906'; c.fillRect(0, 0, M.B, M.H);
    c.save(); c.beginPath(); c.rect(a.x, a.y, a.b, a.h); c.clip(); RITA[id](c, a, M.lugn ? 0 : M.t, S); c.restore();
    c.strokeStyle = '#6b5330'; c.lineWidth = 2; c.strokeRect(a.x, a.y, a.b, a.h);
    M.status(n && n.bild === 'sprang' ? 'To the State Department' : '');
  }
});
Mo.spel.washington = function (opt) { return Mo.scen(DEF, opt); };
Mo.spel.washington._NODER = NODER;
Mo.spel.washington._DEF = DEF;
})();
