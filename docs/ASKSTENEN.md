# Åskstenen

Elituppdraget som Tamói, den gamla payén, ger inför Corrientes eller Riachuelo. Fem moment i följd, ungefär en kvart. Spelas inne i kriget (`falttag.html`) eller fristående (`askstenen.html`, där man också kan hoppa direkt till ett moment).

| Moment | Vad som händer | Det man ska kunna |
|---|---|---|
| Floden | Gómez simmar över Río Apa med ett rep. De andra går armgång efteråt. | Dyk under kajmanerna, simma runt pirajerna, vila bakom stenarna. Kniven räcker till en gräns. |
| Djungeln | Tamóis märken, två lianridåer och Jaguareté-avá, människojaguaren. | Hugg, håll avstånd, skjut. |
| Lägret | Ett ras kastar ner patrullen mitt i ett brasilianskt jägarläger. Ingen väg runt. | Ta skydd, slå ut officeren, täck Bloom, spräng krutvagnen vid grinden. |
| Templet | Rojas är ensam. Solen och månen öppnar den stora dörren. | Tajma spjuten, ta bössan, håll hallen. |
| Närstriden | Altaret är tomt. De sista jägarna, conquistadorerna och El Pombero. | Samma strid som i arkaden, med valfri kämpe. |

El Pombero har Tupãs åsksten och byter den mot Takedas sake. Det är samma sten som Tamói berättar om, och den ger kriget ett steg i Teknik (och artilleribonusen i det äldre slagläget).

## Val som är gjorda
- **Gómez simmar.** Rojas kan inte simma, Bloom sjunker, Arandú är ovän med floden och Takeda bär saken.
- **Lägret slutar i att jägarna ger upp**, inte i att alla dör. Gómez förbinder båda sidor.
- **Före närstriden** står det att den är grov, och man kan välja att få slutet berättat i stället.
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
| `av_skytte.js` | Förstapersonsmotorn: vapen, fiender, vänner |
| `av_djungel.js`, `av_tempel.js`, `av_final.js` | Banorna och närstriden |

## Svårighet
`node test/askstenen_test.js` låter tre sorters simmare ta sig över floden 600 gånger var. Den som bara simmar rakt fram klarar det ungefär var tredje gång, den som läser vattnet nästan alltid. Siffrorna att skruva på ligger överst i varje fil: `VAPEN` och `SORT` i `av_skytte.js`, avstånd och skador i `av_flod_logik.js`, `KARTA` i `av_tempel.js`.

## Grafik
Fyra nivåer (Låg, Mellan, Hög, Högsta) under Paus. Datorer börjar på Hög och telefoner på Mellan. Hinner enheten inte med sänks upplösningen av sig själv.
