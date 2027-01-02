# Lägekartan och berättaren

Krigsskärmen (`falttag.html`) öppnar sedan januari 2027 med en karta i stället för en sida med text och knappar.

## Vad spelaren ser

1. **Kartan först.** Hela krigsskådeplatsen syns ett ögonblick, med fanor där trupperna stod. Sedan glider kartan in mot platsen där nästa uppdrag utspelar sig, och en gul ring märker ut den.
2. **Uppdraget som ruta.** Efter ett par sekunder kommer det som ska göras härnäst upp som en ruta: nederst på en stående telefon, till höger på en liggande telefon och på dator. Pilen uppe i rutans hörn fäller ner den, så att hela kartan syns.
3. **Raden under rubriken** säger vilket läge kartan visar. Trycker man på en fana står det där vem det är och vad styrkan gör.
4. **Hela kartan / Till uppdraget** byter mellan översikten och platsen för uppdraget. Kartan går att dra med fingret och nypa större och mindre.
5. **Högkvarteret** har allt som förut låg under Nu-kortet: akterna, det sparade, brevet, vägen hit, fritt spel, krigets träd och Mer.
6. **Berättaren.** När ett uppdrag är över berättar rutan först vad som hände, och sedan hur det gick i verkligheten. Kartan står kvar på platsen. Efter Vidare glider rutan undan, kartan flyttar fram trupperna till nästa läge, och nästa uppdrag kommer upp.

Kartan visar läget **som det var i verkligheten**, också på grenarna som aldrig hände. Den är en lägesbild och ingen spelplan: ingenting på kartan påverkar kriget.

## Så är kartan byggd (`js/falttag/ft_lagekarta.js`)

Allt målas i kod. Det finns inga bildfiler.

- **Geografin** står överst i filen, i grader: kuster, floder, sjöar, höjder, träsk, växtlighet, namn på länder och landskap, och 66 orter. Floderna är grovt ritade och duger för översikt, inte för navigation.
- **Lägesbilderna** (`L.FAS`) är 21 stycken, från april 1864 till mars 1870. Varje lägesbild har en tid, en rad text och sina styrkor: sida (`py`, `br`, `ar`, `uy`), slag av märke (`A` armé, `F` flotta, `B` befästning, `H` huvudstad eller regering), plats, ett kort namn och en mening. Pilar (`pilar`) visar anmarscher, och `verk` ritar skyttegravar. Samma `id` i två lägesbilder gör att märket flyttar sig på kartan när tiden går.
- **Vyerna** (`L.VY`) säger för varje nod i krigets träd vilken lägesbild som gäller, vart kartan tittar, hur många kilometer som ryms tvärs över bilden, och vilken ort som märks ut.
- **Nycklarna** börjar på `f_` (lägesbilder) och `o_` (orter). De är inga ord och får aldrig översättas. Provet faller om de har ändrats i `es/` eller `en/`.

Lägga till eller ändra:

- En ny nod i trädet behöver en rad i `L.VY`. Annars faller `test/lagekarta_test.js`.
- En styrka flyttas genom att ändra dess grader. Kolla platsen med `falttag.html?moment=karta&m=<nod>`.
- Ny text ska in i `sprak/es.json` och `sprak/en.json` (se [SPRAK.md](SPRAK.md)).

## Berättaren

Texterna står i röstmanuset `js/falttag/ft_tal_data.js`, som rader med id som börjar på `ber_`:

| Id | Läses |
|---|---|
| `ber_<nod>_seger` | efter en seger av vilket slag som helst |
| `ber_<nod>_nederlag` | efter ett nederlag |
| `ber_<nod>_alla` | när noden inte har något betyg (en scen eller ett samtal) |
| `ber_<nod>_hist` | under rubriken "Så gick det i verkligheten" (på en vad om-gren: "I verkligheten") |

En nod utan sådana rader får ingen berättare, och kriget går vidare som förut. Slagen som har ett eget efterord på resultatskärmen (Estero Bellaco, Tuyutí, Curupayty, Driv dem i floden, Ytororó, Fällan vid Villeta, Avay, Lomas Valentinas, Piribebuy) har bara `_hist`, så att samma sak inte sägs två gånger.

**Rösten.** Berättaren är samma röst som i prologen: en saga vid elden, varm, långsam och lite vemodig. Verklighetsraden har en egen regi: lugn och saklig, som i en dokumentär. Ingen hjälte och ingen skurk, och López förhärligas inte.

**Det som är skrivet (46 rader, 19 noder):** hela första akten (prologen, resan till Chile, Fort Coimbra, Cuiabá, Paysandú, Corrientes, Riachuelo, Goya, Yatay, Uruguaiana, Porto Alegre, Concordia, Montevideo) och början av andra akten (Paso de la Patria, Estero Bellaco, Tuyutí, Driv dem i floden, samtalet med Mitre, Curupayty).

**Det som återstår:** resten av andra akten och akt III till V, ungefär 30 noder. Förslaget är att först lyssna på första akten med röst, bestämma om tonen är rätt, och sedan skriva resten i samma ton.

### Att spela in rösten

Jag (Claude) har inte rört `tts/` eller `ljud/`. Raderna ligger i manuset, så exporten tar med dem av sig själv, och varje rad bär sin känsla själv (`kansla`), eftersom exporten stannar på en rad utan känsla.

1. Den spanska texten till de 46 raderna ligger i [berattaren_spanska.json](berattaren_spanska.json), i samma form som filerna i `tts/spanska/`. Lägg den där som `del15.json`. Utan den läses raderna på svenska.
2. Kör exporten och inspelningen som vanligt ("Röster med Gemini TTS"). Raderna är märkta som utkast.
3. Bygg om röstindexen med `node verktyg/oversatt.js`.

När filerna finns spelas berättaren upp av sig själv när rutan kommer fram, och knappen Läs upp syns. Tills dess visas bara texten.

## Adresser för den som arbetar med kartan

- `falttag.html?moment=karta&m=tuyuti` visar kartan och rutan för en nod utan att man spelar sig dit. Ingenting sparas.
- `falttag.html?moment=karta&m=coimbra&g=seger` visar berättaren efter noden (`g=seger`, `g=nederlag` eller `g=alla`).
- `?test=1` och den som har bett om mindre rörelse får en stilla karta: ingen glidning, inga pulserande ringar, och rutan står framme från början. I `?test=1` hoppas berättaren över.

## Kända brister

- Floderna och höjderna är ritade för hand efter ungefärliga grader. På nära håll (Humaitá, Tuyutí) stämmer de i stora drag, inte i detalj.
- På en stående telefon täcker en lång ruta (ett vägval eller fyra utfall) mer än halva skärmen. Fäll ner rutan för att se kartan.
- Kartan visar det historiska läget utom på tre punkter, som följer spelaren (`M.andrat`): vilka som styr i Montevideo, flottan efter en seger vid Riachuelo, och ett taget pansarskepp. Allt annat står kvar som det gjorde i verkligheten.
- Styrkornas antal är ungefärliga och tagna ur den vanliga litteraturen om kriget. De är inte granskade av någon historiker.
