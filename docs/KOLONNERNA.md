# Slaget i kolonner: färre förband, och varje anfall ett minislag

Ett prov bredvid det vanliga Tuyutí. Samma slag, men i större skala: Paraguay har fyra kolonner i stället för tjugofem förband, och de allierade tio större förband i stället för tjugonio. När en kolonn anfaller blir det ett minislag i närbilden, där spelaren bestämmer vad kolonnens delar ska göra.

Öppna det med `falttag.html?slag=tuyuti_k`, eller under Spela fritt på krigsskärmen. Resultatet räknas inte i kriget.

## Varför

I det vanliga slaget anfaller spelaren och datorn tillsammans ungefär 136 gånger (mätt med datorn på båda sidor, 30 slag). Med närbilden påslagen blir det för många närbilder för att var och en ska betyda något. I kolonnslaget blir det ungefär 34 strider per slag, och varje strid har fler beslut.

## Kolonnen

Ett förband på kartan är en hel kolonn eller division och består av delar. Brickan visar en stapel för varje del: fotfolk som en fyrkant, rytteri som en romb, kanoner och raketer som en rund prick. Stapeln är fylld efter styrkan.

| Kolonn | Delar (styrka) |
|---|---|
| Díaz | Första linjen 10, andra linjen 9, rytteri 5, kanoner 5 |
| Marcó | Första linjen 10, andra linjen 8, rytteri 5, raketer 6 |
| Resquín (rytterikolonn) | Två linjer rytteri 10 + 10, fotfolk 6, raketer 5 |
| Barrios (kommer tur 2, trött den turen) | Första linjen 10, andra linjen 10, rytteri 5, raketer 8 |

Den friskaste linjen går alltid främst. Fiendens delar bakom linjen är okända tills man har slagits med förbandet eller förtruppen har sett dem. Då visar brickan ett frågetecken.

## Anfallsplanen

Före varje anfall väljer spelaren vad varje del utom den främsta ska göra:

- **Kanoner och raketer:** förbereda med eld, eller stå över och spara ammunitionen.
- **Andra linjen:** gå tätt efter som andra våg, eller stå i reserv.
- **Rytteriet:** gå mot flanken, eller hållas tillbaka.
- **En kolonn som står intill målet** kan gå med. Dess främsta del blir andra våg (rytteri går mot flanken), och den har sedan gjort sitt för turen.

Under planen står vad som väntas. Utsikten räknar bara med det spelaren vet. En okänd reserv, ett okänt batteri och en okänd grav finns inte med, och det står utskrivet.

## Minislaget

Skedena är närbildens (se [NARBILDEN.md](NARBILDEN.md)), med de här tilläggen:

- **Det som hålls tillbaka kan sättas in** varje gång en order ska ges.
- **Krisen.** När handgemänget står och väger eller går emot, och något hålls tillbaka, stannar striden och spelaren får frågan: sätt in reserven, eller dra tillbaka. Reserven avgör andra varvet.
- **Försvararens reserv** går in när linjen vacklar. Står den orörd tar den emot den som kommer runt flanken, och sedan är den bunden. Annars går den in i handgemänget. En reserv som har satts in står inte till buds en gång till samma tur, så den kolonn som anfaller som nummer två möter en tunnare fiende.
- **Försvararens batteri** skjuter jämsides med linjen.
- **Förföljelsen.** Rytteri som har hållits tillbaka kan sättas efter den som viker. Det kostar fienden mer, och pjäser som inte hinner undan blir tagna. Står andra fiender nära finns en risk att ryttarna rider för långt.
- **Återtåget.** Det som hålls tillbaka täcker ett återtåg: halva förlusterna, och fiendens rytteri förföljer inte. En kolonn som satte in allt och slogs tillbaka är i oordning när motanfallet kommer.

## Graven

En ruta kan ha en grav framför sig. Rytteri kommer inte över den och blir stående i elden. Fotfolk tappar farten. Spelaren känner inte till graven förrän någon har stått vid kanten.

Mallets grav vid Tuyutí fanns på riktigt, dold i högt gräs framför kanonerna. Den finns alltid i slaget. Med sex chanser på tio ligger det en grav till framför en av två andra ställningar. Det är spelets tillägg, för att spaningen ska ha ett värde också andra gången man spelar.

## Forskningen

Två saker forskas fram under Teknologi och industri och märks här. I genomgången före slaget går de att slå av och på, eftersom slaget är ett prov.

- **Förtrupp** (140 forskning): en rapport när slaget börjar. Gravarna är utmärkta på kartan, fiendens förband står inritade där de stod i natt, och man vet vad som står bakom linjerna. En gång på fyra blir några tagna. Då är rapporten tunnare: gravarna är bara troliga, och en av dem kan vara fel.
- **Hinderritt** (260 forskning, den dyraste i sin grupp): rytteriet tar graven i språnget. Några störtar. Första gången i ett slag är försvararen överrumplad, och reserven hinner inte fram.

Förtruppen har inget namn och ingen härkomst i spelet. Det är ett beslut av ägaren.

## Träningen

Efter ett slag som inte slutade i nederlag väljer varje kolonn som finns kvar en sak att öva. En kolonn kan ta fyra steg sammanlagt, högst två i samma sak, och bär dem med sig till nästa slag i kolonner.

| Område | Verkan per steg |
|---|---|
| Skytte | +1 på fotfolkets eld |
| Löpning | Halva tappet i stridsmoral av språng och flankritt. Två steg: en ruta längre på kartan |
| Bajonett och sabel | +1 när leden möts |
| Exercis | +5 stridsmoral |

## Mätt

Tal ur `test/kolonn_test.js` och ur provspel med datorn på båda sidor (100 slag per rad, där datorn för Paraguay utan att planera).

| Nivå | Nederlag | Taktisk seger | Seger eller lysande |
|---|---|---|---|
| Lätt | 21 | 20 | 59 |
| Normal | 42 | 26 | 32 |
| Svår | 56 | 17 | 27 |
| Normal med hinderritt | 36 | 17 | 47 |

Ett anfall mot en division på öppet fält som har grävt ner sig (skans 2), 300 försök per rad:

| Plan | Díaz (erfaren) | Marcó |
|---|---|---|
| Allt in | 95 % viker, vi −4,6 | 74 %, vi −5,0 |
| Reserv, rytteri mot flanken | 89 %, vi −3,8 | 67 %, vi −4,3 |
| Reserv, rytteriet hålls | 80 %, vi −3,9 | 38 %, vi −4,6 |

Mot Mallets batteri med graven: Marcó med allt in 44 %, Resquíns rytterikolonn 0 %. Med hinderritt, första gången: 100 % för båda.

En skyttegrav med skans 4 går inte att ta rakt framifrån (0 % i alla planer). Varje anfall nöter ner skansen ett steg.

## Antaganden och sådant som inte är belagt

- Kolonnernas sammansättning är ungefärlig. Källorna är inte överens: Wikipedia ger Marcó som reserv med 48 kanoner, ABC Color ger honom åtta bataljoner i ett frontalanfall.
- Att försvararens reserv tar emot den som kommer runt flanken är spelets modell, inte en uppgift om hur slaget gick.
- Den andra graven är påhittad, som det står ovan.
- Träningens fyra områden och deras tal är valda för spelets skull.

## Det som inte är gjort

- Fiendens anfall visas med den vanliga snabba animationen på kartan, inte i närbild, och spelaren gör inga val som försvarare.
- Datorn väljer alltid samma plan (allt in) och förföljer alltid.
- Rösterna i genomgången saknas för det här slaget.
- Bara Tuyutí finns i kolonnskala.
- Inget är provat på en riktig telefon.

## Filer

| Fil | Vad |
|---|---|
| `js/falttag/ft_kolonn.js` | Regler: delarna, anfallsplanen, minislaget in och ut, gravar, förtruppens rapport, träningen |
| `js/falttag/ft_kolonn_ui.js` | Anfallsplanen, rapporten, forskningsknapparna i genomgången, skyltarna på kartan, träningen efter slaget |
| `js/falttag/ft_drabbning.js` | Minislagets skeden: reserven, krisen, försvararens reserv och batteri, graven, förföljelsen |
| `js/falttag/ft_narbild.js`, `ft_narbild_ui.js` | Bilden och frågorna |
| `js/falttag/ft_enheter.js` | Kolonnens bricka på kartan |
| `js/falttag/ft_scen.js` | Slaget `tuyuti_k` |
| `js/data/data_teknologi.js` | Förtrupp och Hinderritt |
| `test/kolonn_test.js` | Proven |
