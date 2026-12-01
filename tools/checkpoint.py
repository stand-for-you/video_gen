"""CHECKPOINTS - prove the work is going the right way at every stage, not only at the end.

Usage (work folder):
    python3 tools/checkpoint.py --list        # the stages, in order
    python3 tools/checkpoint.py               # run every stage this folder is ready for
    python3 tools/checkpoint.py shots         # run one stage

Each stage is a gate from references/video-template.md section 7. A stage that cannot run yet
(because the step before it has not been done) is reported as "not ready", not as a failure, so this
is safe to run at any point.

Exit code 1 if any stage that WAS ready failed. Run it before a cloud compile: 20 runners per video
is a lot to spend on a story whose pictures do not match its words.
"""
from __future__ import annotations
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
PY = sys.executable or 'python3'

# (name, what it proves, files it needs, command)
STAGES = [
    ('engine',  'the engine rules agree with each other',
     [], [PY, 'tools/selftest.py']),
    ('voices',  'every voice in the cast is installed',
     ['story/voices.py'], [PY, 'tools/voices_list.py', '--check']),
    ('narration', 'the narration exists and has measured times',
     ['audio/long/timing.json'], None),
    ('shots',   'variety, framing mix, re-shows and shot length are in range',
     ['src/shots_long.json'], [PY, 'tools/quality_gate.py', 'shots', 'long']),
    ('shots_reel', 'same, for the vertical video',
     ['src/shots_reel.json'], [PY, 'tools/quality_gate.py', 'shots', 'reel']),
    ('oneuse',  'no picture is shown twice (the one-use law) and the teaser keeps moving',
     ['src/shots_long.json'], [PY, 'tools/gate_shots.py', 'all']),
    ('sync',    'every sentence has its own picture, and no shot spills over',
     ['src/shots_long.json', 'audio/long/timing.json'], [PY, 'tools/sync_check.py', 'all']),
    ('parts',   'no delivered video is longer than 3 minutes',
     ['audio/long/timing.json'], [PY, 'tools/split_plan.py', 'long', '--show']),
    ('jobs',    'every video gets exactly 20 cloud jobs',
     ['src/shots_long.json'], [PY, 'ci/plan.py', '--show']),
    ('subs',    'the subtitle files are well formed',
     ['out/en.srt'], None),
]


def ready(files) -> bool:
    return all(os.path.exists(f) for f in files)


def check_narration() -> int:
    import json
    bad = 0
    for name, lo, hi in (('long', 1.0, 1e9), ('reel', 160.0, 175.0)):
        p = 'audio/%s/timing.json' % name
        if not os.path.exists(p):
            continue
        d = json.load(open(p, encoding='utf-8'))
        s = float(d['duration'])
        ok = lo <= s <= hi
        bad += 0 if ok else 1
        extra = '' if name != 'reel' else '  (the vertical window is 2:40-2:55)'
        print('  %-5s %6.1fs = %d:%02d  %s%s' % (name, s, int(s) // 60, int(s) % 60,
                                                 'OK' if ok else 'OUT OF RANGE', extra))
    return bad


def check_subs() -> int:
    bad = 0
    for f in sorted(os.listdir('out')) if os.path.isdir('out') else []:
        if not f.endswith('.srt'):
            continue
        raw = open('out/' + f, 'rb').read()
        cues = raw.count(b'-->')
        bom = raw[:3] == b'\xef\xbb\xbf'
        crlf = b'\r\n' in raw
        ok = cues > 0 and not bom and crlf
        bad += 0 if ok else 1
        print('  %-24s %4d cues  %s  %s  %s' % (f, cues,
                                                'no BOM' if not bom else '** BOM **',
                                                'CRLF' if crlf else '** no CRLF **',
                                                'OK' if ok else 'FAIL'))
    counts = {}
    for f in sorted(os.listdir('out')) if os.path.isdir('out') else []:
        if f.endswith('.srt'):
            key = f.rsplit('.', 2)[0] if f.count('.') > 1 else ''
            counts.setdefault(key, []).append(open('out/' + f, 'rb').read().count(b'-->'))
    for key, c in counts.items():
        if len(set(c)) > 1:
            print('  ** %s: the languages have different cue counts %s **' % (key or 'out/', c))
            bad += 1
    return bad


EXTRA = {'narration': check_narration, 'subs': check_subs}


def run(name, why, files, cmd) -> str:
    if not ready(files):
        print('-- %-11s not ready (needs %s)' % (name, ', '.join(files)))
        return 'skip'
    print('== %-11s %s' % (name, why))
    if cmd is None:
        bad = EXTRA[name]()
    else:
        r = subprocess.run(cmd, capture_output=True, text=True)
        out = (r.stdout or '') + (r.stderr or '')
        tail = [l for l in out.strip().split('\n') if l.strip()][-14:]
        for l in tail:
            # one of these lines is the whole render matrix (tens of kilobytes); show the shape, not the JSON
            print('   ' + (l if len(l) <= 180 else l[:180] + ' ... [%d chars]' % len(l)))
        bad = r.returncode
    print('   %s\n' % ('PASS' if not bad else 'FAIL'))
    return 'pass' if not bad else 'fail'


if __name__ == '__main__':
    args = [a for a in sys.argv[1:] if not a.startswith('-')]
    if '--list' in sys.argv:
        for n, why, files, _ in STAGES:
            print('  %-11s %s' % (n, why))
        sys.exit(0)
    todo = [s for s in STAGES if not args or s[0] in args]
    if args and not todo:
        sys.exit('unknown stage %r (use --list)' % args[0])
    res = {}
    for s in todo:
        res[s[0]] = run(*s)
    fails = [k for k, v in res.items() if v == 'fail']
    skips = [k for k, v in res.items() if v == 'skip']
    print('CHECKPOINTS: %d passed, %d failed, %d not ready'
          % (sum(1 for v in res.values() if v == 'pass'), len(fails), len(skips)))
    if fails:
        print('  failed: ' + ', '.join(fails))
    sys.exit(1 if fails else 0)
