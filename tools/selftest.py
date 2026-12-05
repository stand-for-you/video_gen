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
ok("base in targets.MERGED" in sm, 'split_media leaves the long video alone (it is delivered whole)')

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
    # THE SIX PERMANENT VOICES - policy 1A for the ears. A story adds; it never recasts.
    import voicecast as _vc  # noqa: E402
    _bad = _vc.check(V)
    ok(not _bad, 'the six permanent voices are intact and nobody is cast twice%s'
       % ('' if not _bad else ': ' + '; '.join(_bad)))
    ok(set(_vc.LOCKED) == {'nar', 'you', 'man', 'lady', 'oldman', 'oldlady'},
       'the permanent cast is the six the channel chose by ear')
    ok(_vc.PERMANENT['oldman'][0] == 'am_santa' and _vc.PERMANENT['oldlady'][0] == 'bf_lily'
       and _vc.PERMANENT['man'][0] == 'am_echo' and _vc.PERMANENT['lady'][0] == 'af_nova',
       'the permanent voices are the ones that were auditioned, not remembered names')
    ok(all(t in V for t in _vc.LOCKED), 'story/voices.py inherits all six rather than listing its own')
    ok(all(tag in V for tag in _vc.CAST_VOICE.values()),
       'every permanent FACE has a voice tag that really exists')
    _ttsrc = read(os.path.join(HERE, 'tts.py'))
    ok('voicecast.check(VOICES)' in _ttsrc,
       'tools/tts.py refuses to narrate a story that recast a permanent voice')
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

# ---------------------------------------------------------------- 9. smoothness
print('9. smoothness (small facets, not slabs)')
core = read(os.path.join(ENG, 'src', 'k3', 'core.ts'))
ok('export const SEG' in core, 'how round things are allowed to look lives in ONE table (SEG)')
import re as _re
_seg = dict(_re.findall(r'(\w+):\s*(\d+),', core[core.find('export const SEG'):core.find('} as const;')]))
ok(int(_seg.get('limb', 0)) >= 12, 'limbs are at least 12-sided (6 reads as a pencil)')
ok(int(_seg.get('torso', 0)) >= 16, 'the torso is at least 16-sided')
for f in ('Person.tsx', 'Creature.tsx'):
    src_f = read(os.path.join(ENG, 'src', 'k3', f))
    ok('SEG' in src_f, '%s takes its segment counts from SEG' % f)
    # A body part built as a box is the fault this section exists to stop. Boxes are still CORRECT for flat things -
    # a strap, a shoe sole, a tooth, a button, a pocket, a lapel, a held book - so the count is capped as a canary
    # rather than banned outright. If this fails, something round was built out of a box again.
    cap = 20 if f == 'Person.tsx' else 10
    ok(src_f.count('boxGeometry') <= cap, '%s builds round things out of round shapes (%d boxes, cap %d)'
       % (f, src_f.count('boxGeometry'), cap))
person = read(os.path.join(ENG, 'src', 'k3', 'Person.tsx'))
ok('coneGeometry args={[hr * 0.11, hr * 0.3, 4]}' not in person, 'the nose is no longer a 4-sided cone')
ok('noInk: true' in person, 'parts inside the silhouette are excluded from the ink line')

# ---------------------------------------------------------------- 10. the surface is smooth
print('10. smooth surfaces (no facet edges on a body)')
core = read(os.path.join(ENG, 'src', 'k3', 'core.ts'))
ok('smooth?: boolean' in core, 'the material can be smooth-shaded')
ok('flatShading: !o.smooth' in core, 'flat shading is OFF when smooth is asked for')
for f in ('Person.tsx', 'Creature.tsx'):
    src_f = read(os.path.join(ENG, 'src', 'k3', f))
    ok('smooth: true' in src_f, '%s shades every body material smooth' % f)
# the world must NOT follow: faceted scenery is the channel's look
for f in ('World.tsx', 'Nature.tsx', 'Build.tsx'):
    src_f = read(os.path.join(ENG, 'src', 'k3', f))
    ok('smooth: true' not in src_f, '%s keeps the flat faceted look' % f)

# ---------------------------------------------------------------- 11. lip sync
print('11. lip sync (the mouth moves with the words)')
lips = read(os.path.join(ENG, 'src', 'k3', 'Lips.ts'))
ok('export const jawAt' in lips, 'word times turn into a jaw opening')
ok('export const speakerAt' in lips, 'the speaker is known, so only one person talks at a time')
pl = read(os.path.join(ENG, 'src', 'Player3.tsx'))
ok('jawAt(words' in pl and 'lip:' in pl, 'the player hands the jaw to the set as v.lip')
ok('talk?: number' in read(os.path.join(ENG, 'src', 'k3', 'Person.tsx')), 'a person can be told to talk')
for w in ('src/words_long.json', 'src/words_reel.json'):
    ok(os.path.exists(os.path.join(ENG, w)), '%s exists so the build never breaks before tools/words.py has run' % w)

# ---------------------------------------------------------------- 12. background music
print('12. background music under the narration')
mx = read(os.path.join(HERE, 'mix.py'))
ok('THE PAD' in mx and 'THE BELLS' in mx, 'the bed has a pad and bell notes, not only a drone')
ok("story/music.json" in mx, 'the bed is configurable (level, duck, key, bells, pulse)')
ok('story/music.wav' in mx, 'a track of your own replaces the synth bed')
ok('MDUCK' in mx and 'duck = (1 - MDUCK * mk)' in mx, 'the music ducks under speech')

# ---------------------------------------------------------------- 13. the cloud finishes the job
print('13. the cloud retries what breaks, and publishes what it made')
wf2 = read(os.path.join(ENG, '.github', 'workflows', 'compile.yml'))
rp = read(os.path.join(ENG, 'ci', 'render_part.sh'))
ok('for ATTEMPT in 1 2 3' in rp, 'a render job retries itself three times before giving up')
ok('C=1' in rp, 'a retry drops concurrency, so an out-of-memory runner can still finish')
ok('--missing' in read(os.path.join(ENG, 'ci', 'plan.py')), 'ci/plan.py can list the chunks that are missing')
ok('repair:' in wf2, 'there is a repair job')
ok("needs.render.result == 'failure'" in wf2, 'the repair job runs ONLY when a render job failed')
ok('needs: [plan, render, repair]' in wf2, 'assemble waits for the repair job')
ok("needs.repair.result == 'success'" in wf2, 'assemble proceeds when the repair filled the gaps')
ok('release:' in wf2 and 'gh release' in wf2, 'there is a release job')
ok('contents: write' in wf2, 'the workflow may write a release')
ok('gh release upload "$TAG"' in wf2 and '--clobber' in wf2, 'a re-run updates the same release instead of failing')
ok('TAG="$PREFIX"' in wf2, 'the release is tagged with the video name')
for kind in ('final/*.mp4', 'final/*.jpg', 'final/*.srt', 'final/*.md'):
    ok(kind in wf2, 'the release carries %s' % kind)

# ---------------------------------------------------------------- 14. the technique law
print('14. the technique law (every video leaves the plugin smarter)')
REFS = os.path.join(os.path.dirname(ENG), 'references')
tech = read(os.path.join(REFS, 'techniques.md'))
ok(bool(tech), 'references/techniques.md exists')
ok('method, never the asset' in tech.lower(), 'it says method, never the asset')
for head in ('**Problem**', '**Method**', '**Numbers**', '**Check**', '**From**'):
    ok(head in tech, 'the entry format has a %s field' % head.strip('*'))
# the seeded entries: a place, a creature, a ghost, and light. These are the four things every horror story needs.
for topic in ('Building a place', 'Making a creature frightening', 'Making a ghost read as a ghost', 'Making a dark scene readable'):
    ok(topic in tech, 'a method is written down for: %s' % topic)
pol = read(os.path.join(REFS, 'channel-policy.md'))
ok('1E. THE TECHNIQUE LAW' in pol, 'the law is in the channel policy')
ok(pol.count('## 1C.') == 1 and pol.count('## 1E.') == 1, 'no two policies share a number')
sk = read(os.path.join(os.path.dirname(ENG), 'SKILL.md'))
ok('techniques.md' in sk, 'the workflow points at the library')
ok('Harvest the method' in sk, 'the workflow has a harvest step at the end')

# ---------------------------------------------------------------- 15. what is rendered vs what is delivered
print('15. one long video, the Reel in parts')
import targets as _tg  # noqa: E402
import json as _json

_lp, _rp = 'src/parts_long.json', 'src/parts_reel.json'
_had = (os.path.exists(_lp), os.path.exists(_rp))
_bk = (open(_lp, encoding='utf-8').read() if _had[0] else None,
       open(_rp, encoding='utf-8').read() if _had[1] else None)
try:
    # a 10-minute story: 4 render segments for the picture, 3 deliverable Reel parts
    _json.dump({'n': 4, 'parts': [{'i': i + 1, 'a': i * 4500, 'b': (i + 1) * 4500, 'secs': 150.0, 'cut_reason': 'x'} for i in range(4)]}, open(_lp, 'w'))
    _json.dump({'n': 3, 'parts': [{'i': i + 1, 'a': i * 5200, 'b': (i + 1) * 5200, 'secs': 173.0, 'cut_reason': 'x'} for i in range(3)]}, open(_rp, 'w'))
    rend = _tg.render_videos('all')
    deli = _tg.deliverable_videos('all')
    ok(rend.count('long_p1') == 1 and 'long_p4' in rend, 'the long video is RENDERED in segments (parallel, short jobs)')
    ok(deli.count('long') == 1 and not any(v.startswith('long_p') for v in deli),
       'the long video is DELIVERED as exactly one file')
    ok(_tg.segments_of('long') == ['long_p1', 'long_p2', 'long_p3', 'long_p4'],
       'assemble knows which segments to join, in play order')
    ok([v for v in deli if v.startswith('reel')] == ['reel_p1', 'reel_p2', 'reel_p3'],
       'the Reel is delivered as its parts, so each clears the posting limit')
    ok(_tg.out_name('X', 'long') == 'X_YouTube_1920x1080.mp4', 'the long file name carries no part number')
    ok(_tg.out_name('X', 'reel_p2') == 'X_Part2_of_3_Reel_1080x1920.mp4', 'a Reel part says which part it is')
finally:
    for f, old_txt, had in ((_lp, _bk[0], _had[0]), (_rp, _bk[1], _had[1])):
        if had: open(f, 'w', encoding='utf-8').write(old_txt)
        elif os.path.exists(f): os.remove(f)

asm2 = read(os.path.join(HERE, 'assemble.py'))
ok('segments_of' in asm2, 'assemble joins a delivered video from its render segments')
qg2 = read(os.path.join(HERE, 'quality_gate.py'))
ok("kind != 'reel' or dur <= 180.0" in qg2, 'the 3-minute limit is enforced on the Reel only')

# ---------------------------------------------------------------- 16. the voice cast
print('16. voices')
va = read(os.path.join(HERE, 'voice_audition.py'))
ok('get_voices' in va, 'the audition reads the voices from the MODEL, not from a remembered list')
ok('_ALL.wav' in va, 'it writes one file with every voice, each said by name')
vc = read(os.path.join(os.path.dirname(ENG), 'references', 'voice-cast.md'))
for role in ('Narrator', 'The creature', 'Children'):
    ok(role in vc, 'the menu covers: %s' % role)
ok('voice_audition.py' in vc, 'the cast doc tells you to listen first')

# ---------------------------------------------------------------- 17. the sound: music, ambience, scares
print('17. the sound layers (music bed, scene ambience, scares)')
import ambience as _amb  # noqa: E402

ok(set(_amb.MOODS) == {'calm', 'unease', 'dread', 'terror'}, 'the four moods exist, calm to terror')
ok(len(_amb.CUES) >= 12, 'there is a real cue library (%d cues)' % len(_amb.CUES))
for _c in ('jumpscare', 'knock', 'door', 'whisper', 'scream', 'drop', 'silence'):
    ok(_c in _amb.CUES, 'the cue library has: %s' % _c)
ok(all(_amb.CUES[c][2] >= 0 for c in _amb.CUES), 'every cue has a hush time')
ok(_amb.CUES['jumpscare'][2] >= 0.4, 'a jumpscare gets a real hush in front of it (the hush IS the scare)')
ok(_amb.CUES['silence'][2] > 0, 'silence is a cue: a hush with nothing at the end of it')
ok(_amb.MIN_BIG_GAP >= 60 and _amb.MAX_JUMPS <= 5,
   'shocks are rationed: %d per video, %.0fs apart' % (_amb.MAX_JUMPS, _amb.MIN_BIG_GAP))
ok(_amb.TAIL_QUIET >= 5, 'the last %.0fs of a video get no scare (the closing question must be heard)' % _amb.TAIL_QUIET)
ok(0 < _amb.HUSH_FLOOR < 0.25, 'the hush drops the bed to %.0f%%, not to a dropout' % (_amb.HUSH_FLOOR * 100))
_ambsrc = read(os.path.join(HERE, 'ambience.py'))
ok('np.convolve(lanes' not in _ambsrc and '_smooth(lanes[k], win)' in _ambsrc,
   'the mood curve is smoothed with a prefix sum, not a 43,000-tap convolve (minutes per video)')
# the spacing law has to be in the code, not only in the comment
_shots = [{'s': int(t * 30), 'e': int((t + 4) * 30), 'v': {'scare': 'jumpscare'}} for t in (10, 20, 30)]
_kept, _dropped = _amb._collect(_shots, 30.0, {}, 300.0)
ok(len(_kept) == 1 and len(_dropped) == 2, 'three jumpscares 10 s apart: one kept, two dropped')
_kept2, _ = _amb._collect([{'s': int(290 * 30), 'e': int(295 * 30), 'v': {'scare': 'hit'}}], 30.0, {}, 300.0)
ok(not _kept2, 'a scare in the last 10 s is dropped')
# the hush curve has to actually dip, and come back
import numpy as _np  # noqa: E402
_g = _np.ones(48000 * 4, _np.float32)
_amb._hush(_g, 48000, 2.0, 0.5, len(_g))
ok(_g.min() <= _amb.HUSH_FLOOR + 1e-6, 'the hush pulls the bed down')
ok(_g[-1] > 0.99, 'and lets it back up afterwards')
_mx = read(os.path.join(HERE, 'mix.py'))
ok("HITS = AREP['hits']" in _mx and 'HITS[a:b]' in _mx, 'the scares are added DRY: never ducked under speech')
ok("* GATE[a:b]" in _mx, 'the hush gate is applied to the music bed and to the ambience')
ok('BELLS = bool(MCFG.get(\'bells\', not REEL))' in _mx,
   "the Reel's bed carries no bells (Instagram will not translate speech buried in music)")
ok('ambience.cue_names()' in _mx, 'story/sfx.json can fire any scare cue from a line of narration')
_pol = read(os.path.join(os.path.dirname(ENG), 'references', 'channel-policy.md'))
ok('THE HUSH IS THE SCARE' in _pol, 'the hush law is written in the channel policy')
ok('voicecast.py' in _pol, 'the permanent voice cast is written in the channel policy')
_tech = read(os.path.join(os.path.dirname(ENG), 'references', 'techniques.md'))
ok('hush method' in _tech, 'the technique library carries the scare method (policy 1E)')

print()
if FAILS:
    print('SELFTEST: FAIL (%d)' % len(FAILS))
    for f in FAILS:
        print('  - ' + f)
    sys.exit(1)
print('SELFTEST: PASS')
