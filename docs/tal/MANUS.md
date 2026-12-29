# Fälttåget 1864–1870: allt tal i spelet

Det här manuset samlar varje replik och all berättarröst i fälttåget, utom närstriden (Elite Melee), som redan har egna röster i `ljud/roster/`. Filen skapas av `node tts/exportera.js` och ska inte redigeras för hand. Ändra i stället texten i källan som står vid varje replik och kör skriptet igen.

Rollfigurerna talar spanska, och spelet visar den svenska översättningen som text. Berättaren och budbäraren talar svenska, liksom figurerna i Åskstenen och på sjukhuset (brasilianarna där talar portugisiska). Shamanen Tamói talar guaraní, med svensk och spansk text.

På varje replik står **vem**, **kön** och **känsla**, till exempel `Capitana Gómez · kvinna · ledsen`. Texten efter `>` är det som ska läsas upp. Kursiv text under är översättning och ska inte läsas upp.

## Till den som gör rösterna (Gemini eller OpenAI)

- En ljudfil per replik, döpt efter replikens id: `<id>.mp3` (till exempel `mitre_l2.mp3`). Spelet hittar filerna på namnet.
- Samma roll ska ha samma röst i hela spelet. Språket framgår av replikens stilanvisning.
- Gemini: röstnamnen står i tabellen. OpenAI: välj en röst med rätt kön och ålder till varje roll och håll fast vid den. Skicka stilanvisningen (fältet `stil` i `manus.json`) som instruktion, inte som text att läsa upp.
- Obs: OpenAI stänger de gamla tal-modellerna (`gpt-4o-mini-tts`, `tts-1`) den 6 januari 2027. Deras dokumentation hänvisar till `gpt-realtime-2.1-mini` i Realtime API.
- Filen `manus.json` har samma innehåll som maskinläsbar lista.

**Omfång:** 543 repliker, 50 233 tecken, ungefär 60 minuter tal. Repliker märkta *utkast* hör till delar som inte är färdiga än (som sluten).

## Röster

| Roll | Kön | Röst i Gemini | Hur rösten ska låta | Repliker |
|---|---|---|---|---|
| Berättaren | kvinna | Gacrux | in Swedish, as a calm, warm and serious documentary storyteller, unhurried | 273 |
| Jefe de la Escuadra (kommendör Meza) | man | Iapetus | in a polite, precise and slightly anxious tone, as a formal 1860s Paraguayan naval officer, Paraguayan Spanish accent | 5 |
| Comandante en Jefe (generalen från López stab) | man | Algenib | in a dry, sardonic and blunt tone, unhurried and amused, Paraguayan Spanish accent, Guaraní words pronounced the native Paraguayan way | 2 |
| Utkiken | man | Puck | shouting urgently from a ship mast at night, Paraguayan Spanish accent, Guaraní words pronounced the native Paraguayan way | 4 |
| Lotsen | man | Achird | calling out calmly but clearly, Paraguayan Spanish accent | 1 |
| Kanonjären | man | Fenrir | shouting a sharp command over cannon noise, Paraguayan Spanish accent, Guaraní words pronounced the native Paraguayan way | 2 |
| Matrosen | man | Zubenelgenubi | shouting in alarm, out of breath, Paraguayan Spanish accent, Guaraní words pronounced the native Paraguayan way | 6 |
| Eldaren | man | Umbriel | defensive and a little cheeky, like a stoker caught doing something wrong, Paraguayan Spanish accent, Guaraní words pronounced the native Paraguayan way | 1 |
| Teniente Rojas (Åskstenen) | man | Orus | in Swedish, dry and laconic officer, deadpan, a slight Spanish accent | 27 |
| Sargento Bloom (Åskstenen) | man | Charon | in Swedish, a huge calm blacksmith, very deep voice, few words, deadpan, a slight Spanish accent | 12 |
| Capitana Gómez (Åskstenen) | kvinna | Kore | in Swedish, a brisk and sarcastic army doctor, impatient, a slight Spanish accent | 13 |
| Cabo Villalba (Åskstenen) | kvinna | Leda | in Swedish, a quick, alert and slightly unsettling sharpshooter, a slight Spanish accent | 24 |
| Payé Arandú (Åskstenen) | man | Enceladus | in Swedish, an old healer, slow, breathy and mysterious, with dry humour, a slight Spanish accent | 14 |
| Sensei Takeda (Åskstenen) | man | Schedar | in Swedish, a composed old samurai, precise and unhurried, a slight Japanese accent | 6 |
| Capitão Duarte (Åskstenen) | man | Alnilam | in Swedish, a wounded and tired Brazilian officer, dignified, a slight Portuguese accent | 3 |
| Brasiliansk jägare (Åskstenen) | man | Puck | in Brazilian Portuguese, whispering in disbelief | 1 |
| Budbäraren | man | Sadachbia | in Swedish, out of breath and urgent, like a military messenger reporting to his commander | 4 |
| Doña Isabel (sjukhuset) | kvinna | Vindemiatrix | in Swedish, an old, tired and dignified hospital matron, soft and steady, a slight Spanish accent | 3 |
| Pojken som är tyst (sjukhuset) | barn (pojke) | Achernar | in Swedish, a small, weak, very quiet boy of about seven, almost whispering, curious rather than afraid | 1 |
| Den brasilianske sergeanten (sjukhuset) | man | Rasalgethi | in Swedish, a tired Brazilian sergeant reporting to his captain, matter-of-fact, a man hiding something, a slight Portuguese accent | 3 |
| Den brasilianske fången (sjukhuset) | man | Algieba | in Brazilian Portuguese, a wounded soldier, weak but clear, speaking up to his sergeant | 1 |
| Bartolomé Mitre (Argentinas president) | man | Sadaltager | in Spanish, an educated, courteous, dry and slightly weary man of 45, Buenos Aires accent | 44 |
| Francisco Solano López (marskalken) | man | Alnilam | in Spanish, a proud, intense, intelligent man of 40 used to being obeyed, Paraguayan Spanish accent | 34 |
| Officeren (spelaren) | man | Iapetus | in Spanish, a composed Paraguayan officer choosing the words carefully, Paraguayan Spanish accent | 28 |
| Tamói, gammal payé (shamanen) | man | Enceladus | in Paraguayan Guaraní, a very old healer, slow, breathy and mysterious, with dry humour | 2 |
| Ryttaren från Entre Ríos | man | Fenrir | in Spanish, a weathered gaucho, low voice, rural Argentine accent | 2 |
| Korpral Ayala | man | Zubenelgenubi | in Spanish, a young frightened soldier, Paraguayan Spanish accent | 2 |
| Montoneron från Cuyo | man | Algenib | in Spanish, a dusty, fiery rebel horseman, Argentine Cuyo accent | 2 |
| Lappen under dörren (okänd kvinna läser) | kvinna | Despina | in Spanish, a young woman whispering, careful not to be heard, Paraguayan Spanish accent | 2 |
| Kapten Medina (ingenjörerna) | man | Achird | in Spanish, a practical, muddy military engineer, Paraguayan Spanish accent | 2 |
| Don Nadie | man | Umbriel | in Spanish, a sly, smooth harbour swindler, Paraguayan Spanish accent | 2 |
| Löjtnant Ocampos | man | Orus | in Spanish, an exhausted, earnest young lieutenant, Paraguayan Spanish accent | 2 |
| Kapten Genes (kanoterna) | man | Charon | in Spanish, a gruff naval boarding captain, speaking low, Paraguayan Spanish accent | 2 |
| Cuatí (kanotledaren) | man | Algieba | in Spanish, a calm indigenous canoe leader, quiet and sure, Guaraní accent | 5 |
| Menig soldat (kolerakompanierna) | man | Puck | in Spanish, a tired young private chatting with a doctor, Paraguayan Spanish accent | 8 |

## Så gör du rösterna

1. Skaffa en API-nyckel för Gemini i Google AI Studio.
2. På GitHub, i repot chaco-commander: **Settings → Secrets and variables → Actions → New repository secret**. Namn: `GEMINI_API_KEY`, värde: nyckeln.
3. Gå till fliken **Actions**, välj **Röster med Gemini TTS** och tryck **Run workflow**. Pröva gärna först med två repliker i rutan "Bara dessa id", till exempel `resa_samtal_01,resa_samtal_02`.
4. När körningen är klar ligger ljudfilerna i `ljud/tal/`, och spelet börjar använda dem direkt.

Skriptet gör bara om repliker vars text, röst eller stil har ändrats sedan förra gången.

## Introt

**Berättaren** · kvinna · **varm** · `intro_01`

> I Asunción finns en järnvägsstation. Den är vacker, och den är tyst. Där inne står vagnarna kvar, putsade och klara, som om någon strax skulle kliva på.

**Berättaren** · kvinna · **lugn** · `intro_02`

> Men utanför tar spåren slut. Man kan stå där en bra stund och undra. Vart ledde de? Och vem tog resten?

**Berättaren** · kvinna · **lugn** · `intro_03`

> För att förstå det får man gå långt tillbaka, till en klass vid de stora floderna. Där fanns två som alltid hade bestämt. De var störst, de satt vid fönstret mot havet, och de tålde inte varandra.

**Berättaren** · kvinna · **lugn** · `intro_04`

> Längst in, där floden smalnar, satt en tredje. Han hade ärvt platsen efter sin far, och fadern hade inte bråkat om fönstret. Han hade byggt. En järnväg. En tråd att skicka bud längs. En smedja där järnet glödde. Ett varv för egna ångare.

**Berättaren** · kvinna · **varm** · `intro_05`

> Han lånade ingenjörer från England, men aldrig pengar. Det var ingen fri klass, för fadern bestämde allt. Men det som stod där hade folket byggt själva, och det var betalt.

**Berättaren** · kvinna · **allvarlig** · `intro_06`

> Så dog fadern, och sonen ärvde kritan. Han var stolt över allt som stod där, och det hade han rätt att vara. Men han ville mer än så. Han ville att de stora skulle räkna med honom.

**Berättaren** · kvinna · **lugn** · `intro_07`

> En dag gav sig den ene av de stora på den minsta i klassen. Då reste sig pojken längst in och slog till, först åt det ena hållet och sedan åt det andra. De två vid fönstret skulle aldrig hålla ihop, tänkte han. De hade ju hatat varandra i alla år.

**Berättaren** · kvinna · **allvarlig** · `intro_08`

> Men det finns ett lim som är starkare än vänskap. Det är rädslan för den som blir för stark. De två gick ihop, och den minsta fick följa med.

**Berättaren** · kvinna · **sorgsen och långsam** · `intro_09`

> Sedan kom svampen. Den tog smedjan. Den tog varvet. Den tog en stor bit av golvet han stod på. Och den tog människor, så många att ingen riktigt har kunnat räkna dem.

**Berättaren** · kvinna · **ledsen** · `intro_10`

> Järnvägen blev kvar, men den såldes för att betala kriget. Tågen gick i många år till, långsammare och långsammare, tills de stannade för gott.

**Berättaren** · kvinna · **allvarlig** · `intro_11`

> Det här är ingen berättelse om hjältar och skurkar. Det är en berättelse om vad ett land hann bygga, och vad det kostar när ingen backar.

## Maskinrummet

**Eldaren** · man · **torr** · `maskin_eldare`

> ¡Si está apenas húmeda, karai maquinista!
>
> *Den är bara lite fuktig, herr maskinist!*

**Jefe de la Escuadra (kommendör Meza)** · man · **glad** · `maskin_framme`

> Buen trabajo ahí abajo, maquinista. Llegamos a tiempo.
>
> *Bra jobbat där nere, maskinist. Vi är framme i tid.*

## Bryggan på Tacuarí

**Jefe de la Escuadra (kommendör Meza)** · man · **nervös** *(skriven av Gemini)* · `resa_samtal_01`

> Perdone que interrumpa sus reflexiones estratégicas, mi General, pero he revisado los márgenes de seguridad antes de la curva del río. Según mis cálculos, esto representa un riesgo inaceptable para nuestros buques. Si intentamos cruzar todos juntos en semejante oscuridad, la probabilidad de una colisión es demasiado elevada. Mi más firme recomendación es ordenar alto total a las máquinas de toda la escuadra. Luego haremos avanzar un vapor a la vez, con calma y método, mientras los demás aguardan inmóviles su turno. Tomará su tiempo, por supuesto, pero al menos podré responder de que cada casco llegará sin un solo rasguño.
>
> *Förlåt att jag avbryter era strategiska funderingar, min general, men jag har gått igenom säkerhetsmarginalerna inför kröken. Enligt mina beräkningar är det här en oacceptabel risk för våra fartyg. Om vi försöker ta oss igenom alla på en gång i ett sådant mörker är risken för en kollision alldeles för stor. Min bestämda rekommendation är stopp i maskin för hela eskadern. Sedan låter vi en ångare i taget gå fram, lugnt och metodiskt, medan de andra ligger stilla och väntar på sin tur. Det tar sin tid, förstås, men då kan jag åtminstone lova att varje skrov kommer fram utan en enda repa.*

**Comandante en Jefe (generalen från López stab)** · man · **spydig** *(skriven av Gemini)* · `resa_samtal_02`

*(Respira hondo, contempla las aguas oscuras y esboza una sonrisa ladina)*

> ¿Alto total a las máquinas? ¿Un vapor a la vez? ¡Válgame Dios! Admiro su entusiasmo por el orden y la buena crianza, se lo aseguro. Suena a un plan espléndido para un paseo dominical en una laguna de patos. Lamentablemente, caballero, tenemos un pequeño inconveniente con su cálculo de escritorio, y es que los brasileños y los porteños no están aquí para repartir medallas a la navegación prudente. Las orillas bullen de sus partidas de sabotaje en este preciso instante. Tienen baterías ocultas entre los juncos y nadadores con cargas explosivas que no desean otra cosa que ver uno de sus preciosos buques aparcado en mitad de la corriente.
>
> *Stopp i maskin? En ångare i taget? Milde himmel! Jag beundrar er iver för ordning och god uppfostran, det försäkrar jag. Det låter som en lysande plan för en söndagspromenad vid en ankdamm. Tyvärr, min herre, har vi ett litet problem med er skrivbordskalkyl, och det är att brasilianarna och porteñerna inte är här för att dela ut medaljer för försiktig navigering. Stränderna myllrar av deras sabotagepatruller i detta nu. De har dolda batterier i vassen och simmare med sprängladdningar som inte önskar något hellre än att se ett av era dyrbara fartyg parkerat mitt i strömmen.*

**Jefe de la Escuadra (kommendör Meza)** · man · **nervös** *(skriven av Gemini)* · `resa_samtal_03`

> ¿Y si tan solo avanzáramos a la marcha más lenta posible? Comprendo, ¡caramba!, la necesidad de no ser un blanco inmóvil, mas un avance cauteloso reduce el peligro de encallar o embestirnos entre nosotros. Sería harto lamentable que nos hundiéramos solos antes siquiera de avistar al enemigo.
>
> *Och om vi bara gick fram i lägsta möjliga fart? Jag förstår, caramba, att vi inte får bli ett stillastående mål, men en försiktig framfart minskar risken att gå på grund eller ramma varandra. Det vore mycket beklagligt om vi sänkte oss själva innan vi ens fått syn på fienden.*

**Comandante en Jefe (generalen från López stab)** · man · **spydig** *(skriven av Gemini)* · `resa_samtal_04`

*(Niega con la cabeza con una sonrisa amarga y serena)*

> ¡Bah! Pues pruébelo usted si tanto se le antoja, che ra'a. Ordene a sus maquinistas que se arrastren a dos nudos y observe lo que ocurre. El primer cañonazo desde la costa fallará por cincuenta varas. El siguiente caerá un poco más cerca. Y antes de que alcance usted a murmurar la palabra "prudencia", ya habrán ajustado la puntería y reducido sus finos vapores a leña humeante. Esto no es un maldito ejercicio de salón, comandante. Olvídese de esperar su turno. ¡Pya'e, pya'e! Si quiere conservar sus barcos en una pieza, más le vale mantener el vapor a presión, se crucen los rumbos o no. De lo contrario, nos tocará volver nadando hasta Asunción.
>
> *Bah! Pröva det då, om ni så gärna vill, min vän. Beordra era maskinister att krypa fram i två knop och se vad som händer. Det första kanonskottet från stranden missar med femtio varas. Nästa landar lite närmare. Och innan ni hunnit mumla ordet försiktighet har de justerat siktet och gjort era fina ångare till rykande ved. Det här är ingen förbaskad salongsövning, kommendörn. Glöm att vänta på er tur. Fort, fort! Vill ni behålla era fartyg hela gör ni bäst i att hålla ångtrycket uppe, vare sig kurserna korsas eller inte. Annars får vi simma hem till Asunción.*

## Resan nerför floden

**Utkiken** · man · **ropar** · `resa_kanon`

> ¡Cháke! ¡Cañonazo desde la orilla! ¡Nos están apuntando!
>
> *Se upp! Kanonskott från stranden! De siktar på oss!*

**Utkiken** · man · **lättad** · `resa_tyst`

> Se callaron. Ya no nos alcanzan.
>
> *De har tystnat. De når oss inte längre.*

**Lotsen** · man · **lugn** · `resa_vand`

> Punto de viraje a la vista, comandante.
>
> *Vändpunkten i sikte, kommendör.*

**Matrosen** · man · **ropar** · `resa_grund`

> ¡Ñandejára! ¡Encallamos en el banco de arena!
>
> *Herregud! Vi har gått på grund på sandbanken!*

**Matrosen** · man · **ropar** · `resa_krock`

> ¡Nos embistieron! ¡Revisen el casco, pya'e!
>
> *De törnade mot oss! Se över skrovet, fort!*

## Sjöslaget

**Jefe de la Escuadra (kommendör Meza)** · man · **ropar** · `sjo_anfall`

> ¡Adelante, muchachos! ¡Antes de que levanten presión!
>
> *Framåt, pojkar! Innan de hinner få upp ångan!*

**Kanonjären** · man · **ropar** · `sjo_eld`

> ¡Fuego!
>
> *Eld!*

**Kanonjären** · man · **ropar** · `sjo_aentring`

> ¡Garfios! ¡Al abordaje! ¡Jaha!
>
> *Änterhakar! Äntra! Nu går vi!*

**Matrosen** · man · **triumferande** · `sjo_erovrad`

> ¡El barco es nuestro! ¡Arríen su bandera!
>
> *Skeppet är vårt! Hala deras flagga!*

**Matrosen** · man · **ropar** · `sjo_traff`

> ¡Nos han dado, comandante!
>
> *Vi är träffade, kommendör!*

**Utkiken** · man · **ropar** · `sjo_barroso`

> ¡Cháke! ¡El Amazonas viene a toda máquina! ¡Quiere embestirnos!
>
> *Se upp! Amazonas kommer i full fart! Han vill ramma oss!*

**Utkiken** · man · **ropar** · `sjo_loss`

> ¡El brasileño leva anclas!
>
> *Brasilianaren lättar ankar!*

**Matrosen** · man · **ropar** · `sjo_sjunker`

> ¡Se hunde! ¡A los botes, pya'e!
>
> *Hon sjunker! Till båtarna, fort!*

**Matrosen** · man · **ropar** · `sjo_grund`

> ¡Encallamos, comandante!
>
> *Vi har gått på grund, kommendör!*

**Jefe de la Escuadra (kommendör Meza)** · man · **sorgsen och långsam** · `sjo_slut`

> Se acabó. Recojan a los heridos, de los dos lados.
>
> *Det är över. Ta hand om de sårade, på båda sidor.*

## Slutet: den militära segern

**Berättaren** · kvinna · **triumferande** *(utkast)* · `slut_militar`

> De hissade den vita flaggan en grå morgon. Kanonerna tystnade en efter en, som om de skämdes. Du hade gjort det som alla sa var omöjligt. Du slog tillbaka, och du slog hårdare än de någonsin hade slagit dig. Och det fungerade. Det är det svåraste att säga. Det fungerade. I byarna längs floden står husen kvar, men det är tyst i dem. Pojken längst in i klassrummet sitter nu på tronen han ville ha. Ingen mobbar honom längre. Ingen sitter bredvid honom heller. Var det här det bästa som kunde hända? Det är du som vet hur många som inte kom hem.

## Slutet: den diplomatiska segern

**Berättaren** · kvinna · **stolt** *(utkast)* · `slut_diplomati`

> Det började med ett brev som kom för sent till Lima. Det slutade med att en hel kontinent lyssnade. Vi är små, sa du, men vi är många. Först skrattade de. Sedan slutade de skratta. Den morgonen stod den paraguayanska armén ensam på slätten mot en mycket större. Och så, över kullen: Bolivias fanor. Perus. Chiles. Ecuadors. Ingen avlossade ett skott. En brasiliansk general sänkte långsamt sin värja, som en man som plötsligt förstår att rummet är fullt. Pojken längst in i klassrummet hade inte blivit starkare. Han hade slutat vara ensam. Och de två vid fönstret satte sig ner.

## Slutet: demokratin

**Berättaren** · kvinna · **stolt** *(utkast)* · `slut_demokrati`

> Det svåraste slaget utkämpades inte på någon flod. Det utkämpades i ett palats, med ord, mot en man som trodde att landet var han själv. Du vann inte över honom. Du vann över dem som stod runt honom. Vakten som sänkte geväret. Officeren som lade ner sin värja. Tjänaren som öppnade fönstret. Den som vågar förändra sig själv inifrån gör något modigare än den som besegrar en fiende. Han besegrar sina egna demoner. Folket röstade för fred, och kriget tog slut, inte för att någon vann det, utan för att ingen längre ville föra det. I klassrummet ställdes bänkarna i en ring.

## Slutet: som det verkligen gick

**Berättaren** · kvinna · **allvarlig** *(utkast)* · `slut_historia`

> Det tog fem år. Det slutade vid Cerro Corá i norr, den första mars artonhundrasjuttio. Paraguay förlorade en stor del av sitt folk. Hur stor del grälar historikerna fortfarande om, men ingen grälar om att det var för många. Länder byggs upp igen, men det tog generationer. Pojken längst in i klassrummet blev en berättelse. Vissa berättar den som en hjältesaga, andra som en varning. Kanske är den båda. Det här var hur det faktiskt gick. Du har sett att det kunde ha gått annorlunda.

## Slutet: ett mildare slut

**Berättaren** · kvinna · **hoppfull** *(utkast)* · `slut_mildare`

> Kriget tog slut i augusti 1869. Paraguay förlorade det. Men när Piribebuy hade fallit gick armén inte vidare upp i bergen. López fördes nedför floden i bojor på en brasiliansk ångare, förbi stranden där han en gång lät Marquês de Olinda föras in. Den 16 augusti hände ingenting på slätten vid Acosta Ñu. Gräset stod orört. Det är det enda monument det här slutet har: en dag då ingenting hände. Landet var slaget, fattigt och ockuperat, och det skulle ta generationer att bygga upp det igen. Men det fanns fler kvar som kunde bygga.

## Slutet: sjukhuset i Piribebuy

**Berättaren** · kvinna · **varm** *(utkast)* · `slut_sjukhus`

> I Piribebuy stod sjukhuset tomt när staden föll. De som hade legat där var redan över åsen, burna längs en bakväg i regnet. Det ändrade inte krigets gång. Det ändrade allt för dem som bars.

## Slutet: exilen

**Berättaren** · kvinna · **allvarlig** *(utkast)* · `slut_exil`

> Vid Cerro Corá bröt resterna av armén igenom och försvann norrut genom skogarna, mot Bolivia. Det ändrade ingenting och allt. Paraguay var slaget och ockuperat, precis som i historien. Men någonstans bortom Chaco fanns en fana, en regering i exil och några hundra man som aldrig hade kapitulerat. I klassrummet står en bänk tom. Ingen vet om han kommer tillbaka, och ingen vet om de vill det.

## Slutet: freden med Argentina 1866

**Berättaren** · kvinna · **allvarlig** *(utkast)* · `slut_fred_1866`

> Det slutade inte på något slagfält. Det slutade i en palmlund i regnet, med två trötta män och ett papper. Argentina gick hem. Brasilien stod kvar vid floden en vinter till, utan argentinskt bröd och argentinska hamnar, och sedan gick också kejsarens armé. Ingen i Buenos Aires kallade det en seger, och ingen i Asunción kallade det ett nederlag. De två vid fönstret hade slutat vara två. Mer än så behövdes inte.

## Slutet: freden 1866, López avgår

**Berättaren** · kvinna · **ledsen** *(utkast)* · `slut_fred_lopez`

> Freden kostade en man. Francisco Solano López lämnade över till vicepresidenten och gick ombord på en ångare till Europa. Han såg aldrig palatset som byggdes åt honom färdigt. Men han gick som segraren från Curupayty, och de som stod på kajen levde.

## Slutet: freden 1866, priset

**Berättaren** · kvinna · **allvarlig** *(utkast)* · `slut_fred_land`

> Freden hade ett pris, och det stod på pappret i palmlunden. Kartan i klassrummet ritades om. Marskalken satt kvar. Folket glömde inte vad det kostade, men de levde för att minnas det.

## Slutet: stationen

**Berättaren** · kvinna · **lugn** · `slut_station_svard`

> Spåren ligger kvar utanför stationen i Asunción, och tåget går i tid. Det är gott om plats i vagnarna.

**Berättaren** · kvinna · **ledsen** · `slut_station_bordet`

> Utanför stationen i Asunción delar sig spåren. På skyltarna står namn på städer i andra länder.

**Berättaren** · kvinna · **lugn** · `slut_station_folket`

> På perrongen i Asunción trängs folk med korgar och höns. Tåget är försenat, och ingen av dem gör honnör.

**Berättaren** · kvinna · **varm** · `slut_station_mildare`

> Utanför stationen i Asunción är spåren trasiga. Men någon har lagt dit en ny sliper.

**Berättaren** · kvinna · **hoppfull** · `slut_station_flickan`

> På perrongen står en flicka med två flätor. Hon väntar på ett tåg som inte går än.

**Berättaren** · kvinna · **sorgsen och långsam** · `slut_station_historia`

> Vagnarna står kvar på stationen i Asunción. Utanför finns inga spår. Nu vet du varför.

## Slutet: det dolda slutet

**Berättaren** · kvinna · **varm** *(utkast)* · `slut_dolt`

> Du har slagit tillbaka hårdare. Du har hittat vänner. Du har förändrat dig själv. Tre gånger har du suttit längst in i klassrummet, och tre gånger har du valt olika. Det låg aldrig något rätt svar och väntade i lärarens bok. Det fanns bara det här: den som blir slagen får välja vem han blir efteråt. De två vid fönstret fick också välja. Nästa gång du ser ett bråk, på en skolgård eller mellan två länder, vet du något som de flesta inte vet. Du vet hur många sätt det kunde ha slutat på.

## Slaget: Estero Bellaco

**Berättaren** · kvinna · **allvarlig** · `brief_bellaco` · genomgången

> De allierade har just gått över Paraná, och general Flores förtrupp ligger i läger på träskets södra kant. Vid middagstid bröt överste Díaz fram genom passen och överrumplade den. Fyra kanoner och flera vagnar med moderna vapen togs. Men Díaz förföljde för långt, Osórios brasilianare hann fram, och paraguayanerna pressades tillbaka med svåra förluster.

**Budbäraren** · man · **ropar** · `forst_bellaco_3` · tur 3

> Osórios brasilianare kommer upp söderifrån!

**Budbäraren** · man · **ropar** · `forst_bellaco_5` · tur 5

> Argentinska kolonner syns i sydost!

**Berättaren** · kvinna · **triumferande** · `efter_bellaco_lysande` · efter slaget, lysande seger

> Kanonerna, vagnarna och fanorna är över passen innan Osório hinner fram, och divisionen är nästan oskadd. Det här är slaget Díaz borde ha utkämpat.

**Berättaren** · kvinna · **lättad** · `efter_bellaco_seger` · efter slaget, seger

> Lägret och batteriet är plundrade och divisionen är hemma. Bytet är detsamma som i verkligheten, men det kostade mindre.

**Berättaren** · kvinna · **allvarlig** · `efter_bellaco_taktisk` · efter slaget, taktisk seger

> Bytet kom hem, men till ett högt pris. Ungefär så gick det på riktigt: ett djärvt överfall som kostade mer än det gav.

**Berättaren** · kvinna · **ledsen** · `efter_bellaco_nederlag` · efter slaget, nederlag

> För mycket av divisionen blev kvar söder om träsket. Bytet var inte värt det.

## Slaget: Första Tuyutí

**Berättaren** · kvinna · **allvarlig** · `brief_tuyuti` · genomgången

> López kastade nästan hela armén mot det allierade lägret vid Tuyutí. Kolonnerna skulle slå till samtidigt från flera håll, men Barrios kom fram utmattad och försenad genom Sauceskogen, och signalraketen gick först strax före tolv. Anfallen maldes ner ett i taget, inte minst framför Mallets räfflade kanoner. Det blev Sydamerikas största fältslag.

**Budbäraren** · man · **ropar** · `forst_tuyuti_3` · tur 3

> Barrios kolonn bryter fram ur Sauceskogen i väster!

**Berättaren** · kvinna · **triumferande** · `efter_tuyuti_lysande` · efter slaget, lysande seger

> Den allierade armén är bruten. Det som i verkligheten blev Paraguays katastrof har blivit dess största seger, och resterna flyr mot Paraná och flottans kanoner.

**Berättaren** · kvinna · **lättad** · `efter_tuyuti_seger` · efter slaget, seger

> Lägret är genombrutet på flera ställen och de allierade måste dra sig tillbaka för att ordna om sig. Paraguay har köpt sig månader, och armén finns kvar.

**Berättaren** · kvinna · **allvarlig** · `efter_tuyuti_taktisk` · efter slaget, taktisk seger

> Två mål tagna, och armén finns kvar. Det är redan långt bättre än det som faktiskt hände, då tusentals paraguayaner blev liggande framför kanonerna.

**Berättaren** · kvinna · **ledsen** · `efter_tuyuti_nederlag` · efter slaget, nederlag

> Kolonnerna maldes ner en i taget, precis som den 24 maj 1866. Paraguays bästa armé finns inte längre.

## Slaget: Curupayty

**Berättaren** · kvinna · **allvarlig** · `brief_curupayty` · genomgången

> Omkring 20 000 brasilianare och argentinare stormade general Díaz skyttegravar, sedan flottans pansarskepp hade beskjutit dem hela morgonen. Bakom vallarna stod 5 000 man och 49 kanoner. Anfallet bröt samman i leran framför graven: de allierade förlorade över 4 000 man, Paraguay 92. Det var Paraguays största seger i kriget.

**Budbäraren** · man · **ropar** · `forst_curupayty_4` · tur 4

> Andra vågen går fram ur lägret vid Curuzú!

**Berättaren** · kvinna · **triumferande** · `efter_curupayty_lysande` · efter slaget, lysande seger

> Inte en flagga förlorad. De allierade kolonnerna ligger kvar i leran framför graven, precis som den 22 september 1866.

**Berättaren** · kvinna · **lättad** · `efter_curupayty_seger` · efter slaget, seger

> Linjen sviktade på ett ställe men höll. De allierade drar sig tillbaka mot Curuzú.

**Berättaren** · kvinna · **allvarlig** · `efter_curupayty_taktisk` · efter slaget, taktisk seger

> Curupayty håller, men bara nätt och jämnt, och till ett pris som den verkliga segern aldrig kostade.

**Berättaren** · kvinna · **ledsen** · `efter_curupayty_nederlag` · efter slaget, nederlag

> Linjen är genombruten och vägen till Humaitá ligger öppen. I verkligheten höll Díaz den med 92 mans förlust.

## Slaget: Driv dem i floden

**Berättaren** · kvinna · **allvarlig** · `brief_h_patria` · genomgången

> I verkligheten slutade Tuyutí i katastrof för Paraguay. Men om kolonnerna hade slagit till samtidigt och den allierade armén hade brutits? Då hade resterna trängts ihop mot Paraná vid landstigningsplatsen, med flottans kanoner som enda skydd.

**Berättaren** · kvinna · **triumferande** · `efter_h_patria_lysande` · efter slaget, lysande seger

> Den allierade armén finns inte längre på paraguayansk mark. Flottan ligger kvar på floden, men den har ingen armé att bära.

**Berättaren** · kvinna · **lättad** · `efter_h_patria_seger` · efter slaget, seger

> Landstigningsplatsen är tagen. Det som finns kvar av armén har räddats över till Corrientes under flottans kanoner.

**Berättaren** · kvinna · **allvarlig** · `efter_h_patria_taktisk` · efter slaget, taktisk seger

> Brohuvudet har krympt till en remsa under flottans kanoner. De allierade sitter kvar, men de kan inte röra sig.

**Berättaren** · kvinna · **ledsen** · `efter_h_patria_nederlag` · efter slaget, nederlag

> Brohuvudet höll. Flottans kanoner och de hastigt grävda vallarna räckte, och de allierade får tid att hämta sig.

## Slaget: Ilmarschen mot Paysandú

**Berättaren** · kvinna · **allvarlig** · `brief_h_paysandu` · genomgången

> Paraguays bundsförvanter i Uruguay var Blancos, partiet som satt i Montevideo. Brasilien gick in för att hjälpa Flores Colorados, och från början av december 1864 belägrades Paysandú, som general Leandro Gómez försvarade. I verkligheten skickade López armén norrut mot Mato Grosso, och Paysandú föll den 2 januari 1865. Först i maj 1865, när kriget i Uruguay redan var förlorat, marscherade Estigarribias kolonn ner längs Uruguayfloden. Den gav upp vid Uruguaiana när all mat utom socker var slut. Här går kolonnen söderut direkt.

**Berättaren** · kvinna · **triumferande** · `efter_h_paysandu_lysande` · efter slaget, lysande seger

> Kolonnen kommer fram i tid, frisk och stridsduglig. Flores belägrare får Paraguays armé i ryggen och Leandro Gómez kan bryta ut. I verkligheten föll Paysandú den 2 januari 1865, och ingen kom.

**Berättaren** · kvinna · **lättad** · `efter_h_paysandu_seger` · efter slaget, seger

> Kolonnen kommer fram i tid, trött men stridsduglig. Det räcker för att belägringen ska hävas, åtminstone för en tid.

**Berättaren** · kvinna · **allvarlig** · `efter_h_paysandu_taktisk` · efter slaget, taktisk seger

> Kolonnen når Colón, men det är en sliten armé som står vid floden. Den kan hota belägrarna, inte slå dem.

**Berättaren** · kvinna · **ledsen** · `efter_h_paysandu_nederlag` · efter slaget, nederlag

> Kolonnen kom inte fram i tid eller i ett skick att slåss. Det var så det gick för Estigarribia ett halvår senare: sjukdomar, hunger och till sist kapitulation vid Uruguaiana.

## Slaget: Riachuelo: maskinrummet och resan

**Berättaren** · kvinna · **allvarlig** · `brief_riachuelo` · genomgången

> Den brasilianska flottan ligger för ankar vid Riachuelo nedanför Corrientes, och besättningarna sover i land. López plan är att Meza ska gå nedför floden i mörkret med nio ångare och sju chatas på släp och äntra fartygen före gryningen. I verkligheten gick Yberás maskin sönder vid Nuatá-pytá, två legua från Humaitá. Timmar gick förlorade, och flottan kom fram i fullt dagsljus. Elden öppnades 9.25, överraskningen var borta och slaget förlorat.

## Kriget: Prolog: klassrummet

**Berättaren** · kvinna · **lugn** *(utkast)* · `krig_prolog_1` · scen

> November 1864. Den brasilianska ångaren Marquês de Olinda går uppför Paraguayfloden med Mato Grossos nye guvernör ombord. López skickar kanonbåten Tacuarí efter den. När ångaren förs tillbaka till Asunción finns det ingen väg tillbaka.

## Kriget: Norr eller söder?

**Berättaren** · kvinna · **lugn** *(utkast)* · `krig_val_ns_1` · vägval

> Armén står redo. Norrut ligger Mato Grosso, nästan oförsvarat och fullt av vapen och krut. Söderut, 620 kilometer bort genom Corrientes träsk, håller Paraguays vänner i Uruguay på att förlora Paysandú.

**Berättaren** · kvinna · **angelägen** *(utkast)* · `krig_val_ns_2` · vägval

> Du hinner bara med det ena.

## Kriget: Vilken kolonn?

**Berättaren** · kvinna · **lugn** *(utkast)* · `krig_val_kolonn_1` · vägval

> Två kolonner går söderut längs Uruguayfloden, en på var strand: Estigarribia med huvudstyrkan mot Uruguaiana på den östra, major Duarte med omkring 3 000 man mot Yatay på den västra.

**Berättaren** · kvinna · **angelägen** *(utkast)* · `krig_val_kolonn_2` · vägval

> Du kan bara vara på ett ställe. Den andra kolonnen får klara sig själv.

## Kriget: Order till major Duarte

**Berättaren** · kvinna · **allvarlig** *(utkast)* · `krig_order_yatay_1` · scen

> Du rider med Estigarribia på den östra stranden. På den västra står major Pedro Duarte med omkring 3 000 man och inga kanoner, och söderifrån kommer Flores med tre gånger så många.

**Berättaren** · kvinna · **allvarlig** *(utkast)* · `krig_order_yatay_2` · scen

> Duarte gör det du skriver. Det du inte skriver avgör han själv, och han går hellre fram än tillbaka.

## Kriget: Order till överstelöjtnant Estigarribia

**Berättaren** · kvinna · **allvarlig** *(utkast)* · `krig_order_uruguaiana_1` · scen

> Du rider med Duarte på den västra stranden. På den östra går överstelöjtnant Antonio Estigarribia med huvudstyrkan mot staden Uruguaiana, och brasilianerna samlar sig runt honom.

**Berättaren** · kvinna · **allvarlig** *(utkast)* · `krig_order_uruguaiana_2` · scen

> Estigarribia gör det du skriver. Det du inte skriver avgör han själv, och han tvekar gärna tills det är för sent.

## Kriget: Förfölja eller förhandla?

**Berättaren** · kvinna · **allvarlig** *(utkast)* · `krig_val_curupayty_1` · vägval

> Den allierade armén är skakad efter Curupayty, och i Buenos Aires ropar tidningarna på fred. I historien gjorde López ingenting med segern.

**Berättaren** · kvinna · **angelägen** *(utkast)* · `krig_val_curupayty_2` · vägval

> Vad gör du?

## Kriget: Budet över linjerna

**Berättaren** · kvinna · **allvarlig** *(utkast)* · `krig_val_budet_1` · vägval

> Ni vet nu att det är vattnet. På andra sidan linjerna, en halv mil bort, bär de ut sina döda varje morgon, och deras läkare eldar tjärtunnor mot den dåliga luften.

**Berättaren** · kvinna · **angelägen** *(utkast)* · `krig_val_budet_2` · vägval

> En ryttare med vit flagga och ett brev från Capitana Gómez skulle räcka. Skickar du honom?

## Kriget: Natten i tältet

**Berättaren** · kvinna · **allvarlig** *(utkast)* · `krig_taltet_1` · scen

> 1867 kommer två främlingar genom linjerna. Washburn, Förenta staternas minister i Asunción, försöker medla på våren. På sensommaren kommer Gould, sekreterare vid den brittiska legationen i Buenos Aires, med ett färdigt förslag: fred, och López reser till Europa.

**Berättaren** · kvinna · **allvarlig** *(utkast)* · `krig_taltet_2` · scen

> I morgon ska marskalken svara. I natt brinner ett ensamt ljus i hans tält, och vakten släpper in dig.

## Kriget: Medlarna

**Berättaren** · kvinna · **allvarlig** *(utkast)* · `krig_medlarna_1` · vägval

> Morgonen efter ger López sitt svar till Gould. De allierade kan tänka sig villkoren. Allt hänger på den sista punkten: att marskalken lämnar landet.

**Berättaren** · kvinna · **allvarlig** *(utkast)* · `krig_medlarna_2` · vägval

> Han tänker säga nej. Det enda som kan ändra saken är att du har så många vänner bakom dig att du kan kräva en annan sista punkt.

## Kriget: Följa López eller stanna?

**Berättaren** · kvinna · **allvarlig** *(utkast)* · `krig_val_lopez_1` · vägval

> Vid årsskiftet rider López österut mot bergen med en handfull ryttare, för att bygga en ny armé av dem som finns kvar.

**Berättaren** · kvinna · **angelägen** *(utkast)* · `krig_val_lopez_2` · vägval

> Du måste bestämma dig i natt.

## Kriget: Stanna hos folket

**Berättaren** · kvinna · **allvarlig** *(utkast)* · `krig_h_stanna_1` · vad om

> Vad om. Du rider inte efter López. I Asunción finns tryckaren, löjtnanten som tvivlar och alla som har läst lapparna under dörrarna. De har väntat på att någon ska stanna.

**Berättaren** · kvinna · **allvarlig** *(utkast)* · `krig_h_stanna_2` · vad om

> Innan López lämnar slätten rider han en sista natt till det tomma palatset för att hämta det han inte vill lämna kvar. Det är där du väntar på honom, med en värja och allt du har lärt dig.

## Kriget: Caxias går

**Berättaren** · kvinna · **allvarlig** *(utkast)* · `krig_caxias_1` · scen

> Januari 1869. De allierade går in i ett nästan tomt Asunción. Marskalk Caxias, sjuk och trött på kriget, anser att det är vunnet: armén är slagen och huvudstaden tagen. Han ber att få lämna befälet och reser hem.

**Berättaren** · kvinna · **allvarlig** *(utkast)* · `krig_caxias_2` · scen

> I Rio de Janeiro ser kejsaren det annorlunda. Fördraget säger att López ska bort, och López lever. I april tar kejsarens svärson, greven av Eu, över armén.

**Berättaren** · kvinna · **allvarlig** *(utkast)* · `krig_caxias_3` · scen

> Någonstans mellan de två männen avgörs hur kriget ska sluta.

## Kriget: Kejsaren lyssnar

**Berättaren** · kvinna · **hoppfull** *(utkast)* · `krig_h_brevet_1` · vad om

> Vad om. Brevet nådde fram. I det låg listorna: stupade, sjuka, pojkar i för stora uniformer, nedtecknade av paraguayanska officerare som inte längre trodde på kriget. Caxias lade dem på kejsarens bord innan han drog sig tillbaka.

**Berättaren** · kvinna · **hoppfull** *(utkast)* · `krig_h_brevet_2` · vad om

> Kejsaren ger efter på en punkt. När López är fångad ska armén gå hem. Det blir ingen jakt genom bergen på det som finns kvar av ett folk.

## Kriget: Acosta Ñu

**Berättaren** · kvinna · **sorgsen och långsam** *(utkast)* · `krig_acosta_1` · scen

> 16 augusti 1869. Slätten vid Acosta Ñu.

**Berättaren** · kvinna · **sorgsen och långsam** *(utkast)* · `krig_acosta_2` · scen

> För att ge López tid att komma undan ställer general Caballero upp eftertruppen mot hela den allierade armén. Det som finns kvar att ställa upp är mest pojkar och gamla män. De håller emot en hel dag.

**Berättaren** · kvinna · **sorgsen och långsam** *(utkast)* · `krig_acosta_3` · scen

> I Paraguay är den 16 augusti barnens dag.

**Berättaren** · kvinna · **sorgsen och långsam** *(utkast)* · `krig_acosta_4` · scen

> Det här slaget spelas inte. Det finns ingenting att vinna här.

## Åskstenen: Floden

**Teniente Rojas (Åskstenen)** · man · **lugn** · `ask_flod_01` · samtal

> Río Apa. På andra sidan ligger Mato Grosso, och någonstans i det ligger Tamóis tempel.

**Cabo Villalba (Åskstenen)** · kvinna · **torr** · `ask_flod_02` · samtal

> Och mellan oss och det ligger ett tjugotal kajmaner. Jag räknade ögonen och delade med två.

**Teniente Rojas (Åskstenen)** · man · **torr** · `ask_flod_03` · samtal

> Någon får simma över med repet och knyta fast det, så går vi andra armgång. Jag hade gärna gått själv, men jag kan inte simma.

**Sargento Bloom (Åskstenen)** · man · **lugn** · `ask_flod_04` · samtal

> Jag kan. Rakt ner.

**Payé Arandú (Åskstenen)** · man · **torr** · `ask_flod_05` · samtal

> Floden är släkt med min hustru. Vi talar inte med varandra.

**Sensei Takeda (Åskstenen)** · man · **torr** · `ask_flod_06` · samtal

> Jag bär saken.

**Teniente Rojas (Åskstenen)** · man · **förvånad** · `ask_flod_07` · samtal

> Vilken sak?

**Sensei Takeda (Åskstenen)** · man · **lugn** · `ask_flod_08` · samtal

> Saken. Från Japan. Den får inte bli blöt.

**Capitana Gómez (Åskstenen)** · kvinna · **irriterad** · `ask_flod_09` · samtal

> Jag är er läkare. Blir jag biten finns det ingen här som kan sy ihop mig.

**Teniente Rojas (Åskstenen)** · man · **torr** · `ask_flod_10` · samtal

> Då rekommenderar jag att ni inte blir biten, min kapten.

**Capitana Gómez (Åskstenen)** · kvinna · **irriterad** · `ask_flod_11` · samtal

> Ge mig repet. Och min kniv.

**Cabo Villalba (Åskstenen)** · kvinna · **torr** · `ask_flod_12` · samtal

> Det där är ingen kniv. Det är ett svärd med dåligt självförtroende.

**Capitana Gómez (Åskstenen)** · kvinna · **ropar** · `ask_over_01` · samtal

> Repet sitter! Kom, en i taget!

**Cabo Villalba (Åskstenen)** · kvinna · **road** · `ask_over_02` · samtal

> Titta inte ner, Bloom.

**Sargento Bloom (Åskstenen)** · man · **nervös** · `ask_over_03` · samtal

> Jag tittar inte ner. Något där nere tittar upp.

**Sensei Takeda (Åskstenen)** · man · **torr** · `ask_over_04` · samtal

> Saken är torr.

## Åskstenen: Djungeln

**Payé Arandú (Åskstenen)** · man · **lugn** · `ask_djungel_01` · samtal

> Härifrån går vi dit skogen låter oss gå. Tamóis märken sitter i träden. Tre jack, alltid på högra sidan.

**Sargento Bloom (Åskstenen)** · man · **nervös** · `ask_djungel_02` · samtal

> Det är väldigt tyst.

**Payé Arandú (Åskstenen)** · man · **hemlighetsfull** · `ask_djungel_03` · samtal

> Skogen är bara tyst när någon annan jagar.

**Teniente Rojas (Åskstenen)** · man · **bestämd** · `ask_djungel_04` · samtal

> Jag går först. Håll ihop, och ingen skjuter på något som är sött.

## Åskstenen: Lägret

**Brasiliansk jägare (Åskstenen)** · man · **viskar** · `ask_lager_01` · samtal

> Meu Deus.

**Teniente Rojas (Åskstenen)** · man · **road** · `ask_lager_02` · samtal

> Buenas noches. Vi söker ett tempel.

**Capitão Duarte (Åskstenen)** · man · **trött** · `ask_lagerefter_01` · samtal

> Nog. Mina pojkar har fått nog.

**Teniente Rojas (Åskstenen)** · man · **lugn** · `ask_lagerefter_02` · samtal

> Då har vi samma åsikt, kapten.

**Capitana Gómez (Åskstenen)** · kvinna · **irriterad** · `ask_lagerefter_03` · samtal

> Lägg er ner, den där axeln måste sys. Ni också. Och ni där borta, sluta blöda på mina förband.

**Capitão Duarte (Åskstenen)** · man · **misstänksam** · `ask_lagerefter_04` · samtal

> Ni skjuter oss först och lagar oss sedan?

**Capitana Gómez (Åskstenen)** · kvinna · **spydig** · `ask_lagerefter_05` · samtal

> Jag hade gärna börjat i andra änden.

**Capitão Duarte (Åskstenen)** · man · **trött** · `ask_lagerefter_06` · samtal

> Templet ligger där uppe. Vi skickade in tolv man i förrgår. Vi har slutat vänta.

## Åskstenen: Templet

**Payé Arandú (Åskstenen)** · man · **lugn** · `ask_tempel_01` · samtal

> Huset är äldre än spanjorerna. De som kom för att ta stenen ligger kvar där inne.

**Teniente Rojas (Åskstenen)** · man · **torr** · `ask_tempel_02` · samtal

> Ligger är bra.

**Payé Arandú (Åskstenen)** · man · **torr** · `ask_tempel_03` · samtal

> Jag sa inte att de låg stilla.

## Åskstenen: Vid altaret

**Teniente Rojas (Åskstenen)** · man · **torr** · `ask_final_01` · samtal

> Altaret är tomt. Någon har tagit åskstenen och lämnat en fimp.

**Payé Arandú (Åskstenen)** · man · **hemlighetsfull** · `ask_final_02` · samtal

> Rök. Tobak. Och fotspår som går baklänges. Jag vet vem som har varit här.

**Cabo Villalba (Åskstenen)** · kvinna · **misstänksam** · `ask_final_03` · samtal

> Vi har sällskap först. De sista jägarna har följt våra spår hela vägen.

**Sargento Bloom (Åskstenen)** · man · **nervös** · `ask_final_04` · samtal

> Och golvet rör på sig.

**Sensei Takeda (Åskstenen)** · man · **bestämd** · `ask_final_05` · samtal

> Jag håller i saken.

**Teniente Rojas (Åskstenen)** · man · **lugn** · `ask_final_06` · samtal

> Rummet är för trångt för sex. En av oss går fram. De andra håller dörren.

## Åskstenen: Floden, rop

**Cabo Villalba (Åskstenen)** · kvinna · **ropar** · `ask_rop_kajv_1` · ropas under spelet

> Ögon till vänster! Dyk under den!

**Cabo Villalba (Åskstenen)** · kvinna · **ropar** · `ask_rop_kajv_2` · ropas under spelet

> Kajman till vänster! Ner med er!

**Cabo Villalba (Åskstenen)** · kvinna · **ropar** · `ask_rop_kajh_1` · ropas under spelet

> Ögon till höger! Dyk under den!

**Cabo Villalba (Åskstenen)** · kvinna · **ropar** · `ask_rop_kajh_2` · ropas under spelet

> Kajman till höger! Ner med er!

**Cabo Villalba (Åskstenen)** · kvinna · **ropar** · `ask_rop_kajf_1` · ropas under spelet

> Kajman rakt fram! Dyk!

**Cabo Villalba (Åskstenen)** · kvinna · **ropar** · `ask_rop_kajf_2` · ropas under spelet

> Rakt fram! Den ligger vid ytan, så gå under!

**Payé Arandú (Åskstenen)** · man · **ropar** · `ask_rop_pirv_1` · ropas under spelet

> Vattnet kokar till vänster. Pirajer! Håll höger!

**Payé Arandú (Åskstenen)** · man · **ropar** · `ask_rop_pirh_1` · ropas under spelet

> Vattnet kokar till höger. Pirajer! Håll vänster!

**Payé Arandú (Åskstenen)** · man · **ropar** · `ask_rop_pirf_1` · ropas under spelet

> Fåglarna cirklar rakt fram! Pirajer! Simma runt!

**Cabo Villalba (Åskstenen)** · kvinna · **ropar** · `ask_rop_stockv_1` · ropas under spelet

> Stock från vänster! Dyk!

**Teniente Rojas (Åskstenen)** · man · **ropar** · `ask_rop_sten_1` · ropas under spelet

> Bakom stenen är det lugnt. Hämta andan där!

**Cabo Villalba (Åskstenen)** · kvinna · **ropar** · `ask_rop_grepp_1` · ropas under spelet

> HUGG! HUGG DEN PÅ NOSEN!

**Sargento Bloom (Åskstenen)** · man · **lättad** · `ask_rop_fri_1` · ropas under spelet

> Den simmar hem och klagar!

**Sargento Bloom (Åskstenen)** · man · **lättad** · `ask_rop_fri_2` · ropas under spelet

> Bra! Den kommer att tänka på er länge!

**Sargento Bloom (Åskstenen)** · man · **ropar** · `ask_rop_luft_1` · ropas under spelet

> Hon behöver luft!

**Payé Arandú (Åskstenen)** · man · **ropar** · `ask_rop_blod_1` · ropas under spelet

> Ni blöder! Pirajerna känner det!

**Sensei Takeda (Åskstenen)** · man · **ropar** · `ask_rop_halv_1` · ropas under spelet

> Halvvägs! Det är här floden är som argast!

**Teniente Rojas (Åskstenen)** · man · **ropar** · `ask_rop_nara_1` · ropas under spelet

> Nästan framme! Trädet lutar åt er!

## Åskstenen: Djungeln, rop

**Payé Arandú (Åskstenen)** · man · **ropar** · `ask_djungel_rop_lian` · ropas under spelet

> Lianer. Macheten, löjtnant. Hugg er igenom.

**Payé Arandú (Åskstenen)** · man · **lugn** · `ask_djungel_rop_marke` · ropas under spelet

> Tre jack. Vi går rätt.

**Cabo Villalba (Åskstenen)** · kvinna · **ropar** · `ask_djungel_rop_tyst` · ropas under spelet

> Det rörde sig något. Stort. Det går på två ben.

**Payé Arandú (Åskstenen)** · man · **ropar** · `ask_djungel_rop_ava` · ropas under spelet

> Jaguareté-avá! Människojaguaren! Sikta på bröstet!

**Sargento Bloom (Åskstenen)** · man · **torr** · `ask_djungel_rop_avadod` · ropas under spelet

> Den var inte söt.

**Teniente Rojas (Åskstenen)** · man · **ropar** · `ask_djungel_rop_ras` · ropas under spelet

> Marken ger vika! Håll i er!

**Cabo Villalba (Åskstenen)** · kvinna · **ropar** · `ask_djungel_rop_ras2` · ropas under spelet

> Det finns ingenting att hålla i!

## Åskstenen: Lägret, rop

**Cabo Villalba (Åskstenen)** · kvinna · **ropar** · `ask_lager_rop_strid` · ropas under spelet

> Jägarbataljonen! De är riktigt bra! Ta skydd!

**Cabo Villalba (Åskstenen)** · kvinna · **ropar** · `ask_lager_rop_tunna` · ropas under spelet

> Kruttunnorna! Skjut på kruttunnorna!

**Sargento Bloom (Åskstenen)** · man · **ropar** · `ask_lager_rop_kapten` · ropas under spelet

> Officeren vid stora tältet! Den med sabeln!

**Sargento Bloom (Åskstenen)** · man · **ropar** · `ask_lager_rop_vagn` · ropas under spelet

> Grinden är låst. Jag tar deras krutvagn och knuffar dit den. Täck mig!

**Capitana Gómez (Åskstenen)** · kvinna · **ropar** · `ask_lager_rop_vagn2` · ropas under spelet

> De kommer från båda sidorna! Skydda Bloom!

**Sargento Bloom (Åskstenen)** · man · **ropar** · `ask_lager_rop_framme` · ropas under spelet

> Den står vid grinden! Alla bakåt! SKJUT PÅ VAGNEN!

**Capitana Gómez (Åskstenen)** · kvinna · **ropar** · `ask_lager_rop_nara` · ropas under spelet

> Längre bort! Gå längre bort från vagnen!

**Sensei Takeda (Åskstenen)** · man · **lättad** · `ask_lager_rop_bom` · ropas under spelet

> Grinden är öppen.

**Capitana Gómez (Åskstenen)** · kvinna · **ropar** · `ask_lager_rop_lagtliv` · ropas under spelet

> Rojas! Skydda er en stund, så stoppar ni blödningen!

## Åskstenen: Templet, rop

**Sargento Bloom (Åskstenen)** · man · **ropar** · `ask_tempel_rop_port` · ropas under spelet

> Porten! Rojas! Den går inte att rubba!

**Payé Arandú (Åskstenen)** · man · **ropar** · `ask_tempel_rop_port2` · ropas under spelet

> Vi hittar en annan väg in! Sök upp solen och månen, de öppnar den stora dörren!

**Teniente Rojas (Åskstenen)** · man · **torr** · `ask_tempel_rop_forsta` · ropas under spelet

> Buenas noches. Nej. Nej, ligg kvar.

**Teniente Rojas (Åskstenen)** · man · **torr** · `ask_tempel_rop_spjut` · ropas under spelet

> Hål i golvet. Hål brukar betyda något.

**Teniente Rojas (Åskstenen)** · man · **torr** · `ask_tempel_rop_bossa` · ropas under spelet

> Blooms elefantbössa har en släkting. Tack så mycket.

**Teniente Rojas (Åskstenen)** · man · **torr** · `ask_tempel_rop_fyllt` · ropas under spelet

> Självklart. Allihop samtidigt.

**Teniente Rojas (Åskstenen)** · man · **lugn** · `ask_tempel_rop_sol` · ropas under spelet

> Solen. En kvar.

**Teniente Rojas (Åskstenen)** · man · **lugn** · `ask_tempel_rop_mane` · ropas under spelet

> Månen. En kvar.

**Teniente Rojas (Åskstenen)** · man · **lugn** · `ask_tempel_rop_bada` · ropas under spelet

> Sol och måne. Nu till den stora dörren.

**Teniente Rojas (Åskstenen)** · man · **lugn** · `ask_tempel_rop_last` · ropas under spelet

> Två fördjupningar i dörren. En rund, en som en skära.

**Teniente Rojas (Åskstenen)** · man · **misstänksam** · `ask_tempel_rop_hopp` · ropas under spelet

> Det där lät som ett helt kompani som reser sig.

**Teniente Rojas (Åskstenen)** · man · **torr** · `ask_tempel_rop_kapten` · ropas under spelet

> Den där var någon viktig. Förut.

**Teniente Rojas (Åskstenen)** · man · **lättad** · `ask_tempel_rop_dorr` · ropas under spelet

> Den öppnar sig.

## Uppdraget: sjukhuset i Piribebuy

**Berättaren** · kvinna · **allvarlig** · `sjh_in1`

> Piribebuy, kvällen den 11 augusti 1869. Sjukhuset är en lång lada med halmtak. I väster hörs kanonerna, än så länge som åska.

**Doña Isabel (sjukhuset)** · kvinna · **trött** · `sjh_in2`

> De som kan gå har gått. Här ligger de som inte kan. Och så barnen.

**Berättaren** · kvinna · **allvarlig** · `sjh_in3`

> Capitana Gómez är fruktad längs hela Paraná för sina knivar. I kväll har hon en rulle linne i händerna.

**Capitana Gómez (Åskstenen)** · kvinna · **varm** · `sjh_liten`

> Du är inte skadad, lilla vän. Du är bara rädd. Det är jag också.

**Capitana Gómez (Åskstenen)** · kvinna · **bestämd** · `sjh_tystforst`

> Den som skriker har luft i lungorna. Jag börjar med den som är tyst.

**Berättaren** · kvinna · **nervös** · `sjh_blek1`

> Medan hon lindar har pojken bredvid blivit allt blekare. Han har inte sagt ett ord på hela tiden.

**Capitana Gómez (Åskstenen)** · kvinna · **gråtfärdig** · `sjh_blek2`

> Förlåt mig. Dig skulle jag ha sett först.

**Pojken som är tyst (sjukhuset)** · barn (pojke) · **nervös** · `sjh_ont1`

> Gör det ont på dig också?

**Capitana Gómez (Åskstenen)** · kvinna · **ledsen** · `sjh_ont2`

> Ibland.

**Berättaren** · kvinna · **lugn** · `sjh_ont3`

> Han nickar, som om det var det svar han hade väntat sig.

**Berättaren** · kvinna · **allvarlig** · `sjh_ut1`

> Pojken med knät slutar skrika när han får hålla i rullen själv.

**Berättaren** · kvinna · **varm** · `sjh_ut2`

> Den minsta får en remsa runt handen, för rättvisans skull, och somnar mot Gómez axel innan knuten är knuten.

**Berättaren** · kvinna · **allvarlig** · `sjh_ut3`

> En kanon, närmare nu. Halmen i taket rör sig.

**Capitana Gómez (Åskstenen)** · kvinna · **bestämd** · `sjh_ut4`

> Bär ut dem. Bakvägen. Nu.

**Berättaren** · kvinna · **lugn** · `sjh_vag1` · medan man spelar

> Bakvägen är lera. Rojas går först, med lyktan skyddad under kappan.

**Berättaren** · kvinna · **lugn** · `sjh_vag2` · medan man spelar

> Bloom bär ett litet barn i de händer som har knäckt ryggrader.

**Berättaren** · kvinna · **varm** · `sjh_vag3` · medan man spelar

> Sammanbiten. Med en tår i ögonvrån som ingen låtsas se.

**Berättaren** · kvinna · **lugn** · `sjh_vag4` · medan man spelar

> Takeda går efter, tyst som en vålnad. Ett barn över var axel i stället för ett i famnen.

**Berättaren** · kvinna · **varm** · `sjh_vag5` · medan man spelar

> Ett av barnen har somnat mot hans hals. Han som aldrig ändrar takt går långsammare.

**Berättaren** · kvinna · **lugn** · `sjh_vag6` · medan man spelar

> Bakom dem har fler börjat bära: kvinnor från staden, gamla män, sårade som stöder sårade.

**Berättaren** · kvinna · **allvarlig** · `sjh_vag7` · medan man spelar

> Kanonerna i väster har börjat skjuta in sig.

**Berättaren** · kvinna · **lugn** · `sjh_as1`

> Uppe på åsen väntar oxkärrorna. Bloom lägger barnet i en kvinnas famn och blir stående med tomma händer.

**Berättaren** · kvinna · **ledsen** · `sjh_as2`

> Sedan går han ner igen. Det är många kvar.

**Berättaren** · kvinna · **lugn** · `sjh_kok1`

> Sent på kvällen är salen nästan tom. Från köket hörs porslin.

**Berättaren** · kvinna · **lugn** · `sjh_kok2`

> Cabo Villalba har hittat lasarettets kaffekoppar. Hon tar dem en i taget.

**Cabo Villalba (Åskstenen)** · kvinna · **rasande** · `sjh_kok3`

> Argentinare! Brasilianare!

**Cabo Villalba (Åskstenen)** · kvinna · **rasande** · `sjh_kok4`

> Kejsare, presidenter, generaler! Åt helvete med er, allihop!

**Berättaren** · kvinna · **allvarlig** · `sjh_kok5`

> Hon förbannar dem alla, en kopp för var och en.

**Berättaren** · kvinna · **allvarlig** · `sjh_vagg`

> När kopparna är slut slår hon i väggen. Om och om igen.

**Berättaren** · kvinna · **ledsen** · `sjh_hand`

> Han säger ingenting. Hans ansikte säger det: det räcker nu. Vi går vidare.

**Berättaren** · kvinna · **varm** · `sjh_kast`

> Ilskan släpper. Hon kastar sig om honom.

**Berättaren** · kvinna · **ledsen** · `sjh_famn1` · medan man spelar

> Fingrarna kröks in i hans rygg. Hon vill inte släppa.

**Berättaren** · kvinna · **ledsen** · `sjh_famn2` · medan man spelar

> Att han står där är just nu hennes enda anledning att finnas till.

**Berättaren** · kvinna · **gråtfärdig** · `sjh_famn3` · medan man spelar

> Mer sorg än en vanlig människa får ur sig på tio livstider.

**Berättaren** · kvinna · **ledsen** · `sjh_efter`

> Hon släpper taget och torkar ansiktet med ärmen. Det finns ingenting kvar i henne.

**Berättaren** · kvinna · **allvarlig** · `sjh_ogon`

> I hörnet sitter en liten flicka. Hon har sett alltihop, med stora ögon.

**Berättaren** · kvinna · **allvarlig** · `sjh_reser`

> Villalba ser henne. Något kommer tillbaka. Hon rätar på ryggen.

**Berättaren** · kvinna · **varm** · `sjh_lyft1`

> Hon går fram och lyfter upp flickan.

**Cabo Villalba (Åskstenen)** · kvinna · **gråtfärdig** · `sjh_lofte1`

> Du kommer aldrig mer att drabbas av orättvisor i hela ditt liv.

**Cabo Villalba (Åskstenen)** · kvinna · **bestämd** · `sjh_lofte2`

> Det får ske över min döda kropp.

**Cabo Villalba (Åskstenen)** · kvinna · **gråtfärdig** · `sjh_lofte3`

> Jag tar hand om dig, vad som än händer.

**Berättaren** · kvinna · **varm** · `sjh_lyft2`

> Sedan går hon vidare, med flickan på armen.

**Berättaren** · kvinna · **allvarlig** · `sjh_fange1`

> På den sista britsen ligger en brasiliansk fånge med benet i spjälor. Han ser på henne och väntar på att bli lämnad.

**Berättaren** · kvinna · **allvarlig** · `sjh_fange2`

> Villalba, som nyss förbannade alla brasilianare, står länge och ser på honom.

**Cabo Villalba (Åskstenen)** · kvinna · **varm** · `sjh_fange3`

> Du också.

**Berättaren** · kvinna · **allvarlig** · `sjh_fange4`

> Hon sveper sin rock om flickan, sätter henne på höften, lägger hans arm över sina axlar och reser honom.

**Berättaren** · kvinna · **allvarlig** · `sjh_port1`

> Det är sista vändan. Utanför bakdörren står en brasiliansk förtrupp: fyra man, genomblöta, med gevären höjda.

**Den brasilianske sergeanten (sjukhuset)** · man · **ropar** · `sjh_alto`

> Alto! Ninguém passa!
>
> *Halt! Ingen kommer förbi!*

**Teniente Rojas (Åskstenen)** · man · **bestämd** · `sjh_rojas1`

> Ur vägen.

**Teniente Rojas (Åskstenen)** · man · **bestämd** · `sjh_rojas2`

> Det orättvisa har vunnit tillräckligt många segrar i det här kriget. Det får inte den här.

**Teniente Rojas (Åskstenen)** · man · **hotfull** · `sjh_rojas3`

> Ni kan skjuta. Men då ska ni veta att jag aldrig har slagits rent en enda dag, och jag tänker inte börja i kväll.

**Berättaren** · kvinna · **lugn** · `sjh_port2`

> Ingen rör sig. Regnet rinner längs pipan på sergeantens gevär.

**Berättaren** · kvinna · **allvarlig** · `sjh_port3`

> Då ser de henne: den lilla korpralen i skjortärmarna, med ett barn på höften, och över hennes axlar en man i deras egen blå rock.

**Den brasilianske fången (sjukhuset)** · man · **angelägen** · `sjh_fangen`

> Deixe-os passar, sargento. Ela me carregou.
>
> *Låt dem gå, sergeant. Hon bar mig.*

**Berättaren** · kvinna · **varm** · `sjh_port4`

> Sergeanten sänker geväret. En av de andra tar av sig mössan.

**Berättaren** · kvinna · **varm** · `sjh_port5`

> De går åt sidan, och ingen säger något.

**Berättaren** · kvinna · **allvarlig** · `sjh_lager1`

> En timme senare, i det brasilianska lägret.

**Den brasilianske sergeanten (sjukhuset)** · man · **trött** · `sjh_lager2`

> Sjukhuset var tomt, senhor capitão. Dit behöver ingen gå.

**Den brasilianske sergeanten (sjukhuset)** · man · **bestämd** · `sjh_lager3`

> Söder om staden finns en öde kulle. Där borde vi gräva ner oss. Där stöter vi knappast på något motstånd.

**Berättaren** · kvinna · **allvarlig** · `sjh_lager4`

> De ljög för sitt befäl.

**Berättaren** · kvinna · **varm** · `sjh_tom`

> Nästa dag, när staden föll, var det sant.

## Uppdrag: Shamanen och templet

**Tamói, gammal payé (shamanen)** · man · **varm** · `besok_templet_1`

> Mba'éichapa, che ra'y.
>
> *Hur står det till, min son?*
>
> *Spanska undertexten: ¿Cómo estás, hijo mío?*

**Tamói, gammal payé (shamanen)** · man · **hemlighetsfull** · `besok_templet_2`

> Mombyry, yvate gotyo, ysyry oguejyhápe yvyty guive, oĩ peteĩ óga itágui, itujavéva karaikuéragui. Upépe oĩ Tupã ita. Umi oúva'ekue ogueraha hag̃ua upe ita opyta upépe, ha ndokéi. Ha upe ogueraháva upe ita hógape, ogueraha ára sunu ijehe. Ha eraha peteĩ mba'e hatãva rey'u va'erã. Ndaha'éi che rehehápe ha'éva.
>
> *Långt norrut, där floden kommer ner ur bergen, står ett hus av sten som är äldre än spanjorerna. Där ligger Tupãs åsksten. De som kom för att ta den ligger kvar där, och de sover inte. Men den som bär stenen hem bär åskan med sig. Och ta med något starkt att dricka. Det säger jag inte för min egen skull.*
>
> *Spanska undertexten: Lejos hacia el norte, donde el río baja de la montaña, hay una casa de piedra más vieja que los españoles. Allí está la piedra del trueno de Tupã. Los que fueron a llevársela siguen allí, y no duermen. Pero quien lleve la piedra a casa lleva el trueno consigo. Y lleven algo fuerte para beber. No lo digo por mí.*

**Berättaren** · kvinna · **varm** · `uppdrag_templet_lyckat`

> Rojas kommer tillbaka med en sten inlindad i en poncho och en blick som inte bjuder in till frågor. Artilleristerna i Humaitá påstår efteråt att kanonerna låter annorlunda.

**Berättaren** · kvinna · **ledsen** · `uppdrag_templet_misslyckat`

> Patrullen kommer tillbaka utan stenen och vill inte tala om vad de såg. Tamói nickar bara, som om han hade väntat sig det.

## Uppdrag: Urquiza i Entre Ríos

**Ryttaren från Entre Ríos** · man · **lugn** · `besok_urquiza_1`

> Buenas noches, señor.
>
> *God kväll, señor.*

**Ryttaren från Entre Ríos** · man · **allvarlig** · `besok_urquiza_2`

> El general Urquiza le ha prometido a Mitre su caballería, pero los jinetes no han prometido nada. Han peleado contra Buenos Aires toda su vida, y ahora tienen que morir por Buenos Aires en una guerra contra ustedes. Manden a algunos que sepan hablarles alrededor de los fogones, y se volverán a sus casas.
>
> *General Urquiza har lovat Mitre sitt rytteri, men ryttarna har inte lovat någonting. De har slagits mot Buenos Aires i hela sitt liv, och nu ska de dö för Buenos Aires i ett krig mot er. Skicka några som kan tala med dem runt eldarna, så rider de hem i stället.*

**Berättaren** · kvinna · **varm** · `uppdrag_urquiza_lyckat`

> Tre nätter senare är lägret halvtomt. Ryttarna har ridit hem i grupper om tio och tjugo, och ingen officer vågar stoppa dem.

**Berättaren** · kvinna · **ledsen** · `uppdrag_urquiza_misslyckat`

> Elitstyrkan blir igenkänd och får rida för livet. Urquizas ryttare marscherar, missnöjda men i ordning.

## Uppdrag: Natten i Chacoskogen

**Korpral Ayala** · man · **nervös** · `besok_pombero_1`

> Con permiso, señor.
>
> *Med er tillåtelse, señor.*

**Korpral Ayala** · man · **rädd** · `besok_pombero_2`

> La patrulla no volvió del monte del Chaco. Los que estábamos de guardia solo oímos un silbido, largo y bajo, y después nada. Los viejos dicen que hay que dejar tabaco y caña, y nunca contestar el silbido. El teniente Rojas dice que piensa entrar a buscarlos.
>
> *Patrullen kom inte tillbaka från Chacoskogen. Vi som stod vakt hörde bara en vissling, lång och låg, och sedan ingenting. De gamla säger att man ska lägga ut tobak och caña och aldrig vissla tillbaka. Löjtnant Rojas säger att han tänker gå in och hämta dem.*

**Berättaren** · kvinna · **varm** · `uppdrag_pombero_lyckat`

> Rojas hittar patrullen i gryningen, oskadd och mycket tyst. Vad som hände i skogen berättar han aldrig, men sedan den natten ligger det alltid lite tobak på en stubbe utanför lägret.

**Berättaren** · kvinna · **ledsen** · `uppdrag_pombero_misslyckat`

> Rojas kommer ut ur skogen ensam, utan hatt och med brutna revben. Patrullen hittar hem själv två dagar senare. Ingen av dem vill tala om saken.

## Uppdrag: Ner till pampan

**Montoneron från Cuyo** · man · **stolt** · `besok_pampan_1`

> ¡Viva la Unión Americana!
>
> *Leve den amerikanska unionen!*

**Montoneron från Cuyo** · man · **eldig** · `besok_pampan_2`

> El coronel Felipe Varela levanta las provincias contra Mitre. En su proclama dice paz y amistad con el Paraguay. Pero las lanzas no alcanzan contra los fusiles. Ayúdennos con gente que sepa de pelea, y Mitre tendrá otra cosa en qué pensar.
>
> *Överste Felipe Varela reser provinserna mot Mitre. I hans proklamation står det fred och vänskap med Paraguay. Men lansar räcker inte mot gevär. Hjälp oss med folk som kan strid, så får Mitre annat att tänka på än er.*

**Berättaren** · kvinna · **varm** · `uppdrag_pampan_lyckat`

> Elitstyrkan rider med montoneros i sex veckor. När de kommer tillbaka har Mitre fått dra regementen från fronten, och i Buenos Aires talar tidningarna om fred.

**Berättaren** · kvinna · **ledsen** · `uppdrag_pampan_misslyckat`

> Upproret slås ner innan elitstyrkan hinner fram. De vänder vid floden och rider hem med oförrättat ärende.

## Uppdrag: Papperslapparna

**Lappen under dörren (okänd kvinna läser)** · kvinna · **lågmäld** · `besok_lappar_1`

> Esta noche. Detrás de la imprenta. Venga solo.
>
> *I natt. Bakom tryckeriet. Kom ensam.*

**Lappen under dörren (okänd kvinna läser)** · kvinna · **försiktig** · `besok_lappar_2`

> Alguien ha empezado a dejar papelitos en Asunción: debajo de las puertas, en los libros de salmos, en el bolsillo de un uniforme tendido a secar. Hacen preguntas que nadie se atreve a hacer en voz alta. Este es el primero dirigido a usted.
>
> *Någon har börjat lämna lappar i Asunción: under dörrar, i psalmböcker, i fickan på en uniform som hänger på tork. De ställer frågor som ingen vågar ställa högt. Den här är den första som är adresserad till dig.*

**Berättaren** · kvinna · **varm** · `uppdrag_lappar_lyckat`

> Bakom tryckeriet väntar sju personer och en lykta. Ingen säger sitt namn. När du går därifrån har du fått tre argument, två adresser och en känsla av att det här är större än du trodde.

**Berättaren** · kvinna · **ledsen** · `uppdrag_lappar_misslyckat`

> Någon har varnat polisen. Du ser lyktorna i tid och går förbi som om du vore på väg någon annanstans. Lapparna slutar komma en tid.

## Uppdrag: Krutförrådet i Tuyutí

**Cabo Villalba (Åskstenen)** · kvinna · **lugn** · `besok_krut_1`

> Mi señor.
>
> *Min herre.*

**Cabo Villalba (Åskstenen)** · kvinna · **angelägen** · `besok_krut_2`

> He contado los carros. Toda su pólvora está en un solo depósito en medio del campamento de Tuyutí, y la guardia se releva a medianoche. Deme cuatro hombres y una noche oscura, y el general Barrios atacará un campamento sin pólvora.
>
> *Jag har räknat vagnarna. Allt deras krut ligger i ett och samma förråd mitt i lägret vid Tuyutí, och vakterna byts vid midnatt. Ge mig fyra man och en mörk natt, så får general Barrios anfalla ett läger utan krut.*

**Berättaren** · kvinna · **varm** · `uppdrag_krut_lyckat`

> Smällen hörs ända till Humaitá. När Barrios anfaller i gryningen står halva det allierade artilleriet utan krut.

**Berättaren** · kvinna · **ledsen** · `uppdrag_krut_misslyckat`

> En vakt hostar vid fel tillfälle. Villalba får med sig alla hem, men förrådet står kvar.

## Uppdrag: Bron vid Ytororó

**Kapten Medina (ingenjörerna)** · man · **allvarlig** · `besok_bron_1`

> Señor.
>
> *Señor.*

**Kapten Medina (ingenjörerna)** · man · **angelägen** · `besok_bron_2`

> Caxias nos ha rodeado por el Chaco y viene del sur. Hay un solo puente sobre el arroyo Ytororó. Deme una noche y lo mino. Si volamos en el momento justo, su cuerpo queda partido, una mitad de cada lado.
>
> *Caxias har gått runt oss genom Chaco och kommer söderifrån. Det finns en enda bro över bäcken Ytororó. Ge mig en natt, så minerar jag den. Spränger vi i rätt ögonblick står hans kår delad på var sin sida.*

**Berättaren** · kvinna · **varm** · `uppdrag_bron_lyckat`

> Laddningarna ligger på plats före gryningen, torra och väl gömda.

**Berättaren** · kvinna · **ledsen** · `uppdrag_bron_misslyckat`

> Regnet kommer före stubintråden. Krutet är blött när brasilianarna når bron.

## Uppdrag: Den skumma typen i hamnen

**Don Nadie** · man · **lågmäld** · `besok_typen_1`

> Psst. Amigo.
>
> *Psst. Min vän.*

**Don Nadie** · man · **slug** · `besok_typen_2`

> Yo sé cosas. Sé dónde duerme el mariscal, qué guardias han dejado de creer y quién lleva las llaves del palacio. Miento en casi todo, pero en esto no. Mi precio es yerba. Mucha yerba.
>
> *Jag vet saker. Jag vet var marskalken sover, vilka vakter som har slutat tro och vem som bär nycklarna till palatset. Jag ljuger om det mesta, men inte om det här. Mitt pris är yerba. Mycket yerba.*

**Berättaren** · kvinna · **varm** · `uppdrag_typen_lyckat`

> Hälften av det han säger är påhitt. Den andra hälften är tre namn i palatsvakten, och alla tre stämmer.

**Berättaren** · kvinna · **ledsen** · `uppdrag_typen_misslyckat`

> Han tar yerban och försvinner med morgonbåten. Namnen han gav dig tillhör två döda och en häst.

## Uppdrag: Brevet till Caxias

**Löjtnant Ocampos** · man · **angelägen** · `besok_brevet_1`

> ¿Puedo hablar con franqueza?
>
> *Får jag tala fritt?*

**Löjtnant Ocampos** · man · **trött** · `besok_brevet_2`

> Se dice que el mariscal Caxias quiere volver a su casa, y que el emperador quiere seguir hasta que no quede nadie en pie. Tengo listas: caídos, enfermos, muchachos con uniformes demasiado grandes. Si esas listas llegan a Caxias antes de que se vaya, puede ponerlas sobre la mesa del emperador. Alguien tiene que llevarlas a través de las líneas.
>
> *Det sägs att marskalk Caxias vill hem, och att kejsaren vill fortsätta tills ingen står upp. Jag har listor: stupade, sjuka, pojkar i för stora uniformer. Om de listorna når Caxias innan han reser kan han lägga dem på kejsarens bord. Någon måste bära dem genom linjerna.*

**Berättaren** · kvinna · **varm** · `uppdrag_brevet_lyckat`

> Brevet byter händer fyra gånger: en tvätterska, en fältpräst, en adjutant som låtsas att han inte ser. Den femte handen är marskalkens.

**Berättaren** · kvinna · **ledsen** · `uppdrag_brevet_misslyckat`

> Kuriren grips vid den tredje posteringen. Listorna hamnar i en låda hos en officer som aldrig läser dem.

## Uppdrag: Sjukhuset i Piribebuy

**Doña Isabel (sjukhuset)** · kvinna · **allvarlig** · `besok_sjukhuset_1`

> Con todo respeto, señor.
>
> *Med all respekt, señor.*

**Doña Isabel (sjukhuset)** · kvinna · **trött** · `besok_sjukhuset_2`

> Aquí hay cientos de heridos y enfermos, y la ciudad no aguanta un día más. Tengo camillas pero no quien las cargue, y una salida trasera que se hace barro cuando llueve. No pido soldados que sepan pelear. Pido algunos que sepan cargar.
>
> *Här ligger hundratals sårade och sjuka, och staden håller inte en dag till. Jag har bårar men inga bärare, och en bakväg som blir lera när det regnar. Jag ber inte om soldater som kan slåss. Jag ber om några som kan bära.*

**Berättaren** · kvinna · **varm** · `uppdrag_sjukhuset_lyckat`

> Ingen strid, ingen musik. Bara regnet, stegen i leran och kanonerna som kommer närmare. Rojas går först och visar vägen. Bloom bär ett litet barn i de händer som har knäckt ryggrader, sammanbiten, med en tår i ögonvrån som ingen låtsas se. När den sista båren är över åsen står han kvar en stund med tomma händer.

**Berättaren** · kvinna · **ledsen** · `uppdrag_sjukhuset_misslyckat`

> De hinner bära ut de flesta. Inte alla. Bloom säger ingenting på vägen tillbaka, och ingen frågar.

**Berättaren** · kvinna · **varm** · `uppdrag_sjukhuset_spelat`

> Före gryningen är den sista kärran över åsen. I Piribebuy står en lång lada med halmtak tom.

## Samtalet: Yataytí Corá

**Berättaren** · kvinna · **lugn** · `mitre_intro1`

> 12 september 1866, i en palmlund mellan linjerna. Mitre kommer ridande i enkel rock och gammal hatt. López bär paraduniform och en scharlakansröd poncho.

**Berättaren** · kvinna · **lugn** · `mitre_intro2`

> Vid Mitres sida rider Venancio Flores, Uruguays ledare. Ni ska tala i fem timmar, och det är du som bestämmer hur marskalken lägger fram saken.

**Berättaren** · kvinna · **lugn** · `mitre_oppning_f`

> Mitre sitter av, hälsar med två fingrar mot hattbrättet och tänder en cigarr. Flores stannar kvar i sadeln en bit bort.

**Bartolomé Mitre (Argentinas president)** · man · **lugn** · `mitre_oppning`

> Usted ha pedido esta conversación, mariscal. Lo escucho.
>
> *Ni har bett om det här samtalet, marskalk Jag lyssnar.*

**Berättaren** · kvinna · **lugn** · `mitre_lage0`

> Flores sitter av och hälsar kort. Han ser på López som på en häst han inte tänker köpa.

**Berättaren** · kvinna · **lugn** · `mitre_0_0b`

> Flores blir vit om näsan, svarar något om banditer och rider därifrån i galopp. Mitre ser efter honom och suckar. Sedan drar han fram en stol. Nu är ni ensamma.

**Berättaren** · kvinna · **lugn** · `mitre_0_1b`

> Flores rycker på axlarna. Han har ändå inget att säga till en man han tänker störta. Han rider bort i skritt, och Mitre nickar kort åt dig, som åt en man som kan uppföra sig.

**Berättaren** · kvinna · **lugn** · `mitre_0_2b`

> Flores står kvar en stund, obekväm. Sedan mumlar han något om sina linjer och rider bort. Mitre höjer ett ögonbryn men säger ingenting.

**Berättaren** · kvinna · **lugn** · `mitre_lage1`

> Mitre tänder en cigarr och väntar. Det är du som har bett om samtalet. Var börjar du?

**Berättaren** · kvinna · **lugn** · `mitre_1_0m_f`

> Mitre nickar långsamt. Han har också skrivit brev till mödrar.

**Bartolomé Mitre (Argentinas president)** · man · **trött** · `mitre_1_0m`

> Es cierto. Pero eso lo hemos sabido todo el tiempo, usted y yo.
>
> *Det är sant Men det har vi vetat hela tiden, ni och jag.*

**Berättaren** · kvinna · **lugn** · `mitre_1_1m_f`

> Cigarren stannar halvvägs till munnen.

**Bartolomé Mitre (Argentinas president)** · man · **ledsen** · `mitre_1_1m`

> Ha contado mis muertos. Yo también. Sé sus nombres.
>
> *Ni har räknat mina döda Det har jag också. Jag kan deras namn.*

**Berättaren** · kvinna · **lugn** · `mitre_1_2m_f`

> Mitre ser bort mot sina egna linjer. Det här har han hört förut, och svarat på förut.

**Bartolomé Mitre (Argentinas president)** · man · **irriterad** · `mitre_1_2m`

> Fueron ustedes quienes tomaron Corrientes, mariscal.
>
> *Det var ni som tog Corrientes, marskalk.*

**Bartolomé Mitre (Argentinas president)** · man · **allvarlig** · `mitre_l2`

> Antes de que diga más, debe saber una cosa. Hay un papel con mi firma. Ha salido en los periódicos ingleses, así que seguramente lo ha leído.
>
> *Innan ni säger mer bör ni veta en sak. Det finns ett papper med min namnteckning på. Det har stått i de engelska tidningarna, så ni har säkert läst det.*

**Berättaren** · kvinna · **lugn** · `mitre_l2_e`

> Han säger inte vad som står i det.

**Francisco Solano López (marskalken)** · man · **hotfull** · `mitre_2_0d`

> Los papeles se pueden romper. Ya ha pasado antes junto a este río.
>
> *Papper kan rivas. Det har hänt förr vid den här floden.*

**Bartolomé Mitre (Argentinas president)** · man · **likgiltig** · `mitre_2_0m`

> No por mí.
>
> *Inte av mig*

**Berättaren** · kvinna · **lugn** · `mitre_2_0m_e`

> Men han ser sig om över axeln, som för att se vem som lyssnar.

**Francisco Solano López (marskalken)** · man · **varm** · `mitre_2_1d`

> No le pido que rompa nada. Le pregunto qué cree usted mismo, usted que tiene que vivir con la guerra.
>
> *Jag ber er inte riva något. Jag frågar vad ni själv tror, ni som måste leva med kriget.*

**Berättaren** · kvinna · **lugn** · `mitre_2_1m_f`

> Mitre betraktar dig länge.

**Bartolomé Mitre (Argentinas president)** · man · **förvånad** · `mitre_2_1m`

> Esa fue una pregunta poco común en un hombre con uniforme de gala.
>
> *Det var en ovanlig fråga från en man i paraduniform*

**Berättaren** · kvinna · **lugn** · `mitre_2_1m_e`

> Han sätter sig bekvämare.

**Francisco Solano López (marskalken)** · man · **spydig** · `mitre_2_2d`

> ¿Quién escribió ese papel, usted o el emperador?
>
> *Vem skrev det pappret, ni eller kejsaren?*

**Berättaren** · kvinna · **lugn** · `mitre_2_2m_f`

> Det rycker i mungipan.

**Bartolomé Mitre (Argentinas president)** · man · **spydig** · `mitre_2_2m`

> Lo escribimos juntos. Pero es verdad que la tinta era suya.
>
> *Vi skrev det tillsammans Men det är sant att bläcket var hans.*

**Berättaren** · kvinna · **lugn** · `mitre_lage3`

> Solen står högt. En ordonnans ställer fram konjak och två glas. Vad talar du om nu?

**Bartolomé Mitre (Argentinas president)** · man · **misstänksam** · `mitre_3_0m`

> Está usted bien informado. Cada regimiento que tengo aquí hace falta allá en casa.
>
> *Ni är väl underrättad Varje regemente jag har här saknas där hemma.*

**Berättaren** · kvinna · **lugn** · `mitre_3_0m_e`

> Han rör inte glaset.

**Berättaren** · kvinna · **lugn** · `mitre_3_1m_f`

> Mitre vrider glaset mellan fingrarna.

**Bartolomé Mitre (Argentinas president)** · man · **trött** · `mitre_3_1m`

> El Brasil paga, y el que paga manda. ¿No cree que ya he pensado en eso?
>
> *Brasilien betalar, och den som betalar bestämmer Tror ni inte att jag har tänkt den tanken?*

**Bartolomé Mitre (Argentinas president)** · man · **likgiltig** · `mitre_3_2m`

> Tuyutí.
>
> *Tuyutí*

**Berättaren** · kvinna · **lugn** · `mitre_3_2m_e`

> Han behöver inte säga mer.

**Bartolomé Mitre (Argentinas president)** · man · **spydig** · `mitre_3_3m`

> Mariscal, he traducido a Dante. Reconozco un verso bonito cuando lo oigo.
>
> *Marskalk jag har översatt Dante. Jag känner igen en vacker vers när jag hör den.*

**Berättaren** · kvinna · **lugn** · `mitre_lage4`

> Skuggorna har blivit långa. Mitre frågar vad du egentligen har att erbjuda.

**Berättaren** · kvinna · **lugn** · `mitre_4_0m_f`

> Mitre lutar sig fram. Det här är första gången någon nämner något konkret.

**Bartolomé Mitre (Argentinas president)** · man · **hoppfull** · `mitre_4_0m`

> El día que... Elige bien sus palabras.
>
> *Den dag Ni väljer era ord väl.*

**Francisco Solano López (marskalken)** · man · **allvarlig** · `mitre_4_1d`

> Usted escribe historia, general. ¿Qué dirá la suya sobre esta guerra?
>
> *Ni skriver historia, general. Vad kommer det att stå i er egen om det här kriget?*

**Berättaren** · kvinna · **lugn** · `mitre_4_1m_f`

> Det blir tyst länge.

**Bartolomé Mitre (Argentinas president)** · man · **ledsen** · `mitre_4_1m`

> Que dije que estaríamos en Asunción en tres meses. Eso quedará. Ojalá quedara algo más.
>
> *Att jag sa att vi skulle vara i Asunción på tre månader Det kommer att stå. Jag önskar att det stod något mer.*

**Berättaren** · kvinna · **lugn** · `mitre_4_2m_f`

> Mitre slår ut med händerna.

**Bartolomé Mitre (Argentinas president)** · man · **irriterad** · `mitre_4_2m`

> Entonces hemos tomado coñac para nada.
>
> *Då har vi druckit konjak i onödan.*

**Berättaren** · kvinna · **lugn** · `mitre_l5_f`

> Mitre har rest sig och går några steg bland palmerna. När han vänder sig om är rösten lägre.

**Bartolomé Mitre (Argentinas president)** · man · **varm** · `mitre_l5`

> Si la decisión fuera solo mía, usted y yo podríamos haber terminado antes de Navidad.
>
> *Om det bara vore min sak att avgöra skulle ni och jag kunna vara klara före jul.*

**Francisco Solano López (marskalken)** · man · **angelägen** · `mitre_5_0d`

> Dígalo en voz alta, entonces. Deme su mano en que la Argentina depone las armas.
>
> *Säg det högt då. Ge mig er hand på att Argentina lägger ner vapnen.*

**Berättaren** · kvinna · **lugn** · `mitre_5_0m_f`

> Mitre ser på din utsträckta hand. Han ser bort mot linjerna, där de brasilianska fanorna står. Sedan tar han den.

**Bartolomé Mitre (Argentinas president)** · man · **allvarlig** · `mitre_5_0m`

> Tiene mi palabra.
>
> *Ni har mitt ord*

**Berättaren** · kvinna · **lugn** · `mitre_5_0m_e`

> Det är det vackraste du har hört på två år.

**Francisco Solano López (marskalken)** · man · **lugn** · `mitre_5_1d`

> No le pido ninguna promesa. Lleve esto a los suyos, y haga lo que pueda.
>
> *Jag begär inget löfte av er. Ta med er det här till era egna, och gör vad ni kan.*

**Berättaren** · kvinna · **lugn** · `mitre_5_1m_f`

> Mitre andas ut, som en man som har sluppit en fråga han fruktade.

**Bartolomé Mitre (Argentinas president)** · man · **varm** · `mitre_5_1m`

> Lo haré. Más no puedo decirle aquí. Pero lo haré.
>
> *Det ska jag Mer än så kan jag inte säga här. Men det ska jag.*

**Francisco Solano López (marskalken)** · man · **lugn** · `mitre_5_2d`

> Escribámoslo en el acta, para que sus aliados puedan leerlo.
>
> *Låt oss skriva in det i protokollet, så att era allierade får läsa det.*

**Bartolomé Mitre (Argentinas president)** · man · **rädd** · `mitre_5_2m`

> ¿En el acta? Mariscal, esa acta se lee en Río antes de que se seque la tinta.
>
> *I protokollet? Marskalk, det protokollet läses i Rio innan bläcket har torkat.*

**Berättaren** · kvinna · **lugn** · `mitre_5_2m_e`

> Mitre stelnar.

**Berättaren** · kvinna · **lugn** · `mitre_lage6`

> Mitre ser på solen och sedan på sin klocka. Samtalet går mot sitt slut, och han har inte sagt något som han inte kunde ha sagt inför sina allierade.

**Francisco Solano López (marskalken)** · man · **angelägen** · `mitre_6_0d`

> Deme su palabra de que la Argentina quiere la paz.
>
> *Ge mig ert ord på att Argentina vill ha fred.*

**Bartolomé Mitre (Argentinas president)** · man · **trött** · `mitre_6_0m`

> Mi palabra ya está dada, mariscal. A otros.
>
> *Mitt ord är redan givet, marskalk Till andra.*

**Francisco Solano López (marskalken)** · man · **varm** · `mitre_6_1d`

> Piense en lo que hemos dicho. No pido más.
>
> *Tänk på det vi har sagt. Mer begär jag inte.*

**Bartolomé Mitre (Argentinas president)** · man · **glad** · `mitre_6_1m`

> Eso puedo prometerlo sin romper nada.
>
> *Det kan jag lova utan att bryta något*

**Berättaren** · kvinna · **lugn** · `mitre_6_1m_e`

> Nästan med ett leende.

**Francisco Solano López (marskalken)** · man · **hotfull** · `mitre_6_2d`

> Entonces nos veremos en el campo de batalla.
>
> *Då ses vi på slagfältet.*

**Bartolomé Mitre (Argentinas president)** · man · **ledsen** · `mitre_6_2m`

> Así será. Eso es lo triste.
>
> *Det gör vi Det är det sorgliga.*

**Berättaren** · kvinna · **lugn** · `mitre_lage7`

> Fem timmar har gått. Ordonnanserna leder fram hästarna.

**Berättaren** · kvinna · **lugn** · `mitre_7_0b`

> Ni byter ridspön och dricker ett sista glas. Mitre får en ask paraguayanska cigarrer med sig.

**Berättaren** · kvinna · **lugn** · `mitre_7_1b`

> I en halvtimme är ni två bildade herrar i en palmlund, och inget annat.

**Berättaren** · kvinna · **lugn** · `mitre_7_2m_f`

> Mitre sitter upp.

**Bartolomé Mitre (Argentinas president)** · man · **arg** · `mitre_7_2m`

> No acepto ultimátums en mi propia guerra.
>
> *Jag tar inte emot ultimatum i mitt eget krig*

**Berättaren** · kvinna · **lugn** · `mitre_7_2m_e`

> Och rider.

## Samtalet: Fred med Argentina

**Berättaren** · kvinna · **lugn** · `fred_intro1`

> December 1866. Samma palmlund, men nu hänger regnet i kronorna. Den allierade armén ligger slagen framför Curupayty, och i provinserna rider upprorsmän mot Buenos Aires.

**Berättaren** · kvinna · **lugn** · `fred_intro2`

> Den här gången kommer Mitre ensam, med fullmakt från sin kongress att förhandla för Argentina. På bordet mellan er ligger tre saker du kan ge. Frågan är vad freden får kosta.

**Berättaren** · kvinna · **lugn** · `fred_intro3`

> Marskalken har sagt en sak till dig i natt: efter Curupayty kan han gå som segrare, om landet får vara helt. I morgon tänker han kanske annorlunda.

**Berättaren** · kvinna · **lugn** · `fred_oppning_b`

> Mitre är blöt om axlarna och har inte brytt sig om att borsta av hatten. Han lägger en mapp på bordet och sätter sig utan att vänta på att bli bjuden.

**Bartolomé Mitre (Argentinas president)** · man · **trött** · `fred_l0`

> Curupayty. Cuatro mil de los míos en una tarde. Usted llega como vencedor.
>
> *Curupayty Fyratusen av mina på en eftermiddag. Ni kommer hit som segrare.*

**Officeren (spelaren)** · man · **stolt** · `fred_0_0d`

> Y como vencedor pongo las condiciones.
>
> *Och som segrare ställer jag villkoren.*

**Bartolomé Mitre (Argentinas president)** · man · **spydig** · `fred_0_0m`

> Entonces no habría tenido que venir.
>
> *Då hade ni inte behövt komma hit*

**Officeren (spelaren)** · man · **varm** · `fred_0_1d`

> Vengo para que esa sea la última tarde de esa clase.
>
> *Jag kommer hit för att det ska bli den sista eftermiddagen av det slaget.*

**Berättaren** · kvinna · **lugn** · `fred_0_1b`

> Mitre ser upp. Det var inte det svar han hade väntat sig.

**Officeren (spelaren)** · man · **likgiltig** · `fred_0_2d`

> La guerra sigue su curso.
>
> *Kriget har sin gång.*

**Bartolomé Mitre (Argentinas president)** · man · **trött** · `fred_0_2m`

> Así es. Ese es el problema.
>
> *Det har det Det är det som är felet med det.*

**Bartolomé Mitre (Argentinas president)** · man · **allvarlig** · `fred_l1`

> Mi Congreso quiere algo que mostrar. Si no, dirán que Mitre vendió la alianza por un apretón de manos.
>
> *Min kongress vill ha något att visa upp Annars heter det att Mitre sålde alliansen för en handskakning.*

**Officeren (spelaren)** · man · **stolt** · `fred_1_0d`

> Entonces el Congreso tendrá que conformarse con la paz.
>
> *Då får kongressen nöja sig med freden.*

**Bartolomé Mitre (Argentinas president)** · man · **spydig** · `fred_1_0m`

> Usted nunca ha tenido un Congreso que pueda decir que no. Se nota.
>
> *Ni har aldrig haft en kongress som kan säga nej Det märks.*

**Officeren (spelaren)** · man · **lugn** · `fred_1_1d`

> Diga qué necesita ver el Congreso, y yo le diré qué soporta el Paraguay.
>
> *Säg vad kongressen behöver se, så ska jag säga vad Paraguay tål.*

**Bartolomé Mitre (Argentinas president)** · man · **glad** · `fred_1_1m`

> Es la primera vez hoy que alguien habla como un comerciante. Gracias.
>
> *Det är första gången i dag som någon talar som en köpman. Tack.*

**Officeren (spelaren)** · man · **lugn** · `fred_1_2d`

> Podemos hablar de las fronteras.
>
> *Vi kan tala om gränserna.*

**Berättaren** · kvinna · **lugn** · `fred_1_2b`

> Mitre nickar och väntar på mer. Det kommer inget mer.

**Bartolomé Mitre (Argentinas president)** · man · **allvarlig** · `fred_l2`

> ¿Y el Brasil? El día que yo firme, el ejército del emperador seguirá en su tierra, y el mío ya no estará a su lado.
>
> *Och Brasilien? Den dag jag skriver under står kejsarens armé kvar på er mark, och min står inte längre bredvid den.*

**Officeren (spelaren)** · man · **likgiltig** · `fred_2_0d`

> El Brasil es asunto mío.
>
> *Brasilien är mitt bekymmer.*

**Bartolomé Mitre (Argentinas president)** · man · **misstänksam** · `fred_2_0m`

> Lo es. Me pregunto si comprende cuán grande.
>
> *Det är det Jag undrar om ni förstår hur stort.*

**Officeren (spelaren)** · man · **allvarlig** · `fred_2_1d`

> El Brasil no aguanta un invierno más en el río sin pan argentino ni puertos argentinos. Usted lo sabe mejor que yo.
>
> *Brasilien stannar inte en vinter till vid floden utan argentinskt bröd och argentinska hamnar. Det vet ni bättre än jag.*

**Berättaren** · kvinna · **lugn** · `fred_2_1m_f`

> Mitre ler för första gången.

**Bartolomé Mitre (Argentinas president)** · man · **glad** · `fred_2_1m`

> Eso se lo dije a mi vicepresidente. Al principio él tampoco me creyó.
>
> *Det har jag sagt till min vicepresident Han trodde mig inte heller först.*

**Officeren (spelaren)** · man · **slug** · `fred_2_2d`

> Vuelva sus cañones contra ellos, y nos repartimos Río Grande.
>
> *Vänd era kanoner mot dem, så delar vi Rio Grande.*

**Bartolomé Mitre (Argentinas president)** · man · **arg** · `fred_2_2m`

> Rompo una alianza. No me cambio de bando.
>
> *Jag bryter en allians Jag byter inte sida.*

**Berättaren** · kvinna · **lugn** · `fred_l3_f`

> Mitre lägger handen på pappren.

**Bartolomé Mitre (Argentinas president)** · man · **misstänksam** · `fred_l3`

> Una cosa más. En Buenos Aires hay quienes dicen que ninguna paz vale nada mientras el mismo hombre gobierne en Asunción.
>
> *En sak till. Det finns de i Buenos Aires som säger att ingen fred är värd något så länge samme man styr i Asunción.*

**Officeren (spelaren)** · man · **stolt** · `fred_3_0d`

> Eso lo decide el Paraguay, no Buenos Aires.
>
> *Det avgör Paraguay, inte Buenos Aires.*

**Bartolomé Mitre (Argentinas president)** · man · **likgiltig** · `fred_3_0m`

> Naturalmente. Solo digo lo que ellos dicen.
>
> *Naturligtvis Jag talar bara om vad de säger.*

**Officeren (spelaren)** · man · **varm** · `fred_3_1d`

> Dígales que la paz es entre dos países, no entre dos hombres. Debe durar también cuando usted y yo ya no estemos.
>
> *Säg dem att freden gäller två länder, inte två män. Den ska hålla också när ni och jag är borta.*

**Berättaren** · kvinna · **lugn** · `fred_3_1m_f`

> Mitre antecknar något i marginalen.

**Bartolomé Mitre (Argentinas president)** · man · **glad** · `fred_3_1m`

> Esa frase pienso robársela.
>
> *Den meningen tänker jag stjäla*

**Officeren (spelaren)** · man · **hotfull** · `fred_3_2d`

> Cuídese, general.
>
> *Akta er, general.*

**Berättaren** · kvinna · **lugn** · `fred_3_2b`

> Mitre lägger ner pennan och ser på dig tills du önskar att du hade tigit.

## Samtalet: Yataytí Corá

**Berättaren** · kvinna · **allvarlig** · `mitre_slut_lofte1`

> Ni skiljs som vänner. Mitre rider hem med ett löfte som han inte hade rätt att ge, och i Yataytí Corá finns det fler öron än palmer.

**Berättaren** · kvinna · **allvarlig** · `mitre_slut_lofte2`

> Pappret han talade om var alliansens fördrag. I dess sjätte artikel lovar de tre allierade att aldrig sluta fred var för sig. När du fick honom att lova fred fick du honom att bryta sitt ord till Brasilien och Uruguay.

**Berättaren** · kvinna · **allvarlig** · `mitre_slut_lofte3`

> Det går inte obemärkt förbi.

**Berättaren** · kvinna · **hoppfull** · `mitre_slut_vill1`

> Mitre lovar ingenting. Han kan inte: i alliansens fördrag har han svurit att aldrig sluta fred på egen hand.

**Berättaren** · kvinna · **hoppfull** · `mitre_slut_vill2`

> Men i breven hem till Buenos Aires skriver han mer än han sa i palmlunden, och hans vicepresident läser dem två gånger. Om kriget ger honom en anledning vet du nu att han vill.

**Berättaren** · kvinna · **allvarlig** · `mitre_slut_inget1`

> Samtalet är vänligt och leder ingenstans, som i historien. Mitre rider hem lika bunden av sitt fördrag som han kom.

**Berättaren** · kvinna · **allvarlig** · `mitre_slut_inget2`

> Tio dagar senare stormar de allierade Curupayty.

## Samtalet: Natten i tältet

**Berättaren** · kvinna · **lugn** · `talt_intro1`

> Paso Pucú, september 1867. Engelsmannen Gould har lagt fram sitt förslag: fred, och marskalken reser till Europa. I morgon ska López svara.

**Berättaren** · kvinna · **lugn** · `talt_intro2`

> Han kommer inte att gå. Det vet du redan. Men i natt är han vaken, och han talar med den som frågar rätt. Det du får honom att säga bär du med dig, och du får höra vad han svarar.

**Berättaren** · kvinna · **lugn** · `talt_intro3`

> På bordet brinner ett ljus. När det har brunnit ner är natten slut.

**Berättaren** · kvinna · **lugn** · `talt_oppning_f`

> López sitter i skjortärmarna med uniformsrocken över axlarna. Framför honom ligger Goulds papper, och han har inte rört dem.

**Francisco Solano López (marskalken)** · man · **trött** · `talt_oppning`

> Tú también. Siéntate, entonces.
>
> *Du också Sätt dig då.*

**Berättaren** · kvinna · **lugn** · `talt_oppning_e`

> Utan att se upp.

**Francisco Solano López (marskalken)** · man · **varm** · `talt_far_l`

> Él mandó medir cada vara. A los ingleses se les pagó en plata, el mismo día. No pedimos prestado ni un centavo. Cuando la primera locomotora llegó a Trinidad, él estaba bajo la lluvia sin sombrero.
>
> *Han lät mäta upp varenda vara av den själv Engelsmännen fick betalt i silver, på dagen. Inte ett öre lånade vi. När det första loket kom till Trinidad stod han i regnet utan hatt.*

**Berättaren** · kvinna · **lugn** · `talt_far_l_e`

> Säger López, och något i ansiktet lossnar. Han häller upp ett glas åt dig också.

**Francisco Solano López (marskalken)** · man · **stolt** · `talt_paris_l`

> La guardia del emperador en el Campo de Marte. Sesenta mil hombres moviéndose como uno solo. Y una cosa más: que solo empezaron a contar con nosotros cuando les compré cañones. Yo tenía veintisiete años. Creía que todo se podía traer a casa en cajones.
>
> *Kejsarens garde på Marsfältet Sextiotusen man som rörde sig som en enda. Och en sak till: att de räknade med oss först när jag köpte kanoner av dem. Jag var tjugosju år. Jag trodde att allt gick att köpa hem i lådor.*

**Berättaren** · kvinna · **lugn** · `talt_paris_l_e`

> Han ler nästan.

**Berättaren** · kvinna · **lugn** · `talt_fordraget_l_f`

> Han slår handflatan i bordet så att ljuset hoppar.

**Francisco Solano López (marskalken)** · man · **arg** · `talt_fordraget_l`

> ¡Ahí está, negro sobre blanco, en sus propios periódicos! Misiones para uno, todo al norte del Apa para el otro. ¡Y a eso le llaman liberar al Paraguay de mí!
>
> *Där står det, svart på vitt, i deras egna tidningar! Misiones till den ene, allt norr om Apa till den andre. Och det kallar de att befria Paraguay från mig.*

**Berättaren** · kvinna · **lugn** · `talt_fordraget_l_e`

> Han är varm nu, och han talar länge.

**Berättaren** · kvinna · **lugn** · `talt_vakten_l_f`

> Du väntar dig att han inte ska veta.

**Francisco Solano López (marskalken)** · man · **varm** · `talt_vakten_l`

> José Mongelós. De Villarrica. Su hermano cayó en Tuyutí, y él anda descalzo desde mayo. ¿Crees que no sé quiénes son?
>
> *José Mongelós Från Villarrica. Hans bror stupade vid Tuyutí, och själv har han gått barfota sedan i maj. Tror du att jag inte vet vilka de är?*

**Berättaren** · kvinna · **lugn** · `talt_vakten_l_e`

> Säger López. Han ser på tältduken, åt det håll där vakten står.

**Officeren (spelaren)** · man · **allvarlig** · `talt_arv_d`

> Usted heredó el país de su padre. ¿Quién lo hereda de usted, si cae mañana?
>
> *Ni ärvde landet av er far. Vem ärver det av er, om ni stupar i morgon?*

**Berättaren** · kvinna · **lugn** · `talt_arv_l_f`

> Han är tyst en stund.

**Francisco Solano López (marskalken)** · man · **ledsen** · `talt_arv_l`

> Mi hijo tiene doce años. Así que será quien elija el ejército. Un país necesita una mano, no cien. Eso lo sabía mi padre, y lo sabe cualquier campesino que haya manejado una yunta de bueyes.
>
> *Min son är tolv år Så det blir väl den som armén väljer. Ett land behöver en hand, inte hundra. Det visste min far, och det vet varenda bonde som har kört ett oxspann.*

**Berättaren** · kvinna · **lugn** · `talt_arv_l_e`

> Sedan rätar han på sig.

## Duellen i palatset (argument och motargument)

**Officeren (spelaren)** · man · **allvarlig** · `talt_arv_arg`

> Un país que depende de un solo hombre muere con él.
>
> *Ett land som hänger på en enda man dör med honom.*

**Francisco Solano López (marskalken)** · man · **stolt** · `talt_arv_mot`

> Un país necesita una mano, no cien.
>
> *Ett land behöver en hand, inte hundra.*

## Samtalet: Natten i tältet

**Officeren (spelaren)** · man · **allvarlig** · `talt_fel_d`

> Desde Uruguayana nadie le ha contradicho. ¿Cómo sabe entonces cuándo se equivoca?
>
> *Ingen har sagt emot er sedan Uruguaiana. Hur vet ni då när ni har fel?*

**Francisco Solano López (marskalken)** · man · **misstänksam** · `talt_fel_l`

> Tengo informes. Tengo gente que mira por mí. Y un consejo que discute pierde la batalla mientras discute. Pregúntale a Mitre, él tiene un Congreso.
>
> *Jag har rapporter Jag har folk som ser åt mig. Och ett råd som grälar förlorar slaget medan det grälar. Fråga Mitre, han har en kongress.*

**Berättaren** · kvinna · **lugn** · `talt_fel_l_e`

> Säger López. Han tänker efter, längre än han brukar.

## Duellen i palatset (argument och motargument)

**Officeren (spelaren)** · man · **allvarlig** · `talt_fel_arg`

> Aquel a quien nadie se atreve a contradecir nunca llega a saber cuándo se equivoca.
>
> *Den som ingen vågar säga emot får aldrig veta när han har fel.*

**Francisco Solano López (marskalken)** · man · **spydig** · `talt_fel_mot`

> Un consejo que discute pierde la batalla mientras discute.
>
> *Ett råd som grälar förlorar slaget medan det grälar.*

## Samtalet: Natten i tältet

**Officeren (spelaren)** · man · **lugn** · `talt_kongress_d`

> El Congreso votó la guerra en una tarde. ¿Podía alguien haber votado que no?
>
> *Kongressen röstade för kriget på en eftermiddag. Hade någon kunnat rösta nej?*

**Francisco Solano López (marskalken)** · man · **arg** · `talt_kongress_l`

> Votaron como patriotas. Por unanimidad. El pueblo me dio este poder, yo no lo tomé.
>
> *De röstade som patrioter Enhälligt. Folket gav mig den här makten, jag tog den inte.*

**Berättaren** · kvinna · **lugn** · `talt_kongress_l_e`

> Skarpt. Men han ser inte på dig när han säger det.

## Duellen i palatset (argument och motargument)

**Officeren (spelaren)** · man · **allvarlig** · `talt_kongress_arg`

> Una votación en la que nadie puede decir que no, no es una votación.
>
> *En omröstning där ingen kan säga nej är ingen omröstning.*

**Francisco Solano López (marskalken)** · man · **arg** · `talt_kongress_mot`

> El Congreso me dio el poder por unanimidad.
>
> *Kongressen gav mig makten enhälligt.*

## Samtalet: Natten i tältet

**Officeren (spelaren)** · man · **allvarlig** · `talt_soldater_d`

> Los soldados mueren por usted sin dudar. ¿Lo harían por una ley?
>
> *Soldaterna dör för er utan att tveka. Skulle de göra det för en lag?*

**Francisco Solano López (marskalken)** · man · **stolt** · `talt_soldater_l`

> Mueren por la patria. Y la patria necesita un rostro. Nadie ha marchado jamás contra la metralla por un artículo.
>
> *De dör för fosterlandet Och fosterlandet behöver ett ansikte. Ingen har någonsin gått mot kartescher för en paragraf.*

**Berättaren** · kvinna · **lugn** · `talt_soldater_l_e`

> Säger López. Han säger det som om han hade sagt det förr, till sig själv.

## Duellen i palatset (argument och motargument)

**Officeren (spelaren)** · man · **varm** · `talt_soldater_arg`

> El que pelea por algo propio aguanta más que el que pelea por un amo.
>
> *Den som slåss för något eget håller ut längre än den som slåss för en herre.*

**Francisco Solano López (marskalken)** · man · **stolt** · `talt_soldater_mot`

> La patria necesita un rostro.
>
> *Fosterlandet behöver ett ansikte.*

## Samtalet: Natten i tältet

**Officeren (spelaren)** · man · **lugn** · `talt_tidningen_d`

> El periódico solo escribe lo que usted quiere leer. ¿Qué dicen los que ha prohibido?
>
> *Tidningen skriver bara det ni vill läsa. Vad står det i dem ni har förbjudit?*

**Francisco Solano López (marskalken)** · man · **trött** · `talt_tidningen_l`

> Mentiras. En una guerra, un periódico libre es el mejor espía del enemigo. Mitre lee sus propios periódicos para saber dónde están mis cañones. Aunque es verdad que a veces echo de menos que me contradiga alguien que no tenga miedo.
>
> *Lögner I ett krig är en fri tidning fiendens bästa spion. Mitre läser sina egna tidningar för att få veta var mina kanoner står. Fast det är sant att jag ibland saknar att bli motsagd av någon som inte är rädd.*

**Berättaren** · kvinna · **lugn** · `talt_tidningen_l_e`

> Han tystnar.

## Duellen i palatset (argument och motargument)

**Officeren (spelaren)** · man · **allvarlig** · `talt_tidningen_arg`

> Un gobierno que solo oye su propio eco se pierde.
>
> *En regering som bara hör sitt eget eko går vilse.*

**Francisco Solano López (marskalken)** · man · **misstänksam** · `talt_tidningen_mot`

> En la guerra, una prensa libre es el mejor espía del enemigo.
>
> *I krig är en fri press fiendens bästa spion.*

## Samtalet: Natten i tältet

**Officeren (spelaren)** · man · **allvarlig** · `talt_folket_d`

> Las mujeres aran, y los muchachos están en las filas. ¿Alguien les ha preguntado?
>
> *Kvinnorna plöjer, och pojkarna står i ledet. Har någon frågat dem?*

**Berättaren** · kvinna · **lugn** · `talt_folket_l_f`

> Lågan fladdrar i draget från hans andetag.

**Francisco Solano López (marskalken)** · man · **misstänksam** · `talt_folket_l`

> Ellas entregan sus joyas voluntariamente. Está en el periódico, nombre por nombre. Quieres decir que no tenían elección. Dilo, entonces.
>
> *De skänker sina smycken frivilligt Det står i tidningen, namn för namn. Du menar att de inte hade något val. Säg det då.*

**Berättaren** · kvinna · **lugn** · `talt_folket_l_e`

> Han ser länge på dig.

## Duellen i palatset (argument och motargument)

**Officeren (spelaren)** · man · **ledsen** · `talt_folket_arg`

> A quienes cargan con la guerra nunca les han preguntado.
>
> *De som bär kriget har aldrig fått frågan.*

**Francisco Solano López (marskalken)** · man · **likgiltig** · `talt_folket_mot`

> Las mujeres entregan sus joyas voluntariamente.
>
> *Kvinnorna skänker sina smycken frivilligt.*

## Samtalet: Natten i tältet

**Officeren (spelaren)** · man · **allvarlig** · `talt_freden_d`

> Gould quiere que usted se vaya. Si el país no se sostiene sin usted, ¿de quién es la culpa?
>
> *Gould vill att ni reser. Om landet inte klarar sig utan er, vems fel är då det?*

**Berättaren** · kvinna · **lugn** · `talt_freden_l_f`

> Han reser sig, och skuggan fyller hela tältväggen.

**Francisco Solano López (marskalken)** · man · **arg** · `talt_freden_l`

> ¡Sin mí se reparten el país en una semana! ¡Tú mismo has leído el tratado! El año pasado habría podido irme como vencedor. Ahora me iría como un hombre al que han echado. Eso no lo hago.
>
> *Utan mig delar de landet mellan sig på en vecka. Du har själv läst fördraget! Förra året kunde jag ha gått som segrare. Nu skulle jag gå som en man de har kört bort. Det gör jag inte.*

**Berättaren** · kvinna · **lugn** · `talt_freden_l_e`

> Sedan sätter han sig, långsamt.

## Duellen i palatset (argument och motargument)

**Officeren (spelaren)** · man · **allvarlig** · `talt_freden_arg`

> Si el país no se sostiene sin él, es que lo ha construido mal.
>
> *Om landet inte klarar sig utan honom har han byggt det fel.*

**Francisco Solano López (marskalken)** · man · **arg** · `talt_freden_mot`

> Sin mí se reparten el país en una semana.
>
> *Utan mig delar de landet mellan sig på en vecka.*

## Samtalet: Natten i tältet

**Officeren (spelaren)** · man · **allvarlig** · `talt_efterat_d`

> Cuando esto termine: ¿qué le va a impedir lo mismo al próximo hombre con un ejército?
>
> *När det här är över: vad ska hindra nästa man med en armé?*

**Francisco Solano López (marskalken)** · man · **trött** · `talt_efterat_l`

> Nada. Las leyes son papel. Lo que vale son las bayonetas, eso lo aprendí de los de allá. Si sabes de algo que aguante más que las bayonetas, puedes decírmelo. No esta noche.
>
> *Ingenting Lagar är papper. Det är bajonetter som gäller, det har jag lärt mig av dem där borta. Om du vet något som håller bättre än bajonetter får du gärna säga det till mig. Inte i natt.*

**Berättaren** · kvinna · **lugn** · `talt_efterat_l_e`

> Säger López. Han nickar mot de allierades linjer. Sedan, lägre:

## Duellen i palatset (argument och motargument)

**Officeren (spelaren)** · man · **hoppfull** · `talt_efterat_arg`

> Solo una ley que obliga también al más fuerte protege al país del próximo hombre fuerte.
>
> *Bara en lag som gäller också den starkaste skyddar landet mot nästa starke man.*

**Francisco Solano López (marskalken)** · man · **likgiltig** · `talt_efterat_mot`

> Las leyes son papel. Lo que vale son las bayonetas.
>
> *Lagar är papper. Det är bajonetter som gäller.*

## Samtalet: Natten i tältet

**Francisco Solano López (marskalken)** · man · **irriterad** · `talt_utblast`

> Basta. Buenas noches.
>
> *Det räcker God natt.*

**Berättaren** · kvinna · **lugn** · `talt_utblast_e`

> Säger López. Han fuktar två fingrar och släcker ljuset. I mörkret hör du honom vända sig bort.

**Berättaren** · kvinna · **lugn** · `talt_nerbrunnet_f`

> Ljuset har brunnit ner till mässingen. López gnuggar sig i ögonen.

**Francisco Solano López (marskalken)** · man · **trött** · `talt_nerbrunnet`

> Pronto amanece. Tengo una carta que escribirle a un inglés.
>
> *Det ljusnar snart Jag har ett brev att skriva till en engelsman.*

**Berättaren** · kvinna · **allvarlig** · `talt_varning`

> López svarar inte. Han ser på ljuset i stället, och lågan fladdrar. En fråga till av det slaget i natt, och han blåser ut det.

## Samtalet: Fred med Argentina

**Bartolomé Mitre (Argentinas president)** · man · **glad** · `bud_ja`

> Esto puedo llevárselo al Congreso.
>
> *Det här kan jag ta med mig till kongressen.*

**Bartolomé Mitre (Argentinas president)** · man · **irriterad** · `bud_tomt`

> ¿Ha venido hasta aquí para no darme nada?
>
> *Ni har kommit hit för att ge mig ingenting?*

**Bartolomé Mitre (Argentinas president)** · man · **hotfull** · `bud_langt`

> Esto ni siquiera puedo leérselo al Congreso.
>
> *Det här kan jag inte ens läsa upp för kongressen.*

**Bartolomé Mitre (Argentinas president)** · man · **spydig** · `bud_borjan`

> Es un comienzo. Pero con esto el Congreso se reiría de mí.
>
> *Det är en början. Men med det här skulle kongressen skratta åt mig.*

**Bartolomé Mitre (Argentinas president)** · man · **allvarlig** · `bud_nara`

> No falta mucho. Pero falta.
>
> *Det fattas inte mycket. Men det fattas.*

**Bartolomé Mitre (Argentinas president)** · man · **allvarlig** · `bud_skriv`

> Escriba. ¿Cuánto puede costar la paz?
>
> *Skriv. Vad får freden kosta?*

**Bartolomé Mitre (Argentinas president)** · man · **varm** · `fred_ja`

> Por la República Argentina.
>
> *För Argentinska republiken.*

**Bartolomé Mitre (Argentinas president)** · man · **ledsen** · `fred_nej`

> Lo he intentado. Quiero que lo sepa, digan lo que digan después los periódicos.
>
> *Jag har försökt. Det ska ni veta, vad som än står i tidningarna sedan.*

## Samtalet: Natten i tältet

**Francisco Solano López (marskalken)** · man · **likgiltig** · `talt_fortsatt`

> Sigue.
>
> *Fortsätt.*

**Berättaren** · kvinna · **lugn** · `fred_b1`

> Ljuset har brunnit ner till mässingen. López tar ett nytt ur lådan och tänder det på stumpen av det gamla.

## Samtalet: Fred med Argentina

**Berättaren** · kvinna · **lugn** · `fred_b2`

> Mitre läser pappret två gånger. Sedan doppar han pennan.

**Berättaren** · kvinna · **lugn** · `fred_b3`

> Marskalken sitter kvar. Det har kostat land och flod, all sparad välvilja och ett samtal utan ett enda felsteg.

**Berättaren** · kvinna · **lugn** · `fred_b4`

> Brasilien står ensamt vid floden, utan argentinskt bröd och argentinska hamnar.

**Berättaren** · kvinna · **lugn** · `fred_b5`

> Mitre reser sig och knäpper rocken.

**Berättaren** · kvinna · **ledsen** · `fred_b6`

> Kriget går vidare. Men Argentina för det med halva hjärtat efter det här.

## Koleran

**Berättaren** · kvinna · **allvarlig** · `inl_kolera_1`

> Våren 1867. Koleran har kommit till lägret vid Paso Pucú, och ingen vet varför folk dör. Överläkaren säger att det är dålig luft från esteron.

**Berättaren** · kvinna · **allvarlig** · `inl_kolera_2`

> Capitana Gómez tror inte på luften. Hon för bok över vilka som insjuknar, och hon behöver din hjälp att se mönstret.

**Berättaren** · kvinna · **allvarlig** · `inl_kolera_3`

> Betyget är hur många som vaknar när det är över. Varje dag du väntar kostar liv.

**Berättaren** · kvinna · **lugn** · `slutkort_kolera_1`

> I verkligheten kom koleran till båda sidors läger våren 1867. Att den sprids med vattnet hade John Snow visat i London 1854, men få läkare trodde honom ännu.

## Passagen

**Berättaren** · kvinna · **allvarlig** · `inl_passagen_1`

> Natten till den 19 februari 1868. Sex brasilianska pansarfartyg går uppför floden, två och två: ett pansarskepp med en monitor surrad bakom sig. Du har befälet över strandbatterierna.

**Berättaren** · kvinna · **allvarlig** · `inl_passagen_2`

> Kulorna studsar mot pansaret. Sikta på det som inte är pansar, och håll dem kvar framför kedjan tills det ljusnar.

**Berättaren** · kvinna · **lugn** · `slutkort_passagen_1`

> I verkligheten gick alla sex förbi den natten. Kulorna studsade, och kedjan låg så djupt att kölarna gled över den. En av monitorerna, Alagoas, fick trossen avskjuten och drev bort, men ångade förbi ensam i gryningen.

## Kanoterna

**Berättaren** · kvinna · **allvarlig** · `inl_kanoter_1`

> Natten till den 2 mars 1868. De brasilianska pansarskeppen ligger för ankar i floden. Mot dem glider kanoter nerför strömmen, två och två med ett rep emellan, täckta av grenar och vattenväxter.

**Berättaren** · kvinna · **allvarlig** · `inl_kanoter_2`

> Vid paddlarna sitter payaguá, flodens gamla kanotfolk. De som ska äntra är kapten Genes soldater. Folken har varit fiender i tvåhundra år, och i natt sitter de i samma båt.

**Berättaren** · kvinna · **lugn** · `slutkort_kanoter_1`

> Det blev inte ert skepp. Men det skjuter aldrig mer, och hela floden är vaken.

**Berättaren** · kvinna · **lugn** · `slutkort_kanoter_2`

> De sämst beväpnade männen i hela kriget, i urholkade trädstammar, har tagit det modernaste som flyter på floden. De gjorde det med floden själv.

**Berättaren** · kvinna · **lugn** · `slutkort_kanoter_3`

> Ankaret gick, men ingen paddlade skeppet mot land. Det drev rakt nedströms och satte sig på en sandbank mitt i floden, under de andras kanoner.

**Berättaren** · kvinna · **lugn** · `slutkort_kanoter_4`

> Så gick det också i verkligheten.

**Berättaren** · kvinna · **lugn** · `slutkort_kanoter_5`

> I verkligheten kom männen upp på däcken på Lima Barros och Cabral den natten. Besättningarna stängde luckorna, och två andra pansarskepp sköt rent däck. Kanotfolket payaguá hade då behärskat floden i över tvåhundra år.

## Befästningen

**Berättaren** · kvinna · **allvarlig** · `inl_festen_1`

> 24 juli 1868, marskalkens födelsedag. Humaitá har svultit i månader. I natt ska fästningen utrymmas över floden, kanot för kanot, och belägrarna får inte märka något.

**Berättaren** · kvinna · **allvarlig** · `inl_festen_2`

> Därför ska det låta som en fest. Eldar ska brinna, musiken ska spela och en kanon ska smälla då och då, fast vallarna blir tommare för varje kanot som lägger ut.

**Berättaren** · kvinna · **lugn** · `slutkort_festen_1`

> Det slutar stilla. På Isla Poí, en remsa torr mark i träsket, ligger de sista under kanonbåtarnas eld, utan mat och utan krut. En brasiliansk fältpräst vadar ut till dem med ett kors i handen och ber dem ge sig. De får bröd, och ingen rör dem.

**Berättaren** · kvinna · **lugn** · `slutkort_festen_2`

> I verkligheten var de sista över floden den 24 juli utan att belägrarna hade märkt något. Den 5 augusti gav sig överste Martínez vid Laguna Verá med drygt 1 300 man, kvinnor och barn. Marskalken kallade det förräderi, och det var överstens hustru som fick betala för det.

## Kanoterna

**Kapten Genes (kanoterna)** · man · **spydig** · `kanot_1`

> Mis hombres saben morir callados. ¿Los suyos saben remar callados?
>
> *Mina män kan dö tyst. Kan dina paddla tyst?*

**Cuatí (kanotledaren)** · man · **lugn** · `kanot_2`

> Hace doscientos años que pasamos remando en silencio al lado de su gente.
>
> *Vi har paddlat tyst förbi ert folk i tvåhundra år.*

**Cuatí (kanotledaren)** · man · **lågmäld** · `kanot_3`

> No remen cuando la luz los mira. Ahí son una isla.
>
> *Paddla inte när ljuset ser dig. Då är du en ö.*

**Cuatí (kanotledaren)** · man · **angelägen** · `kanot_4`

> Ahora. La cuerda agarra, y el río nos acuesta contra los costados.
>
> *Nu. Repet tar, och floden lägger oss längs sidorna.*

**Cuatí (kanotledaren)** · man · **angelägen** · `kanot_5`

> Solo agarró una canoa. Sujétense.
>
> *Bara ena kanoten tog. Håll i er.*

**Kapten Genes (kanoterna)** · man · **allvarlig** · `kanot_6`

> Primero las escotillas. El hierro no se rompe, pero se puede acuñar.
>
> *Luckorna först. Järn går inte att slå in, men det går att kila.*

**Cuatí (kanotledaren)** · man · **varm** · `kanot_7`

> Se soltó la cadena. Ahora la lleva el río.
>
> *Kättingen går. Nu bär floden henne.*

**Berättaren** · kvinna · **angelägen** · `kanot_b1`

> Larm! En lykta står stilla på er, och någon ropar på portugisiska.

**Berättaren** · kvinna · **angelägen** · `kanot_b2`

> Kanoten slår i ett dött träd. Det dånar över vattnet, och paret bakom er fastnar.

**Berättaren** · kvinna · **angelägen** · `kanot_b3`

> Repet tar inte. Strömmen bär er förbi skrovet och ut i mörkret.

**Berättaren** · kvinna · **angelägen** · `kanot_b4`

> En lykta höjs, och någon ropar. De har sett kanoterna.

**Berättaren** · kvinna · **angelägen** · `kanot_b5`

> En annan vakt såg honom falla.

**Berättaren** · kvinna · **angelägen** · `kanot_b6`

> Han hinner ropa till innan han faller.

**Berättaren** · kvinna · **angelägen** · `kanot_b7`

> Han faller över relingen. Det plaskar.

**Berättaren** · kvinna · **angelägen** · `kanot_b8`

> En vakt övermannad.

**Berättaren** · kvinna · **angelägen** · `kanot_b9`

> En av de dina faller.

**Berättaren** · kvinna · **angelägen** · `kanot_b10`

> En lucka slås upp! Besättningen kommer upp på däck.

**Berättaren** · kvinna · **angelägen** · `kanot_b11`

> Signalskott inifrån skrovet! Långt uppströms tänds lyktor.

**Berättaren** · kvinna · **angelägen** · `kanot_b12`

> Signalskott inifrån skrovet! De andra pansarskeppen lättar ankar.

**Berättaren** · kvinna · **angelägen** · `kanot_b13`

> Kartescher sveper över däcket!

**Berättaren** · kvinna · **varm** · `kanot_b14`

> Kölen tar i sanden vid den egna stranden.

## Befästningen

**Berättaren** · kvinna · **lugn** · `fest_b1`

> En lunta har brunnit ner. Kanonen går av, fast ingen står vid den.

**Berättaren** · kvinna · **lugn** · `fest_b2`

> Kikaren stannar vid en eld som har slocknat.

**Berättaren** · kvinna · **lugn** · `fest_b3`

> Kikaren sveper över en tom bit av vallen.

**Berättaren** · kvinna · **lugn** · `fest_b4`

> Kikaren dröjer vid en vaktpost som inte har rört sig på länge.

**Berättaren** · kvinna · **angelägen** · `fest_b5`

> En patrull smyger mot vallgraven. Låt en kanon smälla!

**Berättaren** · kvinna · **lugn** · `fest_b6`

> Patrullen kastar sig ner och kryper tillbaka.

**Berättaren** · kvinna · **lugn** · `fest_b7`

> Patrullen kom ända fram till vallgraven, och ingen sköt.

**Berättaren** · kvinna · **lugn** · `fest_b8`

> Vinden vänder och tar i. Eldarna brinner fortare.

**Berättaren** · kvinna · **lugn** · `fest_b9`

> Fästningen är tom. Eldarna brinner, och halmgubbarna håller vakt.

**Berättaren** · kvinna · **lugn** · `fest_b10`

> Det ljusnar. Från tornet ser de rakt in över de tomma vallarna.

**Berättaren** · kvinna · **lugn** · `fest_b11`

> Bluffen spricker. Belägrarna går över vallen, och ingen skjuter.

## Koleran: soldaterna

**Menig soldat (kolerakompanierna)** · man · **likgiltig** · `kolera_1`

> La comida alcanza, pero es la misma todos los días: maíz y charque.
>
> *Maten räcker, men den är densamma varje dag: majs och torkat kött.*

**Menig soldat (kolerakompanierna)** · man · **lugn** · `kolera_2`

> Hemos vuelto a cavar las zanjas alrededor de las carpas, así que aquí no se junta agua.
>
> *Vi har grävt om dikena runt tälten, så här står inget vatten.*

**Menig soldat (kolerakompanierna)** · man · **ledsen** · `kolera_3`

> La mitad de la compañía son muchachos de Villarrica. Nunca habían salido de su casa.
>
> *Halva kompaniet är pojkar från Villarrica. De har aldrig varit hemifrån förr.*

**Menig soldat (kolerakompanierna)** · man · **irriterad** · `kolera_4`

> El sargento ya no nos deja ir descalzos a la letrina.
>
> *Sergeanten låter oss inte gå barfota till latrinen längre.*

**Menig soldat (kolerakompanierna)** · man · **glad** · `kolera_5`

> Por las noches cantamos. Mantiene el ánimo, dice el cabo.
>
> *Vi sjunger på kvällarna. Det håller modet uppe, säger korpralen.*

**Menig soldat (kolerakompanierna)** · man · **likgiltig** · `kolera_6`

> Los caballos beben antes que nosotros por las mañanas. Siempre ha sido así.
>
> *Hästarna dricker före oss om morgnarna. Det har de alltid gjort.*

**Menig soldat (kolerakompanierna)** · man · **uttråkad** · `kolera_7`

> No nos han dado paja nueva desde marzo.
>
> *Vi har inte fått nytt halm sedan i mars.*

**Menig soldat (kolerakompanierna)** · man · **lugn** · `kolera_8`

> El cura estuvo ayer y rezó sobre las carpas.
>
> *Prästen var här i går och läste över tälten.*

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
