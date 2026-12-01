import React from 'react';
import { Set3, SetP } from './Stage3';
import { CamSpec, Move } from './k3/Cam';
import { V3 } from './k3/core';
import * as Z from './LabScenes';
// ===== STORY SLOT: the 9:16 sets of "Gateway of the Mind" (kit t), COMPOSED AGAIN for a tall frame (never the 16:9 picture cropped):
// the camera stands closer to the subject's front, looks along the depth of the room (the glass, the rows of the dead recede up the frame)
// and uses a tall field of view; LabScenes gets vert = true and moves side things toward the centre. Imports nothing from SetsL.
// Every name starts with "r" (the gallery rule). Same camera law: always moving, smoothstep, breathing sway.
const FR: Record<string, number> = { wide: 1, waist: 0.66, bust: 0.48, close: 0.36, detail: 0.26 };
const R = (v: any, l: V3, off: V3, fov = 60, move: Move = 'push', amt?: number, extra: Partial<CamSpec> = {}): CamSpec => {
  const k = FR[v?.fr as string] ?? 1; const s = 1 + ((((v?.off ?? 0) * 7) % 5) - 2) * 0.025;
  const yw = v?.yaw ?? 0; if (yw) off = [off[0] * Math.cos(yw) + off[2] * Math.sin(yw), off[1] + (v?.hy ?? 0), -off[0] * Math.sin(yw) + off[2] * Math.cos(yw)]; else if (v?.hy) off = [off[0], off[1] + v.hy, off[2]];
  return { p: [l[0] + off[0] * k * s, l[1] + off[1] * (0.45 + 0.55 * k), l[2] + off[2] * k * s], l, fov, move: (v?.cm as Move) || move, amt, dir: v?.dir ?? 1, breath: 1.0, ...extra };
};
const RZ = (v: any, l: V3, off: V3, fov = 60, move: Move = 'push', amt?: number, extra: Partial<CamSpec> = {}): CamSpec =>
  R({ ...v, fr: 'wide' }, l, off, fov * Math.max(0.4, FR[v?.fr as string] ?? 1), move, amt, extra);
const mk = (S: React.FC<SetP>, cam: (v: any, t: number, len: number) => CamSpec): Set3 => { const f: Set3 = (p: SetP) => <S {...p} />; f.camR = cam; return f; };
const sitting = (v: any) => (v?.apose || 'sit') === 'sit';
const standY = (v: any) => ((({ bust: 1.5, close: 1.55, detail: 1.55 } as any)[v?.fr] ?? 1.1) - (['kneel', 'cower', 'crouch'].includes(v?.apose) ? 0.5 : 0));
export const SETS: Record<string, Set3> = {
  rgate: mk(Z.S_gate, (v) => R(v, [0, 2.6, -8], [1.6, 0.4, 13], 62, 'crane', 0.25)),
  rleave: mk(Z.S_gate, (v) => R(v, [0, 1.3, -0.5], [1.2, 0.3, 5.8], 60, 'pull', 0.25)),
  rbrief: mk(Z.S_brief, (v) => R(v, [-0.3, 1.3, -2.0], [1.0, 0.5, 4.2], 62, 'push', 0.22)),
  rboard: mk(Z.S_brief, (v) => RZ(v, [-0.6, 1.55, -3.9], [0.4, 0.05, 2.8], 56, 'push', 0.2)),
  rkerr: mk(Z.S_kerr, (v) => R(v, [2.2, 1.35, -3.2], [-0.8, 0.3, 2.8], 58, 'arc', 0.25)),
  roffice: mk(Z.S_office, (v) => R(v, [0.1, 1.05, -0.5], [0.7, 0.45, -1.6], 60, 'push', 0.2)),
  rphoto: mk(Z.S_photo, (v) => RZ(v, [0.55, 0.88, -1.05], [-0.4, 0.35, 1.05], 54, 'push', 0.12)),
  rdoors: mk(Z.S_theatre, (v) => R(v, [0, 1.35, 3.2], [0.6, 0.15, 4.0], 58, 'push', 0.22)),
  rtheatre: mk(Z.S_theatre, (v) => R(v, [0, 1.2, -0.6], [1.0, 1.4, 3.2], 62, 'orbit', 0.3)),
  rmonitor: mk(Z.S_monitor, (v) => v?.room === 'theatre' ? RZ(v, [1.6, 1.11, -1.6], [-0.7, 0.15, 1.3], 54, 'push', 0.1) : RZ(v, [1.35, 1.12, -3.9], [-0.75, 0.15, 1.2], 54, 'push', 0.1)),
  rwroom: mk(Z.S_room, (v) => sitting(v) ? R(v, [-1.4, 1.0, -4.7], [1.2, 0.5, 3.4], 60, 'orbit', 0.25) : R(v, [v?.ax ?? 0.2, standY(v), v?.az ?? -3.6], [0.5, 0.4, 3.0], 60, 'push', 0.2)),
  robs: mk(Z.S_obs, (v) => RZ(v, [-0.2, 1.4, -2.8], [0.5, 0.3, 6.0], 62, 'push', 0.2)),
  rglass: mk(Z.S_glass, (v) => R(v, [0.2, v?.apose === 'kneel' ? 1.0 : 1.45, -1.1], [-1.4, 0.15, -2.2], 58, 'push', 0.2)),
  rlog: mk(Z.S_log, (v) => RZ(v, [0.05, 0.8, 0.74], [0.08, 0.8, -0.42], 58, 'push', 0.12)),
  rdrop: mk(Z.S_drop, (v) => RZ(v, [0.15, 1.45, 1.4], [0.3, 0.3, -1.15], 66, 'push', 0.15)),
  rdeck: mk(Z.S_deck, (v) => R(v, [-0.5, 1.4, 0.4], [0.3, 0.4, 1.7], 60, 'push', 0.2)),
  rkerrno: mk(Z.S_refuse, (v) => RZ(v, [-0.2, 1.4, 1.5], [0.3, 0.3, -1.25], 74, 'push', 0.15)),
  rsleep: mk(Z.S_sleep, (v) => R(v, [-1.2, 0.8, -5.0], [1.1, 0.7, 2.2], 58, 'push', 0.2)),
  rteamin: mk(Z.S_rush, (v) => R(v, [1.0, 1.1, -4.4], [-2.6, 0.5, 1.6], 62, 'pan', 0.35)),
  rstraps: mk(Z.S_straps, (v) => R(v, [-0.1, 1.0, -3.3], [1.6, 1.2, 2.4], 60, 'push', 0.2)),
  rturn: mk(Z.S_straps, (v) => R(v, [-0.82, 1.02, -3.25], [0.3, 0.45, 1.75], 54, 'push', 0.15)),
  rdrip: mk(Z.S_straps, (v) => R(v, [-1.0, 1.3, -2.75], [0.8, 0.05, 1.8], 58, 'tilt', 0.15)),
  rturnb: mk(Z.S_straps, (v) => RZ(v, [-0.7, 1.2, -2.9], [-0.4, 0.45, -2.3], 56, 'push', 0.15)),
  rvoid: mk(Z.S_void, (v) => R(v, [0, 1.6, -5], [0.5, 0.4, 8.0], 62, 'push', 0.25)),
  rvoidtop: mk(Z.S_void, (v) => R(v, [0, 0.6, -6], [0.2, 7.5, 9], 62, 'crane', 0.3)),
  rchoir: mk(Z.S_void, (v) => R(v, [0, 1.6, -(v?.near ?? 4) - 0.2], [0.35, 0.1, 2.4], 58, 'push', 0.2)),
  rmargaret: mk(Z.S_void, (v) => RZ(v, [(v?.mx ?? 0.9) * 0.6, 1.55, -(v?.margaret ?? 1.4)], [-1.1, 0.1, 1.9], 60, 'arc', 0.2)),
  rdream: mk(Z.S_dream, (v) => R(v, [0, 0.9, -1.0], [1.2, 1.8, 3.6], 62, 'crane', 0.25)),
};
