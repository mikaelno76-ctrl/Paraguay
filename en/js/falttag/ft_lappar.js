/* Fälttåget – uppdraget Papperslapparna (ft_lappar.js). Peka och klicka i tre korta kapitel:
   tryckpressen i källaren, torget och porten vid palatset.

   I varje kapitel lär man känna en människa och hjälper henne: Don Saturio, tryckaren, som saknar
   svärta och bokstaven A. Ña Dolores på torget, som har fått ett brev hon inte kan läsa. Löjtnant
   Aquino vid porten, som har skrivit samma brev elva gånger. De tre står sedan runt omkring i duellen,
   och var och en ger ett argument. Natten är inte hur lång som helst: det man gör tar tid, att titta
   gör det inte. Den som inte hinner klart i ett kapitel får gå vidare utan den människan. */
(function () {
'use strict';
var FT = window.FT, Mo = FT.Mo, U = Mo.U;
var PAHITT = 'The movement is the game\'s invention. The organised opponents were in Buenos Aires, and about 800 of them came to Asunción with the army that occupied the town.';
var NATT = 22;                    // så många handlingar räcker natten till i varje kapitel

var SAKER = {
  skal: 'An earthenware bowl', skal_sot: 'The bowl of soot', linolja: 'A bottle of linseed oil', svarta: 'Printer\'s ink', slev: 'A casting ladle', kulor: 'Six lead bullets', slev_kulor: 'The ladle with the bullets', slev_bly: 'The ladle with molten lead',
  matris: 'The matrix for A', typer: 'Three freshly cast As', lappar: 'A bundle of leaflets', brev: 'Ña Dolores\'s letter', chipa: 'A chipa', utkast: 'A crumpled sheet'
};
// Två saker i fickan som passar ihop
var IHOP = [
  ['skal_sot', 'linolja', 'svarta', 'You pour the linseed oil over the soot and stir with your finger until it becomes a thick, black paste. It is printer\'s ink, as good as any in Buenos Aires.'],
  ['slev', 'kulor', 'slev_kulor', 'You put the bullets in the ladle. They rattle like dice.'],
  ['slev_bly', 'matris', 'typer', 'The lead runs down into the matrix. When it has cooled you knock out three As, still warm. Bullets have become letters again.']
];
var KAP = [
  { id: 'kallaren', namn: 'The printing press in the cellar', arg: 'tidningen', vem: 'Don Saturio',
    in_: 'A cellar off Calle Palma, after midnight. It smells of lead and old paper. At an iron hand press stands an old man doing nothing, and that is what is wrong.',
    ut: 'Don Saturio pulls the press lever. The sheet that comes out is damp and black and perfectly straight: PARAGUAY, with all three As. He prints two hundred more before the lamp burns down. – A government that hears only its own echo goes astray, he says. I printed that once. They burned the edition. He gives you a bundle of leaflets, still damp.',
    plats: [
      { id: 'saturio', namn: 'Don Saturio', r: [0.6, 0.36, 0.14, 0.5], se: 'Don Saturio, a printer for forty years. He has ink under his nails that never comes off, and tonight he has none in the tin.',
        tala: function (S) { if (!S.f.vet) { S.f.vet = 1; return '– The press works, he says. But the ink has run out. And of the letter A I have not a single one left. They took my type this spring and cast bullets from it. Try writing PARAGUAY without A.'; } if (!S.f.svarta && !S.har.svarta) return '– Ink is soot and linseed oil, nothing else. My grandfather knew that.'; if (!S.f.typ && !S.har.typer) return S.har.matris || S.f.gjutit ? '– You have the matrix. Lead I have none. They took everything that could be melted.' : '– The matrix for A I still have. That they did not want.'; return '– Then all that remains is to pull the lever.'; },
        gor: [{ t: 'Ask for the matrix for A', om: function (S) { return S.f.vet && !S.har.matris && !S.har.typer && !S.f.typ; }, fn: function (S) { S.har.matris = 1; return 'He takes a small copper mould from his waistcoat pocket, wrapped in a handkerchief. – Take care of it. It is older than I am.'; } }] },
      { id: 'press', namn: 'The press', r: [0.36, 0.34, 0.22, 0.52], se: function (S) { return 'An iron hand press, older than the republic. ' + (S.f.svarta ? 'The forme is black and shiny with ink. ' : 'The forme is dry. ') + (S.f.typ ? 'The setting is complete.' : 'In the setting three holes gape: P_R_GU_Y.'); },
        anv: { svarta: function (S) { delete S.har.svarta; S.f.svarta = 1; return 'You spread the ink over the forme with the roller. It takes.'; }, typer: function (S) { delete S.har.typer; S.f.typ = 1; return 'Don Saturio sets the letters in place with tweezers, one at a time, and blows on them.'; } },
        gor: [{ t: 'Pull the press lever', om: function (S) { return S.f.svarta && S.f.typ; }, fn: function (S) { S.f.klar = 1; return ''; } }] },
      { id: 'lampa', namn: 'The lamp', r: [0.14, 0.22, 0.1, 0.24], se: 'An oil lamp on a hook. The glass is black with soot, and the flame is hot.',
        anv: { skal: function (S) { delete S.har.skal; S.har.skal_sot = 1; return 'You scrape the soot from the lamp glass down into the bowl. There is more of it than one would think.'; }, slev_kulor: function (S) { delete S.har.slev_kulor; S.har.slev_bly = 1; S.f.gjutit = 1; return 'You hold the ladle over the flame. The bullets slump, one after another, into a shining pool.'; }, kulor: function () { return 'You cannot hold bullets over a flame with your fingers.'; } } },
      { id: 'hylla', namn: 'The shelf', r: [0.78, 0.14, 0.18, 0.3], se: 'Tins and bottles. Most are empty. One of them is linseed oil, for mixing colour with.', ta: ['linolja', 'You take the bottle of linseed oil.'] },
      { id: 'bord', namn: 'The workbench', r: [0.02, 0.56, 0.26, 0.3], se: 'An earthenware bowl, a casting ladle and a heap of unsorted type. You search through the heap. No As.', ta2: [['skal', 'You take the earthenware bowl.'], ['slev', 'You take the casting ladle.']] },
      { id: 'tunna', namn: 'The barrel by the stairs', r: [0.82, 0.58, 0.14, 0.3], se: 'A barrel by the stairs. Somebody has thrown a cartridge pouch on top, and it is not empty.', ta: ['kulor', 'Six lead bullets. They were letters once.'] },
      { id: 'fonster', namn: 'The cellar window', r: [0.3, 0.06, 0.2, 0.14], se: 'A window at street level. Boots walk past. They stop. They walk on.' }
    ] },
  { id: 'torget', namn: 'The square', arg: 'folket', vem: 'Ña Dolores',
    in_: 'The square in front of the church, early morning. On the church door hangs the week\'s list. By the well stands a sergeant going through every basket that is to leave.',
    ut: 'Ña Dolores wraps each chipa in a leaflet, with the print inwards. The sergeant nods at the baskets as the boy carries them out. Before evening the words are in three hundred kitchens. – Those who bear the war have never been asked, she says. Write that on the next one. She presses a chipa into your hand for the road.',
    plats: [
      { id: 'dolores', namn: 'Ña Dolores', r: [0.06, 0.4, 0.2, 0.5], se: 'Ña Dolores sells chipa and oranges. She has three sons in the army, and in her apron pocket she has a letter that she has not opened.',
        tala: function (S) { if (!S.f.brev) { S.f.brev = 1; S.har.brev = 1; return '– You can read, I can see it on you. I cannot. This came yesterday, from the army. I have not dared ask anyone. She hands you the letter.'; } if (!S.f.last) return '– Say what it says. I can bear it.'; if (!S.f.sagt) { S.f.sagt = 1; delete S.har.brev; return 'You say what it says. She is silent for a long time. – Twelve years old, she says. He cannot reach up to the drum. Then, in a low voice: nobody has asked me. Nobody has ever asked any of us.'; } return S.f.sergeant ? '– Give them here then, before I change my mind.' : '– I will gladly wrap the bread in your papers. But the sergeant by the well rummages through every single basket.'; },
        anv: { lappar: function (S) { if (!S.f.sagt) return 'She looks at the papers and then at you. – I do not know what they say, and I do not know who you are.'; if (!S.f.sergeant) return '– Not as long as he stands there rummaging in the baskets.'; S.f.klar = 1; return ''; }, brev: function (S) { return S.f.last ? 'Say it to her. She is waiting.' : 'She has already given it to you. Read it.'; } } },
      { id: 'sergeant', namn: 'The sergeant', r: [0.66, 0.4, 0.14, 0.5], se: function (S) { if (!S.f.sett) { S.f.sett = 1; return 'A sergeant by the well. He goes through the baskets, and between baskets he reads his copy of the list.'; } S.f.kanInte = 1; return 'You look once more. He is holding the copy upside down. His lips move all the same.'; },
        tala: function () { return '– Move along.'; },
        anv: { lappar: function (S) { if (!S.f.kanInte) return 'It would be foolish to stick one of them under his nose. He is standing there reading, after all.'; S.f.sergeant = 1; return '– Sergeant, what does this one say? He takes the leaflet, frowns and holds it for a long time. – It is an order, he says at last. From the Marshal. Move along with it, and do not stand about here.'; } } },
      { id: 'dorr', namn: 'The church door', r: [0.36, 0.14, 0.22, 0.5], se: 'The list of the fallen, in three columns. It is changed every Sunday. People stand before it as before an altar, and those who can read read aloud to the others.' },
      { id: 'brunn', namn: 'The well', r: [0.48, 0.62, 0.16, 0.26], se: 'The well in the middle of the square. Everybody has to pass here with their baskets.' },
      { id: 'pojke', namn: 'The boy', r: [0.28, 0.6, 0.1, 0.3], se: 'A barefoot boy with a basket on his head.', tala: function () { return '– I run with the bread for Ña Dolores. I know the way to every kitchen in the city.'; } },
      { id: 'asna', namn: 'The donkey', r: [0.82, 0.56, 0.16, 0.32], se: 'A donkey with two empty baskets. It is chewing an orange peel and has seen it all before.' }
    ] },
  { id: 'porten', namn: 'The gate at the palace', arg: 'soldater', vem: 'Lieutenant Aquino',
    in_: 'The palace gate at dusk. Two lanterns, a chain and a sentry box. In front of the gate stands a young lieutenant, straight as a ramrod.',
    ut: 'Lieutenant Aquino reads the leaflet twice. Then he goes into the sentry box and puts one in every cartridge pouch hanging there. – Whoever fights for something of his own holds out longer than whoever fights for a master, he says. I have thought that for a year. I did not know that anyone had printed it.',
    plats: [
      { id: 'aquino', namn: 'Lieutenant Aquino', r: [0.42, 0.36, 0.14, 0.54], se: 'Lieutenant Aquino, twenty-two years old. His uniform is brushed, his boots shining. He has ink on his right forefinger.',
        tala: function (S) { if (!S.f.utkast) return '– Nobody goes in. Orders from the Marshal.'; if (!S.f.vet) { S.f.vet = 1; return 'He sees the crumpled sheet in your hand and turns red all the way up to the edge of his cap. – The censor reads everything, he says in a low voice. I have written that letter eleven times. My mother thinks I have stopped writing.'; } return S.f.brevUt ? '– And what do you want in return?' : '– If there were a way of getting it out past the box. But there is not.'; },
        anv: { lappar: function (S) { if (!S.f.brevUt) return '– Do you want to be shot? Put that away.'; S.f.klar = 1; return ''; },
          chipa: function (S) { if (!S.f.vet) return '– I am on duty.'; if (S.f.brevUt) return 'The letter is already in the bread.'; S.f.brevUt = 1; return '– In a loaf? He looks about him. Then he takes a folded letter from his sleeve and pushes it into the chipa with his thumb. – Ña Dolores in the square knows my mother.'; },
          utkast: function (S) { return S.f.utkast ? 'Talk to him about it.' : 'You have not read it.'; } } },
      { id: 'kur', namn: 'The sentry box', r: [0.64, 0.3, 0.16, 0.6], se: 'A sentry box with a stool and a waste-paper basket. The basket is full of crumpled sheets, all in the same hand.', ta: ['utkast', 'You take one of the crumpled sheets.'] },
      { id: 'port', namn: 'The gate', r: [0.14, 0.1, 0.24, 0.8], se: 'The palace gate. Behind it there is a light in a single window.' },
      { id: 'lada', namn: 'The field post box', r: [0.84, 0.44, 0.1, 0.22], se: 'An iron box on the wall. On it is written: FIELD POST. OPENED BY THE CENSOR.', anv: { utkast: function () { return 'Then the censor reads it. That is exactly what he is afraid of.'; } } },
      { id: 'korg', namn: 'The bread basket', r: [0.02, 0.66, 0.1, 0.22], om: function (S) { return !S.har.chipa && !S.f.brevUt; }, se: 'A bread seller has put down his basket by the wall.', ta: ['chipa', 'You put a coin in the basket and take a chipa.'] },
      { id: 'hund', namn: 'The guard\'s dog', r: [0.58, 0.72, 0.1, 0.18], se: 'A thin dog that belongs to the guard. It sniffs at your pocket for a long time.', anv: { chipa: function () { return 'The dog eats half the chipa before you can pull your hand away. The other half will do.'; } } }
    ] }
];

// ═════════ Motorn ═════════
function liten(t) { return t.charAt(0).toLowerCase() + t.slice(1); }
function scen(M) { var y0 = 52, h = (M.portratt ? M.H * 0.42 : M.H * 0.5) - y0, b = Math.min(M.B - 12, h * 1.7); return { x: (M.B - b) / 2, y: y0, b: b, h: h }; }
function kost(M) { var S = M.s; S.natt++; if (S.natt >= NATT && !S.f.klar) { S.slutKap = 'tid'; } }
function panel(M, text) {
  var S = M.s, K = KAP[S.kap], p = S.vald ? K.plats.filter(function (x) { return x.id === S.vald; })[0] : null, h, saker = Object.keys(S.har);
  if (text != null) S.text = text;
  h = '<div class="sg-ruta" style="max-height:' + (M.portratt ? 57 : 50) + 'vh"><div class="sg-rad">' + U.esc(K.namn) + ' · the night: ' + Math.max(0, NATT - S.natt) + ' actions left</div><div class="sg-text"><p>' + U.esc(S.text) + '</p></div>';
  if (S.slutKap) h += '<div class="sg-val"><button class="mo-b gron" data-l="nasta">' + (S.kap < KAP.length - 1 ? 'On ›' : 'The night is over ›') + '</button></div>';
  else {
    h += '<div class="sg-val">';
    if (p) {
      h += '<div class="sg-rad" style="margin:4px 0 0">' + U.esc(p.namn) + '</div>';
      if (p.tala) h += '<button class="mo-b" data-l="tala">Talk</button>';
      if (p.ta && !S.tagit[p.id]) h += '<button class="mo-b" data-l="ta">Take ' + liten(SAKER[p.ta[0]]) + '</button>';
      if (p.ta2) p.ta2.forEach(function (t, i) { if (!S.tagit[p.id + i]) h += '<button class="mo-b" data-l="ta2" data-i="' + i + '">Take ' + liten(SAKER[t[0]]) + '</button>'; });
      (p.gor || []).forEach(function (g, i) { if (!g.om || g.om(S)) h += '<button class="mo-b gron" data-l="gor" data-i="' + i + '">' + U.esc(g.t) + '</button>'; });
      saker.forEach(function (k) { h += '<button class="mo-b liten" data-l="anv" data-k="' + k + '">Use ' + liten(SAKER[k]) + '</button>'; });
    } else if (S.sak) {
      h += '<div class="sg-rad" style="margin:4px 0 0">' + U.esc(SAKER[S.sak]) + '</div>';
      if (S.sak === 'brev' && !S.f.last) h += '<button class="mo-b gron" data-l="las">Read the letter</button>';
      if (S.sak === 'utkast' && !S.f.utkast) h += '<button class="mo-b gron" data-l="las">Read the sheet</button>';
      saker.forEach(function (k) { if (k !== S.sak) h += '<button class="mo-b liten" data-l="ihop" data-k="' + k + '">With ' + liten(SAKER[k]) + '</button>'; });
    }
    h += '</div>';
    if (saker.length) h += '<div class="mo-kn" style="margin:10px 0 0;border-top:1px solid rgba(138,116,68,.4);padding-top:8px"><span class="sg-rad" style="margin:0;align-self:center">In your pocket:</span>' + saker.map(function (k) { return '<button class="mo-b liten' + (S.sak === k && !p ? ' gron' : '') + '" data-l="sak" data-k="' + k + '">' + SAKER[k] + '</button>'; }).join('') + '</div>';
  }
  M.dom(h + '</div>');
}
function borjaKap(M, i) {
  var S = M.s; S.kap = i; S.f = {}; S.tagit = {}; S.natt = 0; S.vald = null; S.sak = null; S.slutKap = null; S.tKap = M.t;
  ['skal', 'skal_sot', 'linolja', 'svarta', 'slev', 'kulor', 'slev_kulor', 'slev_bly', 'matris', 'typer', 'brev', 'utkast'].forEach(function (k) { delete S.har[k]; });
  if (i > 0) S.har.lappar = 1;
  panel(M, KAP[i].in_ + (i > 0 && S.hjalpta.indexOf('tidningen') < 0 && i === 1 ? ' The notes you have are handwritten. The press stood still tonight.' : ''));
}
function efter(M, text) {
  var S = M.s, K = KAP[S.kap];
  if (S.f.klar) { S.slutKap = 'klar'; S.hjalpta.push(K.arg); S.vald = null; S.sak = null; M.ljud.bra(); if (S.kap === 0) S.har.lappar = 1; if (S.kap === 1) S.har.chipa = 1; panel(M, K.ut); return; }
  if (S.slutKap === 'tid') { S.vald = null; S.sak = null; M.ljud.illa(); panel(M, (text ? text + ' ' : '') + (S.kap === 0 ? 'The boots stop outside the window, and this time they do not walk on. You put out the lamp and leave by the back way. The press is left standing, dry.' : S.kap === 1 ? 'The clock in the tower strikes, and the square empties. Ña Dolores packs up her stall without looking your way.' : 'The relief of the guard comes round the corner. The lieutenant becomes another man in an instant, and you walk away.')); return; }
  panel(M, text);
}
function slut(M) {
  var S = M.s, n = S.hjalpta.length, namn = KAP.filter(function (k) { return S.hjalpta.indexOf(k.arg) >= 0; }).map(function (k) { return k.vem; });
  M.klar({ grad: n === 3 ? (S.snabbt ? 'lysande' : 'seger') : n === 2 ? 'taktisk' : 'nederlag', rubrik: 'The slips of paper',
    rader: n === 3 ? ['Three nights, three people: a printer, a woman in the square and a lieutenant at the gate. None of them knows what the others are called.', 'You leave with three arguments and a feeling that this cannot be stopped.', PAHITT] : n === 2 ? ['Two out of three: ' + namn.join(' and ') + '. The movement exists, but it limps, and you have had to run too much in too few nights.', PAHITT] : ['The night was not enough. ' + (n ? namn[0] + ' is still there, but a single voice does not make a movement.' : 'The leaflets are still in your coat, and nobody has read them.')],
    data: { hjalpta: S.hjalpta.slice(), skadad: 'gomez', saker: n === 3 ? ['sigill'] : [] } });
}

// ═════════ Bilderna ═════════
function gubbe(c, x, y, h, rock, hatt, kvinna) {
  c.fillStyle = rock; c.beginPath(); if (kvinna) { c.moveTo(x - h * 0.13, y - h * 0.74); c.lineTo(x + h * 0.13, y - h * 0.74); c.lineTo(x + h * 0.26, y); c.lineTo(x - h * 0.26, y); } else { c.moveTo(x - h * 0.15, y - h * 0.76); c.lineTo(x + h * 0.15, y - h * 0.76); c.lineTo(x + h * 0.13, y); c.lineTo(x + h * 0.02, y); c.lineTo(x, y - h * 0.36); c.lineTo(x - h * 0.02, y); c.lineTo(x - h * 0.13, y); } c.closePath(); c.fill();
  c.fillStyle = '#a07a5c'; c.beginPath(); c.arc(x, y - h * 0.86, h * 0.09, 0, 6.3); c.fill();
  if (hatt) { c.fillStyle = hatt; c.fillRect(x - h * 0.1, y - h * 0.99, h * 0.2, h * 0.08); }
  if (kvinna) { c.fillStyle = '#e8e2d2'; c.beginPath(); c.arc(x, y - h * 0.9, h * 0.1, 3.14, 6.28); c.fill(); }
}
var RITA = {
  kallaren: function (c, a, S, M, R) {
    c.fillStyle = '#1c1612'; c.fillRect(a.x, a.y, a.b, a.h); c.fillStyle = '#2a2018'; c.fillRect(a.x, a.y + a.h * 0.86, a.b, a.h * 0.14);
    c.strokeStyle = 'rgba(0,0,0,0.35)'; c.lineWidth = 1; for (var i = 0; i < 9; i++) { c.beginPath(); c.moveTo(a.x, a.y + i * a.h * 0.1); c.lineTo(a.x + a.b, a.y + i * a.h * 0.1); c.stroke(); }
    var l = R('lampa'), fl = 0.9 + 0.1 * Math.sin(M.t * 9); U.glod(c, l.cx, l.cy, a.h * 0.9 * fl, '255,190,110', 0.4); c.fillStyle = '#3a2a16'; c.fillRect(l.cx - 1.5, l.y - 6, 3, l.h * 0.4); c.fillStyle = S.har.skal_sot || S.har.svarta || S.f.svarta ? 'rgba(255,230,170,0.9)' : 'rgba(120,100,70,0.9)'; U.rund(c, l.cx - l.w * 0.25, l.y + l.h * 0.3, l.w * 0.5, l.h * 0.55, 6); c.fill(); c.fillStyle = '#ffd070'; c.beginPath(); c.arc(l.cx, l.y + l.h * 0.62, 4, 0, 6.3); c.fill();
    var f = R('fonster'); c.fillStyle = '#26324a'; c.fillRect(f.x, f.y, f.w, f.h); c.strokeStyle = '#0e0c0a'; c.lineWidth = 3; c.strokeRect(f.x, f.y, f.w, f.h); var bx = f.x + ((M.t * 14) % (f.w + 30)) - 15; c.fillStyle = '#0c0c10'; if (bx > f.x && bx < f.x + f.w - 8) { c.fillRect(bx, f.y + f.h * 0.3, 7, f.h * 0.7); c.fillRect(bx + 12, f.y + f.h * 0.4, 7, f.h * 0.6); }
    var h = R('hylla'); c.fillStyle = '#3a2a1a'; c.fillRect(h.x, h.y + h.h * 0.45, h.w, 4); c.fillRect(h.x, h.y + h.h * 0.95, h.w, 4); for (i = 0; i < 4; i++) { c.fillStyle = i === 1 && !S.tagit.hylla ? '#b08a3a' : '#4a5a4a'; c.fillRect(h.x + 6 + i * h.w * 0.23, h.y + h.h * 0.6, h.w * 0.12, h.h * 0.35); }
    var b = R('bord'); c.fillStyle = '#4a3622'; c.fillRect(b.x, b.y + b.h * 0.3, b.w, b.h * 0.12); c.fillRect(b.x + 6, b.y + b.h * 0.42, 6, b.h * 0.58); c.fillRect(b.x + b.w - 12, b.y + b.h * 0.42, 6, b.h * 0.58); if (!S.tagit.bord0) { c.fillStyle = '#a07a5a'; c.beginPath(); c.ellipse(b.x + b.w * 0.3, b.y + b.h * 0.26, b.w * 0.12, b.h * 0.07, 0, 0, 3.14); c.fill(); } if (!S.tagit.bord1) { c.strokeStyle = '#6a6a70'; c.lineWidth = 3; c.beginPath(); c.moveTo(b.x + b.w * 0.55, b.y + b.h * 0.26); c.lineTo(b.x + b.w * 0.85, b.y + b.h * 0.2); c.stroke(); c.beginPath(); c.arc(b.x + b.w * 0.55, b.y + b.h * 0.24, 5, 0, 3.14); c.stroke(); }
    var p = R('press'); c.fillStyle = '#2c2c32'; c.fillRect(p.x + p.w * 0.1, p.y + p.h * 0.5, p.w * 0.8, p.h * 0.12); c.fillRect(p.x + p.w * 0.16, p.y, p.w * 0.1, p.h); c.fillRect(p.x + p.w * 0.74, p.y, p.w * 0.1, p.h); c.fillRect(p.x + p.w * 0.1, p.y, p.w * 0.8, p.h * 0.1); c.fillRect(p.x + p.w * 0.44, p.y + p.h * 0.1, p.w * 0.12, p.h * 0.3); c.fillStyle = S.f.svarta ? '#0a0a0c' : '#5a5a60'; c.fillRect(p.x + p.w * 0.28, p.y + p.h * 0.4, p.w * 0.44, p.h * 0.1); c.strokeStyle = '#2c2c32'; c.lineWidth = 5; c.beginPath(); c.moveTo(p.x + p.w * 0.5, p.y + p.h * 0.16); c.lineTo(p.x + p.w * 1.02, p.y + p.h * 0.08); c.stroke();
    var s = R('saturio'); gubbe(c, s.cx, s.y + s.h, s.h, '#3a3a34', null); c.fillStyle = '#d8d4cc'; c.beginPath(); c.arc(s.cx, s.y + s.h * 0.16, s.h * 0.09, 3.3, 6.1); c.fill(); c.fillStyle = '#6a5a3a'; c.fillRect(s.cx - s.h * 0.13, s.y + s.h * 0.4, s.h * 0.26, s.h * 0.34);
    var t = R('tunna'); c.fillStyle = '#4a3620'; U.rund(c, t.x, t.y + t.h * 0.2, t.w, t.h * 0.8, 8); c.fill(); c.fillStyle = '#2a2a2a'; c.fillRect(t.x, t.y + t.h * 0.4, t.w, 3); c.fillRect(t.x, t.y + t.h * 0.78, t.w, 3); if (!S.tagit.tunna) { c.fillStyle = '#5a4a2a'; c.fillRect(t.x + t.w * 0.2, t.y + t.h * 0.08, t.w * 0.6, t.h * 0.14); }
  },
  torget: function (c, a, S, M, R) {
    var g = c.createLinearGradient(0, a.y, 0, a.y + a.h); g.addColorStop(0, '#a9c4dc'); g.addColorStop(0.6, '#f0dcb0'); g.addColorStop(0.62, '#b9a274'); g.addColorStop(1, '#8a7650'); c.fillStyle = g; c.fillRect(a.x, a.y, a.b, a.h);
    var d = R('dorr'); c.fillStyle = '#e6dcc4'; c.fillRect(d.x - d.w * 0.5, a.y, d.w * 2, d.y + d.h - a.y); c.fillStyle = '#c9b98e'; c.beginPath(); c.moveTo(d.x - d.w * 0.5, a.y + 2); c.lineTo(d.cx, a.y - 0 + 2); c.lineTo(d.x + d.w * 1.5, a.y + 2); c.fill(); c.fillStyle = '#5a3c22'; U.rund(c, d.x, d.y, d.w, d.h, d.w * 0.4); c.fill(); c.fillStyle = '#f4efe0'; c.fillRect(d.x + d.w * 0.22, d.y + d.h * 0.3, d.w * 0.56, d.h * 0.42); c.fillStyle = '#2a2018'; for (var i = 0; i < 9; i++) for (var j = 0; j < 3; j++) c.fillRect(d.x + d.w * (0.27 + j * 0.17), d.y + d.h * (0.34 + i * 0.04), d.w * 0.11, 1.4);
    var b = R('brunn'); c.fillStyle = '#8a8478'; U.rund(c, b.x, b.y + b.h * 0.4, b.w, b.h * 0.6, 6); c.fill(); c.strokeStyle = '#4a3622'; c.lineWidth = 4; c.beginPath(); c.moveTo(b.x + 6, b.y + b.h * 0.4); c.lineTo(b.x + 6, b.y); c.lineTo(b.x + b.w - 6, b.y); c.lineTo(b.x + b.w - 6, b.y + b.h * 0.4); c.stroke();
    var q = R('dolores'); c.fillStyle = '#6a4a2a'; c.fillRect(q.x - q.w * 0.2, q.y + q.h * 0.62, q.w * 1.5, q.h * 0.1); c.fillStyle = '#b8402e'; c.beginPath(); c.moveTo(q.x - q.w * 0.3, q.y + q.h * 0.1); c.lineTo(q.x + q.w * 1.4, q.y + q.h * 0.1); c.lineTo(q.x + q.w * 1.2, q.y - q.h * 0.06); c.lineTo(q.x - q.w * 0.1, q.y - q.h * 0.06); c.fill(); for (i = 0; i < 5; i++) { c.fillStyle = i % 2 ? '#e8a030' : '#e0c080'; c.beginPath(); c.arc(q.x + i * q.w * 0.26, q.y + q.h * 0.58, 5, 0, 6.3); c.fill(); } gubbe(c, q.cx, q.y + q.h, q.h * 0.92, '#5a3a4a', null, true);
    var s = R('sergeant'); gubbe(c, s.cx, s.y + s.h, s.h, '#24407c', '#1a1a22'); c.save(); c.translate(s.cx + s.h * 0.2, s.y + s.h * 0.4); c.rotate(S.f.kanInte ? 3.14 : 0.1); c.fillStyle = '#f4efe0'; c.fillRect(-7, -9, 14, 18); c.fillStyle = '#2a2018'; c.fillRect(-4, -6, 8, 2); c.restore();
    var p = R('pojke'); gubbe(c, p.cx, p.y + p.h, p.h * 0.7, '#e8e2d2', null); c.fillStyle = '#8a6a3a'; c.fillRect(p.cx - p.h * 0.12, p.y + p.h * 0.14, p.h * 0.24, p.h * 0.1);
    var e = R('asna'); c.fillStyle = '#6a625a'; c.beginPath(); c.ellipse(e.cx, e.y + e.h * 0.5, e.w * 0.4, e.h * 0.2, 0, 0, 6.3); c.fill(); c.fillRect(e.x + e.w * 0.2, e.y + e.h * 0.6, 5, e.h * 0.4); c.fillRect(e.x + e.w * 0.7, e.y + e.h * 0.6, 5, e.h * 0.4); c.beginPath(); c.ellipse(e.x + e.w * 0.08, e.y + e.h * 0.34, e.w * 0.12, e.h * 0.14, -0.5, 0, 6.3); c.fill(); c.fillRect(e.x + e.w * 0.02, e.y + e.h * 0.08, 4, e.h * 0.2); c.fillStyle = '#8a6a3a'; c.fillRect(e.x + e.w * 0.36, e.y + e.h * 0.36, e.w * 0.3, e.h * 0.24);
  },
  porten: function (c, a, S, M, R) {
    var g = c.createLinearGradient(0, a.y, 0, a.y + a.h); g.addColorStop(0, '#2a3048'); g.addColorStop(0.5, '#8a5a52'); g.addColorStop(1, '#3a2c24'); c.fillStyle = g; c.fillRect(a.x, a.y, a.b, a.h);
    c.fillStyle = '#c9b9a0'; c.fillRect(a.x, a.y + a.h * 0.06, a.b, a.h * 0.84); c.fillStyle = '#4a3c30'; c.fillRect(a.x, a.y + a.h * 0.9, a.b, a.h * 0.1);
    var p = R('port'); c.fillStyle = '#3a2a1c'; U.rund(c, p.x, p.y, p.w, p.h, p.w * 0.45); c.fill(); c.strokeStyle = '#1a1410'; c.lineWidth = 2; c.beginPath(); c.moveTo(p.cx, p.y); c.lineTo(p.cx, p.y + p.h); c.stroke(); c.fillStyle = 'rgba(255,214,140,0.85)'; c.fillRect(p.x + p.w * 0.6, p.y + p.h * 0.2, p.w * 0.14, p.h * 0.1);
    [p.x - 10, p.x + p.w + 10].forEach(function (lx) { U.glod(c, lx, p.y + p.h * 0.3, a.h * 0.4, '255,190,110', 0.4); c.fillStyle = '#ffd070'; c.beginPath(); c.arc(lx, p.y + p.h * 0.3, 4, 0, 6.3); c.fill(); });
    var k = R('kur'); c.fillStyle = '#5a4a36'; c.fillRect(k.x, k.y + k.h * 0.12, k.w, k.h * 0.88); c.fillStyle = '#7a3a2a'; c.beginPath(); c.moveTo(k.x - 5, k.y + k.h * 0.12); c.lineTo(k.cx, k.y); c.lineTo(k.x + k.w + 5, k.y + k.h * 0.12); c.fill(); c.fillStyle = '#1c1612'; c.fillRect(k.x + k.w * 0.2, k.y + k.h * 0.24, k.w * 0.6, k.h * 0.76); c.fillStyle = '#8a6a3a'; c.fillRect(k.x + k.w * 0.56, k.y + k.h * 0.8, k.w * 0.22, k.h * 0.18); if (!S.tagit.kur) { c.fillStyle = '#f4efe0'; c.beginPath(); c.arc(k.x + k.w * 0.67, k.y + k.h * 0.8, 5, 0, 6.3); c.fill(); }
    var q = R('aquino'); gubbe(c, q.cx, q.y + q.h, q.h, '#7a2c24', '#1a1a22'); c.fillStyle = '#c9a44e'; c.fillRect(q.cx - q.h * 0.17, q.y + q.h * 0.24, q.h * 0.08, 3); c.fillRect(q.cx + q.h * 0.09, q.y + q.h * 0.24, q.h * 0.08, 3);
    var l = R('lada'); c.fillStyle = '#3a3a40'; c.fillRect(l.x, l.y, l.w, l.h); c.fillStyle = '#0c0c10'; c.fillRect(l.x + l.w * 0.15, l.y + l.h * 0.22, l.w * 0.7, 3);
    var o = R('korg'); if (o) { c.fillStyle = '#8a6a3a'; U.rund(c, o.x, o.y + o.h * 0.3, o.w, o.h * 0.7, 6); c.fill(); c.fillStyle = '#e0c080'; for (var i = 0; i < 3; i++) { c.beginPath(); c.arc(o.x + o.w * (0.25 + i * 0.25), o.y + o.h * 0.3, 5, 0, 6.3); c.fill(); } }
    var h = R('hund'); c.fillStyle = '#6a5a44'; c.beginPath(); c.ellipse(h.cx, h.y + h.h * 0.5, h.w * 0.4, h.h * 0.22, 0, 0, 6.3); c.fill(); c.beginPath(); c.arc(h.x + h.w * 0.1, h.y + h.h * 0.3, h.h * 0.18, 0, 6.3); c.fill(); c.fillRect(h.x + h.w * 0.25, h.y + h.h * 0.6, 3, h.h * 0.4); c.fillRect(h.x + h.w * 0.7, h.y + h.h * 0.6, 3, h.h * 0.4);
  }
};

var DEF = {
  id: 'lappar', titel: 'The slips of paper',
  intro: ['Asunción, 1867. Notes under doors and a printing press in a cellar: that is how it begins. But a movement is not paper. It is people.', 'Three nights, three places, three people to get to know.'],
  hjalp: ['Tap something in the picture to look at it. Then you can talk, take it or use what you have in your pocket.', 'Tap a thing in your pocket to read it or put it together with something else.', 'Looking costs nothing. Everything else takes from the night.', 'Whoever does not finish in time has to go on without that person.'],
  init: function (M) {
    M.s = { kap: 0, har: {}, f: {}, tagit: {}, natt: 0, hjalpta: [], vald: null, sak: null, text: '', handl: 0 };
    M.ljud.slinga('natt', 300, 0.5, 'lowpass'); M.ljud.styrka('natt', 0.04, 1);
    if (!M.under._lap) { M.under._lap = true; M.under.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-l]'), S = M.s; if (!b || M.paus) return; var a = b.getAttribute('data-l'), K = KAP[S.kap], p = S.vald ? K.plats.filter(function (x) { return x.id === S.vald; })[0] : null, k = b.getAttribute('data-k'), t = '', i;
      M.ljud.start(); M.ljud.klick();
      if (a === 'nasta') { if (S.kap < KAP.length - 1) borjaKap(M, S.kap + 1); else { S.snabbt = S.handl <= 32; slut(M); } return; }
      if (a === 'sak') { S.sak = S.sak === k && !S.vald ? null : k; S.vald = null; panel(M, S.sak ? SAKER[k] + '.' : S.text); return; }
      if (a === 'las') { kost(M); S.handl++; if (S.sak === 'brev') { S.f.last = 1; t = 'It is not news of a death. It is a call-up. Her youngest, Ramón, twelve years old, is to report to the third battalion as a drummer.'; } else { S.f.utkast = 1; t = '"Dear Mother. I cannot write what I want to, because whoever reads this before you" – then it is crossed out. Somebody has begun the same letter many times.'; } efter(M, t); return; }
      if (a === 'ihop') { kost(M); S.handl++; var r = IHOP.filter(function (x) { return (x[0] === S.sak && x[1] === k) || (x[1] === S.sak && x[0] === k); })[0]; if (r) { delete S.har[r[0]]; delete S.har[r[1]]; S.har[r[2]] = 1; S.sak = r[2]; if (r[2] === 'typer') S.f.gjutit = 1; t = r[3]; } else t = 'Nothing comes of it.'; efter(M, t); return; }
      if (!p) return;
      kost(M); S.handl++;
      if (a === 'tala') t = p.tala(S);
      else if (a === 'ta') { S.tagit[p.id] = 1; S.har[p.ta[0]] = 1; t = p.ta[1]; }
      else if (a === 'ta2') { i = +b.getAttribute('data-i'); S.tagit[p.id + i] = 1; S.har[p.ta2[i][0]] = 1; t = p.ta2[i][1]; }
      else if (a === 'gor') t = p.gor[+b.getAttribute('data-i')].fn(S, M);
      else if (a === 'anv') t = p.anv && p.anv[k] ? p.anv[k](S, M) : 'That will not work.';
      efter(M, t);
    }); }
    M.dom('');
  },
  borja: function (M) { borjaKap(M, 0); },
  ner: function (M, pos) {
    var S = M.s, K = KAP[S.kap], a = scen(M), hit = null; if (S.slutKap) return;
    K.plats.forEach(function (p) { if (p.om && !p.om(S)) return; var x = a.x + p.r[0] * a.b, y = a.y + p.r[1] * a.h, w = p.r[2] * a.b, h = p.r[3] * a.h, m = 8; if (pos.x >= x - m && pos.x <= x + w + m && pos.y >= y - m && pos.y <= y + h + m) { if (!hit || p.r[2] * p.r[3] < hit.r[2] * hit.r[3]) hit = p; } });
    if (!hit) return; S.vald = hit.id; S.sak = null; M.ljud.klick(); panel(M, typeof hit.se === 'function' ? hit.se(S) : hit.se);
  },
  steg: function () {},
  rita: function (M, c) {
    var S = M.s, K = KAP[S.kap], a = scen(M);
    c.fillStyle = '#0b0906'; c.fillRect(0, 0, M.B, M.H);
    function R(id) { var p = K.plats.filter(function (x) { return x.id === id; })[0]; if (!p || (p.om && !p.om(S))) return null; var x = a.x + p.r[0] * a.b, y = a.y + p.r[1] * a.h, w = p.r[2] * a.b, h = p.r[3] * a.h; return { x: x, y: y, w: w, h: h, cx: x + w / 2, cy: y + h / 2 }; }
    c.save(); c.beginPath(); c.rect(a.x, a.y, a.b, a.h); c.clip(); RITA[K.id](c, a, S, M, R); c.restore();
    c.strokeStyle = '#6b5330'; c.lineWidth = 2; c.strokeRect(a.x, a.y, a.b, a.h);
    // det som går att trycka på: en liten prick, och en ram runt det som är valt
    K.plats.forEach(function (p) { var r = R(p.id); if (!r) return; if (S.vald === p.id) { c.strokeStyle = '#f0d48a'; c.lineWidth = 2; c.setLineDash([5, 4]); c.strokeRect(r.x - 3, r.y - 3, r.w + 6, r.h + 6); c.setLineDash([]); c.fillStyle = '#f0d48a'; c.font = '13px Georgia, serif'; c.textAlign = 'center'; c.shadowColor = '#000'; c.shadowBlur = 5; c.fillText(p.namn, U.klam(r.cx, a.x + 50, a.x + a.b - 50), Math.max(a.y + 14, r.y - 8)); c.shadowBlur = 0; } else { c.fillStyle = 'rgba(240,212,138,' + (0.5 + 0.25 * Math.sin(M.t * 2.4 + p.r[0] * 9)) + ')'; c.beginPath(); c.arc(r.cx, r.y + 7, 3.2, 0, 6.3); c.fill(); } });
    // natten som går
    var bw = a.b * 0.4; c.fillStyle = 'rgba(0,0,0,0.5)'; U.rund(c, a.x + a.b - bw - 8, a.y + a.h + 8, bw, 6, 3); c.fill(); c.fillStyle = S.natt > NATT * 0.7 ? '#d9584a' : '#8fa8d0'; U.rund(c, a.x + a.b - bw - 8, a.y + a.h + 8, Math.max(3, bw * (1 - S.natt / NATT)), 6, 3); c.fill();
    M.status('Chapter ' + (S.kap + 1) + ' of 3 · ' + K.namn);
  }
};
Mo.spel.lappar = function (opt) { return Mo.scen(DEF, opt); };
Mo.spel.lappar._KAP = KAP;
})();
