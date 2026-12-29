/* Fälttåget – uppdraget Ner till pampan (ft_pampan.js). Ritt och sedan strid, ingen förhandling.

   Ritten: elitstyrkan rider med Felipe Varelas montoneros över pampan för att hinna före regeringens
   kolonn. Hästarna kan inte jagas hur som helst. De har en begränsad ork och behöver vatten, och det
   är hett i saltöknen. Den som kommer först väljer mark, så att vinden bär dammet mot fienden.
   Striden: lansar mot gevär. Ett gevär tar tid att ladda om. Locka fram salvan, och rid i skydd av
   dammet medan de laddar. Trötta hästar hinner inte fram på en omladdning. */
(function () {
'use strict';
var FT = window.FT, Mo = FT.Mo, U = Mo.U;

var ETAPPER = [
  { typ: 'rid', namn: 'Öppen pampa', leguas: 4, hetta: 1, text: 'Gryning. Fyra leguas öppen gräsmark, svalt och daggvått. Hästarna är utvilade.' },
  { typ: 'vatten', namn: 'Bäcken Bermejo', tid: 1, text: 'En grund bäck med klart vatten. Att vattna sextio hästar ordentligt tar en timme.' },
  { typ: 'rid', namn: 'Saltöknen', leguas: 5, hetta: 1.7, text: 'Fem leguas vit saltöken utan en droppe vatten. Solen står högt, och marken bländar.' },
  { typ: 'vatten', namn: 'Brunnen vid estancian', tid: 1.5, text: 'En övergiven estancia med en djup brunn och en enda hink. Det tar en och en halv timme att få upp vatten åt alla.' },
  { typ: 'rid', namn: 'Sista sträckan', leguas: 3, hetta: 1.2, text: 'Tre leguas kvar till Pozo de Vargas. Långt i söder syns en dammpelare: det är kolonnen.' }
];
var GANG = { skritt: { namn: 'Skritt', fart: 1.1, ork: 6, torst: 10, liten: 'Långsamt. Hästarna hämtar sig.' }, trav: { namn: 'Trav', fart: 2, ork: -8, torst: 20, liten: 'En häst kan trava länge, om den får dricka.' }, galopp: { namn: 'Galopp', fart: 3.4, ork: -22, torst: 32, liten: 'Fort, men det kostar. Inte i hettan utan vatten.' } };
// plan = lista med val, ett per etapp: 'skritt' | 'trav' | 'galopp' för ritt, true | false för vatten
function ritt(plan) {
  var R = { tid: 0, ork: 85, vatten: 80, ryttare: 60, logg: [] };
  ETAPPER.forEach(function (e, i) { rid(R, e, plan[i]); });
  return R;
}
function rid(R, e, val) {
  if (e.typ === 'vatten') { if (val) { R.tid += e.tid; R.vatten = 100; R.ork = Math.min(100, R.ork + 8); } return; }
  var g = GANG[val], n = e.leguas;
  for (var k = 0; k < n; k++) {                       // en legua i taget, så att törsten hinner göra sitt
    R.tid += 1 / g.fart; R.vatten = Math.max(0, R.vatten - g.torst * e.hetta / 4 * 1.0);
    var d = g.ork / 4 * (g.ork < 0 ? e.hetta : 1); if (R.vatten < 30 && d < 0) d *= 1.8; if (R.vatten < 30 && d > 0) d = 0;
    R.ork = U.klam(R.ork + d, 0, 100);
    if (R.ork <= 0) { R.ryttare -= 12; R.ork = 18; R.logg.push('Tolv hästar störtade i ' + e.namn.toLowerCase() + '.'); }
  }
}
function lage(R) { return R.tid <= 8 ? 'forst' : R.tid <= 9.5 ? 'jamnt' : 'sent'; }

// ═════════ Ritten ═════════
function rittPanel(M) {
  var S = M.s, e = ETAPPER[S.etapp], R = S.R, h;
  if (!e) { framme(M); return; }
  h = '<div class="sg-ruta"><div class="sg-rad">Etapp ' + (S.etapp + 1) + ' av ' + ETAPPER.length + ' · ' + U.esc(e.namn) + '</div><div class="sg-text">' + (S.sist ? '<p class="sg-gammal">' + U.esc(S.sist) + '</p>' : '') + '<p>' + U.esc(e.text) + '</p></div><div class="sg-val">';
  if (e.typ === 'vatten') h += '<button class="mo-b" data-p="ja">Vattna hästarna<small>Kostar ' + String(e.tid).replace('.', ',') + ' timmar. Hästarna dricker sig otörstiga.</small></button><button class="mo-b" data-p="nej">Rid förbi<small>Ingen tid förlorad.</small></button>';
  else ['skritt', 'trav', 'galopp'].forEach(function (k) { var g = GANG[k]; h += '<button class="mo-b" data-p="' + k + '">' + g.namn + '<small>' + g.liten + ' ' + String(Math.round(10 * e.leguas / g.fart) / 10).replace('.', ',') + ' timmar.</small></button>'; });
  M.dom(h + '</div></div>');
}
function framme(M) {
  var S = M.s, R = S.R, l = lage(R); S.fas = 'framme'; S.lage = l;
  var t = l === 'forst' ? 'Ni är först på plats. Varela ställer upp sina lansiärer med vinden i ryggen, så att dammet driver mot fienden.' : l === 'jamnt' ? 'Kolonnen kommer fram samtidigt som ni. Ingen hinner välja mark, och vinden kommer från sidan.' : 'Kolonnen är redan uppställd när ni kommer fram, i två led som skjuter i tur och ordning, med vinden i ryggen. Dammet blåser i era ögon, inte i deras.';
  M.dom('<div class="sg-ruta"><div class="sg-rad">Pozo de Vargas · efter ' + String(Math.round(R.tid * 10) / 10).replace('.', ',') + ' timmar</div><div class="sg-text">' + R.logg.map(function (x) { return '<p class="sg-gammal">' + U.esc(x) + '</p>'; }).join('') + '<p>' + U.esc(t) + '</p><p>' + U.esc(R.ork >= 70 ? 'Hästarna är varma men vill fram.' : R.ork >= 40 ? 'Hästarna är trötta. De orkar en riktig galopp, kanske två.' : 'Hästarna står med hängande huvuden. De kommer inte att hinna fram fort.') + ' ' + R.ryttare + ' lansar mot fyrahundra gevär.</p>' +
    '<p class="sg-rost">– Ett gevär är ett spjut som måste laddas om, säger Varela. Locka fram deras salva. Och rid sedan, i dammet, innan laddstockarna är nere.</p></div><div class="sg-val"><button class="mo-b gron" data-p="strid">Ställ upp</button></div></div>');
}

// ═════════ Striden ═════════
function stridStart(M) {
  var S = M.s, R = S.R; S.fas = 'strid'; S.t0 = M.t;
  S.B = { ryttare: R.ryttare, start: R.ryttare, pos: 0, anfall: false, laddat: true, ladd: 0, laddtid: (S.lage === 'sent' ? 3.4 : 6) * (S.marg || 1), kors: (4 + (100 - R.ork) * 0.04) / (S.marg || 1), vind: S.lage === 'forst' ? 1 : S.lage === 'jamnt' ? 0.65 : 0.25, lock: 0, tid: 0, salvor: 0, slut: null, blixt: 0 };
  stridPanel(M);
}
function damm(M) { var S = M.s, b = S.B; return U.klam((0.5 + 0.5 * Math.sin(b.tid * 0.55 + 1)) * b.vind + (b.anfall ? 0.12 : 0), 0, 1); }
function stridPanel(M) {
  var b = M.s.B;
  M.dom('<div class="sg-ruta"><div class="sg-rad" id="pm-rad"></div><div class="mo-kn" style="margin:0"><button class="mo-b" data-p="locka" style="flex:1"' + (b.anfall ? ' disabled' : '') + '>Locka fram salvan<small style="display:block;font-size:13px;font-style:italic">Några ryttare visar sig</small></button><button class="mo-b gron" data-p="anfall" style="flex:1"' + (b.anfall ? ' disabled' : '') + '>Anfall!<small style="display:block;font-size:13px;font-style:italic">' + String(Math.round(b.kors * 10) / 10).replace('.', ',') + ' sekunder att rida</small></button></div></div>');
}
function salva(M, vid) {
  var S = M.s, b = S.B, d = damm(M), n;
  b.laddat = false; b.ladd = 0; b.salvor++; b.blixt = 0.35; M.ljud.kanon(0.7); M.ljud.brus(0.4, 2400, 0.8, 0.3);
  if (vid === 'lock') n = d > 0.5 ? 0 : 2;
  else n = Math.round(b.start * (0.12 + 0.5 * b.pos) * (1 - 0.8 * d));          // ju närmare och ju klarare sikt, desto värre
  b.ryttare = Math.max(0, b.ryttare - n); b.fall = n;
  M.toast(n ? 'Salvan tar ' + n + (vid === 'lock' ? ' av dem som visade sig.' : ' ryttare.') : 'Salvan går i dammet. Ingen faller.', 2.2);
}
function stridSlut(M) {
  var S = M.s, b = S.B, kvar = b.ryttare / 60, bruten = b.slut === 'fram', grad, rader;
  if (bruten && kvar >= 0.8) { grad = 'lysande'; rader = ['Lansarna är framme innan laddstockarna är nere. Linjen brister på mitten, och fyrahundra man kastar gevären och springer.', 'Nästan ingen av de era föll. I Buenos Aires får Mitre dra regementen från fronten.']; }
  else if (bruten && kvar >= 0.6) { grad = 'seger'; rader = ['Lansarna når fram genom dammet, och linjen brister. Det kostade, men pampan är Varelas i kväll.', 'I Buenos Aires talar tidningarna om fred.']; }
  else if (bruten && kvar >= 0.42) { grad = 'taktisk'; rader = ['Ni når fram, men för få, och det blir en lång och ful strid man mot man innan kolonnen drar sig tillbaka i ordning.', 'Varela håller fältet. Han har inte folk kvar att göra något med det.']; }
  else { grad = 'nederlag'; rader = [b.slut === 'tid' ? 'Kolonnens kanoner hinner fram medan ni väntar. Mot kartescher hjälper inget damm.' : bruten ? 'Ni når fram, men ni är för få. Linjen sluter sig om lansarna.' : 'Anfallet bryts i gevärselden, långt från linjen.', 'Montoneros sprids över slätten. Som det gick i historien, vid Pozo de Vargas.']; }
  M.klar({ grad: grad, rubrik: 'Pozo de Vargas', rader: rader.concat(['Ritten tog ' + String(Math.round(S.R.tid * 10) / 10).replace('.', ',') + ' timmar. ' + b.ryttare + ' av 60 ryttare sitter kvar i sadeln.']), data: { skadad: 'takeda', saker: grad === 'lysande' || grad === 'seger' ? ['yerba'] : [] } });
}

var DEF = {
  id: 'pampan', titel: 'Ner till pampan',
  intro: ['April 1867. I Argentinas västra provinser har Felipe Varela rest fem tusen montoneros mot kriget, under fanan "Union Americana". Regeringen skickar en kolonn för att krossa honom.', 'Elitstyrkan rider med hans förtrupp. Först gäller det att hinna före. Sedan gäller det lansar mot gevär.'],
  hjalp: ['Ritten: välj gångart för varje sträcka. Galopp tär på orken, mest i hettan. En törstig häst hämtar sig inte.', 'Den som är först på plats får vinden i ryggen.', 'Striden: ett gevär måste laddas om efter varje salva. Locka fram salvan när dammet ligger tätt, och anfall genast.', 'Trötta hästar behöver längre tid över fältet än fienden behöver för att ladda.'],
  init: function (M) {
    M.s = { fas: 'ritt', etapp: 0, R: { tid: 0, ork: 85, vatten: 80, ryttare: 60, logg: [] }, sist: '', marg: Mo.marg(M.krig, 'takeda'), vag: 0 };
    M.ljud.slinga('vind', 500, 0.5, 'lowpass'); M.ljud.styrka('vind', 0.05, 1);
    if (!M.under._pam) { M.under._pam = true; M.under.addEventListener('click', function (ev) {
      var k = ev.target.closest('[data-p]'), S = M.s; if (!k || M.paus) return; var v = k.getAttribute('data-p'); M.ljud.start(); M.ljud.klick();
      if (S.fas === 'ritt') {
        var e = ETAPPER[S.etapp], fore = { ork: S.R.ork, n: S.R.logg.length }; rid(S.R, e, e.typ === 'vatten' ? v === 'ja' : v);
        S.sist = e.typ === 'vatten' ? (v === 'ja' ? 'Hästarna dricker länge. Det syns på dem efteråt.' : 'Ni rider förbi vattnet.') : GANG[v].namn + ' över ' + e.namn.toLowerCase() + '. ' + (S.R.logg.length > fore.n ? S.R.logg[S.R.logg.length - 1] : S.R.ork < fore.ork - 20 ? 'Hästarna är löddriga.' : S.R.ork > fore.ork ? 'Hästarna hämtar andan.' : 'Det går bra.');
        S.etapp++; S.vagMal = S.etapp / ETAPPER.length; for (var i = 0; i < 3; i++) M.ljud.brus(0.08, 200, 0.8, 0.14, i * 0.16, 'lowpass'); rittPanel(M);
      } else if (S.fas === 'framme' && v === 'strid') stridStart(M);
      else if (S.fas === 'strid') { var b = S.B; if (b.anfall || b.slut) return;
        if (v === 'locka') { if (b.laddat) salva(M, 'lock'); else M.toast('De laddar redan. Rid!', 1.6); }
        else if (v === 'anfall') { b.anfall = true; stridPanel(M); M.ljud.ton(300, 500, 0.5, 'sawtooth', 0.06); } }
    }); }
    M.dom('');
  },
  borja: function (M) { rittPanel(M); },
  steg: function (M, dt) {
    var S = M.s; if (S.fas !== 'strid') { S.vag += ((S.vagMal || 0) - S.vag) * Math.min(1, dt * 1.5); return; }
    var b = S.B; if (b.slut) { b.efter += dt; if (b.efter > 1.6) stridSlut(M); return; }
    b.tid += dt; if (b.blixt) b.blixt = Math.max(0, b.blixt - dt);
    if (!b.laddat) { b.ladd += dt / b.laddtid; if (b.ladd >= 1) { b.laddat = true; M.ljud.klang(0.6); } }
    if (b.anfall) {
      b.pos += dt / b.kors; if (Math.floor(b.tid * 6) !== Math.floor((b.tid - dt) * 6)) M.ljud.brus(0.06, 180, 0.8, 0.16, 0, 'lowpass');
      if (b.laddat && b.pos > 0.25 && b.pos < 0.97 && (damm(M) < 0.6 || b.pos > 0.7)) { salva(M, 'anfall'); if (b.ryttare < b.start * 0.3) { b.slut = 'bruten'; b.efter = 0; M.dom(''); return; } }
      if (b.pos >= 1) { b.slut = 'fram'; b.efter = 0; M.dom(''); M.ljud.klang(1); M.ljud.klang(0.8); return; }
    }
    if (b.tid > 75 && !b.anfall) { b.slut = 'tid'; b.efter = 0; M.dom(''); return; }
    var e = document.getElementById('pm-rad'); if (e) e.textContent = (b.laddat ? 'Gevären är laddade' : 'De laddar om: ' + Math.max(0, Math.ceil((1 - b.ladd) * b.laddtid)) + ' s') + ' · dammet ' + (damm(M) > 0.6 ? 'ligger tätt' : damm(M) > 0.3 ? 'driver förbi' : 'har lagt sig') + ' · ' + b.ryttare + ' ryttare';
  },
  rita: function (M, c) {
    var S = M.s, B = M.B, H = M.H, hz = H * (M.portratt ? 0.3 : 0.42), s = Math.max(0.7, Math.min(B / 560, H / 640)), i;
    var g = c.createLinearGradient(0, 0, 0, hz); g.addColorStop(0, '#6f9cc0'); g.addColorStop(1, '#e6d9b4'); c.fillStyle = g; c.fillRect(0, 0, B, hz);
    c.fillStyle = '#ffe9a8'; c.beginPath(); c.arc(B * 0.8, hz * 0.3, 18 * s, 0, 6.3); c.fill();
    c.fillStyle = '#9a8a5a'; c.beginPath(); c.moveTo(0, hz); for (i = 0; i <= 20; i++) c.lineTo(B * i / 20, hz - (10 + 8 * Math.sin(i * 1.3) + 5 * Math.sin(i * 2.9)) * s); c.lineTo(B, hz); c.closePath(); c.fill();       // Anderna långt borta
    var mg = c.createLinearGradient(0, hz, 0, H); mg.addColorStop(0, '#c9b673'); mg.addColorStop(1, '#6f6233'); c.fillStyle = mg; c.fillRect(0, hz, B, H - hz);
    if (S.fas !== 'strid') {
      // kartan över ritten: en väg med fem etapper, och tre mätare
      var x0 = B * 0.08, x1 = B * 0.92, vy = hz + 46 * s, R = S.R;
      c.strokeStyle = '#4a3a1c'; c.lineWidth = 3; c.setLineDash([6, 5]); c.beginPath(); c.moveTo(x0, vy); c.lineTo(x1, vy); c.stroke(); c.setLineDash([]);
      ETAPPER.forEach(function (e, k) { var x = U.lerp(x0, x1, (k + 0.5) / ETAPPER.length); c.fillStyle = e.typ === 'vatten' ? '#4f8fb0' : e.hetta > 1.5 ? '#f3ecd8' : '#7a8a3c'; c.beginPath(); c.arc(x, vy, (e.typ === 'vatten' ? 7 : 10) * s, 0, 6.3); c.fill(); c.strokeStyle = k === S.etapp ? '#fff2c4' : 'rgba(0,0,0,0.4)'; c.lineWidth = k === S.etapp ? 2.5 : 1; c.stroke(); c.fillStyle = '#2a2010'; c.font = Math.max(10, 11 * s) + 'px Georgia, serif'; c.textAlign = 'center'; c.fillText(e.typ === 'vatten' ? 'vatten' : e.leguas + ' leguas', x, vy + 26 * s); });
      var rx = U.lerp(x0, x1, S.vag); c.fillStyle = '#3a2412'; for (i = 0; i < 5; i++) { c.beginPath(); c.ellipse(rx - i * 9 * s, vy - 14 * s + (i % 2) * 3 * s + Math.sin(M.t * 9 + i) * 1.5, 6 * s, 3.4 * s, 0, 0, 6.3); c.fill(); c.fillRect(rx - i * 9 * s - 1, vy - 22 * s + (i % 2) * 3 * s, 2, 7 * s); }
      U.glod(c, rx - 30 * s, vy - 8 * s, 30 * s, '230,214,170', 0.5);
      var my = hz + 92 * s, namn = [['Ork', R.ork / 100, R.ork < 35 ? '#d9584a' : '#9fbf5a'], ['Vatten', R.vatten / 100, R.vatten < 30 ? '#d9584a' : '#5a9fd0'], ['Tid', Math.min(1, R.tid / 12), R.tid > 9.5 ? '#d9584a' : '#d9b45a']];
      namn.forEach(function (n, k) { var bx = B * 0.1 + k * B * 0.28, bw = B * 0.24; c.fillStyle = 'rgba(0,0,0,0.45)'; U.rund(c, bx, my, bw, 10 * s, 4); c.fill(); c.fillStyle = n[2]; U.rund(c, bx, my, Math.max(3, bw * n[1]), 10 * s, 4); c.fill(); c.fillStyle = '#2a2010'; c.font = Math.max(11, 12.5 * s) + 'px Georgia, serif'; c.textAlign = 'left'; c.fillText(n[0] + (k === 2 ? ': ' + String(Math.round(R.tid * 10) / 10).replace('.', ',') + ' h' : ''), bx, my - 5 * s); });
      c.fillStyle = 'rgba(42,32,16,0.75)'; c.font = 'italic ' + Math.max(10.5, 11.5 * s) + 'px Georgia, serif'; c.textAlign = 'center'; c.fillText('Inom åtta timmar väljer ni mark. Efter nio och en halv står kolonnen redan uppställd.', B / 2, my + 30 * s, B - 20);
      M.status(R.ryttare + ' ryttare'); return;
    }
    // striden från sidan: lansiärerna till vänster, gevärslinjen till höger, dammet däremellan
    s = Math.max(0.8, Math.min(B / 360, H / 520));
    var b = S.B, gy = hz + 70 * s, fx = B * 0.86, lx = U.lerp(B * 0.1, fx - 16 * s, U.klam(b.pos, 0, 1)), d = damm(M);
    for (i = 0; i < 14; i++) { var ix = fx + (i % 2) * 7 * s, iy = gy - 30 * s + i * 5 * s; c.fillStyle = '#24407c'; c.fillRect(ix, iy - 12 * s, 4 * s, 9 * s); c.fillStyle = '#e8e2d2'; c.fillRect(ix, iy - 3 * s, 4 * s, 4 * s); c.strokeStyle = '#2a2a2a'; c.lineWidth = 1.2; c.beginPath(); if (b.laddat) { c.moveTo(ix, iy - 8 * s); c.lineTo(ix - 12 * s, iy - 9 * s); } else { c.moveTo(ix + 2 * s, iy - 4 * s); c.lineTo(ix + 3 * s, iy - 22 * s - 3 * s * Math.sin(M.t * 14 + i)); } c.stroke(); }
    if (b.blixt) for (i = 0; i < 14; i += 2) { U.glod(c, fx - 14 * s, gy - 38 * s + i * 5 * s, 14 * s, '255,230,150', b.blixt * 2.4); }
    var n = Math.max(0, Math.round(b.ryttare / 4));
    for (i = 0; i < n; i++) { var hx = lx - (i % 5) * 11 * s, hy = gy - 30 * s + Math.floor(i / 5) * 13 * s + Math.sin(M.t * (b.anfall ? 16 : 3) + i) * (b.anfall ? 2.5 : 0.6) * s; c.fillStyle = '#3a2412'; c.beginPath(); c.ellipse(hx, hy, 7 * s, 3.6 * s, 0, 0, 6.3); c.fill(); c.fillStyle = '#7a2c24'; c.fillRect(hx - 1.5 * s, hy - 9 * s, 3 * s, 7 * s); c.strokeStyle = '#2a2014'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(hx, hy - 6 * s); c.lineTo(hx + (b.anfall ? 16 : 3) * s, hy - (b.anfall ? 9 : 22) * s); c.stroke(); }
    // dammet: driver med vinden mot fienden när man står rätt
    for (i = 0; i < 9; i++) { var dx = ((b.tid * 34 * b.vind + i * 0.13 * B) % (B * 1.1)) - B * 0.05, dy = gy - 40 * s + (i % 3) * 22 * s; c.fillStyle = 'rgba(226,208,160,' + 0.42 * d + ')'; c.beginPath(); c.ellipse(dx, dy, 70 * s, 26 * s, 0, 0, 6.3); c.fill(); }
    c.fillStyle = 'rgba(226,208,160,' + 0.5 * d + ')'; c.fillRect(0, gy - 60 * s, B, 100 * s);
    // laddstocken: en mätare över linjen
    var bw = 90 * s; c.fillStyle = 'rgba(0,0,0,0.5)'; U.rund(c, fx - bw + 20 * s, gy - 62 * s, bw, 8 * s, 4); c.fill(); c.fillStyle = b.laddat ? '#d9584a' : '#9fbf5a'; U.rund(c, fx - bw + 20 * s, gy - 62 * s, Math.max(3, bw * (b.laddat ? 1 : b.ladd)), 8 * s, 4); c.fill();
    c.fillStyle = '#2a2010'; c.font = Math.max(10.5, 12 * s) + 'px Georgia, serif'; c.textAlign = 'right'; c.fillText(b.laddat ? 'laddat' : 'laddar om', fx + 20 * s, gy - 67 * s);
    M.status(b.anfall ? 'Anfall!' : 'Vänta på dammet');
  }
};
Mo.spel.pampan = function (opt) { return Mo.scen(DEF, opt); };
Mo.spel.pampan._ritt = ritt; Mo.spel.pampan._lage = lage;
})();
