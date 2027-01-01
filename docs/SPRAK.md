# Språken: svenska, engelska och spanska

Spelet visas på **spanska** om inget annat är valt. Överst på första sidan finns tre flaggor: Sverige för svenska, Storbritannien för engelska och Paraguays flagga för spanska, med en pil som pekar på den. `?sprak=sv`, `?sprak=en` och `?sprak=es` i adressen gör samma sak, och valet sparas i webbläsaren. Flaggorna ritas av `js/sprakval.js` i elementet `<div id="sprakval">`, och en annan sida får dem med `SPRAKVAL(element)`. Själva bytet gör `SPRAK_VALJ('sv' | 'en' | 'es')`.

## Så hänger det ihop

- **Svenskan är källan.** All kod och alla texter skrivs i `js/` och i html-filerna, som förut.
- **`sprak/es.json`** och **`sprak/en.json`** är ordböckerna: svensk text → översatt text, en översättning per svensk text oavsett vilken fil den står i.
- **`sprak/es_kort.json`** och **`sprak/en_kort.json`** har korta ord och ändelser som betyder olika saker i olika filer. Se nedan.
- **`node verktyg/oversatt.js`** bygger för varje språk i `verktyg/sprak_bas.js` (`SPRAK = ['es', 'en']`): `es/js/` och `en/js/` (samma filer med översatta texter), `…/js/sidor.js` (sidornas fasta text) och `ljud/tal/textindex_es.json` och `textindex_en.json` (så att rösterna hittas på de översatta texterna). Ändra aldrig i `es/` eller `en/` för hand.
- **`js/sprak.js`** laddas först på varje sida och väljer språk. Sidorna laddar sina skript med `SKRIPT('js/…')`, som hämtar dem ur `es/js/` eller `en/js/`. `js/lib/`, bilder och ljud är gemensamma.

## Efter varje ändring i js/ eller i en html-fil

1. Kör `node verktyg/oversatt.js`. Annars syns ändringen bara på svenska.
2. Står det att något saknas: `node verktyg/oversatt.js es --brist` och `node verktyg/oversatt.js en --brist` skriver ut texterna. Lägg dem i `sprak/es.json` och `sprak/en.json` och kör igen.
3. Kör `node test/spanska_test.js` och `node test/engelska_test.js`. De faller om `es/` eller `en/` är äldre än `js/`, och det engelska provet faller om det står å, ä eller ö kvar i en text som visas.

En text som är inspelad måste ha samma ord som inspelningen (`tts/manus.json`), annars blir den stum.

## De korta orden

`sprak/<språk>_kort.json` är uppdelad per fil, och `"*"` gäller alla filer. Nyckeln avgör var ordet byts:

| Nyckel | Byts |
|---|---|
| `"text"` | hela strängen, och strängar som koden jämför med |
| `"§ord"` | ordet när strängen har blanksteg eller annat runt det |
| `"=ord"` | just den biten av en sammansatt text. Tomt värde tar bort biten |
| `"?ord"` | bara i ett villkor `a ? 'x' : 'y'` |
| `"?+ord"`, `"?-ord"` | bara i villkorets första respektive andra gren. För ord som är likadana i ental och flertal på svenska, som *argument* och *namn* |
| `"(ord"` | bara som argument i ett anrop |
| `"(1:ord"` | bara som anropets argument på den platsen, räknat från noll |
| `"nyckel:ord"` | bara som värde på den egenskapen |

Bara själva ordet byts. Blanksteg runt det står kvar, så en översättning som börjar med skiljetecken där svenskan började med ett ord behöver hela strängen som nyckel (`" kvar, och "` → `", and "`).

## Språket

- **Spanskan** är sydamerikansk. Berättaren och knapparna säger **tú**, personerna säger **usted** till spelaren, och flera tilltalas **ustedes**. El Pombero, Villalba och de andra i arkadläget säger **vos**. slag = batalla, elitstyrkan = la tropa de élite, tält = carpa, torkställning = tendedero, skans = trinchera, höjd = loma, träsk = estero, pråm med kanon = chata, sändebud = enviado, Åskstenen = la Piedra del Trueno.
- **Engelskan** är brittisk: stavning (*colour*, *manoeuvre*), datum som *24 May 1866*, decimalpunkt och tusental med komma. slag = battle, elitstyrkan = the elite squad, skans = entrenchment, träsk = marsh, pråm med kanon = barge, sändebud = envoy, jägare (caçadores) = riflemen, Åskstenen = the Thunderstone. Spanska, guaraní, portugisiska och japanska repliker står kvar som de är.
- I spanskan räknas årstider som på södra halvklotet: *hösten 1866* blir *primavera de 1866*. Svenskan och engelskan skriver som källan.
- Spelarens egna order tolkas med nyckelord när det inte finns någon AI. De tolkarna har en egen lista per språk: `ft_officer.js`, `ft_bord_logik.js`, `ft_chile_order.js` och `ft_prat.js`.

## Rösterna

Alla inspelade röster är på spanska (och guaraní, portugisiska och japanska där personerna talar så). På svenska och engelska hörs alltså spanska röster till översatt text. Av 1 424 inspelade repliker hittas 1 405 på engelska. De som är stumma på engelska är två mycket korta repliker, några sammansatta repliker under kanotnatten och ett par berättarslut.

Ingen med spanska eller engelska som modersmål har läst igenom översättningarna än.
