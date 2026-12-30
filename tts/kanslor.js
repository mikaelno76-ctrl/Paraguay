/* Känslan på varje replik, och könet på varje röst. Exporten stoppar om någon replik saknar känsla. */
'use strict';
var K = {
  va: ['varm', 'warm and tender'], lu: ['lugn', 'calm and even'], gl: ['glad', 'glad, smiling'], led: ['ledsen', 'sad, subdued'],
  so: ['sorgsen och långsam', 'grieving, very slow and quiet, long pauses'], gr: ['gråtfärdig', 'on the verge of tears, voice breaking'],
  ar: ['arg', 'angry, forceful'], ra: ['rasande', 'furious, shouting with despair'], ir: ['irriterad', 'irritated, curt'],
  hot: ['hotfull', 'quietly threatening'], le: ['likgiltig', 'indifferent, flat'], tr_: ['uttråkad', 'bored, going through the motions'],
  tt: ['trött', 'weary, drained'], all: ['allvarlig', 'serious and deliberate'], sp: ['spydig', 'sarcastic, with an edge'],
  torr: ['torr', 'dry and deadpan'], road: ['road', 'amused, playful'], angel: ['angelägen', 'urgent and earnest'],
  br: ['ropar', 'shouting urgently'], viska: ['viskar', 'whispering'], rad: ['rädd', 'frightened'], nerv: ['nervös', 'nervous, hesitant'],
  forv: ['förvånad', 'surprised'], mi: ['misstänksam', 'wary, suspicious'], ho: ['hoppfull', 'hopeful'],
  st: ['stolt', 'proud, confident'], myst: ['hemlighetsfull', 'mysterious, lowered voice'], eld: ['eldig', 'fiery, passionate'],
  slug: ['slug', 'sly, ingratiating'], hem: ['försiktig', 'secretive, careful'], vi: ['lågmäld', 'low, confiding'],
  lt: ['lättad', 'relieved'], bes: ['bestämd', 'firm and resolute'], tri: ['triumferande', 'triumphant']
};
var KVINNA = ['berattare', 'ask_gomez', 'ask_villalba', 'sjh_isabel', 'lapp'], BARN = ['sjh_pojken'];

// id (eller början av id, med *) → känslokod
var M = {};
function satt(kod, ids) { ids.split(' ').forEach(function (i) { M[i] = kod; }); }
// inledningen och sluten
satt('va', 'intro_01 intro_05 slut_sjukhus slut_station_mildare');
satt('lu', 'intro_02 intro_03 intro_04 intro_07 slut_station_svard slut_station_folket');
satt('all', 'intro_06 intro_08 intro_11 slut_historia slut_exil slut_fred_land slut_fred_1866');
satt('so', 'intro_09 slut_station_historia');
satt('led', 'intro_10 slut_fred_lopez slut_station_bordet');
satt('ho', 'slut_station_flickan slut_mildare');
satt('tri', 'slut_militar'); satt('st', 'slut_diplomati slut_demokrati'); satt('va', 'slut_dolt');
// ångaren och sjöslaget
satt('torr', 'maskin_eldare'); satt('gl', 'maskin_framme');
satt('nerv', 'resa_samtal_01 resa_samtal_03'); satt('sp', 'resa_samtal_02 resa_samtal_04');
satt('br', 'resa_kanon resa_grund resa_krock sjo_anfall sjo_eld sjo_aentring sjo_traff sjo_barroso sjo_loss sjo_sjunker sjo_grund');
satt('lt', 'resa_tyst'); satt('lu', 'resa_vand'); satt('tri', 'sjo_erovrad'); satt('so', 'sjo_slut');
// slagen
satt('br', 'forst_*'); satt('all', 'brief_*');
satt('tri', 'efter_bellaco_lysande efter_tuyuti_lysande efter_curupayty_lysande efter_h_patria_lysande efter_h_paysandu_lysande');
satt('lt', 'efter_bellaco_seger efter_tuyuti_seger efter_curupayty_seger efter_h_patria_seger efter_h_paysandu_seger');
satt('all', 'efter_bellaco_taktisk efter_tuyuti_taktisk efter_curupayty_taktisk efter_h_patria_taktisk efter_h_paysandu_taktisk');
satt('led', 'efter_bellaco_nederlag efter_tuyuti_nederlag efter_curupayty_nederlag efter_h_patria_nederlag efter_h_paysandu_nederlag');
// kriget
satt('all', 'krig_*'); satt('lu', 'krig_prolog_1 krig_val_ns_1 krig_val_kolonn_1'); satt('angel', 'krig_val_ns_2 krig_val_kolonn_2 krig_val_curupayty_2 krig_val_budet_2 krig_val_lopez_2');
satt('ho', 'krig_h_brevet_1 krig_h_brevet_2'); satt('so', 'krig_acosta_1 krig_acosta_2 krig_acosta_3 krig_acosta_4');
// Åskstenen
satt('lu', 'ask_flod_01 ask_flod_04 ask_djungel_01 ask_tempel_01 ask_final_06');
satt('torr', 'ask_flod_02 ask_flod_03 ask_flod_05 ask_flod_06 ask_flod_10 ask_flod_12 ask_over_04 ask_tempel_02 ask_tempel_03 ask_final_01');
satt('forv', 'ask_flod_07'); satt('lu', 'ask_flod_08'); satt('ir', 'ask_flod_09 ask_flod_11');
satt('br', 'ask_over_01'); satt('road', 'ask_over_02'); satt('nerv', 'ask_over_03 ask_djungel_02 ask_final_04');
satt('myst', 'ask_djungel_03 ask_final_02'); satt('bes', 'ask_djungel_04 ask_final_05'); satt('mi', 'ask_final_03');
satt('viska', 'ask_lager_01'); satt('road', 'ask_lager_02'); satt('tt', 'ask_lagerefter_01 ask_lagerefter_06');
satt('lu', 'ask_lagerefter_02'); satt('ir', 'ask_lagerefter_03'); satt('mi', 'ask_lagerefter_04'); satt('sp', 'ask_lagerefter_05');
satt('br', 'ask_rop_* ask_djungel_rop_* ask_lager_rop_* ask_tempel_rop_port ask_tempel_rop_port2');
satt('lt', 'ask_rop_fri_1 ask_rop_fri_2 ask_lager_rop_bom ask_tempel_rop_dorr');
satt('torr', 'ask_djungel_rop_avadod ask_tempel_rop_forsta ask_tempel_rop_spjut ask_tempel_rop_bossa ask_tempel_rop_fyllt ask_tempel_rop_kapten');
satt('lu', 'ask_djungel_rop_marke ask_tempel_rop_sol ask_tempel_rop_mane ask_tempel_rop_bada ask_tempel_rop_last');
satt('mi', 'ask_tempel_rop_hopp');
// lägerelden: torrt skryt, och var och en på sitt sätt
satt('torr', 'ask_eld_*');
satt('lu', 'ask_eld_intro_1 ask_eld_takeda_b1 ask_eld_takeda_b3'); satt('all', 'ask_eld_intro_2 ask_eld_sist_2'); satt('myst', 'ask_eld_intro_4 ask_eld_arandu_b1 ask_eld_arandu_b3 ask_eld_arandu_s2 ask_eld_sist_1');
satt('st', 'ask_eld_intro_3 ask_eld_rojas_b1 ask_eld_rojas_b3 ask_eld_rojas_s2 ask_eld_villalba_b1 ask_eld_gomez_b1 ask_eld_sist_3'); satt('road', 'ask_eld_rojas_b2_x ask_eld_bloom_b2 ask_eld_villalba_b2 ask_eld_villalba_s1 ask_eld_gomez_b2');
satt('ir', 'ask_eld_villalba_b3'); satt('hot', 'ask_eld_villalba_s2'); satt('mi', 'ask_eld_rojas_s1 ask_eld_rojas_s3 ask_eld_arandu_b2 ask_eld_arandu_s1'); satt('forv', 'ask_eld_takeda_b2 ask_eld_takeda_s1 ask_eld_bloom_s1');
// sjukhuset
satt('all', 'sjh_*');
satt('tt', 'sjh_in2 sjh_lager2'); satt('va', 'sjh_liten sjh_ut2 sjh_vag3 sjh_vag5 sjh_kast sjh_lyft1 sjh_lyft2');
satt('bes', 'sjh_tystforst sjh_ut4 sjh_rojas1 sjh_rojas2 sjh_lager3'); satt('gr', 'sjh_blek2 sjh_lofte1 sjh_lofte3 sjh_famn3');
satt('nerv', 'sjh_ont1 sjh_blek1'); satt('led', 'sjh_ont2 sjh_as2 sjh_hand sjh_famn1 sjh_famn2 sjh_efter');
satt('lu', 'sjh_ont3 sjh_vag1 sjh_vag2 sjh_vag4 sjh_vag6 sjh_as1 sjh_kok1 sjh_kok2 sjh_port2');
satt('ra', 'sjh_kok3 sjh_kok4'); satt('br', 'sjh_alto'); satt('hot', 'sjh_rojas3'); satt('angel', 'sjh_fangen');
satt('va', 'sjh_fange3 sjh_port4 sjh_port5 sjh_tom'); satt('bes', 'sjh_lofte2');

module.exports = {
  K: K,
  kon: function (roll) { return BARN.indexOf(roll) >= 0 ? 'barn (pojke)' : KVINNA.indexOf(roll) >= 0 ? 'kvinna' : 'man'; },
  kansla: function (id) {
    if (M[id]) return M[id];
    var b = null; Object.keys(M).forEach(function (k) { if (k.slice(-1) === '*' && id.indexOf(k.slice(0, -1)) === 0 && (!b || k.length > b.length)) b = k; });
    return b ? M[b] : null;
  }
};
