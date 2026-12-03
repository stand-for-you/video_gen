import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { CamRig, camAt, CamSpec } from './k3/Cam';
import { FPS, V3 } from './k3/core';
import { setInkResolution } from './k3/ink';
import { Night, Ground, Mist } from './k3/World';
import { Person, heightOf } from './k3/Person';
import { CAST3, GHOST3 } from './Cast3D';
// ===== THE CHARACTER SHEET (engine v0.5). ONE cast member per plate, turned through four views, with their real
// measurements printed above. Plate i is at frame i * 100:
//     node tools/preview.mjs Chars 0 100 200 300 ...        (or: npx remotion still src/index.ts Chars out.png --frame=N)
// This is the sheet to look at when casting a story, and the sheet to check a costume spread against: if a story's
// clothes change makes somebody unrecognisable, it shows here first. The line-ups in Lab3 show the cast TOGETHER (so
// heights can be compared); this shows each person ALONE, big enough to judge the face.
const W = 1920, H = 1080;
// the permanent cast first, then the three ghosts - the order a story reads them in
const IDS = [...Object.keys(CAST3).map((k) => ({ k, ghost: false })), ...Object.keys(GHOST3).map((k) => ({ k, ghost: true }))];
const VIEWS: { rot: number; name: string }[] = [
  { rot: 0, name: 'FRONT' }, { rot: 0.85, name: 'THREE-QUARTER' }, { rot: Math.PI / 2, name: 'SIDE' }, { rot: Math.PI, name: 'BACK' },
];
export const CHAR_PLATES = IDS.length;
export const CHAR_NAMES = IDS.map((x) => x.k);

export const CharSheet: React.FC = () => {
  const i = useCurrentFrame();
  const p = Math.min(Math.floor(i / 100), IDS.length - 1), f = i % 100;
  const t = f / FPS + 1.2;                       // start settled: a sheet is not a performance
  const { k, ghost } = IDS[p];
  const s = ghost ? GHOST3[k] : CAST3[k];
  const h = heightOf(s);
  // The turnaround is the front row, the three faces sit behind it. The camera is SYMMETRIC (dead centre, looking straight
  // down the middle) and only holds: a sheet has to frame the same way on every plate, so a sideways move is wrong here -
  // it would shift the figures depending on which frame of the plate got grabbed.
  const cam: CamSpec = { p: [0, h * 0.62, 3.95], l: [0, h * 0.5, 0], fov: 44, move: 'hold', breath: 0.6 };
  const cs = camAt(cam, t, 100 / FPS);
  setInkResolution(H);
  const row = (x: number) => x * 1.4 - 2.1;
  return (
    <AbsoluteFill style={{ background: '#05070b' }}>
      <ThreeCanvas linear={false} width={W} height={H} camera={{ fov: cs.fov, position: cs.pos }} gl={{ antialias: true }}>
        <CamRig s={cs} W={W} H={H} />
        <Night t={t} density={0.012} amb={0.85} moonI={2.8} hemi={1.1} rim={0.9} fill={0.7} disc={null} stars={false} />
        <directionalLight position={[0, 5, 14]} intensity={1.5} color="#cfdaf2" />
        <Ground flat={30} />
        <Mist t={t} n={5} o={0.05} y={0.3} />
        {VIEWS.map((v, j) => (
          <Person key={v.name} s={s} at={[row(j), 0, 0] as V3} rot={v.rot} t={t + j * 0.8} seed={j + 2} pose="idle" expr="calm" />
        ))}
      </ThreeCanvas>
      <AbsoluteFill style={{ pointerEvents: 'none', background: 'radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 58%, rgba(0,0,0,0.3) 100%)' }} />
      <div style={{ position: 'absolute', left: 54, top: 44, fontFamily: 'Lora, Georgia, serif', color: '#f2e6cf' }}>
        <div style={{ fontSize: 15, letterSpacing: 4, opacity: 0.6, textTransform: 'uppercase' }}>
          {ghost ? 'Channel ghost' : 'Permanent cast'} · {p + 1} of {IDS.length}
        </div>
        <div style={{ fontSize: 54, fontWeight: 700, lineHeight: 1.1, marginTop: 6 }}>{s.name}</div>
        <div style={{ fontFamily: 'ui-monospace, monospace', fontSize: 17, opacity: 0.78, marginTop: 8 }}>
          {k} · {h.toFixed(2)} m · {s.kid ? 'child' : s.age === 3 ? 'old' : s.age === 0 ? 'young' : 'adult'} · {s.hairStyle} hair · {s.jaw ?? 'soft'} jaw
          {s.acc?.length ? ' · ' + s.acc.join(', ') : ''}
        </div>
      </div>
      <div style={{ position: 'absolute', left: 54, bottom: 38, display: 'flex', gap: 26, fontFamily: 'ui-monospace, monospace', fontSize: 14, color: '#cfd8e6', opacity: 0.72 }}>
        {VIEWS.map((v) => <span key={v.name}>{v.name}</span>)}
        <span style={{ marginLeft: 'auto', opacity: 0.8 }}>expressions: Lab3 plate 5</span>
      </div>
    </AbsoluteFill>
  );
};
