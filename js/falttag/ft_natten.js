/* Fälttåget – uppdraget Natten i Chacoskogen (ft_natten.js).

   En patrull har inte kommit tillbaka, och något i mörkret visslar. Rojas går in ensam med en lykta.
   En kort berättelse med val och krypande skräck: visslingar, mörker och vilsenhet. Han som bor i
   skogen har regler: svara aldrig på visslingen, säg aldrig hans namn efter mörkrets inbrott, och
   den som tar något ur skogen lämnar något kvar. Tobak, honung och caña gör honom vänligare.
   Gåvan gör inte natten ofarlig, men den som håller reglerna får sina män tillbaka. Ingen splatter. */
(function () {
'use strict';
var FT = window.FT, Mo = FT.Mo, U = Mo.U;

function brott(S, vad) { if (S.brott.indexOf(vad) < 0) S.brott.push(vad); }
function gavor(S) { return ['tobak', 'cana', 'honung'].filter(function (g) { return S[g]; }); }
var GNAMN = { tobak: 'tobaken', cana: 'kalebassen med caña', honung: 'honungen' };
function rakna(l) { return l.length === 1 ? l[0] : l.slice(0, -1).join(', ') + ' och ' + l[l.length - 1]; }
function vissla(M, S, sida) { S.vis = { sida: sida, t: 0 }; M.ljud.ton(760, 560, 1.5, 'sine', 0.07, 0, 0.25); M.ljud.ton(764, 566, 1.5, 'sine', 0.03, 0.02, 0.25); }
function steg_(M, n) { for (var i = 0; i < n; i++) M.ljud.brus(0.09, 160, 0.8, 0.16, i * 0.42, 'lowpass'); }
function ga(S, hur) { S.gang += hur == null ? 1 : hur; }

var NODER = {
  bryn: {
    vid: function (S) { S.plats = 'bryn'; },
    text: function (S) { return ['Skogen börjar där lägrets sista eld slutar lysa. Korpral Ayala stannar vid brynet. Han tänker inte gå ett steg till, och han skäms inte för det.',
      '– Patrullen var fyra man, säger han. Sergeant Benítez och tre pojkar från Caazapá. De skulle hämta ved.',
      'En gammal soldat räcker dig lyktan. – Tre saker, teniente. Svara aldrig när det visslar. Säg aldrig hans namn efter mörkrets inbrott. Och den som tar något ur skogen lämnar något kvar.',
      S.tobak ? 'Tobakspungen från Entre Ríos ligger redan i rockfickan. Du har en hand fri till en sak till.' : 'Du har lyktan i ena handen. Den andra är fri till en enda sak.']; },
    val: function (S) { return [
      S.tobak ? { t: 'En kalebass caña', liten: 'De gamla säger att han tycker om det.', gor: function (S) { S.cana = true; }, till: 'in' } : { t: 'Tobak och en kalebass caña', liten: 'De gamla säger att han tycker om det.', gor: function (S) { S.tobak = true; S.cana = true; }, till: 'in' },
      { t: 'En flaska lampolja', liten: 'Lyktan räcker längre.', gor: function (S) { S.olja = 1.5; }, till: 'in' },
      { t: 'Geväret', liten: 'Mot det som finns i skogen.', gor: function (S) { S.gevar = true; }, till: 'in' }]; }
  },
  'in': {
    vid: function (S, M) { S.plats = 'skog'; ga(S, 2); steg_(M, 4); S.syrsor = 1; S.visVid = 2; S.visSida = -1; },
    text: ['Du går in. Efter tjugo steg syns inte elden längre. Efter fyrtio hörs den inte.', 'Lyktan räcker tre steg åt varje håll. Utanför finns stammar, och mellan stammarna något som är svartare än natten.',
      'Då kommer den. En vissling, lång och låg, från vänster. Den låter inte som en fågel, och inte som en människa som vill låta som en fågel.'],
    val: [{ t: 'Gå mot visslingen', till: 'mot1' }, { t: 'Gå åt andra hållet', till: 'bort1' }, { t: 'Stå still och lyssna', till: 'lyssna' }]
  },
  lyssna: {
    vid: function (S) { S.ledtrad = true; S.tyst = 0.6; },
    text: function (S) { return [S.vilse ? 'Du tvingar dig att stå still tills ditt eget hjärta har lugnat sig. Lyktan sjunger svagt. Runt omkring filar syrsorna, tusentals, överallt.' : 'Du står still. Lyktan sjunger svagt. Runt omkring dig filar syrsorna, tusentals, överallt.',
      'Överallt utom rakt fram, lite åt höger. Där är det tyst, som runt en sten i en bäck.']; },
    val: [{ t: 'Gå mot tystnaden', till: 'mossan' }, { t: 'Gå mot visslingen', till: 'mot1', om: function (S) { return S.vilse < 2; } }]
  },
  mot1: {
    vid: function (S, M) { S.vilse++; S.olja -= 0.18; ga(S, 3); steg_(M, 5); S.visVid = 0; S.visSida = -1; },
    text: ['Du går mot ljudet. Det flyttar sig lika fort som du, alltid lika långt bort, alltid lite till vänster.', 'Efter en stund känner du igen ett träd med en kluven gren. Du har gått förbi det förut. Två gånger.'],
    val: [{ t: 'Stanna och lyssna', till: 'lyssna' }, { t: 'Fortsätt efter visslingen', till: 'mot2' }]
  },
  mot2: {
    vid: function (S, M) { S.vilse++; S.olja -= 0.22; S.plats = 'trask'; ga(S, 3); steg_(M, 5); S.visVid = 0; S.visSida = 1; },
    text: ['Marken blir mjuk. Lyktan speglar sig i svart vatten mellan rötterna, och visslingen kommer nu från andra sidan träsket, glad, nästan som en visa.', 'Det är då du förstår att den aldrig har tänkt låta sig hittas. Den leder.'],
    val: [{ t: 'Vänd om, och lyssna efter något annat än visslingen', till: 'lyssna' }]
  },
  bort1: {
    vid: function (S, M) { ga(S, 2); steg_(M, 4); M.ljud.brus(0.09, 160, 0.8, 0.2, 2.3, 'lowpass'); S.syrsor = 1; },
    text: ['Du vänder ryggen åt ljudet och går. Tre steg, fyra. Visslingen tystnar.', 'När du stannar tar något ett steg till bakom dig.', 'Du vänder dig om med lyktan. Stammar. En ormbunke som rör sig, fast det inte blåser.'],
    val: [{ t: 'Stå still och lyssna', till: 'lyssna' }, { t: 'Ropa: vem där?', till: 'ropa' }, { t: 'Gå vidare, fortare', till: 'mot1' }]
  },
  ropa: {
    vid: function (S, M) { S.syrsor = 0; M.ljud.ton(190, 150, 0.5, 'triangle', 0.05, 2.6); },
    text: ['– Vem där? Din röst låter liten. Skogen svarar inte.', 'Sedan, mycket nära, säger någon samma sak. Vem där. Det är din egen röst, tonfallet också. Men den kommer nerifrån, i knähöjd.'],
    val: [{ t: 'Stå alldeles still och lyssna', till: 'lyssna' }]
  },
  mossan: {
    vid: function (S, M) { S.plats = 'mossan'; S.tyst = 1; S.syrsor = 0.15; ga(S, 2); steg_(M, 4); S.visVid = 2; S.visSida = 0; },
    text: ['I tystnaden hittar du det första. En soldatmössa hänger på en gren i ögonhöjd. Den är inte tappad. Någon har hängt den där.', 'Under den, på marken, ligger en tändsticksask och en halvrökt cigarr, prydligt bredvid varandra.',
      'Visslingen kommer tillbaka, bakom dig nu, och närmare. Den slutar på en ton som låter som en fråga.'],
    val: [{ t: 'Vissla tillbaka', till: 'visslat' }, { t: 'Gå vidare utan att röra något', till: 'rosten' }, { t: 'Ta mössan med dig till pojken som äger den', gor: function (S) { S.mossa = true; }, till: 'rosten' }]
  },
  visslat: {
    vid: function (S, M) { brott(S, 'vissla'); S.syrsor = 0; S.hand = true; M.ljud.ton(700, 540, 1.1, 'sine', 0.06, 0, 0.2); [0, 0.13, 0.26, 0.39].forEach(function (d, i) { M.ljud.ton(520 - i * 50, 470 - i * 50, 0.11, 'triangle', 0.05, 4.2 + d); }); },
    text: ['Du spetsar läpparna och svarar, samma ton. Det går av sig självt, som att nicka åt någon som hälsar.', 'Det blir tyst. Syrsorna, lövverket, din egen lykta. Allt.',
      'Sedan skrattar någon till, lågt och förtjust, alldeles bakom din vänstra axel. När du snurrar runt står där ingen. Men lyktglaset har fått ett litet handavtryck i soten, inte större än ett barns.'],
    val: [{ t: 'Gå vidare', till: 'rosten' }]
  },
  rosten: {
    vid: function (S, M) { S.plats = 'gevar'; ga(S, 2); steg_(M, 4); S.syrsor = 0.15; },
    text: function (S) { return [(S.mossa ? 'Du stoppar mössan innanför rocken. ' : '') + 'Längre in hänger ett gevär i sin rem på en kvist. Sedan ett till. De är putsade.',
      '– Teniente. Rösten kommer från vänster, där marken sluttar mot träsket. Det är sergeant Benítez, du känner igen det hesa stället i rösten. – Teniente, hitåt. Vi är här allihop.']; },
    val: [{ t: 'Gå mot rösten', till: 'trask' }, { t: 'Fråga: vad heter din mor, sergeant?', till: 'mor' }, { t: 'Säg ingenting. Gå dit där syrsorna tiger', om: function (S) { return S.ledtrad; }, till: 'bitradet' }]
  },
  mor: {
    text: ['– Vad heter din mor, sergeant?', 'Det dröjer. – Teniente, hitåt, säger rösten igen, precis likadant. Samma hesa ställe i samma ord, som en papegoja som bara har lärt sig en mening.', 'Du går inte dit.'],
    val: [{ t: 'Gå dit där syrsorna tiger', gor: function (S) { S.ledtrad = true; S.klok = true; }, till: 'bitradet' }]
  },
  trask: {
    vid: function (S, M) { S.vilse++; S.olja -= 0.3; S.plats = 'trask'; ga(S, 3); M.ljud.plask(0.7); M.ljud.plask(0.5); },
    text: ['Du går mot rösten. Efter tio steg står du i vatten till knäna, och lyktan visar bara sitt eget sken i ytan. – Hitåt, säger sergeanten, från ett ställe där ingen kan stå.', 'Det tar lång tid att ta sig upp igen. Oljan räcker inte hur länge som helst.'],
    val: [{ t: 'Gå tillbaka, dit där syrsorna tiger', gor: function (S) { S.ledtrad = true; }, till: 'bitradet' }]
  },
  bitradet: {
    vid: function (S, M) { S.plats = 'bi'; ga(S, 2); steg_(M, 4); S.syrsor = 0.1; M.ljud.slinga('bin', 210, 6); M.ljud.styrka('bin', 0.03, 1.5); },
    text: ['Fyra par kängor står på rad vid en stor stam, med tårna åt samma håll. Snörena är knutna.', 'Det luktar sött. Högt upp i stammen surrar ett bisamhälle i sömnen, och ur en spricka i barken har honung runnit och stelnat som bärnsten.'],
    val: [{ t: 'Ta en bit honung, och lämna något i stället', liten: 'En mässingsknapp ur uniformen.', gor: function (S) { S.honung = true; S.bytt = true; }, till: 'glantan' },
      { t: 'Ta en bit honung', gor: function (S) { S.honung = true; brott(S, 'tog'); }, till: 'glantan' }, { t: 'Låt den vara', till: 'glantan' }]
  },
  glantan: {
    vid: function (S, M) { S.plats = 'glanta'; ga(S, 2); steg_(M, 4); S.syrsor = 0; S.glod = 1; M.ljud.styrka('bin', 0, 1); },
    text: function (S) { return [(S.bytt ? 'Du bryter loss en bit med kniven och lägger en knapp i sprickan. Det känns fånigt. Det känns också som om någon ser på, och nickar. ' : S.honung ? 'Du bryter loss en bit med kniven. Bina vaknar inte. Något annat gör det. ' : '') + 'Sedan öppnar sig skogen i en glänta, inte större än ett rum. Mitt i den står en stubbe, och på stubben ligger torra tobaksblad och en tom kalebass. Någon har lämnat saker här förut.',
      'På andra sidan stubben, precis där lyktskenet tar slut, glöder en cigarr. Under glöden anar du en hattkant av halm, i midjehöjd.', 'Visslingen har tystnat. Det har allt annat också.']; },
    val: [{ t: 'Lägg gåvorna på stubben, och tacka', liten: function (S) { return 'Du har ' + rakna(gavor(S).map(function (g) { return GNAMN[g]; })) + '.'; }, om: function (S) { return gavor(S).length > 0; }, till: 'gava' },
      { t: 'Säg: jag har ingenting med mig. Men jag ber om mina män', om: function (S) { return gavor(S).length === 0; }, till: 'tomhant' },
      { t: 'Håna honom: kom fram, din lille tjuv', gor: function (S) { brott(S, 'hana'); }, till: 'morker' },
      { t: 'Säg hans namn, och befall honom att lämna tillbaka patrullen', gor: function (S) { brott(S, 'namn'); }, till: 'morker' },
      { t: 'Lyft geväret', om: function (S) { return S.gevar; }, gor: function (S) { brott(S, 'gevar'); }, till: 'morker' }]
  },
  gava: {
    vid: function (S) { S.gett = true; S.handT = 0.001; },
    text: function (S) { var g = gavor(S).map(function (x) { return GNAMN[x]; }); return ['Du lägger ' + rakna(g) + ' på stubben, backar tre steg och säger tack. Du säger inte till vem.',
      'Glöden rör sig. En liten hand, mörk och hårig som en apas, kommer in i ljuset och tar ' + g[0] + (g.length > 1 ? ' först. Sedan ' + rakna(g.slice(1)) + '.' : '.') + (S.honung ? ' Honungen luktar den länge på.' : ''),
      S.brott.length ? 'Sedan pekar handen på dig, en gång, långsamt. Den har inte glömt.' : 'Sedan knackar den två gånger på stubben, lätt, som man gör när man är nöjd med en affär.']; },
    val: [{ t: 'Vänta på gryningen', till: 'gryning' }]
  },
  tomhant: {
    vid: function (S) { S.tomt = true; S.handT = 0.001; },
    text: ['– Jag har ingenting med mig. Men jag ber om mina män.', 'Det är tyst länge. Sedan knackar något tre gånger på stubben, otåligt, som en krögare som vill ha betalt.', 'Du tömmer fickorna. En kam. En bit snöre. Den sista knappen i rocken. Handen som tar knappen är inte större än ett barns.'],
    val: [{ t: 'Vänta på gryningen', till: 'gryning' }]
  },
  morker: {
    vid: function (S, M) { S.glod = 0; S.slackt = 0.001; M.ljud.ton(300, 60, 0.9, 'sawtooth', 0.05, 1.2); },
    text: function (S) { return [S.brott.indexOf('gevar') >= 0 ? 'Du lyfter geväret mot glöden. Hanen klickar. Det gör ingenting annat.' : S.brott.indexOf('namn') >= 0 ? 'Du säger hans namn, högt, och befaller. Det sista ordet kommer aldrig ut.' : '– Kom fram, din lille tjuv. Det låter modigare i huvudet än i skogen.',
      'Glöden slocknar. Sedan slocknar lyktan, fast det finns olja kvar.', 'Något litet och mycket starkt tar tag i din rem bakifrån. Resten av natten minns du inte i rätt ordning.']; },
    val: function (S) { return S.slass ? [] : [{ t: 'Slå dig fri', liten: 'Närstrid. Grovt, tecknat och inget för barn', gor: slass }, { t: 'Låt mörkret ta natten', till: 'gryning' }]; }
  },
  gryning: {
    vid: function (S) { S.plats = 'gryning'; S.syrsor = 0; },
    slut: function (S, M) {
      var g = gavor(S).length, stort = S.brott.some(function (b) { return b === 'hana' || b === 'namn' || b === 'gevar'; }), litet = S.brott.length && !stort, grad, rader;
      if (S.slogs) return { grad: 'taktisk', rubrik: 'Gryning', rader: ['Du kommer ut ur skogen i gryningen med fyra sovande man på en bår av grenar, en tom sakeflaska som inte är din och ett blåmärke i formen av en mycket liten hand.', 'Ingen frågar. Men du har brutit mot reglerna och betalat med knogarna, och han som bor där inne glömmer inte ett ansikte.'], data: { xp: 1, skadad: 'rojas' } };
      if (stort || (!S.gett && !S.tomt)) { grad = 'nederlag'; rader = ['Du hittas i skogsbrynet i gryningen med rocken bakfram och alla knappar borta. Du säger att du har ramlat.', 'Patrullen kommer tillbaka av sig själv två dagar senare, en mil därifrån, barfota och utan att kunna säga var de har varit. I lägret viskas det mer än förut.']; }
      else if (S.gett && g >= 2 && !litet) { grad = g === 3 && !S.vilse ? 'lysande' : 'seger'; rader = ['När det ljusnar sitter fyra man mot var sin stam i gläntans kant och sover som barn. Kängorna står bredvid dem. De minns ingenting, utom att någon har bjudit dem på honung.', 'Du berättar aldrig vad som hände. Men efter den natten ligger det alltid lite tobak på en stubbe utanför lägret, och ingen patrull går vilse igen.']; }
      else { grad = 'taktisk'; rader = ['När det ljusnar sitter fyra man i gläntans kant och sover. Kängorna står bredvid dem, och den yngste saknar sin mössa.', litet ? 'Du får dem med dig hem. Men något följde efter er till brynet, och i tre nätter visslar det utanför ditt tält. Du sover inte mycket.' : 'Du får dem med dig hem. Det du lämnade räckte, men inte mer än precis, och det tar dagar innan händerna slutar skaka.']; }
      return { grad: grad, rubrik: grad === 'nederlag' ? 'Skogen behöll natten' : 'Gryning', rader: rader, data: { xp: S.bytt ? 1 : 0, skadad: 'rojas' } };
    }
  }
};

// Den som bryter mot reglerna får slåss: närstriden i arkadform (två soldater, två odöda, El Pombero).
// Vinner Rojas blir natten lyckad men dyr. Avstår han, eller finns närstriden inte, tar mörkret natten.
function slass(S, M) {
  if (!window.AV) { S.slass = false; M.sg.ga('gryning'); return; }
  S.slass = true; if (FT.Tal) FT.Tal.tyst(); M.paus = true;
  AV.starta({ strid: true, hjalte: 'rojas', stridText: 'Något litet och mycket starkt har tagit din rem. Mellan dig och honom står först två soldater som också har gått vilse, och två som har varit döda sedan spanjorernas tid.',
    stridSlut: ['El Pombero tar saken, luktar på den och släpper din rem.', 'Fyra man ligger och sover i gläntans kant. Du får bära dem själv.'],
    klar: function (res) { M.paus = false; S.slogs = !!(res && res.lyckat); M.sg.ga('gryning'); } });
}

// ═════════ Bilden: en lykta i en skog som är svartare än natten ═════════
function stam(c, x, y0, b, H, ljus) {
  var g = c.createLinearGradient(x - b / 2, 0, x + b / 2, 0); g.addColorStop(0, 'rgba(' + Math.round(8 + 40 * ljus) + ',' + Math.round(10 + 30 * ljus) + ',' + Math.round(6 + 12 * ljus) + ',1)'); g.addColorStop(0.5, 'rgb(6,8,5)'); g.addColorStop(1, 'rgb(2,3,2)');
  c.fillStyle = g; c.beginPath(); c.moveTo(x - b * 0.5, 0); c.lineTo(x + b * 0.5, 0); c.lineTo(x + b * 0.66, y0); c.lineTo(x - b * 0.7, y0); c.closePath(); c.fill();
}
function rojas(c, x, y, h) {
  c.fillStyle = '#16120d'; c.beginPath(); c.moveTo(x - h * 0.16, y - h * 0.76); c.quadraticCurveTo(x, y - h * 0.84, x + h * 0.16, y - h * 0.76); c.lineTo(x + h * 0.19, y - h * 0.3); c.lineTo(x + h * 0.13, y); c.lineTo(x + h * 0.02, y); c.lineTo(x, y - h * 0.36); c.lineTo(x - h * 0.02, y); c.lineTo(x - h * 0.13, y); c.lineTo(x - h * 0.19, y - h * 0.3); c.closePath(); c.fill();
  c.beginPath(); c.arc(x, y - h * 0.89, h * 0.085, 0, 6.3); c.fill(); c.fillRect(x - h * 0.13, y - h * 0.97, h * 0.26, h * 0.035);
  c.strokeStyle = '#16120d'; c.lineWidth = h * 0.05; c.lineCap = 'round'; c.beginPath(); c.moveTo(x + h * 0.17, y - h * 0.7); c.lineTo(x + h * 0.34, y - h * 0.5); c.stroke();
}
var SAGA = {
  id: 'natten', titel: 'Natten i Chacoskogen',
  intro: ['En patrull kom inte tillbaka från skogen. De som stod på post hörde bara en vissling, lång och låg, och sedan ingenting.', 'Teniente Rojas går in för att hämta dem. Han går ensam, för ingen annan vill.'],
  hjalp: ['Läs och välj. Ingenting har bråttom, utom lyktan.', 'Lyssna gärna med ljudet på. Allt som hörs står också i texten.', 'Det finns regler i den här skogen. Den som håller dem får sina män tillbaka.'],
  start: 'bryn',
  init: function (S, M) {
    S.brott = []; S.vilse = 0; S.olja = 1; S.gang = 0; S.gangNu = 0; S.syrsor = 0; S.plats = 'bryn'; S.tyst = 0; S.glod = 0; S.skugga = { nasta: 7, t: 0, x: 0 };
    S.tobak = Mo.harSak(M.krig, 'tobak');
    var r = U.rng(77), i; S.stammar = []; for (i = 0; i < 46; i++) S.stammar.push({ x: r() * 2400, d: 0.25 + r() * 0.75, b: 0.6 + r() });
    S.stammar.sort(function (a, b) { return a.d - b.d; });
    M.ljud.slinga('syrsor', 4300, 9); M.ljud.slinga('natt', 300, 0.5, 'lowpass');
  },
  rad: function (S) { return S.plats === 'bryn' || S.plats === 'gryning' ? '' : S.olja < 0.45 ? 'Lyktan brinner lågt.' : ''; },
  steg: function (M, dt, S) {
    S.gangNu += (S.gang - S.gangNu) * Math.min(1, dt * 1.4);
    if (S.vis) { S.vis.t += dt; if (S.vis.t > 2.4) S.vis = null; }
    if (S.visVid != null && M.sg.i >= S.visVid && M.sg.tRad > 0.6) { vissla(M, S, S.visSida); S.visVid = null; }
    M.ljud.styrka('syrsor', 0.022 * S.syrsor * (0.7 + 0.3 * Math.sin(M.t * 31)), 0.4); M.ljud.styrka('natt', 0.05, 2);
    S.skugga.nasta -= dt; if (S.skugga.nasta < 0 && S.plats !== 'bryn' && S.plats !== 'gryning') { S.skugga = { nasta: 8 + M.rnd() * 9, t: 0.6, x: M.rnd() < 0.5 ? -1 : 1 }; }
    if (S.skugga.t > 0) S.skugga.t -= dt;
    if (S.handT) S.handT = Math.min(1, S.handT + dt / 3.5);
    if (S.slackt) S.slackt = Math.min(1, S.slackt + dt / 2.2);
    if (S.olja < 0.45 && S.plats !== 'gryning' && Math.floor(M.t * 1.1) !== Math.floor((M.t - dt) * 1.1)) M.ljud.ton(58, 44, 0.16, 'sine', 0.12);
  },
  rita: function (M, c, S) {
    var B = M.B, H = M.H, lx = B / 2, ly = H * 0.3, gry = S.plats === 'gryning', i;
    if (gry) {           // gryning: grått ljus mellan stammarna
      var g0 = c.createLinearGradient(0, 0, 0, H); g0.addColorStop(0, '#59646a'); g0.addColorStop(0.5, '#3b473f'); g0.addColorStop(1, '#141a14'); c.fillStyle = g0; c.fillRect(0, 0, B, H);
      for (i = 0; i < S.stammar.length; i++) { var s0 = S.stammar[i], x0 = ((s0.x - S.gangNu * 90 * s0.d) % (B + 300) + B + 300) % (B + 300) - 150; c.fillStyle = 'rgba(' + Math.round(20 + 30 * (1 - s0.d)) + ',' + Math.round(26 + 34 * (1 - s0.d)) + ',' + Math.round(22 + 30 * (1 - s0.d)) + ',1)'; c.fillRect(x0 - 6 * s0.b - 12 * s0.d, 0, (12 * s0.b + 24 * s0.d), H * (0.5 + 0.3 * s0.d)); }
      U.glod(c, B * 0.5, H * 0.1, Math.max(B, H) * 0.6, '236,226,196', 0.2);
      return;
    }
    c.fillStyle = '#020403'; c.fillRect(0, 0, B, H);
    var flim = M.lugn ? 1 : 0.94 + 0.06 * Math.sin(M.t * 13) * Math.sin(M.t * 7.3), olja = U.klam(S.olja, 0.16, 1.5), R = Math.min(B, H) * (0.3 + 0.2 * Math.min(1, olja)) * flim * (S.slackt ? 1 - S.slackt : 1);
    if (S.plats === 'bryn') { U.glod(c, B * 0.5, H * 0.75, Math.max(B, H) * 0.7, '255,150,60', 0.16); }
    // marken i lyktskenet
    if (R > 4) { var gm = c.createRadialGradient(lx, ly + R * 0.5, 0, lx, ly + R * 0.5, R * 1.25); gm.addColorStop(0, 'rgba(96,74,36,0.9)'); gm.addColorStop(0.5, 'rgba(40,34,16,0.6)'); gm.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = gm; c.beginPath(); c.ellipse(lx, ly + R * 0.5, R * 1.25, R * 0.5, 0, 0, 6.3); c.fill(); }
    if (S.plats === 'trask' && R > 4) { c.fillStyle = 'rgba(10,16,18,0.9)'; c.beginPath(); c.ellipse(lx - R * 0.2, ly + R * 0.6, R * 0.9, R * 0.22, 0, 0, 6.3); c.fill(); c.fillStyle = 'rgba(255,200,120,0.22)'; c.beginPath(); c.ellipse(lx + R * 0.1, ly + R * 0.62, R * 0.16, R * 0.03, 0, 0, 6.3); c.fill(); }
    // stammar: bara de som står nära ljuset får en kant av ljus
    for (i = 0; i < S.stammar.length; i++) {
      var s = S.stammar[i], bred = B + 300, x = ((s.x - S.gangNu * 90 * s.d) % bred + bred) % bred - 150, b = (10 + 34 * s.d) * s.b * (H / 700), y0 = ly + R * 0.2 + H * 0.34 * s.d;
      if (S.plats === 'glanta' && Math.abs(x - lx) < R * 0.9) continue;
      var av = Math.abs(x - lx) / Math.max(1, R * 1.5), lj = U.klam(1 - av, 0, 1) * s.d * (S.slackt ? 1 - S.slackt : 1);
      c.save(); if (x > lx) { c.translate(2 * x, 0); c.scale(-1, 1); } stam(c, x, y0, b, H, lj); c.restore();
    }
    // något som är svartare än natten drar förbi i kanten av skenet
    if (S.skugga.t > 0) { var sx = lx + S.skugga.x * R * (1.25 - 0.5 * (0.6 - S.skugga.t)); c.fillStyle = 'rgba(0,0,0,0.9)'; c.beginPath(); c.ellipse(sx, ly + R * 0.42, R * 0.07, R * 0.13, 0, 0, 6.3); c.fill(); }
    // det man hittar
    var px = lx + R * 0.5, py = ly + R * 0.1;
    if (S.plats === 'mossan' && !S.mossa) { c.strokeStyle = '#1a1c12'; c.lineWidth = 3; c.beginPath(); c.moveTo(px + R * 0.3, py - R * 0.26); c.lineTo(px - R * 0.1, py - R * 0.2); c.stroke(); c.fillStyle = '#7a2c24'; c.beginPath(); c.ellipse(px, py - R * 0.14, R * 0.085, R * 0.055, -0.1, 0, 6.3); c.fill(); c.fillStyle = '#15131a'; c.fillRect(px - R * 0.09, py - R * 0.12, R * 0.2, R * 0.025); }
    if (S.plats === 'gevar') { c.strokeStyle = '#3a2a18'; c.lineWidth = Math.max(2, R * 0.016); [[0, 0], [R * 0.26, R * 0.05]].forEach(function (o) { c.beginPath(); c.moveTo(px + o[0], py - R * 0.36 + o[1]); c.lineTo(px + o[0] + R * 0.04, py + R * 0.2 + o[1]); c.stroke(); }); }
    if (S.plats === 'bi') { for (i = 0; i < 4; i++) { c.fillStyle = '#17120c'; c.fillRect(px - R * 0.5 + i * R * 0.13, py + R * 0.36, R * 0.045, R * 0.07); c.fillRect(px - R * 0.5 + i * R * 0.13, py + R * 0.41, R * 0.085, R * 0.025); } c.fillStyle = 'rgba(230,160,40,' + (0.55 + 0.2 * Math.sin(M.t * 2)) + ')'; c.beginPath(); c.ellipse(px + R * 0.16, py - R * 0.16, R * 0.02, R * 0.07, 0.1, 0, 6.3); c.fill(); }
    if (S.plats === 'glanta') {
      var ux = lx + R * 0.34, uy = ly + R * 0.56; c.fillStyle = '#2a2014'; c.beginPath(); c.ellipse(ux, uy, R * 0.2, R * 0.07, 0, 0, 6.3); c.fill(); c.fillRect(ux - R * 0.2, uy, R * 0.4, R * 0.14); c.fillStyle = '#4a3a22'; c.beginPath(); c.ellipse(ux, uy, R * 0.17, R * 0.05, 0, 0, 6.3); c.fill();
      if (!S.gett) { c.fillStyle = '#5a4a26'; c.beginPath(); c.ellipse(ux - R * 0.06, uy - R * 0.01, R * 0.05, R * 0.018, 0.3, 0, 6.3); c.fill(); }
      var hx = ux + R * 0.4, hy = uy - R * 0.36;                      // hattkanten och glöden, precis där skenet tar slut
      if (S.glod) { c.fillStyle = 'rgba(70,58,30,0.55)'; c.beginPath(); c.ellipse(hx, hy, R * 0.15, R * 0.035, -0.05, 0, 6.3); c.fill(); c.fillStyle = 'rgba(50,40,20,0.5)'; c.beginPath(); c.ellipse(hx, hy - R * 0.03, R * 0.07, R * 0.05, 0, 3.14, 6.28); c.fill();
        U.glod(c, hx - R * 0.05, hy + R * 0.06, R * 0.07, '255,110,30', 0.5 + 0.4 * Math.sin(M.t * 1.7)); c.fillStyle = '#ffb060'; c.beginPath(); c.arc(hx - R * 0.05, hy + R * 0.06, Math.max(1.5, R * 0.008), 0, 6.3); c.fill(); }
      if (S.handT) { var k = Math.sin(Math.min(1, S.handT) * Math.PI); c.strokeStyle = '#1a120a'; c.lineWidth = R * 0.035; c.lineCap = 'round'; c.beginPath(); c.moveTo(hx - R * 0.08, hy + R * 0.2); c.lineTo(U.lerp(hx - R * 0.08, ux + R * 0.08, k), U.lerp(hy + R * 0.2, uy - R * 0.02, k)); c.stroke(); }
    }
    // lyktans sken och Rojas
    if (R > 4) { U.glod(c, lx + R * 0.1, ly + R * 0.16, R * 1.25, '255,190,110', 0.3 * flim); }
    rojas(c, lx - R * 0.04, ly + R * 0.62, Math.max(46, R * 0.52));
    if (R > 4) { U.glod(c, lx + R * 0.14, ly + R * 0.38, R * 0.22, '255,214,150', 0.85 * flim); c.fillStyle = '#ffe9b0'; c.beginPath(); c.arc(lx + R * 0.14, ly + R * 0.38, Math.max(2, R * 0.022), 0, 6.3); c.fill();
      if (S.hand) { c.fillStyle = 'rgba(20,14,8,0.7)'; c.beginPath(); c.arc(lx + R * 0.15, ly + R * 0.385, Math.max(1.2, R * 0.011), 0, 6.3); c.fill(); } }
    // visslingen syns också: svaga bågar från det håll den kommer
    if (S.vis && !M.lugn) { var a = 1 - S.vis.t / 2.4, sd = S.vis.sida, vx = sd ? lx + sd * Math.min(B * 0.46, R * 1.5) : lx, vy = sd ? ly + R * 0.2 : ly + R * 1.05; c.strokeStyle = 'rgba(220,226,210,' + 0.32 * a + ')'; c.lineWidth = 1.5; for (i = 0; i < 3; i++) { c.beginPath(); c.arc(vx, vy, 10 + i * 12 + S.vis.t * 26, sd > 0 ? 2.2 : sd < 0 ? -0.95 : -2.4, sd > 0 ? 4.1 : sd < 0 ? 0.95 : -0.75); c.stroke(); } }
    if (S.slackt) { c.fillStyle = 'rgba(0,0,0,' + S.slackt + ')'; c.fillRect(0, 0, B, H); }
  }
};
SAGA.noder = NODER;
Mo.spel.natten = function (opt) { return Mo.scen(Mo.Saga(SAGA), opt); };
})();
