/* Åskstenen – allt som sägs och står. Texten ligger här, så att den är lätt att ändra. */
(function () {
'use strict';
var AV = window.AV;
AV.VEM = {
  rojas: { namn: 'Teniente Rojas', bild: 'portraits/elite/rojas.jpg' },
  bloom: { namn: 'Sargento Bloom', bild: 'portraits/elite/bloom.jpg' },
  gomez: { namn: 'Capitana Gómez', bild: 'portraits/elite/gomez.jpg' },
  villalba: { namn: 'Cabo Villalba', bild: 'portraits/elite/villalba.jpg' },
  arandu: { namn: 'Payé Arandú', bild: 'portraits/elite/arandu.jpg' },
  takeda: { namn: 'Sensei Takeda', bild: 'portraits/takeda.jpg' },
  capitao: { namn: 'Capitão Duarte' }, rost: { namn: 'A voice in the dark' }, soldat: { namn: 'Brazilian rifleman' }
};
var MA = AV.MANUS = {
  start: 'Tupã\'s Thunderstone lies in a house of stone north of the Río Apa. Between you and it there is a river, a forest, a Brazilian riflemen\'s camp and some who have lain buried for three hundred years and do not like it.',
  flod: [
    ['rojas', 'The Río Apa. On the other side lies Mato Grosso, and somewhere in it lies Tamói\'s temple.'],
    ['villalba', 'And between us and it lie some twenty caimans. I counted the eyes and divided by two.'],
    ['rojas', 'Somebody has to swim across with the rope and tie it fast, and the rest of us go hand over hand. I would gladly have gone myself, but I cannot swim.'],
    ['bloom', 'I can. Straight down.'],
    ['arandu', 'The river is related to my wife. We are not on speaking terms.'],
    ['takeda', 'I carry the thing.'],
    ['rojas', 'What thing?'],
    ['takeda', 'The thing. From Japan. It must not get wet.'],
    ['gomez', 'I am your doctor. If I get bitten there is nobody here who can stitch me up.'],
    ['rojas', 'Then I recommend that you do not get bitten, my captain.'],
    ['gomez', 'Give me the rope. And my knife.'],
    ['villalba', 'That is not a knife. It is a sword with poor self-confidence.']
  ],
  flodRop: {
    kajV: ['Eyes to the left! Dive under it!', 'Caiman to the left! Down you go!'], kajH: ['Eyes to the right! Dive under it!', 'Caiman to the right! Down you go!'], kajF: ['Caiman dead ahead! Dive!', 'Dead ahead! It is lying at the surface, so go under!'],
    pirV: ['The water is boiling on the left. Piranhas! Keep right!'], pirH: ['The water is boiling on the right. Piranhas! Keep left!'], pirF: ['The birds are circling dead ahead! Piranhas! Swim round!'],
    stockV: ['Log from the left! Dive!'], sten: ['Behind the rock it is calm. Get your breath back there!'], grepp: ['SLASH! SLASH IT ON THE SNOUT!'], fri: ['It is swimming home to complain!', 'Good! It will be thinking of you for a long time!'], luft: ['She needs air!'], blod: ['You are bleeding! The piranhas can sense it!'], halv: ['Halfway! This is where the river is angriest!'], nara: ['Nearly there! The tree is leaning towards you!']
  },
  over: [
    ['gomez', 'The rope is fast! Come, one at a time!'],
    ['villalba', 'Do not look down, Bloom.'],
    ['bloom', 'I am not looking down. Something down there is looking up.'],
    ['takeda', 'The thing is dry.']
  ],
  flodDod: { kaj: 'The knife went a long way, but not all the way. Bloom hauled in the rope, and Gómez sat at the other end, swore and demanded another try.', pir: 'The piranhas were six hundred and Gómez was one. The others pulled her ashore on the rope while she lectured on the care of wounds.', luft: 'The air ran out right under a caiman. The others hauled Gómez in like a fish, and she was not grateful.', stock: 'A drifting log won on points. The others hauled Gómez in on the rope.' },
  djungel: [
    ['arandu', 'From here we go where the forest lets us go. Tamói\'s marks are in the trees. Three notches, always on the right-hand side.'],
    ['bloom', 'It is very quiet.'],
    ['arandu', 'The forest is only quiet when somebody else is hunting.'],
    ['rojas', 'I go first. Keep together, and nobody shoots at anything that is sweet.']
  ],
  djungelRop: { lian: ['arandu', 'Lianas. The machete, Lieutenant. Cut your way through.'], marke: ['arandu', 'Three notches. We are going the right way.'], tyst: ['villalba', 'Something moved. Big. It walks on two legs.'], ava: ['arandu', 'Jaguareté-avá! The jaguar-man! Aim for the chest!'], avaDod: ['bloom', 'That one was not sweet.'], ras: ['rojas', 'The ground is giving way! Hold on!'], ras2: ['villalba', 'There is nothing to hold on to!'] },
  djungelDod: 'The jaguar-man took Rojas from behind. The others carried him to a spring, and he claims he was only resting.',
  lager: [
    ['soldat', 'Meu Deus.'],
    ['rojas', 'Buenas noches. We are looking for a temple.']
  ],
  lagerRop: { strid: ['villalba', 'The rifle battalion! They are really good! Take cover!'], tunna: ['villalba', 'The powder kegs! Shoot the powder kegs!'], kapten: ['bloom', 'The officer by the big tent! The one with the sabre!'], vagn: ['bloom', 'The gate is locked. I shall take their powder wagon and push it there. Cover me!'], vagn2: ['gomez', 'They are coming from both sides! Protect Bloom!'], framme: ['bloom', 'It is at the gate! Everybody back! SHOOT THE WAGON!'], nara: ['gomez', 'Further away! Get further away from the wagon!'], bom: ['takeda', 'The gate is open.'], lagtLiv: ['gomez', 'Rojas! Take cover for a moment, and you will stop the bleeding!'] },
  lagerEfter: [
    ['capitao', 'Enough. My boys have had enough.'],
    ['rojas', 'Then we are of the same opinion, Captain.'],
    ['gomez', 'Lie down, that shoulder has to be stitched. You too. And you over there, stop bleeding on my dressings.'],
    ['capitao', 'You shoot us first and mend us afterwards?'],
    ['gomez', 'I would gladly have started at the other end.'],
    ['capitao', 'The temple is up there. We sent in twelve men the day before yesterday. We have stopped waiting.']
  ],
  lagerDod: 'The riflemen were more, and they shot well. The others dragged Rojas into cover and waited out the night.',
  tempel: [
    ['arandu', 'The house is older than the Spaniards. Those who came to take the stone are still lying in there.'],
    ['rojas', 'Lying is good.'],
    ['arandu', 'I did not say they were lying still.']
  ],
  tempelRop: { port: ['bloom', 'The gate! Rojas! It will not budge!'], port2: ['arandu', 'We shall find another way in! Seek out the sun and the moon, they open the great door!'], forsta: ['rojas', 'Buenas noches. No. No, stay down.'], spjut: ['rojas', 'Holes in the floor. Holes usually mean something.'], bossa: ['rojas', 'Bloom\'s elephant gun has a relative. Thank you very much.'], fyllt: ['rojas', 'Of course. All of them at once.'], sol: ['rojas', 'The sun. One to go.'], mane: ['rojas', 'The moon. One to go.'], bada: ['rojas', 'Sun and moon. Now to the great door.'], last: ['rojas', 'Two hollows in the door. One round, one like a sickle.'], hopp: ['rojas', 'That sounded like a whole company getting to its feet.'], kapten: ['rojas', 'That one was somebody important. Once.'], dorr: ['rojas', 'It is opening.'] },
  tempelDod: 'The dead have patience. The others broke in through the roof, carried Rojas out and asked no questions.',
  final: [
    ['rojas', 'The altar is empty. Somebody has taken the Thunderstone and left a cigar butt.'],
    ['arandu', 'Smoke. Tobacco. And footprints that go backwards. I know who has been here.'],
    ['villalba', 'We have company first. The last riflemen have followed our tracks all the way.'],
    ['bloom', 'And the floor is moving.'],
    ['takeda', 'I am holding the thing.'],
    ['rojas', 'The room is too cramped for six. One of us goes forward. The others hold the door.']
  ],
  beratta: [
    'The last riflemen reach the altar just as the floor opens. The conquistadors climb up, and they have not eaten for three hundred years. After that nobody quite remembers the order of things.',
    'When the dust settles a small hairy man is sitting on the altar with his hat on the back of his head and a cigar in the corner of his mouth. Round his neck hangs Tupã\'s Thunderstone. He is looking for his caña, and he is not in the mood.',
    'Then Takeda clears his throat. "The thing," he says, and holds out the bottle. El Pombero drinks, shuts his eyes for a long time and takes off the stone. It only rumbles and wakes him anyway.'
  ],
  // Lägerelden. Närstriden vid altaret spelas inte som om den händer: den är det som elitstyrkan berättar
  // om kvällen, och elitsoldater skryter. Skaparens idé. skryt står under porträttet när man väljer berättare,
  // borjan sägs innan striden börjar, slut när den är över, och sist avslutar oavsett vem som berättade.
  eld: {
    rubrik: 'Who gets to tell it?',
    text: ['That same night, half a day\'s march from the temple. The Thunderstone lies wrapped in Rojas\'s poncho, and all six want to tell how they got it.', 'What follows is boasting round a campfire: cartoon splatter, swearing and black humour. None of it need have happened. It is not for children.'],
    intro: [
      ['villalba', 'The stone is warm. It lies in the poncho purring like a cat.'],
      ['gomez', 'Tomorrow one of us has to report how we got it. We had best agree on what happened.'],
      ['rojas', 'That is simple. I shall tell it.'],
      ['arandu', 'Everybody tells it. Then we choose the one who lies least.'],
      ['bloom', 'I was there.'],
      ['takeda', 'Sake.']
    ],
    skryt: { rojas: 'There were forty. At least.', bloom: 'Three words. The rest with his fists.', gomez: 'Tells it like a post-mortem.', villalba: 'Smallest of all, and worst.', arandu: 'The spirits did most of it.', takeda: 'One cut. Then tea.' },
    borjan: {
      rojas: [['rojas', 'The altar was empty, and in through the door came forty riflemen. I asked the others to hold the door. It was not needed.'], ['gomez', 'Forty.'], ['rojas', 'I counted them afterwards. It took a while.']],
      bloom: [['bloom', 'They came. I hit.'], ['rojas', 'You are welcome to elaborate a little.'], ['bloom', 'The dead came. I hit them too.']],
      gomez: [['gomez', 'I went forward alone, since I am the only one here who knows where it hurts. The first got a diagnosis. The second got a referral.'], ['rojas', 'And the conquistadors?'], ['gomez', 'Dead on arrival. I let them die once more, to be on the safe side.']],
      villalba: [['villalba', 'I am the smallest, so they never saw me coming. The last thing the first rifleman saw was my knee.'], ['rojas', 'And then you caught sight of El Pombero.'], ['villalba', 'Then I fought El Pombero. That is the whole story, Rojas.']],
      arandu: [['arandu', 'I asked the spirits for help, and they sent a jaguar. It did the rest.'], ['villalba', 'I saw no jaguar.'], ['arandu', 'It saw you. It thought you looked hungry, and left you alone.']],
      takeda: [['takeda', 'I went forward. One cut. Then we drank tea.'], ['rojas', 'We did not drink any tea.'], ['takeda', 'You did not drink any tea.']]
    },
    slut: {
      rojas: [['gomez', 'There were two riflemen, Rojas.'], ['rojas', 'Two who fought like forty. That is how one counts.'], ['villalba', 'And the cannon? Inside a temple?'], ['rojas', 'It was standing there.']],
      bloom: [['villalba', 'And the little hairy one?'], ['bloom', 'Him I hit last.']],
      gomez: [['bloom', 'The syringe.'], ['gomez', 'The syringe was exactly that big. I am a doctor. I do not exaggerate measurements.']],
      villalba: [['rojas', 'That was a beautiful poem, Villalba.'], ['villalba', 'Sleep with one eye open tonight.']],
      arandu: [['gomez', 'I have been patching people up for twenty years. No jaguar makes wounds like those.'], ['arandu', 'No. It was a spirit.']],
      takeda: [['rojas', 'And the stone? How did we get the stone itself?'], ['takeda', 'Sake.']]
    },
    sist: [['arandu', 'The stone we traded for Takeda\'s sake. That is the only true thing that has been said tonight.'], ['gomez', 'In the report I shall write that we were given it as a gift.'], ['rojas', 'Write forty riflemen.']],
    rad: 'At the campfire: {namn} tells it',
    sant: 'Skip the boasting: just say how it went',
    paus: 'Pause in the story', om: 'Start the story again', byt: 'Let somebody else tell it'
  },
  slutRubrik: 'The Thunderstone is yours',
  slut: [
    'El Pombero stays sitting on the altar with the sake bottle between his knees, humming. He does not wave, but he does not throw anything after you either.',
    'Tupã\'s Thunderstone is heavier than it looks. Rojas wraps it in his poncho. Outside the rain has stopped, and far away, over towards Humaitá, there is a rumbling as if something has woken up and is in a good mood.'
  ]
};
// Alla repliker som en lista med fasta id, för röstmanuset (tts/exportera.js) och för uppspelningen
var karta = null;
MA.allaRepliker = function () {
  var ut = [], sett = {}; function lagg(scen, id, vem, text) { if (sett[text]) return; sett[text] = 1; ut.push({ id: 'ask_' + id, scen: 'The Thunderstone: ' + scen, vem: vem, text: text }); }
  [['flod', 'The river'], ['over', 'The river'], ['djungel', 'The jungle'], ['lager', 'The camp'], ['lagerEfter', 'The camp'], ['tempel', 'The temple'], ['final', 'At the altar']].forEach(function (g) { MA[g[0]].forEach(function (r, i) { lagg(g[1], g[0].toLowerCase() + '_' + (i < 9 ? '0' : '') + (i + 1), r[0], r[1]); }); });
  Object.keys(MA.flodRop).forEach(function (k) { MA.flodRop[k].forEach(function (t, i) { lagg('The river, shout', 'rop_' + k.toLowerCase() + '_' + (i + 1), MA.flodVem(k), t); }); });
  [['djungelRop', 'The jungle, shout'], ['lagerRop', 'The camp, shout'], ['tempelRop', 'The temple, shout']].forEach(function (g) { Object.keys(MA[g[0]]).forEach(function (k) { lagg(g[1], g[0].replace('Shout', '').toLowerCase() + '_rop_' + k.toLowerCase(), MA[g[0]][k][0], MA[g[0]][k][1]); }); });
  // lägerelden
  var E = MA.eld; E.intro.forEach(function (r, i) { lagg('The campfire', 'eld_intro_' + (i + 1), r[0], r[1]); });
  Object.keys(E.borjan).forEach(function (k) { E.borjan[k].forEach(function (r, i) { lagg('The campfire, ' + k + ' tells it', 'eld_' + k + '_b' + (i + 1), r[0], r[1]); }); E.slut[k].forEach(function (r, i) { lagg('The campfire, after ' + k, 'eld_' + k + '_s' + (i + 1), r[0], r[1]); }); });
  E.sist.forEach(function (r, i) { lagg('The campfire', 'eld_sist_' + (i + 1), r[0], r[1]); });
  return ut;
};
MA.flodVem = function (k) { return /^fri/.test(k) || k === 'luft' ? 'bloom' : /^pir|blod/.test(k) ? 'arandu' : k === 'sten' || k === 'nara' ? 'rojas' : k === 'halv' ? 'takeda' : 'villalba'; };
MA.tal = function (text) { if (!karta) { karta = {}; MA.allaRepliker().forEach(function (r) { karta[r.text] = r.id; }); } return karta[text] || null; };
})();
