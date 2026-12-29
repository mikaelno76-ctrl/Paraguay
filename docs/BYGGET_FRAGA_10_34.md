# Bygget av fråga 10–34

Det här byggdes den 29 december 2026, efter att alla 34 frågor i krigets träd hade fått svar.
Svaren står kvar i `js/falttag/ft_krig.js` (fältet `svar`) och samlas i `docs/KRIGETS_TRAD.md`.

## Regler i kriget

| Fråga | Vad | Var |
|---|---|---|
| 26 | Sparade poäng kan läggas på ett slag: 10 prestige per poäng, högst tre. Forskad teknik förbrukas inte. | `K.satsa`, `K.kanSatsa` |
| 29 | Uppdragen slutar på tre sätt: lyckat, lyckat men dyrt (någon är skadad till nästa uppdrag), misslyckat. Ett uppdrag som görs om blir som bäst dyrt. Färdighet och personliga föremål följer med. | `K.uppdragUtfall`, `K.elitNu`, `K.SAKER`, `Mo.scen` (opt.uppdrag) |
| 30 | Hoppa över: alltid medan spelet byggs (`K.BYGGE = true`). Annars efter tre misslyckanden, och då räknas det sämsta resultatet. Klarade moment hoppas över fritt. | `K.hoppa` |
| 32 | Ett förlorat Curupayty öppnar grenen Linjen brister: förlorat 1867, eller Resningen om Folkets stöd är minst 3. | noderna `h_genombrott`, `resningen`, `d_folket_1867`, `d_forlorat` |
| 34 | Ett slag på kartan får ett enda försök. Sparfunktionen återstår. | `K.ettForsok`, `K.rapport` |

## Scener och moment

| Fråga | Moment | Fil |
|---|---|---|
| 10 | Duellen i palatset (också Resningen 1867) | `ft_duellen.js` |
| 11 | Kejsaren lyssnar | `ft_stilla.js` |
| 12 | Acosta Ñu | `ft_stilla.js` |
| 13 | Kritbilden med den tomma bänken | `ft_krita_scener.js` (STATION.exil) |
| 15 | Urquiza i Entre Ríos | `ft_urquiza.js` |
| 16 | Natten i Chacoskogen | `ft_natten.js` |
| 17 | Ner till pampan | `ft_pampan.js` |
| 18 | Papperslapparna | `ft_lappar.js` |
| 19 | Krutförrådet i Tuyutí | `ft_krut_logik.js`, `ft_krut.js`, `test/krut_test.js` |
| 20 | Bron vid Ytororó | `ft_bron.js` |
| 21 | Den skumma typen i hamnen | `ft_typen.js` |
| 22 | Brevet till Caxias | `ft_brevet.js` |
| 24 | Det dolda slutet: kritan och svampen | `ft_tavlan.js` |
| 27 | Storkartan: Anderna skiftar färg, och varje vän ger något eget | `storkarta.html`, `K.ALLIERAD` |
| 28 | Sändebuden: förhandla själv med ett land, skicka sändebud till de andra | `ft_prat.js` (Mo.spel.sandebud), `ft_prat_data.js`, `pulsen_ui.js` |
| 33 | Rösterna inkopplade | `ft_tal.js` (kö och textindex), `verktyg/talindex.js` |

Berättelserna med val delar motorn `ft_saga.js`.

## Det som inte är gjort

- Fråga 25: trösklarna för dörrarna är inte omräknade. De behöver speltestas av människor.
- Fråga 31: de äldre sidorna (slag.html, diplomati.html) är inte bortstädade.
- Fråga 34: sparfunktionen.
- Fråga 16: den som bryter reglerna i Chacoskogen får ett dåligt slut i text. Närstriden mot El Pombero är inte kopplad dit.
- Fråga 18: kapitlen i Papperslapparna tar några minuter var, inte fem till tio.
- Fråga 33: Pulsens besökare (studenterna, sändebuden och de andra) är inte inspelade. Texterna i de nya uppdragen står inte heller i röstmanuset än.
- Allt är provkört av skript i en webbläsare. Ingen människa har spelat det, och svårigheten är inte avvägd mot riktiga spelare.
