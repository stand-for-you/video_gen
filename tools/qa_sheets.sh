#!/bin/bash
# QA contact sheets BEFORE the 20-job render: one mid-shot still per shot.
# Usage: bash tools/qa_sheets.sh long|reels|reel1..reel5|reel|gal|galr
set -e
cd "$(dirname "$0")/.."
PY=python3; command -v python3 >/dev/null 2>&1 || PY=python
BR=(); [ -f .browser ] && BR=("--browser-executable=$(cat .browser)")

sheet_one() {
  local NAME="$1"
  local C D S G K
  case "$NAME" in
    long)  C=QAL;  D=qa/qal;  S=qa/qalS;  G="6 6";  K=shots_long ;;
    reel)  C=QAR;  D=qa/qar;  S=qa/qarS;  G="11 3"; K=shots_reel ;;
    reel1) C=QAR1; D=qa/qar1; S=qa/qar1S; G="11 3"; K=shots_reel1 ;;
    reel2) C=QAR2; D=qa/qar2; S=qa/qar2S; G="11 3"; K=shots_reel2 ;;
    reel3) C=QAR3; D=qa/qar3; S=qa/qar3S; G="11 3"; K=shots_reel3 ;;
    reel4) C=QAR4; D=qa/qar4; S=qa/qar4S; G="11 3"; K=shots_reel4 ;;
    reel5) C=QAR5; D=qa/qar5; S=qa/qar5S; G="11 3"; K=shots_reel5 ;;
    gal)   C=Gal;  D=qa/gal;  S=qa/galS;  G="4 3";  K= ;;
    galr)  C=GalR; D=qa/galr; S=qa/galrS; G="4 1";  K= ;;
    *) echo "usage: qa_sheets.sh long|reels|reel1..reel5|reel|gal|galr"; exit 1 ;;
  esac
  rm -rf "$D" "$S"
  npx remotion render src/index.ts "$C" "$D" --sequence --image-format=jpeg --scale=0.3 --concurrency=2 --gl=swiftshader --log=error "${BR[@]}" > /dev/null
  LAB=""
  if [ -n "$K" ]; then
    LAB=$($PY -c "import json; L=json.load(open('src/$K.json')); print(','.join(f\"{s['b']}{s['set'][:7]}{'C' if s.get('close') else ''}\" for s in L['shots']))")
  fi
  $PY tools/sheet_s.py "$D" "$S" $G 1.0 "$LAB"
  ls "$S"
}

TARGET="${1:-long}"
if [ "$TARGET" = "reels" ]; then
  for r in $($PY -c "import sys; sys.path[:0]=['tools']; import targets; print(' '.join(targets.active_reels('shots')))"); do
    sheet_one "$r"
  done
else
  sheet_one "$TARGET"
fi
