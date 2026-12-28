# Humaitá: passagen, kanoterna och festen (fråga 7, 8 och 9)

Akt III, februari till augusti 1868. Beslutat och **byggt den 28 december 2026**.

## Fråga 7: Passagen, 19 februari 1868

Ett eget moment, som strandkanonerna i resan nerför floden fast från andra hållet. Nu står spelaren på stranden.

- Natt. Skeppen syns bara när kanonerna blixtrar.
- Kulorna studsar mot pansaret, så skeppen går inte att sänka. Man kan skjuta av surrningarna mellan dem, träffa kanonluckorna och hålla dem kvar framför kedjan så länge den håller.
- Betyget är hur många som kommer förbi.
- Ett skepp som skjuts loss driver nedströms, och det leder vidare till kanoterna.

## Fråga 8: Kanoterna, 2 mars 1868

Ett eget moment, inte ett vanligt slag. Skaparens idé: de som har de sämsta vapnen och inget skydd alls, flodens ursprungsfolk i kanoter, är de enda som klarar av Brasiliens mest avancerade skepp. Kontrasten är hela poängen. Det ska inte ligga för långt från vad som hade kunnat hända.

### Claudes förslag (godkända)

- **Payaguá vid paddlarna.** Flodens kanotfolk var framför allt payaguá, inte guaraní. Låt payaguá styra kanoterna och guaraníspråkiga soldater äntra. Folken var gamla fiender, och nu sitter de i samma båt.
- **De segrar med floden, inte med våld.** Kanoterna glider ner förklädda till flytande öar av vattenväxter. Man får bara paddla när ingen ser, annars måste man driva med strömmen.
- **Repet.** Kanoterna går två och två med ett rep mellan sig. Fastnar repet i fören svänger strömmen in en kanot på varje sida.
- **Ombord.** Besättningen stänger luckorna, och järnet går inte att slå in. I verkligheten tog anfallet slut där, när de andra skeppen sköt rent däck. I spelet vinner den som i stället kapar ankaret och låter strömmen föra bort skeppet från de andra innan de hinner fram.
- **Människor, inte magi.** De ska vinna för att de kan floden bättre än någon annan. Någon av dem ska ha ett namn och en egen replik.

### Teknik ur forskningsträdet

Skaparens idé: den som har samlat på sig teknik med blod, svett och tårar ska ha nytta av den här. Särskilt de som blandar modern teknik med gammal guaranikunskap.

**Blockbågen** (`ybycui_compound_bows`) ger ett eget skjutmoment. Männen sitter dolda under grenarna i kanoterna. Gevär går inte att använda, för då vaknar hela floden. Bågen är ljudlös, och varje vakt som faller är en färre att möta med kniv ombord.

Fler ur trädet (Claudes förslag, byggda men inte godkända än):

| Teknik | Vad den ger |
|---|---|
| Ka'aguy Póra (`guarani_shadow_doctrine`) | Man hör var vakterna går, och fågelläten samordnar kanoterna. |
| Blockbågen (`ybycui_compound_bows`) | Skjutmomentet. Få pilar. En vakt som faller i vattnet plaskar, så ögonblicket måste väljas. |
| Curare (`botanical_curare_alchemy`) | Vakten hinner inte ropa. |
| Takedas stål (`takeda_tamahagane_blades`) | Lättare i närstriden ombord. |
| Stångtorpeder (`spar_torpedoes`) | En högljudd utväg: skeppet sänks i stället för att tas. |

Ingen teknik krävs. Utan dem blir det svårare, inte omöjligt.

## Fråga 9: Festen som inte finns, 24 juli 1868

Ett reträttmoment. Fästningen svälter och ska utrymmas i hemlighet, på López födelsedag.

- Spelaren får en nästan tom fästning att verka full. Eldar ska brinna, musik ska spela och en kanon ska smälla ibland, medan folket smyger ut över floden.
- Var och en som skickas i säkerhet är en mindre som håller elden vid liv.
- Betyget är hur många som kommer över innan bluffen spricker.
- Det slutar stilla på Isla Poí: en brasiliansk fältpräst vädjar till de sista att ge sig, och de blir omhändertagna.

## Fakta

- Kanoterna gick två och två, förklädda med grenar. Av 24 kanoter nådde 14 fram till Lima Barros och 8 till Cabral, och männen kom upp på däck. Besättningarna höll ut inne i skeppen tills andra fartyg kom till hjälp. Anfallet misslyckades.
- Ett nytt försök gjordes den 9 juli 1868 mot Barroso och Rio Grande. Det misslyckades också.
- De som äntrade kallades bogavantes och var utvalda soldater som kunde simma. Källorna säger inget om att de var ursprungsfolk. Den delen är vår egen diktning, och segern ska märkas *vad om*.
- Payaguá behärskade floden i över tvåhundra år. De kallade sig troligen Evueví, vattenfolket. Floden, och därmed landet, kan ha fått sitt namn efter dem.
- Den 24 juli 1868 var de sista över floden på eftermiddagen utan att belägrarna hade märkt något. Den 5 augusti gav sig överste Martínez med drygt 1 300 man, kvinnor och barn vid Laguna Verá.
- Blockbågen med trissor uppfanns på 1960-talet. I forskningsträdet är den en medveten hybrid.
- Lyckas äntringen har Paraguay egna pansarskepp, och trädet går till Andra Riachuelo.

## Så blev det byggt

### Passagen (`ft_passagen.js`)
- Stranden ses från sidan i mörkret. Tre par kommer uppför floden: Barroso och Rio Grande, Bahia och Alagoas, Tamandaré och Pará. Fyra batterier svarar: Maestranza, Londres, Tacuarí och Cadenas. Man trycker där man vill träffa, och närmaste laddade pjäs skjuter. Två lysraketer visar skeppen en stund.
- Kulorna studsar mot pansaret. Det som går att träffa är trossarna mellan skeppen (två träffar var), styrhytten, skorstenen och kanonportarna. Kedjan håller dem kvar en stund men slits.
- **Betyget** är hur många som kommer förbi: högst ett ger lysande seger, två seger, tre eller fyra taktisk seger. I verkligheten kom alla sex förbi.
- En monitor som skjuts loss driver nedströms, och då börjar kanoterna med ett ensamt skepp.
- **Svårigheten är inställd med en datorspelare**, inte med människor (`test/webb/passagen_bot.js`): den som träffar 15 procent av skotten släpper förbi drygt fem skepp, 28 procent ger knappt fyra, 47 procent knappt två och 65 procent inget. På en liggande telefon är det något lättare.

### Kanoterna (`ft_kanot_logik.js`, `ft_kanoter.js`)
- **Floden:** man håller för att paddla i sidled, men aldrig i lyktornas sken. Vaktbåtar, drivved och sidoström. Bland riktiga flytande öar syns man inte. Stäven ska hamna mellan de två kanoterna, annars driver man förbi.
- **Bågen** (bara med blockbågen): fyra pilar, och man skjuter den vakt som ingen annan ser. Med curare ropar han inte.
- **Ombord:** männen fördelas på vakterna, luckorna, ankaret och paddlarna. Klockan börjar gå när den första mannen har fått sin plats. Kapas ankaret tar strömmen skeppet bort från de andra. Med stångtorped kan man sänka det i stället, och det ger taktisk seger.
- Cuatí (payaguá) och kapten Genes har egna repliker.
- **Provspelare** (`node test/kanot_test.js`): sexton man mot sex vakter vinner nästan alltid, tolv mot sex i fyra fall av fem, åtta mot sex i ett av tjugo. Den som glömmer luckorna förlorar nästan alltid.

### Festen (`ft_fest_logik.js`, `ft_festen.js`)
- 3 000 människor i grupper om 25. Fyra sysslor håller bluffen vid liv: eldarna, musiken, kanonerna och vaktposterna. Storbrasor, halmgubbar och luntor gör att färre behövs.
- Belägrarnas kikare sveper över vallen, och deras tro på att fästningen är full sjunker när eldar slocknar och musiken tystnar. Vid gryningen är det slut.
- **Betyget:** minst 97 procent över floden och minst 80 procent fram genom träsken ger lysande seger, 92 procent seger och 75 procent taktisk seger.
- **Provspelare** (`node test/fest_test.js`): den som inte rör något får över 2 525 (taktisk seger). Den som skickar alla till båtarna på en gång får över 450. Den som bygger först och släpper sedan får över alla.

**Inte prövat:** ingen människa har spelat momenten än, och inget av ljudet har hörts. Svårigheten i passagen och på floden kan behöva ändras när någon har prövat.
