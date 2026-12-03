"""WORD TIMES - a start and an end for every spoken word, for word-by-word captions.

Usage (work folder, after tools/tts.py):
    python3 tools/words.py long
    python3 tools/words.py reel
    python3 tools/words.py all

Reads audio/<name>/timing.json (one entry per spoken unit = one sentence) and writes
src/words_<name>.json:
  { "units": [ { "s": 0.0, "e": 2.4, "who": "nar", "i": 0,
                 "words": [ { "w": "The", "s": 0.0, "e": 0.21 }, ... ] } ] }

HOW THE WORD TIMES ARE MADE - SAY THIS IN THE FLAGS
  Kokoro gives the start and end of each SENTENCE, not of each word. Each word is given a share of
  its sentence by weight = letters + 1, plus extra weight for a comma (+2) or a full stop (+3),
  because a voice slows down at punctuation. So the word times are ESTIMATED, not measured. They
  land within about 0.1 s, which is close enough to highlight a word as it is said, but they are
  UNVERIFIED and must be reported that way. The SENTENCE start and end themselves are exact.
"""
from __future__ import annotations
import json
import os
import re
import sys

sys.path[:0] = [os.path.dirname(os.path.abspath(__file__))]
import targets  # noqa: E402


def do(name: str) -> None:
    src = 'audio/%s/timing.json' % name
    if not os.path.exists(src):
        print('%s: no %s - run tools/tts.py %s first' % (name, src, name))
        return
    tm = json.load(open(src, encoding='utf-8'))
    out = []
    for u in tm['units']:
        text = re.sub(r'^\[\w+\]', '', u['text']).strip()
        ws = [w for w in text.split() if w]
        if not ws:
            continue
        wt = []
        for w in ws:
            k = len(re.sub(r'[^\w]', '', w)) + 1
            if w.endswith(','):
                k += 2
            if re.search(r'[.?!]"?$', w):
                k += 3
            wt.append(k)
        tot = sum(wt)
        t = float(u['start'])
        d = max(0.2, float(u['end']) - float(u['start']))
        words = []
        for w, k in zip(ws, wt):
            dd = d * k / tot
            words.append(dict(w=w, s=round(t, 3), e=round(t + dd, 3)))
            t += dd
        out.append(dict(s=round(float(u['start']), 3), e=round(float(u['end']), 3),
                        who=u.get('who', 'nar'), i=u['i'], words=words))
    os.makedirs('src', exist_ok=True)
    json.dump(dict(units=out), open('src/words_%s.json' % name, 'w', encoding='utf-8'))
    print('%s: %d units, %d words -> src/words_%s.json '
          '(word times ESTIMATED from sentence times, UNVERIFIED; sentence times are exact)'
          % (name, len(out), sum(len(u['words']) for u in out), name))


if __name__ == '__main__':
    arg = sys.argv[1] if len(sys.argv) > 1 else 'all'
    bases = list(targets.BASES) if arg == 'all' else [targets.base_of(arg)]
    for b in bases:
        do(b)
