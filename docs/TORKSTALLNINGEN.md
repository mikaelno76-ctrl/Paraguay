# Torkställningen

Verkstaden där man bygger en tvättställning av grenar, rep och bambu, hänger upp blöt tvätt och ser om den står. Den finns på tre ställen: övningen på stranden i Valparaíso (`?moment=chile&minne=tork`), verkstaden (`?moment=verkstad`) och lägret under marschen, där den bästa ritningen torkar kläderna och håller febern nere.

Ägaren bad om tre saker den 1 januari 2027: den får gärna vara svår, men när den rasar ska man känna "nu har jag lärt mig det här" och vilja försöka igen, och den ska stå i tre dimensioner. I två dimensioner faller varje ställning i djupled i verkligheten. Tre personer har granskat och provat: en byggingenjör, en professor i didaktik och en nybörjare som aldrig hade byggt något.

## Reglerna som styr allt

1. **Försök först, förklaring sedan.** Spelet säger vad ställningen ska klara, aldrig hur den ska byggas.
2. **En orsak i taget.** När den ger sig stannar bilden i ögonblicket, det stället får en ring, och raset visas en gång till, sakta, från den sida där det syns. Under står en enda rad: "Gav sig först".
3. **En replik, högst en.** Gómez är rak och torr, Bloom är stor och bygger hellre än han tänker. De säger vad som hände, aldrig lösningen, och talar om ställningen, aldrig om spelaren.
4. **Snabbt tillbaka.** "Bygg vidare" spelar raset baklänges. Allt står där man ställde det, och det svaga stället blinkar.
5. **Inget betyg på ett ras.** Inga kryss, inga räknade försök. Slumpen finns inte: samma bygge ger alltid samma svar.
6. **Fingret flyttar bara saker som ligger på marken**, och stångens höjd. Då är djupet aldrig oklart.

## Ett försök, steg för steg

Man ställer ut stöd, lägger på stången och kan **ta i den** (en hand som trycker, innan något hängs upp). En gång på varje plats, men aldrig vid det allra första provet, frågar spelet: håller den, eller var ger den sig först? Efter det går det att peka medan vinden blåser. Bloom håller i medan tvätten hängs på, och släpper. Två vindbyar kommer, en från varje håll. Har samma sak gett sig två gånger får man **låta Bloom hålla i stången**: pilarna visar åt vilket håll han får ta i, och sedan gäller det att låta en gren göra hans jobb. En ny orsak visas sakta av sig själv, en gammal när man ber om det. När den står kvar får man veta vilken vind den tål, hur många plagg som är torra och hur lång tid den tar att bygga, och kan blåsa tills den ger sig. Talet avrundas nedåt: den tål alltid det som står på skärmen, och ger sig en halv sekundmeter senare.

## Platserna

Ritningen som höll följer med som första försök på nästa plats, och räcker inte. Det som är annorlunda på platsen är det man lär sig.

| Plats | Mark och vind | Det nya | Faller oftast för att |
|---|---|---|---|
| Stranden | sand, 6 m/s, 4 plagg | djupled | fötterna står på en linje, eller hörnen viker sig |
| Cerro León | gräs, 9 m/s, 6 ponchos på 5 kg | mitten | den klena grenen knäcks där det är längst till stöden |
| Kaserngården | stengolv, 10 m/s, 6 plagg | basen | inget går att gräva ner, och smala bockar välter |
| Leran | 8 m/s, 6 plagg | marken | foten sjunker eller glider. Gropar fylls med vatten |
| Pampan | 14 m/s från två håll, 7 plagg | repet | ett rep drar men skjuter aldrig |

Högst sju tillbehör ligger framme på varje plats (`till` i `T3.PLATS`). När alla fem är klarade är allt fritt, och då står spelarens ritning i tre kopior bakom den egna.

**Ingen genväg.** Lägsta höjden är 1,3 meter: med 1,0 klarade samma låga bock alla fem platserna utan ändring. Det billigaste bygget utan rep som klarar allt tar nu 25 minuter, mot 17 till 20 för ett som passar platsen. I lägret tas allt över 20 minuter från sömnen (`ft_marsch.js`).

`test/tork_test.js` vaktar att nybörjarfelen faller av rätt orsak, att varje plats går att klara på minst tre sätt, att förra platsens ritning inte räcker, och att sambanden stämmer (bredare bas, lägre stång och djupare grop tål mer).

## Fysiken (`ft_tork.js`)

Massor och fjädrar i tre dimensioner, 1 200 steg i sekunden, meter, kilo och newton. Hela förloppet räknas i förväg på ungefär 30 millisekunder (`T3.film`), så att det går att visa i vanlig fart, sakta och baklänges. Det räknas två sekunder längre än det som visas, så att det som är på väg att falla hinner falla. `T3.orsak` ger koden för det som gav sig först, och `ft_tork_ord.js` har orden.

Det den inte räknar: stängernas svikt påverkar inte rörelsen (nedböjningen ritas men bär inte), delar som faller krockar inte med varandra, och vinden tar bara i tvätten.

**Talen.** Färskt virke: 40 MPa i böjning (Wood Handbook anger drygt 30 och uppåt för färskt, kvistfritt virke). Tacuara: 65 MPa (Ordóñez och Bárcenas mätte 60–100 för färsk guadua, samma släkte). Rep av caraguatá, 5 mm och handslaget: 0,7 kN med knut (fabriksgjort sisalrep brister vid 1,3 kN). Jorden runt en stolpe räknas enligt Broms. Blöt skjorta och byxor: 2,5 kg, poncho: 5 kg. **Uppskattat:** surrningens vridstyrka (12 Nm), jordarnas hållfasthet, friktionen, tvättens vindmotstånd och alla byggtider.

## Sparat

`falttag_ritning_tork` är ritningen som lägret använder: `{ D, q, tid, plagg, tal }`. q är 0–1 och räknas ur vinden den tål och hur mycket som får plats (`T3.kvalitet`). En ritning från den gamla verkstaden (utan `D.v`) gäller fortfarande i lägret men går inte att öppna på ritbordet. `falttag_tork_platser` är det bästa bygget på varje plats.

## Vad de tre kom fram till

- **Nybörjaren** gav 4 av 10 för den gamla och 8 av 10 för den här. Hon klarade alla fem platserna på 14 försök och kunde efteråt med egna ord säga varför en tavla behöver ett ben bakom sig, varför ett rep bara drar och varför en gren går av på mitten.
- **Professorn i didaktik** gav 3 och sedan 7. Det som höll nere betyget är ändrat: ringen satt på fel ställe, en grop bar henne genom leran, reprisen kom efter plats i stället för efter orsak, och det var för många knappar.
- **Ingenjören** räknade om 22 byggen på fem platser i sin egen modell, och 106 av 110 tålde samma vind. Hon hittade genvägen med den låga bocken, att Bloom pekade åt fel håll när stången gick i sidled, och att tvätten inte följde stångens böjning.

Inte prövat: på en riktig telefon, med ljudet på, och hur dragen känns i tummen.
