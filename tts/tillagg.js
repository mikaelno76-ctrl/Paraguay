/* Repliker som finns i spelet (eller är bestämda) men inte stod i ft_tal_data.js:
   besökarna med uppdrag, samtalen i ft_prat_data.js, kanoterna, befästningen och kolerakompanierna.
   Svenska texter hämtas ur källorna; här står spanskan, guaranín och rösterna.
   Spelet spelar inte upp dem än: de kopplas in när bygget fortsätter. */
'use strict';
module.exports = function (FT, roller, lagg) {
  function roll(k, namn, rost, stil) { if (!roller[k]) roller[k] = { namn: namn, rost: rost, stil: stil }; }
  var PY = ', Paraguayan Spanish accent';
  roll('mitre', 'Bartolomé Mitre (Argentinas president)', 'Sadaltager', 'in Spanish, an educated, courteous, dry and slightly weary man of 45, Buenos Aires accent');
  roll('lopez', 'Francisco Solano López (marskalken)', 'Alnilam', 'in Spanish, a proud, intense, intelligent man of 40 used to being obeyed' + PY);
  roll('officer', 'Officeren (spelaren)', 'Iapetus', 'in Spanish, a composed Paraguayan officer choosing the words carefully' + PY);
  roll('tamoi', 'Tamói, gammal payé (shamanen)', 'Enceladus', 'in Paraguayan Guaraní, a very old healer, slow, breathy and mysterious, with dry humour');
  roll('ryttare', 'Ryttaren från Entre Ríos', 'Fenrir', 'in Spanish, a weathered gaucho, low voice, rural Argentine accent');
  roll('ayala', 'Korpral Ayala', 'Zubenelgenubi', 'in Spanish, a young frightened soldier' + PY);
  roll('montonero', 'Montoneron från Cuyo', 'Algenib', 'in Spanish, a dusty, fiery rebel horseman, Argentine Cuyo accent');
  roll('lapp', 'Lappen under dörren (okänd kvinna läser)', 'Despina', 'in Spanish, a young woman whispering, careful not to be heard' + PY);
  roll('medina', 'Kapten Medina (ingenjörerna)', 'Achird', 'in Spanish, a practical, muddy military engineer' + PY);
  roll('donnadie', 'Don Nadie', 'Umbriel', 'in Spanish, a sly, smooth harbour swindler' + PY);
  roll('ocampos', 'Löjtnant Ocampos', 'Orus', 'in Spanish, an exhausted, earnest young lieutenant' + PY);
  roll('genes', 'Kapten Genes (kanoterna)', 'Charon', 'in Spanish, a gruff naval boarding captain, speaking low' + PY);
  roll('cuati', 'Cuatí (kanotledaren)', 'Algieba', 'in Spanish, a calm indigenous canoe leader, quiet and sure, Guaraní accent');
  roll('soldat', 'Menig soldat (kolerakompanierna)', 'Puck', 'in Spanish, a tired young private chatting with a doctor' + PY);

  function V(id, scen, r, k, es, sv, extra) {
    var o = { id: id, scen: scen, roll: r, sprak: 'es', kansla: k, text: es, sv: sv, kalla: 'tts/tillagg.js' };
    for (var x in extra) o[x] = extra[x]; lagg(o);
  }
  function S(id, scen, r, k, sv, kalla) { lagg({ id: id, scen: scen, roll: r || 'berattare', sprak: 'sv', kansla: k, text: sv, kalla: kalla || 'tts/tillagg.js' }); }

  // Villalba och Doña Isabel talar svenska i sina egna uppdrag men spanska när de ger uppdraget
  var ES_STIL = { ask_villalba: 'in Spanish, a quick, alert young woman, a sharpshooter, Paraguayan Spanish accent', sjh_isabel: 'in Spanish, an old, tired and dignified hospital matron, soft and steady, Paraguayan Spanish accent' };

  // ── Besökarna och uppdragen ──
  var U = {}; FT.Krig.UPPDRAG.forEach(function (u) { U[u.id] = u; });
  function besok(id, r, k, hk, es, extra) {
    var u = U[id], b = u.besok, sc = 'Uppdrag: ' + u.namn, x = extra || {};
    var gn = x.halsning || b.halsning;
    lagg({ id: 'besok_' + id + '_1', scen: sc, roll: r, sprak: x.gn ? 'gn' : 'es', kansla: hk, stil: ES_STIL[r], text: gn, sv: x.halsningSv || (b.halsningSv || b.halsning).replace(' (guaraní)', ''), es: x.halsningEs, kalla: 'ft_krig.js' });
    lagg({ id: 'besok_' + id + '_2', scen: sc, roll: r, sprak: x.gn ? 'gn' : 'es', kansla: k, stil: ES_STIL[r], text: es, sv: b.text, es: x.es, kalla: 'ft_krig.js' });
    ['lyckat', 'misslyckat'].forEach(function (utf) {
      if (id !== 'templet' || u[utf]) S('uppdrag_' + id + '_' + utf, sc, 'berattare', utf === 'lyckat' ? 'va' : 'led', u[utf].text, 'ft_krig.js');
    });
    if (u.lyckat.spelat) S('uppdrag_' + id + '_spelat', sc, 'berattare', 'va', u.lyckat.spelat, 'ft_krig.js');
  }
  besok('templet', 'tamoi', 'myst', 'va',
    "Mombyry, yvate gotyo, ysyry oguejyhápe yvyty guive, oĩ peteĩ óga itágui, itujavéva karaikuéragui. Upépe oĩ Tupã ita. Umi oúva'ekue ogueraha hag̃ua upe ita opyta upépe, ha ndokéi. Ha upe ogueraháva upe ita hógape, ogueraha ára sunu ijehe. Ha eraha peteĩ mba'e hatãva rey'u va'erã. Ndaha'éi che rehehápe ha'éva.",
    { gn: true, halsningEs: '¿Cómo estás, hijo mío?', es: 'Lejos hacia el norte, donde el río baja de la montaña, hay una casa de piedra más vieja que los españoles. Allí está la piedra del trueno de Tupã. Los que fueron a llevársela siguen allí, y no duermen. Pero quien lleve la piedra a casa lleva el trueno consigo. Y lleven algo fuerte para beber. No lo digo por mí.' });
  besok('urquiza', 'ryttare', 'all', 'lu', 'El general Urquiza le ha prometido a Mitre su caballería, pero los jinetes no han prometido nada. Han peleado contra Buenos Aires toda su vida, y ahora tienen que morir por Buenos Aires en una guerra contra ustedes. Manden a algunos que sepan hablarles alrededor de los fogones, y se volverán a sus casas.');
  besok('pombero', 'ayala', 'rad', 'nerv', 'La patrulla no volvió del monte del Chaco. Los que estábamos de guardia solo oímos un silbido, largo y bajo, y después nada. Los viejos dicen que hay que dejar tabaco y caña, y nunca contestar el silbido. El teniente Rojas dice que piensa entrar a buscarlos.');
  besok('pampan', 'montonero', 'eld', 'st', 'El coronel Felipe Varela levanta las provincias contra Mitre. En su proclama dice paz y amistad con el Paraguay. Pero las lanzas no alcanzan contra los fusiles. Ayúdennos con gente que sepa de pelea, y Mitre tendrá otra cosa en qué pensar.');
  besok('lappar', 'lapp', 'hem', 'vi', 'Alguien ha empezado a dejar papelitos en Asunción: debajo de las puertas, en los libros de salmos, en el bolsillo de un uniforme tendido a secar. Hacen preguntas que nadie se atreve a hacer en voz alta. Este es el primero dirigido a usted.',
    { halsning: 'Esta noche. Detrás de la imprenta. Venga solo.', halsningSv: 'I natt. Bakom tryckeriet. Kom ensam.' });
  besok('krut', 'ask_villalba', 'angel', 'lu', 'He contado los carros. Toda su pólvora está en un solo depósito en medio del campamento de Tuyutí, y la guardia se releva a medianoche. Deme cuatro hombres y una noche oscura, y el general Barrios atacará un campamento sin pólvora.');
  besok('bron', 'medina', 'angel', 'all', 'Caxias nos ha rodeado por el Chaco y viene del sur. Hay un solo puente sobre el arroyo Ytororó. Deme una noche y lo mino. Si volamos en el momento justo, su cuerpo queda partido, una mitad de cada lado.');
  besok('typen', 'donnadie', 'slug', 'vi', 'Yo sé cosas. Sé dónde duerme el mariscal, qué guardias han dejado de creer y quién lleva las llaves del palacio. Miento en casi todo, pero en esto no. Mi precio es yerba. Mucha yerba.');
  besok('brevet', 'ocampos', 'tt', 'angel', 'Se dice que el mariscal Caxias quiere volver a su casa, y que el emperador quiere seguir hasta que no quede nadie en pie. Tengo listas: caídos, enfermos, muchachos con uniformes demasiado grandes. Si esas listas llegan a Caxias antes de que se vaya, puede ponerlas sobre la mesa del emperador. Alguien tiene que llevarlas a través de las líneas.');
  besok('sjukhuset', 'sjh_isabel', 'tt', 'all', 'Aquí hay cientos de heridos y enfermos, y la ciudad no aguanta un día más. Tengo camillas pero no quien las cargue, y una salida trasera que se hace barro cuando llueve. No pido soldados que sepan pelear. Pido algunos que sepan cargar.');

  // ── Samtalen (ft_prat_data.js) ──
  var D = FT.PratData, citat = function (s) { return (s.match(/"([^"]*)"/g) || []).map(function (x) { return x.slice(1, -1); }).join(' '); };
  var ren = function (s) { return citat(s) || s; };
  var ES = require('./tillagg_samtal.js');
  var hamtade = {};
  // Berättartexten runt ett citat (utan "säger Mitre")
  function runt(sv, del) {
    var bitar = sv.split(/"[^"]*"/); if (bitar.length < 2) return '';
    var t = del === 0 ? bitar[0] : bitar.slice(1).join(' ');
    t = t.replace(/^\s*,?\s*(säger|upprepar) (Mitre|han)( (torrt|lågt|vänligt|kallt|bara|till sist|i stället för att hälsa))?( och [^.]*)?[.,]?/, '').replace(/^\s*Säger López[.,]\s*/, '').replace(/,?\s*säger (Mitre|han)\s*[,.]?\s*$/, '.').replace(/\s+/g, ' ').trim();
    t = t.replace(/^, /, '').replace(/^\./, '').replace(/^\s*Säger López(, och|[.,])\s*/, '').trim();
    return t.length > 2 ? t.charAt(0).toUpperCase() + t.slice(1) : '';
  }
  function N(id, scen, sv, del) { var t = runt(sv, del); if (t) S(id + (del ? '_e' : '_f'), scen, 'berattare', 'lu', t, 'ft_prat_data.js'); }
  function E(id, scen, r, sv) {
    var t = ES[id]; if (!t) throw new Error('Saknar spanska för ' + id);
    hamtade[id] = 1; V(id, scen, r, t[0], t[1], sv, { kalla: 'ft_prat_data.js' });
  }
  ['mitre', 'fred'].forEach(function (k) {
    var d = D[k], sc = k === 'mitre' ? 'Samtalet: Yataytí Corá' : 'Samtalet: Fred med Argentina', du = k === 'mitre' ? 'lopez' : 'officer';
    d.intro.forEach(function (p, i) { S(k + '_intro' + (i + 1), sc, 'berattare', 'lu', p, 'ft_prat_data.js'); });
    if (citat(d.oppning)) { N(k + '_oppning', sc, d.oppning, 0); E(k + '_oppning', sc, 'mitre', citat(d.oppning)); N(k + '_oppning', sc, d.oppning, 1); }
    else S(k + '_oppning_b', sc, 'berattare', 'lu', d.oppning, 'ft_prat_data.js');
    d.rundor.forEach(function (r, i) {
      if (citat(r.lage)) { N(k + '_l' + i, sc, r.lage, 0); E(k + '_l' + i, sc, 'mitre', citat(r.lage)); N(k + '_l' + i, sc, r.lage, 1); }
      else S(k + '_lage' + i, sc, 'berattare', 'lu', r.lage, 'ft_prat_data.js');
      r.val.forEach(function (v, j) {
        if (citat(v.t)) E(k + '_' + i + '_' + j + 'd', sc, du, citat(v.t));
        if (citat(v.svar)) { N(k + '_' + i + '_' + j + 'm', sc, v.svar, 0); E(k + '_' + i + '_' + j + 'm', sc, 'mitre', citat(v.svar)); N(k + '_' + i + '_' + j + 'm', sc, v.svar, 1); }
        else S(k + '_' + i + '_' + j + 'b', sc, 'berattare', 'lu', v.svar, 'ft_prat_data.js');
      });
    });
  });
  [['lofte', { lofte: true, v: 12 }], ['vill', { v: 12 }], ['inget', { v: 0 }]].forEach(function (x) {
    D.mitre.slut(x[1]).rader.forEach(function (p, i) { S('mitre_slut_' + x[0] + (i + 1), 'Samtalet: Yataytí Corá', 'berattare', x[0] === 'vill' ? 'ho' : 'all', p, 'ft_prat_data.js'); });
  });
  var t = D.talt, sc = 'Samtalet: Natten i tältet';
  t.intro.forEach(function (p, i) { S('talt_intro' + (i + 1), sc, 'berattare', 'lu', p, 'ft_prat_data.js'); });
  N('talt_oppning', sc, t.oppning, 0); E('talt_oppning', sc, 'lopez', citat(t.oppning)); N('talt_oppning', sc, t.oppning, 1);
  t.amnen.forEach(function (a) {
    if (citat(a.t)) E('talt_' + a.id + '_d', sc, 'officer', citat(a.t));
    N('talt_' + a.id + '_l', sc, a.svar, 0); E('talt_' + a.id + '_l', sc, 'lopez', citat(a.svar)); N('talt_' + a.id + '_l', sc, a.svar, 1);
    if (a.mot) {
      E('talt_' + a.id + '_arg', 'Duellen i palatset (argument och motargument)', 'officer', a.arg);
      E('talt_' + a.id + '_mot', 'Duellen i palatset (argument och motargument)', 'lopez', a.mot);
    }
  });
  ['utblast', 'nerbrunnet'].forEach(function (k) { N('talt_' + k, sc, t[k], 0); E('talt_' + k, sc, 'lopez', citat(t[k])); N('talt_' + k, sc, t[k], 1); });
  S('talt_varning', sc, 'berattare', 'all', t.varning, 'ft_prat_data.js');
  // Budet på bordet och slutet av freden (ft_prat.js)
  var sf = 'Samtalet: Fred med Argentina', P = 'ft_prat.js';
  [['bud_ja', 'gl', 'Esto puedo llevárselo al Congreso.', 'Det här kan jag ta med mig till kongressen.'],
    ['bud_tomt', 'ir', '¿Ha venido hasta aquí para no darme nada?', 'Ni har kommit hit för att ge mig ingenting?'],
    ['bud_langt', 'hot', 'Esto ni siquiera puedo leérselo al Congreso.', 'Det här kan jag inte ens läsa upp för kongressen.'],
    ['bud_borjan', 'sp', 'Es un comienzo. Pero con esto el Congreso se reiría de mí.', 'Det är en början. Men med det här skulle kongressen skratta åt mig.'],
    ['bud_nara', 'all', 'No falta mucho. Pero falta.', 'Det fattas inte mycket. Men det fattas.'],
    ['bud_skriv', 'all', 'Escriba. ¿Cuánto puede costar la paz?', 'Skriv. Vad får freden kosta?'],
    ['fred_ja', 'va', 'Por la República Argentina.', 'För Argentinska republiken.'],
    ['fred_nej', 'led', 'Lo he intentado. Quiero que lo sepa, digan lo que digan después los periódicos.', 'Jag har försökt. Det ska ni veta, vad som än står i tidningarna sedan.']
  ].forEach(function (x) { V(x[0], sf, 'mitre', x[1], x[2], x[3], { kalla: P }); });
  V('talt_fortsatt', 'Samtalet: Natten i tältet', 'lopez', 'le', 'Sigue.', 'Fortsätt.', { kalla: P });
  ['Ljuset har brunnit ner till mässingen. López tar ett nytt ur lådan och tänder det på stumpen av det gamla.', 'Mitre läser pappret två gånger. Sedan doppar han pennan.',
    'Marskalken sitter kvar. Det har kostat land och flod, all sparad välvilja och ett samtal utan ett enda felsteg.', 'Brasilien står ensamt vid floden, utan argentinskt bröd och argentinska hamnar.',
    'Mitre reser sig och knäpper rocken.', 'Kriget går vidare. Men Argentina för det med halva hjärtat efter det här.'
  ].forEach(function (p, i) { S('fred_b' + (i + 1), i ? sf : 'Samtalet: Natten i tältet', 'berattare', i === 5 ? 'led' : 'lu', p, P); });

  // ── Momentens inledningar och slutkort ──
  var fs = require('fs'), path = require('path');
  [['ft_kolera_ui.js', 'Koleran'], ['ft_passagen.js', 'Passagen'], ['ft_kanoter.js', 'Kanoterna'], ['ft_festen.js', 'Befästningen']].forEach(function (x) {
    var k = fs.readFileSync(path.join(__dirname, '..', 'js', 'falttag', x[0]), 'utf8'), m = k.match(/\n\s*intro: (\[.*\]),?\s*\n/);
    if (!m) throw new Error('Ingen inledning i ' + x[0]);
    var intro = new Function('ensam', 'MALNAMN', 'return ' + m[1])(false, 'pansarskeppet'), mn = x[0].slice(3, -3).replace('_ui', '');
    intro.forEach(function (p, i) { S('inl_' + mn + '_' + (i + 1), x[1], 'berattare', 'all', p, x[0]); });
    var n = 0, re = /rader(?:\.push\(|: \[)'((?:[^'\\]|\\.)*)'(?=\)|\]|, ')/g, t;
    while ((t = re.exec(k))) S('slutkort_' + mn + '_' + (++n), x[1], 'berattare', 'lu', t[1].replace(/\\'/g, "'"), x[0]);
  });

  // ── De nya uppdragens texter (tilläggsbatchen) ──
  // Meningarna plockas ur momentens källkod och får ett id efter sin egen text, så att id:t står sig
  // när filen ändras runt omkring. Spelet hittar rösten på texten (ljud/tal/textindex.json).
  var krypto = require('crypto');
  [['ft_natten.js', 'Natten i Chacoskogen'], ['ft_bron.js', 'Bron vid Ytororó'], ['ft_typen.js', 'Typen i hamnen'], ['ft_brevet.js', 'Brevet till Caxias'], ['ft_lappar.js', 'Papperslapparna'],
    ['ft_krut.js', 'Krutförrådet'], ['ft_urquiza.js', 'Urquizas ryttare'], ['ft_pampan.js', 'Montoneros'], ['ft_duellen.js', 'Duellen i palatset'], ['ft_tavlan.js', 'Tavlan']].forEach(function (x) {
    var k = fs.readFileSync(path.join(__dirname, '..', 'js', 'falttag', x[0]), 'utf8'), mn = x[0].slice(3, -3), re = /'((?:[^'\\\n]|\\.)*)'|"((?:[^"\\\n]|\\.)*)"/g, m, sedd = {};
    // hjälptexter och bildbeskrivningar läses inte upp
    var bort = []; k.replace(/(hjalp|alt|beskr|beskrivning): (\[[^\]]*\]|'(?:[^'\\\n]|\\.)*')/g, function (hel, n, v, i) { bort.push([i, i + hel.length]); return hel; });
    while ((m = re.exec(k))) {
      var t = (m[1] !== undefined ? m[1] : m[2]).replace(/\\'/g, "'").replace(/\\"/g, '"').trim(), fore = k.slice(Math.max(0, m.index - 12), m.index);
      var ip = t.match(/<p[^>]*>([^<]{22,})<\/p>/); if (ip) t = ip[1].trim();      // ett stycke inuti en html-sträng
      if (bort.some(function (b) { return m.index >= b[0] && m.index < b[1]; })) continue;
      if (/(\bt|liten|titel|rubrik|namn|id|typ|knapp|aria|label|cssText|font|fillStyle|strokeStyle):\s*$/.test(fore)) continue;
      if (t.length < 22 || !/ /.test(t) || !/^[A-ZÅÄÖÑ0-9–"¡¿]/.test(t) || !/[.!?…”"]$/.test(t) || /[{};<>=]|px|rgba|#[0-9a-f]{3}/.test(t)) continue;
      if (/fillText\(\s*$/.test(fore) || /^(Kostar en |Tryck på namnen|Säg det till henne|Tala med honom om|Hon har redan gett dig|Ingenting sätter igång|Du har hört nog|Han får inte vara framme|Tryck dit Rojas)/.test(t)) continue;      // etiketter och anvisningar, inte berättelse
      if (sedd[t]) continue; sedd[t] = 1;
      var id = 'mo_' + mn + '_' + krypto.createHash('sha1').update(t).digest('hex').slice(0, 6);
      S(id, x[1], mn === 'duellen' && /!$/.test(t) && t.length < 70 ? 'lopez' : 'berattare', 'lu', t, x[0]);
    }
  });
  // Elituppdragens "lyckat, men dyrt"
  var UPPD = (global.FT || global.window.FT).Krig.UPPDRAG;
  Object.keys(UPPD).forEach(function (k) { var u = UPPD[k], id = u.id || k; if (u.dyrt) S('uppdrag_' + id + '_dyrt', 'Elituppdrag: ' + u.namn, 'berattare', 'lu', u.dyrt, 'ft_krig.js'); });

  Object.keys(ES).forEach(function (id) { if (!hamtade[id]) throw new Error('Spanska utan källa: ' + id); });

  // ── Kanoterna ──
  var kan = 'Kanoterna', KK = 'ft_kanoter.js';
  V('kanot_1', kan, 'genes', 'sp', 'Mis hombres saben morir callados. ¿Los suyos saben remar callados?', 'Mina män kan dö tyst. Kan dina paddla tyst?');
  V('kanot_2', kan, 'cuati', 'lu', 'Hace doscientos años que pasamos remando en silencio al lado de su gente.', 'Vi har paddlat tyst förbi ert folk i tvåhundra år.');
  V('kanot_3', kan, 'cuati', 'vi', 'No remen cuando la luz los mira. Ahí son una isla.', 'Paddla inte när ljuset ser dig. Då är du en ö.');
  V('kanot_4', kan, 'cuati', 'angel', 'Ahora. La cuerda agarra, y el río nos acuesta contra los costados.', 'Nu. Repet tar, och floden lägger oss längs sidorna.');
  V('kanot_5', kan, 'cuati', 'angel', 'Solo agarró una canoa. Sujétense.', 'Bara ena kanoten tog. Håll i er.');
  V('kanot_6', kan, 'genes', 'all', 'Primero las escotillas. El hierro no se rompe, pero se puede acuñar.', 'Luckorna först. Järn går inte att slå in, men det går att kila.');
  V('kanot_7', kan, 'cuati', 'va', 'Se soltó la cadena. Ahora la lleva el río.', 'Kättingen går. Nu bär floden henne.');
  ['Larm! En lykta står stilla på er, och någon ropar på portugisiska.', 'Kanoten slår i ett dött träd. Det dånar över vattnet, och paret bakom er fastnar.', 'Repet tar inte. Strömmen bär er förbi skrovet och ut i mörkret.',
    'En lykta höjs, och någon ropar. De har sett kanoterna.', 'En annan vakt såg honom falla.', 'Han hinner ropa till innan han faller.', 'Han faller över relingen. Det plaskar.', 'En vakt övermannad.', 'En av de dina faller.',
    'En lucka slås upp! Besättningen kommer upp på däck.', 'Signalskott inifrån skrovet! Långt uppströms tänds lyktor.', 'Signalskott inifrån skrovet! De andra pansarskeppen lättar ankar.', 'Kartescher sveper över däcket!', 'Kölen tar i sanden vid den egna stranden.'
  ].forEach(function (p, i) { S('kanot_b' + (i + 1), kan, 'berattare', i === 13 ? 'va' : 'angel', p, KK); });

  // ── Befästningen (festen) ──
  ['En lunta har brunnit ner. Kanonen går av, fast ingen står vid den.', 'Kikaren stannar vid en eld som har slocknat.', 'Kikaren sveper över en tom bit av vallen.', 'Kikaren dröjer vid en vaktpost som inte har rört sig på länge.',
    'En patrull smyger mot vallgraven. Låt en kanon smälla!', 'Patrullen kastar sig ner och kryper tillbaka.', 'Patrullen kom ända fram till vallgraven, och ingen sköt.', 'Vinden vänder och tar i. Eldarna brinner fortare.',
    'Fästningen är tom. Eldarna brinner, och halmgubbarna håller vakt.', 'Det ljusnar. Från tornet ser de rakt in över de tomma vallarna.', 'Bluffen spricker. Belägrarna går över vallen, och ingen skjuter.'
  ].forEach(function (p, i) { S('fest_b' + (i + 1), 'Befästningen', 'berattare', i === 4 ? 'angel' : 'lu', p, 'ft_festen.js'); });

  // ── Koleran: det soldaterna säger ──
  [['le', 'La comida alcanza, pero es la misma todos los días: maíz y charque.'], ['lu', 'Hemos vuelto a cavar las zanjas alrededor de las carpas, así que aquí no se junta agua.'], ['led', 'La mitad de la compañía son muchachos de Villarrica. Nunca habían salido de su casa.'],
    ['ir', 'El sargento ya no nos deja ir descalzos a la letrina.'], ['gl', 'Por las noches cantamos. Mantiene el ánimo, dice el cabo.'], ['le', 'Los caballos beben antes que nosotros por las mañanas. Siempre ha sido así.'], ['tr_', 'No nos han dado paja nueva desde marzo.'], ['lu', 'El cura estuvo ayer y rezó sobre las carpas.']
  ].forEach(function (x, i) {
    var sv = ['Maten räcker, men den är densamma varje dag: majs och torkat kött.', 'Vi har grävt om dikena runt tälten, så här står inget vatten.', 'Halva kompaniet är pojkar från Villarrica. De har aldrig varit hemifrån förr.', 'Sergeanten låter oss inte gå barfota till latrinen längre.', 'Vi sjunger på kvällarna. Det håller modet uppe, säger korpralen.', 'Hästarna dricker före oss om morgnarna. Det har de alltid gjort.', 'Vi har inte fått nytt halm sedan i mars.', 'Prästen var här i går och läste över tälten.'][i];
    V('kolera_' + (i + 1), 'Koleran: soldaterna', 'soldat', x[0], x[1], sv);
  });
};
