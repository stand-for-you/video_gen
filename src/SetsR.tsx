import React from 'react';
import { Set3, SetP } from './Stage3';
import { CamSpec, Move } from './k3/Cam';
import { V3 } from './k3/core';
import * as Z from './ZooScenes';
// ===== STORY SLOT: the 9:16 sets of "The Lion Cage" (kit s), COMPOSED AGAIN for a tall frame (never the 16:9 picture cropped):
// the camera stands closer to the subject's front, looks along the depth of the place (the line of children recedes up the frame),
// and uses a tall field of view; ZooScenes gets vert = true and moves side things toward the centre. Imports nothing from SetsL.
// Every name starts with "r" (the gallery rule). The Reel keeps the same camera law: always moving, smoothstep, breathing sway.
const FR: Record<string, number> = { wide: 1, waist: 0.66, bust: 0.48, close: 0.36, detail: 0.26 };
const R = (v: any, l: V3, off: V3, fov = 60, move: Move = 'push', amt?: number, extra: Partial<CamSpec> = {}): CamSpec => {
  const k = FR[v?.fr as string] ?? 1; const s = 1 + ((((v?.off ?? 0) * 7) % 5) - 2) * 0.025;
  const yw = v?.yaw ?? 0; if (yw) off = [off[0] * Math.cos(yw) + off[2] * Math.sin(yw), off[1] + (v?.hy ?? 0), -off[0] * Math.sin(yw) + off[2] * Math.cos(yw)]; else if (v?.hy) off = [off[0], off[1] + v.hy, off[2]];
  return { p: [l[0] + off[0] * k * s, l[1] + off[1] * (0.45 + 0.55 * k), l[2] + off[2] * k * s], l, fov, move: (v?.cm as Move) || move, amt, dir: v?.dir ?? 1, breath: 1.0, ...extra };
};
// ZOOM framing for small or fenced spaces: the camera keeps its WIDE place and the lens narrows instead
const RZ = (v: any, l: V3, off: V3, fov = 60, move: Move = 'push', amt?: number, extra: Partial<CamSpec> = {}): CamSpec =>
  R({ ...v, fr: 'wide' }, l, off, fov * Math.max(0.4, FR[v?.fr as string] ?? 1), move, amt, extra);
const mk = (S: React.FC<SetP>, cam: (v: any, t: number, len: number) => CamSpec): Set3 => { const f: Set3 = (p: SetP) => <S {...p} />; f.camR = cam; return f; };
export const SETS: Record<string, Set3> = {
  ryoucage: mk(Z.S_cage, (v) => R(v, [0.1, 1.05, 3.4], [0.4, 0.35, -2.6], 56, 'push', 0.2)),
  rcage: mk(Z.S_cage, (v) => R(v, [0.7, 1.5, -0.6], [-1.6, 0.6, 6.4], 60, 'push', 0.22)),
  rcagein: mk(Z.S_cage, (v) => R(v, [0.1, 1.4, 2.8], [1.4, 0.0, -6.4], 62, 'crane', 0.6)),
  rgate: mk(Z.S_gate, (v) => R(v, [1.5, 1.3, -0.1], [1.0, 0.2, 2.6], 56, 'arc', 0.3)),
  rwalt: mk(Z.S_walt, (v) => R(v, [1.45, 1.35, -0.6], [0.4, 0.1, 3.0], 56, 'push', 0.18)),
  rlions: mk(Z.S_lions, (v) => RZ(v, [0.4, 0.9, -2.4], [-0.6, 0.4, 4.6], 62, 'tilt', 0.6)),
  rthing: mk(Z.S_thing, (v) => R(v, [-0.5, 1.7, 1.3], [0.5, -0.4, -4.6], 62, 'push', 0.2)),
  rthingout: mk(Z.S_thing, (v) => R(v, [-0.4, 1.6, 0.8], [2.0, 0.0, 4.8], 60, 'orbit', 0.35)),
  rshoulder: mk(Z.S_shoulder, (v) => R(v, [0.55, 1.1, -3.9], [0.2, 0.4, 6.2], 58, 'push', 0.2)),
  rdawn: mk(Z.S_dawn, (v) => R(v, [-0.4, 1.4, -0.8], [1.0, 0.4, 4.6], 62, 'crane', 0.7)),
  rcoat: mk(Z.S_dawn, (v) => R(v, [-0.6, 0.3, 0.6], [0.4, 1.0, 1.8], 56, 'push', 0.2)),
  rentrance: mk(Z.S_entrance, (v) => R(v, [-0.2, 2.0, 1.8], [-2.8, 0.6, 10.5], 62, 'crane', 0.8)),
  rwaltgate: mk(Z.S_waltgate, (v) => RZ(v, [-0.55, 1.35, 1.0], [0.9, 0.1, 2.9], 56, 'orbit', 0.3)),
  rbusmorning: mk(Z.S_busmorning, (v) => R(v, [1.6, 1.7, 3.0], [-3.2, 0.5, 9.5], 62, 'tilt', 0.6)),
  rbusin: mk(Z.S_busin, (v) => R(v, [0, 0.95, -2.2], [0.15, 0.6, 3.6], 64, 'push', 0.25)),
  rbusback: mk(Z.S_busin, (v) => R(v, [0, 1.3, 0.6], [0.15, 0.3, -6.6], 62, 'push', 0.2)),
  rseat: mk(Z.S_busin, (v) => RZ(v, [-0.8, 0.66, -0.35], [0.75, 0.85, 0.75], 58, 'push', 0.2)),
  rdrawing: mk(Z.S_drawing, (v) => R(v, [0, 1.02, -0.42], [0.02, 0.62, 0.62], 54, 'push', 0.15)),
  rgiraffes: mk(Z.S_giraffes, (v) => R(v, [0.2, 2.6, -5.5], [1.2, -0.6, 11.0], 62, 'tilt', 0.9)),
  rgoats: mk(Z.S_goats, (v) => R(v, [-0.2, 1.0, -5.6], [0.8, 0.8, 8.4], 60, 'push', 0.25)),
  rparrots: mk(Z.S_parrots, (v) => R(v, [-0.2, 1.9, -1.7], [0.4, -0.2, 3.8], 58, 'tilt', 0.6)),
  rpell: mk(Z.S_pell, (v) => R(v, [0.3, 1.4, 0.3], [0.8, 0.15, -3.4], 58, 'push', 0.22)),
  rbadge: mk(Z.S_badge, (v) => R(v, [0.12, 1.4, 0.12], [0.3, 0.1, 1.9], 54, 'tilt', 0.4)),
  rzoosign: mk(Z.S_zoosign, (v) => R(v, [0, 3.6, 0], [-0.6, -1.6, 7.0], 60, 'tilt', 0.9)),
  rlinewalk: mk(Z.S_linewalk, (v) => R(v, [0.1, 1.2, -1.0], [0.9, 0.5, -8.4], 60, 'pull', 0.2)),
  rlineback: mk(Z.S_linewalk, (v) => R(v, [0.1, 1.2, -2.5], [-0.4, 0.6, 7.6], 60, 'push', 0.25)),
  rfeet: mk(Z.S_you, (v) => R(v, [0.2, 0.35, 0.1], [0.5, 0.35, 1.5], 58, 'tilt', 0.6)),
  ryou: mk(Z.S_you, (v) => R(v, [0.15, 1.0, 0], [0.5, 0.25, 2.6], 56, 'push', 0.2)),
  rhorn: mk(Z.S_horn, (v) => R(v, [-2.15, 2.6, -1.0], [0.9, -1.4, 2.4], 58, 'tilt', 0.6)),
  rlamps: mk(Z.S_horn, (v) => R(v, [0, 2.4, -12], [0.8, -1.0, 16], 60, 'push', 0.2)),
  rgorilla: mk(Z.S_gorilla, (v) => R(v, [0.15, 1.05, 0.85], [-1.1, 0.3, -2.8], 60, 'arc', 0.3)),
  rgorillapov: mk(Z.S_gorilla, (v) => R(v, [0.15, 1.0, 0.8], [0.0, 0.3, -3.8], 60, 'push', 0.2)),
  rturnback: mk(Z.S_turnback, (v) => R(v, [0, 1.2, -1.0], [0.8, 0.5, -8.0], 60, 'pull', 0.2)),
  rpellend: mk(Z.S_pellend, (v) => R(v, [0.3, 1.62, 0.9], [0.6, 0.05, -2.9], 56, 'push', 0.2)),
  rhandwrap: mk(Z.S_handwrap, (v) => R(v, [0.0, 0.72, 0.0], [0.08, 0.3, 0.78], 52, 'arc', 0.3)),
  rlily: mk(Z.S_lily, (v) => R(v, [0.25, 1.1, 0], [0.3, 0.15, 2.1], 56, 'push', 0.18)),
  rlampsoff: mk(Z.S_lampsoff, (v) => R(v, [0, 1.8, 1.0], [0.6, 0.3, -11.5], 60, 'push', 0.15)),
  rpellwalk: mk(Z.S_pellwalk, (v) => R(v, [0.2, 1.4, 0.4], [1.0, 0.3, -3.6], 58, 'pull', 0.2)),
  rpellclose: mk(Z.S_pellclose, (v) => R(v, [0.3, 1.28, 0.15], [-1.0, 0.1, 1.8], 54, 'push', 0.18)),
  rlizhouse: mk(Z.S_lizhouse, (v) => R(v, [0, 1.2, -3.0], [0.3, 0.7, 7.8], 62, 'push', 0.25)),
  rtank: mk(Z.S_tank, (v) => R(v, [-2.7, 1.0, 1.4], [1.6, 0.3, 0.25], 56, 'truck', 0.4)),
  rcroc: mk(Z.S_croc, (v) => RZ(v, [3.4, 0.45, -4.6], [-1.9, 0.55, 1.0], 54, 'push', 0.2)),
  rglassghost: mk(Z.S_glassghost, (v) => R(v, [-2.4, 1.35, -5.6], [1.9, 0.15, 1.1], 58, 'push', 0.22)),
  rtiles: mk(Z.S_tiles, (v) => R(v, [0, 0.1, -0.6], [0.05, 1.6, 1.2], 62, 'dolly', undefined, { p2: [0.05, 1.7, 0.3] })),
  rcafe: mk(Z.S_cafe, (v) => R(v, [-0.6, 1.6, -2.6], [1.0, 0.3, 8.0], 60, 'truck', 0.6)),
  rhale: mk(Z.S_hale, (v) => R(v, [-3.0, 1.1, -3.6], [0.4, 0.25, 3.2], 56, 'push', 0.2)),
  rbarn: mk(Z.S_barn, (v) => R(v, [-0.2, 1.2, -3.0], [1.4, 0.6, 8.2], 60, 'push', 0.25)),
  rgoat: mk(Z.S_goat, (v) => R(v, [0.25, 0.5, -1.4], [-0.6, 0.65, -2.1], 56, 'arc', 0.3)),
  rscream: mk(Z.S_scream, (v) => R(v, [-2, 3.4, -12], [0.6, -1.6, 18], 62, 'vertigo', 0.3)),
  rheads: mk(Z.S_heads, (v) => R(v, [-7.6, 1.2, 1.0], [10.4, 0.1, 2.0], 58, 'push', 0.2)),
  rnh: mk(Z.S_nh, (v) => R(v, [0, 1.0, -4], [0.2, 0.6, 8.6], 62, 'push', 0.25)),
  rfeather: mk(Z.S_feather, (v) => R(v, [-0.12, 1.05, 0], [0.55, 0.15, 1.25], 54, 'push', 0.15)),
  rbats: mk(Z.S_bats, (v) => R(v, [0, 3.1, -1.5], [0.15, -1.8, 3.2], 62, 'tilt', 0.6)),
  rfence: mk(Z.S_fence, (v) => R(v, [-1.4, 1.3, 2.2], [0.8, 0.2, 4.4], 56, 'push', 0.2)),
  rkidrow: mk(Z.S_kidrow, (v) => R(v, [0, 1.3, -2.6], [0.8, 0.8, 6.8], 62, 'arc', 0.25)),
  rcount: mk(Z.S_kidrow, (v) => R(v, [0.3, 1.4, -1.4], [-0.7, 0.2, 3.4], 58, 'truck', 0.4)),
  ryoucount: mk(Z.S_kidrow, (v) => R(v, [0.56, 1.1, -2.45], [-0.2, 0.15, 2.4], 54, 'push', 0.2)),
  rclaws: mk(Z.S_kidrow, (v) => R(v, [-2.3, 1.7, -5.0], [0.4, 0.1, 3.8], 58, 'tilt', 0.6)),
  rpellhand: mk(Z.S_pellhand, (v) => R(v, [0, 1.12, 0.15], [0.25, 0.25, 0.85], 52, 'push', 0.15)),
  rbeam: mk(Z.S_beam, (v) => RZ(v, [-5, 6.0, -15], [5.6, -4.6, 18], 64, 'tilt', 0.6)),
  rdash: mk(Z.S_dash, (v, t, len) => ({ p: [0.5, 1.4, 1.8], l: [0.2, 1.1, -2], l2: [0.2, 1.1, -2 - 2.6 * len], fov: 60, move: 'follow', breath: 1.4, shake: 0.35 })),
  rchase: mk(Z.S_chase, (v) => R(v, [0, 1.6, 3.0], [0.4, -0.6, -7.5], 62, 'pull', 0.3, { shake: 0.3 })),
  rcatout: mk(Z.S_catout, (v) => R(v, [0, 2.2, -2.5], [0.8, 0.1, 11], 60, 'push', 0.3)),
  rhome: mk(Z.S_home, (v) => R(v, [0, 1.1, 1.0], [1.2, 0.5, 6.6], 60, 'arc', 0.3)),
  rfridge: mk(Z.S_fridge, (v) => R(v, [-1.5, 1.3, -2.4], [1.3, 0.2, 4.0], 58, 'push', 0.25)),
  rslip: mk(Z.S_fridge, (v) => R(v, [-1.68, 1.28, -2.2], [0.06, 0.05, 0.72], 50, 'push', 0.12)),
};
