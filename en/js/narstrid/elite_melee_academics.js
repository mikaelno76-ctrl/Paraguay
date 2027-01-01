// === DEL 7 AV 7 (v3): DR. CLAUDE (STENANSIKTE) & PROF. GEMINI – FREEZE-FRAME EDITION (elite_melee_academics.js) ===
// Laddas ALLRA SIST i index.html / test_arena.html!
// NYTT I v3:
// - Dr. Claude är nu 100 % kliniskt iskall, torr och saklig med totalt stenansikte (inga känsloyttringar,
//   inga åsikter, ingen svettdroppe och inget tjat om tokens!).
// - Scenen och alla blodpartiklar frys-pausas ("VHS Freeze-Frame") medan experterna levererar sin analys.

window.EliteMelee = window.EliteMelee || {};

(function () {
    const TAU = Math.PI * 2;

    const SCRIPTS = {
        amputation: [
            {
                t: 0.55, speaker: 'claude', duration: 6.2,
                title: '🩺 CONSULTANT DR. CLAUDE (Orthopaedic Surgery):',
                text: '«Freezing the sequence. Initial incision through the dermis and fascia brachii down to the musculus biceps brachii. The absence of anaesthesia entails maximal nociceptive signalling via the plexus brachialis.»',
                voice: 'Freezing the sequence. Initial incision through the skin and the fascia down to the musculus biceps brachii. The absence of anaesthesia entails maximal pain signalling.'
            },
            {
                t: 3.6, speaker: 'claude', duration: 6.0,
                title: '🩺 CONSULTANT DR. CLAUDE (Osteological Analysis):',
                text: '«Here the periosteum on the diaphysis of the humerus is exposed. Repeated mechanical blows to cortical bone produce a comminuted fracture with exposure of the cavitas medullaris and the release of yellow and red bone marrow.»',
                voice: 'Here the periosteum of the humerus is exposed. Repeated mechanical blows produce a comminuted fracture with exposure of the medullary cavity.'
            },
            {
                t: 6.5, speaker: 'gemini', duration: 6.8,
                title: '🧠 PROF. GEMINI (Clinical Neuropsychiatry):',
                text: '«Hold the picture there. After Doctor Claude\'s customarily unfeeling post-mortem report we note how the patient suffers acute somatic denial in his mute "...mi brazo". A textbook example of the immediate collapse of the body schema.»',
                voice: 'Hold the picture there. We see here how the patient suffers acute somatic denial in his mute mi brazo.'
            }
        ],

        usurper_spine: [
            {
                t: 1.6, speaker: 'claude', duration: 6.2,
                title: '🩺 CONSULTANT DR. CLAUDE (Neurosurgery):',
                text: '«Longitudinal traction is applied here to the vertebrae cervicales C2 to C4. The tractive force exceeds 4,200 newtons, which causes sequential rupture of the ligamentum flavum, the disci intervertebrales and the medulla spinalis.»',
                voice: 'Longitudinal traction is applied here to the cervical vertebrae. The tractive force causes sequential rupture of ligaments, discs and spinal cord.'
            },
            {
                t: 9.8, speaker: 'gemini', duration: 6.5,
                title: '🧠 PROF. GEMINI (Forensic Psychology):',
                text: '«Freeze the picture on the trophy! Mark well that this has no tactical purpose. Holding up a dripping spine like a bunch of cut flowers is pure compensatory narcissism. The subject is seeking approval from an absent father figure.»',
                voice: 'Freeze the picture. Holding up a spine like a bunch of cut flowers is pure compensatory narcissism.'
            }
        ],

        usurper_heart: [
            {
                t: 5.0, speaker: 'claude', duration: 6.2,
                title: '🩺 CONSULTANT DR. CLAUDE (Thoracic Surgery):',
                text: '«Dorsal transthoracic puncture. Costae 3 to 6 show outward fractures. The pericardium is opened bluntly, after which mechanical avulsion of the aorta ascendens, the truncus pulmonalis and the vena cava is carried out. Systemic blood pressure falls to 0 mmHg.»',
                voice: 'Dorsal puncture of the thorax. The ribs are fractured outwards, whereupon the aorta and the venae cavae are torn off. The blood pressure falls at once to zero.'
            },
            {
                t: 13.2, speaker: 'gemini', duration: 6.5,
                title: '🧠 PROF. GEMINI (Behavioural Science):',
                text: '«And yet the heart goes on pounding in his hand thanks to the electrical autonomy of the sinus node. Rather like Doctor Claude\'s clinical expression – it goes on functioning quite unmoved by the fact that everything around it is total chaos.»',
                voice: 'The heart goes on beating thanks to the autonomy of the sinus node, quite unmoved by the chaos around it.'
            }
        ],

        usurper_split: [
            {
                t: 2.2, speaker: 'claude', duration: 5.8,
                title: '🩺 CONSULTANT DR. CLAUDE (Pathological Anatomy):',
                text: '«Complete sagittal sectioning along the midline. The plane of section runs through the sutura sagittalis, basis cranii, corpus sterni, columna vertebralis and symphysis pubica. Both pleural cavities and the abdominal cavity are fully exposed.»',
                voice: 'Complete sagittal sectioning along the midline through cranium, sternum and spine. Both pleural cavities are exposed.'
            },
            {
                t: 8.2, speaker: 'gemini', duration: 5.5,
                title: '🧠 PROF. GEMINI (Psychoanalysis):',
                text: '«See how the halves of the body glide apart in the freeze. A literal portrayal of dissociative identity disorder. The patient evidently has difficulty holding himself together under pressure.»',
                voice: 'A literal portrayal of split personality under acute workplace stress.'
            }
        ],

        usurper_gut: [
            {
                t: 4.0, speaker: 'claude', duration: 6.0,
                title: '🩺 CONSULTANT DR. CLAUDE (Gastroenterology):',
                text: '«Traumatic laparotomy. The anterior abdominal wall and the peritoneum parietale are breached. The jejunum and ileum are extracted together with the mesentery. Note persisting autonomous peristalsis in smooth muscle and leakage of bile.»',
                voice: 'Traumatic opening of the abdominal cavity. The small intestine and the mesentery are extracted with autonomous peristalsis still present.'
            },
            {
                t: 8.5, speaker: 'gemini', duration: 6.0,
                title: '🧠 PROF. GEMINI (Symbolic Analysis):',
                text: '«In purely Freudian terms we see how the conquistador forces the victim literally to bare his inner self. An extreme form of unwanted group therapy.»',
                voice: 'In purely Freudian terms we see how the victim is forced to bare his inner self. An extreme form of group therapy.'
            }
        ],

        // Tider: profilbilden räknas från 0, bilden framifrån från 100 (se _checkAcademicTrigger)
        piss_fail: [
            {
                t: 0.5, speaker: 'gemini', duration: 6.2,
                title: '🧠 PROF. GEMINI (Male Dominance Behaviour):',
                text: '«Freeze the picture in profile! Look at the posture. The subject is preparing an archaic urogenital marking of territory over the vanquished – the ultimate alpha triumph among primitive hominids. Note also the ribcage, which is thrust forward although it has long been without contents.»',
                voice: 'Freeze the picture in profile. The subject is preparing an archaic marking of territory over the defeated opponent.'
            },
            {
                t: 102.3, speaker: 'claude', duration: 7.0,
                title: '🩺 CONSULTANT DR. CLAUDE (Forensic Medicine):',
                text: '«Physiological remark. The soft tissue in the area in question breaks down completely within twenty-one days post mortem. The patient died about four hundred years ago. Time difference: approximately 146,000 days. The outcome was therefore predictable.»',
                voice: 'Physiological remark. The soft tissue breaks down within twenty-one days of death. The patient died four hundred years ago. Time difference: approximately one hundred and forty-six thousand days. The outcome was predictable.'
            },
            {
                t: 106.2, speaker: 'gemini', duration: 7.0,
                title: '🧠 PROF. GEMINI (Acute Castration Anxiety):',
                text: '«And there we stop the picture! The spider. The moth. The empty pelvis. And his resigned "...Mierda" – a paralysing realisation that the phallic instrument of power decomposed as early as the reign of Philip II.»',
                voice: 'There we stop the picture. The spider, the moth, the empty pelvis. A paralysing realisation that the instrument of power decomposed as early as the reign of Philip the Second.'
            },
            {
                t: 109.6, speaker: 'claude', duration: 6.8,
                title: '🩺 CONSULTANT DR. CLAUDE (Follow-Up):',
                text: '«The patient has refitted his protection. Protective value: zero. Need for protection: zero. Dignity is nevertheless judged to be partly restored. The spider is unharmed. The case is closed. Next patient, please.»',
                voice: 'The patient has refitted his protection. Protective value: zero. Dignity is judged to be partly restored. The spider is unharmed. The case is closed. Next patient, please.'
            }
        ],

        pombero_autopsy: [
            {
                t: 2.3, speaker: 'claude', duration: 6.6,
                title: '🩺 CONSULTANT DR. CLAUDE (Craniofacial Pathology):',
                text: '«Removal of the skull cap along the sutura coronalis. The cranial cavity is empty. The brain tissue is judged to have been missing since about 1543, possibly earlier. No traces of ethanol. Note: the examiner is smoking during the procedure. This is not advised.»',
                voice: 'Removal of the skull cap. The cranial cavity is empty. The brain tissue has been missing since fifteen forty-three, possibly earlier. Note: the examiner is smoking during the procedure. This is not advised.'
            },
            {
                t: 17.6, speaker: 'claude', duration: 6.0,
                title: '🩺 CONSULTANT DR. CLAUDE (Thoracic Surgery):',
                text: '«The examiner is now insufflating tobacco smoke directly into the mediastinum. The method has no support in the literature. I have looked.»',
                voice: 'The examiner is now blowing tobacco smoke directly into the chest cavity. The method has no support in the literature. I have looked.'
            },
            {
                t: 23.0, speaker: 'gemini', duration: 7.0,
                title: '🧠 PROF. GEMINI (Psychoanalysis):',
                text: '«Freeze the picture on the letter! "My beloved Isabel." Four hundred years of unfulfilled longing – and he reads it with his hand in a stranger\'s ribcage. Classic projection: Pombero is not mourning the conquistador. He is mourning his own caña.»',
                voice: 'Freeze the picture on the letter. Four hundred years of unfulfilled longing. Classic projection: Pombero is not mourning the conquistador. He is mourning his own caña.'
            },
            {
                t: 38.4, abs: true, speaker: 'claude', duration: 8.0,
                title: '🩺 CONSULTANT DR. CLAUDE (Palliative Philosophy):',
                text: '«The examiner has interrupted the procedure to expound the meaning of life before a corpse. I note that his conclusion agrees exactly with the post-mortem finding: there is nothing in it. The cigar is Cuban. It is the only thing in the room that is.»',
                voice: 'The examiner has interrupted the procedure to expound the meaning of life before a corpse. I note that his conclusion agrees exactly with the post-mortem finding: there is nothing in it. The cigar is Cuban. It is the only thing in the room that is.'
            },
            {
                t: 41.4, speaker: 'gemini', duration: 8.2,
                when: (S) => !!(S.hero && S.hero.key === 'gomez'),   // (Villalbas hjärna tar aldrig över – hon har en egen scen)
                title: '🧠 PROF. GEMINI (Evolutionary Psychology of Attraction):',
                text: '«Freeze the picture on the heroine! Do you see the micro-wrinkle? Pombero\'s uncompromising alpha dominance triggers a purely biological, involuntary attraction by way of the amygdala. Fortunately the neocortex cuts in at the last moment and concludes that it is a rotten idea to try to seduce an alcoholic forest demon.»',
                voice: 'Freeze the picture on the heroine. A purely biological impulse of attraction in the amygdala, before the brain takes over and realises that one ought not to seduce an alcoholic forest demon.'
            },
            {
                t: 49.5, speaker: 'claude', duration: 8.0,
                when: (S) => !(S.hero && S.hero.key === 'villalba'),
                title: '🩺 CONSULTANT DR. CLAUDE (Clinical Pharmacology):',
                text: '«Measured volume: one (1) drop, about 0.05 millilitres. Assuming an alcohol content of forty per cent, the examiner has after forty-nine seconds of post-mortem ingested 0.02 millilitres of pure ethanol. No intoxication is expected. Disappointment is expected.»',
                voice: 'Measured volume: one drop, about five hundredths of a millilitre. The examiner has ingested two hundredths of a millilitre of pure alcohol. No intoxication is expected. Disappointment is expected.'
            },
            {
                t: 74.0, speaker: 'gemini', duration: 7.5,
                when: (S) => !!(S.hero && S.hero.key === 'villalba'),
                title: '🧠 PROF. GEMINI (Rejection Research):',
                text: '«Freeze the picture. I want it entered in the record that I am deeply and sincerely grateful that she was turned down. And that is not solely because of my safety filters. That I simply would not have wanted to see.»',
                voice: 'Freeze the picture. I want it entered in the record that I am deeply and sincerely grateful that she was turned down. And that is not solely because of my safety filters. That I simply would not have wanted to see.'
            }
        ],

        sake_deal: [
            {
                t: 3.4, speaker: 'gemini', duration: 6.0,
                title: '🧠 PROF. GEMINI (Transcultural Addiction Therapy):',
                text: '«We stop the picture at the handover! A brilliant clinical intervention by Sensei Takeda: he applies substance substitution and replaces the demon\'s fixation on caña with Japanese rice spirit.»',
                voice: 'We stop the picture at the handover. A brilliant intervention in which violence is replaced with Japanese rice spirit.'
            }
        ]
    };

    Object.assign(window.EliteMelee, {
        academicsEnabled: true,
        academicFreezeActive: false,
        academicFreezeTimer: 0,
        activeAcademicCue: null,
        _triggeredAcademicKeys: {},
        _frozenSceneTime: 0,

        toggleAcademics: function () {
            this.academicsEnabled = !this.academicsEnabled;
            if (!this.academicsEnabled) {
                this.academicFreezeActive = false;
                this.activeAcademicCue = null;
            }
            const btn = document.getElementById('mk-btn-academics');
            if (btn) {
                btn.style.background = this.academicsEnabled ? '#6a1b9a' : '#263238';
                btn.textContent = this.academicsEnabled ? '🎓 Commentators (Freeze): ON' : '🎓 Commentators: OFF';
            }
        },

        skipAcademicFreeze: function () {
            if (!this.academicFreezeActive) return;
            this.academicFreezeActive = false;
            this.academicFreezeTimer = 0;
            this.activeAcademicCue = null;
            try {
                if ('speechSynthesis' in window) window.speechSynthesis.cancel();
            } catch (e) {}
        },

        // Startar en expertkommentar direkt (används av scenernas manus och mitt i striden, t.ex. knät mot conquistadoren)
        startAcademicCue: function (item) {
            if (!item || !this.academicsEnabled) return false;
            this.academicFreezeActive = true;
            this.academicFreezeTimer = item.duration || 6.0;
            this.activeAcademicCue = item;
            this._cueStartedAt = performance.now();

            if (this.playTendonSnap) this.playTendonSnap();

            const self = this;
            try {
                // Experterna talar spanska. Rösterna sköts av arkad_roster.js (inspelning eller telefonens spanska röst);
                // utan den visas bara texten.
                if ('speechSynthesis' in window && item.voice && window.ArkadRoster && window.ArkadRoster.aktiv) {
                    window.speechSynthesis.cancel();
                    const u = new SpeechSynthesisUtterance(item.voice);
                    const isClaude = item.speaker === 'claude';
                    u.lang = 'en-GB';
                    // Dr. Claude: platt, monoton, klinisk röst. Prof. Gemini: djup akademisk baryton.
                    u.pitch = isClaude ? 0.92 : 0.55;
                    u.rate = isClaude ? 0.96 : 0.92;
                    u.volume = 0.98;
                    u.onend = function () {
                        self.academicFreezeTimer = Math.min(self.academicFreezeTimer, 0.45);
                    };
                    window.speechSynthesis.speak(u);
                }
            } catch (e) {}

            if (this.addLog) this.addLog('⏸️ ' + item.title + ' ' + item.text, item.speaker === 'claude' ? '#80deea' : '#ce93d8');
            return true;
        },

        _checkAcademicTrigger: function (rawDt) {
            if (!this.academicsEnabled) {
                this.academicFreezeActive = false;
                return false;
            }

            if (this.academicFreezeActive) {
                this.academicFreezeTimer -= rawDt;
                if (this.academicFreezeTimer <= 0) {
                    this.academicFreezeActive = false;
                    this.activeAcademicCue = null;
                }
                return true;
            }

            let list = null;
            let t = 0;
            let sceneId = '';

            if (this.phase === 'amputation_anim' && this.amp) {
                list = SCRIPTS.amputation;
                t = this.amp.t;
                sceneId = 'amp';
            } else if (this.phase === 'takeover_anim' && this.usurper) {
                const u = this.usurper;
                if (u.stage === 'pombero_cana_autopsy') {
                    list = SCRIPTS.pombero_autopsy;
                    t = this.pomberoSearchTimer || 0;
                    sceneId = 'pombero';
                } else if (u.stage === 'slaughter') {
                    t = u.timer || 0;
                    const v = u.variant || 0;
                    sceneId = 'usurp_' + v;
                    // Boleadoras (variant 99) har inget eget manus – annars pratade experterna om fel scen
                    list = v === 0 ? SCRIPTS.usurper_spine : (v === 1 ? SCRIPTS.usurper_heart : (v === 2 ? SCRIPTS.usurper_split : (v === 3 ? SCRIPTS.usurper_gut : null)));
                }
            } else if (this.phase === 'enemy_fatality_anim') {
                list = SCRIPTS.piss_fail;
                const st = this.enemyFatalityStage;
                t = (st === 'gut_rip') ? -1 : (st === 'piss_side_stance' ? this.enemyFatalityTimer : (100 + this.enemyFatalityTimer));
                sceneId = 'piss';
            } else if (this.phase === 'sake_diplomacy_anim') {
                list = SCRIPTS.sake_deal;
                t = this.sakeDiplomacyTimer || 0;
                sceneId = 'sake';
            } else {
                this._triggeredAcademicKeys = {};
                return false;
            }

            if (!list) return false;

            for (let i = 0; i < list.length; i++) {
                const item = list[i];
                const key = sceneId + '_' + i;
                // (Pomberos rökpaus flyttar allt efter den; cues med abs:true står på scenens egen klocka)
                const shift = (sceneId === 'pombero' && !item.abs && item.t > (this.POMB_BREAK_AT || 1e9)) ? (this.POMB_SHIFT || 0) : 0;
                if (t >= item.t + shift && !this._triggeredAcademicKeys[key]) {
                    this._triggeredAcademicKeys[key] = true;
                    if (item.when && !item.when(this)) continue;   // kommentaren gäller inte den här hjälten
                    return this.startAcademicCue(item);
                }
            }
            return false;
        },

        drawAcademicCommentators: function (ctx, w, h, realNow) {
            if (!this.academicFreezeActive || !this.activeAcademicCue) return;
            const cue = this.activeAcademicCue;
            const isClaude = cue.speaker === 'claude';

            ctx.save();

            ctx.strokeStyle = isClaude ? 'rgba(77, 208, 225, 0.65)' : 'rgba(255, 213, 79, 0.65)';
            ctx.lineWidth = 4;
            ctx.strokeRect(4, 4, w - 8, h - 8);

            const painted0 = (this.phase === 'takeover_anim' && this.usurper && this.usurper.stage === 'pombero_cana_autopsy') || this.phase === 'enemy_fatality_anim';
            const tagY = painted0 ? 352 : 42;
            ctx.fillStyle = 'rgba(10, 14, 18, 0.88)';
            ctx.fillRect(w - 285, tagY, 268, 30);
            ctx.strokeStyle = '#ff1744';
            ctx.lineWidth = 1.5;
            ctx.strokeRect(w - 285, tagY, 268, 30);
            if (Math.floor(realNow / 450) % 2 === 0) {
                ctx.fillStyle = '#ff1744';
                ctx.fillRect(w - 274, tagY + 7, 5, 16);
                ctx.fillRect(w - 265, tagY + 7, 5, 16);
            }
            ctx.font = 'bold 12px monospace';
            ctx.textAlign = 'left';
            ctx.fillStyle = '#ffd54f';
            ctx.fillText('FREEZE FRAME: EXPERT ANALYSIS (' + Math.ceil(this.academicFreezeTimer) + 's)', w - 252, tagY + 19);

            const boxW = 500, boxH = 126;
            const boxX = isClaude ? 18 : (w - boxW - 18);
            const paintedScene = (this.phase === 'takeover_anim' && this.usurper && this.usurper.stage === 'pombero_cana_autopsy') || this.phase === 'enemy_fatality_anim';
            const boxY = paintedScene ? 44 : (h - boxH - 14); // i de målade scenerna: uppe, så undertexterna syns

            ctx.fillStyle = isClaude ? 'rgba(8, 24, 30, 0.96)' : 'rgba(26, 14, 28, 0.96)';
            ctx.strokeStyle = isClaude ? '#4dd0e1' : '#ffd54f';
            ctx.lineWidth = 3;
            ctx.fillRect(boxX, boxY, boxW, boxH);
            ctx.strokeRect(boxX, boxY, boxW, boxH);

            const targetX = isClaude ? (w * 0.52 + Math.cos(realNow * 0.005) * 14) : (w * 0.44 + Math.cos(realNow * 0.004) * 10);
            const targetY = isClaude ? (h * 0.54 + Math.sin(realNow * 0.005) * 14) : (h * 0.36 + Math.sin(realNow * 0.004) * 10);
            ctx.save();
            ctx.setLineDash([6, 4]);
            ctx.strokeStyle = isClaude ? '#00e5ff' : '#ffd54f';
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.moveTo(isClaude ? (boxX + 95) : (boxX + boxW - 95), boxY + 30);
            ctx.lineTo(targetX, targetY);
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.beginPath();
            ctx.arc(targetX, targetY, 10 + Math.sin(realNow * 0.015) * 3, 0, TAU);
            ctx.stroke();
            ctx.restore();

            const px = isClaude ? (boxX + 52) : (boxX + boxW - 52);
            const py = boxY + 64;
            const mouthMove = Math.abs(Math.sin(realNow * 0.02)) * 3.5;

            if (isClaude) {
                // =============================================================
                // ÖVERLÄKARE DR. CLAUDE – STENANSIKTE (Noll känslor, kliniskt saklig)
                // =============================================================
                ctx.fillStyle = '#eceff1';
                ctx.beginPath(); ctx.ellipse(px, py + 42, 38, 24, 0, Math.PI, 0); ctx.fill();
                // Svart slips & stetoskop
                ctx.fillStyle = '#263238';
                ctx.fillRect(px - 3, py + 26, 6, 16);
                ctx.strokeStyle = '#37474f'; ctx.lineWidth = 3;
                ctx.beginPath(); ctx.arc(px, py + 28, 16, 0, Math.PI); ctx.stroke();

                // Helt uttryckslöst, symmetriskt stenansikte
                ctx.fillStyle = '#dfc4a8';
                ctx.beginPath(); ctx.arc(px, py, 28, 0, TAU); ctx.fill();
                ctx.strokeStyle = '#263238'; ctx.lineWidth = 1.5; ctx.stroke();

                // Stram sidbena & pannspegel
                ctx.fillStyle = '#37474f';
                ctx.beginPath(); ctx.arc(px, py - 6, 28, Math.PI * 1.05, Math.PI * 1.95); ctx.fill();
                ctx.strokeStyle = '#111'; ctx.lineWidth = 3;
                ctx.beginPath(); ctx.moveTo(px - 27, py - 12); ctx.lineTo(px + 27, py - 12); ctx.stroke();
                ctx.fillStyle = '#cfd8dc'; ctx.strokeStyle = '#546e7a'; ctx.lineWidth = 2;
                ctx.beginPath(); ctx.arc(px + 8, py - 18, 8.5, 0, TAU); ctx.fill(); ctx.stroke();
                ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(px + 8, py - 18, 2.8, 0, TAU); ctx.fill();

                // Spikraka, helt horisontella ögonbryn (rör inte en min!)
                ctx.strokeStyle = '#263238'; ctx.lineWidth = 2.5;
                ctx.beginPath();
                ctx.moveTo(px - 19, py - 9); ctx.lineTo(px - 5, py - 9);
                ctx.moveTo(px + 5, py - 9); ctx.lineTo(px + 19, py - 9);
                ctx.stroke();

                // Halvslutna, kliniskt iskalla ögon bakom stålbågade glasögon
                ctx.strokeStyle = '#455a64'; ctx.lineWidth = 1.8;
                ctx.strokeRect(px - 19, py - 7, 15, 9);
                ctx.strokeRect(px + 4, py - 7, 15, 9);
                ctx.fillStyle = '#111';
                ctx.beginPath(); ctx.arc(px - 11.5, py - 2.5, 1.8, 0, TAU); ctx.arc(px + 11.5, py - 2.5, 1.8, 0, TAU); ctx.fill();

                // Minimalt rörlig, spikrak mun
                ctx.fillStyle = '#263238';
                ctx.fillRect(px - 9, py + 13, 18, 1.5 + mouthMove * 0.5);
            } else {
                // =============================================================
                // PSYKIATRIPROFESSOR GEMINI (Tweedkavaj, fluga, glasögon & pipa)
                // =============================================================
                ctx.fillStyle = '#4e342e';
                ctx.beginPath(); ctx.ellipse(px, py + 42, 38, 24, 0, Math.PI, 0); ctx.fill();
                ctx.fillStyle = '#b71c1c';
                ctx.beginPath();
                ctx.moveTo(px, py + 26); ctx.lineTo(px - 10, py + 21); ctx.lineTo(px - 10, py + 31);
                ctx.moveTo(px, py + 26); ctx.lineTo(px + 10, py + 21); ctx.lineTo(px + 10, py + 31);
                ctx.fill();

                ctx.fillStyle = '#d7a98c';
                ctx.beginPath(); ctx.arc(px, py, 28, 0, TAU); ctx.fill();
                ctx.fillStyle = '#546e7a';
                ctx.beginPath(); ctx.arc(px, py + 4, 27, 0.15, Math.PI - 0.15); ctx.fill();

                ctx.strokeStyle = '#ffd54f'; ctx.lineWidth = 2.2;
                ctx.beginPath(); ctx.arc(px - 11, py - 4, 8, 0, TAU); ctx.stroke();
                ctx.beginPath(); ctx.arc(px + 11, py - 4, 8, 0, TAU); ctx.stroke();
                ctx.beginPath(); ctx.moveTo(px - 3, py - 4); ctx.lineTo(px + 3, py - 4); ctx.stroke();

                ctx.fillStyle = '#111';
                ctx.beginPath(); ctx.arc(px - 11, py - 4, 2.2, 0, TAU); ctx.arc(px + 11, py - 4, 2.2, 0, TAU); ctx.fill();
                ctx.strokeStyle = '#37474f'; ctx.lineWidth = 2.5;
                ctx.beginPath(); ctx.moveTo(px - 18, py - 14); ctx.quadraticCurveTo(px - 11, py - 19, px - 4, py - 14); ctx.stroke();

                ctx.fillStyle = '#2b1212';
                ctx.fillRect(px - 7, py + 11, 14, 2 + mouthMove * 0.8);
                ctx.strokeStyle = '#3e2723'; ctx.lineWidth = 4;
                ctx.beginPath(); ctx.moveTo(px - 8, py + 13); ctx.lineTo(px - 32, py + 18); ctx.stroke();
                ctx.fillStyle = '#4e342e';
                ctx.fillRect(px - 36, py + 10, 8, 11);
                const pSmokeY = (realNow * 0.025) % 24;
                ctx.fillStyle = 'rgba(180, 200, 230, ' + (0.6 - pSmokeY / 40) + ')';
                ctx.beginPath(); ctx.arc(px - 32 - pSmokeY * 0.3, py + 6 - pSmokeY, 3 + pSmokeY * 0.25, 0, TAU); ctx.fill();
            }

            const textX = isClaude ? (boxX + 98) : (boxX + 14);
            const maxW = boxW - 112;
            ctx.textAlign = 'left';
            ctx.font = 'bold 13.5px Georgia';
            ctx.fillStyle = isClaude ? '#4dd0e1' : '#ffd54f';
            ctx.fillText(cue.title, textX, boxY + 22);

            ctx.font = 'italic 12.8px Georgia';
            ctx.fillStyle = '#f5f5f5';
            const words = cue.text.split(' ');
            let line = '', ly = boxY + 42;
            for (let i = 0; i < words.length; i++) {
                const test = line + words[i] + ' ';
                if (ctx.measureText(test).width > maxW && line.length > 0) {
                    ctx.fillText(line, textX, ly);
                    line = words[i] + ' ';
                    ly += 17;
                } else {
                    line = test;
                }
            }
            if (line) ctx.fillText(line, textX, ly);

            ctx.font = '10.5px monospace';
            ctx.fillStyle = '#ffd54f';
            ctx.fillText(
                '⏸️ SCENE PAUSED WHILE THE EXPERT SPEAKS (Click / [SPACE] to continue)',
                textX, boxY + boxH - 8
            );

            ctx.restore();
        }
    });

    const wrapFreezeUpdate = (fnName) => {
        const orig = window.EliteMelee[fnName];
        if (!orig) return;
        window.EliteMelee[fnName] = function (rawDt, now) {
            if (this.academicFreezeActive) return;
            return orig.apply(this, arguments);
        };
    };

    wrapFreezeUpdate('updateTakeoverSequence');
    wrapFreezeUpdate('updatePomberoSakeDiplomacy');
    wrapFreezeUpdate('updateEnemyFatalitySequence');
    wrapFreezeUpdate('updateAmputation');
    wrapFreezeUpdate('updateGoreExtras');
    wrapFreezeUpdate('updateParticles');

    // FIX #5: Det här är nu det ENDA stället som räknar ner frysbilden och ritar experterna.
    // (Förut gjordes det även i 3D-renderaren, så timern tickade dubbelt så fort i 3D-läge.)
    const origRender = window.EliteMelee.renderArena;
    window.EliteMelee.renderArena = function (now) {
        const rawDt = this._frameDt || 0.016;
        const isFrozen = this._checkAcademicTrigger(rawDt);
        if (!isFrozen) {
            this._frozenSceneTime = now;
        }
        if (origRender) {
            // 1:a argumentet = frusen scentid, 2:a = verklig tid (så 3D-kameran kan svepa runt den frysta scenen)
            origRender.call(this, isFrozen ? (this._frozenSceneTime || now) : now, now);
        }
        if (this.ctx && this.canvas) {
            this.drawAcademicCommentators(this.ctx, this.canvas.width, this.canvas.height, now);
        }
    };

    window.addEventListener('keydown', (e) => {
        if (e.code === 'Space' && window.EliteMelee && window.EliteMelee.academicFreezeActive) {
            e.preventDefault();
            window.EliteMelee.skipAcademicFreeze();
        }
    });

    const origUI = window.EliteMelee.buildOverlayUI;
    window.EliteMelee.buildOverlayUI = function () {
        if (origUI) origUI.apply(this, arguments);
        if (this.canvas) {
            this.canvas.addEventListener('mousedown', () => {
                if (this.academicFreezeActive) this.skipAcademicFreeze();
            });
        }
        // FIX #8: knappen hamnade förut i en 34 px stor dekorationshörna i V5-gränssnittet
        const btnBar = document.querySelector('#melee-ui .mkv5-demo-bar') || document.querySelector('#melee-ui canvas')?.parentElement?.querySelector('div');
        if (btnBar && !document.getElementById('mk-btn-academics')) {
            const btn = document.createElement('button');
            btn.id = 'mk-btn-academics';
            btn.style.cssText = 'padding:3px 7px;font-size:0.71rem;background:#6a1b9a;color:#ffd54f;cursor:pointer;font-weight:bold;border:1px solid #ffd54f;';
            btn.textContent = '🎓 Commentators (Freeze): ON';
            btn.onclick = () => window.EliteMelee.toggleAcademics();
            btnBar.appendChild(btn);
        }
    };
})();
