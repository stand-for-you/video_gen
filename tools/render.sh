#!/bin/bash
# Render + encode the finished videos (v0.5: native 60 fps 3D). The Reel is ONE video, or Part 1/2/3 when src/reel_parts.json has 3 parts.
# 3D needs WebGL in headless Chrome: --gl=swiftshader is already in the flags below. Never remove it.
# Usage: bash tools/render.sh <File_Prefix> [all|long|reel]
# Long: engine.json "parts" (20) resumable parts -> concat -> gamma lift -> x264 CRF (maxrate 4.4M keeps 11+ minutes under 400 MiB) + safe audio.
# Reel: the one vertical retelling, cut at src/reel_parts.json into Part 1, 2, 3; each part = 20 resumable parts -> concat -> encode with
#       its own normalised audio (audio/reel/partK_safe.m4a, made by tools/reel_parts.py). A finished part file is never rendered again.
# The word subtitles are drawn inside the picture by Remotion, so nothing is burned in here.
set -e
cd "$(dirname "$0")/.."
T="${1:?give a file prefix}"; WHAT="${2:-all}"
mkdir -p renders final
BR=""; [ -f .browser ] && BR="--browser-executable=$(cat .browser)"
cfg() { python3 -c "import sys; sys.path.insert(0,'tools'); import cfg; print(cfg.$1)"; }
SCALE=$(cfg SCALE); PARTS=$(cfg PARTS); CRF=$(cfg CRF); FPS=$(cfg FPS)
R="--scale=$SCALE --crf=14 --muted --concurrency=2 --gl=swiftshader --timeout=240000 --log=error $BR"
GRADE="eq=gamma=1.22:contrast=1.04:saturation=1.04"
need_bundle() { [ -d build ] && [ build -nt src/shots_long.json ] && [ build -nt src/SetsL.tsx ] && [ build -nt src/words_long.json ] && [ build -nt src/shots_reel.json ]; }
need_bundle || { rm -rf build && npx remotion bundle src/index.ts --out-dir build > renders/bundle.log 2>&1; }
ranges() { python3 - "$@" <<'PY'
import sys
a, b, n = int(sys.argv[1]), int(sys.argv[2]), int(sys.argv[3]); step = (b - a + n - 1) // n
for i in range(n):
    x, y = a + i * step, min(b - 1, a + (i + 1) * step - 1)
    if x <= y: print(i, x, y)
PY
}
if [ "$WHAT" = all ] || [ "$WHAT" = long ]; then
  N=$(python3 -c "import json;print(json.load(open('src/shots_long.json'))['frames'])"); : > renders/list.txt
  while read -r i a b; do
    if [ ! -f renders/long_part$i.mp4 ]; then echo "long part $i: frames $a-$b"; npx remotion render build Long renders/tmp_part$i.mp4 --frames=$a-$b $R > renders/log_part$i.txt 2>&1; mv renders/tmp_part$i.mp4 renders/long_part$i.mp4; fi
    echo "file 'long_part$i.mp4'" >> renders/list.txt
  done < <(ranges 0 "$N" "$PARTS")
  ffmpeg -hide_banner -loglevel error -y -f concat -safe 0 -i renders/list.txt -c copy renders/long_raw.mp4
  python3 tools/safe_audio.py long
  ffmpeg -hide_banner -loglevel error -y -i renders/long_raw.mp4 -i audio/long/final_safe.m4a -map 0:v -map 1:a -vf $GRADE -c:v libx264 -preset veryfast -crf $CRF -maxrate 4.4M -bufsize 8.8M -pix_fmt yuv420p -r $FPS -c:a copy -movflags +faststart -shortest "final/${T}_YouTube_1920x1080.mp4"
  cp out/en.srt "final/${T}_English.srt"; cp out/hi.srt "final/${T}_Hindi.srt"
  echo "LONG OK"
fi
if [ "$WHAT" = all ] || [ "$WHAT" = reel ]; then
  read -r -a C < <(python3 -c "import json;print(*json.load(open('src/reel_parts.json'))['cuts'])")
  K=$(( ${#C[@]} - 1 ))   # number of vertical parts: 1 = one Reel (this story), 3 = Part 1/2/3
  for k in $(seq 1 $K); do
    SUF=""; [ "$K" -gt 1 ] && SUF="_Part${k}"
    a0=${C[$((k - 1))]}; b0=${C[$k]}; : > renders/rlist$k.txt
    while read -r i a b; do
      f=reel${k}_part$i.mp4
      if [ ! -f renders/$f ]; then echo "reel part $k job $i: frames $a-$b"; npx remotion render build Reel renders/tmp_$f --frames=$a-$b $R > renders/log_$f.txt 2>&1; mv renders/tmp_$f renders/$f; fi
      echo "file '$f'" >> renders/rlist$k.txt
    done < <(ranges "$a0" "$b0" "$PARTS")
    ffmpeg -hide_banner -loglevel error -y -f concat -safe 0 -i renders/rlist$k.txt -c copy renders/reel${k}_raw.mp4
    ffmpeg -hide_banner -loglevel error -y -i renders/reel${k}_raw.mp4 -i audio/reel/part${k}_safe.m4a -map 0:v -map 1:a -vf $GRADE -c:v libx264 -preset veryfast -crf $((CRF + 2)) -maxrate 6M -bufsize 12M -pix_fmt yuv420p -r $FPS -c:a copy -movflags +faststart -shortest "final/${T}_Reel${SUF}_1080x1920.mp4"
    echo "REEL ${SUF:-(one video)} OK"
  done
fi
