// Pulsen: krigets val på storkartan, utfall från besökare, och besök när en ny månad börjar
PulsenUI.koppla({ launchInvasion: 'invasion', fortifyProvince: 'befasta', reinforceProvince: 'forstarka' }, { andring: true });
PulsenUI.koppla({ advanceTurn: function () { Pulsen.steg(PulsenUI.manad()); setTimeout(function () { PulsenUI.kanske({ uppdatera: renderAll }); }, 400); } });
PulsenUI.tillampa(renderAll);
