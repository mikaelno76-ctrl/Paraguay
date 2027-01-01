/* Fälttåget – uppdraget Papperslapparna (ft_lappar.js). Peka och klicka i tre korta kapitel:
   tryckpressen i källaren, torget och porten vid palatset.

   I varje kapitel lär man känna en människa och hjälper henne: Don Saturio, tryckaren, som saknar
   svärta och bokstaven A. Ña Dolores på torget, som har fått ett brev hon inte kan läsa. Löjtnant
   Aquino vid porten, som har skrivit samma brev elva gånger. De tre står sedan runt omkring i duellen,
   och var och en ger ett argument. Natten är inte hur lång som helst: det man gör tar tid, att titta
   gör det inte. Den som inte hinner klart i ett kapitel får gå vidare utan den människan. */
(function () {
'use strict';
var FT = window.FT, Mo = FT.Mo, U = Mo.U;
var PAHITT = 'El movimiento es invento del juego. Los opositores organizados estaban en Buenos Aires, y unos ochocientos de ellos llegaron a Asunción con el ejército que ocupó la ciudad.';
var NATT = 22;                    // så många handlingar räcker natten till i varje kapitel

var SAKER = {
  skal: 'Un cuenco de barro', skal_sot: 'El cuenco con hollín', linolja: 'Una botella de aceite de linaza', svarta: 'Tinta de imprenta', slev: 'Un cucharón de fundir', kulor: 'Seis balas de plomo', slev_kulor: 'El cucharón con las balas', slev_bly: 'El cucharón con plomo derretido',
  matris: 'La matriz de la A', typer: 'Tres aes recién fundidas', lappar: 'Un fajo de volantes', brev: 'La carta de Ña Dolores', chipa: 'Una chipa', utkast: 'Una hoja arrugada'
};
// Två saker i fickan som passar ihop
var IHOP = [
  ['skal_sot', 'linolja', 'svarta', 'Viertes el aceite de linaza sobre el hollín y revuelves con el dedo hasta que queda una pasta espesa y negra. Es tinta de imprenta, tan buena como cualquiera de Buenos Aires.'],
  ['slev', 'kulor', 'slev_kulor', 'Pones las balas en el cucharón. Suenan como dados.'],
  ['slev_bly', 'matris', 'typer', 'El plomo corre dentro de la matriz. Cuando se enfría, sacas a golpecitos tres letras A, todavía tibias. Las balas han vuelto a ser letras.']
];
var KAP = [
  { id: 'kallaren', namn: 'La imprenta del sótano', arg: 'tidningen', vem: 'Don Saturio',
    in_: 'Un sótano en la calle Palma, pasada la medianoche. Huele a plomo y a papel viejo. Junto a una prensa de hierro hay un viejo que no hace nada, y eso es lo que está mal.',
    ut: 'Don Saturio tira del brazo de la prensa. El pliego que sale está húmedo y negro y bien derecho: PARAGUAY, con sus tres A. Imprime doscientos más antes de que se consuma la lámpara. Un gobierno que solo oye su propio eco se pierde, dice. Eso lo imprimí una vez. Quemaron la tirada. Te da un atado de papeles, todavía húmedos.',
    plats: [
      { id: 'saturio', namn: 'Don Saturio', r: [0.6, 0.36, 0.14, 0.5], se: 'Don Saturio, impresor desde hace cuarenta años. Tiene tinta bajo las uñas que no sale nunca, y esta noche no tiene nada en el tarro.',
        tala: function (S) { if (!S.f.vet) { S.f.vet = 1; return 'La prensa anda, dice. Pero se acabó la tinta. Y de la letra A no me queda ni una. Se llevaron mis tipos en el otoño y fundieron balas con ellos. Trate de escribir PARAGUAY sin la A.'; } if (!S.f.svarta && !S.har.svarta) return 'La tinta es hollín y aceite de linaza, nada más. Eso lo sabía mi abuelo.'; if (!S.f.typ && !S.har.typer) return S.har.matris || S.f.gjutit ? 'La matriz ya la tiene. Plomo no tengo. Se llevaron todo lo que se podía fundir.' : 'La matriz de la A todavía la tengo. Esa no la quisieron.'; return 'Entonces solo queda tirar del brazo.'; },
        gor: [{ t: 'Pedir la matriz de la A', om: function (S) { return S.f.vet && !S.har.matris && !S.har.typer && !S.f.typ; }, fn: function (S) { S.har.matris = 1; return 'Saca del bolsillo del chaleco un pequeño molde de cobre, envuelto en un pañuelo. Cuídela. Es más vieja que yo.'; } }] },
      { id: 'press', namn: 'La prensa', r: [0.36, 0.34, 0.22, 0.52], se: function (S) { return 'Una prensa de mano, de hierro, más vieja que la república. ' + (S.f.svarta ? 'La forma está negra y brillante de tinta. ' : 'La forma está seca. ') + (S.f.typ ? 'La composición está completa.' : 'En la composición hay tres huecos: P, R, G, U, Y, y nada entre ellas.'); },
        anv: { svarta: function (S) { delete S.har.svarta; S.f.svarta = 1; return 'Pasas el rodillo con la tinta sobre la forma. Agarra.'; }, typer: function (S) { delete S.har.typer; S.f.typ = 1; return 'Don Saturio pone las letras en su lugar con una pinza, de a una, y las sopla.'; } },
        gor: [{ t: 'Tirar de la palanca', om: function (S) { return S.f.svarta && S.f.typ; }, fn: function (S) { S.f.klar = 1; return ''; } }] },
      { id: 'lampa', namn: 'La lámpara', r: [0.14, 0.22, 0.1, 0.24], se: 'Una lámpara de aceite en un gancho. El vidrio está negro de hollín, y la llama quema.',
        anv: { skal: function (S) { delete S.har.skal; S.har.skal_sot = 1; return 'Raspas el hollín del vidrio de la lámpara y lo echas en el cuenco. Sale más de lo que uno cree.'; }, slev_kulor: function (S) { delete S.har.slev_kulor; S.har.slev_bly = 1; S.f.gjutit = 1; return 'Sostienes el cucharón sobre la llama. Las balas se van hundiendo, una tras otra, hasta ser un charco brillante.'; }, kulor: function () { return 'No puedes sostener balas sobre una llama con los dedos.'; } } },
      { id: 'hylla', namn: 'El estante', r: [0.78, 0.14, 0.18, 0.3], se: 'Tarros y botellas. La mayoría están vacíos. Uno es de aceite de linaza, para mezclar tinta.', ta: ['linolja', 'Tomas la botella de aceite de linaza.'] },
      { id: 'bord', namn: 'La mesa de trabajo', r: [0.02, 0.56, 0.26, 0.3], se: 'Un cuenco de barro, un cucharón de fundir y un montón de tipos sin ordenar. Revuelves el montón. Ninguna A.', ta2: [['skal', 'Tomas el cuenco de barro.'], ['slev', 'Tomas el cucharón de fundir.']] },
      { id: 'tunna', namn: 'El barril junto a la escalera', r: [0.82, 0.58, 0.14, 0.3], se: 'Un barril junto a la escalera. Alguien tiró encima una cartuchera, y no está vacía.', ta: ['kulor', 'Seis balas de plomo. Alguna vez fueron letras.'] },
      { id: 'fonster', namn: 'La ventana del sótano', r: [0.3, 0.06, 0.2, 0.14], se: 'Una ventana al ras de la calle. Pasan unas botas. Se detienen. Siguen.' }
    ] },
  { id: 'torget', namn: 'La plaza', arg: 'folket', vem: 'Ña Dolores',
    in_: 'La plaza frente a la iglesia, de mañana temprano. En la puerta de la iglesia está la lista de la semana. Junto al pozo, un sargento revisa cada canasto que sale de ahí.',
    ut: 'Ña Dolores envuelve cada chipa en un papel, con lo impreso para adentro. El sargento les hace una seña a los canastos cuando el muchacho los saca. Antes de la noche, las palabras están en trescientas cocinas. A los que cargan con la guerra nunca les preguntaron, dice. Escriba eso en el próximo. Te pone una chipa en la mano para el camino.',
    plats: [
      { id: 'dolores', namn: 'Ña Dolores', r: [0.06, 0.4, 0.2, 0.5], se: 'Ña Dolores vende chipa y naranjas. Tiene tres hijos en el ejército, y en el bolsillo del delantal una carta que no ha abierto.',
        tala: function (S) { if (!S.f.brev) { S.f.brev = 1; S.har.brev = 1; return 'Usted sabe leer, se le nota. Yo no. Esto llegó ayer, del ejército. No me animé a pedírselo a nadie. Te alcanza la carta.'; } if (!S.f.last) return 'Diga lo que dice. Yo aguanto.'; if (!S.f.sagt) { S.f.sagt = 1; delete S.har.brev; return 'Le dices lo que dice. Se queda callada largo rato. Doce años, dice. No alcanza el tambor. Después, bajito: a mí nadie me preguntó. Nadie le preguntó nunca a ninguna de nosotras.'; } return S.f.sergeant ? 'Démelos entonces, antes de que me arrepienta.' : 'Con gusto envuelvo el pan en sus papeles. Pero el sargento del pozo revuelve cada canasto.'; },
        anv: { lappar: function (S) { if (!S.f.sagt) return 'Mira los papeles y después a ti. No sé qué dice, y no sé quién es usted.'; if (!S.f.sergeant) return 'No mientras él esté ahí revolviendo los canastos.'; S.f.klar = 1; return ''; }, brev: function (S) { return S.f.last ? 'Díselo a ella. Está esperando.' : 'Ya te lo dio. Léelo.'; } } },
      { id: 'sergeant', namn: 'El sargento', r: [0.66, 0.4, 0.14, 0.5], se: function (S) { if (!S.f.sett) { S.f.sett = 1; return 'Un sargento junto al pozo. Revisa los canastos, y entre canasto y canasto lee su copia de la lista.'; } S.f.kanInte = 1; return 'Miras otra vez. Tiene la copia al revés. Igual mueve los labios.'; },
        tala: function () { return '– Circulen.'; },
        anv: { lappar: function (S) { if (!S.f.kanInte) return 'Sería una tontería ponerle uno debajo de la nariz. Si está ahí parado leyendo.'; S.f.sergeant = 1; return 'Sargento, ¿qué dice este? Toma el papel, frunce el ceño y lo sostiene largo rato. Es una orden, dice al fin. Del mariscal. Siga con eso, y no se me quede aquí parado.'; } } },
      { id: 'dorr', namn: 'La puerta de la iglesia', r: [0.36, 0.14, 0.22, 0.5], se: 'La lista de los caídos, en tres columnas. La cambian cada domingo. La gente se para delante como ante un altar, y los que saben leer leen en voz alta para los demás.' },
      { id: 'brunn', namn: 'El pozo', r: [0.48, 0.62, 0.16, 0.26], se: 'El pozo en medio de la plaza. Por aquí tienen que pasar todos con sus canastos.' },
      { id: 'pojke', namn: 'El muchacho', r: [0.28, 0.6, 0.1, 0.3], se: 'Un muchacho descalzo con un canasto en la cabeza.', tala: function () { return 'Yo le llevo el pan a Ña Dolores. Conozco el camino a todas las cocinas de la ciudad.'; } },
      { id: 'asna', namn: 'El burro', r: [0.82, 0.56, 0.16, 0.32], se: 'Un burro con dos canastos vacíos. Mastica una cáscara de naranja y ya lo ha visto todo.' }
    ] },
  { id: 'porten', namn: 'El portón del palacio', arg: 'soldater', vem: 'El teniente Aquino',
    in_: 'El portón del palacio al anochecer. Dos faroles, una cadena y una garita. Frente al portón hay un teniente joven, derecho como una baqueta.',
    ut: 'El teniente Aquino lee el papel dos veces. Después entra en la garita y pone uno en cada cartuchera que cuelga ahí. El que pelea por algo propio aguanta más que el que pelea por un amo, dice. Hace un año que lo pienso. No sabía que alguien lo había impreso.',
    plats: [
      { id: 'aquino', namn: 'El teniente Aquino', r: [0.42, 0.36, 0.14, 0.54], se: 'El teniente Aquino, veintidós años. El uniforme cepillado, las botas brillantes. Tiene tinta en el índice derecho.',
        tala: function (S) { if (!S.f.utkast) return 'No entra nadie. Orden del mariscal.'; if (!S.f.vet) { S.f.vet = 1; return 'Ve el pliego arrugado en tu mano y se pone colorado hasta el borde de la gorra. El censor lo lee todo, dice en voz baja. Esa carta la escribí once veces. Mi madre cree que dejé de escribir.'; } return S.f.brevUt ? '¿Y qué quiere usted a cambio?' : 'Si hubiera una manera de sacarla sin pasar por el buzón. Pero no la hay.'; },
        anv: { lappar: function (S) { if (!S.f.brevUt) return '¿Quiere que lo fusilen? Guarde eso.'; S.f.klar = 1; return ''; },
          chipa: function (S) { if (!S.f.vet) return '– Estoy de servicio.'; if (S.f.brevUt) return 'La carta ya está dentro del pan.'; S.f.brevUt = 1; return '¿En un pan? Mira a su alrededor. Después saca de la manga una carta doblada y la mete en la chipa con el pulgar. Ña Dolores, la de la plaza, conoce a mi madre.'; },
          utkast: function (S) { return S.f.utkast ? 'Háblale de eso.' : 'No lo has leído.'; } } },
      { id: 'kur', namn: 'La garita', r: [0.64, 0.3, 0.16, 0.6], se: 'Una garita con un banquito y un canasto de papeles. El canasto está lleno de pliegos arrugados, todos con la misma letra.', ta: ['utkast', 'Tomas uno de los pliegos arrugados.'] },
      { id: 'port', namn: 'El portón', r: [0.14, 0.1, 0.24, 0.8], se: 'El portón del palacio. Detrás hay luz en una sola ventana.' },
      { id: 'lada', namn: 'El buzón del correo de campaña', r: [0.84, 0.44, 0.1, 0.22], se: 'Un buzón de hierro en el muro. Dice: CORREO DE CAMPAÑA. LO ABRE LA CENSURA.', anv: { utkast: function () { return 'Entonces la lee el censor. Es justo lo que él teme.'; } } },
      { id: 'korg', namn: 'La canasta de pan', r: [0.02, 0.66, 0.1, 0.22], om: function (S) { return !S.har.chipa && !S.f.brevUt; }, se: 'Un vendedor de pan ha dejado su canasto junto al muro.', ta: ['chipa', 'Dejas una moneda en el canasto y tomas una chipa.'] },
      { id: 'hund', namn: 'El perro del guardia', r: [0.58, 0.72, 0.1, 0.18], se: 'Un perro flaco que es de la guardia. Te huele el bolsillo largo rato.', anv: { chipa: function () { return 'El perro se come media chipa antes de que alcances a retirar la mano. La otra mitad alcanza.'; } } }
    ] }
];

// ═════════ Motorn ═════════
function liten(t) { return t.charAt(0).toLowerCase() + t.slice(1); }
function scen(M) { var y0 = 52, h = (M.portratt ? M.H * 0.42 : M.H * 0.5) - y0, b = Math.min(M.B - 12, h * 1.7); return { x: (M.B - b) / 2, y: y0, b: b, h: h }; }
function kost(M) { var S = M.s; S.natt++; if (S.natt >= NATT && !S.f.klar) { S.slutKap = 'tid'; } }
function panel(M, text) {
  var S = M.s, K = KAP[S.kap], p = S.vald ? K.plats.filter(function (x) { return x.id === S.vald; })[0] : null, h, saker = Object.keys(S.har);
  if (text != null) S.text = text;
  h = '<div class="sg-ruta" style="max-height:' + (M.portratt ? 57 : 50) + 'vh"><div class="sg-rad">' + U.esc(K.namn) + ' · noche: ' + Math.max(0, NATT - S.natt) + ' acciones restantes</div><div class="sg-text"><p>' + U.esc(S.text) + '</p></div>';
  if (S.slutKap) h += '<div class="sg-val"><button class="mo-b gron" data-l="nasta">' + (S.kap < KAP.length - 1 ? 'Seguir ›' : 'Termina la noche ›') + '</button></div>';
  else {
    h += '<div class="sg-val">';
    if (p) {
      h += '<div class="sg-rad" style="margin:4px 0 0">' + U.esc(p.namn) + '</div>';
      if (p.tala) h += '<button class="mo-b" data-l="tala">Hablar</button>';
      if (p.ta && !S.tagit[p.id]) h += '<button class="mo-b" data-l="ta">Tomar ' + liten(SAKER[p.ta[0]]) + '</button>';
      if (p.ta2) p.ta2.forEach(function (t, i) { if (!S.tagit[p.id + i]) h += '<button class="mo-b" data-l="ta2" data-i="' + i + '">Tomar ' + liten(SAKER[t[0]]) + '</button>'; });
      (p.gor || []).forEach(function (g, i) { if (!g.om || g.om(S)) h += '<button class="mo-b gron" data-l="gor" data-i="' + i + '">' + U.esc(g.t) + '</button>'; });
      saker.forEach(function (k) { h += '<button class="mo-b liten" data-l="anv" data-k="' + k + '">Usar ' + liten(SAKER[k]) + '</button>'; });
    } else if (S.sak) {
      h += '<div class="sg-rad" style="margin:4px 0 0">' + U.esc(SAKER[S.sak]) + '</div>';
      if (S.sak === 'brev' && !S.f.last) h += '<button class="mo-b gron" data-l="las">Leer la carta</button>';
      if (S.sak === 'utkast' && !S.f.utkast) h += '<button class="mo-b gron" data-l="las">Leer la hoja</button>';
      saker.forEach(function (k) { if (k !== S.sak) h += '<button class="mo-b liten" data-l="ihop" data-k="' + k + '">Con ' + liten(SAKER[k]) + '</button>'; });
    }
    h += '</div>';
    if (saker.length) h += '<div class="mo-kn" style="margin:10px 0 0;border-top:1px solid rgba(138,116,68,.4);padding-top:8px"><span class="sg-rad" style="margin:0;align-self:center">En el bolsillo:</span>' + saker.map(function (k) { return '<button class="mo-b liten' + (S.sak === k && !p ? ' gron' : '') + '" data-l="sak" data-k="' + k + '">' + SAKER[k] + '</button>'; }).join('') + '</div>';
  }
  M.dom(h + '</div>');
}
function borjaKap(M, i) {
  var S = M.s; S.kap = i; S.f = {}; S.tagit = {}; S.natt = 0; S.vald = null; S.sak = null; S.slutKap = null; S.tKap = M.t;
  ['skal', 'skal_sot', 'linolja', 'svarta', 'slev', 'kulor', 'slev_kulor', 'slev_bly', 'matris', 'typer', 'brev', 'utkast'].forEach(function (k) { delete S.har[k]; });
  if (i > 0) S.har.lappar = 1;
  panel(M, KAP[i].in_ + (i > 0 && S.hjalpta.indexOf('tidningen') < 0 && i === 1 ? ' Los papeles que tienes están escritos a mano. La prensa no trabajó esta noche.' : ''));
}
function efter(M, text) {
  var S = M.s, K = KAP[S.kap];
  if (S.f.klar) { S.slutKap = 'klar'; S.hjalpta.push(K.arg); S.vald = null; S.sak = null; M.ljud.bra(); if (S.kap === 0) S.har.lappar = 1; if (S.kap === 1) S.har.chipa = 1; panel(M, K.ut); return; }
  if (S.slutKap === 'tid') { S.vald = null; S.sak = null; M.ljud.illa(); panel(M, (text ? text + ' ' : '') + (S.kap === 0 ? 'Las botas se detienen frente a la ventana, y esta vez no siguen. Apagan la lámpara y salen por atrás. La prensa queda ahí, seca.' : S.kap === 1 ? 'Suena el reloj de la torre, y la plaza se vacía. Ña Dolores levanta su puesto sin mirar hacia ti.' : 'El relevo de la guardia dobla la esquina. El teniente se vuelve otro hombre en un instante, y tú te vas.')); return; }
  panel(M, text);
}
function slut(M) {
  var S = M.s, n = S.hjalpta.length, namn = KAP.filter(function (k) { return S.hjalpta.indexOf(k.arg) >= 0; }).map(function (k) { return k.vem; });
  M.klar({ grad: n === 3 ? (S.snabbt ? 'lysande' : 'seger') : n === 2 ? 'taktisk' : 'nederlag', rubrik: 'Los papelitos',
    rader: n === 3 ? ['Tres noches, tres personas: un impresor, una mujer en la plaza y un teniente en el portón. Ninguno sabe cómo se llaman los otros.', 'Te vas con tres argumentos y la sensación de que esto no se puede detener.', PAHITT] : n === 2 ? ['Dos de tres: ' + namn.join(' y ') + '. El movimiento existe, pero cojea, y tuviste que correr demasiado en muy pocas noches.', PAHITT] : ['La noche no alcanzó. ' + (n ? namn[0] + ' sigue ahí, pero una voz sola no es un movimiento.' : 'Los papeles siguen en tu casaca, y nadie los ha leído.')],
    data: { hjalpta: S.hjalpta.slice(), skadad: 'gomez', saker: n === 3 ? ['sigill'] : [] } });
}

// ═════════ Bilderna ═════════
function gubbe(c, x, y, h, rock, hatt, kvinna) {
  c.fillStyle = rock; c.beginPath(); if (kvinna) { c.moveTo(x - h * 0.13, y - h * 0.74); c.lineTo(x + h * 0.13, y - h * 0.74); c.lineTo(x + h * 0.26, y); c.lineTo(x - h * 0.26, y); } else { c.moveTo(x - h * 0.15, y - h * 0.76); c.lineTo(x + h * 0.15, y - h * 0.76); c.lineTo(x + h * 0.13, y); c.lineTo(x + h * 0.02, y); c.lineTo(x, y - h * 0.36); c.lineTo(x - h * 0.02, y); c.lineTo(x - h * 0.13, y); } c.closePath(); c.fill();
  c.fillStyle = '#a07a5c'; c.beginPath(); c.arc(x, y - h * 0.86, h * 0.09, 0, 6.3); c.fill();
  if (hatt) { c.fillStyle = hatt; c.fillRect(x - h * 0.1, y - h * 0.99, h * 0.2, h * 0.08); }
  if (kvinna) { c.fillStyle = '#e8e2d2'; c.beginPath(); c.arc(x, y - h * 0.9, h * 0.1, 3.14, 6.28); c.fill(); }
}
var RITA = {
  kallaren: function (c, a, S, M, R) {
    c.fillStyle = '#1c1612'; c.fillRect(a.x, a.y, a.b, a.h); c.fillStyle = '#2a2018'; c.fillRect(a.x, a.y + a.h * 0.86, a.b, a.h * 0.14);
    c.strokeStyle = 'rgba(0,0,0,0.35)'; c.lineWidth = 1; for (var i = 0; i < 9; i++) { c.beginPath(); c.moveTo(a.x, a.y + i * a.h * 0.1); c.lineTo(a.x + a.b, a.y + i * a.h * 0.1); c.stroke(); }
    var l = R('lampa'), fl = 0.9 + 0.1 * Math.sin(M.t * 9); U.glod(c, l.cx, l.cy, a.h * 0.9 * fl, '255,190,110', 0.4); c.fillStyle = '#3a2a16'; c.fillRect(l.cx - 1.5, l.y - 6, 3, l.h * 0.4); c.fillStyle = S.har.skal_sot || S.har.svarta || S.f.svarta ? 'rgba(255,230,170,0.9)' : 'rgba(120,100,70,0.9)'; U.rund(c, l.cx - l.w * 0.25, l.y + l.h * 0.3, l.w * 0.5, l.h * 0.55, 6); c.fill(); c.fillStyle = '#ffd070'; c.beginPath(); c.arc(l.cx, l.y + l.h * 0.62, 4, 0, 6.3); c.fill();
    var f = R('fonster'); c.fillStyle = '#26324a'; c.fillRect(f.x, f.y, f.w, f.h); c.strokeStyle = '#0e0c0a'; c.lineWidth = 3; c.strokeRect(f.x, f.y, f.w, f.h); var bx = f.x + ((M.t * 14) % (f.w + 30)) - 15; c.fillStyle = '#0c0c10'; if (bx > f.x && bx < f.x + f.w - 8) { c.fillRect(bx, f.y + f.h * 0.3, 7, f.h * 0.7); c.fillRect(bx + 12, f.y + f.h * 0.4, 7, f.h * 0.6); }
    var h = R('hylla'); c.fillStyle = '#3a2a1a'; c.fillRect(h.x, h.y + h.h * 0.45, h.w, 4); c.fillRect(h.x, h.y + h.h * 0.95, h.w, 4); for (i = 0; i < 4; i++) { c.fillStyle = i === 1 && !S.tagit.hylla ? '#b08a3a' : '#4a5a4a'; c.fillRect(h.x + 6 + i * h.w * 0.23, h.y + h.h * 0.6, h.w * 0.12, h.h * 0.35); }
    var b = R('bord'); c.fillStyle = '#4a3622'; c.fillRect(b.x, b.y + b.h * 0.3, b.w, b.h * 0.12); c.fillRect(b.x + 6, b.y + b.h * 0.42, 6, b.h * 0.58); c.fillRect(b.x + b.w - 12, b.y + b.h * 0.42, 6, b.h * 0.58); if (!S.tagit.bord0) { c.fillStyle = '#a07a5a'; c.beginPath(); c.ellipse(b.x + b.w * 0.3, b.y + b.h * 0.26, b.w * 0.12, b.h * 0.07, 0, 0, 3.14); c.fill(); } if (!S.tagit.bord1) { c.strokeStyle = '#6a6a70'; c.lineWidth = 3; c.beginPath(); c.moveTo(b.x + b.w * 0.55, b.y + b.h * 0.26); c.lineTo(b.x + b.w * 0.85, b.y + b.h * 0.2); c.stroke(); c.beginPath(); c.arc(b.x + b.w * 0.55, b.y + b.h * 0.24, 5, 0, 3.14); c.stroke(); }
    var p = R('press'); c.fillStyle = '#2c2c32'; c.fillRect(p.x + p.w * 0.1, p.y + p.h * 0.5, p.w * 0.8, p.h * 0.12); c.fillRect(p.x + p.w * 0.16, p.y, p.w * 0.1, p.h); c.fillRect(p.x + p.w * 0.74, p.y, p.w * 0.1, p.h); c.fillRect(p.x + p.w * 0.1, p.y, p.w * 0.8, p.h * 0.1); c.fillRect(p.x + p.w * 0.44, p.y + p.h * 0.1, p.w * 0.12, p.h * 0.3); c.fillStyle = S.f.svarta ? '#0a0a0c' : '#5a5a60'; c.fillRect(p.x + p.w * 0.28, p.y + p.h * 0.4, p.w * 0.44, p.h * 0.1); c.strokeStyle = '#2c2c32'; c.lineWidth = 5; c.beginPath(); c.moveTo(p.x + p.w * 0.5, p.y + p.h * 0.16); c.lineTo(p.x + p.w * 1.02, p.y + p.h * 0.08); c.stroke();
    var s = R('saturio'); gubbe(c, s.cx, s.y + s.h, s.h, '#3a3a34', null); c.fillStyle = '#d8d4cc'; c.beginPath(); c.arc(s.cx, s.y + s.h * 0.16, s.h * 0.09, 3.3, 6.1); c.fill(); c.fillStyle = '#6a5a3a'; c.fillRect(s.cx - s.h * 0.13, s.y + s.h * 0.4, s.h * 0.26, s.h * 0.34);
    var t = R('tunna'); c.fillStyle = '#4a3620'; U.rund(c, t.x, t.y + t.h * 0.2, t.w, t.h * 0.8, 8); c.fill(); c.fillStyle = '#2a2a2a'; c.fillRect(t.x, t.y + t.h * 0.4, t.w, 3); c.fillRect(t.x, t.y + t.h * 0.78, t.w, 3); if (!S.tagit.tunna) { c.fillStyle = '#5a4a2a'; c.fillRect(t.x + t.w * 0.2, t.y + t.h * 0.08, t.w * 0.6, t.h * 0.14); }
  },
  torget: function (c, a, S, M, R) {
    var g = c.createLinearGradient(0, a.y, 0, a.y + a.h); g.addColorStop(0, '#a9c4dc'); g.addColorStop(0.6, '#f0dcb0'); g.addColorStop(0.62, '#b9a274'); g.addColorStop(1, '#8a7650'); c.fillStyle = g; c.fillRect(a.x, a.y, a.b, a.h);
    var d = R('dorr'); c.fillStyle = '#e6dcc4'; c.fillRect(d.x - d.w * 0.5, a.y, d.w * 2, d.y + d.h - a.y); c.fillStyle = '#c9b98e'; c.beginPath(); c.moveTo(d.x - d.w * 0.5, a.y + 2); c.lineTo(d.cx, a.y - 0 + 2); c.lineTo(d.x + d.w * 1.5, a.y + 2); c.fill(); c.fillStyle = '#5a3c22'; U.rund(c, d.x, d.y, d.w, d.h, d.w * 0.4); c.fill(); c.fillStyle = '#f4efe0'; c.fillRect(d.x + d.w * 0.22, d.y + d.h * 0.3, d.w * 0.56, d.h * 0.42); c.fillStyle = '#2a2018'; for (var i = 0; i < 9; i++) for (var j = 0; j < 3; j++) c.fillRect(d.x + d.w * (0.27 + j * 0.17), d.y + d.h * (0.34 + i * 0.04), d.w * 0.11, 1.4);
    var b = R('brunn'); c.fillStyle = '#8a8478'; U.rund(c, b.x, b.y + b.h * 0.4, b.w, b.h * 0.6, 6); c.fill(); c.strokeStyle = '#4a3622'; c.lineWidth = 4; c.beginPath(); c.moveTo(b.x + 6, b.y + b.h * 0.4); c.lineTo(b.x + 6, b.y); c.lineTo(b.x + b.w - 6, b.y); c.lineTo(b.x + b.w - 6, b.y + b.h * 0.4); c.stroke();
    var q = R('dolores'); c.fillStyle = '#6a4a2a'; c.fillRect(q.x - q.w * 0.2, q.y + q.h * 0.62, q.w * 1.5, q.h * 0.1); c.fillStyle = '#b8402e'; c.beginPath(); c.moveTo(q.x - q.w * 0.3, q.y + q.h * 0.1); c.lineTo(q.x + q.w * 1.4, q.y + q.h * 0.1); c.lineTo(q.x + q.w * 1.2, q.y - q.h * 0.06); c.lineTo(q.x - q.w * 0.1, q.y - q.h * 0.06); c.fill(); for (i = 0; i < 5; i++) { c.fillStyle = i % 2 ? '#e8a030' : '#e0c080'; c.beginPath(); c.arc(q.x + i * q.w * 0.26, q.y + q.h * 0.58, 5, 0, 6.3); c.fill(); } gubbe(c, q.cx, q.y + q.h, q.h * 0.92, '#5a3a4a', null, true);
    var s = R('sergeant'); gubbe(c, s.cx, s.y + s.h, s.h, '#24407c', '#1a1a22'); c.save(); c.translate(s.cx + s.h * 0.2, s.y + s.h * 0.4); c.rotate(S.f.kanInte ? 3.14 : 0.1); c.fillStyle = '#f4efe0'; c.fillRect(-7, -9, 14, 18); c.fillStyle = '#2a2018'; c.fillRect(-4, -6, 8, 2); c.restore();
    var p = R('pojke'); gubbe(c, p.cx, p.y + p.h, p.h * 0.7, '#e8e2d2', null); c.fillStyle = '#8a6a3a'; c.fillRect(p.cx - p.h * 0.12, p.y + p.h * 0.14, p.h * 0.24, p.h * 0.1);
    var e = R('asna'); c.fillStyle = '#6a625a'; c.beginPath(); c.ellipse(e.cx, e.y + e.h * 0.5, e.w * 0.4, e.h * 0.2, 0, 0, 6.3); c.fill(); c.fillRect(e.x + e.w * 0.2, e.y + e.h * 0.6, 5, e.h * 0.4); c.fillRect(e.x + e.w * 0.7, e.y + e.h * 0.6, 5, e.h * 0.4); c.beginPath(); c.ellipse(e.x + e.w * 0.08, e.y + e.h * 0.34, e.w * 0.12, e.h * 0.14, -0.5, 0, 6.3); c.fill(); c.fillRect(e.x + e.w * 0.02, e.y + e.h * 0.08, 4, e.h * 0.2); c.fillStyle = '#8a6a3a'; c.fillRect(e.x + e.w * 0.36, e.y + e.h * 0.36, e.w * 0.3, e.h * 0.24);
  },
  porten: function (c, a, S, M, R) {
    var g = c.createLinearGradient(0, a.y, 0, a.y + a.h); g.addColorStop(0, '#2a3048'); g.addColorStop(0.5, '#8a5a52'); g.addColorStop(1, '#3a2c24'); c.fillStyle = g; c.fillRect(a.x, a.y, a.b, a.h);
    c.fillStyle = '#c9b9a0'; c.fillRect(a.x, a.y + a.h * 0.06, a.b, a.h * 0.84); c.fillStyle = '#4a3c30'; c.fillRect(a.x, a.y + a.h * 0.9, a.b, a.h * 0.1);
    var p = R('port'); c.fillStyle = '#3a2a1c'; U.rund(c, p.x, p.y, p.w, p.h, p.w * 0.45); c.fill(); c.strokeStyle = '#1a1410'; c.lineWidth = 2; c.beginPath(); c.moveTo(p.cx, p.y); c.lineTo(p.cx, p.y + p.h); c.stroke(); c.fillStyle = 'rgba(255,214,140,0.85)'; c.fillRect(p.x + p.w * 0.6, p.y + p.h * 0.2, p.w * 0.14, p.h * 0.1);
    [p.x - 10, p.x + p.w + 10].forEach(function (lx) { U.glod(c, lx, p.y + p.h * 0.3, a.h * 0.4, '255,190,110', 0.4); c.fillStyle = '#ffd070'; c.beginPath(); c.arc(lx, p.y + p.h * 0.3, 4, 0, 6.3); c.fill(); });
    var k = R('kur'); c.fillStyle = '#5a4a36'; c.fillRect(k.x, k.y + k.h * 0.12, k.w, k.h * 0.88); c.fillStyle = '#7a3a2a'; c.beginPath(); c.moveTo(k.x - 5, k.y + k.h * 0.12); c.lineTo(k.cx, k.y); c.lineTo(k.x + k.w + 5, k.y + k.h * 0.12); c.fill(); c.fillStyle = '#1c1612'; c.fillRect(k.x + k.w * 0.2, k.y + k.h * 0.24, k.w * 0.6, k.h * 0.76); c.fillStyle = '#8a6a3a'; c.fillRect(k.x + k.w * 0.56, k.y + k.h * 0.8, k.w * 0.22, k.h * 0.18); if (!S.tagit.kur) { c.fillStyle = '#f4efe0'; c.beginPath(); c.arc(k.x + k.w * 0.67, k.y + k.h * 0.8, 5, 0, 6.3); c.fill(); }
    var q = R('aquino'); gubbe(c, q.cx, q.y + q.h, q.h, '#7a2c24', '#1a1a22'); c.fillStyle = '#c9a44e'; c.fillRect(q.cx - q.h * 0.17, q.y + q.h * 0.24, q.h * 0.08, 3); c.fillRect(q.cx + q.h * 0.09, q.y + q.h * 0.24, q.h * 0.08, 3);
    var l = R('lada'); c.fillStyle = '#3a3a40'; c.fillRect(l.x, l.y, l.w, l.h); c.fillStyle = '#0c0c10'; c.fillRect(l.x + l.w * 0.15, l.y + l.h * 0.22, l.w * 0.7, 3);
    var o = R('korg'); if (o) { c.fillStyle = '#8a6a3a'; U.rund(c, o.x, o.y + o.h * 0.3, o.w, o.h * 0.7, 6); c.fill(); c.fillStyle = '#e0c080'; for (var i = 0; i < 3; i++) { c.beginPath(); c.arc(o.x + o.w * (0.25 + i * 0.25), o.y + o.h * 0.3, 5, 0, 6.3); c.fill(); } }
    var h = R('hund'); c.fillStyle = '#6a5a44'; c.beginPath(); c.ellipse(h.cx, h.y + h.h * 0.5, h.w * 0.4, h.h * 0.22, 0, 0, 6.3); c.fill(); c.beginPath(); c.arc(h.x + h.w * 0.1, h.y + h.h * 0.3, h.h * 0.18, 0, 6.3); c.fill(); c.fillRect(h.x + h.w * 0.25, h.y + h.h * 0.6, 3, h.h * 0.4); c.fillRect(h.x + h.w * 0.7, h.y + h.h * 0.6, 3, h.h * 0.4);
  }
};

var DEF = {
  id: 'lappar', titel: 'Los papelitos',
  intro: ['Asunción, mil ochocientos sesenta y siete. Papeles bajo las puertas y una prensa en un sótano: así empieza. Pero un movimiento no es papel. Es gente.', 'Tres noches, tres lugares, tres personas por conocer.'],
  hjalp: ['Toca algo en la imagen para mirarlo. Después puedes hablar, tomar o usar lo que llevas en el bolsillo.', 'Toca una cosa del bolsillo para leerla o juntarla con otra.', 'Mirar no cuesta nada. Todo lo demás gasta la noche.', 'Quien no alcance a terminar tendrá que seguir sin esa persona.'],
  init: function (M) {
    M.s = { kap: 0, har: {}, f: {}, tagit: {}, natt: 0, hjalpta: [], vald: null, sak: null, text: '', handl: 0 };
    M.ljud.slinga('natt', 300, 0.5, 'lowpass'); M.ljud.styrka('natt', 0.04, 1);
    if (!M.under._lap) { M.under._lap = true; M.under.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-l]'), S = M.s; if (!b || M.paus) return; var a = b.getAttribute('data-l'), K = KAP[S.kap], p = S.vald ? K.plats.filter(function (x) { return x.id === S.vald; })[0] : null, k = b.getAttribute('data-k'), t = '', i;
      M.ljud.start(); M.ljud.klick();
      if (a === 'nasta') { if (S.kap < KAP.length - 1) borjaKap(M, S.kap + 1); else { S.snabbt = S.handl <= 32; slut(M); } return; }
      if (a === 'sak') { S.sak = S.sak === k && !S.vald ? null : k; S.vald = null; panel(M, S.sak ? SAKER[k] + '.' : S.text); return; }
      if (a === 'las') { kost(M); S.handl++; if (S.sak === 'brev') { S.f.last = 1; t = 'No es un aviso de muerte. Es una citación. Su hijo menor, Ramón, de doce años, debe presentarse en el tercer batallón como tambor.'; } else { S.f.utkast = 1; t = 'Querida madre. No puedo escribir lo que quiero, porque el que lee esto antes que usted… y después está tachado. Alguien ha empezado la misma carta muchas veces.'; } efter(M, t); return; }
      if (a === 'ihop') { kost(M); S.handl++; var r = IHOP.filter(function (x) { return (x[0] === S.sak && x[1] === k) || (x[1] === S.sak && x[0] === k); })[0]; if (r) { delete S.har[r[0]]; delete S.har[r[1]]; S.har[r[2]] = 1; S.sak = r[2]; if (r[2] === 'typer') S.f.gjutit = 1; t = r[3]; } else t = 'No resulta nada.'; efter(M, t); return; }
      if (!p) return;
      kost(M); S.handl++;
      if (a === 'tala') t = p.tala(S);
      else if (a === 'ta') { S.tagit[p.id] = 1; S.har[p.ta[0]] = 1; t = p.ta[1]; }
      else if (a === 'ta2') { i = +b.getAttribute('data-i'); S.tagit[p.id + i] = 1; S.har[p.ta2[i][0]] = 1; t = p.ta2[i][1]; }
      else if (a === 'gor') t = p.gor[+b.getAttribute('data-i')].fn(S, M);
      else if (a === 'anv') t = p.anv && p.anv[k] ? p.anv[k](S, M) : 'No se puede.';
      efter(M, t);
    }); }
    M.dom('');
  },
  borja: function (M) { borjaKap(M, 0); },
  ner: function (M, pos) {
    var S = M.s, K = KAP[S.kap], a = scen(M), hit = null; if (S.slutKap) return;
    K.plats.forEach(function (p) { if (p.om && !p.om(S)) return; var x = a.x + p.r[0] * a.b, y = a.y + p.r[1] * a.h, w = p.r[2] * a.b, h = p.r[3] * a.h, m = 8; if (pos.x >= x - m && pos.x <= x + w + m && pos.y >= y - m && pos.y <= y + h + m) { if (!hit || p.r[2] * p.r[3] < hit.r[2] * hit.r[3]) hit = p; } });
    if (!hit) return; S.vald = hit.id; S.sak = null; M.ljud.klick(); panel(M, typeof hit.se === 'function' ? hit.se(S) : hit.se);
  },
  steg: function () {},
  rita: function (M, c) {
    var S = M.s, K = KAP[S.kap], a = scen(M);
    c.fillStyle = '#0b0906'; c.fillRect(0, 0, M.B, M.H);
    function R(id) { var p = K.plats.filter(function (x) { return x.id === id; })[0]; if (!p || (p.om && !p.om(S))) return null; var x = a.x + p.r[0] * a.b, y = a.y + p.r[1] * a.h, w = p.r[2] * a.b, h = p.r[3] * a.h; return { x: x, y: y, w: w, h: h, cx: x + w / 2, cy: y + h / 2 }; }
    c.save(); c.beginPath(); c.rect(a.x, a.y, a.b, a.h); c.clip(); RITA[K.id](c, a, S, M, R); c.restore();
    c.strokeStyle = '#6b5330'; c.lineWidth = 2; c.strokeRect(a.x, a.y, a.b, a.h);
    // det som går att trycka på: en liten prick, och en ram runt det som är valt
    K.plats.forEach(function (p) { var r = R(p.id); if (!r) return; if (S.vald === p.id) { c.strokeStyle = '#f0d48a'; c.lineWidth = 2; c.setLineDash([5, 4]); c.strokeRect(r.x - 3, r.y - 3, r.w + 6, r.h + 6); c.setLineDash([]); c.fillStyle = '#f0d48a'; c.font = '13px Georgia, serif'; c.textAlign = 'center'; c.shadowColor = '#000'; c.shadowBlur = 5; c.fillText(p.namn, U.klam(r.cx, a.x + 50, a.x + a.b - 50), Math.max(a.y + 14, r.y - 8)); c.shadowBlur = 0; } else { c.fillStyle = 'rgba(240,212,138,' + (0.5 + 0.25 * Math.sin(M.t * 2.4 + p.r[0] * 9)) + ')'; c.beginPath(); c.arc(r.cx, r.y + 7, 3.2, 0, 6.3); c.fill(); } });
    // natten som går
    var bw = a.b * 0.4; c.fillStyle = 'rgba(0,0,0,0.5)'; U.rund(c, a.x + a.b - bw - 8, a.y + a.h + 8, bw, 6, 3); c.fill(); c.fillStyle = S.natt > NATT * 0.7 ? '#d9584a' : '#8fa8d0'; U.rund(c, a.x + a.b - bw - 8, a.y + a.h + 8, Math.max(3, bw * (1 - S.natt / NATT)), 6, 3); c.fill();
    M.status('Capítulo ' + (S.kap + 1) + ' de 3 · ' + K.namn);
  }
};
Mo.spel.lappar = function (opt) { return Mo.scen(DEF, opt); };
Mo.spel.lappar._KAP = KAP;
})();
