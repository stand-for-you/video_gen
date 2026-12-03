"""SPLIT PLAN - cut a long narration into PART videos, automatically, for any length.

Usage (work folder, after tools/tts.py and tools/build_shots.py):
    python3 tools/split_plan.py long            # plan the parts and write src/parts_long.json
    python3 tools/split_plan.py long --show     # same, and print the table
    python3 tools/split_plan.py --demo 7 8 10   # show what N-minute videos become (no work folder needed)

THE RULE (never hardcoded to a particular length)
  1. MAX_PART_S = 180 s (3 minutes). No part may EVER be longer. Hard limit, never traded away.
  2. n = ceil(total / MAX_PART_S)  -> the smallest number of parts that can respect the limit.
  3. The ideal part length is total / n, so the parts come out AS EVEN AS POSSIBLE.
  4. Then every cut is pulled to the nearest NATURAL STORY BREAK, as long as the hard limit still holds.
     A natural break is a place the story already wants to stop: a chapter/beat start, a long silence,
     a change of place (a new scene set), and above all a CLIFFHANGER - a line ending on a question,
     on three dots, or on a suspense word. Those are scored (see score_cut) and the planner trades a
     little evenness for a much better break.
  5. If no candidate break fits inside the window, the cut falls back to the exact even time.

WHY A SEARCH AND NOT A FORMULA
  Pulling each cut to its own nearest break, one at a time, drifts: part 1 grabs a good break, part 2
  then starts late and runs past 3 minutes. So all the cuts are chosen TOGETHER by a small dynamic
  program that minimises
        sum over parts of (length - ideal)^2  -  W_BREAK * (story-break score of each cut)
  under the hard constraints MIN_PART_S <= length <= MAX_PART_S. That keeps the parts even, the cuts
  meaningful, and the 3-minute limit absolute at the same time.

WHAT COMES OUT (src/parts_<name>.json)
  { "name": "long", "fps": 30, "total_s": 437.2, "n": 3, "max_part_s": 180,
    "parts": [ { "i": 1, "of": 3, "a": 0, "b": 4123, "s": 0.0, "e": 137.4, "secs": 137.4,
                 "cut_reason": "chapter 'The Hallway' starts", "score": 7.4, "unit": 41 }, ... ] }
  a / b are FRAME numbers (b exclusive) so ci/plan.py can give every part its own 20 render jobs and
  tools/split_media.py can cut the audio and the subtitles at exactly the same place.
"""
from __future__ import annotations
import json
import math
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path[:0] = [HERE]

MAX_PART_S = 180.0          # HARD limit: 3 minutes. Never exceeded, for any total length.
MIN_PART_S = 45.0           # shorter than this is not a part, it is an off-cut
WINDOW = 0.30               # a cut may move +-30 % of the ideal part length to reach a better break
W_BREAK = 400.0          # how much evenness one point of story-break score is worth (tuned: a real
                         # chapter break beats mild unevenness, the 3 min limit always wins over both)

# Words that make a line feel like the END of a part (a cliffhanger).
CLIFF = re.compile(r"\b(but|then|suddenly|until|before|behind|wrong|gone|missing|again|never|"
                   r"someone|something|nobody|nothing|silence|scream|door|dark|awake|watching|waiting)\b", re.I)
# Openings that start a new stretch of time, so the line before them is a good place to stop.
OPENER = re.compile(r"^\s*(the next|that night|the following|a week|two days|in the morning|later|"
                    r"after that|by then|when i|when we|at first|it started|it began)\b", re.I)


def _fps() -> int:
    try:
        from cfg import FPS
        return int(FPS)
    except Exception:
        return 30


def load_units(name):
    """Spoken sentences with their measured times, from tools/tts.py."""
    tm = json.load(open('audio/%s/timing.json' % name, encoding='utf-8'))
    return tm['units'], float(tm['duration'])


def load_sets(name, fps):
    """(time, set-name) for every shot, so a change of place can count as a natural break."""
    p = 'src/shots_%s.json' % name
    if not os.path.exists(p):
        return []
    d = json.load(open(p, encoding='utf-8'))
    f = int(d.get('fps') or fps)
    return [(s['s'] / f, s.get('set', '')) for s in d.get('shots', [])]


def score_cut(units, i, sets):
    """How good a story break is 'just before unit i'? Higher is better. Also returns why."""
    if i <= 0 or i >= len(units):
        return 0.0, 'end'
    prev, cur = units[i - 1], units[i]
    sc = 0.0
    why = []

    # 1. a chapter / beat starts here: the story itself says this is a new section
    if cur.get('chapter'):
        sc += 5.0
        why.append('chapter %r starts' % cur['chapter'])
    elif cur.get('beat') != prev.get('beat'):
        sc += 2.5
        why.append('new beat')

    # 2. a long silence: the narration already breathes here
    gap = float(cur['start']) - float(prev['end'])
    if gap > 0.05:
        sc += min(2.5, gap * 4.0)
        if gap >= 0.40:
            why.append('%.2fs pause' % gap)

    # 3. the line before the cut is a cliffhanger
    t = (prev.get('text') or '').strip()
    if t.endswith('?'):
        sc += 2.2
        why.append('ends on a question')
    elif t.endswith('...') or t.endswith('-'):
        sc += 1.8
        why.append('ends unfinished')
    elif t.endswith('!'):
        sc += 1.2
        why.append('ends on a shock')
    tail = ' '.join(t.split()[-6:])
    if CLIFF.search(tail):
        sc += 1.4
        why.append('suspense word at the end')

    # 4. the line after the cut opens a new stretch of time
    if OPENER.match(cur.get('text') or ''):
        sc += 1.6
        why.append('next line opens a new time')

    # 5. the picture changes place at the same moment
    ts = float(cur['start'])
    before = [s for tt, s in sets if tt <= ts]
    after = [s for tt, s in sets if tt > ts - 0.01]
    if before and after and before[-1] != after[0]:
        sc += 1.2
        why.append('the place changes')

    # 6. a speaker change reads as a seam
    if cur.get('who') != prev.get('who'):
        sc += 0.6

    return sc, (', '.join(why) if why else 'even split')


def plan(total, units, sets):
    """Choose every cut TOGETHER (see the module docstring). Returns one dict per part."""
    n = max(1, int(math.ceil(total / MAX_PART_S)))
    if n == 1:
        return [dict(i=1, of=1, s=0.0, e=round(total, 3), secs=round(total, 3),
                     cut_reason='whole video (under the 3 minute limit)', score=0.0, unit=0)]
    ideal = total / n

    # candidate cut times = the start of every spoken sentence, plus the exact even times as a fallback
    cands = [(0.0, 0.0, 'start', 0)]
    for i in range(1, len(units)):
        sc, why = score_cut(units, i, sets)
        cands.append((float(units[i]['start']), sc, why, i))
    for k in range(1, n):
        t = ideal * k
        if all(abs(t - c[0]) > 0.5 for c in cands):
            cands.append((t, 0.0, 'even split (no story break in range)', -1))
    cands.append((total, 0.0, 'end', len(units)))
    cands.sort(key=lambda c: c[0])
    # drop duplicates at the same second, keeping the best-scoring one
    uniq = []
    for c in cands:
        if uniq and abs(c[0] - uniq[-1][0]) < 0.25:
            if c[1] > uniq[-1][1]:
                uniq[-1] = c
        else:
            uniq.append(c)
    cands = uniq
    T = [c[0] for c in cands]
    END = len(cands) - 1

    lo = max(MIN_PART_S, ideal * (1 - WINDOW))
    hi = min(MAX_PART_S, ideal * (1 + WINDOW))
    if hi < lo:
        lo, hi = MIN_PART_S, MAX_PART_S

    INF = float('inf')
    # dp[k][j] = best cost for k finished parts ending exactly at candidate j.
    # Only predecessors whose distance to j falls in the allowed length window can win, and T is
    # sorted, so bisect gives that window directly. Without this the search is quadratic in the
    # number of sentences and a 40-minute story takes tens of seconds for no benefit.
    from bisect import bisect_left, bisect_right
    dp = [[INF] * len(cands) for _ in range(n + 1)]
    back = [[-1] * len(cands) for _ in range(n + 1)]
    dp[0][0] = 0.0
    for k in range(1, n + 1):
        last = (k == n)
        a_len = MIN_PART_S if last else max(MIN_PART_S, lo)
        b_len = MAX_PART_S if last else min(MAX_PART_S, hi)
        js = [END] if last else range(1, len(cands))
        for j in js:
            tj = T[j]
            p_lo = bisect_left(T, tj - b_len - 1e-6)
            p_hi = bisect_right(T, tj - a_len + 1e-6)
            best, bi = INF, -1
            bonus = W_BREAK * cands[j][1]
            for p in range(p_lo, min(p_hi, j)):
                d = dp[k - 1][p]
                if d == INF:
                    continue
                L = tj - T[p]
                if L > MAX_PART_S + 1e-6 or L < MIN_PART_S - 1e-6:   # HARD limit, never relaxed
                    continue
                c = d + (L - ideal) ** 2 - bonus
                if c < best:
                    best, bi = c, p
            dp[k][j] = best
            back[k][j] = bi
    if dp[n][END] == INF:                           # no break fitted: fall back to the exact even split
        cuts = [ideal * k for k in range(n)] + [total]
        return [dict(i=k + 1, of=n, s=round(cuts[k], 3), e=round(cuts[k + 1], 3),
                     secs=round(cuts[k + 1] - cuts[k], 3),
                     cut_reason='even split (no story break fitted)', score=0.0, unit=-1)
                for k in range(n)]

    idx, k, chain = END, n, []
    while k > 0:
        chain.append(idx)
        idx = back[k][idx]
        k -= 1
    chain.append(0)
    chain.reverse()
    out = []
    for k in range(n):
        a, b = chain[k], chain[k + 1]
        out.append(dict(i=k + 1, of=n, s=round(T[a], 3), e=round(T[b], 3), secs=round(T[b] - T[a], 3),
                        cut_reason=(cands[a][2] if k else 'start'), score=round(cands[a][1], 2),
                        unit=cands[a][3]))
    return out


def _ts(t):
    m = int(t) // 60
    return '%d:%05.2f' % (m, t - 60 * m)


def write(name, show=False):
    fps = _fps()
    units, total = load_units(name)
    # the long video runs past the narration: the 20 s end screen. The parts must cover the WHOLE picture, so the
    # total is the shot list's length when that is longer than the audio (otherwise the last part drops the end screen).
    sp = 'src/shots_%s.json' % name
    if os.path.exists(sp):
        total = max(total, json.load(open(sp, encoding='utf-8'))['frames'] / float(fps))
    parts = plan(total, units, load_sets(name, fps))
    for p in parts:
        p['a'] = int(round(p['s'] * fps))
        p['b'] = int(round(p['e'] * fps))
    parts[-1]['b'] = max(parts[-1]['b'], parts[-1]['a'] + 1)
    doc = dict(name=name, fps=fps, total_s=round(total, 3), n=len(parts),
               max_part_s=MAX_PART_S, parts=parts)
    os.makedirs('src', exist_ok=True)
    json.dump(doc, open('src/parts_%s.json' % name, 'w', encoding='utf-8'), indent=1)
    worst = max(p['secs'] for p in parts)
    print('%s: %.1fs -> %d part(s), longest %.1fs (limit %.0fs) -> src/parts_%s.json'
          % (name, total, len(parts), worst, MAX_PART_S, name))
    if show:
        for p in parts:
            print('  Part %d/%d  %7.1fs  %s-%s  frames %6d-%-6d  %s'
                  % (p['i'], p['of'], p['secs'], _ts(p['s']), _ts(p['e']), p['a'], p['b'], p['cut_reason']))
    if worst > MAX_PART_S + 0.01:
        sys.exit('FAIL: a part is longer than the %.0fs limit' % MAX_PART_S)
    return parts


def demo(mins):
    """Show what the rule does for whole-minute videos, with no work folder (even split only)."""
    print('total       parts  even distribution before story breaks are applied')
    for m in mins:
        total = m * 60.0
        n = max(1, int(math.ceil(total / MAX_PART_S)))
        ideal = total / n
        print('%6.2f min  %2d     %s' % (m, n, ' + '.join(_ts(ideal) for _ in range(n))))


if __name__ == '__main__':
    args = sys.argv[1:]
    if args and args[0] == '--demo':
        demo([float(x) for x in args[1:]] or [7, 8, 10])
    else:
        write(args[0] if args and not args[0].startswith('-') else 'long', '--show' in args)
