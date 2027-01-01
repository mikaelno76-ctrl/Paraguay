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
        28: { g: '"¡Ay, che espalda! Mbohapy sa ary aiko ko\'ápe, ha ndaipóri mba\'eve."', e: '"¡Ay, mi espalda! Trescientos años agachado acá abajo, ¡y nada de nada!"', s: 'Ow, my back! Three hundred years I have crouched here in the dark, and not a damned thing has it given me.' },
        29: { g: '"Ko puro ou Cubagui, nde mboriahu. Ndereikuaái ni mba\'e iporãva."', e: '"Este puro viene de Cuba, pobre diablo. No sabrías distinguirlo de una colilla."', s: 'This cigar comes from Cuba, you poor wretch. You could not tell it from a cigar butt.' },
        30: { g: '"Tekove... ñande jaheka, jaheka, jaheka. Ha jahupyty vove, ¡ndaipóri mba\'eve ipype!"', e: '"La vida... buscamos, buscamos y buscamos. Y cuando por fin lo encontramos, ¡no hay nada adentro!"', s: 'Life... we search and search and search. And when we finally find it, there is nothing in it.' },
        31: { g: '"Ha nde, añamemby... reñeno ha reñemano. ¡Ni aguyje ndereje\'ói!"', e: '"Y vos, hijo de puta... ahí tirado, muerto. ¡Ni las gracias me das!"', s: 'And you, you devil\'s spawn... just lie there being dead. Not even a thank you!' },
        32: { g: '"Péina... ñamba\'apo jey. Ky\'a tembiapo, ha katu ndaipóri ambue."', e: '"Bueno... a trabajar de nuevo. Trabajo sucio, pero no hay otro que lo haga."', s: 'Well then... back to work. A dirty job, but there is no other devil who will do it.' },
        33: { g: '"¿Peteĩ calcetín? ¿Peteĩ añoite? ¿Moõpa oĩ pe ambue, nde ky\'a?"', e: '"¿Un calcetín? ¿Uno solo? ¿Dónde está el otro, sucio de mierda?"', s: 'A sock? Just one?! Where the devil is the other one, you slovenly wretch?' },
        34: { g: '"Peteĩ pato sa\'yju... ipu \'pip, pip\'. Nañeporandúi mba\'eve."', e: '"Un patito amarillo... hace «pip, pip». No pregunto nada."', s: 'A yellow rubber duck. That goes squeak. Inside a conquistador. I ask no questions.' }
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
