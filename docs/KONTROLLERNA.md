# Kontrollerna

Styrningen är en och samma i hela spelet. Den ligger i `js/styr.js` (`window.STYR`), och momenten frågar den i stället för att hitta på egna tangenter. Tangentbordet och musen bygger på ägarens önskemål: pil upp ska betyda uppåt, och fingrarna ska inte behöva dansa.

## Reglerna

1. **Pilarna är riktningar.** W, A, S och D gör exakt samma sak men nämns aldrig i någon text. Undantag: i närstriden är A slag, S spark, D grepp, Q blockera och X avslut, som förut. De nämns inte heller.
2. **Vänster musknapp gör det** (skjuter, hugger, väljer). **Höger gör det andra** (siktar noga, dyker, avmarkerar). Hjulet byter vapen eller zoomar.
3. **Mellanslag är samma sak som vänster knapp.** Undantag: i floden dyker mellanslag. Med inställningen Pekplatta är mellanslag höger knapp.
4. **Enter trycker på den markerade eller gröna knappen** och gör inget annat. Den avslutar aldrig en tur.
5. **Escape pausar.** Aldrig mer än så. I pausen finns Fortsätt, Kontroller och Lämna, och raderna som gäller just det momentet.
6. **Siffrorna väljer svar** i samtal och val. Mellanslag väljer aldrig när det finns flera svar.
7. **Det som inte går att ångra hålls in** i 0,6 sekunder (`data-tungt`). Från tangentbordet trycker man två gånger.
8. **Knappar står still.** En knapp som kommer och går ligger på en egen rad, så att tummen inte träffar fel.
9. **Ett tryck i takt träffar aldrig en ny knapp.** Byter knappen under fingret betydelse räknas inte trycket på 0,6 sekunder. Knappar som ska gå att hamra på får `data-snabb`.
10. Ingenting ligger på Ctrl, och skift är aldrig enda sättet att springa: pil upp två gånger gör samma sak.

## Vad knapparna gör

| Moment | Pilarna | Vänster knapp | Höger knapp | Hjulet |
|---|---|---|---|---|
| Djungeln, lägret, templet | går, upp två gånger springer. Musen vänder blicken | skjuter eller hugger | siktar noga | byter vapen |
| Floden | simmar, upp två gånger spurtar | kniven | dyker | |
| Källaren | går. Musen vänder blicken | kritstreck | | |
| Närstriden | går, ner blockerar, upp greppar | slag. Vacklar fienden: avslut. Full mätare: håll 0,4 s för Furia | spark | |
| Slagen | flyttar kartan | väljer, två klick anfaller. N nästa förband, Z ångrar | avmarkerar | zoomar |
| Sjöslaget | rodret och farten | babords bredsida | styrbords bredsida | zoomar |
| Kanonen | siktet, som också följer musen | eld | lugnar siktet, högst 3,5 s i taget | |
| Resan nerför floden | vänster och höger byter fartyg, upp och ner ändrar farten | drar i ringen | hela kröken | zoomar |
| Passagen vid Humaitá | siktet, som också följer musen | skjuter | lysraket | |
| Kanoterna | styr | paddlar, spänner bågen, smyger | sänker bågen | |
| Kajmanjakten | facklan, som också följer musen | kastar, släpper, håller emot | fisgar | |
| Urquizas läger | smyger | går dit | stannar | |
| Duellen | upp hög parad, ner låg, åt sidan viker undan | väljer | | |
| Maskinrummet | vänster och höger byter del, upp och ner väljer åtgärd | väljer | hela maskinen | |
| Lägret | mellan knapparna | ställer ut, drar | tar bort | |
| Verkstaden | mellan knapparna. Siffrorna väljer delar, Z ångrar | drar i ringarna på marken och i stången | ångrar | vrider bilden |
| Krutförrådet | vänster och höger ställer klockan | väljer | | |
| Lägekartan | flyttar kartan | väljer | avmarkerar | zoomar |
| Samtal, val, paneler | till närmaste knapp | väljer | | |

## Telefonen

- Ett finger får glida 16 punkter och ändå räknas som ett tryck (24 i skakigt läge). Musen får glida 5.
- I 3D är ett tryck på Skjut ett skott. Håller man kvar och drar siktar man, och skotten går när någon är inom sex grader från siktet. Vänd snurrar ett halvt varv. Ett snabbt svep vänder mer än ett långsamt.
- I resan visar en lupp var ringen hamnar, och fingret rör sig lite längre än ringen.

## Handkontrollen

`js/styr_kontroll.js` hämtas först när en kontroll kopplas in. Den översätter kontrollen till pilar, mellanslag och musknappar, så att momenten inte behöver känna till den.

| På kontrollen | Betyder |
|---|---|
| Vänster spak, styrkorset | pilarna. I 3D går spaken steglöst |
| A, höger avtryckare | vänster musknapp. I menyer den markerade knappen |
| B, vänster avtryckare | höger musknapp. I menyer tillbaka |
| X, Y | ladda om, byt vapen eller nästa förband. I närstriden spark och grepp |
| LB, RB | babord och styrbord. I närstriden blockera |
| Höger spak | blicken i 3D, annars en pekare som A klickar med |
| Start | paus |

## Inställningarna

Sidan Kontroller nås från varje paus och gäller hela spelet: hur fort blicken vänder sig, hur fort siktet rör sig, skakigt läge, vänsterhänt, omvänd blick, pekplatta och vibration. De sparas i `localStorage` under `paraguay_styrning`.

## När ett nytt moment byggs

- I momentskalet (`FT.Mo.scen`): `ner`, `dra` och `upp` är fingret och vänster knapp, `hoger` är höger knapp, `tangent` får pilarna som `ArrowLeft` och så vidare. `sikte: true` ger ett hårkors som följer musen och pilarna. `pilar: true` betyder att momentet själv tar hand om pilarna.
- En hjälppunkt som skiljer sig mellan telefon och dator skrivs `{ finger: '…', mus: '…' }`.
- En egen skärm anmäls med `STYR.skarm(id, { titel, rader, aktiv, stanna, fortsatt, lamna })`. Då fungerar Escape.
- En panel med knappar får attributet `data-pilar`. Då går pilarna mellan knapparna.
- En svarslista får klassen `styr-lista` och `STYR.valj(ev, listan)`.

Provet `test/styr_test.js` vaktar reglerna. De äldre sidorna `slag.html`, `storkarta.html` och `elituppdrag.html` har kvar sin gamla styrning.
