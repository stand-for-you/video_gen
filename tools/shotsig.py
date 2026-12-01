"""THE ONE-USE LAW, in one place.

THE PROBLEM THIS SOLVES
Telling an agent "never show the same picture twice" does not work: it reuses pictures anyway, or
redraws the same picture under a new name, or "fixes" a duplicate by nudging one number. A rule that
is only written down is not enforced. This module turns the rule into arithmetic, and
tools/gate_shots.py refuses to build when the arithmetic fails. Nothing talks its way past a
non-zero exit code.

(tools/build_shots.py already prints DUP lines, but it only PRINTS, and it compares the whole scene
record exactly - so changing one unrelated field in `v` hides a duplicate from it. This is the test
that cannot be fooled that way.)

THE RULE
Two shots are "the same picture" unless at least TWO of these four buckets differ:

    place   the set itself - the room, the place, the angle it is drawn from
    cam     how it is shot: the framing class (fr), the camera move (cm), the direction (dir)
    cast    who is in it and what they are doing: every pose, expression and presence flag in `v`,
            and the monster-intro beat
    state   what the place is doing: lamps, doors, blinds, cups, weather - the rest of `v`

Buckets are deliberately COARSE. Moving the camera 4 cm is not a new picture, and a story that
"fixes" a repeat by nudging a number is doing the exact thing the rule exists to stop.

DELIBERATE RE-SHOWS ARE NOT REPEATS
The engine re-shows a scene on purpose sometimes, tighter in the frame, and marks it `reuse`.
Those are skipped by the repeat test and limited by their own cap instead (see gate_shots.py).
"""
from __future__ import annotations
import hashlib
import json
import re
import sys
from typing import Any, Dict, List, Tuple

# keys in `v` that describe HOW the shot is framed rather than what is in it
CAM_KEYS = ('fr', 'cm', 'dir')
# keys that are bookkeeping, not picture: they must never make two shots look different
IGNORE = ('off', 'alt', 'hard', 'txt', 'fc', 'last', 'reuse', 'seed')
# anything whose name looks like a person or an action belongs to the cast bucket
CAST_RE = re.compile(r'(pose|expr|beat|who|people|person|cast|hero|sit|stand|walk|run|doc|kid|child|man|woman|boy|girl)', re.I)


def _norm(x: Any) -> str:
    if isinstance(x, float):
        return '%.2f' % x
    if isinstance(x, bool):
        return '1' if x else '0'
    return str(x)


def buckets(sh: Dict[str, Any]) -> Dict[str, str]:
    v = sh.get('v') or {}
    place = str(sh.get('set', '?'))
    cam = '/'.join(_norm(sh.get(k, v.get(k, '-'))) for k in CAM_KEYS)
    cast, state = [], []
    for k in sorted(v.keys()):
        if k in IGNORE or k in CAM_KEYS:
            continue
        (cast if CAST_RE.search(k) else state).append('%s=%s' % (k, _norm(v[k])))
    return {'place': place, 'cam': cam, 'cast': '|'.join(cast) or '-', 'state': '|'.join(state) or '-'}


def signature(sh: Dict[str, Any]) -> str:
    b = buckets(sh)
    return '%s~%s~%s~%s' % (b['place'], b['cam'], b['cast'], b['state'])


def sig_hash(sh: Dict[str, Any]) -> str:
    """Short stable hash. This is what a cross-video ledger would store."""
    return hashlib.sha1(signature(sh).encode()).hexdigest()[:16]


def sameness(a: Dict[str, Any], b: Dict[str, Any]) -> int:
    """How many of the four buckets two shots agree on. 4 = the same picture twice."""
    ba, bb = buckets(a), buckets(b)
    return sum(1 for k in ('place', 'cam', 'cast', 'state') if ba[k] == bb[k])


def find_repeats(shots: List[Dict[str, Any]], fps: int = 30, limit: int = 2,
                 skip_reuse: bool = True) -> List[Tuple[str, str, int, str]]:
    """Every pair that is too alike. `limit` = how many buckets may match before it is a fault:
    3 of 4 the same means only ONE thing changed, which the rule forbids.
    """
    S = [s for s in shots if not (skip_reuse and s.get('reuse'))]
    out = []
    for i in range(len(S)):
        for j in range(i + 1, len(S)):
            n = sameness(S[i], S[j])
            if n <= limit:
                continue
            ba, bb = buckets(S[i]), buckets(S[j])
            same = [k for k in ('place', 'cam', 'cast', 'state') if ba[k] == bb[k]]
            diff = [k for k in ('place', 'cam', 'cast', 'state') if ba[k] != bb[k]]
            ta, tb = S[i].get('s', 0) / fps, S[j].get('s', 0) / fps
            out.append((
                '%s @%d:%02d' % (S[i].get('set', '?'), ta // 60, ta % 60),
                '%s @%d:%02d' % (S[j].get('set', '?'), tb // 60, tb % 60),
                n,
                'same %s; only %s differs' % (', '.join(same), ', '.join(diff) or 'nothing'),
            ))
    return out


if __name__ == '__main__':
    data = json.load(open(sys.argv[1], encoding='utf-8'))
    reps = find_repeats(data['shots'], data.get('fps', 30))
    for a, b, n, why in reps:
        print('REPEAT %s <-> %s (%d/4 buckets) - %s' % (a, b, n, why))
    print('%d repeat pair(s)' % len(reps))
    sys.exit(1 if reps else 0)
