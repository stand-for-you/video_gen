#!/bin/bash
# Render YouTube A/B thumbnails (ThumbA/B/C 1280x720) + Serialized Reel covers (ThumbR1..5 1080x1920)
# Usage (work folder): bash tools/thumbs.sh <File_Prefix>
set -e
cd "$(dirname "$0")/.."
T="${1:?give a file prefix}"; mkdir -p qa final
PY=python3; command -v python3 >/dev/null 2>&1 || PY=python
BR=(); [ -f .browser ] && BR=("--browser-executable=$(cat .browser)")

for t in A B C R; do
  npx remotion still src/index.ts Thumb$t qa/thumb$t.png --gl=swiftshader --log=error "${BR[@]}" > /dev/null
done

# Also render ThumbR1..ThumbR5 for the 5 Serialized Reels when exported from ThumbsStory.tsx
for p in 1 2 3 4 5; do
  if grep -q "ThumbR$p" src/ThumbsStory.tsx 2>/dev/null; then
    npx remotion still src/index.ts ThumbR$p qa/thumbR$p.png --gl=swiftshader --log=error "${BR[@]}" > /dev/null
  else
    cp -f qa/thumbR.png qa/thumbR$p.png
  fi
done

$PY - "$T" <<'PY'
import sys, os
from PIL import Image
T = sys.argv[1]
for x, n in [('A', f'{T}_Thumb_A_1280x720'), ('B', f'{T}_Thumb_B_1280x720'), ('C', f'{T}_Thumb_C_1280x720')]:
    Image.open(f'qa/thumb{x}.png').convert('RGB').save(f'final/{n}.jpg', quality=90, optimize=True)
has_parts = any(os.path.exists(f'story/script_reel{p}.py') or os.path.exists(f'story/scenes_reel{p}.py') for p in range(1, 6))
if has_parts:
    for p in range(1, 6):
        Image.open(f'qa/thumbR{p}.png').convert('RGB').save(f'final/{T}_Reel_Part{p}_Thumb_1080x1920.jpg', quality=90, optimize=True)
else:
    Image.open('qa/thumbR.png').convert('RGB').save(f'final/{T}_Reel_Thumb_1080x1920.jpg', quality=90, optimize=True)
a, b, c, r = [Image.open(f'qa/thumb{x}.png').convert('RGB') for x in 'ABCR']
sh = Image.new('RGB', (1280 * 2 + 20 + 560, 1460), 'white'); sh.paste(a, (0, 0)); sh.paste(b, (1300, 0)); sh.paste(c, (0, 740)); sh.paste(r.resize((560, 996)), (2580, 0))
sh.resize((sh.width // 2, sh.height // 2)).save('qa/thumbs_sheet.jpg', quality=88)
if has_parts:
    rs = [Image.open(f'qa/thumbR{p}.png').convert('RGB').resize((360, 640)) for p in range(1, 6)]
    rsh = Image.new('RGB', (360 * 5 + 40, 640), 'white')
    for idx, im in enumerate(rs):
        rsh.paste(im, (idx * 370, 0))
    rsh.save('qa/thumbs_reels_sheet.jpg', quality=88)
print('thumbnails ok -> final/, review qa/thumbs_sheet.jpg')
PY
