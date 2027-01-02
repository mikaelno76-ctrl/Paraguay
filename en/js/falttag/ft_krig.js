/* Fälttåget – KRIGET (ft_krig.js): trädet som knyter ihop hela spelet.
   Förlagan är tavlan "Krigets träd". Här står vad som följer på vad:

   - Fem akter med historiska slag och moment i tur och ordning. Ingen öppen karta.
   - Betyget avgör grenen: en lysande seger (ibland seger) öppnar en "vad om"-gren,
     annars följer kriget historien. Går det bättre eller sämre än i historien flyttas
     LÄGET ett steg, och läget ger fler eller färre prestige i nästa slag.
   - Vägval: några få ställen där spelaren väljer mellan två vägar.
   - Uppdrag knackar på mellan slagen. Spelaren väljer om elitstyrkan ger sig ut.
   - Dörrar: ställen där kriget kan ta slut. De sena dörrarna kräver sparade poäng:
     TEKNIK (Svärdet), DIPLOMATI (Bordet) och FOLKETS STÖD (Folket).
     Poängen kommer från Pulsens besökare, uppdragen, vissa segrar och (i hela spelet)
     från forskning och fördrag.

   Märkning av det som inte är färdigt:
     status 'klar'   går att spela nu
     status 'skiss'  inte byggt: avgörs tills vidare genom att spelaren väljer utfall
     status 'utkast' texten finns, men bild, ljud eller form saknas
     oklart: '...'   en fråga som behöver bestämmas (visas i spelet och i docs/KRIGETS_TRAD.md)
     svar: '...'     det som har bestämts, i stället för oklart (samlas i docs/KRIGETS_TRAD.md)

   Ren logik utan DOM, så den kan provköras i Node (test/krig_test.js).
   Tillståndet S sparas av ft_krig_ui.js under nyckeln falttag_krig_v1. */
(function (root) {
'use strict';
var FT = root.FT = root.FT || {};
var K = FT.Krig = {};
var RANG = { nederlag: 0, taktisk: 1, seger: 2, lysande: 3 };
K.RANG = RANG;
K.GRAD = { lysande: 'Brilliant victory', seger: 'Victory', taktisk: 'Tactical victory', nederlag: 'Defeat' };
function minst(g, krav) { return g != null && RANG[g] >= RANG[krav]; }
function sg(g) { return minst(g, 'seger'); }
function klam(v, a, b) { return Math.max(a, Math.min(b, v)); }

K.AKTER = [
  { nr: 'I', namn: 'The offensive', ar: '1864–1865' },
  { nr: 'II', namn: 'The invasion', ar: '1866' },
  { nr: 'III', namn: 'Humaitá', ar: '1867–1868' },
  { nr: 'IV', namn: 'The Pikysyry Campaign', ar: 'December 1868' },
  { nr: 'V', namn: 'The Cordillera', ar: '1869–1870' }
];
// Så mycket sparat som dörrarna kräver. Siffrorna är en första gissning (se K.FRAGOR).
K.TROSKEL = { svard1867: 3, svard1868: 5, bord1866: 3, bord1867: 6, folket: 5, resning: 3 };
var T = K.TROSKEL;
var LAGE = { '3': 'much in your favour', '2': 'in your favour', '1': 'slightly in your favour', '0': 'even', '-1': 'against you', '-2': 'hard pressed', '-3': 'desperate' };
K.lageText = function (l) { return LAGE[String(klam(l || 0, -3, 3))]; };
K.PRESTIGE_PER_LAGE = 8;
// Vad varje vän i Anderna ger när fördraget är undertecknat. Ingen av dem ger samma sak.
K.ALLIERAD = {
  bolivia: { namn: 'Bolivia', ger: 'Troops: a Bolivian corps comes down through the Chaco after the cholera.' },
  peru: { namn: 'Peru', ger: 'The navy: Peruvian privateers harass the alliance\'s shipping. Technology +1.' },
  chile: { namn: 'Chile', ger: 'The ports: weapons and medicine across the Andes from Valparaíso. 6 extra prestige in every battle.' },
  ecuador: { namn: 'Ecuador', ger: 'The mediation: letters to every capital along the Pacific. Diplomacy +1.' }
};
K.CHILE_PRESTIGE = 6;

function flyttaLage(S, d, not, varfor) {
  var fore = S.lage; S.lage = klam(S.lage + d, -3, 3);
  if (S.lage !== fore) not.push(varfor + ' The situation: ' + K.lageText(S.lage) + '.');
}
function poang(S, slag, v, not, varfor) {
  S.bonus[slag] += v;
  var namn = { teknik: 'Technology', dipl: 'Diplomacy', folk: 'People\'s support' }[slag];
  not.push(namn + ' +' + v + (varfor ? ': ' + varfor : '') + '.');
}
// Den kolonn spelaren inte leder vid Uruguayfloden 1865. Har spelaren skrivit en order (momentet
// officer, ft_officer.js) gäller det ordern ledde till. Annars står kolonnen kvar som i historien.
function andraKolonnen(S, annan, not) {
  var namn = annan === 'yatay' ? 'Duarte\'s column at Yatay' : 'Estigarribia\'s column at Uruguaiana', o = S.order && S.order.annan === annan ? S.order : null;
  if (o && o.grad in RANG) {
    S.res[annan] = o.grad;
    (o.rapport || []).forEach(function (t) { not.push(t); });
    if (o.grad !== 'nederlag') flyttaLage(S, 1, not, namn + ' fared better than in history.');
    return;
  }
  if (S.flag.urquiza || S.flag.blancos) {
    S.res[annan] = 'seger';
    not.push(namn + ' fights without you and wins: ' + (S.flag.urquiza ? 'Urquiza\'s horsemen have ridden home' : 'The Blancos hold Paysandú and tie down Flores\'s army') + '.');
  } else {
    S.res[annan] = 'nederlag';
    not.push(namn + ' fights without you and goes under, as in history.');
  }
}
function efterKoleran(S, x, not) { if (x.bolivia) { not.push('The alliance with Bolivia bears fruit: a Bolivian corps comes down through the Chaco.'); return 'h_bolivia'; } return 'taltet'; }
function motiv(S, egen, fiende) { K.laga(S); S.mot.egen += egen; S.mot.fiende += fiende; }

var PROLOG_SLUT = K.PROLOG_SLUT = 'November 1864. The Brazilian steamer Marquês de Olinda is going up the River Paraguay with the new governor of Mato Grosso on board. López sends the gunboat Tacuarí after her. When the steamer is brought back to Asunción there is no way back.';

// ═════════ Noderna ═════════
var N = [
  // ── Akt I: Offensiven ──
  { id: 'prolog', akt: 0, typ: 'scen', krita: true, namn: 'Prologue: the classroom', datum: 'November 1864', ym: [1864, 11],
    kort: 'A tale of a class by the great rivers, and of a steamer that is brought back to Asunción.',
    text: function () { var t = FT.TAL && FT.TAL.scen ? FT.TAL.scen('The intro').map(function (r) { return r.text; }) : []; t.push(PROLOG_SLUT); return t; },
    tal: function () { var t = FT.TAL && FT.TAL.scen ? FT.TAL.scen('The intro').map(function (r) { return r.id; }) : []; t.push('krig_prolog_1'); return t; },
    egenText: [PROLOG_SLUT],
    svar: 'Krita på svarta tavlan, animerat. Spelaren ska förstå vad Paraguay var före kriget och vad som gick förlorat: skuldfriheten, järnvägen, industrin och en stor del av landet. Järnvägsstationen i Asunción ska vara med, där vagnarna står kvar men spåren är borta. Det ska märkas att landet gjorde något rätt, utan att López glorifieras. Byggt.',
    till: function () { return 'chile'; } },
  // Första uppdraget, och spelets övning: resan till Chile sju månader före kriget (ft_chile.js). maste = går inte att gå förbi första gången.
  { id: 'chile', akt: 0, typ: 'scen', spel: 'chile', maste: true, namn: 'The journey to Chile', datum: 'April 1864, seven months earlier', ym: [1864, 11],
    kort: 'Seven months before the steamer was brought in to Asunción there was still peace, and you rode across the Andes with four soldiers to speak with the President of Chile. Most of what you need to know in the war you got to try there first.',
    text: ['Seven months before the steamer was brought in to Asunción there was still peace, and you rode across the Andes with four soldiers to speak with the President of Chile.', 'It came to three days in Santiago and Valparaíso: a conversation, a steam launch that would not go, a drying rack on a shore, an exercise with blank rounds and one with cotton sacks. And in a tavern by the harbour sat a man with two swords.'],
    svar: 'Spelets första uppdrag är en resa till Chile i april 1864, och den går inte att hoppa över första gången. Där prövas varje sorts moment i lugn och ro: samtalet med president Pérez, som efter varje svar säger varför det var bra eller dåligt, en ångslup (maskinrummet), en torkställning (lägret), en fältövning med lösa skott (slagen) och bomullssäckar mot Esmeralda (sjöslaget). På en krog i Valparaíso sluter sig Takeda till styrkan. Ingenting går att misslyckas med. Ett gott samtal ger en poäng i Diplomati. Presidenten, järnvägen, Chinchaöarna, Esmeralda, Williams och kadetten Prat är historia; gudsonen Tomás och övningarna är påhittade. Byggt.',
    efter: function (S, g, x, not) {
      K.laga(S); var d = S.mom.chile; if (!d || !d.klar) return;
      S.flag.chile = true; not.push('Takeda rides home with you across the Andes.');
      if (d.samtal >= 6) poang(S, 'dipl', 1, not, 'the President in Santiago remembers a good conversation');
    },
    till: function () { return 'val_ns'; } },
  { id: 'val_ns', akt: 0, typ: 'val', namn: 'North or south?', datum: 'December 1864', ym: [1864, 12],
    kort: 'The army stands ready. Mato Grosso in the north, or Paraguay\'s friends in Uruguay in the south?',
    text: ['The army stands ready. To the north lies Mato Grosso, almost undefended and full of weapons and powder. To the south, 620 kilometres away through the marshes of Corrientes, Paraguay\'s friends in Uruguay are losing Paysandú.', 'You only have time for one.'],
    val: [
      { id: 'norr', text: 'North, towards Mato Grosso', hjalp: 'As in history: Fort Coimbra and the powder stores.', till: 'coimbra', puls: ['svard', 0.6] },
      { id: 'soder', text: 'South, towards Paysandú', hjalp: 'What if: a forced march to save the Blancos before the town falls.', till: 'h_paysandu', puls: ['bordet', 0.5] }] },
  { id: 'coimbra', akt: 0, typ: 'slag', hist: 'seger', namn: 'Fort Coimbra', datum: '27–28 December 1864', ym: [1864, 12],
    efter: function (S, g, x, not) { if (g === 'lysande') not.push('Brilliant victory: the way up the river towards Cuiabá lies open.'); },
    till: function (S, g) { return g === 'lysande' ? 'h_cuiaba' : 'corrientes'; } },
  { id: 'h_cuiaba', akt: 0, typ: 'slag', hyp: true, namn: 'The march on Cuiabá', datum: 'January 1865', ym: [1865, 1],
    efter: function (S, g, x, not) { if (sg(g)) poang(S, 'teknik', 1, not, 'the powder stores in Cuiabá'); },
    till: function () { return 'corrientes'; } },
  { id: 'h_paysandu', akt: 0, typ: 'moment', hyp: true, spel: 'marsch', namn: 'The forced march to Paysandú', datum: 'December 1864', ym: [1864, 12],
    efter: function (S, g, x, not) { if (sg(g)) { S.flag.blancos = true; poang(S, 'dipl', 1, not, 'The Blancos hold Paysandú'); } },
    till: function () { return 'corrientes'; } },
  { id: 'corrientes', akt: 0, typ: 'slag', hist: 'seger', namn: 'Corrientes', datum: '13–14 April 1865', ym: [1865, 4],
    till: function () { return 'riachuelo'; } },
  { id: 'riachuelo', akt: 0, typ: 'moment', hist: 'nederlag', spel: 'riachuelo', namn: 'Riachuelo', datum: '11 June 1865', ym: [1865, 6],
    kort: 'The decisive river battle of the war in three parts: the engine room of the Yberá, the journey down the Paraná in the dark and the naval battle where you steer the Tacuarí.',
    efter: function (S, g, x, not) { if (sg(g)) { S.flag.floden = true; poang(S, 'teknik', 1, not, 'captured Brazilian ships'); } },
    till: function (S, g) { return sg(g) ? 'h_goya' : 'val_kolonn'; } },
  { id: 'h_goya', akt: 0, typ: 'slag', hyp: true, spel: 'goya', namn: 'The river battle at Goya', datum: 'July 1865', ym: [1865, 7],
    kort: 'What is left of the Brazilian squadron has gathered below Goya. You go against it with your own fleet, and the ships you took at Riachuelo are in your line.',
    till: function () { return 'val_kolonn'; } },
  { id: 'val_kolonn', akt: 0, typ: 'val', namn: 'Which column?', datum: 'August 1865', ym: [1865, 8], fore: ['cuevas'],
    kort: 'Two columns go south along the River Uruguay, one on each bank. You can lead only one.',
    text: ['Two columns go south along the River Uruguay, one on each bank: Estigarribia with the main force towards Uruguaiana on the eastern one, Major Duarte with about 3,000 men towards Yatay on the western.', 'You can only be in one place. The other column will have to manage by itself.'],
    svar: 'Spelaren leder alltid den ena kolonnen själv. Den andra leds av en AI-officer som får sin order i fritext, som kaptenerna vid Riachuelo. Med ordern följer en gammal karta över området, truppens styrkor och svagheter och en kort lathund om tidens vapen (räckvidd, och vad de klarar och inte klarar). Den som inte vill skriva väljer en färdig order. Förslag från Claude: officerarna tolkar ordern efter sitt temperament.',
    val: [
      { id: 'uruguaiana', text: 'Lead Estigarribia towards Uruguaiana', hjalp: 'The eastern bank, into Rio Grande do Sul.', till: 'order_yatay' },
      { id: 'yatay', text: 'Lead Duarte at Yatay', hjalp: 'The western bank, against Flores\'s army, many times stronger.', till: 'order_uruguaiana' }] },
  { id: 'order_yatay', akt: 0, typ: 'scen', spel: 'officer', mottagare: 'duarte', namn: 'Orders for Major Duarte', datum: 'August 1865', ym: [1865, 8],
    kort: 'You ride with Estigarribia on the eastern bank. Major Duarte leads the column on the western, and he does what you write. What you do not write he decides himself.',
    text: ['You ride with Estigarribia on the eastern bank. On the western stands Major Pedro Duarte with about 3,000 men and no guns, and from the south comes Flores with three times as many.', 'Duarte does what you write. What you do not write he decides himself, and he would rather go forward than back.'],
    efter: function (S) { K.laga(S); S.order = S.mom.order_yatay || null; },
    till: function () { return 'uruguaiana'; } },
  { id: 'order_uruguaiana', akt: 0, typ: 'scen', spel: 'officer', mottagare: 'estigarribia', namn: 'Orders for Lieutenant Colonel Estigarribia', datum: 'August 1865', ym: [1865, 8],
    kort: 'You ride with Duarte on the western bank. Estigarribia leads the main force on the eastern, and he does what you write. What you do not write he decides himself.',
    text: ['You ride with Duarte on the western bank. On the eastern, Lieutenant Colonel Antonio Estigarribia is marching with the main force on the town of Uruguaiana, and the Brazilians are gathering round him.', 'Estigarribia does what you write. What you do not write he decides himself, and he tends to hesitate until it is too late.'],
    efter: function (S) { K.laga(S); S.order = S.mom.order_uruguaiana || null; },
    till: function () { return 'yatay'; } },
  { id: 'uruguaiana', akt: 0, typ: 'slag', hist: 'nederlag', namn: 'Uruguaiana', datum: 'August–18 September 1865', ym: [1865, 9],
    efter: function (S, g, x, not) { andraKolonnen(S, 'yatay', not); if (sg(g)) not.push('Estigarribia breaks the siege: the road to Porto Alegre lies open.'); },
    till: function (S, g) { return sg(g) ? 'h_alegrete' : 'patria'; } },
  { id: 'yatay', akt: 0, typ: 'slag', hist: 'nederlag', namn: 'Yatay', datum: '17 August 1865', ym: [1865, 8],
    efter: function (S, g, x, not) { andraKolonnen(S, 'uruguaiana', not); if (sg(g)) not.push('Duarte beats Flores: the road to Concordia lies open.'); },
    till: function (S, g) { return sg(g) ? 'h_concordia' : 'patria'; } },
  { id: 'h_alegrete', akt: 0, typ: 'slag', hyp: true, namn: 'The road to Porto Alegre', datum: 'October 1865', ym: [1865, 10],
    till: function (S, g, x, not) { if (sg(g) && sg(S.res.yatay)) { not.push('Both columns have won. They meet at the River Uruguay and march on Montevideo.'); return 'h_montevideo'; } return 'patria'; } },
  { id: 'h_concordia', akt: 0, typ: 'slag', hyp: true, namn: 'Concordia', datum: 'September 1865', ym: [1865, 9],
    till: function (S, g, x, not) { if (sg(g) && sg(S.res.uruguaiana)) { not.push('Both columns have won. They meet at the River Uruguay and march on Montevideo.'); return 'h_montevideo'; } return 'patria'; } },
  { id: 'h_montevideo', akt: 0, typ: 'slag', hyp: true, namn: 'Montevideo', datum: 'November 1865', ym: [1865, 11],
    till: function (S, g) { return sg(g) ? 'd_svard_1865' : 'patria'; } },
  { id: 'd_svard_1865', akt: 0, typ: 'dorr', slut: 'svard', ar: 1865, namn: 'Door: the Sword, 1865', kort: 'Montevideo falls. The allies give up before the war has had time to grow long.' },

  // ── Akt II: Invasionen ──
  { id: 'patria', akt: 1, typ: 'slag', hist: 'nederlag', namn: 'Paso de la Patria', datum: '16–23 April 1866', ym: [1866, 4], fore: ['corrales'],
    till: function () { return 'bellaco'; } },
  { id: 'bellaco', akt: 1, typ: 'slag', hist: 'taktisk', spel: 'slag', namn: 'Estero Bellaco', datum: '2 May 1866', ym: [1866, 5],
    till: function () { return 'tuyuti'; } },
  { id: 'tuyuti', akt: 1, typ: 'slag', hist: 'nederlag', spel: 'slag', namn: 'First Tuyutí', datum: '24 May 1866', ym: [1866, 5],
    efter: function (S, g, x, not) { if (g === 'lysande') not.push('Brilliant victory: the allied army wavers. Drive them into the river!'); },
    till: function (S, g) { return g === 'lysande' ? 'h_patria' : 'samtal_mitre'; } },
  { id: 'h_patria', akt: 1, typ: 'slag', hyp: true, spel: 'slag', namn: 'Drive them into the river', datum: 'late May 1866', ym: [1866, 5],
    till: function () { return 'samtal_mitre'; } },
  { id: 'samtal_mitre', akt: 1, typ: 'samtal', hist: 'taktisk', lageFri: true, spel: 'mitre', namn: 'Yataytí Corá: the talk with Mitre', datum: '12 September 1866', ym: [1866, 9], fore: ['yatayti', 'boqueron', 'curuzu'],
    kort: 'López invites the allied commander to peace talks between the lines. A good talk can open the way to peace with Argentina.',
    svar: 'Spelaren väljer mellan färdiga repliker och ett riktigt AI-samtal. Mitre har lovat sina allierade att inte sluta fred på egen hand. Målet är därför att få honom att vilja ha fred, inte att lova den. Vill han inte är samtalet misslyckat. Lovar han fred bryter han sitt ord, och då störtas han i en kupp som Brasilien och Coloradopartiet i Uruguay ligger bakom. Den nya regeringen viker aldrig, och diplomatin är förlorad om inte Bolivia, Peru, Chile och Ecuador alla går med. Hela idén står i docs/MITRE.md. Byggt.',
    utfall: [{ g: 'seger', t: 'A good talk' }, { g: 'taktisk', t: 'Friendly but fruitless', hist: true }, { g: 'nederlag', t: 'Too good a talk' }],
    efter: function (S, g, x, not) {
      var d = S.mom.samtal_mitre || {};
      if (sg(g)) { S.flag.samtal_bra = true; poang(S, 'dipl', 2, not, 'Mitre listened at Yataytí Corá'); }
      else if (g === 'nederlag') {
        S.flag.kupp = true;
        not.push('What if. Mitre gave you his word that Argentina would lay down its arms, and the word reached Rio before he did. Within a month Brazil and the Colorado party in Uruguay have helped his opponents to power in Buenos Aires.' + (d.flores ? ' Flores, whom you dressed down in the palm grove, was pulling the strings.' : ''));
        not.push('The new government was installed to carry the war through to the end, and it does not negotiate. Now only one way remains at the Table: to bring in Bolivia, Peru, Chile and Ecuador, all four.');
      }
    },
    till: function () { return 'curupayty'; } },
  { id: 'curupayty', akt: 1, typ: 'slag', hist: 'seger', spel: 'slag', namn: 'Curupayty', datum: '22 September 1866', ym: [1866, 9],
    till: function (S, g, x, not) {
      if (g === 'nederlag') return 'h_genombrott';
      if (g === 'lysande' || (S.flag.samtal_bra && sg(g))) return 'val_curupayty';
      not.push('López lets the victory run out into the sand, as in history. The army digs in.');
      return 'koleran';
    } },
  // Vad om linjen brast: antingen är kriget förlorat redan 1867, eller så reser sig folket
  { id: 'h_genombrott', akt: 1, typ: 'scen', hyp: true, namn: 'The line breaks', datum: 'September 1866', ym: [1866, 9],
    kort: 'What if Curupayty fell: the allies go through the entrenchments, and the road to Humaitá lies open.',
    text: function () { return ['What if. The entrenchments at Curupayty do not hold. The allies come over the parapet at dusk, and in a single afternoon the road to Humaitá lies open.', 'The army falls back northwards in disorder. In Asunción the lists of the fallen are read out on the church steps, and for the first time somebody says aloud what everyone is thinking.']; },
    tal: function () { return []; },
    till: function (S, g, x, not) {
      if (x.sp.folk >= T.resning) { not.push('The people have not forgotten who cared about them (People\'s support ' + x.sp.folk + '). Thousands gather in the square, and it is not the Marshal they are calling for.'); return 'resningen'; }
      not.push('Nobody rises. The people have no reason to believe that there is anything other than the Marshal (People\'s support ' + x.sp.folk + ' of ' + T.resning + ').'); return 'd_forlorat';
    } },
  { id: 'resningen', akt: 1, typ: 'samtal', hyp: true, lageFri: true, spel: 'duellen', variant: 'resning', namn: 'The rising', datum: 'January 1867', ym: [1867, 1],
    kort: 'The people stand in the square, and López has summoned you to the palace. Together with the movement you have a single chance to make him hand over power.',
    utfall: [{ g: 'seger', t: 'López hands over power' }, { g: 'nederlag', t: 'López does not yield' }],
    till: function (S, g, x, not) { if (sg(g)) return 'd_folket_1867'; not.push('López does not yield. The guards clear the square, and what is left of the army will not hold another month.'); return 'd_forlorat'; } },
  { id: 'd_folket_1867', akt: 1, typ: 'dorr', slut: 'folket', ar: 1867, namn: 'Door: the People, 1867', kort: 'López hands over power, and an elected government makes peace.' },
  { id: 'd_forlorat', akt: 1, typ: 'dorr', slut: 'historia', ar: 1867, tidigt: true, namn: 'Door: lost in 1867', kort: 'The allies stand in Asunción as early as 1867. The war is lost, three years earlier than in history.' },
  { id: 'val_curupayty', akt: 1, typ: 'val', namn: 'Pursue or negotiate?', datum: 'September 1866', ym: [1866, 9],
    kort: 'The allied army is shaken after Curupayty. What do you do with the victory?',
    text: ['The allied army is shaken after Curupayty, and in Buenos Aires the newspapers are crying out for peace. In history López did nothing with the victory.', 'What do you do?'],
    val: [
      { id: 'forfolj', text: 'Pursue: counter-attack on Curuzú', hjalp: 'Díaz attacks before Porto Alegre\'s corps has had time to recover.', till: 'h_curuzu', puls: ['svard', 1.0],
        krav: function (S) { return S.res.curupayty === 'lysande'; }, kravText: 'Requires a brilliant victory at Curupayty.' },
      { id: 'forhandla', text: 'Negotiate: a second conference with Mitre', hjalp: 'Try to take Argentina out of the war.', till: 'h_fred', puls: ['bordet', 1.0],
        krav: function (S) { return !!S.flag.samtal_bra && !S.flag.kupp && sg(S.res.curupayty); }, kravText: function (S) { return S.flag.kupp ? 'Mitre has been overthrown. The government in Buenos Aires does not negotiate.' : 'Requires a good talk at Yataytí Corá and victory at Curupayty.'; } },
      { id: 'vanta', text: 'Dig in and wait', hjalp: 'As in history.', till: 'koleran' }] },
  { id: 'h_curuzu', akt: 1, typ: 'slag', hyp: true, namn: 'The counter-attack on Curuzú', datum: 'October 1866', ym: [1866, 10],
    krav: { slag: 'teknik', n: T.svard1867, text: 'A victory here ends the war if you have saved Technology' },
    till: function (S, g, x, not) {
      if (!sg(g)) return 'koleran';
      if (x.sp.teknik >= T.svard1867) return 'd_svard_1867';
      not.push('Porto Alegre\'s corps is beaten, but without more guns the army cannot follow up all the way down to the river (Technology ' + x.sp.teknik + ' of ' + T.svard1867 + '). The war goes on.');
      return 'koleran';
    } },
  { id: 'd_svard_1867', akt: 1, typ: 'dorr', slut: 'svard', ar: 1867, namn: 'Door: the Sword, 1867', kort: 'The allied army breaks at the Paraná.' },
  { id: 'h_fred', akt: 1, typ: 'samtal', hyp: true, lageFri: true, spel: 'fred', namn: 'Peace with Argentina', datum: 'late 1866', ym: [1866, 12],
    kort: 'A second conference at Yataytí Corá. Mitre has rebellion in the provinces and a beaten army, and this time he has full powers to negotiate for Argentina alone. The question is what the peace may cost.',
    svar: 'En förhandling att spela, med tre saker att lägga på bordet: omstritt land som Misiones, fri sjöfart på floden, och att López själv avgår. Det tredje är det enda som säkert övertygar Mitre. Den som vill behålla López måste betala med land och flod, ha sparat mycket diplomati och förhandla nästan felfritt. Gratis blir freden aldrig. Det ska vara extremt svårt, en fjäder i hatten för den som vill vinna på alla sätt. Se docs/MITRE.md. Byggt.',
    utfall: [{ g: 'lysande', t: 'Peace, and López stays' }, { g: 'seger', t: 'Peace: López resigns' }, { g: 'nederlag', t: 'No peace' }],
    efter: function (S, g, x, not) {
      var d = S.mom.h_fred || {};
      if (sg(g)) S.flag.fred = { lopez: g !== 'lysande', land: d.land == null ? (g === 'lysande' ? 2 : 0) : d.land, flod: d.flod == null ? (g === 'lysande' ? 2 : 0) : d.flod };
      else { not.push('Mitre was willing, but you could not agree on the price. Argentina nevertheless wages the war half-heartedly after this.'); flyttaLage(S, 1, not, 'Argentina hesitates.'); }
    },
    till: function (S, g) { return sg(g) ? 'd_bord_1866' : 'koleran'; } },
  { id: 'd_bord_1866', akt: 1, typ: 'dorr', slut: 'bordet', ar: 1866, namn: 'Door: the Table, 1866', kort: 'Argentina makes peace, and Brazil stands alone.' },

  // ── Akt III: Humaitá ──
  { id: 'koleran', akt: 2, typ: 'moment', hist: 'taktisk', spel: 'kolera', namn: 'The cholera', datum: 'April 1867', ym: [1867, 4],
    svarBana: { spel: 'febrar', knapp: 'The hard level: the fevers ›', text: 'Three diseases at once. Whoever manages it teaches the camp to carry its sick, and there will be evacuation in the battles.' },
    kort: 'The cholera comes to the camps on both sides of the lines. Nobody knows why people are dying. Find the pattern before the camp empties.',
    svar: 'En deckare i lägret där mördaren är vattnet. Spelaren ska se mönstret i vilka tält som blir sjuka och hinner bara med ett par saker om dagen. Fältmedicin ger ledtrådarna tidigare, och betyget är hur många som överlever. Efteråt kan man skicka ett bud om vattnet över linjerna: Mitre blir välvilligare, de egna får högre motivation, eftersom de känner att de är de goda, och fiendens soldater förlorar 5, så att de träffar sämre. Den som tiger möter en uttunnad fiende i nästa slag. Vid sidan av finns en svår bana, febrarna: kolera, frossa och fläckfeber på en gång, som följer vattnet, marken och filtarna. Den som klarar den lär sig evakuering: i varje slag bärs den första trupp som bryts till fältsjukhuset och kommer tillbaka efter tre rundor med tre tiondelar av styrkan. Se docs/KOLERAN.md. Byggt.',
    efter: function (S, g, x, not) {
      var d = S.mom.koleran;
      if (sg(g)) poang(S, 'folk', 1, not, 'the camps stayed healthy');
      S.flag.vattnet = d ? !!d.lost : sg(g);
      if (d && d.evak) { S.flag.evak = 1; not.push('The stretcher-bearer teams from the fevers go with you into the field. In every battle the first unit that breaks is carried to the field hospital, and after three turns three out of ten are back in the ranks.'); }
      if (S.flag.vattnet) not.push('Capitana Gómez was right: it was the water. On the other side of the lines they are still dying, and nobody there knows why.');
    },
    till: function (S, g, x, not) { return S.flag.vattnet ? 'val_budet' : efterKoleran(S, x, not); } },
  { id: 'val_budet', akt: 2, typ: 'val', namn: 'The message across the lines', datum: 'May 1867', ym: [1867, 5],
    kort: 'You now know that it is the water. On the other side of the lines they are still dying.',
    text: ['You now know that it is the water. On the other side of the lines, five kilometres away, they carry out their dead every morning, and their doctors burn tar barrels against the bad air.', 'A rider with a white flag and a letter from Capitana Gómez would be enough. Do you send him?'],
    val: [
      { id: 'skicka', text: 'Send the message about the water', hjalp: 'It saves the enemy\'s soldiers. Consider what that does to them, and to your own.', till: function (S, x, not) { return efterKoleran(S, x, not); }, puls: ['folket', 0.8],
        gor: function (S, x, not) {
          S.flag.bud = true; motiv(S, 1, -5);
          not.push('The rider comes back with a basket of oranges and a short letter in Portuguese: thank you.');
          not.push('Motivation, our own +1: we help even the enemy, so we must be the good ones. The enemy −5: "They saved my best friend\'s life. Why should we shoot at them?" Their fire is less accurate in the battles to come.');
          poang(S, 'dipl', 1, not, 'Mitre does not forget the message about the water');
        } },
      { id: 'tig', text: 'Say nothing', hjalp: 'The cholera does the work for you. The enemy will be fewer in the next battle.', till: function (S, x, not) { return efterKoleran(S, x, not); }, puls: ['svard', 0.6],
        gor: function (S, x, not) { K.laga(S); S.tunn = 1; not.push('The cholera goes on raging on the other side. The enemy is fewer in the next battle, but those still standing fight at full strength.'); } }] },
  { id: 'h_bolivia', akt: 2, typ: 'slag', hyp: true, namn: 'Bolivia\'s army', datum: 'June 1867', ym: [1867, 6],
    efter: function (S, g, x, not) { if (sg(g)) poang(S, 'dipl', 1, not, 'Bolivia fights at your side'); },
    till: function () { return 'taltet'; } },
  { id: 'taltet', akt: 2, typ: 'scen', spel: 'talt', namn: 'The night in the tent', datum: 'September 1867', ym: [1867, 9],
    kort: 'The Englishman Gould has put forward a peace proposal, and tomorrow López is to answer. Tonight a candle burns in his tent.',
    text: ['In 1867 two strangers come through the lines. Washburn, the United States minister in Asunción, tries to mediate in March. In August comes Gould, secretary at the British legation in Buenos Aires, with a finished proposal: peace, and López leaves for Europe.', 'Tomorrow the Marshal is to answer. Tonight a lone candle burns in his tent, and the guard lets you in.'],
    svar: 'Natten innan López ska svara Gould får spelaren tala med honom i hans tält. Han går inte med på att lämna landet, och samtalet leder inte till något där och då. Vinsten är argument för demokratin till duellen i palatset, fler ju längre samtalet hålls vid liv. Ett stearinljus mäter tiden, och man lär sig hans motargument. Vägen till Bordet 1867 finns kvar vid sidan av. Se docs/MEDLARNA.md. Byggt.',
    efter: function (S, g, x, not) {
      K.laga(S); var d = S.mom.taltet, n0 = S.arg.length;
      if (d && d.arg) d.arg.forEach(function (a) { if (S.arg.indexOf(a) < 0) S.arg.push(a); });
      if (S.arg.length > n0) not.push('You carry with you ' + (S.arg.length - n0) + ' arguments from the night in the tent, and you know what he answers to them.');
    },
    till: function () { return 'medlarna'; } },
  { id: 'medlarna', akt: 2, typ: 'val', namn: 'The mediators', datum: '1867', ym: [1867, 9], fore: ['laguna'],
    kort: 'The morning after, López gives his answer to Gould. Everything hangs on the last point.',
    text: ['The morning after, López gives his answer to Gould. The allies can accept the terms. Everything hangs on the last point: that the Marshal leaves the country.', 'He intends to say no. The only thing that can change matters is that you have so many friends behind you that you can demand a different last point.'],
    val: [
      { id: 'spela', text: 'Put everything you have saved on the table', hjalp: 'With Lima, La Paz and Santiago behind you, you can demand a different last point.', till: 'd_bord_1867', puls: ['bordet', 1.2],
        krav: function (S, x) { return x.sp.dipl >= T.bord1867 && (!S.flag.kupp || x.allaFyra); },
        kravText: function (S, x) { return S.flag.kupp && !x.allaFyra ? 'After the coup in Buenos Aires it will do only if Bolivia, Peru, Chile and Ecuador all stand behind you.' : 'Requires Diplomacy ' + T.bord1867 + ' (you have ' + x.sp.dipl + ').'; } },
      { id: 'avsta', text: 'Decline', hjalp: 'As in history.', till: 'tuyuti2' }] },
  { id: 'd_bord_1867', akt: 2, typ: 'dorr', slut: 'bordet', ar: 1867, namn: 'Door: the Table, 1867', kort: 'With friends in the Andes Paraguay can make peace on its own terms.' },
  { id: 'tuyuti2', akt: 2, typ: 'slag', hist: 'taktisk', namn: 'Second Tuyutí', datum: '3 November 1867', ym: [1867, 11], fore: ['tatayiba'],
    till: function () { return 'humaita'; } },
  { id: 'humaita', akt: 2, typ: 'slag', hist: 'nederlag', spel: 'passagen', namn: 'The passage of Humaitá', datum: '19 February 1868', ym: [1868, 2],
    kort: 'On the night before 19 February six Brazilian ironclads head for the chain at Humaitá. You stand at the shore batteries.',
    svar: 'Ett eget moment, som strandkanonerna i resan nerför floden fast från andra hållet. Det är natt, kulorna studsar mot pansaret, och man försöker skjuta loss skeppen från varandra och hålla dem kvar framför kedjan. Betyget är hur många som kommer förbi. Se docs/HUMAITA.md. Byggt.',
    efter: function (S, g, x, not) {
      var d = S.mom.humaita || {};
      if (d.loss) { S.flag.loss = d.loss; not.push(d.loss === 1 ? 'A monitor that you shot adrift lies damaged and alone downstream.' : d.loss + ' monitors that you shot adrift lie damaged downstream.'); }
      if (g === 'lysande') not.push('The chain holds. No ironclad gets past Humaitá.');
      else if (g === 'seger') not.push('The chain almost holds. The few ships that slipped past do not venture far without the others.');
    },
    till: function (S, g) { return sg(g) ? 'h_kedjan' : 'kanoterna'; } },
  { id: 'h_kedjan', akt: 2, typ: 'slag', hyp: true, namn: 'The chain holds', datum: 'February 1868', ym: [1868, 2],
    efter: function (S, g, x, not) { if (sg(g)) poang(S, 'teknik', 1, not, 'The batteries of Humaitá still stand'); },
    till: function () { return 'kanoterna'; } },
  { id: 'kanoterna', akt: 2, typ: 'slag', hist: 'nederlag', spel: 'kanoter', namn: 'The canoes against the ironclads', datum: '2 March 1868', ym: [1868, 3],
    kort: 'On the night before 2 March canoes glide down the river, disguised as floating islands. At the paddles sit the river\'s own people.',
    svar: 'Ett eget moment. Flodens ursprungsfolk i kanoter, sämst beväpnade av alla, är de enda som klarar av Brasiliens mest avancerade skepp. De gör det för att de kan floden. Den som har forskat fram blockbågen får ett ljudlöst skjutmoment före äntringen. Se docs/HUMAITA.md. Byggt.',
    efter: function (S, g, x, not) {
      var d = S.mom.kanoterna || {};
      if (sg(g)) S.flag.pansar = d.monitor || (d.monitor == null && S.flag.loss) ? 'monitor' : 'lima';
      else if (g === 'taktisk') not.push(d.sankt ? 'The ship lies on the bottom of the river. She did not become yours, but she will never fire again.' : 'You took the deck but not the ship. The Brazilians sleep worse after this night.');
    },
    till: function (S, g) { return sg(g) ? 'h_pansar' : 'humaitas_fall'; } },
  { id: 'h_pansar', akt: 2, typ: 'slag', hyp: true, spel: 'pansar', namn: 'Second Riachuelo', datum: 'March 1868', ym: [1868, 3],
    kort: 'The Brazilians are coming to fetch the ship you took. In the bend at Humaitá armour meets armour, and this time you stand on the bridge yourself.',
    efter: function (S, g, x, not) { if (sg(g)) poang(S, 'teknik', 1, not, 'ironclads of our own'); },
    till: function () { return 'humaitas_fall'; } },
  { id: 'humaitas_fall', akt: 2, typ: 'slag', hist: 'taktisk', spel: 'festen', namn: 'The fall of Humaitá', datum: 'July–August 1868', ym: [1868, 8], fore: ['acayuaza'],
    kort: 'The fortress is starving and is to be evacuated in secret. On the Marshal\'s birthday an almost empty fortress must sound like a party.',
    svar: 'Ett reträttmoment: festen som inte finns. Spelaren får en nästan tom fästning att verka full, med eldar, musik och en och annan kanon, medan folket smyger ut över floden. Var och en som räddas är en mindre som håller elden vid liv. Det slutar stilla, när en brasiliansk fältpräst vädjar till de sista att ge sig. Se docs/HUMAITA.md. Byggt.',
    efter: function (S, g, x, not) {
      var d = S.mom.humaitas_fall;
      if (d && d.over != null) not.push(d.over + ' of ' + d.alla + ' got across the river before the bluff fell apart. ' + (d.fram >= d.over && d.over > 0 ? 'Everyone who got across made it through the marshes to the army.' : (d.fram ? d.fram + ' of them made it through the marshes to the army. ' : '') + 'The others gave themselves up on Isla Poí and were well looked after.'));
    },
    till: function () { return 'ytororo'; } },
  // ── Akt IV: Dezembrada ──
  { id: 'ytororo', akt: 3, typ: 'slag', hist: 'nederlag', spel: 'slag', namn: 'Ytororó', datum: '6 December 1868', ym: [1868, 12],
    efter: function (S, g, x, not) { if (sg(g)) not.push((S.flag.bron ? 'The line at the stream holds.' : 'The bridge holds.') + ' Caxias\'s army stands with its back to the river.'); },
    till: function (S, g) { return sg(g) ? 'h_villeta' : 'vandpunkten'; } },
  { id: 'h_villeta', akt: 3, typ: 'slag', hyp: true, spel: 'slag', namn: 'The trap at Villeta', datum: 'December 1868', ym: [1868, 12],
    krav: { slag: 'teknik', n: T.svard1868, text: 'A victory here ends the war if you have saved Technology' },
    till: function (S, g, x, not) {
      if (!sg(g)) return 'vandpunkten';
      if (x.sp.teknik >= T.svard1868) return 'd_svard_1868';
      not.push('Caxias\'s corps is hemmed in, but without artillery enough to force a surrender it fights its way out through the Chaco (Technology ' + x.sp.teknik + ' of ' + T.svard1868 + '). The war goes on.');
      return 'vandpunkten';
    } },
  { id: 'd_svard_1868', akt: 3, typ: 'dorr', slut: 'svard', ar: 1868, namn: 'Door: the Sword, 1868', kort: 'Caxias\'s corps is caught at Villeta.' },
  // Vändpunkten: efter Ytororó och Villeta finns ingen dörr kvar som leder till seger. Spelet säger det, och uppdraget byts: nu räknas det som finns kvar (K.KVAR).
  // Den 8 december 1868 flyttades huvudstaden till Piribebuy, och med den arkivet, statskassan och tryckpressen.
  { id: 'vandpunkten', akt: 3, typ: 'val', kvar: true, namn: 'The turning point', datum: '8 December 1868', ym: [1868, 12],
    kort: 'The war can no longer be won. Then there is another question: what will be left when it is over?',
    text: ['You have counted the battalions, and then counted them again. The war can no longer be won.', 'Then there is another question: what will be left when it is over? Everything you get away counts. It can grow but never shrink, however the battles go.',
      'Tonight the capital moves to Piribebuy. Three columns are going there through the dark, and you have a single escort to give away.'],
    svar: 'Ägaren spelade aldrig de slag i Panzer General som bara ledde till nederlag. Därför byter spelet uppdrag när kriget är förlorat: en mätare som bara kan stiga, i tre rader, och ett slut som beror på den. Den syns i högkvarteret från början. Byggt.',
    val: [
      { id: 'folk', text: 'The escort to the families', hjalp: 'Women, old people and wounded who have been walking since this morning.', till: 'avay', puls: ['folket', 0.8] },
      { id: 'press', text: 'The escort to the typesetters', hjalp: 'A printing press is only iron. These six men can make it speak.', till: 'avay', puls: ['folket', 0.8] },
      { id: 'arkiv', text: 'The escort to the archive', hjalp: 'The heaviest carts. In them lie borders, treaties and names.', till: 'avay', puls: ['bordet', 0.8] }] },
  { id: 'avay', akt: 3, typ: 'slag', hist: 'nederlag', spel: 'slag', namn: 'Avay', datum: '11 December 1868', ym: [1868, 12],
    svar: 'Slaget går inte att vinna i vanlig mening. Målet är att få ut så många som möjligt söderut, och varje tur som höjden hålls räknas också. Det kan se ut på två sätt: utan gevären från Cerrito slår flintlåsen klick i regnet, och då är det bäst att gå tidigt. Med dem går det att stanna och hålla anfallet nere med eld, så länge patronerna räcker. Byggt.',
    efter: function (S, g, x, not) { var d = S.mom && S.mom.avay; if (d && d.ute) not.push(d.ute.length ? 'Got away from Avay: ' + d.ute.join(', ') + '.' : 'Almost no one got away from Avay.'); delete S.flag.spencer; },
    till: function () { return 'lomas'; } },
  { id: 'lomas', akt: 3, typ: 'slag', hist: 'nederlag', spel: 'slag', namn: 'Lomas Valentinas', datum: '21–27 December 1868', ym: [1868, 12],
    svar: 'Förbanden som kom undan vid Avay står med i linjen, med den styrka de hade kvar, och lite till. Har de patroner kvar till gevären från Cerrito följer de med. Slaget har två stormningar, den 21 och den 27, och däremellan några dagar då spelaren hinner med två saker av fyra. Pojkarna från Cerro León nämns, för de fanns där, men de blir aldrig förband som spelaren flyttar. Byggt.',
    efter: function (S, g, x, not) { var d = S.mom && S.mom.lomas; if (d && d.val && d.val.indexOf('pojkar') >= 0) poang(S, 'folk', 1, not, 'the boys and the wounded reached Cerro León'); if (sg(g)) not.push('Headquarters holds. The allies will have to take Asunción street by street.'); },
    till: function (S, g) { return sg(g) ? 'h_asuncion' : 'val_lopez'; } },
  { id: 'h_asuncion', akt: 3, typ: 'slag', hyp: true, namn: 'The defence of Asunción', datum: 'January 1869', ym: [1869, 1],
    till: function () { return 'val_lopez'; } },
  { id: 'val_lopez', akt: 3, typ: 'val', namn: 'Follow López or stay?', datum: 'the turn of the year 1868–1869', ym: [1869, 1],
    kort: 'López rides for the mountains to build a new army from those who are left. Do you follow him?',
    text: ['At the turn of the year López rides east towards the mountains with a handful of horsemen, to build a new army from those who are left.', 'You must make up your mind tonight.'],
    val: [
      { id: 'folj', text: 'Follow him up into the mountains', hjalp: 'As in history. The war continues in the Cordillera.', till: 'caxias', puls: ['svard', 0.4] },
      { id: 'stanna', text: 'Stay with the people in Asunción', hjalp: 'What if: the network tries to end the war from within.', till: 'h_stanna', puls: ['folket', 1.2],
        krav: function (S, x) { return x.sp.folk >= T.folket; }, kravText: function (S, x) { return 'Requires People\'s support ' + T.folket + ' (you have ' + x.sp.folk + ').'; } }] },
  { id: 'h_stanna', akt: 3, typ: 'scen', hyp: true, status: 'utkast', namn: 'Stay with the people', datum: 'January 1869', ym: [1869, 1],
    kort: 'You do not ride after López. In Asunción are all those who have read the notes.',
    text: ['What if. You do not ride after López. In Asunción are the printer, the lieutenant who doubts and all those who have read the notes under the doors. They have been waiting for somebody to stay.', 'Before López leaves the plain he rides one last night to the empty palace to fetch what he does not want to leave behind. That is where you wait for him, with a sword and everything you have learnt.'],
    till: function () { return 'duellen'; } },
  { id: 'duellen', akt: 3, typ: 'samtal', hyp: true, lageFri: true, spel: 'duellen', namn: 'The duel in the palace', datum: 'January 1869', ym: [1869, 1],
    kort: 'A duel with swords and words against López: why is rule by the people the only way forward?',
    svar: 'Duell i Monkey Island-stil. Bra argument gör ingen till en bättre fäktare, men den som håller ut så länge att alla argument blir sagda vinner över de tre som står runt omkring. Byggt.',
    utfall: [{ g: 'seger', t: 'The arguments hold' }, { g: 'nederlag', t: 'López wins the duel of words' }],
    till: function (S, g, x, not) { if (sg(g)) return 'd_folket'; not.push('López has an answer to everything. You are taken in irons after him up into the mountains.'); return 'caxias'; } },
  { id: 'd_folket', akt: 3, typ: 'dorr', slut: 'folket', ar: 1869, namn: 'Door: the People', kort: 'The guards lower their weapons, and the people end the war.' },

  // ── Akt V: Cordilleran ──
  { id: 'caxias', akt: 4, typ: 'scen', status: 'utkast', namn: 'Caxias leaves', datum: 'January 1869', ym: [1869, 1],
    kort: 'The allies enter Asunción. Marshal Caxias considers the war won and goes home. The Emperor sees it differently.',
    text: ['January 1869. The allies enter an almost empty Asunción. Marshal Caxias, ill and tired of the war, considers it won: the army is beaten and the capital taken. He asks to be relieved of the command and goes home.', 'In Rio de Janeiro the Emperor sees it differently. The treaty says López must go, and López is alive. In April the Emperor\'s son-in-law, the Count of Eu, takes over the army.', 'Somewhere between the two men it is decided how the war is to end.'],
    till: function (S, g, x, not) { if (S.flag.brevet) return 'h_brevet'; return 'piribebuy'; } },
  { id: 'h_brevet', akt: 4, typ: 'scen', hyp: true, spel: 'kejsaren', namn: 'The Emperor listens', datum: 'March 1869', ym: [1869, 3],
    kort: 'What if the letter got through: the lists end up on the Emperor\'s table.',
    text: ['What if. The letter got through. In it lay the lists: the fallen, the sick, boys in uniforms too big for them, written down by Paraguayan officers who no longer believed in the war. Caxias laid them on the Emperor\'s table before he withdrew.', 'The Emperor gives way on one point. When López is caught the army is to go home. There will be no hunt through the mountains for what is left of a people.'],
    svar: 'Ett skrivbord, inte ett hov: bordet uppifrån i lampljus och av kejsaren bara händerna. Spelaren bläddrar i listorna, som handlar om det egna kriget, och sist kommer en pojkes namn, ålder och en för stor mössa. Pennan stryker en rad i ordern: jakten genom bergen. Omkring en minut, inga val. Byggt.',
    till: function () { return 'piribebuy'; } },
  { id: 'piribebuy', akt: 4, typ: 'slag', hist: 'nederlag', spel: 'slag', namn: 'Piribebuy', datum: '12 August 1869', ym: [1869, 8],
    svar: 'Ett räddningsslag. Staden går inte att hålla. Så länge kyrkan hålls står en ny vagn förspänd varje tur, sex sammanlagt, och spelaren bestämmer vad den ska lasta: människor, arkivet, tryckpressen eller marskalkens silver. Det som kommer ut räknas i det som finns kvar. Byggt.',
    efter: function (S, g, x, not) { var r = K.urPiribebuy(S), t = []; if (r.folk) t.push(r.folk === 1 ? 'one wagon of people' : r.folk + ' wagons of people'); if (r.arkiv) t.push(r.arkiv === 1 ? 'one load from the archive' : r.arkiv + ' loads from the archive'); if (r.press) t.push('the printing press'); if (r.silver) t.push('the marshal\'s silver'); not.push(t.length ? 'Out of Piribebuy: ' + t.join(', ') + '.' : 'Nothing got out of Piribebuy.'); },
    till: function (S, g, x, not) { if (S.flag.brevet) { not.push('Piribebuy has fallen, and López is seized on the road east. The army goes no further up into the mountains.'); return 'd_mildare'; } return 'acosta'; } },
  { id: 'd_mildare', akt: 4, typ: 'dorr', slut: 'mildare', ar: 1869, namn: 'Door: a milder ending', kort: 'The war is lost, but it ends in 1869. The battle of Acosta Ñu never takes place.' },
  { id: 'acosta', akt: 4, typ: 'scen', minne: true, spel: 'acosta', namn: 'Acosta Ñu', datum: '16 August 1869', ym: [1869, 8],
    kort: 'A moment of remembrance for the child soldiers and the old who were forced to fight and died.',
    text: ['16 August 1869. The plain at Acosta Ñu.', 'To give López time to get away, General Caballero draws up the rearguard against the whole allied army. What is left to draw up is mostly boys and old men. They hold out for a whole day.', 'In Paraguay 16 August is Children\'s Day.', 'This battle is not played. There is nothing to win here.'],
    svar: 'En enda stilla bild: slätten i gryningen, högt gräs, inga lik och inga kors. I gräset ligger en för stor mössa. Rojas och Bloom står långt borta med ryggen till och mössorna i handen, utan att säga något. Sist en rad om att barnens dag i Paraguay firas den 16 augusti till minne av dagen. Inga namn. Byggt.',
    till: function () { return 'cerro'; } },
  { id: 'cerro', akt: 4, typ: 'slag', hist: 'nederlag', namn: 'Cerro Corá', datum: '1 March 1870', ym: [1870, 3],
    efter: function (S, g, x, not) { if (sg(g)) not.push('The remnants of the army break out to the north.'); },
    till: function (S, g) { return sg(g) ? 'h_cerro' : 'd_historia'; } },
  { id: 'h_cerro', akt: 4, typ: 'slag', hyp: true, namn: 'The breakout', datum: 'March 1870', ym: [1870, 3],
    svar: 'Inget eget slut. Det förblir en variant av det historiska slutet, men får en egen kritbild: klassrummet med en tom bänk och dörren på glänt. Ingen fanfar. Byggt.',
    efter: function (S, g) { if (sg(g)) S.flag.exil = true; },
    till: function () { return 'd_historia'; } },
  { id: 'd_historia', akt: 4, typ: 'dorr', slut: 'historia', ar: 1870, namn: 'Door: the historical ending', kort: 'Cerro Corá, 1 March 1870. As it really went.' }
];
var NOD = {};
N.forEach(function (n, i) { n.ord = i; NOD[n.id] = n; });
K.NODER = N;
K.nod = function (id) { return NOD[id] || null; };

// ═════════ Sluten ═════════
K.SLUT = {
  svard: { namn: 'The Sword', rubrik: 'The military victory', tal: 'slut_militar', status: 'utkast' },
  bordet: { namn: 'The Table', rubrik: 'The diplomatic victory', tal: 'slut_diplomati', status: 'utkast' },
  folket: { namn: 'The People', rubrik: 'Democracy', tal: 'slut_demokrati', status: 'utkast' },
  mildare: { namn: 'A milder ending', rubrik: 'A milder ending', tal: 'slut_mildare', status: 'utkast' },
  historia: { namn: 'Historical ending', rubrik: 'As it really went', tal: 'slut_historia', talExil: 'slut_exil', status: 'utkast' },
  dolt: { namn: 'Hidden ending', rubrik: 'The hidden ending', tal: 'slut_dolt', status: 'utkast', svar: 'En kort spelbar scen i det tomma klassrummet: man får svampen och kritan, suddar och ritar vad man vill, och sedan läser lärarens röst talet. Nästa gång spelet startas står teckningen kvar på tavlan. Byggt.' }
};
K.SLUTORDNING = ['svard', 'bordet', 'folket', 'mildare', 'historia', 'dolt'];
K.doltOppet = function (sett) { return !!(sett && sett.svard && sett.bordet && sett.folket); };

// ═════════ Uppdragen som knackar på ═════════
// vid = de noder där uppdraget kan knacka på (när noden står på tur). axel = Pulsens väg.
K.UPPDRAG = [
  { id: 'templet', akt: 0, axel: 'svard', namn: 'The shaman and the temple', vid: ['corrientes', 'riachuelo'], status: 'klar', moment: 'askstenen', langd: 'about a quarter of an hour', svar: 'Ett äventyr i fem moment: floden, djungeln, lägret, templet och närstriden. El Pombero har åskstenen och byter den mot sake. Byggt.',
    kort: 'Across the Río Apa with caimans and piranhas, through the jungle, straight into a riflemen\'s camp, down into the temple and finally a close-combat fight. El Pombero has the Thunderstone, and he is thirsty.',
    besok: { titel: 'Tamói, an old payé', plats: 'Payé Arandú\'s old teacher, from the forests north of the Río Apa', figur: 'halmhatt', halsning: "Mba'éichapa, che ra'y.", halsningSv: 'How are you, my son? (Guaraní)',
      halsningEs: '¿Cómo estás, hijo mío?', textEs: 'Lejos hacia el norte, donde el río baja de la montaña, hay una casa de piedra más vieja que los españoles. Allí está la piedra del trueno de Tupã. Los que fueron a llevársela siguen allí, y no duermen. Pero quien lleve la piedra a casa lleva el trueno consigo. Y lleven algo fuerte para beber. No lo digo por mí.',
      text: 'Far to the north, where the river comes down out of the mountains, stands a house of stone that is older than the Spaniards. There lies Tupã\'s Thunderstone. Those who came to take it are still lying there, and they do not sleep. But whoever carries the stone home carries the thunder with him. And take something strong to drink. I do not say that for my own sake.',
      ja: 'Send the elite squad', nej: 'Not now' },
    lyckat: { text: 'Rojas comes back with a stone wrapped in a poncho and a look that does not invite questions. The gunners at Humaitá claim afterwards that the guns sound different.', fn: function (S, not) { S.flag.templet = true; poang(S, 'teknik', 1, not, 'Tupã\'s Thunderstone goes with the artillery'); } },
    misslyckat: { text: 'The patrol comes back without the stone and will not speak of what they saw. Tamói only nods, as if he had expected it.' } },
  { id: 'urquiza', akt: 0, axel: 'bordet', namn: 'Urquiza in Entre Ríos', vid: ['riachuelo', 'val_kolonn'], status: 'klar', moment: 'urquiza', langd: 'five to ten minutes', med: ['rojas'],
    dyrt: 'A few hundred rode home, and Rojas had to ride all night to get away.',
    kort: 'Behind the lines: get Urquiza\'s horsemen to refuse to march against Paraguay.',
    svar: 'Båda i en kedja: smyg mellan lägereldarna och tjuvlyssna vid tre av dem, sedan ett samtal med en gammal förman vid den sista, med det man har hört som argument. Upptäckt ger flykt till häst, utan strid. Färdiga svar. Det är Rojas som både lyssnar och sköter snacket: han är ful nog att sprida rykten, dra nödlögner och spela på alla psykologiska strängar. Byggt.',
    besok: { titel: 'A horseman from Entre Ríos', plats: 'Poncho, spurs and a letter sewn into the saddle', figur: 'hatt', halsning: 'Buenas noches, señor.', halsningSv: 'Good evening, señor.',
      text: 'General Urquiza has promised Mitre his cavalry, but the horsemen have promised nothing. They have fought against Buenos Aires all their lives, and now they are to die for Buenos Aires in a war against you. Send a few who can talk with them round the fires, and they will ride home instead.',
      ja: 'Send the elite squad', nej: 'Not now' },
    lyckat: { text: 'Three nights later the camp is half empty. The horsemen have ridden home in groups of ten and twenty, and no officer dares stop them.', fn: function (S, not) { S.flag.urquiza = true; poang(S, 'dipl', 1, not, 'Entre Ríos refuses to march'); not.push('The column you do not lead yourself at the River Uruguay will have an easier time.'); } },
    misslyckat: { text: 'The elite squad is recognised and has to ride for its life. Urquiza\'s horsemen march, discontented but in good order.' } },
  { id: 'pombero', akt: 1, axel: 'folket', namn: 'The night in the Chaco forest', vid: ['bellaco', 'tuyuti', 'samtal_mitre'], status: 'klar', moment: 'natten', langd: 'about five minutes', med: ['rojas'],
    dyrt: 'Rojas got his men home with him, but he does not sleep for several nights.',
    kort: 'A patrol loses its way and something in the dark whistles. El Pombero has his own rules.',
    svar: 'En kort berättelse med val och krypande skräck: visslingar, mörker, vilsenhet, så att man nästan ser sig om i rummet. Vissla tillbaka, håna eller lämna tobak, honung och caña. Offergåvan gör inte natten ofarlig, men den behöver inte bli splatter; närstriden får den som har brutit reglerna. Utgången räknas i kriget (folkets stöd). Byggt, utom närstriden för den som bryter reglerna: där slutar natten illa utan strid tills vidare.',
    besok: { titel: 'Corporal Ayala', plats: 'Pale, and he keeps looking over his shoulder', figur: 'kepi', halsning: 'Con permiso, señor.', halsningSv: 'With your permission, señor.',
      text: 'The patrol did not come back from the Chaco forest. We who stood guard heard only a whistle, long and low, and then nothing. The old ones say one should put out tobacco and caña and never whistle back. Lieutenant Rojas says he means to go in and fetch them.',
      ja: 'Let Rojas go in', nej: 'Not now' },
    lyckat: { text: 'Rojas finds the patrol at dawn, unharmed and very quiet. What happened in the forest he never tells, but since that night there is always a little tobacco on a stump outside the camp.', fn: function (S, not) { poang(S, 'folk', 1, not, 'the soldiers sleep more soundly'); } },
    misslyckat: { text: 'Rojas comes out of the forest alone, without his hat and with broken ribs. The patrol finds its own way home two days later. None of them will speak of it.' } },
  // Upproren i de argentinska provinserna kom efter Curupayty (Varelas proklamation är från december 1866)
  { id: 'pampan', akt: 1, axel: 'bordet', namn: 'Down to the pampa', vid: ['val_curupayty', 'koleran', 'medlarna'], status: 'klar', moment: 'pampan', langd: 'five to ten minutes', med: ['takeda', 'rojas'],
    dyrt: 'Varela held the field, but it cost too many horsemen, and Takeda came home with a bullet in his shoulder.',
    kort: 'Felipe Varela raises the provinces against Mitre and wants peace with Paraguay. Help him, and the peace will be easier to win.',
    svar: 'Ritt och sedan strid, ingen förhandling. I ritten får man tänka efter: hästarna kan inte jagas hur som helst, de behöver vatten och har en begränsad ork. Striden är lansar mot gevär, i skydd av dammet och medan fienden laddar om. Byggt.',
    besok: { titel: 'A montonero from Cuyo', plats: 'Dusty after weeks across the pampa, with a proclamation in his belt', figur: 'hatt', halsning: '¡Viva la Unión Americana!', halsningSv: 'Long live the American Union!',
      text: 'Colonel Felipe Varela is raising the provinces against Mitre. His proclamation says peace and friendship with Paraguay. But lances are not enough against rifles. Help us with people who know how to fight, and Mitre will have other things to think about than you.',
      ja: 'Send the elite squad south', nej: 'Not now' },
    lyckat: { text: 'The elite squad rides with the montoneros for six weeks. When they come back Mitre has had to pull regiments from the front, and in Buenos Aires the newspapers are talking of peace.', fn: function (S, not) { S.flag.varela = true; poang(S, 'dipl', 2, not, 'the provinces rise against the war'); } },
    misslyckat: { text: 'The rebellion is put down before the elite squad gets there. They turn at the river and ride home with nothing done.' } },
  { id: 'lappar', akt: 2, axel: 'folket', namn: 'The slips of paper', vid: ['koleran', 'medlarna', 'tuyuti2', 'humaita'], status: 'klar', moment: 'lappar', langd: 'about a quarter of an hour', med: ['gomez', 'rojas'],
    dyrt: 'Two out of three are left, and it has cost nights that nobody had.',
    kort: 'Notes under doors and a printing press in a cellar: the movement in Asunción takes shape.',
    svar: 'Peka-och-klicka i tre korta kapitel (tryckpressen i källaren, torget och porten vid palatset), fem till tio minuter var. I varje kapitel lär man känna och hjälper en människa; de tre står sedan runt omkring i duellen. Argumenten hittas här, och fler kan fås vid andra tillfällen, framför allt natten i tältet. Byggt, men kapitlen är kortare än fem minuter var.',
    besok: { titel: 'A note under the door', plats: 'Cheap paper, and ink that has run', figur: 'kuvert', halsning: 'Tonight. Behind the printing house. Come alone.',
      text: 'Somebody has begun to leave notes in Asunción: under doors, in hymn books, in the pocket of a uniform hanging out to dry. They ask questions that nobody dares ask aloud. This one is the first that is addressed to you.',
      ja: 'Go there', nej: 'Burn the note' },
    lyckat: { text: 'Behind the printing house seven people and a lantern are waiting. Nobody gives their name. When you leave you have been given three arguments, two addresses and a feeling that this is bigger than you thought.', spelat: 'A printer, a woman in the square and a lieutenant at the gate. None of them knows what the others are called.',
      fn: function (S, not, data) { K.laga(S); S.flag.lappar = true; poang(S, 'folk', 2, not, 'the network in Asunción takes shape'); var n0 = S.arg.length; ((data && data.hjalpta) || ['tidningen', 'folket', 'soldater']).forEach(function (a) { if (S.arg.indexOf(a) < 0) S.arg.push(a); }); if (S.arg.length > n0) not.push('You carry with you ' + (S.arg.length - n0) + ' arguments from those you helped.'); } },
    misslyckat: { text: 'Somebody has warned the police. You see the lanterns in time and walk past as if you were on your way somewhere else. The notes stop coming for a while.' } },
  { id: 'krut', akt: 2, axel: 'svard', namn: 'The powder store at Tuyutí', vid: ['medlarna', 'tuyuti2'], status: 'klar', moment: 'krut', langd: 'five to ten minutes', med: ['villalba', 'bloom', 'takeda'],
    dyrt: 'The store went up, but Villalba\'s shot woke the camp.',
    kort: 'Steal into the allied camp and blow up the store the night before the attack.',
    svar: 'Tidspussel med ett enda skott: spana på vakternas ronder i kikaren, ge var och en av de fyra en väg och ett klockslag, se planen rulla, och Villalba har en kula om något går snett. Det ska förklaras väl, så att ingen undrar vad man ska göra: man får tid att titta och läsa innan något sätter igång. Byggt.',
    besok: { titel: 'Cabo Elena Villalba', plats: 'The sharpshooter has lain three days and nights in the grass in front of the allied lines', figur: 'hatt', halsning: 'Mi señor.', halsningSv: 'Sir.',
      text: 'I have counted the wagons. All their powder lies in one and the same store in the middle of the camp at Tuyutí, and the guards change at midnight. Give me four men and a dark night, and General Barrios will attack a camp without powder.',
      ja: 'Give her the night', nej: 'Not now' },
    lyckat: { text: 'The blast is heard all the way to Humaitá. When Barrios attacks at dawn half the allied artillery stands without powder.', fn: function (S, not) { S.flag.krut = true; poang(S, 'teknik', 1, not, 'the allied powder is gone'); flyttaLage(S, 1, not, 'The camp at Tuyutí stands without powder.'); } },
    misslyckat: { text: 'A guard coughs at the wrong moment. Villalba gets everyone home, but the store still stands.' } },
  { id: 'cerrito', akt: 2, axel: 'svard', namn: 'The raid on Cerrito', vid: ['kanoterna', 'humaitas_fall'], status: 'klar', moment: 'cerrito', langd: 'about ten minutes', med: ['takeda', 'rojas', 'bloom'],
    dyrt: 'The crates came home, but not all of them, and someone had to pay for it.',
    kort: 'Sneak ashore on the island where the rivers meet and carry off as many repeating rifles as the canoes can take.',
    svar: 'Vad om. Ön tas aldrig och blockaden består. Takeda smyger och slår ut rätt vakter: fyra ropar till varandra, och bara en av dem går att ersätta. Sedan bär kanotfolket lådor medan spelaren säger ner och upp, väljer gevär eller patroner och bestämmer när det är nog. Sist en flykt i kanot, där varje låda gör dem långsammare. Gevären används vid Avay. Cerrito var Brasiliens bas från 1866, med arsenal, varv, kyrka och sjukstuga, och Spencers karbiner fanns i den brasilianska armén. Att de låg just där är påhittat. Byggt.',
    besok: { titel: 'Doña Jacinta', plats: 'A sutler from Corrientes. She sells tobacco to anyone who can pay', figur: 'sjal', halsning: 'Buenas noches, señor.', halsningSv: 'Good evening, señor.',
      text: 'I sell tobacco on Cerrito, the island where the two rivers meet. Last week they carried crates from Boston ashore. Carbines that load from the breech, with seven rounds in the magazine and cartridges of metal. The guards are tired boys who call to each other to keep from falling asleep. You will never take the island. But on a dark night the storehouse is not so far from the reeds.',
      ja: 'Send the elite squad', nej: 'Not now' },
    lyckat: { text: 'At dawn the canoe people carry crates through the reeds. Bloom breaks open the first one and loads, aims at a palm and fires seven times without reloading. Nobody says anything for a while.', spelat: 'The crates are home. Bloom fires seven rounds at a palm without reloading, and nobody says anything for a while.',
      fn: function (S, not, data) { var d = data && data.forband ? data : { forband: 2, skott: 4 }; S.flag.spencer = { n: Math.max(1, Math.min(3, d.forband)), skott: Math.max(1, Math.min(8, d.skott)) }; not.push((S.flag.spencer.n === 1 ? 'One battalion' : S.flag.spencer.n === 2 ? 'Two battalions' : 'Three battalions') + ' can have repeating rifles. The cartridges will last for a single battle, and new ones cannot be made in Paraguay. General Caballero locks them away. He means to wait until it rains.'); } },
    misslyckat: { text: 'The canoes come home empty. Doña Jacinta shrugs and says that at least the tobacco is dry.' } },
  { id: 'bron', akt: 3, axel: 'svard', namn: 'The bridge at Ytororó', vid: ['ytororo'], status: 'klar', moment: 'bron', langd: 'a few minutes', med: ['bloom'],
    dyrt: 'Bloom stood too close when it went off.',
    kort: 'Mine the bridge before Caxias\'s corps gets across.',
    svar: 'Ja, ett val i sista stund. Laddningarna läggs på natten; på morgonen ser man Caxias soldater komma med stubintråden i handen. Spräng i rätt ögonblick och kåren delas, eller låt bron stå så hinner fler av de egna hem (folkets stöd). Inget val är fel, och man får inte veta vad det andra hade gett. Byggt.',
    besok: { titel: 'Captain Medina, the engineers', plats: 'With mud up to his knees and a powder keg under his arm', figur: 'kepi', halsning: 'Señor.', halsningSv: 'Señor.',
      text: 'Caxias has gone round us through the Chaco, landed behind us and is coming from the north. There is a single bridge across the Ytororó stream. Give me one night, and I will mine it. If we blow it at the right moment his corps stands divided, one half on each side.',
      ja: 'Mine the bridge', nej: 'Not now' },
    lyckat: { text: 'The charges are in place before dawn, dry and well hidden.', spelat: 'It turned out as you chose at the stream.',
      fn: function (S, not, data) { if (data && data.star) { S.flag.bron_star = true; poang(S, 'folk', 1, not, 'the people from the villages got across the bridge'); } else { S.flag.bron = true; flyttaLage(S, 1, not, 'The bridge at Ytororó has been blown.'); } } },
    misslyckat: { text: 'The rain comes before the fuse. The powder is wet when the Brazilians reach the bridge.' } },
  { id: 'typen', akt: 3, axel: 'folket', namn: 'The shady character in the harbour', vid: ['avay', 'lomas', 'val_lopez'], status: 'klar', moment: 'typen', langd: 'about five minutes', med: ['rojas'],
    dyrt: 'One of the names was wrong, and Rojas got a bullet through his coat sleeve on the way out.',
    kort: 'He knows where López sleeps and which guards have doubts. He wants paying in yerba and lies about most things.',
    svar: 'Ja på båda. Ett samtal där man måste skilja lögn från sanning, med påståenden som går att pröva mot vad man själv har varit med om i kriget. Varje fråga kostar en säck yerba som annars hade gått till soldaterna. Rojas sköter snacket. Byggt.',
    besok: { titel: 'A man who calls himself Don Nadie', plats: 'The harbour at Asunción. He smells of caña and expensive shaving water', figur: 'cylinder', halsning: 'Psst. Amigo.', halsningSv: 'Psst. My friend.',
      text: 'I know things. I know where the Marshal sleeps, which guards have stopped believing and who carries the keys to the palace. I lie about most things, but not about this. My price is yerba. A lot of yerba.',
      ja: 'Pay him', nej: 'Leave him standing' },
    lyckat: { text: 'Half of what he says is invention. The other half is three names in the palace guard, and all three are right.', fn: function (S, not) { S.flag.typen = true; poang(S, 'folk', 2, not, 'three names in the palace guard'); } },
    misslyckat: { text: 'He takes the yerba and disappears on the morning boat. The names he gave you belong to two dead men and a horse.' } },
  { id: 'brevet', akt: 4, axel: 'bordet', namn: 'The letter to Caxias', vid: ['caxias'], status: 'klar', moment: 'brevet', langd: 'about five minutes', med: ['gomez'],
    dyrt: 'The letter arrived, but it had been read on the way, and Gómez had to answer for it.',
    kort: 'Smuggle in proof that the army is beaten, so that Caxias stands stronger against the Emperor, who wants to go on.',
    svar: 'Ett pussel om tillit: vid varje led två möjliga bärare att iaktta en stund innan man väljer, och ett fel val märks först längre fram. Kapten Gómez bär det första ledet; hennes ärlighet är en styrka. Det får vara svårt, men ledtrådarna ska räcka för den som tittar noga. Byggt.',
    besok: { titel: 'Lieutenant Ocampos', plats: 'He has ridden all night', figur: 'kepi', halsning: '¿Puedo hablar con franqueza?', halsningSv: 'May I speak freely?',
      text: 'They say Marshal Caxias wants to go home, and that the Emperor wants to go on until nobody is left standing. I have lists: the fallen, the sick, boys in uniforms too big for them. If those lists reach Caxias before he leaves he can lay them on the Emperor\'s table. Somebody must carry them through the lines.',
      ja: 'Send the elite squad with the letter', nej: 'Not now' },
    lyckat: { text: 'The letter changes hands four times: a washerwoman, a chaplain, an adjutant who pretends not to see. The fifth hand is the Marshal\'s.', fn: function (S, not) { S.flag.brevet = true; not.push('The letter has reached Caxias.'); } },
    misslyckat: { text: 'The courier is seized at the third picket. The lists end up in a drawer belonging to an officer who never reads them.' } },
  { id: 'sjukhuset', akt: 4, axel: 'folket', namn: 'The hospital at Piribebuy', vid: ['piribebuy'], status: 'klar', moment: 'sjukhuset', langd: 'about ten minutes',
    kort: 'Rojas and Bloom bring out the wounded before the town is stormed. Bloom carries a small child, jaw clenched, with a tear in the corner of his eye.',
    svar: 'Gómez plåstrar om barnen i ett minispel med bandage, där den som är tyst behöver hjälp först. Bloom och Takeda bär. Villalba rasar i köket och bryter ihop i Blooms famn, och sedan lyfter hon upp flickan i hörnet. Hon bär också ut en sårad brasiliansk fånge. Vid dörren ställer sig Rojas framför en brasiliansk förtrupp, som släpper förbi dem och ljuger för sitt befäl att sjukhuset var tomt. I det mildare slutet står flickan på perrongen. Styrningen på bakvägen, att spelaren håller kvar under omfamningen och fångens replik vid dörren är Claudes val och kan ändras. Se docs/SJUKHUSET.md. Byggt.',
    besok: { titel: 'Doña Isabel', plats: 'The hospital at Piribebuy. The guns can already be heard from the west', figur: 'sjal', halsning: 'Con todo respeto, señor.', halsningSv: 'With all respect, señor.',
      text: 'Hundreds of wounded and sick are lying here, and the town will not hold another day. I have stretchers but no bearers, and a back road that turns to mud when it rains. I am not asking for soldiers who can fight. I am asking for a few who can carry.',
      ja: 'Send Rojas and Bloom', nej: 'There is no time' },
    lyckat: { text: 'No fighting, no music. Only the rain, the footsteps in the mud and the guns coming closer. Rojas goes first and shows the way. Bloom carries a small child in the hands that have broken spines, jaw clenched, with a tear in the corner of his eye that everyone pretends not to see. When the last stretcher is over the ridge he stays standing for a while with empty hands.', spelat: 'Before dawn the last cart is over the ridge. In Piribebuy a long barn with a thatched roof stands empty.', fn: function (S, not) { S.flag.sjukhus = true; poang(S, 'folk', 1, not, 'nobody was left in the hospital'); } },
    misslyckat: { text: 'They manage to carry out most of them. Not all. Bloom says nothing on the way back, and nobody asks.' } }
];
// Elitstyrkan. Alla fem är alltid med; uppdragets "med" är de som bär det och får erfarenheten.
K.ELIT = { rojas: 'Teniente Rojas', villalba: 'Cabo Villalba', bloom: 'Sargento Bloom', gomez: 'Capitana Gómez', takeda: 'Takeda' };
// Personliga föremål från omvägar. De hjälper i ett senare uppdrag.
K.SAKER = {
  kikare: { namn: 'The foreman\'s spyglass', agare: 'villalba', hjalper: 'krut', text: 'A brass spyglass from Entre Ríos. Through it the guards\' rounds at the powder store can be seen from the very start.' },
  yerba: { namn: 'Three sacks of yerba from Cuyo', agare: 'rojas', hjalper: 'typen', text: 'Varela\'s people sent them along. The first three questions to the character in the harbour do not cost the soldiers\' yerba.' },
  stubin: { namn: 'A coil of English fuse', agare: 'bloom', hjalper: 'bron', text: 'Taken from the store at Tuyutí. It burns evenly, so the moment at the bridge is easier to hit.' },
  sigill: { namn: 'The printer\'s seal', agare: 'gomez', hjalper: 'brevet', text: 'A small lead seal from the cellar in Asunción. Whoever recognises it is a friend: one of the carriers can be tested.' },
  tobak: { namn: 'A pouch of black tobacco', agare: 'rojas', hjalper: 'pombero', text: 'From the campfire in Entre Ríos. Good to have if one meets somebody who smokes in the dark.' }
};
var UPP = {};
K.UPPDRAG.forEach(function (u) { UPP[u.id] = u; });
K.uppdrag = function (id) { return UPP[id] || null; };

// Frågor som gäller hela spelet och inte en enskild nod
K.FRAGOR = [
  { svar: 'Dörrarnas svårighet: lagom svårt tills vidare. En uppmärksam spelare bör lyckas första gången ungefär: det mildare slutet 1869 en av tre, folket eller svärdet de sena åren en av tio, bordet 1866 en av tjugo, svärdet 1865 en av tjugo. Trösklarna är inte omräknade än och behöver speltestas av människor.' },
  { svar: 'Sparade poäng i slagen: ja. De poäng som annars räknas mot en dörr får läggas på ett slag för att göra det lättare, och räknas sedan inte längre mot dörren. Forskade tekniker i teknikträdet förbrukas inte, de finns kvar. Byggt: varje poäng ger 10 prestige, högst tre per slag.' },
  { svar: 'Storkartan finns kvar som överblick. Chile, Bolivia, Peru och Ecuador skiftar färg efter hur de står gentemot Paraguay och gentemot alliansen, så att man snabbt ser var diplomatin behöver resurser. Varje land som allierad kan ge olika fördelar, för något kanske trupper. Byggt: Bolivia ger trupper, Peru teknik, Chile prestige i slagen och Ecuador diplomati.' },
  { svar: 'Den nya diplomatin (AI-samtal i flera rundor) kommer in när Bordet får besök: man förhandlar själv med ett land och skickar sändebud till de andra, och resultatet syns som färger på storkartan. Samtalet med Mitre och Medlarna förblir egna stunder. Byggt, med färdiga repliker eller fritt samtal med AI.' },
  { svar: 'Elituppdragen får början, mål och ett av tre slut: lyckat, lyckat men dyrt (någon är skadad och svagare nästa gång) eller misslyckat (kriget går vidare). Ett moment får göras om men drar ner resultatet till dyrt. Alla i styrkan är alltid med, eftersom brevet till Caxias och sjukhuset behöver dem. Omvägar, extra tält och utforskande kan ge fler strider med erfarenhetspoäng som höjer färdigheterna, och personliga föremål som hjälper i senare uppdrag. Byggt.' },
  { svar: 'Knappen Hoppa över finns kvar för spelarna men måste förtjänas: den visas efter tre misslyckanden och ger det sämsta resultatet utan belöning. Ett moment man redan klarat får hoppas över fritt. Medan vi bygger finns den alltid. Byggt, och styrs av K.BYGGE i ft_krig.js.' },
  { svar: 'Det äldre slagläget (slag.html) och den äldre diplomatisidan städas bort när ersättarna fungerar och har provats. Först ska hela spelet bli ett. Om någon del senare är värd att bryta ut till något eget är en senare fråga. Inte gjort.' },
  { svar: 'Ett förlorat slag vid Curupayty öppnar en egen gren med två vägar. Antingen rycker fienden fram mycket snabbt och kriget är förlorat redan 1867. Eller, om man har brytt sig om folket och samlat Folkets stöd, reser sig folket, och tillsammans med demokratirörelsen får man chansen att övertyga López att lämna ifrån sig makten. Byggt: Linjen brister, Resningen och två nya dörrar.' },
  { svar: 'Besökarna och uppdragsgivarna får röster: spanska med svensk text, och de skrivs in i röstmanuset. Shamanen talar guaraní, med svensk text och spansk text under. Byggt för uppdragsgivarna, samtalen, duellen och momentens inledningar. Pulsens besökare är inte inspelade än.' },
  { svar: 'Omspel: spelet ska vara svårt, så ett slag får ett enda försök. Sparfunktionen tas upp senare: hård men rättvis, så att man vill spela vidare även efter en förlust och inte avinstallerar i ilska. Byggt så långt: ett försök per slag på kartan. Sparningen är byggd: man får spara, under vilket namn som helst och hur många gånger som helst, när ett elituppdrag har tagit slut och före ett slag om lägret är väl lagt. Annars inte.' }
];

// ═════════ Tillståndet ═════════
K.nytt = function () {
  return { v: 1, pos: 'prolog', steg: 0, logg: [], res: {}, val: {}, flag: {}, upp: {}, bonus: { teknik: 0, dipl: 0, folk: 0 }, lage: 0, slut: null, senast: [], rapp: {}, mot: { egen: 0, fiende: 0 }, arg: [], mom: {}, tunn: 0, fors: {}, insats: {}, elit: { xp: {}, saker: [], skadad: null } };
};
// ext = det som kommer utifrån: Pulsens steg, forskning och fördrag.
// { svard, bordet, folket, ordning: [axlar], tekKrig, tekFolk, fordrag, bolivia }
K.sparat = function (S, ext) {
  ext = ext || {};
  return {
    teknik: (ext.svard || 0) + S.bonus.teknik + Math.min(4, ext.tekKrig || 0) + (ext.allierade && ext.allierade.peru ? 1 : 0),
    dipl: (ext.bordet || 0) + S.bonus.dipl + 2 * Math.min(3, ext.fordrag || 0) + (ext.allierade && ext.allierade.ecuador ? 1 : 0),
    folk: (ext.folket || 0) + S.bonus.folk + Math.min(2, Math.floor((ext.tekFolk || 0) / 2))
  };
};
K.laga = function (S) { if (!S.mot) S.mot = { egen: 0, fiende: 0 }; if (!S.arg) S.arg = []; if (!S.mom) S.mom = {}; if (!S.tunn) S.tunn = 0; if (!S.rapp) S.rapp = {}; if (!S.fors) S.fors = {}; if (!S.insats) S.insats = {}; if (!S.elit) S.elit = { xp: {}, saker: [], skadad: null }; return S; };
function xav(S, ext) { ext = ext || {}; return { sp: K.sparat(S, ext), bolivia: !!ext.bolivia, allaFyra: !!ext.allaFyra, ordning: ext.ordning || [] }; }
K.nu = function (S) { return NOD[S.pos]; };
K.status = function (n) {
  if (n.status) return n.status;
  if (n.typ === 'slag' || n.typ === 'moment') return n.spel ? 'klar' : 'skiss';
  return 'klar';
};
K.spelbar = function (n) { return !!n.spel; };
// De utfall spelaren kan välja mellan när en nod avgörs utan att spelas
K.utfall = function (n) {
  if (n.utfall) return n.utfall;
  return ['lysande', 'seger', 'taktisk', 'nederlag'].map(function (g) { return { g: g, t: K.GRAD[g], hist: n.hist === g }; });
};
K.alternativ = function (S, ext) {
  var n = K.nu(S), x = xav(S, ext);
  if (!n || n.typ !== 'val') return [];
  return n.val.map(function (v) {
    var oppen = !v.krav || !!v.krav(S, x);
    return { id: v.id, text: v.text, hjalp: v.hjalp, oppen: oppen, krav: oppen || !v.kravText ? '' : (typeof v.kravText === 'function' ? v.kravText(S, x) : v.kravText) };
  });
};
// Vad noden kräver av sparade poäng för att en seger ska öppna dörren (visas i förväg)
K.kravNu = function (S, ext) {
  var n = K.nu(S); if (!n || !n.krav) return null;
  var sp = K.sparat(S, ext);
  return { text: n.krav.text + ' ' + n.krav.n + ' (you have ' + sp[n.krav.slag] + ').', ok: sp[n.krav.slag] >= n.krav.n };
};
function ga(S, id) {
  var m = NOD[id]; if (!m) throw new Error('Unknown node: ' + id);
  S.pos = id;
  if (m.typ === 'dorr') S.slut = { typ: m.slut, ar: m.ar, dorr: id, exil: m.slut === 'historia' && !!S.flag.exil, sjukhus: !!S.flag.sjukhus, tidigt: !!m.tidigt };
}
// Avgör noden som står på tur. grad = betyget (slag, moment, samtal) eller null (scen).
K.avgor = function (S, grad, ext) {
  var n = K.nu(S), not = [];
  if (!n || S.slut) return not;
  var kvar0 = S.kvar0 || K.kvar(S); delete S.kvar0;      // S.kvar0: hur det stod innan momentet rapporterade det som kom undan
  if (n.typ === 'val' || n.typ === 'dorr') throw new Error('The node ' + n.id + ' is not decided by a grade');
  if (n.typ === 'scen') grad = null;
  else if (!(grad in RANG)) throw new Error('Unknown grade: ' + grad);
  if (grad && n.typ === 'slag' && S.tunn) S.tunn = 0;
  if (grad) {
    S.res[n.id] = grad;
    if (!n.lageFri) {
      if (n.hyp) { if (sg(grad)) flyttaLage(S, 1, not, 'A battle that never took place, and you won it.'); }
      else if (n.hist) {
        var d = RANG[grad] - RANG[n.hist];
        if (d > 0) flyttaLage(S, 1, not, 'It went better than in history.');
        else if (d < 0) flyttaLage(S, -1, not, 'It went worse than in history.');
      }
    }
  }
  if (n.efter) n.efter(S, grad, xav(S, ext), not);
  nyttKvar(S, kvar0, not);
  S.andring = K.nyAndring(S, n.id, grad);
  var till = n.till(S, grad, xav(S, ext), not);
  S.logg.push({ id: n.id, grad: grad, not: not.slice() });
  S.steg++; delete S.rapp[n.id];
  ga(S, till);
  S.senast = not;
  return not;
};
// ═════════ Det du har ändrat ═════════
// Varje rad är något som gick annorlunda än i verkligheten, och vad det gör med slagen som kommer. nod är uppdraget som avgjorde
// saken, uteblev är det som sägs när det blev som i historien. slag: vilka fiendeförband som fattas i ett senare slag (ft_regler.js,
// opt.bort) och raden som står i genomgången. Kartan läser samma lista (K.andrat) och flyttar styrkorna (ft_lagekarta.js).
function pansarnamn(S) { return S.flag.pansar === 'monitor' ? 'monitorn' : 'Lima Barros'; }
K.pansarnamn = pansarnamn;
// Blancos frivilliga (typen inf_ub i ft_regler.js), samma förband i båda slagen
var PAYSANDU = 'Voluntarios de Paysandú';
// Skeppen som kommer till Paso de la Patria: Tacuarí om hon flyter, och ett taget skepp om det finns något (S.mom.h_goya, skrivet av ft_sjoslag_ui.js).
// Utan uppgifter, när slaget hoppades över eller vanns före det här fanns, kommer två av Paraguays egna.
K.skeppVidPatria = function (S) {
  var d = (S.mom && S.mom.h_goya) || {}, egna = d.egna && d.egna.length ? d.egna.slice() : ['Tacuarí', 'Ygureí'], tagna = (d.tagna || []).slice(), i = egna.indexOf('Tacuarí');
  if (i > 0) { egna.splice(i, 1); egna.unshift('Tacuarí'); }
  return egna.map(function (n) { return ['vap_py', n]; }).slice(0, 1).concat(tagna.map(function (n) { return ['tag_py', n]; }), egna.slice(1).map(function (n) { return ['vap_py', n]; })).slice(0, 2);
};
// slag: bort = fiendeförband som fattas, till = egna som står med från början, mer(S) = { bort, senare, strand, rad } som beror på hur det gick: senare är egna som kommer under slaget, strand slår på fiendens svar (scen.strand)
K.ANDRAT = [
  { id: 'blancos', nod: 'h_paysandu', krav: function (S) { return !!S.flag.blancos; }, namn: 'The Blancos still govern in Montevideo',
    text: 'Paysandú was relieved. Flores never came to power, and the civil war in Uruguay is not over.',
    framat: ['Flores must leave men at home. At Estero Bellaco two of his three battalions are missing, and at Tuyutí one of two.', 'Volunteers from Paysandú fight in your ranks at Estero Bellaco and Tuyutí. Then they go home: Flores still has men there.', 'The column you do not lead on the Uruguay river faces a weaker enemy.'],
    uteblev: { namn: 'Flores took power in Uruguay', text: 'It went as it did in reality. A year later his division stands foremost at Estero Bellaco, with all three battalions.' },
    slag: { bellaco: { bort: ['24 de Abril', 'Libertad'], till: [['inf_ub', PAYSANDU, 10, 1, { str: 6, exp: 100 }]], text: 'The Blancos govern in Montevideo: Flores has had to leave two battalions at home, and volunteers from Paysandú stand in your ranks.' },
      tuyuti: { bort: ['24 de Abril'], till: [['inf_ub', PAYSANDU, 9, 1, { str: 6, exp: 100, kol: 'Díaz' }]], text: 'The Blancos govern in Montevideo: one of Flores\'s battalions is missing, and volunteers from Paysandú march with Díaz\'s column.' } } },
  { id: 'floden', nod: 'riachuelo', krav: function (S) { return !!S.flag.floden; }, namn: 'The river Paraná is yours',
    text: 'Brazil\'s squadron is beaten, and the blockade will have to wait. But the weapons from Europe still do not get through: down at the river mouth the enemy holds the island of Martín García.',
    framat: ['The fleet heads for Goya, and the ships you took sail with it under your flag.', 'Brazil must build a new fleet. At Curupayty you face two ironclads instead of three, and at Paso de la Patria a gunboat is missing.'],
    uteblev: { namn: 'The blockade closes', text: 'It went as it did in reality. No weapons reach the country that way, and at Curupayty all three ironclads are on the river.' },
    slag: { curupayty: { bort: ['Barroso'], text: 'The victory at Riachuelo: the ironclad Barroso has to stay and guard Buenos Aires.' },
      h_patria: { bort: ['Araguari'], text: 'The victory at Riachuelo: one of the gunboats is missing from the river.' } } },
  { id: 'goya', nod: 'h_goya', krav: function (S) { return sg(S.res.h_goya); }, namn: 'The river is open down towards Rosario',
    text: 'The Allies\' supplies can no longer go by water. Everything heavy has to be hauled by oxen through Corrientes.',
    framat: ['The guns do not arrive in time. Osório\'s battery is missing at Estero Bellaco, and Sampaio\'s at Tuyutí.', 'If you break the army at Tuyutí, your own ships go up to Paso de la Patria and fire from the river.'],
    uteblev: { namn: 'The fleet turned back at Goya', text: 'The victory at Riachuelo still stands, but you got no further. The Allies\' guns go by river and arrive in time for both Estero Bellaco and Tuyutí.' },
    slag: { bellaco: { bort: ['Osório Battery'], text: 'The victory at Goya: Osório\'s battery is stuck in the mud in Corrientes.' },
      tuyuti: { bort: ['Sampaio Battery'], text: 'The victory at Goya: Sampaio\'s battery is stuck in the mud in Corrientes.' },
      h_patria: { bort: ['Sampaio Battery'], text: 'The victory at Goya: Sampaio\'s battery never arrived, and on turn 4 your own ships come up the river. Foot and horse cannot reach them, but cannon can, and the enemy knows it. Keep an eye on the ammunition wagons north of the marsh as well.',
        mer: function (S) {
          var sk = K.skeppVidPatria(S), iv = ((S.mom && S.mom.h_goya || {}).borta || []).indexOf('Ivaí') >= 0;      // kanonbåten Ivaí kan inte ligga här om hon togs eller sänktes vid Goya
          return { strand: true, bort: iv ? ['Ivaí'] : [], rad: iv ? 'The gunboat Ivaí is missing: they already lost her at Goya.' : '', senare: [{ tur: 4, sida: 'py', text: 'Smoke over the river to the west! ' + sk.map(function (s) { return s[1]; }).join(' and ') + ' under Paraguay\'s flag.', enheter: [[sk[0][0], sk[0][1], 1, 11, { str: 7 }]].concat(sk[1] ? [[sk[1][0], sk[1][1], 0, 12, { str: 7 }]] : []) }] };
        } } } },
  { id: 'pansar', nod: 'kanoterna', krav: function (S) { return !!S.flag.pansar; }, namn: 'An ironclad of our own',
    text: function (S) { return S.flag.pansar === 'monitor' ? 'The monitor lies at your bank. At dawn someone hauls down the flag, and on the ramparts of Humaitá they stand up to see.' : 'The Lima Barros lies at your bank. López ordered her himself before the war but never got her. At dawn someone hauls down the flag, and on the ramparts of Humaitá they stand up to see.'; },
    framat: ['You command her in the next battle: Second Riachuelo.', 'Win there, and she will still lie in the bend of the river when Humaitá is evacuated.'],
    uteblev: function (S) { var d = (S.mom && S.mom.kanoterna) || {}; return d.sankt ? { namn: 'One ironclad fewer', text: 'She lies on the riverbed and will never fire again. But the river still belongs to the others, and Humaitá is cut off.' } : { namn: 'The ironclads are still there', text: 'It went as it did in reality. The river is Brazil\'s both above and below Humaitá, and the fortress gets no supplies.' }; },
    slag: {} },
  { id: 'kroken', nod: 'h_pansar', krav: function (S) { return sg(S.res.h_pansar); }, namn: 'The bend at Humaitá is yours',
    text: 'Armour against armour, and it was theirs that turned back. No Brazilian admiral will enter the bend again of his own free will.',
    framat: ['When Humaitá is evacuated your ironclad lies between the canoes and the enemy. A third boat dares to go, and more people get across.', 'If the bridge at Ytororó holds, the ship joins the Trap at Villeta. Field guns\' shot glances off the armour.'],
    uteblev: { namn: 'The river closed again', text: function (S) { return S.flag.pansar === 'monitor' ? 'The monitor is lost, and Humaitá is cut off. For a single night she was yours.' : 'The Lima Barros is lost, and Humaitá is cut off. For a short time she was yours.'; } },
    slag: { h_villeta: { bort: [], text: 'The victory in the bend: your ironclad lies on the river. Cannonballs glance off, and if the ship is in the way no ferries get across. The Allies have sent the ironclad Barroso to meet it, and more troops to the landing place.',
      mer: function (S) { return { till: [S.flag.pansar === 'monitor' ? ['mon_py', 'The monitor', 2, 11, {}] : ['enc_py', 'Lima Barros', 2, 11, { exp: 100 }], ['enc_br', 'Barroso', 3, 8], ['art_br', 'Mallet III', 5, 7, { str: 8 }], ['inf_br', '4º Voluntários', 5, 5, { str: 8, grav: 1 }]] }; } } } }
];
function ut(v, S) { return typeof v === 'function' ? v(S) : v; }
// Allt som har gått annorlunda hittills
K.andrat = function (S) { return K.ANDRAT.filter(function (a) { return a.krav(S); }).map(function (a) { return { id: a.id, namn: ut(a.namn, S), text: ut(a.text, S), framat: a.framat.slice() }; }); };
// Det som just avgjordes: plus när historien tog en annan väg, minus när den gick som den gick. null när uppdraget inte rör listan.
K.nyAndring = function (S, nodId, grad) {
  var a = K.ANDRAT.filter(function (x) { return x.nod === nodId; })[0]; if (!a || !grad) return null;
  if (a.krav(S)) return { typ: 'plus', namn: ut(a.namn, S), text: ut(a.text, S), framat: a.framat.slice() };
  var u = ut(a.uteblev, S); return { typ: 'minus', namn: u.namn, text: ut(u.text, S), framat: [] };
};
// Det elitstyrkan gjorde natten före märks i slaget efter: bron vid Ytororó, sprängd eller lämnad åt folket på höjden
K.FORARBETE = [
  { slag: 'ytororo', krav: function (S) { return !!S.flag.bron; }, text: 'The bridge is blown. Caxias\'s vanguard is cut off on your side of the stream, and the rest of the corps must wade.', terr: [[10, 5, 'a', 'The blown bridge']],
    bort: ['1º de Linha', '13º de Linha'], till: [['inf_br', '1º de Linha', 10, 7, { str: 5 }], ['inf_br', '13º de Linha', 9, 7, { str: 5 }]] },
  { slag: 'ytororo', krav: function (S) { return !!S.flag.bron_star; }, text: 'The bridge still stands. On the height behind Caxias the people from the villages are waiting to get across.' },
  { slag: 'avay', krav: function (S) { return !!S.flag.spencer; }, mer: function (S) { return FT.SCEN.avay.gevar(S.flag.spencer.n, S.flag.spencer.skott); },
    text: function (S) { var f = S.flag.spencer; return 'The raid on Cerrito: Caballero unlocks the crates. ' + (f.n === 1 ? 'One battalion gets' : f.n === 2 ? 'Two battalions get' : 'Three battalions get') + ' repeating rifles that fire in the rain, with cartridges for ' + f.skott + (f.skott === 1 ? ' turn' : ' turns') + '. With them you can stay and keep the attack pinned down while the others get away.'; } },
  { slag: 'avay', krav: function (S) { return !S.flag.spencer; }, text: 'You have only flintlocks and lances. When the rain comes the locks just click, and then it is too late to think of retreat. Leave in time.' },
  { slag: 'lomas', krav: function () { return true; }, mer: function (S) { return { till: FT.SCEN.lomas.veteraner(K.franAvay(S)) }; },
    text: function (S) { var l = K.franAvay(S, true); return !l.length ? 'From Avay came Caballero and a handful of riders. They are all you get, and the other places in the trench stand empty.' : 'From Avay: ' + l.map(function (v) { return v[0]; }).join(', ') + '. They stand in the line.' + (l.some(function (v) { return v[1] === 'spe_py'; }) ? ' There are still cartridges for the rifles from Cerrito.' : ''); } },
  { slag: 'lomas', krav: function (S) { return K.karror(S) > 0; }, text: 'The wounded who got away on the carts have had ten days. Some of them are standing here again.' },
  { slag: 'piribebuy', krav: function (S) { return !!S.flag.sjukhus; }, lager: { folk: 1 }, text: 'The hospital is already empty. Only the families are left to fetch, so more wagons can take something else.' }
];
// ═════════ Det som finns kvar ═════════
// Mätaren som bara kan stiga: tre rader, och varje post är något spelaren har fått undan. Allt räknas ur det som redan är sparat, så äldre krig får med sitt.
// n(S): hur mycket posten ger. bild: hur den ser ut i vagntåget (ft_kvar.js).
K.KVARRAD = { folk: 'The people', press: 'The voices', arkiv: 'The archive' };
function eskort(id) { return function (S) { return S.val.vandpunkten === id ? 1 : 0; }; }
K.urPiribebuy = function (S) {      // det som kom ut. Den som hoppade över slaget får det som betyget brukar betyda.
  var d = S.mom && S.mom.piribebuy; if (d && d.ut) return { folk: d.ut.folk || 0, arkiv: d.ut.arkiv || 0, press: d.ut.press || 0, silver: d.ut.silver || 0 };
  return { lysande: { folk: 2, arkiv: 2, press: 1, silver: 0 }, seger: { folk: 1, arkiv: 2, press: 1, silver: 0 }, taktisk: { folk: 1, arkiv: 1, press: 0, silver: 0 } }[S.res.piribebuy] || { folk: 0, arkiv: 0, press: 0, silver: 0 };
};
K.KVAR = [
  { id: 'koleran', rad: 'folk', bild: 'grupp', text: 'The camp that came through the cholera', n: function (S) { return S.res.koleran && sg(S.res.koleran) ? 1 : 0; } },
  { id: 'humaita', rad: 'folk', bild: 'grupp', text: 'Those who crossed the river at Humaitá', n: function (S) { var d = S.mom && S.mom.humaitas_fall; return d && d.over != null && d.alla ? (2 * d.over >= d.alla ? 1 : 0) : sg(S.res.humaitas_fall) ? 1 : 0; } },
  { id: 'byarna', rad: 'folk', bild: 'grupp', text: 'The villages that crossed the bridge at Ytororó', n: function (S) { return S.flag.bron_star ? 1 : 0; } },
  { id: 'luque', rad: 'folk', bild: 'grupp', text: 'The families on the night road to Piribebuy', n: eskort('folk') },
  { id: 'avay', rad: 'folk', bild: 'karra', text: 'The carts of wounded from Avay', n: function (S) { return K.karror(S); } },
  { id: 'lomas', rad: 'folk', bild: 'grupp', text: 'The boys and the wounded from Itá Ybaté', n: function (S) { var d = S.mom && S.mom.lomas; return d && d.val && d.val.indexOf('pojkar') >= 0 ? 1 : 0; } },
  { id: 'sjukhuset', rad: 'folk', bild: 'karra', text: 'The hospital at Piribebuy', n: function (S) { return S.flag.sjukhus ? 2 : 0; } },
  { id: 'vagnar', rad: 'folk', bild: 'karra', text: 'The wagons out of Piribebuy', n: function (S) { return K.urPiribebuy(S).folk; } },
  { id: 'lappar', rad: 'press', bild: 'rost', text: 'The network behind the print shop in Asunción', n: function (S) { return S.flag.lappar ? 1 : 0; } },
  { id: 'argumenten', rad: 'press', bild: 'rost', text: 'The arguments you have gathered, written down', n: function (S) { return (S.arg || []).length >= 3 ? 1 : 0; } },
  { id: 'typen', rad: 'press', bild: 'rost', text: 'Three palace guards who stopped keeping quiet', n: function (S) { return S.flag.typen ? 1 : 0; } },
  { id: 'sattarna', rad: 'press', bild: 'rost', text: 'The typesetters who reached Piribebuy', n: eskort('press') },
  { id: 'pressen', rad: 'press', bild: 'press', text: 'The state printing press', n: function (S) { return K.urPiribebuy(S).press ? 2 : 0; } },
  { id: 'forsta', rad: 'arkiv', bild: 'kistor', text: 'The carts with the archive on the night road', n: eskort('arkiv') },
  { id: 'listorna', rad: 'arkiv', bild: 'rost', text: 'The lists of the fallen, copied out', n: function (S) { return S.flag.brevet ? 1 : 0; } },
  { id: 'kistorna', rad: 'arkiv', bild: 'kistor', text: 'The chests out of Piribebuy', n: function (S) { return K.urPiribebuy(S).arkiv; } }
];
K.kvar = function (S) { var r = { folk: 0, press: 0, arkiv: 0, summa: 0, lista: [] }; K.KVAR.forEach(function (k) { var n = k.n(S); if (!n) return; r[k.rad] += n; r.summa += n; r.lista.push({ id: k.id, rad: k.rad, n: n, text: k.text, bild: k.bild }); }); return r; };
// Det som har kommit till sedan fore (K.kvar innan något avgjordes), som en rad till spelaren
function nyttKvar(S, fore, not) { var nu = K.kvar(S), t = []; Object.keys(K.KVARRAD).forEach(function (r) { if (nu[r] > fore[r]) t.push(K.KVARRAD[r].toLowerCase() + ' +' + (nu[r] - fore[r])); }); if (t.length) not.push('What is left: ' + t.join(', ') + '.'); }
K.vant = function (S) { return !!S.val.vandpunkten || (!!NOD[S.pos] && NOD[S.pos].ord > NOD.vandpunkten.ord); };
// Vad som går att rädda i slaget som står på tur. Det sägs i genomgången efter vändpunkten.
K.RADDA = { avay: 'Every cart of wounded that gets away counts towards what is left.', lomas: 'On Christmas Eve you can send the boys and the wounded away. It counts towards what is left.', piribebuy: 'Whatever gets out to the north counts towards what is left.' };
// Så blev det i ditt krig: en text per rad, och vilken beror på hur mycket som kom undan (ingenting, något, mycket)
K.EFTERORD = {
  folk: ['No one you could have brought away got away. Those who live do so without your help. In October the women go out and sow all the same, because that is when you sow.',
    'In a few villages there is light in the windows. Someone there remembers how the well was dug, and there is someone to tell.',
    'There is light in the villages along the road north. In the square at Caraguatay the women sell maize nobody thought there would be time to sow. A man with one leg teaches the alphabet.'],
  press: ['In October 1869 a new newspaper begins to appear in Asunción. It is made by those who came home from exile, in a city full of foreign soldiers. On your side there is no one who can answer.',
    'When the new newspaper appears in Asunción in October 1869 there are readers who already know how to pass a paper on under a door. In July the next year the country elects an assembly to write a constitution.',
    'In late 1869 two newspapers appear in Asunción, and one of them is printed on your press. When the assembly that is to write the constitution meets in August 1870, someone reads one of your slips of paper aloud from the rostrum. The constitution stands for seventy years.'],
  arkiv: ['The papers go to Rio de Janeiro. When the border with Argentina is to be settled in 1878, the archivist José Falcón has to dig out what was left and remember the rest. It is enough for Villa Occidental, but only just.',
    'A few chests stand under a roof in Asunción when the war is over. In 1878 Benjamín Aceval travels to Washington with maps from one of them. On 12 November Paraguay wins its case against Argentina over Villa Occidental.',
    'The chests come home by ox wagon, nearly all of them. In Washington in 1878 Benjamín Aceval does not have to ask anyone to take his word for it. He lays out paper after paper, and on 12 November Paraguay wins its case against Argentina over Villa Occidental. Nobody fired a shot.']
};
K.efterord = function (S) { var k = K.kvar(S); return { kvar: k, rader: Object.keys(K.KVARRAD).map(function (r) { var niva = k[r] >= 3 ? 2 : k[r] >= 1 ? 1 : 0; return { rad: r, namn: K.KVARRAD[r], n: k[r], niva: niva, text: K.EFTERORD[r][niva] }; }), sist: k.folk >= 3 && k.press >= 3 && k.arkiv >= 3 ? 'You lost the war and saved the country.' : k.summa >= 5 ? 'You lost the war. This is what is left, and it is no small thing.' : k.summa ? 'You lost the war. This is what is left.' : 'You lost the war, and nothing got away.' }; };
// De som kom undan vid Avay, som [[namn, typ, styrka, omgångar]]. De har fått tio dagar på sig att samla folk. Utan dem: den lilla skara som följde Caballero.
function kvarAvay(S) { var d = S.mom && S.mom.avay; return (d && (d.kvar || (d.ute || []).map(function (n) { var e = FT.SCEN.avay.enheter.filter(function (x) { return x[1] === n; })[0]; return [n, e ? e[0] : 'inf_py', 5, 0]; }))) || []; }
function tross(v) { return !FT.TYP[v[1]] || !!FT.TYP[v[1]].tross; }
K.karror = function (S) { return kvarAvay(S).filter(tross).length; };
K.franAvay = function (S, bara) {
  var l = kvarAvay(S).filter(function (v) { return !tross(v); }), k = K.karror(S);
  if (bara) return l;
  l = l.length ? l.map(function (v) { return [v[0], v[1], Math.min(9, v[2] + 2), v[3]]; }) : FT.SCEN.lomas.skaran.slice();
  if (k) l.push(['The healed from Avay', 'inf_py', 2 + 2 * k]);
  return l;
};
// Vad ändringarna gör med ett slag: förband som fattas, egna som kommer till, och raderna som säger varför
K.slagAndring = function (S, scen) {
  var r = { bort: [], till: [], senare: [], strand: false, terr: [], rader: [], lager: null };
  K.ANDRAT.forEach(function (a) { var s = a.slag[scen]; if (!s || !a.krav(S)) return; var m = s.mer ? s.mer(S) : {}; s.bort.concat(m.bort || []).forEach(function (n) { if (r.bort.indexOf(n) < 0) r.bort.push(n); }); r.till = r.till.concat(s.till || [], m.till || []); r.senare = r.senare.concat(m.senare || []); if (m.strand) r.strand = true; r.rader.push(s.text); if (m.rad) r.rader.push(m.rad); });
  K.FORARBETE.forEach(function (f) { if (f.slag !== scen || !f.krav(S)) return; var m = f.mer ? f.mer(S) : f; r.bort = r.bort.concat(m.bort || []); r.till = r.till.concat(m.till || []); r.terr = r.terr.concat(m.terr || []); if (m.lager) r.lager = m.lager; r.rader.push(ut(f.text, S)); });
  if (K.RADDA[scen] && K.vant(S)) r.rader.push(K.RADDA[scen]);
  return r;
};
K.valj = function (S, valId, ext) {
  var n = K.nu(S), x = xav(S, ext), not = [];
  if (!n || n.typ !== 'val') throw new Error('No crossroads here');
  var v = n.val.filter(function (a) { return a.id === valId; })[0];
  if (!v) throw new Error('Unknown choice: ' + valId);
  if (v.krav && !v.krav(S, x)) throw new Error('The choice is not open: ' + valId);
  var kvar0 = K.kvar(S);
  S.val[n.id] = valId;
  if (v.gor) v.gor(S, x, not);
  nyttKvar(S, kvar0, not);
  var till = typeof v.till === 'function' ? v.till(S, x, not) : v.till;
  S.logg.push({ id: n.id, val: valId, valText: v.text, not: not.slice() });
  S.steg++;
  ga(S, till);
  S.senast = not;
  return v;
};
// Ett spelat moment rapporterar sitt betyg. Det bästa försöket räknas när spelaren går vidare.
K.rapport = function (S, id, grad) {
  if (S.slut || S.pos !== id || !(grad in RANG)) return false;
  K.laga(S);
  if (K.ettForsok(NOD[id]) && S.rapp[id]) return false;        // slaget är redan utkämpat
  if (grad === 'nederlag') S.fors[id] = (S.fors[id] || 0) + 1;
  if (!S.rapp[id] || RANG[grad] > RANG[S.rapp[id]]) S.rapp[id] = grad;
  return true;
};
// Ett slag på kartan får ett enda försök i kriget. Momenten får göras om, och det bästa försöket räknas.
K.ettForsok = function (n) { return !!n && n.spel === 'slag'; };
K.misslyckat = function (S, id, n) { K.laga(S); S.fors[id] = (S.fors[id] || 0) + (n == null ? 1 : n); };

// ═════════ Hoppa över ═════════
// Medan spelet byggs går allt att hoppa över. Sedan måste knappen förtjänas: den visas efter tre
// misslyckanden och ger då det sämsta resultatet. Ett moment man redan har klarat hoppas över fritt.
K.BYGGE = true;
K.HOPPA_EFTER = 3;
K.samst = function (n) { var u = K.utfall(n); return u[u.length - 1].g; };
K.hoppa = function (S, klarat) {
  var n = K.nu(S); K.laga(S);
  if (!n || S.slut || n.typ === 'val' || n.typ === 'dorr') return { far: false };
  if (K.BYGGE) return { far: true, typ: 'bygge' };
  var k = klarat && (klarat[n.spel || n.id] || klarat[n.id]);
  if (k) return { far: true, typ: 'klarat', grad: k };
  var f = S.fors[n.id] || 0;
  if (f >= K.HOPPA_EFTER) return { far: true, typ: 'tre', grad: K.samst(n) };
  return { far: false, kvar: K.HOPPA_EFTER - f };
};

// ═════════ Rätten att spara ═════════
// Det finns två tillfällen då kriget får sparas, under vilket namn som helst och hur många gånger som helst:
// när ett elituppdrag har tagit slut, och före ett slag om lägret är väl lagt. Rätten gäller tills kriget går vidare.
K.LAGER_KRAV = 4;                 // så många av de fem måtten (feber, mässling, dysenteri, vila, säkerhet) måste hålla
// B = bedömningen från marschens lägerplanering (FT.M.bedom), L = det som placerades
K.lagerBetyg = function (B, L) {
  L = L || []; function har(t) { return L.some(function (x) { return x.typ === t; }); }
  var matt = [['Fever', B.feber <= 0.8], ['Measles', B.mass <= 0.62], ['Dysentery', B.dys <= 1.1], ['Rest', B.vila >= 0.6], ['Security', B.sak >= 0.5]];
  var n = matt.filter(function (m) { return m[1]; }).length, forsok = har('lat') && har('vat') && har('kok');
  return { n: n, av: matt.length, matt: matt, forsok: forsok, godkant: forsok && n >= K.LAGER_KRAV };
};
K.kanSlaLager = function (S) { var n = K.nu(S); K.laga(S); return !!n && !S.slut && n.typ === 'slag' && n.spel === 'slag' && !S.rapp[n.id]; };
K.lagerKlart = function (S, betyg) {
  if (!K.kanSlaLager(S)) return false;
  S.lager = { pos: S.pos, n: betyg.n, av: betyg.av, godkant: !!betyg.godkant };
  if (betyg.godkant) S.spar = { typ: 'lager', steg: S.steg, vad: 'The camp before ' + K.info(S.pos).namn };
  return !!betyg.godkant;
};
K.lagerNu = function (S) { return S.lager && S.lager.pos === S.pos ? S.lager : null; };
K.farSpara = function (S) {
  var r = S.spar; if (!r || S.slut || r.steg !== S.steg) return null;
  if (r.typ === 'lager' && S.rapp && S.rapp[S.pos]) return null;      // slaget är redan utkämpat
  return r;
};

// ═════════ Sparade poäng på ett slag ═════════
// De poäng som annars räknas mot en dörr får läggas på slaget som står på tur. Varje poäng ger prestige,
// och den räknas sedan inte längre mot dörren. Forskad teknik förbrukas inte: den finns kvar i teknikträdet.
K.INSATS_PRESTIGE = 10; K.INSATS_MEST = 3;
K.insatsNu = function (S) { K.laga(S); return S.insats[S.pos] || 0; };
K.kanSatsa = function (S, slag, ext) {
  var n = K.nu(S); K.laga(S);
  return !!n && !S.slut && n.typ === 'slag' && n.spel === 'slag' && !S.rapp[n.id] && K.insatsNu(S) < K.INSATS_MEST && K.sparat(S, ext)[slag] >= 1;
};
K.satsa = function (S, slag, ext) {
  if (!K.kanSatsa(S, slag, ext)) return false;
  S.bonus[slag]--; S.insats[S.pos] = K.insatsNu(S) + 1;
  return true;
};
K.vantar = function (S) { return S.rapp[S.pos] || null; };
K.momData = function (S, id, data) { K.laga(S); if (S.slut || S.pos !== id) return false; if (!S.kvar0) S.kvar0 = K.kvar(S); S.mom[id] = data; return true; };
K.motiv = motiv;
// Vart leder ett visst betyg? (ändrar inget, används för att visa följden i förväg)
K.titta = function (S, grad, ext) {
  var C = JSON.parse(JSON.stringify(S)); K.avgor(C, grad, ext);
  var n = NOD[C.pos]; return { id: C.pos, namn: K.info(C.pos).namn, hyp: !!n.hyp, dorr: n.typ === 'dorr' };
};

// Uppdragen
function us(S, id) { return S.upp[id] || (S.upp[id] = { erbjuden: 0, svar: null, utfall: null, steg: -1 }); }
K.uppdragNu = function (S, ext) {
  if (S.slut) return null;
  var ordning = (ext && ext.ordning) || [];
  var kand = K.UPPDRAG.filter(function (u) {
    if (u.vid.indexOf(S.pos) < 0) return false;
    var t = S.upp[u.id];
    return !t || (t.svar !== 'ja' && t.erbjuden < 2 && t.steg !== S.steg);
  });
  if (!kand.length) return null;
  kand.sort(function (a, b) { var ia = ordning.indexOf(a.axel), ib = ordning.indexOf(b.axel); return (ia < 0 ? 9 : ia) - (ib < 0 ? 9 : ib); });
  return kand[0];
};
K.uppdragVisat = function (S, id) { var t = us(S, id); t.erbjuden++; t.steg = S.steg; };
K.uppdragSvar = function (S, id, ja) { us(S, id).svar = ja ? 'ja' : 'nej'; };
// utfall: 'lyckat', 'dyrt' (lyckat, men någon är skadad och svagare nästa gång) eller 'misslyckat'.
// true och false går också bra. data: { saker: [id], xp: n } från omvägar i uppdraget.
K.uppdragUtfall = function (S, id, utfall, data) {
  var u = UPP[id], t = us(S, id), not = [], E = K.laga(S).elit;
  if (utfall === true) utfall = 'lyckat'; else if (!utfall) utfall = 'misslyckat';
  t.svar = 'ja'; t.utfall = utfall; delete t.aktiv;
  S.spar = { typ: 'uppdrag', steg: S.steg, vad: u.namn };                 // ett avslutat elituppdrag ger rätt att spara
  var lakt = E.skadad; E.skadad = null;                      // den som var skadad har hunnit läka till nästa gång
  var kvar0 = K.kvar(S);
  if (utfall !== 'misslyckat' && u.lyckat.fn) u.lyckat.fn(S, not, data);
  nyttKvar(S, kvar0, not);
  if (utfall !== 'misslyckat') (u.med || ['rojas']).forEach(function (v) { E.xp[v] = (E.xp[v] || 0) + (utfall === 'lyckat' ? 2 : 1) + ((data && data.xp) || 0); });
  if (utfall === 'dyrt') { var v = (data && data.skadad) || (u.med || ['rojas'])[0]; E.skadad = v; not.push(K.ELIT[v] + ' is injured and will not be back to full strength until after the next mission.'); }
  else if (lakt) not.push(K.ELIT[lakt] + ' is up and about again.');
  if (data && data.saker) data.saker.forEach(function (sk) { if (K.SAKER[sk] && E.saker.indexOf(sk) < 0) { E.saker.push(sk); not.push('You brought something with you: ' + K.SAKER[sk].namn.toLowerCase() + '.'); } });
  S.logg.push({ upp: id, lyckat: utfall !== 'misslyckat', utfall: utfall, not: not.slice() });
  return not;
};
// Betyget i ett spelat uppdrag blir ett av de tre sluten
K.uppdragSlut = function (grad) { return grad === 'nederlag' || !grad ? 'misslyckat' : grad === 'taktisk' ? 'dyrt' : 'lyckat'; };
// Det ett uppdrag får veta om styrkan: färdighet (1–3) för var och en, vem som är skadad och vad de bär med sig
K.elitNu = function (S) {
  var E = K.laga(S).elit, niva = {};
  Object.keys(K.ELIT).forEach(function (v) { niva[v] = Math.min(3, 1 + Math.floor((E.xp[v] || 0) / 3)); });
  return { niva: niva, skadad: E.skadad, saker: E.saker.slice(), xp: JSON.parse(JSON.stringify(E.xp)) };
};
K.uppdragLage = function (S, id) { return S.upp[id] || null; };
// Ett uppdrag som har visats eller antagits men inte fått något utfall, till exempel om sidan
// laddades om mitt i. lage: 'fraga' (visa kortet igen) eller 'genomfor' (antaget, utfall saknas).
K.uppdragPagar = function (S) {
  if (S.slut) return null;
  for (var i = 0; i < K.UPPDRAG.length; i++) {
    var u = K.UPPDRAG[i], t = S.upp[u.id];
    if (!t) continue;
    if (t.svar === 'ja' && !t.utfall) return { u: u, lage: 'genomfor' };
    if (!t.svar && t.erbjuden > 0 && t.steg === S.steg && u.vid.indexOf(S.pos) >= 0) return { u: u, lage: 'fraga' };
  }
  return null;
};
// Månad och år för en nod, till exempel "december 1864"
var MANAD = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
K.manad = function (n) { return n && n.ym ? MANAD[n.ym[1] - 1] + ' ' + n.ym[0] : ''; };

// Krönikan: mindre händelser som inte spelas men nämns på vägen
K.fore = function (n) { return n.fore || []; };

// Uppgifter om en nod för skärmen: namn, datum och en kort text. Äldre texter hämtas ur FT.KAMPANJ.
var gamla = null;
function gammal(id) {
  if (!gamla) { gamla = {}; (FT.KAMPANJ || []).forEach(function (d) { d.noder.forEach(function (n) { gamla[n.id] = n; }); }); }
  return gamla[id] || null;
}
K.info = function (id) {
  var n = NOD[id], g = gammal(id), sc = (FT.SCEN && FT.SCEN[id]) || null;
  if (!n) return g ? { namn: g.namn, datum: g.datum || '', kort: g.text || '' } : { namn: id, datum: '', kort: '' };
  return { namn: n.namn || (sc && sc.namn) || (g && g.namn) || id, datum: n.datum || (sc && sc.datum) || (g && g.datum) || '', kort: n.kort || (g && g.text) || (sc && (sc.kort || sc.hist)) || '' };
};
K.text = function (n) { return typeof n.text === 'function' ? n.text() : (n.text || []); };
K.tal = function (n) { if (typeof n.tal === 'function') return n.tal(); return K.text(n).map(function (t, i) { return 'krig_' + n.id + '_' + (i + 1); }); };

// Allt som är oklart, samlat (för spelet och för docs/KRIGETS_TRAD.md)
function fragor() {
  var ut = [];
  N.forEach(function (n) { if (n.oklart || n.svar) ut.push({ var: 'Act ' + K.AKTER[n.akt].nr + ': ' + K.info(n.id).namn, fraga: n.oklart, id: n.id, klar: !n.oklart, svar: n.svar }); });
  K.UPPDRAG.forEach(function (u) { if (u.oklart || u.svar) ut.push({ var: 'Mission: ' + u.namn, fraga: u.oklart, id: u.id, klar: !u.oklart, svar: u.svar }); });
  K.SLUTORDNING.forEach(function (k) { var sl = K.SLUT[k]; if (sl.oklart || sl.svar) ut.push({ var: 'Ending: ' + sl.namn, fraga: sl.oklart, id: k, klar: !sl.oklart, svar: sl.svar }); });
  K.FRAGOR.forEach(function (f, i) { ut.push({ var: 'The whole game', fraga: f.svar ? null : f, id: 'fraga' + (i + 1), klar: !!f.svar, svar: f.svar }); });
  // Numren ligger fast även när en fråga har fått sitt svar, så att de stämmer med tavlan
  ut.forEach(function (o, i) { o.nr = i + 1; });
  return ut;
}
K.oklart = function () { return fragor().filter(function (o) { return !o.klar; }); };
K.bestamt = function () { return fragor().filter(function (o) { return o.klar; }); };

if (typeof module !== 'undefined' && module.exports) module.exports = FT;
})(typeof window !== 'undefined' ? window : globalThis);
