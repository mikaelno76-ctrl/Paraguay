/* Fälttåget – slagen. FT.SCEN = spelbara slag, FT.KAMPANJ = hela trädet med alla
   historiska slag och de hypotetiska grenarna.
   Kartrader: en bokstav per hexruta, se FT.TERR i ft_regler.js.
   Förband: [typ, namn, kolumn, rad, {exp, str, grav, res, karna}].
   OBS: förbandsnummer och exakta uppställningar är ungefärliga, inte en fullständig slagordning. */
(function (root) {
'use strict';
var FT = root.FT;
FT.SCEN = {};
function rad(kol, r0, r1) { var ut = []; for (var r = r0; r <= r1; r++) ut.push([kol, r]); return ut; }

// ═══════════════ ESTERO BELLACO, 2 maj 1866 ═══════════════
FT.SCEN.bellaco = {
  id: 'bellaco', kort: 'Díaz surprises Flores\'s vanguard through the passes in the marsh, takes four guns and then has to get home again.', namn: 'Estero Bellaco', datum: '2 May 1866', plats: 'Ñeembucú, southern Paraguay', befal: 'diaz', befalNamn: 'Colonel José Eduvigis Díaz',
  hist: 'The allies have just crossed the Paraná, and General Flores\'s vanguard lies in camp on the southern edge of the marsh. At midday Colonel Díaz broke through the passes and surprised it. Four guns and several wagons of modern weapons were taken. But Díaz pursued too far, Osório\'s Brazilians came up, and the Paraguayans were pressed back with heavy losses.',
  uppdrag: 'Take Flores\'s camp and the La Hitte battery, and then bring the division home north of the marsh again. The battle is over when everyone is home with the spoils, or when the eighth turn is over. Units then still south of the marsh count as lost.',
  tips: 'The vanguard sleeps through the first turn. The rockets suppress the enemy, then the infantry storms. On turn 3 Osório comes, on turn 5 the Argentines: do not stay too long.',
  turer: 8, forst: 'py', prestige: { py: 40, al: 60 },
  karta: [
    'mmmpp..pmmmpp.ppmm',
    'mmpp...ppmm...p.mm',
    'pp..p......p.....p',
    'LeeebeeeebeeeeebeL',
    'LLeebeeepbee.eebee',
    '.p..c....c.l...c.p',
    '..p....p....pp....',
    'p....pp....p....pp',
    '...p......p..m....',
    '.mm...p.....mm..p.',
    '.m..p....p....p...',
    '....pp......p.....'],
  vagar: [rad(9, 0, 11), rad(4, 2, 5), rad(15, 2, 5)],
  mal: [
    { id: 'lager', q: 9, r: 5, namn: 'Flores\'s camp', agare: 'al', v: 30 },
    { id: 'batteri', q: 11, r: 5, namn: 'The La Hitte battery', agare: 'al', v: 30 }],
  etiketter: [[4, 3, 'Paso Piris'], [9, 3, 'Paso Sidra'], [15, 3, 'Paso Carreta'], [12, 4, 'ESTERO BELLACO', 1], [5, 0, 'Home to our own lines', 1]],
  enheter: [
    ['inf_py', 'Batallón 40', 9, 2, { exp: 150, karna: 'bat40' }], ['inf_py', 'Batallón 7', 8, 2], ['inf_py', 'Batallón 13', 10, 2],
    ['inf_py', 'Batallón 6', 4, 2], ['inf_py', 'Batallón 12', 15, 2],
    ['cav_py', 'Regimiento 13', 5, 2], ['cav_py', 'Regimiento 21', 14, 2], ['coh_py', 'Cohetes Congreve', 9, 1],
    ['inf_uy', 'Florida', 9, 5, { exp: 150 }], ['inf_uy', '24 de Abril', 8, 6], ['inf_uy', 'Libertad', 10, 6],
    ['art_br', 'The La Hitte battery', 11, 5], ['inf_br', '7º Voluntários', 4, 5], ['inf_br', '21º Voluntários', 15, 5],
    ['cav_uy', 'Flores\'s escort', 9, 7]],
  forst_trupper: [
    { tur: 3, sida: 'al', text: 'Osório\'s Brazilians are coming up from the south!', enheter: [
      ['inf_br', '1º de Linha', 8, 11], ['inf_br', '13º de Linha', 9, 11], ['inf_br', '26º Voluntários', 10, 11], ['cav_br', '2º Cavalaria', 7, 11], ['art_br', 'Osório Battery', 9, 10]] },
    { tur: 5, sida: 'al', text: 'Argentine columns are seen in the south-east!', enheter: [
      ['inf_ar', '1º de Línea', 14, 11], ['inf_ar', 'Guardia Nacional', 15, 11], ['inf_ar', '4º de Línea', 16, 11], ['cav_ar', 'Regimiento 1', 13, 11]] }],
  ai: { al: { stans: 'anfall', sover: 1 } },
  seger: { sida: 'py', typ: 'hall', slut: [[2, 'seger']] },
  dom: function (G, helTur, x) {
    var tagna = 0, hemma = 0, borta = false;
    G.mal.forEach(function (m) { if (m.tagen) tagna++; });
    G.enh.forEach(function (u) { if (u.alive && u.sida === 'py') { if (u.r <= 2) hemma += u.str; else borta = true; } });
    if (!x.levP) return 'nederlag';
    if (!((helTur && G.tur >= G.scen.turer) || !x.levE || (helTur && tagna >= 1 && !borta))) return null;
    var andel = hemma / G.start.py;
    if (tagna === 2 && andel >= 0.7) return 'lysande';
    if (tagna === 2 && andel >= 0.45) return 'seger';
    if (tagna >= 1 && andel >= 0.45) return 'taktisk';
    return 'nederlag';
  },
  malText: function (G) { var t = 0, h = 0; G.mal.forEach(function (m) { if (m.tagen) t++; }); G.enh.forEach(function (u) { if (u.alive && u.sida === 'py' && u.r <= 2) h += u.str; }); return 'Spoils ' + t + '/2 · home ' + Math.round(100 * h / G.start.py) + ' %'; },
  efter: {
    lysande: 'The guns, the wagons and the colours are across the passes before Osório comes up, and the division is almost unscathed. This is the battle Díaz ought to have fought.',
    seger: 'The camp and the battery are plundered and the division is home. The spoils are the same as in reality, but it cost less.',
    taktisk: 'The spoils came home, but at a high price. That is roughly how it went for real: a daring raid that cost more than it gave.',
    nederlag: 'Too much of the division was left south of the marsh. The spoils were not worth it.' },
  nasta: { lysande: 'tuyuti', seger: 'tuyuti', taktisk: 'tuyuti', nederlag: 'tuyuti' }
};

// ═══════════════ TUYUTÍ, 24 maj 1866 ═══════════════
FT.SCEN.tuyuti = {
  id: 'tuyuti', kort: 'López throws almost the whole army at the allied camp. South America\'s greatest field battle, and Paraguay\'s worst defeat.', namn: 'First Tuyutí', datum: '24 May 1866', plats: 'Tuyutí, southern Paraguay', befal: 'lopez', befalNamn: 'Marshal Francisco Solano López',
  hist: 'López threw almost the whole army at the allied camp at Tuyutí. The columns were to strike at the same time from several directions, but Barrios arrived exhausted and late through the Sauce forest, and the signal rocket did not go up until just before twelve. The attacks were ground down one at a time, not least in front of Mallet\'s rifled guns. It became South America\'s greatest field battle.',
  uppdrag: 'Take at least three of the five objectives before the end of the twelfth turn. All five by turn ten gives a brilliant victory. Barrios\'s column breaks out of the forest in the west only on turn 3: wait for him, or strike at once.',
  tips: 'Do not storm Mallet\'s battery from straight in front. Suppress it with rockets, or take it from the side. The cavalry does most good against units out in the open field.',
  turer: 12, forst: 'py', prestige: { py: 80, al: 120 },
  karta: [
    'mmmmpp...pp....pp...pppp',
    'mmmmp....p......p....ppp',
    'mmmmeeeebeeeeebeeeeebeee',
    'mmmeeeeebeeeeebeepeebeee',
    'mmm.e.......p...pe....ep',
    'mmm......p..........p..e',
    'Lmm..t...fft.....p.....e',
    'LLm.p..........l.....p.e',
    'LLm........c.......c..pe',
    'eLm..p.................e',
    'eem...c....p....p....pee',
    'eemm........c.........ee',
    'eeemm.....p......p...eee',
    'eeeem....LLc.........eee',
    'eeeeeeepeLLLeeepeeebeeee',
    'eeeeeeeeeeLeeeeeeeebeeee'],
  vagar: [rad(8, 0, 4), rad(14, 0, 4), rad(20, 0, 4), rad(19, 13, 15), [[11, 13], [12, 13], [13, 13], [14, 13], [15, 13], [16, 13], [17, 13], [18, 13]], rad(11, 9, 12), [[6, 10], [7, 10], [8, 10], [9, 10], [10, 10]]],
  etiketter: [[1, 3, 'THE SAUCE FOREST', 1], [4, 8, 'Potrero Piris', 1], [8, 2, 'Paso Gómez'], [14, 2, 'Paso Fernández'], [20, 2, 'Paso Yataytí Corá'], [11, 3, 'ESTERO BELLACO DEL NORTE', 1], [10, 14, 'Laguna Tuyutí', 1], [16, 15, 'ESTERO BELLACO DEL SUR', 1]],
  mal: [
    { id: 'mallet', q: 10, r: 6, namn: 'Mallet\'s battery', agare: 'al', v: 40 },
    { id: 'flores', q: 11, r: 8, namn: 'Flores\'s camp', agare: 'al', v: 30 },
    { id: 'osorio', q: 6, r: 10, namn: 'Osório\'s camp', agare: 'al', v: 30 },
    { id: 'argentina', q: 19, r: 8, namn: 'The Argentine camp', agare: 'al', v: 30 },
    { id: 'depan', q: 11, r: 13, namn: 'The depot by the lagoon', agare: 'al', v: 40 }],
  enheter: [
    // Díaz (mitten, Paso Gómez)
    ['inf_py', 'Batallón 40', 8, 1, { exp: 150, karna: 'bat40', kol: 'Díaz' }], ['inf_py', 'Batallón 6', 7, 1, { kol: 'Díaz' }], ['inf_py', 'Batallón 7', 8, 0, { kol: 'Díaz' }], ['inf_py', 'Batallón 9', 7, 0, { kol: 'Díaz' }],
    ['cav_py', 'Regimiento 13', 6, 1, { kol: 'Díaz' }], ['art_py', 'Batería Bruguez', 6, 0, { kol: 'Díaz' }],
    // Marcó (mitten höger)
    ['inf_py', 'Batallón 12', 14, 1, { kol: 'Marcó' }], ['inf_py', 'Batallón 13', 13, 1, { kol: 'Marcó' }], ['inf_py', 'Batallón 20', 14, 0, { kol: 'Marcó' }], ['inf_py', 'Batallón 36', 13, 0, { kol: 'Marcó' }],
    ['coh_py', 'Cohetes Marcó', 15, 1, { kol: 'Marcó' }],
    // Resquín (öster, rytteriet)
    ['cav_py', 'Acá Carayá', 20, 1, { exp: 150, karna: 'carayá', kol: 'Resquín' }], ['cav_py', 'Regimiento 3', 19, 1, { kol: 'Resquín' }], ['cav_py', 'Regimiento 8', 20, 0, { kol: 'Resquín' }], ['cav_py', 'Regimiento 21', 19, 0, { kol: 'Resquín' }],
    ['inf_py', 'Batallón 3', 18, 1, { kol: 'Resquín' }], ['inf_py', 'Batallón 38', 18, 0, { kol: 'Resquín' }], ['coh_py', 'Cohetes Resquín', 17, 1, { kol: 'Resquín' }],
    // Flores förtrupp och Mallet
    ['inf_uy', 'Florida', 8, 5, { exp: 200, grav: 1 }], ['inf_uy', '24 de Abril', 10, 5, { grav: 1 }], ['inf_br', '5º Voluntários', 12, 5, { grav: 1 }],
    ['art_br', 'Mallet I', 9, 6, { exp: 200 }], ['art_br', 'Mallet II', 10, 6, { exp: 200 }], ['inf_br', '2º Voluntários', 11, 6], ['inf_br', '4º Voluntários', 5, 6],
    // Osórios brasilianare (vänster)
    ['inf_br', '6º Voluntários', 4, 7, { grav: 1 }], ['inf_br', '1º de Linha', 6, 7, { grav: 1 }], ['inf_br', '8º de Linha', 4, 9], ['art_br', 'Sampaio Battery', 7, 7],
    ['inf_br', '13º de Linha', 6, 10], ['cav_br', '2º Cavalaria', 5, 11, { res: true }], ['cav_br', '3º Cavalaria', 8, 10, { res: true }],
    // Mitten bakom
    ['inf_br', '9º Voluntários', 11, 8], ['inf_br', '11º Voluntários', 9, 8, { res: true }], ['inf_br', '26º Voluntários', 10, 9, { res: true }], ['inf_br', '16º de Linha', 13, 9, { res: true }],
    // Argentinarna (höger)
    ['inf_ar', '1º de Línea', 14, 6, { grav: 1 }], ['inf_ar', '4º de Línea', 16, 6, { grav: 1 }], ['inf_ar', '6º de Línea', 18, 6, { grav: 1 }], ['art_ar', 'Batería Vedia', 15, 7], ['inf_ar', 'Legión Militar', 17, 7],
    ['inf_ar', 'Guardia Nacional 1', 19, 8], ['inf_ar', 'Guardia Nacional 2', 16, 9, { res: true }], ['cav_ar', 'Regimiento 1', 20, 9, { res: true }], ['cav_ar', 'Regimiento 3', 18, 10, { res: true }],
    ['inf_ar', 'Guardia Nacional 3', 12, 11], ['inf_br', '30º Voluntários', 11, 13]],
  forst_trupper: [
    { tur: 3, sida: 'py', text: 'Barrios\'s column breaks out of the Sauce forest in the west!', enheter: [
      ['inf_py', 'Batallón 4', 2, 4, { kol: 'Barrios' }], ['inf_py', 'Batallón 10', 2, 5, { kol: 'Barrios' }], ['inf_py', 'Batallón 27', 2, 6, { kol: 'Barrios' }], ['inf_py', 'Batallón 30', 2, 7, { kol: 'Barrios' }], ['inf_py', 'Batallón 37', 2, 8, { kol: 'Barrios' }],
      ['cav_py', 'Regimiento 9', 2, 9, { kol: 'Barrios' }], ['coh_py', 'Cohetes Barrios', 1, 5, { kol: 'Barrios' }]] }],
  ai: { al: { stans: 'forsvar' } },
  seger: { sida: 'py', typ: 'ta', lysande: 10, seger: 12, slut: [[3, 'seger'], [2, 'taktisk']] },
  efter: {
    lysande: 'The allied army is broken. What in reality became Paraguay\'s catastrophe has become its greatest victory, and the remnants flee towards the Paraná and the guns of the fleet.',
    seger: 'The camp is broken through in several places and the allies have to fall back to re-form. Paraguay has bought itself months, and the army still exists.',
    taktisk: 'Two objectives taken, and the army still exists. That is already far better than what actually happened, when thousands of Paraguayans were left lying in front of the guns.',
    nederlag: 'The columns were ground down one at a time, just as on 24 May 1866. Paraguay\'s best army no longer exists.' },
  nasta: { lysande: 'h_patria', seger: 'curupayty', taktisk: 'curupayty', nederlag: 'curupayty' }
};

// ═══════════════ TUYUTÍ I FYRA KOLONNER (prov) ═══════════════
/* Samma slag i kolonnskala: färre och större förband, och varje anfall är ett minislag (ft_kolonn.js, som måste vara laddad).
   delar: [typ, namn, styrka] i ordning. Den första delen går främst. gravar: fasta finns alltid, och med chansen chans
   ligger det en till på en av rutorna i kanske. Mallets grav fanns på riktigt, den andra är spelets tillägg.
   OBS: kolonnernas sammansättning är ungefärlig. Källorna är inte överens om hur många bataljoner var och en hade. */
FT.SCEN.tuyuti_k = {
  id: 'tuyuti_k', kolonner: true, prov: true, namn: 'Tuyutí in four columns', kort: 'The same battle on a larger scale: four columns against the camp, and every attack is a mini-battle. A trial.',
  datum: FT.SCEN.tuyuti.datum, plats: FT.SCEN.tuyuti.plats, befal: 'lopez', befalNamn: FT.SCEN.tuyuti.befalNamn, hist: FT.SCEN.tuyuti.hist,
  uppdrag: 'Take at least three of the five objectives before the end of the eighth turn. All five by turn six gives a brilliant victory. Barrios\'s column comes out of the forest in the west only on turn 2, and on that turn his men are tired.',
  tips: 'A column is infantry in two lines, cavalry and rockets. Before each attack you decide what each of them is to do. Keep something in reserve: it saves an attack that wavers. Cavalry makes no impression on ditches and entrenchments.',
  turer: 8, forst: 'py', prestige: { py: 60, al: 80 },
  karta: [
    'mm..p....p....',
    'mmeebeeebeeebe',
    'mm...p......p.',
    'mm..t....p.t..',
    'Lm....l.......',
    'LL.c..c....c.e',
    'eL...p....p..e',
    'ee....c......e',
    'eeeepLLeepeeee'],
  vagar: [rad(4, 0, 2), rad(8, 0, 2), rad(12, 0, 2), rad(6, 5, 7)],
  etiketter: [[0, 1, 'THE SAUCE FOREST', 1], [4, 1, 'Paso Gómez'], [8, 1, 'Paso Fernández'], [12, 1, 'Paso Yataytí Corá'], [5, 8, 'Laguna Tuyutí', 1]],
  gravar: { fasta: [[6, 3]], kanske: [[5, 4], [2, 4]], chans: 0.6 },
  mal: [
    { id: 'mallet', q: 6, r: 3, namn: 'Mallet\'s battery', agare: 'al', v: 40 },
    { id: 'flores', q: 6, r: 5, namn: 'Flores\'s camp', agare: 'al', v: 30 },
    { id: 'osorio', q: 3, r: 5, namn: 'Osório\'s camp', agare: 'al', v: 30 },
    { id: 'argentina', q: 11, r: 5, namn: 'The Argentine camp', agare: 'al', v: 30 },
    { id: 'depan', q: 6, r: 7, namn: 'The depot by the lagoon', agare: 'al', v: 40 }],
  enheter: [
    ['kol_py', 'Díaz\'s column', 4, 0, { exp: 100, karna: 'kol_diaz', delar: [['inf_py', 'First line', 10], ['inf_py', 'Second line', 9], ['cav_py', 'Cavalry', 5], ['art_py', 'Guns', 5]] }],
    ['kol_py', 'Marcó\'s column', 8, 0, { karna: 'kol_marco', delar: [['inf_py', 'First line', 10], ['inf_py', 'Second line', 8], ['cav_py', 'Cavalry', 5], ['coh_py', 'Rockets', 6]] }],
    ['ryt_py', 'Resquín\'s column', 12, 0, { exp: 100, karna: 'kol_resquin', delar: [['cav_py', 'First line', 10], ['cav_py', 'Second line', 10], ['inf_py', 'Infantry', 6], ['coh_py', 'Rockets', 5]] }],
    ['div_uy', 'Flores\'s vanguard', 4, 3, { exp: 200, grav: 1, delar: [['inf_uy', 'Line', 10], ['inf_br', 'The reserve', 5]] }],
    ['bat_br', 'Mallet\'s artillery', 6, 3, { exp: 200, grav: 2, delar: [['art_br', 'Guns', 10], ['inf_br', 'Covering force', 6]] }],
    ['div_br', 'Sampaio\'s division', 5, 4, { exp: 100, grav: 2, delar: [['inf_br', 'Line', 10], ['inf_br', 'The reserve', 7]] }],
    ['div_br', 'The Brazilian left', 2, 4, { grav: 2, delar: [['inf_br', 'Line', 10], ['art_br', 'Battery', 5]] }],
    ['div_br', 'Osório\'s reserve', 4, 6, { res: true, grav: 1, delar: [['inf_br', 'Line', 10], ['inf_br', 'The reserve', 6], ['art_br', 'Battery', 5]] }],
    ['ryt_br', 'The Brazilian cavalry', 2, 6, { res: true, delar: [['cav_br', 'Cavalry', 8]] }],
    ['div_ar', 'Paunero\'s corps', 11, 3, { grav: 1, delar: [['inf_ar', 'Line', 10], ['art_ar', 'Battery', 6], ['inf_ar', 'The reserve', 6]] }],
    ['div_ar', 'Emilio Mitre\'s corps', 10, 5, { res: true, grav: 1, delar: [['inf_ar', 'Line', 10], ['cav_ar', 'Cavalry', 5]] }],
    ['ryt_ar', 'Cáceres\'s cavalry', 13, 3, { delar: [['cav_ar', 'Cavalry', 8]] }],
    ['div_br', 'The depot guard', 6, 7, { grav: 1, delar: [['inf_br', 'Line', 8], ['inf_br', 'The reserve', 4]] }]],
  forst_trupper: [
    { tur: 2, sida: 'py', text: FT.SCEN.tuyuti.forst_trupper[0].text, enheter: [
      ['kol_py', 'Barrios\'s column', 1, 3, { karna: 'kol_barrios', trott: 1, delar: [['inf_py', 'First line', 10], ['inf_py', 'Second line', 10], ['cav_py', 'Cavalry', 5], ['coh_py', 'Rockets', 8]] }]] }],
  ai: { al: { stans: 'forsvar' } },
  seger: { sida: 'py', typ: 'ta', lysande: 6, seger: 8, slut: [[3, 'seger'], [2, 'taktisk']] },
  efter: FT.SCEN.tuyuti.efter,
  nasta: {}
};

// ═══════════════ CURUPAYTY, 22 september 1866 ═══════════════
FT.SCEN.curupayty = {
  id: 'curupayty', kort: 'Díaz\'s trenches against 20,000 attackers and the ironclads of the fleet. Paraguay\'s greatest victory.', namn: 'Curupayty', datum: '22 September 1866', plats: 'Curupayty on the River Paraguay', befal: 'diaz', befalNamn: 'General José Eduvigis Díaz',
  hist: 'About 20,000 Brazilians and Argentines stormed General Díaz\'s trenches, after the ironclads of the fleet had shelled them all morning. Behind the ramparts stood 5,000 men and 49 guns. The attack broke down in the mud in front of the ditch: the allies lost over 4,000 men, Paraguay 92. It was Paraguay\'s greatest victory of the war.',
  uppdrag: 'Hold the line for nine turns. All five flags still standing gives victory. If you also have three quarters of your strength left it is a brilliant victory.',
  tips: 'The batteries support the neighbour under attack, so keep them alive and resupply ammunition in quiet moments. The reserve plugs the gap where the line gives.',
  turer: 9, forst: 'py', lera: true, prestige: { py: 60, al: 150 },
  karta: [
    '~~.p....c.....p..mmm',
    '~~p.......p.......mm',
    '~~....p.......p..LLm',
    '~~f............pLLLL',
    '~~ttttftttttftttLLLL',
    '~~....e.......e..LLL',
    '~~e......e.......eeL',
    '~~............e...ee',
    '~~.....p....p.....pe',
    '~~p.........p...p..e',
    '~~...p..p.......p...',
    '~~.c......p....c....',
    '~~....p......p....p.'],
  vagar: [rad(8, 0, 3)],
  etiketter: [[0, 10, 'RÍO PARAGUAY', 2], [17, 4, 'Laguna Méndez', 1], [3, 11, 'Curuzú'], [8, 6, 'mud fields', 1]],
  mal: [
    { id: 'flod', q: 2, r: 3, namn: 'The river battery', agare: 'py', v: 30 },
    { id: 'vast', q: 6, r: 4, namn: 'The western entrenchment', agare: 'py', v: 30 },
    { id: 'ost', q: 12, r: 4, namn: 'The eastern entrenchment', agare: 'py', v: 30 },
    { id: 'lagoon', q: 15, r: 4, namn: 'The lagoon flank', agare: 'py', v: 30 },
    { id: 'hk', q: 8, r: 0, namn: 'Díaz\'s headquarters', agare: 'py', v: 40 }],
  enheter: [
    ['hart_py', 'The river battery', 2, 3, { exp: 100 }], ['inf_py', 'Batallón 4', 2, 4, { grav: 2 }], ['inf_py', 'Batallón 6', 3, 4, { grav: 2 }], ['art_py', 'Batería 3', 4, 4, { grav: 1 }],
    ['inf_py', 'Batallón 7', 5, 4, { grav: 2 }], ['hart_py', 'The western entrenchment', 6, 4, { exp: 100 }], ['inf_py', 'Batallón 9', 7, 4, { grav: 2 }], ['inf_py', 'Batallón 12', 8, 4, { grav: 2 }],
    ['art_py', 'Batería 4', 9, 4, { grav: 1 }], ['inf_py', 'Batallón 13', 10, 4, { grav: 2 }], ['inf_py', 'Batallón 20', 11, 4, { grav: 2 }], ['hart_py', 'The eastern entrenchment', 12, 4, { exp: 100 }],
    ['inf_py', 'Batallón 27', 13, 4, { grav: 2 }], ['art_py', 'Batería 5', 14, 4, { grav: 1 }], ['inf_py', 'Batallón 36', 15, 4, { grav: 2 }],
    ['coh_py', 'Cohetes Congreve', 9, 3], ['inf_py', 'Batallón 40', 8, 2, { exp: 200, karna: 'bat40' }], ['cav_py', 'Regimiento 13', 11, 1], ['cha_py', 'Chata', 1, 2],
    // Brasilien (väster, Porto Alegre)
    ['inf_br', '1º de Linha', 3, 8], ['inf_br', '11º Voluntários', 4, 9], ['inf_br', '5º Voluntários', 5, 8], ['inf_br', '29º Voluntários', 6, 9], ['inf_br', '34º Voluntários', 7, 8],
    ['inf_br', '47º Voluntários', 8, 9], ['inf_br', '8º de Linha', 4, 10], ['inf_br', '16º de Linha', 7, 10], ['art_br', 'Battery 1', 6, 10], ['art_br', 'Battery 2', 9, 10], ['cav_br', '2º Cavalaria', 3, 11],
    // Argentina (öster, Paunero och Emilio Mitre)
    ['inf_ar', '1º de Línea', 10, 8], ['inf_ar', '3º de Línea', 11, 9], ['inf_ar', '4º de Línea', 12, 8], ['inf_ar', '6º de Línea', 13, 9], ['inf_ar', 'Santafesino', 14, 8],
    ['inf_ar', 'Guardia Nacional 1', 15, 9], ['inf_ar', 'Guardia Nacional 2', 16, 8], ['art_ar', 'Batería Vedia', 13, 10], ['cav_ar', 'Regimiento 1', 15, 11],
    // Flottan
    ['art_br', 'Battery 3', 4, 11], ['art_ar', 'Batería Nelson', 11, 11],
    ['enc_br', 'Brasil', 0, 6], ['enc_br', 'Barroso', 1, 7], ['enc_br', 'Tamandaré', 0, 8]],
  forst_trupper: [
    { tur: 4, sida: 'al', text: 'The second wave advances from the camp at Curuzú!', enheter: [
      ['inf_br', '2º de Linha', 4, 12], ['inf_br', '36º Voluntários', 6, 12], ['inf_br', '41º Voluntários', 8, 12],
      ['inf_ar', '2º de Línea', 11, 12], ['inf_ar', 'Guardia Nacional 3', 13, 12], ['inf_ar', 'Guardia Nacional 4', 15, 12]] }],
  ai: { al: { stans: 'anfall', mod: 1.6 } },
  seger: { sida: 'py', typ: 'hall', slut: [[5, 'seger'], [4, 'taktisk']] },
  dom: function (G, helTur, x) {
    if (x.mina === 5 && ((helTur && G.tur >= G.scen.turer) || !x.levE) && FT.styrka(G, 'py') >= G.start.py * 0.75) return 'lysande';
    return undefined;
  },
  efter: {
    lysande: 'Not a flag lost. The allied columns are left lying in the mud in front of the ditch, just as on 22 September 1866.',
    seger: 'The line gave at one point but held. The allies fall back towards Curuzú.',
    taktisk: 'Curupayty holds, but only just, and at a price the real victory never cost.',
    nederlag: 'The line is broken and the road to Humaitá lies open. In reality Díaz held it with the loss of 92 men.' },
  nasta: { lysande: 'h_curuzu' }
};

// ═══════════════ HYPOTETISKT: Paso de la Patria, slutet av maj 1866 ═══════════════
FT.SCEN.h_patria = {
  id: 'h_patria', kort: 'The beaten allied army is crowded together against the Paraná at the landing place, with the guns of the fleet as its only protection.', namn: 'Drive them into the river', datum: 'late May 1866 (hypothetical)', plats: 'Paso de la Patria on the Paraná', befal: 'lopez', befalNamn: 'Marshal Francisco Solano López', hyp: true,
  hist: 'In reality Tuyutí ended in catastrophe for Paraguay. But what if the columns had struck at the same time and the allied army had been broken? Then the remnants would have been crowded together against the Paraná at the landing place, with the guns of the fleet as their only protection.',
  uppdrag: 'Take Fort Itapirú, the field hospital and the village of Paso de la Patria before the army has time to dig in or be shipped across. By turn eight gives a brilliant victory, turn ten a victory.',
  tips: 'The fleet reaches two to three hexes in from the bank. The ironclad you cannot harm, but the wooden gunboats cannot stand up to the field battery.',
  turer: 11, forst: 'py', prestige: { py: 60, al: 60 },
  karta: [
    'pp...p....pp....p..m',
    'p......p.......p..mm',
    'eeeeebeeeebeeeebeeee',
    'eeeeebeeeebeeeebeeee',
    '..p.......p.....p...',
    '.....p........p.....',
    '...tt....ttt....tt..',
    '.p......p.....p....L',
    '.....l...c......LLLe',
    '..p.........pc..LLee',
    '....f.......v.....ee',
    '~~~~~~~~~~~~~~~~~~~~',
    '~~~~~~~~~~~~~~~~~~~~'],
  vagar: [rad(5, 0, 5), rad(10, 0, 5), rad(15, 0, 5), [[10, 6], [10, 7], [9, 8], [10, 8], [11, 9], [12, 10]]],
  etiketter: [[9, 12, 'RÍO PARANÁ', 1], [9, 3, 'ESTERO BELLACO DEL SUR', 1], [17, 8, 'lagoon', 1]],
  mal: [
    { id: 'itapiru', q: 4, r: 10, namn: 'Fort Itapirú', agare: 'al', v: 40 },
    { id: 'sjukhus', q: 9, r: 8, namn: 'The field hospital', agare: 'al', v: 20 },
    { id: 'patria', q: 12, r: 10, namn: 'Paso de la Patria', agare: 'al', v: 40 }],
  enheter: [
    ['inf_py', 'Batallón 40', 5, 1, { exp: 250, karna: 'bat40', str: 8 }], ['inf_py', 'Batallón 6', 4, 1, { str: 8 }], ['inf_py', 'Batallón 7', 6, 1, { str: 8 }],
    ['inf_py', 'Batallón 12', 10, 1, { str: 8 }], ['inf_py', 'Batallón 13', 9, 1, { str: 8 }], ['inf_py', 'Batallón 20', 11, 1, { str: 8 }],
    ['inf_py', 'Batallón 4', 15, 1, { str: 8 }], ['inf_py', 'Batallón 27', 14, 1, { str: 8 }], ['inf_py', 'Batallón 37', 16, 1, { str: 8 }],
    ['cav_py', 'Acá Carayá', 5, 0, { exp: 250, karna: 'carayá', str: 8 }], ['cav_py', 'Regimiento 13', 10, 0, { str: 8 }], ['cav_py', 'Regimiento 3', 15, 0, { str: 8 }], ['cav_py', 'Regimiento 9', 12, 0, { str: 8 }],
    ['coh_py', 'Cohetes Marcó', 8, 0], ['coh_py', 'Cohetes Barrios', 13, 0], ['art_py', 'Batería Bruguez', 7, 0],
    ['inf_br', '4º Voluntários', 3, 6, { str: 7 }], ['inf_br', '6º Voluntários', 4, 6, { str: 8 }], ['inf_br', '2º Voluntários', 9, 6, { str: 7 }], ['inf_br', '9º Voluntários', 10, 6, { str: 8 }], ['inf_br', '1º de Linha', 11, 6, { str: 7 }],
    ['inf_ar', '1º de Línea', 16, 6, { str: 7 }], ['inf_ar', '6º de Línea', 17, 6, { str: 7 }], ['inf_ar', 'Guardia Nacional 1', 14, 7, { str: 8 }],
    ['inf_uy', 'Florida', 9, 8, { str: 6, exp: 250 }], ['art_br', 'Mallet I', 5, 8, { str: 8, exp: 200 }], ['art_br', 'Sampaio Battery', 12, 9, { str: 7 }], ['art_ar', 'Batería Vedia', 13, 9, { str: 7 }],
    ['inf_br', '13º de Linha', 4, 10, { str: 9 }], ['inf_ar', 'Legión Militar', 12, 10, { str: 9 }], ['cav_br', '2º Cavalaria', 7, 8, { str: 7, res: true }],
    ['enc_br', 'Tamandaré', 6, 11], ['can_br', 'Araguari', 11, 11], ['can_br', 'Ivaí', 15, 11]],
  ai: { al: { stans: 'forsvar' } },
  // Gäller bara när dina egna skepp kommer (segern vid Goya): de allierade förstår vad skeppen betyder och svarar på två håll
  strand: {
    mal: [{ id: 'vagnar', q: 10, r: 1, namn: 'The ammunition wagons', agare: 'py', v: 30, egen: { ammo: true, hall: 'Wagons held', taget: 'Wagons lost', kort: 'Hold them. If the enemy takes the wagons, no one can resupply ammunition.', tillbaka: 'The enemy has taken the wagons. Take them back.', forlust: 'No one can resupply ammunition.', slut: 'The ammunition wagons were lost' } }],
    rubrik: 'The ships or the battle?',
    text: ['The Allies are rolling every gun they have down towards the shore. The steamers are made of wood, and if they lie still within range they will be gone in a couple of turns.',
      'Will you go to the shore and take the guns, or sacrifice the ships and press on? Whoever goes there is missing somewhere else.',
      'Do not leave the ammunition wagons north of the marsh unguarded. If the enemy takes them, no one can resupply, and the victory will not be brilliant.'],
    senare: [
      { tur: 4, sida: 'al', text: 'They have seen your ships. Guns are being rolled down to the shore!', enheter: [['art_br', 'Mallet II', 9, 9, { str: 8, exp: 100 }], ['art_br', 'Mallet III', 12, 8, { str: 8, exp: 100 }]] },
      { tur: 6, sida: 'al', text: 'Horsemen have got round the marsh in the east. They are heading for your ammunition wagons!', visa: 'vagnar', enheter: [['cav_ar', 'Regimiento 1', 19, 1, { str: 6, mot: 'vagnar' }], ['cav_ar', 'Regimiento 4', 18, 0, { str: 6, mot: 'vagnar' }]] }] },
  seger: { sida: 'py', typ: 'ta', lysande: 8, seger: 10, slut: [[2, 'taktisk']] },
  efter: {
    lysande: 'The allied army no longer exists on Paraguayan soil. The fleet is still on the river, but it has no army to carry.',
    seger: 'The landing place is taken. What is left of the army has been rescued across to Corrientes under the guns of the fleet.',
    taktisk: 'The bridgehead has shrunk to a strip under the guns of the fleet. The allies are still there, but they cannot move.',
    nederlag: 'The bridgehead held. The guns of the fleet and the hastily dug ramparts were enough, and the allies get time to recover.' },
  nasta: {}
};

// ═══════════════ YTORORÓ, 6 december 1868 ═══════════════
/* Bron togs, förlorades och togs igen. Spelaren försvarar den södra stranden med omkring 5 000 man och två batterier. Brigaden med 1º, 13º, 34º och 48º
   stormar först, sedan Gurjãos division. Tur 6 rider Caxias själv mot bron (glod: hårdare anfall i två turer), och tur 9 kommer Osório från öster. I verkligheten
   kom han för sent. Bron sprängd av elitstyrkan: se K.FORARBETE i ft_krig.js. Övriga förbandsnummer är ungefärliga. */
FT.SCEN.ytororo = {
  id: 'ytororo', kort: 'Caxias has gone round the Pikysyry line through the Chaco. Caballero tries to stop him at the bridge over the Ytororó stream.', namn: 'Ytororó', datum: '6 December 1868', plats: 'the Ytororó stream, north of Villeta', befal: null, befalNamn: 'General Bernardino Caballero',
  hist: 'Caxias had landed behind López\'s line and came from the north. The road south crossed a single narrow bridge, and there stood General Caballero with about 5,000 men and twelve guns. The bridge was taken, lost and taken again for several hours. In the end Caxias drew his sabre and rode forward himself. General Osório was to have come round from the east, but the road was longer than on the map, and when he arrived it was over.',
  uppdrag: 'Hold the bridgehead, the battery height and the road to Villeta for ten turns. All three give a victory. If you also have half your strength left, it is a brilliant victory.',
  tips: 'Only one unit at a time fits on the bridge. If you lose the bridgehead, take it back while they are few. Save something for the east, for Osório is looking for the way round.',
  turer: 10, forst: 'py', borja: [10, 7], prestige: { py: 70, al: 120 },
  karta: [
    'mmm..p..mm..m..p.mmm',
    'mm..p...m...m....pmm',
    'mmm....p.....p..mmmm',
    'mmmm..m.......m.mmmm',
    'mm.mm...p...m..mm.mm',
    'aaaaaaaaaabaaaaaaaaa',
    'mm.p..m..tttmm..p..m',
    'm.....t..p...t....p.',
    '..p.....l...l.......',
    '...p........p....p..',
    '.p....c.....p......p',
    '....p....p.....p....',
    '..p.....p....p....p.'],
  vagar: [rad(10, 0, 12)],
  etiketter: [[15, 5, 'ARROYO YTORORÓ', 1], [10, 5, 'The bridge']],
  mal: [
    { id: 'bron', q: 10, r: 6, namn: 'The bridgehead', agare: 'py', v: 40 },
    { id: 'hojd', q: 12, r: 8, namn: 'The battery height', agare: 'py', v: 30 },
    { id: 'vag', q: 10, r: 11, namn: 'The road to Villeta', agare: 'py', v: 30 }],
  enheter: [
    ['inf_py', 'Batallón 40', 10, 6, { exp: 250, karna: 'bat40', str: 10, grav: 1 }], ['inf_py', 'Batallón 12', 9, 6, { str: 10, grav: 1 }], ['inf_py', 'Batallón 13', 11, 6, { str: 10, grav: 1 }],
    ['art_py', 'Batería Caballero', 12, 8, { str: 10, grav: 1 }], ['art_py', 'Batería 2', 8, 8, { str: 10, grav: 1 }], ['inf_py', 'Batallón 20', 10, 8, { str: 10 }],
    // överste Serranos fotfolk
    ['inf_py', 'Batallón 24', 11, 9, { str: 9, res: true }], ['inf_py', 'Batallón 9', 9, 10, { str: 9, res: true }],
    ['cav_py', 'Acá Carayá', 13, 9, { exp: 250, karna: 'carayá', str: 9, res: true }], ['cav_py', 'Regimiento 13', 7, 9, { str: 9, res: true }], ['cav_py', 'Regimiento 8', 12, 11, { str: 9, res: true }],
    // överste Fernando Machados brigad och Niederauers ryttare
    ['inf_br', '1º de Linha', 10, 4, { str: 8 }], ['inf_br', '13º de Linha', 10, 3, { str: 8 }], ['inf_br', '34º Voluntários', 9, 3, { str: 8 }], ['inf_br', '48º Voluntários', 11, 3, { str: 8 }],
    ['cav_br', '6º Cavalaria', 10, 1, { str: 8 }], ['art_br', 'Battery 1', 9, 2, { str: 8 }]],
  forst_trupper: [
    { tur: 2, sida: 'al', text: 'Argolo is cutting paths through the forest. The guns are reaching the stream!', enheter: [['art_br', 'Battery 2', 12, 2, { str: 8 }]] },
    { tur: 3, sida: 'al', text: 'General Gurjão\'s division is marching on the bridge!', enheter: [
      ['inf_br', '2º de Linha', 10, 1, { str: 7 }], ['inf_br', '26º Voluntários', 9, 1, { str: 7 }], ['inf_br', '40º Voluntários', 11, 1, { str: 7 }]] },
    { tur: 6, sida: 'al', text: 'Caxias draws his sabre and rides for the bridge himself. He is sixty-five years old. “Sigam-me os que forem brasileiros!” Follow me, those of you who are Brazilians!', visa: 'bron', tal: 'slag_pt_caxias', glod: { v: 2, turer: 2, namn: 'Caxias leads' }, enheter: [
      ['cav_br', 'Caxias\'s escort', 10, 1, { str: 8, exp: 200 }], ['inf_br', '16º de Linha', 10, 0, { str: 8, exp: 100 }], ['inf_br', '23º Voluntários', 9, 0, { str: 8 }]] },
    { tur: 9, sida: 'al', text: 'Osório has found the way round. His corps is in sight to the east!', enheter: [
      ['cav_br', '3º Cavalaria', 19, 8, { str: 8 }], ['cav_br', '5º Cavalaria', 19, 9, { str: 8 }], ['inf_br', '9º de Linha', 19, 10, { str: 8 }]] }],
  ai: { al: { stans: 'anfall', mod: 1.5 }, py: { stans: 'forsvar' } },
  seger: { sida: 'py', typ: 'hall', slut: [[3, 'seger'], [2, 'taktisk']] },
  dom: function (G, helTur, x) {
    if (x.mina === 3 && ((helTur && G.tur >= G.scen.turer) || !x.levE) && FT.styrka(G, 'py') >= G.start.py * 0.5) return 'lysande';
    return undefined;
  },
  efter: {
    lysande: 'When the sun goes down the southern bank is yours, and your corps is still there. Caxias has no road south.',
    seger: 'You hold the stream, but both sides have paid for every step. Caxias must look for another way.',
    taktisk: 'The crossing was lost, but the corps withdraws in good order and is there to fight another day.',
    nederlag: 'They got across, just as on 6 December 1868. Caballero gathers what is left and falls back south, towards the Avay stream.' },
  nasta: {}
};

// ═══════════════ HYPOTETISKT: Fällan vid Villeta, 8 december 1868 ═══════════════
/* Caxias har kommit söderut mellan bäckarna Ytororó och Avay, med floden i ryggen. Spelaren kommer från tre håll. Tre saker är slagets egna:
   färjorna (farja) sätter i land en bataljon varannan tur tills landningsplatsen tas eller ett eget fartyg ligger i vägen, utbrytningen mot Villeta
   börjar tur 6 (mot, motTur), och pansarskeppet som togs från kanoterna är med om det finns kvar (K.ANDRAT, kroken, i ft_krig.js).
   Förbandsnumren är ungefärliga. 1º och 13º de Linha och 34º och 48º Voluntários var med vid Ytororó. */
FT.SCEN.h_villeta = {
  id: 'h_villeta', kort: 'Caxias stands between two streams with the river at his back, and you come from three sides. Close the trap before he breaks out.', namn: 'The trap at Villeta', datum: '8 december 1868 (hypotetiskt)', plats: 'between Ytororó and Villeta', befal: null, befalNamn: 'General Bernardino Caballero', hyp: true,
  hist: 'This battle never took place. In reality Caxias took the bridge over the Ytororó on 6 December 1868, got his cavalry across the river at Ypané and went on south. But what if the bridge had held? Then he would have had to find a way along the bank, narrow and out of touch with his own line, with the river at his back and the marshes of the Chaco on the other side.',
  uppdrag: 'Take Puerto Ypané, Caxias\'s headquarters and the battery on the height. By turn nine gives a brilliant victory, by turn eleven a victory. Hold Villeta: if he gets through there, the trap is open.',
  tips: 'Every other turn the ferries land another battalion at Puerto Ypané. They stop when you have taken the place, or when a ship of yours is in the way.',
  turer: 12, forst: 'py', borja: [9, 13], prestige: { py: 70, al: 60 },
  karta: [
    'm~~~..p..mm..p...p.mmm',
    'm~~~.p....m...p...p.mm',
    'm~~~aaaaaaabaaaaaaaaaa',
    'm~~~..p......p....mmmm',
    'm~~~p...t......p...mmm',
    'm~~~..t..p.c..l.....p.',
    'm~~~c...........t..p..',
    'm~~~..t..p..l...t.....',
    'm~~~.p........p......p',
    'm~~~...p.tt.....p..m..',
    'm~~~p........p....mmm.',
    'm~~~aaaaaabaaaaaaaaaaa',
    'm~~~..vv....p...p...mm',
    'm~~~.pv....p......p..m'],
  vagar: [rad(11, 0, 7), [[10, 8], [10, 9], [10, 10], [10, 11], [10, 12], [9, 12], [8, 12], [7, 12]], [[10, 6], [9, 6], [8, 6], [7, 6], [6, 6], [5, 6], [4, 6]]],
  etiketter: [[2, 7, 'RÍO PARAGUAY', 2], [15, 2, 'ARROYO YTORORÓ', 1], [15, 11, 'ARROYO AVAY', 1], [11, 2, 'The bridge'], [10, 11, 'The ford']],
  mal: [
    { id: 'ypane', q: 4, r: 6, namn: 'Puerto Ypané', agare: 'al', v: 40 },
    { id: 'caxias', q: 11, r: 5, namn: 'Caxias\'s headquarters', agare: 'al', v: 40 },
    { id: 'hojden', q: 12, r: 7, namn: 'The battery on the height', agare: 'al', v: 30 },
    { id: 'villeta', q: 7, r: 12, namn: 'Villeta', agare: 'py', v: 30, egen: { hall: 'Villeta held', taget: 'Villeta lost', kort: 'Hold the village. If Caxias gets through here the trap is open, and the victory will not be brilliant.', tillbaka: 'Caxias has broken through here. Take the village back and close the trap.', forlust: 'The trap is open.', slut: 'Caxias broke through at Villeta' } }],
  farja: { sida: 'al', mal: 'ypane', fran: 3, led: [[1, 6], [2, 6], [3, 6]], text: 'The ferries have landed another battalion at Puerto Ypané.', stopp: 'The ferries from the Chaco turn back. Your ironclad is in the way.',
    enheter: [['inf_br', '26º Voluntários', 5, 6, { str: 5 }], ['inf_br', '11º de Linha', 5, 6, { str: 5 }], ['inf_br', '40º Voluntários', 5, 6, { str: 5 }]] },
  enheter: [
    // Caballero i norr, vid bron som höll
    ['inf_py', 'Batallón 40', 11, 1, { exp: 250, karna: 'bat40', str: 7 }], ['inf_py', 'Batallón 12', 10, 1, { str: 6 }], ['inf_py', 'Batallón 13', 12, 1, { str: 6 }], ['inf_py', 'Batallón 20', 11, 0, { str: 6 }],
    ['cav_py', 'Regimiento 13', 8, 1, { str: 6 }], ['art_py', 'Batería Caballero', 12, 0, { str: 6 }],
    // Reserven från Pikysyry i söder
    ['inf_py', 'Batallón de Rifleros', 10, 12, { exp: 150, str: 7 }], ['inf_py', 'Batallón 3', 9, 12, { str: 7 }], ['inf_py', 'Batallón 6', 11, 12, { str: 7 }], ['inf_py', 'Batallón 23', 8, 12, { str: 6 }], ['inf_py', 'Batallón 38', 7, 12, { str: 6 }],
    ['cav_py', 'Acá Verá', 13, 12, { exp: 150, str: 7 }], ['coh_py', 'Cohetes Congreve', 10, 13, { str: 7 }], ['art_py', 'Batería Pikysyry', 9, 13, { str: 7 }],
    // Caxias: bron har kostat honom många
    ['inf_br', '1º de Linha', 11, 4, { str: 6, grav: 1 }], ['inf_br', '13º de Linha', 9, 4, { str: 6, grav: 1 }], ['inf_br', '34º Voluntários', 13, 4, { str: 7 }],
    ['inf_br', '2º de Linha', 11, 5, { str: 9, exp: 100 }], ['art_br', 'Mallet I', 12, 7, { str: 8, exp: 100 }], ['art_br', 'Mallet II', 8, 7, { str: 8 }],
    ['inf_br', '48º Voluntários', 10, 9, { str: 7, mot: 'villeta', motTur: 6 }], ['inf_br', '9º de Linha', 9, 9, { str: 8, mot: 'villeta', motTur: 6 }], ['inf_br', '16º de Linha', 12, 8, { str: 8 }],
    ['inf_br', '27º Voluntários', 16, 6, { str: 7, grav: 1 }], ['inf_br', '36º Voluntários', 16, 7, { str: 7 }],
    ['inf_br', '10º de Linha', 4, 6, { str: 5 }], ['inf_br', '24º Voluntários', 6, 7, { str: 5 }],
    ['cav_br', '6º Cavalaria', 13, 6, { str: 7, res: true }], ['cav_br', '2º Cavalaria', 8, 8, { str: 7, mot: 'villeta', motTur: 6 }],
    ['enc_br', 'Bahia', 2, 4]],
  forst_trupper: [
    { tur: 3, sida: 'py', text: 'Rivarola\'s horsemen break out of the forest in the east!', enheter: [
      ['cav_py', 'Acá Carayá', 20, 6, { exp: 250, karna: 'carayá', str: 7 }], ['cav_py', 'Regimiento 8', 20, 7, { str: 6 }], ['cav_py', 'Regimiento 21', 20, 5, { str: 6 }]] },
    { tur: 6, sida: 'al', text: 'Caxias is trying to break out to the south, towards Villeta!', visa: 'villeta', enheter: [] }],
  ai: { al: { stans: 'forsvar' } },
  seger: { sida: 'py', typ: 'ta', lysande: 9, seger: 11, slut: [[2, 'taktisk']] },
  efter: {
    lysande: 'The landing place is yours, the height is yours, and the road south is closed. Towards evening it falls silent between the streams.',
    seger: 'The ring is closed, but it cost time. Caxias\'s corps is stuck between the streams with the river at its back.',
    taktisk: 'Caxias has lost much, but not everything. He holds a strip of the bank, and behind it the ferries are running.',
    nederlag: 'The ring was never closed. More battalions came across the river than you had units to meet them with.' },
  nasta: {}
};

// ═══════════════ AVAY, 11 december 1868 ═══════════════
/* Spelaren ska inte vinna fältet utan få ut så många som möjligt (utgang i ft_regler.js), och varje tur som höjden hålls ger López tid (rakna).
   Regnet kommer tur 3. Utan gevären från Cerrito är det bäst att gå tidigt. Med dem (spe_py, K.FORARBETE i ft_krig.js) går det att stanna och
   hålla anfallet nere med eld medan kärrorna kommer undan. Ryttarna från båda sidor är på väg mot vägen ut (mot: 'vag').
   Terrängen är förenklad och förbandsnumren är ungefärliga. */
FT.SCEN.avay = {
  id: 'avay', kort: 'Caballero\'s corps stands alone on a hill by the Avay stream, and rain is gathering. Get as many out as possible before the ring closes.', namn: 'Avay', datum: '11 December 1868', plats: 'the Avay stream, east of Villeta', befal: null, befalNamn: 'General Bernardino Caballero',
  hist: 'Five days after Ytororó, General Caballero stood on a hill south of the Avay stream with just over 5,000 men and eighteen guns. Caxias came with almost 19,000. A downpour made the flintlocks useless, and the fight was fought with bayonet and lance. General Osório attacked in the centre and was hit in the jaw by a rifle bullet, but fought on. Meanwhile Andrade Neves and João Manuel Mena Barreto each rode round a flank and met behind the hill. After about five hours the corps had been destroyed. Only a small group got away, and Caballero was one of them.',
  uppdrag: 'Get as many as possible out to the south, towards Lomas Valentinas. Those standing on the way out when the turn ends have got away. At the same time, hold the hill as long as you dare: every turn gives López time.',
  tips: 'Start with the carts, because they are slow. The rain comes on turn 3, and horsemen come round from the west on turn 3 and from the east on turn 4. They are after the road south.',
  turer: 9, forst: 'py', borja: [9, 8], prestige: { py: 40, al: 120 }, vader: { 1: 'klart', 3: 'regn', 9: 'klart' }, lerigt: true, skyfall: 4,
  karta: [
    '..p....m....p..m...',
    '.m...p......m...p..',
    '...p...l.....p....m',
    'm....p...p.......p.',
    '..m.......p...m....',
    'aaaaaaaaabaaaaaaaaa',
    '.p..m...p...p..m...',
    '....p..l....l...p..',
    'p.....lll.lll....p.',
    '...p...l...l....p..',
    '.p...p.......p.....',
    '...m....p...m....p.',
    'p.....p.......p....',
    '.m..p.......p...m..',
    '...p...p...p......p'],
  vagar: [rad(9, 0, 14)],
  etiketter: [[15, 5, 'ARROYO AVAY', 1], [9, 5, 'The ford'], [9, 14, 'To Lomas Valentinas']],
  mal: [
    { id: 'hojd', q: 9, r: 8, namn: 'The high ground', agare: 'py', v: 20 },
    { id: 'vag', q: 9, r: 12, namn: 'The way out', agare: 'py', v: 20 }],
  utgang: { sida: 'py', rutor: [[8, 14], [9, 14], [10, 14]] }, rakna: 'hojd',
  enheter: [
    ['inf_py', 'Batallón 40', 9, 6, { exp: 250, karna: 'bat40', str: 9, grav: 1 }], ['inf_py', 'Batallón 12', 8, 6, { str: 9, grav: 1 }], ['inf_py', 'Batallón 13', 10, 6, { str: 9, grav: 1 }],
    ['inf_py', 'Batallón 20', 7, 7, { str: 8 }], ['inf_py', 'Batallón 9', 11, 7, { str: 8 }], ['inf_py', 'Batallón 24', 9, 8, { str: 8 }], ['inf_py', 'Batallón 3', 8, 9, { str: 8, res: true }], ['inf_py', 'Batallón 38', 10, 9, { str: 8, res: true }],
    ['art_py', 'Batería Caballero', 8, 7, { str: 8 }], ['art_py', 'Batería 2', 10, 7, { str: 8 }],
    ['cav_py', 'Acá Carayá', 9, 10, { exp: 250, karna: 'carayá', str: 8, res: true }], ['cav_py', 'Regimiento 13', 6, 9, { str: 8 }], ['cav_py', 'Regimiento 8', 12, 9, { str: 8 }],
    ['tro_py', 'The first carts', 9, 9, {}], ['tro_py', 'The last carts', 9, 7, {}],
    // Osórios kår längst fram, med Mallets kanoner och Câmaras ryttare
    ['inf_br', '9º de Linha', 9, 4, { str: 10 }], ['inf_br', '36º Voluntários', 8, 4, { str: 10 }], ['inf_br', '27º Voluntários', 10, 4, { str: 10 }], ['inf_br', '11º de Linha', 7, 4, { str: 10 }], ['inf_br', '4º Voluntários', 11, 4, { str: 10 }], ['inf_br', '8º de Linha', 9, 2, { str: 10 }],
    ['cav_br', 'Câmara\'s horsemen', 5, 4, { str: 9, exp: 100 }], ['cav_br', '5º Cavalaria', 13, 4, { str: 9 }], ['art_br', 'Osório Battery', 8, 3, { str: 9 }], ['art_br', 'Battery 2', 10, 3, { str: 9 }]],
  forst_trupper: [
    { tur: 2, sida: 'py', text: 'Scouts: horsemen are crossing the stream far to the west. In one turn they will be here, and they are making for the way out!', visa: 'vag', enheter: [] },
    { tur: 2, sida: 'al', text: 'José Luís Mena Barreto\'s corps reaches the stream behind Osório.', enheter: [
      ['inf_br', '10º de Linha', 8, 1, { str: 9 }], ['inf_br', '16º de Linha', 10, 1, { str: 9 }], ['inf_br', '40º Voluntários', 9, 1, { str: 9 }], ['inf_br', '48º Voluntários', 7, 1, { str: 9 }]] },
    { tur: 3, sida: 'al', text: 'Andrade Neves\'s horsemen are coming round from the west!', visa: 'vag', enheter: [
      ['cav_br', '3º Cavalaria', 0, 10, { str: 9, mot: 'vag' }], ['cav_br', '9º Cavalaria', 0, 11, { str: 9, mot: 'vag' }], ['cav_br', '20º Cavalaria', 0, 9, { str: 9, mot: 'vag' }]] },
    { tur: 4, sida: 'al', text: 'João Manuel Mena Barreto\'s horsemen are coming round from the east!', visa: 'vag', enheter: [
      ['cav_br', '1º Cavalaria', 18, 10, { str: 9, mot: 'vag' }], ['cav_br', '6º Cavalaria', 18, 11, { str: 9, mot: 'vag' }], ['cav_br', '10º Cavalaria', 18, 9, { str: 9, mot: 'vag' }]] },
    { tur: 5, sida: 'al', text: 'General Osório has been hit in the jaw, but he stays with his horsemen. Bittencourt\'s corps comes in from the reserve.', enheter: [
      ['inf_br', '1º de Linha', 9, 2, { str: 9 }], ['inf_br', '13º de Linha', 8, 2, { str: 9 }], ['inf_br', '34º Voluntários', 10, 2, { str: 9 }]] }],
  ai: { al: { stans: 'anfall', mod: 1.5 }, py: { stans: 'forsvar' } },
  seger: { sida: 'py', typ: 'hall', slut: [[2, 'seger']] },
  // De tre bataljonerna som får gevären från Cerrito (K.FORARBETE i ft_krig.js). n: hur många, skott: omgångar
  gevar: function (n, skott) { var l = [['Batallón 12', 8, 6, 9], ['Batallón 13', 10, 6, 9], ['Batallón 24', 9, 8, 8]].slice(0, n); return { bort: l.map(function (x) { return x[0]; }), till: l.map(function (x) { return ['spe_py', x[0], x[1], x[2], { str: x[3], ammo: skott, grav: 1 }]; }) }; },
  prova: { av: 'Try it with the rifles from Cerrito', pa: '✓ Three battalions have the rifles from Cerrito', med: function () { return FT.SCEN.avay.gevar(3, 4); } },
  undan: function (G) { var n = 0; G.ute.forEach(function (u) { n += u.str; }); return n / G.start.py; },
  dom: function (G, helTur, x) {
    if (x.levP && !(helTur && G.tur >= G.scen.turer) && x.levE) return null;
    var a = G.scen.undan(G), t = G.hallt; if (!x.levE) { a += FT.styrka(G, 'py') / G.start.py; t = G.scen.turer; }
    // två sätt att lyckas: få ut många, eller hålla höjden länge och ändå få ut en del
    if ((a >= 0.45 && t >= 4) || (a >= 0.33 && t >= 7)) return 'lysande';
    if (a >= 0.5 || (a >= 0.4 && t >= 4) || (a >= 0.25 && t >= 7)) return 'seger';
    if (a >= 0.25) return 'taktisk';
    return 'nederlag';
  },
  malText: function (G) { return 'Away ' + Math.round(100 * G.scen.undan(G)) + ' % · hill ' + G.hallt + (G.hallt === 1 ? ' turn' : ' turns'); },
  efter: {
    lysande: 'A large part of the corps is out on the road south, and behind them the rearguard is still standing in the rain, firing. When the ring closes there is almost nobody left to shut in. At Lomas Valentinas they have had time to dig.',
    seger: 'The rain falls on a long line of people heading south: battalions, horsemen, carts. Not everyone is there. But it is a corps that walks there, not a handful of survivors.',
    taktisk: 'A few battalions got out before the road was closed. The rest stayed on the hill in the rain. It is more than in reality, and it does not feel like a victory.',
    nederlag: 'The horsemen met behind the hill, just as on 11 December 1868. When the rain stops it is quiet by the stream. A small group follows Caballero south.' },
  nasta: {}
};

// ═══════════════ LOMAS VALENTINAS, 21–27 december 1868 ═══════════════
/* Slaget har två stormningar med några dagar emellan. Tur 1–5 är den 21 december: brasilianarna från norr, och Andrade Neves ryttare mot Potrero Mármol
   i öster. Inför tur 6 kommer uppehållet (uppehall): brevet på julafton, och spelaren hinner med två av fyra saker. Tur 6 är bombardemanget den 25 (bomb),
   och från tur 8, den 27, kommer argentinare och uruguayaner över Pikysyry i söder.
   De förband som kom undan vid Avay står med i linjen (veteraner, K.FORARBETE i ft_krig.js). Utan dem är linjen tunn, som i verkligheten.
   Pojkarna från Cerro León är historia. De blir aldrig förband som spelaren flyttar. Kartan är förenklad och förbandsnumren är ungefärliga. */
var VET_PLATS = { inf: [[7, 6], [10, 6], [5, 6], [12, 6], [9, 8], [8, 12], [12, 12], [4, 7]], art: [[10, 7], [6, 7]], cav: [[12, 8], [6, 9], [15, 9]] };
FT.SCEN.lomas = {
  id: 'lomas', kort: 'The headquarters on the hill of Itá Ybaté is the last thing standing between the allies and Asunción. Hold it for seven days.', namn: 'Lomas Valentinas', datum: '21–27 December 1868', plats: 'the hill of Itá Ybaté, south of Villeta', befal: 'lopez', befalNamn: 'Marshal Francisco Solano López',
  hist: 'The long trench along the Pikysyry stream faced south, and Caxias came from the north. On 21 December 1868 López had his brother, his brother-in-law and the bishop shot, accused of treason. The same day, at three in the afternoon, the Brazilians stormed Itá Ybaté in two columns. They took the first line and got almost all the way, but no further. On Christmas Eve the allies demanded that López surrender. He said no. On Christmas Day 46 guns fired on the hill, and on the 27th came the last attack, now with Argentines and Uruguayans. López rode away with a few men. Among those who stayed there were women, and boys of twelve and thirteen.',
  uppdrag: 'Hold the headquarters on Itá Ybaté for twelve turns. The northern trench and the road through Potrero Mármol count too: hold all three with almost half your strength left and it is a brilliant victory.',
  tips: 'They come from the north on the 21st and from every side on the 27th. If you lose the road in the east, nobody can refill ammunition. Save something for the south, and use the days in between well.',
  turer: 12, forst: 'py', borja: [9, 7], prestige: { py: 50, al: 120 }, dagar: { 1: '21 Dec', 6: '25 Dec', 8: '27 Dec' },
  karta: [
    '..p......m....p..mmm',
    '.p...ll......p...mmm',
    '...p.ll....p.....mm.',
    '..p.......p....p....',
    'm.....p......p......',
    '.p...p...p.......m..',
    'm...tttttttttt..mmm.',
    '.p..l..c.....l..mmm.',
    'p...l....l...l......',
    '....l..llfll.l......',
    '.p...l...c..l.....p.',
    'p......p......p..pmm',
    '...tttttttttttt..mmm',
    'aaaaaaaaaaaaaaaaaaaa',
    '..p....p....p...p...',
    '.....p......p....p..'],
  vagar: [[[8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 6]], [[9, 9], [9, 10], [9, 11], [9, 12]], [[9, 9], [10, 9], [11, 9], [12, 9], [13, 9], [14, 9], [15, 9], [16, 9], [17, 9], [18, 9], [19, 9]]],
  etiketter: [[5, 0, 'CUMBARITY', 1], [3, 13, 'ARROYO PIKYSYRY', 1], [19, 8, 'To Cerro León', 1], [8, 0, 'From Villeta', 1]],
  mal: [
    { id: 'hog', q: 9, r: 9, namn: 'Headquarters', agare: 'py', v: 50 },
    { id: 'grav', q: 8, r: 6, namn: 'Northern trench', agare: 'py', v: 30 },
    { id: 'vag', q: 17, r: 9, namn: 'Potrero Mármol', agare: 'py', v: 30, egen: { ammo: true, hall: 'The road east is held', taget: 'The road east is closed', kort: 'Hold the road. The cattle, the wagons and the reinforcements from Cerro León come this way.', tillbaka: 'The allies have closed the road east. Take it back.', forlust: 'No one can resupply ammunition.', slut: 'The road through Potrero Mármol was lost' } }],
  enheter: [
    // Norra graven
    ['inf_py', 'Batallón de Rifleros', 8, 6, { exp: 150, str: 8, grav: 1 }], ['inf_py', 'Batallón 6', 6, 6, { str: 7, grav: 1 }], ['inf_py', 'Batallón 23', 11, 6, { str: 7, grav: 1 }], ['inf_py', 'Batallón de Marina', 9, 6, { str: 7, grav: 1 }],
    ['hart_py', 'The Whitworth gun', 9, 7, { str: 6, grav: 1 }], ['art_py', 'Batería Itá Ybaté', 7, 7, { str: 7, grav: 1 }],
    // Kring högkvarteret och längs Pikysyry
    ['inf_py', 'Batallón 46', 9, 9, { str: 6, grav: 1 }], ['cav_py', 'Acá Verá', 10, 9, { exp: 150, str: 8, res: true }],
    ['inf_py', 'Batallón 18', 6, 12, { str: 6, grav: 1 }], ['inf_py', 'Batallón 27', 10, 12, { str: 6, grav: 1 }], ['art_py', 'Batería Pikysyry', 9, 11, { str: 6 }],
    ['cav_py', 'Regimiento 20', 17, 9, { str: 6 }],
    // Jacinto Machado Bittencourts kolonn (höger) och José Luís Mena Barretos (vänster)
    ['inf_br', '1º de Linha', 7, 3, { str: 9 }], ['inf_br', '13º de Linha', 8, 3, { str: 9 }], ['inf_br', '8º de Linha', 6, 3, { str: 9 }], ['inf_br', '16º de Linha', 8, 1, { str: 9 }],
    ['inf_br', '11º de Linha', 11, 3, { str: 9 }], ['inf_br', '36º Voluntários', 12, 3, { str: 9 }], ['inf_br', '40º Voluntários', 10, 2, { str: 8 }],
    ['art_br', 'Mallet I', 5, 2, { str: 9, exp: 100 }], ['art_br', 'Mallet II', 6, 2, { str: 9, exp: 100 }], ['art_br', 'Battery 3', 12, 1, { str: 8 }],
    ['cav_br', 'Câmara\'s horsemen', 14, 3, { str: 8, exp: 100 }], ['cav_br', '6º Cavalaria', 10, 0, { str: 8, res: true }]],
  forst_trupper: [
    { tur: 2, sida: 'al', text: 'Andrade Neves is riding round in the east, towards the cattle in Potrero Mármol!', visa: 'vag', enheter: [
      ['cav_br', '3º Cavalaria', 18, 3, { str: 8, mot: 'vag' }]] },
    { tur: 3, sida: 'al', text: 'Fresh battalions advance from Villeta.', enheter: [
      ['inf_br', '2º de Linha', 7, 0, { str: 8 }], ['inf_br', '10º de Linha', 9, 0, { str: 8 }]] },
    { tur: 8, sida: 'al', text: 'The Argentines and the Uruguayans are crossing the Pikysyry in the south!', visa: 'hog', enheter: [
      ['inf_ar', 'Córdoba', 7, 15, { str: 9 }], ['inf_ar', 'Santa Fe', 9, 15, { str: 9 }], ['inf_ar', '4º de Línea', 11, 15, { str: 9 }], ['inf_ar', '5º de Línea', 13, 15, { str: 9 }], ['inf_uy', 'The Uruguayans', 5, 15, { str: 7 }], ['art_ar', 'The Argentine battery', 8, 15, { str: 8 }]] },
    { tur: 9, sida: 'al', text: 'Cavalry is heading for Potrero Mármol again. The ring is closing!', visa: 'vag', enheter: [
      ['cav_br', '1º Cavalaria', 18, 3, { str: 8, mot: 'vag' }], ['cav_ar', 'Regimiento 3', 19, 15, { str: 7, mot: 'vag' }]] }],
  ai: { al: { stans: 'anfall', mod: 1.4 }, py: { stans: 'forsvar' } },
  // De som kom undan vid Avay: [[namn, typ, styrka, omgångar]] → förband i linjen. Gevären från Cerrito följer med om det finns patroner kvar.
  veteraner: function (l) {
    var n = { inf: 0, art: 0, cav: 0 }, till = [];
    (l || []).forEach(function (v) { var kl = FT.TYP[v[1]].kl; if (!n.hasOwnProperty(kl) || !VET_PLATS[kl][n[kl]]) return; var p = VET_PLATS[kl][n[kl]++], o = { str: Math.max(2, Math.min(10, v[2])), exp: v[0] === 'Batallón 40' || v[0] === 'Acá Carayá' ? 250 : 100, grav: 1 }; if (v[1] === 'spe_py') o.ammo = Math.max(1, v[3] || 1); if (v[0] === 'Batallón 40') o.karna = 'bat40'; if (v[0] === 'Acá Carayá') o.karna = 'carayá'; till.push([v[1], v[0], p[0], p[1], o]); });
    return till;
  },
  // Den lilla skaran som följde Caballero i verkligheten
  skaran: [['Acá Carayá', 'cav_py', 4]],
  prova: { av: 'Try it with the corps from Avay saved', pa: '✓ The corps from Avay stands in the line', annars: function () { return { till: FT.SCEN.lomas.veteraner(FT.SCEN.lomas.skaran) }; }, med: function () { return { till: FT.SCEN.lomas.veteraner([['Batallón 40', 'inf_py', 8], ['Batallón 12', 'inf_py', 7], ['Batallón 13', 'inf_py', 7], ['Batallón 24', 'inf_py', 7], ['Batallón 3', 'inf_py', 8], ['Batallón 38', 'inf_py', 8], ['Acá Carayá', 'cav_py', 8], ['Regimiento 13', 'cav_py', 7], ['Batería Caballero', 'art_py', 7]]) }; } },
  seger: { sida: 'py', typ: 'hall', slut: [[1, 'seger']] },
  vader: { 4: 'regn', 6: 'klart' }, skyfall: 2,
  bomb: { tur: 6, sida: 'al', runt: [9, 9, 6], text: 'Christmas Day. Forty-six guns open fire on the hill.' },
  uppehall: {
    tur: 6, antal: 2, rubrik: 'Christmas Eve 1868',
    text: ['The assault is over. The allies pull back to Cumbarity to put their ranks in order. In the dark Caballero and Valois Rivarola have retaken the trench with what was left of the escort.',
      'At seven in the morning a white flag comes. The letter says that López must lay down his arms within twelve hours. At three he sends his answer: no. Nobody asked you.',
      'People have come from Cerro León, Caapucú and Ypoá. Some are old, some are barely healed, and many are boys of twelve or thirteen in caps that are too big.',
      'You have time for two things before the guns begin.'],
    val: [
      { id: 'pojkar', namn: 'Send the boys and the wounded away', text: 'They leave tonight, east towards Cerro León. One of the battalions goes with them to carry.' },
      { id: 'grav', namn: 'Dig', text: 'Deeper trenches for everyone, in the south too. It helps against the bombardment.' },
      { id: 'kanon', namn: 'Fetch the guns between the lines', text: 'They were left behind on the 21st. One more battery, if you make it in time.' },
      { id: 'vag', namn: 'Hold the road east', text: 'The people from Ypoá build a rampart across the road in Potrero Mármol.' }],
    gor: function (G, v) {
      function har(x) { return v.indexOf(x) >= 0; }
      var plats = [[7, 2], [8, 2], [9, 2], [6, 2], [10, 2], [11, 2], [5, 3], [12, 2], [4, 2], [13, 3], [7, 0], [9, 0], [11, 0], [6, 0]], kan = [[5, 1], [6, 1], [5, 2], [12, 1]], ry = [[14, 2], [15, 2], [3, 2], [14, 0], [15, 0]], i = 0, k = 0, c = 0, egna = [];
      G.enh.forEach(function (u) { if (!u.alive) return; u.supp = 0; u.nere = u.ligger = false; u.moved = u.fired = false; if (u.sida === 'al' && u.T.mt !== 3) { G.at[u.r * G.W + u.q] = null; u.q = u.r = -9; } else egna.push(u); });
      G.enh.forEach(function (u) { if (!u.alive || u.sida !== 'al' || u.T.mt === 3) return; var p = u.T.kl === 'art' ? kan[k++ % kan.length] : u.T.kl === 'cav' ? ry[c++ % ry.length] : plats[i++ % plats.length]; FT.stall(G, u, p[0], p[1], true); u.str = Math.min(10, u.str + 2); u.ammo = u.T.ammo; u.ent = 0; u.mot = null; });
      G.mal.forEach(function (m) { m.agare = 'py'; });      // graven togs tillbaka i mörkret, och ryttarna i öster red hem med boskapen
      if (har('grav')) G.djupt = 'py';
      egna.forEach(function (u) { u.str = Math.min(10, u.str + 1); if (!u.T.rep) u.ammo = u.T.ammo; u.ent = Math.max(u.ent, Math.min(FT.maxEnt(G, u), (FT.terr(G, u.q, u.r).ent || 0) + (har('grav') ? 3 : 0))); });
      FT.nyEnhet(G, ['inf_py', 'The people from Cerro León', 9, 10, { str: 6 }]); if (!har('pojkar')) FT.nyEnhet(G, ['inf_py', 'The people from Caapucú', 7, 11, { str: 6 }]);
      if (har('kanon')) FT.nyEnhet(G, ['art_py', 'The recovered guns', 8, 7, { str: 7, grav: 1 }]);
      if (har('vag')) { var w2 = G.at[9 * G.W + 17]; if (w2) FT.stall(G, w2, 16, 10); var y = FT.nyEnhet(G, ['inf_py', 'The people from Ypoá', 17, 9, { str: 7 }]); y.ent = 4; }
    } },
  efterTur: function (G) { var h = G.mal[0]; G.utanHog = h.agare === 'py' ? 0 : (G.utanHog || 0) + 1; },
  dom: function (G, helTur, x) {
    var h = G.mal[0].agare === 'py', gr = G.mal[1].agare === 'py', v = G.mal[2].agare === 'py', s = FT.styrka(G, 'py') / G.start.py;
    if (!x.levP) return 'nederlag';
    if (!x.levE) return s >= 0.45 ? 'lysande' : 'seger';
    if (!helTur) return null;
    if (!h && G.tur !== G.scen.uppehall.tur - 1 && (G.utanHog || 0) >= 1) return v && s >= 0.25 ? 'taktisk' : 'nederlag';      // två turer i följd utan högkvarteret: det är över
    if (G.tur < G.scen.turer) return null;
    if (!h) return v && s >= 0.25 ? 'taktisk' : 'nederlag';
    if (gr && v && s >= 0.45) return 'lysande';
    return gr || v ? 'seger' : 'taktisk';
  },
  malText: function (G) { var n = G.mal.filter(function (m) { return m.agare === 'py'; }).length; return '⚑ ' + n + '/3' + (G.mal[0].agare === 'py' ? '' : ' · the headquarters is taken!'); },
  efter: {
    lysande: 'On the evening of 27 December it is quiet around Itá Ybaté. The trench holds, the road is open, and Caxias counts his dead for the third time in a month. In Rio de Janeiro someone begins to ask what the war is for.',
    seger: 'The hill holds. Around it there is hardly anyone who is not wounded. The allies pull back towards Villeta, and the road to Asunción is still closed.',
    taktisk: 'At dusk what is left of the army walks east, towards Cerro León. Nobody gave the order, and nobody stopped them. López has already ridden off.',
    nederlag: 'The ring closed, just as on 27 December 1868. López rode away with a few. The others had no horses.' },
  nasta: {}
};

// ═══════════════ PIRIBEBUY, 12 augusti 1869 ═══════════════
/* Det första räddningsslaget. Staden går inte att hålla, och spelet säger det. I stället står en ny vagn vid kyrkan varje morgon (vagnar), sex i rad så länge
   kyrkan hålls, och spelaren bestämmer vad var och en ska lasta: människor, riksarkivet, statens tryckpress eller marskalkens silver. Det som kommer ut
   norrut räknas i "Det som finns kvar" (K.kvar i ft_krig.js). Slaget är över när sista vagnen är ute eller tagen: ingen behöver hålla ut för sakens skull.
   Arkivet, statskassan och tryckpressen fanns i staden på riktigt. Vägen ut norrut är spelets påhitt: staden var omringad. Försvararnas förband är inte
   kända, och därför heter de efter den del av vallen de står på. Kvinnor och pojkar stod också där. Det sägs i texten, aldrig i ett förbandsnamn. */
FT.SCEN.piribebuy = {
  id: 'piribebuy', kort: 'The country\'s third capital is a village with an earth rampart. It cannot be held. The question is what gets out before it falls.', namn: 'Piribebuy', datum: '12 August 1869', plats: 'in the Cordillera, east of Asunción', befal: null, befalNamn: 'Lieutenant Colonel Pedro Pablo Caballero',
  hist: 'When the army was beaten the government moved here, and with it the national archive, the treasury and the state printing press. As late as July the press was putting out a newspaper. Hundreds of wounded lay in a long barn. Lieutenant Colonel Caballero asked the families to go to the forest, but most of them stayed. On 12 August 1869 the Count of Eu placed about 20,000 men and 47 guns around the town. On the rampart stood roughly 1,600: soldiers, old men, women and boys. They beat back two assaults. The third got in. The archive was burned or taken to Rio de Janeiro.',
  uppdrag: 'Get as much as possible out to the north. As long as the church is held, a new wagon stands there every turn, six in all, and you decide what it loads.',
  tips: 'The guns begin at dawn. Cavalry comes for the road in the north, from the east on turn 4 and from the west on turn 6, so put someone there in time. The battle is over when the last wagon is out.',
  turer: 10, forst: 'py', borja: [8, 6], prestige: { py: 50, al: 80 }, rakna: 'kyrka',
  karta: [
    'mm..p.......p..mm',
    '....l.......l....',
    'mmml.........lmmm',
    'mmmml.......lmmmm',
    'mmmmm.......mmmmm',
    'mmmmmttt.tttmmmmm',
    'mmm..t.v.v.t..mmm',
    '.....tvvfvvt..p..',
    '.l...t.v.v.t...l.',
    '.....t.....t.....',
    '..p..ttttttt..p..',
    'aaaaaaaaaaaaaaaaa',
    '..e...p....e...p.',
    '.l...l.....l...l.',
    '..p.....p.....p..'],
  vagar: [[[8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 6], [8, 7]]],
  etiketter: [[3, 11, 'ARROYO MBOREVÍ', 1], [8, 0, 'To Caraguatay', 1], [3, 2, 'The ridge', 1]],
  mal: [{ id: 'kyrka', q: 8, r: 7, namn: 'The church', agare: 'py', v: 40 }, { id: 'vag', q: 8, r: 3, namn: 'The road north', agare: 'py', v: 20 }],
  utgang: { sida: 'py', rutor: [[7, 0], [8, 0], [9, 0]] },
  vagnar: {
    antal: 6, mal: 'kyrka', plats: [8, 5], lager: { folk: 3, arkiv: 3, press: 1, silver: 1 },
    laster: [
      { id: 'folk', typ: 'tro_py', namn: ['The wounded', 'The last from the hospital', 'The families'], rubrik: 'The people', text: 'The wounded lying in the barn.', sist: 'The families who would not go to the forest.' },
      { id: 'arkiv', typ: 'ark_py', namn: ['The archive chests', 'Archive chests, second load', 'Archive chests, last load'], rubrik: 'The archive', text: 'Three hundred years of papers. Borders, treaties and names.' },
      { id: 'press', typ: 'pre_py', namn: ['The printing press'], rubrik: 'The printing press', text: 'Whoever has a press can say what happened.' },
      { id: 'silver', typ: 'sil_py', namn: ['The marshal\'s silver'], prestige: 25, rubrik: 'The marshal\'s silver', text: 'The order says it goes first. Obey and you get 25 prestige, but it does not count when the war is over.' }] },
  bomb: { tur: 1, sida: 'al', runt: [8, 7, 4], text: 'Dawn. Forty-seven guns fire on the town from the heights.' },
  enheter: [
    ['inf_py', 'North gate, west side', 7, 5, { str: 7, grav: 1 }], ['inf_py', 'North gate, east side', 9, 5, { str: 7, grav: 1 }],
    ['inf_py', 'West rampart', 5, 7, { str: 7, grav: 1 }], ['inf_py', 'South-west corner', 5, 9, { str: 7, grav: 1 }],
    ['inf_py', 'East rampart', 11, 7, { str: 7, grav: 1 }], ['inf_py', 'South-east corner', 11, 9, { str: 7, grav: 1 }],
    ['inf_py', 'Stream rampart, west side', 6, 10, { str: 8, grav: 1 }], ['inf_py', 'Stream rampart', 8, 10, { str: 8, grav: 1 }], ['inf_py', 'Stream rampart, east side', 10, 10, { str: 8, grav: 1 }],
    ['inf_py', 'The church guard', 8, 7, { str: 7, exp: 100, grav: 1 }],
    ['art_py', 'The guns in the south', 8, 9, { str: 7, grav: 1 }], ['art_py', 'The guns in the west', 6, 8, { str: 6, grav: 1 }], ['art_py', 'The guns in the east', 10, 8, { str: 6, grav: 1 }],
    ['cav_py', 'The riders at the gate', 9, 3, { str: 7, exp: 100, res: true }],
    // Osório i söder, nere vid bäcken. Vitorino i öster och João Manuel Mena Barreto i väster går in senare
    ['inf_br', '1º de Linha', 7, 13, { str: 10, mot: 'kyrka' }], ['inf_br', '8º de Linha', 9, 13, { str: 10, mot: 'kyrka' }], ['inf_br', '16º de Linha', 6, 14, { str: 10, mot: 'kyrka' }], ['inf_br', '36º Voluntários', 10, 14, { str: 10, mot: 'kyrka' }], ['inf_br', '3º de Linha', 8, 14, { str: 10, mot: 'kyrka' }],
    ['art_br', 'Mallet I', 5, 13, { str: 10, exp: 100 }], ['art_br', 'Mallet II', 11, 13, { str: 10, exp: 100 }], ['art_br', 'Battery in the east', 15, 8, { str: 9 }], ['art_br', 'Battery in the west', 1, 8, { str: 9 }]],
  forst_trupper: [
    { tur: 3, sida: 'al', text: 'The second assault. This time they come from the east as well.', enheter: [['inf_br', '4º Voluntários', 16, 8, { str: 10, mot: 'kyrka' }], ['inf_br', '11º de Linha', 16, 9, { str: 10, mot: 'kyrka' }], ['inf_br', '34º Voluntários', 16, 7, { str: 9, mot: 'kyrka' }], ['inf_br', '40º Voluntários', 8, 14, { str: 9, mot: 'kyrka' }]] },
    { tur: 3, sida: 'py', text: 'Scouts: cavalry is going round the ridge in the east. In one turn they will be at the road!', visa: 'vag', enheter: [] },
    { tur: 4, sida: 'al', text: 'Câmara\'s cavalry comes from the east, towards the road north!', visa: 'vag', enheter: [['cav_br', 'Câmara\'s horsemen', 16, 1, { str: 6, exp: 100, mot: 'vag' }]] },
    { tur: 5, sida: 'al', text: 'The third assault. General Mena Barreto rides at the head himself in the west.', enheter: [
      ['inf_br', '2º de Linha', 0, 8, { str: 10, mot: 'kyrka' }], ['inf_br', '27º Voluntários', 0, 9, { str: 10, mot: 'kyrka' }], ['inf_br', '13º de Linha', 0, 7, { str: 10, mot: 'kyrka' }], ['cav_br', 'Mena Barreto\'s cavalry', 1, 9, { str: 8, exp: 100, mot: 'kyrka' }]] },
    { tur: 6, sida: 'al', text: 'Cavalry from the west too. The ring is closing!', visa: 'vag', enheter: [['cav_br', '1º Cavalaria', 0, 1, { str: 6, mot: 'vag' }]] }],
  ai: { al: { stans: 'anfall', mod: 1.8 }, py: { stans: 'forsvar' } },
  seger: { sida: 'py', typ: 'hall', slut: [[1, 'seger']] },
  prova: { av: 'Try it with the hospital already emptied', pa: '✓ The hospital is already emptied', med: function () { return { lager: { folk: 1 } }; } },
  poang: function (G) { var r = FT.raddat(G); return r.folk + r.arkiv + 2 * r.press + (G.scen.vallen(G) >= 0.3 ? 1 : 0); },
  vallen: function (G) { var n = 0, n0 = 0; G.enh.forEach(function (u) { if (u.sida !== 'py' || u.T.tross) return; n0 += u.str0; if (u.alive || u.ute) n += u.str; }); return n / n0; },      // hur stor del av försvararna som lever när sista vagnen är ute
  dom: function (G, helTur) {
    var v = G.enh.some(function (u) { return u.alive && u.sida === 'py' && u.T.tross; }), fler = G.tur < G.scen.vagnar.antal && G.mal[0].agare === 'py' && FT.laster(G).length > 0, slag = G.enh.some(function (u) { return u.alive && u.sida === 'py'; });
    if (slag && (!helTur || (G.tur < G.scen.turer && (v || fler)))) return null;
    var p = G.scen.poang(G); return p >= 7 ? 'lysande' : p >= 6 ? 'seger' : p >= 3 ? 'taktisk' : 'nederlag';
  },
  malText: function (G) { var n = 0, r = FT.raddat(G); for (var k in r) n += r[k]; return 'Wagons out: ' + n + (G.mal[0].agare === 'py' ? '' : ' · the church is taken'); },
  gradNamn: { lysande: 'Almost everything got out', seger: 'What mattered most got out', taktisk: 'Something got out', nederlag: 'Almost nothing got out' },
  efter: {
    lysande: 'The town falls in the afternoon. There is nothing in the church, nothing in the barn and nothing in the low house where the newspaper was printed. Far to the north a line of ox wagons crosses the ridge, and no one on them looks back.',
    seger: 'The town falls. In an empty room in what was the government house a Brazilian lieutenant finds shelves with dust in straight lines. Someone got there first.',
    taktisk: 'The town falls. A few wagons got over the ridge before the road was closed. Those riding on them do not count wagons. They count each other.',
    nederlag: 'It went as it did on 12 August 1869. The archive burns in the square, and what does not burn is packed up by someone else.' },
  nasta: {}
};

// ═══════════════ FÄLTTÅGSTRÄDET ═══════════════
// hyp = hypotetiskt slag, efter = vilket slag det grenar ut från, krav = vad som låser upp det
FT.KAMPANJ = [
  { ar: '1864–1865', rubrik: 'The offensive', noder: [
    { id: 'coimbra', namn: 'Fort Coimbra', datum: '27–28 Dec 1864', text: 'Barrios\'s flotilla goes up the River Paraguay and attacks the Brazilian fort in Mato Grosso. The garrison abandons it after two days.' },
    { id: 'h_cuiaba', hyp: true, efter: 'coimbra', krav: 'Brilliant victory at Coimbra', namn: 'The march on Cuiabá', text: 'In reality the Paraguayans stopped at Corumbá. Here they carry on up the river towards the capital of Mato Grosso.' },
    { id: 'h_paysandu', hyp: true, efter: null, namn: 'The forced march to Paysandú', text: 'If López had gone south at once instead of towards Mato Grosso: a march of 620 km through the marshes of Corrientes to save Uruguay\'s besieged Blancos before the town falls on 2 January 1865. Logistics, camps and diseases.' },
    { id: 'corrientes', namn: 'Corrientes', datum: '13–14 Apr 1865', text: 'Paraguayan steamers take two Argentine warships in the harbour, and the next day General Robles enters the city. Argentina joins the war.' },
    { id: 'riachuelo', namn: 'Riachuelo', datum: '11 Jun 1865', text: 'The decisive river battle of the war. Meza\'s squadron is to surprise the Brazilian fleet below Corrientes but loses. The blockade closes round Paraguay.' },
    { id: 'h_goya', hyp: true, efter: 'riachuelo', krav: 'Victory at Riachuelo', namn: 'The river battle at Goya', text: 'With the Brazilian squadron beaten the Paraná lies open. Robles\'s army and the fleet go south together.' },
    { id: 'cuevas', namn: 'Paso de Cuevas', datum: '12 Aug 1865', text: 'Bruguez\'s shore batteries shell the Brazilian fleet as it goes down the Paraná.' },
    { id: 'yatay', namn: 'Yatay', datum: '17 Aug 1865', text: 'Major Duarte\'s column, about 3,000 men, meets Flores\'s army, many times stronger, at the River Uruguay and is crushed.' },
    { id: 'h_concordia', hyp: true, efter: 'yatay', krav: 'Victory at Yatay or Goya', namn: 'Concordia', text: 'The attack on Mitre\'s assembly camp in Entre Ríos. Urquiza\'s horsemen have already once refused to march against Paraguay. The question is which side they choose now.' },
    { id: 'uruguaiana', namn: 'Uruguaiana', datum: 'Aug–18 Sep 1865', text: 'Estigarribia\'s column is shut in in the Brazilian town and surrenders before Emperor Pedro II, Mitre and Flores.' },
    { id: 'h_alegrete', hyp: true, efter: 'uruguaiana', krav: 'Victory at Uruguaiana', namn: 'The road to Porto Alegre', text: 'Estigarribia breaks the siege and goes deeper into Rio Grande do Sul.' },
    { id: 'h_montevideo', hyp: true, efter: 'h_concordia', krav: 'Victory both at Concordia and in Rio Grande', namn: 'Montevideo', text: 'The columns meet at the River Uruguay and march on Montevideo to restore the Blancos. That was the original aim of the war.' }] },
  { ar: '1866', rubrik: 'The invasion', noder: [
    { id: 'corrales', namn: 'Corrales (Pehuajó)', datum: '31 Jan 1866', text: 'Paraguayan raid across the Paraná against the National Guard of Buenos Aires.' },
    { id: 'patria', namn: 'Paso de la Patria', datum: '16–23 Apr 1866', text: 'The allies cross the Paraná at Itapirú. López pulls the army back behind the Estero Bellaco.' },
    { id: 'bellaco' }, { id: 'tuyuti' },
    { id: 'h_patria', efter: 'tuyuti', krav: 'Brilliant victory at Tuyutí', kravGrad: 'lysande' },
    { id: 'h_corrientes2', hyp: true, efter: 'h_patria', krav: 'Victory at Paso de la Patria', namn: 'Second Corrientes', text: 'With the allied army beaten Paraguay crosses the Paraná again.' },
    { id: 'yatayti', namn: 'Yataytí Corá', datum: '10–11 Jul 1866', text: 'Two days\' fighting over a palm grove on the allied right wing.' },
    { id: 'boqueron', namn: 'Boquerón del Sauce', datum: '16–18 Jul 1866', text: 'The allies storm the trenches in the Sauce forest and are beaten back with heavy losses.' },
    { id: 'curuzu', namn: 'Curuzú', datum: '1–3 Sep 1866', text: 'Porto Alegre\'s corps takes the battery by the river with the help of the fleet. The ironclad Rio de Janeiro strikes mines and sinks.' },
    { id: 'curupayty' },
    { id: 'h_curuzu', hyp: true, efter: 'curupayty', krav: 'Brilliant victory at Curupayty', namn: 'The counter-attack on Curuzú', text: 'In reality López let the victory run out into the sand. Here Díaz counter-attacks Porto Alegre\'s shaken corps before it can recover.' },
    { id: 'h_fred', hyp: true, efter: 'h_curuzu', krav: 'Victory at Curuzú, and diplomacy', namn: 'Peace with Argentina', text: 'Mitre has rebellion in the provinces and a beaten army. A second conference at Yataytí Corá can take Argentina out of the war. Then Brazil stands alone.' }] },
  { ar: '1867–1868', rubrik: 'Humaitá', noder: [
    { id: 'laguna', namn: 'The retreat from Laguna', datum: 'May–Jun 1867', text: 'A Brazilian column from Mato Grosso enters northern Paraguay and is chased back by Paraguayan cavalry, hunger and cholera.' },
    { id: 'h_bolivia', hyp: true, efter: 'laguna', krav: 'Alliance with Bolivia (diplomacy)', namn: 'Bolivia\'s army', text: 'If the alliance is sealed a Bolivian corps comes down through the Chaco and opens a new front in Mato Grosso.' },
    { id: 'tatayiba', namn: 'Tatayibá', datum: '21 Oct 1867', text: 'Caballero\'s cavalry is lured into an ambush by Brazilian cavalry outside Humaitá.' },
    { id: 'tuyuti2', namn: 'Second Tuyutí', datum: '3 Nov 1867', text: 'Barrios falls on the allied camp at dawn. The camp is plundered and burned, but the counter-attack drives him out with heavy losses.' },
    { id: 'humaita', namn: 'The passage of Humaitá', datum: '19 Feb 1868', text: 'Brazilian ironclads force their way past the fortress\'s chain and guns.' },
    { id: 'h_kedjan', hyp: true, efter: 'humaita', krav: 'Victory at the passage', namn: 'The chain holds', text: 'The ironclads do not get past. Caxias has to take Humaitá from the landward side.' },
    { id: 'kanoterna', namn: 'The canoes against the ironclads', datum: '2 Mar 1868', text: 'Paraguayans in canoes board the ironclads Lima Barros and Cabral in the dark and are beaten back.' },
    { id: 'h_pansar', hyp: true, efter: 'kanoterna', krav: 'Victory in the canoe attack', namn: 'Second Riachuelo', text: 'The boarding succeeds, and Paraguay suddenly has ironclads of its own.' },
    { id: 'acayuaza', namn: 'Acayuazá', datum: '18 Jul 1868', text: 'Paraguayan victory in the Chaco opposite Humaitá, while the garrison prepares the breakout.' },
    { id: 'humaitas_fall', namn: 'The fall of Humaitá', datum: 'Jul–Aug 1868', text: 'Osório\'s assault on 16 July is beaten back, but the fortress is evacuated and the remnants of the garrison surrender on Isla Poí on 5 August.' }] },
  { ar: 'December 1868', rubrik: 'The Pikysyry Campaign', noder: [
    { id: 'ytororo' },
    { id: 'h_villeta', hyp: true, efter: 'ytororo', krav: 'Victory at Ytororó', namn: 'The trap at Villeta' },
    { id: 'avay' },
    { id: 'lomas' },
    { id: 'h_asuncion', hyp: true, efter: 'lomas', krav: 'Victory at Lomas Valentinas', namn: 'The defence of Asunción', text: 'In reality the capital fell without a fight. Here the allied army has to take it street by street.' }] },
  { ar: '1869–1870', rubrik: 'The Cordillera', noder: [
    { id: 'piribebuy' },
    { id: 'acosta', namn: 'Acosta Ñu', datum: '16 Aug 1869', text: 'Caballero\'s rearguard, largely boys and old men, holds off the allied army for a whole day. In Paraguay 16 August is Children\'s Day in their memory.' },
    { id: 'cerro', namn: 'Cerro Corá', datum: '1 Mar 1870', text: 'The last fight of the war. López falls by the Aquidabán-Nigüí stream.' },
    { id: 'h_cerro', hyp: true, efter: 'cerro', krav: 'Victory at Cerro Corá', namn: 'The breakout', text: 'The remnants of the army break out to the north, towards Bolivia and a government in exile.' }] }
];

// ═══════════════ FÄLTÖVNINGEN PÅ PLAYA ANCHA, april 1864 (resan till Chile) ═══════════════
// Ett litet övningsslag med lösa skott. Två chilenska sidor, blå och röd. Spelaren för blå sidan och ska ta flaggan på kullen.
// Startas av FT.UI.ovning('ovning', …) från ft_chile.js, syns inte bland slagen och räknas inte i kriget.
FT.SCEN.ovning = {
  id: 'ovning', ovning: true, namn: 'Field exercise on Playa Ancha', datum: 'April 1864', plats: 'the heights above Valparaíso', befal: 'lopez', befalNamn: '',
  kort: 'An exercise with blank rounds. The blue side is to take the flag on the hill before the sixth turn is over.',
  uppdrag: 'Take the flag on the hill before the sixth turn is over.',
  turer: 6, forst: 'py', prestige: { py: 0, al: 0 },
  sidor: { py: 'The blue side', al: 'The red side' }, flaggor: { py: 'cl', al: 'cr' },
  karta: [
    '..p.......m.',
    '.....p...mm.',
    '...p....l...',
    '.......ll.c.',
    '..p.....l...',
    '.....p......',
    '.m.......p..',
    'mm...p......'],
  mal: [{ id: 'kulle', q: 8, r: 3, namn: 'The flag on the hill', agare: 'al', v: 0 }],
  etiketter: [[8, 2, 'The hill'], [2, 7, 'The blue side starts here', 1]],
  enheter: [
    ['inf_cl', 'Buin 1º de Línea', 1, 3, { exp: 100 }], ['inf_cl', '2º de Línea', 1, 2], ['inf_cl', '3º de Línea', 1, 5],
    ['cav_cl', 'Cazadores a Caballo', 0, 6], ['art_cl', 'The blue battery', 0, 4],
    ['inf_cr', '4º de Línea', 8, 3, { grav: 1 }], ['inf_cr', 'Cívicos de Valparaíso', 7, 4, { str: 8 }], ['art_cr', 'The red battery', 9, 3, { str: 6 }], ['cav_cr', 'Granaderos a Caballo', 10, 5, { str: 7 }]],
  ai: { al: { stans: 'forsvar' } },
  seger: { sida: 'py', typ: 'ta', lysande: 4, seger: 5, slut: [[1, 'taktisk']] },
  malText: function (G) { return G.mal[0].agare === 'py' ? '⚑ The hill is yours' : '⚑ Take the hill'; },
  efter: {
    lysande: 'The blue flag stands on the hill before the red side has had time to reload. The colonel on the red side takes off his cap and bows, and the umpires make their notes without looking up.',
    seger: 'The hill is taken in good time. The guns suppressed those who stood there, and then the infantry went forward. That is the whole art.',
    taktisk: 'The hill is taken, at the last moment. On a real field it would have cost more than an afternoon.',
    nederlag: 'The red flag still stands on the hill when the trumpet sounds the end. The umpires say kindly that the guns should have fired first, and that whoever stands on a height is hard to shift.' }
};

if (typeof module !== 'undefined' && module.exports) module.exports = FT;
})(typeof window !== 'undefined' ? window : globalThis);
