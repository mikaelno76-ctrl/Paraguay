/* Fälttåget – figurerna i sjukhusscenerna (ft_sjukhus_figur.js). Målade i profil med enkla
   former: stående, gående, knäböjande, sittande och hopkrupna, vuxna och barn. Fötterna
   (eller sitsen, för den som sitter) står i (x, y), och h är längden på en vuxen.
   Elitstyrkans fem har var sitt utseende efter porträtten i portraits/elite. */
(function () {
'use strict';
var FT = window.FT, F = FT.SjFigur = {};
// en lem: en avsmalnande stav med runda ändar
function lem(c, ax, ay, bx, by, wa, wb) {
  var dx = bx - ax, dy = by - ay, l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l, v = Math.atan2(ny, nx);
  c.beginPath(); c.moveTo(ax + nx * wa / 2, ay + ny * wa / 2); c.lineTo(bx + nx * wb / 2, by + ny * wb / 2); c.arc(bx, by, wb / 2, v, v + Math.PI, true);
  c.lineTo(ax - nx * wa / 2, ay - ny * wa / 2); c.arc(ax, ay, wa / 2, v + Math.PI, v + 2 * Math.PI, true); c.closePath(); c.fill();
}
F.lem = lem;
// Vilka de är: hud, hår, rock, byxa, stövel och detalj (krage, sjal)
F.VEM = {
  bloom: { namn: 'Sargento Bloom', bild: 'portraits/elite/bloom.jpg', bulk: 1.42, langd: 1.12, f: { hud: '#5a3c2a', har: '#14100c', rock: '#1c2030', byxa: '#232838', stovel: '#12100c', detalj: '#8a2a22' }, har: 'snagg', epaulett: true },
  gomez: { namn: 'Capitana Gómez', bild: 'portraits/elite/gomez.jpg', bulk: 0.92, langd: 0.96, f: { hud: '#a87850', har: '#14100c', rock: '#1f2a4a', byxa: '#232838', stovel: '#15110d', detalj: '#a8281e' }, har: 'flata', epaulett: true, brost: '#8a2a22' },
  rojas: { namn: 'Teniente Rojas', bild: 'portraits/elite/rojas.jpg', bulk: 1.0, langd: 1.0, f: { hud: '#b98a62', har: '#1c140e', rock: '#1b2238', byxa: '#232838', stovel: '#15110d', detalj: '#a8281e' }, har: 'rufs', skagg: true, epaulett: true },
  villalba: { namn: 'Cabo Villalba', bild: 'portraits/elite/villalba.jpg', bulk: 0.86, langd: 0.93, f: { hud: '#b88a66', har: '#120e0a', rock: '#c4baa4', byxa: '#232838', stovel: '#15110d', detalj: '#7a3a24' }, har: 'kort', rem: true, kavlad: true, skjorta: true },
  takeda: { namn: 'Sensei Takeda', bild: 'portraits/takeda.jpg', bulk: 0.9, langd: 0.95, f: { hud: '#b89468', har: '#8a8a88', rock: '#1a1814', byxa: '#14120f', stovel: '#0e0c0a', detalj: '#3a342c' }, har: 'knut', skagg: 'pip', kappa: true },
  isabel: { namn: 'Doña Isabel', bulk: 0.95, langd: 0.9, f: { hud: '#a87850', har: '#3a3632', rock: '#5a4a44', byxa: '#3c3230', stovel: '#1a1612', detalj: '#8a7a6a' }, har: 'sjal', kjol: true },
  kvinna: { bulk: 0.9, langd: 0.9, f: { hud: '#a87850', har: '#1a140e', rock: '#8a7a64', byxa: '#5a4a3c', stovel: '#a87850', detalj: '#b8a890' }, har: 'flata', kjol: true },
  gubbe: { bulk: 0.9, langd: 0.92, f: { hud: '#a87850', har: '#b8b4ac', rock: '#b8ae98', byxa: '#6a5c48', stovel: '#a87850', detalj: '#b8ae98' }, har: 'kort', skagg: true },
  brasilianare: { bulk: 1.0, langd: 1.0, f: { hud: '#b08a64', har: '#1a140e', rock: '#2a4a8a', byxa: '#d8d2c0', stovel: '#15110d', detalj: '#e2c84a' }, har: 'kepi' },
  fange: { namn: 'El prisionero', bulk: 0.95, langd: 1.0, f: { hud: '#8a6444', har: '#1a140e', rock: '#2a4a8a', byxa: '#d8d2c0', stovel: '#8a6444', detalj: '#e2c84a' }, har: 'kort' },
  pojke: { barn: true, bulk: 0.9, langd: 0.5, f: { hud: '#b08258', har: '#1a140e', rock: '#c9bfa6', byxa: '#6a5a44', stovel: '#b08258', detalj: '#c9bfa6' }, har: 'kort' },
  tyst: { namn: 'El muchacho', barn: true, bulk: 0.85, langd: 0.52, f: { hud: '#a89278', har: '#1a140e', rock: '#8a8478', byxa: '#5a5248', stovel: '#a89278', detalj: '#8a8478' }, har: 'kort' },
  liten: { barn: true, bulk: 0.95, langd: 0.38, f: { hud: '#b08258', har: '#2a1e14', rock: '#d8c8a8', byxa: '#d8c8a8', stovel: '#b08258', detalj: '#d8c8a8' }, har: 'kort', kjol: true },
  flickan: { barn: true, bulk: 0.85, langd: 0.46, f: { hud: '#b08258', har: '#14100c', rock: '#b8a488', byxa: '#b8a488', stovel: '#b08258', detalj: '#b8a488' }, har: 'flator', kjol: true }
};
function tal(f) { return f.charAt(0) === '#' ? f.slice(1).match(/../g).map(function (x) { return parseInt(x, 16); }) : f.match(/\d+/g).slice(0, 3).map(Number); }
function skugga(f, k) { return 'rgb(' + tal(f).map(function (x) { return Math.round(x * k); }).join(',') + ')'; }
F.skugga = skugga;
function kopia(o, mer) { var u = {}, k; for (k in o) u[k] = o[k]; for (k in mer) u[k] = mer[k]; return u; }
F.kopia = kopia;

/* o: { vem, vand (1 = vänd åt höger), gang (0..1 eller null), kliv (steglängd, 1 = vanlig), lut, huvud (nackens lutning),
        armN / armB: [a, b] (över- och underarmens vinkel; 0 = rakt ner, plus = framåt),
        knaboj, sitter, hukar, golv (y för golvet under den som sitter), dingla, spjala (ett ben i spjälor),
        ljus (0..1), kall (nattljus), rim: { dx, dy, farg } (ljuskant mot lampan), midja (rocken knuten om midjan),
        bar: 'famn' | 'arm' | 'tva', barVem, barRock (barnet insvept i en rock), somnat, fingrar, skakar, mun: 'oppen', blundar, ogon: false, tar,
        del: 'allt' | 'kropp' (allt utom den hitre armen) | 'arm' (bara den) | 'inget' (bara måtten) } */
F.figur = function (c, x, y, h, o) {
  if (o.rim && !o._solid && o.del !== 'inget') F.figur(c, x + (o.rim.dx || 0), y + (o.rim.dy || 0), h, kopia(o, { _solid: o.rim.farg || '#f0c080', rim: null }));
  var V = typeof o.vem === 'string' ? F.VEM[o.vem] : o.vem, f = V.f, s = h * (V.langd || 1), b = V.bulk || 1, ljus = o.ljus == null ? 1 : o.ljus, barn = !!V.barn, solid = o._solid, del = o.del || 'allt';
  var kropp = del === 'allt' || del === 'kropp', arm = del === 'allt' || del === 'arm';
  function ton(k) { if (solid) return solid; var q = tal(k), m = 0.35 + 0.65 * ljus; return o.kall ? 'rgb(' + Math.round(q[0] * m * 0.78) + ',' + Math.round(q[1] * m * 0.9) + ',' + Math.round(Math.min(255, q[2] * m * 1.12 + 5)) + ')' : 'rgb(' + Math.round(q[0] * m) + ',' + Math.round(q[1] * m) + ',' + Math.round(q[2] * m) + ')'; }
  var hr = s * (barn ? 0.105 : 0.068), ben = s * (barn ? 0.4 : 0.47), bal = s * (barn ? 0.3 : 0.34), bw = s * 0.16 * b, L1 = ben * 0.5, L2 = ben * 0.5;
  var hy = -ben, lut = o.lut || 0, ph = o.gang == null ? null : o.gang * Math.PI * 2, kliv = o.kliv == null ? 1 : o.kliv;
  if (o.knaboj) hy = -ben * 0.52; if (o.sitter) hy = -bw * 0.45; if (o.hukar) hy = -bw * 0.5;
  if (ph != null) hy += Math.abs(Math.sin(ph)) * s * 0.008 * kliv;
  var sx = Math.sin(lut) * bal, sy = hy - Math.cos(lut) * bal, hx = sx + Math.sin(lut + (o.huvud || 0)) * (hr * 1.55), hyy = sy - Math.cos(lut + (o.huvud || 0)) * (hr * 1.55);
  var dy = o.skakar ? Math.sin(o.skakar * 6) * s * 0.004 + (Math.sin(o.skakar * 1.7) > 0.75 ? Math.sin(o.skakar * 38) * s * 0.0035 : 0) : 0;
  c.save(); c.translate(x, y + dy); c.scale(o.vand === -1 ? -1 : 1, 1); c.lineJoin = 'round'; c.lineCap = 'round';
  if (kropp && !solid && o.skuggaPa !== false) { c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(o.sitter ? L1 * 0.6 : 0, (o.sitter && o.golv != null ? o.golv : 0) + 2, bw * (o.sitter || o.hukar || o.knaboj ? 1.9 : 1.4), s * 0.02, 0, 0, 7); c.fill(); }
  function benet(fas, fram, mork) {
    var h0 = (fram ? 0.2 : -0.2) * bw, kx, ky, fx, fy, rak = false;
    if (o.spjala && fram) { kx = h0 + Math.sin(0.5) * L1; ky = hy + Math.cos(0.5) * L1; fx = h0 + Math.sin(0.5) * (L1 + L2); fy = hy + Math.cos(0.5) * (L1 + L2); rak = true; }
    else if (o.knaboj) { if (fram) { kx = h0 + L1 * 0.95; ky = hy + L1 * 0.12; fx = kx + L2 * 0.06; fy = 0; } else { kx = h0 + L1 * 0.25; ky = -s * 0.014; fx = kx - L2 * 0.98; fy = 0; } }
    else if (o.sitter) { var dg = o.dingla ? Math.sin(o.dingla + (fram ? 0 : 1.7)) * 0.28 : 0; kx = h0 + L1; ky = hy + (fram ? 0 : s * 0.008); fx = kx + Math.sin(0.1 + dg) * L2; fy = ky + Math.cos(0.1 + dg) * L2; if (o.golv != null && fy > o.golv) { fy = o.golv; } }
    else if (o.hukar) { kx = h0 + L1 * 0.75; ky = hy - L1 * 0.78; fx = kx + L2 * 0.5; fy = 0; }
    else if (ph != null) { var a = Math.sin(ph + fas) * 0.46 * kliv, kn = (Math.max(0, -Math.cos(ph + fas)) * 0.7 + 0.08) * (0.4 + 0.6 * kliv); kx = h0 + Math.sin(a) * L1; ky = hy + Math.cos(a) * L1; fx = kx + Math.sin(a - kn) * L2; fy = Math.min(0, ky + Math.cos(a - kn) * L2); }
    else { kx = h0 + (fram ? 1 : -1) * bw * 0.08; ky = hy + L1; fx = kx; fy = 0; }
    var dl = Math.hypot(fx - kx, fy - ky) || 1, ex = fx - (fx - kx) / dl * s * 0.03, ey = fy - (fy - ky) / dl * s * 0.03;
    c.fillStyle = ton(rak ? '#d8d2c0' : mork ? skugga(f.byxa, 0.78) : f.byxa); lem(c, h0, hy, kx, ky, bw * 0.95, bw * 0.8); lem(c, kx, ky, ex, ey, bw * 0.8, bw * 0.62);
    if (rak && !solid) { c.strokeStyle = ton('#8a7250'); c.lineWidth = s * 0.008; c.beginPath(); c.moveTo(kx - bw * 0.42, ky - L1 * 0.5); c.lineTo(fx - bw * 0.34, fy - s * 0.02); c.moveTo(kx + bw * 0.42, ky - L1 * 0.6); c.lineTo(fx + bw * 0.3, fy - s * 0.04); c.stroke(); c.strokeStyle = ton('#b8b09c'); c.lineWidth = s * 0.006; for (var q = 0; q < 4; q++) { var u = 0.2 + q * 0.22, px = kx + (fx - kx) * (u - 0.3), py = ky + (fy - ky) * (u - 0.3); c.beginPath(); c.moveTo(px - bw * 0.45, py - bw * 0.2); c.lineTo(px + bw * 0.45, py + bw * 0.2); c.stroke(); } }
    c.fillStyle = ton(f.stovel); c.beginPath(); if (o.hukar || (o.knaboj && !fram)) c.ellipse(fx, fy - s * 0.016, s * 0.05, s * 0.02, 0, 0, 7); else if (rak) c.ellipse(fx + s * 0.012, fy, s * 0.024, s * 0.045, 0.5, 0, 7); else c.ellipse(fx + s * 0.028, fy - s * 0.016, s * (barn ? 0.05 : 0.056), s * 0.021, 0, 0, 7); c.fill();
    return { kx: kx, ky: ky, fx: fx, fy: fy };
  }
  function armen(v, mork, fas, extra, rita) {
    var a, b2; if (v) { a = v[0]; b2 = v[1]; } else if (ph != null) { a = -Math.sin(ph + fas) * 0.32 * kliv; b2 = 0.28; } else { a = -0.06; b2 = 0.14; }
    var ol = bal * 0.5, ex = sx + Math.sin(a) * ol, ey = sy + s * 0.03 + Math.cos(a) * ol, px = ex + Math.sin(a + b2) * ol * 0.95, py = ey + Math.cos(a + b2) * ol * 0.95;
    if (rita) {
      c.fillStyle = ton(mork ? skugga(f.rock, 0.78) : f.rock); lem(c, sx, sy + s * 0.035, ex, ey, bw * 0.78, bw * 0.62); if (V.kavlad) c.fillStyle = ton(mork ? skugga(f.hud, 0.8) : f.hud); lem(c, ex, ey, px, py, bw * (V.kavlad ? 0.52 : 0.62), bw * (V.kavlad ? 0.44 : 0.5));
      c.fillStyle = ton(f.hud); c.beginPath(); c.ellipse(px, py, bw * 0.27, bw * 0.21, Math.atan2(py - ey, px - ex), 0, 7); c.fill();
      if (extra === 'fingrar') { c.strokeStyle = ton(f.hud); c.lineWidth = bw * 0.13; for (var i = -1; i <= 2; i++) { c.beginPath(); c.moveTo(px, py + i * bw * 0.13 - bw * 0.06); c.quadraticCurveTo(px + bw * 0.4, py + i * bw * 0.16 - bw * 0.08, px + bw * 0.36, py + i * bw * 0.16 + bw * 0.16); c.stroke(); } }
    }
    return { x: px, y: py };
  }
  // ett barn som sitter upprätt på en vuxens arm, med huvudet mot axeln
  function barnUpp(bx, by, vemK, sover, mork, bakat, rock) {
    var K = F.VEM[vemK], kf = K.f, r = s * 0.05, m = mork ? 0.8 : 1, hx2 = bx + (bakat ? -s * 0.03 : s * 0.006) + (sover ? -s * 0.012 : 0), hy2 = by - s * 0.125 + (sover ? s * 0.018 : 0);
    c.fillStyle = ton(skugga(K.kjol ? kf.rock : kf.byxa, m)); lem(c, bx + s * 0.012, by + s * 0.055, bx + s * 0.038, by + s * 0.18, s * 0.044, s * 0.03);
    c.fillStyle = ton(skugga(kf.hud, m)); c.beginPath(); c.ellipse(bx + s * 0.048, by + s * 0.195, s * 0.024, s * 0.014, 0.3, 0, 7); c.fill();
    c.fillStyle = ton(skugga(rock || kf.rock, m)); c.beginPath(); c.ellipse(bx, by + (rock ? s * 0.012 : 0), s * (rock ? 0.064 : 0.056), s * (rock ? 0.104 : 0.092), -0.1, 0, 7); c.fill();
    lem(c, bx - s * 0.005, by - s * 0.055, bx - s * 0.075, by - s * 0.082, s * 0.032, s * 0.024);
    c.fillStyle = ton(skugga(kf.hud, m)); c.beginPath(); c.arc(bx - s * 0.08, by - s * 0.084, s * 0.014, 0, 7); c.fill();
    c.beginPath(); c.arc(hx2, hy2, r, 0, 7); c.fill();
    c.fillStyle = ton(skugga(kf.har, m)); c.beginPath(); c.ellipse(hx2 - r * 0.3, hy2 - r * 0.36, r * 0.9, r * 0.8, -0.3, 0, 7); c.fill();
    if (K.har === 'flator') { c.strokeStyle = ton(kf.har); c.lineWidth = r * 0.36; c.beginPath(); c.moveTo(hx2 - r * 0.7, hy2 + r * 0.1); c.lineTo(hx2 - r * 0.95, hy2 + r * 1.7); c.stroke(); }
    if (solid) return;
    if (sover) { c.strokeStyle = '#1a120a'; c.lineWidth = r * 0.12; c.beginPath(); c.arc(hx2 + r * 0.42, hy2 + r * 0.02, r * 0.2, 0.2, 2.9); c.stroke(); }
    else { c.fillStyle = 'rgba(250,246,236,' + (0.55 + 0.45 * ljus) + ')'; c.beginPath(); c.ellipse(hx2 + r * 0.42, hy2, r * 0.22, r * 0.24, 0, 0, 7); c.fill(); c.fillStyle = '#120c08'; c.beginPath(); c.arc(hx2 + r * 0.47, hy2 + r * 0.02, r * 0.13, 0, 7); c.fill(); }
  }
  var hN, hB, nb = null;
  if (kropp) {
    benet(Math.PI, false, true); hB = armen(o.armB, true, 0, null, true);
    nb = benet(0, true, false);
    // kjol, kappa
    if (V.kjol) { c.fillStyle = ton(f.byxa); c.beginPath();
      if (o.sitter) { c.moveTo(-bw * 0.7, hy - bw * 0.35); c.lineTo(nb.kx + bw * 0.45, nb.ky - bw * 0.48); c.lineTo(nb.kx + bw * 0.55, nb.ky + L2 * 0.5); c.lineTo(-bw * 0.6, hy + bw * 0.48); }
      else if (o.hukar) { c.moveTo(-bw * 0.9, 0); c.lineTo(-bw * 0.75, hy - bw * 0.3); c.lineTo(nb.kx, nb.ky - bw * 0.5); c.lineTo(nb.fx + bw * 0.3, -s * 0.03); c.lineTo(nb.fx + bw * 0.3, 0); }
      else { var kl = barn ? 0.1 : 0.035; c.moveTo(-bw * 0.95, hy - s * 0.02); c.lineTo(bw * 0.95, hy - s * 0.02); c.lineTo(bw * 1.4 + (ph != null ? Math.sin(ph) * bw * 0.2 : 0), -s * kl); c.lineTo(-bw * 1.4 + (ph != null ? Math.sin(ph) * bw * 0.2 : 0), -s * kl); }
      c.closePath(); c.fill(); }
    if (V.kappa) { var sv = ph != null ? Math.sin(ph) * bw * 0.18 : 0; c.fillStyle = ton(skugga(f.rock, 0.9)); c.beginPath(); c.moveTo(sx - bw * 0.95, sy + s * 0.03); c.lineTo(sx + bw * 0.6, sy + s * 0.03); c.lineTo(bw * 0.95 + sv, hy + ben * 0.62); c.lineTo(-bw * 1.2 + sv, hy + ben * 0.62); c.closePath(); c.fill(); }
    // bålen
    c.fillStyle = ton(f.rock); c.beginPath(); c.moveTo(-bw * 0.95, hy + s * 0.02); c.quadraticCurveTo(sx - bw * 1.2, (hy + sy) / 2, sx - bw * 0.95, sy + s * 0.02); c.quadraticCurveTo(sx, sy - s * 0.035, sx + bw * 0.85, sy + s * 0.025); c.quadraticCurveTo(sx + bw * 1.15, (hy + sy) / 2, bw * 0.9, hy + s * 0.02); c.closePath(); c.fill();
    if (!solid) {
      if (!barn && !V.kjol && !V.kappa) { c.fillStyle = ton(f.detalj); c.fillRect(sx - bw * 0.3, sy - s * 0.012, bw * 0.75, s * 0.02); c.fillStyle = ton('#120e0a'); c.fillRect(-bw * 0.92, hy - s * 0.012, bw * 1.84, s * 0.022); }
      if (V.brost) { c.fillStyle = ton(V.brost); c.beginPath(); c.moveTo(sx + bw * 0.28, sy + s * 0.004); c.lineTo(sx + bw * 0.8, sy + s * 0.03); c.quadraticCurveTo(sx + bw * 1.08, (hy + sy) / 2, bw * 0.86, hy - s * 0.012); c.lineTo(bw * 0.36, hy - s * 0.012); c.closePath(); c.fill(); }
      if (o.midja) { c.fillStyle = ton('#1c2030'); c.beginPath(); c.moveTo(-bw * 1.0, hy - s * 0.034); c.lineTo(bw * 0.98, hy - s * 0.034); c.lineTo(bw * 1.06, hy + s * 0.036); c.lineTo(-bw * 1.1, hy + s * 0.044); c.closePath(); c.fill(); c.beginPath(); c.moveTo(-bw * 1.12, hy); c.lineTo(-bw * 0.45, hy); c.lineTo(-bw * 0.62, hy + s * 0.165); c.lineTo(-bw * 1.3, hy + s * 0.15); c.closePath(); c.fill(); c.beginPath(); c.arc(bw * 0.92, hy, bw * 0.24, 0, 7); c.fill(); lem(c, bw * 0.92, hy, bw * 1.05, hy + s * 0.075, bw * 0.24, bw * 0.16); }
      if (V.rem) { c.strokeStyle = ton('#6a4a30'); c.lineWidth = bw * 0.2; c.beginPath(); c.moveTo(sx - bw * 0.7, sy + s * 0.04); c.lineTo(bw * 0.7, hy - s * 0.02); c.stroke(); }
    }
    // halsen och huvudet
    c.fillStyle = ton(f.hud); lem(c, sx, sy, hx, hyy + hr * 0.5, bw * 0.55, bw * 0.5); c.beginPath(); c.ellipse(hx, hyy, hr * 0.9, hr, 0, 0, 7); c.fill();
    c.beginPath(); c.moveTo(hx + hr * 0.8, hyy - hr * 0.12); c.lineTo(hx + hr * 1.16, hyy + hr * 0.22); c.lineTo(hx + hr * 0.75, hyy + hr * 0.36); c.fill();
    var har = V.har; c.fillStyle = ton(f.har);
    if (har === 'sjal') { c.fillStyle = ton(f.detalj); c.beginPath(); c.ellipse(hx - hr * 0.2, hyy - hr * 0.15, hr * 1.05, hr * 1.1, -0.2, 0, 7); c.fill(); c.beginPath(); c.moveTo(hx - hr, hyy); c.lineTo(sx - bw * 1.1, sy + s * 0.12); c.lineTo(sx + bw * 0.9, sy + s * 0.1); c.lineTo(hx + hr * 0.3, hyy + hr * 0.9); c.fill(); c.fillStyle = ton(f.hud); c.beginPath(); c.ellipse(hx + hr * 0.32, hyy + hr * 0.1, hr * 0.56, hr * 0.72, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(hx + hr * 0.7, hyy - hr * 0.1); c.lineTo(hx + hr * 1.12, hyy + hr * 0.24); c.lineTo(hx + hr * 0.7, hyy + hr * 0.38); c.fill(); }
    else { c.beginPath(); c.ellipse(hx - hr * 0.3, hyy - hr * 0.34, hr * (har === 'snagg' ? 0.78 : 0.86), hr * (har === 'snagg' ? 0.68 : 0.8), -0.35, 0, 7); c.fill();
      if (har === 'rufs') { c.beginPath(); c.arc(hx + hr * 0.3, hyy - hr * 0.8, hr * 0.42, 0, 7); c.arc(hx - hr * 0.75, hyy - hr * 0.2, hr * 0.4, 0, 7); c.fill(); }
      if (har === 'kort') { c.beginPath(); c.arc(hx + hr * 0.25, hyy - hr * 0.72, hr * 0.4, 0, 7); c.fill(); }
      if (har === 'flata') { c.lineWidth = bw * 0.36; c.strokeStyle = ton(f.har); c.beginPath(); c.moveTo(hx - hr * 0.6, hyy); c.quadraticCurveTo(sx - bw * 0.5, sy + s * 0.02, sx - bw * 0.45, sy + s * 0.17); c.stroke(); }
      if (har === 'flator') { c.lineWidth = bw * 0.3; c.strokeStyle = ton(f.har); c.beginPath(); c.moveTo(hx - hr * 0.7, hyy + hr * 0.1); c.lineTo(hx - hr * 0.9, hyy + hr * 1.5); c.moveTo(hx + hr * 0.1, hyy + hr * 0.5); c.lineTo(hx + hr * 0.2, hyy + hr * 1.6); c.stroke(); }
      if (har === 'knut') { c.beginPath(); c.arc(hx - hr * 0.55, hyy - hr * 1.02, hr * 0.34, 0, 7); c.fill(); }
      if (har === 'kepi') { c.fillStyle = ton('#22386a'); c.beginPath(); c.moveTo(hx - hr * 0.95, hyy - hr * 0.35); c.lineTo(hx - hr * 0.75, hyy - hr * 1.35); c.lineTo(hx + hr * 0.7, hyy - hr * 1.2); c.lineTo(hx + hr * 0.85, hyy - hr * 0.4); c.closePath(); c.fill(); c.beginPath(); c.moveTo(hx + hr * 0.7, hyy - hr * 0.5); c.lineTo(hx + hr * 1.6, hyy - hr * 0.25); c.lineTo(hx + hr * 0.8, hyy - hr * 0.28); c.fill(); }
    }
    if (V.skagg) { c.fillStyle = ton(f.har); c.beginPath(); if (V.skagg === 'pip') { c.moveTo(hx + hr * 0.45, hyy + hr * 0.55); c.lineTo(hx + hr * 0.75, hyy + hr * 1.3); c.lineTo(hx + hr * 0.2, hyy + hr * 0.8); } else { c.moveTo(hx - hr * 0.2, hyy + hr * 0.2); c.quadraticCurveTo(hx + hr * 0.4, hyy + hr * 0.5, hx + hr * 0.85, hyy + hr * 0.38); c.quadraticCurveTo(hx + hr * 0.9, hyy + hr * 1.1, hx + hr * 0.2, hyy + hr * 1.25); c.quadraticCurveTo(hx - hr * 0.5, hyy + hr * 0.9, hx - hr * 0.2, hyy + hr * 0.2); } c.fill(); }
    if (!solid) {
      // ögat (stora ögon på barnen), munnen och tåren
      if (o.ogon !== false) {
        if (barn) { c.fillStyle = 'rgba(250,246,236,' + (0.55 + 0.45 * ljus) + ')'; c.beginPath(); c.ellipse(hx + hr * 0.42, hyy - hr * 0.02, hr * 0.21, hr * (o.blundar ? 0.04 : 0.23), 0, 0, 7); c.fill(); }
        c.fillStyle = '#120c08'; c.beginPath(); c.ellipse(hx + hr * (barn ? 0.47 : 0.5), hyy - hr * (barn ? 0.01 : 0.1), hr * (barn ? 0.12 : 0.09), hr * (o.blundar ? 0.03 : barn ? 0.14 : 0.09), 0, 0, 7); c.fill();
        if (barn && !o.blundar) { c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.arc(hx + hr * 0.51, hyy - hr * 0.06, hr * 0.04, 0, 7); c.fill(); }
        if (o.mun === 'oppen') { c.fillStyle = '#3a1810'; c.beginPath(); c.ellipse(hx + hr * 0.62, hyy + hr * 0.55, hr * 0.16, hr * 0.22, 0.2, 0, 7); c.fill(); }
        else if (!V.skagg || V.skagg === 'pip') { c.strokeStyle = 'rgba(40,20,12,.7)'; c.lineWidth = Math.max(1, hr * 0.07); c.beginPath(); c.moveTo(hx + hr * 0.5, hyy + hr * 0.55); c.lineTo(hx + hr * 0.84, hyy + hr * 0.52); c.stroke(); }
        if (o.tar) { c.fillStyle = 'rgba(200,226,255,.95)'; c.beginPath(); c.ellipse(hx + hr * 0.6, hyy + hr * 0.12, hr * 0.07, hr * 0.12, 0.2, 0, 7); c.fill(); }
      }
      if (V.epaulett) { c.fillStyle = ton('#b9963a'); c.beginPath(); c.ellipse(sx - bw * 0.25, sy + s * 0.022, bw * 0.62, s * 0.017, -0.12, 0, 7); c.fill(); }
    }
    // det som bärs
    if (o.bar === 'famn') { var kf = F.VEM[o.barVem || 'liten'].f; c.fillStyle = ton(kf.rock); c.beginPath(); c.ellipse(sx + bw * 1.0, sy + s * 0.165, s * 0.09, s * 0.052, 0.22, 0, 7); c.fill(); lem(c, sx + bw * 1.45, sy + s * 0.185, sx + bw * 1.85, sy + s * 0.275, s * 0.04, s * 0.03); c.fillStyle = ton(kf.hud); c.beginPath(); c.ellipse(sx + bw * 1.88, sy + s * 0.285, s * 0.018, s * 0.013, 0.6, 0, 7); c.fill(); c.beginPath(); c.arc(sx + bw * 0.36, sy + s * 0.105, s * 0.05, 0, 7); c.fill(); c.fillStyle = ton(kf.har); c.beginPath(); c.ellipse(sx + bw * 0.27, sy + s * 0.088, s * 0.044, s * 0.04, -0.3, 0, 7); c.fill(); c.fillStyle = ton(kf.hud); c.beginPath(); c.arc(sx + bw * 0.62, sy + s * 0.075, s * 0.014, 0, 7); c.fill(); if (!solid) { c.strokeStyle = '#1a120a'; c.lineWidth = s * 0.005; c.beginPath(); c.arc(sx + bw * 0.5, sy + s * 0.11, s * 0.01, 0.2, 2.9); c.stroke(); } }
    if (o.bar === 'arm') barnUpp(sx + bw * 0.95, sy + s * 0.115, o.barVem || 'flickan', o.somnat, false, false, o.barRock);
    if (o.bar === 'tva') { barnUpp(sx + bw * 1.3, sy + s * 0.125, 'pojke', false, true, false); barnUpp(sx + bw * 0.3, sy + s * 0.105, 'tyst', o.somnat, false, true); }
  }
  hN = armen(o.armN, false, Math.PI, o.fingrar ? 'fingrar' : null, arm); if (!hB) hB = armen(o.armB, true, 0, null, false);
  c.restore();
  var v = o.vand === -1 ? -1 : 1;
  return { hand: { x: x + v * hN.x, y: y + hN.y }, handB: { x: x + v * hB.x, y: y + hB.y }, huvud: { x: x + v * hx, y: y + hyy, r: hr }, axel: { x: x + v * sx, y: y + sy }, hoft: { x: x, y: y + hy }, kna: nb ? { x: x + v * nb.kx, y: y + nb.ky } : null, fot: nb ? { x: x + v * nb.fx, y: y + nb.fy } : null, bredd: bw, langd: s };
};
// bara måtten, utan att rita
function nop() {}
F.matt = function (h, o) { return F.figur({ save: nop, restore: nop, translate: nop, scale: nop }, 0, 0, h, kopia(o, { del: 'inget' })); };
})();
