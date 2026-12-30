# Resan till Chile: spelets första uppdrag och dess övning

April 1864, sju månader före kriget. Spelaren rider över Anderna med elitstyrkan för att tala med Chiles president José Joaquín Pérez. Resan kommer direkt efter prologen och går inte att hoppa över första gången. Den finns av tre skäl:

1. Elitstyrkan får presentera sig innan spelaren ska bry sig om den.
2. Chile och Takeda får en plats i berättelsen. Takeda sluter sig till styrkan på en krog i Valparaíso.
3. Spelet består av många olika sorters moment, och den som vill kan pröva vart och ett här först, med någon bredvid som förklarar.

Ingenting på resan går att misslyckas med. Varje övning går att göra om, och den som inte klarar den kommer vidare ändå.

## Kort kärna, och övningarna som inbjudningar

Så här valde skaparen den 30 december 2026, efter att två påhittade utvecklare hade sagt sitt (se [TUTORIAL_TVA_SKOLOR.md](TUTORIAL_TVA_SKOLOR.md), val C):

- **Kärnan spelas alltid.** Åtta berättelsedelar: elitstyrkan, samtalet med presidenten, tåget, stranden, krogen med Takeda, Playa Ancha, bukten och hemresan. Den som tackar nej till allt annat har läst ungefär 2 650 ord, vilket är knappt tjugo minuter i uppläsningstakt.
- **Varje övning är en inbjudan.** Värden frågar, och spelaren svarar ja eller nej. Nio inbjudningar. Den som tackar ja till alla är borta ungefär en timme.
- **Det man tackade nej till kommer tillbaka som ett minne.** En övning som spelaren aldrig har gjort erbjuds en gång i kriget, precis före det första momentet av samma slag. En knapp spelar minnet, och den som inte trycker går bara vidare.

Tiderna är uppskattade ur textmängden och ur hur långa övningarna är. Ingen har spelat resan med klocka.

## Delarna

Fetstil är kärnan. *Ny* är det som kom till i december 2026.

| Nr | Del | Vad den är | Minuter |
|---|---|---|---|
| 1 | **Elitstyrkan** *(ny)* | Lägret i Cerro León, mars 1864. López har valt ut fem personer själv. De stiger fram en i taget med porträtt, röst och en rörlig bild av det de är bäst på: Rojas med sabeln, Bloom med ett kanonrör över huvudet, Gómez som förbinder, Villalba som skjuter tre flaskor, Arandú med pipa och skallra. Sist uppdraget: de gör det ingen annan gör. | 4 |
| 2 | **Över bergen, och samtalet med presidenten** | Fyra frågor med tre svar var. Efter varje svar säger presidenten varför det var bra eller dåligt. | 5 |
| 3 | Rådgivarna som var tjuvar *(ny, inbjudan)* | Presidentens snusdosa har varit borta, och tre rådgivare säger var de var. Tre varv: i det första får man bara lyssna, i det andra ber man dem berätta från slutet, i det tredje ställer man en enda rak fråga. I varje varv pekar spelaren ut den som ljuger, och efteråt säger de själva vad som avslöjade dem. | 5 |
| 4–5 | Källaren under La Moneda *(ny, inbjudan)* | Presidenten ber om en flaska vin. Första person i 3D: gå in med lykta och krita, hitta vinkistan längst in, och hitta ut igen sedan facklorna har slocknat. Fyra vägskäl, sex kritstreck, och märken som bara finns på ett ställe. Går det för lång tid ropar Villalba och visar vägen. Efteråt säger presidenten något om hur det gick. | 5 |
| 6–7 | Tre sängar *(ny, inbjudan)* | Presidentens läkare tar med sig Gómez till sjukhuset San Juan de Dios. Tre sjuka: lyssna, se efter och slå upp i läkarboken vad det är. Sedan tre ställen där många har blivit sjuka på en gång: stäng brunnen, koka kläder och sängkläder, eller flytta till torr mark. Sex frågor, och fel svar förklaras. | 6 |
| 8 | **Tåget till Valparaíso** | Berättelse. Slutar med att gudsonen Tomás inte får igång sin ångslup. | 1,5 |
| 9 | Ångslupen Copihue *(inbjudan)* | Städa innan maskinen startas, och hitta tre fel på ljudet under en kort provtur. | 5 |
| 10 | **Stranden** | Berättelse. Tomás ramlar i vattnet, och rocken måste bli torr. | 1 |
| 11 | Torkställningen *(inbjudan)* | Bygg en ställning steg för steg och prova den med blöt tvätt. | 3,5 |
| 12 | **Krogen i gränden** | Takeda bjuder på sake. Den som ser efter hur främlingen gör häller upp åt honom först. | 4 |
| 13 | Rådgivaren *(inbjudan)* | Presidentens sekreterare förklarar vad en order måste innehålla. Spelaren skriver en lapp till ett sändebud och en order till en officer. Det som saknas fyller mottagaren i själv, och det hörs i hans rapport. | 5,5 |
| 14 | **Playa Ancha** | Berättelse. Två chilenska styrkor ska öva med lösa skott. | 1 |
| 15 | Fältövningen *(inbjudan)* | Ett litet slag: välj förband, flytta, anfall, avsluta turen, ta kullen. | 5 |
| 16–17 | Bloom mot Mardones *(ny, inbjudan)* | Presidentens livvakt vill pröva Bloom. En vänskapsmatch i närstridens motor: gå, blockera, slå, sparka, greppa. Inget blod, inga vapen, ingen röntgen och ingen avrättning. Förmiddagsljus och hav i stället för närstridens röda skymning och grav. | 3 |
| 18 | **Bukten** | Berättelse. Lunch, och sedan ner till fartygen. | 2 |
| 19 | Bomullssäckarna *(inbjudan)* | Maipú mot Esmeralda: telegraf, roder och bredsidor. Först till sex träffar. | 4,5 |
| 20 | **Avskedet och vägen hem** | Presidenten räknar upp det man faktiskt gjorde. Hemma i Asunción står en rad för varje sak man lärde sig. | 1,5 |

## Hur en inbjudan går till

Texten står i `C.BJUD` i `ft_chile_manus2.js`.

- **Fem inbjudningar har en egen bild med frågan:** rådgivarna, källaren, tre sängar, rådgivaren (på ett blad, utan bild) och matchen. De flesta raderna i frågan är lånade ur delen som följer, så den som tackar ja får inte höra dem två gånger.
- **Fyra ställs med två knappar i slutet av delen före:** ångslupen ("Låt Tomás försöka själv"), torkställningen ("Låt Gómez bygga den"), fältövningen ("Låt översten föra de blå") och bomullssäckarna ("Låt Bloom föra Maipú").
- **Berättelsen efter ett nej förutsätter inte att övningen gjordes.** Tomás får igång slupen själv, Gómez bygger ställningen, översten tar kullen på tredje försöket.
- **Avskedet** räknar upp det spelaren gjorde. Den som gjorde de fyra gamla övningarna och inget annat får den gamla meningen ordagrant. Den som tackade nej till allt får höra att det också är ett sätt att resa.

## Minnena i kriget

Tabellen står i `ft_krig_ui.js` (`CHM`). Minnet spelas i fritt läge och räknas inte i kriget.

| Övning | Erbjuds som minne före |
|---|---|
| Rådgivaren och ordern | Ordern till major Duarte eller överstelöjtnant Estigarribia, den som kommer först |
| Ångslupen, bomullssäckarna | Riachuelo |
| Torkställningen | Ilmarschen mot Paysandú |
| Fältövningen | Det första slaget som spelas på kartan: Estero Bellaco, Tuyutí, Driv dem i floden eller Curupayty |
| Tre sängar | Koleran |
| Källaren, Bloom mot Mardones | Uppdraget Åskstenen |
| Rådgivarna som var tjuvar | Uppdraget Den skumma typen i hamnen |

Ett minne börjar med en bild och en rad ("Santiago, april 1864. Du minns …") och spelar sedan övningen som på resan. Vilka övningar spelaren har gjort någon gång sparas i webbläsaren (`falttag_chile_ovat`), så att ett minne inte erbjuds den som redan har övat, på resan eller i ett tidigare krig.

Matchen mot Mardones erbjuds när uppdraget Åskstenen börjar, och inte precis före närstriden vid altaret. Åskstenen spelas i en följd, och ett minne mitt i den hade krävt en större ombyggnad.

## Vad resan ger

- Ett gott samtal med presidenten (minst sex av åtta poäng) ger en poäng i Diplomati.
- En torkställning som håller sparas som ritning i verkstaden, om det inte redan finns en bättre.
- Övningarna räknas inte i kriget och inte i Pulsen.

Var spelaren står sparas efter varje del (`falttag_chile_v1`, med versionen 2 inuti, så att en sparpunkt från den gamla resan inte pekar fel). Den som lämnar resan ser knappen "Fortsätt resan" på krigsskärmen. När resan är gjord en gång går den att hoppa över i nästa krig. Under Spela fritt finns resan med en meny där man väljer var den börjar.

## Så är det byggt

| Fil | Innehåll |
|---|---|
| `js/falttag/ft_chile_manus.js` | Texten till de tolv gamla delarna. Vem som talar står som märke först i stycket (P: presidenten, T: Tomás, R, B, V, G, K). |
| `js/falttag/ft_chile_manus2.js` | Texten till de nya delarna, inbjudningarna (`C.BJUD`), avskedet, kortet hemma och listan över alla tjugo delar |
| `js/falttag/ft_chile_rit.js` | De nio gamla platserna, målade på duken |
| `js/falttag/ft_chile_rit2.js` | Lägret i Cerro León, rådgivarnas rum och sjuksalen. Porträtten i ram, och de rörliga gestalterna i presentationen. |
| `js/falttag/ft_chile_lakare.js` | Tre sängar: de sex frågorna och läkarboken (boken hämtas ur `ft_febrar.js`) |
| `js/aventyr/av_kallare.js` | Källaren: kartan, facklorna, kritan och märkena. Körs i Åskstenens motor som ett ensamt moment. |
| `js/narstrid/arkad_ovning.js` | Vänskapsmatchen. Allt den ändrar i närstriden gäller bara medan den pågår. |
| `js/falttag/ft_chile.js` | Gången: kärnan, inbjudningarna, efterorden och minnena (`opt.minne`) |
| `js/falttag/ft_krig_ui.js` | Minnena på krigsskärmen och i uppdragskortet (`CHM`) |
| `tts/tillagg_chile.js`, `tts/spanska/del11.json`, `del13.json`, `del14.json` | Röstmanuset: de gamla delarna, presentationen och de nya delarna på spanska |
| `test/chile_test.js`, `test/chile_utfylld_test.js` | Att manuset hänger ihop, att övningarna alltid tar slut, att de riktiga momenten är orörda, att varje inbjudan tål ett nej, och att minnena pekar på moment som finns |

En övning öppnas ensam med `falttag.html?moment=chile&minne=lakare` (också `logn`, `kallare`, `maskin`, `tork`, `order`, `slag`, `vakten`, `sjo`).

Övningarna körs i de riktiga momenten, i ett övningsläge som bara slås på härifrån:

- `FT.MaskinUI.starta(klar, { ovning })` och `FT.Maskin.nytt({ ovning: true })`: tre saker att städa, tre fel i fast ordning, fyrtio minuters provtur. Åtgärdar spelaren inte ett fel griper Tomás in, och pannan kan inte sprängas.
- `FT.TorkUI.oppna(klar, { ovning })`: tomt ritbord, tips som följer det som byggs, och efter två ras går det att gå vidare ändå.
- `FT.UI.ovning('ovning', { … })` med scenariot `FT.SCEN.ovning`: två chilenska sidor (`cl` blå, `cr` röd), sex turer, en kulle att ta.
- `FT.SjoUI.ovning({ … })` och `FT.Sjo.nyOvning()`: kartan `FT.Sjo.KARTA_BUKT`, två fartyg, träffar räknas och ingenting skadas.
- `AV.starta({ fritt: true, bara: 'kallare', … })`: bara källaren, utan vapen, med egen sparpunkt.
- `AV.starta({ fritt: true, strid: true, hjalte: 'bloom', ovning: C.VAKTEN, … })` och `ArkadOvning.start`: en motståndare i chilensk uniform, närstriden utan blod, och dagsljus över bukten medan matchen pågår.

## Historia och påhitt

Historia: Pérez var president 1861–1871, hade varit diplomat i Förenta staterna, Frankrike och Buenos Aires, och tog tidningarnas satir med gott humör. La Moneda byggdes som myntverk och blev presidentens hus på 1840-talet. San Juan de Dios var Santiagos gamla sjukhus. Järnvägen mellan Santiago och Valparaíso invigdes i september 1863. Spanien tog Chinchaöarna från Peru den 14 april 1864. Korvetten Esmeralda var Chiles enda riktiga krigsfartyg, och Arturo Prat var sexton år och kadett ombord. Fregattkapten Juan Williams Rebolledo förde Esmeralda när kriget mot Spanien kom 1865; att han gjorde det redan i april 1864 är ett antagande. Paraguays armé övades i lägret vid Cerro León 1864.

Påhitt: elitstyrkan och att López valde ut den. Gudsonen Tomás och hans ångslup, sekreteraren Evaristo Rencoret och kapten Urrutia. Rådgivarna Lagos, Machuca och señora Recabarren, och att de hade varit tjuvar. Läkaren Fuenzalida. Valven under La Moneda och vinkistan. Sergeant Mardones, och översten som är gift med presidentens kusin. Övningarna på Playa Ancha och i bukten, och allt som sägs. Det är osäkert om någon av Pérez söner levde 1864, och därför är Tomás en gudson och inte en son.

De tre knepen mot lögner är förenklade. Presidenten säger själv att inget av dem är säkert.

## Inte gjort

- Rösterna till det nya är inte inspelade, men allt står i röstmanuset. `docs/tal/voicestudio_uppgradering.md` har bara det nya (189 repliker: rådgivarna, källaren, sjukhuset, matchen, inbjudningarna, minnena, avskedet, och lägerelden i Åskstenen). `docs/tal/voicestudio_tillagg.md` har allt som ännu inte är inspelat, det nya inräknat. Spanskan till det nya ligger i `tts/spanska/del14.json`.
- Spelet läser upp raderna så snart filerna finns: sagans stycken som förut, källarens repliker och rop, den sjukes ord och det man ser vid sängen, doktorns ord och raderna efter matchen. Den som svarar vid en säng avbryter uppläsningen av fallet.
- Avskedsrepliken som räknar upp vad man har gjort har röst i tre fall: allt, inget, och de fyra gamla övningarna. Andra blandningar visas som text utan röst, eftersom meningen sätts ihop efter vad spelaren valde.
- Ljudet har ingen lyssnat på, och ingen riktig telefon är provad.
- Orderövningen är inte provad med en riktig AI-modell, bara med nyckelorden.
- Ingen människa har spelat den nya resan.
