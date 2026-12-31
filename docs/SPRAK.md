# Språken: svenska och spanska

Spelet visas på **spanska** om inget annat är valt. `?sprak=sv` i adressen ger svenska, `?sprak=es` ger spanska, och valet sparas i webbläsaren. En framtida språkknapp behöver bara anropa `SPRAK_VALJ('sv')` eller `SPRAK_VALJ('es')`.

## Så hänger det ihop

- **Svenskan är källan.** All kod och alla texter skrivs i `js/` och i html-filerna, som förut.
- **`sprak/es.json`** är ordboken: svensk text → spansk text. `sprak/es_kort.json` har korta ord och ändelser som betyder olika saker i olika filer.
- **`node verktyg/oversatt.js`** bygger `es/js/` (samma filer med spanska texter), `es/js/sidor.js` (sidornas fasta text) och `ljud/tal/textindex_es.json` (så att rösterna hittas på de spanska texterna). Ändra aldrig i `es/` för hand.
- **`js/sprak.js`** laddas först på varje sida och väljer språk. Sidorna laddar sina skript med `SKRIPT('js/…')`, som hämtar dem ur `es/js/` på spanska. `js/lib/` är gemensam.

## Efter varje ändring i js/ eller i en html-fil

1. Kör `node verktyg/oversatt.js`. Annars syns ändringen bara på svenska.
2. Står det att något saknas: `node verktyg/oversatt.js --brist` skriver ut texterna. Lägg dem i `sprak/es.json` och kör igen.
3. Kör `node test/spanska_test.js`. Det faller om `es/` är äldre än `js/`.

En text som är inspelad måste ha samma ord som inspelningen (`tts/manus.json`), annars blir den stum.

## Språket

- Spanskan är sydamerikansk. Berättaren och knapparna säger **tú**, personerna säger **usted** till spelaren, och flera tilltalas **ustedes**. El Pombero, Villalba och de andra i arkadläget säger **vos**.
- slag = batalla, elitstyrkan = la tropa de élite, tält = carpa, torkställning = tendedero, skans = trinchera, höjd = loma, träsk = estero, pråm med kanon = chata, sändebud = enviado, Åskstenen = la Piedra del Trueno.
- Årstider räknas som på södra halvklotet.
- Spelarens egna order tolkas med nyckelord när det inte finns någon AI. De tolkarna har en egen spansk lista: `ft_officer.js`, `ft_bord_logik.js`, `ft_chile_order.js` och `ft_prat.js`.

Ingen med spanska som modersmål har läst igenom översättningen än.
