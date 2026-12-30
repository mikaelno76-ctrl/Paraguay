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
    'bord_silvestre': 'Algenib', 'bord_ramon': 'Orus', 'bord_kai': 'Puck', 'bord_toro': 'Fenrir', 'bord_practico': 'Charon',
}

def cell(s):
    return re.sub(r'\s+', ' ', s).replace('|', '/').strip()

def bygg(rader, roller):
    ut, nr = ['# Fälttåget 1864–1870, för AI Voice Studio', ''], 0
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
# Tillägget: det som ännu inte finns inspelat i ljud/tal
try:
    klara = set(json.load(open(os.path.join(ROT, 'ljud', 'tal', 'manifest.json'), encoding='utf-8'))['rader'])
except Exception:
    klara = set()
nya = [r for r in m['rader'] if r['id'] not in klara]
open(os.path.join(mapp, 'voicestudio_tillagg.md'), 'w', encoding='utf-8').write(bygg(nya, m['roller']))
print('voicestudio_tillagg.md', len(nya), 'repliker,', sum(len(r['text']) for r in nya), 'tecken')
exp = [r for r in m['rader'] if r['id'].startswith('ark_')]
open(os.path.join(mapp, 'voicestudio_experter.md'), 'w', encoding='utf-8').write(bygg(exp, m['roller']))
print('voicestudio_experter.md', len(exp), 'repliker,', sum(len(r['text']) for r in exp), 'tecken')
for namn, rader in [('voicestudio_prov.md', [r for r in m['rader'] if r['id'] in prov]), ('voicestudio_allt.md', m['rader'])]:
    open(os.path.join(mapp, namn), 'w', encoding='utf-8').write(bygg(rader, m['roller']))
    print(namn, len(rader), 'repliker')
