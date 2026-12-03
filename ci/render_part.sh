#!/bin/bash
# Render ONE of the 20 jobs that make up one video. Runs on a GitHub Actions runner.
# Retries a failed render up to 3 times by itself; anything still missing afterwards is picked up by the repair job.
# Usage: bash ci/render_part.sh <Long|Reel> <a_frame> <b_frame> <file> "<flags>" [skip]
#
# <file> is "<video>_partNN.mp4", e.g. long_p2_part07.mp4 - the video name is part of the file name,
# so the assemble job can group the 20 chunks of each video without being told the plan again.
# A part video is a FRAME RANGE of its master composition, so there is no separate composition per part.
set -e
cd "$(dirname "$0")/.."
COMP="$1"; A="$2"; B="$3"; FILE="$4"; FLAGS="$5"; SKIP="${6:-0}"
case "$COMP" in Long|Reel) ;; *) echo "bad composition $COMP (expected Long or Reel)"; exit 1;; esac
[[ "$A" =~ ^[0-9]+$ && "$B" =~ ^[0-9]+$ ]] || { echo "bad frame range $A-$B"; exit 1; }
[[ "$FILE" =~ ^(long|reel)(_p[0-9]+)?_part[0-9]{2}\.mp4$ ]] || { echo "bad part file name $FILE"; exit 1; }
mkdir -p renders
if [ "$SKIP" = "1" ]; then
  # this video has fewer frames than the 20 jobs it is always given: this job has nothing to draw
  echo "empty job $FILE (the video has fewer than 20 frames) - nothing to render"
  touch "renders/${FILE}.skip"
  exit 0
fi
BR=""; [ -f .browser ] && BR="--browser-executable=$(cat .browser)"
[ -d build ] || npx remotion bundle src/index.ts --out-dir build > renders/bundle.log 2>&1 || { cat renders/bundle.log; exit 1; }
C=$(nproc 2>/dev/null || echo 2)
echo "rendering $COMP frames $A-$B -> renders/$FILE (concurrency $C)"
# RETRY. A render job on a free runner fails for reasons that have nothing to do with the art: the headless
# browser dies, the runner runs out of memory, a frame times out. Those pass on a second go, so try three times
# before handing the failure up to the repair job. The partial file is removed first, or ffmpeg joins a truncated chunk.
for ATTEMPT in 1 2 3; do
  rm -f "renders/tmp_$FILE"
  # shellcheck disable=SC2086
  if npx remotion render build "$COMP" "renders/tmp_$FILE" --frames="$A-$B" $FLAGS --concurrency="$C" $BR; then
    break
  fi
  if [ "$ATTEMPT" = 3 ]; then
    echo "::error::$FILE failed three times (frames $A-$B) - leaving it for the repair job"
    exit 1
  fi
  echo "::warning::$FILE attempt $ATTEMPT failed; retrying in 20 s with concurrency 1"
  C=1          # a second attempt at lower concurrency survives an out-of-memory runner
  sleep 20
done
mv "renders/tmp_$FILE" "renders/$FILE"
ls -la "renders/$FILE"
