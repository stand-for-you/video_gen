import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { CamRig, camAt, CamSpec } from './k3/Cam';
import { FPS, PAL, V3 } from './k3/core';
import { setInkResolution } from './k3/ink';
import { Night, Ground, Grass, Mist, Flakes } from './k3/World';
import { Forest } from './k3/Nature';
import { Room, Bed, Shelf, Chair, Table, Rug } from './k3/Interior';
import { Person, Pose, Expr } from './k3/Person';
import { Creature, MONSTER, MONSTER_LIVING } from './k3/Creature';
import { MonsterIntro, introCam, INTRO_BEATS, flashK } from './k3/Intro';
import { jawAt, Words } from './k3/Lips';
import { CAST3, CREAT3, GHOST3 } from './Cast3D';
import {
  JACK, MITCH, EDWIN, DOCTOR,
  MitchBedroom, KitchenMorning, HospitalExam, SuburbanHallway, MidnightWoods, ArchiveDesk,
} from './EyelessJackKit';

// ===== KIT LAB 3D (engine v0.5). Plate i is at frame i*100:
const W = 1920, H = 1080;
type Plate = (t: number, len: number) => { cam: CamSpec; node: React.ReactNode };
const ROW_1 = ['noah', 'mira', 'elias', 'rose', 'sam', 'lily'];
const ROW_2 = ['dale', 'isla', 'erik', 'tom', 'mckenzie', 'agnes'];
const ROW_3 = ['terence', 'lyra', 'matthew'];
const POSES: Pose[] = ['idle', 'walk', 'run', 'point', 'cover', 'cower', 'recoil', 'kneel', 'sit', 'crouch', 'scream', 'hold'];
const EXPRS: Expr[] = ['calm', 'fear', 'scream', 'sad', 'angry', 'shock', 'smile', 'sleepy', 'pain', 'determined'];
const Stage = ({ t }: { t: number }) => (<>
  <Night t={t} density={0.012} amb={0.85} moonI={2.8} hemi={1.1} rim={0.9} fill={0.7} />
  <directionalLight position={[0, 5, 14]} intensity={1.5} color="#cfdaf2" />
  <Ground flat={34} /><Mist t={t} n={6} o={0.05} y={0.3} />
</>);
const IntroRoom = ({ t, person = true }: { t: number; person?: boolean }) => (<>
  <Night t={t} indoor density={0.035} amb={0.5} moonI={0.9} rim={0.5} fill={0.3} disc={null} stars={false} fog="#1e2a34" />
  <Room w={6.4} d={6.0} h={2.8} wall="plank" wallC="#8a8f8c" floorC="#6a5a48" t={t} window={{ x: -1.6, moon: true }} beams={false} />
  <Bed at={[-1.5, 0, 0.5]} t={t} c="#4a4a52" blanket="#53606a" bump={person ? 1 : 0} w={1.25} />
  <Shelf at={[-3.0, 0, -0.8]} rot={Math.PI / 2} w={1.1} h={1.3} rows={2} seed={4} />
  <Rug at={[0.4, 0, 1.6]} w={1.8} d={1.2} c="#3d4a4a" c2="#5a6a62" />
  {person && <Person s={CAST3.noah} at={[-1.5, 0.62, 0.35]} rot={0} t={t} pose="sleep" expr="sleepy" seed={3} />}
</>);
const SAY: Words = { units: [{ s: 0, e: 3.2, who: 'nar', words: [
  { w: 'Something', s: 0.00, e: 0.52 }, { w: 'was', s: 0.56, e: 0.76 }, { w: 'standing', s: 0.80, e: 1.30 },
  { w: 'in', s: 1.34, e: 1.46 }, { w: 'the', s: 1.50, e: 1.62 }, { w: 'doorway.', s: 1.66, e: 2.30 },
  { w: 'It', s: 2.50, e: 2.64 }, { w: 'moved.', s: 2.68, e: 3.20 },
] }] };
const plates: Plate[] = [
  (t) => ({ cam: { p: [0, 1.5, 7.2], l: [0, 1.0, 0], fov: 38, move: 'truck', amt: 1.2 }, node: <>
    <Stage t={t} />
    {ROW_1.map((k, i) => <Person key={k} s={CAST3[k]} at={[-3.1 + i * 1.25, 0, 0]} rot={0} t={t + i} seed={i + 1} pose="idle" expr="calm" />)}
  </> }),
  (t) => ({ cam: { p: [0, 1.5, 7.6], l: [0, 1.0, 0], fov: 40, move: 'truck', amt: 1.2, dir: -1 }, node: <>
    <Stage t={t} />
    {ROW_2.map((k, i) => <Person key={k} s={CAST3[k]} at={[-3.3 + i * 1.3, 0, 0]} rot={0} t={t + i * 1.4} seed={i + 7} pose="idle" expr="calm" />)}
    {ROW_3.map((k, i) => <Person key={k} s={CAST3[k]} at={[-1.3 + i * 1.3, 0, -2.3]} rot={0} t={t + i * 2.1} seed={i + 14} pose="idle" expr="calm" />)}
  </> }),
  (t) => ({ cam: { p: [0.35, 1.6, 6.0], l: [0.3, 1.25, -0.2], fov: 38, move: 'push', amt: 0.18 }, node: <>
    <Stage t={t} />
    <Person s={CAST3.noah} at={[-1.7, 0, 0.3]} rot={0.3} t={t} pose="idle" expr="fear" seed={2} />
    {['woman', 'grinner', 'child'].map((k, i) => <Person key={k} s={GHOST3[k]} at={[0.2 + i * 1.15, 0, -0.5]} rot={0} t={t + i * 2} seed={10 + i} pose="idle" expr="calm" />)}
    <Mist t={t} y={0.3} n={10} o={0.08} />
  </> }),
  (t) => ({ cam: { p: [0.5, 1.6, 6.5], l: [0, 1.5, 0], fov: 40, move: 'orbit', amt: 0.3 }, node: <>
    <Night t={t} density={0.035} />
    <Ground flat={24} />
    <Forest t={t} n={24} area={[-16, 16, -22, -5]} />
    <Creature c={CREAT3.monster} at={[-1.5, 0, 0]} rot={0.25} t={t} pose="stand" />
    <Creature c={CREAT3.monsterLiving} at={[1.6, 0, 0]} rot={-0.2} t={t + 3} pose="stand" seed={9} />
    <Person s={CAST3.noah} at={[3.4, 0, 0.6]} rot={-0.4} t={t} pose="idle" expr="fear" seed={2} />
    <Grass t={t} n={600} area={[-8, 8, -6, 4]} />
    <Mist t={t} y={0.25} n={12} o={0.12} />
  </> }),
  (t) => ({ cam: { p: [0, 2.3, 11], l: [0, 1.05, -1.2], fov: 36, move: 'push', amt: 0.14 }, node: <>
    <Stage t={t} />
    {POSES.map((p, i) => <Person key={p} s={CAST3.noah} at={[-4.75 + (i % 6) * 1.9, 0, i < 6 ? 1.0 : -3.4]} rot={0.15} t={t + i * 0.7} seed={i + 1} pose={p} expr="calm" travel={false} />)}
  </> }),
  (t) => ({ cam: { p: [0, 1.72, 6.2], l: [0, 1.5, -1.2], fov: 34, move: 'push', amt: 0.12 }, node: <>
    <Stage t={t} />
    {EXPRS.map((e, i) => <Person key={e} s={i % 2 ? CAST3.mira : CAST3.noah} at={[(i < 5 ? -2.5 + i * 1.25 : -1.88 + (i - 5) * 1.25), 0, i < 5 ? 0 : -2.6]} rot={0.1} t={t + i * 0.9} seed={i + 2} pose="idle" expr={e} />)}
  </> }),
  (t) => ({ cam: { p: [0.1, 1.62, 1.5], l: [0, 1.56, 0], fov: 38, move: 'hold', breath: 0.5 }, node: <>
    <Stage t={t} />
    <Person s={CAST3.noah} at={[0, 0, 0]} rot={0.08} t={t} pose="idle" expr="calm" seed={2} talk={jawAt(SAY, t)} />
  </> }),
  ...INTRO_BEATS.map((beat): Plate => (t, len) => {
    const bedside = beat === 'over' || beat === 'sockets';
    const at: V3 = bedside ? [0.45, 0, 0.5] : [0.3, 0, -0.5];
    const rot = bedside ? -Math.PI / 2 : 0.25;
    const k = beat === 'lunge' ? flashK(t, len * 0.78, 0.9) : 0;
    return { cam: introCam(beat, at, CREAT3.monster.height, rot), node: <>
      <IntroRoom t={t} person={bedside || beat === 'lunge'} />
      <MonsterIntro c={CREAT3.monster} beat={beat} t={t} len={len} at={at} rot={rot} />
      {k > 0 && <pointLight position={[0.1, 1.3, 1.4]} intensity={14 * k} distance={9} decay={1.2} color="#ffffff" />}
    </> };
  }),
  // 14 Kit p creature & cast comparison (Eyeless Jack + Mitch + Edwin + Doctor)
  (t) => ({ cam: { p: [0.3, 1.45, 5.2], l: [0.1, 1.25, -0.3], fov: 40, move: 'orbit', amt: 0.2 }, node: <>
    <Stage t={t} />
    <Person s={MITCH} at={[-2.2, 0, 0.4]} rot={0.25} t={t} pose="recoil" expr="fear" seed={3} />
    <Person s={EDWIN} at={[-0.9, 0, 0.3]} rot={0.15} t={t + 1} pose="idle" expr="calm" seed={8} />
    <Person s={DOCTOR} at={[0.3, 0, 0.3]} rot={-0.1} t={t + 2} pose="point" expr="sad" seed={6} />
    <Creature c={JACK} at={[1.9, 0, -0.2]} rot={-0.28} t={t} pose="stand" seed={9} />
  </> }),
  // 15 Bedroom + Bedside Jack over
  (t) => ({ cam: { p: [0.8, 1.45, 3.2], l: [-0.2, 1.0, 0], fov: 46, move: 'push', amt: 0.2 }, node: <>
    <Night t={t} indoor density={0.025} amb={0.72} moonI={1.1} moonC="#8cb0e0" disc={null} stars={false} fog="#151f30" />
    <MitchBedroom t={t} lamp={0} winOpen bump={0.9} tar />
    <Creature c={JACK} at={[0.15, 0, 0.25]} rot={-Math.PI / 2} t={t} pose="bend" seed={9} />
    <pointLight position={[-0.45, 1.65, 0.85]} intensity={2.4} distance={5.5} color="#8ab4f2" />
  </> }),
  // 16 Kitchen spill morning
  (t) => ({ cam: { p: [1.9, 1.55, 2.8], l: [0.1, 1.05, 0], fov: 44, move: 'arc', amt: 0.2 }, node: <>
    <Night t={t} indoor density={0.015} amb={0.92} moonI={1.25} disc={null} stars={false} fog="#2b333e" />
    <KitchenMorning t={t} spill />
    <Person s={EDWIN} at={[-0.45, 0, -0.35]} rot={0.4} t={t} pose="recoil" expr="shock" seed={8} />
  </> }),
  // 17 Hospital Exam Room + Lightbox
  (t) => ({ cam: { p: [1.5, 1.5, 3.2], l: [0.1, 1.2, -0.2], fov: 44, move: 'orbit', amt: 0.2 }, node: <>
    <Night t={t} indoor density={0.018} amb={0.86} moonI={1.0} disc={null} stars={false} fog="#1d2b35" />
    <HospitalExam t={t} />
    <Person s={DOCTOR} at={[0.95, 0, 0.35]} rot={-1.15} t={t} pose="idle" expr="sad" seed={6} />
  </> }),
  // 18 Hallway blood aftermath + Midnight Woods
  (t) => ({ cam: { p: [0.35, 1.46, 3.2], l: [0.05, 1.05, -2.5], fov: 46, move: 'push', amt: 0.2 }, node: <>
    <Night t={t} indoor density={0.025} amb={0.76} moonI={0.95} disc={null} stars={false} fog="#151f30" />
    <SuburbanHallway t={t} blood />
    <Person s={MITCH} at={[-0.25, 0, 0.55]} rot={Math.PI - 0.15} t={t} pose="recoil" expr="shock" seed={3} />
  </> }),
  // 19 Archive Desk portrait
  (t) => ({ cam: { p: [0.7, 1.45, 1.9], l: [0, 1.08, -0.82], fov: 44, move: 'arc', amt: 0.22 }, node: <>
    <Night t={t} indoor density={0.024} amb={0.76} moonI={0.95} disc={null} stars={false} fog="#121a28" />
    <ArchiveDesk t={t} mode="portrait" />
  </> }),
];
export const Lab3: React.FC = () => {
  const i = useCurrentFrame(); const p = Math.min(Math.floor(i / 100), plates.length - 1); const f = i % 100;
  const len = 100 / FPS; const t = f / FPS;
  const pl = plates[p](t + (p < 6 ? 1.2 : 0), len);
  const cs = camAt(pl.cam, t, len); setInkResolution(H);
  return (
    <AbsoluteFill style={{ background: '#05070b' }}>
      <ThreeCanvas linear={false} width={W} height={H} camera={{ fov: cs.fov, position: cs.pos }} gl={{ antialias: true }}>
        <CamRig s={cs} W={W} H={H} />
        {pl.node}
      </ThreeCanvas>
      <AbsoluteFill style={{ pointerEvents: 'none', background: 'radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.3) 100%)' }} />
    </AbsoluteFill>
  );
};
export const LAB3_PLATES = plates.length;
export const LAB3_NAMES = ['cast-front', 'cast-rest', 'ghosts', 'creature', 'poses', 'expressions', 'lipsync', ...INTRO_BEATS.map((b) => 'intro-' + b), 'ej-cast', 'ej-bedroom', 'ej-kitchen', 'ej-hospital', 'ej-hallway', 'ej-archive'];
export const _lab3 = { Chair, Table, Flakes, PAL, MONSTER, MONSTER_LIVING, MidnightWoods };
