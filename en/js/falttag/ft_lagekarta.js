/* Fälttåget – LÄGEKARTAN (ft_lagekarta.js): kartan som öppnar spelet.

   Spelaren kommer först hit: en karta över krigsskådeplatsen, målad i kod, med fanor där trupperna stod
   vid den tid i kriget som spelaren har nått. Uppdraget som står på tur läggs ovanpå som en ruta
   (det sköter ft_krig_ui.js). Kartan visar läget som det var i verkligheten, också på "vad om"-grenarna.

   - Geografin (floder, kuster, höjder, orter) står i grader och räknas om till kilometer.
   - L.FAS är lägesbilderna: en rad text och styrkorna med flagga, plats och en mening var.
   - L.VY säger för varje nod i krigets träd vilken lägesbild som gäller och vart kartan ska titta.
   - L.skapa(canvas) ger kartan: visa(nod), synligt(rutan som inte är täckt), hela(), uppdraget().

   Ren data och matematik fram till L.skapa, så att den delen kan provköras i Node (test/lagekarta_test.js).
   Namn som börjar på f_ och o_ är nycklar och inga ord: de får aldrig översättas. */
(function (root) {
'use strict';
var FT = root.FT = root.FT || {};
var L = FT.Lagekarta = {};

// ═════════ Projektion: grader → kilometer (x österut, y söderut), med origo nära Humaitá ═════════
var KM = 111.2, LON0 = -58, LAT0 = -27, KOS = Math.cos(27 * Math.PI / 180);
function km(lon, lat) { return [(lon - LON0) * KM * KOS, (LAT0 - lat) * KM]; }
function platt(p) { var ut = [], i, k; for (i = 0; i < p.length; i++) { k = km(p[i][0], p[i][1]); ut.push(k[0], k[1]); } return ut; }
L.km = km;
L.KANT = { v: -78, o: -36, n: -8, s: -46 };      // så långt kartan är ritad

// ═════════ Geografin ═════════
// Kusterna går från Paranás delta: norrut längs Uruguay och Brasilien, söderut längs Argentina.
var KUST_O = [[-58.45, -34.05], [-58.1, -34.2], [-57.85, -34.47], [-57.3, -34.45], [-56.75, -34.72], [-56.2, -34.92], [-55.5, -34.8], [-54.95, -34.97], [-54.3, -34.68], [-53.75, -34.2], [-53.37, -33.74], [-52.7, -33.1], [-52.1, -32.15], [-51.4, -31.55], [-50.75, -30.9], [-50.2, -30.2], [-49.85, -29.5], [-49.2, -28.7], [-48.75, -28.3], [-48.55, -27.6], [-48.65, -26.9], [-48.55, -26.2], [-48.5, -25.55], [-47.9, -25.05], [-47.2, -24.5], [-46.4, -24.0], [-45.4, -23.75], [-44.6, -23.25], [-43.2, -22.98], [-42.0, -22.95], [-41.0, -22.0], [-40.9, -21.0], [-40.2, -20.0], [-39.8, -18.5], [-39.2, -17.0], [-39.0, -15.0], [-38.5, -13.0], [-37.0, -11.0], [-35.7, -9.6], [-34.9, -8.0], [-34.8, -5.0]];
var KUST_S = [[-58.45, -34.05], [-58.5, -34.35], [-58.37, -34.6], [-57.95, -34.85], [-57.4, -35.1], [-57.1, -35.5], [-57.35, -36.0], [-56.7, -36.4], [-57.5, -38.0], [-59.0, -38.7], [-61.5, -38.95], [-62.2, -39.2], [-62.1, -40.6], [-63.8, -41.15], [-65.0, -40.8], [-64.3, -42.5], [-65.1, -43.3], [-65.8, -45.0], [-67.5, -46.0], [-66.5, -48.5]];
var KUST_V = [[-80.5, -5.0], [-79.5, -8.0], [-78.6, -9.1], [-77.05, -12.05], [-76.2, -13.7], [-75.2, -15.4], [-72.7, -16.6], [-72.0, -17.0], [-71.35, -17.6], [-70.3, -18.5], [-70.15, -20.2], [-70.2, -22.1], [-70.45, -23.65], [-70.6, -25.4], [-70.9, -27.1], [-71.5, -28.9], [-71.35, -29.95], [-71.7, -31.0], [-71.55, -32.2], [-71.65, -33.05], [-71.95, -34.2], [-72.45, -35.35], [-73.1, -36.7], [-73.6, -37.5], [-73.4, -39.8], [-73.0, -41.5], [-74.0, -43.5], [-74.5, -46.0], [-75.5, -48.5]];
var HAV_O = KUST_O.concat([[-20, -5], [-20, -52], [-66.5, -52]]).concat(KUST_S.slice().reverse());
var HAV_V = KUST_V.concat([[-95, -48.5], [-95, -5]]);
var SJOAR = [
  [[-51.25, -30.05], [-50.7, -30.35], [-50.85, -30.9], [-51.3, -31.3], [-51.9, -31.75], [-52.1, -32.1], [-52.3, -31.85], [-51.95, -31.4], [-51.55, -31.05], [-51.35, -30.55]],      // Lagoa dos Patos
  [[-52.6, -32.25], [-52.9, -32.6], [-53.15, -33.0], [-53.45, -33.4], [-53.6, -33.1], [-53.2, -32.55], [-52.8, -32.2]],                                                            // Lagoa Mirim
  [[-69.9, -15.45], [-69.2, -15.6], [-68.75, -16.2], [-69.0, -16.55], [-69.6, -16.2]],                                                                                            // Titicaca
  [[-57.38, -25.24], [-57.3, -25.27], [-57.28, -25.36], [-57.34, -25.38], [-57.4, -25.31]],                                                                                       // Ypacaraí
  [[-57.5, -25.72], [-57.38, -25.78], [-57.36, -25.95], [-57.47, -25.98], [-57.55, -25.85]]                                                                                        // Ypoá
];
// [bredd, punkter]. Bredden är flodens rang: 4 = nedre Paraná, 1 = biflod.
var FLODER = [
  [3, [[-57.5, -16.3], [-57.75, -18.0], [-57.65, -19.0], [-57.8, -19.92], [-57.93, -20.5], [-57.87, -21.04], [-57.96, -22.08], [-57.75, -22.7], [-57.45, -23.4], [-57.25, -24.1], [-57.42, -24.75], [-57.66, -25.28], [-57.63, -25.42], [-57.58, -25.52], [-57.65, -25.62], [-57.85, -26.0], [-58.12, -26.3], [-58.15, -26.6], [-58.3, -26.86], [-58.42, -26.96], [-58.515, -27.025], [-58.535, -27.065], [-58.525, -27.09], [-58.56, -27.11], [-58.59, -27.13], [-58.615, -27.18], [-58.625, -27.24], [-58.64, -27.29]]],
  [3, [[-50.8, -19.8], [-51.6, -20.7], [-52.3, -21.6], [-53.1, -22.6], [-53.75, -23.3], [-54.3, -24.07], [-54.45, -24.8], [-54.6, -25.6], [-54.65, -26.4], [-55.0, -26.8], [-55.5, -27.13], [-55.88, -27.36], [-56.3, -27.48], [-56.69, -27.58], [-56.95, -27.45], [-57.34, -27.42], [-57.8, -27.32], [-58.24, -27.27], [-58.45, -27.285], [-58.64, -27.29]]],
  [4, [[-58.64, -27.29], [-58.78, -27.38], [-58.86, -27.48], [-58.88, -27.6], [-58.83, -27.95], [-59.05, -28.51], [-59.28, -29.14], [-59.55, -30.0], [-59.65, -30.74], [-60.1, -31.3], [-60.53, -31.73], [-60.72, -32.3], [-60.65, -32.95], [-60.2, -33.33], [-59.6, -33.65], [-59.0, -33.95], [-58.45, -34.1]]],
  [3, [[-52.0, -27.3], [-53.3, -27.15], [-54.2, -27.4], [-54.8, -27.6], [-55.25, -27.9], [-55.6, -28.2], [-56.02, -28.65], [-56.3, -28.95], [-56.55, -29.13], [-56.85, -29.45], [-57.1, -29.76], [-57.4, -30.0], [-57.63, -30.25], [-57.9, -30.8], [-58.0, -31.39], [-58.08, -32.32], [-58.15, -32.55], [-58.2, -33.0], [-58.45, -33.55], [-58.45, -34.05]]],
  [1.5, [[-63.47, -21.26], [-62.3, -22.25], [-61.0, -23.4], [-60.0, -24.2], [-59.0, -24.85], [-58.2, -25.15], [-57.68, -25.36]]],      // Pilcomayo
  [1.5, [[-64.3, -23.1], [-62.5, -24.0], [-61.0, -25.0], [-60.0, -25.85], [-59.0, -26.5], [-58.4, -26.87]]],                           // Bermejo
  [1.2, [[-56.1, -26.2], [-56.6, -26.42], [-57.13, -26.4], [-57.7, -26.55], [-58.15, -26.6]]],                                         // Tebicuary
  [1.2, [[-56.0, -22.22], [-56.52, -22.13], [-57.3, -22.2], [-57.96, -22.08]]],                                                        // Apa
  [1, [[-55.95, -22.6], [-56.5, -22.95], [-57.1, -23.12], [-57.55, -23.13]]],                                                          // Aquidabán
  [1, [[-55.9, -24.25], [-56.6, -24.1], [-57.22, -24.12]]],                                                                            // Jejuí
  [1.5, [[-54.2, -31.6], [-55.5, -32.4], [-56.6, -32.85], [-57.5, -33.1], [-58.35, -33.4]]],                                           // Río Negro
  [1.2, [[-54.5, -29.6], [-55.8, -29.45], [-56.8, -29.42]]],                                                                           // Ibicuí
  [1.2, [[-52.5, -25.7], [-53.8, -25.55], [-54.59, -25.6]]],                                                                           // Iguazú
  [1, [[-54.8, -18.5], [-56.0, -18.9], [-57.68, -19.25]]],                                                                             // Taquari
  [1, [[-56.0, -20.75], [-56.4, -20.24], [-57.0, -19.75], [-57.72, -19.5]]],                                                           // Miranda
  [1.2, [[-64.5, -26.0], [-63.0, -27.8], [-61.7, -29.5], [-60.9, -31.0], [-60.7, -31.65]]],                                            // Salado
  [0.8, [[-57.44, -25.6], [-57.52, -25.615], [-57.62, -25.6]]],                                                                        // Pikysyry
  [0.9, [[-56.1, -23.3], [-56.8, -23.4], [-57.35, -23.47]]],                                                                           // Ypané
  [0.9, [[-56.6, -25.0], [-57.1, -24.95], [-57.45, -24.85]]],                                                                          // Manduvirá
  [0.9, [[-56.2, -25.5], [-56.6, -25.95], [-56.95, -26.38]]],                                                                          // Tebicuary-mí
  [0.9, [[-55.5, -24.9], [-55.0, -25.3], [-54.62, -25.48]]],                                                                           // Acaray
  [0.9, [[-55.8, -25.55], [-55.2, -25.75], [-54.62, -25.62]]],                                                                         // Monday
  [0.9, [[-59.8, -23.2], [-58.6, -23.3], [-57.55, -23.25]]],                                                                           // Río Verde
  [0.9, [[-57.9, -28.55], [-58.5, -29.2], [-59.4, -29.95]]],                                                                           // Corriente
  [0.9, [[-57.2, -28.7], [-57.6, -29.6], [-57.65, -30.15]]],                                                                           // Miriñay
  [0.9, [[-58.0, -27.9], [-58.6, -28.5], [-59.1, -28.95]]],                                                                            // Santa Lucía
  [0.9, [[-58.6, -30.9], [-59.1, -32.0], [-59.35, -33.1]]],                                                                            // Gualeguay
  [0.9, [[-55.8, -30.75], [-56.6, -30.4], [-57.62, -30.2]]],                                                                           // Cuareim
  [1, [[-53.2, -29.0], [-52.6, -29.7], [-51.9, -29.95], [-51.25, -30.02]]],                                                            // Jacuí
  [1, [[-49.5, -23.3], [-51.5, -22.7], [-53.05, -22.6]]],                                                                              // Paranapanema
  [1, [[-47.5, -23.3], [-49.5, -21.8], [-51.55, -20.65]]],                                                                             // Tietê
  [1, [[-51.2, -24.8], [-52.6, -23.8], [-53.7, -23.3]]]                                                                                // Ivaí
];
// Växtlighet, utströdd som små tecken: [slag, lon, lat, halvbredd km, halvhöjd km, täthet]. t träd, p palmer och busk, g gräs, v vass
var VAXT = [
  ['t', -55.2, -25.0, 180, 310, 0.8], ['t', -54.6, -27.0, 130, 110, 0.8], ['t', -51, -24.5, 330, 480, 0.42], ['t', -56.9, -22.7, 120, 90, 0.45],
  ['v', -57.2, -18.7, 170, 200, 0.6], ['v', -57.4, -28.3, 115, 105, 0.65], ['v', -58.05, -26.98, 62, 34, 0.7],
  ['p', -61, -23.4, 380, 430, 0.42], ['g', -60.5, -35, 520, 300, 0.3], ['g', -56.5, -32.6, 230, 220, 0.26], ['g', -54.6, -30.4, 250, 170, 0.26], ['g', -58.6, -30.6, 150, 330, 0.2]
];
// Mark som skiljer sig från slätten: [lon, lat, halvbredd km, halvhöjd km, färg, styrka]
var MARK = [
  [-61, -23.4, 380, 430, '#b89a5c', 0.42],       // Gran Chaco, torr buskskog
  [-57.2, -18.7, 170, 200, '#6f9f96', 0.5],      // Pantanal
  [-55.2, -25.0, 180, 310, '#78945a', 0.5],      // skogarna i östra Paraguay
  [-54.6, -27.0, 130, 110, '#78945a', 0.45],     // Misiones
  [-57.4, -28.3, 115, 105, '#6f9f96', 0.48],     // Iberá
  [-58.05, -26.98, 62, 34, '#6f9f96', 0.5],      // Ñeembucú
  [-51, -24.5, 330, 480, '#8a9f62', 0.35],       // brasilianska höglandet
  [-60.5, -35, 520, 300, '#c6b878', 0.4],        // pampan
  [-68.6, -24, 260, 1500, '#9a8268', 0.4], [-69.8, -36, 200, 900, '#9a8268', 0.35]       // Anderna
];
// Höjdsträckningar, ritade som små bergstecken: [storlek, punkter]
var BERG = [
  [1, [[-57.35, -25.22], [-57.15, -25.33], [-56.95, -25.45], [-56.7, -25.6], [-56.3, -25.85]]],        // Cordillera de los Altos
  [1, [[-56.15, -22.3], [-55.85, -22.9], [-55.6, -23.5], [-55.3, -24.0], [-54.6, -24.1]]],             // Amambay och Maracayú
  [1, [[-55.3, -27.2], [-54.7, -26.9], [-54.2, -26.5], [-53.8, -26.2]]],
  [1, [[-53.5, -29.3], [-52.0, -29.2], [-50.8, -29.0], [-50.0, -28.3], [-49.6, -27.5]]],
  [1, [[-64.9, -30.3], [-64.8, -31.5], [-65.0, -32.6]]],
  [2, [[-76.5, -10.5], [-75.0, -12.5], [-73.0, -14.5], [-70.5, -16.0], [-69.0, -17.5], [-68.6, -19.5], [-68.3, -21.5], [-68.1, -23.0], [-68.4, -25.0], [-68.8, -27.0], [-69.6, -29.0], [-70.0, -31.0], [-70.0, -33.0], [-70.3, -35.0], [-70.8, -37.0], [-71.2, -39.5], [-71.8, -42.0], [-72.5, -45.0]]],
  [2, [[-67.0, -16.5], [-66.0, -18.5], [-66.5, -22.0], [-66.2, -24.5], [-66.8, -27.0], [-68.0, -29.5], [-68.9, -31.5], [-69.3, -33.5]]]
];
// Träsk som syns först på nära håll: [lon, lat, halvbredd km, halvhöjd km]
var TRASK = [[-58.525, -27.225, 5.5, 1.6], [-58.5, -27.185, 4, 1.2], [-58.45, -27.15, 3.5, 5], [-58.57, -27.16, 2.2, 3.4], [-58.47, -27.05, 5, 3], [-57.52, -25.62, 6, 1.2], [-57.75, -25.55, 5, 9], [-58.3, -27.1, 9, 6]];
L.GEO = { kustO: KUST_O, kustS: KUST_S, kustV: KUST_V, floder: FLODER, sjoar: SJOAR, berg: BERG };

// Länder och landskap: [text, lon, lat, storlek (2 = land, 1 = landskap, 0 = vatten), syns från skala]
var NAMN = [
  ['PARAGUAY', -56.5, -24.55, 2, 0], ['BRAZIL', -51.6, -22.6, 2, 0], ['ARGENTINA', -63.0, -30.2, 2, 0], ['URUGUAY', -56.0, -32.95, 2, 0], ['BOLIVIA', -63.6, -18.6, 2, 0], ['CHILE', -70.9, -36.2, 2, 0], ['PERU', -73.5, -12.8, 2, 0],
  ['GRAN CHACO', -60.4, -23.6, 1, 0.16], ['MATO GROSSO', -55.3, -19.9, 1, 0.16], ['CORRIENTES', -57.75, -28.95, 1, 0.42], ['ENTRE RÍOS', -59.05, -31.85, 1, 0.42], ['MISIONES', -54.75, -27.05, 1, 0.5], ['RIO GRANDE DO SUL', -53.7, -30.35, 1, 0.3],
  ['THE ANDES', -68.3, -25.6, 1, 0], ['Atlantic Ocean', -47.5, -31.5, 0, 0], ['Pacific Ocean', -74.8, -27.5, 0, 0], ['Río de la Plata', -56.75, -35.3, 0, 0.3],
  ['Río Paraguay', -57.05, -23.75, 0, 0.5], ['Río Paraná', -60.15, -30.35, 0, 0.5], ['Río Paraná', -55.25, -26.35, 0, 0.5], ['Río Uruguay', -58.75, -31.1, 0, 0.5], ['Pilcomayo', -60.2, -24.55, 0, 0.5], ['Bermejo', -60.75, -25.75, 0, 0.5], ['Tebicuary', -57.0, -26.62, 0, 1.6],
  ['Estero Bellaco', -58.525, -27.235, 0, 6], ['Chaco', -58.68, -27.08, 1, 5]
];
L.NAMN = NAMN;

// Orter: n namn, rang 1 (syns alltid) till 4 (syns bara på nära håll), t = typ: h huvudstad, s stad, b befästning, f fält, l läger
function O(n, lon, lat, r, t) { return { n: n, lon: lon, lat: lat, r: r, t: t || 's' }; }
L.ORTER = {
  o_asuncion: O('Asunción', -57.635, -25.285, 1, 'h'), o_humaita: O('Humaitá', -58.515, -27.07, 1, 'b'), o_corrientes: O('Corrientes', -58.835, -27.47, 1), o_buenosaires: O('Buenos Aires', -58.38, -34.61, 1, 'h'),
  o_montevideo: O('Montevideo', -56.19, -34.9, 1, 'h'), o_rio: O('Rio de Janeiro', -43.2, -22.9, 1, 'h'), o_santiago: O('Santiago', -70.67, -33.45, 1, 'h'), o_valparaiso: O('Valparaíso', -71.63, -33.04, 1),
  o_corumba: O('Corumbá', -57.65, -19.01, 1), o_coimbra: O('Fort Coimbra', -57.79, -19.92, 2, 'b'), o_concepcion: O('Concepción', -57.43, -23.41, 2), o_encarnacion: O('Encarnación', -55.87, -27.33, 2),
  o_uruguaiana: O('Uruguaiana', -57.09, -29.76, 2), o_paysandu: O('Paysandú', -58.08, -32.32, 2), o_rosario: O('Rosario', -60.65, -32.95, 2), o_portoalegre: O('Porto Alegre', -51.23, -30.03, 2),
  o_lapaz: O('La Paz', -68.15, -16.5, 2, 'h'), o_lima: O('Lima', -77.03, -12.05, 2, 'h'), o_sucre: O('Sucre', -65.26, -19.04, 3), o_mendoza: O('Mendoza', -68.84, -32.89, 2), o_cordoba: O('Córdoba', -64.18, -31.42, 2), o_saopaulo: O('São Paulo', -46.63, -23.55, 2),
  o_cuiaba: O('Cuiabá', -56.1, -15.6, 2), o_villarrica: O('Villarrica', -56.45, -25.78, 3), o_cerroleon: O('Cerro León', -57.17, -25.4, 3, 'l'), o_pilar: O('Pilar', -58.3, -26.86, 3), o_goya: O('Goya', -59.27, -29.14, 3),
  o_bellavista: O('Bella Vista', -59.05, -28.51, 3), o_concordia: O('Concordia', -58.02, -31.39, 3), o_saoborja: O('São Borja', -56.0, -28.66, 3), o_yatay: O('Yatay', -57.2, -29.66, 3, 'f'), o_alegrete: O('Alegrete', -55.79, -29.78, 3),
  o_miranda: O('Miranda', -56.38, -20.24, 3), o_nioaque: O('Nioaque', -55.83, -21.14, 3), o_olimpo: O('Fuerte Olimpo', -57.87, -21.04, 3, 'b'), o_sanjose: O('Palacio San José', -58.52, -32.42, 3), o_santafe: O('Santa Fe', -60.7, -31.63, 3),
  o_riachuelo: O('Riachuelo', -58.875, -27.575, 3, 'f'), o_pasopatria: O('Paso de la Patria', -58.55, -27.25, 3), o_tuyuti: O('Tuyutí', -58.49, -27.2, 3, 'f'), o_curupayty: O('Curupayty', -58.58, -27.125, 3, 'b'),
  o_sanfernando: O('San Fernando', -58.1, -26.62, 3, 'l'), o_villeta: O('Villeta', -57.565, -25.51, 3), o_piribebuy: O('Piribebuy', -57.04, -25.47, 3), o_curuguaty: O('Curuguaty', -55.7, -24.48, 3), o_cerrocora: O('Cerro Corá', -56.0, -22.65, 3, 'f'),
  o_sanestanislao: O('San Estanislao', -56.43, -24.65, 3), o_paraguari: O('Paraguarí', -57.15, -25.62, 4), o_luque: O('Luque', -57.49, -25.27, 4), o_curuzu: O('Curuzú', -58.605, -27.18, 4, 'b'), o_itapiru: O('Itapirú', -58.6, -27.272, 4, 'b'),
  o_pasopucu: O('Paso Pucú', -58.5, -27.13, 4, 'l'), o_yataity: O('Yataytí Corá', -58.455, -27.18, 4, 'f'), o_tuyucue: O('Tuyú Cué', -58.41, -27.13, 4), o_tayi: O('Tayí', -58.42, -26.95, 4), o_timbo: O('Timbó', -58.555, -27.01, 4, 'b'),
  o_angostura: O('Angostura', -57.61, -25.585, 4, 'b'), o_ytororo: O('Ytororó', -57.52, -25.45, 4, 'f'), o_avay: O('Avay', -57.5, -25.535, 4, 'f'), o_lomas: O('Lomas Valentinas', -57.46, -25.6, 4, 'f'), o_sanantonio: O('San Antonio', -57.55, -25.42, 4),
  o_palmas: O('Palmas', -57.62, -25.68, 4), o_azcurra: O('Azcurra', -57.13, -25.36, 4, 'l'), o_acosta: O('Acosta Ñu', -56.93, -25.38, 4, 'f'), o_yhu: O('Yhú', -55.92, -25.05, 3), o_espadin: O('Espadín', -55.4, -24.1, 4, 'l'), o_caraguatay: O('Caraguatay', -56.83, -25.23, 4), o_valenzuela: O('Valenzuela', -56.87, -25.6, 4)
};
// Rangens tröskel i bildpunkter per kilometer
var RANG = [0, 0, 0.3, 0.7, 4.2];

// ═════════ Lägesbilderna ═════════
// s = sida (py, br, ar, uy), t = slag av märke: A armé, F flotta, B befästning, H huvudstad eller regering.
// id går igen mellan lägesbilderna, så att märket kan flytta sig på kartan när tiden går.
function T(id, s, t, lon, lat, namn, text) { return { id: id, s: s, t: t, lon: lon, lat: lat, namn: namn, text: text }; }
var VAG_CHILE = [[-57.64, -25.28], [-58.3, -26.9], [-58.85, -27.5], [-59.6, -30.0], [-60.65, -32.95], [-62.4, -32.3], [-64.18, -31.42], [-66.6, -32.5], [-68.84, -32.89], [-69.9, -32.85], [-70.67, -33.45], [-71.63, -33.04]];
L.FAS = {
  f_fred: { nar: 'April 1864', rad: 'There is peace on the rivers. But in Uruguay a civil war is being fought, and the neighbours are watching it closely.',
    styrkor: [
      T('py_arme', 'py', 'A', -57.17, -25.4, 'Cerro León', 'The camp at Cerro León. Thousands of recruits have been drilling here since March.'),
      T('py_hum', 'py', 'B', -58.515, -27.07, 'Humaitá', 'The fortress of Humaitá. Its batteries watch the bend where the river is at its narrowest.'),
      T('py_flotta', 'py', 'F', -57.7, -25.22, 'The fleet', 'The fleet at Asunción: paddle steamers built for trade, and the gunboat Tacuarí.'),
      T('uy_arme', 'uy', 'A', -56.9, -32.55, 'Flores', 'Venancio Flores and his Colorados, in revolt against the government in Montevideo since April 1863.'),
      T('uy_reg', 'uy', 'H', -56.19, -34.9, 'Montevideo', 'The Blanco government in Montevideo. It looks on Paraguay as its friend.'),
      T('ar_arme', 'ar', 'H', -58.38, -34.61, 'Mitre', 'President Bartolomé Mitre in Buenos Aires. Argentina declares itself neutral, but in the city they help Flores.'),
      T('br_arme', 'br', 'A', -54.6, -30.9, 'Rio Grande do Sul', 'Brazilian troops on the border. The Empire is making demands on Uruguay.')],
    pilar: [{ s: 'gu', p: VAG_CHILE }] },
  f_fore: { nar: 'November 1864', rad: 'Brazil went into Uruguay in October. Paraguay had warned against it, and now answers by seizing the Brazilian steamer Marquês de Olinda.',
    styrkor: [
      T('py_arme', 'py', 'A', -57.17, -25.4, 'Cerro León', 'The army is gathered in the camp at Cerro León, waiting for orders.'),
      T('py_hum', 'py', 'B', -58.515, -27.07, 'Humaitá', 'The fortress of Humaitá. Its batteries watch the bend where the river is at its narrowest.'),
      T('py_flotta', 'py', 'F', -57.7, -25.22, 'Tacuarí', 'The gunboat Tacuarí has overtaken the Marquês de Olinda and brought her back to Asunción.'),
      T('py_norr', 'py', 'A', -57.43, -23.41, 'Concepción', 'Troops at Concepción, nearest to Mato Grosso.'),
      T('py_ost', 'py', 'A', -55.87, -27.33, 'Encarnación', 'A division at Encarnación, facing the Paraná.'),
      T('br_arme', 'br', 'A', -57.2, -31.85, 'Brazil\'s army', 'Brazilian troops in Uruguay since October, on Flores\'s side.'),
      T('uy_arme', 'uy', 'A', -57.75, -32.6, 'Flores', 'Venancio Flores and his Colorados, now with Brazil behind them.'),
      T('uy_reg', 'uy', 'H', -56.19, -34.9, 'Montevideo', 'The government in Montevideo, which has asked Paraguay for help.'),
      T('br_flotta', 'br', 'F', -57.45, -34.62, 'Tamandaré', 'Admiral Tamandaré\'s fleet in the Río de la Plata.'),
      T('br_norr', 'br', 'B', -57.79, -19.92, 'Fort Coimbra', 'Fort Coimbra, the gateway to Mato Grosso. The garrison is small and help is far away.'),
      T('ar_arme', 'ar', 'H', -58.38, -34.61, 'Mitre', 'President Bartolomé Mitre in Buenos Aires. Argentina declares itself neutral, but in the city they help Flores.'),
      T('ar_urq', 'ar', 'A', -59.25, -31.95, 'Urquiza', 'Justo José de Urquiza, the strong man of Entre Ríos. López is counting on him.')] },
  f_val: { nar: 'December 1864', rad: 'The army stands ready. To the north lies Mato Grosso, almost undefended. To the south Paraguay\'s friends are besieged in Paysandú.',
    styrkor: [
      T('py_arme', 'py', 'A', -57.17, -25.4, 'Cerro León', 'The army is gathered in the camp at Cerro León, waiting for orders.'),
      T('py_hum', 'py', 'B', -58.515, -27.07, 'Humaitá', 'The fortress of Humaitá. Its batteries watch the bend where the river is at its narrowest.'),
      T('py_flotta', 'py', 'F', -57.7, -25.22, 'The fleet', 'The steamers of the fleet lie with steam up at Asunción.'),
      T('py_norr', 'py', 'A', -57.43, -23.41, 'Concepción', 'Troops at Concepción, nearest to Mato Grosso.'),
      T('py_ost', 'py', 'A', -55.87, -27.33, 'Encarnación', 'A division at Encarnación, facing the Paraná.'),
      T('br_arme', 'br', 'A', -57.75, -32.18, 'Brazil\'s army', 'Paysandú has been besieged since 3 December by Brazilians and Colorados.'),
      T('uy_arme', 'uy', 'A', -57.72, -32.5, 'Flores', 'Venancio Flores and his Colorados, now with Brazil behind them.'),
      T('uy_reg', 'uy', 'H', -58.08, -32.32, 'Leandro Gómez', 'Colonel Leandro Gómez holds Paysandú with about a thousand men.'),
      T('br_flotta', 'br', 'F', -58.2, -32.75, 'Tamandaré', 'Tamandaré\'s gunboats are shelling Paysandú from the river.'),
      T('br_norr', 'br', 'B', -57.79, -19.92, 'Fort Coimbra', 'Fort Coimbra, the gateway to Mato Grosso. The garrison is small and help is far away.'),
      T('ar_arme', 'ar', 'H', -58.38, -34.61, 'Mitre', 'President Bartolomé Mitre in Buenos Aires. Argentina declares itself neutral, but in the city they help Flores.'),
      T('ar_urq', 'ar', 'A', -59.25, -31.95, 'Urquiza', 'Justo José de Urquiza, the strong man of Entre Ríos. López is counting on him.')],
    pilar: [{ s: 'py', val: 1, p: [[-57.5, -24.9], [-57.3, -23.6], [-57.85, -21.6], [-57.8, -20.3]] }, { s: 'py', val: 1, p: [[-57.6, -25.9], [-58.2, -27.6], [-58.2, -29.6], [-58.1, -31.7]] }] },
  f_norr: { nar: 'December 1864', rad: 'Two columns are making for Mato Grosso: one up the river and one overland.',
    styrkor: [
      T('py_flotta', 'py', 'F', -57.92, -21.35, 'Barrios', 'Colonel Vicente Barrios is going up the river with steamers and about 3,000 men.'),
      T('py_norr', 'py', 'A', -56.7, -22.35, 'Resquín', 'Colonel Resquín is riding into Mato Grosso overland with the cavalry.'),
      T('br_norr', 'br', 'B', -57.79, -19.92, 'Fort Coimbra', 'Lieutenant Colonel Porto Carrero defends the fort with about 150 men.'),
      T('br_cor', 'br', 'A', -57.65, -19.01, 'Corumbá', 'Corumbá, the province\'s harbour on the river.'),
      T('br_mir', 'br', 'A', -56.38, -20.24, 'Miranda', 'Small Brazilian garrisons at Miranda and Nioaque.'),
      T('py_arme', 'py', 'A', -57.17, -25.4, 'Cerro León', 'The bulk of the army remains in the camp at Cerro León.'),
      T('py_hum', 'py', 'B', -58.515, -27.07, 'Humaitá', 'The fortress of Humaitá. Its batteries watch the bend where the river is at its narrowest.'),
      T('py_ost', 'py', 'A', -55.87, -27.33, 'Encarnación', 'A division at Encarnación, facing the Paraná.'),
      T('br_arme', 'br', 'A', -57.75, -32.18, 'Brazil\'s army', 'Paysandú has been besieged since 3 December by Brazilians and Colorados.'),
      T('uy_arme', 'uy', 'A', -57.72, -32.5, 'Flores', 'Venancio Flores and his Colorados, now with Brazil behind them.'),
      T('ar_arme', 'ar', 'H', -58.38, -34.61, 'Mitre', 'President Bartolomé Mitre in Buenos Aires. Argentina declares itself neutral, but in the city they help Flores.')],
    pilar: [{ s: 'py', p: [[-57.96, -22.1], [-57.88, -21.0], [-57.92, -20.5], [-57.8, -20.05]] }, { s: 'py', p: [[-57.3, -23.3], [-56.6, -22.2], [-56.0, -21.3], [-56.3, -20.4]] }] },
  f_soder: { nar: 'December 1864', rad: 'What if: instead of going north, a column hurries south to relieve Paysandú.',
    styrkor: [
      T('py_arme', 'py', 'A', -58.15, -28.3, 'Your column', 'The forced march: 620 kilometres through the marshes of Corrientes before the town falls.'),
      T('py_hum', 'py', 'B', -58.515, -27.07, 'Humaitá', 'The fortress of Humaitá. Its batteries watch the bend where the river is at its narrowest.'),
      T('br_arme', 'br', 'A', -57.75, -32.18, 'Brazil\'s army', 'Paysandú has been besieged since 3 December by Brazilians and Colorados.'),
      T('uy_arme', 'uy', 'A', -57.72, -32.5, 'Flores', 'Venancio Flores and his Colorados, now with Brazil behind them.'),
      T('uy_reg', 'uy', 'H', -58.08, -32.32, 'Leandro Gómez', 'Colonel Leandro Gómez holds Paysandú with about a thousand men.'),
      T('br_flotta', 'br', 'F', -58.2, -32.75, 'Tamandaré', 'Tamandaré\'s gunboats are shelling Paysandú from the river.'),
      T('ar_arme', 'ar', 'H', -58.38, -34.61, 'Mitre', 'President Bartolomé Mitre in Buenos Aires. Argentina declares itself neutral, but in the city they help Flores.'),
      T('ar_urq', 'ar', 'A', -59.25, -31.95, 'Urquiza', 'Justo José de Urquiza, the strong man of Entre Ríos. López is counting on him.')],
    pilar: [{ s: 'py', p: [[-58.2, -27.6], [-58.15, -28.9], [-58.2, -30.3], [-58.1, -31.8]] }] },
  f_corr: { nar: 'April 1865', rad: 'Argentina has refused to let Paraguay\'s troops through. López answers with war, and the army crosses the Paraná towards Corrientes.',
    styrkor: [
      T('py_arme', 'py', 'A', -58.62, -27.26, 'Robles', 'General Wenceslao Robles takes the Army of the South across the Paraná.'),
      T('py_flotta', 'py', 'F', -58.89, -27.44, 'The fleet', 'Five steamers enter the harbour of Corrientes on 13 April and take two Argentine warships.'),
      T('ar_kor', 'ar', 'A', -58.72, -27.62, 'Lagraña', 'Governor Lagraña leaves the town and calls the province to arms.'),
      T('py_hum', 'py', 'B', -58.515, -27.07, 'Humaitá', 'The fortress of Humaitá, where the army and the fleet have their base.'),
      T('py_ost', 'py', 'A', -55.87, -27.33, 'Estigarribia', 'At Encarnación a second column is gathering under Lieutenant Colonel Estigarribia.'),
      T('br_flotta', 'br', 'F', -59.45, -29.7, 'Brazil\'s squadron', 'Brazil\'s squadron is on its way up the Paraná.'),
      T('ar_arme', 'ar', 'H', -58.38, -34.61, 'Mitre', 'Mitre receives the news in Buenos Aires. On 1 May the Triple Alliance is signed.'),
      T('uy_arme', 'uy', 'H', -56.19, -34.9, 'Flores', 'Flores now rules in Montevideo and joins the alliance.'),
      T('br_arme', 'br', 'A', -57.0, -31.6, 'Brazil\'s army', 'Brazil\'s army in Uruguay is making ready to go north.')],
    pilar: [{ s: 'py', p: [[-58.6, -27.22], [-58.7, -27.38], [-58.8, -27.46]] }, { s: 'py', p: [[-58.8, -27.55], [-58.78, -28.0], [-58.98, -28.5], [-59.2, -29.05]] }] },
  f_ria: { nar: 'June 1865', rad: 'Brazil\'s squadron lies at anchor below Corrientes and closes the river. The fleet is to surprise it at dawn.',
    styrkor: [
      T('br_flotta', 'br', 'F', -58.905, -27.555, 'Barroso', 'Barroso\'s squadron: nine steamers at anchor on the Chaco side, above the Riachuelo.'),
      T('py_flotta', 'py', 'F', -58.6, -27.16, 'Meza', 'Commodore Meza goes down the river tonight with the steamers and the gun barges.'),
      T('py_bat', 'py', 'B', -58.85, -27.6, 'Bruguez', 'Bruguez has brought guns up to the river bluff at Riachuelo.'),
      T('py_arme', 'py', 'A', -59.2, -29.0, 'Robles', 'Robles stands far to the south with the Army of the South, at Goya.'),
      T('py_hum', 'py', 'B', -58.515, -27.07, 'Humaitá', 'The fortress of Humaitá, where the army and the fleet have their base.'),
      T('py_ost', 'py', 'A', -56.0, -28.6, 'Estigarribia', 'Estigarribia crosses the River Uruguay at São Borja.'),
      T('ar_arme', 'ar', 'A', -58.02, -31.39, 'Mitre', 'The allies are gathering at Concordia under Mitre.'),
      T('ar_urq', 'ar', 'A', -58.95, -30.7, 'Urquiza', 'Urquiza\'s horsemen from Entre Ríos. In July they ride home rather than fight Paraguay.'),
      T('br_arme', 'br', 'A', -57.75, -31.55, 'Osório', 'Brazil\'s army under General Osório, on its way to Concordia.'),
      T('uy_arme', 'uy', 'A', -57.9, -31.8, 'Flores', 'Flores with Uruguay\'s troops.')],
    pilar: [{ s: 'py', p: [[-58.58, -27.13], [-58.62, -27.27], [-58.8, -27.42], [-58.87, -27.52]] }] },
  f_uru: { nar: 'August 1865', rad: 'Two columns are marching south, one on each side of the River Uruguay. They cannot help each other.',
    styrkor: [
      T('py_ost', 'py', 'A', -57.06, -29.76, 'Estigarribia', 'Lieutenant Colonel Estigarribia, the eastern bank. He entered Uruguaiana on 5 August.'),
      T('py_duarte', 'py', 'A', -57.22, -29.64, 'Duarte', 'Major Pedro Duarte, the western bank, with about 3,000 men.'),
      T('uy_arme', 'uy', 'A', -57.6, -30.35, 'Flores', 'Flores is marching north with the allies\' vanguard, over 10,000 men.'),
      T('ar_arme', 'ar', 'A', -58.02, -31.39, 'Mitre', 'The main army at Concordia under Mitre.'),
      T('br_arme', 'br', 'A', -56.35, -29.78, 'Canabarro', 'General Canabarro shadows Estigarribia with the militia of Rio Grande without attacking.'),
      T('py_arme', 'py', 'A', -58.75, -28.15, 'Resquín', 'The Army of the South in Corrientes, now under Resquín. Robles has been removed.'),
      T('br_flotta', 'br', 'F', -59.12, -28.75, 'Brazil\'s squadron', 'Brazil\'s squadron on the Paraná.'),
      T('py_hum', 'py', 'B', -58.515, -27.07, 'Humaitá', 'The fortress of Humaitá, where the army and the fleet have their base.')],
    pilar: [{ s: 'py', p: [[-56.05, -28.75], [-56.5, -29.2], [-56.95, -29.65]] }, { s: 'py', p: [[-56.2, -28.6], [-56.75, -29.15], [-57.15, -29.55]] }, { s: 'al', p: [[-57.95, -31.2], [-57.75, -30.6], [-57.35, -29.85]] }] },
  f_patria: { nar: 'April 1866', rad: 'Paraguay has pulled its army back across the Paraná. Now the allies are crossing the river.',
    styrkor: [
      T('py_arme', 'py', 'A', -58.545, -27.238, 'López', 'Marshal López with the army, about 30,000 men, north of the river.'),
      T('py_bat', 'py', 'B', -58.6, -27.272, 'Itapirú', 'The fort of Itapirú at the crossing.'),
      T('br_arme', 'br', 'A', -58.665, -27.315, 'Osório', 'General Osório leads the first landing on 16 April.'),
      T('ar_arme', 'ar', 'A', -58.6, -27.345, 'Mitre', 'Mitre, the allies\' commander-in-chief, with the Argentines.'),
      T('uy_arme', 'uy', 'A', -58.74, -27.355, 'Flores', 'Flores with Uruguay\'s troops.'),
      T('br_flotta', 'br', 'F', -58.675, -27.275, 'Tamandaré', 'Admiral Tamandaré\'s fleet covers the crossing with its guns.'),
      T('py_hum', 'py', 'B', -58.515, -27.07, 'Humaitá', 'The fortress of Humaitá, twenty kilometres behind the front.')],
    pilar: [{ s: 'al', p: [[-58.66, -27.31], [-58.63, -27.285], [-58.6, -27.262]] }] },
  f_bellaco: { nar: 'May 1866', rad: 'The allies stand north of the Paraná. Their vanguard lies in camp south of the marsh of Estero Bellaco.',
    styrkor: [
      T('py_diaz', 'py', 'A', -58.505, -27.198, 'Díaz', 'Colonel José Díaz goes through the passes at midday with about 5,000 men.'),
      T('uy_arme', 'uy', 'A', -58.53, -27.243, 'Flores', 'Flores\'s vanguard: Uruguayans and Brazilians in camp.'),
      T('br_arme', 'br', 'A', -58.565, -27.258, 'Osório', 'Osório\'s Brazilians, barely an hour\'s march behind the vanguard.'),
      T('ar_arme', 'ar', 'A', -58.5, -27.268, 'Mitre', 'Mitre, the allies\' commander-in-chief, with the Argentines.'),
      T('py_arme', 'py', 'A', -58.5, -27.135, 'López', 'López with the main force behind the northern marsh.'),
      T('br_flotta', 'br', 'F', -58.66, -27.275, 'Tamandaré', 'Admiral Tamandaré\'s fleet where the rivers meet.'),
      T('py_hum', 'py', 'B', -58.515, -27.07, 'Humaitá', 'The fortress of Humaitá, twenty kilometres behind the front.')],
    pilar: [{ s: 'py', p: [[-58.505, -27.203], [-58.515, -27.222], [-58.527, -27.238]] }] },
  f_tuyuti: { nar: 'May 1866', rad: 'The allies have pitched camp on the heights at Tuyutí. López means to attack from several directions at once.',
    styrkor: [
      T('py_arme', 'py', 'A', -58.49, -27.158, 'López', 'About 24,000 men in four columns: Barrios, Díaz, Marcó and Resquín.'),
      T('br_arme', 'br', 'A', -58.505, -27.212, 'Osório', 'Osório\'s Brazilians in the centre and left of the camp, with Mallet\'s guns behind a ditch.'),
      T('ar_arme', 'ar', 'A', -58.455, -27.212, 'Mitre', 'The Argentines on the right wing of the camp.'),
      T('uy_arme', 'uy', 'A', -58.485, -27.193, 'Flores', 'Flores in the foremost line of the camp.'),
      T('br_flotta', 'br', 'F', -58.66, -27.275, 'Tamandaré', 'Admiral Tamandaré\'s fleet where the rivers meet.'),
      T('py_hum', 'py', 'B', -58.515, -27.07, 'Humaitá', 'The fortress of Humaitá, twenty kilometres behind the front.')],
    pilar: [{ s: 'py', p: [[-58.535, -27.165], [-58.545, -27.19], [-58.525, -27.208]] }, { s: 'py', p: [[-58.505, -27.165], [-58.5, -27.185]] }, { s: 'py', p: [[-58.48, -27.163], [-58.482, -27.183]] }, { s: 'py', p: [[-58.45, -27.165], [-58.435, -27.19], [-58.45, -27.208]] }] },
  f_curu: { nar: 'September 1866', rad: 'After Tuyutí both sides dig in. The allies have taken Curuzú on the river and now stand before Curupayty.',
    styrkor: [
      T('py_diaz', 'py', 'A', -58.572, -27.128, 'Díaz', 'General Díaz in the trenches at Curupayty: about 5,000 men and 49 guns.'),
      T('py_arme', 'py', 'A', -58.5, -27.13, 'López', 'The headquarters at Paso Pucú.'),
      T('br_arme', 'br', 'A', -58.598, -27.178, 'Porto Alegre', 'The Viscount of Porto Alegre\'s corps, which took Curuzú on 3 September.'),
      T('ar_arme', 'ar', 'A', -58.48, -27.205, 'Mitre', 'Mitre in the camp at Tuyutí.'),
      T('uy_arme', 'uy', 'A', -58.51, -27.212, 'Flores', 'Flores with Uruguay\'s troops.'),
      T('br_flotta', 'br', 'F', -58.625, -27.155, 'Tamandaré', 'Tamandaré\'s ironclads are to silence the batteries from the river.'),
      T('py_hum', 'py', 'B', -58.515, -27.07, 'Humaitá', 'The fortress of Humaitá, five kilometres behind the lines.')],
    pilar: [{ s: 'al', p: [[-58.6, -27.172], [-58.592, -27.152], [-58.582, -27.136]] }],
    verk: [{ s: 'py', p: [[-58.585, -27.128], [-58.555, -27.145], [-58.52, -27.168], [-58.485, -27.165], [-58.455, -27.135], [-58.46, -27.095], [-58.49, -27.062]] }, { s: 'al', p: [[-58.535, -27.197], [-58.5, -27.192], [-58.465, -27.197], [-58.44, -27.187]] }] },
  f_1867: { nar: 'April 1867', rad: 'The front stands still before the fortress lines. Cholera is going through both camps.',
    styrkor: [
      T('py_arme', 'py', 'A', -58.5, -27.13, 'López', 'The headquarters at Paso Pucú, in the middle of the quadrilateral of trenches.'),
      T('py_diaz', 'py', 'B', -58.58, -27.125, 'Curupayty', 'The batteries at Curupayty, which bar the river.'),
      T('py_hum', 'py', 'B', -58.515, -27.07, 'Humaitá', 'The fortress of Humaitá, the northern corner of the quadrilateral.'),
      T('br_arme', 'br', 'A', -58.5, -27.207, 'Caxias', 'The Marquis of Caxias has commanded the Brazilians since November.'),
      T('br_pa', 'br', 'A', -58.6, -27.18, 'Porto Alegre', 'Porto Alegre\'s corps at Curuzú.'),
      T('ar_arme', 'ar', 'A', -58.46, -27.21, 'Gelly y Obes', 'The Argentines. Mitre has gone home to put down risings in the provinces.'),
      T('br_flotta', 'br', 'F', -58.627, -27.16, 'Inácio', 'Admiral Inácio\'s ironclads below Curupayty.')],
    verk: [{ s: 'py', p: [[-58.585, -27.128], [-58.555, -27.145], [-58.52, -27.168], [-58.485, -27.165], [-58.455, -27.135], [-58.46, -27.095], [-58.49, -27.062]] }, { s: 'al', p: [[-58.535, -27.197], [-58.5, -27.192], [-58.465, -27.197], [-58.44, -27.187]] }] },
  f_1867b: { nar: 'November 1867', rad: 'The allies have gone round the fortress lines to the east and reached the river north of Humaitá. The ring is closing.',
    styrkor: [
      T('py_arme', 'py', 'A', -58.5, -27.13, 'López', 'The headquarters at Paso Pucú, in the middle of the quadrilateral of trenches.'),
      T('py_diaz', 'py', 'B', -58.58, -27.125, 'Curupayty', 'The batteries at Curupayty, which bar the river.'),
      T('py_hum', 'py', 'B', -58.515, -27.07, 'Humaitá', 'The fortress of Humaitá, the northern corner of the quadrilateral.'),
      T('br_arme', 'br', 'A', -58.41, -27.13, 'Caxias', 'Caxias\'s headquarters at Tuyú Cué.'),
      T('br_tayi', 'br', 'A', -58.42, -26.955, 'Tayí', 'The Brazilians take Tayí on the river on 2 November.'),
      T('br_pa', 'br', 'A', -58.495, -27.207, 'Porto Alegre', 'Porto Alegre holds the base at Tuyutí, with its stores and sutlers.'),
      T('ar_arme', 'ar', 'A', -58.43, -27.17, 'Mitre', 'The Argentines, with Mitre back as commander-in-chief.'),
      T('br_flotta', 'br', 'F', -58.572, -27.098, 'Inácio', 'The ironclads passed Curupayty in August and now lie below Humaitá.')],
    pilar: [{ s: 'al', p: [[-58.47, -27.2], [-58.42, -27.17], [-58.4, -27.1], [-58.41, -27.0], [-58.42, -26.965]] }],
    verk: [{ s: 'py', p: [[-58.585, -27.128], [-58.555, -27.145], [-58.52, -27.168], [-58.485, -27.165], [-58.455, -27.135], [-58.46, -27.095], [-58.49, -27.062]] }] },
  f_hum: { nar: 'February 1868', rad: 'The river has risen over the chain. Tonight the ironclads will try to pass Humaitá.',
    styrkor: [
      T('py_hum', 'py', 'B', -58.515, -27.07, 'Humaitá', 'The batteries in the bend, among them the Londres, and the chain across the river.'),
      T('br_flotta', 'br', 'F', -58.562, -27.105, 'The ironclads', 'Six ironclads under Commodore Delfim de Carvalho: three larger ships, each with a monitor lashed alongside.'),
      T('py_bat', 'py', 'B', -58.555, -27.01, 'Timbó', 'The battery at Timbó on the Chaco side.'),
      T('py_arme', 'py', 'A', -58.5, -27.13, 'López', 'López at Paso Pucú. In March he crosses the river and goes north through the Chaco.'),
      T('br_arme', 'br', 'A', -58.41, -27.13, 'Caxias', 'Caxias\'s army holds the landward side.'),
      T('br_tayi', 'br', 'A', -58.42, -26.955, 'Tayí', 'The Brazilians at Tayí close the river to the north.'),
      T('ar_arme', 'ar', 'A', -58.46, -27.2, 'Gelly y Obes', 'The Argentines south of the quadrilateral.')],
    pilar: [{ s: 'al', p: [[-58.56, -27.1], [-58.528, -27.085], [-58.538, -27.06], [-58.51, -27.02]] }],
    verk: [{ s: 'py', p: [[-58.585, -27.128], [-58.555, -27.145], [-58.52, -27.168], [-58.485, -27.165], [-58.455, -27.135], [-58.46, -27.095], [-58.49, -27.062]] }] },
  f_hum2: { nar: 'July 1868', rad: 'López has gone north with the bulk of the army. Left in Humaitá is a garrison that is starving.',
    styrkor: [
      T('py_hum', 'py', 'B', -58.515, -27.07, 'Martínez', 'Colonel Francisco Martínez holds Humaitá with about 3,000 men.'),
      T('py_arme', 'py', 'A', -58.1, -26.62, 'López', 'López\'s new camp at San Fernando, north of the Tebicuary.'),
      T('br_arme', 'br', 'A', -58.455, -27.1, 'Caxias', 'Caxias has closed the ring round the fortress.'),
      T('ar_arme', 'ar', 'A', -58.575, -27.04, 'Rivas', 'Argentines and Brazilians under General Rivas bar the Chaco side.'),
      T('br_flotta', 'br', 'F', -58.5, -27.0, 'The ironclads', 'Ironclads lie both above and below the fortress.'),
      T('br_tayi', 'br', 'A', -58.42, -26.955, 'Tayí', 'The Brazilians at Tayí close the river to the north.')] },
  f_dez: { nar: 'December 1868', rad: 'López has drawn a new line behind the Pikysyry stream. Caxias goes round it through the Chaco and lands north of the line.',
    styrkor: [
      T('py_arme', 'py', 'A', -57.465, -25.6, 'López', 'The headquarters on Itá Ybaté, in the hills known as Lomas Valentinas.'),
      T('py_bat', 'py', 'B', -57.61, -25.585, 'Angostura', 'The batteries at Angostura, under the English engineer George Thompson.'),
      T('py_cab', 'py', 'A', -57.515, -25.455, 'Caballero', 'General Bernardino Caballero with about 5,000 men at the bridge over the Ytororó.'),
      T('br_arme', 'br', 'A', -57.56, -25.41, 'Caxias', 'Caxias has built a road through the Chaco and landed at San Antonio, behind the line.'),
      T('ar_arme', 'ar', 'A', -57.6, -25.69, 'Gelly y Obes', 'The Argentines and a Brazilian corps remain in front of the line, at Palmas.'),
      T('br_flotta', 'br', 'F', -57.67, -25.5, 'The ironclads', 'The ironclads command the river.'),
      T('py_reg', 'py', 'H', -57.49, -25.27, 'Luque', 'Luque, the capital since Asunción was evacuated in February.')],
    pilar: [{ s: 'al', p: [[-57.66, -25.7], [-57.76, -25.62], [-57.78, -25.5], [-57.68, -25.41], [-57.57, -25.41]] }, { s: 'al', p: [[-57.555, -25.425], [-57.525, -25.45], [-57.505, -25.53], [-57.475, -25.59]] }],
    verk: [{ s: 'py', p: [[-57.61, -25.59], [-57.55, -25.605], [-57.5, -25.61], [-57.45, -25.595]] }] },
  f_dez2: { nar: 'January 1869', rad: 'The army is beaten at Lomas Valentinas, and Angostura has surrendered. Brazilian troops march into an empty Asunción.',
    styrkor: [
      T('br_arme', 'br', 'A', -57.6, -25.3, 'Caxias', 'Asunción is occupied on 1 January 1869. Caxias declares the war over and goes home.'),
      T('py_arme', 'py', 'A', -57.17, -25.4, 'López', 'López got away with a handful of horsemen. In the Cordillera he is gathering a new army.'),
      T('ar_arme', 'ar', 'A', -57.52, -25.4, 'Gelly y Obes', 'The Argentines pitch camp outside the town.'),
      T('br_flotta', 'br', 'F', -57.7, -25.24, 'The ironclads', 'The ironclads lie at anchor off Asunción.'),
      T('py_reg', 'py', 'H', -57.04, -25.47, 'Piribebuy', 'Piribebuy, the country\'s third capital.')] },
  f_cord: { nar: '1869', rad: 'Caxias has gone home. In the Cordillera López has gathered a new army of boys, old men and wounded.',
    styrkor: [
      T('py_arme', 'py', 'A', -57.13, -25.36, 'López', 'López in the pass at Azcurra with about 12,000 men.'),
      T('py_reg', 'py', 'H', -57.04, -25.47, 'Piribebuy', 'Piribebuy, the country\'s third capital.'),
      T('br_arme', 'br', 'A', -57.33, -25.38, 'The Count of Eu', 'The Count of Eu, the Emperor\'s son-in-law, takes command in April.'),
      T('br_asu', 'br', 'H', -57.635, -25.285, 'Asunción', 'Asunción under occupation.'),
      T('ar_arme', 'ar', 'A', -57.45, -25.3, 'Emilio Mitre', 'The Argentines under General Emilio Mitre.')],
    verk: [{ s: 'py', p: [[-57.16, -25.32], [-57.15, -25.37], [-57.17, -25.42]] }] },
  f_cord2: { nar: 'August 1869', rad: 'The Count of Eu goes round the position at Azcurra and comes upon Piribebuy from the south.',
    styrkor: [
      T('py_reg', 'py', 'B', -57.04, -25.47, 'Piribebuy', 'About 1,600 defenders under Lieutenant Colonel Pedro Pablo Caballero.'),
      T('br_arme', 'br', 'A', -56.98, -25.545, 'The Count of Eu', 'The Count of Eu with about 20,000 men.'),
      T('py_arme', 'py', 'A', -57.1, -25.33, 'López', 'López leaves Azcurra and goes north towards Caraguatay.'),
      T('py_cab', 'py', 'A', -56.95, -25.385, 'Caballero', 'The rearguard under General Bernardino Caballero.'),
      T('ar_arme', 'ar', 'A', -57.24, -25.37, 'Emilio Mitre', 'The Argentines remain in front of Azcurra.'),
      T('br_asu', 'br', 'H', -57.635, -25.285, 'Asunción', 'Asunción under occupation.')],
    pilar: [{ s: 'al', p: [[-57.3, -25.42], [-57.16, -25.61], [-56.97, -25.67], [-56.88, -25.61], [-57.0, -25.51]] }] },
  f_cerro: { nar: 'March 1870', rad: 'López has gone north through the forests with the last of them. The Brazilians have found the camp at Cerro Corá.',
    styrkor: [
      T('py_arme', 'py', 'A', -56.0, -22.65, 'López', 'The camp by the Aquidabán-Niguí stream, with a few hundred men.'),
      T('br_arme', 'br', 'A', -56.45, -22.95, 'Câmara', 'General Câmara\'s column is coming from Concepción.'),
      T('br_asu', 'br', 'H', -57.635, -25.285, 'Asunción', 'Asunción. A provisional government has ruled since August 1869.')],
    pilar: [{ s: 'py', p: [[-56.83, -25.23], [-56.43, -24.65], [-55.7, -24.48], [-55.6, -23.6], [-55.95, -22.75]] }, { s: 'al', p: [[-57.4, -23.4], [-56.9, -23.2], [-56.4, -22.93]] }] }
};

// ═════════ Vart kartan tittar för varje nod i krigets träd ═════════
// [lägesbild, lon, lat, kilometer tvärs över bilden, ort som märks ut]
function V(fas, lon, lat, bredd, ort) { return { fas: fas, lon: lon, lat: lat, km: bredd, ort: ort || null }; }
L.VY = {
  prolog: V('f_fore', -57.2, -25.6, 620, 'o_asuncion'), chile: V('f_fred', -64.6, -29.6, 2050, 'o_santiago'), val_ns: V('f_val', -57.9, -26.2, 1750, null),
  coimbra: V('f_norr', -57.6, -21.2, 620, 'o_coimbra'), h_cuiaba: V('f_norr', -57.1, -18.4, 820, 'o_cuiaba'), h_paysandu: V('f_soder', -58.0, -30.0, 720, 'o_paysandu'),
  corrientes: V('f_corr', -58.72, -27.38, 120, 'o_corrientes'), riachuelo: V('f_ria', -58.76, -27.38, 110, 'o_riachuelo'), h_goya: V('f_ria', -59.05, -28.45, 330, 'o_goya'),
  val_kolonn: V('f_uru', -57.2, -29.4, 520, null), order_yatay: V('f_uru', -57.2, -29.55, 230, 'o_yatay'), order_uruguaiana: V('f_uru', -57.1, -29.6, 230, 'o_uruguaiana'),
  uruguaiana: V('f_uru', -57.12, -29.74, 130, 'o_uruguaiana'), yatay: V('f_uru', -57.17, -29.7, 130, 'o_yatay'), h_alegrete: V('f_uru', -54.6, -29.9, 820, 'o_portoalegre'),
  h_concordia: V('f_uru', -57.8, -30.6, 420, 'o_concordia'), h_montevideo: V('f_uru', -57.0, -32.6, 760, 'o_montevideo'), d_svard_1865: V('f_uru', -57.5, -30.5, 900, null),
  patria: V('f_patria', -58.6, -27.275, 42, 'o_pasopatria'), bellaco: V('f_bellaco', -58.525, -27.215, 30, [-58.525, -27.228]), tuyuti: V('f_tuyuti', -58.49, -27.185, 30, 'o_tuyuti'),
  h_patria: V('f_tuyuti', -58.56, -27.24, 36, 'o_pasopatria'), samtal_mitre: V('f_curu', -58.49, -27.165, 34, 'o_yataity'), curupayty: V('f_curu', -58.555, -27.15, 30, 'o_curupayty'),
  h_genombrott: V('f_curu', -58.53, -27.16, 36, 'o_curupayty'), resningen: V('f_1867', -57.55, -25.4, 260, 'o_asuncion'), d_folket_1867: V('f_1867', -57.55, -25.4, 260, 'o_asuncion'), d_forlorat: V('f_1867', -58.5, -27.1, 60, 'o_humaita'),
  val_curupayty: V('f_curu', -58.53, -27.16, 40, null), h_curuzu: V('f_curu', -58.585, -27.16, 26, 'o_curuzu'), d_svard_1867: V('f_1867', -58.5, -27.15, 60, null),
  h_fred: V('f_curu', -58.5, -30.9, 1250, 'o_buenosaires'), d_bord_1866: V('f_curu', -58.5, -30.9, 1250, 'o_buenosaires'),
  koleran: V('f_1867', -58.51, -27.145, 34, 'o_pasopucu'), val_budet: V('f_1867', -58.5, -27.165, 30, null), h_bolivia: V('f_1867', -60.2, -24.8, 950, null),
  taltet: V('f_1867b', -58.49, -27.125, 30, 'o_pasopucu'), medlarna: V('f_1867b', -62.5, -25.5, 2300, null), d_bord_1867: V('f_1867b', -62.5, -25.5, 2300, null), tuyuti2: V('f_1867b', -58.47, -27.16, 34, 'o_tuyuti'),
  humaita: V('f_hum', -58.53, -27.07, 22, 'o_humaita'), h_kedjan: V('f_hum', -58.53, -27.07, 22, 'o_humaita'), kanoterna: V('f_hum', -58.535, -27.045, 22, [-58.53, -27.04]), h_pansar: V('f_hum', -58.5, -27.0, 34, 'o_tayi'),
  humaitas_fall: V('f_hum2', -58.45, -27.0, 70, 'o_humaita'),
  ytororo: V('f_dez', -57.55, -25.5, 52, 'o_ytororo'), h_villeta: V('f_dez', -57.55, -25.5, 52, 'o_villeta'), d_svard_1868: V('f_dez', -57.55, -25.5, 70, null), vandpunkten: V('f_dez', -57.27, -25.4, 80, 'o_piribebuy'), avay: V('f_dez', -57.53, -25.52, 46, 'o_avay'),
  lomas: V('f_dez', -57.5, -25.57, 42, 'o_lomas'), h_asuncion: V('f_dez2', -57.55, -25.33, 60, 'o_asuncion'), val_lopez: V('f_dez2', -57.4, -25.38, 90, null), h_stanna: V('f_dez2', -57.58, -25.3, 50, 'o_asuncion'),
  duellen: V('f_dez2', -57.58, -25.3, 50, 'o_asuncion'), d_folket: V('f_dez2', -57.58, -25.3, 50, 'o_asuncion'),
  caxias: V('f_cord', -57.3, -25.38, 90, 'o_asuncion'), h_brevet: V('f_cord', -51.0, -25.0, 1750, 'o_rio'), piribebuy: V('f_cord2', -57.03, -25.47, 44, 'o_piribebuy'), d_mildare: V('f_cord2', -57.1, -25.42, 70, null),
  acosta: V('f_cord2', -56.97, -25.4, 40, 'o_acosta'), cerro: V('f_cerro', -56.45, -23.5, 420, 'o_cerrocora'), h_cerro: V('f_cerro', -56.2, -23.0, 300, 'o_cerrocora'), d_historia: V('f_cerro', -56.45, -23.5, 420, 'o_cerrocora')
};
// När berättaren efter en nod talar om en annan plats än noden själv: las destinadas vid Espadín. Platsen är ungefärlig.
L.EFTER = { efter_acosta: V('f_cord2', -55.9, -24.62, 175, 'o_espadin') };
L.vy = function (nod) { return L.VY[nod] || L.EFTER[nod] || L.VY.prolog; };
L.ort = function (v) {      // → { lon, lat, namn } för stället som märks ut, eller null
  if (!v || !v.ort) return null;
  if (typeof v.ort === 'string') { var o = L.ORTER[v.ort]; return o ? { lon: o.lon, lat: o.lat, namn: o.n, id: v.ort } : null; }
  return { lon: v.ort[0], lat: v.ort[1], namn: '' };
};
// Hela krigsskådeplatsen för en lägesbild: rutan som rymmer alla styrkor, med luft omkring
L.ram = function (fasId) {
  var f = L.FAS[fasId], a = [1e9, 1e9, -1e9, -1e9];
  f.styrkor.forEach(function (u) { var k = km(u.lon, u.lat); a[0] = Math.min(a[0], k[0]); a[1] = Math.min(a[1], k[1]); a[2] = Math.max(a[2], k[0]); a[3] = Math.max(a[3], k[1]); });
  var b = Math.max(a[2] - a[0], 40) * 1.35 + 30, h = Math.max(a[3] - a[1], 40) * 1.35 + 30;
  return { x: (a[0] + a[2]) / 2, y: (a[1] + a[3]) / 2, b: b, h: h };
};

// ═════════ När kriget har gått en annan väg ═════════
// andrat är id:n ur K.ANDRAT (ft_krig.js). Lägesbilden byggs om: Blancos står kvar i Montevideo, flottan behåller floden,
// och det erövrade pansarskeppet ligger på kartan under paraguayansk flagga.
var ORDN = ['f_fred', 'f_corr', 'f_ria', 'f_uru', 'f_patria', 'f_bellaco', 'f_tuyuti', 'f_curu', 'f_1867', 'f_1867b', 'f_hum', 'f_hum2', 'f_dez', 'f_dez2'];
L.styrkor = function (fasId, andrat, pansar) {
  var f = L.FAS[fasId], l = f.styrkor.slice(), nr = ORDN.indexOf(fasId), a = andrat || [];
  function har(id) { return a.indexOf(id) >= 0; }
  function byt(id, u) { var i = l.map(function (x) { return x.id; }).indexOf(id); if (i >= 0) l[i] = u; else l.push(u); }
  function fran(id) { return nr >= 0 && nr >= ORDN.indexOf(id); }
  if (har('blancos') && fran('f_corr')) {
    if (fasId === 'f_corr') byt('uy_arme', T('uy_arme', 'uy', 'A', -57.1, -33.0, 'Flores', 'Flores never came to power. He joins the alliance with the Colorados who will follow him.'));
    byt('uy_reg', T('uy_reg', 'uy', 'H', -56.19, -34.9, 'Blancos', 'The Blancos still govern in Montevideo. That is your doing: the column that reached Paysandú in time.'));
  }
  if (har('floden') && fran('f_uru') && !fran('f_hum2')) byt('py_flotta', fasId === 'f_uru' ? T('py_flotta', 'py', 'F', -59.3, har('goya') ? -29.35 : -28.2, 'The fleet', har('goya') ? 'Your fleet below Goya, with the captured ships in the line.' : 'Your fleet on the Paraná, with the captured ships in the line.') : T('py_flotta', 'py', 'F', -58.535, -27.045, 'The fleet', 'Your fleet at Humaitá, with the ships from Riachuelo in the line. It does not dare take on the Allies\' new ironclads.'));
  if (har(fasId === 'f_dez' ? 'kroken' : 'pansar') && fran('f_hum2') && nr <= ORDN.indexOf('f_dez')) byt('py_pansar', fasId === 'f_dez' ? T('py_pansar', 'py', 'F', -57.63, -25.56, pansar === 'monitor' ? 'The monitor' : 'Lima Barros', 'The ironclad you took from canoes, now under the guns of Angostura.') : T('py_pansar', 'py', 'F', -58.53, -27.055, pansar === 'monitor' ? 'The monitor' : 'Lima Barros', 'The ironclad you took from canoes. She lies in the bend at Humaitá under your flag.'));
  return l;
};

// ═════════ Kartan på skärmen ═════════
var FARG = { py: '#c8372b', br: '#2e8f48', ar: '#6ea6d8', uy: '#f1ead6', al: '#3a4f78', gu: '#e0b64a' };
var SIDNAMN = { py: 'Paraguay', br: 'Brazil', ar: 'Argentina', uy: 'Uruguay' };
L.SIDNAMN = SIDNAMN;
function klam(v, a, b) { return v < a ? a : v > b ? b : v; }
function mjuk(t) { return t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t); }
function slump(fro) { var s = fro >>> 0 || 1; return function () { s = (s + 0x6D2B79F5) | 0; var t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

L.skapa = function (cv, opt) {
  opt = opt || {};
  var c = cv.getContext('2d'), W = 1, H = 1, dpr = 1;
  var kam = { x: 0, y: 0, s: 1 }, fran = null, till = null, glidT = 0, glidLangd = 1;
  var syn = { x0: 0, y0: 0, x1: 1, y1: 1 };
  var fas = null, fasId = null, enh = [], vy = null, ort = null, vald = null, ror = false, andr = [], andrP = null, omFas = false;
  var igang = false, t0 = 0, tid = 0, lugn = !!opt.lugn, papper = null, lager = null, lagerNyckel = '', traffar = [];
  var G = { floder: FLODER.map(function (f) { return [f[0], platt(f[1])]; }), havO: platt(HAV_O), havV: platt(HAV_V), kuster: [platt(KUST_O), platt(KUST_S), platt(KUST_V)], sjoar: SJOAR.map(platt), berg: BERG.map(function (b) { return [b[0], platt(b[1])]; }) };
  var KANT = (function () { var a = km(L.KANT.v, L.KANT.n), b = km(L.KANT.o, L.KANT.s); return { x0: a[0], y0: a[1], x1: b[0], y1: b[1] }; })();
  var FLACK = (function () { var r = slump(1870), ut = [], i; for (i = 0; i < 150; i++) { var q = r() < 0.5; ut.push([KANT.x0 + r() * (KANT.x1 - KANT.x0), KANT.y0 + r() * (KANT.y1 - KANT.y0), 50 + r() * 230, q ? 'rgba(92,68,30,' + (0.05 + r() * 0.06).toFixed(3) + ')' : 'rgba(255,246,216,' + (0.05 + r() * 0.07).toFixed(3) + ')']); } return ut; })();
  var M = {};

  function sx(x) { return (syn.x0 + syn.x1) / 2 + (x - kam.x) * kam.s; }
  function sy(y) { return (syn.y0 + syn.y1) / 2 + (y - kam.y) * kam.s; }
  function skalaMin() { return Math.max(W / (KANT.x1 - KANT.x0), H / (KANT.y1 - KANT.y0)) * 1.02; }
  function tam(k) {      // håll kameran inom det ritade
    k.s = klam(k.s, skalaMin(), 30);
    var mx = (syn.x0 + syn.x1) / 2, my = (syn.y0 + syn.y1) / 2;
    var xa = KANT.x0 + mx / k.s, xb = KANT.x1 - (W - mx) / k.s, ya = KANT.y0 + my / k.s, yb = KANT.y1 - (H - my) / k.s;
    k.x = xa > xb ? (KANT.x0 + KANT.x1) / 2 : klam(k.x, xa, xb); k.y = ya > yb ? (KANT.y0 + KANT.y1) / 2 : klam(k.y, ya, yb);
    return k;
  }
  function malFor(v) {      // kameran som visar vyn i den synliga rutan
    var k = km(v.lon, v.lat), b = syn.x1 - syn.x0, h = syn.y1 - syn.y0;
    return tam({ x: k[0], y: k[1], s: Math.min(b, h * 1.25) / v.km });
  }
  function malHela(fritt) {      // fritt: rutan har inte kommit upp än, så hela bilden under rubriken får användas
    var r = L.ram(fasId), R = fritt ? { x0: 0, y0: syn.y0, x1: W, y1: H } : syn, b = R.x1 - R.x0, h = R.y1 - R.y0, s = Math.min(b / r.b, h / r.h);
    return tam({ x: r.x - ((R.x0 + R.x1) / 2 - (syn.x0 + syn.x1) / 2) / s, y: r.y - ((R.y0 + R.y1) / 2 - (syn.y0 + syn.y1) / 2) / s, s: s });
  }
  function glid(mal, sek) {
    if (lugn || !sek) { kam = mal; fran = till = null; smuts(); return; }
    fran = { x: kam.x, y: kam.y, s: kam.s }; till = mal; glidT = tid; glidLangd = sek; start();
  }

  // ── Storlek och det synliga ──
  M.storlek = function () {
    var r = cv.getBoundingClientRect(), b = Math.max(1, Math.round(r.width)), h = Math.max(1, Math.round(r.height));
    dpr = Math.min(2, root.devicePixelRatio || 1);
    if (b === W && h === H && cv.width === Math.round(b * dpr)) return false;
    W = b; H = h; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    if (syn.x1 > W || syn.y1 > H || syn.x1 <= 1) syn = { x0: 0, y0: 0, x1: W, y1: H };
    lager = null; smuts(); return true;
  };
  // Rutan av kartan som inte är täckt av något annat. Kartan ställer in sig efter den.
  M.synligt = function (x0, y0, x1, y1, sek) {
    var ny = { x0: klam(x0, 0, W), y0: klam(y0, 0, H), x1: klam(x1, 0, W), y1: klam(y1, 0, H) };
    if (ny.x1 - ny.x0 < 40 || ny.y1 - ny.y0 < 40) ny = { x0: 0, y0: 0, x1: W, y1: H };
    if (Math.abs(ny.x0 - syn.x0) + Math.abs(ny.y0 - syn.y0) + Math.abs(ny.x1 - syn.x1) + Math.abs(ny.y1 - syn.y1) < 2) return;
    // kameran står kvar på skärmen medan rutan ändras, och glider sedan rätt
    var mx0 = (syn.x0 + syn.x1) / 2, my0 = (syn.y0 + syn.y1) / 2, mx1 = (ny.x0 + ny.x1) / 2, my1 = (ny.y0 + ny.y1) / 2;
    kam.x += (mx1 - mx0) / kam.s; kam.y += (my1 - my0) / kam.s;
    syn = ny; lager = null;
    if (vy && !ror && !M._vantar) glid(malFor(vy), sek == null ? 0.7 : sek); else { tam(kam); smuts(); }
  };

  // ── Vad som visas ──
  // nod: id i krigets träd. o.hela: börja med hela krigsskådeplatsen och glid sedan in. o.direkt: ingen rörelse.
  M.visa = function (nod, o) {
    o = o || {};
    var v = L.vy(nod), nyFas = v.fas !== fasId || omFas, gamla = enh; omFas = false;
    vy = v; ort = L.ort(v); ror = false; vald = null;
    if (nyFas) {
      fasId = v.fas; fas = L.FAS[fasId];
      var forr = {}; gamla.forEach(function (e) { if (!e.ut) forr[e.u.id] = e; });
      enh = L.styrkor(fasId, andr, andrP).map(function (u) {
        var k = km(u.lon, u.lat), g = forr[u.id];
        if (g) delete forr[u.id];
        return { u: u, x: k[0], y: k[1], fx: g ? g.cx : k[0], fy: g ? g.cy : k[1], cx: g ? g.cx : k[0], cy: g ? g.cy : k[1], in0: g ? 1 : 0, t: tid };
      });
      if (!lugn && !o.direkt) Object.keys(forr).forEach(function (id) { var g = forr[id]; enh.push({ u: g.u, x: g.cx, y: g.cy, fx: g.cx, fy: g.cy, cx: g.cx, cy: g.cy, ut: true, t: tid }); });
      if (lugn || o.direkt || !gamla.length) enh.forEach(function (e) { e.cx = e.x; e.cy = e.y; e.in0 = 1; e.fx = e.x; e.fy = e.y; });
    }
    if (o.direkt || lugn) { kam = malFor(v); fran = till = null; }
    else if (o.hela) { kam = malHela(true); fran = till = null; glidT = tid; M._vantar = { nar: tid + (o.paus == null ? 1.1 : o.paus), sek: o.sek || 2.4 }; }
    else glid(malFor(v), o.sek || 1.8);
    smuts(); start();
    return v;
  };
  M.andrat = function (l, p) { var s = l.join(); if (s === andr.join() && p === andrP) return; andr = l; andrP = p; omFas = true; };      // det som spelaren har ändrat i kriget, före visa
  M.hela = function () { if (!fasId) return; ror = true; glid(malHela(), 0.9); };
  M.uppdraget = function () { if (!vy) return; ror = false; glid(malFor(vy), 0.9); };
  M.arHela = function () { return ror; };
  M.fas = function () { return fas; };
  M.vald = function () { return vald; };
  M.kamera = function () { return { x: kam.x, y: kam.y, s: kam.s, syn: syn, W: W, H: H }; };
  M.plats = function (lon, lat) { var k = km(lon, lat); return [sx(k[0]), sy(k[1])]; };
  M.markera = function (id) { vald = null; enh.forEach(function (e) { if (e.u.id === id && !e.ut) vald = e.u; }); smuts(); if (opt.valt) opt.valt(vald); };

  // ── Ritning ──
  function bana(p, stangd) {      // mjuk kurva genom punkterna [x0, y0, x1, y1, …] i kilometer
    var n = p.length / 2, i, x0, y0, x1, y1, x2, y2, x3, y3;
    c.moveTo(sx(p[0]), sy(p[1]));
    for (i = 0; i < n - 1; i++) {
      x0 = p[2 * Math.max(0, i - 1)]; y0 = p[2 * Math.max(0, i - 1) + 1]; x1 = p[2 * i]; y1 = p[2 * i + 1]; x2 = p[2 * i + 2]; y2 = p[2 * i + 3]; x3 = p[2 * Math.min(n - 1, i + 2)]; y3 = p[2 * Math.min(n - 1, i + 2) + 1];
      c.bezierCurveTo(sx(x1 + (x2 - x0) / 6), sy(y1 + (y2 - y0) / 6), sx(x2 - (x3 - x1) / 6), sy(y2 - (y3 - y1) / 6), sx(x2), sy(y2));
    }
    if (stangd) c.closePath();
  }
  function punktPa(p, u) {      // punkt och riktning en andel u längs en kantig linje
    var n = p.length / 2, l = [0], i, tot = 0;
    for (i = 1; i < n; i++) { tot += Math.sqrt(Math.pow(p[2 * i] - p[2 * i - 2], 2) + Math.pow(p[2 * i + 1] - p[2 * i - 1], 2)); l.push(tot); }
    var d = u * tot; for (i = 1; i < n - 1 && l[i] < d; i++) {}
    var a = l[i - 1], b = l[i], f = b > a ? (d - a) / (b - a) : 0;
    return [p[2 * i - 2] + (p[2 * i] - p[2 * i - 2]) * f, p[2 * i - 1] + (p[2 * i + 1] - p[2 * i - 1]) * f, Math.atan2(p[2 * i + 1] - p[2 * i - 1], p[2 * i] - p[2 * i - 2]), tot];
  }
  function pappret() {
    if (papper) return papper;
    var d = document.createElement('canvas'); d.width = d.height = 220; var g = d.getContext('2d'), r = slump(1864), i;
    for (i = 0; i < 2600; i++) { g.fillStyle = 'rgba(' + (r() < 0.5 ? '70,52,24' : '255,246,214') + ',' + (0.03 + r() * 0.06) + ')'; g.fillRect(r() * 220, r() * 220, 1 + r() * 2.2, 1 + r() * 1.6); }
    for (i = 0; i < 26; i++) { g.strokeStyle = 'rgba(80,60,28,' + (0.03 + r() * 0.04) + ')'; g.lineWidth = 0.6; g.beginPath(); var x = r() * 220, y = r() * 220; g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 90, y + (r() - 0.5) * 18); g.stroke(); }
    return (papper = c.createPattern(d, 'repeat'));
  }
  function ritaGrund(g0) {      // allt som inte rör sig: land, hav, floder, berg och namn
    var C = c; c = g0;
    var s = kam.s, i, j, p;
    c.fillStyle = '#d3c092'; c.fillRect(0, 0, W, H);
    // mark
    MARK.forEach(function (m) {
      var k = km(m[0], m[1]), x = sx(k[0]), y = sy(k[1]), rx = m[2] * s, ry = m[3] * s;
      if (x + rx < 0 || x - rx > W || y + ry < 0 || y - ry > H) return;
      c.save(); c.translate(x, y); c.scale(1, ry / rx);
      var gr = c.createRadialGradient(0, 0, rx * 0.15, 0, 0, rx); gr.addColorStop(0, m[4]); gr.addColorStop(1, 'rgba(0,0,0,0)');
      c.globalAlpha = m[5]; c.fillStyle = gr; c.beginPath(); c.arc(0, 0, rx, 0, 7); c.fill(); c.restore();
    });
    // papperet är aldrig jämnt: svaga fläckar som sitter fast i kartan
    FLACK.forEach(function (m) {
      var x = sx(m[0]), y = sy(m[1]), r = m[2] * s; if (r < 6 || x + r < 0 || x - r > W || y + r < 0 || y - r > H) return;
      var gr = c.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, m[3]); gr.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = gr; c.fillRect(x - r, y - r, 2 * r, 2 * r);
    });
    vaxter();
    // hav
    c.fillStyle = '#7f9ea3';
    [G.havO, G.havV].forEach(function (h) { c.beginPath(); bana(h, true); c.fill(); });
    c.lineJoin = c.lineCap = 'round';
    G.kuster.forEach(function (k) {
      c.beginPath(); bana(k); c.strokeStyle = 'rgba(236,244,236,0.38)'; c.lineWidth = 7; c.stroke();
      c.beginPath(); bana(k); c.strokeStyle = 'rgba(236,244,236,0.3)'; c.lineWidth = 3; c.stroke();
      c.beginPath(); bana(k); c.strokeStyle = '#4c6a70'; c.lineWidth = 1.3; c.stroke();
    });
    G.sjoar.forEach(function (q) { c.beginPath(); bana(q, true); c.fillStyle = '#86a7ab'; c.fill(); c.strokeStyle = '#4c6a70'; c.lineWidth = 1; c.stroke(); });
    // träsk, bara på nära håll
    if (s > 4.4) {
      c.strokeStyle = 'rgba(70,104,96,0.55)'; c.lineWidth = 1;
      TRASK.forEach(function (t, ti) {
        var k = km(t[0], t[1]), r = slump(77 + ti), n = Math.round(t[2] * t[3] * 2.2), q;
        c.fillStyle = 'rgba(111,159,150,0.2)'; c.beginPath(); c.ellipse(sx(k[0]), sy(k[1]), t[2] * s, t[3] * s, 0, 0, 7); c.fill();
        for (q = 0; q < n; q++) { var a = r() * 6.283, d = Math.sqrt(r()), x = sx(k[0] + Math.cos(a) * d * t[2]), y = sy(k[1] + Math.sin(a) * d * t[3]); c.beginPath(); c.moveTo(x - 3.5, y); c.lineTo(x + 3.5, y); c.moveTo(x - 1.8, y - 2.6); c.lineTo(x - 1.8, y); c.moveTo(x, y - 3.4); c.lineTo(x, y); c.moveTo(x + 1.8, y - 2.6); c.lineTo(x + 1.8, y); c.stroke(); }
      });
    }
    gradnat();
    // floder
    var fb = Math.pow(klam(s, 0.12, 30), 0.42);
    G.floder.forEach(function (f) {
      if (f[0] < 1 && s < 0.5) return;      // de minsta bifloderna syns först när man går närmare
      var b = Math.max(0.9, f[0] * fb * 1.15);
      c.beginPath(); bana(f[1]); c.strokeStyle = '#3f6470'; c.lineWidth = b + 1.5; c.stroke();
      c.beginPath(); bana(f[1]); c.strokeStyle = '#86aeb6'; c.lineWidth = b; c.stroke();
    });
    // berg: toppar för Anderna, mjuka kullar för de låga höjderna
    G.berg.forEach(function (b, bi) {
      var hog = b[0] === 2, tot = punktPa(b[1], 1)[3], steg = (hog ? 19 : 12) / s, n = Math.max(2, Math.floor(tot / steg)), r = slump(9 + bi);
      for (i = 0; i <= n; i++) {
        p = punktPa(b[1], i / n);
        for (j = 0; j < (hog ? 2 : 1); j++) {
          var ut = (hog ? (j - 0.5) * 15 : (r() - 0.5) * 12), x = sx(p[0]) + (r() - 0.5) * 7 + ut * Math.sin(p[2]), y = sy(p[1]) + (r() - 0.5) * 5 - ut * Math.cos(p[2]), hh = hog ? 5.5 + r() * 4 : 3.6 + r() * 2.6;
          if (x < -20 || x > W + 20 || y < -20 || y > H + 20) continue;
          if (hog) {
            c.beginPath(); c.moveTo(x - hh, y + hh * 0.55); c.lineTo(x, y - hh * 0.6); c.lineTo(x + hh, y + hh * 0.55); c.closePath(); c.fillStyle = 'rgba(184,160,116,0.9)'; c.fill();
            c.beginPath(); c.moveTo(x, y - hh * 0.6); c.lineTo(x + hh, y + hh * 0.55); c.lineTo(x + hh * 0.2, y + hh * 0.55); c.closePath(); c.fillStyle = 'rgba(96,74,44,0.5)'; c.fill();
            c.beginPath(); c.moveTo(x - hh, y + hh * 0.55); c.lineTo(x, y - hh * 0.6); c.lineTo(x + hh, y + hh * 0.55); c.strokeStyle = 'rgba(78,58,32,0.7)'; c.lineWidth = 0.9; c.stroke();
          } else {
            c.beginPath(); c.moveTo(x - hh, y + hh * 0.5); c.quadraticCurveTo(x - hh * 0.2, y - hh * 0.95, x + hh, y + hh * 0.5); c.closePath(); c.fillStyle = 'rgba(176,152,104,0.55)'; c.fill();
            c.beginPath(); c.moveTo(x - hh, y + hh * 0.5); c.quadraticCurveTo(x - hh * 0.2, y - hh * 0.95, x + hh, y + hh * 0.5); c.strokeStyle = 'rgba(84,62,34,0.62)'; c.lineWidth = 0.9; c.stroke();
            c.beginPath(); c.moveTo(x + hh * 0.25, y - hh * 0.1); c.lineTo(x + hh * 0.45, y + hh * 0.45); c.moveTo(x + hh * 0.55, y + hh * 0.08); c.lineTo(x + hh * 0.72, y + hh * 0.45); c.strokeStyle = 'rgba(84,62,34,0.45)'; c.lineWidth = 0.7; c.stroke();
          }
        }
      }
    });
    // papperets korn
    c.fillStyle = pappret(); c.fillRect(0, 0, W, H);
    // namn på länder, landskap och vatten
    c.textAlign = 'center'; c.textBaseline = 'middle';
    NAMN.forEach(function (n) {
      if (s < n[4]) return;
      var k = km(n[1], n[2]), x = sx(k[0]), y = sy(k[1]); if (x < -80 || x > W + 80 || y < -20 || y > H + 20) return;
      if (n[3] === 2) { if (s > 2.2) return; var st = klam(11 + s * 9, 12, 21); c.font = 'bold ' + st + 'px Georgia, serif'; c.fillStyle = 'rgba(74,52,24,' + klam(0.5 - s * 0.12, 0.22, 0.5) + ')'; spar(n[0], x, y, st * 0.34); }
      else if (n[3] === 1) { if (s > 9 && n[4] < 5) return; var s1 = klam(9 + s * 2.2, 10, 14); c.font = s1 + 'px Georgia, serif'; c.fillStyle = 'rgba(86,62,30,0.55)'; spar(n[0], x, y, s1 * 0.22); }
      else { var s0 = klam(10 + s * 1.5, 11, 14); c.font = 'italic ' + s0 + 'px Georgia, serif'; c.fillStyle = 'rgba(44,78,92,0.8)'; c.fillText(n[0], x, y); }
    });
    c = C;
  }
  // Små tecken för skog, busk, gräs och vass, utströdda i ett rutnät som sitter fast i kartan. Rutnätet blir tätare när man går närmare.
  function hack(i, j, k) { var n = Math.imul(i, 374761393) + Math.imul(j, 668265263) + Math.imul(k, 1274126177); n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; }
  function vaxter() {
    var s = kam.s; if (s < 0.3) return;
    var niva = Math.round(Math.log(24 / s) / Math.LN2), d = Math.pow(2, niva), cx = (syn.x0 + syn.x1) / 2, cy = (syn.y0 + syn.y1) / 2;
    var i0 = Math.floor((kam.x - cx / s) / d) - 1, i1 = Math.ceil((kam.x + (W - cx) / s) / d) + 1, j0 = Math.floor((kam.y - cy / s) / d) - 1, j1 = Math.ceil((kam.y + (H - cy) / s) / d) + 1, i, j, q, m;
    var R = VAXT.map(function (v) { var k = km(v[1], v[2]); return [v[0], k[0], k[1], v[3], v[4], v[5]]; });
    c.lineCap = 'round';
    for (j = j0; j <= j1; j++) for (i = i0; i <= i1; i++) {
      var x = (i + hack(i, j, niva)) * d, y = (j + hack(i, j, niva + 50)) * d, slag = null;
      for (q = 0; q < R.length; q++) { m = R[q]; var u = 1 - Math.pow((x - m[1]) / m[3], 2) - Math.pow((y - m[2]) / m[4], 2); if (u > 0 && hack(i, j, niva + 90 + q) < m[5] * Math.min(1, u * 2.4)) { slag = m[0]; break; } }
      if (!slag) continue;
      var X = sx(x), Y = sy(y), z = 0.85 + hack(i, j, niva + 7) * 0.5;
      if (slag === 't') {
        c.fillStyle = 'rgba(78,104,58,0.5)'; c.beginPath(); c.arc(X, Y - 3.2 * z, 2.9 * z, 0, 7); c.arc(X - 2.2 * z, Y - 1.6 * z, 2.1 * z, 0, 7); c.arc(X + 2.2 * z, Y - 1.6 * z, 2.1 * z, 0, 7); c.fill();
        c.strokeStyle = 'rgba(60,44,22,0.5)'; c.lineWidth = 0.9; c.beginPath(); c.moveTo(X, Y - 0.6 * z); c.lineTo(X, Y + 2.2 * z); c.stroke();
      } else if (slag === 'p') {
        c.strokeStyle = 'rgba(104,88,46,0.46)'; c.lineWidth = 0.9; c.beginPath(); c.moveTo(X, Y + 2.5 * z); c.lineTo(X, Y - 1.5 * z); c.moveTo(X, Y - 1.5 * z); c.lineTo(X - 3 * z, Y - 3.4 * z); c.moveTo(X, Y - 1.5 * z); c.lineTo(X + 3 * z, Y - 3.4 * z); c.moveTo(X, Y - 1.5 * z); c.lineTo(X, Y - 4.2 * z); c.stroke();
      } else if (slag === 'g') {
        c.strokeStyle = 'rgba(112,104,58,0.38)'; c.lineWidth = 0.9; c.beginPath(); c.moveTo(X - 2.4 * z, Y - 2 * z); c.lineTo(X - 1.2 * z, Y + 1); c.lineTo(X, Y - 2.6 * z); c.moveTo(X + 1.4 * z, Y - 1.8 * z); c.lineTo(X + 2.4 * z, Y + 1); c.stroke();
      } else {
        c.strokeStyle = 'rgba(62,100,94,0.5)'; c.lineWidth = 0.9; c.beginPath(); c.moveTo(X - 3.6 * z, Y); c.lineTo(X + 3.6 * z, Y); c.moveTo(X - 1.9 * z, Y - 2.6 * z); c.lineTo(X - 1.9 * z, Y); c.moveTo(X, Y - 3.5 * z); c.lineTo(X, Y); c.moveTo(X + 1.9 * z, Y - 2.6 * z); c.lineTo(X + 1.9 * z, Y); c.stroke();
      }
    }
  }
  function gradnat() {      // svaga bredd- och längdgrader, som på en riktig karta
    var s = kam.s, steg = s < 0.16 ? 10 : s < 0.45 ? 5 : s < 1.3 ? 2 : s < 4 ? 1 : s < 12 ? 0.25 : 0.1, cx = (syn.x0 + syn.x1) / 2, cy = (syn.y0 + syn.y1) / 2, v;
    var lonA = LON0 + (kam.x - cx / s) / (KM * KOS), lonB = LON0 + (kam.x + (W - cx) / s) / (KM * KOS), latA = LAT0 - (kam.y - cy / s) / KM, latB = LAT0 - (kam.y + (H - cy) / s) / KM;
    c.strokeStyle = 'rgba(70,50,22,0.13)'; c.lineWidth = 0.8; c.beginPath();
    for (v = Math.ceil(lonA / steg) * steg; v <= lonB; v += steg) { var x = Math.round(sx(km(v, 0)[0])) + 0.5; c.moveTo(x, 0); c.lineTo(x, H); }
    for (v = Math.ceil(latB / steg) * steg; v <= latA; v += steg) { var y = Math.round(sy(km(0, v)[1])) + 0.5; c.moveTo(0, y); c.lineTo(W, y); }
    c.stroke();
  }
  function spar(t, x, y, mellan) {      // spärrad text, centrerad
    var b = 0, i; for (i = 0; i < t.length; i++) b += c.measureText(t[i]).width + mellan; b -= mellan;
    var p = x - b / 2; c.textAlign = 'left';
    for (i = 0; i < t.length; i++) { c.fillText(t[i], p, y); p += c.measureText(t[i]).width + mellan; }
    c.textAlign = 'center';
  }
  function etikett(t, x, y, o) {      // text med ljus kant, så att den går att läsa över floder
    c.font = o.font; c.textAlign = o.hall || 'left'; c.textBaseline = 'middle';
    c.lineWidth = 3.2; c.strokeStyle = o.kant || 'rgba(228,214,172,0.92)'; c.lineJoin = 'round'; c.strokeText(t, x, y);
    c.fillStyle = o.farg || '#3a2a14'; c.fillText(t, x, y);
  }
  function krockar(r, lista) { for (var i = 0; i < lista.length; i++) { var q = lista[i]; if (r[0] < q[2] && r[2] > q[0] && r[1] < q[3] && r[3] > q[1]) return true; } return false; }
  function ritaOrter(upptaget) {
    var s = kam.s, ids = Object.keys(L.ORTER), i;
    ids.sort(function (a, b) { return L.ORTER[a].r - L.ORTER[b].r; });
    for (i = 0; i < ids.length; i++) {
      var o = L.ORTER[ids[i]], ar = ort && ort.id === ids[i];
      if (!ar && s < RANG[o.r]) continue;
      var k = km(o.lon, o.lat), x = sx(k[0]), y = sy(k[1]); if (x < -60 || x > W + 60 || y < -20 || y > H + 20) continue;
      var st = o.r === 1 ? 13 : 12, f = (o.t === 'f' || o.t === 'l' ? 'italic ' : o.r === 1 ? 'bold ' : '') + st + 'px Georgia, serif';
      c.font = f; var b = c.measureText(o.n).width, hoger = x + 9 + b < W - 4, tx = hoger ? x + 8 : x - 8, ruta = hoger ? [x - 5, y - 8, x + 10 + b, y + 8] : [x - 10 - b, y - 8, x + 5, y + 8];
      if (!ar && krockar(ruta, upptaget)) { if (o.r > 2) continue; ruta = [x - 5, y - 5, x + 5, y + 5]; if (krockar(ruta, upptaget)) continue; tecken(o, x, y); upptaget.push(ruta); continue; }
      tecken(o, x, y);
      etikett(o.n, tx, y + 0.5, { font: f, hall: hoger ? 'left' : 'right', farg: ar ? '#5a1a10' : '#3a2a14' });
      upptaget.push(ruta);
    }
  }
  function tecken(o, x, y) {
    c.lineWidth = 1.2; c.strokeStyle = '#2e2010';
    if (o.t === 'h') { c.fillStyle = '#efe2b8'; c.beginPath(); c.arc(x, y, 4.6, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#2e2010'; c.beginPath(); c.arc(x, y, 2, 0, 7); c.fill(); }
    else if (o.t === 'b') { c.fillStyle = '#8a5a34'; c.beginPath(); for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4 - Math.PI / 2, r = i % 2 ? 2.6 : 5.2; c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } c.closePath(); c.fill(); c.stroke(); }
    else if (o.t === 'f') { c.beginPath(); c.moveTo(x - 3.6, y - 3.6); c.lineTo(x + 3.6, y + 3.6); c.moveTo(x + 3.6, y - 3.6); c.lineTo(x - 3.6, y + 3.6); c.lineWidth = 1.7; c.strokeStyle = '#6a2a1c'; c.stroke(); }
    else if (o.t === 'l') { c.fillStyle = '#efe2b8'; c.beginPath(); c.moveTo(x - 4.4, y + 3.4); c.lineTo(x, y - 4); c.lineTo(x + 4.4, y + 3.4); c.closePath(); c.fill(); c.stroke(); }
    else { c.fillStyle = '#efe2b8'; c.beginPath(); c.arc(x, y, 3, 0, 7); c.fill(); c.stroke(); }
  }
  function pil(a) {      // anmarsch: streckad kurva med pilspets
    var p = platt(a.p), f = FARG[a.s] || FARG.py, n = p.length / 2, x1 = sx(p[2 * n - 2]), y1 = sy(p[2 * n - 1]), x0 = sx(p[2 * n - 4]), y0 = sy(p[2 * n - 3]), v = Math.atan2(y1 - y0, x1 - x0);
    c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
    c.beginPath(); bana(p); c.strokeStyle = 'rgba(30,20,8,0.45)'; c.lineWidth = 5; c.setLineDash([]); c.stroke();
    c.beginPath(); bana(p); c.strokeStyle = f; c.lineWidth = 2.6; c.setLineDash(a.val ? [3, 7] : [9, 6]); if (!lugn) c.lineDashOffset = -tid * 14; c.stroke();
    c.setLineDash([]); c.translate(x1, y1); c.rotate(v);
    c.beginPath(); c.moveTo(7, 0); c.lineTo(-6, -6); c.lineTo(-3, 0); c.lineTo(-6, 6); c.closePath(); c.fillStyle = f; c.fill(); c.strokeStyle = 'rgba(30,20,8,0.7)'; c.lineWidth = 1; c.stroke();
    c.restore();
  }
  function verk(a) {      // skyttegravar: en taggig linje
    var p = platt(a.p), f = a.s === 'py' ? '#7a2a20' : '#2c3f66', n = 0, tot = punktPa(p, 1)[3], steg = 7 / kam.s, i, q;
    c.beginPath(); bana(p); c.strokeStyle = f; c.lineWidth = 2; c.stroke();
    n = Math.floor(tot / steg); c.beginPath();
    for (i = 0; i <= n; i++) { q = punktPa(p, i / Math.max(1, n)); var x = sx(q[0]), y = sy(q[1]), v = q[2] + (a.s === 'py' ? 1 : -1) * Math.PI / 2; c.moveTo(x, y); c.lineTo(x + Math.cos(v) * 4, y + Math.sin(v) * 4); }
    c.lineWidth = 1.4; c.stroke();
  }
  function flagga(s, x, y, b, h) {
    var E = FT.Enh;
    if (E && E.flaggBild) { c.drawImage(E.flaggBild(s), x, y, b, h); return; }
    c.fillStyle = FARG[s] || '#888'; c.fillRect(x, y, b, h); c.strokeStyle = 'rgba(0,0,0,0.5)'; c.lineWidth = 1; c.strokeRect(x, y, b, h);
  }
  function marke(e, x, y, a, arVald) {
    var u = e.u, s = u.s, f = FARG[s] || '#888';
    c.save(); c.globalAlpha = a;
    c.fillStyle = 'rgba(20,12,4,0.32)'; c.beginPath(); c.ellipse(x + 1, y + 2.5, 9, 3.4, 0, 0, 7); c.fill();
    if (u.t === 'F') {      // ångare med skorsten
      c.fillStyle = '#2a2018'; c.beginPath(); c.moveTo(x - 11, y - 3); c.lineTo(x + 11, y - 3); c.lineTo(x + 7.5, y + 2.5); c.lineTo(x - 8.5, y + 2.5); c.closePath(); c.fill();
      c.fillStyle = f; c.fillRect(x - 8, y - 2.6, 15, 1.7);
      c.fillStyle = '#2a2018'; c.fillRect(x - 1.5, y - 10, 3.4, 7.5);
      if (!lugn) { c.fillStyle = 'rgba(70,60,50,0.5)'; for (var i = 0; i < 3; i++) { var q = (tid * 0.55 + i / 3) % 1; c.globalAlpha = a * (1 - q) * 0.7; c.beginPath(); c.arc(x + 0.5 - q * 9, y - 11 - q * 7, 1.6 + q * 3, 0, 7); c.fill(); } c.globalAlpha = a; }
      c.strokeStyle = '#2a2018'; c.lineWidth = 1.1; c.beginPath(); c.moveTo(x + 6.5, y - 3); c.lineTo(x + 6.5, y - 15); c.stroke(); flagga(s, x + 7, y - 15.5, 9.5, 6.4);
    } else if (u.t === 'B') {      // befästning: skans med flagga
      c.fillStyle = '#8a6a44'; c.strokeStyle = '#2a2018'; c.lineWidth = 1.1; c.beginPath(); c.moveTo(x - 9, y + 2.5); c.lineTo(x - 6.5, y - 4.5); c.lineTo(x - 3, y - 4.5); c.lineTo(x - 3, y - 1.8); c.lineTo(x + 3, y - 1.8); c.lineTo(x + 3, y - 4.5); c.lineTo(x + 6.5, y - 4.5); c.lineTo(x + 9, y + 2.5); c.closePath(); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(x, y - 2); c.lineTo(x, y - 19); c.stroke(); flagga(s, x + 0.5, y - 19.5, 12, 8);
    } else if (u.t === 'H') {      // huvudstad eller regering: flagga på en sockel
      c.fillStyle = '#efe2b8'; c.strokeStyle = '#2a2018'; c.lineWidth = 1.1; c.fillRect(x - 5, y - 2.5, 10, 5); c.strokeRect(x - 5, y - 2.5, 10, 5);
      c.beginPath(); c.moveTo(x, y - 2.5); c.lineTo(x, y - 19); c.stroke(); flagga(s, x + 0.5, y - 19.5, 12, 8);
    } else {      // armé: fana med en rad man
      c.fillStyle = f; c.strokeStyle = '#2a2018'; c.lineWidth = 1;
      for (var k = -1; k <= 1; k++) { c.beginPath(); c.arc(x + k * 5.2, y - 4.6, 1.9, 0, 7); c.fillStyle = '#e8c9a0'; c.fill(); c.stroke(); c.fillStyle = f; c.fillRect(x + k * 5.2 - 2.1, y - 2.8, 4.2, 5.2); c.strokeRect(x + k * 5.2 - 2.1, y - 2.8, 4.2, 5.2); }
      c.beginPath(); c.moveTo(x, y - 6); c.lineTo(x, y - 23); c.lineWidth = 1.2; c.stroke(); flagga(s, x + 0.5, y - 23.5, 13, 8.7);
    }
    if (arVald) { c.strokeStyle = '#ffe9a8'; c.lineWidth = 2; c.beginPath(); c.arc(x, y - 7, 18, 0, 7); c.stroke(); }
    c.restore();
  }
  function rita() {
    var s = kam.s, i, nyckel = [Math.round(kam.x * 1000), Math.round(kam.y * 1000), Math.round(s * 100000), W, H, syn.x0, syn.y0, syn.x1, syn.y1].join(',');
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (till) ritaGrund(c);      // kameran rör sig: måla direkt
    else {
      if (!lager || lagerNyckel !== nyckel) {
        if (!lager) { lager = document.createElement('canvas'); lager.width = cv.width; lager.height = cv.height; }
        var g = lager.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); ritaGrund(g); lagerNyckel = nyckel;
      }
      c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(lager, 0, 0); c.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    if (!fas) return;
    (fas.verk || []).forEach(function (v) { if (s > 2.4) verk(v); });
    (fas.pilar || []).forEach(pil);
    var upptaget = [];
    // stället där uppdraget utspelar sig
    if (ort) {
      var k = km(ort.lon, ort.lat), ox = sx(k[0]), oy = sy(k[1]);
      c.save(); c.lineWidth = 2.2;
      for (i = 0; i < 2; i++) { var q = lugn ? (i ? 0.45 : 0.9) : (tid * 0.45 + i / 2) % 1; c.globalAlpha = (1 - q) * 0.9; c.strokeStyle = '#f6d36a'; c.beginPath(); c.arc(ox, oy, 7 + q * 24, 0, 7); c.stroke(); }
      c.globalAlpha = 1; c.strokeStyle = 'rgba(40,26,8,0.75)'; c.lineWidth = 3.6; c.beginPath(); c.arc(ox, oy, 7.5, 0, 7); c.stroke(); c.strokeStyle = '#f6d36a'; c.lineWidth = 2; c.stroke();
      c.restore();
      upptaget.push([ox - 9, oy - 9, ox + 9, oy + 9]);
    }
    // styrkorna
    traffar = [];
    var rad = [];
    enh.forEach(function (e) {
      var u = mjuk((tid - e.t) / 1.9);
      if (e.ut) { e.a = 1 - mjuk((tid - e.t) / 0.8); if (e.a <= 0) return; }
      else { e.cx = e.fx + (e.x - e.fx) * u; e.cy = e.fy + (e.y - e.fy) * u; e.a = e.in0 ? 1 : mjuk((tid - e.t) / 0.9); }
      var x = sx(e.cx), y = sy(e.cy); if (x < -40 || x > W + 40 || y < -40 || y > H + 50) return;
      rad.push([y, e, x]);
    });
    rad.sort(function (a, b) { return a[0] - b[0]; });
    rad.forEach(function (r) {
      var e = r[1], x = r[2], y = r[0];
      marke(e, x, y, e.a, vald === e.u);
      if (!e.ut) { traffar.push({ u: e.u, x: x, y: y - 8 }); upptaget.push([x - 11, y - 24, x + 15, y + 4]); }
    });
    // styrkornas namn
    rad.forEach(function (r) {
      var e = r[1], x = r[2], y = r[0]; if (e.ut || e.a < 0.6) return;
      var t = e.u.namn, f = 'bold 11px Georgia, serif'; c.font = f; var b = c.measureText(t).width, ruta = [x - b / 2 - 5, y + 5, x + b / 2 + 5, y + 21];
      if (vald !== e.u && krockar(ruta, upptaget)) return;
      c.fillStyle = 'rgba(28,20,10,0.82)'; c.beginPath(); rundad(ruta[0], ruta[1], ruta[2] - ruta[0], 15, 4); c.fill();
      c.fillStyle = FARG[e.u.s]; c.fillRect(ruta[0], ruta[1] + 3, 2.5, 9);
      c.font = f; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#f6e7bf'; c.fillText(t, x + 1, y + 13);
      upptaget.push(ruta);
    });
    ritaOrter(upptaget);
    if (ort && !ort.id && ort.namn) etikett(ort.namn, sx(km(ort.lon, ort.lat)[0]) + 12, sy(km(ort.lon, ort.lat)[1]), { font: 'bold 12px Georgia, serif', farg: '#5a1a10' });
    kanten();
  }
  function rundad(x, y, b, h, r) { c.moveTo(x + r, y); c.lineTo(x + b - r, y); c.quadraticCurveTo(x + b, y, x + b, y + r); c.lineTo(x + b, y + h - r); c.quadraticCurveTo(x + b, y + h, x + b - r, y + h); c.lineTo(x + r, y + h); c.quadraticCurveTo(x, y + h, x, y + h - r); c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y); }
  function kanten() {      // mörk kant som binder ihop kartan med resten av skärmen, och en skalstock
    var g = c.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.42, W / 2, H / 2, Math.max(W, H) * 0.78);
    g.addColorStop(0, 'rgba(23,19,13,0)'); g.addColorStop(1, 'rgba(23,19,13,0.62)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    var steg = [5, 10, 20, 50, 100, 200, 500, 1000], n = steg[0], i; for (i = 0; i < steg.length; i++) if (steg[i] * kam.s <= 92) n = steg[i];
    var b = n * kam.s, x = syn.x0 + 12, y = syn.y1 - 14;
    c.fillStyle = 'rgba(28,20,10,0.6)'; c.beginPath(); rundad(x - 6, y - 15, b + 12 + 0, 22, 5); c.fill();
    c.strokeStyle = '#efe2b8'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(x, y - 3); c.lineTo(x, y + 2); c.lineTo(x + b, y + 2); c.lineTo(x + b, y - 3); c.stroke();
    c.font = '10.5px Georgia, serif'; c.fillStyle = '#efe2b8'; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillText(n + ' km', x + b / 2, y - 3);
  }

  // ── Klockan ──
  var smutsig = true, senastRitad = 0;
  function smuts() { smutsig = true; start(); }
  function ror2() { return !!till || !!M._vantar || enh.some(function (e) { return tid - e.t < 2; }) || !!(fas && !lugn); }
  function bild(nu) {
    if (!igang) return;
    if (!cv.getClientRects().length) { igang = false; return; }      // krigsskärmen är gömd: vila
    var dt = Math.max(0, Math.min(0.1, (nu - t0) / 1000)); t0 = nu; tid += dt;      // bildens klockslag kan ligga före t0 när det är trångt: då står tiden still
    // pilarna flyttar kartan
    var pil = root.STYR && root.STYR.ner, pilar = !!pil && (pil.x || pil.y) && !!opt.pilar && opt.pilar();
    if (pilar) { fran = till = null; M._vantar = null; ror = true; kam.x += pil.x * 620 * dt / kam.s; kam.y += pil.y * 620 * dt / kam.s; tam(kam); smutsig = true; if (opt.rord) opt.rord(); }
    if (M._vantar && tid >= M._vantar.nar) { var v = M._vantar; M._vantar = null; if (!ror) glid(malFor(vy), v.sek); }
    if (till) {
      var u = mjuk((tid - glidT) / glidLangd), ls = Math.log(fran.s) + (Math.log(till.s) - Math.log(fran.s)) * u;
      kam.s = Math.exp(ls); kam.x = fran.x + (till.x - fran.x) * u; kam.y = fran.y + (till.y - fran.y) * u;
      if (u >= 1) { kam = { x: till.x, y: till.y, s: till.s }; fran = till = null; if (opt.framme) opt.framme(); }
      smutsig = true;
    }
    // Står kameran still räcker trettio bilder i sekunden till fanorna och ringen: det sparar batteri
    if (smutsig || (ror2() && nu - senastRitad >= 32)) { smutsig = false; senastRitad = nu; rita(); }
    if (ror2() || smutsig || pilar) root.requestAnimationFrame(bild); else igang = false;
  }
  function start() { if (igang || typeof root.requestAnimationFrame !== 'function') return; igang = true; t0 = root.performance ? performance.now() : Date.now(); root.requestAnimationFrame(bild); }
  M.start = start;
  M.ritaNu = function () { M.storlek(); rita(); };
  M.lugn = function (v) { lugn = !!v; };

  // ── Fingrar och mus ──
  var pek = {}, drag = null;
  function lage(ev) { var r = cv.getBoundingClientRect(); return [ev.clientX - r.left, ev.clientY - r.top]; }
  function ner(ev) {
    if (ev.pointerType === 'mouse' && ev.button > 0) { if (ev.button === 2) { vald = null; smuts(); if (opt.valt) opt.valt(null); } return; }      // höger knapp avmarkerar
    var p = lage(ev); pek[ev.pointerId] = p; try { cv.setPointerCapture(ev.pointerId); } catch (e) {}
    var ids = Object.keys(pek);
    if (ids.length === 1) drag = { x: p[0], y: p[1], kx: kam.x, ky: kam.y, flytt: 0 };
    else if (ids.length === 2) { var a = pek[ids[0]], b = pek[ids[1]]; drag = { nyp: Math.hypot(a[0] - b[0], a[1] - b[1]), s: kam.s, flytt: 99 }; }
    fran = till = null; M._vantar = null;
  }
  function flytt(ev) {
    if (!pek[ev.pointerId] || !drag) return;
    var p = lage(ev); pek[ev.pointerId] = p; var ids = Object.keys(pek);
    if (ids.length >= 2 && drag.nyp) {
      var a = pek[ids[0]], b = pek[ids[1]], d = Math.hypot(a[0] - b[0], a[1] - b[1]), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
      zooma(drag.s * d / drag.nyp, mx, my); ror = true;
    } else if (drag.kx != null) {
      var dx = p[0] - drag.x, dy = p[1] - drag.y; drag.flytt = Math.max(drag.flytt, Math.abs(dx) + Math.abs(dy));
      if (drag.flytt > grans(ev)) { kam.x = drag.kx - dx / kam.s; kam.y = drag.ky - dy / kam.s; tam(kam); ror = true; smuts(); if (opt.rord) opt.rord(); }
    }
  }
  function upp(ev) {
    var p = pek[ev.pointerId]; delete pek[ev.pointerId];
    if (drag && drag.flytt <= grans(ev) && p) {      // ett tryck: en styrka, eller ingenting
      var bast = null, bd = 26, i;
      for (i = 0; i < traffar.length; i++) { var d = Math.hypot(traffar[i].x - p[0], traffar[i].y - p[1]); if (d < bd) { bd = d; bast = traffar[i].u; } }
      vald = bast; smuts(); if (opt.valt) opt.valt(vald);
    }
    if (!Object.keys(pek).length) drag = null; else { var q = pek[Object.keys(pek)[0]]; drag = { x: q[0], y: q[1], kx: kam.x, ky: kam.y, flytt: 99 }; }
  }
  function grans(ev) { return root.STYR ? root.STYR.dragGrans(ev) : 6; }
  function zooma(s, mx, my) {
    var cx = (syn.x0 + syn.x1) / 2, cy = (syn.y0 + syn.y1) / 2, wx = kam.x + (mx - cx) / kam.s, wy = kam.y + (my - cy) / kam.s;
    kam.s = klam(s, skalaMin(), 30); kam.x = wx - (mx - cx) / kam.s; kam.y = wy - (my - cy) / kam.s; tam(kam); smuts(); if (opt.rord) opt.rord();
  }
  M.zooma = function (f) { fran = till = null; ror = true; zooma(kam.s * f, (syn.x0 + syn.x1) / 2, (syn.y0 + syn.y1) / 2); };
  if (cv.addEventListener) {
    cv.addEventListener('pointerdown', ner); cv.addEventListener('pointermove', flytt); cv.addEventListener('pointerup', upp); cv.addEventListener('pointercancel', function (ev) { delete pek[ev.pointerId]; drag = null; });
    cv.addEventListener('wheel', function (ev) { ev.preventDefault(); var p = lage(ev); fran = till = null; M._vantar = null; ror = true; zooma(kam.s * Math.exp(-ev.deltaY * 0.0016), p[0], p[1]); }, { passive: false });
  }
  M._test = { enh: function () { return enh; }, traffar: function () { return traffar; }, satt: function (k) { kam = tam(k); fran = till = null; smuts(); } };
  return M;
};

if (typeof module !== 'undefined' && module.exports) module.exports = FT;
})(typeof window !== 'undefined' ? window : globalThis);
