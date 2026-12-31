/* === PULSEN (pulsen.js) ===
   En liten motor som i det tysta försöker förstå hur spelaren helst vill vinna kriget:
   med Svärdet (slag och vapen), vid Bordet (diplomati och handel) eller genom Folket
   (folkets stöd, sjukvård, bröd och till slut demokrati). Den frågar aldrig rakt ut.

   Så fungerar den:
   - Sidorna skickar signaler när spelaren gör frivilliga val (Pulsen.signal('invasion')).
     Varje signal lägger vikt på en eller flera av de tre mätarna.
   - Pulsen.steg('januari 1865') markerar ett ögonblick: en ny månad eller ett avslutat slag.
     För varje steg bleknar gamla signaler (minnet halveras på drygt tre steg), så motorn
     kan ändra sig när spelaren byter stil.
   - Besökare (pulsen_besok.js) knackar på i lugna lägen. De flesta kommer från den väg
     motorn tror mest på, men var fjärde besökare kommer från den väg den tror minst på.
     Annars kunde den aldrig upptäcka att den gissat fel.
   - Pulsen ändrar vad som erbjuds, aldrig reglerna. Ingen väg till seger blir svårare.
   - Allt sparas i localStorage under nyckeln paraguay_pulsen_v1 och delas av alla sidor.
   - I slutet berättar Pulsen.avslojande() vad spelet trodde om spelaren, och när det ändrade sig.

   Ren logik utan DOM, så den kan provköras i Node (test/pulsen_test.js). */
(function (root) {
'use strict';

var AXLAR = ['svard', 'bordet', 'folket'];
var NAMN = { svard: 'La Espada', bordet: 'La Mesa', folket: 'El Pueblo' };
var ROLL = { svard: 'un general', bordet: 'un diplomático', folket: 'la voz del pueblo' };
var VANDNING = {
  svard: 'empezaste a construir cañones y a dibujar pinzas en la arena',
  bordet: 'empezaste a escribir cartas y a servirles mate a los enviados',
  folket: 'empezaste a escuchar a estudiantes, campesinos e impresores'
};
var K = {
  DECAY: 0.82,        // hur mycket av minnet som finns kvar efter ett steg
  PRIOR: 1.5,         // startvikt per mätare, så att några få signaler inte avgör allt
  LEDGRANS: 2.5,      // så mycket samlad vikt som krävs innan motorn vågar tro något
  MARGINAL: 0.10,     // så mycket före tvåan ledaren måste ligga
  UTFORSK: 0.25,      // andel besök från den väg motorn tror minst på
  MELLAN: 3,          // minst så många steg mellan två besök
  CHANS: 0.65,        // chans att någon faktiskt knackar på när det är dags
  JA: 1.6,            // att ta emot en besökare
  NEJ: -0.6,          // att be en besökare komma tillbaka senare
  NEJ_IGEN: 6,        // steg innan en avvisad besökare kan komma tillbaka
  NEJ_MAX: 2,         // efter så många nej kommer besökaren inte mer
  MAXHIST: 40
};
// Signalerna och hur mycket de väger på varje mätare
var SIGNAL = {
  // Fälttåget
  slag_start: { svard: 0.4 }, slag_klart: { svard: 0.6 }, slag_omspel: { svard: 1.4 }, niva_svar: { svard: 0.5 },
  marsch: { svard: 0.3, folket: 0.3 }, jakt: { folket: 0.4 }, tork: { folket: 0.7 },
  maskin: { svard: 0.3 }, resa: { svard: 0.4 }, sjoslag: { svard: 0.7 },
  // Storkartan
  invasion: { svard: 1.2 }, befasta: { svard: 0.4 }, forstarka: { svard: 0.4 },
  // Diplomatin
  samtal: { bordet: 0.9 }, samtal_val: { bordet: 0.5 }, gava: { bordet: 0.7 }, fordrag: { bordet: 1.6 }, handel: { bordet: 0.3 },
  vapenkop: { svard: 0.7 }, urquiza: { bordet: 0.6 }, uppror: { bordet: 0.3, svard: 0.4 }, stammar: { svard: 0.5, folket: 0.2 },
  dipl_tid: { bordet: 0.25 },
  // Teknologi och industri
  tek_krig: { svard: 1.0 }, tek_folk: { folket: 1.0 }, tek_stat: { bordet: 0.6, svard: 0.2 }, tek_hybrid: { bordet: 0.7 },
  bygg_krig: { svard: 0.5 }, bygg_folk: { folket: 0.6 }, bygg_stat: { bordet: 0.4 },
  // Elituppdragen
  elit: { svard: 0.7 }
};
// Teknologikategorier i data_teknologi.js → signal
var TEK = { infantry: 'tek_krig', artillery: 'tek_krig', naval: 'tek_krig', command: 'tek_krig', training: 'tek_krig',
  field_medicine: 'tek_folk', agriculture: 'tek_folk', industry: 'tek_stat', logistics: 'tek_stat', hybrid: 'tek_hybrid' };

function tom() {
  return { v: 1, moment: 0, evMoment: 0, ev: { svard: 0, bordet: 0, folket: 0 }, ledare: null, tro: null, etikett: '',
    hist: [], senaste: [], besok: { sist: -99, antal: 0, ja: 0, nej: 0, per: {} },
    vag: { svard: [], bordet: [], folket: [] }, ko: [], brev: { brutet: false, brutetMoment: null }, slut: {} };
}

function minneLagring(nyckel) {
  var ls = null;
  try { if (typeof localStorage !== 'undefined') { localStorage.setItem('__pulsen_prov', '1'); localStorage.removeItem('__pulsen_prov'); ls = localStorage; } } catch (e) { ls = null; }
  var minne = {};
  return {
    las: function () { try { var t = ls ? ls.getItem(nyckel) : minne[nyckel]; return t ? JSON.parse(t) : null; } catch (e) { return null; } },
    skriv: function (d) { var t = JSON.stringify(d); try { if (ls) ls.setItem(nyckel, t); else minne[nyckel] = t; } catch (e) { minne[nyckel] = t; } },
    radera: function () { try { if (ls) ls.removeItem(nyckel); } catch (e) {} delete minne[nyckel]; }
  };
}

function skapa(opt) {
  opt = opt || {};
  var lagring = opt.lagring || minneLagring(opt.nyckel || 'paraguay_pulsen_v1');
  var slump = opt.rng || Math.random;
  var S = lagring.las();
  if (!S || S.v !== 1) S = tom();
  var P = { AXLAR: AXLAR, NAMN: NAMN, SIGNAL: SIGNAL, TEK: TEK, K: K };

  function spara() { lagring.skriv(S); }
  function blekna() {
    var d = S.moment - S.evMoment;
    if (d > 0) { var f = Math.pow(K.DECAY, d); AXLAR.forEach(function (a) { S.ev[a] *= f; }); S.evMoment = S.moment; }
  }
  function lage() {
    blekna();
    var sum = 0, p = {}, tot = 0;
    AXLAR.forEach(function (a) { sum += S.ev[a] + K.PRIOR; tot += S.ev[a]; });
    AXLAR.forEach(function (a) { p[a] = (S.ev[a] + K.PRIOR) / sum; });
    var ord = AXLAR.slice().sort(function (x, y) { return p[y] - p[x]; });
    var ledare = tot >= K.LEDGRANS && p[ord[0]] - p[ord[1]] >= K.MARGINAL ? ord[0] : null;
    return { p: p, ev: Object.assign({}, S.ev), total: tot, ordning: ord, ledare: ledare, saker: Math.min(1, tot / 8) * (p[ord[0]] - p[ord[1]]) / 0.5 };
  }
  function lagg(axel, v, kalla) {
    blekna();
    S.ev[axel] = Math.max(0, S.ev[axel] + v);
    S.senaste.unshift({ m: S.moment, a: axel, v: Math.round(v * 100) / 100, k: kalla || '' });
    if (S.senaste.length > 30) S.senaste.length = 30;
  }
  function uppdateraTro() {
    var L = lage().ledare;
    S.ledare = L;
    if (L && L !== S.tro) {
      S.hist.push({ m: S.moment, et: S.etikett || ('pasos ' + S.moment), prep: S.prep || 'vid', fran: S.tro, till: L });
      if (S.hist.length > K.MAXHIST) S.hist.shift();
      S.tro = L;
    }
  }

  // En namngiven signal, t.ex. Pulsen.signal('invasion'). opt.styrka skalar vikten.
  P.signal = function (namn, o) {
    var w = SIGNAL[namn]; if (!w) return false;
    var s = (o && o.styrka != null) ? o.styrka : 1;
    for (var a in w) lagg(a, w[a] * s, namn);
    spara();
    return true;
  };
  // En teknologi- eller byggnadskategori, t.ex. Pulsen.teknologi('field_medicine')
  P.teknologi = function (kategori) { return P.signal(TEK[kategori] || 'tek_stat'); };
  P.byggnad = function (kategori) { return P.signal(kategori === 'agriculture' ? 'bygg_folk' : (kategori === 'industry' || kategori === 'factories') ? 'bygg_krig' : 'bygg_stat'); };
  // Direkt vikt på en mätare
  P.axel = function (axel, v, kalla) { if (AXLAR.indexOf(axel) < 0) return; lagg(axel, v, kalla); spara(); };
  // Ett ögonblick har passerat (ny månad, avslutat slag). etikett används i avslöjandet.
  // prep är prepositionen som passar etiketten i avslöjandet: 'vid Curupayty', 'i mars 1866', 'under marschen'.
  P.steg = function (etikett, prep) {
    S.moment++;
    if (etikett) { S.etikett = etikett; S.prep = prep || (/^(januari|februari|mars|april|maj|juni|juli|augusti|september|oktober|november|december) /.test(etikett) ? 'i' : 'vid'); }
    uppdateraTro();
    spara();
    return S.moment;
  };
  P.lage = lage;
  P.moment = function () { return S.moment; };

  // Vilken väg nästa besökare kommer från
  P.valjAxel = function (rng) {
    rng = rng || slump;
    var l = lage(), w;
    if (l.ledare && rng() < K.UTFORSK) return l.ordning[2];
    w = AXLAR.map(function (a) { return l.ledare ? l.p[a] * l.p[a] : l.p[a]; });
    var sum = w[0] + w[1] + w[2], r = rng() * sum;
    for (var i = 0; i < 3; i++) { r -= w[i]; if (r <= 0) return AXLAR[i]; }
    return AXLAR[2];
  };
  // Är det dags för ett besök nu?
  P.dags = function (rng) {
    rng = rng || slump;
    if (S.moment < 2 || S.moment - S.besok.sist < K.MELLAN) return false;
    return rng() < K.CHANS;
  };
  function per(id) { return S.besok.per[id] || (S.besok.per[id] = { ja: false, nej: 0, nejM: null, visad: 0 }); }
  P.kanKomma = function (b) {
    var x = S.besok.per[b.id];
    if (x && (x.ja || x.nej >= K.NEJ_MAX || (x.nejM != null && S.moment - x.nejM < K.NEJ_IGEN))) return false;
    return !b.krav || b.krav(P);
  };
  // Väljer en besökare ur katalogen (en lista). Ger null om ingen kan komma.
  P.valjBesok = function (katalog, rng) {
    rng = rng || slump;
    var axel = P.valjAxel(rng), l = lage();
    var mojliga = katalog.filter(P.kanKomma);
    if (!mojliga.length) return null;
    var pa = mojliga.filter(function (b) { return b.axel === axel; });
    if (pa.length) return pa[0];
    // ingen kvar på den vägen: ta den väg som ligger närmast i tro
    for (var i = 0; i < 3; i++) { var a = l.ordning[i]; pa = mojliga.filter(function (b) { return b.axel === a; }); if (pa.length) return pa[0]; }
    return mojliga[0];
  };
  P.visat = function (b) { S.besok.sist = S.moment; S.besok.antal++; per(b.id).visad++; spara(); };
  // Spelaren svarar. ja = tar emot. Utfallen läggs i kön och/eller i vägarna.
  P.svara = function (b, ja) {
    var x = per(b.id);
    if (x.ja) return;
    if (ja) {
      x.ja = true; S.besok.ja++;
      lagg(b.axel, K.JA, 'besok_ja:' + b.id);
      var steg = b.steg || b.id;
      if (S.vag[b.axel].indexOf(steg) < 0) S.vag[b.axel].push(steg);
      (b.utfall || []).forEach(function (u) { S.ko.push(Object.assign({ fran: b.namn }, u)); });
    } else {
      x.nej++; x.nejM = S.moment; S.besok.nej++;
      lagg(b.axel, K.NEJ, 'besok_nej:' + b.id);
    }
    uppdateraTro();
    spara();
  };
  P.harSteg = function (axel, steg) { return S.vag[axel].indexOf(steg) >= 0; };
  P.antalSteg = function (axel) { return S.vag[axel].length; };
  P.mott = function (id) { var x = S.besok.per[id]; return !!(x && x.ja); };

  // Kön av utfall som gäller storkartans spelläge (GameState). Körs på sidor som har state.js.
  P.koa = function (u) { S.ko.push(u); spara(); };
  P.ko = function () { return S.ko.slice(); };
  P.tillampa = function (GS) {
    if (!GS || !GS.data || !S.ko.length) return [];
    var d = GS.data, texter = [], kvar = [];
    S.ko.forEach(function (u) {
      var t = null;
      if (u.typ === 'relation' && d.diplomacy && d.diplomacy[u.land]) {
        var r = d.diplomacy[u.land]; r.relation = Math.max(0, Math.min(100, (r.relation || 0) + u.v));
        t = (u.fran ? u.fran + ': ' : '') + 'la relación con ' + r.name + ' ' + (u.v >= 0 ? '+' : '') + u.v + '.';
      } else if (u.typ === 'resurs' && d.resources && d.resources[u.nyckel] != null) {
        d.resources[u.nyckel] += u.v;
        t = (u.fran ? u.fran + ': ' : '') + (u.text || (u.nyckel + ' +' + u.v)) + '.';
      } else if (u.typ === 'fort' && d.provinces && d.provinces[u.prov]) {
        d.provinces[u.prov].fort += u.v;
        t = (u.fran ? u.fran + ': ' : '') + 'las fortificaciones de ' + d.provinces[u.prov].name + ' reforzadas al nivel ' + d.provinces[u.prov].fort + '.';
      } else if (u.typ === 'hemlig' && d.covert && u.nyckel in d.covert) {
        d.covert[u.nyckel] = typeof d.covert[u.nyckel] === 'number' ? d.covert[u.nyckel] + u.v : u.v;
        t = (u.fran ? u.fran + ': ' : '') + (u.text || u.nyckel) + '.';
      } else if (u.typ === 'relation' || u.typ === 'resurs' || u.typ === 'fort' || u.typ === 'hemlig') {
        return;          // finns inte i det här spelläget, släpp det
      } else { kvar.push(u); return; }
      if (t) texter.push(t);
    });
    S.ko = kvar;
    spara();
    if (texter.length && GS.addLog) texter.forEach(function (t) { GS.addLog(t); });
    else if (GS.save) GS.save();
    return texter;
  };

  // Det som påverkar slagen i fälttåget
  P.doktriner = function () {
    var v = S.vag.svard;
    return { knip: v.indexOf('knip') >= 0, natt: v.indexOf('natt') >= 0, spaning: v.indexOf('spaning') >= 0, folk: S.vag.folket.length };
  };

  // Det förseglade brevet och sluten
  P.brev = function () { return Object.assign({}, S.brev); };
  P.brytBrev = function () { if (!S.brev.brutet) { S.brev.brutet = true; S.brev.brutetMoment = S.moment; S.brev.etikett = S.etikett; S.brev.prep = S.prep; spara(); } };
  P.slut = function (typ) { S.slut[typ] = (S.slut[typ] || 0) + 1; S.brev.krigetSlut = true; spara(); };
  P.slutSett = function () { return Object.assign({}, S.slut); };

  // Avslöjandet: vad spelet trodde och när det ändrade sig. Ger en lista med stycken.
  P.avslojande = function () {
    var l = lage(), ut = [], h = S.hist;
    function pct(a) { return Math.round(l.p[a] * 100); }
    if (!h.length) {
      ut.push('Lograste ser un enigma hasta el final. El juego lo adivinó todo y nunca te entendió, lo que ya es una especie de victoria.');
    } else {
      ut.push((h[0].m <= 2 || !h[0].et ? 'Desde el principio' : 'Ya en ' + (h[0].prep || 'vid') + ' ' + h[0].et) + ' creímos que eras ' + ROLL[h[0].till] + '.');
      for (var i = 1; i < h.length; i++) {
        ut.push('Eso creímos hasta ' + h[i].et + '. Luego ' + VANDNING[h[i].till] + ', y tuvimos que pensarlo otra vez. Ahora eras ' + ROLL[h[i].till] + '.');
      }
      if (h.length === 1) ut.push('Nunca tuvimos que cambiar de idea. O eres muy coherente, o jugaste con nosotros.');
      else if (h.length >= 4) ut.push('Cambiamos de idea ' + (h.length - 1) + ' veces. Eres más difícil de leer que un mensaje cifrado de Buenos Aires.');
    }
    ut.push('Al final: la Espada ' + pct('svard') + ' %, la Mesa ' + pct('bordet') + ' %, el Pueblo ' + pct('folket') + ' %.');
    var b = S.besok;
    if (b.antal) {
      var t = 'Recibiste a ' + (b.ja === 0 ? 'ninguno de los que llamaron a la puerta' : b.ja + ' visitantes') + (b.nej ? ' y le pediste a ' + b.nej + ' que volviera más tarde.' : ' y no rechazaste a ninguno.');
      var tva = Object.keys(b.per).filter(function (id) { return b.per[id].nej >= 2 && !b.per[id].ja; });
      if (tva.length) t += ' ' + (tva.length === 1 ? 'Uno de ellos' : tva.length + ' de ellos') + ' vino dos veces y se fue las dos con las manos vacías.';
      ut.push(t);
    }
    if (S.brev.brutet && !S.brev.krigetSlut) ut.push('Y rompiste el sello antes de tiempo, ' + (S.brev.etikett ? 'ya ' + (S.brev.prep || 'vid') + ' ' + S.brev.etikett : 'en plena guerra') + '. Eso también dice algo de ti.');
    return ut;
  };

  P.data = function () { return JSON.parse(JSON.stringify(S)); };
  P.nollstall = function () { S = tom(); spara(); };
  return P;
}

var Pulsen = skapa();
Pulsen.skapa = skapa;
root.Pulsen = Pulsen;
if (typeof module !== 'undefined' && module.exports) module.exports = Pulsen;
})(typeof window !== 'undefined' ? window : globalThis);
