/* Fälttåget – uppdraget Den skumma typen i hamnen (ft_typen.js).

   Don Nadie vet vilka i palatsvakten som tvivlar. Han vill ha betalt i yerba, och han ljuger om det
   mesta. Varje fråga kostar en säck som annars hade gått till soldaterna. Rojas sköter snacket.

   Så skiljer man lögn från sanning: en lögnare ljuger sällan om en sak i taget. I samma andetag som
   han nämner ett namn säger han något om kriget, och kriget var spelaren själv med om. Stämmer det
   han säger om kriget stämmer namnet också. Tre av sex namn är riktiga. */
(function () {
'use strict';
var FT = window.FT, Mo = FT.Mo, U = Mo.U;
function sg(g) { return g === 'seger' || g === 'lysande'; }

// Det han kan säga om kriget. vet = hur det faktiskt gick för spelaren; a sägs om det är sant, b om det inte är det.
function fakta(k) {
  var r = k.res || {}, f = k.flag || {}, v = k.val || {}, u = k.upp || {}, L = [];
  function lagg(vet, a, b) { if (vet != null) L.push({ vet: !!vet, a: a, b: b }); }
  var fritt = !Object.keys(r).length;                                   // fritt spel: han prövas mot historien som den gick
  lagg(fritt ? false : r.riachuelo ? sg(r.riachuelo) : null, 'Jag stod på kajen i Humaitá när flottan kom hem från Riachuelo med brasilianska flaggor på släp.', 'Jag stod på kajen i Humaitá när det som fanns kvar av flottan kom hem från Riachuelo. Fyra ångare, tror jag det var.');
  lagg(fritt ? true : v.val_ns ? v.val_ns === 'norr' : null, 'Jag sålde mulor till armén när den gick norrut mot Mato Grosso, det första året.', 'Jag sålde mulor till armén när den gick söderut mot Paysandú, det första året.');
  lagg(fritt ? false : r.tuyuti ? sg(r.tuyuti) : null, 'Efter Tuyutí, när ni hade jagat dem tillbaka till floden, gick det att få vad som helst för en flaska.', 'Efter Tuyutí, när halva armén låg kvar i träsket, gick det inte att sälja en flaska till någon.');
  lagg(fritt ? true : r.curupayty ? r.curupayty !== 'nederlag' : null, 'Vid Curupayty stod jag bakom vallen och sålde vatten. De kom aldrig över den.', 'Vid Curupayty gick de över vallen före kvällen. Jag sprang som alla andra.');
  lagg(fritt ? false : r.koleran ? !!f.vattnet : null, 'Det var er läkare, kaptenskan, som kom på att koleran satt i vattnet. Det vet hela hamnen.', 'Koleran, ja. Ingen förstod någonsin vad det var. Dålig luft, sade läkarna.');
  if (f.vattnet) lagg(!!f.bud, 'Och sedan red en man med vit flagga över till brasilianarna och berättade om vattnet. Jag såg honom rida.', 'Och om vattnet höll ni tyst mot brasilianarna. Klokt. Låt dem dö, säger jag.');
  lagg(fritt ? false : r.humaita ? sg(r.humaita) : null, 'Kedjan vid Humaitá höll, den natten pansarskeppen kom. Jag hörde dem vända.', 'Pansarskeppen gick förbi Humaitá som om kedjan vore ett snöre. Jag räknade dem.');
  lagg(fritt ? false : r.kanoterna ? sg(r.kanoterna) : null, 'Kanotfolket tog ett helt pansarskepp åt er. Det ligger vid er strand än.', 'Kanotfolket rodde ut mot pansarskeppen, och ingen av dem kom tillbaka med något.');
  if (r.samtal_mitre) lagg(!!f.kupp, 'Mitre störtades ju efter ert möte i palmlunden. Det stod i en tidning från Buenos Aires.', 'Mitre sitter kvar i Buenos Aires, lika säker som förut. Det stod i en tidning.');
  if (u.krut && u.krut.utfall) lagg(u.krut.utfall !== 'misslyckat', 'Det var ert folk som sprängde krutet i Tuyutí. Smällen hördes ända hit.', 'Krutförrådet i Tuyutí? Det står kvar än i dag, vad jag vet.');
  if (u.pombero && u.pombero.utfall) lagg(u.pombero.utfall !== 'misslyckat', 'Patrullen som gick vilse i Chacoskogen kom hem igen, alla fyra. Det pratas om det.', 'Patrullen som gick vilse i Chacoskogen kom hem barfota och från vettet. Det pratas om det.');
  return L;
}
var POSTER = [
  { q: 'Vem står vid östra porten om nätterna?', sann: ['sergeant Núñez', 'Vid östra porten står sergeant Núñez. Hans bror sköts för att han sade att kriget var förlorat. Núñez säger ingenting, men han sover inte heller.'], falsk: ['sergeant Vera', 'Vid östra porten står sergeant Vera. Han hatar marskalken, det vet alla. Fråga vem som helst.'] },
  { q: 'Vem har nycklarna till stallet?', sann: ['korpral Franco', 'Stallet har korpral Franco. Han har tre söner i armén, och den yngste är elva. Han har slutat putsa knapparna.'], falsk: ['korpral Insfrán', 'Stallet, det är korpral Insfrán. En god vän till mig. Han öppnar för vem som helst som nämner mitt namn.'] },
  { q: 'Vem vaktar trappan till marskalkens rum?', sann: ['löjtnant Aquino', 'På trappan står löjtnant Aquino. Han skriver brev som han aldrig skickar. Jag har sett honom bränna dem.'], falsk: ['löjtnant Lezcano', 'På trappan står löjtnant Lezcano. Han har sagt till mig, rent ut, att han väntar på någon som ni.'] },
  { q: 'Vem räknar ammunitionen i källaren?', sann: ['fänrik Duarte', 'I källaren sitter fänrik Duarte och räknar. Han räknar rätt, och det är det som plågar honom. Han vet hur lite som finns.'], falsk: ['fänrik Ortigoza', 'I källaren sitter fänrik Ortigoza. Han säljer gärna en låda eller två. Säg bara att jag skickade er.'] },
  { q: 'Vem bär posten till telegrafen?', sann: ['ordonnansen Giménez', 'Posten bär en ordonnans som heter Giménez. Han läser inte breven. Men han har börjat gå långsamt.'], falsk: ['ordonnansen Rolón', 'Posten bär Rolón. Han öppnar varje brev och berättar allt för mig. Han berättar gärna för er också.'] },
  { q: 'Vem går nattronden i trädgården?', sann: ['sergeant Benegas', 'Trädgården går sergeant Benegas. Han var skollärare förut. Han hälsar inte längre på porträttet i hallen.'], falsk: ['sergeant Cabañas', 'Trädgården går sergeant Cabañas. Han har lovat mig att se åt ett annat håll, vilken natt ni vill.'] }
];

function fraga(S, i) {
  var p = S.poster[i], sann = p.arlig, f = p.fakta, krig = sann ? (f.vet ? f.a : f.b) : (f.vet ? f.b : f.a), namn = sann ? p.sann[1] : p.falsk[1];
  return p.krigForst ? ['– ' + krig + ' ' + namn] : ['– ' + namn + ' ' + krig];
}
var NODER = {
  kaj: {
    text: function (S) { return ['Hamnen i Asunción, efter midnatt. Han sitter på en låda under den enda lyktan som brinner, med hatten neddragen, och han reser sig inte.',
      '– Jag vet saker, säger han. Jag vet vilka i palatsvakten som har slutat tro. Jag ljuger om det mesta, men inte om det här. Mitt pris är yerba. En säck för varje svar.',
      S.gratis ? 'Rojas ställer ner tre säckar från Cuyo framför honom. Bakom dem står soldaternas sex. – De här först, säger han.' : 'Rojas har sex säckar med sig. Det är vad kompaniet skulle ha druckit den här veckan.',
      'Rojas lutar sig mot dig och säger lågt: en lögnare ljuger sällan om en sak i taget. Hör efter vad han säger om kriget. Det var vi med om.']; },
    val: [{ t: 'Börja fråga', till: 'meny' }]
  },
  meny: {
    text: function (S) { var n = S.fragade.length; return [n === 0 ? 'Don Nadie väntar, med handen på den närmaste säcken.' : 'Don Nadie drar säcken till sig och väntar på nästa fråga. Du har hört ' + n + (n === 1 ? ' namn.' : ' namn.')]; },
    val: function (S) {
      var v = S.poster.map(function (p, i) { return { t: p.q, liten: S.gratis > 0 ? 'Kostar en av säckarna från Cuyo.' : 'Kostar en säck av soldaternas yerba.', om: function () { return S.fragade.indexOf(i) < 0 && S.yerba + S.gratis > 0; }, gor: function (S, M) { S.nu = i; S.fragade.push(i); if (S.gratis > 0) S.gratis--; else S.yerba--; S.pratar = 1; M.ljud.brus(0.25, 500, 0.7, 0.12, 0, 'lowpass'); }, till: 'svar' }; });
      v.push({ t: 'Jag har hört nog', liten: 'Välj vilka namn du tar med dig.', om: function () { return S.fragade.length > 0; }, gron: true, till: 'valj' });
      return v;
    }
  },
  svar: {
    text: function (S) { return fraga(S, S.nu).concat(S.pressad === S.nu ? [S.pressSvar] : []); },
    val: function (S) { return [
      { t: 'Låt Rojas pröva honom', liten: 'Rojas säger fel om kriget med flit och ser om typen rättar honom. Går en enda gång.', om: function () { return S.pressad == null; },
        gor: function (S) { var p = S.poster[S.nu], f = p.fakta, fel = f.vet ? f.b : f.a; S.pressad = S.nu;
          S.pressSvar = p.arlig ? 'Rojas nickar långsamt och upprepar det typen sade om kriget, fast tvärtom. Don Nadie fnyser. – Nej, nej, teniente. Så var det inte, och det vet ni. Han ser nästan sårad ut.' : 'Rojas nickar långsamt och upprepar det typen sade om kriget, fast tvärtom. – Precis, säger Don Nadie snabbt. Precis så var det. Han märker inte ens att han har bytt historia.'; } },
      { t: 'Nästa fråga', till: 'meny' }]; }
  },
  valj: {
    text: function (S) { return ['Vilka namn tar du med dig till rörelsen? Tre riktiga namn öppnar palatset. Ett enda falskt, och någon står och väntar på er vid porten.', S.valda.length ? 'Du har valt ' + S.valda.length + ' av högst tre.' : 'Tryck på namnen du litar på.']; },
    val: function (S) {
      var v = S.fragade.map(function (i) { var p = S.poster[i], namn = (p.arlig ? p.sann : p.falsk)[0], vald = S.valda.indexOf(i) >= 0; return { t: (vald ? '✓ ' : '') + namn.charAt(0).toUpperCase() + namn.slice(1), liten: p.q, gron: vald, gor: function (S) { var k = S.valda.indexOf(i); if (k >= 0) S.valda.splice(k, 1); else if (S.valda.length < 3) S.valda.push(i); } }; });
      v.push({ t: 'Fråga mer', om: function () { return S.fragade.length < 6 && S.yerba + S.gratis > 0; }, till: 'meny' });
      v.push({ t: S.valda.length ? 'Gå härifrån med ' + (S.valda.length === 1 ? 'ett namn' : S.valda.length + ' namn') : 'Gå härifrån utan något namn', till: 'slut' });
      return v;
    }
  },
  slut: {
    slut: function (S) {
      var ratt = S.valda.filter(function (i) { return S.poster[i].arlig; }).length, fel = S.valda.length - ratt, grad, rader, kvar = S.yerba;
      var yr = kvar === 6 ? 'Soldaterna får sin yerba, varenda säck.' : kvar === 0 ? 'Kompaniet dricker varmt vatten den här veckan. Ingen klagar högt.' : 'Soldaterna får ' + kvar + (kvar === 1 ? ' säck' : ' säckar') + ' av sex.';
      if (fel) { grad = ratt >= 2 ? 'taktisk' : 'nederlag'; rader = [ratt >= 2 ? 'Två av namnen stämmer. Det tredje tillhör en man som rapporterar till högkvarteret samma natt, och Rojas får springa längs kajen med en kula genom rockärmen.' : 'Namnen var påhitt, eller värre: angivare. Vid porten står någon och väntar, och rörelsen får ligga lågt i veckor.', yr]; }
      else if (ratt === 3) { grad = kvar >= 2 ? 'lysande' : 'seger'; rader = ['Hälften av det han sade var påhitt. Den andra hälften är tre namn i palatsvakten, och alla tre stämmer.', yr]; }
      else if (ratt === 2) { grad = 'taktisk'; rader = ['Två namn, och båda stämmer. Det är en dörr på glänt, inte mer, och ni får leta upp den tredje mannen själva. Det tar tid som ingen har.', yr]; }
      else { grad = 'nederlag'; rader = ['Du går därifrån med för lite. Don Nadie lyfter på hatten och bär hem sin yerba.', yr]; }
      return { grad: grad, rubrik: 'Typen i hamnen', rader: rader, data: { skadad: 'rojas', yerba: kvar, xp: S.pressad != null && ratt === 3 && !fel ? 1 : 0 } };
    }
  }
};

var SAGA = {
  id: 'typen', titel: 'Den skumma typen i hamnen', start: 'kaj', noder: NODER,
  intro: ['December 1868. I hamnen i Asunción finns en man som kallar sig Don Nadie, herr Ingen. Han säger att han vet vilka i palatsvakten som tvivlar.', 'Teniente Rojas sköter snacket. Du avgör vad som är sant.'],
  hjalp: ['Varje fråga kostar en säck yerba som annars hade gått till soldaterna.', 'Han ljuger om hälften. Lyssna på vad han säger om kriget: det var du själv med om.', 'Tre riktiga namn är målet. Ett falskt namn är värre än inget.'],
  rad: function (S) { return 'Soldaternas yerba: ' + S.yerba + ' av 6 säckar' + (S.gratis ? ' · från Cuyo: ' + S.gratis : ''); },
  init: function (S, M) {
    var r = M.rnd, F = fakta(M.krig || {}), i, j, t;
    for (i = F.length - 1; i > 0; i--) { j = Math.floor(r() * (i + 1)); t = F[i]; F[i] = F[j]; F[j] = t; }
    var arlig = [true, true, true, false, false, false]; for (i = 5; i > 0; i--) { j = Math.floor(r() * (i + 1)); t = arlig[i]; arlig[i] = arlig[j]; arlig[j] = t; }
    S.poster = POSTER.map(function (p, k) { return { q: p.q, sann: p.sann, falsk: p.falsk, arlig: arlig[k], fakta: F[k % F.length], krigForst: r() < 0.5 }; });
    S.yerba = 6; S.gratis = Mo.harSak(M.krig, 'yerba') ? 3 : 0; S.fragade = []; S.valda = []; S.pressad = null; S.pratar = 0;
    M.ljud.slinga('hamn', 260, 0.5, 'lowpass'); M.ljud.styrka('hamn', 0.05, 1);
  },
  steg: function (M, dt, S) { if (S.pratar > 0) S.pratar = Math.max(0, S.pratar - dt * 0.5); if (Math.floor(M.t / 5.5) !== Math.floor((M.t - dt) / 5.5)) M.ljud.brus(0.6, 380, 0.6, 0.05, 0, 'lowpass'); },
  rita: function (M, c, S) {
    var B = M.B, H = M.H, ky = H * 0.36, s = Math.max(0.75, Math.min(B / 560, H / 640)), i, lx = B * 0.5, ly = ky - 120 * s;
    // natthimmel, dimma och vatten
    var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#070a12'); g.addColorStop(0.36, '#141b26'); g.addColorStop(1, '#05070b'); c.fillStyle = g; c.fillRect(0, 0, B, H);
    c.fillStyle = '#0a0d14'; for (i = 0; i < 3; i++) { var mx = B * (0.08 + i * 0.3) + Math.sin(M.t * 0.4 + i) * 3; c.fillRect(mx, ky - 190 * s, 3 * s, 150 * s); c.fillRect(mx - 22 * s, ky - 150 * s, 46 * s, 2 * s); c.beginPath(); c.moveTo(mx - 50 * s, ky - 34 * s); c.lineTo(mx + 60 * s, ky - 34 * s); c.lineTo(mx + 44 * s, ky - 14 * s); c.lineTo(mx - 38 * s, ky - 14 * s); c.closePath(); c.fill(); }
    c.fillStyle = '#0c1118'; c.fillRect(0, ky - 16 * s, B, H);
    // kajen
    c.fillStyle = '#231b12'; c.fillRect(0, ky, B, H - ky); c.strokeStyle = 'rgba(0,0,0,0.5)'; c.lineWidth = 2; for (i = 0; i < 12; i++) { c.beginPath(); c.moveTo(0, ky + 10 * s + i * 22 * s); c.lineTo(B, ky + 10 * s + i * 22 * s); c.stroke(); }
    // lyktan
    c.fillStyle = '#17120c'; c.fillRect(lx - 3 * s, ly, 6 * s, ky - ly); c.fillRect(lx - 3 * s, ly, 30 * s, 4 * s);
    var fl = M.lugn ? 1 : 0.92 + 0.08 * Math.sin(M.t * 9) * Math.sin(M.t * 4.1);
    U.glod(c, lx + 26 * s, ly + 16 * s, 230 * s * fl, '255,196,110', 0.34); c.fillStyle = '#ffe2a0'; c.beginPath(); c.arc(lx + 26 * s, ly + 16 * s, 6 * s, 0, 6.3); c.fill();
    var lm = c.createRadialGradient(lx + 26 * s, ky + 6 * s, 0, lx + 26 * s, ky + 6 * s, 200 * s); lm.addColorStop(0, 'rgba(150,110,56,0.5)'); lm.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = lm; c.fillRect(0, ky, B, 80 * s);
    // säckarna mellan dem: de som finns kvar
    for (i = 0; i < S.yerba + S.gratis; i++) { var sx = lx - 8 * s + (i % 3) * 24 * s, sy = ky + 2 * s - Math.floor(i / 3) * 15 * s; c.fillStyle = i >= S.yerba ? '#8a7a4c' : '#7a6238'; U.rund(c, sx - 11 * s, sy - 15 * s, 22 * s, 15 * s, 5 * s); c.fill(); c.strokeStyle = 'rgba(0,0,0,0.35)'; c.lineWidth = 1; c.stroke(); }
    // Don Nadie på sin låda, med hatten neddragen
    var dx = lx + 112 * s, dy = ky;
    c.fillStyle = '#2a2014'; c.fillRect(dx - 28 * s, dy - 26 * s, 56 * s, 26 * s);
    c.fillStyle = '#3a2a22'; c.beginPath(); c.moveTo(dx - 30 * s, dy - 26 * s); c.quadraticCurveTo(dx - 34 * s, dy - 78 * s, dx, dy - 86 * s); c.quadraticCurveTo(dx + 34 * s, dy - 78 * s, dx + 30 * s, dy - 26 * s); c.closePath(); c.fill();        // ponchon
    c.strokeStyle = '#6a3a2a'; c.lineWidth = 3 * s; c.beginPath(); c.moveTo(dx - 26 * s, dy - 44 * s); c.lineTo(dx + 26 * s, dy - 44 * s); c.stroke();
    c.fillStyle = '#1a140e'; c.beginPath(); c.arc(dx, dy - 94 * s, 11 * s, 0, 6.3); c.fill();
    c.fillStyle = '#15100a'; c.beginPath(); c.ellipse(dx - 2 * s, dy - 101 * s, 27 * s, 6 * s, -0.08, 0, 6.3); c.fill(); c.beginPath(); c.ellipse(dx, dy - 107 * s, 13 * s, 9 * s, 0, 3.14, 6.28); c.fill();
    var gl = 0.5 + 0.5 * Math.sin(M.t * 1.3) + S.pratar * 0.4; U.glod(c, dx - 12 * s, dy - 90 * s, 12 * s, '255,120,40', 0.5 * U.klam(gl, 0.2, 1)); c.fillStyle = '#ffb060'; c.beginPath(); c.arc(dx - 12 * s, dy - 90 * s, 1.6 * s, 0, 6.3); c.fill();
    // Rojas, stående, och du bredvid
    var rx = lx - 92 * s; c.fillStyle = '#2c2a36'; c.beginPath(); c.moveTo(rx - 15 * s, ky - 96 * s); c.lineTo(rx + 15 * s, ky - 96 * s); c.lineTo(rx + 18 * s, ky - 40 * s); c.lineTo(rx + 12 * s, ky); c.lineTo(rx + 2 * s, ky); c.lineTo(rx, ky - 44 * s); c.lineTo(rx - 2 * s, ky); c.lineTo(rx - 12 * s, ky); c.lineTo(rx - 18 * s, ky - 40 * s); c.closePath(); c.fill();
    c.fillStyle = '#8a644a'; c.beginPath(); c.arc(rx, ky - 108 * s, 10 * s, 0, 6.3); c.fill(); c.fillStyle = '#7a2c24'; c.fillRect(rx - 12 * s, ky - 121 * s, 24 * s, 8 * s); c.fillStyle = '#15131a'; c.fillRect(rx - 12 * s, ky - 114 * s, 30 * s, 3 * s);
    var ux = rx - 46 * s; c.fillStyle = '#22262e'; c.beginPath(); c.moveTo(ux - 14 * s, ky - 90 * s); c.lineTo(ux + 14 * s, ky - 90 * s); c.lineTo(ux + 16 * s, ky); c.lineTo(ux - 16 * s, ky); c.closePath(); c.fill(); c.fillStyle = '#16181e'; c.beginPath(); c.arc(ux, ky - 100 * s, 10 * s, 0, 6.3); c.fill();
    // dimman
    for (i = 0; i < 3; i++) { var d = c.createLinearGradient(0, ky - 60 * s + i * 20 * s, 0, ky + 10 * s + i * 20 * s); d.addColorStop(0, 'rgba(160,176,190,0)'); d.addColorStop(0.5, 'rgba(160,176,190,' + (0.07 + 0.02 * Math.sin(M.t * 0.3 + i)) + ')'); d.addColorStop(1, 'rgba(160,176,190,0)'); c.fillStyle = d; c.fillRect(0, ky - 60 * s, B, 120 * s); }
  }
};
Mo.spel.typen = function (opt) { return Mo.scen(Mo.Saga(SAGA), opt); };
Mo.spel.typen._fakta = fakta;
})();
