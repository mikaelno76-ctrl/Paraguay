  var HJALTAR = [
    { key: 'bloom',    namn: 'Sargento «Bloom»',    bild: 'portraits/elite/bloom.jpg',    text: 'Herrero descomunal. Primero pega, nunca piensa.' },
    { key: 'gomez',    namn: 'Capitana Gómez',      bild: 'portraits/elite/gomez.jpg',    text: '«La Residente». Te insulta mientras te rompe la pierna.' },
    { key: 'villalba', namn: 'Cabo Villalba',       bild: 'portraits/elite/villalba.jpg', text: 'Pequeña, rápida y de lo más temible.' },
    { key: 'rojas',    namn: 'Teniente Rojas',      bild: 'portraits/elite/rojas.jpg',    text: 'Oficial. Leyó el reglamento. No le importa.' },
    { key: 'arandu',   namn: 'Payé Arandú',         bild: 'portraits/elite/arandu.jpg',   text: 'Payé con cuchillo. Los espíritus están de su lado.' },
    { key: 'takeda',   namn: '"Sensei" Takeda',     bild: 'portraits/takeda.jpg',         text: 'Samurái en el continente equivocado. Trae sake.' }
  ];
  var vald = { hjalte: 'bloom', bana: 'jungle' };

  function visa(id) {
    document.querySelectorAll('.skarm').forEach(function (s) { s.classList.toggle('syns', s.id === id); });
  }
  function ritaHjaltar() {
    var box = document.getElementById('hjaltar');
    box.innerHTML = HJALTAR.map(function (h) {
      return '<button class="hjalte' + (h.key === vald.hjalte ? ' vald' : '') + '" onclick="valjHjalte(\'' + h.key + '\')">' +
             '<img src="' + h.bild + '" alt="" onerror="this.style.visibility=\'hidden\'"><div><b>' + h.namn + '</b><span>' + h.text + '</span></div></button>';
    }).join('');
  }
  function valjHjalte(k) { vald.hjalte = k; ritaHjaltar(); }
  function valjBana(b) {
    vald.bana = b;
    document.getElementById('b-jungle').classList.toggle('vald', b === 'jungle');
    document.getElementById('b-pampas').classList.toggle('vald', b === 'pampas');
  }

  function helskarm() {
    var d = document.documentElement;
    var req = d.requestFullscreen || d.webkitRequestFullscreen;
    if (req && !document.fullscreenElement) {
      try {
        var p = req.call(d, { navigationUI: 'hide' });
        if (p && p.then) p.then(function () {
          if (screen.orientation && screen.orientation.lock) screen.orientation.lock('landscape').catch(function () {});
        }).catch(function () {});
      } catch (e) {}
    }
  }

  function kor() {
    var EM = window.EliteMelee;
    if (!document.getElementById('use3d').checked || !window.THREE) { EM.webglEnabled = false; EM.webglMode = 'classic2d'; }
    else { EM.webglEnabled = true; EM.webglMode = 'full3d'; }
    helskarm();
    visa('');
    Arkad.start(vald.hjalte, vald.bana);
  }

  Arkad.onMenu = function () { visa('s-val'); };
  Arkad.onVictory = function () {
    document.getElementById('seger-text').textContent = vald.bana === 'pampas'
      ? 'El Lobizón está vencido. La pampa es libre. Los gauchos se van a casa a llorar.'
      : 'El Pombero al fin tuvo su sake. Las catacumbas están en silencio. Casi.';
    visa('s-seger');
  };

  ritaHjaltar();
