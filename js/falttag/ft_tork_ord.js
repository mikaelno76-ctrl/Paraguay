/* Fälttåget – verkstadens ord (FT.TorkOrd): platserna, delarna och det Gómez och Bloom säger när tvättställningen ger sig.
   Koderna kommer från ft_tork.js (T3.orsak). Reglerna för texterna, från didaktikprofessorn (docs/TORKSTALLNINGEN.md):
   en orsak i taget, aldrig lösningen i klartext, aldrig ett omdöme om spelaren, och aldrig samma replik två gånger i rad. */
(function () {
'use strict';
var FT = window.FT, O = FT.TorkOrd = {};
O.NAMN = { G: 'Capitana Gómez', B: 'Sargento Bloom' };
O.BILD = { G: 'portraits/elite/gomez.jpg', B: 'portraits/elite/bloom.jpg' };

O.PLATS = {
  strand: { namn: 'Stranden i Valparaíso', kort: 'Stranden', intro: ['G', '– Sand, sjöbris och fyra blöta plagg. Ställ upp något de kan hänga på, så får vi se vad vinden tycker.'] },
  cerro: { namn: 'Lägret i Cerro León', kort: 'Cerro León', vidare: 'Vidare till Cerro León ›', intro: ['G', '– Sex ponchos, och en blöt poncho väger fem kilo. Börja gärna med den du redan har ritat.'] },
  kasern: { namn: 'Kaserngården i Asunción', kort: 'Kaserngården', vidare: 'Vidare till kaserngården ›', intro: ['B', '– Stengolv. Här går det inte att gräva. Jag har försökt, och spaden är böjd.'] },
  lera: { namn: 'Leran vid Estero Bellaco', kort: 'Leran', vidare: 'Vidare till leran ›', intro: ['G', '– Här har marken ingen botten. En grop är full av vatten innan den är färdig, och allt som står på ett ben sjunker.'] },
  slatt: { namn: 'Den öppna pampan', kort: 'Pampan', vidare: 'Vidare till pampan ›', intro: ['G', '– Ingenting stoppar vinden här, och i natt kommer den från två håll.'] }
};
O.FRI = ['G', '– Du kan bygga dem i sömnen nu. Välj en plats, och se hur mycket vind den tål.'];

// Stöden och stången: det man ställer ut. Resten är tillbehör, som slås av och på.
O.DEL = {
  klyka: { namn: 'Klyka', text: 'En stolpe som delar sig i en gaffel högst upp. Där vilar stången.' },
  bock: { namn: 'Bock', text: 'Två grenar knutna i toppen: ett ben mot dig och ett ifrån dig. Dra i en fot för att ställa dem bredare.' },
  trefot: { namn: 'Trefot', text: 'Tre ben knutna i toppen. Den tar längst tid att bygga.' },
  sla: { namn: 'Stången', text: 'Den tvätten hänger på. Dra i den, upp eller ner, för att ändra höjden.' }
};
O.TILLB = {
  grop: { namn: ['Gräv ner', 'Grop 30 cm', 'Grop 40 cm', 'Grop 50 cm'], text: 'Gropar för alla fötter. Ju djupare, desto längre tar det.', sten: 'Här är det sten hela vägen ner.', lera: 'Gropen fylls med vatten innan den är klar.' },
  virke: { namn: { klen: 'Klen gren', stor: 'Grov gren', tacuara: 'Bambu' }, text: { klen: 'Tunn som en tumme, och snabb att hugga.', stor: 'Tjock som en handled. Den tar lite längre tid att hugga.', tacuara: 'Tacuara, Paraguays bambu: lätt, seg och längst av alla.' } },
  mitt: { namn: 'Stöd i mitten', text: 'En klyka till, mitt under stången.' },
  knut: { namn: 'Knyt stången', text: 'Rep av vild ananas, caraguatá, runt stången i båda ändar.' },
  strava: { namn: 'Sned gren', text: 'En gren på snedden mellan stolpen och stången.' },
  sten: { namn: 'Häng en sten', text: 'En sten i ett nät under varje topp. Femton kilo styck.' },
  fotrep: { namn: 'Fotrep', text: 'Ett rep mellan fötterna på samma bock, nere vid marken. Då kan de inte glida isär.' },
  platta: { namn: 'Bräda under foten', text: 'En bit trä under varje fot, så att den trampar på mer mark.' },
  stagf: { namn: 'Rep framåt', text: 'Ett rep från varje topp ner till en pinne i marken. Dra i pinnen för att flytta den.', sten: 'Ett rep från varje topp ner till en tung sten. Dra i stenen för att flytta den.' },
  stagb: { namn: 'Rep bakåt', text: 'Samma sak, fast åt andra hållet.', sten: 'Samma sak, fast åt andra hållet.' }
};

// Nästa steg i ord, så länge ställningen inte är färdig
O.NASTA = { stod1: 'Välj ett stöd och ställ ut det på marken.', stod2: 'Ett stöd till. Dra i ringen på marken för att flytta det.', sla: 'Lägg på stången som tvätten ska hänga på.', klar: 'Nu går det att hänga upp tvätten.', plats: 'Dra isär stöden, så att all tvätt får plats.' };

// Gav sig först: … (åt vilket håll och vilket stöd, 0 = vänster, 1 = höger, 2 = mitten)
O.FORST = {
  plan: { fram: 'Den föll framåt, mot dig', bak: 'Den föll bakåt, bort från dig', ett: ['Det vänstra stödet föll omkull', 'Det högra stödet föll omkull', 'Stödet föll omkull'] },
  ledad: 'Hörnen vek sig', ensidigt: 'Repet slaknade', smal: { fram: 'Det bakre benet lättade', bak: 'Det främre benet lättade' },
  sla: 'Stången, på mitten', ben: 'Ett av benen', strava: 'Den sneda grenen',
  fot: ['Vänstra foten gled', 'Högra foten gled', 'Foten i mitten gled'], sjonk: ['Vänstra foten sjönk', 'Högra foten sjönk', 'Foten i mitten sjönk'],
  pal: ['Marken runt vänstra stolpen', 'Marken runt högra stolpen', 'Marken runt stolpen i mitten'], uppdragen: 'En stolpe drogs upp ur marken',
  ur_klykan: ['Stången hoppade ur den vänstra gaffeln', 'Stången hoppade ur den högra gaffeln', 'Stången hoppade ur gaffeln i mitten'],
  knut: 'En knut gled isär', vred: 'Knuten vred sig', pinne: 'En pinne drogs upp ur marken', pinnesten: 'En sten släpade med', rep: 'Ett rep brast', lagt: 'Tvätten nådde marken', okand: 'Hela ställningen välte'
};

// Vad de säger. Gómez är rak och torr, Bloom är stor och bygger hellre än han tänker.
O.REPLIK = {
  plan: [['G', '– Framifrån stod den fint. Från sidan var den ett enda streck.'], ['B', '– Den gick åt det håll där ingen höll emot. Som jag på krogen.'], ['G', '– En tavla på ett bord gör likadant, tills någon fäller ut benet bakom den.']],
  ledad: [['G', '– Ingen gren gick av. Hörnen vek sig, alla på en gång.'], ['B', '– Den fällde ihop sig som en fältstol. Jag har suttit på en sådan.']],
  sla: [['G', '– Den knäcktes mitt på, så långt från stöden den kunde komma.'], ['B', '– Jag hörde den knaka långt innan. Den bad om hjälp på mitten.']],
  ben: [['G', '– Benet gick av. Det fick bära mer än det var tänkt för.'], ['B', '– Ett ben för lite. Det räcker för att sätta sig.']],
  fot: [['G', '– Foten gav sig av. Resten hade inget val.'], ['B', '– Den gjorde spagat. Jag gjorde en sådan en gång, det var inte heller meningen.']],
  sjonk: [['G', '– Foten sjönk, och stången följde med på den sidan.'], ['B', '– Den försvann som min stövel i går. Stöveln är kvar där nere.']],
  pal: [['B', '– Jag grävde. Vinden grävde mer.'], ['G', '– Stolpen är hel. Det var hålet som blev större.']],
  pal50: [['B', '– Jag stampade till jorden med båda fötterna. Marken höll ändå med vinden.'], ['G', '– Stolpen är hel. Det var hålet som blev större.']],
  strava: [['G', '– Den sneda grenen tog emot tills den inte orkade mer.']],
  vred: [['G', '– Knuten satt kvar. Stången vred sig i den.']],
  ensidigt: [['G', '– Repet höll emot åt ena hållet. Åt det andra hängde det och vilade.'], ['B', '– Repet kan dra. Det kan inte knuffa. Jag är tvärtom.']],
  smal: [['G', '– Vinden lyfte ena benet. Sedan behövdes bara lite till.'], ['B', '– Den stod som en häst på två ben. Det ser flott ut en liten stund.']],
  ur_klykan: [['G', '– Stången låg i gaffeln. Ingen hade bett den stanna där.'], ['B', '– Den hoppade av. Jag förstår den, det blåste.']],
  knut: [['G', '– Knuten gled. Den fick hålla ihop mer än två grenar.'], ['B', '– Min knut. Jag säger inget mer om den saken.']],
  pinne: [['G', '– Repet höll. Det var pinnen som reste.'], ['B', '– Ju brantare repet går, desto mer drar det uppåt. Pinnen ville också se utsikten.']],
  pinnesten: [['B', '– Stenen kom med på resan. Och jag som bar hit den.'], ['G', '– Repet gick så brant att det lyfte stenen i stället för att dra i den.']],
  rep: [['G', '– Repet var spänt som en fiolsträng, och sedan var det två rep.'], ['B', '– Pang! Jag trodde att någon sköt.']],
  uppdragen: [['G', '– Den drogs upp som en morot.'], ['B', '– Hålet är kvar. Det var stolpen som gick.']],
  lagt: [['G', '– Ställningen står, men ärmarna ligger i jorden.'], ['B', '– Fin ställning, för korta soldater.']],
  okand: [['G', '– Den välte, hel och fin. Se en gång till på vad som rörde sig först.'], ['B', '– Allt gick samtidigt. Kör den sakta en gång till.']]
};
O.NASTAN = [['G', '– Den första vindbyn klarade den. Det var den andra som tog den.'], ['B', '– Så nära! Jag hade redan börjat klappa.']];
O.IGEN = [['B', '– Samma ställe igen. Ska jag hålla i den, så får du se vad jag måste göra?']];
O.RATT = [['G', '– Du såg det före mig.'], ['B', '– Det var precis där du pekade. Hur visste du?']];
O.VISSTE = [['G', '– Du visste det innan vinden gjorde det.'], ['B', '– Du sa att den håller, och den håller. Mer begär jag inte av någon.'], ['G', '– Rätt. Och du sa det högt, innan. Det är skillnaden mellan att veta och att ha tur.']];
O.HOLL = [['G', '– Den står. Jag har sett officerare som vajar mer.'], ['B', '– Den står. Jag höll andan, så det var inte jag som blåste.'], ['G', '– Den knakar, den lutar, och den kommer tillbaka. Precis så ska det låta.']];
// Spelaren sa att den håller, och den gjorde det inte
O.TRODDE = [['G', '– Jag trodde också på den. Se vad den gjorde i stället.'], ['B', '– Jag hade satsat min middag på att den höll.']];
O.SLUT = { rubrik: 'Alla fem platserna', text: 'I morgon rider ett bud till varje kompani med din ritning under sadeln. Innan månaden är slut står den i läger som du aldrig har sett, en aning sned ibland, och full av torra skjortor.', rad: ['G', '– Jag har sytt ihop soldater i tre år. Det här är det första någon har gjort som ger mig färre.'] };
O.TRANG = [['B', '– Den håller, men det ligger tvätt kvar i korgen. Den får inte plats.']];
// När Bloom har hållit i stången: åt vilket håll han fick ta i mest
O.BLOOM = { djup: ['B', '– Den ville framåt och bakåt hela tiden. Nu vill jag ha middag. Vem tar över?'], sida: ['B', '– Den ville åt sidan, som en berusad. Nu vill jag ha middag. Vem tar över?'] };
O.BLOOMRAD = { djup: 'Bloom fick hålla emot framåt och bakåt.', sida: 'Bloom fick hålla emot i sidled.' };
// Ta i den: svaret på en hand som trycker, först framåt och sedan i sidled
O.TAI = { stadig: ['G', '– Den rör sig knappt. Det är ett gott tecken, men vinden tar i hårdare än jag.'], djup: ['G', '– Den gick omkull av en hand. Jag tryckte framåt.'], sida: ['G', '– Den gick omkull av en hand. Jag tryckte åt sidan.'], mjuk: ['G', '– Den ger efter åt båda hållen. Den lever, men den är orolig.'], mjukdjup: ['G', '– Den ger efter när jag trycker framåt. I sidled är den stadigare.'], mjuksida: ['G', '– Framåt är den stadig. I sidled gungar den.'] };
O.STORM = { brast: ['B', '– Där gav den sig! En halv sekundmeter för mycket, och inte en mindre.'], holl: ['B', '– Den står kvar. Det gör inte tälten.'] };
})();
