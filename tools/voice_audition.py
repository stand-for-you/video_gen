"""VOICE AUDITION - hear every voice before casting one, instead of picking a name off a list.

Usage (work folder, after setup.sh has fetched the Kokoro model):
    python3 tools/voice_audition.py                  # every English voice, one sample line each
    python3 tools/voice_audition.py --all            # include the non-English voices too
    python3 tools/voice_audition.py --line narrator  # the sample line for a role: narrator|you|creature|child|ally
    python3 tools/voice_audition.py --text "..."     # your own line
    python3 tools/voice_audition.py --only af_,bm_   # only voices whose name starts with one of these

WHAT IT WRITES
    qa/voices/<voice>.wav        one file per voice
    qa/voices/_ALL.wav           every voice in a row, each introduced by name - play this one
    qa/voices/index.txt          the printed table, to read while listening

WHY A SINGLE FILE TOO
A folder of 28 wavs is not a thing anybody listens to. `_ALL.wav` says "American female, Nicole",
then speaks the line in that voice, then moves on - so the whole cast can be judged in one play,
and the one you want can be found again by name.

WHICH VOICES ARE REAL
Only the voices inside the installed model file exist. This tool reads them from the model, so the
list it prints is the truth for THIS machine - never cast from a remembered name.
"""
from __future__ import annotations
import os
import sys

sys.path[:0] = [os.path.dirname(os.path.abspath(__file__))]
MODELS = os.environ.get('KOKORO_DIR', 'models')
OUT = 'qa/voices'

# A line per role. They are deliberately different lengths and moods: a voice that suits a narrator
# often cannot carry a frightened line, and that only shows up when you hear it try.
LINES = {
    'narrator': 'He said the house had been empty for years. That was the first thing he got wrong.',
    'you': 'I did not move. I could hear it breathing on the other side of the door.',
    'creature': 'You left the door open. I have been waiting a very long time to be asked in.',
    'child': 'Mummy says there is nobody in the garden. But I can see him from my window.',
    'ally': 'Get out of the house. Do not stop, do not look behind you, just run.',
}

GROUPS = {'af': 'American female', 'am': 'American male', 'bf': 'British female', 'bm': 'British male'}


def pretty(v: str) -> str:
    """'af_nicole' -> ('American female', 'Nicole')"""
    if len(v) > 3 and v[2] == '_' and v[:2] in GROUPS:
        return '%s, %s' % (GROUPS[v[:2]], v[3:].capitalize())
    return v.replace('_', ' ')


def main() -> int:
    a = sys.argv[1:]
    want_all = '--all' in a
    text = None
    if '--text' in a:
        text = a[a.index('--text') + 1]
    role = a[a.index('--line') + 1] if '--line' in a else 'narrator'
    if text is None:
        text = LINES.get(role, LINES['narrator'])
    only = [p for p in (a[a.index('--only') + 1].split(',') if '--only' in a else []) if p]

    try:
        from kokoro_onnx import Kokoro
        import numpy as np
        import soundfile as sf
    except ImportError as e:
        print('missing a package (%s). Run engine/setup.sh first.' % e)
        return 1
    model = '%s/kokoro-v1.0.onnx' % MODELS
    if not os.path.exists(model):
        print('no %s - run engine/setup.sh to fetch the Kokoro model' % model)
        return 1
    k = Kokoro(model, '%s/voices-v1.0.bin' % MODELS)

    voices = sorted(k.get_voices())
    if not want_all:
        voices = [v for v in voices if v[:2] in GROUPS]     # English only: the rest speak English badly
    if only:
        voices = [v for v in voices if any(v.startswith(p) for p in only)]
    if not voices:
        print('no voices matched')
        return 1

    os.makedirs(OUT, exist_ok=True)
    print('auditioning %d voice(s) with the %s line:' % (len(voices), role))
    print('  "%s"' % text)
    print()
    rows, joined, sr = [], [], 24000
    for v in voices:
        intro, _ = k.create('%s.' % pretty(v), voice=v, speed=1.0, lang='en-us')
        line, sr = k.create(text, voice=v, speed=1.05, lang='en-us')
        sf.write('%s/%s.wav' % (OUT, v), line, sr)
        gap = np.zeros(int(sr * 0.45), dtype=line.dtype)
        joined.extend([intro, np.zeros(int(sr * 0.2), dtype=line.dtype), line, gap])
        secs = len(line) / sr
        rows.append('%-14s %-20s %5.1fs  %s/%s.wav' % (v, pretty(v), secs, OUT, v))
        print('  ' + rows[-1])
    sf.write('%s/_ALL.wav' % OUT, np.concatenate(joined), sr)
    with open('%s/index.txt' % OUT, 'w', encoding='utf-8') as f:
        f.write('line: %s\n\n' % text)
        f.write('\n'.join(rows) + '\n')
    print()
    print('PLAY THIS: %s/_ALL.wav  (every voice, each said by name first)' % OUT)
    print('then put the ones you want in story/voices.py - see references/voice-cast.md')
    return 0


if __name__ == '__main__':
    sys.exit(main())
