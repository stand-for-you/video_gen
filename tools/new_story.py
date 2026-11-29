"""NEW STORY - wipe the work folder's story slots and write clean 2D templates.

Creates clean templates for:
  - 1 Long YouTube Video (1920x1080, 5 Parts + punchy 7s outro)
  - 5 Serialized Reels / Shorts (1080x1920, Part 1..Part 5):
      * reel1 = Part 1 story
      * reel2..reel5 = ~10-second recap of the previous part (beat 0) + that part's story
  - Channel voice cast in story/voices.py
  - Empty 2D src story slots: SetsL.tsx, SetsR.tsx, Card.tsx, camera.ts,
    ThumbsStory.tsx (ThumbA/B/C/R + ThumbR1..ThumbR5), gal.json, galr.json

Usage (from the work folder):
    python3 tools/new_story.py "The Gateway of the Mind"
    python3 tools/new_story.py "The Gateway of the Mind" --force
"""
import sys, os, re, json, shutil

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)

REEL_PARTS = ('reel1', 'reel2', 'reel3', 'reel4', 'reel5')
STORY_SLOTS = [
    'story/script_long.py', *[f'story/script_{r}.py' for r in REEL_PARTS],
    'story/scenes_long.py', *[f'story/scenes_{r}.py' for r in REEL_PARTS],
    'story/voices.py', 'story/sfx.json', 'story/upload.json', 'story/creature.json', 'story/hindi_long.txt',
]
SRC_SLOTS = ['src/SetsL.tsx', 'src/SetsR.tsx', 'src/Card.tsx', 'src/camera.ts',
             'src/ThumbsStory.tsx', 'src/gal.json', 'src/galr.json']
WIPE_DIRS = ['audio', 'renders', 'out', 'qa', 'final']
WIPE_FILES = ['src/shots_long.json', 'src/shots_reel.json', *[f'src/shots_{r}.json' for r in REEL_PARTS],
              'story/script_reel.py', 'story/scenes_reel.py']


def slugify(t):
    return re.sub(r'-+', '-', re.sub(r'[^a-z0-9]+', '-', t.lower())).strip('-') or 'untitled'


def has_real_story():
    """a story slot counts as 'real' if it has content beyond the template marker"""
    for p in STORY_SLOTS:
        if os.path.exists(p):
            txt = open(p, encoding='utf-8').read()
            if 'SCROLL KAOS TEMPLATE' not in txt and len(txt.strip()) > 400:
                return p
    return None


def T_script_long(title, slug):
    return f'''# {title} - Scroll Kaos own-words retelling (LONG video, 5 Parts). SCROLL KAOS TEMPLATE: fill BEATS, delete this line.
# First person or third, your choice. Use natural spoken contractions ("It's", "I haven't", "They won't", "Let's go back").
# [tag]"..." uses character voices in story/voices.py VOICES (LONG VIDEO ONLY). Use "..." or [breath] for nervous pauses.
#
# SHAPE (5-Part Long Story):
#   Intro Teaser (~25-30 s, zero twist spoilers) -> "Let's go back to the beginning."
#   Part 1, Part 2, Part 3, Part 4, Part 5 (Finale + Twist Reveal)
#   ONE credit sentence near the end + the closing question as the VERY LAST line.
BEATS = [
# ---- TEASER (about 25-30 s; NEVER spoil the ending twist)
("Intro", ""),
(None, ""),
(None, "Let's go back to the beginning."),
# ---- PART 1
("Part 1: ", ""),
# ---- PART 2
("Part 2: ", ""),
# ---- PART 3
("Part 3: ", ""),
# ---- PART 4
("Part 4: ", ""),
# ---- PART 5 (FINALE)
("Part 5: ", ""),
# ---- CREDIT (one sentence near the end)
(None, "Inspired by a story told online."),
# ---- CLOSING QUESTION (must be the last line, same words used in 4 places)
(None, ""),
]
QUESTION = ""
TEASER_LAST_BEAT = 2
END_SCREEN_S = 7.0
'''


def T_script_reel_part(title, slug, part):
    if part == 1:
        recap_block = (
            '# ---- PART 1 HOOK + PART 1 STORY (no prior recap for Part 1)\n'
            '("Intro", ""),\n'
            '(None, ""),\n'
        )
        recap_meta = 'RECAP_TARGET_SECS = 0.0\n'
    else:
        recap_block = (
            f'# ---- MANDATORY ~10-SECOND RECAP OF PART {part - 1} (Beat 0 = ~22-28 spoken words, ~10s)\n'
            f'("Part {part - 1} Recap", ""),\n'
            f'# ---- PART {part} STORY CONTINUATION\n'
            f'("Part {part}", ""),\n'
            f'(None, ""),\n'
        )
        recap_meta = f'RECAP_FROM_PART = {part - 1}\nRECAP_TARGET_SECS = 10.0\n'
    tail_note = 'End with the one-sentence credit and closing question.' if part == 5 else f'End on a suspense cliffhanger leading into Part {part + 1}.'
    return f'''# {title} - REEL PART {part} of 5 (1080x1920, ONE speaker: narrator only). SCROLL KAOS TEMPLATE.
# No [tags] here: tts.py forces a single speaker on every Reel. Use natural contractions and "..." / [breath] pauses.
# {tail_note}
PART = {part}
{recap_meta}BEATS = [
{recap_block}]
TEASER_LAST_BEAT = 0
'''


def T_scenes(title, name):
    is_r = name.startswith('reel')
    part = int(name[4:]) if is_r and name[4:].isdigit() else None
    label = f"REEL PART {part} of 5 (9:16)" if part else ("REEL (9:16)" if is_r else "LONG video 5 Parts (16:9)")
    recap_note = f"# Beat 0 (SC[0]) MUST hold ~10s of visual shots recapping Part {part - 1}.\n" if part and part >= 2 else ""
    return f'''# Scene table for the {label}: one list per beat,
# same order as script_{name}.BEATS. SCROLL KAOS TEMPLATE: fill SC, delete this line.
#
# THE ONE-USE LAW: every scene entry must be a DIFFERENT picture. A beat that will get 4 shots
# needs 4 entries. Never let the builder recycle one - it will stop with an error if you do.
# Keys: 'fr' framing (wide|waist|bust|close|detail), 'fc' close-up focus [x, y, zoom],
#       'last' always the final shot of its beat, 'an' annotation list (see references).
{recap_note}def S(st, **v): return (st, v)
SC = [
 # 0
 [],
]
'''


def T_voices(title):
    return '''# Character voices for the LONG video only (every Reel is strictly narrator alone).
# SCROLL KAOS TEMPLATE. Uses the channel's selected voice cast (delete this comment line when ready).
# List installed voices: python3 -c "from kokoro_onnx import Kokoro; print(Kokoro('models/kokoro-v1.0.onnx','models/voices-v1.0.bin').get_voices())"
VOICES = {
    'nar':      ('af_nicole',   1.08),  # Female Nicole - Classic horror & creepypasta narrator
    'you':      ('af_bella',    1.04),  # Female Bella - Intimate, terrified whispered protagonist
    'creature': ('am_puck',     0.95),  # Puck - Sinister calm entity / killer
    'child':    ('af_sky',      1.15),  # Sky - Creepy high-register child
    'ally':     ('am_adam',     1.12),  # Adam - Panicked friend / ally
    'family':   ('af_heart',    1.06),  # Heart - Parent / older sibling
    'stranger': ('bm_george',   1.02),  # George - Mature eerie neighbor / stranger
}
PITCH = {'creature': 0.88, 'child': 1.08}
SAY = []      # e.g. [('24HR', 'twenty four hour')] - how tricky words are spoken
GAP, BEAT_GAP, CHAP_GAP = 0.30, 0.45, 0.60
ROLE = {
    'nar': 'you', 'you': 'you', 'creature': 'creature',
    'ally': 'ally', 'family': 'family', 'child': 'child', 'stranger': 'stranger',
}
SPEAKER_NAMES = {
    'nar': '', 'you': '', 'creature': 'THE CREATURE',
    'ally': 'ALLY', 'family': 'FAMILY', 'child': 'CHILD', 'stranger': 'VOICE',
}
'''


def T_creature(title, slug):
    return json.dumps({
        "_note": "SCROLL KAOS TEMPLATE. Delete this key once filled. If the story has NO monster "
                 "or antagonist, delete this whole file. ONE-CREATURE LAW: one story, one design, "
                 "every shot. 'variants' is only the same character in another STATE.",
        "id": "", "variants": [], "min_shots": 6, "angles": 2,
        "height_m": 0, "note": "height, eyes, limbs, skin, clothes, how it moves - from the story words only"
    }, indent=1)


def T_upload(title, slug):
    return json.dumps({
        "_note": "SCROLL KAOS TEMPLATE. Fill this, then run tools/make_upload_md.py <Prefix>. "
                 "Never write the .md by hand. See references/upload-md-guide.md.",
        "title": title, "slug": slug,
        "question": "",
        "credit": {"title": "", "site": "", "verified": False},
        "flags": {"top": [], "age_restriction": "", "bottom": []}
    }, indent=1)


_SETS_STUB = '''import React from 'react';
// SCROLL KAOS TEMPLATE - {which} sets ({w}x{h}). Replace every set with this story's own places.
// A set is React.FC<{{ f: number; v: any }}>: f = animation frame (already x3), v = the variant
// dict from the scene table. Draw past the edges (the camera zooms). End each set with a soft
// dark overlay. Read engine/examples/smile-dog/src/{which}.tsx for a full worked example.
//
// REQUIRED card sets: 'end' (long only), 'qcard' / 'rqcard' (the credit + closing question).
const R: React.FC<{{ c: string; op?: number }}> = ({{ c, op = 1 }}) => (
  <rect x={{-600}} y={{-600}} width={{{w} + 1200}} height={{{h} + 1200}} fill={{c}} opacity={{op}} />
);
const placeholder = (name: string): React.FC<{{ f: number; v: any }}> => ({{ f, v }}) => (
  <g>
    <R c="#12141c" />
    <text x={{{w} / 2}} y={{{h} / 2}} textAnchor="middle" fontFamily="Lora, Georgia, serif"
      fontSize={{{fs}}} fill="#6a6c78" opacity={{0.5}}>{{name}}</text>
    <R c="#05030a" op={{v?.dark ?? 0.2}} />
  </g>
);
export const SETS: Record<string, React.FC<{{ f: number; v: any }}>> = {{
  {cards}
}};
'''


def T_sets(which, w, h):
    cards = ("end: placeholder('end screen'),\n  qcard: placeholder('credit card'),"
             if which == 'SetsL' else "rqcard: placeholder('credit + question'),")
    return _SETS_STUB.format(which=which, w=w, h=h, fs=int(min(w, h) * 0.05), cards=cards)


_CARD_STUB = '''import React from 'react';
import { AbsoluteFill } from 'remotion';
// SCROLL KAOS TEMPLATE - the chapter title card. Give it an ornament of its own for this story
// (past kits used: a floppy disk, an LED clock, a clipboard, notebook paper, a lace scallop).
// Keep the Lora font and opaque dark backdrop so underlying scenes never bleed through. Show nothing when t < 0 or t > 30.
export const ChapterCard: React.FC<{ W: number; H: number; t: number; n: number; title: string; vertical?: boolean }> = ({ W, H, t, n, title }) => {
  if (t < 0 || t > 30) return null;
  const a = Math.max(0, Math.min(Math.min(1, t / 3), t > 26 ? (30 - t) / 4 : 1));
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 48%, rgba(20,12,26,${0.95 * a}) 0%, rgba(6,4,9,${0.98 * a}) 75%)`, alignItems: 'center', justifyContent: 'center', opacity: a }}>
      <div style={{ fontFamily: 'Lora', fontWeight: 700, fontSize: H * 0.05, color: '#f6efe0', textAlign: 'center' }}>
        <div style={{ fontSize: H * 0.026, letterSpacing: H * 0.006, opacity: 0.8 }}>CHAPTER {n}</div>
        <div style={{ marginTop: H * 0.015 }}>{title}</div>
      </div>
    </AbsoluteFill>
  );
};
'''

_THUMBS_STUB = '''import React from 'react';
// SCROLL KAOS TEMPLATE - thumbnails. A: main. B: close crop + 2-word title. C: key object big and glowing.
// R / R1..R5: vertical Reel covers for Parts 1..5. Use HorrorBack / Reach / Title from Thumbs.tsx and this story's own creature.
const Plate: React.FC<{ W: number; H: number; t: string; sub?: string }> = ({ W, H, t, sub }) => (
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
    <rect x={0} y={0} width={W} height={H} fill="#12141c" />
    <text x={W / 2} y={H / 2} textAnchor="middle" fontFamily="Lora, Georgia, serif"
      fontSize={H * 0.08} fontWeight={700} fill="#f1f4f8">{t}</text>
    {sub && (
      <text x={W / 2} y={H / 2 + H * 0.08} textAnchor="middle" fontFamily="Lora, Georgia, serif"
        fontSize={H * 0.036} fontWeight={700} fill="#ff3a2a">{sub}</text>
    )}
  </svg>
);
export const ThumbA: React.FC = () => <Plate W={1280} H={720} t="THUMB A" />;
export const ThumbB: React.FC = () => <Plate W={1280} H={720} t="THUMB B" />;
export const ThumbC: React.FC = () => <Plate W={1280} H={720} t="THUMB C" />;
export const ThumbR: React.FC = () => <Plate W={1080} H={1920} t="REEL THUMB" sub="PART 1" />;
export const ThumbR1: React.FC = () => <Plate W={1080} H={1920} t="REEL COVER" sub="PART 1" />;
export const ThumbR2: React.FC = () => <Plate W={1080} H={1920} t="REEL COVER" sub="PART 2" />;
export const ThumbR3: React.FC = () => <Plate W={1080} H={1920} t="REEL COVER" sub="PART 3" />;
export const ThumbR4: React.FC = () => <Plate W={1080} H={1920} t="REEL COVER" sub="PART 4" />;
export const ThumbR5: React.FC = () => <Plate W={1080} H={1920} t="REEL COVER" sub="PART 5 · FINALE" />;
'''

SRC_STUB = {
    'src/camera.ts': "// SCROLL KAOS TEMPLATE: pick a camera habit different from the last 3 videos.\n"
                     "export type CameraMove = 'push' | 'pull' | 'truck' | 'rise' | 'still';\n"
                     "export const CAMERA: CameraMove = 'push';\n",
    'src/gal.json': '[]\n',
    'src/galr.json': '[]\n',
    'src/Card.tsx': _CARD_STUB,
    'src/ThumbsStory.tsx': _THUMBS_STUB,
}


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    force = '--force' in sys.argv
    if not args:
        sys.exit('usage: python3 tools/new_story.py "The Story Title" [--force]')
    title = args[0].strip()
    slug = slugify(title)

    busy = has_real_story()
    if busy and not force:
        sys.exit(f'refusing to wipe: {busy} already holds a real story.\n'
                 f'  Finish or archive it first, or re-run with --force to start over.')

    os.makedirs('story', exist_ok=True)
    os.makedirs('src', exist_ok=True)
    wrote = []
    open('story/script_long.py', 'w', encoding='utf-8').write(T_script_long(title, slug)); wrote.append('story/script_long.py')
    for p in range(1, 6):
        sp = f'story/script_reel{p}.py'
        open(sp, 'w', encoding='utf-8').write(T_script_reel_part(title, slug, p)); wrote.append(sp)
    open('story/scenes_long.py', 'w', encoding='utf-8').write(T_scenes(title, 'long')); wrote.append('story/scenes_long.py')
    for r in REEL_PARTS:
        sp = f'story/scenes_{r}.py'
        open(sp, 'w', encoding='utf-8').write(T_scenes(title, r)); wrote.append(sp)
    open('story/voices.py', 'w', encoding='utf-8').write(T_voices(title)); wrote.append('story/voices.py')
    open('story/creature.json', 'w', encoding='utf-8').write(T_creature(title, slug)); wrote.append('story/creature.json')
    open('story/upload.json', 'w', encoding='utf-8').write(T_upload(title, slug)); wrote.append('story/upload.json')
    open('story/sfx.json', 'w', encoding='utf-8').write('[]\n'); wrote.append('story/sfx.json')
    open('story/hindi_long.txt', 'w', encoding='utf-8').write(''); wrote.append('story/hindi_long.txt')

    for p in ('src/SetsL.tsx', 'src/SetsR.tsx'):
        if os.path.exists(p):
            os.replace(p, p + '.prev')
            wrote.append(p + '.prev (kept for the leak check)')
    open('src/SetsL.tsx', 'w', encoding='utf-8').write(T_sets('SetsL', 1920, 1080)); wrote.append('src/SetsL.tsx')
    open('src/SetsR.tsx', 'w', encoding='utf-8').write(T_sets('SetsR', 1080, 1920)); wrote.append('src/SetsR.tsx')
    for p, body in SRC_STUB.items():
        open(p, 'w', encoding='utf-8').write(body); wrote.append(p)

    removed = []
    for d in WIPE_DIRS:
        if os.path.isdir(d):
            shutil.rmtree(d); removed.append(d + '/')
    for f in WIPE_FILES:
        if os.path.exists(f):
            os.remove(f); removed.append(f)

    def _stub_shots(st, w, h):
        return json.dumps({"fps": 10, "frames": 30, "end_s": None, "chapters": [], "chapter_times": [],
                           "shots": [{"b": 0, "s": 0, "e": 30, "set": st, "v": {}, "close": False,
                                      "z": 1.6, "fx": w / 2, "fy": h / 2, "dir": 1, "off": 0}]})
    open('src/shots_long.json', 'w', encoding='utf-8').write(_stub_shots('qcard', 1920, 1080))
    open('src/shots_reel.json', 'w', encoding='utf-8').write(_stub_shots('rqcard', 1080, 1920))
    for r in REEL_PARTS:
        open(f'src/shots_{r}.json', 'w', encoding='utf-8').write(_stub_shots('rqcard', 1080, 1920))
    wrote += ['src/shots_long.json (placeholder)', 'src/shots_reel1..5.json (placeholders)']

    print(f'new story: "{title}"  (slug: {slug})')
    print('  structure: 1 Long video (5 Parts + 7s outro) + 5 Serialized Reels (reel1..reel5, ~10s recap on reel2..reel5)')
    print('  render workflow: 20 jobs per video (local tools/render.sh & GitHub Actions compile.yml)')
    print('  wrote templates:'); [print('    ' + w) for w in wrote]
    if removed:
        print('  cleared stale build output:'); [print('    ' + r) for r in removed]
    return 0


if __name__ == '__main__':
    sys.exit(main())
