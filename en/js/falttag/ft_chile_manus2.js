/* Fälttåget – resan till Chile, den utfyllda övningen (ft_chile_manus2.js). Bara på grenen utfylld-tutorial.

   Skaparens idé: spelet är ett sammelsurium av olika moment, och resan ska låta spelaren pröva fler av dem.
   Fem nya delar, och ordningen i C.DELAR skrivs om längst ner:

     styrkan    elitstyrkan presenterar sig i lägret vid Cerro León, innan resan börjar
     logn       presidentens rådgivare, som var tjuvar förut, lär ut hur man hör en lögn
     kallare    myntvalven under La Moneda, i mörker: att hitta in och hitta ut igen (förstaperson)
     lakare     Capitana Gómez hos presidentens läkare: symtom, läkarbok och smittvägar
     vakten     Bloom mot presidentens vakt: närstriden, som vänskapsmatch

   Nya märken först i stycket:  L: López  S: Arandú  X: Lagos  Y: Machuca  Z: Recabarren  D: doktor Fuenzalida
   Påhittat: rådgivarna, doktor Fuenzalida, sargento Mardones och allt som sägs. Historia: lägret vid Cerro León
   upprättades 1864, La Moneda byggdes som myntverk, och sjukhuset San Juan de Dios fanns i Santiago. */
(function (root) {
'use strict';
var FT = root.FT, C = FT.CHILE;
C.ROLLER.L = 'lopez'; C.ROLLER.S = 'ask_arandu'; C.ROLLER.X = 'chile_lagos'; C.ROLLER.Y = 'chile_machuca'; C.ROLLER.Z = 'chile_recabarren'; C.ROLLER.D = 'chile_fuenzalida';

// ═════════ Elitstyrkan presenterar sig ═════════
// vem: den som står framme i bilden. rubrik: namn och en rad om vad hon eller han gör.
C.STYRKAN = {
  lagret: { text: [
    'Cerro León, March 1864. Thirty thousand men are drilling in the camp, and the dust hangs like smoke over the plain from dawn to evening.',
    'Five of them do not drill with the others. Francisco Solano López has picked them out himself, one at a time, and had them trained in things that are in no manual. In the rolls they are listed as orderlies.',
    'L: – Thirty thousand men do the same thing at once. That is an army. These five do what nobody else does, and I have no name for that.',
    'L: – You are in command of them. Let them say for themselves who they are.'],
    val: [{ t: 'Have them step forward ›', till: 'rojas' }] },
  rojas: { vem: 'rojas', rubrik: ['Teniente Emiliano Rojas', 'Goes first. Talks his way in and out of most things.'], text: [
    'R: – Teniente Rojas. I go first, and I talk. Most things can be solved with a conversation, if one is not too particular about the truth.',
    'R: – For the rest I have my sword. I cannot swim, and that has gone well so far.'],
    val: [{ t: 'Next ›', till: 'bloom' }] },
  bloom: { vem: 'bloom', rubrik: ['Sargento "Bloom" Brizuela', 'Carries what is heavy. Stands his ground where the shooting is.'], text: [
    'B: – Bloom. I carry what is heavy, and I stand my ground when the shooting starts.',
    'He says no more than that. Why he is called Bloom nobody knows, and the last one who asked has forgotten what answer he got.'],
    val: [{ t: 'Next ›', till: 'gomez' }] },
  gomez: { vem: 'gomez', rubrik: ['Capitana María Gómez', 'Doctor. Mends what the others break.'], text: [
    'G: – Capitana Gómez, doctor. I stitch up what the others break. I hold the highest rank here, and none of them tends to remember it.',
    'G: – Whoever lies to me about where it hurts will find out another way.'],
    val: [{ t: 'Next ›', till: 'villalba' }] },
  villalba: { vem: 'villalba', rubrik: ['Cabo Juana Villalba', 'Sharpshooter. Sees what the rest of you miss.'], text: [
    'V: – Cabo Villalba. I see what the rest of you miss, and then I hit it.',
    'V: – I am the smallest here. That is why I am always the one who has to crawl in where nobody else fits, and I have views on that.'],
    val: [{ t: 'Next ›', till: 'arandu' }] },
  arandu: { vem: 'arandu', rubrik: ['Payé Arandú', 'Shaman. Reads tracks, smoke and people.'], text: [
    'S: – Arandú. I read what is not written: tracks, smoke, and people who say one thing and mean another.',
    'S: – The spirits walk with me. They eat nothing, so it costs you nothing.',
    'S: – But over the mountains I will not come. Those spirits do not know me, and at that height I do not intend to introduce myself. I shall guard the camp until you come home.'],
    val: [{ t: 'On ›', till: 'uppdraget' }] },
  uppdraget: { vem: 'alla', text: [
    'They go where an army cannot go: across a river by night, into a camp where nobody expects them, up to a table where people speak in low voices.',
    'They are too few to win a battle. They are there for what decides the battle before it begins.',
    'L: – Your first mission is not a war. Ride over the mountains to Chile and speak with their President. Come home with all of them.'] }
};

// ═════════ Rådgivarna som var tjuvar: att höra en lögn ═════════
// Tre varv. I varje varv ljuger en av de tre (ljuger), och den som ljög förklarar efteråt hur det hördes.
C.LOGN = {
  rummet: { text: [
    'The train does not leave until tomorrow. The President looks at his watch and then at you, like a man who has just had an idea.',
    'P: – You answered my questions well. But I was telling the truth the whole time, and hardly anyone you will meet does that.',
    'He opens the door to a side room. Three people sit at a table with a pack of cards.',
    'P: – My advisers. Lagos was a pickpocket in Valparaíso. Machuca sold the same silver mine four times. Señora Recabarren kept the customs books in two copies. I hired them because they know how people lie.',
    'P: – Yesterday my snuffbox disappeared from the desk, and today it was back again. One of them took it, because I asked them to. All three are to say where they were. Two are telling the truth.'],
    val: [{ t: 'Sit down at the table ›', till: 'v0' }] },
  varv: [
    { ljuger: 'X', vet: 'This you know for certain: it rained over Santiago all day yesterday.', lage: [
      'First round. You may not ask anything. Listen, and look at them.',
      'X: – I sat on the steps of the cathedral reading the newspaper in the sun. The guard there saw me, so you can ask him.',
      'Lagos looks you straight in the eye while he speaks, and he smiles a little.',
      'Y: – I was ... at the Café del Comercio. Or, first at the tailor\'s. No, that was the day before yesterday. At the café, I was.',
      'Machuca wipes his forehead and looks down at the table.',
      'Z: – I was in the archive of the customs house with two clerks. We went through the month of March.'],
      ratt: ['X: – Right. And you did not go by the eyes. Everybody thinks a liar looks away, and so every thief has learnt to look people in the eye and smile.',
        'X: – Machuca sweats when he orders coffee. It means nothing. It was the sun that gave me away. It rained all day, and you could have looked that up.'],
      fel: { Y: ['Y: – Me? I always sweat. I sweat when I order coffee.', 'X: – It was me. You fell for his looking guilty, and for my looking you in the eye. Every thief learns that in his first year.', 'X: – Listen instead for what can be looked up. I sat in the sun, I said. It rained all day.'],
        Z: ['Z: – Two clerks saw me all afternoon. Go and ask them.', 'X: – It was me. She sounded cold, but she gave you something that can be checked. I gave you a guard, a smile and sunshine. It rained all day.'] } },
    { ljuger: 'Y', fraga: 'Ask them to tell it once more, from the end', lage: [
      'Second round, and now somebody else is lying. It concerns this morning, and this time you may put one question to all three.',
      'X: – I had breakfast and walked here. I stopped somewhere on the way. At the barber\'s, I think. There was a queue.',
      'Y: – I got up at six o\'clock, drank a cup of chocolate with two rusks, walked down Calle Ahumada on the left-hand side, greeted a priest in a brown habit and was here at ten minutes to eight.',
      'Z: – I came late. My sister is ill. Which way I walked I do not remember.'],
      svar: [
      'X: – From the end? I came here. Before that the barber, and there was a queue. Before that breakfast. Eggs, I think.',
      'Y: – I got up at six o\'clock, drank a cup of chocolate with ... From the end, yes. At ten to eight I was here. And before that ... I got up at six o\'clock.',
      'Z: – I came late. Before that I sat with my sister. That was all.'],
      ratt: ['Y: – Right, and it was the way back that caught me out. Someone who has lived through something has a memory to walk about in, in any direction. I had a rhyme, and it only goes forwards.',
        'Y: – And two rusks. Someone telling the truth does not remember the rusks. The truth has holes in it. A lie is fully rehearsed.'],
      fel: { X: ['X: – I do not even know whether it was eggs. That is what a memory looks like.', 'Y: – It was me. His story had holes, and the truth always has. Mine was fully rehearsed: times of day, rusks and a priest in a brown habit. And backwards I could not do it.'],
        Z: ['Z: – I said almost nothing. That is what someone with nothing to hide does.', 'Y: – It was me. She remembered little and stood by it. I remembered everything, in order, and backwards I could not do it.'] } },
    { ljuger: 'Z', lage: [
      'Third round. A single question, straight out: did you take the President\'s snuffbox?',
      'X: – No. And had I done it nobody would have noticed it was gone.',
      'Y: – No! No, no. I touch nothing in here. I hardly dare borrow a pen.',
      'Z: – I have kept the books of this republic for six years without a single remark. Are you really asking me that?'],
      ratt: ['Señora Recabarren pushes the snuffbox across the table.', 'Z: – Right. I never said no. I took offence instead, and then people usually apologise and move on.',
        'Z: – Someone who has not done it says no first. The offence comes afterwards.'],
      fel: { X: ['X: – I boasted, but I said no first.', 'Señora Recabarren pushes the snuffbox across the table.', 'Z: – It was me. Did you hear that I never answered? I took offence instead, and then people usually apologise and move on.'],
        Y: ['Y: – I said no three times!', 'Señora Recabarren pushes the snuffbox across the table.', 'Z: – It was me. He was frightened, but he answered. I did not answer at all. I asked a question back.'] } }
  ],
  namn: { X: 'Lagos', Y: 'Machuca', Z: 'Señora Recabarren' },
  slut: {
    alla: ['P: – Three out of three. They usually take a week to see through, and by then they have already sold me something.'],
    nagon: ['P: – Not bad. They fooled me for half a year, and I have been an envoy in three countries at that.'],
    ingen: ['The President laughs so hard that he has to sit down.', 'P: – You are an honest person, and that is the only fault I have found in you. A good thing they explained afterwards.'],
    rad: 'P: – Three things to take with you. Do not trust the eyes, listen for what can be looked up. The truth has holes, and a lie is fully rehearsed. And whoever does not answer no has already answered.',
    sist: 'P: – None of it is certain. It is merely better than staring people in the eye. And those you meet will explain nothing afterwards.' }
};

// ═════════ Myntvalven under La Moneda ═════════
C.KALLARE = {
  trappan: { text: [
    'P: – One more thing, while it is light. La Moneda was built for striking coins. Beneath us lie the vaults where the silver was melted, and nobody has cleaned there since the Spaniards left.',
    'P: – At the far end stands a chest with my best wine. Fetch me a bottle. Only one. I have the doctor\'s eyes on me.',
    'P: – It is not the wine that matters. You are going to do things behind the enemy\'s lines, in places that are nothing like your home village. Then you must be able to go in somewhere in the dark and find your way out again.',
    'P: – Turn round at every fork and see what it looks like from the other direction. That is the picture you will need on the way back. And take note of what exists in one place only.',
    'He hands you a lantern and a piece of chalk.'] },
  // det som sägs och står nere i valven (av_kallare.js)
  start: [['villalba', 'I am counting to a thousand. Then I send Bloom down after you.'], ['bloom', 'I fit.'], ['gomez', 'You do not. I have measured the stairs.']],
  mal: { in: 'Find the wine chest at the far end. Look round at every fork.', ut: 'Find your way back to the stairs.', hjalp: 'Walk towards Villalba\'s voice.' },
  marke: { press: 'The coin press', brunn: 'The well', helgon: 'The saint without a head', tunnor: 'The barrels with red crosses' },
  flaskan: 'A bottle, vintage 1851',
  draget: 'A draught passes through the vaults. The torches go out, one after another.',
  krita: ['A chalk mark on the floor.', 'The chalk has run out.'],
  ropHjalp: ['villalba', 'Nine hundred! Up here! Walk towards the voice!'],
  slut: [['villalba', 'You made it. I had got to eight hundred and forty.'], ['rojas', 'Did it smell of wine down there?'], ['gomez', 'It smelt of three hundred years. I can smell it from here.']],
  styrning: { pek: 'Left thumb walks, right thumb looks round. The Chalk button puts a mark on the floor where you stand.', tang: 'The arrow keys walk and the mouse looks around. The left mouse button makes a chalk mark on the floor where you stand.' },
  efter: {
    bra: ['The President holds the bottle up to the light and looks pleased, mostly with you.', 'P: – You went the right way all the way back. Hardly anyone does that the first time.'],
    fel: ['The President holds the bottle up to the light and looks pleased.', 'P: – You came up, and that is the main thing. Did you go wrong at some point? Good. Then you know how it feels, and next time you will turn round at the fork.'],
    hjalp: ['The President takes the bottle and pretends not to know that Villalba had to shout.', 'P: – That was darker than you thought. It always is. Next time you will look round on the way in, while there is still light.'],
    ingen: ['P: – The wine can stay where it is. It only gets better for it.'] }
};

// ═════════ Capitana Gómez hos presidentens läkare ═════════
C.LAKARE = {
  salen: { text: [
    'In the evening the President\'s physician takes Capitana Gómez along to the hospital of San Juan de Dios. You go with them and keep by the door.',
    'D: – Capitana. I have heard that you take out a bullet in four minutes. I cannot do that. But a bullet one can see. It goes in at one place and stays there.',
    'D: – A disease is more treacherous. It does not show when it comes, it resembles another, and the one who carries it there often feels best of all.',
    'G: – I have seen gangrene and wound fever.',
    'D: – You have. In a camp of thirty thousand men you will see other things. We shall begin with three beds.'] },
  ov: {
    rubrik: 'The hospital of San Juan de Dios',
    steg1: 'Three beds. Listen to the patient, look for yourself and look it up in the doctor\'s book. What is it?',
    sangar: [
      { namn: 'Bed 4', vem: 'A water carrier from La Chimba', sager: '"It runs out of me like water, doctor. I have cramp in my calves so that I scream. But I am not hot. I am cold."', ser: 'The eyes lie deep. The skin on the back of the hand stays up when you pinch it.', ratt: 'kolera',
        bra: 'Cholera. No fever, and within a day and a night all the water has left the body. We give him water to drink. Then we ask where he fetches his water.',
        fel: { frossa: 'The ague comes with heat in between, and he has no fever at all. Read once more what the book says about the stools.', flack: 'Look at the chest: no spots, and no fever. This sits in the stomach.' } },
      { namn: 'Bed 7', vem: 'A muleteer who came from Arica last month', sager: '"The day before yesterday I shook so that the bed moved. Then I turned hot and sweated through the sheet. Yesterday I was well and wanted to go home. Now it is starting again."', ser: 'Under the ribs on the left side he is swollen and tender.', ratt: 'frossa',
        bra: 'Ague. It comes and goes in a three-day rhythm, and between the attacks they think they are well. Cinchona bark helps him. Then we ask where he has slept.',
        fel: { kolera: 'He has not said a word about his stomach. Listen to what happens every third day.', flack: 'Typhus never lets go. He was well yesterday. Which of the three comes and goes?' } },
      { namn: 'Bed 12', vem: 'A woman from the city gaol', sager: 'The nurse answers in her place: "She has not said anything sensible for four days. She thinks she is on a boat."', ser: 'The fever has not let up for an hour. Across the chest and back are small red spots.', ratt: 'flack',
        bra: 'Typhus. Steady fever, spots and delirium. Here it is called gaol fever, and that says something about where it thrives. Then we ask what she has slept under.',
        fel: { kolera: 'Cholera gives no fever. She is burning, and she has spots across her chest.', frossa: 'The ague gives them a well day in between. She has not had a well hour in four days.' } }],
    steg2: 'Now the routes of infection. Three places, and in each of them many have fallen ill at once. What is to be done?',
    val: { brunn: 'Close the well', flytta: 'Move them to dry ground', koka: 'Boil clothes and bedclothes' },
    stallen: [
      { namn: 'A tannery by the Mapocho', text: 'Nine out of twelve have stools as thin as water. The three who are well are the apprentices. They live at home and drink only the tea that the master\'s wife boils for them. All twelve sleep dry and have blankets of their own.', ratt: 'brunn',
        bra: 'The well. The healthy drink boiled tea, and the sick drink from the well in the yard. Note that it was the healthy who showed the way.',
        fel: { flytta: 'They already sleep dry, all twelve. See what the three healthy ones do that the nine sick ones do not.', koka: 'They have blankets of their own, and the three healthy ones have the same. What is it the apprentices drink?' } },
      { namn: 'The city gaol', text: 'Six sick in the same cell, all with spots and a steady fever. They share three blankets that have never been washed. The water comes from the same barrel as the guards\', and the guards are well.', ratt: 'koka',
        bra: 'Boil the blankets, and the clothes too. The water they share with the guards, so it is not the water. The blankets they share only with one another.',
        fel: { brunn: 'The guards drink from the same barrel and are well. Then it is not the water. What do the prisoners have that the guards do not?', flytta: 'The cell is dry. The only thing the six share, and nobody else, is the three blankets.' } },
      { namn: 'A letter from a colleague in Lima', text: 'A sugar plantation. Four workers have the ague every third day. They sleep down by the irrigation pond, where the mist stands at night. Those who sleep up in the house on the hill are well. All eat the same food and drink the same water.', ratt: 'flytta',
        bra: 'Move them up on the hill. The same food and the same water, but only those who sleep by the pond fall ill. Why the mist does it nobody knows. It is enough to know that it does.',
        fel: { brunn: 'Those on the hill drink the same water and are well. What is it that sets them apart at night?', koka: 'Nothing is said about blankets, and the ague has never passed from bed to bed. Where do the sick sleep?' } }],
    bok: 'The doctor\'s book',
    barare: ['One more thing, and it is not in the book. In the tannery there was one who never fell ill: the cook. It was she who carried the water to the nine.',
      'I cannot prove anything. But I have seen it too often. The one who carries the infection between the houses is not always one of those lying in bed.'],
    slut: ['D: – Here I stood beside you and said what was wrong. In your camp nobody stands beside you, and there you have twelve companies instead of three beds.',
      'G: – Then I shall keep a book.',
      'D: – Do that. Write down what the sick have in common. And write down what the healthy do differently.'] }
};

// ═════════ Bloom mot presidentens vakt ═════════
C.VAKTEN = {
  angen: { text: [
    'The exercise is over. The President\'s bodyguard has stood to attention all morning watching others enjoy themselves.',
    'P: – Sargento Mardones has not lost a wrestling match since he was fifteen. He has asked me a favour, and I am too polite to say no on your behalf.',
    'Mardones takes off his tunic, folds it and lays it in the grass. He looks at Bloom the way a carpenter looks at a tree.',
    'B: – Me?',
    'G: – No knives, no biting, and nobody who needs stitching. I have packed the needles away.',
    'Takeda puts down his flask. Nobody has seen him do that before.',
    'K: – The feet. First.'] },
  kort: { rubrik: 'Bloom against Mardones', text: ['A friendly bout on Playa Ancha. Whoever is on the ground has lost, and nobody gets hurt for real.', 'In the war close combat is something else, and there no doctor stands by counting.'],
    rad: ['Step forward and back to keep the distance. That was what Takeda meant.', 'Block when he strikes. Strike back when he has just struck.', 'Mix punches, kicks and holds. Whoever does only one thing gets read.'],
    pek: 'The arrows move. Hold the shield to block. The buttons on the right punch, kick and grapple.', tang: 'The arrow keys walk, down blocks and up grapples. The left mouse button punches and the right kicks.',
    start: 'Accept ›', hoppa: 'Spare Bloom' },
  motst: 'Sargento Mardones, the President\'s bodyguard',
  seger: ['MARDONES YIELDS', 'He slaps his palm on the grass, twice.'],
  forlust: ['BLOOM IN THE GRASS', 'Mardones offers him his hand.'],
  efterKort: { vann: ['Mardones sits in the grass holding his jaw. He looks happier than he has all day.', 'Takeda nods, once.'],
    forlorade: ['Bloom sits in the grass feeling whether his nose is still there. Mardones has offered him his hand twice.', 'Takeda says nothing. It is not the same silence as yesterday.'],
    hoppade: ['Bloom shakes his head, and Mardones bows and puts his coat back on. It will have to be another day.'] },
  igen: 'Once more', vidare: 'On',
  lunchen: { vann: 'Mardones eats with his left hand and raises his glass to Bloom every time he drinks.', forlorade: 'Bloom eats with a wet rag against his nose. Mardones has put the best piece of meat on his plate.' }
};

// ═════════ Ordningen i den utfyllda resan ═════════
// ═════════ Inbjudningarna ═════════
// Resans kärna är kort: elitstyrkan, presidenten, Takeda och hemresan. Allt annat är en inbjudan från värden,
// och den går att tacka nej till. Den som tackar nej får frågan en gång till i kriget, som ett minne från Chile,
// precis före det första momentet av samma slag (ft_krig_ui.js).
//   text    frågan, när den ställs i en egen bild. De flesta raderna är lånade ur delen som följer,
//           så att den som tackar ja inte får höra dem två gånger.
//   iForra  frågan ställs med två knappar i slutet av delen före, utan egen bild
//   avbojt  det som sägs i nästa del om man tackade nej
//   minne   ramen när övningen spelas senare, som ett minne
C.BJUD = {
  logn: { namn: 'The advisers who were thieves', plats: 'moneda',
    text: C.LOGN.rummet.text.slice(0, 2).concat(['P: – In the next room sit three who can teach you the difference. Do you have half an hour?']),
    ja: 'Yes, show me them ›', nej: 'Thank you, but not today',
    minne: ['Santiago, April 1864. You remember the room next to the President\'s, and the three who sat there with a pack of cards.'] },
  kallare: { namn: 'The cellar under La Moneda', plats: 'moneda',
    text: C.KALLARE.trappan.text.slice(0, 3), ja: 'I shall fetch the bottle ›', nej: 'Decline: the wine can stay',
    minne: ['Santiago, April 1864. You remember the stairs down under La Moneda, and the President who wanted a bottle of his best wine.'] },
  lakare: { namn: 'Three beds', plats: 'moneda',
    text: ['That same evening a thin man stands in the doorway with his hat in his hand. He does not look at you. He looks at Capitana Gómez.',
      'D: – Fuenzalida, the President\'s physician. I have three beds at San Juan de Dios that I want to show you, Capitana. It takes an hour, and what you will see there cannot be cut away.'],
    ja: 'Go with him to the hospital ›', nej: 'Decline: it is late',
    minne: ['Santiago, April 1864. You remember the evening when the President\'s physician wanted to show Capitana Gómez three beds.'] },
  maskin: { namn: 'The steam launch Copihue', plats: 'hamn', iForra: true, ja: 'Go down to the engine room ›', nej: 'Let Tomás try by himself',
    avbojt: ['Tomás goes down by himself, with the book under his arm. There is a long clatter. At last the funnel hisses, and the President applauds from the quay, calmly, as at the theatre.'],
    minne: ['Valparaíso, April 1864. You remember the steam launch Copihue, and the godson who had read a book about steam engines. One.'] },
  tork: { namn: 'The drying rack', plats: 'strand', iForra: true, ja: 'Build a drying rack on the shore ›', nej: 'Let Gómez build it',
    // receptet hör hemma här, när hon bygger själv. Den som bygger får lista ut det (docs/TORKSTALLNINGEN.md)
    avbojt: ['G: – Two posts with a fork, a rail between them, and the feet driven in so the wind does not take it. Then we hang the wet things on it and see whether it stays up.',
      'Gómez builds the rack herself. It takes her as long as it takes the President to light a cigar, and then the coat hangs in the wind and drips.',
      'G: – See how it stands. Next time it is you who builds.'],
    minne: ['Valparaíso, April 1864. You remember the shore, the driftwood and a soaking wet coat that had to be dry before evening.'] },
  order: { namn: 'The adviser', plats: 'hamn', blad: true, text: C.ORDER.intro.slice(0, 2), ja: 'Sit down by the well ›', nej: 'Make your excuses: the trumpets will not wait',
    minne: ['Valparaíso, April 1864. You remember the morning after the tavern, and what the President\'s secretary had to say about orders.'] },
  slag: { namn: 'The field exercise', plats: 'falt', iForra: true, ja: 'Take command of the blues ›', nej: 'Let the colonel lead the blues',
    avbojt: 'P: – The colonel led the blues himself. He took the hill in the end, from the front, at the third attempt. I say nothing. He is married to my cousin.',
    minne: ['Valparaíso, April 1864. You remember the plain on Playa Ancha: the blues, the reds and a hill with a flag on it.'] },
  vakten: { namn: 'Bloom against Mardones', plats: 'falt', text: C.VAKTEN.angen.text.slice(0, 2), ja: 'Let Bloom accept ›', nej: 'Say no for Bloom',
    minne: ['Valparaíso, April 1864. You remember the grass on Playa Ancha and the President\'s bodyguard, who had not lost a bout since he was fifteen.'] },
  sjo: { namn: 'The cotton sacks', plats: 'bukt', iForra: true, ja: 'Go aboard the Maipú ›', nej: 'Let Bloom command the Maipú',
    minne: ['Valparaíso, April 1864. You remember the bay, the steamer Maipú and the cotton sacks whose marks the cadets counted.'] }
};
// Källaren har ett efterord: presidenten tar emot flaskan, eller blir utan
C.BJUD.kallare.efter = function (res) { var k = res.kallare, E = C.KALLARE.efter; return !k || !k.flaska ? E.ingen : k.hjalp ? E.hjalp : k.fel ? E.fel : E.bra; };
// Kortet när en övning lämnas halvvägs (ejKlar i ft_chile.js)
C.EJKLAR = {
  text: 'You did not finish. It does not matter: on this journey there is no way to fail.',
  ater: 'You were in the middle of this exercise when you paused.',
  minne: 'If you go on without it, it will come back as a memory of Chile when it is needed in the war.',
  vidare: 'Go on without the exercise ›', igen: 'Try once more', borja: 'Begin the exercise', paus: 'Pause the journey'
};
C.MINNE = { rubrik: 'A memory from Chile', knapp: 'Back to the war ›' };

// Avskedet räknar upp det man faktiskt gjorde. Har man gjort de fyra gamla övningarna och inget annat blir
// meningen ordagrant den som stod där förut.
C.HEM2 = {
  gjort: { logn: 'seen through a pickpocket', kallare: 'found your way out of my cellar', lakare: 'stood at three sickbeds', maskin: 'mended an engine', tork: 'built something that had to stand in the wind',
    order: 'written an order', slag: 'attacked a hill', vakten: 'seen your sergeant wrestle with my bodyguard', sjo: 'fired cotton at Chile\'s navy' },
  inget: 'P: – You have spoken with a president and declined everything else he suggested. That too is a way of travelling, and it is quicker.',
  rest: 'P: – What you did not have time for here you will think of when it really matters. That is how it tends to be with good advice.'
};
C.hemRad = function (gjorda) {
  var l = C.ORDNING.filter(function (id) { return gjorda[id]; }).map(function (id) { return C.HEM2.gjort[id]; });
  if (!l.length) return C.HEM2.inget;
  l.unshift('spoken with a president');
  return 'P: – You have ' + l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1] + '. All in three days.';
};
// Kortet hemma i Asunción: en rad per sak man gjorde
C.SLUTKORT2 = {
  rad: { maskin: C.SLUTKORT.rader[1], tork: C.SLUTKORT.rader[2], slag: C.SLUTKORT.rader[3], sjo: C.SLUTKORT.rader[4],
    logn: 'The lie: listen for what can be looked up. Whoever never answers no has already answered.',
    kallare: 'The dark: turn round at every fork, and take note of what exists in one place only.',
    lakare: 'The diseases: see what the healthy do differently.',
    order: 'The order: what is to be achieved, where and when, what must not be done, and what applies if it all goes wrong.',
    vakten: 'Close combat: keep the distance, block, and strike when the other has just struck.' },
  rest: 'What you declined comes back as a memory from Chile, when it is needed in the war.'
};
C.HJALP = C.HJALP.concat(['The exercises on the journey are invitations. Whoever wants to move on declines, and is asked once more when it is needed in the war.']);

// ═════════ Delarna ═════════
// bjud: delen hör till en inbjudan (C.BJUD). Delar utan bjud är resans kärna och spelas alltid.
C.DELAR = [
  { id: 'styrkan', typ: 'saga', namn: 'The elite squad', ny: true },
  { id: 'ankomst', typ: 'saga', namn: 'Over the mountains, and the conversation with the President' },
  { id: 'logn', typ: 'saga', namn: 'The advisers who were thieves', ny: true, bjud: 'logn' },
  { id: 'trappan', typ: 'saga', namn: 'The mint vaults', ny: true, bjud: 'kallare' },
  { id: 'kallare', typ: 'ovning', namn: 'The cellar under La Moneda', ny: true, bjud: 'kallare' },
  { id: 'salen', typ: 'saga', namn: 'The hospital of San Juan de Dios', ny: true, bjud: 'lakare' },
  { id: 'lakare', typ: 'ovning', namn: 'Three beds', ny: true, bjud: 'lakare' },
  { id: 'slupen', typ: 'saga', namn: 'The train to Valparaíso' },
  { id: 'maskin', typ: 'ovning', namn: 'The steam launch Copihue', bjud: 'maskin' },
  { id: 'stranden', typ: 'saga', namn: 'The shore' },
  { id: 'tork', typ: 'ovning', namn: 'The drying rack', bjud: 'tork' },
  { id: 'krogen', typ: 'saga', namn: 'The tavern in the alley' },
  { id: 'order', typ: 'ovning', namn: 'The adviser', bjud: 'order' },
  { id: 'faltet', typ: 'saga', namn: 'Playa Ancha' },
  { id: 'slag', typ: 'ovning', namn: 'The field exercise', bjud: 'slag' },
  { id: 'mardones', typ: 'saga', namn: 'The President\'s guard', ny: true, bjud: 'vakten' },
  { id: 'vakten', typ: 'ovning', namn: 'Bloom against Mardones', ny: true, bjud: 'vakten' },
  { id: 'bukten', typ: 'saga', namn: 'The bay' },
  { id: 'sjo', typ: 'ovning', namn: 'The cotton sacks', bjud: 'sjo' },
  { id: 'hem', typ: 'saga', namn: 'The farewell and the road home' }
];
// Inbjudningarna i den ordning de kommer på resan
C.ORDNING = C.DELAR.filter(function (d) { return d.bjud; }).map(function (d) { return d.bjud; }).filter(function (g, i, l) { return l.indexOf(g) === i; });

if (typeof module !== 'undefined' && module.exports) module.exports = FT;
})(typeof window !== 'undefined' ? window : globalThis);
