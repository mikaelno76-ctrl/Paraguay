/* Fälttåget – uppdraget Brevet till Caxias (ft_brevet.js).

   Ett pussel om tillit. Brevet ska gå från hand till hand genom det allierade lägret till marskalkens
   bord. Capitana Gómez bär det första ledet själv; hennes ärlighet är en styrka. Vid vart och ett av de
   tre följande leden finns två möjliga bärare. Man hinner iaktta dem tre gånger innan tillfället är
   förbi, och sedan måste man välja. Den första anblicken bedrar. Ett fel val märks först längre fram. */
(function () {
'use strict';
var FT = window.FT, Mo = FT.Mo, U = Mo.U;

// ratt = vem som går att lita på. Varje bärare har tre iakttagelser: den första bedrar, den andra och tredje säger sanningen.
var LED = [
  { plats: 'Tvättplatsen vid bäcken', bild: 'back',
    intro: 'Vid bäcken nedanför det allierade lägret tvättar kvinnorna skjortor åt tre arméer. Två av dem bär rent linne ända upp till lasarettet varje kväll.',
    a: { namn: 'Ña Petrona', kort: 'den tystlåtna', ser: ['Hon talar inte med någon, och när en brasiliansk korpral går förbi ser hon ner i vattnet. Det ser ut som rädsla.', 'Hon räknar skjortorna två gånger. En av dem lägger hon åt sidan, och när ingen ser ger hon den till en pojke som fryser.', 'Korpralen kommer tillbaka och frågar henne något. Hon skakar på huvudet utan att se upp. Han får ingenting ur henne.'] },
    b: { namn: 'Ña Ramona', kort: 'den glada', ser: ['Hon skrattar högt och har ett vänligt ord till alla. Soldaterna tycker om henne, och hon dem.', 'En furir stannar hos henne och ger henne ett mynt. Hon ger honom ingenting tillbaka, utom några ord i örat.', 'När furiren har gått pekar hon ut en av de andra kvinnorna för en vaktpost. Kvinnan förs bort.'] }, ratt: 'a' },
  { plats: 'Lasarettet', bild: 'talt',
    intro: 'I lasarettets tält ligger sårade från alla sidor. Två män går fritt mellan lasarettet och högkvarteret: en fältpräst och en sjukvårdare.',
    a: { namn: 'Sjukvårdaren Lima', kort: 'den hjälpsamme', ser: ['Han är överallt på en gång, bär vatten, byter förband och ler mot alla. Han erbjuder sig att bära vad som helst.', 'När en döende ber honom skicka en ring hem till hustrun lovar han det. Ringen stoppar han i sin egen ficka.', 'Han läser över axeln på en officer som skriver brev, och går sedan raka vägen till vaktchefen.'] },
    b: { namn: 'Padre Esmerata', kort: 'den stränge', ser: ['Fältprästen är kort i tonen och ser trött och sträng ut. Han grälar på en soldat som svär.', 'Han sitter hos en paraguayansk fånge i en timme och håller hans hand. När vakten säger åt honom att gå svarar han att han inte hörde.', 'Han tar emot ett brev från en sårad och stoppar det innanför kåpan utan att läsa adressen. Han frågar inte vem det är till.'] }, ratt: 'b' },
  { plats: 'Marskalkens högkvarter', bild: 'hus',
    intro: 'Utanför huset där marskalken hertigen av Caxias bor står hans stab. Två män bär papper in till hans bord: en adjutant och en gammal ordonnans.',
    a: { namn: 'Adjutanten Pinheiro', kort: 'den korrekte', ser: ['Adjutanten är ung, blank om stövlarna och stel i ryggen. Han hälsar på allt som rör sig. Det är svårt att tänka sig att han bryter mot en regel.', 'En fransk tidningsman frågar honom om kriget snart är slut. Han svarar inte. Men han ser länge mot lasarettet, och han ser inte glad ut.', 'När en överste skryter om att jaga López genom bergen går adjutanten därifrån mitt i meningen. Han låtsas att han har ett ärende.'] },
    b: { namn: 'Ordonnansen Tomás', kort: 'den gamle', ser: ['Ordonnansen är gammal och har tjänat marskalken i tjugo år. Han ser snäll ut, som en farfar.', 'Han öppnar ett brev med ånga över tekitteln, läser det, och försluter det igen. Det går fort. Han har gjort det förut.', 'Det han har läst berättar han för en man i civila kläder som väntar bakom stallet. Mannen skriver upp det.'] }, ratt: 'a' }
];
var BLICKAR = 3;

function ledNod(i) {
  return {
    vid: function (S) { S.bild = 'led'; if (S.led !== i) { S.led = i; S.blick = BLICKAR; S.sett = { a: 0, b: 0 }; S.obs = []; S.tittar = null; } },
    text: function (S) {
      var L = LED[i], t = [L.plats + '. ' + L.intro].concat(S.obs);
      if (S.blick === 0) t.push('Nu går de. Brevet måste byta hand.');
      return t;
    },
    val: function (S) {
      var L = LED[i], v = [];
      ['a', 'b'].forEach(function (k) { v.push({ t: 'Iaktta ' + L[k].namn, om: function () { return S.blick > 0 && S.sett[k] < 3; }, gor: function (S, M) { var j = S.sett[k]++; S.blick--; S.tittar = k; S.obs.push((j === 0 ? L[k].namn + ', ' + L[k].kort + '. ' : L[k].namn + ' igen. ') + L[k].ser[j]); M.ljud.ton(520, 480, 0.08, 'sine', 0.04); } }); });
      ['a', 'b'].forEach(function (k) { v.push({ t: 'Visa tryckarens sigill för ' + L[k].namn, liten: 'Går en enda gång. Den som känner igen det är en vän.', om: function () { return S.sigill; }, gor: function (S) { S.sigill = false; S.tittar = k; S.obs.push(L.ratt === k ? L[k].namn + ' ser på sigillet en kort stund och nickar, nästan omärkligt.' : L[k].namn + ' ser på sigillet utan att känna igen det, och frågar vad det är värt.'); } }); });
      ['a', 'b'].forEach(function (k) { v.push({ t: 'Ge brevet till ' + L[k].namn, gron: S.blick === 0, om: function () { return S.sett.a + S.sett.b > 0 || S.blick === 0; }, gor: function (S, M) { S.val[i] = k; S.kvar += S.blick; S.tittar = null; M.ljud.brus(0.25, 3000, 1, 0.06); }, till: i < LED.length - 1 ? 'mellan' + i : 'bordet' }); });
      return v;
    }
  };
}
var NODER = {
  gomez: {
    vid: function (S) { S.bild = 'post'; },
    text: ['Januari 1869. Listorna är skrivna av paraguayanska officerare som inte längre tror på kriget: stupade, sjuka, och pojkar i för stora uniformer. Om marskalk Caxias får läsa dem står han starkare mot kejsaren, som vill fortsätta.',
      'Capitana Gómez bär brevet genom de egna linjerna. Vid den sista posten frågar en sergeant vart hon ska.',
      '– Till de sårade på andra sidan, säger hon. Jag är läkare. Jag har ett brev med mig som kan göra slut på det här, och jag tänker inte ljuga för dig om det.',
      'Sergeanten ser länge på henne. Sedan vänder han sig om och börjar stoppa sin pipa, mycket omsorgsfullt, med ryggen åt vägen.'],
    val: [{ t: 'Gå ner till bäcken', till: 'led0' }]
  },
  led0: ledNod(0), led1: ledNod(1), led2: ledNod(2),
  mellan0: { vid: function (S) { S.bild = 'vag'; }, text: function (S) { return [LED[0][S.val[0]].namn + ' lägger brevet underst i korgen, under skjortorna, och går uppför backen mot lasarettet. Hon ser sig inte om.', 'Du följer efter på avstånd. Det finns inget sätt att veta om det gick rätt. Inte än.']; }, val: [{ t: 'Till lasarettet', till: 'led1' }] },
  mellan1: { vid: function (S) { S.bild = 'vag'; }, text: function (S) { var fel0 = S.val[0] !== LED[0].ratt; return [LED[1][S.val[1]].namn + ' tar emot brevet.' + (fel0 ? ' Han vänder på det två gånger. Lacket har en spricka som inte fanns där i morse.' : ' Lacket är helt.'), fel0 ? 'Någon har läst det på vägen hit. Det är för sent att göra något åt det nu.' : 'Två händer av fyra. Högkvarteret ligger på andra sidan fältet.']; }, val: [{ t: 'Till högkvarteret', till: 'led2' }] },
  bordet: {
    vid: function (S) { S.bild = 'bord'; },
    slut: function (S) {
      var fel = [0, 1, 2].filter(function (i) { return S.val[i] !== LED[i].ratt; }), kedja = 'Brevet gick genom ' + [0, 1, 2].map(function (i) { return LED[i][S.val[i]].namn; }).join(', ') + '.', grad, rader;
      if (!fel.length) { grad = S.kvar >= 2 ? 'lysande' : 'seger'; rader = ['En tvätterska, en fältpräst, en adjutant som låtsas att han inte ser. Den fjärde handen är marskalkens.', 'Caxias läser listorna stående. Sedan sätter han sig, och läser dem en gång till.']; }
      else if (fel.length === 1) { var L = LED[fel[0]]; grad = 'taktisk'; rader = ['Brevet når marskalkens bord, men det är öppnat på vägen. ' + L[S.val[fel[0]]].namn + ' var inte den du trodde.', 'Caxias får läsa listorna. Det får hans fiender i staben också, och i det paraguayanska lägret får Capitana Gómez svara på frågor en hel natt.']; }
      else { grad = 'nederlag'; rader = ['Brevet kommer aldrig fram. Det ligger på ett annat bord i kväll, hos en man i civila kläder, och han läser det med stort intresse.', 'Listorna hamnar i en tidning i Rio, som bevis på att fienden är slagen och att kriget bör fullföljas.']; }
      return { grad: grad, rubrik: grad === 'nederlag' ? 'Brevet kom inte fram' : 'Marskalkens bord', rader: rader.concat([kedja]), data: { skadad: 'gomez' } };
    }
  }
};

function gestalt(c, x, y, h, farg, typ, lyst) {
  c.fillStyle = farg; c.beginPath();
  if (typ === 'kvinna' || typ === 'prast') { c.moveTo(x - h * 0.12, y - h * 0.74); c.lineTo(x + h * 0.12, y - h * 0.74); c.lineTo(x + h * 0.24, y); c.lineTo(x - h * 0.24, y); }
  else { c.moveTo(x - h * 0.15, y - h * 0.76); c.lineTo(x + h * 0.15, y - h * 0.76); c.lineTo(x + h * 0.17, y - h * 0.3); c.lineTo(x + h * 0.12, y); c.lineTo(x + h * 0.02, y); c.lineTo(x, y - h * 0.36); c.lineTo(x - h * 0.02, y); c.lineTo(x - h * 0.12, y); c.lineTo(x - h * 0.17, y - h * 0.3); }
  c.closePath(); c.fill();
  c.fillStyle = '#8a644a'; c.beginPath(); c.arc(x, y - h * 0.86, h * 0.09, 0, 6.3); c.fill();
  if (typ === 'kvinna') { c.fillStyle = '#e8e2d2'; c.beginPath(); c.arc(x, y - h * 0.9, h * 0.1, 3.14, 6.28); c.fill(); c.fillStyle = '#e8e2d2'; c.fillRect(x + h * 0.2, y - h * 0.3, h * 0.18, h * 0.12); }
  if (typ === 'prast') { c.fillStyle = '#e8e2d2'; c.fillRect(x - h * 0.05, y - h * 0.76, h * 0.1, h * 0.05); c.fillStyle = '#c9a44e'; c.fillRect(x - h * 0.012, y - h * 0.62, h * 0.024, h * 0.12); c.fillRect(x - h * 0.04, y - h * 0.59, h * 0.08, h * 0.022); }
  if (typ === 'officer') { c.fillStyle = '#c9a44e'; c.fillRect(x - h * 0.17, y - h * 0.76, h * 0.08, h * 0.03); c.fillRect(x + h * 0.09, y - h * 0.76, h * 0.08, h * 0.03); c.fillStyle = '#1a1a22'; c.fillRect(x - h * 0.1, y - h * 0.98, h * 0.2, h * 0.07); }
  if (typ === 'gammal') { c.fillStyle = '#d8d4cc'; c.beginPath(); c.arc(x, y - h * 0.84, h * 0.09, 0.3, 2.84); c.fill(); }
  if (typ === 'vardare') { c.fillStyle = '#e8e2d2'; c.fillRect(x - h * 0.15, y - h * 0.6, h * 0.3, h * 0.34); }
  if (lyst) { c.strokeStyle = 'rgba(240,212,138,0.85)'; c.lineWidth = 2; c.beginPath(); c.ellipse(x, y - h * 0.45, h * 0.36, h * 0.62, 0, 0, 6.3); c.stroke(); }
}
var TYP = [['kvinna', 'kvinna', '#5a4a3a', '#7a3a3a'], ['vardare', 'prast', '#3a4a5a', '#1a1a1e'], ['officer', 'gammal', '#24407c', '#3a3a44']];
var SAGA = {
  id: 'brevet', titel: 'Brevet till Caxias', start: 'gomez', noder: NODER,
  intro: ['Ett brev ska smugglas genom det allierade lägret till marskalk Caxias bord. Det måste byta hand fyra gånger.', 'Capitana Gómez bär det första ledet. Sedan är det du som väljer vem som går att lita på.'],
  hjalp: ['Vid varje led finns två möjliga bärare. Du hinner iaktta dem tre gånger sammanlagt, så du hinner inte se allt hos båda.', 'Den första anblicken bedrar. Se efter en gång till.', 'Ett fel val märks inte genast.'],
  rad: function (S) { return S.led == null || S.val[S.led] != null ? '' : 'Led ' + (S.led + 2) + ' av 4 · du hinner se efter ' + S.blick + (S.blick === 1 ? ' gång till' : ' gånger till'); },
  init: function (S, M) { S.val = {}; S.led = null; S.kvar = 0; S.sigill = Mo.harSak(M.krig, 'sigill'); S.bild = 'post'; S.tittT = 0; M.ljud.slinga('natt', 300, 0.5, 'lowpass'); M.ljud.styrka('natt', 0.04, 1); },
  steg: function () {},
  rita: function (M, c, S) {
    var B = M.B, H = M.H, hz = H * 0.34, s = Math.max(0.75, Math.min(B / 520, H / 640)), i, led = S.led, L = led != null ? LED[led] : null, valt = led != null && S.val[led] != null;
    var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a3348'); g.addColorStop(0.34, '#b9856a'); g.addColorStop(0.36, '#4a4a34'); g.addColorStop(1, '#16160e'); c.fillStyle = g; c.fillRect(0, 0, B, H);
    U.glod(c, B * 0.8, hz, 200 * s, '255,190,120', 0.3);
    // lägret i bakgrunden: tält och eldar
    for (i = 0; i < 7; i++) { var tx = B * (0.04 + i * 0.15), ty = hz + 6 * s; c.fillStyle = 'rgba(226,216,190,' + (0.5 - (i % 3) * 0.1) + ')'; c.beginPath(); c.moveTo(tx - 20 * s, ty); c.lineTo(tx, ty - 22 * s); c.lineTo(tx + 20 * s, ty); c.closePath(); c.fill(); }
    if (L && !valt && S.bild !== 'vag') {
      if (L.bild === 'back') { c.fillStyle = '#3a5a66'; c.beginPath(); c.moveTo(0, hz + 70 * s); c.quadraticCurveTo(B * 0.5, hz + 40 * s, B, hz + 80 * s); c.lineTo(B, hz + 108 * s); c.quadraticCurveTo(B * 0.5, hz + 70 * s, 0, hz + 100 * s); c.closePath(); c.fill(); }
      if (L.bild === 'talt') { c.fillStyle = '#d8ceb0'; c.beginPath(); c.moveTo(B * 0.1, hz + 60 * s); c.lineTo(B * 0.5, hz - 50 * s); c.lineTo(B * 0.9, hz + 60 * s); c.closePath(); c.fill(); c.fillStyle = '#a03a30'; c.fillRect(B * 0.5 - 4 * s, hz - 16 * s, 8 * s, 26 * s); c.fillRect(B * 0.5 - 13 * s, hz - 7 * s, 26 * s, 8 * s); }
      if (L.bild === 'hus') { c.fillStyle = '#c9b98e'; c.fillRect(B * 0.14, hz - 44 * s, B * 0.72, 104 * s); c.fillStyle = '#7a3a2a'; c.beginPath(); c.moveTo(B * 0.1, hz - 44 * s); c.lineTo(B * 0.5, hz - 84 * s); c.lineTo(B * 0.9, hz - 44 * s); c.closePath(); c.fill(); c.fillStyle = '#3a2a1a'; c.fillRect(B * 0.5 - 14 * s, hz + 10 * s, 28 * s, 50 * s); c.fillStyle = 'rgba(255,214,140,0.8)'; c.fillRect(B * 0.26, hz - 14 * s, 22 * s, 26 * s); c.fillRect(B * 0.68, hz - 14 * s, 22 * s, 26 * s); }
      var T = TYP[led], gy = hz + 118 * s, hh = 104 * s;
      gestalt(c, B * 0.3, gy, hh, T[2], T[0], S.tittar === 'a'); gestalt(c, B * 0.7, gy, hh, T[3], T[1], S.tittar === 'b');
      c.font = Math.round(14 * s) + 'px Georgia, serif'; c.textAlign = 'center'; c.fillStyle = '#f0d48a'; c.shadowColor = '#000'; c.shadowBlur = 6; c.fillText(L.a.namn, B * 0.3, gy + 20 * s); c.fillText(L.b.namn, B * 0.7, gy + 20 * s); c.shadowBlur = 0;
      // hur mycket du har sett av var och en
      ['a', 'b'].forEach(function (k, j) { for (var q = 0; q < 3; q++) { c.fillStyle = q < S.sett[k] ? '#f0d48a' : 'rgba(240,212,138,0.22)'; c.beginPath(); c.arc(B * (j ? 0.7 : 0.3) + (q - 1) * 12 * s, gy + 34 * s, 3.4 * s, 0, 6.3); c.fill(); } });
    } else if (S.bild === 'post') { gestalt(c, B * 0.4, hz + 118 * s, 104 * s, '#e8e2d2', 'kvinna', false); gestalt(c, B * 0.64, hz + 118 * s, 108 * s, '#7a2c24', 'officer', false); U.glod(c, B * 0.52, hz + 100 * s, 90 * s, '255,170,80', 0.3); }
    else if (S.bild === 'bord') { c.fillStyle = '#3a2412'; c.fillRect(B * 0.2, hz + 40 * s, B * 0.6, 90 * s); U.glod(c, B * 0.4, hz + 50 * s, 150 * s, '255,206,130', 0.5); c.fillStyle = '#e9dfc4'; c.save(); c.translate(B * 0.5, hz + 84 * s); c.rotate(-0.08); c.fillRect(-36 * s, -24 * s, 72 * s, 48 * s); c.fillStyle = '#8a2a22'; c.beginPath(); c.arc(0, 0, 7 * s, 0, 6.3); c.fill(); c.restore(); }
    else { var vx = B * (0.2 + 0.6 * ((M.sg.tNod * 0.06) % 1)); gestalt(c, vx, hz + 110 * s, 60 * s, '#3a3a34', 'kvinna', false); }
    // kedjan: fem händer, de som brevet har gått genom lyser
    var ky = Math.max(64, hz - 96 * s), n = (S.led == null ? 0 : S.led + 1) + (valt ? 1 : 0); if (S.bild === 'bord') n = 5;
    for (i = 0; i < 5; i++) { var kx = B * (0.18 + i * 0.16); if (i < 4) { c.strokeStyle = i < n - 1 ? '#f0d48a' : 'rgba(240,212,138,0.25)'; c.lineWidth = 2; c.beginPath(); c.moveTo(kx + 9 * s, ky); c.lineTo(kx + B * 0.16 - 9 * s, ky); c.stroke(); } c.fillStyle = i < n ? '#f0d48a' : 'rgba(240,212,138,0.25)'; c.beginPath(); c.arc(kx, ky, 7 * s, 0, 6.3); c.fill(); }
  }
};
Mo.spel.brevet = function (opt) { return Mo.scen(Mo.Saga(SAGA), opt); };
Mo.spel.brevet._led = LED;
})();
