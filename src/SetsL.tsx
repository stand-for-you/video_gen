import React from 'react';
import { Set3, SetP } from './Stage3';
import { CamSpec, Move } from './k3/Cam';
import { V3 } from './k3/core';
import * as Z from './LabScenes';
import { EndScreen3, endCam } from './End3';
// ===== STORY SLOT: the 16:9 sets of "Gateway of the Mind" (kit t). Content comes from LabScenes.tsx; every set here owns its 16:9 camera.
// Laws: the camera always moves (smoothstep, breathing sway), the picture shows exactly what the sentence says, never a face alone.
// CAMERA HABIT of this kit: THE OBSERVER'S GLIDE - slow sideways trucks along the one-way glass and slow surveillance push-ins.
// IMPORTANT: no 16:9 set name may start with "r" (the gallery treats r* names as Reel sets).
const FR: Record<string, number> = { wide: 1, waist: 0.62, bust: 0.42, close: 0.3, detail: 0.22 };
export const C = (v: any, l: V3, off: V3, fov = 44, move: Move = 'push', amt?: number, extra: Partial<CamSpec> = {}): CamSpec => {
  const k = FR[v?.fr as string] ?? 1; const s = 1 + ((((v?.off ?? 0) * 7) % 5) - 2) * 0.025;
  const yw = v?.yaw ?? 0; if (yw) off = [off[0] * Math.cos(yw) + off[2] * Math.sin(yw), off[1] + (v?.hy ?? 0), -off[0] * Math.sin(yw) + off[2] * Math.cos(yw)]; else if (v?.hy) off = [off[0], off[1] + v.hy, off[2]];
  return { p: [l[0] + off[0] * k * s, l[1] + off[1] * (0.45 + 0.55 * k), l[2] + off[2] * k * s], l, fov, move: (v?.cm as Move) || move, amt, dir: v?.dir ?? 1, breath: 1.0, ...extra };
};
// ZOOM framing for small spaces: the camera keeps its WIDE place and the lens narrows instead
export const CZ = (v: any, l: V3, off: V3, fov = 44, move: Move = 'push', amt?: number, extra: Partial<CamSpec> = {}): CamSpec =>
  C({ ...v, fr: 'wide' }, l, off, fov * Math.max(0.38, FR[v?.fr as string] ?? 1), move, amt, extra);
const mk = (S: React.FC<SetP>, cam: (v: any, t: number, len: number) => CamSpec): Set3 => { const f: Set3 = (p: SetP) => <S {...p} />; f.cam = cam; return f; };
const sitting = (v: any) => (v?.apose || 'sit') === 'sit';
// standing Arthur: aim at the head for tight framings (the bandaged face must be in the picture), lower when he kneels or cowers
const standY = (v: any) => ((({ bust: 1.5, close: 1.55, detail: 1.55 } as any)[v?.fr] ?? 1.1) - (['kneel', 'cower', 'crouch'].includes(v?.apose) ? 0.5 : 0));
export const SETS: Record<string, Set3> = {
  // outside
  gate: mk(Z.S_gate, (v) => C(v, [0, 2.0, -6], [3.4, 0.7, 14], 44, 'crane', 0.25)),
  leave: mk(Z.S_gate, (v) => C(v, [0, 1.2, -1], [2.6, 0.4, 6.5], 44, 'truck', 0.7)),
  // the briefing room
  brief: mk(Z.S_brief, (v) => C(v, [-0.6, 1.3, -2.3], [2.4, 0.6, 3.8], 46, 'truck', 0.6)),
  board: mk(Z.S_brief, (v) => CZ(v, [-0.5, 1.6, -3.9], [0.7, 0.05, 2.6], 44, 'push', 0.2)),
  kerr: mk(Z.S_kerr, (v) => C(v, [2.4, 1.35, -3.3], [-1.7, 0.3, 2.6], 44, 'arc', 0.3)),
  // the office
  office: mk(Z.S_office, (v) => C(v, [0.05, 1.0, -0.5], [1.3, 0.5, -1.5], 46, 'push', 0.2)),
  photo: mk(Z.S_photo, (v) => CZ(v, [0.55, 0.88, -1.05], [-0.45, 0.35, 1.05], 40, 'push', 0.12)),
  // the theatre (no cutting is ever shown)
  doors: mk(Z.S_theatre, (v) => C(v, [0, 1.3, 3.2], [1.2, 0.2, 4.2], 44, 'push', 0.22)),
  theatre: mk(Z.S_theatre, (v) => C(v, [0, 1.1, -0.6], [2.2, 1.3, 3.0], 46, 'orbit', 0.35)),
  monitor: mk(Z.S_monitor, (v) => v?.room === 'theatre' ? CZ(v, [1.6, 1.11, -1.6], [-0.75, 0.15, 1.35], 40, 'push', 0.1) : CZ(v, [1.35, 1.12, -3.9], [-0.8, 0.15, 1.25], 40, 'push', 0.1)),
  // the white room and the observation room
  wroom: mk(Z.S_room, (v) => sitting(v) ? C(v, [-1.3, 1.0, -4.6], [2.2, 0.5, 3.6], 46, 'orbit', 0.3) : C(v, [v?.ax ?? 0.3, standY(v), v?.az ?? -3.6], [1.0, 0.4, 3.0], 46, 'push', 0.2)),
  obs: mk(Z.S_obs, (v) => CZ(v, [-0.4, 1.3, -2.8], [1.0, 0.4, 6.0], 50, 'truck', 0.8)),
  glass: mk(Z.S_glass, (v) => C(v, [0.45, v?.apose === 'kneel' ? 0.95 : 1.4, -1.1], [-2.2, 0.2, -2.0], 46, 'push', 0.2)),
  log: mk(Z.S_log, (v) => CZ(v, [0.05, 0.8, 0.74], [0.1, 0.75, -0.42], 46, 'push', 0.12)),
  drop: mk(Z.S_drop, (v) => CZ(v, [0.2, 1.45, 1.4], [0.5, 0.3, -1.15], 62, 'push', 0.15)),
  deck: mk(Z.S_deck, (v) => C(v, [-0.4, 1.3, 0.4], [0.5, 0.5, 1.6], 46, 'push', 0.2)),
  kerrno: mk(Z.S_refuse, (v) => CZ(v, [-0.3, 1.4, 1.5], [0.6, 0.3, -1.25], 64, 'push', 0.15)),
  sleep: mk(Z.S_sleep, (v) => C(v, [-1.4, 0.75, -5.1], [2.2, 0.6, 2.0], 44, 'push', 0.2)),
  teamin: mk(Z.S_rush, (v) => C(v, [1.2, 1.1, -4.4], [-3.2, 0.6, 2.6], 50, 'pan', 0.4)),
  straps: mk(Z.S_straps, (v) => C(v, [-0.2, 1.0, -3.3], [2.6, 1.0, 2.2], 46, 'push', 0.2)),
  turn: mk(Z.S_straps, (v) => C(v, [-0.82, 1.02, -3.25], [0.45, 0.45, 1.75], 42, 'push', 0.15)),
  drip: mk(Z.S_straps, (v) => C(v, [-1.0, 1.3, -2.75], [1.0, 0.05, 1.7], 44, 'tilt', 0.15)),
  turnb: mk(Z.S_straps, (v) => CZ(v, [-0.7, 1.15, -2.8], [-0.8, 0.5, -2.4], 44, 'push', 0.15)),
  // inside his mind
  void: mk(Z.S_void, (v) => C(v, [0, 1.3, -4], [1.2, 0.6, 8.5], 46, 'truck', 0.7)),
  voidtop: mk(Z.S_void, (v) => C(v, [0, 0.5, -6], [0.4, 7.0, 10], 48, 'crane', 0.3)),
  choir: mk(Z.S_void, (v) => C(v, [0, 1.6, -(v?.near ?? 4) - 0.2], [0.7, 0.1, 2.3], 44, 'truck', 0.5)),
  margaret: mk(Z.S_void, (v) => ['bust', 'close', 'detail'].includes(v?.fr) ? C(v, [v?.mx ?? 0.9, 1.62, -(v?.margaret ?? 1.4)], [-1.2, 0.0, 1.5], 44, 'arc', 0.25) : C(v, [0.45, 1.6, -0.7], [-2.7, 0.05, -0.5], 46, 'arc', 0.3)),
  dream: mk(Z.S_dream, (v) => C(v, [0, 0.9, -1.2], [2.6, 1.6, 3.4], 50, 'crane', 0.25)),
  // the end screen (long video only)
  end: Object.assign(EndScreen3, { cam: endCam }) as Set3,
};
