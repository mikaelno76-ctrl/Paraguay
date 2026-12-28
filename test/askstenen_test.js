/* Provsimmar floden i Åskstenen med tre sorters simmare. Kör: node test/askstenen_test.js */
'use strict';
var FL = require('../js/aventyr/av_flod_logik.js');
function slump(s) { return function () { s = (s + 0x6D2B79F5) | 0; var t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
// rak: simmar rakt fram och hugger när hon är gripen. van: väjer och dyker men reagerar sent. skicklig: läser vattnet
var BOT = {
  rak: function () { return { fram: 1, sid: 0, dyk: false, spurt: false, takt: 4 }; },
  van: function (S) { return las(S, 7, 6.2, 0.5, 5.5); },
  skicklig: function (S) { return las(S, 11, 8.5, 0.95, 8); }
};
function las(S, se, dyk, bra, takt) {
  var i = { fram: 1, sid: 0, dyk: false, spurt: false, takt: takt };
  S.stim.forEach(function (s) { var dx = s.x - S.x, dz = S.z - s.z; if (dz > -s.r && dz < se + s.r && Math.abs(dx) < s.r + 2.5) { i.sid += (dx > 0 ? -1 : 1) * bra * 1.2; if (dz < s.r + 2.5 && Math.abs(dx) < s.r) i.fram = 0.25; } });
  if (!i.sid) i.sid = Math.max(-1, Math.min(1, (4 - S.x) * 0.12 - (S.st || 0) * 0.35 * bra));
  S.kaj.forEach(function (k) { if (k.l === 'borta' || k.l === 'flyr') return; var d = Math.hypot(k.x - S.x, k.z - S.z); if (d < (k.l === 'anfall' ? dyk : dyk * 0.95)) i.dyk = true; });
  S.stock.forEach(function (k) { if (S.x - k.x > -1 && S.x - k.x < 3.5 && Math.abs(S.z - k.z) < k.l / 2 + 1) i.dyk = true; });
  if (S.luft < 0.12) i.dyk = false; if (S.dykVila) { S.dykVila -= 1 / 30; if (S.dykVila < 0) S.dykVila = 0; i.dyk = false; } else if (S.luft < 0.12) S.dykVila = 0.9;
  return i;
}
var fel = 0, tabell = [];
function koll(namn, ok, v) { if (!ok) { fel++; console.log('FEL  ' + namn + ' (' + v + ')'); } else console.log('ok   ' + namn + ' (' + v + ')'); }
Object.keys(BOT).forEach(function (b) {
  var n = 600, klar = 0, tid = 0, kr = 0, bett = 0, or = {};
  for (var f = 1; f <= n; f++) {
    var S = FL.ny(slump(f * 7919)), t = 0, kn = 0;
    while (S.fas === 'sim' && t < 400) { var i = BOT[b](S); kn += 1 / 30; i.kniv = false; if (S.grepp && kn > 1 / i.takt) { i.kniv = true; kn = 0; } FL.steg(S, i, 1 / 30); S.h = []; t += 1 / 30; if (!(S.x === S.x)) throw new Error('NaN'); }
    bett += S.bett; if (S.fas === 'framme') { klar++; tid += t; kr += S.kraft; } else or[S.orsak || 'tid'] = (or[S.orsak || 'tid'] || 0) + 1;
  }
  tabell.push([b, Math.round(100 * klar / n), Math.round(tid / Math.max(1, klar)), (kr / Math.max(1, klar)).toFixed(2), (bett / n).toFixed(1), JSON.stringify(or)]);
});
tabell.forEach(function (r) { console.log(r[0].padEnd(9) + ' klarar ' + r[1] + ' %, ' + r[2] + ' s, kraft kvar ' + r[3] + ', bett ' + r[4] + ', förluster ' + r[5]); });
var T = {}; tabell.forEach(function (r) { T[r[0]] = r[1]; });
koll('den som bara simmar rakt fram klarar sig sällan', T.rak <= 35, T.rak + ' %');
koll('en ovan simmare klarar det ibland', T.van >= 45 && T.van <= 92, T.van + ' %');
koll('den som läser vattnet klarar det nästan alltid', T.skicklig >= 90, T.skicklig + ' %');
process.exit(fel ? 1 : 0);
