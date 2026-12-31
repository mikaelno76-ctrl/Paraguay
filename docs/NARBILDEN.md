# Närbilden: sammanstötningen i slagen

När spelaren anfaller en fiende i rutan intill med infanteri eller kavalleri visas striden i närbild i stället för som ett enda tärningsslag på kartan. Leden går fram, spelaren bestämmer vad de ska göra på vägen, och bilden visar hur det gick till 1864–1870.

**Närbilden är ett prov och är avstängd från början.** Den slås på i slagets meny (**Närbild vid anfall: på/av**), och valet sparas i webbläsaren. Adressen `falttag.html?slag=tuyuti&narbild=1` öppnar ett slag med närbilden påslagen (`narbild=0` slår av den igen). Är den av räknas anfallen som förut. Att göra den till förval är en rad: `narbild: false` överst i `js/falttag/ft_ui.js`.

Slaget i kolonner (`falttag.html?slag=tuyuti_k`) bygger vidare på närbilden: där är den alltid på, och varje anfall är ett minislag med reserver, grav och förföljelse. Se [KOLONNERNA.md](KOLONNERNA.md).

Prova utan att spela ett slag: `falttag.html?moment=narbild` (provbänken). Där väljer man anfallare, försvarare, terräng, väder och understöd.

## Skedena

| Avstånd | Infanteriet väljer | Kavalleriet väljer |
|---|---|---|
| 300 steg | Understödet skjuter först. Sedan går leden fram i takt. | Rakt på i trav, eller runt flanken |
| 150 steg | Ge eld härifrån · gå vidare med elden sparad · bajonettanfall i språng · dra sig tillbaka | |
| 60 steg | Salva och sedan bajonett · hålla elden till tjugo steg · bajonett utan ett skott · dra sig tillbaka | Fälla lansarna till chock, eller helt om |
| 20 steg | Sista salvan. Sedan viker någon, eller så möts leden. | |

På varje knapp står vad som är att vänta: egna förluster, fiendens förluster och hur troligt det är att de viker. Talen räknas fram genom att spela resten av striden trettiosex gånger i tysthet, med en försiktig överste vid rodret.

Den som inte vill vänta håller fingret på bilden (fyra gånger farten) eller trycker **Fortare**. **Hoppa över** låter samma försiktiga överste föra resten av striden och visar bara slutet.

- **Stridsmoralen** (0–100) är det nya. Förluster, språngmarsch, flankanfall och eld på nära håll tär på den. Den som har minst kvar när leden möts ger vika.
- **Leden lyder inte alltid.** Att gå vidare utan att skjuta kräver stridsmoral. Annars stannar leden av sig själva och börjar skjuta. Chansen står på knappen.
- **Fyrkant.** Fotfolk på öppet fält som hinner bildar fyrkant när rytteriet kommer. Då kommer hästarna inte åt dem, men fyrkanten är ett stort mål för gevär och kanoner.
- **Runt flanken.** Rytteriet kan rida i en båge. Hinner försvararen vända fronten är hästarna andfådda och flanken borta.
- **Bajonett utan ett skott** sparar ammunitionen.
- **Instängd.** Den som viker drar sig en ruta bakåt, som i de vanliga reglerna. Finns ingen ruta att dra sig till ger förbandet sig. Det syns i bilden.

## Samordnat anfall

När anfallet siktas in på kartan visas raden **Samordna anfallet** med de egna förband som kan gå med. Tryck på dem som ska vara med, och sedan på ANFALL.

- **Batterier och raketer inom skotthåll** förbereder med eld (»eld först»). Hur många som helst.
- **Ett infanteriförband intill fienden** går med som andra våg. Det skjuter med och går på med bajonett.
- **Ett kavalleriförband intill fienden** går mot flanken. Mot fyrkant, skans, skog och träsk kommer det inte åt.

Alla som går med har gjort sitt anfall för turen. Fiendens batteri intill försvararen skjuter på anfallaren som förut.

## Vad bilden visar, och var det kommer ifrån

- **Gevären.** När kriget började hade de flesta arméer i Sydamerika slätborrade musköter med flintlås eller slaglås. När det slutade hade de flesta räfflade gevär av Minié-typ. ([Osprey: The Paraguayan War 1864–1870](https://www.ospreypublishing.com/us/osprey-blog/2019/the-paraguayan-war-1864-1870/)) I bilden laddas alla gevär från mynningen med laddstock. Flintlåsen klickar i regn.
- **Paraguays vapen.** Infanteriet hade flintlåsgevär, tre bataljoner hade slaglåsgevär (Witton), och alla hade bajonett och ibland machete. Kavalleriet hade sabel, lans och flintlåskarbin. ([ABC Color: Las armas de los soldados paraguayos en la guerra](https://www.abc.com.py/edicion-impresa/artes-espectaculos/las-armas-de-los-soldados-paraguayos-en-la-guerra-622123.html)) I bilden rider lansiärerna med lansen rakt upp och fäller den i de sista sprången. Officeren och bakre ledet har sabel.
- **Kanonerna.** Före 1800 avfyrades alla kanoner med lunta på en luntstake. Friktionständröret kom senare: ett kopparrör i fänghålet, och ett ryck i snöret drar en räfflad tråd genom tändsatsen, som när man stryker en tändsticka. ([National Park Service: Artillery Through the Ages](https://www.nps.gov/parkhistory/online_books/source/is3/is3b1.htm), [Wikipedia: Friction primer](https://en.wikipedia.org/wiki/Friction_primer)) I bilden torkar en man ur loppet och sätter an laddningen, en annan avfyrar, pjäsen rekylerar och röken ligger kvar.
- **Kartesch och fyrkant vid Tuyutí.** Mallet lät gräva en dold grav framför sina kanoner. Paraguays ryttare kom inte närmare än femtio meter, och kartescherna mejade ner dem. ([Asunción Times om Tuyutí](https://asunciontimes.com/?p=33314), [Wikipedia: Battle of Tuyutí](https://en.wikipedia.org/wiki/Battle_of_Tuyut%C3%AD)) Argentinas infanteri bildade fyrkant och slog tillbaka rytteriet med stora förluster. ([War History: War of the Triple Alliance](https://warhistory.org/2019/01/01/war-of-the-triple-alliance-1864-1870/))
- **Raketerna.** Paraguay använde Congreveraketer, och anfallskolonnerna vid Tuyutí hade raketställ med sig. ([Wikipedia: Congreve rocket](https://en.wikipedia.org/wiki/Congreve_rocket), [Wikipedia: Order of battle at Tuyutí](https://en.wikipedia.org/wiki/Order_of_battle_at_Tuyut%C3%AD))

### Antaganden, alltså sådant som ingen källa har bekräftat

- **Vem som avfyrade hur.** I bilden har Paraguays kanoner luntstake och de allierades friktionständrör med snöre. Det är en gissning utifrån att Paraguays pjäser var äldre. Ingen källa säger hur varje armé gjorde.
- **Avstånden** (300, 150, 60 och 20 steg) och vad varje gevär duger till på dem är satta efter vad slätborrade och räfflade gevär brukar anges klara. De är inte hämtade ur en skildring av just det här kriget.
- **»På öppet fält korsades bajonetter sällan»** är en allmän erfarenhet från 1800-talets krig. I det här kriget var närstrid vanligare än i Europa, särskilt kring skansarna.
- **Uniformerna** är spelets vanliga färger per land (`FT.Enh.FARG`), inte regementenas verkliga.
- Figurerna är med flit fyra gånger för stora mot avstånden. Annars syns de inte.

## Hur närbilden hänger ihop med de vanliga reglerna

Talen kommer ur samma regler som förut (`FT._anfall`, `FT._forsvar`, `FT._eld`), så terräng, skans, erfarenhet, regn och doktriner väger lika. Utfallet förs in i slaget med samma funktion som ett vanligt anfall (`FT.verkstall`). Ett vanligt anfall räknas exakt som förut: trettio hela slag mellan två datorspelare gav samma resultat före och efter ändringen.

Mätt över minst 300 anfall var, med en försiktig överste som väljer (egna förluster / fiendens förluster):

| Anfall | Vanliga regler | Närbild |
|---|---|---|
| Infanteri mot infanteri, öppet fält, lätt nedgrävt | 2,5 / 3,7 | 2,9 / 3,7 |
| Infanteri mot skyttegrav | 4,6 / 1,2 | 4,0 / 1,6 |
| Kavalleri mot infanteri, öppet fält | 1,5 / 5,5 | 1,5 / 5,9 |
| Två bataljoner mot skyttegrav, en i taget | 8,6 / 3,2 | |
| Två bataljoner mot skyttegrav, tillsammans | | 5,4 / 3,9 |
| Infanteri, batteri och kavalleri på öppet fält, ett i taget | 0,0 / 7,3 | |
| Samma tre, samordnat | | 0,4 / 6,5 |

Samordning lönar sig alltså mest där det är svårast, mot en skans. På öppet fält ger den ungefär det som samma förband redan gav ett i taget. Valen spelar roll: en eldstrid på 150 steg är dålig med flintlås och bra med Minié-gevär, och att storma en skyttegrav kostar mindre än att stå och skjuta på den.

## Inte gjort

- **Fiendens anfall** visas som förut, med den snabba animationen på kartan. Närbilden finns bara när spelaren anfaller.
- **Datorn samordnar inte.** Den anfaller med ett förband i taget, med de vanliga reglerna.
- **Försvararen väljer ingenting.** Den håller elden, bildar fyrkant och går till motanfall efter fasta regler.
- **Övningen på resan till Chile** använder inte närbilden, eftersom den lär ut de vanliga dragen.
- Artilleri som anfaller, fartyg och anfall på mer än en rutas håll spelas som förut.
- Den väntade utgången på kartan (»du förlorar ungefär 2, fienden 4») räknar bara med huvudförbandet, inte med dem som går med.

## Filerna

| Fil | Innehåll |
|---|---|
| `js/falttag/ft_drabbning.js` | Reglerna för sammanstötningen. Ren logik, går att köra i Node. Talen som styr står överst: `ELD` (eldens verkan per avstånd och gevär), `DEL` (hur mycket försvararen hinner skjuta) och `K` (stridsmoralen och gränserna) |
| `js/falttag/ft_narbild.js` | Målar scenen: figurer, hästar, kanoner, rök, terräng och kamera. På liggande skärm går anfallet från vänster till höger, på stående skärm snett uppåt, så att bilden fyller höjden |
| `js/falttag/ft_narbild_ui.js` | Skärmen: korten överst, frågan, faktaraden, loggen, ljuden och provbänken |
| `js/falttag/ft_regler.js` | `FT.strid` är uppdelad i `FT.strid_sim` (räknar) och `FT.verkstall` (för in). `FT.understod` och `FT.vikruta` är utbrutna ur dem. Ingen regel är ändrad |
| `js/falttag/ft_ui.js` | Raden »Samordna anfallet», menyvalet och anropet till närbilden |
| `test/drabbning_test.js` | Proven |

Går det trögt på telefonen (under drygt trettio bilder i sekunden) målas bilden först med färre bildpunkter och sedan med enklare figurer. Det sköter skärmen själv.

Rörelsen är avstängd för den som har bett om mindre rörelse och i `?test=1`. Då visas en stillbild per fråga. I `?test=1` sparas inga val, så där behövs `narbild=1` i adressen varje gång.
