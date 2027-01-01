# AGENTS.md: regler för den som arbetar i det här repot

Det här är spelet **Paraguay 1864** (Tredubbelalliansens krig 1864–1870), hela spelet. Repot är en verkstad där olika AI-agenter arbetar med ett moment i taget.

Ägaren heter Mikael. Han kodar inte och läser svenska. Skriv därför allt han ska läsa på svenska: incheckningar, dokument och rapporter. All text i spelet skrivs på svenska, och engelskan och spanskan byggs ur den (regel 9).

Läs den här filen först. Läs sedan [MOMENT.md](MOMENT.md). Där står varje moment med namn, vad spelaren gör, vilka filer som ritar det och adressen som startar just det momentet. [README.md](README.md) och `docs/` beskriver resten.

## Så körs spelet

- Vanlig JavaScript, canvas 2D, WebAudio och three.js r128 (lokal kopia i `js/lib/`). Det finns ingen byggkedja och inga paket att installera.
- Starta en server i repots rot, till exempel `python3 -m http.server 8000`, och öppna `http://localhost:8000/falttag.html`. Kör spelet från en server och inte som fil, eftersom sidan hämtar skript och röster i efterhand.
- Ett enda moment öppnas med adresserna i MOMENT.md, till exempel `falttag.html?moment=kolera`.
- Proven körs i Node: `for f in test/*.js; do node "$f" > /dev/null || echo "FEL i $f"; done`
- `?test=1` i adressen är till för automatiska prov. Då står tiden stilla i bilderna och inget tal spelas.

## Regler som alltid gäller

1. **Proven ska gå igenom före och efter.** Går ett prov sönder har du ändrat regler, inte bara bild.
2. **Titta på det du har gjort.** Proven ser inga bilder. Öppna momentet i en webbläsare och se efter i tre storlekar: stående telefon (412 × 800), liggande telefon (915 × 412) och dator (1280 × 800). Spelet spelas mest på telefon.
3. **Säg vad du har kontrollerat och vad du inte har kontrollerat.** Skriv det i incheckningen. Påstå inte att något fungerar om du inte har sett det.
4. **Ingen byggkedja och inga nya beroenden.** Inga ramverk, inga paket, inget som hämtas från nätet när spelet körs.
5. **Sparnycklarna i webbläsaren ändras inte** (`localStorage`: namn som börjar på `falttag_`, och `PARAGUAY_CAMPAIGN_1864`). Byter en nyckel namn försvinner spelarens sparade krig.
6. **Rör inte rösterna.** Mapparna `ljud/` och `tts/` och filerna under `docs/tal/` hör till röstinspelningen. Kör inga skript där.
7. **Håll spelet lätt.** Det laddas över mobilnät, ofta via en QR-kod i en taxi. Lägg inte in stora bildfiler. Nästan allt i spelet målas i kod, och så ska det förbli om inte ägaren ber om annat.
8. **Inget upphovsrättsskyddat material** och inga bilder av verkliga nu levande personer.
9. **Spelet finns på svenska, engelska och spanska, och de två andra byggs ur svenskan.** Spanska är förvalt. Det är det enda undantaget från regel 4. Kör `node verktyg/oversatt.js` efter varje ändring i `js/` eller i en html-fil och checka in `es/` och `en/` tillsammans med ändringen. Annars syns den inte för spelarna. Nya texter läggs i `sprak/es.json` och `sprak/en.json`. Ändra aldrig i `es/` eller `en/` för hand. Verktyget skriver också `ljud/tal/textindex_es.json` och `textindex_en.json`, och det är det enda som får ändras under `ljud/`. Se [docs/SPRAK.md](docs/SPRAK.md).
10. **Spelarna ser grenen `webbsida`, inte `main`.** Den byggs av sig själv efter varje ändring på `main` (arbetsflödet *Spelsidan*, `verktyg/webbsida.sh`). Skriv aldrig i `webbsida` för hand. Planer, idéer och slut som inte ska avslöjas hör hemma i `docs/`, som aldrig följer med ut. Spelet får därför inte hämta något från `docs/`, `tts/`, `sprak/`, `test/`, `verktyg/` eller `arkiv/` när det körs.

## Regler för grafikpasset

Grafikpasset betyder: gör ett moment snyggare och mer levande, och ändra ingenting annat.

1. **Bara bild och rörelse.** Ändra inte regler, svårighet, betyg, poäng, tider som påverkar utgången, vad knapparna gör eller i vilken ordning saker händer.
2. **Ändra inga ord.** Ingen text som visas eller sägs får ändras, inte ens för att rätta ett stavfel. De inspelade rösterna hittas via textens bokstäver (`ljud/tal/textindex.json`), så ett ändrat ord gör raden stum. Ser du ett fel i en text: skriv upp det i rapporten.
3. **En gren per moment**, med namnet `grafik/<momentets namn i MOMENT.md>`, till exempel `grafik/kolera`. Slå inte ihop något med `main`. Det gör ägaren när han har sett resultatet.
4. **Bild före och efter.** Lägg två skärmbilder av momentet i `docs/grafik/<moment>/` på grenen, tagna på samma ställe i samma storlek, så att ägaren kan jämföra utan att starta spelet.
5. **Håll dig till ritkoden.** I MOMENT.md står vilka filer som ritar. I flera moment ligger regler och bild i samma fil. Ändra där bara funktionerna som målar, och låt det som räknar vara.
6. **Det ska gå lika fort som förut.** Sikta på 60 bilder i sekunden på en vanlig telefon. Måla det som står stilla en gång till en egen duk, så som koden redan gör.
7. **Stilla läge.** Den som har bett om mindre rörelse (`FT.Mo.lugnt()`) och proven i `?test=1` får en stilla bild. Varje ny animation behöver därför en vettig stillbild.
8. **Samma stil inom ett moment.** Spelet har flera uttryck: målade scener från sidan, kartor uppifrån, krita på svart tavla och 3D. Förbättra det uttryck momentet har. Byt inte uttryck.

## Det som är bestämt om innehållet

De här besluten har ägaren fattat. En snyggare bild får inte ändra dem.

- **Acosta Ñu är en minnesplats.** En stilla bild: slätten i gryningen, högt gräs, en för stor mössa. Inga lik, inga kors, inga nya figurer, ingen dramatik.
- **Sjukhuset i Piribebuy** har ingen strid och ingen musik. Det ska förbli stilla.
- **Argentina och Brasilien är inte skurkar, och Paraguay är inte hjältar.** Rita inte motståndarna som nidbilder.
- **López förhärligas inte.**
- **Våldet är återhållet överallt utom i närstriden.** Närstriden (`js/narstrid/`, arkadläget) är avsiktligt grov och har åldersvarning. Gör den varken grövre eller snällare utan att ägaren ber om det.
- **Kärlek och ömhet skildras utan att bli explicita.**

## Rangordningen

Den som får i uppdrag att rangordna momenten gör det innan någon kod ändras:

1. Gå igenom varje moment i MOMENT.md i en webbläsare.
2. Skriv `docs/grafik/RANGORDNING_<modellens namn>.md` med en rad per moment: betyg 1 till 10 för grafik, betyg 1 till 10 för rörelse, en mening om varför, och en mening om vad du skulle göra.
3. Checka in listan på en egen gren, `grafik/rangordning-<modellens namn>`, och börja sedan med de moment som fick lägst betyg, om inte ägaren säger något annat.

## Incheckningar

- Skriv på svenska vad som ändrades och varför, och sist vad som är kontrollerat och inte.
- En incheckning rör ett moment.
- Hittar du ett fel utanför din uppgift: rätta det inte i förbifarten. Skriv upp det i rapporten.
