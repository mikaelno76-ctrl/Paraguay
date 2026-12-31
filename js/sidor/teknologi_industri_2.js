// Pulsen: vad man forskar i och bygger säger mycket om vad man vill
PulsenUI.koppla({
  researchTech: function (tk) { var t = window.DataTeknologi && DataTeknologi.catalog[tk]; if (t) Pulsen.teknologi(t.category); },
  upgradeBuilding: function (k, kategori) { Pulsen.byggnad(kategori); }
}, { andring: true });
PulsenUI.tillampa(renderAll);
