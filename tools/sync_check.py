"""SYNC CHECK - does every picture match the words being spoken?

Usage (work folder, after tools/build_shots.py):
    python3 tools/sync_check.py long
    python3 tools/sync_check.py reel
    python3 tools/sync_check.py all

Prints every spoken sentence with the shots that are on screen while it is spoken. READ IT, and fix
any line where the picture does not show what the words say - that is a fault no automatic measure
can catch, because a wrong picture is as smooth and as sharp as a right one.

It FAILS (exit 1) on the two faults that ARE arithmetic:
  * a shot still on screen after the next sentence has started (the picture lags the words)
  * a sentence with no shot of its own (the picture froze while the story moved)
Those two are exactly how a video starts to feel "out of sync".

Card and end-screen shots are listed but not checked: they are meant to hold.
"""
from __future__ import annotations
import json
import os
import re
import sys

sys.path[:0] = [os.path.dirname(os.path.abspath(__file__))]
import targets  # noqa: E402

CARD_SETS = ('end', 'qcard', 'rqcard')
SPILL = 0.25        # seconds a shot may run past the next sentence before it is a fault
LEAD = 0.20         # a shot may come up this early, to cover the breath before a line


def check(name: str) -> int:
    sp = 'src/shots_%s.json' % name
    tp = 'audio/%s/timing.json' % name
    if not (os.path.exists(sp) and os.path.exists(tp)):
        print('%s: need %s and %s' % (name, sp, tp))
        return 0
    J = json.load(open(sp, encoding='utf-8'))
    fps = J['fps']
    units = json.load(open(tp, encoding='utf-8'))['units']
    bad = 0
    print('=== %s ===' % name)
    for ui, u in enumerate(units):
        nxt = units[ui + 1]['start'] if ui + 1 < len(units) else 1e9
        sh = [s for s in J['shots'] if s.get('u') == u['i'] or _covers(s, u, fps)]
        txt = re.sub(r'\s+', ' ', u['text'])
        print('%7.2f-%7.2f  %s' % (u['start'], u['end'], txt[:88]))
        if not sh and ui != len(units) - 1:
            print('        !! NO SHOT FOR THIS SENTENCE')
            bad += 1
        for s in sh:
            a, b = s['s'] / fps, s['e'] / fps
            if s['set'] in CARD_SETS:
                print('        %7.2f-%7.2f  %-14s (card / end screen, not checked)' % (a, b, s['set']))
                continue
            over = max(0.0, u['start'] - LEAD - a) + max(0.0, b - nxt - 0.08)
            flag = '  << spills into another sentence' if over > SPILL else ''
            if flag:
                bad += 1
            print('        %7.2f-%7.2f  %-14s %s%s' % (a, b, s['set'], json.dumps(s['v'])[:60], flag))
    print('SYNC CHECK %s: %s (%d problem(s))' % (name, 'FAIL' if bad else 'PASS', bad))
    return bad


def _covers(s, u, fps) -> bool:
    """A shot belongs to a sentence when it is on screen while that sentence is spoken."""
    a, b = s['s'] / fps, s['e'] / fps
    return a < float(u['end']) and b > float(u['start'])


if __name__ == '__main__':
    arg = sys.argv[1] if len(sys.argv) > 1 else 'all'
    bases = list(targets.BASES) if arg == 'all' else [targets.base_of(arg)]
    total = 0
    for b in bases:
        if targets.has_shots(b):
            total += check(b)
    sys.exit(1 if total else 0)
