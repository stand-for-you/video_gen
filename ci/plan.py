"""Cloud compile PLAN for a THREE-PART REEL story (runs first in GitHub Actions; also works on your own computer).
Prints the GitHub Actions outputs:  prefix=<file prefix>  target=<all|long|reel|thumbs>  engine=v04  matrix=<JSON list of render jobs>
EXACTLY engine.json "parts" jobs (20) PER VIDEO: the long video = 20 jobs; Reel Part 1, Part 2 and Part 3 = 20 jobs each (60 jobs),
cut at the frames in src/reel_parts.json. Job names and frame ranges match tools/render.sh, so the assemble job only joins and encodes.
Inputs (environment): IN_PREFIX (optional), IN_TARGET (optional, default all)."""
import json, math, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(ROOT)
def prefix():
    p = (os.environ.get('IN_PREFIX') or '').strip()
    if not p and os.path.exists('story/upload.json'):
        p = re.sub(r'[^A-Za-z0-9_-]', '', str(json.load(open('story/upload.json', encoding='utf-8')).get('title') or '').strip().replace(' ', '_'))[:80]
    p = p or 'Scroll_Kaos_Video'
    if not re.fullmatch(r'[A-Za-z0-9_-]{1,80}', p): sys.exit(f'bad file prefix {p!r}')
    return p
def ranges(a, b, n):
    step = (b - a + n - 1) // n; out = []
    for i in range(n):
        x, y = a + i * step, min(b - 1, a + (i + 1) * step - 1)
        if x <= y: out.append((x, y))
    return out
def plan():
    target = (os.environ.get('IN_TARGET') or 'all').strip() or 'all'
    if target not in ('all', 'long', 'reel', 'thumbs'): sys.exit(f'bad target {target!r}')
    cfg = json.load(open('engine.json')); P = int(cfg.get('parts', 20))
    flags = f"--scale={cfg.get('scale', 1.0)} --crf=14 --muted --gl=swiftshader --timeout=240000 --log=error"
    m = []
    if target in ('all', 'long'):
        nl = int(json.load(open('src/shots_long.json'))['frames'])
        for i, (a, b) in enumerate(ranges(0, nl, P)): m.append(dict(comp='Long', i=i, a=a, b=b, file=f'long_part{i}.mp4', parts=P, flags=flags))
    if target in ('all', 'reel'):
        cuts = json.load(open('src/reel_parts.json'))['cuts']
        for k, (c0, c1) in enumerate(zip(cuts, cuts[1:]), 1):
            for i, (a, b) in enumerate(ranges(c0, c1, P)): m.append(dict(comp='Reel', i=(k - 1) * P + i, a=a, b=b, file=f'reel{k}_part{i}.mp4', parts=P, flags=flags))
    return target, m
if __name__ == '__main__':
    t, m = plan()
    print(f'prefix={prefix()}'); print(f'target={t}'); print('engine=v04'); print(f'matrix={json.dumps(m, separators=(",", ":"))}')
    if '--show' in sys.argv:
        for x in m: print(f"  {x['comp']:4} job {x['i']:2}: frames {x['a']}-{x['b']} -> renders/{x['file']}", file=sys.stderr)
        print(f'  {len(m)} jobs', file=sys.stderr)
