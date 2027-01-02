# Krigets träd

Det här dokumentet skrivs av `node verktyg/krigets_trad.js` ur trädet i `js/falttag/ft_krig.js`. Ändra i trädet och kör skriptet igen, så stämmer dokumentet med spelet. Samma träd finns som tavla (Krigets träd) och inne i spelet under rubriken Krigets träd.

## Så hänger spelet ihop

- **Ingen öppen karta.** Kriget går i fem akter, slag för slag och moment för moment. Krigsskärmen (`falttag.html`) visar alltid en enda sak som ska göras härnäst.
- **Betyget avgör grenen.** Varje slag slutar i lysande seger, seger, taktisk seger eller nederlag. Går det som i historien följer kriget historien. En seger där historien förlorade öppnar oftast ett slag som aldrig ägde rum (vad om).
- **Läget** flyttas ett steg när det går bättre eller sämre än i historien, mellan desperat (−3) och stort övertag (+3). Varje steg ger 8 prestige mer eller mindre i nästa slag.
- **Vägval.** På 7 ställen väljer spelaren mellan två eller tre vägar.
- **Uppdrag knackar på.** Mellan slagen kommer någon med ett uppdrag åt elitstyrkan. Spelaren tackar ja eller nej. Den som tackar nej får frågan en gång till.
- **Sparat.** Teknik, Diplomati och Folkets stöd samlas under kriget: av Pulsens besökare, av uppdragen, av vissa segrar och (i hela spelet) av forskning och fördrag. De sena dörrarna kräver sparade poäng.
- **Dörrar.** Kriget kan ta slut på 10 ställen, i 5 olika slut och ett dolt.

| Dörr | Krav |
|---|---|
| Svärdet 1865 | Båda kolonnerna segrar vid Uruguayfloden, sedan seger på vägen mot Porto Alegre eller vid Concordia och vid Montevideo. Inga sparade poäng. |
| Svärdet 1867 | Lysande seger vid Curupayty, välj att förfölja, seger vid Curuzú och Teknik 3. |
| Bordet 1866 | Ett bra samtal i Yataytí Corá, seger vid Curupayty, välj att förhandla och Diplomati 3. |
| Bordet 1867 | Diplomati 6 när medlarna kommer. |
| Svärdet 1868 | Seger vid Ytororó, seger i fällan vid Villeta och Teknik 5. |
| Folket 1869 | Folkets stöd 5 i december 1868, välj att stanna i Asunción och vinn duellen i palatset. |
| Ett mildare slut 1869 | Uppdraget Brevet till Caxias lyckas. Kriget förloras, men Acosta Ñu äger aldrig rum. |
| Historiskt slut 1870 | Allt annat. Ett genombrott vid Cerro Corá ger varianten Exilen. |
| Dolt slut | Öppnas när Svärdet, Bordet och Folket har setts. |

## Vad som är byggt

- **Spelbart nu (27 slag och moment, 11 uppdrag):** Resan till Chile, Ilmarschen mot Paysandú, Riachuelo, Flodslaget vid Goya, Order till major Duarte, Order till överstelöjtnant Estigarribia, Estero Bellaco, Första Tuyutí, Driv dem i floden, Yataytí Corá: samtalet med Mitre, Curupayty, Resningen, Fred med Argentina, Koleran, Natten i tältet, Passagen vid Humaitá, Kanoterna mot pansarskeppen, Andra Riachuelo, Humaitás fall, Ytororó, Fällan vid Villeta, Avay, Lomas Valentinas, Duellen i palatset, Kejsaren lyssnar, Piribebuy, Acosta Ñu, Shamanen och templet, Urquiza i Entre Ríos, Natten i Chacoskogen, Ner till pampan, Papperslapparna, Krutförrådet i Tuyutí, Räden på Cerrito, Bron vid Ytororó, Den skumma typen i hamnen, Brevet till Caxias, Sjukhuset i Piribebuy.
- **Skisser (16 slag, moment och samtal, och 0 uppdrag):** de finns i trädet och påverkar kriget, men spelas inte. Spelaren väljer själv hur det gick.
- **Utkast (2 scener och vägval, och alla slut):** texten finns, men bild, ljud eller form saknas.
- Märkningen syns i spelet som SKISS, UTKAST och VAD OM, och varje oklar punkt står under sin nod.

## Trädet akt för akt

### Akt I: Offensiven (1864–1865)

- **Prolog: klassrummet** (november 1864) · scen  
  En saga om en klass vid de stora floderna, och om en ångare som förs tillbaka till Asunción.
    - → Resan till Chile
    - **Bestämt:** Krita på svarta tavlan, animerat. Spelaren ska förstå vad Paraguay var före kriget och vad som gick förlorat: skuldfriheten, järnvägen, industrin och en stor del av landet. Järnvägsstationen i Asunción ska vara med, där vagnarna står kvar men spåren är borta. Det ska märkas att landet gjorde något rätt, utan att López glorifieras. Byggt.
- **Resan till Chile** (april 1864, sju månader tidigare) · scen  
  Sju månader innan ångaren fördes in till Asunción var det ännu fred, och du red över Anderna med fyra soldater för att tala med Chiles president. Det mesta du behöver kunna i kriget fick du pröva där först.
    - → Norr eller söder?
    - **Bestämt:** Spelets första uppdrag är en resa till Chile i april 1864, och den går inte att hoppa över första gången. Där prövas varje sorts moment i lugn och ro: samtalet med president Pérez, som efter varje svar säger varför det var bra eller dåligt, en ångslup (maskinrummet), en torkställning (lägret), en fältövning med lösa skott (slagen) och bomullssäckar mot Esmeralda (sjöslaget). På en krog i Valparaíso sluter sig Takeda till styrkan. Ingenting går att misslyckas med. Ett gott samtal ger en poäng i Diplomati. Presidenten, järnvägen, Chinchaöarna, Esmeralda, Williams och kadetten Prat är historia; gudsonen Tomás och övningarna är påhittade. Byggt.
- **Norr eller söder?** (december 1864) · vägval  
  Armén står redo. Mato Grosso i norr, eller Paraguays vänner i Uruguay i söder?
    - *Norrut, mot Mato Grosso* → Fort Coimbra. Som i historien: Fort Coimbra och krutförråden.
    - *Söderut, mot Paysandú* → Ilmarschen mot Paysandú. Vad om: en ilmarsch för att rädda Blancos innan staden faller.
- **Fort Coimbra** (27–28 december 1864) · slag · SKISS  
  Barrios flottilj går uppför Paraguayfloden och anfaller det brasilianska fortet i Mato Grosso. Garnisonen överger det efter två dagar.
    - lysande seger → Marschen mot Cuiabá
    - seger (som i historien), taktisk seger, nederlag → Corrientes
- **Marschen mot Cuiabá** (januari 1865) · slag · SKISS · vad om  
  I verkligheten stannade paraguayanerna vid Corumbá. Här fortsätter de uppför floden mot Mato Grossos huvudstad.
    - alla utfall → Corrientes
- **Ilmarschen mot Paysandú** (december 1864) · moment · **SPELBART** · vad om  
  Om López hade gått söderut direkt i stället för mot Mato Grosso: en marsch på 620 km genom Corrientes träsk för att rädda Uruguays belägrade Blancos innan staden faller den 2 januari 1865. Logistik, läger och sjukdomar.
    - alla utfall → Corrientes
- **Corrientes** (13–14 april 1865) · slag · SKISS  
  Paraguayanska ångare tar två argentinska örlogsfartyg i hamnen, och dagen därpå går general Robles in i staden. Argentina går med i kriget.
    - alla utfall → Riachuelo
- **Riachuelo** (11 juni 1865) · moment · **SPELBART**  
  Krigets avgörande flodslag i tre delar: maskinrummet på Yberá, resan nerför Paraná i mörkret och sjöslaget där du styr Tacuarí.
    - lysande seger, seger → Flodslaget vid Goya
    - taktisk seger, nederlag (som i historien) → Vilken kolonn?
- **Flodslaget vid Goya** (juli 1865) · slag · **SPELBART** · vad om  
  Det som är kvar av den brasilianska eskadern har samlat sig nedanför Goya. Du går mot dem med din egen flotta, och skeppen du tog vid Riachuelo ligger i din linje.
    - alla utfall → Vilken kolonn?
- *Under tiden: Paso de Cuevas (12 aug 1865). Bruguez strandbatterier beskjuter den brasilianska flottan när den går nedför Paraná.*
- **Vilken kolonn?** (augusti 1865) · vägval  
  Två kolonner går söderut längs Uruguayfloden, en på var strand. Du kan bara leda den ena.
    - *Led Estigarribia mot Uruguaiana* → Order till major Duarte. Den östra stranden, in i Rio Grande do Sul.
    - *Led Duarte vid Yatay* → Order till överstelöjtnant Estigarribia. Den västra stranden, mot Flores mångdubbelt starkare armé.
    - **Bestämt:** Spelaren leder alltid den ena kolonnen själv. Den andra leds av en AI-officer som får sin order i fritext, som kaptenerna vid Riachuelo. Med ordern följer en gammal karta över området, truppens styrkor och svagheter och en kort lathund om tidens vapen (räckvidd, och vad de klarar och inte klarar). Den som inte vill skriva väljer en färdig order. Förslag från Claude: officerarna tolkar ordern efter sitt temperament.
- **Order till major Duarte** (augusti 1865) · scen  
  Du rider med Estigarribia på den östra stranden. Major Duarte leder kolonnen på den västra, och han gör det du skriver. Det du inte skriver avgör han själv.
    - → Uruguaiana
- **Order till överstelöjtnant Estigarribia** (augusti 1865) · scen  
  Du rider med Duarte på den västra stranden. Estigarribia leder huvudstyrkan på den östra, och han gör det du skriver. Det du inte skriver avgör han själv.
    - → Yatay
- **Uruguaiana** (augusti–18 september 1865) · slag · SKISS  
  Estigarribias kolonn stängs in i den brasilianska staden och kapitulerar inför kejsar Pedro II, Mitre och Flores.
    - lysande seger, seger → Vägen mot Porto Alegre
    - taktisk seger, nederlag (som i historien) → Paso de la Patria
- **Yatay** (17 augusti 1865) · slag · SKISS  
  Major Duartes kolonn, omkring 3 000 man, möter Flores mångdubbelt starkare armé vid Uruguayfloden och krossas.
    - lysande seger, seger → Concordia
    - taktisk seger, nederlag (som i historien) → Paso de la Patria
- **Vägen mot Porto Alegre** (oktober 1865) · slag · SKISS · vad om  
  Estigarribia bryter belägringen och går djupare in i Rio Grande do Sul.
    - lysande seger, seger → Paso de la Patria (eller Montevideo när villkoret är uppfyllt)
    - taktisk seger, nederlag → Paso de la Patria
- **Concordia** (september 1865) · slag · SKISS · vad om  
  Anfallet mot Mitres uppsamlingsläger i Entre Ríos. Urquizas ryttare har redan en gång vägrat marschera mot Paraguay. Frågan är vilken sida de väljer nu.
    - lysande seger, seger → Paso de la Patria (eller Montevideo när villkoret är uppfyllt)
    - taktisk seger, nederlag → Paso de la Patria
- **Montevideo** (november 1865) · slag · SKISS · vad om  
  Kolonnerna möts vid Uruguayfloden och går mot Montevideo för att återinsätta Blancos. Det var krigets ursprungliga mål.
    - lysande seger, seger → Dörr: Svärdet 1865
    - taktisk seger, nederlag → Paso de la Patria
- **Dörr: Svärdet 1865** · dörr  
  Montevideo faller. De allierade ger upp innan kriget hunnit bli långt.

Uppdrag som kan knacka på i akten: Shamanen och templet, Urquiza i Entre Ríos.

### Akt II: Invasionen (1866)

- *Under tiden: Corrales (Pehuajó) (31 jan 1866). Paraguayansk räd över Paraná mot Buenos Aires nationalgarde.*
- **Paso de la Patria** (16–23 april 1866) · slag · SKISS  
  De allierade går över Paraná vid Itapirú. López drar tillbaka armén bakom Estero Bellaco.
    - alla utfall → Estero Bellaco
- **Estero Bellaco** (2 maj 1866) · slag · **SPELBART**  
  Díaz överrumplar Flores förtrupp genom passen i träsket, tar fyra kanoner och måste sedan hem igen.
    - alla utfall → Första Tuyutí
- **Första Tuyutí** (24 maj 1866) · slag · **SPELBART**  
  López kastar nästan hela armén mot det allierade lägret. Sydamerikas största fältslag, och Paraguays värsta nederlag.
    - lysande seger → Driv dem i floden
    - seger, taktisk seger, nederlag (som i historien) → Yataytí Corá: samtalet med Mitre
- **Driv dem i floden** (slutet av maj 1866) · slag · **SPELBART** · vad om  
  Den slagna allierade armén trängs ihop mot Paraná vid landstigningsplatsen, med flottans kanoner som enda skydd.
    - alla utfall → Yataytí Corá: samtalet med Mitre
- *Under tiden: Yataytí Corá (10–11 jul 1866). Två dagars strid om en palmlund på den allierade högerflygeln.*
- *Under tiden: Boquerón del Sauce (16–18 jul 1866). De allierade stormar skyttegravarna i Sauceskogen och slås tillbaka med stora förluster.*
- *Under tiden: Curuzú (1–3 sep 1866). Porto Alegres kår tar batteriet vid floden med flottans hjälp. Pansarskeppet Rio de Janeiro går på minor och sjunker.*
- **Yataytí Corá: samtalet med Mitre** (12 september 1866) · samtal · **SPELBART**  
  López bjuder in den allierade befälhavaren till fredssamtal mellan linjerna. Ett bra samtal kan öppna vägen till fred med Argentina.
    - alla utfall → Curupayty
    - **Bestämt:** Spelaren väljer mellan färdiga repliker och ett riktigt AI-samtal. Mitre har lovat sina allierade att inte sluta fred på egen hand. Målet är därför att få honom att vilja ha fred, inte att lova den. Vill han inte är samtalet misslyckat. Lovar han fred bryter han sitt ord, och då störtas han i en kupp som Brasilien och Coloradopartiet i Uruguay ligger bakom. Den nya regeringen viker aldrig, och diplomatin är förlorad om inte Bolivia, Peru, Chile och Ecuador alla går med. Hela idén står i docs/MITRE.md. Byggt.
- **Curupayty** (22 september 1866) · slag · **SPELBART**  
  Díaz skyttegravar mot 20 000 anfallare och flottans pansarskepp. Paraguays största seger.
    - lysande seger → Förfölja eller förhandla?
    - seger (som i historien) → Koleran (eller Förfölja eller förhandla? när villkoret är uppfyllt)
    - taktisk seger → Koleran
    - nederlag → Linjen brister
- **Linjen brister** (september 1866) · scen · vad om  
  Vad om Curupayty föll: de allierade går genom skansarna, och vägen till Humaitá ligger öppen.
    - → Dörr: förlorat 1867 (eller Resningen när villkoret är uppfyllt)
- **Resningen** (januari 1867) · samtal · **SPELBART** · vad om  
  Folket står på torget, och López har kallat dig till palatset. Tillsammans med rörelsen har du en enda chans att få honom att lämna ifrån sig makten.
    - López lämnar ifrån sig makten → Dörr: Folket 1867
    - López ger inte efter → Dörr: förlorat 1867
- **Dörr: Folket 1867** · dörr  
  López lämnar ifrån sig makten, och en vald regering sluter fred.
- **Dörr: förlorat 1867** · dörr  
  De allierade står i Asunción redan 1867. Kriget är förlorat, tre år tidigare än i historien.
- **Förfölja eller förhandla?** (september 1866) · vägval  
  Den allierade armén är skakad efter Curupayty. Vad gör du med segern?
    - *Förfölj: motanfall mot Curuzú* → Motanfallet mot Curuzú. Díaz går till anfall innan Porto Alegres kår hunnit hämta sig. Kräver lysande seger vid Curupayty.
    - *Förhandla: en andra konferens med Mitre* → Fred med Argentina. Försök ta Argentina ur kriget. Kräver ett bra samtal i Yataytí Corá och seger vid Curupayty.
    - *Gräv ner dig och vänta* → Koleran. Som i historien.
- **Motanfallet mot Curuzú** (oktober 1866) · slag · SKISS · vad om  
  I verkligheten lät López segern rinna ut i sanden. Här går Díaz till motanfall mot Porto Alegres skakade kår innan den hinner hämta sig. Kräver Teknik 3 för att dörren ska öppnas.
    - lysande seger, seger → Koleran (eller Dörr: Svärdet 1867 när villkoret är uppfyllt)
    - taktisk seger, nederlag → Koleran
- **Dörr: Svärdet 1867** · dörr  
  Den allierade armén bryts vid Paraná.
- **Fred med Argentina** (slutet av 1866) · samtal · **SPELBART** · vad om  
  En andra konferens i Yataytí Corá. Mitre har uppror i provinserna och en slagen armé, och den här gången har han fullmakt att förhandla för Argentina ensamt. Frågan är vad freden får kosta.
    - Fred, och López stannar, Fred: López avgår → Dörr: Bordet 1866
    - Ingen fred → Koleran
    - **Bestämt:** En förhandling att spela, med tre saker att lägga på bordet: omstritt land som Misiones, fri sjöfart på floden, och att López själv avgår. Det tredje är det enda som säkert övertygar Mitre. Den som vill behålla López måste betala med land och flod, ha sparat mycket diplomati och förhandla nästan felfritt. Gratis blir freden aldrig. Det ska vara extremt svårt, en fjäder i hatten för den som vill vinna på alla sätt. Se docs/MITRE.md. Byggt.
- **Dörr: Bordet 1866** · dörr  
  Argentina sluter fred, och Brasilien står ensamt.

Uppdrag som kan knacka på i akten: Natten i Chacoskogen, Ner till pampan.

### Akt III: Humaitá (1867–1868)

- **Koleran** (april 1867) · moment · **SPELBART**  
  Koleran kommer till lägren på båda sidor om linjerna. Ingen vet varför folk dör. Hitta mönstret innan lägret töms.
    - lysande seger, seger → Budet över linjerna
    - taktisk seger (som i historien), nederlag → Natten i tältet (eller Bolivias armé när villkoret är uppfyllt)
    - **Bestämt:** En deckare i lägret där mördaren är vattnet. Spelaren ska se mönstret i vilka tält som blir sjuka och hinner bara med ett par saker om dagen. Fältmedicin ger ledtrådarna tidigare, och betyget är hur många som överlever. Efteråt kan man skicka ett bud om vattnet över linjerna: Mitre blir välvilligare, de egna får högre motivation, eftersom de känner att de är de goda, och fiendens soldater förlorar 5, så att de träffar sämre. Den som tiger möter en uttunnad fiende i nästa slag. Vid sidan av finns en svår bana, febrarna: kolera, frossa och fläckfeber på en gång, som följer vattnet, marken och filtarna. Den som klarar den lär sig evakuering: i varje slag bärs den första trupp som bryts till fältsjukhuset och kommer tillbaka efter tre rundor med tre tiondelar av styrkan. Se docs/KOLERAN.md. Byggt.
- **Budet över linjerna** (maj 1867) · vägval  
  Ni vet nu att det är vattnet. På andra sidan linjerna dör de fortfarande.
    - *Skicka budet om vattnet* → function (S, x, not) { return efterKoleran(S, x, not); }. Det räddar fiendens soldater. Fundera på vad det gör med dem, och med era egna.
    - *Säg ingenting* → function (S, x, not) { return efterKoleran(S, x, not); }. Koleran gör arbetet åt er. Fienden blir färre i nästa slag.
- **Bolivias armé** (juni 1867) · slag · SKISS · vad om  
  Om alliansen går i lås kommer en boliviansk kår ner genom Chaco och öppnar en ny front i Mato Grosso.
    - alla utfall → Natten i tältet
- **Natten i tältet** (september 1867) · scen  
  Engelsmannen Gould har lagt fram ett fredsförslag, och i morgon ska López svara. I natt brinner ett ljus i hans tält.
    - → Medlarna
    - **Bestämt:** Natten innan López ska svara Gould får spelaren tala med honom i hans tält. Han går inte med på att lämna landet, och samtalet leder inte till något där och då. Vinsten är argument för demokratin till duellen i palatset, fler ju längre samtalet hålls vid liv. Ett stearinljus mäter tiden, och man lär sig hans motargument. Vägen till Bordet 1867 finns kvar vid sidan av. Se docs/MEDLARNA.md. Byggt.
- *Under tiden: Reträtten från Laguna (maj–jun 1867). En brasiliansk kolonn från Mato Grosso går in i norra Paraguay och jagas tillbaka av paraguayanskt rytteri, hunger och kolera.*
- **Medlarna** (1867) · vägval  
  Morgonen efter ger López sitt svar till Gould. Allt hänger på den sista punkten.
    - *Lägg allt du har sparat på bordet* → Dörr: Bordet 1867. Med Lima, La Paz och Santiago bakom dig kan du kräva en annan sista punkt. Kräver Diplomati 6.
    - *Tacka nej* → Andra Tuyutí. Som i historien.
- **Dörr: Bordet 1867** · dörr  
  Med vänner i Anderna kan Paraguay sluta fred på egna villkor.
- *Under tiden: Tatayibá (21 okt 1867). Caballeros rytteri lockas i bakhåll av brasilianskt kavalleri utanför Humaitá.*
- **Andra Tuyutí** (3 november 1867) · slag · SKISS  
  Barrios överfaller det allierade lägret i gryningen. Lägret plundras och bränns, men motanfallet driver ut honom med svåra förluster.
    - alla utfall → Passagen vid Humaitá
- **Passagen vid Humaitá** (19 februari 1868) · slag · **SPELBART**  
  Natten till den 19 februari går sex brasilianska pansarskepp mot kedjan vid Humaitá. Du står vid strandbatterierna.
    - lysande seger, seger → Kedjan håller
    - taktisk seger, nederlag (som i historien) → Kanoterna mot pansarskeppen
    - **Bestämt:** Ett eget moment, som strandkanonerna i resan nerför floden fast från andra hållet. Det är natt, kulorna studsar mot pansaret, och man försöker skjuta loss skeppen från varandra och hålla dem kvar framför kedjan. Betyget är hur många som kommer förbi. Se docs/HUMAITA.md. Byggt.
- **Kedjan håller** (februari 1868) · slag · SKISS · vad om  
  Pansarskeppen kommer inte förbi. Caxias måste ta Humaitá från landsidan.
    - alla utfall → Kanoterna mot pansarskeppen
- **Kanoterna mot pansarskeppen** (2 mars 1868) · slag · **SPELBART**  
  Natten till den 2 mars glider kanoter nerför floden, förklädda till flytande öar. Vid paddlarna sitter flodens eget folk.
    - lysande seger, seger → Andra Riachuelo
    - taktisk seger, nederlag (som i historien) → Humaitás fall
    - **Bestämt:** Ett eget moment. Flodens ursprungsfolk i kanoter, sämst beväpnade av alla, är de enda som klarar av Brasiliens mest avancerade skepp. De gör det för att de kan floden. Den som har forskat fram blockbågen får ett ljudlöst skjutmoment före äntringen. Se docs/HUMAITA.md. Byggt.
- **Andra Riachuelo** (mars 1868) · slag · **SPELBART** · vad om  
  Brasilianerna kommer för att hämta skeppet som ni tog. I kröken vid Humaitá möter pansar pansar, och den här gången står du själv på bryggan.
    - alla utfall → Humaitás fall
- *Under tiden: Acayuazá (18 jul 1868). Paraguayansk seger i Chaco mittemot Humaitá, medan garnisonen förbereder utbrytningen.*
- **Humaitás fall** (juli–augusti 1868) · slag · **SPELBART**  
  Fästningen svälter och ska utrymmas i hemlighet. På marskalkens födelsedag ska en nästan tom fästning låta som en fest.
    - alla utfall → Ytororó
    - **Bestämt:** Ett reträttmoment: festen som inte finns. Spelaren får en nästan tom fästning att verka full, med eldar, musik och en och annan kanon, medan folket smyger ut över floden. Var och en som räddas är en mindre som håller elden vid liv. Det slutar stilla, när en brasiliansk fältpräst vädjar till de sista att ge sig. Se docs/HUMAITA.md. Byggt.

Uppdrag som kan knacka på i akten: Papperslapparna, Krutförrådet i Tuyutí, Räden på Cerrito.

### Akt IV: Pikysyry-fälttåget (december 1868)

- **Ytororó** (6 december 1868) · slag · **SPELBART**  
  Caxias har gått runt Pikysyry-linjen genom Chaco. Caballero försöker stoppa honom vid bron över bäcken Ytororó.
    - lysande seger, seger → Fällan vid Villeta
    - taktisk seger, nederlag (som i historien) → Vändpunkten
- **Fällan vid Villeta** (december 1868) · slag · **SPELBART** · vad om  
  Caxias står mellan två bäckar med floden i ryggen, och du kommer från tre håll. Stäng fällan innan han bryter sig ut. Kräver Teknik 5 för att dörren ska öppnas.
    - lysande seger, seger → Vändpunkten (eller Dörr: Svärdet 1868 när villkoret är uppfyllt)
    - taktisk seger, nederlag → Vändpunkten
- **Dörr: Svärdet 1868** · dörr  
  Caxias kår fångas vid Villeta.
- **Vändpunkten** (8 december 1868) · vägval  
  Kriget går inte att vinna längre. Då är det en annan fråga som gäller: vad ska finnas kvar när det är slut?
    - *Eskorten till familjerna* → Avay. Kvinnor, gamla och sårade som har gått sedan i morse.
    - *Eskorten till sättarna* → Avay. En tryckpress är bara järn. De här sex männen kan få den att tala.
    - *Eskorten till arkivet* → Avay. De tyngsta kärrorna. I dem ligger gränser, fördrag och namn.
    - **Bestämt:** Ägaren spelade aldrig de slag i Panzer General som bara ledde till nederlag. Därför byter spelet uppdrag när kriget är förlorat: en mätare som bara kan stiga, i tre rader, och ett slut som beror på den. Den syns i högkvarteret från början. Byggt.
- **Avay** (11 december 1868) · slag · **SPELBART**  
  Caballeros kår står ensam på en höjd vid bäcken Avay, och det drar ihop sig till regn. Få ut så många som möjligt innan ringen sluts.
    - alla utfall → Lomas Valentinas
    - **Bestämt:** Slaget går inte att vinna i vanlig mening. Målet är att få ut så många som möjligt söderut, och varje tur som höjden hålls räknas också. Det kan se ut på två sätt: utan gevären från Cerrito slår flintlåsen klick i regnet, och då är det bäst att gå tidigt. Med dem går det att stanna och hålla anfallet nere med eld, så länge patronerna räcker. Byggt.
- **Lomas Valentinas** (21–27 december 1868) · slag · **SPELBART**  
  Högkvarteret på kullen Itá Ybaté är det sista som står mellan de allierade och Asunción. Håll det i sju dagar.
    - lysande seger, seger → Försvaret av Asunción
    - taktisk seger, nederlag (som i historien) → Följa López eller stanna?
    - **Bestämt:** Förbanden som kom undan vid Avay står med i linjen, med den styrka de hade kvar, och lite till. Har de patroner kvar till gevären från Cerrito följer de med. Slaget har två stormningar, den 21 och den 27, och däremellan några dagar då spelaren hinner med två saker av fyra. Pojkarna från Cerro León nämns, för de fanns där, men de blir aldrig förband som spelaren flyttar. Byggt.
- **Försvaret av Asunción** (januari 1869) · slag · SKISS · vad om  
  I verkligheten föll huvudstaden utan strid. Här får den allierade armén ta den gata för gata.
    - alla utfall → Följa López eller stanna?
- **Följa López eller stanna?** (årsskiftet 1868–1869) · vägval  
  López rider mot bergen för att bygga en ny armé av dem som finns kvar. Följer du honom?
    - *Följ honom upp i bergen* → Caxias går. Som i historien. Kriget fortsätter i Cordilleran.
    - *Stanna hos folket i Asunción* → Stanna hos folket. Vad om: nätverket försöker avsluta kriget inifrån. Kräver Folkets stöd 5.
- **Stanna hos folket** (januari 1869) · scen · UTKAST · vad om  
  Du rider inte efter López. I Asunción finns alla som har läst lapparna.
    - → Duellen i palatset
- **Duellen i palatset** (januari 1869) · samtal · **SPELBART** · vad om  
  En duell med värjor och ord mot López: varför är folkstyre den enda vägen framåt?
    - Argumenten håller → Dörr: Folket
    - López vinner ordduellen → Caxias går
    - **Bestämt:** Duell i Monkey Island-stil. Bra argument gör ingen till en bättre fäktare, men den som håller ut så länge att alla argument blir sagda vinner över de tre som står runt omkring. Byggt.
- **Dörr: Folket** · dörr  
  Vakterna sänker vapnen, och folket avslutar kriget.

Uppdrag som kan knacka på i akten: Bron vid Ytororó, Den skumma typen i hamnen.

### Akt V: Cordilleran (1869–1870)

- **Caxias går** (januari 1869) · scen · UTKAST  
  De allierade går in i Asunción. Marskalk Caxias anser att kriget är vunnet och reser hem. Kejsaren ser det annorlunda.
    - → Piribebuy (eller Kejsaren lyssnar när villkoret är uppfyllt)
- **Kejsaren lyssnar** (mars 1869) · scen · vad om  
  Vad om brevet nådde fram: listorna hamnar på kejsarens bord.
    - → Piribebuy
    - **Bestämt:** Ett skrivbord, inte ett hov: bordet uppifrån i lampljus och av kejsaren bara händerna. Spelaren bläddrar i listorna, som handlar om det egna kriget, och sist kommer en pojkes namn, ålder och en för stor mössa. Pennan stryker en rad i ordern: jakten genom bergen. Omkring en minut, inga val. Byggt.
- **Piribebuy** (12 augusti 1869) · slag · **SPELBART**  
  Landets tredje huvudstad är en by med en jordvall. Den går inte att hålla. Frågan är vad som hinner ut innan den faller.
    - alla utfall → Acosta Ñu (eller Dörr: ett mildare slut när villkoret är uppfyllt)
    - **Bestämt:** Ett räddningsslag. Staden går inte att hålla. Så länge kyrkan hålls står en ny vagn förspänd varje tur, sex sammanlagt, och spelaren bestämmer vad den ska lasta: människor, arkivet, tryckpressen eller marskalkens silver. Det som kommer ut räknas i det som finns kvar. Byggt.
- **Dörr: ett mildare slut** · dörr  
  Kriget förloras, men det slutar 1869. Slaget vid Acosta Ñu äger aldrig rum.
- **Acosta Ñu** (16 augusti 1869) · scen  
  En minnesstund för barnsoldaterna och de gamla som tvingades slåss och dog.
    - → Cerro Corá
    - **Bestämt:** En enda stilla bild: slätten i gryningen, högt gräs, inga lik och inga kors. I gräset ligger en för stor mössa. Rojas och Bloom står långt borta med ryggen till och mössorna i handen, utan att säga något. Sist en rad om att barnens dag i Paraguay firas den 16 augusti till minne av dagen. Inga namn. Byggt.
- **Cerro Corá** (1 mars 1870) · slag · SKISS  
  Krigets sista strid. López stupar vid bäcken Aquidabán-Nigüí.
    - lysande seger, seger → Genombrottet
    - taktisk seger, nederlag (som i historien) → Dörr: historiskt slut
- **Genombrottet** (mars 1870) · slag · SKISS · vad om  
  Resterna av armén bryter sig ut norrut, mot Bolivia och en exilregering.
    - alla utfall → Dörr: historiskt slut
    - **Bestämt:** Inget eget slut. Det förblir en variant av det historiska slutet, men får en egen kritbild: klassrummet med en tom bänk och dörren på glänt. Ingen fanfar. Byggt.
- **Dörr: historiskt slut** · dörr  
  Cerro Corá, 1 mars 1870. Som det verkligen gick.

Uppdrag som kan knacka på i akten: Brevet till Caxias, Sjukhuset i Piribebuy.

## Uppdragen

Shamanen och templet, Urquiza i Entre Ríos, Natten i Chacoskogen, Ner till pampan, Papperslapparna, Krutförrådet i Tuyutí, Räden på Cerrito, Bron vid Ytororó, Den skumma typen i hamnen, Brevet till Caxias, Sjukhuset i Piribebuy går att spela. De andra uppdragen är skisser: kortet med uppdragsgivaren finns, och utfallet påverkar kriget, men själva uppdraget är inte byggt. Där väljer spelaren tills vidare om det lyckades.

### Shamanen och templet

- **Akt I**, väg: Svärdet. Knackar på inför: Corrientes, Riachuelo.
- **Uppdragsgivare:** Tamói, en gammal payé. Payé Arandús gamle läromästare, från skogarna norr om Río Apa.
- **Vad det gäller:** Över Río Apa med kajmaner och pirajer, genom djungeln, rakt in i ett jägarläger, ner i templet och till sist en närstrid. El Pombero har åskstenen, och han är törstig.
- **Om det lyckas:** Teknik +1: Tupãs åsksten följer artilleriet.
- **Byggt:** se `docs/ASKSTENEN.md`.

### Urquiza i Entre Ríos

- **Akt I**, väg: Bordet. Knackar på inför: Riachuelo, Vilken kolonn?
- **Uppdragsgivare:** En ryttare från Entre Ríos. Poncho, sporrar och ett brev insytt i sadeln.
- **Vad det gäller:** Bakom linjerna: få Urquizas ryttare att vägra marschera mot Paraguay.
- **Om det lyckas:** Diplomati +1: Entre Ríos vägrar marschera. Den kolonn du inte själv leder vid Uruguayfloden får det lättare.
- **Byggt:** se `docs/ASKSTENEN.md`.

### Natten i Chacoskogen

- **Akt II**, väg: Folket. Knackar på inför: Estero Bellaco, Första Tuyutí, Yataytí Corá: samtalet med Mitre.
- **Uppdragsgivare:** Korpral Ayala. Blek, och han ser sig om över axeln.
- **Vad det gäller:** En patrull går vilse och något i mörkret visslar. El Pombero har sina egna regler.
- **Om det lyckas:** Folkets stöd +1: soldaterna sover lugnare.
- **Byggt:** se `docs/ASKSTENEN.md`.

### Ner till pampan

- **Akt II**, väg: Bordet. Knackar på inför: Förfölja eller förhandla?, Koleran, Medlarna.
- **Uppdragsgivare:** En montonero från Cuyo. Dammig efter veckor över pampan, med en proklamation i bältet.
- **Vad det gäller:** Felipe Varela reser provinserna mot Mitre och vill ha fred med Paraguay. Hjälp honom, så blir freden lättare att vinna.
- **Om det lyckas:** Diplomati +2: provinserna reser sig mot kriget.
- **Byggt:** se `docs/ASKSTENEN.md`.

### Papperslapparna

- **Akt III**, väg: Folket. Knackar på inför: Koleran, Medlarna, Andra Tuyutí, Passagen vid Humaitá.
- **Uppdragsgivare:** En lapp under dörren. Billigt papper, och bläck som har runnit.
- **Vad det gäller:** Lappar under dörrar och en tryckpress i en källare: rörelsen i Asunción tar form.
- **Om det lyckas:** Folkets stöd +2: nätverket i Asunción tar form. Du bär med dig 3 argument från dem du hjälpte.
- **Byggt:** se `docs/ASKSTENEN.md`.

### Krutförrådet i Tuyutí

- **Akt III**, väg: Svärdet. Knackar på inför: Medlarna, Andra Tuyutí.
- **Uppdragsgivare:** Cabo Elena Villalba. Skarpskytten har legat tre dygn i gräset framför de allierade linjerna.
- **Vad det gäller:** Smyg in i det allierade lägret och spräng förrådet natten före anfallet.
- **Om det lyckas:** Teknik +1: det allierade krutet är borta. Lägret vid Tuyutí står utan krut. Läget: litet övertag.
- **Byggt:** se `docs/ASKSTENEN.md`.

### Räden på Cerrito

- **Akt III**, väg: Svärdet. Knackar på inför: Kanoterna mot pansarskeppen, Humaitás fall.
- **Uppdragsgivare:** Doña Jacinta. Marketenterska från Corrientes. Hon säljer tobak till alla som kan betala.
- **Vad det gäller:** Smyg i land på ön där floderna möts och bär ut så många repetergevär som kanoterna orkar.
- **Om det lyckas:** Två bataljoner kan få repetergevär. Patronerna räcker till ett enda slag, och nya går inte att göra i Paraguay. General Caballero låser in dem. Han tänker vänta tills det regnar.
- **Byggt:** se `docs/ASKSTENEN.md`.

### Bron vid Ytororó

- **Akt IV**, väg: Svärdet. Knackar på inför: Ytororó.
- **Uppdragsgivare:** Kapten Medina, ingenjörstrupperna. Med lera upp till knäna och en krutkagge under armen.
- **Vad det gäller:** Minera bron innan Caxias kår kommer över.
- **Om det lyckas:** Bron vid Ytororó är sprängd. Läget: litet övertag.
- **Byggt:** se `docs/ASKSTENEN.md`.

### Den skumma typen i hamnen

- **Akt IV**, väg: Folket. Knackar på inför: Avay, Lomas Valentinas, Följa López eller stanna?
- **Uppdragsgivare:** En man som kallar sig Don Nadie. Hamnen i Asunción. Han luktar caña och dyrt rakvatten.
- **Vad det gäller:** Han vet var López sover och vilka vakter som tvivlar. Han vill ha betalt i yerba och ljuger om det mesta.
- **Om det lyckas:** Folkets stöd +2: tre namn i palatsvakten.
- **Byggt:** se `docs/ASKSTENEN.md`.

### Brevet till Caxias

- **Akt V**, väg: Bordet. Knackar på inför: Caxias går.
- **Uppdragsgivare:** Löjtnant Ocampos. Han har ridit hela natten.
- **Vad det gäller:** Smuggla in bevis på att armén är slagen, så att Caxias står starkare mot kejsaren som vill fortsätta.
- **Om det lyckas:** Brevet har nått Caxias. Öppnar scenen Kejsaren lyssnar och dörren till ett mildare slut.
- **Byggt:** se `docs/ASKSTENEN.md`.

### Sjukhuset i Piribebuy

- **Akt V**, väg: Folket. Knackar på inför: Piribebuy.
- **Uppdragsgivare:** Doña Isabel. Sjukhuset i Piribebuy. Kanonerna hörs redan från väster.
- **Vad det gäller:** Rojas och Bloom för ut de sårade innan staden stormas. Bloom bär ett litet barn, sammanbiten, med en tår i ögonvrån.
- **Om det lyckas:** Folkets stöd +1: ingen blev kvar på sjukhuset. Slutet får ett eget stycke om sjukhuset.
- **Byggt:** se `docs/ASKSTENEN.md`.

## Sluten

- **Svärdet** (Den militära segern) · UTKAST. Berättarröst: `slut_militar`. Texten börjar: "De hissade den vita flaggan en grå morgon. Kanonerna tystnade en efter en, som om de skämdes."
- **Bordet** (Den diplomatiska segern) · UTKAST. Berättarröst: `slut_diplomati`. Texten börjar: "Det började med ett brev som kom för sent till Lima. Det slutade med att en hel kontinent lyssnade."
- **Folket** (Demokratin) · UTKAST. Berättarröst: `slut_demokrati`. Texten börjar: "Det svåraste slaget utkämpades inte på någon flod. Det utkämpades i ett palats, med ord, mot en man som trodde att landet var han själv."
- **Ett mildare slut** (Ett mildare slut) · UTKAST. Berättarröst: `slut_mildare`, med tillägget `slut_sjukhus` om sjukhuset i Piribebuy tömdes. Texten börjar: "Kriget tog slut i augusti 1869. Paraguay förlorade det."
- **Historiskt slut** (Som det verkligen gick) · UTKAST. Berättarröst: `slut_historia` och `slut_exil` (Exilen), med tillägget `slut_sjukhus` om sjukhuset i Piribebuy tömdes. Texten börjar: "Det tog fem år. Det slutade vid Cerro Corá i norr, den första mars artonhundrasjuttio."
- **Dolt slut** (Det dolda slutet) · UTKAST. Berättarröst: `slut_dolt`. Texten börjar: "Du har slagit tillbaka hårdare. Du har hittat vänner." **Bestämt:** En kort spelbar scen i det tomma klassrummet: man får svampen och kritan, suddar och ritar vad man vill, och sedan läser lärarens röst talet. Nästa gång spelet startas står teckningen kvar på tavlan. Byggt.

## Det som är bestämt

Frågor som har fått sitt svar. Numren ligger fast.

1. **Akt I: Prolog: klassrummet.** Krita på svarta tavlan, animerat. Spelaren ska förstå vad Paraguay var före kriget och vad som gick förlorat: skuldfriheten, järnvägen, industrin och en stor del av landet. Järnvägsstationen i Asunción ska vara med, där vagnarna står kvar men spåren är borta. Det ska märkas att landet gjorde något rätt, utan att López glorifieras. Byggt.
2. **Akt I: Resan till Chile.** Spelets första uppdrag är en resa till Chile i april 1864, och den går inte att hoppa över första gången. Där prövas varje sorts moment i lugn och ro: samtalet med president Pérez, som efter varje svar säger varför det var bra eller dåligt, en ångslup (maskinrummet), en torkställning (lägret), en fältövning med lösa skott (slagen) och bomullssäckar mot Esmeralda (sjöslaget). På en krog i Valparaíso sluter sig Takeda till styrkan. Ingenting går att misslyckas med. Ett gott samtal ger en poäng i Diplomati. Presidenten, järnvägen, Chinchaöarna, Esmeralda, Williams och kadetten Prat är historia; gudsonen Tomás och övningarna är påhittade. Byggt.
3. **Akt I: Vilken kolonn?** Spelaren leder alltid den ena kolonnen själv. Den andra leds av en AI-officer som får sin order i fritext, som kaptenerna vid Riachuelo. Med ordern följer en gammal karta över området, truppens styrkor och svagheter och en kort lathund om tidens vapen (räckvidd, och vad de klarar och inte klarar). Den som inte vill skriva väljer en färdig order. Förslag från Claude: officerarna tolkar ordern efter sitt temperament.
4. **Akt II: Yataytí Corá: samtalet med Mitre.** Spelaren väljer mellan färdiga repliker och ett riktigt AI-samtal. Mitre har lovat sina allierade att inte sluta fred på egen hand. Målet är därför att få honom att vilja ha fred, inte att lova den. Vill han inte är samtalet misslyckat. Lovar han fred bryter han sitt ord, och då störtas han i en kupp som Brasilien och Coloradopartiet i Uruguay ligger bakom. Den nya regeringen viker aldrig, och diplomatin är förlorad om inte Bolivia, Peru, Chile och Ecuador alla går med. Hela idén står i docs/MITRE.md. Byggt.
5. **Akt II: Fred med Argentina.** En förhandling att spela, med tre saker att lägga på bordet: omstritt land som Misiones, fri sjöfart på floden, och att López själv avgår. Det tredje är det enda som säkert övertygar Mitre. Den som vill behålla López måste betala med land och flod, ha sparat mycket diplomati och förhandla nästan felfritt. Gratis blir freden aldrig. Det ska vara extremt svårt, en fjäder i hatten för den som vill vinna på alla sätt. Se docs/MITRE.md. Byggt.
6. **Akt III: Koleran.** En deckare i lägret där mördaren är vattnet. Spelaren ska se mönstret i vilka tält som blir sjuka och hinner bara med ett par saker om dagen. Fältmedicin ger ledtrådarna tidigare, och betyget är hur många som överlever. Efteråt kan man skicka ett bud om vattnet över linjerna: Mitre blir välvilligare, de egna får högre motivation, eftersom de känner att de är de goda, och fiendens soldater förlorar 5, så att de träffar sämre. Den som tiger möter en uttunnad fiende i nästa slag. Vid sidan av finns en svår bana, febrarna: kolera, frossa och fläckfeber på en gång, som följer vattnet, marken och filtarna. Den som klarar den lär sig evakuering: i varje slag bärs den första trupp som bryts till fältsjukhuset och kommer tillbaka efter tre rundor med tre tiondelar av styrkan. Se docs/KOLERAN.md. Byggt.
7. **Akt III: Natten i tältet.** Natten innan López ska svara Gould får spelaren tala med honom i hans tält. Han går inte med på att lämna landet, och samtalet leder inte till något där och då. Vinsten är argument för demokratin till duellen i palatset, fler ju längre samtalet hålls vid liv. Ett stearinljus mäter tiden, och man lär sig hans motargument. Vägen till Bordet 1867 finns kvar vid sidan av. Se docs/MEDLARNA.md. Byggt.
8. **Akt III: Passagen vid Humaitá.** Ett eget moment, som strandkanonerna i resan nerför floden fast från andra hållet. Det är natt, kulorna studsar mot pansaret, och man försöker skjuta loss skeppen från varandra och hålla dem kvar framför kedjan. Betyget är hur många som kommer förbi. Se docs/HUMAITA.md. Byggt.
9. **Akt III: Kanoterna mot pansarskeppen.** Ett eget moment. Flodens ursprungsfolk i kanoter, sämst beväpnade av alla, är de enda som klarar av Brasiliens mest avancerade skepp. De gör det för att de kan floden. Den som har forskat fram blockbågen får ett ljudlöst skjutmoment före äntringen. Se docs/HUMAITA.md. Byggt.
10. **Akt III: Humaitás fall.** Ett reträttmoment: festen som inte finns. Spelaren får en nästan tom fästning att verka full, med eldar, musik och en och annan kanon, medan folket smyger ut över floden. Var och en som räddas är en mindre som håller elden vid liv. Det slutar stilla, när en brasiliansk fältpräst vädjar till de sista att ge sig. Se docs/HUMAITA.md. Byggt.
11. **Akt IV: Vändpunkten.** Ägaren spelade aldrig de slag i Panzer General som bara ledde till nederlag. Därför byter spelet uppdrag när kriget är förlorat: en mätare som bara kan stiga, i tre rader, och ett slut som beror på den. Den syns i högkvarteret från början. Byggt.
12. **Akt IV: Avay.** Slaget går inte att vinna i vanlig mening. Målet är att få ut så många som möjligt söderut, och varje tur som höjden hålls räknas också. Det kan se ut på två sätt: utan gevären från Cerrito slår flintlåsen klick i regnet, och då är det bäst att gå tidigt. Med dem går det att stanna och hålla anfallet nere med eld, så länge patronerna räcker. Byggt.
13. **Akt IV: Lomas Valentinas.** Förbanden som kom undan vid Avay står med i linjen, med den styrka de hade kvar, och lite till. Har de patroner kvar till gevären från Cerrito följer de med. Slaget har två stormningar, den 21 och den 27, och däremellan några dagar då spelaren hinner med två saker av fyra. Pojkarna från Cerro León nämns, för de fanns där, men de blir aldrig förband som spelaren flyttar. Byggt.
14. **Akt IV: Duellen i palatset.** Duell i Monkey Island-stil. Bra argument gör ingen till en bättre fäktare, men den som håller ut så länge att alla argument blir sagda vinner över de tre som står runt omkring. Byggt.
15. **Akt V: Kejsaren lyssnar.** Ett skrivbord, inte ett hov: bordet uppifrån i lampljus och av kejsaren bara händerna. Spelaren bläddrar i listorna, som handlar om det egna kriget, och sist kommer en pojkes namn, ålder och en för stor mössa. Pennan stryker en rad i ordern: jakten genom bergen. Omkring en minut, inga val. Byggt.
16. **Akt V: Piribebuy.** Ett räddningsslag. Staden går inte att hålla. Så länge kyrkan hålls står en ny vagn förspänd varje tur, sex sammanlagt, och spelaren bestämmer vad den ska lasta: människor, arkivet, tryckpressen eller marskalkens silver. Det som kommer ut räknas i det som finns kvar. Byggt.
17. **Akt V: Acosta Ñu.** En enda stilla bild: slätten i gryningen, högt gräs, inga lik och inga kors. I gräset ligger en för stor mössa. Rojas och Bloom står långt borta med ryggen till och mössorna i handen, utan att säga något. Sist en rad om att barnens dag i Paraguay firas den 16 augusti till minne av dagen. Inga namn. Byggt.
18. **Akt V: Genombrottet.** Inget eget slut. Det förblir en variant av det historiska slutet, men får en egen kritbild: klassrummet med en tom bänk och dörren på glänt. Ingen fanfar. Byggt.
19. **Uppdrag: Shamanen och templet.** Ett äventyr i fem moment: floden, djungeln, lägret, templet och närstriden. El Pombero har åskstenen och byter den mot sake. Byggt.
20. **Uppdrag: Urquiza i Entre Ríos.** Båda i en kedja: smyg mellan lägereldarna och tjuvlyssna vid tre av dem, sedan ett samtal med en gammal förman vid den sista, med det man har hört som argument. Upptäckt ger flykt till häst, utan strid. Färdiga svar. Det är Rojas som både lyssnar och sköter snacket: han är ful nog att sprida rykten, dra nödlögner och spela på alla psykologiska strängar. Byggt.
21. **Uppdrag: Natten i Chacoskogen.** En kort berättelse med val och krypande skräck: visslingar, mörker, vilsenhet, så att man nästan ser sig om i rummet. Vissla tillbaka, håna eller lämna tobak, honung och caña. Offergåvan gör inte natten ofarlig, men den behöver inte bli splatter; närstriden får den som har brutit reglerna. Utgången räknas i kriget (folkets stöd). Byggt, utom närstriden för den som bryter reglerna: där slutar natten illa utan strid tills vidare.
22. **Uppdrag: Ner till pampan.** Ritt och sedan strid, ingen förhandling. I ritten får man tänka efter: hästarna kan inte jagas hur som helst, de behöver vatten och har en begränsad ork. Striden är lansar mot gevär, i skydd av dammet och medan fienden laddar om. Byggt.
23. **Uppdrag: Papperslapparna.** Peka-och-klicka i tre korta kapitel (tryckpressen i källaren, torget och porten vid palatset), fem till tio minuter var. I varje kapitel lär man känna och hjälper en människa; de tre står sedan runt omkring i duellen. Argumenten hittas här, och fler kan fås vid andra tillfällen, framför allt natten i tältet. Byggt, men kapitlen är kortare än fem minuter var.
24. **Uppdrag: Krutförrådet i Tuyutí.** Tidspussel med ett enda skott: spana på vakternas ronder i kikaren, ge var och en av de fyra en väg och ett klockslag, se planen rulla, och Villalba har en kula om något går snett. Det ska förklaras väl, så att ingen undrar vad man ska göra: man får tid att titta och läsa innan något sätter igång. Byggt.
25. **Uppdrag: Räden på Cerrito.** Vad om. Ön tas aldrig och blockaden består. Takeda smyger och slår ut rätt vakter: fyra ropar till varandra, och bara en av dem går att ersätta. Sedan bär kanotfolket lådor medan spelaren säger ner och upp, väljer gevär eller patroner och bestämmer när det är nog. Sist en flykt i kanot, där varje låda gör dem långsammare. Gevären används vid Avay. Cerrito var Brasiliens bas från 1866, med arsenal, varv, kyrka och sjukstuga, och Spencers karbiner fanns i den brasilianska armén. Att de låg just där är påhittat. Byggt.
26. **Uppdrag: Bron vid Ytororó.** Ja, ett val i sista stund. Laddningarna läggs på natten; på morgonen ser man Caxias soldater komma med stubintråden i handen. Spräng i rätt ögonblick och kåren delas, eller låt bron stå så hinner fler av de egna hem (folkets stöd). Inget val är fel, och man får inte veta vad det andra hade gett. Byggt.
27. **Uppdrag: Den skumma typen i hamnen.** Ja på båda. Ett samtal där man måste skilja lögn från sanning, med påståenden som går att pröva mot vad man själv har varit med om i kriget. Varje fråga kostar en säck yerba som annars hade gått till soldaterna. Rojas sköter snacket. Byggt.
28. **Uppdrag: Brevet till Caxias.** Ett pussel om tillit: vid varje led två möjliga bärare att iaktta en stund innan man väljer, och ett fel val märks först längre fram. Kapten Gómez bär det första ledet; hennes ärlighet är en styrka. Det får vara svårt, men ledtrådarna ska räcka för den som tittar noga. Byggt.
29. **Uppdrag: Sjukhuset i Piribebuy.** Gómez plåstrar om barnen i ett minispel med bandage, där den som är tyst behöver hjälp först. Bloom och Takeda bär. Villalba rasar i köket och bryter ihop i Blooms famn, och sedan lyfter hon upp flickan i hörnet. Hon bär också ut en sårad brasiliansk fånge. Vid dörren ställer sig Rojas framför en brasiliansk förtrupp, som släpper förbi dem och ljuger för sitt befäl att sjukhuset var tomt. I det mildare slutet står flickan på perrongen. Styrningen på bakvägen, att spelaren håller kvar under omfamningen och fångens replik vid dörren är Claudes val och kan ändras. Se docs/SJUKHUSET.md. Byggt.
30. **Slut: Dolt slut.** En kort spelbar scen i det tomma klassrummet: man får svampen och kritan, suddar och ritar vad man vill, och sedan läser lärarens röst talet. Nästa gång spelet startas står teckningen kvar på tavlan. Byggt.
31. **Hela spelet.** Dörrarnas svårighet: lagom svårt tills vidare. En uppmärksam spelare bör lyckas första gången ungefär: det mildare slutet 1869 en av tre, folket eller svärdet de sena åren en av tio, bordet 1866 en av tjugo, svärdet 1865 en av tjugo. Trösklarna är inte omräknade än och behöver speltestas av människor.
32. **Hela spelet.** Sparade poäng i slagen: ja. De poäng som annars räknas mot en dörr får läggas på ett slag för att göra det lättare, och räknas sedan inte längre mot dörren. Forskade tekniker i teknikträdet förbrukas inte, de finns kvar. Byggt: varje poäng ger 10 prestige, högst tre per slag.
33. **Hela spelet.** Storkartan finns kvar som överblick. Chile, Bolivia, Peru och Ecuador skiftar färg efter hur de står gentemot Paraguay och gentemot alliansen, så att man snabbt ser var diplomatin behöver resurser. Varje land som allierad kan ge olika fördelar, för något kanske trupper. Byggt: Bolivia ger trupper, Peru teknik, Chile prestige i slagen och Ecuador diplomati.
34. **Hela spelet.** Den nya diplomatin (AI-samtal i flera rundor) kommer in när Bordet får besök: man förhandlar själv med ett land och skickar sändebud till de andra, och resultatet syns som färger på storkartan. Samtalet med Mitre och Medlarna förblir egna stunder. Byggt, med färdiga repliker eller fritt samtal med AI.
35. **Hela spelet.** Elituppdragen får början, mål och ett av tre slut: lyckat, lyckat men dyrt (någon är skadad och svagare nästa gång) eller misslyckat (kriget går vidare). Ett moment får göras om men drar ner resultatet till dyrt. Alla i styrkan är alltid med, eftersom brevet till Caxias och sjukhuset behöver dem. Omvägar, extra tält och utforskande kan ge fler strider med erfarenhetspoäng som höjer färdigheterna, och personliga föremål som hjälper i senare uppdrag. Byggt.
36. **Hela spelet.** Knappen Hoppa över finns kvar för spelarna men måste förtjänas: den visas efter tre misslyckanden och ger det sämsta resultatet utan belöning. Ett moment man redan klarat får hoppas över fritt. Medan vi bygger finns den alltid. Byggt, och styrs av K.BYGGE i ft_krig.js.
37. **Hela spelet.** Det äldre slagläget (slag.html) och den äldre diplomatisidan städas bort när ersättarna fungerar och har provats. Först ska hela spelet bli ett. Om någon del senare är värd att bryta ut till något eget är en senare fråga. Inte gjort.
38. **Hela spelet.** Ett förlorat slag vid Curupayty öppnar en egen gren med två vägar. Antingen rycker fienden fram mycket snabbt och kriget är förlorat redan 1867. Eller, om man har brytt sig om folket och samlat Folkets stöd, reser sig folket, och tillsammans med demokratirörelsen får man chansen att övertyga López att lämna ifrån sig makten. Byggt: Linjen brister, Resningen och två nya dörrar.
39. **Hela spelet.** Besökarna och uppdragsgivarna får röster: spanska med svensk text, och de skrivs in i röstmanuset. Shamanen talar guaraní, med svensk text och spansk text under. Byggt för uppdragsgivarna, samtalen, duellen och momentens inledningar. Pulsens besökare är inte inspelade än.
40. **Hela spelet.** Omspel: spelet ska vara svårt, så ett slag får ett enda försök. Sparfunktionen tas upp senare: hård men rättvis, så att man vill spela vidare även efter en förlust och inte avinstallerar i ilska. Byggt så långt: ett försök per slag på kartan. Sparningen är byggd: man får spara, under vilket namn som helst och hur många gånger som helst, när ett elituppdrag har tagit slut och före ett slag om lägret är väl lagt. Annars inte.

## Det som är oklart

Alla frågor har fått sina svar.
