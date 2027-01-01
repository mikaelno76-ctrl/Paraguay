/* Fälttåget – verkstadens ord (FT.TorkOrd): platserna, delarna och det Gómez och Bloom säger när tvättställningen ger sig.
   Koderna kommer från ft_tork.js (T3.orsak). Reglerna för texterna, från didaktikprofessorn (docs/TORKSTALLNINGEN.md):
   en orsak i taget, aldrig lösningen i klartext, aldrig ett omdöme om spelaren, och aldrig samma replik två gånger i rad. */
(function () {
'use strict';
var FT = window.FT, O = FT.TorkOrd = {};
O.NAMN = { G: 'Capitana Gómez', B: 'Sargento Bloom' };
O.BILD = { G: 'portraits/elite/gomez.jpg', B: 'portraits/elite/bloom.jpg' };

O.PLATS = {
  strand: { namn: 'La playa de Valparaíso', kort: 'La playa', intro: ['G', '– Arena, brisa de mar y cuatro prendas mojadas. Arma algo donde colgarlas, y veremos qué opina el viento.'] },
  cerro: { namn: 'El campamento de Cerro León', kort: 'Cerro León', vidare: 'Seguir a Cerro León ›', intro: ['G', '– Seis ponchos, y un poncho mojado pesa cinco kilos. Empieza, si quieres, con el que ya diseñaste.'] },
  kasern: { namn: 'El patio del cuartel de Asunción', kort: 'El patio', vidare: 'Seguir al patio del cuartel ›', intro: ['B', '– Piso de piedra. Aquí no se puede cavar. Yo lo intenté, y la pala quedó doblada.'] },
  lera: { namn: 'El barro de Estero Bellaco', kort: 'El barro', vidare: 'Seguir al barro ›', intro: ['G', '– Aquí el suelo no tiene fondo. Un hoyo se llena de agua antes de estar listo, y todo lo que se apoya en una sola pata se hunde.'] },
  slatt: { namn: 'La pampa abierta', kort: 'La pampa', vidare: 'Seguir a la pampa ›', intro: ['G', '– Aquí nada frena el viento, y esta noche viene de dos lados.'] }
};
O.FRI = ['G', '– Ya los armas dormido. Elige un lugar, y mira cuánto viento aguanta.'];

// Stöden och stången: det man ställer ut. Resten är tillbehör, som slås av och på.
O.DEL = {
  klyka: { namn: 'Horqueta', text: 'Un poste que se abre en horqueta arriba. Ahí descansa la vara.' },
  bock: { namn: 'Caballete', text: 'Dos ramas atadas arriba: una pata hacia ti y otra hacia atrás. Arrastra un pie para abrirlas más.' },
  trefot: { namn: 'Trípode', text: 'Tres patas atadas arriba. Es lo que más tarda en armarse.' },
  sla: { namn: 'La vara', text: 'De ella cuelga la ropa. Arrástrala hacia arriba o hacia abajo para cambiar la altura.' }
};
O.TILLB = {
  grop: { namn: ['Enterrar', 'Hoyo 30 cm', 'Hoyo 40 cm', 'Hoyo 50 cm'], text: 'Hoyos para todos los pies. Cuanto más hondos, más se tarda.', sten: 'Aquí es piedra hasta el fondo.', lera: 'El hoyo se llena de agua antes de estar listo.' },
  virke: { namn: { klen: 'Rama fina', stor: 'Rama gruesa', tacuara: 'Tacuara' }, text: { klen: 'Fina como un pulgar, y rápida de cortar.', stor: 'Gruesa como una muñeca. Se tarda un poco más en cortarla.', tacuara: 'Tacuara, el bambú del Paraguay: liviana, flexible y la más larga de todas.' } },
  mitt: { namn: 'Apoyo al medio', text: 'Otra horqueta, justo bajo el medio de la vara.' },
  knut: { namn: 'Atar la vara', text: 'Soga de caraguatá, la piña silvestre, alrededor de la vara en las dos puntas.' },
  strava: { namn: 'Diagonal', text: 'Una rama en diagonal entre el poste y la vara.' },
  sten: { namn: 'Colgar piedra', text: 'Una piedra en una red bajo cada punta. Quince kilos cada una.' },
  fotrep: { namn: 'Soga al pie', text: 'Una soga entre los pies del mismo caballete, a ras del suelo. Así no pueden separarse.' },
  platta: { namn: 'Tabla al pie', text: 'Un trozo de madera bajo cada pie, para que pise más suelo.' },
  stagf: { namn: 'Soga adelante', text: 'Una soga de cada punta a una estaca en el suelo. Arrastra la estaca para moverla.', sten: 'Una soga de cada punta a una piedra pesada. Arrastra la piedra para moverla.' },
  stagb: { namn: 'Soga atrás', text: 'Lo mismo, pero hacia el otro lado.', sten: 'Lo mismo, pero hacia el otro lado.' }
};

// Nästa steg i ord, så länge ställningen inte är färdig
O.NASTA = { stod1: 'Elige un apoyo y ponlo en el suelo.', stod2: 'Otro apoyo más. Arrastra el anillo del suelo para moverlo.', sla: 'Pon la vara de la que colgará la ropa.', klar: 'Ya se puede colgar la ropa.', plats: 'Separa los apoyos para que quepa toda la ropa.' };

// Gav sig först: … (åt vilket håll och vilket stöd, 0 = vänster, 1 = höger, 2 = mitten)
O.FORST = {
  plan: { fram: 'Cayó hacia adelante, hacia ti', bak: 'Cayó hacia atrás, lejos de ti', ett: ['Se cayó el apoyo izquierdo', 'Se cayó el apoyo derecho', 'Se cayó el apoyo'] },
  ledad: 'Se doblaron las esquinas', ensidigt: 'La soga se aflojó', smal: { fram: 'Se levantó la pata de atrás', bak: 'Se levantó la pata de adelante' },
  sla: 'La vara, en el medio', ben: 'Una de las patas', strava: 'La diagonal',
  fot: ['Resbaló el pie izquierdo', 'Resbaló el pie derecho', 'Resbaló el pie del medio'], sjonk: ['Se hundió el pie izquierdo', 'Se hundió el pie derecho', 'Se hundió el pie del medio'],
  pal: ['El suelo alrededor del poste izquierdo', 'El suelo alrededor del poste derecho', 'El suelo alrededor del poste del medio'], uppdragen: 'Un poste se salió del suelo',
  ur_klykan: ['La vara saltó de la horqueta izquierda', 'La vara saltó de la horqueta derecha', 'La vara saltó de la horqueta del medio'],
  knut: 'Se soltó un nudo', vred: 'El nudo giró', pinne: 'Una estaca se salió del suelo', pinnesten: 'Una piedra se arrastró', rep: 'Se cortó una soga', lagt: 'La ropa tocó el suelo', okand: 'Se volcó todo el tendedero'
};

// Vad de säger. Gómez är rak och torr, Bloom är stor och bygger hellre än han tänker.
O.REPLIK = {
  plan: [['G', '– De frente se veía bien. De costado era una sola línea.'], ['B', '– Se fue para el lado donde nadie la sujetaba. Como yo en la taberna.'], ['G', '– Un portarretratos en una mesa hace lo mismo, hasta que alguien le abre la pata de atrás.']],
  ledad: [['G', '– No se quebró ninguna rama. Se doblaron las esquinas, todas a la vez.'], ['B', '– Se plegó como una silla de campaña. Yo me he sentado en una de esas.']],
  sla: [['G', '– Se quebró en el medio, lo más lejos que pudo de los apoyos.'], ['B', '– La oí crujir mucho antes. Pedía ayuda en el medio.']],
  ben: [['G', '– Se quebró la pata. Le tocó cargar más de lo que debía.'], ['B', '– Una pata de menos. Con eso basta para sentarse.']],
  fot: [['G', '– El pie se fue. El resto no tuvo elección.'], ['B', '– Se abrió de piernas. Yo lo hice una vez, y tampoco era la idea.']],
  sjonk: [['G', '– El pie se hundió, y la vara se fue con él por ese lado.'], ['B', '– Desapareció como mi bota ayer. La bota sigue allá abajo.']],
  pal: [['B', '– Yo cavé. El viento cavó más.'], ['G', '– El poste está entero. Lo que se agrandó fue el hoyo.']],
  pal50: [['B', '– Apisoné la tierra con los dos pies. El suelo igual se puso del lado del viento.'], ['G', '– El poste está entero. Lo que se agrandó fue el hoyo.']],
  strava: [['G', '– La diagonal aguantó hasta que no pudo más.']],
  vred: [['G', '– El nudo se quedó. La vara giró adentro.']],
  ensidigt: [['G', '– La soga sujetó hacia un lado. Hacia el otro colgaba y descansaba.'], ['B', '– La soga puede tirar. No puede empujar. Yo soy al revés.']],
  smal: [['G', '– El viento levantó una pata. Después faltaba muy poco.'], ['B', '– Se paró como caballo en dos patas. Se ve elegante un ratito.']],
  ur_klykan: [['G', '– La vara estaba en la horqueta. Nadie le había pedido que se quedara.'], ['B', '– Se bajó de un salto. La entiendo, había viento.']],
  knut: [['G', '– El nudo se corrió. Le tocó sujetar más que dos ramas.'], ['B', '– Mi nudo. No digo más sobre el asunto.']],
  pinne: [['G', '– La soga aguantó. La que se fue de viaje fue la estaca.'], ['B', '– Cuanto más empinada la soga, más tira hacia arriba. La estaca también quería ver el paisaje.']],
  pinnesten: [['B', '– La piedra se sumó al viaje. Y yo que la traje hasta acá.'], ['G', '– La soga iba tan empinada que levantó la piedra en vez de tirar de ella.']],
  rep: [['G', '– La soga estaba tensa como cuerda de violín, y después eran dos sogas.'], ['B', '– ¡Pum! Creí que alguien disparaba.']],
  uppdragen: [['G', '– Salió como una zanahoria.'], ['B', '– El hoyo sigue ahí. El que se fue fue el poste.']],
  lagt: [['G', '– El tendedero está en pie, pero las mangas están en la tierra.'], ['B', '– Lindo tendedero, para soldados bajitos.']],
  okand: [['G', '– Se volcó, enterito. Mira otra vez qué se movió primero.'], ['B', '– Todo cedió a la vez. Ponlo lento una vez más.']]
};
O.NASTAN = [['G', '– Aguantó la primera ráfaga. Fue la segunda la que se la llevó.'], ['B', '– ¡Tan cerca! Ya había empezado a aplaudir.']];
O.IGEN = [['B', '– El mismo lugar otra vez. ¿La sujeto yo, y ves lo que tengo que hacer?']];
O.RATT = [['G', '– Lo viste antes que yo.'], ['B', '– Justo donde señalaste. ¿Cómo sabías?']];
O.VISSTE = [['G', '– Lo supiste antes que el viento.'], ['B', '– Dijiste que aguanta, y aguanta. No le pido más a nadie.'], ['G', '– Correcto. Y lo dijiste en voz alta, antes. Esa es la diferencia entre saber y tener suerte.']];
O.HOLL = [['G', '– Está en pie. He visto oficiales que se tambalean más.'], ['B', '– Está en pie. Aguanté la respiración, así que no fui yo el que sopló.'], ['G', '– Cruje, se inclina y vuelve. Así mismo tiene que sonar.']];
// Spelaren sa att den håller, och den gjorde det inte
O.TRODDE = [['G', '– Yo también le tenía fe. Mira lo que hizo.'], ['B', '– Yo había apostado mi cena a que aguantaba.']];
O.SLUT = { rubrik: 'Los cinco lugares', text: 'Mañana sale un jinete hacia cada compañía con tu diseño bajo la montura. Antes de fin de mes estará armado en campamentos que nunca has visto, a veces un poco torcido, y lleno de camisas secas.', rad: ['G', '– Llevo tres años cosiendo soldados. Esto es lo primero que alguien hace que me manda menos.'] };
O.TRANG = [['B', '– Aguanta, pero queda ropa en el canasto. No cabe.']];
// När Bloom har hållit i stången: åt vilket håll han fick ta i mest
O.BLOOM = { djup: ['B', '– Se quería ir hacia adelante y hacia atrás todo el tiempo. Ahora quiero cenar. ¿Quién me releva?'], sida: ['B', '– Se quería ir de costado, como un borracho. Ahora quiero cenar. ¿Quién me releva?'] };
O.BLOOMRAD = { djup: 'Bloom tuvo que sujetar hacia adelante y hacia atrás.', sida: 'Bloom tuvo que sujetar de costado.' };
// Ta i den: svaret på en hand som trycker, först framåt och sedan i sidled
O.TAI = { stadig: ['G', '– Apenas se mueve. Es buena señal, pero el viento empuja más fuerte que yo.'], djup: ['G', '– Se cayó con una mano. Empujé hacia adelante.'], sida: ['G', '– Se cayó con una mano. Empujé de costado.'], mjuk: ['G', '– Cede para los dos lados. Está viva, pero inquieta.'], mjukdjup: ['G', '– Cede cuando empujo hacia adelante. De costado está más firme.'], mjuksida: ['G', '– Hacia adelante está firme. De costado se mece.'] };
O.STORM = { brast: ['B', '– ¡Ahí cedió! Medio metro por segundo de más, y ni uno menos.'], holl: ['B', '– Sigue en pie. Las carpas no.'] };
})();
