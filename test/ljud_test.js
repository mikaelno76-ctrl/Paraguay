/* Ljudverkstaden (js/ljudbas.js): vävarna ska gå runt utan knäpp, inget ljud får innehålla fel siffror,
   och inget moment ska falla tillbaka på rått brus i slinga (det blir sprak i en telefonhögtalare).
   Kör: node test/ljud_test.js */
const fs = require('fs'), path = require('path'), ROT = path.join(__dirname, '..'), las = f => fs.readFileSync(path.join(ROT, f), 'utf8');
const L = require('../js/ljudbas.js'); let fel = 0;
function koll(vad, ok, mer) { if (!ok) fel++; console.log((ok ? 'ok   ' : 'FEL  ') + vad + (ok || mer == null ? '' : ' → ' + mer)); }
const matt = n => { const d = L.vag(n); let s = 0, t = 0, steg = 0, trasig = false; for (let i = 0; i < d.length; i++) { const x = d[i]; if (!isFinite(x)) trasig = true; s += x * x; t = Math.max(t, Math.abs(x)); if (i) steg += Math.abs(x - d[i - 1]); } return { rms: Math.sqrt(s / d.length), topp: t, skarv: Math.abs(d[0] - d[d.length - 1]), steg: steg / d.length, trasig, sek: d.length / L.SR }; };
// andel av kraften över en gräns (enkelt högpass av första ordningen, två gånger)
const ljust = (n, f) => { const d = L.vag(n), k = Math.exp(-2 * Math.PI * f / L.SR); let a = 0, b = 0, x1 = 0, y1 = 0, hel = 0, hog = 0; for (const x of d) { a = k * (a + x - x1); x1 = x; b = k * (b + a - y1); y1 = a; hel += x * x; hog += b * b; } return hog / hel; };
const namn = L.namn(), VAVAR = ['regn', 'regnbas', 'back', 'flod', 'vind', 'hav', 'eld', 'syrsor', 'natt', 'rum', 'bin', 'kedja'];
koll('alla ' + namn.length + ' ljud går att räkna fram utan fel siffror', !namn.some(n => matt(n).trasig), namn.filter(n => matt(n).trasig));
koll('vävarna finns och är minst fem sekunder', VAVAR.every(n => L.finns(n) && matt(n).sek >= 5));
koll('vävarna är jämnstarka', VAVAR.every(n => { const r = matt(n).rms; return r > 0.7 && r < 1.5; }), VAVAR.map(n => n + ' ' + matt(n).rms.toFixed(2)));
koll('ingen knäpp i skarven', VAVAR.every(n => { const m = matt(n); return m.skarv < Math.max(0.35, m.steg * 6); }), VAVAR.map(n => n + ' ' + matt(n).skarv.toFixed(2) + '/' + matt(n).steg.toFixed(2)));
koll('enskilda smällar slår aldrig över', namn.filter(n => !VAVAR.includes(n)).every(n => matt(n).topp <= 0.951), namn.filter(n => !VAVAR.includes(n) && matt(n).topp > 0.951));
koll('kritan är skrap och inte väs', [0, 1, 2, 3, 4, 5, 6, 7, 8].every(k => ljust('krita' + k, 5000) < 0.2), [0, 1, 2, 3, 4, 5, 6, 7, 8].map(k => ljust('krita' + k, 5000).toFixed(2)));
// varje slinga i momenten ska ha en egen väv
const mo = las('js/falttag/ft_mo.js'), VAV = Object.fromEntries([...mo.match(/var VAV = \{(.*?)\};/)[1].matchAll(/(\w+): \['(\w+)'/g)].map(m => [m[1], m[2]])), anvanda = new Set();
fs.readdirSync(path.join(ROT, 'js/falttag')).forEach(f => { for (const m of las('js/falttag/' + f).matchAll(/(?:ljud|L)\.slinga\('(\w+)'/g)) anvanda.add(m[1]); });
koll(anvanda.size + ' miljöljud i momenten har en egen väv', [...anvanda].every(n => VAV[n] && L.finns(VAV[n])), [...anvanda].filter(n => !VAV[n]));
// sidorna måste ladda verkstaden före dem som använder den
[['falttag.html', 'js/falttag/ft_ljud.js'], ['askstenen.html', 'js/aventyr/av_bas.js'], ['slag.html', 'js/slag/slag_grafik.js']].forEach(([s, f]) => { const h = las(s), a = h.indexOf('js/ljudbas.js'), b = h.indexOf(f); koll(s + ' laddar ljudverkstaden i rätt ordning', a > 0 && b > a); });
console.log(fel ? fel + ' fel' : 'Allt stämmer.'); process.exit(fel ? 1 : 0);
