"""THREE-PART REEL (this story): cut the one vertical retelling into Part 1, 2 and 3 at the sentences whose chapter starts with "Part".
Usage (work folder, after build_shots reel + mix + loud):  python3 tools/reel_parts.py
Writes src/reel_parts.json  {"cuts": [0, c1, c2, N]}  (frame numbers; each part starts on the first shot of its "Part ..." sentence)
and audio/reel/part1_safe.m4a .. part3_safe.m4a: each part's own slice of audio/reel/final.wav, normalised on its own to -14 LUFS with
the decoded peak at or below -1 dBFS (same safety method as tools/safe_audio.py), so every part plays at the same level."""
import json, subprocess, sys, os
import numpy as np
sys.path.insert(0, 'tools'); from cfg import FPS
S = json.load(open('src/shots_reel.json')); T = json.load(open('audio/reel/timing.json'))['units']
starts = [u['i'] for u in T if (u.get('chapter') or '').startswith('Part')]
cuts = [0] + [min(s['s'] for s in S['shots'] if s['u'] == u) for u in starts] + [S['frames']]
json.dump({'cuts': cuts, 'fps': FPS}, open('src/reel_parts.json', 'w'))
print('cuts', cuts, 'lengths s', [round((b - a) / FPS, 2) for a, b in zip(cuts, cuts[1:])])
def run(a): return subprocess.run(a, capture_output=True, text=True)
def lufs(p): r = run(['ffmpeg', '-hide_banner', '-nostats', '-i', p, '-af', 'ebur128=peak=true', '-f', 'null', '-']).stderr; return float(r[r.rindex('I:') + 2:].split('LUFS')[0])
def peak(p):
    raw = subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-i', p, '-f', 'f32le', '-ac', '2', '-ar', '48000', '-'], capture_output=True).stdout
    a = np.frombuffer(raw, dtype=np.float32); return 20 * np.log10(max(1e-9, float(np.abs(a).max())))
for k, (a, b) in enumerate(zip(cuts, cuts[1:]), 1):
    src = f'audio/reel/part{k}.wav'; dst = f'audio/reel/part{k}_safe.m4a'
    run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', 'audio/reel/final.wav', '-ss', f'{a / FPS:.4f}', '-t', f'{(b - a) / FPS:.4f}',
         '-af', 'afade=t=in:d=0.04,areverse,afade=t=in:d=0.25,areverse', src])
    gain, lim_db = 0.0, -2.8
    for it in range(8):
        af = f'volume={gain:.2f}dB,lowpass=f=15500,alimiter=limit={10 ** (lim_db / 20):.3f}:attack=2:release=60:level=false'
        run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', src, '-af', af, '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', dst])
        L, P = lufs(dst), peak(dst)
        if P > -1.0: lim_db -= 0.5; continue
        if abs(L - (-14.0)) <= 0.2: break
        gain += -14.0 - L
    print(f'part {k}: {(b - a) / FPS:.2f}s  {L:.2f} LUFS  peak {P:.2f} dBFS -> {dst}')
    os.remove(src)
