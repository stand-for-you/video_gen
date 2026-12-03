import React from 'react';
import { Set3, SetP } from './Stage3';
import { CamSpec } from './k3/Cam';
import { V3 } from './k3/core';
import { EndScreen3, endCam } from './End3';
import { withTags } from './TagOv';
import { PlatScene, WaitScene, LabScene, HallScene, StreetScene, StairScene, GateScene, RideScene, HomeScene, MindScene, P } from './MetroScenes';
// ===== STORY SLOT: LONG-video sets (1920x1080), "If You're Armed and at the Glenmont Metro", kit v "Red Line".
// Every set = a place + its people + its own cameras. The scene table (story/scenes_long.py) picks a set and its options:
// fr = framing (wide|waist|bust|close|detail), cm = camera move, a = camera angle, pv = Noah's pose variant (cast key),
// plus state keys (train, phone, m, fast...). Camera habit of this kit: the FROZEN-MOMENT TRUCK - a slow sideways slide past
// people stopped in time (move 'truck'), and a slow push on Noah. All motion eased.
const FR: Record<string, number> = { wide: 1, waist: 0.66, bust: 0.46, close: 0.34, detail: 0.26 };
const fr = (v: any) => FR[v?.fr as string] ?? 1;
type Ang = [V3, V3, Partial<CamSpec>?];
const C = (p: V3, l: V3, v: any, o: Partial<CamSpec> = {}): CamSpec => { const k = fr(v); return { p: [l[0] + (p[0] - l[0]) * k, l[1] + (p[1] - l[1]) * k, l[2] + (p[2] - l[2]) * k], l, fov: 44, move: 'push', amt: 0.26, dir: v?.dir ?? 1, breath: 1, ...o, ...(v?.cm ? { move: v.cm } : {}) }; };
type Scene = React.FC<{ t: number; v: any }>;
const mk = (Sc: Scene, base: any, angs: Ang[]): Set3 => {
  const S: Set3 = ({ t, v }: SetP) => <Sc t={t} v={{ ...base, ...(v || {}) }} />;
  S.cam = (v: any) => { const g = angs[(v?.a ?? 0) % angs.length]; return C(g[0], g[1], v, g[2] || {}); };
  return S;
};
const TR: Partial<CamSpec> = { move: 'truck', amt: 0.3 };
// ---- THE PLATFORM
export const under = mk(PlatScene, { noah: 'under' }, [[[1.4, 0.35, -1.2], [0, 0.18, -2.85], { fov: 40 }], [[-1.6, 0.6, -1.0], [0.2, 0.2, -2.85], { fov: 44, ...TR }], [[0.3, 1.7, 0.6], [0, 0.3, -2.7], { fov: 46 }], [[2.8, 0.22, -2.4], [0, 0.2, -2.85], { fov: 38 }]]);
export const plat = mk(PlatScene, { noah: 'stand' }, [[[0, 2.2, 5.6], [0, 1.4, -1.5], { fov: 52, ...TR }], [[-8, 1.6, 1.2], [2, 1.2, -2], { fov: 48 }], [[6, 1.0, -0.5], [-3, 1.2, -1.6], { fov: 46, ...TR }], [[0.5, 3.6, 2.6], [-0.5, 0.8, -2], { fov: 50 }]]);
export const bench = mk(PlatScene, { noah: 'bench' }, [[[0, 1.3, 0.4], [0, 0.9, -2.75], { fov: 42 }], [[1.8, 1.1, -1.3], [0, 0.9, -2.8], { fov: 40 }], [[-2.2, 1.6, -0.5], [0, 0.8, -2.8], { fov: 46, ...TR }], [[0.4, 0.6, -1.4], [0, 1.1, -2.8], { fov: 38 }]]);
export const floor = mk(PlatScene, { noah: 'under', phone: 1 }, [[[1.5, 0.3, -1.9], [1.0, 0.02, -2.55], { fov: 36 }], [[0.6, 0.25, -1.7], [0.6, 0.1, -2.7], { fov: 40 }], [[1.9, 0.6, -2.2], [0.4, 0.15, -2.8], { fov: 44 }], [[1.0, 0.9, -1.6], [1.05, 0, -2.55], { fov: 34 }]]);
export const trainin = mk(PlatScene, { noah: 'stand', train: 0.75 }, [[[-1, 1.6, -2.8], [2, 0.8, 3], { fov: 52 }], [[6, 1.2, 0.8], [-4, 0.9, 2.5], { fov: 48, ...TR }], [[-0.8, 1.7, 1.2], [-0.8, 1.4, -1.2], { fov: 44 }], [[3, 0.4, -1], [-3, 1.0, 3], { fov: 50 }]]);
export const crawl = mk(PlatScene, { noah: 'crawl' }, [[[3.8, 0.4, -0.6], [2.4, 0.2, -1.9], { fov: 42 }], [[1.2, 0.5, -0.4], [2.6, 0.2, -2.0], { fov: 44 }], [[2.4, 2.0, 0.0], [2.4, 0.2, -1.9], { fov: 46 }], [[4.5, 0.25, -2.2], [2.0, 0.2, -1.9], { fov: 38, ...TR }]]);
export const crowd = mk(PlatScene, { noah: 'none' }, [[[-1.4, 1.6, 0.9], [-2.2, 1.5, -0.6], { fov: 36 }], [[1.0, 1.5, 0.2], [1.6, 1.5, -1.1], { fov: 36 }], [[2.6, 1.4, 1.2], [3.4, 1.4, 0.2], { fov: 38, ...TR }], [[-4, 1.5, -0.4], [-4.6, 1.4, -1.6], { fov: 38 }]]);
// ---- THE CLINIC
export const wait = mk(WaitScene, {}, [[[1.4, 1.6, 2.2], [-0.6, 0.9, -1.5], { fov: 46 }], [[-0.6, 1.2, 0.6], [-0.6, 1.0, -1.6], { fov: 40 }], [[2.2, 1.3, 0.2], [-0.8, 1.0, -1.6], { fov: 44, ...TR }], [[-2.4, 1.5, 1.6], [0.4, 1.2, -1.8], { fov: 48 }]]);
export const clock = mk(WaitScene, { fast: 1 }, [[[1.4, 2.0, -1.6], [1.4, 2.0, -2.44], { fov: 34 }], [[0.8, 1.6, -1.2], [1.4, 2.0, -2.44], { fov: 38 }], [[0.3, 1.3, 0.4], [1.0, 1.6, -2.4], { fov: 46 }], [[2.0, 1.8, -1.5], [1.4, 2.0, -2.44], { fov: 32 }]]);
export const desk = mk(WaitScene, { mira: 1, fast: 1 }, [[[0.6, 1.5, 2.2], [1.6, 1.2, -0.2], { fov: 46 }], [[-1.2, 1.4, 0.8], [2.3, 1.4, 0.6], { fov: 42, ...TR }], [[2.6, 1.6, -1.6], [-0.2, 1.0, -0.6], { fov: 48 }], [[1.2, 1.5, 1.6], [2.3, 1.55, 0.6], { fov: 36 }]]);
export const lab = mk(LabScene, { m: 'balls' }, [[[-1.6, 1.6, 2.0], [1.0, 1.3, -0.8], { fov: 48 }], [[1.0, 1.7, -2.2], [1.2, 1.4, 0.2], { fov: 46 }], [[0.3, 1.5, 1.6], [1.9, 1.8, -0.2], { fov: 40, ...TR }], [[2.6, 1.2, -1.6], [0.4, 1.0, -0.4], { fov: 44 }]]);
export const coins = mk(LabScene, { m: 'coins' }, [[[0.6, 1.3, -0.4], [0.12, 1.15, -1.2], { fov: 36 }], [[-0.6, 1.1, -0.5], [0.15, 1.2, -1.2], { fov: 40 }], [[1.2, 1.7, 0.8], [0.2, 1.0, -1.1], { fov: 46 }], [[0.15, 0.9, -0.6], [0.12, 1.25, -1.2], { fov: 34 }]]);
export const maze = mk(LabScene, { m: 'maze', slide: 0, mira: 0 }, [[[-1.0, 1.5, -1.0], [-1.4, 1.6, -2.66], { fov: 40 }], [[1.2, 1.6, 1.2], [-0.8, 1.3, -2.2], { fov: 46 }], [[-0.4, 1.3, 0.6], [0.3, 1.0, -0.6], { fov: 42 }], [[-2.0, 1.7, -0.6], [-0.4, 1.2, -1.6], { fov: 44, ...TR }]]);
export const slides = mk(LabScene, { m: 'slides', mira: 1 }, [[[0.8, 1.6, -0.8], [1.4, 1.7, -2.66], { fov: 40 }], [[-1.2, 1.5, 1.4], [1.2, 1.5, -2.0], { fov: 46 }], [[2.4, 1.4, 1.6], [0.3, 1.2, -0.8], { fov: 44, ...TR }], [[0.0, 1.2, 0.2], [1.4, 1.65, -2.6], { fov: 36 }]]);
export const cereal = mk(LabScene, { m: 'cereal', mira: 1 }, [[[0.8, 1.15, -0.6], [0.45, 0.9, -1.2], { fov: 36 }], [[0.0, 1.0, -0.7], [0.5, 0.92, -1.2], { fov: 38 }], [[1.5, 1.6, 0.9], [0.4, 1.0, -1.0], { fov: 46 }], [[0.45, 1.5, -0.6], [0.45, 0.85, -1.25], { fov: 34 }]]);
// ---- CORRIDOR, ELEVATOR, STREET, STAIRS, GATES, TRAIN
export const hall = mk(HallScene, {}, [[[0, 1.6, 4.6], [0, 1.2, -4.5], { fov: 46 }], [[0.9, 1.5, -3.5], [-0.2, 1.2, 1.5], { fov: 44 }], [[-1.0, 1.0, 3.0], [0.2, 1.3, 0], { fov: 42 }], [[0.8, 2.2, 2.6], [-0.3, 1.0, 0.6], { fov: 48, ...TR }]]);
export const lift = mk(HallScene, { inside: 1 }, [[[0.7, 1.6, 0.65], [-0.3, 1.3, -0.4], { fov: 58 }], [[-0.7, 1.7, 0.65], [0.3, 1.3, -0.4], { fov: 58 }], [[0, 2.15, 0.7], [0, 1.0, -0.6], { fov: 62 }], [[-0.4, 1.5, -0.5], [0.75, 1.3, 0.78], { fov: 44 }]]);
export const street = mk(StreetScene, {}, [[[4.0, 1.6, 5], [4.6, 1.3, -3], { fov: 50 }], [[2.2, 1.2, -3], [4.6, 1.3, 0], { fov: 46, ...TR }], [[-2, 3.5, 8], [3, 1, -6], { fov: 52 }], [[5.5, 1.5, -2.5], [4.6, 1.4, 0.5], { fov: 42 }]]);
export const stairs = mk(StairScene, {}, [[[0.4, 1.6, 1.5], [-0.3, 2.0, -3.9], { fov: 48 }], [[0.8, 3.8, -5.6], [-0.3, 1.2, -3.0], { fov: 50 }], [[1.7, 1.8, -2.6], [-0.3, 1.9, -4.0], { fov: 42, ...TR }], [[-1.2, 0.6, -1.0], [-0.3, 1.6, -3.9], { fov: 46 }]]);
export const fall = mk(StairScene, { fall: 1, step: 4 }, [[[1.2, 1.4, -0.6], [-0.3, 1.4, -2.7], { fov: 46 }], [[-1.4, 2.6, -4.6], [-0.3, 1.0, -2.6], { fov: 50 }], [[0.3, 0.5, 0.2], [-0.3, 1.2, -2.6], { fov: 48 }], [[1.6, 2.2, -3.4], [-0.3, 1.2, -2.6], { fov: 42 }]]);
export const tumble = mk(StairScene, { fall: 1, step: 9 }, [[[1.3, 2.4, -2.0], [-0.3, 2.2, -4.9], { fov: 48 }], [[-1.5, 3.2, -6.0], [-0.3, 1.8, -3.9], { fov: 52 }], [[0.9, 1.2, -1.2], [-0.3, 2.0, -4.6], { fov: 50, ...TR }], [[-1.2, 2.0, -2.4], [-0.2, 2.1, -4.8], { fov: 44 }]]);
export const landing = mk(StairScene, { fall: 1, step: 0 }, [[[1.4, 0.5, 0.4], [-0.3, 0.3, -1.6], { fov: 46 }], [[-1.3, 1.8, 0.8], [-0.3, 0.2, -1.8], { fov: 50 }], [[0.2, 0.35, 1.6], [-0.3, 0.4, -2.0], { fov: 44, ...TR }], [[-0.3, 2.6, -0.6], [-0.3, 0.2, -2.0], { fov: 52 }]]);
export const gates = mk(GateScene, {}, [[[0, 1.7, 4.5], [0, 1.0, -1.5], { fov: 50 }], [[-3.5, 1.5, 0.5], [0, 1.0, -1], { fov: 46, ...TR }], [[1.2, 1.5, 2.8], [-0.6, 1.4, 1.6], { fov: 40 }], [[3, 2.2, -3], [0, 1, 0.5], { fov: 50 }]]);
export const carin = mk(RideScene, {}, [[[-4, 1.6, 0.6], [3, 1.1, -0.6], { fov: 52, ...TR }], [[1.0, 1.5, 0.6], [2.4, 1.15, -0.9], { fov: 40 }], [[1.8, 1.6, 0.9], [-0.4, 1.5, 0.1], { fov: 42 }], [[-6, 1.9, -1.0], [2, 1.0, 0.5], { fov: 54 }]]);
// ---- THE APARTMENT, THE MIND
export const home = mk(HomeScene, {}, [[[1.6, 1.6, 2.2], [-0.8, 0.9, -1.5], { fov: 48 }], [[-0.8, 1.2, 0.4], [-0.8, 1.0, -1.6], { fov: 40 }], [[2.6, 1.3, -0.4], [-0.6, 0.9, -1.4], { fov: 44, ...TR }], [[-2.6, 1.5, 1.8], [0.4, 1.1, -1.6], { fov: 48 }]]);
export const book = mk(HomeScene, { book: 1 }, [[[1.1, 1.4, 0.4], [0.4, 1.3, -0.6], { fov: 36 }], [[-0.2, 1.0, 0.6], [0.4, 1.25, -0.6], { fov: 40 }], [[1.8, 1.6, 1.4], [-0.2, 1.0, -1.0], { fov: 46 }], [[0.4, 2.0, 0.5], [0.3, 1.1, -1.0], { fov: 42 }]]);
export const bedrm = mk(HomeScene, { bed: 1, m: 'night' }, [[[0.8, 1.6, 0.6], [-1.4, 0.6, -1.6], { fov: 46 }], [[-1.4, 2.0, 0.2], [-1.6, 0.5, -1.8], { fov: 44 }], [[0.3, 0.9, -1.0], [-1.8, 0.7, -1.7], { fov: 40 }], [[1.8, 1.4, 1.6], [-1.6, 0.7, -2.0], { fov: 50, ...TR }]]);
export const pills = mk(HomeScene, { pill: 1, m: 'night' }, [[[0.2, 0.75, 0.3], [-0.3, 0.5, -0.3], { fov: 36 }], [[-0.9, 0.9, 0.5], [-0.3, 0.48, -0.3], { fov: 40 }], [[1.6, 1.4, 1.2], [-0.6, 0.7, -1.0], { fov: 46 }], [[-0.3, 1.3, 0.4], [-0.4, 0.45, -0.4], { fov: 34 }]]);
export const tv = mk(HomeScene, { tv: 1 }, [[[2.0, 1.4, -0.4], [2.2, 0.95, 0.6], { fov: 40 }], [[-2.4, 1.3, 0.8], [1.6, 1.0, 0.2], { fov: 48, ...TR }], [[0.6, 1.2, 1.4], [-0.8, 1.0, -1.4], { fov: 44 }], [[-0.6, 1.0, -0.6], [2.2, 1.0, 0.6], { fov: 46 }]]);
export const sofa = mk(HomeScene, { m: 'night' }, [[[0.4, 1.4, 1.2], [-0.8, 1.0, -1.5], { fov: 44 }], [[-2.2, 1.0, -0.2], [-0.8, 0.9, -1.5], { fov: 42, ...TR }], [[1.8, 2.0, 1.8], [-0.8, 0.8, -1.4], { fov: 50 }], [[0.2, 0.7, -0.6], [-0.8, 1.1, -1.5], { fov: 40 }]]);
export const shadows = mk(MindScene, { noah: 0, faces: 3, shade: 1, sd: 4 }, [[[0, 1.6, 4], [0, 1.6, -4], { fov: 50 }], [[3, 1.2, 2], [-1, 1.6, -4], { fov: 48, ...TR }], [[-2, 2.4, 3], [1, 1.2, -4], { fov: 52 }], [[0, 1.5, 1.5], [0, 1.5, -4], { fov: 40 }]]);
export const mind = mk(MindScene, {}, [[[0, 1.2, 3], [0, 1, -3], { fov: 54 }], [[2.2, 1.4, 1.0], [0, 0.8, -1], { fov: 44 }], [[-2.5, 0.6, 2], [1, 1.5, -5], { fov: 56, ...TR }], [[0, 3.5, 1], [0, 0.6, -1.2], { fov: 50 }]]);
// ---- END SCREEN (the last 20 s)
export const end: Set3 = EndScreen3;
end.cam = endCam;
// explain tags (one camera angle each)
withTags(floor, (v) => (P(v, 'a', 0) === 3 ? [{ at: [1.05, 0.02, -2.55], text: 'MY PHONE', at2: 0.4, side: 1 }] : []));
withTags(clock, (v) => (P(v, 'a', 0) === 0 ? [{ at: [1.4, 2.0, -2.44], text: 'ONE SECOND', at2: 0.5, side: 1 }] : []));
withTags(lab, (v) => (P(v, 'a', 0) === 2 ? [{ at: [1.9, 1.85, -0.1], text: 'STOPPED IN THE AIR', at2: 0.5, side: -1 }] : []));
withTags(pills, (v) => (P(v, 'a', 0) === 0 ? [{ at: [-0.3, 0.5, -0.3], text: 'SLEEPING PILLS', at2: 0.5, side: 1 }] : []));
withTags(book, (v) => (P(v, 'a', 0) === 0 ? [{ at: [0.4, 1.3, -0.6], text: 'FALLING... SLOWLY', at2: 0.5, side: -1 }] : []));
export const SETS: Record<string, Set3> = {
  under, plat, bench, floor, trainin, crawl, crowd, wait, clock, desk, lab, coins, maze, slides, cereal,
  hall, lift, street, stairs, fall, tumble, landing, gates, carin, home, book, bedrm, pills, tv, sofa, mind, shadows, end,
};
