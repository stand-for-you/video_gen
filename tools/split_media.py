"""SPLIT MEDIA - cut the finished audio and the subtitles at exactly the part boundaries.

Usage (work folder, after tools/split_plan.py, tools/safe_audio.py and tools/subs.py):
    python3 tools/split_media.py long        # writes audio/long/part1.m4a ... and out/long_p1.en.srt ...
    python3 tools/split_media.py all

The picture is cut by frame number (ci/plan.py gives each part its own 20 render jobs over that
frame range). This file cuts everything that travels WITH the picture, at the same instants, so a
part's sound and captions start at 0 and line up with its first frame:

  * audio   : audio/<base>/final_safe.m4a  ->  audio/<base>/part<N>.m4a   (re-encoded, not stream-copied:
              a stream copy can only cut on a keyframe, which would slip the sound by up to a second)
  * .srt    : out/en.srt, out/hi.srt       ->  out/<name>.en.srt, out/<name>.hi.srt  (times rebased to 0,
              cues clipped at the edges, a cue that would be shorter than 0.2 s after clipping is dropped)
  * .ass    : audio/reel/captions.ass      ->  audio/reel/<name>.ass      (vertical burned-in captions)

Nothing is cut when a video is short enough to stay whole - the originals are used as they are.
"""
from __future__ import annotations
import json
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path[:0] = [HERE]
import targets  # noqa: E402

FF = ['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y']


# ---------------------------------------------------------------- time helpers
def srt_t(t: float) -> str:
    if t < 0:
        t = 0.0
    h = int(t // 3600)
    m = int(t % 3600 // 60)
    s = t - 3600 * h - 60 * m
    return '%02d:%02d:%06.3f' % (h, m, s)


def ass_t(t: float) -> str:
    if t < 0:
        t = 0.0
    h = int(t // 3600)
    m = int(t % 3600 // 60)
    s = t - 3600 * h - 60 * m
    return '%d:%02d:%05.2f' % (h, m, s)


def parse_srt_t(x: str) -> float:
    x = x.strip().replace(',', '.')
    h, m, s = x.split(':')
    return int(h) * 3600 + int(m) * 60 + float(s)


def parse_ass_t(x: str) -> float:
    h, m, s = x.strip().split(':')
    return int(h) * 3600 + int(m) * 60 + float(s)


MIN_CUE = 0.2


# ---------------------------------------------------------------- subtitle cutting
def cut_srt(src: str, dst: str, s: float, e: float) -> int:
    if not os.path.exists(src):
        return 0
    raw = open(src, encoding='utf-8-sig').read().replace('\r\n', '\n')
    out, n = [], 0
    for block in [b for b in raw.split('\n\n') if b.strip()]:
        lines = block.strip('\n').split('\n')
        ti = next((i for i, l in enumerate(lines) if '-->' in l), None)
        if ti is None:
            continue
        a, b = [p.strip() for p in lines[ti].split('-->')]
        a, b = parse_srt_t(a), parse_srt_t(b)
        a2, b2 = max(a, s), min(b, e)
        if b2 - a2 < MIN_CUE:
            continue
        n += 1
        text = '\n'.join(lines[ti + 1:])
        out.append('%d\n%s --> %s\n%s' % (n, srt_t(a2 - s).replace('.', ','), srt_t(b2 - s).replace('.', ','), text))
    # the channel's .srt rule: UTF-8, CRLF, no BOM
    open(dst, 'w', encoding='utf-8', newline='\r\n').write('\n\n'.join(out) + '\n')
    return n


def cut_ass(src: str, dst: str, s: float, e: float) -> int:
    if not os.path.exists(src):
        return 0
    head, events, n = [], [], 0
    in_events = False
    for line in open(src, encoding='utf-8-sig').read().replace('\r\n', '\n').split('\n'):
        if line.startswith('[Events]'):
            in_events = True
            head.append(line)
            continue
        if not in_events or line.startswith('Format:') or not line.startswith('Dialogue:'):
            head.append(line)
            continue
        f = line.split(',', 9)
        if len(f) < 10:
            continue
        a, b = parse_ass_t(f[1]), parse_ass_t(f[2])
        a2, b2 = max(a, s), min(b, e)
        if b2 - a2 < MIN_CUE:
            continue
        f[1], f[2] = ass_t(a2 - s), ass_t(b2 - s)
        events.append(','.join(f))
        n += 1
    open(dst, 'w', encoding='utf-8').write('\n'.join(head + events) + '\n')
    return n


# ---------------------------------------------------------------- audio cutting
def cut_audio(src: str, dst: str, s: float, e: float) -> None:
    subprocess.run(FF + ['-ss', '%.3f' % s, '-to', '%.3f' % e, '-i', src,
                         '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-ac', '2', dst], check=True)


# ---------------------------------------------------------------- main
def do_base(base: str) -> None:
    # The long video is delivered WHOLE (tools/targets.py MERGED), so cutting its sound and subtitles into
    # parts would be work nobody uses - assemble.py takes the master audio and the master .srt for it.
    if base in targets.MERGED:
        print('%s: delivered whole - no sound or caption cutting needed' % base)
        return
    names = targets.part_names(base)
    if not names:
        print('%s: one whole video (under the 3 minute limit) - nothing to cut' % base)
        return
    doc = targets.parts_doc(base)
    aud = 'audio/%s/final_safe.m4a' % base
    if not os.path.exists(aud):
        sys.exit('missing %s - run python3 tools/safe_audio.py %s first' % (aud, base))
    os.makedirs('out', exist_ok=True)
    # Only the LONG video has sidecar .srt files (tools/subs.py writes them from the long narration);
    # the vertical video carries its captions burned in as .ass. Keep them apart, or a Reel part ends
    # up with the long video's subtitles.
    for p in doc['parts']:
        name = '%s_p%d' % (base, p['i'])
        s, e = float(p['s']), float(p['e'])
        cut_audio(aud, 'audio/%s/part%d.m4a' % (base, p['i']), s, e)
        ne = nh = na = 0
        if base == 'long':
            ne = cut_srt('out/en.srt', 'out/%s.en.srt' % name, s, e)
            nh = cut_srt('out/hi.srt', 'out/%s.hi.srt' % name, s, e)
        if os.path.exists('audio/%s/captions.ass' % base):
            na = cut_ass('audio/%s/captions.ass' % base, 'audio/%s/%s.ass' % (base, name), s, e)
        bits = ['audio OK']
        if base == 'long':
            bits.append('en %3d  hi %3d' % (ne, nh))
        if na:
            bits.append('captions %d' % na)
        print('%-10s %6.1fs  %s-%s  %s' % (name, p['secs'], srt_t(s)[:-4], srt_t(e)[:-4], '  '.join(bits)))
        if ne and nh and ne != nh:
            print('   WARN english %d cues vs hindi %d cues in this part' % (ne, nh))


if __name__ == '__main__':
    arg = sys.argv[1] if len(sys.argv) > 1 else 'all'
    bases = targets.BASES if arg == 'all' else [targets.base_of(arg)]
    for b in bases:
        if targets.has_shots(b):
            do_base(b)
