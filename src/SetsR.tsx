import React from 'react';
import { Set3, SetP } from './Stage3';
import { CamSpec } from './k3/Cam';
import { V3, ss } from './k3/core';
import { PlatScene, WaitScene, LabScene, HallScene, StreetScene, StairScene, GateScene, RideScene, HomeScene, MindScene } from './MetroScenes';
import ST from './story.json';
// ===== STORY SLOT: REEL sets (1080x1920), "If You're Armed and at the Glenmont Metro", kit v. Composed again for the tall frame:
// every set has its OWN vertical cameras (taller field of view, subject high in the frame, room for the captions below).
// Nothing here imports the 16:9 sets; only the kit's places and people are shared.
const FR: Record<string, number> = { wide: 1, waist: 0.7, bust: 0.5, close: 0.38, detail: 0.3 };
const fr = (v: any) => FR[v?.fr as string] ?? 1;
type Ang = [V3, V3, Partial<CamSpec>?];
const C = (p: V3, l: V3, v: any, o: Partial<CamSpec> = {}): CamSpec => { const k = fr(v); return { p: [l[0] + (p[0] - l[0]) * k, l[1] + (p[1] - l[1]) * k, l[2] + (p[2] - l[2]) * k], l, fov: 58, move: 'push', amt: 0.24, dir: v?.dir ?? 1, breath: 1, ...o, ...(v?.cm ? { move: v.cm } : {}) }; };
type Scene = React.FC<{ t: number; v: any }>;
const mk = (Sc: Scene, base: any, angs: Ang[]): Set3 => {
  const S: Set3 = ({ t, v }: SetP) => <Sc t={t} v={{ ...base, ...(v || {}) }} />;
  const f = (v: any) => { const g = angs[(v?.a ?? 0) % angs.length]; return C(g[0], g[1], v, g[2] || {}); };
  S.cam = f; S.camR = f; return S;
};
const TR: Partial<CamSpec> = { move: 'crane', amt: 0.25 };
export const runder = mk(PlatScene, { noah: 'under' }, [[[1.0, 0.55, -1.0], [0, 0.25, -2.85]], [[0.2, 2.2, -1.2], [0, 0.2, -2.9], { fov: 54 }], [[-1.3, 0.4, -1.8], [0.3, 0.3, -2.85], { fov: 52, ...TR }], [[2.2, 1.1, -1.6], [0, 0.3, -2.85], { fov: 50 }]]);
export const rplat = mk(PlatScene, { noah: 'stand' }, [[[0.4, 1.6, 3.4], [-0.6, 1.6, -1.6], { fov: 64 }], [[-3.2, 1.3, 0.4], [-0.8, 1.5, -1.3], { fov: 60, ...TR }], [[2.0, 3.2, 1.6], [-0.8, 1.0, -1.6], { fov: 62 }], [[-1.6, 0.6, 0.6], [-0.8, 1.6, -1.2], { fov: 58 }]]);
export const rbench = mk(PlatScene, { noah: 'bench' }, [[[0.2, 1.4, -0.6], [0, 1.0, -2.75]], [[1.4, 0.9, -1.6], [0, 1.1, -2.8], { fov: 54 }], [[-1.2, 2.0, -1.0], [0, 0.8, -2.8], { fov: 56, ...TR }], [[0.6, 0.5, -1.2], [0, 1.2, -2.8], { fov: 52 }]]);
export const rfloor = mk(PlatScene, { noah: 'under', phone: 1 }, [[[1.3, 0.5, -2.0], [1.0, 0.05, -2.55], { fov: 48 }], [[0.8, 0.4, -1.8], [0.5, 0.12, -2.75], { fov: 52 }], [[1.05, 1.0, -2.2], [1.05, 0, -2.6], { fov: 44 }], [[1.8, 0.35, -2.4], [0.6, 0.15, -2.8], { fov: 50 }]]);
export const rtrain = mk(PlatScene, { noah: 'stand', train: 0.75 }, [[[-0.4, 1.4, -2.6], [1.0, 1.0, 3.0], { fov: 66 }], [[2.6, 0.8, -0.4], [-2.0, 1.0, 3.0], { fov: 62, ...TR }], [[-0.6, 1.6, 0.6], [-0.8, 1.4, -1.2], { fov: 56 }], [[0.5, 3.0, -2.0], [0, 0.6, 3.0], { fov: 64 }]]);
export const rcrawl = mk(PlatScene, { noah: 'crawl' }, [[[3.0, 0.8, -0.8], [2.4, 0.25, -1.9]], [[1.6, 0.6, -0.6], [2.5, 0.25, -2.0], { fov: 54 }], [[2.4, 2.4, -1.0], [2.4, 0.2, -1.9], { fov: 56, ...TR }], [[3.6, 0.4, -1.6], [2.2, 0.3, -1.9], { fov: 52 }]]);
export const rcrowd = mk(PlatScene, { noah: 'none' }, [[[-1.8, 1.5, 0.5], [-2.2, 1.4, -0.6], { fov: 50 }], [[1.2, 1.4, -0.2], [1.6, 1.4, -1.1], { fov: 50 }], [[3.0, 1.3, 0.9], [3.4, 1.3, 0.2], { fov: 52, ...TR }], [[-4.2, 1.4, -0.8], [-4.6, 1.3, -1.6], { fov: 52 }]]);
export const rwait = mk(WaitScene, {}, [[[0.6, 1.5, 1.4], [-0.6, 1.0, -1.5]], [[-0.6, 1.3, 0.2], [-0.6, 1.1, -1.6], { fov: 52 }], [[1.6, 1.8, 0.0], [-0.7, 0.9, -1.6], { fov: 58, ...TR }], [[-1.8, 1.2, 0.8], [-0.4, 1.2, -1.6], { fov: 56 }]]);
export const rclock = mk(WaitScene, { fast: 1 }, [[[1.4, 2.0, -1.7], [1.4, 2.0, -2.44], { fov: 44 }], [[1.0, 1.5, -1.2], [1.4, 2.0, -2.44], { fov: 48 }], [[0.6, 1.4, 0.2], [0.6, 1.5, -2.2], { fov: 62 }], [[1.8, 2.4, -1.6], [1.4, 1.9, -2.44], { fov: 42 }]]);
export const rlab = mk(LabScene, { m: 'balls' }, [[[0.6, 1.6, 1.8], [1.6, 1.5, -0.3], { fov: 60 }], [[0.6, 1.4, -2.2], [0.8, 1.2, 0.0], { fov: 60 }], [[1.2, 1.7, 0.9], [1.9, 1.8, -0.2], { fov: 50, ...TR }], [[2.4, 1.2, -1.4], [0.4, 1.0, -0.5], { fov: 56 }]]);
export const rcoins = mk(LabScene, { m: 'coins' }, [[[0.4, 1.25, -0.6], [0.12, 1.15, -1.2], { fov: 48 }], [[-0.3, 1.0, -0.6], [0.15, 1.2, -1.2], { fov: 50 }], [[0.9, 1.9, 0.4], [0.2, 1.0, -1.1], { fov: 60 }], [[0.12, 1.7, -0.7], [0.12, 1.1, -1.2], { fov: 46 }]]);
export const rmaze = mk(LabScene, { m: 'slides', mira: 1 }, [[[0.9, 1.6, -1.0], [1.4, 1.7, -2.66], { fov: 50 }], [[-1.3, 1.6, -1.3], [-1.4, 1.6, -2.66], { fov: 48 }], [[0.6, 1.4, 1.0], [0.3, 1.2, -0.7], { fov: 56, ...TR }], [[0.0, 1.0, -0.2], [1.4, 1.7, -2.6], { fov: 52 }]]);
export const rhall = mk(HallScene, {}, [[[0, 1.5, 3.8], [0, 1.3, -2.0], { fov: 60 }], [[0.6, 1.5, -2.8], [-0.2, 1.3, 1.2], { fov: 56 }], [[0.5, 1.3, 0.2], [0, 1.3, -4.9], { fov: 54, ...TR }], [[-0.3, 2.2, 2.6], [-0.3, 1.0, 1.0], { fov: 58 }]]);
export const rlift = mk(HallScene, { inside: 1 }, [[[0.6, 1.6, 0.7], [-0.3, 1.3, -0.4], { fov: 72 }], [[-0.6, 1.7, 0.7], [0.3, 1.3, -0.4], { fov: 72 }], [[0, 2.2, 0.7], [0, 1.0, -0.6], { fov: 74 }], [[-0.3, 1.4, -0.4], [0.75, 1.3, 0.78], { fov: 56 }]]);
export const rstreet = mk(StreetScene, {}, [[[4.4, 1.5, 3.4], [4.6, 1.6, -3]], [[3.0, 1.0, -2.6], [4.6, 1.5, 0], { fov: 56, ...TR }], [[1.0, 4.0, 5.0], [4.0, 1.0, -4.0], { fov: 64 }], [[5.4, 1.4, -1.6], [4.6, 1.5, 0.3], { fov: 52 }]]);
export const rstairs = mk(StairScene, {}, [[[0.0, 1.4, 0.8], [-0.3, 2.0, -3.9], { fov: 60 }], [[0.4, 3.9, -5.4], [-0.3, 1.2, -3.2], { fov: 60 }], [[1.2, 1.9, -3.0], [-0.3, 1.9, -4.0], { fov: 54, ...TR }], [[-1.0, 0.8, -1.6], [-0.3, 1.8, -3.9], { fov: 58 }]]);
export const rfall = mk(StairScene, { fall: 1, step: 4 }, [[[0.9, 1.5, -1.0], [-0.3, 1.3, -2.7], { fov: 56 }], [[-0.6, 3.0, -4.2], [-0.3, 1.0, -2.6], { fov: 60 }], [[0.2, 0.6, -0.4], [-0.3, 1.2, -2.6], { fov: 58 }], [[1.2, 2.4, -3.2], [-0.3, 1.2, -2.6], { fov: 52 }]]);
export const rgates = mk(GateScene, {}, [[[-0.4, 1.6, 3.6], [-0.4, 1.2, -1.0], { fov: 60 }], [[-2.4, 1.5, 0.6], [-0.4, 1.2, 1.2], { fov: 56, ...TR }], [[0.6, 1.5, 2.6], [-0.6, 1.4, 1.6], { fov: 50 }], [[1.6, 2.6, -2.2], [-0.4, 1.0, 1.0], { fov: 62 }]]);
export const rride = mk(RideScene, {}, [[[0.6, 1.5, 0.9], [2.4, 1.2, -1.0], { fov: 56 }], [[1.6, 1.4, 0.5], [2.4, 1.15, -0.9], { fov: 48 }], [[0.8, 1.6, 0.9], [-0.4, 1.4, 0.1], { fov: 52, ...TR }], [[-3.0, 1.8, 0.0], [1.0, 1.1, -0.4], { fov: 64 }]]);
export const rhome = mk(HomeScene, {}, [[[0.6, 1.5, 1.2], [-0.8, 1.0, -1.5]], [[-0.8, 1.3, 0.2], [-0.8, 1.1, -1.6], { fov: 52 }], [[1.6, 1.8, -0.2], [-0.6, 0.9, -1.4], { fov: 58, ...TR }], [[-2.0, 1.4, 1.0], [-0.4, 1.1, -1.6], { fov: 56 }]]);
export const rbook = mk(HomeScene, { book: 1 }, [[[0.8, 1.4, 0.2], [0.4, 1.3, -0.6], { fov: 46 }], [[0.0, 1.0, 0.3], [0.4, 1.25, -0.6], { fov: 50 }], [[1.2, 1.9, 0.9], [-0.2, 1.0, -1.0], { fov: 58 }], [[0.4, 2.2, 0.0], [0.3, 1.0, -1.0], { fov: 52 }]]);
export const rbed = mk(HomeScene, { bed: 1, m: 'night' }, [[[0.2, 1.6, 0.2], [-1.4, 0.7, -1.6], { fov: 58 }], [[-1.4, 2.4, -0.4], [-1.6, 0.5, -1.8], { fov: 56 }], [[0.0, 0.9, -1.2], [-1.8, 0.7, -1.7], { fov: 52 }], [[1.0, 1.4, 1.0], [-1.6, 0.8, -2.0], { fov: 60, ...TR }]]);
export const rpills = mk(HomeScene, { pill: 1, m: 'night' }, [[[0.0, 0.8, 0.1], [-0.3, 0.5, -0.3], { fov: 48 }], [[-0.7, 0.9, 0.3], [-0.3, 0.5, -0.3], { fov: 50 }], [[0.9, 1.6, 0.8], [-0.6, 0.8, -1.0], { fov: 58 }], [[-0.3, 1.5, 0.2], [-0.35, 0.45, -0.35], { fov: 44 }]]);
export const rmind = mk(MindScene, {}, [[[0, 1.2, 2.6], [0, 1.2, -3], { fov: 66 }], [[1.6, 1.4, 0.8], [0, 0.9, -1], { fov: 54 }], [[-1.8, 0.4, 1.6], [0.6, 1.8, -5], { fov: 68, ...TR }], [[0, 3.8, 0.4], [0, 0.6, -1.2], { fov: 58 }]]);
export const rqcard = mk(PlatScene, { noah: 'under', crowd: 0 }, [[[1.6, 1.6, 0.6], [0, 0.6, -2.8], { move: 'push', amt: 0.12, fov: 60 }]]);
rqcard.overlay = ({ t, W, H }: SetP) => {
  const k = ss(t / 1.0); const q = (ST as any).question as string;
  const lines: string[] = []; let cur = '';
  q.split(' ').forEach((w) => { if ((cur + ' ' + w).trim().length > 16) { lines.push(cur.trim()); cur = w; } else cur += ' ' + w; }); if (cur.trim()) lines.push(cur.trim());
  return (
    <svg width={W} height={H} style={{ position: 'absolute', left: 0, top: 0 }}>
      <rect x={0} y={0} width={W} height={H} fill="#05060a" opacity={0.35 * k} />
      <g opacity={k} transform={`translate(${W * 0.08},${H * 0.22})`}>
        {lines.map((l, i) => <text key={i} x={0} y={i * 92} fill="#f4e9d4" fontFamily="Lora, Georgia, serif" fontWeight={700} fontSize={76}>{l}</text>)}
        <rect x={0} y={lines.length * 92 - 50} width={150} height={7} fill="#c8302a" />
      </g>
      <text x={W * 0.08} y={H * 0.12} fill="#e8dcc4" opacity={0.55 * k} fontFamily="Lora, Georgia, serif" fontStyle="italic" fontSize={34}>Inspired by "If You're Armed and</text>
      <text x={W * 0.08} y={H * 0.12 + 46} fill="#e8dcc4" opacity={0.55 * k} fontFamily="Lora, Georgia, serif" fontStyle="italic" fontSize={34}>at the Glenmont Metro"</text>
    </svg>
  );
};
export const SETS: Record<string, Set3> = {
  runder, rplat, rbench, rfloor, rtrain, rcrawl, rcrowd, rwait, rclock, rlab, rcoins, rmaze, rhall, rlift, rstreet, rstairs, rfall,
  rgates, rride, rhome, rbook, rbed, rpills, rmind, rqcard,
};
