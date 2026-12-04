# VOICE CAST for The Backrooms (Kit o).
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
    'lady': 'RECEPTIONIST',
    'stranger': 'ARCHIVE',
}

SAY = [
    ('4chan', 'four chan'),
    ('/x/', 'slash ex'),
    ('/r/Greentext', 'r slash green text'),
    ('r/Truebackrooms', 'r slash true backrooms'),
    ('r/backrooms', 'r slash backrooms'),
    ('yourdndguy', 'your D and D guy'),
    ('noclipping', 'no clipping'),
    ('noclip', 'no clip'),
    ('Dr. Pebins', 'Doctor Pebins'),
    ('M.R. James', 'M R James'),
    ('1408', 'fourteen oh eight'),
    ('Windows XP', 'Windows X P'),
    ('12:15', 'twelve fifteen'),
    ('12:30', 'twelve thirty'),
]

GAP, BEAT_GAP, CHAP_GAP = 0.28, 0.38, 0.50
