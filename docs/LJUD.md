# Ljudet

Rösterna är inspelade och ligger i `ljud/tal`. Allt annat räknas fram i webbläsaren. Det finns ingen musik.

## Ljudverkstaden: `js/ljudbas.js`

| Anrop | Vad det gör |
|---|---|
| `LJUD.ctx()` | ny ljudmotor med större buffert, så att en svag telefon inte hackar |
| `LJUD.ut(ac)` | den gemensamma utgången: mjukare diskant, spärr mot överstyrning, och sänkning till drygt hälften medan en röst talar |
| `LJUD.vav(ac, namn, dit)` | miljöljud som går runt: `regn`, `regnbas`, `back`, `flod`, `vind`, `hav`, `eld`, `syrsor`, `natt`, `rum`, `bin`, `kedja` |
| `LJUD.slag(ac, namn, styrka, opt)` | en enskild smäll: `skott`, `salva0`–`salva2`, `kanon`, `fjarran`, `kreve`, `klang0`, `klang1`, `plask0`, `plask1`, `hov`, `trumma` |
| `LJUD.hand(ac, dit)` | en ritande hand: krita och svamp, drag för drag med paus emellan |

I momenten räcker `M.ljud.slinga('regn')` och `M.ljud.styrka('regn', 0.05)`. Listan `VAV` i `ft_mo.js` kopplar namnet till en väv.

## En regel

**Lägg aldrig rått brus i slinga.** Filtrerat vitt brus låter som regn eller krita i hörlurar men som sprak och radiostörning i en telefonhögtalare. Så lät prologen fram till nyårsafton 2026: kritan var ett jämnt brus kring 5 kHz som pulsade så länge något ritades. Bygg i stället ljudet av det som låter: droppar, bubblor, knäppar, korta drag. `test/ljud_test.js` säger till om ett moment använder en slinga utan egen väv.

Ångan i maskinrummet är undantaget. Den ska väsa, för det är så man hör var det läcker.

## Så är ljuden valda

Varje ljud provades i några hundra varianter. Ett nät som är tränat på inspelade ljud (YAMNet, 521 ljudklasser) fick höra dem, dels rakt av, dels genom ett filter som härmar en telefonhögtalare, och varianten som kändes igen bäst och lät minst som sprak fick stanna. Det är en maskins öra. En människa som lyssnar går före.
