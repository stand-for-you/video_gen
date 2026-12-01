"""SELFTEST - prove the engine's own rules agree with each other.

Run after ANY change to the split rule, the job count, the workflow, the voice cast or the targets:
    python3 tools/selftest.py

It needs no story, no audio and no render: it checks the rules against each other and the split
planner against arithmetic. Exits non-zero on the first disagreement, so it can sit in front of a
cloud compile and stop a broken engine before it spends 20 runners.
"""
from __future__ import annotations
import importlib.util
import json
import math
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ENG = os.path.dirname(HERE)
os.chdir(ENG)
sys.path[:0] = [HERE]

FAILS = []


def ok(cond, msg):
    print(('  ok   ' if cond else '  FAIL ') + msg)
    if not cond:
        FAILS.append(msg)


def load(name, path):
    spec = importlib.util.spec_from_file_location(name, path)
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


def read(p):
    return open(p, encoding='utf-8').read() if os.path.exists(p) else ''


# ---------------------------------------------------------------- 1. the 3 minute rule
print('1. the part rule (max 3 minutes, dynamic, never hardcoded)')
sp = load('split_plan', os.path.join(HERE, 'split_plan.py'))
ok(sp.MAX_PART_S == 180.0, 'MAX_PART_S is 180 s (3 minutes)')
ok(sp.MIN_PART_S < sp.MAX_PART_S, 'MIN_PART_S is below the limit')


def units(total, breaks=(), step=3.0):
    us, t, i, beat = [], 0.0, 0, 0
    bt = sorted(breaks)
    while t < total - 0.01:
        d = min(step, total - t)
        ch = None
        if bt and abs(t - bt[0]) < 1e-6:
            ch = 'Ch%d' % int(t)
            beat += 1
            bt.pop(0)
        us.append(dict(i=i, beat=beat, chapter=ch, who='nar',
                       text='He walked across the room slowly.',
                       start=round(t, 3), end=round(t + d - 0.3, 3)))
        t += d
        i += 1
    return us


worst_over, worst_sum, worst_short, n_wrong = 0.0, 0.0, 0.0, 0
for ms in [x / 2 for x in range(6, 121)]:          # 3.0 .. 60.0 minutes, every 30 s
    total = ms * 60
    for brs in ([], [x * 150.0 for x in range(1, int(total // 150) + 1)]):
        parts = sp.plan(total, units(total, brs), [])
        want = max(1, int(math.ceil(total / sp.MAX_PART_S)))
        n_wrong += (len(parts) != want)
        worst_over = max(worst_over, max(p['secs'] for p in parts) - sp.MAX_PART_S)
        worst_sum = max(worst_sum, abs(sum(p['secs'] for p in parts) - total))
        worst_short = min(worst_short, min(p['secs'] for p in parts) - sp.MIN_PART_S) \
            if len(parts) > 1 else worst_short
ok(worst_over <= 1e-6, 'no part is ever longer than 3 minutes (worst overshoot %.4fs)' % max(0.0, worst_over))
ok(worst_sum <= 0.05, 'the parts always add up to the whole video (worst drift %.4fs)' % worst_sum)
ok(n_wrong == 0, 'the part count is always ceil(total / 180) - the formula, not a table')
ok(worst_short >= -1e-6, 'no part falls below the %.0fs floor' % sp.MIN_PART_S)

# the user's worked examples must come out of the formula, not out of a hardcoded list
src = read(os.path.join(HERE, 'split_plan.py'))
ok(not re.search(r'\b(420|480|600)\b', src), 'no video length is hardcoded in the splitter')
for label, total, brs, want_n in [('7 min', 420.0, [120.0, 240.0], 3),
                                  ('8 min', 480.0, [150.0, 300.0], 3),
                                  ('10 min', 600.0, [150.0, 300.0, 450.0], 4)]:
    p = sp.plan(total, units(total, brs), [])
    got = ' + '.join(sp._ts(x['secs']) for x in p)
    ok(len(p) == want_n and max(x['secs'] for x in p) <= 180.0, '%s -> %d parts: %s' % (label, len(p), got))

# a short video is never split
for s in (60.0, 164.0, 179.9):
    ok(len(sp.plan(s, units(s), [])) == 1, '%.1fs stays one whole video' % s)

# ---------------------------------------------------------------- 2. exactly 20 jobs per video
print('2. exactly 20 GitHub Actions jobs per video')
spec = importlib.util.spec_from_file_location('ciplan', os.path.join(ENG, 'ci', 'plan.py'))
cp = importlib.util.module_from_spec(spec)
try:
    spec.loader.exec_module(cp)
except SystemExit:
    pass
ok(cp.JOBS_PER_VIDEO == 20, 'ci/plan.py JOBS_PER_VIDEO is 20')
for a, b in [(0, 0), (0, 1), (0, 19), (0, 20), (0, 37), (100, 4321), (0, 300000)]:
    part = cp.partition_20(a, b)
    live = [x for x in part if not x[2]]
    covered = sum(x[1] - x[0] + 1 for x in live)
    gaps = all(live[i][1] + 1 == live[i + 1][0] for i in range(len(live) - 1))
    ok(len(part) == 20 and covered == max(0, b - a) and gaps,
       'frames %d-%d -> exactly 20 jobs, %d frames covered, no gap or overlap' % (a, b, covered))

wf = read(os.path.join(ENG, '.github', 'workflows', 'compile.yml'))
ok('max-parallel: 20' in wf, 'the workflow runs 20 jobs at a time')
ok(wf.count('fromJSON(needs.plan.outputs.matrix)') == 1,
   'one dynamic matrix (so the number of part videos can change per story)')
ok(not re.search(r'matrix_reel[1-5]', wf), 'no hardcoded reel1..reel5 job blocks left in the workflow')

# ---------------------------------------------------------------- 3. cloud only
print('3. rendering happens only in the cloud')
rs = read(os.path.join(HERE, 'render.sh'))
ok('exit 2' in rs and 'DISABLED' in rs, 'tools/render.sh refuses to render locally')
ok('npx remotion render' not in rs, 'tools/render.sh contains no render command at all')
ok('npx remotion render' in read(os.path.join(ENG, 'ci', 'render_part.sh')),
   'ci/render_part.sh (the cloud job) is the only place that renders')
cc = read(os.path.join(HERE, 'cloud_compile.sh'))
ok('split_plan.py' in cc and 'split_media.py' in cc,
   'cloud_compile.sh plans the parts and cuts sound/captions before pushing')

# ---------------------------------------------------------------- 4. targets and file names
print('4. targets, part names and delivered file names')
import targets as tg  # noqa: E402
ok(tg.base_of('long_p3') == 'long' and tg.part_num('long_p3') == 3, 'long_p3 reads as long, part 3')
ok(tg.part_num('long') is None, 'a master has no part number')
ok(tg.comp_name('long_p2') == 'Long' and tg.comp_name('reel_p1') == 'Reel',
   'a part renders from its master composition (no extra composition per part)')
ok(tg.out_name('X', 'long') == 'X_YouTube_1920x1080.mp4'
   and tg.out_name('X', 'reel') == 'X_Reel_1080x1920.mp4',
   'an unsplit video keeps its plain file name')
ok('1080x1920' in tg.out_name('X', 'reel_p1') and '1920x1080' in tg.out_name('X', 'long_p1'),
   'a part file name still says its size (so the quality gate picks the right kind)')

# the sound and the captions must be cut by the same plan as the picture
sm = read(os.path.join(HERE, 'split_media.py'))
ok('-c:a' in sm and 'aac' in sm, 'the part audio is re-encoded, not stream-copied (a copy can only cut on a keyframe)')
ok("newline='\\r\\n'" in sm, 'a cut .srt keeps CRLF line endings')
asm = read(os.path.join(HERE, 'assemble.py'))
ok('split_media' in read(os.path.join(ENG, 'ci', 'assemble.sh')),
   'the assemble step cuts sound and captions before encoding')
ok('quality_gate.py' in read(os.path.join(ENG, 'ci', 'assemble.sh')),
   'the assemble step runs the quality gate on every delivered file')
ok('_part%02d.mp4' in asm, 'assemble joins the 20 numbered chunks of each video')
# the vertical video has burned-in captions and NO sidecar .srt: handing it the long video's
# subtitles was a real bug, so both sides of the split are pinned here
ok("base_of(video) != 'long'" in asm, 'only the long video gets .srt files (the Reel has burned-in captions)')
ok("base == 'long'" in sm, 'split_media cuts .srt only for the long video')

# the 3-minute rule has to be enforced on the finished file too, not only in the planner
qg = read(os.path.join(HERE, 'quality_gate.py'))
ok('3 minute delivery limit' in qg, 'the quality gate rejects any delivered video over 3:00')
ok('180' in qg, 'the gate uses the same 180 s limit as the splitter')

# ---------------------------------------------------------------- 5. the voice cast
print('5. the voice cast')
vp = os.path.join(ENG, 'story', 'voices.py')
if os.path.exists(vp):
    v = load('voices', vp)
    V = getattr(v, 'VOICES', {})
    ok('nar' in V, 'the cast has a narrator tag (the Reel forces every line to it)')
    ok(all(isinstance(x, tuple) and len(x) == 2 for x in V.values()),
       'every voice is (name, speed)')
    names = getattr(v, 'SPEAKER_NAMES', {})
    missing = [t for t in V if t not in names]
    ok(not missing, 'every voice tag has an on-screen name entry%s'
       % ('' if not missing else ': missing ' + ', '.join(missing)))
    pitch = getattr(v, 'PITCH', {})
    ok(all(t in V for t in pitch), 'every pitch-shifted tag is a real voice tag')
    ok(all(hasattr(v, k) for k in ('GAP', 'BEAT_GAP', 'CHAP_GAP')), 'the pace (GAP/BEAT_GAP/CHAP_GAP) is set')
    tts = read(os.path.join(HERE, 'tts.py'))
    ok("getattr(_v, 'GAP'" in tts, 'tools/tts.py takes the pace from story/voices.py')
    ok("NAME == 'reel'" in tts, 'tools/tts.py still forces the Reel to one speaker')
else:
    ok(False, 'story/voices.py is missing')

# ---------------------------------------------------------------- 6. engine settings
print('6. engine settings')
if os.path.exists('engine.json'):
    e = json.load(open('engine.json', encoding='utf-8'))
    ok(int(e.get('fps', 0)) >= 30, 'fps is at least 30 (smooth motion law)')
    ok(0 < float(e.get('scale', 0)) <= 1.0, 'scale is sane')
else:
    ok(False, 'engine.json is missing')

# ---------------------------------------------------------------- 7. the one-use law
print('7. the one-use law (no picture shown twice)')
import shotsig as _sig  # noqa: E402

_base = dict(set='hall', v=dict(fr='wide', cm='push', lamp=1, pose='walk', expr='fear'), s=0)
_same = dict(_base)
ok(_sig.sameness(_base, _same) == 4, 'two identical shots score 4/4 buckets')
_one = dict(set='hall', v=dict(fr='bust', cm='push', lamp=1, pose='walk', expr='fear'), s=90)
ok(_sig.sameness(_base, _one) == 3, 'changing only the framing still counts as the same picture')
_two = dict(set='kitchen', v=dict(fr='bust', cm='push', lamp=1, pose='walk', expr='fear'), s=90)
ok(_sig.sameness(_base, _two) <= 2, 'changing TWO of place/cam/cast/state makes it a new picture')
ok(len(_sig.find_repeats([_base, _one])) == 1, 'a near-duplicate pair is reported')
ok(len(_sig.find_repeats([_base, _two])) == 0, 'a properly varied pair is not reported')
# nudging a number must NOT hide a repeat (this is the whole point of coarse buckets)
_nudge = dict(set='hall', v=dict(fr='wide', cm='push', lamp=1, pose='walk', expr='fear', off=7), s=90)
ok(_sig.sameness(_base, _nudge) == 4, 'a bookkeeping field does not make a new picture')
# the deliberate tighter re-show is exempt, and capped elsewhere
_reuse = dict(_one); _reuse['reuse'] = True
ok(len(_sig.find_repeats([_base, _reuse])) == 0, 'a marked re-show is not counted as a repeat')

gs = read(os.path.join(HERE, 'gate_shots.py'))
ok('shotsig' in gs and 'sys.exit' in gs, 'tools/gate_shots.py enforces it and can exit non-zero')
cp_src = read(os.path.join(HERE, 'checkpoint.py'))
ok("'oneuse'" in cp_src, 'the one-use gate runs as a checkpoint stage')

# ---------------------------------------------------------------- 8. the drawn look
print('8. the drawn look (the ink line and clean edges)')
ink = read(os.path.join(ENG, 'src', 'k3', 'ink.ts'))
ok('BackSide' in ink and 'uPx' in ink, 'the ink line is an inverted hull pushed out in pixels')
ok('isMeshStandardMaterial' in ink, 'glow, mist and sprites are left unlined')
for f in ('Person.tsx', 'Creature.tsx'):
    ok('InkLine' in read(os.path.join(ENG, 'src', 'k3', f)), '%s draws its ink line' % f)
for f, w in (('Stage3.tsx', 'every shot'), ('Lab3.tsx', 'the kit lab')):
    src_f = read(os.path.join(ENG, 'src', f))
    ok('antialias: true' in src_f, '%s renders with antialiasing (no jagged edges)' % w)
    ok('setInkResolution' in src_f, '%s tells the ink line how tall the frame is' % w)

print()
if FAILS:
    print('SELFTEST: FAIL (%d)' % len(FAILS))
    for f in FAILS:
        print('  - ' + f)
    sys.exit(1)
print('SELFTEST: PASS')
