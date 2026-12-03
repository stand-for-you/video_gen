"""SHOT-LIST GATE - every picture fault visible BEFORE rendering, in about a second.

    python3 tools/gate_shots.py long|reel|all

Exits 1 on any FAIL. Run it after tools/build_shots.py and before any render or cloud compile:
20 cloud runners is a lot to spend on a shot list that already breaks the channel's own laws.

What it refuses to pass, and where each law comes from:
  * a repeated picture (the one-use law, tools/shotsig.py)
  * too few pictures per minute - a video that sits on one image
  * a shot longer than 9 s
  * a teaser that changes picture slower than every 2.5 s (SKILL.md: the hook)
  * more deliberate re-shows than the quality gate will allow (<= 10 %)
"""
from __future__ import annotations
import json
import os
import sys

sys.path[:0] = [os.path.dirname(os.path.abspath(__file__))]
import shotsig  # noqa: E402

MIN_SPM = {'long': 14.0, 'reel': 18.0}   # pictures per minute
MAX_SHOT_S = 9.0
MAX_TEASER_S = 2.5
MAX_REUSE = 0.10


def gate_one(name: str) -> int:
    fails = 0

    def chk(title, ok, val, need):
        nonlocal fails
        print('%s  %s %s: %s  (need %s)' % ('PASS' if ok else 'FAIL', name, title, val, need))
        if not ok:
            fails += 1

    path = 'src/shots_%s.json' % name
    if not os.path.exists(path):
        print('FAIL  %s not found - run: python3 tools/build_shots.py %s' % (path, name))
        return 1
    J = json.load(open(path, encoding='utf-8'))
    S = J.get('shots') or []
    if not S:
        print('FAIL  %s: no shots in %s' % (name, path))
        return 1
    fps = J.get('fps', 30)
    dur = J['frames'] / fps

    spm = len(S) / (dur / 60) if dur > 0 else 0
    need = MIN_SPM['reel'] if name.startswith('reel') else MIN_SPM['long']
    chk('pictures per minute', spm >= need, '%.1f' % spm, '>= %.0f' % need)

    # the 20 s end screen and the one-still question cards are planned holds, not shots (channel policy section 4)
    lens = [(s['e'] - s['s']) / fps for s in S if s.get('set') not in ('end', 'qcard', 'rqcard')]
    chk('longest shot', max(lens) <= MAX_SHOT_S, '%.1fs' % max(lens), '<= %.1f s' % MAX_SHOT_S)

    # the hook: the teaser must keep moving
    teaser = J.get('teaser')
    if teaser is not None:
        tl = [l for s, l in zip(S, lens) if s.get('b', 0) <= teaser]
        if tl:
            chk('teaser picture change', max(tl) <= MAX_TEASER_S, '%.1fs' % max(tl), '<= %.1f s' % MAX_TEASER_S)

    # deliberate re-shows, capped (these are the tighter re-framings, not faults)
    re_n = sum(1 for s in S if s.get('reuse'))
    chk('re-shown scenes', re_n / len(S) <= MAX_REUSE, '%d/%d (%.0f%%)' % (re_n, len(S), 100 * re_n / len(S)),
        '<= %.0f%%' % (MAX_REUSE * 100))

    # THE ONE-USE LAW
    reps = shotsig.find_repeats(S, fps)
    for a, b, n, why in reps[:12]:
        print('      REPEAT %s <-> %s (%d/4 buckets) - %s' % (a, b, n, why))
    if len(reps) > 12:
        print('      ... and %d more' % (len(reps) - 12))
    chk('repeated pictures', not reps, '%d pair(s)' % len(reps), '0 - change TWO of place/cam/cast/state')
    return fails


def main() -> int:
    arg = sys.argv[1] if len(sys.argv) > 1 else 'long'
    names = ['long', 'reel'] if arg == 'all' else [arg]
    fails = sum(gate_one(n) for n in names)
    print('SHOT GATE:', 'FAIL' if fails else 'PASS')
    return 1 if fails else 0


if __name__ == '__main__':
    sys.exit(main())
