"""Turn story/plan_long.py into story/scenes_long.py and story/scenes_reel.py (ONE scene list per spoken sentence - the sync law).
Run:  python3 story/expand.py long > story/scenes_long.py ;  python3 story/expand.py reel > story/scenes_reel.py
- A sentence gets as many scenes as build_shots will cut it into (2.7 s a picture, 2.2 s in the teaser). When the plan lists fewer,
  the next framing of the same set is added with a new camera angle (yaw), so nothing is shown twice ('re-shown' stays at 0).
- The Reel uses the SAME plan (same sentences, one voice) on its own 9:16 sets ('r' + name); the Part 2 / Part 3 lines get their own."""
import json, math, re, sys
sys.path[:0] = ['story']
from plan_long import P
NAME = sys.argv[1]
FRM = dict(w='wide', waist='waist', bust='bust', close='close', detail='detail')
FRS = ['wide', 'waist', 'bust', 'close', 'detail']
MOVES = ['push', 'orbit', 'arc', 'truck', 'pan', 'pull', 'crane', 'tilt']
def val(s):
    if s.startswith('['): return json.loads(s)
    if s in ('true', 'false'): return s == 'true'
    try: f = float(s); return int(f) if f.is_integer() and '.' not in s else f
    except ValueError: return s
FLAGS = {'bus', 'lamp', 'lily', 'line', 'pell', 'row', 'travel', 'walk', 'walt', 'zombie'}  # the sets test these with '!== false'
# sets inside small spaces: the camera may only turn this far from its main angle, or it ends up inside a wall, a bus seat or an animal
YAWMAX = {'busin': 0.15, 'busback': 0.1, 'seat': 0.25, 'drawing': 0.2, 'lions': 0.35, 'goat': 0.3, 'nh': 0.1, 'feather': 0.4,
          'bats': 0.3, 'waltgate': 0.12, 'pellclose': 0.35, 'handwrap': 0.5, 'tiles': 0.3, 'slip': 0.25, 'fridge': 0.3}
def parse(e):
    w = e.split(); st, _, fr = w[0].partition('/'); v = {}
    if fr: v['fr'] = FRM[fr]
    for kv in w[1:]:
        k, _, x = kv.partition('='); v[k] = val(x)
        if k in FLAGS: v[k] = bool(v[k])
    return st, v
def clampyaw(st, v):
    m = YAWMAX.get(st)
    if m is not None and abs(v.get('yaw', 0)) > m: v = dict(v); v['yaw'] = round(max(-m, min(m, v['yaw'])), 2)
    return v
U = json.load(open(f'audio/{NAME}/timing.json'))['units']
if NAME == 'long':
    plan = P
else:
    LT = [u['text'] for u in json.load(open('audio/long/timing.json'))['units']]
    EXTRA = {'Part two is next.': ['lily/bust lexpr=smile yaw=-0.3'], 'Part two.': ['handwrap/close tod=dusk wrap0=0.4 wrap1=1 yaw=0.2'],
             "Your class is walking in a silent line, and the grey hand at the back is holding Lily's.": ['linewalk/w tod=dusk yaw=0.2', 'pellend/waist tod=dusk yaw=0.25'],
             'Part three is next.': ['nh/waist alone=1 thing=1 tz=1.5 yaw=0.3'], 'Part three.': ['kidrow/w shadow=1.3 yaw=0.2'],
             'You made it out of the night house.': ['nh/w alone=1 dooropen=1 yaw=0.15'],
             'But the line is still walking, and she is still counting.': ['linewalk/w tod=night yaw=-0.2', 'count/waist ppose=point yaw=0.2']}
    plan, j = [], 0
    for u in U:
        if u['text'] in EXTRA: plan.append(EXTRA[u['text']]); continue
        assert LT[j] == u['text'], (j, LT[j], u['text']); plan.append(P[j]); j += 1
    assert j == len(LT)
    plan[-1] = ['slip/waist yaw=0.2']
assert len(plan) == len(U), (len(plan), len(U))
seen = set(); used = {}
key = lambda st, v: st + json.dumps(v, sort_keys=True)
print(f'# Scene table for the {NAME.upper()} video - "The Lion Cage" (kit s, engine v0.5, 3D). Made by story/expand.py from story/plan_long.py.')
print('# ONE LIST PER SPOKEN SENTENCE (the sync law).')
print('def S(st, **v): return (st, v)')
print('SC = [')
for i, u in enumerate(U):
    t0 = u['start'] if i == 0 else max(u['start'] - 0.12, U[i - 1]['end'])
    t1 = U[i + 1]['start'] - 0.12 if i + 1 < len(U) else u['end']
    d = max(0.4, t1 - t0); gap = 2.2 if u['beat'] <= 4 else 2.7
    n = max(1, min(max(1, round(d / gap)), max(1, int(d / 1.15))))
    sc = [parse(e) for e in plan[i]]
    if sc[0][0] == 'end': n = 1
    base = list(sc); j = 0
    while len(sc) < n:
        st, v = base[j % len(base)]; v = dict(v)
        f = v.get('fr', 'wide'); v['fr'] = FRS[(FRS.index(f) + 1 + j) % 4]
        v['yaw'] = round(v.get('yaw', 0) + (0.35 if j % 2 == 0 else -0.35), 2); v['cm'] = MOVES[(i + j * 3) % len(MOVES)]
        sc.append((st, v)); j += 1
    out = []
    for st, v in sc:
        if NAME == 'reel' and st != 'end': st = 'r' + st
        base_st = st[1:] if NAME == 'reel' and st != 'end' else st
        v = clampyaw(base_st, v); g = 0
        while key(st, v) in seen and g < 12:
            v = dict(v)
            if base_st in YAWMAX:  # a tight space: vary the height and the side, never past the limit
                v['hy'] = round(v.get('hy', 0) + (0.14 if g % 2 == 0 else -0.22), 2)
                v['yaw'] = round(max(-YAWMAX[base_st], min(YAWMAX[base_st], -v.get('yaw', 0) if g % 2 else v.get('yaw', 0) * 0.5)), 2)
            else: v['yaw'] = round(v.get('yaw', 0) + (0.17 if g % 2 == 0 else -0.29), 2)
            g += 1
        seen.add(key(st, v)); out.append((st, v))
    print(' # %3d %5.1fs [%s] %s' % (i, d, u['who'], re.sub(r'\s+', ' ', u['text'])[:80].replace('"', "'")))
    print(' [' + ', '.join("S('%s'%s)" % (st, ''.join(', %s=%r' % (a, b) for a, b in v.items())) for st, v in out) + '],')
print(']')
