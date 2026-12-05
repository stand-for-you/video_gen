"""TARGETS - the one place that knows which videos this work folder is making.

The old engine knew exactly two videos: `long` and `reel`. This version keeps both of those and
adds the PART videos that tools/split_plan.py works out from the narration length, so the number
of videos is decided by the story, never hardcoded.

TWO DIFFERENT QUESTIONS, and they no longer have the same answer:
    render_videos()       what the CLOUD RENDERS  - always segments, for speed
    deliverable_videos()  what the VIEWER GETS    - one long video, and the Reel in parts

THE LONG VIDEO IS DELIVERED WHOLE. However long the story is, the audience gets ONE file. It is still
RENDERED in segments, because that is the only way to keep each GitHub job under the runner's 180-minute
timeout - a 10-minute video rendered as 20 jobs would be about 3 hours of work per job and every job
would be killed. The segments are joined back into one file by tools/assemble.py before delivery, so
the split is an internal detail of the renderer and never reaches the viewer.

THE REEL IS DELIVERED IN PARTS. A vertical video must stay under 3 minutes to post, so a Reel that
retells the whole story is delivered as Part 1, Part 2, ... each under the limit.

Names used everywhere (tools, ci/plan.py, the workflow):
    long                 the delivered long video (1920x1080) - ONE file, always.
    long_p1 .. long_pN    its RENDER SEGMENTS. Internal: joined back together, never delivered on their own.
    reel                 the vertical video (1080x1920), one speaker, when the whole retelling fits in one.
    reel_p1 .. reel_pN    the delivered Reel parts when it does not.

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


# Bases whose segments are joined back into ONE delivered file. The long video is delivered whole;
# the Reel is not, because a vertical post has a hard length limit.
MERGED = ('long',)


def render_videos(arg: str = 'all') -> list[str]:
    """What the cloud actually RENDERS: the segments. Each is a frame range of its master composition,
    which is what keeps every GitHub job comfortably under the runner timeout."""
    out = []
    for b in BASES:
        if arg not in ('all', b) and base_of(arg) != b:
            continue
        if not has_shots(b):
            continue
        pn = part_names(b)
        out.extend(pn if pn else [b])
    return out


def deliverable_videos(arg: str = 'all') -> list[str]:
    """What the VIEWER GETS. The long video is ONE file however many segments it was rendered in;
    the Reel is delivered as its parts."""
    out = []
    for b in BASES:
        if arg not in ('all', b) and base_of(arg) != b:
            continue
        if not has_shots(b):
            continue
        if b in MERGED:
            out.append(b)                       # one file, segments joined by tools/assemble.py
        else:
            pn = part_names(b)
            out.extend(pn if pn else [b])
    return out


def segments_of(video: str) -> list[str]:
    """The render segments that make up one DELIVERED video, in play order.
    'long' -> ['long_p1', 'long_p2', ...] when it was segmented, else ['long'].
    A Reel part is delivered as itself, so it is its own only segment."""
    if part_num(video) is not None:
        return [video]
    pn = part_names(base_of(video))
    return pn if pn else [video]


def resolve(arg: str = 'all') -> list[str]:
    if arg in ('all',):
        return render_videos('all')
    if arg in BASES:
        return render_videos(arg)
    if part_num(arg) is not None:
        return [arg]
    sys.exit('unknown target %r (use: all, long, reel, or long_pN / reel_pN)' % arg)


def label(name: str) -> str:
    """Label used in file names: '' for a whole delivered video, '_Part2_of_3' for a delivered Reel part.
    A long video never carries one, because its segments are joined before delivery."""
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
