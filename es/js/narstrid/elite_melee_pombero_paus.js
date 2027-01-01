// === EL POMBEROS RÖKPAUS OCH TAL-VÄNTAN (elite_melee_pombero_paus.js) ===
// Laddas efter elite_melee_villalba.js.
//  1. Undertextrader 28–34: pausens repliker (reser sig, Kuba-cigarren, livets mening, "inte ens ett tack",
//     tillbaka till arbetet) och de två absurda fynden (strumpan och gummiankan).
//  2. Tal-väntan: i arkaden väntar scenens klocka in en replik som fortfarande spelas, så att bilden och rösten
//     håller ihop även när en inspelad replik är längre än pausen mellan två händelser.

window.EliteMelee = window.EliteMelee || {};

(function () {
    'use strict';
    const EM = window.EliteMelee;
    if (!EM.startPomberoCanaSearchCutscene) return;

    const LINES = {
        28: { g: '"¡Ay, che espalda! Mbohapy sa ary aiko ko\'ápe, ha ndaipóri mba\'eve."', e: '"¡Ay, mi espalda! Trescientos años agachado acá abajo, ¡y nada de nada!"', s: '¡Ay, mi espalda! Trescientos años acá agachado, ¡y nada de nada!' },
        29: { g: '"Ko puro ou Cubagui, nde mboriahu. Ndereikuaái ni mba\'e iporãva."', e: '"Este puro viene de Cuba, pobre diablo. No sabrías distinguirlo de una colilla."', s: 'Este puro viene de Cuba, pobre diablo. No sabrías distinguirlo de una colilla.' },
        30: { g: '"Tekove... ñande jaheka, jaheka, jaheka. Ha jahupyty vove, ¡ndaipóri mba\'eve ipype!"', e: '"La vida... buscamos, buscamos y buscamos. Y cuando por fin lo encontramos, ¡no hay nada adentro!"', s: 'La vida... buscamos, buscamos y buscamos. Y cuando por fin lo encontramos, ¡no hay nada adentro!' },
        31: { g: '"Ha nde, añamemby... reñeno ha reñemano. ¡Ni aguyje ndereje\'ói!"', e: '"Y vos, hijo de puta... ahí tirado, muerto. ¡Ni las gracias me das!"', s: 'Y vos, hijo de puta... ahí tirado, muerto. ¡Ni las gracias me das!' },
        32: { g: '"Péina... ñamba\'apo jey. Ky\'a tembiapo, ha katu ndaipóri ambue."', e: '"Bueno... a trabajar de nuevo. Trabajo sucio, pero no hay otro que lo haga."', s: 'Bueno... a trabajar de nuevo. Trabajo sucio, pero no hay otro que lo haga.' },
        33: { g: '"¿Peteĩ calcetín? ¿Peteĩ añoite? ¿Moõpa oĩ pe ambue, nde ky\'a?"', e: '"¿Un calcetín? ¿Uno solo? ¿Dónde está el otro, sucio de mierda?"', s: '¿Un calcetín? ¿Uno solo? ¿Dónde está el otro, sucio de mierda?' },
        34: { g: '"Peteĩ pato sa\'yju... ipu \'pip, pip\'. Nañeporandúi mba\'eve."', e: '"Un patito amarillo... hace «pip, pip». No pregunto nada."', s: 'Un patito amarillo... hace «pip, pip». No pregunto nada.' }
    };
    const base = (EM.pomberoLinesData || []).slice(0);
    while (base.length < 28) base.push({ g: '', e: '', s: '' });
    Object.keys(LINES).forEach(k => { base[+k] = LINES[k]; });
    EM.pomberoLinesData = base;

    // Tal-väntan (bara i arkaden, där rösterna är riktiga): scenens klocka stannar strax före nästa händelse
    // så länge en karaktär fortfarande pratar. Allt annat (rök, fallande föremål, rörelser) går på som vanligt.
    const origUpdate = EM.updatePomberoCanaSearch;
    EM.updatePomberoCanaSearch = function (rawDt) {
        const R = window.ArkadRoster;
        const ev = this._pomberoEv;
        if (R && R.aktiv && R.karaktarPratarSedan && ev && this.pomberoSearchStep < ev.length && this._pomb) {
            const nextT = ev[this.pomberoSearchStep].t;
            if (this.pomberoSearchTimer + rawDt >= nextT && R.karaktarPratarSedan(0)) {
                this._talHall = (this._talHall || 0) + rawDt;
                if (this._talHall < 14) this.pomberoSearchTimer = nextT - rawDt - 0.0005;   // vänta (max 14 s, ifall något hänger sig)
            } else this._talHall = 0;
        } else this._talHall = 0;
        return origUpdate.apply(this, arguments);
    };
})();
