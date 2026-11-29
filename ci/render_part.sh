#!/bin/bash
# Render ONE of the 20 planned chunks for a composition.
# Usage: bash ci/render_part.sh <Long|Reel|Reel1..Reel5> <a_frame> <b_frame> <file> "<flags>" [skip]
set -e
cd "$(dirname "$0")/.."
COMP="$1"; A="$2"; B="$3"; FILE="$4"; FLAGS="$5"; SKIP="${6:-0}"
case "$COMP" in Long|Reel|Reel1|Reel2|Reel3|Reel4|Reel5) ;; *) echo "bad composition $COMP"; exit 1;; esac
[[ "$A" =~ ^[0-9]+$ && "$B" =~ ^[0-9]+$ && "$FILE" =~ ^[a-z_0-9]+\.mp4$ ]] || { echo "bad part values"; exit 1; }
mkdir -p renders
if [ "$SKIP" = "1" ]; then
  echo "skipping empty chunk $FILE (video had < 20 total frames)"
  touch "renders/${FILE}.skip"
  exit 0
fi
BR=""; [ -f .browser ] && BR="--browser-executable=$(cat .browser)"
[ -d build ] || npx remotion bundle src/index.ts --out-dir build > renders/bundle.log 2>&1 || { cat renders/bundle.log; exit 1; }
C=$(nproc 2>/dev/null || echo 2)
echo "rendering $COMP frames $A-$B -> renders/$FILE (concurrency $C)"
# shellcheck disable=SC2086
npx remotion render build "$COMP" "renders/tmp_$FILE" --frames="$A-$B" $FLAGS --concurrency="$C" $BR
mv "renders/tmp_$FILE" "renders/$FILE"
ls -la "renders/$FILE"
