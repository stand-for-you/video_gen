# AGENT.md: instructions for the agent that finishes "The Lion Cage"

You are taking over a **finished, checked video project**. Your job is to **render it on GitHub Actions,
check every file, fix only what fails, and deliver the final files to the user**.
You do **not** write story, voices, scenes or code features. Those are done and approved.

Read this whole file before you run anything. `HANDOFF.md` (same folder) has the same facts in short form.

---

## 0. The project in one table

| Item | Value |
|---|---|
| Channel | **Scroll Kaos** (horror stories, 3D flat-shaded look) |
| Story | "The Lion Cage" (own-words retelling; zoo, Ranger Walt, Ms. Pell, Lily, Jonah, Danny) |
| File prefix | **`The_Lion_Cage`** |
| Engine | Remotion 4 + three.js (engine v0.5), **60 fps** |
| Long video | **1920x1080**, about **11:22** (11:05 story + 20 s end screen), 298 shots |
| Reel | **1080x1920**, one vertical story cut into **3 parts**: about **3:49 / 3:47 / 3:47**, 307 shots, burned-in captions |
| Render repo | **`stand-for-you/video_gen`** (PUBLIC repo) |
| Branch | **`story/zoo-lion-cage`** (only this branch; never `main`) |
| Render jobs | **20 jobs per video** → long 20 + Reel parts 3 × 20 = **80 jobs**, max 20 at a time |
| Closing question | **"Would you let your sister go on that trip?"** |

State when you start: shot gates **PASS** (long and Reel), audio mixed and loudness-safe, subtitles done,
thumbnails done, upload notes drafted. **Nothing has been pushed to GitHub yet.**

---

## 1. Hard rules (never break these)

1. **Token safety.** The GitHub token is given to you by the user. Keep it ONLY in the environment variable
   `GH_TOKEN` (`export GH_TOKEN=...` in your shell). Never write it into a file, a commit, git config, a log,
   a script, an issue, a PR or a chat message. Never print it. `tools/cloud_compile.sh` already sends it
   only as an HTTP header.
2. **Branch only.** Push and run only on `story/zoo-lion-cage` of `stand-for-you/video_gen`.
   Do not push to `main`, do not delete branches, do not change repo settings.
   Note: `cloud_compile.sh start` **force-pushes** this folder to that branch. That is expected (it is our own branch).
3. **Do not change the creative work.** Do not edit `story/`, `src/` sets, cameras, shot lists, audio or subtitles.
   The only exception: a check in section 6 fails and the fix table in section 7 says to change something.
4. **Never send a failing file.** Every video must pass the quality gate and every check in section 6.
5. **Deliver exactly the 13 files** in section 8. No zips, no wav/mp3 files, no logs, no extra files.
6. **Quality first.** A long render time is normal. Never lower the resolution, the fps or the shot count to save time.
7. **Be honest.** If you cannot check something, write **UNVERIFIED** next to it in your report. Never invent numbers.
8. **Talk to the user in simple English.** Explain hard words in (brackets). Bold the key points.
9. **Ask the user first** before anything you cannot undo, or anything outside this task
   (for example deleting runs or files on GitHub, or spending money).

---

## 2. Setup (once)

You need: **Node 20+**, **npm**, **Python 3** with `numpy` and `Pillow`, **ffmpeg + ffprobe**, **GitHub CLI `gh`**.

```bash
unzip The_Lion_Cage_codebase.zip && cd zoo
npm ci                                  # installs node_modules (not in the zip)
pip install numpy Pillow                # if missing
export GH_TOKEN=<token from the user>   # environment only, never a file
gh api repos/stand-for-you/video_gen --jq .full_name    # must print: stand-for-you/video_gen
python3 tools/quality_gate.py shots long  | tail -1     # must print: QUALITY GATE: PASS
python3 tools/quality_gate.py shots reel  | tail -1     # must print: QUALITY GATE: PASS
```

If `gh api` fails: the token is wrong, expired or has no access. Stop and ask the user for a working token
(it needs **push rights to `stand-for-you/video_gen`** and the **workflow** scope).

---

## 3. Start the render on GitHub Actions

```bash
BRANCH=story/zoo-lion-cage bash tools/cloud_compile.sh start stand-for-you/video_gen The_Lion_Cage all
```

- This copies the folder (without `node_modules`, `build`, `qa`, `models`, `*.wav`) to the branch,
  starts the workflow **"Scroll Kaos Cloud Compiler"** (`.github/workflows/compile.yml`) and prints a **RUN_ID**.
- **Write down the RUN_ID.** You need it for every later step.
- The job list comes from `ci/plan.py` and `engine.json` (`"parts": 20`). Do not change it.

---

## 4. Wait for the render

```bash
BRANCH=story/zoo-lion-cage bash tools/cloud_compile.sh wait stand-for-you/video_gen <RUN_ID>
```

- Each call waits up to **9 minutes**. **Run it again and again until it prints DONE.**
- Do not end your session while the run is going. Keep calling `wait`.
- To see the progress yourself: `gh run view <RUN_ID> -R stand-for-you/video_gen`
- The full render can take **a few hours** (3D at 60 fps on free runners; time is an estimate, UNVERIFIED).

**If some jobs fail** (runner lost, timeout, network):

```bash
gh run rerun <RUN_ID> --failed -R stand-for-you/video_gen
```

Then `wait` again. If the **same job fails 3 times**, open its log
(`gh run view <RUN_ID> --log-failed -R stand-for-you/video_gen`), find the error, and tell the user
what failed and why before you change anything.

---

## 5. Download the results

```bash
BRANCH=story/zoo-lion-cage bash tools/cloud_compile.sh get stand-for-you/video_gen <RUN_ID> The_Lion_Cage
```

Everything lands in `final/`. Expected files:

```
final/The_Lion_Cage_YouTube_1920x1080.mp4
final/The_Lion_Cage_Reel_Part1_1080x1920.mp4
final/The_Lion_Cage_Reel_Part2_1080x1920.mp4
final/The_Lion_Cage_Reel_Part3_1080x1920.mp4
final/The_Lion_Cage_English.srt
final/The_Lion_Cage_Hindi.srt
final/The_Lion_Cage_Thumb_A_1280x720.jpg   (and _B_, _C_)
final/The_Lion_Cage_Reel_Part1_Thumb_1080x1920.jpg   (and Part2, Part3)
final/The_Lion_Cage_Upload_Details.md
final/QUALITY_GATE.txt   (written by the runner; read it, do not deliver it)
```

If the `.srt` files are missing, copy them yourself:
`cp out/en.srt final/The_Lion_Cage_English.srt && cp out/hi.srt final/The_Lion_Cage_Hindi.srt`

---

## 6. Checks (ALL must pass before delivery)

### 6.1 Quality gate on every video

```bash
python3 tools/quality_gate.py video final/The_Lion_Cage_YouTube_1920x1080.mp4 long
python3 tools/quality_gate.py video final/The_Lion_Cage_Reel_Part1_1080x1920.mp4 reel
python3 tools/quality_gate.py video final/The_Lion_Cage_Reel_Part2_1080x1920.mp4 reel
python3 tools/quality_gate.py video final/The_Lion_Cage_Reel_Part3_1080x1920.mp4 reel
```

Each must end with **`QUALITY GATE: PASS`** (60 fps file, effective fps >= 40, varied pictures,
re-shown <= 8 %, readable, sharp). Save the printed numbers for your report.

### 6.2 Numbers check

```bash
bash tools/qa_final.sh
```

| Check | Must be |
|---|---|
| Resolution | long **1920x1080**, Reel parts **1080x1920** (exactly) |
| Frame rate | **60/1** |
| File size | every MP4 **< 400 MiB** |
| Long length | about **11:22** (±2 s) |
| Reel parts length | about **3:49 / 3:47 / 3:47** (±2 s each) |
| Loudness | long about **-16 LUFS**, Reel parts about **-14 LUFS** (±1) |
| True peak | **<= -1 dBFS** |
| Thumbnails | 1280x720 (A/B/C, each < 2 MB) and 1080x1920 (3 Reel covers) |
| `.srt` | UTF-8, CRLF line ends, **no BOM** (first bytes not `ef bb bf`), English and Hindi **same cue count** |

### 6.3 Look at the pictures (do not skip)

Pull frames and LOOK at each one:

```bash
mkdir -p qa/final
ffmpeg -v error -ss 0.5  -i final/The_Lion_Cage_YouTube_1920x1080.mp4 -frames:v 1 qa/final/long_00.jpg   # first frame: must be scary, not a title card
ffmpeg -v error -ss 15   -i final/The_Lion_Cage_YouTube_1920x1080.mp4 -frames:v 1 qa/final/long_15.jpg   # a creepy shape before 0:20
ffmpeg -v error -ss 330  -i final/The_Lion_Cage_YouTube_1920x1080.mp4 -frames:v 1 qa/final/long_mid.jpg
ffmpeg -v error -sseof -8 -i final/The_Lion_Cage_YouTube_1920x1080.mp4 -frames:v 1 qa/final/long_end.jpg # end screen with the closing question
for k in 1 2 3; do
  ffmpeg -v error -ss 5    -i final/The_Lion_Cage_Reel_Part${k}_1080x1920.mp4 -frames:v 1 qa/final/reel${k}_a.jpg
  ffmpeg -v error -ss 120  -i final/The_Lion_Cage_Reel_Part${k}_1080x1920.mp4 -frames:v 1 qa/final/reel${k}_b.jpg
  ffmpeg -v error -sseof -3 -i final/The_Lion_Cage_Reel_Part${k}_1080x1920.mp4 -frames:v 1 qa/final/reel${k}_end.jpg
done
```

Look for: black or empty frames, a camera inside a wall or a body, a face cut in half, unreadable captions,
captions outside the safe area, a frozen picture. Also play a few seconds around a part join
(for example 1:00, 2:00 in a Reel part) and check that the sound matches the mouth/picture and does not jump.

### 6.4 Upload notes with the real lengths

```bash
python3 tools/make_upload_md.py The_Lion_Cage
```

Open `final/The_Lion_Cage_Upload_Details.md` once and check:
- the chapter times start at `0:00` and go up,
- the lengths match the real files,
- the closing question **"Would you let your sister go on that trip?"** is the same in the YouTube section,
  the pinned comment and the end of the Part 3 caption.
If something is wrong, fix `story/upload.json` (not the .md) and run the command again.

---

## 7. What to do when a check fails

| Problem | Fix |
|---|---|
| Some render jobs failed | `gh run rerun <RUN_ID> --failed -R stand-for-you/video_gen`, then `wait` and `get` again |
| A video is **>= 400 MiB** | Re-encode only that file, keep the audio: `ffmpeg -i IN.mp4 -c:v libx264 -preset slow -crf 23 -maxrate 4M -bufsize 8M -r 60 -pix_fmt yuv420p -c:a copy OUT.mp4`, replace it, then run 6.1 and 6.2 again |
| Loudness or peak is wrong | Check `audio/long/final_safe.m4a` / `audio/reel/part*_safe.m4a` with `ffmpeg -i X -af ebur128=peak=true -f null -`. Do not remix; report to the user |
| Quality gate FAIL on fps/sharpness | Read the gate output. Re-run only the failed render (start a new run). Never lower the 60 fps |
| A shot looks broken in 6.3 | Do NOT redesign it. Write the time and what you see, and ask the user if it should be fixed |
| `.srt` has BOM / LF | Re-copy from `out/en.srt` and `out/hi.srt` (they are correct) |
| Workflow does not start | Check `gh api repos/stand-for-you/video_gen/actions/workflows` and that the branch has `.github/workflows/compile.yml`. Report the error |

If you must re-render after a code change (only when the user agrees):
`python3 story/expand.py long > story/scenes_long.py` (same for `reel`), `python3 tools/build_shots.py long` and `reel`,
`python3 tools/quality_gate.py shots long` and `reel` (both PASS), `python3 tools/reel_parts.py`, then section 3 again.

---

## 8. Deliverables (send exactly these 13 files, all together)

1. `The_Lion_Cage_YouTube_1920x1080.mp4`
2. `The_Lion_Cage_Reel_Part1_1080x1920.mp4`
3. `The_Lion_Cage_Reel_Part2_1080x1920.mp4`
4. `The_Lion_Cage_Reel_Part3_1080x1920.mp4`
5. `The_Lion_Cage_English.srt`
6. `The_Lion_Cage_Hindi.srt`
7. `The_Lion_Cage_Thumb_A_1280x720.jpg`
8. `The_Lion_Cage_Thumb_B_1280x720.jpg`
9. `The_Lion_Cage_Thumb_C_1280x720.jpg`
10. `The_Lion_Cage_Reel_Part1_Thumb_1080x1920.jpg`
11. `The_Lion_Cage_Reel_Part2_Thumb_1080x1920.jpg`
12. `The_Lion_Cage_Reel_Part3_Thumb_1080x1920.jpg`
13. `The_Lion_Cage_Upload_Details.md`

---

## 9. Final report to the user (copy this shape)

Write it short, in simple English, key words in **bold**:

- **What was made:** the 4 videos with their **length, size (MiB), loudness (LUFS)**, and the **quality-gate result** of each.
- **Teaser (first 3 spoken lines):**
  1. "If a zookeeper ever shuts himself inside the lion cage and holds the gate open for you, get in."
  2. "Fast."
  3. "The thing that walks this zoo after closing time scares the lions too."
- **Closing question:** "Would you let your sister go on that trip?"
- **Story kit used:** *kit s*: dusty zoo greens and sand, violet-plum dusk, warm sodium lamps, cold teal tank glass,
  ONE red accent (DANGER sign, Lily's ribbons, night-house floor lights); chapter card = pale green zoo ticket
  with a red punched hole; camera habit = child-height dolly.
- **New characters:** Ms. Pell (chaperone) and her true shape (the grey long-armed thing), Danny, six classmates.
- **GitHub:** the branch name and the RUN_ID.
- **Flags:**
  - **Story rights:** own-words retelling of another creator's video ("If The Zookeeper Locks Himself In The Lion Cage, GET IN FAST"); names and places changed; credit is in the .md; asking the creator for permission is advised.
  - **Reel length:** each part is about 3:48. **YouTube Shorts allow up to 3:00**, and Instagram may show Reels over 3 minutes less to new viewers (**UNVERIFIED**, check current rules). The parts may need to be posted as normal videos or trimmed.
  - **AI voices** (Kokoro); narrator speed 1.25.
  - **Subtitle word times:** 96 % measured by speech recognition, the rest estimated.
  - **Photosensitive:** light flicker scenes are slow and soft.
  - Anything you could not check → **UNVERIFIED**.
- **Security reminder:** tell the user to **delete (revoke) the GitHub token** now that the render is finished.

---

## 10. Do NOT

- Do not print, save or commit the token.
- Do not push to `main` or any branch other than `story/zoo-lion-cage`.
- Do not change the story, script, voices, cameras or shots on your own.
- Do not lower 60 fps, the resolution or the quality to finish faster.
- Do not send zips, audio files, logs, `QUALITY_GATE.txt` or any extra file to the user.
- Do not say a check passed if you did not run it.
