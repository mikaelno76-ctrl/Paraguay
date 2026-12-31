#!/usr/bin/env python3
"""Gör manus som appen AI Voice Studio (repot tts-app) kan importera.

Appen väljer röst efter rubrikens ordningsnummer ("## ..."), ur en lista med nio Gemini-röster.
Tomma rubriker läggs därför in så att varje roll får en röst med rätt kön.
Kör efter exportera.js: python3 tts/till_voicestudio.py
"""
import json, os, re
ROT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
APP = ['Charon', 'Algenib', 'Orus', 'Iapetus', 'Gacrux', 'Kore', 'Aoede', 'Puck', 'Fenrir']
ROST = {
    'berattare': 'Gacrux', 'ask_gomez': 'Kore', 'ask_villalba': 'Aoede', 'sjh_isabel': 'Aoede', 'lapp': 'Kore', 'sjh_pojken': 'Aoede',
    'mitre': 'Iapetus', 'lopez': 'Algenib', 'officer': 'Orus',
    'meza': 'Iapetus', 'general': 'Algenib', 'utkik': 'Puck', 'lots': 'Orus', 'kanonjar': 'Fenrir', 'matros': 'Charon', 'eldare': 'Puck', 'bud': 'Puck',
    'ask_rojas': 'Orus', 'ask_bloom': 'Charon', 'ask_arandu': 'Algenib', 'ask_takeda': 'Iapetus', 'ask_capitao': 'Fenrir', 'ask_soldat': 'Puck',
    'sjh_sergeant': 'Algenib', 'sjh_fange': 'Puck',
    'tamoi': 'Algenib', 'ryttare': 'Fenrir', 'ayala': 'Puck', 'montonero': 'Charon', 'medina': 'Iapetus', 'donnadie': 'Algenib', 'ocampos': 'Puck',
    'genes': 'Charon', 'cuati': 'Iapetus', 'soldat': 'Puck',
    'drclaude': 'Iapetus', 'profgemini': 'Algenib',
    'perez': 'Fenrir', 'tomas': 'Puck',
    'chile_rencoret': 'Iapetus', 'chile_urrutia': 'Fenrir',
    'chile_lagos': 'Puck', 'chile_machuca': 'Charon', 'chile_recabarren': 'Kore', 'chile_fuenzalida': 'Iapetus', 'chile_sjuk': 'Fenrir', 'chile_sjuk_kvinna': 'Aoede',
    'bord_silvestre': 'Algenib', 'bord_ramon': 'Orus', 'bord_kai': 'Puck', 'bord_toro': 'Fenrir', 'bord_practico': 'Charon',
}

def cell(s):
    return re.sub(r'\s+', ' ', s).replace('|', '/').strip()

def bygg(rader, roller, rubrik='Fälttåget 1864–1870, för AI Voice Studio'):
    ut, nr = ['# ' + rubrik, ''], 0
    for roll in dict.fromkeys(r['roll'] for r in rader):
        mal = APP.index(ROST[roll])
        while nr % len(APP) != mal:
            ut += ['## –', '']; nr += 1
        ut += ['## ' + cell(roller[roll]['namn']), '', '| filnamn | replik | regi |', '|---|---|---|']
        ut += ['| %s | %s | %s |' % (r['id'], cell(r['text']), cell(r['stil'])) for r in rader if r['roll'] == roll]
        ut.append(''); nr += 1
    return '\n'.join(ut)

m = json.load(open(os.path.join(ROT, 'tts', 'manus.json'), encoding='utf-8'))
mapp = os.path.join(ROT, 'docs', 'tal')
prov = ['intro_01', 'mitre_l2', 'sjh_lofte1', 'besok_templet_1', 'ask_flod_04', 'kanot_1']
# Tillägget: det som ännu inte finns inspelat, det som har fått ny text sedan inspelningen, och omtagningarna.
# Närstridens kommentatorer (ark_*) ligger i ljud/roster/ utan ark_, resten i ljud/tal/.
from gor_tal import fingeravtryck
OMTAG = set()      # id:n som ska läsas om fast texten och regin är desamma. Ta bort dem när den nya inspelningen ligger på plats.
try:
    klara = json.load(open(os.path.join(ROT, 'ljud', 'tal', 'manifest.json'), encoding='utf-8'))['rader']
except Exception:
    klara = {}
def inspelad(r):
    if r['id'].startswith('ark_'):
        return os.path.exists(os.path.join(ROT, 'ljud', 'roster', r['id'][4:] + '.mp3'))
    return r['id'] in klara and r['id'] not in OMTAG and klara[r['id']]['hash'] == fingeravtryck(r, m['modell'])
nya = [r for r in m['rader'] if not inspelad(r)]
open(os.path.join(mapp, 'voicestudio_tillagg.md'), 'w', encoding='utf-8').write(bygg(nya, m['roller']) if nya else '# Fälttåget 1864–1870, för AI Voice Studio\n\nInget att spela in just nu: varje replik i manuset är inspelad.\n')
print('voicestudio_tillagg.md', len(nya), 'repliker,', sum(len(r['text']) for r in nya), 'tecken')
# Uppgraderingen i december 2026: de nya delarna av Chileresan och lägerelden (tts/spanska/del14.json),
# och sist de fem avbrotten vid elden mitt i närstriden. De fem hör till arkadens röster och ska ligga i ljud/roster/.
RO = 'in Latin American Spanish, dry and laconic officer, deadpan, Paraguayan accent. Emotion: '
VI = 'in Latin American Spanish, a quick, alert and slightly unsettling sharpshooter, Paraguayan accent. Emotion: '
ELD = [
    ('eld_rojas_1', 'ask_rojas', 'Esperá, esperá. No nos olvidemos de lo que pasó cuando ella lo vio.', RO + 'amused, enjoying himself, interrupting'),
    ('eld_rojas_2', 'ask_rojas', 'Se quedó clavada en el lugar. Y dijo, con una voz que nunca le había oído:', RO + 'amused, drawing it out like a storyteller'),
    ('eld_villalba_1', 'ask_villalba', 'Rojas. Cuidá muy bien esa lengua, carajo.', VI + 'quietly threatening, low and slow, a look that could kill'),
    ('eld_villalba_2', 'ask_villalba', 'Está bien. Pero andá sabiendo, Rojas: tarde o temprano te voy a dar una trompada.', VI + 'cold and matter-of-fact, a promise rather than a threat'),
    ('eld_villalba_3', 'ask_villalba', 'Y ahora cuento yo. Lo que pasó después fue esto.', VI + 'firm, taking the story back'),
]
del14 = set(json.load(open(os.path.join(ROT, 'tts', 'spanska', 'del14.json'), encoding='utf-8')))
upp = [r for r in m['rader'] if r['id'] in del14] + [{'id': i, 'roll': ro, 'text': t, 'stil': s} for i, ro, t, s in ELD]
open(os.path.join(mapp, 'voicestudio_uppgradering.md'), 'w', encoding='utf-8').write(bygg(upp, m['roller'], 'Fälttåget 1864–1870: uppgraderingen (Chileresans nya delar och lägerelden), för AI Voice Studio'))
print('voicestudio_uppgradering.md', len(upp), 'repliker,', sum(len(r['text']) for r in upp), 'tecken')
exp = [r for r in m['rader'] if r['id'].startswith('ark_')]
open(os.path.join(mapp, 'voicestudio_experter.md'), 'w', encoding='utf-8').write(bygg(exp, m['roller']))
print('voicestudio_experter.md', len(exp), 'repliker,', sum(len(r['text']) for r in exp), 'tecken')
for namn, rader in [('voicestudio_prov.md', [r for r in m['rader'] if r['id'] in prov]), ('voicestudio_allt.md', m['rader'])]:
    open(os.path.join(mapp, namn), 'w', encoding='utf-8').write(bygg(rader, m['roller']))
    print(namn, len(rader), 'repliker')
