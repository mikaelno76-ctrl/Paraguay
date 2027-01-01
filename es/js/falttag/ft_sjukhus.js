/* Fälttåget – sjukhuset i Piribebuy, kvällen den 11 augusti 1869 (ft_sjukhus.js).
   Elitstyrkans uppdrag i akt V. Ingen strid och ingen musik, bara tid och omsorg.
   Scenen är byggd efter skaparens berättelse (docs/SJUKHUSET.md):
     1. Salen     – Capitana Gómez lindar barnens sår. Den som är tyst behöver hjälp först.
     2. Bakvägen  – Bloom bär ett litet barn, Takeda ett över var axel, Rojas går först med lyktan.
     3. Köket     – Villalba krossar kopparna, slår i väggen och bryter ihop i Blooms famn.
                    Flickan i hörnet ser alltihop. Villalba lyfter upp henne och lovar.
     4. Britsen   – den sista som ligger kvar är en brasiliansk fånge. Hon bär ut honom också.
     5. Bakdörren – Rojas ställer sig framför en brasiliansk förtrupp.
     6. Lägret    – soldaterna ljuger för sitt befäl: sjukhuset var tomt. Nästa dag är det sant.
   Det går inte att misslyckas, och ingenting räknas på skärmen. Texterna står i
   ft_sjukhus_manus.js (som också går till röstmanuset), och figurerna ritas av
   ft_sjukhus_figur.js. Bilden är 1000 × 600 tänkta punkter med golvet på GY; på en smal
   skärm visas mitten och kameran flyttar sig dit det händer. */
(function () {
'use strict';
var FT = window.FT, Mo = FT.Mo, U = Mo.U, F = FT.SjFigur, e = U.esc, GY = 520, BY = GY - 64, H = 330, SPAR = 'falttag_sjukhus_v1', RIM = '#e8b878';

(function () {
  var s = document.createElement('style');
  s.textContent = '.sj-ruta{max-width:760px;margin:0 auto;background:rgba(14,10,7,.92);border:1px solid #6b5330;border-radius:10px;padding:10px 14px;font-size:17px;line-height:1.5;color:#f2ead4;display:flex;gap:12px;align-items:flex-start;min-height:76px;box-sizing:border-box;cursor:pointer}' +
    '.sj-ruta img{width:52px;height:52px;border-radius:50%;object-fit:cover;object-position:50% 18%;border:1px solid #a58a52;flex:none}.sj-ruta small{display:block;font-size:11.5px;letter-spacing:.1em;text-transform:uppercase;color:#e9cf8e;margin-bottom:1px}' +
    '.sj-ruta .sj-t{flex:1;min-width:0}.sj-ruta.ber{font-style:italic;color:#e6d8b4}.sj-ruta.stilla{cursor:default;min-height:0}.sj-ruta:focus-visible{outline:2px solid #f3cf8a;outline-offset:2px}.sj-ov{color:#c9b98e;font-style:italic}' +
    '.sj-mer{color:#a8986e;font-size:12.5px;float:right;margin:6px 0 0 10px;font-style:normal;letter-spacing:.04em}' +
    '.sj-instr{max-width:760px;margin:6px auto 0;text-align:center;font-size:15.5px;line-height:1.4;color:#f0d48a;background:rgba(14,10,7,.84);border-radius:8px;padding:7px 12px;box-sizing:border-box}' +
    '.sj-kn{display:flex;justify-content:center;margin-top:8px}@media (max-width:520px){.sj-ruta{font-size:16px;padding:9px 12px}}' +
    '@media (max-height:520px){.sj-ruta{font-size:15px;min-height:0;padding:7px 12px;line-height:1.4}.sj-ruta img{width:40px;height:40px}.sj-instr{font-size:14px;padding:5px 10px}}';
  document.head.appendChild(s);
})();

Mo.spel.sjukhuset = function (opt) {
  var M, S, slag, sk = 1, ox = 0, oy = 0, VB = 500, VY0 = 60, KX = 500, sk0 = 1, oy0 = 0, topp = 46, sh0 = 600;
  var MAN = FT.SJUKHUS.rader, PEK = !!(window.matchMedia && matchMedia('(pointer: coarse)').matches);
  var NAMN = { sergeant: 'El sargento' }, DELNAMN = { vag: 'el camino de atrás', kok: 'la cocina', fange: 'el último camastro', port: 'la puerta de atrás', lager: 'el campamento brasileño' };

  // ═════════ Berättelsen, steg för steg. Texterna ligger i ft_sjukhus_manus.js; här står bara vad som händer. ═════════
  var HALL = PEK ? 'Mantén el dedo en la pantalla' : 'Mantén apretado el botón del ratón o la barra espaciadora', KVAR = PEK ? 'Sigue con el dedo en la pantalla' : 'Sigue apretando el botón del ratón o la barra espaciadora';
  var HAK = { ut3: function () { M.ljud.fjarran(1.5); S.skak = 1; S.blixt = 1; }, port5: function () { S.sida = 1; S.pt = 0; } };       // det som händer när en viss rad visas
  function manus() {
    function knaP() { return { vem: 'pojke', varv: 4, del: 'kna' }; }
    return [
      { del: 'sal', scen: 'sal', rader: ['in1', 'in2', 'in3'] },
      { scen: 'sal', spel: 'val', instr: 'Tres niños están sentados en el banco. ' + (PEK ? 'Toca' : 'Haz clic en') + ' lo que Gómez debe atender primero.' },
      { scen: 'sal', om: function () { return S.tystForst; }, rader: ['tystforst'] },
      { scen: 'band', om: function () { return !S.tystForst; }, spel: 'band', p: knaP, instr: 'Venda la rodilla. Arrastra alrededor, vuelta tras vuelta, dentro de la franja clara.' },
      { scen: 'sal', om: function () { return !S.tystForst; }, in: function () { S.klara.pojke = true; S.blek = 1; }, rader: ['blek1', 'blek2'] },
      { scen: 'band', spel: 'band', p: function () { return { vem: 'tyst', varv: S.tystForst ? 5 : 7, del: 'arm', darrar: !S.tystForst }; }, instr: 'Venda el brazo. Arrastra alrededor, vuelta tras vuelta, dentro de la franja clara.' },
      { scen: 'sal', in: function () { S.klara.tyst = true; S.blek = 0; }, rader: ['ont1', 'ont2', 'ont3'] },
      { scen: 'band', om: function () { return S.tystForst; }, spel: 'band', p: knaP, instr: 'Ahora la rodilla. Vuelta tras vuelta, dentro de la franja clara.' },
      { scen: 'sal', in: function () { S.klara.pojke = true; S.klara.liten = true; }, rader: ['ut1', 'ut2', 'ut3', 'ut4'] },
      { del: 'vag', scen: 'vag', spel: 'ga', instr: HALL + ' para caminar. Suelta donde haya barro, y Bloom irá con cuidado.' },
      { scen: 'vag', in: function () { S.framme = 1; S.dist = 1; }, rader: ['as1', 'as2'] },
      { del: 'kok', scen: 'kok', kam: 560, in: function () { S.kok = 'kopp'; S.kt = 0; S.koppar = 8; S.koppT = 1.0; }, rader: ['kok1', 'kok2', 'kok3', 'kok4', 'kok5'] },
      { scen: 'kok', kam: 560, in: function () { S.kok = 'vagg'; S.kt = 0; S.koppar = 0; S.koppT = 0.5; }, rader: ['vagg'] },
      { scen: 'kok', kam: 560, spel: 'hand', instr: 'Eres Bloom.', knapp: 'Pon la mano en su hombro' },
      { scen: 'kok', kam: 540, in: function () { S.kok = 'hand'; S.kt = 0; }, rader: ['hand'] },
      { scen: 'kok', kam: 500, in: function () { S.kok = 'famn'; S.kt = 0; }, rader: ['kast'] },
      { scen: 'kok', kam: 500, spel: 'famn', instr: 'Eres Bloom. ' + KVAR + ', todo el tiempo que ella necesite.' },
      { scen: 'kok', kam: 520, in: function () { S.kok = 'efter'; S.kt = 0; }, rader: ['efter'] },
      { scen: 'ogon', rader: ['ogon'] },
      { scen: 'kok', kam: 640, in: function () { S.kok = 'reser'; S.kt = 0; }, rader: ['reser'] },
      { scen: 'kok', kam: function () { return 660 + S.lyft * 150; }, in: function () { S.kok = 'lyft'; S.kt = 0; S.lyft = 0; }, rader: ['lyft1', 'lofte1', 'lofte2', 'lofte3', 'lyft2'] },
      { del: 'fange', scen: 'sal', kam: 660, in: function () { S.fange = 1; }, rader: ['fange1', 'fange2', 'fange3'] },
      { scen: 'sal', kam: 660, in: function () { S.fange = 2; }, rader: ['fange4', 'fange5'] },
      { del: 'port', scen: 'port', in: function () { S.port = 0; S.rsteg = 0; S.sett = 0; S.sida = 0; }, rader: ['port1', 'alto'] },
      { scen: 'port', spel: 'rojas', instr: 'Eres Rojas. ' + HALL + ' para avanzar hacia ellos.' },
      { scen: 'port', in: function () { S.port = 1; S.rsteg = 1; }, rader: ['port2'] },
      { scen: 'port', kam: 300, rader: ['port3', 'fangen'] },
      { scen: 'port', kam: 660, in: function () { S.sett = 1; S.pt = 0; }, rader: ['port4', 'port5'] },
      { del: 'lager', scen: 'lager', rader: ['lager1', 'lager2', 'lager3', 'lager4'] },
      { scen: 'tom', rader: ['tom'] }
    ];
  }
  function nytt() {
    S = { i: -1, t: 0, r: 0, B: null, scen: null, scenT: 0, kam: 500, mellan: null, undertext: '', doljInstr: false, sparaPa: !Mo.TEST || !!opt.sparaTest,
      forst: null, tystForst: false, liten: false, klara: {}, blek: 0, band: null,
      dist: 0, tak: -0.07, halls: false, snubbel: 0, nyss: false, somnat: false, vantar: 0, halkat: 0, visat: {}, flyt: [], steg: 0, stegT: 0, fart: 0, takGar: false, framme: 0, hintT: 0,
      kok: null, kt: 0, koppar: 8, koppT: 0, kast: 0, slagN: 0, skarvor: [], lyft: 0, famnT: 0, famnRad: null, andT: 0, andN: 0,
      fange: 0, port: 0, pt: 0, sett: 0, sida: 0, rsteg: 0, rpaus: 0, rrad: -1,
      dunk: 4, blixt: 0, mullerT: 0, mullerV: 0.5, skak: 0 };
    slag = manus();
  }
  // ── sparat: man kan lämna mitt i och fortsätta vid den del man var på ──
  function spara(del) { if (!S.sparaPa) return; try { localStorage.setItem(SPAR, JSON.stringify({ del: del, forst: S.forst, tystForst: S.tystForst, halkat: S.halkat })); } catch (e2) {} }
  function sparat() { try { var j = JSON.parse(localStorage.getItem(SPAR) || 'null'); return j && DELNAMN[j.del] ? j : null; } catch (e2) { return null; } }
  function glom() { try { localStorage.removeItem(SPAR); } catch (e2) {} }
  function hoppa(sp) {
    var n = ['sal', 'vag', 'kok', 'fange', 'port', 'lager'].indexOf(sp.del);
    S.forst = sp.forst || 'tyst'; S.tystForst = !!sp.tystForst; S.halkat = sp.halkat || 0; S.klara = { pojke: true, tyst: true, liten: true };
    if (n >= 2) { S.framme = 1; S.dist = 1; S.somnat = true; } if (n >= 3) { S.kok = 'lyft'; S.lyft = 1; S.koppar = 0; } if (n >= 4) S.fange = 2; if (n >= 5) { S.port = 1; S.sett = 1; S.sida = 1; S.rsteg = 1; }
    for (var i = 0; i < slag.length; i++) if (slag[i].del === sp.del) { S.i = i - 1; break; }
    nasta();
  }

  // ═════════ Rutan under bilden ═════════
  function talruta(nyckel, stilla) {
    var rd = MAN[nyckel], V = rd[0] ? F.VEM[rd[0]] : null, namn = rd[0] ? (V && V.namn) || NAMN[rd[0]] || '' : '';
    return '<div class="sj-ruta' + (rd[0] ? '' : ' ber') + (stilla ? ' stilla' : '') + '"' + (stilla ? '' : ' data-a="vidare" role="button" tabindex="0"') + '>' + (V && V.bild ? '<img alt="" src="' + V.bild + '">' : '') +
      '<div class="sj-t">' + (namn ? '<small>' + e(namn) + '</small>' : '') + e(rd[1]) + (rd[2] ? ' <span class="sj-ov">(' + e(rd[2]) + ')</span>' : '') + (stilla ? '' : '<span class="sj-mer">' + (PEK ? 'toca' : 'haz clic') + ' ›</span>') + '</div></div>';
  }
  function ruta() {
    var B = S.B, h = ''; if (!B || M.slut) return M.dom('');
    if (B.rader) h = talruta(B.rader[S.r]);
    else if (B.spel) {
      if (S.mellan) h += talruta(S.mellan, true);
      var ins = S.undertext || (S.doljInstr ? '' : B.instr); if (ins) h += '<div class="sj-instr" aria-live="polite">' + e(ins) + '</div>';
      if (B.knapp) h += '<div class="sj-kn"><button class="mo-b gron" data-a="knapp">' + e(B.knapp) + '</button></div>';
    }
    M.dom(h);
  }
  var KAM0 = { sal: 480, vag: 540, port: 640, lager: 560 };
  function kamMal() { var k = S.B && S.B.kam; return typeof k === 'function' ? k() : k || KAM0[S.B && S.B.scen] || 500; }
  // rösten: finns raden inspelad (ljud/tal/sjh_<nyckel>.mp3) spelas den när raden visas
  function sag(k) { if (k && FT.Tal && !Mo.TEST && M.ljud.pa) FT.Tal.spela('sjh_' + k); }
  function tystna() { if (FT.Tal) FT.Tal.tyst(); }
  function rad() { var B = S.B, k = B.rader && B.rader[S.r]; if (k && HAK[k]) HAK[k](); if (k) sag(k); ruta(); }
  function nasta() {
    var B = S.B; if (B && B.ut) B.ut(); tystna();
    do { S.i++; } while (S.i < slag.length && slag[S.i].om && !slag[S.i].om());
    if (S.i >= slag.length) return slut();
    S.B = B = slag[S.i]; S.t = 0; S.r = 0; S.undertext = ''; S.mellan = null; S.doljInstr = false;
    if (B.del && B.del !== 'sal') spara(B.del);
    if (B.in) B.in();
    if (B.spel === 'band') startaBand(B.p());
    if (B.spel === 'ga') { S.dist = 0; S.tak = -0.07; S.framme = 0; S.somnat = false; S.visat = {}; }
    if (B.spel === 'rojas') { S.rsteg = 0; S.rpaus = 0; S.rrad = -1; }
    if (B.spel === 'famn') { S.famnT = 0; S.famnRad = null; }
    if (B.scen !== S.scen) { S.scen = B.scen; S.scenT = 0; S.kam = kamMal(); atmos(B.scen); }
    rad();
  }
  function vidare() { var B = S.B; if (!B || !B.rader || M.paus || M.slut || S.t < 0.3) return; S.r++; S.t = 0; if (S.r >= B.rader.length) nasta(); else rad(); }
  function slut() {
    if (M.slut) return; glom(); tystna(); M.dom('');
    M.klar({ grad: 'seger', tyst: true, rubrik: 'Nadie se quedó atrás', igen: false, vanta: 900, data: { tystForst: S.tystForst, halkat: S.halkat }, rader: [
      S.tystForst ? 'La capitana Gómez vio al que callaba.' : 'El que callaba tuvo que esperar. Aun así salió adelante.',
      'En la realidad, el hospital de Piribebuy ardió el 12 de agosto de 1869, con heridos adentro. En el Paraguay se cuenta que la orden la dio el conde d\'Eu. Otros sostienen que el fuego vino del bombardeo, y también lo creyó un oficial del propio Paraguay.',
      'Esta noche nunca existió. Es el deseo del juego de cómo pudo haber sido.'] });
  }

  // ═════════ Ljudet: regn, kanoner långt borta, porslin, steg. Ingen musik. ═════════
  function atmos(scen) {
    var ute = scen === 'vag' || scen === 'port', v = scen === 'tom' ? 0 : scen === 'lager' ? 0.022 : ute ? 0.075 : 0.034;
    M.ljud.slinga('regn', 2400, 0.4, 'bandpass'); M.ljud.slinga('regn2', 380, 0.6, 'lowpass'); M.ljud.slinga('eld', 700, 0.8, 'bandpass');
    M.ljud.styrka('regn', v, 1.2); M.ljud.frek('regn', ute ? 2600 : 1500, 1.2); M.ljud.styrka('regn2', v * 0.9, 1.2); M.ljud.styrka('eld', scen === 'lager' ? 0.03 : 0, 1);
  }
  // gråten hörs bara som andetag: tre korta som hakar upp sig, och ett långt som skälver
  function andas(m, dt) {
    S.andT -= dt; if (S.andT > 0) return; S.andN++; var kort = S.andN % 4 !== 0;
    S.andT = kort ? 0.28 + m.rnd() * 0.22 : 1.3 + m.rnd() * 1.1;
    m.ljud.brus(kort ? 0.16 : 0.7, kort ? 620 + m.rnd() * 200 : 420, 1.1, kort ? 0.022 : 0.016, 0, 'bandpass');
  }

  // ═════════ Bandaget: dra runt armen, varv efter varv. Mitten av bandet är lagom. ═════════
  var BX = 500, BL = 320, BRX = 80, BRY = 140, TR = 0.68, LO = 1.42;          // BL, armens höjd i bilden, följer skärmen (se kamera)
  function startaBand(p) { S.band = { p: p, varv: 0, vinkel: 0, prov: 0, hall: 0, sum: 0, vikt: 0, forra: null, lagda: [], gnyr: 0, glid: 0, klar: 0, rho: 1, px: null, py: null, hint: 0 }; }
  function bandDra(x, y) {
    var b = S.band; if (!b || b.klar) return;
    var dx = (x - BX) / BRX, dy = (y - BL) / BRY, a = Math.atan2(dy, dx), rho = Math.hypot(dx, dy);
    b.px = x; b.py = y; b.rho = rho;
    if (b.forra != null) {
      var d = a - b.forra; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI;
      if (Math.abs(d) < 1.3 && rho > 0.25) {
        if (!b.hall) { b.prov += d; if (Math.abs(b.prov) > 0.45) { b.hall = b.prov > 0 ? 1 : -1; b.vinkel = Math.abs(b.prov); b.sum = rho * b.vinkel; b.vikt = b.vinkel; } }
        else if (d * b.hall > 0) { b.vinkel += Math.abs(d); b.sum += rho * Math.abs(d); b.vikt += Math.abs(d); }
        else { var kvar = b.vinkel - Math.abs(d);          // åt andra hållet: varvet lindas upp igen, och sedan går det lika bra att linda åt det hållet
          if (kvar <= 0) { b.hall = 0; b.prov = 0; b.vinkel = 0; b.sum = 0; b.vikt = 0; } else { b.sum *= kvar / b.vinkel; b.vikt *= kvar / b.vinkel; b.vinkel = kvar; } }
      }
    }
    b.forra = a;
    if (b.hall && b.vinkel >= 2 * Math.PI) laggVarv(b);
  }
  function laggVarv(b) {
    var med = b.sum / Math.max(0.001, b.vikt), typ = med < TR ? 'hart' : med > LO ? 'lost' : 'bra', del = b.p.del === 'kna' ? 'la rodilla' : 'el brazo';
    b.vinkel = 0; b.prov = 0; b.hall = 0; b.sum = 0; b.vikt = 0;
    if (typ === 'lost') { b.hint = 4; b.glid = 0.7; S.undertext = 'Muy floja, se resbala. Mantente más cerca de ' + del + '.'; M.ljud.brus(0.2, 900, 0.8, 0.03); ruta(); return; }
    b.lagda.push(typ); b.varv++; M.ljud.brus(0.16, 1800, 1.2, 0.05);
    if (typ === 'hart') { b.gnyr = 1; b.hint = 4; S.undertext = (b.p.vem === 'tyst' ? 'Contiene el aliento. ' : '¡Ay! ') + 'Muy apretada. Abre un poco las vueltas.'; ruta(); }
    else if (S.undertext) { S.undertext = ''; b.hint = 0; ruta(); }
    if (b.varv >= b.p.varv) { b.klar = 0.001; S.undertext = ''; S.doljInstr = true; ruta(); M.ljud.brus(0.25, 1400, 1, 0.04, 0.12); }
  }

  // ═════════ Bakvägen: håll för att gå, släpp i leran ═════════
  var LERA = [0.15, 0.3, 0.46, 0.62, 0.78, 0.92], GA = { fort: 0.024, sakta: 0.009, tak: 0.022, takSov: 0.0135, lera: 0.02, vanta: 0.12, igen: 0.09, somnar: 0.5, langd: 4200 };
  var VTEXT = [[0.03, 'vag1'], [0.17, 'vag2'], [0.3, 'vag3'], [0.42, 'vag4'], [0.56, 'vag5'], [0.71, 'vag6'], [0.87, 'vag7']];
  function ga(m, dt) {
    var iLera = LERA.some(function (l) { return Math.abs(S.dist - l) < GA.lera; }), fart = S.halls ? GA.fort : GA.sakta;
    if (S.snubbel > 0) { S.snubbel -= dt; fart = 0; }
    if (!S.vantar && S.dist - S.tak > GA.vanta) { S.vantar = 1; S.undertext = 'Bloom se detiene y espera a Takeda.'; ruta(); }
    else if (S.vantar && S.dist - S.tak < GA.igen) { S.vantar = 0; S.undertext = ''; ruta(); }
    if (S.vantar) fart = 0;
    if (iLera && S.halls && fart > 0 && !S.nyss) { S.snubbel = 1.4; S.nyss = true; S.halkat++; fart = 0; S.undertext = 'Bloom resbala en el barro, y el niño gime. Suelta donde haya barro.'; S.hintT = 4.5; ruta(); m.ljud.brus(0.28, 320, 0.8, 0.14, 0, 'lowpass'); m.ljud.brus(0.2, 700, 2, 0.05, 0.04); }
    if (!iLera) S.nyss = false;
    if (S.hintT > 0) { S.hintT -= dt; if (S.hintT <= 0 && !S.vantar && S.undertext) { S.undertext = ''; ruta(); } }
    S.fart = fart; S.dist = Math.min(1, S.dist + fart * dt);
    if (fart > 0) { var f0 = S.steg; S.steg += dt * (S.halls ? 0.53 : 0.34); if (Math.floor(S.steg * 2) !== Math.floor(f0 * 2)) m.ljud.brus(0.1, iLera ? 420 : 250, iLera ? 1.6 : 0.9, iLera ? 0.07 : 0.045, 0, 'lowpass'); }
    if (S.dist >= GA.somnar) S.somnat = true;
    var t0 = S.tak; S.tak = Math.min(S.dist - 0.07, S.tak + (S.somnat ? GA.takSov : GA.tak) * dt); S.takGar = S.tak > t0 + 1e-7; if (S.takGar) S.stegT += dt * (S.somnat ? 0.52 : 0.58);
    VTEXT.forEach(function (v, n) { if (S.dist >= v[0] && !S.visat[n]) { S.visat[n] = true; S.flyt.push({ s: MAN[v[1]][1], t: 0, T: 7 }); sag(v[1]); } });
    if (S.dist >= 1) nasta();
  }

  // ═════════ Omfamningen: håll kvar, så länge hon behöver ═════════
  var FAMN = 27, FRAD = [[4, 'famn1'], [11.5, 'famn2'], [19.5, 'famn3']];
  function famn(m, dt) {
    S.famnT += dt * (S.halls ? 1 : 0.4); andas(m, dt);
    var rd = null; FRAD.forEach(function (f) { if (S.famnT >= f[0]) rd = f[1]; });
    var dolj = S.halls && S.famnT > 2.5;
    if (rd !== S.famnRad) sag(rd);
    if (rd !== S.famnRad || dolj !== S.doljInstr) { S.famnRad = rd; S.doljInstr = dolj; S.mellan = rd; ruta(); }
    if (S.famnT >= FAMN) nasta();
  }

  // ═════════ Bakdörren: Rojas går fram mot gevären ═════════
  var RREP = ['rojas1', 'rojas2', 'rojas3'], RMAL = [0.03, 0.5, 0.97], RPAUS = [3.4, 5.2, 6.5];
  function rojas(m, dt) {
    if (S.rpaus > 0) { S.rpaus -= dt; if (S.rpaus <= 0) { if (S.rrad >= 2) return nasta(); S.undertext = 'Sigue apretando para acercarte.'; ruta(); } return; }
    if (S.halls) { var f0 = S.steg; S.rsteg = Math.min(1, S.rsteg + dt * 0.15); S.steg += dt * 0.45; if (Math.floor(S.steg * 2) !== Math.floor(f0 * 2)) m.ljud.brus(0.1, 300, 1.2, 0.06, 0, 'lowpass'); }
    for (var i = 0; i < 3; i++) if (S.rrad < i && S.rsteg >= RMAL[i]) { S.rrad = i; S.rpaus = RPAUS[i]; S.mellan = RREP[i]; S.doljInstr = true; S.undertext = ''; sag(RREP[i]); ruta(); break; }
  }

  // ═════════ Tiden ═════════
  function steg(m, dt) {
    var B = S.B; if (!B) return; S.t += dt; S.kt += dt; S.pt += dt; S.scenT += dt;
    S.kam += (kamMal() - S.kam) * Math.min(1, dt * 2.2);
    // kanonerna i väster: först blixten, sedan mullret
    if (B.scen !== 'lager' && B.scen !== 'tom' && B.scen !== 'ogon') { S.dunk -= dt; if (S.dunk <= 0) { var nara = S.i / slag.length, stilla = B.spel === 'famn' || B.scen === 'kok'; S.dunk = (stilla ? 9 : 6) + m.rnd() * (10 - 5 * nara); S.blixt = 1; S.mullerT = 1.2 + m.rnd() * 0.8; S.mullerV = stilla ? 0.4 : 0.5 + nara * 0.6; } }
    if (S.mullerT > 0) { S.mullerT -= dt; if (S.mullerT <= 0) { m.ljud.fjarran(S.mullerV); S.skak = Math.max(S.skak, 0.5 * S.mullerV); } }
    if (S.blixt > 0) S.blixt = Math.max(0, S.blixt - dt * 4); if (S.skak > 0) S.skak = Math.max(0, S.skak - dt * 0.45);
    if (S.skarvor.length) S.skarvor = S.skarvor.filter(function (p) { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 1100 * dt; return p.y < GY + 16; });
    if (S.flyt.length) S.flyt = S.flyt.filter(function (p) { p.t += dt; return p.t < p.T; });
    if (B.spel === 'band') { var b = S.band; if (b.gnyr > 0) b.gnyr -= dt; if (b.glid > 0) b.glid -= dt; if (b.hint > 0) { b.hint -= dt; if (b.hint <= 0 && S.undertext) { S.undertext = ''; ruta(); } } if (b.klar) { b.klar += dt; if (b.klar > 1.6) nasta(); } }
    else if (B.spel === 'ga') ga(m, dt);
    else if (B.spel === 'famn') famn(m, dt);
    else if (B.spel === 'rojas') rojas(m, dt);
    if (B.scen === 'kok' && S.kok === 'kopp' && S.koppar > 0) { S.koppT -= dt; if (S.koppT <= 0) { S.koppT = 1.15 + m.rnd() * 0.5; S.kast = 0.5; S.kastSmall = 0.22; } }
    if (S.kastSmall > 0) { S.kastSmall -= dt; if (S.kastSmall <= 0) { S.koppar--; for (var i = 0; i < 10; i++) S.skarvor.push({ x: 646 - m.rnd() * 8, y: 300 + m.rnd() * 70, vx: -60 - m.rnd() * 260, vy: -220 + m.rnd() * 260, t: 0, r: m.rnd() * 3 }); m.ljud.klang(1.2); m.ljud.brus(0.22, 4200, 1.4, 0.1); m.ljud.brus(0.3, 2600, 2, 0.05, 0.06); } }
    if (B.scen === 'kok' && S.kok === 'vagg') { S.koppT -= dt; if (S.koppT <= 0) { S.koppT = 0.78; S.kast = 0.3; S.slagN++; m.ljud.ton(95, 48, 0.16, 'sine', 0.2); m.ljud.brus(0.07, 180, 0.8, 0.1, 0, 'lowpass'); } }
    if (S.kok === 'lyft') S.lyft = Math.min(1, S.lyft + dt / (S.r >= 1 ? 0.9 : 3.6));
    if (S.kast > 0) S.kast -= dt;
  }

  // ═════════ Bildens mått ═════════
  function matt(m) {
    // på en liggande telefon är höjden knapp: då får bilden gå upp bakom rubrikraden, och textrutan ligger över golvet
    var lag = m.H < 520, under = lag ? 62 : m.B < 600 ? 172 : 154, sh; topp = lag ? 22 : 46; sh = m.H - topp - under;
    sk0 = Math.max(m.B / 1000, sh / 600); sk0 = Math.min(sk0, sh / 540, m.B / 440); sk0 = Math.max(sk0, m.B / 1800);
    oy0 = topp + sh - 600 * sk0; sh0 = sh; kamera(m);
  }
  // Några scener behöver mer bredd än en smal skärm visar: då backar kameran. Annars flyttar den sig i sidled dit det händer.
  var VIDD = { vag: 560, port: 600, lager: 580, tom: 760 };
  function kamera(m) {
    var scen = S && S.B ? S.B.scen : '', vd = VIDD[scen], z = vd ? Math.min(1, m.B / sk0 / vd) : 1;
    if (scen === 'band') z = U.klam(Math.min(sh0 / sk0 / 470, m.B / sk0 / 440), 1, 1.4);      // närbilden går närmare när det finns bredd till det
    sk = sk0 * z; oy = oy0 + sk0 * 600 * (1 - z); VB = m.B / sk / 2; VY0 = (topp - oy) / sk;
    BL = U.klam((VY0 + 600) / 2 + 6, 300, 390);
    KX = VB >= 500 ? 500 : U.klam(S ? S.kam : 500, VB, 1000 - VB); ox = m.B / 2 - KX * sk;
  }
  function tillV(p) { return { x: (p.x - ox) / sk, y: (p.y - oy) / sk }; }
  function lampY() { return U.klam(VY0 + 150, 130, 215); }
  function rim(x, lx) { return { dx: x < lx ? 2.2 : -2.2, dy: -1.4, farg: RIM }; }

  // ═════════ Ritandet: det som återkommer ═════════
  function regn(c, t, x0, y0, b, h, st, n, fro) {
    c.strokeStyle = 'rgba(190,206,230,' + st + ')'; c.lineWidth = 1.3; var r = U.rng(fro || 4), fas = (t * 1.9) % 1; c.beginPath();
    for (var i = 0; i < n; i++) { var x = x0 + r() * b, y = y0 + ((r() + fas) % 1) * h, l = 14 + r() * 16; c.moveTo(x, y); c.lineTo(x - l * 0.22, y + l); } c.stroke();
  }
  function uteRegn(c, t, st) { regn(c, t, KX - VB - 40, VY0 - 60, 2 * VB + 80, 760 - VY0, st, Math.round(60 + VB * 0.16), 9); }
  function rum(c, vagg, golv) {
    var g = c.createLinearGradient(0, VY0, 0, BY), i; g.addColorStop(0, F.skugga(vagg, 0.6)); g.addColorStop(1, vagg); c.fillStyle = g; c.fillRect(-400, -700, 1800, BY + 700);
    c.fillStyle = 'rgba(0,0,0,.08)'; for (i = 0; i < 36; i++) c.fillRect(-400 + i * 52 + (i % 3) * 7, -700, 2, BY + 700);
    c.fillStyle = F.skugga(vagg, 0.42); for (i = 0; i < 12; i++) c.fillRect(-390 + i * 160, -700, 13, BY + 700);
    g = c.createLinearGradient(0, BY, 0, 660); g.addColorStop(0, F.skugga(golv, 0.78)); g.addColorStop(0.3, golv); g.addColorStop(1, F.skugga(golv, 0.66)); c.fillStyle = g; c.fillRect(-400, BY, 1800, 420);
    c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(-400, BY - 2, 1800, 5);
  }
  function tak(c, t) {
    var TY = VY0 + 6, sv = S.skak > 0 ? Math.sin(t * 17) * 5 * S.skak : 0, i;
    c.fillStyle = '#17100a'; c.fillRect(-400, -800, 1800, TY + 800 - 14); c.fillStyle = '#2a1e12'; c.fillRect(-400, TY - 16, 1800, 16);
    c.strokeStyle = '#7a6436'; c.lineWidth = 3; c.beginPath(); for (i = 0; i < 76; i++) { c.moveTo(-400 + i * 24, TY); c.lineTo(-406 + i * 24 + sv * ((i % 3) - 1), TY + 13 + (i * 7 % 3) * 5); } c.stroke();
  }
  function fonster(c, x, y, t, gry) {
    c.fillStyle = gry ? '#aebccb' : '#131b29'; c.fillRect(x - 44, y - 60, 88, 120);
    if (!gry) { c.save(); c.beginPath(); c.rect(x - 44, y - 60, 88, 120); c.clip(); if (S.blixt > 0) { c.fillStyle = 'rgba(255,200,150,' + 0.35 * S.blixt + ')'; c.fillRect(x - 44, y - 60, 88, 120); } regn(c, t, x - 60, y - 90, 120, 180, 0.45, 26, Math.abs(Math.round(x)) + 3); c.restore(); }
    c.strokeStyle = '#2a1e12'; c.lineWidth = 6; c.strokeRect(x - 44, y - 60, 88, 120); c.beginPath(); c.moveTo(x, y - 60); c.lineTo(x, y + 60); c.moveTo(x - 44, y); c.lineTo(x + 44, y); c.stroke();
    c.fillStyle = '#3a2a18'; c.fillRect(x - 52, y + 60, 104, 7);
  }
  function lampa(c, x, y, t, tand) {
    var TY = VY0 + 6, fl = 0.93 + 0.07 * Math.sin(t * 9.1) * Math.sin(t * 5.3);
    c.strokeStyle = '#1c140c'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, TY); c.lineTo(x, y - 14); c.stroke();
    if (tand) { U.glod(c, x, y, 430 * fl, '255,190,110', 0.25); U.glod(c, x, y, 70, '255,232,170', 0.75); c.save(); c.translate(x, GY + 18); c.scale(1, 0.16); U.glod(c, 0, 0, 360, '255,200,120', 0.17); c.restore(); }
    c.fillStyle = '#2a1e12'; c.fillRect(x - 10, y - 16, 20, 6); c.fillRect(x - 7, y + 9, 14, 4); c.fillStyle = tand ? '#ffd98a' : '#4a4034'; c.beginPath(); c.ellipse(x, y, 5, tand ? 8.5 * fl : 7, 0, 0, 7); c.fill();
  }
  function morker(c, x, y, r, a) { var g = c.createRadialGradient(x, y, r * 0.28, x, y, r); g.addColorStop(0, 'rgba(6,4,2,0)'); g.addColorStop(1, 'rgba(6,4,2,' + a + ')'); c.fillStyle = g; c.fillRect(-400, -800, 1800, 1700); }
  function brits(c, x, o) {
    o = o || {}; var y = BY - 12;
    c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(x, y + 40, 66, 5, 0, 0, 7); c.fill();
    c.fillStyle = '#33251a'; c.fillRect(x - 62, y, 124, 8); c.fillRect(x - 60, y + 8, 5, 30); c.fillRect(x + 55, y + 8, 5, 30);
    if (o.tom) { c.fillStyle = o.farg || '#6e6656'; c.beginPath(); c.moveTo(x - 58, y); c.quadraticCurveTo(x - 30, y - 9, x - 6, y - 3); c.quadraticCurveTo(x + 24, y - 12, x + 58, y); c.fill(); return; }
    c.fillStyle = o.bla ? '#2a4a8a' : (o.farg || '#7a705e'); c.beginPath(); c.moveTo(x - 50, y); c.quadraticCurveTo(x - 10, y - 24, x + 30, y - 16); c.quadraticCurveTo(x + 54, y - 12, x + 58, y); c.fill();
    c.fillStyle = o.hud || '#a8805a'; c.beginPath(); c.arc(x - 44, y - 10, 10, 0, 7); c.fill(); c.fillStyle = '#1a140e'; c.beginPath(); c.arc(x - 48, y - 13, 8, 0, 7); c.fill();
    if (o.spjalor) { c.fillStyle = '#d8d2c0'; c.fillRect(x + 18, y - 21, 36, 9); c.strokeStyle = '#8a7250'; c.lineWidth = 2; c.beginPath(); c.moveTo(x + 16, y - 23); c.lineTo(x + 56, y - 23); c.moveTo(x + 16, y - 11); c.lineTo(x + 56, y - 11); c.stroke(); }
  }
  function palm(c, x, y, h, farg) {
    c.strokeStyle = farg; c.lineCap = 'round'; c.lineWidth = 9; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 8, y - h * 0.5, x + 14, y - h); c.stroke(); c.lineWidth = 5; var tx = x + 14, ty = y - h;
    c.beginPath(); for (var j = 0; j < 7; j++) { var a = -2.9 + j * 0.5; c.moveTo(tx, ty); c.quadraticCurveTo(tx + Math.cos(a) * 34, ty + Math.sin(a) * 30, tx + Math.cos(a) * 62, ty + Math.sin(a) * 26 + 24); } c.stroke();
  }
  function gevar(c, hx, hy, ner, v) {
    var kx, ky, mx, my; if (ner < 0.5) { kx = hx - v * 58; ky = hy + 3 - ner * 16; mx = hx + v * 70; my = hy - 3 + ner * 50; } else { kx = hx - v * 10; ky = hy - 60; mx = hx + v * 16; my = hy + 76; }
    c.lineCap = 'round'; c.strokeStyle = '#2a2018'; c.lineWidth = 5; c.beginPath(); c.moveTo(kx, ky); c.lineTo(mx, my); c.stroke();
    c.strokeStyle = '#b8bcc6'; c.lineWidth = 2; c.beginPath(); c.moveTo(mx, my); c.lineTo(mx + (mx - kx) * 0.24, my + (my - ky) * 0.24); c.stroke();
  }
  function kopp(c, x, y) { c.fillStyle = '#e8e0cc'; c.fillRect(x - 10, y - 19, 20, 19); c.strokeStyle = '#e8e0cc'; c.lineWidth = 3; c.beginPath(); c.arc(x + 11, y - 10, 6, -1.4, 1.4); c.stroke(); c.fillStyle = 'rgba(0,0,0,.14)'; c.fillRect(x - 10, y - 6, 20, 6); }

  // ═════════ Salen ═════════
  var BRITSAR = [-310, -170, -30, 110, 250, 750, 890, 1030, 1170, 1310], FILT = ['#7a705e', '#6c6a5a', '#80705a', '#746c60'];
  function scenSal(c, t) {
    var LX = 500, LYm = lampY(), tom = S.B.scen === 'tom', sent = tom || S.fange > 0, i;
    rum(c, tom ? '#5e5c58' : '#5a4630', tom ? '#3c3a36' : '#3a2a1a');
    [-160, 190, 850, 1200].forEach(function (x) { fonster(c, x, 300, t, tom); }); if (VB < 330 && !tom) fonster(c, 624, 258, t, false);
    if (tom) { c.fillStyle = 'rgba(206,220,238,.10)'; [-160, 190, 850, 1200].forEach(function (x) { c.beginPath(); c.moveTo(x - 44, 240); c.lineTo(x + 44, 240); c.lineTo(x + 250, GY + 40); c.lineTo(x + 60, GY + 40); c.fill(); }); }
    BRITSAR.forEach(function (x, n) { brits(c, x, sent ? (S.fange === 1 && x === 750 ? { bla: true, spjalor: true, hud: '#8a6444' } : { tom: true, farg: tom ? '#7a7a74' : null }) : { farg: FILT[n % 4] }); });
    // livet runt om: en kvinna går förbi längs väggen med ett knyte i famnen
    if (!sent) { var wx = ((t * 24 + 380) % 1900) - 450; F.figur(c, wx, BY + 38, 285, { vem: 'kvinna', vand: 1, gang: t * 0.42, kliv: 0.5, armN: [0.6, 1.4], armB: [0.5, 1.3], ljus: 0.55, rim: rim(wx, LX) }); }
    tak(c, t); lampa(c, LX, LYm, t, !tom);
    // bänken
    c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(540, GY + 3, 118, 7, 0, 0, 7); c.fill();
    c.fillStyle = '#4a3420'; c.fillRect(448, GY - 68, 9, 68); c.fillRect(622, GY - 68, 9, 68); c.fillStyle = '#5c4229'; c.fillRect(438, GY - 78, 204, 11); c.fillStyle = '#7d5c38'; c.fillRect(438, GY - 78, 204, 2.5);
    if (tom) { c.fillStyle = '#e8e0cc'; c.beginPath(); c.ellipse(540, GY - 87, 13, 9, 0, 0, 7); c.fill(); c.fillStyle = '#c9c0a8'; c.beginPath(); c.ellipse(540, GY - 87, 5, 3.5, 0, 0, 7); c.fill(); c.fillStyle = '#e8e0cc'; c.fillRect(548, GY - 82, 36, 3); c.fillStyle = 'rgba(70,90,120,.14)'; c.fillRect(-400, -800, 1800, 1700); return; }
    if (S.fange) {
      // Villalba med flickan på armen framför den sista britsen
      if (S.fange === 1) F.figur(c, 640, GY, H, { vem: 'villalba', vand: 1, midja: true, bar: 'arm', barVem: 'flickan', armN: [0.45, 1.2], armB: [0.6, 1.4], huvud: 0.1, rim: rim(640, LX) });
      else { F.figur(c, 742, GY, H, { vem: 'fange', vand: -1, lut: 0.1, spjala: true, armN: [1.25, -0.9], rim: rim(742, LX) }); F.figur(c, 712, GY, H, { vem: 'villalba', vand: -1, bar: 'arm', barVem: 'flickan', barRock: '#1c2030', armN: [0.45, 1.2], armB: [0.6, 1.4], rim: rim(712, LX) }); }
      morker(c, LX, LYm, 900, 0.55); return;
    }
    // de tre barnen på bänken, Gómez på knä framför dem och Doña Isabel bredvid
    var skrik = !S.klara.pojke, val = S.B.spel === 'val';
    var pj = F.figur(c, 468, GY - 78, H, { vem: 'pojke', vand: -1, sitter: true, huvud: skrik ? -0.25 + Math.sin(t * 13) * 0.05 : 0.05, armN: skrik ? [1.3 + Math.sin(t * 13) * 0.2, 0.9] : [0.5, 1.3], mun: skrik ? 'oppen' : null, dingla: skrik ? t * 9 : t * 1.6, rim: rim(468, LX) });
    var tv = F.kopia(F.VEM.tyst, { f: F.kopia(F.VEM.tyst.f, S.blek ? { hud: '#b8b0a0' } : {}) });
    var ty = F.figur(c, 540, GY - 78, H, { vem: tv, vand: -1, sitter: true, huvud: S.klara.tyst ? 0.05 : 0.24, lut: S.klara.tyst ? 0 : 0.08, armN: [0.5, 1.6], rim: rim(540, LX) });
    F.figur(c, 608, GY - 78, H, { vem: 'liten', vand: -1, sitter: true, huvud: S.klara.liten ? 0.35 : 0.1, blundar: !!S.klara.liten, dingla: S.klara.liten ? 0 : t * 2.2, rim: rim(608, LX) });
    if (pj.kna) { if (skrik) { c.fillStyle = '#a03a26'; c.beginPath(); c.arc(pj.kna.x, pj.kna.y - 3, 5.5, 0, 7); c.fill(); } else { c.fillStyle = '#ece4d0'; c.fillRect(pj.kna.x - 9, pj.kna.y - 9, 17, 14); } }
    if (!S.klara.tyst) { c.fillStyle = '#7a7262'; c.beginPath(); c.ellipse(ty.hand.x + 9, ty.hand.y - 3, 11, 6.5, 0.5, 0, 7); c.fill(); c.fillStyle = '#4a1a12'; c.beginPath(); c.ellipse(ty.hand.x + 9, ty.hand.y - 3, 5, 3, 0.5, 0, 7); c.fill(); }
    else { c.fillStyle = '#ece4d0'; c.beginPath(); c.ellipse(ty.hand.x + 9, ty.hand.y - 3, 12, 7, 0.5, 0, 7); c.fill(); }
    F.figur(c, 318, GY, H, { vem: 'gomez', vand: 1, knaboj: true, lut: 0.22, armN: [0.75, 0.35], armB: [0.65, 0.3], rim: rim(318, LX) });
    F.figur(c, 700, GY, H, { vem: 'isabel', vand: -1, armN: [0.5, 1.5], rim: rim(700, LX) });
    morker(c, LX, LYm, 900, 0.5);
    // skriket och snyftningen, som ord i luften
    if (skrik && (val || S.i === 0)) { c.textAlign = 'center'; c.font = 'italic ' + (17 + Math.sin(t * 13) * 1.5) + 'px Georgia, serif'; c.fillStyle = 'rgba(255,214,170,.92)'; c.fillText('¡AAAY! ¡Mi rodilla!', 436, GY - 262 + Math.sin(t * 9) * 3); c.font = 'italic 13px Georgia, serif'; c.fillStyle = 'rgba(230,220,200,.6)'; c.fillText('snif', 624, GY - 196); }
    if (val) { c.strokeStyle = 'rgba(240,212,138,' + (0.55 + 0.3 * Math.sin(t * 4)) + ')'; c.lineWidth = 2; c.setLineDash([6, 6]); [[462, 'pojke'], [535, 'tyst'], [604, 'liten']].forEach(function (q) { if (q[1] === 'liten' && S.liten) return; c.beginPath(); c.ellipse(q[0], GY - 150, 37, 84, 0, 0, 7); c.stroke(); }); c.setLineDash([]); }
  }

  // ═════════ Bandaget i närbild ═════════
  function scenBand(c, t) {
    var b = S.band; if (!b) return; var g = c.createRadialGradient(BX, BL - 60, 40, BX, BL, 780), i; g.addColorStop(0, '#6a5234'); g.addColorStop(1, '#17100a'); c.fillStyle = g; c.fillRect(-400, -800, 1800, 1700);
    var V = F.VEM[b.p.vem], hud = b.p.vem === 'tyst' && S.blek && !b.klar ? '#b8b0a0' : V.f.hud, kna = b.p.del === 'kna', hh = kna ? 90 : 72, n = b.p.varv, x0 = BX - (n - 1) * 23;
    var dar = b.p.darrar && !b.klar ? Math.sin(t * 23) * 2.2 : 0, ryck = b.gnyr > 0 ? Math.sin(b.gnyr * 30) * 6 * b.gnyr : 0, hx0 = Math.min(KX + VB - 150, 900);
    c.save(); c.translate(0, dar + ryck);
    c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(BX, BL + hh + 24, 620, 18, 0, 0, 7); c.fill();
    c.fillStyle = hud;
    if (kna) { F.lem(c, -460, BL - 12, 470, BL, hh * 2.3, hh * 2.02); c.beginPath(); c.ellipse(478, BL - 2, hh * 1.1, hh * 1.04, 0, 0, 7); c.fill(); F.lem(c, 486, BL, 1460, BL + 34, hh * 1.86, hh * 1.5); }
    else { F.lem(c, -460, BL - 8, hx0, BL, hh * 2.2, hh * 1.62); c.beginPath(); c.ellipse(hx0 + 44, BL + 2, 54, hh * 0.72, 0, 0, 7); c.fill(); for (i = 0; i < 4; i++) F.lem(c, hx0 + 84, BL - hh * 0.5 + i * hh * 0.33, hx0 + 138 - (i === 3 ? 12 : 0), BL - hh * 0.42 + i * hh * 0.36, 22, 16); F.lem(c, hx0 + 40, BL - hh * 0.6, hx0 + 92, BL - hh * 0.92, 24, 17); }
    c.fillStyle = 'rgba(0,0,0,.13)'; F.lem(c, -460, BL + hh * 0.64, kna ? 1460 : hx0 + 60, BL + hh * (kna ? 0.86 : 0.56), hh * 0.6, hh * 0.44);
    // det som ska lindas om: ett skrapsår på knät, eller en gammal trasa runt armen
    if (kna) { c.fillStyle = '#a03a26'; c.beginPath(); c.ellipse(470, BL - 10, 40, 30, 0.1, 0, 7); c.fill(); c.fillStyle = 'rgba(90,26,16,.55)'; for (i = 0; i < 5; i++) { c.beginPath(); c.ellipse(450 + i * 10, BL - 16 + (i % 2) * 12, 7, 3, 0.4, 0, 7); c.fill(); } }
    else { c.fillStyle = '#847a66'; c.beginPath(); c.moveTo(424, BL - hh - 2); c.lineTo(520, BL - hh + 1); c.lineTo(530, BL + hh * 0.86); c.lineTo(436, BL + hh * 0.9); c.closePath(); c.fill(); c.fillStyle = '#4a1a12'; c.beginPath(); c.ellipse(478, BL - 8, 28, 19, 0.2, 0, 7); c.fill(); c.fillStyle = 'rgba(74,26,18,.4)'; c.beginPath(); c.ellipse(482, BL - 4, 38, 27, 0.2, 0, 7); c.fill(); }
    function remsa(x, typ, andel) {
      var ya = BL - hh - 2, yb = ya + (2 * hh * 0.96 + 4) * andel;
      c.fillStyle = typ === 'hart' ? '#dcd4c0' : '#efe8d6'; c.beginPath(); c.moveTo(x - 30, ya); c.lineTo(x + 26, ya - 3); c.lineTo(x + 26 + 8 * andel, yb); c.lineTo(x - 30 + 8 * andel, yb + 3); c.closePath(); c.fill();
      c.strokeStyle = 'rgba(120,108,84,.5)'; c.lineWidth = 1.5; c.stroke(); c.strokeStyle = 'rgba(150,138,112,.22)'; c.beginPath(); for (var q = 0; q < 5; q++) { c.moveTo(x - 26 + q * 11, ya); c.lineTo(x - 26 + q * 11 + 8 * andel, yb); } c.stroke();
      if (typ === 'hart') { c.strokeStyle = 'rgba(120,70,50,.35)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x - 30, ya + 3); c.lineTo(x - 22, yb); c.moveTo(x + 26, ya); c.lineTo(x + 34, yb - 2); c.stroke(); }
    }
    b.lagda.forEach(function (typ, k) { remsa(x0 + k * 46, typ, 1); });
    var p = b.hall ? b.vinkel / (2 * Math.PI) : 0, nx = x0 + b.varv * 46;
    if (!b.klar && p > 0.02) remsa(nx, b.rho < TR ? 'hart' : 'bra', Math.min(1, p * 2));
    c.restore();
    if (!b.klar) {
      // det ljusa bandet att hålla sig inom, och rullen vid fingret
      c.fillStyle = 'rgba(240,212,138,.1)'; c.beginPath(); c.ellipse(BX, BL, BRX * LO, BRY * LO, 0, 0, 7); c.ellipse(BX, BL, BRX * TR, BRY * TR, 0, 0, 7, true); c.fill('evenodd');
      c.strokeStyle = 'rgba(240,212,138,.32)'; c.lineWidth = 1.5; c.beginPath(); c.ellipse(BX, BL, BRX * LO, BRY * LO, 0, 0, 7); c.stroke(); c.beginPath(); c.ellipse(BX, BL, BRX * TR, BRY * TR, 0, 0, 7); c.stroke();
      if (b.varv === 0 && b.px == null) { c.strokeStyle = 'rgba(240,212,138,' + (0.5 + 0.3 * Math.sin(t * 3)) + ')'; c.lineWidth = 3; c.setLineDash([10, 10]); c.lineDashOffset = -t * 34; c.beginPath(); c.ellipse(BX, BL, BRX, BRY, 0, 0, 7); c.stroke(); c.setLineDash([]); }
      if (b.px != null) {
        var los = b.rho > LO, hart = b.rho < TR, ax = nx + 4 * p, ay = p < 0.5 ? BL - hh + 2 * hh * (p * 2) : BL + hh;
        c.strokeStyle = hart ? 'rgba(232,204,190,.9)' : 'rgba(240,232,214,' + (los ? 0.55 : 0.9) + ')'; c.lineWidth = hart ? 9 : 15; c.lineCap = 'round'; if (los) c.setLineDash([14, 12]);
        c.beginPath(); c.moveTo(ax, ay); if (los) c.quadraticCurveTo((ax + b.px) / 2, (ay + b.py) / 2 + 46, b.px, b.py); else c.lineTo(b.px, b.py); c.stroke(); c.setLineDash([]);
        c.fillStyle = '#efe8d6'; c.beginPath(); c.arc(b.px, b.py, 22, 0, 7); c.fill(); c.strokeStyle = 'rgba(150,138,112,.5)'; c.lineWidth = 2; c.beginPath(); c.arc(b.px, b.py, 15, 0, 7); c.stroke(); c.fillStyle = '#cfc6ae'; c.beginPath(); c.arc(b.px, b.py, 8, 0, 7); c.fill();
      }
    } else { c.fillStyle = '#efe8d6'; c.beginPath(); c.arc(x0 + (n - 1) * 46 + 14, BL - hh * 0.3, 9, 0, 7); c.fill(); c.strokeStyle = '#efe8d6'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(x0 + (n - 1) * 46 + 14, BL - hh * 0.3); c.lineTo(x0 + (n - 1) * 46 + 34, BL - hh * 0.3 - 16); c.moveTo(x0 + (n - 1) * 46 + 14, BL - hh * 0.3); c.lineTo(x0 + (n - 1) * 46 + 36, BL - hh * 0.3 + 10); c.stroke(); }
    // barnets ansikte uppe i hörnet
    var fs = U.klam(Math.min((BL - hh - 12 - VY0) / 172, VB < 300 ? (BL - BRY * LO * 0.86 - VY0 - 4) / 160 : 9), 0.62, 1), fx = Math.min(KX + VB - 30 - 76 * fs, 850), fy = Math.max(VY0 + 8 + 80 * fs, BL - 296), gn = b.gnyr > 0, lugn = !!b.klar, pojke = b.p.vem === 'pojke';
    c.save(); c.translate(fx, fy); c.scale(fs, fs); c.translate(-fx, -fy);
    c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(fx + 6, fy + 8, 76, 84, 0, 0, 7); c.fill();
    c.fillStyle = hud; c.beginPath(); c.ellipse(fx, fy, 70, 78, 0, 0, 7); c.fill(); c.fillStyle = V.f.har; c.beginPath(); c.ellipse(fx, fy - 44, 74, 48, 0, Math.PI, 0); c.fill(); c.beginPath(); c.ellipse(fx - 30, fy - 46, 30, 16, -0.3, 0, 7); c.ellipse(fx + 26, fy - 50, 34, 14, 0.25, 0, 7); c.fill();
    [-26, 26].forEach(function (o) { c.fillStyle = '#f6f0e2'; c.beginPath(); c.ellipse(fx + o, fy, 15, gn ? 4 : lugn ? 12 : 16, 0, 0, 7); c.fill(); c.fillStyle = '#1a120a'; c.beginPath(); c.ellipse(fx + o, fy + 2, 8, gn ? 3 : lugn ? 8 : 10, 0, 0, 7); c.fill(); if (!gn) { c.fillStyle = '#fff'; c.beginPath(); c.arc(fx + o + 3, fy - 3, 2.5, 0, 7); c.fill(); }
      c.strokeStyle = V.f.har; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(fx + o - 14, fy - 24 + (gn ? (o < 0 ? 0 : 6) : lugn ? 0 : (o < 0 ? 3 : -5))); c.lineTo(fx + o + 14, fy - 24 + (gn ? (o < 0 ? 6 : 0) : lugn ? 0 : (o < 0 ? -5 : 3))); c.stroke(); });
    c.strokeStyle = '#5a3020'; c.fillStyle = '#5a2418'; c.lineWidth = 3; c.beginPath(); if (pojke && !lugn) { c.ellipse(fx, fy + 44, 12, gn ? 16 : 9 + Math.sin(t * 13) * 2, 0, 0, 7); c.fill(); } else { c.moveTo(fx - 12, fy + 46); c.quadraticCurveTo(fx, fy + (lugn ? 53 : gn ? 40 : 45), fx + 12, fy + 46); c.stroke(); }
    if (pojke && !lugn) { c.fillStyle = 'rgba(190,220,255,.8)'; c.beginPath(); c.ellipse(fx - 44, fy + 22 + ((t * 26) % 18), 4, 8, 0.2, 0, 7); c.fill(); }
    c.restore();
  }

  // ═════════ Bakvägen ═════════
  function scenVag(c, t) {
    var d = S.dist, kam = d * GA.langd, i, g = c.createLinearGradient(0, VY0, 0, GY); g.addColorStop(0, '#0b111c'); g.addColorStop(1, '#27303e'); c.fillStyle = g; c.fillRect(-400, -800, 1800, GY + 800);
    if (S.blixt > 0) U.glod(c, KX - VB + 60, 360, 560, '255,196,140', 0.3 * S.blixt);
    c.fillStyle = '#111a1c'; c.beginPath(); c.moveTo(-400, GY); for (i = 0; i <= 36; i++) { var xx = -400 + i * 50; c.lineTo(xx, 392 - 46 * Math.sin((xx + kam * 0.15) * 0.004) - 18 * Math.sin((xx + kam * 0.15) * 0.013)); } c.lineTo(1400, GY); c.fill();
    for (i = 0; i < 14; i++) palm(c, ((i * 290 - kam * 0.5) % 3200 + 3200) % 3200 - 700, GY, 170 + (i * 53) % 130, '#0a1012');
    // sjukhusets bakdörr i början
    var dx = 210 - kam; if (dx > -1000) { c.fillStyle = '#33271a'; c.fillRect(dx - 900, 170, 1010, GY - 170); c.fillStyle = '#1e160d'; c.beginPath(); c.moveTo(dx - 920, 180); c.lineTo(dx - 900, 96); c.lineTo(dx + 90, 96); c.lineTo(dx + 140, 184); c.fill(); c.fillStyle = '#e8b060'; c.fillRect(dx - 40, GY - 205, 84, 205); U.glod(c, dx, GY - 110, 300, '255,190,110', 0.34); c.fillStyle = 'rgba(255,190,110,.08)'; c.beginPath(); c.moveTo(dx - 40, GY); c.lineTo(dx + 44, GY); c.lineTo(dx + 300, GY + 80); c.lineTo(dx - 20, GY + 80); c.fill(); }
    // oxkärrorna uppe på åsen i slutet
    var kx = GA.langd + 690 - kam; if (kx < 1900) {
      for (i = 0; i < 3; i++) { var cx = kx + i * 230; c.fillStyle = '#241c12'; c.fillRect(cx - 84, GY - 100, 168, 52); c.fillStyle = '#463a28'; c.beginPath(); c.moveTo(cx - 88, GY - 100); c.quadraticCurveTo(cx, GY - 186, cx + 88, GY - 100); c.fill(); c.strokeStyle = '#17110b'; c.lineWidth = 7; c.beginPath(); c.arc(cx - 48, GY - 35, 35, 0, 7); c.moveTo(cx + 83, GY - 35); c.arc(cx + 48, GY - 35, 35, 0, 7); c.stroke(); c.lineWidth = 3; c.beginPath(); for (var q = 0; q < 4; q++) { c.moveTo(cx - 48 - Math.cos(q * 0.785) * 35, GY - 35 - Math.sin(q * 0.785) * 35); c.lineTo(cx - 48 + Math.cos(q * 0.785) * 35, GY - 35 + Math.sin(q * 0.785) * 35); c.moveTo(cx + 48 - Math.cos(q * 0.785) * 35, GY - 35 - Math.sin(q * 0.785) * 35); c.lineTo(cx + 48 + Math.cos(q * 0.785) * 35, GY - 35 + Math.sin(q * 0.785) * 35); } c.stroke(); }
      U.glod(c, kx + 115, GY - 214, 200, '255,190,110', 0.3); c.strokeStyle = '#17110b'; c.lineWidth = 3; c.beginPath(); c.moveTo(kx + 115, GY - 206); c.lineTo(kx + 115, GY - 60); c.stroke(); c.fillStyle = '#ffd98a'; c.beginPath(); c.arc(kx + 115, GY - 214, 5, 0, 7); c.fill();
    }
    c.fillStyle = '#1b1711'; c.fillRect(-400, GY, 1800, 420); c.fillStyle = '#28221a'; c.fillRect(-400, GY, 1800, 10);
    LERA.forEach(function (l) { var lx = 500 + (l - d) * GA.langd; if (lx < KX - VB - 140 || lx > KX + VB + 140) return; c.fillStyle = '#0d0b08'; c.beginPath(); c.ellipse(lx, GY + 17, 98, 13, 0, 0, 7); c.fill(); c.strokeStyle = 'rgba(160,180,210,.34)'; c.lineWidth = 2; c.beginPath(); c.ellipse(lx - 10, GY + 15, 62, 6, 0, 3.4, 6); c.stroke(); c.beginPath(); c.ellipse(lx + 26, GY + 20, 30, 3, 0, 3.3, 6.1); c.stroke(); });
    var gar = S.fart > 0 && !S.framme, tx = 500 - (S.dist - S.tak) * GA.langd * 0.62 * Math.min(1, (VB - 30) / 260), rx = 500 + Math.min(200, VB - 50), kl = S.halls ? 0.6 : 0.36, LJ = { dx: 2, dy: -1.2, farg: '#a88458' };
    // de som har börjat bära, längre bak
    if (d > 0.69 && !S.framme) { c.globalAlpha = U.klam((d - 0.69) / 0.08, 0, 1); for (i = 0; i < 4; i++) F.figur(c, tx - 190 - i * 105, GY - 8, 262, { vem: i % 2 ? 'gubbe' : 'kvinna', vand: 1, gang: S.stegT * 0.9 + i * 0.27, kliv: 0.45, bar: i % 2 ? null : 'arm', barVem: 'liten', somnat: true, armN: i % 2 ? [0.5, 1.2] : [0.45, 1.2], lut: i === 1 ? 0.14 : 0.03, ljus: 0.22, kall: true }); c.globalAlpha = 1; }
    var rj = F.figur(c, rx, GY, H, { vem: 'rojas', vand: 1, gang: gar ? S.steg + 0.3 : null, kliv: kl, armN: [0.75, 0.95], ljus: 0.72, kall: true, rim: { dx: 1.6, dy: -1.2, farg: '#c89a60' } });
    U.glod(c, rj.hand.x + 6, rj.hand.y + 16, 170, '255,190,110', 0.42); c.strokeStyle = '#1a140e'; c.lineWidth = 2; c.beginPath(); c.moveTo(rj.hand.x + 2, rj.hand.y + 2); c.lineTo(rj.hand.x + 6, rj.hand.y + 10); c.stroke(); c.fillStyle = '#2a2018'; c.fillRect(rj.hand.x - 1, rj.hand.y + 8, 14, 4); c.fillRect(rj.hand.x - 1, rj.hand.y + 26, 14, 4); c.fillStyle = '#ffd98a'; c.fillRect(rj.hand.x + 1, rj.hand.y + 12, 10, 14);
    F.figur(c, tx, GY, H, { vem: 'takeda', vand: 1, gang: S.takGar && !S.framme ? S.stegT + 0.6 : null, kliv: S.somnat ? 0.4 : 0.6, bar: 'tva', somnat: S.somnat, armN: [0.1, 1.2], armB: [0.5, 1.3], ljus: 0.55, kall: true, rim: LJ });
    F.figur(c, 500 + (S.snubbel > 0 ? Math.sin(S.snubbel * 9) * 5 : 0), GY, H, { vem: 'bloom', vand: S.vantar ? -1 : 1, gang: gar ? S.steg : null, kliv: kl, lut: S.snubbel > 0 ? 0.2 : 0.04, bar: S.framme ? null : 'famn', armN: S.framme ? [0.15, 0.3] : [0.7, 1.5], armB: S.framme ? [0.1, 0.3] : [0.6, 1.4], huvud: S.framme ? 0.32 : 0.16, tar: d > 0.3, ljus: 0.64, kall: true, rim: LJ });
    if (kx < 1900) F.figur(c, kx - 100, GY, H, { vem: 'kvinna', vand: -1, bar: S.framme ? 'famn' : null, armN: S.framme ? [0.7, 1.5] : [0.9, 1.3], armB: [0.6, 1.4], huvud: S.framme ? 0.25 : 0, ljus: 0.7, kall: true, rim: { dx: 2.2, dy: -1.2, farg: '#b89060' } });
    uteRegn(c, t, 0.34);
  }

  // ═════════ Köket ═════════
  function scenKok(c, t) {
    var LX = 330, LYm = lampY(), i, k = S.kok, kt = S.kt, r;
    rum(c, '#5e4a34', '#3a2a1a');
    c.fillStyle = '#120c08'; c.fillRect(-60, BY - 236, 116, 246); U.glod(c, 0, BY - 100, 150, '255,190,110', 0.12); c.strokeStyle = '#2a1e12'; c.lineWidth = 8; c.strokeRect(-60, BY - 236, 116, 246);
    fonster(c, 905, 300, t); fonster(c, 1230, 300, t);
    // hyllan med kaffekopparna, och bordet under
    c.fillStyle = '#33251a'; c.fillRect(392, 300, 206, 9); c.fillRect(392, 366, 206, 9); c.fillRect(398, 300, 6, 75); c.fillRect(586, 300, 6, 75);
    for (i = 0; i < S.koppar; i++) kopp(c, 422 + (i % 4) * 46, i < 4 ? 300 : 366);
    c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(485, GY - 8, 120, 7, 0, 0, 7); c.fill();
    c.fillStyle = '#3a2a18'; c.fillRect(380, GY - 108, 210, 11); c.fillRect(392, GY - 97, 9, 87); c.fillRect(569, GY - 97, 9, 87);
    c.fillStyle = '#7a5a3a'; c.beginPath(); c.ellipse(424, GY - 126, 15, 19, 0, 0, 7); c.fill(); c.fillRect(417, GY - 152, 14, 12);
    tak(c, t);
    // murstocken med härden: den vägg hon slår i
    var g = c.createLinearGradient(652, 0, 824, 0); g.addColorStop(0, '#77624a'); g.addColorStop(0.2, '#6a5640'); g.addColorStop(1, '#4c3d2c'); c.fillStyle = g; c.fillRect(652, -800, 172, GY - 4 + 800);
    c.fillStyle = 'rgba(0,0,0,.22)'; c.beginPath(); c.ellipse(740, GY - 150, 62, 80, 0, 0, 7); c.fill(); c.fillStyle = '#120c08'; c.beginPath(); c.moveTo(690, GY - 6); c.lineTo(690, GY - 92); c.quadraticCurveTo(740, GY - 150, 790, GY - 92); c.lineTo(790, GY - 6); c.fill();
    U.glod(c, 740, GY - 22, 130, '255,130,60', 0.4 + 0.06 * Math.sin(t * 5)); c.fillStyle = '#ff9a4a'; c.beginPath(); c.ellipse(740, GY - 14, 34, 7, 0, 0, 7); c.fill(); c.fillStyle = '#2a1e12'; c.fillRect(736, GY - 118, 3, 40); c.beginPath(); c.ellipse(738, GY - 62, 20, 16, 0, 0, 7); c.fill();
    lampa(c, LX, LYm, t, true);
    // skärvorna
    r = U.rng(8); c.fillStyle = '#d8d0bc'; for (i = 0; i < (8 - S.koppar) * 4; i++) { c.save(); c.translate(470 + r() * 180, GY + 3 + r() * 26); c.rotate(r() * 3); c.fillRect(-4, -2, 5 + r() * 6, 3 + r() * 3); c.restore(); }
    c.fillStyle = '#e8e0cc'; S.skarvor.forEach(function (p) { c.save(); c.translate(p.x, p.y); c.rotate(p.r + p.t * 9); c.fillRect(-4, -3, 8, 6); c.restore(); });
    // vattenkrukan i hörnet, och flickan
    c.fillStyle = '#5a4230'; c.beginPath(); c.ellipse(976, GY - 44, 30, 44, 0, 0, 7); c.fill(); c.fillStyle = '#3a2a1e'; c.beginPath(); c.ellipse(976, GY - 88, 16, 5, 0, 0, 7); c.fill();
    var lyft = S.lyft, harUpp = k === 'lyft' && lyft >= 0.8;
    if (!harUpp) F.figur(c, 905, GY - 10, H, { vem: 'flickan', vand: -1, hukar: true, lut: 0.18, huvud: k === 'lyft' ? -0.25 : -0.05, armN: [0.55, 1.5], armB: [0.45, 1.4], ljus: 0.8, rim: rim(905, LX) });
    // Villalba och Bloom
    var vb = { vem: 'villalba', rim: null, midja: true }, vx = 0, bx = null, bo = null, vagg = { vem: 'villalba', vand: 1, lut: 0.2, armN: [1.45, 0.1] }, mv = F.matt(H, vagg), vxV = 652 - mv.hand.x, mb = F.matt(H, { vem: 'bloom', vand: 1, armN: [1.1, 0.25] }), bxH = vxV + F.matt(H, { vem: 'villalba', vand: 1, lut: 0.14 }).axel.x - mb.hand.x - 2, vxF = bxH + 56;
    if (k === 'kopp') {
      var ks = S.kast > 0 ? S.kast / 0.5 : 0; vx = 566; vb.vand = 1; vb.huvud = 0.08;
      if (S.kast > 0) { vb.lut = 0.04 + (1 - ks) * 0.2; vb.armN = [3.5 - (1 - ks) * 2.3, -0.4 + (1 - ks) * 0.6]; vb.armB = [0.4, 0.9]; vb.mun = 'oppen'; }
      else if (S.koppar > 0) { vb.lut = -0.04; vb.vand = -1; vb.armN = [1.5, 0.5]; vb.armB = [0.2, 0.4]; vx = 590; }
      else { vb.lut = 0.14; vb.armN = [0.25, 0.35]; vb.armB = [0.2, 0.4]; vb.huvud = 0.3; vb.skakar = t; }
    } else if (k === 'vagg' || k === 'hand') {
      var sl = S.kast > 0 && k === 'vagg' ? S.kast / 0.3 : 0, hog = S.slagN % 2 === 0; vx = vxV; vb.vand = 1; vb.lut = 0.14 + (k === 'vagg' ? 0.06 * sl : 0.04); vb.huvud = k === 'hand' ? 0.55 : 0.38;
      vb.armN = k === 'hand' || hog ? [1.45 - (1 - sl) * (k === 'hand' ? 0 : 0.5), 0.1 + (1 - sl) * (k === 'hand' ? 0 : 0.9)] : [0.95, 1.0]; vb.armB = k === 'hand' || !hog ? [1.4 - (1 - sl) * (k === 'hand' ? 0 : 0.5), 0.15 + (1 - sl) * (k === 'hand' ? 0 : 0.9)] : [0.9, 1.0];
      if (k === 'hand') { bx = bxH; bo = { vem: 'bloom', vand: 1, armN: [1.1, 0.25], huvud: 0.12 }; }
      else { var u = U.mjuk(kt / 3.6); bx = U.lerp(40, bxH, u); bo = { vem: 'bloom', vand: 1, gang: u < 1 ? kt * 0.55 : null, kliv: 0.6 }; }
    } else if (k === 'famn') {
      var in2 = U.mjuk(kt / 0.45); vx = U.lerp(vxV, vxF, in2); vb.vand = -1; vb.lut = 0.22 * in2; vb.huvud = 0.55 * in2; vb.armN = [1.0, 0.95]; vb.armB = [0.9, 0.85]; vb.fingrar = true; vb.ogon = false; vb.skakar = t;
      bx = bxH; bo = { vem: 'bloom', vand: 1, armN: [-0.1, 1.5], armB: [0.3, 1.2], huvud: 0.3, del: 'kropp' };
    } else if (k === 'efter') {
      vx = vxF + U.mjuk(kt / 0.8) * 58; vb.vand = -1; vb.lut = 0.1; vb.huvud = 0.42; vb.armN = kt < 2.8 ? [1.5, 2.1] : [0.1, 0.25]; vb.armB = [0.1, 0.3];
      bx = bxH; bo = { vem: 'bloom', vand: 1, huvud: 0.22 };
    } else if (k === 'reser') {
      var u2 = U.mjuk((kt - 0.4) / 1.6); vx = vxF + 58; vb.vand = 1; vb.lut = 0.1 * (1 - u2); vb.huvud = 0.3 * (1 - u2) - 0.06 * u2; bx = bxH; bo = { vem: 'bloom', vand: 1, huvud: 0.1 };
    } else if (k === 'lyft') {
      var ga2 = U.klam(lyft / 0.55, 0, 1); vx = U.lerp(vxF + 58, 858, U.mjuk(ga2)); vb.vand = 1;
      if (lyft < 0.55) { vb.gang = kt * 0.75; vb.kliv = 0.7; } else if (lyft < 0.8) { vb.knaboj = true; vb.lut = 0.2; vb.armN = [0.9, 0.6]; vb.armB = [0.8, 0.5]; } else { vb.bar = 'arm'; vb.barVem = 'flickan'; vb.armN = [0.45, 1.2]; vb.armB = [0.6, 1.4]; vb.huvud = 0.12; }
      bx = bxH; bo = { vem: 'bloom', vand: 1 };
    }
    if (bo) { bo.rim = rim(bx, LX); F.figur(c, bx, GY, H, bo); }
    if (k) { vb.rim = rim(vx, LX); F.figur(c, vx, GY, H, vb); }
    if (k === 'famn') F.figur(c, bx, GY, H, { vem: 'bloom', vand: 1, armN: [-0.1, 1.5], del: 'arm' });
    morker(c, LX + 190, LYm + 60, 960, 0.56);
  }

  // ═════════ Flickans ögon ═════════
  function scenOgon(c, t) {
    c.fillStyle = '#0a0705'; c.fillRect(-400, -800, 1800, 1700);
    var k = Math.min(1.3, (2 * VB - 28) / 505), cy = (VY0 + 600) / 2 - 6, bl = (t % 5.2) > 5.05 ? 0.12 : 1;
    c.save(); c.translate(KX, cy); c.scale(k, k); c.translate(-500, -300);
    c.beginPath(); c.rect(130, 160, 740, 280); c.clip();
    var g = c.createRadialGradient(440, 300, 30, 500, 300, 560); g.addColorStop(0, '#9a7048'); g.addColorStop(0.55, '#5a3c26'); g.addColorStop(1, '#1a0f08'); c.fillStyle = g; c.fillRect(130, 160, 740, 280);
    c.fillStyle = '#120c08'; c.beginPath(); c.moveTo(130, 160); c.lineTo(870, 160); c.lineTo(870, 214); c.quadraticCurveTo(500, 150, 130, 236); c.fill();
    c.fillStyle = 'rgba(0,0,0,.12)'; c.beginPath(); c.moveTo(486, 262); c.quadraticCurveTo(502, 360, 478, 440); c.lineTo(530, 440); c.quadraticCurveTo(512, 360, 514, 262); c.fill();
    [[352, 304], [648, 304]].forEach(function (p, n) {
      c.fillStyle = 'rgba(0,0,0,.28)'; c.beginPath(); c.ellipse(p[0], p[1] + 6, 96, 62, 0, 0, 7); c.fill();
      c.fillStyle = '#f4efe4'; c.beginPath(); c.ellipse(p[0], p[1], 86, 54 * bl, 0, 0, 7); c.fill();
      c.fillStyle = '#3a2412'; c.beginPath(); c.ellipse(p[0] + 4, p[1] + 2, 42, Math.min(44, 54 * bl), 0, 0, 7); c.fill(); c.fillStyle = '#0a0604'; c.beginPath(); c.ellipse(p[0] + 4, p[1] + 2, 21, Math.min(22, 54 * bl), 0, 0, 7); c.fill();
      if (bl > 0.5) { c.fillStyle = '#ffe2a0'; c.beginPath(); c.ellipse(p[0] - 12, p[1] - 15, 9, 12, 0.3, 0, 7); c.fill(); c.fillStyle = 'rgba(255,240,210,.5)'; c.beginPath(); c.arc(p[0] + 20, p[1] + 15, 4, 0, 7); c.fill(); }
      c.strokeStyle = '#140a06'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.ellipse(p[0], p[1], 88, 56 * bl, 0, Math.PI * 1.04, Math.PI * 1.96); c.stroke();
      c.lineWidth = 7; c.beginPath(); c.moveTo(p[0] - 70, p[1] - 92 + (n ? 4 : 0)); c.quadraticCurveTo(p[0], p[1] - 116, p[0] + 70, p[1] - 90 - (n ? 4 : 0)); c.stroke();
    });
    c.fillStyle = 'rgba(200,226,255,.6)'; c.beginPath(); c.ellipse(292, 364 + Math.min(40, (t % 7) * 9), 5, 9, 0.1, 0, 7); c.fill();
    c.restore();
  }

  // ═════════ Bakdörren ═════════
  function scenPort(c, t) {
    var i, g = c.createLinearGradient(0, VY0, 0, GY); g.addColorStop(0, '#0b101a'); g.addColorStop(1, '#222b39'); c.fillStyle = g; c.fillRect(-400, -800, 1800, GY + 800);
    if (S.blixt > 0) U.glod(c, KX - VB + 40, 320, 600, '255,196,140', 0.25 * S.blixt);
    for (i = 0; i < 7; i++) palm(c, 620 + i * 132, GY, 200 + (i * 47) % 100, '#090e10');
    c.fillStyle = '#33271a'; c.fillRect(-400, 170, 580, GY - 170); c.fillStyle = '#1e160d'; c.beginPath(); c.moveTo(-400, 96); c.lineTo(160, 96); c.lineTo(214, 186); c.lineTo(-400, 186); c.fill();
    c.strokeStyle = '#5a4a2a'; c.lineWidth = 3; c.beginPath(); for (i = 0; i < 26; i++) { c.moveTo(-400 + i * 24, 186); c.lineTo(-404 + i * 24, 198 + (i % 3) * 4); } c.stroke();
    c.fillStyle = '#e8b060'; c.fillRect(24, GY - 212, 92, 212); U.glod(c, 70, GY - 112, 340, '255,190,110', 0.38);
    c.fillStyle = '#16140f'; c.fillRect(-400, GY, 1800, 420); c.fillStyle = 'rgba(255,190,110,.09)'; c.beginPath(); c.moveTo(24, GY); c.lineTo(116, GY); c.lineTo(520, GY + 80); c.lineTo(40, GY + 80); c.fill();
    c.strokeStyle = 'rgba(160,180,210,.22)'; c.lineWidth = 2; [[640, 22], [860, 30], [300, 36]].forEach(function (p) { c.beginPath(); c.ellipse(p[0], GY + p[1], 70, 6, 0, 3.4, 6); c.stroke(); });
    var DR = { dx: -2.2, dy: -1.2, farg: '#c89a60' }, sett = S.sett ? U.mjuk(S.pt / 2.2) : 0, sida = S.sida ? U.mjuk(S.pt / 2.4) : 0, BK = GY - 12, BH = H * 0.95; if (S.sida) sett = 1;
    // de som kommer ut genom dörren. Bakre ledet först: Takeda med två barn och Bloom med ett.
    F.figur(c, 74, BK, BH, { vem: 'takeda', vand: 1, bar: 'tva', somnat: true, armN: [0.1, 1.2], armB: [0.5, 1.3], ljus: 0.6, kall: true, rim: DR });
    F.figur(c, 230, BK, BH, { vem: 'bloom', vand: 1, bar: 'famn', armN: [0.7, 1.5], armB: [0.6, 1.4], huvud: 0.06, ljus: 0.66, kall: true, rim: DR });
    // främre ledet: Gómez med den minsta, och Villalba med flickan i sin rock och fången över axlarna
    F.figur(c, 144, GY, H, { vem: 'gomez', vand: 1, bar: 'arm', barVem: 'liten', somnat: true, armN: [0.45, 1.2], armB: [0.6, 1.4], ljus: 0.78, kall: true, rim: DR });
    F.figur(c, 320, GY, H, { vem: 'fange', vand: 1, lut: 0.1, spjala: true, armN: [1.25, -0.9], ljus: 0.84, kall: true, rim: DR });
    F.figur(c, 346, GY, H, { vem: 'villalba', vand: 1, bar: 'arm', barVem: 'flickan', barRock: '#1c2030', armN: [0.45, 1.2], armB: [0.6, 1.4], ljus: 0.86, kall: true, rim: DR });
    var spel = S.B.spel === 'rojas', rx = 456 + S.rsteg * 64;
    F.figur(c, rx, GY, H, { vem: 'rojas', vand: 1, gang: spel && S.halls && S.rpaus <= 0 && S.rsteg < 1 ? S.steg : null, kliv: 0.5, armN: [0.08, 0.15], armB: [0.02, 0.15], huvud: -0.04, ljus: 0.86, kall: true, rim: DR });
    // förtruppen i två led: gevären höjda, tills de ser vem hon bär
    [[868, 1, 3], [784, 1, 2], [826, 0, 1], [742, 0, 0]].forEach(function (d) {
      var n = d[2], bak = d[1], ner = sett * (n === 0 ? 1 : 0.9), sx = d[0] + sida * (bak ? 64 : 30), V = F.kopia(F.VEM.brasilianare, n === 0 ? { epaulett: true } : {}), barhuvad = n === 1 && sett > 0.5;
      var o = { vem: V, vand: -1, armN: [U.lerp(0.68, 0.3, ner), U.lerp(1.95, 0.5, ner)], armB: [U.lerp(0.9, 0.2, ner), U.lerp(2.3, 0.5, ner)], ljus: bak ? 0.46 : 0.64, kall: true, rim: { dx: -1.8, dy: -1, farg: '#8a7450' } };
      if (barhuvad) { V.har = 'kort'; o.armN = [0.75, 1.75]; o.huvud = 0.25; }
      var q = F.figur(c, sx, bak ? BK : GY, bak ? BH : H, o);
      if (barhuvad) { c.fillStyle = '#22386a'; c.beginPath(); c.ellipse(q.hand.x - 4, q.hand.y - 2, 15, 10, 0.2, 0, 7); c.fill(); gevar(c, q.handB.x, q.handB.y, 1, -1); }
      else gevar(c, q.hand.x, q.hand.y, ner, -1);
    });
    uteRegn(c, t, 0.36);
  }

  // ═════════ Det brasilianska lägret ═════════
  function scenLager(c, t) {
    var i, g = c.createLinearGradient(0, VY0, 0, GY); g.addColorStop(0, '#0a0e16'); g.addColorStop(1, '#1c222c'); c.fillStyle = g; c.fillRect(-400, -800, 1800, GY + 800);
    c.fillStyle = '#10171a'; c.beginPath(); c.moveTo(-400, GY); for (i = 0; i <= 36; i++) c.lineTo(-400 + i * 50, 410 - 30 * Math.sin(i * 0.5) - 14 * Math.sin(i * 1.3)); c.lineTo(1400, GY); c.fill();
    c.fillStyle = '#14120e'; c.fillRect(-400, GY, 1800, 420);
    for (i = 0; i < 8; i++) { var x = -330 + i * 236; c.fillStyle = '#3c3c36'; c.beginPath(); c.moveTo(x, GY - 156); c.lineTo(x - 92, GY); c.lineTo(x + 92, GY); c.fill(); c.fillStyle = 'rgba(255,170,90,.07)'; c.beginPath(); c.moveTo(x, GY - 156); c.lineTo(x + (x < 500 ? 92 : -92), GY); c.lineTo(x, GY); c.fill(); c.fillStyle = '#16140f'; c.beginPath(); c.moveTo(x, GY - 98); c.lineTo(x - 22, GY); c.lineTo(x + 22, GY); c.fill(); }
    var fl = 0.94 + 0.06 * Math.sin(t * 8); U.glod(c, 510, GY - 30, 400 * fl, '255,170,90', 0.45); c.save(); c.translate(510, GY + 14); c.scale(1, 0.15); U.glod(c, 0, 0, 340, '255,170,90', 0.22); c.restore();
    c.fillStyle = '#2a1c10'; c.fillRect(476, GY - 12, 68, 10); c.fillStyle = '#ff9a3c'; c.beginPath(); c.moveTo(486, GY - 12); c.quadraticCurveTo(510 + Math.sin(t * 7) * 7, GY - 92 - Math.sin(t * 11) * 6, 534, GY - 12); c.fill(); c.fillStyle = '#ffe08a'; c.beginPath(); c.moveTo(499, GY - 12); c.quadraticCurveTo(510 + Math.sin(t * 9) * 3, GY - 52, 521, GY - 12); c.fill();
    // kaptenen på en låda, sergeanten som gör honnör och de andra i givakt bakom honom
    var EL = { dx: 2.2, dy: -1.2, farg: '#e8a060' }, EL2 = { dx: -2.2, dy: -1.2, farg: '#e8a060' };
    c.fillStyle = '#2a2018'; c.fillRect(296, GY - 74, 84, 74); c.fillStyle = '#3a2c20'; c.fillRect(296, GY - 74, 84, 5);
    F.figur(c, 318, GY - 74, H, { vem: F.kopia(F.VEM.brasilianare, { epaulett: true }), vand: 1, sitter: true, golv: 74, armN: [0.7, 1.3], armB: [0.3, 1.2], rim: EL });
    [712, 786, 860].forEach(function (x2, n) { F.figur(c, x2, GY - 12, H * 0.95, { vem: 'brasilianare', vand: -1, armN: [0.02, 0.12], armB: [0.02, 0.12], ljus: 0.62 - n * 0.08, rim: EL2 }); });
    F.figur(c, 640, GY, H, { vem: F.kopia(F.VEM.brasilianare, { epaulett: true }), vand: -1, armN: [2.05, 2.05], armB: [0.02, 0.12], ljus: 0.95, rim: EL2 });
    uteRegn(c, t, 0.14);
  }
  var SCEN = { sal: scenSal, tom: scenSal, band: scenBand, vag: scenVag, kok: scenKok, ogon: scenOgon, port: scenPort, lager: scenLager };

  function rita(m, c) {
    var B = S.B, t = m.t; c.fillStyle = '#0c0806'; c.fillRect(0, 0, m.B, m.H); if (!B) return;
    kamera(m);
    c.save(); c.translate(ox, oy); c.scale(sk, sk); SCEN[B.scen](c, t); c.restore();
    var vg = c.createRadialGradient(m.B / 2, m.H * 0.46, Math.min(m.B, m.H) * 0.34, m.B / 2, m.H * 0.46, Math.max(m.B, m.H) * 0.82); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.6)'); c.fillStyle = vg; c.fillRect(0, 0, m.B, m.H);
    if (S.scenT < 0.9) { c.fillStyle = 'rgba(8,6,4,' + (1 - S.scenT / 0.9) + ')'; c.fillRect(0, 0, m.B, m.H); }
    // texterna som svävar förbi på bakvägen
    if (S.flyt.length) { c.textAlign = 'center'; c.font = 'italic ' + (m.B < 600 ? 16 : 19) + 'px Georgia, serif'; var yy = 78, bred = Math.min(m.B - 28, 660), rh = m.B < 600 ? 22 : 26;
      S.flyt.forEach(function (f) { var a = U.klam(Math.min(f.t / 0.7, (f.T - f.t) / 1.2), 0, 1), ord = f.s.split(' '), rader = [], nu = ''; ord.forEach(function (o) { if (nu && c.measureText(nu + ' ' + o).width > bred) { rader.push(nu); nu = o; } else nu = nu ? nu + ' ' + o : o; }); rader.push(nu);
        c.globalAlpha = a; rader.forEach(function (r) { c.strokeStyle = 'rgba(6,8,12,.9)'; c.lineWidth = 4; c.lineJoin = 'round'; c.strokeText(r, m.B / 2, yy); c.fillStyle = '#f2ead4'; c.fillText(r, m.B / 2, yy); yy += rh; }); yy += 10; c.globalAlpha = 1; }); }
    if (B.spel === 'famn') { var k = U.klam(S.famnT / FAMN, 0, 1); c.lineWidth = 2.5; c.strokeStyle = 'rgba(240,212,138,.16)'; c.beginPath(); c.arc(m.B / 2, 74, 13, 0, 7); c.stroke(); c.strokeStyle = 'rgba(240,212,138,' + (S.halls ? 0.6 : 0.3) + ')'; c.beginPath(); c.arc(m.B / 2, 74, 13, -1.571, -1.571 + 6.2832 * k); c.stroke(); }
  }

  var def = {
    id: 'sjukhuset', titel: 'El hospital de Piribebuy', igen: false,
    intro: ['Piribebuy, agosto de 1869. La ciudad no resiste un día más, y en el hospital hay cientos de heridos y enfermos. Doña Isabel ha pedido a algunos que puedan cargar.', 'Aquí no hay ningún combate que ganar y nada que contar. Tómate el tiempo que haga falta.'],
    hjalp: [(PEK ? 'Toca' : 'Haz clic en') + ' el cuadro de texto, o cualquier parte de la imagen, para seguir.' + (PEK ? '' : ' También sirve la barra espaciadora.'), 'Cuando tengas que hacer algo tú, se lee en dorado debajo de la imagen.', 'Puedes salir cuando quieras. El juego recuerda en qué parte estabas.'],
    init: function (m) {
      M = m; nytt(); matt(m);
      m.under.onclick = function (ev) { m.ljud.start(); var b = ev.target.closest('[data-a]'); if (!b || m.paus) return; if (b.getAttribute('data-a') === 'vidare') vidare(); else if (b.getAttribute('data-a') === 'knapp' && S.B && S.B.spel === 'hand') { m.ljud.brus(0.18, 500, 0.8, 0.04, 0, 'lowpass'); nasta(); } };
      m.under.onkeydown = function (ev) { if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.getAttribute && ev.target.getAttribute('data-a') === 'vidare') { ev.preventDefault(); ev.stopPropagation(); vidare(); } };
    },
    storlek: matt,
    stang: function () { tystna(); },
    borja: function (m) {
      var sp = S.sparaPa ? sparat() : null;
      if (sp) m.kort('<h2>¿Continuar?</h2><p>La última vez llegaste a ' + e(DELNAMN[sp.del]) + '.</p>', [['Continuar ahí', function () { m.fortsatt(); hoppa(sp); }, 'gron'], ['Empezar desde el principio', function () { glom(); m.fortsatt(); nasta(); }]]);
      else nasta();
    },
    steg: function (m, dt) { steg(m, dt); if (!m.ljud.pa && FT.Tal && FT.Tal.spelar()) tystna(); },
    rita: rita,
    ner: function (m, p) {
      var B = S.B; if (!B) return; var w = tillV(p); S.halls = true;
      if (B.spel === 'val') {
        if (w.x < 418 || w.x > 652 || w.y < GY - 250 || w.y > GY + 10) return;
        var val = w.x < 500 ? 'pojke' : w.x < 572 ? 'tyst' : 'liten';
        if (val === 'liten') { if (!S.liten) { S.liten = true; S.mellan = 'liten'; sag('liten'); ruta(); } return; }
        S.forst = val; S.tystForst = val === 'tyst'; nasta();
      } else if (B.spel === 'band') { if (S.band) S.band.forra = null; bandDra(w.x, w.y); }
      else if (B.rader) vidare();
    },
    dra: function (m, p, nere) { if (nere && S.B && S.B.spel === 'band') { var w = tillV(p); bandDra(w.x, w.y); } },
    upp: function () { if (!S) return; S.halls = false; if (S.band) { S.band.forra = null; S.band.px = null; } },
    tangent: function (m, k, ner) {
      if (k !== ' ' && k !== 'Enter') return; var B = S.B; if (!B) return;
      if (!ner) { S.halls = false; return; } S.halls = true;
      if (B.rader) vidare(); else if (B.spel === 'hand') nasta(); else if (B.spel === 'band' && S.band && !S.band.klar) { S.band.sum = 1; S.band.vikt = 1; laggVarv(S.band); }
      else if (B.spel === 'val') { S.forst = 'tyst'; S.tystForst = true; nasta(); }
    }
  };
  var sc = Mo.scen(def, opt);
  if (Mo.TEST && Mo._test) { Mo._test.S = function () { return S; }; Mo._test.vidare = vidare; Mo._test.nasta = nasta; Mo._test.bandDra = bandDra; Mo._test.manus = function () { return slag; }; Mo._test.tillS = function (x, y) { return { x: x * sk + ox, y: y * sk + oy }; }; Mo._test.matt = function () { return { sk: sk, ox: ox, oy: oy, VB: VB, VY0: VY0, KX: KX }; }; Mo._test.BAND = { x: BX, y: BL, rx: BRX, ry: BRY }; Mo._test.hoppa = function (del) { hoppa({ del: del, forst: 'tyst', tystForst: true }); }; }
  return sc;
};
})();
