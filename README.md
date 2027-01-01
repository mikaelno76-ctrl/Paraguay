# Paraguay 1864 – Tredubbelalliansens krig (chaco-commander)

Strategispel där du leder Paraguay genom kriget 1864–1870: slag och moment i tur och ordning,
uppdrag åt elitstyrkan, diplomati, teknik/industri och närstrid (Sangre, Barro y Caña).

## Verkstaden

Det här repot är verkstaden för spelet. Här arbetar olika AI-agenter med ett moment i taget.

- [AGENTS.md](AGENTS.md): reglerna för den som arbetar här. Läses först.
- [MOMENT.md](MOMENT.md): varje moment med namn, vad spelaren gör, vilka filer som ritar det och adressen som startar just det momentet, till exempel `falttag.html?moment=kolera`.

## Språk

Spelet finns på svenska, engelska och spanska. Spanska är förvalt, och språket byts med flaggorna överst på första sidan (eller med `?sprak=sv`, `?sprak=en` eller `?sprak=es` i adressen). Svenskan är källan, och de två andra versionerna byggs med `node verktyg/oversatt.js`. Se [docs/SPRAK.md](docs/SPRAK.md).

## Spelsidan

Spelarna får grenen `webbsida`, där bara själva spelet ligger. Den byggs av sig själv efter varje ändring på `main`. Planer, manus, prov och verktyg stannar här i repot. Vad som stannar hemma står i `verktyg/webbsida.sh`.

## Starta spelet
Öppna `falttag.html` (eller `index.html`, som skickar dig dit). Det är krigsskärmen. Först ser du
en karta över krigsskådeplatsen, med fanor där trupperna stod vid den tid i kriget som du har nått.
Sedan kommer det enda som ska göras härnäst upp som en ruta ovanpå kartan. När ett uppdrag är över
berättar en berättare vad som hände och hur det gick i verkligheten, och sedan flyttar kartan fram
trupperna. Kartan är en lägesbild och ingen spelplan: kriget följer trädet i
[docs/KRIGETS_TRAD.md](docs/KRIGETS_TRAD.md), där det också står vad som är byggt, vad som är skiss
och vilka frågor som är öppna. Om kartan och berättaren: [docs/LAGEKARTAN.md](docs/LAGEKARTAN.md).

## Första uppdraget: resan till Chile

Direkt efter prologen kommer en resa till Chile i april 1864, sju månader före kriget. Den har en kort kärna som alltid spelas: elitstyrkan presenterar sig, ett samtal där Chiles president förklarar varje svar, Takeda på krogen och hemresan. Allt annat är inbjudningar som går att tacka nej till: tre rådgivare som ljuger, en källare i 3D, tre sjuksängar, en ångslup, en torkställning, en order, en fältövning, en vänskapsmatch och en sjöövning med bomullssäckar. Det man tackade nej till erbjuds en gång till i kriget, som ett minne från Chile, precis före det första momentet av samma slag. Resan går inte att hoppa över första gången, men ingenting i den går att misslyckas med. Se `docs/CHILE.md`.

## Sidorna (ligger i rotmappen)
| Fil | Vad |
|---|---|
| `falttag.html` | **Kriget** – navet. Fem akter, vägval, uppdrag som knackar på och sex slut. Härifrån startas slagen, marschen och Riachuelo. Börjar med kritprologen. Se `docs/KRIGETS_TRAD.md`, `docs/FALTTAGET.md` och `docs/KRITAN.md` |
| `storkarta.html` | Storkartan (äldre läge): öppen karta med provinser och månadsdrag. Hör inte längre till krigets gång |
| `diplomati.html` | Diplomati |
| `slag.html` | Slagscener (den äldre versionen, finns kvar tills Fälttåget ersätter den) |
| `teknologi_industri.html` | Teknik, industri och jordbruk |
| `elitsoldater_trupper.html` | Armérulla och specialsoldater |
| `askstenen.html` | **Elituppdraget Åskstenen** fristående: floden, djungeln, lägret, templet och närstriden. Samma uppdrag spelas inne i kriget. Se `docs/ASKSTENEN.md` |
| `elituppdrag.html` | Det äldre 3D-uppdraget. Ersatt av Åskstenen |
| `test_arena.html` | Testar närstriden fristående, utan resten av spelet (dator, med debugknappar) |
| `arkad.html` | **Arkadläget** – närstriden som eget mobilspel: 18+-varning, välj kämpe och bana, helskärm och pekknappar. Tänkt för taxikunder via QR-kod. Pissscenen spelas alltid (på sista soldaten), och allt prat är på svenska |

## Mappar
| Mapp | Innehåll |
|---|---|
| `js/state.js` | Kampanjens gemensamma speltillstånd |
| `js/data/` | Trupper, teknologi, industri/jordbruk |
| `js/falttag/` | Kriget och fälttåget: krigets träd (`ft_krig.js`), krigsskärmen, regler, AI, slagen, marschen, Riachuelo, ljud och tal. `ft_direkt.js` startar ett enda moment från adressen |
| `js/aventyr/` | Elituppdraget Åskstenen (texterna ligger i `av_manus.js`) |
| `js/pulsen*.js` | Pulsen: motorn som gissar vilken väg spelaren går och skickar besökare |
| `test/` | Provspelare som körs i Node: `node test/krig_test.js`, `node test/krig_puls_test.js`, `node test/pulsen_test.js`, `node test/askstenen_test.js`, `node test/kolera_test.js`, `node test/febrar_test.js`, `node test/moment_test.js`, `node test/eld_test.js`, `node test/chile_utfylld_test.js`, `node test/bord_test.js`, `node test/fest_test.js`, `node test/sjukhus_test.js`. I `test/webb/` ligger datorspelare som körs i webbläsaren (passagen och kanoterna). |
| `verktyg/` | `node verktyg/krigets_trad.js` skriver `docs/KRIGETS_TRAD.md` ur trädet i spelet |
| `tts/` | Röstmanuset och skriptet som gör tal med Gemini TTS |
| `js/slag/` | Slagscenernas data, geografi och grafik (äldre versionen) |
| `js/texturer/` | Berg-, djungel- och stadstexturer |
| `js/uppdrag/` | Elituppdragens världsmotor, fiender, artefakter, vapen och soldatgrupp |
| `js/narstrid/` | Närstriden (17 filer + `arkad_lage.js` och `arkad_roster.js`, som bara arkadläget använder). **`ladda_narstrid.js` är enda stället med laddordningen** |
| `js/lib/` | three.js r128 (lokal kopia, används av arkadläget) |
| `portraits/`, `assets/`, `maps/` | Bilder: porträtt, kartan `assets/karta1864.jpg` och slagkartorna i `maps/` |
| `docs/` | Anteckningar om närstriden. `ROSTMANUS_arkad.md` = repliker att spela in för arkadläget |
| `ljud/roster/` | Inspelade svenska repliker till arkadläget (mp3, filnamn enligt röstmanuset) |
| `arkiv/` | Gamla versioner som inte längre används (behålls ifall något ska plockas tillbaka) |

## Närstriden är nu en del av spelet
`elituppdrag.html`, `test_arena.html` och `arkad.html` laddar alla `js/narstrid/ladda_narstrid.js`,
så det är exakt samma stridskod i spelet och i testarenan.
Ska en ny stridsfil in: lägg den i listan i `ladda_narstrid.js`.

## Grafiken (december 2026)
Tre filer laddas sist och ger 3D-striden ett nytt utseende i alla tre sidorna:
- `elite_melee_3d_figurer.js` – kämparna: riktiga kroppar med ansikten, hår och uniformer efter porträtten,
  conquistadoren som skelett med morionhjälm, Pombero och Lobizón med päls, ny gore-rekvisita.
- `elite_melee_3d_miljo.js` – miljön: katakomber med benhus och facklor, pampas i blodröd skymning,
  ljus med skuggor, blod som lägger sig i pölar, köttbitar, benflisor, blod på kameran,
  och en kvalitetsregulator som sänker upplösning/skuggor om mobilen inte hinner med.
- `elite_melee_expertportratt.js` – målade porträtt av Dr. Claude och Prof. Gemini som blinkar och pratar.

Den gamla grafiken finns kvar i koden: tas de tre filerna bort ur `ladda_narstrid.js` ser allt ut som förut.

## Rörelserna (december 2026)

`js/narstrid/elite_melee_rorelse.js` styr hur kämparna rör sig under striden, i både 2D och 3D. Varje anfall är en liten film med nyckelbilder som är låst till stridens faser, så slaget landar exakt när skadan räknas: förväntan (kroppen laddar bakåt), snärt, träffögonblicket fryst vid hitstop, efterföljning och återhämtning. Höften flyttas och sjunker medan fötterna står kvar (benen räknas fram med IK), fötterna tar riktiga steg när man går eller knuffas, och träffarna har egna reaktioner (huvudet knycks bakåt, kroppen viker sig, snurrar runt, lyfts av en uppercut). Mellansekvenserna använder fortfarande de gamla poserna i `elite_melee_animation.js`.

- **Slag-kedja** (tryck igen inom 0,9 s): rak vänster → rallarsving → armbåge (varannan gång i ansiktet, varannan i magen) → uppercut eller skallning.
- **Spark**: framspark, och tätt efter varandra en rundspark. Står man nära (under ~142 px) blir det ett knä i magen.
- **Gómez och Villalba** sätter knät i skrevet i stället. Mot den odöda conquistadoren händer ingenting (KLONK), hon slår knät mot bäckenbenet, och Dr. Claude och Prof. Gemini kommenterar (högst tre gånger per omgång).
- Nya repliker för knät står sist i `docs/ROSTMANUS_arkad.md`.

### Pomberos rökpaus och hjältarnas personligheter (december 2026)
- **Revbenen knäcks** av med ett torrt KNAK. Pombero håller kvar sin halva och gör något olika med den varje gång: slänger den över axeln, lägger den nonchalant åt sidan, petar sig i tänderna med den, knäcker den i två till, eller använder den som pekpinne.
- **Rökpausen:** mitt i obduktionen reser han sig, knäpper ryggen, tänder en kubansk cigarr, är dryg mot liket, förklarar livets mening och sätter sig sedan ner igen. Efter pausen hittar han en strumpa och en gummianka.
- **Röst och bild håller ihop:** i arkaden väntar scenen in en inspelad replik som fortfarande spelas.
- **Personligheter** (`js/narstrid/elite_melee_personligheter.js`): Bloom sparkar en helkroppssvängande rundspark. Arandú kastar en andeförbannelse (Grepp på avstånd). Rojas drar en gammal pistol på avstånd eller kastar sand på nära håll (Grepp). Takeda blåser eld med sake (Grepp på avstånd). Gómez och Villalba vrålar och hamrar på fienden när Furia är full. Specialdragen har laddningstid.

## Röster och undertexter i arkaden (december 2026)

Karaktärerna pratar **spanska** (paraguayanskt *vos*), **El Pombero guaraní** och **Sensei Takeda japanska**. Allt de säger visas som stor, osensurerad svensk undertext längst ned (`js/narstrid/arkad_roster.js`). Dr. Claude och Prof. Gemini pratar svenska i sin egen ruta. Tills det finns inspelningar läser telefonens talsyntes upp replikerna; manuset med filnamn finns i `docs/ROSTMANUS_arkad.md`. De gamla svenska karaktärsinspelningarna ligger i `ljud/roster/svenska_karaktarer/`.

**Villalba och El Pombero** (`js/narstrid/elite_melee_villalba.js`): spelar man Villalba får Pombero-scenen ett eget slut. Hon drabbas av en oemotståndlig åtrå och bekänner den i fyra repliker med mörk baryton, han ber henne hjälpa till att leta efter spriten i stället, Prof. Gemini är tacksam för nobben, och striden börjar med att hon flyger på honom med ett flygande knä. Gómez och de manliga hjältarna får scenen som förut.

## Saknas fortfarande (koden hänvisar dit men filerna är inte uppladdade)
- Fiendebilder i `portraits/enemies/` och helkroppsbilder i `portraits/*_fullbody/`
  (används bara av de arkiverade gamla närstridsfilerna)

## Arkadläget: kortare uppmarsch, skräckgreppet och Relationspiloten
- Arkaden kör 2 soldater och sedan 2 zombiekonquistadorer (storspelet har kvar 6 + 3).
- När zombien reser sig ur mörkret bakom den sista soldaten visas en närbild: blåslaget, skräckslaget ansikte, ett skelettansikte som lyfter sig över axeln och en handskbeklädd benhand som sluter sig om ansiktet (`elite_melee_arkad_forbattring.js`).
- El Pombero läser Isabels brev och berättar att de träffades genom Relationspiloten (https://relationspiloten.pages.dev/). Därefter kan spelaren kopiera adressen, mejla den till sig själv, öppna den eller tacka nej.

## Arkadläget: capoeira, jiu-jitsu och röntgen
- Brasilianska soldater gingar i takt med berimbau och trumma (ljudet görs live i `elite_melee_arkad_fortsattning.js`) och slåss med martelo, meia-lua, au-spark och rasteira.
- Sparkar en hjältinna en soldat i skrevet en andra gång på samma fiende fäller han henne, slår armbågen i hennes ansikte (-22 HP) och hon får ett kort stunt.
- Röntgenbilderna är större och ritar riktiga skelettdelar: skalle, underkäke, revben, ryggrad, buk, bäcken, näsa och knä. De som utlöses av vanliga slag visas högst en gång per spelomgång.

### Arkad: avrättningar per hjälte
Egna slutscener (bara arkadläget, vanliga soldater): Rojas – specialstyrkans fältkanon avfyras på nära håll; Takeda – iaido; Arandú – andejaguaren Yaguareté; Bloom – spark genom tegelvägg; Gómez – jättespruta. Villalba behåller halshuggningen. Capoeiristerna får även en klappande publik. Fil: `js/narstrid/elite_melee_arkad_final.js`. Nya röstrader: `fin_*` i `arkad_roster.js` (TTS-reserv tills inspelningar finns).
