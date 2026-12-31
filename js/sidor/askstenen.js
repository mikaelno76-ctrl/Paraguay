(function start() {
  var m = /[?&]fran=(\w+)/.exec(location.search);
  AV.starta({ fristaende: true, fran: m && AV.ORDNING.indexOf(m[1]) >= 0 ? m[1] : null, klar: function (res) { AV.resultat = res; if (!AV.TEST) { if (res === null) location.href = 'falttag.html'; else start(); } } });
})();
