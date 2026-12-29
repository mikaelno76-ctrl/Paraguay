/* Fälttåget – uppdraget Bron vid Ytororó (ft_bron.js).

   Natten: Bloom och kapten Medina lägger tre krutkaggar under bron. Det spelar roll var de hamnar.
   Morgonen: Caxias kår går över bron med musik. Med stubintråden i handen väljer spelaren ögonblick:
   spränger man när halva kåren är över är den delad. Men på höjden söder om bäcken kommer folket från
   byarna, och de hinner inte före. Låter man bron stå kommer de hem.
   Inget val är fel, och spelet berättar inte vad det andra hade gett. */
(function () {
'use strict';
var FT = window.FT, Mo = FT.Mo, U = Mo.U;
var PLATSER = [{ x: 0.2, namn: 'södra landfästet', v: 0 }, { x: 0.33, namn: 'första bocken', v: 1 }, { x: 0.44, namn: 'södra mittbocken', v: 2 }, { x: 0.56, namn: 'norra mittbocken', v: 2 }, { x: 0.67, namn: 'sista bocken', v: 1 }, { x: 0.8, namn: 'norra landfästet', v: 0 }];
var ANTAL = 48;

function geo(M) { var B = M.B, H = M.H, by = H * (M.portratt ? 0.34 : H < 520 ? 0.3 : 0.42); return { x0: B * 0.2, x1: B * 0.8, by: by, vy: by + Math.min(H * 0.2, 130), s: Math.max(0.7, Math.min(B / 900, H / 560)) }; }
function natt(M) {
  var S = M.s; S.fas = 'natt';
  function knappar() {
    var n = S.kaggar.length;
    M.dom('<div class="sg-ruta" style="max-height:' + (n === 3 ? 46 : 32) + 'vh"><div class="sg-text"><p>' + U.esc(n < 3 ? 'Bloom står i vatten till bröstet med en krutkagge på axeln. Tryck på bron där han ska lägga den. ' + (3 - n) + ' kvar.' : 'Tre kaggar ligger på plats, torra och surrade. Återstår stubintråden.') + '</p>' +
      (n === 0 ? '<p class="sg-rost">– Bron bär på de två mittbockarna, viskar kapten Medina. De yttre står på sten, och landfästena är jord. Där gör krutet ingen nytta.</p>' : '') + '</div>' +
      (n === 3 ? '<div class="sg-val">' + (S.stubin ? '<button class="mo-b gron" data-b="tid" data-t="6">Den engelska stubintråden<small>Den brinner jämnt: sex sekunder, varken mer eller mindre.</small></button>' :
        '<button class="mo-b" data-b="tid" data-t="4">Kort stubin<small>Ungefär fyra sekunder. Vår egen tråd brinner ojämnt.</small></button><button class="mo-b" data-b="tid" data-t="8">Lång stubin<small>Ungefär åtta sekunder. Säkrare för Bloom, svårare att passa in.</small></button>') +
        '<button class="mo-b liten" data-b="om">Flytta kaggarna</button></div>' : '') + '</div>');
  }
  S.knappar = knappar; knappar();
}
function morgon(M, tid) {
  var S = M.s, r = M.rnd, i; S.fas = 'morgon'; S.t0 = M.t; S.nominell = tid; S.brinn = S.stubin ? tid : tid + (r() - 0.5) * 3; S.tand = null; S.small = null; S.star = false;
  S.kolonn = []; for (i = 0; i < ANTAL; i++) S.kolonn.push({ p: -0.16 - Math.floor(i / 3) * 0.07 - (i % 3) * 0.007, rad: i % 3, lever: true, fall: 0 });
  S.fart = 0.045 * (S.krig.elit && S.krig.elit.skadad ? 1.12 : 1) / Mo.marg(S.krig, 'bloom');
  M.ljud.slinga('back', 700, 0.6); M.ljud.styrka('back', 0.04, 1);
  M.dom('<div class="sg-ruta"><div class="sg-text"><p>Gryning. Trummor söderifrån, och sedan kommer de: Caxias kår i täta led, med fanorna först.</p>' +
    '<p class="sg-rost">– Där bakom, på höjden, säger Medina lågt. Det är folket från byarna. De hinner inte före brasilianarna.</p>' +
    '<p>Stubinen brinner ' + (S.stubin ? 'sex sekunder' : 'ungefär ' + (tid === 4 ? 'fyra' : 'åtta') + ' sekunder') + ' från det att du tänder.</p></div>' +
    '<div class="sg-val"><button class="mo-b gron" data-b="tand">Tänd stubinen</button><button class="mo-b" data-b="star">Riv stubinen. Bron får stå</button></div></div>');
}
// Vilken del av bron som rasar: mittbockarna bär, de yttre står på sten och landfästena är jord
function ras(S) { var a = S.kaggar.indexOf(2) >= 0, b = S.kaggar.indexOf(3) >= 0; return a && b ? [0.33, 0.67] : a ? [0.33, 0.56] : b ? [0.44, 0.67] : null; }
function pf(f) { return (f - 0.2) / 0.6; }
function over(S) { return S.kolonn.filter(function (k) { return k.p > 1; }).length; }
function pa(S) { return S.kolonn.filter(function (k) { return k.p >= 0 && k.p <= 1; }).length; }
function avgor(M) {
  var S = M.s, mitt = S.kaggar.filter(function (i) { return PLATSER[i].v === 2; }).length, f = over(S) / ANTAL, grad, rader;
  if (S.star) return { grad: 'seger', rubrik: 'Bron står', rader: ['Du river loss stubinen och stoppar den innanför rocken. Kåren går över, fana efter fana, och slaget om Ytororó får avgöras med bajonett.', 'I skymningen, när trummorna har tystnat, kommer de från höjden ner till bron: kvinnor, gamla och barn med det de kunde bära. Bloom lyfter över den sista kärran själv.'], data: { star: true } };
  if (mitt === 0) return { grad: 'nederlag', rubrik: 'Bron står kvar', rader: ['Smällen slår upp en pelare av vatten och jord. När röken lägger sig står bron kvar, sotig men hel, och brasilianarna på den har redan börjat skjuta.', 'Krutet låg på fel ställe: de yttre bockarna står på sten, och landfästena är jord. Bloom och Medina tar sig därifrån längs bäcken.'], data: {} };
  S.halv = mitt < 2;
  if (f >= 0.35 && f <= 0.65 && !S.halv) { grad = 'lysande'; rader = ['Mittspannet lyfter och faller. På norra stranden står halva kåren utan väg tillbaka, och på den södra står den andra halvan och ser på.', 'Caballeros ryttare väntar inte på order.']; }
  else if (f >= 0.2 && f <= 0.8) { grad = 'seger'; rader = [S.halv ? 'En av mittbockarna ger vika, och spannet hänger i vattnet. Ingen kommer över den bron i dag.' : 'Mittspannet lyfter och faller.', f < 0.5 ? 'Förtruppen står ensam på norra stranden, med bäcken i ryggen. Den håller inte länge.' : 'Större delen av kåren hann över, men den står utan artilleri och utan tross.']; }
  else { grad = 'taktisk'; rader = [f < 0.2 ? 'Bron går i luften för tidigt. Nästan hela kåren står kvar på södra stranden, oskadd, och börjar leta efter ett vad.' : 'Bron går i luften för sent. Nästan hela kåren hann över.', 'Det köper er en halv dag. Bloom kom för nära smällen, och det ringer i hans huvud i en vecka.']; }
  return { grad: grad, rubrik: 'Bron vid Ytororó', rader: rader, data: { skadad: 'bloom', delad: Math.round(f * 100) } };
}

var DEF = {
  id: 'bron', titel: 'Bron vid Ytororó', liggande: true,
  intro: ['December 1868. Caxias har gått runt er genom Chaco och kommer söderifrån. Det finns en enda bro över bäcken Ytororó.', 'I natt lägger Sargento Bloom och kapten Medina krut under den. I morgon bitti står du med stubintråden i handen.'],
  hjalp: ['Natten: tryck på bron där kaggarna ska ligga. Tre kaggar.', 'Morgonen: tänd stubinen när du vill, eller riv den. Stubinen behöver några sekunder på sig.', 'Det finns inget rätt svar på morgonen. Det finns bara det du väljer.'],
  init: function (M) {
    M.s = { kaggar: [], krig: M.krig || {}, stubin: Mo.harSak(M.krig, 'stubin'), flyktingar: 0 };
    if (!M.under._bron) { M.under._bron = true; M.under.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-b]'), S = M.s; if (!b || M.paus) return; var a = b.getAttribute('data-b'); M.ljud.start(); M.ljud.klick();
      if (a === 'om') { S.kaggar = []; S.knappar(); } else if (a === 'tid') morgon(M, +b.getAttribute('data-t'));
      else if (a === 'tand' && S.tand == null && !S.star) { S.tand = M.t; b.disabled = true; var o = M.under.querySelector('[data-b=star]'); if (o) o.disabled = true; M.ljud.brus(S.brinn, 5200, 2, 0.05); }
      else if (a === 'star' && S.tand == null) { S.star = true; S.starT = M.t; M.dom(''); }
    }); }
    M.dom('');
  },
  borja: function (M) { natt(M); },
  ner: function (M, p) {
    var S = M.s, g = geo(M); if (S.fas !== 'natt' || S.kaggar.length >= 3) return;
    var b = -1, bd = 46 * g.s; PLATSER.forEach(function (pl, i) { var d = Math.hypot(p.x - M.B * pl.x, p.y - (g.by + (g.vy - g.by) * 0.55)); if (d < bd && S.kaggar.indexOf(i) < 0) { bd = d; b = i; } });
    if (b < 0) return; S.kaggar.push(b); M.ljud.plask(0.5); M.toast('En kagge vid ' + PLATSER[b].namn + '.', 1.8); S.knappar();
  },
  steg: function (M, dt) {
    var S = M.s; if (S.fas !== 'morgon') return;
    var t = M.t - S.t0;
    if (!S.small) S.kolonn.forEach(function (k) { if (k.lever) k.p += S.fart * dt; });
    else S.kolonn.forEach(function (k) { if (k.fall) k.fall += dt; else if (k.p > 1) k.p += S.fart * 0.4 * dt; });
    S.flyktingar = U.klam((t - 6) / 40, 0, 0.45);
    if (Math.floor(t * 2) !== Math.floor((t - dt) * 2) && !S.small && !S.star) M.ljud.ton(92, 70, 0.12, 'triangle', 0.09);       // trummorna
    if (S.tand != null && !S.small && M.t - S.tand >= S.brinn) {          // smällen
      var res = avgor(M); S.small = { t: M.t, res: res, haller: res.grad === 'nederlag', halv: S.halv };
      M.ljud.kanon(1.4); M.ljud.kanon(1.1, 0.12); M.ljud.plask(1);
      var rs = ras(S); if (rs) S.kolonn.forEach(function (k) { if (k.p >= pf(rs[0]) && k.p <= pf(rs[1])) { k.lever = false; k.fall = 0.001; } });
      M.dom('');
    }
    if (S.small && M.t - S.small.t > 3.2) M.klar(S.small.res);
    if (S.star && M.t - S.starT > 2.2 && !M.slut) { if (S.kolonn[ANTAL - 1].p > 1.05 || M.t - S.starT > 5) M.klar(avgor(M)); }
    if (!S.small && !S.star && S.tand == null && S.kolonn[ANTAL - 1].p > 1.02) { S.star = true; S.starT = M.t - 2; M.dom(''); }       // hela kåren är över: bron fick stå
  },
  rita: function (M, c) {
    var S = M.s, B = M.B, H = M.H, g = geo(M), morgon_ = S.fas === 'morgon', t = morgon_ ? M.t - S.t0 : 0, i, k;
    // himmel
    var hg = c.createLinearGradient(0, 0, 0, g.vy);
    if (morgon_) { hg.addColorStop(0, '#5b6f8a'); hg.addColorStop(0.6, '#d9a98a'); hg.addColorStop(1, '#f3d9a6'); } else { hg.addColorStop(0, '#070b16'); hg.addColorStop(1, '#16203a'); }
    c.fillStyle = hg; c.fillRect(0, 0, B, H);
    if (!morgon_) { var r = U.rng(5); c.fillStyle = 'rgba(255,255,255,0.7)'; for (i = 0; i < 60; i++) c.fillRect(r() * B, r() * g.by * 0.9, 1.3, 1.3); U.glod(c, B * 0.82, g.by * 0.3, 60 * g.s, '220,230,255', 0.5); c.fillStyle = '#e8ecf8'; c.beginPath(); c.arc(B * 0.82, g.by * 0.3, 13 * g.s, 0, 6.3); c.fill(); }
    // höjden i söder, med vägen ner mot bron, och folket som kommer där
    c.fillStyle = morgon_ ? '#6f7d55' : '#0c1410'; c.beginPath(); c.moveTo(0, g.by - 70 * g.s); c.quadraticCurveTo(B * 0.1, g.by - 96 * g.s, B * 0.22, g.by); c.lineTo(0, g.by); c.closePath(); c.fill();
    c.fillStyle = morgon_ ? '#7a8a5c' : '#0e1712'; c.beginPath(); c.moveTo(B, g.by - 40 * g.s); c.quadraticCurveTo(B * 0.9, g.by - 50 * g.s, B * 0.78, g.by); c.lineTo(B, g.by); c.closePath(); c.fill();
    if (morgon_ && S.flyktingar > 0) for (i = 0; i < 9; i++) { var fp = S.flyktingar - i * 0.05; if (fp < 0) continue; var fx = B * (0.005 + fp * 0.2), fy = g.by - 78 * g.s + fp * fp * 300 * g.s; c.fillStyle = i % 3 ? '#e9e2cf' : '#b9a27a'; c.fillRect(fx, fy - 5 * g.s, 2.4 * g.s, 5 * g.s); if (i === 4) { c.fillStyle = '#6a5030'; c.fillRect(fx - 7 * g.s, fy - 4 * g.s, 6 * g.s, 3 * g.s); } }
    // bäcken
    var vg = c.createLinearGradient(0, g.vy - 20, 0, H); if (morgon_) { vg.addColorStop(0, '#6f8d96'); vg.addColorStop(1, '#2f4a50'); } else { vg.addColorStop(0, '#101a2a'); vg.addColorStop(1, '#05080e'); }
    c.fillStyle = vg; c.fillRect(0, g.vy - 6, B, H - g.vy + 6);
    c.strokeStyle = morgon_ ? 'rgba(255,255,255,0.25)' : 'rgba(180,200,255,0.12)'; c.lineWidth = 1; for (i = 0; i < 14; i++) { var wy = g.vy + 8 + i * 9 * g.s, wx = ((i * 97 + M.t * 26 * (1 + i % 3)) % (B + 80)) - 40; c.beginPath(); c.moveTo(wx, wy); c.lineTo(wx + 26 * g.s, wy); c.stroke(); }
    // stränderna
    c.fillStyle = morgon_ ? '#5c6a44' : '#0a120d'; c.beginPath(); c.moveTo(0, g.by); c.lineTo(g.x0 + 6, g.by); c.lineTo(g.x0 - 26 * g.s, g.vy + 10); c.lineTo(0, g.vy + 10); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(B, g.by); c.lineTo(g.x1 - 6, g.by); c.lineTo(g.x1 + 26 * g.s, g.vy + 10); c.lineTo(B, g.vy + 10); c.closePath(); c.fill();
    // bron: bockar och däck (mittspannet är borta efter smällen)
    var rs = S.small && !S.small.haller ? ras(S) : null, borta = !!rs, tr = morgon_ ? '#4a3620' : '#1c1610', fallT = borta ? M.t - S.small.t : 0, a0 = rs ? rs[0] : 0, a1 = rs ? rs[1] : 0;
    c.strokeStyle = tr; c.lineWidth = 5 * g.s; c.lineCap = 'butt';
    PLATSER.forEach(function (pl, i) { if (!pl.v) return; var x = B * pl.x, rasad = borta && (pl.v === 2) && S.kaggar.indexOf(i) >= 0; if (rasad) return; c.beginPath(); c.moveTo(x - 8 * g.s, g.by); c.lineTo(x - 14 * g.s, g.vy + 8); c.moveTo(x + 8 * g.s, g.by); c.lineTo(x + 14 * g.s, g.vy + 8); c.moveTo(x - 12 * g.s, g.by + (g.vy - g.by) * 0.55); c.lineTo(x + 12 * g.s, g.by + (g.vy - g.by) * 0.55); c.stroke(); });
    function dack(xa, xb) { c.fillStyle = tr; c.fillRect(xa, g.by - 3 * g.s, xb - xa, 7 * g.s); c.strokeStyle = tr; c.lineWidth = 2 * g.s; c.beginPath(); c.moveTo(xa, g.by - 14 * g.s); c.lineTo(xb, g.by - 14 * g.s); c.stroke(); for (var x = xa; x <= xb; x += 22 * g.s) { c.beginPath(); c.moveTo(x, g.by - 14 * g.s); c.lineTo(x, g.by - 2 * g.s); c.stroke(); } }
    var L = g.x1 - g.x0;
    if (!borta) dack(g.x0, g.x1); else { dack(g.x0, g.x0 + L * (a0 - 0.2) / 0.6); dack(g.x0 + L * (a1 - 0.2) / 0.6, g.x1);
      c.save(); c.translate(g.x0 + L * ((a0 + a1) / 2 - 0.2) / 0.6, g.by + Math.min(g.vy - g.by, fallT * fallT * 240)); c.rotate(Math.min(0.5, fallT * 0.4)); c.fillStyle = tr; c.fillRect(-L * (a1 - a0) / 1.2, -3 * g.s, L * (a1 - a0) / 0.6, 7 * g.s); c.restore(); }
    // kaggarna, och platserna man kan välja på natten
    PLATSER.forEach(function (pl, i) {
      var x = B * pl.x, y = g.by + (g.vy - g.by) * 0.55, lagd = S.kaggar.indexOf(i) >= 0;
      if (S.fas === 'natt' && !lagd && S.kaggar.length < 3) { c.strokeStyle = 'rgba(240,212,138,' + (0.5 + 0.3 * Math.sin(M.t * 3 + i)) + ')'; c.lineWidth = 2; c.setLineDash([5, 5]); c.beginPath(); c.arc(x, y, 17 * g.s, 0, 6.3); c.stroke(); c.setLineDash([]); }
      if (lagd && !(borta)) { c.fillStyle = '#6a4a22'; U.rund(c, x - 8 * g.s, y - 9 * g.s, 16 * g.s, 16 * g.s, 4 * g.s); c.fill(); c.fillStyle = '#2a2a2a'; c.fillRect(x - 8 * g.s, y - 5 * g.s, 16 * g.s, 2 * g.s); c.fillRect(x - 8 * g.s, y + 2 * g.s, 16 * g.s, 2 * g.s); }
    });
    // Bloom i vattnet på natten
    if (S.fas === 'natt') { var bx = B * (S.kaggar.length ? PLATSER[S.kaggar[S.kaggar.length - 1]].x : 0.5) + 24 * g.s, byy = g.vy + 4; c.fillStyle = '#1d2334'; c.fillRect(bx - 9 * g.s, byy - 20 * g.s, 18 * g.s, 20 * g.s); c.fillStyle = '#5a3d2a'; c.beginPath(); c.arc(bx, byy - 26 * g.s, 6.5 * g.s, 0, 6.3); c.fill(); }
    // kolonnen
    if (morgon_) {
      for (i = 0; i < ANTAL; i++) {
        k = S.kolonn[i]; var x = g.x0 + L * k.p, y = g.by - 4 * g.s - (k.p < 0 ? Math.min(60 * g.s, -k.p * 300 * g.s) * 0 : 0) - k.rad * 0.6;
        if (k.p < 0) y = g.by - 4 * g.s + 0; if (x < -20 || x > B + 20) continue;
        if (k.fall) { y += Math.min(g.vy - g.by + 6, k.fall * k.fall * 260); if (y > g.vy) continue; }
        c.fillStyle = '#24407c'; c.fillRect(x - 2 * g.s, y - 12 * g.s, 4.4 * g.s, 8 * g.s); c.fillStyle = '#e8e2d2'; c.fillRect(x - 2 * g.s, y - 4 * g.s, 4.4 * g.s, 4 * g.s); c.fillStyle = '#1a1a22'; c.fillRect(x - 2 * g.s, y - 15 * g.s, 4.4 * g.s, 3 * g.s);
        c.strokeStyle = '#333'; c.lineWidth = 1; c.beginPath(); c.moveTo(x + 2 * g.s, y - 6 * g.s); c.lineTo(x + 4 * g.s, y - 20 * g.s); c.stroke();
        if (i === 0 || i === 24) { c.strokeStyle = '#333'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x, y - 12 * g.s); c.lineTo(x, y - 34 * g.s); c.stroke(); c.fillStyle = '#2f8a4a'; c.fillRect(x, y - 34 * g.s, 12 * g.s, 8 * g.s); c.fillStyle = '#f0d040'; c.beginPath(); c.moveTo(x + 6 * g.s, y - 33 * g.s); c.lineTo(x + 11 * g.s, y - 30 * g.s); c.lineTo(x + 6 * g.s, y - 27 * g.s); c.lineTo(x + 1 * g.s, y - 30 * g.s); c.closePath(); c.fill(); }
      }
      // stubinen: gnistan springer från snåret på norra stranden ut under bron
      var sx = g.x1 + 40 * g.s, sy = g.vy - 2;
      c.fillStyle = '#35452a'; c.beginPath(); c.ellipse(sx + 14 * g.s, sy - 8 * g.s, 30 * g.s, 16 * g.s, 0, 0, 6.3); c.fill();
      if (!S.star && !borta) { c.strokeStyle = '#2a2018'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(sx, sy - 6 * g.s); c.quadraticCurveTo(g.x1 - 30 * g.s, g.vy + 10 * g.s, B * 0.56, g.by + (g.vy - g.by) * 0.6); c.stroke(); }
      if (S.tand != null && !S.small) { var f = (M.t - S.tand) / S.brinn, gx = U.lerp(sx, B * 0.56, f), gy = U.lerp(sy - 6 * g.s, g.by + (g.vy - g.by) * 0.6, f) + Math.sin(f * 3.14) * 12 * g.s; U.glod(c, gx, gy, 16 * g.s, '255,200,90', 0.9); c.fillStyle = '#fff'; c.beginPath(); c.arc(gx, gy, 2.2 * g.s, 0, 6.3); c.fill(); }
      if (S.small) { var e = M.t - S.small.t; if (e < 0.9) { U.glod(c, B * 0.5, g.by + 10 * g.s, (60 + e * 420) * g.s, '255,220,150', 0.9 * (1 - e / 0.9)); c.fillStyle = 'rgba(255,240,210,' + 0.5 * (1 - e / 0.9) + ')'; c.fillRect(0, 0, B, H); }
        c.fillStyle = 'rgba(60,56,50,' + U.klam(0.6 - e * 0.12, 0, 0.6) + ')'; for (i = 0; i < 7; i++) { c.beginPath(); c.arc(B * 0.5 + (i - 3) * 22 * g.s, g.by - e * (30 + i * 9) * g.s, (20 + e * 16 + i * 3) * g.s, 0, 6.3); c.fill(); } }
      // räkneverket: hur många som har hunnit över
      M.status(S.star ? 'Bron står.' : S.small ? '' : 'Över bäcken: ' + Math.round(100 * over(S) / ANTAL) + ' % av kåren' + (pa(S) ? ', och bron är full' : ''));
    } else M.status(S.kaggar.length + ' av 3 kaggar på plats');
  }
};
Mo.spel.bron = function (opt) { return Mo.scen(DEF, opt); };
})();
