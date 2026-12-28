# Fälttåget 1864–1870: allt tal i spelet

Det här manuset samlar varje replik och all berättarröst i fälttåget, utom närstriden (Elite Melee), som redan har egna röster i `ljud/roster/`. Filen skapas av `node tts/exportera.js` och ska inte redigeras för hand. Ändra i stället texten i källan som står vid varje replik och kör skriptet igen.

Rollfigurerna talar spanska, och spelet visar den svenska översättningen som text. Berättaren och budbäraren talar svenska.

**Omfång:** 254 repliker, 26 164 tecken, ungefär 31 minuter tal. Repliker märkta *utkast* hör till delar som inte är färdiga än (som sluten).

## Röster

| Roll | Röst i Gemini | Hur rösten ska låta |
|---|---|---|
| Berättaren | Gacrux | in Swedish, as a calm, warm and serious documentary storyteller, unhurried |
| Jefe de la Escuadra (kommendör Meza) | Iapetus | in a polite, precise and slightly anxious tone, as a formal 1860s Paraguayan naval officer, Paraguayan Spanish accent |
| Comandante en Jefe (generalen från López stab) | Algenib | in a dry, sardonic and blunt tone, unhurried and amused, Paraguayan Spanish accent, Guaraní words pronounced the native Paraguayan way |
| Utkiken | Puck | shouting urgently from a ship mast at night, Paraguayan Spanish accent, Guaraní words pronounced the native Paraguayan way |
| Lotsen | Achird | calling out calmly but clearly, Paraguayan Spanish accent |
| Kanonjären | Fenrir | shouting a sharp command over cannon noise, Paraguayan Spanish accent, Guaraní words pronounced the native Paraguayan way |
| Matrosen | Zubenelgenubi | shouting in alarm, out of breath, Paraguayan Spanish accent, Guaraní words pronounced the native Paraguayan way |
| Eldaren | Umbriel | defensive and a little cheeky, like a stoker caught doing something wrong, Paraguayan Spanish accent, Guaraní words pronounced the native Paraguayan way |
| Teniente Rojas (Åskstenen) | Orus | in Swedish, dry and laconic officer, deadpan, a slight Spanish accent |
| Sargento Bloom (Åskstenen) | Charon | in Swedish, a huge calm blacksmith, very deep voice, few words, deadpan, a slight Spanish accent |
| Capitana Gómez (Åskstenen) | Kore | in Swedish, a brisk and sarcastic army doctor, impatient, a slight Spanish accent |
| Cabo Villalba (Åskstenen) | Leda | in Swedish, a quick, alert and slightly unsettling sharpshooter, a slight Spanish accent |
| Payé Arandú (Åskstenen) | Enceladus | in Swedish, an old healer, slow, breathy and mysterious, with dry humour, a slight Spanish accent |
| Sensei Takeda (Åskstenen) | Schedar | in Swedish, a composed old samurai, precise and unhurried, a slight Japanese accent |
| Capitão Duarte (Åskstenen) | Alnilam | in Swedish, a wounded and tired Brazilian officer, dignified, a slight Portuguese accent |
| Brasiliansk jägare (Åskstenen) | Puck | in Brazilian Portuguese, whispering in disbelief |
| Budbäraren | Sadachbia | in Swedish, out of breath and urgent, like a military messenger reporting to his commander |
| Doña Isabel (sjukhuset) | Vindemiatrix | in Swedish, an old, tired and dignified hospital matron, soft and steady, a slight Spanish accent |
| Pojken som är tyst (sjukhuset) | Achernar | in Swedish, a small, weak, very quiet boy of about seven, almost whispering, curious rather than afraid |
| Den brasilianske sergeanten (sjukhuset) | Rasalgethi | in Swedish, a tired Brazilian sergeant reporting to his captain, matter-of-fact, a man hiding something, a slight Portuguese accent |
| Den brasilianske fången (sjukhuset) | Algieba | in Brazilian Portuguese, a wounded soldier, weak but clear, speaking up to his sergeant |

## Så gör du rösterna

1. Skaffa en API-nyckel för Gemini i Google AI Studio.
2. På GitHub, i repot chaco-commander: **Settings → Secrets and variables → Actions → New repository secret**. Namn: `GEMINI_API_KEY`, värde: nyckeln.
3. Gå till fliken **Actions**, välj **Röster med Gemini TTS** och tryck **Run workflow**. Pröva gärna först med två repliker i rutan "Bara dessa id", till exempel `resa_samtal_01,resa_samtal_02`.
4. När körningen är klar ligger ljudfilerna i `ljud/tal/`, och spelet börjar använda dem direkt.

Skriptet gör bara om repliker vars text, röst eller stil har ändrats sedan förra gången.

## Introt

**Berättaren** · `intro_01`

> I Asunción finns en järnvägsstation. Den är vacker, och den är tyst. Där inne står vagnarna kvar, putsade och klara, som om någon strax skulle kliva på.

**Berättaren** · `intro_02`

> Men utanför tar spåren slut. Man kan stå där en bra stund och undra. Vart ledde de? Och vem tog resten?

**Berättaren** · `intro_03`

> För att förstå det får man gå långt tillbaka, till en klass vid de stora floderna. Där fanns två som alltid hade bestämt. De var störst, de satt vid fönstret mot havet, och de tålde inte varandra.

**Berättaren** · `intro_04`

> Längst in, där floden smalnar, satt en tredje. Han hade ärvt platsen efter sin far, och fadern hade inte bråkat om fönstret. Han hade byggt. En järnväg. En tråd att skicka bud längs. En smedja där järnet glödde. Ett varv för egna ångare.

**Berättaren** · `intro_05`

> Han lånade ingenjörer från England, men aldrig pengar. Det var ingen fri klass, för fadern bestämde allt. Men det som stod där hade folket byggt själva, och det var betalt.

**Berättaren** · `intro_06`

> Så dog fadern, och sonen ärvde kritan. Han var stolt över allt som stod där, och det hade han rätt att vara. Men han ville mer än så. Han ville att de stora skulle räkna med honom.

**Berättaren** · `intro_07`

> En dag gav sig den ene av de stora på den minsta i klassen. Då reste sig pojken längst in och slog till, först åt det ena hållet och sedan åt det andra. De två vid fönstret skulle aldrig hålla ihop, tänkte han. De hade ju hatat varandra i alla år.

**Berättaren** · `intro_08`

> Men det finns ett lim som är starkare än vänskap. Det är rädslan för den som blir för stark. De två gick ihop, och den minsta fick följa med.

**Berättaren** · `intro_09`

> Sedan kom svampen. Den tog smedjan. Den tog varvet. Den tog en stor bit av golvet han stod på. Och den tog människor, så många att ingen riktigt har kunnat räkna dem.

**Berättaren** · `intro_10`

> Järnvägen blev kvar, men den såldes för att betala kriget. Tågen gick i många år till, långsammare och långsammare, tills de stannade för gott.

**Berättaren** · `intro_11`

> Det här är ingen berättelse om hjältar och skurkar. Det är en berättelse om vad ett land hann bygga, och vad det kostar när ingen backar.

## Maskinrummet

**Eldaren** · `maskin_eldare`

> ¡Si está apenas húmeda, karai maquinista!
>
> *Den är bara lite fuktig, herr maskinist!*

**Jefe de la Escuadra (kommendör Meza)** · `maskin_framme`

> Buen trabajo ahí abajo, maquinista. Llegamos a tiempo.
>
> *Bra jobbat där nere, maskinist. Vi är framme i tid.*

## Bryggan på Tacuarí

**Jefe de la Escuadra (kommendör Meza)** *(skriven av Gemini)* · `resa_samtal_01`

> Perdone que interrumpa sus reflexiones estratégicas, mi General, pero he revisado los márgenes de seguridad antes de la curva del río. Según mis cálculos, esto representa un riesgo inaceptable para nuestros buques. Si intentamos cruzar todos juntos en semejante oscuridad, la probabilidad de una colisión es demasiado elevada. Mi más firme recomendación es ordenar alto total a las máquinas de toda la escuadra. Luego haremos avanzar un vapor a la vez, con calma y método, mientras los demás aguardan inmóviles su turno. Tomará su tiempo, por supuesto, pero al menos podré responder de que cada casco llegará sin un solo rasguño.
>
> *Förlåt att jag avbryter era strategiska funderingar, min general, men jag har gått igenom säkerhetsmarginalerna inför kröken. Enligt mina beräkningar är det här en oacceptabel risk för våra fartyg. Om vi försöker ta oss igenom alla på en gång i ett sådant mörker är risken för en kollision alldeles för stor. Min bestämda rekommendation är stopp i maskin för hela eskadern. Sedan låter vi en ångare i taget gå fram, lugnt och metodiskt, medan de andra ligger stilla och väntar på sin tur. Det tar sin tid, förstås, men då kan jag åtminstone lova att varje skrov kommer fram utan en enda repa.*

**Comandante en Jefe (generalen från López stab)** *(skriven av Gemini)* · `resa_samtal_02`

*(Respira hondo, contempla las aguas oscuras y esboza una sonrisa ladina)*

> ¿Alto total a las máquinas? ¿Un vapor a la vez? ¡Válgame Dios! Admiro su entusiasmo por el orden y la buena crianza, se lo aseguro. Suena a un plan espléndido para un paseo dominical en una laguna de patos. Lamentablemente, caballero, tenemos un pequeño inconveniente con su cálculo de escritorio, y es que los brasileños y los porteños no están aquí para repartir medallas a la navegación prudente. Las orillas bullen de sus partidas de sabotaje en este preciso instante. Tienen baterías ocultas entre los juncos y nadadores con cargas explosivas que no desean otra cosa que ver uno de sus preciosos buques aparcado en mitad de la corriente.
>
> *Stopp i maskin? En ångare i taget? Milde himmel! Jag beundrar er iver för ordning och god uppfostran, det försäkrar jag. Det låter som en lysande plan för en söndagspromenad vid en ankdamm. Tyvärr, min herre, har vi ett litet problem med er skrivbordskalkyl, och det är att brasilianarna och porteñerna inte är här för att dela ut medaljer för försiktig navigering. Stränderna myllrar av deras sabotagepatruller i detta nu. De har dolda batterier i vassen och simmare med sprängladdningar som inte önskar något hellre än att se ett av era dyrbara fartyg parkerat mitt i strömmen.*

**Jefe de la Escuadra (kommendör Meza)** *(skriven av Gemini)* · `resa_samtal_03`

> ¿Y si tan solo avanzáramos a la marcha más lenta posible? Comprendo, ¡caramba!, la necesidad de no ser un blanco inmóvil, mas un avance cauteloso reduce el peligro de encallar o embestirnos entre nosotros. Sería harto lamentable que nos hundiéramos solos antes siquiera de avistar al enemigo.
>
> *Och om vi bara gick fram i lägsta möjliga fart? Jag förstår, caramba, att vi inte får bli ett stillastående mål, men en försiktig framfart minskar risken att gå på grund eller ramma varandra. Det vore mycket beklagligt om vi sänkte oss själva innan vi ens fått syn på fienden.*

**Comandante en Jefe (generalen från López stab)** *(skriven av Gemini)* · `resa_samtal_04`

*(Niega con la cabeza con una sonrisa amarga y serena)*

> ¡Bah! Pues pruébelo usted si tanto se le antoja, che ra'a. Ordene a sus maquinistas que se arrastren a dos nudos y observe lo que ocurre. El primer cañonazo desde la costa fallará por cincuenta varas. El siguiente caerá un poco más cerca. Y antes de que alcance usted a murmurar la palabra "prudencia", ya habrán ajustado la puntería y reducido sus finos vapores a leña humeante. Esto no es un maldito ejercicio de salón, comandante. Olvídese de esperar su turno. ¡Pya'e, pya'e! Si quiere conservar sus barcos en una pieza, más le vale mantener el vapor a presión, se crucen los rumbos o no. De lo contrario, nos tocará volver nadando hasta Asunción.
>
> *Bah! Pröva det då, om ni så gärna vill, min vän. Beordra era maskinister att krypa fram i två knop och se vad som händer. Det första kanonskottet från stranden missar med femtio varas. Nästa landar lite närmare. Och innan ni hunnit mumla ordet försiktighet har de justerat siktet och gjort era fina ångare till rykande ved. Det här är ingen förbaskad salongsövning, kommendörn. Glöm att vänta på er tur. Fort, fort! Vill ni behålla era fartyg hela gör ni bäst i att hålla ångtrycket uppe, vare sig kurserna korsas eller inte. Annars får vi simma hem till Asunción.*

## Resan nerför floden

**Utkiken** · `resa_kanon`

> ¡Cháke! ¡Cañonazo desde la orilla! ¡Nos están apuntando!
>
> *Se upp! Kanonskott från stranden! De siktar på oss!*

**Utkiken** · `resa_tyst`

> Se callaron. Ya no nos alcanzan.
>
> *De har tystnat. De når oss inte längre.*

**Lotsen** · `resa_vand`

> Punto de viraje a la vista, comandante.
>
> *Vändpunkten i sikte, kommendör.*

**Matrosen** · `resa_grund`

> ¡Ñandejára! ¡Encallamos en el banco de arena!
>
> *Herregud! Vi har gått på grund på sandbanken!*

**Matrosen** · `resa_krock`

> ¡Nos embistieron! ¡Revisen el casco, pya'e!
>
> *De törnade mot oss! Se över skrovet, fort!*

## Sjöslaget

**Jefe de la Escuadra (kommendör Meza)** · `sjo_anfall`

> ¡Adelante, muchachos! ¡Antes de que levanten presión!
>
> *Framåt, pojkar! Innan de hinner få upp ångan!*

**Kanonjären** · `sjo_eld`

> ¡Fuego!
>
> *Eld!*

**Kanonjären** · `sjo_aentring`

> ¡Garfios! ¡Al abordaje! ¡Jaha!
>
> *Änterhakar! Äntra! Nu går vi!*

**Matrosen** · `sjo_erovrad`

> ¡El barco es nuestro! ¡Arríen su bandera!
>
> *Skeppet är vårt! Hala deras flagga!*

**Matrosen** · `sjo_traff`

> ¡Nos han dado, comandante!
>
> *Vi är träffade, kommendör!*

**Utkiken** · `sjo_barroso`

> ¡Cháke! ¡El Amazonas viene a toda máquina! ¡Quiere embestirnos!
>
> *Se upp! Amazonas kommer i full fart! Han vill ramma oss!*

**Utkiken** · `sjo_loss`

> ¡El brasileño leva anclas!
>
> *Brasilianaren lättar ankar!*

**Matrosen** · `sjo_sjunker`

> ¡Se hunde! ¡A los botes, pya'e!
>
> *Hon sjunker! Till båtarna, fort!*

**Matrosen** · `sjo_grund`

> ¡Encallamos, comandante!
>
> *Vi har gått på grund, kommendör!*

**Jefe de la Escuadra (kommendör Meza)** · `sjo_slut`

> Se acabó. Recojan a los heridos, de los dos lados.
>
> *Det är över. Ta hand om de sårade, på båda sidor.*

## Slutet: den militära segern

**Berättaren** *(utkast)* · `slut_militar`

> De hissade den vita flaggan en grå morgon. Kanonerna tystnade en efter en, som om de skämdes. Du hade gjort det som alla sa var omöjligt. Du slog tillbaka, och du slog hårdare än de någonsin hade slagit dig. Och det fungerade. Det är det svåraste att säga. Det fungerade. I byarna längs floden står husen kvar, men det är tyst i dem. Pojken längst in i klassrummet sitter nu på tronen han ville ha. Ingen mobbar honom längre. Ingen sitter bredvid honom heller. Var det här det bästa som kunde hända? Det är du som vet hur många som inte kom hem.

## Slutet: den diplomatiska segern

**Berättaren** *(utkast)* · `slut_diplomati`

> Det började med ett brev som kom för sent till Lima. Det slutade med att en hel kontinent lyssnade. Vi är små, sa du, men vi är många. Först skrattade de. Sedan slutade de skratta. Den morgonen stod den paraguayanska armén ensam på slätten mot en mycket större. Och så, över kullen: Bolivias fanor. Perus. Chiles. Ecuadors. Ingen avlossade ett skott. En brasiliansk general sänkte långsamt sin värja, som en man som plötsligt förstår att rummet är fullt. Pojken längst in i klassrummet hade inte blivit starkare. Han hade slutat vara ensam. Och de två vid fönstret satte sig ner.

## Slutet: demokratin

**Berättaren** *(utkast)* · `slut_demokrati`

> Det svåraste slaget utkämpades inte på någon flod. Det utkämpades i ett palats, med ord, mot en man som trodde att landet var han själv. Du vann inte över honom. Du vann över dem som stod runt honom. Vakten som sänkte geväret. Officeren som lade ner sin värja. Tjänaren som öppnade fönstret. Den som vågar förändra sig själv inifrån gör något modigare än den som besegrar en fiende. Han besegrar sina egna demoner. Folket röstade för fred, och kriget tog slut, inte för att någon vann det, utan för att ingen längre ville föra det. I klassrummet ställdes bänkarna i en ring.

## Slutet: som det verkligen gick

**Berättaren** *(utkast)* · `slut_historia`

> Det tog fem år. Det slutade vid Cerro Corá i norr, den första mars artonhundrasjuttio. Paraguay förlorade en stor del av sitt folk. Hur stor del grälar historikerna fortfarande om, men ingen grälar om att det var för många. Länder byggs upp igen, men det tog generationer. Pojken längst in i klassrummet blev en berättelse. Vissa berättar den som en hjältesaga, andra som en varning. Kanske är den båda. Det här var hur det faktiskt gick. Du har sett att det kunde ha gått annorlunda.

## Slutet: ett mildare slut

**Berättaren** *(utkast)* · `slut_mildare`

> Kriget tog slut i augusti 1869. Paraguay förlorade det. Men när Piribebuy hade fallit gick armén inte vidare upp i bergen. López fördes nedför floden i bojor på en brasiliansk ångare, förbi stranden där han en gång lät Marquês de Olinda föras in. Den 16 augusti hände ingenting på slätten vid Acosta Ñu. Gräset stod orört. Det är det enda monument det här slutet har: en dag då ingenting hände. Landet var slaget, fattigt och ockuperat, och det skulle ta generationer att bygga upp det igen. Men det fanns fler kvar som kunde bygga.

## Slutet: sjukhuset i Piribebuy

**Berättaren** *(utkast)* · `slut_sjukhus`

> I Piribebuy stod sjukhuset tomt när staden föll. De som hade legat där var redan över åsen, burna längs en bakväg i regnet. Det ändrade inte krigets gång. Det ändrade allt för dem som bars.

## Slutet: exilen

**Berättaren** *(utkast)* · `slut_exil`

> Vid Cerro Corá bröt resterna av armén igenom och försvann norrut genom skogarna, mot Bolivia. Det ändrade ingenting och allt. Paraguay var slaget och ockuperat, precis som i historien. Men någonstans bortom Chaco fanns en fana, en regering i exil och några hundra man som aldrig hade kapitulerat. I klassrummet står en bänk tom. Ingen vet om han kommer tillbaka, och ingen vet om de vill det.

## Slutet: freden med Argentina 1866

**Berättaren** *(utkast)* · `slut_fred_1866`

> Det slutade inte på något slagfält. Det slutade i en palmlund i regnet, med två trötta män och ett papper. Argentina gick hem. Brasilien stod kvar vid floden en vinter till, utan argentinskt bröd och argentinska hamnar, och sedan gick också kejsarens armé. Ingen i Buenos Aires kallade det en seger, och ingen i Asunción kallade det ett nederlag. De två vid fönstret hade slutat vara två. Mer än så behövdes inte.

## Slutet: freden 1866, López avgår

**Berättaren** *(utkast)* · `slut_fred_lopez`

> Freden kostade en man. Francisco Solano López lämnade över till vicepresidenten och gick ombord på en ångare till Europa. Han såg aldrig palatset som byggdes åt honom färdigt. Men han gick som segraren från Curupayty, och de som stod på kajen levde.

## Slutet: freden 1866, priset

**Berättaren** *(utkast)* · `slut_fred_land`

> Freden hade ett pris, och det stod på pappret i palmlunden. Kartan i klassrummet ritades om. Marskalken satt kvar. Folket glömde inte vad det kostade, men de levde för att minnas det.

## Slutet: stationen

**Berättaren** · `slut_station_svard`

> Spåren ligger kvar utanför stationen i Asunción, och tåget går i tid. Det är gott om plats i vagnarna.

**Berättaren** · `slut_station_bordet`

> Utanför stationen i Asunción delar sig spåren. På skyltarna står namn på städer i andra länder.

**Berättaren** · `slut_station_folket`

> På perrongen i Asunción trängs folk med korgar och höns. Tåget är försenat, och ingen av dem gör honnör.

**Berättaren** · `slut_station_mildare`

> Utanför stationen i Asunción är spåren trasiga. Men någon har lagt dit en ny sliper.

**Berättaren** · `slut_station_flickan`

> På perrongen står en flicka med två flätor. Hon väntar på ett tåg som inte går än.

**Berättaren** · `slut_station_historia`

> Vagnarna står kvar på stationen i Asunción. Utanför finns inga spår. Nu vet du varför.

## Slutet: det dolda slutet

**Berättaren** *(utkast)* · `slut_dolt`

> Du har slagit tillbaka hårdare. Du har hittat vänner. Du har förändrat dig själv. Tre gånger har du suttit längst in i klassrummet, och tre gånger har du valt olika. Det låg aldrig något rätt svar och väntade i lärarens bok. Det fanns bara det här: den som blir slagen får välja vem han blir efteråt. De två vid fönstret fick också välja. Nästa gång du ser ett bråk, på en skolgård eller mellan två länder, vet du något som de flesta inte vet. Du vet hur många sätt det kunde ha slutat på.

## Slaget: Estero Bellaco

**Berättaren** · `brief_bellaco` · genomgången

> De allierade har just gått över Paraná, och general Flores förtrupp ligger i läger på träskets södra kant. Vid middagstid bröt överste Díaz fram genom passen och överrumplade den. Fyra kanoner och flera vagnar med moderna vapen togs. Men Díaz förföljde för långt, Osórios brasilianare hann fram, och paraguayanerna pressades tillbaka med svåra förluster.

**Budbäraren** · `forst_bellaco_3` · tur 3

> Osórios brasilianare kommer upp söderifrån!

**Budbäraren** · `forst_bellaco_5` · tur 5

> Argentinska kolonner syns i sydost!

**Berättaren** · `efter_bellaco_lysande` · efter slaget, lysande seger

> Kanonerna, vagnarna och fanorna är över passen innan Osório hinner fram, och divisionen är nästan oskadd. Det här är slaget Díaz borde ha utkämpat.

**Berättaren** · `efter_bellaco_seger` · efter slaget, seger

> Lägret och batteriet är plundrade och divisionen är hemma. Bytet är detsamma som i verkligheten, men det kostade mindre.

**Berättaren** · `efter_bellaco_taktisk` · efter slaget, taktisk seger

> Bytet kom hem, men till ett högt pris. Ungefär så gick det på riktigt: ett djärvt överfall som kostade mer än det gav.

**Berättaren** · `efter_bellaco_nederlag` · efter slaget, nederlag

> För mycket av divisionen blev kvar söder om träsket. Bytet var inte värt det.

## Slaget: Första Tuyutí

**Berättaren** · `brief_tuyuti` · genomgången

> López kastade nästan hela armén mot det allierade lägret vid Tuyutí. Kolonnerna skulle slå till samtidigt från flera håll, men Barrios kom fram utmattad och försenad genom Sauceskogen, och signalraketen gick först strax före tolv. Anfallen maldes ner ett i taget, inte minst framför Mallets räfflade kanoner. Det blev Sydamerikas största fältslag.

**Budbäraren** · `forst_tuyuti_3` · tur 3

> Barrios kolonn bryter fram ur Sauceskogen i väster!

**Berättaren** · `efter_tuyuti_lysande` · efter slaget, lysande seger

> Den allierade armén är bruten. Det som i verkligheten blev Paraguays katastrof har blivit dess största seger, och resterna flyr mot Paraná och flottans kanoner.

**Berättaren** · `efter_tuyuti_seger` · efter slaget, seger

> Lägret är genombrutet på flera ställen och de allierade måste dra sig tillbaka för att ordna om sig. Paraguay har köpt sig månader, och armén finns kvar.

**Berättaren** · `efter_tuyuti_taktisk` · efter slaget, taktisk seger

> Två mål tagna, och armén finns kvar. Det är redan långt bättre än det som faktiskt hände, då tusentals paraguayaner blev liggande framför kanonerna.

**Berättaren** · `efter_tuyuti_nederlag` · efter slaget, nederlag

> Kolonnerna maldes ner en i taget, precis som den 24 maj 1866. Paraguays bästa armé finns inte längre.

## Slaget: Curupayty

**Berättaren** · `brief_curupayty` · genomgången

> Omkring 20 000 brasilianare och argentinare stormade general Díaz skyttegravar, sedan flottans pansarskepp hade beskjutit dem hela morgonen. Bakom vallarna stod 5 000 man och 49 kanoner. Anfallet bröt samman i leran framför graven: de allierade förlorade över 4 000 man, Paraguay 92. Det var Paraguays största seger i kriget.

**Budbäraren** · `forst_curupayty_4` · tur 4

> Andra vågen går fram ur lägret vid Curuzú!

**Berättaren** · `efter_curupayty_lysande` · efter slaget, lysande seger

> Inte en flagga förlorad. De allierade kolonnerna ligger kvar i leran framför graven, precis som den 22 september 1866.

**Berättaren** · `efter_curupayty_seger` · efter slaget, seger

> Linjen sviktade på ett ställe men höll. De allierade drar sig tillbaka mot Curuzú.

**Berättaren** · `efter_curupayty_taktisk` · efter slaget, taktisk seger

> Curupayty håller, men bara nätt och jämnt, och till ett pris som den verkliga segern aldrig kostade.

**Berättaren** · `efter_curupayty_nederlag` · efter slaget, nederlag

> Linjen är genombruten och vägen till Humaitá ligger öppen. I verkligheten höll Díaz den med 92 mans förlust.

## Slaget: Driv dem i floden

**Berättaren** · `brief_h_patria` · genomgången

> I verkligheten slutade Tuyutí i katastrof för Paraguay. Men om kolonnerna hade slagit till samtidigt och den allierade armén hade brutits? Då hade resterna trängts ihop mot Paraná vid landstigningsplatsen, med flottans kanoner som enda skydd.

**Berättaren** · `efter_h_patria_lysande` · efter slaget, lysande seger

> Den allierade armén finns inte längre på paraguayansk mark. Flottan ligger kvar på floden, men den har ingen armé att bära.

**Berättaren** · `efter_h_patria_seger` · efter slaget, seger

> Landstigningsplatsen är tagen. Det som finns kvar av armén har räddats över till Corrientes under flottans kanoner.

**Berättaren** · `efter_h_patria_taktisk` · efter slaget, taktisk seger

> Brohuvudet har krympt till en remsa under flottans kanoner. De allierade sitter kvar, men de kan inte röra sig.

**Berättaren** · `efter_h_patria_nederlag` · efter slaget, nederlag

> Brohuvudet höll. Flottans kanoner och de hastigt grävda vallarna räckte, och de allierade får tid att hämta sig.

## Slaget: Ilmarschen mot Paysandú

**Berättaren** · `brief_h_paysandu` · genomgången

> Paraguays bundsförvanter i Uruguay var Blancos, partiet som satt i Montevideo. Brasilien gick in för att hjälpa Flores Colorados, och från början av december 1864 belägrades Paysandú, som general Leandro Gómez försvarade. I verkligheten skickade López armén norrut mot Mato Grosso, och Paysandú föll den 2 januari 1865. Först i maj 1865, när kriget i Uruguay redan var förlorat, marscherade Estigarribias kolonn ner längs Uruguayfloden. Den gav upp vid Uruguaiana när all mat utom socker var slut. Här går kolonnen söderut direkt.

**Berättaren** · `efter_h_paysandu_lysande` · efter slaget, lysande seger

> Kolonnen kommer fram i tid, frisk och stridsduglig. Flores belägrare får Paraguays armé i ryggen och Leandro Gómez kan bryta ut. I verkligheten föll Paysandú den 2 januari 1865, och ingen kom.

**Berättaren** · `efter_h_paysandu_seger` · efter slaget, seger

> Kolonnen kommer fram i tid, trött men stridsduglig. Det räcker för att belägringen ska hävas, åtminstone för en tid.

**Berättaren** · `efter_h_paysandu_taktisk` · efter slaget, taktisk seger

> Kolonnen når Colón, men det är en sliten armé som står vid floden. Den kan hota belägrarna, inte slå dem.

**Berättaren** · `efter_h_paysandu_nederlag` · efter slaget, nederlag

> Kolonnen kom inte fram i tid eller i ett skick att slåss. Det var så det gick för Estigarribia ett halvår senare: sjukdomar, hunger och till sist kapitulation vid Uruguaiana.

## Slaget: Riachuelo: maskinrummet och resan

**Berättaren** · `brief_riachuelo` · genomgången

> Den brasilianska flottan ligger för ankar vid Riachuelo nedanför Corrientes, och besättningarna sover i land. López plan är att Meza ska gå nedför floden i mörkret med nio ångare och sju chatas på släp och äntra fartygen före gryningen. I verkligheten gick Yberás maskin sönder vid Nuatá-pytá, två legua från Humaitá. Timmar gick förlorade, och flottan kom fram i fullt dagsljus. Elden öppnades 9.25, överraskningen var borta och slaget förlorat.

## Kriget: Prolog: klassrummet

**Berättaren** *(utkast)* · `krig_prolog_1` · scen

> November 1864. Den brasilianska ångaren Marquês de Olinda går uppför Paraguayfloden med Mato Grossos nye guvernör ombord. López skickar kanonbåten Tacuarí efter den. När ångaren förs tillbaka till Asunción finns det ingen väg tillbaka.

## Kriget: Norr eller söder?

**Berättaren** *(utkast)* · `krig_val_ns_1` · vägval

> Armén står redo. Norrut ligger Mato Grosso, nästan oförsvarat och fullt av vapen och krut. Söderut, 620 kilometer bort genom Corrientes träsk, håller Paraguays vänner i Uruguay på att förlora Paysandú.

**Berättaren** *(utkast)* · `krig_val_ns_2` · vägval

> Du hinner bara med det ena.

## Kriget: Vilken kolonn?

**Berättaren** *(utkast)* · `krig_val_kolonn_1` · vägval

> Två kolonner går söderut längs Uruguayfloden, en på var strand: Estigarribia med huvudstyrkan mot Uruguaiana på den östra, major Duarte med omkring 3 000 man mot Yatay på den västra.

**Berättaren** *(utkast)* · `krig_val_kolonn_2` · vägval

> Du kan bara vara på ett ställe. Den andra kolonnen får klara sig själv.

## Kriget: Order till major Duarte

**Berättaren** *(utkast)* · `krig_order_yatay_1` · scen

> Du rider med Estigarribia på den östra stranden. På den västra står major Pedro Duarte med omkring 3 000 man och inga kanoner, och söderifrån kommer Flores med tre gånger så många.

**Berättaren** *(utkast)* · `krig_order_yatay_2` · scen

> Duarte gör det du skriver. Det du inte skriver avgör han själv, och han går hellre fram än tillbaka.

## Kriget: Order till överstelöjtnant Estigarribia

**Berättaren** *(utkast)* · `krig_order_uruguaiana_1` · scen

> Du rider med Duarte på den västra stranden. På den östra går överstelöjtnant Antonio Estigarribia med huvudstyrkan mot staden Uruguaiana, och brasilianerna samlar sig runt honom.

**Berättaren** *(utkast)* · `krig_order_uruguaiana_2` · scen

> Estigarribia gör det du skriver. Det du inte skriver avgör han själv, och han tvekar gärna tills det är för sent.

## Kriget: Förfölja eller förhandla?

**Berättaren** *(utkast)* · `krig_val_curupayty_1` · vägval

> Den allierade armén är skakad efter Curupayty, och i Buenos Aires ropar tidningarna på fred. I historien gjorde López ingenting med segern.

**Berättaren** *(utkast)* · `krig_val_curupayty_2` · vägval

> Vad gör du?

## Kriget: Budet över linjerna

**Berättaren** *(utkast)* · `krig_val_budet_1` · vägval

> Ni vet nu att det är vattnet. På andra sidan linjerna, en halv mil bort, bär de ut sina döda varje morgon, och deras läkare eldar tjärtunnor mot den dåliga luften.

**Berättaren** *(utkast)* · `krig_val_budet_2` · vägval

> En ryttare med vit flagga och ett brev från Capitana Gómez skulle räcka. Skickar du honom?

## Kriget: Natten i tältet

**Berättaren** *(utkast)* · `krig_taltet_1` · scen

> 1867 kommer två främlingar genom linjerna. Washburn, Förenta staternas minister i Asunción, försöker medla på våren. På sensommaren kommer Gould, sekreterare vid den brittiska legationen i Buenos Aires, med ett färdigt förslag: fred, och López reser till Europa.

**Berättaren** *(utkast)* · `krig_taltet_2` · scen

> I morgon ska marskalken svara. I natt brinner ett ensamt ljus i hans tält, och vakten släpper in dig.

## Kriget: Medlarna

**Berättaren** *(utkast)* · `krig_medlarna_1` · vägval

> Morgonen efter ger López sitt svar till Gould. De allierade kan tänka sig villkoren. Allt hänger på den sista punkten: att marskalken lämnar landet.

**Berättaren** *(utkast)* · `krig_medlarna_2` · vägval

> Han tänker säga nej. Det enda som kan ändra saken är att du har så många vänner bakom dig att du kan kräva en annan sista punkt.

## Kriget: Följa López eller stanna?

**Berättaren** *(utkast)* · `krig_val_lopez_1` · vägval

> Vid årsskiftet rider López österut mot bergen med en handfull ryttare, för att bygga en ny armé av dem som finns kvar.

**Berättaren** *(utkast)* · `krig_val_lopez_2` · vägval

> Du måste bestämma dig i natt.

## Kriget: Stanna hos folket

**Berättaren** *(utkast)* · `krig_h_stanna_1` · vad om

> Vad om. Du rider inte efter López. I Asunción finns tryckaren, löjtnanten som tvivlar och alla som har läst lapparna under dörrarna. De har väntat på att någon ska stanna.

**Berättaren** *(utkast)* · `krig_h_stanna_2` · vad om

> Innan López lämnar slätten rider han en sista natt till det tomma palatset för att hämta det han inte vill lämna kvar. Det är där du väntar på honom, med en värja och allt du har lärt dig.

## Kriget: Caxias går

**Berättaren** *(utkast)* · `krig_caxias_1` · scen

> Januari 1869. De allierade går in i ett nästan tomt Asunción. Marskalk Caxias, sjuk och trött på kriget, anser att det är vunnet: armén är slagen och huvudstaden tagen. Han ber att få lämna befälet och reser hem.

**Berättaren** *(utkast)* · `krig_caxias_2` · scen

> I Rio de Janeiro ser kejsaren det annorlunda. Fördraget säger att López ska bort, och López lever. I april tar kejsarens svärson, greven av Eu, över armén.

**Berättaren** *(utkast)* · `krig_caxias_3` · scen

> Någonstans mellan de två männen avgörs hur kriget ska sluta.

## Kriget: Kejsaren lyssnar

**Berättaren** *(utkast)* · `krig_h_brevet_1` · vad om

> Vad om. Brevet nådde fram. I det låg listorna: stupade, sjuka, pojkar i för stora uniformer, nedtecknade av paraguayanska officerare som inte längre trodde på kriget. Caxias lade dem på kejsarens bord innan han drog sig tillbaka.

**Berättaren** *(utkast)* · `krig_h_brevet_2` · vad om

> Kejsaren ger efter på en punkt. När López är fångad ska armén gå hem. Det blir ingen jakt genom bergen på det som finns kvar av ett folk.

## Kriget: Acosta Ñu

**Berättaren** *(utkast)* · `krig_acosta_1` · scen

> 16 augusti 1869. Slätten vid Acosta Ñu.

**Berättaren** *(utkast)* · `krig_acosta_2` · scen

> För att ge López tid att komma undan ställer general Caballero upp eftertruppen mot hela den allierade armén. Det som finns kvar att ställa upp är mest pojkar och gamla män. De håller emot en hel dag.

**Berättaren** *(utkast)* · `krig_acosta_3` · scen

> I Paraguay är den 16 augusti barnens dag.

**Berättaren** *(utkast)* · `krig_acosta_4` · scen

> Det här slaget spelas inte. Det finns ingenting att vinna här.

## Åskstenen: Floden

**Teniente Rojas (Åskstenen)** · `ask_flod_01` · samtal

> Río Apa. På andra sidan ligger Mato Grosso, och någonstans i det ligger Tamóis tempel.

**Cabo Villalba (Åskstenen)** · `ask_flod_02` · samtal

> Och mellan oss och det ligger ett tjugotal kajmaner. Jag räknade ögonen och delade med två.

**Teniente Rojas (Åskstenen)** · `ask_flod_03` · samtal

> Någon får simma över med repet och knyta fast det, så går vi andra armgång. Jag hade gärna gått själv, men jag kan inte simma.

**Sargento Bloom (Åskstenen)** · `ask_flod_04` · samtal

> Jag kan. Rakt ner.

**Payé Arandú (Åskstenen)** · `ask_flod_05` · samtal

> Floden är släkt med min hustru. Vi talar inte med varandra.

**Sensei Takeda (Åskstenen)** · `ask_flod_06` · samtal

> Jag bär saken.

**Teniente Rojas (Åskstenen)** · `ask_flod_07` · samtal

> Vilken sak?

**Sensei Takeda (Åskstenen)** · `ask_flod_08` · samtal

> Saken. Från Japan. Den får inte bli blöt.

**Capitana Gómez (Åskstenen)** · `ask_flod_09` · samtal

> Jag är er läkare. Blir jag biten finns det ingen här som kan sy ihop mig.

**Teniente Rojas (Åskstenen)** · `ask_flod_10` · samtal

> Då rekommenderar jag att ni inte blir biten, min kapten.

**Capitana Gómez (Åskstenen)** · `ask_flod_11` · samtal

> Ge mig repet. Och min kniv.

**Cabo Villalba (Åskstenen)** · `ask_flod_12` · samtal

> Det där är ingen kniv. Det är ett svärd med dåligt självförtroende.

**Capitana Gómez (Åskstenen)** · `ask_over_01` · samtal

> Repet sitter! Kom, en i taget!

**Cabo Villalba (Åskstenen)** · `ask_over_02` · samtal

> Titta inte ner, Bloom.

**Sargento Bloom (Åskstenen)** · `ask_over_03` · samtal

> Jag tittar inte ner. Något där nere tittar upp.

**Sensei Takeda (Åskstenen)** · `ask_over_04` · samtal

> Saken är torr.

## Åskstenen: Djungeln

**Payé Arandú (Åskstenen)** · `ask_djungel_01` · samtal

> Härifrån går vi dit skogen låter oss gå. Tamóis märken sitter i träden. Tre jack, alltid på högra sidan.

**Sargento Bloom (Åskstenen)** · `ask_djungel_02` · samtal

> Det är väldigt tyst.

**Payé Arandú (Åskstenen)** · `ask_djungel_03` · samtal

> Skogen är bara tyst när någon annan jagar.

**Teniente Rojas (Åskstenen)** · `ask_djungel_04` · samtal

> Jag går först. Håll ihop, och ingen skjuter på något som är sött.

## Åskstenen: Lägret

**Brasiliansk jägare (Åskstenen)** · `ask_lager_01` · samtal

> Meu Deus.

**Teniente Rojas (Åskstenen)** · `ask_lager_02` · samtal

> Buenas noches. Vi söker ett tempel.

**Capitão Duarte (Åskstenen)** · `ask_lagerefter_01` · samtal

> Nog. Mina pojkar har fått nog.

**Teniente Rojas (Åskstenen)** · `ask_lagerefter_02` · samtal

> Då har vi samma åsikt, kapten.

**Capitana Gómez (Åskstenen)** · `ask_lagerefter_03` · samtal

> Lägg er ner, den där axeln måste sys. Ni också. Och ni där borta, sluta blöda på mina förband.

**Capitão Duarte (Åskstenen)** · `ask_lagerefter_04` · samtal

> Ni skjuter oss först och lagar oss sedan?

**Capitana Gómez (Åskstenen)** · `ask_lagerefter_05` · samtal

> Jag hade gärna börjat i andra änden.

**Capitão Duarte (Åskstenen)** · `ask_lagerefter_06` · samtal

> Templet ligger där uppe. Vi skickade in tolv man i förrgår. Vi har slutat vänta.

## Åskstenen: Templet

**Payé Arandú (Åskstenen)** · `ask_tempel_01` · samtal

> Huset är äldre än spanjorerna. De som kom för att ta stenen ligger kvar där inne.

**Teniente Rojas (Åskstenen)** · `ask_tempel_02` · samtal

> Ligger är bra.

**Payé Arandú (Åskstenen)** · `ask_tempel_03` · samtal

> Jag sa inte att de låg stilla.

## Åskstenen: Vid altaret

**Teniente Rojas (Åskstenen)** · `ask_final_01` · samtal

> Altaret är tomt. Någon har tagit åskstenen och lämnat en fimp.

**Payé Arandú (Åskstenen)** · `ask_final_02` · samtal

> Rök. Tobak. Och fotspår som går baklänges. Jag vet vem som har varit här.

**Cabo Villalba (Åskstenen)** · `ask_final_03` · samtal

> Vi har sällskap först. De sista jägarna har följt våra spår hela vägen.

**Sargento Bloom (Åskstenen)** · `ask_final_04` · samtal

> Och golvet rör på sig.

**Sensei Takeda (Åskstenen)** · `ask_final_05` · samtal

> Jag håller i saken.

**Teniente Rojas (Åskstenen)** · `ask_final_06` · samtal

> Rummet är för trångt för sex. En av oss går fram. De andra håller dörren.

## Åskstenen: Floden, rop

**Cabo Villalba (Åskstenen)** · `ask_rop_kajv_1` · ropas under spelet

> Ögon till vänster! Dyk under den!

**Cabo Villalba (Åskstenen)** · `ask_rop_kajv_2` · ropas under spelet

> Kajman till vänster! Ner med er!

**Cabo Villalba (Åskstenen)** · `ask_rop_kajh_1` · ropas under spelet

> Ögon till höger! Dyk under den!

**Cabo Villalba (Åskstenen)** · `ask_rop_kajh_2` · ropas under spelet

> Kajman till höger! Ner med er!

**Cabo Villalba (Åskstenen)** · `ask_rop_kajf_1` · ropas under spelet

> Kajman rakt fram! Dyk!

**Cabo Villalba (Åskstenen)** · `ask_rop_kajf_2` · ropas under spelet

> Rakt fram! Den ligger vid ytan, så gå under!

**Payé Arandú (Åskstenen)** · `ask_rop_pirv_1` · ropas under spelet

> Vattnet kokar till vänster. Pirajer! Håll höger!

**Payé Arandú (Åskstenen)** · `ask_rop_pirh_1` · ropas under spelet

> Vattnet kokar till höger. Pirajer! Håll vänster!

**Payé Arandú (Åskstenen)** · `ask_rop_pirf_1` · ropas under spelet

> Fåglarna cirklar rakt fram! Pirajer! Simma runt!

**Cabo Villalba (Åskstenen)** · `ask_rop_stockv_1` · ropas under spelet

> Stock från vänster! Dyk!

**Teniente Rojas (Åskstenen)** · `ask_rop_sten_1` · ropas under spelet

> Bakom stenen är det lugnt. Hämta andan där!

**Cabo Villalba (Åskstenen)** · `ask_rop_grepp_1` · ropas under spelet

> HUGG! HUGG DEN PÅ NOSEN!

**Sargento Bloom (Åskstenen)** · `ask_rop_fri_1` · ropas under spelet

> Den simmar hem och klagar!

**Sargento Bloom (Åskstenen)** · `ask_rop_fri_2` · ropas under spelet

> Bra! Den kommer att tänka på er länge!

**Sargento Bloom (Åskstenen)** · `ask_rop_luft_1` · ropas under spelet

> Hon behöver luft!

**Payé Arandú (Åskstenen)** · `ask_rop_blod_1` · ropas under spelet

> Ni blöder! Pirajerna känner det!

**Sensei Takeda (Åskstenen)** · `ask_rop_halv_1` · ropas under spelet

> Halvvägs! Det är här floden är som argast!

**Teniente Rojas (Åskstenen)** · `ask_rop_nara_1` · ropas under spelet

> Nästan framme! Trädet lutar åt er!

## Åskstenen: Djungeln, rop

**Payé Arandú (Åskstenen)** · `ask_djungel_rop_lian` · ropas under spelet

> Lianer. Macheten, löjtnant. Hugg er igenom.

**Payé Arandú (Åskstenen)** · `ask_djungel_rop_marke` · ropas under spelet

> Tre jack. Vi går rätt.

**Cabo Villalba (Åskstenen)** · `ask_djungel_rop_tyst` · ropas under spelet

> Det rörde sig något. Stort. Det går på två ben.

**Payé Arandú (Åskstenen)** · `ask_djungel_rop_ava` · ropas under spelet

> Jaguareté-avá! Människojaguaren! Sikta på bröstet!

**Sargento Bloom (Åskstenen)** · `ask_djungel_rop_avadod` · ropas under spelet

> Den var inte söt.

**Teniente Rojas (Åskstenen)** · `ask_djungel_rop_ras` · ropas under spelet

> Marken ger vika! Håll i er!

**Cabo Villalba (Åskstenen)** · `ask_djungel_rop_ras2` · ropas under spelet

> Det finns ingenting att hålla i!

## Åskstenen: Lägret, rop

**Cabo Villalba (Åskstenen)** · `ask_lager_rop_strid` · ropas under spelet

> Jägarbataljonen! De är riktigt bra! Ta skydd!

**Cabo Villalba (Åskstenen)** · `ask_lager_rop_tunna` · ropas under spelet

> Kruttunnorna! Skjut på kruttunnorna!

**Sargento Bloom (Åskstenen)** · `ask_lager_rop_kapten` · ropas under spelet

> Officeren vid stora tältet! Den med sabeln!

**Sargento Bloom (Åskstenen)** · `ask_lager_rop_vagn` · ropas under spelet

> Grinden är låst. Jag tar deras krutvagn och knuffar dit den. Täck mig!

**Capitana Gómez (Åskstenen)** · `ask_lager_rop_vagn2` · ropas under spelet

> De kommer från båda sidorna! Skydda Bloom!

**Sargento Bloom (Åskstenen)** · `ask_lager_rop_framme` · ropas under spelet

> Den står vid grinden! Alla bakåt! SKJUT PÅ VAGNEN!

**Capitana Gómez (Åskstenen)** · `ask_lager_rop_nara` · ropas under spelet

> Längre bort! Gå längre bort från vagnen!

**Sensei Takeda (Åskstenen)** · `ask_lager_rop_bom` · ropas under spelet

> Grinden är öppen.

**Capitana Gómez (Åskstenen)** · `ask_lager_rop_lagtliv` · ropas under spelet

> Rojas! Skydda er en stund, så stoppar ni blödningen!

## Åskstenen: Templet, rop

**Sargento Bloom (Åskstenen)** · `ask_tempel_rop_port` · ropas under spelet

> Porten! Rojas! Den går inte att rubba!

**Payé Arandú (Åskstenen)** · `ask_tempel_rop_port2` · ropas under spelet

> Vi hittar en annan väg in! Sök upp solen och månen, de öppnar den stora dörren!

**Teniente Rojas (Åskstenen)** · `ask_tempel_rop_forsta` · ropas under spelet

> Buenas noches. Nej. Nej, ligg kvar.

**Teniente Rojas (Åskstenen)** · `ask_tempel_rop_spjut` · ropas under spelet

> Hål i golvet. Hål brukar betyda något.

**Teniente Rojas (Åskstenen)** · `ask_tempel_rop_bossa` · ropas under spelet

> Blooms elefantbössa har en släkting. Tack så mycket.

**Teniente Rojas (Åskstenen)** · `ask_tempel_rop_fyllt` · ropas under spelet

> Självklart. Allihop samtidigt.

**Teniente Rojas (Åskstenen)** · `ask_tempel_rop_sol` · ropas under spelet

> Solen. En kvar.

**Teniente Rojas (Åskstenen)** · `ask_tempel_rop_mane` · ropas under spelet

> Månen. En kvar.

**Teniente Rojas (Åskstenen)** · `ask_tempel_rop_bada` · ropas under spelet

> Sol och måne. Nu till den stora dörren.

**Teniente Rojas (Åskstenen)** · `ask_tempel_rop_last` · ropas under spelet

> Två fördjupningar i dörren. En rund, en som en skära.

**Teniente Rojas (Åskstenen)** · `ask_tempel_rop_hopp` · ropas under spelet

> Det där lät som ett helt kompani som reser sig.

**Teniente Rojas (Åskstenen)** · `ask_tempel_rop_kapten` · ropas under spelet

> Den där var någon viktig. Förut.

**Teniente Rojas (Åskstenen)** · `ask_tempel_rop_dorr` · ropas under spelet

> Den öppnar sig.

## Uppdraget: sjukhuset i Piribebuy

**Berättaren** · `sjh_in1`

> Piribebuy, kvällen den 11 augusti 1869. Sjukhuset är en lång lada med halmtak. I väster hörs kanonerna, än så länge som åska.

**Doña Isabel (sjukhuset)** · `sjh_in2`

> De som kan gå har gått. Här ligger de som inte kan. Och så barnen.

**Berättaren** · `sjh_in3`

> Capitana Gómez är fruktad längs hela Paraná för sina knivar. I kväll har hon en rulle linne i händerna.

**Capitana Gómez (Åskstenen)** · `sjh_liten`

> Du är inte skadad, lilla vän. Du är bara rädd. Det är jag också.

**Capitana Gómez (Åskstenen)** · `sjh_tystforst`

> Den som skriker har luft i lungorna. Jag börjar med den som är tyst.

**Berättaren** · `sjh_blek1`

> Medan hon lindar har pojken bredvid blivit allt blekare. Han har inte sagt ett ord på hela tiden.

**Capitana Gómez (Åskstenen)** · `sjh_blek2`

> Förlåt mig. Dig skulle jag ha sett först.

**Pojken som är tyst (sjukhuset)** · `sjh_ont1`

> Gör det ont på dig också?

**Capitana Gómez (Åskstenen)** · `sjh_ont2`

> Ibland.

**Berättaren** · `sjh_ont3`

> Han nickar, som om det var det svar han hade väntat sig.

**Berättaren** · `sjh_ut1`

> Pojken med knät slutar skrika när han får hålla i rullen själv.

**Berättaren** · `sjh_ut2`

> Den minsta får en remsa runt handen, för rättvisans skull, och somnar mot Gómez axel innan knuten är knuten.

**Berättaren** · `sjh_ut3`

> En kanon, närmare nu. Halmen i taket rör sig.

**Capitana Gómez (Åskstenen)** · `sjh_ut4`

> Bär ut dem. Bakvägen. Nu.

**Berättaren** · `sjh_vag1` · medan man spelar

> Bakvägen är lera. Rojas går först, med lyktan skyddad under kappan.

**Berättaren** · `sjh_vag2` · medan man spelar

> Bloom bär ett litet barn i de händer som har knäckt ryggrader.

**Berättaren** · `sjh_vag3` · medan man spelar

> Sammanbiten. Med en tår i ögonvrån som ingen låtsas se.

**Berättaren** · `sjh_vag4` · medan man spelar

> Takeda går efter, tyst som en vålnad. Ett barn över var axel i stället för ett i famnen.

**Berättaren** · `sjh_vag5` · medan man spelar

> Ett av barnen har somnat mot hans hals. Han som aldrig ändrar takt går långsammare.

**Berättaren** · `sjh_vag6` · medan man spelar

> Bakom dem har fler börjat bära: kvinnor från staden, gamla män, sårade som stöder sårade.

**Berättaren** · `sjh_vag7` · medan man spelar

> Kanonerna i väster har börjat skjuta in sig.

**Berättaren** · `sjh_as1`

> Uppe på åsen väntar oxkärrorna. Bloom lägger barnet i en kvinnas famn och blir stående med tomma händer.

**Berättaren** · `sjh_as2`

> Sedan går han ner igen. Det är många kvar.

**Berättaren** · `sjh_kok1`

> Sent på kvällen är salen nästan tom. Från köket hörs porslin.

**Berättaren** · `sjh_kok2`

> Cabo Villalba har hittat lasarettets kaffekoppar. Hon tar dem en i taget.

**Cabo Villalba (Åskstenen)** · `sjh_kok3`

> Argentinare! Brasilianare!

**Cabo Villalba (Åskstenen)** · `sjh_kok4`

> Kejsare, presidenter, generaler! Åt helvete med er, allihop!

**Berättaren** · `sjh_kok5`

> Hon förbannar dem alla, en kopp för var och en.

**Berättaren** · `sjh_vagg`

> När kopparna är slut slår hon i väggen. Om och om igen.

**Berättaren** · `sjh_hand`

> Han säger ingenting. Hans ansikte säger det: det räcker nu. Vi går vidare.

**Berättaren** · `sjh_kast`

> Ilskan släpper. Hon kastar sig om honom.

**Berättaren** · `sjh_famn1` · medan man spelar

> Fingrarna kröks in i hans rygg. Hon vill inte släppa.

**Berättaren** · `sjh_famn2` · medan man spelar

> Att han står där är just nu hennes enda anledning att finnas till.

**Berättaren** · `sjh_famn3` · medan man spelar

> Mer sorg än en vanlig människa får ur sig på tio livstider.

**Berättaren** · `sjh_efter`

> Hon släpper taget och torkar ansiktet med ärmen. Det finns ingenting kvar i henne.

**Berättaren** · `sjh_ogon`

> I hörnet sitter en liten flicka. Hon har sett alltihop, med stora ögon.

**Berättaren** · `sjh_reser`

> Villalba ser henne. Något kommer tillbaka. Hon rätar på ryggen.

**Berättaren** · `sjh_lyft1`

> Hon går fram och lyfter upp flickan.

**Cabo Villalba (Åskstenen)** · `sjh_lofte1`

> Du kommer aldrig mer att drabbas av orättvisor i hela ditt liv.

**Cabo Villalba (Åskstenen)** · `sjh_lofte2`

> Det får ske över min döda kropp.

**Cabo Villalba (Åskstenen)** · `sjh_lofte3`

> Jag tar hand om dig, vad som än händer.

**Berättaren** · `sjh_lyft2`

> Sedan går hon vidare, med flickan på armen.

**Berättaren** · `sjh_fange1`

> På den sista britsen ligger en brasiliansk fånge med benet i spjälor. Han ser på henne och väntar på att bli lämnad.

**Berättaren** · `sjh_fange2`

> Villalba, som nyss förbannade alla brasilianare, står länge och ser på honom.

**Cabo Villalba (Åskstenen)** · `sjh_fange3`

> Du också.

**Berättaren** · `sjh_fange4`

> Hon sveper sin rock om flickan, sätter henne på höften, lägger hans arm över sina axlar och reser honom.

**Berättaren** · `sjh_port1`

> Det är sista vändan. Utanför bakdörren står en brasiliansk förtrupp: fyra man, genomblöta, med gevären höjda.

**Den brasilianske sergeanten (sjukhuset)** · `sjh_alto`

> Alto! Ninguém passa!
>
> *Halt! Ingen kommer förbi!*

**Teniente Rojas (Åskstenen)** · `sjh_rojas1`

> Ur vägen.

**Teniente Rojas (Åskstenen)** · `sjh_rojas2`

> Det orättvisa har vunnit tillräckligt många segrar i det här kriget. Det får inte den här.

**Teniente Rojas (Åskstenen)** · `sjh_rojas3`

> Ni kan skjuta. Men då ska ni veta att jag aldrig har slagits rent en enda dag, och jag tänker inte börja i kväll.

**Berättaren** · `sjh_port2`

> Ingen rör sig. Regnet rinner längs pipan på sergeantens gevär.

**Berättaren** · `sjh_port3`

> Då ser de henne: den lilla korpralen i skjortärmarna, med ett barn på höften, och över hennes axlar en man i deras egen blå rock.

**Den brasilianske fången (sjukhuset)** · `sjh_fangen`

> Deixe-os passar, sargento. Ela me carregou.
>
> *Låt dem gå, sergeant. Hon bar mig.*

**Berättaren** · `sjh_port4`

> Sergeanten sänker geväret. En av de andra tar av sig mössan.

**Berättaren** · `sjh_port5`

> De går åt sidan, och ingen säger något.

**Berättaren** · `sjh_lager1`

> En timme senare, i det brasilianska lägret.

**Den brasilianske sergeanten (sjukhuset)** · `sjh_lager2`

> Sjukhuset var tomt, senhor capitão. Dit behöver ingen gå.

**Den brasilianske sergeanten (sjukhuset)** · `sjh_lager3`

> Söder om staden finns en öde kulle. Där borde vi gräva ner oss. Där stöter vi knappast på något motstånd.

**Berättaren** · `sjh_lager4`

> De ljög för sitt befäl.

**Berättaren** · `sjh_tom`

> Nästa dag, när staden föll, var det sant.

## Ord från 1860-talet

Geminis anteckningar om uttrycken i samtalet på bryggan:

- **¡Válgame Dios!**: Milde himmel. Så uttryckte en högre officer chockad misstro utan att tappa värdigheten.
- **Cálculo de escritorio**: Skrivbordskalkyl. En elak pik på den tiden: du räknar på papper i stället för att förstå verkligheten i fält.
- **¡Caramba!**: Låter tecknat i dag, men på 1860-talet var det ett spydigt och lite opassande utrop från en marinofficer.
- **Los porteños**: Folket från Buenos Aires, och i förlängningen argentinarna.
- **Cincuenta varas**: Femtio varas. Det gamla spanska längdmåttet vara är ungefär 84 centimeter.
- **Un maldito ejercicio de salón**: En förbaskad salongsövning. Maldito var starkt ur munnen på en hög chef, och salongsövning var den värsta förolämpningen mot en militär.

## Guaraní

Generalen och besättningen blandar in guaraní, som paraguayanska soldater och sjömän talade. Kommendör Meza håller sig till korrekt kastiljanska. Guaraní-orden i Geminis samtal är tillagda efteråt.

- **Karai**: Herr, señor. På guaraní kallades López Karai Guasu, den store herren.
- **Che ra'a**: Min vän. Ur generalens mun blir det mest överlägset.
- **Pya'e**: Fort, snabbt. Pya'e, pya'e betyder raska på.
- **¡Cháke!**: Se upp! Lever kvar i paraguayansk spanska än i dag.
- **Ñandejára**: Vår Herre, Gud. Ett utrop när något går riktigt snett.
- **Jaha**: Nu går vi. Ett vi som inkluderar den man talar till.
