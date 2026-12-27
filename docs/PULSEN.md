# Pulsen: spelet som känner spelaren på pulsen

Det finns tre vägar till seger i spelet: med **Svärdet** (slag och vapen), vid **Bordet** (diplomati och handel) eller genom **Folket** (folkets stöd, sjukvård, bröd och till slut demokrati). Spelet frågar aldrig spelaren vilken väg hen vill gå, eftersom alla skulle svara "förhandla". I stället följer en liten motor i det tysta vad spelaren väljer när hen inte måste, och låter människor knacka på från den väg den tror mest på.

Motorn behöver ingen AI-modell. Den är ungefär 250 rader och delas av alla sidor.

## Filerna

| Fil | Vad den gör |
|---|---|
| `js/pulsen.js` | Motorn: tre mätare, avtagande minne, vem som ska knacka på, kön av utfall, doktriner och avslöjandet. Ren logik utan DOM. |
| `js/pulsen_besok.js` | Besökarna: fem per väg, med repliker, knappar och utfall. |
| `js/pulsen_ui.js` | Rutorna: "Någon vill tala med dig", det förseglade brevet och avslöjandet. Kopplar också sidornas funktioner till signaler. |
| `test/pulsen_test.js` | Provspelare. Kör `node test/pulsen_test.js`. |

Allt sparas i `localStorage` under `paraguay_pulsen_v1`.

## Så tänker motorn

1. **Signaler.** När spelaren gör ett frivilligt val skickar sidan en signal, till exempel `Pulsen.signal('invasion')`. Varje signal lägger vikt på en eller flera mätare. Ett val räknas bara om spelläget faktiskt ändrades, så att klicka på en knapp utan att ha råd räknas inte.
2. **Steg.** En ny månad på storkartan eller ett avslutat slag i fälttåget är ett steg. För varje steg finns 82 % av det gamla minnet kvar, så det halveras på drygt tre steg. Därför kan motorn ändra sig när spelaren byter stil.
3. **Tro.** Motorn tror inget förrän den sett tillräckligt (samlad vikt 2,5) och ledaren ligger minst 10 procentenheter före tvåan.
4. **Besök.** Besökare kommer bara i lugna lägen: när man kommer tillbaka till kampanjkartan efter ett slag eller ett moment, och när en ny månad börjar på storkartan. Högst ett besök per tre steg, och inte förrän efter andra steget.
5. **Utforskning.** De flesta besökare kommer från den väg motorn tror mest på, men var fjärde kommer från den väg den tror minst på. Annars blir gissningen en spådom som uppfyller sig själv: den som bara erbjuds slag spelar bara slag, och motorn kan aldrig upptäcka att den hade fel.
6. **Erbjudanden, inte regler.** Pulsen ändrar vad som knackar på dörren, aldrig vad som krävs för att vinna. Ingen väg blir svårare eller stängs.

## Signalerna

| Var | Signal | Svärdet | Bordet | Folket |
|---|---|---|---|---|
| Fälttåget | slag startat / avslutat | 0,4 / 0,6 | | |
| | spela om ett slag | 1,4 | | |
| | svår nivå | 0,5 | | |
| | marschen | 0,3 | | 0,3 |
| | kajmanjakt / torkställning | | | 0,4 / 0,7 |
| | maskinrummet / resan / sjöslaget | 0,3 / 0,4 / 0,7 | | |
| Storkartan | invasion | 1,2 | | |
| | befästa / förstärka | 0,4 | | |
| Diplomatin | öppna förhandling | | 0,9 | |
| | val i förhandling / gåva / fördrag / handel | | 0,5 / 0,7 / 1,6 / 0,3 | |
| | köpa eller smuggla vapen | 0,7 | | |
| | uppvakta Urquiza / uppror | 0 / 0,4 | 0,6 / 0,3 | |
| | beväpna stammarna | 0,5 | | 0,2 |
| | var 40:e sekund vid bordet (högst 4) | | 0,25 | |
| Teknologi | krigsteknik (infanteri, artilleri, flotta, befäl, övning) | 1,0 | | |
| | fältmedicin, jordbruk | | | 1,0 |
| | industri, logistik / allianstekniker | 0,2 / 0 | 0,6 / 0,7 | |
| | bygga fabrik / jordbruk | 0,5 | | 0 / 0,6 |
| Elituppdrag | ge sig ut på uppdrag | 0,7 | | |
| Besökare | ta emot / be komma senare | +1,6 / −0,6 på besökarens väg | | |

## Besökarna och vad de ger

**Svärdet** ger doktriner som gäller i fälttågets slag, plus vapen och befästningar på storkartan:

- *Major Cañete*: **Kniptången**. Anfall mot ett förband som redan har ett av dina förband på andra sidan får +2.
- *Baqueanon Benítez*: **Nattmarschen**. Ditt infanteri rör sig ett steg längre under första turen.
- *Kapten Insfrán*: **Spaningen**. Dina förband ser ett fält längre.
- *Gjutmästaren Ortiz* smälter kyrkklockor till kanoner: +25 moderna vapen.
- *Ingenjör Hale*: befästningarna i Asunción och Humaitá +1.

**Bordet** förbättrar relationerna på storkartan och i diplomatin: Peru (sändebudet från Lima), Bolivia (Doña Carmen, också +40 varor), Ecuador (Fader Andrade), Chile (kuriren, efter Lima) och till sist en inbjudan till **kongressen i Lima** (efter två andra), som lägger grunden till den diplomatiska segern.

**Folket** ger folkets stöd: +8 prestige per besökare i fälttågets slag (högst +40), och mat på storkartan. Studenten med flygbladen leder till tryckaren, och tryckaren till **löjtnanten som tvivlar**, som lägger grunden till demokratins väg.

Utfall som gäller storkartan läggs i en kö och förs över nästa gång en sida med `state.js` öppnas, med en rad i krigsdagboken.

## Balans med doktrinerna

Samma provspel som i [FALTTAGET.md](FALTTAGET.md#balanstest) (40 slag var, normal nivå, en enkel dator som spelar Paraguay):

| Slag | Utan doktriner (lysande/seger/taktisk/nederlag) | Med alla tre |
|---|---|---|
| Estero Bellaco | 5 / 15 / 12 / 8 | 16 / 15 / 8 / 1 |
| Första Tuyutí | 0 / 4 / 9 / 27 | 0 / 15 / 9 / 16 |
| Curupayty | 0 / 31 / 9 / 0 | 0 / 32 / 8 / 0 |
| Driv dem i floden | 1 / 12 / 24 / 3 | 9 / 15 / 15 / 1 |

Att ha tagit emot alla tre officerarna gör slagen märkbart lättare, och det är meningen: generalen får generalens verktyg. Nattmarschen gällde först alla förband på land, men gav då 21 lysande segrar av 40 i Driv dem i floden, så den gäller nu bara infanteriet.

## Provspelarna

`node test/pulsen_test.js` låter fem sorters spelare spela 24 steg, 300 gånger var:

- **Generalen**, **Diplomaten** och **Folkets vän** ska kännas igen från steg 6 (alla tre: 100 %).
- Mellan hälften och fyra femtedelar av besöken ska komma från deras egen väg (58–65 %), och ungefär var fjärde från den väg motorn tror minst på (26–31 %). Alla tre vägarna ska få besök, och det ska bli 4–9 besök per spel (6,7).
- **Kameleonten** är diplomat i 12 steg och sedan general. Bytet ska upptäckas (100 %), med median fyra steg och 90 % inom fem.
- **Blandaren** gör lite av allt och får inte låsas fast i en roll (3 % låsta).

## Det förseglade brevet

På fälttågets kampanjkarta ligger ett förseglat brev: *Öppnas när kriget är slut.* I det står vad spelet trodde om spelaren och när det ändrade sig, till exempel: "Det trodde vi fram till Curupayty. Sedan började du bygga kanoner och rita kniptänger i sanden, och vi fick tänka om." Man kan bryta sigillet i förtid, men då står det i brevet också.

När sluten byggs ska de anropa `Pulsen.slut('svard' | 'bordet' | 'folket')`. Då öppnas brevet av sig självt, och `Pulsen.slutSett()` håller reda på vilka slut spelaren har sett (för medaljerna och det dolda fjärde slutet).

## Testläge

Med `?test=1` är Pulsen avstängd så att de andra provspelen blir förutsägbara. Lägg till `&pulsen=1` för att slå på den. `Pulsen.nollstall()` i konsolen börjar om från början.
