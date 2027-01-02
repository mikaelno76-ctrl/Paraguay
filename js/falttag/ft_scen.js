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
  id: 'bellaco', kort: 'Díaz överrumplar Flores förtrupp genom passen i träsket, tar fyra kanoner och måste sedan hem igen.', namn: 'Estero Bellaco', datum: '2 maj 1866', plats: 'Ñeembucú, södra Paraguay', befal: 'diaz', befalNamn: 'Överste José Eduvigis Díaz',
  hist: 'De allierade har just gått över Paraná, och general Flores förtrupp ligger i läger på träskets södra kant. Vid middagstid bröt överste Díaz fram genom passen och överrumplade den. Fyra kanoner och flera vagnar med moderna vapen togs. Men Díaz förföljde för långt, Osórios brasilianare hann fram, och paraguayanerna pressades tillbaka med svåra förluster.',
  uppdrag: 'Ta Flores läger och La Hitte-batteriet, och för sedan divisionen hem norr om träsket igen. Slaget är slut när alla är hemma med bytet, eller när åttonde turen är över. Förband som då står kvar söder om träsket räknas som förlorade.',
  tips: 'Förtruppen sover första turen. Raketerna trycker ner fienden, sedan stormar infanteriet. Tur 3 kommer Osório, tur 5 argentinarna: stanna inte för länge.',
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
    { id: 'lager', q: 9, r: 5, namn: 'Flores läger', agare: 'al', v: 30 },
    { id: 'batteri', q: 11, r: 5, namn: 'La Hitte-batteriet', agare: 'al', v: 30 }],
  etiketter: [[4, 3, 'Paso Piris'], [9, 3, 'Paso Sidra'], [15, 3, 'Paso Carreta'], [12, 4, 'ESTERO BELLACO', 1], [5, 0, 'Hem till de egna linjerna', 1]],
  enheter: [
    ['inf_py', 'Batallón 40', 9, 2, { exp: 150, karna: 'bat40' }], ['inf_py', 'Batallón 7', 8, 2], ['inf_py', 'Batallón 13', 10, 2],
    ['inf_py', 'Batallón 6', 4, 2], ['inf_py', 'Batallón 12', 15, 2],
    ['cav_py', 'Regimiento 13', 5, 2], ['cav_py', 'Regimiento 21', 14, 2], ['coh_py', 'Cohetes Congreve', 9, 1],
    ['inf_uy', 'Florida', 9, 5, { exp: 150 }], ['inf_uy', '24 de Abril', 8, 6], ['inf_uy', 'Libertad', 10, 6],
    ['art_br', 'La Hitte-batteriet', 11, 5], ['inf_br', '7º Voluntários', 4, 5], ['inf_br', '21º Voluntários', 15, 5],
    ['cav_uy', 'Flores eskort', 9, 7]],
  forst_trupper: [
    { tur: 3, sida: 'al', text: 'Osórios brasilianare kommer upp söderifrån!', enheter: [
      ['inf_br', '1º de Linha', 8, 11], ['inf_br', '13º de Linha', 9, 11], ['inf_br', '26º Voluntários', 10, 11], ['cav_br', '2º Cavalaria', 7, 11], ['art_br', 'Batteri Osório', 9, 10]] },
    { tur: 5, sida: 'al', text: 'Argentinska kolonner syns i sydost!', enheter: [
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
  malText: function (G) { var t = 0, h = 0; G.mal.forEach(function (m) { if (m.tagen) t++; }); G.enh.forEach(function (u) { if (u.alive && u.sida === 'py' && u.r <= 2) h += u.str; }); return 'Byte ' + t + '/2 · hemma ' + Math.round(100 * h / G.start.py) + ' %'; },
  efter: {
    lysande: 'Kanonerna, vagnarna och fanorna är över passen innan Osório hinner fram, och divisionen är nästan oskadd. Det här är slaget Díaz borde ha utkämpat.',
    seger: 'Lägret och batteriet är plundrade och divisionen är hemma. Bytet är detsamma som i verkligheten, men det kostade mindre.',
    taktisk: 'Bytet kom hem, men till ett högt pris. Ungefär så gick det på riktigt: ett djärvt överfall som kostade mer än det gav.',
    nederlag: 'För mycket av divisionen blev kvar söder om träsket. Bytet var inte värt det.' },
  nasta: { lysande: 'tuyuti', seger: 'tuyuti', taktisk: 'tuyuti', nederlag: 'tuyuti' }
};

// ═══════════════ TUYUTÍ, 24 maj 1866 ═══════════════
FT.SCEN.tuyuti = {
  id: 'tuyuti', kort: 'López kastar nästan hela armén mot det allierade lägret. Sydamerikas största fältslag, och Paraguays värsta nederlag.', namn: 'Första Tuyutí', datum: '24 maj 1866', plats: 'Tuyutí, södra Paraguay', befal: 'lopez', befalNamn: 'Marskalk Francisco Solano López',
  hist: 'López kastade nästan hela armén mot det allierade lägret vid Tuyutí. Kolonnerna skulle slå till samtidigt från flera håll, men Barrios kom fram utmattad och försenad genom Sauceskogen, och signalraketen gick först strax före tolv. Anfallen maldes ner ett i taget, inte minst framför Mallets räfflade kanoner. Det blev Sydamerikas största fältslag.',
  uppdrag: 'Ta minst tre av de fem målen före tolfte turens slut. Alla fem senast tur tio ger lysande seger. Barrios kolonn bryter fram ur skogen i väster först tur 3: vänta in honom, eller slå till direkt.',
  tips: 'Storma inte Mallets batteri rakt framifrån. Tryck ner det med raketer, eller ta det från sidan. Rytteriet gör mest nytta mot förband ute på öppna fältet.',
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
  etiketter: [[1, 3, 'SAUCESKOGEN', 1], [4, 8, 'Potrero Piris', 1], [8, 2, 'Paso Gómez'], [14, 2, 'Paso Fernández'], [20, 2, 'Paso Yataytí Corá'], [11, 3, 'ESTERO BELLACO DEL NORTE', 1], [10, 14, 'Laguna Tuyutí', 1], [16, 15, 'ESTERO BELLACO DEL SUR', 1]],
  mal: [
    { id: 'mallet', q: 10, r: 6, namn: 'Mallets batteri', agare: 'al', v: 40 },
    { id: 'flores', q: 11, r: 8, namn: 'Flores läger', agare: 'al', v: 30 },
    { id: 'osorio', q: 6, r: 10, namn: 'Osórios läger', agare: 'al', v: 30 },
    { id: 'argentina', q: 19, r: 8, namn: 'Argentinska lägret', agare: 'al', v: 30 },
    { id: 'depan', q: 11, r: 13, namn: 'Depån vid lagunen', agare: 'al', v: 40 }],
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
    ['inf_br', '6º Voluntários', 4, 7, { grav: 1 }], ['inf_br', '1º de Linha', 6, 7, { grav: 1 }], ['inf_br', '8º de Linha', 4, 9], ['art_br', 'Batteri Sampaio', 7, 7],
    ['inf_br', '13º de Linha', 6, 10], ['cav_br', '2º Cavalaria', 5, 11, { res: true }], ['cav_br', '3º Cavalaria', 8, 10, { res: true }],
    // Mitten bakom
    ['inf_br', '9º Voluntários', 11, 8], ['inf_br', '11º Voluntários', 9, 8, { res: true }], ['inf_br', '26º Voluntários', 10, 9, { res: true }], ['inf_br', '16º de Linha', 13, 9, { res: true }],
    // Argentinarna (höger)
    ['inf_ar', '1º de Línea', 14, 6, { grav: 1 }], ['inf_ar', '4º de Línea', 16, 6, { grav: 1 }], ['inf_ar', '6º de Línea', 18, 6, { grav: 1 }], ['art_ar', 'Batería Vedia', 15, 7], ['inf_ar', 'Legión Militar', 17, 7],
    ['inf_ar', 'Guardia Nacional 1', 19, 8], ['inf_ar', 'Guardia Nacional 2', 16, 9, { res: true }], ['cav_ar', 'Regimiento 1', 20, 9, { res: true }], ['cav_ar', 'Regimiento 3', 18, 10, { res: true }],
    ['inf_ar', 'Guardia Nacional 3', 12, 11], ['inf_br', '30º Voluntários', 11, 13]],
  forst_trupper: [
    { tur: 3, sida: 'py', text: 'Barrios kolonn bryter fram ur Sauceskogen i väster!', enheter: [
      ['inf_py', 'Batallón 4', 2, 4, { kol: 'Barrios' }], ['inf_py', 'Batallón 10', 2, 5, { kol: 'Barrios' }], ['inf_py', 'Batallón 27', 2, 6, { kol: 'Barrios' }], ['inf_py', 'Batallón 30', 2, 7, { kol: 'Barrios' }], ['inf_py', 'Batallón 37', 2, 8, { kol: 'Barrios' }],
      ['cav_py', 'Regimiento 9', 2, 9, { kol: 'Barrios' }], ['coh_py', 'Cohetes Barrios', 1, 5, { kol: 'Barrios' }]] }],
  ai: { al: { stans: 'forsvar' } },
  seger: { sida: 'py', typ: 'ta', lysande: 10, seger: 12, slut: [[3, 'seger'], [2, 'taktisk']] },
  efter: {
    lysande: 'Den allierade armén är bruten. Det som i verkligheten blev Paraguays katastrof har blivit dess största seger, och resterna flyr mot Paraná och flottans kanoner.',
    seger: 'Lägret är genombrutet på flera ställen och de allierade måste dra sig tillbaka för att ordna om sig. Paraguay har köpt sig månader, och armén finns kvar.',
    taktisk: 'Två mål tagna, och armén finns kvar. Det är redan långt bättre än det som faktiskt hände, då tusentals paraguayaner blev liggande framför kanonerna.',
    nederlag: 'Kolonnerna maldes ner en i taget, precis som den 24 maj 1866. Paraguays bästa armé finns inte längre.' },
  nasta: { lysande: 'h_patria', seger: 'curupayty', taktisk: 'curupayty', nederlag: 'curupayty' }
};

// ═══════════════ TUYUTÍ I FYRA KOLONNER (prov) ═══════════════
/* Samma slag i kolonnskala: färre och större förband, och varje anfall är ett minislag (ft_kolonn.js, som måste vara laddad).
   delar: [typ, namn, styrka] i ordning. Den första delen går främst. gravar: fasta finns alltid, och med chansen chans
   ligger det en till på en av rutorna i kanske. Mallets grav fanns på riktigt, den andra är spelets tillägg.
   OBS: kolonnernas sammansättning är ungefärlig. Källorna är inte överens om hur många bataljoner var och en hade. */
FT.SCEN.tuyuti_k = {
  id: 'tuyuti_k', kolonner: true, prov: true, namn: 'Tuyutí i fyra kolonner', kort: 'Samma slag i större skala: fyra kolonner mot lägret, och varje anfall är ett minislag. Ett prov.',
  datum: FT.SCEN.tuyuti.datum, plats: FT.SCEN.tuyuti.plats, befal: 'lopez', befalNamn: FT.SCEN.tuyuti.befalNamn, hist: FT.SCEN.tuyuti.hist,
  uppdrag: 'Ta minst tre av de fem målen före åttonde turens slut. Alla fem senast tur sex ger lysande seger. Barrios kolonn kommer ur skogen i väster först tur 2, och den turen är hans folk trötta.',
  tips: 'En kolonn är fotfolk i två linjer, rytteri och raketer. Före varje anfall bestämmer du vad var och en ska göra. Håll något i reserv: det räddar ett anfall som vacklar. Rytteri biter inte på gravar och skansar.',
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
  etiketter: [[0, 1, 'SAUCESKOGEN', 1], [4, 1, 'Paso Gómez'], [8, 1, 'Paso Fernández'], [12, 1, 'Paso Yataytí Corá'], [5, 8, 'Laguna Tuyutí', 1]],
  gravar: { fasta: [[6, 3]], kanske: [[5, 4], [2, 4]], chans: 0.6 },
  mal: [
    { id: 'mallet', q: 6, r: 3, namn: 'Mallets batteri', agare: 'al', v: 40 },
    { id: 'flores', q: 6, r: 5, namn: 'Flores läger', agare: 'al', v: 30 },
    { id: 'osorio', q: 3, r: 5, namn: 'Osórios läger', agare: 'al', v: 30 },
    { id: 'argentina', q: 11, r: 5, namn: 'Argentinska lägret', agare: 'al', v: 30 },
    { id: 'depan', q: 6, r: 7, namn: 'Depån vid lagunen', agare: 'al', v: 40 }],
  enheter: [
    ['kol_py', 'Díaz kolonn', 4, 0, { exp: 100, karna: 'kol_diaz', delar: [['inf_py', 'Första linjen', 10], ['inf_py', 'Andra linjen', 9], ['cav_py', 'Rytteriet', 5], ['art_py', 'Kanonerna', 5]] }],
    ['kol_py', 'Marcós kolonn', 8, 0, { karna: 'kol_marco', delar: [['inf_py', 'Första linjen', 10], ['inf_py', 'Andra linjen', 8], ['cav_py', 'Rytteriet', 5], ['coh_py', 'Raketerna', 6]] }],
    ['ryt_py', 'Resquíns kolonn', 12, 0, { exp: 100, karna: 'kol_resquin', delar: [['cav_py', 'Första linjen', 10], ['cav_py', 'Andra linjen', 10], ['inf_py', 'Fotfolket', 6], ['coh_py', 'Raketerna', 5]] }],
    ['div_uy', 'Flores förtrupp', 4, 3, { exp: 200, grav: 1, delar: [['inf_uy', 'Linjen', 10], ['inf_br', 'Reserven', 5]] }],
    ['bat_br', 'Mallets artilleri', 6, 3, { exp: 200, grav: 2, delar: [['art_br', 'Kanonerna', 10], ['inf_br', 'Täcktruppen', 6]] }],
    ['div_br', 'Sampaios division', 5, 4, { exp: 100, grav: 2, delar: [['inf_br', 'Linjen', 10], ['inf_br', 'Reserven', 7]] }],
    ['div_br', 'Brasilianska vänstern', 2, 4, { grav: 2, delar: [['inf_br', 'Linjen', 10], ['art_br', 'Batteriet', 5]] }],
    ['div_br', 'Osórios reserv', 4, 6, { res: true, grav: 1, delar: [['inf_br', 'Linjen', 10], ['inf_br', 'Reserven', 6], ['art_br', 'Batteriet', 5]] }],
    ['ryt_br', 'Brasilianska rytteriet', 2, 6, { res: true, delar: [['cav_br', 'Rytteriet', 8]] }],
    ['div_ar', 'Pauneros kår', 11, 3, { grav: 1, delar: [['inf_ar', 'Linjen', 10], ['art_ar', 'Batteriet', 6], ['inf_ar', 'Reserven', 6]] }],
    ['div_ar', 'Emilio Mitres kår', 10, 5, { res: true, grav: 1, delar: [['inf_ar', 'Linjen', 10], ['cav_ar', 'Rytteriet', 5]] }],
    ['ryt_ar', 'Cáceres rytteri', 13, 3, { delar: [['cav_ar', 'Rytteriet', 8]] }],
    ['div_br', 'Depåvakten', 6, 7, { grav: 1, delar: [['inf_br', 'Linjen', 8], ['inf_br', 'Reserven', 4]] }]],
  forst_trupper: [
    { tur: 2, sida: 'py', text: FT.SCEN.tuyuti.forst_trupper[0].text, enheter: [
      ['kol_py', 'Barrios kolonn', 1, 3, { karna: 'kol_barrios', trott: 1, delar: [['inf_py', 'Första linjen', 10], ['inf_py', 'Andra linjen', 10], ['cav_py', 'Rytteriet', 5], ['coh_py', 'Raketerna', 8]] }]] }],
  ai: { al: { stans: 'forsvar' } },
  seger: { sida: 'py', typ: 'ta', lysande: 6, seger: 8, slut: [[3, 'seger'], [2, 'taktisk']] },
  efter: FT.SCEN.tuyuti.efter,
  nasta: {}
};

// ═══════════════ CURUPAYTY, 22 september 1866 ═══════════════
FT.SCEN.curupayty = {
  id: 'curupayty', kort: 'Díaz skyttegravar mot 20 000 anfallare och flottans pansarskepp. Paraguays största seger.', namn: 'Curupayty', datum: '22 september 1866', plats: 'Curupayty vid Paraguayfloden', befal: 'diaz', befalNamn: 'General José Eduvigis Díaz',
  hist: 'Omkring 20 000 brasilianare och argentinare stormade general Díaz skyttegravar, sedan flottans pansarskepp hade beskjutit dem hela morgonen. Bakom vallarna stod 5 000 man och 49 kanoner. Anfallet bröt samman i leran framför graven: de allierade förlorade över 4 000 man, Paraguay 92. Det var Paraguays största seger i kriget.',
  uppdrag: 'Håll linjen i nio turer. Alla fem flaggorna kvar ger seger. Har du dessutom tre fjärdedelar av styrkan kvar blir det lysande seger.',
  tips: 'Batterierna stöttar grannen som anfalls, så håll dem vid liv och fyll på ammunition i lugna stunder. Reserven täpper till där linjen sviktar.',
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
  etiketter: [[0, 10, 'RÍO PARAGUAY', 2], [17, 4, 'Laguna Méndez', 1], [3, 11, 'Curuzú'], [8, 6, 'leråkrar', 1]],
  mal: [
    { id: 'flod', q: 2, r: 3, namn: 'Flodbatteriet', agare: 'py', v: 30 },
    { id: 'vast', q: 6, r: 4, namn: 'Västra skansen', agare: 'py', v: 30 },
    { id: 'ost', q: 12, r: 4, namn: 'Östra skansen', agare: 'py', v: 30 },
    { id: 'lagun', q: 15, r: 4, namn: 'Lagunflanken', agare: 'py', v: 30 },
    { id: 'hk', q: 8, r: 0, namn: 'Díaz högkvarter', agare: 'py', v: 40 }],
  enheter: [
    ['hart_py', 'Flodbatteriet', 2, 3, { exp: 100 }], ['inf_py', 'Batallón 4', 2, 4, { grav: 2 }], ['inf_py', 'Batallón 6', 3, 4, { grav: 2 }], ['art_py', 'Batería 3', 4, 4, { grav: 1 }],
    ['inf_py', 'Batallón 7', 5, 4, { grav: 2 }], ['hart_py', 'Västra skansen', 6, 4, { exp: 100 }], ['inf_py', 'Batallón 9', 7, 4, { grav: 2 }], ['inf_py', 'Batallón 12', 8, 4, { grav: 2 }],
    ['art_py', 'Batería 4', 9, 4, { grav: 1 }], ['inf_py', 'Batallón 13', 10, 4, { grav: 2 }], ['inf_py', 'Batallón 20', 11, 4, { grav: 2 }], ['hart_py', 'Östra skansen', 12, 4, { exp: 100 }],
    ['inf_py', 'Batallón 27', 13, 4, { grav: 2 }], ['art_py', 'Batería 5', 14, 4, { grav: 1 }], ['inf_py', 'Batallón 36', 15, 4, { grav: 2 }],
    ['coh_py', 'Cohetes Congreve', 9, 3], ['inf_py', 'Batallón 40', 8, 2, { exp: 200, karna: 'bat40' }], ['cav_py', 'Regimiento 13', 11, 1], ['cha_py', 'Chata', 1, 2],
    // Brasilien (väster, Porto Alegre)
    ['inf_br', '1º de Linha', 3, 8], ['inf_br', '11º Voluntários', 4, 9], ['inf_br', '5º Voluntários', 5, 8], ['inf_br', '29º Voluntários', 6, 9], ['inf_br', '34º Voluntários', 7, 8],
    ['inf_br', '47º Voluntários', 8, 9], ['inf_br', '8º de Linha', 4, 10], ['inf_br', '16º de Linha', 7, 10], ['art_br', 'Batteri 1', 6, 10], ['art_br', 'Batteri 2', 9, 10], ['cav_br', '2º Cavalaria', 3, 11],
    // Argentina (öster, Paunero och Emilio Mitre)
    ['inf_ar', '1º de Línea', 10, 8], ['inf_ar', '3º de Línea', 11, 9], ['inf_ar', '4º de Línea', 12, 8], ['inf_ar', '6º de Línea', 13, 9], ['inf_ar', 'Santafesino', 14, 8],
    ['inf_ar', 'Guardia Nacional 1', 15, 9], ['inf_ar', 'Guardia Nacional 2', 16, 8], ['art_ar', 'Batería Vedia', 13, 10], ['cav_ar', 'Regimiento 1', 15, 11],
    // Flottan
    ['art_br', 'Batteri 3', 4, 11], ['art_ar', 'Batería Nelson', 11, 11],
    ['enc_br', 'Brasil', 0, 6], ['enc_br', 'Barroso', 1, 7], ['enc_br', 'Tamandaré', 0, 8]],
  forst_trupper: [
    { tur: 4, sida: 'al', text: 'Andra vågen går fram ur lägret vid Curuzú!', enheter: [
      ['inf_br', '2º de Linha', 4, 12], ['inf_br', '36º Voluntários', 6, 12], ['inf_br', '41º Voluntários', 8, 12],
      ['inf_ar', '2º de Línea', 11, 12], ['inf_ar', 'Guardia Nacional 3', 13, 12], ['inf_ar', 'Guardia Nacional 4', 15, 12]] }],
  ai: { al: { stans: 'anfall', mod: 1.6 } },
  seger: { sida: 'py', typ: 'hall', slut: [[5, 'seger'], [4, 'taktisk']] },
  dom: function (G, helTur, x) {
    if (x.mina === 5 && ((helTur && G.tur >= G.scen.turer) || !x.levE) && FT.styrka(G, 'py') >= G.start.py * 0.75) return 'lysande';
    return undefined;
  },
  efter: {
    lysande: 'Inte en flagga förlorad. De allierade kolonnerna ligger kvar i leran framför graven, precis som den 22 september 1866.',
    seger: 'Linjen sviktade på ett ställe men höll. De allierade drar sig tillbaka mot Curuzú.',
    taktisk: 'Curupayty håller, men bara nätt och jämnt, och till ett pris som den verkliga segern aldrig kostade.',
    nederlag: 'Linjen är genombruten och vägen till Humaitá ligger öppen. I verkligheten höll Díaz den med 92 mans förlust.' },
  nasta: { lysande: 'h_curuzu' }
};

// ═══════════════ HYPOTETISKT: Paso de la Patria, slutet av maj 1866 ═══════════════
FT.SCEN.h_patria = {
  id: 'h_patria', kort: 'Den slagna allierade armén trängs ihop mot Paraná vid landstigningsplatsen, med flottans kanoner som enda skydd.', namn: 'Driv dem i floden', datum: 'slutet av maj 1866 (hypotetiskt)', plats: 'Paso de la Patria vid Paraná', befal: 'lopez', befalNamn: 'Marskalk Francisco Solano López', hyp: true,
  hist: 'I verkligheten slutade Tuyutí i katastrof för Paraguay. Men om kolonnerna hade slagit till samtidigt och den allierade armén hade brutits? Då hade resterna trängts ihop mot Paraná vid landstigningsplatsen, med flottans kanoner som enda skydd.',
  uppdrag: 'Ta fortet Itapirú, fältsjukhuset och byn Paso de la Patria innan armén hinner gräva ner sig eller skeppas över. Senast tur åtta ger lysande seger, tur tio seger.',
  tips: 'Flottan når två till tre rutor in från stranden. Pansarskeppet kan du inte skada, men kanonbåtarna av trä tål inte fältbatteriet.',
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
  etiketter: [[9, 12, 'RÍO PARANÁ', 1], [9, 3, 'ESTERO BELLACO DEL SUR', 1], [17, 8, 'lagun', 1]],
  mal: [
    { id: 'itapiru', q: 4, r: 10, namn: 'Fortet Itapirú', agare: 'al', v: 40 },
    { id: 'sjukhus', q: 9, r: 8, namn: 'Fältsjukhuset', agare: 'al', v: 20 },
    { id: 'patria', q: 12, r: 10, namn: 'Paso de la Patria', agare: 'al', v: 40 }],
  enheter: [
    ['inf_py', 'Batallón 40', 5, 1, { exp: 250, karna: 'bat40', str: 8 }], ['inf_py', 'Batallón 6', 4, 1, { str: 8 }], ['inf_py', 'Batallón 7', 6, 1, { str: 8 }],
    ['inf_py', 'Batallón 12', 10, 1, { str: 8 }], ['inf_py', 'Batallón 13', 9, 1, { str: 8 }], ['inf_py', 'Batallón 20', 11, 1, { str: 8 }],
    ['inf_py', 'Batallón 4', 15, 1, { str: 8 }], ['inf_py', 'Batallón 27', 14, 1, { str: 8 }], ['inf_py', 'Batallón 37', 16, 1, { str: 8 }],
    ['cav_py', 'Acá Carayá', 5, 0, { exp: 250, karna: 'carayá', str: 8 }], ['cav_py', 'Regimiento 13', 10, 0, { str: 8 }], ['cav_py', 'Regimiento 3', 15, 0, { str: 8 }], ['cav_py', 'Regimiento 9', 12, 0, { str: 8 }],
    ['coh_py', 'Cohetes Marcó', 8, 0], ['coh_py', 'Cohetes Barrios', 13, 0], ['art_py', 'Batería Bruguez', 7, 0],
    ['inf_br', '4º Voluntários', 3, 6, { str: 7 }], ['inf_br', '6º Voluntários', 4, 6, { str: 8 }], ['inf_br', '2º Voluntários', 9, 6, { str: 7 }], ['inf_br', '9º Voluntários', 10, 6, { str: 8 }], ['inf_br', '1º de Linha', 11, 6, { str: 7 }],
    ['inf_ar', '1º de Línea', 16, 6, { str: 7 }], ['inf_ar', '6º de Línea', 17, 6, { str: 7 }], ['inf_ar', 'Guardia Nacional 1', 14, 7, { str: 8 }],
    ['inf_uy', 'Florida', 9, 8, { str: 6, exp: 250 }], ['art_br', 'Mallet I', 5, 8, { str: 8, exp: 200 }], ['art_br', 'Batteri Sampaio', 12, 9, { str: 7 }], ['art_ar', 'Batería Vedia', 13, 9, { str: 7 }],
    ['inf_br', '13º de Linha', 4, 10, { str: 9 }], ['inf_ar', 'Legión Militar', 12, 10, { str: 9 }], ['cav_br', '2º Cavalaria', 7, 8, { str: 7, res: true }],
    ['enc_br', 'Tamandaré', 6, 11], ['can_br', 'Araguari', 11, 11], ['can_br', 'Ivaí', 15, 11]],
  ai: { al: { stans: 'forsvar' } },
  // Gäller bara när dina egna skepp kommer (segern vid Goya): de allierade förstår vad skeppen betyder och svarar på två håll
  strand: {
    mal: [{ id: 'vagnar', q: 10, r: 1, namn: 'Ammunitionsvagnarna', agare: 'py', v: 30, egen: { ammo: true, hall: 'Vagnarna hålls', taget: 'Vagnarna är tagna', kort: 'Håll dem. Tar fienden vagnarna kan ingen fylla på ammunition.', tillbaka: 'Fienden har tagit vagnarna. Ta tillbaka dem.', forlust: 'Ingen kan fylla på ammunition.', slut: 'Ammunitionsvagnarna gick förlorade' } }],
    rubrik: 'Skeppen eller slaget?',
    text: ['De allierade rullar ner varje kanon de har mot stranden. Ångarna är av trä, och ligger de stilla inom skotthåll är de borta om ett par turer.',
      'Ska du gå till stranden och ta kanonerna, eller offra skeppen och fortsätta framåt? Den som går dit fattas någon annanstans.',
      'Lämna inte ammunitionsvagnarna norr om träsket obevakade. Tar fienden dem kan ingen fylla på ammunition, och segern blir inte lysande.'],
    senare: [
      { tur: 4, sida: 'al', text: 'De har sett dina skepp. Kanoner rullas ner mot stranden!', enheter: [['art_br', 'Mallet II', 9, 9, { str: 8, exp: 100 }], ['art_br', 'Mallet III', 12, 8, { str: 8, exp: 100 }]] },
      { tur: 6, sida: 'al', text: 'Ryttare har tagit sig runt träsket i öster. De är på väg mot dina ammunitionsvagnar!', visa: 'vagnar', enheter: [['cav_ar', 'Regimiento 1', 19, 1, { str: 6, mot: 'vagnar' }], ['cav_ar', 'Regimiento 4', 18, 0, { str: 6, mot: 'vagnar' }]] }] },
  seger: { sida: 'py', typ: 'ta', lysande: 8, seger: 10, slut: [[2, 'taktisk']] },
  efter: {
    lysande: 'Den allierade armén finns inte längre på paraguayansk mark. Flottan ligger kvar på floden, men den har ingen armé att bära.',
    seger: 'Landstigningsplatsen är tagen. Det som finns kvar av armén har räddats över till Corrientes under flottans kanoner.',
    taktisk: 'Brohuvudet har krympt till en remsa under flottans kanoner. De allierade sitter kvar, men de kan inte röra sig.',
    nederlag: 'Brohuvudet höll. Flottans kanoner och de hastigt grävda vallarna räckte, och de allierade får tid att hämta sig.' },
  nasta: {}
};

// ═══════════════ YTORORÓ, 6 december 1868 ═══════════════
/* Bron togs, förlorades och togs igen. Spelaren försvarar den södra stranden med omkring 5 000 man och två batterier. Brigaden med 1º, 13º, 34º och 48º
   stormar först, sedan Gurjãos division. Tur 6 rider Caxias själv mot bron (glod: hårdare anfall i två turer), och tur 9 kommer Osório från öster. I verkligheten
   kom han för sent. Bron sprängd av elitstyrkan: se K.FORARBETE i ft_krig.js. Övriga förbandsnummer är ungefärliga. */
FT.SCEN.ytororo = {
  id: 'ytororo', kort: 'Caxias har gått runt Pikysyry-linjen genom Chaco. Caballero försöker stoppa honom vid bron över bäcken Ytororó.', namn: 'Ytororó', datum: '6 december 1868', plats: 'bäcken Ytororó, norr om Villeta', befal: null, befalNamn: 'General Bernardino Caballero',
  hist: 'Caxias hade landstigit bakom López linje och kom norrifrån. Vägen söderut gick över en enda smal bro, och där stod general Caballero med omkring 5 000 man och tolv kanoner. Bron togs, förlorades och togs igen under flera timmar. Till sist drog Caxias sabeln och red fram själv. General Osório skulle ha kommit runt från öster, men vägen var längre än på kartan, och när han kom fram var det över.',
  uppdrag: 'Håll brofästet, batterihöjden och vägen mot Villeta i tio turer. Alla tre ger seger. Har du dessutom halva styrkan kvar blir det lysande seger.',
  tips: 'Bara ett förband i taget får plats på bron. Förlorar du brofästet: ta tillbaka det medan de är få. Spara något till öster, för Osório letar efter vägen runt.',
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
  etiketter: [[15, 5, 'ARROYO YTORORÓ', 1], [10, 5, 'Bron']],
  mal: [
    { id: 'bron', q: 10, r: 6, namn: 'Brofästet', agare: 'py', v: 40 },
    { id: 'hojd', q: 12, r: 8, namn: 'Batterihöjden', agare: 'py', v: 30 },
    { id: 'vag', q: 10, r: 11, namn: 'Vägen mot Villeta', agare: 'py', v: 30 }],
  enheter: [
    ['inf_py', 'Batallón 40', 10, 6, { exp: 250, karna: 'bat40', str: 10, grav: 1 }], ['inf_py', 'Batallón 12', 9, 6, { str: 10, grav: 1 }], ['inf_py', 'Batallón 13', 11, 6, { str: 10, grav: 1 }],
    ['art_py', 'Batería Caballero', 12, 8, { str: 10, grav: 1 }], ['art_py', 'Batería 2', 8, 8, { str: 10, grav: 1 }], ['inf_py', 'Batallón 20', 10, 8, { str: 10 }],
    // överste Serranos fotfolk
    ['inf_py', 'Batallón 24', 11, 9, { str: 9, res: true }], ['inf_py', 'Batallón 9', 9, 10, { str: 9, res: true }],
    ['cav_py', 'Acá Carayá', 13, 9, { exp: 250, karna: 'carayá', str: 9, res: true }], ['cav_py', 'Regimiento 13', 7, 9, { str: 9, res: true }], ['cav_py', 'Regimiento 8', 12, 11, { str: 9, res: true }],
    // överste Fernando Machados brigad och Niederauers ryttare
    ['inf_br', '1º de Linha', 10, 4, { str: 8 }], ['inf_br', '13º de Linha', 10, 3, { str: 8 }], ['inf_br', '34º Voluntários', 9, 3, { str: 8 }], ['inf_br', '48º Voluntários', 11, 3, { str: 8 }],
    ['cav_br', '6º Cavalaria', 10, 1, { str: 8 }], ['art_br', 'Batteri 1', 9, 2, { str: 8 }]],
  forst_trupper: [
    { tur: 2, sida: 'al', text: 'Argolo hugger upp stigar genom skogen. Kanonerna kommer fram till bäcken!', enheter: [['art_br', 'Batteri 2', 12, 2, { str: 8 }]] },
    { tur: 3, sida: 'al', text: 'General Gurjãos division marscherar fram mot bron!', enheter: [
      ['inf_br', '2º de Linha', 10, 1, { str: 7 }], ['inf_br', '26º Voluntários', 9, 1, { str: 7 }], ['inf_br', '40º Voluntários', 11, 1, { str: 7 }]] },
    { tur: 6, sida: 'al', text: 'Caxias drar sabeln och rider själv mot bron. Han är sextiofem år. ”Sigam-me os que forem brasileiros!” Följ mig, ni som är brasilianare!', visa: 'bron', tal: 'slag_pt_caxias', glod: { v: 2, turer: 2, namn: 'Caxias leder' }, enheter: [
      ['cav_br', 'Caxias eskort', 10, 1, { str: 8, exp: 200 }], ['inf_br', '16º de Linha', 10, 0, { str: 8, exp: 100 }], ['inf_br', '23º Voluntários', 9, 0, { str: 8 }]] },
    { tur: 9, sida: 'al', text: 'Osório har hittat vägen runt. Hans kår syns i öster!', enheter: [
      ['cav_br', '3º Cavalaria', 19, 8, { str: 8 }], ['cav_br', '5º Cavalaria', 19, 9, { str: 8 }], ['inf_br', '9º de Linha', 19, 10, { str: 8 }]] }],
  ai: { al: { stans: 'anfall', mod: 1.5 }, py: { stans: 'forsvar' } },
  seger: { sida: 'py', typ: 'hall', slut: [[3, 'seger'], [2, 'taktisk']] },
  dom: function (G, helTur, x) {
    if (x.mina === 3 && ((helTur && G.tur >= G.scen.turer) || !x.levE) && FT.styrka(G, 'py') >= G.start.py * 0.5) return 'lysande';
    return undefined;
  },
  efter: {
    lysande: 'När solen går ner är den södra stranden din, och kåren finns kvar. Caxias har ingen väg söderut.',
    seger: 'Du håller bäcken, men båda sidor har betalat för varje steg. Caxias får söka en annan väg.',
    taktisk: 'Övergången gick förlorad, men kåren drar sig undan i god ordning och finns kvar att slåss en annan dag.',
    nederlag: 'De kom över, precis som den 6 december 1868. Caballero samlar det som är kvar och drar sig söderut, mot bäcken Avay.' },
  nasta: {}
};

// ═══════════════ HYPOTETISKT: Fällan vid Villeta, 8 december 1868 ═══════════════
/* Caxias har kommit söderut mellan bäckarna Ytororó och Avay, med floden i ryggen. Spelaren kommer från tre håll. Tre saker är slagets egna:
   färjorna (farja) sätter i land en bataljon varannan tur tills landningsplatsen tas eller ett eget fartyg ligger i vägen, utbrytningen mot Villeta
   börjar tur 6 (mot, motTur), och pansarskeppet som togs från kanoterna är med om det finns kvar (K.ANDRAT, kroken, i ft_krig.js).
   Förbandsnumren är ungefärliga. 1º och 13º de Linha och 34º och 48º Voluntários var med vid Ytororó. */
FT.SCEN.h_villeta = {
  id: 'h_villeta', kort: 'Caxias står mellan två bäckar med floden i ryggen, och du kommer från tre håll. Stäng fällan innan han bryter sig ut.', namn: 'Fällan vid Villeta', datum: '8 december 1868 (hypotetiskt)', plats: 'mellan Ytororó och Villeta', befal: null, befalNamn: 'General Bernardino Caballero', hyp: true,
  hist: 'Det här slaget ägde aldrig rum. I verkligheten tog Caxias bron över Ytororó den 6 december 1868, fick sitt rytteri över floden vid Ypané och fortsatte söderut. Men om bron hade hållit? Då hade han fått söka sig en väg längs stranden, trång och utan kontakt med sin egen linje, med floden i ryggen och Chacos träsk på andra sidan.',
  uppdrag: 'Ta Puerto Ypané, Caxias högkvarter och batteriet på höjden. Senast tur nio ger lysande seger, tur elva seger. Håll Villeta: kommer han igenom där är fällan öppen.',
  tips: 'Varannan tur sätter färjorna i land en bataljon till vid Puerto Ypané. De slutar när du har tagit platsen, eller när ett eget fartyg ligger i vägen.',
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
  etiketter: [[2, 7, 'RÍO PARAGUAY', 2], [15, 2, 'ARROYO YTORORÓ', 1], [15, 11, 'ARROYO AVAY', 1], [11, 2, 'Bron'], [10, 11, 'Vadet']],
  mal: [
    { id: 'ypane', q: 4, r: 6, namn: 'Puerto Ypané', agare: 'al', v: 40 },
    { id: 'caxias', q: 11, r: 5, namn: 'Caxias högkvarter', agare: 'al', v: 40 },
    { id: 'hojden', q: 12, r: 7, namn: 'Batteriet på höjden', agare: 'al', v: 30 },
    { id: 'villeta', q: 7, r: 12, namn: 'Villeta', agare: 'py', v: 30, egen: { hall: 'Villeta hålls', taget: 'Villeta är taget', kort: 'Håll byn. Kommer Caxias igenom här är fällan öppen, och segern blir inte lysande.', tillbaka: 'Caxias har brutit sig igenom här. Ta tillbaka byn och stäng fällan.', forlust: 'Fällan är öppen.', slut: 'Caxias bröt sig igenom vid Villeta' } }],
  farja: { sida: 'al', mal: 'ypane', fran: 3, led: [[1, 6], [2, 6], [3, 6]], text: 'Färjorna har satt i land en bataljon till vid Puerto Ypané.', stopp: 'Färjorna från Chaco vänder. Ditt pansarskepp ligger i vägen.',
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
    { tur: 3, sida: 'py', text: 'Rivarolas ryttare bryter fram ur skogen i öster!', enheter: [
      ['cav_py', 'Acá Carayá', 20, 6, { exp: 250, karna: 'carayá', str: 7 }], ['cav_py', 'Regimiento 8', 20, 7, { str: 6 }], ['cav_py', 'Regimiento 21', 20, 5, { str: 6 }]] },
    { tur: 6, sida: 'al', text: 'Caxias försöker bryta sig ut söderut, mot Villeta!', visa: 'villeta', enheter: [] }],
  ai: { al: { stans: 'forsvar' } },
  seger: { sida: 'py', typ: 'ta', lysande: 9, seger: 11, slut: [[2, 'taktisk']] },
  efter: {
    lysande: 'Landningsplatsen är din, höjden är din, och vägen söderut är stängd. Mot kvällen blir det tyst mellan bäckarna.',
    seger: 'Ringen är sluten, men den kostade tid. Caxias kår sitter fast mellan bäckarna med floden i ryggen.',
    taktisk: 'Caxias har förlorat mycket, men inte allt. Han håller en remsa av stranden, och bakom den går färjorna.',
    nederlag: 'Ringen slöts aldrig. Fler bataljoner kom över floden än du hade förband att möta dem med.' },
  nasta: {}
};

// ═══════════════ AVAY, 11 december 1868 ═══════════════
/* Spelaren ska inte vinna fältet utan få ut så många som möjligt (utgang i ft_regler.js), och varje tur som höjden hålls ger López tid (rakna).
   Regnet kommer tur 3. Utan gevären från Cerrito är det bäst att gå tidigt. Med dem (spe_py, K.FORARBETE i ft_krig.js) går det att stanna och
   hålla anfallet nere med eld medan kärrorna kommer undan. Ryttarna från båda sidor är på väg mot vägen ut (mot: 'vag').
   Terrängen är förenklad och förbandsnumren är ungefärliga. */
FT.SCEN.avay = {
  id: 'avay', kort: 'Caballeros kår står ensam på en höjd vid bäcken Avay, och det drar ihop sig till regn. Få ut så många som möjligt innan ringen sluts.', namn: 'Avay', datum: '11 december 1868', plats: 'bäcken Avay, öster om Villeta', befal: null, befalNamn: 'General Bernardino Caballero',
  hist: 'Fem dagar efter Ytororó stod general Caballero på en höjd söder om bäcken Avay med drygt 5 000 man och arton kanoner. Caxias kom med nästan 19 000. Ett ösregn gjorde flintlåsen obrukbara, och striden fördes med bajonett och lans. General Osório anföll i mitten och träffades i käken av en gevärskula, men stred vidare. Samtidigt red Andrade Neves och João Manuel Mena Barreto runt var sin flygel och möttes bakom höjden. Efter omkring fem timmar var kåren utplånad. Bara en liten skara kom undan, och Caballero var en av dem.',
  uppdrag: 'Få ut så många som möjligt söderut, mot Lomas Valentinas. De som står på vägen ut när turen är slut är undan. Håll samtidigt höjden så länge du vågar: varje tur ger López tid.',
  tips: 'Börja med kärrorna, för de är långsamma. Regnet kommer tur 3, och ryttare kommer runt från väster tur 3 och från öster tur 4. De är ute efter vägen söderut.',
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
  etiketter: [[15, 5, 'ARROYO AVAY', 1], [9, 5, 'Vadet'], [9, 14, 'Mot Lomas Valentinas']],
  mal: [
    { id: 'hojd', q: 9, r: 8, namn: 'Höjden', agare: 'py', v: 20 },
    { id: 'vag', q: 9, r: 12, namn: 'Vägen ut', agare: 'py', v: 20 }],
  utgang: { sida: 'py', rutor: [[8, 14], [9, 14], [10, 14]] }, rakna: 'hojd',
  enheter: [
    ['inf_py', 'Batallón 40', 9, 6, { exp: 250, karna: 'bat40', str: 9, grav: 1 }], ['inf_py', 'Batallón 12', 8, 6, { str: 9, grav: 1 }], ['inf_py', 'Batallón 13', 10, 6, { str: 9, grav: 1 }],
    ['inf_py', 'Batallón 20', 7, 7, { str: 8 }], ['inf_py', 'Batallón 9', 11, 7, { str: 8 }], ['inf_py', 'Batallón 24', 9, 8, { str: 8 }], ['inf_py', 'Batallón 3', 8, 9, { str: 8, res: true }], ['inf_py', 'Batallón 38', 10, 9, { str: 8, res: true }],
    ['art_py', 'Batería Caballero', 8, 7, { str: 8 }], ['art_py', 'Batería 2', 10, 7, { str: 8 }],
    ['cav_py', 'Acá Carayá', 9, 10, { exp: 250, karna: 'carayá', str: 8, res: true }], ['cav_py', 'Regimiento 13', 6, 9, { str: 8 }], ['cav_py', 'Regimiento 8', 12, 9, { str: 8 }],
    ['tro_py', 'De första kärrorna', 9, 9, {}], ['tro_py', 'De sista kärrorna', 9, 7, {}],
    // Osórios kår längst fram, med Mallets kanoner och Câmaras ryttare
    ['inf_br', '9º de Linha', 9, 4, { str: 10 }], ['inf_br', '36º Voluntários', 8, 4, { str: 10 }], ['inf_br', '27º Voluntários', 10, 4, { str: 10 }], ['inf_br', '11º de Linha', 7, 4, { str: 10 }], ['inf_br', '4º Voluntários', 11, 4, { str: 10 }], ['inf_br', '8º de Linha', 9, 2, { str: 10 }],
    ['cav_br', 'Câmaras ryttare', 5, 4, { str: 9, exp: 100 }], ['cav_br', '5º Cavalaria', 13, 4, { str: 9 }], ['art_br', 'Batteri Osório', 8, 3, { str: 9 }], ['art_br', 'Batteri 2', 10, 3, { str: 9 }]],
  forst_trupper: [
    { tur: 2, sida: 'py', text: 'Spejare: ryttare går över bäcken långt i väster. Om en tur är de här, och de är på väg mot vägen ut!', visa: 'vag', enheter: [] },
    { tur: 2, sida: 'al', text: 'José Luís Mena Barretos kår kommer fram till bäcken bakom Osório.', enheter: [
      ['inf_br', '10º de Linha', 8, 1, { str: 9 }], ['inf_br', '16º de Linha', 10, 1, { str: 9 }], ['inf_br', '40º Voluntários', 9, 1, { str: 9 }], ['inf_br', '48º Voluntários', 7, 1, { str: 9 }]] },
    { tur: 3, sida: 'al', text: 'Andrade Neves ryttare kommer runt från väster!', visa: 'vag', enheter: [
      ['cav_br', '3º Cavalaria', 0, 10, { str: 9, mot: 'vag' }], ['cav_br', '9º Cavalaria', 0, 11, { str: 9, mot: 'vag' }], ['cav_br', '20º Cavalaria', 0, 9, { str: 9, mot: 'vag' }]] },
    { tur: 4, sida: 'al', text: 'João Manuel Mena Barretos ryttare kommer runt från öster!', visa: 'vag', enheter: [
      ['cav_br', '1º Cavalaria', 18, 10, { str: 9, mot: 'vag' }], ['cav_br', '6º Cavalaria', 18, 11, { str: 9, mot: 'vag' }], ['cav_br', '10º Cavalaria', 18, 9, { str: 9, mot: 'vag' }]] },
    { tur: 5, sida: 'al', text: 'General Osório har träffats i käken, men han stannar hos sina ryttare. Bittencourts kår går in från reserven.', enheter: [
      ['inf_br', '1º de Linha', 9, 2, { str: 9 }], ['inf_br', '13º de Linha', 8, 2, { str: 9 }], ['inf_br', '34º Voluntários', 10, 2, { str: 9 }]] }],
  ai: { al: { stans: 'anfall', mod: 1.5 }, py: { stans: 'forsvar' } },
  seger: { sida: 'py', typ: 'hall', slut: [[2, 'seger']] },
  // De tre bataljonerna som får gevären från Cerrito (K.FORARBETE i ft_krig.js). n: hur många, skott: omgångar
  gevar: function (n, skott) { var l = [['Batallón 12', 8, 6, 9], ['Batallón 13', 10, 6, 9], ['Batallón 24', 9, 8, 8]].slice(0, n); return { bort: l.map(function (x) { return x[0]; }), till: l.map(function (x) { return ['spe_py', x[0], x[1], x[2], { str: x[3], ammo: skott, grav: 1 }]; }) }; },
  prova: { av: 'Prova med gevären från Cerrito', pa: '✓ Tre bataljoner har gevären från Cerrito', med: function () { return FT.SCEN.avay.gevar(3, 4); } },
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
  malText: function (G) { return 'Undan ' + Math.round(100 * G.scen.undan(G)) + ' % · höjden ' + G.hallt + (G.hallt === 1 ? ' tur' : ' turer'); },
  efter: {
    lysande: 'En stor del av kåren är ute på vägen söderut, och bakom dem står eftertruppen fortfarande i regnet och skjuter. När ringen sluts finns det nästan ingen kvar att stänga in. Vid Lomas Valentinas har de hunnit gräva.',
    seger: 'Regnet faller över en lång rad människor på väg söderut: bataljoner, ryttare, kärror. Alla är inte med. Men det är en kår som går där, inte en handfull överlevande.',
    taktisk: 'Några bataljoner hann ut innan vägen stängdes. Resten blev kvar på höjden i regnet. Det är fler än i verkligheten, och det känns inte som en seger.',
    nederlag: 'Ryttarna möttes bakom höjden, precis som den 11 december 1868. När regnet slutar är det tyst vid bäcken. En liten skara följer Caballero söderut.' },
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
  id: 'lomas', kort: 'Högkvarteret på kullen Itá Ybaté är det sista som står mellan de allierade och Asunción. Håll det i sju dagar.', namn: 'Lomas Valentinas', datum: '21–27 december 1868', plats: 'kullen Itá Ybaté, söder om Villeta', befal: 'lopez', befalNamn: 'Marskalk Francisco Solano López',
  hist: 'Den långa graven längs bäcken Pikysyry var vänd åt söder, och Caxias kom norrifrån. Den 21 december 1868 lät López skjuta sin bror, sin svåger och biskopen, anklagade för förräderi. Samma dag, klockan tre på eftermiddagen, stormade brasilianarna Itá Ybaté i två kolonner. De tog första linjen och kom nästan ända fram, men inte längre. På julafton krävde de allierade att López skulle ge sig. Han sade nej. På juldagen sköt 46 kanoner mot kullen, och den 27 kom sista anfallet, nu med argentinare och uruguayaner. López red därifrån med några få. Bland dem som stod kvar fanns kvinnor, och pojkar på tolv, tretton år.',
  uppdrag: 'Håll högkvarteret på Itá Ybaté i tolv turer. Norra graven och vägen genom Potrero Mármol räknas också: håller du alla tre och har nästan halva styrkan kvar blir det lysande seger.',
  tips: 'De kommer från norr den 21 och från alla håll den 27. Förlorar du vägen i öster kan ingen fylla på ammunition. Spara något till söder, och använd dagarna emellan väl.',
  turer: 12, forst: 'py', borja: [9, 7], prestige: { py: 50, al: 120 }, dagar: { 1: '21 dec', 6: '25 dec', 8: '27 dec' },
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
  etiketter: [[5, 0, 'CUMBARITY', 1], [3, 13, 'ARROYO PIKYSYRY', 1], [19, 8, 'Mot Cerro León', 1], [8, 0, 'Från Villeta', 1]],
  mal: [
    { id: 'hog', q: 9, r: 9, namn: 'Högkvarteret', agare: 'py', v: 50 },
    { id: 'grav', q: 8, r: 6, namn: 'Norra graven', agare: 'py', v: 30 },
    { id: 'vag', q: 17, r: 9, namn: 'Potrero Mármol', agare: 'py', v: 30, egen: { ammo: true, hall: 'Vägen österut hålls', taget: 'Vägen österut är stängd', kort: 'Håll vägen. Här går boskapen, vagnarna och förstärkningarna från Cerro León.', tillbaka: 'De allierade har stängt vägen österut. Ta tillbaka den.', forlust: 'Ingen kan fylla på ammunition.', slut: 'Vägen genom Potrero Mármol gick förlorad' } }],
  enheter: [
    // Norra graven
    ['inf_py', 'Batallón de Rifleros', 8, 6, { exp: 150, str: 8, grav: 1 }], ['inf_py', 'Batallón 6', 6, 6, { str: 7, grav: 1 }], ['inf_py', 'Batallón 23', 11, 6, { str: 7, grav: 1 }], ['inf_py', 'Batallón de Marina', 9, 6, { str: 7, grav: 1 }],
    ['hart_py', 'Whitworth-kanonen', 9, 7, { str: 6, grav: 1 }], ['art_py', 'Batería Itá Ybaté', 7, 7, { str: 7, grav: 1 }],
    // Kring högkvarteret och längs Pikysyry
    ['inf_py', 'Batallón 46', 9, 9, { str: 6, grav: 1 }], ['cav_py', 'Acá Verá', 10, 9, { exp: 150, str: 8, res: true }],
    ['inf_py', 'Batallón 18', 6, 12, { str: 6, grav: 1 }], ['inf_py', 'Batallón 27', 10, 12, { str: 6, grav: 1 }], ['art_py', 'Batería Pikysyry', 9, 11, { str: 6 }],
    ['cav_py', 'Regimiento 20', 17, 9, { str: 6 }],
    // Jacinto Machado Bittencourts kolonn (höger) och José Luís Mena Barretos (vänster)
    ['inf_br', '1º de Linha', 7, 3, { str: 9 }], ['inf_br', '13º de Linha', 8, 3, { str: 9 }], ['inf_br', '8º de Linha', 6, 3, { str: 9 }], ['inf_br', '16º de Linha', 8, 1, { str: 9 }],
    ['inf_br', '11º de Linha', 11, 3, { str: 9 }], ['inf_br', '36º Voluntários', 12, 3, { str: 9 }], ['inf_br', '40º Voluntários', 10, 2, { str: 8 }],
    ['art_br', 'Mallet I', 5, 2, { str: 9, exp: 100 }], ['art_br', 'Mallet II', 6, 2, { str: 9, exp: 100 }], ['art_br', 'Batteri 3', 12, 1, { str: 8 }],
    ['cav_br', 'Câmaras ryttare', 14, 3, { str: 8, exp: 100 }], ['cav_br', '6º Cavalaria', 10, 0, { str: 8, res: true }]],
  forst_trupper: [
    { tur: 2, sida: 'al', text: 'Andrade Neves rider runt i öster, mot boskapen i Potrero Mármol!', visa: 'vag', enheter: [
      ['cav_br', '3º Cavalaria', 18, 3, { str: 8, mot: 'vag' }]] },
    { tur: 3, sida: 'al', text: 'Nya bataljoner går fram från Villeta.', enheter: [
      ['inf_br', '2º de Linha', 7, 0, { str: 8 }], ['inf_br', '10º de Linha', 9, 0, { str: 8 }]] },
    { tur: 8, sida: 'al', text: 'Argentinarna och uruguayanerna går över Pikysyry i söder!', visa: 'hog', enheter: [
      ['inf_ar', 'Córdoba', 7, 15, { str: 9 }], ['inf_ar', 'Santa Fe', 9, 15, { str: 9 }], ['inf_ar', '4º de Línea', 11, 15, { str: 9 }], ['inf_ar', '5º de Línea', 13, 15, { str: 9 }], ['inf_uy', 'Uruguayanerna', 5, 15, { str: 7 }], ['art_ar', 'Argentinska batteriet', 8, 15, { str: 8 }]] },
    { tur: 9, sida: 'al', text: 'Ryttare går mot Potrero Mármol igen. Ringen håller på att slutas!', visa: 'vag', enheter: [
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
  prova: { av: 'Prova med kåren från Avay räddad', pa: '✓ Kåren från Avay står med i linjen', annars: function () { return { till: FT.SCEN.lomas.veteraner(FT.SCEN.lomas.skaran) }; }, med: function () { return { till: FT.SCEN.lomas.veteraner([['Batallón 40', 'inf_py', 8], ['Batallón 12', 'inf_py', 7], ['Batallón 13', 'inf_py', 7], ['Batallón 24', 'inf_py', 7], ['Batallón 3', 'inf_py', 8], ['Batallón 38', 'inf_py', 8], ['Acá Carayá', 'cav_py', 8], ['Regimiento 13', 'cav_py', 7], ['Batería Caballero', 'art_py', 7]]) }; } },
  seger: { sida: 'py', typ: 'hall', slut: [[1, 'seger']] },
  vader: { 4: 'regn', 6: 'klart' }, skyfall: 2,
  bomb: { tur: 6, sida: 'al', runt: [9, 9, 6], text: 'Juldagen. Fyrtiosex kanoner öppnar eld mot kullen.' },
  uppehall: {
    tur: 6, antal: 2, rubrik: 'Julafton 1868',
    text: ['Stormningen är över. De allierade drar sig tillbaka till Cumbarity för att ordna leden. I mörkret har Caballero och Valois Rivarola tagit tillbaka graven med det som fanns kvar av livvakten.',
      'Klockan sju på morgonen kommer en vit flagga. I brevet står att López ska lägga ner vapnen inom tolv timmar. Klockan tre skickar han sitt svar: nej. Ingen frågade dig.',
      'Från Cerro León, Caapucú och Ypoá har det kommit folk. En del är gamla, en del är knappt läkta, och många är pojkar på tolv, tretton år i mössor som är för stora.',
      'Du hinner med två saker innan kanonerna börjar.'],
    val: [
      { id: 'pojkar', namn: 'Skicka iväg pojkarna och de sårade', text: 'De går i natt, österut mot Cerro León. En av bataljonerna går med och bär.' },
      { id: 'grav', namn: 'Gräv', text: 'Djupare gravar åt alla, också i söder. Det hjälper mot bombardemanget.' },
      { id: 'kanon', namn: 'Hämta kanonerna mellan linjerna', text: 'De blev kvar den 21. Ett batteri till, om ni hinner.' },
      { id: 'vag', namn: 'Håll vägen österut', text: 'Folket från Ypoá bygger en vall tvärs över vägen i Potrero Mármol.' }],
    gor: function (G, v) {
      function har(x) { return v.indexOf(x) >= 0; }
      var plats = [[7, 2], [8, 2], [9, 2], [6, 2], [10, 2], [11, 2], [5, 3], [12, 2], [4, 2], [13, 3], [7, 0], [9, 0], [11, 0], [6, 0]], kan = [[5, 1], [6, 1], [5, 2], [12, 1]], ry = [[14, 2], [15, 2], [3, 2], [14, 0], [15, 0]], i = 0, k = 0, c = 0, egna = [];
      G.enh.forEach(function (u) { if (!u.alive) return; u.supp = 0; u.nere = u.ligger = false; u.moved = u.fired = false; if (u.sida === 'al' && u.T.mt !== 3) { G.at[u.r * G.W + u.q] = null; u.q = u.r = -9; } else egna.push(u); });
      G.enh.forEach(function (u) { if (!u.alive || u.sida !== 'al' || u.T.mt === 3) return; var p = u.T.kl === 'art' ? kan[k++ % kan.length] : u.T.kl === 'cav' ? ry[c++ % ry.length] : plats[i++ % plats.length]; FT.stall(G, u, p[0], p[1], true); u.str = Math.min(10, u.str + 2); u.ammo = u.T.ammo; u.ent = 0; u.mot = null; });
      G.mal.forEach(function (m) { m.agare = 'py'; });      // graven togs tillbaka i mörkret, och ryttarna i öster red hem med boskapen
      if (har('grav')) G.djupt = 'py';
      egna.forEach(function (u) { u.str = Math.min(10, u.str + 1); if (!u.T.rep) u.ammo = u.T.ammo; u.ent = Math.max(u.ent, Math.min(FT.maxEnt(G, u), (FT.terr(G, u.q, u.r).ent || 0) + (har('grav') ? 3 : 0))); });
      FT.nyEnhet(G, ['inf_py', 'Folket från Cerro León', 9, 10, { str: 6 }]); if (!har('pojkar')) FT.nyEnhet(G, ['inf_py', 'Folket från Caapucú', 7, 11, { str: 6 }]);
      if (har('kanon')) FT.nyEnhet(G, ['art_py', 'De hämtade kanonerna', 8, 7, { str: 7, grav: 1 }]);
      if (har('vag')) { var w2 = G.at[9 * G.W + 17]; if (w2) FT.stall(G, w2, 16, 10); var y = FT.nyEnhet(G, ['inf_py', 'Folket från Ypoá', 17, 9, { str: 7 }]); y.ent = 4; }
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
  malText: function (G) { var n = G.mal.filter(function (m) { return m.agare === 'py'; }).length; return '⚑ ' + n + '/3' + (G.mal[0].agare === 'py' ? '' : ' · högkvarteret är taget!'); },
  efter: {
    lysande: 'På kvällen den 27 december är det tyst runt Itá Ybaté. Graven håller, vägen är öppen, och Caxias räknar sina döda för tredje gången på en månad. I Rio de Janeiro börjar någon fråga vad kriget är till för.',
    seger: 'Kullen håller. Runt omkring den finns knappt någon som inte är sårad. De allierade drar sig tillbaka mot Villeta, och vägen till Asunción är fortfarande stängd.',
    taktisk: 'I skymningen går det som är kvar av armén österut, mot Cerro León. Ingen gav ordern, och ingen hindrade dem. López har redan ridit.',
    nederlag: 'Ringen slöts, precis som den 27 december 1868. López red därifrån med några få. De andra hade inga hästar.' },
  nasta: {}
};

// ═══════════════ PIRIBEBUY, 12 augusti 1869 ═══════════════
/* Det första räddningsslaget. Staden går inte att hålla, och spelet säger det. I stället står en ny vagn vid kyrkan varje morgon (vagnar), sex i rad så länge
   kyrkan hålls, och spelaren bestämmer vad var och en ska lasta: människor, riksarkivet, statens tryckpress eller marskalkens silver. Det som kommer ut
   norrut räknas i "Det som finns kvar" (K.kvar i ft_krig.js). Slaget är över när sista vagnen är ute eller tagen: ingen behöver hålla ut för sakens skull.
   Arkivet, statskassan och tryckpressen fanns i staden på riktigt. Vägen ut norrut är spelets påhitt: staden var omringad. Försvararnas förband är inte
   kända, och därför heter de efter den del av vallen de står på. Kvinnor och pojkar stod också där. Det sägs i texten, aldrig i ett förbandsnamn. */
FT.SCEN.piribebuy = {
  id: 'piribebuy', kort: 'Landets tredje huvudstad är en by med en jordvall. Den går inte att hålla. Frågan är vad som hinner ut innan den faller.', namn: 'Piribebuy', datum: '12 augusti 1869', plats: 'i Cordilleran, öster om Asunción', befal: null, befalNamn: 'Överstelöjtnant Pedro Pablo Caballero',
  hist: 'När armén var slagen flyttade regeringen hit, och med den riksarkivet, statskassan och statens tryckpress. Än i juli gav pressen ut en tidning. I en lång lada låg hundratals sårade. Överstelöjtnant Caballero bad familjerna gå till skogen, men de flesta stannade. Den 12 augusti 1869 ställde greven av Eu upp omkring 20 000 man och 47 kanoner runt staden. På vallen stod ungefär 1 600: soldater, gamla män, kvinnor och pojkar. De slog tillbaka två stormningar. Den tredje kom in. Arkivet brändes eller fördes till Rio de Janeiro.',
  uppdrag: 'Få ut så mycket som möjligt norrut. Så länge kyrkan hålls står en ny vagn där varje tur, sex sammanlagt, och du bestämmer vad den ska lasta.',
  tips: 'Kanonerna börjar i gryningen. Ryttare kommer mot vägen i norr från öster tur 4 och från väster tur 6, så ställ någon där i tid. Slaget är över när sista vagnen är ute.',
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
  etiketter: [[3, 11, 'ARROYO MBOREVÍ', 1], [8, 0, 'Mot Caraguatay', 1], [3, 2, 'Åsen', 1]],
  mal: [{ id: 'kyrka', q: 8, r: 7, namn: 'Kyrkan', agare: 'py', v: 40 }, { id: 'vag', q: 8, r: 3, namn: 'Vägen norrut', agare: 'py', v: 20 }],
  utgang: { sida: 'py', rutor: [[7, 0], [8, 0], [9, 0]] },
  vagnar: {
    antal: 6, mal: 'kyrka', plats: [8, 5], lager: { folk: 3, arkiv: 3, press: 1, silver: 1 },
    laster: [
      { id: 'folk', typ: 'tro_py', namn: ['De sårade', 'De sista från sjukhuset', 'Familjerna'], rubrik: 'Människorna', text: 'De sårade som ligger i ladan.', sist: 'Familjerna som inte ville gå till skogen.' },
      { id: 'arkiv', typ: 'ark_py', namn: ['Arkivkistorna', 'Arkivkistor, andra lasset', 'Arkivkistor, sista lasset'], rubrik: 'Arkivet', text: 'Trehundra år av papper. Gränser, fördrag och namn.' },
      { id: 'press', typ: 'pre_py', namn: ['Tryckpressen'], rubrik: 'Tryckpressen', text: 'Den som har en press kan säga vad som hände.' },
      { id: 'silver', typ: 'sil_py', namn: ['Marskalkens silver'], prestige: 25, rubrik: 'Marskalkens silver', text: 'Ordern säger att det ska gå först. Lyder du får du 25 prestige, men det räknas inte när kriget är slut.' }] },
  bomb: { tur: 1, sida: 'al', runt: [8, 7, 4], text: 'Gryning. Fyrtiosju kanoner skjuter mot staden från höjderna.' },
  enheter: [
    ['inf_py', 'Norra porten, väster', 7, 5, { str: 7, grav: 1 }], ['inf_py', 'Norra porten, öster', 9, 5, { str: 7, grav: 1 }],
    ['inf_py', 'Västra vallen', 5, 7, { str: 7, grav: 1 }], ['inf_py', 'Sydvästra hörnet', 5, 9, { str: 7, grav: 1 }],
    ['inf_py', 'Östra vallen', 11, 7, { str: 7, grav: 1 }], ['inf_py', 'Sydöstra hörnet', 11, 9, { str: 7, grav: 1 }],
    ['inf_py', 'Bäckvallen, väster', 6, 10, { str: 8, grav: 1 }], ['inf_py', 'Bäckvallen', 8, 10, { str: 8, grav: 1 }], ['inf_py', 'Bäckvallen, öster', 10, 10, { str: 8, grav: 1 }],
    ['inf_py', 'Kyrkvakten', 8, 7, { str: 7, exp: 100, grav: 1 }],
    ['art_py', 'Kanonerna i söder', 8, 9, { str: 7, grav: 1 }], ['art_py', 'Kanonerna i väster', 6, 8, { str: 6, grav: 1 }], ['art_py', 'Kanonerna i öster', 10, 8, { str: 6, grav: 1 }],
    ['cav_py', 'Ryttarna vid porten', 9, 3, { str: 7, exp: 100, res: true }],
    // Osório i söder, nere vid bäcken. Vitorino i öster och João Manuel Mena Barreto i väster går in senare
    ['inf_br', '1º de Linha', 7, 13, { str: 10, mot: 'kyrka' }], ['inf_br', '8º de Linha', 9, 13, { str: 10, mot: 'kyrka' }], ['inf_br', '16º de Linha', 6, 14, { str: 10, mot: 'kyrka' }], ['inf_br', '36º Voluntários', 10, 14, { str: 10, mot: 'kyrka' }], ['inf_br', '3º de Linha', 8, 14, { str: 10, mot: 'kyrka' }],
    ['art_br', 'Mallet I', 5, 13, { str: 10, exp: 100 }], ['art_br', 'Mallet II', 11, 13, { str: 10, exp: 100 }], ['art_br', 'Batteri i öster', 15, 8, { str: 9 }], ['art_br', 'Batteri i väster', 1, 8, { str: 9 }]],
  forst_trupper: [
    { tur: 3, sida: 'al', text: 'Den andra stormningen. Den här gången kommer de också från öster.', enheter: [['inf_br', '4º Voluntários', 16, 8, { str: 10, mot: 'kyrka' }], ['inf_br', '11º de Linha', 16, 9, { str: 10, mot: 'kyrka' }], ['inf_br', '34º Voluntários', 16, 7, { str: 9, mot: 'kyrka' }], ['inf_br', '40º Voluntários', 8, 14, { str: 9, mot: 'kyrka' }]] },
    { tur: 3, sida: 'py', text: 'Spejare: ryttare går runt åsen i öster. Om en tur är de vid vägen!', visa: 'vag', enheter: [] },
    { tur: 4, sida: 'al', text: 'Câmaras ryttare kommer från öster, mot vägen norrut!', visa: 'vag', enheter: [['cav_br', 'Câmaras ryttare', 16, 1, { str: 6, exp: 100, mot: 'vag' }]] },
    { tur: 5, sida: 'al', text: 'Den tredje stormningen. General Mena Barreto rider själv i täten i väster.', enheter: [
      ['inf_br', '2º de Linha', 0, 8, { str: 10, mot: 'kyrka' }], ['inf_br', '27º Voluntários', 0, 9, { str: 10, mot: 'kyrka' }], ['inf_br', '13º de Linha', 0, 7, { str: 10, mot: 'kyrka' }], ['cav_br', 'Mena Barretos ryttare', 1, 9, { str: 8, exp: 100, mot: 'kyrka' }]] },
    { tur: 6, sida: 'al', text: 'Ryttare från väster också. Ringen sluts!', visa: 'vag', enheter: [['cav_br', '1º Cavalaria', 0, 1, { str: 6, mot: 'vag' }]] }],
  ai: { al: { stans: 'anfall', mod: 1.8 }, py: { stans: 'forsvar' } },
  seger: { sida: 'py', typ: 'hall', slut: [[1, 'seger']] },
  prova: { av: 'Prova med sjukhuset redan tömt', pa: '✓ Sjukhuset är redan tömt', med: function () { return { lager: { folk: 1 } }; } },
  poang: function (G) { var r = FT.raddat(G); return r.folk + r.arkiv + 2 * r.press + (G.scen.vallen(G) >= 0.3 ? 1 : 0); },
  vallen: function (G) { var n = 0, n0 = 0; G.enh.forEach(function (u) { if (u.sida !== 'py' || u.T.tross) return; n0 += u.str0; if (u.alive || u.ute) n += u.str; }); return n / n0; },      // hur stor del av försvararna som lever när sista vagnen är ute
  dom: function (G, helTur) {
    var v = G.enh.some(function (u) { return u.alive && u.sida === 'py' && u.T.tross; }), fler = G.tur < G.scen.vagnar.antal && G.mal[0].agare === 'py' && FT.laster(G).length > 0, slag = G.enh.some(function (u) { return u.alive && u.sida === 'py'; });
    if (slag && (!helTur || (G.tur < G.scen.turer && (v || fler)))) return null;
    var p = G.scen.poang(G); return p >= 7 ? 'lysande' : p >= 6 ? 'seger' : p >= 3 ? 'taktisk' : 'nederlag';
  },
  malText: function (G) { var n = 0, r = FT.raddat(G); for (var k in r) n += r[k]; return 'Vagnar ute: ' + n + (G.mal[0].agare === 'py' ? '' : ' · kyrkan är tagen'); },
  gradNamn: { lysande: 'Nästan allt kom ut', seger: 'Det viktigaste kom ut', taktisk: 'Något kom ut', nederlag: 'Nästan ingenting kom ut' },
  efter: {
    lysande: 'Staden faller på eftermiddagen. Det är ingenting i kyrkan, ingenting i ladan och ingenting i det låga huset där tidningen trycktes. Långt norrut går en rad oxvagnar över åsen, och ingen av dem vänder sig om.',
    seger: 'Staden faller. I ett tomt rum i det som var regeringens hus hittar en brasiliansk löjtnant hyllor med damm i raka rader. Någon har hunnit före.',
    taktisk: 'Staden faller. Några vagnar kom över åsen innan vägen stängdes. De som åker på dem räknar inte vagnar. De räknar varandra.',
    nederlag: 'Det gick som den 12 augusti 1869. Arkivet brinner på torget, och det som inte brinner packas ner av någon annan.' },
  nasta: {}
};

// ═══════════════ FÄLTTÅGSTRÄDET ═══════════════
// hyp = hypotetiskt slag, efter = vilket slag det grenar ut från, krav = vad som låser upp det
FT.KAMPANJ = [
  { ar: '1864–1865', rubrik: 'Offensiven', noder: [
    { id: 'coimbra', namn: 'Fort Coimbra', datum: '27–28 dec 1864', text: 'Barrios flottilj går uppför Paraguayfloden och anfaller det brasilianska fortet i Mato Grosso. Garnisonen överger det efter två dagar.' },
    { id: 'h_cuiaba', hyp: true, efter: 'coimbra', krav: 'Lysande seger vid Coimbra', namn: 'Marschen mot Cuiabá', text: 'I verkligheten stannade paraguayanerna vid Corumbá. Här fortsätter de uppför floden mot Mato Grossos huvudstad.' },
    { id: 'h_paysandu', hyp: true, efter: null, namn: 'Ilmarschen mot Paysandú', text: 'Om López hade gått söderut direkt i stället för mot Mato Grosso: en marsch på 620 km genom Corrientes träsk för att rädda Uruguays belägrade Blancos innan staden faller den 2 januari 1865. Logistik, läger och sjukdomar.' },
    { id: 'corrientes', namn: 'Corrientes', datum: '13–14 apr 1865', text: 'Paraguayanska ångare tar två argentinska örlogsfartyg i hamnen, och dagen därpå går general Robles in i staden. Argentina går med i kriget.' },
    { id: 'riachuelo', namn: 'Riachuelo', datum: '11 jun 1865', text: 'Krigets avgörande flodslag. Mezas eskader ska överraska den brasilianska flottan nedanför Corrientes men förlorar. Blockaden sluter sig om Paraguay.' },
    { id: 'h_goya', hyp: true, efter: 'riachuelo', krav: 'Seger vid Riachuelo', namn: 'Flodslaget vid Goya', text: 'Med den brasilianska eskadern slagen ligger Paraná öppen. Robles armé och flottan går söderut tillsammans.' },
    { id: 'cuevas', namn: 'Paso de Cuevas', datum: '12 aug 1865', text: 'Bruguez strandbatterier beskjuter den brasilianska flottan när den går nedför Paraná.' },
    { id: 'yatay', namn: 'Yatay', datum: '17 aug 1865', text: 'Major Duartes kolonn, omkring 3 000 man, möter Flores mångdubbelt starkare armé vid Uruguayfloden och krossas.' },
    { id: 'h_concordia', hyp: true, efter: 'yatay', krav: 'Seger vid Yatay eller Goya', namn: 'Concordia', text: 'Anfallet mot Mitres uppsamlingsläger i Entre Ríos. Urquizas ryttare har redan en gång vägrat marschera mot Paraguay. Frågan är vilken sida de väljer nu.' },
    { id: 'uruguaiana', namn: 'Uruguaiana', datum: 'aug–18 sep 1865', text: 'Estigarribias kolonn stängs in i den brasilianska staden och kapitulerar inför kejsar Pedro II, Mitre och Flores.' },
    { id: 'h_alegrete', hyp: true, efter: 'uruguaiana', krav: 'Seger vid Uruguaiana', namn: 'Vägen mot Porto Alegre', text: 'Estigarribia bryter belägringen och går djupare in i Rio Grande do Sul.' },
    { id: 'h_montevideo', hyp: true, efter: 'h_concordia', krav: 'Seger vid både Concordia och i Rio Grande', namn: 'Montevideo', text: 'Kolonnerna möts vid Uruguayfloden och går mot Montevideo för att återinsätta Blancos. Det var krigets ursprungliga mål.' }] },
  { ar: '1866', rubrik: 'Invasionen', noder: [
    { id: 'corrales', namn: 'Corrales (Pehuajó)', datum: '31 jan 1866', text: 'Paraguayansk räd över Paraná mot Buenos Aires nationalgarde.' },
    { id: 'patria', namn: 'Paso de la Patria', datum: '16–23 apr 1866', text: 'De allierade går över Paraná vid Itapirú. López drar tillbaka armén bakom Estero Bellaco.' },
    { id: 'bellaco' }, { id: 'tuyuti' },
    { id: 'h_patria', efter: 'tuyuti', krav: 'Lysande seger vid Tuyutí', kravGrad: 'lysande' },
    { id: 'h_corrientes2', hyp: true, efter: 'h_patria', krav: 'Seger vid Paso de la Patria', namn: 'Andra Corrientes', text: 'Med den allierade armén slagen går Paraguay över Paraná igen.' },
    { id: 'yatayti', namn: 'Yataytí Corá', datum: '10–11 jul 1866', text: 'Två dagars strid om en palmlund på den allierade högerflygeln.' },
    { id: 'boqueron', namn: 'Boquerón del Sauce', datum: '16–18 jul 1866', text: 'De allierade stormar skyttegravarna i Sauceskogen och slås tillbaka med stora förluster.' },
    { id: 'curuzu', namn: 'Curuzú', datum: '1–3 sep 1866', text: 'Porto Alegres kår tar batteriet vid floden med flottans hjälp. Pansarskeppet Rio de Janeiro går på minor och sjunker.' },
    { id: 'curupayty' },
    { id: 'h_curuzu', hyp: true, efter: 'curupayty', krav: 'Lysande seger vid Curupayty', namn: 'Motanfallet mot Curuzú', text: 'I verkligheten lät López segern rinna ut i sanden. Här går Díaz till motanfall mot Porto Alegres skakade kår innan den hinner hämta sig.' },
    { id: 'h_fred', hyp: true, efter: 'h_curuzu', krav: 'Seger vid Curuzú, och diplomati', namn: 'Fred med Argentina', text: 'Mitre har uppror i provinserna och en slagen armé. En andra konferens i Yataytí Corá kan ta Argentina ur kriget. Sedan står Brasilien ensamt.' }] },
  { ar: '1867–1868', rubrik: 'Humaitá', noder: [
    { id: 'laguna', namn: 'Reträtten från Laguna', datum: 'maj–jun 1867', text: 'En brasiliansk kolonn från Mato Grosso går in i norra Paraguay och jagas tillbaka av paraguayanskt rytteri, hunger och kolera.' },
    { id: 'h_bolivia', hyp: true, efter: 'laguna', krav: 'Allians med Bolivia (diplomati)', namn: 'Bolivias armé', text: 'Om alliansen går i lås kommer en boliviansk kår ner genom Chaco och öppnar en ny front i Mato Grosso.' },
    { id: 'tatayiba', namn: 'Tatayibá', datum: '21 okt 1867', text: 'Caballeros rytteri lockas i bakhåll av brasilianskt kavalleri utanför Humaitá.' },
    { id: 'tuyuti2', namn: 'Andra Tuyutí', datum: '3 nov 1867', text: 'Barrios överfaller det allierade lägret i gryningen. Lägret plundras och bränns, men motanfallet driver ut honom med svåra förluster.' },
    { id: 'humaita', namn: 'Passagen vid Humaitá', datum: '19 feb 1868', text: 'Brasilianska pansarskepp tvingar sig förbi fästningens kedja och kanoner.' },
    { id: 'h_kedjan', hyp: true, efter: 'humaita', krav: 'Seger vid passagen', namn: 'Kedjan håller', text: 'Pansarskeppen kommer inte förbi. Caxias måste ta Humaitá från landsidan.' },
    { id: 'kanoterna', namn: 'Kanoterna mot pansarskeppen', datum: '2 mar 1868', text: 'Paraguayaner i kanoter äntrar pansarskeppen Lima Barros och Cabral i mörkret och slås tillbaka.' },
    { id: 'h_pansar', hyp: true, efter: 'kanoterna', krav: 'Seger i kanotanfallet', namn: 'Andra Riachuelo', text: 'Äntringen lyckas, och Paraguay har plötsligt egna pansarskepp.' },
    { id: 'acayuaza', namn: 'Acayuazá', datum: '18 jul 1868', text: 'Paraguayansk seger i Chaco mittemot Humaitá, medan garnisonen förbereder utbrytningen.' },
    { id: 'humaitas_fall', namn: 'Humaitás fall', datum: 'jul–aug 1868', text: 'Osórios stormning den 16 juli slås tillbaka, men fästningen utryms och resterna av garnisonen ger sig på Isla Poí den 5 augusti.' }] },
  { ar: 'December 1868', rubrik: 'Pikysyry-fälttåget', noder: [
    { id: 'ytororo' },
    { id: 'h_villeta', hyp: true, efter: 'ytororo', krav: 'Seger vid Ytororó', namn: 'Fällan vid Villeta' },
    { id: 'avay' },
    { id: 'lomas' },
    { id: 'h_asuncion', hyp: true, efter: 'lomas', krav: 'Seger vid Lomas Valentinas', namn: 'Försvaret av Asunción', text: 'I verkligheten föll huvudstaden utan strid. Här får den allierade armén ta den gata för gata.' }] },
  { ar: '1869–1870', rubrik: 'Cordilleran', noder: [
    { id: 'piribebuy' },
    { id: 'acosta', namn: 'Acosta Ñu', datum: '16 aug 1869', text: 'Caballeros eftertrupp, till stor del pojkar och gamla män, håller emot den allierade armén en hel dag. I Paraguay är den 16 augusti barnens dag till minne av dem.' },
    { id: 'cerro', namn: 'Cerro Corá', datum: '1 mar 1870', text: 'Krigets sista strid. López stupar vid bäcken Aquidabán-Nigüí.' },
    { id: 'h_cerro', hyp: true, efter: 'cerro', krav: 'Seger vid Cerro Corá', namn: 'Genombrottet', text: 'Resterna av armén bryter sig ut norrut, mot Bolivia och en exilregering.' }] }
];

// ═══════════════ FÄLTÖVNINGEN PÅ PLAYA ANCHA, april 1864 (resan till Chile) ═══════════════
// Ett litet övningsslag med lösa skott. Två chilenska sidor, blå och röd. Spelaren för blå sidan och ska ta flaggan på kullen.
// Startas av FT.UI.ovning('ovning', …) från ft_chile.js, syns inte bland slagen och räknas inte i kriget.
FT.SCEN.ovning = {
  id: 'ovning', ovning: true, namn: 'Fältövning på Playa Ancha', datum: 'april 1864', plats: 'höjderna ovanför Valparaíso', befal: 'lopez', befalNamn: '',
  kort: 'En övning med lösa skott. Blå sidan ska ta flaggan på kullen innan sjätte turen är slut.',
  uppdrag: 'Ta flaggan på kullen innan sjätte turen är slut.',
  turer: 6, forst: 'py', prestige: { py: 0, al: 0 },
  sidor: { py: 'Blå sidan', al: 'Röda sidan' }, flaggor: { py: 'cl', al: 'cr' },
  karta: [
    '..p.......m.',
    '.....p...mm.',
    '...p....l...',
    '.......ll.c.',
    '..p.....l...',
    '.....p......',
    '.m.......p..',
    'mm...p......'],
  mal: [{ id: 'kulle', q: 8, r: 3, namn: 'Flaggan på kullen', agare: 'al', v: 0 }],
  etiketter: [[8, 2, 'Kullen'], [2, 7, 'Blå sidan börjar här', 1]],
  enheter: [
    ['inf_cl', 'Buin 1º de Línea', 1, 3, { exp: 100 }], ['inf_cl', '2º de Línea', 1, 2], ['inf_cl', '3º de Línea', 1, 5],
    ['cav_cl', 'Cazadores a Caballo', 0, 6], ['art_cl', 'Blå batteriet', 0, 4],
    ['inf_cr', '4º de Línea', 8, 3, { grav: 1 }], ['inf_cr', 'Cívicos de Valparaíso', 7, 4, { str: 8 }], ['art_cr', 'Röda batteriet', 9, 3, { str: 6 }], ['cav_cr', 'Granaderos a Caballo', 10, 5, { str: 7 }]],
  ai: { al: { stans: 'forsvar' } },
  seger: { sida: 'py', typ: 'ta', lysande: 4, seger: 5, slut: [[1, 'taktisk']] },
  malText: function (G) { return G.mal[0].agare === 'py' ? '⚑ Kullen är er' : '⚑ Ta kullen'; },
  efter: {
    lysande: 'Blå flaggan står på kullen innan röda sidan har hunnit ladda om. Översten på röda sidan tar av sig mössan och bugar, och skiljedomarna antecknar utan att se upp.',
    seger: 'Kullen är tagen i god tid. Kanonerna tryckte ner dem som stod där, och sedan gick fotfolket fram. Det är hela konsten.',
    taktisk: 'Kullen är tagen, i sista stund. På ett riktigt fält hade det kostat mer än en eftermiddag.',
    nederlag: 'Röda flaggan står kvar på kullen när trumpeten blåser av. Skiljedomarna säger vänligt att kanonerna borde ha skjutit först, och att den som står på en höjd är svår att flytta på.' }
};

if (typeof module !== 'undefined' && module.exports) module.exports = FT;
})(typeof window !== 'undefined' ? window : globalThis);
