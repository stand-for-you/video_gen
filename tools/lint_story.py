"""STORY LINTER - the story folder holds THIS story, and nothing left over from another.

Validates:
  A. no template left unfilled   (SCROLL KAOS TEMPLATE markers, empty BEATS, missing ~10s recap on reel2..5)
  B. no previous story leaking   (Sets*.tsx.prev names not referenced)
  C. every set named by the scene table exists in SetsL/SetsR
  D. every [tag] used in the script has a voice in story/voices.py

Supports 1 Long video (5 Parts) + 5 Serialized Reels (script_reel1..5.py) OR legacy script_reel.py.
Usage:  python3 tools/lint_story.py
Exit 1 on any finding.
"""
import os, re, sys, glob, importlib.util

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
sys.path[:0] = [os.path.join(ROOT, 'tools')]
import targets  # noqa: E402

MARKER = 'SCROLL KAOS TEMPLATE'
BUILTIN_SETS = {'choice'}


def load(path, name):
    spec = importlib.util.spec_from_file_location(name, path)
    m = importlib.util.module_from_spec(spec)
    sys.modules[name] = m
    spec.loader.exec_module(m)
    return m


def decomment(src):
    return '\n'.join(re.sub(r'#.*$', '', l) for l in src.splitlines())


SET_DEF_RE = re.compile(r'^\s*(?:export\s+)?const\s+(\w+)\s*:\s*React\.FC', re.M)


def previous_story_sets():
    names = set()
    for p in glob.glob('src/Sets*.tsx.prev'):
        names |= set(SET_DEF_RE.findall(open(p, encoding='utf-8', errors='replace').read()))
    return names


def main():
    problems = []

    # ---- A. templates must be filled in
    for p in sorted(glob.glob('story/*')):
        if os.path.isdir(p):
            continue
        txt = open(p, encoding='utf-8', errors='replace').read()
        if MARKER in txt:
            problems.append((p, 'TEMPLATE NOT FILLED', 'still carries the template marker'))

    scripts = ['long', *targets.active_reels('script')]
    for n in scripts:
        p = f'story/script_{n}.py'
        if not os.path.exists(p):
            problems.append((p, 'MISSING', 'run tools/new_story.py'))
            continue
        try:
            beats = load(p, f'_s{n}').BEATS
        except Exception as e:
            problems.append((p, 'WILL NOT IMPORT', str(e)))
            continue
        empty = sum(1 for b in beats if not str(b[1]).strip())
        if empty:
            problems.append((p, 'EMPTY BEATS', f'{empty} of {len(beats)} beats have no words'))
        rpart = targets.reel_part_num(n)
        if rpart and rpart >= 2:
            if not beats or not str(beats[0][1]).strip():
                problems.append((p, 'MISSING 10S RECAP', f'Reel Part {rpart} beat 0 must summarize Part {rpart - 1} (~10s)'))
        if n in ('long', 'reel5') and beats and not str(beats[-1][1]).strip().endswith('?'):
            problems.append((p, 'NO CLOSING QUESTION', 'the last line must be the closing question'))

    # ---- B. nothing left over from the previous story
    scene_targets = ['long', *targets.active_reels('scenes')]
    old_sets = previous_story_sets()
    if old_sets:
        for n in scene_targets:
            p = f'story/scenes_{n}.py'
            if not os.path.exists(p):
                continue
            try:
                SC = load(p, f'_leak{n}').SC
            except Exception:
                continue
            used = {st for beat in SC for st, _ in beat}
            leaked = sorted(used & old_sets)
            if leaked:
                problems.append((p, 'PREVIOUS STORY LEAKED',
                                 'these sets belong to the previous story: ' + ', '.join(leaked[:10])
                                 + '. Draw this story\'s own sets, or delete src/Sets*.tsx.prev once you are sure.'))

    # ---- C. every set the scene table names must exist
    sets_l = open('src/SetsL.tsx', encoding='utf-8').read() if os.path.exists('src/SetsL.tsx') else ''
    sets_r = open('src/SetsR.tsx', encoding='utf-8').read() if os.path.exists('src/SetsR.tsx') else ''
    for n in scene_targets:
        p = f'story/scenes_{n}.py'
        sets_src = sets_r if targets.is_reel(n) else sets_l
        if not os.path.exists(p) or not sets_src:
            continue
        try:
            SC = load(p, f'_sc{n}').SC
        except Exception as e:
            problems.append((p, 'WILL NOT IMPORT', str(e)))
            continue
        used = {st for beat in SC for st, _ in beat} - BUILTIN_SETS
        for st in sorted(used):
            if not re.search(r'\b' + re.escape(st) + r'\b', sets_src):
                problems.append((p, 'SET DOES NOT EXIST', f"scene table names '{st}' but no set by that name is defined"))

    # ---- D. every voice tag must have a voice
    if os.path.exists('story/script_long.py') and os.path.exists('story/voices.py'):
        try:
            tags = set(re.findall(r'\[(\w+)\]', decomment(open('story/script_long.py', encoding='utf-8').read())))
            have = set(load('story/voices.py', '_v').VOICES)
            for t in sorted(tags - have):
                problems.append(('story/voices.py', 'VOICE TAG HAS NO VOICE', f'[{t}] is spoken but has no entry'))
        except Exception as e:
            problems.append(('story/voices.py', 'WILL NOT IMPORT', str(e)))

    if problems:
        for p, kind, msg in problems:
            print(f'FAIL  {kind:<24} {p}: {msg}')
    print('STORY LINT:', 'FAIL' if problems else 'PASS')
    return 1 if problems else 0


if __name__ == '__main__':
    sys.exit(main())
