/* Fälttåget – uppdraget Krutförrådet i Tuyutí (ft_krut.js). Tidspussel med ett enda skott.

   Först kikaren: klockan går runt, runt, och vakterna går sina ronder. Ingenting händer förrän spelaren
   säger till. Man kan stanna klockan och stega den fram och tillbaka. Sedan planen: var och en av de fyra
   får en väg och ett klockslag. Skuggorna på kartan visar var de skulle vara vid klockslaget man tittar på.
   Till sist rullar planen. Villalba ligger på höjden med en kula, om något går snett. Logiken: ft_krut_logik.js. */
(function () {
'use strict';
var FT = window.FT, Mo = FT.Mo, U = Mo.U, K = FT.Krut;
var FARG = { takeda: '#d9c27a', gomez: '#e8e2d2', rojas: '#c9744a', bloom: '#7fa0d8' }, VARV = 24;
function geo(M) { var r = Math.min((M.B - 16) / K.B, (M.H * (M.portratt ? 0.46 : 0.52) - 56) / K.H); return { r: r, x0: (M.B - r * K.B) / 2, y0: M.portratt ? Math.max(56, M.H * 0.12) : 56 }; }
function mitt(g, p) { return [g.x0 + (p[0] + 0.5) * g.r, g.y0 + (p[1] + 0.5) * g.r]; }
function mellan(a, b, f) { return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; }
function panel(M) {
  var S = M.s, f = K.FOLK[S.vem], v = S.plan[f.id], h;
  if (S.fas !== 'plan') { M.dom(''); return; }
  h = '<div class="sg-ruta" style="max-height:' + (M.portratt ? 50 : 44) + 'vh"><div class="sg-rad">Klockslag ' + S.klocka + ' · ' + (S.gar ? 'klockan går' : 'klockan står') + '</div>' +
    '<div class="mo-kn" style="margin:0 0 8px"><button class="mo-b liten" data-k="bak" aria-label="Ett klockslag bakåt">◀</button><button class="mo-b liten" data-k="paus">' + (S.gar ? 'Stanna klockan' : 'Låt klockan gå') + '</button><button class="mo-b liten" data-k="fram" aria-label="Ett klockslag framåt">▶</button></div>' +
    '<div class="mo-kn" style="margin:0 0 8px">' + K.FOLK.map(function (x, i) { return '<button class="mo-b liten' + (i === S.vem ? ' gron' : '') + '" data-k="vem" data-i="' + i + '">' + x.namn + '</button>'; }).join('') + '</div>' +
    '<div class="sg-text"><p style="margin-bottom:6px"><b style="color:' + FARG[f.id] + '">' + f.namn + '</b> ' + U.esc(f.gor) + '.' + (f.id === 'bloom' ? ' Han får inte vara framme före Takeda.' : '') + '</p></div>' +
    '<div class="sg-val">' + f.vagar.map(function (w, i) { return '<button class="mo-b' + (v.vag === i ? ' gron' : '') + '" data-k="vag" data-i="' + i + '">' + U.esc(w.namn) + '<small>' + (w.rutor.length - 1) + ' klockslag att gå</small></button>'; }).join('') + '</div>' +
    '<div class="mo-kn" style="align-items:center;margin:8px 0 0"><button class="mo-b liten" data-k="tid" data-d="-1" aria-label="Tidigare">−</button><span style="font-size:15.5px">Ger sig av vid klockslag <b>' + v.tid + '</b>, framme vid <b>' + K.framme(f, v) + '</b></span><button class="mo-b liten" data-k="tid" data-d="1" aria-label="Senare">+</button></div>' +
    '<div class="mo-kn" style="margin:10px 0 0"><button class="mo-b gron" data-k="kor" style="flex:1">Sätt igång planen</button></div></div>';
  M.dom(h);
}
function slut(M) {
  var S = M.s, r = S.res, namn = {}, rader = []; K.FOLK.forEach(function (f) { namn[f.id] = f.namn; });
  if (r.grad === 'lysande' || r.grad === 'seger') rader = ['Ingen såg någon. Bloom kommer ut ur förrådet gående, lugnt, med händerna i fickorna, och bakom honom fräser luntan.', 'Smällen hörs ända till Humaitá. När Barrios anfaller i gryningen står halva det allierade artilleriet utan krut.'];
  else if (r.grad === 'taktisk') rader = [r.sedda.length ? K.VAKTER[r.sedda[0].vakt].namn + ' fick syn på ' + namn[r.sedda[0].vem] + ' vid klockslag ' + r.sedda[0].t + '. Han hann öppna munnen. Sedan small det från höjden, en enda gång.' : !r.ordning ? 'Bloom var framme före Takeda. Vakten vid förrådet hann fram till klockrepet, och Villalba fick använda sin kula på repet.' : 'Det tog för lång tid. Månen kom fram, och Villalba fick skjuta den förste som vände sig om.', 'Förrådet går i luften, men skottet har väckt lägret, och ni får springa genom träsket med halva armén efter er.'];
  else rader = ['Det gick snett två gånger, och Villalba hade en kula. Larmklockan börjar ringa innan luntan är tänd.', (r.sedda[0] ? namn[r.sedda[0].vem] + ' blev sedd vid klockslag ' + r.sedda[0].t + (r.sedda[1] ? ', ' + namn[r.sedda[1].vem] + ' vid ' + r.sedda[1].t : '') + '. ' : '') + (!r.ordning ? 'Bloom var framme före Takeda. ' : '') + 'Ni kommer därifrån, men krutet står kvar.'];
  M.klar({ grad: r.grad, rubrik: 'Krutförrådet i Tuyutí', rader: rader, data: { skadad: r.sedda[0] ? r.sedda[0].vem : 'bloom', saker: r.grad === 'lysande' || r.grad === 'seger' ? ['stubin'] : [] } });
}
var DEF = {
  id: 'krut', titel: 'Krutförrådet i Tuyutí',
  intro: ['November 1867. I det allierade lägret vid Tuyutí står ett krutförråd. I natt ska det bort, innan Barrios anfaller i gryningen.', 'Fyra går in. Cabo Villalba ligger på höjden med geväret, och hon har en enda kula som inte väcker hela lägret.', 'Ingenting sätter igång förrän du säger till. Titta så länge du vill.'],
  hjalp: ['Vakterna går samma rond om och om igen. Stanna klockan och stega med pilarna.', 'Välj en person, en väg och ett klockslag. Den ljusa skuggan visar var hon är vid klockslaget du tittar på.', 'Den som står i rutan bredvid en vakt blir sedd, också snett. Den som väntar i vassen eller är framme syns inte.', 'Takeda måste skära av klockrepet innan Bloom är framme vid förrådet.', 'Ett misstag klarar Villalba. Två gör hon inte.'],
  init: function (M) {
    var S = M.s = { fas: 'plan', klocka: 0, del: 0, gar: true, vem: 0, plan: {}, kikare: Mo.harSak(M.krig, 'kikare') };
    K.FAS = K.FASER[Math.floor(M.rnd() * K.FASER.length) % K.FASER.length]; if (M.test) K.FAS = K.FASER[0];
    K.FOLK.forEach(function (f) { S.plan[f.id] = { vag: 0, tid: 3 }; });
    if (!M.under._krut) { M.under._krut = true; M.under.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-k]'), S = M.s; if (!b || M.paus || S.fas !== 'plan') return; var k = b.getAttribute('data-k'), f = K.FOLK[S.vem]; M.ljud.start(); M.ljud.klick();
      if (k === 'paus') S.gar = !S.gar; else if (k === 'bak') { S.gar = false; S.klocka = (S.klocka + VARV - 1) % VARV; S.del = 0; } else if (k === 'fram') { S.gar = false; S.klocka = (S.klocka + 1) % VARV; S.del = 0; }
      else if (k === 'vem') S.vem = +b.getAttribute('data-i'); else if (k === 'vag') S.plan[f.id].vag = +b.getAttribute('data-i');
      else if (k === 'tid') S.plan[f.id].tid = U.klam(S.plan[f.id].tid + +b.getAttribute('data-d'), 0, K.SENAST);
      else if (k === 'kor') { S.fas = 'kor'; S.klocka = 0; S.del = 0; S.res = K.kor(S.plan); S.hant = 0; S.fallna = {}; }
      panel(M);
    }); }
    M.dom('');
  },
  borja: function (M) { panel(M); },
  steg: function (M, dt) {
    var S = M.s;
    if (S.fas === 'plan') { if (S.gar) { S.del += dt / 0.9; if (S.del >= 1) { S.del = 0; S.klocka = (S.klocka + 1) % VARV; var e = M.under.querySelector('.sg-rad'); if (e) e.textContent = 'Klockslag ' + S.klocka + ' · klockan går'; } } return; }
    if (S.small) { S.small += dt; if (S.small > 2.6) slut(M); return; }
    S.del += dt / (Mo.lugnt() ? 0.05 : 0.5);
    if (S.del >= 1) {
      S.del = 0; S.klocka++; var r = S.res;
      r.sedda.forEach(function (x, i) { if (x.t === S.klocka && i >= S.hant) { S.hant = i + 1; if (i === 0) { S.fallna[x.vakt] = S.klocka; S.blixt = 0.5; M.ljud.brus(0.25, 1800, 0.8, 0.3); M.ljud.ton(160, 60, 0.3, 'sine', 0.3); M.toast('Villalba skjuter. Det var den enda kulan.', 2.4); } else { S.larm = true; M.toast('Larmklockan ringer.', 2.4); } } });
      if (S.larm && S.klocka % 1 === 0) M.ljud.ton(1320, 1300, 0.3, 'triangle', 0.12);
      if (S.klocka >= r.tid + 1 || (S.larm && S.klocka >= r.sedda[1].t + 2)) { if (r.grad !== 'nederlag') { S.small = 0.001; M.ljud.kanon(1.5); M.ljud.kanon(1.2, 0.2); M.ljud.fjarran(1); } else slut(M); }
    }
    if (S.blixt) S.blixt = Math.max(0, S.blixt - dt);
  },
  rita: function (M, c) {
    var S = M.s, g = geo(M), r = g.r, t = S.klocka, f = S.del, i, x, y;
    c.fillStyle = '#0b100c'; c.fillRect(0, 0, M.B, M.H);
    // marken, vassen i väster, diket i norr
    c.fillStyle = '#1a2416'; c.fillRect(g.x0, g.y0, r * K.B, r * K.H);
    c.fillStyle = '#243222'; c.fillRect(g.x0, g.y0, r * K.B, r); c.fillStyle = '#20301f'; c.fillRect(g.x0, g.y0 + r * 5, r * K.B, r);
    c.strokeStyle = 'rgba(160,190,120,0.4)'; c.lineWidth = 1.2; for (i = 0; i < 26; i++) { x = g.x0 + ((i * 37) % 100) / 100 * r * 0.7; y = g.y0 + ((i * 53) % 100) / 100 * r * K.H; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 2, y - r * 0.3); c.stroke(); }
    c.strokeStyle = 'rgba(255,255,255,0.06)'; c.lineWidth = 1; for (i = 0; i <= K.B; i++) { c.beginPath(); c.moveTo(g.x0 + i * r, g.y0); c.lineTo(g.x0 + i * r, g.y0 + r * K.H); c.stroke(); } for (i = 0; i <= K.H; i++) { c.beginPath(); c.moveTo(g.x0, g.y0 + i * r); c.lineTo(g.x0 + r * K.B, g.y0 + i * r); c.stroke(); }
    // tält, vagnar och målen
    [[3, 2], [4, 2], [5, 2]].forEach(function (p) { var m = mitt(g, p); c.fillStyle = '#b9ad8c'; c.beginPath(); c.moveTo(m[0] - r * 0.36, m[1] + r * 0.28); c.lineTo(m[0], m[1] - r * 0.3); c.lineTo(m[0] + r * 0.36, m[1] + r * 0.28); c.closePath(); c.fill(); });
    var mal = { klockrepet: [6, 0], hästarna: [6, 5], grinden: [9, 0], krutförrådet: [9, 3] };
    Object.keys(mal).forEach(function (n) { var m = mitt(g, mal[n]); c.strokeStyle = '#f0d48a'; c.lineWidth = 1.6; c.setLineDash([4, 3]); c.strokeRect(m[0] - r * 0.42, m[1] - r * 0.42, r * 0.84, r * 0.84); c.setLineDash([]); c.fillStyle = '#f0d48a'; c.font = Math.max(9.5, r * 0.25) + 'px Georgia, serif'; c.textAlign = n === 'krutförrådet' || n === 'grinden' ? 'right' : 'center'; c.fillText(n, n === 'krutförrådet' || n === 'grinden' ? m[0] + r * 0.45 : m[0], m[1] + (mal[n][1] === 0 ? -r * 0.5 : r * 0.72)); });
    var mk = mitt(g, [9, 3]); c.fillStyle = '#4a3a22'; c.fillRect(mk[0] - r * 0.3, mk[1] - r * 0.24, r * 0.6, r * 0.5); c.fillStyle = '#2a2014'; c.beginPath(); c.moveTo(mk[0] - r * 0.36, mk[1] - r * 0.24); c.lineTo(mk[0], mk[1] - r * 0.44); c.lineTo(mk[0] + r * 0.36, mk[1] - r * 0.24); c.closePath(); c.fill();
    // vägarna för den som är vald (planen), eller allas valda vägar (när planen rullar)
    K.FOLK.forEach(function (p, pi) {
      var val = S.plan[p.id], visa = S.fas === 'kor' || pi === S.vem;
      if (!visa) return;
      p.vagar.forEach(function (w, wi) { if (S.fas === 'kor' && wi !== val.vag) return; c.strokeStyle = FARG[p.id]; c.globalAlpha = wi === val.vag ? 0.85 : 0.3; c.lineWidth = wi === val.vag ? 2.4 : 1.6; c.setLineDash(wi === val.vag ? [] : [3, 5]); c.beginPath(); w.rutor.forEach(function (q, k) { var m = mitt(g, q); if (k) c.lineTo(m[0], m[1]); else c.moveTo(m[0], m[1]); }); c.stroke(); c.setLineDash([]); c.globalAlpha = 1; });
    });
    // vakterna, med lyktsken; kikaren visar också vad de ser
    K.VAKTER.forEach(function (v, vi) {
      var fallen = S.fallna && S.fallna[vi] != null, tt = fallen ? S.fallna[vi] : t, m = fallen ? mitt(g, K.vakt(vi, tt)) : mellan(mitt(g, K.vakt(vi, t)), mitt(g, K.vakt(vi, t + 1)), f);
      if (!fallen) { if (S.kikare && S.fas === 'plan') { c.fillStyle = 'rgba(255,120,80,0.13)'; c.fillRect(m[0] - r * 1.5, m[1] - r * 1.5, r * 3, r * 3); } U.glod(c, m[0], m[1], r * 1.45, '255,190,110', 0.3); }
      c.fillStyle = fallen ? '#4a3030' : '#b8402e'; c.beginPath(); c.arc(m[0], m[1], r * 0.24, 0, 6.3); c.fill(); c.fillStyle = '#1a1a22'; c.fillRect(m[0] - r * 0.2, m[1] - r * 0.3, r * 0.4, r * 0.12);
      if (S.fas === 'plan' && !S.gar) { var n = mitt(g, K.vakt(vi, t + 1)); c.strokeStyle = 'rgba(255,160,120,0.7)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(m[0], m[1]); c.lineTo(n[0], n[1]); c.stroke(); }
    });
    // de fyra
    K.FOLK.forEach(function (p, pi) {
      var val = S.plan[p.id], a = K.plats(p, val, t), b = K.plats(p, val, t + 1), rr = p.vagar[val.vag].rutor, m, alfa = 1;
      if (!a) { var framme = t >= K.framme(p, val); m = mitt(g, framme ? rr[rr.length - 1] : rr[0]); alfa = framme ? 0.9 : 0.4; if (b && !framme) m = mellan(m, mitt(g, b), 0); }
      else m = mellan(mitt(g, a), mitt(g, b || rr[rr.length - 1]), f);
      if (S.fas === 'plan' && pi !== S.vem) alfa *= 0.55;
      c.globalAlpha = alfa; c.fillStyle = FARG[p.id]; c.beginPath(); c.arc(m[0], m[1], r * 0.22, 0, 6.3); c.fill(); c.fillStyle = '#16120c'; c.font = 'bold ' + Math.max(10, r * 0.3) + 'px Georgia, serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(p.namn.charAt(0), m[0], m[1] + 1); c.textBaseline = 'alphabetic'; c.globalAlpha = 1;
    });
    if (S.blixt) { c.fillStyle = 'rgba(255,240,210,' + S.blixt * 0.5 + ')'; c.fillRect(0, 0, M.B, M.H); }
    if (S.small) { var e = S.small; U.glod(c, mk[0], mk[1], r * (1 + e * 5), '255,220,150', U.klam(1.2 - e * 0.4, 0, 1)); c.fillStyle = 'rgba(255,240,210,' + U.klam(0.7 - e * 0.5, 0, 0.7) + ')'; c.fillRect(0, 0, M.B, M.H); }
    M.status(S.fas === 'kor' ? 'Klockslag ' + t + (S.larm ? ' · LARM' : '') : 'Kikaren: titta, och bestäm sedan');
  }
};
Mo.spel.krut = function (opt) { return Mo.scen(DEF, opt); };
})();
