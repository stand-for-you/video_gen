"""SHOT-LIST GATE - every fault visible BEFORE rendering, in about a second.

Supports: python3 tools/gate_shots.py long|reel1..reel5|reels|all|reel
Exit 1 on any FAIL. Run it after tools/build_shots.py and before any render.
"""
import sys, json, os

sys.path[:0] = [os.path.dirname(os.path.abspath(__file__))]
import targets  # noqa: E402


def gate_one(name: str) -> int:
    fails = 0

    def chk(title, ok, val, need):
        nonlocal fails
        print(f"{'PASS' if ok else 'FAIL'}  {name} {title}: {val}  (need {need})")
        if not ok:
            fails += 1

    path = f'src/shots_{name}.json'
    if not os.path.exists(path):
        print(f'FAIL  {path} not found - run: python3 tools/build_shots.py {name}')
        return 1
    J = json.load(open(path, encoding='utf-8'))
    S = J['shots']
    fps = J.get('fps', 10)
    CARDS = ('end', 'qcard', 'rqcard', 'crtoff', 'rcrtoff', 'choice')
    body = [s for s in S if s['set'] not in CARDS]
    if not body:
        print(f'FAIL  {name}: no story shots in {path}')
        return 1
    dur = J['frames'] / fps
    end_s = J.get('end_s') or dur
    is_r = targets.is_reel(name)

    spm = len(S) / (min(dur, end_s) / 60)
    chk('screens per minute', spm >= (18 if is_r else 20), f'{spm:.1f}', '>= 20 long / 18 reel')

    # ---- THE ONE-USE LAW: a picture is used ONCE.
    rs = [s for s in body if s.get('close')]
    chk('re-shown scenes', not rs, f'{len(rs)} of {len(body)}',
        '0 - add a scene to each beat listed in build_shots WARN')
    seen = {}
    for s in body:
        v = {k: val for k, val in (s.get('v') or {}).items() if k not in ('alt', 'off', 'dir', 'fc')}
        seen.setdefault(json.dumps([s['set'], v], sort_keys=True), []).append(s)
    dup = {k: v for k, v in seen.items() if len(v) > 1}
    chk('identical scene specs anywhere in the video', not dup,
        sum(len(v) - 1 for v in dup.values()),
        '0 - change camera, people positions or a prop so each picture is new')
    if dup:
        print('      FIX LIST (worst first):')
        for k, v in sorted(dup.items(), key=lambda kv: -len(kv[1]))[:14]:
            print(f'        {len(v)}x  {k[:84]}')
            print('             at ' + ', '.join(f"{s['s'] / fps:.1f}s" for s in v[:8]))
        need = {}
        for v in dup.values():
            for s in v[1:]:
                need[s['b']] = need.get(s['b'], 0) + 1
        print('      beats needing more scenes: ' +
              ', '.join(f'beat {b} +{n}' for b, n in sorted(need.items(), key=lambda x: -x[1])[:12]))

    # ---- one place must not carry the whole video
    setc = {}
    for s in body:
        setc[s['set']] = setc.get(s['set'], 0) + 1
    cap = max(3, int(len(body) * 0.18))
    hot = {k: v for k, v in sorted(setc.items(), key=lambda kv: -kv[1]) if v > cap}
    chk('one set carrying too much of the video', not hot, hot or 'spread ok',
        f'no set in more than {cap} shots of {len(body)} (write more places)')

    # ---- 10s recap check on Part 2..5 Reels
    rpart = targets.reel_part_num(name)
    if rpart and rpart >= 2:
        b00 = [s for s in S if s.get('b') == 0]
        rec_s = sum((s['e'] - s['s']) for s in b00) / fps
        chk(f'Part {rpart - 1} recap (~10s)', 7.0 <= rec_s <= 14.0, f'{rec_s:.1f}s', '7-14s (target ~10s)')

    # ---- pacing
    lens = [(s['e'] - s['s']) / fps for s in body]
    chk('longest story shot', max(lens) <= 4.6, f'{max(lens):.1f}s', '<= 4.6 s')
    teaser = [s for s in S if s['b'] <= J.get('teaser', 2 if name == 'long' else 0)]
    if teaser:
        tmax = max((s['e'] - s['s']) / fps for s in teaser)
        chk('teaser picture change', tmax <= 2.6, f'{tmax:.1f}s', '<= 2.6 s')
    chk('first frame is a story picture, not a card', S[0]['set'] not in CARDS, S[0]['set'],
        'the creepiest picture of the story')

    # ---- ONE-CREATURE LAW: one antagonist, one design, every shot
    cids = {}
    for s in body:
        v = s.get('v') or {}
        c = v.get('c') or v.get('creature') or v.get('ghost')
        if c:
            cids[str(c)] = cids.get(str(c), 0) + 1
    decl = None
    try:
        with open('story/creature.json', encoding='utf-8') as fh:
            decl = json.load(fh)
    except (FileNotFoundError, ValueError):
        pass
    if cids or (decl and decl.get('id')):
        print('      creature shots: ' + (', '.join(f'{k} x{v}' for k, v in sorted(cids.items())) or 'none'))
        if decl and decl.get('id'):
            allowed = {decl['id']} | set(decl.get('variants') or [])
            stray = sorted(set(cids) - allowed)
            chk('creature matches story/creature.json', not stray, stray or sorted(cids),
                f'only {sorted(allowed)} - one antagonist, one design, whole video')
            n = sum(cids.get(k, 0) for k in allowed)
            need_n = int(decl.get('min_shots', 6))
            chk('shots showing the creature', n >= need_n, n, f'>= {need_n} (it must be SEEN)')
        else:
            chk('creature declared', False, sorted(cids),
                'story/creature.json has no id - declare the antagonist so its design is locked')

    return fails


def main():
    arg = sys.argv[1] if len(sys.argv) > 1 else 'long'
    tot_fails = 0
    for nm in targets.resolve_targets(arg, kind='shots'):
        tot_fails += gate_one(nm)
    print('SHOT GATE:', 'FAIL' if tot_fails else 'PASS')
    return 1 if tot_fails else 0


if __name__ == '__main__':
    sys.exit(main())
