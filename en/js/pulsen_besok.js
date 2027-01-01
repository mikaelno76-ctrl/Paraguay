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
  { id: 'knip', axel: 'svard', namn: 'Major Cañete', titel: 'Major Ramón Cañete, infantry', plats: 'The camp at Paso Pucú, at dusk', figur: 'kepi',
    halsning: 'Con permiso, señor.', halsningSv: 'With your permission, señor.',
    text: 'I have been drawing in the sand all night. The enemy forms up as if we could only come straight from the front. Give me one battalion in front of them and one behind, and we shall crack them like a nut.',
    ja: 'Let him show you', nej: 'Not now, Major',
    svar: 'The Major traces the manoeuvre with the point of his sabre. The officers crowd round the sand, and somebody begins to smile.',
    effekt: 'New doctrine in the campaign\'s battles, the Pincer: when you attack a unit that already has one of your units on its other side, the attack gets +2.' },
  { id: 'natt', axel: 'svard', namn: 'The baqueano Benítez', titel: 'Tomás Benítez, pathfinder', plats: 'From the marshes of Ñeembucú', figur: 'halmhatt',
    halsning: 'Mba\'éichapa, karai.', halsningSv: 'How are you, sir? (Guaraní)',
    text: 'I know every path through the marshes, even those that can only be seen by moonlight. Let me lead the soldiers while the enemy sleeps, and they will be standing where they should when the sun comes up.',
    ja: 'Receive him', nej: 'Not now',
    svar: 'Benítez takes off his hat, squats down and begins drawing paths with a straw: here the ground is firm, here a horse sinks to its chest.',
    effekt: 'New doctrine in the campaign\'s battles, the Night March: your units on land move one step further during the first turn of the battle.' },
  { id: 'spaning', axel: 'svard', namn: 'Captain Insfrán', titel: 'Captain Juan Insfrán, cavalry', plats: 'With a French spyglass in his hand', figur: 'kepi',
    halsning: 'Mi señor.', halsningSv: 'Sir.',
    text: 'We are fighting blind. I want horsemen on every hill and a man in every palm tree before the battle begins. It costs horses, but it saves battalions.',
    ja: 'Give him the horsemen', nej: 'Not now, Captain',
    svar: 'Insfrán salutes and is gone before the dust has settled. That same evening a boy with a mirror is sitting at the top of the tallest palm.',
    effekt: 'New doctrine in the campaign\'s battles, the Reconnaissance: your units see one hex further.' },
  { id: 'klockor', axel: 'svard', namn: 'The master founder Ortiz', titel: 'Master Pedro Ortiz, the foundry at Ybycuí', plats: 'Sooty up to the elbows', figur: 'mossa',
    halsning: 'Buenas, señor.', halsningSv: 'Good day, señor.',
    text: 'The blast furnace runs day and night, but there is a shortage of metal. In every village hangs a church bell of fine bronze. Say the word, and the bells become guns. The priests will not thank you.',
    ja: 'Melt down the bells', nej: 'Let the bells hang',
    svar: 'It is quiet in the villages that Sunday. At Ybycuí the furnaces glow, and the guns are named after the saints whose bells they once were.',
    effekt: 'The big map: +25 modern weapons in store.',
    utfall: [{ typ: 'resurs', nyckel: 'modern_weapons', v: 25, text: 'the church bells became guns, +25 modern weapons' }] },
  { id: 'fastning', axel: 'svard', namn: 'Engineer Hale', titel: 'Edward Hale, British engineer in Paraguayan service', plats: 'With drawings under his arm', figur: 'cylinder',
    halsning: 'Sir. Señor, I mean.', halsningSv: 'Sir. Señor, I mean.',
    text: 'Humaitá is strong, but every fortress has a weak point, and I have found yours. Let me rebuild the batteries facing the river before the Brazilians find it too.',
    ja: 'Rebuild the batteries', nej: 'Not now',
    svar: 'Hale works for three weeks with a thousand men and endless patience. Afterwards he says it is the only thing in South America that is built to a drawing.',
    effekt: 'The big map: the fortifications in Asunción and Humaitá one step stronger.',
    utfall: [{ typ: 'fort', prov: 'asuncion', v: 1 }] },

  // ═════ Bordet ═════
  { id: 'lima', axel: 'bordet', namn: 'The envoy from Lima', titel: 'Don Manuel Ugarte, envoy from Peru', plats: 'Dusty after three weeks\' journey across the Andes', figur: 'cylinder',
    halsning: 'Excelencia.', halsningSv: 'Your Excellency.',
    text: 'Peru has not forgotten how Spain sailed into our ports. A small country that stands alone is eaten up; a small country with friends is respected. My government wishes to hear what Paraguay has to say.',
    ja: 'Offer him maté', nej: 'Not now',
    svar: 'You talk until long after midnight. Don Manuel does not say much, but he writes everything down.',
    effekt: 'The big map and diplomacy: relations with Peru +10.',
    utfall: [{ typ: 'relation', land: 'peru', v: 10 }] },
  { id: 'santacruz', axel: 'bordet', namn: 'Doña Carmen from Santa Cruz', titel: 'Doña Carmen Suárez, merchant\'s widow', plats: 'From Santa Cruz de la Sierra, with forty mules', figur: 'sjal',
    halsning: 'Buenas tardes, señor.', halsningSv: 'Good afternoon, señor.',
    text: 'My mules cross the Chaco more often than your soldiers. Let me carry your letters to La Paz, and yerba the other way, and Bolivia becomes a neighbour instead of a stranger.',
    ja: 'Strike a deal with her', nej: 'Not now',
    svar: 'Doña Carmen haggles like a general and pays like a bank. When she leaves you have a trade route and a letter to La Paz.',
    effekt: 'The big map and diplomacy: relations with Bolivia +8 and +40 goods.',
    utfall: [{ typ: 'relation', land: 'bolivia', v: 8 }, { typ: 'resurs', nyckel: 'yerba', v: 40, text: 'trade through the Chaco, +40 goods' }] },
  { id: 'quito', axel: 'bordet', namn: 'Father Andrade', titel: 'Father Vicente Andrade from Quito', plats: 'On his way home from Rome', figur: 'prast',
    halsning: 'La paz sea con usted.', halsningSv: 'Peace be with you.',
    text: 'I have seen Europe. There the great powers settle the fates of the small countries over a glass of wine. Over here we could do otherwise, if only we talked to one another first.',
    ja: 'Listen to him', nej: 'Not now, Father',
    svar: 'The Father stays a week. When he leaves he carries a letter to Quito and a list of names who ought to know one another.',
    effekt: 'The big map and diplomacy: relations with Ecuador +10.',
    utfall: [{ typ: 'relation', land: 'ecuador', v: 10 }] },
  { id: 'santiago', axel: 'bordet', namn: 'The courier from Santiago', titel: 'Ignacio Rojas, courier for Chile\'s consul', plats: 'Has ridden two horses into the ground', figur: 'hatt',
    halsning: 'Señor.', halsningSv: 'Señor.',
    krav: function (P) { return P.harSteg('bordet', 'lima'); },
    text: 'The consul sends his greetings, and a question. He has heard that Paraguay is talking to Lima. If that is so, Chile does not want to be the last to know.',
    ja: 'Answer the consul', nej: 'Let him wait',
    svar: 'You write a short and courteous reply. The long and important one is between the lines, and the courier rides before the ink has dried.',
    effekt: 'The big map and diplomacy: relations with Chile +10.',
    utfall: [{ typ: 'relation', land: 'chile', v: 10 }] },
  { id: 'kongressen', axel: 'bordet', namn: 'The congress in Lima', titel: 'A sealed invitation', plats: 'Red sealing wax with the arms of Peru', figur: 'kuvert',
    halsning: 'Al Gobierno del Paraguay.', halsningSv: 'To the Government of Paraguay.',
    krav: function (P) { return P.antalSteg('bordet') >= 2; },
    text: 'Representatives of the American republics are gathering in Lima to talk about common defence. Paraguay\'s place at the table stands empty. The letter asks whether it is to remain so.',
    ja: 'Send a delegate', nej: 'Put the letter aside',
    svar: 'You choose your best speaker and your least belligerent envoy, and send them across the Andes. This is the beginning of another way out of the war.',
    effekt: 'The big map and diplomacy: relations with Peru, Bolivia, Chile and Ecuador +5.',
    utfall: [{ typ: 'relation', land: 'peru', v: 5 }, { typ: 'relation', land: 'bolivia', v: 5 }, { typ: 'relation', land: 'chile', v: 5 }, { typ: 'relation', land: 'ecuador', v: 5 }] },

  // ═════ Folket ═════
  { id: 'flygblad', axel: 'folket', namn: 'The student Riquelme', titel: 'Mateo Riquelme, student', plats: 'With a bundle of leaflets under his coat', figur: 'mossa',
    halsning: 'Buenas noches, señor.', halsningSv: 'Good evening, señor.',
    text: 'The soldiers know where they are to fight, but not why. Let me read the news aloud to them in the evenings, in Guaraní, so that they understand what they are risking their lives for.',
    ja: 'Let him read', nej: 'Not now',
    svar: 'The first evening twelve men listen. The fourth evening he has to stand on a wagon to be heard.',
    effekt: 'People\'s support in the campaign\'s battles: +8 prestige to reinforce with.' },
  { id: 'sjukvard', axel: 'folket', namn: 'Doña Isabel', titel: 'Doña Isabel Gaona', plats: 'Who is gathering the women of Asunción', figur: 'sjal',
    halsning: 'Con todo respeto, señor.', halsningSv: 'With all respect, señor.',
    text: 'We cannot carry rifles, they say. Very well. Then we shall carry bandages, soup and clean sheets. Give us a house in every town, and we shall take care of those who come back.',
    ja: 'Give her the houses', nej: 'Not now',
    svar: 'Within a month there is a hospital in every town along the river. They have no doctors, but they have soap, boiled water and a will of iron.',
    effekt: 'The big map: +80 food. The campaign\'s battles: +8 prestige.',
    utfall: [{ typ: 'resurs', nyckel: 'food', v: 80, text: 'the women\'s hospitals and kitchens, +80 food' }] },
  { id: 'bonden', axel: 'folket', namn: 'Don Ciriaco', titel: 'Don Ciriaco, farmer from Caacupé', plats: 'With an ox-cart full of maize', figur: 'halmhatt',
    halsning: 'Mba\'éichapa.', halsningSv: 'How are you? (Guaraní)',
    text: 'My son is at Humaitá. I have nothing to give the army but maize and mandioca, but of that I have plenty. Take it. I only ask that somebody writes to me whether he is alive.',
    ja: 'Accept the gift and promise', nej: 'Not now',
    svar: 'You promise. And you see to it that somebody actually writes. Word of it spreads faster than any leaflet.',
    effekt: 'The big map: +100 food. The campaign\'s battles: +8 prestige.',
    utfall: [{ typ: 'resurs', nyckel: 'food', v: 100, text: 'the farmers of Caacupé give their harvest, +100 food' }] },
  { id: 'tryckaren', axel: 'folket', namn: 'The printer Duarte', titel: 'Anselmo Duarte, printer', plats: 'With a hand press from Corrientes', figur: 'mossa',
    halsning: 'Señor.', halsningSv: 'Señor.',
    krav: function (P) { return P.harSteg('folket', 'flygblad'); },
    text: 'I printed almanacs for the merchants of Corrientes. Now I want to print something that people actually read. Give me paper and lead, and every village shall know what is happening in the war, including what is not going well.',
    ja: 'Give him paper', nej: 'Not now',
    svar: 'The first newspaper is four pages, half in Spanish and half in Guaraní. The second has letters to the editor.',
    effekt: 'People\'s support in the campaign\'s battles: +8 prestige.' },
  { id: 'tvivlaren', axel: 'folket', namn: 'Lieutenant Ocampos', titel: 'Lieutenant Andrés Ocampos', plats: 'He looks round before he speaks', figur: 'kepi',
    halsning: '¿Puedo hablar con franqueza?', halsningSv: 'May I speak freely?',
    krav: function (P) { return P.harSteg('folket', 'tryckaren'); },
    text: 'I have seen men disappear because they asked the wrong question. I am no traitor. But a country where nobody may ask anything cannot learn anything either. There are more who think as I do.',
    ja: 'Hear him out', nej: 'Pretend you did not hear',
    svar: 'You talk for a long time, in low voices. When he leaves you know the names of seven officers and a priest. This is the beginning of another way out of the war.',
    effekt: 'A secret network begins to take shape. The campaign\'s battles: +8 prestige.' }
];
var api = { lista: lista, hitta: function (id) { for (var i = 0; i < lista.length; i++) if (lista[i].id === id) return lista[i]; return null; } };
root.PulsenBesok = api;
if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
