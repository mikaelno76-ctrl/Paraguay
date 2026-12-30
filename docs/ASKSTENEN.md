# Åskstenen

Elituppdraget som Tamói, den gamla payén, ger inför Corrientes eller Riachuelo. Fem moment i följd, ungefär en kvart. Spelas inne i kriget (`falttag.html`) eller fristående (`askstenen.html`, där man också kan hoppa direkt till ett moment).

| Moment | Vad som händer | Det man ska kunna |
|---|---|---|
| Floden | Gómez simmar över Río Apa med ett rep. De andra går armgång efteråt. | Dyk under kajmanerna, simma runt pirajerna, vila bakom stenarna. Kniven räcker till en gräns. |
| Djungeln | Tamóis märken, två lianridåer och Jaguareté-avá, människojaguaren. | Hugg, håll avstånd, skjut. |
| Lägret | Ett ras kastar ner patrullen mitt i ett brasilianskt jägarläger. Ingen väg runt. | Ta skydd, slå ut officeren, täck Bloom, spräng krutvagnen vid grinden. |
| Templet | Rojas är ensam. Solen och månen öppnar den stora dörren. | Tajma spjuten, ta bössan, håll hallen. |
| Närstriden | Samma natt, vid en lägereld. Alla sex vill berätta hur de fick stenen, och spelaren väljer vem. Striden mot de sista jägarna, conquistadorerna och El Pombero är berättarens skryt. | Samma strid som i arkaden, med den som berättar som kämpe. |

El Pombero har Tupãs åsksten och byter den mot Takedas sake. Det är samma sten som Tamói berättar om, och den ger kriget ett steg i Teknik (och artilleribonusen i det äldre slagläget).

## Val som är gjorda
- **Gómez simmar.** Rojas kan inte simma, Bloom sjunker, Arandú är ovän med floden och Takeda bär saken.
- **Lägret slutar i att jägarna ger upp**, inte i att alla dör. Gómez förbinder båda sidor.
- **Närstriden är en skrytberättelse vid en lägereld** (skaparens idé, december 2026). Den spelas inte som om den händer. De sex sitter runt elden med stenen i Rojas poncho, spelaren väljer vem som får berätta, och efteråt säger de andra vad de tycker om saken. Det som ser överdrivet ut i striden är överdrivet: det är elitsoldater som berättar.
- **När Villalba berättar avbryter Rojas** precis innan hon ska bekänna sin åtrå till El Pombero. Hon säger åt honom att passa tungan, han fortsätter ändå, och monologen blir hans version av vad hon sade. När El Pombero har nobbat henne lovar hon Rojas en smäll och tar tillbaka berättelsen. Under avbrottet står stridens bild stilla, och elden syns i en liten ruta.
- **Före berättelsen** står det att den är grov, och man kan hoppa över skrytet och bara få veta hur det gick.
- Ramen gäller uppdraget Åskstenen. Arkaden (`arkad.html`) och den fria närstriden under Spela fritt är som förut.
- **Rösterna vid elden** är inte inspelade än. De fyrtio replikerna runt elden står i `docs/tal/voicestudio_uppgradering.md` (filerna `ask_eld_*`, till `ljud/tal/`). De fem replikerna i avbrottet mitt i striden står sist i samma manus och i `docs/ROSTMANUS_arkad.md` (filerna `eld_*`, till `ljud/roster/`). Tills de finns visas texten, och avbrottet läses av telefonens talsyntes som resten av arkaden.
- **Efter två förluster** på samma moment går det att hoppa vidare.
- Uppdraget sparas mellan momenten i webbläsaren.

## Filer (`js/aventyr/`)
| Fil | Vad |
|---|---|
| `av_bas.js` | Laddning, bild, tangentbord, mus och pekskärm, mätare, samtal, sparpunkt, ordningen mellan momenten |
| `av_manus.js` | **Allt som sägs och står.** Ändra texterna här |
| `av_ljud.js` | Ljud, helt syntetiserat |
| `av_figur.js` | Närstridens figurer omgjorda så att många får plats i bild, och deras rörelser |
| `av_natur.js` | Växter, träd, mark, sten, himmel, eld, regn, partiklar |
| `av_flod_logik.js`, `av_flod.js` | Flodens regler och flodens bild |
| `av_eld.js` | Lägerelden: natten, elden och de sex som sitter runt den. Målad i 2D |
| `av_final.js` | Närstridens ram: vem som berättar, striden, och vad de andra säger efteråt |
| `av_skytte.js` | Förstapersonsmotorn: vapen, fiender, vänner |
| `av_djungel.js`, `av_tempel.js`, `av_final.js` | Banorna och närstriden |

## Svårighet
`node test/askstenen_test.js` låter tre sorters simmare ta sig över floden 600 gånger var. Den som bara simmar rakt fram klarar det ungefär var tredje gång, den som läser vattnet nästan alltid. Siffrorna att skruva på ligger överst i varje fil: `VAPEN` och `SORT` i `av_skytte.js`, avstånd och skador i `av_flod_logik.js`, `KARTA` i `av_tempel.js`.

## Grafik
Fyra nivåer (Låg, Mellan, Hög, Högsta) under Paus. Datorer börjar på Hög och telefoner på Mellan. Hinner enheten inte med sänks upplösningen av sig själv.
