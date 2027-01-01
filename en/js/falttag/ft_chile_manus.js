/* Fälttåget – resan till Chile, manuset (ft_chile_manus.js).

   April 1864, sju månader före kriget. Spelaren rider över Anderna med elitstyrkan för att tala med
   Chiles president José Joaquín Pérez. Resan är spelets första uppdrag och dess övning: varje sorts
   moment som kommer senare i kriget får prövas här först, med någon bredvid som förklarar.

   Här står bara text. Bilderna ligger i ft_chile_rit.js och gången i ft_chile.js. Filen går att läsa i
   Node, så att röstmanuset (tts/tillagg_chile.js) hämtar replikerna härifrån.

   Vem som talar står först i varje stycke:  P: presidenten  T: Tomás  R: Rojas  B: Bloom  V: Villalba
   G: Gómez  K: Takeda.  Stycken utan märke läses av berättaren. Märket visas inte i spelet.

   Det som är historia: Pérez var president 1861–1871, hade varit diplomat i Förenta staterna, Frankrike och
   Buenos Aires och tog tidningarnas satir med gott humör. Järnvägen Santiago–Valparaíso invigdes i september 1863.
   Spanien tog Chinchaöarna från Peru den 14 april 1864. Korvetten Esmeralda var Chiles enda riktiga krigsfartyg,
   och Arturo Prat var sexton år och kadett ombord. Williams Rebolledo förde Esmeralda 1865; att han gjorde det redan våren 1864 är ett antagande.
   Det som är påhittat: gudsonen Tomás och hans ångslup, övningarna och allt som sägs. */
(function (root) {
'use strict';
var FT = root.FT = root.FT || {};
var C = FT.CHILE = {};

C.ROLLER = { P: 'perez', T: 'tomas', R: 'ask_rojas', B: 'ask_bloom', V: 'ask_villalba', G: 'ask_gomez', K: 'ask_takeda', A: 'chile_rencoret', O: 'chile_urrutia' };
C.ren = function (s) { return String(s).replace(/^([A-Z]):\s*/, function (a, b) { return C.ROLLER[b] ? '' : a; }); };
C.vem = function (s) { var m = /^([A-Z]):/.exec(s); return (m && C.ROLLER[m[1]]) || 'berattare'; };

C.TITEL = 'The journey to Chile';
C.INTRO = [
  'April 1864. Seven months before the steamer was brought in to Asunción there was still peace, and you were sent across the Andes with four soldiers to speak with the President of Chile.',
  'It came to three days in Santiago and Valparaíso. Almost everything you later needed to know in the war you got to try there first, in peace and quiet.'];
C.HJALP = ['Read, and choose. There is no clock.', 'Nothing on this journey can be failed. You may practise again as many times as you like.', 'The journey is saved after each part. If you leave it you carry on where you were.'];

// ═════════ Del 1: över bergen, och samtalet i La Moneda ═════════
C.ANKOMST = {
  berget: { plats: 'anderna', text: [
    'The mules walk in single file up the pass at Uspallata. The air is so thin that Rojas has stopped talking, and none of you has ever known that to happen before.',
    'Bloom carries two packs. One of them is Villalba\'s, and nobody lets on.',
    'Capitana Gómez counts everyone\'s breaths and writes them down in a small book. That is as close to tenderness as she comes.'],
    val: [{ t: 'Ride down towards Santiago ›', till: 'moneda' }] },
  moneda: { plats: 'moneda', text: [
    'Santiago, a week later. La Moneda was once built for striking coins, and now the country is governed from there.',
    'President José Joaquín Pérez is a little over sixty and has been a diplomat in the United States, France and Buenos Aires. The newspapers make fun of him every week, and it is said that he is the one who laughs the most.',
    'He does not stay seated behind his desk. He comes round it, takes your hand in both of his and looks as though he had been waiting all week for you in particular.',
    'P: – Paraguay! The country without debts. Sit down, sit down. I have heard that you have a railway. We have one too, since September. It cost more than it should have, but now I can have breakfast here and dinner by the sea.',
    'P: – Well. You have ridden over a mountain to say something, so say it. And never mind my interfering. I have sat in your chair in three capitals, and I know how hard it is.'],
    val: [{ t: 'Begin the conversation ›', till: 'r0' }] }
};

// Samtalet: fyra frågor, tre svar på varje. p = hur mycket svaret är värt. Presidenten säger efter varje svar varför.
C.SAMTAL = [
  { lage: ['P: – We shall begin with the hardest part. Why should Chile care what happens by a river on the other side of the mountains?'], val: [
    { t: '"What can be done to a small country by a river can be done to a small country by a sea."', p: 2, min: 'glad', svar: [
      'P: – That was diplomatically put. Do you know why?',
      'P: – You did not speak about yourself. You spoke about me. There is a Spanish squadron lying off Peru at this moment, and I sleep badly. Whoever begins with the other man\'s worries is always allowed to finish.'] },
    { t: '"Paraguay is the best-run country in South America. You ought to admire that."', p: 0, min: 'skratt', svar: [
      'The President laughs until his waistcoat strains.',
      'P: – That was not quite ideal. It may very well be true, but nobody has ever made a friend by asking to be admired.',
      'P: – Say instead what you and I have in common. Leave the boasting to others. It sounds better in their mouths.'] },
    { t: '"Whoever does not help us now need not count on us later."', p: -1, min: 'allvar', svar: [
      'He laughs, but briefly.',
      'P: – Ouch. That was a threat, and you have not even had time to finish your tea.',
      'P: – A threat works once, and only if one has something to threaten with. You have ridden for six weeks to get here. I know that, and you know that I know it.'] }] },
  { lage: ['P: – Good. The next question is the one everybody asks, though most are too polite to say it aloud. What does Chile get for its trouble?'], val: [
    { t: '"What we buy from abroad can go through Valparaíso: your harbour dues, your railway. And an Argentina that looks east is not looking this way."', p: 2, min: 'glad', svar: [
      'P: – That was diplomatically put, and I shall tell you why. You gave me three things that can be reckoned up, and none of them was a gift.',
      'P: – A gift makes the receiver suspicious. A bargain puts him at ease. Remember that when people ask what you have to offer.'] },
    { t: '"Paraguay\'s eternal friendship."', p: 0, min: 'skratt', svar: [
      'The President laughs heartily and pours more tea for you both.',
      'P: – Eternal friendship! I have had that from four countries, and we have been at war with two of them since.',
      'P: – It was not wrong, only empty. A man who asks what he gets wants something to show his finance minister.'] },
    { t: '"Gold. As much as you ask."', p: -1, min: 'allvar', svar: [
      'P: – No, no, no. Never say "as much as you ask" to anyone sitting behind a desk.',
      'P: – In the first place he will then ask for more than you have. In the second he will wonder why you are so eager. The one in a hurry always pays the most.'] }] },
  { lage: ['He leans back and clasps his hands over his stomach.', 'P: – Now a nasty question. Your President, López. They say he is a hard man. What do you say to that?'], val: [
    { t: '"He is a hard man, and I do not intend to deny it. But it is the country I speak for, not him."', p: 2, min: 'glad', svar: [
      'The President nods for a long time.',
      'P: – That was the best thing you have said today. You did not lie, and still you left nobody in the lurch.',
      'P: – A diplomat who lies about what everybody already knows has used up his word. After that nobody believes the rest either.'] },
    { t: '"He is loved by all his people."', p: -1, min: 'skratt', svar: [
      'He laughs so hard that he has to take off his spectacles.',
      'P: – All! Not even my wife loves all of me.',
      'P: – That was not ideal. I have people in Asunción, and they write letters. Never say anything the other man can look up.'] },
    { t: '"He is not the one we should be talking about."', p: 0, min: 'allvar', svar: [
      'P: – Oh yes, he was. I asked, after all.',
      'P: – Stepping aside works once. But whoever steps aside too often ends up with only the questions he does not want. Answer briefly and honestly, and then change the subject. In that order.'] }] },
  { lage: ['P: – The last question, and it is the most important. What are you asking of me? Say it in a single sentence.'], val: [
    { t: '"That your ports stay open to us, for payment. And that Chile speaks up if anyone wants to carve up a neighbouring country."', p: 2, min: 'glad', svar: [
      'P: – That I can say yes to before dinner. Do you know why?',
      'P: – It was small, it was clear, and it costs me nothing today. Whoever asks for a little often gets more. Whoever asks for everything gets a cup of tea and an apology.'] },
    { t: '"That Chile puts its army on our side, if it comes to war."', p: -1, min: 'skratt', svar: [
      'The President laughs until he has to wipe his eyes.',
      'P: – My army! It fits in a meadow, and that meadow you shall see the day after tomorrow.',
      'P: – That was not ideal. Never ask for what the other man cannot give. Then he has to say no, and after a no it is hard to say yes to anything else.'] },
    { t: '"Your goodwill."', p: 0, min: 'glad', svar: [
      'P: – You have it. You have had it since you came in through the door.',
      'P: – But goodwill cannot be signed. Say what you want me to do on Monday morning. Otherwise I shall only remember that you were pleasant.'] }] }
];
C.SAMTAL_SLUT = {
  hog: ['The President gets up and rings a small bell for more tea.',
    'P: – You have talent, and you did not get it from me. I have only told you what you did.',
    'P: – One more thing, and it is the only one that is hard. Here I said what was right and wrong. Nobody else will do that. Mitre smiles as kindly at a bad answer as at a good one.'],
  mellan: ['P: – Not bad. You put a foot wrong a couple of times, and you saw it in my face each time. That is half the art.',
    'P: – The other half is harder. Here I said what was wrong. Nobody else will do that. Mitre smiles as kindly at a bad answer as at a good one.'],
  lag: ['The President wipes his spectacles and looks almost moved.',
    'P: – I have not had such fun since my brother-in-law tried to sell me a mine. You said nearly everything one should not say, and you did it in good humour.',
    'P: – But listen now. Here I laughed and explained. Nobody else will do that. Mitre smiles as kindly at a bad answer as at a good one, and then he writes to Rio.'],
  rad: 'P: – Three things to take home with you. Begin with the other man\'s worries. Never lie about what he can look up. Ask for a little, and say it clearly.'
};
C.GUDSON = { plats: 'moneda', text: [
  'He sees you to the door, and there he stops with his hand on the handle.',
  'P: – Now we are done with politics. I have a worry that is worse. My godson Tomás has bought a steam launch.',
  'P: – He has read a book about steam engines. One. The launch lies in Valparaíso and will not go, and I have heard that you in Paraguay build your own steamers.',
  'P: – The train leaves at seven tomorrow. Come along, and you shall see the sea. It usually makes an impression on people from inland.'] };

// ═════════ Del 2: tåget, hamnen och ångslupen ═════════
C.SLUPEN = {
  taget: { plats: 'tag', text: [
    'The train to Valparaíso crosses more bridges than you have seen in your whole life. The President sleeps all the way, with his hat over his face.',
    'Rojas holds on to the bench with both hands.',
    'R: – It goes too fast. Nothing this heavy should go this fast.',
    'G: – We have one just like it at home. You have ridden on it.',
    'R: – That one goes slower. It has the sense to be ashamed.'],
    val: [{ t: 'On ›', till: 'hamnen' }] },
  hamnen: { plats: 'hamn', text: [
    'Valparaíso lies like an amphitheatre round the bay, with the houses climbing the hills. Out in the roads lies the corvette Esmeralda, which is almost the whole of Chile\'s navy.',
    'At a jetty below the customs house lies a small steam launch with the name Copihue painted in gold. Out of the hatch sticks a pair of boots.',
    'T: – Godfather! She won\'t go. I have done everything it says in the book.',
    'Tomás is twenty years old and black with soot up to the elbows. He bows to you with a spanner in his hand and then puts it down on the engine, a hand\'s breadth from the crank.',
    'P: – I shall sit here on the quay and watch. It is what I am best at.'] }
};
C.OV_MASKIN = {
  halsning: '"I have not touched anything since Tuesday," says Tomás proudly. "Everything is where I put it."',
  stadRubrik: 'The steam launch Copihue at the jetty in Valparaíso',
  stadText: 'Before an engine is started you look to see what is lying loose. Three things down here do not belong where they are lying. Tap them, or drag them to where they should be.',
  startKnapp: 'Cast off from the jetty',
  startText: '10.00. The Copihue casts off. Across the bay and back, and Tomás stands beside you and listens.',
  rubrik: 'Valparaíso · the trial run with the Copihue',
  tips: {
    torr_glid: 'Tomás: "Do you hear? It squeals, twice every turn." Tap the part of the engine where you think it is.',
    blot_ved: 'Tomás: "Now it is hissing and crackling over by the fire." Tap the firebox and see what the stoker is up to.',
    pump: 'It has grown quieter. Something that clicked before no longer clicks.' },
  tips2: {
    torr_glid: 'The squeal comes from the crosshead, where the piston rod slides back and forth. Tap there, and choose to oil the slide bars.',
    blot_ved: 'The stoker is taking the wood from the wrong bin. Tap the firebox and choose wood from the dry bin.',
    pump: 'The feed pump has stopped, and then the water in the boiler sinks without a sound. Tap the pump and clear the check valve.' },
  slut: {
    lysande: ['The Copihue runs like clockwork', 'The launch comes alongside again without having stopped a single time. Tomás stands for a long while looking at the engine, as if it had learnt to talk.', '"You listened," he says. "I have only looked."'],
    seger: ['She goes!', 'The launch comes alongside again. All three faults you found yourself, by ear.'],
    taktisk: ['There and back, with a little help', 'The launch comes alongside again. One of the faults Tomás got to before you, and he says nothing about that.', 'Listen for what changes. A new sound is a fault, and a sound that disappears is one too.'],
    nederlag: ['Back at the jetty, in the end', 'The launch comes alongside again, late, and Tomás has done most of it himself. He still looks happier than he has for a long time. Somebody has finally been down there with him.', 'Listen for what changes. A new sound is a fault, and a sound that disappears is one too.'],
    stok: 'What was left lying on the floor plates caused trouble on the way. An engine does not forgive what lies loose.',
    sist: 'One night further on you will stand in a bigger engine room, in the dark, and then nobody will be standing beside you to explain.' }
};

// ═════════ Del 3: stranden och torkställningen ═════════
C.STRANDEN = {
  plask: { plats: 'hamn', text: [
    'The President applauds from the quay, calmly, as at the theatre.',
    'Tomás steps ashore to receive the congratulations and steps instead straight down between the launch and the jetty.',
    'Bloom lifts him up by the collar with one hand and sets him on the quay. He is streaming with water.',
    'G: – Off with the coat. Whoever goes about wet in this wind is lying in a fever tomorrow, and then I am the one who has to sit up.'],
    val: [{ t: 'On ›', till: 'veden' }] },
  veden: { plats: 'strand', text: [
    'P: – There is driftwood all along the shore. You who have been in the field surely know how to get something dry?',
    'Capitana Gómez looks at him as at a patient who has asked a good question.',
    'G: – In the field more die of wet and dirt than of bullets. A soldier with dry clothes stays healthy. That is why a company builds its drying racks before it builds anything else.',
    'G: – Two posts with a fork, a rail between them, and the feet driven in so the wind does not take it. Then we hang the wet things on it and see whether it stays up.'] }
};
C.OV_TORK = { t: {
  klyka1: 'Begin with a post. The tool Fork is selected: drag from the ground and straight up, about a metre and a half.',
  klyka2: 'One more post, some way from the first. The rail is to lie in the forks.',
  sla: 'Choose Long branch or Tacuara and drag from one fork to the other. That is what the washing hangs on.',
  pala: 'Choose Drive in and tap the feet of the posts. A post that is driven in stays up when the wind takes hold.',
  prova: 'Now it can be tried with wet washing. If you want it steadier you can brace it with more branches or rope first.',
  provar: 'The washing is hung on. Now the wind comes in from the sea.',
  holl: 'It stands. Tomás\'s coat hangs dripping, and Gómez nods.',
  rasade: 'It gave way. See where it broke, rebuild and try again. Posts that are not driven in topple, and a long rail snaps in the middle.',
  vidare: 'It gave way again. You can rebuild, or go on anyway. In the field you get more tries.' } };

// ═════════ Del 4: krogen i gränden, och Takeda ═════════
C.KROGEN = {
  rocken: { plats: 'strand', holl: [
    'The coat hangs in the wind and drips. Gómez feels the rail, tugs at a post and says nothing, and she says nothing finer than that about anybody\'s work.',
    'G: – Make a drawing of it. At home every company must be able to build one like it.'],
    inte: [
    'The coat lies in the sand. Gómez hangs it over Bloom\'s arm instead, since he is standing still anyway.',
    'G: – You will get more tries in the field. Remember what gave way first.'],
    val: [{ t: 'On ›', till: 'granden' }] },
  granden: { plats: 'krog', text: [
    'The President takes the evening train home and promises to come back for the exercise. Tomás wants to stand you dinner, and he knows a place.',
    'The place lies in an alley above the harbour and has no sign. Inside sit whalers, customs men and an Englishman who is asleep.',
    'By the wall sits a man alone, straight-backed, with a small earthenware flask and a cup no bigger than a thimble. He has two swords in his belt, and nobody sits at the nearest tables.',
    'T: – He came across the Pacific on a merchant ship a year ago. His name is Takeda. Why he travelled he has never said, and nobody has dared to ask twice.',
    'The man looks at you, for a long time. Then he pushes an empty cup across the table and sets the flask midway between you.'],
    val: [
      { t: 'Pour for him first', liten: 'The flask stands in the middle of the table.', sake: 'ratt', till: 'ratt' },
      { t: 'Pour for yourself and drink a toast', sake: 'sjalv', till: 'sjalv' },
      { t: 'Decline. You are here on duty.', sake: 'nej', till: 'nej' }] },
  ratt: { plats: 'krog', text: [
    'You fill his cup. He waits until you have put the flask down, then takes it and fills yours.',
    'He bows, briefly. It is the first time in a year that anyone in Valparaíso has understood that one does not pour for oneself.',
    'K: – Sake.',
    'That is the whole of his first sentence, and he looks pleased with it.'],
    val: [{ t: 'On ›', till: 'stalet' }] },
  sjalv: { plats: 'krog', text: [
    'You pour for yourself. The man looks at the cup and then at you, with the same expression as when someone walks in with their boots on.',
    'Then he fills his own cup, slowly, so that you have time to see how lonely it looks.',
    'Gómez leans forward.',
    'G: – The flask stood in the middle of the table. He was waiting for you to pour for him. The President would have seen that in two seconds.',
    'You top up his cup. He bows, briefly, and fills yours.'],
    val: [{ t: 'On ›', till: 'stalet' }] },
  nej: { plats: 'krog', text: [
    'You shake your head. The man draws the cup back without moving a muscle, and the room grows colder.',
    'R: – One does not decline the first thing somebody offers. That holds in Asunción, and it surely holds where he comes from.',
    'Rojas takes the flask, fills the man\'s cup first and then yours. The man bows, briefly. To Rojas.'],
    val: [{ t: 'On ›', till: 'stalet' }] },
  stalet: { plats: 'krog', text: [
    'Rojas tastes, and his face does something none of you has seen it do before.',
    'R: – It tastes like warm rain. I want more.',
    'Villalba asks about the swords. Takeda lays the short one on the table and draws it an inch out of the scabbard. The steel has a pattern like running water.',
    'V: – We have no steel like that at home.',
    'K: – No.'],
    val: [{ t: 'On ›', till: 'foljer' }] },
  foljer: { plats: 'krog', text: [
    'He knows twenty words of Spanish and uses four of them. But he has seen Bloom carry Tomás by the collar, and he has seen who poured for whom.',
    'When you get up to leave he gets up too, takes the flask under his arm and places himself beside Bloom, as if the matter had been settled long ago.',
    'T: – What did he say?',
    'R: – Nothing. That is what is so good about him.'] }
};

// ═════════ Del 5: fältövningen på Playa Ancha ═════════
C.FALTET = {
  angen: { plats: 'falt', text: [
    'Playa Ancha, the plain on the heights above the harbour. Two Chilean forces are drawn up in the morning haze, one with blue bands round the arm and the other with red.',
    'The President sits on a folding chair with a rug over his knees and a basket beside him.',
    'P: – The Spaniards have taken the Chincha Islands from Peru. The news came with the steamer last night. Now Congress wants me to have an army, preferably before Friday.',
    'P: – So we practise. Blank rounds, and umpires with white flags who point out those who are hit. The ones who are hit get to go and sit in the shade, and that tends to be popular.'],
    val: [{ t: 'On ›', till: 'kullen' }] },
  kullen: { plats: 'falt', text: [
    'P: – The colonel has promised that you may lead the blues. The reds stand on the hill with a flag. Take it before the trumpet sounds the end.',
    'Bloom looks at the hill, then at the guns and then at you.',
    'B: – The guns first.',
    'It is the longest thing he has said on the whole journey.'] }
};
C.OV_SLAG = {
  tips: {
    valj: 'Tap one of the blue units on the left.',
    flytta: 'The bright hexes show how far the unit can go. Tap a bright hex closer to the hill.',
    narmare: 'Move more units forward. The enemy is seen only when you come close, and whoever is within range gets a red ring. The guns reach two hexes.',
    anfall: 'Red ring: an enemy within range. Tap it, and you see what the attack is expected to cost.',
    bekrafta: 'The figures are a guess at the losses. Tap the enemy once more, or ATTACK.',
    avsluta: 'Each unit may move once and attack once per turn. When you are satisfied you tap End turn, and then the red side moves.',
    vanta: 'The red side moves. See what they do with whoever stands closest.',
    fritt: 'Let the guns fire on the hill before the infantry goes forward. Whoever stands on a height is hard to shift.',
    bratt: 'Soon the trumpet will sound. The flag is taken by the unit that moves into the hex on the hill.' },
  grad: { lysande: 'The hill taken in style', seger: 'The hill taken', taktisk: 'The hill taken at the last moment', nederlag: 'The red flag still stands' },
  efter: 'In the war the battles look like this, only bigger, and there nobody gets to go and sit in the shade.'
};

// ═════════ Del 6: bomullssäckarna i bukten ═════════
C.BUKTEN = {
  lunchen: { plats: 'falt', text: ['The President hands out cold chicken from the basket, to the reds as well.'],
    grad: {
      lysande: 'P: – You took the hill, and you let the guns do their work first. My colonels usually do it the other way round and then blame the terrain.',
      seger: 'P: – You took the hill, and you let the guns do their work first. My colonels usually do it the other way round and then blame the terrain.',
      taktisk: 'P: – You took it, at the last minute. In a real war the last minute is usually a minute too late, but today it will do until lunch.',
      nederlag: 'P: – The flag still stands. It does not matter. That hill has stood there for a thousand years and has grown used to winning.' },
    sist: 'P: – Eat now. This afternoon you are going out on the water, and one does not do that on an empty stomach.',
    val: [{ t: 'On ›', till: 'redden' }] },
  redden: { plats: 'bukt', text: [
    'Down in the bay lies the Esmeralda with steam up. She is Chile\'s only real warship, and Commander Williams handles her like a violin.',
    'Beside her lies the steamer Maipú. On both decks sailors sit sewing up sacks.',
    'P: – Powder costs money, and Congress has not voted any. So we shoot with cotton. A sack that hits leaves a white mark, and the cadets count the marks.',
    'One of the cadets on the Esmeralda is sixteen and already stands with the slate in his hand. His name is Prat, and he counts carefully.'],
    val: [{ t: 'On ›', till: 'ombord' }] },
  ombord: { plats: 'bukt', text: [
    'Rojas looks at the water for a long time.',
    'R: – I shall stay ashore and guard the basket.',
    'Bloom comes aboard. He plants himself in the middle of the deck, as far from both rails as he can get, and holds on to the mast.',
    'P: – You take the Maipú. The helm steers, the telegraph sets the speed, and the guns sit on the sides. That last part everybody forgets. A ship does not fire forwards. She has to lay herself side on.'] }
};
C.OV_SJO = {
  dag: 'The bay of Valparaíso · April 1864', rubrik: 'Cotton sacks against the Esmeralda',
  text: ['You steer the steamer Maipú. Opposite lies the corvette Esmeralda. The guns are loaded with sacks of cotton, and the first to score six hits has won.'],
  punkter: [
    '<b>The telegraph</b> sets the speed: Astern, Stop, Slow, Half or Full. The ship obeys slowly.',
    '<b>The helm</b> turns her. The arrows move it one step at a time, and Midships straightens her up.',
    '<b>The broadsides</b> fire straight out to the sides. Place yourself so that the Esmeralda comes into the green arc, and tap when the button is lit.',
    'After a shot it takes a while to reload. The other side may be loaded in the meantime.'],
  startText: 'The signal goes to the masthead. Set the telegraph to Half or Full.',
  tips: {
    fart: 'Begin with the speed. Tap Half or Full on the telegraph.',
    bage: 'Turn with the helm until the Esmeralda lies straight out from your side, in the green arc. A ship does not fire forwards.',
    eldB: 'She is in the arc on the port side. Tap Port broadside.',
    eldS: 'She is in the arc on the starboard side. Tap Starboard broadside.',
    eldNu: 'She is in the arc and the guns are loaded. Fire!',
    ladda: 'The guns are reloading. Keep abeam of her meanwhile, or turn and give her the other side.',
    grund: 'Aground. Set the telegraph to Astern, or tap Back off when the button appears.',
    fritt: 'At close range the sacks hit better. But if you come too close you will not have time to turn away.' },
  traff: 'A hit! A white mark on the Esmeralda.', mot: 'Cotton all over the deck! The Esmeralda scores a hit.',
  stot: 'The umpire blows his whistle. It is the sacks that are meant to arrive, not the bow.',
  grans: 'The buoys. The exercise may not go further out.',
  slut: {
    lysande: ['The Esmeralda is as white as a miller', 'Six marks on the Esmeralda\'s side, and hardly any on yours. Commander Williams salutes from the bridge, and he is said not to do that often.'],
    seger: ['Most marks to the Maipú', 'Cadet Prat counts twice and then writes it down. The Maipú won.'],
    taktisk: ['The same number of marks', 'Cadet Prat counts twice. It was a draw, and he writes that down as gravely as everything else.'],
    nederlag: ['The Esmeralda won', 'The Maipú is white with cotton from stem to stern. Williams has done this before.'],
    sist: 'At a river further on the shot is made of iron. Helm, telegraph and broadsides work the same way there.' }
};

// ═════════ Del 7: avskedet och vägen hem ═════════
C.HEM = {
  kajen: { plats: 'kaj', text: [
    'The evening before you ride, the President takes you out on the quay. The bay lies smooth, and the Esmeralda has lit her lanterns.',
    'P: – You have spoken with a president, mended an engine, built something that had to stand in the wind, attacked a hill and fired cotton at Chile\'s navy. All in three days.',
    'P: – I have heard what is being said in Buenos Aires and in Rio, and I believe you will need all of it. I hope I am wrong.',
    'P: – Write to me. A president nobody writes to becomes like a lighthouse in the middle of the country.'],
    val: [{ t: 'Ride home ›', till: 'passet' }] },
  passet: { plats: 'anderna', text: [
    'You ride home over the pass with one man more than you came with. Takeda carries his flask himself.',
    'In the pack lie the drawing of a drying rack, in Gómez\'s hand, and a letter from the President that begins with the words "My good friend".',
    'It takes six weeks to get home. Then winter and spring go by, and in November a Brazilian steamer lies in the harbour at Asunción, under guard.',
    'The rest you know.'] }
};
C.SLUTKORT = {
  rubrik: 'At home in Asunción',
  ingress: 'This is what you bring with you from Chile:',
  rader: [
    'Conversation: begin with the other man\'s worries, never lie about what can be looked up, and ask for a little.',
    'The engine room: tidy up before you start, and listen for what changes.',
    'The camp: dry clothes keep soldiers healthy.',
    'The battle: the guns first. Whoever stands on a height is hard to shift.',
    'The naval battle: a ship fires to the sides.'],
  brev: 'The President in Santiago remembers the conversation. It carries weight when the envoys come: Diplomacy +1.',
  knapp: 'To the war ›'
};

// Delarna i tur och ordning. typ 'saga' berättas, 'ovning' spelas i det riktiga momentet.
// ═════════ Rådgivaren: att skriva en order (ft_chile_order.js) ═════════
// Skaparens idé: innan spelaren möter AI-officerare och sändebud i kriget ska han ha fått pröva. Presidentens
// sekreterare tar honom åt sidan och förklarar, och sedan skriver han en instruktion till ett sändebud och en
// order till en officer. Det som inte står i ordern bestämmer mottagaren själv.
C.ORDER = {
  intro: [
    'The morning after, in the yard of the lodging house. A small man in a grey coat is drinking chocolate by the well and gets up when you come.',
    'A: – Evaristo Rencoret, the President\'s secretary. His Excellency asked me to take you aside for a moment, before the trumpets begin.',
    'A: – You are going to write orders, Captain. To officers who stand a hundred kilometres away, and to envoys you will not see for half a year.',
    'A: – The man who receives the order does what it says. What it does not say he decides himself, by his own lights. And his head is not yours.',
    'A: – Four things should be in it. What he is to achieve. Where and when, or in what tone. What he must not do. And what applies if it all goes wrong.',
    'A: – Write as to a sensible man who has never met you. Try it, and you will see.'],
  dipl: {
    rubrik: 'The note for the envoy', vem: 'Rojas', led: ['mal', 'ton', 'grans', 'fel'],
    namn: { mal: 'what he is to find out or achieve', ton: 'in what tone he is to speak', grans: 'what he must not promise', fel: 'what he does when he gets a question he has no answer to' },
    lage: ['A: – The consul of Peru lives at the Hotel Aubry by the harbour. Since the Spaniards took the Chincha Islands he has been looking for friends, and he has asked after you.',
      'A: – You have not the time. Send your sergeant with the straight back and the loose tongue. What is he to take with him on a note?'],
    uppgift: 'Write the instruction for Rojas.', plats: 'For example: what he is to find out, how he is to sound, what he must not promise …',
    fardiga: [['A well-considered note', 'Find out what Peru wants from us and what they can give. Be friendly and listen more than you talk. Promise nothing, neither troops nor money. If he asks what Paraguay wants, say that you will pass the question on, and come back to me this evening.'], ['A hasty note', 'Go and talk to the Peruvian.']],
    ja: { mal: 'R: – Peru wants rifles and a promise that nobody lets the Spaniards land to the south. They can pay in guano and in silver.',
      ton: 'R: – I let him talk. He filled my glass twice, and one does not do that for someone one dislikes.',
      grans: 'R: – I promised nothing. It went against the grain, for he served sardines.',
      fel: 'R: – He asked what Paraguay wants in return. I said I would pass the question on, and went home.' },
    nej: { mal: 'R: – We talked about his cook, about the weather in Callao and about a horse he has sold. You never wrote what I was to find out.',
      ton: 'R: – I came on strong, the way I usually do. He asked whether all Paraguayans bang their fist on the table, or whether it is only the sergeants.',
      grans: 'R: – I promised two thousand men by Christmas. It seemed to make him happy.',
      fel: 'R: – He asked what Paraguay wants in return. It was not on the note, so I said the coast of Bolivia. He went quiet for a while.' },
    dom: ['A: – You sent a man, not an order. All that he made up himself, and he did it in good humour.', 'A: – Most of it was there. What was missing he filled in himself, and you heard how.', 'A: – That is how one writes. He knew what he was to fetch, how he was to sound, where the limit lay and where he was to go when it came to a stop.'] },
  strid: {
    rubrik: 'The order for the captain', vem: 'Captain Urrutia', led: ['mal', 'var', 'nar', 'fel'],
    namn: { mal: 'what he is to take or do', 'var': 'which way he is to take', nar: 'when he is to go', fel: 'what he does if it goes against him' },
    lage: ['A: – Today you lead the blues on Playa Ancha. Behind the ridge on the left stands Captain Urrutia with a squadron of lancers, and he cannot see you from there.',
      'A: – He is brave and in a hurry. Write his order. A rider will take it to him.'],
    uppgift: 'Write the order for Captain Urrutia.', plats: 'For example: what he is to take, which way, on what signal, and what he does if the guns are turned on him …',
    fardiga: [['A well-considered order', 'Stay behind the ridge until the trumpet sounds two blasts. Then ride round the left side of the hill and take the guns from behind. If they turn the guns on you, fall back behind the ridge and send word.'], ['A hasty order', 'Ride and make yourself useful.']],
    ja: { mal: 'O: – The guns, as you wrote. We came from behind, and the gunners barely had time to get up from their breakfast.',
      'var': 'O: – Left of the hill, through the hollow. Nobody saw us until we were there.',
      nar: 'O: – I waited for the signal. It was the hardest thing I have done this year.',
      fel: 'O: – When they turned a gun on us we went back behind the ridge, as it said, and sent word.' },
    nej: { mal: 'O: – You did not write what I was to take. I took the nearest thing, and that was the cook and his wagon.',
      'var': 'O: – You did not write which way. I rode straight over the crest, where everybody could count us.',
      nar: 'O: – You did not write when. I rode at once, and when I got there your infantry was still standing tying its shoes.',
      fel: 'O: – When they turned the guns on us we carried on. The umpires pointed out every single horse.' },
    dom: ['A: – A brave man without orders is an accident on horseback.', 'A: – He did what you wrote. The rest he did the way a lancer does.', 'A: – That order could have been sent a hundred kilometres. He did not need to ask about anything.'] },
  slut: ['A: – Further on, the one who reads will answer you, and you will be able to write more freely. But he still reads only what is written there.',
    'A: – Now they are sounding. His Excellency is already sitting in his folding chair.']
};

C.DELAR = [
  { id: 'ankomst', typ: 'saga', namn: 'Over the mountains, and the conversation with the President' },
  { id: 'slupen', typ: 'saga', namn: 'The train to Valparaíso' },
  { id: 'maskin', typ: 'ovning', namn: 'The steam launch Copihue' },
  { id: 'stranden', typ: 'saga', namn: 'The shore' },
  { id: 'tork', typ: 'ovning', namn: 'The drying rack' },
  { id: 'krogen', typ: 'saga', namn: 'The tavern in the alley' },
  { id: 'order', typ: 'ovning', namn: 'The adviser' },
  { id: 'faltet', typ: 'saga', namn: 'Playa Ancha' },
  { id: 'slag', typ: 'ovning', namn: 'The field exercise' },
  { id: 'bukten', typ: 'saga', namn: 'The bay' },
  { id: 'sjo', typ: 'ovning', namn: 'The cotton sacks' },
  { id: 'hem', typ: 'saga', namn: 'The farewell and the road home' }
];

if (typeof module !== 'undefined' && module.exports) module.exports = FT;
})(typeof window !== 'undefined' ? window : globalThis);
