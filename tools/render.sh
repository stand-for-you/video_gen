#!/bin/bash
# Render + encode finished videos. ALWAYS splits EVERY video into 20 resumable jobs/chunks
# (even when frames are very few or very many), then joins + encodes with safe audio.
# Usage: bash tools/render.sh <File_Prefix> [all|long|reels|reel1..reel5|reel]
set -e
cd "$(dirname "$0")/.."
T="${1:?give a file prefix, e.g. Smile_Dog}"; WHAT="${2:-all}"
mkdir -p renders final
PY=python3; command -v python3 >/dev/null 2>&1 || PY=python
BR=(); [ -f .browser ] && BR=("--browser-executable=$(cat .browser)")
FONTS=/usr/share/fonts/truetype/google-fonts
[ -d "$HOME/.local/share/fonts" ] && ls "$HOME/.local/share/fonts"/*.ttf >/dev/null 2>&1 && FONTS="$HOME/.local/share/fonts"
[ -d fonts ] && ls fonts/*.ttf >/dev/null 2>&1 && FONTS=fonts
R=(--scale=0.6 --crf=22 --muted --concurrency=2 --gl=swiftshader --log=error "${BR[@]}")
BUNDLED=0

ensure_bundle() {
  if [ "$BUNDLED" = "0" ]; then
    rm -rf build && npx remotion bundle src/index.ts --out-dir build > renders/bundle.log 2>&1
    BUNDLED=1
  fi
}

render_video_20() {
  local NAME="$1"
  local COMP="$2"
  local LIST_FILE="renders/${NAME}_list.txt"
  : > "$LIST_FILE"
  while IFS=' ' read -r idx a b skip; do
    local CHUNK="${NAME}_part${idx}.mp4"
    if [ "$skip" = "1" ]; then
      touch "renders/${CHUNK}.skip"
      continue
    fi
    if [ ! -f "renders/$CHUNK" ]; then
      ensure_bundle
      echo "$COMP job $((idx + 1))/20: frames $a-$b"
      npx remotion render build "$COMP" "renders/tmp_$CHUNK" --frames="$a-$b" "${R[@]}" > "renders/log_${NAME}_part${idx}.txt" 2>&1
      mv "renders/tmp_$CHUNK" "renders/$CHUNK"
    fi
    echo "file '$CHUNK'" >> "$LIST_FILE"
  done < <($PY - "$NAME" <<'PY'
import sys
sys.path[:0] = ['ci', 'tools']
import plan
for j in plan.jobs_for(sys.argv[1]):
    print(j['i'], j['a'], j['b'], j['skip'])
PY
)
  ffmpeg -hide_banner -loglevel error -y -f concat -safe 0 -i "$LIST_FILE" -c copy "renders/${NAME}_raw.mp4"
}

if [ "$WHAT" = all ] || [ "$WHAT" = long ]; then
  render_video_20 long Long
  $PY tools/safe_audio.py long
  VF="fps=30,scale=1920:1080:flags=lanczos,unsharp=5:5:0.5:5:5:0.0"
  ( cd renders
    ffmpeg -hide_banner -loglevel error -y -i long_raw.mp4 -vf "$VF" -c:v libx264 -preset veryfast -b:v 3000k -maxrate 5M -bufsize 10M -pix_fmt yuv420p -pass 1 -passlogfile x264long -an -f mp4 /dev/null
    ffmpeg -hide_banner -loglevel error -y -i long_raw.mp4 -i ../audio/long/final_safe.m4a -map 0:v -map 1:a -vf "$VF" -c:v libx264 -preset veryfast -b:v 3000k -maxrate 5M -bufsize 10M -pix_fmt yuv420p -pass 2 -passlogfile x264long -c:a copy -movflags +faststart -shortest "../final/${T}_YouTube_1920x1080.mp4" )
  [ -f out/en.srt ] && cp out/en.srt "final/${T}_English.srt"
  [ -f out/hi.srt ] && cp out/hi.srt "final/${T}_Hindi.srt"
  echo "LONG OK (20 jobs)"
fi

REEL_LIST=""
if [ "$WHAT" = all ] || [ "$WHAT" = reels ]; then
  REEL_LIST=$($PY -c "import sys; sys.path[:0]=['tools']; import targets; print(' '.join(targets.active_reels('shots')))")
elif [ "$WHAT" != long ]; then
  REEL_LIST="$WHAT"
fi

for rn in $REEL_LIST; do
  COMP=$($PY - "$rn" <<'PY'
import sys; sys.path[:0]=['tools']; import targets
print(targets.comp_name(sys.argv[1]))
PY
)
  OUT_TAG=$($PY - "$rn" <<'PY'
import sys; sys.path[:0]=['tools']; import targets
n = targets.reel_part_num(sys.argv[1])
print(f"Reel_Part{n}" if n else "Reel")
PY
)
  render_video_20 "$rn" "$COMP"
  $PY tools/safe_audio.py "$rn"
  ASS_FILTER=""
  [ -f "audio/${rn}/captions.ass" ] && ASS_FILTER=",ass=audio/${rn}/captions.ass:fontsdir=$FONTS"
  ffmpeg -hide_banner -loglevel error -y -i "renders/${rn}_raw.mp4" -i "audio/${rn}/final_safe.m4a" -map 0:v -map 1:a -vf "fps=30,scale=1080:1920:flags=lanczos,unsharp=5:5:0.5:5:5:0.0${ASS_FILTER}" -c:v libx264 -preset veryfast -crf 25 -maxrate 4M -bufsize 8M -pix_fmt yuv420p -c:a copy -movflags +faststart -shortest "final/${T}_${OUT_TAG}_1080x1920.mp4"
  echo "$rn OK -> final/${T}_${OUT_TAG}_1080x1920.mp4 (20 jobs)"
done
