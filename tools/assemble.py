"""ASSEMBLE - join each video's 20 rendered chunks and encode the finished file.

Usage (runs in the cloud assemble job; also runs on your computer to re-encode downloaded chunks):
    python3 tools/assemble.py <File_Prefix> [all|long|reel|long_pN|reel_pN]

For every DELIVERED video (tools/targets.py decides what that is):
  1. concat its chunks, in play order, with no re-encode. A long video was rendered in SEGMENTS to keep
     each cloud job short, so its chunks come from every segment in turn - long_p1_part00 .. long_pN_part19 -
     and they are joined back into ONE file here. The viewer never sees the segmentation.
  2. mux the matching sound: the master's audio, or the part's own slice from tools/split_media.py
  3. burn the vertical captions for a Reel (.ass), using that part's own cut captions
  4. encode x264 CRF from engine.json, +faststart, and copy the part's .srt files into final/

The picture, the sound and the captions are all cut at the SAME instants (tools/split_plan.py
decides them once, in frames; tools/split_media.py applies them to sound and captions), so a part
starts at 0 with its first frame, its first word and its first caption together.
"""
from __future__ import annotations
import json
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path[:0] = [HERE]
import targets  # noqa: E402

ROOT = os.path.dirname(HERE)
os.chdir(ROOT)
FF = ['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y']
JOBS = 20


def cfg(key, dflt):
    c = json.load(open('engine.json', encoding='utf-8')) if os.path.exists('engine.json') else {}
    return c.get(key, dflt)


def chunks(video: str) -> list[str]:
    """Every chunk of a DELIVERED video, in play order - walking its render segments in turn."""
    got, missing = [], []
    for seg in targets.segments_of(video):
        for i in range(JOBS):
            f = 'renders/%s_part%02d.mp4' % (seg, i)
            if os.path.exists(f):
                got.append(f)
            elif not os.path.exists(f + '.skip'):
                missing.append(os.path.basename(f))
    if missing:
        sys.exit('%s: missing %d chunk(s): %s' % (video, len(missing), ', '.join(missing)))
    if not got:
        sys.exit('%s: no chunks at all' % video)
    return got


def join(video: str) -> str:
    out = 'renders/%s_raw.mp4' % video
    lst = 'renders/%s_list.txt' % video
    with open(lst, 'w', encoding='utf-8') as f:
        for c in chunks(video):
            f.write("file '%s'\n" % os.path.basename(c))
    subprocess.run(FF + ['-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy', out], check=True)
    return out


def audio_for(video: str) -> str:
    base = targets.base_of(video)
    n = targets.part_num(video)
    if n is None:
        p = 'audio/%s/final_safe.m4a' % base
    else:
        p = 'audio/%s/part%d.m4a' % (base, n)
    if not os.path.exists(p):
        sys.exit('missing %s - run tools/safe_audio.py and tools/split_media.py first' % p)
    return p


def captions_for(video: str):
    """Vertical burned-in captions (.ass) for a Reel video, or None."""
    base = targets.base_of(video)
    if base != 'reel':
        return None
    n = targets.part_num(video)
    p = 'audio/reel/%s.ass' % video if n is not None else 'audio/reel/captions.ass'
    return p if os.path.exists(p) else None


def srt_for(video: str) -> list[tuple[str, str]]:
    """(source, suffix) subtitle files that travel with this video.

    Only the LONG video has .srt files - tools/subs.py writes out/en.srt and out/hi.srt from the
    long narration. The vertical video carries its captions burned into the picture (.ass) and has
    no sidecar subtitles, so it must not be handed the long video's ones."""
    if targets.base_of(video) != 'long':
        return []
    n = targets.part_num(video)
    if n is None:
        return [('out/en.srt', 'English'), ('out/hi.srt', 'Hindi')]
    return [('out/%s.en.srt' % video, 'English'), ('out/%s.hi.srt' % video, 'Hindi')]


def encode(prefix: str, video: str) -> str:
    base = targets.base_of(video)
    raw = join(video)
    aud = audio_for(video)
    ass = captions_for(video)
    crf = int(cfg('crf', 18)) + (2 if base == 'reel' else 0)
    maxrate = '6M' if base == 'reel' else '8M'
    bufsize = '12M' if base == 'reel' else '16M'
    fps = str(int(cfg('fps', 30)))
    out = 'final/' + targets.out_name(prefix, video)
    os.makedirs('final', exist_ok=True)
    cmd = FF + ['-i', raw, '-i', aud, '-map', '0:v', '-map', '1:a']
    if ass:
        fonts = 'fonts' if os.path.isdir('fonts') else '/usr/share/fonts/truetype/google-fonts'
        cmd += ['-vf', 'ass=%s:fontsdir=%s' % (ass, fonts)]
    cmd += ['-c:v', 'libx264', '-preset', 'veryfast', '-crf', str(crf),
            '-maxrate', maxrate, '-bufsize', bufsize, '-pix_fmt', 'yuv420p', '-r', fps,
            '-c:a', 'copy', '-movflags', '+faststart', '-shortest', out]
    subprocess.run(cmd, check=True)
    for src, suffix in srt_for(video):
        if os.path.exists(src):
            dst = 'final/%s%s_%s.srt' % (prefix, targets.label(video), suffix)
            open(dst, 'wb').write(open(src, 'rb').read())
    mb = os.path.getsize(out) / 1048576
    print('%-12s -> %s  (%.1f MiB)' % (video, os.path.basename(out), mb))
    return out


if __name__ == '__main__':
    pre = sys.argv[1] if len(sys.argv) > 1 else 'Scroll_Kaos_Video'
    arg = sys.argv[2] if len(sys.argv) > 2 else 'all'
    if arg == 'thumbs':
        sys.exit(0)
    vids = targets.deliverable_videos('all') if arg == 'all' else targets.deliverable_videos(arg)
    print('assembling %d delivered video(s): %s' % (len(vids), ', '.join(vids)))
    for v in vids:
        segs = targets.segments_of(v)
        if len(segs) > 1:
            print('  %s is joined from %d render segments: %s' % (v, len(segs), ', '.join(segs)))
    for v in vids:
        encode(pre, v)
