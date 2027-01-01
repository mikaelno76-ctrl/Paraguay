// Pulsen: diplomatins val och tiden man lägger vid förhandlingsbordet
PulsenUI.koppla({ openNegotiation: { signal: 'samtal', alltid: true }, negotiateChoice: 'samtal_val', sendYerbaGift: 'gava', sendGoldEnvoy: 'gava', signTreaty: 'fordrag',
  exportYerbaForGold: 'handel', buyWeapons: 'vapenkop', smuggleWeapons: 'vapenkop', tickleUrquiza: 'urquiza', triggerUrquizaRevolt: 'uppror', launchEliteMission: 'stammar' }, { andring: true });
PulsenUI.tillampa(renderAllTabs);
(function () { var n = 0, t = setInterval(function () { if (document.visibilityState === 'visible' && window.Pulsen) { Pulsen.signal('dipl_tid'); if (++n >= 4) clearInterval(t); } }, 40000); })();
