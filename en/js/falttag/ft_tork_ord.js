/* Fälttåget – verkstadens ord (FT.TorkOrd): platserna, delarna och det Gómez och Bloom säger när tvättställningen ger sig.
   Koderna kommer från ft_tork.js (T3.orsak). Reglerna för texterna, från didaktikprofessorn (docs/TORKSTALLNINGEN.md):
   en orsak i taget, aldrig lösningen i klartext, aldrig ett omdöme om spelaren, och aldrig samma replik två gånger i rad. */
(function () {
'use strict';
var FT = window.FT, O = FT.TorkOrd = {};
O.NAMN = { G: 'Capitana Gómez', B: 'Sargento Bloom' };
O.BILD = { G: 'portraits/elite/gomez.jpg', B: 'portraits/elite/bloom.jpg' };

O.PLATS = {
  strand: { namn: 'The beach at Valparaíso', kort: 'The shore', intro: ['G', '– Sand, sea breeze and four wet garments. Put up something they can hang on, and we will see what the wind thinks.'] },
  cerro: { namn: 'The camp at Cerro León', kort: 'Cerro León', vidare: 'On to Cerro León ›', intro: ['G', '– Six ponchos, and a wet poncho weighs five kilos. Feel free to start with the one you have already designed.'] },
  kasern: { namn: 'The barracks yard in Asunción', kort: 'The yard', vidare: 'On to the barracks yard ›', intro: ['B', '– Stone floor. No digging here. I have tried, and the spade is bent.'] },
  lera: { namn: 'The mud at Estero Bellaco', kort: 'The mud', vidare: 'On to the mud ›', intro: ['G', '– The ground here has no bottom. A hole is full of water before it is finished, and anything that stands on one leg sinks.'] },
  slatt: { namn: 'The open pampa', kort: 'The pampa', vidare: 'On to the pampa ›', intro: ['G', '– Nothing stops the wind here, and tonight it comes from two sides.'] }
};
O.FRI = ['G', '– You can build these in your sleep now. Pick a place, and see how much wind it withstands.'];

// Stöden och stången: det man ställer ut. Resten är tillbehör, som slås av och på.
O.DEL = {
  klyka: { namn: 'Fork', text: 'A post that splits into a fork at the top. That is where the pole rests.' },
  bock: { namn: 'A-frame', text: 'Two branches tied at the top: one leg towards you and one away from you. Drag a foot to set them wider.' },
  trefot: { namn: 'Tripod', text: 'Three legs tied at the top. It takes the longest to build.' },
  sla: { namn: 'The pole', text: 'What the laundry hangs on. Drag it up or down to change the height.' }
};
O.TILLB = {
  grop: { namn: ['Dig in', 'Hole 30 cm', 'Hole 40 cm', 'Hole 50 cm'], text: 'Holes for all the feet. The deeper, the longer it takes.', sten: 'It is stone all the way down here.', lera: 'The hole fills with water before it is finished.' },
  virke: { namn: { klen: 'Thin branch', stor: 'Thick branch', tacuara: 'Bamboo' }, text: { klen: 'Thin as a thumb, and quick to cut.', stor: 'Thick as a wrist. It takes a little longer to cut.', tacuara: 'Tacuara, the bamboo of Paraguay: light, tough and the longest of all.' } },
  mitt: { namn: 'Middle support', text: 'One more forked post, under the middle of the pole.' },
  knut: { namn: 'Tie the pole', text: 'Rope of wild pineapple, caraguatá, around the pole at both ends.' },
  strava: { namn: 'Diagonal', text: 'A branch set slantwise between the post and the pole.' },
  sten: { namn: 'Hang a stone', text: 'A stone in a net under each top. Fifteen kilos apiece.' },
  fotrep: { namn: 'Foot rope', text: 'A rope between the feet of the same A-frame, down by the ground. Then they cannot slide apart.' },
  platta: { namn: 'Board under foot', text: 'A piece of wood under each foot, so that it treads on more ground.' },
  stagf: { namn: 'Rope forward', text: 'A rope from each top down to a peg in the ground. Drag the peg to move it.', sten: 'A rope from each top down to a heavy stone. Drag the stone to move it.' },
  stagb: { namn: 'Rope back', text: 'The same thing, but the other way.', sten: 'The same thing, but the other way.' }
};

// Nästa steg i ord, så länge ställningen inte är färdig
O.NASTA = { stod1: 'Choose a support and set it on the ground.', stod2: 'One more support. Drag the ring on the ground to move it.', sla: 'Put on the pole for the laundry to hang on.', klar: 'Now you can hang up the laundry.', plats: 'Pull the supports apart, so that all the laundry fits.' };

// Gav sig först: … (åt vilket håll och vilket stöd, 0 = vänster, 1 = höger, 2 = mitten)
O.FORST = {
  plan: { fram: 'It fell forward, towards you', bak: 'It fell backward, away from you', ett: ['The left support fell over', 'The right support fell over', 'The support fell over'] },
  ledad: 'The corners folded', ensidigt: 'The rope went slack', smal: { fram: 'The back leg lifted', bak: 'The front leg lifted' },
  sla: 'The pole, in the middle', ben: 'One of the legs', strava: 'The diagonal',
  fot: ['The left foot slid', 'The right foot slid', 'The middle foot slid'], sjonk: ['The left foot sank', 'The right foot sank', 'The middle foot sank'],
  pal: ['The ground around the left post', 'The ground around the right post', 'The ground around the middle post'], uppdragen: 'A post was pulled out of the ground',
  ur_klykan: ['The pole jumped out of the left fork', 'The pole jumped out of the right fork', 'The pole jumped out of the middle fork'],
  knut: 'A knot slid apart', vred: 'The knot twisted', pinne: 'A peg was pulled out of the ground', pinnesten: 'A stone was dragged along', rep: 'A rope snapped', lagt: 'The laundry touched the ground', okand: 'The whole rack tipped over'
};

// Vad de säger. Gómez är rak och torr, Bloom är stor och bygger hellre än han tänker.
O.REPLIK = {
  plan: [['G', '– From the front it stood nicely. From the side it was a single line.'], ['B', '– It went the way where nobody was holding. Like me at the tavern.'], ['G', '– A picture frame on a table does the same, until someone folds out the leg behind it.']],
  ledad: [['G', '– No branch broke. The corners folded, all at once.'], ['B', '– It folded up like a camp stool. I have sat on one of those.']],
  sla: [['G', '– It snapped in the middle, as far from the supports as it could get.'], ['B', '– I heard it creak long before. It was asking for help in the middle.']],
  ben: [['G', '– The leg broke. It had to carry more than it was meant for.'], ['B', '– One leg too few. That is enough to sit down.']],
  fot: [['G', '– The foot left. The rest had no choice.'], ['B', '– It did the splits. I did that once, and I did not mean to either.']],
  sjonk: [['G', '– The foot sank, and the pole went with it on that side.'], ['B', '– It vanished like my boot yesterday. The boot is still down there.']],
  pal: [['B', '– I dug. The wind dug more.'], ['G', '– The post is whole. It was the hole that got bigger.']],
  pal50: [['B', '– I stamped the soil down with both feet. The ground still sided with the wind.'], ['G', '– The post is whole. It was the hole that got bigger.']],
  strava: [['G', '– The diagonal took it until it could take no more.']],
  vred: [['G', '– The knot stayed put. The pole twisted inside it.']],
  ensidigt: [['G', '– The rope held one way. The other way it hung there and rested.'], ['B', '– A rope can pull. It cannot push. I am the other way round.']],
  smal: [['G', '– The wind lifted one leg. After that it only took a little more.'], ['B', '– It stood like a horse on two legs. That looks grand for a little while.']],
  ur_klykan: [['G', '– The pole lay in the fork. Nobody had asked it to stay there.'], ['B', '– It jumped off. I understand it, it was windy.']],
  knut: [['G', '– The knot slipped. It had to hold more than two branches together.'], ['B', '– My knot. I will say no more about it.']],
  pinne: [['G', '– The rope held. It was the peg that travelled.'], ['B', '– The steeper the rope, the more it pulls upward. The peg wanted to see the view too.']],
  pinnesten: [['B', '– The stone came along for the ride. And I was the one who carried it here.'], ['G', '– The rope ran so steeply that it lifted the stone instead of pulling at it.']],
  rep: [['G', '– The rope was tight as a fiddle string, and then there were two ropes.'], ['B', '– Bang! I thought someone was shooting.']],
  uppdragen: [['G', '– It came up like a carrot.'], ['B', '– The hole is still here. It was the post that left.']],
  lagt: [['G', '– The rack is standing, but the sleeves are in the dirt.'], ['B', '– A fine rack, for short soldiers.']],
  okand: [['G', '– It tipped over, all in one piece. Look once more at what moved first.'], ['B', '– It all went at once. Play it slowly once more.']]
};
O.NASTAN = [['G', '– It survived the first gust. It was the second that took it.'], ['B', '– So close! I had already started clapping.']];
O.IGEN = [['B', '– The same spot again. Shall I hold it, so you can see what I have to do?']];
O.RATT = [['G', '– You saw it before I did.'], ['B', '– Right where you pointed. How did you know?']];
O.VISSTE = [['G', '– You knew it before the wind did.'], ['B', '– You said it would hold, and it holds. I ask no more of anyone.'], ['G', '– Correct. And you said it aloud, beforehand. That is the difference between knowing and being lucky.']];
O.HOLL = [['G', '– It stands. I have seen officers who sway more.'], ['B', '– It stands. I held my breath, so it was not me blowing.'], ['G', '– It creaks, it leans, and it comes back. That is exactly how it should sound.']];
// Spelaren sa att den håller, och den gjorde det inte
O.TRODDE = [['G', '– I believed in it too. Look what it did instead.'], ['B', '– I had bet my dinner on it holding.']];
O.SLUT = { rubrik: 'All five places', text: 'Tomorrow a rider leaves for every company with your design under the saddle. Before the month is out it will stand in camps you have never seen, a little crooked now and then, and full of dry shirts.', rad: ['G', '– I have been stitching soldiers together for three years. This is the first thing anyone has made that sends me fewer.'] };
O.TRANG = [['B', '– It holds, but there is laundry left in the basket. It does not fit.']];
// När Bloom har hållit i stången: åt vilket håll han fick ta i mest
O.BLOOM = { djup: ['B', '– It wanted to go forward and back the whole time. Now I want my dinner. Who takes over?'], sida: ['B', '– It wanted to go sideways, like a drunk. Now I want my dinner. Who takes over?'] };
O.BLOOMRAD = { djup: 'Bloom had to hold it forward and back.', sida: 'Bloom had to hold it sideways.' };
// Ta i den: svaret på en hand som trycker, först framåt och sedan i sidled
O.TAI = { stadig: ['G', '– It barely moves. That is a good sign, but the wind pushes harder than I do.'], djup: ['G', '– One hand knocked it over. I pushed forward.'], sida: ['G', '– One hand knocked it over. I pushed sideways.'], mjuk: ['G', '– It gives both ways. It is alive, but it is nervous.'], mjukdjup: ['G', '– It gives when I push forward. Sideways it is steadier.'], mjuksida: ['G', '– Forward it is steady. Sideways it sways.'] };
O.STORM = { brast: ['B', '– There it went! Half a metre per second too much, and not one less.'], holl: ['B', '– It is still standing. The tents are not.'] };
})();
