/* Fälttåget – Riachuelo, del 3: AI-amiralen.
   Gör om kommendörens order på fri svenska till konkreta order för flottan (beteende, mål, fart),
   med korta svar från kaptenerna. I claude.ai frågar sidan Claude direkt (ingen nyckel behövs).
   Annars används en egen nyckel (Anthropic, OpenAI, Google, xAI, Microsoft Azure eller en
   OpenAI-kompatibel adress). Nyckeln sparas bara i webbläsaren och skickas direkt till tjänsten. */
(function () {
'use strict';
var FT = window.FT, S = FT.Sjo, AI = FT.SjoAI = {};
var NYCKEL = 'falttag_sjo_ai';
AI.inst = (function () { var d = { leverantor: 'anthropic', nyckel: '', modell: '', adress: '', deployment: '' }; try { var s = JSON.parse(localStorage.getItem(NYCKEL)); if (s) for (var k in s) d[k] = s[k]; } catch (e) {} return d; })();
AI.spara = function () { try { localStorage.setItem(NYCKEL, JSON.stringify(AI.inst)); } catch (e) {} };
AI.LEV = [
  { id: 'anthropic', namn: 'Anthropic (Claude)', modell: 'claude-sonnet-5-5' },
  { id: 'openai', namn: 'OpenAI', modell: '' },
  { id: 'google', namn: 'Google (Gemini)', modell: '' },
  { id: 'xai', namn: 'xAI (Grok)', modell: '' },
  { id: 'azure', namn: 'Microsoft Azure OpenAI', modell: '' },
  { id: 'kompatibel', namn: 'Otra, dirección compatible con OpenAI', modell: '' }
];
AI.sample = null; AI.dikt = null;
// Förmågorna i claude.ai dyker upp en stund efter att sidan laddats (eller aldrig, utanför claude.ai).
if (window.claude && typeof window.claude.use === 'function') {
  window.claude.use('sample').then(function (s) { AI.sample = s; if (AI.onFormaga) AI.onFormaga(); }).catch(function () {});
  window.claude.use('dictation').then(function (d) { AI.dikt = d; if (AI.onFormaga) AI.onFormaga(); }).catch(function () {});
}
AI.kalla = function () {
  if (AI.sample) return { id: 'claude', namn: 'Claude en claude.ai (no hace falta clave)' };
  if (AI.inst.nyckel && (AI.inst.modell || AI.inst.leverantor === 'anthropic')) { var l = AI.LEV.filter(function (x) { return x.id === AI.inst.leverantor; })[0]; return { id: AI.inst.leverantor, namn: l ? l.namn : AI.inst.leverantor }; }
  return null;
};

// ═════════ Lägesrapporten ═════════
function r10(v) { return Math.round(v / 10) * 10; }
function kurs(h) { return Math.round(((h * 180 / Math.PI) % 360 + 360) % 360); }
function statusText(s) { return s.erovrad ? 'tomado por nosotros' : s.status === 'sjunker' || s.status === 'sjunken' ? 'sjunker' : s.status === 'flytt' ? 'dejó la batalla' : s.status === 'grund' ? (s.permanent ? 'encallado sin poder salir' : 'varado') : s.ankrad ? 'fondeado' : s.aentring ? 'abordando' : 'en marcha'; }
AI.lage = function (B) {
  var tac = S.spelare(B);
  return {
    tid_s: Math.round(B.t), klocka: (function () { var m = Math.round(B.klocka0 + B.t / 60); return Math.floor(m / 60) + '.' + ('0' + (m % 60)).slice(-2); })(),
    ljus: B.ljus < 0.3 ? 'oscuro' : B.ljus < 0.7 ? 'amanecer' : 'luz de día', dimma: B.dimma > 0 ? 'niebla' : 'despejado',
    tacuari: tac ? { x: r10(tac.x), y: r10(tac.y), kurs: kurs(tac.h), fart: +tac.v.toFixed(1), skrov: Math.round(tac.hp * 100) + '%', status: statusText(tac) } : null,
    vara: B.skepp.filter(function (s) { return s.sida === 'py' && !s.spelare; }).map(function (s) { return { id: s.id, namn: s.namn, x: r10(s.x), y: r10(s.y), kurs: kurs(s.h), fart: +s.v.toFixed(1), skrov: Math.round(s.hp * 100) + '%', status: statusText(s), kapten: S.kaptenOf(B, s).id, order: s.order ? (s.order.beteende + (s.order.mal ? ' ' + s.order.mal : '')) : null, aentringstrupper: Math.round(s.trupp * 100) + '%' }; }),
    fiender: B.skepp.filter(function (s) { return s.sida === 'br'; }).map(function (s) { return { id: s.id, namn: s.namn, typ: s.f.typ, x: r10(s.x), y: r10(s.y), status: statusText(s), skrov: Math.round(s.hp * 100) + '%', besattning: Math.round(s.besattning * 100) + '%' }; }),
    pramar: B.chator.filter(function (c) { return c.status === 'ok'; }).map(function (c) { return { x: r10(c.x), y: r10(c.y), skrov: Math.round(c.hp * 100) + '%' }; })
  };
};
AI.SYSTEM = [
  'Eres jefe de Estado Mayor a bordo del Tacuarí en la batalla naval de Riachuelo, el 11 de junio de 1865. El comandante Meza (el jugador) gobierna él mismo el Tacuarí.',
  'Tu tarea es convertir las órdenes del comandante, escritas en español libre, en órdenes concretas para los otros buques paraguayos. El juego ejecuta las órdenes con la física propia de los buques. Tú solo eliges comportamiento, blanco y velocidad. Escribe los campos de texto en español.',
  'El mapa: x aumenta río abajo (0 donde entró la escuadra, 2700 el borde inferior). y aumenta hacia la orilla occidental. La orilla oriental, con el arroyo Riachuelo, está en y 50–200. Los buques brasileños están fondeados en la orilla occidental, x 1180–1800, y 780–840. Hay una isla en x 1680–2240, y 530–770. Hay un banco de arena en x 2140, y 262, cerca de la orilla oriental. Nuestras tropas de costa con cañones están en x 2200, en la orilla oriental. Nuestras chatas cañoneras están fondeadas en x 880–1270, más cerca de la orilla oriental. Rumbo 0 significa río abajo y 90 hacia la orilla occidental.',
  'Comportamientos permitidos: bredsida (ponerse de costado al blanco y tirar), ramma (embestir el blanco con la proa), aentra (ponerse al costado y abordar; solo sirve contra buques fondeados o casi detenidos), folj (seguir al buque de adelante en la línea tras el Tacuarí), skydda (quedarse junto a las chatas cañoneras y tirar contra lo que se acerque), avstand (mantener 450–550 metros y tirar), retirera (ir río arriba y dejar la batalla), fritt (el capitán elige por su cuenta).',
  'El blanco se indica con el id de un buque brasileño, o null. La velocidad es sakta, halv, full o null (elige el capitán).',
  'Responde SOLO con JSON, sin otro texto, en el formato {"order":[{"skepp":"<id>","beteende":"<beteende>","mal":"<id eller null>","fart":"<fart eller null>"}],"svar":[{"skepp":"<id>","text":"<kort svar i rollen som fartygets kapten, högst 14 ord, gärna en spansk fras>"}],"kommentar":"<en kort mening till kommendören>"}.',
  'Da órdenes a todos nuestros buques que todavía puedan pelear. Incluye de 1 a 3 respuestas de capitanes. Si una orden es imposible, haz lo mejor que se pueda y explícalo brevemente en el comentario. Nunca inventes buques que no estén en la situación.'
].join('\n');
AI.anvandare = function (B, text, forra) {
  return 'Orden del comandante: «' + (text || 'Ninguna orden especial. Peleen con cabeza.') + '»\n' +
    (forra ? 'Las órdenes de la ronda anterior: ' + forra + '\n' : '') +
    'La situación en este momento (JSON): ' + JSON.stringify(AI.lage(B));
};
AI.tolka = function (text, B) {
  if (!text) throw new Error('respuesta vacía');
  var a = text.indexOf('{'), b = text.lastIndexOf('}'); if (a < 0 || b < a) throw new Error('no hay JSON en la respuesta');
  var j = JSON.parse(text.slice(a, b + 1)), order = {}, svar = [];
  var vara = {}; B.skepp.forEach(function (s) { if (s.sida === 'py' && !s.spelare) vara[s.id] = s; });
  var brid = {}; B.skepp.forEach(function (s) { if (s.sida === 'br') brid[s.id] = 1; });
  (j.order || []).forEach(function (o) {
    var id = String(o.skepp || '').toLowerCase(); if (!vara[id]) return;
    var beh = String(o.beteende || '').toLowerCase().replace('ä', 'a').replace('å', 'a'); if (S.BETEENDE.indexOf(beh) < 0) return;
    var mal = o.mal ? String(o.mal).toLowerCase() : null; if (mal && !brid[mal]) mal = null;
    var fart = o.fart ? String(o.fart).toLowerCase() : null; if (['sakta', 'halv', 'full'].indexOf(fart) < 0) fart = null;
    order[id] = { beteende: beh, mal: mal, fart: fart };
  });
  (j.svar || []).slice(0, 4).forEach(function (s) { var id = String(s.skepp || '').toLowerCase(); if (vara[id] && s.text) svar.push({ skepp: id, namn: vara[id].namn, text: String(s.text).slice(0, 160) }); });
  return { order: order, svar: svar, kommentar: j.kommentar ? String(j.kommentar).slice(0, 220) : '' };
};

// ═════════ Anropen ═════════
function postJson(url, headers, body) {
  return fetch(url, { method: 'POST', headers: Object.assign({ 'content-type': 'application/json' }, headers), body: JSON.stringify(body) })
    .then(function (r) { return r.text().then(function (t) { if (!r.ok) throw new Error('HTTP ' + r.status + ': ' + t.slice(0, 160)); return JSON.parse(t); }); });
}
function oaiChat(url, headers, modell, system, user) {
  var body = { messages: [{ role: 'system', content: system }, { role: 'user', content: user }], temperature: 0.4 }; if (modell) body.model = modell;
  return postJson(url, headers, body).then(function (j) { return j.choices && j.choices[0] && j.choices[0].message ? j.choices[0].message.content : ''; });
}
AI.fraga = function (B, text, forra) {
  var system = AI.SYSTEM, user = AI.anvandare(B, text, forra), inst = AI.inst, p;
  if (AI.sample) {
    p = AI.sample([{ role: 'user', content: system + '\n\n' + user }], { cache: false }).then(function (r) { return r.text; });
  } else if (!inst.nyckel) {
    return Promise.reject(new Error('No se encontró ninguna IA. En claude.ai no hace falta clave. Aquí tienes que escribir una clave propia.'));
  } else if (inst.leverantor === 'anthropic') {
    p = postJson('https://api.anthropic.com/v1/messages', { 'x-api-key': inst.nyckel, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' }, { model: inst.modell || 'claude-sonnet-5-5', max_tokens: 900, system: system, messages: [{ role: 'user', content: user }] })
      .then(function (j) { return (j.content || []).map(function (c) { return c.text || ''; }).join(''); });
  } else if (inst.leverantor === 'openai') {
    p = oaiChat('https://api.openai.com/v1/chat/completions', { authorization: 'Bearer ' + inst.nyckel }, inst.modell, system, user);
  } else if (inst.leverantor === 'xai') {
    p = oaiChat('https://api.x.ai/v1/chat/completions', { authorization: 'Bearer ' + inst.nyckel }, inst.modell, system, user);
  } else if (inst.leverantor === 'google') {
    p = postJson('https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(inst.modell) + ':generateContent?key=' + encodeURIComponent(inst.nyckel), {}, { systemInstruction: { parts: [{ text: system }] }, contents: [{ role: 'user', parts: [{ text: user }] }], generationConfig: { temperature: 0.4 } })
      .then(function (j) { var c = j.candidates && j.candidates[0]; return c && c.content ? c.content.parts.map(function (x) { return x.text || ''; }).join('') : ''; });
  } else if (inst.leverantor === 'azure') {
    var bas = (inst.adress || '').replace(/\/+$/, '');
    p = oaiChat(bas + '/openai/deployments/' + encodeURIComponent(inst.deployment || inst.modell) + '/chat/completions?api-version=2024-10-21', { 'api-key': inst.nyckel }, null, system, user);
  } else {
    var bas2 = (inst.adress || '').replace(/\/+$/, '');
    p = oaiChat(bas2 + '/chat/completions', { authorization: 'Bearer ' + inst.nyckel }, inst.modell, system, user);
  }
  return p.then(function (t) { var r = AI.tolka(t, B); r.ra = t; return r; });
};

// ═════════ Röst ═════════
// Prata in order: claude.ai:s diktering om den finns, annars webbläsarens taligenkänning.
AI.kanRost = function () { return !!(AI.dikt || window.SpeechRecognition || window.webkitSpeechRecognition); };
AI.rost = function (ombyt, klar, fel) {
  if (AI.dikt) {
    var d = AI.dikt, delar = [];
    d.onPartial(function (e) { ombyt(delar.join(' ') + ' ' + e.text); });
    d.onFinal(function (e) { delar.push(e.text); ombyt(delar.join(' ')); });
    d.onState(function (e) { if (e.state === 'idle') klar(delar.join(' ')); });
    d.start().catch(function (e) { fel(e && e.code === 'not_granted' ? 'El micrófono no está permitido.' : 'No se pudo encender el micrófono.'); });
    return { stopp: function () { d.stop().catch(function () {}); } };
  }
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { fel('Aquí no hay reconocimiento de voz. Usa el micrófono del teclado.'); return null; }
  var r = new SR(), text = ''; r.lang = 'es-MX'; r.interimResults = true; r.continuous = false;
  r.onresult = function (e) { var t = ''; for (var i = 0; i < e.results.length; i++) t += e.results[i][0].transcript; text = t; ombyt(t); };
  r.onerror = function (e) { fel('Reconocimiento de voz: ' + e.error); };
  r.onend = function () { klar(text); };
  try { r.start(); } catch (e) { fel('No se pudo encender el micrófono.'); return null; }
  return { stopp: function () { try { r.stop(); } catch (e) {} } };
};
})();
