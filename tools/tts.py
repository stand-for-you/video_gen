"""Narration with Kokoro-onnx. Usage (from the work folder):
  python3 tools/tts.py long|reel1|reel2|reel3|reel4|reel5|reels|all [split]
Story files: story/script_long.py, story/script_reel1..5.py (or legacy script_reel.py), optional story/voices.py.
Every Reel (reel1..reel5 / reel) is strictly ONE speaker (nar) so social platforms translate reliably.
Part 2..5 Reels must open with beat 0 (~10s recap of the previous Reel part).
Writes: audio/<name>/units/*.wav, audio/<name>/voice.wav, audio/<name>/timing.json."""
import sys, os, json, importlib, hashlib, re, subprocess
import numpy as np
import soundfile as sf
from scipy.signal import butter, sosfilt

sys.path[:0] = ['story', os.path.dirname(os.path.abspath(__file__)), '.']
import targets  # noqa: E402

SR = 24000
MODELS = os.environ.get('KOKORO_DIR', 'models')


def load_voices():
    gap, beat_gap, chap_gap = 0.30, 0.45, 0.60
    voices = {
        'nar': ('af_nicole', 1.08),
        'you': ('af_bella', 1.04),
        'creature': ('am_puck', 0.95),
        'child': ('af_sky', 1.15),
        'ally': ('am_adam', 1.12),
        'family': ('af_heart', 1.06),
        'stranger': ('bm_george', 1.02),
    }
    pitch = {'creature': 0.88, 'child': 1.08}
    say = []
    try:
        _v = importlib.reload(importlib.import_module('voices'))
        voices = {**voices, **getattr(_v, 'VOICES', {})}
        pitch = {**pitch, **getattr(_v, 'PITCH', {})}
        say = getattr(_v, 'SAY', [])
        gap = getattr(_v, 'GAP', gap)
        beat_gap = getattr(_v, 'BEAT_GAP', beat_gap)
        chap_gap = getattr(_v, 'CHAP_GAP', chap_gap)
    except ModuleNotFoundError:
        pass
    return voices, pitch, say, gap, beat_gap, chap_gap


def lang_of(vname):
    if vname.startswith(('bf_', 'bm_')):
        return 'en-gb'
    if vname.startswith(('hf_', 'hm_')):
        return 'hi'
    return 'en-us'


def synth_breath(dur=0.28, rms_ref=0.05):
    """Subtle nervous inhale for tense pauses (never synthetic loud noise)."""
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    noise = np.random.default_rng(int(dur * 1000)).standard_normal(n).astype(np.float32)
    filtered = sosfilt(butter(2, [450, 2200], 'bandpass', fs=SR, output='sos'), noise).astype(np.float32)
    env = np.sin(np.pi * t / dur) ** 1.6
    out = filtered * env
    cur = np.sqrt(np.mean(out ** 2)) + 1e-9
    return (out * (rms_ref * 0.08 / cur)).astype(np.float32)


def who_of(u, name, voices):
    m = re.match(r'^\[(\w+)\]', u)
    if not m or targets.is_reel(name):
        return 'nar'
    assert m.group(1) in voices, f'voice tag [{m.group(1)}] has no entry in story/voices.py VOICES'
    return m.group(1)


def clean(u):
    return re.sub(r'^\[\w+\]', '', u)


def split_units(text):
    """Split into speakable units; a quoted thought stays one unit."""
    units, cur, inq, i, n = [], '', False, 0, len(text)
    while i < n:
        c = text[i]; cur += c
        if c == '"':
            if inq:
                units.append(cur.strip()); cur = ''
            inq = not inq
        elif c in '.?!' and not inq and not (c == '.' and i >= 1 and text[i - 1].isupper() and (i < 2 or text[i - 2] == ' ')):
            nxt = text[i + 1] if i + 1 < n else ' '
            if nxt == ' ' or i + 1 == n:
                units.append(cur.strip()); cur = ''
        i += 1
    if cur.strip():
        units.append(cur.strip())
    return [u for u in units if u]


def upath(out_dir, u, who):
    return f'{out_dir}/units/' + hashlib.md5((who + '|' + u).encode()).hexdigest()[:12] + f'_{who}.wav'


def speech_rms(x):
    thr = 0.05 * np.max(np.abs(x)); a = x[np.abs(x) > thr]
    return float(np.sqrt(np.mean(a.astype(np.float64) ** 2))) if len(a) else 1e-4


def run_one(name, kokoro=None):
    mod = importlib.reload(importlib.import_module('script_' + name))
    beats = mod.BEATS
    out_dir = f'audio/{name}'
    os.makedirs(f'{out_dir}/units', exist_ok=True)
    voices, pitch, say, gap, beat_gap, chap_gap = load_voices()

    if len(sys.argv) > 2 and sys.argv[2] == 'split':
        for bi, (_, txt) in enumerate(beats):
            for u in split_units(txt):
                print(name, bi, '|', who_of(u, name, voices), '|', clean(u))
        return kokoro

    plan = []
    for bi, (chap, text) in enumerate(beats):
        for ui, u in enumerate(split_units(text)):
            plan.append((bi, chap if ui == 0 else None, clean(u), who_of(u, name, voices)))
    print(name, 'units', len(plan), flush=True)

    for idx, (bi, chap, u, who) in enumerate(plan):
        p = upath(out_dir, u, who)
        if os.path.exists(p):
            continue
        if kokoro is None:
            from kokoro_onnx import Kokoro
            kokoro = Kokoro(f'{MODELS}/kokoro-v1.0.onnx', f'{MODELS}/voices-v1.0.bin')
        spoken = u.replace('"', '').replace('[breath]', '').strip()
        for a, b in say:
            spoken = spoken.replace(a, b)
        vname, sp = voices[who]
        if '...' in spoken:
            sp = max(0.82, sp * 0.94)
        samples, sr = kokoro.create(spoken, voice=vname, speed=sp, lang=lang_of(vname))
        assert sr == SR
        samples = np.asarray(samples, dtype=np.float32)
        thr = 0.01 * np.max(np.abs(samples)); nz = np.where(np.abs(samples) > thr)[0]
        if len(nz):
            a = max(0, nz[0] - int(0.02 * SR)); b = min(len(samples), nz[-1] + int(0.06 * SR)); samples = samples[a:b]
        sf.write(p, samples, SR)
        if who in pitch:
            r = pitch[who]; tmp = p + '.tmp.wav'
            subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', p, '-af', f'asetrate={int(SR * r)},aresample={SR},atempo={1 / r:.4f}', tmp], check=True)
            os.replace(tmp, p)
        if idx % 10 == 0:
            print(f'{name}: {idx}/{len(plan)}', flush=True)

    clips = [sf.read(upath(out_dir, u, w), dtype='float32')[0] for (_, _, u, w) in plan]
    nar_rms = [speech_rms(c) for c, pl in zip(clips, plan) if pl[3] == 'nar']
    rn = np.median(nar_rms) if nar_rms else 0.05
    gains = {}
    for w in set(pl[3] for pl in plan):
        rr = [speech_rms(c) for c, pl in zip(clips, plan) if pl[3] == w]
        gains[w] = rn / np.median(rr)
    print(name, 'narrator rms', round(float(rn), 4), 'gains', {k: round(float(v), 2) for k, v in gains.items()}, flush=True)

    pieces, timing, t = [], [], 0.0
    for idx, ((bi, chap, u, who), c) in enumerate(zip(plan, clips)):
        c = c * gains[who]
        if who == 'you':
            c = c * 0.82
        if idx > 0:
            g = chap_gap if chap is not None else (beat_gap if plan[idx - 1][0] != bi else gap)
            if '[breath]' in u or '...' in u:
                b_clip = synth_breath(0.24, float(rn))
                pad = max(0.05, g - 0.24)
                pieces.append(np.zeros(int(pad * SR), np.float32))
                pieces.append(b_clip)
                t += pad + len(b_clip) / SR
            else:
                pieces.append(np.zeros(int(g * SR), np.float32)); t += g
        start = t; pieces.append(c.astype(np.float32)); t += len(c) / SR
        timing.append({'i': idx, 'beat': bi, 'chapter': chap, 'text': u.replace('[breath]', '').strip(), 'who': who, 'start': round(start, 3), 'end': round(t, 3)})
    pieces.append(np.zeros(int(1.2 * SR), np.float32))
    voice = np.concatenate(pieces)
    sf.write(f'{out_dir}/voice.wav', voice, SR)
    json.dump({'duration': len(voice) / SR, 'units': timing}, open(f'{out_dir}/timing.json', 'w', encoding='utf-8'), indent=1)
    rpart = targets.reel_part_num(name)
    if rpart and rpart >= 2:
        b0 = [u for u in timing if u['beat'] == 0]
        rec_dur = (b0[-1]['end'] - b0[0]['start']) if b0 else 0.0
        print(f'{name}: Part {rpart - 1} recap beat duration = {rec_dur:.2f}s (target ~10.0s)', flush=True)
        if rec_dur < 7.0 or rec_dur > 13.5:
            print(f'WARN {name}: Part {rpart - 1} recap is {rec_dur:.1f}s - tune beat 0 words to ~10s (~22-28 words)', flush=True)
    print(name, 'DONE', round(len(voice) / SR, 2), flush=True)
    return kokoro


if __name__ == '__main__':
    arg = sys.argv[1] if len(sys.argv) > 1 else 'long'
    k = None
    for nm in targets.resolve_targets(arg, kind='script'):
        if os.path.exists(f'story/script_{nm}.py'):
            k = run_one(nm, k)
