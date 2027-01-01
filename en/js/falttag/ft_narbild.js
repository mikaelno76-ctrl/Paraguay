/* Fälttåget – närbilden (ft_narbild.js). Målar en sammanstötning snett uppifrån från sidan: anfallaren till vänster,
   försvararen till höger, och leden som försvinner in i djupet. Bara bild och rörelse. Reglerna står i ft_drabbning.js
   och frågorna ställs av ft_narbild_ui.js.

   Måtten är steg (pasos). Försvararens främsta led står på x = 0 och anfallaren kommer från x = −300. z är läget
   längs ledet, också i steg: negativt närmast betraktaren, positivt längst bort. Bilden är sned som på en gammal
   slagmålning. På en liggande skärm går x åt höger och z snett uppåt åt höger. På en stående skärm går x snett uppåt
   åt höger och z snett uppåt åt vänster, så att striden fyller höjden. Figurerna är med flit fyra gånger för stora
   mot avstånden, annars syns de inte.

   Det som visas är hämtat ur hur striderna gick till 1864–1870 (källor i docs/NARBILDEN.md):
   – fotfolk i två led som laddar från mynningen med laddstock, ger salva och går på med bajonett
   – krutrök som ligger kvar och skymmer
   – lansiärer som fäller lansen först i de sista sprången
   – kanoner som laddas framifrån och avfyras med luntstake eller med friktionständrör och snöre
   – Congreveraketer som far i en skruv

   NB.ny(canvas, opt) ger en scen N. Allt som tar tid ger ett löfte, och N.steg(dt) driver klockan. */
(function () {
'use strict';
var FT = window.FT, NB = FT.Narbild = {}, E = FT.Enh;
var PER = NB.PER = { inf: 5, cav: 3, art: 2 };      // figurer per styrkepoäng
NB.enkelt = false;                                   // sätts av skärmen när telefonen inte hinner med: figurerna ritas då utan detaljer
var MAN = 11;                                        // en mans höjd i steg (överdriven)
function rng(n) { var s = n >>> 0 || 1; return function () { s = (s + 0x6D2B79F5) >>> 0; var t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function klam(v, a, b) { return v < a ? a : v > b ? b : v; }
function lerp(a, b, k) { return a + (b - a) * k; }
function mjuk(k) { k = klam(k, 0, 1); return k * k * (3 - 2 * k); }
function rgb(a, k) { return 'rgb(' + Math.round(a[0] * k) + ',' + Math.round(a[1] * k) + ',' + Math.round(a[2] * k) + ')'; }
function bland(a, b, k) { return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)]; }

var MARK = { campo: [150, 158, 92], palmar: [138, 152, 86], monte: [96, 122, 70], loma: [170, 160, 104], estero: [104, 128, 100], arroyo: [118, 140, 112], trinchera: [156, 142, 98], fuerte: [160, 140, 96], campamento: [158, 150, 100], pueblo: [166, 150, 108], paso: [130, 140, 100] };
var DIS = [222, 214, 180];      // diset längst bort

// ═════════ Figurerna (ritas vända åt höger i enheter där en man är 21 hög) ═════════
function linje(c, a, b, d, e) { c.beginPath(); c.moveTo(a, b); c.lineTo(d, e); c.stroke(); }
function hatt(c, f, enkel) {
  c.fillStyle = f.hatt;
  if (f.shako) { c.fillRect(-1.9, -23.4, 4.4, 4.2); c.fillRect(-1.9, -19.6, 5.6, 0.8); if (!enkel) { c.fillStyle = '#e9c84a'; c.fillRect(-1.9, -20.6, 4.4, 0.6); c.fillStyle = '#d52b1e'; c.fillRect(-0.2, -23, 1.3, 1.3); } }
  else { c.fillRect(-1.9, -21.8, 4.4, 2.9); c.fillRect(-0.6, -19.4, 4.7, 0.8); if (!enkel) { c.fillStyle = f.band; c.fillRect(-1.9, -20, 4.4, 0.8); } }
}
// p: { ga: steglängd, lut: lutning, v: vapen (axel, port, fall, lagg, ladda, sta, strid, sabel, fana, stav, ingen), vada, lf: laddfas 0–1, t }
function man(c, x, y, h, dir, f, p, ph) {
  var u = h / 21, enkel = h < 15 || NB.enkelt, sw = p.ga ? Math.sin(ph) * p.ga : 0, bob = p.ga ? -Math.abs(Math.cos(ph)) * 0.35 * p.ga / 3 : 0;
  c.save(); c.translate(x, y + bob * u); c.scale(dir * u, u);
  if (p.lut) c.rotate(p.lut);
  c.lineCap = 'round';
  // benen
  c.strokeStyle = f.byx; c.lineWidth = 2.1; c.beginPath();
  var fy = p.vada ? -4 : -0.6; c.moveTo(-0.7, -8.4); c.lineTo(-0.7 - sw, fy); c.moveTo(0.7, -8.4); c.lineTo(0.7 + sw, fy); c.stroke();
  if (!p.vada && !enkel) { c.fillStyle = f.shako ? f.hud : '#2b2118'; c.fillRect(-1.2 - sw, -1.1, 2.5, 1.1); c.fillRect(0.2 + sw, -1.1, 2.5, 1.1); }
  var v = p.v;
  if (v === 'axel') { c.strokeStyle = '#3a2a1c'; c.lineWidth = 0.95; linje(c, 2.1, -9, 0.3, -24.5); c.strokeStyle = '#e2e4e6'; c.lineWidth = 0.6; linje(c, 0.3, -24.5, -0.1, -27.8); }
  // kroppen
  c.fillStyle = f.rock; c.fillRect(-2.6, -15.9, 5.2, 7.9);
  if (!enkel) { c.strokeStyle = f.rem; c.lineWidth = 0.75; linje(c, -2.2, -15.5, 2.3, -8.6); c.fillStyle = '#3a2a1c'; c.fillRect(-2.6, -9, 5.2, 0.9); }
  c.fillStyle = f.hud; c.beginPath(); c.arc(0.3, -17.7, 2.15, 0, 7); c.fill();
  hatt(c, f, enkel);
  // armar och vapen
  c.strokeStyle = f.rock; c.lineWidth = 1.7;
  if (v === 'axel') linje(c, 1.4, -14.8, 2.2, -9.6);
  else if (v === 'port') { linje(c, 1, -14.6, 3.4, -11.6); gevar(c, -2.6, -9.6, 4.8, -19.8, 1); }
  else if (v === 'fall' || v === 'strid') { var st = v === 'strid' ? Math.sin(p.t * 9 + ph) * 1.6 : 0; linje(c, 1, -14.6, 3.6 + st, -12.2); gevar(c, -3.2 + st, -10.8, 8.4 + st, -12.7, 1); }
  else if (v === 'lagg') { linje(c, 1, -14.8, 4.4, -15.2); gevar(c, -1.2, -14.9, 9.6, -15.7, 1); }
  else if (v === 'ladda') {
    var lf = p.lf || 0; gevar(c, 3.3, -0.8, 3.3, -20.5, 0);
    if (lf > 0.25 && lf < 0.8) { var rr = Math.abs(Math.sin(lf * 17)) * 6; c.strokeStyle = '#cfd2d4'; c.lineWidth = 0.45; linje(c, 3.3, -20.5, 3.3, -27.5 + rr); c.strokeStyle = f.rock; c.lineWidth = 1.7; linje(c, 1.2, -14.8, 3.3, -25 + rr); }
    else if (lf <= 0.25) linje(c, 1.2, -14.8, 1.6, -17.6);      // biter av patronen
    else linje(c, 1.2, -14.8, 3.1, -12);                        // fängkrut eller tändhatt
  }
  else if (v === 'sta') { linje(c, 1.4, -14.8, 2.7, -10.5); gevar(c, 2.9, -0.4, 2.9, -20.2, 1); }
  else if (v === 'sabel') { var up = p.hoj || 0; linje(c, 1.2, -14.8, 3.4 + up, -15.5 - 3 * (1 - up)); c.strokeStyle = '#e2e4e6'; c.lineWidth = 0.7; linje(c, 3.4 + up, -15.5 - 3 * (1 - up), 4.5 + 6 * up, -26 + 9 * up); }
  else if (v === 'fana') { linje(c, 1.2, -14.8, 2.2, -12); c.strokeStyle = '#4a3622'; c.lineWidth = 0.8; linje(c, 2.2, -7.5, 2.2, -35.5); }
  else if (v === 'stav') { linje(c, 1.2, -14.8, 3.2, -12.4); c.strokeStyle = '#4a3622'; c.lineWidth = 0.8; linje(c, -1.5 + (p.sx || 0), -11.4, 7.5 + (p.sx || 0), -12.6); if (p.glod) { c.fillStyle = '#ff9a3a'; c.beginPath(); c.arc(7.7 + (p.sx || 0), -12.6, 0.9, 0, 7); c.fill(); } }
  else if (v === 'snore') { linje(c, 1.2, -14.8, 3.6 - (p.ryck || 0) * 2.5, -12.8); }
  else if (v === 'upp') { linje(c, 1.2, -14.8, 2.6, -21.5); }
  else if (v === 'gersig') { linje(c, 1.3, -14.8, 3.1, -21.2); linje(c, -1.1, -14.8, -2.7, -21); }      // händerna i luften
  else linje(c, 1.2, -14.8, 1.8, -9.6);
  c.restore();
}
function gevar(c, a, b, d, e, baj) {
  c.strokeStyle = '#3a2a1c'; c.lineWidth = 0.95; linje(c, a, b, d, e);
  if (baj) { var l = Math.sqrt((d - a) * (d - a) + (e - b) * (e - b)) || 1; c.strokeStyle = '#e2e4e6'; c.lineWidth = 0.6; linje(c, d, e, d + (d - a) / l * 3.2, e + (e - b) / l * 3.2); }
}
// Häst och ryttare. g: 0 står, 1 skritt/trav, 2 galopp. v: upp (lansen i bygeln), falld, sabel, ingen
function ryttare(c, x, y, h, dir, f, p, ph) {
  var u = h / 21, enkel = h < 15 || NB.enkelt, g = p.g || 0, a = [0, 0, 0, 0], nick = 0, hopp = 0, i;
  if (g === 1) { a = [Math.sin(ph), -Math.sin(ph), -Math.sin(ph), Math.sin(ph)]; hopp = -Math.abs(Math.sin(ph)) * 0.5; }
  else if (g === 2) { a = [Math.sin(ph) * 1.5, Math.sin(ph + 0.5) * 1.5, Math.sin(ph + 2.5) * 1.5, Math.sin(ph + 3) * 1.5]; nick = Math.sin(ph + 1.2) * 0.07; hopp = -Math.max(0, Math.sin(ph + 0.6)) * 1.8; }
  c.save(); c.translate(x, y + hopp * u); c.scale(dir * u, u); c.rotate(nick); c.lineCap = 'round';
  var bx = [-9, -7, 7, 9];
  c.strokeStyle = f.hast; c.lineWidth = 1.7;
  for (i = 0; i < 4; i++) { var kx = bx[i] + a[i] * 2.6, lyft = g === 2 ? Math.max(0, a[i]) * 2.2 : Math.max(0, a[i]) * 0.9; c.beginPath(); c.moveTo(bx[i], -10); c.lineTo(kx, -5); c.lineTo(kx + a[i] * 2.8 - (i < 2 ? 0.6 : -0.3), -0.4 - lyft); c.stroke(); }
  c.strokeStyle = '#1d1510'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(-11.5, -15); c.quadraticCurveTo(-16 - (g === 2 ? 3 : 0), -14 - (g === 2 ? 2 : 0), -15.5 - (g === 2 ? 3 : 0), -7 - (g === 2 ? 3 : 0)); c.stroke();
  c.fillStyle = f.hast; c.beginPath(); c.ellipse(0, -13, 12.2, 4.9, 0, 0, 7); c.fill();
  var hy = g === 2 ? 2.5 : 0;      // i galopp sträcks halsen fram
  c.beginPath(); c.moveTo(7, -16.5); c.lineTo(14 + hy, -24.5 + hy); c.lineTo(17.5 + hy, -22.5 + hy); c.lineTo(12.5, -11.5); c.closePath(); c.fill();
  c.beginPath(); c.ellipse(17.8 + hy, -23.2 + hy, 4.2, 2.1, 0.55, 0, 7); c.fill();
  if (!enkel) { c.beginPath(); c.moveTo(14 + hy, -25.2 + hy); c.lineTo(14.6 + hy, -28 + hy); c.lineTo(15.8 + hy, -25.4 + hy); c.fill(); c.strokeStyle = '#1d1510'; c.lineWidth = 1.2; linje(c, 7.6, -17, 13.6 + hy, -25 + hy); c.fillStyle = 'rgba(255,255,255,0.13)'; c.beginPath(); c.ellipse(-1, -15, 8, 2, 0, 0, 7); c.fill(); }
  if (p.tom) { c.restore(); return; }      // herrelös häst
  // sadel och ryttare
  if (!enkel) { c.fillStyle = '#3a2a1c'; c.fillRect(-4, -18.6, 7.5, 1.6); }
  c.strokeStyle = f.byx; c.lineWidth = 2; linje(c, 0, -17.5, 1.8, -10.5); c.strokeStyle = '#2b2118'; c.lineWidth = 1.6; linje(c, 1.8, -10.5, 2.6, -8.6);
  c.fillStyle = f.rock; c.fillRect(-2.4, -25.8, 5, 8.3);
  if (!enkel) { c.strokeStyle = f.rem; c.lineWidth = 0.75; linje(c, -2, -25.4, 2.4, -18.2); }
  c.fillStyle = f.hud; c.beginPath(); c.arc(0.4, -27.6, 2.1, 0, 7); c.fill();
  c.save(); c.translate(0.1, -9.9); hatt(c, f, enkel); c.restore();
  c.strokeStyle = f.rock; c.lineWidth = 1.7;
  var v = p.v;
  if (v === 'upp') { linje(c, 1.2, -24.6, 3.2, -19.6); lans(c, 3.4, -11.5, 4.3, -46, f, enkel); }
  else if (v === 'falld') { linje(c, 1.2, -24.6, 4.2, -20.4); lans(c, -9, -19.4, 24.5, -21.4, f, enkel); }
  else if (v === 'sabel') { var sv = Math.sin(p.t * 8 + ph) * 0.5 + 0.5; linje(c, 1.2, -24.6, 4.4, -27 + sv * 4); c.strokeStyle = '#e2e4e6'; c.lineWidth = 0.75; linje(c, 4.4, -27 + sv * 4, 9.5 + sv * 3, -35.5 + sv * 11); }
  else linje(c, 1.2, -24.6, 4.5, -19.5);
  c.restore();
}
function lans(c, a, b, d, e, f, enkel) {
  c.strokeStyle = '#5a4428'; c.lineWidth = 0.75; linje(c, a, b, d, e);
  var l = Math.sqrt((d - a) * (d - a) + (e - b) * (e - b)) || 1, ux = (d - a) / l, uy = (e - b) / l;
  c.strokeStyle = '#e2e4e6'; c.lineWidth = 0.7; linje(c, d, e, d + ux * 2.4, e + uy * 2.4);
  if (!enkel) { c.fillStyle = f.platta; c.beginPath(); c.moveTo(d - ux * 0.5, d === a ? e : e - uy * 0.5); c.lineTo(d - ux * 4.2 - uy * 3.4, e - uy * 4.2 + ux * 3.4); c.lineTo(d - ux * 6, e - uy * 6); c.closePath(); c.fill(); }
}
// Fältkanon. rek = rekylen i enheter, typ: 'brons' eller 'jarn'
function pjas(c, x, y, h, dir, typ, rek, tung) {
  var u = h / 21 * (tung ? 1.25 : 1); c.save(); c.translate(x, y); c.scale(dir * u, u); c.translate(-rek, 0); c.lineCap = 'round';
  c.strokeStyle = '#4b3a26'; c.lineWidth = 1.5; linje(c, -1, -7, -15, -0.8);
  c.fillStyle = '#5a4630'; c.fillRect(-6, -9.6, 9.5, 3.2);
  c.strokeStyle = typ === 'jarn' ? '#3b3d40' : '#b9963f'; c.lineWidth = 3; linje(c, -6.2, -10.4, 12.5, -12.2);
  c.lineWidth = 3.8; linje(c, -6.2, -10.4, -1.5, -10.85); c.lineWidth = 3.5; linje(c, 11.2, -12.08, 12.7, -12.22);
  c.fillStyle = typ === 'jarn' ? '#3b3d40' : '#b9963f'; c.beginPath(); c.arc(-7.6, -10.3, 1.2, 0, 7); c.fill();
  c.strokeStyle = '#3d2f1e'; c.lineWidth = 1.4; c.beginPath(); c.arc(0, -6.6, 6.4, 0, 7); c.stroke();
  c.lineWidth = 0.7; for (var i = 0; i < 4; i++) { var a = i * Math.PI / 4 + rek * 0.15; linje(c, Math.cos(a) * 6.2, -6.6 + Math.sin(a) * 6.2, -Math.cos(a) * 6.2, -6.6 - Math.sin(a) * 6.2); }
  c.fillStyle = '#3d2f1e'; c.beginPath(); c.arc(0, -6.6, 1.3, 0, 7); c.fill();
  c.restore();
}
function raketstall(c, x, y, h, dir, laddad) {
  var u = h / 21; c.save(); c.translate(x, y); c.scale(dir * u, u); c.lineCap = 'round';
  c.strokeStyle = '#4b3a26'; c.lineWidth = 1.1; linje(c, -5, 0, 0, -13); linje(c, 5, 0, 0, -13); linje(c, -1, -1, 0, -13);
  c.strokeStyle = '#6b5433'; c.lineWidth = 1.6; linje(c, -9, -5, 9, -17);
  if (laddad) { c.strokeStyle = '#2f2f31'; c.lineWidth = 1.5; linje(c, 3, -14, 8.6, -17.8); c.strokeStyle = '#8a6c42'; c.lineWidth = 0.5; linje(c, -11, -4.4, 3, -14); }
  c.restore();
}
function liggande(c, x, y, h, f, vand, hast) {
  var u = h / 21; c.save(); c.translate(x, y); c.scale(vand * u, u * 0.62);
  if (hast) { c.fillStyle = f.hast; c.beginPath(); c.ellipse(0, -3.2, 12, 4.2, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(13.5, -2, 4, 2, 0.2, 0, 7); c.fill(); c.strokeStyle = f.hast; c.lineWidth = 1.6; c.lineCap = 'round'; linje(c, -8, -2, -11, 2.6); linje(c, 7, -2, 9, 3); }
  else { c.fillStyle = f.byx; c.fillRect(-9.5, -2.6, 8, 2.4); c.fillStyle = f.rock; c.fillRect(-1.5, -3.4, 7.8, 3.6); c.fillStyle = f.hud; c.beginPath(); c.arc(8.2, -1.8, 2.1, 0, 7); c.fill(); c.fillStyle = f.hatt; c.fillRect(10.6, -3.6, 3.2, 2.4); }
  c.restore();
}
function palm(c, x, y, h, v) {
  var u = h / 21, hh = 58 + v * 26; c.save(); c.translate(x, y); c.scale(u, u); c.lineCap = 'round';
  c.strokeStyle = '#6b5a3c'; c.lineWidth = 2.2; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(2 + v * 5, -hh * 0.5, 1 + v * 3, -hh); c.stroke();
  c.strokeStyle = '#4f6e34'; c.lineWidth = 1.6;
  for (var i = 0; i < 9; i++) { var a = -Math.PI * (0.02 + i / 8 * 0.96), l = 15 + (i * 7 % 5) * 1.6; c.beginPath(); c.moveTo(1 + v * 3, -hh); c.quadraticCurveTo(1 + v * 3 + Math.cos(a) * l * 0.7, -hh + Math.sin(a) * l * 0.9 - 2, 1 + v * 3 + Math.cos(a) * l, -hh + Math.sin(a) * l * 0.55 + 4.5); c.stroke(); }
  c.restore();
}
function trad(c, x, y, h, v) {
  var u = h / 21; c.save(); c.translate(x, y); c.scale(u, u);
  c.fillStyle = '#4a3a26'; c.fillRect(-1.4, -22, 2.8, 22);
  c.fillStyle = v > 0.5 ? '#3f6034' : '#4a6b3a'; c.beginPath(); c.arc(0, -31, 14 + v * 5, 0, 7); c.arc(-10, -24, 9, 0, 7); c.arc(10, -25, 9.5, 0, 7); c.fill();
  c.fillStyle = 'rgba(190,210,130,0.22)'; c.beginPath(); c.arc(-4, -36, 8, 0, 7); c.fill();
  c.restore();
}
function talt(c, x, y, h) { var u = h / 21; c.save(); c.translate(x, y); c.scale(u, u); c.fillStyle = '#e8e0cc'; c.beginPath(); c.moveTo(-13, 0); c.lineTo(0, -19); c.lineTo(13, 0); c.closePath(); c.fill(); c.fillStyle = '#b9ad90'; c.beginPath(); c.moveTo(0, -19); c.lineTo(13, 0); c.lineTo(4, 0); c.closePath(); c.fill(); c.fillStyle = '#4a3c2a'; c.beginPath(); c.moveTo(-2.4, 0); c.lineTo(0, -8); c.lineTo(2.4, 0); c.fill(); c.restore(); }
function hus(c, x, y, h, v) { var u = h / 21; c.save(); c.translate(x, y); c.scale(u, u); c.fillStyle = '#d9c9a6'; c.fillRect(-16, -17, 32, 17); c.fillStyle = '#a2573a'; c.beginPath(); c.moveTo(-18.5, -17); c.lineTo(-13, -25); c.lineTo(13, -25); c.lineTo(18.5, -17); c.closePath(); c.fill(); c.fillStyle = '#4a3828'; c.fillRect(-3, -10, 6, 10); c.fillRect(8, -12, 4, 4); if (v > 0.6) { c.fillStyle = '#d9c9a6'; c.fillRect(-27, -38, 9, 38); c.fillStyle = '#a2573a'; c.beginPath(); c.moveTo(-28.5, -38); c.lineTo(-22.5, -47); c.lineTo(-16.5, -38); c.fill(); } c.restore(); }

// ═════════ Scenen ═════════
// Hur ett steg längs x och längs z syns på skärmen (åt höger, uppåt). stor = figurernas storlek mot avstånden.
var LIGG = { xx: 1, xy: 0, zx: 0.5, zy: 0.37, stor: 1 }, STA = { xx: 0.72, xy: 0.52, zx: -0.6, zy: 0.44, stor: 1.27 };
NB.ny = function (cv, o) {
  o = o || {};
  var c = cv.getContext('2d'), r = rng(o.fro || 11);
  var N = { cv: cv, c: c, W: 600, H: 340, dpr: 1, t: 0, grupper: {}, lista: [], rok: [], lik: [], fx: [], text: [], klockor: [], tw: [], saker: [],
    kam: { u: -150, v: 0, b: 460, yc: 200 }, pr: LIGG, botten: 36, auto: true, lugn: !!o.lugn, tA: o.tA || { id: 'campo' }, tD: o.tD || { id: 'campo' }, regn: !!o.regn, ljud: o.ljud || function () {}, vind: 2 + r() * 2.5, skak: 0, r: r };
  var idA = N.tA.id || 'campo', idD = N.tD.id || 'campo', verk = !!N.tD.works, vadaD = !!N.tD.bog, vadaA = !!N.tA.bog;
  N.verk = verk;

  // ── Mått och avbildning ──
  N.storlek = function (w, h, dpr) {
    N.W = w; N.H = h; N.dpr = dpr || 1; N.pr = w / h < 1.12 ? STA : LIGG;
    cv.width = Math.round(w * N.dpr); cv.height = Math.round(h * N.dpr); cv.style.width = w + 'px'; cv.style.height = h + 'px';
    if (N.auto) N.kameraNu();
  };
  function px() { return N.W / N.kam.b; }
  function figTak() { return Math.min(N.H * 0.15, N.W * 0.085, 66); }
  function figH() { return klam(px() * MAN * N.pr.stor, 9, figTak()); }
  function yHor() { return Math.round(N.H * 0.2); }
  function hojd(x) { return idD === 'loma' ? 13 * mjuk((x + 95) / 85) : idD === 'fuerte' ? 5 * mjuk((x + 40) / 30) : 0; }      // marken reser sig mot en höjd (i steg)
  // Från marken till skärmen. Det tredje talet är storleken: det som står längre ner i bilden är närmare och större.
  function P(x, z) {
    var s = px(), pr = N.pr, y = N.kam.yc - (x * pr.xy + z * pr.zy + hojd(x) - N.kam.v) * s;
    return [N.W / 2 + (x * pr.xx + z * pr.zx - N.kam.u) * s, y, klam(1 + 0.3 * (y - N.kam.yc) / Math.max(60, N.H - yHor() - N.botten), 0.84, 1.18)];
  }
  // Från skärmen till marken (höjden räknas inte)
  function Q(X, Y) { var s = px(), pr = N.pr, u = (X - N.W / 2) / s + N.kam.u, v = (N.kam.yc - Y) / s + N.kam.v, det = pr.xx * pr.zy - pr.xy * pr.zx; return [(u * pr.zy - v * pr.zx) / det, (v * pr.xx - u * pr.xy) / det]; }
  // Den bit av marken som syns, med lite till runt om
  function synligt() {
    var o = { x0: 1e9, x1: -1e9, z0: 1e9, z1: -1e9 }, yh = yHor() - 4;
    [Q(0, yh), Q(N.W, yh), Q(0, N.H), Q(N.W, N.H)].forEach(function (q) { o.x0 = Math.min(o.x0, q[0]); o.x1 = Math.max(o.x1, q[0]); o.z0 = Math.min(o.z0, q[1]); o.z1 = Math.max(o.z1, q[1]); });
    o.x0 -= 20; o.x1 += 20; o.z0 -= 20; o.z1 += 20; return o;
  }
  N.P = P; N.figH = figH;
  // Skalan och mitten som får rutan u0–u1, v0–v1 att rymmas mellan horisonten och remsan längst ner (N.botten, där faktaraden står)
  function passa(u0, u1, v0, v1) {
    var topp = yHor() + 6, bott = N.H - N.botten - 5, du = Math.max(40, u1 - u0), dv = Math.max(16, v1 - v0), tak = figTak();
    var s = (N.W - 16) / du, fh = Math.min(tak, s * MAN * N.pr.stor);
    s = Math.max(0.3, Math.min((N.W - 16 - fh) / du, (bott - topp - fh * 1.15) / dv, N.W / 96));
    fh = Math.min(tak, s * MAN * N.pr.stor);
    return { u: (u0 + u1) / 2, v: (v0 + v1) / 2, b: N.W / s, yc: (topp + fh * 1.15 + bott) / 2 };
  }
  // Kameraläget som visar grupperna (ids), eller alla som kameran ska följa
  function kameraMal(ids) {
    var pr = N.pr, u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9, n = 0;
    N.lista.forEach(function (g) {
      if (ids ? ids.indexOf(g.id) < 0 : (g.borta || !g.kamera)) return; n++;
      var m = g.kl === 'cav' ? 22 : 14, hx = hojd(g.x);
      [[g.x - m, g.z0], [g.x - m, g.z1], [g.x + m, g.z0], [g.x + m, g.z1]].forEach(function (q) { var u = q[0] * pr.xx + q[1] * pr.zx, v = q[0] * pr.xy + q[1] * pr.zy + hx; if (u < u0) u0 = u; if (u > u1) u1 = u; if (v < v0) v0 = v; if (v > v1) v1 = v; });
    });
    return n ? passa(u0, u1, v0, v1) : null;
  }

  // ── Tid ──
  N.vanta = function (ms) { if (N.lugn || ms <= 0) return Promise.resolve(); return new Promise(function (ok) { N.klockor.push({ t: N.t + ms / 1000, ok: ok }); }); };
  N.tween = function (ms, fn) { if (N.lugn || ms <= 0) { fn(1); return Promise.resolve(); } return new Promise(function (ok) { N.tw.push({ t0: N.t, d: ms / 1000, fn: fn, ok: ok }); }); };

  // ── Grupper ──
  // d: { id, sida: 'a'|'d', kl, nat, str, x, z0, z1, roll, raket, tung, tand: 'lunta'|'friktion', jarn, kamera }
  N.grupp = function (d) {
    var f = E.FARG[d.nat] || E.FARG.py;
    var g = { id: d.id, sida: d.sida, dir: d.sida === 'a' ? 1 : -1, kl: d.kl, nat: d.nat, f: f, x: d.x, z0: d.z0 == null ? -62 : d.z0, z1: d.z1 == null ? 88 : d.z1, roll: d.roll || 'huvud', raket: !!d.raket, tung: !!d.tung, tand: d.tand || 'friktion', jarn: !!d.jarn,
      order: 'sta', fig: [], pjaser: [], str: d.str, gang: 0, fas: 0, form: 'linje', kamera: d.kamera !== false, vada: false, skans: d.sida === 'd' && verk, a: 1, tid: 0 };
    var i, n, fl;
    if (g.kl === 'art') {
      var np = g.raket ? 3 : g.tung ? 3 : 4; n = Math.max(2, Math.round(PER.art * d.str));
      for (i = 0; i < np; i++) g.pjaser.push({ z: lerp(g.z0, g.z1, (i + 0.5) / np), rek: 0, cykel: -1, t0: 0, laddad: true });
      for (i = 0; i < n; i++) { var k = i % np, roll = Math.floor(i / np) % 5, pos = [[13, 3], [-5, -3], [-6.5, 3.4], [11, -3.4], [-19, 0]][roll]; g.fig.push(ny(g, g.pjaser[k].z + pos[1], pos[0] * MAN / 21, { pjas: k, roll: roll })); }
    } else {
      var per = PER[g.kl]; n = Math.max(1, Math.round(per * d.str)); fl = Math.ceil(n / 2);
      for (i = 0; i < n; i++) g.fig.push(ny(g, lerp(g.z0, g.z1, ((i >> 1) + 0.5) / fl), -(i & 1) * (g.kl === 'cav' ? 15 : 5), { led: i & 1 }));
      if (g.kl === 'inf') { g.fig.push(ny(g, lerp(g.z0, g.z1, 0.5) + 0.6, 6.5, { off: 1 })); g.fig.push(ny(g, lerp(g.z0, g.z1, 0.5) - 0.6, -2.3, { fana: 1 })); }
      else g.fig.push(ny(g, lerp(g.z0, g.z1, 0.5) + 0.6, 15, { off: 1 }));
    }
    N.grupper[d.id] = g; N.lista.push(g); return g;
  };
  function ny(g, z, dx, x) { var q = { g: g, z: z, tz: z, dx: dx, tdx: dx, ph: r() * 6.28, jx: (r() - 0.5) * 1.4, hh: 0.94 + r() * 0.12, s: 'liv', led: 0, tl: 0, ts: 0, vf: 1, fx: 0, fz: 0 }; for (var k in x) q[k] = x[k]; return q; }
  function levande(g) { return g.fig.filter(function (q) { return q.s === 'liv' && !q.off && !q.fana; }); }
  // Figurer faller tills antalet stämmer med styrkan. De andra sluter leden.
  N.styrka = function (id, str) {
    var g = N.grupper[id]; if (!g) return; g.str = str;
    var lev = levande(g), mal = Math.round(PER[g.kl] * Math.max(0, str)), bort = lev.length - mal;
    while (bort-- > 0 && lev.length) {
      var fram = lev.filter(function (q) { return !q.led; }), pool = fram.length && r() < 0.65 ? fram : lev, q = pool[Math.floor(r() * pool.length)];
      q.s = 'faller'; q.ts = N.t + r() * 0.35; lev.splice(lev.indexOf(q), 1);
    }
    if (str <= 0) g.fig.forEach(function (q) { if (q.s === 'liv' && (q.off || q.fana)) { q.s = 'faller'; q.ts = N.t + 0.2 + r() * 0.3; } });
    if (g.kl !== 'art' && g.form === 'linje') slut_leden(g);
  };
  function slut_leden(g) {
    var lev = levande(g).sort(function (a, b) { return a.tz - b.tz || a.led - b.led; }), n = lev.length, fl = Math.ceil(n / 2), mitt = (g.z0 + g.z1) / 2, bredd = (g.z1 - g.z0) * Math.max(0.3, Math.min(1, fl / Math.ceil(PER[g.kl] * 10 / 2) + 0.1));
    lev.forEach(function (q, i) { q.tz = mitt - bredd / 2 + bredd * ((i >> 1) + 0.5) / fl; q.led = i & 1; q.tdx = -(i & 1) * (g.kl === 'cav' ? 15 : 5); });
  }
  // Fyrkant: en tät klunga med bajonetter åt alla håll
  N.fyrkant = function (id) {
    var g = N.grupper[id]; if (!g || g.kl !== 'inf') return Promise.resolve(); g.form = 'fyrkant';
    var lev = levande(g), n = lev.length, kol = Math.max(3, Math.round(Math.sqrt(n * 1.15))), rad = Math.ceil(n / kol), mitt = (g.z0 + g.z1) / 2;
    lev.forEach(function (q, i) { var kx = i % kol, ry = Math.floor(i / kol); q.tz = mitt + (ry - (rad - 1) / 2) * 4.4; q.tdx = -kx * 3.9; q.vf = kx >= kol / 2 ? -1 : 1; q.kant = kx === 0 || kx === kol - 1 || ry === 0 || ry === rad - 1; });
    g.fig.forEach(function (q) { if (q.off || q.fana) { q.tz = mitt + (q.off ? 0.5 : -0.5); q.tdx = -kol * 1.95; } });
    g.order = 'fyrkant'; N.ljud('trumma');
    return N.vanta(1200);
  };
  N.order = function (id, o) { var g = N.grupper[id]; if (g) { g.order = o; g.tid = N.t; } };
  // Flyttar gruppen till x. tempo: takt, sprang, trav, galopp, fly
  N.flytta = function (id, x, ms, tempo) {
    var g = N.grupper[id]; if (!g) return Promise.resolve();
    var x0 = g.x; g.gang = tempo === 'sprang' || tempo === 'galopp' ? 2 : 1; g.order = tempo === 'sprang' ? 'sprang' : tempo === 'galopp' ? 'chock' : 'marsch';
    return N.tween(ms, function (k) { var e = tempo === 'takt' || tempo === 'trav' ? k : k * (0.6 + 0.4 * k); g.x = x0 + (x - x0) * e; }).then(function () { g.gang = 0; if (g.order === 'marsch' || g.order === 'sprang') g.order = 'sta'; });
  };
  // Salva: lägg an, eld, ladda om. o: { spridd, klick, andel }
  N.salva = function (id, o) {
    o = o || {}; var g = N.grupper[id]; if (!g) return Promise.resolve();
    var lev = levande(g), andel = o.andel == null ? 1 : o.andel, dr = o.spridd ? 900 : 260, sist = 0;
    g.order = 'lagg'; g.tid = N.t;
    return N.vanta(o.spridd ? 180 : 420).then(function () {
      lev.forEach(function (q) {
        if (q.s !== 'liv' || r() > andel) return;
        var d = (o.spridd ? r() : (q.tz - g.z0) / (g.z1 - g.z0 + 0.001) * 0.55 + r() * 0.45) * dr / 1000; sist = Math.max(sist, d);
        q.skott = N.t + d; q.klick = !!o.klick && r() < 0.33;
      });
      N.ljud(o.spridd ? 'spridd' : 'salva'); N.skak = Math.max(N.skak, o.spridd ? 0.15 : 0.5);
      return N.vanta(sist * 1000 + 160);
    }).then(function () { if (g.order === 'lagg') g.order = 'ladda'; });
  };
  // Batteriet skjuter en omgång. o: { mot: x, typ: 'kula'|'granat'|'kartesch'|'raket', fort }
  N.kanon = function (id, o) {
    o = o || {}; var g = N.grupper[id]; if (!g) return Promise.resolve();
    var typ = g.raket ? 'raket' : (o.typ || 'kula'), T = o.fort ? 0.9 : 2.3;
    g.pjaser.forEach(function (pj, i) {
      var folk = g.fig.filter(function (q) { return q.pjas === i && q.s === 'liv'; }).length; if (folk < 2 && !N.lugn) return;
      pj.cykel = 0; pj.t0 = N.t + i * 0.22 + r() * 0.1 - (o.fort ? 1.4 : 0); pj.T = 2.3; pj.typ = typ; pj.mot = o.mot == null ? 0 : o.mot; pj.motz = lerp(-50, 76, r()); pj.skjutit = false;
    });
    if (N.lugn) { g.pjaser.forEach(function (pj, i) { avfyra(g, pj, i); pj.cykel = -1; }); return Promise.resolve(); }
    return N.vanta((T + g.pjaser.length * 0.22 + (typ === 'raket' ? 0.9 : 0.45)) * 1000);
  };
  function mynning(g, pj) { return [g.x + g.dir * (g.raket ? 3.6 : 5.6 - pj.rek * MAN / 21), g.raket ? 7.6 : 5.2]; }      // x i steg, höjd över marken i steg
  function avfyra(g, pj, i) {
    var m = mynning(g, pj), k; pj.skjutit = true; pj.laddad = false;
    if (pj.typ === 'raket') {
      N.fx.push({ t: 'raket', x0: m[0], h0: m[1], z: pj.z, z0: pj.z, x1: pj.mot + (r() - 0.5) * 50, z1: pj.motz, t0: N.t, d: 1.0 + r() * 0.3, sn: r() * 6, vr: 6 + r() * 8 });
      for (k = 0; k < 5; k++) rok(m[0] - g.dir * 3, pj.z, m[1], 1.4, 0.4, -g.dir * (4 + r() * 6));
      N.ljud('raket'); return;
    }
    pj.rek = 8.5; N.skak = Math.max(N.skak, 0.9);
    N.fx.push({ t: 'blixt', x: m[0] + g.dir * 2, z: pj.z, h: m[1], r: 2.6, t0: N.t, d: 0.11 });
    N.fx.push({ t: 'blixt', x: g.x - g.dir * 2.4, z: pj.z, h: 7.4, r: 0.9, t0: N.t - 0.03, d: 0.1 });      // sticklågan ur fänghålet
    for (k = 0; k < 10; k++) rok(m[0] + g.dir * (2 + r() * 14), pj.z + (r() - 0.5) * 4, m[1] * (0.5 + r() * 0.8), 2.2 + r() * 2.2, 0.42, g.dir * (10 + r() * 24));
    rok(g.x - g.dir * 2.4, pj.z, 8.5, 1.1, 0.3, 0);
    if (pj.typ === 'kartesch') { for (k = 0; k < 16; k++) N.fx.push({ t: 'stank', x: m[0] + g.dir * (14 + r() * Math.abs(pj.mot - m[0]) * 0.95), z: pj.z + (r() - 0.5) * 30, t0: N.t + 0.03 + r() * 0.16, d: 0.5 }); }
    else N.fx.push({ t: 'kula', x0: m[0], h0: m[1], z: pj.z, z0: pj.z, x1: pj.mot + g.dir * 8, z1: pj.motz, t0: N.t, d: 0.34, granat: pj.typ === 'granat', dir: g.dir });
    N.ljud('kanon', i);
  }
  // Handgemäng: de främsta blandas, klingor och kolvar
  N.strid = function (ids, pa) { ids.forEach(function (id) { var g = N.grupper[id]; if (g && !g.flyr) { g.order = pa ? 'strid' : 'sta'; g.tid = N.t; } }); if (pa) N.ljud('klang'); };
  // Förbandet kan inte komma undan och sträcker vapen
  N.gersig = function (id) { var g = N.grupper[id]; if (g && !g.flyr) { g.order = 'gersig'; g.gang = 0; g.tid = N.t; } };
  N.fly = function (id, ms) {
    var g = N.grupper[id]; if (!g) return Promise.resolve();
    g.order = 'fly'; g.gang = 2; g.flyr = true; g.fig.forEach(function (q) { q.fx = (r() - 0.3) * 26; q.fz = (r() - 0.5) * 12; });
    var x0 = g.x, till = x0 - g.dir * 150;
    return N.tween(ms || 1700, function (k) { g.x = x0 + (till - x0) * k * k * 0.9; g.spr = k; if (k > 0.6) g.a = 1 - (k - 0.6) / 0.4; }).then(function () { g.borta = true; g.kamera = false; });
  };
  // Helt om och tillbaka dx steg, i ordning
  N.ater = function (id, dx, ms) {
    var g = N.grupper[id]; if (!g || g.borta || g.flyr) return Promise.resolve();
    var x0 = g.x; g.om = true; g.gang = 1; g.order = 'marsch';
    return N.tween(ms, function (k) { g.x = x0 - g.dir * dx * mjuk(k); }).then(function () { g.om = false; g.gang = 0; g.order = 'sta'; });
  };
  // Flyttar gruppen i sidled (längs ledet), till exempel när rytteriet svänger ut mot flanken
  N.sidleds = function (id, dz, ms) {
    var g = N.grupper[id]; if (!g) return Promise.resolve();
    var z0 = g.z0, z1 = g.z1, f0 = g.fig.map(function (q) { return q.tz; });
    return N.tween(ms, function (k) { var e = mjuk(k); g.z0 = z0 + dz * e; g.z1 = z1 + dz * e; g.fig.forEach(function (q, i) { q.tz = f0[i] + dz * e; q.z = q.tz; }); });
  };
  // Allt som väntar blir klart på en gång (den som vill hoppa över)
  N.spola = function () { N.lugn = true; var w = N.tw.splice(0), k = N.klockor.splice(0); w.forEach(function (x) { x.fn(1); x.ok(); }); k.forEach(function (x) { x.ok(); }); };
  N.bort = function (id) { var g = N.grupper[id]; if (g) { g.borta = true; g.kamera = false; } };
  // Graven framför försvararen (minislaget). syns: känd från början. N.gravFram() visar den, N.hopp(id, pa) låter ryttarna ta den i språnget.
  N.gravNy = function (syns) { N.grav = { a: syns ? 1 : 0 }; };
  N.gravFram = function (ms) { if (!N.grav || N.grav.a >= 1) return Promise.resolve(); var a0 = N.grav.a; return N.tween(ms || 500, function (k) { N.grav.a = a0 + (1 - a0) * k; }); };
  N.hopp = function (id, pa) { var g = N.grupper[id]; if (g) g.hopp = !!pa; };
  N.skrik = function (id, s, farg) { var g = N.grupper[id]; if (!g || N.lugn) return; N.text.push({ x: g.x + g.dir * 6, z: (g.z0 + g.z1) / 2, h: 36, s: s, farg: farg || '#fff3c8', t0: N.t, d: 1.6, stor: true }); };
  N.siffra = function (id, n, farg) { var g = N.grupper[id]; if (!g || !(n > 0)) return; N.text.push({ x: g.x, z: (g.z0 + g.z1) / 2 + 14, h: 27, s: '−' + n, farg: farg || '#ffd76a', t0: N.t, d: N.lugn ? 99 : 1.7 }); };
  // Kameran går till grupperna ids och stannar där tills kameraAuto anropas
  N.kameraPa = function (ids, ms) {
    N.auto = false; var k0 = { u: N.kam.u, v: N.kam.v, b: N.kam.b, yc: N.kam.yc }, m = kameraMal(ids); if (!m) return Promise.resolve();
    return N.tween(ms == null ? 900 : ms, function (k) { var e = mjuk(k); N.kam.u = lerp(k0.u, m.u, e); N.kam.v = lerp(k0.v, m.v, e); N.kam.b = lerp(k0.b, m.b, e); N.kam.yc = lerp(k0.yc, m.yc, e); });
  };
  N.kameraAuto = function () { N.auto = true; };

  // ── Rök, damm och annat som far ──
  function rok(x, z, h, rr, a, vx) { if (N.lugn && N.rok.length > 40) return; if (N.rok.length > 260) N.rok.splice(0, 14); N.rok.push({ x: x, z: z, h: h, r: rr, a: a, vx: vx || 0, t0: N.t, liv: 6 + r() * 6, m: r() }); }
  function damm(x, z, n, sp) { for (var i = 0; i < n; i++) N.fx.push({ t: 'damm', x: x + (r() - 0.5) * (sp || 6), z: z + (r() - 0.5) * 3, t0: N.t + r() * 0.1, d: 0.7 + r() * 0.5, vx: (r() - 0.5) * 6 }); }
  N.damm = damm; N.rokMoln = rok;
  var moln = document.createElement('canvas'); moln.width = moln.height = 64;
  (function () { var m = moln.getContext('2d'), g = m.createRadialGradient(32, 32, 2, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.55, 'rgba(255,255,255,0.75)'); g.addColorStop(1, 'rgba(255,255,255,0)'); m.fillStyle = g; m.fillRect(0, 0, 64, 64); })();

  // ── Mark och bakgrund ──
  var bak = null, bakNyckel = '';
  function sak(typ, x, z, v) { N.saker.push({ typ: typ, x: x, z: z, v: v }); }
  (function stro() {
    var i;
    function over(id, x0, x1) {
      if (id === 'palmar') for (i = 0; i < 12; i++) sak('palm', lerp(x0, x1, r()), r() < 0.5 ? 74 + r() * 70 : -74 - r() * 60, r());
      if (id === 'monte') for (i = 0; i < 30; i++) sak('trad', lerp(x0 + 24, x1 + 70, r()), -140 + r() * 290, r());
      if (id === 'campamento') for (i = 0; i < 8; i++) sak('talt', lerp(x0 + 62, x1 + 40, r()), -120 + r() * 250, r());
      if (id === 'pueblo') for (i = 0; i < 5; i++) sak('hus', lerp(x0 + 70, x1 + 50, i / 4), -110 + r() * 230, i === 1 ? 1 : r() * 0.5);
      if (id === 'estero' || id === 'arroyo' || id === 'paso') for (i = 0; i < 34; i++) sak('vass', lerp(x0, x1, r()), -150 + r() * 300, r());
    }
    over(idD, -30, 150); if (idA !== idD) over(idA, -470, -200);
    for (i = 0; i < 240; i++) sak('tuva', -760 + r() * 1200, -330 + r() * 660, r());
  })();
  function markfarg(x) { var a = MARK[idA] || MARK.campo, d = MARK[idD] || MARK.campo; return bland(a, d, mjuk((x + 235) / 170)); }
  function malaBak() {
    var nyckel = N.W + 'x' + N.H; if (bak && bakNyckel === nyckel) return; bakNyckel = nyckel;
    var rb = rng(5); bak = document.createElement('canvas'); bak.width = Math.max(2, Math.round(N.W * 2.2)); bak.height = Math.round(yHor() + 4); var b = bak.getContext('2d'), W2 = bak.width, i, yf = yHor();
    var g = b.createLinearGradient(0, 0, 0, yf); if (N.regn) { g.addColorStop(0, '#59646c'); g.addColorStop(1, '#a3a9a4'); } else { g.addColorStop(0, '#74a9d4'); g.addColorStop(0.75, '#d3e2dc'); g.addColorStop(1, '#efe6c6'); }
    b.fillStyle = g; b.fillRect(0, 0, W2, yf + 4);
    if (!N.regn) { b.fillStyle = 'rgba(255,255,255,0.6)'; for (i = 0; i < 8; i++) { var cx = rb() * W2, cy = yf * (0.18 + rb() * 0.42), cw = 34 + rb() * 80; b.beginPath(); b.ellipse(cx, cy, cw, 5 + rb() * 6, 0, 0, 7); b.ellipse(cx + cw * 0.4, cy - 5, cw * 0.5, 6, 0, 0, 7); b.fill(); } }
    b.fillStyle = N.regn ? '#6f7f72' : '#8fa583'; b.beginPath(); b.moveTo(0, yf + 4); for (i = 0; i <= W2; i += 6) b.lineTo(i, yf - 4 - Math.abs(Math.sin(i * 0.031) * 6 + Math.sin(i * 0.11) * 3) - (Math.sin(i * 0.004 + 1) > 0.3 ? 4 : 0)); b.lineTo(W2, yf + 4); b.fill();
    b.strokeStyle = N.regn ? '#5f7064' : '#7b946d'; b.lineWidth = 1.2; for (i = 0; i < 50; i++) { var px2 = rb() * W2, ph2 = 8 + rb() * 12; b.beginPath(); b.moveTo(px2, yf); b.lineTo(px2 + 1, yf - ph2); b.stroke(); b.beginPath(); b.arc(px2 + 1, yf - ph2, 3.5 + rb() * 3, Math.PI, 0); b.stroke(); }
  }
  function fyrhorn(xa, xb, za, zb) { var a = P(xa, za), b = P(xb, za), d = P(xb, zb), e = P(xa, zb); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.lineTo(d[0], d[1]); c.lineTo(e[0], e[1]); c.closePath(); }
  function ritaMark() {
    var H = N.H, W = N.W, yf = yHor(), i, sy = synligt(), mitt = Q(W / 2, (yf + H) / 2), steg = px() > 2.4 ? 6 : px() > 1.2 ? 12 : 24, xa;
    N.syn = sy; malaBak();
    var ox = ((N.kam.u * px() * 0.1) % (bak.width - W) + (bak.width - W)) % (bak.width - W);
    c.drawImage(bak, ox, 0, W, yf + 2, 0, 0, W, yf + 2);
    var gr = c.createLinearGradient(0, yf, 0, H), m0 = markfarg(mitt[0]); gr.addColorStop(0, rgb(bland(m0, DIS, N.regn ? 0.2 : 0.42), N.regn ? 0.82 : 1)); gr.addColorStop(1, rgb(m0, N.regn ? 0.78 : 0.95));
    c.fillStyle = gr; c.fillRect(0, yf, W, H - yf);
    c.save(); c.beginPath(); c.rect(0, yf, W, H - yf); c.clip();
    // remsor tvärs över anfallets väg, så att färgen skiftar från anfallarens terräng till försvararens
    if (idA !== idD) for (xa = Math.max(Math.floor(sy.x0 / steg) * steg, -260); xa < Math.min(sy.x1, -40); xa += steg) { var col = markfarg(xa + steg / 2), d0 = markfarg(mitt[0]); if (Math.abs(col[0] - d0[0]) + Math.abs(col[1] - d0[1]) + Math.abs(col[2] - d0[2]) < 2) continue; c.fillStyle = 'rgba(' + Math.round(col[0]) + ',' + Math.round(col[1]) + ',' + Math.round(col[2]) + ',0.6)'; fyrhorn(xa, xa + steg * 1.03, sy.z0, sy.z1); c.fill(); }
    if (idA !== idD) { var ca = markfarg(-400), cd = markfarg(100); c.fillStyle = 'rgba(' + Math.round(ca[0]) + ',' + Math.round(ca[1]) + ',' + Math.round(ca[2]) + ',0.6)'; fyrhorn(Math.min(sy.x0, -262), -259.5, sy.z0, sy.z1); c.fill(); c.fillStyle = 'rgba(' + Math.round(cd[0]) + ',' + Math.round(cd[1]) + ',' + Math.round(cd[2]) + ',0.6)'; fyrhorn(-40.5, Math.max(sy.x1, -38), sy.z0, sy.z1); c.fill(); }
    if (idD === 'loma' || idD === 'fuerte') for (i = 0; i < 9; i++) { c.fillStyle = 'rgba(60,50,20,' + (0.07 * Math.sin(Math.PI * (i + 0.5) / 9)).toFixed(3) + ')'; fyrhorn(-100 + i * 10, -89.6 + i * 10, sy.z0, sy.z1); c.fill(); }      // slänten
    vatten(idA, Math.min(sy.x0, -640), -212, sy); vatten(idD, -28, Math.max(sy.x1, 210), sy);
    if (verk) { c.fillStyle = 'rgba(46,35,20,0.55)'; fyrhorn(-15.5, -9.5, sy.z0, sy.z1); c.fill(); }      // graven framför vallen
    if (N.grav) {      // minislaget: en grav i det höga gräset. Den syns knappt förrän någon står vid kanten.
      c.fillStyle = 'rgba(40,30,16,' + (0.07 + 0.55 * N.grav.a).toFixed(3) + ')'; fyrhorn(-16.5, -9.5, sy.z0, sy.z1); c.fill();
      if (N.grav.a > 0.02) { c.fillStyle = 'rgba(164,134,88,' + (0.5 * N.grav.a).toFixed(3) + ')'; fyrhorn(-9.5, -7.6, sy.z0, sy.z1); c.fill(); }      // uppkastad jord på deras sida
    }
    c.restore();
    var dis = c.createLinearGradient(0, yf, 0, yf + H * 0.2); dis.addColorStop(0, 'rgba(' + DIS.join(',') + ',' + (N.regn ? 0.3 : 0.55) + ')'); dis.addColorStop(1, 'rgba(' + DIS.join(',') + ',0)'); c.fillStyle = dis; c.fillRect(0, yf, W, H * 0.2);
  }
  function vatten(id, xa, xb, sy) {
    if (id !== 'estero' && id !== 'arroyo' && id !== 'paso') return;
    c.fillStyle = N.regn ? 'rgba(92,108,112,0.6)' : 'rgba(98,136,142,0.58)'; fyrhorn(xa, xb, sy.z0, sy.z1); c.fill();
    c.strokeStyle = 'rgba(232,242,236,0.3)'; c.lineWidth = 1;
    var x0 = Math.max(xa, sy.x0), x1 = Math.min(xb, sy.x1); if (x1 <= x0) return;
    for (var i = 0; i < 60; i++) { var z = ((i * 0.618 + 0.11) % 1 - 0.5) * 620, x = lerp(Math.max(xa, -700), Math.min(xb, 420), (i * 0.37 + 0.2) % 1) + Math.sin(N.t * 0.5 + i) * 1.5, q = P(x, z), l = 6 * px(); if (q[0] < -20 || q[0] > N.W + 20 || q[1] < yHor() + 3 || q[1] > N.H + 4) continue; c.beginPath(); c.moveTo(q[0] - l, q[1]); c.lineTo(q[0] + l, q[1]); c.stroke(); }
    if (id === 'paso') { c.fillStyle = '#7a6444'; fyrhorn(xa + 20, xb - 30, -5, 5); c.fill(); }
  }

  // ── Ett steg i tiden ──
  N.steg = function (dt) {
    N.t += dt; var i, g, q;
    for (i = N.klockor.length - 1; i >= 0; i--) if (N.klockor[i].t <= N.t) { var kl = N.klockor.splice(i, 1)[0]; kl.ok(); }
    for (i = N.tw.length - 1; i >= 0; i--) { var w = N.tw[i], k = Math.min(1, (N.t - w.t0) / w.d); w.fn(k); if (k >= 1) { N.tw.splice(i, 1); w.ok(); } }
    N.skak *= Math.pow(0.02, dt);
    for (i = 0; i < N.lista.length; i++) {
      g = N.lista[i]; if (g.borta) continue;
      var fart = g.gang === 2 ? (g.kl === 'cav' ? 13 : 9.5) : g.gang === 1 ? (g.kl === 'cav' ? 7.5 : 5.6) : 0; g.fas += dt * fart;
      g.vada = g.sida === 'a' ? (vadaA && g.x < -214) || (vadaD && g.x > -36) : vadaD;
      if (g.gang && (g.kl === 'cav' || g.gang === 2) && !g.vada && r() < dt * 9) damm(g.x - g.dir * 6, lerp(g.z0, g.z1, r()), 1, 10);
      for (var j = 0; j < g.fig.length; j++) {
        q = g.fig[j];
        if (q.s === 'liv') {
          q.z += (q.tz - q.z) * Math.min(1, dt * 2.6); q.dx += (q.tdx - q.dx) * Math.min(1, dt * 2.6);
          if (q.skott && N.t >= q.skott) { q.skott = 0; q.tl = N.t; if (!q.klick) { var wx = g.x + g.dir * (q.dx + 5.4) * (g.form === 'fyrkant' ? q.vf : 1); N.fx.push({ t: 'blixt', x: wx, z: q.z, h: 6.4, r: 0.8, t0: N.t, d: 0.07 }); if (r() < 0.7) rok(wx + g.dir * 2, q.z, 6.2, 1.1 + r() * 0.8, 0.34, g.dir * (5 + r() * 9)); } }
        } else if (q.s === 'faller' && N.t - q.ts > 0.5) {
          q.s = 'nere'; if (N.lik.length > 110) N.lik.shift();
          if (r() < 0.42) N.lik.push({ x: g.x + figX(g, q), z: q.z, f: g.f, vand: r() < 0.5 ? 1 : -1, hast: g.kl === 'cav' && r() < 0.4, hh: q.hh });
          else if (!N.lugn) N.fx.push({ t: 'sarad', x: g.x + figX(g, q), z: q.z, f: g.f, dir: -g.dir, t0: N.t, d: 2.6, ph: r() * 6, hh: q.hh });
          if (g.kl === 'cav' && r() < 0.6 && !N.lugn) N.fx.push({ t: 'los', x: g.x + figX(g, q), z: q.z, f: g.f, dir: g.dir, t0: N.t, d: 2.2, ph: r() * 6 });
        }
      }
      for (j = 0; j < g.pjaser.length; j++) {
        var pj = g.pjaser[j]; pj.rek *= Math.pow(0.12, dt * (pj.rek > 4 ? 2.2 : 0.9));
        if (pj.cykel >= 0) { pj.cykel = (N.t - pj.t0) / pj.T; if (pj.cykel >= 0.8 && !pj.skjutit) avfyra(g, pj, j); if (pj.cykel >= 1.35) { pj.cykel = -1; pj.laddad = true; } }
      }
    }
    for (i = N.rok.length - 1; i >= 0; i--) { var s = N.rok[i], al = (N.t - s.t0) / s.liv; if (al >= 1) { N.rok.splice(i, 1); continue; } s.x += (s.vx + N.vind) * dt; s.vx *= Math.pow(0.25, dt); s.h += dt * (0.9 + s.m * 1.3); s.r += dt * (0.8 + s.m * 0.9); }
    for (i = N.fx.length - 1; i >= 0; i--) {
      var e = N.fx[i], kk = (N.t - e.t0) / e.d; if (kk < 1) continue;
      N.fx.splice(i, 1);
      if (e.t === 'kula') { damm(e.x1, e.z1, 5, 14); if (e.granat) { N.fx.push({ t: 'blixt', x: e.x1, z: e.z1, h: 12, r: 2.2, t0: N.t, d: 0.12 }); for (var n2 = 0; n2 < 5; n2++) rok(e.x1 + (r() - 0.5) * 8, e.z1, 9 + r() * 6, 2.2, 0.4, (r() - 0.5) * 6); N.ljud('kreve'); } else { for (var st = 1; st <= 3; st++) N.fx.push({ t: 'stank', x: e.x1 + e.dir * st * 16, z: e.z1 + (r() - 0.5) * 6, t0: N.t + st * 0.09, d: 0.5 }); N.ljud('nedslag'); } }
      else if (e.t === 'raket') { N.fx.push({ t: 'blixt', x: e.x1, z: e.z1, h: 5, r: 2.4, t0: N.t, d: 0.14 }); for (var n3 = 0; n3 < 7; n3++) rok(e.x1 + (r() - 0.5) * 10, e.z1, 3 + r() * 8, 2.2, 0.42, (r() - 0.5) * 8); damm(e.x1, e.z1, 6, 16); N.ljud('kreve'); }
    }
    for (i = N.text.length - 1; i >= 0; i--) if (N.t - N.text[i].t0 > N.text[i].d) N.text.splice(i, 1);
    if (N.auto) kameraSteg(dt);
  };
  function kameraSteg(dt) {
    var m = kameraMal(); if (!m) return;
    var k = N.lugn ? 1 : Math.min(1, dt * 1.9);
    N.kam.u += (m.u - N.kam.u) * k; N.kam.v += (m.v - N.kam.v) * k; N.kam.b += (m.b - N.kam.b) * k; N.kam.yc += (m.yc - N.kam.yc) * k;
  }
  N.kameraNu = function () { var m = kameraMal(); if (m) N.kam = m; };
  function figX(g, q) { return g.dir * q.dx + (g.spr ? q.fx * g.spr : 0) + q.jx * 0.5; }

  // ── Bilden ──
  var rit = [];
  N.rita = function () {
    var W = N.W, H = N.H, i, j, g, q, fh = figH(), sx = N.skak > 0.02 && !N.lugn ? (r() - 0.5) * N.skak * 5 : 0;
    c.setTransform(N.dpr, 0, 0, N.dpr, 0, 0); c.clearRect(0, 0, W, H);
    c.save(); c.translate(sx, sx * 0.6);
    ritaMark();
    rit.length = 0;
    for (i = 0; i < N.saker.length; i++) rit.push(N.saker[i]);
    for (i = 0; i < N.lik.length; i++) { N.lik[i].typ = 'lik'; rit.push(N.lik[i]); }
    for (i = 0; i < N.lista.length; i++) {
      g = N.lista[i]; if (g.borta) continue;
      for (j = 0; j < g.fig.length; j++) { q = g.fig[j]; if (q.s === 'nere') continue; q.typ = 'fig'; rit.push(q); }
      for (j = 0; j < g.pjaser.length; j++) { g.pjaser[j].typ = 'pjas'; g.pjaser[j].g = g; rit.push(g.pjaser[j]); }
    }
    if (verk && N.syn) for (var vz = Math.floor(N.syn.z0 / 15) * 15; vz < N.syn.z1; vz += 15) rit.push({ typ: 'vall', z: vz + 7.49, za: vz });      // försvararna står på x = 5 och bakom
    for (i = 0; i < N.rok.length; i++) { N.rok[i].typ = 'rok'; rit.push(N.rok[i]); }
    for (i = 0; i < N.fx.length; i++) rit.push(N.fx[i]);
    for (i = 0; i < rit.length; i++) rit[i]._d = djupAv(rit[i]);
    rit.sort(function (a, b) { return b._d - a._d; });
    for (i = 0; i < rit.length; i++) ritaEn(rit[i], fh);
    if (N.regn) regn();
    for (i = 0; i < N.text.length; i++) { var tx = N.text[i], pp = P(tx.x, tx.z), kk = (N.t - tx.t0) / tx.d, al = N.lugn ? 1 : kk < 0.12 ? kk / 0.12 : kk > 0.75 ? (1 - kk) / 0.25 : 1; c.globalAlpha = klam(al, 0, 1); c.font = (tx.stor ? 'italic ' : 'bold ') + Math.round(klam(fh * (tx.stor ? 0.5 : 0.6), 13, 30)) + 'px Georgia, serif'; c.textAlign = 'center'; c.lineWidth = 3; c.strokeStyle = 'rgba(20,14,6,0.8)'; var ty = pp[1] - tx.h / 21 * fh - (N.lugn ? 0 : kk * 14); c.strokeText(tx.s, pp[0], ty); c.fillStyle = tx.farg; c.fillText(tx.s, pp[0], ty); }
    c.globalAlpha = 1; c.restore();
  };
  function djupAv(e) {
    var pr = N.pr, x, z = e.z;
    if (e.typ === 'fig') x = e.g.x + e.g.dir * e.dx; else if (e.typ === 'pjas') x = e.g.x; else if (e.typ === 'vall') x = -5;
    else if (e.x0 != null) { var k = klam((N.t - e.t0) / e.d, 0, 1); x = lerp(e.x0, e.x1, k); z = lerp(e.z0, e.z1, k); } else x = e.x || 0;
    return x * pr.xy + z * pr.zy;
  }
  function nara(p) { return klam((p[1] - yHor() - 2) / 16, 0, 1); }      // det som står vid horisonten tonas bort
  function regn() {
    c.fillStyle = 'rgba(60,70,80,0.16)'; c.fillRect(0, 0, N.W, N.H);
    c.strokeStyle = 'rgba(220,230,240,0.34)'; c.lineWidth = 1; c.beginPath();
    for (var i = 0; i < 90; i++) { var x = (i * 97.3 + N.t * 240) % (N.W + 60) - 30, y = (i * 53.7 + N.t * 900 * (0.8 + (i % 5) * 0.08)) % (N.H + 40) - 20; c.moveTo(x, y); c.lineTo(x - 5, y + 15); }
    c.stroke();
  }
  function pose(g, q) {
    var o = g.order, p = { t: N.t, vada: g.vada }, ladd = N.t - q.tl;
    if (g.flyr) { p.ga = 4; p.lut = 0.22; p.v = 'ingen'; return p; }
    if (o === 'gersig') { p.v = q.fana ? 'fana' : 'gersig'; return p; }
    if (q.off) { p.v = 'sabel'; p.hoj = o === 'lagg' || o === 'chock' || o === 'sprang' || o === 'strid' ? 1 : 0.15; p.ga = g.gang ? (g.gang === 2 ? 4 : 2.6) : 0; if (g.gang === 2) p.lut = 0.16; return p; }
    if (q.fana) { p.v = 'fana'; p.ga = g.gang ? (g.gang === 2 ? 4 : 2.6) : 0; return p; }
    if (q.tl && ladd < 2.6 && o !== 'strid' && o !== 'sprang' && o !== 'chock') { p.v = 'ladda'; p.lf = ladd / 2.6; return p; }
    if (o === 'marsch') { p.ga = 2.6; p.v = 'axel'; }
    else if (o === 'sprang') { p.ga = 4; p.lut = 0.2; p.v = q.led ? 'port' : 'fall'; }
    else if (o === 'lagg') p.v = 'lagg';
    else if (o === 'strid') { p.v = 'strid'; p.ga = 1.4; }
    else if (o === 'fyrkant') p.v = q.kant ? 'fall' : 'sta';
    else if (o === 'redo') p.v = 'port';
    else p.v = 'sta';
    return p;
  }
  function ritaEn(e, fh) {
    var p, k, g, al;
    if (e.typ === 'fig') {
      g = e.g; var x = g.x + figX(g, e) + (g.order === 'strid' ? Math.sin(N.t * 5 + e.ph) * 1.6 : 0), z = e.z + (g.spr ? e.fz * g.spr : 0); p = P(x, z); var h = fh * p[2] * e.hh, dir = g.dir * (g.flyr || g.om ? -1 : 1) * (g.form === 'fyrkant' ? e.vf : 1);
      if (p[0] < -70 || p[0] > N.W + 70 || p[1] < -10 || p[1] - h * 1.6 > N.H) return;
      c.globalAlpha = g.a;
      if (e.s === 'faller') { var fk = klam((N.t - e.ts) / 0.5, 0, 1); c.save(); c.translate(p[0], p[1]); c.rotate(-dir * fk * 1.45); c.translate(-p[0], -p[1]); if (g.kl === 'cav') ryttare(c, p[0], p[1], h, dir, g.f, { g: 0, v: 'ingen', t: N.t }, 0); else man(c, p[0], p[1], h, dir, g.f, { v: 'ingen', t: N.t }, 0); c.restore(); c.globalAlpha = 1; return; }
      c.fillStyle = 'rgba(30,28,16,0.2)'; c.beginPath(); c.ellipse(p[0], p[1], h * (g.kl === 'cav' ? 0.6 : 0.2), h * 0.05, 0, 0, 7); c.fill();      // skuggan
      if (g.hopp && g.kl === 'cav') p[1] -= Math.sin(Math.PI * klam((x + 23) / 17, 0, 1)) * h * 0.5;      // språnget över graven
      var bakom = g.skans && g.kl !== 'art' && !g.flyr;
      if (bakom) { c.save(); c.beginPath(); c.rect(p[0] - h * 2, p[1] - h * 3, h * 4, h * 3 - h * 0.3); c.clip(); }
      if (g.kl === 'cav') {
        var o = g.order, rp = { t: N.t, g: g.gang, v: g.flyr || o === 'gersig' ? 'ingen' : o === 'chock' ? (e.led ? 'sabel' : 'falld') : o === 'strid' ? 'sabel' : e.off ? 'sabel' : e.led && g.nat !== 'py' ? 'ingen' : 'upp' };
        if (o === 'strid') rp.g = 1;
        ryttare(c, p[0], p[1], h, dir, g.f, rp, g.fas + e.ph * (g.gang === 2 ? 0.25 : 0.12));
      } else if (g.kl === 'art') {
        var pj = g.pjaser[e.pjas], cy = pj ? pj.cykel : -1, ap = { t: N.t, v: 'ingen' };
        if (g.flyr) ap = { t: N.t, ga: 4, lut: 0.2, v: 'ingen' };
        else if (g.order === 'gersig') ap.v = 'gersig';
        else if (e.roll === 0) { ap.v = 'stav'; ap.sx = cy >= 0 && cy < 0.42 ? Math.sin(cy / 0.42 * Math.PI * 2) * 3 - 3 : 0; }      // viskare och ansättare
        else if (e.roll === 2) { if (g.tand === 'lunta' && !g.raket) { ap.v = 'stav'; ap.glod = true; ap.sx = cy >= 0.7 && cy < 0.9 ? 2.2 : -1.5; } else { ap.v = 'snore'; ap.ryck = cy >= 0.78 && cy < 0.95 ? 1 : 0; } }
        else if (e.roll === 4) ap.v = cy >= 0.55 && cy < 0.8 ? 'upp' : 'ingen';
        man(c, p[0], p[1], h, g.flyr ? dir : (e.roll === 0 || e.roll === 3 ? -dir : dir), g.f, ap, g.flyr ? g.fas + e.ph : e.ph);
        if (!g.flyr && e.roll === 2 && g.tand !== 'lunta' && !g.raket && pj && h > 13) { var b0 = P(g.x - g.dir * (1.5 + pj.rek * MAN / 21), pj.z); c.strokeStyle = 'rgba(40,30,20,0.8)'; c.lineWidth = 0.8; c.beginPath(); c.moveTo(p[0] + dir * h * 0.16, p[1] - h * 0.6); c.lineTo(b0[0], b0[1] - fh * b0[2] * 0.52); c.stroke(); }
      } else man(c, p[0], p[1], h, dir, g.f, pose(g, e), g.fas + (g.order === 'marsch' ? (e.led ? 0.3 : 0) : e.ph));
      if (bakom) c.restore();
      if (e.fana && h > 11 && !g.flyr) E.flagga(c, g.nat, dir > 0 ? p[0] + h * 0.105 : p[0] - h * 0.105 - h * 0.62, p[1] - h * 1.69, h * 0.62, h * 0.42, N.lugn ? null : N.t);
      if (g.vada && g.kl !== 'art' && e.s === 'liv') { c.strokeStyle = 'rgba(235,245,240,0.4)'; c.lineWidth = 1; c.beginPath(); c.ellipse(p[0], p[1] - h * 0.17, h * 0.22, h * 0.05, 0, 0, 7); c.stroke(); }
      c.globalAlpha = 1;
    } else if (e.typ === 'pjas') {
      g = e.g; p = P(g.x, e.z); c.globalAlpha = g.a; c.fillStyle = 'rgba(30,28,16,0.2)'; c.beginPath(); c.ellipse(p[0], p[1], fh * p[2] * 0.6, fh * p[2] * 0.06, 0, 0, 7); c.fill();
      if (g.raket) raketstall(c, p[0], p[1], fh * p[2], g.dir, e.laddad); else pjas(c, p[0], p[1], fh * p[2], g.dir, g.jarn ? 'jarn' : 'brons', e.rek, g.tung); c.globalAlpha = 1;
    } else if (e.typ === 'lik') { p = P(e.x, e.z); if (p[0] < -40 || p[0] > N.W + 40 || !nara(p)) return; c.globalAlpha = nara(p); liggande(c, p[0], p[1], fh * p[2] * e.hh, e.f, e.vand, e.hast); c.globalAlpha = 1; }
    else if (e.typ === 'rok') {
      p = P(e.x, e.z); k = (N.t - e.t0) / e.liv; al = e.a * (k < 0.05 ? k / 0.05 : Math.pow(1 - k, 1.2)); var rr = e.r * px() * 1.5;
      if (p[0] < -rr * 2 || p[0] > N.W + rr * 2) return;
      c.globalAlpha = klam(al, 0, 1); c.drawImage(moln, p[0] - rr * 1.3, p[1] - e.h * px() - rr, rr * 2.6, rr * 2); c.globalAlpha = 1;
    } else if (e.typ === 'palm' || e.typ === 'trad' || e.typ === 'talt' || e.typ === 'hus') {
      p = P(e.x, e.z); if (p[0] < -90 || p[0] > N.W + 90 || p[1] > N.H + fh * 5 || !nara(p)) return; c.globalAlpha = nara(p);
      if (e.typ === 'palm') palm(c, p[0], p[1], fh * p[2], e.v); else if (e.typ === 'trad') trad(c, p[0], p[1], fh * p[2] * 1.15, e.v); else if (e.typ === 'talt') talt(c, p[0], p[1], fh * p[2] * 1.2); else hus(c, p[0], p[1], fh * p[2] * 1.5, e.v);
      c.globalAlpha = 1;
    }
    else if (e.typ === 'tuva') { p = P(e.x, e.z); if (p[0] < -10 || p[0] > N.W + 10 || p[1] < yHor() + 4) return; var th = fh * 0.2; c.strokeStyle = e.v > 0.5 ? 'rgba(84,104,52,0.5)' : 'rgba(196,186,120,0.45)'; c.lineWidth = 1; c.beginPath(); c.moveTo(p[0] - th * 0.5, p[1]); c.lineTo(p[0] - th * 0.8, p[1] - th); c.moveTo(p[0], p[1]); c.lineTo(p[0], p[1] - th * 1.3); c.moveTo(p[0] + th * 0.5, p[1]); c.lineTo(p[0] + th * 0.9, p[1] - th); c.stroke(); }
    else if (e.typ === 'vass') { p = P(e.x, e.z); if (p[0] < -10 || p[0] > N.W + 10 || p[1] < yHor() + 4) return; var vh = fh * (0.45 + e.v * 0.45); c.strokeStyle = 'rgba(86,112,62,0.75)'; c.lineWidth = 1.1; c.beginPath(); for (k = -1; k <= 1; k++) { c.moveTo(p[0] + k * 2.5, p[1]); c.lineTo(p[0] + k * 4 + Math.sin(N.t * 1.3 + e.v * 9) * 1.5, p[1] - vh); } c.stroke(); }
    else if (e.typ === 'vall') {      // jordvallen, ritad i bitar så att försvararna står bakom den
      var za = e.za, zb = za + 15.3, a0 = P(-9.5, zb), a1 = P(-9.5, za), b0v = P(-2.6, za), b1 = P(-2.6, zb), hh = fh * 0.52, jamn = Math.round(za / 15) & 1;
      if (Math.max(a0[1], a1[1]) < yHor() + 2 || Math.min(b0v[1], b1[1]) - hh > N.H) return;
      c.fillStyle = jamn ? '#8c7149' : '#957a50'; c.beginPath(); c.moveTo(a0[0], a0[1]); c.lineTo(a1[0], a1[1]); c.lineTo(b0v[0], b0v[1] - hh); c.lineTo(b1[0], b1[1] - hh); c.closePath(); c.fill();      // slänten mot anfallaren
      var t0 = P(0.6, za), t1 = P(0.6, zb); c.fillStyle = jamn ? '#a88d5e' : '#b09564'; c.beginPath(); c.moveTo(b1[0], b1[1] - hh); c.lineTo(b0v[0], b0v[1] - hh); c.lineTo(t0[0], t0[1] - hh); c.lineTo(t1[0], t1[1] - hh); c.closePath(); c.fill();      // krönet
      c.strokeStyle = 'rgba(60,44,24,0.45)'; c.lineWidth = 1; c.beginPath(); c.moveTo(b0v[0], b0v[1] - hh); c.lineTo(b1[0], b1[1] - hh); c.stroke();
      if (jamn) { var k0 = P(-6, za + 4); c.strokeStyle = 'rgba(70,52,30,0.35)'; c.beginPath(); c.moveTo(k0[0], k0[1] - hh * 0.2); c.lineTo(k0[0] + hh * 0.2, k0[1] - hh * 0.62); c.stroke(); }
      var s0 = P(-19, (za + zb) / 2), sl = fh * 0.3; c.strokeStyle = '#4e3d26'; c.lineWidth = 1.3; c.beginPath(); c.moveTo(s0[0] - sl, s0[1]); c.lineTo(s0[0] + sl * 0.6, s0[1] - sl); c.moveTo(s0[0] + sl, s0[1]); c.lineTo(s0[0] - sl * 0.6, s0[1] - sl); c.stroke();      // förhuggning
    } else if (e.t === 'blixt') { p = P(e.x, e.z); k = (N.t - e.t0) / e.d; if (k < 0) return; var br = e.r * px() * (0.6 + k), yy = p[1] - e.h * px(); c.fillStyle = 'rgba(255,236,150,' + (1 - k).toFixed(2) + ')'; c.beginPath(); c.arc(p[0], yy, br, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,' + (1 - k).toFixed(2) + ')'; c.beginPath(); c.arc(p[0], yy, br * 0.45, 0, 7); c.fill(); }
    else if (e.t === 'kula') { k = klam((N.t - e.t0) / e.d, 0, 1); p = P(lerp(e.x0, e.x1, k), lerp(e.z0, e.z1, k)); var kh = (lerp(e.h0, 1, k) + Math.sin(k * Math.PI) * (e.granat ? 26 : 7)) * px(); c.fillStyle = '#1c1a18'; c.beginPath(); c.arc(p[0], p[1] - kh, Math.max(1.3, fh * 0.05), 0, 7); c.fill(); }
    else if (e.t === 'raket') {
      k = klam((N.t - e.t0) / e.d, 0, 1); c.strokeStyle = 'rgba(240,238,228,0.75)'; c.lineWidth = Math.max(1.2, fh * 0.06); c.beginPath();
      for (var s = 0; s <= 14; s++) { var kk = k * s / 14, q2 = P(lerp(e.x0, e.x1, kk), lerp(e.z0, e.z1, kk)), rh = (lerp(e.h0, 2, kk) + Math.sin(kk * Math.PI) * 34 + Math.sin(kk * e.vr + e.sn) * 5 * kk) * px(); if (s) c.lineTo(q2[0], q2[1] - rh); else c.moveTo(q2[0], q2[1] - rh); if (s === 14) { c.stroke(); c.fillStyle = '#ffd27a'; c.beginPath(); c.arc(q2[0], q2[1] - rh, Math.max(1.6, fh * 0.07), 0, 7); c.fill(); } }
    }
    else if (e.t === 'stank') { k = (N.t - e.t0) / e.d; if (k < 0) return; p = P(e.x, e.z); c.fillStyle = 'rgba(150,128,86,' + (0.6 * (1 - k)).toFixed(2) + ')'; c.beginPath(); c.ellipse(p[0], p[1] - k * fh * 0.3, fh * 0.12 * (1 + k * 2), fh * 0.16 * (1 + k), 0, 0, 7); c.fill(); }
    else if (e.t === 'damm') { k = (N.t - e.t0) / e.d; if (k < 0) return; p = P(e.x + e.vx * k, e.z); c.fillStyle = 'rgba(186,168,120,' + (0.32 * (1 - k)).toFixed(2) + ')'; c.beginPath(); c.ellipse(p[0], p[1] - k * fh * 0.25, fh * 0.2 * (1 + k * 1.6), fh * 0.12 * (1 + k), 0, 0, 7); c.fill(); }
    else if (e.t === 'sarad') { k = (N.t - e.t0) / e.d; p = P(e.x + e.dir * k * 30, e.z); c.globalAlpha = klam(1.6 * (1 - k), 0, 1); man(c, p[0], p[1], fh * p[2] * e.hh, e.dir, e.f, { ga: 1.6, lut: 0.28, v: 'ingen', t: N.t }, N.t * 4 + e.ph); c.globalAlpha = 1; }
    else if (e.t === 'los') { k = (N.t - e.t0) / e.d; p = P(e.x - e.dir * k * k * 110, e.z - k * 14); c.globalAlpha = klam(2.2 * (1 - k), 0, 1); ryttare(c, p[0], p[1], fh * p[2], -e.dir, e.f, { g: 2, tom: true, t: N.t }, N.t * 13 + e.ph); c.globalAlpha = 1; }
  }
  return N;
};
})();
