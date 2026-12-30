/* Närstriden som vänskapsmatch (arkad_ovning.js). Bara på grenen utfylld-tutorial.

   Skaparens idé: resan till Chile slutar med att Bloom får möta en av presidentens vakter, så att spelaren
   har prövat närstriden innan den kommer i kriget. Samma stridskod och samma knappar som i arkaden, men
   det är en match mellan vänner: inget blod, inga röntgenbilder, inga avslutningar och inga vapen.
   Den som slår ut den andra har vunnit, och sedan räcker man varandra handen.

   Filen ändrar ingenting i den vanliga närstriden. Allt här gäller bara medan ArkadOvning.pa är sant:
     ArkadOvning.start(cfg, klar)   cfg = { motst, seger: [rubrik, rad], forlust: [rubrik, rad] }
     klar({ spelad: true, vann: true/false }) anropas ett par sekunder efter att matchen är avgjord. */
(function () {
'use strict';
var EM = window.EliteMelee, A = window.Arkad; if (!EM || !A || window.ArkadOvning) return;
var O = window.ArkadOvning = { pa: false, cfg: null, klar: null, res: null };
var css = document.createElement('style'); css.textContent = 'body.ark-ovning #ark-x{display:none!important}'; document.head.appendChild(css);

O.start = function (cfg, klar) {
  O.pa = true; O.cfg = cfg || {}; O.klar = klar || null; O.res = null; document.body.classList.add('ark-ovning');
  A.uppdrag = true; A.blandat = false; A.onVictory = null; A.onMenu = null;
  A.start('bloom', 'pampas');
  if (window.ArkadRoster) { ArkadRoster.tyst(); ArkadRoster.aktiv = false; }      // gatloppets repliker hör inte hemma i en vänskapsmatch
  EM._kneeFirstDone = true; EM._pendingCue = null; EM.gauntlet.soldierTarget = 99;
  if (EM.addLog) EM.addLog('Vänskapsmatch: den som ligger har förlorat.', '#ffd54f');
};
O.stopp = function () { O.pa = false; O.klar = null; document.body.classList.remove('ark-ovning'); };

// Motståndaren: en vakt i chilensk uniform, utan vapen
var origCreate = EM.createGauntletEnemy;
EM.createGauntletEnemy = function (stage) {
  if (!O.pa) return origCreate.apply(this, arguments);
  return { type: 'assassin', nation: 'chi', name: O.cfg.motst || 'Vakten', x: 640, y: 432, hp: 120, maxHp: 120, pose: 'idle', poseTimer: 0, aiCooldown: 0.8, facing: -1, injuries: this.freshInjuries() };
};
function avgjord(S, vann) {
  if (O.res) return; S._clearCombatState(); S.phase = 'over'; S.victory = vann; var t = (vann ? O.cfg.seger : O.cfg.forlust) || ['', ''];
  S.cinemaBanner = t[0]; S.cinemaSubBanner = t[1]; S.slowMoTimer = 0; if (S.updateTopBars) S.updateTopBars();
  O.res = { spelad: true, vann: vann };
  setTimeout(function () { if (!O.pa || !O.klar) return; var k = O.klar; O.klar = null; k(O.res); }, 2400);
}
// Ingen avslutning: den som är slagen ger sig
var origDizzy = EM.enterDizzy; EM.enterDizzy = function () { if (!O.pa) return origDizzy.apply(this, arguments); this.enemy.hp = 0; avgjord(this, true); };
var origDef = EM.heroDefeated; EM.heroDefeated = function () { if (!O.pa) return origDef.apply(this, arguments); this.hero.hp = 0; avgjord(this, false); };
// Inget blod och inget som knakar
var origGore = EM.spawnGore; EM.spawnGore = function () { if (!O.pa) return origGore.apply(this, arguments); };
var origCrunch = EM.playBoneCrunch; EM.playBoneCrunch = function () { if (!O.pa) return origCrunch.apply(this, arguments); if (this.playHollowKnock) this.playHollowKnock(false); };
var origSpeak = EM.speakLine; EM.speakLine = function () { if (!O.pa) return origSpeak && origSpeak.apply(this, arguments); };
function stada(S) {
  S.xrayTimer = 0; S.xrayTargetPart = null; S._pendingCue = null; S._kneeFirstDone = true;
  ['bloodParticles', 'bloodMist', 'boneParticles', 'severedLimbs', 'visceraChains', 'groundBlood', 'corpsePile', 'webglBloodDrops', 'webglBoneChunks'].forEach(function (k) { if (S[k] && S[k].length) S[k].length = 0; });
  [S.hero, S.enemy].forEach(function (e) { if (!e || !e.injuries) return; var f = S.freshInjuries(); f.bloodCoat = 0; for (var k in f) e.injuries[k] = f[k]; });
  if (S.hero) S.hero.rage = Math.min(S.hero.rage || 0, 90);      // raseriattacken hör till kriget
  if (S.gauntlet) { S.gauntlet.soldierTarget = 99; S.gauntlet.stage = 'soldiers'; }
  [S.webglHeroRig, S.webglEnemyRig].forEach(function (r) { if (r && r.userData && r.userData.weaponGroup) r.userData.weaponGroup.visible = false; });
}
var origUpd = EM.updateCombat; EM.updateCombat = function () { var r = origUpd.apply(this, arguments); if (!O.pa) return r; stada(this); return r; };
// Slutskärmen: matchens egna ord i stället för VICTORIA och DERROTA
O.rubrik = function () { return O.pa && O.res ? ((O.res.vann ? O.cfg.seger : O.cfg.forlust) || [''])[0] : null; };
})();
