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
  scen: 'Uppdraget: sjukhuset i Piribebuy',
  roller: { gomez: 'ask_gomez', villalba: 'ask_villalba', rojas: 'ask_rojas', isabel: 'sjh_isabel', tyst: 'sjh_pojken', sergeant: 'sjh_sergeant', fange: 'sjh_fange' },
  berattare: 'in Swedish, very quietly and slowly, close to the listener, like someone telling what happened one night long ago; no drama in the voice',
  rader: {
    // ── salen ──
    in1: [null, 'Piribebuy, kvällen den 11 augusti 1869. Sjukhuset är en lång lada med halmtak. I väster hörs kanonerna, än så länge som åska.'],
    in2: ['isabel', 'De som kan gå har gått. Här ligger de som inte kan. Och så barnen.'],
    in3: [null, 'Capitana Gómez är fruktad längs hela Paraná för sina knivar. I kväll har hon en rulle linne i händerna.'],
    liten: ['gomez', 'Du är inte skadad, lilla vän. Du är bara rädd. Det är jag också.', null, GO],
    tystforst: ['gomez', 'Den som skriker har luft i lungorna. Jag börjar med den som är tyst.', null, GO],
    blek1: [null, 'Medan hon lindar har pojken bredvid blivit allt blekare. Han har inte sagt ett ord på hela tiden.'],
    blek2: ['gomez', 'Förlåt mig. Dig skulle jag ha sett först.', null, GO],
    ont1: ['tyst', 'Gör det ont på dig också?'],
    ont2: ['gomez', 'Ibland.', null, GO],
    ont3: [null, 'Han nickar, som om det var det svar han hade väntat sig.'],
    ut1: [null, 'Pojken med knät slutar skrika när han får hålla i rullen själv.'],
    ut2: [null, 'Den minsta får en remsa runt handen, för rättvisans skull, och somnar mot Gómez axel innan knuten är knuten.'],
    ut3: [null, 'En kanon, närmare nu. Halmen i taket rör sig.'],
    ut4: ['gomez', 'Bär ut dem. Bakvägen. Nu.', null, 'in Swedish, low and urgent, an order given quietly so the children are not frightened; a slight Spanish accent'],
    // ── bakvägen (texterna svävar förbi medan man går) ──
    vag1: [null, 'Bakvägen är lera. Rojas går först, med lyktan skyddad under kappan.'],
    vag2: [null, 'Bloom bär ett litet barn i de händer som har knäckt ryggrader.'],
    vag3: [null, 'Sammanbiten. Med en tår i ögonvrån som ingen låtsas se.'],
    vag4: [null, 'Takeda går efter, tyst som en vålnad. Ett barn över var axel i stället för ett i famnen.'],
    vag5: [null, 'Ett av barnen har somnat mot hans hals. Han som aldrig ändrar takt går långsammare.'],
    vag6: [null, 'Bakom dem har fler börjat bära: kvinnor från staden, gamla män, sårade som stöder sårade.'],
    vag7: [null, 'Kanonerna i väster har börjat skjuta in sig.'],
    as1: [null, 'Uppe på åsen väntar oxkärrorna. Bloom lägger barnet i en kvinnas famn och blir stående med tomma händer.'],
    as2: [null, 'Sedan går han ner igen. Det är många kvar.'],
    // ── köket ──
    kok1: [null, 'Sent på kvällen är salen nästan tom. Från köket hörs porslin.'],
    kok2: [null, 'Cabo Villalba har hittat lasarettets kaffekoppar. Hon tar dem en i taget.'],
    kok3: ['villalba', 'Argentinare! Brasilianare!', null, VR],
    kok4: ['villalba', 'Kejsare, presidenter, generaler! Åt helvete med er, allihop!', null, VR],
    kok5: [null, 'Hon förbannar dem alla, en kopp för var och en.'],
    vagg: [null, 'När kopparna är slut slår hon i väggen. Om och om igen.'],
    hand: [null, 'Han säger ingenting. Hans ansikte säger det: det räcker nu. Vi går vidare.'],
    kast: [null, 'Ilskan släpper. Hon kastar sig om honom.'],
    famn1: [null, 'Fingrarna kröks in i hans rygg. Hon vill inte släppa.'],
    famn2: [null, 'Att han står där är just nu hennes enda anledning att finnas till.'],
    famn3: [null, 'Mer sorg än en vanlig människa får ur sig på tio livstider.'],
    efter: [null, 'Hon släpper taget och torkar ansiktet med ärmen. Det finns ingenting kvar i henne.'],
    ogon: [null, 'I hörnet sitter en liten flicka. Hon har sett alltihop, med stora ögon.'],
    reser: [null, 'Villalba ser henne. Något kommer tillbaka. Hon rätar på ryggen.'],
    lyft1: [null, 'Hon går fram och lyfter upp flickan.'],
    lofte1: ['villalba', 'Du kommer aldrig mer att drabbas av orättvisor i hela ditt liv.', null, VL],
    lofte2: ['villalba', 'Det får ske över min döda kropp.', null, VL],
    lofte3: ['villalba', 'Jag tar hand om dig, vad som än händer.', null, VL],
    lyft2: [null, 'Sedan går hon vidare, med flickan på armen.'],
    // ── den sista britsen ──
    fange1: [null, 'På den sista britsen ligger en brasiliansk fånge med benet i spjälor. Han ser på henne och väntar på att bli lämnad.'],
    fange2: [null, 'Villalba, som nyss förbannade alla brasilianare, står länge och ser på honom.'],
    fange3: ['villalba', 'Du också.', null, 'in Swedish, hoarse and flat, almost reluctant, two words; a slight Spanish accent'],
    fange4: [null, 'Hon sveper sin rock om flickan, sätter henne på höften, lägger hans arm över sina axlar och reser honom.'],
    fange5: [null, 'Han var slav tills armén behövde honom. Han har burit andra hela sitt liv. Ingen har burit honom förut.'],
    // ── bakdörren ──
    port1: [null, 'Det är sista vändan. Utanför bakdörren står en brasiliansk förtrupp: fyra man, genomblöta, med gevären höjda.'],
    alto: ['sergeant', 'Alto! Ninguém passa!', 'Halt! Ingen kommer förbi!', 'in Brazilian Portuguese, a sergeant shouting a sharp order in heavy rain, tense'],
    rojas1: ['rojas', 'Ur vägen.', null, RO],
    rojas2: ['rojas', 'Det orättvisa har vunnit tillräckligt många segrar i det här kriget. Det får inte den här.', null, RO],
    rojas3: ['rojas', 'Ni kan skjuta. Men då ska ni veta att jag aldrig har slagits rent en enda dag, och jag tänker inte börja i kväll.', null, RO],
    port2: [null, 'Ingen rör sig. Regnet rinner längs pipan på sergeantens gevär.'],
    port3: [null, 'Då ser de henne: den lilla korpralen i skjortärmarna, med ett barn på höften, och över hennes axlar en man i deras egen blå rock.'],
    fangen: ['fange', 'Deixe-os passar, sargento. Ela me carregou.', 'Låt dem gå, sergeant. Hon bar mig.'],
    port4: [null, 'Sergeanten sänker geväret. En av de andra tar av sig mössan.'],
    port5: [null, 'De går åt sidan, och ingen säger något.'],
    // ── det brasilianska lägret, och morgonen efter ──
    lager1: [null, 'En timme senare, i det brasilianska lägret.'],
    lager2: ['sergeant', 'Sjukhuset var tomt, senhor capitão. Dit behöver ingen gå.'],
    lager3: ['sergeant', 'Söder om staden finns en öde kulle. Där borde vi gräva ner oss. Där stöter vi knappast på något motstånd.'],
    lager4: [null, 'De ljög för sitt befäl.'],
    tom: [null, 'Nästa dag, när staden föll, var det sant.', null, 'in Swedish, almost a whisper, then silence']
  }
};
})(typeof window !== 'undefined' ? window : globalThis);
