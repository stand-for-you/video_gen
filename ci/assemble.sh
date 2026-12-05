#!/bin/bash
# Join every video's 20 chunks, encode the finished files, make thumbnails and the upload .md,
# then run the quality gate. Runs in the cloud assemble job.
# Usage: bash ci/assemble.sh <prefix> <all|long|reel|long_pN|reel_pN|thumbs>
set -e
cd "$(dirname "$0")/.."
T="${1:?give a file prefix}"; WHAT="${2:-all}"
mkdir -p final renders
STATUS=0

if [ "$WHAT" != thumbs ]; then
  # reassemble chunked final_safe.m4a when uploaded in <220KB parts for slow uplinks
  for k in long reel; do
    if [ ! -f "audio/$k/final_safe.m4a" ] && ls "audio/$k"/final_safe.m4a.part* >/dev/null 2>&1; then
      cat "audio/$k"/final_safe.m4a.part* > "audio/$k/final_safe.m4a"
    fi
  done
  # the sound and the captions are cut at the same instants as the picture (no-op when nothing is split)
  python3 tools/split_media.py all
  python3 tools/assemble.py "$T" "$WHAT"
fi

bash tools/thumbs.sh "$T"
if [ -f story/upload.json ]; then
  python3 tools/make_upload_md.py "$T"
else
  echo "no story/upload.json: upload .md skipped"
fi

# QUALITY GATE: every delivered video must pass before anything is sent
if [ -f tools/quality_gate.py ]; then
  : > final/QUALITY_GATE.txt
  for f in final/*_YouTube_1920x1080.mp4 final/*_Reel*_1080x1920.mp4; do
    [ -f "$f" ] || continue
    k=long; case "$f" in *_Reel*_1080x1920*) k=reel;; esac
    echo "== $f" | tee -a final/QUALITY_GATE.txt
    python3 tools/quality_gate.py video "$f" "$k" 2>&1 | tee -a final/QUALITY_GATE.txt || STATUS=1
  done
fi

# the part plan travels with the package so the chat can report the cuts it chose
for p in src/parts_long.json src/parts_reel.json; do [ -f "$p" ] && cp -f "$p" final/ || true; done
[ -f tools/qa_final.sh ] && bash tools/qa_final.sh > final/QA_numbers.txt 2>&1 || true
ls -la final
exit $STATUS
