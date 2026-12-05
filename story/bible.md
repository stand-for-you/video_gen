# Story Bible: Eyeless Jack (Kit p, 3D Engine v0.5)

## Look Kit p — Midnight Pacific Suburban & Darkroom Cobalt
- **Setting / Era:** Late-2000s / early-2010s two-story Pacific suburban house (slate-blue shingled bedroom at night, morning breakfast kitchen), sterile teal-white night hospital exam room, damp dark cedar woods outside the house, and a 2009–2012 retro CRT browser archive room. Differs completely from `o` Backrooms (yellow office maze / clinic beige), `n` Alder Road (frost-lilac pine), `m` Devil Game (candle stone chapel), and `l` IKA (sepia ranch).
- **Palette + ONE Red Accent:** Deep midnight cobalt (`#0d1320`), storm fog (`#162033`), cool cedar blue-grey (`#5e6e82`), cobalt blue mask (`#25467c`), cool moonlight & hospital lightbox (`#8ebae0`), warm tungsten bedside lamp & morning kitchen light (`#ffb366`), and crimson accent (`#e02424`, camera tally/flash indicator + spilled aftermath pools + darkroom safe-light bar).
- **Title Card (`src/Card.tsx`):** Dark cobalt 35 mm darkroom film slide / specimen frame (`SLIDE 0n`) with top & bottom sprocket holes and one crimson darkroom bar.
- **Camera Habit (`SetsL.tsx`, `SetsR.tsx`):** Low bedside look-ups (never copying the famous DeviantArt photo), oblique over-shoulder mirror/mantel shots, slow forest tracking (`follow`/`dolly`), and clinical overhead/arc examination angles.

## Cast (Permanent Cast `CAST3` spreads + Creature `C3`)
- **Mitch (`MITCH`):** `CAST3.noah` — dark green-slate jacket & jeans (`MITCH_BED` in soft steel sleep shirt `#687788` & dark sleep trousers `#2b323d` for bed/hospital scenes). Face, messy black hair, 1.78 m height unchanged. Voice: `man` (`am_echo`, locked).
- **Edwin (`EDWIN`):** `CAST3.tom` — Mitch's brother, olive-sage cardigan/sweater `#4b5c50`, dark trousers `#2e343c`. Voice: `ally` (`am_adam`).
- **Doctor (`DOCTOR`):** `CAST3.elias` — older physician in white coat `#cfd6dc`, glasses intact. Keeps Elias's locked voice `oldman` (`am_santa`) per policy 1A.
- **Archive Quote (`ARCHIVE`):** `stranger` (`bm_george`) for 4chan `/v/` / Azelf5000 lore quotes.
- **Monster — `JACK` (`C3` spread of `CREAT3.monsterLiving`):**
  - Story details (policy 2D): black hoodie (`hood: '#11151d'`, `coatC: '#141821'`), dark blue mask covering the face (`skin: '#24457c'`, `clothC: '#24457c'`), two cavernous empty black eye sockets (`eyes: 'black'`), dripping dark tar substance down both cheeks (`tears: '#050608'`), NO nose/mouth features (`mouth: 'none'`, `teeth: 0`, `veins: false`, `ribs: false`), 1.98 m athletic predator (`hunch: 0.34`, `armL: 1.24`, `fingerL: 1.26`, `claws: '#1a1e28'`). Original 3D rig (no DeviantArt photo traced/copied).
- **Seven-Beat Monster Intro (`reveal` set in Bedroom):**
  1. `dark`: crouching/hiding shadow beside the open bedroom window while Mitch sleeps in bed.
  2. `wrong`: subtle slow head tilt facing Mitch across the moonlit floorboards.
  3. `loom`: rising over the foot of Mitch's bed (`height: 1.98 m`).
  4. `over`: leaning down directly over Mitch in bed as black fluid drips.
  5. `sockets`: close bust on the featureless cobalt-blue mask & cavernous empty dripping eye sockets.
  6. `scale`: standing full height beside the bed and mantel before camera flash triggers.
  7. `lunge`: clawing lunge toward camera/Mitch (`flashK` camera flash hit) as Mitch kicks back!

## Blood & Softening Rules (Policy 2E)
- Source story contains blood/tar, cheek gash, stitches, kidney theft, and Edwin's murder.
- Shown visually **only via non-graphic aftermath**: glossy dark `<BloodPool>` pools in the hallway and beside the bed, dark tar drops, shattered morning coffee mug on kitchen tile, and clinical bandage/clipboard — **ZERO open wounds, ZERO cut organs, ZERO visible corpse**.
- **ZERO blood on all 4 thumbnails** (`ThumbsStory.tsx`). Flagged clearly in `upload.json`.

## Closing Question (Exact 4-place match)
`"Would you open your eyes, or run?"`
