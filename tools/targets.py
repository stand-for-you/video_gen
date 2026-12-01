"""TARGETS - the one place that knows which videos this work folder is making.

The old engine knew exactly two videos: `long` and `reel`. This version keeps both of those and
adds the PART videos that tools/split_plan.py works out from the narration length, so the number
of videos is decided by the story, never hardcoded.

Names used everywhere (tools, ci/plan.py, the workflow):
    long                 the full-length master (1920x1080). Always rendered; it is what the parts are cut from.
    long_p1 .. long_pN    the part videos (1920x1080), N = ceil(total / 180 s). Only when the master is over 3 minutes.
    reel                 the vertical video (1080x1920), one speaker.
    reel_p1 .. reel_pN    part videos for a vertical cut longer than 3 minutes (rare: a Reel is normally 2:40-2:55).

Every one of those is a VIDEO, and ci/plan.py gives every video EXACTLY 20 GitHub Actions jobs.

    python3 tools/targets.py            # print what this work folder will produce
"""
from __future__ import annotations
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))

BASES = ('long', 'reel')
COMPS = {'long': 'Long', 'reel': 'Reel'}


def base_of(name: str) -> str:
    """'long_p3' -> 'long'. 'reel' -> 'reel'."""
    return name.split('_p')[0]


def part_num(name: str):
    """'long_p3' -> 3. 'long' -> None."""
    m = re.fullmatch(r'(long|reel)_p(\d+)', name)
    return int(m.group(2)) if m else None


def comp_name(name: str) -> str:
    """Which Remotion composition renders this video. Parts are frame ranges of the master,
    so a part renders from the SAME composition - no extra composition per part."""
    return COMPS[base_of(name)]


def parts_doc(base: str):
    """The split plan for 'long' or 'reel', or None when there is no plan yet."""
    p = 'src/parts_%s.json' % base
    if not os.path.exists(p):
        return None
    return json.load(open(p, encoding='utf-8'))


def part_names(base: str) -> list[str]:
    """['long_p1', 'long_p2', ...] - empty when the video is short enough to stay whole."""
    doc = parts_doc(base)
    if not doc or int(doc.get('n', 1)) <= 1:
        return []
    return ['%s_p%d' % (base, p['i']) for p in doc['parts']]


def part_range(name: str):
    """(a_frame, b_frame_exclusive, info) for a part video, or None for a master."""
    n = part_num(name)
    if n is None:
        return None
    doc = parts_doc(base_of(name))
    if not doc:
        return None
    for p in doc['parts']:
        if int(p['i']) == n:
            return int(p['a']), int(p['b']), p
    return None


def has_shots(base: str) -> bool:
    return os.path.exists('src/shots_%s.json' % base)


def deliverable_videos(arg: str = 'all') -> list[str]:
    """What gets DELIVERED. When a master is split, the parts are the deliverable and the
    master is only an intermediate - so it is not listed twice."""
    out = []
    for b in BASES:
        if arg not in ('all', b) and base_of(arg) != b:
            continue
        if not has_shots(b):
            continue
        pn = part_names(b)
        out.extend(pn if pn else [b])
    return out


def render_videos(arg: str = 'all') -> list[str]:
    """What the cloud actually RENDERS. A split master is rendered as its parts (each part is a
    frame range), so the master itself is never rendered twice."""
    return deliverable_videos(arg)


def resolve(arg: str = 'all') -> list[str]:
    if arg in ('all',):
        return render_videos('all')
    if arg in BASES:
        return render_videos(arg)
    if part_num(arg) is not None:
        return [arg]
    sys.exit('unknown target %r (use: all, long, reel, or long_pN / reel_pN)' % arg)


def label(name: str) -> str:
    """Human label used in file names: '' for a master, '_Part2_of_3' for a part."""
    n = part_num(name)
    if n is None:
        return ''
    doc = parts_doc(base_of(name))
    of = int(doc['n']) if doc else n
    return '_Part%d_of_%d' % (n, of)


def out_name(prefix: str, name: str) -> str:
    """The delivered file name for one video."""
    if base_of(name) == 'long':
        return '%s%s_YouTube_1920x1080.mp4' % (prefix, label(name))
    return '%s%s_Reel_1080x1920.mp4' % (prefix, label(name))


if __name__ == '__main__':
    os.chdir(os.path.dirname(HERE))
    arg = sys.argv[1] if len(sys.argv) > 1 else 'all'
    vids = resolve(arg)
    print('videos to render (%d), 20 GitHub Actions jobs each = %d jobs:' % (len(vids), 20 * len(vids)))
    for v in vids:
        r = part_range(v)
        if r:
            a, b, info = r
            print('  %-10s %-6s frames %6d-%-6d  %6.1fs  %s'
                  % (v, comp_name(v), a, b, info['secs'], info['cut_reason']))
        else:
            d = 'src/shots_%s.json' % base_of(v)
            n = json.load(open(d, encoding='utf-8'))['frames'] if os.path.exists(d) else 0
            print('  %-10s %-6s frames %6d-%-6d  (whole video)' % (v, comp_name(v), 0, n))
