import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Set3, SetP } from './Stage3';
import { CamSpec } from './k3/Cam';
import { V3, M, ss } from './k3/core';
import { Night, Ground, Mist } from './k3/World';
import { Forest, DeadTree } from './k3/Nature';
import { Table } from './k3/Interior';
import { Person } from './k3/Person';
import { introCam, CreatureLight, IntroBeat, flashK } from './k3/Intro';
import {
  KIT, BOY, BOY_DAY, TEEN, ADULT, ADULT_HOME, MOM, SIS, MAN, sleepY,
  ICK_SPEC, Ickbarr, IckbarrIntro, ToothPile, DentureGlass, CarKeys,
  ChildBedroom, SewingKitchen, NightmareForest, SuburbanStreet, ParkingGarage, Apartment22, d,
} from './ICK';

// =============================================================================================================
//  9:16 REEL 3D SETS (src/SetsR.tsx) — DRAWN AGAIN FOR VERTICAL PORTRAIT (no import from SetsL.tsx!).
//  Subjects & tags sit in upper-middle (y ~ 220..1380) so burned-in captions at y ~ 1490 never cover faces.
// =============================================================================================================

export const rapt_ceiling: Set3 = ({ t, v, tag }: SetP) => {
  if (v?.tag === 'eyes') tag({ at: [1.7, 2.48, -2.0], text: 'WHITE BUTTON EYES', side: -1, at2: 0.25 });
  if (v?.tag === 'teeth') tag({ at: [1.75, 2.32, -1.92], text: 'RAZOR TEETH', side: -1, at2: 0.45 });
  return (<>
    <Night t={t} indoor density={0.025} amb={0.94} hemi={0.95} moonI={1.35} rim={0.85} fill={0.68} disc={null} stars={false} fog={KIT.fog} />
    <Apartment22 t={t} lamp={v?.lamp ?? 0.72} dentures />
    <pointLight position={[0.7, 2.15, -1.0]} intensity={2.8} distance={7.5} decay={1.4} color={KIT.cold} />
    {v?.hero !== false && <Person s={v?.coat ? ADULT : ADULT_HOME} at={[-0.1, 0, 0.45]} rot={2.5} t={t} pose={v?.pose || 'look'} expr={v?.expr || 'fear'} seed={14} />}
    <Ickbarr at={[1.78, 2.48, -2.05]} rot={-0.65} rx={0.55} rz={0.2} t={t} form="elder" ceiling jaw={0.6} seed={15} />
    <CreatureLight at={[1.78, 1.85, -2.05]} h={1.8} keyL={3.8} fillL={2.2} c={KIT.cold} c2="#3b6e44" />
  </>);
};
rapt_ceiling.cam = (v): CamSpec => ({
  p: v?.fr === 'close' ? [0.05, 2.32, 0.48] : [-0.85, 1.38, d(v, 3.0) + 0.3],
  l: v?.fr === 'close' ? [1.55, 2.66, -1.75] : [0.75, 1.55, -1.3],
  fov: v?.fr === 'close' ? 54 : 62,
  move: v?.cm || 'arc',
  amt: 0.3,
  dir: v?.dir ?? 1,
});

export const rapt_room: Set3 = ({ t, v, tag }: SetP) => {
  if (v?.tag === 'dentures') tag({ at: [-0.2, 0.85, -2.2], text: 'DENTURES', side: 1, at2: 0.3 });
  return (<>
    <Night t={t} indoor density={0.024} amb={0.92} hemi={0.95} moonI={1.35} rim={0.85} fill={0.65} disc={null} stars={false} fog={KIT.fog} />
    <Apartment22 t={t} lamp={0.85} dentures />
    <Person s={v?.coat ? ADULT : ADULT_HOME} at={[0.5, 0, -0.5]} rot={-0.35} t={t} pose={v?.pose || 'idle'} expr={v?.expr || 'fear'} seed={17} />
  </>);
};
rapt_room.cam = (v): CamSpec => ({
  p: v?.fr === 'detail' ? [0.3, 1.15, -1.25] : [-1.05, 1.5, d(v, 3.2)],
  l: v?.fr === 'detail' ? [-0.2, 0.72, -2.2] : [0.25, 0.9, -0.9],
  fov: v?.fr === 'detail' ? 50 : 60,
  move: v?.cm || 'push',
  amt: 0.28,
  dir: v?.dir ?? 1,
});

export const rkid_bed: Set3 = ({ t, v, tag }: SetP) => {
  if (v?.tag === 'sleep') tag({ at: [-1.65, 0.75, 0.1], text: 'AGE SIX', side: 1, at2: 0.3 });
  const sleeping = !v?.pose || v?.pose === 'sleep';
  return (<>
    <Night t={t} indoor density={0.03} amb={0.6} moonI={0.95} rim={0.5} fill={0.42} disc={null} stars={false} fog={KIT.fog} />
    <ChildBedroom t={t} nightlight={1} closet={0.18} windowFace={v?.windowFace} bump={sleeping ? 0 : 1} />
    {sleeping
      ? <Person s={BOY} at={[-1.65, sleepY(BOY), 0.55]} rot={0} t={t} pose="sleep" expr={v?.expr || 'fear'} seed={3} />
      : <Person s={BOY} at={[-0.6, 0, 0.7]} rot={0.4} t={t} pose={v?.pose} expr={v?.expr || 'fear'} seed={4} />}
    {v?.doll && <Ickbarr at={[-1.18, 0.56, 0.38]} rot={0.25} t={t} form="doll" pose="sit" seed={6} />}
  </>);
};
rkid_bed.cam = (v): CamSpec => ({
  p: [1.05, 1.52, d(v, 3.2) + 0.2],
  l: [-1.05, 0.72, 0.0],
  fov: 58,
  move: v?.cm || 'arc',
  amt: 0.28,
  dir: v?.dir ?? 1,
});

export const rsewing: Set3 = ({ t, v, tag }: SetP) => {
  if (v?.tag === 'sew') tag({ at: [-0.45, 0.96, 0.2], text: 'SOCK MONSTER', side: 1, at2: 0.3 });
  return (<>
    <Night t={t} indoor density={0.018} amb={0.78} moonI={0.7} rim={0.55} fill={0.45} disc={null} stars={false} fog={KIT.fog} />
    <SewingKitchen t={t} morning={v?.morning ?? true} />
    <Person s={MOM} at={[0.0, 0.08, -0.55]} rot={0} t={t} pose="sit" expr="calm" seed={4} />
    {v?.boy && <Person s={BOY_DAY} at={[-0.7, 0.08, 0.95]} rot={Math.PI} t={t} pose="sit" expr="calm" seed={5} />}
    <Ickbarr at={[0.32, 0.82, 0.12]} rot={-0.3} t={t} form="doll" pose="sit" jaw={0.25} seed={9} />
  </>);
};
rsewing.cam = (v): CamSpec => ({
  p: [1.15, 1.52, d(v, 2.8)],
  l: [0.0, 0.88, 0.05],
  fov: 58,
  move: v?.cm || 'push',
  amt: 0.24,
  dir: v?.dir ?? 1,
});

export const rick_explain: Set3 = ({ t, v, tag }: SetP) => {
  const form = v?.form || 'doll';
  const sc = form === 'doll' ? 1.85 : 1.0;
  const h = (form === 'doll' ? 0.56 : 1.98) * sc;
  if (v?.part === 'face') {
    tag({ at: [0.16, h * 0.85, 0.15], text: 'GREEN SOCK CHEEK', side: 1, at2: 0.25 });
    tag({ at: [-0.14, h * 0.77, 0.18], text: 'ZIGZAG TEETH', side: -1, at2: 0.75 });
  } else {
    tag({ at: [-0.25, h * 0.5, 0.1], text: 'STRIPED SOCKS', side: -1, at2: 0.25 });
    tag({ at: [0.18, h * 0.95, 0.05], text: 'CAT EARS', side: 1, at2: 0.75 });
  }
  return (<>
    <Night t={t} density={0.024} amb={0.92} hemi={0.95} moonI={2.3} rim={0.95} fill={0.72} disc={null} stars={false} fog={KIT.fog} />
    <Ground flat={16} c="#26332c" />
    <Mist t={t} n={5} area={[-4, 4, -4, 4]} y={0.25} o={0.12} c={KIT.fog} size={5} />
    <Ickbarr at={[0, 0.18, 0]} rot={v?.rot ?? 0.2} t={t} form={form} scale={sc} pose={v?.pose || 'stand'} jaw={v?.jaw ?? 0.45} seed={7} />
    <CreatureLight at={[0, 0.18, 0]} h={h} keyL={3.8} fillL={2.0} c={KIT.cold} c2={KIT.warm} />
  </>);
};
rick_explain.cam = (v): CamSpec => {
  const form = v?.form || 'doll';
  const yTop = form === 'doll' ? 1.04 : 1.98;
  const fr = v?.fr || 'wide';
  const isClose = fr === 'close' || fr === 'detail';
  const isBust = fr === 'bust';
  const isWaist = fr === 'waist';
  const bend = v?.pose === 'bend' || v?.pose === 'loom' || v?.pose === 'crouch';
  const stalk = v?.pose === 'stalk';
  const y = 0.18 + (bend ? (isClose ? yTop * 0.54 : yTop * 0.50) : (isClose ? yTop * 0.78 : isBust ? yTop * 0.74 : isWaist ? yTop * 0.66 : yTop * 0.48));
  const dist = isClose ? (form === 'doll' ? 1.45 : 1.85) : isBust ? (form === 'doll' ? 1.75 : 2.35) : isWaist ? (form === 'doll' ? 2.15 : 2.95) : (form === 'doll' ? 2.55 : 3.25);
  return { p: [0.25, y + 0.12, dist + (bend ? 0.55 : stalk ? 0.35 : 0)], l: [0, y - 0.10, bend ? 0.35 : 0], fov: isClose ? 48 : 54, move: v?.cm || 'orbit', amt: 0.32, dir: v?.dir ?? 1 };
};

export const rkid_guard: Set3 = ({ t, v, tag }: SetP) => {
  const spot = v?.spot || 'closet';
  if (v?.tag === 'guard') tag({ at: [-1.8, 0.8, -1.6], text: spot === 'window' ? 'WINDOW WATCH' : 'CLOSET GUARD', side: 1, at2: 0.25 });
  return (<>
    <Night t={t} indoor density={0.03} amb={0.58} moonI={0.95} rim={0.5} fill={0.42} disc={null} stars={false} fog={KIT.fog} />
    <ChildBedroom t={t} nightlight={1} closet={spot === 'closet' ? 0.4 : 0.05} windowFace={spot === 'window'} shelfDoll={spot === 'shelf'} />
    {spot === 'closet' && <>
      <Person s={BOY} at={[-1.4, 0, -1.25]} rot={-1.0} t={t} pose="cower" expr="fear" seed={7} />
      <Ickbarr at={[-2.35, 0, -1.9]} rot={1.1} t={t} form="doll" pose="stand" seed={9} />
    </>}
    {spot === 'window' && <>
      <Person s={BOY} at={[-1.08, 0, -2.18]} rot={Math.PI + 0.35} t={t} pose="hold" expr="fear" seed={8} />
      <Ickbarr at={[-1.6, 0.82, -2.7]} rot={Math.PI} t={t} form="doll" pose="stand" seed={10} />
    </>}
    {spot === 'shelf' && v?.teen !== false && <Person s={TEEN} at={[1.35, 0, -1.35]} rot={-1.9} t={t} pose={v?.pose || 'walk'} travel={false} expr={v?.expr || 'calm'} seed={11} />}
  </>);
};
rkid_guard.cam = (v): CamSpec => {
  const spot = v?.spot || 'closet';
  if (spot === 'shelf') return { p: [1.15, 1.55, d(v, 2.0) - 0.35], l: [2.85, 1.28, -0.6], fov: 54, move: v?.cm || 'push', amt: 0.25, dir: v?.dir ?? 1 };
  if (spot === 'window') return { p: [-0.7, 1.48, -0.2], l: [-1.55, 1.2, -2.9], fov: 58, move: v?.cm || 'arc', amt: 0.26, dir: v?.dir ?? 1 };
  return { p: [-0.35, 1.38, -0.35], l: [-2.25, 0.78, -1.85], fov: 58, move: v?.cm || 'arc', amt: 0.28, dir: v?.dir ?? 1 };
};

export const rdream: Set3 = ({ t, v, tag }: SetP) => {
  if (v?.tag === 'tooth') tag({ at: [0.35, 0.75, 0.1], text: 'FIRST BABY TOOTH', side: 1, at2: 0.3 });
  return (<>
    <Night t={t} sky="#182b2e" fog="#24423c" density={0.042} amb={0.88} hemi={0.95} moonI={2.1} moonC={KIT.cold} disc={[-10, 12, -36]} rim={0.95} fill={0.7} stars />
    <Ground flat={14} c="#22322b" />
    <DeadTree at={[-2.6, 0, -4.4]} s={1.2} t={t} seed={2} c="#101816" />
    <Person s={BOY} at={[-0.55, 0, 0.3]} rot={0.45} t={t} pose={v?.pose || 'idle'} expr={v?.expr || 'calm'} seed={4} />
    <Ickbarr at={[0.35, 0, 0.1]} rot={-0.35} t={t} form="doll" scale={1.35} pose="reach" jaw={v?.jaw ?? 0.45} seed={9} />
    <Mist t={t} n={6} area={[-6, 6, -6, 4]} y={0.4} o={0.2} c="#3e6a5c" size={6} />
  </>);
};
rdream.cam = (v): CamSpec => ({ p: [0.0, 1.15, d(v, 3.3)], l: [-0.05, 0.68, 0.1], fov: 58, move: v?.cm || 'arc', amt: 0.3, dir: v?.dir ?? 1 });

export const rteen_street: Set3 = ({ t, v, tag }: SetP) => {
  if (v?.tag === 'dogs') tag({ at: [-3.2, 0.62, -3.1], text: 'SHADOWS IN STREET', side: 1, at2: 0.25 });
  return (<>
    <SuburbanStreet t={t} dogs={v?.dogs ?? true} bike={v?.bike ?? true} />
    <Person s={TEEN} at={[-0.2, 0, 0.2]} rot={0.25} t={t} pose={v?.pose || 'run'} travel={false} expr={v?.expr || 'fear'} seed={8} />
  </>);
};
rteen_street.cam = (v): CamSpec => ({ p: [1.2, 1.45, d(v, 3.6)], l: [-0.25, 0.85, -0.4], fov: 60, move: v?.cm || 'truck', amt: 0.65, dir: v?.dir ?? 1 });

const RINTRO_AT: V3 = [-0.2, 0, -0.35];
const RINTRO_ROT = 0.25;
export const rteen_reveal: Set3 = ({ t, len, v }: SetP) => {
  const beat: IntroBeat = v?.beat || 'loom';
  const hit = beat === 'lunge' ? flashK(t, len * 0.78, 0.9) : 0;
  return (<>
    <Night t={t} indoor density={0.028} amb={0.82} hemi={0.95} moonI={1.3} rim={0.78} fill={0.6} disc={null} stars={false} fog={KIT.fog} />
    <ChildBedroom t={t} nightlight={0} lamp={0} bump={0} />
    <pointLight position={[-1.4, 1.85, -1.6]} intensity={2.0} distance={7} decay={1.5} color={KIT.cold} />
    <Person s={TEEN} at={[-1.6, 0, 0.6]} rot={0.9} t={t} pose={beat === 'lunge' ? 'recoil' : 'cower'} expr="fear" seed={6} />
    <IckbarrIntro beat={beat} t={t} len={len} at={RINTRO_AT} rot={RINTRO_ROT} />
    {hit > 0 && <pointLight position={[0.0, 1.3, 1.4]} intensity={14 * hit} distance={9} decay={1.2} color="#ffffff" />}
  </>);
};
rteen_reveal.camR = (v): CamSpec => {
  const base = introCam(v?.beat || 'loom', RINTRO_AT, ICK_SPEC.height, RINTRO_ROT);
  return { ...base, fov: Math.min(72, (base.fov ?? 44) * 1.45) };
};

export const rteen_door: Set3 = ({ t, v, tag }: SetP) => {
  if (v?.tag === 'slam') tag({ at: [1.4, 1.15, -3.08], text: 'DOOR SLAMMED', side: -1, at2: 0.3 });
  return (<>
    <Night t={t} indoor density={0.028} amb={0.88} hemi={0.95} moonI={1.38} rim={0.85} fill={0.65} disc={null} stars={false} fog={KIT.fog} />
    <ChildBedroom t={t} nightlight={0} lamp={0} door={0.0} />
    <pointLight position={[-1.2, 1.85, -1.4]} intensity={2.4} distance={7.5} decay={1.45} color={KIT.cold} />
    <Person s={TEEN} at={[1.2, 0, -2.1]} rot={0.15} t={t} pose="reach" expr="shock" seed={10} tremble={1.2} />
  </>);
};
rteen_door.cam = (v): CamSpec => {
  if (v?.fr === 'detail') return { p: [0.35, 1.35, -0.75], l: [1.18, 1.12, -2.75], fov: 50, move: v?.cm || 'push', amt: 0.25, dir: v?.dir ?? 1 };
  return { p: [0.35, 1.45, Math.max(-0.5, d(v, 2.2) - 1.1)], l: [1.2, 1.0, -2.6], fov: 58, move: v?.cm || 'push', amt: 0.3, dir: v?.dir ?? 1 };
};

export const rforest_hell: Set3 = ({ t, len, v, tag }: SetP) => {
  if (v?.tag === 'sky') tag({ at: [0.8, 3.0, -4.5], text: 'CHARTREUSE SKY', side: -1, at2: 0.25 });
  if (v?.tag === 'steps') tag({ at: [0.0, 1.4, 1.9], text: 'FOOTSTEPS BEHIND', side: 1, at2: 0.35 });
  return (<>
    <NightmareForest t={t} len={len} lightning={v?.lightning ?? true} insects />
    <Person s={TEEN} at={[0.0, 0, 0.5]} rot={Math.PI} t={t} pose="recoil" expr="fear" seed={8} tremble={1.2} />
    {v?.behind && <Ickbarr at={[-0.78, 0, 1.2]} rot={Math.PI - 0.35} t={t} form="elder" scale={1.18} pose="loom" jaw={0.65} seed={19} />}
  </>);
};
rforest_hell.cam = (v): CamSpec => {
  if (v?.fr === 'detail') return { p: [0.65, 0.65, -0.25], l: [0.0, 0.12, -1.6], fov: 54, move: v?.cm || 'push', amt: 0.25, dir: v?.dir ?? 1, shake: v?.shake ?? 0 };
  return { p: [0.65, 1.62, Math.max(2.8, d(v, 3.8)) + 0.4], l: [-0.15, 1.15, -1.4], fov: v?.fr === 'close' ? 46 : v?.fr === 'bust' ? 50 : 62, move: v?.cm || 'arc', amt: 0.32, dir: v?.dir ?? 1, shake: v?.shake ?? 0 };
};

export const rteeth_hunt: Set3 = ({ t, v, tag }: SetP) => {
  if (v?.tag === 'brother') tag({ at: [0.0, 0.84, 0.2], text: "BROTHER'S TEETH", side: 1, at2: 0.3 });
  if (v?.tag === 'warmer') tag({ at: [0.3, 1.35, -0.3], text: 'GROWING WARMER', side: -1, at2: 0.3 });
  const mode = v?.mode || 'box';
  return (<>
    <Night t={t} indoor density={0.026} amb={0.84} hemi={0.9} moonI={1.25} rim={0.75} fill={0.58} disc={null} stars={false} fog={KIT.fog} />
    <ChildBedroom t={t} nightlight={0.85} extraCurtains={mode === 'rearrange'} bump={0} />
    {mode === 'box' ? <>
      <Table at={[0, 0, 0]} w={0.9} d={0.6} h={0.75} c="#4e4032" />
      <ToothPile at={[0, 0.78, 0]} n={10} box />
      <Person s={TEEN} at={[-0.7, 0, 0.45]} rot={1.2} t={t} pose="hold" expr="determined" seed={12} />
      <Ickbarr at={[0.7, 0, -0.25]} rot={-0.8} t={t} form="awakened" pose="bend" jaw={0.55} seed={14} />
    </> : <>
      <Ickbarr at={[0.25, 0, -0.3]} rot={0.25} t={t} form="elder" pose="stalk" travel={false} jaw={0.48} seed={17} />
      <Person s={TEEN} at={[-0.9, 0, 1.0]} rot={0.6} t={t} pose="idle" expr="fear" seed={18} />
    </>}
  </>);
};
rteeth_hunt.cam = (v): CamSpec => ({ p: v?.fr === 'detail' ? [-0.15, 1.32, 1.15] : [-0.25, 1.52, Math.max(2.5, d(v, 3.0))], l: v?.fr === 'detail' ? [0.0, 0.78, 0.0] : [0.0, 1.05, -0.15], fov: v?.fr === 'detail' ? 48 : 56, move: v?.cm || 'arc', amt: 0.3, dir: v?.dir ?? 1 });

export const rgarage: Set3 = ({ t, v, tag }: SetP) => {
  if (v?.tag === 'keys') tag({ at: [0.05, 0.08, 0.35], text: 'CAR KEYS', side: 1, at2: 0.25 });
  const keysOnly = v?.fr === 'detail' || v?.keysOnly;
  return (<>
    <ParkingGarage t={t} carLights={1} keysFloor />
    {!keysOnly && <>
      <Person s={MAN} at={[0.35, 0, 0.1]} rot={-0.55} t={t} pose="idle" expr="calm" seed={20} />
      <Person s={ADULT} at={[-1.3, 0, 0.75]} rot={1.1} t={t} pose="walk" travel={false} expr="determined" seed={21} />
    </>}
    {keysOnly && <CarKeys at={[0.05, 0.05, 0.35]} />}
  </>);
};
rgarage.cam = (v): CamSpec => {
  if (v?.fr === 'detail' || v?.keysOnly) return { p: [0.45, 0.52, 1.15], l: [0.05, 0.05, 0.35], fov: 48, move: v?.cm || 'push', amt: 0.24, dir: v?.dir ?? 1 };
  return { p: [-1.85, 1.48, d(v, 3.4)], l: [0.15, 0.85, -0.3], fov: 60, move: v?.cm || 'arc', amt: 0.3, dir: v?.dir ?? 1 };
};

// Closing question card for the Reel (9:16): closing question centered above, Ickbarr looming in dark mist below
const RQOverlay: React.FC<SetP> = ({ t, v }) => {
  const a = ss(t / 0.6);
  const q: string = v?.q || 'Would you have kept feeding Ickbarr?';
  const words = q.split(' ');
  const lines: string[] = [];
  let cur = '';
  words.forEach((w) => {
    if ((cur + ' ' + w).trim().length > 16) { lines.push(cur.trim()); cur = w; }
    else cur = (cur + ' ' + w).trim();
  });
  if (cur) lines.push(cur);
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g opacity={a} transform={`translate(0,${(1 - a) * 30})`}>
          {lines.map((l, i) => (
            <text key={i} x={540} y={420 + i * 108} textAnchor="middle" fill="#f2e6cf" fontFamily="Lora, Georgia, serif" fontWeight={700} fontSize={82}>{l}</text>
          ))}
          <rect x={470} y={420 + lines.length * 108 - 36} width={140} height={6} fill={KIT.red} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const rqcard: Set3 = ({ t }: SetP) => (<>
  <Night t={t} sky={KIT.night} fog={KIT.fog} density={0.036} amb={0.88} hemi={0.95} moonI={2.2} moonC={KIT.cold} rim={1.0} fill={0.75} disc={null} stars={false} />
  <Ground flat={12} c="#29362e" />
  <Forest t={t} n={12} area={[-10, 10, -16, -6]} dead={0.6} />
  <Ickbarr at={[0, -0.1, -1.2]} rot={0.08} t={t} form="elder" pose="loom" jaw={0.5} seed={9} />
  <CreatureLight at={[0, 0, -1.2]} h={2.0} keyL={3.0} fillL={1.8} c={KIT.cold} c2="#3b6e44" />
  <pointLight position={[0, 3.6, 1.4]} intensity={1.8} distance={10} decay={1.4} color={KIT.cold} />
  <Mist t={t} n={6} area={[-6, 6, -6, 4]} y={0.35} o={0.22} c="#2e423d" size={6} />
</>);
rqcard.cam = (): CamSpec => ({ p: [0, 1.55, 4.4], l: [0, 1.35, -1.2], fov: 56, move: 'hold', breath: 0.8 });
rqcard.overlay = RQOverlay;

export const SETS: Record<string, Set3> = {
  rapt_ceiling, rapt_room, rkid_bed, rsewing, rick_explain, rkid_guard, rdream,
  rteen_street, rteen_reveal, rteen_door, rforest_hell, rteeth_hunt, rgarage, rqcard,
};
void DentureGlass; void SIS; void ToothPile;
