#!/bin/bash
# Render the 6 thumbnails (ThumbA/B/C 1280x720 for the YouTube A/B test, ThumbR1/R2/R3 1080x1920 = the covers of Reel Part 1, 2, 3)
# from src/ThumbsStory.tsx and save JPG quality 90 in final/. Usage (work folder): bash tools/thumbs.sh <File_Prefix>
set -e
cd "$(dirname "$0")/.."
T="${1:?give a file prefix}"; mkdir -p qa final
BR=""; [ -f .browser ] && BR="--browser-executable=$(cat .browser)"
[ -d build ] || npx remotion bundle src/index.ts --out-dir build > /dev/null 2>&1
RT="R1 R2 R3"; [ -f src/reel_parts.json ] && [ "$(python3 -c "import json;print(len(json.load(open('src/reel_parts.json'))['cuts'])-1)")" = 1 ] && RT=R1
for t in A B C $RT; do npx remotion still build Thumb$t qa/thumb$t.png --gl=swiftshader --timeout=240000 --log=error $BR > /dev/null; done
python3 - "$T" <<'PY'
import sys
from PIL import Image
T = sys.argv[1]
import json, os
one = os.path.exists('src/reel_parts.json') and len(json.load(open('src/reel_parts.json'))['cuts']) == 2
names = [('A', f'{T}_Thumb_A_1280x720'), ('B', f'{T}_Thumb_B_1280x720'), ('C', f'{T}_Thumb_C_1280x720')]
names += [('R1', f'{T}_Reel_Thumb_1080x1920')] if one else [('R1', f'{T}_Reel_Part1_Thumb_1080x1920'), ('R2', f'{T}_Reel_Part2_Thumb_1080x1920'), ('R3', f'{T}_Reel_Part3_Thumb_1080x1920')]
for x, n in names: Image.open(f'qa/thumb{x}.png').convert('RGB').save(f'final/{n}.jpg', quality=90, optimize=True)
I = {x: Image.open(f'qa/thumb{x}.png').convert('RGB') for x, _ in names}
sh = Image.new('RGB', (1280 * 3 + 40, 720 + 20 + 996), 'white')
for i, x in enumerate('ABC'): sh.paste(I[x], (i * 1300, 0))
for i, x in enumerate([n for n, _ in names if n.startswith('R')]): sh.paste(I[x].resize((560, 996)), (i * 600, 740))
sh.resize((sh.width // 2, sh.height // 2)).save('qa/thumbs_sheet.jpg', quality=88)
print('thumbnails ok -> final/, review qa/thumbs_sheet.jpg')
PY
