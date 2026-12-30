/* Resan till Chile (js/falttag/ft_chile_manus.js): berättelsens stycken till röstmanuset.
   Varje stycke får ett id efter sin egen text (chile_ + sex tecken), så att id:t står sig när manuset
   ändras runt omkring. Spelet hittar rösten på texten (ljud/tal/textindex.json). Vem som talar står
   som märke först i stycket i manuset. Spanskan ligger i tts/spanska/del11.json.
   Övningarnas tips och resultatrutor läses inte upp. */
'use strict';
var path = require('path'), krypto = require('crypto');
module.exports = function (FT, roller, lagg) {
  require(path.join(__dirname, '..', 'js', 'falttag', 'ft_chile_manus.js'));
  // den utfyllda resan (grenen utfylld-tutorial): bara presentationen av elitstyrkan har fått röster än så länge
  var utfylld = require('fs').existsSync(path.join(__dirname, '..', 'js', 'falttag', 'ft_chile_manus2.js')); if (utfylld) require(path.join(__dirname, '..', 'js', 'falttag', 'ft_chile_manus2.js'));
  var C = FT.CHILE;
  function roll(k, namn, rost, stil) { if (!roller[k]) roller[k] = { namn: namn, rost: rost, stil: stil }; }
  roll('perez', 'President José Joaquín Pérez (Chile)', 'Sadachbia', 'in Latin American Spanish, a jovial, warm and amused Chilean statesman in his sixties, unhurried, with a chuckle in the voice, educated Santiago accent');
  roll('tomas', 'Tomás (presidentens gudson)', 'Puck', 'in Latin American Spanish, an eager, slightly breathless young man of twenty, Chilean accent');
  roll('chile_rencoret', 'Evaristo Rencoret (presidentens sekreterare)', 'Sadaltager', 'in Latin American Spanish, a small, precise, dry and kindly civil servant of 55, Chilean accent, speaking low as if taking someone aside');
  roll('chile_urrutia', 'Kapten Urrutia (lansiärerna)', 'Fenrir', 'in Latin American Spanish, a brave, hasty cavalry captain of 30 reporting cheerfully, Chilean accent');
  // känslan: presidenten är road om inget annat sägs, och allvarlig när han ger sina råd
  var KANSLA = { perez: 'road', tomas: 'angel', ask_rojas: 'torr', ask_bloom: 'torr', ask_villalba: 'forv', ask_gomez: 'ir', ask_takeda: 'lu', berattare: 'lu', chile_rencoret: 'all', chile_urrutia: 'st', lopez: 'all', ask_arandu: 'lu' };
  var sedd = {};
  function rad(scen, s, k) {
    var sv = C.ren(s), vem = C.vem(s); if (sedd[sv]) return; sedd[sv] = 1;
    if (sv.toLowerCase().replace(/[^a-z0-9åäöéñáíóúü]/g, '').length < 6) return;      // för kort för textindexet ("Sake.", "Nej."): läses inte upp
    var id = 'chile_' + krypto.createHash('sha1').update(sv).digest('hex').slice(0, 6);
    lagg({ id: id, scen: 'Resan till Chile: ' + scen, roll: vem, sprak: 'sv', kansla: k || KANSLA[vem], text: sv, kalla: 'ft_chile_manus.js' });
  }
  function alla(scen, l, k) { (l || []).forEach(function (s) { rad(scen, s, k); }); }
  if (utfylld) Object.keys(C.STYRKAN).forEach(function (k) { alla('elitstyrkan', C.STYRKAN[k].text); });
  alla('inledningen', C.INTRO, 'va');
  alla('över bergen', C.ANKOMST.berget.text); alla('La Moneda', C.ANKOMST.moneda.text);
  C.SAMTAL.forEach(function (Q, i) { alla('samtalet, fråga ' + (i + 1), Q.lage); Q.val.forEach(function (v) { alla('samtalet, fråga ' + (i + 1), v.svar, v.p > 0 ? 'va' : undefined); }); });
  ['hog', 'mellan', 'lag'].forEach(function (k) { alla('samtalets slut', C.SAMTAL_SLUT[k]); }); rad('samtalets slut', C.SAMTAL_SLUT.rad, 'all');
  alla('gudsonen', C.GUDSON.text);
  alla('tåget', C.SLUPEN.taget.text); alla('hamnen', C.SLUPEN.hamnen.text);
  alla('stranden', C.STRANDEN.plask.text); alla('stranden', C.STRANDEN.veden.text);
  var K = C.KROGEN; alla('stranden', K.rocken.holl); alla('stranden', K.rocken.inte);
  ['granden', 'ratt', 'sjalv', 'nej', 'stalet', 'foljer'].forEach(function (k) { alla('krogen', K[k].text); });
  var OR = C.ORDER; alla('rådgivaren', OR.intro); ['dipl', 'strid'].forEach(function (k) { var X = OR[k]; alla('rådgivaren', X.lage); X.led.forEach(function (l) { rad('rådgivaren', X.ja[l], k === 'dipl' ? 'torr' : 'st'); rad('rådgivaren', X.nej[l], k === 'dipl' ? 'torr' : 'road'); }); alla('rådgivaren', X.dom, 'torr'); }); alla('rådgivaren', OR.slut);
  alla('Playa Ancha', C.FALTET.angen.text); alla('Playa Ancha', C.FALTET.kullen.text);
  var B = C.BUKTEN; alla('lunchen', B.lunchen.text); ['lysande', 'taktisk', 'nederlag'].forEach(function (g) { rad('lunchen', B.lunchen.grad[g]); }); rad('lunchen', B.lunchen.sist);
  alla('bukten', B.redden.text); alla('bukten', B.ombord.text);
  alla('avskedet', C.HEM.kajen.text, 'va'); alla('vägen hem', C.HEM.passet.text, 'all');
  rad('hemma', C.SLUTKORT.ingress); alla('hemma', C.SLUTKORT.rader); rad('hemma', C.SLUTKORT.brev);
};
