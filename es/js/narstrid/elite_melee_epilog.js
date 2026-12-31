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
        { id: 'villalba_ep1', mood: 'love', banner: '💘 ¡LA DESPEDIDA!', rader: ['«Por una cuestión práctica».', 'Finge indiferencia.', 'La voz: un poco aguda.'],
          log: '💘 [VILLALBA]: Se queda un paso detrás de los demás y trata de sonar indiferente.', text: 'Che... o sea... solo por una cuestión práctica, por la misión y eso... si uno llegara a pasar por estos lados otra vez. Digamos... la semana que viene. O mañana. O esta noche, si me da por cruzar el río a nado... ¿vos seguís por acá, no?' },
        { id: 'pombero_ep1', mood: 'love', banner: '', rader: ['Espera la respuesta.', 'El corazón: en la garganta.', 'No respira.'],
          log: '😏 [EL POMBERO]: Se encoge de hombros y toma un trago de sake.', text: 'Eju, eju. Ha katu egueru nde káña, che ndame\'ẽi ni peteĩ gota.' },
        { id: 'villalba_ep2', mood: 'love', banner: '', rader: ['Planea un desvío', '«casual». Cuatro, en total.', 'Pulso: 180.'],
          log: '💘 [VILLALBA]: Es cada vez menos discreto.', text: 'Es que... como obviamente necesitás a alguien que te ordene tus cosas... no es imposible que pierda a la tropa y aparezca justo acá en unos días. O en unas horas. Por pura casualidad, claro. Si estás libre.' },
        { id: 'pombero_ep2', mood: 'love', banner: '', rader: ['La palabra «árbol»', 'cuenta como un sí.', 'Pupilas: en forma de corazón.'],
          log: '😏 [EL POMBERO]: Ya dejó de escuchar.', text: 'Ejapo ne rembipota. Che aime peteĩ yvyra guýpe. Ani nderesarái pe káña, térã ereke okápe.' },
        { cue: true },
        { id: 'villalba_ep3', mood: 'love', banner: '', rader: ['Perdió toda dignidad.', 'Nada si hace falta.', 'Pupilas: en forma de corazón.'],
          log: '💘 [VILLALBA]: «...Si hace falta, nado».', text: '...Nado, si hace falta. Juro que nado.' },
        { id: 'takeda_ep', mood: 'love', banner: '', rader: ['Sensei Takeda suspira.', 'Esto va a', 'terminar mal.'],
          log: '🏮 [SENSEI TAKEDA]: Suspiro.', text: 'やれやれ。' }
    ];

    const GEMINI = {
        speaker: 'gemini', duration: 12,
        title: '🧠 PROF. GEMINI (Análisis de rutas y logística):',
        text: 'Congelen la imagen. Lo que presenciamos no es una historia de amor. Es una hoja de ruta. Ella acaba de planificar tres regresos casuales, un cruce a nado de un río y un vendaje estratégicamente olvidado. No lo llamaremos acoso. Lo llamaremos logística. Y que conste en actas que él no tiene la menor idea.',
        voice: 'Congelen la imagen. Lo que presenciamos no es una historia de amor. Es una hoja de ruta. Ella acaba de planificar tres regresos casuales, un cruce a nado de un río y un vendaje estratégicamente olvidado. No lo llamaremos acoso. Lo llamaremos logística. Y que conste en actas que él no tiene la menor idea.'
    };
    const OTHERS = {
 "bloom": {
  "banner": "🥋 ¡LA LECCIÓN!",
  "steps": [
   {
    "id": "ep_bloom_1",
    "text": "Pombero, esas patadas... ¿cómo hacés para sacar tanta energía de un solo golpe? Mostrame, aunque sea una vez.",
    "log": "🥋 [BLOOM]: Entrenado en la élite, pero humilde por una vez.",
    "who": "bloom"
   },
   {
    "id": "ep_pombero_bloom_1",
    "text": "Ikatu, ikatu. Ha katu peteĩ botella káña rehe. Káña ndaipóri, ndaipóri patada.",
    "log": "😏 [EL POMBERO]: Se encoge de hombros. Una botella, ni una gota menos.",
    "who": "pombero"
   },
   {
    "id": "ep_bloom_2",
    "text": "Dale, dale. ¿Y si te pago la mitad ahora y la otra mitad cuando me salga el giro completo?",
    "log": "🥋 [BLOOM]: Intenta negociar.",
    "who": "bloom"
   },
   {
    "id": "ep_pombero_bloom_2",
    "text": "Che ndaikuaái crédito. Pe káña, ko'ágã.",
    "log": "😏 [EL POMBERO]: No conoce el crédito.",
    "who": "pombero"
   },
   {
    "cue": true,
    "gem": {
     "title": "🧠 PROF. GEMINI (Análisis de rutas y logística):",
     "text": "Congelen la imagen. Un combatiente de élite le está comprando técnica de patadas a una criatura sin zapatos, y paga con aguardiente. Señalamos que esta es la primera escuela de artes marciales del mundo que cobra la matrícula en alcohol, y que el alumno no le ve ningún problema.",
     "voice": "Congelen la imagen. Un combatiente de élite le está comprando técnica de patadas a una criatura sin zapatos, y paga con aguardiente. Señalamos que esta es la primera escuela de artes marciales del mundo que cobra la matrícula en alcohol, y que el alumno no le ve ningún problema."
    }
   },
   {
    "id": "ep_bloom_3",
    "text": "Trato hecho. Pero que conste: la patada voladora ya casi me salía.",
    "log": "🥋 [BLOOM]: Firma. Con tierno orgullo.",
    "who": "bloom"
   },
   {
    "id": "takeda_ep",
    "text": "やれやれ。",
    "log": "🏮 [SENSEI TAKEDA]: Suspiro.",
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
    "log": "🌿 [ARANDÚ]: Pide con humildad un pequeño hechizo.",
    "who": "arandu"
   },
   {
    "id": "ep_pombero_arandu_1",
    "text": "Ikatu, ikatu. Ha katu peteĩ botella káña rehe. Káña ndaipóri, ndaipóri magia.",
    "log": "😏 [EL POMBERO]: La magia cuesta. Por botella.",
    "who": "pombero"
   },
   {
    "id": "ep_arandu_2",
    "text": "Los espíritus del monte aceptan ofrendas de maíz, de miel... ¿el aguardiente también cuenta como ofrenda?",
    "log": "🌿 [ARANDÚ]: Prueba si el aguardiente sirve de ofrenda.",
    "who": "arandu"
   },
   {
    "id": "ep_pombero_arandu_2",
    "text": "Che ha'e pe espíritu. Ha che ahayhu káña.",
    "log": "😏 [EL POMBERO]: Él es el espíritu en persona. La recibe.",
    "who": "pombero"
   },
   {
    "cue": true,
    "gem": {
     "title": "🧠 PROF. GEMINI (Análisis de rutas y logística):",
     "text": "Congelen la imagen. Un chamán negocia un contrato de hechicería con una criatura que cobra en aguardiente. Señalamos que así se han financiado históricamente muchos rituales, y que aquí por lo menos la tarifa está clara.",
     "voice": "Congelen la imagen. Un chamán negocia un contrato de hechicería con una criatura que cobra en aguardiente. Señalamos que así se han financiado históricamente muchos rituales, y que aquí por lo menos la tarifa está clara."
    }
   },
   {
    "id": "ep_arandu_3",
    "text": "Está bien, está bien. Pero que quede claro: la ofrenda es para el monte, no para tu garganta.",
    "log": "🌿 [ARANDÚ]: Ya sabe cómo termina esto.",
    "who": "arandu"
   },
   {
    "id": "takeda_ep",
    "text": "やれやれ。",
    "log": "🏮 [SENSEI TAKEDA]: Suspiro.",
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
    "log": "🎩 [ROJAS]: Hace una pregunta puramente táctica.",
    "who": "rojas"
   },
   {
    "id": "ep_pombero_rojas_1",
    "text": "Ikatu. Peteĩ botella káña rehe. Ha pe truco primero: ani ehechauka nde py.",
    "log": "😏 [EL POMBERO]: Da la lección uno: los pies.",
    "who": "pombero"
   },
   {
    "id": "ep_rojas_2",
    "text": "¿Y algo todavía más sucio? Con arena, con barro... algo de lo que uno se avergüence... digo, se enorgullezca.",
    "log": "🎩 [ROJAS]: Se le escapa el orgullo.",
    "who": "rojas"
   },
   {
    "id": "ep_pombero_rojas_2",
    "text": "Pe káña ha'e pe precio. Opa.",
    "log": "😏 [EL POMBERO]: El precio es el mismo para todos.",
    "who": "pombero"
   },
   {
    "cue": true,
    "gem": {
     "title": "🧠 PROF. GEMINI (Análisis de rutas y logística):",
     "text": "Congelen la imagen. Un hombre que, según él mismo, jamás hizo trampa, está tomando clases particulares de trampa. Señalamos que el Pombero es el único en la sala que ni siquiera finge que se trata de una cuestión moral.",
     "voice": "Congelen la imagen. Un hombre que, según él mismo, jamás hizo trampa, está tomando clases particulares de trampa. Señalamos que el Pombero es el único en la sala que ni siquiera finge que se trata de una cuestión moral."
    }
   },
   {
    "id": "ep_rojas_3",
    "text": "Esto no es trampa, es doctrina militar. Y la pago con orgullo... y con aguardiente.",
    "log": "🎩 [ROJAS]: Siempre táctica. Nunca trampa.",
    "who": "rojas"
   },
   {
    "id": "takeda_ep",
    "text": "やれやれ。",
    "log": "🏮 [SENSEI TAKEDA]: Suspiro.",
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
    "log": "🩺 [GÓMEZ]: Seriedad clínica. Saca la libreta.",
    "who": "gomez"
   },
   {
    "id": "ep_pombero_gomez_1",
    "text": "Ikatu. Peteĩ botella káña rehe. Anestesia ndaipóri.",
    "log": "😏 [EL POMBERO]: Sin anestesia. Ha oído hablar de ella.",
    "who": "pombero"
   },
   {
    "id": "ep_gomez_2",
    "text": "En mi consultorio la anestesia es opcional, de todos modos. ¿Me mostrás el ángulo del codo?",
    "log": "🩺 [GÓMEZ]: Pide el ángulo del codo.",
    "who": "gomez"
   },
   {
    "id": "ep_pombero_gomez_2",
    "text": "Primero pe káña. Upéi pe codo.",
    "log": "😏 [EL POMBERO]: Primero el pago. Después la anatomía.",
    "who": "pombero"
   },
   {
    "cue": true,
    "gem": {
     "title": "🧠 PROF. GEMINI (Análisis de rutas y logística):",
     "text": "Congelen la imagen. Una médica solicita una demostración de una fractura limpia de costilla, por puro interés anatómico, y paga con aguardiente. Señalamos que el intercambio de conocimientos por alcohol es un tema que varias guardias de urgencias conocen bien.",
     "voice": "Congelen la imagen. Una médica solicita una demostración de una fractura limpia de costilla, por puro interés anatómico, y paga con aguardiente. Señalamos que el intercambio de conocimientos por alcohol es un tema que varias guardias de urgencias conocen bien."
    }
   },
   {
    "id": "ep_gomez_3",
    "text": "Anotado. Y ojo: si me mentís con el ángulo, el próximo paciente sos vos.",
    "log": "🩺 [GÓMEZ]: Amenaza con amabilidad y con la historia clínica.",
    "who": "gomez"
   },
   {
    "id": "takeda_ep",
    "text": "やれやれ。",
    "log": "🏮 [SENSEI TAKEDA]: Suspiro.",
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
    "log": "🏮 [TAKEDA]: Pide un secreto, con mucha formalidad.",
    "who": "takeda"
   },
   {
    "id": "ep_pombero_takeda_1",
    "text": "Ikatu. Ha katu peteĩ botella káña rehe. Nde sake ndaha'éi káña.",
    "log": "😏 [EL POMBERO]: El sake no cuenta como caña. Por lo visto.",
    "who": "pombero"
   },
   {
    "id": "ep_takeda_2",
    "text": "無礼な。これは千年の伝統ぞ。……では、二本でどうだ。",
    "log": "🏮 [TAKEDA]: Ofendido. Negocia igual.",
    "who": "takeda"
   },
   {
    "id": "ep_pombero_takeda_2",
    "text": "Mokõi botella. Ojapo.",
    "log": "😏 [EL POMBERO]: Dos botellas. Trato hecho.",
    "who": "pombero"
   },
   {
    "cue": true,
    "gem": {
     "title": "🧠 PROF. GEMINI (Análisis de rutas y logística):",
     "text": "Congelen la imagen. Un samurái paga dos botellas para averiguar cómo una botella puede dejar de acabarse. Dejamos de lado la lógica económica y señalamos solamente que nadie en la sala parece preocupado.",
     "voice": "Congelen la imagen. Un samurái paga dos botellas para averiguar cómo una botella puede dejar de acabarse. Dejamos de lado la lógica económica y señalamos solamente que nadie en la sala parece preocupado."
    }
   },
   {
    "id": "ep_takeda_3",
    "text": "……武士道とは、時に交渉でもある。",
    "log": "🏮 [TAKEDA]: Bushido, en interpretación flexible.",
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
