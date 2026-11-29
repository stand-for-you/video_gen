"""Build the 2D shot list (JSON for Remotion) from narration timing + the scene table.
Usage: python3 tools/build_shots.py long|reel1..reel5|reels|all|reel
Supports 1 Long video (5 Parts + punchy ending) + 5 Serialized Reels (reel1..reel5,
where reel2..reel5 open with a ~10s recap beat b00), plus legacy single reel.
"""
import sys, json, math, importlib, os

sys.path[:0] = ['story', os.path.dirname(os.path.abspath(__file__)), '.']
import targets  # noqa: E402

FPS = 10
CARD_SETS = ('end', 'qcard', 'rqcard', 'choice')


def build_one(NAME: str) -> None:
    is_r = targets.is_reel(NAME)
    tm = json.load(open(f'audio/{NAME}/timing.json', encoding='utf-8'))
    script = importlib.reload(importlib.import_module('script_' + NAME))
    table = importlib.reload(importlib.import_module('scenes_' + NAME)).SC
    BEATS = script.BEATS
    assert len(table) == len(BEATS), f'{NAME}: scenes ({len(table)}) != beats ({len(BEATS)})'
    units = tm['units']; dur = tm['duration']; nb = len(BEATS)
    last = {}
    for u in units:
        last[u['beat']] = u
    bstart = [0.0] + [last[b - 1]['end'] + 0.08 for b in range(1, nb)]
    if NAME == 'long' and nb - 1 in last:
        bstart[-1] = max(last[nb - 1]['start'] - 0.1, last[nb - 1]['end'] - 3.0)
    bend = bstart[1:] + [dur]

    TEASER = getattr(script, 'TEASER_LAST_BEAT', 2 if NAME == 'long' else 0)
    ENDS = float(getattr(script, 'END_SCREEN_S', 7.0))
    shots, chapters, warn, specs = [], [], [], {}
    chn = 0
    for b in range(nb):
        t0, t1 = bstart[b], bend[b]
        if NAME == 'long' and b == nb - 1:
            t1 = t0 + ENDS
        d = t1 - t0
        n = max(1, round(d / (2.2 if b <= TEASER else 2.7))); Lall = table[b]
        if len(Lall) == 1 and Lall[0][0] in CARD_SETS:
            n = 1
        lasts = [x for x in Lall if x[1].get('last')]
        L = [x for x in Lall if not x[1].get('last')]
        m = len(L)
        n = max(n, len(lasts) + 1)
        n_main = n - len(lasts)
        if m + len(lasts) < math.ceil(n / 2):
            warn.append(f'{NAME} beat {b}: {m} scenes for {n} shots ({d:.1f}s)')
        ustarts = [u['start'] for u in units if u['beat'] == b]
        cuts = [t0]
        for k in range(1, n):
            ideal = t0 + d * k / n
            near = min(ustarts, key=lambda s: abs(s - 0.1 - ideal)) - 0.1 if ustarts else ideal
            c = near if b > TEASER and abs(near - ideal) < 0.7 and near - cuts[-1] > 1.4 and t1 - near > 1.4 else ideal
            cuts.append(c)
        cuts.append(t1)
        if is_r:
            extra = max(0, n_main - m); order = []
            for i in range(m):
                order.append((i, False))
                if i < extra:
                    order.append((i, True))
            order = order[:n_main]
        else:
            order = [(k % m, k >= m) for k in range(n_main)]
        for k in range(n):
            if k >= n_main:
                st, v = lasts[k - n_main]; isc = False
            else:
                st, v = L[order[k][0]]; isc = order[k][1]
            v = dict(json.loads(json.dumps(v))); v.pop('last', None)
            fc = v.pop('fc', [540, 960, 1.6] if is_r else [960, 540, 1.6])
            key = json.dumps([st, v], sort_keys=True)
            specs.setdefault(key, []).append(b)
            shots.append(dict(
                b=b, s=int(round(cuts[k] * FPS)), e=int(round(cuts[k + 1] * FPS)),
                set=st, v=v, close=isc, z=fc[2], fx=fc[0], fy=fc[1],
                dir=1 if (len(shots) % 2 == 0) else -1, off=(len(shots) * 37) % 120,
            ))
        ch = BEATS[b][0]
        if ch is not None:
            if ch != 'Intro':
                chn += 1
                chapters.append(dict(s=int(round(t0 * FPS)) + 2, n=chn, title=ch, t=round(t0, 2)))
            else:
                chapters.append(dict(s=-999, n=0, title=ch, t=0.0))

    for i in range(len(shots) - 1):
        shots[i]['e'] = shots[i + 1]['s']
    frames = int(math.ceil((bstart[-1] + ENDS if NAME == 'long' else dur) * FPS))
    shots[-1]['e'] = frames
    if NAME == 'long' and nb - 1 in last:
        assert last[nb - 1]['end'] - bstart[-1] <= 3.0, ('question longer than 3 s', last[nb - 1]['end'] - bstart[-1])

    recap_from, recap_frames = None, 0
    rpart = targets.reel_part_num(NAME)
    if rpart and rpart >= 2:
        b0_end = max((s['e'] for s in shots if s['b'] == 0), default=0)
        recap_from = rpart - 1
        recap_frames = b0_end
        recap_s = b0_end / FPS
        if recap_s < 7.0 or recap_s > 13.5:
            warn.append(f'{NAME}: Part {rpart - 1} opening recap (beat 0) is {recap_s:.1f}s (target ~10.0s)')

    dups = {k: v for k, v in specs.items() if len(set(v)) > 1}
    out = dict(
        fps=FPS,
        frames=frames,
        end_s=(round(bstart[-1], 3) if NAME == 'long' else None),
        recapFromPart=recap_from,
        recapFrames=recap_frames,
        shots=shots,
        chapters=[c for c in chapters if c['s'] >= 0],
        chapter_times=[(c['t'], c['title']) for c in chapters],
    )
    os.makedirs('src', exist_ok=True)
    json.dump(out, open(f'src/shots_{NAME}.json', 'w', encoding='utf-8'))

    lens = [s['e'] - s['s'] for s in shots]
    tmax = max((l for s, l in zip(shots, lens) if s['b'] <= TEASER), default=0) / FPS
    print(f'{NAME}: {dur:.1f}s, {len(shots)} shots, {len(specs)} unique scenes, {len(shots) / max(0.01, dur / 60):.1f} screens/min, shot len min {min(lens) / FPS:.1f}s max {max(lens) / FPS:.1f}s; teaser max {tmax:.1f}s')
    re_ = sum(1 for x in shots if x['close'])
    print(f'{NAME}: re-shown scenes {re_}/{len(shots)} = {re_ / max(1, len(shots)) * 100:.0f}% (the law is 0)')
    for w in warn:
        print('WARN', w)
    for k, v in dups.items():
        print('DUP', k[:120], v)

    if (re_ or dups) and os.environ.get('SK_ALLOW_RESHOW') != '1':
        need = {}
        for x in shots:
            if x['close']:
                need[x['b']] = need.get(x['b'], 0) + 1
        msg = [f'ONE-USE LAW FAILED (tools/build_shots.py {NAME})']
        if re_:
            msg.append(f'{re_} shot(s) reuse a scene from their own beat as a close-up.')
            msg.append(f'Add this many MORE scenes to story/scenes_{NAME}.py: ' +
                       ', '.join(f'beat {b} +{n}' for b, n in sorted(need.items(), key=lambda x: -x[1])))
        if dups:
            msg.append(f'{len(dups)} scene spec(s) appear in more than one beat (see DUP lines above).')
            msg.append('Change the camera, the people positions or a prop so each use is a NEW picture.')
        msg.append('Draft override (never for delivery): SK_ALLOW_RESHOW=1 python3 tools/build_shots.py ' + NAME)
        raise SystemExit('\n  '.join(msg))


if __name__ == '__main__':
    arg = sys.argv[1] if len(sys.argv) > 1 else 'long'
    for nm in targets.resolve_targets(arg, kind='scenes'):
        if os.path.exists(f'story/scenes_{nm}.py') and os.path.exists(f'audio/{nm}/timing.json'):
            build_one(nm)
