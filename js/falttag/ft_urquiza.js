/* Fälttåget – uppdraget Urquiza i Entre Ríos (ft_urquiza.js). Två led i en kedja.

   1. Smyg mellan lägereldarna i Urquizas ryttarläger och tjuvlyssna vid tre av dem. Man hör bäst
      i kanten av eldskenet: för nära blir man sedd, för långt bort hörs ingenting. Posterna går sina
      ronder med lykta. Blir Rojas upptäckt flyr han till häst, utan strid, och uppdraget är över.
   2. Vid den sista elden sitter en gammal förman. Rojas sköter snacket, med det han har hört som
      argument. Han är ful nog att sprida rykten, dra nödlögner och spela på alla strängar,
      men den som ljuger två gånger blir genomskådad. */
(function () {
'use strict';
var FT = window.FT, Mo = FT.Mo, U = Mo.U;

var ELDAR = [
  { id: 'sold', x: 0.2, y: 0.72, namn: 'gauchos från Gualeguay', hort: '"Fyra månader utan sold. Och hästen jag red hit på är min egen, för statens tog de i våras."',
    arg: 'Ni har inte fått sold på fyra månader, och ni rider era egna hästar.', svar: '– Fyra månader, säger förmannen. Det är fem för dem som kom först. Han spottar i elden.' },
  { id: 'porteno', x: 0.5, y: 0.46, namn: 'en far och hans söner', hort: '"Min far slogs mot Buenos Aires vid Cepeda. Och nu ska mina pojkar dö för Buenos Aires? För Mitre?"',
    arg: 'Era fäder slogs mot Buenos Aires vid Cepeda. Nu ska ni dö för Mitre.', svar: '– Jag var med vid Cepeda, säger han långsamt. Jag hade en bror där. Han har slutat röra i elden.' },
  { id: 'brasil', x: 0.8, y: 0.74, namn: 'några gamla lansiärer', hort: '"Vi jagade kejsarens soldater vid Ituzaingó. Nu ska vi gå bakom dem och bära deras packning."',
    arg: 'Ni slog kejsarens armé vid Ituzaingó. Nu ska ni marschera bakom den.', svar: '– Ituzaingó. Han säger ordet som man säger namnet på en gammal häst. Det hade jag inte trott att en främling kunde.' },
  { id: 'hastar', x: 0.74, y: 0.2, namn: 'officerarna', vakt: true, hort: '"Trettiotusen hästar har generalen sålt till brasilianarna. Kriget kunde vara i tio år för hans del."',
    arg: 'Generalen har sålt trettiotusen hästar till brasilianarna. Han blir rik på det här kriget, och ni blir det inte.', svar: '– Det där säger man inte högt, säger förmannen. Sedan, lägre: men det är sant. Jag drev själv fyratusen av dem till floden.' }
];
var FORMAN = { x: 0.26, y: 0.2 };
var POSTER = [{ v: [[0.34, 0.1], [0.34, 0.5]], f: 0 }, { v: [[0.64, 0.5], [0.94, 0.44], [0.64, 0.3]], f: 0.4 }];

function yta(M) { var y0 = 54, h = (M.portratt ? M.H * 0.6 : M.H - 110) - y0; return { x: 8, y: y0, b: M.B - 16, h: h, s: Math.min(M.B - 16, h) }; }
function px(a, p) { return [a.x + p[0] * a.b, a.y + p[1] * a.h]; }
function post(P, t) {            // var en post står vid tiden t: fram och tillbaka längs sina punkter
  var v = P.v, n = v.length - 1, L = [], tot = 0, i; for (i = 0; i < n; i++) { var d = Math.hypot(v[i + 1][0] - v[i][0], v[i + 1][1] - v[i][1]); L.push(d); tot += d; }
  var u = ((t * 0.055 + P.f * tot) % (2 * tot)); if (u > tot) u = 2 * tot - u;
  for (i = 0; i < n; i++) { if (u <= L[i]) return [U.lerp(v[i][0], v[i + 1][0], u / L[i]), U.lerp(v[i][1], v[i + 1][1], u / L[i])]; u -= L[i]; }
  return v[n];
}

// ═════════ Samtalet ═════════
function rundor(S) {
  var horda = ELDAR.filter(function (e) { return S.hort[e.id]; });
  function argval() { return horda.filter(function (e) { return !S.sagt[e.id]; }).map(function (e) { return { t: e.arg, liten: 'Det hörde du vid elden hos ' + e.namn + '.', p: 2, svar: e.svar, gor: function () { S.sagt[e.id] = 1; } }; }); }
  function rykte() { return { t: 'Sprid ett rykte: generalen har redan gjort upp med López i hemlighet', liten: 'Det är inte sant. Men det låter sant.', lögn: true, p: 2, svar: '– Har han? Förmannen ser länge på dig. Det skulle förklara ett och annat.', sedd: '– Först var du hästhandlare. Nu vet du vad generaler gör i hemlighet. Förmannen ler utan värme. Vilken av er ska jag tro på?' }; }
  return [
    { fraga: 'Förmannen ser upp utan att resa sig. Han är gammal, bred över händerna och har en kniv i bältet som är äldre än du. – Du är inte härifrån, säger han. Vad vill du vid min eld?',
      val: [{ t: 'Säg som det är: jag kommer från andra sidan floden, och jag vill inte behöva skjuta på er', p: 2, svar: '– Det var åtminstone rakt, säger han, och flyttar sig en aning så att det finns plats på stocken.' },
        { t: 'En nödlögn: jag är hästhandlare från Corrientes och söker natthärbärge', liten: 'Tryggare för stunden.', lögn: true, p: 0, svar: '– Hästhandlare. Han ser på dina stövlar, som är soldatstövlar, och säger ingenting mer om saken.' },
        { t: 'Smickra honom: det sägs att ingen man i Entre Ríos läser en häst som ni', p: 1, svar: '– Det sägs mycket, säger han. Men han ser inte missnöjd ut.' }] },
    { fraga: '– Generalen har gett order om marsch, säger han. Vi har alltid ridit när generalen har sagt rid. Varför skulle det vara annorlunda nu?', val: function () { return argval().concat([rykte()]); } },
    { fraga: '– Det är en sak, säger förmannen. En sak räcker inte för att sexhundra man ska sadla om.', val: function () { return argval().concat(S.ljugit < 2 ? [rykte()].filter(function () { return !S.rykte; }) : []).concat([{ t: 'Spela på hans stolthet: männen följer inte generalen. De följer er', p: 1, svar: '– Det är möjligt, säger han. Det är möjligt att det är så.' }]); } },
    { fraga: 'Han är tyst en lång stund. Runt de andra eldarna har samtalen dött ut. – Och om vi rider hem, säger han. Vad händer med oss då?',
      val: [{ t: 'Ingen kan hänga tiotusen man. Rid i grupper om tio och tjugo, åt olika håll, före gryningen', liten: 'Det är sant, och det är praktiskt.', p: 2, svar: '– Tio och tjugo, upprepar han. Han räknar redan.' },
        { t: 'Tänk på pojkarna vid elden där borta. Vill ni bära hem dem över sadeln?', liten: 'En sträng som går att spela på.', p: 1, svar: '– Det där var fult sagt, säger han. Men han ser bort mot elden där pojkarna sitter.' },
        { t: 'Lova något: López ger var och en som rider hem ett stycke land', liten: 'Det kan du inte lova.', lögn: true, p: -1, svar: '– Land. Av en man som inte har råd med skor till sina soldater. Han skakar på huvudet.' }] }
  ];
}
function samtal(M) {
  var S = M.s, R = rundor(S), r = R[S.runda];
  if (!r) { avsluta(M); return; }
  var val = typeof r.val === 'function' ? r.val() : r.val; S.val = val;
  M.dom('<div class="sg-ruta"><div class="sg-rad">Vid förmannens eld · ' + (S.runda + 1) + ' av ' + R.length + '</div><div class="sg-text">' + (S.sist ? '<p class="sg-gammal">' + U.esc(S.sist) + '</p>' : '') + '<p>' + U.esc(r.fraga) + '</p></div><div class="sg-val">' +
    val.map(function (v, i) { return '<button class="mo-b" data-u="val" data-i="' + i + '">' + U.esc(v.t) + (v.liten ? '<small>' + U.esc(v.liten) + '</small>' : '') + '</button>'; }).join('') + '</div></div>');
}
function avsluta(M) {
  var S = M.s, p = S.poang, grad = p >= 7 ? 'lysande' : p >= 5 ? 'seger' : p >= 3 ? 'taktisk' : 'nederlag', rader, saker = [];
  if (grad === 'lysande' || grad === 'seger') { rader = ['Förmannen reser sig, och det tar tid. – Sadla, säger han, inte högt. Ordet går från eld till eld utan att någon ropar.', 'Tre nätter senare är lägret halvtomt. Ryttarna har ridit hem i grupper om tio och tjugo, och ingen officer vågar stoppa dem. När du går lägger förmannen sin kikare i din hand. – Jag ska inte se efter fler fiender, säger han.']; saker.push('kikare'); }
  else if (grad === 'taktisk') rader = ['– Jag ska tänka på saken, säger förmannen. Det är mer än han har sagt till någon på fyra månader.', 'Några hundra rider hem under veckan som följer, men lägret står kvar. Rojas rider hela natten för att hinna undan patrullen som förmannen inte hindrade.'];
  else rader = ['Förmannen lyssnar till slut, och ser sedan in i elden. – Rid härifrån medan jag fortfarande inte har sett dig, säger han.', S.ljugit >= 2 ? 'Han litar inte på en man som ljuger två gånger vid samma eld.' : 'Det du hade att komma med räckte inte.'];
  if (S.hort.hastar) saker.push('tobak');
  M.klar({ grad: grad, rubrik: 'Vid förmannens eld', rader: rader, data: { skadad: 'rojas', saker: saker, xp: S.hort.hastar ? 1 : 0 } });
}

var DEF = {
  id: 'urquiza', titel: 'Urquiza i Entre Ríos',
  intro: ['Juni 1865. General Urquiza har samlat åttatusen ryttare från Entre Ríos i lägret vid Basualdo. De ska marschera mot Paraguay, och ingen av dem vill det.', 'Teniente Rojas går in ensam i natt. Först lyssnar han. Sedan talar han.'],
  hjalp: ['Tryck dit Rojas ska smyga. Håll dig i kanten av eldskenet: där hörs samtalen, och där syns du inte.', 'För nära elden blir du sedd. Posterna med lykta ser dig också. Mätaren upptill visar hur nära det är.', 'Lyssna vid tre eldar. Gå sedan till förmannens eld uppe till vänster.', 'Officerarnas eld är bevakad men värd besväret.'],
  init: function (M) {
    M.s = { fas: 'smyg', x: 0.06, y: 0.95, mx: 0.06, my: 0.95, sedd: 0, hort: {}, lyss: {}, sagt: {}, poang: 0, ljugit: 0, runda: 0, marg: Mo.marg(M.krig, 'rojas') };
    M.ljud.slinga('natt', 300, 0.5, 'lowpass'); M.ljud.styrka('natt', 0.05, 1); M.ljud.slinga('eld', 900, 0.8); M.ljud.styrka('eld', 0.02, 1);
    if (!M.under._urq) { M.under._urq = true; M.under.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-u]'), S = M.s; if (!b || M.paus || S.fas !== 'tal') return; var v = S.val[+b.getAttribute('data-i')]; M.ljud.start(); M.ljud.klick();
      var genomskadad = v.lögn && S.ljugit >= 1 && v.sedd; if (v.lögn) { S.ljugit++; if (v.sedd) S.rykte = true; }
      if (v.gor) v.gor(); S.poang += genomskadad ? -2 : v.p; S.sist = genomskadad ? v.sedd : v.svar; S.runda++; samtal(M);
    }); }
    M.dom('');
  },
  borja: function (M) { M.dom('<div class="sg-ruta"><div class="sg-text"><p>Tryck dit Rojas ska smyga. Lyssna vid tre eldar, i kanten av skenet.</p></div></div>'); },
  ner: function (M, p) { var S = M.s, a = yta(M); if (S.fas !== 'smyg') return; S.mx = U.klam((p.x - a.x) / a.b, 0.02, 0.98); S.my = U.klam((p.y - a.y) / a.h, 0.02, 0.98); },
  dra: function (M, p, nere) { if (nere) DEF.ner(M, p); },
  steg: function (M, dt) {
    var S = M.s, a = yta(M), i;
    if (S.fas === 'flykt') { S.flykt += dt; S.x -= dt * 0.5; if (S.flykt > 1.8) M.klar({ grad: 'nederlag', rubrik: 'Upptäckt', rader: ['Någon ropar. Rojas springer inte mot eldarna utan från dem, till hästen han band vid bäcken, och rider utan att se sig om. Ingen skjuter efter en ensam ryttare i mörkret.', 'Lägret är varnat. I morgon marscherar ryttarna, om än motvilligt.'], data: {} }); return; }
    if (S.fas !== 'smyg') return;
    var dx = (S.mx - S.x) * a.b, dy = (S.my - S.y) * a.h, d = Math.hypot(dx, dy), fart = a.s * 0.12 * dt;
    if (d > 1) { var k = Math.min(1, fart / d); S.x += (S.mx - S.x) * k; S.y += (S.my - S.y) * k; S.gar = true; } else S.gar = false;
    var fara = 0, me = px(a, [S.x, S.y]), nHort = Object.keys(S.hort).length;
    ELDAR.forEach(function (e) {
      var ep = px(a, [e.x, e.y]), av = Math.hypot(me[0] - ep[0], me[1] - ep[1]), inre = a.s * (e.vakt ? 0.115 : 0.085), yttre = a.s * 0.19;
      if (av < inre) fara = Math.max(fara, 0.4);
      else if (av < yttre && !S.hort[e.id]) { S.lyss[e.id] = (S.lyss[e.id] || 0) + dt / (e.vakt ? 4.5 : 3.5); if (S.lyss[e.id] >= 1) { S.hort[e.id] = true; M.ljud.bra(); M.dom('<div class="sg-ruta"><div class="sg-rad">Vid elden hos ' + U.esc(e.namn) + '</div><div class="sg-text"><p class="sg-rost">' + U.esc(e.hort) + '</p><p>' + (Object.keys(S.hort).length >= 3 ? 'Du har hört nog. Förmannens eld är den uppe till vänster.' : 'Det minns du. ' + (3 - Object.keys(S.hort).length) + ' till.') + '</p></div></div>'); } }
    });
    POSTER.forEach(function (P) { var pp = px(a, post(P, M.t)), av = Math.hypot(me[0] - pp[0], me[1] - pp[1]); if (av < a.s * 0.13) fara = Math.max(fara, 0.5); });
    S.sedd = U.klam(S.sedd + (fara ? fara / S.marg : -0.22) * dt, 0, 1);
    if (fara && Math.floor(M.t * 3) !== Math.floor((M.t - dt) * 3)) M.ljud.ton(220, 200, 0.06, 'triangle', 0.05);
    if (S.sedd >= 1) { S.fas = 'flykt'; S.flykt = 0; M.dom(''); M.ljud.illa(); M.toast('– Vem där?', 2); return; }
    if (nHort >= 3) { var fp = px(a, [FORMAN.x, FORMAN.y]); if (Math.hypot(me[0] - fp[0], me[1] - fp[1]) < a.s * 0.13) { S.fas = 'tal'; S.sist = ''; samtal(M); } }
    M.status('Hört: ' + nHort + ' av 3' + (nHort >= 3 ? ' · gå till förmannens eld' : ''));
  },
  rita: function (M, c) {
    var S = M.s, a = yta(M), i, tal = S.fas === 'tal';
    c.fillStyle = '#070a07'; c.fillRect(0, 0, M.B, M.H);
    if (tal) {                    // närbild: elden, förmannen på sin stock och Rojas på huk
      var ex = M.B / 2, ey = Math.max(150, M.H * 0.3), s = Math.max(0.8, Math.min(M.B / 520, M.H / 640)), fl = 0.9 + 0.1 * Math.sin(M.t * 11) * Math.sin(M.t * 5.3);
      U.glod(c, ex, ey, 260 * s * fl, '255,150,60', 0.42); c.fillStyle = '#2a1c10'; c.fillRect(ex - 36 * s, ey + 6 * s, 72 * s, 7 * s);
      for (i = 0; i < 5; i++) { c.fillStyle = i % 2 ? '#ffb040' : '#ff7a20'; c.beginPath(); c.moveTo(ex - 22 * s + i * 11 * s, ey + 6 * s); c.quadraticCurveTo(ex - 20 * s + i * 11 * s + Math.sin(M.t * 7 + i) * 5 * s, ey - 22 * s, ex - 16 * s + i * 11 * s, ey - (30 + 12 * Math.sin(M.t * 9 + i * 2)) * s); c.quadraticCurveTo(ex - 10 * s + i * 11 * s, ey - 12 * s, ex - 10 * s + i * 11 * s, ey + 6 * s); c.fill(); }
      c.fillStyle = '#3a2a1c'; c.fillRect(ex + 60 * s, ey + 2 * s, 80 * s, 12 * s);
      c.fillStyle = '#4a3020'; c.beginPath(); c.moveTo(ex + 76 * s, ey + 2 * s); c.quadraticCurveTo(ex + 70 * s, ey - 60 * s, ex + 100 * s, ey - 66 * s); c.quadraticCurveTo(ex + 132 * s, ey - 60 * s, ex + 126 * s, ey + 2 * s); c.closePath(); c.fill();
      c.fillStyle = '#b08060'; c.beginPath(); c.arc(ex + 100 * s, ey - 76 * s, 12 * s, 0, 6.3); c.fill(); c.fillStyle = '#d8d4cc'; c.beginPath(); c.arc(ex + 100 * s, ey - 70 * s, 12 * s, 0.2, 2.94); c.fill();
      c.fillStyle = '#1a1410'; c.beginPath(); c.ellipse(ex + 100 * s, ey - 86 * s, 26 * s, 5 * s, 0, 0, 6.3); c.fill(); c.beginPath(); c.ellipse(ex + 100 * s, ey - 91 * s, 12 * s, 8 * s, 0, 3.14, 6.28); c.fill();
      c.fillStyle = '#2c2a36'; c.beginPath(); c.moveTo(ex - 124 * s, ey + 12 * s); c.quadraticCurveTo(ex - 128 * s, ey - 44 * s, ex - 100 * s, ey - 50 * s); c.quadraticCurveTo(ex - 74 * s, ey - 44 * s, ex - 78 * s, ey + 12 * s); c.closePath(); c.fill(); c.fillStyle = '#8a644a'; c.beginPath(); c.arc(ex - 100 * s, ey - 60 * s, 11 * s, 0, 6.3); c.fill();
      // hur långt han har kommit: glöden i förmannens blick, som en rad små eldar
      for (i = 0; i < 7; i++) { c.fillStyle = i < S.poang ? '#f0d48a' : 'rgba(240,212,138,0.2)'; c.beginPath(); c.arc(ex - 54 * s + i * 18 * s, ey + 50 * s, 4.5 * s, 0, 6.3); c.fill(); }
      M.status('Förmannen lyssnar'); return;
    }
    c.fillStyle = '#0e140d'; c.fillRect(a.x, a.y, a.b, a.h);
    // tält och hästar i mörkret
    var r = U.rng(9); for (i = 0; i < 16; i++) { var tx = a.x + r() * a.b, ty = a.y + r() * a.h; c.fillStyle = 'rgba(70,74,60,0.5)'; c.beginPath(); c.moveTo(tx - 12, ty + 8); c.lineTo(tx, ty - 9); c.lineTo(tx + 12, ty + 8); c.closePath(); c.fill(); }
    var nH = Object.keys(S.hort).length, alla = ELDAR.concat([{ x: FORMAN.x, y: FORMAN.y, forman: true }]);
    alla.forEach(function (e) {
      var p = px(a, [e.x, e.y]), fl = 0.9 + 0.1 * Math.sin(M.t * 9 + e.x * 30), yttre = a.s * (e.forman ? 0.13 : 0.19), inre = a.s * (e.vakt ? 0.115 : 0.085);
      U.glod(c, p[0], p[1], yttre * 1.15 * fl, e.forman && nH >= 3 ? '255,214,120' : '255,150,60', e.forman && nH < 3 ? 0.14 : 0.36);
      if (!e.forman) { c.strokeStyle = 'rgba(255,120,80,0.35)'; c.lineWidth = 1; c.setLineDash([3, 4]); c.beginPath(); c.arc(p[0], p[1], inre, 0, 6.3); c.stroke(); c.setLineDash([]); }
      c.fillStyle = '#ffb040'; c.beginPath(); c.arc(p[0], p[1], 4.5, 0, 6.3); c.fill();
      for (var k = 0; k < (e.forman ? 1 : 4); k++) { var an = k * 1.57 + e.x * 9, q = [p[0] + Math.cos(an) * inre * 0.55, p[1] + Math.sin(an) * inre * 0.55]; c.fillStyle = '#1c1610'; c.beginPath(); c.arc(q[0], q[1], 5, 0, 6.3); c.fill(); }
      if (e.id && S.hort[e.id]) { c.fillStyle = '#9fd08a'; c.font = 'bold 15px Georgia, serif'; c.textAlign = 'center'; c.fillText('✓', p[0], p[1] - inre - 4); }
      else if (e.id && S.lyss[e.id]) { c.strokeStyle = '#f0d48a'; c.lineWidth = 3; c.beginPath(); c.arc(p[0], p[1], inre + 5, -1.57, -1.57 + 6.283 * S.lyss[e.id]); c.stroke(); }
      if (e.forman && nH >= 3) { c.fillStyle = '#f0d48a'; c.font = '13px Georgia, serif'; c.textAlign = 'center'; c.fillText('förmannen', p[0], p[1] - yttre * 0.7); }
      if (e.vakt) { c.fillStyle = 'rgba(240,212,138,0.7)'; c.font = '12px Georgia, serif'; c.textAlign = 'center'; c.fillText('officerarna', p[0], p[1] + yttre * 0.75); }
    });
    POSTER.forEach(function (P) { var p = px(a, post(P, M.t)); U.glod(c, p[0], p[1], a.s * 0.13, '255,214,150', 0.3); c.strokeStyle = 'rgba(255,214,150,0.3)'; c.lineWidth = 1; c.beginPath(); c.arc(p[0], p[1], a.s * 0.13, 0, 6.3); c.stroke(); c.fillStyle = '#24407c'; c.beginPath(); c.arc(p[0], p[1], 6, 0, 6.3); c.fill(); c.fillStyle = '#ffe2a0'; c.beginPath(); c.arc(p[0] + 6, p[1] + 3, 2.4, 0, 6.3); c.fill(); });
    // Rojas, och dit han är på väg
    var me = px(a, [S.x, S.y]), mal = px(a, [S.mx, S.my]);
    if (S.gar) { c.strokeStyle = 'rgba(234,223,196,0.3)'; c.lineWidth = 1; c.setLineDash([2, 5]); c.beginPath(); c.moveTo(me[0], me[1]); c.lineTo(mal[0], mal[1]); c.stroke(); c.setLineDash([]); c.beginPath(); c.arc(mal[0], mal[1], 5, 0, 6.3); c.stroke(); }
    c.fillStyle = '#c9744a'; c.beginPath(); c.arc(me[0], me[1], 6.5, 0, 6.3); c.fill(); c.strokeStyle = '#16120c'; c.lineWidth = 2; c.stroke();
    // mätaren
    var bw = Math.min(220, M.B * 0.5), bx = M.B / 2 - bw / 2, by = a.y + 8; c.fillStyle = 'rgba(0,0,0,0.5)'; U.rund(c, bx, by, bw, 9, 4); c.fill(); c.fillStyle = S.sedd > 0.6 ? '#d9584a' : '#d9b45a'; U.rund(c, bx, by, Math.max(2, bw * S.sedd), 9, 4); c.fill();
    c.fillStyle = 'rgba(234,223,196,0.8)'; c.font = '11.5px Georgia, serif'; c.textAlign = 'center'; c.fillText('upptäckt', M.B / 2, by + 22);
  }
};
Mo.spel.urquiza = function (opt) { return Mo.scen(DEF, opt); };
Mo.spel.urquiza._d = { ELDAR: ELDAR, FORMAN: FORMAN, POSTER: POSTER, post: post, yta: yta, px: px };
})();
