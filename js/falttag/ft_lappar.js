/* Fälttåget – uppdraget Papperslapparna (ft_lappar.js). Peka och klicka i tre korta kapitel:
   tryckpressen i källaren, torget och porten vid palatset.

   I varje kapitel lär man känna en människa och hjälper henne: Don Saturio, tryckaren, som saknar
   svärta och bokstaven A. Ña Dolores på torget, som har fått ett brev hon inte kan läsa. Löjtnant
   Aquino vid porten, som har skrivit samma brev elva gånger. De tre står sedan runt omkring i duellen,
   och var och en ger ett argument. Natten är inte hur lång som helst: det man gör tar tid, att titta
   gör det inte. Den som inte hinner klart i ett kapitel får gå vidare utan den människan. */
(function () {
'use strict';
var FT = window.FT, Mo = FT.Mo, U = Mo.U;
var PAHITT = 'Rörelsen är spelets påhitt. De organiserade motståndarna satt i Buenos Aires, och omkring 800 av dem kom till Asunción med hären som ockuperade staden.';
var NATT = 22;                    // så många handlingar räcker natten till i varje kapitel

var SAKER = {
  skal: 'En lerskål', skal_sot: 'Skålen med sot', linolja: 'En flaska linolja', svarta: 'Trycksvärta', slev: 'En gjutslev', kulor: 'Sex blykulor', slev_kulor: 'Sleven med kulorna', slev_bly: 'Sleven med smält bly',
  matris: 'Matrisen till A', typer: 'Tre nygjutna A', lappar: 'En bunt lappar', brev: 'Ña Dolores brev', chipa: 'En chipa', utkast: 'Ett hopknycklat ark'
};
// Två saker i fickan som passar ihop
var IHOP = [
  ['skal_sot', 'linolja', 'svarta', 'Du häller linoljan över sotet och rör med fingret tills det blir en tjock, svart smet. Det är trycksvärta, lika bra som någon i Buenos Aires.'],
  ['slev', 'kulor', 'slev_kulor', 'Du lägger kulorna i sleven. De skramlar som tärningar.'],
  ['slev_bly', 'matris', 'typer', 'Blyet rinner ner i matrisen. När det har svalnat knackar du ut tre A, ännu varma. Kulor har blivit bokstäver igen.']
];
var KAP = [
  { id: 'kallaren', namn: 'Tryckpressen i källaren', arg: 'tidningen', vem: 'Don Saturio',
    in_: 'En källare vid Calle Palma, efter midnatt. Det luktar bly och gammalt papper. Vid en handpress av järn står en gammal man och gör ingenting, och det är det som är felet.',
    ut: 'Don Saturio drar i pressarmen. Arket som kommer ut är fuktigt och svart och alldeles rakt: PARAGUAY, med alla tre A. Han trycker tvåhundra till innan lampan brinner ner. – En regering som bara hör sitt eget eko går vilse, säger han. Det tryckte jag en gång. De brände upplagan. Han ger dig en bunt lappar, ännu fuktiga.',
    plats: [
      { id: 'saturio', namn: 'Don Saturio', r: [0.6, 0.36, 0.14, 0.5], se: 'Don Saturio, tryckare sedan fyrtio år. Han har svärta under naglarna som aldrig går bort, och i kväll har han ingen i burken.',
        tala: function (S) { if (!S.f.vet) { S.f.vet = 1; return '– Pressen går, säger han. Men svärtan är slut. Och bokstaven A har jag inte en enda kvar av. De hämtade mina typer i våras och göt kulor av dem. Försök skriva PARAGUAY utan A.'; } if (!S.f.svarta && !S.har.svarta) return '– Svärta är sot och linolja, inget annat. Det visste min farfar.'; if (!S.f.typ && !S.har.typer) return S.har.matris || S.f.gjutit ? '– Matrisen har ni. Bly har jag inget. De tog allt som gick att smälta.' : '– Matrisen till A har jag kvar. Den ville de inte ha.'; return '– Då återstår bara att dra i armen.'; },
        gor: [{ t: 'Be om matrisen till A', om: function (S) { return S.f.vet && !S.har.matris && !S.har.typer && !S.f.typ; }, fn: function (S) { S.har.matris = 1; return 'Han tar fram en liten kopparform ur västfickan, inlindad i en näsduk. – Var rädd om den. Den är äldre än jag.'; } }] },
      { id: 'press', namn: 'Pressen', r: [0.36, 0.34, 0.22, 0.52], se: function (S) { return 'En handpress av järn, äldre än republiken. ' + (S.f.svarta ? 'Formen är svart och blank av svärta. ' : 'Formen är torr. ') + (S.f.typ ? 'Sättningen är hel.' : 'I sättningen gapar tre hål: P_R_GU_Y.'); },
        anv: { svarta: function (S) { delete S.har.svarta; S.f.svarta = 1; return 'Du stryker svärtan över formen med valsen. Den tar.'; }, typer: function (S) { delete S.har.typer; S.f.typ = 1; return 'Don Saturio sätter bokstäverna på plats med en pincett, en i taget, och blåser på dem.'; } },
        gor: [{ t: 'Dra i pressarmen', om: function (S) { return S.f.svarta && S.f.typ; }, fn: function (S) { S.f.klar = 1; return ''; } }] },
      { id: 'lampa', namn: 'Lampan', r: [0.14, 0.22, 0.1, 0.24], se: 'En oljelampa på en krok. Glaset är svart av sot, och lågan är het.',
        anv: { skal: function (S) { delete S.har.skal; S.har.skal_sot = 1; return 'Du skrapar sotet ur lampglaset ner i skålen. Det blir mer än man tror.'; }, slev_kulor: function (S) { delete S.har.slev_kulor; S.har.slev_bly = 1; S.f.gjutit = 1; return 'Du håller sleven över lågan. Kulorna sjunker ihop, en efter en, till en blank pöl.'; }, kulor: function () { return 'Du kan inte hålla kulor över en låga med fingrarna.'; } } },
      { id: 'hylla', namn: 'Hyllan', r: [0.78, 0.14, 0.18, 0.3], se: 'Burkar och flaskor. De flesta är tomma. En av dem är linolja, till att blanda färg med.', ta: ['linolja', 'Du tar flaskan med linolja.'] },
      { id: 'bord', namn: 'Arbetsbordet', r: [0.02, 0.56, 0.26, 0.3], se: 'En lerskål, en gjutslev och en hög osorterade typer. Du letar igenom högen. Inga A.', ta2: [['skal', 'Du tar lerskålen.'], ['slev', 'Du tar gjutsleven.']] },
      { id: 'tunna', namn: 'Tunnan vid trappan', r: [0.82, 0.58, 0.14, 0.3], se: 'En tunna vid trappan. Någon har slängt en patronväska ovanpå, och den är inte tom.', ta: ['kulor', 'Sex blykulor. De har varit bokstäver en gång.'] },
      { id: 'fonster', namn: 'Källarfönstret', r: [0.3, 0.06, 0.2, 0.14], se: 'Ett fönster i gatunivå. Stövlar går förbi. De stannar. De går vidare.' }
    ] },
  { id: 'torget', namn: 'Torget', arg: 'folket', vem: 'Ña Dolores',
    in_: 'Torget framför kyrkan, tidig morgon. På kyrkdörren sitter veckans lista. Vid brunnen står en sergeant och går igenom varenda korg som ska därifrån.',
    ut: 'Ña Dolores slår in varje chipa i en lapp, med trycket inåt. Sergeanten nickar åt korgarna när pojken bär ut dem. Före kvällen finns orden i trehundra kök. – De som bär kriget har aldrig fått frågan, säger hon. Skriv det på nästa. Hon trycker en chipa i din hand för vägen.',
    plats: [
      { id: 'dolores', namn: 'Ña Dolores', r: [0.06, 0.4, 0.2, 0.5], se: 'Ña Dolores säljer chipa och apelsiner. Hon har tre söner i armén, och i förklädesfickan har hon ett brev som hon inte har öppnat.',
        tala: function (S) { if (!S.f.brev) { S.f.brev = 1; S.har.brev = 1; return '– Ni kan läsa, det ser jag på er. Det kan inte jag. Det här kom i går, från armén. Jag har inte vågat be någon. Hon räcker dig brevet.'; } if (!S.f.last) return '– Säg vad det står. Jag tål det.'; if (!S.f.sagt) { S.f.sagt = 1; delete S.har.brev; return 'Du säger vad det står. Hon är tyst länge. – Tolv år, säger hon. Han når inte upp till trumman. Sedan, lågt: ingen har frågat mig. Ingen har någonsin frågat någon av oss.'; } return S.f.sergeant ? '– Ge hit dem då, innan jag ångrar mig.' : '– Jag slår gärna in brödet i era papper. Men sergeanten vid brunnen rotar i varenda korg.'; },
        anv: { lappar: function (S) { if (!S.f.sagt) return 'Hon ser på papperen och sedan på dig. – Jag vet inte vad det står, och jag vet inte vem ni är.'; if (!S.f.sergeant) return '– Inte så länge han står där och rotar i korgarna.'; S.f.klar = 1; return ''; }, brev: function (S) { return S.f.last ? 'Säg det till henne. Hon väntar.' : 'Hon har redan gett dig det. Läs det.'; } } },
      { id: 'sergeant', namn: 'Sergeanten', r: [0.66, 0.4, 0.14, 0.5], se: function (S) { if (!S.f.sett) { S.f.sett = 1; return 'En sergeant vid brunnen. Han går igenom korgarna, och mellan korgarna läser han i sin avskrift av listan.'; } S.f.kanInte = 1; return 'Du ser efter en gång till. Han håller avskriften upp och ner. Läpparna rör sig ändå.'; },
        tala: function () { return '– Cirkulera.'; },
        anv: { lappar: function (S) { if (!S.f.kanInte) return 'Det vore dumt att sticka en av dem under näsan på honom. Han står ju där och läser.'; S.f.sergeant = 1; return '– Sergeant, vad står det på den här? Han tar lappen, rynkar pannan och håller den länge. – Det är en order, säger han till slut. Från marskalken. Gå vidare med den, och stå inte här och häng.'; } } },
      { id: 'dorr', namn: 'Kyrkdörren', r: [0.36, 0.14, 0.22, 0.5], se: 'Listan över stupade, i tre spalter. Den byts varje söndag. Folk står framför den som framför ett altare, och de som kan läsa läser högt för de andra.' },
      { id: 'brunn', namn: 'Brunnen', r: [0.48, 0.62, 0.16, 0.26], se: 'Brunnen mitt på torget. Här måste alla förbi med sina korgar.' },
      { id: 'pojke', namn: 'Pojken', r: [0.28, 0.6, 0.1, 0.3], se: 'En barfota pojke med en korg på huvudet.', tala: function () { return '– Jag springer med brödet åt Ña Dolores. Jag kan vägen till alla kök i staden.'; } },
      { id: 'asna', namn: 'Åsnan', r: [0.82, 0.56, 0.16, 0.32], se: 'En åsna med två tomma korgar. Den tuggar på ett apelsinskal och har sett allt förut.' }
    ] },
  { id: 'porten', namn: 'Porten vid palatset', arg: 'soldater', vem: 'Löjtnant Aquino',
    in_: 'Palatsets port i skymningen. Två lyktor, en kedja och en vaktkur. Framför porten står en ung löjtnant, rak som en laddstock.',
    ut: 'Löjtnant Aquino läser lappen två gånger. Sedan går han in i vaktkuren och lägger en i varje patronväska som hänger där. – Den som slåss för något eget håller ut längre än den som slåss för en herre, säger han. Det har jag tänkt i ett år. Jag visste inte att någon hade tryckt det.',
    plats: [
      { id: 'aquino', namn: 'Löjtnant Aquino', r: [0.42, 0.36, 0.14, 0.54], se: 'Löjtnant Aquino, tjugotvå år. Uniformen är borstad, stövlarna blanka. Han har bläck på höger pekfinger.',
        tala: function (S) { if (!S.f.utkast) return '– Ingen går in. Order från marskalken.'; if (!S.f.vet) { S.f.vet = 1; return 'Han ser det skrynkliga arket i din hand och blir röd ända upp till mösskanten. – Censorn läser allt, säger han lågt. Jag har skrivit det där brevet elva gånger. Min mor tror att jag har slutat skriva.'; } return S.f.brevUt ? '– Och vad vill ni ha i gengäld?' : '– Om det fanns ett sätt att få ut det förbi lådan. Men det finns det inte.'; },
        anv: { lappar: function (S) { if (!S.f.brevUt) return '– Vill ni bli skjuten? Stoppa undan det där.'; S.f.klar = 1; return ''; },
          chipa: function (S) { if (!S.f.vet) return '– Jag är i tjänst.'; if (S.f.brevUt) return 'Brevet ligger redan i brödet.'; S.f.brevUt = 1; return '– I ett bröd? Han ser sig om. Sedan tar han ett hopvikt brev ur ärmen och trycker in det i chipan med tummen. – Ña Dolores på torget känner min mor.'; },
          utkast: function (S) { return S.f.utkast ? 'Tala med honom om det.' : 'Du har inte läst det.'; } } },
      { id: 'kur', namn: 'Vaktkuren', r: [0.64, 0.3, 0.16, 0.6], se: 'En vaktkur med en pall och en papperskorg. Korgen är full av hopknycklade ark, alla med samma handstil.', ta: ['utkast', 'Du tar ett av de hopknycklade arken.'] },
      { id: 'port', namn: 'Porten', r: [0.14, 0.1, 0.24, 0.8], se: 'Palatsets port. Bakom den lyser det i ett enda fönster.' },
      { id: 'lada', namn: 'Fältpostens låda', r: [0.84, 0.44, 0.1, 0.22], se: 'En järnlåda på muren. På den står: FÄLTPOST. ÖPPNAS AV CENSUREN.', anv: { utkast: function () { return 'Då läser censorn det. Det är just det han är rädd för.'; } } },
      { id: 'korg', namn: 'Brödkorgen', r: [0.02, 0.66, 0.1, 0.22], om: function (S) { return !S.har.chipa && !S.f.brevUt; }, se: 'En brödförsäljare har ställt ifrån sig sin korg vid muren.', ta: ['chipa', 'Du lägger ett mynt i korgen och tar en chipa.'] },
      { id: 'hund', namn: 'Vaktens hund', r: [0.58, 0.72, 0.1, 0.18], se: 'En mager hund som hör till vakten. Den luktar länge på din ficka.', anv: { chipa: function () { return 'Hunden äter halva chipan innan du hinner dra undan handen. Den andra halvan räcker.'; } } }
    ] }
];

// ═════════ Motorn ═════════
function liten(t) { return t.charAt(0).toLowerCase() + t.slice(1); }
function scen(M) { var y0 = 52, h = (M.portratt ? M.H * 0.42 : M.H * 0.5) - y0, b = Math.min(M.B - 12, h * 1.7); return { x: (M.B - b) / 2, y: y0, b: b, h: h }; }
function kost(M) { var S = M.s; S.natt++; if (S.natt >= NATT && !S.f.klar) { S.slutKap = 'tid'; } }
function panel(M, text) {
  var S = M.s, K = KAP[S.kap], p = S.vald ? K.plats.filter(function (x) { return x.id === S.vald; })[0] : null, h, saker = Object.keys(S.har);
  if (text != null) S.text = text;
  h = '<div class="sg-ruta" style="max-height:' + (M.portratt ? 57 : 50) + 'vh"><div class="sg-rad">' + U.esc(K.namn) + ' · natten: ' + Math.max(0, NATT - S.natt) + ' handlingar kvar</div><div class="sg-text"><p>' + U.esc(S.text) + '</p></div>';
  if (S.slutKap) h += '<div class="sg-val"><button class="mo-b gron" data-l="nasta">' + (S.kap < KAP.length - 1 ? 'Vidare ›' : 'Natten är över ›') + '</button></div>';
  else {
    h += '<div class="sg-val">';
    if (p) {
      h += '<div class="sg-rad" style="margin:4px 0 0">' + U.esc(p.namn) + '</div>';
      if (p.tala) h += '<button class="mo-b" data-l="tala">Tala</button>';
      if (p.ta && !S.tagit[p.id]) h += '<button class="mo-b" data-l="ta">Ta ' + liten(SAKER[p.ta[0]]) + '</button>';
      if (p.ta2) p.ta2.forEach(function (t, i) { if (!S.tagit[p.id + i]) h += '<button class="mo-b" data-l="ta2" data-i="' + i + '">Ta ' + liten(SAKER[t[0]]) + '</button>'; });
      (p.gor || []).forEach(function (g, i) { if (!g.om || g.om(S)) h += '<button class="mo-b gron" data-l="gor" data-i="' + i + '">' + U.esc(g.t) + '</button>'; });
      saker.forEach(function (k) { h += '<button class="mo-b liten" data-l="anv" data-k="' + k + '">Använd ' + liten(SAKER[k]) + '</button>'; });
    } else if (S.sak) {
      h += '<div class="sg-rad" style="margin:4px 0 0">' + U.esc(SAKER[S.sak]) + '</div>';
      if (S.sak === 'brev' && !S.f.last) h += '<button class="mo-b gron" data-l="las">Läs brevet</button>';
      if (S.sak === 'utkast' && !S.f.utkast) h += '<button class="mo-b gron" data-l="las">Läs arket</button>';
      saker.forEach(function (k) { if (k !== S.sak) h += '<button class="mo-b liten" data-l="ihop" data-k="' + k + '">Med ' + liten(SAKER[k]) + '</button>'; });
    }
    h += '</div>';
    if (saker.length) h += '<div class="mo-kn" style="margin:10px 0 0;border-top:1px solid rgba(138,116,68,.4);padding-top:8px"><span class="sg-rad" style="margin:0;align-self:center">I fickan:</span>' + saker.map(function (k) { return '<button class="mo-b liten' + (S.sak === k && !p ? ' gron' : '') + '" data-l="sak" data-k="' + k + '">' + SAKER[k] + '</button>'; }).join('') + '</div>';
  }
  M.dom(h + '</div>');
}
function borjaKap(M, i) {
  var S = M.s; S.kap = i; S.f = {}; S.tagit = {}; S.natt = 0; S.vald = null; S.sak = null; S.slutKap = null; S.tKap = M.t;
  ['skal', 'skal_sot', 'linolja', 'svarta', 'slev', 'kulor', 'slev_kulor', 'slev_bly', 'matris', 'typer', 'brev', 'utkast'].forEach(function (k) { delete S.har[k]; });
  if (i > 0) S.har.lappar = 1;
  panel(M, KAP[i].in_ + (i > 0 && S.hjalpta.indexOf('tidningen') < 0 && i === 1 ? ' Lapparna du har är handskrivna. Pressen stod stilla i natt.' : ''));
}
function efter(M, text) {
  var S = M.s, K = KAP[S.kap];
  if (S.f.klar) { S.slutKap = 'klar'; S.hjalpta.push(K.arg); S.vald = null; S.sak = null; M.ljud.bra(); if (S.kap === 0) S.har.lappar = 1; if (S.kap === 1) S.har.chipa = 1; panel(M, K.ut); return; }
  if (S.slutKap === 'tid') { S.vald = null; S.sak = null; M.ljud.illa(); panel(M, (text ? text + ' ' : '') + (S.kap === 0 ? 'Stövlarna stannar utanför fönstret, och den här gången går de inte vidare. Ni släcker lampan och går ut bakvägen. Pressen står kvar, torr.' : S.kap === 1 ? 'Klockan i tornet slår, och torget töms. Ña Dolores packar ihop sitt stånd utan att se åt ditt håll.' : 'Vaktavlösningen kommer runt hörnet. Löjtnanten blir en annan man på ett ögonblick, och du går därifrån.')); return; }
  panel(M, text);
}
function slut(M) {
  var S = M.s, n = S.hjalpta.length, namn = KAP.filter(function (k) { return S.hjalpta.indexOf(k.arg) >= 0; }).map(function (k) { return k.vem; });
  M.klar({ grad: n === 3 ? (S.snabbt ? 'lysande' : 'seger') : n === 2 ? 'taktisk' : 'nederlag', rubrik: 'Papperslapparna',
    rader: n === 3 ? ['Tre nätter, tre människor: en tryckare, en kvinna på torget och en löjtnant vid porten. Ingen av dem vet vad de andra heter.', 'Du går därifrån med tre argument och en känsla av att det här inte går att stoppa.', PAHITT] : n === 2 ? ['Två av tre: ' + namn.join(' och ') + '. Rörelsen finns, men den haltar, och du har fått springa för mycket på för få nätter.', PAHITT] : ['Natten räckte inte. ' + (n ? namn[0] + ' finns kvar, men en ensam röst blir ingen rörelse.' : 'Lapparna ligger kvar i din rock, och ingen har läst dem.')],
    data: { hjalpta: S.hjalpta.slice(), skadad: 'gomez', saker: n === 3 ? ['sigill'] : [] } });
}

// ═════════ Bilderna ═════════
function gubbe(c, x, y, h, rock, hatt, kvinna) {
  c.fillStyle = rock; c.beginPath(); if (kvinna) { c.moveTo(x - h * 0.13, y - h * 0.74); c.lineTo(x + h * 0.13, y - h * 0.74); c.lineTo(x + h * 0.26, y); c.lineTo(x - h * 0.26, y); } else { c.moveTo(x - h * 0.15, y - h * 0.76); c.lineTo(x + h * 0.15, y - h * 0.76); c.lineTo(x + h * 0.13, y); c.lineTo(x + h * 0.02, y); c.lineTo(x, y - h * 0.36); c.lineTo(x - h * 0.02, y); c.lineTo(x - h * 0.13, y); } c.closePath(); c.fill();
  c.fillStyle = '#a07a5c'; c.beginPath(); c.arc(x, y - h * 0.86, h * 0.09, 0, 6.3); c.fill();
  if (hatt) { c.fillStyle = hatt; c.fillRect(x - h * 0.1, y - h * 0.99, h * 0.2, h * 0.08); }
  if (kvinna) { c.fillStyle = '#e8e2d2'; c.beginPath(); c.arc(x, y - h * 0.9, h * 0.1, 3.14, 6.28); c.fill(); }
}
var RITA = {
  kallaren: function (c, a, S, M, R) {
    c.fillStyle = '#1c1612'; c.fillRect(a.x, a.y, a.b, a.h); c.fillStyle = '#2a2018'; c.fillRect(a.x, a.y + a.h * 0.86, a.b, a.h * 0.14);
    c.strokeStyle = 'rgba(0,0,0,0.35)'; c.lineWidth = 1; for (var i = 0; i < 9; i++) { c.beginPath(); c.moveTo(a.x, a.y + i * a.h * 0.1); c.lineTo(a.x + a.b, a.y + i * a.h * 0.1); c.stroke(); }
    var l = R('lampa'), fl = 0.9 + 0.1 * Math.sin(M.t * 9); U.glod(c, l.cx, l.cy, a.h * 0.9 * fl, '255,190,110', 0.4); c.fillStyle = '#3a2a16'; c.fillRect(l.cx - 1.5, l.y - 6, 3, l.h * 0.4); c.fillStyle = S.har.skal_sot || S.har.svarta || S.f.svarta ? 'rgba(255,230,170,0.9)' : 'rgba(120,100,70,0.9)'; U.rund(c, l.cx - l.w * 0.25, l.y + l.h * 0.3, l.w * 0.5, l.h * 0.55, 6); c.fill(); c.fillStyle = '#ffd070'; c.beginPath(); c.arc(l.cx, l.y + l.h * 0.62, 4, 0, 6.3); c.fill();
    var f = R('fonster'); c.fillStyle = '#26324a'; c.fillRect(f.x, f.y, f.w, f.h); c.strokeStyle = '#0e0c0a'; c.lineWidth = 3; c.strokeRect(f.x, f.y, f.w, f.h); var bx = f.x + ((M.t * 14) % (f.w + 30)) - 15; c.fillStyle = '#0c0c10'; if (bx > f.x && bx < f.x + f.w - 8) { c.fillRect(bx, f.y + f.h * 0.3, 7, f.h * 0.7); c.fillRect(bx + 12, f.y + f.h * 0.4, 7, f.h * 0.6); }
    var h = R('hylla'); c.fillStyle = '#3a2a1a'; c.fillRect(h.x, h.y + h.h * 0.45, h.w, 4); c.fillRect(h.x, h.y + h.h * 0.95, h.w, 4); for (i = 0; i < 4; i++) { c.fillStyle = i === 1 && !S.tagit.hylla ? '#b08a3a' : '#4a5a4a'; c.fillRect(h.x + 6 + i * h.w * 0.23, h.y + h.h * 0.6, h.w * 0.12, h.h * 0.35); }
    var b = R('bord'); c.fillStyle = '#4a3622'; c.fillRect(b.x, b.y + b.h * 0.3, b.w, b.h * 0.12); c.fillRect(b.x + 6, b.y + b.h * 0.42, 6, b.h * 0.58); c.fillRect(b.x + b.w - 12, b.y + b.h * 0.42, 6, b.h * 0.58); if (!S.tagit.bord0) { c.fillStyle = '#a07a5a'; c.beginPath(); c.ellipse(b.x + b.w * 0.3, b.y + b.h * 0.26, b.w * 0.12, b.h * 0.07, 0, 0, 3.14); c.fill(); } if (!S.tagit.bord1) { c.strokeStyle = '#6a6a70'; c.lineWidth = 3; c.beginPath(); c.moveTo(b.x + b.w * 0.55, b.y + b.h * 0.26); c.lineTo(b.x + b.w * 0.85, b.y + b.h * 0.2); c.stroke(); c.beginPath(); c.arc(b.x + b.w * 0.55, b.y + b.h * 0.24, 5, 0, 3.14); c.stroke(); }
    var p = R('press'); c.fillStyle = '#2c2c32'; c.fillRect(p.x + p.w * 0.1, p.y + p.h * 0.5, p.w * 0.8, p.h * 0.12); c.fillRect(p.x + p.w * 0.16, p.y, p.w * 0.1, p.h); c.fillRect(p.x + p.w * 0.74, p.y, p.w * 0.1, p.h); c.fillRect(p.x + p.w * 0.1, p.y, p.w * 0.8, p.h * 0.1); c.fillRect(p.x + p.w * 0.44, p.y + p.h * 0.1, p.w * 0.12, p.h * 0.3); c.fillStyle = S.f.svarta ? '#0a0a0c' : '#5a5a60'; c.fillRect(p.x + p.w * 0.28, p.y + p.h * 0.4, p.w * 0.44, p.h * 0.1); c.strokeStyle = '#2c2c32'; c.lineWidth = 5; c.beginPath(); c.moveTo(p.x + p.w * 0.5, p.y + p.h * 0.16); c.lineTo(p.x + p.w * 1.02, p.y + p.h * 0.08); c.stroke();
    var s = R('saturio'); gubbe(c, s.cx, s.y + s.h, s.h, '#3a3a34', null); c.fillStyle = '#d8d4cc'; c.beginPath(); c.arc(s.cx, s.y + s.h * 0.16, s.h * 0.09, 3.3, 6.1); c.fill(); c.fillStyle = '#6a5a3a'; c.fillRect(s.cx - s.h * 0.13, s.y + s.h * 0.4, s.h * 0.26, s.h * 0.34);
    var t = R('tunna'); c.fillStyle = '#4a3620'; U.rund(c, t.x, t.y + t.h * 0.2, t.w, t.h * 0.8, 8); c.fill(); c.fillStyle = '#2a2a2a'; c.fillRect(t.x, t.y + t.h * 0.4, t.w, 3); c.fillRect(t.x, t.y + t.h * 0.78, t.w, 3); if (!S.tagit.tunna) { c.fillStyle = '#5a4a2a'; c.fillRect(t.x + t.w * 0.2, t.y + t.h * 0.08, t.w * 0.6, t.h * 0.14); }
  },
  torget: function (c, a, S, M, R) {
    var g = c.createLinearGradient(0, a.y, 0, a.y + a.h); g.addColorStop(0, '#a9c4dc'); g.addColorStop(0.6, '#f0dcb0'); g.addColorStop(0.62, '#b9a274'); g.addColorStop(1, '#8a7650'); c.fillStyle = g; c.fillRect(a.x, a.y, a.b, a.h);
    var d = R('dorr'); c.fillStyle = '#e6dcc4'; c.fillRect(d.x - d.w * 0.5, a.y, d.w * 2, d.y + d.h - a.y); c.fillStyle = '#c9b98e'; c.beginPath(); c.moveTo(d.x - d.w * 0.5, a.y + 2); c.lineTo(d.cx, a.y - 0 + 2); c.lineTo(d.x + d.w * 1.5, a.y + 2); c.fill(); c.fillStyle = '#5a3c22'; U.rund(c, d.x, d.y, d.w, d.h, d.w * 0.4); c.fill(); c.fillStyle = '#f4efe0'; c.fillRect(d.x + d.w * 0.22, d.y + d.h * 0.3, d.w * 0.56, d.h * 0.42); c.fillStyle = '#2a2018'; for (var i = 0; i < 9; i++) for (var j = 0; j < 3; j++) c.fillRect(d.x + d.w * (0.27 + j * 0.17), d.y + d.h * (0.34 + i * 0.04), d.w * 0.11, 1.4);
    var b = R('brunn'); c.fillStyle = '#8a8478'; U.rund(c, b.x, b.y + b.h * 0.4, b.w, b.h * 0.6, 6); c.fill(); c.strokeStyle = '#4a3622'; c.lineWidth = 4; c.beginPath(); c.moveTo(b.x + 6, b.y + b.h * 0.4); c.lineTo(b.x + 6, b.y); c.lineTo(b.x + b.w - 6, b.y); c.lineTo(b.x + b.w - 6, b.y + b.h * 0.4); c.stroke();
    var q = R('dolores'); c.fillStyle = '#6a4a2a'; c.fillRect(q.x - q.w * 0.2, q.y + q.h * 0.62, q.w * 1.5, q.h * 0.1); c.fillStyle = '#b8402e'; c.beginPath(); c.moveTo(q.x - q.w * 0.3, q.y + q.h * 0.1); c.lineTo(q.x + q.w * 1.4, q.y + q.h * 0.1); c.lineTo(q.x + q.w * 1.2, q.y - q.h * 0.06); c.lineTo(q.x - q.w * 0.1, q.y - q.h * 0.06); c.fill(); for (i = 0; i < 5; i++) { c.fillStyle = i % 2 ? '#e8a030' : '#e0c080'; c.beginPath(); c.arc(q.x + i * q.w * 0.26, q.y + q.h * 0.58, 5, 0, 6.3); c.fill(); } gubbe(c, q.cx, q.y + q.h, q.h * 0.92, '#5a3a4a', null, true);
    var s = R('sergeant'); gubbe(c, s.cx, s.y + s.h, s.h, '#24407c', '#1a1a22'); c.save(); c.translate(s.cx + s.h * 0.2, s.y + s.h * 0.4); c.rotate(S.f.kanInte ? 3.14 : 0.1); c.fillStyle = '#f4efe0'; c.fillRect(-7, -9, 14, 18); c.fillStyle = '#2a2018'; c.fillRect(-4, -6, 8, 2); c.restore();
    var p = R('pojke'); gubbe(c, p.cx, p.y + p.h, p.h * 0.7, '#e8e2d2', null); c.fillStyle = '#8a6a3a'; c.fillRect(p.cx - p.h * 0.12, p.y + p.h * 0.14, p.h * 0.24, p.h * 0.1);
    var e = R('asna'); c.fillStyle = '#6a625a'; c.beginPath(); c.ellipse(e.cx, e.y + e.h * 0.5, e.w * 0.4, e.h * 0.2, 0, 0, 6.3); c.fill(); c.fillRect(e.x + e.w * 0.2, e.y + e.h * 0.6, 5, e.h * 0.4); c.fillRect(e.x + e.w * 0.7, e.y + e.h * 0.6, 5, e.h * 0.4); c.beginPath(); c.ellipse(e.x + e.w * 0.08, e.y + e.h * 0.34, e.w * 0.12, e.h * 0.14, -0.5, 0, 6.3); c.fill(); c.fillRect(e.x + e.w * 0.02, e.y + e.h * 0.08, 4, e.h * 0.2); c.fillStyle = '#8a6a3a'; c.fillRect(e.x + e.w * 0.36, e.y + e.h * 0.36, e.w * 0.3, e.h * 0.24);
  },
  porten: function (c, a, S, M, R) {
    var g = c.createLinearGradient(0, a.y, 0, a.y + a.h); g.addColorStop(0, '#2a3048'); g.addColorStop(0.5, '#8a5a52'); g.addColorStop(1, '#3a2c24'); c.fillStyle = g; c.fillRect(a.x, a.y, a.b, a.h);
    c.fillStyle = '#c9b9a0'; c.fillRect(a.x, a.y + a.h * 0.06, a.b, a.h * 0.84); c.fillStyle = '#4a3c30'; c.fillRect(a.x, a.y + a.h * 0.9, a.b, a.h * 0.1);
    var p = R('port'); c.fillStyle = '#3a2a1c'; U.rund(c, p.x, p.y, p.w, p.h, p.w * 0.45); c.fill(); c.strokeStyle = '#1a1410'; c.lineWidth = 2; c.beginPath(); c.moveTo(p.cx, p.y); c.lineTo(p.cx, p.y + p.h); c.stroke(); c.fillStyle = 'rgba(255,214,140,0.85)'; c.fillRect(p.x + p.w * 0.6, p.y + p.h * 0.2, p.w * 0.14, p.h * 0.1);
    [p.x - 10, p.x + p.w + 10].forEach(function (lx) { U.glod(c, lx, p.y + p.h * 0.3, a.h * 0.4, '255,190,110', 0.4); c.fillStyle = '#ffd070'; c.beginPath(); c.arc(lx, p.y + p.h * 0.3, 4, 0, 6.3); c.fill(); });
    var k = R('kur'); c.fillStyle = '#5a4a36'; c.fillRect(k.x, k.y + k.h * 0.12, k.w, k.h * 0.88); c.fillStyle = '#7a3a2a'; c.beginPath(); c.moveTo(k.x - 5, k.y + k.h * 0.12); c.lineTo(k.cx, k.y); c.lineTo(k.x + k.w + 5, k.y + k.h * 0.12); c.fill(); c.fillStyle = '#1c1612'; c.fillRect(k.x + k.w * 0.2, k.y + k.h * 0.24, k.w * 0.6, k.h * 0.76); c.fillStyle = '#8a6a3a'; c.fillRect(k.x + k.w * 0.56, k.y + k.h * 0.8, k.w * 0.22, k.h * 0.18); if (!S.tagit.kur) { c.fillStyle = '#f4efe0'; c.beginPath(); c.arc(k.x + k.w * 0.67, k.y + k.h * 0.8, 5, 0, 6.3); c.fill(); }
    var q = R('aquino'); gubbe(c, q.cx, q.y + q.h, q.h, '#7a2c24', '#1a1a22'); c.fillStyle = '#c9a44e'; c.fillRect(q.cx - q.h * 0.17, q.y + q.h * 0.24, q.h * 0.08, 3); c.fillRect(q.cx + q.h * 0.09, q.y + q.h * 0.24, q.h * 0.08, 3);
    var l = R('lada'); c.fillStyle = '#3a3a40'; c.fillRect(l.x, l.y, l.w, l.h); c.fillStyle = '#0c0c10'; c.fillRect(l.x + l.w * 0.15, l.y + l.h * 0.22, l.w * 0.7, 3);
    var o = R('korg'); if (o) { c.fillStyle = '#8a6a3a'; U.rund(c, o.x, o.y + o.h * 0.3, o.w, o.h * 0.7, 6); c.fill(); c.fillStyle = '#e0c080'; for (var i = 0; i < 3; i++) { c.beginPath(); c.arc(o.x + o.w * (0.25 + i * 0.25), o.y + o.h * 0.3, 5, 0, 6.3); c.fill(); } }
    var h = R('hund'); c.fillStyle = '#6a5a44'; c.beginPath(); c.ellipse(h.cx, h.y + h.h * 0.5, h.w * 0.4, h.h * 0.22, 0, 0, 6.3); c.fill(); c.beginPath(); c.arc(h.x + h.w * 0.1, h.y + h.h * 0.3, h.h * 0.18, 0, 6.3); c.fill(); c.fillRect(h.x + h.w * 0.25, h.y + h.h * 0.6, 3, h.h * 0.4); c.fillRect(h.x + h.w * 0.7, h.y + h.h * 0.6, 3, h.h * 0.4);
  }
};

var DEF = {
  id: 'lappar', titel: 'Papperslapparna',
  intro: ['Asunción, 1867. Lappar under dörrar och en tryckpress i en källare: det är så det börjar. Men en rörelse är inte papper. Den är människor.', 'Tre nätter, tre platser, tre människor att lära känna.'],
  hjalp: ['Tryck på något i bilden för att se på det. Sedan kan du tala, ta eller använda det du har i fickan.', 'Tryck på en sak i fickan för att läsa den eller sätta ihop den med något annat.', 'Att titta kostar ingenting. Allt annat tar av natten.', 'Den som inte hinner klart får gå vidare utan den människan.'],
  init: function (M) {
    M.s = { kap: 0, har: {}, f: {}, tagit: {}, natt: 0, hjalpta: [], vald: null, sak: null, text: '', handl: 0 };
    M.ljud.slinga('natt', 300, 0.5, 'lowpass'); M.ljud.styrka('natt', 0.04, 1);
    if (!M.under._lap) { M.under._lap = true; M.under.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-l]'), S = M.s; if (!b || M.paus) return; var a = b.getAttribute('data-l'), K = KAP[S.kap], p = S.vald ? K.plats.filter(function (x) { return x.id === S.vald; })[0] : null, k = b.getAttribute('data-k'), t = '', i;
      M.ljud.start(); M.ljud.klick();
      if (a === 'nasta') { if (S.kap < KAP.length - 1) borjaKap(M, S.kap + 1); else { S.snabbt = S.handl <= 32; slut(M); } return; }
      if (a === 'sak') { S.sak = S.sak === k && !S.vald ? null : k; S.vald = null; panel(M, S.sak ? SAKER[k] + '.' : S.text); return; }
      if (a === 'las') { kost(M); S.handl++; if (S.sak === 'brev') { S.f.last = 1; t = 'Det är inget dödsbud. Det är en inkallelse. Hennes yngste, Ramón, tolv år, ska inställa sig vid tredje bataljonen som trumslagare.'; } else { S.f.utkast = 1; t = '"Kära mor. Jag kan inte skriva det jag vill, för den som läser detta före er" – sedan är det överstruket. Någon har börjat samma brev många gånger.'; } efter(M, t); return; }
      if (a === 'ihop') { kost(M); S.handl++; var r = IHOP.filter(function (x) { return (x[0] === S.sak && x[1] === k) || (x[1] === S.sak && x[0] === k); })[0]; if (r) { delete S.har[r[0]]; delete S.har[r[1]]; S.har[r[2]] = 1; S.sak = r[2]; if (r[2] === 'typer') S.f.gjutit = 1; t = r[3]; } else t = 'Det blir ingenting av det.'; efter(M, t); return; }
      if (!p) return;
      kost(M); S.handl++;
      if (a === 'tala') t = p.tala(S);
      else if (a === 'ta') { S.tagit[p.id] = 1; S.har[p.ta[0]] = 1; t = p.ta[1]; }
      else if (a === 'ta2') { i = +b.getAttribute('data-i'); S.tagit[p.id + i] = 1; S.har[p.ta2[i][0]] = 1; t = p.ta2[i][1]; }
      else if (a === 'gor') t = p.gor[+b.getAttribute('data-i')].fn(S, M);
      else if (a === 'anv') t = p.anv && p.anv[k] ? p.anv[k](S, M) : 'Det går inte.';
      efter(M, t);
    }); }
    M.dom('');
  },
  borja: function (M) { borjaKap(M, 0); },
  ner: function (M, pos) {
    var S = M.s, K = KAP[S.kap], a = scen(M), hit = null; if (S.slutKap) return;
    K.plats.forEach(function (p) { if (p.om && !p.om(S)) return; var x = a.x + p.r[0] * a.b, y = a.y + p.r[1] * a.h, w = p.r[2] * a.b, h = p.r[3] * a.h, m = 8; if (pos.x >= x - m && pos.x <= x + w + m && pos.y >= y - m && pos.y <= y + h + m) { if (!hit || p.r[2] * p.r[3] < hit.r[2] * hit.r[3]) hit = p; } });
    if (!hit) return; S.vald = hit.id; S.sak = null; M.ljud.klick(); panel(M, typeof hit.se === 'function' ? hit.se(S) : hit.se);
  },
  steg: function () {},
  rita: function (M, c) {
    var S = M.s, K = KAP[S.kap], a = scen(M);
    c.fillStyle = '#0b0906'; c.fillRect(0, 0, M.B, M.H);
    function R(id) { var p = K.plats.filter(function (x) { return x.id === id; })[0]; if (!p || (p.om && !p.om(S))) return null; var x = a.x + p.r[0] * a.b, y = a.y + p.r[1] * a.h, w = p.r[2] * a.b, h = p.r[3] * a.h; return { x: x, y: y, w: w, h: h, cx: x + w / 2, cy: y + h / 2 }; }
    c.save(); c.beginPath(); c.rect(a.x, a.y, a.b, a.h); c.clip(); RITA[K.id](c, a, S, M, R); c.restore();
    c.strokeStyle = '#6b5330'; c.lineWidth = 2; c.strokeRect(a.x, a.y, a.b, a.h);
    // det som går att trycka på: en liten prick, och en ram runt det som är valt
    K.plats.forEach(function (p) { var r = R(p.id); if (!r) return; if (S.vald === p.id) { c.strokeStyle = '#f0d48a'; c.lineWidth = 2; c.setLineDash([5, 4]); c.strokeRect(r.x - 3, r.y - 3, r.w + 6, r.h + 6); c.setLineDash([]); c.fillStyle = '#f0d48a'; c.font = '13px Georgia, serif'; c.textAlign = 'center'; c.shadowColor = '#000'; c.shadowBlur = 5; c.fillText(p.namn, U.klam(r.cx, a.x + 50, a.x + a.b - 50), Math.max(a.y + 14, r.y - 8)); c.shadowBlur = 0; } else { c.fillStyle = 'rgba(240,212,138,' + (0.5 + 0.25 * Math.sin(M.t * 2.4 + p.r[0] * 9)) + ')'; c.beginPath(); c.arc(r.cx, r.y + 7, 3.2, 0, 6.3); c.fill(); } });
    // natten som går
    var bw = a.b * 0.4; c.fillStyle = 'rgba(0,0,0,0.5)'; U.rund(c, a.x + a.b - bw - 8, a.y + a.h + 8, bw, 6, 3); c.fill(); c.fillStyle = S.natt > NATT * 0.7 ? '#d9584a' : '#8fa8d0'; U.rund(c, a.x + a.b - bw - 8, a.y + a.h + 8, Math.max(3, bw * (1 - S.natt / NATT)), 6, 3); c.fill();
    M.status('Kapitel ' + (S.kap + 1) + ' av 3 · ' + K.namn);
  }
};
Mo.spel.lappar = function (opt) { return Mo.scen(DEF, opt); };
Mo.spel.lappar._KAP = KAP;
})();
