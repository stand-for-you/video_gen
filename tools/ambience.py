"""SCENE AMBIENCE AND SCARES - the sound the PLACE makes, and the sound the FRIGHT makes.

tools/mix.py lays a music bed under the whole video. That bed is deliberately the same all the way
through, because music that changes every few seconds is exhausting. This module is everything that
DOES change with the scene.

THREE THINGS IT MAKES
  1. A MOOD BED per shot - wind, room tone, a low sub, a high shimmer, a heartbeat - mixed to
     whatever the scene's mood asks for, and cross-faded between shots so it never cuts.
  2. A STING on each monster-intro beat - the reveal in src/k3/Intro.tsx has seven named beats, and
     each one gets the sound that belongs to it (a swell as it unfolds, an impact on the lunge).
  3. SCARE CUES anywhere you ask for them - a jumpscare, a knock, a door, a whisper, a scream, a sub
     drop. Every cue is generated from code, so there is no sound library to ship or licence.

THE HUSH IS THE SCARE (read this before touching the levels)
A loud noise on its own is not frightening, it is annoying. What makes a jumpscare work is the
SILENCE in front of it: the bed drops almost away for about half a second, the ear leans in, and
then the hit lands into a gap. So every cue carries a `hush` - how long the bed gets pulled down
before it fires - and this module returns a GATE CURVE that tools/mix.py applies to the music and to
the ambience, but never to the voice. A cue with no hush is a texture; a cue with a hush is a scare.

WHERE THE MOOD COMES FROM
Each scene in story/scenes_*.py can carry `mood='dread'`. Anything without one is 'unease', the
channel's resting state - a horror video is never truly calm. A shot whose `v` carries a monster-intro
`beat` is lifted to at least 'dread' automatically, because that is what is happening on screen.

    MOODS: calm < unease < dread < terror

WHERE THE SCARES COME FROM - two places, both optional
  1. A SHOT asks for one, in story/scenes_*.py:   v={'scare': 'jumpscare'}
     and optionally  v={'scare': 'knock', 'scareAt': 1.2, 'scareDb': -12}   (seconds into the shot)
  2. story/scares.json, by clock time - for a scare that belongs to a line rather than to a shot:
     [ {"at": 61.5, "cue": "jumpscare"}, {"at": 92.0, "cue": "whisper", "db": -24} ]
A third way exists for scares tied to the WORDS: story/sfx.json in tools/mix.py matches narration
text and can fire any cue named here.

RULES OF THUMB (they are in the mix log, so they can be checked after a render)
  * NOT MORE THAN ONE SHOCK EVERY 90 SECONDS, and four in a video at most. A video that keeps
    banging stops being frightening after the second bang - the audience learns the pattern. The
    small cues (a door, a whisper, footsteps) are not rationed; they need 3 s of elbow room.
  * The last 10 seconds get nothing: the closing question has to be heard.
  * `silence` is a cue. A hush with nothing at the end of it is the cheapest scare there is, and
    sometimes the best one.

Override any of it in story/ambience.json (every field optional):
    { "db": -20, "duck": 0.4, "moods": { "dread": { "wind": 1.4, "heart": 0.5 } },
      "stings": { "lunge": -4 }, "cues": { "jumpscare": -4 }, "hush": 1.0, "maxJumps": 4 }
      hush      scales every cue's pre-silence (0 switches the hush off entirely)
      maxJumps  how many jumpscares are allowed in one video before the extras are dropped

EVERYTHING IS GENERATED FROM A FIXED SEED, so a re-render sounds identical and there is no library
of sound files to licence or ship.
"""
from __future__ import annotations
import json
import os

import numpy as np
from scipy.signal import butter, sosfilt

# layer gains per mood. 0 = silent. These are relative; the whole bed is levelled against the voice later.
MOODS = {
    'calm':   {'wind': 0.35, 'room': 0.5, 'sub': 0.25, 'shimmer': 0.0, 'heart': 0.0},
    'unease': {'wind': 0.7,  'room': 0.6, 'sub': 0.5,  'shimmer': 0.15, 'heart': 0.0},
    'dread':  {'wind': 1.0,  'room': 0.5, 'sub': 0.9,  'shimmer': 0.35, 'heart': 0.25},
    'terror': {'wind': 1.3,  'room': 0.4, 'sub': 1.2,  'shimmer': 0.7,  'heart': 0.7},
}
ORDER = ['calm', 'unease', 'dread', 'terror']
# the monster-intro beats (src/k3/Intro.tsx) and the mood each one forces
BEAT_MOOD = {'dark': 'dread', 'wrong': 'dread', 'loom': 'terror', 'over': 'terror',
             'sockets': 'terror', 'scale': 'dread', 'lunge': 'terror'}
# how loud each beat's sting is, in dB against the voice
BEAT_STING = {'dark': -30, 'wrong': -26, 'loom': -20, 'over': -24, 'sockets': -26, 'scale': -22, 'lunge': -12}
# the hush in front of each beat's sting, in seconds (the lunge is the one that needs the gap)
BEAT_HUSH = {'dark': 0.0, 'wrong': 0.15, 'loom': 0.0, 'over': 0.2, 'sockets': 0.25, 'scale': 0.0, 'lunge': 0.5}

# ---- SPACING LAW. A jumpscare works once; four of them in a minute is comedy.
# The law separates the two kinds of cue. A SHOCK (jumpscare, stab, hit, scream) is rationed hard. A
# small cue (a door, a whisper, footsteps) is texture - it only needs enough room not to collide with
# the one before it.
MIN_CUE_GAP = 3.0        # seconds between any two cues at all
MIN_BIG_GAP = 90.0       # seconds between two shocks
TAIL_QUIET = 10.0        # the last N seconds of a video get no scare at all
MAX_JUMPS = 4            # shocks allowed in one video

HUSH_FLOOR = 0.08        # how far the bed drops in a hush (0 = total silence; a little air is better)


def _sos(lo, hi, sr):
    if lo and hi:
        return butter(2, [lo, hi], btype='bandpass', fs=sr, output='sos')
    return butter(2, hi or lo, btype='lowpass' if hi else 'highpass', fs=sr, output='sos')


def _norm(x):
    return x / (np.sqrt(np.mean(np.square(x, dtype=np.float64))) + 1e-9)


def _smooth(x, win):
    """A box moving average, in O(n), with the edges held rather than faded to zero.

    This has to be a prefix sum. np.convolve with a 0.9 s kernel at 48 kHz is a 43,000-tap filter:
    it costs about 80 SECONDS per lane for a 150 s video, and there are five lanes and two videos.
    """
    if win <= 1:
        return x.astype(np.float32)
    n = len(x)
    half = win // 2
    pad = np.concatenate([np.full(half, x[0], np.float64), x.astype(np.float64),
                          np.full(win - half, x[-1], np.float64)])
    c = np.concatenate([[0.0], np.cumsum(pad)])
    return ((c[win:win + n] - c[:n]) / win).astype(np.float32)


def layers(n: int, sr: int, seed: int = 11):
    """The five ambience layers, each the full length of the video, each already normalised."""
    r = np.random.default_rng(seed)
    t = np.arange(n, dtype=np.float64) / sr
    out = {}
    # WIND: band-passed noise that gusts on two slow cycles. The oldest horror sound there is.
    w = sosfilt(_sos(260, 1500, sr), r.standard_normal(n))
    gust = 0.45 + 0.55 * (0.5 + 0.5 * np.sin(2 * np.pi * 0.047 * t)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.0131 * t + 1.1))
    out['wind'] = _norm(w * gust).astype(np.float32)
    # ROOM TONE: the quiet hiss of an indoor space. Without it a room sounds like a vacuum.
    out['room'] = _norm(sosfilt(_sos(None, 900, sr), r.standard_normal(n))).astype(np.float32)
    # SUB: a slow low swell under everything. Felt more than heard.
    sub = np.sin(2 * np.pi * 41.0 * t) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.023 * t))
    out['sub'] = _norm(sub + 0.4 * np.sin(2 * np.pi * 27.5 * t + 0.6)).astype(np.float32)
    # SHIMMER: thin high air that makes the back of the neck prickle. Keep it very quiet.
    sh = sosfilt(_sos(3200, 9000, sr), r.standard_normal(n))
    out['shimmer'] = _norm(sh * (0.3 + 0.7 * (0.5 + 0.5 * np.sin(2 * np.pi * 0.0317 * t + 2.0)))).astype(np.float32)
    # HEART: a slow double thump. Only in the frightened moods.
    hb = np.zeros(n, np.float32)
    step = int(sr * 1.25)
    beat_len = int(sr * 0.4)
    tt = np.arange(beat_len) / sr
    one = (np.sin(2 * np.pi * (56 - 22 * tt) * tt) * np.exp(-tt / 0.1)).astype(np.float32)
    for a in range(int(sr * 0.5), n - beat_len, step):
        hb[a:a + beat_len] += one
        b = a + int(sr * 0.33)
        if b + beat_len < n:
            hb[b:b + beat_len] += one * 0.55
    out['heart'] = _norm(hb).astype(np.float32)
    return out


def mood_curve(n: int, sr: int, shots: list, fps: float, cfg: dict):
    """A gain curve per layer, following the mood of each shot and cross-faded between them."""
    names = list(MOODS['unease'].keys())
    table = {k: dict(MOODS[k]) for k in MOODS}
    for k, over in (cfg.get('moods') or {}).items():
        table.setdefault(k, dict(MOODS['unease'])).update(over)
    # start from the resting mood, then write each shot's mood over its own frames
    idx = np.zeros(n, np.float32)
    lanes = {k: np.full(n, table['unease'][k], np.float32) for k in names}
    for sh in shots:
        v = sh.get('v') or {}
        m = v.get('mood')
        if not m and v.get('beat'):
            m = BEAT_MOOD.get(str(v['beat']), 'dread')
        if not m:
            m = 'unease'
        if m not in table:
            m = 'unease'
        a = int(sh['s'] / fps * sr)
        b = min(n, int(sh['e'] / fps * sr))
        if b <= a:
            continue
        for k in names:
            lanes[k][a:b] = table[m][k]
        idx[a:b] = ORDER.index(m) if m in ORDER else 1
    # SMOOTH: a mood change must arrive over about a second, never on a frame boundary
    win = max(1, int(sr * 0.9))
    for k in names:
        lanes[k] = _smooth(lanes[k], win)
    return lanes, idx


# ================================================================ THE CUE LIBRARY
# Every cue is a function of (sr, rng) returning a normalised mono float32 array. They are written as
# SHAPES, not as recordings of one particular door: a rise, a hit, a fall, a repeat. That is what
# makes them reusable in the next story (policy 1E) - change the numbers, keep the shape.

def _riser(sr, rng, sec=2.2, top=1.0):
    """Noise and a tone climbing together. The sound of something about to happen."""
    m = int(sec * sr); tt = np.arange(m) / sr
    x = sosfilt(_sos(200, 4000, sr), rng.standard_normal(m))
    climb = np.linspace(0.25, 1.0, m) ** 1.6
    tone = np.sin(2 * np.pi * np.cumsum(np.linspace(110, 110 + 520 * top, m)) / sr) * 0.45
    env = (tt / sec) ** 2.2
    return _norm((x * climb + tone * climb) * env).astype(np.float32)


def _cluster(sr, rng, sec=0.75, f0=320.0):
    """A dissonant stack struck at once and choked - the horror string stab, made of sines."""
    m = int(sec * sr); tt = np.arange(m) / sr
    x = np.zeros(m)
    for mul, amp in ((1.0, 1.0), (1.0595, 0.8), (1.414, 0.6), (2.0, 0.45), (2.378, 0.3)):
        x += amp * np.sin(2 * np.pi * f0 * mul * tt + rng.random() * 6.28)
    bite = sosfilt(_sos(1200, 7000, sr), rng.standard_normal(m)) * np.exp(-tt / 0.03)
    env = np.minimum(1, tt / 0.004) * np.exp(-tt / (sec * 0.3))
    return _norm((x + 0.5 * bite) * env).astype(np.float32)


def _impact(sr, rng, sec=0.9):
    """The hit: a falling boom with a crack on the front of it."""
    m = int(sec * sr); tt = np.arange(m) / sr
    boom = np.sin(2 * np.pi * (72 - 46 * tt) * tt) * np.exp(-tt / 0.16)
    crack = sosfilt(_sos(400, 5000, sr), rng.standard_normal(m)) * np.exp(-tt / 0.045)
    return _norm(boom + 0.5 * crack).astype(np.float32)


def _drop(sr, rng, sec=1.8):
    """A sub falling out from under the picture. Felt in the chest, not heard."""
    m = int(sec * sr); tt = np.arange(m) / sr
    f = np.linspace(64, 26, m)
    x = np.sin(2 * np.pi * np.cumsum(f) / sr) * np.minimum(1, tt / 0.03) * np.exp(-tt / (sec * 0.5))
    return _norm(x).astype(np.float32)


def _jumpscare(sr, rng):
    """THE FULL SCARE: a short rise, a stab, a hit and a sub drop, landing together.
    Use it four times in a video at most - see MIN_BIG_GAP."""
    rise = _riser(sr, rng, 0.75)
    hit = _cluster(sr, rng, 1.2, 300.0)
    imp = _impact(sr, rng)
    sub = _drop(sr, rng, 2.0)
    n = len(rise) + max(len(hit), len(imp), len(sub))
    x = np.zeros(n)
    x[:len(rise)] += rise * 0.5
    a = len(rise)
    x[a:a + len(hit)] += hit
    x[a:a + len(imp)] += imp * 0.9
    x[a:a + len(sub)] += sub * 0.8
    return _norm(x).astype(np.float32)


def _knock(sr, rng, times=3, gap=0.42):
    """Knuckles on wood, spaced. Three is the number that reads as deliberate."""
    one = _impact(sr, rng, 0.35)
    one = sosfilt(_sos(90, 900, sr), one)
    n = int((times - 1) * gap * sr) + len(one)
    x = np.zeros(n)
    for i in range(times):
        a = int(i * gap * sr)
        x[a:a + len(one)] += one * (1.0 - 0.12 * i)
    return _norm(x).astype(np.float32)


def _creak(sr, rng, sec=0.8):
    """A hinge: a rough tone that wavers. A door, a floorboard, a bed frame."""
    m = int(sec * sr); tt = np.arange(m) / sr
    f = 230 + 90 * np.sin(2 * np.pi * 2.3 * tt)
    x = np.sign(np.sin(2 * np.pi * f * tt)) * np.exp(-tt / 0.3)
    return _norm(sosfilt(_sos(180, 1400, sr), x)).astype(np.float32)


def _breath(sr, rng, sec=1.5):
    """One slow breath, too close to the microphone."""
    m = int(sec * sr); tt = np.arange(m) / sr
    x = sosfilt(_sos(500, 2400, sr), rng.standard_normal(m))
    env = np.sin(np.pi * np.clip(tt / sec, 0, 1)) ** 2
    return _norm(x * env).astype(np.float32)


def _whisper(sr, rng, sec=1.9):
    """Speech with the voice taken out: the band a whisper lives in, shaped like syllables."""
    m = int(sec * sr); tt = np.arange(m) / sr
    x = sosfilt(_sos(1400, 5200, sr), rng.standard_normal(m))
    syl = 0.25 + 0.75 * np.clip(np.sin(2 * np.pi * 4.3 * tt + 0.6 * np.sin(2 * np.pi * 1.1 * tt)), 0, 1)
    env = np.minimum(1, tt / 0.2) * np.minimum(1, (sec - tt) / 0.4)
    return _norm(x * syl * env).astype(np.float32)


def _footstep(sr, rng, times=4, gap=0.72):
    """Slow footfalls, each with a scuff. Slow is frightening; fast is a chase."""
    n = int((times - 1) * gap * sr) + int(0.4 * sr)
    x = np.zeros(n)
    for i in range(times):
        m = int(0.4 * sr); tt = np.arange(m) / sr
        thud = np.sin(2 * np.pi * (85 - 40 * tt) * tt) * np.exp(-tt / 0.05)
        scuff = sosfilt(_sos(900, 3800, sr), rng.standard_normal(m)) * np.exp(-tt / 0.03) * 0.35
        a = int(i * gap * sr)
        x[a:a + m] += (thud + scuff) * (0.8 + 0.2 * rng.random())
    return _norm(x).astype(np.float32)


def _scream(sr, rng, sec=1.3):
    """A scream heard through a wall: a formant sweep, bandlimited, no words in it."""
    m = int(sec * sr); tt = np.arange(m) / sr
    f0 = 420 + 260 * np.sin(np.pi * tt / sec) + 40 * np.sin(2 * np.pi * 7.0 * tt)
    x = np.zeros(m)
    for mul, amp in ((1.0, 1.0), (2.0, 0.55), (3.0, 0.3), (4.0, 0.15)):
        x += amp * np.sin(2 * np.pi * np.cumsum(f0 * mul) / sr)
    x += 0.3 * sosfilt(_sos(2000, 6000, sr), rng.standard_normal(m))
    env = np.minimum(1, tt / 0.06) * np.exp(-np.maximum(0, tt - sec * 0.5) / 0.3)
    return _norm(sosfilt(_sos(300, 3400, sr), x * env)).astype(np.float32)


def _glass(sr, rng, sec=1.1):
    """Something breaking: a burst of high shards over a short body."""
    m = int(sec * sr); tt = np.arange(m) / sr
    x = sosfilt(_sos(2500, 11000, sr), rng.standard_normal(m)) * np.exp(-tt / 0.18)
    for _ in range(14):
        a = int(rng.random() * 0.35 * m)
        f = 2600 + rng.random() * 5200
        mm = int(0.09 * sr); t2 = np.arange(mm) / sr
        if a + mm < m:
            x[a:a + mm] += 0.4 * np.sin(2 * np.pi * f * t2) * np.exp(-t2 / 0.025)
    body = np.sin(2 * np.pi * (180 - 90 * tt) * tt) * np.exp(-tt / 0.07) * 0.5
    return _norm(x + body).astype(np.float32)


def _metal(sr, rng, sec=1.4):
    """A scrape: metal dragged across stone. Long, ugly, and nothing to do with music."""
    m = int(sec * sr); tt = np.arange(m) / sr
    x = sosfilt(_sos(700, 6000, sr), rng.standard_normal(m))
    grind = 0.4 + 0.6 * np.abs(np.sin(2 * np.pi * 23.0 * tt + 0.8 * np.sin(2 * np.pi * 3.1 * tt)))
    env = np.minimum(1, tt / 0.1) * np.minimum(1, (sec - tt) / 0.25)
    return _norm(x * grind * env).astype(np.float32)


def _bellhit(sr, rng, sec=3.0, f0=196.0):
    """One struck bell, low, left to decay. For a reveal rather than a shock."""
    m = int(sec * sr); tt = np.arange(m) / sr
    x = (np.sin(2 * np.pi * f0 * tt)
         + 0.45 * np.sin(2 * np.pi * f0 * 2.76 * tt) * np.exp(-tt / 0.35)
         + 0.2 * np.sin(2 * np.pi * f0 * 5.4 * tt) * np.exp(-tt / 0.12))
    return _norm(x * np.exp(-tt / 1.1) * np.minimum(1, tt / 0.01)).astype(np.float32)


def _silence(sr, rng):
    """No sound at all - the hush IS the cue. The cheapest scare there is."""
    return np.zeros(int(0.02 * sr), np.float32)


# name -> (builder, default dB against the voice, hush in seconds, is it a 'big' scare)
CUES = {
    'jumpscare': (_jumpscare, -6, 0.55, True),
    'stab':      (_cluster, -12, 0.18, True),
    'hit':       (_impact, -12, 0.12, True),
    'drop':      (_drop, -10, 0.0, False),
    'riser':     (_riser, -18, 0.0, False),
    'knock':     (_knock, -16, 0.30, False),
    'door':      (_creak, -20, 0.15, False),
    'breath':    (_breath, -20, 0.20, False),
    'whisper':   (_whisper, -22, 0.25, False),
    'footstep':  (_footstep, -22, 0.0, False),
    'scream':    (_scream, -14, 0.35, True),
    'glass':     (_glass, -16, 0.10, False),
    'metal':     (_metal, -20, 0.0, False),
    'bell':      (_bellhit, -16, 0.25, False),
    'silence':   (_silence, -60, 0.9, False),
}


def cue(name: str, sr: int, rng=None):
    """One cue by name, as a normalised mono float32 array. Used by tools/mix.py too."""
    if name not in CUES:
        raise KeyError('no such scare cue %r. There are: %s' % (name, ', '.join(sorted(CUES))))
    return CUES[name][0](sr, rng if rng is not None else np.random.default_rng(31))


def cue_names() -> list:
    return sorted(CUES)


def _collect(shots: list, fps: float, cfg: dict, dur: float):
    """Every scare asked for, from the shots and from story/scares.json, as (seconds, cue, db)."""
    want = []
    for sh in shots:
        v = sh.get('v') or {}
        name = v.get('scare')
        if not name:
            continue
        at = sh['s'] / fps + float(v.get('scareAt', 0.0))
        want.append((at, str(name), v.get('scareDb')))
    if os.path.exists('story/scares.json'):
        for r in json.load(open('story/scares.json', encoding='utf-8')):
            want.append((float(r['at']), str(r.get('cue', 'jumpscare')), r.get('db')))
    want.sort(key=lambda x: x[0])
    # THE SPACING LAW, applied here rather than trusted to whoever wrote the scene file
    kept, dropped = [], []
    last_any, last_big, bigs = -1e9, -1e9, 0
    max_big = int(cfg.get('maxJumps', MAX_JUMPS))
    for at, name, db in want:
        if name not in CUES:
            dropped.append((at, name, 'not a cue'))
            continue
        big = CUES[name][3]
        if at >= dur - TAIL_QUIET:
            dropped.append((at, name, 'in the last %.0fs - the ending has to be heard' % TAIL_QUIET))
            continue
        if at - last_any < MIN_CUE_GAP:
            dropped.append((at, name, 'within %.0fs of the cue before it' % MIN_CUE_GAP))
            continue
        if big and at - last_big < MIN_BIG_GAP:
            dropped.append((at, name, 'within %.0fs of the last shock' % MIN_BIG_GAP))
            continue
        if big and bigs >= max_big:
            dropped.append((at, name, 'over the %d-shock limit for one video' % max_big))
            continue
        kept.append((at, name, db))
        last_any = at
        if big:
            last_big = at
            bigs += 1
    return kept, dropped


def _hush(gate, sr, at, sec, n):
    """Pull the bed down before `at` and let it back up after. This is the scare, not the bang."""
    if sec <= 0:
        return
    a = max(0, int((at - sec) * sr))
    b = min(n, int(at * sr))
    if b <= a:
        return
    ramp = min(b - a, max(1, int(0.12 * sr)))
    down = np.concatenate([np.linspace(1.0, HUSH_FLOOR, ramp), np.full(b - a - ramp, HUSH_FLOOR)])
    gate[a:b] = np.minimum(gate[a:b], down.astype(np.float32))
    # back up over half a second, from under the hit so the recovery is never heard on its own
    c = min(n, b + int(0.5 * sr))
    if c > b:
        gate[b:c] = np.minimum(gate[b:c], np.linspace(HUSH_FLOOR, 1.0, c - b).astype(np.float32))


def stings(n: int, sr: int, shots: list, fps: float, cfg: dict, vr: float, gate=None, seed: int = 23):
    """One-shot sounds on the monster-intro beats. Returns the track and a list of (seconds, beat)."""
    r = np.random.default_rng(seed)
    trk = np.zeros(n, np.float32)
    placed = []
    gains = dict(BEAT_STING)
    gains.update({k: float(v) for k, v in (cfg.get('stings') or {}).items()})
    hush_scale = float(cfg.get('hush', 1.0))
    MAKE = {'dark': lambda: _riser(sr, r, 2.2), 'wrong': lambda: _creak(sr, r),
            'loom': lambda: _riser(sr, r, 3.0), 'over': lambda: _breath(sr, r),
            'sockets': lambda: _riser(sr, r, 1.6, 0.3)[::-1].copy(), 'scale': lambda: _riser(sr, r, 2.0),
            'lunge': lambda: _impact(sr, r)}
    seen = set()
    for sh in shots:
        beat = (sh.get('v') or {}).get('beat')
        if not beat or beat not in MAKE:
            continue
        a = int(sh['s'] / fps * sr)
        if a in seen:
            continue
        seen.add(a)
        x = MAKE[beat]()
        g = vr * 10 ** (gains.get(beat, -24) / 20)
        b = min(n, a + len(x))
        trk[a:b] += (x[:b - a] * g).astype(np.float32)
        if gate is not None:
            _hush(gate, sr, a / sr, BEAT_HUSH.get(beat, 0.0) * hush_scale, n)
        placed.append((a / sr, beat))
    return trk, placed


def scares(n: int, sr: int, shots: list, fps: float, cfg: dict, vr: float, gate, seed: int = 41):
    """The scare cues, and the hush in front of each. Returns the track and what was placed/dropped."""
    r = np.random.default_rng(seed)
    trk = np.zeros(n, np.float32)
    gains = {k: float(v) for k, v in (cfg.get('cues') or {}).items()}
    hush_scale = float(cfg.get('hush', 1.0))
    kept, dropped = _collect(shots, fps, cfg, n / sr)
    placed = []
    for at, name, db in kept:
        fn, d_db, hush, _big = CUES[name]
        x = fn(sr, r)
        g = vr * 10 ** (float(db if db is not None else gains.get(name, d_db)) / 20)
        a = int(at * sr); b = min(n, a + len(x))
        if a < n:
            trk[a:b] += (x[:b - a] * g).astype(np.float32)
        _hush(gate, sr, at, hush * hush_scale, n)
        placed.append((at, name))
    return trk, placed, dropped


def build(name: str, n: int, sr: int, fps: float, vr: float):
    """The finished scene sound. Returns (bed, report).

    bed            the mood layers only - tools/mix.py ducks this under the voice AND gates it
    report['hits'] the stings and scare cues - NEVER ducked and NEVER gated: a scare that gets
                   quieter because somebody is talking is not a scare
    report['gate'] the hush curve to apply to the music bed and to this bed, 1.0 = untouched
    """
    cfg = json.load(open('story/ambience.json', encoding='utf-8')) if os.path.exists('story/ambience.json') else {}
    shots_p = 'src/shots_%s.json' % name
    shots = json.load(open(shots_p, encoding='utf-8'))['shots'] if os.path.exists(shots_p) else []
    L = layers(n, sr)
    lanes, idx = mood_curve(n, sr, shots, fps, cfg)
    amb = np.zeros(n, np.float32)
    for k, sig in L.items():
        amb += sig * lanes[k]
    amb = _norm(amb).astype(np.float32) * (vr * 10 ** (float(cfg.get('db', -20)) / 20))
    gate = np.ones(n, np.float32)
    st, placed = stings(n, sr, shots, fps, cfg, vr, gate)
    sc, scared, dropped = scares(n, sr, shots, fps, cfg, vr, gate)
    counts = {m: int(np.sum(np.round(idx) == i)) / sr for i, m in enumerate(ORDER)}
    return amb, {'moods': counts, 'stings': placed, 'scares': scared, 'dropped': dropped,
                 'hits': st + sc, 'gate': gate, 'duck': float(cfg.get('duck', 0.4))}


if __name__ == '__main__':
    # A quick look at the library: python3 tools/ambience.py
    print('scare cues (name, dB under the voice, hush in seconds, counts as a jumpscare):')
    for k in cue_names():
        fn, db, hush, big = CUES[k]
        print('  %-10s %4d dB   hush %.2fs  %s' % (k, db, hush, 'JUMPSCARE' if big else ''))
    print('\nat most %d shocks per video, %.0fs apart; any two cues %.0fs apart; nothing in the last %.0fs'
          % (MAX_JUMPS, MIN_BIG_GAP, MIN_CUE_GAP, TAIL_QUIET))
