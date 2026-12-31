/* === PULSENS BESÖKARE (pulsen_besok.js) ===
   Människor som knackar på i lugna lägen. Pulsen väljer vem som kommer utifrån vad den
   tror om spelaren (se pulsen.js). Alla är påhittade personer i en historisk miljö.

   Fält: id, axel (svard/bordet/folket), namn, titel, plats, figur (siluett i rutan),
   halsning (+ halsningSv), text (vad besökaren säger), ja/nej (knapparna), svar (vad som
   händer när spelaren tar emot), effekt (det konkreta utfallet i en mening),
   utfall (kö till storkartans spelläge), steg (sparas i Pulsens vägar), krav (vem som
   måste ha kommit före).

   Svärdet ger doktriner som gäller i fälttågets slag. Folket ger folkets stöd: +8 prestige
   per steg i fälttågets slag (högst +40) och mat på storkartan. Bordet förbättrar
   relationerna på storkartan och i diplomatin, och lägger grunden till den diplomatiska segern. */
(function (root) {
'use strict';
var lista = [
  // ═════ Svärdet ═════
  { id: 'knip', axel: 'svard', namn: 'Major Cañete', titel: 'Major Ramón Cañete, infanteriet', plats: 'Lägret vid Paso Pucú, i skymningen', figur: 'kepi',
    halsning: 'Con permiso, señor.', halsningSv: 'Con permiso, señor.',
    text: 'Jag har ritat i sanden hela natten. Fienden ställer upp som om vi bara kunde komma rakt framifrån. Ge mig en bataljon framför dem och en bakom, så knäcker vi dem som en nöt.',
    ja: 'Låt honom visa', nej: 'Inte nu, major',
    svar: 'Majoren drar upp manövern med sin sabelspets. Officerarna trängs runt sanden, och någon börjar le.',
    effekt: 'Ny doktrin i fälttågets slag, Kniptången: när du anfaller ett förband som redan har ett av dina förband på andra sidan får anfallet +2.' },
  { id: 'natt', axel: 'svard', namn: 'Baqueanon Benítez', titel: 'Tomás Benítez, stigfinnare', plats: 'Från träsken i Ñeembucú', figur: 'halmhatt',
    halsning: 'Mba\'éichapa, karai.', halsningSv: 'Hur står det till, herrn? (guaraní)',
    text: 'Jag känner varje stig genom träsken, också de som bara syns i månsken. Låt mig leda soldaterna medan fienden sover, så står de där de ska när solen går upp.',
    ja: 'Ta emot honom', nej: 'Ahora no',
    svar: 'Benítez tar av sig hatten, sätter sig på huk och börjar rita stigar med ett strå: här är det fast mark, här sjunker en häst till bringan.',
    effekt: 'Ny doktrin i fälttågets slag, Nattmarschen: dina förband på land rör sig ett steg längre under slagets första tur.' },
  { id: 'spaning', axel: 'svard', namn: 'Kapten Insfrán', titel: 'Kapten Juan Insfrán, kavalleriet', plats: 'Med en fransk kikare i handen', figur: 'kepi',
    halsning: 'Mi señor.', halsningSv: 'Mi señor.',
    text: 'Vi slåss i blindo. Jag vill ha ryttare på varje kulle och en man i varje palmträd innan slaget börjar. Det kostar hästar, men det sparar bataljoner.',
    ja: 'Ge honom ryttarna', nej: 'Inte nu, kapten',
    svar: 'Insfrán gör honnör och är borta innan dammet lagt sig. Samma kväll sitter det en pojke med en spegel i toppen av den högsta palmen.',
    effekt: 'Ny doktrin i fälttågets slag, Spaningen: dina förband ser ett fält längre.' },
  { id: 'klockor', axel: 'svard', namn: 'Gjutmästaren Ortiz', titel: 'Mäster Pedro Ortiz, gjuteriet i Ybycuí', plats: 'Sotig upp till armbågarna', figur: 'mossa',
    halsning: 'Buenas, señor.', halsningSv: 'God dag, señor.',
    text: 'Masugnen går dag och natt, men det saknas metall. I varje by hänger en kyrkklocka av fin brons. Säg ett ord, så blir klockorna kanoner. Prästerna kommer inte att tacka er.',
    ja: 'Smält klockorna', nej: 'Låt klockorna hänga',
    svar: 'Det blir tyst i byarna den söndagen. I Ybycuí glöder ugnarna, och kanonerna får namn efter de helgon vars klockor de en gång var.',
    effekt: 'Storkartan: +25 moderna vapen i förrådet.',
    utfall: [{ typ: 'resurs', nyckel: 'modern_weapons', v: 25, text: 'kyrkklockorna blev kanoner, +25 moderna vapen' }] },
  { id: 'fastning', axel: 'svard', namn: 'Ingenjör Hale', titel: 'Edward Hale, brittisk ingenjör i paraguayansk tjänst', plats: 'Med ritningar under armen', figur: 'cylinder',
    halsning: 'Sir. Señor, I mean.', halsningSv: 'Sir. Señor, menar jag.',
    text: 'Humaitá är starkt, men varje fästning har en svag punkt, och jag har hittat er. Låt mig bygga om batterierna mot floden innan brasilianarna hittar den också.',
    ja: 'Bygg om batterierna', nej: 'Ahora no',
    svar: 'Hale arbetar i tre veckor med tusen man och ett oändligt tålamod. Efteråt säger han att det är det enda i Sydamerika som är byggt efter ritning.',
    effekt: 'Storkartan: befästningarna i Asunción och Humaitá ett steg starkare.',
    utfall: [{ typ: 'fort', prov: 'asuncion', v: 1 }] },

  // ═════ Bordet ═════
  { id: 'lima', axel: 'bordet', namn: 'Sändebudet från Lima', titel: 'Don Manuel Ugarte, sändebud från Peru', plats: 'Dammig efter tre veckors resa över Anderna', figur: 'cylinder',
    halsning: 'Excelencia.', halsningSv: 'Ers excellens.',
    text: 'Peru har inte glömt hur Spanien seglade in i våra hamnar. Ett litet land som står ensamt blir uppätet, ett litet land med vänner blir respekterat. Min regering vill höra vad Paraguay har att säga.',
    ja: 'Bjud honom på mate', nej: 'Ahora no',
    svar: 'Ni talar till långt efter midnatt. Don Manuel säger inte mycket, men han skriver allt.',
    effekt: 'Storkartan och diplomatin: relationen med Peru +10.',
    utfall: [{ typ: 'relation', land: 'peru', v: 10 }] },
  { id: 'santacruz', axel: 'bordet', namn: 'Doña Carmen från Santa Cruz', titel: 'Doña Carmen Suárez, köpmansänka', plats: 'Från Santa Cruz de la Sierra, med fyrtio mulåsnor', figur: 'sjal',
    halsning: 'Buenas tardes, señor.', halsningSv: 'God eftermiddag, señor.',
    text: 'Mina mulåsnor går genom Chaco oftare än era soldater. Låt mig bära era brev till La Paz, och yerba åt andra hållet, så blir Bolivia en granne i stället för en främling.',
    ja: 'Gör upp med henne', nej: 'Ahora no',
    svar: 'Doña Carmen prutar som en general och betalar som en bank. När hon går har ni en handelsväg och ett brev till La Paz.',
    effekt: 'Storkartan och diplomatin: relationen med Bolivia +8 och +40 varor.',
    utfall: [{ typ: 'relation', land: 'bolivia', v: 8 }, { typ: 'resurs', nyckel: 'yerba', v: 40, text: 'handel genom Chaco, +40 varor' }] },
  { id: 'quito', axel: 'bordet', namn: 'Fader Andrade', titel: 'Fader Vicente Andrade från Quito', plats: 'På väg hem från Rom', figur: 'prast',
    halsning: 'La paz sea con usted.', halsningSv: 'Frid vare med er.',
    text: 'Jag har sett Europa. Där gör stormakterna upp om de små ländernas öden över ett glas vin. Här borta kunde vi göra annorlunda, om vi bara pratade med varandra först.',
    ja: 'Lyssna på honom', nej: 'Inte nu, fader',
    svar: 'Fadern stannar en vecka. När han reser bär han ett brev till Quito och en lista på namn som borde känna varandra.',
    effekt: 'Storkartan och diplomatin: relationen med Ecuador +10.',
    utfall: [{ typ: 'relation', land: 'ecuador', v: 10 }] },
  { id: 'santiago', axel: 'bordet', namn: 'Kuriren från Santiago', titel: 'Ignacio Rojas, kurir för Chiles konsul', plats: 'Har ridit sönder två hästar', figur: 'hatt',
    halsning: 'Señor.', halsningSv: 'Señor.',
    krav: function (P) { return P.harSteg('bordet', 'lima'); },
    text: 'Konsuln skickar sina hälsningar, och en fråga. Han har hört att Paraguay talar med Lima. Om det stämmer vill Chile inte vara den sista att veta.',
    ja: 'Svara konsuln', nej: 'Låt honom vänta',
    svar: 'Ni skriver ett kort och artigt svar. Det långa och viktiga står mellan raderna, och kuriren rider innan bläcket torkat.',
    effekt: 'Storkartan och diplomatin: relationen med Chile +10.',
    utfall: [{ typ: 'relation', land: 'chile', v: 10 }] },
  { id: 'kongressen', axel: 'bordet', namn: 'Kongressen i Lima', titel: 'En förseglad inbjudan', plats: 'Röd lack med Perus vapen', figur: 'kuvert',
    halsning: 'Al Gobierno del Paraguay.', halsningSv: 'Till Paraguays regering.',
    krav: function (P) { return P.antalSteg('bordet') >= 2; },
    text: 'Representanter för de amerikanska republikerna samlas i Lima för att tala om gemensamt försvar. Paraguays plats vid bordet står tom. Brevet frågar om den ska förbli det.',
    ja: 'Skicka en delegat', nej: 'Lägg brevet åt sidan',
    svar: 'Ni väljer er bästa talare och ert minst stridslystna sändebud, och skickar dem över Anderna. Det här är början på en annan väg ut ur kriget.',
    effekt: 'Storkartan och diplomatin: relationerna med Peru, Bolivia, Chile och Ecuador +5.',
    utfall: [{ typ: 'relation', land: 'peru', v: 5 }, { typ: 'relation', land: 'bolivia', v: 5 }, { typ: 'relation', land: 'chile', v: 5 }, { typ: 'relation', land: 'ecuador', v: 5 }] },

  // ═════ Folket ═════
  { id: 'flygblad', axel: 'folket', namn: 'Studenten Riquelme', titel: 'Mateo Riquelme, student', plats: 'Med en bunt flygblad under rocken', figur: 'mossa',
    halsning: 'Buenas noches, señor.', halsningSv: 'Buenas noches, señor.',
    text: 'Soldaterna vet var de ska slåss, men inte varför. Låt mig läsa nyheterna högt för dem om kvällarna, på guaraní, så att de förstår vad de riskerar livet för.',
    ja: 'Låt honom läsa', nej: 'Ahora no',
    svar: 'Första kvällen lyssnar tolv man. Fjärde kvällen får han ställa sig på en vagn för att höras.',
    effekt: 'Folkets stöd i fälttågets slag: +8 prestige att förstärka med.' },
  { id: 'sjukvard', axel: 'folket', namn: 'Doña Isabel', titel: 'Doña Isabel Gaona', plats: 'Som samlar kvinnorna i Asunción', figur: 'sjal',
    halsning: 'Con todo respeto, señor.', halsningSv: 'Con todo respeto, señor.',
    text: 'Vi kan inte bära gevär, säger de. Gott. Då bär vi bandage, soppa och rena lakan. Ge oss ett hus i varje stad, så tar vi hand om dem som kommer tillbaka.',
    ja: 'Ge henne husen', nej: 'Ahora no',
    svar: 'Inom en månad finns ett sjukhus i varje stad längs floden. De har inga läkare, men de har tvål, kokt vatten och en vilja av järn.',
    effekt: 'Storkartan: +80 mat. Fälttågets slag: +8 prestige.',
    utfall: [{ typ: 'resurs', nyckel: 'food', v: 80, text: 'kvinnornas sjukhus och kök, +80 mat' }] },
  { id: 'bonden', axel: 'folket', namn: 'Don Ciriaco', titel: 'Don Ciriaco, bonde från Caacupé', plats: 'Med en oxkärra full av majs', figur: 'halmhatt',
    halsning: 'Mba\'éichapa.', halsningSv: 'Hur står det till? (guaraní)',
    text: 'Min son står vid Humaitá. Jag har inget att ge armén utom majs och mandioka, men det har jag mycket av. Ta det. Jag ber bara att någon skriver till mig om han lever.',
    ja: 'Ta emot gåvan och lova', nej: 'Ahora no',
    svar: 'Ni lovar. Och ni ser till att någon faktiskt skriver. Ryktet om det sprider sig snabbare än något flygblad.',
    effekt: 'Storkartan: +100 mat. Fälttågets slag: +8 prestige.',
    utfall: [{ typ: 'resurs', nyckel: 'food', v: 100, text: 'bönderna i Caacupé skänker skörden, +100 mat' }] },
  { id: 'tryckaren', axel: 'folket', namn: 'Tryckaren Duarte', titel: 'Anselmo Duarte, tryckare', plats: 'Med en handpress från Corrientes', figur: 'mossa',
    halsning: 'Señor.', halsningSv: 'Señor.',
    krav: function (P) { return P.harSteg('folket', 'flygblad'); },
    text: 'Jag tryckte almanackor åt köpmännen i Corrientes. Nu vill jag trycka något som folk faktiskt läser. Ge mig papper och bly, så ska varje by veta vad som händer i kriget, också det som inte går bra.',
    ja: 'Ge honom papper', nej: 'Ahora no',
    svar: 'Den första tidningen är fyra sidor, halvt på spanska och halvt på guaraní. Den andra har insändare.',
    effekt: 'Folkets stöd i fälttågets slag: +8 prestige.' },
  { id: 'tvivlaren', axel: 'folket', namn: 'El teniente Ocampos', titel: 'Löjtnant Andrés Ocampos', plats: 'Han ser sig om innan han talar', figur: 'kepi',
    halsning: '¿Puedo hablar con franqueza?', halsningSv: '¿Puedo hablar con franqueza?',
    krav: function (P) { return P.harSteg('folket', 'tryckaren'); },
    text: 'Jag har sett män försvinna för att de ställde fel fråga. Jag är ingen förrädare. Men ett land där ingen får fråga något kan inte heller lära sig något. Det finns fler som tänker som jag.',
    ja: 'Lyssna färdigt', nej: 'Låtsas att du inte hörde',
    svar: 'Ni talar länge, med låga röster. När han går vet ni namnen på sju officerare och en präst. Det här är början på en annan väg ut ur kriget.',
    effekt: 'Ett hemligt nätverk börjar ta form. Fälttågets slag: +8 prestige.' }
];
var api = { lista: lista, hitta: function (id) { for (var i = 0; i < lista.length; i++) if (lista[i].id === id) return lista[i]; return null; } };
root.PulsenBesok = api;
if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
