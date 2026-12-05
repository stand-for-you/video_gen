"""VOICE LIST - what this machine can actually speak with, and what the story is using.

Usage (work folder):
    python3 tools/voices_list.py            # installed voices, grouped, + the cast in story/voices.py
    python3 tools/voices_list.py --check    # only check the cast; exit 1 if a voice is not installed
    python3 tools/voicecast.py              # the six permanent voices, printed (no model needed)

It also checks the cast against THE SIX PERMANENT VOICES in tools/voicecast.py - the channel's own
voices, which a story may add to but never recast. A recast one fails here and in tools/selftest.py.

Run this BEFORE choosing a cast. Picking a voice that is not in the model file fails in the middle
of narration, after the model has already been loaded and some lines have been spoken.

Kokoro voice names read like this:  a|b  f|m  _name
    a = American English, b = British English      f = female, m = male
So af_nicole is American female, bm_george is British male.
"""
from __future__ import annotations
import importlib
import os
import sys

sys.path[:0] = ['story', '.', os.path.dirname(os.path.abspath(__file__))]
import voicecast  # noqa: E402  - the channel's six permanent voices
MODELS = os.environ.get('KOKORO_DIR', 'models')


def installed():
    from kokoro_onnx import Kokoro
    k = Kokoro(f'{MODELS}/kokoro-v1.0.onnx', f'{MODELS}/voices-v1.0.bin')
    return sorted(k.get_voices())


def cast():
    try:
        v = importlib.import_module('voices')
    except ModuleNotFoundError:
        return {}, {}, {}
    return getattr(v, 'VOICES', {}), getattr(v, 'PITCH', {}), getattr(v, 'SPEAKER_NAMES', {})


def group(names):
    out = {'American female': [], 'American male': [], 'British female': [], 'British male': [], 'other': []}
    for n in names:
        if len(n) > 2 and n[2] == '_' and n[0] in 'ab' and n[1] in 'fm':
            key = ('American' if n[0] == 'a' else 'British') + (' female' if n[1] == 'f' else ' male')
            out[key].append(n)
        else:
            out['other'].append(n)
    return {k: v for k, v in out.items() if v}


def main():
    check_only = '--check' in sys.argv
    try:
        names = installed()
    except Exception as e:
        print('could not open the Kokoro model in %r: %s' % (MODELS, e))
        print('run engine/setup.sh first, or set KOKORO_DIR to the folder holding kokoro-v1.0.onnx')
        return 1
    VOICES, PITCH, SPEAKERS = cast()
    if not check_only:
        print('%d voices installed:' % len(names))
        for k, v in group(names).items():
            print('  %-16s %s' % (k, ', '.join(v)))
        print()
    if not VOICES:
        print('story/voices.py has no VOICES - the permanent cast is used as it stands:')
        print(voicecast.table())
        VOICES = {**voicecast.PERMANENT, **voicecast.OPTIONAL}
        PITCH, SPEAKERS = voicecast.PITCH, voicecast.SPEAKER_NAMES
    print('the cast in story/voices.py  (* = one of the six permanent voices, never recast):')
    bad = 0
    for tag, (name, speed) in VOICES.items():
        ok = name in names
        bad += 0 if ok else 1
        p = PITCH.get(tag)
        print('  %s%-9s %-14s speed %-5s %s%s %s'
              % ('*' if tag in voicecast.LOCKED else ' ', tag, name, speed,
                 ('pitch %s  ' % p) if p else '',
                 ('as "%s"' % SPEAKERS[tag]) if SPEAKERS.get(tag) else '',
                 'OK' if ok else '** NOT INSTALLED **'))
    if 'nar' not in VOICES:
        print('  ** no "nar" tag: the narrator is what the Reel forces every line to **')
        bad += 1
    # THE PERMANENT CAST: the channel's six voices, checked the same way the faces are
    for problem in voicecast.check(VOICES):
        print('  ** permanent cast: %s **' % problem)
        bad += 1
    print('VOICE CAST:', 'FAIL' if bad else 'PASS')
    return 1 if bad else 0


if __name__ == '__main__':
    sys.exit(main())
