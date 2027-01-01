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
  { id: 'kompatibel', namn: 'Other, OpenAI-compatible address', modell: '' }
];
AI.sample = null; AI.dikt = null;
// Förmågorna i claude.ai dyker upp en stund efter att sidan laddats (eller aldrig, utanför claude.ai).
if (window.claude && typeof window.claude.use === 'function') {
  window.claude.use('sample').then(function (s) { AI.sample = s; if (AI.onFormaga) AI.onFormaga(); }).catch(function () {});
  window.claude.use('dictation').then(function (d) { AI.dikt = d; if (AI.onFormaga) AI.onFormaga(); }).catch(function () {});
}
AI.kalla = function () {
  if (AI.sample) return { id: 'claude', namn: 'Claude in claude.ai (no key needed)' };
  if (AI.inst.nyckel && (AI.inst.modell || AI.inst.leverantor === 'anthropic')) { var l = AI.LEV.filter(function (x) { return x.id === AI.inst.leverantor; })[0]; return { id: AI.inst.leverantor, namn: l ? l.namn : AI.inst.leverantor }; }
  return null;
};

// ═════════ Lägesrapporten ═════════
function r10(v) { return Math.round(v / 10) * 10; }
function kurs(h) { return Math.round(((h * 180 / Math.PI) % 360 + 360) % 360); }
function statusText(s) { return s.erovrad ? 'captured by us' : s.status === 'sjunker' || s.status === 'sjunken' ? 'sjunker' : s.status === 'flytt' ? 'has left the battle' : s.status === 'grund' ? (s.permanent ? 'stuck aground' : 'aground') : s.ankrad ? 'at anchor' : s.aentring ? 'boarding' : 'under way'; }
AI.lage = function (B) {
  var tac = S.spelare(B);
  return {
    tid_s: Math.round(B.t), klocka: (function () { var m = Math.round(B.klocka0 + B.t / 60); return Math.floor(m / 60) + '.' + ('0' + (m % 60)).slice(-2); })(),
    ljus: B.ljus < 0.3 ? 'dark' : B.ljus < 0.7 ? 'dawn' : 'daylight', dimma: B.dimma > 0 ? 'fog' : 'clear',
    tacuari: tac ? { x: r10(tac.x), y: r10(tac.y), kurs: kurs(tac.h), fart: +tac.v.toFixed(1), skrov: Math.round(tac.hp * 100) + '%', status: statusText(tac) } : null,
    vara: B.skepp.filter(function (s) { return s.sida === 'py' && !s.spelare; }).map(function (s) { return { id: s.id, namn: s.namn, x: r10(s.x), y: r10(s.y), kurs: kurs(s.h), fart: +s.v.toFixed(1), skrov: Math.round(s.hp * 100) + '%', status: statusText(s), kapten: S.kaptenOf(B, s).id, order: s.order ? (s.order.beteende + (s.order.mal ? ' ' + s.order.mal : '')) : null, aentringstrupper: Math.round(s.trupp * 100) + '%' }; }),
    fiender: B.skepp.filter(function (s) { return s.sida === 'br'; }).map(function (s) { return { id: s.id, namn: s.namn, typ: s.f.typ, x: r10(s.x), y: r10(s.y), status: statusText(s), skrov: Math.round(s.hp * 100) + '%', besattning: Math.round(s.besattning * 100) + '%' }; }),
    pramar: B.chator.filter(function (c) { return c.status === 'ok'; }).map(function (c) { return { x: r10(c.x), y: r10(c.y), skrov: Math.round(c.hp * 100) + '%' }; })
  };
};
AI.SYSTEM = [
  'You are chief of staff aboard the Tacuarí in the naval battle of Riachuelo on 11 June 1865. Commodore Meza (the player) steers the Tacuarí himself.',
  'Your task is to turn the commodore\'s orders, written in free English, into concrete orders for the other Paraguayan ships. The game carries out the orders with the ships\' own physics. You choose only behaviour, target and speed. Write the text fields in English.',
  'The map: x increases downstream (0 where the fleet came in, 2700 the lower edge). y increases towards the western bank. The eastern bank, with the Riachuelo stream, lies at y 50–200. The Brazilian ships lie at anchor by the western bank, x 1180–1800, y 780–840. An island lies at x 1680–2240, y 530–770. A sandbank lies at x 2140, y 262 near the eastern bank. Our shore troops with guns stand at x 2200 on the eastern bank. Our gun barges are anchored at x 880–1270, nearer the eastern bank. Course 0 means downstream and 90 towards the western bank.',
  'Permitted behaviours: bredsida (lay yourself abeam of the target and fire), ramma (drive the bow into the target), aentra (lay yourself alongside and board; works only against anchored or almost stationary ships), folj (follow the ship ahead in the line astern of the Tacuarí), skydda (stay by the gun barges and fire at whatever comes close), avstand (keep 450–550 metres and fire), retirera (go upstream and leave the battle), fritt (the captain chooses himself).',
  'The target is given as a Brazilian ship\'s id, or null. Speed is sakta, halv, full or null (the captain chooses).',
  'Reply ONLY with JSON, with no other text, in the format {"order":[{"skepp":"<id>","beteende":"<beteende>","mal":"<id eller null>","fart":"<fart eller null>"}],"svar":[{"skepp":"<id>","text":"<kort svar i rollen som fartygets kapten, högst 14 ord, gärna en spansk fras>"}],"kommentar":"<en kort mening till kommendören>"}.',
  'Give orders to all our ships that can still fight. Include 1 to 3 captains\' answers. If an order is impossible, do the best possible and explain it briefly in the comment. Never invent ships that are not in the situation.'
].join('\n');
AI.anvandare = function (B, text, forra) {
  return 'The commodore\'s orders: «' + (text || 'No particular orders. Fight wisely.') + '»\n' +
    (forra ? 'The orders from the previous round: ' + forra + '\n' : '') +
    'The situation right now (JSON): ' + JSON.stringify(AI.lage(B));
};
AI.tolka = function (text, B) {
  if (!text) throw new Error('empty reply');
  var a = text.indexOf('{'), b = text.lastIndexOf('}'); if (a < 0 || b < a) throw new Error('no JSON in the reply');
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
    return Promise.reject(new Error('No AI was found. In claude.ai no key is needed. Here you have to enter a key of your own.'));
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
    d.start().catch(function (e) { fel(e && e.code === 'not_granted' ? 'The microphone is not allowed.' : 'The microphone could not be started.'); });
    return { stopp: function () { d.stop().catch(function () {}); } };
  }
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { fel('Speech recognition is not available here. Use the microphone on the keyboard.'); return null; }
  var r = new SR(), text = ''; r.lang = 'en-GB'; r.interimResults = true; r.continuous = false;
  r.onresult = function (e) { var t = ''; for (var i = 0; i < e.results.length; i++) t += e.results[i][0].transcript; text = t; ombyt(t); };
  r.onerror = function (e) { fel('Speech recognition: ' + e.error); };
  r.onend = function () { klar(text); };
  try { r.start(); } catch (e) { fel('The microphone could not be started.'); return null; }
  return { stopp: function () { try { r.stop(); } catch (e) {} } };
};
})();
