# HANDOFF: "The Lion Cage" (Scroll Kaos, engine v0.5, 3D, 60 fps)

This folder is the **complete, ready-to-render project**. **The agent's full instructions are in `AGENT.md`.** All creative work is done and checked:
story, voices, sound mix, subtitles, 3D sets, shot lists, thumbnails and upload notes.
**What is left is only the render (on GitHub Actions), the final checks and the delivery.**

File prefix for every output: `The_Lion_Cage`

---

## 1. What is already done (do NOT redo)

| Item | State |
|---|---|
| Script (own-words retelling, 240 spoken lines, teaser + closing question) | `story/script_long.py`, `story/script_reel.py` |
| Scenario (scene-by-scene plan) | `story/scenario.md` |
| Voices (Kokoro TTS) + mix + loudness | done, in `audio/long/`, `audio/reel/` (the `.wav` files are left out of this zip; they are not needed for the render) |
| Long video audio | about 11:05 of story + 20 s end screen = **about 11:22** |
| Reel: one vertical story cut into **3 parts** | `src/reel_parts.json` → parts of **3:49 / 3:47 / 3:47**, audio in `audio/reel/part1_safe.m4a` … `part3_safe.m4a` (about -14 LUFS) |
| Subtitles | `out/en.srt`, `out/hi.srt` (UTF-8, CRLF, no BOM), burned-in Reel captions `audio/reel/captions.ass` |
| Word-by-word subtitle times | `src/words_long.json`, `src/words_reel.json` |
| 3D sets + cameras | `src/Zoo3.tsx`, `src/ZooScenes.tsx`, `src/SetsL.tsx` (16:9), `src/SetsR.tsx` (9:16), `src/k3/*` (engine) |
| Shot lists | `src/shots_long.json` (298 shots), `src/shots_reel.json` (307 shots) — **quality gate (shots): PASS** for both, 0% re-shown |
| Picture QA | every shot of both videos was looked at on contact sheets, and the bad shots were fixed (camera inside walls/lions/bus, dark rooms, blocked faces, repeated close-ups) |
| Thumbnails | `final/The_Lion_Cage_Thumb_A/B/C_1280x720.jpg`, `final/The_Lion_Cage_Reel_Part1/2/3_Thumb_1080x1920.jpg` |
| Upload notes (draft) | `final/The_Lion_Cage_Upload_Details.md`, built from `story/upload.json` |

Closing question (must stay the same everywhere): **"Would you let your sister go on that trip?"**

---

## 2. Rules for the agent doing the rest

- **Security:** the GitHub token comes ONLY from the environment variable `GH_TOKEN`.
  Never write it into any file, git config, commit, log or chat output. `tools/cloud_compile.sh` already
  sends it only as an HTTP header.
- Work ONLY on the branch **`story/zoo-lion-cage`** of **`stand-for-you/video_gen`**. Do not touch `main`.
  (The repo is **public**, so the branch content is public too.)
- **20 render jobs per video** (already set: `engine.json` → `"parts": 20`).
  4 videos (long + 3 Reel parts) = **80 jobs**, max 20 run at the same time (`ci/plan.py`, `.github/workflows/compile.yml`).
- Do not change the story, the voices, the shots or the cameras. Only re-render if a check fails.
- Every final file must be **< 400 MiB**, **60 fps**.

---

## 3. Setup (once)

Needs: **Node 20+**, **Python 3** (with `numpy`, `Pillow`), **ffmpeg/ffprobe**, **GitHub CLI `gh`**.

```bash
cd <this folder>
npm ci                      # node_modules are not in the zip
export GH_TOKEN=...         # given by the user; never saved to a file
gh api repos/stand-for-you/video_gen --jq .full_name   # must print the repo name
```

---

## 4. Render on GitHub Actions

```bash
# 1) push this folder to the branch and start the workflow (prints a RUN_ID)
BRANCH=story/zoo-lion-cage bash tools/cloud_compile.sh start stand-for-you/video_gen The_Lion_Cage all

# 2) wait (each call waits up to 9 minutes) - repeat until it prints DONE
BRANCH=story/zoo-lion-cage bash tools/cloud_compile.sh wait stand-for-you/video_gen <RUN_ID>

# 3) download the finished package into final/
BRANCH=story/zoo-lion-cage bash tools/cloud_compile.sh get stand-for-you/video_gen <RUN_ID> The_Lion_Cage
```

If some jobs fail (runner lost, timeout): `gh run rerun <RUN_ID> --failed -R stand-for-you/video_gen`, then `wait` again.
The render time depends on GitHub's free runners; a few hours is normal for 3D at 60 fps (estimate, not verified).

Local fallback (very slow, only if Actions is impossible): `bash tools/render.sh The_Lion_Cage all`.

---

## 5. Checks after download (all must pass before delivery)

```bash
python3 tools/quality_gate.py video final/The_Lion_Cage_YouTube_1920x1080.mp4 long
python3 tools/quality_gate.py video final/The_Lion_Cage_Reel_Part1_1080x1920.mp4 reel
python3 tools/quality_gate.py video final/The_Lion_Cage_Reel_Part2_1080x1920.mp4 reel
python3 tools/quality_gate.py video final/The_Lion_Cage_Reel_Part3_1080x1920.mp4 reel
bash tools/qa_final.sh
```

Check in the output:
- resolution exactly **1920x1080** (long) and **1080x1920** (Reel parts), **60 fps**
- every MP4 **< 400 MiB**
- loudness about **-16 LUFS** (long) and **-14 LUFS** (Reel parts), true peak **<= -1 dBFS**
- Reel parts about **3:49 / 3:47 / 3:47**; long about **11:22**
- `.srt`: UTF-8, CRLF, **no BOM**, English and Hindi have the **same cue count**
- **Look** at sample frames: first frame, a chapter card, a middle scene, the end screen, Reel frames with captions
  (`ffmpeg -ss <sec> -i <file> -frames:v 1 x.jpg`).

Then rebuild the upload notes with the real lengths:

```bash
python3 tools/make_upload_md.py The_Lion_Cage
```

---

## 6. Final deliverables (send exactly these, nothing more)

1. `The_Lion_Cage_YouTube_1920x1080.mp4`
2. `The_Lion_Cage_Reel_Part1_1080x1920.mp4`, `_Part2_`, `_Part3_`
3. `The_Lion_Cage_English.srt`, `The_Lion_Cage_Hindi.srt`
4. `The_Lion_Cage_Thumb_A_1280x720.jpg`, `_B_`, `_C_`
5. `The_Lion_Cage_Reel_Part1_Thumb_1080x1920.jpg`, `_Part2_`, `_Part3_`
6. `The_Lion_Cage_Upload_Details.md`

---

## 7. Flags to tell the user

- **Story rights:** this is an own-words retelling of another creator's video story ("If The Zookeeper Locks Himself In The Lion Cage, GET IN FAST"). Names and places were changed. Ask the original creator for permission or credit them (the credit line is in the .md).
- **Reel parts are ~3:48 each** (the user asked for 11 min ÷ 3). YouTube Shorts allow up to 3:00 and Instagram may not show Reels over 3 minutes to new audiences (UNVERIFIED; check the current platform rules).
- **AI voices** (Kokoro); narrator speed 1.25 so the long video fits about 11 minutes.
- **Photosensitive safety:** the light flicker scenes were made slow and soft.
- **GitHub token:** after the render, the user should **delete (revoke) the token** they shared.

---

## 8. Folder map

```
story/   script, scenario, plan_long.py (scene plan), expand.py, scenes_*.py, voices, sfx, hindi, upload.json
src/     Remotion + three.js code: Root.tsx, k3/ (engine), Zoo3/ZooScenes/ZooPeople/ZooAnimals/ZooCast,
         SetsL (16:9) / SetsR (9:16), shots_*.json, words_*.json, reel_parts.json, story.json
audio/   long/ and reel/ mixed audio, timing.json, captions.ass, part audio
out/     en.srt, hi.srt
tools/   tts, build_shots, quality_gate, qa_sheets, mix, loud, subs, render.sh, thumbs.sh, cloud_compile.sh, make_upload_md.py
ci/      plan.py (job matrix), assemble.sh
.github/workflows/compile.yml   the GitHub Actions render workflow
final/   thumbnails + upload notes (the videos will be downloaded here)
```

To rebuild after a scene change: `python3 story/expand.py long > story/scenes_long.py`,
the same with `reel`, then `python3 tools/build_shots.py long|reel`, `python3 tools/quality_gate.py shots long|reel`,
`python3 tools/reel_parts.py`.
