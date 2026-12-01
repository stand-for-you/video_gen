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
import { MonsterIntro, introCam, INTRO_BEATS, flashK, CreatureLight } from './k3/Intro';
import { CAST3, CREAT3, GHOST3 } from './Cast3D';
import {
  KIT, BOY, TEEN, ADULT, MOM, MAN, sleepY, Ickbarr,
  ChildBedroom, SewingKitchen, NightmareForest, SuburbanStreet, ParkingGarage, Apartment22,
} from './ICK';
// ===== KIT LAB 3D (engine v0.5). Plate i is at frame i*100:
//     npx remotion still src/index.ts Lab3 qa/lab3/pN.png --frame=N*100
// Plates 0-5 are the FIXED inherited material (the permanent cast, the ghosts, the creature, the pose and expression sheets)
// and plates 6+ are the seven beats of the monster intro, each with its own real reveal camera.
// LOOK at these before drawing any set: this is the agreed look of the people and of the monster, and it never changes per story.
const W = 1920, H = 1080;
type Plate = (t: number, len: number) => { cam: CamSpec; node: React.ReactNode };
const ROW_1 = ['noah', 'mira', 'elias', 'rose', 'sam', 'lily'];
const ROW_2 = ['dale', 'isla', 'erik', 'tom', 'mckenzie', 'agnes'];
const ROW_3 = ['terence', 'lyra', 'matthew'];
const POSES: Pose[] = ['idle', 'walk', 'run', 'point', 'cover', 'cower', 'recoil', 'kneel', 'sit', 'crouch', 'scream', 'hold'];
const EXPRS: Expr[] = ['calm', 'fear', 'scream', 'sad', 'angry', 'shock', 'smile', 'sleepy', 'pain', 'determined'];
// A plain moonlit stage for the sheets: flat ground, light fog, nothing to read but the people.
// It is lit brighter than a real night shot on purpose - a sheet is for JUDGING the models, so the faces, the hands and the
// clothes have to be readable. Story sets use the darker Night defaults.
const Stage = ({ t }: { t: number }) => (<>
  <Night t={t} density={0.012} amb={0.85} moonI={2.8} hemi={1.1} rim={0.9} fill={0.7} />
  {/* a straight-on fill from behind the camera. Night's key comes from the side, which is right for a story shot but
      leaves half of every face in shadow - no use on a sheet that exists to be judged. */}
  <directionalLight position={[0, 5, 14]} intensity={1.5} color="#cfdaf2" />
  <Ground flat={34} /><Mist t={t} n={6} o={0.05} y={0.3} />
</>);
// The room the monster intro is tested in: a bed for scale, a window, a shelf, one person asleep.
// It is deliberately a BIG room (6.4 x 6.0). The wide beats ('dark', 'wrong', 'scale') put the camera about 3.5 m back from
// the creature, and in a small 4.6 m room that camera ends up outside the wall looking at blank planks. A set that uses
// those beats has to give the creature that much floor - see the standoff note in src/k3/Intro.tsx.
const IntroRoom = ({ t, person = true }: { t: number; person?: boolean }) => (<>
  <Night t={t} indoor density={0.035} amb={0.5} moonI={0.9} rim={0.5} fill={0.3} disc={null} stars={false} fog="#1e2a34" />
  <Room w={6.4} d={6.0} h={2.8} wall="plank" wallC="#8a8f8c" floorC="#6a5a48" t={t} window={{ x: -1.6, moon: true }} beams={false} />
  <Bed at={[-1.5, 0, 0.5]} t={t} c="#4a4a52" blanket="#53606a" bump={person ? 1 : 0} w={1.25} />
  <Shelf at={[-3.0, 0, -0.8]} rot={Math.PI / 2} w={1.1} h={1.3} rows={2} seed={4} />
  <Rug at={[0.4, 0, 1.6]} w={1.8} d={1.2} c="#3d4a4a" c2="#5a6a62" />
  {person && <Person s={CAST3.noah} at={[-1.5, 0.62, 0.35]} rot={0} t={t} pose="sleep" expr="sleepy" seed={3} />}
</>);
const plates: Plate[] = [
  // 0 the permanent cast, front row: the faces and bodies that never change between videos
  (t) => ({ cam: { p: [0, 1.5, 7.2], l: [0, 1.0, 0], fov: 38, move: 'truck', amt: 1.2 }, node: <>
    <Stage t={t} />
    {ROW_1.map((k, i) => <Person key={k} s={CAST3[k]} at={[-3.1 + i * 1.25, 0, 0]} rot={0} t={t + i} seed={i + 1} pose="idle" expr="calm" />)}
  </> }),
  // 1 the rest of the permanent cast (same faces, period and modern clothes)
  (t) => ({ cam: { p: [0, 1.5, 7.6], l: [0, 1.0, 0], fov: 40, move: 'truck', amt: 1.2, dir: -1 }, node: <>
    <Stage t={t} />
    {ROW_2.map((k, i) => <Person key={k} s={CAST3[k]} at={[-3.3 + i * 1.3, 0, 0]} rot={0} t={t + i * 1.4} seed={i + 7} pose="idle" expr="calm" />)}
    {ROW_3.map((k, i) => <Person key={k} s={CAST3[k]} at={[-1.3 + i * 1.3, 0, -2.3]} rot={0} t={t + i * 2.1} seed={i + 14} pose="idle" expr="calm" />)}
  </> }),
  // 2 the three channel ghosts (pale blue-white skin, hollow black eyes, tear tracks, bare feet) + the hero close for scale
  (t) => ({ cam: { p: [0.35, 1.6, 6.0], l: [0.3, 1.25, -0.2], fov: 38, move: 'push', amt: 0.18 }, node: <>
    <Stage t={t} />
    <Person s={CAST3.noah} at={[-1.7, 0, 0.3]} rot={0.3} t={t} pose="idle" expr="fear" seed={2} />
    {['woman', 'grinner', 'child'].map((k, i) => <Person key={k} s={GHOST3[k]} at={[0.2 + i * 1.15, 0, -0.5]} rot={0} t={t + i * 2} seed={10 + i} pose="idle" expr="calm" />)}
    <Mist t={t} y={0.3} n={10} o={0.08} />
  </> }),
  // 3 the creature model: the ghost form (bare skull, burnt rags, ribs, veins) and the living form (hat, face cloth, coat)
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
  // 4 the POSE SHEET: every human pose the rig can hold, all of them breathing and shifting weight
  // the two rows are set well apart (1.9 m across, 4.4 m deep) so no pose hides behind another - a cramped sheet is useless
  (t) => ({ cam: { p: [0, 2.3, 11], l: [0, 1.05, -1.2], fov: 36, move: 'push', amt: 0.14 }, node: <>
    <Stage t={t} />
    {POSES.map((p, i) => <Person key={p} s={CAST3.noah} at={[-4.75 + (i % 6) * 1.9, 0, i < 6 ? 1.0 : -3.4]} rot={0.15} t={t + i * 0.7} seed={i + 1} pose={p} expr="calm" travel={false} />)}
  </> }),
  // 5 the EXPRESSION SHEET: the ten faces, close enough to read, each still with neck and shoulders in frame
  // five in front, five behind and offset by half a step, so every face has clear air around it
  (t) => ({ cam: { p: [0, 1.72, 6.2], l: [0, 1.5, -1.2], fov: 34, move: 'push', amt: 0.12 }, node: <>
    <Stage t={t} />
    {EXPRS.map((e, i) => <Person key={e} s={i % 2 ? CAST3.mira : CAST3.noah} at={[(i < 5 ? -2.5 + i * 1.25 : -1.88 + (i - 5) * 1.25), 0, i < 5 ? 0 : -2.6]} rot={0.1} t={t + i * 0.9} seed={i + 2} pose="idle" expr={e} />)}
  </> }),
  // 6.. the MONSTER INTRO, one plate per beat, each shot with the real reveal camera from src/k3/Intro.tsx
  ...INTRO_BEATS.map((beat): Plate => (t, len) => {
    // over / sockets: the creature stands beside the bed and leans across it, so it is turned to face the sleeper (-x).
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
  // 13 Ickbarr Bigelsteine: doll form, awakened form, elder form beside Boy, Teen, Adult for scale
  (t) => ({ cam: { p: [0.3, 1.4, 5.8], l: [0.1, 1.15, 0], fov: 40, move: 'arc', amt: 0.25 }, node: <>
    <Stage t={t} />
    <Person s={BOY} at={[-2.2, 0, 0.2]} rot={0.15} t={t} pose="hold" hold="none" expr="calm" seed={1} />
    <Ickbarr at={[-1.4, 0, 0.35]} rot={0.1} t={t} form="doll" pose="stand" jaw={0.25} seed={2} />
    <Ickbarr at={[-0.2, 0, 0]} rot={0.08} t={t} form="awakened" pose="stand" jaw={0.35} seed={3} />
    <Ickbarr at={[1.15, 0, 0]} rot={-0.12} t={t} form="elder" pose="reach" jaw={0.6} seed={4} />
    <Person s={TEEN} at={[2.3, 0, 0.1]} rot={-0.25} t={t} pose="recoil" expr="fear" seed={5} />
  </> }),
  // 14 ChildBedroom: Boy sleeping ON the bed cleanly, nightlight, closet, window face
  (t) => ({ cam: { p: [1.8, 1.45, 3.6], l: [-0.8, 0.9, -0.4], fov: 46, move: 'arc', amt: 0.2 }, node: <>
    <Night t={t} indoor density={0.03} amb={0.55} moonI={0.9} rim={0.45} fill={0.35} disc={null} stars={false} fog={KIT.fog} />
    <ChildBedroom t={t} nightlight={1} closet={0.25} bump={0} windowFace />
    <Person s={BOY} at={[-1.65, sleepY(BOY), 0.55]} rot={0} t={t} pose="sleep" expr="fear" seed={3} />
    <Ickbarr at={[-2.35, 0.0, -1.6]} rot={0.8} t={t} form="doll" pose="stand" seed={7} />
  </> }),
  // 15 SewingKitchen: Mom at sewing machine stitching Ickbarr
  (t) => ({ cam: { p: [1.6, 1.45, 2.8], l: [-0.1, 0.95, 0.1], fov: 44, move: 'push', amt: 0.18 }, node: <>
    <Night t={t} indoor density={0.015} amb={0.75} moonI={0.6} rim={0.5} fill={0.45} disc={null} stars={false} fog={KIT.fog} />
    <SewingKitchen t={t} morning />
    <Person s={MOM} at={[0.0, 0.08, -0.55]} rot={0} t={t} pose="sit" expr="calm" seed={4} />
    <Ickbarr at={[0.32, 0.82, 0.12]} rot={-0.3} t={t} form="doll" pose="sit" seed={9} />
  </> }),
  // 16 NightmareForest: chartreuse lightning + dead canopy + insects
  (t, len) => ({ cam: { p: [0.8, 1.4, 3.4], l: [0, 1.4, -2.5], fov: 48, move: 'arc', amt: 0.3 }, node: <>
    <NightmareForest t={t} len={len} lightning />
    <Person s={TEEN} at={[0, 0, 0.5]} rot={Math.PI} t={t} pose="recoil" expr="fear" seed={8} />
  </> }),
  // 17 ParkingGarage: stranger dropping keys + car taillights
  (t) => ({ cam: { p: [-2.2, 1.4, 3.2], l: [0.4, 0.9, -0.4], fov: 46, move: 'push', amt: 0.25 }, node: <>
    <ParkingGarage t={t} carLights={1} keysFloor />
    <Person s={MAN} at={[0.35, 0, 0.1]} rot={-0.6} t={t} pose="recoil" expr="shock" seed={11} />
    <Person s={ADULT} at={[-1.4, 0, 0.7]} rot={1.1} t={t} pose="walk" travel={false} expr="determined" seed={12} />
  </> }),
  // 18 Apartment22: Ickbarr clinging to the ceiling corner above Narrator (22)
  (t) => ({ cam: { p: [-1.4, 1.35, 2.8], l: [0.9, 1.85, -1.5], fov: 50, move: 'tilt', amt: 0.35 }, node: <>
    <Night t={t} indoor density={0.03} amb={0.5} moonI={0.85} rim={0.5} fill={0.4} disc={null} stars={false} fog={KIT.fog} />
    <Apartment22 t={t} lamp={0.55} dentures />
    <Person s={ADULT} at={[-0.3, 0, 0.6]} rot={2.4} t={t} pose="look" expr="fear" seed={14} />
    <Ickbarr at={[2.35, 2.35, -2.1]} rot={-0.65} rx={0.55} rz={0.25} t={t} form="elder" ceiling jaw={0.55} seed={15} />
    <CreatureLight at={[2.35, 1.7, -2.1]} h={1.8} keyL={3.0} fillL={1.6} c={KIT.cold} c2="#3b6e44" />
  </> }),
];
export const Lab3: React.FC = () => {
  const i = useCurrentFrame(); const p = Math.min(Math.floor(i / 100), plates.length - 1); const f = i % 100;
  // each plate is 100 frames long, so a plate is 100/fps seconds of motion whatever engine.json says
  const len = 100 / FPS; const t = f / FPS;
  const pl = plates[p](t + (p < 6 ? 1.2 : 0), len); // the sheets start settled; the intro beats start at zero
  const cs = camAt(pl.cam, t, len); setInkResolution(H);
  return (
    <AbsoluteFill style={{ background: '#05070b' }}>
      <ThreeCanvas linear={false} width={W} height={H} camera={{ fov: cs.fov, position: cs.pos }} gl={{ antialias: true }}>
        <CamRig s={cs} W={W} H={H} />
        {pl.node}
      </ThreeCanvas>
      {/* a light vignette only: a sheet must stay readable at the edges, where half the models sit */}
      <AbsoluteFill style={{ pointerEvents: 'none', background: 'radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.3) 100%)' }} />
    </AbsoluteFill>
  );
};
export const LAB3_PLATES = plates.length;
export const LAB3_NAMES = ['cast-front', 'cast-rest', 'ghosts', 'creature', 'poses', 'expressions', ...INTRO_BEATS.map((b) => 'intro-' + b), 'ickbarr-scale', 'child-bedroom', 'sewing-kitchen', 'nightmare-forest', 'parking-garage', 'apartment-22'];
export const _lab3 = { Chair, Table, Flakes, PAL, MONSTER, MONSTER_LIVING };
