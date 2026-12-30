# Resan till Chile: spelets första uppdrag och dess övning

April 1864, sju månader före kriget. Spelaren rider över Anderna med elitstyrkan för att tala med Chiles president José Joaquín Pérez. Resan kommer direkt efter prologen och går inte att hoppa över första gången. Den finns av två skäl:

1. Spelet består av många olika sorters moment, och den som kommer till ett nytt ska redan ha prövat något liknande, med någon bredvid som förklarar.
2. Chile och Takeda får en plats i berättelsen. Takeda sluter sig till styrkan på en krog i Valparaíso.

Ingenting på resan går att misslyckas med. Varje övning går att göra om, och den som inte klarar den kommer vidare ändå.

## Delarna

| Nr | Del | Vad den lär ut | Var det kommer igen i kriget |
|---|---|---|---|
| 1 | Över bergen, och samtalet med presidenten | Fyra frågor med tre svar var. Efter varje svar säger presidenten varför det var bra eller dåligt. | Samtalen med Mitre, sändebuden och natten i tältet, där ingen förklarar |
| 2 | Tåget till Valparaíso | Berättelse | |
| 3 | Ångslupen Copihue | Städa innan maskinen startas (tre saker), och hitta tre fel på ljudet under en kort provtur | Maskinrummet på Yberá |
| 4 | Stranden | Berättelse | |
| 5 | Torkställningen | Bygg en ställning steg för steg och prova den med blöt tvätt | Verkstaden i lägret |
| 6 | Krogen i gränden | Takeda bjuder på sake. Den som ser efter hur främlingen gör häller upp åt honom först. | |
| 7 | Rådgivaren | Presidentens sekreterare tar spelaren åt sidan: en order ska säga vad, var och när (eller i vilken ton), vad som inte får göras, och vad som gäller om det går fel. Spelaren skriver en lapp till ett sändebud och en order till en officer. Det som saknas fyller mottagaren i själv, och det hörs i hans rapport. | Ordern till den andra kolonnen, sändebuden, AI-amiralen och ordern på däck vid kanoterna |
| 8 | Playa Ancha | Berättelse | |
| 9 | Fältövningen | Ett litet slag med lösa skott: välj förband, flytta, anfall, avsluta turen, ta kullen | Slagen |
| 10 | Bukten | Berättelse | |
| 11 | Bomullssäckarna | Maipú mot Esmeralda: telegraf, roder och bredsidor. Först till sex träffar. | Resan nerför floden och sjöslaget vid Riachuelo |
| 12 | Avskedet och vägen hem | Berättelse, och ett kort med det man har lärt sig | |

**Rådgivaren** (`ft_chile_order.js`, skaparens idé): fyra led per order. En AI avgör vilka led som står i texten när en sådan finns (`FT.Hjarna`), annars nyckelord. Det finns en genomtänkt och en hastig färdig order för den som inte vill skriva, och ordern går att skriva om. Övningen ger inget betyg. Sekreteraren Evaristo Rencoret och kapten Urrutia är påhittade.

Var spelaren står sparas efter varje del (`falttag_chile_v1`). Den som lämnar resan ser knappen "Fortsätt resan" på krigsskärmen. När resan är gjord en gång går den att hoppa över i nästa krig. Under Spela fritt finns resan med en meny där man väljer var den börjar.

## Vad resan ger

- Ett gott samtal med presidenten (minst sex av åtta poäng) ger en poäng i Diplomati.
- En torkställning som håller sparas som ritning i verkstaden, om det inte redan finns en bättre.
- Övningarna räknas inte i kriget och inte i Pulsen.

## Så är det byggt

| Fil | Innehåll |
|---|---|
| `js/falttag/ft_chile_manus.js` | All text. Vem som talar står som märke först i stycket (P: presidenten, T: Tomás, R, B, V, G, K). |
| `js/falttag/ft_chile_rit.js` | De nio platserna, målade på duken |
| `js/falttag/ft_chile.js` | Gången: berättelsedelarna (FT.Mo.Saga) och starten av övningarna |
| `tts/tillagg_chile.js`, `tts/spanska/del11.json` | Röstmanuset: 140 stycken på spanska |
| `test/chile_test.js` | Att manuset hänger ihop, att övningarna alltid tar slut och att de riktiga momenten är orörda |

Övningarna körs i de riktiga momenten, i ett övningsläge som bara slås på härifrån:

- `FT.MaskinUI.starta(klar, { ovning })` och `FT.Maskin.nytt({ ovning: true })`: tre saker att städa, tre fel i fast ordning, fyrtio minuters provtur. Åtgärdar spelaren inte ett fel griper Tomás in, och pannan kan inte sprängas.
- `FT.TorkUI.oppna(klar, { ovning })`: tomt ritbord, tips som följer det som byggs, och efter två ras går det att gå vidare ändå.
- `FT.UI.ovning('ovning', { … })` med scenariot `FT.SCEN.ovning`: två chilenska sidor (`cl` blå, `cr` röd), sex turer, en kulle att ta.
- `FT.SjoUI.ovning({ … })` och `FT.Sjo.nyOvning()`: kartan `FT.Sjo.KARTA_BUKT`, två fartyg, träffar räknas och ingenting skadas. Kartan byts tillbaka till Riachuelo när övningen lämnas.

## Historia och påhitt

Historia: Pérez var president 1861–1871, hade varit diplomat i Förenta staterna, Frankrike och Buenos Aires, och tog tidningarnas satir med gott humör. Järnvägen mellan Santiago och Valparaíso invigdes i september 1863. Spanien tog Chinchaöarna från Peru den 14 april 1864. Korvetten Esmeralda var Chiles enda riktiga krigsfartyg, och Arturo Prat var sexton år och kadett ombord. Fregattkapten Juan Williams Rebolledo förde Esmeralda när kriget mot Spanien kom 1865; att han gjorde det redan i april 1864 är ett antagande.

Påhitt: gudsonen Tomás och hans ångslup, övningarna på Playa Ancha och i bukten, och allt som sägs. Det är osäkert om någon av Pérez söner levde 1864, och därför är Tomás en gudson och inte en son.

## Inte gjort

- Rösterna är inte inspelade. Styckena ligger i `docs/tal/voicestudio_tillagg.md`.
- Närstriden har ingen övning här.
- Ljudet och en riktig telefon är inte provade.
