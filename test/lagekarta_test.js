/* Prov för lägekartan och berättaren mellan uppdragen. Kör: node test/lagekarta_test.js
   Kartan (js/falttag/ft_lagekarta.js) ska ha en vy för varje nod i krigets träd, och varje vy ska peka på en
   lägesbild och en ort som finns. Nycklarna får inte ha blivit översatta i de byggda språken.
   Berättarens rader (ber_ i ft_tal_data.js) ska höra till noder som finns och gå igenom röstexportens kontroller. */
'use strict';
var path = require('path'), ROT = path.join(__dirname, '..'), fel = 0;
function koll(namn, lista, info) { var ok = !lista.length; console.log((ok ? '  ok   ' : '  FEL  ') + namn + (ok ? (info ? '  (' + info + ')' : '') : '  ' + lista.slice(0, 8).join(', '))); if (!ok) fel++; }
function ladda(mapp) {      // en egen kopia av spelets data, så att svenskan och de byggda språken kan jämföras
  ['ft_lagekarta.js', 'ft_krig.js', 'ft_tal_data.js'].forEach(function (f) { delete require.cache[require.resolve(path.join(ROT, mapp, 'js/falttag', f))]; });
  delete globalThis.FT; globalThis.window = globalThis;
  require(path.join(ROT, mapp, 'js/falttag/ft_lagekarta.js')); require(path.join(ROT, mapp, 'js/falttag/ft_tal_data.js')); require(path.join(ROT, mapp, 'js/falttag/ft_krig.js'));
  return globalThis.FT;
}
var FT = ladda(''), L = FT.Lagekarta, K = FT.Krig, T = FT.TAL;
var noder = K.NODER.map(function (n) { return n.id; }), vyer = Object.keys(L.VY), faser = Object.keys(L.FAS), orter = Object.keys(L.ORTER);

console.log('Kartan');
koll('varje nod i krigets träd har en vy', noder.filter(function (n) { return !L.VY[n]; }), noder.length + ' noder');
koll('ingen vy hör till en nod som inte finns', vyer.filter(function (v) { return !K.nod(v); }));
koll('varje vy pekar på en lägesbild som finns', vyer.filter(function (v) { return !L.FAS[L.VY[v].fas]; }));
koll('varje vy pekar på en ort som finns', vyer.filter(function (v) { var o = L.VY[v].ort; return typeof o === 'string' ? !L.ORTER[o] : o != null && !(Array.isArray(o) && o.length === 2); }));
koll('nycklarna börjar på f_ och o_, så att de aldrig kan vara ord', faser.filter(function (f) { return !/^f_[a-z0-9]+$/.test(f); }).concat(orter.filter(function (o) { return !/^o_[a-z]+$/.test(o); })));
koll('ingen lägesbild står oanvänd', faser.filter(function (f) { return !vyer.some(function (v) { return L.VY[v].fas === f; }); }), faser.length + ' lägesbilder');
var KANT = L.KANT;
function inne(lon, lat) { return lon > KANT.v && lon < KANT.o && lat < KANT.n && lat > KANT.s; }
koll('varje vy tittar på en plats inom kartan, lagom nära', vyer.filter(function (v) { var y = L.VY[v]; return !inne(y.lon, y.lat) || !(y.km >= 15 && y.km <= 2600); }));
koll('orten som märks ut syns i vyn', vyer.filter(function (v) {
  var y = L.VY[v], o = L.ort(y); if (!o) return false;
  var a = L.km(y.lon, y.lat), b = L.km(o.lon, o.lat);      // stående telefon: bilden är en vy bred och ungefär 0,8 vyer hög
  return Math.abs(a[0] - b[0]) > y.km * 0.46 || Math.abs(a[1] - b[1]) > y.km * 0.4;
}));
var styrkor = 0, daliga = [];
faser.forEach(function (f) {
  var F = L.FAS[f], ids = {};
  if (!F.nar || !F.rad || F.styrkor.length < 3) daliga.push(f + ' (text eller för få styrkor)');
  F.styrkor.forEach(function (u) {
    styrkor++;
    if (ids[u.id]) daliga.push(f + ': ' + u.id + ' två gånger'); ids[u.id] = 1;
    if (!/^(py|br|ar|uy)$/.test(u.s) || !/^[AFBH]$/.test(u.t)) daliga.push(f + ': ' + u.id + ' (sida eller slag)');
    if (!u.namn || !u.text || !/[.!?]$/.test(u.text)) daliga.push(f + ': ' + u.id + ' (namn eller text)');
    if (!inne(u.lon, u.lat)) daliga.push(f + ': ' + u.id + ' (utanför kartan)');
  });
  (F.pilar || []).concat(F.verk || []).forEach(function (p) { if (!p.p || p.p.length < 2 || p.p.some(function (q) { return !inne(q[0], q[1]); })) daliga.push(f + ': en pil eller ett verk'); });
});
koll('varje lägesbild har text, och varje styrka har sida, slag, namn, mening och plats', daliga, styrkor + ' styrkor');
koll('varje ort ligger inom kartan och har ett namn', orter.filter(function (o) { var x = L.ORTER[o]; return !x.n || !inne(x.lon, x.lat) || !(x.r >= 1 && x.r <= 4); }), orter.length + ' orter');

console.log('Berättaren mellan uppdragen');
var ber = T.rader.filter(function (r) { return /^ber_/.test(r.id); }), KN = require(path.join(ROT, 'tts/kanslor.js'));
function delar(id) { var m = /^ber_(.+)_(seger|nederlag|alla|hist|mer|lysande|taktisk)$/.exec(id); return m ? { nod: m[1], slag: m[2] } : null; }
koll('varje rad hör till en nod som finns', ber.filter(function (r) { var d = delar(r.id); return !d || !K.nod(d.nod); }).map(function (r) { return r.id; }), ber.length + ' rader');
koll('varje rad går igenom röstexportens kontroller (roll, text, känsla)', ber.filter(function (r) { return r.roll !== 'berattare' || !T.roller[r.roll] || !r.text || /\s{2,}/.test(r.text.trim()) || !r.kansla || !KN.K[r.kansla]; }).map(function (r) { return r.id; }));
var medBer = {}; ber.forEach(function (r) { var d = delar(r.id); if (d) (medBer[d.nod] = medBer[d.nod] || {})[d.slag] = 1; });
koll('varje nod med berättare har också "Så gick det i verkligheten"', Object.keys(medBer).filter(function (n) { return !medBer[n].hist; }), Object.keys(medBer).length + ' noder');
koll('en nod med betyg har antingen både seger och nederlag eller bara verkligheten', Object.keys(medBer).filter(function (n) { var m = medBer[n]; return !!m.seger !== !!m.nederlag; }));
koll('ingen dörr och inget vägval har berättare', Object.keys(medBer).filter(function (n) { return /^(dorr|val)$/.test(K.nod(n).typ); }));

console.log('De byggda språken');
['es', 'en'].forEach(function (s) {
  var F2 = ladda(s), L2 = F2.Lagekarta, T2 = F2.TAL;
  koll(s + ': samma nycklar som i svenskan', Object.keys(L2.FAS).concat(Object.keys(L2.ORTER)).filter(function (k) { return !L.FAS[k] && !L.ORTER[k]; }).concat(Object.keys(L2.VY).filter(function (v) { var y = L2.VY[v]; return !L2.FAS[y.fas] || (typeof y.ort === 'string' && !L2.ORTER[y.ort]); })));
  var kvar = []; Object.keys(L2.FAS).forEach(function (f) { var F = L2.FAS[f]; [F.nar, F.rad].concat(F.styrkor.map(function (u) { return u.text; })).forEach(function (t) { if (/[åäöÅÄÖ]/.test(t)) kvar.push(f + ': ' + t.slice(0, 30)); }); });
  koll(s + ': ingen svenska kvar i kartans texter', kvar);
  koll(s + ': styrkornas sidor och slag är orörda', Object.keys(L2.FAS).filter(function (f) { return L2.FAS[f].styrkor.some(function (u, i) { var v = L.FAS[f].styrkor[i]; return u.id !== v.id || u.s !== v.s || u.t !== v.t; }); }));
  var b2 = T2.rader.filter(function (r) { return /^ber_/.test(r.id); });
  koll(s + ': berättarens rader finns kvar med samma id, och är översatta', b2.length !== ber.length ? ['antal ' + b2.length] : b2.filter(function (r, i) { return r.id !== ber[i].id || r.text === ber[i].text; }).map(function (r) { return r.id; }));
});

console.log(fel ? '\n' + fel + ' fel.' : '\nAllt gick igenom.');
if (fel) process.exit(1);
