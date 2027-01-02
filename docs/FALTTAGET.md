# Fälttåget – slagen i Panzer General-stil

`falttag.html` är krigsskärmen och slagmodulen. Den gamla slagmodulen (`slag.html`, `js/slag/`) ligger kvar orörd tills den här ersätter den.

Förebilden är Panzer General: man väljer inte fritt var man slåss, utan spelar verkliga slag i tur och ordning. Vinner man stort där historien förlorade öppnas hypotetiska följdslag som aldrig ägde rum.

## Läget just nu (december 2026)

Spelbart: **Estero Bellaco** (2 maj 1866), **Första Tuyutí** (24 maj 1866), **Curupayty** (22 september 1866), **Ytororó** (6 december 1868), **Avay** (11 december 1868), **Lomas Valentinas** (21–27 december 1868), **Piribebuy** (12 augusti 1869) och de hypotetiska **Driv dem i floden** (Paso de la Patria, öppnas av lysande seger vid Tuyutí) och **Fällan vid Villeta** (december 1868, öppnas av seger vid Ytororó).

Dessutom spelbart: **Ilmarschen mot Paysandú** (logistikmarschen) och **Riachuelo** i tre delar.

Sedan slutet av december 2026 är allt hopknutet till ett krig, se avsnittet Kriget nedan och [KRIGETS_TRAD.md](KRIGETS_TRAD.md). Krigsskärmen visar var spelaren står och vad som ska göras härnäst. Det som inte är byggt är märkt SKISS och avgörs tills vidare genom att spelaren väljer utfall.

## Marschen (logistik)

Första marschen är det hypotetiska **Ilmarschen mot Paysandú**: 10 000 man ska 620 km från Posadas till Colón, mittemot det belägrade Paysandú, innan staden faller den 2 januari 1865. Den öppnas från noden i fälttågsträdet.

En dag går till så här:

1. **Morgon:** väder (regn gör vägarna tunga och floderna höga) och ibland en händelse med val, till exempel mässlingsutbrott, Correntino-ryttare, en estanciero med boskap, värmebölja, kärror i leran, Urquizas sändebud och bud från Paysandú.
2. **Order:** takt (vila, lugn, normal, forcerad), om de sjuka ska lämnas i ett lasarett, om rytteriet ska furagera.
3. **Kväll:** läger, bivack vid vägen eller nattmarsch.
4. **Lägret:** på en karta 12 × 8 rutor placerar spelaren förläggningar, lasarett, kök, latriner, vattenplats, boskapsfålla och vakter. Flodens riktning, vinden och varifrån ryttarna kommer syns på kartan. "Fältskärens magkänsla" visar ungefärliga risker medan man placerar, och förklaringen kommer i rapporten nästa morgon.
5. **Natten:** nya sjuka (feber, mässling, dysenteri), tillfrisknande, döda, vila, räder, mat och desertering.

Det som räknas vid målet är stridsvärdet: friska × (1 − trötthet/200) × (0,55 + moral/220).

### Vad lägret avgör

- **Feber:** tält vid träsk, vatten eller skog får mygg. På höjder blåser de bort.
- **Mässling:** sprids där folk trängs, alltså tältblock tätt ihop, ett enda kök för alla och inget avskilt lasarett. De som har haft sjukdomen blir immuna.
- **Dysenteri:** latriner eller boskap uppströms vattenplatsen, latrin nära köket, ingen latrin alls, ingen ved att koka vattnet med.
- **Vila:** lång väg till vattnet, tält på strandängen när det regnar, stank från latrinen med vinden.
- **Säkerhet:** vaktposter mot väster, där ryttarna kommer ifrån. En vakt på en höjd ser dubbelt så långt. Fållan nära tält eller vakter.
- **Bete:** fållan på öppet fält med vatten nära.

### Balans (datorn spelar, 12 marscher var)

| Strategi | Resultat |
|---|---|
| Forcerat och nattmarsch varje dag | Kolonnen löses upp |
| Normal takt och bivack varje natt | Mässling och dysenteri tar kolonnen |
| Lugn takt och vilodag var fjärde dag | För sent |
| Normal takt och bra läger | Oftast för sent, men stark: taktisk seger |
| Avvägd takt, bra läger, lämnar sjuka vid behov | Lysande, seger eller taktisk |

### Forskning: Fältmedicin och försörjning

En ny gren i `js/data/data_teknologi.js` (kategori `field_medicine`). Varje teknologi har `effects.march`, som marschen läser ur spelets sparade `unlockedTechs` när en marsch startar:

| Teknologi | Verkan i marschen |
|---|---|
| Lägerhygien & latrindisciplin (Nightingale, Krimkriget) | Mindre dysenteri, även vid bivack |
| Kokat vatten & sandfilter (John Snow 1854) | Mindre dysenteri, en latrin uppströms skadar hälften så mycket |
| Karantän & isolering | Mindre mässling, lasarettet isolerar bättre |
| Fältlasarett & ambulanskärror (Larrey) | Vårdarna räcker till fler, färre sjuka dör på kärrorna |
| Charqui: soltorkat saltkött | Mindre boskap går åt, mer mat från start |
| Apelsiner, mandioka & chipa (James Lind 1753) | Färre dödsfall, mindre svält, bättre moral |
| Guaraníernas läkeörter | Snabbare tillfrisknande från feber och dysenteri, bättre moral |
| Torkeldar | Torkställningarna gör mer nytta |

Kininets beskrivning är rättad: det hjälper mot malaria, inte mot dysenteri eller kolera.

### Verkstaden: torkställningen

`ft_tork.js` (fysik i tre dimensioner), `ft_tork_rit.js` (bilden), `ft_tork_ord.js` (orden) och `ft_tork_ui.js` (skärmen). Prov: `test/tork_test.js`. Hela tanken, platserna och talen står i [TORKSTALLNINGEN.md](TORKSTALLNINGEN.md).

Spelaren ställer ut klykor, bockar eller trefötter, lägger på en stång, hänger upp blöt tvätt och ser om den står. Fem platser öppnas i tur och ordning, och varje plats har en ny svårighet. Ritningen sparas och används i varje läger, där spelaren placerar upp till två torkställningar. Betyget räknas ur vinden den tål och hur mycket tvätt som får plats. All byggtid över 20 minuter tas från sömnen. Kläderna blir blöta efter regn, träsk och vadställen. Finns det då ingen torkställning ger det mer feber och sämre vila.

### Kajmanjakt

`ft_jakt.js`. Vissa kvällar vid träsk och floder erbjuds nattjakt på yacaré. Tre roller måste samarbeta:

1. **Facklan:** spelaren drar för att hålla ljuset i kajmanens ögon tills den ligger stilla.
2. **Lazon:** kastas när ringen är som minst, och bara om facklan fortfarande lyser på kajmanen.
3. **Dragkampen och fisgan:** repet ska hållas spänt men inte för hårt. Fisgan träffar bara när kajmanen bryter ytan och repet är spänt. Två träffar ger fångst.

Varje kajman ger lite kött och moral. Ett bett ger en man med sårfeber. Sammanfattningen efter jakten visar hur väl de tre rollerna samarbetade.

Pågående marsch sparas som frö plus lista av beslut och spelas upp igen när sidan öppnas.

Filer: `ft_marsch.js` (regler), `ft_marsch_ui.js` (skärmarna).

## Riachuelo, del 1: Maskinrummet på Yberá

`ft_maskin.js` (regler) och `ft_maskin_ui.js` (skärmen). Noden Riachuelo i fälttågsträdet.

I verkligheten gick Yberás maskin sönder vid Nuatá-pytá, två legua från Humaitá, natten mot den 11 juni 1865. Timmar gick förlorade, flottan kom fram i dagsljus och elden öppnades 9.25. Här är spelaren maskinist på Yberá.

- **Läroläget:** genomskärning av pannan, eldstaden, matarpumpen, cylindern med glidventil och packbox, korshuvudet med glidbanorna, vevstaken, veven och skovelhjulet. Varje del har en förklaring, och det finns ljudprov för varje fel.
- **Natten:** åtta fel kommer i slumpad ordning, ungefär ett var 16:e speltidsminut (en speltidsminut är 1,5 sekunder). Spelaren lyssnar, zoomar in på rätt del, ser vad som är fel och väljer åtgärd. Fel åtgärd kostar tid.

| Fel | Hörs | Åtgärd |
|---|---|---|
| Torra glidbanor | Gnissel två gånger per varv, från maskinsidan | Olja glidbanorna |
| Torrt vevlager | Gnissel en gång per varv, längst till höger | Fyll smörjkoppen |
| Blöt ved | Fräsande knaster från eldstaden | Ved från torra lådan |
| Läckande packbox | Pys vid cylindern | Dra åt packboxen |
| Läckande fläns | Pys högt upp till vänster | Dra åt flänsen |
| Extra vikt på säkerhetsventilen | Inget, tills pannan knakar | Ta bort vikten |
| Matarpumpen stannad | Pumpens klick tystnar | Rensa backventilen |
| Lös kil i vevlagret | Dunk en gång per varv | Stoppa och slå fast kilen |

Ljuden syntetiseras och har riktning i stereo (pannan till vänster, veven till höger). Ljudtexter kan slås på.

Om felen lämnas utan åtgärd skär lager ihop, en vevtapp går av, pannan torrkokar eller sprängs av övertryck, eller så går Meza vidare utan Yberá efter 75 minuters försening. Ankomsttiden ger överraskningen till del 2 (själva slaget, som inte är byggt än): senast 05.00 full, senast 06.00 god, senast 07.15 liten, senare ingen. Den sparas i `localStorage` som `falttag_riachuelo_maskin`.

Datorspelare som reagerar efter 3 minuter får lysande. Efter 12 minuter blir det oftast seger, och den som ignorerar felen förlorar alltid.

## Riachuelo, del 2: Resan nerför floden

`ft_resa.js` (regler) och `ft_resa_ui.js` (skärmen). Startas från Riachuelo-noden (knappen Del 2) eller från resultatet i maskinrummet.

Före första kröken utspelas ett samtal på Tacuarís brygga. Kommendör Meza vill stoppa och ta ett fartyg i taget. En överste från López stab (påhittad för spelet) förbjuder det, eftersom fiendens fältkanoner i buskarna skjuter på fartyg som står still eller går sakta.

Krökarna, från flack till slingrig. Lätt har 3 krökar, Normal 5 och Svår 6:

| Krök | Nivåer | Det svåra |
|---|---|---|
| Nedanför Humaitá | alla | Flack krök. Stränderna är säkra (inga kanoner). |
| Den snäva kröken | Normal, Svår | Hästskokrök, för snäv för innerkurvan |
| Slingorna vid Curuzú | alla | Meander med vändpunkt och sandrev på insidan |
| Tres Bocas | Normal, Svår | Paranás sidoström trycker fartygen mot andra stranden |
| Sandbankarna vid Cerrito | Svår | Rännor mellan två bankar |
| Dimman vid Corrientes | alla | Gryning och dimma, vändpunkt, sandrev |

- **Linjerna:** varje fartyg har två ringar att dra i sidled. Linjen begränsas av fartygets minsta svängradie (1,9 skrovlängder, 15 procent mer med pråm på släp), av stränderna och av sandbankarna. Start och utgång är bestämda, så linjerna korsar alltid varandra.
- **Vändpunkter:** i slingorna lägger man bara första halvan av linjen före start. När ett fartyg närmar sig vändpunkten stannar spelet, och man lägger andra halvan med två nya ringar. De andra fartygens fortsättning är fortfarande obestämd och visas grå. Linjerna går parallellt med floden genom vändpunkten, så andra halvan ändrar aldrig den första.
- **Telegrafen:** Sakta, Halv eller Full. Stopp och Back syns men är spärrade. Farten följer ordern trögt (tidskonstant 30 s plus tonnaget/20, 40 procent trögare med pråm). Nålen under knapparna visar den verkliga farten.
- **Kanonerna i buskarna:** 1–3 dolda batterier per krök (inga i första kröken). Ett fartyg som har gått på Sakta under 56 procent av full fart i 8 sekunder blir måltavla inom 430 m. Var åttonde sekund kommer ett skott. Batteriet siktar dit fartyget är på väg, och missen krymper till 60 procent för varje skott (ungefär 70, 42, 25, 15 m …) tills kulan träffar. En träff ger 0,10–0,18 i skada på skovelhjul, kanoner eller roder. Beordras fartyget upp till Halv eller Full växer missen i stället, och efter 9 sekunder ger batteriet upp.
- **Strömmen och styrfarten:** fart över grund = fart genom vattnet + strömmen. Under ungefär 1 m/s genom vattnet kan fartyget inte styra och glider med vattnet mot ytterstranden i krökarna.
- **Pråmarna (chatas)** dras i en lina. När ångaren saktar in fortsätter pråmen med strömmen och kan törna mot sitt eget fartyg.
- **Krockar:** en klockren krock (stängningsfart minst 1,6 m/s, eller bogen rakt in i sidan på ett annat fartyg med minst 0,9 m/s) stoppar anfallet, och kröken körs om. Lättare krockar skadar skovelhjulet (fart), rodret (manöver) eller kanonerna (eldkraft), beroende på var på skrovet smällen tar. Pråmar kan sjunka. Grundstötningar ger skador och några sekunders stillastående.
- **Svårighet:** fler krökar och fler fartyg samtidigt (2–3 på Lätt, upp till 5 på Svår), fler pråmar och kanoner, och mindre förvarning. Lätt visar skuggor för alla fartyg, Normal för det valda fartyget och Svår nästan inga.
- **Tiden:** varje krök har en lotstid. Hela sträckan väger lika mycket oavsett antal krökar: varje spelsekund efter lotstiden kostar 4 × 4/antal krökar sekunder i ankomsttid, och en snabb krök vinner upp till 2 minuter. Ankomsten från maskinrummet plus förseningen ger överraskningen till del 3. Om Yberá klarade maskinrummet är hon med, annars går åtta ångare.

Resultatet sparas i `localStorage` som `falttag_riachuelo_resa` (skador per fartyg, pråmarnas skick, ankomst och överraskning) och ska användas av del 3, själva slaget.

Datorspelare (`test/resa/sim2.js` i arbetsmappen):
- Alla på Halv: klockren krock i ungefär 1–6 av 10 krökar, beroende på krök.
- Alla på Sakta: hundratals kanonträffar.
- En kompetent spelare, som saktar in den som ligger efter till Sakta en kort stund och annars kör Full: klarar alla krökar på alla nivåer utan klockren krock och oftast utan skador.

## Riachuelo, del 3: Sjöslaget

`ft_sjoslag.js` (regler), `ft_sjoslag_kanon.js` (stunden vid kanonen), `ft_sjoslag_ai.js` (AI-amiralen) och `ft_sjoslag_ui.js` (skärmen). Prov: `test/sjoslag_test.js`. Startas från Riachuelo-noden (knappen Del 3) eller från resultatet av resan. Riachuelos medalj i fälttåget kommer bara från sjöslaget. Äldre sparningar där maskinrummet satte medaljen tas bort.

**Kartan:** Paraná vid bäcken Riachuelo. Den brasilianska eskadern ligger för ankar längs den västra stranden, Chacosidan, med en vedpatrull i land. Så säger tre källor, och på den östra stranden stod Bruguez med sina kanoner. I verkligheten låg ankarplatsen drygt sju kilometer ovanför bäcken; kartan är hopdragen. Kanonpråmarna ligger närmast den östra stranden. Datorns kaptener tar vägen runt ön (`runtOn`) i stället för rakt på. En ö ligger mitt i floden, och en sandbank nära udden där paraguayanska strandtrupper har 22 kanoner. Strömmen delar sig runt ön och sandbanken.

**Planen före slaget:** slaget öppnar med hela kartan och orderna bredvid (under, på en stående telefon). Kartan visar alla fartyg med namn, pråmarna, strandtrupperna, ön, sandbanken, strömmen och norr, och den går att dra och nypa i. Dubbeltryck visar hela floden. Pilarna visar vart varje ångare är på väg med den valda doktrinen (`S.planen`) och ändras direkt när man byter. Peka på ett fartyg för att se vad det är. Peka på ett eget och sedan på ett brasilianskt, så går det mot just det (`S.egenOrder`, blå pil). En sådan order går före doktrinen tills målet är borta. Samma vy öppnas med knappen Flottan under slaget, som då är pausat.

**Läget kommer från del 1 och 2:**

| Överraskning | Brasilianarna |
|---|---|
| 3 (före 05.00) | 28 % av besättningen på post. De sover tills larmet går, och har ånga knappt tre minuter senare (annars efter ungefär 8 minuter) |
| 2 | 50 %. De sover tills larmet går, och har ånga två och en halv minut senare (annars efter ungefär 6 minuter) |
| 1 | 80 %, ungefär 2 minuter |
| 0 (som 1865) | Fullt bemannade, dagsljus och dimma. Ångan är uppe, och deras kulor slår en och en halv gång så hårt |

**Natten ska löna sig.** Den 1 januari 2027 mättes ungefär 200 slag med en datorstyrd kapten. Då visade det sig att mörkret störde spelaren mer än det hjälpte: med fritt anfall gick slaget sämst för den som kom tidigast. Nu är ett fartyg som ligger för ankar lättare att träffa (`S.STILLA`), ångan kommer senare (`S.ANGA`), och en beredd eskader slår hårdare (`S.BEREDD`). `test/sjoslag_fler_test.js` vaktar ordningen.

**Men inte vinna slaget åt en.** Samma kväll visade en ny mätning att det hade blivit för lätt: med full överraskning och López plan vann datorn lysande 24 gånger av 24, även när flaggskeppet aldrig sköt. Nu finns ett larm (`S.LARM`, `S.VAKNA`, `S.tyst`). Flottan smyger fram utan att skjuta. Det första skottet, den första äntringen eller en vakt som ser flottan väcker hela eskadern, och sedan är det bråttom. Trettio slag per rad med López plan (lysande/seger/taktisk/nederlag):

| Överraskning | Flaggskeppet skjuter | Flaggskeppet skjuter aldrig |
|---|---|---|
| 3 | 16/12/2/0 | 13/13/3/1 |
| 2 | 11/6/9/4 | 1/2/18/9 |

I gryningen (1) vann datorn lysande 6 av 24, och i dagsljus (0) 2 av 24. De två är oförändrade.

**De andra ropar också.** När larmet går, och vid äntring, bredsidor och träffar, ropar brasilianska befäl och matroser på portugisiska (`portug` i `ft_sjoslag_ui.js`). Ropet står i en bubbla vid skeppet med översättning under, ett i taget. Raderna heter `sjo_pt_…` i `ft_tal_data.js` och är inte inspelade än: [ROSTMANUS_brasilianarna.md](ROSTMANUS_brasilianarna.md).

**Det syns också:** maskinrummet säger hur ljust det blir när ni är framme och säger till när det ändras, och resultatet har en ruta om vad det betyder i slaget. Planen före slaget börjar med maskinrummet, krökarna och ankomsten. Under slaget räknar en rad ner till att fienden får upp ångan. Efteråt står det vad natten gav, och kom ni sent går det att spela om natten därifrån.

Besättningarna ror ut från lägret under slaget. Skador på fartygen och förlorade pråmar följer med från resan, och Yberá är med om hon klarade maskinrummet. Utan sparade resultat börjar slaget med överraskning 1.

**Tacuarí** styrs av spelaren med roder (reglage och pilar), telegraf (alla lägen) och två bredsidesknappar. Bågen för varje bredsida är 700 m lång och ±41° från tvärs. Den lyser grön när det finns mål i den, och knappen visar laddningen. Inom 40 m från ett brasilianskt fartyg, vid högst 3,2 m/s relativ fart, dyker knappen Äntra upp.

**Skytte:** varje kanon skjuter en kula. Kulan siktas dit målet är på väg, med en spridning som växer med avståndet, mörker, dimma, egen fart, skadade kanoner och (för brasilianarna) halv besättning. En träff tar på kanonerna (förskepp), skovelhjulet (midskepps) eller rodret (akter), mer på små fartyg. Ibland slår en kula igenom pannan. Laddtiden är 32 s, längre med skadade kanoner eller liten besättning. Pråmarna och strandtrupperna skjuter själva. Värdena står i `S.VERKAN` (skada per träff, gånger roten ur kalibern) och `S.SPRID` (spridning i meter):

| | Skada | Spridning på 300 m |
|---|---|---|
| Spelarens bredsida | 0,028 | 11 m |
| Övriga paraguayanska fartyg, pråmar och strandtrupper | 0,0105 | ungefär 22 m |
| Brasilianarna | 0,010 | 22 m |

Spelarens bredsida går samlad mot det närmaste fartyget i bågen, det med grön ring. De andra delar sin på två mål. När sista kulan har fallit säger skärmen hur många som träffade och hur mycket av skrovet som är kvar, och varje skadat fartyg har en skrovmätare under namnet.

Värdena är satta för spelets skull. Med de gamla (0,009 och 22 m för alla) sköt en datorstyrd Tacuarí ungefär 13 bredsidor per slag med 4 träffar, och det första fartyget sjönk efter ungefär 640 s speltid. En stillaliggande korvett på 250 m tålde 36 av Tacuarís bredsidor. Nu sjunker hon efter ungefär 5,4 med siktet 0, 4,0 med 0,5 och 2,8 med 1, och det första fartyget i ett slag går efter 300–400 s.

**Stunden vid kanonen** (`ft_sjoslag_kanon.js`): första gången efter 25 sekunder vid rodret och sedan med 150 sekunders mellanrum, så snart ett brasilianskt fartyg är inom 480 m. Med stunden själv inräknad blir det ungefär var tredje minut. Slaget står stilla under tiden. Spelaren drar för att rikta och har fyra skott. Strecken i siktet är avstånden: kulan faller på vägen, så strecket för rätt avstånd ska ligga på skrovet. Däcket gungar, målet rör sig och kulan är en till två sekunder i luften. Varje skott ger 1 i vattenlinjen eller maskinen, 0,85 i skrovet, 0,4 i riggen och 0,15 för en nära bom. Träffarna skadar fartyget på riktigt. Snittet är siktet (0–1), och det gäller till nästa stund:

| Sikte | Tacuarís spridning | Övriga flottans spridning |
|---|---|---|
| 0 | +15 % | +8 % |
| 0,5 | −15 % | −8 % |
| 1 | −45 % | −25 % |

Tacuarí är flaggskepp, därför följer flottan efter. Låter man kanonjären sikta ändras ingenting. Panelen visar siktet, vad det ger och när nästa stund kommer. Datorstyrda slag med Fritt anfall gav i snitt −0,4 poäng med siktet 0 och 4,3 med siktet 1 (fjorton slag var). Övningen i Valparaíso har varken sikte eller kanonstund.

**Ramning:** skadan växer med kvadraten på stängningsfarten och med massan. Bogen in i en sida ger mest skada. Smällar mellan egna fartyg gör 30 procent av skadan.

**Äntring:** änterhakarna håller ihop fartygen, och äntringstrupperna kämpar mot besättningen. Ett erövrat fartyg hissar Paraguays flagga.

**Brasilianarna:** de skjuter från ankarplatsen tills pannorna har ånga och besättningen räcker. Sedan går de ut och slåss med bredsidor. Barroso på Amazonas börjar ramma efter några minuter, eller när ett eget fartyg gått förlorat. Jequitinhonha kan felnavigera och gå på grund för gott, som i verkligheten. Under 40 procent av styrkan drar eskadern sig tillbaka nedströms.

**Flottan:** sju doktriner. Äntra de ankrade är López plan. De andra är Linje efter Tacuarí, Skjut på avstånd, Skydda pråmarna, Fritt anfall, Dra er tillbaka och AI-amiral. Det finns fem kaptenstyper per fartyg, från Fegis till Hänsynslös. De påverkar avstånd, när kaptenen drar sig tillbaka och om han rammar och äntrar.

**AI-amiralen:** spelaren skriver eller pratar in order på fri svenska. Ungefär var 15:e sekund under slaget får en språkmodell en lägesrapport i JSON, med kartbeskrivning, alla fartyg, skador och pråmar. Den svarar med order per fartyg (beteende, mål, fart), korta kaptensvar som visas i pratbubblor och en kommentar. Spelet utför orderna med samma fysik som allt annat.
- I claude.ai frågar sidan Claude direkt, utan nyckel. Förmågan `sample` måste vara deklarerad för artefakten.
- Annars används en egen nyckel: Anthropic, OpenAI, Google Gemini, xAI, Azure OpenAI eller en OpenAI-kompatibel adress. Nyckeln sparas i `localStorage` som `falttag_sjo_ai`.
- Röst: claude.ai:s diktering, annars webbläsarens taligenkänning (sv-SE).

**Resultat:** poäng = 2 per sänkt, 3 per erövrat, 1,5 per brasilianskt fartyg som sitter fast på grund och 0,5 per flytt. Det minus 2 per förlorad paraguayansk ångare och 0,4 per pråm, och minus 3 om Tacuarí går förlorad (då slutar slaget). Lysande vid minst 10, seger vid minst 4, taktisk vid minst −1, annars nederlag. Slaget varar högst 22 minuter speltid och sparas som `falttag_riachuelo_slag`.

Datorspelare (`test/sjo/sim.js` i arbetsmappen): med Äntra de ankrade blir det lysande seger vid full överraskning och oftast seger eller taktiskt vid överraskning 0. Linje efter Tacuarí är farligast för de egna fartygen.


## Flodslaget vid Goya och Andra Riachuelo

`ft_sjoslag_fler.js`, samma regler och samma skärm som Riachuelo (`SU.starta({ slag: 'goya' })` och `{ slag: 'pansar', pansar: 'lima' | 'monitor' }`). Prov: `test/sjoslag_fler_test.js`. Båda är vad om: de ägde aldrig rum, och det står på resultatet.

- **Goya** öppnas av en seger vid Riachuelo. Skeppen som spelaren tog där seglar i den egna linjen, och det som sänktes är borta på båda sidor.
- **Andra Riachuelo** öppnas när kanoterna har tagit ett pansarskepp. Spelaren för befäl över just det skeppet, Lima Barros eller en monitor. Små kulor studsar på pansar och de stora går igenom. Tornen skjuter åt båda håll, och besättningen laddar långsamt tills den har lärt sig skeppet.

## Det du har ändrat

`K.ANDRAT` i `ft_krig.js` är listan över moment som byter historiens väg, med vad det betyder framåt. Efter varje sådant moment visar berättaren en ruta: **Det här har du ändrat**, eller **Det här blev inte ändrat** när det gick som i verkligheten. Hela listan finns i Högkvarteret. Ändringarna är inte bara text: `K.slagAndring` tar bort fiendeförband ur de slag som kommer (`bort`), ställer dit egna från början (`till`) eller låter dem komma under slaget (`senare`), och uppdragets ruta säger vilka och varför.

| Moment | Lyckas det | Senare |
|---|---|---|
| Ilmarschen mot Paysandú | Blancos styr kvar i Montevideo | Flores saknar två bataljoner vid Estero Bellaco och en vid Tuyutí. Voluntarios de Paysandú (styrka 6, Blancos med vitt band om hatten) står på din sida i båda slagen. På storkartan står Blancos kvar i Montevideo |
| Riachuelo | Floden Paraná är er | De tagna skeppen är med vid Goya. Ett pansarskepp fattas vid Curupayty och en kanonbåt vid Paso de la Patria |
| Goya | Floden är öppen mot Rosario | Osórios batteri fattas vid Estero Bellaco och Sampaios vid Tuyutí och Paso de la Patria. Där kommer också två egna skepp på floden tur 4 |
| Kanoterna | Ett eget pansarskepp | Du för befäl över det i Andra Riachuelo, och det ligger på storkartan |
| Andra Riachuelo | Kröken vid Humaitá är er | En tredje båt vågar gå när Humaitá utryms, och fler hinner över. Pansarskeppet är med i Fällan vid Villeta |

**Skeppen vid Paso de la Patria.** `K.skeppVidPatria` väljer Tacuarí och ett skepp som är taget vid Riachuelo eller Goya, om det flöt när slaget vid Goya var slut (`S.mom.h_goya`, skrivet av `bytet()` i `ft_sjoslag_ui.js`). Finns inget taget kommer två egna. De har styrka 7 och når två rutor. Fotfolk och ryttare kan inte skjuta på dem, men kanoner kan. De kommer tur 4 och är bara två, för att tre skepp från början gav datorn 59 lysande segrar av 60.

**Fiendens svar** (`strand` i slagets data, `G.strand` i reglerna, slås på av `K.slagAndring`). Det gäller bara när skeppen kommer:

- **Kanonerna.** Två batterier till kommer tur 4, och alla fiendens kanoner söker sig till en ruta där de når ett skepp (`skeppsjakt` i `ft_ai.js`). Skepp som ligger stilla är borta efter ungefär tre turer. Väljer man ett skepp visas rutorna inom skotthåll i rött.
- **Ammunitionsvagnarna** norr om träsket är ett eget mål (`egen`) som spelaren har från början. Två regementen ryttare kommer tur 6 och går mot dem (`mot`). Tappas vagnarna kan ingen fylla på ammunition, och segern blir högst Seger. De går att ta tillbaka.
- Valet visas en gång i ett kort när tur 5 börjar: *Skeppen eller slaget?*

Tvåhundra slag per rad, datorn på båda sidor, med segrarna vid Riachuelo och Goya:

| | Lysande | Seger | Taktisk | Nederlag |
|---|---|---|---|---|
| Normal, utan skeppen | 45 | 95 | 58 | 2 |
| Normal, skeppen utan fiendens svar | 170 | 22 | 8 | 0 |
| Normal, bara framåt | 63 | 112 | 21 | 4 |
| Normal, vaktar vagnarna och jagar kanonerna | 91 | 72 | 32 | 5 |
| Svår, utan skeppen | 0 | 7 | 122 | 71 |
| Svår, bara framåt | 3 | 33 | 95 | 69 |
| Svår, vaktar vagnarna och jagar kanonerna | 9 | 23 | 76 | 92 |

**Pansarskeppet** tas från kanoterna i mars 1868 och kan inte vara med här. Det får sin dag i Fällan vid Villeta, se nedan.

**Ingen vapenhandel med Europa.** Segrarna på floden räcker inte för att öppna vägen till havet: ön Martín García vid mynningen var argentinsk. Det står i rutan efter Riachuelo. Ett uppdrag förbi ön valdes bort, så att kanoterna och Lima Barros står kvar som de är.

## Ytororó

`FT.SCEN.ytororo`, 6 december 1868. Caballero håller den södra stranden med omkring 5 000 man och två batterier, och Caxias kommer norrifrån över en enda smal bro. Spelaren försvarar tre mål i tio turer: brofästet, batterihöjden och vägen mot Villeta. Alla tre ger seger, och med halva styrkan kvar blir den lysande. Två mål ger taktisk seger: övergången är förlorad, men kåren finns kvar.

- **Vågorna:** brigaden med 1º, 13º, 34º och 48º stormar först, Argolos andra batteri kommer fram tur 2 och Gurjãos division tur 3.
- **Caxias själv** (`glod`): tur 6 drar han sabeln och rider mot bron. De allierades anfall slår hårdare i två turer, och skärmen visar *Caxias leder*. Orden ”Sigam-me os que forem brasileiros!” är belagda. De har id `slag_pt_caxias` och är inte inspelade än.
- **Osório** kommer runt från öster tur 9. I verkligheten kom han fram när det var över.
- **Natten före** (`K.FORARBETE` i `ft_krig.js`): sprängde elitstyrkan bron är den borta på kartan, två bataljoner står avskurna på spelarens sida och resten måste vada. Lät man bron stå säger uppdraget att folket väntar på höjden bakom Caxias.

Tvåhundra slag per rad, datorn på båda sidor (lysande/seger/taktisk/nederlag). Datorn försvarar sig stillastående och tar sällan tillbaka brofästet, så det är en nedre gräns:

| | Bron står | Bron är sprängd |
|---|---|---|
| Lätt | 41/70/81/8 | 96/72/31/1 |
| Normal | 3/24/136/37 | 30/101/61/8 |
| Svår | 0/3/120/77 | 21/98/64/17 |

På normal nivå faller brofästet oftast tur 7, när Caxias leder.

**Verkligheten bakom:** omkring 5 000 man och 12 kanoner mot mer än dubbelt så många. Bron växlade ägare flera gånger. Överste Fernando Machado stupade, general Gurjão fick ett sår som han dog av och Argolo sårades. Övriga förbandsnummer och exakta uppställningar är ungefärliga.

## Fällan vid Villeta

`FT.SCEN.h_villeta`, 8 december 1868. Ett slag som aldrig ägde rum: bron vid Ytororó höll, och Caxias står mellan bäckarna Ytororó och Avay med Paraguayfloden i ryggen. Spelaren kommer från tre håll: Caballero i norr vid bron, reserven från Pikysyry i söder och Rivarolas ryttare ur skogen i öster från tur 3. Tre mål ska tas: Puerto Ypané, Caxias högkvarter och batteriet på höjden. Det här är slagets egna regler:

- **Färjorna** (`farja`): från tur 3 kommer en bataljon till över floden varannan tur, högst tre. De slutar när Puerto Ypané är taget, eller när ett av spelarens fartyg ligger på leden eller rutan intill (`FT.farjaStopp`). Leden är streckad på kartan och blir röd när den är stängd.
- **Utbrytningen**: tur 6 går tre förband mot Villeta (`mot`, `motTur`). Byn är spelarens eget mål (`egen`). Tappas den blir segern inte lysande.
- **Pansarskeppet** som togs från kanoterna är med om slaget Andra Riachuelo vanns (`K.ANDRAT`, `kroken`): Lima Barros (`enc_py`) eller monitorn (`mon_py`). En salva från ett fältbatteri tar i snitt mindre än en halv styrka. De allierade svarar med pansarskeppet Barroso, ett batteri och en bataljon till vid landningsplatsen.
- Segern öppnar dörren Svärdet 1868 om Teknik är 5, annars går kriget vidare till Avay.

Tvåhundra slag per rad, datorn på båda sidor (lysande/seger/taktisk/nederlag):

| | Utan skepp | Lima Barros | Monitorn |
|---|---|---|---|
| Normal | 58/53/71/18 | 101/66/20/13 | 111/57/24/8 |
| Svår | 9/20/57/114 | 41/33/49/77 | 25/44/54/77 |

**Verkligheten bakom:** Caxias landsteg vid San Antonio i början av december med omkring 19 000 man, och rytteriet kom över vid Ypané. Brasiliens pansarskepp låg ovanför Angostura. 1º och 13º de Linha och 34º och 48º Voluntários stormade bron vid Ytororó den 6 december. Övriga förbandsnummer, exakta platser och styrkor är ungefärliga. Kartan är hopdragen.

## Avay

`FT.SCEN.avay`, 11 december 1868. Caballero står på en höjd söder om bäcken, och kåren går inte att rädda genom att vinna fältet. Spelaren ska få ut så många som möjligt söderut och samtidigt hålla höjden så länge det går. Nio turer.

- **Vägen ut** (`utgang`): den som står på någon av de tre gröna rutorna i söder när turen är slut är undan och räknas inte som förlorad. Högst tre förband per tur, så det gäller att börja i tid.
- **Betyget:** lysande om minst 45 % är undan och höjden hölls i fyra turer, eller 33 % och sju turer. Seger vid 50 %, vid 40 % och fyra turer eller vid 25 % och sju turer. Taktisk från 25 %. Annars nederlag, som i verkligheten.
- **Regnet** (`vader`, `skyfall`, `lerigt`) kommer tur 3. Flintlåsen slår klick och marken blir lera.
- **Ryttarna** kommer runt från väster tur 3 och från öster tur 4. De är på väg mot vägen ut (`mot: 'vag'`), och det sägs en tur i förväg.
- **Kärrorna med sårade** (`tro_py`): långsamma, kan inte slåss, och ingen skjuter på dem. När en fiende fram blir de tagna, utan strid.
- **Gevären från Cerrito** (`spe_py`, `K.FORARBETE` i `ft_krig.js`): en till tre bataljoner får repetergevär. De skjuter två rutor, på två mål per tur, och regnet spelar ingen roll. Den som blir beskjuten och den som stormar dem ligger nere nästa tur: kan varken gå eller skjuta. Varje tur de skjuter går en omgång åt, och patronerna går inte att fylla på. När de är slut tar bataljonen upp musköterna igen.

Prova båda sätten i fritt spel med knappen i genomgången, eller med `?slag=avay&gevar=1`.

Hundra slag per ruta på normal nivå, datorn på båda sidor efter den bästa av de planer som provades (lysande/seger/taktisk/nederlag). En människa kan vara både bättre och sämre:

| | Gå tidigt, tre i taget | Gevären vaktar vägen ut | Stanna till tur 7 |
|---|---|---|---|
| Utan gevär | 2/35/63/0 | 0/1/99/0 (med musköter) | 1/8/87/4 |
| Tre förband, 4 omgångar | 4/38/58/0 | 52/29/19/0 | 44/14/42/0 |
| Tre förband, 7 omgångar | 9/35/56/0 | 49/32/19/0 | 55/17/28/0 |

**Verkligheten bakom:** drygt 5 000 man och 18 kanoner mot knappt 19 000 och 26. Ösregnet, bajonettstriden, Osórios skottskada i käken och ryttarna som möttes bakom höjden är belagda. Andrade Neves red mot den ena flygeln och João Manuel Mena Barreto mot den andra. Bara en liten skara kom undan; källorna säger mellan femtio och hundra. Också Minié-gevären hade papperspatroner och var inte regnsäkra, men det räknar spelet inte med. Förbandsnummer, kärrorna och terrängen är förenklade.

## Lomas Valentinas

`FT.SCEN.lomas`, 21–27 december 1868. López högkvarter ligger på kullen Itá Ybaté. Spelaren ska hålla högkvarteret i tolv turer. Norra graven och vägen genom Potrero Mármol räknas också.

- **Dagarna** (`dagar`): tur 1–5 är den 21 december, tur 6–7 juldagen, tur 8–12 den 27. Datumet står bredvid turen.
- **De som kom undan vid Avay** (`veteraner`, `K.franAvay` i `ft_krig.js`) står med i linjen med den styrka de hade kvar, plus två för de tio dagarna emellan. Har de patroner kvar till gevären från Cerrito följer de med. Kärrorna med sårade blir en liten trupp läkta. Kom ingen undan får spelaren bara Caballeros skara av ryttare, som i verkligheten. Resultatet sparas som `S.mom.avay.kvar`.
- **Uppehållet** (`uppehall`) kommer inför tur 6. Slaget stannar (`G.paus`), ett kort berättar om brevet på julafton, och spelaren väljer två av fyra saker: skicka iväg pojkarna och de sårade (kostar en bataljon, ger Folkets stöd 1), gräv (en nivå djupare skansar resten av slaget, `G.djupt`), hämta kanonerna mellan linjerna eller håll vägen österut. `FT.uppehall(G, val)` ställer upp båda sidor på nytt.
- **Bombardemanget** (`bomb`) kommer när de allierade drar i tur 6. Det träffar allt inom sex rutor från högkvarteret, och den som har grävt klarar sig bäst.
- **Vägen österut** är ett eget mål: är den tagen kan ingen fylla på ammunition.
- **Betyget:** lysande om alla tre målen hålls och minst 45 % av styrkan är kvar, seger om högkvarteret och ett mål till hålls, taktisk om bara högkvarteret hålls eller om vägen är öppen när det faller, annars nederlag. Två turer i följd utan högkvarteret avslutar slaget.

Pojkarna från Cerro León är historia, och de nämns. De blir aldrig ett förband som spelaren flyttar.

Prova i fritt spel med knappen i genomgången, eller med `?slag=lomas&gevar=1`.

Hundra slag per ruta på normal nivå, datorn på båda sidor, med reserver som tar tomma mål (lysande/seger/taktisk/nederlag). En människa kan vara både bättre och sämre:

| Från Avay | Gräv och kanonerna | Pojkarna och gräv | Vägen och gräv |
|---|---|---|---|
| Bara Caballeros skara | 1/10/29/60 | 0/3/23/74 | 1/11/27/61 |
| Fyra förband | 0/46/46/8 | 1/39/50/10 | 2/46/43/9 |
| Sju förband | 3/62/35/0 | 1/61/37/1 | 10/64/26/0 |
| Nio förband | 0/76/24/0 | 2/65/33/0 | 14/70/16/0 |

Lysande seger kräver att vägen i öster hålls också. Där måste spelaren oftast själv sätta in reserver, och det gör datorn sällan.

**Verkligheten bakom:** Caxias kom från Villeta med omkring 25 000 man och stormade klockan tre den 21 december. Caballero och Valois Rivarola återställde linjen med livvakten. Brevet på julafton gav tolv timmar, och López sade nej. Den 25 sköt 46 kanoner, och den 27 gick argentinarna över Pikysyry och ledde sista anfallet. López red iväg och blev inte förföljd. Angostura gav sig den 30. Samma dag som den första stormningen sköts Benigno López, Vicente Barrios och biskop Palacios på order av López. Att de allierade står kvar norr om kullen under uppehållet, att kanonerna går att hämta och att pojkarna går att skicka iväg är spelets påhitt. Förbandsnummer och terräng är förenklade.

## Det som finns kvar

Ägaren spelade aldrig de slag i Panzer General som bara ledde närmare nederlaget. Därför byter spelet uppdrag när kriget inte går att vinna längre.

- **Vändpunkten** (noden `vandpunkten`, 8 december 1868) kommer efter Ytororó eller Villeta, när ingen dörr till seger är kvar. Spelet säger det rakt ut. Tre kolonner är på väg till den nya huvudstaden Piribebuy, och spelaren ger sin enda eskort till familjerna, sättarna eller arkivet.
- **Mätaren** (`K.KVAR`, `K.kvar(S)` i `ft_krig.js`) har tre rader: Människorna, Rösterna och Arkivet. Den räknas ur det som redan är sparat, så äldre krig får med sitt, och den kan aldrig sjunka. Den står i högkvarteret från början, och efter det första nederlaget berättar spelet om den.
- **Vagntåget** (`ft_kvar.js`) är mätaren som bild: varje sak som kommit undan är ett sällskap eller en kärra.
- **Efterordet** (`K.EFTERORD`, `K.efterord(S)`) kommer i det historiska och det mildare slutet. Varje rad har tre texter: ingenting, 1–2 och 3 eller mer. Har alla tre raderna minst 3 är slutorden "Du förlorade kriget och räddade landet."

| Rad | Det som ger |
|---|---|
| Människorna | Koleran klarad, Humaitás fall med minst hälften över, byarna över bron vid Ytororó, eskorten, varje kärra från Avay, pojkarna och de sårade från Lomas, sjukhuset (2), varje vagn ur Piribebuy |
| Rösterna | Papperslapparna, tre eller fler argument, typen i hamnen, eskorten, tryckpressen (2) |
| Arkivet | Eskorten, brevet till Caxias (listorna i avskrift), varje lass ur Piribebuy |

**Verkligheten bakom:** den 8 december 1868 blev Piribebuy landets tredje huvudstad, med arkivet, statskassan och tryckpressen. Den nya tidningen La Regeneración kom ut i Asunción från den 1 oktober 1869, gjord av hemvända motståndare till López. En församling valdes i juli 1870 och började i augusti, och grundlagen från november gällde i sjuttio år. Brasilien tog delar av arkivet, som länge låg i Rio de Janeiro. Den 12 november 1878 dömde president Hayes till Paraguays fördel om Villa Occidental. Benjamín Aceval lade fram saken, med papper som José Falcón hade letat fram. Att spelarens kistor gör skillnad är spelets påhitt: i verkligheten vann Paraguay ändå. Att en lapp läses upp i församlingen och att två tidningar kommer ut 1869 är också påhitt.

## Piribebuy

`FT.SCEN.piribebuy`, 12 augusti 1869, det första räddningsslaget. Staden går inte att hålla, och spelet säger det.

- **Vagnarna** (`vagnar`, `FT.lasta`, `FT.raddat`): så länge kyrkan hålls står en ny vagn förspänd varje tur, sex sammanlagt. Spelaren väljer lasten: människor (3 lass), arkivet (3), tryckpressen (1) eller marskalkens silver (1, ger 25 prestige men räknas inte). Vagnen behöver tre turer till vägen ut i norr.
- **Har elitstyrkan tömt sjukhuset** natten före finns bara ett lass människor kvar, och fler vagnar kan ta något annat.
- **Anfallet** kommer i tre vågor: från bäcken i söder, sedan också från öster tur 3 och från väster tur 5. Ryttare går mot vägen från öster tur 4 och från väster tur 6.
- **Slaget är över** när sista vagnen är ute eller tagen. Ingen behöver hålla ut för sakens skull.
- **Betyget** räknar lassen ute, pressen dubbelt, och ett till om 30 % av försvararna lever: 7 är lysande, 6 seger, 3 taktisk. På skärmen står "Nästan allt kom ut", "Det viktigaste kom ut", "Något kom ut" och "Nästan ingenting kom ut".

Fyrtio slag per ruta, datorn på båda sidor (lysande/seger/taktisk/nederlag). I "flyttar själv" går några trupper upp till åsen och jagar ryttarna på vägen:

| Nivå | Bara vagnarna kör | Flyttar själv |
|---|---|---|
| Lätt | 3/37/0/0 | 21/19/0/0 |
| Normal | 0/0/40/0 | 4/25/11/0 |
| Svår | 0/0/40/0 | 0/16/24/0 |

**Verkligheten bakom:** omkring 20 000 man och 47 kanoner mot ungefär 1 600. Två stormningar slogs tillbaka. Kommendanten hade bett familjerna gå till skogen, och de flesta stannade. Efteråt dödades fångar, och sjukhuset brann med sårade kvar inne; om det var med avsikt är omtvistat. Det står i berättarens text efter slaget. Arkivet och tryckpressen fanns i staden. Vägen ut norrut är spelets påhitt, för staden var omringad. Försvararnas förbandsnamn är inte kända, och därför heter de efter sin del av vallen.

## Kriget: trädet som knyter ihop allt

Förlagan är tavlan Krigets träd. Hela trädet, uppdragen, sluten och alla öppna frågor står i [KRIGETS_TRAD.md](KRIGETS_TRAD.md), som skrivs ur koden med `node verktyg/krigets_trad.js`.

- **`ft_krig.js`** är trädet och reglerna, utan skärm. Varje nod har en typ (scen, vägval, slag, moment, samtal, dörr), ett historiskt utfall (`hist`), en funktion `till` som säger vart betyget leder och ibland `efter` (poäng, flaggor). `spel: 'slag' | 'marsch' | 'riachuelo'` betyder att noden går att spela. Allt annat är skiss.
- **`ft_krig_ui.js`** är krigsskärmen: Nu-kortet, uppdragen som knackar på, räknarna, vägen hit, trädet, minnesstunden vid Acosta Ñu och slutskärmen. Tillståndet sparas i `falttag_krig_v1` och sedda slut i `falttag_krig_slut`.
- **Betyget rapporteras** av slagen (`resultat()` i `ft_ui.js`), marschen (`FT.UI.sparaRes`) och sjöslaget (`FT.UI.sattRes`) till `FT.KrigUI.rapport(id, betyg)`. Kriget går vidare när spelaren är tillbaka på krigsskärmen, med det bästa betyget hittills.
- **Läget** (−3 till +3) flyttas när det går bättre eller sämre än i historien och ger 8 prestige per steg i slaget som står på tur.
- **Sparat:** Teknik = Svärdets steg i Pulsen + bonusar + forskning i krigsteknik (högst 4). Diplomati = Bordets steg + bonusar + 2 per fördrag (högst 3 fördrag). Folkets stöd = Folkets steg + bonusar + fältmedicin och jordbruk (högst 2). Forskning och fördrag finns bara i hela spelet, inte i artefakten.
- **Tiden** i `GameState` (forskning, inkomster) följer krigets datum i hela spelet: när kriget går från april till juni går två månader på storkartan.
- **Uppdragen** (`K.UPPDRAG`) knackar på inför vissa noder, högst ett per steg. Ett nej ger en knackning till. Alla tio är skisser. Shamanen och templet kan i hela spelet spelas i 3D-djungeln (`elituppdrag.html?krig=templet`), och kriget läser av om åskstenen är bärgad.
- **Inga lönnmord.** Elitstyrkan kan göra fallet mildare med brev och bevis (Brevet till Caxias) och genom att tömma sjukhuset i Piribebuy. Acosta Ñu är en minnesstund och spelas inte.

**Lägg till eller bygg en nod:** skriv noden i `ft_krig.js`. När momentet är byggt: ge noden `spel`, låt momentet anropa `FT.KrigUI.rapport(nodens id, betyg)` och ta bort `oklart`. Kör sedan `node test/krig_test.js`, `node test/krig_puls_test.js` och `node verktyg/krigets_trad.js`.

**Provspelare:** `test/krig_test.js` går alla vägar (nio sorters spelare och 20 000 slumpvandrare). `test/krig_puls_test.js` spelar kriget tillsammans med Pulsen och visar hur ofta varje dörr nås utan forskning och fördrag. Senaste körningen, 400 krig per sort:

| Spelare | Svärdet | Bordet | Folket | Mildare slut | Historiskt slut |
|---|---|---|---|---|---|
| Generalen, skicklig | 50 % | 10 % | 0 % | 10 % | 30 % |
| Generalen, vanlig | 13 % | 8 % | 0 % | 15 % | 65 % |
| Diplomaten, skicklig | 27 % | 63 % | 0 % | 8 % | 3 % |
| Diplomaten, vanlig | 9 % | 57 % | 0 % | 20 % | 14 % |
| Folkets vän, skicklig | 29 % | 25 % | 32 % | 3 % | 11 % |
| Folkets vän, vanlig | 6 % | 17 % | 41 % | 7 % | 30 % |

Skicklig betyder seger eller bättre i 70 procent av slagen, vanlig i 45 procent. Att diplomaten och folkets vän så ofta slutar i Svärdet beror på dörren 1865: den kräver fyra segrar i rad men inga sparade poäng. Trösklarna är en första gissning och behöver provspelas av människor.

## Pulsen

En liten motor följer vad spelaren väljer och låter besökare knacka på från den väg till seger som verkar passa (Svärdet, Bordet eller Folket). Svärdets besökare ger doktriner i fälttågets slag (`G.dokt` i `ft_regler.js`), Folkets ger prestige. Se [PULSEN.md](PULSEN.md).

## Tal och röster

Allt tal i fälttåget utom närstriden (Elite Melee har egna röster i `ljud/roster/`) finns samlat i ett manus: [docs/tal/MANUS.md](tal/MANUS.md). Rollfigurerna talar spanska och spelet visar svensk text. Berättaren (genomgångar, efterord, introt och sluten) och budbäraren (förstärkningar i slagen) talar svenska.

- **Källan** är `js/falttag/ft_tal_data.js` (repliker, roller, röster och regi) plus slagens egna texter (`hist`, `efter`, `forst_trupper`). Samtalet på bryggan i del 2 är skrivet av Gemini och står ord för ord som Gemini skrev det, med svensk översättning.
- **`node tts/exportera.js`** samlar allt till `tts/manus.json` och `docs/tal/MANUS.md`.
- **`tts/gor_tal.py`** gör ljudfilerna med Gemini TTS (`gemini-3.8-flash-tts`) och skriver `ljud/tal/<id>.mp3` och `ljud/tal/manifest.json`. Sättet `direkt` skickar regin med varje replik. Sättet `batch` kostar hälften men saknar regi, och faller tillbaka på `direkt` om batchen inte går. Bara ändrade repliker görs om.
- **GitHub Actions:** arbetsflödet *Röster med Gemini TTS* (`.github/workflows/roster.yml`) kör båda stegen och sparar ljudet i repot. Det behöver en Actions-secret som heter `GEMINI_API_KEY`.
- **I spelet** spelar `ft_tal.js` upp en replik bara om den står i manifestet, så allt fungerar som förut tills ljudet finns. Genomgångar och efterord läses upp automatiskt och har en knapp för att tysta eller spela igen. Samtalet på bryggan har textval (svenska, spanska, båda) och markerar den som talar. Rop hörs vid kanoneld, grundstötning, krock och vändpunkt i del 2 och vid eld, träff, äntring, erövring, grundstötning och Barrosos ramning i del 3.

## Washington 1878

Efterspelet till ett förlorat krig (`ft_washington.js`). Det öppnas med en knapp på slutskärmen efter det historiska och det mildare slutet, från listan med moment, eller med `?moment=washington`.

Spelaren är löjtnant Rojas, sändebudet Acevals sekreterare. Hotellrummet, Murder Bay, mottagningen, språngmarschen, domen och hem till skolan. Det som räddades i kriget avgör vad man har med sig: med arkivet räddat ligger papperen i kistorna, annars får man leta i staden. Alla kan vinna.

**Sant:** president Hayes skiljedom den 12 november 1878, tidsgränsen och att översättningen inte var klar dagen före, vittnesmålen från 1782, dekretet om Nueva Burdeos, du Gratys bok, Varelas ord 1869, Porter Bliss (bok om Chaco, fängslad av López, översättare vid utrikesdepartementet), Murder Bay, Colegio Nacional 1877 och universitetet 1889.

**Påhittat:** att Rojas var med, att Bliss bodde i Washington just då, mötet i Murder Bay, alla repliker (även García), språngmarschen och att kistorna hamnade på skolan. García ritas och skrivs som en skicklig motståndare, ingen skurk.

## Filerna (`js/falttag/`)

| Fil | Innehåll |
|---|---|
| `ft_regler.js` | Reglerna. Ren logik utan skärm, går att köra i Node |
| `ft_ai.js` | Datorns motståndare |
| `ft_scen.js` | Slagen (`FT.SCEN`) och fälttågsträdet (`FT.KAMPANJ`) |
| `ft_karta.js` | Målar slagfältet |
| `ft_enheter.js` | Ritar förbanden och flaggorna |
| `ft_ljud.js` | Ljud, syntetiserat (inga ljudfiler) |
| `../ljudbas.js` | Ljudverkstaden: räknar fram regn, bäck, hav, eld, syrsor, krita, skott och kanoner, och är den gemensamma utgången för spelets ljud |
| `ft_ui.js` | Skärmarna, kameran, pekstyrningen, animationerna |
| `ft_drabbning.js`, `ft_narbild.js`, `ft_narbild_ui.js` | Närbilden: sammanstötningen skede för skede när spelaren anfaller, och samordnat anfall. Se [NARBILDEN.md](NARBILDEN.md) |
| `ft_kolonn.js`, `ft_kolonn_ui.js` | Slag i kolonnskala: förband som består av delar, anfallsplanen, minislaget, gravar, förtruppens rapport och träningen efter slaget. Se [KOLONNERNA.md](KOLONNERNA.md) |
| `ft_marsch.js`, `ft_marsch_ui.js` | Logistikmarschen och lägret |
| `ft_tork.js`, `ft_tork_ui.js` | Verkstaden för torkställningar |
| `ft_jakt.js` | Kajmanjakten |
| `ft_maskin.js`, `ft_maskin_ui.js` | Riachuelo del 1: maskinrummet på Yberá |
| `ft_resa.js`, `ft_resa_ui.js` | Riachuelo del 2: resan nerför floden |
| `ft_sjoslag.js`, `ft_sjoslag_kanon.js`, `ft_sjoslag_ai.js`, `ft_sjoslag_ui.js` | Riachuelo del 3: sjöslaget, stunden vid kanonen och AI-amiralen |
| `ft_sjoslag_fler.js` | Flodslaget vid Goya och Andra Riachuelo |
| `ft_tork.js`, `ft_tork_rit.js`, `ft_tork_ord.js`, `ft_tork_ui.js` | Verkstaden: torkställningen |
| `ft_tal_data.js`, `ft_tal.js` | Allt tal: manuset och uppspelningen av ljudfilerna i `ljud/tal/` |
| `ft_krig.js`, `ft_krig_ui.js` | Kriget: trädet som knyter ihop allt, och krigsskärmen |

## Reglerna

- Sexkantsrutor. Varje förband har styrka 1–10, ammunition, erfarenhet (guldprickar) och skans (hur nedgrävt det är).
- Ett drag och ett anfall per tur, i valfri ordning. Artilleri får flytta eller skjuta, inte båda. Raketer får göra båda.
- **Zon:** den som går in bredvid en fiende måste stanna.
- **Dimma:** man ser bara så långt förbanden ser. Förband i tät skog syns först på en rutas håll och kan ligga i bakhåll.
- **Strid:** varje styrkepoäng skjuter. Anfallsvärde mot försvarsvärde avgör chansen att träffa. Initiativet avgör vem som skjuter först, och den som förlorar folk först skjuter tillbaka med färre.
- **Distanseld** (kanoner, raketer, fartyg) får ingen svarseld. Den dödar få nedgrävda men trycker ner dem resten av turen. Nedtryckta skjuter inte tillbaka. Därför: skjut först, storma sedan.
- **Understödseld:** ett batteri intill en vän som anfalls skjuter på anfallaren först.
- **Närbild:** när spelaren anfaller en fiende i rutan intill med infanteri eller kavalleri spelas striden skede för skede (150, 60 och 20 steg), och förband intill kan gå med i ett samordnat anfall. Talen kommer ur samma regler. Ett prov än så länge: slås på i slagets meny. Se [NARBILDEN.md](NARBILDEN.md).
- **Skans:** växer en nivå per tur man står still, och rivs ner en nivå av varje anfall.
- **Omfattning:** fler egna förband runt samma fiende ger anfallsbonus.
- **Reträtt:** den som blir helt nedtryckt eller förlorar tungt viker en ruta. Finns ingen väg ut ger förbandet sig. Paraguayaner ger sig inte, de står kvar och tar en extra förlust.
- **Terräng:** träsk och vad tar hela draget och ger sämre strid. Skyttegrav och skans ger starkt skydd. Kavalleri får bonus mot oskyddat fotfolk på öppet fält och avdrag mot skyttegrav, skog och träsk.
- **Underhåll:** "Fyll på" ger ammunition, "Förstärk" köper styrka för prestige. Prestige får man för erövrade mål och utslagna fiender. I slaget i kolonner är förstärkningen snålare: högst två steg per tur och aldrig över sju av tio (se [KOLONNERNA.md](KOLONNERNA.md)).
- **Segergrader:** lysande seger, seger, taktisk seger, nederlag. Vad som krävs står i varje slags uppdrag.
- **Kärnförband:** Batallón 40 och Acá Carayá tar med sig sin erfarenhet till nästa slag.
- **Svårighet:** lätt (fienden börjar svagare, du får mer prestige), normal, svår (fienden börjar med erfarenhet).

### Skillnaden mellan sidorna

Paraguays infanteri har flintlås (sämre i regn) men är starkast i närstrid och ger sig aldrig. De allierade har räfflade gevär, bättre initiativ och framför allt bättre artilleri: de räfflade batterierna når tre rutor. Pansarskeppen tål allt utom de tunga batterierna.

## Så läggs ett nytt slag till

Allt står i `ft_scen.js`. Ett slag är ett objekt i `FT.SCEN` med karta (en textrad per rutrad, en bokstav per ruta), vägar, mål, förband, förstärkningar, AI-hållning och segervillkor. Terrängbokstäverna står överst i `ft_regler.js`. Lägg sedan slagets id i `FT.KAMPANJ` så syns det i trädet.

Förbandsnummer och uppställningar är ungefärliga. Kartorna följer geografin i stora drag, inte meter för meter.

## Balanstest

Reglerna och AI:n kör utan skärm, så hundratals slag kan provspelas på några sekunder med datorn på båda sidor. Senaste körningen (40 slag var, normal nivå, en enkel dator som spelar Paraguay):

| Slag | Lysande | Seger | Taktisk | Nederlag |
|---|---|---|---|---|
| Estero Bellaco | 5 | 15 | 12 | 8 |
| Första Tuyutí | 0 | 4 | 9 | 27 |
| Curupayty | 0 | 31 | 9 | 0 |
| Driv dem i floden | 1 | 12 | 24 | 3 |

Datorn spelar Paraguay sämre än en människa, så siffrorna är en nedre gräns. Tuyutí är avsiktligt svårt.

## Inte gjort än

- Resten av slagen, momenten och uppdragen i trädet. De är skisser, och frågorna om hur de ska se ut står numrerade i [KRIGETS_TRAD.md](KRIGETS_TRAD.md).
- Köp av nya förband mellan slagen.
- Sparat pågående slag (stänger man sidan börjar slaget om).
- Storkartans resurser (guld, manskap, vapen) påverkar inte slagen. Bara forskning och fördrag räknas, som sparade poäng.
