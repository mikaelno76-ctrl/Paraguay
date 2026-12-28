# Samtalet med Mitre i Yataytí Corá (fråga 3)

Akt II, 12 september 1866. Beslutat och **byggt den 28 december 2026**.

## Så ska det fungera

Spelaren väljer själv: **färdiga repliker** eller ett **riktigt AI-samtal** i flera rundor. Båda sätten har samma tre utgångar.

**Svårighet:** extremt svårt. Att övertyga Mitre om att fred är det enda rätta ska vara en högoddsare, som det hade varit på riktigt.

Den som tänker efter förstår att Mitre redan har lovat sina allierade att inte sluta fred på egen hand. Målet är därför inte att få fred. Målet är att få honom att vilja ha den.

| Utgång | Vad som händer |
|---|---|
| Han vill inte | Misslyckat. Samtalet leder ingenstans, som i historien. |
| **Han vill, men lovar ingenting** | **Lyckat.** Bättre förutsättningar senare. Vägen till en andra konferens kan öppnas. |
| Han lovar fred | Misslyckat. Han har brutit löftet till sina allierade, och det leder till en kupp. |

### Kuppen
Brasilien och Coloradopartiet i Uruguay iscensätter en statskupp mot Mitre, och den lyckas. Argentina får en regering som stöds av Brasilien och Uruguay. Den tillsattes för att fortsätta kriget och viker inte en millimeter.

Freden med Argentina är då stängd. Den diplomatiska vägen är förlorad om spelaren inte får med sig vartenda litet land: Bolivia, Peru, Chile och Ecuador. Det ska vara svårt.

### Rättvist AI-samtal
Mitre får inte vara för snäll.

## Claudes förslag (godkända)

- **Reglerna avgör, inte humöret.** AI:n spelar Mitre, men en separat bedömning med fasta kriterier avgör utgången efteråt och talar om varför. Hövlighet räcker inte. Det som väger är argument som gäller Mitres egna problem: förlusterna, provinserna, pengarna och eftermälet.
- **Ledtråden.** Tidigt nämner Mitre ett papper han har skrivit under. Mer än så får spelaren inte.
- **Frestelsen.** Pressad tillräckligt hårt börjar Mitre ge efter. Den som är på väg att vinna för mycket ska kunna märka det och backa.
- **Flores är där.** Uruguays ledare kommer till mötet, blir utskälld av López och rider därifrån. Det hände på riktigt, och i spelet är det han som sätter kuppen i rörelse.
- **Slutet finns redan.** Den som får med sig alla fyra länderna hamnar i det slut där Bolivias, Perus, Chiles och Ecuadors fanor kommer över kullen.
- **Pampan.** Efter kuppen blir uppdraget Ner till pampan viktigare, eftersom Varelas uppror då riktas mot kuppregeringen.

## Fakta

- Artikel 6 i trippelalliansens fördrag förbjöd separata fredsförhandlingar och krävde att Paraguays regering först störtades.
- Flores var med i början av mötet och drog sig undan sedan López pekat ut honom som krigets orsak.
- López och Mitre skålade i konjak och bytte ridspön.
- Mitre gick till mötet fast den brasilianske kejsaren hade gett order om att inte förhandla. Under samtalet höll han ändå fast vid fördraget, som krävde att López lämnade Paraguay. López vägrade.
- López erbjöd Argentina land på goda villkor, i en uppgörelse utan Brasilien. Det räckte inte.
- Efter Curupayty krävde argentinska liberaler en förhandlad fred. Amerikanska diplomater skrev 1867 att folket var trött på kriget, men att Mitre och Brasilien stod orubbliga.
- Historikern María Victoria Baratta (Estudios Paraguayos, 2022) menar att Mitre var nästan bakbunden mellan kejsarens och marskalkens ytterlighet. Han kunde ha erbjudit mer, men López hade knappast gått och Pedro II hade knappast slutat kriga.
- Kuppen är påhittad och ska märkas *vad om*.
- Förväxlingsrisk: även de argentinska upprorsmännen 1866–1867 kallades colorados, men de var emot kriget. Skriv alltid ut "Coloradopartiet i Uruguay".

## Så blev det byggt

- **Flores först.** Uruguays ledare är med i början, och den rundan spelas alltid med färdiga val. Sedan väljer spelaren färdiga repliker (åtta rundor) eller ett fritt samtal (åtta turer) där en AI spelar Mitre.
- **Domaren.** Efter ett fritt samtal läser en separat bedömning hela samtalet och sätter 0 till 2 på sju saker: Argentinas förluster, oron i provinserna, skulderna, eftermälet, att Brasilien växer sig för starkt, ett verkligt erbjudande, och respekt för att Mitre är bunden av sitt ord. Hot, skuldbeläggning och smicker drar ifrån. Summan måste nå 10 för att Mitre ska vilja ha fred. Ett löfte räknas bara om spelaren krävde det och Mitre gav det. Går bedömningen inte att nå tar en enklare nyckelordsdomare över.
- **Ledtråden, konjaken och frestelsen** finns med. Frestelsen kommer bara när Mitre redan lutar åt fred, och den som pressar vidare där får sitt löfte, och sin kupp.
- **Tre utgångar:** han vill inte (taktisk seger), han vill men lovar ingenting (seger) och han lovar (nederlag, flaggan `kupp`, och Flores rider till Rio). Den som lämnar samtalet mitt i får en fråga först, och sedan räknas det som att han inte vill.
- **AI:n** nås genom `FT.Hjarna`: i Claude-artefakten utan nyckel, annars med egen nyckel. Finns ingen AI går de färdiga replikerna alltid att spela.
- **Inte prövat:** AI-samtalet har bara körts mot färdigskrivna provsvar, aldrig mot en riktig modell. Hur snäll eller sträng Mitre blir i verkligheten återstår att se.

Filer: `ft_prat_data.js` (texterna och domarens kriterier), `ft_prat.js` (samtalsmotorn och scenerna) och `ft_hjarna.js`.

## Att lösa

- Fördragen med de fyra länderna finns i dag bara i hela spelet, inte i artefakten. Det hänger ihop med fråga 28.

# Freden med Argentina (fråga 4)

Slutet av 1866. Nås bara om Mitre vill ha fred efter Yataytí Corá och spelaren sedan vinner vid Curupayty. Beslutat och **byggt den 28 december 2026**.

Mitre kommer tillbaka med fullmakt att förhandla för Argentina ensamt. Spelaren har tre saker att lägga på bordet:

1. Omstritt land, som Misiones.
2. Fri sjöfart på floden.
3. Att López själv avgår, alltså den spelaren spelar åt.

- Det tredje är det enda som säkert övertygar Mitre.
- Den som vill behålla López måste betala med land och flod, ha sparat mycket diplomati och förhandla nästan felfritt.
- Gratis blir freden aldrig.
- Ger spelaren bort land blir kartan mindre i slutet, och folket minns det.

**Varför så svårt?** En seger så tidigt blir som skolmatt i schack: man vill hinna spela också. Den här vägen är en fjäder i hatten för den som har fastnat för spelet och vill vinna på alla sätt som går.

## Så blev freden byggd

- Mitre skickar ett sändebud med fullmakt. Först fyra rundor, eller sex fria turer med AI, som avgör hur väl förhandlingen går. Sedan läggs buden på bordet: land (inget, Misiones, eller Misiones och Chaco ner till Pilcomayo), flod (inget, fri sjöfart för argentinska fartyg, eller för alla flaggor och kedjan vid Humaitá borta) och marskalkens avgång.
- **Kravet** är tio poäng, minus kredit för sparad diplomati, Varelas uppror, en lysande seger vid Curupayty och en väl förd förhandling. Lägst tre. Land ger upp till fyra, flod upp till tre och avgången tolv. Avgången räcker alltså alltid ensam, och den som vill behålla López måste ha nästan allt annat på sin sida.
- **Utgångar:** freden håller och López sitter kvar (lysande seger), freden håller och López avgår (seger), eller ingen fred (nederlag, och kriget går vidare). Slutskärmen för Bordet 1866 säger vad spelaren lade på bordet.
- I provspelarna når en skicklig diplomat bordet 1866 i ungefär fyra krig av tio.
