/* Fälttåget – duellen i palatset (ft_duellen.js). Värjor och ord, som i de gamla äventyrsspelen.

   López säger sitt och hugger. Spelaren svarar med ett argument, om han har ett som passar, och parerar.
   Bra argument gör ingen till en bättre fäktare: paraden är en sak för sig, och den blir svårare för
   varje omgång. Men runt omkring står tre människor och lyssnar, och den som håller ut så länge att
   argumenten blir sagda vinner över dem. Då sänker vakterna vapnen.

   Argumenten kommer från natten i tältet (S.arg) och från papperslapparna. Varianten "resning" är
   palatset 1867, efter ett förlorat Curupayty: då har folket på torget gett spelaren orden. */
(function () {
'use strict';
var FT = window.FT, Mo = FT.Mo, U = Mo.U;
// López ord och det som biter på dem. Samma argument som i tältet (ft_prat_data.js), så att den som lyssnade där känner igen dem.
var ORD = {
  arv: { arg: 'Ett land som hänger på en enda man dör med honom.', mot: 'Ett land behöver en hand, inte hundra!' },
  fel: { arg: 'Den som ingen vågar säga emot får aldrig veta när han har fel.', mot: 'Ett råd som grälar förlorar slaget medan det grälar!' },
  kongress: { arg: 'En omröstning där ingen kan säga nej är ingen omröstning.', mot: 'Kongressen gav mig makten enhälligt!' },
  soldater: { arg: 'Den som slåss för något eget håller ut längre än den som slåss för en herre.', mot: 'Fosterlandet behöver ett ansikte att dö för!' },
  tidningen: { arg: 'En regering som bara hör sitt eget eko går vilse.', mot: 'I krig är en fri press fiendens bästa spion!' },
  folket: { arg: 'De som bär kriget har aldrig fått frågan.', mot: 'Kvinnorna skänker sina smycken frivilligt!' },
  freden: { arg: 'Om landet inte klarar sig utan er har ni byggt det fel.', mot: 'Utan mig delar de landet mellan sig på en vecka!' },
  efterat: { arg: 'Bara en lag som gäller också den starkaste skyddar landet mot nästa starke man.', mot: 'Lagar är papper. Det är bajonetter som gäller!' }
};
var ALLA = Object.keys(ORD);
var HUGG = [{ id: 'hog', text: 'Han höjer värjan mot ditt huvud.', parad: 'Hög parad' }, { id: 'lag', text: 'Klingan sveper lågt, mot dina ben.', parad: 'Låg parad' }, { id: 'stot', text: 'Han gör ett utfall, rakt mot bröstet.', parad: 'Vik undan' }];
var TRE = {
  kanda: [{ namn: 'Don Saturio, tryckaren', vid: 2, rad: 'Don Saturio tar av sig mössan. Han håller den mot bröstet, som i kyrkan.' }, { namn: 'Ña Dolores från torget', vid: 4, rad: 'Ña Dolores går ett steg fram ur skuggan. Hon är inte rädd längre, och det syns.' }, { namn: 'Löjtnant Aquino', vid: 6, rad: 'Löjtnant Aquino sänker sin värja.' }],
  okanda: [{ namn: 'En gammal tjänare', vid: 3, rad: 'Den gamle tjänaren ställer ifrån sig ljusstaken. Han har slutat låtsas att han inte hör.' }, { namn: 'En kvinna från köket', vid: 5, rad: 'Kvinnan från köket går ett steg fram ur skuggan.' }, { namn: 'Vaktlöjtnanten', vid: 7, rad: 'Vaktlöjtnanten sänker sin värja.' }],
  resning: [{ namn: 'En student från torget', vid: 2, rad: 'Studenten i dörren upprepar dina ord, högt, så att de hörs ut i trappan.' }, { namn: 'En änka med ett barn på armen', vid: 4, rad: 'Änkan går rakt in i salen och ställer sig mitt på golvet. Ingen vakt rör henne.' }, { namn: 'Vaktlöjtnanten', vid: 6, rad: 'Vaktlöjtnanten sänker sin värja.' }]
};
function blanda(l, r) { l = l.slice(); for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = l[i]; l[i] = l[j]; l[j] = t; } return l; }

function nyRunda(M) {
  var S = M.s; if (!S.lek.length) S.lek = blanda(ALLA.filter(function (a) { return !S.sagt[a]; }).concat(ALLA.filter(function (a) { return S.sagt[a]; }).slice(0, 2)), M.rnd);
  S.runda++; S.ord = S.lek.shift(); S.hugg = HUGG[Math.floor(M.rnd() * 3)]; S.fas = 'ord'; S.valt = null; S.tPose = 0;
  if (FT.Tal && !M.test) FT.Tal.ko(['talt_' + S.ord + '_mot']);
  var val = S.har.filter(function (a) { return !S.sagt[a]; });
  M.dom('<div class="sg-ruta"><div class="sg-rad">Omgång ' + S.runda + ' · sagda argument: ' + S.antal + ' av ' + S.behov + '</div><div class="sg-text">' + (S.sist ? '<p class="sg-gammal">' + U.esc(S.sist) + '</p>' : '') +
    '<p class="sg-rost">– ' + U.esc(ORD[S.ord].mot) + '</p><p>' + U.esc(S.hugg.text) + ' Vad svarar du?</p></div><div class="sg-val">' +
    val.map(function (a) { return '<button class="mo-b" data-d="ord" data-a="' + a + '">' + U.esc(ORD[a].arg) + '</button>'; }).join('') + '<button class="mo-b liten" data-d="ord" data-a="">Parera utan ord</button></div></div>');
}
function paradFas(M) {
  var S = M.s; S.fas = 'parad'; S.tid = S.fonster = Math.max(1.3, 2.9 - 0.16 * S.runda - (S.variant === 'resning' ? 0.3 : 0)) * (M.test ? 100 : 1);
  var kn = blanda(HUGG, M.rnd);
  M.dom('<div class="sg-ruta"><div class="sg-rad">' + U.esc(S.hugg.text) + '</div><div style="height:8px;background:rgba(0,0,0,.5);border-radius:4px;margin:2px 0 10px;overflow:hidden"><div id="du-tid" style="height:100%;width:100%;background:#d9b45a"></div></div><div class="mo-kn" style="margin:0">' +
    kn.map(function (h) { return '<button class="mo-b" style="flex:1;padding:14px 6px" data-d="parad" data-h="' + h.id + '">' + h.parad + '</button>'; }).join('') + '</div></div>');
}
function efter(M, traff) {
  var S = M.s, rader = [], a = S.valt, ratt = a && a === S.ord;
  if (traff) { S.uth--; S.blixt = 0.4; S.rygg = 0.001; M.ljud.brus(0.2, 900, 0.8, 0.3); M.ljud.illa(); rader.push(S.uth > 0 ? 'Klingan går igenom din gard. Du tvingas ett steg bakåt, mot väggen.' : 'Klingan slår värjan ur din hand.'); }
  else { M.ljud.klang(1); rader.push('Stål mot stål. Du håller din plats.'); }
  if (ratt) {
    S.sagt[a] = true; S.antal++; if (FT.Tal && !M.test) FT.Tal.ko(['talt_' + a + '_arg']); rader.push('Dina ord hänger kvar i salen. López svarar inte genast, för första gången i kväll.');
    S.tre.forEach(function (p, i) { if (p.vid === S.antal) { S.vunna = i + 1; rader.push(p.rad); M.ljud.bra(); } });
  } else if (a) rader.push('– Det var inte det jag sade, fnyser López. Svara på det jag säger! Orden får du spara till rätt tillfälle.');
  S.sist = rader.join(' ');
  if (S.antal >= S.behov) { S.fas = 'slut'; S.seger = true; S.slutT = 0; M.dom('<div class="sg-ruta"><div class="sg-text"><p>' + U.esc(S.sist) + '</p></div></div>'); return; }
  var slutOrd = S.har.every(function (x) { return S.sagt[x]; });           // inget mer att säga, eller armen är slut
  if (S.uth > 0 && (slutOrd || S.runda >= 14)) { S.sist += slutOrd ? ' Du har inga fler ord, och López vet det. Han fäktar nu bara för att bli klar.' : ' Armen lyder inte längre.'; S.uth = 0; }
  if (S.uth <= 0) { S.fas = 'slut'; S.seger = false; S.slutT = 0; M.dom('<div class="sg-ruta"><div class="sg-text"><p>' + U.esc(S.sist) + '</p></div></div>'); return; }
  nyRunda(M);
}
function slut(M) {
  var S = M.s, res = S.variant === 'resning';
  if (S.seger) M.klar({ grad: S.uth >= 4 ? 'lysande' : 'seger', rubrik: 'Vakterna sänker vapnen', rader: ['Bakom löjtnanten sänker vakterna sina gevär, en efter en. Ingen har gett order om det.', 'López står kvar med värjan i handen och ser sig om i sin egen sal. Det finns ingen kvar att befalla. Han har fortfarande inte förlorat duellen, och det spelar ingen roll.', res ? 'Utanför, på torget, har någon börjat ringa i kyrkklockorna.' : 'Utanför, i den tomma staden, tänds ett ljus i ett fönster. Sedan ett till.'], igen: false, data: { sagda: S.antal, uth: S.uth } });
  else M.klar({ grad: 'nederlag', rubrik: 'López har ett svar på allt', rader: [S.har.length < S.behov ? 'Du hade ' + S.har.length + ' argument, och det hade behövts ' + S.behov + ' för att nå alla tre som stod och lyssnade. Orden tog slut före krafterna.' : 'Du sade ' + S.antal + ' av de ' + S.behov + ' argument som hade behövts. Sedan orkade armen inte mer.', 'De tre i skuggan ser ner i golvet. Vakterna leder bort dig.'], data: { sagda: S.antal } });
}

var DEF = {
  id: 'duellen', titel: 'Duellen i palatset', igen: true,
  intro: ['Palatset är tomt, så när som på vakten. López har kommit för att hämta det han inte vill lämna kvar, och du väntar på honom i stora salen med en värja.', 'Han är en bättre fäktare än du. Men det står tre människor i skuggan och lyssnar.'],
  hjalp: ['López säger något och hugger. Svara med det argument som biter på just det han säger, om du har det. Annars parerar du utan ord.', 'Sedan paraden: tryck på den som stämmer med hugget, innan tiden är ute. Den blir kortare för varje omgång.', 'Argument gör dig inte till en bättre fäktare. Men när tillräckligt många är sagda har du vunnit över de tre.', 'Ett argument på fel ställe går inte förlorat. Det sparas.'],
  init: function (M) {
    var k = M.krig || {}, variant = k.variant || (M.opt && M.opt.variant) || '', fritt = !!(M.opt && M.opt.fritt), har = (k.arg || []).filter(function (a) { return ORD[a]; });
    if (fritt || variant === 'resning') har = ALLA.slice();
    var kanda = !!(k.flag && k.flag.lappar), tre = variant === 'resning' ? TRE.resning : (kanda || fritt) ? TRE.kanda : TRE.okanda;
    M.s = { variant: variant, har: har, sagt: {}, antal: 0, behov: tre[2].vid, tre: tre, vunna: 0, uth: 5, runda: 0, lek: [], sist: '', fas: 'ord', blixt: 0, rygg: 0, tPose: 0 };
    M.ljud.slinga('sal', 200, 0.4, 'lowpass'); M.ljud.styrka('sal', 0.03, 1);
    if (!M.under._du) { M.under._du = true; M.under.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-d]'), S = M.s; if (!b || M.paus) return; M.ljud.start();
      if (b.getAttribute('data-d') === 'ord' && S.fas === 'ord') { S.valt = b.getAttribute('data-a') || null; M.ljud.klick(); paradFas(M); }
      else if (b.getAttribute('data-d') === 'parad' && S.fas === 'parad') efter(M, b.getAttribute('data-h') !== S.hugg.id);
    }); }
    M.dom('');
  },
  borja: function (M) {
    var S = M.s;
    M.dom('<div class="sg-ruta"><div class="sg-text"><p>' + (S.variant === 'resning' ? 'Folket på torget har gett dig orden. Du har alla åtta argument.' : 'Du har ' + S.har.length + (S.har.length === 1 ? ' argument' : ' argument') + ' med dig. För att vinna över alla tre behövs ' + S.behov + '.') + '</p>' +
      '<p>I skuggan står ' + U.esc(S.tre.map(function (p) { return p.namn.charAt(0).toLowerCase() + p.namn.slice(1); }).join(', ').replace(/, ([^,]*)$/, ' och $1')) + '.</p><p class="sg-rost">– Så det är du, säger López, och drar sin värja. Då får du säga det du har att säga medan du kan.</p></div><div class="sg-val"><button class="mo-b gron" data-d="start">En garde</button></div></div>');
    M.under.querySelector('[data-d=start]').addEventListener('click', function (ev) { ev.stopPropagation(); M.ljud.start(); M.ljud.klang(0.8); nyRunda(M); });
  },
  steg: function (M, dt) {
    var S = M.s; S.tPose += dt; if (S.blixt) S.blixt = Math.max(0, S.blixt - dt); if (S.rygg) { S.rygg += dt; if (S.rygg > 0.6) S.rygg = 0; }
    if (S.fas === 'parad') { S.tid -= dt; var e = document.getElementById('du-tid'); if (e) { e.style.width = Math.max(0, 100 * S.tid / S.fonster) + '%'; if (S.tid / S.fonster < 0.35) e.style.background = '#d9584a'; } if (S.tid <= 0) efter(M, true); }
    if (S.fas === 'slut') { S.slutT += dt; if (S.slutT > 2.2) slut(M); }
  },
  rita: function (M, c) {
    var S = M.s, B = M.B, H = M.H, gy = H * (M.portratt ? 0.36 : 0.56), s = Math.max(0.75, Math.min(B / 520, H / 600)), i;
    // salen: natt, höga fönster, pelare och rutigt golv
    var g = c.createLinearGradient(0, 0, 0, gy); g.addColorStop(0, '#0e0d14'); g.addColorStop(1, '#221c22'); c.fillStyle = g; c.fillRect(0, 0, B, gy);
    for (i = 0; i < 4; i++) { var fx = B * (0.14 + i * 0.24), fw = B * 0.1; c.fillStyle = '#1c2740'; U.rund(c, fx - fw / 2, gy - 190 * s, fw, 150 * s, fw / 2); c.fill(); U.glod(c, fx, gy - 120 * s, 90 * s, '140,170,230', 0.16); c.strokeStyle = '#0e0d14'; c.lineWidth = 3; c.beginPath(); c.moveTo(fx, gy - 190 * s); c.lineTo(fx, gy - 40 * s); c.moveTo(fx - fw / 2, gy - 115 * s); c.lineTo(fx + fw / 2, gy - 115 * s); c.stroke(); }
    for (i = 0; i < 5; i++) { var kx = B * (0.02 + i * 0.24); c.fillStyle = '#2e2830'; c.fillRect(kx - 8 * s, 0, 16 * s, gy); c.fillStyle = '#3a323c'; c.fillRect(kx - 12 * s, gy - 10 * s, 24 * s, 10 * s); }
    c.fillStyle = '#1a1518'; c.fillRect(0, gy, B, H - gy);
    for (i = -6; i < 16; i++) for (var j = 0; j < 4; j++) { if ((i + j) % 2) continue; var y0 = gy + j * 26 * s, y1 = y0 + 26 * s, p0 = 1 + j * 0.34, p1 = 1 + (j + 1) * 0.34; c.fillStyle = 'rgba(150,130,120,0.16)'; c.beginPath(); c.moveTo(B / 2 + (i - 5) * 40 * s * p0, y0); c.lineTo(B / 2 + (i - 4) * 40 * s * p0, y0); c.lineTo(B / 2 + (i - 4) * 40 * s * p1, y1); c.lineTo(B / 2 + (i - 5) * 40 * s * p1, y1); c.closePath(); c.fill(); }
    // de tre i skuggan: en lykta tänds för var och en som är vunnen
    S.tre.forEach(function (p, i) { var x = B * (0.3 + i * 0.2), y = gy + 4 * s, vunnen = i < S.vunna; if (vunnen) U.glod(c, x, y - 40 * s, 60 * s, '255,206,130', 0.45); c.fillStyle = vunnen ? '#4a3e34' : '#15121a'; c.beginPath(); c.moveTo(x - 11 * s, y); c.lineTo(x - 9 * s, y - 44 * s); c.lineTo(x + 9 * s, y - 44 * s); c.lineTo(x + 11 * s, y); c.closePath(); c.fill(); c.beginPath(); c.arc(x, y - 52 * s, 7.5 * s, 0, 6.3); c.fill(); if (vunnen) { c.fillStyle = '#ffe2a0'; c.beginPath(); c.arc(x + 13 * s, y - 30 * s, 3 * s, 0, 6.3); c.fill(); } });
    // fäktarna: du till vänster, López till höger. Ju mindre krafter, desto närmare väggen.
    var bas = B * (0.2 + 0.05 * S.uth), fy = gy + 78 * s, hh = 120 * s, rygg = S.rygg ? Math.sin(S.rygg / 0.6 * Math.PI) * 10 * s : 0, dx = bas - rygg, lx = dx + 96 * s - (S.fas === 'parad' ? 8 * s : 0);
    function fakt(x, vand, rock, extra, pose) {
      c.save(); c.translate(x, fy); c.scale(vand, 1);
      c.fillStyle = rock; c.beginPath(); c.moveTo(-hh * 0.13, -hh * 0.76); c.lineTo(hh * 0.13, -hh * 0.76); c.lineTo(hh * 0.15, -hh * 0.34); c.lineTo(hh * 0.22, 0); c.lineTo(hh * 0.1, 0); c.lineTo(hh * 0.02, -hh * 0.32); c.lineTo(-hh * 0.1, 0); c.lineTo(-hh * 0.22, 0); c.lineTo(-hh * 0.15, -hh * 0.34); c.closePath(); c.fill();
      c.fillStyle = '#b08a6a'; c.beginPath(); c.arc(0, -hh * 0.86, hh * 0.085, 0, 6.3); c.fill();
      if (extra) { c.fillStyle = '#1a1410'; c.beginPath(); c.arc(0, -hh * 0.82, hh * 0.085, 0.1, 3.04); c.fill(); c.fillStyle = '#c9a44e'; c.fillRect(-hh * 0.17, -hh * 0.77, hh * 0.09, hh * 0.035); c.fillRect(hh * 0.08, -hh * 0.77, hh * 0.09, hh * 0.035); c.fillStyle = '#a02a22'; c.fillRect(-hh * 0.13, -hh * 0.5, hh * 0.26, hh * 0.04); }
      var ax = hh * 0.13, ay = -hh * 0.68, vink = pose === 'hog' ? -1.0 : pose === 'lag' ? 0.55 : pose === 'stot' ? 0.02 : -0.35, hx = ax + Math.cos(vink) * hh * 0.24, hy = ay + Math.sin(vink) * hh * 0.24;
      c.strokeStyle = rock; c.lineWidth = hh * 0.06; c.lineCap = 'round'; c.beginPath(); c.moveTo(ax, ay); c.lineTo(hx, hy); c.stroke();
      c.strokeStyle = '#d8dce6'; c.lineWidth = Math.max(1.5, hh * 0.016); c.beginPath(); c.moveTo(hx, hy); c.lineTo(hx + Math.cos(vink) * hh * 0.62, hy + Math.sin(vink) * hh * 0.62); c.stroke();
      c.strokeStyle = '#c9a44e'; c.lineWidth = hh * 0.03; c.beginPath(); c.moveTo(hx - Math.sin(vink) * hh * 0.05, hy + Math.cos(vink) * hh * 0.05); c.lineTo(hx + Math.sin(vink) * hh * 0.05, hy - Math.cos(vink) * hh * 0.05); c.stroke();
      c.restore();
    }
    var lp = S.fas === 'ord' || S.fas === 'parad' ? (S.hugg ? S.hugg.id : null) : null;
    fakt(dx, 1, '#3a3028', false, S.fas === 'slut' && !S.seger ? 'lag' : S.fas === 'parad' ? lp : null);
    fakt(lx, -1, '#1d2a52', true, S.fas === 'slut' && S.seger ? 'lag' : lp);
    if (S.blixt) { c.fillStyle = 'rgba(255,220,200,' + S.blixt * 0.6 + ')'; c.fillRect(0, 0, B, H); }
    // krafterna
    for (i = 0; i < 5; i++) { c.fillStyle = i < S.uth ? '#d9b45a' : 'rgba(217,180,90,0.2)'; U.rund(c, 12 + i * 20, gy + 112 * s, 15, 7, 3); c.fill(); }
    c.fillStyle = 'rgba(234,223,196,0.75)'; c.font = '11.5px Georgia, serif'; c.textAlign = 'left'; c.fillText('krafter', 12, gy + 132 * s);
    M.status(S.fas === 'parad' ? 'Parera!' : 'Sagda argument: ' + S.antal + ' av ' + S.behov);
  }
};
Mo.spel.duellen = function (opt) { var M = Mo.scen(DEF, opt); return M; };
Mo.spel.duellen._ORD = ORD;
})();
