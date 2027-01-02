# Momenten i Paraguay 1864

Spelet är ett krig i fem akter som består av många olika sorters moment. Den här filen listar dem ett i taget: vad momentet heter, vad spelaren gör där, vilka filer som ritar det och adressen som startar just det momentet.

Regler för arbetet står i [AGENTS.md](AGENTS.md). Hur tangentbord, mus, finger och handkontroll fungerar i alla moment står i [docs/KONTROLLERNA.md](docs/KONTROLLERNA.md).

## Så startar du ett moment

1. Starta en server i repots rot: `python3 -m http.server 8000`
2. Lägg adressen från tabellen efter `http://localhost:8000/`, till exempel `http://localhost:8000/falttag.html?moment=kolera`

Momentet öppnas direkt, i fritt spel. Resultatet räknas inte i kriget. De flesta moment börjar med ett kort som förklarar vad man ska göra; tryck på **Börja** för att komma till bilden. Ett namn som inte finns ger en ruta med alla namn som finns.

Om GitHub Pages slås på för repot fungerar samma adresser efter `https://mikaelno76-ctrl.github.io/Paraguay/`.

Alla adresser i den här filen öppnades i en webbläsare den 30 december 2026 utan fel på sidan. Undantag: `test_arena.html` och `elituppdrag.html` hämtar three.js från nätet och kunde inte provas fullt ut.

**Ritfiler** är de filer där bilden målas. Står det *(regler i samma fil)* ligger spelets regler och bilden i en och samma fil, och då ska bara funktionerna som målar ändras i ett grafikpass. Mappen är `js/falttag/` om inget annat står.

## 1. Ramen

| Moment | Adress | Vad spelaren gör | Ritfiler |
|---|---|---|---|
| **Krigsskärmen** | `falttag.html` | Navet, och det första spelaren ser. En karta över krigsskådeplatsen visar var trupperna stod, och sedan kommer det enda som ska göras härnäst upp som en ruta ovanpå: en scen, ett vägval, ett slag eller ett moment. Rutan går att fälla ner för att se kartan, och allt annat ligger under Högkvarteret. Här knackar uppdrag och besökare på. | `ft_lagekarta.js` (kartan), `ft_krig_ui.js` (rutan och högkvarteret) och stilmallen överst i `falttag.html`. Besökare och brev: `js/pulsen_ui.js` |
| **Kartan för en viss nod** | `falttag.html?moment=karta&m=tuyuti` (nodens namn i `ft_krig.js`) | Ser kartan och rutan som de ser ut vid den noden, utan att spela sig dit. Ingenting sparas. | `ft_lagekarta.js` (geografin, lägesbilderna och vyerna står överst i filen) |
| **Berättaren mellan uppdragen** | `falttag.html?moment=karta&m=coimbra&g=seger` (också `g=nederlag` och `g=alla`) | Läser och lyssnar. När ett uppdrag är över berättar rutan vad som hände och hur det gick i verkligheten, medan kartan står kvar på platsen. Sedan flyttar kartan fram trupperna och nästa uppdrag kommer upp. | `ft_krig_ui.js` (`ritaMellan`). Texterna står i `ft_tal_data.js` (rader som börjar på `ber_`). Se [docs/LAGEKARTAN.md](docs/LAGEKARTAN.md) |
| **Prologen** | `falttag.html?moment=prolog` | Ser och lyssnar. Kritteckningar ritar sig själva på en svart tavla: stationen, klassen, bygget, svampen, floderna. Tryck för att gå vidare. | `ft_krita.js` (kritmotorn), `ft_krita_scener.js` (teckningarna), `ft_krita_ui.js` |
| **Sluten** | `falttag.html?moment=slut&m=svard` (också `bordet`, `folket`, `mildare`, `historia`) | Läser hur kriget slutade. Längst ner ritas järnvägsstationen i krita. Sluten är utkast: de har text men ingen egen bild utöver stationen. | `ft_krita_scener.js` (stationen), `ft_krig_ui.js` (sidan) |
| **Klassrummet** (det dolda slutet) | `falttag.html?moment=dolt` | Får svampen och kritan och ritar vad hon vill på tavlan. Teckningen sparas. | `ft_tavlan.js` |

## 2. Resan till Chile (spelets övning)

Resan har en kort kärna som alltid spelas (elitstyrkan, presidenten, Takeda på krogen och hemresan) och nio övningar som är inbjudningar. Den som tackar nej får frågan en gång till i kriget, som ett minne från Chile. Se `docs/CHILE.md`.

| Moment | Adress | Vad spelaren gör | Ritfiler |
|---|---|---|---|
| **Resan till Chile** | `falttag.html?moment=chile` (meny) eller `falttag.html?moment=chile&steg=1` till `steg=20` | Läser och väljer i berättelsedelarna, över en målad bild. Vid varje inbjudan: ja eller nej. Delarna står i tabellen nedan. | `ft_chile_rit.js`: nio platser (passet över Anderna, presidentens rum, tåget på viadukten, hamnen i Valparaíso, stranden, krogen, Playa Ancha, bukten, kajen om kvällen) och figurerna. `ft_chile_rit2.js`: lägret i Cerro León, rådgivarnas rum, sjuksalen, porträtten i ram och de rörliga gestalterna i presentationen. |
| **Elitstyrkan presenterar sig** | `falttag.html?moment=chile&steg=1` | Ser och lyssnar. López och sedan de fem, en i taget, med porträtt och en rörlig bild av det de är bäst på. | `ft_chile_rit2.js` |
| **Rådgivarna som var tjuvar** | `falttag.html?moment=chile&minne=logn` | Lyssnar på tre rådgivare och pekar ut den som ljuger, i tre varv. | `ft_chile_rit2.js` (rummet och de tre) |
| **Källaren under La Moneda** (3D) | `falttag.html?moment=chile&minne=kallare` | Går själv i första person med lykta och krita, hittar vinkistan och hittar ut igen sedan facklorna har slocknat. | `js/aventyr/av_kallare.js` *(regler i samma fil)*, med `av_skytte.js` och `av_natur.js` |
| **Tre sängar** | `falttag.html?moment=chile&minne=lakare` | Läser symtom, slår i läkarboken och svarar på sex frågor om sjukdomar och smittvägar. | `ft_chile_rit2.js` (sjuksalen), `ft_chile_lakare.js` (bladet med frågorna) |
| **Bloom mot Mardones** (3D) | `falttag.html?moment=chile&minne=vakten` | En vänskapsmatch i närstriden, utan blod och vapen, i förmiddagsljus vid bukten. | `js/narstrid/arkad_ovning.js` (dagsljuset och havet), i övrigt som närstriden i avsnitt 8 |
| **Rådgivaren och ordern** | `falttag.html?moment=chile&minne=order` | Skriver en lapp till ett sändebud och en order till en officer, och får höra vad som fattades. | `ft_chile_order.js` (ett blad med text, ingen bild) |
| Övningarna i krigets egna moment | `falttag.html?moment=chile&minne=maskin` (också `tork`, `slag`, `sjo`) | Ångslupen, torkställningen, fältövningen och bomullssäckarna: samma moment som i kriget, i ett övningsläge. | Ritas av momenten de övar: maskinrummet, verkstaden, slagen och sjöslaget |

Delarna i ordning (`steg=`): 1 elitstyrkan, 2 samtalet med presidenten, 3 rådgivarna, 4 myntvalven, 5 källaren, 6 sjukhuset, 7 tre sängar, 8 tåget, 9 ångslupen, 10 stranden, 11 torkställningen, 12 krogen med Takeda, 13 rådgivaren och ordern, 14 Playa Ancha, 15 fältövningen, 16 presidentens vakt, 17 Bloom mot Mardones, 18 bukten, 19 bomullssäckarna, 20 hemresan. Kärnan är 1, 2, 8, 10, 12, 14, 18 och 20.

## 3. Slag, marsch och läger

| Moment | Adress | Vad spelaren gör | Ritfiler |
|---|---|---|---|
| **Slagen** | `falttag.html?slag=bellaco` (också `tuyuti`, `curupayty`, `h_patria`, `ytororo`, `h_villeta`, `avay`, `lomas`, `piribebuy`, `tuyuti_k`; `falttag.html?slag=avay&gevar=1` ger tre bataljoner gevären från Cerrito, `falttag.html?slag=lomas&gevar=1` ställer kåren från Avay i linjen, och `falttag.html?slag=piribebuy&gevar=1` börjar med sjukhuset redan tömt) | Ett slag på hexrutor, sett uppifrån: välj förband, flytta, anfall, avsluta turen. | `ft_karta.js` (slagfältet: mark, vatten, skog, skansar), `ft_enheter.js` (förbanden: infanteri, lansiärer, kanoner, fartyg), `ft_ui.js` (kamera och rörelser) |
| **Närbilden** (sammanstötningen) | `falttag.html?moment=narbild` (provbänken) | När spelaren anfaller en fiende i rutan intill visas striden snett uppifrån, skede för skede: framryckning, eld på 150, 60 eller 20 steg, bajonett eller chock. Förband intill kan gå med i ett samordnat anfall. Ett prov än så länge: slås på i slagets meny (Närbild vid anfall) eller med `narbild=1` i adressen, till exempel `falttag.html?slag=tuyuti&narbild=1`. | `ft_narbild.js` (bilden), `ft_narbild_ui.js` (skärmen och frågorna), `ft_drabbning.js` *(regler)* |
| **Slaget i kolonner** (minislagen) | `falttag.html?slag=tuyuti_k` | Tuyutí i större skala, som ett prov bredvid det vanliga slaget: fyra kolonner mot tio större förband. En kolonn har fotfolk i två linjer, rytteri och raketer eller kanoner. Före ett anfall väljer spelaren i anfallsplanen vad varje del ska göra, och anfallet spelas som ett minislag i närbilden. Det som hålls tillbaka kan sättas in när det står och väger, och rytteri som har hållits tillbaka kan förfölja den som viker. Efter slaget väljer varje kolonn vad den ska öva. Forskningen Förtrupp ger en rapport före slaget, och Hinderritt tar rytteriet över gravar. | `ft_kolonn_ui.js` (anfallsplanen, rapporten, träningen och skyltarna på kartan), `ft_enheter.js` (kolonnens bricka), `ft_narbild.js` och `ft_narbild_ui.js` (minislaget), `ft_kolonn.js` *(regler)*, `ft_drabbning.js` *(regler)* |
| **Lägret före slaget** | `falttag.html?moment=lager` | Lägger ut förläggningar, lasarett, kök, latriner och vattenplats på en liten rutkarta. | `ft_marsch_ui.js` |
| **Ilmarschen mot Paysandú** | `falttag.html?moment=marsch` | Ger dagens order (takt, de sjuka, furagering), möter händelser längs vägen och slår läger om kvällen. | `ft_marsch_ui.js` |
| **Kajmanjakten** | `falttag.html?moment=jakt` | En kväll vid lagunen. Facklan bländar kajmanen, lazon fångar den, harpunen avslutar. | `ft_jakt.js` *(regler i samma fil)* |
| **Verkstaden** | `falttag.html?moment=verkstad` | Torkställningen i tre dimensioner: ställ ut stöd, lägg på stången, häng upp blöt tvätt och se om den står. Fem platser med stigande svårighet. När den ger sig stannar bilden, och raset visas sakta. Se docs/TORKSTALLNINGEN.md. | `ft_tork.js` (fysiken), `ft_tork_rit.js` (bilden), `ft_tork_ord.js` (orden), `ft_tork_ui.js` (spelet) |

## 4. Riachuelo: tre moment i följd

| Moment | Adress | Vad spelaren gör | Ritfiler |
|---|---|---|---|
| **Maskinrummet på Yberá** | `falttag.html?moment=maskin` | Städar före avgång, lyssnar efter fel i ångmaskinen och åtgärdar dem i rätt del. Maskinen visas i genomskärning. | `ft_maskin_rit.js` (hela bilden), `ft_maskin_ui.js` |
| **Resan nerför floden** | `falttag.html?moment=resa` | Nattfloden uppifrån. Drar fartygens linjer genom krökarna och sköter maskintelegrafen. | `ft_resa_ui.js` |
| **Sjöslaget** | `falttag.html?moment=sjoslag` | Ge flottan sin plan på kartan. Styr sedan Tacuarí med roder, telegraf och bredsidor, och rikta en kanon själv ungefär var tredje minut. | `ft_sjoslag_ui.js` (kartan och striden), `ft_sjoslag_kanon.js` (kanonen, fartygen från sidan) |
| **Goya** | `falttag.html?moment=goya` | Vad om: efter en seger vid Riachuelo går din flotta mot Goya, och fartygen du tog ligger i din linje. Byter flotta efter hur Riachuelo gick senast i den här webbläsaren. | `ft_sjoslag_fler.js` (flottorna och reglerna), samma skärm som sjöslaget |
| **Andra Riachuelo** | `falttag.html?moment=pansar` (`&m=monitor`) | Vad om: pansarskeppet som togs från kanoterna är ditt. Pansar mot pansar i kröken vid Humaitá. | `ft_sjoslag_fler.js`, samma skärm som sjöslaget |

## 5. Krigets moment

| Moment | Adress | Vad spelaren gör | Ritfiler |
|---|---|---|---|
| **Order till den andra kolonnen** | `falttag.html?moment=officer&m=duarte` (också `m=estigarribia`) | Skriver en order i text till en officer. En gammal karta över Uruguayfloden. Kuriren berättar hur det gick. | `ft_officer_ui.js` |
| **Samtalet med Mitre** | `falttag.html?moment=mitre` | Väljer repliker eller för ett fritt samtal i palmlunden vid Yataytí Corá. En målad scen bredvid texten. | `ft_prat.js` *(samtalsmotorn i samma fil)* |
| **Freden med Argentina** | `falttag.html?moment=fred` | Förhandlar i samma palmlund, i regn. | `ft_prat.js` |
| **Natten i tältet** | `falttag.html?moment=talt` | Ett samtal med López i hans tält. | `ft_prat.js` |
| **Sändebuden** | `falttag.html?moment=sandebud&m=peru` (också `bolivia`, `chile`, `ecuador`) | Ett samtal vid ett bord med ett ljus, en karta och en tavla på väggen. | `ft_prat.js` |
| **Koleran** | `falttag.html?moment=kolera` | En deckare där mördaren är vattnet. Lägret uppifrån: tolv kompanier, fyra vattenplatser, vattenbärare på sina stigar. Fråga ut kompanier och stäng rätt vattenplats. | `ft_kolera_ui.js` |
| **Febrarna** (den svåra banan) | `falttag.html?moment=febrar` | Tre sjukdomar på en gång i samma läger. Skilj symtomen och smittvägarna åt med läkarboken. | `ft_febrar_ui.js` |
| **Passagen vid Humaitá** | `falttag.html?moment=passagen` | Står vid strandkanonerna om natten. Pansarskeppen syns bara när det blixtrar. Sikta på trossar, skorsten, styrhytt och öppna kanonluckor. | `ft_passagen.js` *(regler i samma fil)* |
| **Kanoterna mot pansarskeppen** | `falttag.html?moment=kanoter` | Fem skeden: paddla kanoter förklädda till flytande öar, sikta med bågen under stäven, klättra repstegen, möt vakten med kniven, ge order åt fem namngivna män på däcket. Sist en scen som inte spelas. | `ft_kanoter.js` (floden och däcket, *regler i samma fil*), `ft_bord_rit.js` (siktet, repstegen, kniven, slutscenen och ansiktena), `ft_bord.js` |
| **Festen som inte finns** | `falttag.html?moment=festen` | Humaitá uppifrån i natten. Håll eldar, musik, kanonskott och vaktposter igång medan folket smyger över floden, och belägrarnas kikare sveper över vallen. | `ft_festen.js` |
| **Duellen i palatset** | `falttag.html?moment=duellen` | Värjor och ord. Svara López med ett argument som passar och parera hans hugg. | `ft_duellen.js` *(regler i samma fil)* |
| **Kejsaren lyssnar** | `falttag.html?moment=kejsaren` | Ett skrivbord uppifrån i lampljus, och av kejsaren syns bara händerna. Bläddra i listorna. Omkring en minut, inga val. | `ft_stilla.js` |
| **Washington 1878** | `falttag.html?moment=washington` (`&m=tomt` eller `&m=rikt`) | Efterspelet till ett förlorat krig, som ett litet äventyr: öppna kistorna, leta upp Porter Bliss i Murder Bay, möt Argentinas sändebud med rätt papper och spring till utrikesdepartementet. Omkring tio minuter. | `ft_washington.js` *(regler i samma fil)* |
| **Acosta Ñu** | `falttag.html?moment=acosta` | Ingenting. En stilla bild: slätten i gryningen. Efteråt tre stycken om barn i krig på ett eget mörkt blad, aldrig på bilden. **Minnesplats, se AGENTS.md.** | `ft_stilla.js` |

## 6. Elitstyrkans uppdrag

Uppdragen knackar på under kriget. De flesta berättas i text över en levande bild (motorn är `ft_saga.js`, som inte ritar något).

| Moment | Adress | Vad spelaren gör | Ritfiler |
|---|---|---|---|
| **Urquiza i Entre Ríos** | `falttag.html?moment=urquiza` | Smyger mellan lägereldar och tjuvlyssnar i kanten av eldskenet medan posterna går sina ronder. Sedan ett samtal med en gammal förman. | `ft_urquiza.js` *(regler i samma fil)* |
| **Natten i Chacoskogen** | `falttag.html?moment=natten` | Rojas går in i skogen med en lykta. Val, visslingar och mörker. | `ft_natten.js` *(regler i samma fil)* |
| **Ner till pampan** | `falttag.html?moment=pampan` | En ritt där hästarnas ork och vattnet ska räcka, och sedan lansar mot gevär i dammet. | `ft_pampan.js` *(regler i samma fil)* |
| **Papperslapparna** | `falttag.html?moment=lappar` | Peka och klicka i tre kapitel: tryckpressen i källaren, torget och porten vid palatset. | `ft_lappar.js` *(regler i samma fil)* |
| **Krutförrådet i Tuyutí** | `falttag.html?moment=krut` | Ser lägret i kikare medan klockan går runt och vakterna går sina ronder. Ger fyra personer var sin väg och sitt klockslag. | `ft_krut.js` |
| **Räden på Cerrito** | `falttag.html?moment=cerrito` | Smyger med Takeda förbi vakterna på ön, slår ut de rätta, låter kanotfolket bära lådor och flyr i kanot. | `ft_cerrito.js` |
| **Bron vid Ytororó** | `falttag.html?moment=bron` | Lägger krutkaggar under bron om natten och väljer ögonblick om morgonen. | `ft_bron.js` *(regler i samma fil)* |
| **Den skumma typen i hamnen** | `falttag.html?moment=typen` | Köper svar för yerba av en man som ljuger om det mesta, och skiljer lögn från sanning. | `ft_typen.js` *(regler i samma fil)* |
| **Brevet till Caxias** | `falttag.html?moment=brevet` | Iakttar möjliga bärare och väljer vem som ska föra brevet vidare genom lägret. | `ft_brevet.js` *(regler i samma fil)* |
| **Sjukhuset i Piribebuy** | `falttag.html?moment=sjukhuset` | Sex stilla scener från sidan: linda barnens sår, bär ut dem bakvägen, köket, britsen, bakdörren, lägret. Går inte att misslyckas med. **Ingen strid och ingen musik, se AGENTS.md.** | `ft_sjukhus.js`, `ft_sjukhus_figur.js` (figurerna i profil) |

## 7. Åskstenen (3D)

Elituppdraget som shamanen ger. Fem moment i följd i three.js, ungefär en kvart. Filerna ligger i `js/aventyr/`. Gemensamt för alla fem: `av_natur.js` (växter, träd, mark, himmel, eld, regn) och `av_figur.js` (figurerna och deras rörelser).

| Moment | Adress | Vad spelaren gör | Ritfiler |
|---|---|---|---|
| **Hela uppdraget** | `askstenen.html` eller `falttag.html?moment=askstenen` | Spelar alla fem i följd. | |
| **Floden** | `askstenen.html?fran=flod` | Gómez simmar över floden med ett rep: dyk under kajmanerna, simma runt pirayorna, vila bakom stenarna. | `av_flod.js` |
| **Djungeln** | `askstenen.html?fran=djungel` | Första person: hugg dig fram, håll avstånd, skjut. | `av_djungel.js`, `av_skytte.js` |
| **Lägret** | `askstenen.html?fran=lager` | Första person i ett jägarläger: ta skydd, slå ut officeren, spräng krutvagnen. | `av_djungel.js`, `av_skytte.js` |
| **Templet** | `askstenen.html?fran=tempel` | Rojas ensam i ett tempel: tajma spjuten ur golvet, öppna den stora dörren med sol och måne. | `av_tempel.js`, `av_skytte.js` |
| **Lägerelden och närstriden** | `askstenen.html?fran=final` | Väljer vem av de sex som får berätta hur de fick stenen. Striden är berättarens skryt: samma strid som i avsnitt 8, med berättaren som kämpe. Efteråt säger de andra sitt vid elden. | `av_eld.js` (lägerelden, 2D), i övrigt se avsnitt 8 |

## 8. Närstriden (3D)

Sangre, Barro y Caña: ett slagsmålsspel i sidled med soldater, odöda conquistadorer och El Pombero. Avsiktligt grovt, med åldersvarning. Filerna ligger i `js/narstrid/`, och `ladda_narstrid.js` är enda stället med laddordningen.

| Moment | Adress | Vad spelaren gör | Ritfiler |
|---|---|---|---|
| **Arkadläget** | `arkad.html` | Väljer kämpe och bana och slåss med pekknappar: slag, spark, grepp, blockera. | Kämparna: `elite_melee_3d_figurer.js`. Miljö, ljus och blod: `elite_melee_3d_miljo.js`. Rörelserna i strid: `elite_melee_rorelse.js`. Specialdrag per hjälte: `elite_melee_personligheter.js` |
| **Närstriden inne i kriget** | `falttag.html?moment=narstrid` | Samma strid, startad från krigssidan. | samma |
| **Testarenan** | `test_arena.html` | Samma strid på dator, med val av miljö (djungel och katakomber, eller pampas). Hämtar three.js från nätet. | samma |

Inne i närstriden finns mellansekvenser som inte går att starta var för sig. Man spelar sig dit:

| Sekvens | Ritfiler |
|---|---|
| El Pombero: obduktionen, rökpausen, brevet | `elite_melee_cinema_v7.js`, `elite_melee_cinematics.js`, `elite_melee_pombero_paus.js`, `elite_melee_villalba.js` |
| Zombien som reser sig bakom den sista soldaten | `elite_melee_arkad_forbattring.js` |
| Capoeiran och röntgenbilderna | `elite_melee_arkad_fortsattning.js` |
| Scenen, kameran och de långsamma sekvenserna i 3D | `elite_melee_webgl_stage.js` |
| Blod och kroppsdetaljer | `elite_melee_gore.js`, `elite_melee_overdrive.js`, och blodet i `elite_melee_3d_miljo.js` |
| Villalbas avsked efter striden | `elite_melee_epilog.js` |
| Avrättningarna, en per hjälte | `elite_melee_arkad_final.js` |
| Dr. Claude och Prof. Gemini i sin ruta | `elite_melee_expertportratt.js`, `elite_melee_academics.js` |
| Poserna i mellansekvenserna | `elite_melee_animation.js` |

`elite_melee_render.js`, `elite_melee_3d_models.js` och `elite_melee_visual_overhaul_v5.js` är den äldre grafiken, som ligger kvar som reserv.

## 9. Äldre sidor

De här sidorna hör inte längre till krigets gång. De ligger kvar, och krigsskärmen länkar till några av dem mellan slagen.

| Sida | Adress | Vad det är |
|---|---|---|
| Teknik och industri | `teknologi_industri.html` | Forskningsträd, industri och jordbruk |
| Storkartan | `storkarta.html` | Öppen karta med provinser och månadsdrag (äldre läge) |
| Diplomati | `diplomati.html` | Diplomatin i det äldre läget |
| Elitstyrkan | `elitsoldater_trupper.html` | Armérulla och specialsoldater |
| Slagscener | `slag.html` | Den äldre slagversionen |
| Det äldre 3D-uppdraget | `elituppdrag.html` | Ersatt av Åskstenen. Hämtar three.js från nätet. |

## Det som inte går att starta med en adress

- Mellansekvenserna i närstriden (se avsnitt 8).
- Uppdragens frågekort och besökarna som knackar på krigsskärmen. De kommer när kriget har nått rätt ställe.
- Enskilda skeden inne i ett moment, till exempel knivmötet i kanoterna eller köket i sjukhuset. Momentet startar från början.
