/* Fälttåget – manuset till sjukhuset i Piribebuy (ft_sjukhus_manus.js). Bara text.
   Spelet (ft_sjukhus.js) visar raderna, och tts/exportera.js tar med dem i röstmanuset.
   Finns ljudfilen ljud/tal/sjh_<nyckel>.mp3 spelas den när raden visas.
   En rad är [vem, text, översättning, stil]: vem = null är berättaren, översättningen finns
   bara när repliken sägs på portugisiska, och stilen är en egen anvisning till rösten. */
(function (root) {
'use strict';
var FT = root.FT = root.FT || {};
var GO = 'in Swedish, low and tender, tired but steady, the usual sarcasm gone tonight; a slight Spanish accent';
var VR = 'in Swedish, screaming in helpless rage, the voice breaking; a slight Spanish accent';
var VL = 'in Swedish, hoarse after crying, very quiet and absolutely determined, speaking to a small child; a slight Spanish accent';
var RO = 'in Swedish, very low and calm, no anger left, absolute resolve, standing in the rain; a slight Spanish accent';
FT.SJUKHUS = {
  scen: 'The mission: the hospital at Piribebuy',
  roller: { gomez: 'ask_gomez', villalba: 'ask_villalba', rojas: 'ask_rojas', isabel: 'sjh_isabel', tyst: 'sjh_pojken', sergeant: 'sjh_sergeant', fange: 'sjh_fange' },
  berattare: 'in Swedish, very quietly and slowly, close to the listener, like someone telling what happened one night long ago; no drama in the voice',
  rader: {
    // ── salen ──
    in1: [null, 'Piribebuy, the evening of 11 August 1869. The hospital is a long barn with a thatched roof. In the west the guns can be heard, as yet like thunder.'],
    in2: ['isabel', 'Those who can walk have gone. Here lie those who cannot. And then the children.'],
    in3: [null, 'Capitana Gómez is feared all along the Paraná for her knives. Tonight she has a roll of linen in her hands.'],
    liten: ['gomez', 'You are not hurt, little one. You are only frightened. So am I.', null, GO],
    tystforst: ['gomez', 'Whoever screams has air in the lungs. I begin with the one who is silent.', null, GO],
    blek1: [null, 'While she bandages, the boy beside them has grown paler and paler. He has not said a word the whole time.'],
    blek2: ['gomez', 'Forgive me. You I should have seen first.', null, GO],
    ont1: ['tyst', 'Does it hurt you too?'],
    ont2: ['gomez', 'Sometimes.', null, GO],
    ont3: [null, 'He nods, as if that were the answer he had expected.'],
    ut1: [null, 'The boy with the knee stops screaming when he is allowed to hold the roll himself.'],
    ut2: [null, 'The smallest gets a strip round the hand, for fairness\' sake, and falls asleep against Gómez\'s shoulder before the knot is tied.'],
    ut3: [null, 'A gun, closer now. The thatch in the roof stirs.'],
    ut4: ['gomez', 'Carry them out. The back way. Now.', null, 'in Swedish, low and urgent, an order given quietly so the children are not frightened; a slight Spanish accent'],
    // ── bakvägen (texterna svävar förbi medan man går) ──
    vag1: [null, 'The back way is mud. Rojas goes first, with the lantern sheltered under his cloak.'],
    vag2: [null, 'Bloom carries a small child in the hands that have broken spines.'],
    vag3: [null, 'Jaw clenched. With a tear in the corner of his eye that everyone pretends not to see.'],
    vag4: [null, 'Takeda comes after, silent as a ghost. A child over each shoulder instead of one in his arms.'],
    vag5: [null, 'One of the children has fallen asleep against his neck. He who never changes pace walks more slowly.'],
    vag6: [null, 'Behind them more have begun to carry: women from the town, old men, wounded supporting wounded.'],
    vag7: [null, 'The guns in the west have begun to find their range.'],
    as1: [null, 'Up on the ridge the ox-carts are waiting. Bloom lays the child in a woman\'s arms and is left standing with empty hands.'],
    as2: [null, 'Then he goes down again. There are many left.'],
    // ── köket ──
    kok1: [null, 'Late in the evening the ward is almost empty. From the kitchen comes the sound of china.'],
    kok2: [null, 'Cabo Villalba has found the hospital\'s coffee cups. She takes them one at a time.'],
    kok3: ['villalba', 'Argentines! Brazilians!', null, VR],
    kok4: ['villalba', 'Emperors, presidents, generals! To hell with you, the lot of you!', null, VR],
    kok5: [null, 'She curses them all, one cup for each.'],
    vagg: [null, 'When the cups are gone she beats on the wall. Over and over.'],
    hand: [null, 'He says nothing. His face says it: that is enough now. We go on.'],
    kast: [null, 'The anger lets go. She throws her arms round him.'],
    famn1: [null, 'Her fingers dig into his back. She does not want to let go.'],
    famn2: [null, 'That he is standing there is at this moment her only reason to exist.'],
    famn3: [null, 'More grief than an ordinary person gets out in ten lifetimes.'],
    efter: [null, 'She lets go and wipes her face with her sleeve. There is nothing left in her.'],
    ogon: [null, 'In the corner sits a little girl. She has seen it all, with big eyes.'],
    reser: [null, 'Villalba sees her. Something comes back. She straightens her back.'],
    lyft1: [null, 'She goes over and lifts up the girl.'],
    lofte1: ['villalba', 'You will never again suffer injustice in your whole life.', null, VL],
    lofte2: ['villalba', 'Over my dead body.', null, VL],
    lofte3: ['villalba', 'I will look after you, whatever happens.', null, VL],
    lyft2: [null, 'Then she goes on, with the girl on her arm.'],
    // ── den sista britsen ──
    fange1: [null, 'On the last bunk lies a Brazilian prisoner with his leg in splints. He looks at her and waits to be left.'],
    fange2: [null, 'Villalba, who has just cursed all Brazilians, stands for a long time looking at him.'],
    fange3: ['villalba', 'You too.', null, 'in Swedish, hoarse and flat, almost reluctant, two words; a slight Spanish accent'],
    fange4: [null, 'She wraps her coat round the girl, sets her on her hip, lays his arm across her shoulders and gets him to his feet.'],
    fange5: [null, 'He was a slave until the army needed him. He has carried others all his life. Nobody has carried him before.'],
    // ── bakdörren ──
    port1: [null, 'It is the last trip. Outside the back door stands a Brazilian advance guard: four men, soaked through, with their rifles raised.'],
    alto: ['sergeant', 'Alto! Ninguém passa!', 'Halt! Nobody passes!', 'in Brazilian Portuguese, a sergeant shouting a sharp order in heavy rain, tense'],
    rojas1: ['rojas', 'Out of the way.', null, RO],
    rojas2: ['rojas', 'Injustice has won enough victories in this war. It does not get this one.', null, RO],
    rojas3: ['rojas', 'You can shoot. But then you should know that I have never fought clean a single day, and I do not intend to start tonight.', null, RO],
    port2: [null, 'Nobody moves. The rain runs along the barrel of the sergeant\'s rifle.'],
    port3: [null, 'Then they see her: the little corporal in her shirtsleeves, with a child on her hip, and across her shoulders a man in their own blue coat.'],
    fangen: ['fange', 'Deixe-os passar, sargento. Ela me carregou.', 'Let them pass, sergeant. She carried me.'],
    port4: [null, 'The sergeant lowers his rifle. One of the others takes off his cap.'],
    port5: [null, 'They step aside, and nobody says anything.'],
    // ── det brasilianska lägret, och morgonen efter ──
    lager1: [null, 'An hour later, in the Brazilian camp.'],
    lager2: ['sergeant', 'The hospital was empty, senhor capitão. Nobody needs to go there.'],
    lager3: ['sergeant', 'South of the town there is a deserted hill. That is where we ought to dig in. There we shall hardly meet any resistance.'],
    lager4: [null, 'They lied to their commander.'],
    tom: [null, 'The next day, when the town fell, it was true.', null, 'in Swedish, almost a whisper, then silence']
  }
};
})(typeof window !== 'undefined' ? window : globalThis);
