# Fälttåget 1864–1870: allt tal i spelet

Det här manuset samlar varje replik och all berättarröst i fälttåget, utom närstriden (Elite Melee), som redan har egna röster i `ljud/roster/`. Filen skapas av `node tts/exportera.js` och ska inte redigeras för hand. Ändra i stället texten i källan som står vid varje replik och kör skriptet igen.

Allt tal är på spanska, också berättaren, och spelet visar den svenska texten på skärmen. Undantagen är två repliker på portugisiska på sjukhuset och shamanen Tamói, som talar guaraní med svensk och spansk text. De spanska översättningarna av det som förut lästes på svenska ligger i `tts/spanska/`.

På varje replik står **vem**, **kön** och **känsla**, till exempel `Capitana Gómez · kvinna · ledsen`. Texten efter `>` är det som ska läsas upp. Kursiv text under är översättning och ska inte läsas upp.

## Till den som gör rösterna (Gemini eller OpenAI)

- En ljudfil per replik, döpt efter replikens id: `<id>.mp3` (till exempel `mitre_l2.mp3`). Spelet hittar filerna på namnet.
- Samma roll ska ha samma röst i hela spelet. Språket framgår av replikens stilanvisning.
- Gemini: röstnamnen står i tabellen. OpenAI: välj en röst med rätt kön och ålder till varje roll och håll fast vid den. Skicka stilanvisningen (fältet `stil` i `manus.json`) som instruktion, inte som text att läsa upp.
- Obs: OpenAI stänger de gamla tal-modellerna (`gpt-4o-mini-tts`, `tts-1`) den 6 januari 2027. Deras dokumentation hänvisar till `gpt-realtime-2.1-mini` i Realtime API.
- Filen `manus.json` har samma innehåll som maskinläsbar lista.

**Omfång:** 545 repliker, 54 310 tecken, ungefär 65 minuter tal. Repliker märkta *utkast* hör till delar som inte är färdiga än (som sluten).

## Röster

| Roll | Kön | Röst i Gemini | Hur rösten ska låta | Repliker |
|---|---|---|---|---|
| Berättaren | kvinna | Gacrux | in Swedish, as a calm, warm and serious documentary storyteller, unhurried | 275 |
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

> En Asunción hay una estación de ferrocarril. Es hermosa, y está en silencio. Adentro siguen los vagones, lustrados y listos, como si alguien estuviera a punto de subir.
>
> *I Asunción finns en järnvägsstation. Den är vacker, och den är tyst. Där inne står vagnarna kvar, putsade och klara, som om någon strax skulle kliva på.*

**Berättaren** · kvinna · **lugn** · `intro_02`

> Pero afuera los rieles se acaban. Uno puede quedarse ahí un buen rato, preguntándose. ¿Adónde llevaban? ¿Y quién se llevó el resto?
>
> *Men utanför tar spåren slut. Man kan stå där en bra stund och undra. Vart ledde de? Och vem tog resten?*

**Berättaren** · kvinna · **lugn** · `intro_03`

> Para entenderlo hay que ir muy atrás, a un aula junto a los grandes ríos. Allí había dos que siempre habían mandado. Eran los más grandes, se sentaban junto a la ventana que daba al mar, y no se soportaban.
>
> *För att förstå det får man gå långt tillbaka, till en klass vid de stora floderna. Där fanns två som alltid hade bestämt. De var störst, de satt vid fönstret mot havet, och de tålde inte varandra.*

**Berättaren** · kvinna · **lugn** · `intro_04`

> Al fondo, donde el río se angosta, se sentaba un tercero. Había heredado el lugar de su padre, y el padre no había peleado por la ventana. Había construido. Un ferrocarril. Un hilo para mandar mensajes. Una fundición donde el hierro ardía al rojo. Un astillero para vapores propios.
>
> *Längst in, där floden smalnar, satt en tredje. Han hade ärvt platsen efter sin far, och fadern hade inte bråkat om fönstret. Han hade byggt. En järnväg. En tråd att skicka bud längs. En smedja där järnet glödde. Ett varv för egna ångare.*

**Berättaren** · kvinna · **varm** · `intro_05`

> Pidió ingenieros prestados a Inglaterra, pero nunca dinero. No era un aula libre, porque el padre lo decidía todo. Pero lo que allí se levantaba lo había construido el pueblo con sus manos, y estaba pagado.
>
> *Han lånade ingenjörer från England, men aldrig pengar. Det var ingen fri klass, för fadern bestämde allt. Men det som stod där hade folket byggt själva, och det var betalt.*

**Berättaren** · kvinna · **allvarlig** · `intro_06`

> Entonces murió el padre, y el hijo heredó la tiza. Estaba orgulloso de todo lo que allí había, y tenía derecho a estarlo. Pero quería más que eso. Quería que los grandes contaran con él.
>
> *Så dog fadern, och sonen ärvde kritan. Han var stolt över allt som stod där, och det hade han rätt att vara. Men han ville mer än så. Han ville att de stora skulle räkna med honom.*

**Berättaren** · kvinna · **lugn** · `intro_07`

> Un día, uno de los grandes se lanzó sobre el más chico del aula. Entonces el muchacho del fondo se levantó y golpeó, primero hacia un lado y después hacia el otro. Los dos de la ventana jamás se unirían, pensó. Si se habían odiado todos esos años.
>
> *En dag gav sig den ene av de stora på den minsta i klassen. Då reste sig pojken längst in och slog till, först åt det ena hållet och sedan åt det andra. De två vid fönstret skulle aldrig hålla ihop, tänkte han. De hade ju hatat varandra i alla år.*

**Berättaren** · kvinna · **allvarlig** · `intro_08`

> Pero hay un pegamento más fuerte que la amistad. Es el miedo al que se vuelve demasiado fuerte. Los dos se unieron, y al más chico le tocó seguirlos.
>
> *Men det finns ett lim som är starkare än vänskap. Det är rädslan för den som blir för stark. De två gick ihop, och den minsta fick följa med.*

**Berättaren** · kvinna · **sorgsen och långsam** · `intro_09`

> Después vino el borrador. Se llevó la fundición. Se llevó el astillero. Se llevó un gran pedazo del suelo que él pisaba. Y se llevó gente, tanta que nadie ha podido contarla del todo.
>
> *Sedan kom svampen. Den tog smedjan. Den tog varvet. Den tog en stor bit av golvet han stod på. Och den tog människor, så många att ingen riktigt har kunnat räkna dem.*

**Berättaren** · kvinna · **ledsen** · `intro_10`

> El ferrocarril quedó, pero se vendió para pagar la guerra. Los trenes anduvieron muchos años más, cada vez más despacio, hasta que se detuvieron para siempre.
>
> *Järnvägen blev kvar, men den såldes för att betala kriget. Tågen gick i många år till, långsammare och långsammare, tills de stannade för gott.*

**Berättaren** · kvinna · **allvarlig** · `intro_11`

> Esta no es una historia de héroes y villanos. Es una historia sobre lo que un país alcanzó a construir, y lo que cuesta cuando nadie da un paso atrás.
>
> *Det här är ingen berättelse om hjältar och skurkar. Det är en berättelse om vad ett land hann bygga, och vad det kostar när ingen backar.*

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

> Izaron la bandera blanca una mañana gris. Los cañones callaron uno tras otro, como si tuvieran vergüenza. Habías hecho lo que todos decían que era imposible. Devolviste el golpe, y golpeaste más fuerte de lo que ellos te habían golpeado jamás. Y funcionó. Eso es lo más difícil de decir. Funcionó. En los pueblos a lo largo del río las casas siguen en pie, pero adentro hay silencio. El muchacho del fondo del aula está ahora sentado en el trono que quería. Ya nadie lo molesta. Tampoco se sienta nadie a su lado. ¿Fue esto lo mejor que podía pasar? Eres tú quien sabe cuántos no volvieron a casa.
>
> *De hissade den vita flaggan en grå morgon. Kanonerna tystnade en efter en, som om de skämdes. Du hade gjort det som alla sa var omöjligt. Du slog tillbaka, och du slog hårdare än de någonsin hade slagit dig. Och det fungerade. Det är det svåraste att säga. Det fungerade. I byarna längs floden står husen kvar, men det är tyst i dem. Pojken längst in i klassrummet sitter nu på tronen han ville ha. Ingen mobbar honom längre. Ingen sitter bredvid honom heller. Var det här det bästa som kunde hända? Det är du som vet hur många som inte kom hem.*

## Slutet: den diplomatiska segern

**Berättaren** · kvinna · **stolt** *(utkast)* · `slut_diplomati`

> Empezó con una carta que llegó tarde a Lima. Terminó con todo un continente escuchando. Somos pequeños, dijiste, pero somos muchos. Primero se rieron. Después dejaron de reírse. Aquella mañana el ejército paraguayo estaba solo en la llanura frente a otro mucho mayor. Y entonces, sobre la loma: las banderas de Bolivia. Las del Perú. Las de Chile. Las del Ecuador. Nadie disparó un solo tiro. Un general brasileño bajó despacio su espada, como un hombre que de pronto comprende que la sala está llena. El muchacho del fondo del aula no se había vuelto más fuerte. Había dejado de estar solo. Y los dos de la ventana se sentaron.
>
> *Det började med ett brev som kom för sent till Lima. Det slutade med att en hel kontinent lyssnade. Vi är små, sa du, men vi är många. Först skrattade de. Sedan slutade de skratta. Den morgonen stod den paraguayanska armén ensam på slätten mot en mycket större. Och så, över kullen: Bolivias fanor. Perus. Chiles. Ecuadors. Ingen avlossade ett skott. En brasiliansk general sänkte långsamt sin värja, som en man som plötsligt förstår att rummet är fullt. Pojken längst in i klassrummet hade inte blivit starkare. Han hade slutat vara ensam. Och de två vid fönstret satte sig ner.*

## Slutet: demokratin

**Berättaren** · kvinna · **stolt** *(utkast)* · `slut_demokrati`

> La batalla más difícil no se libró en ningún río. Se libró en un palacio, con palabras, contra un hombre que creía que el país era él mismo. No lo venciste a él. Venciste a los que estaban a su alrededor. El guardia que bajó el fusil. El oficial que dejó su espada. El sirviente que abrió la ventana. Quien se atreve a cambiarse por dentro hace algo más valiente que quien derrota a un enemigo. Derrota a sus propios demonios. El pueblo votó por la paz, y la guerra terminó, no porque alguien la ganara, sino porque ya nadie quería hacerla. En el aula pusieron los bancos en ronda.
>
> *Det svåraste slaget utkämpades inte på någon flod. Det utkämpades i ett palats, med ord, mot en man som trodde att landet var han själv. Du vann inte över honom. Du vann över dem som stod runt honom. Vakten som sänkte geväret. Officeren som lade ner sin värja. Tjänaren som öppnade fönstret. Den som vågar förändra sig själv inifrån gör något modigare än den som besegrar en fiende. Han besegrar sina egna demoner. Folket röstade för fred, och kriget tog slut, inte för att någon vann det, utan för att ingen längre ville föra det. I klassrummet ställdes bänkarna i en ring.*

## Slutet: som det verkligen gick

**Berättaren** · kvinna · **allvarlig** *(utkast)* · `slut_historia`

> Duró cinco años. Terminó en Cerro Corá, en el norte, el primero de marzo de mil ochocientos setenta. El Paraguay perdió gran parte de su pueblo. Cuánta, los historiadores todavía lo discuten, pero nadie discute que fueron demasiados. Los países se reconstruyen, pero llevó generaciones. El muchacho del fondo del aula se volvió un relato. Algunos lo cuentan como una epopeya, otros como una advertencia. Quizá sea las dos cosas. Así fue como ocurrió de verdad. Has visto que pudo haber sido distinto.
>
> *Det tog fem år. Det slutade vid Cerro Corá i norr, den första mars artonhundrasjuttio. Paraguay förlorade en stor del av sitt folk. Hur stor del grälar historikerna fortfarande om, men ingen grälar om att det var för många. Länder byggs upp igen, men det tog generationer. Pojken längst in i klassrummet blev en berättelse. Vissa berättar den som en hjältesaga, andra som en varning. Kanske är den båda. Det här var hur det faktiskt gick. Du har sett att det kunde ha gått annorlunda.*

## Slutet: ett mildare slut

**Berättaren** · kvinna · **hoppfull** *(utkast)* · `slut_mildare`

> La guerra terminó en agosto de mil ochocientos sesenta y nueve. El Paraguay la perdió. Pero cuando cayó Piribebuy, el ejército no siguió hacia las sierras. A López lo llevaron río abajo, engrillado, en un vapor brasileño, frente a la orilla donde una vez hizo traer al Marquês de Olinda. El dieciséis de agosto no pasó nada en el campo de Acosta Ñu. El pasto quedó intacto. Es el único monumento que tiene este final: un día en que no pasó nada. El país estaba vencido, pobre y ocupado, y llevaría generaciones levantarlo otra vez. Pero quedaban más manos para levantarlo.
>
> *Kriget tog slut i augusti 1869. Paraguay förlorade det. Men när Piribebuy hade fallit gick armén inte vidare upp i bergen. López fördes nedför floden i bojor på en brasiliansk ångare, förbi stranden där han en gång lät Marquês de Olinda föras in. Den 16 augusti hände ingenting på slätten vid Acosta Ñu. Gräset stod orört. Det är det enda monument det här slutet har: en dag då ingenting hände. Landet var slaget, fattigt och ockuperat, och det skulle ta generationer att bygga upp det igen. Men det fanns fler kvar som kunde bygga.*

## Slutet: sjukhuset i Piribebuy

**Berättaren** · kvinna · **varm** *(utkast)* · `slut_sjukhus`

> En Piribebuy el hospital estaba vacío cuando cayó la ciudad. Los que habían estado allí ya habían cruzado la loma, cargados por un camino de atrás bajo la lluvia. No cambió el rumbo de la guerra. Lo cambió todo para los que fueron cargados.
>
> *I Piribebuy stod sjukhuset tomt när staden föll. De som hade legat där var redan över åsen, burna längs en bakväg i regnet. Det ändrade inte krigets gång. Det ändrade allt för dem som bars.*

## Slutet: exilen

**Berättaren** · kvinna · **allvarlig** *(utkast)* · `slut_exil`

> En Cerro Corá los restos del ejército rompieron el cerco y desaparecieron hacia el norte por los montes, rumbo a Bolivia. No cambió nada, y lo cambió todo. El Paraguay estaba vencido y ocupado, igual que en la historia. Pero en algún lugar más allá del Chaco había una bandera, un gobierno en el exilio y unos cientos de hombres que nunca se habían rendido. En el aula hay un banco vacío. Nadie sabe si va a volver, y nadie sabe si quieren que vuelva.
>
> *Vid Cerro Corá bröt resterna av armén igenom och försvann norrut genom skogarna, mot Bolivia. Det ändrade ingenting och allt. Paraguay var slaget och ockuperat, precis som i historien. Men någonstans bortom Chaco fanns en fana, en regering i exil och några hundra man som aldrig hade kapitulerat. I klassrummet står en bänk tom. Ingen vet om han kommer tillbaka, och ingen vet om de vill det.*

## Slutet: freden med Argentina 1866

**Berättaren** · kvinna · **allvarlig** *(utkast)* · `slut_fred_1866`

> No terminó en ningún campo de batalla. Terminó en un palmar bajo la lluvia, con dos hombres cansados y un papel. La Argentina se fue a casa. El Brasil se quedó junto al río un invierno más, sin pan argentino ni puertos argentinos, y después se fue también el ejército del emperador. Nadie en Buenos Aires lo llamó victoria, y nadie en Asunción lo llamó derrota. Los dos de la ventana habían dejado de ser dos. No hizo falta más que eso.
>
> *Det slutade inte på något slagfält. Det slutade i en palmlund i regnet, med två trötta män och ett papper. Argentina gick hem. Brasilien stod kvar vid floden en vinter till, utan argentinskt bröd och argentinska hamnar, och sedan gick också kejsarens armé. Ingen i Buenos Aires kallade det en seger, och ingen i Asunción kallade det ett nederlag. De två vid fönstret hade slutat vara två. Mer än så behövdes inte.*

## Slutet: freden 1866, López avgår

**Berättaren** · kvinna · **ledsen** *(utkast)* · `slut_fred_lopez`

> La paz costó un hombre. Francisco Solano López entregó el mando al vicepresidente y se embarcó en un vapor hacia Europa. Nunca vio terminado el palacio que le construían. Pero se fue como el vencedor de Curupayty, y los que estaban en el muelle vivían.
>
> *Freden kostade en man. Francisco Solano López lämnade över till vicepresidenten och gick ombord på en ångare till Europa. Han såg aldrig palatset som byggdes åt honom färdigt. Men han gick som segraren från Curupayty, och de som stod på kajen levde.*

## Slutet: freden 1866, priset

**Berättaren** · kvinna · **allvarlig** *(utkast)* · `slut_fred_land`

> La paz tuvo un precio, y estaba escrito en el papel del palmar. El mapa del aula se dibujó de nuevo. El mariscal siguió en su puesto. El pueblo no olvidó lo que costó, pero vivió para recordarlo.
>
> *Freden hade ett pris, och det stod på pappret i palmlunden. Kartan i klassrummet ritades om. Marskalken satt kvar. Folket glömde inte vad det kostade, men de levde för att minnas det.*

## Slutet: stationen

**Berättaren** · kvinna · **lugn** · `slut_station_svard`

> Los rieles siguen ahí, frente a la estación de Asunción, y el tren sale a horario. Sobra lugar en los vagones.
>
> *Spåren ligger kvar utanför stationen i Asunción, och tåget går i tid. Det är gott om plats i vagnarna.*

**Berättaren** · kvinna · **ledsen** · `slut_station_bordet`

> Frente a la estación de Asunción los rieles se bifurcan. En los carteles hay nombres de ciudades de otros países.
>
> *Utanför stationen i Asunción delar sig spåren. På skyltarna står namn på städer i andra länder.*

**Berättaren** · kvinna · **lugn** · `slut_station_folket`

> En el andén de Asunción la gente se apretuja con canastos y gallinas. El tren viene atrasado, y ninguno de ellos hace la venia.
>
> *På perrongen i Asunción trängs folk med korgar och höns. Tåget är försenat, och ingen av dem gör honnör.*

**Berättaren** · kvinna · **varm** · `slut_station_mildare`

> Frente a la estación de Asunción los rieles están rotos. Pero alguien ha puesto un durmiente nuevo.
>
> *Utanför stationen i Asunción är spåren trasiga. Men någon har lagt dit en ny sliper.*

**Berättaren** · kvinna · **hoppfull** · `slut_station_flickan`

> En el andén hay una niña con dos trenzas. Espera un tren que todavía no sale.
>
> *På perrongen står en flicka med två flätor. Hon väntar på ett tåg som inte går än.*

**Berättaren** · kvinna · **sorgsen och långsam** · `slut_station_historia`

> Los vagones siguen en la estación de Asunción. Afuera no hay rieles. Ahora sabes por qué.
>
> *Vagnarna står kvar på stationen i Asunción. Utanför finns inga spår. Nu vet du varför.*

## Slutet: det dolda slutet

**Berättaren** · kvinna · **varm** *(utkast)* · `slut_dolt`

> Has devuelto el golpe con más fuerza. Has encontrado amigos. Te has cambiado a ti mismo. Tres veces te has sentado al fondo del aula, y tres veces has elegido distinto. Nunca hubo una respuesta correcta esperando en el libro del maestro. Solo había esto: el que recibe el golpe puede elegir quién será después. Los dos de la ventana también pudieron elegir. La próxima vez que veas una pelea, en el patio de una escuela o entre dos países, sabrás algo que la mayoría no sabe. Sabrás de cuántas maneras pudo haber terminado.
>
> *Du har slagit tillbaka hårdare. Du har hittat vänner. Du har förändrat dig själv. Tre gånger har du suttit längst in i klassrummet, och tre gånger har du valt olika. Det låg aldrig något rätt svar och väntade i lärarens bok. Det fanns bara det här: den som blir slagen får välja vem han blir efteråt. De två vid fönstret fick också välja. Nästa gång du ser ett bråk, på en skolgård eller mellan två länder, vet du något som de flesta inte vet. Du vet hur många sätt det kunde ha slutat på.*

## Slaget: Estero Bellaco

**Berättaren** · kvinna · **allvarlig** · `brief_bellaco` · genomgången

> Los aliados acaban de cruzar el Paraná, y la vanguardia del general Flores acampa en el borde sur del estero. Al mediodía, el coronel Díaz irrumpió por los pasos y la tomó por sorpresa. Se capturaron cuatro cañones y varios carros con armas modernas. Pero Díaz persiguió demasiado lejos, los brasileños de Osório alcanzaron a llegar, y los paraguayos fueron rechazados con graves pérdidas.
>
> *De allierade har just gått över Paraná, och general Flores förtrupp ligger i läger på träskets södra kant. Vid middagstid bröt överste Díaz fram genom passen och överrumplade den. Fyra kanoner och flera vagnar med moderna vapen togs. Men Díaz förföljde för långt, Osórios brasilianare hann fram, och paraguayanerna pressades tillbaka med svåra förluster.*

**Budbäraren** · man · **ropar** · `forst_bellaco_3` · tur 3

> ¡Los brasileños de Osório suben desde el sur!
>
> *Osórios brasilianare kommer upp söderifrån!*

**Budbäraren** · man · **ropar** · `forst_bellaco_5` · tur 5

> ¡Se ven columnas argentinas al sudeste!
>
> *Argentinska kolonner syns i sydost!*

**Berättaren** · kvinna · **triumferande** · `efter_bellaco_lysande` · efter slaget, lysande seger

> Los cañones, los carros y las banderas ya cruzaron los pasos antes de que llegue Osório, y la división está casi intacta. Esta es la batalla que Díaz debió haber librado.
>
> *Kanonerna, vagnarna och fanorna är över passen innan Osório hinner fram, och divisionen är nästan oskadd. Det här är slaget Díaz borde ha utkämpat.*

**Berättaren** · kvinna · **lättad** · `efter_bellaco_seger` · efter slaget, seger

> El campamento y la batería están saqueados y la división está en casa. El botín es el mismo que en la realidad, pero costó menos.
>
> *Lägret och batteriet är plundrade och divisionen är hemma. Bytet är detsamma som i verkligheten, men det kostade mindre.*

**Berättaren** · kvinna · **allvarlig** · `efter_bellaco_taktisk` · efter slaget, taktisk seger

> El botín llegó a casa, pero a un precio alto. Más o menos así ocurrió de verdad: un asalto audaz que costó más de lo que dio.
>
> *Bytet kom hem, men till ett högt pris. Ungefär så gick det på riktigt: ett djärvt överfall som kostade mer än det gav.*

**Berättaren** · kvinna · **ledsen** · `efter_bellaco_nederlag` · efter slaget, nederlag

> Demasiado de la división quedó al sur del estero. El botín no lo valía.
>
> *För mycket av divisionen blev kvar söder om träsket. Bytet var inte värt det.*

## Slaget: Första Tuyutí

**Berättaren** · kvinna · **allvarlig** · `brief_tuyuti` · genomgången

> López lanzó casi todo el ejército contra el campamento aliado de Tuyutí. Las columnas debían atacar al mismo tiempo desde varios lados, pero Barrios llegó agotado y con retraso a través del monte del Sauce, y el cohete de señal subió recién poco antes de las doce. Los ataques fueron triturados uno por uno, sobre todo frente a los cañones rayados de Mallet. Fue la mayor batalla campal de Sudamérica.
>
> *López kastade nästan hela armén mot det allierade lägret vid Tuyutí. Kolonnerna skulle slå till samtidigt från flera håll, men Barrios kom fram utmattad och försenad genom Sauceskogen, och signalraketen gick först strax före tolv. Anfallen maldes ner ett i taget, inte minst framför Mallets räfflade kanoner. Det blev Sydamerikas största fältslag.*

**Budbäraren** · man · **ropar** · `forst_tuyuti_3` · tur 3

> ¡La columna de Barrios sale del monte del Sauce, al oeste!
>
> *Barrios kolonn bryter fram ur Sauceskogen i väster!*

**Berättaren** · kvinna · **triumferande** · `efter_tuyuti_lysande` · efter slaget, lysande seger

> El ejército aliado está quebrado. Lo que en la realidad fue la catástrofe del Paraguay se ha vuelto su mayor victoria, y los restos huyen hacia el Paraná y los cañones de la escuadra.
>
> *Den allierade armén är bruten. Det som i verkligheten blev Paraguays katastrof har blivit dess största seger, och resterna flyr mot Paraná och flottans kanoner.*

**Berättaren** · kvinna · **lättad** · `efter_tuyuti_seger` · efter slaget, seger

> El campamento está roto en varios puntos y los aliados deben retirarse para reorganizarse. El Paraguay ha comprado meses, y el ejército sigue existiendo.
>
> *Lägret är genombrutet på flera ställen och de allierade måste dra sig tillbaka för att ordna om sig. Paraguay har köpt sig månader, och armén finns kvar.*

**Berättaren** · kvinna · **allvarlig** · `efter_tuyuti_taktisk` · efter slaget, taktisk seger

> Dos objetivos tomados, y el ejército sigue existiendo. Ya es mucho mejor que lo que pasó de verdad, cuando miles de paraguayos quedaron tendidos frente a los cañones.
>
> *Två mål tagna, och armén finns kvar. Det är redan långt bättre än det som faktiskt hände, då tusentals paraguayaner blev liggande framför kanonerna.*

**Berättaren** · kvinna · **ledsen** · `efter_tuyuti_nederlag` · efter slaget, nederlag

> Las columnas fueron trituradas una por una, igual que el veinticuatro de mayo de mil ochocientos sesenta y seis. El mejor ejército del Paraguay ya no existe.
>
> *Kolonnerna maldes ner en i taget, precis som den 24 maj 1866. Paraguays bästa armé finns inte längre.*

## Slaget: Curupayty

**Berättaren** · kvinna · **allvarlig** · `brief_curupayty` · genomgången

> Unos veinte mil brasileños y argentinos asaltaron las trincheras del general Díaz, después de que los acorazados de la escuadra las bombardearan toda la mañana. Detrás de los parapetos había cinco mil hombres y cuarenta y nueve cañones. El ataque se deshizo en el barro frente al foso: los aliados perdieron más de cuatro mil hombres, el Paraguay noventa y dos. Fue la mayor victoria del Paraguay en la guerra.
>
> *Omkring 20 000 brasilianare och argentinare stormade general Díaz skyttegravar, sedan flottans pansarskepp hade beskjutit dem hela morgonen. Bakom vallarna stod 5 000 man och 49 kanoner. Anfallet bröt samman i leran framför graven: de allierade förlorade över 4 000 man, Paraguay 92. Det var Paraguays största seger i kriget.*

**Budbäraren** · man · **ropar** · `forst_curupayty_4` · tur 4

> ¡La segunda oleada sale del campamento de Curuzú!
>
> *Andra vågen går fram ur lägret vid Curuzú!*

**Berättaren** · kvinna · **triumferande** · `efter_curupayty_lysande` · efter slaget, lysande seger

> Ni una bandera perdida. Las columnas aliadas quedaron en el barro frente al foso, igual que el veintidós de septiembre de mil ochocientos sesenta y seis.
>
> *Inte en flagga förlorad. De allierade kolonnerna ligger kvar i leran framför graven, precis som den 22 september 1866.*

**Berättaren** · kvinna · **lättad** · `efter_curupayty_seger` · efter slaget, seger

> La línea cedió en un punto, pero aguantó. Los aliados se retiran hacia Curuzú.
>
> *Linjen sviktade på ett ställe men höll. De allierade drar sig tillbaka mot Curuzú.*

**Berättaren** · kvinna · **allvarlig** · `efter_curupayty_taktisk` · efter slaget, taktisk seger

> Curupayty resiste, pero apenas, y a un precio que la victoria verdadera nunca costó.
>
> *Curupayty håller, men bara nätt och jämnt, och till ett pris som den verkliga segern aldrig kostade.*

**Berättaren** · kvinna · **ledsen** · `efter_curupayty_nederlag` · efter slaget, nederlag

> La línea está rota y el camino a Humaitá queda abierto. En la realidad, Díaz la sostuvo perdiendo noventa y dos hombres.
>
> *Linjen är genombruten och vägen till Humaitá ligger öppen. I verkligheten höll Díaz den med 92 mans förlust.*

## Slaget: Driv dem i floden

**Berättaren** · kvinna · **allvarlig** · `brief_h_patria` · genomgången

> En la realidad, Tuyutí terminó en catástrofe para el Paraguay. Pero ¿y si las columnas hubieran golpeado al mismo tiempo y el ejército aliado se hubiera quebrado? Entonces los restos habrían quedado apretados contra el Paraná, en el lugar del desembarco, con los cañones de la escuadra como único amparo.
>
> *I verkligheten slutade Tuyutí i katastrof för Paraguay. Men om kolonnerna hade slagit till samtidigt och den allierade armén hade brutits? Då hade resterna trängts ihop mot Paraná vid landstigningsplatsen, med flottans kanoner som enda skydd.*

**Berättaren** · kvinna · **triumferande** · `efter_h_patria_lysande` · efter slaget, lysande seger

> El ejército aliado ya no está en suelo paraguayo. La escuadra sigue en el río, pero no tiene ejército que llevar.
>
> *Den allierade armén finns inte längre på paraguayansk mark. Flottan ligger kvar på floden, men den har ingen armé att bära.*

**Berättaren** · kvinna · **lättad** · `efter_h_patria_seger` · efter slaget, seger

> El lugar del desembarco está tomado. Lo que queda del ejército se salvó cruzando a Corrientes bajo los cañones de la escuadra.
>
> *Landstigningsplatsen är tagen. Det som finns kvar av armén har räddats över till Corrientes under flottans kanoner.*

**Berättaren** · kvinna · **allvarlig** · `efter_h_patria_taktisk` · efter slaget, taktisk seger

> La cabeza de puente se ha encogido hasta ser una franja bajo los cañones de la escuadra. Los aliados siguen ahí, pero no pueden moverse.
>
> *Brohuvudet har krympt till en remsa under flottans kanoner. De allierade sitter kvar, men de kan inte röra sig.*

**Berättaren** · kvinna · **ledsen** · `efter_h_patria_nederlag` · efter slaget, nederlag

> La cabeza de puente aguantó. Los cañones de la escuadra y los parapetos cavados a toda prisa alcanzaron, y los aliados tienen tiempo para reponerse.
>
> *Brohuvudet höll. Flottans kanoner och de hastigt grävda vallarna räckte, och de allierade får tid att hämta sig.*

## Slaget: Ilmarschen mot Paysandú

**Berättaren** · kvinna · **allvarlig** · `brief_h_paysandu` · genomgången

> Los aliados del Paraguay en el Uruguay eran los blancos, el partido que gobernaba en Montevideo. El Brasil entró para ayudar a los colorados de Flores, y desde principios de diciembre de mil ochocientos sesenta y cuatro quedó sitiada Paysandú, defendida por el general Leandro Gómez. En la realidad, López mandó el ejército al norte, contra Mato Grosso, y Paysandú cayó el dos de enero de mil ochocientos sesenta y cinco. Recién en mayo, cuando la guerra en el Uruguay ya estaba perdida, la columna de Estigarribia marchó a lo largo del río Uruguay. Se rindió en Uruguayana cuando se acabó toda la comida menos el azúcar. Aquí la columna va al sur de inmediato.
>
> *Paraguays bundsförvanter i Uruguay var Blancos, partiet som satt i Montevideo. Brasilien gick in för att hjälpa Flores Colorados, och från början av december 1864 belägrades Paysandú, som general Leandro Gómez försvarade. I verkligheten skickade López armén norrut mot Mato Grosso, och Paysandú föll den 2 januari 1865. Först i maj 1865, när kriget i Uruguay redan var förlorat, marscherade Estigarribias kolonn ner längs Uruguayfloden. Den gav upp vid Uruguaiana när all mat utom socker var slut. Här går kolonnen söderut direkt.*

**Berättaren** · kvinna · **triumferande** · `efter_h_paysandu_lysande` · efter slaget, lysande seger

> La columna llega a tiempo, sana y en condiciones de pelear. Los sitiadores de Flores tienen al ejército paraguayo a la espalda y Leandro Gómez puede romper el cerco. En la realidad, Paysandú cayó el dos de enero de mil ochocientos sesenta y cinco, y no llegó nadie.
>
> *Kolonnen kommer fram i tid, frisk och stridsduglig. Flores belägrare får Paraguays armé i ryggen och Leandro Gómez kan bryta ut. I verkligheten föll Paysandú den 2 januari 1865, och ingen kom.*

**Berättaren** · kvinna · **lättad** · `efter_h_paysandu_seger` · efter slaget, seger

> La columna llega a tiempo, cansada pero en condiciones de pelear. Alcanza para que se levante el sitio, al menos por un tiempo.
>
> *Kolonnen kommer fram i tid, trött men stridsduglig. Det räcker för att belägringen ska hävas, åtminstone för en tid.*

**Berättaren** · kvinna · **allvarlig** · `efter_h_paysandu_taktisk` · efter slaget, taktisk seger

> La columna llega a Colón, pero es un ejército gastado el que está junto al río. Puede amenazar a los sitiadores, no vencerlos.
>
> *Kolonnen når Colón, men det är en sliten armé som står vid floden. Den kan hota belägrarna, inte slå dem.*

**Berättaren** · kvinna · **ledsen** · `efter_h_paysandu_nederlag` · efter slaget, nederlag

> La columna no llegó a tiempo ni en estado de pelear. Así le fue a Estigarribia medio año después: enfermedades, hambre y por fin la rendición en Uruguayana.
>
> *Kolonnen kom inte fram i tid eller i ett skick att slåss. Det var så det gick för Estigarribia ett halvår senare: sjukdomar, hunger och till sist kapitulation vid Uruguaiana.*

## Slaget: Riachuelo: maskinrummet och resan

**Berättaren** · kvinna · **allvarlig** · `brief_riachuelo` · genomgången

> La escuadra brasileña está fondeada en el Riachuelo, abajo de Corrientes, y las tripulaciones duermen en tierra. El plan de López es que Meza baje el río en la oscuridad con nueve vapores y siete chatas a remolque y aborde los buques antes del alba. En la realidad, la máquina del Yberá se rompió en Nuatá-pytá, a dos leguas de Humaitá. Se perdieron horas, y la escuadra llegó a plena luz del día. El fuego se abrió a las nueve y veinticinco, la sorpresa se había perdido y la batalla también.
>
> *Den brasilianska flottan ligger för ankar vid Riachuelo nedanför Corrientes, och besättningarna sover i land. López plan är att Meza ska gå nedför floden i mörkret med nio ångare och sju chatas på släp och äntra fartygen före gryningen. I verkligheten gick Yberás maskin sönder vid Nuatá-pytá, två legua från Humaitá. Timmar gick förlorade, och flottan kom fram i fullt dagsljus. Elden öppnades 9.25, överraskningen var borta och slaget förlorat.*

## Kriget: Prolog: klassrummet

**Berättaren** · kvinna · **lugn** *(utkast)* · `krig_prolog_1` · scen

> Noviembre de mil ochocientos sesenta y cuatro. El vapor brasileño Marquês de Olinda remonta el río Paraguay con el nuevo gobernador de Mato Grosso a bordo. López manda tras él a la cañonera Tacuarí. Cuando el vapor es llevado de vuelta a Asunción, ya no hay camino de regreso.
>
> *November 1864. Den brasilianska ångaren Marquês de Olinda går uppför Paraguayfloden med Mato Grossos nye guvernör ombord. López skickar kanonbåten Tacuarí efter den. När ångaren förs tillbaka till Asunción finns det ingen väg tillbaka.*

## Kriget: Norr eller söder?

**Berättaren** · kvinna · **lugn** *(utkast)* · `krig_val_ns_1` · vägval

> El ejército está listo. Al norte queda Mato Grosso, casi indefenso y lleno de armas y pólvora. Al sur, a seiscientos veinte kilómetros por los esteros de Corrientes, los amigos del Paraguay en el Uruguay están perdiendo Paysandú.
>
> *Armén står redo. Norrut ligger Mato Grosso, nästan oförsvarat och fullt av vapen och krut. Söderut, 620 kilometer bort genom Corrientes träsk, håller Paraguays vänner i Uruguay på att förlora Paysandú.*

**Berättaren** · kvinna · **angelägen** *(utkast)* · `krig_val_ns_2` · vägval

> Solo alcanzas a hacer una de las dos cosas.
>
> *Du hinner bara med det ena.*

## Kriget: Vilken kolonn?

**Berättaren** · kvinna · **lugn** *(utkast)* · `krig_val_kolonn_1` · vägval

> Dos columnas marchan al sur a lo largo del río Uruguay, una por cada orilla: Estigarribia con el grueso hacia Uruguayana por la oriental, el mayor Duarte con unos tres mil hombres hacia Yatay por la occidental.
>
> *Två kolonner går söderut längs Uruguayfloden, en på var strand: Estigarribia med huvudstyrkan mot Uruguaiana på den östra, major Duarte med omkring 3 000 man mot Yatay på den västra.*

**Berättaren** · kvinna · **angelägen** *(utkast)* · `krig_val_kolonn_2` · vägval

> Solo puedes estar en un lugar. La otra columna tendrá que arreglárselas sola.
>
> *Du kan bara vara på ett ställe. Den andra kolonnen får klara sig själv.*

## Kriget: Order till major Duarte

**Berättaren** · kvinna · **allvarlig** *(utkast)* · `krig_order_yatay_1` · scen

> Cabalgas con Estigarribia por la orilla oriental. En la occidental está el mayor Pedro Duarte con unos tres mil hombres y ningún cañón, y desde el sur viene Flores con tres veces más.
>
> *Du rider med Estigarribia på den östra stranden. På den västra står major Pedro Duarte med omkring 3 000 man och inga kanoner, och söderifrån kommer Flores med tre gånger så många.*

**Berättaren** · kvinna · **allvarlig** *(utkast)* · `krig_order_yatay_2` · scen

> Duarte hace lo que escribas. Lo que no escribas lo decide él, y prefiere avanzar antes que retroceder.
>
> *Duarte gör det du skriver. Det du inte skriver avgör han själv, och han går hellre fram än tillbaka.*

## Kriget: Order till överstelöjtnant Estigarribia

**Berättaren** · kvinna · **allvarlig** *(utkast)* · `krig_order_uruguaiana_1` · scen

> Cabalgas con Duarte por la orilla occidental. Por la oriental marcha el teniente coronel Antonio Estigarribia con el grueso hacia la ciudad de Uruguayana, y los brasileños se van juntando a su alrededor.
>
> *Du rider med Duarte på den västra stranden. På den östra går överstelöjtnant Antonio Estigarribia med huvudstyrkan mot staden Uruguaiana, och brasilianerna samlar sig runt honom.*

**Berättaren** · kvinna · **allvarlig** *(utkast)* · `krig_order_uruguaiana_2` · scen

> Estigarribia hace lo que escribas. Lo que no escribas lo decide él, y suele dudar hasta que es demasiado tarde.
>
> *Estigarribia gör det du skriver. Det du inte skriver avgör han själv, och han tvekar gärna tills det är för sent.*

## Kriget: Förfölja eller förhandla?

**Berättaren** · kvinna · **allvarlig** *(utkast)* · `krig_val_curupayty_1` · vägval

> El ejército aliado está sacudido después de Curupayty, y en Buenos Aires los diarios claman por la paz. En la historia, López no hizo nada con la victoria.
>
> *Den allierade armén är skakad efter Curupayty, och i Buenos Aires ropar tidningarna på fred. I historien gjorde López ingenting med segern.*

**Berättaren** · kvinna · **angelägen** *(utkast)* · `krig_val_curupayty_2` · vägval

> ¿Qué haces tú?
>
> *Vad gör du?*

## Kriget: Budet över linjerna

**Berättaren** · kvinna · **allvarlig** *(utkast)* · `krig_val_budet_1` · vägval

> Ahora saben que es el agua. Del otro lado de las líneas, a media legua, sacan a sus muertos cada mañana, y sus médicos queman barriles de brea contra el mal aire.
>
> *Ni vet nu att det är vattnet. På andra sidan linjerna, en halv mil bort, bär de ut sina döda varje morgon, och deras läkare eldar tjärtunnor mot den dåliga luften.*

**Berättaren** · kvinna · **angelägen** *(utkast)* · `krig_val_budet_2` · vägval

> Bastaría un jinete con bandera blanca y una carta de la capitana Gómez. ¿Lo mandas?
>
> *En ryttare med vit flagga och ett brev från Capitana Gómez skulle räcka. Skickar du honom?*

## Kriget: Natten i tältet

**Berättaren** · kvinna · **allvarlig** *(utkast)* · `krig_taltet_1` · scen

> En mil ochocientos sesenta y siete llegan dos extranjeros a través de las líneas. Washburn, ministro de los Estados Unidos en Asunción, intenta mediar en la primavera. A fines del verano llega Gould, secretario de la legación británica en Buenos Aires, con una propuesta lista: la paz, y López se va a Europa.
>
> *1867 kommer två främlingar genom linjerna. Washburn, Förenta staternas minister i Asunción, försöker medla på våren. På sensommaren kommer Gould, sekreterare vid den brittiska legationen i Buenos Aires, med ett färdigt förslag: fred, och López reser till Europa.*

**Berättaren** · kvinna · **allvarlig** *(utkast)* · `krig_taltet_2` · scen

> Mañana el mariscal dará su respuesta. Esta noche arde una sola vela en su carpa, y el centinela te deja pasar.
>
> *I morgon ska marskalken svara. I natt brinner ett ensamt ljus i hans tält, och vakten släpper in dig.*

## Kriget: Medlarna

**Berättaren** · kvinna · **allvarlig** *(utkast)* · `krig_medlarna_1` · vägval

> A la mañana siguiente López da su respuesta a Gould. Los aliados podrían aceptar las condiciones. Todo depende del último punto: que el mariscal deje el país.
>
> *Morgonen efter ger López sitt svar till Gould. De allierade kan tänka sig villkoren. Allt hänger på den sista punkten: att marskalken lämnar landet.*

**Berättaren** · kvinna · **allvarlig** *(utkast)* · `krig_medlarna_2` · vägval

> Piensa decir que no. Lo único que puede cambiarlo es que tengas tantos amigos detrás de ti que puedas exigir otro último punto.
>
> *Han tänker säga nej. Det enda som kan ändra saken är att du har så många vänner bakom dig att du kan kräva en annan sista punkt.*

## Kriget: Följa López eller stanna?

**Berättaren** · kvinna · **allvarlig** *(utkast)* · `krig_val_lopez_1` · vägval

> A fin de año López cabalga al este, hacia las sierras, con un puñado de jinetes, para armar un ejército nuevo con los que quedan.
>
> *Vid årsskiftet rider López österut mot bergen med en handfull ryttare, för att bygga en ny armé av dem som finns kvar.*

**Berättaren** · kvinna · **angelägen** *(utkast)* · `krig_val_lopez_2` · vägval

> Tienes que decidirte esta noche.
>
> *Du måste bestämma dig i natt.*

## Kriget: Stanna hos folket

**Berättaren** · kvinna · **allvarlig** *(utkast)* · `krig_h_stanna_1` · vad om

> ¿Y si…? No cabalgas tras López. En Asunción están el impresor, el teniente que duda y todos los que han leído los papeles bajo las puertas. Han estado esperando que alguien se quede.
>
> *Vad om. Du rider inte efter López. I Asunción finns tryckaren, löjtnanten som tvivlar och alla som har läst lapparna under dörrarna. De har väntat på att någon ska stanna.*

**Berättaren** · kvinna · **allvarlig** *(utkast)* · `krig_h_stanna_2` · vad om

> Antes de dejar la llanura, López cabalga una última noche hasta el palacio vacío para buscar lo que no quiere dejar atrás. Es allí donde lo esperas, con una espada y todo lo que has aprendido.
>
> *Innan López lämnar slätten rider han en sista natt till det tomma palatset för att hämta det han inte vill lämna kvar. Det är där du väntar på honom, med en värja och allt du har lärt dig.*

## Kriget: Caxias går

**Berättaren** · kvinna · **allvarlig** *(utkast)* · `krig_caxias_1` · scen

> Enero de mil ochocientos sesenta y nueve. Los aliados entran en una Asunción casi vacía. El mariscal Caxias, enfermo y cansado de la guerra, la da por ganada: el ejército está vencido y la capital tomada. Pide dejar el mando y se vuelve a casa.
>
> *Januari 1869. De allierade går in i ett nästan tomt Asunción. Marskalk Caxias, sjuk och trött på kriget, anser att det är vunnet: armén är slagen och huvudstaden tagen. Han ber att få lämna befälet och reser hem.*

**Berättaren** · kvinna · **allvarlig** *(utkast)* · `krig_caxias_2` · scen

> En Río de Janeiro el emperador lo ve de otro modo. El tratado dice que López debe irse, y López vive. En abril, el yerno del emperador, el conde de Eu, toma el mando del ejército.
>
> *I Rio de Janeiro ser kejsaren det annorlunda. Fördraget säger att López ska bort, och López lever. I april tar kejsarens svärson, greven av Eu, över armén.*

**Berättaren** · kvinna · **allvarlig** *(utkast)* · `krig_caxias_3` · scen

> En algún punto entre esos dos hombres se decide cómo va a terminar la guerra.
>
> *Någonstans mellan de två männen avgörs hur kriget ska sluta.*

## Kriget: Kejsaren lyssnar

**Berättaren** · kvinna · **hoppfull** *(utkast)* · `krig_h_brevet_1` · vad om

> ¿Y si…? La carta llegó. Adentro estaban las listas: caídos, enfermos, muchachos con uniformes demasiado grandes, anotados por oficiales paraguayos que ya no creían en la guerra. Caxias las dejó sobre la mesa del emperador antes de retirarse.
>
> *Vad om. Brevet nådde fram. I det låg listorna: stupade, sjuka, pojkar i för stora uniformer, nedtecknade av paraguayanska officerare som inte längre trodde på kriget. Caxias lade dem på kejsarens bord innan han drog sig tillbaka.*

**Berättaren** · kvinna · **hoppfull** *(utkast)* · `krig_h_brevet_2` · vad om

> El emperador cede en un punto. Cuando López esté preso, el ejército se irá a casa. No habrá cacería por las sierras de lo que queda de un pueblo.
>
> *Kejsaren ger efter på en punkt. När López är fångad ska armén gå hem. Det blir ingen jakt genom bergen på det som finns kvar av ett folk.*

## Kriget: Acosta Ñu

**Berättaren** · kvinna · **sorgsen och långsam** *(utkast)* · `krig_acosta_1` · scen

> Dieciséis de agosto de mil ochocientos sesenta y nueve. El campo de Acosta Ñu.
>
> *16 augusti 1869. Slätten vid Acosta Ñu.*

**Berättaren** · kvinna · **sorgsen och långsam** *(utkast)* · `krig_acosta_2` · scen

> Para darle tiempo a López de escapar, el general Caballero forma la retaguardia frente a todo el ejército aliado. Lo que queda para formar son sobre todo niños y ancianos. Resisten un día entero.
>
> *För att ge López tid att komma undan ställer general Caballero upp eftertruppen mot hela den allierade armén. Det som finns kvar att ställa upp är mest pojkar och gamla män. De håller emot en hel dag.*

**Berättaren** · kvinna · **sorgsen och långsam** *(utkast)* · `krig_acosta_3` · scen

> En el Paraguay, el dieciséis de agosto es el Día del Niño.
>
> *I Paraguay är den 16 augusti barnens dag.*

**Berättaren** · kvinna · **sorgsen och långsam** *(utkast)* · `krig_acosta_4` · scen

> Esta batalla no se juega. Aquí no hay nada que ganar.
>
> *Det här slaget spelas inte. Det finns ingenting att vinna här.*

## Åskstenen: Floden

**Teniente Rojas (Åskstenen)** · man · **lugn** · `ask_flod_01` · samtal

> Río Apa. Del otro lado está Mato Grosso, y en algún lugar de ahí está el templo de Tamói.
>
> *Río Apa. På andra sidan ligger Mato Grosso, och någonstans i det ligger Tamóis tempel.*

**Cabo Villalba (Åskstenen)** · kvinna · **torr** · `ask_flod_02` · samtal

> Y entre nosotros y eso hay unos veinte yacarés. Conté los ojos y dividí por dos.
>
> *Och mellan oss och det ligger ett tjugotal kajmaner. Jag räknade ögonen och delade med två.*

**Teniente Rojas (Åskstenen)** · man · **torr** · `ask_flod_03` · samtal

> Alguien tiene que cruzar a nado con la soga y atarla, y los demás pasamos colgados de las manos. Con gusto iría yo, pero no sé nadar.
>
> *Någon får simma över med repet och knyta fast det, så går vi andra armgång. Jag hade gärna gått själv, men jag kan inte simma.*

**Sargento Bloom (Åskstenen)** · man · **lugn** · `ask_flod_04` · samtal

> Yo sé. Derecho para abajo.
>
> *Jag kan. Rakt ner.*

**Payé Arandú (Åskstenen)** · man · **torr** · `ask_flod_05` · samtal

> El río es pariente de mi mujer. No nos hablamos.
>
> *Floden är släkt med min hustru. Vi talar inte med varandra.*

**Sensei Takeda (Åskstenen)** · man · **torr** · `ask_flod_06` · samtal

> Yo llevo la cosa.
>
> *Jag bär saken.*

**Teniente Rojas (Åskstenen)** · man · **förvånad** · `ask_flod_07` · samtal

> ¿Qué cosa?
>
> *Vilken sak?*

**Sensei Takeda (Åskstenen)** · man · **lugn** · `ask_flod_08` · samtal

> La cosa. Del Japón. No se puede mojar.
>
> *Saken. Från Japan. Den får inte bli blöt.*

**Capitana Gómez (Åskstenen)** · kvinna · **irriterad** · `ask_flod_09` · samtal

> Soy la médica de ustedes. Si me muerden, aquí no hay nadie que pueda coserme.
>
> *Jag är er läkare. Blir jag biten finns det ingen här som kan sy ihop mig.*

**Teniente Rojas (Åskstenen)** · man · **torr** · `ask_flod_10` · samtal

> Entonces le recomiendo que no se deje morder, mi capitana.
>
> *Då rekommenderar jag att ni inte blir biten, min kapten.*

**Capitana Gómez (Åskstenen)** · kvinna · **irriterad** · `ask_flod_11` · samtal

> Deme la soga. Y mi cuchillo.
>
> *Ge mig repet. Och min kniv.*

**Cabo Villalba (Åskstenen)** · kvinna · **torr** · `ask_flod_12` · samtal

> Eso no es un cuchillo. Es una espada con poca confianza en sí misma.
>
> *Det där är ingen kniv. Det är ett svärd med dåligt självförtroende.*

**Capitana Gómez (Åskstenen)** · kvinna · **ropar** · `ask_over_01` · samtal

> ¡La soga está firme! ¡Vengan, de a uno!
>
> *Repet sitter! Kom, en i taget!*

**Cabo Villalba (Åskstenen)** · kvinna · **road** · `ask_over_02` · samtal

> No mires para abajo, Bloom.
>
> *Titta inte ner, Bloom.*

**Sargento Bloom (Åskstenen)** · man · **nervös** · `ask_over_03` · samtal

> No miro para abajo. Algo ahí abajo mira para arriba.
>
> *Jag tittar inte ner. Något där nere tittar upp.*

**Sensei Takeda (Åskstenen)** · man · **torr** · `ask_over_04` · samtal

> La cosa está seca.
>
> *Saken är torr.*

## Åskstenen: Djungeln

**Payé Arandú (Åskstenen)** · man · **lugn** · `ask_djungel_01` · samtal

> De aquí en adelante vamos por donde el monte nos deje pasar. Las marcas de Tamói están en los árboles. Tres tajos, siempre del lado derecho.
>
> *Härifrån går vi dit skogen låter oss gå. Tamóis märken sitter i träden. Tre jack, alltid på högra sidan.*

**Sargento Bloom (Åskstenen)** · man · **nervös** · `ask_djungel_02` · samtal

> Hay mucho silencio.
>
> *Det är väldigt tyst.*

**Payé Arandú (Åskstenen)** · man · **hemlighetsfull** · `ask_djungel_03` · samtal

> El monte solo calla cuando otro está cazando.
>
> *Skogen är bara tyst när någon annan jagar.*

**Teniente Rojas (Åskstenen)** · man · **bestämd** · `ask_djungel_04` · samtal

> Yo voy primero. No se separen, y nadie le dispara a nada que sea lindo.
>
> *Jag går först. Håll ihop, och ingen skjuter på något som är sött.*

## Åskstenen: Lägret

**Brasiliansk jägare (Åskstenen)** · man · **viskar** · `ask_lager_01` · samtal

> Meu Deus.
>
> *Meu Deus.*

**Teniente Rojas (Åskstenen)** · man · **road** · `ask_lager_02` · samtal

> Buenas noches. Buscamos un templo.
>
> *Buenas noches. Vi söker ett tempel.*

**Capitão Duarte (Åskstenen)** · man · **trött** · `ask_lagerefter_01` · samtal

> Basta. Mis muchachos ya tuvieron bastante.
>
> *Nog. Mina pojkar har fått nog.*

**Teniente Rojas (Åskstenen)** · man · **lugn** · `ask_lagerefter_02` · samtal

> Entonces opinamos lo mismo, capitán.
>
> *Då har vi samma åsikt, kapten.*

**Capitana Gómez (Åskstenen)** · kvinna · **irriterad** · `ask_lagerefter_03` · samtal

> Acuéstese, ese hombro hay que coserlo. Usted también. Y ustedes, los de allá, dejen de sangrar sobre mis vendas.
>
> *Lägg er ner, den där axeln måste sys. Ni också. Och ni där borta, sluta blöda på mina förband.*

**Capitão Duarte (Åskstenen)** · man · **misstänksam** · `ask_lagerefter_04` · samtal

> ¿Primero nos disparan y después nos remiendan?
>
> *Ni skjuter oss först och lagar oss sedan?*

**Capitana Gómez (Åskstenen)** · kvinna · **spydig** · `ask_lagerefter_05` · samtal

> Con gusto habría empezado por la otra punta.
>
> *Jag hade gärna börjat i andra änden.*

**Capitão Duarte (Åskstenen)** · man · **trött** · `ask_lagerefter_06` · samtal

> El templo está allá arriba. Mandamos doce hombres anteayer. Ya dejamos de esperar.
>
> *Templet ligger där uppe. Vi skickade in tolv man i förrgår. Vi har slutat vänta.*

## Åskstenen: Templet

**Payé Arandú (Åskstenen)** · man · **lugn** · `ask_tempel_01` · samtal

> La casa es más vieja que los españoles. Los que vinieron a llevarse la piedra siguen acostados ahí adentro.
>
> *Huset är äldre än spanjorerna. De som kom för att ta stenen ligger kvar där inne.*

**Teniente Rojas (Åskstenen)** · man · **torr** · `ask_tempel_02` · samtal

> Acostados está bien.
>
> *Ligger är bra.*

**Payé Arandú (Åskstenen)** · man · **torr** · `ask_tempel_03` · samtal

> No dije que estuvieran quietos.
>
> *Jag sa inte att de låg stilla.*

## Åskstenen: Vid altaret

**Teniente Rojas (Åskstenen)** · man · **torr** · `ask_final_01` · samtal

> El altar está vacío. Alguien se llevó la piedra del trueno y dejó una colilla.
>
> *Altaret är tomt. Någon har tagit åskstenen och lämnat en fimp.*

**Payé Arandú (Åskstenen)** · man · **hemlighetsfull** · `ask_final_02` · samtal

> Humo. Tabaco. Y huellas que caminan para atrás. Ya sé quién estuvo aquí.
>
> *Rök. Tobak. Och fotspår som går baklänges. Jag vet vem som har varit här.*

**Cabo Villalba (Åskstenen)** · kvinna · **misstänksam** · `ask_final_03` · samtal

> Primero tenemos compañía. Los últimos cazadores siguieron nuestro rastro todo el camino.
>
> *Vi har sällskap först. De sista jägarna har följt våra spår hela vägen.*

**Sargento Bloom (Åskstenen)** · man · **nervös** · `ask_final_04` · samtal

> Y el piso se mueve.
>
> *Och golvet rör på sig.*

**Sensei Takeda (Åskstenen)** · man · **bestämd** · `ask_final_05` · samtal

> Yo sostengo la cosa.
>
> *Jag håller i saken.*

**Teniente Rojas (Åskstenen)** · man · **lugn** · `ask_final_06` · samtal

> El cuarto es muy chico para seis. Uno de nosotros se adelanta. Los demás cuidan la puerta.
>
> *Rummet är för trångt för sex. En av oss går fram. De andra håller dörren.*

## Åskstenen: Floden, rop

**Cabo Villalba (Åskstenen)** · kvinna · **ropar** · `ask_rop_kajv_1` · ropas under spelet

> ¡Ojos a la izquierda! ¡Pase por debajo!
>
> *Ögon till vänster! Dyk under den!*

**Cabo Villalba (Åskstenen)** · kvinna · **ropar** · `ask_rop_kajv_2` · ropas under spelet

> ¡Yacaré a la izquierda! ¡Abajo!
>
> *Kajman till vänster! Ner med er!*

**Cabo Villalba (Åskstenen)** · kvinna · **ropar** · `ask_rop_kajh_1` · ropas under spelet

> ¡Ojos a la derecha! ¡Pase por debajo!
>
> *Ögon till höger! Dyk under den!*

**Cabo Villalba (Åskstenen)** · kvinna · **ropar** · `ask_rop_kajh_2` · ropas under spelet

> ¡Yacaré a la derecha! ¡Abajo!
>
> *Kajman till höger! Ner med er!*

**Cabo Villalba (Åskstenen)** · kvinna · **ropar** · `ask_rop_kajf_1` · ropas under spelet

> ¡Yacaré al frente! ¡Zambúllase!
>
> *Kajman rakt fram! Dyk!*

**Cabo Villalba (Åskstenen)** · kvinna · **ropar** · `ask_rop_kajf_2` · ropas under spelet

> ¡Al frente! ¡Está en la superficie, pase por debajo!
>
> *Rakt fram! Den ligger vid ytan, så gå under!*

**Payé Arandú (Åskstenen)** · man · **ropar** · `ask_rop_pirv_1` · ropas under spelet

> El agua hierve a la izquierda. ¡Pirañas! ¡Manténgase a la derecha!
>
> *Vattnet kokar till vänster. Pirajer! Håll höger!*

**Payé Arandú (Åskstenen)** · man · **ropar** · `ask_rop_pirh_1` · ropas under spelet

> El agua hierve a la derecha. ¡Pirañas! ¡Manténgase a la izquierda!
>
> *Vattnet kokar till höger. Pirajer! Håll vänster!*

**Payé Arandú (Åskstenen)** · man · **ropar** · `ask_rop_pirf_1` · ropas under spelet

> ¡Los pájaros dan vueltas al frente! ¡Pirañas! ¡Nade alrededor!
>
> *Fåglarna cirklar rakt fram! Pirajer! Simma runt!*

**Cabo Villalba (Åskstenen)** · kvinna · **ropar** · `ask_rop_stockv_1` · ropas under spelet

> ¡Tronco por la izquierda! ¡Zambúllase!
>
> *Stock från vänster! Dyk!*

**Teniente Rojas (Åskstenen)** · man · **ropar** · `ask_rop_sten_1` · ropas under spelet

> Detrás de la piedra está tranquilo. ¡Tome aire ahí!
>
> *Bakom stenen är det lugnt. Hämta andan där!*

**Cabo Villalba (Åskstenen)** · kvinna · **ropar** · `ask_rop_grepp_1` · ropas under spelet

> ¡CÓRTELO! ¡DELE EN EL HOCICO!
>
> *HUGG! HUGG DEN PÅ NOSEN!*

**Sargento Bloom (Åskstenen)** · man · **lättad** · `ask_rop_fri_1` · ropas under spelet

> ¡Se va nadando a casa a quejarse!
>
> *Den simmar hem och klagar!*

**Sargento Bloom (Åskstenen)** · man · **lättad** · `ask_rop_fri_2` · ropas under spelet

> ¡Bien! ¡Se va a acordar de usted mucho tiempo!
>
> *Bra! Den kommer att tänka på er länge!*

**Sargento Bloom (Åskstenen)** · man · **ropar** · `ask_rop_luft_1` · ropas under spelet

> ¡Le falta aire!
>
> *Hon behöver luft!*

**Payé Arandú (Åskstenen)** · man · **ropar** · `ask_rop_blod_1` · ropas under spelet

> ¡Está sangrando! ¡Las pirañas lo sienten!
>
> *Ni blöder! Pirajerna känner det!*

**Sensei Takeda (Åskstenen)** · man · **ropar** · `ask_rop_halv_1` · ropas under spelet

> ¡A mitad de camino! ¡Aquí es donde el río está más furioso!
>
> *Halvvägs! Det är här floden är som argast!*

**Teniente Rojas (Åskstenen)** · man · **ropar** · `ask_rop_nara_1` · ropas under spelet

> ¡Ya casi llega! ¡El árbol se inclina hacia usted!
>
> *Nästan framme! Trädet lutar åt er!*

## Åskstenen: Djungeln, rop

**Payé Arandú (Åskstenen)** · man · **ropar** · `ask_djungel_rop_lian` · ropas under spelet

> Lianas. El machete, teniente. Ábrase paso.
>
> *Lianer. Macheten, löjtnant. Hugg er igenom.*

**Payé Arandú (Åskstenen)** · man · **lugn** · `ask_djungel_rop_marke` · ropas under spelet

> Tres tajos. Vamos bien.
>
> *Tre jack. Vi går rätt.*

**Cabo Villalba (Åskstenen)** · kvinna · **ropar** · `ask_djungel_rop_tyst` · ropas under spelet

> Algo se movió. Grande. Camina en dos patas.
>
> *Det rörde sig något. Stort. Det går på två ben.*

**Payé Arandú (Åskstenen)** · man · **ropar** · `ask_djungel_rop_ava` · ropas under spelet

> ¡Jaguareté-avá! ¡El hombre jaguar! ¡Apunte al pecho!
>
> *Jaguareté-avá! Människojaguaren! Sikta på bröstet!*

**Sargento Bloom (Åskstenen)** · man · **torr** · `ask_djungel_rop_avadod` · ropas under spelet

> Ese no era lindo.
>
> *Den var inte söt.*

**Teniente Rojas (Åskstenen)** · man · **ropar** · `ask_djungel_rop_ras` · ropas under spelet

> ¡El suelo cede! ¡Agárrense!
>
> *Marken ger vika! Håll i er!*

**Cabo Villalba (Åskstenen)** · kvinna · **ropar** · `ask_djungel_rop_ras2` · ropas under spelet

> ¡No hay de qué agarrarse!
>
> *Det finns ingenting att hålla i!*

## Åskstenen: Lägret, rop

**Cabo Villalba (Åskstenen)** · kvinna · **ropar** · `ask_lager_rop_strid` · ropas under spelet

> ¡El batallón de cazadores! ¡Son muy buenos! ¡A cubierto!
>
> *Jägarbataljonen! De är riktigt bra! Ta skydd!*

**Cabo Villalba (Åskstenen)** · kvinna · **ropar** · `ask_lager_rop_tunna` · ropas under spelet

> ¡Los barriles de pólvora! ¡Tiren a los barriles de pólvora!
>
> *Kruttunnorna! Skjut på kruttunnorna!*

**Sargento Bloom (Åskstenen)** · man · **ropar** · `ask_lager_rop_kapten` · ropas under spelet

> ¡El oficial junto a la carpa grande! ¡El del sable!
>
> *Officeren vid stora tältet! Den med sabeln!*

**Sargento Bloom (Åskstenen)** · man · **ropar** · `ask_lager_rop_vagn` · ropas under spelet

> El portón está cerrado. Agarro su carro de pólvora y lo empujo hasta ahí. ¡Cúbranme!
>
> *Grinden är låst. Jag tar deras krutvagn och knuffar dit den. Täck mig!*

**Capitana Gómez (Åskstenen)** · kvinna · **ropar** · `ask_lager_rop_vagn2` · ropas under spelet

> ¡Vienen por los dos lados! ¡Protejan a Bloom!
>
> *De kommer från båda sidorna! Skydda Bloom!*

**Sargento Bloom (Åskstenen)** · man · **ropar** · `ask_lager_rop_framme` · ropas under spelet

> ¡Ya está en el portón! ¡Todos atrás! ¡TIREN AL CARRO!
>
> *Den står vid grinden! Alla bakåt! SKJUT PÅ VAGNEN!*

**Capitana Gómez (Åskstenen)** · kvinna · **ropar** · `ask_lager_rop_nara` · ropas under spelet

> ¡Más lejos! ¡Aléjense más del carro!
>
> *Längre bort! Gå längre bort från vagnen!*

**Sensei Takeda (Åskstenen)** · man · **lättad** · `ask_lager_rop_bom` · ropas under spelet

> El portón está abierto.
>
> *Grinden är öppen.*

**Capitana Gómez (Åskstenen)** · kvinna · **ropar** · `ask_lager_rop_lagtliv` · ropas under spelet

> ¡Rojas! ¡Cúbrase un momento y pare esa hemorragia!
>
> *Rojas! Skydda er en stund, så stoppar ni blödningen!*

## Åskstenen: Templet, rop

**Sargento Bloom (Åskstenen)** · man · **ropar** · `ask_tempel_rop_port` · ropas under spelet

> ¡La puerta! ¡Rojas! ¡No se mueve!
>
> *Porten! Rojas! Den går inte att rubba!*

**Payé Arandú (Åskstenen)** · man · **ropar** · `ask_tempel_rop_port2` · ropas under spelet

> ¡Buscamos otra entrada! ¡Encuentre el sol y la luna, ellos abren la puerta grande!
>
> *Vi hittar en annan väg in! Sök upp solen och månen, de öppnar den stora dörren!*

**Teniente Rojas (Åskstenen)** · man · **torr** · `ask_tempel_rop_forsta` · ropas under spelet

> Buenas noches. No. No, quédese acostado.
>
> *Buenas noches. Nej. Nej, ligg kvar.*

**Teniente Rojas (Åskstenen)** · man · **torr** · `ask_tempel_rop_spjut` · ropas under spelet

> Agujeros en el piso. Los agujeros suelen querer decir algo.
>
> *Hål i golvet. Hål brukar betyda något.*

**Teniente Rojas (Åskstenen)** · man · **torr** · `ask_tempel_rop_bossa` · ropas under spelet

> La escopeta de elefantes de Bloom tiene un pariente. Muchas gracias.
>
> *Blooms elefantbössa har en släkting. Tack så mycket.*

**Teniente Rojas (Åskstenen)** · man · **torr** · `ask_tempel_rop_fyllt` · ropas under spelet

> Por supuesto. Todos al mismo tiempo.
>
> *Självklart. Allihop samtidigt.*

**Teniente Rojas (Åskstenen)** · man · **lugn** · `ask_tempel_rop_sol` · ropas under spelet

> El sol. Falta una.
>
> *Solen. En kvar.*

**Teniente Rojas (Åskstenen)** · man · **lugn** · `ask_tempel_rop_mane` · ropas under spelet

> La luna. Falta una.
>
> *Månen. En kvar.*

**Teniente Rojas (Åskstenen)** · man · **lugn** · `ask_tempel_rop_bada` · ropas under spelet

> Sol y luna. Ahora, a la puerta grande.
>
> *Sol och måne. Nu till den stora dörren.*

**Teniente Rojas (Åskstenen)** · man · **lugn** · `ask_tempel_rop_last` · ropas under spelet

> Dos huecos en la puerta. Uno redondo, otro como una hoz.
>
> *Två fördjupningar i dörren. En rund, en som en skära.*

**Teniente Rojas (Åskstenen)** · man · **misstänksam** · `ask_tempel_rop_hopp` · ropas under spelet

> Eso sonó como una compañía entera que se levanta.
>
> *Det där lät som ett helt kompani som reser sig.*

**Teniente Rojas (Åskstenen)** · man · **torr** · `ask_tempel_rop_kapten` · ropas under spelet

> Ese era alguien importante. Antes.
>
> *Den där var någon viktig. Förut.*

**Teniente Rojas (Åskstenen)** · man · **lättad** · `ask_tempel_rop_dorr` · ropas under spelet

> Se abre.
>
> *Den öppnar sig.*

## Uppdraget: sjukhuset i Piribebuy

**Berättaren** · kvinna · **allvarlig** · `sjh_in1`

> Piribebuy, la noche del once de agosto de mil ochocientos sesenta y nueve. El hospital es un galpón largo con techo de paja. Al oeste se oyen los cañones, por ahora como truenos.
>
> *Piribebuy, kvällen den 11 augusti 1869. Sjukhuset är en lång lada med halmtak. I väster hörs kanonerna, än så länge som åska.*

**Doña Isabel (sjukhuset)** · kvinna · **trött** · `sjh_in2`

> Los que pueden caminar ya se fueron. Aquí están los que no pueden. Y los niños.
>
> *De som kan gå har gått. Här ligger de som inte kan. Och så barnen.*

**Berättaren** · kvinna · **allvarlig** · `sjh_in3`

> A la capitana Gómez la temen a lo largo de todo el Paraná por sus cuchillos. Esta noche tiene un rollo de lienzo en las manos.
>
> *Capitana Gómez är fruktad längs hela Paraná för sina knivar. I kväll har hon en rulle linne i händerna.*

**Capitana Gómez (Åskstenen)** · kvinna · **varm** · `sjh_liten`

> No estás herida, mi chiquita. Solo tienes miedo. Yo también.
>
> *Du är inte skadad, lilla vän. Du är bara rädd. Det är jag också.*

**Capitana Gómez (Åskstenen)** · kvinna · **bestämd** · `sjh_tystforst`

> El que grita tiene aire en los pulmones. Empiezo por el que calla.
>
> *Den som skriker har luft i lungorna. Jag börjar med den som är tyst.*

**Berättaren** · kvinna · **nervös** · `sjh_blek1`

> Mientras ella venda, el niño de al lado se ha puesto cada vez más pálido. No ha dicho una palabra en todo este tiempo.
>
> *Medan hon lindar har pojken bredvid blivit allt blekare. Han har inte sagt ett ord på hela tiden.*

**Capitana Gómez (Åskstenen)** · kvinna · **gråtfärdig** · `sjh_blek2`

> Perdóname. A ti debí haberte visto primero.
>
> *Förlåt mig. Dig skulle jag ha sett först.*

**Pojken som är tyst (sjukhuset)** · barn (pojke) · **nervös** · `sjh_ont1`

> ¿A ti también te duele?
>
> *Gör det ont på dig också?*

**Capitana Gómez (Åskstenen)** · kvinna · **ledsen** · `sjh_ont2`

> A veces.
>
> *Ibland.*

**Berättaren** · kvinna · **lugn** · `sjh_ont3`

> Asiente, como si fuera la respuesta que esperaba.
>
> *Han nickar, som om det var det svar han hade väntat sig.*

**Berättaren** · kvinna · **allvarlig** · `sjh_ut1`

> El niño de la rodilla deja de gritar cuando le dan el rollo para que lo sostenga él mismo.
>
> *Pojken med knät slutar skrika när han får hålla i rullen själv.*

**Berättaren** · kvinna · **varm** · `sjh_ut2`

> A la más pequeña le toca una tira alrededor de la mano, por justicia, y se duerme contra el hombro de Gómez antes de que el nudo esté hecho.
>
> *Den minsta får en remsa runt handen, för rättvisans skull, och somnar mot Gómez axel innan knuten är knuten.*

**Berättaren** · kvinna · **allvarlig** · `sjh_ut3`

> Un cañón, más cerca ahora. La paja del techo se mueve.
>
> *En kanon, närmare nu. Halmen i taket rör sig.*

**Capitana Gómez (Åskstenen)** · kvinna · **bestämd** · `sjh_ut4`

> Sáquenlos. Por atrás. Ahora.
>
> *Bär ut dem. Bakvägen. Nu.*

**Berättaren** · kvinna · **lugn** · `sjh_vag1` · medan man spelar

> El camino de atrás es barro. Rojas va primero, con el farol protegido bajo la capa.
>
> *Bakvägen är lera. Rojas går först, med lyktan skyddad under kappan.*

**Berättaren** · kvinna · **lugn** · `sjh_vag2` · medan man spelar

> Bloom carga a una criatura en las manos que han quebrado espinazos.
>
> *Bloom bär ett litet barn i de händer som har knäckt ryggrader.*

**Berättaren** · kvinna · **varm** · `sjh_vag3` · medan man spelar

> Con los dientes apretados. Con una lágrima en el rabillo del ojo que nadie finge ver.
>
> *Sammanbiten. Med en tår i ögonvrån som ingen låtsas se.*

**Berättaren** · kvinna · **lugn** · `sjh_vag4` · medan man spelar

> Takeda va detrás, callado como un fantasma. Un niño sobre cada hombro, en vez de uno en brazos.
>
> *Takeda går efter, tyst som en vålnad. Ett barn över var axel i stället för ett i famnen.*

**Berättaren** · kvinna · **varm** · `sjh_vag5` · medan man spelar

> Uno de los niños se ha dormido contra su cuello. Él, que nunca cambia el paso, camina más despacio.
>
> *Ett av barnen har somnat mot hans hals. Han som aldrig ändrar takt går långsammare.*

**Berättaren** · kvinna · **lugn** · `sjh_vag6` · medan man spelar

> Detrás de ellos otros han empezado a cargar: mujeres del pueblo, ancianos, heridos que sostienen a heridos.
>
> *Bakom dem har fler börjat bära: kvinnor från staden, gamla män, sårade som stöder sårade.*

**Berättaren** · kvinna · **allvarlig** · `sjh_vag7` · medan man spelar

> Los cañones del oeste han empezado a afinar la puntería.
>
> *Kanonerna i väster har börjat skjuta in sig.*

**Berättaren** · kvinna · **lugn** · `sjh_as1`

> Arriba, en la loma, esperan las carretas de bueyes. Bloom deja a la criatura en brazos de una mujer y se queda parado con las manos vacías.
>
> *Uppe på åsen väntar oxkärrorna. Bloom lägger barnet i en kvinnas famn och blir stående med tomma händer.*

**Berättaren** · kvinna · **ledsen** · `sjh_as2`

> Después baja otra vez. Quedan muchos.
>
> *Sedan går han ner igen. Det är många kvar.*

**Berättaren** · kvinna · **lugn** · `sjh_kok1`

> Tarde en la noche la sala está casi vacía. De la cocina llega ruido de loza.
>
> *Sent på kvällen är salen nästan tom. Från köket hörs porslin.*

**Berättaren** · kvinna · **lugn** · `sjh_kok2`

> La cabo Villalba ha encontrado las tazas de café del hospital. Las va tomando de a una.
>
> *Cabo Villalba har hittat lasarettets kaffekoppar. Hon tar dem en i taget.*

**Cabo Villalba (Åskstenen)** · kvinna · **rasande** · `sjh_kok3`

> ¡Argentinos! ¡Brasileños!
>
> *Argentinare! Brasilianare!*

**Cabo Villalba (Åskstenen)** · kvinna · **rasande** · `sjh_kok4`

> ¡Emperadores, presidentes, generales! ¡Al diablo con todos ustedes!
>
> *Kejsare, presidenter, generaler! Åt helvete med er, allihop!*

**Berättaren** · kvinna · **allvarlig** · `sjh_kok5`

> Los maldice a todos, una taza para cada uno.
>
> *Hon förbannar dem alla, en kopp för var och en.*

**Berättaren** · kvinna · **allvarlig** · `sjh_vagg`

> Cuando se acaban las tazas, golpea la pared. Una y otra vez.
>
> *När kopparna är slut slår hon i väggen. Om och om igen.*

**Berättaren** · kvinna · **ledsen** · `sjh_hand`

> Él no dice nada. Lo dice su cara: ya basta. Seguimos adelante.
>
> *Han säger ingenting. Hans ansikte säger det: det räcker nu. Vi går vidare.*

**Berättaren** · kvinna · **varm** · `sjh_kast`

> La rabia afloja. Ella se le echa al cuello.
>
> *Ilskan släpper. Hon kastar sig om honom.*

**Berättaren** · kvinna · **ledsen** · `sjh_famn1` · medan man spelar

> Los dedos se le clavan en la espalda. No quiere soltarlo.
>
> *Fingrarna kröks in i hans rygg. Hon vill inte släppa.*

**Berättaren** · kvinna · **ledsen** · `sjh_famn2` · medan man spelar

> Que él esté ahí parado es, en este momento, su única razón para existir.
>
> *Att han står där är just nu hennes enda anledning att finnas till.*

**Berättaren** · kvinna · **gråtfärdig** · `sjh_famn3` · medan man spelar

> Más pena de la que una persona común alcanza a sacar en diez vidas.
>
> *Mer sorg än en vanlig människa får ur sig på tio livstider.*

**Berättaren** · kvinna · **ledsen** · `sjh_efter`

> Lo suelta y se seca la cara con la manga. No le queda nada adentro.
>
> *Hon släpper taget och torkar ansiktet med ärmen. Det finns ingenting kvar i henne.*

**Berättaren** · kvinna · **allvarlig** · `sjh_ogon`

> En el rincón hay una niña pequeña. Lo ha visto todo, con los ojos muy abiertos.
>
> *I hörnet sitter en liten flicka. Hon har sett alltihop, med stora ögon.*

**Berättaren** · kvinna · **allvarlig** · `sjh_reser`

> Villalba la ve. Algo vuelve. Endereza la espalda.
>
> *Villalba ser henne. Något kommer tillbaka. Hon rätar på ryggen.*

**Berättaren** · kvinna · **varm** · `sjh_lyft1`

> Se acerca y levanta a la niña.
>
> *Hon går fram och lyfter upp flickan.*

**Cabo Villalba (Åskstenen)** · kvinna · **gråtfärdig** · `sjh_lofte1`

> Nunca más vas a sufrir una injusticia en toda tu vida.
>
> *Du kommer aldrig mer att drabbas av orättvisor i hela ditt liv.*

**Cabo Villalba (Åskstenen)** · kvinna · **bestämd** · `sjh_lofte2`

> Tendrá que ser sobre mi cadáver.
>
> *Det får ske över min döda kropp.*

**Cabo Villalba (Åskstenen)** · kvinna · **gråtfärdig** · `sjh_lofte3`

> Yo te voy a cuidar, pase lo que pase.
>
> *Jag tar hand om dig, vad som än händer.*

**Berättaren** · kvinna · **varm** · `sjh_lyft2`

> Después sigue adelante, con la niña en brazos.
>
> *Sedan går hon vidare, med flickan på armen.*

**Berättaren** · kvinna · **allvarlig** · `sjh_fange1`

> En el último catre hay un prisionero brasileño con la pierna entablillada. La mira y espera que lo dejen.
>
> *På den sista britsen ligger en brasiliansk fånge med benet i spjälor. Han ser på henne och väntar på att bli lämnad.*

**Berättaren** · kvinna · **allvarlig** · `sjh_fange2`

> Villalba, que hace un momento maldecía a todos los brasileños, se queda largo rato mirándolo.
>
> *Villalba, som nyss förbannade alla brasilianare, står länge och ser på honom.*

**Cabo Villalba (Åskstenen)** · kvinna · **varm** · `sjh_fange3`

> Tú también.
>
> *Du också.*

**Berättaren** · kvinna · **allvarlig** · `sjh_fange4`

> Envuelve a la niña en su casaca, se la acomoda en la cadera, pasa el brazo de él sobre sus hombros y lo levanta.
>
> *Hon sveper sin rock om flickan, sätter henne på höften, lägger hans arm över sina axlar och reser honom.*

**Berättaren** · kvinna · **allvarlig** · `sjh_port1`

> Es la última vuelta. Frente a la puerta de atrás hay una avanzada brasileña: cuatro hombres, empapados, con los fusiles en alto.
>
> *Det är sista vändan. Utanför bakdörren står en brasiliansk förtrupp: fyra man, genomblöta, med gevären höjda.*

**Den brasilianske sergeanten (sjukhuset)** · man · **ropar** · `sjh_alto`

> Alto! Ninguém passa!
>
> *Halt! Ingen kommer förbi!*

**Teniente Rojas (Åskstenen)** · man · **bestämd** · `sjh_rojas1`

> Fuera del camino.
>
> *Ur vägen.*

**Teniente Rojas (Åskstenen)** · man · **bestämd** · `sjh_rojas2`

> La injusticia ya ha ganado bastantes victorias en esta guerra. Esta no se la lleva.
>
> *Det orättvisa har vunnit tillräckligt många segrar i det här kriget. Det får inte den här.*

**Teniente Rojas (Åskstenen)** · man · **hotfull** · `sjh_rojas3`

> Pueden disparar. Pero sepan que jamás he peleado limpio un solo día, y no pienso empezar esta noche.
>
> *Ni kan skjuta. Men då ska ni veta att jag aldrig har slagits rent en enda dag, och jag tänker inte börja i kväll.*

**Berättaren** · kvinna · **lugn** · `sjh_port2`

> Nadie se mueve. La lluvia corre por el cañón del fusil del sargento.
>
> *Ingen rör sig. Regnet rinner längs pipan på sergeantens gevär.*

**Berättaren** · kvinna · **allvarlig** · `sjh_port3`

> Entonces la ven: la pequeña cabo en mangas de camisa, con una criatura en la cadera, y sobre sus hombros un hombre con la casaca azul de ellos.
>
> *Då ser de henne: den lilla korpralen i skjortärmarna, med ett barn på höften, och över hennes axlar en man i deras egen blå rock.*

**Den brasilianske fången (sjukhuset)** · man · **angelägen** · `sjh_fangen`

> Deixe-os passar, sargento. Ela me carregou.
>
> *Låt dem gå, sergeant. Hon bar mig.*

**Berättaren** · kvinna · **varm** · `sjh_port4`

> El sargento baja el fusil. Uno de los otros se quita la gorra.
>
> *Sergeanten sänker geväret. En av de andra tar av sig mössan.*

**Berättaren** · kvinna · **varm** · `sjh_port5`

> Se hacen a un lado, y nadie dice nada.
>
> *De går åt sidan, och ingen säger något.*

**Berättaren** · kvinna · **allvarlig** · `sjh_lager1`

> Una hora después, en el campamento brasileño.
>
> *En timme senare, i det brasilianska lägret.*

**Den brasilianske sergeanten (sjukhuset)** · man · **trött** · `sjh_lager2`

> El hospital estaba vacío, senhor capitão. Allí no hace falta que vaya nadie.
>
> *Sjukhuset var tomt, senhor capitão. Dit behöver ingen gå.*

**Den brasilianske sergeanten (sjukhuset)** · man · **bestämd** · `sjh_lager3`

> Al sur del pueblo hay una loma desierta. Ahí deberíamos atrincherarnos. Ahí difícilmente encontremos resistencia.
>
> *Söder om staden finns en öde kulle. Där borde vi gräva ner oss. Där stöter vi knappast på något motstånd.*

**Berättaren** · kvinna · **allvarlig** · `sjh_lager4`

> Le mintieron a su jefe.
>
> *De ljög för sitt befäl.*

**Berättaren** · kvinna · **varm** · `sjh_tom`

> Al día siguiente, cuando cayó la ciudad, era verdad.
>
> *Nästa dag, när staden föll, var det sant.*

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

> Rojas vuelve con una piedra envuelta en un poncho y una mirada que no invita a preguntar. Los artilleros de Humaitá aseguran después que los cañones suenan distinto.
>
> *Rojas kommer tillbaka med en sten inlindad i en poncho och en blick som inte bjuder in till frågor. Artilleristerna i Humaitá påstår efteråt att kanonerna låter annorlunda.*

**Berättaren** · kvinna · **ledsen** · `uppdrag_templet_misslyckat`

> La patrulla vuelve sin la piedra y no quiere hablar de lo que vio. Tamói solo asiente, como si lo hubiera esperado.
>
> *Patrullen kommer tillbaka utan stenen och vill inte tala om vad de såg. Tamói nickar bara, som om han hade väntat sig det.*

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

> Tres noches después el campamento está medio vacío. Los jinetes se han vuelto a casa en grupos de diez y de veinte, y ningún oficial se atreve a detenerlos.
>
> *Tre nätter senare är lägret halvtomt. Ryttarna har ridit hem i grupper om tio och tjugo, och ingen officer vågar stoppa dem.*

**Berättaren** · kvinna · **ledsen** · `uppdrag_urquiza_misslyckat`

> Reconocen a la tropa de élite, que tiene que cabalgar para salvar la vida. Los jinetes de Urquiza marchan, descontentos pero en orden.
>
> *Elitstyrkan blir igenkänd och får rida för livet. Urquizas ryttare marscherar, missnöjda men i ordning.*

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

> Rojas encuentra a la patrulla al amanecer, ilesa y muy callada. Lo que pasó en el monte no lo cuenta nunca, pero desde esa noche siempre hay un poco de tabaco sobre un tocón fuera del campamento.
>
> *Rojas hittar patrullen i gryningen, oskadd och mycket tyst. Vad som hände i skogen berättar han aldrig, men sedan den natten ligger det alltid lite tobak på en stubbe utanför lägret.*

**Berättaren** · kvinna · **ledsen** · `uppdrag_pombero_misslyckat`

> Rojas sale del monte solo, sin sombrero y con las costillas rotas. La patrulla encuentra sola el camino a casa dos días después. Ninguno quiere hablar del asunto.
>
> *Rojas kommer ut ur skogen ensam, utan hatt och med brutna revben. Patrullen hittar hem själv två dagar senare. Ingen av dem vill tala om saken.*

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

> La tropa de élite cabalga con los montoneros durante seis semanas. Cuando vuelve, Mitre ha tenido que sacar regimientos del frente, y en Buenos Aires los diarios hablan de paz.
>
> *Elitstyrkan rider med montoneros i sex veckor. När de kommer tillbaka har Mitre fått dra regementen från fronten, och i Buenos Aires talar tidningarna om fred.*

**Berättaren** · kvinna · **ledsen** · `uppdrag_pampan_misslyckat`

> Aplastan la rebelión antes de que llegue la tropa de élite. Dan la vuelta en el río y cabalgan a casa con las manos vacías.
>
> *Upproret slås ner innan elitstyrkan hinner fram. De vänder vid floden och rider hem med oförrättat ärende.*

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

> Detrás de la imprenta esperan siete personas y un farol. Nadie dice su nombre. Cuando te vas de ahí, llevas tres argumentos, dos direcciones y la sensación de que esto es más grande de lo que creías.
>
> *Bakom tryckeriet väntar sju personer och en lykta. Ingen säger sitt namn. När du går därifrån har du fått tre argument, två adresser och en känsla av att det här är större än du trodde.*

**Berättaren** · kvinna · **ledsen** · `uppdrag_lappar_misslyckat`

> Alguien avisó a la policía. Ves los faroles a tiempo y pasas de largo como si fueras a otra parte. Los papeles dejan de llegar por un tiempo.
>
> *Någon har varnat polisen. Du ser lyktorna i tid och går förbi som om du vore på väg någon annanstans. Lapparna slutar komma en tid.*

**Berättaren** · kvinna · **varm** · `uppdrag_lappar_spelat`

> Un impresor, una mujer en la plaza y un teniente en el portón. Ninguno de ellos sabe cómo se llaman los otros.
>
> *En tryckare, en kvinna på torget och en löjtnant vid porten. Ingen av dem vet vad de andra heter.*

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

> El estruendo se oye hasta Humaitá. Cuando Barrios ataca al amanecer, la mitad de la artillería aliada está sin pólvora.
>
> *Smällen hörs ända till Humaitá. När Barrios anfaller i gryningen står halva det allierade artilleriet utan krut.*

**Berättaren** · kvinna · **ledsen** · `uppdrag_krut_misslyckat`

> Un centinela tose en el momento equivocado. Villalba trae a todos de vuelta, pero el polvorín sigue en pie.
>
> *En vakt hostar vid fel tillfälle. Villalba får med sig alla hem, men förrådet står kvar.*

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

> Las cargas están en su lugar antes del alba, secas y bien escondidas.
>
> *Laddningarna ligger på plats före gryningen, torra och väl gömda.*

**Berättaren** · kvinna · **ledsen** · `uppdrag_bron_misslyckat`

> La lluvia llega antes que la mecha. La pólvora está mojada cuando los brasileños alcanzan el puente.
>
> *Regnet kommer före stubintråden. Krutet är blött när brasilianarna når bron.*

**Berättaren** · kvinna · **varm** · `uppdrag_bron_spelat`

> Fue como tú elegiste junto al arroyo.
>
> *Det blev som du valde vid bäcken.*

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

> La mitad de lo que dice es invento. La otra mitad son tres nombres de la guardia del palacio, y los tres son ciertos.
>
> *Hälften av det han säger är påhitt. Den andra hälften är tre namn i palatsvakten, och alla tre stämmer.*

**Berättaren** · kvinna · **ledsen** · `uppdrag_typen_misslyckat`

> Se lleva la yerba y desaparece en el barco de la mañana. Los nombres que te dio son de dos muertos y un caballo.
>
> *Han tar yerban och försvinner med morgonbåten. Namnen han gav dig tillhör två döda och en häst.*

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

> La carta cambia de manos cuatro veces: una lavandera, un capellán, un ayudante que finge no ver. La quinta mano es la del mariscal.
>
> *Brevet byter händer fyra gånger: en tvätterska, en fältpräst, en adjutant som låtsas att han inte ser. Den femte handen är marskalkens.*

**Berättaren** · kvinna · **ledsen** · `uppdrag_brevet_misslyckat`

> Al correo lo detienen en el tercer puesto. Las listas van a parar a un cajón, en poder de un oficial que nunca las lee.
>
> *Kuriren grips vid den tredje posteringen. Listorna hamnar i en låda hos en officer som aldrig läser dem.*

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

> Sin combate, sin música. Solo la lluvia, los pasos en el barro y los cañones que se acercan. Rojas va primero y muestra el camino. Bloom carga a una criatura en las manos que han quebrado espinazos, con los dientes apretados, con una lágrima en el rabillo del ojo que nadie finge ver. Cuando la última camilla cruza la loma, se queda un momento parado con las manos vacías.
>
> *Ingen strid, ingen musik. Bara regnet, stegen i leran och kanonerna som kommer närmare. Rojas går först och visar vägen. Bloom bär ett litet barn i de händer som har knäckt ryggrader, sammanbiten, med en tår i ögonvrån som ingen låtsas se. När den sista båren är över åsen står han kvar en stund med tomma händer.*

**Berättaren** · kvinna · **ledsen** · `uppdrag_sjukhuset_misslyckat`

> Alcanzan a sacar a la mayoría. No a todos. Bloom no dice nada en el camino de vuelta, y nadie pregunta.
>
> *De hinner bära ut de flesta. Inte alla. Bloom säger ingenting på vägen tillbaka, och ingen frågar.*

**Berättaren** · kvinna · **varm** · `uppdrag_sjukhuset_spelat`

> Antes del alba la última carreta ha cruzado la loma. En Piribebuy queda vacío un galpón largo con techo de paja.
>
> *Före gryningen är den sista kärran över åsen. I Piribebuy står en lång lada med halmtak tom.*

## Samtalet: Yataytí Corá

**Berättaren** · kvinna · **lugn** · `mitre_intro1`

> Doce de septiembre de mil ochocientos sesenta y seis, en un palmar entre las líneas. Mitre llega a caballo, con levita sencilla y sombrero viejo. López viste uniforme de gala y un poncho escarlata.
>
> *12 september 1866, i en palmlund mellan linjerna. Mitre kommer ridande i enkel rock och gammal hatt. López bär paraduniform och en scharlakansröd poncho.*

**Berättaren** · kvinna · **lugn** · `mitre_intro2`

> Al lado de Mitre cabalga Venancio Flores, el jefe del Uruguay. Van a hablar durante cinco horas, y eres tú quien decide cómo plantea las cosas el mariscal.
>
> *Vid Mitres sida rider Venancio Flores, Uruguays ledare. Ni ska tala i fem timmar, och det är du som bestämmer hur marskalken lägger fram saken.*

**Berättaren** · kvinna · **lugn** · `mitre_oppning_f`

> Mitre desmonta, saluda con dos dedos en el ala del sombrero y enciende un cigarro. Flores se queda en la montura, un poco apartado.
>
> *Mitre sitter av, hälsar med två fingrar mot hattbrättet och tänder en cigarr. Flores stannar kvar i sadeln en bit bort.*

**Bartolomé Mitre (Argentinas president)** · man · **lugn** · `mitre_oppning`

> Usted ha pedido esta conversación, mariscal. Lo escucho.
>
> *Ni har bett om det här samtalet, marskalk Jag lyssnar.*

**Berättaren** · kvinna · **lugn** · `mitre_lage0`

> Flores desmonta y saluda apenas. Mira a López como a un caballo que no piensa comprar.
>
> *Flores sitter av och hälsar kort. Han ser på López som på en häst han inte tänker köpa.*

**Berättaren** · kvinna · **lugn** · `mitre_0_0b`

> A Flores se le pone blanca la nariz, contesta algo sobre bandidos y se va al galope. Mitre lo sigue con la mirada y suspira. Después acerca una silla. Ahora están solos.
>
> *Flores blir vit om näsan, svarar något om banditer och rider därifrån i galopp. Mitre ser efter honom och suckar. Sedan drar han fram en stol. Nu är ni ensamma.*

**Berättaren** · kvinna · **lugn** · `mitre_0_1b`

> Flores se encoge de hombros. De todos modos no tiene nada que decirle a un hombre al que piensa derrocar. Se aleja al paso, y Mitre te hace un gesto breve con la cabeza, como a un hombre que sabe comportarse.
>
> *Flores rycker på axlarna. Han har ändå inget att säga till en man han tänker störta. Han rider bort i skritt, och Mitre nickar kort åt dig, som åt en man som kan uppföra sig.*

**Berättaren** · kvinna · **lugn** · `mitre_0_2b`

> Flores se queda un momento, incómodo. Después murmura algo sobre sus líneas y se va. Mitre levanta una ceja, pero no dice nada.
>
> *Flores står kvar en stund, obekväm. Sedan mumlar han något om sina linjer och rider bort. Mitre höjer ett ögonbryn men säger ingenting.*

**Berättaren** · kvinna · **lugn** · `mitre_lage1`

> Mitre enciende un cigarro y espera. Eres tú quien ha pedido la conversación. ¿Por dónde empiezas?
>
> *Mitre tänder en cigarr och väntar. Det är du som har bett om samtalet. Var börjar du?*

**Berättaren** · kvinna · **lugn** · `mitre_1_0m_f`

> Mitre asiente despacio. Él también ha escrito cartas a las madres.
>
> *Mitre nickar långsamt. Han har också skrivit brev till mödrar.*

**Bartolomé Mitre (Argentinas president)** · man · **trött** · `mitre_1_0m`

> Es cierto. Pero eso lo hemos sabido todo el tiempo, usted y yo.
>
> *Det är sant Men det har vi vetat hela tiden, ni och jag.*

**Berättaren** · kvinna · **lugn** · `mitre_1_1m_f`

> El cigarro se detiene a mitad de camino hacia la boca.
>
> *Cigarren stannar halvvägs till munnen.*

**Bartolomé Mitre (Argentinas president)** · man · **ledsen** · `mitre_1_1m`

> Ha contado mis muertos. Yo también. Sé sus nombres.
>
> *Ni har räknat mina döda Det har jag också. Jag kan deras namn.*

**Berättaren** · kvinna · **lugn** · `mitre_1_2m_f`

> Mitre mira hacia sus propias líneas. Esto ya lo ha oído antes, y ya lo ha contestado antes.
>
> *Mitre ser bort mot sina egna linjer. Det här har han hört förut, och svarat på förut.*

**Bartolomé Mitre (Argentinas president)** · man · **irriterad** · `mitre_1_2m`

> Fueron ustedes quienes tomaron Corrientes, mariscal.
>
> *Det var ni som tog Corrientes, marskalk.*

**Bartolomé Mitre (Argentinas president)** · man · **allvarlig** · `mitre_l2`

> Antes de que diga más, debe saber una cosa. Hay un papel con mi firma. Ha salido en los periódicos ingleses, así que seguramente lo ha leído.
>
> *Innan ni säger mer bör ni veta en sak. Det finns ett papper med min namnteckning på. Det har stått i de engelska tidningarna, så ni har säkert läst det.*

**Berättaren** · kvinna · **lugn** · `mitre_l2_e`

> No dice lo que hay escrito en ella.
>
> *Han säger inte vad som står i det.*

**Francisco Solano López (marskalken)** · man · **hotfull** · `mitre_2_0d`

> Los papeles se pueden romper. Ya ha pasado antes junto a este río.
>
> *Papper kan rivas. Det har hänt förr vid den här floden.*

**Bartolomé Mitre (Argentinas president)** · man · **likgiltig** · `mitre_2_0m`

> No por mí.
>
> *Inte av mig*

**Berättaren** · kvinna · **lugn** · `mitre_2_0m_e`

> Pero mira por encima del hombro, como para ver quién escucha.
>
> *Men han ser sig om över axeln, som för att se vem som lyssnar.*

**Francisco Solano López (marskalken)** · man · **varm** · `mitre_2_1d`

> No le pido que rompa nada. Le pregunto qué cree usted mismo, usted que tiene que vivir con la guerra.
>
> *Jag ber er inte riva något. Jag frågar vad ni själv tror, ni som måste leva med kriget.*

**Berättaren** · kvinna · **lugn** · `mitre_2_1m_f`

> Mitre te observa largo rato.
>
> *Mitre betraktar dig länge.*

**Bartolomé Mitre (Argentinas president)** · man · **förvånad** · `mitre_2_1m`

> Esa fue una pregunta poco común en un hombre con uniforme de gala.
>
> *Det var en ovanlig fråga från en man i paraduniform*

**Berättaren** · kvinna · **lugn** · `mitre_2_1m_e`

> Se acomoda mejor en la silla.
>
> *Han sätter sig bekvämare.*

**Francisco Solano López (marskalken)** · man · **spydig** · `mitre_2_2d`

> ¿Quién escribió ese papel, usted o el emperador?
>
> *Vem skrev det pappret, ni eller kejsaren?*

**Berättaren** · kvinna · **lugn** · `mitre_2_2m_f`

> Le tiembla la comisura de la boca.
>
> *Det rycker i mungipan.*

**Bartolomé Mitre (Argentinas president)** · man · **spydig** · `mitre_2_2m`

> Lo escribimos juntos. Pero es verdad que la tinta era suya.
>
> *Vi skrev det tillsammans Men det är sant att bläcket var hans.*

**Berättaren** · kvinna · **lugn** · `mitre_lage3`

> El sol está alto. Un ordenanza trae coñac y dos copas. ¿De qué hablas ahora?
>
> *Solen står högt. En ordonnans ställer fram konjak och två glas. Vad talar du om nu?*

**Bartolomé Mitre (Argentinas president)** · man · **misstänksam** · `mitre_3_0m`

> Está usted bien informado. Cada regimiento que tengo aquí hace falta allá en casa.
>
> *Ni är väl underrättad Varje regemente jag har här saknas där hemma.*

**Berättaren** · kvinna · **lugn** · `mitre_3_0m_e`

> No toca la copa.
>
> *Han rör inte glaset.*

**Berättaren** · kvinna · **lugn** · `mitre_3_1m_f`

> Mitre hace girar la copa entre los dedos.
>
> *Mitre vrider glaset mellan fingrarna.*

**Bartolomé Mitre (Argentinas president)** · man · **trött** · `mitre_3_1m`

> El Brasil paga, y el que paga manda. ¿No cree que ya he pensado en eso?
>
> *Brasilien betalar, och den som betalar bestämmer Tror ni inte att jag har tänkt den tanken?*

**Bartolomé Mitre (Argentinas president)** · man · **likgiltig** · `mitre_3_2m`

> Tuyutí.
>
> *Tuyutí*

**Berättaren** · kvinna · **lugn** · `mitre_3_2m_e`

> No necesita decir más.
>
> *Han behöver inte säga mer.*

**Bartolomé Mitre (Argentinas president)** · man · **spydig** · `mitre_3_3m`

> Mariscal, he traducido a Dante. Reconozco un verso bonito cuando lo oigo.
>
> *Marskalk jag har översatt Dante. Jag känner igen en vacker vers när jag hör den.*

**Berättaren** · kvinna · **lugn** · `mitre_lage4`

> Las sombras se han alargado. Mitre pregunta qué es lo que de verdad tienes para ofrecer.
>
> *Skuggorna har blivit långa. Mitre frågar vad du egentligen har att erbjuda.*

**Berättaren** · kvinna · **lugn** · `mitre_4_0m_f`

> Mitre se inclina hacia adelante. Es la primera vez que alguien menciona algo concreto.
>
> *Mitre lutar sig fram. Det här är första gången någon nämner något konkret.*

**Bartolomé Mitre (Argentinas president)** · man · **hoppfull** · `mitre_4_0m`

> El día que... Elige bien sus palabras.
>
> *Den dag Ni väljer era ord väl.*

**Francisco Solano López (marskalken)** · man · **allvarlig** · `mitre_4_1d`

> Usted escribe historia, general. ¿Qué dirá la suya sobre esta guerra?
>
> *Ni skriver historia, general. Vad kommer det att stå i er egen om det här kriget?*

**Berättaren** · kvinna · **lugn** · `mitre_4_1m_f`

> Hay un silencio largo.
>
> *Det blir tyst länge.*

**Bartolomé Mitre (Argentinas president)** · man · **ledsen** · `mitre_4_1m`

> Que dije que estaríamos en Asunción en tres meses. Eso quedará. Ojalá quedara algo más.
>
> *Att jag sa att vi skulle vara i Asunción på tre månader Det kommer att stå. Jag önskar att det stod något mer.*

**Berättaren** · kvinna · **lugn** · `mitre_4_2m_f`

> Mitre abre las manos.
>
> *Mitre slår ut med händerna.*

**Bartolomé Mitre (Argentinas president)** · man · **irriterad** · `mitre_4_2m`

> Entonces hemos tomado coñac para nada.
>
> *Då har vi druckit konjak i onödan.*

**Berättaren** · kvinna · **lugn** · `mitre_l5_f`

> Mitre se ha levantado y da unos pasos entre las palmeras. Cuando se vuelve, su voz es más baja.
>
> *Mitre har rest sig och går några steg bland palmerna. När han vänder sig om är rösten lägre.*

**Bartolomé Mitre (Argentinas president)** · man · **varm** · `mitre_l5`

> Si la decisión fuera solo mía, usted y yo podríamos haber terminado antes de Navidad.
>
> *Om det bara vore min sak att avgöra skulle ni och jag kunna vara klara före jul.*

**Francisco Solano López (marskalken)** · man · **angelägen** · `mitre_5_0d`

> Dígalo en voz alta, entonces. Deme su mano en que la Argentina depone las armas.
>
> *Säg det högt då. Ge mig er hand på att Argentina lägger ner vapnen.*

**Berättaren** · kvinna · **lugn** · `mitre_5_0m_f`

> Mitre mira tu mano tendida. Mira hacia las líneas, donde están las banderas brasileñas. Después la estrecha.
>
> *Mitre ser på din utsträckta hand. Han ser bort mot linjerna, där de brasilianska fanorna står. Sedan tar han den.*

**Bartolomé Mitre (Argentinas president)** · man · **allvarlig** · `mitre_5_0m`

> Tiene mi palabra.
>
> *Ni har mitt ord*

**Berättaren** · kvinna · **lugn** · `mitre_5_0m_e`

> Es lo más hermoso que has oído en dos años.
>
> *Det är det vackraste du har hört på två år.*

**Francisco Solano López (marskalken)** · man · **lugn** · `mitre_5_1d`

> No le pido ninguna promesa. Lleve esto a los suyos, y haga lo que pueda.
>
> *Jag begär inget löfte av er. Ta med er det här till era egna, och gör vad ni kan.*

**Berättaren** · kvinna · **lugn** · `mitre_5_1m_f`

> Mitre suelta el aire, como un hombre que se ha librado de una pregunta que temía.
>
> *Mitre andas ut, som en man som har sluppit en fråga han fruktade.*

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

> Mitre se pone rígido.
>
> *Mitre stelnar.*

**Berättaren** · kvinna · **lugn** · `mitre_lage6`

> Mitre mira el sol y después su reloj. La conversación se acerca al final, y él no ha dicho nada que no hubiera podido decir delante de sus aliados.
>
> *Mitre ser på solen och sedan på sin klocka. Samtalet går mot sitt slut, och han har inte sagt något som han inte kunde ha sagt inför sina allierade.*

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

> Casi con una sonrisa.
>
> *Nästan med ett leende.*

**Francisco Solano López (marskalken)** · man · **hotfull** · `mitre_6_2d`

> Entonces nos veremos en el campo de batalla.
>
> *Då ses vi på slagfältet.*

**Bartolomé Mitre (Argentinas president)** · man · **ledsen** · `mitre_6_2m`

> Así será. Eso es lo triste.
>
> *Det gör vi Det är det sorgliga.*

**Berättaren** · kvinna · **lugn** · `mitre_lage7`

> Han pasado cinco horas. Los ordenanzas traen los caballos.
>
> *Fem timmar har gått. Ordonnanserna leder fram hästarna.*

**Berättaren** · kvinna · **lugn** · `mitre_7_0b`

> Intercambian las fustas y beben una última copa. Mitre se lleva una caja de cigarros paraguayos.
>
> *Ni byter ridspön och dricker ett sista glas. Mitre får en ask paraguayanska cigarrer med sig.*

**Berättaren** · kvinna · **lugn** · `mitre_7_1b`

> Durante media hora son dos caballeros cultos en un palmar, y nada más.
>
> *I en halvtimme är ni två bildade herrar i en palmlund, och inget annat.*

**Berättaren** · kvinna · **lugn** · `mitre_7_2m_f`

> Mitre monta.
>
> *Mitre sitter upp.*

**Bartolomé Mitre (Argentinas president)** · man · **arg** · `mitre_7_2m`

> No acepto ultimátums en mi propia guerra.
>
> *Jag tar inte emot ultimatum i mitt eget krig*

**Berättaren** · kvinna · **lugn** · `mitre_7_2m_e`

> Y se va.
>
> *Och rider.*

## Samtalet: Fred med Argentina

**Berättaren** · kvinna · **lugn** · `fred_intro1`

> Diciembre de mil ochocientos sesenta y seis. El mismo palmar, pero ahora la lluvia cuelga de las copas. El ejército aliado yace vencido frente a Curupayty, y en las provincias hay rebeldes cabalgando contra Buenos Aires.
>
> *December 1866. Samma palmlund, men nu hänger regnet i kronorna. Den allierade armén ligger slagen framför Curupayty, och i provinserna rider upprorsmän mot Buenos Aires.*

**Berättaren** · kvinna · **lugn** · `fred_intro2`

> Esta vez Mitre viene solo, con poderes de su Congreso para negociar por la Argentina. Sobre la mesa, entre ustedes, hay tres cosas que puedes dar. La pregunta es cuánto puede costar la paz.
>
> *Den här gången kommer Mitre ensam, med fullmakt från sin kongress att förhandla för Argentina. På bordet mellan er ligger tre saker du kan ge. Frågan är vad freden får kosta.*

**Berättaren** · kvinna · **lugn** · `fred_intro3`

> El mariscal te ha dicho una cosa esta noche: después de Curupayty puede irse como vencedor, si el país queda entero. Mañana quizá piense distinto.
>
> *Marskalken har sagt en sak till dig i natt: efter Curupayty kan han gå som segrare, om landet får vara helt. I morgon tänker han kanske annorlunda.*

**Berättaren** · kvinna · **lugn** · `fred_oppning_b`

> Mitre tiene los hombros mojados y no se ha molestado en sacudir el sombrero. Deja una carpeta sobre la mesa y se sienta sin esperar que lo inviten.
>
> *Mitre är blöt om axlarna och har inte brytt sig om att borsta av hatten. Han lägger en mapp på bordet och sätter sig utan att vänta på att bli bjuden.*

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

> Mitre levanta la vista. No era la respuesta que esperaba.
>
> *Mitre ser upp. Det var inte det svar han hade väntat sig.*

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

> Mitre asiente y espera más. No viene nada más.
>
> *Mitre nickar och väntar på mer. Det kommer inget mer.*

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

> Mitre sonríe por primera vez.
>
> *Mitre ler för första gången.*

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

> Mitre pone la mano sobre los papeles.
>
> *Mitre lägger handen på pappren.*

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

> Mitre anota algo en el margen.
>
> *Mitre antecknar något i marginalen.*

**Bartolomé Mitre (Argentinas president)** · man · **glad** · `fred_3_1m`

> Esa frase pienso robársela.
>
> *Den meningen tänker jag stjäla*

**Officeren (spelaren)** · man · **hotfull** · `fred_3_2d`

> Cuídese, general.
>
> *Akta er, general.*

**Berättaren** · kvinna · **lugn** · `fred_3_2b`

> Mitre deja la pluma y te mira hasta que desearías haberte callado.
>
> *Mitre lägger ner pennan och ser på dig tills du önskar att du hade tigit.*

## Samtalet: Yataytí Corá

**Berättaren** · kvinna · **allvarlig** · `mitre_slut_lofte1`

> Se despiden como amigos. Mitre vuelve a casa con una promesa que no tenía derecho a dar, y en Yataytí Corá hay más oídos que palmeras.
>
> *Ni skiljs som vänner. Mitre rider hem med ett löfte som han inte hade rätt att ge, och i Yataytí Corá finns det fler öron än palmer.*

**Berättaren** · kvinna · **allvarlig** · `mitre_slut_lofte2`

> El papel del que hablaba era el tratado de la alianza. En su artículo sexto, los tres aliados prometen no firmar jamás la paz por separado. Cuando lograste que prometiera la paz, lograste que rompiera su palabra con el Brasil y con el Uruguay.
>
> *Pappret han talade om var alliansens fördrag. I dess sjätte artikel lovar de tre allierade att aldrig sluta fred var för sig. När du fick honom att lova fred fick du honom att bryta sitt ord till Brasilien och Uruguay.*

**Berättaren** · kvinna · **allvarlig** · `mitre_slut_lofte3`

> Eso no pasa inadvertido.
>
> *Det går inte obemärkt förbi.*

**Berättaren** · kvinna · **hoppfull** · `mitre_slut_vill1`

> Mitre no promete nada. No puede: en el tratado de la alianza ha jurado no firmar jamás la paz por su cuenta.
>
> *Mitre lovar ingenting. Han kan inte: i alliansens fördrag har han svurit att aldrig sluta fred på egen hand.*

**Berättaren** · kvinna · **hoppfull** · `mitre_slut_vill2`

> Pero en las cartas a Buenos Aires escribe más de lo que dijo en el palmar, y su vicepresidente las lee dos veces. Si la guerra le da un motivo, ahora sabes que quiere.
>
> *Men i breven hem till Buenos Aires skriver han mer än han sa i palmlunden, och hans vicepresident läser dem två gånger. Om kriget ger honom en anledning vet du nu att han vill.*

**Berättaren** · kvinna · **allvarlig** · `mitre_slut_inget1`

> La conversación es amable y no lleva a ninguna parte, como en la historia. Mitre vuelve a casa tan atado a su tratado como vino.
>
> *Samtalet är vänligt och leder ingenstans, som i historien. Mitre rider hem lika bunden av sitt fördrag som han kom.*

**Berättaren** · kvinna · **allvarlig** · `mitre_slut_inget2`

> Diez días después, los aliados asaltan Curupayty.
>
> *Tio dagar senare stormar de allierade Curupayty.*

## Samtalet: Natten i tältet

**Berättaren** · kvinna · **lugn** · `talt_intro1`

> Paso Pucú, septiembre de mil ochocientos sesenta y siete. El inglés Gould ha presentado su propuesta: la paz, y el mariscal se va a Europa. Mañana López dará su respuesta.
>
> *Paso Pucú, september 1867. Engelsmannen Gould har lagt fram sitt förslag: fred, och marskalken reser till Europa. I morgon ska López svara.*

**Berättaren** · kvinna · **lugn** · `talt_intro2`

> No se va a ir. Eso ya lo sabes. Pero esta noche está despierto, y habla con quien pregunta bien. Lo que logres que diga te lo llevas contigo, y vas a oír lo que contesta.
>
> *Han kommer inte att gå. Det vet du redan. Men i natt är han vaken, och han talar med den som frågar rätt. Det du får honom att säga bär du med dig, och du får höra vad han svarar.*

**Berättaren** · kvinna · **lugn** · `talt_intro3`

> Sobre la mesa arde una vela. Cuando se consuma, la noche habrá terminado.
>
> *På bordet brinner ett ljus. När det har brunnit ner är natten slut.*

**Berättaren** · kvinna · **lugn** · `talt_oppning_f`

> López está en mangas de camisa, con la casaca del uniforme sobre los hombros. Tiene delante los papeles de Gould, y no los ha tocado.
>
> *López sitter i skjortärmarna med uniformsrocken över axlarna. Framför honom ligger Goulds papper, och han har inte rört dem.*

**Francisco Solano López (marskalken)** · man · **trött** · `talt_oppning`

> Tú también. Siéntate, entonces.
>
> *Du också Sätt dig då.*

**Berättaren** · kvinna · **lugn** · `talt_oppning_e`

> Sin levantar la vista.
>
> *Utan att se upp.*

**Francisco Solano López (marskalken)** · man · **varm** · `talt_far_l`

> Él mandó medir cada vara. A los ingleses se les pagó en plata, el mismo día. No pedimos prestado ni un centavo. Cuando la primera locomotora llegó a Trinidad, él estaba bajo la lluvia sin sombrero.
>
> *Han lät mäta upp varenda vara av den själv Engelsmännen fick betalt i silver, på dagen. Inte ett öre lånade vi. När det första loket kom till Trinidad stod han i regnet utan hatt.*

**Berättaren** · kvinna · **lugn** · `talt_far_l_e`

> Dice López, y algo en la cara se le afloja. Te sirve una copa a ti también.
>
> *Säger López, och något i ansiktet lossnar. Han häller upp ett glas åt dig också.*

**Francisco Solano López (marskalken)** · man · **stolt** · `talt_paris_l`

> La guardia del emperador en el Campo de Marte. Sesenta mil hombres moviéndose como uno solo. Y una cosa más: que solo empezaron a contar con nosotros cuando les compré cañones. Yo tenía veintisiete años. Creía que todo se podía traer a casa en cajones.
>
> *Kejsarens garde på Marsfältet Sextiotusen man som rörde sig som en enda. Och en sak till: att de räknade med oss först när jag köpte kanoner av dem. Jag var tjugosju år. Jag trodde att allt gick att köpa hem i lådor.*

**Berättaren** · kvinna · **lugn** · `talt_paris_l_e`

> Casi sonríe.
>
> *Han ler nästan.*

**Berättaren** · kvinna · **lugn** · `talt_fordraget_l_f`

> Golpea la mesa con la palma, y la vela salta.
>
> *Han slår handflatan i bordet så att ljuset hoppar.*

**Francisco Solano López (marskalken)** · man · **arg** · `talt_fordraget_l`

> ¡Ahí está, negro sobre blanco, en sus propios periódicos! Misiones para uno, todo al norte del Apa para el otro. ¡Y a eso le llaman liberar al Paraguay de mí!
>
> *Där står det, svart på vitt, i deras egna tidningar! Misiones till den ene, allt norr om Apa till den andre. Och det kallar de att befria Paraguay från mig.*

**Berättaren** · kvinna · **lugn** · `talt_fordraget_l_e`

> Ahora está encendido, y habla largo rato.
>
> *Han är varm nu, och han talar länge.*

**Berättaren** · kvinna · **lugn** · `talt_vakten_l_f`

> Esperas que no lo sepa.
>
> *Du väntar dig att han inte ska veta.*

**Francisco Solano López (marskalken)** · man · **varm** · `talt_vakten_l`

> José Mongelós. De Villarrica. Su hermano cayó en Tuyutí, y él anda descalzo desde mayo. ¿Crees que no sé quiénes son?
>
> *José Mongelós Från Villarrica. Hans bror stupade vid Tuyutí, och själv har han gått barfota sedan i maj. Tror du att jag inte vet vilka de är?*

**Berättaren** · kvinna · **lugn** · `talt_vakten_l_e`

> Dice López. Mira la lona de la carpa, hacia donde está el centinela.
>
> *Säger López. Han ser på tältduken, åt det håll där vakten står.*

**Officeren (spelaren)** · man · **allvarlig** · `talt_arv_d`

> Usted heredó el país de su padre. ¿Quién lo hereda de usted, si cae mañana?
>
> *Ni ärvde landet av er far. Vem ärver det av er, om ni stupar i morgon?*

**Berättaren** · kvinna · **lugn** · `talt_arv_l_f`

> Se queda callado un momento.
>
> *Han är tyst en stund.*

**Francisco Solano López (marskalken)** · man · **ledsen** · `talt_arv_l`

> Mi hijo tiene doce años. Así que será quien elija el ejército. Un país necesita una mano, no cien. Eso lo sabía mi padre, y lo sabe cualquier campesino que haya manejado una yunta de bueyes.
>
> *Min son är tolv år Så det blir väl den som armén väljer. Ett land behöver en hand, inte hundra. Det visste min far, och det vet varenda bonde som har kört ett oxspann.*

**Berättaren** · kvinna · **lugn** · `talt_arv_l_e`

> Después se endereza.
>
> *Sedan rätar han på sig.*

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

> Dice López. Lo piensa, más tiempo que de costumbre.
>
> *Säger López. Han tänker efter, längre än han brukar.*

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

> Cortante. Pero no te mira cuando lo dice.
>
> *Skarpt. Men han ser inte på dig när han säger det.*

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

> Dice López. Lo dice como si ya lo hubiera dicho antes, para sí mismo.
>
> *Säger López. Han säger det som om han hade sagt det förr, till sig själv.*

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

> Se calla.
>
> *Han tystnar.*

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

> La llama tiembla con el aire de su respiración.
>
> *Lågan fladdrar i draget från hans andetag.*

**Francisco Solano López (marskalken)** · man · **misstänksam** · `talt_folket_l`

> Ellas entregan sus joyas voluntariamente. Está en el periódico, nombre por nombre. Quieres decir que no tenían elección. Dilo, entonces.
>
> *De skänker sina smycken frivilligt Det står i tidningen, namn för namn. Du menar att de inte hade något val. Säg det då.*

**Berättaren** · kvinna · **lugn** · `talt_folket_l_e`

> Te mira largo rato.
>
> *Han ser länge på dig.*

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

> Se levanta, y su sombra llena toda la pared de la carpa.
>
> *Han reser sig, och skuggan fyller hela tältväggen.*

**Francisco Solano López (marskalken)** · man · **arg** · `talt_freden_l`

> ¡Sin mí se reparten el país en una semana! ¡Tú mismo has leído el tratado! El año pasado habría podido irme como vencedor. Ahora me iría como un hombre al que han echado. Eso no lo hago.
>
> *Utan mig delar de landet mellan sig på en vecka. Du har själv läst fördraget! Förra året kunde jag ha gått som segrare. Nu skulle jag gå som en man de har kört bort. Det gör jag inte.*

**Berättaren** · kvinna · **lugn** · `talt_freden_l_e`

> Después se sienta, despacio.
>
> *Sedan sätter han sig, långsamt.*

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

> Dice López. Señala con la cabeza hacia las líneas aliadas. Después, más bajo:
>
> *Säger López. Han nickar mot de allierades linjer. Sedan, lägre:*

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

> Dice López. Se moja dos dedos y apaga la vela. En la oscuridad lo oyes darse vuelta.
>
> *Säger López. Han fuktar två fingrar och släcker ljuset. I mörkret hör du honom vända sig bort.*

**Berättaren** · kvinna · **lugn** · `talt_nerbrunnet_f`

> La vela se ha consumido hasta el bronce. López se frota los ojos.
>
> *Ljuset har brunnit ner till mässingen. López gnuggar sig i ögonen.*

**Francisco Solano López (marskalken)** · man · **trött** · `talt_nerbrunnet`

> Pronto amanece. Tengo una carta que escribirle a un inglés.
>
> *Det ljusnar snart Jag har ett brev att skriva till en engelsman.*

**Berättaren** · kvinna · **allvarlig** · `talt_varning`

> López no contesta. Mira la vela, y la llama tiembla. Otra pregunta de esa clase esta noche, y la apaga.
>
> *López svarar inte. Han ser på ljuset i stället, och lågan fladdrar. En fråga till av det slaget i natt, och han blåser ut det.*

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

> La vela se ha consumido hasta el bronce. López saca una nueva del cajón y la enciende con el cabo de la vieja.
>
> *Ljuset har brunnit ner till mässingen. López tar ett nytt ur lådan och tänder det på stumpen av det gamla.*

## Samtalet: Fred med Argentina

**Berättaren** · kvinna · **lugn** · `fred_b2`

> Mitre lee el papel dos veces. Después moja la pluma.
>
> *Mitre läser pappret två gånger. Sedan doppar han pennan.*

**Berättaren** · kvinna · **lugn** · `fred_b3`

> El mariscal sigue en su puesto. Ha costado tierra y río, toda la buena voluntad guardada y una conversación sin un solo paso en falso.
>
> *Marskalken sitter kvar. Det har kostat land och flod, all sparad välvilja och ett samtal utan ett enda felsteg.*

**Berättaren** · kvinna · **lugn** · `fred_b4`

> El Brasil queda solo junto al río, sin pan argentino ni puertos argentinos.
>
> *Brasilien står ensamt vid floden, utan argentinskt bröd och argentinska hamnar.*

**Berättaren** · kvinna · **lugn** · `fred_b5`

> Mitre se levanta y se abrocha la levita.
>
> *Mitre reser sig och knäpper rocken.*

**Berättaren** · kvinna · **ledsen** · `fred_b6`

> La guerra sigue. Pero después de esto la Argentina la hace con medio corazón.
>
> *Kriget går vidare. Men Argentina för det med halva hjärtat efter det här.*

## Koleran

**Berättaren** · kvinna · **allvarlig** · `inl_kolera_1`

> Primavera de mil ochocientos sesenta y siete. El cólera ha llegado al campamento de Paso Pucú, y nadie sabe por qué muere la gente. El cirujano mayor dice que es el mal aire del estero.
>
> *Våren 1867. Koleran har kommit till lägret vid Paso Pucú, och ingen vet varför folk dör. Överläkaren säger att det är dålig luft från esteron.*

**Berättaren** · kvinna · **allvarlig** · `inl_kolera_2`

> La capitana Gómez no cree en el aire. Lleva un registro de quiénes se enferman, y necesita tu ayuda para ver el patrón.
>
> *Capitana Gómez tror inte på luften. Hon för bok över vilka som insjuknar, och hon behöver din hjälp att se mönstret.*

**Berättaren** · kvinna · **allvarlig** · `inl_kolera_3`

> La nota es cuántos despiertan cuando todo termina. Cada día que esperas cuesta vidas.
>
> *Betyget är hur många som vaknar när det är över. Varje dag du väntar kostar liv.*

**Berättaren** · kvinna · **lugn** · `slutkort_kolera_1`

> En la realidad, el cólera llegó a los campamentos de los dos bandos en la primavera de mil ochocientos sesenta y siete. Que se propaga por el agua lo había demostrado John Snow en Londres en mil ochocientos cincuenta y cuatro, pero pocos médicos le creían todavía.
>
> *I verkligheten kom koleran till båda sidors läger våren 1867. Att den sprids med vattnet hade John Snow visat i London 1854, men få läkare trodde honom ännu.*

## Passagen

**Berättaren** · kvinna · **allvarlig** · `inl_passagen_1`

> La noche del dieciocho al diecinueve de febrero de mil ochocientos sesenta y ocho. Seis buques blindados brasileños remontan el río, de dos en dos: un acorazado con un monitor amarrado detrás. Tú mandas las baterías de la costa.
>
> *Natten till den 19 februari 1868. Sex brasilianska pansarfartyg går uppför floden, två och två: ett pansarskepp med en monitor surrad bakom sig. Du har befälet över strandbatterierna.*

**Berättaren** · kvinna · **allvarlig** · `inl_passagen_2`

> Las balas rebotan en el blindaje. Apunta a lo que no es blindaje, y retenlos frente a la cadena hasta que aclare.
>
> *Kulorna studsar mot pansaret. Sikta på det som inte är pansar, och håll dem kvar framför kedjan tills det ljusnar.*

**Berättaren** · kvinna · **lugn** · `slutkort_passagen_1`

> En la realidad, los seis pasaron esa noche. Las balas rebotaron, y la cadena estaba tan hundida que las quillas se deslizaron por encima. A uno de los monitores, el Alagoas, le cortaron el cabo a tiros y se fue a la deriva, pero pasó solo, a vapor, al amanecer.
>
> *I verkligheten gick alla sex förbi den natten. Kulorna studsade, och kedjan låg så djupt att kölarna gled över den. En av monitorerna, Alagoas, fick trossen avskjuten och drev bort, men ångade förbi ensam i gryningen.*

## Kanoterna

**Berättaren** · kvinna · **allvarlig** · `inl_kanoter_1`

> La noche del primero al dos de marzo de mil ochocientos sesenta y ocho. Los acorazados brasileños están fondeados en el río. Hacia ellos bajan canoas con la corriente, de dos en dos, con una soga entre ambas, cubiertas de ramas y camalotes.
>
> *Natten till den 2 mars 1868. De brasilianska pansarskeppen ligger för ankar i floden. Mot dem glider kanoter nerför strömmen, två och två med ett rep emellan, täckta av grenar och vattenväxter.*

**Berättaren** · kvinna · **allvarlig** · `inl_kanoter_2`

> A los remos van los payaguá, el viejo pueblo canoero del río. Los que van a abordar son los soldados del capitán Genes. Los dos pueblos han sido enemigos durante doscientos años, y esta noche van en el mismo bote.
>
> *Vid paddlarna sitter payaguá, flodens gamla kanotfolk. De som ska äntra är kapten Genes soldater. Folken har varit fiender i tvåhundra år, och i natt sitter de i samma båt.*

**Berättaren** · kvinna · **lugn** · `slutkort_kanoter_1`

> No fue el buque de ustedes. Pero no dispara nunca más, y todo el río está despierto.
>
> *Det blev inte ert skepp. Men det skjuter aldrig mer, och hela floden är vaken.*

**Berättaren** · kvinna · **lugn** · `slutkort_kanoter_2`

> Los hombres peor armados de toda la guerra, en troncos ahuecados, han tomado lo más moderno que flota en el río. Lo hicieron con el río mismo.
>
> *De sämst beväpnade männen i hela kriget, i urholkade trädstammar, har tagit det modernaste som flyter på floden. De gjorde det med floden själv.*

**Berättaren** · kvinna · **lugn** · `slutkort_kanoter_3`

> El ancla se soltó, pero nadie remó para llevar el buque a tierra. Derivó aguas abajo y encalló en un banco de arena en medio del río, bajo los cañones de los otros.
>
> *Ankaret gick, men ingen paddlade skeppet mot land. Det drev rakt nedströms och satte sig på en sandbank mitt i floden, under de andras kanoner.*

**Berättaren** · kvinna · **lugn** · `slutkort_kanoter_4`

> Así ocurrió también en la realidad.
>
> *Så gick det också i verkligheten.*

**Berättaren** · kvinna · **lugn** · `slutkort_kanoter_5`

> En la realidad, los hombres subieron esa noche a las cubiertas del Lima Barros y del Cabral. Las tripulaciones cerraron las escotillas, y otros dos acorazados barrieron las cubiertas a cañonazos. El pueblo canoero payaguá dominaba el río desde hacía más de doscientos años.
>
> *I verkligheten kom männen upp på däcken på Lima Barros och Cabral den natten. Besättningarna stängde luckorna, och två andra pansarskepp sköt rent däck. Kanotfolket payaguá hade då behärskat floden i över tvåhundra år.*

## Befästningen

**Berättaren** · kvinna · **allvarlig** · `inl_festen_1`

> Veinticuatro de julio de mil ochocientos sesenta y ocho, cumpleaños del mariscal. Humaitá lleva meses pasando hambre. Esta noche hay que evacuar la fortaleza cruzando el río, canoa por canoa, y los sitiadores no deben notar nada.
>
> *24 juli 1868, marskalkens födelsedag. Humaitá har svultit i månader. I natt ska fästningen utrymmas över floden, kanot för kanot, och belägrarna får inte märka något.*

**Berättaren** · kvinna · **allvarlig** · `inl_festen_2`

> Por eso tiene que sonar como una fiesta. Deben arder las fogatas, debe tocar la música y un cañón debe tronar de vez en cuando, aunque los parapetos se vacíen con cada canoa que sale.
>
> *Därför ska det låta som en fest. Eldar ska brinna, musiken ska spela och en kanon ska smälla då och då, fast vallarna blir tommare för varje kanot som lägger ut.*

**Berättaren** · kvinna · **lugn** · `slutkort_festen_1`

> Termina en calma. En Isla Poí, una franja de tierra seca en el estero, los últimos quedan bajo el fuego de las cañoneras, sin comida y sin pólvora. Un capellán brasileño vadea hasta ellos con una cruz en la mano y les pide que se entreguen. Les dan pan, y nadie los toca.
>
> *Det slutar stilla. På Isla Poí, en remsa torr mark i träsket, ligger de sista under kanonbåtarnas eld, utan mat och utan krut. En brasiliansk fältpräst vadar ut till dem med ett kors i handen och ber dem ge sig. De får bröd, och ingen rör dem.*

**Berättaren** · kvinna · **lugn** · `slutkort_festen_2`

> En la realidad, los últimos cruzaron el río el veinticuatro de julio sin que los sitiadores notaran nada. El cinco de agosto, el coronel Martínez se rindió en Laguna Verá con algo más de mil trescientos hombres, mujeres y niños. El mariscal lo llamó traición, y fue la esposa del coronel quien pagó por ello.
>
> *I verkligheten var de sista över floden den 24 juli utan att belägrarna hade märkt något. Den 5 augusti gav sig överste Martínez vid Laguna Verá med drygt 1 300 man, kvinnor och barn. Marskalken kallade det förräderi, och det var överstens hustru som fick betala för det.*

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

> ¡Alarma! Un farol se ha quedado fijo sobre ustedes, y alguien grita en portugués.
>
> *Larm! En lykta står stilla på er, och någon ropar på portugisiska.*

**Berättaren** · kvinna · **angelägen** · `kanot_b2`

> La canoa choca contra un árbol muerto. Retumba sobre el agua, y la pareja que viene detrás queda enganchada.
>
> *Kanoten slår i ett dött träd. Det dånar över vattnet, och paret bakom er fastnar.*

**Berättaren** · kvinna · **angelägen** · `kanot_b3`

> La soga no agarra. La corriente los lleva más allá del casco, hacia la oscuridad.
>
> *Repet tar inte. Strömmen bär er förbi skrovet och ut i mörkret.*

**Berättaren** · kvinna · **angelägen** · `kanot_b4`

> Se levanta un farol, y alguien grita. Han visto las canoas.
>
> *En lykta höjs, och någon ropar. De har sett kanoterna.*

**Berättaren** · kvinna · **angelägen** · `kanot_b5`

> Otro centinela lo vio caer.
>
> *En annan vakt såg honom falla.*

**Berättaren** · kvinna · **angelägen** · `kanot_b6`

> Alcanza a gritar antes de caer.
>
> *Han hinner ropa till innan han faller.*

**Berättaren** · kvinna · **angelägen** · `kanot_b7`

> Cae por la borda. Se oye el chapuzón.
>
> *Han faller över relingen. Det plaskar.*

**Berättaren** · kvinna · **angelägen** · `kanot_b8`

> Un centinela reducido.
>
> *En vakt övermannad.*

**Berättaren** · kvinna · **angelägen** · `kanot_b9`

> Cae uno de los tuyos.
>
> *En av de dina faller.*

**Berättaren** · kvinna · **angelägen** · `kanot_b10`

> ¡Se abre una escotilla! La tripulación sube a cubierta.
>
> *En lucka slås upp! Besättningen kommer upp på däck.*

**Berättaren** · kvinna · **angelägen** · `kanot_b11`

> ¡Disparo de señal desde adentro del casco! Lejos, aguas arriba, se encienden faroles.
>
> *Signalskott inifrån skrovet! Långt uppströms tänds lyktor.*

**Berättaren** · kvinna · **angelägen** · `kanot_b12`

> ¡Disparo de señal desde adentro del casco! Los otros acorazados levan anclas.
>
> *Signalskott inifrån skrovet! De andra pansarskeppen lättar ankar.*

**Berättaren** · kvinna · **angelägen** · `kanot_b13`

> ¡La metralla barre la cubierta!
>
> *Kartescher sveper över däcket!*

**Berättaren** · kvinna · **varm** · `kanot_b14`

> La quilla toca la arena de la orilla propia.
>
> *Kölen tar i sanden vid den egna stranden.*

## Befästningen

**Berättaren** · kvinna · **lugn** · `fest_b1`

> Una mecha se ha consumido. El cañón dispara, aunque no hay nadie junto a él.
>
> *En lunta har brunnit ner. Kanonen går av, fast ingen står vid den.*

**Berättaren** · kvinna · **lugn** · `fest_b2`

> El catalejo se detiene en una fogata que se ha apagado.
>
> *Kikaren stannar vid en eld som har slocknat.*

**Berättaren** · kvinna · **lugn** · `fest_b3`

> El catalejo recorre un tramo vacío del parapeto.
>
> *Kikaren sveper över en tom bit av vallen.*

**Berättaren** · kvinna · **lugn** · `fest_b4`

> El catalejo se demora en un centinela que hace rato no se mueve.
>
> *Kikaren dröjer vid en vaktpost som inte har rört sig på länge.*

**Berättaren** · kvinna · **angelägen** · `fest_b5`

> Una patrulla se arrastra hacia el foso. ¡Haz tronar un cañón!
>
> *En patrull smyger mot vallgraven. Låt en kanon smälla!*

**Berättaren** · kvinna · **lugn** · `fest_b6`

> La patrulla se tira al suelo y vuelve gateando.
>
> *Patrullen kastar sig ner och kryper tillbaka.*

**Berättaren** · kvinna · **lugn** · `fest_b7`

> La patrulla llegó hasta el foso, y nadie disparó.
>
> *Patrullen kom ända fram till vallgraven, och ingen sköt.*

**Berättaren** · kvinna · **lugn** · `fest_b8`

> El viento cambia y arrecia. Las fogatas arden más rápido.
>
> *Vinden vänder och tar i. Eldarna brinner fortare.*

**Berättaren** · kvinna · **lugn** · `fest_b9`

> La fortaleza está vacía. Las fogatas arden, y los muñecos de paja montan guardia.
>
> *Fästningen är tom. Eldarna brinner, och halmgubbarna håller vakt.*

**Berättaren** · kvinna · **lugn** · `fest_b10`

> Amanece. Desde la torre ven de lleno los parapetos vacíos.
>
> *Det ljusnar. Från tornet ser de rakt in över de tomma vallarna.*

**Berättaren** · kvinna · **lugn** · `fest_b11`

> El engaño se descubre. Los sitiadores cruzan el parapeto, y nadie dispara.
>
> *Bluffen spricker. Belägrarna går över vallen, och ingen skjuter.*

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
