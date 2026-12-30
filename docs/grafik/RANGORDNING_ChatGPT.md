# Paraguay 1864 – preliminär grafisk rangordning (ChatGPT)

Granskad 30 december 2026. Huvudversion: `main` vid `344449a8fd88ff63321cc407c6c2128fc0560be5`.

**Status: kodgranskning, inte färdig webbläsargranskning.** Källkoden klonades och ritfilerna/momentkatalogen lästes. En lokal HTTP-server startades, men den installerade Chromium-binären saknades och molnwebbläsaren kunde inte ansluta till den lokala servern. Inga skärmbilder, verkliga rörelseförlopp eller bildfrekvenser har därför verifierats. Betygen är hypoteser grundade i hur bilden och rörelsen implementeras; de ska revideras vid första riktiga provspelningen enligt AGENTS.md. Bedömningen avser nuvarande implementering, inte spelets värde eller berättelsens kvalitet.

En annan gren, `utfylld-tutorial` (`cc06437`), är nyare tidsmässigt och har tjugo delar i Chile. Den är inte införlivad i main. Den har inte inkluderats i huvudbetygen. Om den slås ihop bör förstapersonskällaren, karaktärspresentationen, rådgivarna och vänskapsmatchen bedömas separat innan grafikpass planeras.

## Rekommenderad arbetsordning

1. **Duellen i palatset:** den mest uppenbara visuella mismatchen. Enkel kroppspolygon, cirkulärt huvud och en värjarm som växlar i huvudsak mellan fasta vinklar. Gör artikulerade fäktare med viktöverföring, naturlig guardering och parader, tydliga men oförändrade speltecken, och målat palatsgolv med diskreta reflektioner, ljus och skuggor.
2. **Ner till pampan:** hästar och ryttare byggs i huvudsak av ellipser och enkla former; ridsteget och dammet kan bli kroppsliga och trovärdiga. Gör lager av landskap, hästgång/cykler, ryttarna, vind och damm med bevarade indikatorer och tider.
3. **Den skumma typen i hamnen + Brevet till Caxias:** enkla figurer och stor berättelsemässig vikt. Förbättra de målade karaktärerna, hamn- och lägermiljön, blickriktning, kroppsspråk, lyktljus och vatten; lägg inte till nya ledtrådar.
4. **Krutförrådet i Tuyutí + Urquiza:** enkla rut- och punktkartor. Bygg mer levande nattläger i befintlig planvy, med tydliga kontakter mellan fötter, mark, tält och ljuskällor; behåll all läsbarhet i taktik-/planeringslagret.
5. **Resan till Chile:** förstaintrycket, nio återanvändbara målade platser; handritade figurer har huvudsakligen rektangulära ben/armar och cirkulära huvuden. En mer nyanserad 2D-figurgrund kan ge tydlig återbäring. Prioritera krogen, presidentens rum, tåget och Anderna. Samordna med pågående tutorialgren.
6. **Bron vid Ytororó** och **Natten i Chacoskogen:** gör natur, djup, dimma, månljus, vatten och rörelse mer övertygande utan att ändra synlighet, hitboxes eller tid.
7. **Riachuelo, Kanoterna och Passagen:** stor trailerpotential, men redan mer avancerad ritkod. Förfina befintliga fartyg, vatten, ljus, rök, kroppsrörelser och övergångar i samma perspektiv.
8. **Åskstenen och närstriden:** selektiva förbättringar, främst övergångar, ansikts-/handrörelser, miljöernas material. Floden har redan Fresnel-reflektion, spegelrendering, normaltextur och olika kvalitetsnivåer; närstriden använder redan nyckelbilder i stridens faser och IK-fotarbete. Gör inte hela dessa motorer till första arbetsuppgiften.

## Bedömningsskala

Grafik och rörelse 1–10 är preliminära och relativa till spelets avsedda uttryck. För avsiktligt stilla bilder bedöms hur väl stillheten eller den subtila rörelsen tjänar uttrycket, inte hur mycket som rör sig. Lägre siffror innebär inte att scenerna är dåliga som spelmoment.

Prioritet: P1 = störst sannolik visuell utdelning, P2 = betydande utveckling, P3 = selektiv finputs, P4 = bevara, äldre eller medvetet avgränsad. Varje faktiskt grafikpass sker i en separat gren enligt AGENTS.md.

## 1. Ramen

| Moment | Grafik | Rörelse | Prioritet | Varför | Förslag |
|---|---:|---:|---|---|---|
| Krigsskärmen | 6 | 5 | P3 | CSS och informationskort bär kampanjen utan mycket scenbild. | Harmoniera färger, kartstruktur, typografi och mjuka övergångar utan ny layout/styrning. |
| Prologen | 8 | 8 | P4 | Specialbyggd kritmotor med damm, stämplar, svamp och animerade teckningar. | Bevara den distinkta kritstilen, putsa krittryck och damm endast där det behövs. |
| Sluten (Svärdet, Bordet, Folket, mildare, historiskt) | 5 | 7 | P2 | Stationen återanvänds men sluten saknar egen bild utöver den. | Förfina befintliga stationsvarianters detaljer och kritövergångar; inga nya slut eller historiska påståenden. |
| Klassrummet (dolt) | 6 | 6 | P4 | Medvetet enkel interaktiv kritduk. | Förfina krittextur och svamprörelse utan att ändra ritverktygen. |

## 2. Resan till Chile (main, 12 delar)

| Moment | Grafik | Rörelse | Prioritet | Varför | Förslag |
|---|---:|---:|---|---|---|
| Resan till Chile (samlad) | 5 | 4 | P1 | Nio platser med gemensamt handritat uttryck, men figurer byggs ofta av plana geometriska former. | En skiktad måleristil, bättre mänskliga proportioner och artikulerade rörelser. |
| 1 Presidenten och Anderna | 5 | 4 | P1 | Figurernas uttryck och enkla armar har stor betydelse i samtalet. | Mer karaktär genom ansikten, händer, blickar och ljus; bergens atmosfäriska djup. |
| 2 Tåget | 6 | 5 | P2 | Miljön och tåget är målade i kod. | Mjuk parallax, hjul/ånga och bergens avståndsdimma. |
| 3 Ångslupen | 7 | 7 | P3 | Återanvänder detaljrik maskinrumsritare. | Material, reflexer och mekanisk rörelse utan att ändra feltecken. |
| 4 Stranden | 5 | 5 | P2 | Enkel målad miljö med vattenanimation. | Strandens textur, vattenglitter och naturligare vågkant. |
| 5 Torkställningen | 6 | 6 | P3 | Funktionell rit- och simulatorscen. | Linneväv, knutar, skuggor, visuellt mjukare tyg. |
| 6 Krogen med Takeda | 5 | 4 | P1 | Viktig karaktärsscen där figurspråket är enklare än berättelsen. | Eld-/lyktljus, handrörelser, blickar, trä, små levande miljödetaljer. |
| 7 Rådgivaren | 5 | 4 | P2 | Orderövning dominerad av en stillsam berättarbild och text. | Tydligare karaktär, pennrörelse och papperskänsla där de redan finns. |
| 8 Playa Ancha | 5 | 5 | P2 | Målad utblick snarare än avancerad figurregi. | Mark, väder och avståndslager. |
| 9 Fältövningen | 6 | 6 | P2 | Använder samma hexmotor som slagen. | Samma grafikpass som slagmotorn. |
| 10 Bukten | 6 | 5 | P2 | Fartyg och vatten målas med handgjorda former. | Skrov, segel, vattenreflexer och fler visuella djupplan. |
| 11 Bomullssäckarna | 7 | 7 | P3 | Använder sjöslagsmotorn. | Behåll dess läsbarhet och förfina material och vatten. |
| 12 Hemresan | 5 | 4 | P2 | Målad, mest berättande avslutning. | Subtila vind-, ljus- och miljörörelser. |

## 3. Slag, marsch, läger

| Moment | Grafik | Rörelse | Prioritet | Varför | Förslag |
|---|---:|---:|---|---|---|
| Slagen (Bellaco, Tuyutí, Curupayty, Paso de la Patria) | 6 | 6 | P2 | Hexmark, förbandssprites, kamera och rörelsetweens finns redan. | Marktexturer, terrängdjup, bättre formationer och rörelsecykler; ingen förändrad hex eller träff. |
| Lägret före slaget | 6 | 4 | P2 | Rutkarta med fungerande förläggningsplanering samt animationsmöjligheter. | Gräs, tältdukar, lägereld och bättre lagrade miljöbilder; rutor och funktioner oförändrade. |
| Ilmarschen mot Paysandú | 6 | 5 | P2 | Rutten och dess rapporter dominerar bilden. | Kartmåleri, årstidsvariation, väderdetaljer och mjuk marschillustration. |
| Kajmanjakten | 5 | 5 | P2 | Procedural 2D-lagun med enkel glöd och figurritning. | Volym i kajmanen, ytrörelser, vattenringar och bättre ljus. |
| Verkstaden | 6 | 6 | P3 | Praktiska geometriska objekt och simulerad torkställning är tydliga. | Diskret trä-/reptextur och mer naturligt tyg i visuellt lager. |

## 4. Riachuelo

| Moment | Grafik | Rörelse | Prioritet | Varför | Förslag |
|---|---:|---:|---|---|---|
| Maskinrummet på Yberá | 8 | 8 | P3 | Omfattande specialritare med nitar, mässing, stål, rör, statisk bakgrund och rörliga delar. | Förfina oljig mässing, ånga, sot och mekaniska detaljer utan nya speltecken. |
| Resan nerför floden | 7 | 7 | P2 | Separat terräng-, skepps-, lina-, ström- och dimritning. | Månspegling på vatten, mjukare kölvatten, skrovvolym och atmosfär, men inga nya navigationsledtrådar. |
| Sjöslaget | 7 | 7 | P2 | Fartyg, strömmar, rök och effekter finns redan i 2D-vyn. | Däcksdetaljer, konsekvent ljus, kölvatten, rök och visuella skador som stämmer med befintligt tillstånd. |

## 5. Krigets moment

| Moment | Grafik | Rörelse | Prioritet | Varför | Förslag |
|---|---:|---:|---|---|---|
| Order till den andra kolonnen (Duarte/Estigarribia) | 6 | 4 | P3 | Den målade kartan stöder textuppgiften; relativt stilla. | Illustrerad papperskarta, diskret skrivbordsregi och bläck, utan nya uppgifter. |
| Samtalet med Mitre | 6 | 5 | P2 | Specialritade människor, hästar, palmlund och atmosfär; stor potential i subtila personrörelser. | Ansiktskaraktär, ögon, händer, blickriktning och solfläckar. |
| Freden med Argentina | 6 | 5 | P2 | Återanvänder palmlund och samtal med regn. | Regndroppar, våta tyger och mer naturlig personregi, behåll dialogen. |
| Natten i tältet | 6 | 5 | P2 | Samtalsmotor med målade figurer och tält. | Kontaktskuggor, ljus genom tältduk och naturliga blickar/ställningsskiften. |
| Sändebuden (Peru, Bolivia, Chile, Ecuador) | 6 | 5 | P2 | Gemensamt kanslirum, bord och levande ljus. | Personernas silhuett, ansikten och diskreta armrörelser; ingen förändrad dialog. |
| Koleran | 6 | 6 | P2 | Funktionellt top-down-läger med stigar, bärare och eldar. | Tälttextur, avgränsade skuggor och gångcykler; sjukdomsindikatorer lika tydliga. |
| Febrarna | 6 | 6 | P2 | Liknande läger med ytterligare kroppar och symboler. | Dela förbättrat läger och förfina bärares rörelser, bevara samtliga ledtrådar. |
| Passagen vid Humaitá | 7 | 6 | P2 | Separat nattlig skeppsritning, blixtar och strandkanoner. | Blixtljus som reflekteras i metall och vatten och mer naturlig rök, exakt samma visuella siktfönster. |
| Kanoterna mot pansarskeppen | 7 | 6 | P2 | Omfattande ritkod för flod, repstege, vakt, däck och slutscen. | Särskilt kroppsvikt vid klättring, paddelns vattenkontakt och mänskliga figurer; bevara faserna. |
| Festen som inte finns | 5 | 5 | P2 | Mestadels funktionell nattkarta med eldar, folkrörelser och söksektorer. | Skuggor, hus-/vallvolym, levande eld och små artikulerade figurer; indikatorerna förblir identiska. |
| Duellen i palatset | 4 | 3 | P1 | Kroppspolygon, cirkelhuvuden och värjarmens fasta posevinklar står i kontrast till dramatiken. | Målat palats, artikulerade fäktare, kroppstyngd och följsamma parader utan ändrade spelsignaler eller tidsfönster. |
| Kejsaren lyssnar | 7 | 7 | P4 | Avsiktligt stilla scen med händer, papper och lampljus. | Bevara tempot; små optiska detaljer bara om de hjälper läsbarheten. |
| Acosta Ñu | 8 | 9 | P4 | Avsiktlig minnesplats, stillhet är konstnärliga valet. | Lämna scenen i fred; inga nya figurer, lik, kors, dramatik eller effektspektakel. |

## 6. Elitstyrkan

| Moment | Grafik | Rörelse | Prioritet | Varför | Förslag |
|---|---:|---:|---|---|---|
| Urquiza i Entre Ríos | 4 | 4 | P1 | Top-down-prickar och tälttrianglar, samt enkel förman/Rojas vid elden. | Målade tält och naturlighet i ljusrond, människor och eld; närbild med tydligare gester. |
| Natten i Chacoskogen | 5 | 5 | P1 | Stammar, radialt lyktsken och parallax finns, men många objekt är enkla former. | Rikare bark, mark, vegetation och djup, mjukt skiftande lyktsken inom samma synområde. |
| Ner till pampan | 4 | 4 | P1 | Ridten animerar små ellipser; hästar och gevärslinje är schematiska. | Artikulerade hästar/ryttare, naturligt damm, mark och flera avståndslager utan påverkan på timing. |
| Papperslapparna | 5 | 4 | P2 | Tre ritade miljöer och punkter för vad spelaren får röra. | Trä, papper, byggnader, tryckpressens synliga delar och diskreta ljusförändringar; behåll klickytorna. |
| Krutförrådet i Tuyutí | 4 | 4 | P1 | Enkla rutytor, tälttrianglar, cirklar för figurer och glow-effekter. | Detaljerad top-down-nattkarta med levande tält, lyktor och gångcykler; behåll planens rutor och syninformation. |
| Bron vid Ytororó | 5 | 5 | P1 | Sidovyn har vattenlinjer, stjärnor och enkelt roterande brospann. | Mer genomarbetad målad bro, träkänsla, gryning, vatten och visuella rörelser i exakt samma händelseförlopp. |
| Den skumma typen i hamnen | 4 | 4 | P1 | Målade silhuetter, statiska kroppar, glöd och dimgradient. | Samtalets ansikten, små gester, skuggor, dimma, kajplankor och vattenreflexer; inga nya lögnsignaler. |
| Brevet till Caxias | 4 | 4 | P1 | Tälttrianglar, schematiska gestalter och enkla hus i flera viktiga scener. | Tydliga personligheter, dräkt, händer, tvätt/brev och mer ombonad miljö; inga nya ledtrådar eller avvikelser i logiken. |
| Sjukhuset i Piribebuy | 7 | 7 | P4 | Egen profilfigur-motor och stort antal regisserade scener. | Endast mycket varsam bildfinputs efter uttryckligt önskemål; ingen strid, musik eller dramatisk förstärkning. |

## 7. Åskstenen (three.js)

| Moment | Grafik | Rörelse | Prioritet | Varför | Förslag |
|---|---:|---:|---|---|---|
| Hela uppdraget | 8 | 7 | P3 | Gemensamma shader-, figur-, natur- och kvalitetslager. | Enhetliga visuella övergångar och färger; inget nytt innehåll eller ändrad ordning. |
| Floden | 8 | 8 | P3 | Har Fresnel, shadernormaler, reflektionsrendering på högre nivåer, växter och kajmanrigg. | Finjustera vattenkontakt, skum, våt hud och lokal ljussättning där provspelningen visar behov. |
| Djungeln | 7 | 7 | P2 | Genomförd vegetationsmotor och förstapersonsrörelse. | Jord-/barkmaterial, selektiva ljusstrålar, varierad visuell vegetation inom befintliga kollisionsytor. |
| Lägret | 7 | 6 | P2 | Procedurala tält, lådor, vagn, eld och palissad. | Materialdetaljer, skuggor, lätta tyg- och personanimationer; ändra inte skyddsgeometrin. |
| Templet | 7 | 6 | P2 | Geometribaserade rum, symboler, stendörrar och facklor. | Stenens ålder och material, fackelljus, kontakt- och dörranimation, bevara hinder och ledtrådar. |
| Närstriden vid altaret | 8 | 7 | P3 | Återanvänder den mer avancerade närstridsmotorn. | Riktad förbättring av övergångar och filmregi efter visuell kontroll. |

## 8. Närstriden

| Moment | Grafik | Rörelse | Prioritet | Varför | Förslag |
|---|---:|---:|---|---|---|
| Arkadläget | 8 | 8 | P3 | Nyckelbildsanimationer, IK, material, skuggor och kvalitetssänkning finns redan. | Prioritera smidiga övergångar och kropparnas material, bevara träfftid/hitbox. |
| Närstriden inne i kriget | 8 | 8 | P3 | Samma stridsmotor. | Samma finputs, utan att förändra berättelsens innebörd. |
| Testarenan | 8 | 8 | P3 | Samma motor; extern three.js enligt katalogen. | Använd den som test för förbättringar; inget separat visuellt tema behövs. |
| El Pombero-mellansekvenser | 7 | 5 | P2 | Mellansekvenserna använder fortfarande äldre posesystem. | Naturligare kroppsspråk, blickar, händer och mjuka övergångar; varken öka eller minska våldsnivån. |
| Zombiens entré | 7 | 5 | P2 | Specialregisserad närbild med äldre posesystem som riskfaktor. | Kamerakontinuitet, ljus, naturlig kroppsposition; inga nya våldsdetaljer. |
| Capoeira och röntgen | 8 | 7 | P3 | Individuella stridsrörelser och nyare illustrationer finns. | Endast visuell kontinuitet, inga nya skadeeffekter. |
| 3D-scen, kamera, långsamma sekvenser | 8 | 6 | P2 | Avancerad miljö men äldre posebaserade sekvenser. | Kamera- och poser som håller samma tider; bättre visuellt sammanhang. |
| Blod- och kroppsdetaljer | 8 | 7 | P4 | Redan ett separat, avsiktligt grovt system. | Ingen ytterligare detaljering av våldet inom detta grafikpass. |
| Villalbas avsked | 7 | 5 | P2 | Här blir subjektivt kroppsspråk viktigare än själva stridsmotorn. | Subtila blickar och hållningsförändringar, utan ändringar i ord eller innehåll. |
| Hjältarnas slutsekvenser | 7 | 6 | P3 | Flera individuella filmsekvenser. | Endast övergångar och befintlig visuellt sammanhängande regi; ingen intensifiering. |
| Expertporträtten | 7 | 6 | P3 | Porträtt med blinkning och prat finns. | Mer subtil synk mellan befintlig röst och rörelse, inga nya ord. |
| Äldre mellansekvensposer | 6 | 4 | P2 | Ny rörelsemotor används under strid, gamla poser i mellansekvenser. | Återanvänd samma visuella kroppstyngd och interpolering, behåll handlingens fasgränser. |

## 9. Äldre sidor

Inte huvudprioriterade: de hör inte längre till den ordinarie krigsgången. Siffrorna här är särskilt osäkra eftersom de huvudsakligen identifierats via katalogens status och filstruktur.

| Moment | Grafik | Rörelse | Prioritet | Varför | Förslag |
|---|---:|---:|---|---|---|
| Teknik och industri | 5 | 3 | P4 | Informationsdriven äldre sida. | Bara grafisk harmonisering om ägaren vill prioritera den. |
| Storkartan | 6 | 4 | P4 | Äldre frikarta. | Lämna tills den faktiskt återanvänds. |
| Diplomati | 5 | 3 | P4 | Äldre diplomatisida. | Prioritera huvudspelets aktuella samtal. |
| Elitstyrkan | 5 | 3 | P4 | Äldre armérulla. | Möjligen enhetligare porträttpresentation, om denna används igen. |
| Slagscener | 5 | 4 | P4 | Äldre slagmotor. | Investera i nuvarande hexmotor i stället. |
| Äldre elituppdrag (3D) | 5 | 5 | P4 | Ersatt av Åskstenen och hämtar three.js externt. | Ingen utveckling i övergiven motor. |

## Verifiering inför varje framtida grafikpass

- För-/efterbilder i samma scen och bildstorlek; porträtt 412×800, liggande telefon 915×412 och dator 1280×800.
- Kör Node-proven före/efter, jämför sparning och styrning och kontrollera att tidsfönster, positioner, ledtrådar och betyg är oförändrade.
- Utgå från nuvarande 2D/3D/krituttryck; inga nya externa beroenden, ingen ny musik, text eller röst, inga regeländringar.
- Särskilt på telefon: kontrollera FPS, låg kvalitetsnivå och reducerad rörelse, återanvänd cachade bakgrunder; ny animation ska ha vettig stillbild.
- Den planerade berättarramen runt närstriden är ett separat dramaturgiskt beslut, inte del av denna grafiska rangordning.

**Inga spelkodsförändringar har gjorts.** Denna fil är den enda förändringen i rapportgrenen. Ingen sammanfogning med main. Inga automatiska speltester har körts; inga spelregler har ändrats. Rangordningen ska inte beskrivas som visuellt verifierad.
