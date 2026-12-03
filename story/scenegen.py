# Scene-table generator for "The Glenmont Metro" (kit v). Shared by scenes_long.py and scenes_reel.py.
# It reads the voice timing, works out how many shots build_shots.py will cut in each beat (the same sync-law cut rule),
# and gives every shot its own scene from that beat's pool of sets. For the k-th use of a set it cycles three things that each
# change the picture: a = camera angle (4), pose = Noah's body/face variant (7, a CAST key) and fr = framing (5). Any two uses of
# one set then differ in at least two of camera / cast / state (they could only collide 20 uses apart, and no set is used 20 times).
import json, math, os
FRS = ['wide', 'waist', 'bust', 'close', 'detail']
DETAIL_SETS = ('floor', 'clock', 'coins', 'cereal', 'pills', 'book', 'rfloor', 'rclock', 'rcoins', 'rpills', 'rbook')
def shot_counts(name, beats, teaser):
    tm = json.load(open(os.path.join(os.path.dirname(__file__), '..', 'audio', name, 'timing.json')))
    units = tm['units']; dur = tm['duration']; nb = len(beats)
    last, first = {}, {}
    for u in units: last[u['beat']] = u; first.setdefault(u['beat'], u)
    bstart = [0.0] + [max(last[b - 1]['end'] + 0.08, first[b]['start'] - 0.1) for b in range(1, nb)]
    if name == 'long': bstart[-1] = max(last[nb - 1]['start'] - 0.1, last[nb - 1]['end'] - 3.0)
    bend = bstart[1:] + [dur]
    out = []
    for b in range(nb):
        t0, t1 = bstart[b], bend[b]; d = t1 - t0
        n = max(1, round(d / (2.2 if b <= teaser else (2.4 if name == 'reel' else 2.7))))
        us = [u['start'] for u in units if u['beat'] == b]
        bnd = sorted(set(round(x - 0.1, 3) for x in us if x - 0.1 > t0 + 0.6 and t1 - (x - 0.1) > 0.6))
        segs = list(zip([t0] + bnd, bnd + [t1])); k = [1] * len(segs); cap = 2.4 if b <= teaser else 4.2
        while sum(k) < n or max((e - a) / kk for (a, e), kk in zip(segs, k)) > cap:
            i = max(range(len(segs)), key=lambda j: (segs[j][1] - segs[j][0]) / k[j]); k[i] += 1
        out.append(sum(k))
    return out
def build(name, beats, teaser, pools, casts, extra=None, first=None, last_card=None, cap=19):
    counts = shot_counts(name, beats, teaser); use = {}; SC = []
    for b, pool in enumerate(pools):
        if last_card and b == len(pools) - 1:
            SC.append([(last_card, {})]); continue
        L = []
        for j in range(counts[b]):
            # rotate the pool, but skip a set that has reached its cap
            for tries in range(len(pool)):
                st = pool[(j + tries) % len(pool)]
                if use.get(st, 0) < cap: break
            k = use.get(st, 0); use[st] = k + 1
            v = dict(a=k % 4, pose=k % 7, fr=FRS[k % 5], cast=casts[st])
            if k % 5 == 4 and st not in DETAIL_SETS: v.update(fr='wide', cm='pull')  # a second, pulling-back wide instead of a detail
            if extra: v.update(extra(b, j, st) or {})
            if first and b == 0 and j == 0: v.update(first)
            L.append((st, v))
        SC.append(L)
    return SC, use, counts
