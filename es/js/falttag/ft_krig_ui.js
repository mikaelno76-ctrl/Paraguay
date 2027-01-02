/* Fälttåget – krigsskärmen (ft_krig_ui.js). Visar var i kriget spelaren står och det enda
   som ska göras härnäst, enligt trädet i ft_krig.js:

   - Kartan (ft_lagekarta.js) fyller skärmen och visar var trupperna stod. Spelaren ser den
     först, och sedan kommer uppdraget upp som en ruta ovanpå. Resten ligger i högkvarteret.
   - Nu-kortet (rutan): en scen, ett vägval, ett slag eller moment att spela, eller en skiss som
     avgörs genom att välja utfall.
   - Uppdrag knackar på (samma ruta som Pulsens besökare).
   - Sparat (teknik, diplomati, folkets stöd) och läget.
   - Vägen hit, hela trädet, fritt spel och det som är oklart.
   - Slutskärmen när en dörr öppnas.

   Slagen, marschen och Riachuelo rapporterar sitt betyg hit (FT.KrigUI.rapport), och när
   spelaren är tillbaka på krigsskärmen går kriget vidare åt det håll betyget pekar.
   Tillståndet sparas i localStorage under falttag_krig_v1 (inte i testläge). */
(function () {
'use strict';
var FT = window.FT, K = FT.Krig, U = FT.KrigUI = {};
function $(id) { return document.getElementById(id); }
var q = location.search, TEST = /[?&]test=1/.test(q);
// Hela spelet (GitHub) har fler sidor: teknologi, diplomati, 3D-uppdrag. Artefakten är bara den här sidan.
var HELA = /falttag\.html$/.test(location.pathname) && !/[?&]ensam=1/.test(q);
var NYCKEL = 'falttag_krig_v1', SETTNYCKEL = 'falttag_krig_slut', GSNYCKEL = 'PARAGUAY_CAMPAIGN_1864';
var S = null, sett = {}, klarat = {}, extTest = null, samtal = null, hoppar = false, visarSlut = false, mellan = null;
var KLARATNYCKEL = 'falttag_klarat_v1';

function las(nyckel) { if (TEST) return null; try { return JSON.parse(localStorage.getItem(nyckel)); } catch (e) { return null; } }
var frilage = false;      // kartan visas för en nod som spelaren inte står på (direktlänken ?moment=karta): då sparas ingenting
function skriv(nyckel, v) { if (TEST || frilage) return; try { localStorage.setItem(nyckel, JSON.stringify(v)); } catch (e) {} }
function spara() { skriv(NYCKEL, S); }
(function () {
  var s = las(NYCKEL);
  S = s && s.v === 1 && K.nod(s.pos) ? s : K.nytt();
  K.laga(S);
  sett = las(SETTNYCKEL) || {};
  klarat = las(KLARATNYCKEL) || {};
})();

// Det som kommer utifrån: Pulsens steg, forskning och fördrag
var KRIGSTEK = { infantry: 1, artillery: 1, naval: 1, command: 1, training: 1 }, FOLKTEK = { field_medicine: 1, agriculture: 1 };
var BASTEK = { flintlock_muskets: 1, smoothbore_foundry: 1, optical_telegraph: 1, river_steamers: 1, state_estancias: 1 };
function gs() { return window.GameState && GameState.data ? GameState.data : null; }
function ext() {
  var e = { svard: 0, bordet: 0, folket: 0, ordning: [], tekKrig: 0, tekFolk: 0, fordrag: 0, bolivia: false };
  if (window.Pulsen) {
    e.svard = Pulsen.antalSteg('svard'); e.bordet = Pulsen.antalSteg('bordet'); e.folket = Pulsen.antalSteg('folket');
    e.ordning = Pulsen.lage().ordning;
    if (Pulsen.harSteg('bordet', 'santacruz') && Pulsen.harSteg('bordet', 'kongressen')) e.bolivia = true;
  }
  var d = gs(), kat = window.DataTeknologi && DataTeknologi.catalog;
  if (d) {
    (d.unlockedTechs || []).forEach(function (id) { if (BASTEK[id] || !kat || !kat[id]) return; var c = kat[id].category; if (KRIGSTEK[c]) e.tekKrig++; else if (FOLKTEK[c]) e.tekFolk++; });
    e.allierade = {}; ['bolivia', 'chile', 'peru', 'ecuador'].forEach(function (l) { if (d.diplomacy && d.diplomacy[l] && d.diplomacy[l].treaty) { e.fordrag++; e.allierade[l] = true; } });
    if (d.diplomacy && d.diplomacy.bolivia && d.diplomacy.bolivia.treaty) e.bolivia = true;
  }
  // Alla fyra små länderna bakom sig: fyra fördrag (hela spelet) eller alla fyra sändebuden mottagna (Pulsen)
  e.allaFyra = e.fordrag >= 4 || !!(window.Pulsen && ['lima', 'santacruz', 'quito', 'santiago'].every(function (b) { return Pulsen.harSteg('bordet', b); }));
  if (extTest) for (var k in extTest) e[k] = extTest[k];
  return e;
}
function pulsPa() { return !frilage && window.Pulsen && window.PulsenUI && PulsenUI.pa; }
function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
function marken(n) {
  var st = K.status(n), h = '';
  if (n.hyp) h += '<span class="kr-marke kr-hyp">y si…</span>';
  if (st === 'skiss') h += '<span class="kr-marke kr-skiss">boceto</span>';
  if (st === 'utkast') h += '<span class="kr-marke kr-utkast">borrador</span>';
  return h;
}
function oklartRad(t) { return t ? '<div class="kr-oklart"><b>Sin definir:</b> ' + esc(t) + '</div>' : ''; }

// ═════════ Tiden går (bara i hela spelet): forskning och inkomster följer krigets datum ═════════
function tid(n) {
  var G = window.GameState; if (!HELA || TEST || frilage || !G || !G.data || !n || !n.ym) return;
  var d = G.data.date, vakt = 0;
  try { while ((d.year < n.ym[0] || (d.year === n.ym[0] && d.month < n.ym[1])) && vakt++ < 14) G.nextTurn(); } catch (e) {}
}

// ═════════ Kriget går vidare ═════════
function efterSteg(nod, spelad) {
  if (pulsPa() && !spelad) {
    Pulsen.steg(K.manad(nod) || K.info(nod.id).namn, 'en');
  }
  if (S.slut) slutNatt(); else tid(K.nu(S));
  samtal = null; hoppar = false;
  spara();
}
function slutNatt() {
  if (S.slut.raknad) return;
  S.slut.raknad = true;
  sett[S.slut.typ] = (sett[S.slut.typ] || 0) + 1; skriv(SETTNYCKEL, sett);
  if (window.Pulsen && !TEST && !frilage) Pulsen.slut(S.slut.typ);
}
function upp() { var e = $('kr-rutinne'); if (e) e.scrollTop = 0; try { window.scrollTo(0, 0); } catch (x) {} }
function minns(nod, grad) {
  if (!grad || grad === 'nederlag') return;
  var k = nod.spel && nod.spel !== 'slag' ? nod.spel : nod.id;
  if (!klarat[k] || K.RANG[grad] > K.RANG[klarat[k]]) { klarat[k] = grad; skriv(KLARATNYCKEL, klarat); }
}
function avgor(grad, spelad) {
  var nod = K.nu(S); kvarFore = S.kvar0 || K.kvar(S);
  K.avgor(S, grad, ext());
  efterSteg(nod, spelad);
  mellanEfter(nod, grad);
  rita(); upp();
  if (S.slut) setTimeout(function () { U.visaSlut(); }, TEST ? 0 : 500);
  else if (mellan) setTimeout(mellanTal, 500);      // berättaren läser, om raderna är inspelade
  else setTimeout(knacka, TEST ? 0 : 500, true);
}
// Ett spelat moment rapporterar sitt betyg (anropas från ft_ui.js, marschen och sjöslaget)
U.rapport = function (id, grad) { var ok = K.rapport(S, id, grad); if (ok) spara(); return ok; };
U.arNu = function (id) { return !S.slut && S.pos === id; };
U.vantar = function () { return K.vantar(S); };
// Läget ger fler eller färre prestige i slaget som står på tur
U.bonus = function (id) { return U.arNu(id) ? K.PRESTIGE_PER_LAGE * S.lage + 4 * S.mot.egen + K.INSATS_PRESTIGE * K.insatsNu(S) + ((ext().allierade || {}).chile ? K.CHILE_PRESTIGE : 0) : 0; };
U.ettForsok = function (id) { return U.arNu(id) && K.ettForsok(K.nod(id)); };
U.evak = function () { return !!(S && S.flag && S.flag.evak); };      // evakueringen, lärd i lägret med febrarna
U.slagAndring = function (id) { return S && U.arNu(id) ? K.slagAndring(S, id) : { bort: [], till: [], senare: [], strand: false, terr: [], rader: [] }; };
U.mot = function (id) { return id == null || U.arNu(id) ? { egen: S.mot.egen, fiende: S.mot.fiende, tunn: S.tunn } : { egen: 0, fiende: 0, tunn: 0 }; };
U.data = function (id, data) { var ok = K.momData(S, id, data); if (ok) spara(); return ok; };
U.lageRad = function (id) {
  if (!U.arNu(id)) return '';
  var b = K.PRESTIGE_PER_LAGE * S.lage, t = [];
  if (S.lage) t.push('La situación es ' + K.lageText(S.lage) + ': empiezas la batalla con ' + Math.abs(b) + (b > 0 ? ' extra' : ' menos') + ' de prestigio.');
  if (S.mot.egen) t.push('Motivación propia +' + S.mot.egen + ': ' + 4 * S.mot.egen + ' de prestigio extra.');
  if (S.mot.fiende) t.push('Motivación del enemigo ' + S.mot.fiende + ': su fuego acierta menos.');
  if (S.tunn) t.push('El cólera ha raleado las filas enemigas: son menos en esta batalla.');
  if ((ext().allierade || {}).chile) t.push('Armas a través de los Andes desde Chile: ' + K.CHILE_PRESTIGE + ' de prestigio extra.');
  U.slagAndring(id).rader.forEach(function (r) { t.push(r); });
  var ins = K.insatsNu(S); if (ins) t.push('Has puesto ' + ins + ' puntos guardados en la batalla: ' + K.INSATS_PRESTIGE * ins + ' de prestigio extra.');
  return t.join(' ');
};

// ═════════ Det som finns kvar ═════════
// Mätaren (K.kvar) med vagntåget (ft_kvar.js). Den står i högkvarteret från början, på kortet för vändpunkten, efter slag där något räddades och i slutet.
function bredd() { var e = $('s-kampanj'); return e ? e.clientWidth : 0; }
function kvarRemsa() { var k = K.kvar(S); return '<div class="kv-remsa">Lo que queda: ' + Object.keys(K.KVARRAD).map(function (r) { return K.KVARRAD[r].toLowerCase() + ' <b>' + k[r] + '</b>'; }).join(' · ') + '</div>'; }
function kvarBlock() {
  var k = K.kvar(S); if (!FT.Kvar) return '';
  return '<div class="kr-kvar"><div class="kr-etik" style="margin-top:12px">Lo que queda</div>' + FT.Kvar.ruta(k) + '<p class="kr-ej">' + (K.vant(S) ? 'La guerra ya no se puede ganar. Ahora lo que cuenta es esto.' : 'Si la guerra va mal, esto es lo que cuenta al final. Puede crecer, pero nunca disminuir.') + '</p>' + (k.lista.length ? '<details class="kr-forkl"><summary>Esto es lo que has puesto a salvo</summary>' + FT.Kvar.lista(k) + '</details>' : '') + '</div>';
}
function kvarNytt(fore) { var g = {}, ny = {}, n = 0; fore.lista.forEach(function (x) { g[x.id] = x.n; }); K.kvar(S).lista.forEach(function (x) { var d = x.n - (g[x.id] || 0); if (d > 0) { ny[x.id] = d; n += d; } }); return n ? ny : null; }
U.kvarResultat = function (sc, G, ikrig) {
  var e = document.getElementById('r-stat'), kv, ny = null; if (!e) return;
  if (ikrig) { if (!S.kvar0) return; ny = kvarNytt(S.kvar0); if (!ny && !sc.vagnar) return; kv = K.kvar(S); }
  else if (sc.vagnar) { var S1 = K.nytt(); S1.mom[sc.id] = { ut: FT.raddat(G) }; kv = K.kvar(S1); ny = {}; kv.lista.forEach(function (x) { ny[x.id] = x.n; }); } else return;
  var d = document.createElement('div'); d.id = 'r-kvar'; d.innerHTML = '<div class="kr-etik">Lo que queda</div>' + FT.Kvar.ruta(kv); e.parentNode.insertBefore(d, e); FT.Kvar.borja(d, kv, { nya: ny });
};

// ═════════ Krigsskärmen ═════════
U.visa = function (besok) {
  if (!$('kr-nu')) return;
  var g = K.vantar(S);
  if (g && !S.slut) {            // ett spelat moment är klart: gå vidare åt det håll betyget pekar
    var nod = K.nu(S);
    minns(nod, g); kvarFore = S.kvar0 || K.kvar(S);
    K.avgor(S, g, ext());
    efterSteg(nod, true);
    mellanEfter(nod, g);
  }
  stangHk(); gomRuta();
  rita(true);
  if (S.slut && !S.slut.visad) { visaRuta(0); setTimeout(function () { U.visaSlut(); }, TEST ? 0 : 500); }
  else visaRuta(lugnt() ? 0 : forstaKarta ? 2100 : 650, function () { if (mellan) mellanTal(); else if (!S.slut) setTimeout(knacka, TEST ? 0 : 450, besok); });
  forstaKarta = false;
};
function rita(in0) {
  ritaTavla();
  ritaHuvud(); ritaSenast(); ritaNu(); ritaSparat(); ritaVagen(); ritaTrad(); ritaMer();
  if (window.PulsenUI && $('k-pulsen')) PulsenUI.brev($('k-pulsen'));
  ritaKarta(in0 === true);
}

// ═════════ Berättaren mellan uppdragen ═════════
// När ett uppdrag är över berättar rutan först vad som hände, och sedan hur det gick i verkligheten. Under tiden flyttar
// kartan fram trupperna till nästa läge. Texterna står i röstmanuset (ft_tal_data.js, rader som börjar på ber_), så att de
// kan spelas in. Ett uppdrag utan sådana rader får ingen berättare, och proven (?test=1) hoppar över den.
function berRad(id) { return FT.TAL && FT.TAL.rad ? FT.TAL.rad(id) : null; }
function berFor(nodId, grad) {
  var r = grad ? berRad('ber_' + nodId + '_' + grad) || (grad !== 'nederlag' ? berRad('ber_' + nodId + '_seger') : null) : null, h = berRad('ber_' + nodId + '_hist');
  r = r || berRad('ber_' + nodId + '_alla');
  return r || h ? { ber: r, hist: h, mer: berRad('ber_' + nodId + '_mer') } : null;
}
U.berattare = berFor;
function mellanEfter(nod, grad) {
  mellan = null;
  if (TEST || !nod || S.slut) return;
  var b = berFor(nod.id, grad);
  if (b) mellan = { nod: nod.id, grad: grad || null, b: b, not: (S.senast || []).slice(), andring: S.andring || null, nya: kvarFore ? kvarNytt(kvarFore) : null };
  if (mellan && grad === 'nederlag' && !K.vant(S) && !S.flag.kvarTips) { S.flag.kvarTips = 1; mellan.tips = true; spara(); }      // första nederlaget: säg att det finns något annat att kämpa för
}
function mellanIds() { return mellan ? [mellan.b.ber, mellan.b.hist, mellan.b.mer].filter(Boolean).map(function (r) { return r.id; }) : []; }
function mellanTal() { if (mellan && FT.Tal && !TEST) FT.Tal.foljd(mellanIds().filter(FT.Tal.finnsNu)); }
// Det du ändrade, eller det som blev som i verkligheten: belöningen sägs rakt ut, och vad den gör med slagen som kommer
function andringRuta(a) {
  if (!a) return '';
  return '<div class="kr-andring ' + a.typ + '"><div class="kr-etik">' + (a.typ === 'plus' ? 'Lo que has cambiado' : 'Lo que no cambió') + '</div><h3>' + esc(a.namn) + '</h3><p>' + esc(a.text) + '</p>' +
    (a.framat.length ? '<ul>' + a.framat.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul>' : '') + '</div>';
}
function histRuta(r, hyp) { return r ? '<div class="kr-hist"><div class="kr-etik">' + esc(r.rubrik || (hyp ? 'En la realidad' : 'Así fue en la realidad')) + '</div><p>' + esc(r.text) + '</p></div>' : ''; }
function gradNamn(id, g) { var sc = FT.SCEN && FT.SCEN[id]; return sc && sc.gradNamn ? sc.gradNamn[g] : K.GRAD[g]; }      // ett räddningsslag har egna ord för hur det gick
function ritaMellan() {
  var e = $('kr-nu'), inf = K.info(mellan.nod), n = K.nod(mellan.nod), b = mellan.b, h;
  h = '<div class="kr-etik">El narrador' + (inf.datum ? ' · ' + esc(inf.datum) : '') + '</div><h2>' + esc(inf.namn) + (mellan.grad ? ' <span class="medalj m-' + mellan.grad + '">' + gradNamn(mellan.nod, mellan.grad) + '</span>' : '') + '</h2>';
  if (b.ber) h += '<p class="kr-ber">' + esc(b.ber.text) + '</p>';
  h += andringRuta(mellan.andring);
  if ((mellan.nya || mellan.tips) && FT.Kvar) h += '<div class="kr-etik" style="margin-top:10px">Lo que queda</div>' + FT.Kvar.ruta(K.kvar(S)) + (mellan.tips ? '<p class="kr-ber">Una batalla se puede perder, y una guerra también. Pero lo que pongas a salvo en el camino, gente, voces y papeles, cuenta cuando todo termina. El medidor está en el cuartel general.</p>' : '');
  mellan.not.forEach(function (r) { h += '<div class="kr-notis">' + esc(r) + '</div>'; });
  if (b.hist) h += histRuta(b.hist, n && n.hyp);
  if (b.mer) h += histRuta(b.mer);
  h += '<button class="tal-knapp" data-kr="ber-las" style="display:none">🔊 Escuchar</button><button class="knapp gron" data-kr="ber-vidare">Seguir ›</button>';
  e.innerHTML = h; if ((mellan.nya || mellan.tips) && FT.Kvar) FT.Kvar.borja(e, K.kvar(S), { nya: mellan.nya });
  var ids = mellanIds();
  if (FT.Tal && ids.length) FT.Tal.finns(ids[0]).then(function (f) { var k = e.querySelector('[data-kr=ber-las]'); if (f && k) k.style.display = ''; });
}

// ═════════ Kartan, rutan och högkvarteret ═════════
// Kartan är det första spelaren ser. Rutan med uppdraget kommer upp ovanpå efter en stund, och går att fälla ner
// för att se kartan. Allt annat (det sparade, vägen hit, fritt spel, trädet) ligger i högkvarteret.
var kvarFore = null, karta = null, kartNod = null, forstaKarta = true, rutaTid = null;
function lugnt() { return TEST || !!(FT.Mo && FT.Mo.lugnt && FT.Mo.lugnt()); }
function bred() { var e = $('s-kampanj'); return !!e && (e.clientWidth >= 820 || e.clientWidth >= e.clientHeight); }      // samma gräns som i stilmallen: liggande eller bred skärm
function kartan() {
  if (karta || !FT.Lagekarta || !$('kr-karta')) return karta;
  karta = FT.Lagekarta.skapa($('kr-karta'), { lugn: lugnt(), valt: ritaLage, rord: vyKnapp, pilar: kartFri });
  window.addEventListener('resize', function () { if (pakampanj()) { karta.storlek(); synka(0); karta.start(); } });
  return karta;
}
// Säger till kartan vilken del av den som inte är täckt. oppen: räkna med rutan fast den inte har kommit upp än.
function synka(sek, oppen) {
  var k = kartan(), sk = $('s-kampanj'), r = $('kr-ruta'), o = $('kr-over'); if (!k || !sk || !r) return;
  var B = sk.clientWidth, H = sk.clientHeight, y0 = o ? o.offsetHeight : 0, x1 = B, y1 = H;
  if (oppen || rutaTid != null || !r.classList.contains('gomd')) { if (bred()) x1 = r.offsetLeft; else y1 = r.offsetTop; }      // en ruta som är på väg upp räknas som uppe
  if (y1 - y0 < 150) y0 = Math.max(0, y1 - 150);
  k.synligt(0, y0, x1, y1, sek);
}
function ritaKarta(in0) {
  var k = kartan(); if (!k) return;
  var id = visadNod().id; if (mellan && FT.Lagekarta.EFTER['efter_' + id]) id = 'efter_' + id;
  k.lugn(lugnt()); k.storlek();
  k.andrat(K.andrat(S).map(function (a) { return a.id; }), S.flag.pansar);
  if (in0) { synka(0, true); k.visa(id, lugnt() ? { direkt: true } : kartNod == null ? { hela: true } : {}); }
  else if (kartNod !== id) k.visa(id, lugnt() ? { direkt: true } : {});
  kartNod = id;
  k.start();
  ritaLage(k.vald()); vyKnapp(); grepp();
  if (!in0) setTimeout(function () { synka(0.6); }, 0);
}
// Raden under rubriken: läget på kartan, eller den styrka som spelaren har tryckt på
function ritaLage(u) {
  var e = $('kr-lage'), k = kartan(); if (!e || !k) return;
  var f = k.fas(), fore = e.offsetHeight;
  if (u) { e.className = 'vald'; e.innerHTML = '<button type="button" class="lank" data-kr="lage-stang" aria-label="Cerrar">×</button><span class="sida">' + esc(FT.Lagekarta.SIDNAMN[u.s] || '') + '</span><b>' + esc(u.namn) + '.</b> ' + esc(u.text); }
  else { e.className = ''; e.innerHTML = f ? '<b>' + esc(f.nar) + '.</b> ' + esc(f.rad) : ''; }
  if (e.offsetHeight !== fore) synka(0.5);
}
function vyKnapp() { var b = $('kr-vyknapp'); if (b && karta) b.textContent = karta.arHela() ? 'A la misión' : 'Todo el mapa'; }
function grepp() {
  var e = $('kr-grepptext'), r = $('kr-ruta'); if (!e || !r) return;
  var et = document.querySelector('#kr-nu > .kr-etik'), h = document.querySelector('#kr-nu h2'), liten = r.classList.contains('liten');
  e.textContent = liten && h && h.firstChild ? h.firstChild.nodeValue || h.textContent : et ? et.textContent : '';
  $('kr-grepp').title = liten ? 'Mostrar la misión' : 'Mostrar el mapa';
}
// mjukt: rutan glider undan. Annars försvinner den utan rörelse, så att den inte syns fara iväg när skärmen just har kommit fram.
function gomRuta(mjukt) {
  var r = $('kr-ruta'); if (!r) return; clearTimeout(rutaTid); rutaTid = null;
  if (!mjukt) r.style.transition = 'none';
  r.classList.add('gomd'); r.classList.remove('liten');
  if (!mjukt) { void r.offsetHeight; r.style.transition = ''; }
}
function visaRuta(ms, sedan) {
  var r = $('kr-ruta'); if (!r) return;
  clearTimeout(rutaTid); rutaTid = null;
  function nu() { rutaTid = null; r.classList.remove('gomd'); grepp(); synka(0.6); if (sedan) sedan(); }
  if (ms) rutaTid = setTimeout(nu, ms); else nu();
}
// Krigsskärmen har kommit fram igen (ft_ui.js säger till): kartan vilar medan skärmen är gömd, och telefonen kan ha vridits under tiden
U.vaken = function () { if (!karta) return; if (karta.storlek()) synka(0); karta.start(); };
function oppnaHk() { var h = $('kr-hk'); if (h) { h.style.display = ''; h.scrollTop = 0; } }
function stangHk() { var h = $('kr-hk'); if (h) h.style.display = 'none'; }
// Noden som skärmen handlar om: medan berättaren talar är det uppdraget som just tog slut, annars det som står på tur
function visadNod() { return (mellan && !S.slut && K.nod(mellan.nod)) || K.nu(S); }
function ritaHuvud() {
  var n = visadNod(), a = K.AKTER[n.akt];
  $('kr-akt').textContent = S.slut ? 'La guerra terminó.' : 'Acto ' + a.nr + ' · ' + a.namn + ' · ' + (K.info(n.id).datum || a.ar);
  $('kr-akter').innerHTML = K.AKTER.map(function (x, i) { return '<span class="kr-akt' + (i === n.akt ? ' nu' : i < n.akt ? ' klar' : '') + '">' + x.nr + ' ' + x.namn + '</span>'; }).join('');
}
function ritaSenast() {
  var e = $('kr-senast'), sist = null, i;
  for (i = S.logg.length - 1; i >= 0; i--) if (S.logg[i].id) { sist = S.logg[i]; break; }
  var rader = (S.senast || []).slice();
  var n = K.nu(S), fore = S.slut ? [] : K.fore(n);
  if (!sist && !rader.length) { e.style.display = 'none'; return; }
  var h = '';
  if (sist) {
    var inf = K.info(sist.id);
    h += '<b>' + esc(inf.namn) + '</b>' + (sist.grad ? ' <span class="medalj m-' + sist.grad + '">' + gradNamn(sist.id, sist.grad) + '</span>' : sist.valText ? ': ' + esc(sist.valText) : '');
  }
  rader.forEach(function (r) { h += '<div>' + esc(r) + '</div>'; });
  fore.forEach(function (id) { var f = K.info(id); h += '<div class="kr-notis">Mientras tanto: ' + esc(f.namn) + (f.datum ? ' (' + esc(f.datum) + ')' : '') + '. ' + esc(f.kort) + '</div>'; });
  e.innerHTML = h; e.style.display = '';
}
function huvud(n, etikett) {
  var inf = K.info(n.id);
  return '<div class="kr-etik">' + (etikett || 'Ahora') + (inf.datum ? ' · ' + esc(inf.datum) : '') + '</div><h2>' + esc(inf.namn) + marken(n) + '</h2>';
}
function stycken(lista) { return lista.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join(''); }
function utfallKnappar(n) {
  var e = ext(), h = '<div class="kr-utfall">';
  K.utfall(n).forEach(function (u) {
    var f = K.titta(S, u.g, e);
    h += '<button class="knapp" data-kr="utfall" data-g="' + u.g + '"><span>' + esc(u.t) + (u.hist ? ' <em>como en la historia</em>' : '') + '</span><small>→ ' + esc(f.namn) + (f.hyp ? ' (y si…)' : '') + '</small></button>';
  });
  return h + '</div>';
}
// Hoppa över: alltid medan spelet byggs, annars efter tre misslyckanden eller om momentet redan är klarat
function hoppaRad(n, text) {
  var hp = K.hoppa(S, klarat);
  if (hp.far) return '<button class="lank kr-hoppa" data-kr="hoppa">' + esc(hp.typ === 'bygge' ? text : hp.typ === 'klarat' ? 'Saltar: ya lo superaste antes' : 'Saltar: cuenta como una derrota') + '</button>';
  return (S.fors[n.id] ? '<p class="kr-ej">Intentos fallidos: ' + S.fors[n.id] + ' de ' + K.HOPPA_EFTER + '. Después el episodio se puede saltar, pero entonces cuenta como una derrota.</p>' : '');
}
function hoppaKnappar(n) {
  var hp = K.hoppa(S, klarat);
  if (hp.typ === 'bygge') return utfallKnappar(n);
  var f = K.titta(S, hp.grad, ext()), u = K.utfall(n).filter(function (x) { return x.g === hp.grad; })[0];
  return '<div class="kr-utfall"><button class="knapp" data-kr="utfall" data-g="' + hp.grad + '"><span>' + esc(u ? u.t : K.GRAD[hp.grad]) + '</span><small>→ ' + esc(f.namn) + '</small></button></div>';
}
// Sparade poäng på slaget som står på tur
function insatsRad(n) {
  if (!n || n.typ !== 'slag' || n.spel !== 'slag' || S.rapp[n.id]) return '';
  var e = ext(), sp = K.sparat(S, e), namn = { teknik: 'Técnica', dipl: 'Diplomacia', folk: 'Apoyo del pueblo' }, kn = '';
  for (var k in namn) kn += '<button class="knapp liten" data-kr="satsa" data-s="' + k + '"' + (K.kanSatsa(S, k, e) ? '' : ' disabled') + '>' + namn[k] + ' (' + sp[k] + ')</button>';
  return '<details class="kr-forkl kr-insats"' + (K.insatsNu(S) ? ' open' : '') + '><summary>Poner puntos guardados en la batalla' + (K.insatsNu(S) ? ': ' + K.insatsNu(S) + ' puestos' : '') + '</summary>' +
    '<p>Cada punto da ' + K.INSATS_PRESTIGE + ' de prestigio en esta batalla, como máximo ' + K.INSATS_MEST + '. Esos puntos ya no cuentan para las puertas. Lo que has investigado se conserva.</p><div class="kr-mellan">' + kn + '</div></details>';
}
function kravRad() {
  var k = K.kravNu(S, ext());
  return k ? '<div class="kr-krav' + (k.ok ? ' ok' : '') + '">' + esc(k.text) + '</div>' : '';
}
// ═════════ De nya momenten (ft_mo.js): startas ovanpå krigsskärmen och rapporterar hit ═════════
var MOKNAPP = { officer: 'Escribir la orden ›', mitre: 'Cabalgar hasta el palmar ›', fred: 'A la mesa de negociación ›', kolera: 'Al campamento ›', talt: 'Entrar en la carpa ›', passagen: 'A las baterías de la costa ›', kanoter: 'Bajar a las canoas ›', festen: 'A la fortaleza ›', acosta: 'Quedarse un momento', kejsaren: 'Al escritorio ›', duellen: 'Entrar en el palacio ›' };
var MOFORBI = { officer: 'No enviar ninguna orden: se queda donde está, como en la historia', talt: 'Pasar de largo la carpa' };
var SJOSLAG = { goya: 1, pansar: 1 };      // spelas i sjöslagets skärm (ft_sjoslag_fler.js), med skeppen som spelaren har tagit
function nyttMoment(n) { return !!(n && n.spel && (SJOSLAG[n.spel] ? FT.SjoUI : FT.Mo && FT.Mo.finns(n.spel))); }
// Resan till Chile sparar var man står. Knappen säger om det är en ny resa eller en fortsättning.
function chileSteg() { var p = las('falttag_chile_v1'); return p && p.v === 2 && p.steg > 0 ? p.steg : 0; }      // v 2: resan med inbjudningar (ft_chile.js)
function moKnapp(n) { if (n.spel === 'chile') return chileSteg() ? 'Seguir el viaje ›' : 'Viajar a Chile ›'; return MOKNAPP[n.spel] || 'Jugar ›'; }
// Vilken teknik som finns: forskningen i hela spelet, annars det som har sparats i kriget
function tek(fritt) {
  var d = gs(), har = {}, sp = K.sparat(S, ext()), hela = !!(d && d.unlockedTechs);
  if (hela) d.unlockedTechs.forEach(function (id) { har[id] = 1; });
  function f(id, krav) { return fritt ? true : hela ? !!har[id] : krav; }
  return { hela: hela, fritt: !!fritt, bage: f('ybycui_compound_bows', sp.teknik >= 2), skog: f('guarani_shadow_doctrine', sp.teknik >= 1), curare: f('botanical_curare_alchemy', sp.teknik >= 3),
    stal: f('takeda_tamahagane_blades', sp.teknik >= 2), torped: f('spar_torpedoes', sp.teknik >= 3), hygien: f('camp_sanitation', sp.folk >= 1), kokt: f('boiled_water', sp.folk >= 2), karantan: f('quarantine_camps', sp.folk >= 3) };
}
function krigInfo(n, fritt) {
  return { mot: fritt ? { egen: 0, fiende: 0 } : { egen: S.mot.egen, fiende: S.mot.fiende }, tunn: fritt ? 0 : S.tunn, sp: fritt ? { teknik: 3, dipl: 5, folk: 3 } : K.sparat(S, ext()), flag: fritt ? {} : JSON.parse(JSON.stringify(S.flag)),
    res: fritt ? {} : JSON.parse(JSON.stringify(S.res)), lage: fritt ? 0 : S.lage, tek: tek(fritt), mottagare: n && n.mottagare, arg: fritt ? [] : S.arg.slice(), variant: n && n.variant,
    elit: fritt ? { niva: { rojas: 2, villalba: 2, bloom: 2, gomez: 2, takeda: 2 }, skadad: null, saker: Object.keys(K.SAKER), xp: {} } : K.elitNu(S), upp: fritt ? {} : JSON.parse(JSON.stringify(S.upp)), val: fritt ? {} : JSON.parse(JSON.stringify(S.val)) };
}
function startaMoment(n, spel) {
  var sjo = SJOSLAG[spel || n.spel]; function ga(o) { if (!sjo) { FT.Mo.starta(spel || n.spel, o); return; } FT.SjoUI.starta({ slag: n.spel, pansar: S.flag.pansar, klar: function (res) { FT.UI.visa('s-kampanj'); o.klar(res); } }); }
  ga({ nod: n.id, krig: krigInfo(n, false), klar: function (res) {
    if (!res || S.slut || S.pos !== n.id) { rita(); return; }
    if (res.fors) { K.misslyckat(S, n.id, res.fors); spara(); }
    if (res.data) { K.momData(S, n.id, res.data); spara(); }
    if (n.maste && res.data && res.data.klar && !klarat[n.spel]) { klarat[n.spel] = 'seger'; skriv(KLARATNYCKEL, klarat); }
    if (pulsPa() && /^(mitre|fred|talt)$/.test(n.spel)) Pulsen.signal('samtal');
    if (n.typ === 'scen') avgor(null); else if (res.grad) { minns(n, res.grad); avgor(res.grad, false); } else rita();
  } });
}
function ritaNu() {
  if (mellan && !S.slut) { ritaMellan(); return; }
  ritaNu2(); var e = $('kr-nu'), k = sparKnapp(); if (k && e && !S.slut) e.insertAdjacentHTML('beforeend', k);
  if (e && !S.slut && K.vant(S) && e.querySelector('h2')) e.querySelector('h2').insertAdjacentHTML('afterend', kvarRemsa());
  if (e && !S.slut) { var n = K.nu(S), m = n ? chmRad(chmFor('nod', n.id), 'kr') : ''; if (m) e.insertAdjacentHTML('beforeend', m); }
}

// ═════════ Minnen från Chile ═════════
// Övningarna på resan till Chile är inbjudningar (ft_chile.js). En övning som spelaren aldrig har gjort erbjuds en
// gång till i kriget, som ett minne, vid det första momentet av samma slag. nod: krigets noder. upp: uppdrag.
// Minnet spelas i fritt läge och räknas inte i kriget. S.flag.chm minns var varje minne erbjöds, så att det
// inte kommer tillbaka vid nästa moment av samma slag.
var CHM = [
  { id: 'order', namn: 'El secretario en Valparaíso: escribir una orden', nod: ['order_yatay', 'order_uruguaiana'] },
  { id: 'maskin', namn: 'La lancha a vapor Copihue', nod: ['riachuelo'] },
  { id: 'sjo', namn: 'Los fardos de algodón en la bahía', nod: ['riachuelo'] },
  { id: 'tork', namn: 'El tendedero en la playa', nod: ['h_paysandu'] },
  { id: 'slag', namn: 'La maniobra en Playa Ancha', nod: ['bellaco', 'tuyuti', 'h_patria', 'curupayty', 'ytororo', 'h_villeta', 'avay', 'lomas', 'piribebuy'] },
  { id: 'lakare', namn: 'Tres camas en San Juan de Dios', nod: ['koleran'] },
  { id: 'kallare', namn: 'El sótano de La Moneda', upp: ['templet'] },
  { id: 'vakten', namn: 'Bloom contra Mardones', upp: ['templet'] },
  { id: 'logn', namn: 'Los asesores que eran ladrones', upp: ['typen'] }
];
U.CHM = CHM;
function chileOvat() { return FT.CHILE_OVAT || las('falttag_chile_ovat') || {}; }
function chmFor(typ, id) {
  if (!FT.Mo || !FT.Mo.finns('chile')) return [];
  var gj = chileOvat(), var0 = S.flag.chm || {}, har = typ + ':' + id, nya = false;
  var l = CHM.filter(function (m) { return (m[typ] || []).indexOf(id) >= 0 && !gj[m.id] && (!var0[m.id] || var0[m.id] === har); });
  l.forEach(function (m) { if (!var0[m.id]) { var0[m.id] = har; nya = true; } });
  if (nya) { S.flag.chm = var0; spara(); }
  return l;
}
function chmRad(l, stil) {
  if (!l.length) return '';
  return '<div class="kr-chm"><div class="under">Un recuerdo de Chile. Esto no llegaste a probarlo allá, y puede valer la pena recordarlo ahora. No cuenta en la guerra.</div>' +
    l.map(function (m) { return stil === 'kr' ? '<button class="knapp liten" data-kr="chm" data-m="' + m.id + '">' + esc(m.namn) + ' ›</button>' : '<button class="pls-knapp" style="flex-basis:100%" data-ku="chm" data-m="' + m.id + '">Recuerda: ' + esc(m.namn) + '</button>'; }).join('') + '</div>';
}
function spelaChm(id, klar) {
  if (FT.Tal) FT.Tal.tyst();
  FT.Mo.starta('chile', { minne: id, fritt: true, krig: krigInfo(null, true), klar: function () { if (FT.UI && FT.UI.visa) FT.UI.visa('s-kampanj'); klar(); } });
}
function ritaNu2() {
  var e = $('kr-nu'), n = K.nu(S), inf = K.info(n.id), st = K.status(n), h;
  if (S.slut) {
    var sl = K.SLUT[S.slut.typ];
    e.innerHTML = '<div class="kr-etik">La guerra terminó · ' + S.slut.ar + '</div><h2>' + esc(sl.rubrik) + '</h2><p>' + esc(inf.kort || '') + '</p>' +
      '<button class="knapp gron" data-kr="slut">Ver el final</button><button class="knapp" data-kr="om">Empezar la guerra de nuevo</button>';
    return;
  }
  if (nyttMoment(n) && !hoppar) {
    var lr = n.typ === 'slag' ? U.lageRad(n.id) : '';
    e.innerHTML = huvud(n) + '<p>' + esc(inf.kort) + '</p>' + kravRad() + (lr ? '<div class="kr-krav">' + esc(lr) + '</div>' : '') +
      '<button class="knapp gron" data-kr="mo">' + esc(moKnapp(n)) + '</button>' + (n.svarBana ? '<button class="knapp" data-kr="mo2" style="margin-top:8px">' + esc(n.svarBana.knapp) + '</button><div class="under">' + esc(n.svarBana.text) + '</div>' : '') +
      (n.minne || (n.maste && !klarat[n.spel] && !TEST) ? '' : n.typ === 'scen' ? '<button class="lank kr-hoppa" data-kr="mo-forbi">' + esc(n.maste ? 'Ya hiciste el viaje antes: sáltalo' : MOFORBI[n.spel] || 'Seguir sin jugar') + '</button>' : hoppaRad(n, 'Saltar: elige el resultado'));
    return;
  }
  if (n.typ === 'scen' && n.krita && FT.Krita && !TEST) {
    e.innerHTML = huvud(n) + '<p>' + esc(inf.kort) + '</p><button class="knapp gron" data-kr="prolog">Ver el prólogo ›</button>' +
      '<details class="kr-forkl" style="margin-top:12px"><summary>Leer el texto</summary>' + stycken(K.text(n)) + '<button class="knapp" data-kr="fortsatt">Sigue.</button></details>';
    return;
  }
  if (n.typ === 'scen') {
    h = huvud(n) + stycken(K.text(n)) + kravRad() + oklartRad(n.oklart) +
      '<button class="tal-knapp" data-kr="las" style="display:none">🔊 Escuchar</button>' +
      '<button class="knapp gron" data-kr="fortsatt">' + (n.minne ? 'Quedarse un momento' : 'Sigue.') + '</button>';
    e.innerHTML = h;
    var ids = K.tal(n);
    if (FT.Tal && ids.length) FT.Tal.finns(ids[0]).then(function (f) { var b = e.querySelector('[data-kr=las]'); if (f && b) b.style.display = ''; });
    return;
  }
  if (n.typ === 'val') {
    h = huvud(n, 'Encrucijada') + (n.kvar && FT.Kvar ? FT.Kvar.ruta(K.kvar(S), { utanRader: bredd() < 820 || window.innerHeight < 520 }) : '') + stycken(K.text(n)) + '<div class="kr-val styr-lista">';
    K.alternativ(S, ext()).forEach(function (a) {
      h += '<button class="knapp' + (a.oppen ? '' : ' last') + '" data-kr="val" data-v="' + a.id + '"' + (a.oppen ? '' : ' disabled') + '><b>' + esc(a.text) + '</b><small>' + esc(a.oppen ? a.hjalp : a.krav) + '</small></button>';
    });
    e.innerHTML = h + '</div>' + oklartRad(n.oklart); if (n.kvar && FT.Kvar) FT.Kvar.borja(e, K.kvar(S));
    return;
  }
  if (n.typ === 'samtal' && n.samtal && !hoppar) { ritaSamtal(n); return; }
  // slag, moment och samtal utan manus
  h = huvud(n) + '<p>' + esc(inf.kort) + '</p>' + kravRad();
  if (/^(slag|marsch|riachuelo)$/.test(n.spel || '') && !hoppar) {
    var l = U.lageRad(n.id);
    h += (l ? '<div class="kr-krav">' + esc(l) + '</div>' : '') +
      (K.ettForsok(n) ? '<div class="kr-krav">La batalla tiene un solo intento. Lo que pasa en el campo es lo que vale.</div>' : '') + insatsRad(n) + lagerRad(n) +
      '<button class="knapp gron" data-kr="spela">' + (n.spel === 'marsch' ? 'A la marcha ›' : n.spel === 'riachuelo' ? 'Al Riachuelo ›' : 'Al informe previo ›') + '</button>' +
      hoppaRad(n, 'Saltar: elige el resultado');
  } else {
    h += '<p class="kr-ej">' + (hoppar ? 'Te saltas este episodio. Elige cómo salió y la guerra sigue.' : 'Este episodio todavía no está hecho. Elige cómo salió y la guerra sigue.') + '</p>' +
      (hoppar ? hoppaKnappar(n) : utfallKnappar(n)) + (hoppar ? '<button class="lank kr-hoppa" data-kr="ohoppa">‹ Mejor jugarlo</button>' : '') + oklartRad(n.oklart);
  }
  e.innerHTML = h;
}
// Samtalet i Yataytí Corá: tre rundor med tre sätt att lägga fram saken
function ritaSamtal(n) {
  var d = n.samtal, e = $('kr-nu'), h = huvud(n);
  if (!samtal) samtal = { i: -1, p: 0, svar: '' };
  if (samtal.i < 0) h += stycken(d.intro) + '<button class="knapp gron" data-kr="samtal-start">Cabalgar hasta el palmar ›</button>' + hoppaRad(n, 'Saltar: elige el resultado') + oklartRad(n.oklart);
  else if (samtal.i < d.rundor.length) {
    var r = d.rundor[samtal.i];
    h += (samtal.svar ? '<p class="kr-svar">' + esc(samtal.svar) + '</p>' : '') + '<p>' + esc(r.lage) + '</p><div class="kr-val styr-lista">' +
      r.val.map(function (v, k) { return '<button class="knapp" data-kr="samtal-val" data-k="' + k + '"><b>' + esc(v.t) + '</b></button>'; }).join('') + '</div>';
  } else {
    var bra = samtal.p >= d.bra;
    h += '<p class="kr-svar">' + esc(samtal.svar) + '</p><p>' + esc(bra ? d.slutBra : d.slutKyligt) + '</p><button class="knapp gron" data-kr="samtal-klar" data-g="' + (bra ? 'seger' : 'taktisk') + '">Cabalgar de vuelta ›</button>';
  }
  e.innerHTML = h;
}
function ritaSparat() {
  var sp = K.sparat(S, ext()), T = K.TROSKEL, d = gs(), h;
  h = '<div class="kr-sp"><span>Guardado:</span><span>Técnica <b>' + sp.teknik + '</b></span><span>Diplomacia <b>' + sp.dipl + '</b></span><span>Apoyo del pueblo <b>' + sp.folk + '</b></span><span>Situación: <b>' + K.lageText(S.lage) + '</b></span></div>' +
    '<details class="kr-forkl"><summary>¿Qué es esto?</summary>' +
    '<p><b>Técnica</b> te lo dan los oficiales y fundidores que recibes, algunas victorias y misiones' + (HELA ? ' y la investigación en técnica militar' : '') + '. Abre las puertas tardías de la Espada: ' + T.svard1867 + ' se necesitan en 1867 y ' + T.svard1868 + ' se necesitan en 1868.</p>' +
    '<p><b>Diplomacia</b> te la dan los enviados que recibes, la conversación con Mitre, las misiones detrás de las líneas' + (HELA ? ' y los tratados' : '') + '. Abre las puertas de la Mesa: ' + T.bord1866 + ' se necesitan en 1866 y ' + T.bord1867 + ' se necesitan en 1867.</p>' +
    '<p><b>Apoyo del pueblo</b> te lo dan los estudiantes, campesinos e impresores a los que escuchas, y las misiones entre la gente' + (HELA ? ' y la medicina de campaña' : '') + '. ' + T.folket + ' se necesitan para quedarse en Asunción en 1868.</p>' +
    '<p><b>La situación</b> se mueve cuando sale mejor o peor que en la historia. Cada paso da ' + K.PRESTIGE_PER_LAGE + ' de prestigio más o menos en la próxima batalla.</p></details>';
  h += kvarBlock();
  if (S.mot.egen || S.mot.fiende || S.arg.length || S.tunn) {
    h += '<div class="kr-sp">' + (S.mot.egen || S.mot.fiende ? '<span>Motivación:</span><span>los propios <b>' + (S.mot.egen > 0 ? '+' : '') + S.mot.egen + '</b></span><span>el enemigo <b>' + (S.mot.fiende > 0 ? '+' : '') + String(S.mot.fiende).replace('-', '−') + '</b></span>' : '') +
      (S.tunn ? '<span>El enemigo está raleado en la próxima batalla</span>' : '') + (S.arg.length ? '<span>Argumentos para el palacio: <b>' + S.arg.length + '</b></span>' : '') + '</div>';
  }
  var andr = K.andrat(S);
  if (andr.length) h += '<details class="kr-forkl kr-andrat"><summary>Lo que has cambiado: ' + andr.length + '</summary><ul>' + andr.map(function (a) { return '<li><b>' + esc(a.namn) + '.</b> ' + esc(a.text) + '</li>'; }).join('') + '</ul></details>';
  var al = ext().allierade || {}, vanner = Object.keys(K.ALLIERAD).filter(function (k) { return al[k]; });
  if (vanner.length) h += '<details class="kr-forkl"><summary>Amigos en los Andes: ' + vanner.map(function (k) { return K.ALLIERAD[k].namn; }).join(', ') + '</summary><ul>' + vanner.map(function (k) { return '<li><b>' + K.ALLIERAD[k].namn + '.</b> ' + esc(K.ALLIERAD[k].ger) + '</li>'; }).join('') + '</ul></details>';
  var E = K.elitNu(S), harXp = Object.keys(E.xp).length || E.saker.length || E.skadad;
  if (harXp) {
    h += '<details class="kr-forkl"><summary>Tropa de élite' + (E.skadad ? ': ' + esc(K.ELIT[E.skadad]) + ' está herido' : '') + '</summary><p>' + Object.keys(K.ELIT).map(function (v) { return esc(K.ELIT[v]) + ': destreza ' + E.niva[v] + (E.skadad === v ? ' (herido)' : ''); }).join(' · ') + '</p>' +
      (E.saker.length ? '<ul>' + E.saker.map(function (k) { var x = K.SAKER[k]; return '<li><b>' + esc(x.namn) + '</b> (' + esc(K.ELIT[x.agare]) + '). ' + esc(x.text) + '</li>'; }).join('') + '</ul>' : '') +
      '<p class="kr-ej">La destreza crece con las misiones y hace un poco más fácil la siguiente. Un herido la hace un poco más difícil, hasta que termine la próxima misión.</p></details>';
  }
  if (HELA && !S.slut) {
    h += '<div class="kr-mellan"><span>Entre las batallas:</span><a class="knapp liten" href="teknologi_industri.html">Tecnología e industria' + (d ? ' (' + Math.round(d.resources.researchPoints || 0) + ' puntos de investigación)' : '') + '</a>' +
      '<a class="knapp liten" href="storkarta.html">El gran mapa</a><a class="knapp liten" href="diplomati.html">Diplomacia</a><a class="knapp liten" href="elitsoldater_trupper.html">Tropa de élite</a></div>';
  }
  $('kr-sparat').innerHTML = h; if (FT.Kvar) FT.Kvar.borja($('kr-sparat'), K.kvar(S));
}
function ritaVagen() {
  var h = '';
  S.logg.forEach(function (l) {
    if (l.upp) { var u = K.uppdrag(l.upp); h += '<div class="kr-lrad upp">Misión: ' + esc(u.namn) + ' <span class="medalj m-' + (l.lyckat ? 'seger' : 'nederlag') + '">' + (l.lyckat ? 'salió bien' : 'fracasó') + '</span></div>'; return; }
    var n = K.nod(l.id), inf = K.info(l.id);
    h += '<div class="kr-lrad' + (n.hyp ? ' hyp' : '') + '"><b>' + esc(inf.namn) + '</b>' + (l.grad ? ' <span class="medalj m-' + l.grad + '">' + gradNamn(l.id, l.grad) + '</span>' : l.valText ? ': ' + esc(l.valText) : '') +
      (l.not && l.not.length ? '<small>' + l.not.map(esc).join(' ') + '</small>' : '') + '</div>';
  });
  $('kr-logg').innerHTML = h || '<div class="kr-notis">La guerra todavía no ha empezado.</div>';
  $('kr-vagen').style.display = S.logg.length ? '' : 'none';
}
// Hela trädet, akt för akt (ersätter den gamla listan)
U.trad = function () {
  var h = '', gjord = {}, valda = {};
  S.logg.forEach(function (l) { if (l.id) { gjord[l.id] = l; if (l.val) valda[l.id] = l.valText; } });
  K.AKTER.forEach(function (a, ai) {
    h += '<h2><span>Acto ' + a.nr + ' · ' + a.ar + '</span>' + a.namn + '</h2>';
    K.NODER.forEach(function (n) {
      if (n.akt !== ai) return;
      K.fore(n).forEach(function (id) { var f = K.info(id); h += '<div class="kr-notis">' + esc(f.datum) + ' · ' + esc(f.namn) + '. ' + esc(f.kort) + '</div>'; });
      var inf = K.info(n.id), st = K.status(n), sp = K.spelbar(n), g = gjord[n.id], nu = !S.slut && S.pos === n.id;
      h += '<div class="nod' + (n.hyp ? ' hyp' : '') + (sp ? ' spelbar' : '') + (nu ? ' nu' : '') + (g ? ' gjord' : '') + (n.typ === 'dorr' ? ' dorr' : '') + (n.typ === 'val' ? ' vagval' : '') + '"' + (sp ? ' data-id="' + n.id + '"' : '') + '>' +
        '<div class="n-huvud"><b>' + esc(inf.namn) + '</b><span class="n-datum">' + esc(n.typ === 'dorr' ? '' : n.typ === 'val' ? 'encrucijada' : inf.datum) + '</span>' + marken(n) +
        (g && g.grad ? '<span class="medalj m-' + g.grad + '">' + K.GRAD[g.grad] + '</span>' : '') + (nu ? '<span class="medalj m-lysande">estás aquí</span>' : '') +
        (sp ? '<span class="spela">Jugar ›</span>' : '') + '</div>' +
        '<div class="n-text">' + esc(inf.kort) + (valda[n.id] ? ' <i>Elegiste: ' + esc(valda[n.id]) + '.</i>' : '') + '</div>' + oklartRad(n.oklart) + '</div>';
    });
    var upp = K.UPPDRAG.filter(function (u) { return u.akt === ai; });
    if (upp.length) h += '<div class="kr-uppr">Misiones que pueden llamar a la puerta en este acto</div>';
    upp.forEach(function (u) {
      var t = K.uppdragLage(S, u.id), lage = !t ? '' : t.utfall ? (t.utfall === 'lyckat' ? 'salió bien' : t.utfall === 'dyrt' ? 'salió bien, pero caro' : 'fracasó') : t.svar === 'nej' ? 'rechazada' : '';
      h += '<div class="nod upp"><div class="n-huvud"><b>' + esc(u.namn) + '</b><span class="kr-marke ' + (u.moment ? 'kr-klar">jugable' : 'kr-skiss">boceto') + '</span>' + (lage ? '<span class="medalj m-' + (t.utfall === 'lyckat' ? 'seger' : t.utfall ? 'nederlag' : 'taktisk') + '">' + lage + '</span>' : '') + '</div>' +
        '<div class="n-text">' + esc(u.kort) + '</div>' + oklartRad(u.oklart) + '</div>';
    });
  });
  h += '<h2><span>Final</span>Así puede terminar la guerra</h2>';
  K.SLUTORDNING.forEach(function (k) {
    var sl = K.SLUT[k], dolt = k === 'dolt';
    h += '<div class="nod dorr' + (sett[k] ? ' gjord' : '') + '"><div class="n-huvud"><b>' + esc(sl.namn) + '</b><span class="kr-marke kr-utkast">borrador</span>' + (sett[k] ? '<span class="medalj m-lysande">visto</span>' : '') + '</div>' +
      '<div class="n-text">' + (dolt ? 'Se abre cuando hayas visto la Espada, la Mesa y el Pueblo.' : esc(sl.rubrik) + '.') + '</div>' + oklartRad(sl.oklart) + '</div>';
  });
  return h;
};
function ritaTrad() { if ($('k-lista')) $('k-lista').innerHTML = U.trad(); }
function ritaFritt() {
  var k = $('k-snabb'); if (!k || !FT.Mo || $('kr-mofritt')) return;
  var d = document.createElement('div'); d.id = 'kr-mofritt';
  var L = [['kolera', 'El cólera'], ['febrar', 'Las fiebres (el nivel difícil)'], ['passagen', 'El paso de Humaitá'], ['kanoter', 'Las canoas'], ['festen', 'La fiesta que no existe'], ['sjukhuset', 'El hospital de Piribebuy'], ['mitre', 'La conversación con Mitre'], ['fred', 'La paz con la Argentina'], ['talt', 'La noche en la carpa'], ['officer', 'Orden para Duarte', 'duarte'], ['officer', 'Orden para Estigarribia', 'estigarribia'],
    ['urquiza', 'Urquiza en Entre Ríos'], ['natten', 'La noche en el monte del Chaco'], ['pampan', 'Bajar a la pampa'], ['lappar', 'Los papelitos'], ['krut', 'El polvorín de Tuyutí'], ['cerrito', 'La incursión en Cerrito'], ['bron', 'El puente de Ytororó'], ['typen', 'El tipo del puerto'], ['brevet', 'La carta a Caxias'],
    ['duellen', 'El duelo en el palacio'], ['kejsaren', 'El emperador escucha'], ['acosta', 'Acosta Ñu'], ['washington', 'Washington 1878'], ['chile', 'El viaje a Chile (el entrenamiento)'],
    ['sandebud', 'El enviado del Perú', 'peru'], ['sandebud', 'La enviada de Bolivia', 'bolivia'], ['sandebud', 'El enviado de Chile', 'chile'], ['sandebud', 'El enviado del Ecuador', 'ecuador']].filter(function (x) { return FT.Mo.finns(x[0]); });
  d.innerHTML = '<div class="under" style="margin-top:10px">Episodios y conversaciones. En el juego libre el resultado no cuenta en la guerra.</div>' + L.map(function (x) { return '<button class="knapp liten" data-kr="mofritt" data-s="' + x[0] + '"' + (x[2] ? ' data-m="' + x[2] + '"' : '') + '>' + esc(x[1]) + ' ›</button>'; }).join('') +
    (window.AV ? '<button class="knapp liten" data-kr="strid">El cuerpo a cuerpo: soldados, muertos vivos y el Pombero ›</button>' : '');
  k.parentNode.insertBefore(d, k.nextSibling);
}
function ritaMer() {
  ritaFritt();
  var e = $('kr-merinne'); if (!e) return;
  var ok = K.oklart();
  e.innerHTML = '<button class="knapp liten" data-kr="oklart">¿Qué falta definir? (' + ok.length + (ok.length === 1 ? ' pregunta' : ' preguntas') + ')</button>' +
    (K.doltOppet(sett) ? '<button class="knapp liten" data-kr="dolt">El final oculto</button>' : '') +
    (HELA ? '<a class="knapp liten" href="storkarta.html">El gran mapa (modo antiguo)</a>' : '') +
    (FT.Krita ? '<button class="knapp liten" data-kr="prolog-igen">Ver el prólogo otra vez</button>' : '') +
    '<button class="knapp liten" data-kr="om">Empezar la guerra de nuevo</button>';
  var l = sparade();
  e.innerHTML += '<div class="under" style="margin-top:12px">Guerras guardadas' + (l.length ? ' (' + l.length + ')' : '') + '</div>' + (l.length ? l.map(function (p) {
    return '<div class="kr-sp" style="align-items:center"><span><b>' + esc(p.namn) + '</b></span><span>' + esc(p.var) + (p.nar ? ', ' + esc(p.nar) : '') + '</span><span>' + esc(String(p.tid).slice(0, 10)) + '</span>' +
      '<button class="knapp liten" data-kr="ladda" data-id="' + p.id + '" data-n="' + esc(p.namn).replace(/"/g, '&quot;') + '">Cargar</button><button class="lank" data-kr="spar-bort" data-id="' + p.id + '">Eliminar</button></div>'; }).join('') + '<div id="kr-laddfraga"></div>'
    : '<p class="kr-ej">Ninguna todavía. Puedes guardar cuando termina una misión de élite, y antes de una batalla si has montado bien el campamento.</p>');
}

// ═════════ Sparade krig ═════════
// Ett sparat krig är en kopia av allt som hör till kriget: trädet, Pulsen, storkartans läge och det påbörjade.
// Rätten att spara ges av K.farSpara: efter ett elituppdrag, eller före ett slag med ett godkänt läger.
var SPARNYCKEL = 'falttag_sparade_v1', SPARAS = [NYCKEL, GSNYCKEL, 'paraguay_pulsen_v1', 'falttag_v1', 'falttag_marsch_v1', 'falttag_askstenen_v1', 'falttag_sjukhus_v1', 'falttag_riachuelo_maskin', 'falttag_riachuelo_resa', 'falttag_riachuelo_slag'];
function sparade() { var l = null; try { l = JSON.parse(localStorage.getItem(SPARNYCKEL)); } catch (e) {} return Array.isArray(l) ? l : []; }
U.sparaSom = function (namn) {
  var r = K.farSpara(S); if (!r) return { ok: false, fel: 'Ahora no se puede guardar.' };
  spara(); var n = K.nu(S), nycklar = {};
  SPARAS.forEach(function (k) { try { var v = localStorage.getItem(k); if (v != null) nycklar[k] = v; } catch (e) {} });
  if (TEST) nycklar[NYCKEL] = JSON.stringify(S);
  var l = sparade(), post = { id: Date.now().toString(36) + Math.floor(Math.random() * 1e4).toString(36), namn: String(namn || '').trim().slice(0, 60) || (K.info(n.id).namn + ', ' + (K.manad(n) || '')), tid: new Date().toISOString(), var: K.info(n.id).namn, nar: K.manad(n) || '', vid: r.vad, nycklar: nycklar };
  l.unshift(post);
  try { localStorage.setItem(SPARNYCKEL, JSON.stringify(l)); } catch (e) { return { ok: false, fel: 'La memoria del navegador está llena. Elimina una partida anterior e inténtalo de nuevo.' }; }
  return { ok: true, post: post };
};
U.ladda = function (id) {
  var p = sparade().filter(function (x) { return x.id === id; })[0]; if (!p) return false;
  try { SPARAS.forEach(function (k) { if (p.nycklar[k] != null) localStorage.setItem(k, p.nycklar[k]); else localStorage.removeItem(k); }); } catch (e) { return false; }
  if (TEST) { S = K.laga(JSON.parse(p.nycklar[NYCKEL])); rita(); return true; }
  location.reload(); return true;
};
U.taBortSparad = function (id) { var l = sparade().filter(function (x) { return x.id !== id; }); try { localStorage.setItem(SPARNYCKEL, JSON.stringify(l)); } catch (e) {} return l.length; };
U.sparade = sparade;
// Rutan där man ger sparningen ett namn. Läggs i elementet el.
function sparRuta(el) {
  var r = K.farSpara(S); if (!r || !el) return;
  var n = K.nu(S), forslag = (r.typ === 'lager' ? 'Antes de ' : 'Después de ') + (r.typ === 'lager' ? K.info(n.id).namn : r.vad);
  el.innerHTML = '<div class="kr-omruta"><label for="kr-sparnamn">¿Cómo se va a llamar la partida?</label><input id="kr-sparnamn" class="mo-falt" style="margin:6px 0" maxlength="60" value="' + esc(forslag).replace(/"/g, '&quot;') + '">' +
    '<div><button class="knapp liten gron" data-kr="spara-ja">Guardar</button><button class="knapp liten" data-kr="spara-nej">Cancelar</button></div></div>';
  var i = el.querySelector('input'); if (i && !TEST) try { i.focus(); i.select(); } catch (e) {}
}
function sparKnapp() {
  var r = K.farSpara(S); if (!r) return '';
  return '<div class="kr-krav ok" id="kr-sparplats">' + esc(r.typ === 'lager' ? 'El campamento está bien montado. Puedes guardar antes de la batalla.' : 'La misión de élite terminó. Puedes guardar.') + ' <button class="knapp liten" data-kr="spara">Guardar la guerra</button><div id="kr-sparfraga"></div></div>';
}
function lagerRad(n) {
  if (!K.kanSlaLager(S) || !FT.MUI || !FT.MUI.lagerForeSlag) return '';
  var l = K.lagerNu(S);
  if (!l) return '<details class="kr-forkl"><summary>Montar el campamento antes de la batalla</summary><p>Decide dónde van las carpas, las cocinas, las letrinas, el agua y el hospital. Un campamento bien montado te da derecho a guardar antes de la batalla. Quien se salta el campamento tiene que arreglárselas sin eso.</p><button class="knapp liten" data-kr="lager">Al lugar del campamento ›</button></details>';
  return l.godkant ? '' : '<div class="kr-krav">El campamento no dio la talla: ' + l.n + ' de ' + l.av + ' en orden, y se necesitan ' + K.LAGER_KRAV + ' además de letrinas, agua y cocinas. No se puede guardar. <button class="knapp liten" data-kr="lager">Rehacer el campamento</button></div>';
}
function slaLager(n) {
  FT.MUI.lagerForeSlag(n.id, K.info(n.id).namn, function (res) {
    FT.UI.tillKampanj();
    if (res && !S.slut && S.pos === n.id) { var b = K.lagerBetyg(res.B, res.L); K.lagerKlart(S, b); spara(); if (window.PulsenUI) PulsenUI.toast(b.godkant ? 'El campamento está bien montado: ' + b.n + ' de ' + b.av + '. Puedes guardar antes de la batalla.' : 'El campamento no dio la talla: ' + b.n + ' de ' + b.av + '.'); }
    rita();
  });
}

// ═════════ Uppdragen knackar på ═════════
function modalOppen() { return (window.PulsenUI && PulsenUI.oppen()) || !!document.querySelector('.pls-bak, #kr-minne, #krita:not(.ut)'); }
// Pilarna hör till kartan så länge inget annat ligger ovanpå
function kartFri() { var h = $('kr-hk'); return pakampanj() && !(h && h.style.display !== 'none') && !document.querySelector('#mo,#krita,#styr-lager,[aria-modal=true]'); }
document.addEventListener('keydown', function (e) {
  var ST = window.STYR, h = $('kr-hk'); if (!ST || e.defaultPrevented || !pakampanj() || ST.pausad() || ST.skriver(e) || document.querySelector('#mo,#krita,[aria-modal=true]')) return;
  if (h && h.style.display !== 'none') { var r = ST.riktning(e); if (e.key === 'Escape') stangHk(); else if (r === 'upp' || r === 'ner') h.scrollBy(0, r === 'ner' ? 90 : -90); else return; e.preventDefault(); return; }
  if (ST.riktning(e)) { var a = document.activeElement; if (a && /^(SUMMARY|A|BUTTON)$/.test(a.tagName)) a.blur(); if (karta) karta.start(); e.preventDefault(); return; }
  var L = document.querySelector('#kr-ruta .kr-val'); if (L && /^[1-9]$/.test(e.key) && ST.valj(e, L)) e.preventDefault();
});
function pakampanj() { var s = $('s-kampanj'); return s && s.style.display !== 'none'; }
function knacka(besok) {
  if (frilage || S.slut || modalOppen() || !pakampanj() || !window.PulsenUI) return;
  var p = K.uppdragPagar(S);      // ett uppdrag som blev avbrutet, till exempel av att sidan laddades om
  if (p) {
    if (p.lage === 'fraga') visaUppdrag(p.u, true);
    else { var bak = PulsenUI.ruta('', ''); genomfor(bak, p.u); kopplaUppdrag(bak, p.u); }
    return;
  }
  var u = K.uppdragNu(S, ext());
  if (u) { visaUppdrag(u); return; }
  if (!besok) return;
  var fore = K.sparat(S, ext());
  PulsenUI.kanske({ uppdatera: rita, efter: function () {
    rita();
    var nu = K.sparat(S, ext()), namn = { teknik: 'Técnica', dipl: 'Diplomacia', folk: 'Apoyo del pueblo' }, delar = [];
    for (var k in namn) if (nu[k] > fore[k]) delar.push(namn[k] + ' +' + (nu[k] - fore[k]));
    if (!delar.length) return;
    var t = 'Guardado: ' + delar.join(', ') + '.', gammal = document.querySelector('.pls-toast');
    if (gammal) gammal.textContent += ' ' + t; else PulsenUI.toast(t);
  } });
}
function visaUppdrag(u, igen) {
  var b = u.besok;
  if (!igen) { K.uppdragVisat(S, u.id); spara(); }
  var bak = PulsenUI.ruta('<div class="pls-topp">' + PulsenUI.figur(b.figur) + '<div><div class="pls-namn">' + esc(b.titel) + '</div><div class="pls-plats">' + esc(b.plats) + '</div></div></div>' +
    '<div class="pls-halsning">' + esc(b.halsning) + (b.halsningSv && b.halsningSv !== b.halsning ? '<small>' + esc(b.halsningSv) + '</small>' : '') + '</div>' +
    '<p class="pls-text">' + esc(b.text) + '</p>' + (b.textEs ? '<p class="pls-text" style="font-size:13.5px;font-style:italic;opacity:.8">' + esc(b.halsningEs) + ' ' + esc(b.textEs) + '</p>' : '') +
    '<div class="pls-knappar"><button class="pls-knapp ja" data-ku="ja">' + esc(b.ja) + '</button><button class="pls-knapp" data-ku="nej">' + esc(b.nej) + '</button></div>',
    'Una misión: ' + u.namn);
  if (FT.Tal && !TEST && !igen) FT.Tal.foljd(['besok_' + u.id + '_1', 'besok_' + u.id + '_2'].filter(FT.Tal.finnsNu));
  kopplaUppdrag(bak, u);
}
function genomfor(bak, u) {
  var mo = !!(u.moment && u.moment !== 'askstenen' && FT.Mo && FT.Mo.finns(u.moment)), spel = mo || !!(u.moment === 'askstenen' && window.AV), sen = !mo && spel && AV.harSparat();
  bak.querySelector('.pls-kort').innerHTML = '<div class="pls-rubrik">' + esc(u.namn) + (spel ? '' : ' <span class="kr-marke kr-skiss">boceto</span>') + '</div>' +
    '<p class="pls-stycke">' + esc(u.kort) + '</p>' +
    '<div class="pls-effekt">' + (spel ? (sen ? 'La tropa de élite está en camino. Lo último que alcanzaron: ' + esc(sen) + '.' : 'Dura ' + esc(u.langd) + '. El juego guarda entre los episodios, y se ve mejor en una pantalla grande.') : 'La misión todavía no está hecha. Elige cómo salió y la guerra sigue.') + '</div>' +
    (spel ? chmRad(chmFor('upp', u.id), 'ku') : '') +
    '<div class="pls-knappar">' + (spel ? '<button class="pls-knapp ja" style="flex-basis:100%" data-ku="spela">' + (sen ? 'Continuar la misión' : 'Jugar la misión') + '</button>' + (K.BYGGE ? '<button class="pls-knapp" data-ku="lyckat">Decidir sin jugar: salió bien</button><button class="pls-knapp" data-ku="dyrt">Salió bien, pero costó caro</button><button class="pls-knapp" data-ku="misslyckat">Fracasó</button>' : '') :
    '<button class="pls-knapp ja" data-ku="lyckat">La misión salió bien</button><button class="pls-knapp" data-ku="dyrt">Salió bien, pero costó caro</button><button class="pls-knapp" data-ku="misslyckat">La misión fracasó</button>') + '</div>';
}
// Spelbart uppdrag (js/aventyr/): körs ovanpå sidan och rapporterar tillbaka hit
function spela(bak, u) {
  if (FT.Tal) FT.Tal.tyst();
  bak.style.display = 'none';
  if (u.moment !== 'askstenen') {
    var ki = krigInfo(null, false); ki.uppdrag = u.id;
    FT.Mo.starta(u.moment, { nod: u.id, uppdrag: true, krig: ki, klar: function (res) { bak.style.display = ''; if (!res || !res.grad) { genomfor(bak, u); return; } utfall(bak, u, K.uppdragSlut(res.grad), true, res.data); } });
    return;
  }
  AV.starta({ klar: function (res) {
    bak.style.display = '';
    if (!res) { genomfor(bak, u); return; }          // pausat: samma kort igen, med Fortsätt
    try { if (res.lyckat && window.GameState && GameState.addRelic) GameState.addRelic({ id: 'tupas_thunder', name: 'La Piedra del Trueno de Tupã', bonus: '+30% de impacto de artillería y tormenta en slag.html' }); } catch (e) {}
    utfall(bak, u, !!res.lyckat);
  } });
}
var SLUTORD = { lyckat: 'La misión salió bien', dyrt: 'Salió bien, pero costó caro', misslyckat: 'La misión fracasó' };
function utfall(bak, u, lyckat, spelat, data) {
  if (lyckat === true) lyckat = 'lyckat'; else if (!lyckat) lyckat = 'misslyckat';
  var not = K.uppdragUtfall(S, u.id, lyckat, data); spara();
  if (FT.Tal && !TEST) FT.Tal.spela('uppdrag_' + u.id + '_' + (lyckat === 'misslyckat' ? 'misslyckat' : lyckat === 'dyrt' && FT.Tal.finnsNu('uppdrag_' + u.id + '_dyrt') ? 'dyrt' : spelat && u.lyckat.spelat ? 'spelat' : 'lyckat'));
  bak.querySelector('.pls-kort').innerHTML = '<div class="pls-rubrik">' + esc(u.namn) + '</div><div class="kr-etik">' + SLUTORD[lyckat] + '</div><p class="pls-stycke">' + esc(lyckat !== 'misslyckat' ? (spelat && u.lyckat.spelat) || u.lyckat.text : u.misslyckat.text) + '</p>' +
    (lyckat === 'dyrt' ? '<p class="pls-stycke">' + esc(u.dyrt || 'Salió, pero no sin pagar un precio.') + '</p>' : '') +
    (not.length ? '<div class="pls-effekt">' + not.map(esc).join(' ') + '</div>' : '') +
    '<div class="pls-knappar"><button class="pls-knapp" data-ku="klar">Volver a la guerra</button></div>' +
    '<p class="pls-stycke" style="font-size:14px;font-style:italic;margin-top:10px">La misión de élite terminó. Puedes guardar la guerra, en la pantalla de la guerra, antes de seguir.</p>';
}
function kopplaUppdrag(bak, u) {
  bak.addEventListener('click', function (ev) {
    var k = ev.target.closest && ev.target.closest('[data-ku]'); if (!k) return;
    var v = k.getAttribute('data-ku');
    if (FT.Tal && v !== 'klar') FT.Tal.tyst();
    if (v === 'nej') { K.uppdragSvar(S, u.id, false); if (pulsPa()) Pulsen.axel(u.axel, -0.6, 'uppdrag_nej:' + u.id); spara(); PulsenUI.stang(bak); rita(); }
    else if (v === 'ja') { K.uppdragSvar(S, u.id, true); if (pulsPa()) Pulsen.axel(u.axel, 1.6, 'uppdrag_ja:' + u.id); spara(); genomfor(bak, u); }
    else if (v === 'spela') spela(bak, u);
    else if (v === 'chm') { bak.style.display = 'none'; spelaChm(k.getAttribute('data-m'), function () { bak.style.display = ''; genomfor(bak, u); }); }
    else if (v === 'lyckat' || v === 'misslyckat' || v === 'dyrt') utfall(bak, u, v);
    else if (v === 'klar') { PulsenUI.stang(bak); rita(); }   // högst en knackning per steg
  });
}
// ═════════ Minnesstunden ═════════
function minnesstund(n, klar) {
  if (FT.Tal) FT.Tal.tyst();
  var rader = K.text(n), lugn = TEST || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var d = document.createElement('div'); d.id = 'kr-minne'; if (lugn) d.className = 'lugn';
  d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', 'Un momento de memoria en Acosta Ñu');
  d.innerHTML = '<div class="kr-minne-inne">' + rader.map(function (t, i) { return '<p style="animation-delay:' + (i * 3) + 's">' + esc(t) + '</p>'; }).join('') +
    '<button class="lank" data-kr="minne-klar" style="animation-delay:' + (rader.length * 3 + 1.5) + 's">Seguir adelante</button></div>';
  document.body.appendChild(d);
  d.addEventListener('click', function (ev) { if (ev.target.closest('[data-kr=minne-klar]')) { d.parentNode.removeChild(d); klar(); } });
}

// ═════════ Slutet ═════════
function styckaUpp(text) {
  var m = text.match(/[^.!?]+[.!?]+(\s|$)/g) || [text], ut = [], nu = '';
  m.forEach(function (s) { if ((nu + s).length > 230 && nu) { ut.push(nu.trim()); nu = ''; } nu += s; });
  if (nu.trim()) ut.push(nu.trim());
  return ut;
}
function ant(n, en, flera) { return n + ' ' + (n === 1 ? en : flera); }
function talText(id) { var r = FT.TAL && FT.TAL.rad ? FT.TAL.rad(id) : null; return r ? r.text : ''; }
function slutSkarm(typ, s) {
  var sl = K.SLUT[typ], ids = [], h, exil = s && s.exil;
  var tidigt = !!(s && s.tidigt);
  if (!tidigt) ids.push(exil ? sl.talExil : sl.tal);
  if (s && s.sjukhus && (typ === 'mildare' || typ === 'historia')) ids.push('slut_sjukhus');
  var fred = s && typ === 'bordet' && s.ar === 1866 ? S.flag.fred : null, pris = '';
  if (fred) {
    ids = ['slut_fred_1866', fred.lopez ? 'slut_fred_lopez' : 'slut_fred_land'];
    var pl = [fred.land === 2 ? 'Misiones y el Chaco hasta el Pilcomayo' : fred.land === 1 ? 'Misiones' : null, fred.flod === 2 ? 'navegación libre para todas las banderas y sin la cadena de Humaitá' : fred.flod === 1 ? 'navegación libre para los buques argentinos' : null, fred.lopez ? 'la renuncia del mariscal' : null].filter(Boolean);
    pris = '<p class="kr-slutp" style="font-style:italic">Lo que pusiste sobre la mesa en el palmar: ' + esc(pl.join(', ')) + '.</p>';
  }
  h = '<div class="under">' + (typ === 'dolt' ? 'Después de tres guerras' : 'El final de la guerra · ' + (s ? s.ar : '')) + '</div><h1>' + esc(exil ? 'El exilio' : tidigt ? 'Perdida en 1867' : sl.rubrik) + '<span class="kr-marke kr-utkast">borrador</span></h1>';
  if (tidigt) h += ['¿Y si…? En febrero de 1867 los aliados entran en Asunción. La guerra terminó tres años antes que en la historia, y terminó con una derrota.', 'Más gente pudo vivir. Los muchachos que en la historia estuvieron en la llanura de Acosta Ñu nunca fueron allá. Pero la deuda, las fronteras y los soldados extranjeros en las calles llegaron igual, solo que antes.', 'Nadie sabe qué habría sido del país si alguien le hubiera preguntado a la gente a tiempo.'].map(function (t) { return '<p class="kr-slutp">' + esc(t) + '</p>'; }).join('');
  ids.forEach(function (id) { h += styckaUpp(talText(id)).map(function (t) { return '<p class="kr-slutp">' + esc(t) + '</p>'; }).join(''); });
  h += pris;
  // Det som finns kvar: efter ett förlorat krig är det här svaret på vad det var till för (K.efterord)
  var eft = s && !tidigt && (typ === 'historia' || typ === 'mildare') && FT.Kvar ? K.efterord(S) : null;
  if (eft) {
    var bast = Math.max(sett.kvarBast || 0, eft.kvar.summa); if (bast !== sett.kvarBast) { sett.kvarBast = bast; skriv(SETTNYCKEL, sett); }
    h += '<h2 style="margin-top:22px">Lo que queda</h2><div id="sl-kvar">' + FT.Kvar.ruta(eft.kvar) + '</div><p class="kr-ej">Así fue en tu guerra. El medidor se detuvo en ' + eft.kvar.summa + (bast > eft.kvar.summa ? ', y tu mejor marca hasta ahora es ' + bast : '') + '.</p>' +
      eft.rader.map(function (r) { return '<p class="kr-slutp"><b>' + esc(r.namn) + '.</b> ' + esc(r.text) + '</p>'; }).join('') + '<p class="kv-sist">' + esc(eft.sist) + '</p>' +
      '<p class="kr-slutp">Ocho años después queda una batalla, y se libra con papeles.</p><button class="knapp gron" data-kr="washington">Washington 1878 ›</button>';
  }
  // Hur det gick i verkligheten: efter det historiska slutet, och efter ett mildare, står det öppet. Efter de andra sluten får den som vill fälla ut det.
  if (typ !== 'dolt' && s) {
    var sist = S.logg.filter(function (l) { return l.id; }).pop(), sf = sist ? berFor(sist.id, sist.grad) : null, sn = sist && K.nod(sist.id), facit = (sf && sf.hist && !tidigt ? histRuta(sf.hist, sn && sn.hyp) : '') + ((!sf || !sf.hist || sist.id.indexOf('cerro') < 0) ? histRuta(berRad('ber_cerro_hist')) : '') + histRuta(berRad('slut_efterat')) + histRuta(berRad('slut_brasilien'));
    if (typ === 'historia' && !tidigt) h += facit + '<p class="kr-slutp" style="font-style:italic">' + esc(talText('slut_dolores')) + '</p>'; else h += '<details class="kr-facitlada"><summary>¿Cómo fue en la realidad?</summary>' + facit + '</details>';
  }
  var stn = typ === 'dolt' ? null : typ, flicka = typ === 'mildare' && !!(s && s.sjukhus);          // flickan från Piribebuy står på perrongen
  if (exil && FT.Krita) { stn = 'exil'; h += '<div class="kt-slutbild" id="sl-station"></div>'; }
  else if (stn && FT.Krita) { ids.push('slut_station_' + stn); if (flicka) ids.push('slut_station_flickan'); h += '<div class="kt-slutbild" id="sl-station"></div>'; }
  h += '<button class="tal-knapp" data-kr="slutlas" data-ids="' + ids.join(',') + '" style="display:none">🔊 Escuchar</button>';
  if (typ !== 'dolt' && s) {
    var slag = S.logg.filter(function (l) { return l.grad && K.nod(l.id).typ !== 'samtal'; }), rak = { lysande: 0, seger: 0, taktisk: 0, nederlag: 0 };
    slag.forEach(function (l) { rak[l.grad]++; });
    var delar = [], lyckade = S.logg.filter(function (l) { return l.upp && l.lyckat; }).length;
    if (rak.lysande) delar.push(ant(rak.lysande, 'victoria brillante', 'victorias brillantes'));
    if (rak.seger) delar.push(ant(rak.seger, 'victoria', 'victorias'));
    if (rak.taktisk) delar.push(ant(rak.taktisk, 'victoria táctica', 'victorias tácticas'));
    if (rak.nederlag) delar.push(ant(rak.nederlag, 'derrota', 'derrotas'));
    h += '<p class="kr-facit">Tu guerra: ' + S.logg.filter(function (l) { return l.id; }).length + ' pasos, ' + slag.length + ' batallas y episodios' + (delar.length ? ' (' + delar.join(', ') + ')' : '') +
      ' y ' + ant(lyckade, 'misión cumplida', 'misiones cumplidas') + '.</p>';
    h += '<div id="sl-brev"></div>';
  }
  h += '<div class="kr-sett"><span>Finales que has visto:</span>' + K.SLUTORDNING.map(function (k) { return '<span class="kr-akt' + (sett[k] ? ' nu' : '') + '">' + (k === 'dolt' && !sett[k] ? '?' : esc(K.SLUT[k].namn)) + '</span>'; }).join('') + '</div>';
  h += oklartRad(sl.oklart);
  if (typ !== 'dolt' && K.doltOppet(sett)) h += '<button class="knapp gron" data-kr="dolt">El final oculto ›</button>';
  h += '<button class="knapp" data-kr="slut-tillbaka">Ver el camino que recorriste</button><button class="knapp" data-kr="om">Empezar la guerra de nuevo</button><div id="sl-omfraga"></div>';
  $('sl-inne').innerHTML = h;
  FT.UI.visa('s-slut'); visarSlut = true;
  $('s-slut').scrollTop = 0;
  if (eft) FT.Kvar.borja($('sl-kvar'), eft.kvar, { gryning: true, by: true });
  if ($('sl-station')) stationNar($('sl-station'), stn, flicka);
  if (window.PulsenUI && $('sl-brev')) PulsenUI.brev($('sl-brev'));
  if (FT.Tal) FT.Tal.finns(ids[0]).then(function (f) { var b = $('sl-inne').querySelector('[data-kr=slutlas]'); if (f && b) { b.style.display = ''; FT.Tal.foljd(ids); } });
}
// Stationen börjar ritas först när spelaren har läst sig ner till den
function stationNar(el, typ, flicka) {
  el.style.minHeight = Math.round((el.clientWidth || 600) * 0.64) + 'px';
  function nu() { el.style.minHeight = ''; FT.Krita.slutbild(el, typ, { flicka: flicka }); }
  if (!window.IntersectionObserver) return nu();
  var o = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { o.disconnect(); nu(); } }, { threshold: 0.3 }); o.observe(el);
}
U.visaSlut = function () {
  if (!S.slut) return;
  S.slut.visad = true; spara();
  if (FT.Ljud && !TEST) try { FT.Ljud[S.slut.typ === 'historia' || S.slut.typ === 'mildare' ? 'sorg' : 'fanfar'](); } catch (e) {}
  slutSkarm(S.slut.typ, S.slut);
};
function visaDolt() {
  if (!K.doltOppet(sett)) return; sett.dolt = (sett.dolt || 0) + 1; skriv(SETTNYCKEL, sett);
  function talet() { slutSkarm('dolt', null); ritaTavla(); if (FT.Tal && !TEST) FT.Tal.foljd([K.SLUT.dolt.tal].filter(FT.Tal.finnsNu)); }
  if (FT.Mo && FT.Mo.finns('dolt')) FT.Mo.starta('dolt', { klar: talet }); else talet();
}
// Teckningen från det dolda slutet står kvar på tavlan
function ritaTavla() {
  var e = $('kr-akter') || $('kr-nu'); if (!e || !e.parentNode) return; var bild = null; try { bild = localStorage.getItem('falttag_tavlan_v1'); } catch (x) {}
  var d = $('kr-tavla'); if (!bild) { if (d) d.remove(); return; }
  if (!d) { d = document.createElement('div'); d.id = 'kr-tavla'; d.style.cssText = 'margin:10px 0;text-align:center'; e.parentNode.insertBefore(d, e); }
  d.innerHTML = '<img alt="Tu dibujo en el pizarrón" style="max-width:min(100%,360px);border:6px solid #5a3c20;border-radius:3px;display:block;margin:0 auto"><div class="under" style="margin-top:4px">El pizarrón del aula. Tu dibujo sigue ahí.</div>'; d.querySelector('img').src = bild;
}

// ═════════ Börja om, oklart-listan ═════════
function omFraga(el) {
  el.innerHTML = '<div class="kr-omruta">¿Empezar la guerra desde el prólogo? Se borran el camino recorrido, los visitantes y lo que has guardado' + (HELA ? ', y también la investigación, los tratados y el gran mapa' : '') + '. Los finales que has visto y tus mejores batallas se conservan.' +
    '<div><button class="knapp liten" data-kr="om-ja">Sí, empezar de nuevo</button><button class="knapp liten" data-kr="om-nej">No</button></div></div>';
}
function borjaOm() {
  S = K.nytt(); samtal = null; hoppar = false; visarSlut = false; mellan = null; spara(); if (window.AV) AV.glom();
  if (window.Pulsen && !TEST) Pulsen.nollstall();
  if (!TEST) try { localStorage.removeItem(GSNYCKEL); localStorage.removeItem('falttag_chile_v1'); if (window.GameState) GameState.init(); } catch (e) {}
  kartNod = null; forstaKarta = true;
  FT.UI.tillKampanj();
}
function visaOklart() {
  if (!window.PulsenUI) return;
  var ok = K.oklart(), h = '<p class="pls-stycke">Esto todavía no está decidido. La misma lista está en docs/KRIGETS_TRAD.md, y los puntos que pertenecen a un lugar del árbol están también en el cuadro El árbol de la guerra.</p>' +
    '<div class="pls-knappar" style="margin-bottom:12px"><button class="pls-knapp" data-ku="stang">Cerrar</button></div>';
  ok.forEach(function (o, i) { h += '<div class="pls-effekt"><b>' + o.nr + '. ' + esc(o.var) + '</b><br>' + esc(o.fraga) + '</div>'; });
  h += '<div class="pls-knappar"><button class="pls-knapp" data-ku="stang">Cerrar</button></div>';
  var bak = PulsenUI.ruta(h, 'Sin definir: ' + ok.length + (ok.length === 1 ? ' pregunta' : ' preguntas'));
  bak.addEventListener('click', function (ev) { if (ev.target.closest && ev.target.closest('[data-ku=stang]')) PulsenUI.stang(bak); });
}

// ═════════ Tryck ═════════
function tryck(ev) {
  var b = ev.target.closest && ev.target.closest('[data-kr]'); if (!b) return;
  var a = b.getAttribute('data-kr'), n = K.nu(S);
  if (FT.Ljud) { try { FT.Ljud.vack(); FT.Ljud.klick(); } catch (e) {} }
  if (a === 'ruta') { var kr = $('kr-ruta'); if (kr.classList.contains('gomd')) visaRuta(0); else { kr.classList.toggle('liten'); grepp(); synka(0.7); } return; }
  if (a === 'hk') { oppnaHk(); return; }
  if (a === 'hk-stang') { stangHk(); if (karta) karta.start(); return; }
  if (a === 'kartvy') { if (karta) { if (karta.arHela()) karta.uppdraget(); else karta.hela(); vyKnapp(); } return; }
  if (a === 'lage-stang') { if (karta) karta.markera(null); return; }
  if (a === 'ber-las') { mellanTal(); return; }
  if (a === 'ber-vidare') {      // kartan flyttar fram trupperna, och sedan kommer nästa uppdrag upp
    mellan = null; if (FT.Tal) FT.Tal.tyst();
    if (!lugnt()) gomRuta(true);
    visaRuta(lugnt() ? 0 : 1500, function () { if (!S.slut) setTimeout(knacka, TEST ? 0 : 450, true); });
    setTimeout(function () { rita(); upp(); }, lugnt() ? 0 : 380);      // rutan byter innehåll först när den har glidit undan
    return;
  }
  if (a === 'fortsatt') { if (n.minne) minnesstund(n, function () { avgor(null); }); else avgor(null); }
  else if (a === 'prolog') FT.Krita.prolog({ knapp: 'Seguir ›', klar: function () { if (!S.slut && K.nu(S).krita) avgor(null); } });
  else if (a === 'prolog-igen') FT.Krita.prolog({ knapp: 'Volver ›' });
  else if (a === 'mo') startaMoment(n);
  else if (a === 'mo2' && n.svarBana) startaMoment(n, n.svarBana.spel);
  else if (a === 'mo-forbi') avgor(null);
  else if (a === 'strid') { if (FT.Tal) FT.Tal.tyst(); AV.starta({ fritt: true, strid: true, klar: function () { rita(); } }); }
  else if (a === 'washington') FT.Mo.starta('washington', { fritt: true, kvar: K.kvar(S), krig: krigInfo(null, false), klar: function () {} });
  else if (a === 'mofritt') U.spelaFritt(b.getAttribute('data-s'), b.getAttribute('data-m'));
  else if (a === 'chm') spelaChm(b.getAttribute('data-m'), function () { rita(); });
  else if (a === 'las') { if (FT.Tal) FT.Tal.foljd(K.tal(n)); }
  else if (a === 'slutlas') { if (FT.Tal) FT.Tal.foljd(b.getAttribute('data-ids').split(',')); }
  else if (a === 'val') {
    var v = K.valj(S, b.getAttribute('data-v'), ext());
    var def = n.val.filter(function (x) { return x.id === v.id; })[0];
    if (pulsPa() && def && def.puls) Pulsen.axel(def.puls[0], def.puls[1], 'elección:' + v.id);
    efterSteg(n, false); rita(); upp();
    if (S.slut) setTimeout(function () { U.visaSlut(); }, TEST ? 0 : 500); else setTimeout(knacka, TEST ? 0 : 500, false);
  }
  else if (a === 'utfall') avgor(b.getAttribute('data-g'), false);
  else if (a === 'spela') FT.UI.brief(n.id);
  else if (a === 'hoppa') { hoppar = true; ritaNu(); }
  else if (a === 'lager') slaLager(n);
  else if (a === 'spara') sparRuta($('kr-sparfraga'));
  else if (a === 'spara-nej') { var sf = b.closest('.kr-omruta'); if (sf) sf.remove(); }
  else if (a === 'spara-ja') { var inp = $('kr-sparnamn'), ut = U.sparaSom(inp ? inp.value : ''), box = b.closest('.kr-omruta'); if (box) box.outerHTML = '<div class="kr-omruta">' + esc(ut.ok ? 'Guardado como "' + ut.post.namn + '". Lo encuentras en Más.' : ut.fel) + '</div>'; ritaMer(); }
  else if (a === 'ladda') { var lf = $('kr-laddfraga'); if (lf) lf.innerHTML = '<div class="kr-omruta">¿Cargar "' + esc(b.getAttribute('data-n')) + '"? La guerra que juegas ahora se reemplaza.<div><button class="knapp liten" data-kr="ladda-ja" data-id="' + b.getAttribute('data-id') + '">Sí, cargar</button><button class="knapp liten" data-kr="spara-nej">No</button></div></div>'; }
  else if (a === 'ladda-ja') U.ladda(b.getAttribute('data-id'));
  else if (a === 'spar-bort') { U.taBortSparad(b.getAttribute('data-id')); ritaMer(); }
  else if (a === 'satsa') { if (K.satsa(S, b.getAttribute('data-s'), ext())) { spara(); rita(); } }
  else if (a === 'ohoppa') { hoppar = false; ritaNu(); }
  else if (a === 'samtal-start') { samtal.i = 0; ritaSamtal(n); }
  else if (a === 'samtal-val') { var val = n.samtal.rundor[samtal.i].val[+b.getAttribute('data-k')]; samtal.p += val.p; samtal.svar = val.svar; samtal.i++; ritaSamtal(n); }
  else if (a === 'samtal-klar') { if (pulsPa()) Pulsen.signal('samtal'); avgor(b.getAttribute('data-g'), false); }
  else if (a === 'slut') U.visaSlut();
  else if (a === 'slut-tillbaka') { visarSlut = false; FT.UI.tillKampanj(); if ($('kr-vagen')) $('kr-vagen').open = true; oppnaHk(); }
  else if (a === 'dolt') visaDolt();
  else if (a === 'oklart') visaOklart();
  else if (a === 'om') {
    var of = visarSlut ? $('sl-omfraga') : $('kr-omfraga');
    if (!visarSlut && $('kr-mer')) { $('kr-mer').open = true; oppnaHk(); }
    omFraga(of);
    try { of.scrollIntoView({ block: 'center' }); } catch (x) {}
  }
  else if (a === 'om-nej') { if ($('kr-omfraga')) $('kr-omfraga').innerHTML = ''; if ($('sl-omfraga')) $('sl-omfraga').innerHTML = ''; }
  else if (a === 'om-ja') { borjaOm(); if (FT.Krita && !TEST) FT.Krita.prolog({ knapp: 'Seguir ›', klar: function () { if (!S.slut && K.nu(S).krita) avgor(null); } }); }
}
document.addEventListener('click', tryck);

// Fritt spel utan knapp: samma start som knapparna under Spela fritt. Används av direktlänkarna (ft_direkt.js).
U.spelaFritt = function (spel, mottagare, extra) {
  var o = { fritt: true, uppdrag: !!K.UPPDRAG.filter(function (u) { return u.moment === spel; })[0], krig: krigInfo(mottagare ? { mottagare: mottagare } : null, true), klar: function () { rita(); } };
  if (extra) for (var k in extra) o[k] = extra[k];
  return FT.Mo.starta(spel, o);
};
// Ett slut utan att ha spelat dit. Ingenting sparas, och raden om "ditt krig" räknas på det sparade kriget.
U.slutFritt = function (typ) {
  if (!K.SLUT[typ]) return false;
  slutSkarm(typ, typ === 'dolt' ? null : { typ: typ, ar: { svard: 1868, bordet: 1867, folket: 1869, mildare: 1869, historia: 1870 }[typ] });
  return true;
};

// Kartan och rutan för en viss nod, utan att man spelar sig dit (direktlänken ?moment=karta&m=tuyuti, se ft_direkt.js).
// grad: visa berättaren efter noden i stället (seger, nederlag, eller alla för noder utan betyg). Ingenting sparas.
U.visaKarta = function (nodId, grad) {
  var n = K.nod(nodId); if (!n || n.typ === 'dorr') return false;      // en dörr är ett slut och ingen plats att stå på
  frilage = true; S = K.nytt(); S.pos = nodId; samtal = null; hoppar = false; mellan = null;
  if (grad) { var g = K.RANG[grad] != null ? grad : null, b = berFor(nodId, g); if (b) mellan = { nod: nodId, grad: g, b: b, not: [] }; }
  stangHk(); gomRuta(); kartNod = null; rita(true); visaRuta(lugnt() ? 0 : 1200);
  return true;
};
U.hela = HELA;
U._test = {
  S: function () { return S; }, K: K, ext: function (o) { extTest = o; }, sparat: function () { return K.sparat(S, ext()); },
  rita: rita, knacka: function (besok) { knacka(!!besok); }, avgor: function (g) { avgor(g, false); }, nytt: function () { S = K.nytt(); samtal = null; hoppar = false; mellan = null; rita(); },
  mellan: function () { return mellan; }, karta: function () { return karta; },
  sett: function () { return sett; }
};
})();
