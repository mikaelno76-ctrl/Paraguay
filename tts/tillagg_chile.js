/* Resan till Chile (js/falttag/ft_chile_manus.js): berättelsens stycken till röstmanuset.
   Varje stycke får ett id efter sin egen text (chile_ + sex tecken), så att id:t står sig när manuset
   ändras runt omkring. Spelet hittar rösten på texten (ljud/tal/textindex.json). Vem som talar står
   som märke först i stycket i manuset. Spanskan ligger i tts/spanska/del11.json.
   Övningarnas tips och resultatrutor läses inte upp.
   De nya delarna (ft_chile_manus2.js): presentationen i del13.json, resten i del14.json. */
'use strict';
var path = require('path'), krypto = require('crypto');
module.exports = function (FT, roller, lagg) {
  require(path.join(__dirname, '..', 'js', 'falttag', 'ft_chile_manus.js'));
  // den utfyllda resan: presentationen, rådgivarna, källaren, sjukhuset, matchen, inbjudningarna, minnena och avskedet
  var utfylld = require('fs').existsSync(path.join(__dirname, '..', 'js', 'falttag', 'ft_chile_manus2.js')); if (utfylld) require(path.join(__dirname, '..', 'js', 'falttag', 'ft_chile_manus2.js'));
  var C = FT.CHILE;
  function roll(k, namn, rost, stil) { if (!roller[k]) roller[k] = { namn: namn, rost: rost, stil: stil }; }
  roll('perez', 'President José Joaquín Pérez (Chile)', 'Sadachbia', 'in Latin American Spanish, a jovial, warm and amused Chilean statesman in his sixties, unhurried, with a chuckle in the voice, educated Santiago accent');
  roll('tomas', 'Tomás (presidentens gudson)', 'Puck', 'in Latin American Spanish, an eager, slightly breathless young man of twenty, Chilean accent');
  roll('chile_rencoret', 'Evaristo Rencoret (presidentens sekreterare)', 'Sadaltager', 'in Latin American Spanish, a small, precise, dry and kindly civil servant of 55, Chilean accent, speaking low as if taking someone aside');
  roll('chile_urrutia', 'Kapten Urrutia (lansiärerna)', 'Fenrir', 'in Latin American Spanish, a brave, hasty cavalry captain of 30 reporting cheerfully, Chilean accent');
  // känslan: presidenten är road om inget annat sägs, och allvarlig när han ger sina råd
  roll('chile_lagos', 'Lagos (rådgivare, före detta ficktjuv)', 'Puck', 'in Latin American Spanish, a smooth, smiling former pickpocket of 35 from Valparaíso, unhurried and charming, Chilean accent');
  roll('chile_machuca', 'Machuca (rådgivare, sålde samma gruva fyra gånger)', 'Charon', 'in Latin American Spanish, a heavy, sweating swindler of 50 who stumbles when he is honest and is fluent when he lies, Chilean accent');
  roll('chile_recabarren', 'Señora Recabarren (rådgivare, förde tullens böcker i två exemplar)', 'Kore', 'in Latin American Spanish, a precise, dignified bookkeeper of 55, cool and faintly offended, Chilean accent');
  roll('chile_fuenzalida', 'Doktor Fuenzalida (presidentens läkare)', 'Iapetus', 'in Latin American Spanish, a lean, tired and kindly physician of 60 who teaches at the bedside, quiet and exact, Chilean accent');
  roll('chile_sjuk', 'En sjuk man på San Juan de Dios', 'Fenrir', 'in Latin American Spanish, a sick working man in a hospital bed, weak and short of breath, Chilean accent');
  roll('chile_sjuk_kvinna', 'En sjuk kvinna på San Juan de Dios', 'Aoede', 'in Latin American Spanish, a feverish woman in a hospital bed, faint and confused, Chilean accent');
  var KANSLA = { perez: 'road', tomas: 'angel', ask_rojas: 'torr', ask_bloom: 'torr', ask_villalba: 'forv', ask_gomez: 'ir', ask_takeda: 'lu', berattare: 'lu', chile_rencoret: 'all', chile_urrutia: 'st', lopez: 'all', ask_arandu: 'lu',
    chile_lagos: 'slug', chile_machuca: 'nerv', chile_recabarren: 'torr', chile_fuenzalida: 'lu', chile_sjuk: 'tt', chile_sjuk_kvinna: 'tt' };
  var sedd = {};
  function rad(scen, s, k, som) {      // som: rollen, när stycket saknar märke
    var sv = C.ren(s), vem = som || C.vem(s); if (sedd[sv]) return; sedd[sv] = 1;
    if (sv.toLowerCase().replace(/[^a-z0-9åäöéñáíóúü]/g, '').length < 6) return;      // för kort för textindexet ("Sake.", "Nej."): läses inte upp
    var id = 'chile_' + krypto.createHash('sha1').update(sv).digest('hex').slice(0, 6);
    lagg({ id: id, scen: 'Resan till Chile: ' + scen, roll: vem, sprak: 'sv', kansla: k || KANSLA[vem], text: sv, kalla: 'ft_chile_manus.js' });
  }
  function alla(scen, l, k, som) { (l || []).forEach(function (s) { rad(scen, s, k, som); }); }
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
  if (!utfylld) return;
  // ── det nya ──
  var D = 'chile_fuenzalida', Lg = C.LOGN, Ka = C.KALLARE, La = C.LAKARE, Va = C.VAKTEN, Bj = C.BJUD;
  alla('rådgivarna', Lg.rummet.text);
  Lg.varv.forEach(function (V, i) { var s = 'rådgivarna, varv ' + (i + 1); alla(s, V.lage); if (V.vet) rad(s, V.vet); alla(s, V.svar); alla(s, V.ratt); Object.keys(V.fel).forEach(function (k) { alla(s, V.fel[k]); }); });
  ['alla', 'nagon', 'ingen'].forEach(function (k) { alla('rådgivarna, omdömet', Lg.slut[k]); }); rad('rådgivarna, omdömet', Lg.slut.rad, 'all'); rad('rådgivarna, omdömet', Lg.slut.sist, 'all');
  alla('källaren', Ka.trappan.text);
  [Ka.start, Ka.slut].forEach(function (l) { (l || []).forEach(function (r) { rad('källaren', r[1], undefined, 'ask_' + r[0]); }); });
  rad('källaren', Ka.draget, 'all'); rad('källaren', Ka.ropHjalp[1], 'br', 'ask_' + Ka.ropHjalp[0]);
  ['bra', 'fel', 'hjalp', 'ingen'].forEach(function (k) { alla('källaren, efteråt', Ka.efter[k]); });
  alla('sjukhuset', La.salen.text);
  // för kvinnan i säng 12 svarar sköterskan, och det är berättaren som säger det
  La.ov.sangar.forEach(function (S, i) { var s = 'sjukhuset, ' + S.namn.toLowerCase(); rad(s, S.sager, 'tt', !/^[”"«]/.test(S.sager) ? 'berattare' : /kvinna/i.test(S.vem) ? 'chile_sjuk_kvinna' : 'chile_sjuk'); rad(s, S.ser); rad(s, S.bra, undefined, D); Object.keys(S.fel).forEach(function (k) { rad(s, S.fel[k], undefined, D); }); });
  La.ov.stallen.forEach(function (S) { var s = 'sjukhuset, smittvägarna'; rad(s, S.text, undefined, D); rad(s, S.bra, undefined, D); Object.keys(S.fel).forEach(function (k) { rad(s, S.fel[k], undefined, D); }); });
  alla('sjukhuset, till sist', La.ov.barare, 'all', D); alla('sjukhuset, till sist', La.ov.slut);
  alla('presidentens vakt', Va.angen.text); ['vann', 'forlorade', 'hoppade'].forEach(function (k) { alla('presidentens vakt, efter matchen', Va.efterKort[k]); }); rad('lunchen', Va.lunchen.vann); rad('lunchen', Va.lunchen.forlorade);
  C.ORDNING.forEach(function (g) { var B = Bj[g]; alla('inbjudan: ' + B.namn.toLowerCase(), B.text); if (B.avbojt) alla('efter ett nej: ' + B.namn.toLowerCase(), [].concat(B.avbojt)); alla('minnet: ' + B.namn.toLowerCase(), B.minne, 'va'); });
  rad('avskedet', C.HEM2.inget); rad('avskedet', C.HEM2.rest, 'va'); rad('avskedet', C.hemRad({ logn: 1, kallare: 1, lakare: 1, maskin: 1, tork: 1, order: 1, slag: 1, vakten: 1, sjo: 1 }));
  C.ORDNING.forEach(function (g) { rad('hemma', C.SLUTKORT2.rad[g]); }); rad('hemma', C.SLUTKORT2.rest);
};
