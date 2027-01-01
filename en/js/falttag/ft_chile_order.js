/* Fälttåget – rådgivaren i Chile: att skriva en order (ft_chile_order.js).
   En del av resan till Chile (ft_chile.js). Presidentens sekreterare tar spelaren åt sidan och förklarar
   vad en order måste innehålla, och sedan får spelaren skriva två: en lapp till ett sändebud och en order
   till en officer. Fyra led ska stå i varje. De led som saknas fyller mottagaren i själv, och det hörs
   i hans rapport. En AI avgör vilka led som finns när en sådan är tillgänglig (FT.Hjarna), annars nyckelord.
   Texterna ligger i ft_chile_manus.js (C.ORDER). Logiken (O.tolka, O.utfall) går att köra i Node. */
(function (rot) {
'use strict';
var FT = rot.FT = rot.FT || {}, O = FT.ChileOrder = {};
function C() { return FT.CHILE.ORDER; }
// Nyckelord för varje led. De är frikostiga: övningen ska belöna den som har tänkt på saken, inte den som stavar rätt.
O.ORD = {
  dipl: {
    mal: /ta reda på|fråga|få veta|hör efter|ta upp|vad (de|han|peru|konsuln)[a-zåäö ]* (vill|kan|behöver|erbjuder|ger|önskar)|stöd|allians|förbund|vänskap|avtal|gevär|handel|förhandla om|uppnå|syftet|målet/,
    ton: /vänlig|artig|hövlig|lugn|varm|respekt|ödmjuk|lyssna|försiktig|rak\b|bestämd|vördnad|tonen|ton\b|belevad|tålmodig|korrekt/,
    grans: /lova (inget|ingenting|inte|aldrig)|inga löften|inte lova|utan att lova|får (du )?inte|högst\b|inga (pengar|trupper|soldater|vapen|män)|inget bindande|ge inte|avslöja inte|säg inte|nämn inte|skriv inte under|gå inte med på/,
    fel: /\bom (han|de|konsuln|peruanen|det|du|någon)\b|\bfrågar han\b|\bkräver han\b|annars|kom tillbaka|rapportera|gå därifrån|avbryt|framför(a)? frågan|skicka bud|hänvisa|vet du inte/
  },
  strid: {
    mal: /kanon|flagga|kullen|\bta\b|anfall|\bfall\b|flankera|skydda|\bhåll\b|fördröj|artilleri|batteri|bind|stör|spärra|jaga/,
    'var': /vänster|höger|\brunt\b|bakom|åsen|sänkan|kullens|flanken|i ryggen|bakifrån|skogen|vägen|krönet|norr|söder|öster|väster/,
    nar: /\bnär\b|signal|trumpet|genast|vänta|så snart|\bförst\b|efter att|klockan|stötar|tecken|\btills\b|samtidigt/,
    fel: /\bom (de|fienden|kanonerna|det|ni|du|infanteriet)\b|\bvänder de\b|annars|dra (dig|er) tillbaka|retirera|\bvik\b|gå tillbaka|samlas|skicka bud|rapportera|bryt/
  }
};
// Samma nyckelord på spanska. Texten läses utan accenter.
O.ORD_ES = {
  dipl: {
    mal: /averigu|pregunt|entera|sepa que|saber que|(que|lo que) (quiere|quieren|puede|pueden|necesita|necesitan|ofrece|ofrecen|busca|buscan)|apoyo|alianza|amistad|tratado|acuerdo|fusil|armas|comercio|negoci|lograr|objetivo|consig/,
    ton: /amable|cortes|educad|tranquil|calma|calid|respet|humild|escuch|prudent|cuidad|firme|sincer|franc|tono|pacien|correct|suave/,
    grans: /(no|nunca|nada|sin) .{0,14}promet|promet\w* nada|ninguna promesa|no (puede|debe|le|les) |ni (tropas|dinero|soldados|armas|hombres|plata)|(ningun|ninguna|sin) (dinero|tropa|soldado|arma|hombre)|no (revel|dig|mencion|firm|acept|cuent|ofrezc|comprom)|como maximo|a lo sumo/,
    fel: /\bsi (el|ella|le|les|lo|no|pregunt|pide|exig|dice|insist|quier|algo|alguien|se )|de lo contrario|si no|vuelv|regres|inform|retire|transmit|consult|mande aviso|avis/
  },
  strid: {
    mal: /canon|bandera|loma|cerro|\btom(e|a|ar|en)\b|ataqu|atac|carg(a|ue)|flanque|proteg|\bsosten|retras|artiller|bateria|bloque|cort(a|e)|persig|captur/,
    'var': /izquierd|derech|rode|detras|por atras|hondonada|flanco|espalda|monte|camino|cresta|norte|\bsur\b|\beste\b|oeste|costado|falda/,
    nar: /cuando|senal|corneta|clarin|trompeta|de inmediato|enseguida|inmediatamente|esper|en cuanto|apenas|despues de|primero|hasta que|al mismo tiempo|toque|a las \w+/,
    fel: /\bsi (el|la|los|las|lo|le|se|no|vuelv|vira|gira|dispar|algo|fall|encuentr|hay)|de lo contrario|si no\b|repliegu|replegu|retir|retroced|vuelv\w* (atras|detras)|reagrup|reun|mand\w* aviso|inform|avis/
  }
};
// Och på engelska
O.ORD_EN = {
  dipl: {
    mal: /find out|ask (him|them|what|about|whether|if)|learn what|sound (him|them) out|raise the|what (they|he|peru|the consul)[a-z ]* (wants?|can|needs?|offers?|gives?|wish(es)?)|support|alliance|friendship|treaty|agreement|rifles?|\barms\b|trade|negotiat|achieve|the aim|the purpose|the goal|objective/,
    ton: /friendly|polite|courte|civil|calm|warm|respect|humbl|listen|careful|cautious|straight|frank|firm|deferen|the tone|\btone\b|well-mannered|patient|correct|gentle|tact/,
    grans: /promise (nothing|no |not)|no promises|(do|must|may|shall|should|can|will) ?(not|n't) promise|without promising|never promise|you (may|must|shall|can) ?not|must not|at most|no more than|no (money|troops|soldiers|weapons|arms|men)|nothing binding|(do not|don't|never) (give|reveal|say|mention|sign|agree|tell|offer|commit)/,
    fel: /\bif (he|she|they|the consul|the peruvian|it|you|anyone|someone|asked)\b|should he|\bhe asks\b|\bhe demands\b|otherwise|come back|return|report|walk away|leave the|break off|pass the question|refer|send word|consult|you do not know|you don't know/
  },
  strid: {
    mal: /\bguns?\b|cannon|flag|the hill|\btake\b|attack|assault|flank|protect|cover|\bhold\b|delay|artillery|battery|\bpin\b|harass|block|pursue|capture|seize|storm/,
    'var': /left|right|\bround\b|around|behind|the ridge|the hollow|the dip|the flank|in the rear|from the rear|the wood|the forest|the road|the crest|north|south|east|west|the slope/,
    nar: /\bwhen\b|signal|trumpet|bugle|at once|immediately|\bwait|as soon as|\bfirst\b|after |o'clock|blasts?|\bsign\b|\buntil\b|at the same time|on my (word|order)|\bonce\b/,
    fel: /\bif (they|the enemy|the guns|it|you|the infantry|he|that|things)\b|should (they|the)|if they turn|otherwise|fall back|withdraw|retreat|retire|go back|pull back|rally|regroup|send word|report|break off/
  }
};
// Vilka led som står i texten: { mal: true, … }
O.tolka = function (text, ovn) {
  var es = rot.SPRAK === 'es', t = String(text || '').toLowerCase().replace(/\u2019/g, "'"), ut = {}, R = (es ? O.ORD_ES : rot.SPRAK === 'en' ? O.ORD_EN : O.ORD)[ovn]; if (es) t = t.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); C()[ovn].led.forEach(function (l) { ut[l] = t.length > 3 && R[l].test(t); }); return ut;
};
// Ett svar från en AI: { mal: true, ton: false, … }. Bara de led som hör till övningen räknas.
O.fran = function (j, ovn) { var ut = {}; C()[ovn].led.forEach(function (l) { ut[l] = !!(j && (j[l] === true || j[l] === 'ja')); }); return ut; };
// Mottagarens rapport, rådgivarens dom och vad som fattades
O.utfall = function (ovn, har) {
  var X = C()[ovn], n = 0, rader = [], saknas = [];
  X.led.forEach(function (l) { if (har[l]) { n++; rader.push(X.ja[l]); } else { rader.push(X.nej[l]); saknas.push(X.namn[l]); } });
  return { n: n, rader: rader, dom: X.dom[n === X.led.length ? 2 : n >= 2 ? 1 : 0], saknas: saknas };
};
O.aiSystem = function (ovn) {
  var X = C()[ovn];
  return 'You are assessing an order that a commander in the year 1864 has written to ' + X.vem + '. Decide for each of four elements whether it really is in the order, explicitly enough for a sensible man who has never met the sender to know what he is to do. Be strict but fair: an element counts only if it is stated, not if it can be guessed.\n' +
    'The elements: ' + X.led.map(function (l) { return '"' + l + '" = ' + X.namn[l]; }).join('; ') + '.\n' +
    'Reply with JSON only: {' + X.led.map(function (l) { return '"' + l + '":true'; }).join(',') + '} with true or false for each element.';
};

// ── skärmen ──
// opt.fran: hoppa över de första raderna i inledningen, när de redan har sagts i inbjudan (ft_chile.js)
O.oppna = function (klar, opt) {
  var Mo = FT.Mo, U = Mo.U, H = FT.Hjarna, M = FT.CHILE, e = U.esc, fran = (opt && opt.fran) || 0, steg = 0, res = { dipl: null, strid: null }, sista = {}, vantar = false, rost = null, B;
  if (!document.getElementById('co-stil')) { var s = document.createElement('style'); s.id = 'co-stil';
    s.textContent = '.co{max-width:640px;margin:0 auto;padding:6px 4px 30px}.co p{margin:9px 0;line-height:1.45;font-size:17px}.co p.rost{color:#f0d48a;font-style:italic}.co p.rep{color:#e9e4d2;font-style:italic;border-left:3px solid #6b5330;padding-left:10px}.co h2{font-weight:normal;color:#f0d48a;font-size:21px;margin:4px 0 8px}' +
      '.co textarea{width:100%;box-sizing:border-box;min-height:120px;border-radius:8px;border:1px solid #6b5330;background:#17130c;color:#f2ead4;font:16.5px/1.4 Georgia,serif;padding:10px;margin-top:6px}.co .co-led{margin:10px 0;padding:8px 12px;border-radius:8px;background:rgba(0,0,0,.25);font-size:15.5px;line-height:1.4}.co .co-led b{font-weight:normal;color:#f0d48a}.co .ja{color:#a9d6a0}.co .nej{color:#e6a08a}';
    document.head.appendChild(s); }
  function stycken(l, klass) { return l.map(function (x) { var v = M.vem(x); return '<p class="' + (klass || (v === 'berattare' ? '' : 'rost')) + '">' + e(M.ren(x)) + '</p>'; }).join(''); }
  function las(l) { if (Mo.lasFlera) Mo.lasFlera(l.map(M.ren)); }
  function sluta(r) { if (rost) { try { rost.stopp(); } catch (x) {} } B.stang(); klar(r); }
  function visa() {
    var X, h, ovn = steg === 1 || steg === 2 ? 'dipl' : 'strid';
    if (steg === 0) { h = '<h2>The adviser</h2>' + stycken(C().intro.slice(fran)) + '<div class="mo-kn"><button class="mo-b gron" data-a="fram">Try it with an envoy ›</button></div>'; las(C().intro.slice(fran)); }
    else if (steg === 1 || steg === 3) {
      X = C()[ovn]; h = '<h2>' + e(X.rubrik) + '</h2>' + stycken(X.lage) + '<p>' + e(X.uppgift) + '</p><textarea id="co-text" maxlength="600" placeholder="' + e(X.plats) + '">' + e(sista[ovn] || '') + '</textarea>' +
        '<div class="mo-kn">' + (H && H.kanRost && H.kanRost() ? '<button class="mo-b liten" data-a="mik">🎤 Dictate</button>' : '') + '<button class="mo-b gron" data-a="skicka">' + (ovn === 'dipl' ? 'Give the note to Rojas ›' : 'Send the rider ›') + '</button></div><div id="co-status" class="mo-liten" aria-live="polite"></div>' +
        '<p class="mo-liten" style="margin-top:14px">Or take a ready-made one, and see what happens:</p><div class="mo-kn">' + X.fardiga.map(function (f, i) { return '<button class="mo-b liten" data-a="fardig" data-i="' + i + '">' + e(f[0]) + '</button>'; }).join('') + '</div>';
      if (!sista[ovn + '_last']) { sista[ovn + '_last'] = 1; las(X.lage); }
    } else if (steg === 2 || steg === 4) {
      X = C()[ovn]; var u = res[ovn];
      h = '<h2>' + (ovn === 'dipl' ? 'Rojas comes back' : 'Captain Urrutia reports') + '</h2><div class="co-led"><b>What you wrote:</b> ' + e(sista[ovn]) + '</div>' + stycken(u.rader, 'rep') + stycken([u.dom]) +
        '<div class="co-led">' + X.led.map(function (l) { return '<div class="' + (u.har[l] ? 'ja' : 'nej') + '">' + (u.har[l] ? '✓' : '✗') + ' ' + e(X.namn[l].charAt(0).toUpperCase() + X.namn[l].slice(1)) + '</div>'; }).join('') + '</div>' +
        '<div class="mo-kn">' + (u.n < X.led.length ? '<button class="mo-b" data-a="om">Rewrite it</button>' : '') + '<button class="mo-b gron" data-a="fram">' + (ovn === 'dipl' ? 'On to the order in the field ›' : 'On ›') + '</button></div>';
      las(u.rader.concat([u.dom]));
    } else { h = '<h2>The adviser</h2>' + stycken(C().slut) + '<div class="mo-kn"><button class="mo-b gron" data-a="klar">To Playa Ancha ›</button></div>'; las(C().slut); }
    B.inne.innerHTML = '<div class="co">' + h + '</div>'; B.inne.scrollTop = 0;
  }
  function avgor(ovn, text) {
    text = String(text || '').trim(); var st = B.inne.querySelector('#co-status'); if (!text) { if (st) st.textContent = 'Write something first, or take a ready-made one.'; return; } if (vantar) return;
    sista[ovn] = text;
    function klart(har) { vantar = false; var u = O.utfall(ovn, har); u.har = har; if (!res[ovn] || u.n > res[ovn].basta) u.basta = u.n; else u.basta = res[ovn].basta; res[ovn] = u; steg = ovn === 'dipl' ? 2 : 4; visa(); }
    if (H && H.finns && H.finns()) { vantar = true; if (st) st.textContent = ovn === 'dipl' ? 'Rojas walks down towards the harbour …' : 'The rider disappears behind the ridge …';
      H.fraga(O.aiSystem(ovn), [{ role: 'user', content: 'The order:\n<<<\n' + text.slice(0, 600) + '\n>>>' }], { tier: 'default', max: 200 }).then(function (t) { klart(O.fran(H.json(t), ovn)); }).catch(function () { klart(O.tolka(text, ovn)); }); }
    else klart(O.tolka(text, ovn));
  }
  B = Mo.blad('The journey to Chile · The adviser', { lamna: function () { sluta(null); } });
  B.inne.addEventListener('click', function (ev) {
    var b = ev.target.closest('button[data-a]'); if (!b) return; var a = b.getAttribute('data-a'), ovn = steg <= 2 ? 'dipl' : 'strid', ta = B.inne.querySelector('#co-text'); B.ljud.start(); B.ljud.klick();
    if (a === 'fram') { steg++; visa(); }
    else if (a === 'om') { steg--; visa(); }
    else if (a === 'skicka') avgor(ovn, ta.value);
    else if (a === 'fardig') { ta.value = C()[ovn].fardiga[+b.getAttribute('data-i')][1]; avgor(ovn, ta.value); }
    else if (a === 'mik') { if (rost) { rost.stopp(); return; } var bas = ta.value ? ta.value + ' ' : ''; b.textContent = '⏹ Done'; rost = H.rost(function (t) { ta.value = bas + t; }, function () { rost = null; b.textContent = '🎤 Dictate'; }, function (f) { rost = null; b.textContent = '🎤 Dictate'; var st = B.inne.querySelector('#co-status'); if (st) st.textContent = f; }); }
    else if (a === 'klar') sluta({ dipl: res.dipl ? res.dipl.basta : 0, strid: res.strid ? res.strid.basta : 0 });
  });
  visa();
  return B;
};
if (typeof module !== 'undefined' && module.exports) module.exports = O;
})(typeof window !== 'undefined' ? window : globalThis);
