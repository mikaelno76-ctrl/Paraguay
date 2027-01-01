/* Fälttåget – verkstaden på skärmen. Man ställer ut stöd, lägger på en stång, hänger upp blöt tvätt och ser om den står.
   Fysiken: ft_tork.js. Bilden: ft_tork_rit.js. Orden: ft_tork_ord.js. Tankarna bakom: docs/TORKSTALLNINGEN.md.

   Så går ett försök till (lage):
     bygg     → spelaren ställer ut delar. Fingret flyttar bara saker som ligger på marken, och höjden på stången
     gissa    → var ger den sig först? (från andra försöket, går att hoppa över)
     hang     → tvätten hängs på medan Bloom håller i. Hela förloppet räknas i förväg (T3.film)
     spel     → Bloom släpper, vinden kommer. I ögonblicket då den ger sig stannar bilden kort, med en ring
     repris   → samma ögonblick sakta, från den sida där det syns. En orsak, en replik
     tillbaka → filmen baklänges: allt flyger upp på plats, och det svaga stället blinkar
     holl     → den står kvar
   tai = handen som tar i ställningen, storm = vinden ökar tills den går sönder. */
(function () {
'use strict';
var FT = window.FT, TK = FT.Tork, R = FT.TorkRit, O = FT.TorkOrd, TU = FT.TorkUI = {};
function $(id) { return document.getElementById(id); }
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
function klamp(v, a, b) { return v < a ? a : v > b ? b : v; }
function rund(v, s) { return Math.round(Math.round(v / s) * s * 100) / 100; }
function mstal(v) { return v >= 24 ? 'al menos 24' : komma(v); }
function komma(v) { return String(Math.round(v * 10) / 10).replace('.', ','); }
var NYCKEL = 'falttag_ritning_tork', PLNYCKEL = 'falttag_tork_platser', TEST = /[?&]test=1/.test(location.search);
var D = TK.ny(), hist = [], plats = 'strand', lage = 'bygg', vald = null, vald9 = false, sagt = null, info = '', klarCb = null, ov = null, ovMiss = 0;
var K = null, duk = null, c = null, cw = 0, ch = 0, full = 0, synH = 0, bas = 0, dpr = 1, yaw = 0.6, yawMal = 0.6, tid = 0, senast = 0, igang = false, fall = {}, tx = 1, tz = 0, vidd = 3.5, hojd = 2.65;
var film = null, ft = 0, fart = 1, frys = 0, t0 = 0, mark = null, gissning = null, blink = null, bloomPa = false, knuff = 0, knuffRes = null, hord = 0, sed = null, rast = false;
var stormAr = null, antalProv = 0, gissat = {}, settOrsak = {}, visaRad = false, forsok = {}, senasteFel = null, sammaFel = 0, replikNr = {}, tal = null, talJobb = 0, minne = null, drag = null, nyPlats = false;
var YAW = { fram: 0, snett: 0.6, sida: 1.45 };
function lugnt() { return window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches; }

// ═════════ Det som sparas ═════════
function las(n, annars) { try { return JSON.parse(localStorage.getItem(n)) || annars; } catch (e) { return annars; } }
function skriv(n, v) { try { localStorage.setItem(n, JSON.stringify(v)); } catch (e) {} }
TU.sparad = function () { return las(NYCKEL, null); };      // { D, q, tid, plagg, tal }: ritningen som lägret använder
TU.platser = function () { return las(PLNYCKEL, {}); };     // { strand: { D, tal, plagg, tid, rek }, … }
function P() { return TK.PLATS[plats]; }
function nr(p) { return TK.PLATSER.indexOf(p); }
function klarad(p) { return !!(minne[p] && minne[p].tal); }
function sparadRitning(p) { var m = minne[p]; return m && m.D && m.D.v === 3 ? TK.kopia(m.D) : null; }
function oppen(p) { var i = nr(p); return i === 0 || klarad(TK.PLATSER[i - 1]) || klarad(p); }
function allaKlara() { return TK.PLATSER.every(klarad); }
function har(v) { if (!ov && allaKlara()) return true; for (var i = 0; i <= nr(plats); i++) if (TK.PLATS[TK.PLATSER[i]].nya.indexOf(v) >= 0) return true; return false; }

TU.oppna = function (klar, opt) {
  klarCb = klar || null; ov = opt && opt.ovning ? opt.ovning : null; ovMiss = 0; minne = TU.platser(); hist = []; forsok = {}; senasteFel = null; sammaFel = 0; bloomPa = false;
  var s = TU.sparad(), i = 0; if (ov) plats = 'strand'; else { while (i < TK.PLATSER.length - 1 && klarad(TK.PLATSER[i])) i++; plats = TK.PLATSER[i]; }
  D = TK.forPlats(ov ? TK.ny() : sparadRitning(plats) || (i > 0 && sparadRitning(TK.PLATSER[i - 1])) || (s && s.D && s.D.v === 3 ? TK.kopia(s.D) : TK.ny()), P()); visaRad = false;
  FT.UI.visa('s-tork'); nyttLage('bygg'); borjaPlats(); storlek(); yaw = yawMal = YAW.snett; starta();
};
function borjaPlats() { sagt = ov ? ov.intro || null : allaKlara() ? O.FRI : O.PLATS[plats].intro; vald = null; tal = null; film = null; info = ''; passa(); tx = mitten(); tz = 0; panel(); }
function bytPlats(p) {
  if (!oppen(p) || p === plats) return; var fore = D; plats = p; hist = []; senasteFel = null; sammaFel = 0; bloomPa = false;
  D = TK.forPlats(sparadRitning(p) || sparadRitning(TK.PLATSER[nr(p) - 1]) || TK.kopia(fore), P()); visaRad = false; yawMal = YAW.snett; nyttLage('bygg'); ljud('klick'); borjaPlats(); nyPlats = true; storlek();
}
// Måtten som platsen och virket tillåter
function passa() {
  if (D.stod.length === 2) { var m = TK.maxSpann(D.sla || 'tacuara'), a = D.stod[0], b = D.stod[1]; if (a.x > b.x) { D.stod = [b, a]; a = D.stod[0]; b = D.stod[1]; } if (b.x - a.x > m) b.x = rund(a.x + m, 0.1); }
  D.h = Math.max(TK.MINHOJD, Math.min(D.h, TK.maxHojd(D)));
}
function mitten() { return D.stod.length === 2 ? (D.stod[0].x + D.stod[1].x) / 2 : 1; }

// ═════════ Ljud ═════════
function ljud(n) { if (FT.Ljud && FT.Ljud[n]) FT.Ljud[n](); }
function toner(f) { if (!FT.Ljud || !FT.Ljud.pa || TEST) return; var a = FT.Ljud.vack(); if (a) f(a, window.LJUD.ut(a)); }
function brus(a) { if (!brus.b) { var n = a.sampleRate, b = a.createBuffer(1, n, n), d = b.getChannelData(0), i; for (i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; brus.b = b; } var s = a.createBufferSource(); s.buffer = brus.b; s.loop = true; return s; }
function puff(frek, q, vol, langd, typ, till) { toner(function (a, ut) { var s = brus(a), f = a.createBiquadFilter(), g = a.createGain(), t = a.currentTime; f.type = typ || 'bandpass'; f.frequency.setValueAtTime(frek, t); if (till) f.frequency.exponentialRampToValueAtTime(till, t + langd); f.Q.value = q; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + langd); s.connect(f); f.connect(g); g.connect(ut); s.start(t, Math.random() * 0.5); s.stop(t + langd + 0.05); }); }
function pling(f0, f1, langd, vol, typ) { toner(function (a, ut) { var o = a.createOscillator(), g = a.createGain(), t = a.currentTime; o.type = typ || 'sine'; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + langd); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + langd); o.connect(g); g.connect(ut); o.start(t); o.stop(t + langd + 0.05); }); }
var L = {
  duns: function () { pling(150, 70, 0.14, 0.2); puff(500, 1, 0.1, 0.08); }, tra: function () { puff(1400, 6, 0.3, 0.05); pling(420, 300, 0.07, 0.12, 'triangle'); }, rep: function () { puff(2600, 3, 0.09, 0.16); },
  plopp: function () { puff(700, 1.2, 0.09, 0.12); pling(900, 380, 0.07, 0.03); }, knak: function () { puff(900 + Math.random() * 500, 14, 0.5, 0.09); pling(95, 82, 0.16, 0.05, 'sawtooth'); },
  brak: function () { puff(1700, 1.2, 0.6, 0.07); puff(600, 1.5, 0.5, 0.22); pling(210, 60, 0.2, 0.25, 'triangle'); }, plask: function () { puff(900, 0.8, 0.28, 0.24, 'lowpass', 260); pling(160, 70, 0.14, 0.12); },
  dropp: function () { pling(1300, 2100, 0.05, 0.04); }, sus: function () { puff(700, 0.6, 0.16, 0.5, 'bandpass', 300); }
};
var vind = null;      // vinden hörs så länge den blåser
function vindljud(v) {
  if (!v) { if (vind) { try { vind.g.gain.setTargetAtTime(0.0001, vind.a.currentTime, 0.15); vind.s.stop(vind.a.currentTime + 0.8); } catch (e) {} vind = null; } return; }
  if (!vind) toner(function (a, ut) { var s = brus(a), f = a.createBiquadFilter(), g = a.createGain(); f.type = 'bandpass'; f.Q.value = 0.7; g.gain.value = 0.0001; s.connect(f); f.connect(g); g.connect(ut); s.start(); vind = { a: a, s: s, f: f, g: g }; });
  if (vind) { var m = Math.abs(v); vind.g.gain.setTargetAtTime(Math.min(0.34, 0.012 * m), vind.a.currentTime, 0.12); vind.f.frequency.setTargetAtTime(240 + m * 46, vind.a.currentTime, 0.12); }
}

// ═════════ Kameran och bilden ═════════
function storlek() {
  var b = $('t-kartbox'); if (!b) return; duk = $('t-duk'); var fore = full; dpr = Math.min(window.devicePixelRatio || 1, 2); cw = b.clientWidth; ch = b.clientHeight; if (!cw || !ch) return;
  // duken är lika hög som hela skärmdelen, även bakom panelen: när panelen krymper glider kameran ut i stället för att hoppa
  full = $('t-kropp').clientHeight; if (Math.round(cw * dpr) !== duk.width || Math.round(full * dpr) !== duk.height) { duk.width = Math.round(cw * dpr); duk.height = Math.round(full * dpr); duk.style.width = cw + 'px'; duk.style.height = full + 'px'; c = duk.getContext('2d'); synH = ch; bas = Math.min(cw / 3.75, full * 0.62 / 2.7) * 5.2; }
  if (!synH || fore !== full) synH = ch;
}
function kameran(y) { var k = R.kamera(cw, synH, { yaw: y, tx: tx, tz: tz, cy: (cw > synH * 1.1 ? 0.58 : 0.61) - klamp((hojd - 2.65) * 0.045, 0, 0.09), skala: Math.min(cw / vidd, synH / (cw > synH * 1.1 ? hojd + 0.3 : hojd)) }); k.full = full; k.bas = bas; return k; }
function nu() { return performance.now() / 1000; }
function starta() { if (igang) return; igang = true; senast = nu(); requestAnimationFrame(ram); }
function syns() { var s = $('s-tork'); return s && s.style.display !== 'none'; }
function ram() {
  if (!syns()) { igang = false; vindljud(0); return; }
  requestAnimationFrame(ram); var t = nu(), dt = Math.min(0.05, t - senast);
  if (lage === 'bygg' && !drag && !Object.keys(fall).length && Math.abs(yaw - yawMal) < 0.004 && Math.abs(synH - ch) < 1 && t - senast < 0.045) return;      // i vila räcker drygt tjugo bilder i sekunden
  senast = t; if (!window.STYR.pausad()) steg(dt); rita();
}
function steg(dt) {
  tid += dt; synH += (ch - synH) * Math.min(1, dt * (lugnt() ? 60 : 6)); yaw += (yawMal - yaw) * Math.min(1, dt * (lugnt() ? 60 : 7));
  foljVraket(dt); for (var k in fall) { fall[k] += dt; if (fall[k] > 0.3) delete fall[k]; }
  if (lage === 'hang') { var n = antal(), u = (tid - t0) / (rast ? 0.35 : 1.15), fore = hord; hord = Math.min(n, Math.floor(u * n) + 1); if (hord > fore && hord <= n) L.plopp(); if (u >= 1.12) { ft = 0; frys = 0; nyttLage('spel'); } }
  else if (lage === 'spel' || lage === 'storm' || lage === 'tai') spela(dt);
  else if (lage === 'efter' && tid - t0 > (lugnt() ? 0.3 : 1.1) && sjalvRepris()) repris();
  else if (lage === 'repris') { ft += dt * 0.25; if (ft >= Math.min(film.slut, (mark ? mark.t : film.slut) + 0.5)) { ft = Math.min(film.slut, ft); nyttLage('visat'); panel(); } }
  else if (lage === 'tillbaka') { ft -= dt * Math.max(2, film.slut) / 0.45; if (ft <= 0) { ft = 0; film = null; blink = mark ? { x: mark.x, y: mark.y, z: mark.z, t: tid } : null; mark = null; nyttLage('bygg'); L.tra(); panel(); } }
  if (blink && tid - blink.t > 1.5) blink = null;
}
// När ställningen faller följer kameran med stången, så att vraket hamnar mitt i bilden
function foljVraket(dt) {
  var mx = mitten(), mz = 0, f = film && lage !== 'bygg' && lage !== 'hang' && lage !== 'gissa' && lage !== 'tai' && film.ras && lage !== 'tillbaka' && lage !== 'repris' && ft > film.ras.t - 0.3;
  if (f) { var l = bilden().st.filter(function (s) { return s.namn === 'sla'; }), x = 0, z = 0; l.forEach(function (s) { x += (s.a[0] + s.b[0]) / 2; z += (s.a[2] + s.b[2]) / 2; }); if (l.length) { mx = klamp(x / l.length, mx - 1.6, mx + 1.6); mz = klamp(z / l.length * 0.85, -1.2, 1.5); } }
  vidd += (Math.max(3.3, (D.stod.length === 2 ? TK.spann(D) : 1.6) + (lage === 'bygg' && D.stag ? 2.2 + Math.max(0, D.stagUt - 1.3) : 1.3)) - vidd) * Math.min(1, dt * (drag ? 0 : 4)); hojd += ((lage === 'bygg' && D.stag ? 3.9 + Math.max(0, D.stagUt - 1.3) : 2.65) + (D.stod.some(function (s) { return s.t !== 'klyka'; }) ? Math.max(0, D.bredd - 0.7) * 0.75 : 0) - hojd) * Math.min(1, dt * (drag ? 0 : 4));      // pinnarna ska synas medan man bygger
  if (!drag || drag.typ !== 'hub') tx += (mx - tx) * Math.min(1, dt * 5); tz += (mz - tz) * Math.min(1, dt * 5);
}
function spela(dt) {
  if (frys > 0) { frys -= dt; return; }
  var fore = ft; ft += dt * fart; var b = bilden(); vindljud(lage === 'tai' ? 0 : b.vind);
  film.handelser.forEach(function (e) { if (e.t <= fore || e.t > ft) return; if (e.typ === 'lera') L.plask(); else if (e.typ === 'knack') { L.brak(); } else if (e.typ === 'knut' || e.typ === 'ur_klykan' || e.typ === 'rep') L.brak(); else if (e.typ === 'valte') L.knak(); else if (e.typ === 'pinne' || e.typ === 'pal' || e.typ === 'fot') L.duns(); });
  if (Math.abs(b.vind) > 5 && Math.random() < dt * 2.2) L.knak();
  if (mark && fore < mark.t && ft >= mark.t && lage !== 'tai') { ft = mark.t; frys = 0.35; vindljud(0.01); }
  if (ft >= film.slut) { ft = film.slut; vindljud(0); if (lage === 'tai') taiKlar(); else if (lage === 'storm') stormKlar(); else klart(); }
}
// Ögonblicket ft ur filmen, mellan två sparade bilder
function bilden() {
  var l = film.bilder, i = klamp(Math.floor(ft * TK.BILDER), 0, l.length - 1), a = l[i], b = l[Math.min(l.length - 1, i + 1)], u = klamp(ft * TK.BILDER - i, 0, 1); if (a === b || a.st.length !== b.st.length) return a;
  function m(p, q) { return [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u, p[2] + (q[2] - p[2]) * u]; }
  return { t: ft, vind: a.vind + (b.vind - a.vind) * u, st: a.st.map(function (s, k) { var t = b.st[k]; return { a: m(s.a, t.a), b: m(s.b, t.b), boj: m(s.boj, t.boj), ub: s.ub, mat: s.mat, namn: s.namn, bit: s.bit, brusten: s.brusten }; }),
    rep: a.rep.map(function (r, k) { return { p: r.p.map(function (p, j) { return m(p, b.rep[k].p[j]); }), hel: r.hel, slak: r.slak, namn: r.namn }; }), pl: a.pl.map(function (p, k) { var q = b.pl[k]; return { a: m(p.a, q.a), k: m(p.k, q.k), lx: p.lx, lz: p.lz, l: p.l, sten: p.sten, nere: p.nere }; }), fog: a.fog.map(function (f, k) { return { p: m(f.p, b.fog[k].p), typ: f.typ, hel: f.hel, namn: f.namn }; }) };
}
function forstora(B, k) {      // handens rörelser är små: de visas större än de är
  var A = film.bilder[0]; function f(p, q) { return [q[0] + (p[0] - q[0]) * k, q[1] + (p[1] - q[1]) * k, q[2] + (p[2] - q[2]) * k]; } if (A.st.length !== B.st.length) return B;
  B.st.forEach(function (s, i) { s.a = f(s.a, A.st[i].a); s.b = f(s.b, A.st[i].b); }); B.pl.forEach(function (p, i) { p.a = f(p.a, A.pl[i].a); p.k = f(p.k, A.pl[i].k); }); B.fog.forEach(function (g, i) { g.p = f(g.p, A.fog[i].p); }); B.rep.forEach(function (r, i) { r.p = r.p.map(function (p, j) { return f(p, A.rep[i].p[j]); }); }); return B;
}
// Ritningen stilla, när ingen film går. Räknas om först när något har ändrats.
function stilla() {
  var n = JSON.stringify(D) + plats; if (sed && sed.n === n) return sed.B;
  var d = TK.kopia(D), B; if (!d.stod.length) return (sed = { n: n, B: { st: [], rep: [], pl: [], fog: [] } }).B;
  B = TK.bild(TK.bygg(TK.avRitning(d, P()), P())); B.rep.forEach(function (r) { r.slak = false; }); sed = { n: n, B: B }; return B;
}
function antal() { return TK.antalPlagg(D, P()); }
function sorter() { return P().tvatt.typ === 'poncho' ? R.VILKA.poncho : plats === 'strand' ? R.VILKA.strand : R.VILKA.uniform; }
function tappa(i) { var t = fall[i]; return t == null ? 0 : t < 0.2 ? 0.55 * (1 - t / 0.2) * (1 - t / 0.2) + 0.02 : 0.05 * Math.sin((t - 0.2) / 0.1 * Math.PI); }

function rita() {
  if (!c || !cw) return; var B, v = 0, o = { plats: plats, tid: tid, sorter: sorter(), grop: TK.forPlats(D, P()).grop, platta: D.platta, vag: 0.012, tappa: tappa };
  K = kameran(yaw); c.setTransform(dpr, 0, 0, dpr, 0, 0);
  if (film && lage !== 'hang' && lage !== 'gissa' && lage !== 'bygg') { B = bilden(); v = B.vind; if (lage === 'tai' && !film.ras) B = forstora(B, 4); o.vag = 0.012 + Math.min(0.06, Math.abs(v) * 0.006); if (lage === 'visat' || lage === 'efter' || lage === 'repris') o.vag = 0.01; if (film.bloom) o.bloom = { x: mitten(), h: D.h, slapp: 0 }; else if (lage === 'spel' && ft < 1.2) o.bloom = { x: mitten(), h: D.h, slapp: Math.min(1, ft / 0.35) }; if (lage === 'tai') o.spok = true; }
  else { B = stilla(); o.spok = lage === 'bygg' || lage === 'gissa'; if (lage === 'hang') { o.visa = Math.min(antal(), (tid - t0) / (rast ? 0.35 : 1.15) * antal()); o.bloom = { x: mitten(), h: D.h, slapp: 0 }; } o.vald = lage === 'bygg' ? vald : null; }
  if (lage === 'holl') { v = 1.2 + Math.sin(tid * 0.9) * 0.8; o.vag = 0.02; }
  R.miljo(c, K, plats, tid, v || 0.9);
  if (film && film.slutet && lage === 'holl') [[-6.6, -10], [-2.1, -8.2], [-5.8, -3.9]].forEach(function (q, i) { var k2 = {}, n; for (n in K) k2[n] = K[n]; k2.tx -= q[0]; k2.tz -= q[1]; R.rita(c, k2, stilla(), { plats: plats, tid: tid + i, sorter: R.VILKA.uniform, grop: o.grop, platta: D.platta, vag: 0.02, dropp: false }); });      // de andra kompanierna har byggt likadana
  korg(); R.rita(c, K, B, o);
  if (v && lage !== 'holl') R.vindstrak(c, K, v, tid);
  if (lage === 'bygg') handtag(); overlag(B, v); sidobild(B, o);
}
function text(s, x, y, f, farg, just) { c.font = f; c.textAlign = just || 'left'; c.lineJoin = 'round'; c.strokeStyle = 'rgba(20,12,4,0.85)'; c.lineWidth = 3.5; c.strokeText(s, x, y); c.fillStyle = farg || '#fff2cf'; c.fillText(s, x, y); }
// Tvättkorgen: det som inte får plats ligger kvar i den
function korg() {
  var n = P().tvatt.antal, kvar = lage === 'bygg' || lage === 'gissa' ? n : lage === 'hang' ? n - Math.min(antal(), hord) : n - antal(), x = D.stod.length ? Math.min.apply(null, D.stod.map(function (s) { return s.x; })) - 0.3 : 0.2, p = R.p(K, x, 0, -1.5), s = p[3], F, i; if (film && film.bloom == null && lage === 'tai') kvar = n;
  c.fillStyle = 'rgba(20,14,6,0.25)'; c.beginPath(); c.ellipse(p[0] + s * 0.05, p[1], s * 0.27, s * 0.09, 0, 0, 7); c.fill();
  for (i = 0; i < Math.min(5, kvar); i++) { F = R.FORM[sorter()[i % sorter().length]]; c.fillStyle = F.f; c.beginPath(); c.ellipse(p[0] + (i - 2) * s * 0.07, p[1] - s * (0.23 + (i % 2) * 0.05), s * 0.1, s * 0.07, (i - 2) * 0.3, 0, 7); c.fill(); }
  c.fillStyle = '#9b7440'; c.beginPath(); c.moveTo(p[0] - s * 0.25, p[1] - s * 0.22); c.lineTo(p[0] + s * 0.25, p[1] - s * 0.22); c.lineTo(p[0] + s * 0.19, p[1]); c.lineTo(p[0] - s * 0.19, p[1]); c.fill(); c.strokeStyle = 'rgba(60,38,14,0.6)'; c.lineWidth = 1.2; c.beginPath(); for (i = 1; i < 4; i++) { c.moveTo(p[0] - s * (0.25 - i * 0.015), p[1] - s * 0.22 + i * s * 0.055); c.lineTo(p[0] + s * (0.25 - i * 0.015), p[1] - s * 0.22 + i * s * 0.055); } for (i = -3; i <= 3; i++) { c.moveTo(p[0] + i * s * 0.07, p[1] - s * 0.22); c.lineTo(p[0] + i * s * 0.054, p[1]); } c.stroke();
}
// ── Handtagen: ringar på marken, och pilen på stången ──
function grepp() {
  var l = [], E = TK.forPlats(D, P()), b = D.bredd / 2; if (lage !== 'bygg') return l;
  D.stod.forEach(function (s, i) {
    l.push({ typ: 'hub', i: i, p: [s.x, 0, 0] });
    if (s.t === 'bock') [1, -1].forEach(function (k) { l.push({ typ: 'fot', i: i, p: [s.x, 0, k * b], t: 'bock' }); });
    if (s.t === 'trefot') { var v0 = i === 0 ? 180 : 0; [0, 120, 240].forEach(function (g) { var v = (v0 + g) * Math.PI / 180, r = D.bredd * 0.625; l.push({ typ: 'fot', i: i, p: [s.x + Math.cos(v) * r, 0, Math.sin(v) * r], t: 'trefot' }); }); }
    [1, -1].forEach(function (k) { if (D.stag & (k > 0 ? 1 : 2)) l.push({ typ: 'pinne', i: i, k: k, p: [s.x + (i ? 1 : -1) * D.stagSid, 0, k * D.stagUt] }); });
  });
  if (TK.klar(D)) l.push({ typ: 'hojd', p: [mitten() + (D.mitt ? 0.3 : 0), D.h, 0] }); void E; return l;
}
function handtag() {
  var bl = 0.65 + 0.35 * Math.sin(tid * 3.4);
  grepp().forEach(function (g) {
    var q = R.p(K, g.p[0], g.p[1], g.p[2]), s = q[3], r, tagen = drag && drag.typ === g.typ && drag.i === g.i; g.q = q;
    if (g.typ === 'hojd') { c.save(); c.translate(q[0], q[1]); c.fillStyle = tagen ? '#ffe27a' : 'rgba(255,226,122,' + (0.55 + 0.3 * bl) + ')'; c.strokeStyle = 'rgba(40,24,6,0.8)'; c.lineWidth = 1.4; [-1, 1].forEach(function (k) { c.beginPath(); c.moveTo(-7, k * 11); c.lineTo(7, k * 11); c.lineTo(0, k * 21); c.closePath(); c.fill(); c.stroke(); }); c.restore(); return; }
    r = (g.typ === 'hub' ? 0.17 : 0.11) * s; c.lineWidth = tagen ? 4 : 2.4; c.strokeStyle = tagen || (g.typ === 'hub' && vald === g.i) ? '#ffe27a' : g.typ === 'hub' ? 'rgba(255,240,200,' + (0.45 + 0.25 * bl) + ')' : 'rgba(150,220,255,' + (0.6 + 0.35 * bl) + ')'; c.beginPath(); c.ellipse(q[0], q[1], r, r * 0.45, 0, 0, 7); c.stroke();
    if (g.typ === 'hub' && vald === g.i) { c.fillStyle = '#ffe27a'; [-1, 1].forEach(function (k) { var a = R.p(K, g.p[0] + k * 0.27, 0, 0), b = R.p(K, g.p[0] + k * 0.37, 0, 0), v = Math.atan2(b[1] - a[1], b[0] - a[0]); c.save(); c.translate(a[0], a[1]); c.rotate(v); c.beginPath(); c.moveTo(0, -5); c.lineTo(9, 0); c.lineTo(0, 5); c.fill(); c.restore(); }); }
  });
  if (!drag || !drag.matt) return; var m = drag.matt(), a = R.p(K, m.a[0], m.a[1], m.a[2]), b = R.p(K, m.b[0], m.b[1], m.b[2]); c.setLineDash([5, 4]); c.strokeStyle = '#ffe27a'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); c.setLineDash([]); text(komma(m.v) + ' m', (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 8, 'bold 15px Arial', '#ffe27a', 'center');
}
function ring(p, farg, u) { var q = R.p(K, p.x, Math.max(0, p.y), p.z), r = 15 + 6 * u; c.strokeStyle = 'rgba(20,10,4,0.7)'; c.lineWidth = 6; c.beginPath(); c.arc(q[0], q[1], r, 0, 7); c.stroke(); c.strokeStyle = farg; c.lineWidth = 3.4; c.beginPath(); c.arc(q[0], q[1], r, 0, 7); c.stroke(); return q; }
// Stället som gav sig, där det är just nu i filmen. Ibland är det flera: alla fötter på en linje, eller båda hörnen.
function markNu(B) {
  if (!mark) return []; var k = kod(mark), l, r;
  function st(n) { return B.st.filter(function (s) { return s.namn === n && !s.bit; })[0]; } function pu(p) { return { x: p[0], y: p[1], z: p[2] }; }
  if (k === 'ledad') { l = B.fog.filter(function (f) { return f.namn === 'fog0' || f.namn === 'fog1'; }); if (l.length) return l.map(function (f) { return pu(f.p); }); }
  if (k === 'plan' && !mark.del) { l = B.st.filter(function (s) { return /^k[01]$/.test(s.namn) && !s.bit; }); if (l.length) return l.map(function (s) { return pu(s.a); }); }
  if (k === 'ensidigt') { l = B.rep.filter(function (q) { return q.namn.indexOf('stag') === 0 && q.hel; }); if (l.length) return l.map(function (q) { var a = q.p[0], b = q.p[q.p.length - 1]; return { x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, z: (a[2] + b[2]) / 2 }; }); }
  if (k === 'pinne' || k === 'pinnesten') { r = B.rep.filter(function (q) { return q.namn === mark.del; })[0]; if (r) return [pu(r.p[r.p.length - 1])]; }
  if (mark.typ === 'knack') { r = brottet(B); if (r) return [r]; }
  l = mark.del && B.fog.filter(function (s) { return s.namn === mark.del; })[0]; if (l) return [pu(l.p)];
  r = mark.del && st(mark.del); if (r && (mark.typ === 'pal' || mark.typ === 'fot' || mark.typ === 'sjonk' || mark.varfor)) return [pu(r.a)];
  return [{ x: mark.x, y: mark.y, z: mark.z }];
}
// Brottet, också innan grenen har gått av: samma andel av samma del
function brottet(B) {
  var A = film.bilder[0], bast = null, bd = 9; A.st.forEach(function (s, i) { if (s.namn !== mark.del) return; for (var n = 0; n <= 20; n++) { var u = n / 20, d = Math.hypot(s.a[0] + (s.b[0] - s.a[0]) * u - mark.x, s.a[1] + (s.b[1] - s.a[1]) * u - mark.y, s.a[2] + (s.b[2] - s.a[2]) * u - mark.z); if (d < bd) { bd = d; bast = { i: i, u: u }; } } });
  var q = bast && B.st[bast.i], u; if (!q) return null; u = q.brusten && B.st.length > A.st.length ? 1 : bast.u; return { x: q.a[0] + (q.b[0] - q.a[0]) * u + q.boj[0] * (u < 1 ? 1 : 0), y: q.a[1] + (q.b[1] - q.a[1]) * u + (u < 1 ? q.boj[1] : 0), z: q.a[2] + (q.b[2] - q.a[2]) * u + (u < 1 ? q.boj[2] : 0) };
}
function overlag(B, v) {
  var u = 0.5 + 0.5 * Math.sin(tid * 7), q, m;
  var inb = (cw - (cw < 560 ? 100 : 126)) / 2;
  if (lage === 'gissa') text('¿Aguanta? Si no: ¡señala!', inb, 30, 'bold 17px Georgia', '#ffe9b0', 'center');
  else if (kanGissa() && antalProv) text('Señala si ves dónde cede', inb, 30, 'bold 15px Georgia', '#ffe9b0', 'center');
  if (gissning && gissning.p && lage !== 'bygg') { q = ring(gissning.p, '#8fd0ff', 0); text('tu apuesta', q[0], q[1] + 32, 'bold 12px Arial', '#bfe4ff', 'center'); }
  if (mark && (frys > 0 || lage === 'repris' || lage === 'visat')) {
    markNu(B).forEach(function (m) { ring(m, '#ffd84a', u); });
    if ((lage === 'repris' || frys > 0) && mark.typ === 'valte' && (mark.hall === 'fram' || mark.hall === 'bak')) { m = B.st.filter(function (x) { return x.namn === 'sla' && !x.bit; })[0]; if (m) { m = [(m.a[0] + m.b[0]) / 2, (m.a[1] + m.b[1]) / 2, (m.a[2] + m.b[2]) / 2]; pil(R.p(K, m[0], m[1], m[2]), R.p(K, m[0], m[1], m[2] + (mark.hall === 'fram' ? 0.6 : -0.6)), '#ffd84a'); } }      // åt det hållet faller den
  }
  if (blink) { u = Math.abs(Math.sin((tid - blink.t) / 1.5 * Math.PI * 2)); c.globalAlpha = u; ring(blink, '#ffd84a', u); c.globalAlpha = 1; }
  if (lage === 'repris') text('Despacio', 12, synH - 14, 'bold 15px Arial', '#ffe27a');
  if ((lage === 'spel' || lage === 'storm') && film) matare(v);
  if (lage === 'tai') { var s = B.st.filter(function (x) { return x.namn === 'sla'; })[0], a = s ? R.p(K, (s.a[0] + s.b[0]) / 2, s.a[1], (s.a[2] + s.b[2]) / 2) : [cw / 2, ch / 2], b = s ? R.p(K, (s.a[0] + s.b[0]) / 2 + (knuff ? 0.5 : 0), s.a[1], (s.a[2] + s.b[2]) / 2 + (knuff ? 0 : 0.5)) : a; if (ft > 0.25 && ft < 1.3) pil(a, b, '#ffe27a'); text(knuff ? 'Gómez empuja de costado' : 'Gómez empuja hacia adelante', inb, 30, 'bold 16px Georgia', '#ffe9b0', 'center'); }
  if (film && film.bloom && film.tar && lage === 'holl') { var d = film.djup, e = R.p(K, mitten(), D.h, 0); [-1, 1].forEach(function (k) { pil(e, R.p(K, mitten() + (d ? 0 : k * 0.6), D.h, d ? k * 0.8 : 0), '#ffb08a'); }); }
}
function pil(a, b, farg) { var v = Math.atan2(b[1] - a[1], b[0] - a[0]); c.strokeStyle = 'rgba(30,14,4,0.7)'; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); c.strokeStyle = farg; c.lineWidth = 4.5; c.stroke(); c.fillStyle = farg; c.beginPath(); c.moveTo(b[0] + Math.cos(v) * 12, b[1] + Math.sin(v) * 12); c.lineTo(b[0] + Math.cos(v + 2.3) * 11, b[1] + Math.sin(v + 2.3) * 11); c.lineTo(b[0] + Math.cos(v - 2.3) * 11, b[1] + Math.sin(v - 2.3) * 11); c.fill(); }
// Vindmätaren: bara när det blåser. I stormprovet är siffran hela poängen.
function matare(v) {
  var m = Math.abs(v), stor = lage === 'storm', x = 12, y = stor ? 38 : 26; text(Math.round(m) + ' m/s', x, y, 'bold ' + (stor ? 30 : 17) + 'px Arial', stor ? '#ffe27a' : '#fff2cf');
  if (stor) text('Esta ráfaga: ' + komma(film.storm) + ' m/s', x, y + 34, 'bold 14px Arial', '#fff2cf');
  c.fillStyle = 'rgba(20,12,4,0.5)'; c.fillRect(x, y + 8, 90, 6); c.fillStyle = m > 12 ? '#ff9a6a' : m > 7 ? '#f0d060' : '#a8e08a'; c.fillRect(x, y + 8, 90 * Math.min(1, m / 24), 6);
}
// Den lilla sidobilden: samma ställning, sedd från den andra sidan. Ett tryck vrider dit.
function sidobild(B, o) {
  var el = $('t-vrid'), s = cw < 560 ? 92 : 118, x = cw - s - 8, y = 8, h = s * 0.86, fram = Math.abs(yaw) > 1, k; if (el) { el.style.width = s + 'px'; el.style.height = h + 'px'; }
  c.save(); c.beginPath(); c.rect(x, y, s, h); c.fillStyle = 'rgba(243,234,208,0.93)'; c.fill(); c.strokeStyle = '#6b5330'; c.lineWidth = 2; c.stroke(); c.clip(); k = { B: 0, H: 0, yaw: fram ? 0 : 1.5708, pitch: 0.03, dist: 30, tx: mitten(), ty: 0, cx: x + s / 2, cy: y + h - 20, f: 30 * (fram ? s / 3.7 : s / 2.9) };
  c.strokeStyle = '#8a7a58'; c.lineWidth = 1; c.beginPath(); c.moveTo(x, k.cy); c.lineTo(x + s, k.cy); c.stroke();
  B.rep.forEach(function (r) { if (!r.hel) return; var a = R.p(k, r.p[0][0], r.p[0][1], r.p[0][2]), b = R.p(k, r.p[r.p.length - 1][0], r.p[r.p.length - 1][1], r.p[r.p.length - 1][2]); c.strokeStyle = '#a5803c'; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); });
  if (!o.spok) B.pl.forEach(function (p, i) { if (p.sten || (o.visa != null && i >= o.visa)) return; var a = R.p(k, p.a[0], p.a[1], p.a[2]), b = R.p(k, p.a[0] + (p.k[0] - p.a[0]) * 1.8, Math.max(0, p.a[1] + (p.k[1] - p.a[1]) * 1.8), p.a[2] + (p.k[2] - p.a[2]) * 1.8); c.strokeStyle = 'rgba(168,55,44,0.45)'; c.lineWidth = fram ? 7 : 3; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); });
  c.lineCap = 'round'; B.st.forEach(function (q) { var a = R.p(k, q.a[0], q.a[1], q.a[2]), b = R.p(k, q.b[0], q.b[1], q.b[2]); c.strokeStyle = '#4a3018'; c.lineWidth = 3; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); if (q.namn === 'sla' && !fram) { c.fillStyle = '#7a5a20'; c.beginPath(); c.arc(a[0], a[1], 3.4, 0, 7); c.fill(); } });
  c.fillStyle = '#4a3418'; c.font = 'bold 11.5px Arial'; c.textAlign = 'center'; c.fillText(fram ? 'De frente' : 'De costado', x + s / 2, y + h - 6);
  var vx = x + s - 14, vy = y + 14; c.fillStyle = '#6b4a1c'; c.beginPath(); c.arc(vx, vy, 10, 0, 7); c.fill(); c.strokeStyle = '#ffe9b0'; c.lineWidth = 1.8; c.beginPath(); c.arc(vx, vy, 5, 0.9, 5.9); c.stroke(); c.fillStyle = '#ffe9b0'; c.beginPath(); c.moveTo(vx + 7.5, vy - 4.5); c.lineTo(vx + 7, vy + 1.5); c.lineTo(vx + 1.6, vy - 1.4); c.fill(); c.restore();      // ett varv: bilden går att vrida
}

// ═════════ Handen på duken ═════════
function plats2(e) { var b = duk.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; }
function ned(e) {
  if (e.pointerType === 'mouse' && e.button === 2) { angra(); return; } if (e.button > 0 || !K) return;
  var m = plats2(e), R0 = window.STYR.finger() ? 34 : 22, bast = null, bd = 1e9; try { duk.setPointerCapture(e.pointerId); } catch (x) {} blink = null;
  if (lage === 'gissa') { pekaGissning(m); return; }
  if (kanGissa() && narmast(m, 34)) { pekaGissning(m); return; }
  if (lage === 'bygg') grepp().forEach(function (g) { var q = R.p(K, g.p[0], g.p[1], g.p[2]), d = Math.hypot(q[0] - m[0], q[1] - m[1]) - (g.typ === 'hub' ? 9 : 0); if (d < R0 && d < bd) { bd = d; bast = g; } });
  if (!bast && lage === 'bygg') { var s = narmast(m, 16); if (s && s.del === 'sla') bast = { typ: 'hojd' }; else if (s && s.stod >= 0 && s.stod < 2) { vald = s.stod; ljud('klick'); panel(); bast = { typ: 'hub', i: s.stod }; } }
  if (!bast) { drag = { typ: 'vrid', x: m[0], y: m[1], yaw: yawMal }; return; }
  drag = { typ: bast.typ, i: bast.i, k: bast.k, x: m[0], y: m[1], fore: JSON.stringify(D), h: D.h, flyttad: false }; if (bast.typ === 'hub') { var g0 = R.mark(K, m[0], m[1]); drag.dx = D.stod[bast.i].x - g0[0]; vald = bast.i; panel(); }
}
function flytt(e) {
  if (!drag) return; var m = plats2(e), g, s, x; if (!drag.flyttad && Math.hypot(m[0] - drag.x, m[1] - drag.y) < 5) return; drag.flyttad = true;
  if (drag.typ === 'vrid') { yawMal = klamp(drag.yaw - (m[0] - drag.x) / cw * 2.6, -0.5, 1.6); return; }
  g = R.mark(K, m[0], m[1]); s = D.stod[drag.i];
  if (drag.typ === 'hub') {
    x = rund(g[0] + drag.dx, 0.1); if (D.stod.length === 2) { var a = D.stod[1 - drag.i], max = TK.maxSpann(D.sla || 'tacuara'), d = klamp(Math.abs(x - a.x), 0.7, max); if (D.sla && Math.abs(x - a.x) > max + 0.15) info = D.sla === 'tacuara' || !har('virke') ? 'La vara no da para más.' : 'Esa rama no da para más. La tacuara es la que más alcanza.'; x = a.x + (drag.i ? d : -d); } else x = klamp(x, -0.5, 2.5); s.x = rund(x, 0.1);
    drag.matt = D.stod.length === 2 ? function () { return { a: [D.stod[0].x, 0, 0.3], b: [D.stod[1].x, 0, 0.3], v: TK.spann(D) }; } : null;
  } else if (drag.typ === 'fot') { D.bredd = rund(klamp(s.t === 'bock' ? Math.abs(g[2]) * 2 : Math.hypot(g[0] - s.x, g[2]) / 0.625, 0.4, 1.8), 0.1); drag.matt = function () { var b = s.t === 'bock' ? D.bredd / 2 : D.bredd * 0.54; return { a: [s.x, 0, -b], b: [s.x, 0, b], v: 2 * b }; }; }
  else if (drag.typ === 'pinne') { D.stagUt = rund(klamp(g[2] * drag.k, 0.4, 2.6), 0.1); D.stagSid = rund(klamp((g[0] - s.x) * (drag.i ? 1 : -1), 0, 1.4), 0.1); drag.matt = function () { return { a: [s.x, 0, 0], b: [s.x + (drag.i ? 1 : -1) * D.stagSid, 0, drag.k * D.stagUt], v: Math.hypot(D.stagUt, D.stagSid) }; }; }
  else if (drag.typ === 'hojd') { var q = R.p(K, mitten(), D.h, 0); var hv = drag.h - (m[1] - drag.y) / q[3]; D.h = rund(klamp(hv, TK.MINHOJD, TK.maxHojd(D)), 0.05); info = hv < TK.MINHOJD - 0.08 ? 'Más abajo, la tierra salpica la ropa.' : ''; drag.matt = function () { return { a: [mitten(), 0, 0], b: [mitten(), D.h, 0], v: D.h }; }; }
}
function upp() {
  if (!drag) return; var d = drag; drag = null;
  if (d.typ === 'vrid') { var l = [YAW.fram, YAW.snett, YAW.sida], b = l[0]; l.forEach(function (v) { if (Math.abs(v - yawMal) < Math.abs(b - yawMal)) b = v; }); yawMal = b; return; }
  if (d.flyttad && JSON.stringify(D) !== d.fore) { hist.push(d.fore); L.tra(); tal = null; } panel();
}
// Den del som ligger närmast fingret: { del, stod, p (världspunkten) }
function narmast(m, R0) {
  var B = lage === 'spel' ? bilden() : stilla(), bast = null, bd = R0; B.st.forEach(function (s) { for (var i = 0; i <= 10; i++) { var u = i / 10, w = [0, 1, 2].map(function (k) { return s.a[k] + (s.b[k] - s.a[k]) * u; }), q = R.p(K, w[0], w[1], w[2]), d = Math.hypot(q[0] - m[0], q[1] - m[1]); if (d < bd) { bd = d; var n = /\d/.exec(s.namn); bast = { del: s.namn, u: u, stod: n && s.namn.indexOf('strava') < 0 ? +n[0] : -1, p: { x: w[0], y: w[1], z: w[2] } }; } } });
  B.rep.forEach(function (r) { var e = r.p[r.p.length - 1], q = R.p(K, e[0], e[1], e[2]), d = Math.hypot(q[0] - m[0], q[1] - m[1]); if (d < bd) { bd = d; bast = { del: r.namn, u: 1, stod: -1, p: { x: e[0], y: e[1], z: e[2] } }; } }); return bast;
}

// ═════════ Bygga ═════════
function minns() { sagt = null; hist.push(JSON.stringify(D)); if (hist.length > 60) hist.shift(); tal = null; }
function angra() { if (lage !== 'bygg' || !hist.length) return; D = JSON.parse(hist.pop()); vald = null; ljud('klick'); panel(); }
function stallUt(t) {
  minns(); var i;
  if (D.stod.length < 2) { var mal = P().krav * TK.DELNING + 0.2, x = D.stod.length ? D.stod[0].x + Math.min(TK.maxSpann(D.sla || 'klen'), rund(Math.max(1.5, mal - (har('virke') ? 0.3 : 0)), 0.1)) : 0; D.stod.push({ t: t, x: rund(x, 0.1) }); i = D.stod.length - 1; }
  else { i = vald === 1 ? 1 : 0; if (D.stod[i].t === t) { i = 1 - i; } D.stod[i].t = t; }
  passa(); vald = i; fall[i] = 0; L.duns(); info = O.DEL[t].text; panel();
}
function laggStang() { minns(); if (D.sla) D.sla = null; else { D.sla = 'klen'; passa(); fall[9] = 0; L.tra(); } info = O.DEL.sla.text; vald = null; panel(); }
function tillbehor(v) {
  minns(); var sten = P().mark === 'sten', T = O.TILLB[v];
  if (v === 'grop') { if (!TK.gropar(P())) { hist.pop(); info = sten ? T.sten : T.lera; ljud('fel'); panel(); return; } D.grop = { 0: 0.3, 0.3: 0.4, 0.4: 0.5, 0.5: 0 }[D.grop] || 0; passa(); info = T.text; L.duns(); }
  else if (v === 'virke') { D.sla = { klen: 'stor', stor: 'tacuara', tacuara: 'klen' }[D.sla || 'tacuara']; passa(); info = T.text[D.sla]; fall[9] = 0; L.tra(); }
  else if (v === 'stagf' || v === 'stagb') { D.stag ^= v === 'stagf' ? 1 : 2; info = sten ? T.sten : T.text; L.rep(); }
  else { D[v] = D[v] ? 0 : 1; info = T.text; if (v === 'mitt') { passa(); fall[2] = 0; L.duns(); } else if (v === 'knut' || v === 'fotrep') L.rep(); else L.tra(); }
  vald = null; panel();
}
function taBort() { if (vald == null || !D.stod[vald]) return; minns(); D.stod.splice(vald, 1); vald = null; L.sus(); panel(); }

// ═════════ Provet ═════════
function nyttLage(l) { lage = l; t0 = tid; }
// Frågan ställs en gång på varje plats, men aldrig vid det allra första provet: då ska man bara få se vad som händer.
// Efter det går det att peka medan vinden blåser, så länge ingenting har gett sig.
function skaGissa() { return !bloomPa && !rast && antalProv >= 1 && !gissat[plats]; }
function kanGissa() { return !gissning && !bloomPa && film && !film.bloom && (lage === 'hang' || (lage === 'spel' && ft < (mark ? mark.t - 0.25 : film.slut - 1))); }
function prova() {
  if (!TK.klar(D) || (lage !== 'bygg' && lage !== 'holl')) return; info = ''; blink = null; gissning = null; vald = null;
  if (lage === 'bygg' && skaGissa()) { gissat[plats] = 1; nyttLage('gissa'); sagt = null; panel(); return; } hangUpp();
}
function pekaGissning(m) { var s = narmast(m, 60); if (!s) return; gissning = { del: s.del, u: s.u, stod: s.stod, p: s.p }; ljud('klick'); if (lage === 'gissa') hangUpp(); }
function hangUpp() {
  sagt = null; film = TK.film(D, P(), { bloom: bloomPa }); film.bloom = bloomPa; mark = film.res.holl ? null : film.res.orsak; ft = 0; fart = 1; hord = 0; yawMal = yawMal > 1 ? YAW.sida : YAW.snett; nyttLage('hang'); panel();
  if (TEST) { ft = film.slut; nyttLage('spel'); klart(); }
}
function kod(o) {      // orsaken som nyckel till orden
  if (o.typ === 'valte') return o.varfor; if (o.typ === 'knack') return o.del === 'sla' ? 'sla' : o.del.indexOf('strava') === 0 ? 'strava' : 'ben'; if (o.typ === 'pinne') return P().mark === 'sten' ? 'pinnesten' : 'pinne'; return o.typ;
}
function forst(o) { var k = kod(o), F = O.FORST[k], i = o.stod < 0 ? 0 : o.stod; if (!F) return O.FORST.okand; if (k === 'plan') return o.del ? F.ett[i] : o.hall === 'bak' ? F.bak : F.fram; if (k === 'smal') return o.hall === 'bak' ? F.bak : F.fram; return typeof F === 'string' ? F : F[Math.min(i, F.length - 1)]; }
function replik(n, l) { var i = replikNr[n] = replikNr[n] == null ? 0 : replikNr[n] + 1; return l[i % l.length]; }
function rattGissat(o) {
  if (!gissning || !gissning.p) return false; var g = gissning, k = kod(o), fot = g.p.y < 0.35, topp = g.p.y > D.h - 0.3;
  if (k === 'plan' || k === 'smal' || k === 'sjonk' || k === 'fot' || k === 'pal' || k === 'uppdragen') return fot && (o.stod < 0 || g.stod < 0 || g.stod === o.stod || k === 'plan'); if (k === 'sla') return g.del === 'sla' && Math.abs(g.p.x - o.x) < 0.55; if (k === 'ledad' || k === 'ur_klykan' || k === 'vred' || k === 'knut') return topp && !(g.del === 'sla' && Math.abs(g.p.x - mitten()) < 0.4);
  if (k === 'pinne' || k === 'pinnesten' || k === 'rep' || k === 'ensidigt') return g.del.indexOf('stag') === 0 || (k === 'ensidigt' && topp); return Math.hypot(g.p.x - o.x, g.p.y - o.y, g.p.z - o.z) < 0.5;
}
function sjalvRepris() { return !film.res.holl && !film.sedd && (ov || film.nyOrsak); }      // en ny orsak visas sakta av sig själv, en gammal när man ber om det
function klart() {
  var r = film.res, o = r.orsak; forsok[plats] = (forsok[plats] || 0) + 1; antalProv++; vindljud(0);
  if (!r.holl) {
    var k = kod(o), n = o.varfor === 'plan' && o.del ? 'plan1' : k; sammaFel = senasteFel === n ? sammaFel + 1 : 1; senasteFel = n; if (ov) ovMiss++; film.nyOrsak = !settOrsak[n]; settOrsak[n] = 1; if (k === 'pal' && D.grop >= 0.5) k = 'pal50';
    film.ord = forst(o); sagt = rattGissat(o) ? replik('ratt', O.RATT) : sammaFel === 2 ? replik('igen', O.IGEN) : gissning && gissning.haller && !(replikNr.trodde > 1) && sammaFel < 2 && forsok[plats] > 1 ? replik('trodde', O.TRODDE) : o.t > 4 && (replikNr.nastan || 0) < 2 ? replik('nastan', O.NASTAN) : replik(k, O.REPLIK[k] || O.REPLIK.okand); nyttLage('efter'); panel(); return;
  }
  if (bloomPa) { var utan = TK.film(D, P()).res.orsak, djup = !(utan && utan.hall === 'sida'); film.djup = djup; sagt = O.BLOOM[djup ? 'djup' : 'sida']; film.ord = O.BLOOMRAD[djup ? 'djup' : 'sida']; bloomPa = false; yawMal = YAW.snett; nyttLage('holl'); panel(); return; }
  if (r.plagg < P().krav) { sagt = O.TRANG[0]; film.ord = 'Caben: ' + r.plagg + ' de ' + P().krav; film.trang = true; nyttLage('holl'); panel(); return; }
  sagt = gissning && gissning.haller ? replik('visste', O.VISSTE) : replik('holl', O.HOLL); ljud('flagga'); senasteFel = null; sammaFel = 0; nyttLage('holl');
  if (ov || TEST) tal = klarad(plats) && ov ? null : tal; raknaTal(); panel();
}
// Hur hård vind den tål, räknat i bitar så att bilden inte stannar
function raknaTal() {
  var d = TK.kopia(D), p = TK.kopia(P()), jobb = ++talJobb, a = P().vind.by, b = 24, D3 = TK.avRitning(d, p); tal = null;
  function prov(v) { var q = TK.kopia(p); q.vind.by = v; q.vind.bris = Math.min(p.vind.bris, v); return TK.simulera(D3, q).holl; }
  function klar(v) { if (jobb !== talJobb) return; tal = Math.floor(v * 2 + 1e-9) / 2; var forr = allaKlara(); sparaPlats(d, tal); if (!forr && allaKlara() && film) { film.slutet = true; sagt = O.SLUT.rad; ljud('fanfar'); } if (lage === 'holl') panel(); }
  function ett() { if (jobb !== talJobb) return; if (b - a <= 0.5) { klar(a); return; } var m = (a + b) / 2; if (prov(m)) a = m; else b = m; if (TEST) ett(); else setTimeout(ett, 30); }
  if (prov(b)) klar(b); else if (TEST) ett(); else setTimeout(ett, 60);
}
function sparaPlats(d, v) {
  var r = film ? film.res : null, n = TK.antalPlagg(d, P()), tb = r ? r.tid : TK.byggtid(TK.avRitning(d, P()), TK.MARK[P().mark]), m = minne[plats] || {}, gammal = TU.sparad(), q = TK.kvalitet(v, n);
  if (!m.tal || v > m.tal || (v === m.tal && tb < m.tid)) { m.D = d; m.tal = v; m.plagg = n; m.tid = tb; minne[plats] = m; skriv(PLNYCKEL, minne); }
  if (m.snabb == null || tb < m.snabb) { m.snabb = tb; minne[plats] = m; skriv(PLNYCKEL, minne); }
  if (!gammal || !gammal.D || gammal.D.v !== 3 || gammal.q <= q) skriv(NYCKEL, { D: d, q: q, tid: tb, plagg: n, tal: v });
}
function repris() {
  if (!film || !mark) return; film.sedd = true; var h = mark.hall, k = kod(mark); yawMal = h === 'sida' || k === 'sla' ? YAW.fram : k === 'plan' || k === 'smal' || k === 'ensidigt' || k === 'pal' ? YAW.sida : YAW.snett; ft = Math.max(0, mark.t - 0.75); nyttLage('repris'); panel();
}
function byggVidare() {
  if (!film) { nyttLage('bygg'); panel(); return; } sagt = null; gissning = null; vindljud(0); talJobb += lage === 'holl' ? 0 : 1; yawMal = YAW.snett;
  if (lage === 'holl' && !film.ras) { film = null; mark = null; nyttLage('bygg'); } else { nyttLage('tillbaka'); L.sus(); } panel();
}
// Handen: först framåt, sedan i sidled
function taI() {
  if (!TK.klar(D) || lage !== 'bygg') return; var p = TK.kopia(P()); p.vind = { bris: 0, by: 0, bak: 0, sned: 0 }; p.slut = 2.5; sagt = null; info = ''; vald = null; blink = null; gissning = null;
  knuffRes = [TK.film(D, p, { knuff: [0, 10] }), TK.film(D, p, { knuff: [10, 0] })]; var tom = TK.film(D, p, { knuff: [0, 0] }); knuffRes.forEach(function (f) { f.ror = Math.max(0, f.svaj - tom.svaj); });      // det som tvättens tyngd gör räknas inte som handens verk knuff = 0; film = knuffRes[0]; mark = null; ft = 0; fart = 1.5; yawMal = YAW.sida; nyttLage('tai'); panel(); if (TEST) { ft = film.slut; taiKlar(); ft = film.slut; if (lage === 'tai') taiKlar(); }
}
function mycket(v) { return v < 0.01 ? 'casi nada' : v < 0.03 ? 'un poco' : 'bastante'; }
function taiKlar() {
  if (!film.ras && !knuff) { knuff = 1; film = knuffRes[1]; ft = 0; yawMal = YAW.fram; return; }
  var a = knuffRes[0], b = knuffRes[1]; sagt = a.ras ? O.TAI.djup : b.ras ? O.TAI.sida : Math.max(a.ror, b.ror) < 0.025 ? O.TAI.stadig : a.ror > 1.5 * b.ror ? O.TAI.mjukdjup : b.ror > 1.5 * a.ror ? O.TAI.mjuksida : O.TAI.mjuk; info = a.ras || b.ras ? '' : 'Hacia adelante: ' + komma(a.ror * 100) + ' cm, ' + mycket(a.ror) + '. De costado: ' + komma(b.ror * 100) + ' cm, ' + mycket(b.ror) + '.'; film.handen = true; yawMal = YAW.snett; nyttLage('tillbaka'); L.sus(); panel();
}
// Stormprovet: först den hårdaste by som den tål, i snabb fart, och sedan en halv sekundmeter till. Det kostar ingenting.
function storm() {
  if (lage !== 'holl' || !film || !film.res.holl) return; talJobb++; var d3 = TK.avRitning(D, P()), v, F, h = function (by) { var p = TK.kopia(P()); p.vind.by = by; return TK.film(D, p); };
  if (tal == null) tal = TK.talighet(d3, P()); sparaPlats(TK.kopia(D), tal); v = tal; do { v += 0.5; F = h(Math.min(24, v)); } while (F.res.holl && v < 24);
  stormAr = { v: Math.min(24, v), sista: F }; film = h(tal); film.storm = tal; mark = null; ft = 0; fart = 2.6; sagt = null; info = ''; gissning = null; yawMal = YAW.snett; nyttLage('storm'); panel(); if (TEST) { stormKlar(); ft = film.slut; stormKlar(); }
}
function stormKlar() {
  if (film !== stormAr.sista) { film = stormAr.sista; film.storm = stormAr.v; mark = film.res.orsak; ft = 0; fart = 1.15; return; }
  var o = film.res.orsak; vindljud(0); sagt = o ? O.STORM.brast : O.STORM.holl; film.ord = o ? forst(o) : ''; nyttLage(o ? 'visat' : 'holl'); panel();
}
function anvand() {
  var r = film && film.res, s = TU.sparad(), ut; talJobb++; if (r && r.holl && !film.trang && !film.storm && !film.bloom && tal == null) { tal = P().vind.by; sparaPlats(TK.kopia(D), tal); s = TU.sparad(); }
  if (ov) { if (!(r && r.holl && !film.trang) && ovMiss < 2) return; ut = { holl: !!(r && r.holl), q: s && s.q, tid: r ? r.tid : 0, plagg: r ? r.plagg : 0, D: TK.kopia(D) }; }
  else { if (!s || !s.q) return; ut = { holl: true, q: s.q, tid: s.tid, plagg: s.plagg, D: s.D }; if (window.Pulsen && window.PulsenUI && PulsenUI.pa) Pulsen.signal('tork'); }
  var cb = klarCb; stang(); if (cb) cb(ut); else FT.UI.tillKampanj();
}
function stang() { film = null; mark = null; talJobb++; vindljud(0); nyttLage('bygg'); ov = null; klarCb = null; }
function lamna() { var cb = klarCb; stang(); if (cb) cb(null); else FT.UI.tillKampanj(); }

// ═════════ Panelen ═════════
function ikon(v) {      // små bilder av delarna, i samma streck överallt
  var S = { klyka: 'M12 22V9M12 9L7 3M12 9l5-6', bock: 'M5 22L14 3M19 22L10 3', trefot: 'M4 21L13 3M20 21L11 3M12 22V4', sla: 'M2 8h20M7 8v9M12 8v9M17 8v9', grop: 'M12 2v15M8 13l4 5 4-5M3 18q3 4 9 4t9-4', virke: 'M2 17L22 7M4 20l3-1M17 6l3-1', mitt: 'M2 7h20M12 7v15M4 7v15M20 7v15', knut: 'M4 12h16M9 7q3 5 0 10M12 7q3 5 0 10M15 7q3 5 0 10', strava: 'M5 22V5h16M5 15L15 5', sten: 'M12 2v9M7 17a5 4 0 1 0 10 0a5 4 0 1 0-10 0', fotrep: 'M4 21L11 3M20 21L13 3M6 17q6 3 12 0', platta: 'M12 3v15M5 18h14v3H5z', stagf: 'M9 22V4M9 4l12 17M19 21h4', stagb: 'M15 22V4M15 4L3 21M1 21h4' };
  return '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + S[v] + '"/></svg>';
}
function prat() { var e = $('t-prat'); if (!e) return; if (!sagt) { e.style.display = 'none'; return; } e.style.display = ''; var h = '<img alt="" src="' + O.BILD[sagt[0]] + '"><span>' + esc(sagt[1]) + '</span>'; if (e._h !== h) { e.innerHTML = h; e._h = h; } }
function kn(id, t, klass, extra) { return '<button type="button" class="knapp ' + (klass || '') + '" data-t="' + id + '"' + (extra || '') + '>' + t + '</button>'; }
function matstock() {      // vad den tål, mot vad som väntas
  var by = P().vind.by, v = tal == null ? by : tal; function x(m) { return Math.min(100, m / 24 * 100).toFixed(1) + '%'; }
  return '<div class="t-matt"><div class="t-skala"><i style="width:' + x(v) + '"></i><b style="left:' + x(by) + '"></b></div><div class="t-ticks"><span>brisa leve</span><span>viento fresco</span><span>viento fuerte</span><span>tormenta</span></div></div>';
}
function dom() {
  var r = film.res, m = minne[plats] || {};
  if (film.bloom || film.trang) return '<div class="t-dom"><h3>' + esc(film.ord) + '</h3></div>';
  if (film.storm) return '<div class="t-dom"><h3>' + (film.res.orsak ? 'Cedió con ' + komma(film.storm) + ' m/s' : 'Aguanta en plena tormenta') + '</h3>' + (film.ord ? '<p>Lo primero en ceder: <b>' + esc(film.ord) + '</b>.</p>' : '') + '<p class="m-liten">Se esperan ' + P().vind.by + ' m/s aquí esta noche. Tu mejor diseño para este lugar aguanta ' + mstal(m.tal || P().vind.by) + '.</p>' + '</div>';
  if (film.slutet) return '<div class="t-dom bra"><h3>' + esc(O.SLUT.rubrik) + '</h3><p>' + esc(O.SLUT.text) + '</p><p class="m-liten">Aguanta ' + mstal(tal) + ' m/s y se arma en ' + r.tid + ' minutos.</p></div>';
  return '<div class="t-dom bra"><h3>Aguanta</h3>' + matstock() + '<p>' + (tal == null ? 'Calculando cuánto aguanta …' : 'Aguanta <b>' + mstal(tal) + ' m/s</b>. Aquí se esperan ' + P().vind.by + ' esta noche.') + '</p><p>' + r.plagg + ' prendas secas al amanecer. Dos hombres la arman en <b>' + r.tid + '</b> minutos.' + (m.snabb != null && m.snabb < r.tid ? ' Tu marca más rápida aquí: ' + m.snabb + '.' : '') + (klarCb && !ov && r.tid > 20 ? ' Todo lo que pase de 20 se le quita al sueño.' : '') + '</p></div>';
}
function nasta() { var n = D.stod.length; if (n === 0) return O.NASTA.stod1; if (n === 1) return O.NASTA.stod2; if (!D.sla) return O.NASTA.sla; if (antal() < P().krav) return O.NASTA.plats; return O.NASTA.klar; }
function panel() {
  if (!$('t-sida')) return; var i = nr(plats), h = '', bygg = lage === 'bygg', A = antal(), kr = P().krav, sten = P().mark === 'sten';
  $('t-namn2').textContent = O.PLATS[plats].namn; $('t-vader').textContent = 'Esta noche: ' + P().vind.by + ' m/s';
  var fri = allaKlara(), raden = !ov && (lage === 'holl' || (bygg && (visaRad || fri))); $('t-antal').style.display = ov ? 'none' : ''; $('t-antal').textContent = (i + 1) + ' de ' + TK.PLATSER.length + (raden ? ' ▴' : ' ▾'); $('t-antal').disabled = !bygg || fri; $('t-antal').setAttribute('aria-expanded', raden);
  $('t-platser').style.display = raden ? '' : 'none'; if (raden) $('t-platser').innerHTML = TK.PLATSER.map(function (p, j) { var l = !oppen(p); return '<button type="button" class="t-plats' + (p === plats ? ' vald' : '') + (klarad(p) ? ' klar' : '') + '" data-plats="' + p + '"' + (l ? ' disabled' : '') + ' aria-label="' + esc(O.PLATS[p].namn) + '"><b>' + (klarad(p) ? '✓' : j + 1) + '</b><span>' + esc(O.PLATS[p].kort) + '</span></button>'; }).join('');
  if (bygg) {
    h = '<div class="t-delar">' + ['klyka', 'bock', 'trefot'].filter(har).map(function (v) { var n = D.stod.filter(function (s) { return s.t === v; }).length; return '<button type="button" class="t-verktyg' + (n ? ' pa' : '') + '" data-del="' + v + '">' + ikon(v) + '<span>' + O.DEL[v].namn + '</span></button>'; }).join('') + '<button type="button" class="t-verktyg' + (D.sla ? ' pa' : '') + '" data-del="sla"' + (D.stod.length < 2 ? ' disabled' : '') + '>' + ikon('sla') + '<span>' + O.DEL.sla.namn + '</span></button></div>';
    var T = ['grop', 'virke', 'knut', 'mitt', 'strava', 'sten', 'fotrep', 'platta', 'stagf', 'stagb'].filter(function (v) { if (v === 'grop') return TK.gropar(P()) || (plats === 'lera' && !klarad('lera')); return fri && !ov || P().till.indexOf(v) >= 0 || (v === 'stagf' ? D.stag & 1 : v === 'stagb' ? D.stag & 2 : v !== 'virke' && D[v]); });
    if (D.stod.length) h += '<div class="t-till' + (T.length > 6 ? ' tat' : '') + '">' + T.map(function (v) {
      var pa = v === 'grop' ? D.grop > 0 : v === 'virke' ? true : v === 'stagf' ? D.stag & 1 : v === 'stagb' ? D.stag & 2 : D[v], X = O.TILLB[v], n = v === 'grop' ? X.namn[D.grop ? Math.round(D.grop * 10) - 2 : 0] : v === 'virke' ? X.namn[D.sla || 'klen'] : X.namn, av = (v === 'virke' || v === 'knut' || v === 'mitt' || v === 'strava') && !TK.klar(D) || (v === 'fotrep' && D.stod.every(function (s) { return s.t === 'klyka'; }));
      return '<button type="button" class="t-tb' + (pa && !av ? ' pa' : '') + '" data-till="' + v + '"' + (av ? ' disabled' : '') + ' aria-pressed="' + !!pa + '">' + ikon(v) + '<span>' + n + '</span>' + (v === 'virke' || v === 'grop' ? '<i aria-hidden="true">⇄</i>' : '') + '</button>';
    }).join('') + '</div>';
  }
  $('t-palett').innerHTML = h; $('t-palett').style.display = bygg ? '' : 'none';
  var rad = bygg ? (TK.klar(D) ? '<b class="' + (A < kr ? 't-trang' : 't-ryms') + '">Caben: ' + A + ' de ' + kr + '</b> ' : '') + esc(info || nasta()) : '';
  $('t-info').innerHTML = rad; $('t-info').style.display = rad ? '' : 'none';
  h = '';
  if (lage === 'efter' || lage === 'repris' || lage === 'visat') h = film.storm ? dom() : '<div class="t-dom"><h3>Lo primero en ceder</h3><p class="t-forst">' + esc(film.ord) + '</p></div>';
  else if (lage === 'holl') h = dom();
  $('t-res').innerHTML = h; $('t-res').style.display = h ? '' : 'none';
  var k = '', nastaP = TK.PLATSER[i + 1], vidare = ov && (film && film.res.holl && !film.trang && !film.bloom && !film.storm || ovMiss >= 2 && !(film && film.res.holl && film.trang));
  if (bygg) {
    k = kn('prova', 'Colgar la ropa ›', 'gron', TK.klar(D) ? '' : ' disabled') + '<div class="t-rad">' + kn('tai', 'Empujarla', 'liten', TK.klar(D) ? '' : ' disabled') + kn('angra', 'Deshacer', 'liten', hist.length ? '' : ' disabled') + (vald != null ? kn('bort', 'Quitar apoyo', 'liten') : '') + '</div>';
    if (sammaFel >= 2 || bloomPa) k += '<button type="button" class="t-bloom' + (bloomPa ? ' pa' : '') + '" data-t="bloom" aria-pressed="' + bloomPa + '"><img alt="" src="' + O.BILD.B + '"><span>' + (bloomPa ? 'Esta vez Bloom sujeta la vara' : 'Que Bloom sujete la vara') + '</span></button>';
    if (!ov && klarCb && TU.sparad() && TU.sparad().q) k += kn('anvand', 'Volver al campamento con el mejor diseño', 'liten');
    if (ov && ovMiss >= 2) k += kn('anvand', ov.t.knapp || 'Seguir de todos modos ›', 'liten');
  } else if (film && film.storm && nastaP && klarad(plats) && !ov && (lage === 'visat' || lage === 'holl')) k = kn('nasta', O.PLATS[nastaP].vidare, 'gron') + '<div class="t-rad">' + kn('vidare', 'Seguir armando', 'liten') + (mark ? kn('repris', 'Verlo lento', 'liten') : '') + '</div>';
  else if (lage === 'gissa') k = kn('haller', 'Aguanta ›', 'gron') + '<div class="t-rad">' + kn('hoppa', 'No sé, cuelga', 'liten') + kn('vidare', 'Seguir armando', 'liten') + '</div>';
  else if (lage === 'efter' || lage === 'repris' || lage === 'visat') k = kn('vidare', 'Seguir armando ›', 'gron') + '<div class="t-rad">' + (mark ? kn('repris', film.sedd ? 'Verlo lento otra vez' : 'Verlo lento', 'liten') : '') + (vidare ? kn('anvand', 'Seguir de todos modos ›', 'liten') : '') + '</div>';
  else if (lage === 'holl') {
    var ok = film.res.holl && !film.trang && !film.bloom;
    if (ov) k = ok ? kn('anvand', 'Dejar colgado el abrigo de Tomás ›', 'gron') : kn('vidare', 'Seguir armando ›', 'gron');
    else if (!ok) k = kn('vidare', 'Seguir armando ›', 'gron'); else k = (klarCb ? kn('anvand', 'Usarlo en el campamento ›', 'gron') : '') + (nastaP && ok && !film.storm ? kn('nasta', O.PLATS[nastaP].vidare, klarCb ? '' : 'gron') : !klarCb ? kn('vidare', 'Seguir armando ›', 'gron') : '');
    if (ok) k += '<div class="t-rad">' + (film.storm ? '' : kn('storm', 'Soplar hasta que ceda', 'liten')) + (nastaP || klarCb || ov ? kn('vidare', 'Seguir armando', 'liten') : '') + '</div>';
  } else k = lage !== 'tillbaka' ? '<div class="t-rad">' + kn('snabbt', 'Adelantar', 'liten') + '</div>' : '';
  $('t-knappar').innerHTML = k; prat();
}
function tryck(t) {
  if (t === 'prova') prova(); else if (t === 'tai') taI(); else if (t === 'angra') angra(); else if (t === 'bort') taBort(); else if (t === 'haller') { gissning = { haller: true }; ljud('klick'); hangUpp(); } else if (t === 'hoppa') hangUpp(); else if (t === 'vidare') { if (lage === 'gissa') { nyttLage('bygg'); panel(); } else byggVidare(); }
  else if (t === 'repris') { film.sedd = false; repris(); } else if (t === 'anvand') anvand(); else if (t === 'storm') storm(); else if (t === 'nasta') { raknaKlart(); bytPlats(TK.PLATSER[nr(plats) + 1]); } else if (t === 'bloom') { bloomPa = !bloomPa; ljud('klick'); panel(); }
  else if (t === 'snabbt') { if (lage === 'hang') { ft = 0; nyttLage('spel'); } if (film) { ft = film.slut - 0.01; frys = 0; if (mark) mark.t = Math.min(mark.t, film.slut); } }
}
function raknaKlart() { if (tal == null && film && film.res.holl && !film.trang && !film.bloom && !film.storm) { talJobb++; tal = P().vind.by; sparaPlats(TK.kopia(D), tal); } }

TU.init = function () {
  var d = $('t-duk'); if (!d) return; duk = d;
  d.addEventListener('pointerdown', ned); d.addEventListener('pointermove', flytt); d.addEventListener('pointerup', upp); d.addEventListener('pointercancel', function () { if (drag && drag.fore) D = JSON.parse(drag.fore); drag = null; }); d.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  d.addEventListener('wheel', function (e) { e.preventDefault(); var l = [YAW.fram, YAW.snett, YAW.sida], i = l.indexOf(yawMal); if (i < 0) i = 1; if (tid - (TU._hjul || -1) < 0.35) return; TU._hjul = tid; yawMal = l[klamp(i + (e.deltaY > 0 ? 1 : -1), 0, 2)]; }, { passive: false });
  $('t-palett').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b || b.disabled || lage !== 'bygg') return; info = ''; if (b.dataset.del === 'sla') laggStang(); else if (b.dataset.del) stallUt(b.dataset.del); else if (b.dataset.till) tillbehor(b.dataset.till); });
  $('t-knappar').addEventListener('click', function (e) { var b = e.target.closest('[data-t]'); if (b && !b.disabled) tryck(b.dataset.t); });
  $('t-platser').addEventListener('click', function (e) { var b = e.target.closest('[data-plats]'); if (b && !b.disabled) bytPlats(b.dataset.plats); });
  $('t-antal').onclick = function () { visaRad = !visaRad; ljud('klick'); panel(); };
  $('t-vrid').onclick = function () { yawMal = Math.abs(yawMal) > 1 ? YAW.fram : YAW.sida; ljud('klick'); }; $('t-tillbaka').onclick = lamna;
  window.addEventListener('resize', function () { if (syns()) storlek(); });
  if (window.ResizeObserver) new ResizeObserver(function () { if (syns()) storlek(); }).observe($('t-kartbox'));
  window.STYR.skarm('s-tork', { titel: 'El taller', lamna: lamna, rader: function () { return window.STYR.finger() ? ['Toca una pieza para ponerla. Arrastra los anillos del suelo para moverla.', 'Desliza sobre el suelo para girar la vista, o toca la imagen pequeña del costado.'] : ['Los números eligen piezas. Arrastra los anillos del suelo con el botón izquierdo.', 'Botón derecho o Z deshace. La rueda gira la vista.']; } });
  window.addEventListener('keydown', function (e) { if (!syns() || e.ctrlKey || e.metaKey || window.STYR.pausad()) return; var b = /^[1-9]$/.test(e.key) ? $('t-palett').querySelectorAll('button')[+e.key - 1] : null; if (b && !b.disabled) { e.preventDefault(); b.click(); } else if (e.key === 'z') { e.preventDefault(); angra(); } });
};
TU._test = { D: function () { return D; }, satt: function (x) { D = x; vald = null; passa(); panel(); }, plats: function (p) { if (p) { plats = p; sed = null; panel(); } return plats; }, prova: prova, lage: function () { return lage; }, film: function () { return film; }, tal: function () { return tal; }, anvand: anvand, tryck: tryck, grepp: function () { return grepp().map(function (g) { var q = R.p(K, g.p[0], g.p[1], g.p[2]); return { typ: g.typ, i: g.i, k: g.k, x: q[0], y: q[1] }; }); }, yaw: function (v) { if (v != null) yaw = yawMal = v; return yaw; }, hopp: function (t) { ft = t; }, sagt: function () { return sagt; } };
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', TU.init); else TU.init();
})();
