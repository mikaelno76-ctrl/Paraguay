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

**Omfång:** 1442 repliker, 141 035 tecken, ungefär 168 minuter tal. Repliker märkta *utkast* hör till delar som inte är färdiga än (som sluten).

## Röster

| Roll | Kön | Röst i Gemini | Hur rösten ska låta | Repliker |
|---|---|---|---|---|
| Berättaren | kvinna | Gacrux | in Swedish, as a calm, warm and serious documentary storyteller, unhurried | 837 |
| Jefe de la Escuadra (kommendör Meza) | man | Iapetus | in a polite, precise and slightly anxious tone, as a formal 1860s Paraguayan naval officer, Paraguayan Spanish accent | 5 |
| Comandante en Jefe (generalen från López stab) | man | Algenib | in a dry, sardonic and blunt tone, unhurried and amused, Paraguayan Spanish accent, Guaraní words pronounced the native Paraguayan way | 2 |
| Utkiken | man | Puck | shouting urgently from a ship mast at night, Paraguayan Spanish accent, Guaraní words pronounced the native Paraguayan way | 4 |
| Lotsen | man | Achird | calling out calmly but clearly, Paraguayan Spanish accent | 1 |
| Kanonjären | man | Fenrir | shouting a sharp command over cannon noise, Paraguayan Spanish accent, Guaraní words pronounced the native Paraguayan way | 2 |
| Matrosen | man | Zubenelgenubi | shouting in alarm, out of breath, Paraguayan Spanish accent, Guaraní words pronounced the native Paraguayan way | 6 |
| Eldaren | man | Umbriel | defensive and a little cheeky, like a stoker caught doing something wrong, Paraguayan Spanish accent, Guaraní words pronounced the native Paraguayan way | 1 |
| Teniente Rojas (Åskstenen) | man | Orus | in Swedish, dry and laconic officer, deadpan, a slight Spanish accent | 56 |
| Sargento Bloom (Åskstenen) | man | Charon | in Swedish, a huge calm blacksmith, very deep voice, few words, deadpan, a slight Spanish accent | 20 |
| Capitana Gómez (Åskstenen) | kvinna | Kore | in Swedish, a brisk and sarcastic army doctor, impatient, a slight Spanish accent | 39 |
| Cabo Villalba (Åskstenen) | kvinna | Leda | in Swedish, a quick, alert and slightly unsettling sharpshooter, a slight Spanish accent | 37 |
| Payé Arandú (Åskstenen) | man | Enceladus | in Swedish, an old healer, slow, breathy and mysterious, with dry humour, a slight Spanish accent | 22 |
| Sensei Takeda (Åskstenen) | man | Schedar | in Swedish, a composed old samurai, precise and unhurried, a slight Japanese accent | 10 |
| Capitão Duarte (Åskstenen) | man | Alnilam | in Swedish, a wounded and tired Brazilian officer, dignified, a slight Portuguese accent | 3 |
| Brasiliansk jägare (Åskstenen) | man | Puck | in Brazilian Portuguese, whispering in disbelief | 1 |
| Budbäraren | man | Sadachbia | in Swedish, out of breath and urgent, like a military messenger reporting to his commander | 4 |
| Doña Isabel (sjukhuset) | kvinna | Vindemiatrix | in Swedish, an old, tired and dignified hospital matron, soft and steady, a slight Spanish accent | 3 |
| Pojken som är tyst (sjukhuset) | barn (pojke) | Achernar | in Swedish, a small, weak, very quiet boy of about seven, almost whispering, curious rather than afraid | 1 |
| Den brasilianske sergeanten (sjukhuset) | man | Rasalgethi | in Swedish, a tired Brazilian sergeant reporting to his captain, matter-of-fact, a man hiding something, a slight Portuguese accent | 3 |
| Den brasilianske fången (sjukhuset) | man | Algieba | in Brazilian Portuguese, a wounded soldier, weak but clear, speaking up to his sergeant | 1 |
| Bartolomé Mitre (Argentinas president) | man | Sadaltager | in Spanish, an educated, courteous, dry and slightly weary man of 45, Buenos Aires accent | 44 |
| Francisco Solano López (marskalken) | man | Alnilam | in Spanish, a proud, intense, intelligent man of 40 used to being obeyed, Paraguayan Spanish accent | 45 |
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
| Cuatí (kanotledaren) | man | Algieba | in Spanish, a calm indigenous canoe leader, quiet and sure, Guaraní accent | 6 |
| Menig soldat (kolerakompanierna) | man | Puck | in Spanish, a tired young private chatting with a doctor, Paraguayan Spanish accent | 8 |
| Dr. Claude (överläkare, närstridens kommentator) | man | Iapetus | in Spanish, a chief physician dictating an autopsy report: flat, monotone, clinical, completely unmoved, neutral Latin American accent | 14 |
| Prof. Gemini (psykiater, närstridens kommentator) | man | Algenib | in Spanish, a pompous professor of psychiatry lecturing over a frozen film frame: deep, slow, self-satisfied baritone, neutral Latin American accent | 20 |
| President José Joaquín Pérez (Chile) | man | Sadachbia | in Latin American Spanish, a jovial, warm and amused Chilean statesman in his sixties, unhurried, with a chuckle in the voice, educated Santiago accent | 76 |
| Tomás (presidentens gudson) | man | Puck | in Latin American Spanish, an eager, slightly breathless young man of twenty, Chilean accent | 3 |
| Evaristo Rencoret (presidentens sekreterare) | man | Sadaltager | in Latin American Spanish, a small, precise, dry and kindly civil servant of 55, Chilean accent, speaking low as if taking someone aside | 17 |
| Kapten Urrutia (lansiärerna) | man | Fenrir | in Latin American Spanish, a brave, hasty cavalry captain of 30 reporting cheerfully, Chilean accent | 8 |
| Lagos (rådgivare, före detta ficktjuv) | man | Puck | in Latin American Spanish, a smooth, smiling former pickpocket of 35 from Valparaíso, unhurried and charming, Chilean accent | 11 |
| Machuca (rådgivare, sålde samma gruva fyra gånger) | man | Charon | in Latin American Spanish, a heavy, sweating swindler of 50 who stumbles when he is honest and is fluent when he lies, Chilean accent | 10 |
| Señora Recabarren (rådgivare, förde tullens böcker i två exemplar) | man | Kore | in Latin American Spanish, a precise, dignified bookkeeper of 55, cool and faintly offended, Chilean accent | 10 |
| Doktor Fuenzalida (presidentens läkare) | man | Iapetus | in Latin American Spanish, a lean, tired and kindly physician of 60 who teaches at the bedside, quiet and exact, Chilean accent | 29 |
| En sjuk man på San Juan de Dios | man | Fenrir | in Latin American Spanish, a sick working man in a hospital bed, weak and short of breath, Chilean accent | 2 |
| Korpral Silvestre Núñez (kanoterna) | man | Algenib | in Spanish, a hard, quiet veteran corporal of 45, few words, low and flat, Paraguayan Spanish accent | 6 |
| Ramón Ayala, timmerman (kanoterna) | man | Orus | in Spanish, a steady, gentle carpenter of 40, soft-spoken, Paraguayan Spanish accent | 6 |
| Ka’i (kanoterna) | man | Puck | in Spanish, a quick, eager young man of nineteen, Paraguayan Spanish accent | 6 |
| Vicente Benítez, Toro (kanoterna) | man | Fenrir | in Spanish, a big, hearty labourer of 35 with a rumbling voice, easily amused, Paraguayan Spanish accent | 10 |
| José Cardozo, Práctico (kanoterna) | man | Charon | in Spanish, a dry, weathered river pilot of 50 who has seen the world, Paraguayan Spanish accent | 7 |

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

## Kriget: Resan till Chile

**Berättaren** · kvinna · **allvarlig** *(utkast)* · `krig_chile_1` · scen

> Siete meses antes de que el vapor fuera llevado a Asunción todavía había paz, y cruzaste los Andes a caballo con cuatro soldados para hablar con el presidente de Chile.
>
> *Sju månader innan ångaren fördes in till Asunción var det ännu fred, och du red över Anderna med fyra soldater för att tala med Chiles president.*

**Berättaren** · kvinna · **allvarlig** *(utkast)* · `krig_chile_2` · scen

> Fueron tres días en Santiago y Valparaíso: una conversación, una lancha a vapor que no quería andar, un tendedero en una playa, un ejercicio con tiros de fogueo y otro con sacos de algodón. Y en una taberna del puerto había un hombre con dos espadas.
>
> *Det blev tre dagar i Santiago och Valparaíso: ett samtal, en ångslup som inte ville gå, en torkställning på en strand, en övning med lösa skott och en med bomullssäckar. Och på en krog i hamnen satt en man med två svärd.*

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

## Åskstenen: Lägerelden

**Cabo Villalba (Åskstenen)** · kvinna · **lugn** · `ask_eld_intro_1` · samtal

> La piedra está caliente. Está ahí en el poncho, ronroneando como un gato.
>
> *Stenen är varm. Den ligger i ponchon och spinner som en katt.*

**Capitana Gómez (Åskstenen)** · kvinna · **allvarlig** · `ask_eld_intro_2` · samtal

> Mañana uno de nosotros tiene que informar cómo la conseguimos. Más vale que nos pongamos de acuerdo sobre lo que pasó.
>
> *I morgon ska en av oss rapportera hur vi fick den. Det är bäst att vi kommer överens om vad som hände.*

**Teniente Rojas (Åskstenen)** · man · **stolt** · `ask_eld_intro_3` · samtal

> Es simple. Cuento yo.
>
> *Det är enkelt. Jag berättar.*

**Payé Arandú (Åskstenen)** · man · **hemlighetsfull** · `ask_eld_intro_4` · samtal

> Cuentan todos. Después elegimos al que menos miente.
>
> *Alla berättar. Sedan väljer vi den som ljuger minst.*

**Sargento Bloom (Åskstenen)** · man · **torr** · `ask_eld_intro_5` · samtal

> Yo estuve ahí.
>
> *Jag var där.*

**Sensei Takeda (Åskstenen)** · man · **torr** · `ask_eld_intro_6` · samtal

> Sake.
>
> *Sake.*

## Åskstenen: Lägerelden, rojas berättar

**Teniente Rojas (Åskstenen)** · man · **stolt** · `ask_eld_rojas_b1` · samtal

> El altar estaba vacío, y por la puerta entraron cuarenta cazadores. Les pedí a los demás que cuidaran la puerta. No hizo falta.
>
> *Altaret var tomt, och in genom dörren kom fyrtio jägare. Jag bad de andra hålla dörren. Det behövdes inte.*

**Capitana Gómez (Åskstenen)** · kvinna · **torr** · `ask_eld_rojas_b2` · samtal

> Cuarenta.
>
> *Fyrtio.*

**Teniente Rojas (Åskstenen)** · man · **stolt** · `ask_eld_rojas_b3` · samtal

> Los conté después. Me llevó un rato.
>
> *Jag räknade dem efteråt. Det tog en stund.*

## Åskstenen: Lägerelden, efter rojas

**Capitana Gómez (Åskstenen)** · kvinna · **misstänksam** · `ask_eld_rojas_s1` · samtal

> Eran dos cazadores, Rojas.
>
> *Det var två jägare, Rojas.*

**Teniente Rojas (Åskstenen)** · man · **stolt** · `ask_eld_rojas_s2` · samtal

> Dos que peleaban como cuarenta. Así se cuenta.
>
> *Två som slogs som fyrtio. Det är så man räknar.*

**Cabo Villalba (Åskstenen)** · kvinna · **misstänksam** · `ask_eld_rojas_s3` · samtal

> ¿Y el cañón? ¿Adentro de un templo?
>
> *Och kanonen? Inne i ett tempel?*

**Teniente Rojas (Åskstenen)** · man · **torr** · `ask_eld_rojas_s4` · samtal

> Estaba ahí.
>
> *Den stod där.*

## Åskstenen: Lägerelden, bloom berättar

**Sargento Bloom (Åskstenen)** · man · **torr** · `ask_eld_bloom_b1` · samtal

> Vinieron. Pegué.
>
> *De kom. Jag slog.*

**Teniente Rojas (Åskstenen)** · man · **road** · `ask_eld_bloom_b2` · samtal

> Podés explayarte un poco, si querés.
>
> *Du får gärna breda ut dig lite.*

**Sargento Bloom (Åskstenen)** · man · **torr** · `ask_eld_bloom_b3` · samtal

> Vinieron los muertos. A esos también les pegué.
>
> *De döda kom. Jag slog dem också.*

## Åskstenen: Lägerelden, efter bloom

**Cabo Villalba (Åskstenen)** · kvinna · **förvånad** · `ask_eld_bloom_s1` · samtal

> ¿Y el chiquito peludo?
>
> *Och den lille ludne?*

**Sargento Bloom (Åskstenen)** · man · **torr** · `ask_eld_bloom_s2` · samtal

> A ese le pegué último.
>
> *Honom slog jag sist.*

## Åskstenen: Lägerelden, gomez berättar

**Capitana Gómez (Åskstenen)** · kvinna · **stolt** · `ask_eld_gomez_b1` · samtal

> Me adelanté sola, porque soy la única acá que sabe dónde duele. El primero recibió un diagnóstico. El segundo, una derivación.
>
> *Jag gick fram ensam, eftersom jag är den enda här som vet var det gör ont. Den förste fick en diagnos. Den andre fick en remiss.*

**Teniente Rojas (Åskstenen)** · man · **road** · `ask_eld_gomez_b2` · samtal

> ¿Y los conquistadores?
>
> *Och conquistadorerna?*

**Capitana Gómez (Åskstenen)** · kvinna · **torr** · `ask_eld_gomez_b3` · samtal

> Fallecidos al llegar. Los hice fallecer una vez más, por las dudas.
>
> *Avlidna vid ankomsten. Jag lät dem avlida en gång till, för säkerhets skull.*

## Åskstenen: Lägerelden, efter gomez

**Sargento Bloom (Åskstenen)** · man · **torr** · `ask_eld_gomez_s1` · samtal

> La jeringa.
>
> *Sprutan.*

**Capitana Gómez (Åskstenen)** · kvinna · **torr** · `ask_eld_gomez_s2` · samtal

> La jeringa era exactamente de ese tamaño. Soy médica. Yo no exagero las medidas.
>
> *Sprutan var precis så stor. Jag är läkare. Jag överdriver inte mått.*

## Åskstenen: Lägerelden, villalba berättar

**Cabo Villalba (Åskstenen)** · kvinna · **stolt** · `ask_eld_villalba_b1` · samtal

> Soy la más chica, así que nunca me vieron venir. Lo último que vio el primer cazador fue mi rodilla.
>
> *Jag är minst, så de såg mig aldrig komma. Det sista den förste jägaren såg var mitt knä.*

**Teniente Rojas (Åskstenen)** · man · **road** · `ask_eld_villalba_b2` · samtal

> Y después lo viste al Pombero.
>
> *Och sedan fick du syn på El Pombero.*

**Cabo Villalba (Åskstenen)** · kvinna · **irriterad** · `ask_eld_villalba_b3` · samtal

> Después peleé con el Pombero. Esa es toda la historia, Rojas.
>
> *Sedan slogs jag med El Pombero. Det är hela historien, Rojas.*

## Åskstenen: Lägerelden, efter villalba

**Teniente Rojas (Åskstenen)** · man · **road** · `ask_eld_villalba_s1` · samtal

> Fue un poema hermoso, Villalba.
>
> *Det var en vacker dikt, Villalba.*

**Cabo Villalba (Åskstenen)** · kvinna · **hotfull** · `ask_eld_villalba_s2` · samtal

> Dormí con un ojo abierto esta noche.
>
> *Sov med ett öga öppet i natt.*

## Åskstenen: Lägerelden, arandu berättar

**Payé Arandú (Åskstenen)** · man · **hemlighetsfull** · `ask_eld_arandu_b1` · samtal

> Les pedí ayuda a los espíritus, y mandaron un jaguar. El resto lo hizo él.
>
> *Jag bad andarna om hjälp, och de skickade en jaguar. Resten gjorde den.*

**Cabo Villalba (Åskstenen)** · kvinna · **misstänksam** · `ask_eld_arandu_b2` · samtal

> Yo no vi ningún jaguar.
>
> *Jag såg ingen jaguar.*

**Payé Arandú (Åskstenen)** · man · **hemlighetsfull** · `ask_eld_arandu_b3` · samtal

> Él te vio a vos. Le pareció que tenías cara de hambre, y te dejó tranquila.
>
> *Den såg dig. Den tyckte att du såg hungrig ut, och lät dig vara.*

## Åskstenen: Lägerelden, efter arandu

**Capitana Gómez (Åskstenen)** · kvinna · **misstänksam** · `ask_eld_arandu_s1` · samtal

> Llevo veinte años remendando gente. Esas heridas no las hace ningún jaguar.
>
> *Jag har lappat ihop folk i tjugo år. Sådana sår gör ingen jaguar.*

**Payé Arandú (Åskstenen)** · man · **hemlighetsfull** · `ask_eld_arandu_s2` · samtal

> No. Fue un espíritu.
>
> *Nej. Det var en ande.*

## Åskstenen: Lägerelden, takeda berättar

**Sensei Takeda (Åskstenen)** · man · **lugn** · `ask_eld_takeda_b1` · samtal

> Me adelanté. Un tajo. Después tomamos té.
>
> *Jag gick fram. Ett hugg. Sedan drack vi te.*

**Teniente Rojas (Åskstenen)** · man · **förvånad** · `ask_eld_takeda_b2` · samtal

> No tomamos ningún té.
>
> *Vi drack inget te.*

**Sensei Takeda (Åskstenen)** · man · **lugn** · `ask_eld_takeda_b3` · samtal

> Ustedes no tomaron té.
>
> *Ni drack inget te.*

## Åskstenen: Lägerelden, efter takeda

**Teniente Rojas (Åskstenen)** · man · **förvånad** · `ask_eld_takeda_s1` · samtal

> ¿Y la piedra? ¿Cómo conseguimos la piedra, al final?
>
> *Och stenen? Hur fick vi själva stenen?*

## Åskstenen: Lägerelden

**Payé Arandú (Åskstenen)** · man · **hemlighetsfull** · `ask_eld_sist_1` · samtal

> La piedra la cambiamos por el sake de Takeda. Es lo único cierto que se dijo esta noche.
>
> *Stenen bytte vi mot Takedas sake. Det är det enda sanna som har sagts i kväll.*

**Capitana Gómez (Åskstenen)** · kvinna · **allvarlig** · `ask_eld_sist_2` · samtal

> En el informe voy a poner que nos la regalaron.
>
> *I rapporten skriver jag att vi fick den i gåva.*

**Teniente Rojas (Åskstenen)** · man · **stolt** · `ask_eld_sist_3` · samtal

> Poné cuarenta cazadores.
>
> *Skriv fyrtio jägare.*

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

## Febrarna

**Berättaren** · kvinna · **allvarlig** · `inl_febrar_1`

> Primavera de mil ochocientos sesenta y siete. El cólera llegó primero al campamento de Paso Pucú, pero no está solo. La gente se enferma de tres maneras distintas, y los practicantes a todo le dicen fiebre.
>
> *Våren 1867. Koleran kom först till lägret vid Paso Pucú, men den är inte ensam. Folk insjuknar på tre olika sätt, och fältskärerna säger feber om allt.*

**Berättaren** · kvinna · **allvarlig** · `inl_febrar_2`

> La capitana Gómez tiene un libro de medicina, doce compañías y dos cuadrillas de trabajo por día. Cada enfermedad tiene su propio camino para entrar al campamento, y quien cura la enfermedad equivocada en la compañía equivocada ha perdido un día.
>
> *Capitana Gómez har en läkarbok, tolv kompanier och två arbetslag om dagen. Varje sjukdom har sin egen väg in i lägret, och den som botar fel sjukdom i fel kompani har slösat en dag.*

**Berättaren** · kvinna · **allvarlig** · `inl_febrar_3`

> Quien salga de esta le habrá enseñado al campamento a cargar a sus enfermos. En las batallas que vienen, la primera tropa que se quiebre será llevada al hospital de campaña, y volverá.
>
> *Den som klarar det här har lärt lägret att bära sina sjuka. I slagen efteråt bärs den första trupp som bryts till fältsjukhuset, och den kommer tillbaka.*

**Berättaren** · kvinna · **lugn** · `slutkort_febrar_1`

> Las cuadrillas de camilleros que cargaron enfermos entre las carpas toda la primavera salen a campaña con el ejército. En cada batalla, la primera tropa que se quiebre será llevada al hospital de campaña, y a los tres turnos, tres de cada diez vuelven a la fila.
>
> *Bärarlagen som bar sjuka mellan tälten hela våren följer med i fält. I varje slag bärs den första trupp som bryts till fältsjukhuset, och efter tre rundor går tre av tio i ledet igen.*

**Berättaren** · kvinna · **lugn** · `slutkort_febrar_2`

> Los camilleros nunca llegaron a ser cuadrillas. La evacuación tendrá que esperar.
>
> *Bärarlagen hann aldrig bli några lag. Evakueringen får vänta.*

**Berättaren** · kvinna · **lugn** · `slutkort_febrar_3`

> En la realidad, en esta guerra murieron más de enfermedad que de bala. Nadie sabía entonces que el chucho venía con los mosquitos y el tifus con los piojos. Pero quien sacó las carpas del estero e hirvió la ropa salvó vidas igual.
>
> *I verkligheten dog fler i det här kriget av sjukdom än av kulor. Ingen visste då att frossan kom med myggen och fläckfebern med lössen. Men den som flyttade tälten från sumpen och kokade kläderna räddade liv ändå.*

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

> El ancla se soltó, pero nadie llevó el buque hacia tierra. Derivó aguas abajo y encalló en un banco de arena en medio del río, bajo los cañones de los otros.
>
> *Ankaret gick, men ingen fick skeppet mot land. Det drev rakt nedströms och satte sig på en sandbank mitt i floden, under de andras kanoner.*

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

## Febrarna

**Capitana Gómez (Åskstenen)** · kvinna · **allvarlig** · `febrar_symtom_kolera`

> Evacuaciones como agua, sin parar, calambres en las pantorrillas y los ojos hundidos. Sin fiebre.
>
> *Vattentunna tömningar utan uppehåll, kramper i vaderna och insjunkna ögon. Ingen feber.*

**Capitana Gómez (Åskstenen)** · kvinna · **allvarlig** · `febrar_symtom_frossa`

> Escalofríos que hacen castañetear los dientes, después calor y sudor. Se pasa, y vuelve al tercer día.
>
> *Frossa så att tänderna skallrar, sedan hetta och svett. Det går över, och kommer igen på tredje dagen.*

**Capitana Gómez (Åskstenen)** · kvinna · **allvarlig** · `febrar_symtom_flack`

> Fiebre alta y pareja durante días. Manchas rojas en el pecho y la espalda, y de noche deliran.
>
> *Jämn, hög feber i dagar. Röda prickar över bröst och rygg, och de yrar om nätterna.*

## Natten i Chacoskogen

**Berättaren** · kvinna · **lugn** · `mo_natten_ed639b`

> El monte empieza donde deja de alumbrar el último fuego del campamento. El cabo Ayala se detiene en la orilla. No piensa dar un paso más, y no le da vergüenza.
>
> *Skogen börjar där lägrets sista eld slutar lysa. Korpral Ayala stannar vid brynet. Han tänker inte gå ett steg till, och han skäms inte för det.*

**Berättaren** · kvinna · **lugn** · `mo_natten_7e9bf1`

> La patrulla era de cuatro hombres, dice. El sargento Benítez y tres muchachos de Caazapá. Iban a buscar leña.
>
> *– Patrullen var fyra man, säger han. Sergeant Benítez och tre pojkar från Caazapá. De skulle hämta ved.*

**Berättaren** · kvinna · **lugn** · `mo_natten_7cafd6`

> Un soldado viejo te alcanza el farol. Tres cosas, teniente. Nunca conteste cuando silben. Nunca diga su nombre después de que oscurece. Y el que saca algo del monte, algo deja.
>
> *En gammal soldat räcker dig lyktan. – Tre saker, teniente. Svara aldrig när det visslar. Säg aldrig hans namn efter mörkrets inbrott. Och den som tar något ur skogen lämnar något kvar.*

**Berättaren** · kvinna · **lugn** · `mo_natten_70d7cb`

> La tabaquera de Entre Ríos ya está en el bolsillo de la casaca. Te queda una mano libre para una cosa más.
>
> *Tobakspungen från Entre Ríos ligger redan i rockfickan. Du har en hand fri till en sak till.*

**Berättaren** · kvinna · **lugn** · `mo_natten_391383`

> Llevas el farol en una mano. La otra está libre para una sola cosa.
>
> *Du har lyktan i ena handen. Den andra är fri till en enda sak.*

**Berättaren** · kvinna · **lugn** · `mo_natten_7e7bc3`

> Entras. A los veinte pasos ya no se ve el fuego. A los cuarenta ya no se oye.
>
> *Du går in. Efter tjugo steg syns inte elden längre. Efter fyrtio hörs den inte.*

**Berättaren** · kvinna · **lugn** · `mo_natten_3818f6`

> El farol alcanza tres pasos hacia cada lado. Más allá hay troncos, y entre los troncos algo más negro que la noche.
>
> *Lyktan räcker tre steg åt varje håll. Utanför finns stammar, och mellan stammarna något som är svartare än natten.*

**Berättaren** · kvinna · **lugn** · `mo_natten_ab9148`

> Entonces llega. Un silbido, largo y grave, desde la izquierda. No suena a pájaro, ni a un hombre que quiere sonar a pájaro.
>
> *Då kommer den. En vissling, lång och låg, från vänster. Den låter inte som en fågel, och inte som en människa som vill låta som en fågel.*

**Berättaren** · kvinna · **lugn** · `mo_natten_654d33`

> Te obligas a quedarte quieto hasta que se te calma el corazón. El farol canta bajito. Alrededor chirrían los grillos, miles, por todas partes.
>
> *Du tvingar dig att stå still tills ditt eget hjärta har lugnat sig. Lyktan sjunger svagt. Runt omkring filar syrsorna, tusentals, överallt.*

**Berättaren** · kvinna · **lugn** · `mo_natten_114eee`

> Te quedas quieto. El farol canta bajito. A tu alrededor chirrían los grillos, miles, por todas partes.
>
> *Du står still. Lyktan sjunger svagt. Runt omkring dig filar syrsorna, tusentals, överallt.*

**Berättaren** · kvinna · **lugn** · `mo_natten_8d4cf8`

> Por todas partes menos al frente, un poco a la derecha. Ahí hay silencio, como alrededor de una piedra en un arroyo.
>
> *Överallt utom rakt fram, lite åt höger. Där är det tyst, som runt en sten i en bäck.*

**Berättaren** · kvinna · **lugn** · `mo_natten_f85bdd`

> Caminas hacia el sonido. Se mueve tan rápido como tú, siempre a la misma distancia, siempre un poco a la izquierda.
>
> *Du går mot ljudet. Det flyttar sig lika fort som du, alltid lika långt bort, alltid lite till vänster.*

**Berättaren** · kvinna · **lugn** · `mo_natten_f99cfd`

> Al rato reconoces un árbol con una rama partida. Ya pasaste por aquí. Dos veces.
>
> *Efter en stund känner du igen ett träd med en kluven gren. Du har gått förbi det förut. Två gånger.*

**Berättaren** · kvinna · **lugn** · `mo_natten_5d316e`

> El suelo se ablanda. El farol se refleja en agua negra entre las raíces, y el silbido viene ahora del otro lado del estero, alegre, casi como una canción.
>
> *Marken blir mjuk. Lyktan speglar sig i svart vatten mellan rötterna, och visslingen kommer nu från andra sidan träsket, glad, nästan som en visa.*

**Berättaren** · kvinna · **lugn** · `mo_natten_083945`

> Es entonces cuando entiendes que nunca pensó dejarse encontrar. Te está llevando.
>
> *Det är då du förstår att den aldrig har tänkt låta sig hittas. Den leder.*

**Berättaren** · kvinna · **lugn** · `mo_natten_5b2af8`

> Le das la espalda al sonido y caminas. Tres pasos, cuatro. El silbido calla.
>
> *Du vänder ryggen åt ljudet och går. Tre steg, fyra. Visslingen tystnar.*

**Berättaren** · kvinna · **lugn** · `mo_natten_13c89c`

> Cuando te detienes, algo da un paso más detrás de ti.
>
> *När du stannar tar något ett steg till bakom dig.*

**Berättaren** · kvinna · **lugn** · `mo_natten_603225`

> Te das vuelta con el farol. Troncos. Un helecho que se mueve, aunque no hay viento.
>
> *Du vänder dig om med lyktan. Stammar. En ormbunke som rör sig, fast det inte blåser.*

**Berättaren** · kvinna · **lugn** · `mo_natten_820c98`

> ¿Quién vive? Tu voz suena pequeña. El monte no contesta.
>
> *– Vem där? Din röst låter liten. Skogen svarar inte.*

**Berättaren** · kvinna · **lugn** · `mo_natten_43a23a`

> Después, muy cerca, alguien dice lo mismo. Quién vive. Es tu propia voz, hasta el tono. Pero viene de abajo, a la altura de la rodilla.
>
> *Sedan, mycket nära, säger någon samma sak. Vem där. Det är din egen röst, tonfallet också. Men den kommer nerifrån, i knähöjd.*

**Berättaren** · kvinna · **lugn** · `mo_natten_9fa961`

> En el silencio encuentras lo primero. Una gorra de soldado cuelga de una rama, a la altura de los ojos. No se cayó. Alguien la colgó ahí.
>
> *I tystnaden hittar du det första. En soldatmössa hänger på en gren i ögonhöjd. Den är inte tappad. Någon har hängt den där.*

**Berättaren** · kvinna · **lugn** · `mo_natten_86aac0`

> Debajo, en el suelo, hay una caja de fósforos y un cigarro a medio fumar, prolijamente uno al lado del otro.
>
> *Under den, på marken, ligger en tändsticksask och en halvrökt cigarr, prydligt bredvid varandra.*

**Berättaren** · kvinna · **lugn** · `mo_natten_b3786b`

> El silbido vuelve, ahora detrás de ti, y más cerca. Termina en una nota que suena a pregunta.
>
> *Visslingen kommer tillbaka, bakom dig nu, och närmare. Den slutar på en ton som låter som en fråga.*

**Berättaren** · kvinna · **lugn** · `mo_natten_f31ef9`

> Frunces los labios y contestas, la misma nota. Sale solo, como devolverle el saludo a alguien con la cabeza.
>
> *Du spetsar läpparna och svarar, samma ton. Det går av sig självt, som att nicka åt någon som hälsar.*

**Berättaren** · kvinna · **lugn** · `mo_natten_939afa`

> Se hace silencio. Los grillos, las hojas, tu propio farol. Todo.
>
> *Det blir tyst. Syrsorna, lövverket, din egen lykta. Allt.*

**Berättaren** · kvinna · **lugn** · `mo_natten_c467a0`

> Después alguien se ríe, bajito y encantado, justo detrás de tu hombro izquierdo. Cuando giras no hay nadie. Pero en el hollín del vidrio del farol ha quedado la huella de una mano pequeña, no más grande que la de un niño.
>
> *Sedan skrattar någon till, lågt och förtjust, alldeles bakom din vänstra axel. När du snurrar runt står där ingen. Men lyktglaset har fått ett litet handavtryck i soten, inte större än ett barns.*

**Berättaren** · kvinna · **lugn** · `mo_natten_9b972e`

> Te guardas la gorra dentro de la casaca.
>
> *Du stoppar mössan innanför rocken.*

**Berättaren** · kvinna · **lugn** · `mo_natten_1ef9c0`

> Más adentro cuelga un fusil de su correa en una rama. Después otro. Están lustrados.
>
> *Längre in hänger ett gevär i sin rem på en kvist. Sedan ett till. De är putsade.*

**Berättaren** · kvinna · **lugn** · `mo_natten_e5bbc7`

> Teniente. La voz viene de la izquierda, donde el suelo baja hacia el estero. Es el sargento Benítez, reconoces la ronquera en la voz. Teniente, por aquí. Estamos todos aquí.
>
> *– Teniente. Rösten kommer från vänster, där marken sluttar mot träsket. Det är sergeant Benítez, du känner igen det hesa stället i rösten. – Teniente, hitåt. Vi är här allihop.*

**Berättaren** · kvinna · **lugn** · `mo_natten_8ae397`

> ¿Cómo se llama su madre, sargento?
>
> *– Vad heter din mor, sergeant?*

**Berättaren** · kvinna · **lugn** · `mo_natten_76212f`

> Tarda. Teniente, por aquí, dice la voz otra vez, exactamente igual. La misma ronquera en la misma palabra, como un loro que aprendió una sola frase.
>
> *Det dröjer. – Teniente, hitåt, säger rösten igen, precis likadant. Samma hesa ställe i samma ord, som en papegoja som bara har lärt sig en mening.*

**Berättaren** · kvinna · **lugn** · `mo_natten_0bcc03`

> Caminas hacia la voz. A los diez pasos estás con el agua hasta las rodillas, y el farol solo muestra su propio reflejo. Por aquí, dice el sargento, desde un lugar donde nadie puede estar parado.
>
> *Du går mot rösten. Efter tio steg står du i vatten till knäna, och lyktan visar bara sitt eget sken i ytan. – Hitåt, säger sergeanten, från ett ställe där ingen kan stå.*

**Berättaren** · kvinna · **lugn** · `mo_natten_734f5f`

> Lleva mucho tiempo volver a salir. El aceite no dura para siempre.
>
> *Det tar lång tid att ta sig upp igen. Oljan räcker inte hur länge som helst.*

**Berättaren** · kvinna · **lugn** · `mo_natten_317959`

> Cuatro pares de botas están en fila junto a un tronco grande, con las puntas hacia el mismo lado. Los cordones están atados.
>
> *Fyra par kängor står på rad vid en stor stam, med tårna åt samma håll. Snörena är knutna.*

**Berättaren** · kvinna · **lugn** · `mo_natten_fa1bf6`

> Huele dulce. En lo alto del tronco zumba dormida una colmena, y por una grieta de la corteza ha corrido la miel y se ha endurecido como ámbar.
>
> *Det luktar sött. Högt upp i stammen surrar ett bisamhälle i sömnen, och ur en spricka i barken har honung runnit och stelnat som bärnsten.*

**Berättaren** · kvinna · **lugn** · `mo_natten_48e45f`

> Arrancas un pedazo con el cuchillo y dejas un botón en la grieta. Parece una tontería. También parece que alguien mira, y asiente.
>
> *Du bryter loss en bit med kniven och lägger en knapp i sprickan. Det känns fånigt. Det känns också som om någon ser på, och nickar.*

**Berättaren** · kvinna · **lugn** · `mo_natten_65bd0c`

> Arrancas un pedazo con el cuchillo. Las abejas no se despiertan. Otra cosa sí.
>
> *Du bryter loss en bit med kniven. Bina vaknar inte. Något annat gör det.*

**Berättaren** · kvinna · **lugn** · `mo_natten_d2653b`

> Después el monte se abre en un claro, no más grande que una habitación. En el medio hay un tocón, y sobre el tocón hojas secas de tabaco y una calabaza vacía. Alguien ya dejó cosas aquí antes.
>
> *Sedan öppnar sig skogen i en glänta, inte större än ett rum. Mitt i den står en stubbe, och på stubben ligger torra tobaksblad och en tom kalebass. Någon har lämnat saker här förut.*

**Berättaren** · kvinna · **lugn** · `mo_natten_2f08cd`

> Del otro lado del tocón, justo donde termina la luz del farol, arde la brasa de un cigarro. Debajo de la brasa adivinas el ala de un sombrero de paja, a la altura de la cintura.
>
> *På andra sidan stubben, precis där lyktskenet tar slut, glöder en cigarr. Under glöden anar du en hattkant av halm, i midjehöjd.*

**Berättaren** · kvinna · **lugn** · `mo_natten_67db77`

> El silbido ha callado. Todo lo demás también.
>
> *Visslingen har tystnat. Det har allt annat också.*

**Berättaren** · kvinna · **lugn** · `mo_natten_cde78f`

> La miel la huele largo rato.
>
> *Honungen luktar den länge på.*

**Berättaren** · kvinna · **lugn** · `mo_natten_19adbd`

> Después la mano te señala, una vez, despacio. No ha olvidado.
>
> *Sedan pekar handen på dig, en gång, långsamt. Den har inte glömt.*

**Berättaren** · kvinna · **lugn** · `mo_natten_d3aa7c`

> Después golpea dos veces el tocón, suave, como hace uno cuando queda conforme con un trato.
>
> *Sedan knackar den två gånger på stubben, lätt, som man gör när man är nöjd med en affär.*

**Berättaren** · kvinna · **lugn** · `mo_natten_b3d4fe`

> No traigo nada. Pero pido por mis hombres.
>
> *– Jag har ingenting med mig. Men jag ber om mina män.*

**Berättaren** · kvinna · **lugn** · `mo_natten_c19075`

> Hay un silencio largo. Después algo golpea tres veces el tocón, impaciente, como un bolichero que quiere cobrar.
>
> *Det är tyst länge. Sedan knackar något tre gånger på stubben, otåligt, som en krögare som vill ha betalt.*

**Berättaren** · kvinna · **lugn** · `mo_natten_75c1d2`

> Vacías los bolsillos. Un peine. Un pedazo de piola. El último botón de la casaca. La mano que toma el botón no es más grande que la de un niño.
>
> *Du tömmer fickorna. En kam. En bit snöre. Den sista knappen i rocken. Handen som tar knappen är inte större än ett barns.*

**Berättaren** · kvinna · **lugn** · `mo_natten_773e66`

> Levantas el fusil hacia la brasa. El gatillo hace clic. No hace nada más.
>
> *Du lyfter geväret mot glöden. Hanen klickar. Det gör ingenting annat.*

**Berättaren** · kvinna · **lugn** · `mo_natten_fbac2e`

> Dices su nombre, en voz alta, y das la orden. La última palabra no llega a salir.
>
> *Du säger hans namn, högt, och befaller. Det sista ordet kommer aldrig ut.*

**Berättaren** · kvinna · **lugn** · `mo_natten_34dfbd`

> Sal de ahí, ladroncito. Suena más valiente en la cabeza que en el monte.
>
> *– Kom fram, din lille tjuv. Det låter modigare i huvudet än i skogen.*

**Berättaren** · kvinna · **lugn** · `mo_natten_5f6b5c`

> La brasa se apaga. Después se apaga el farol, aunque le queda aceite.
>
> *Glöden slocknar. Sedan slocknar lyktan, fast det finns olja kvar.*

**Berättaren** · kvinna · **lugn** · `mo_natten_8895aa`

> Algo pequeño y muy fuerte te agarra de la correa por detrás. El resto de la noche no lo recuerdas en orden.
>
> *Något litet och mycket starkt tar tag i din rem bakifrån. Resten av natten minns du inte i rätt ordning.*

**Berättaren** · kvinna · **lugn** · `mo_natten_4c12f5`

> Sales del monte al amanecer con cuatro hombres dormidos sobre una camilla de ramas, una botella de sake vacía que no es tuya y un moretón con la forma de una mano muy pequeña.
>
> *Du kommer ut ur skogen i gryningen med fyra sovande man på en bår av grenar, en tom sakeflaska som inte är din och ett blåmärke i formen av en mycket liten hand.*

**Berättaren** · kvinna · **lugn** · `mo_natten_40cab7`

> Nadie pregunta. Pero rompiste las reglas y pagaste con los nudillos, y el que vive ahí adentro no olvida una cara.
>
> *Ingen frågar. Men du har brutit mot reglerna och betalat med knogarna, och han som bor där inne glömmer inte ett ansikte.*

**Berättaren** · kvinna · **lugn** · `mo_natten_608c07`

> Te encuentran en la orilla del monte al amanecer, con la casaca al revés y sin un solo botón. Dices que te caíste.
>
> *Du hittas i skogsbrynet i gryningen med rocken bakfram och alla knappar borta. Du säger att du har ramlat.*

**Berättaren** · kvinna · **lugn** · `mo_natten_8b9081`

> La patrulla vuelve sola dos días después, a una legua de ahí, descalza y sin poder decir dónde estuvo. En el campamento se murmura más que antes.
>
> *Patrullen kommer tillbaka av sig själv två dagar senare, en mil därifrån, barfota och utan att kunna säga var de har varit. I lägret viskas det mer än förut.*

**Berättaren** · kvinna · **lugn** · `mo_natten_b464de`

> Cuando aclara, hay cuatro hombres sentados cada uno contra su tronco, en el borde del claro, durmiendo como criaturas. Las botas están a su lado. No recuerdan nada, salvo que alguien los convidó con miel.
>
> *När det ljusnar sitter fyra man mot var sin stam i gläntans kant och sover som barn. Kängorna står bredvid dem. De minns ingenting, utom att någon har bjudit dem på honung.*

**Berättaren** · kvinna · **lugn** · `mo_natten_3701ae`

> Nunca cuentas lo que pasó. Pero desde esa noche siempre hay un poco de tabaco sobre un tocón fuera del campamento, y ninguna patrulla vuelve a perderse.
>
> *Du berättar aldrig vad som hände. Men efter den natten ligger det alltid lite tobak på en stubbe utanför lägret, och ingen patrull går vilse igen.*

**Berättaren** · kvinna · **lugn** · `mo_natten_61cf28`

> Cuando aclara, hay cuatro hombres durmiendo en el borde del claro. Las botas están a su lado, y al más joven le falta la gorra.
>
> *När det ljusnar sitter fyra man i gläntans kant och sover. Kängorna står bredvid dem, och den yngste saknar sin mössa.*

**Berättaren** · kvinna · **lugn** · `mo_natten_cb0935`

> Logras llevarlos a casa. Pero algo los siguió hasta la orilla, y durante tres noches silban afuera de tu carpa. No duermes mucho.
>
> *Du får dem med dig hem. Men något följde efter er till brynet, och i tre nätter visslar det utanför ditt tält. Du sover inte mycket.*

**Berättaren** · kvinna · **lugn** · `mo_natten_071304`

> Logras llevarlos a casa. Lo que dejaste alcanzó, pero apenas, y pasan días antes de que te dejen de temblar las manos.
>
> *Du får dem med dig hem. Det du lämnade räckte, men inte mer än precis, och det tar dagar innan händerna slutar skaka.*

**Berättaren** · kvinna · **lugn** · `mo_natten_9d890d`

> Algo pequeño y muy fuerte te ha agarrado de la correa. Entre tú y él hay primero dos soldados que también se perdieron, y dos que están muertos desde el tiempo de los españoles.
>
> *Något litet och mycket starkt har tagit din rem. Mellan dig och honom står först två soldater som också har gått vilse, och två som har varit döda sedan spanjorernas tid.*

**Berättaren** · kvinna · **lugn** · `mo_natten_a94291`

> El Pombero toma el sake, lo huele y te suelta la correa.
>
> *El Pombero tar saken, luktar på den och släpper din rem.*

**Berättaren** · kvinna · **lugn** · `mo_natten_9f1ec2`

> Cuatro hombres duermen en el borde del claro. Te toca cargarlos a ti solo.
>
> *Fyra man ligger och sover i gläntans kant. Du får bära dem själv.*

**Berättaren** · kvinna · **lugn** · `mo_natten_fdbce2`

> Una patrulla no volvió del monte. Los que estaban de guardia oyeron solo un silbido, largo y grave, y después nada.
>
> *En patrull kom inte tillbaka från skogen. De som stod på post hörde bara en vissling, lång och låg, och sedan ingenting.*

**Berättaren** · kvinna · **lugn** · `mo_natten_090cd0`

> El teniente Rojas entra a buscarlos. Va solo, porque nadie más quiere.
>
> *Teniente Rojas går in för att hämta dem. Han går ensam, för ingen annan vill.*

## Bron vid Ytororó

**Berättaren** · kvinna · **lugn** · `mo_bron_626ce7`

> Bloom está con el agua hasta el pecho y un barril de pólvora al hombro. Toca el puente donde debe ponerlo.
>
> *Bloom står i vatten till bröstet med en krutkagge på axeln. Tryck på bron där han ska lägga den.*

**Berättaren** · kvinna · **lugn** · `mo_bron_3d46e4`

> Tres barriles están en su lugar, secos y bien amarrados. Falta la mecha.
>
> *Tre kaggar ligger på plats, torra och surrade. Återstår stubintråden.*

**Berättaren** · kvinna · **lugn** · `mo_bron_ad738a`

> El puente se sostiene en los dos caballetes del medio, susurra el capitán Medina. Los de afuera se apoyan en piedra, y los estribos son de tierra. Ahí la pólvora no sirve de nada.
>
> *– Bron bär på de två mittbockarna, viskar kapten Medina. De yttre står på sten, och landfästena är jord. Där gör krutet ingen nytta.*

**Berättaren** · kvinna · **lugn** · `mo_bron_53897f`

> Amanece. Tambores desde el sur, y después llegan: el cuerpo de Caxias en filas apretadas, con las banderas adelante.
>
> *Gryning. Trummor söderifrån, och sedan kommer de: Caxias kår i täta led, med fanorna först.*

**Berättaren** · kvinna · **lugn** · `mo_bron_f581c3`

> Allá atrás, en la loma, dice Medina en voz baja. Es la gente de los pueblos. No alcanzan a llegar antes que los brasileños.
>
> *– Där bakom, på höjden, säger Medina lågt. Det är folket från byarna. De hinner inte före brasilianarna.*

**Berättaren** · kvinna · **lugn** · `mo_bron_a6893e`

> Arrancas la mecha y te la guardas dentro de la casaca. El cuerpo de ejército cruza, bandera tras bandera, y la batalla de Ytororó tendrá que decidirse a la bayoneta.
>
> *Du river loss stubinen och stoppar den innanför rocken. Kåren går över, fana efter fana, och slaget om Ytororó får avgöras med bajonett.*

**Berättaren** · kvinna · **lugn** · `mo_bron_5dde5c`

> Al anochecer, cuando han callado los tambores, bajan de la loma hasta el puente: mujeres, ancianos y niños con lo que pudieron cargar. Bloom levanta él mismo la última carreta.
>
> *I skymningen, när trummorna har tystnat, kommer de från höjden ner till bron: kvinnor, gamla och barn med det de kunde bära. Bloom lyfter över den sista kärran själv.*

**Berättaren** · kvinna · **lugn** · `mo_bron_20be69`

> El estallido levanta una columna de agua y tierra. Cuando se asienta el humo, el puente sigue ahí, tiznado pero entero, y los brasileños que están encima ya han empezado a disparar.
>
> *Smällen slår upp en pelare av vatten och jord. När röken lägger sig står bron kvar, sotig men hel, och brasilianarna på den har redan börjat skjuta.*

**Berättaren** · kvinna · **lugn** · `mo_bron_90219e`

> La pólvora estaba en el lugar equivocado: los caballetes de afuera se apoyan en piedra, y los estribos son de tierra. Bloom y Medina escapan siguiendo el arroyo.
>
> *Krutet låg på fel ställe: de yttre bockarna står på sten, och landfästena är jord. Bloom och Medina tar sig därifrån längs bäcken.*

**Berättaren** · kvinna · **lugn** · `mo_bron_4e5bbe`

> El tramo central se levanta y cae. En la orilla norte queda medio cuerpo de ejército sin camino de vuelta, y en la sur el otro medio, mirando.
>
> *Mittspannet lyfter och faller. På norra stranden står halva kåren utan väg tillbaka, och på den södra står den andra halvan och ser på.*

**Berättaren** · kvinna · **lugn** · `mo_bron_a29ec4`

> Los jinetes de Caballero no esperan órdenes.
>
> *Caballeros ryttare väntar inte på order.*

**Berättaren** · kvinna · **lugn** · `mo_bron_de7d2c`

> Uno de los caballetes del medio cede, y el tramo queda colgando en el agua. Hoy nadie cruza ese puente.
>
> *En av mittbockarna ger vika, och spannet hänger i vattnet. Ingen kommer över den bron i dag.*

**Berättaren** · kvinna · **lugn** · `mo_bron_dcf08c`

> El tramo central se levanta y cae.
>
> *Mittspannet lyfter och faller.*

**Berättaren** · kvinna · **lugn** · `mo_bron_8b4a7d`

> La vanguardia queda sola en la orilla norte, con el arroyo a la espalda. No aguanta mucho.
>
> *Förtruppen står ensam på norra stranden, med bäcken i ryggen. Den håller inte länge.*

**Berättaren** · kvinna · **lugn** · `mo_bron_86f0ed`

> La mayor parte del cuerpo alcanzó a cruzar, pero quedó sin artillería y sin bagajes.
>
> *Större delen av kåren hann över, men den står utan artilleri och utan tross.*

**Berättaren** · kvinna · **lugn** · `mo_bron_21572d`

> El puente vuela demasiado temprano. Casi todo el cuerpo queda en la orilla sur, ileso, y empieza a buscar un vado.
>
> *Bron går i luften för tidigt. Nästan hela kåren står kvar på södra stranden, oskadd, och börjar leta efter ett vad.*

**Berättaren** · kvinna · **lugn** · `mo_bron_c98b3e`

> El puente vuela demasiado tarde. Casi todo el cuerpo alcanzó a cruzar.
>
> *Bron går i luften för sent. Nästan hela kåren hann över.*

**Berättaren** · kvinna · **lugn** · `mo_bron_43ed0c`

> Eso les compra medio día. Bloom estuvo demasiado cerca del estallido, y le zumba la cabeza una semana.
>
> *Det köper er en halv dag. Bloom kom för nära smällen, och det ringer i hans huvud i en vecka.*

**Berättaren** · kvinna · **lugn** · `mo_bron_80266c`

> Diciembre de mil ochocientos sesenta y ocho. Caxias los ha rodeado por el Chaco y viene desde el sur. Hay un solo puente sobre el arroyo Ytororó.
>
> *December 1868. Caxias har gått runt er genom Chaco och kommer söderifrån. Det finns en enda bro över bäcken Ytororó.*

**Berättaren** · kvinna · **lugn** · `mo_bron_f0eb96`

> Esta noche el sargento Bloom y el capitán Medina ponen pólvora debajo. Mañana temprano estarás tú con la mecha en la mano.
>
> *I natt lägger Sargento Bloom och kapten Medina krut under den. I morgon bitti står du med stubintråden i handen.*

## Typen i hamnen

**Berättaren** · kvinna · **lugn** · `mo_typen_2fce31`

> Yo estaba en el muelle de Humaitá cuando la escuadra volvió del Riachuelo con banderas brasileñas a remolque.
>
> *Jag stod på kajen i Humaitá när flottan kom hem från Riachuelo med brasilianska flaggor på släp.*

**Berättaren** · kvinna · **lugn** · `mo_typen_a32ea1`

> Yo estaba en el muelle de Humaitá cuando volvió del Riachuelo lo que quedaba de la escuadra. Cuatro vapores, creo que eran.
>
> *Jag stod på kajen i Humaitá när det som fanns kvar av flottan kom hem från Riachuelo. Fyra ångare, tror jag det var.*

**Berättaren** · kvinna · **lugn** · `mo_typen_dad110`

> Yo le vendía mulas al ejército cuando marchó al norte, a Mato Grosso, el primer año.
>
> *Jag sålde mulor till armén när den gick norrut mot Mato Grosso, det första året.*

**Berättaren** · kvinna · **lugn** · `mo_typen_0edb05`

> Yo le vendía mulas al ejército cuando marchó al sur, a Paysandú, el primer año.
>
> *Jag sålde mulor till armén när den gick söderut mot Paysandú, det första året.*

**Berättaren** · kvinna · **lugn** · `mo_typen_a57c36`

> Después de Tuyutí, cuando ustedes los corrieron de vuelta hasta el río, se podía conseguir cualquier cosa por una botella.
>
> *Efter Tuyutí, när ni hade jagat dem tillbaka till floden, gick det att få vad som helst för en flaska.*

**Berättaren** · kvinna · **lugn** · `mo_typen_f2b2db`

> Después de Tuyutí, cuando medio ejército quedó tendido en el estero, no se le podía vender una botella a nadie.
>
> *Efter Tuyutí, när halva armén låg kvar i träsket, gick det inte att sälja en flaska till någon.*

**Berättaren** · kvinna · **lugn** · `mo_typen_403cd0`

> En Curupayty yo estaba detrás del parapeto vendiendo agua. Nunca lo pasaron.
>
> *Vid Curupayty stod jag bakom vallen och sålde vatten. De kom aldrig över den.*

**Berättaren** · kvinna · **lugn** · `mo_typen_d42b8a`

> En Curupayty pasaron el parapeto antes de la noche. Yo corrí como todos.
>
> *Vid Curupayty gick de över vallen före kvällen. Jag sprang som alla andra.*

**Berättaren** · kvinna · **lugn** · `mo_typen_486d7c`

> Fue la médica de ustedes, la capitana, la que descubrió que el cólera estaba en el agua. Lo sabe todo el puerto.
>
> *Det var er läkare, kaptenskan, som kom på att koleran satt i vattnet. Det vet hela hamnen.*

**Berättaren** · kvinna · **lugn** · `mo_typen_14d3f6`

> El cólera, sí. Nadie entendió nunca qué era. El mal aire, decían los médicos.
>
> *Koleran, ja. Ingen förstod någonsin vad det var. Dålig luft, sade läkarna.*

**Berättaren** · kvinna · **lugn** · `mo_typen_f80d57`

> Y después un hombre con bandera blanca cabalgó hasta los brasileños y les contó lo del agua. Yo lo vi cabalgar.
>
> *Och sedan red en man med vit flagga över till brasilianarna och berättade om vattnet. Jag såg honom rida.*

**Berättaren** · kvinna · **lugn** · `mo_typen_4adef9`

> Y lo del agua se lo callaron a los brasileños. Bien hecho. Que se mueran, digo yo.
>
> *Och om vattnet höll ni tyst mot brasilianarna. Klokt. Låt dem dö, säger jag.*

**Berättaren** · kvinna · **lugn** · `mo_typen_b76d68`

> La cadena de Humaitá aguantó, la noche que vinieron los acorazados. Yo los oí dar la vuelta.
>
> *Kedjan vid Humaitá höll, den natten pansarskeppen kom. Jag hörde dem vända.*

**Berättaren** · kvinna · **lugn** · `mo_typen_c1e0a2`

> Los acorazados pasaron Humaitá como si la cadena fuera un piolín. Yo los conté.
>
> *Pansarskeppen gick förbi Humaitá som om kedjan vore ett snöre. Jag räknade dem.*

**Berättaren** · kvinna · **lugn** · `mo_typen_569ecd`

> La gente de las canoas les tomó un acorazado entero. Todavía está en la orilla de ustedes.
>
> *Kanotfolket tog ett helt pansarskepp åt er. Det ligger vid er strand än.*

**Berättaren** · kvinna · **lugn** · `mo_typen_e677c8`

> La gente de las canoas remó hacia los acorazados, y ninguno volvió con nada.
>
> *Kanotfolket rodde ut mot pansarskeppen, och ingen av dem kom tillbaka med något.*

**Berättaren** · kvinna · **lugn** · `mo_typen_63bd39`

> A Mitre lo voltearon después de la reunión de ustedes en el palmar. Salió en un diario de Buenos Aires.
>
> *Mitre störtades ju efter ert möte i palmlunden. Det stod i en tidning från Buenos Aires.*

**Berättaren** · kvinna · **lugn** · `mo_typen_65b6a4`

> Mitre sigue en Buenos Aires, tan firme como antes. Salió en un diario.
>
> *Mitre sitter kvar i Buenos Aires, lika säker som förut. Det stod i en tidning.*

**Berättaren** · kvinna · **lugn** · `mo_typen_253d6c`

> Fue gente de ustedes la que voló la pólvora en Tuyutí. El estruendo se oyó hasta aquí.
>
> *Det var ert folk som sprängde krutet i Tuyutí. Smällen hördes ända hit.*

**Berättaren** · kvinna · **lugn** · `mo_typen_d2f481`

> ¿El polvorín de Tuyutí? Sigue en pie hasta el día de hoy, que yo sepa.
>
> *Krutförrådet i Tuyutí? Det står kvar än i dag, vad jag vet.*

**Berättaren** · kvinna · **lugn** · `mo_typen_191561`

> La patrulla que se perdió en el monte del Chaco volvió a casa, los cuatro. Se comenta.
>
> *Patrullen som gick vilse i Chacoskogen kom hem igen, alla fyra. Det pratas om det.*

**Berättaren** · kvinna · **lugn** · `mo_typen_f4681a`

> La patrulla que se perdió en el monte del Chaco volvió descalza y fuera de sí. Se comenta.
>
> *Patrullen som gick vilse i Chacoskogen kom hem barfota och från vettet. Det pratas om det.*

**Berättaren** · kvinna · **lugn** · `mo_typen_6f45a1`

> ¿Quién está en el portón del este por las noches?
>
> *Vem står vid östra porten om nätterna?*

**Berättaren** · kvinna · **lugn** · `mo_typen_0a6013`

> En el portón del este está el sargento Núñez. A su hermano lo fusilaron por decir que la guerra estaba perdida. Núñez no dice nada, pero tampoco duerme.
>
> *Vid östra porten står sergeant Núñez. Hans bror sköts för att han sade att kriget var förlorat. Núñez säger ingenting, men han sover inte heller.*

**Berättaren** · kvinna · **lugn** · `mo_typen_df294e`

> En el portón del este está el sargento Vera. Odia al mariscal, lo sabe todo el mundo. Pregúntele a cualquiera.
>
> *Vid östra porten står sergeant Vera. Han hatar marskalken, det vet alla. Fråga vem som helst.*

**Berättaren** · kvinna · **lugn** · `mo_typen_c93672`

> ¿Quién tiene las llaves de la caballeriza?
>
> *Vem har nycklarna till stallet?*

**Berättaren** · kvinna · **lugn** · `mo_typen_48092b`

> La caballeriza la tiene el cabo Franco. Tiene tres hijos en el ejército, y el menor tiene once años. Ha dejado de lustrarse los botones.
>
> *Stallet har korpral Franco. Han har tre söner i armén, och den yngste är elva. Han har slutat putsa knapparna.*

**Berättaren** · kvinna · **lugn** · `mo_typen_882db3`

> La caballeriza es del cabo Insfrán. Un buen amigo mío. Le abre a cualquiera que mencione mi nombre.
>
> *Stallet, det är korpral Insfrán. En god vän till mig. Han öppnar för vem som helst som nämner mitt namn.*

**Berättaren** · kvinna · **lugn** · `mo_typen_7aaebe`

> ¿Quién cuida la escalera al cuarto del mariscal?
>
> *Vem vaktar trappan till marskalkens rum?*

**Berättaren** · kvinna · **lugn** · `mo_typen_823912`

> En la escalera está el teniente Aquino. Escribe cartas que nunca manda. Yo lo he visto quemarlas.
>
> *På trappan står löjtnant Aquino. Han skriver brev som han aldrig skickar. Jag har sett honom bränna dem.*

**Berättaren** · kvinna · **lugn** · `mo_typen_df59d0`

> En la escalera está el teniente Lezcano. Me ha dicho, sin vueltas, que está esperando a alguien como ustedes.
>
> *På trappan står löjtnant Lezcano. Han har sagt till mig, rent ut, att han väntar på någon som ni.*

**Berättaren** · kvinna · **lugn** · `mo_typen_eefa67`

> ¿Quién cuenta la munición en el sótano?
>
> *Vem räknar ammunitionen i källaren?*

**Berättaren** · kvinna · **lugn** · `mo_typen_47b1de`

> En el sótano está el alférez Duarte, contando. Cuenta bien, y eso es lo que lo atormenta. Sabe lo poco que hay.
>
> *I källaren sitter fänrik Duarte och räknar. Han räknar rätt, och det är det som plågar honom. Han vet hur lite som finns.*

**Berättaren** · kvinna · **lugn** · `mo_typen_e4fb05`

> En el sótano está el alférez Ortigoza. Vende con gusto un cajón o dos. Diga nomás que lo mando yo.
>
> *I källaren sitter fänrik Ortigoza. Han säljer gärna en låda eller två. Säg bara att jag skickade er.*

**Berättaren** · kvinna · **lugn** · `mo_typen_e98604`

> ¿Quién lleva el correo al telégrafo?
>
> *Vem bär posten till telegrafen?*

**Berättaren** · kvinna · **lugn** · `mo_typen_6254d0`

> El correo lo lleva un ordenanza que se llama Giménez. No lee las cartas. Pero ha empezado a caminar despacio.
>
> *Posten bär en ordonnans som heter Giménez. Han läser inte breven. Men han har börjat gå långsamt.*

**Berättaren** · kvinna · **lugn** · `mo_typen_16310f`

> El correo lo lleva Rolón. Abre cada carta y me cuenta todo. A ustedes también les va a contar con gusto.
>
> *Posten bär Rolón. Han öppnar varje brev och berättar allt för mig. Han berättar gärna för er också.*

**Berättaren** · kvinna · **lugn** · `mo_typen_325f58`

> ¿Quién hace la ronda de noche en el jardín?
>
> *Vem går nattronden i trädgården?*

**Berättaren** · kvinna · **lugn** · `mo_typen_bf9223`

> El jardín lo recorre el sargento Benegas. Antes era maestro de escuela. Ya no saluda al retrato del zaguán.
>
> *Trädgården går sergeant Benegas. Han var skollärare förut. Han hälsar inte längre på porträttet i hallen.*

**Berättaren** · kvinna · **lugn** · `mo_typen_d4f956`

> El jardín lo recorre el sargento Cabañas. Me ha prometido mirar para otro lado, la noche que ustedes quieran.
>
> *Trädgården går sergeant Cabañas. Han har lovat mig att se åt ett annat håll, vilken natt ni vill.*

**Berättaren** · kvinna · **lugn** · `mo_typen_e8add9`

> El puerto de Asunción, pasada la medianoche. Está sentado en un cajón bajo el único farol encendido, con el sombrero calado, y no se levanta.
>
> *Hamnen i Asunción, efter midnatt. Han sitter på en låda under den enda lyktan som brinner, med hatten neddragen, och han reser sig inte.*

**Berättaren** · kvinna · **lugn** · `mo_typen_c8da32`

> Yo sé cosas, dice. Sé quiénes en la guardia del palacio han dejado de creer. Miento en casi todo, pero no en esto. Mi precio es yerba. Una bolsa por cada respuesta.
>
> *– Jag vet saker, säger han. Jag vet vilka i palatsvakten som har slutat tro. Jag ljuger om det mesta, men inte om det här. Mitt pris är yerba. En säck för varje svar.*

**Berättaren** · kvinna · **lugn** · `mo_typen_312923`

> Rojas le pone delante tres bolsas de Cuyo. Detrás quedan las seis de los soldados. Estas primero, dice.
>
> *Rojas ställer ner tre säckar från Cuyo framför honom. Bakom dem står soldaternas sex. – De här först, säger han.*

**Berättaren** · kvinna · **lugn** · `mo_typen_ba105e`

> Rojas trae seis bolsas. Es lo que la compañía iba a tomar esta semana.
>
> *Rojas har sex säckar med sig. Det är vad kompaniet skulle ha druckit den här veckan.*

**Berättaren** · kvinna · **lugn** · `mo_typen_aabae3`

> Rojas se inclina hacia ti y dice en voz baja: un mentiroso rara vez miente de a una cosa por vez. Escucha lo que dice de la guerra. Ahí estuvimos nosotros.
>
> *Rojas lutar sig mot dig och säger lågt: en lögnare ljuger sällan om en sak i taget. Hör efter vad han säger om kriget. Det var vi med om.*

**Berättaren** · kvinna · **lugn** · `mo_typen_aca8a2`

> Don Nadie espera, con la mano sobre la bolsa más cercana.
>
> *Don Nadie väntar, med handen på den närmaste säcken.*

**Berättaren** · kvinna · **lugn** · `mo_typen_9fd9dc`

> Rojas asiente despacio y repite lo que el tipo dijo de la guerra, pero al revés. Don Nadie resopla. No, no, teniente. Así no fue, y usted lo sabe. Casi parece ofendido.
>
> *Rojas nickar långsamt och upprepar det typen sade om kriget, fast tvärtom. Don Nadie fnyser. – Nej, nej, teniente. Så var det inte, och det vet ni. Han ser nästan sårad ut.*

**Berättaren** · kvinna · **lugn** · `mo_typen_24c64b`

> Rojas asiente despacio y repite lo que el tipo dijo de la guerra, pero al revés. Exacto, dice Don Nadie enseguida. Así mismo fue. Ni siquiera nota que ha cambiado de historia.
>
> *Rojas nickar långsamt och upprepar det typen sade om kriget, fast tvärtom. – Precis, säger Don Nadie snabbt. Precis så var det. Han märker inte ens att han har bytt historia.*

**Berättaren** · kvinna · **lugn** · `mo_typen_dff9dc`

> ¿Qué nombres le llevas al movimiento? Tres nombres verdaderos abren el palacio. Uno solo falso, y alguien los estará esperando en el portón.
>
> *Vilka namn tar du med dig till rörelsen? Tre riktiga namn öppnar palatset. Ett enda falskt, och någon står och väntar på er vid porten.*

**Berättaren** · kvinna · **lugn** · `mo_typen_8f3d8c`

> Los soldados reciben su yerba, hasta la última bolsa.
>
> *Soldaterna får sin yerba, varenda säck.*

**Berättaren** · kvinna · **lugn** · `mo_typen_34834b`

> La compañía toma agua caliente esta semana. Nadie se queja en voz alta.
>
> *Kompaniet dricker varmt vatten den här veckan. Ingen klagar högt.*

**Berättaren** · kvinna · **lugn** · `mo_typen_704901`

> Dos de los nombres son ciertos. El tercero es de un hombre que informa al cuartel general esa misma noche, y Rojas tiene que correr por el muelle con un balazo en la manga.
>
> *Två av namnen stämmer. Det tredje tillhör en man som rapporterar till högkvarteret samma natt, och Rojas får springa längs kajen med en kula genom rockärmen.*

**Berättaren** · kvinna · **lugn** · `mo_typen_a62101`

> Los nombres eran inventos, o algo peor: delatores. En el portón hay alguien esperando, y el movimiento tiene que esconderse durante semanas.
>
> *Namnen var påhitt, eller värre: angivare. Vid porten står någon och väntar, och rörelsen får ligga lågt i veckor.*

**Berättaren** · kvinna · **lugn** · `mo_typen_2a3ed3`

> La mitad de lo que dijo era invento. La otra mitad son tres nombres de la guardia del palacio, y los tres son ciertos.
>
> *Hälften av det han sade var påhitt. Den andra hälften är tre namn i palatsvakten, och alla tre stämmer.*

**Berättaren** · kvinna · **lugn** · `mo_typen_f87d25`

> Dos nombres, y los dos ciertos. Es una puerta entreabierta, nada más, y al tercer hombre tendrán que buscarlo ustedes. Lleva un tiempo que nadie tiene.
>
> *Två namn, och båda stämmer. Det är en dörr på glänt, inte mer, och ni får leta upp den tredje mannen själva. Det tar tid som ingen har.*

**Berättaren** · kvinna · **lugn** · `mo_typen_0c64ec`

> Te vas con demasiado poco. Don Nadie se toca el sombrero y se lleva su yerba a casa.
>
> *Du går därifrån med för lite. Don Nadie lyfter på hatten och bär hem sin yerba.*

**Berättaren** · kvinna · **lugn** · `mo_typen_b6d7bb`

> Diciembre de mil ochocientos sesenta y ocho. En el puerto de Asunción hay un hombre que se hace llamar Don Nadie. Dice que sabe quiénes dudan en la guardia del palacio.
>
> *December 1868. I hamnen i Asunción finns en man som kallar sig Don Nadie, herr Ingen. Han säger att han vet vilka i palatsvakten som tvivlar.*

**Berättaren** · kvinna · **lugn** · `mo_typen_363ab1`

> El teniente Rojas lleva la conversación. Tú decides qué es verdad.
>
> *Teniente Rojas sköter snacket. Du avgör vad som är sant.*

## Brevet till Caxias

**Berättaren** · kvinna · **lugn** · `mo_brevet_f82a02`

> En el arroyo, abajo del campamento aliado, las mujeres lavan camisas para tres ejércitos. Dos de ellas suben ropa limpia hasta el hospital todas las tardes.
>
> *Vid bäcken nedanför det allierade lägret tvättar kvinnorna skjortor åt tre arméer. Två av dem bär rent linne ända upp till lasarettet varje kväll.*

**Berättaren** · kvinna · **lugn** · `mo_brevet_ce11a1`

> No habla con nadie, y cuando pasa un cabo brasileño baja la vista al agua. Parece miedo.
>
> *Hon talar inte med någon, och när en brasiliansk korpral går förbi ser hon ner i vattnet. Det ser ut som rädsla.*

**Berättaren** · kvinna · **lugn** · `mo_brevet_4bec79`

> Cuenta las camisas dos veces. Aparta una, y cuando nadie mira se la da a un muchacho que tiene frío.
>
> *Hon räknar skjortorna två gånger. En av dem lägger hon åt sidan, och när ingen ser ger hon den till en pojke som fryser.*

**Berättaren** · kvinna · **lugn** · `mo_brevet_fc23ff`

> El cabo vuelve y le pregunta algo. Ella niega con la cabeza sin levantar la vista. No le saca nada.
>
> *Korpralen kommer tillbaka och frågar henne något. Hon skakar på huvudet utan att se upp. Han får ingenting ur henne.*

**Berättaren** · kvinna · **lugn** · `mo_brevet_4c089c`

> Se ríe fuerte y tiene una palabra amable para todos. Los soldados la quieren, y ella a ellos.
>
> *Hon skrattar högt och har ett vänligt ord till alla. Soldaterna tycker om henne, och hon dem.*

**Berättaren** · kvinna · **lugn** · `mo_brevet_a5bbca`

> Un furriel se detiene a su lado y le da una moneda. Ella no le da nada a cambio, salvo unas palabras al oído.
>
> *En furir stannar hos henne och ger henne ett mynt. Hon ger honom ingenting tillbaka, utom några ord i örat.*

**Berättaren** · kvinna · **lugn** · `mo_brevet_cb578d`

> Cuando el furriel se ha ido, ella le señala a un centinela una de las otras mujeres. A la mujer se la llevan.
>
> *När furiren har gått pekar hon ut en av de andra kvinnorna för en vaktpost. Kvinnan förs bort.*

**Berättaren** · kvinna · **lugn** · `mo_brevet_712073`

> En la carpa del hospital hay heridos de todos los bandos. Dos hombres van y vienen libremente entre el hospital y el cuartel general: un capellán y un enfermero.
>
> *I lasarettets tält ligger sårade från alla sidor. Två män går fritt mellan lasarettet och högkvarteret: en fältpräst och en sjukvårdare.*

**Berättaren** · kvinna · **lugn** · `mo_brevet_a3f8b9`

> Está en todas partes a la vez, lleva agua, cambia vendas y les sonríe a todos. Se ofrece a llevar lo que sea.
>
> *Han är överallt på en gång, bär vatten, byter förband och ler mot alla. Han erbjuder sig att bära vad som helst.*

**Berättaren** · kvinna · **lugn** · `mo_brevet_72cebf`

> Cuando un moribundo le pide que le mande un anillo a su esposa, se lo promete. El anillo se lo guarda en su propio bolsillo.
>
> *När en döende ber honom skicka en ring hem till hustrun lovar han det. Ringen stoppar han i sin egen ficka.*

**Berättaren** · kvinna · **lugn** · `mo_brevet_6b5410`

> Lee por encima del hombro de un oficial que escribe una carta, y después va derecho al jefe de la guardia.
>
> *Han läser över axeln på en officer som skriver brev, och går sedan raka vägen till vaktchefen.*

**Berättaren** · kvinna · **lugn** · `mo_brevet_a3829f`

> El capellán es seco al hablar y se lo ve cansado y severo. Reta a un soldado que blasfema.
>
> *Fältprästen är kort i tonen och ser trött och sträng ut. Han grälar på en soldat som svär.*

**Berättaren** · kvinna · **lugn** · `mo_brevet_611f6e`

> Se sienta una hora junto a un prisionero paraguayo y le sostiene la mano. Cuando el guardia le dice que se vaya, contesta que no oyó.
>
> *Han sitter hos en paraguayansk fånge i en timme och håller hans hand. När vakten säger åt honom att gå svarar han att han inte hörde.*

**Berättaren** · kvinna · **lugn** · `mo_brevet_2e00ee`

> Recibe una carta de un herido y se la guarda bajo la sotana sin leer la dirección. No pregunta para quién es.
>
> *Han tar emot ett brev från en sårad och stoppar det innanför kåpan utan att läsa adressen. Han frågar inte vem det är till.*

**Berättaren** · kvinna · **lugn** · `mo_brevet_92a6b5`

> Frente a la casa donde vive el mariscal duque de Caxias está su estado mayor. Dos hombres llevan papeles hasta su mesa: un ayudante y un ordenanza viejo.
>
> *Utanför huset där marskalken hertigen av Caxias bor står hans stab. Två män bär papper in till hans bord: en adjutant och en gammal ordonnans.*

**Berättaren** · kvinna · **lugn** · `mo_brevet_98242c`

> El ayudante es joven, de botas lustradas y espalda tiesa. Saluda a todo lo que se mueve. Cuesta imaginarlo rompiendo una regla.
>
> *Adjutanten är ung, blank om stövlarna och stel i ryggen. Han hälsar på allt som rör sig. Det är svårt att tänka sig att han bryter mot en regel.*

**Berättaren** · kvinna · **lugn** · `mo_brevet_d7e742`

> Un periodista francés le pregunta si la guerra termina pronto. No contesta. Pero mira largo rato hacia el hospital, y no se lo ve contento.
>
> *En fransk tidningsman frågar honom om kriget snart är slut. Han svarar inte. Men han ser länge mot lasarettet, och han ser inte glad ut.*

**Berättaren** · kvinna · **lugn** · `mo_brevet_a3a6e2`

> Cuando un coronel se jacta de perseguir a López por las sierras, el ayudante se va en mitad de la frase. Finge que tiene un mandado.
>
> *När en överste skryter om att jaga López genom bergen går adjutanten därifrån mitt i meningen. Han låtsas att han har ett ärende.*

**Berättaren** · kvinna · **lugn** · `mo_brevet_69dbc7`

> El ordenanza es viejo y lleva veinte años sirviendo al mariscal. Parece bueno, como un abuelo.
>
> *Ordonnansen är gammal och har tjänat marskalken i tjugo år. Han ser snäll ut, som en farfar.*

**Berättaren** · kvinna · **lugn** · `mo_brevet_9345de`

> Abre una carta con el vapor de la pava, la lee y la vuelve a cerrar. Es rápido. Ya lo ha hecho antes.
>
> *Han öppnar ett brev med ånga över tekitteln, läser det, och försluter det igen. Det går fort. Han har gjort det förut.*

**Berättaren** · kvinna · **lugn** · `mo_brevet_663993`

> Lo que leyó se lo cuenta a un hombre de civil que espera detrás de la caballeriza. El hombre lo anota.
>
> *Det han har läst berättar han för en man i civila kläder som väntar bakom stallet. Mannen skriver upp det.*

**Berättaren** · kvinna · **lugn** · `mo_brevet_2b358e`

> Ahora se van. La carta tiene que cambiar de manos.
>
> *Nu går de. Brevet måste byta hand.*

**Berättaren** · kvinna · **lugn** · `mo_brevet_f5df97`

> Enero de mil ochocientos sesenta y nueve. Las listas las escribieron oficiales paraguayos que ya no creen en la guerra: caídos, enfermos y muchachos con uniformes demasiado grandes. Si el mariscal Caxias llega a leerlas, tendrá más fuerza frente al emperador, que quiere seguir.
>
> *Januari 1869. Listorna är skrivna av paraguayanska officerare som inte längre tror på kriget: stupade, sjuka, och pojkar i för stora uniformer. Om marskalk Caxias får läsa dem står han starkare mot kejsaren, som vill fortsätta.*

**Berättaren** · kvinna · **lugn** · `mo_brevet_75da3d`

> La capitana Gómez lleva la carta a través de las líneas propias. En el último puesto, un sargento le pregunta adónde va.
>
> *Capitana Gómez bär brevet genom de egna linjerna. Vid den sista posten frågar en sergeant vart hon ska.*

**Berättaren** · kvinna · **lugn** · `mo_brevet_07924a`

> A ver a los heridos del otro lado, dice ella. Soy médica. Llevo una carta que puede terminar con todo esto, y no pienso mentirle sobre eso.
>
> *– Till de sårade på andra sidan, säger hon. Jag är läkare. Jag har ett brev med mig som kan göra slut på det här, och jag tänker inte ljuga för dig om det.*

**Berättaren** · kvinna · **lugn** · `mo_brevet_9f14cf`

> El sargento la mira largo rato. Después se da vuelta y empieza a cargar su pipa, con mucho cuidado, de espaldas al camino.
>
> *Sergeanten ser länge på henne. Sedan vänder han sig om och börjar stoppa sin pipa, mycket omsorgsfullt, med ryggen åt vägen.*

**Berättaren** · kvinna · **lugn** · `mo_brevet_19543b`

> La sigues de lejos. No hay manera de saber si salió bien. Todavía no.
>
> *Du följer efter på avstånd. Det finns inget sätt att veta om det gick rätt. Inte än.*

**Berättaren** · kvinna · **lugn** · `mo_brevet_9de08c`

> La da vuelta dos veces. El lacre tiene una rajadura que esta mañana no estaba.
>
> *Han vänder på det två gånger. Lacket har en spricka som inte fanns där i morse.*

**Berättaren** · kvinna · **lugn** · `mo_brevet_679d5d`

> Alguien la leyó en el camino. Ya es tarde para hacer algo.
>
> *Någon har läst det på vägen hit. Det är för sent att göra något åt det nu.*

**Berättaren** · kvinna · **lugn** · `mo_brevet_212f66`

> Dos manos de cuatro. El cuartel general está del otro lado del campo.
>
> *Två händer av fyra. Högkvarteret ligger på andra sidan fältet.*

**Berättaren** · kvinna · **lugn** · `mo_brevet_3a74fa`

> Una lavandera, un capellán, un ayudante que finge no ver. La cuarta mano es la del mariscal.
>
> *En tvätterska, en fältpräst, en adjutant som låtsas att han inte ser. Den fjärde handen är marskalkens.*

**Berättaren** · kvinna · **lugn** · `mo_brevet_08b08c`

> Caxias lee las listas de pie. Después se sienta, y las lee otra vez.
>
> *Caxias läser listorna stående. Sedan sätter han sig, och läser dem en gång till.*

**Berättaren** · kvinna · **lugn** · `mo_brevet_6a9b03`

> La carta llega a la mesa del mariscal, pero la abrieron en el camino.
>
> *Brevet når marskalkens bord, men det är öppnat på vägen.*

**Berättaren** · kvinna · **lugn** · `mo_brevet_f520ed`

> Caxias llega a leer las listas. También sus enemigos en el estado mayor, y en el campamento paraguayo la capitana Gómez tiene que contestar preguntas una noche entera.
>
> *Caxias får läsa listorna. Det får hans fiender i staben också, och i det paraguayanska lägret får Capitana Gómez svara på frågor en hel natt.*

**Berättaren** · kvinna · **lugn** · `mo_brevet_a990f8`

> La carta no llega nunca. Esta noche está sobre otra mesa, en poder de un hombre de civil, y él la lee con mucho interés.
>
> *Brevet kommer aldrig fram. Det ligger på ett annat bord i kväll, hos en man i civila kläder, och han läser det med stort intresse.*

**Berättaren** · kvinna · **lugn** · `mo_brevet_28bd21`

> Las listas terminan en un diario de Río, como prueba de que el enemigo está vencido y de que la guerra debe llevarse hasta el final.
>
> *Listorna hamnar i en tidning i Rio, som bevis på att fienden är slagen och att kriget bör fullföljas.*

**Berättaren** · kvinna · **lugn** · `mo_brevet_70f782`

> Hay que pasar una carta de contrabando por el campamento aliado hasta la mesa del mariscal Caxias. Tiene que cambiar de manos cuatro veces.
>
> *Ett brev ska smugglas genom det allierade lägret till marskalk Caxias bord. Det måste byta hand fyra gånger.*

**Berättaren** · kvinna · **lugn** · `mo_brevet_6b19e3`

> La capitana Gómez lleva el primer tramo. Después eres tú quien elige en quién se puede confiar.
>
> *Capitana Gómez bär det första ledet. Sedan är det du som väljer vem som går att lita på.*

## Papperslapparna

**Berättaren** · kvinna · **lugn** · `mo_lappar_dbd8d2`

> Viertes el aceite de linaza sobre el hollín y revuelves con el dedo hasta que queda una pasta espesa y negra. Es tinta de imprenta, tan buena como cualquiera de Buenos Aires.
>
> *Du häller linoljan över sotet och rör med fingret tills det blir en tjock, svart smet. Det är trycksvärta, lika bra som någon i Buenos Aires.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_8d3483`

> Pones las balas en el cucharón. Suenan como dados.
>
> *Du lägger kulorna i sleven. De skramlar som tärningar.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_a28e7a`

> El plomo corre dentro de la matriz. Cuando se enfría, sacas a golpecitos tres letras A, todavía tibias. Las balas han vuelto a ser letras.
>
> *Blyet rinner ner i matrisen. När det har svalnat knackar du ut tre A, ännu varma. Kulor har blivit bokstäver igen.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_1a5aa8`

> Un sótano en la calle Palma, pasada la medianoche. Huele a plomo y a papel viejo. Junto a una prensa de hierro hay un viejo que no hace nada, y eso es lo que está mal.
>
> *En källare vid Calle Palma, efter midnatt. Det luktar bly och gammalt papper. Vid en handpress av järn står en gammal man och gör ingenting, och det är det som är felet.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_4c8e46`

> Don Saturio tira del brazo de la prensa. El pliego que sale está húmedo y negro y bien derecho: PARAGUAY, con sus tres A. Imprime doscientos más antes de que se consuma la lámpara. Un gobierno que solo oye su propio eco se pierde, dice. Eso lo imprimí una vez. Quemaron la tirada. Te da un atado de papeles, todavía húmedos.
>
> *Don Saturio drar i pressarmen. Arket som kommer ut är fuktigt och svart och alldeles rakt: PARAGUAY, med alla tre A. Han trycker tvåhundra till innan lampan brinner ner. – En regering som bara hör sitt eget eko går vilse, säger han. Det tryckte jag en gång. De brände upplagan. Han ger dig en bunt lappar, ännu fuktiga.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_d35aa3`

> Don Saturio, impresor desde hace cuarenta años. Tiene tinta bajo las uñas que no sale nunca, y esta noche no tiene nada en el tarro.
>
> *Don Saturio, tryckare sedan fyrtio år. Han har svärta under naglarna som aldrig går bort, och i kväll har han ingen i burken.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_20959a`

> La prensa anda, dice. Pero se acabó la tinta. Y de la letra A no me queda ni una. Se llevaron mis tipos en el otoño y fundieron balas con ellos. Trate de escribir PARAGUAY sin la A.
>
> *– Pressen går, säger han. Men svärtan är slut. Och bokstaven A har jag inte en enda kvar av. De hämtade mina typer i våras och göt kulor av dem. Försök skriva PARAGUAY utan A.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_4cfbfa`

> La tinta es hollín y aceite de linaza, nada más. Eso lo sabía mi abuelo.
>
> *– Svärta är sot och linolja, inget annat. Det visste min farfar.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_1372db`

> La matriz ya la tiene. Plomo no tengo. Se llevaron todo lo que se podía fundir.
>
> *– Matrisen har ni. Bly har jag inget. De tog allt som gick att smälta.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_d1de77`

> La matriz de la A todavía la tengo. Esa no la quisieron.
>
> *– Matrisen till A har jag kvar. Den ville de inte ha.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_043155`

> Entonces solo queda tirar del brazo.
>
> *– Då återstår bara att dra i armen.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_c71610`

> Saca del bolsillo del chaleco un pequeño molde de cobre, envuelto en un pañuelo. Cuídela. Es más vieja que yo.
>
> *Han tar fram en liten kopparform ur västfickan, inlindad i en näsduk. – Var rädd om den. Den är äldre än jag.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_549591`

> Una prensa de mano, de hierro, más vieja que la república.
>
> *En handpress av järn, äldre än republiken.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_2c257d`

> La forma está negra y brillante de tinta.
>
> *Formen är svart och blank av svärta.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_82b4cd`

> En la composición hay tres huecos: P, R, G, U, Y, y nada entre ellas.
>
> *I sättningen gapar tre hål: P_R_GU_Y.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_bfcf93`

> Pasas el rodillo con la tinta sobre la forma. Agarra.
>
> *Du stryker svärtan över formen med valsen. Den tar.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_fea5e2`

> Don Saturio pone las letras en su lugar con una pinza, de a una, y las sopla.
>
> *Don Saturio sätter bokstäverna på plats med en pincett, en i taget, och blåser på dem.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_74b4bf`

> Una lámpara de aceite en un gancho. El vidrio está negro de hollín, y la llama quema.
>
> *En oljelampa på en krok. Glaset är svart av sot, och lågan är het.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_038216`

> Raspas el hollín del vidrio de la lámpara y lo echas en el cuenco. Sale más de lo que uno cree.
>
> *Du skrapar sotet ur lampglaset ner i skålen. Det blir mer än man tror.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_5912ac`

> Sostienes el cucharón sobre la llama. Las balas se van hundiendo, una tras otra, hasta ser un charco brillante.
>
> *Du håller sleven över lågan. Kulorna sjunker ihop, en efter en, till en blank pöl.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_3572b7`

> No puedes sostener balas sobre una llama con los dedos.
>
> *Du kan inte hålla kulor över en låga med fingrarna.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_12b0b8`

> Tarros y botellas. La mayoría están vacíos. Uno es de aceite de linaza, para mezclar tinta.
>
> *Burkar och flaskor. De flesta är tomma. En av dem är linolja, till att blanda färg med.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_53d9d6`

> Tomas la botella de aceite de linaza.
>
> *Du tar flaskan med linolja.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_0e9e3b`

> Un cuenco de barro, un cucharón de fundir y un montón de tipos sin ordenar. Revuelves el montón. Ninguna A.
>
> *En lerskål, en gjutslev och en hög osorterade typer. Du letar igenom högen. Inga A.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_fadc02`

> Un barril junto a la escalera. Alguien tiró encima una cartuchera, y no está vacía.
>
> *En tunna vid trappan. Någon har slängt en patronväska ovanpå, och den är inte tom.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_b58fba`

> Seis balas de plomo. Alguna vez fueron letras.
>
> *Sex blykulor. De har varit bokstäver en gång.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_ab0888`

> Una ventana al ras de la calle. Pasan unas botas. Se detienen. Siguen.
>
> *Ett fönster i gatunivå. Stövlar går förbi. De stannar. De går vidare.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_39b042`

> La plaza frente a la iglesia, de mañana temprano. En la puerta de la iglesia está la lista de la semana. Junto al pozo, un sargento revisa cada canasto que sale de ahí.
>
> *Torget framför kyrkan, tidig morgon. På kyrkdörren sitter veckans lista. Vid brunnen står en sergeant och går igenom varenda korg som ska därifrån.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_c11d55`

> Ña Dolores envuelve cada chipa en un papel, con lo impreso para adentro. El sargento les hace una seña a los canastos cuando el muchacho los saca. Antes de la noche, las palabras están en trescientas cocinas. A los que cargan con la guerra nunca les preguntaron, dice. Escriba eso en el próximo. Te pone una chipa en la mano para el camino.
>
> *Ña Dolores slår in varje chipa i en lapp, med trycket inåt. Sergeanten nickar åt korgarna när pojken bär ut dem. Före kvällen finns orden i trehundra kök. – De som bär kriget har aldrig fått frågan, säger hon. Skriv det på nästa. Hon trycker en chipa i din hand för vägen.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_04b03d`

> Ña Dolores vende chipa y naranjas. Tiene tres hijos en el ejército, y en el bolsillo del delantal una carta que no ha abierto.
>
> *Ña Dolores säljer chipa och apelsiner. Hon har tre söner i armén, och i förklädesfickan har hon ett brev som hon inte har öppnat.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_69d2ef`

> Usted sabe leer, se le nota. Yo no. Esto llegó ayer, del ejército. No me animé a pedírselo a nadie. Te alcanza la carta.
>
> *– Ni kan läsa, det ser jag på er. Det kan inte jag. Det här kom i går, från armén. Jag har inte vågat be någon. Hon räcker dig brevet.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_f5328a`

> Diga lo que dice. Yo aguanto.
>
> *– Säg vad det står. Jag tål det.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_d65d8f`

> Le dices lo que dice. Se queda callada largo rato. Doce años, dice. No alcanza el tambor. Después, bajito: a mí nadie me preguntó. Nadie le preguntó nunca a ninguna de nosotras.
>
> *Du säger vad det står. Hon är tyst länge. – Tolv år, säger hon. Han når inte upp till trumman. Sedan, lågt: ingen har frågat mig. Ingen har någonsin frågat någon av oss.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_dc9232`

> Démelos entonces, antes de que me arrepienta.
>
> *– Ge hit dem då, innan jag ångrar mig.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_b42caa`

> Con gusto envuelvo el pan en sus papeles. Pero el sargento del pozo revuelve cada canasto.
>
> *– Jag slår gärna in brödet i era papper. Men sergeanten vid brunnen rotar i varenda korg.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_b42b79`

> Mira los papeles y después a ti. No sé qué dice, y no sé quién es usted.
>
> *Hon ser på papperen och sedan på dig. – Jag vet inte vad det står, och jag vet inte vem ni är.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_4ab6af`

> No mientras él esté ahí revolviendo los canastos.
>
> *– Inte så länge han står där och rotar i korgarna.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_4039c9`

> Un sargento junto al pozo. Revisa los canastos, y entre canasto y canasto lee su copia de la lista.
>
> *En sergeant vid brunnen. Han går igenom korgarna, och mellan korgarna läser han i sin avskrift av listan.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_05eff2`

> Miras otra vez. Tiene la copia al revés. Igual mueve los labios.
>
> *Du ser efter en gång till. Han håller avskriften upp och ner. Läpparna rör sig ändå.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_f73b3c`

> Sería una tontería ponerle uno debajo de la nariz. Si está ahí parado leyendo.
>
> *Det vore dumt att sticka en av dem under näsan på honom. Han står ju där och läser.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_4a40ed`

> Sargento, ¿qué dice este? Toma el papel, frunce el ceño y lo sostiene largo rato. Es una orden, dice al fin. Del mariscal. Siga con eso, y no se me quede aquí parado.
>
> *– Sergeant, vad står det på den här? Han tar lappen, rynkar pannan och håller den länge. – Det är en order, säger han till slut. Från marskalken. Gå vidare med den, och stå inte här och häng.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_604016`

> La lista de los caídos, en tres columnas. La cambian cada domingo. La gente se para delante como ante un altar, y los que saben leer leen en voz alta para los demás.
>
> *Listan över stupade, i tre spalter. Den byts varje söndag. Folk står framför den som framför ett altare, och de som kan läsa läser högt för de andra.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_899219`

> El pozo en medio de la plaza. Por aquí tienen que pasar todos con sus canastos.
>
> *Brunnen mitt på torget. Här måste alla förbi med sina korgar.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_05b726`

> Un muchacho descalzo con un canasto en la cabeza.
>
> *En barfota pojke med en korg på huvudet.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_f939ec`

> Yo le llevo el pan a Ña Dolores. Conozco el camino a todas las cocinas de la ciudad.
>
> *– Jag springer med brödet åt Ña Dolores. Jag kan vägen till alla kök i staden.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_88f1e5`

> Un burro con dos canastos vacíos. Mastica una cáscara de naranja y ya lo ha visto todo.
>
> *En åsna med två tomma korgar. Den tuggar på ett apelsinskal och har sett allt förut.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_fd1e0f`

> El portón del palacio al anochecer. Dos faroles, una cadena y una garita. Frente al portón hay un teniente joven, derecho como una baqueta.
>
> *Palatsets port i skymningen. Två lyktor, en kedja och en vaktkur. Framför porten står en ung löjtnant, rak som en laddstock.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_523c54`

> El teniente Aquino lee el papel dos veces. Después entra en la garita y pone uno en cada cartuchera que cuelga ahí. El que pelea por algo propio aguanta más que el que pelea por un amo, dice. Hace un año que lo pienso. No sabía que alguien lo había impreso.
>
> *Löjtnant Aquino läser lappen två gånger. Sedan går han in i vaktkuren och lägger en i varje patronväska som hänger där. – Den som slåss för något eget håller ut längre än den som slåss för en herre, säger han. Det har jag tänkt i ett år. Jag visste inte att någon hade tryckt det.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_bde456`

> El teniente Aquino, veintidós años. El uniforme cepillado, las botas brillantes. Tiene tinta en el índice derecho.
>
> *Löjtnant Aquino, tjugotvå år. Uniformen är borstad, stövlarna blanka. Han har bläck på höger pekfinger.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_1a5fe5`

> No entra nadie. Orden del mariscal.
>
> *– Ingen går in. Order från marskalken.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_a62162`

> Ve el pliego arrugado en tu mano y se pone colorado hasta el borde de la gorra. El censor lo lee todo, dice en voz baja. Esa carta la escribí once veces. Mi madre cree que dejé de escribir.
>
> *Han ser det skrynkliga arket i din hand och blir röd ända upp till mösskanten. – Censorn läser allt, säger han lågt. Jag har skrivit det där brevet elva gånger. Min mor tror att jag har slutat skriva.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_4436b8`

> ¿Y qué quiere usted a cambio?
>
> *– Och vad vill ni ha i gengäld?*

**Berättaren** · kvinna · **lugn** · `mo_lappar_dda321`

> Si hubiera una manera de sacarla sin pasar por el buzón. Pero no la hay.
>
> *– Om det fanns ett sätt att få ut det förbi lådan. Men det finns det inte.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_8944f5`

> ¿Quiere que lo fusilen? Guarde eso.
>
> *– Vill ni bli skjuten? Stoppa undan det där.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_e33331`

> La carta ya está dentro del pan.
>
> *Brevet ligger redan i brödet.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_253750`

> ¿En un pan? Mira a su alrededor. Después saca de la manga una carta doblada y la mete en la chipa con el pulgar. Ña Dolores, la de la plaza, conoce a mi madre.
>
> *– I ett bröd? Han ser sig om. Sedan tar han ett hopvikt brev ur ärmen och trycker in det i chipan med tummen. – Ña Dolores på torget känner min mor.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_d052c4`

> Una garita con un banquito y un canasto de papeles. El canasto está lleno de pliegos arrugados, todos con la misma letra.
>
> *En vaktkur med en pall och en papperskorg. Korgen är full av hopknycklade ark, alla med samma handstil.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_86c4a3`

> Tomas uno de los pliegos arrugados.
>
> *Du tar ett av de hopknycklade arken.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_b2707b`

> El portón del palacio. Detrás hay luz en una sola ventana.
>
> *Palatsets port. Bakom den lyser det i ett enda fönster.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_29c5cf`

> Un buzón de hierro en el muro. Dice: CORREO DE CAMPAÑA. LO ABRE LA CENSURA.
>
> *En järnlåda på muren. På den står: FÄLTPOST. ÖPPNAS AV CENSUREN.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_a836bf`

> Entonces la lee el censor. Es justo lo que él teme.
>
> *Då läser censorn det. Det är just det han är rädd för.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_23a442`

> Un vendedor de pan ha dejado su canasto junto al muro.
>
> *En brödförsäljare har ställt ifrån sig sin korg vid muren.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_ee0b74`

> Dejas una moneda en el canasto y tomas una chipa.
>
> *Du lägger ett mynt i korgen och tar en chipa.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_09b924`

> Un perro flaco que es de la guardia. Te huele el bolsillo largo rato.
>
> *En mager hund som hör till vakten. Den luktar länge på din ficka.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_0874aa`

> El perro se come media chipa antes de que alcances a retirar la mano. La otra mitad alcanza.
>
> *Hunden äter halva chipan innan du hinner dra undan handen. Den andra halvan räcker.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_8b8036`

> Los papeles que tienes están escritos a mano. La prensa no trabajó esta noche.
>
> *Lapparna du har är handskrivna. Pressen stod stilla i natt.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_47f056`

> Las botas se detienen frente a la ventana, y esta vez no siguen. Apagan la lámpara y salen por atrás. La prensa queda ahí, seca.
>
> *Stövlarna stannar utanför fönstret, och den här gången går de inte vidare. Ni släcker lampan och går ut bakvägen. Pressen står kvar, torr.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_6d5e37`

> Suena el reloj de la torre, y la plaza se vacía. Ña Dolores levanta su puesto sin mirar hacia ti.
>
> *Klockan i tornet slår, och torget töms. Ña Dolores packar ihop sitt stånd utan att se åt ditt håll.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_e224d2`

> El relevo de la guardia dobla la esquina. El teniente se vuelve otro hombre en un instante, y tú te vas.
>
> *Vaktavlösningen kommer runt hörnet. Löjtnanten blir en annan man på ett ögonblick, och du går därifrån.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_5f7b9e`

> Tres noches, tres personas: un impresor, una mujer en la plaza y un teniente en el portón. Ninguno sabe cómo se llaman los otros.
>
> *Tre nätter, tre människor: en tryckare, en kvinna på torget och en löjtnant vid porten. Ingen av dem vet vad de andra heter.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_de2c50`

> Te vas con tres argumentos y la sensación de que esto no se puede detener.
>
> *Du går därifrån med tre argument och en känsla av att det här inte går att stoppa.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_e5b7e6`

> Los papeles siguen en tu casaca, y nadie los ha leído.
>
> *Lapparna ligger kvar i din rock, och ingen har läst dem.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_a9396a`

> Asunción, mil ochocientos sesenta y siete. Papeles bajo las puertas y una prensa en un sótano: así empieza. Pero un movimiento no es papel. Es gente.
>
> *Asunción, 1867. Lappar under dörrar och en tryckpress i en källare: det är så det börjar. Men en rörelse är inte papper. Den är människor.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_f907ca`

> Tres noches, tres lugares, tres personas por conocer.
>
> *Tre nätter, tre platser, tre människor att lära känna.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_fa3a4f`

> No es un aviso de muerte. Es una citación. Su hijo menor, Ramón, de doce años, debe presentarse en el tercer batallón como tambor.
>
> *Det är inget dödsbud. Det är en inkallelse. Hennes yngste, Ramón, tolv år, ska inställa sig vid tredje bataljonen som trumslagare.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_fe29c5`

> Querida madre. No puedo escribir lo que quiero, porque el que lee esto antes que usted… y después está tachado. Alguien ha empezado la misma carta muchas veces.
>
> *"Kära mor. Jag kan inte skriva det jag vill, för den som läser detta före er" – sedan är det överstruket. Någon har börjat samma brev många gånger.*

**Berättaren** · kvinna · **lugn** · `mo_lappar_8b287c`

> No resulta nada.
>
> *Det blir ingenting av det.*

## Krutförrådet

**Berättaren** · kvinna · **lugn** · `mo_krut_03dd95`

> Nadie vio a nadie. Bloom sale del polvorín caminando, tranquilo, con las manos en los bolsillos, y detrás de él chisporrotea la mecha.
>
> *Ingen såg någon. Bloom kommer ut ur förrådet gående, lugnt, med händerna i fickorna, och bakom honom fräser luntan.*

**Berättaren** · kvinna · **lugn** · `mo_krut_8e0de0`

> El estruendo se oye hasta Humaitá. Cuando Barrios ataca al amanecer, la mitad de la artillería aliada está sin pólvora.
>
> *Smällen hörs ända till Humaitá. När Barrios anfaller i gryningen står halva det allierade artilleriet utan krut.*

**Berättaren** · kvinna · **lugn** · `mo_krut_272490`

> Bloom llegó antes que Takeda. El centinela del polvorín alcanzó la cuerda de la campana, y Villalba tuvo que gastar su bala en la cuerda.
>
> *Bloom var framme före Takeda. Vakten vid förrådet hann fram till klockrepet, och Villalba fick använda sin kula på repet.*

**Berättaren** · kvinna · **lugn** · `mo_krut_0a02e8`

> Llevó demasiado tiempo. Salió la luna, y Villalba tuvo que dispararle al primero que se dio vuelta.
>
> *Det tog för lång tid. Månen kom fram, och Villalba fick skjuta den förste som vände sig om.*

**Berättaren** · kvinna · **lugn** · `mo_krut_ae467f`

> El polvorín vuela, pero el disparo despertó al campamento, y tienen que correr por el estero con medio ejército detrás.
>
> *Förrådet går i luften, men skottet har väckt lägret, och ni får springa genom träsket med halva armén efter er.*

**Berättaren** · kvinna · **lugn** · `mo_krut_74a6e6`

> Salió mal dos veces, y Villalba tenía una sola bala. La campana de alarma empieza a sonar antes de que se encienda la mecha.
>
> *Det gick snett två gånger, och Villalba hade en kula. Larmklockan börjar ringa innan luntan är tänd.*

**Berättaren** · kvinna · **lugn** · `mo_krut_a8a7d2`

> Bloom llegó antes que Takeda.
>
> *Bloom var framme före Takeda.*

**Berättaren** · kvinna · **lugn** · `mo_krut_1f9ff3`

> Logran salir de ahí, pero la pólvora sigue en su lugar.
>
> *Ni kommer därifrån, men krutet står kvar.*

**Berättaren** · kvinna · **lugn** · `mo_krut_bdf5df`

> Noviembre de mil ochocientos sesenta y siete. En el campamento aliado de Tuyutí hay un polvorín. Esta noche tiene que desaparecer, antes de que Barrios ataque al amanecer.
>
> *November 1867. I det allierade lägret vid Tuyutí står ett krutförråd. I natt ska det bort, innan Barrios anfaller i gryningen.*

**Berättaren** · kvinna · **lugn** · `mo_krut_52048f`

> Entran cuatro. La cabo Villalba está en la loma con el fusil, y tiene una sola bala que no despierta a todo el campamento.
>
> *Fyra går in. Cabo Villalba ligger på höjden med geväret, och hon har en enda kula som inte väcker hela lägret.*

**Berättaren** · kvinna · **lugn** · `mo_krut_06affc`

> Villalba dispara. Era la única bala.
>
> *Villalba skjuter. Det var den enda kulan.*

## Urquizas ryttare

**Berättaren** · kvinna · **lugn** · `mo_urquiza_6c7141`

> Cuatro meses sin paga. Y el caballo en que vine es mío, porque el del Estado se lo llevaron en el otoño.
>
> *"Fyra månader utan sold. Och hästen jag red hit på är min egen, för statens tog de i våras."*

**Berättaren** · kvinna · **lugn** · `mo_urquiza_1441b3`

> Hace cuatro meses que no les pagan, y montan sus propios caballos.
>
> *Ni har inte fått sold på fyra månader, och ni rider era egna hästar.*

**Berättaren** · kvinna · **lugn** · `mo_urquiza_bd0774`

> Cuatro meses, dice el capataz. Son cinco para los que llegaron primero. Escupe en el fuego.
>
> *– Fyra månader, säger förmannen. Det är fem för dem som kom först. Han spottar i elden.*

**Berättaren** · kvinna · **lugn** · `mo_urquiza_099b1b`

> Mi padre peleó contra Buenos Aires en Cepeda. ¿Y ahora mis muchachos van a morir por Buenos Aires? ¿Por Mitre?
>
> *"Min far slogs mot Buenos Aires vid Cepeda. Och nu ska mina pojkar dö för Buenos Aires? För Mitre?"*

**Berättaren** · kvinna · **lugn** · `mo_urquiza_c027db`

> Sus padres pelearon contra Buenos Aires en Cepeda. Ahora ustedes van a morir por Mitre.
>
> *Era fäder slogs mot Buenos Aires vid Cepeda. Nu ska ni dö för Mitre.*

**Berättaren** · kvinna · **lugn** · `mo_urquiza_992e40`

> Yo estuve en Cepeda, dice despacio. Tenía un hermano ahí. Ha dejado de remover el fuego.
>
> *– Jag var med vid Cepeda, säger han långsamt. Jag hade en bror där. Han har slutat röra i elden.*

**Berättaren** · kvinna · **lugn** · `mo_urquiza_08f866`

> Nosotros corrimos a los soldados del emperador en Ituzaingó. Ahora vamos a ir detrás de ellos cargándoles los bultos.
>
> *"Vi jagade kejsarens soldater vid Ituzaingó. Nu ska vi gå bakom dem och bära deras packning."*

**Berättaren** · kvinna · **lugn** · `mo_urquiza_da3282`

> Ustedes vencieron al ejército del emperador en Ituzaingó. Ahora van a marchar detrás de él.
>
> *Ni slog kejsarens armé vid Ituzaingó. Nu ska ni marschera bakom den.*

**Berättaren** · kvinna · **lugn** · `mo_urquiza_d5a91d`

> Ituzaingó. Dice la palabra como se dice el nombre de un caballo viejo. No creí que un forastero la supiera.
>
> *– Ituzaingó. Han säger ordet som man säger namnet på en gammal häst. Det hade jag inte trott att en främling kunde.*

**Berättaren** · kvinna · **lugn** · `mo_urquiza_786371`

> Treinta mil caballos les ha vendido el general a los brasileños. Por él, la guerra podría durar diez años.
>
> *"Trettiotusen hästar har generalen sålt till brasilianarna. Kriget kunde vara i tio år för hans del."*

**Berättaren** · kvinna · **lugn** · `mo_urquiza_da57da`

> El general les ha vendido treinta mil caballos a los brasileños. Él se hace rico con esta guerra, y ustedes no.
>
> *Generalen har sålt trettiotusen hästar till brasilianarna. Han blir rik på det här kriget, och ni blir det inte.*

**Berättaren** · kvinna · **lugn** · `mo_urquiza_b64550`

> Eso no se dice en voz alta, dice el capataz. Después, más bajo: pero es verdad. Yo mismo arreé cuatro mil hasta el río.
>
> *– Det där säger man inte högt, säger förmannen. Sedan, lägre: men det är sant. Jag drev själv fyratusen av dem till floden.*

**Berättaren** · kvinna · **lugn** · `mo_urquiza_4eb807`

> ¿Ah, sí? El capataz te mira largo rato. Eso explicaría más de una cosa.
>
> *– Har han? Förmannen ser länge på dig. Det skulle förklara ett och annat.*

**Berättaren** · kvinna · **lugn** · `mo_urquiza_3c4536`

> Primero eras tratante de caballos. Ahora sabes lo que hacen los generales en secreto. El capataz sonríe sin calor. ¿A cuál de los dos le creo?
>
> *– Först var du hästhandlare. Nu vet du vad generaler gör i hemlighet. Förmannen ler utan värme. Vilken av er ska jag tro på?*

**Berättaren** · kvinna · **lugn** · `mo_urquiza_92b5be`

> El capataz levanta la vista sin pararse. Es viejo, de manos anchas, y lleva en el cinto un cuchillo más viejo que tú. No eres de aquí, dice. ¿Qué buscas en mi fogón?
>
> *Förmannen ser upp utan att resa sig. Han är gammal, bred över händerna och har en kniv i bältet som är äldre än du. – Du är inte härifrån, säger han. Vad vill du vid min eld?*

**Berättaren** · kvinna · **lugn** · `mo_urquiza_1eb0e8`

> Por lo menos fue derecho, dice, y se corre un poco para que haya lugar en el tronco.
>
> *– Det var åtminstone rakt, säger han, och flyttar sig en aning så att det finns plats på stocken.*

**Berättaren** · kvinna · **lugn** · `mo_urquiza_e5a557`

> Tratante de caballos. Te mira las botas, que son botas de soldado, y no dice nada más del asunto.
>
> *– Hästhandlare. Han ser på dina stövlar, som är soldatstövlar, och säger ingenting mer om saken.*

**Berättaren** · kvinna · **lugn** · `mo_urquiza_4b7096`

> Se dicen muchas cosas, dice. Pero no se lo ve disgustado.
>
> *– Det sägs mycket, säger han. Men han ser inte missnöjd ut.*

**Berättaren** · kvinna · **lugn** · `mo_urquiza_efddc1`

> El general ha dado orden de marcha, dice. Siempre hemos montado cuando el general dijo monten. ¿Por qué iba a ser distinto ahora?
>
> *– Generalen har gett order om marsch, säger han. Vi har alltid ridit när generalen har sagt rid. Varför skulle det vara annorlunda nu?*

**Berättaren** · kvinna · **lugn** · `mo_urquiza_4e4256`

> Eso es una cosa, dice el capataz. Una cosa no alcanza para que seiscientos hombres cambien de montura.
>
> *– Det är en sak, säger förmannen. En sak räcker inte för att sexhundra man ska sadla om.*

**Berättaren** · kvinna · **lugn** · `mo_urquiza_4251dd`

> Puede ser, dice. Puede ser que sea así.
>
> *– Det är möjligt, säger han. Det är möjligt att det är så.*

**Berättaren** · kvinna · **lugn** · `mo_urquiza_c94cb8`

> Se queda callado un largo rato. En los otros fogones se han apagado las conversaciones. Y si nos volvemos a casa, dice. ¿Qué pasa con nosotros entonces?
>
> *Han är tyst en lång stund. Runt de andra eldarna har samtalen dött ut. – Och om vi rider hem, säger han. Vad händer med oss då?*

**Berättaren** · kvinna · **lugn** · `mo_urquiza_52c64f`

> De a diez y de a veinte, repite. Ya está contando.
>
> *– Tio och tjugo, upprepar han. Han räknar redan.*

**Berättaren** · kvinna · **lugn** · `mo_urquiza_a40f01`

> Eso estuvo feo, dice. Pero mira hacia el fogón donde están sentados los muchachos.
>
> *– Det där var fult sagt, säger han. Men han ser bort mot elden där pojkarna sitter.*

**Berättaren** · kvinna · **lugn** · `mo_urquiza_7c910b`

> Tierra. De un hombre que no tiene para zapatos para sus soldados. Niega con la cabeza.
>
> *– Land. Av en man som inte har råd med skor till sina soldater. Han skakar på huvudet.*

**Berättaren** · kvinna · **lugn** · `mo_urquiza_f97c71`

> El capataz se levanta, y le lleva su tiempo. Ensillen, dice, sin alzar la voz. La palabra va de fogón en fogón sin que nadie grite.
>
> *Förmannen reser sig, och det tar tid. – Sadla, säger han, inte högt. Ordet går från eld till eld utan att någon ropar.*

**Berättaren** · kvinna · **lugn** · `mo_urquiza_92c952`

> Tres noches después el campamento está medio vacío. Los jinetes se han vuelto a casa en grupos de diez y de veinte, y ningún oficial se atreve a detenerlos. Cuando te vas, el capataz te pone su catalejo en la mano. Ya no voy a buscar más enemigos, dice.
>
> *Tre nätter senare är lägret halvtomt. Ryttarna har ridit hem i grupper om tio och tjugo, och ingen officer vågar stoppa dem. När du går lägger förmannen sin kikare i din hand. – Jag ska inte se efter fler fiender, säger han.*

**Berättaren** · kvinna · **lugn** · `mo_urquiza_15a825`

> Lo voy a pensar, dice el capataz. Es más de lo que le ha dicho a nadie en cuatro meses.
>
> *– Jag ska tänka på saken, säger förmannen. Det är mer än han har sagt till någon på fyra månader.*

**Berättaren** · kvinna · **lugn** · `mo_urquiza_5a8c12`

> Unos cientos se vuelven a casa en la semana que sigue, pero el campamento continúa en pie. Rojas cabalga toda la noche para escapar de la patrulla que el capataz no detuvo.
>
> *Några hundra rider hem under veckan som följer, men lägret står kvar. Rojas rider hela natten för att hinna undan patrullen som förmannen inte hindrade.*

**Berättaren** · kvinna · **lugn** · `mo_urquiza_4e3c84`

> El capataz escucha hasta el final, y después mira el fuego. Vete de aquí mientras todavía no te he visto, dice.
>
> *Förmannen lyssnar till slut, och ser sedan in i elden. – Rid härifrån medan jag fortfarande inte har sett dig, säger han.*

**Berättaren** · kvinna · **lugn** · `mo_urquiza_a5958b`

> No confía en un hombre que miente dos veces en el mismo fogón.
>
> *Han litar inte på en man som ljuger två gånger vid samma eld.*

**Berättaren** · kvinna · **lugn** · `mo_urquiza_d10ab5`

> Lo que traías no alcanzó.
>
> *Det du hade att komma med räckte inte.*

**Berättaren** · kvinna · **lugn** · `mo_urquiza_1b83ce`

> Junio de mil ochocientos sesenta y cinco. El general Urquiza ha reunido ocho mil jinetes de Entre Ríos en el campamento de Basualdo. Deben marchar contra el Paraguay, y ninguno quiere.
>
> *Juni 1865. General Urquiza har samlat åttatusen ryttare från Entre Ríos i lägret vid Basualdo. De ska marschera mot Paraguay, och ingen av dem vill det.*

**Berättaren** · kvinna · **lugn** · `mo_urquiza_64980e`

> El teniente Rojas entra solo esta noche. Primero escucha. Después habla.
>
> *Teniente Rojas går in ensam i natt. Först lyssnar han. Sedan talar han.*

**Berättaren** · kvinna · **lugn** · `mo_urquiza_a33bc7`

> Alguien grita. Rojas no corre hacia los fogones sino lejos de ellos, hasta el caballo que ató junto al arroyo, y cabalga sin mirar atrás. Nadie le dispara a un jinete solo en la oscuridad.
>
> *Någon ropar. Rojas springer inte mot eldarna utan från dem, till hästen han band vid bäcken, och rider utan att se sig om. Ingen skjuter efter en ensam ryttare i mörkret.*

**Berättaren** · kvinna · **lugn** · `mo_urquiza_9bcae8`

> El campamento está avisado. Mañana los jinetes marchan, aunque sea de mala gana.
>
> *Lägret är varnat. I morgon marscherar ryttarna, om än motvilligt.*

## Montoneros

**Berättaren** · kvinna · **lugn** · `mo_pampan_6e6e92`

> Amanece. Cuatro leguas de pastizal abierto, fresco y mojado de rocío. Los caballos están descansados.
>
> *Gryning. Fyra leguas öppen gräsmark, svalt och daggvått. Hästarna är utvilade.*

**Berättaren** · kvinna · **lugn** · `mo_pampan_58ca18`

> Un arroyo bajo de agua clara. Dar de beber bien a sesenta caballos lleva una hora.
>
> *En grund bäck med klart vatten. Att vattna sextio hästar ordentligt tar en timme.*

**Berättaren** · kvinna · **lugn** · `mo_pampan_b52cf7`

> Cinco leguas de salina blanca sin una gota de agua. El sol está alto, y el suelo encandila.
>
> *Fem leguas vit saltöken utan en droppe vatten. Solen står högt, och marken bländar.*

**Berättaren** · kvinna · **lugn** · `mo_pampan_75099e`

> Una estancia abandonada con un pozo hondo y un solo balde. Lleva una hora y media sacar agua para todos.
>
> *En övergiven estancia med en djup brunn och en enda hink. Det tar en och en halv timme att få upp vatten åt alla.*

**Berättaren** · kvinna · **lugn** · `mo_pampan_da5750`

> Faltan tres leguas para Pozo de Vargas. Lejos, al sur, se ve una columna de polvo: es la columna enemiga.
>
> *Tre leguas kvar till Pozo de Vargas. Långt i söder syns en dammpelare: det är kolonnen.*

**Berättaren** · kvinna · **lugn** · `mo_pampan_2ba5b2`

> Llegan primero. Varela forma a sus lanceros con el viento a la espalda, para que el polvo vaya hacia el enemigo.
>
> *Ni är först på plats. Varela ställer upp sina lansiärer med vinden i ryggen, så att dammet driver mot fienden.*

**Berättaren** · kvinna · **lugn** · `mo_pampan_34eff0`

> La columna llega al mismo tiempo que ustedes. Nadie alcanza a elegir terreno, y el viento viene de costado.
>
> *Kolonnen kommer fram samtidigt som ni. Ingen hinner välja mark, och vinden kommer från sidan.*

**Berättaren** · kvinna · **lugn** · `mo_pampan_10ae06`

> La columna ya está formada cuando llegan, en dos filas que disparan por turno, con el viento a la espalda. El polvo les da en los ojos a ustedes, no a ellos.
>
> *Kolonnen är redan uppställd när ni kommer fram, i två led som skjuter i tur och ordning, med vinden i ryggen. Dammet blåser i era ögon, inte i deras.*

**Berättaren** · kvinna · **lugn** · `mo_pampan_781306`

> Los caballos están acalorados pero quieren ir.
>
> *Hästarna är varma men vill fram.*

**Berättaren** · kvinna · **lugn** · `mo_pampan_9866ec`

> Los caballos están cansados. Aguantan un galope de verdad, quizá dos.
>
> *Hästarna är trötta. De orkar en riktig galopp, kanske två.*

**Berättaren** · kvinna · **lugn** · `mo_pampan_b7ccda`

> Los caballos están con la cabeza gacha. No van a llegar rápido.
>
> *Hästarna står med hängande huvuden. De kommer inte att hinna fram fort.*

**Berättaren** · kvinna · **lugn** · `mo_pampan_800336`

> Un fusil es una lanza que hay que volver a cargar, dice Varela. Hagan que suelten la descarga. Y después carguen, entre el polvo, antes de que bajen las baquetas.
>
> *– Ett gevär är ett spjut som måste laddas om, säger Varela. Locka fram deras salva. Och rid sedan, i dammet, innan laddstockarna är nere.*

**Berättaren** · kvinna · **lugn** · `mo_pampan_d06464`

> La descarga se pierde en el polvo. No cae nadie.
>
> *Salvan går i dammet. Ingen faller.*

**Berättaren** · kvinna · **lugn** · `mo_pampan_5e039a`

> Las lanzas llegan antes de que bajen las baquetas. La línea se rompe por el medio, y cuatrocientos hombres tiran los fusiles y corren.
>
> *Lansarna är framme innan laddstockarna är nere. Linjen brister på mitten, och fyrahundra man kastar gevären och springer.*

**Berättaren** · kvinna · **lugn** · `mo_pampan_3c8955`

> Casi ninguno de los suyos cayó. En Buenos Aires, Mitre tiene que sacar regimientos del frente.
>
> *Nästan ingen av de era föll. I Buenos Aires får Mitre dra regementen från fronten.*

**Berättaren** · kvinna · **lugn** · `mo_pampan_a199d5`

> Las lanzas llegan a través del polvo, y la línea se rompe. Costó, pero esta noche la pampa es de Varela.
>
> *Lansarna når fram genom dammet, och linjen brister. Det kostade, men pampan är Varelas i kväll.*

**Berättaren** · kvinna · **lugn** · `mo_pampan_da8865`

> En Buenos Aires los diarios hablan de paz.
>
> *I Buenos Aires talar tidningarna om fred.*

**Berättaren** · kvinna · **lugn** · `mo_pampan_4ea400`

> Llegan, pero son muy pocos, y hay una pelea larga y fea, cuerpo a cuerpo, antes de que la columna se retire en orden.
>
> *Ni når fram, men för få, och det blir en lång och ful strid man mot man innan kolonnen drar sig tillbaka i ordning.*

**Berättaren** · kvinna · **lugn** · `mo_pampan_2117db`

> Varela queda dueño del campo. No le queda gente para hacer algo con él.
>
> *Varela håller fältet. Han har inte folk kvar att göra något med det.*

**Berättaren** · kvinna · **lugn** · `mo_pampan_299268`

> Los cañones de la columna alcanzan a llegar mientras ustedes esperan. Contra la metralla no hay polvo que valga.
>
> *Kolonnens kanoner hinner fram medan ni väntar. Mot kartescher hjälper inget damm.*

**Berättaren** · kvinna · **lugn** · `mo_pampan_82b038`

> Llegan, pero son muy pocos. La línea se cierra sobre las lanzas.
>
> *Ni når fram, men ni är för få. Linjen sluter sig om lansarna.*

**Berättaren** · kvinna · **lugn** · `mo_pampan_c05e6e`

> La carga se quiebra bajo el fuego de fusilería, lejos de la línea.
>
> *Anfallet bryts i gevärselden, långt från linjen.*

**Berättaren** · kvinna · **lugn** · `mo_pampan_8a43e8`

> Los montoneros se dispersan por la llanura. Como pasó en la historia, en Pozo de Vargas.
>
> *Montoneros sprids över slätten. Som det gick i historien, vid Pozo de Vargas.*

**Berättaren** · kvinna · **lugn** · `mo_pampan_93ce96`

> Abril de mil ochocientos sesenta y siete. En las provincias del oeste argentino, Felipe Varela ha levantado cinco mil montoneros contra la guerra, bajo la bandera de la Unión Americana. El gobierno manda una columna para aplastarlo.
>
> *April 1867. I Argentinas västra provinser har Felipe Varela rest fem tusen montoneros mot kriget, under fanan "Union Americana". Regeringen skickar en kolonn för att krossa honom.*

**Berättaren** · kvinna · **lugn** · `mo_pampan_cc5705`

> La tropa de élite cabalga con su vanguardia. Primero hay que llegar antes. Después son lanzas contra fusiles.
>
> *Elitstyrkan rider med hans förtrupp. Först gäller det att hinna före. Sedan gäller det lansar mot gevär.*

**Berättaren** · kvinna · **lugn** · `mo_pampan_ae41f2`

> Los caballos beben largo rato. Después se les nota.
>
> *Hästarna dricker länge. Det syns på dem efteråt.*

**Berättaren** · kvinna · **lugn** · `mo_pampan_ee05da`

> Pasan de largo junto al agua.
>
> *Ni rider förbi vattnet.*

**Berättaren** · kvinna · **lugn** · `mo_pampan_1227e6`

> Los caballos recobran el aliento.
>
> *Hästarna hämtar andan.*

## Duellen i palatset

**Berättaren** · kvinna · **lugn** · `mo_duellen_943a6c`

> Un país que cuelga de un solo hombre muere con él.
>
> *Ett land som hänger på en enda man dör med honom.*

**Francisco Solano López (marskalken)** · man · **lugn** · `mo_duellen_58afea`

> ¡Un país necesita una mano, no cien!
>
> *Ett land behöver en hand, inte hundra!*

**Berättaren** · kvinna · **lugn** · `mo_duellen_71d3fd`

> Aquel a quien nadie se atreve a contradecir nunca se entera de cuándo se equivoca.
>
> *Den som ingen vågar säga emot får aldrig veta när han har fel.*

**Francisco Solano López (marskalken)** · man · **lugn** · `mo_duellen_012178`

> ¡Un consejo que discute pierde la batalla mientras discute!
>
> *Ett råd som grälar förlorar slaget medan det grälar!*

**Berättaren** · kvinna · **lugn** · `mo_duellen_b37f12`

> Una votación en la que nadie puede decir que no, no es una votación.
>
> *En omröstning där ingen kan säga nej är ingen omröstning.*

**Francisco Solano López (marskalken)** · man · **lugn** · `mo_duellen_664a69`

> ¡El Congreso me dio el poder por unanimidad!
>
> *Kongressen gav mig makten enhälligt!*

**Berättaren** · kvinna · **lugn** · `mo_duellen_44505f`

> El que pelea por algo propio aguanta más que el que pelea por un amo.
>
> *Den som slåss för något eget håller ut längre än den som slåss för en herre.*

**Francisco Solano López (marskalken)** · man · **lugn** · `mo_duellen_9a3b0b`

> ¡La patria necesita un rostro por el cual morir!
>
> *Fosterlandet behöver ett ansikte att dö för!*

**Berättaren** · kvinna · **lugn** · `mo_duellen_fec524`

> Un gobierno que solo oye su propio eco se pierde.
>
> *En regering som bara hör sitt eget eko går vilse.*

**Francisco Solano López (marskalken)** · man · **lugn** · `mo_duellen_ff591c`

> ¡En la guerra, una prensa libre es el mejor espía del enemigo!
>
> *I krig är en fri press fiendens bästa spion!*

**Berättaren** · kvinna · **lugn** · `mo_duellen_bc9497`

> A los que cargan con la guerra nunca les preguntaron.
>
> *De som bär kriget har aldrig fått frågan.*

**Francisco Solano López (marskalken)** · man · **lugn** · `mo_duellen_95e9ec`

> ¡Las mujeres donan sus joyas por su propia voluntad!
>
> *Kvinnorna skänker sina smycken frivilligt!*

**Berättaren** · kvinna · **lugn** · `mo_duellen_497c7e`

> Si el país no puede arreglarse sin usted, es que lo construyó mal.
>
> *Om landet inte klarar sig utan er har ni byggt det fel.*

**Francisco Solano López (marskalken)** · man · **lugn** · `mo_duellen_9d316b`

> ¡Sin mí, se reparten el país en una semana!
>
> *Utan mig delar de landet mellan sig på en vecka!*

**Berättaren** · kvinna · **lugn** · `mo_duellen_5ce7a1`

> Solo una ley que valga también para el más fuerte protege al país del próximo hombre fuerte.
>
> *Bara en lag som gäller också den starkaste skyddar landet mot nästa starke man.*

**Francisco Solano López (marskalken)** · man · **lugn** · `mo_duellen_d64b46`

> Las leyes son papel. ¡Lo que vale son las bayonetas!
>
> *Lagar är papper. Det är bajonetter som gäller!*

**Berättaren** · kvinna · **lugn** · `mo_duellen_793bf7`

> Levanta la espada hacia tu cabeza.
>
> *Han höjer värjan mot ditt huvud.*

**Berättaren** · kvinna · **lugn** · `mo_duellen_c1df01`

> La hoja barre bajo, hacia tus piernas.
>
> *Klingan sveper lågt, mot dina ben.*

**Berättaren** · kvinna · **lugn** · `mo_duellen_b64966`

> Se tira a fondo, derecho al pecho.
>
> *Han gör ett utfall, rakt mot bröstet.*

**Berättaren** · kvinna · **lugn** · `mo_duellen_6edce4`

> Don Saturio se quita la gorra. La sostiene contra el pecho, como en la iglesia.
>
> *Don Saturio tar av sig mössan. Han håller den mot bröstet, som i kyrkan.*

**Berättaren** · kvinna · **lugn** · `mo_duellen_df03bf`

> Ña Dolores da un paso adelante desde la sombra. Ya no tiene miedo, y se le nota.
>
> *Ña Dolores går ett steg fram ur skuggan. Hon är inte rädd längre, och det syns.*

**Berättaren** · kvinna · **lugn** · `mo_duellen_f02710`

> El teniente Aquino baja su espada.
>
> *Löjtnant Aquino sänker sin värja.*

**Berättaren** · kvinna · **lugn** · `mo_duellen_73110a`

> El viejo sirviente deja el candelabro. Ha dejado de fingir que no oye.
>
> *Den gamle tjänaren ställer ifrån sig ljusstaken. Han har slutat låtsas att han inte hör.*

**Berättaren** · kvinna · **lugn** · `mo_duellen_411f4e`

> La mujer de la cocina da un paso adelante desde la sombra.
>
> *Kvinnan från köket går ett steg fram ur skuggan.*

**Berättaren** · kvinna · **lugn** · `mo_duellen_c65007`

> El teniente de la guardia baja su espada.
>
> *Vaktlöjtnanten sänker sin värja.*

**Berättaren** · kvinna · **lugn** · `mo_duellen_c85b6f`

> El estudiante que está en la puerta repite tus palabras, en voz alta, para que se oigan hasta la escalera.
>
> *Studenten i dörren upprepar dina ord, högt, så att de hörs ut i trappan.*

**Berättaren** · kvinna · **lugn** · `mo_duellen_50f55b`

> La viuda entra derecho al salón y se planta en medio del piso. Ningún guardia la toca.
>
> *Änkan går rakt in i salen och ställer sig mitt på golvet. Ingen vakt rör henne.*

**Berättaren** · kvinna · **lugn** · `mo_duellen_e96226`

> La hoja atraviesa tu guardia. Tienes que retroceder un paso, hacia la pared.
>
> *Klingan går igenom din gard. Du tvingas ett steg bakåt, mot väggen.*

**Berättaren** · kvinna · **lugn** · `mo_duellen_ea48a8`

> La hoja te arranca la espada de la mano.
>
> *Klingan slår värjan ur din hand.*

**Berättaren** · kvinna · **lugn** · `mo_duellen_5fddd9`

> Acero contra acero. Mantienes tu lugar.
>
> *Stål mot stål. Du håller din plats.*

**Berättaren** · kvinna · **lugn** · `mo_duellen_82ec2d`

> Tus palabras quedan flotando en el salón. López no contesta enseguida, por primera vez esta noche.
>
> *Dina ord hänger kvar i salen. López svarar inte genast, för första gången i kväll.*

**Berättaren** · kvinna · **lugn** · `mo_duellen_919acb`

> Eso no fue lo que dije, resopla López. ¡Contesta a lo que yo digo! Las palabras guárdalas para el momento justo.
>
> *– Det var inte det jag sade, fnyser López. Svara på det jag säger! Orden får du spara till rätt tillfälle.*

**Berättaren** · kvinna · **lugn** · `mo_duellen_5b2301`

> No te quedan palabras, y López lo sabe. Ahora esgrime solo para terminar.
>
> *Du har inga fler ord, och López vet det. Han fäktar nu bara för att bli klar.*

**Berättaren** · kvinna · **lugn** · `mo_duellen_699c30`

> El brazo ya no obedece.
>
> *Armen lyder inte längre.*

**Berättaren** · kvinna · **lugn** · `mo_duellen_6ed86e`

> Detrás del teniente, los guardias bajan los fusiles, uno tras otro. Nadie ha dado la orden.
>
> *Bakom löjtnanten sänker vakterna sina gevär, en efter en. Ingen har gett order om det.*

**Berättaren** · kvinna · **lugn** · `mo_duellen_af4e5b`

> López sigue de pie con la espada en la mano y mira a su alrededor en su propio salón. No queda nadie a quien mandar. Todavía no ha perdido el duelo, y no importa.
>
> *López står kvar med värjan i handen och ser sig om i sin egen sal. Det finns ingen kvar att befalla. Han har fortfarande inte förlorat duellen, och det spelar ingen roll.*

**Berättaren** · kvinna · **lugn** · `mo_duellen_1ea19d`

> Afuera, en la plaza, alguien ha empezado a tocar las campanas de la iglesia.
>
> *Utanför, på torget, har någon börjat ringa i kyrkklockorna.*

**Berättaren** · kvinna · **lugn** · `mo_duellen_6ac3ae`

> Afuera, en la ciudad vacía, se enciende una luz en una ventana. Después otra.
>
> *Utanför, i den tomma staden, tänds ett ljus i ett fönster. Sedan ett till.*

**Berättaren** · kvinna · **lugn** · `mo_duellen_186c74`

> Los tres de la sombra bajan la vista al piso. Los guardias te llevan.
>
> *De tre i skuggan ser ner i golvet. Vakterna leder bort dig.*

**Berättaren** · kvinna · **lugn** · `mo_duellen_b2302b`

> El palacio está vacío, salvo la guardia. López ha venido a buscar lo que no quiere dejar atrás, y tú lo esperas en el salón grande con una espada.
>
> *Palatset är tomt, så när som på vakten. López har kommit för att hämta det han inte vill lämna kvar, och du väntar på honom i stora salen med en värja.*

**Berättaren** · kvinna · **lugn** · `mo_duellen_99686c`

> Es mejor esgrimista que tú. Pero hay tres personas en la sombra, escuchando.
>
> *Han är en bättre fäktare än du. Men det står tre människor i skuggan och lyssnar.*

**Berättaren** · kvinna · **lugn** · `mo_duellen_1fc854`

> La gente de la plaza te ha dado las palabras. Tienes los ocho argumentos.
>
> *Folket på torget har gett dig orden. Du har alla åtta argument.*

**Berättaren** · kvinna · **lugn** · `mo_duellen_15678c`

> Así que eres tú, dice López, y desenvaina su espada. Entonces di lo que tengas que decir mientras puedas.
>
> *– Så det är du, säger López, och drar sin värja. Då får du säga det du har att säga medan du kan.*

## Tavlan

**Berättaren** · kvinna · **lugn** · `mo_tavlan_e3ff1f`

> El aula está vacía. Los bancos siguen ahí, y en el pizarrón queda lo que sobró de la lección.
>
> *Klassrummet är tomt. Bänkarna står kvar, och på tavlan sitter det som blev över av lektionen.*

**Berättaren** · kvinna · **lugn** · `mo_tavlan_fe48a1`

> En la repisa bajo el pizarrón hay una tiza y un borrador. Nadie te dice qué hacer con ellos.
>
> *På hyllan under tavlan ligger en krita och en svamp. Ingen säger åt dig vad du ska göra med dem.*

**Berättaren** · kvinna · **lugn** · `mo_tavlan_4a3ba5`

> Dejas la tiza en la repisa. Lo que dibujaste queda ahí.
>
> *Du lägger kritan på hyllan. Det du har ritat står kvar.*

## Elituppdrag: Urquiza i Entre Ríos

**Berättaren** · kvinna · **lugn** · `uppdrag_urquiza_dyrt`

> Unos cientos se volvieron a casa, y Rojas tuvo que cabalgar toda la noche para escapar.
>
> *Några hundra red hem, och Rojas fick rida hela natten för att komma undan.*

## Elituppdrag: Natten i Chacoskogen

**Berättaren** · kvinna · **lugn** · `uppdrag_pombero_dyrt`

> Rojas trajo a sus hombres de vuelta, pero no duerme en varias noches.
>
> *Rojas fick sina män med sig hem, men han sover inte på flera nätter.*

## Elituppdrag: Ner till pampan

**Berättaren** · kvinna · **lugn** · `uppdrag_pampan_dyrt`

> Varela quedó dueño del campo, pero costó demasiados jinetes, y Takeda volvió con una bala en el hombro.
>
> *Varela höll fältet, men det kostade för många ryttare, och Takeda kom hem med en kula i axeln.*

## Elituppdrag: Papperslapparna

**Berättaren** · kvinna · **lugn** · `uppdrag_lappar_dyrt`

> Quedan dos de tres, y costó noches que nadie tenía.
>
> *Två av tre finns kvar, och det har kostat nätter som ingen hade.*

## Elituppdrag: Krutförrådet i Tuyutí

**Berättaren** · kvinna · **lugn** · `uppdrag_krut_dyrt`

> El polvorín voló, pero el disparo de Villalba despertó al campamento.
>
> *Förrådet gick i luften, men Villalbas skott väckte lägret.*

## Elituppdrag: Bron vid Ytororó

**Berättaren** · kvinna · **lugn** · `uppdrag_bron_dyrt`

> Bloom estaba demasiado cerca cuando estalló.
>
> *Bloom stod för nära när det small.*

## Elituppdrag: Den skumma typen i hamnen

**Berättaren** · kvinna · **lugn** · `uppdrag_typen_dyrt`

> Uno de los nombres era falso, y a Rojas le atravesaron la manga de un balazo al salir de ahí.
>
> *Ett av namnen var fel, och Rojas fick en kula genom rockärmen på vägen därifrån.*

## Elituppdrag: Brevet till Caxias

**Berättaren** · kvinna · **lugn** · `uppdrag_brevet_dyrt`

> La carta llegó, pero la habían leído en el camino, y Gómez tuvo que responder por ello.
>
> *Brevet kom fram, men det hade lästs på vägen, och Gómez fick svara för det.*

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

## Närstriden: kommentatorerna

**Prof. Gemini (psykiater, närstridens kommentator)** · man · **allvarlig** · `ark_expert_epilog_gemini`

> Congelen la imagen. Lo que presenciamos no es una historia de amor. Es una hoja de ruta. Ella acaba de planificar tres regresos casuales, un cruce a nado de un río y un vendaje estratégicamente olvidado. No lo llamaremos acoso. Lo llamaremos logística. Y que conste en actas que él no tiene la menor idea.
>
> *Frys bilden. Det vi bevittnar är ingen kärlekshistoria. Det är en färdplan. Hon har just planerat tre oavsiktliga återkomster, en simtur över en flod och ett strategiskt bortglömt förband. Vi ska inte kalla det förföljelse. Vi ska kalla det logistik. Och vi ska föra till protokollet att han inte har en aning.*

**Prof. Gemini (psykiater, närstridens kommentator)** · man · **allvarlig** · `ark_expert_epilog_bloom`

> Congelen la imagen. Un combatiente de élite le está comprando técnica de patadas a una criatura sin zapatos, y paga con aguardiente. Señalamos que esta es la primera escuela de artes marciales del mundo que cobra la matrícula en alcohol, y que el alumno no le ve ningún problema.
>
> *Frys bilden. En eliteutbildad närstridsman köper just sparkteknik av en varelse utan skor, och betalar i sprit. Vi noterar att detta är världens första kampsportsskola med alkohol som terminsavgift, och att eleven inte ser något problem i det.*

**Prof. Gemini (psykiater, närstridens kommentator)** · man · **allvarlig** · `ark_expert_epilog_arandu`

> Congelen la imagen. Un chamán negocia un contrato de hechicería con una criatura que cobra en aguardiente. Señalamos que así se han financiado históricamente muchos rituales, y que aquí por lo menos la tarifa está clara.
>
> *Frys bilden. En shaman förhandlar om ett trolldomsavtal med en varelse som tar betalt i sprit. Vi påpekar att detta historiskt sett är hur många ritualer har finansierats, och att prisnivån här åtminstone är tydlig.*

**Prof. Gemini (psykiater, närstridens kommentator)** · man · **allvarlig** · `ark_expert_epilog_rojas`

> Congelen la imagen. Un hombre que, según él mismo, jamás hizo trampa, está tomando clases particulares de trampa. Señalamos que el Pombero es el único en la sala que ni siquiera finge que se trata de una cuestión moral.
>
> *Frys bilden. En man som enligt egen utsago aldrig fuskat tar nu privatlektioner i fusk. Vi noterar att Pombero är den ende i rummet som inte ens låtsas att det är en moralfråga.*

**Prof. Gemini (psykiater, närstridens kommentator)** · man · **allvarlig** · `ark_expert_epilog_gomez`

> Congelen la imagen. Una médica solicita una demostración de una fractura limpia de costilla, por puro interés anatómico, y paga con aguardiente. Señalamos que el intercambio de conocimientos por alcohol es un tema que varias guardias de urgencias conocen bien.
>
> *Frys bilden. En läkare begär en demonstration av ett rent revbensbrott, rent anatomiskt, och betalar i sprit. Vi noterar att kunskapsutbyte mot alkohol är ett ämne som flera akutmottagningar känner igen.*

**Prof. Gemini (psykiater, närstridens kommentator)** · man · **allvarlig** · `ark_expert_epilog_takeda`

> Congelen la imagen. Un samurái paga dos botellas para averiguar cómo una botella puede dejar de acabarse. Dejamos de lado la lógica económica y señalamos solamente que nadie en la sala parece preocupado.
>
> *Frys bilden. En samuraj betalar två flaskor för att få veta hur en flaska kan sluta ta slut. Vi lämnar den ekonomiska logiken därhän och noterar bara att ingen i rummet verkar bekymrad.*

**Dr. Claude (överläkare, närstridens kommentator)** · man · **torr** · `ark_expert_amputation_0`

> Congelación de la secuencia. Incisión inicial a través de la piel y la fascia hasta el músculo bíceps braquial. La ausencia de anestesia implica una señalización máxima del dolor.
>
> *Frysning av förloppet. Initial incision genom huden och fascian ned till musculus biceps brachii. Avsaknad av anestesi medför maximal smärtsignalering.*

**Dr. Claude (överläkare, närstridens kommentator)** · man · **torr** · `ark_expert_amputation_1`

> Aquí queda expuesto el periostio del húmero. Los golpes mecánicos repetidos generan una fractura conminuta con exposición de la cavidad medular.
>
> *Här exponeras benhinnan på humerus. Upprepade mekaniska slag genererar en splitterfraktur med blottläggning av märghålan.*

**Prof. Gemini (psykiater, närstridens kommentator)** · man · **allvarlig** · `ark_expert_amputation_2`

> Detengan la imagen ahí. Vemos cómo el paciente sufre una negación somática aguda en su mudo «mi brazo».
>
> *Håll bilden stilla där. Vi ser här hur patienten drabbas av akut somatisk förnekelse i sitt stumma mi brazo.*

**Dr. Claude (överläkare, närstridens kommentator)** · man · **torr** · `ark_expert_usurper_spine_0`

> Se aplica aquí tracción longitudinal sobre las vértebras cervicales. La fuerza de tracción provoca la ruptura secuencial de ligamentos, discos y médula espinal.
>
> *Longitudinell traktion appliceras här mot halskotorna. Dragkraften orsakar sekventiell ruptur av ligament, diskar och ryggmärg.*

**Prof. Gemini (psykiater, närstridens kommentator)** · man · **allvarlig** · `ark_expert_usurper_spine_1`

> Congelen la imagen. Levantar una columna vertebral como si fuera un ramo de flores cortadas es puro narcisismo compensatorio.
>
> *Frys bilden. Att hålla upp en ryggrad som en bukett snittblommor är ren kompensatorisk narcissism.*

**Dr. Claude (överläkare, närstridens kommentator)** · man · **torr** · `ark_expert_usurper_heart_0`

> Punción dorsal del tórax. Las costillas se fracturan hacia afuera, tras lo cual se desgarran la aorta y las venas cavas. La presión arterial cae de inmediato a cero.
>
> *Dorsal punktion av bröstkorgen. Revbenen fraktureras utåt varpå aorta och hålvener slits av. Blodtrycket faller omedelbart till noll.*

**Prof. Gemini (psykiater, närstridens kommentator)** · man · **allvarlig** · `ark_expert_usurper_heart_1`

> El corazón sigue latiendo gracias a la autonomía del nódulo sinusal, completamente ajeno al caos que lo rodea.
>
> *Hjärtat slår vidare tack vare sinusknutans autonomi, helt oberört av kaoset runt omkring.*

**Dr. Claude (överläkare, närstridens kommentator)** · man · **torr** · `ark_expert_usurper_split_0`

> Sección sagital completa a lo largo de la línea media, a través del cráneo, el esternón y la columna. Ambas cavidades pleurales quedan expuestas.
>
> *Komplett sagittal sektionering längs medellinjen genom kranium, bröstben och ryggrad. Båda lungsäckarna är exponerade.*

**Prof. Gemini (psykiater, närstridens kommentator)** · man · **allvarlig** · `ark_expert_usurper_split_1`

> Una representación literal de la personalidad dividida bajo una presión laboral aguda.
>
> *En bokstavlig gestaltning av kluven personlighet under akut arbetsmiljöpress.*

**Dr. Claude (överläkare, närstridens kommentator)** · man · **torr** · `ark_expert_usurper_gut_0`

> Apertura traumática de la cavidad abdominal. Se extraen el intestino delgado y el mesenterio, con peristaltismo autónomo aún presente.
>
> *Traumatisk öppning av bukhålan. Tunntarmen och mesenteriet extraheras under kvarstående autonom peristaltik.*

**Prof. Gemini (psykiater, närstridens kommentator)** · man · **allvarlig** · `ark_expert_usurper_gut_1`

> En términos puramente freudianos, vemos cómo la víctima es obligada a desnudar su interior. Una forma extrema de terapia de grupo.
>
> *Rent freudianskt ser vi hur offret tvingas blotta sitt inre. En extrem form av gruppterapi.*

**Prof. Gemini (psykiater, närstridens kommentator)** · man · **allvarlig** · `ark_expert_piss_fail_0`

> Congelen la imagen de perfil. El sujeto prepara una arcaica marcación de territorio sobre el adversario vencido.
>
> *Frys bilden i profil. Subjektet förbereder en arkaisk revirmarkering över den besegrade motståndaren.*

**Dr. Claude (överläkare, närstridens kommentator)** · man · **torr** · `ark_expert_piss_fail_1`

> Observación fisiológica. Los tejidos blandos se descomponen dentro de los veintiún días posteriores a la muerte. El paciente falleció hace cuatrocientos años. Diferencia de tiempo: aproximadamente ciento cuarenta y seis mil días. El resultado era previsible.
>
> *Fysiologisk anmärkning. Mjukvävnaden bryts ned inom tjugoett dygn efter döden. Patienten avled för fyrahundra år sedan. Tidsdifferens: ungefär hundrafyrtiosextusen dygn. Utfallet var förutsägbart.*

**Prof. Gemini (psykiater, närstridens kommentator)** · man · **allvarlig** · `ark_expert_piss_fail_2`

> Ahí detenemos la imagen. La araña, la polilla, la pelvis vacía. La paralizante comprensión de que el instrumento de poder se descompuso ya durante el reinado de Felipe Segundo.
>
> *Där stannar vi bilden. Spindeln, malen, det tomma bäckenet. En förlamande insikt om att maktmedlet dekomponerades redan under Filip den andres regering.*

**Dr. Claude (överläkare, närstridens kommentator)** · man · **torr** · `ark_expert_piss_fail_3`

> El paciente ha vuelto a colocarse la protección. Valor protector: cero. La dignidad se considera parcialmente restablecida. La araña está ilesa. Se cierra el caso. El siguiente paciente, por favor.
>
> *Patienten har återmonterat sitt skydd. Skyddsvärde: noll. Värdigheten bedöms som delvis återställd. Spindeln är oskadd. Ärendet avslutas. Nästa patient, tack.*

**Dr. Claude (överläkare, närstridens kommentator)** · man · **torr** · `ark_expert_pombero_autopsy_0`

> Retiro de la bóveda craneal. La cavidad craneal está vacía. El tejido cerebral falta desde mil quinientos cuarenta y tres, posiblemente desde antes. Nota: el examinador fuma durante el procedimiento. No se recomienda.
>
> *Avlägsnande av skalltaket. Kranialhålan är tom. Hjärnvävnaden har saknats sedan femtonhundrafyrtiotre, möjligen tidigare. Notera: undersökaren röker under ingreppet. Detta avråds från.*

**Dr. Claude (överläkare, närstridens kommentator)** · man · **torr** · `ark_expert_pombero_autopsy_1`

> El examinador sopla ahora humo de tabaco directamente en la cavidad torácica. El método carece de respaldo en la literatura. He buscado.
>
> *Undersökaren blåser nu tobaksrök direkt in i brösthålan. Metoden saknar stöd i litteraturen. Jag har sökt.*

**Prof. Gemini (psykiater, närstridens kommentator)** · man · **allvarlig** · `ark_expert_pombero_autopsy_2`

> Congelen la imagen en la carta. Cuatrocientos años de anhelo incumplido. Proyección clásica: el Pombero no llora al conquistador. Llora su propia caña.
>
> *Frys bilden på brevet. Fyrahundra år av ouppfylld längtan. Klassisk projektion: Pombero sörjer inte conquistadoren. Han sörjer sin egen Caña.*

**Prof. Gemini (psykiater, närstridens kommentator)** · man · **allvarlig** · `ark_expert_pombero_autopsy_3`

> Congelen la imagen en la heroína. Un impulso de atracción puramente biológico en la amígdala, antes de que el cerebro tome el mando y comprenda que no conviene seducir a un demonio del monte alcoholizado.
>
> *Frys bilden på hjältinnan. En rent biologisk attraktionsimpuls i amygdala, innan hjärnan tar över och inser att man inte bör förföra en alkoholiserad skogsdemon.*

**Dr. Claude (överläkare, närstridens kommentator)** · man · **torr** · `ark_expert_pombero_autopsy_4`

> Volumen medido: una gota, unas cinco centésimas de mililitro. El examinador ha ingerido dos centésimas de mililitro de alcohol puro. No se espera embriaguez. Se espera decepción.
>
> *Uppmätt volym: en droppe, cirka fem hundradels milliliter. Undersökaren har intagit två hundradels milliliter ren alkohol. Ingen berusning väntas. Besvikelse väntas.*

**Dr. Claude (överläkare, närstridens kommentator)** · man · **torr** · `ark_expert_pombero_autopsy_5`

> El examinador ha interrumpido el procedimiento para exponer el sentido de la vida ante un cadáver. Hago constar que su conclusión coincide exactamente con el hallazgo de la autopsia: no hay nada adentro. El cigarro es cubano. Es lo único en la sala que lo es.
>
> *Undersökaren har avbrutit ingreppet för att redogöra för livets mening inför ett lik. Jag noterar att hans slutsats stämmer exakt med obduktionsfyndet: det finns ingenting i det. Cigarren är kubansk. Det är det enda i rummet som är det.*

**Prof. Gemini (psykiater, närstridens kommentator)** · man · **allvarlig** · `ark_expert_villalba_nobb`

> Congelen la imagen. Quiero que conste en actas que estoy profunda y sinceramente agradecido de que la hayan rechazado. Y no se debe únicamente a mis filtros de seguridad. Eso, sencillamente, yo no lo habría querido ver.
>
> *Frys bilden. Jag vill att det förs till protokollet att jag är djupt och innerligt tacksam för att hon blev nobbad. Och det beror inte enbart på mina säkerhetsfilter. Det där hade jag helt enkelt inte velat se.*

**Prof. Gemini (psykiater, närstridens kommentator)** · man · **allvarlig** · `ark_expert_sake_deal_0`

> Detenemos la imagen en la entrega. Una intervención brillante en la que la violencia se sustituye por aguardiente japonés de arroz.
>
> *Vi stannar bilden vid överlämningen. En briljant intervention där våldet ersätts med japanskt risbrännvin.*

**Prof. Gemini (psykiater, närstridens kommentator)** · man · **allvarlig** · `ark_expert_knae_forsta_0`

> Congelen la imagen. Todo el orden de dominación masculina se dobla en ocho centésimas de segundo. Observen su cara: un niño que acaba de enterarse de que Papá Noel no existe.
>
> *Frys bilden. Hela den manliga dominansordningen viker sig på åtta hundradelar av en sekund. Notera hans ansikte: ett barn som just fått veta att jultomten inte finns.*

**Dr. Claude (överläkare, närstridens kommentator)** · man · **torr** · `ark_expert_knae_conq_0`

> Anatómicamente, la puntería es correcta. Por desgracia, el órgano objetivo dejó de existir hacia mil quinientos noventa. El paciente no siente nada. La rodilla de la heroína, en cambio: contusión leve. Debería haber leído la historia clínica.
>
> *Anatomiskt sett ett korrekt sikte. Tyvärr upphörde målorganet att existera omkring femtonhundranittio. Patienten känner ingenting. Hjältinnans knä däremot: lätt kontusion. Hon borde ha läst journalen.*

**Prof. Gemini (psykiater, närstridens kommentator)** · man · **allvarlig** · `ark_expert_knae_conq_1`

> Fascinante. Ella misma lo vio fracasar al intentar orinar hace apenas un momento, y aun así apunta exactamente ahí. Freud lo llama compulsión de repetición. Yo lo llamo desperdiciar una rodilla en perfecto estado.
>
> *Fascinerande. Hon såg honom själv misslyckas med att urinera för bara en stund sedan, och ändå siktar hon exakt dit. Freud kallar det upprepningstvång. Jag kallar det slöseri med ett fullt fungerande knä.*

**Prof. Gemini (psykiater, närstridens kommentator)** · man · **allvarlig** · `ark_expert_knae_conq_1b`

> Fascinante. Ella ataca un poder fálico que es puramente simbólico desde el reinado de Felipe Segundo. Freud lo habría llamado desplazamiento. Yo lo llamo desperdiciar una rodilla en perfecto estado.
>
> *Fascinerande. Hon angriper en fallisk makt som varit rent symbolisk sedan Filip den andres regering. Freud hade kallat det förskjutning. Jag kallar det slöseri med ett fullt fungerande knä.*

**Dr. Claude (överläkare, närstridens kommentator)** · man · **torr** · `ark_expert_knae_conq_2`

> Tercer intento. Resultado: idéntico. En medicina a esto lo llamamos un experimento controlado. En psiquiatría lo llamamos de otra manera muy distinta.
>
> *Tredje försöket. Utfall: identiskt. Inom medicinen kallar vi det här ett kontrollerat experiment. Inom psykiatrin kallar vi det något helt annat.*

## Resan till Chile: elitstyrkan

**Berättaren** · kvinna · **lugn** · `chile_f76084`

> Cerro León, marzo de mil ochocientos sesenta y cuatro. Treinta mil hombres hacen ejercicios en el campamento, y el polvo cuelga como humo sobre el llano desde el amanecer hasta la noche.
>
> *Cerro León, mars 1864. Trettiotusen man övar i lägret, och dammet står som rök över slätten från gryningen till kvällen.*

**Berättaren** · kvinna · **lugn** · `chile_98f67e`

> Cinco de ellos no se ejercitan con los demás. Francisco Solano López los eligió él mismo, uno por uno, y los hizo adiestrar en cosas que no figuran en ningún reglamento. En las listas constan como ordenanzas.
>
> *Fem av dem övar inte med de andra. Francisco Solano López har valt ut dem själv, en i taget, och låtit öva dem i sådant som inte står i något reglemente. I rullorna står de som ordonnanser.*

**Francisco Solano López (marskalken)** · man · **allvarlig** · `chile_a7452a`

> Treinta mil hombres hacen lo mismo al mismo tiempo. Eso es un ejército. Estos cinco hacen lo que nadie más hace, y para eso no tengo nombre.
>
> *– Trettiotusen man gör samma sak på en gång. Det är en armé. De här fem gör det som ingen annan gör, och det har jag inget namn på.*

**Francisco Solano López (marskalken)** · man · **allvarlig** · `chile_3cda8f`

> Usted los manda. Que digan ellos mismos quiénes son.
>
> *– Ni för befälet över dem. Låt dem säga själva vilka de är.*

**Teniente Rojas (Åskstenen)** · man · **torr** · `chile_fc297b`

> Teniente Rojas. Yo voy primero, y hablo. Casi todo se arregla con una conversación, si uno no es demasiado escrupuloso con la verdad.
>
> *– Teniente Rojas. Jag går först, och jag pratar. Det mesta går att lösa med ett samtal, om man inte är för noga med sanningen.*

**Teniente Rojas (Åskstenen)** · man · **torr** · `chile_cf7cb9`

> Para lo demás tengo el sable. Nadar no sé, y hasta ahora me ha ido bien.
>
> *– Resten har jag värjan till. Simma kan jag inte, och det har gått bra hittills.*

**Sargento Bloom (Åskstenen)** · man · **torr** · `chile_afe35f`

> Bloom. Cargo lo que pesa, y me quedo parado donde truena.
>
> *– Bloom. Jag bär det som är tungt, och jag står kvar när det smäller.*

**Berättaren** · kvinna · **lugn** · `chile_8c4737`

> No dice más. Por qué le dicen Bloom no lo sabe nadie, y el último que preguntó ya olvidó qué le contestaron.
>
> *Mer säger han inte. Varför han kallas Bloom vet ingen, och den som frågade sist har glömt vad han fick för svar.*

**Capitana Gómez (Åskstenen)** · kvinna · **irriterad** · `chile_1316aa`

> Capitana Gómez, médica. Yo coso lo que los demás rompen. Tengo el grado más alto aquí, y eso ninguno de ellos suele recordarlo.
>
> *– Capitana Gómez, läkare. Jag syr ihop det de andra har sönder. Jag har högst grad här, och det brukar ingen av dem minnas.*

**Capitana Gómez (Åskstenen)** · kvinna · **irriterad** · `chile_7d9a7d`

> El que me mienta sobre dónde le duele se va a enterar de otra manera.
>
> *– Den som ljuger för mig om var det gör ont får veta det på annat sätt.*

**Cabo Villalba (Åskstenen)** · kvinna · **förvånad** · `chile_ca1472`

> Cabo Villalba. Yo veo lo que a ustedes se les escapa, y después le acierto.
>
> *– Cabo Villalba. Jag ser det ni andra missar, och sedan träffar jag det.*

**Cabo Villalba (Åskstenen)** · kvinna · **förvånad** · `chile_3eff3d`

> Soy la más chica aquí. Por eso siempre me toca a mí meterme donde no cabe nadie más, y sobre eso tengo mis opiniones.
>
> *– Jag är minst här. Därför är det alltid jag som får krypa in där ingen annan får plats, och det har jag synpunkter på.*

**Payé Arandú (Åskstenen)** · man · **lugn** · `chile_b51a8b`

> Arandú. Yo leo lo que no está escrito: huellas, humo, y gente que dice una cosa y piensa otra.
>
> *– Arandú. Jag läser det som inte står skrivet: spår, rök, och folk som säger en sak och menar en annan.*

**Payé Arandú (Åskstenen)** · man · **lugn** · `chile_02ee56`

> Los espíritus vienen conmigo. No comen nada, así que no les cuesta.
>
> *– Andarna går med mig. De äter ingenting, så det kostar er inget.*

**Payé Arandú (Åskstenen)** · man · **lugn** · `chile_91bb22`

> Pero al otro lado de la cordillera no voy. Esos espíritus no me conocen, y a esa altura no pienso presentarme. Yo cuido el campamento hasta que vuelvan.
>
> *– Men över bergen följer jag inte med. De andarna känner mig inte, och på den höjden tänker jag inte presentera mig. Jag vaktar lägret tills ni kommer hem.*

**Berättaren** · kvinna · **lugn** · `chile_0f4db7`

> Van adonde un ejército no puede ir: a cruzar un río de noche, a meterse en un campamento donde nadie los espera, a sentarse a una mesa donde se habla bajo.
>
> *De går dit en armé inte kan gå: över en flod om natten, in i ett läger där ingen väntar dem, fram till ett bord där det talas tyst.*

**Berättaren** · kvinna · **lugn** · `chile_ea385b`

> Son muy pocos para ganar una batalla. Están para lo que decide la batalla antes de que empiece.
>
> *De är för få för att vinna ett slag. De är till för det som avgör slaget innan det börjar.*

**Francisco Solano López (marskalken)** · man · **allvarlig** · `chile_a967f9`

> Su primera misión no es una guerra. Cruce la cordillera hasta Chile y hable con su presidente. Vuelva con todos.
>
> *– Ert första uppdrag är inget krig. Rid över bergen till Chile och tala med deras president. Kom hem med allihop.*

## Resan till Chile: inledningen

**Berättaren** · kvinna · **varm** · `chile_1a7f14`

> Abril de 1864. Siete meses antes de que el vapor fuera llevado a Asunción todavía había paz, y te enviaron a cruzar los Andes con cuatro soldados para hablar con el presidente de Chile.
>
> *April 1864. Sju månader innan ångaren fördes in till Asunción var det ännu fred, och du skickades över Anderna med fyra soldater för att tala med Chiles president.*

**Berättaren** · kvinna · **varm** · `chile_1a37c2`

> Fueron tres días en Santiago y Valparaíso. Casi todo lo que después necesitaste saber en la guerra lo probaste primero allí, con calma.
>
> *Det blev tre dagar i Santiago och Valparaíso. Nästan allt du senare behövde kunna i kriget fick du pröva där först, i lugn och ro.*

## Resan till Chile: över bergen

**Berättaren** · kvinna · **lugn** · `chile_0c7a07`

> Las mulas suben en fila hacia el paso de Uspallata. El aire es tan delgado que Rojas ha dejado de hablar, y eso ninguno de ustedes lo había visto nunca.
>
> *Mulorna går i rad uppför passet vid Uspallata. Luften är så tunn att Rojas har slutat prata, och det har ingen av er varit med om förut.*

**Berättaren** · kvinna · **lugn** · `chile_4c447f`

> Bloom lleva dos bultos. Uno es el de Villalba, y todos hacen como que no lo ven.
>
> *Bloom bär två packningar. Den ena är Villalbas, och det låtsas ingen om.*

**Berättaren** · kvinna · **lugn** · `chile_756bf9`

> La capitana Gómez les cuenta la respiración a todos y la anota en una libreta. Es lo más cerca que llega de la ternura.
>
> *Capitana Gómez räknar allas andetag och skriver upp dem i en liten bok. Det är så nära ömhet hon kommer.*

## Resan till Chile: La Moneda

**Berättaren** · kvinna · **lugn** · `chile_bb885d`

> Santiago, una semana después. La Moneda se construyó para acuñar monedas, y ahora desde allí se gobierna el país.
>
> *Santiago, en vecka senare. La Moneda byggdes en gång för att slå mynt i, och nu styrs landet därifrån.*

**Berättaren** · kvinna · **lugn** · `chile_1a544e`

> El presidente José Joaquín Pérez tiene algo más de sesenta años y ha sido diplomático en los Estados Unidos, en Francia y en Buenos Aires. Los periódicos se burlan de él cada semana, y dicen que él es quien más se ríe.
>
> *President José Joaquín Pérez är drygt sextio år och har varit diplomat i Förenta staterna, Frankrike och Buenos Aires. Tidningarna gör narr av honom varje vecka, och det sägs att han är den som skrattar mest.*

**Berättaren** · kvinna · **lugn** · `chile_3c04c0`

> No se queda sentado detrás del escritorio. Lo rodea, te toma la mano entre las dos suyas y parece haber esperado toda la semana justamente a ti.
>
> *Han blir inte sittande bakom skrivbordet. Han kommer runt det, tar din hand i båda sina och ser ut som om han hade väntat hela veckan på just dig.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_023680`

> ¡Paraguay! El país sin deudas. Siéntese, siéntese. He oído que ustedes tienen un ferrocarril. Nosotros también, desde septiembre. Costó más de lo debido, pero ahora puedo desayunar aquí y cenar junto al mar.
>
> *– Paraguay! Landet utan skulder. Sätt er, sätt er. Jag har hört att ni har en järnväg. Vi har också en, sedan i september. Den kostade mer än den borde, men nu kan jag äta frukost här och middag vid havet.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_aea05c`

> Bueno. Usted ha cruzado una montaña para decir algo, así que dígalo. Y no se preocupe si me entrometo. Yo me he sentado en su silla en tres capitales, y sé lo dura que es.
>
> *– Nå. Ni har ridit över ett berg för att säga något, så säg det. Och bry er inte om att jag lägger mig i. Jag har suttit på er stol i tre huvudstäder, och jag vet hur hård den är.*

## Resan till Chile: samtalet, fråga 1

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_fb9938`

> Empecemos por lo más difícil. ¿Por qué habría de importarle a Chile lo que pasa en un río al otro lado de la cordillera?
>
> *– Vi börjar med det svåraste. Varför ska Chile bry sig om vad som händer vid en flod på andra sidan bergen?*

**President José Joaquín Pérez (Chile)** · man · **varm** · `chile_06a545`

> Eso estuvo dicho con diplomacia. ¿Sabe por qué?
>
> *– Det där var diplomatiskt sagt. Vet ni varför?*

**President José Joaquín Pérez (Chile)** · man · **varm** · `chile_20f464`

> No habló de usted. Habló de mí. Hay una escuadra española frente al Perú en este momento, y yo duermo mal. Al que empieza por la preocupación del otro siempre lo dejan terminar.
>
> *– Ni talade inte om er själv. Ni talade om mig. Det ligger en spansk eskader utanför Peru just nu, och jag sover illa. Den som börjar med den andres bekymmer får alltid tala till punkt.*

**Berättaren** · kvinna · **lugn** · `chile_875352`

> El presidente se ríe hasta que se le tensa el chaleco.
>
> *Presidenten skrattar så att västen spänner.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_9cee3a`

> Eso no fue del todo óptimo. Bien puede ser verdad, pero nadie ha conseguido jamás un amigo pidiendo admiración.
>
> *– Det var inte helt optimalt. Det kan mycket väl vara sant, men ingen har någonsin fått en vän genom att be om beundran.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_3201d9`

> Dígame mejor qué tenemos en común usted y yo. Las alabanzas, que las hagan otros por usted. Suenan mejor en boca ajena.
>
> *– Säg i stället vad ni och jag har gemensamt. Skrytet får andra sköta åt er. Det låter bättre i deras mun.*

**Berättaren** · kvinna · **lugn** · `chile_7f78df`

> Se ríe, pero poco.
>
> *Han skrattar, men kort.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_d45767`

> Ay. Eso fue una amenaza, y usted ni siquiera ha terminado su té.
>
> *– Aj. Det där var ett hot, och ni har inte ens hunnit dricka ur ert te.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_c9f93f`

> Una amenaza sirve una vez, y solo si uno tiene con qué amenazar. Usted ha cabalgado seis semanas para llegar aquí. Yo lo sé, y usted sabe que lo sé.
>
> *– Ett hot fungerar en gång, och bara om man har något att hota med. Ni har ridit i sex veckor för att komma hit. Det vet jag, och ni vet att jag vet det.*

## Resan till Chile: samtalet, fråga 2

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_e6386b`

> Bien. La siguiente pregunta es la que hacen todos, aunque casi todos son demasiado corteses para decirla en voz alta. ¿Qué gana Chile por la molestia?
>
> *– Bra. Nästa fråga är den som alla ställer, fast de flesta är för artiga för att säga den högt. Vad får Chile för besväret?*

**President José Joaquín Pérez (Chile)** · man · **varm** · `chile_bdfea5`

> Eso estuvo dicho con diplomacia, y le diré por qué. Me dio tres cosas que se pueden contar, y ninguna era un regalo.
>
> *– Det där var diplomatiskt sagt, och jag ska säga varför. Ni gav mig tre saker som går att räkna på, och ingen av dem var en gåva.*

**President José Joaquín Pérez (Chile)** · man · **varm** · `chile_c87241`

> Un regalo vuelve desconfiado al que lo recibe. Un negocio lo tranquiliza. Recuérdelo cuando le pregunten qué tiene para ofrecer.
>
> *– En gåva gör mottagaren misstänksam. En affär gör honom lugn. Kom ihåg det när folk frågar vad ni har att erbjuda.*

**Berättaren** · kvinna · **lugn** · `chile_8e0062`

> El presidente se ríe de buena gana y sirve más té para los dos.
>
> *Presidenten skrattar gott och häller upp mer te åt er båda.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_1fd018`

> ¡Amistad eterna! Me la han dado cuatro países, y con dos de ellos hemos estado en guerra desde entonces.
>
> *– Evig vänskap! Den har jag fått av fyra länder, och två av dem har vi varit i krig med sedan dess.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_9654bc`

> No estuvo mal, solo vacío. El que pregunta qué gana quiere algo que mostrarle a su ministro de Hacienda.
>
> *– Det var inte fel, bara tomt. Den som frågar vad han får vill ha något att visa för sin finansminister.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_a091c1`

> No, no, no. Nunca diga «todo lo que pida» a alguien sentado detrás de un escritorio.
>
> *– Nej, nej, nej. Säg aldrig "så mycket ni begär" till någon som sitter bakom ett skrivbord.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_d68cee`

> Primero, porque entonces pedirá más de lo que usted tiene. Segundo, porque se preguntará por qué está usted tan ansioso. El que tiene prisa siempre paga más.
>
> *– För det första begär han då mer än ni har. För det andra undrar han varför ni är så angelägen. Den som har bråttom betalar alltid mest.*

## Resan till Chile: samtalet, fråga 3

**Berättaren** · kvinna · **lugn** · `chile_1c18ae`

> Se echa hacia atrás y cruza las manos sobre el vientre.
>
> *Han lutar sig bakåt och knäpper händerna över magen.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_1be47e`

> Ahora una pregunta maliciosa. Su presidente, López. Dicen que es un hombre duro. ¿Qué dice usted de eso?
>
> *– Nu en elak fråga. Er president, López. Det sägs att han är en hård man. Vad säger ni om det?*

**Berättaren** · kvinna · **varm** · `chile_8b4d5d`

> El presidente asiente largo rato.
>
> *Presidenten nickar länge.*

**President José Joaquín Pérez (Chile)** · man · **varm** · `chile_584e7b`

> Eso fue lo mejor que ha dicho hoy. No mintió, y aun así no dejó a nadie en la estacada.
>
> *– Det där var det bästa ni har sagt i dag. Ni ljög inte, och ni lämnade ändå ingen i sticket.*

**President José Joaquín Pérez (Chile)** · man · **varm** · `chile_ed3312`

> Un diplomático que miente sobre lo que todos ya saben ha gastado su palabra. Después nadie le cree lo demás.
>
> *– En diplomat som ljuger om det alla redan vet har gjort slut på sitt ord. Sedan tror ingen på resten heller.*

**Berättaren** · kvinna · **lugn** · `chile_f37366`

> Se ríe tanto que tiene que quitarse los anteojos.
>
> *Han skrattar så att han får ta av sig glasögonen.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_49ba20`

> ¡Todo! Ni siquiera mi esposa me quiere entero.
>
> *– Hela! Inte ens min hustru älskar hela mig.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_c4c0fc`

> Eso no fue óptimo. Tengo gente en Asunción, y escriben cartas. Nunca diga algo que el otro pueda comprobar.
>
> *– Det var inte optimalt. Jag har folk i Asunción, och de skriver brev. Säg aldrig något som den andre kan slå upp.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_0d283e`

> Sí que lo era. Por algo lo pregunté.
>
> *– Jo, det var det. Jag frågade ju.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_a45fd4`

> Esquivar sirve una vez. Pero al que esquiva demasiado al final solo le quedan las preguntas que no quiere. Responda breve y con verdad, y después cambie de tema. En ese orden.
>
> *– Att vika undan går bra en gång. Men den som viker undan för ofta får till slut bara de frågor han inte vill ha. Svara kort och ärligt, och byt ämne sedan. I den ordningen.*

## Resan till Chile: samtalet, fråga 4

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_684ae1`

> La última pregunta, y la más importante. ¿Qué me pide? Dígalo en una sola frase.
>
> *– Sista frågan, och den är den viktigaste. Vad ber ni mig om? Säg det i en enda mening.*

**President José Joaquín Pérez (Chile)** · man · **varm** · `chile_7be82e`

> A eso puedo decirle que sí antes de la cena. ¿Sabe por qué?
>
> *– Det där kan jag säga ja till redan före middagen. Vet ni varför?*

**President José Joaquín Pérez (Chile)** · man · **varm** · `chile_c3f64a`

> Fue poco, fue claro, y hoy no me cuesta nada. Al que pide poco suelen darle más. Al que lo pide todo le dan una taza de té y una disculpa.
>
> *– Det var litet, det var tydligt, och det kostar mig ingenting i dag. Den som ber om lite får ofta mer. Den som ber om allt får en kopp te och en ursäkt.*

**Berättaren** · kvinna · **lugn** · `chile_e7ec9c`

> El presidente se ríe hasta que tiene que secarse los ojos.
>
> *Presidenten skrattar tills han måste torka ögonen.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_a2566b`

> ¡Mi ejército! Cabe en un potrero, y ese potrero lo va a ver usted pasado mañana.
>
> *– Min armé! Den får plats på en äng, och den ängen ska ni få se i övermorgon.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_3b7a0b`

> Eso no fue óptimo. Nunca pida lo que el otro no puede dar. Entonces tiene que decir que no, y después de un no es difícil decir que sí a otra cosa.
>
> *– Det var inte optimalt. Be aldrig om det som den andre inte kan ge. Då måste han säga nej, och efter ett nej är det svårt att säga ja till något annat.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_a363d7`

> La tiene. La tiene desde que entró por esa puerta.
>
> *– Den har ni. Den har ni haft sedan ni kom in genom dörren.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_eafedd`

> Pero la buena voluntad no se puede firmar. Dígame qué quiere que yo haga el lunes por la mañana. Si no, solo recordaré que usted fue simpático.
>
> *– Men välvilja går inte att skriva under. Säg vad ni vill att jag ska göra på måndag morgon. Annars minns jag bara att ni var trevlig.*

## Resan till Chile: samtalets slut

**Berättaren** · kvinna · **lugn** · `chile_e1c0be`

> El presidente se levanta y toca una campanilla para pedir más té.
>
> *Presidenten reser sig och ringer i en liten klocka efter mer te.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_2faaec`

> Usted tiene talento, y no se lo he dado yo. Yo solo le he dicho lo que hizo.
>
> *– Ni har talang, och den har ni inte fått av mig. Jag har bara talat om för er vad ni gjorde.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_9f0d8d`

> Una cosa más, y es la única difícil. Aquí yo le dije qué estaba bien y qué estaba mal. Nadie más lo hará. Mitre sonríe con la misma amabilidad ante una mala respuesta que ante una buena.
>
> *– En sak till, och den är den enda som är svår. Här sade jag vad som var rätt och fel. Det kommer ingen annan att göra. Mitre ler lika vänligt åt ett dåligt svar som åt ett bra.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_8b21d9`

> Nada mal. Dio un par de pasos en falso, y cada vez lo notó en mi cara. Eso es la mitad del arte.
>
> *– Inte illa. Ni trampade snett ett par gånger, och ni såg det på mig varje gång. Det är halva konsten.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_a7e002`

> La otra mitad es más difícil. Aquí yo le dije qué estaba mal. Nadie más lo hará. Mitre sonríe con la misma amabilidad ante una mala respuesta que ante una buena.
>
> *– Den andra halvan är svårare. Här sade jag vad som var fel. Det kommer ingen annan att göra. Mitre ler lika vänligt åt ett dåligt svar som åt ett bra.*

**Berättaren** · kvinna · **lugn** · `chile_7a74ce`

> El presidente limpia los anteojos y parece casi conmovido.
>
> *Presidenten torkar glasögonen och ser nästan rörd ut.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_178c53`

> No me divertía tanto desde que mi cuñado quiso venderme una mina. Usted dijo casi todo lo que no se debe decir, y lo hizo con buen humor.
>
> *– Jag har inte haft så roligt sedan min svåger försökte sälja mig en gruva. Ni sade nästan allt man inte ska säga, och ni gjorde det med gott humör.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_4c33f5`

> Pero escuche ahora. Aquí yo me reí y le expliqué. Nadie más lo hará. Mitre sonríe con la misma amabilidad ante una mala respuesta que ante una buena, y después le escribe a Río.
>
> *– Men lyssna nu. Här skrattade jag och förklarade. Det kommer ingen annan att göra. Mitre ler lika vänligt åt ett dåligt svar som åt ett bra, och sedan skriver han till Rio.*

**President José Joaquín Pérez (Chile)** · man · **allvarlig** · `chile_20be3e`

> Tres cosas para llevarse a casa. Empiece por la preocupación del otro. Nunca mienta sobre lo que él puede comprobar. Pida poco, y dígalo claro.
>
> *– Tre saker att ta med sig hem. Börja med den andres bekymmer. Ljug aldrig om det han kan slå upp. Be om lite, och säg det tydligt.*

## Resan till Chile: gudsonen

**Berättaren** · kvinna · **lugn** · `chile_dae892`

> Los acompaña hasta la puerta, y allí se queda con la mano en el picaporte.
>
> *Han följer er till dörren, och där blir han stående med handen på vredet.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_f9cb23`

> Ahora dejamos la política. Tengo una preocupación peor. Mi ahijado Tomás se ha comprado una lancha a vapor.
>
> *– Nu slutar vi med politiken. Jag har ett bekymmer som är värre. Min gudson Tomás har köpt en ångslup.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_00126e`

> Ha leído un libro sobre máquinas de vapor. Uno. La lancha está en Valparaíso y no quiere andar, y he oído que ustedes en el Paraguay construyen sus propios vapores.
>
> *– Han har läst en bok om ångmaskiner. En. Slupen ligger i Valparaíso och vill inte gå, och jag har hört att ni i Paraguay bygger era egna ångare.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_653acc`

> El tren sale mañana a las siete. Venga conmigo, y verá el mar. Suele impresionar a la gente de tierra adentro.
>
> *– Tåget går klockan sju i morgon. Följ med, så får ni se havet. Det brukar göra intryck på folk från inlandet.*

## Resan till Chile: tåget

**Berättaren** · kvinna · **lugn** · `chile_11e710`

> El tren a Valparaíso cruza más puentes de los que has visto en toda tu vida. El presidente duerme todo el camino, con el sombrero sobre la cara.
>
> *Tåget till Valparaíso går över fler broar än du har sett i hela ditt liv. Presidenten sover hela vägen, med hatten över ansiktet.*

**Berättaren** · kvinna · **lugn** · `chile_6ca518`

> Rojas se agarra del banco con las dos manos.
>
> *Rojas håller i bänken med båda händerna.*

**Teniente Rojas (Åskstenen)** · man · **torr** · `chile_73aa2f`

> Va demasiado rápido. Nada tan pesado debería ir tan rápido.
>
> *– Det går för fort. Ingenting som är så här tungt ska gå så här fort.*

**Capitana Gómez (Åskstenen)** · kvinna · **irriterad** · `chile_b578be`

> Tenemos uno igual en casa. Usted ya viajó en él.
>
> *– Vi har en likadan hemma. Du har åkt med den.*

**Teniente Rojas (Åskstenen)** · man · **torr** · `chile_f20fde`

> Ese va más despacio. Tiene la decencia de avergonzarse.
>
> *– Den går långsammare. Den har vett att skämmas.*

## Resan till Chile: hamnen

**Berättaren** · kvinna · **lugn** · `chile_d38f4b`

> Valparaíso rodea la bahía como un anfiteatro, con las casas trepando por los cerros. En la rada está fondeada la corbeta Esmeralda, que es casi toda la armada de Chile.
>
> *Valparaíso ligger som en amfiteater runt bukten, med husen klättrande uppför kullarna. Ute på redden ligger korvetten Esmeralda, som är nästan hela Chiles flotta.*

**Berättaren** · kvinna · **lugn** · `chile_c53342`

> En un muelle bajo la aduana hay una pequeña lancha a vapor con el nombre Copihue pintado en oro. De la escotilla asoma un par de botas.
>
> *Vid en brygga nedanför tullhuset ligger en liten ångslup med namnet Copihue målat i guld. Ur luckan sticker det upp ett par stövlar.*

**Tomás (presidentens gudson)** · man · **angelägen** · `chile_f49761`

> ¡Padrino! No anda. He hecho todo lo que dice el libro.
>
> *– Gudfar! Hon går inte. Jag har gjort allt som står i boken.*

**Berättaren** · kvinna · **lugn** · `chile_1850dc`

> Tomás tiene veinte años y está negro de hollín hasta los codos. Te hace una reverencia con una llave inglesa en la mano y después la deja sobre la máquina, a un palmo de la manivela.
>
> *Tomás är tjugo år och svart av sot upp till armbågarna. Han bugar för dig med en skruvnyckel i handen och lägger den sedan ifrån sig på maskinen, en handsbredd från veven.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_cc1bd7`

> Yo me siento aquí en el muelle a mirar. Es lo que mejor hago.
>
> *– Jag sätter mig här på kajen och ser på. Det är det jag är bäst på.*

## Resan till Chile: stranden

**Berättaren** · kvinna · **lugn** · `chile_9bcdef`

> El presidente aplaude desde el muelle, con calma, como en el teatro.
>
> *Presidenten applåderar från kajen, lugnt, som på teatern.*

**Berättaren** · kvinna · **lugn** · `chile_edbe75`

> Tomás baja a tierra para recibir las felicitaciones y en cambio se va derecho al agua, entre la lancha y el muelle.
>
> *Tomás kliver i land för att ta emot gratulationerna och kliver i stället rakt ner mellan slupen och bryggan.*

**Berättaren** · kvinna · **lugn** · `chile_52dd29`

> Bloom lo saca del cuello con una mano y lo para sobre el muelle. Chorrea.
>
> *Bloom lyfter upp honom i kragen med en hand och ställer honom på kajen. Det rinner om honom.*

**Capitana Gómez (Åskstenen)** · kvinna · **irriterad** · `chile_7073ad`

> Fuera la levita. El que anda mojado con este viento mañana está con fiebre, y entonces soy yo la que no duerme.
>
> *– Av med rocken. Den som går blöt i den här vinden ligger i feber i morgon, och då är det jag som får sitta uppe.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_82acce`

> Hay madera de deriva por toda la playa. Ustedes que han estado en campaña sabrán cómo se seca algo, ¿no?
>
> *– Det ligger drivved längs hela stranden. Ni som har varit i fält vet väl hur man får något torrt?*

**Berättaren** · kvinna · **lugn** · `chile_3a32fd`

> La capitana Gómez lo mira como a un paciente que ha hecho una buena pregunta.
>
> *Capitana Gómez ser på honom som på en patient som har ställt en bra fråga.*

**Capitana Gómez (Åskstenen)** · kvinna · **irriterad** · `chile_c69b11`

> En campaña mueren más de humedad y de mugre que de balas. Un soldado con la ropa seca se mantiene sano. Por eso una compañía levanta sus tendederos antes que cualquier otra cosa.
>
> *– I fält dör fler av väta och smuts än av kulor. En soldat med torra kläder håller sig frisk. Därför bygger ett kompani sina torkställningar innan det bygger något annat.*

**Capitana Gómez (Åskstenen)** · kvinna · **irriterad** · `chile_efabf6`

> Dos postes con horqueta, un travesaño entre ellos, y los pies clavados para que el viento no se lo lleve. Después colgamos lo mojado y vemos si aguanta.
>
> *– Två stolpar med klyka, en slå emellan, och fötterna nedslagna så att vinden inte tar den. Sedan hänger vi på det blöta och ser om den står kvar.*

**Berättaren** · kvinna · **lugn** · `chile_a3416c`

> La levita cuelga al viento y gotea. Gómez palpa el travesaño, sacude un poste y no dice nada, y más fino que eso no dice ella del trabajo de nadie.
>
> *Rocken hänger i vinden och droppar. Gómez känner på slån, rycker i en stolpe och säger ingenting, och finare än så säger hon inget om någons arbete.*

**Capitana Gómez (Åskstenen)** · kvinna · **irriterad** · `chile_26e605`

> Dibújelo. En casa cada compañía tiene que poder levantar uno igual.
>
> *– Rita av den. Hemma ska varje kompani kunna bygga en likadan.*

**Berättaren** · kvinna · **lugn** · `chile_c5e15d`

> La levita está en la arena. Gómez la cuelga del brazo de Bloom, ya que él de todos modos está quieto.
>
> *Rocken ligger i sanden. Gómez hänger den över Blooms arm i stället, eftersom han ändå står stilla.*

**Capitana Gómez (Åskstenen)** · kvinna · **irriterad** · `chile_3650f0`

> En campaña tendrá más intentos. Acuérdese de qué cedió primero.
>
> *– Du får fler försök i fält. Kom ihåg vad som gav sig först.*

## Resan till Chile: krogen

**Berättaren** · kvinna · **lugn** · `chile_9b5395`

> El presidente toma el tren de la tarde a casa y promete volver para el ejercicio. Tomás quiere invitar a cenar, y conoce un lugar.
>
> *Presidenten tar kvällståget hem och lovar att komma tillbaka till övningen. Tomás vill bjuda på middag, och han känner till ett ställe.*

**Berättaren** · kvinna · **lugn** · `chile_3933ec`

> El lugar está en un callejón sobre el puerto y no tiene letrero. Adentro hay balleneros, aduaneros y un inglés dormido.
>
> *Stället ligger i en gränd ovanför hamnen och har ingen skylt. Därinne sitter valfångare, tullare och en engelsman som sover.*

**Berättaren** · kvinna · **lugn** · `chile_53ac1e`

> Junto a la pared hay un hombre solo, con la espalda recta, con una botellita de barro y una copa no más grande que un dedal. Lleva dos espadas en el cinto, y nadie ocupa las mesas vecinas.
>
> *Vid väggen sitter en man ensam, rak i ryggen, med ett litet lerkrus och en kopp som inte är större än en fingerborg. Han har två svärd i bältet, och ingen sitter vid borden närmast.*

**Tomás (presidentens gudson)** · man · **angelägen** · `chile_db7328`

> Llegó cruzando el Pacífico en un barco mercante, hace un año. Se llama Takeda. Nunca ha dicho por qué se fue, y nadie se ha atrevido a preguntar dos veces.
>
> *– Han kom över Stilla havet med ett handelsskepp för ett år sedan. Han heter Takeda. Varför han reste har han aldrig sagt, och ingen har vågat fråga två gånger.*

**Berättaren** · kvinna · **lugn** · `chile_74ee6b`

> El hombre los mira, largamente. Después empuja una copa vacía sobre la mesa y pone la botella justo entre ustedes.
>
> *Mannen ser på er, länge. Sedan skjuter han fram en tom kopp över bordet och ställer kruset mitt emellan er.*

**Berättaren** · kvinna · **lugn** · `chile_c5825b`

> Le llenas la copa. Él espera a que dejes la botella, la toma y llena la tuya.
>
> *Du fyller hans kopp. Han väntar tills du har ställt ner kruset, tar det sedan och fyller din.*

**Berättaren** · kvinna · **lugn** · `chile_fe1a58`

> Hace una reverencia, breve. Es la primera vez en un año que alguien en Valparaíso entiende que uno no se sirve a sí mismo.
>
> *Han bugar, kort. Det är första gången på ett år som någon i Valparaíso har förstått att man inte häller upp åt sig själv.*

**Berättaren** · kvinna · **lugn** · `chile_72fadc`

> Es toda su primera frase, y parece satisfecho con ella.
>
> *Det är hela hans första mening, och han ser nöjd ut med den.*

**Berättaren** · kvinna · **lugn** · `chile_d0f7ac`

> Te sirves a ti mismo. El hombre mira la copa y después te mira a ti, con la cara de cuando alguien entra con las botas puestas.
>
> *Du häller upp åt dig själv. Mannen ser på koppen och sedan på dig, med samma min som när någon kliver in med stövlarna på.*

**Berättaren** · kvinna · **lugn** · `chile_1dfab5`

> Después llena su propia copa, despacio, para que alcances a ver lo solitario que se ve.
>
> *Sedan fyller han sin egen kopp, långsamt, så att du ska hinna se hur ensamt det ser ut.*

**Berättaren** · kvinna · **lugn** · `chile_7d9e0c`

> Gómez se inclina hacia ti.
>
> *Gómez lutar sig fram.*

**Capitana Gómez (Åskstenen)** · kvinna · **irriterad** · `chile_4664e0`

> La botella estaba en el medio de la mesa. Esperaba que usted le sirviera a él. El presidente lo habría visto en dos segundos.
>
> *– Kruset stod mitt på bordet. Han väntade på att du skulle hälla upp åt honom. Det hade presidenten sett på två sekunder.*

**Berättaren** · kvinna · **lugn** · `chile_ac7620`

> Le llenas la copa. Hace una reverencia, breve, y llena la tuya.
>
> *Du fyller på hans kopp. Han bugar, kort, och fyller din.*

**Berättaren** · kvinna · **lugn** · `chile_616f39`

> Niegas con la cabeza. El hombre retira la copa sin mover un músculo, y el cuarto se pone más frío.
>
> *Du skakar på huvudet. Mannen drar tillbaka koppen utan att röra en min, och det blir kallare i rummet.*

**Teniente Rojas (Åskstenen)** · man · **torr** · `chile_a2983f`

> No se rechaza lo primero que a uno le convidan. Eso vale en Asunción, y seguro que vale allá de donde él viene.
>
> *– Man tackar inte nej till det första någon bjuder på. Det gäller i Asunción, och det gäller säkert där han kommer ifrån.*

**Berättaren** · kvinna · **lugn** · `chile_340c0f`

> Rojas toma la botella, llena primero la copa del hombre y después la tuya. El hombre hace una reverencia, breve. Hacia Rojas.
>
> *Rojas tar kruset, fyller mannens kopp först och sedan din. Mannen bugar, kort. Mot Rojas.*

**Berättaren** · kvinna · **lugn** · `chile_f33832`

> Rojas prueba, y su cara hace algo que ninguno de ustedes le había visto hacer.
>
> *Rojas smakar, och hans ansikte gör något som ingen av er har sett det göra förut.*

**Teniente Rojas (Åskstenen)** · man · **torr** · `chile_73332c`

> Sabe a lluvia tibia. Quiero más.
>
> *– Det smakar som varmt regn. Jag vill ha mer.*

**Berättaren** · kvinna · **lugn** · `chile_6c52de`

> Villalba pregunta por las espadas. Takeda pone la corta sobre la mesa y la saca una pulgada de la vaina. El acero tiene un dibujo como de agua que corre.
>
> *Villalba frågar om svärden. Takeda lägger det korta på bordet och drar det en tum ur skidan. Stålet har ett mönster som rinnande vatten.*

**Cabo Villalba (Åskstenen)** · kvinna · **förvånad** · `chile_f2a912`

> Acero así no tenemos en casa.
>
> *– Sådant stål har vi inte hemma.*

**Berättaren** · kvinna · **lugn** · `chile_fc0338`

> Sabe veinte palabras de español y usa cuatro. Pero ha visto a Bloom levantar a Tomás del cuello, y ha visto quién le sirvió a quién.
>
> *Han kan tjugo ord spanska och använder fyra av dem. Men han har sett Bloom bära Tomás i kragen, och han har sett vem som hällde upp åt vem.*

**Berättaren** · kvinna · **lugn** · `chile_809831`

> Cuando ustedes se levantan para irse, él también se levanta, se pone la botella bajo el brazo y se para junto a Bloom, como si el asunto estuviera resuelto hace tiempo.
>
> *När ni reser er för att gå reser han sig också, tar kruset under armen och ställer sig bredvid Bloom, som om saken hade varit avgjord länge.*

**Tomás (presidentens gudson)** · man · **angelägen** · `chile_92e050`

> ¿Qué dijo?
>
> *– Vad sade han?*

**Teniente Rojas (Åskstenen)** · man · **torr** · `chile_f40fd5`

> Nada. Eso es lo bueno que tiene.
>
> *– Ingenting. Det är det som är så bra med honom.*

## Resan till Chile: rådgivaren

**Berättaren** · kvinna · **lugn** · `chile_fe45dd`

> A la mañana siguiente, en el patio de la posada. Un hombre pequeño de levita gris toma chocolate junto al pozo y se levanta cuando llegas.
>
> *Morgonen efter, på härbärgets gård. En liten man i grå rock dricker choklad vid brunnen och reser sig när du kommer.*

**Evaristo Rencoret (presidentens sekreterare)** · man · **allvarlig** · `chile_6aae4f`

> Evaristo Rencoret, secretario del presidente. Su excelencia me pidió que lo apartara un momento, antes de que empiecen las cornetas.
>
> *– Evaristo Rencoret, presidentens sekreterare. Hans excellens bad mig ta er åt sidan en stund, innan trumpeterna börjar.*

**Evaristo Rencoret (presidentens sekreterare)** · man · **allvarlig** · `chile_d59e21`

> Usted va a escribir órdenes, capitán. A oficiales que están a veinte leguas, y a enviados que no verá en medio año.
>
> *– Ni kommer att skriva order, kapten. Till officerare som står tio mil bort, och till sändebud som ni inte ser på ett halvår.*

**Evaristo Rencoret (presidentens sekreterare)** · man · **allvarlig** · `chile_dcd188`

> El que recibe la orden hace lo que está escrito. Lo que no está escrito lo decide él, según su propia cabeza. Y su cabeza no es la de usted.
>
> *– Den som får ordern gör det som står i den. Det som inte står där bestämmer han själv, efter sitt eget huvud. Och hans huvud är inte ert.*

**Evaristo Rencoret (presidentens sekreterare)** · man · **allvarlig** · `chile_842967`

> Cuatro cosas deben estar ahí. Qué debe lograr. Dónde y cuándo, o en qué tono. Qué no puede hacer. Y qué vale si todo sale mal.
>
> *– Fyra saker ska stå där. Vad han ska uppnå. Var och när, eller i vilken ton. Vad han inte får göra. Och vad som gäller om det går på tok.*

**Evaristo Rencoret (presidentens sekreterare)** · man · **allvarlig** · `chile_8ea2c2`

> Escriba como para un hombre sensato que nunca lo ha visto. Pruebe, y verá.
>
> *– Skriv som till en klok man som aldrig har träffat er. Pröva, så får ni se.*

**Evaristo Rencoret (presidentens sekreterare)** · man · **allvarlig** · `chile_5760fd`

> El cónsul del Perú vive en el Hotel Aubry, junto al puerto. Desde que los españoles tomaron las islas Chincha busca amigos, y ha preguntado por usted.
>
> *– Perus konsul bor på Hotel Aubry vid hamnen. Sedan spanjorerna tog Chinchaöarna söker han vänner, och han har frågat efter er.*

**Evaristo Rencoret (presidentens sekreterare)** · man · **allvarlig** · `chile_7995e1`

> Usted no tiene tiempo. Mande a su sargento, el de la espalda recta y la lengua suelta. ¿Qué le va a dar escrito en un papel?
>
> *– Ni har inte tid. Skicka er sergeant med den raka ryggen och den lösa tungan. Vad ska han få med sig på en lapp?*

**Teniente Rojas (Åskstenen)** · man · **torr** · `chile_e9db57`

> El Perú quiere fusiles y la promesa de que nadie deje desembarcar a los españoles más al sur. Pueden pagar en guano y en plata.
>
> *– Peru vill ha gevär och ett löfte om att ingen släpper spanjorerna i land söderut. De kan betala i guano och i silver.*

**Teniente Rojas (Åskstenen)** · man · **torr** · `chile_4e50fb`

> Hablamos de su cocinero, del tiempo en el Callao y de un caballo que vendió. Usted nunca escribió qué tenía que averiguar.
>
> *– Vi talade om hans kock, om vädret i Callao och om en häst som han har sålt. Ni skrev aldrig vad jag skulle ta reda på.*

**Teniente Rojas (Åskstenen)** · man · **torr** · `chile_695c82`

> Lo dejé hablar. Me llenó el vaso dos veces, y eso no se hace con quien cae mal.
>
> *– Jag lät honom tala. Han fyllde på mitt glas två gånger, och det gör man inte för den man tycker illa om.*

**Teniente Rojas (Åskstenen)** · man · **torr** · `chile_659ac6`

> Apreté como siempre. Preguntó si todos los paraguayos golpean la mesa, o solo los sargentos.
>
> *– Jag tog i som jag brukar. Han frågade om alla paraguayaner slår näven i bordet, eller om det bara är sergeanterna.*

**Teniente Rojas (Åskstenen)** · man · **torr** · `chile_e5f874`

> No prometí nada. Me costó, porque convidó sardinas.
>
> *– Jag lovade ingenting. Det tog emot, för han bjöd på sardiner.*

**Teniente Rojas (Åskstenen)** · man · **torr** · `chile_db75bd`

> Prometí dos mil hombres para Navidad. Pareció alegrarlo.
>
> *– Jag lovade två tusen man till jul. Det verkade göra honom glad.*

**Teniente Rojas (Åskstenen)** · man · **torr** · `chile_7b05e1`

> Preguntó qué quiere el Paraguay a cambio. Le dije que iba a transmitir la pregunta, y me volví.
>
> *– Han frågade vad Paraguay vill ha i gengäld. Jag sa att jag skulle framföra frågan, och gick hem.*

**Teniente Rojas (Åskstenen)** · man · **torr** · `chile_f58f54`

> Preguntó qué quiere el Paraguay a cambio. No estaba en el papel, así que dije la costa de Bolivia. Se quedó callado un rato.
>
> *– Han frågade vad Paraguay vill ha i gengäld. Det stod inte på lappen, så jag sa Bolivias kust. Han blev tyst en stund.*

**Evaristo Rencoret (presidentens sekreterare)** · man · **torr** · `chile_d5a266`

> Usted mandó a un hombre, no una orden. Todo eso lo inventó él solo, y lo hizo de buen humor.
>
> *– Ni skickade en man, inte en order. Allt det där hittade han på själv, och han gjorde det med gott humör.*

**Evaristo Rencoret (presidentens sekreterare)** · man · **torr** · `chile_aeb223`

> Casi todo estaba ahí. Lo que faltaba lo puso él, y ya oyó cómo.
>
> *– Det mesta stod där. Det som fattades fyllde han i själv, och ni hörde hur.*

**Evaristo Rencoret (presidentens sekreterare)** · man · **torr** · `chile_bf6fc7`

> Así se escribe. Sabía qué tenía que traer, cómo debía sonar, dónde estaba el límite y adónde ir cuando la cosa se trabara.
>
> *– Så skriver man. Han visste vad han skulle hämta, hur han skulle låta, var gränsen gick och vart han skulle ta vägen när det tog stopp.*

**Evaristo Rencoret (presidentens sekreterare)** · man · **allvarlig** · `chile_ff847b`

> Hoy usted manda a los azules en Playa Ancha. Detrás de la loma, a la izquierda, está el capitán Urrutia con un escuadrón de lanceros, y desde ahí no lo ve.
>
> *– I dag för ni de blå på Playa Ancha. Bakom åsen till vänster står kapten Urrutia med en skvadron lansiärer, och han ser er inte därifrån.*

**Evaristo Rencoret (presidentens sekreterare)** · man · **allvarlig** · `chile_fbf3c6`

> Es valiente y tiene prisa. Escriba su orden. Un jinete se la lleva.
>
> *– Han är modig och har bråttom. Skriv hans order. En ryttare tar den dit.*

**Kapten Urrutia (lansiärerna)** · man · **stolt** · `chile_19692c`

> Los cañones, como usted escribió. Llegamos por detrás, y los artilleros apenas alcanzaron a levantarse del desayuno.
>
> *– Kanonerna, som ni skrev. Vi kom bakifrån, och artilleristerna hann knappt resa sig från frukosten.*

**Kapten Urrutia (lansiärerna)** · man · **road** · `chile_4d460c`

> No escribió qué tenía que tomar. Tomé lo más cercano, y era el cocinero con su carro.
>
> *– Ni skrev inte vad jag skulle ta. Jag tog det närmaste, och det var kocken och hans vagn.*

**Kapten Urrutia (lansiärerna)** · man · **stolt** · `chile_dd829e`

> Por la izquierda del cerro, por la hondonada. Nadie nos vio hasta que estuvimos encima.
>
> *– Vänster om kullen, genom sänkan. Ingen såg oss förrän vi var framme.*

**Kapten Urrutia (lansiärerna)** · man · **road** · `chile_c108e9`

> No escribió por dónde. Pasé derecho por la cresta, donde todos podían contarnos.
>
> *– Ni skrev inte vilken väg. Jag red rakt över krönet, där alla kunde räkna oss.*

**Kapten Urrutia (lansiärerna)** · man · **stolt** · `chile_f24573`

> Esperé la señal. Fue lo más difícil que hice este año.
>
> *– Jag väntade på signalen. Det var det svåraste jag har gjort i år.*

**Kapten Urrutia (lansiärerna)** · man · **road** · `chile_b8ddc7`

> No escribió cuándo. Salí en el acto, y cuando llegué su infantería seguía atándose los zapatos.
>
> *– Ni skrev inte när. Jag red genast, och när jag var framme stod ert infanteri kvar och knöt skorna.*

**Kapten Urrutia (lansiärerna)** · man · **stolt** · `chile_329e83`

> Cuando nos volvieron un cañón nos replegamos detrás de la loma, como decía, y mandamos aviso.
>
> *– När de vände en kanon mot oss gick vi tillbaka bakom åsen, som det stod, och skickade bud.*

**Kapten Urrutia (lansiärerna)** · man · **road** · `chile_9890e0`

> Cuando nos volvieron los cañones seguimos adelante. Los árbitros señalaron hasta el último caballo.
>
> *– När de vände kanonerna mot oss fortsatte vi. Skiljedomarna pekade ut varenda häst.*

**Evaristo Rencoret (presidentens sekreterare)** · man · **torr** · `chile_540371`

> Un hombre valiente sin órdenes es una desgracia a caballo.
>
> *– En modig man utan order är en olycka med häst.*

**Evaristo Rencoret (presidentens sekreterare)** · man · **torr** · `chile_eec0be`

> Hizo lo que usted escribió. Lo demás lo hizo como lo hace un lancero.
>
> *– Han gjorde det ni skrev. Resten gjorde han som en lansiär gör.*

**Evaristo Rencoret (presidentens sekreterare)** · man · **torr** · `chile_9a47fc`

> Esa orden se podía mandar a veinte leguas. No tuvo que preguntar nada.
>
> *– Den ordern kunde ha skickats tio mil. Han behövde inte fråga om något.*

**Evaristo Rencoret (presidentens sekreterare)** · man · **allvarlig** · `chile_f98292`

> Más adelante el que lea le va a contestar, y usted podrá escribir con más libertad. Pero él sigue leyendo solo lo que está escrito.
>
> *– Längre fram kommer den som läser att svara er, och ni kommer att kunna skriva friare. Men han läser fortfarande bara det som står där.*

**Evaristo Rencoret (presidentens sekreterare)** · man · **allvarlig** · `chile_ef2cc7`

> Ya tocan. Su excelencia ya está sentado en su silla plegable.
>
> *– Nu blåser de. Hans excellens sitter redan i sin fällstol.*

## Resan till Chile: Playa Ancha

**Berättaren** · kvinna · **lugn** · `chile_288383`

> Playa Ancha, el llano en las alturas sobre el puerto. Dos fuerzas chilenas están formadas en la bruma de la mañana, una con cintas azules en el brazo y la otra con rojas.
>
> *Playa Ancha, slätten på höjderna ovanför hamnen. Två chilenska styrkor står uppställda i morgondiset, den ena med blå band om armen och den andra med röda.*

**Berättaren** · kvinna · **lugn** · `chile_c24b03`

> El presidente está sentado en una silla plegable, con una manta sobre las rodillas y una canasta al lado.
>
> *Presidenten sitter på en fällstol med en filt över knäna och en korg bredvid sig.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_14e935`

> Los españoles le han tomado las islas Chincha al Perú. La noticia llegó anoche con el vapor. Ahora el Congreso quiere que yo tenga un ejército, de preferencia antes del viernes.
>
> *– Spanjorerna har tagit Chinchaöarna från Peru. Budet kom med ångaren i natt. Nu vill kongressen att jag ska ha en armé, helst före fredag.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_63a9d9`

> Así que hacemos ejercicios. Tiros de fogueo, y árbitros con banderas blancas que señalan a los heridos. Los heridos pueden ir a sentarse a la sombra, y eso suele gustar.
>
> *– Så vi övar. Lösa skott, och skiljedomare med vita flaggor som pekar ut dem som är träffade. De träffade får gå och sätta sig i skuggan, och det brukar vara omtyckt.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_30115d`

> El coronel ha prometido que usted mandará a los azules. Los rojos están en la loma con una bandera. Tómela antes de que toque la corneta.
>
> *– Översten har lovat att ni får föra de blå. De röda står på kullen med en flagga. Ta den innan trumpeten blåser av.*

**Berättaren** · kvinna · **lugn** · `chile_ae8442`

> Bloom mira la loma, después los cañones y después a ti.
>
> *Bloom ser på kullen, sedan på kanonerna och sedan på dig.*

**Sargento Bloom (Åskstenen)** · man · **torr** · `chile_e2935f`

> Primero los cañones.
>
> *– Kanonerna först.*

**Berättaren** · kvinna · **lugn** · `chile_4a856b`

> Es lo más largo que ha dicho en todo el viaje.
>
> *Det är det längsta han har sagt på hela resan.*

## Resan till Chile: lunchen

**Berättaren** · kvinna · **lugn** · `chile_36c6e2`

> El presidente reparte pollo frío de la canasta, también a los rojos.
>
> *Presidenten delar ut kall kyckling ur korgen, också till de röda.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_8eeef8`

> Usted tomó la loma, y dejó que los cañones trabajaran primero. Mis coroneles suelen hacerlo al revés y después le echan la culpa al terreno.
>
> *– Ni tog kullen, och ni lät kanonerna arbeta först. Mina överstar brukar göra tvärtom och sedan skylla på terrängen.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_5dbdf4`

> La tomó, en el último minuto. En una guerra de verdad el último minuto suele ser un minuto tarde, pero hoy alcanza para el almuerzo.
>
> *– Ni tog den, i sista minuten. I ett riktigt krig är sista minuten oftast en minut för sent, men i dag räcker det till lunch.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_c3bc2f`

> La bandera sigue ahí. No importa. Esa loma lleva mil años ahí y se ha acostumbrado a ganar.
>
> *– Flaggan står kvar. Det gör ingenting. Den kullen har stått där i tusen år och har vant sig vid att vinna.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_19fd32`

> Coma ahora. Esta tarde sale al agua, y eso no se hace con el estómago vacío.
>
> *– Ät nu. I eftermiddag ska ni ut på vattnet, och det gör man inte på tom mage.*

## Resan till Chile: bukten

**Berättaren** · kvinna · **lugn** · `chile_bb1d05`

> Abajo en la bahía está la Esmeralda con el vapor levantado. Es el único buque de guerra de verdad que tiene Chile, y el capitán de fragata Williams la maneja como a un violín.
>
> *Nere i bukten ligger Esmeralda med ångan uppe. Hon är Chiles enda riktiga krigsfartyg, och fregattkapten Williams sköter henne som en fiol.*

**Berättaren** · kvinna · **lugn** · `chile_ab88db`

> A su lado está el vapor Maipú. En las dos cubiertas hay marineros cosiendo sacos.
>
> *Bredvid henne ligger ångaren Maipú. På båda däcken sitter sjömän och syr igen säckar.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_8e2365`

> La pólvora cuesta dinero, y el Congreso no ha aprobado nada. Así que tiramos con algodón. Un saco que acierta deja una mancha blanca, y los guardiamarinas cuentan las manchas.
>
> *– Krut kostar pengar, och kongressen har inte beviljat några. Så vi skjuter med bomull. En säck som träffar lämnar en vit fläck, och kadetterna räknar fläckarna.*

**Berättaren** · kvinna · **lugn** · `chile_34329a`

> Uno de los guardiamarinas de la Esmeralda tiene dieciséis años y ya está con la pizarra en la mano. Se llama Prat, y cuenta con cuidado.
>
> *En av kadetterna på Esmeralda är sexton år och står redan med griffeltavlan i handen. Han heter Prat, och han räknar noga.*

**Berättaren** · kvinna · **lugn** · `chile_a4e888`

> Rojas mira el agua largo rato.
>
> *Rojas ser länge på vattnet.*

**Teniente Rojas (Åskstenen)** · man · **torr** · `chile_8ee144`

> Yo me quedo en tierra a cuidar la canasta.
>
> *– Jag stannar i land och bevakar korgen.*

**Berättaren** · kvinna · **lugn** · `chile_9621a3`

> Bloom sube a bordo. Se para en medio de la cubierta, lo más lejos posible de las dos bordas, y se agarra del mástil.
>
> *Bloom följer med ombord. Han ställer sig mitt på däck, så långt från båda relingarna som det går, och håller i masten.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_272e92`

> Usted toma el Maipú. El timón gobierna, el telégrafo manda la velocidad, y los cañones están a los costados. Esto último lo olvidan todos. Un buque no dispara hacia adelante. Tiene que ponerse de costado.
>
> *– Ni tar Maipú. Rodret styr, telegrafen bestämmer farten, och kanonerna sitter på sidorna. Det sista glömmer alla. Ett fartyg skjuter inte framåt. Det måste lägga sig med sidan till.*

## Resan till Chile: avskedet

**Berättaren** · kvinna · **varm** · `chile_2262c7`

> La noche antes de partir, el presidente te lleva al muelle. La bahía está lisa, y la Esmeralda ha encendido sus faroles.
>
> *Kvällen innan ni rider tar presidenten med dig ut på kajen. Bukten ligger blank, och Esmeralda har tänt sina lanternor.*

**President José Joaquín Pérez (Chile)** · man · **varm** · `chile_831ff1`

> Usted ha hablado con un presidente, ha arreglado una máquina, ha levantado algo que debía aguantar el viento, ha atacado una loma y le ha tirado algodón a la armada de Chile. Todo en tres días.
>
> *– Ni har talat med en president, lagat en maskin, byggt något som skulle stå i vinden, anfallit en kulle och skjutit bomull på Chiles flotta. Allt på tre dagar.*

**President José Joaquín Pérez (Chile)** · man · **varm** · `chile_9b8c3b`

> He oído lo que se dice en Buenos Aires y en Río, y creo que va a necesitarlo todo. Ojalá me equivoque.
>
> *– Jag har hört vad som sägs i Buenos Aires och i Rio, och jag tror att ni kommer att behöva alltihop. Jag hoppas att jag har fel.*

**President José Joaquín Pérez (Chile)** · man · **varm** · `chile_6893d9`

> Escríbame. Un presidente al que nadie le escribe se vuelve como un faro tierra adentro.
>
> *– Skriv till mig. En president som ingen skriver till blir som en fyr mitt inne i landet.*

## Resan till Chile: vägen hem

**Berättaren** · kvinna · **allvarlig** · `chile_80fb3b`

> Vuelven por el paso con un hombre más de los que vinieron. Takeda lleva él mismo su botella.
>
> *Ni rider hem över passet med en man mer än ni kom med. Takeda bär sitt krus själv.*

**Berättaren** · kvinna · **allvarlig** · `chile_7b6fa3`

> En el equipaje va el dibujo de un tendedero, con la letra de Gómez, y una carta del presidente que empieza con las palabras «Mi buen amigo».
>
> *I packningen ligger ritningen till en torkställning, i Gómez handstil, och ett brev från presidenten som börjar med orden "Min gode vän".*

**Berättaren** · kvinna · **allvarlig** · `chile_335fbd`

> Son seis semanas hasta casa. Después pasan el invierno y la primavera, y en noviembre hay un vapor brasileño en el puerto de Asunción, bajo vigilancia.
>
> *Det tar sex veckor hem. Sedan går vintern och våren, och i november ligger en brasiliansk ångare i hamnen i Asunción, under bevakning.*

**Berättaren** · kvinna · **allvarlig** · `chile_bfca1f`

> El resto ya lo sabes.
>
> *Resten vet du.*

## Resan till Chile: hemma

**Berättaren** · kvinna · **lugn** · `chile_3a4517`

> Esto es lo que te llevas de Chile:
>
> *Det här har du med dig från Chile:*

**Berättaren** · kvinna · **lugn** · `chile_76e84d`

> Las conversaciones: empieza por la preocupación del otro, nunca mientas sobre lo que se puede comprobar, y pide poco.
>
> *Samtal: börja med den andres bekymmer, ljug aldrig om det som går att slå upp, och be om lite.*

**Berättaren** · kvinna · **lugn** · `chile_5087d1`

> La sala de máquinas: ordena antes de arrancar, y escucha lo que cambia.
>
> *Maskinrummet: städa innan du startar, och lyssna efter det som ändras.*

**Berättaren** · kvinna · **lugn** · `chile_1d24b4`

> El campamento: la ropa seca mantiene sanos a los soldados.
>
> *Lägret: torra kläder håller soldater friska.*

**Berättaren** · kvinna · **lugn** · `chile_baa4f6`

> La batalla: primero los cañones. Al que está en una altura es difícil moverlo.
>
> *Slaget: kanonerna först. Den som står på en höjd är svår att flytta på.*

**Berättaren** · kvinna · **lugn** · `chile_cd62f8`

> El combate naval: un buque dispara hacia los costados.
>
> *Sjöslaget: ett fartyg skjuter åt sidorna.*

**Berättaren** · kvinna · **lugn** · `chile_4cc837`

> El presidente en Santiago recuerda la conversación. Eso pesa cuando lleguen los enviados: Diplomacia +1.
>
> *Presidenten i Santiago minns samtalet. Det väger när sändebuden kommer: Diplomati +1.*

## Resan till Chile: rådgivarna

**Berättaren** · kvinna · **lugn** · `chile_c0ae72`

> El tren no sale hasta mañana. El presidente mira el reloj y después lo mira a usted, como un hombre al que se le acaba de ocurrir una idea.
>
> *Tåget går först i morgon. Presidenten ser på klockan och sedan på dig, som en man som just har fått en idé.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_f094f0`

> – Contestó bien mis preguntas. Pero yo dije la verdad todo el tiempo, y eso no lo hace casi nadie de los que va a encontrar.
>
> *– Ni svarade bra på mina frågor. Men jag talade sanning hela tiden, och det gör nästan ingen ni kommer att möta.*

**Berättaren** · kvinna · **lugn** · `chile_fb3878`

> Abre la puerta de una sala contigua. Tres personas están sentadas a una mesa, con una baraja.
>
> *Han öppnar dörren till ett sidorum. Tre personer sitter vid ett bord med en kortlek.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_c42423`

> – Mis consejeros. Lagos fue carterista en Valparaíso. Machuca vendió la misma mina de plata cuatro veces. La señora Recabarren llevaba los libros de la aduana por duplicado. Los contraté porque saben cómo miente la gente.
>
> *– Mina rådgivare. Lagos var ficktjuv i Valparaíso. Machuca sålde samma silvergruva fyra gånger. Señora Recabarren förde tullens böcker i två exemplar. Jag anställde dem för att de vet hur folk ljuger.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_c55e46`

> – Ayer desapareció mi tabaquera del escritorio, y hoy estaba otra vez en su lugar. Uno de ellos se la llevó, porque yo se lo pedí. Los tres van a decir dónde estuvieron. Dos dicen la verdad.
>
> *– I går försvann min snusdosa från skrivbordet, och i dag låg den där igen. En av dem tog den, för att jag bad om det. Alla tre ska säga var de var. Två talar sanning.*

## Resan till Chile: rådgivarna, varv 1

**Berättaren** · kvinna · **lugn** · `chile_2f1e5c`

> Primera vuelta. No puede preguntar nada. Escuche, y mírelos.
>
> *Första varvet. Du får inte fråga något. Lyssna, och se på dem.*

**Lagos (rådgivare, före detta ficktjuv)** · man · **slug** · `chile_97f0c2`

> – Estuve sentado en la escalinata de la catedral, leyendo el diario al sol. El guardia de ahí me vio, así que pueden preguntarle a él.
>
> *– Jag satt på trappan till katedralen och läste tidningen i solen. Vakten där såg mig, så honom kan ni fråga.*

**Berättaren** · kvinna · **lugn** · `chile_a8ac33`

> Lagos lo mira derecho a los ojos mientras habla, y sonríe un poco.
>
> *Lagos ser dig rakt i ögonen medan han talar, och han ler lite.*

**Machuca (rådgivare, sålde samma gruva fyra gånger)** · man · **nervös** · `chile_b29502`

> – Yo estuve... en el Café del Comercio. O no, primero donde el sastre. No, eso fue anteayer. En el café estuve.
>
> *– Jag var ... på Café del Comercio. Eller, först hos skräddaren. Nej, det var i förrgår. På kaféet var jag.*

**Berättaren** · kvinna · **lugn** · `chile_5c79dc`

> Machuca se seca la frente y baja la vista a la mesa.
>
> *Machuca torkar sig i pannan och ser ner i bordet.*

**Señora Recabarren (rådgivare, förde tullens böcker i två exemplar)** · man · **torr** · `chile_744f4e`

> – Estuve en el archivo de la aduana con dos escribientes. Revisamos el mes de marzo.
>
> *– Jag var i tullkammarens arkiv med två skrivare. Vi gick igenom mars månad.*

**Berättaren** · kvinna · **lugn** · `chile_fc4af9`

> Esto usted lo sabe con certeza: ayer llovió todo el día sobre Santiago.
>
> *Det här vet du säkert: det regnade över Santiago hela gårdagen.*

**Lagos (rådgivare, före detta ficktjuv)** · man · **slug** · `chile_345dc2`

> – Correcto. Y no se dejó llevar por los ojos. Todos creen que el que miente desvía la mirada, y por eso todo ladrón aprendió a mirar a la gente a los ojos y sonreír.
>
> *– Rätt. Och ni gick inte på ögonen. Alla tror att den som ljuger tittar bort, och därför har varje tjuv lärt sig att se folk i ögonen och le.*

**Lagos (rådgivare, före detta ficktjuv)** · man · **slug** · `chile_8626e3`

> – Machuca suda cuando pide un café. No significa nada. Yo caí por el sol. Llovió todo el día, y eso usted lo podía averiguar.
>
> *– Machuca svettas när han beställer kaffe. Det betyder ingenting. Jag föll på solen. Det regnade hela dagen, och det hade ni kunnat slå upp.*

**Machuca (rådgivare, sålde samma gruva fyra gånger)** · man · **nervös** · `chile_5b69af`

> – ¿Yo? Yo sudo siempre. Sudo cuando pido un café.
>
> *– Jag? Jag svettas alltid. Jag svettas när jag beställer kaffe.*

**Lagos (rådgivare, före detta ficktjuv)** · man · **slug** · `chile_7d3d9a`

> – Fui yo. Usted se guió porque él parecía culpable, y porque yo lo miré a los ojos. Eso lo aprende todo ladrón el primer año.
>
> *– Det var jag. Ni gick på att han såg skyldig ut, och på att jag såg er i ögonen. Det lär sig varje tjuv första året.*

**Lagos (rådgivare, före detta ficktjuv)** · man · **slug** · `chile_1f9c92`

> – Escuche, en cambio, lo que se puede averiguar. Dije que estuve sentado al sol. Llovió todo el día.
>
> *– Lyssna i stället efter det som går att slå upp. Jag satt i solen, sade jag. Det regnade hela dagen.*

**Señora Recabarren (rådgivare, förde tullens böcker i två exemplar)** · man · **torr** · `chile_1615f5`

> – Dos escribientes me vieron toda la tarde. Vaya y pregúnteles.
>
> *– Två skrivare såg mig hela eftermiddagen. Gå och fråga dem.*

**Lagos (rådgivare, före detta ficktjuv)** · man · **slug** · `chile_280d72`

> – Fui yo. Ella sonó fría, pero le dio algo que se puede comprobar. Yo le di un guardia, una sonrisa y sol. Llovió todo el día.
>
> *– Det var jag. Hon lät kall, men hon gav er något som går att kontrollera. Jag gav er en vakt, ett leende och solsken. Det regnade hela dagen.*

## Resan till Chile: rådgivarna, varv 2

**Berättaren** · kvinna · **lugn** · `chile_44a36f`

> Segunda vuelta, y ahora miente otro. Se trata de esta mañana, y esta vez puede hacerles una pregunta a los tres.
>
> *Andra varvet, och nu ljuger någon annan. Det gäller i morse, och den här gången får du ställa en fråga till alla tre.*

**Lagos (rådgivare, före detta ficktjuv)** · man · **slug** · `chile_12de51`

> – Desayuné y vine para acá. Paré en algún lado por el camino. En la barbería, creo. Había cola.
>
> *– Jag åt frukost och gick hit. Jag stannade någonstans på vägen. Hos barberaren, tror jag. Det var kö.*

**Machuca (rådgivare, sålde samma gruva fyra gånger)** · man · **nervös** · `chile_58b0bf`

> – Me levanté a las seis, tomé una taza de chocolate con dos galletas, bajé por la calle Ahumada por la vereda izquierda, saludé a un cura de sotana marrón y llegué acá a las ocho menos diez.
>
> *– Jag steg upp klockan sex, drack en kopp choklad med två skorpor, gick nedför Calle Ahumada på vänster sida, hälsade på en präst i brun kåpa och var här tio minuter i åtta.*

**Señora Recabarren (rådgivare, förde tullens böcker i två exemplar)** · man · **torr** · `chile_415e17`

> – Llegué tarde. Mi hermana está enferma. Por qué calle vine, no me acuerdo.
>
> *– Jag kom sent. Min syster är sjuk. Vilken väg jag gick minns jag inte.*

**Lagos (rådgivare, före detta ficktjuv)** · man · **slug** · `chile_9c9f0b`

> – ¿Desde el final? Llegué acá. Antes de eso la barbería, y había cola. Antes de eso el desayuno. Huevos, creo.
>
> *– Från slutet? Jag kom hit. Före det barberaren, och det var kö. Före det frukost. Ägg, tror jag.*

**Machuca (rådgivare, sålde samma gruva fyra gånger)** · man · **nervös** · `chile_8b7418`

> – Me levanté a las seis, tomé una taza de chocolate con... Desde el final, sí. A las ocho menos diez estaba acá. Y antes de eso... me levanté a las seis.
>
> *– Jag steg upp klockan sex, drack en kopp choklad med ... Från slutet, ja. Tio i åtta var jag här. Och före det ... steg jag upp klockan sex.*

**Señora Recabarren (rådgivare, förde tullens böcker i två exemplar)** · man · **torr** · `chile_490a9f`

> – Llegué tarde. Antes de eso estuve con mi hermana. No hubo más.
>
> *– Jag kom sent. Före det satt jag hos min syster. Mer var det inte.*

**Machuca (rådgivare, sålde samma gruva fyra gånger)** · man · **nervös** · `chile_94d319`

> – Correcto, y fue el camino de vuelta lo que me perdió. El que vivió algo tiene un recuerdo por donde caminar, para cualquier lado. Yo tenía una retahíla, y esa solo va para adelante.
>
> *– Rätt, och det var bakvägen som fällde mig. Den som har varit med om något har ett minne att gå omkring i, åt vilket håll som helst. Jag hade en ramsa, och den går bara framåt.*

**Machuca (rådgivare, sålde samma gruva fyra gånger)** · man · **nervös** · `chile_6d875a`

> – Y dos galletas. El que dice la verdad no se acuerda de las galletas. La verdad tiene agujeros. Una mentira viene ensayada.
>
> *– Och två skorpor. Den som talar sanning minns inte skorporna. Sanningen har hål i sig. En lögn är färdigövad.*

**Lagos (rådgivare, före detta ficktjuv)** · man · **slug** · `chile_deeaef`

> – Ni siquiera sé si eran huevos. Así es un recuerdo.
>
> *– Jag vet inte ens om det var ägg. Det är så ett minne ser ut.*

**Machuca (rådgivare, sålde samma gruva fyra gånger)** · man · **nervös** · `chile_d33468`

> – Fui yo. El relato de él tenía agujeros, y la verdad siempre los tiene. El mío estaba ensayado: horas, galletas y un cura de sotana marrón. Y al revés no me lo sabía.
>
> *– Det var jag. Hans berättelse hade hål, och det har sanningen alltid. Min var färdigövad: klockslag, skorpor och en präst i brun kåpa. Och baklänges kunde jag den inte.*

**Señora Recabarren (rådgivare, förde tullens böcker i två exemplar)** · man · **torr** · `chile_605b4f`

> – Yo no dije casi nada. Eso hace el que no tiene nada que esconder.
>
> *– Jag sade nästan ingenting. Det gör den som inte har något att dölja.*

**Machuca (rådgivare, sålde samma gruva fyra gånger)** · man · **nervös** · `chile_c2ad1a`

> – Fui yo. Ella recordaba poco y se hizo cargo. Yo recordaba todo, en orden, y al revés no me lo sabía.
>
> *– Det var jag. Hon mindes lite och stod för det. Jag mindes allt, i ordning, och baklänges kunde jag det inte.*

## Resan till Chile: rådgivarna, varv 3

**Berättaren** · kvinna · **lugn** · `chile_2bebcf`

> Tercera vuelta. Una sola pregunta, de frente: ¿se llevó usted la tabaquera del presidente?
>
> *Tredje varvet. En enda fråga, rakt ut: tog ni presidentens snusdosa?*

**Lagos (rådgivare, före detta ficktjuv)** · man · **slug** · `chile_f10705`

> – No. Y si lo hubiera hecho, nadie habría notado que faltaba.
>
> *– Nej. Och hade jag gjort det hade ingen märkt att den var borta.*

**Machuca (rådgivare, sålde samma gruva fyra gånger)** · man · **nervös** · `chile_90576c`

> – ¡No! No, no. Yo acá adentro no toco nada. Apenas me animo a pedir prestada una pluma.
>
> *– Nej! Nej, nej. Jag rör ingenting här inne. Jag vågar knappt låna en penna.*

**Señora Recabarren (rådgivare, förde tullens böcker i två exemplar)** · man · **torr** · `chile_c178ce`

> – Llevo seis años con los libros de esta república sin una sola observación. ¿De verdad me pregunta eso a mí?
>
> *– Jag har fört den här republikens böcker i sex år utan en anmärkning. Frågar ni verkligen mig det?*

**Berättaren** · kvinna · **lugn** · `chile_f20c3f`

> La señora Recabarren empuja la tabaquera por encima de la mesa.
>
> *Señora Recabarren skjuter snusdosan över bordet.*

**Señora Recabarren (rådgivare, förde tullens böcker i två exemplar)** · man · **torr** · `chile_e895fd`

> – Correcto. Nunca dije que no. Me ofendí, en cambio, y entonces la gente suele pedir disculpas y seguir de largo.
>
> *– Rätt. Jag sade aldrig nej. Jag blev förnärmad i stället, och då brukar folk be om ursäkt och gå vidare.*

**Señora Recabarren (rådgivare, förde tullens böcker i två exemplar)** · man · **torr** · `chile_2fc9d9`

> – El que no lo hizo dice primero que no. Ofenderse, se ofende después.
>
> *– Den som inte har gjort det säger nej först. Förnärmad blir han sedan.*

**Lagos (rådgivare, före detta ficktjuv)** · man · **slug** · `chile_0a2a79`

> – Yo fanfarroneé, pero primero dije que no.
>
> *– Jag skröt, men jag sade nej först.*

**Señora Recabarren (rådgivare, förde tullens böcker i två exemplar)** · man · **torr** · `chile_fa5e70`

> – Fui yo. ¿Oyó que nunca contesté? Me ofendí, en cambio, y entonces la gente suele pedir disculpas y seguir de largo.
>
> *– Det var jag. Hörde ni att jag aldrig svarade? Jag blev förnärmad i stället, och då brukar folk be om ursäkt och gå vidare.*

**Machuca (rådgivare, sålde samma gruva fyra gånger)** · man · **nervös** · `chile_8f3d57`

> – ¡Yo dije que no tres veces!
>
> *– Jag sade nej tre gånger!*

**Señora Recabarren (rådgivare, förde tullens böcker i två exemplar)** · man · **torr** · `chile_f17d94`

> – Fui yo. Él tenía miedo, pero contestó. Yo no contesté nada. Devolví la pregunta.
>
> *– Det var jag. Han var rädd, men han svarade. Jag svarade inte alls. Jag frågade tillbaka.*

## Resan till Chile: rådgivarna, omdömet

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_bdc022`

> – Tres de tres. A estos suele llevar una semana descubrirlos, y para entonces ya me vendieron algo.
>
> *– Tre av tre. Dem brukar det ta en vecka att genomskåda, och då har de redan sålt mig något.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_425a90`

> – Nada mal. A mí me engañaron medio año, y eso que fui enviado en tres países.
>
> *– Inte illa. Mig lurade de i ett halvår, och då har jag ändå varit sändebud i tre länder.*

**Berättaren** · kvinna · **lugn** · `chile_0f57e7`

> El presidente se ríe tanto que tiene que sentarse.
>
> *Presidenten skrattar så att han får sätta sig.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_e201a8`

> – Usted es una persona honesta, y es el único defecto que le he encontrado. Menos mal que lo explicaron después.
>
> *– Ni är en ärlig människa, och det är det enda fel jag har hittat hos er. Tur att de förklarade efteråt.*

**President José Joaquín Pérez (Chile)** · man · **allvarlig** · `chile_4ae621`

> – Tres cosas para llevarse. No se fíe de los ojos: escuche lo que se puede averiguar. La verdad tiene agujeros, y una mentira viene ensayada. Y el que no contesta que no, ya contestó.
>
> *– Tre saker att ta med sig. Lita inte på ögonen, lyssna efter det som går att slå upp. Sanningen har hål, och en lögn är färdigövad. Och den som inte svarar nej har redan svarat.*

**President José Joaquín Pérez (Chile)** · man · **allvarlig** · `chile_51e119`

> – Nada de eso es seguro. Solo es mejor que clavarle la vista a la gente. Y los que usted va a encontrar no explican nada después.
>
> *– Inget av det är säkert. Det är bara bättre än att stirra folk i ögonen. Och de ni möter förklarar ingenting efteråt.*

## Resan till Chile: källaren

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_a6b056`

> – Una cosa más, mientras haya luz. La Moneda se construyó para acuñar monedas. Debajo de nosotros están las bóvedas donde se fundía la plata, y ahí no limpia nadie desde que se fueron los españoles.
>
> *– En sak till, medan det är ljust. La Moneda byggdes för att slå mynt. Under oss ligger valven där silvret smältes, och där har ingen städat sedan spanjorerna gav sig av.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_7a3024`

> – Al fondo hay un arcón con mi mejor vino. Tráigame una botella. Una sola. Tengo los ojos del médico encima.
>
> *– Längst in står en kista med mitt bästa vin. Hämta en flaska åt mig. Bara en. Jag har läkarens ögon på mig.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_7c63a8`

> – No se trata del vino. Ustedes van a hacer cosas detrás de las líneas enemigas, en lugares que no se parecen a su pueblo. Entonces tienen que poder entrar en lo oscuro y encontrar la salida.
>
> *– Det är inte vinet det gäller. Ni ska göra saker bakom fiendens linjer, på ställen som inte liknar er hemby. Då måste ni kunna gå in någonstans i mörker och hitta ut igen.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_dfcd41`

> – Dese vuelta en cada encrucijada y mire cómo se ve desde el otro lado. Esa es la imagen que va a necesitar a la vuelta. Y fíjese en lo que hay en un solo lugar.
>
> *– Vänd er om vid varje vägskäl och se hur det ser ut från andra hållet. Det är den bilden ni behöver på hemvägen. Och lägg märke till det som bara finns på ett ställe.*

**Berättaren** · kvinna · **lugn** · `chile_a2d6f0`

> Le alcanza una linterna y un pedazo de tiza.
>
> *Han räcker dig en lykta och en bit krita.*

**Cabo Villalba (Åskstenen)** · kvinna · **förvånad** · `chile_209ce5`

> Cuento hasta mil. Después mando a Bloom a buscarlos.
>
> *Jag räknar till tusen. Sedan skickar jag ner Bloom efter er.*

**Sargento Bloom (Åskstenen)** · man · **torr** · `chile_ebbfc0`

> Yo quepo.
>
> *Jag får plats.*

**Capitana Gómez (Åskstenen)** · kvinna · **irriterad** · `chile_c993e7`

> No cabés. Medí la escalera.
>
> *Det får du inte. Jag har mätt trappan.*

**Cabo Villalba (Åskstenen)** · kvinna · **förvånad** · `chile_8bc385`

> Llegaste. Yo iba por ochocientos cuarenta.
>
> *Du hann. Jag hade kommit till åttahundrafyrtio.*

**Teniente Rojas (Åskstenen)** · man · **torr** · `chile_50df1d`

> ¿Olía a vino ahí abajo?
>
> *Luktade det vin där nere?*

**Capitana Gómez (Åskstenen)** · kvinna · **irriterad** · `chile_bb4587`

> Olía a trescientos años. Lo siento desde acá.
>
> *Det luktade trehundra år. Jag känner det härifrån.*

**Berättaren** · kvinna · **allvarlig** · `chile_4692e1`

> Una corriente de aire recorre las bóvedas. Las antorchas se apagan, una tras otra.
>
> *Ett drag går genom valven. Facklorna slocknar, en efter en.*

**Cabo Villalba (Åskstenen)** · kvinna · **ropar** · `chile_d293de`

> ¡Novecientos! ¡Acá arriba! ¡Vení hacia la voz!
>
> *Niohundra! Här uppe! Gå mot rösten!*

## Resan till Chile: källaren, efteråt

**Berättaren** · kvinna · **lugn** · `chile_bc97af`

> El presidente levanta la botella a contraluz y parece satisfecho, sobre todo con usted.
>
> *Presidenten håller flaskan mot ljuset och ser nöjd ut, mest med dig.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_26ff4b`

> – Volvió sin equivocarse una sola vez. Eso no lo hace casi nadie la primera vez.
>
> *– Ni gick rätt hela vägen hem. Det gör nästan ingen första gången.*

**Berättaren** · kvinna · **lugn** · `chile_70b18d`

> El presidente levanta la botella a contraluz y parece satisfecho.
>
> *Presidenten håller flaskan mot ljuset och ser nöjd ut.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_ef7daf`

> – Subió, y eso es lo principal. ¿Se equivocó alguna vez? Bien. Entonces ya sabe cómo se siente, y la próxima se da vuelta en la encrucijada.
>
> *– Ni kom upp, och det är huvudsaken. Gick ni fel någon gång? Bra. Då vet ni hur det känns, och nästa gång vänder ni er om vid vägskälet.*

**Berättaren** · kvinna · **lugn** · `chile_8e9b03`

> El presidente recibe la botella y hace como que no oyó gritar a Villalba.
>
> *Presidenten tar emot flaskan och låtsas inte om att Villalba fick ropa.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_86ec80`

> – Eso estaba más oscuro de lo que pensaba. Siempre es así. La próxima vez mire hacia atrás a la ida, mientras todavía hay luz.
>
> *– Det där var mörkare än ni trodde. Så är det alltid. Nästa gång ser ni er om på vägen in, medan det ännu finns ljus.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_3accc1`

> – El vino se queda donde está. Así no hace más que mejorar.
>
> *– Vinet får stå kvar. Det blir bara bättre av det.*

## Resan till Chile: sjukhuset

**Berättaren** · kvinna · **lugn** · `chile_2977c2`

> Por la noche, el médico del presidente lleva a la capitana Gómez al hospital San Juan de Dios. Usted los acompaña y se queda junto a la puerta.
>
> *På kvällen tar presidentens läkare med sig Capitana Gómez till sjukhuset San Juan de Dios. Du följer med och håller dig vid dörren.*

**Doktor Fuenzalida (presidentens läkare)** · man · **lugn** · `chile_61a87d`

> – Capitana. Me han dicho que usted saca una bala en cuatro minutos. Yo no puedo. Pero una bala se ve. Entra por un lugar y ahí se queda.
>
> *– Capitana. Jag har hört att ni tar ut en kula på fyra minuter. Det kan inte jag. Men en kula ser man. Den går in på ett ställe och stannar där.*

**Doktor Fuenzalida (presidentens läkare)** · man · **lugn** · `chile_e8b826`

> – Una enfermedad es más traicionera. No se la ve llegar, se parece a otra, y el que la trae suele ser el que mejor se siente de todos.
>
> *– En sjukdom är lömskare. Den syns inte när den kommer, den liknar en annan, och den som bär den dit mår ofta bäst av alla.*

**Capitana Gómez (Åskstenen)** · kvinna · **irriterad** · `chile_61b0c2`

> – He visto gangrena y fiebre de heridas.
>
> *– Jag har sett kallbrand och sårfeber.*

**Doktor Fuenzalida (presidentens läkare)** · man · **lugn** · `chile_81006d`

> – Sin duda. En un campamento de treinta mil hombres va a ver otra cosa. Empezamos con tres camas.
>
> *– Det har ni. I ett läger med trettiotusen man får ni se annat. Vi börjar med tre sängar.*

## Resan till Chile: sjukhuset, säng 4

**En sjuk man på San Juan de Dios** · man · **trött** · `chile_039039`

> «Se me va todo como agua, doctor. Tengo calambres en las pantorrillas que me hacen gritar. Pero calor no tengo. Tengo frío.»
>
> *”Det rinner ur mig som vatten, doktor. Jag har kramp i vaderna så att jag skriker. Men varm är jag inte. Jag fryser.”*

**Berättaren** · kvinna · **lugn** · `chile_c54011`

> Los ojos están hundidos. La piel del dorso de la mano se queda levantada cuando usted la pellizca.
>
> *Ögonen ligger djupt. Huden på handryggen står kvar när du nyper i den.*

**Doktor Fuenzalida (presidentens läkare)** · man · **lugn** · `chile_b6abb3`

> Cólera. Sin fiebre, y en un día toda el agua abandonó el cuerpo. A este le damos de beber. Después le preguntamos de dónde saca el agua.
>
> *Kolera. Ingen feber, och på ett dygn har allt vatten lämnat kroppen. Honom ger vi att dricka. Sedan frågar vi var han hämtar sitt vatten.*

**Doktor Fuenzalida (presidentens läkare)** · man · **lugn** · `chile_c41025`

> La terciana viene con calor en medio, y él no tiene nada de fiebre. Lea otra vez lo que dice el libro sobre las deposiciones.
>
> *Frossan kommer med hetta emellan, och han har ingen feber alls. Läs en gång till vad boken säger om tömningarna.*

**Doktor Fuenzalida (presidentens läkare)** · man · **lugn** · `chile_30385c`

> Mírele el pecho: ni una mancha, y nada de fiebre. Esto está en el vientre.
>
> *Se på bröstet: inga prickar, och ingen feber. Det här sitter i magen.*

## Resan till Chile: sjukhuset, säng 7

**En sjuk man på San Juan de Dios** · man · **trött** · `chile_be3006`

> «Anteayer temblaba tanto que se movía la cama. Después me dio un calor y empapé la sábana. Ayer estaba sano y quería irme a casa. Ahora empieza otra vez.»
>
> *”I förrgår skakade jag så att sängen gick. Sedan blev jag het och svettades igenom lakanet. I går var jag frisk och ville gå hem. Nu börjar det igen.”*

**Berättaren** · kvinna · **lugn** · `chile_243cdc`

> Debajo de las costillas, del lado izquierdo, está hinchado y dolorido.
>
> *Under revbenen på vänster sida är han svullen och öm.*

**Doktor Fuenzalida (presidentens läkare)** · man · **lugn** · `chile_78e294`

> Terciana. Viene y se va cada tres días, y entre los ataques creen que están sanos. A este lo ayuda la quina. Después le preguntamos dónde ha dormido.
>
> *Frossa. Den kommer och går i tredagarstakt, och mellan anfallen tror de att de är friska. Kinabark hjälper honom. Sedan frågar vi var han har sovit.*

**Doktor Fuenzalida (presidentens läkare)** · man · **lugn** · `chile_8228ce`

> No dijo una palabra del vientre. Escuche lo que le pasa cada tres días.
>
> *Han har inte sagt ett ord om magen. Lyssna på vad som händer var tredje dag.*

**Doktor Fuenzalida (presidentens läkare)** · man · **lugn** · `chile_809033`

> El tabardillo no suelta nunca. Él estaba sano ayer. ¿Cuál de las tres viene y se va?
>
> *Fläckfebern släpper aldrig taget. Han var frisk i går. Vilken av de tre kommer och går?*

## Resan till Chile: sjukhuset, säng 12

**Berättaren** · kvinna · **trött** · `chile_f6f281`

> La enfermera contesta por ella: «Hace cuatro días que no dice nada con sentido. Cree que está en un barco.»
>
> *Sköterskan svarar i hennes ställe: ”Hon har inte sagt något vettigt på fyra dagar. Hon tror att hon är på en båt.”*

**Berättaren** · kvinna · **lugn** · `chile_ff5461`

> La fiebre no ha cedido ni una hora. Sobre el pecho y la espalda tiene pequeñas manchas rojas.
>
> *Febern har inte släppt en timme. Över bröstet och ryggen sitter små röda prickar.*

**Doktor Fuenzalida (presidentens läkare)** · man · **lugn** · `chile_1788b8`

> Tabardillo. Fiebre pareja, manchas y delirio. Acá lo llaman fiebre de cárcel, y eso dice algo de dónde se encuentra a gusto. Después preguntamos con qué se ha tapado para dormir.
>
> *Fläckfeber. Jämn feber, prickar och yrsel. Här kallas den häktesfeber, och det säger något om var den trivs. Sedan frågar vi vad hon har sovit under.*

**Doktor Fuenzalida (presidentens läkare)** · man · **lugn** · `chile_3a0bd6`

> El cólera no da fiebre. Ella arde, y tiene manchas en el pecho.
>
> *Koleran ger ingen feber. Hon brinner, och hon har prickar över bröstet.*

**Doktor Fuenzalida (presidentens läkare)** · man · **lugn** · `chile_676524`

> La terciana les deja un día sano en medio. Ella no ha tenido una hora sana en cuatro días.
>
> *Frossan ger dem en frisk dag emellan. Hon har inte haft en frisk timme på fyra dagar.*

## Resan till Chile: sjukhuset, smittvägarna

**Doktor Fuenzalida (presidentens läkare)** · man · **lugn** · `chile_676f9a`

> Nueve de doce tienen deposiciones como agua. Los tres sanos son los aprendices. Viven en su casa y solo toman el té que les hierve la mujer del maestro. Los doce duermen en seco y tienen frazadas propias.
>
> *Nio av tolv har vattentunna tömningar. De tre friska är lärlingarna. De bor hemma och dricker bara det te som mästarens hustru kokar åt dem. Alla tolv sover torrt och har egna filtar.*

**Doktor Fuenzalida (presidentens läkare)** · man · **lugn** · `chile_5b2d95`

> El pozo. Los sanos toman té hervido, y los enfermos toman del pozo del patio. Fíjese que fueron los sanos los que mostraron el camino.
>
> *Brunnen. De friska dricker kokt te, och de sjuka dricker ur brunnen på gården. Lägg märke till att det var de friska som visade vägen.*

**Doktor Fuenzalida (presidentens läkare)** · man · **lugn** · `chile_3206b7`

> Ya duermen en seco, los doce. Mire qué hacen los tres sanos que los nueve enfermos no hacen.
>
> *De sover redan torrt, alla tolv. Se efter vad de tre friska gör som de nio sjuka inte gör.*

**Doktor Fuenzalida (presidentens läkare)** · man · **lugn** · `chile_3e9e96`

> Tienen frazadas propias, y los tres sanos tienen las mismas. ¿Qué es lo que toman los aprendices?
>
> *De har egna filtar, och de tre friska har likadana. Vad är det lärlingarna dricker?*

**Doktor Fuenzalida (presidentens läkare)** · man · **lugn** · `chile_7fccd1`

> Seis enfermos en la misma celda, todos con manchas y fiebre pareja. Comparten tres frazadas que nunca se lavaron. El agua sale del mismo barril que la de los guardias, y los guardias están sanos.
>
> *Sex sjuka i samma cell, alla med prickar och jämn feber. De delar på tre filtar som aldrig har tvättats. Vattnet kommer ur samma tunna som vakternas, och vakterna är friska.*

**Doktor Fuenzalida (presidentens läkare)** · man · **lugn** · `chile_e6fc8e`

> Hervir las frazadas, y la ropa también. El agua la comparten con los guardias, así que no es el agua. Las frazadas solo las comparten entre ellos.
>
> *Koka filtarna, och kläderna med. Vattnet delar de med vakterna, så det är inte vattnet. Filtarna delar de bara med varandra.*

**Doktor Fuenzalida (presidentens läkare)** · man · **lugn** · `chile_efb6ad`

> Los guardias toman del mismo barril y están sanos. Entonces no es el agua. ¿Qué tienen los presos que los guardias no tienen?
>
> *Vakterna dricker ur samma tunna och är friska. Då är det inte vattnet. Vad har fångarna som vakterna inte har?*

**Doktor Fuenzalida (presidentens läkare)** · man · **lugn** · `chile_619bc0`

> La celda está seca. Lo único que comparten los seis, y nadie más, son las tres frazadas.
>
> *Cellen är torr. Det enda de sex delar, och ingen annan, är de tre filtarna.*

**Doktor Fuenzalida (presidentens läkare)** · man · **lugn** · `chile_05380d`

> Una hacienda azucarera. Cuatro peones tienen terciana cada tres días. Duermen abajo, junto al estanque de riego, donde de noche se asienta la niebla. Los que duermen arriba, en la casa de la loma, están sanos. Todos comen lo mismo y toman la misma agua.
>
> *En sockerplantage. Fyra arbetare har frossa var tredje dag. De sover nere vid bevattningsdammen, där dimman står om natten. De som sover uppe i huset på kullen är friska. Alla äter samma mat och dricker samma vatten.*

**Doktor Fuenzalida (presidentens läkare)** · man · **lugn** · `chile_65b4d9`

> Mudarlos a la loma. La misma comida y la misma agua, pero solo se enferman los que duermen junto al estanque. Por qué la niebla hace eso, nadie lo sabe. Basta con saber que lo hace.
>
> *Flytta dem upp på kullen. Samma mat och samma vatten, men bara de som sover vid dammen blir sjuka. Varför dimman gör det vet ingen. Det räcker att veta att den gör det.*

**Doktor Fuenzalida (presidentens läkare)** · man · **lugn** · `chile_d28cf0`

> Los de la loma toman la misma agua y están sanos. ¿Qué es lo que los distingue de noche?
>
> *De på kullen dricker samma vatten och är friska. Vad är det som skiljer dem åt om natten?*

**Doktor Fuenzalida (presidentens läkare)** · man · **lugn** · `chile_25ec1f`

> No se dice nada de frazadas, y la terciana nunca pasó de una cama a otra. ¿Dónde duermen los enfermos?
>
> *Ingenting sägs om filtar, och frossa har aldrig gått från säng till säng. Var sover de sjuka?*

## Resan till Chile: sjukhuset, till sist

**Doktor Fuenzalida (presidentens läkare)** · man · **allvarlig** · `chile_24e94c`

> Una cosa más, y esa no está en el libro. En la curtiembre había una que nunca se enfermó: la cocinera. Era ella la que les llevaba el agua a los nueve.
>
> *En sak till, och den står inte i boken. I garveriet fanns en som aldrig blev sjuk: kokerskan. Det var hon som bar vattnet till de nio.*

**Doktor Fuenzalida (presidentens läkare)** · man · **allvarlig** · `chile_56d82e`

> No puedo probar nada. Pero lo he visto demasiadas veces. El que lleva el contagio de una casa a otra no siempre es uno de los que están en cama.
>
> *Jag kan inte bevisa något. Men jag har sett det för ofta. Den som bär smittan mellan husen är inte alltid en av dem som ligger.*

**Doktor Fuenzalida (presidentens läkare)** · man · **lugn** · `chile_f1d164`

> – Acá yo estuve al lado y dije lo que estaba mal. En su campamento no hay nadie al lado, y ahí tiene doce compañías en lugar de tres camas.
>
> *– Här stod jag bredvid och sade vad som var fel. I ert läger står ingen bredvid, och där har ni tolv kompanier i stället för tre sängar.*

**Capitana Gómez (Åskstenen)** · kvinna · **irriterad** · `chile_8fdcbc`

> – Entonces llevo un cuaderno.
>
> *– Då för jag bok.*

**Doktor Fuenzalida (presidentens läkare)** · man · **lugn** · `chile_810e76`

> – Hágalo. Anote lo que los enfermos tienen en común. Y anote lo que los sanos hacen distinto.
>
> *– Gör det. Skriv upp vad de sjuka har gemensamt. Och skriv upp vad de friska gör annorlunda.*

## Resan till Chile: presidentens vakt

**Berättaren** · kvinna · **lugn** · `chile_1fecba`

> El ejercicio terminó. El guardaespaldas del presidente ha estado firme toda la mañana, viendo cómo se divertían los demás.
>
> *Övningen är över. Presidentens livvakt har stått i givakt hela förmiddagen och sett andra ha roligt.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_f9d537`

> – El sargento Mardones no pierde una lucha desde los quince años. Me ha pedido un favor, y yo soy demasiado cortés para decir que no en nombre de ustedes.
>
> *– Sargento Mardones har inte förlorat en brottningsmatch sedan han var femton. Han har bett mig om en tjänst, och jag är för artig för att säga nej å era vägnar.*

**Berättaren** · kvinna · **lugn** · `chile_a606df`

> Mardones se quita la casaca, la dobla y la deja en el pasto. Mira a Bloom como un carpintero mira un árbol.
>
> *Mardones tar av sig vapenrocken, viker den och lägger den i gräset. Han ser på Bloom som en snickare ser på ett träd.*

**Capitana Gómez (Åskstenen)** · kvinna · **irriterad** · `chile_ea7d75`

> – Sin cuchillos, sin mordiscos, y nadie a quien haya que coser. Ya guardé las agujas.
>
> *– Inga knivar, inga bett, och ingen som behöver sys. Jag har packat ner nålarna.*

**Berättaren** · kvinna · **lugn** · `chile_6cfbcb`

> Takeda deja el cántaro en el suelo. Eso nadie se lo había visto hacer.
>
> *Takeda ställer ifrån sig kruset. Det har ingen sett honom göra förut.*

**Sensei Takeda (Åskstenen)** · man · **lugn** · `chile_e93d36`

> – Los pies. Primero.
>
> *– Fötterna. Först.*

## Resan till Chile: presidentens vakt, efter matchen

**Berättaren** · kvinna · **lugn** · `chile_a90ced`

> Mardones está sentado en el pasto, agarrándose la mandíbula. Se lo ve más contento que en todo el día.
>
> *Mardones sitter i gräset och håller sig om käken. Han ser gladare ut än han har gjort på hela dagen.*

**Berättaren** · kvinna · **lugn** · `chile_a5c1bb`

> Takeda asiente, una vez.
>
> *Takeda nickar, en gång.*

**Berättaren** · kvinna · **lugn** · `chile_d76f46`

> Bloom está sentado en el pasto, tanteándose la nariz para ver si sigue en su lugar. Mardones ya le tendió la mano dos veces.
>
> *Bloom sitter i gräset och känner efter om näsan sitter kvar. Mardones har räckt honom handen två gånger.*

**Berättaren** · kvinna · **lugn** · `chile_20e721`

> Takeda no dice nada. No es el mismo silencio que ayer.
>
> *Takeda säger ingenting. Det är inte samma tystnad som i går.*

**Berättaren** · kvinna · **lugn** · `chile_5a99c9`

> Bloom niega con la cabeza, y Mardones hace una reverencia y vuelve a ponerse la casaca. Será otro día.
>
> *Bloom skakar på huvudet, och Mardones bugar och tar på sig rocken igen. Det blir en annan dag.*

## Resan till Chile: lunchen

**Berättaren** · kvinna · **lugn** · `chile_27b7fa`

> Mardones come con la mano izquierda y levanta el vaso hacia Bloom cada vez que bebe.
>
> *Mardones äter med vänster hand och höjer glaset mot Bloom varje gång han dricker.*

**Berättaren** · kvinna · **lugn** · `chile_f55a46`

> Bloom come con un trapo mojado contra la nariz. Mardones le ha puesto en el plato el mejor pedazo de carne.
>
> *Bloom äter med en våt trasa mot näsan. Mardones har lagt den bästa köttbiten på hans tallrik.*

## Resan till Chile: inbjudan: rådgivarna som var tjuvar

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_6f1655`

> – En la sala de al lado hay tres que pueden enseñarle la diferencia. ¿Tiene media hora?
>
> *– I rummet bredvid sitter tre som kan lära er skillnaden. Har ni en halvtimme?*

## Resan till Chile: minnet: rådgivarna som var tjuvar

**Berättaren** · kvinna · **varm** · `chile_340479`

> Santiago, abril de 1864. Usted recuerda la sala contigua a la del presidente, y a los tres que estaban sentados ahí con una baraja.
>
> *Santiago, april 1864. Du minns rummet bredvid presidentens, och de tre som satt där med en kortlek.*

## Resan till Chile: minnet: källaren under la moneda

**Berättaren** · kvinna · **varm** · `chile_4fb2de`

> Santiago, abril de 1864. Usted recuerda la escalera que baja por debajo de La Moneda, y al presidente, que quería una botella de su mejor vino.
>
> *Santiago, april 1864. Du minns trappan ner under La Moneda, och presidenten som ville ha en flaska av sitt bästa vin.*

## Resan till Chile: inbjudan: tre sängar

**Berättaren** · kvinna · **lugn** · `chile_761f0a`

> Esa misma noche hay un hombre flaco en la puerta, con el sombrero en la mano. No lo mira a usted. Mira a la capitana Gómez.
>
> *Samma kväll står en mager man i dörren med hatten i handen. Han ser inte på dig. Han ser på Capitana Gómez.*

**Doktor Fuenzalida (presidentens läkare)** · man · **lugn** · `chile_4ee14d`

> – Fuenzalida, médico del presidente. Tengo tres camas en San Juan de Dios que quiero mostrarle, capitana. Es una hora, y lo que va a ver ahí no se puede cortar con bisturí.
>
> *– Fuenzalida, presidentens läkare. Jag har tre sängar på San Juan de Dios som jag vill visa er, capitana. Det tar en timme, och det ni får se där går inte att skära bort.*

## Resan till Chile: minnet: tre sängar

**Berättaren** · kvinna · **varm** · `chile_cdeda8`

> Santiago, abril de 1864. Usted recuerda la noche en que el médico del presidente quiso mostrarle tres camas a la capitana Gómez.
>
> *Santiago, april 1864. Du minns kvällen då presidentens läkare ville visa Capitana Gómez tre sängar.*

## Resan till Chile: efter ett nej: ångslupen copihue

**Berättaren** · kvinna · **lugn** · `chile_f087c0`

> Tomás baja solo, con el libro bajo el brazo. Se oyen golpes un buen rato. Al final sale un soplido de la chimenea, y el presidente aplaude desde el muelle, tranquilo, como en el teatro.
>
> *Tomás går ner själv, med boken under armen. Det skramlar länge. Till slut pyser det ur skorstenen, och presidenten applåderar från kajen, lugnt, som på teatern.*

## Resan till Chile: minnet: ångslupen copihue

**Berättaren** · kvinna · **varm** · `chile_2e12a4`

> Valparaíso, abril de 1864. Usted recuerda la lancha a vapor Copihue, y al ahijado que había leído un libro sobre máquinas de vapor. Uno.
>
> *Valparaíso, april 1864. Du minns ångslupen Copihue, och gudsonen som hade läst en bok om ångmaskiner. En.*

## Resan till Chile: efter ett nej: torkställningen

**Berättaren** · kvinna · **lugn** · `chile_3e0b9e`

> Gómez arma el tendedero ella sola. Le lleva lo mismo que al presidente encender un cigarro, y después la casaca cuelga al viento, goteando.
>
> *Gómez bygger ställningen själv. Det tar henne lika lång tid som det tar presidenten att tända en cigarr, och sedan hänger rocken i vinden och droppar.*

**Capitana Gómez (Åskstenen)** · kvinna · **irriterad** · `chile_c0b28b`

> – Fijate cómo queda parado. La próxima lo armás vos.
>
> *– Se efter hur den står. Nästa gång är det du som bygger.*

## Resan till Chile: minnet: torkställningen

**Berättaren** · kvinna · **varm** · `chile_ebc485`

> Valparaíso, abril de 1864. Usted recuerda la playa, la madera que trae el mar y una casaca empapada que tenía que estar seca antes de la noche.
>
> *Valparaíso, april 1864. Du minns stranden, drivveden och en genomblöt rock som skulle bli torr före kvällen.*

## Resan till Chile: minnet: rådgivaren

**Berättaren** · kvinna · **varm** · `chile_5c6b4c`

> Valparaíso, abril de 1864. Usted recuerda la mañana después de la taberna, y lo que el secretario del presidente tenía para decir sobre las órdenes.
>
> *Valparaíso, april 1864. Du minns morgonen efter krogen, och vad presidentens sekreterare hade att säga om order.*

## Resan till Chile: efter ett nej: fältövningen

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_fad21d`

> – El coronel mandó a los azules él mismo. Al final tomó la loma, de frente, al tercer intento. No digo nada. Está casado con mi prima.
>
> *– Översten förde de blå själv. Han tog kullen till slut, framifrån, på tredje försöket. Jag säger ingenting. Han är gift med min kusin.*

## Resan till Chile: minnet: fältövningen

**Berättaren** · kvinna · **varm** · `chile_2b9295`

> Valparaíso, abril de 1864. Usted recuerda el llano de Playa Ancha: los azules, los rojos y una loma con una bandera encima.
>
> *Valparaíso, april 1864. Du minns slätten på Playa Ancha: de blå, de röda och en kulle med en flagga på.*

## Resan till Chile: minnet: bloom mot mardones

**Berättaren** · kvinna · **varm** · `chile_c7b938`

> Valparaíso, abril de 1864. Usted recuerda el pasto de Playa Ancha y al guardaespaldas del presidente, que no perdía una lucha desde los quince años.
>
> *Valparaíso, april 1864. Du minns gräset på Playa Ancha och presidentens livvakt, som inte hade förlorat en match sedan han var femton.*

## Resan till Chile: minnet: bomullssäckarna

**Berättaren** · kvinna · **varm** · `chile_bf5a23`

> Valparaíso, abril de 1864. Usted recuerda la bahía, el vapor Maipú y los sacos de algodón cuyas manchas contaban los cadetes.
>
> *Valparaíso, april 1864. Du minns bukten, ångaren Maipú och bomullssäckarna som kadetterna räknade fläckarna efter.*

## Resan till Chile: avskedet

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_a3dd4a`

> – Usted habló con un presidente y le dijo que no a todo lo demás que él propuso. También es una manera de viajar, y se llega antes.
>
> *– Ni har talat med en president och tackat nej till allt annat han föreslog. Det är också ett sätt att resa, och det går fortare.*

**President José Joaquín Pérez (Chile)** · man · **varm** · `chile_25a8fc`

> – Lo que no alcanzó a hacer acá lo va a recordar cuando de veras haga falta. Así suele pasar con los buenos consejos.
>
> *– Det ni inte hann med här kommer ni att tänka på när det väl gäller. Så brukar det vara med goda råd.*

**President José Joaquín Pérez (Chile)** · man · **road** · `chile_4a900b`

> – Usted habló con un presidente, descubrió a un carterista, encontró la salida de mi sótano, estuvo junto a tres camas de enfermos, arregló una máquina, armó algo que tenía que aguantar el viento, escribió una orden, atacó una loma, vio a su sargento luchar con mi guardaespaldas y le tiró algodón a la escuadra de Chile. Todo en tres días.
>
> *– Ni har talat med en president, genomskådat en ficktjuv, hittat ut ur min källare, stått vid tre sjuksängar, lagat en maskin, byggt något som skulle stå i vinden, skrivit en order, anfallit en kulle, sett er sergeant brottas med min livvakt och skjutit bomull på Chiles flotta. Allt på tre dagar.*

## Resan till Chile: hemma

**Berättaren** · kvinna · **lugn** · `chile_56423d`

> La mentira: escuche lo que se puede averiguar. El que nunca contesta que no, ya contestó.
>
> *Lögnen: lyssna efter det som går att slå upp. Den som aldrig svarar nej har redan svarat.*

**Berättaren** · kvinna · **lugn** · `chile_c1e836`

> La oscuridad: dese vuelta en cada encrucijada, y fíjese en lo que hay en un solo lugar.
>
> *Mörkret: vänd dig om vid varje vägskäl, och lägg märke till det som bara finns på ett ställe.*

**Berättaren** · kvinna · **lugn** · `chile_44f03e`

> Las enfermedades: mire qué hacen distinto los sanos.
>
> *Sjukdomarna: se efter vad de friska gör annorlunda.*

**Berättaren** · kvinna · **lugn** · `chile_e5f534`

> La orden: qué hay que lograr, dónde y cuándo, qué no se debe hacer, y qué vale si todo sale mal.
>
> *Ordern: vad som ska uppnås, var och när, vad som inte får göras, och vad som gäller om det går på tok.*

**Berättaren** · kvinna · **lugn** · `chile_80870d`

> El cuerpo a cuerpo: mantenga la distancia, bloquee, y pegue cuando el otro acaba de pegar.
>
> *Närstriden: håll avståndet, blockera, och slå när den andre just har slagit.*

**Berättaren** · kvinna · **lugn** · `chile_ffad06`

> Lo que usted rechazó vuelve como un recuerdo de Chile, cuando haga falta en la guerra.
>
> *Det du tackade nej till kommer tillbaka som ett minne från Chile, när det behövs i kriget.*

## Kanoterna: ombord

**Korpral Silvestre Núñez (kanoterna)** · man · **viskar** · `bord_silvestre_vakt`

> No me va a oír.
>
> *Han hör mig inte.*

**Korpral Silvestre Núñez (kanoterna)** · man · **viskar** · `bord_silvestre_lucka`

> Yo acuño.
>
> *Jag kilar.*

**Korpral Silvestre Núñez (kanoterna)** · man · **viskar** · `bord_silvestre_ankare`

> Al cabrestante.
>
> *Till spelet.*

**Korpral Silvestre Núñez (kanoterna)** · man · **viskar** · `bord_silvestre_roder`

> Yo tomo el timón.
>
> *Jag tar ratten.*

**Korpral Silvestre Núñez (kanoterna)** · man · **viskar** · `bord_silvestre_folj`

> Detrás de usted.
>
> *Bakom dig.*

**Korpral Silvestre Núñez (kanoterna)** · man · **viskar** · `bord_silvestre_vanta`

> Me quedo echado.
>
> *Jag ligger kvar.*

**Ramón Ayala, timmerman (kanoterna)** · man · **viskar** · `bord_ramon_vakt`

> Si hay que hacerlo.
>
> *Om det måste göras.*

**Ramón Ayala, timmerman (kanoterna)** · man · **viskar** · `bord_ramon_lucka`

> Las escotillas son mías.
>
> *Luckorna är mina.*

**Ramón Ayala, timmerman (kanoterna)** · man · **viskar** · `bord_ramon_ankare`

> Ayudo en las barras.
>
> *Jag hjälper till vid spakarna.*

**Ramón Ayala, timmerman (kanoterna)** · man · **viskar** · `bord_ramon_roder`

> Yo sostengo el timón.
>
> *Jag håller ratten.*

**Ramón Ayala, timmerman (kanoterna)** · man · **viskar** · `bord_ramon_folj`

> Voy con usted.
>
> *Jag är med.*

**Ramón Ayala, timmerman (kanoterna)** · man · **viskar** · `bord_ramon_vanta`

> Espero.
>
> *Jag väntar.*

**Ka’i (kanoterna)** · man · **viskar** · `bord_kai_vakt`

> Ni me va a ver.
>
> *Han ser mig aldrig.*

**Ka’i (kanoterna)** · man · **viskar** · `bord_kai_lucka`

> Voy corriendo.
>
> *Jag springer.*

**Ka’i (kanoterna)** · man · **viskar** · `bord_kai_ankare`

> Ya estoy allá.
>
> *Jag är redan där.*

**Ka’i (kanoterna)** · man · **viskar** · `bord_kai_roder`

> A popa, en dos respiros.
>
> *Aktern, på två andetag.*

**Ka’i (kanoterna)** · man · **viskar** · `bord_kai_folj`

> Como una sombra.
>
> *Som en skugga.*

**Ka’i (kanoterna)** · man · **viskar** · `bord_kai_vanta`

> Quieto como una isla.
>
> *Stilla som en ö.*

**Vicente Benítez, Toro (kanoterna)** · man · **viskar** · `bord_toro_vakt`

> A ese lo levanto por la borda.
>
> *Honom lyfter jag över relingen.*

**Vicente Benítez, Toro (kanoterna)** · man · **viskar** · `bord_toro_lucka`

> Me le siento encima.
>
> *Jag sätter mig på den.*

**Vicente Benítez, Toro (kanoterna)** · man · **viskar** · `bord_toro_ankare`

> Denme las barras.
>
> *Ge mig spakarna.*

**Vicente Benítez, Toro (kanoterna)** · man · **viskar** · `bord_toro_roder`

> El timón. Nunca agarré uno.
>
> *Ratten. Den har jag aldrig hållit i.*

**Vicente Benítez, Toro (kanoterna)** · man · **viskar** · `bord_toro_folj`

> Vaya adelante, usted.
>
> *Gå före, du.*

**Vicente Benítez, Toro (kanoterna)** · man · **viskar** · `bord_toro_vanta`

> Puedo esperar. No mucho.
>
> *Jag kan vänta. Inte länge.*

**José Cardozo, Práctico (kanoterna)** · man · **viskar** · `bord_practico_vakt`

> Soy práctico, no matarife. Pero sí.
>
> *Jag är lots, inte slaktare. Men ja.*

**José Cardozo, Práctico (kanoterna)** · man · **viskar** · `bord_practico_lucka`

> Yo la sostengo.
>
> *Jag håller den.*

**José Cardozo, Práctico (kanoterna)** · man · **viskar** · `bord_practico_ankare`

> Sé dónde está el linguete.
>
> *Jag vet hur spärren sitter.*

**José Cardozo, Práctico (kanoterna)** · man · **viskar** · `bord_practico_roder`

> El timón es mío.
>
> *Rodret är mitt.*

**José Cardozo, Práctico (kanoterna)** · man · **viskar** · `bord_practico_folj`

> Voy detrás suyo.
>
> *Efter dig.*

**José Cardozo, Práctico (kanoterna)** · man · **viskar** · `bord_practico_vanta`

> Aguardo.
>
> *Jag avvaktar.*

**José Cardozo, Práctico (kanoterna)** · man · **lugn** · `bord_practico_svara`

> Tudo bem! Foi só o gato.
>
> *Tudo bem! Foi só o gato. (Allt väl. Det var bara katten.)*

**Berättaren** · kvinna · **lugn** · `bord_b1`

> Están echados en el castillo de proa, a oscuras. Nadie oyó nada.
>
> *Ni ligger på backen i mörkret. Ingen har hört något.*

**Berättaren** · kvinna · **lugn** · `bord_b2`

> La cubierta está vacía. Bajo las escotillas duerme la tripulación.
>
> *Däcket är tomt. Under luckorna sover besättningen.*

**Berättaren** · kvinna · **angelägen** · `bord_b3`

> El buque despierta. Golpean bajo las escotillas.
>
> *Skeppet vaknar. Det bultar under luckorna.*

**Berättaren** · kvinna · **lugn** · `bord_b4`

> La escotilla de proa quedó acuñada.
>
> *Luckan i fören är kilad.*

**Berättaren** · kvinna · **angelägen** · `bord_b5`

> Las cuñas de proa ceden. Alguien tiene que ir.
>
> *Kilarna i fören släpper. Någon måste dit.*

**Berättaren** · kvinna · **ropar** · `bord_b6`

> ¡Revienta la escotilla de proa! La tripulación sube a cubierta.
>
> *Luckan i fören slås upp! Besättningen kommer upp på däck.*

**Berättaren** · kvinna · **lugn** · `bord_b7`

> La escotilla del medio quedó acuñada.
>
> *Luckan i mitten är kilad.*

**Berättaren** · kvinna · **angelägen** · `bord_b8`

> Las cuñas del medio ceden. Alguien tiene que ir.
>
> *Kilarna i mitten släpper. Någon måste dit.*

**Berättaren** · kvinna · **ropar** · `bord_b9`

> ¡Revienta la escotilla del medio! La tripulación sube a cubierta.
>
> *Luckan i mitten slås upp! Besättningen kommer upp på däck.*

**Berättaren** · kvinna · **lugn** · `bord_b10`

> La escotilla de popa quedó acuñada.
>
> *Luckan i aktern är kilad.*

**Berättaren** · kvinna · **angelägen** · `bord_b11`

> Las cuñas de popa ceden. Alguien tiene que ir.
>
> *Kilarna i aktern släpper. Någon måste dit.*

**Berättaren** · kvinna · **ropar** · `bord_b12`

> ¡Revienta la escotilla de popa! La tripulación sube a cubierta.
>
> *Luckan i aktern slås upp! Besättningen kommer upp på däck.*

**Berättaren** · kvinna · **allvarlig** · `bord_b13`

> El cabrestante gira. La cadena suena en el escobén.
>
> *Ankarspelet går. Kättingen skramlar genom klyset.*

**Berättaren** · kvinna · **angelägen** · `bord_b14`

> No hay nadie en el cabrestante. Manda a alguien.
>
> *Ingen står vid ankarspelet. Skicka dit någon.*

**Berättaren** · kvinna · **angelägen** · `bord_b15`

> ¡Ahora! ¡Leven anclas!
>
> *Nu. Lätta ankar!*

**Berättaren** · kvinna · **ropar** · `bord_b16`

> ¡Un tiro! Se oye en todo el río.
>
> *Ett skott! Det hörs över hela floden.*

**Berättaren** · kvinna · **lugn** · `bord_b17`

> Abajo se hace silencio un rato.
>
> *Det blir tyst där nere en stund.*

**Berättaren** · kvinna · **allvarlig** · `bord_b18`

> Te ve un centinela.
>
> *En vakt har fått syn på dig.*

**Berättaren** · kvinna · **allvarlig** · `bord_b19`

> Estás herido.
>
> *Du är sårad.*

**Berättaren** · kvinna · **sorgsen och långsam** · `bord_b20`

> Caes.
>
> *Du faller.*

## Kanoterna: bågen

**Berättaren** · kvinna · **lugn** · `bord_b21`

> La flecha pega en el hierro.
>
> *Pilen slår i järnet.*

**Berättaren** · kvinna · **lugn** · `bord_b22`

> La flecha se pierde en la noche.
>
> *Pilen försvinner i natten.*

**Berättaren** · kvinna · **lugn** · `bord_b23`

> El brazo no da más. Baja el arco.
>
> *Armen orkar inte längre. Bågen sänks.*

## Kanoterna: ombord

**Berättaren** · kvinna · **lugn** · `bord_n_silvestre_tyst`

> Silvestre derriba a un centinela. No se oye nada.
>
> *Silvestre fäller en vakt. Inget hörs.*

**Berättaren** · kvinna · **allvarlig** · `bord_n_silvestre_vakt`

> Silvestre tumba a su centinela.
>
> *Silvestre får ner sin vakt.*

**Berättaren** · kvinna · **angelägen** · `bord_n_silvestre_rop`

> El centinela alcanza a gritar antes de que Silvestre lo calle.
>
> *Vakten hinner ropa innan Silvestre får tyst på honom.*

**Berättaren** · kvinna · **allvarlig** · `bord_n_silvestre_sedd`

> Un centinela vio a Silvestre.
>
> *En vakt har fått syn på Silvestre.*

**Berättaren** · kvinna · **allvarlig** · `bord_n_silvestre_sarad`

> Silvestre está herido.
>
> *Silvestre är sårad.*

**Berättaren** · kvinna · **sorgsen och långsam** · `bord_n_silvestre_faller`

> Silvestre cae.
>
> *Silvestre faller.*

**Berättaren** · kvinna · **lugn** · `bord_n_ramon_tyst`

> Ramón derriba a un centinela. No se oye nada.
>
> *Ramón fäller en vakt. Inget hörs.*

**Berättaren** · kvinna · **allvarlig** · `bord_n_ramon_vakt`

> Ramón tumba a su centinela.
>
> *Ramón får ner sin vakt.*

**Berättaren** · kvinna · **angelägen** · `bord_n_ramon_rop`

> El centinela alcanza a gritar antes de que Ramón lo calle.
>
> *Vakten hinner ropa innan Ramón får tyst på honom.*

**Berättaren** · kvinna · **allvarlig** · `bord_n_ramon_sedd`

> Un centinela vio a Ramón.
>
> *En vakt har fått syn på Ramón.*

**Berättaren** · kvinna · **allvarlig** · `bord_n_ramon_sarad`

> Ramón está herido.
>
> *Ramón är sårad.*

**Berättaren** · kvinna · **sorgsen och långsam** · `bord_n_ramon_faller`

> Ramón cae.
>
> *Ramón faller.*

**Berättaren** · kvinna · **lugn** · `bord_n_kai_tyst`

> Ka’i derriba a un centinela. No se oye nada.
>
> *Ka’i fäller en vakt. Inget hörs.*

**Berättaren** · kvinna · **allvarlig** · `bord_n_kai_vakt`

> Ka’i tumba a su centinela.
>
> *Ka’i får ner sin vakt.*

**Berättaren** · kvinna · **angelägen** · `bord_n_kai_rop`

> El centinela alcanza a gritar antes de que Ka’i lo calle.
>
> *Vakten hinner ropa innan Ka’i får tyst på honom.*

**Berättaren** · kvinna · **allvarlig** · `bord_n_kai_sedd`

> Un centinela vio a Ka’i.
>
> *En vakt har fått syn på Ka’i.*

**Berättaren** · kvinna · **allvarlig** · `bord_n_kai_sarad`

> Ka’i está herido.
>
> *Ka’i är sårad.*

**Berättaren** · kvinna · **sorgsen och långsam** · `bord_n_kai_faller`

> Ka’i cae.
>
> *Ka’i faller.*

**Berättaren** · kvinna · **lugn** · `bord_n_toro_tyst`

> Toro derriba a un centinela. No se oye nada.
>
> *Toro fäller en vakt. Inget hörs.*

**Berättaren** · kvinna · **allvarlig** · `bord_n_toro_vakt`

> Toro tumba a su centinela.
>
> *Toro får ner sin vakt.*

**Berättaren** · kvinna · **angelägen** · `bord_n_toro_rop`

> El centinela alcanza a gritar antes de que Toro lo calle.
>
> *Vakten hinner ropa innan Toro får tyst på honom.*

**Berättaren** · kvinna · **allvarlig** · `bord_n_toro_sedd`

> Un centinela vio a Toro.
>
> *En vakt har fått syn på Toro.*

**Berättaren** · kvinna · **allvarlig** · `bord_n_toro_sarad`

> Toro está herido.
>
> *Toro är sårad.*

**Berättaren** · kvinna · **sorgsen och långsam** · `bord_n_toro_faller`

> Toro cae.
>
> *Toro faller.*

**Berättaren** · kvinna · **lugn** · `bord_n_practico_tyst`

> Práctico derriba a un centinela. No se oye nada.
>
> *Práctico fäller en vakt. Inget hörs.*

**Berättaren** · kvinna · **allvarlig** · `bord_n_practico_vakt`

> Práctico tumba a su centinela.
>
> *Práctico får ner sin vakt.*

**Berättaren** · kvinna · **angelägen** · `bord_n_practico_rop`

> El centinela alcanza a gritar antes de que Práctico lo calle.
>
> *Vakten hinner ropa innan Práctico får tyst på honom.*

**Berättaren** · kvinna · **allvarlig** · `bord_n_practico_sedd`

> Un centinela vio a Práctico.
>
> *En vakt har fått syn på Práctico.*

**Berättaren** · kvinna · **allvarlig** · `bord_n_practico_sarad`

> Práctico está herido.
>
> *Práctico är sårad.*

**Berättaren** · kvinna · **sorgsen och långsam** · `bord_n_practico_faller`

> Práctico cae.
>
> *Práctico faller.*

## Kanoterna

**Cuatí (kanotledaren)** · man · **angelägen** · `kanot_8`

> Solo agarró su canoa. A Silvestre se lo lleva la corriente, en lo oscuro.
>
> *Bara din kanot tog. Silvestre driver förbi i mörkret.*

## Kanoterna: efteråt

**Vicente Benítez, Toro (kanoterna)** · man · **glad** · `bord_efter_1`

> Vamos. Ven a festejar un poco con nosotros.
>
> *Kom igen. Fira lite med oss.*

**Vicente Benítez, Toro (kanoterna)** · man · **stolt** · `bord_efter_2`

> ¡Si tomamos un maldito acorazado entero!
>
> *Vi har ju tagit ett helt jävla pansarskepp.*

**Vicente Benítez, Toro (kanoterna)** · man · **glad** · `bord_efter_3`

> Imagínate cuando entremos con él en Asunción y se lo mostremos a López. Carajo, las medallas que nos van a dar.
>
> *Fatta när vi åker in med det i Asunción och visar López. Fan vilka medaljer vi kommer att få.*

**Vicente Benítez, Toro (kanoterna)** · man · **varm** · `bord_efter_4`

> Vamos, hombre. Toma un poco de caña.
>
> *Kom igen nu. Ta lite rom, vet jag.*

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
