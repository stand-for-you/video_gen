"""CLOUD RENDER PLAN - every video gets EXACTLY 20 GitHub Actions jobs.

Runs first in the workflow (and on your own computer, to see the plan before you push).

WHAT IT DOES
  1. Asks tools/targets.py which videos this work folder makes. That list is decided by the
     story, not by this file: a master over 3 minutes has already been cut into part videos by
     tools/split_plan.py, and each part counts as its own video.
  2. Gives EVERY video exactly JOBS_PER_VIDEO = 20 render jobs, whatever its length. A job is one
     frame range of one composition. When a video has fewer than 20 frames the extra jobs are
     marked skip=1 so the count stays exactly 20 and the matrix never collapses.
  3. Prints the GitHub Actions outputs:
        prefix     the file-name prefix
        target     what was asked for (all | long | reel | long_pN | reel_pN)
        videos     JSON list of the video names, in delivery order
        matrix     JSON list of EVERY job (videos x 20), used by one dynamic matrix in the workflow

WHY ONE MATRIX AND NOT ONE JOB BLOCK PER VIDEO
  The number of part videos changes with every story, and a GitHub workflow cannot grow new job
  blocks at run time. One matrix with max-parallel: 20 keeps the "20 jobs per video" rule exactly
  while staying correct for 1 part or 14, and it also respects the free plan's 20-concurrent-job
  limit instead of trying to start 280 runners at once.

Inputs (environment): IN_PREFIX (optional), IN_TARGET (optional, default all).

    python3 ci/plan.py --missing renders
Prints the jobs whose chunk file is absent, so the repair job can re-render exactly those and nothing else.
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


def flags() -> str:
    """Render flags. Quality first: full scale and a low CRF, as the engine is configured."""
    cfg = json.load(open('engine.json', encoding='utf-8')) if os.path.exists('engine.json') else {}
    scale = cfg.get('scale', 1.0)
    return ('--scale=%s --crf=14 --muted --gl=swiftshader --timeout=240000 --log=error' % scale)


def frames_of(name: str) -> tuple[int, int]:
    """(first frame, last frame + 1) for one video. A part is a frame range of its master."""
    r = targets.part_range(name)
    if r:
        return r[0], r[1]
    d = json.load(open('src/shots_%s.json' % targets.base_of(name), encoding='utf-8'))
    return 0, int(d.get('frames') or d.get('total_frames'))


def partition_20(a: int, b: int) -> list[tuple[int, int, int]]:
    """Split frames [a, b) into EXACTLY 20 (start, end, skip) jobs, as evenly as possible.
    Fewer than 20 frames: the leftover jobs come back with skip=1 so there are still exactly 20."""
    n = max(0, int(b) - int(a))
    q, r = divmod(n, JOBS_PER_VIDEO)
    out, cur = [], int(a)
    for i in range(JOBS_PER_VIDEO):
        cnt = q + (1 if i < r else 0)
        if cnt > 0:
            out.append((cur, cur + cnt - 1, 0))
            cur += cnt
        else:
            out.append((0, 0, 1))
    return out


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
        sys.exit('bad file prefix %r: use only letters, numbers, _ and - (example: Night_Visitor)' % p)
    return p


def jobs_for(name: str) -> list[dict]:
    a, b = frames_of(name)
    comp = targets.comp_name(name)
    f = flags()
    out = []
    for i, (x, y, skip) in enumerate(partition_20(a, b)):
        out.append({
            'video': name,
            'comp': comp,
            'i': i,
            'a': x,
            'b': y,
            'skip': skip,
            'file': '%s_part%02d.mp4' % (name, i),
            'parts': JOBS_PER_VIDEO,
            'flags': f,
        })
    return out


def plan():
    target = (os.environ.get('IN_TARGET') or 'all').strip() or 'all'
    if target == 'thumbs':
        return target, [], []
    videos = targets.resolve(target)
    matrix = []
    for v in videos:
        matrix.extend(jobs_for(v))
    return target, videos, matrix


def missing(root: str = 'renders') -> list[dict]:
    """The jobs whose chunk is NOT on disk. This is what the repair job re-renders.

    A render job writes renders/<video>_partNN.mp4, or renders/<video>_partNN.mp4.skip for an empty job.
    After the 20 artifacts are downloaded, anything absent is a job that failed, timed out or was cancelled -
    so this is the whole fault list, however it failed, and it needs no knowledge of WHY.
    """
    _, _, matrix = plan()
    out = []
    for j in matrix:
        f = os.path.join(root, j['file'])
        if not (os.path.exists(f) or os.path.exists(f + '.skip')):
            out.append(j)
    return out


if __name__ == '__main__':
    if '--missing' in sys.argv:
        where = sys.argv[sys.argv.index('--missing') + 1] if len(sys.argv) > sys.argv.index('--missing') + 1 else 'renders'
        miss = missing(where)
        print('missing=%s' % json.dumps(miss, separators=(',', ':')))
        print('missing_count=%d' % len(miss))
        for j in miss:
            print('  MISSING %s (%s frames %d-%d)' % (j['file'], j['comp'], j['a'], j['b']), file=sys.stderr)
        sys.exit(0)
    t, videos, matrix = plan()
    print('prefix=%s' % prefix())
    print('target=%s' % t)
    print('jobs_per_video=%d' % JOBS_PER_VIDEO)
    print('videos=%s' % json.dumps(videos, separators=(',', ':')))
    print('matrix=%s' % json.dumps(matrix, separators=(',', ':')))
    if '--show' in sys.argv:
        print('%d video(s) x %d jobs = %d GitHub Actions render jobs'
              % (len(videos), JOBS_PER_VIDEO, len(matrix)), file=sys.stderr)
        for v in videos:
            a, b = frames_of(v)
            r = targets.part_range(v)
            extra = ('  %.1fs  cut: %s' % (r[2]['secs'], r[2]['cut_reason'])) if r else '  (whole video)'
            print('  %-10s %-5s frames %6d-%-6d%s' % (v, targets.comp_name(v), a, b, extra), file=sys.stderr)
