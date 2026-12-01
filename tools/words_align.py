"""MEASURED word times for the bold word-by-word subtitles (replaces the estimate of tools/words.py when it runs).
Usage (work folder):  python3 tools/words_align.py long|reel     (after tools/tts.py; needs: pip install faster-whisper)
faster-whisper (small.en, CPU) listens to audio/<name>/voice.wav and gives a start and end for every word it hears. Our own words
(from audio/<name>/timing.json) are matched to the heard words in order (difflib); a matched word takes the heard time, clipped
inside its own sentence; a word that was not heard is placed between its neighbours by letter weight. Sentence times stay exact.
Writes src/words_<name>.json in the same format as tools/words.py and prints how many words were measured."""
import sys, json, re, difflib
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
NAME = sys.argv[1]
tm = json.load(open(f'audio/{NAME}/timing.json'))
x, sr = sf.read(f'audio/{NAME}/voice.wav', dtype='float32')
if x.ndim > 1: x = x.mean(axis=1)
x16 = resample_poly(x, 2, 3).astype(np.float32) if sr == 24000 else x
from faster_whisper import WhisperModel
m = WhisperModel('small.en', device='cpu', compute_type='int8', cpu_threads=2)
segs, _ = m.transcribe(x16, beam_size=5, word_timestamps=True, vad_filter=False, condition_on_previous_text=False)
heard = [(w.word, w.start, w.end) for s in segs for w in (s.words or [])]
norm = lambda w: re.sub(r'[^a-z0-9]', '', w.lower())
ours = []
for ui, u in enumerate(tm['units']):
    text = re.sub(r'^\[\w+\]', '', u['text']).strip()
    for w in text.split(): ours.append((ui, w))
A = [norm(w) for _, w in ours]; B = [norm(w) for w, _, _ in heard]
T = [None] * len(ours)
for blk in difflib.SequenceMatcher(None, A, B, autojunk=False).get_matching_blocks():
    for k in range(blk.size): T[blk.a + k] = (heard[blk.b + k][1], heard[blk.b + k][2])
out = []; measured = 0; units = tm['units']
for ui, u in enumerate(units):
    idx = [i for i, (uu, _) in enumerate(ours) if uu == ui]
    if not idx: continue
    s0, e0 = u['start'], max(u['start'] + 0.2, u['end'])
    ws = [ours[i][1] for i in idx]; wt = [len(norm(w)) + 1 + (2 if w.endswith(',') else 0) + (3 if re.search(r'[.?!]"?$', w) else 0) for w in ws]
    st = [None] * len(idx)
    for j, i in enumerate(idx):
        if T[i] and s0 - 0.25 <= T[i][0] <= e0 + 0.1: st[j] = min(max(T[i][0], s0), e0 - 0.05); measured += 1
    # fill gaps by letter weight between known anchors (sentence start / end are anchors)
    anchors = [(-1, s0)] + [(j, st[j]) for j in range(len(st)) if st[j] is not None] + [(len(st), e0)]
    for (ja, ta), (jb, tb) in zip(anchors, anchors[1:]):
        if jb - ja <= 1: continue
        tot = sum(wt[max(0, ja):jb]) or 1; t = ta if ja >= 0 else s0; acc = 0
        for j in range(max(0, ja), jb):
            if j > ja and st[j] is None: st[j] = ta + (tb - ta) * acc / tot
            acc += wt[j]
    for j in range(1, len(st)): st[j] = max(st[j], st[j - 1] + 0.04)
    words = [dict(w=w, s=round(st[j], 3), e=round(st[j + 1] if j + 1 < len(st) else e0, 3)) for j, w in enumerate(ws)]
    out.append(dict(s=round(s0, 3), e=round(e0, 3), who=u.get('who', 'nar'), i=u['i'], words=words))
json.dump(dict(fps=None, measured=True, units=out), open(f'src/words_{NAME}.json', 'w'))
print(f'{NAME}: {len(out)} units, {len(ours)} words, {measured} word starts MEASURED by faster-whisper ({measured / max(1, len(ours)) * 100:.0f}%), the rest placed between them')
