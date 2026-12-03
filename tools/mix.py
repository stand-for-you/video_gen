"""Background music + tiny sfx + mix (memory-safe, chunked). Usage (work folder): python3 tools/mix.py long|reel

THE BED (what the audience actually hears under the narration)
  * a very low drone (tonic / fifth / octave) and faint wind - the floor of the sound
  * a slow minor PAD that swells and falls, so the bed moves instead of sitting still
  * sparse BELL notes from one minor scale, a few seconds apart, each decaying away
  * an optional slow HEARTBEAT pulse (off by default; switch it on for a teaser)
It is mixed about 22 dB under the voice and ducked 65% while anybody is speaking, so it is felt rather than
listened to. Everything is generated in code from a fixed seed: the same on every machine, and no music licence.

YOUR OWN TRACK instead: drop story/music.wav (or .mp3 / .ogg / .flac), or name one in story/music.json.
It is looped to length, faded in and out, ducked the same way, and replaces the synth bed.

SETTINGS - story/music.json, every field optional:
  { "file": "story/music.wav", "db": -22, "duck": 0.65, "key": 55.0, "bells": true, "pulse": false, "wind": true }
  db   = how far under the voice (-30 is almost subliminal, -16 is loud; stay between -30 and -14)
  duck = how much it drops under speech, 0..0.9
  key  = the tonic in Hz for drone, pad and bells (55 = A1, 58.3 = A#1, 61.7 = B1 ...)
Optional story/sfx.json: a list of tiny, quiet, non-musical effects placed from the narration text, e.g.
  [{"match": "It hissed", "kind": "hiss", "at": "end", "db": -28}, {"match": "Thud.", "kind": "thud", "at": "start", "db": -8}]
  kind: rumble | thud | click | hiss ; at: start (just before the line) | end (just after) ; db: level vs the voice (keep -8 .. -30).
Writes audio/<name>/mix.wav (48 kHz stereo, before loudness normalisation)."""
import sys, json, os
sys.path.insert(0, os.path.dirname(__file__))
from cfg import FPS
import numpy as np, soundfile as sf
from scipy.signal import resample_poly, butter, sosfilt, sosfilt_zi
NAME = sys.argv[1]
SR = 48000; CH = SR * 10
v24, _ = sf.read(f'audio/{NAME}/voice.wav', dtype='float32')
v = (resample_poly(v24, 2, 1) * 0.8).astype(np.float32); del v24
# ---- music settings (story/music.json), and a track of your own if there is one
MCFG = json.load(open('story/music.json', encoding='utf-8')) if os.path.exists('story/music.json') else {}
MDB = float(MCFG.get('db', -22)); MDUCK = float(MCFG.get('duck', 0.65)); TONIC = float(MCFG.get('key', 55.0))
BELLS = bool(MCFG.get('bells', True)); PULSE = bool(MCFG.get('pulse', False)); WIND = bool(MCFG.get('wind', True))
MFILE = MCFG.get('file') or next((f for f in ('story/music.wav', 'story/music.mp3', 'story/music.ogg', 'story/music.flac') if os.path.exists(f)), None)
shots = json.load(open(f'src/shots_{NAME}.json')); target = int(round(shots['frames'] / FPS * SR))
if target > len(v): v = np.concatenate([v, np.zeros(target - len(v), np.float32)])
n = len(v); dur = n / SR
tm = json.load(open(f'audio/{NAME}/timing.json'))
# speech mask at 100 Hz, smoothed, then used per chunk by interpolation
MR = 100; m = np.zeros(int(dur * MR) + 2, np.float32)
for u in tm['units']: m[int(u['start'] * MR):int(u['end'] * MR) + 1] = 1
k = 25; m = np.clip(np.convolve(m, np.ones(k) / k, mode='same') * 1.6, 0, 1).astype(np.float32)
def mask_at(a, b): return np.interp(np.arange(a, b) / SR * MR, np.arange(len(m)), m).astype(np.float32)
def rms(x): return float(np.sqrt(np.mean(np.square(x, dtype=np.float64)) + 1e-12))
# voice level over speech only
acc, cnt = 0.0, 0
for a in range(0, n, CH):
    b = min(n, a + CH); mk = mask_at(a, b) > 0.5; seg = v[a:b][mk]
    acc += float(np.sum(np.square(seg, dtype=np.float64))); cnt += len(seg)
vr = np.sqrt(acc / max(1, cnt))
sos = butter(2, [250, 1400], btype='bandpass', fs=SR, output='sos')
rng = np.random.default_rng(3)
zl = sosfilt_zi(sos) * 0; zr = sosfilt_zi(sos) * 0
def music(a, b, zl, zr):
    t = np.arange(a, b, dtype=np.float64) / SR
    dl = np.zeros(b - a); dr = np.zeros(b - a)
    # the drone: tonic, fifth and octave, breathing slowly
    for mul, amp in [(1.0, 1.0), (1.5, 0.45), (2.0, 0.35)]:
        fq = TONIC * mul
        br = 1 + 0.12 * np.sin(2 * np.pi * 0.031 * t + fq)
        dl += amp * br * np.sin(2 * np.pi * fq * t); dr += amp * br * np.sin(2 * np.pi * fq * 1.002 * t + 0.7)
    # THE PAD: the same chord two octaves up with the minor third in it, swelling on a slow cycle so the bed moves.
    # Detuned a couple of cents left against right, which is what makes a pad sound wide instead of flat.
    swell = 0.34 + 0.3 * (0.5 + 0.5 * np.sin(2 * np.pi * 0.0115 * t - 1.2))
    for mul, amp in [(4.0, 0.5), (4.757, 0.34), (6.0, 0.3), (8.0, 0.16)]:   # 1, b3, 5, 8 of a minor triad
        fq = TONIC * mul
        dl += amp * swell * np.sin(2 * np.pi * fq * 0.9985 * t)
        dr += amp * swell * np.sin(2 * np.pi * fq * 1.0015 * t + 1.9)
    wl, zl = sosfilt(sos, rng.standard_normal(b - a), zi=zl); wr, zr = sosfilt(sos, rng.standard_normal(b - a), zi=zr)
    gust = 0.55 + 0.45 * np.sin(2 * np.pi * 0.045 * t) * np.sin(2 * np.pi * 0.013 * t + 1.1)
    if not WIND: gust = gust * 0.0
    return dl, dr, wl * gust, wr * gust, t, zl, zr
# ---- a track of your own, if there is one: looped to length and used instead of the synth bed
USER = None
if MFILE and os.path.exists(MFILE):
    u, usr = sf.read(MFILE, dtype='float32', always_2d=True)
    if usr != SR:
        from math import gcd
        gg = gcd(int(usr), SR); u = resample_poly(u, SR // gg, int(usr) // gg, axis=0).astype(np.float32)
    if u.shape[1] == 1: u = np.repeat(u, 2, axis=1)
    if len(u) < n: u = np.tile(u, (int(np.ceil(n / len(u))), 1))
    USER = u[:n]
    print(f'{NAME}: background music from {MFILE} ({len(u) / SR:.0f}s source, looped to {dur:.0f}s)')

# calibrate drone/wind levels on the first 20 s
dl, dr, wl, wr, _, _, _ = music(0, min(n, SR * 20), zl.copy(), zr.copy())
wscale = (rms(dl) / rms(wl)) * 10 ** (-10 / 20)
mus_rms = rms((dl + dr + (wl + wr) * wscale) / 2)
g = vr * 10 ** (MDB / 20) / mus_rms
ug = (vr * 10 ** (MDB / 20) / (rms(USER[:min(len(USER), SR * 20)]) + 1e-9)) if USER is not None else 1.0
# ---- tiny sfx, placed from the narration timing (all low and short; nothing musical)
sfx = np.zeros(n, np.float32); rs = np.random.default_rng(9)
def add(t, x, gain_db):
    a = int(t * SR); b = min(n, a + len(x))
    if 0 <= a < n: sfx[a:b] += (x[:b - a] * vr * 10 ** (gain_db / 20)).astype(np.float32)
def norm(x): return x / (np.sqrt(np.mean(x.astype(np.float64) ** 2)) + 1e-9)
def rumble(sec=5.0):
    m_ = int(sec * SR); tt = np.arange(m_) / SR
    x = sosfilt(butter(2, 160, 'lowpass', fs=SR, output='sos'), rs.standard_normal(m_))
    env = np.minimum(1, tt / 0.35) * np.exp(-tt / 1.6) * (1 + 0.5 * np.sin(2 * np.pi * 1.3 * tt))
    return norm(x * env).astype(np.float32)
def thud():
    m_ = int(0.6 * SR); tt = np.arange(m_) / SR
    x = np.sin(2 * np.pi * (70 - 30 * tt) * tt) * np.exp(-tt / 0.12) + 0.3 * sosfilt(butter(2, 300, 'lowpass', fs=SR, output='sos'), rs.standard_normal(m_)) * np.exp(-tt / 0.05)
    return norm(x).astype(np.float32)
def click():
    m_ = int(0.09 * SR); tt = np.arange(m_) / SR
    x = sosfilt(butter(2, [700, 2200], 'bandpass', fs=SR, output='sos'), rs.standard_normal(m_)) * np.exp(-tt / 0.015)
    return norm(x).astype(np.float32)
def hiss(sec=1.4):
    m_ = int(sec * SR); tt = np.arange(m_) / SR
    x = sosfilt(butter(2, [2500, 7000], 'bandpass', fs=SR, output='sos'), rs.standard_normal(m_))
    env = np.minimum(1, tt / 0.08) * np.exp(-tt / 0.5)
    return norm(x * env).astype(np.float32)
KINDS = {'rumble': rumble, 'thud': thud, 'click': click, 'hiss': hiss}

# ---- THE BELLS. One natural-minor scale over the tonic, struck a few seconds apart, each note decaying away. They are
# the only part of the bed with actual notes in it, which is what makes it read as music rather than as hum.
# Pre-rendered onto their own track because they are sparse; they get ducked with the rest of the music.
bell_trk = np.zeros(n, np.float32)
if BELLS:
    rb = np.random.default_rng(17)
    SCALE = [0, 2, 3, 5, 7, 8, 10]                        # natural minor, in semitones
    NOTES = [TONIC * 8 * (2 ** (k / 12)) for k in SCALE]  # three octaves above the drone: bell register
    tb = 1.5
    while tb < dur - 0.5:
        f0 = NOTES[int(rb.integers(0, len(NOTES)))]
        length = min(3.4, dur - tb)
        mm = int(length * SR); tt = np.arange(mm) / SR
        env = np.exp(-tt / 1.05) * np.minimum(1, tt / 0.012)
        x = (np.sin(2 * np.pi * f0 * tt) + 0.42 * np.sin(2 * np.pi * f0 * 2.76 * tt) * np.exp(-tt / 0.3)
             + 0.2 * np.sin(2 * np.pi * f0 * 5.4 * tt) * np.exp(-tt / 0.12))
        a = int(tb * SR); b = min(n, a + mm)
        bell_trk[a:b] += (x[:b - a] * env[:b - a] * 0.5).astype(np.float32)
        tb += 4.5 + float(rb.random()) * 4.5              # one note every 4.5 - 9 s
# ---- THE HEARTBEAT. Off unless asked for: a slow double thump, for a teaser that needs a pulse under it.
if PULSE:
    tb = 2.0
    while tb < dur - 1.0:
        for off, amp in ((0.0, 1.0), (0.32, 0.6)):
            mm = int(0.42 * SR); tt = np.arange(mm) / SR
            x = np.sin(2 * np.pi * (58 - 24 * tt) * tt) * np.exp(-tt / 0.1) * amp
            a = int((tb + off) * SR); b = min(n, a + mm)
            if a < n: bell_trk[a:b] += (x[:b - a] * 0.55).astype(np.float32)
        tb += 1.9
import os
rules = json.load(open('story/sfx.json')) if os.path.exists('story/sfx.json') else []
for u in tm['units']:
    for r in rules:
        if r['match'] in u['text']:
            t0 = u['end'] + 0.05 if r.get('at', 'start') == 'end' else max(0, u['start'] - 0.3)
            add(t0, KINDS[r['kind']](), float(r.get('db', -24)))
out = sf.SoundFile(f'audio/{NAME}/mix.wav', 'w', SR, 2, 'PCM_16')
peak = 0.0; su, sn, gu, gn = 0.0, 0, 0.0, 0
for a in range(0, n, CH):
    b = min(n, a + CH)
    dl, dr, wl, wr, t, zl, zr = music(a, b, zl, zr)
    mk = mask_at(a, b); duck = 1 - MDUCK * mk
    fade = np.minimum(1, np.minimum(t / 2.0, (dur - t) / 2.0))
    if USER is not None:
        ml = USER[a:b, 0] * ug * duck * fade; mr = USER[a:b, 1] * ug * duck * fade
    else:
        ml = (dl + wl * wscale + bell_trk[a:b]) * g * duck * fade
        mr = (dr + wr * wscale + bell_trk[a:b]) * g * duck * fade
    mm = (ml + mr) / 2; s1 = mk > 0.5; s0 = mk < 0.1
    su += float(np.sum(mm[s1] ** 2)); sn += int(s1.sum()); gu += float(np.sum(mm[s0] ** 2)); gn += int(s0.sum())
    blk = np.stack([v[a:b] + ml + sfx[a:b], v[a:b] + mr + sfx[a:b]], 1).astype(np.float32)
    peak = max(peak, float(np.max(np.abs(blk)))); out.write(np.clip(blk, -0.99, 0.99))
out.close()
db = lambda x: 20 * np.log10(max(x, 1e-9))
print(f'{NAME}: {dur:.1f}s voice(speech) {db(vr):.1f} dBFS | music under speech {db(np.sqrt(su / max(1, sn))):.1f} dBFS ({db(np.sqrt(su / max(1, sn))) - db(vr):.1f} dB vs voice) | music in gaps {db(np.sqrt(gu / max(1, gn))):.1f} dBFS | peak {peak:.2f}')
