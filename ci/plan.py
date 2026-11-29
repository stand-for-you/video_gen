"""Cloud & Local 20-Job Render Planner.

ALWAYS splits EVERY target video into EXACTLY 20 render jobs (JOBS_PER_VIDEO = 20),
whether total frames are very small or very large.

Supports: long, reel1..reel5, reels, all, legacy reel, thumbs.
Outputs (GITHUB_OUTPUT format):
  prefix, target, engine, jobs_per_video, matrix (all jobs), matrix_long, matrix_reel1..matrix_reel5, matrix_reel
"""
from __future__ import annotations
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
sys.path[:0] = [os.path.join(ROOT, 'tools')]
import targets  # noqa: E402

JOBS_PER_VIDEO = 20
FLAGS = '--scale=0.6 --crf=22 --muted --gl=swiftshader --timeout=240000 --log=error'


def frames(name: str) -> int:
    if os.path.exists('src/film.json'):
        film = json.load(open('src/film.json', encoding='utf-8'))
        ff = (film.get(name) or {}).get('filmFrames')
        if ff:
            return int(ff)
    d = json.load(open(f'src/shots_{name}.json', encoding='utf-8'))
    return int(d.get('frames') or d.get('total_frames'))


def partition_20(n_frames: int) -> list[tuple[int, int, int]]:
    """Return exact 20 entries of (a, b, skip): always 20 jobs even when n_frames < 20 or > 30000."""
    n = max(0, int(n_frames))
    q, r = divmod(n, JOBS_PER_VIDEO)
    ranges: list[tuple[int, int, int]] = []
    cur = 0
    for i in range(JOBS_PER_VIDEO):
        cnt = q + (1 if i < r else 0)
        if cnt > 0:
            a, b = cur, cur + cnt - 1
            cur += cnt
            ranges.append((a, b, 0))
        else:
            ranges.append((0, 0, 1))
    return ranges


def prefix() -> str:
    p = (os.environ.get('IN_PREFIX') or '').strip()
    if not p and os.path.exists('story/upload.json'):
        title = str(json.load(open('story/upload.json', encoding='utf-8')).get('title') or '')
        p = re.sub(r'[^A-Za-z0-9_-]', '', title.strip().replace(' ', '_'))[:80]
    if not p and os.path.exists('story/prefix.txt'):
        p = open('story/prefix.txt', encoding='utf-8').read().strip()
    if not p:
        p = 'Scroll_Kaos_Video'
    if not re.fullmatch(r'[A-Za-z0-9_-]{1,80}', p):
        sys.exit(f'bad file prefix {p!r}: use only letters, numbers, _ and - (example: Night_Visitor)')
    return p


def jobs_for(name: str) -> list[dict]:
    if not os.path.exists(f'src/shots_{name}.json'):
        return []
    n = frames(name)
    comp = targets.comp_name(name)
    out = []
    for i, (a, b, skip) in enumerate(partition_20(n)):
        out.append({
            'key': name,
            'comp': comp,
            'i': i,
            'a': a,
            'b': b,
            'skip': skip,
            'file': f'{name}_part{i}.mp4',
            'parts': JOBS_PER_VIDEO,
            'flags': FLAGS,
        })
    return out


def plan():
    target = (os.environ.get('IN_TARGET') or 'all').strip() or 'all'
    valid = ('all', 'long', 'reels', 'reel', 'reel1', 'reel2', 'reel3', 'reel4', 'reel5', 'thumbs')
    if target not in valid:
        sys.exit(f'bad target {target!r} (expected one of {", ".join(valid)})')

    per_video: dict[str, list[dict]] = {
        'long': [], 'reel1': [], 'reel2': [], 'reel3': [], 'reel4': [], 'reel5': [], 'reel': []
    }
    combined: list[dict] = []

    if target in ('all', 'long'):
        per_video['long'] = jobs_for('long')
        combined.extend(per_video['long'])

    reel_list = (
        targets.active_reels(kind='shots')
        if target in ('all', 'reels')
        else ([target] if target not in ('long', 'thumbs') else [])
    )
    for r in reel_list:
        if r in per_video:
            per_video[r] = jobs_for(r)
            combined.extend(per_video[r])

    return target, 'scroll-kaos-2d', combined, per_video


if __name__ == '__main__':
    t, eng, combined, per_video = plan()
    print(f'prefix={prefix()}')
    print(f'target={t}')
    print(f'engine={eng}')
    print(f'jobs_per_video={JOBS_PER_VIDEO}')
    print(f'matrix={json.dumps(combined, separators=(",", ":"))}')
    for k, jobs in per_video.items():
        print(f'matrix_{k}={json.dumps(jobs, separators=(",", ":"))}')
    if '--show' in sys.argv:
        for x in combined:
            rng = 'SKIP' if x['skip'] else f"frames {x['a']}-{x['b']}"
            print(f"  {x['comp']:5} part {x['i']:2d}/{JOBS_PER_VIDEO}: {rng:16} -> renders/{x['file']}", file=sys.stderr)
