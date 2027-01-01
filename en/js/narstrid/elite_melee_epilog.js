// === VILLALBAS DESPEDIGA (elite_melee_epilog.js) ===
// Laddas efter elite_melee_pombero_paus.js. När Sake-diplomatin är avklarad och truppen ska gå
// stannar Cabo Villalba kvar ett steg bakom de andra. Hon försöker låta världsvan och oberörd,
// men rösten spricker, och alla i rummet förstår att hon planerar att korsa kontinenter för att hitta honom igen.
// El Pombero rycker på axlarna: "Ta med egen sprit." Prof. Gemini kallar hennes färdplan för logistik.
// Gäller bara Villalba. Allt är kärlek, längtan och komik, inget grovt.

window.EliteMelee = window.EliteMelee || {};

(function () {
    'use strict';
    const EM = window.EliteMelee;
    if (!EM.updatePomberoSakeDiplomacy || !EM.startPomberoSakeDiplomacyCutscene) return;
    const SLUT = 10.2;     // där den vanliga scenen annars stängs

    // Replik-id (samma id står i arkad_roster.js), vad som sägs i loggen om rösterna saknas, och vad som visas i hennes ruta
    const STEPS = [
        { id: 'villalba_ep1', mood: 'love', banner: '💘 ¡LA DESPEDIDA!', rader: ['"Purely practical."', 'Pretends to be unmoved.', 'The voice: a little too high.'],
          log: '💘 [VILLALBA]: She hangs back a step behind the others and tries to sound unmoved.', text: 'Che... o sea... solo por una cuestión práctica, por la misión y eso... si uno llegara a pasar por estos lados otra vez. Digamos... la semana que viene. O mañana. O esta noche, si me da por cruzar el río a nado... ¿vos seguís por acá, no?' },
        { id: 'pombero_ep1', mood: 'love', banner: '', rader: ['Waits for an answer.', 'The heart: in her mouth.', 'Not breathing.'],
          log: '😏 [EL POMBERO]: He shrugs and takes a swig of sake.', text: 'Eju, eju. Ha katu egueru nde káña, che ndame\'ẽi ni peteĩ gota.' },
        { id: 'villalba_ep2', mood: 'love', banner: '', rader: ['Plans an "accidental"', 'detour. Four of them.', 'Pulse: 180.'],
          log: '💘 [VILLALBA]: It is getting less and less discreet.', text: 'Es que... como obviamente necesitás a alguien que te ordene tus cosas... no es imposible que pierda a la tropa y aparezca justo acá en unos días. O en unas horas. Por pura casualidad, claro. Si estás libre.' },
        { id: 'pombero_ep2', mood: 'love', banner: '', rader: ['The word "tree"', 'counts as a yes.', 'The pupils: heart-shaped.'],
          log: '😏 [EL POMBERO]: He has already stopped listening.', text: 'Ejapo ne rembipota. Che aime peteĩ yvyra guýpe. Ani nderesarái pe káña, térã ereke okápe.' },
        { cue: true },
        { id: 'villalba_ep3', mood: 'love', banner: '', rader: ['Has lost all dignity.', 'Will swim if need be.', 'The pupils: heart-shaped.'],
          log: '💘 [VILLALBA]: "...I will swim if I have to."', text: '...Nado, si hace falta. Juro que nado.' },
        { id: 'takeda_ep', mood: 'love', banner: '', rader: ['Sensei Takeda sighs.', 'This is going to', 'end badly.'],
          log: '🏮 [SENSEI TAKEDA]: Sigh.', text: 'やれやれ。' }
    ];

    const GEMINI = {
        speaker: 'gemini', duration: 12,
        title: '🧠 PROF. GEMINI (Route and Logistics Analysis):',
        text: '«Freeze the picture. What we are witnessing is not a love story. It is a route map. She has just planned three accidental returns, a swim across a river and a strategically mislaid unit. We shall not call it stalking. We shall call it logistics. And let the record show that he has no idea.»',
        voice: 'Freeze the picture. What we are witnessing is not a love story. It is a route map. She has just planned three accidental returns, a swim across a river and a strategically mislaid unit. We shall not call it stalking. We shall call it logistics. And let the record show that he has no idea.'
    };
    const OTHERS = {
 "bloom": {
  "banner": "🥋 ¡LA LECCIÓN!",
  "steps": [
   {
    "id": "ep_bloom_1",
    "text": "Pombero, esas patadas... ¿cómo hacés para sacar tanta energía de un solo golpe? Mostrame, aunque sea una vez.",
    "log": "🥋 [BLOOM]: Elite-trained, but humble for once.",
    "who": "bloom"
   },
   {
    "id": "ep_pombero_bloom_1",
    "text": "Ikatu, ikatu. Ha katu peteĩ botella káña rehe. Káña ndaipóri, ndaipóri patada.",
    "log": "😏 [EL POMBERO]: A shrug. One bottle, not a drop less.",
    "who": "pombero"
   },
   {
    "id": "ep_bloom_2",
    "text": "Dale, dale. ¿Y si te pago la mitad ahora y la otra mitad cuando me salga el giro completo?",
    "log": "🥋 [BLOOM]: Tries to negotiate.",
    "who": "bloom"
   },
   {
    "id": "ep_pombero_bloom_2",
    "text": "Che ndaikuaái crédito. Pe káña, ko'ágã.",
    "log": "😏 [EL POMBERO]: He knows nothing of credit.",
    "who": "pombero"
   },
   {
    "cue": true,
    "gem": {
     "title": "🧠 PROF. GEMINI (Route and Logistics Analysis):",
     "text": "«Freeze the picture. An elite-trained close-combat man is buying kicking technique from a creature with no shoes, and paying in booze. We note that this is the world's first martial arts school with alcohol as the tuition fee, and that the pupil sees no problem in it.»",
     "voice": "Freeze the picture. An elite-trained close-combat man is buying kicking technique from a creature with no shoes, and paying in booze. We note that this is the world's first martial arts school with alcohol as the tuition fee, and that the pupil sees no problem in it."
    }
   },
   {
    "id": "ep_bloom_3",
    "text": "Trato hecho. Pero que conste: la patada voladora ya casi me salía.",
    "log": "🥋 [BLOOM]: Signs. Tender pride.",
    "who": "bloom"
   },
   {
    "id": "takeda_ep",
    "text": "やれやれ。",
    "log": "🏮 [SENSEI TAKEDA]: Sigh.",
    "who": "takeda"
   }
  ]
 },
 "arandu": {
  "banner": "🌿 ¡EL HECHIZO!",
  "steps": [
   {
    "id": "ep_arandu_1",
    "text": "Pombero, vos que mandás en el monte... ¿me enseñarías un hechizo? Uno chiquito, nada serio. Que las moscas se aparten, por ejemplo.",
    "log": "🌿 [ARANDÚ]: Humbly asks for a small spell.",
    "who": "arandu"
   },
   {
    "id": "ep_pombero_arandu_1",
    "text": "Ikatu, ikatu. Ha katu peteĩ botella káña rehe. Káña ndaipóri, ndaipóri magia.",
    "log": "😏 [EL POMBERO]: Magic costs. By the bottle.",
    "who": "pombero"
   },
   {
    "id": "ep_arandu_2",
    "text": "Los espíritus del monte aceptan ofrendas de maíz, de miel... ¿el aguardiente también cuenta como ofrenda?",
    "log": "🌿 [ARANDÚ]: Tests whether caña will do as an offering.",
    "who": "arandu"
   },
   {
    "id": "ep_pombero_arandu_2",
    "text": "Che ha'e pe espíritu. Ha che ahayhu káña.",
    "log": "😏 [EL POMBERO]: He is the spirit himself. He accepts.",
    "who": "pombero"
   },
   {
    "cue": true,
    "gem": {
     "title": "🧠 PROF. GEMINI (Route and Logistics Analysis):",
     "text": "«Freeze the picture. A shaman is negotiating a sorcery contract with a creature that takes payment in booze. We point out that historically this is how many rituals have been financed, and that here at least the price is clear.»",
     "voice": "Freeze the picture. A shaman is negotiating a sorcery contract with a creature that takes payment in booze. We point out that historically this is how many rituals have been financed, and that here at least the price is clear."
    }
   },
   {
    "id": "ep_arandu_3",
    "text": "Está bien, está bien. Pero que quede claro: la ofrenda es para el monte, no para tu garganta.",
    "log": "🌿 [ARANDÚ]: Already knows how this ends.",
    "who": "arandu"
   },
   {
    "id": "takeda_ep",
    "text": "やれやれ。",
    "log": "🏮 [SENSEI TAKEDA]: Sigh.",
    "who": "takeda"
   }
  ]
 },
 "rojas": {
  "banner": "🎩 ¡TRUCOS SUCIOS!",
  "steps": [
   {
    "id": "ep_rojas_1",
    "text": "Che, Pombero... ¿cómo hacés para acercarte por detrás y quebrarle las costillas a uno sin que se dé cuenta? Es pura curiosidad profesional. Táctica, nada más.",
    "log": "🎩 [ROJAS]: Asks a purely tactical question.",
    "who": "rojas"
   },
   {
    "id": "ep_pombero_rojas_1",
    "text": "Ikatu. Peteĩ botella káña rehe. Ha pe truco primero: ani ehechauka nde py.",
    "log": "😏 [EL POMBERO]: Gives lesson one: the feet.",
    "who": "pombero"
   },
   {
    "id": "ep_rojas_2",
    "text": "¿Y algo todavía más sucio? Con arena, con barro... algo de lo que uno se avergüence... digo, se enorgullezca.",
    "log": "🎩 [ROJAS]: Slips over into pride.",
    "who": "rojas"
   },
   {
    "id": "ep_pombero_rojas_2",
    "text": "Pe káña ha'e pe precio. Opa.",
    "log": "😏 [EL POMBERO]: The price is the same for everybody.",
    "who": "pombero"
   },
   {
    "cue": true,
    "gem": {
     "title": "🧠 PROF. GEMINI (Route and Logistics Analysis):",
     "text": "«Freeze the picture. A man who by his own account has never cheated is now taking private lessons in cheating. We note that Pombero is the only one in the room who does not even pretend that it is a moral question.»",
     "voice": "Freeze the picture. A man who by his own account has never cheated is now taking private lessons in cheating. We note that Pombero is the only one in the room who does not even pretend that it is a moral question."
    }
   },
   {
    "id": "ep_rojas_3",
    "text": "Esto no es trampa, es doctrina militar. Y la pago con orgullo... y con aguardiente.",
    "log": "🎩 [ROJAS]: Always tactics. Never cheating.",
    "who": "rojas"
   },
   {
    "id": "takeda_ep",
    "text": "やれやれ。",
    "log": "🏮 [SENSEI TAKEDA]: Sigh.",
    "who": "takeda"
   }
  ]
 },
 "gomez": {
  "banner": "🩺 ¡CONSULTA ANATÓMICA!",
  "steps": [
   {
    "id": "ep_gomez_1",
    "text": "Pombero, ¿cómo hacés para partir una costilla limpia, sin astillas? Como médica, es de un interés... anatómico.",
    "log": "🩺 [GÓMEZ]: Clinically serious. Takes out her notebook.",
    "who": "gomez"
   },
   {
    "id": "ep_pombero_gomez_1",
    "text": "Ikatu. Peteĩ botella káña rehe. Anestesia ndaipóri.",
    "log": "😏 [EL POMBERO]: No anaesthetic. He has heard about her.",
    "who": "pombero"
   },
   {
    "id": "ep_gomez_2",
    "text": "En mi consultorio la anestesia es opcional, de todos modos. ¿Me mostrás el ángulo del codo?",
    "log": "🩺 [GÓMEZ]: Asks for the angle of the elbow.",
    "who": "gomez"
   },
   {
    "id": "ep_pombero_gomez_2",
    "text": "Primero pe káña. Upéi pe codo.",
    "log": "😏 [EL POMBERO]: Payment first. Then anatomy.",
    "who": "pombero"
   },
   {
    "cue": true,
    "gem": {
     "title": "🧠 PROF. GEMINI (Route and Logistics Analysis):",
     "text": "«Freeze the picture. A doctor requests a demonstration of a clean rib fracture, purely anatomically, and pays in booze. We note that the exchange of knowledge for alcohol is a subject several emergency departments will recognise.»",
     "voice": "Freeze the picture. A doctor requests a demonstration of a clean rib fracture, purely anatomically, and pays in booze. We note that the exchange of knowledge for alcohol is a subject several emergency departments will recognise."
    }
   },
   {
    "id": "ep_gomez_3",
    "text": "Anotado. Y ojo: si me mentís con el ángulo, el próximo paciente sos vos.",
    "log": "🩺 [GÓMEZ]: Threatens amiably with the case notes.",
    "who": "gomez"
   },
   {
    "id": "takeda_ep",
    "text": "やれやれ。",
    "log": "🏮 [SENSEI TAKEDA]: Sigh.",
    "who": "takeda"
   }
  ]
 },
 "takeda": {
  "banner": "🏮 ¡EL SECRETO DEL SAKE!",
  "steps": [
   {
    "id": "ep_takeda_1",
    "text": "ポンベロ殿。酒が尽きない瓶の秘密を、教えてはもらえぬか。",
    "log": "🏮 [TAKEDA]: Asks for a secret, very formally.",
    "who": "takeda"
   },
   {
    "id": "ep_pombero_takeda_1",
    "text": "Ikatu. Ha katu peteĩ botella káña rehe. Nde sake ndaha'éi káña.",
    "log": "😏 [EL POMBERO]: Sake does not count as booze. Apparently.",
    "who": "pombero"
   },
   {
    "id": "ep_takeda_2",
    "text": "無礼な。これは千年の伝統ぞ。……では、二本でどうだ。",
    "log": "🏮 [TAKEDA]: Wounded. Negotiates all the same.",
    "who": "takeda"
   },
   {
    "id": "ep_pombero_takeda_2",
    "text": "Mokõi botella. Ojapo.",
    "log": "😏 [EL POMBERO]: Two bottles. Deal.",
    "who": "pombero"
   },
   {
    "cue": true,
    "gem": {
     "title": "🧠 PROF. GEMINI (Route and Logistics Analysis):",
     "text": "«Freeze the picture. A samurai pays two bottles to find out how a bottle can stop running out. We leave the economic logic aside and note only that nobody in the room seems troubled.»",
     "voice": "Freeze the picture. A samurai pays two bottles to find out how a bottle can stop running out. We leave the economic logic aside and note only that nobody in the room seems troubled."
    }
   },
   {
    "id": "ep_takeda_3",
    "text": "……武士道とは、時に交渉でもある。",
    "log": "🏮 [TAKEDA]: Bushido, flexibly interpreted.",
    "who": "takeda"
   }
  ]
 }
};
    EM._EPILOG_STEPS = STEPS; EM._EPILOG_GEMINI = GEMINI;

    function busy(self) {
        const R = window.ArkadRoster;
        return !!(self.academicFreezeActive || (R && R.aktiv && R.pratar && R.pratar()));
    }
    function say(self, st) {
        const R = window.ArkadRoster;
        if (R && R.aktiv && R.sag && R.REPLIKER[st.id]) R.sag(st.id);
        else if (self.speakLine) self.speakLine(st.text, st.id.indexOf('takeda') >= 0 ? 'ja-JP' : (st.id.indexOf('pombero') >= 0 ? 'es-PY' : 'es-ES'), st.id.indexOf('pombero') >= 0 ? 0.3 : 1.0, 0.95);
    }

    function runEpi(self, dt) {
        const e = self._epi, R = window.ArkadRoster, live = !!(R && R.aktiv);
        e.t += dt;
        if (e.wait > 0) { e.wait -= dt; return; }
        if (busy(self)) return;
        if (e.step >= e.steps.length) { e.done = true; return; }
        const st = e.steps[e.step++];
        if (st.cue) { if (self.startAcademicCue) self.startAcademicCue(st.gem || GEMINI); e.wait = 0.6; return; }
        self._villa = e.villalba ? { pip: true, mood: st.mood, line: 3, rader: st.rader } : null;
        if (e.step === 1 && e.banner) self.cinemaBanner = e.banner;
        else if (st.banner !== undefined) self.cinemaBanner = st.banner;
        if (st.log && self.addLog) self.addLog(st.log, '#ff80ab');
        self.cinemaSubBanner = '';
        say(self, st);
        e.wait = live ? 1.0 : 5.5;
    }

    const origStart = EM.startPomberoSakeDiplomacyCutscene;
    EM.startPomberoSakeDiplomacyCutscene = function () {
        this._epi = null; this._epiDone = false;
        return origStart.apply(this, arguments);
    };

    const origUpdate = EM.updatePomberoSakeDiplomacy;
    EM.updatePomberoSakeDiplomacy = function (rawDt, now) {
        const hk = this.hero && this.hero.key, plan = hk === 'villalba' ? { steps: STEPS, villalba: true } : OTHERS[hk];
        if (plan && !this._epiDone && this.sakeDiplomacyTimer + rawDt >= SLUT) {
            if (!this._epi) { this._epi = { t: 0, step: 0, wait: 0.8, done: false, steps: plan.steps, banner: plan.banner, villalba: !!plan.villalba }; this.artifactBanner = ''; }
            runEpi(this, rawDt);
            if (this._epi.done) { this._epiDone = true; this._epi = null; this._villa = null; this.cinemaBanner = ''; this.sakeDiplomacyTimer = SLUT; }
            else this.sakeDiplomacyTimer = SLUT - 0.01 - rawDt;      // scenen väntar tills hon pratat färdigt
        }
        return origUpdate.apply(this, arguments);
    };

    // 2D-läget: scenen ritar själv bara Takeda och Pombero – lägg till hennes ruta
    const origDraw = EM.drawPomberoSakeDiplomacyScene;
    EM.drawPomberoSakeDiplomacyScene = function (ctx, w, h, now) {
        const r = origDraw.apply(this, arguments);
        if (this._epi && this._villa && this._villa.pip && this.drawHeroReactionPiP) this.drawHeroReactionPiP(ctx, w, h, now);
        return r;
    };
})();
