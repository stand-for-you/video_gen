"""Scroll Kaos 2D Engine Selftest - prove the engine's own rules agree with each other.

Run this after ANY change to workflows, voice cast, schema, or composition wiring:
    python3 tools/selftest.py
Exits non-zero on the first disagreement.
"""
from __future__ import annotations
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ENG = os.path.dirname(HERE)
sys.path[:0] = [HERE, os.path.join(ENG, 'ci')]
import plan  # noqa: E402
import targets  # noqa: E402

fails = []


def check(name, ok, detail=""):
    print(("PASS " if ok else "FAIL ") + name + (("  - " + detail) if detail and not ok else ""))
    if not ok:
        fails.append(name)


def read(rel):
    with open(os.path.join(ENG, rel), encoding="utf-8") as f:
        return f.read()


# 1. 2D React-SVG style preserved (no Three.js / R3F dependencies)
pkg = json.loads(read("package.json"))
deps = {**pkg.get("dependencies", {}), **pkg.get("devDependencies", {})}
check("package.json keeps 2D React-SVG style (no three/@remotion/three)",
      "three" not in deps and "@remotion/three" not in deps and "@react-three/fiber" not in deps)

# 2. Root registers Long, Reel, Reel1..5, QAL, QAR, QAR1..5, ThumbA..C, ThumbR, ThumbR1..5
root = read("src/Root.tsx")
check("Root registers Long and QAL", 'id="Long"' in root and 'id="QAL"' in root)
check("Root registers legacy Reel and QAR", 'id="Reel"' in root and 'id="QAR"' in root)
for n in range(1, 6):
    check(f"Root registers Reel{n} and QAR{n}", f'id="Reel{n}"' in root and f'id="QAR{n}"' in root)
    check(f"Root registers ThumbR{n}", f'id="ThumbR{n}"' in root)
    check(f"placeholder src/shots_reel{n}.json exists", os.path.exists(os.path.join(ENG, f"src/shots_reel{n}.json")))

# 3. 20-job render planner & GitHub Actions workflows
check("20 jobs per video even with tiny frames (5)", len(plan.partition_20(5)) == 20)
check("20 jobs per video at exact 20 frames", len(plan.partition_20(20)) == 20 and all(s == 0 for _, _, s in plan.partition_20(20)))
check("20 jobs per video with large frames (27000)", len(plan.partition_20(27000)) == 20 and sum(b - a + 1 for a, b, s in plan.partition_20(27000) if not s) == 27000)
check("render.sh splits via 20-job planner", "render_video_20" in read("tools/render.sh"))
for wf in ("compile.yml", "render-long.yml", "render-reels.yml"):
    check(f".github/workflows/{wf} uses max-parallel: 20", "max-parallel: 20" in read(f".github/workflows/{wf}"))

# 4. Channel voice cast & TTS features
vo = {}
exec(read("story/voices.py"), vo)
for tag in ("nar", "you", "creature", "child", "ally", "family", "stranger"):
    check(f"story/voices.py defines '{tag}'", tag in vo.get("VOICES", {}))
check("story/voices.py shifts creature and child pitch", "creature" in vo.get("PITCH", {}) and "child" in vo.get("PITCH", {}))

tts_src = read("tools/tts.py")
check("tts.py supports breath pauses & multi-lang", "synth_breath" in tts_src and "lang_of" in tts_src)
check("tts.py validates Reel single-speaker and ~10s recap", "targets.is_reel" in tts_src and "recap beat duration" in tts_src)

# 5. Subtitles consistency & recap banner & punchy outro
subs_src = read("tools/subs.py")
check("subs.py uses consistent Cap style without Word-mode jumps", "Style: Cap," in subs_src and "Style: Word," not in subs_src)
player_src = read("src/Player.tsx")
check("Player.tsx renders ReelRecapBanner for Parts 2..5", "ReelRecapBanner" in player_src and "recapFromPart" in player_src)
bs_src = read("tools/build_shots.py")
check("build_shots.py defaults punchy 7s ending & checks Part 2..5 recap", "7.0" in bs_src and "recapFromPart" in bs_src)

# 6. targets.py resolution
check("targets.comp_name maps reel1..5", [targets.comp_name(f"reel{i}") for i in range(1, 6)] == [f"Reel{i}" for i in range(1, 6)])

print("\n%d failure(s)" % len(fails))
sys.exit(1 if fails else 0)
