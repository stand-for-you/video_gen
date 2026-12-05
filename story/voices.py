# VOICE CAST for Eyeless Jack (Kit p).
# Keeps the SIX permanent voices in tools/voicecast.py untouched (policy 1A).
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'tools'))
from voicecast import PERMANENT, OPTIONAL                      # noqa: E402
from voicecast import PITCH as BASE_PITCH                      # noqa: E402
from voicecast import SPEAKER_NAMES as BASE_NAMES              # noqa: E402

VOICES = {
    **PERMANENT,
    **OPTIONAL,
}

PITCH = {**BASE_PITCH}

SPEAKER_NAMES = {
    **BASE_NAMES,
    'man': 'MITCH',
    'ally': 'EDWIN',
    'oldman': 'DOCTOR',
    'stranger': 'ARCHIVE',
}

SAY = [
    ('DeviantArt', 'Deviant Art'),
    ('Pirate-Cashoo', 'Pirate Cashoo'),
    ('nickteezy408', 'nick teezy four oh eight'),
    ('Azelf5000', 'Azelf five thousand'),
    ('Mrcreepypasta', 'Mister Creepy Pasta'),
    ('Creepypasta', 'Creepy pasta'),
    ('crewsatures', 'creatures'),
    ('4chan', 'four chan'),
    ('/v/', 'slash vee'),
    ('El Cucoy', 'El Coocoy'),
    ('El Coco', 'El Co-co'),
    ('Francisco Goya', 'Francisco Goya'),
    ('Tooms', 'Tooms'),
    ('X-Files', 'Ex Files'),
    ('1991', 'nineteen ninety one'),
    ('2009', 'two thousand nine'),
    ('2010', 'two thousand ten'),
    ('2012', 'two thousand twelve'),
    ('25th', 'twenty fifth'),
    ('19th', 'nineteenth'),
    ('7th', 'seventh'),
]

GAP, BEAT_GAP, CHAP_GAP = 0.28, 0.38, 0.50
