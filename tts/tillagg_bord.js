/* Äntringen av pansarskeppet (js/falttag/ft_bord_logik.js, ft_bord.js, ft_kanoter.js): nya rader till röstmanuset.
   Männen viskar sina svar när de får en order, berättaren säger vad som händer på däck, och Toro
   har fyra repliker i scenen efteråt. Spelet hittar rösten på den svenska texten (ljud/tal/textindex.json),
   så texterna här måste vara exakt de som visas. Raderna med namn görs ur samma mallar som spelet använder. */
'use strict';
var path = require('path');
module.exports = function (FT, roller, lagg) {
  require(path.join(__dirname, '..', 'js', 'falttag', 'ft_bord_logik.js'));
  var B = FT.Bord, PY = ', Paraguayan Spanish accent', sc = 'Kanoterna: ombord';
  function roll(k, namn, rost, stil) { if (!roller[k]) roller[k] = { namn: namn, rost: rost, stil: stil }; }
  roll('bord_silvestre', 'Korpral Silvestre Núñez (kanoterna)', 'Algenib', 'in Spanish, a hard, quiet veteran corporal of 45, few words, low and flat' + PY);
  roll('bord_ramon', 'Ramón Ayala, timmerman (kanoterna)', 'Orus', 'in Spanish, a steady, gentle carpenter of 40, soft-spoken' + PY);
  roll('bord_kai', 'Ka\u2019i (kanoterna)', 'Puck', 'in Spanish, a quick, eager young man of nineteen' + PY);
  roll('bord_toro', 'Vicente Benítez, Toro (kanoterna)', 'Fenrir', 'in Spanish, a big, hearty labourer of 35 with a rumbling voice, easily amused' + PY);
  roll('bord_practico', 'José Cardozo, Práctico (kanoterna)', 'Charon', 'in Spanish, a dry, weathered river pilot of 50 who has seen the world' + PY);
  function V(id, r, k, es, sv, scen) { lagg({ id: id, scen: scen || sc, roll: r, sprak: 'es', kansla: k, text: es, sv: sv, kalla: 'tts/tillagg_bord.js' }); }
  // ── männens svar på en order (viskade) ──
  var ES = {
    silvestre: { vakt: 'No me va a oír.', lucka: 'Yo acuño.', ankare: 'Al cabrestante.', roder: 'Yo tomo el timón.', folj: 'Detrás de usted.', vanta: 'Me quedo echado.' },
    ramon: { vakt: 'Si hay que hacerlo.', lucka: 'Las escotillas son mías.', ankare: 'Ayudo en las barras.', roder: 'Yo sostengo el timón.', folj: 'Voy con usted.', vanta: 'Espero.' },
    kai: { vakt: 'Ni me va a ver.', lucka: 'Voy corriendo.', ankare: 'Ya estoy allá.', roder: 'A popa, en dos respiros.', folj: 'Como una sombra.', vanta: 'Quieto como una isla.' },
    toro: { vakt: 'A ese lo levanto por la borda.', lucka: 'Me le siento encima.', ankare: 'Denme las barras.', roder: 'El timón. Nunca agarré uno.', folj: 'Vaya adelante, usted.', vanta: 'Puedo esperar. No mucho.' },
    practico: { vakt: 'Soy práctico, no matarife. Pero sí.', lucka: 'Yo la sostengo.', ankare: 'Sé dónde está el linguete.', roder: 'El timón es mío.', folj: 'Voy detrás suyo.', vanta: 'Aguardo.' }
  };
  B.NAMNGIVNA.forEach(function (id) { B.SYSSLOR.forEach(function (s) { var sv = B.kvitto(id, s); if (!sv || !ES[id][s]) throw new Error('Saknar svar: ' + id + ' ' + s); V('bord_' + id + '_' + s, 'bord_' + id, 'viska', ES[id][s], sv); }); });
  lagg({ id: 'bord_practico_svara', scen: sc, roll: 'bord_practico', sprak: 'pt', kansla: 'lu', text: 'Tudo bem! Foi só o gato.', sv: B.kvitto('practico', 'svara'), stil: 'in Brazilian Portuguese, calling out casually and a little sleepily across a dark deck, as if he belonged on the ship', kalla: 'tts/tillagg_bord.js' });
  // ── berättaren på däck ──
  var n = 0; function Be(k, es, sv, scen) { V('bord_b' + (++n), 'berattare', k, es, sv, scen); }
  Be('lu', 'Están echados en el castillo de proa, a oscuras. Nadie oyó nada.', 'Ni ligger på backen i mörkret. Ingen har hört något.');
  Be('lu', 'La cubierta está vacía. Bajo las escotillas duerme la tripulación.', 'Däcket är tomt. Under luckorna sover besättningen.');
  Be('angel', 'El buque despierta. Golpean bajo las escotillas.', 'Skeppet vaknar. Det bultar under luckorna.');
  [['fören', 'de proa'], ['mitten', 'del medio'], ['aktern', 'de popa']].forEach(function (l) {
    Be('lu', 'La escotilla ' + l[1] + ' quedó acuñada.', 'Luckan i ' + l[0] + ' är kilad.');
    Be('angel', 'Las cuñas ' + l[1] + ' ceden. Alguien tiene que ir.', 'Kilarna i ' + l[0] + ' släpper. Någon måste dit.');
    Be('br', '¡Revienta la escotilla ' + l[1] + '! La tripulación sube a cubierta.', 'Luckan i ' + l[0] + ' slås upp! Besättningen kommer upp på däck.');
  });
  Be('all', 'El cabrestante gira. La cadena suena en el escobén.', 'Ankarspelet går. Kättingen skramlar genom klyset.');
  Be('angel', 'No hay nadie en el cabrestante. Manda a alguien.', 'Ingen står vid ankarspelet. Skicka dit någon.');
  Be('angel', '¡Ahora! ¡Leven anclas!', 'Nu. Lätta ankar!');
  Be('br', '¡Un tiro! Se oye en todo el río.', 'Ett skott! Det hörs över hela floden.');
  Be('lu', 'Abajo se hace silencio un rato.', 'Det blir tyst där nere en stund.');
  Be('all', 'Te ve un centinela.', 'En vakt har fått syn på dig.');
  Be('all', 'Estás herido.', 'Du är sårad.');
  Be('so', 'Caes.', 'Du faller.');
  Be('lu', 'La flecha pega en el hierro.', 'Pilen slår i järnet.', 'Kanoterna: bågen');
  Be('lu', 'La flecha se pierde en la noche.', 'Pilen försvinner i natten.', 'Kanoterna: bågen');
  Be('lu', 'El brazo no da más. Baja el arco.', 'Armen orkar inte längre. Bågen sänks.', 'Kanoterna: bågen');
  // raderna med namn: samma mallar som i ft_kanoter.js
  B.NAMNGIVNA.forEach(function (id) {
    var k = B.FOLK[id].kort, e = k.replace('\u2019', '\u2019');
    V('bord_n_' + id + '_tyst', 'berattare', 'lu', e + ' derriba a un centinela. No se oye nada.', k + ' fäller en vakt. Inget hörs.');
    V('bord_n_' + id + '_vakt', 'berattare', 'all', e + ' tumba a su centinela.', k + ' får ner sin vakt.');
    V('bord_n_' + id + '_rop', 'berattare', 'angel', 'El centinela alcanza a gritar antes de que ' + e + ' lo calle.', 'Vakten hinner ropa innan ' + k + ' får tyst på honom.');
    V('bord_n_' + id + '_sedd', 'berattare', 'all', 'Un centinela vio a ' + e + '.', 'En vakt har fått syn på ' + k + '.');
    V('bord_n_' + id + '_sarad', 'berattare', 'all', e + ' está herido.', k + ' är sårad.');
    V('bord_n_' + id + '_faller', 'berattare', 'so', e + ' cae.', k + ' faller.');
  });
  // ── Cuatí och kapten Genes under stäven ──
  V('kanot_8', 'cuati', 'angel', 'Solo agarró su canoa. A Silvestre se lo lleva la corriente, en lo oscuro.', 'Bara din kanot tog. Silvestre driver förbi i mörkret.', 'Kanoterna');
  // ── scenen efteråt: Toro med rommen ──
  var ef = 'Kanoterna: efteråt', T = FT.BordRepliker;
  [['gl', 'Vamos. Ven a festejar un poco con nosotros.'], ['st', '¡Si tomamos un maldito acorazado entero!'], ['gl', 'Imagínate cuando entremos con él en Asunción y se lo mostremos a López. Carajo, las medallas que nos van a dar.'], ['va', 'Vamos, hombre. Toma un poco de caña.']]
    .forEach(function (q, i) { V('bord_efter_' + (i + 1), 'bord_toro', q[0], q[1], T[i], ef); });
};
