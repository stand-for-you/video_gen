import React from 'react';
import { Set3, SetP } from './Stage3';
import { CamSpec, Move } from './k3/Cam';
import { V3 } from './k3/core';
import * as Z from './ZooScenes';
import { EndScreen3, endCam } from './End3';
// ===== STORY SLOT: the 16:9 sets of "The Lion Cage" (kit s). Content comes from ZooScenes.tsx; every set here owns its 16:9 camera.
// Laws: the camera always moves (smoothstep, breathing sway), the picture shows exactly what the sentence says, never a face alone.
// CAMERA HABIT of this kit: the CHILD-HEIGHT DOLLY - the camera sits near a ten-year-old's eye level and drifts along the line.
// IMPORTANT: no 16:9 set name may start with "r" (the gallery treats r* names as Reel sets).
const FR: Record<string, number> = { wide: 1, waist: 0.62, bust: 0.42, close: 0.3, detail: 0.22 };
// camera from a look point and an offset (camera minus look) at WIDE framing; tighter framing pulls the camera in along the offset
export const C = (v: any, l: V3, off: V3, fov = 44, move: Move = 'push', amt?: number, extra: Partial<CamSpec> = {}): CamSpec => {
  const k = FR[v?.fr as string] ?? 1; const s = 1 + ((((v?.off ?? 0) * 7) % 5) - 2) * 0.025;
  const yw = v?.yaw ?? 0; if (yw) off = [off[0] * Math.cos(yw) + off[2] * Math.sin(yw), off[1] + (v?.hy ?? 0), -off[0] * Math.sin(yw) + off[2] * Math.cos(yw)]; else if (v?.hy) off = [off[0], off[1] + v.hy, off[2]];
  return { p: [l[0] + off[0] * k * s, l[1] + off[1] * (0.45 + 0.55 * k), l[2] + off[2] * k * s], l, fov, move: (v?.cm as Move) || move, amt, dir: v?.dir ?? 1, breath: 1.0, ...extra };
};
// ZOOM framing for small or fenced spaces: the camera keeps its WIDE place (behind the bars, in the bus aisle) and the lens narrows instead
export const CZ = (v: any, l: V3, off: V3, fov = 44, move: Move = 'push', amt?: number, extra: Partial<CamSpec> = {}): CamSpec =>
  C({ ...v, fr: 'wide' }, l, off, fov * Math.max(0.38, FR[v?.fr as string] ?? 1), move, amt, extra);
const mk = (S: React.FC<SetP>, cam: (v: any, t: number, len: number) => CamSpec): Set3 => { const f: Set3 = (p: SetP) => <S {...p} />; f.cam = cam; return f; };
export const SETS: Record<string, Set3> = {
  // the big cat house
  youcage: mk(Z.S_cage, (v) => C(v, [-0.9, 1.05, 3.4], [0.8, 0.35, -2.6], 44, 'push', 0.2)),
  cage: mk(Z.S_cage, (v) => C(v, [0.9, 1.3, -1.0], [-3.4, 0.8, 8.2], 46, 'push', 0.25)),
  cagein: mk(Z.S_cage, (v) => C(v, [0.4, 1.2, 2.6], [-0.3, 1.2, -7.2], 50, 'truck', 0.8)),
  gate: mk(Z.S_gate, (v) => C(v, [1.55, 1.25, -0.1], [1.7, 0.2, 2.6], 42, 'arc', 0.3)),
  walt: mk(Z.S_walt, (v) => C(v, [1.45, 1.42, -0.6], [0.7, 0.15, 3.2], 40, 'push', 0.18)),
  lions: mk(Z.S_lions, (v) => CZ(v, [0.0, 0.7, -2.6], [-1.0, 0.1, 3.2], 48, 'truck', 0.9)),
  thing: mk(Z.S_thing, (v) => C(v, [-0.5, 1.3, 1.3], [0.9, -0.3, -4.6], 50, 'push', 0.2)),
  thingout: mk(Z.S_thing, (v) => C(v, [-0.4, 1.5, 0.6], [3.2, 0.1, 4.6], 46, 'orbit', 0.4)),
  shoulder: mk(Z.S_shoulder, (v) => C(v, [0.55, 1.05, -3.9], [0.3, 0.3, 4.8], 42, 'push', 0.22)),
  dawn: mk(Z.S_dawn, (v) => C(v, [-0.3, 0.9, -1.0], [1.9, 0.8, 4.4], 46, 'crane', 0.6)),
  coat: mk(Z.S_dawn, (v) => C(v, [-0.6, 0.15, 0.7], [0.9, 0.9, 1.6], 42, 'push', 0.2)),
  // the morning
  entrance: mk(Z.S_entrance, (v) => C(v, [-0.4, 1.7, 1.6], [-4.5, 1.0, 10.0], 46, 'arc', 0.35)),
  waltgate: mk(Z.S_waltgate, (v) => CZ(v, [v?.lx ?? -0.9, 1.45, 0.95], [1.3, 0.12, 2.7], 42, 'orbit', 0.3)),
  busmorning: mk(Z.S_busmorning, (v) => C(v, [3.0, 1.7, 3.6], [-5.5, 0.6, 9.5], 46, 'truck', 1.2)),
  busin: mk(Z.S_busin, (v) => C(v, [0, 1.0, -1.6], [0.35, 0.55, 3.4], 50, 'push', 0.25)),
  busback: mk(Z.S_busin, (v) => C(v, [0, 1.3, 0.6], [0.25, 0.3, -6.6], 50, 'push', 0.2)),
  seat: mk(Z.S_busin, (v) => CZ(v, [-0.89, 0.62, -0.35], [0.95, 0.85, 0.65], 46, 'push', 0.2)),
  drawing: mk(Z.S_drawing, (v) => C(v, [0, 1.02, -0.42], [0.05, 0.5, 0.75], 40, 'push', 0.15)),
  giraffes: mk(Z.S_giraffes, (v) => C(v, [-1.0, 2.0, -3.8], [3.4, 0.2, 8.6], 48, 'truck', 1.2)),
  goats: mk(Z.S_goats, (v) => C(v, [0, 0.6, -5.8], [2.0, 2.4, 6.8], 46, 'push', 0.25)),
  parrots: mk(Z.S_parrots, (v) => C(v, [0, 1.85, -1.7], [0.9, -0.1, 4.6], 44, 'pan', 0.8)),
  pell: mk(Z.S_pell, (v) => C(v, [0.3, 1.5, 0.3], [1.6, 0.15, -3.6], 42, 'truck', 0.7)),
  badge: mk(Z.S_badge, (v) => C(v, [0.12, 1.32, 0.12], [0.5, 0.25, 2.2], 40, 'push', 0.18)),
  zoosign: mk(Z.S_zoosign, (v) => C(v, [0, 3.9, 0], [-1.6, -1.7, 6.5], 44, 'tilt', 0.8)),
  // the walk and the line
  linewalk: mk(Z.S_linewalk, (v) => C(v, [0.1, 1.05, -2.0], [2.6, 0.7, -7.6], 48, 'truck', 1.0)),
  lineback: mk(Z.S_linewalk, (v) => C(v, [0.1, 1.15, -1.5], [-1.4, 0.5, 6.4], 46, 'push', 0.3)),
  feet: mk(Z.S_you, (v) => C(v, [0.2, 0.25, 0.1], [0.9, 0.25, 1.4], 46, 'tilt', 0.5)),
  you: mk(Z.S_you, (v) => C(v, [0.15, 1.02, 0], [0.9, 0.25, 2.8], 42, 'push', 0.2)),
  horn: mk(Z.S_horn, (v) => C(v, [-2.1, 2.75, -1.0], [1.6, -1.2, 2.4], 42, 'tilt', 0.5)),
  lamps: mk(Z.S_horn, (v) => C(v, [0, 2.2, -14], [2.2, -0.9, 18], 46, 'push', 0.2)),
  gorilla: mk(Z.S_gorilla, (v) => C(v, [0.2, 1.0, -0.4], [2.6, 0.3, 2.6], 46, 'arc', 0.3)),
  gorillapov: mk(Z.S_gorilla, (v) => C(v, [0.15, 1.0, 0.8], [1.9, 0.35, -3.6], 46, 'push', 0.2)),
  turnback: mk(Z.S_turnback, (v) => C(v, [0, 1.1, -1.5], [2.2, 0.6, -7.5], 48, 'truck', 0.9)),
  pellend: mk(Z.S_pellend, (v) => C(v, [0.3, 1.6, 0.9], [1.3, 0.1, -2.8], 42, 'push', 0.2)),
  handwrap: mk(Z.S_handwrap, (v) => C(v, [0.0, 0.74, 0.0], [0.3, 0.32, 1.35], 38, 'arc', 0.3)),
  lily: mk(Z.S_lily, (v) => C(v, [0.2, 1.0, 0], [0.5, 0.15, 2.2], 40, 'push', 0.18)),
  lampsoff: mk(Z.S_lampsoff, (v) => C(v, [0, 1.5, 0], [1.2, 0.2, -7.5], 48, 'push', 0.15)),
  pellwalk: mk(Z.S_pellwalk, (v) => C(v, [0.1, 1.35, 0.6], [2.3, 0.35, -3.6], 46, 'truck', 0.7)),
  pellclose: mk(Z.S_pellclose, (v) => C(v, [0.4, 1.42, 0.15], [-1.5, 0.1, 2.1], 42, 'push', 0.18)),
  // the reptile house
  lizhouse: mk(Z.S_lizhouse, (v) => C(v, [0, 1.1, -3.0], [0.9, 0.8, 7.6], 50, 'push', 0.25)),
  tank: mk(Z.S_tank, (v) => C(v, [-2.6, 1.0, 1.2], [2.1, 0.3, 0.3], 44, 'truck', 0.5)),
  croc: mk(Z.S_croc, (v) => C(v, [3.4, 0.45, -4.6], [-1.9, 0.55, 1.0], 42, 'push', 0.2)),
  glassghost: mk(Z.S_glassghost, (v) => C(v, [-2.3, 1.3, -5.6], [2.2, 0.15, 1.6], 44, 'push', 0.22)),
  tiles: mk(Z.S_tiles, (v) => C(v, [0, 0.1, -0.7], [0.1, 1.4, 1.5], 50, 'dolly', undefined, { p2: [0.1, 1.5, 0.2] })),
  // the cafe and the petting barn
  cafe: mk(Z.S_cafe, (v) => C(v, [-0.2, 1.5, -2.6], [2.6, 0.3, 8.6], 46, 'truck', 1.0)),
  hale: mk(Z.S_hale, (v) => C(v, [-3.0, 1.1, -3.6], [0.7, 0.3, 3.6], 42, 'push', 0.2)),
  barn: mk(Z.S_barn, (v) => C(v, [-0.6, 0.9, -2.2], [3.6, 0.7, 8.0], 46, 'truck', 1.0)),
  goat: mk(Z.S_goat, (v) => C(v, [0.25, 0.45, -1.45], [-0.9, 0.6, -2.0], 42, 'arc', 0.3)),
  scream: mk(Z.S_scream, (v) => C(v, [0, 2.8, -12], [0.6, -1.0, 20], 50, 'vertigo', 0.3)),
  heads: mk(Z.S_heads, (v) => C(v, [-8.4, 1.1, 1.0], [6.4, 0.15, 1.6], 46, 'push', 0.2)),
  // the night house
  nh: mk(Z.S_nh, (v) => C(v, [0, 0.9, -4], [0.6, 0.7, 8.5], 50, 'push', 0.25)),
  feather: mk(Z.S_feather, (v) => C(v, [-0.1, 1.05, 0], [0.85, 0.15, 1.25], 40, 'push', 0.15)),
  bats: mk(Z.S_bats, (v) => C(v, [0, 3.1, -1.5], [0.4, -1.7, 3.2], 50, 'pan', 0.6)),
  // the African Plains
  fence: mk(Z.S_fence, (v) => C(v, [-1.2, 1.3, 2.2], [1.8, 0.2, 4.6], 42, 'push', 0.2)),
  kidrow: mk(Z.S_kidrow, (v) => C(v, [0, 1.25, -2.8], [1.9, 0.7, 7.0], 48, 'arc', 0.25)),
  count: mk(Z.S_kidrow, (v) => C(v, [0.3, 1.35, -1.4], [-1.6, 0.2, 3.4], 44, 'truck', 0.6)),
  youcount: mk(Z.S_kidrow, (v) => C(v, [0.9, 1.1, -2.45], [-0.4, 0.15, 2.5], 42, 'push', 0.2)),
  claws: mk(Z.S_kidrow, (v) => C(v, [-2.5, 1.6, -5.0], [1.0, 0.1, 3.6], 44, 'pan', 0.7)),
  pellhand: mk(Z.S_pellhand, (v) => C(v, [0, 1.12, 0.15], [0.45, 0.15, 0.85], 40, 'push', 0.15)),
  beam: mk(Z.S_beam, (v) => C(v, [-5, 6.0, -14], [6.4, -4.6, 18], 54, 'tilt', 0.6)),
  // the run
  dash: mk(Z.S_dash, (v, t, len) => ({ p: [0.9, 1.35, 1.6], l: [0.2, 1.0, -2], l2: [0.2, 1.0, -2 - 2.6 * len], fov: 48, move: 'follow', breath: 1.4, shake: 0.35 })),
  chase: mk(Z.S_chase, (v) => C(v, [0, 1.5, 3.0], [0.9, -0.6, -7.5], 50, 'pull', 0.3, { shake: 0.3 })),
  catout: mk(Z.S_catout, (v) => C(v, [0, 1.8, -2.5], [2.0, 0.2, 11], 46, 'push', 0.3)),
  // home
  home: mk(Z.S_home, (v) => C(v, [0, 1.0, 1.0], [2.4, 0.5, 6.5], 46, 'arc', 0.3)),
  fridge: mk(Z.S_fridge, (v) => C(v, [-1.5, 1.25, -2.4], [2.6, 0.25, 4.2], 44, 'push', 0.25)),
  slip: mk(Z.S_fridge, (v) => C(v, [-1.68, 1.28, -2.2], [0.12, 0.05, 0.62], 36, 'push', 0.12)),
  end: EndScreen3,
};
(SETS.end as any).cam = endCam;
