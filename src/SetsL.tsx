import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Set3, SetP } from './Stage3';
import { CamSpec } from './k3/Cam';
import { V3, M, ss, sway } from './k3/core';
import { Night, Ground, Grass, Mist, Flakes } from './k3/World';
import { Forest, DeadTree } from './k3/Nature';
import { Bed, Table, Shelf, Rug } from './k3/Interior';
import { Person } from './k3/Person';
import { introCam, CreatureLight, IntroBeat, flashK } from './k3/Intro';
import {
  KIT, BOY, BOY_DAY, TEEN, ADULT, ADULT_HOME, MOM, DAD, SIS, BRO, MAN, sleepY,
  ICK_SPEC, Ickbarr, IckbarrIntro, ToothPile, DentureGlass, CarKeys,
  ChildBedroom, SewingKitchen, NightmareForest, SuburbanStreet, ParkingGarage, Apartment22, d,
} from './ICK';

// =============================================================================================================
//  16:9 LONG-VIDEO 3D SETS (src/SetsL.tsx) — Kit o ("Stitched Patchwork")
//  Main camera habit: 'arc' (smooth curved orbital push). Every set returns 3D elements + carries cam().
// =============================================================================================================

// 1. AGE-22 APARTMENT CEILING CORNER: elder Ickbarr clinging upside-down above bed/hero
export const apt_ceiling: Set3 = ({ t, v, tag }: SetP) => {
  const hero = v?.hero ?? true;
  if (v?.tag === 'eyes') {
    tag({ at: [1.65, 2.58, -1.95], text: 'WHITE BUTTON EYES', side: -1, at2: 0.25 });
    tag({ at: [1.72, 2.38, -1.9], text: 'MOUTH OF RAZORS', side: -1, at2: 0.9 });
  } else if (v?.tag === 'corner') {
    tag({ at: [1.85, 2.55, -2.1], text: 'CEILING CORNER', side: -1, at2: 0.3 });
  }
  return (<>
    <Night t={t} indoor density={0.025} amb={0.92} hemi={0.95} moonI={1.35} rim={0.85} fill={0.68} disc={null} stars={false} fog={KIT.fog} />
    <Apartment22 t={t} lamp={v?.lamp ?? 0.65} dentures />
    <pointLight position={[0.7, 2.15, -1.0]} intensity={2.4} distance={7} decay={1.4} color={KIT.cold} />
    {hero && <Person s={v?.coat ? ADULT : ADULT_HOME} at={[-0.3, 0, 0.55]} rot={2.45} t={t} pose={v?.pose || 'look'} expr={v?.expr || 'fear'} seed={14} />}
    <Ickbarr at={[1.85, 2.45, -2.1]} rot={-0.68} rx={0.58} rz={0.22} t={t} form="elder" ceiling jaw={v?.jaw ?? 0.55} seed={15} />
    <CreatureLight at={[1.85, 1.85, -2.1]} h={1.8} keyL={3.8} fillL={2.2} c={KIT.cold} c2="#3b6e44" />
  </>);
};
apt_ceiling.cam = (v): CamSpec => {
  if (v?.fr === 'close') {
    return { p: [-0.05, 2.36, 0.48], l: [1.55, 2.76, -1.75], fov: 48, move: v?.cm || 'arc', amt: 0.35, dir: v?.dir ?? 1 };
  }
  const hasHero = v?.hero ?? true;
  return {
    p: hasHero ? [-1.35, 1.18, Math.max(2.15, d(v, 2.5) + 0.3)] : [-1.25, 1.25, d(v, 2.5) + 0.3],
    l: hasHero ? [0.85, 2.02, -1.5] : [0.75, 1.88, -1.4],
    fov: v?.fr === 'bust' ? 40 : v?.fr === 'waist' ? 45 : 50,
    move: v?.cm || 'arc',
    amt: 0.35,
    dir: v?.dir ?? 1,
  };
};

// 2. AGE-22 APARTMENT ROOM: coming home, taking off coat, nightstand with dentures
export const apt_room: Set3 = ({ t, v, tag }: SetP) => {
  if (v?.tag === 'dentures') tag({ at: [-0.2, 0.85, -2.2], text: 'DENTURES', side: 1, at2: 0.35 });
  return (<>
    <Night t={t} indoor density={0.024} amb={0.92} hemi={0.95} moonI={1.35} rim={0.85} fill={0.65} disc={null} stars={false} fog={KIT.fog} />
    <Apartment22 t={t} lamp={v?.lamp ?? 0.72} dentures />
    <Person s={v?.coat ? ADULT : ADULT_HOME} at={[0.7, 0, -0.5]} rot={v?.rot ?? -0.5} t={t} pose={v?.pose || 'idle'} expr={v?.expr || 'fear'} travel={false} seed={17} />
    {v?.ick && <Ickbarr at={[1.95, 2.45, -2.15]} rot={-0.7} rx={0.55} rz={0.2} t={t} form="elder" ceiling jaw={0.4} seed={18} />}
  </>);
};
apt_room.cam = (v): CamSpec => ({
  p: [d(v, -1.7) - 0.1, 1.45, d(v, 2.8) + 0.1],
  l: [0.45, 1.2, -1.0],
  fov: 46,
  move: v?.cm || 'arc',
  amt: 0.32,
  dir: v?.dir ?? 1,
});

// 3. APARTMENT NIGHTSTAND DETAIL: glass of dentures, coat pocket, teeth
export const apt_dentures: Set3 = ({ t, v, tag }: SetP) => {
  if (v?.tag === 'dentures') tag({ at: [-0.2, 0.82, -2.2], text: 'AGE 22 · DENTURES', side: 1, at2: 0.3 });
  if (v?.tag === 'month') tag({ at: [-0.36, 0.94, -2.2], text: 'ONE MONTH HUNGRY', side: -1, at2: 0.35 });
  return (<>
    <Night t={t} indoor density={0.024} amb={0.88} hemi={0.95} moonI={1.25} rim={0.8} fill={0.6} disc={null} stars={false} fog={KIT.fog} />
    <Apartment22 t={t} lamp={v?.lamp ?? 0.9} dentures />
    {v?.teeth && <ToothPile at={[-0.02, 0.74, -2.18]} n={8} />}
    {v?.hand && <Person s={ADULT} at={[0.35, 0, -1.75]} rot={-1.3} t={t} pose="reach" expr="fear" seed={19} />}
  </>);
};
apt_dentures.cam = (v): CamSpec => ({
  p: [0.35, 1.05, -1.45],
  l: [-0.18, 0.82, -2.2],
  fov: 38,
  move: v?.cm || 'push',
  amt: 0.25,
  dir: v?.dir ?? 1,
});

// 4. CHILDHOOD BEDROOM (bed view): Boy sleeping, hiding under quilt, sitting up, or holding doll
export const kid_bed: Set3 = ({ t, v, tag }: SetP) => {
  if (v?.tag === 'nightlight') tag({ at: [-2.85, 0.48, 1.8], text: 'NIGHTLIGHT', side: 1, at2: 0.3 });
  if (v?.tag === 'sleep') tag({ at: [-1.65, 0.75, 0.1], text: 'AGE SIX', side: 1, at2: 0.35 });
  const sleeping = !v?.pose || v?.pose === 'sleep' || v?.pose === 'lie';
  return (<>
    <Night t={t} indoor density={0.03} amb={0.58} moonI={0.95} rim={0.5} fill={0.4} disc={null} stars={false} fog={KIT.fog} />
    <ChildBedroom t={t} lamp={v?.lamp ?? 0} nightlight={v?.nightlight ?? 1} closet={v?.closet ?? 0.05} windowFace={v?.windowFace} extraCurtains={v?.extraCurtains} bump={sleeping ? 0 : 1} />
    {sleeping
      ? <Person s={BOY} at={[-1.65, sleepY(BOY), 0.55]} rot={0} t={t} pose="sleep" expr={v?.expr || 'fear'} seed={3} tremble={v?.tremble} />
      : <Person s={BOY} at={v?.at || [-0.5, 0, 0.8]} rot={v?.rot ?? 0.4} t={t} pose={v?.pose} expr={v?.expr || 'fear'} seed={4} tremble={v?.tremble} />}
    {v?.doll && <Ickbarr at={v?.dollAt || [-1.15, 0.56, 0.4]} rot={0.3} t={t} form="doll" pose="sit" seed={6} />}
  </>);
};
kid_bed.cam = (v): CamSpec => {
  const close = v?.fr === 'close' || v?.fr === 'bust';
  const sleeping = !v?.pose || v?.pose === 'sleep' || v?.pose === 'lie';
  if (close && sleeping) {
    return { p: [-0.25, 1.25, 1.65], l: [-1.55, 0.72, 0.35], fov: 38, move: v?.cm || 'arc', amt: 0.28, dir: v?.dir ?? 1 };
  }
  if (close && !sleeping) {
    return { p: [0.65, 1.22, 2.05], l: [-0.65, 0.84, 0.55], fov: v?.fr === 'close' ? 36 : 42, move: v?.cm || 'arc', amt: 0.28, dir: v?.dir ?? 1 };
  }
  return {
    p: [1.45, 1.38, Math.max(2.2, d(v, 3.0)) + 0.3],
    l: [-0.95, 0.82, 0.1],
    fov: 46,
    move: v?.cm || 'arc',
    amt: 0.28,
    dir: v?.dir ?? 1,
  };
};

// 5. CHILDHOOD WINDOW: pale face outside glass, or Boy pressing Ickbarr doll against glass
export const kid_window: Set3 = ({ t, v, tag }: SetP) => {
  if (v?.tag === 'window') tag({ at: [-1.6, 1.56, -3.05], text: 'STRANGE FACES', side: 1, at2: 0.3 });
  if (v?.tag === 'sun') tag({ at: [-1.6, 1.35, -2.5], text: 'NO SUNLIGHT', side: 1, at2: 0.35 });
  return (<>
    <Night t={t} indoor density={0.028} amb={0.55} moonI={1.0} rim={0.5} fill={0.38} disc={null} stars={false} fog={KIT.fog} />
    <ChildBedroom t={t} nightlight={1} windowFace={v?.windowFace ?? true} extraCurtains={v?.extraCurtains} />
    {v?.boy && <Person s={BOY} at={[-1.08, 0, -2.22]} rot={Math.PI + 0.35} t={t} pose={v?.pose || 'hold'} expr={v?.expr || 'fear'} seed={5} />}
    {v?.doll && <Ickbarr at={[-1.6, 0.82, -2.75]} rot={Math.PI} t={t} form="doll" pose="stand" seed={8} />}
  </>);
};
kid_window.cam = (v): CamSpec => ({
  p: [-0.65, 1.38, d(v, 2.2) - 1.1],
  l: [-1.6, 1.4, -3.0],
  fov: v?.fr === 'close' ? 36 : 46,
  move: v?.cm || 'push',
  amt: 0.28,
  dir: v?.dir ?? 1,
});

// 6. CHILDHOOD CLOSET: dark louvered closet cracked open, Ickbarr doll guarding it
export const kid_closet: Set3 = ({ t, v, tag }: SetP) => {
  if (v?.tag === 'closet') tag({ at: [-2.7, 1.0, -2.0], text: 'CLOSET GUARD', side: 1, at2: 0.3 });
  return (<>
    <Night t={t} indoor density={0.03} amb={0.55} moonI={0.9} rim={0.5} fill={0.4} disc={null} stars={false} fog={KIT.fog} />
    <ChildBedroom t={t} nightlight={1} closet={v?.closet ?? 0.42} />
    {v?.boy && <Person s={BOY} at={[-1.4, 0, -1.2]} rot={-1.1} t={t} pose={v?.pose || 'cower'} expr={v?.expr || 'fear'} seed={7} />}
    {v?.doll && <Ickbarr at={[-2.38, 0, -1.95]} rot={1.2} t={t} form="doll" pose="stand" jaw={0.3} seed={9} />}
  </>);
};
kid_closet.cam = (v): CamSpec => ({
  p: [-0.35, 1.28, v?.fr === 'detail' ? -1.0 : -0.35],
  l: [-2.45, 0.95, -1.92],
  fov: v?.fr === 'detail' ? 34 : v?.fr === 'bust' ? 40 : 46,
  move: v?.cm || 'arc',
  amt: 0.28,
  dir: v?.dir ?? 1,
});

// 7. UNDER THE BED: floor-level shot looking under the bedframe with Ickbarr doll placed on guard
export const kid_underbed: Set3 = ({ t, v, tag }: SetP) => {
  if (v?.tag === 'under') tag({ at: [-1.45, 0.24, 0.2], text: 'UNDER THE BED', side: 1, at2: 0.3 });
  return (<>
    <Night t={t} indoor density={0.032} amb={0.56} moonI={0.9} rim={0.5} fill={0.42} disc={null} stars={false} fog={KIT.fog} />
    <ChildBedroom t={t} nightlight={1} bump={1} />
    <Person s={BOY} at={[-0.45, 0, 0.7]} rot={-1.4} t={t} pose={v?.pose || 'kneel'} expr={v?.expr || 'fear'} seed={8} />
    <Ickbarr at={[-1.35, 0.0, 0.15]} rot={1.45} t={t} form="doll" pose="crouch" jaw={0.35} seed={10} />
  </>);
};
kid_underbed.cam = (v): CamSpec => ({
  p: [0.55, 0.48, d(v, 2.2) + 0.7],
  l: [-1.35, 0.32, 0.25],
  fov: 44,
  move: v?.cm || 'truck',
  amt: 0.5,
  dir: v?.dir ?? 1,
});

// 8. BOOKSHELF: Ickbarr doll left dusty on the wooden shelf as Boy/Teen outgrows him
export const kid_shelf: Set3 = ({ t, v, tag }: SetP) => {
  if (v?.tag === 'dust') tag({ at: [2.9, 1.55, -0.6], text: 'GATHERING DUST', side: -1, at2: 0.3 });
  return (<>
    <Night t={t} indoor density={0.03} amb={0.55} moonI={0.95} rim={0.5} fill={0.42} disc={null} stars={false} fog={KIT.fog} />
    <ChildBedroom t={t} nightlight={v?.nightlight ?? 0.4} shelfDoll />
    {v?.teen && <Person s={TEEN} at={[1.35, 0, -1.35]} rot={-1.9} t={t} pose={v?.pose || 'walk'} travel={false} expr={v?.expr || 'calm'} seed={11} />}
  </>);
};
kid_shelf.cam = (v): CamSpec => ({
  p: [1.15, 1.48, d(v, 2.0) - 0.35],
  l: [2.85, 1.52, -0.6],
  fov: v?.fr === 'detail' ? 32 : 44,
  move: v?.cm || 'push',
  amt: 0.25,
  dir: v?.dir ?? 1,
});

// 9. HALLWAY / PARENTS' ROOM: Boy running in panic waking Dad, Mom, Brother, Sister
export const kid_hall: Set3 = ({ t, v }: SetP) => (<>
  <Night t={t} indoor density={0.025} amb={0.62} moonI={0.9} rim={0.5} fill={0.45} disc={null} stars={false} fog={KIT.fog} />
  <ChildBedroom t={t} lamp={0.85} door={0.9} nightlight={1} bump={0} />
  <Person s={BOY} at={[0.35, 0, -0.4]} rot={v?.run ? 2.8 : 0.3} t={t} pose={v?.pose || 'run'} travel={false} expr={v?.expr || 'scream'} seed={12} />
  <Person s={MOM} at={[1.15, 0, -2.35]} rot={-0.3} t={t} pose="idle" expr="sad" seed={13} />
  <Person s={DAD} at={[1.85, 0, -2.5]} rot={-0.5} t={t} pose="idle" expr="determined" seed={14} />
  {v?.sibs && <>
    <Person s={SIS} at={[-0.55, 0, -2.1]} rot={0.4} t={t} pose="cover" expr="fear" seed={15} />
    <Person s={BRO} at={[0.1, 0, -2.55]} rot={0.2} t={t} pose="idle" expr="shock" seed={16} />
  </>}
</>);
kid_hall.cam = (v): CamSpec => ({
  p: [-0.65, 1.42, d(v, 3.2) + 0.1],
  l: [0.85, 1.15, -1.6],
  fov: 48,
  move: v?.cm || 'arc',
  amt: 0.3,
  dir: v?.dir ?? 1,
});

// 10. SEWING & BREAKFAST TABLE: Mom stitching Ickbarr at sewing machine, or breakfast next morning
export const sewing_table: Set3 = ({ t, v, tag }: SetP) => {
  if (v?.tag === 'sew') tag({ at: [-0.45, 0.96, 0.2], text: 'SEWING MACHINE', side: -1, at2: 0.25 });
  if (v?.tag === 'missing') tag({ at: [0.15, 0.86, 0.45], text: 'MISSING TOOTH', side: 1, at2: 0.3 });
  const morning = v?.morning ?? false;
  return (<>
    <Night t={t} indoor density={0.015} amb={morning ? 0.85 : 0.65} moonI={0.7} rim={0.5} fill={0.5} disc={null} stars={false} fog={KIT.fog} />
    <SewingKitchen t={t} morning={morning} />
    <Person s={MOM} at={[0.0, 0.08, -0.55]} rot={0} t={t} pose={v?.momPose || 'sit'} expr={v?.momExpr || 'calm'} seed={4} />
    {v?.boy && <Person s={BOY_DAY} at={[-0.75, 0.08, 0.95]} rot={Math.PI} t={t} pose="sit" expr={v?.boyExpr || 'calm'} seed={5} />}
    {v?.sis && <Person s={SIS} at={[0.75, 0.08, 0.95]} rot={Math.PI - 0.3} t={t} pose="sit" expr="calm" seed={6} />}
    {v?.doll && <Ickbarr at={[0.32, 0.82, 0.12]} rot={-0.35} t={t} form="doll" pose="sit" jaw={0.2} seed={9} />}
  </>);
};
sewing_table.cam = (v): CamSpec => ({
  p: v?.fr === 'detail' ? [-0.05, 1.25, 1.15] : [1.55, 1.48, d(v, 2.7)],
  l: v?.fr === 'detail' ? [-0.2, 0.92, 0.15] : [0.0, 1.0, 0.1],
  fov: v?.fr === 'detail' ? 34 : 45,
  move: v?.cm || 'arc',
  amt: 0.28,
  dir: v?.dir ?? 1,
});

// 11. EXPLAIN SHOWCASE: Ickbarr under crisp studio rim-light with leader-line anatomy tags
export const ick_explain: Set3 = ({ t, v, tag }: SetP) => {
  const form = v?.form || 'doll';
  const h = form === 'doll' ? 0.56 : 1.98;
  const sc = form === 'doll' ? 1.85 : 1.0;
  const yTop = h * sc;
  if (v?.part === 'face') {
    tag({ at: [0.16, yTop * 0.85, 0.15], text: 'GREEN FOOTBALL SOCK', side: 1, at2: 0.2 });
    tag({ at: [-0.14, yTop * 0.86, 0.15], text: 'WHITE BUTTON EYES', side: -1, at2: 0.7 });
  } else if (v?.part === 'teeth') {
    tag({ at: [0.0, yTop * 0.77, 0.18], text: 'ZIGZAG CLOTH TEETH', side: 1, at2: 0.25 });
    tag({ at: [-0.18, yTop * 0.96, 0.05], text: 'FLOPPY CAT EARS', side: -1, at2: 0.8 });
  } else {
    tag({ at: [-0.26, yTop * 0.52, 0.1], text: 'STRIPED SOCK LIMBS', side: -1, at2: 0.25 });
    tag({ at: [0.22, yTop * 0.84, 0.12], text: 'BULBOUS HEAD', side: 1, at2: 0.8 });
  }
  return (<>
    <Night t={t} density={0.025} amb={0.78} moonI={2.1} rim={0.8} fill={0.65} disc={null} stars={false} fog={KIT.fog} />
    <Ground flat={16} c="#1a221d" />
    <Mist t={t} n={5} area={[-5, 5, -4, 4]} y={0.25} o={0.12} c={KIT.fog} size={6} />
    <Ickbarr at={[0, 0, 0]} rot={v?.rot ?? 0.2} t={t} form={form} scale={sc} pose={v?.pose || 'stand'} jaw={v?.jaw ?? 0.45} seed={7} />
    <CreatureLight at={[0, 0, 0]} h={yTop} keyL={3.8} fillL={2.0} c={KIT.cold} c2={KIT.warm} />
  </>);
};
ick_explain.cam = (v): CamSpec => {
  const form = v?.form || 'doll';
  const yTop = form === 'doll' ? 1.04 : 1.98;
  const fr = v?.fr || 'wide';
  const isClose = fr === 'close' || fr === 'detail';
  const isBust = fr === 'bust';
  const isWaist = fr === 'waist';
  const bend = v?.pose === 'bend' || v?.pose === 'loom' || v?.pose === 'crouch';
  const stalk = v?.pose === 'stalk';
  const y = bend ? (isClose ? yTop * 0.54 : yTop * 0.50) : (isClose ? yTop * 0.80 : isBust ? yTop * 0.76 : isWaist ? yTop * 0.68 : yTop * 0.50);
  const dist = isClose ? (form === 'doll' ? 1.38 : 1.75) : isBust ? (form === 'doll' ? 1.70 : 2.35) : isWaist ? (form === 'doll' ? 2.15 : 2.95) : (form === 'doll' ? 2.65 : 3.35);
  return {
    p: [0.32, y + 0.14, dist + (bend ? 0.55 : stalk ? 0.35 : 0)],
    l: [0, y - 0.04, bend ? 0.35 : 0],
    fov: isClose ? 38 : 42,
    move: v?.cm || 'orbit',
    amt: 0.32,
    dir: v?.dir ?? 1,
  };
};

// 12. DREAM WORLD: blue-green swirling mist where Boy and Ickbarr fight off dark ghouls and discuss teeth
export const dream_world: Set3 = ({ t, v, tag }: SetP) => {
  if (v?.tag === 'dream') tag({ at: [0.45, 1.05, 0.0], text: 'IN MY DREAMS', side: 1, at2: 0.3 });
  if (v?.tag === 'tooth') tag({ at: [0.2, 0.68, 0.15], text: 'FIRST BABY TOOTH', side: 1, at2: 0.3 });
  return (<>
    <Night t={t} sky="#182b2e" fog="#24423c" density={0.042} amb={0.85} hemi={0.95} moonI={2.1} moonC={KIT.cold} disc={[-12, 12, -38]} rim={0.95} fill={0.7} stars />
    <Ground flat={14} c="#22322b" />
    <DeadTree at={[-3.0, 0, -4.5]} s={1.2} t={t} seed={2} c="#101816" />
    <DeadTree at={[3.2, 0, -5.2]} s={1.3} t={t} seed={5} c="#101816" />
    <Person s={BOY} at={[-0.65, 0, 0.3]} rot={0.45} t={t} pose={v?.pose || 'idle'} expr={v?.expr || 'calm'} seed={4} />
    <Ickbarr at={[0.35, 0, 0.1]} rot={-0.35} t={t} form={v?.form || 'doll'} scale={v?.form === 'awakened' ? 1 : 1.3} pose={v?.ickPose || 'reach'} jaw={v?.jaw ?? 0.4} seed={9} />
    {v?.ghouls && [-1.8, 1.9].map((x, i) => (
      <group key={i} position={[x, 0.2 * Math.sin(t * 1.5 + i), -2.4]}>
        <mesh position={[0, 1.1, 0]} material={M('#0d1212')}><cylinderGeometry args={[0.18, 0.38, 1.7, 6]} /></mesh>
        <mesh position={[0, 2.05, 0]} scale={0.22} material={M('#121818')}><icosahedronGeometry args={[1, 0]} /></mesh>
      </group>
    ))}
    <Mist t={t} n={8} area={[-7, 7, -7, 4]} y={0.4} o={0.22} c="#3e6a5c" size={7} />
  </>);
};
dream_world.cam = (v): CamSpec => ({
  p: [0.0, 0.96, Math.max(2.35, d(v, 3.2))],
  l: [-0.15, 0.72, 0.15],
  fov: v?.fr === 'close' || v?.fr === 'detail' ? 32 : v?.fr === 'bust' ? 37 : 44,
  move: v?.cm || 'arc',
  amt: 0.32,
  dir: v?.dir ?? 1,
});

// 13. SUBURBAN STREET AT NIGHT: Teen biking/running home chased by glowing eyes in bushes
export const teen_bike: Set3 = ({ t, v, tag }: SetP) => {
  if (v?.tag === 'dogs') tag({ at: [-3.2, 0.62, -3.1], text: 'RUSTLING BUSHES', side: 1, at2: 0.25 });
  return (<>
    <SuburbanStreet t={t} dogs={v?.dogs ?? true} bike={v?.bike ?? true} />
    <Person s={TEEN} at={[-0.25, 0, 0.2]} rot={v?.rot ?? 0.25} t={t} pose={v?.pose || 'run'} travel={false} expr={v?.expr || 'fear'} seed={8} />
  </>);
};
teen_bike.cam = (v): CamSpec => ({
  p: [1.3, 1.35, d(v, 3.4)],
  l: [-0.3, 1.05, -0.5],
  fov: 48,
  move: v?.cm || 'truck',
  amt: 0.7,
  dir: v?.dir ?? 1,
});

// 14. MONSTER INTRO IN TEEN BEDROOM: the 7 official beats ('dark' -> 'wrong' -> 'loom' -> 'over' -> 'sockets' -> 'scale' -> 'lunge')
const INTRO_AT: V3 = [-0.2, 0, -0.35];
const INTRO_ROT = 0.25;
export const teen_reveal: Set3 = ({ t, len, v }: SetP) => {
  const beat: IntroBeat = v?.beat || 'loom';
  const hit = beat === 'lunge' ? flashK(t, len * 0.78, 0.9) : 0; // single smooth white hit, never strobe
  return (<>
    <Night t={t} indoor density={0.028} amb={0.78} hemi={0.9} moonI={1.2} rim={0.75} fill={0.55} disc={null} stars={false} fog={KIT.fog} />
    <ChildBedroom t={t} nightlight={0} lamp={0} bump={0} />
    <pointLight position={[-1.4, 1.85, -1.6]} intensity={1.8} distance={7} decay={1.5} color={KIT.cold} />
    <Person s={TEEN} at={[-1.7, 0, 0.65]} rot={0.9} t={t} pose={beat === 'lunge' ? 'recoil' : 'cower'} expr="fear" seed={6} />
    <IckbarrIntro beat={beat} t={t} len={len} at={INTRO_AT} rot={INTRO_ROT} />
    {hit > 0 && <pointLight position={[0.0, 1.3, 1.4]} intensity={14 * hit} distance={9} decay={1.2} color="#ffffff" />}
  </>);
};
teen_reveal.cam = (v): CamSpec => introCam(v?.beat || 'loom', INTRO_AT, ICK_SPEC.height, INTRO_ROT);

// 15. TEEN BEDROOM DOOR & LIGHT SWITCH: switch fails, door slams itself shut
export const teen_door: Set3 = ({ t, v, tag }: SetP) => {
  if (v?.tag === 'switch') tag({ at: [0.78, 1.25, -3.08], text: 'DEAD SWITCH', side: -1, at2: 0.25 });
  if (v?.tag === 'slam') tag({ at: [1.4, 1.1, -3.08], text: 'LOCKED IN DARK', side: -1, at2: 0.35 });
  return (<>
    <Night t={t} indoor density={0.028} amb={0.85} hemi={0.95} moonI={1.35} rim={0.82} fill={0.62} disc={null} stars={false} fog={KIT.fog} />
    <ChildBedroom t={t} nightlight={0} lamp={0} door={v?.door ?? 0.0} />
    <pointLight position={[-1.2, 1.85, -1.4]} intensity={2.6} distance={7.5} decay={1.45} color={KIT.cold} />
    <Person s={TEEN} at={[1.25, 0, -2.15]} rot={0.15} t={t} pose={v?.pose || 'reach'} expr={v?.expr || 'shock'} seed={10} tremble={1.2} />
    {v?.ick && <Ickbarr at={[-0.8, 0, 0.4]} rot={2.4} t={t} form="awakened" pose="stand" jaw={0.25} seed={11} />}
  </>);
};
teen_door.cam = (v): CamSpec => {
  if (v?.fr === 'detail') {
    return { p: [0.35, 1.32, -0.75], l: [1.18, 1.15, -2.75], fov: 40, move: v?.cm || 'push', amt: 0.25, dir: v?.dir ?? 1 };
  }
  return {
    p: [0.35, 1.35, Math.max(-0.5, d(v, 2.2) - 1.2)],
    l: [1.2, 1.2, -2.6],
    fov: v?.fr === 'close' ? 36 : 44,
    move: v?.cm || 'push',
    amt: 0.3,
    dir: v?.dir ?? 1,
  };
};

// 16. NIGHTMARE FOREST: chartreuse lightning, hanging pale shapes, swarming ground insects, giant footsteps behind
export const forest_hell: Set3 = ({ t, len, v, tag }: SetP) => {
  if (v?.tag === 'sky') tag({ at: [1.2, 3.2, -5.0], text: 'CHARTREUSE SKY', side: -1, at2: 0.25 });
  if (v?.tag === 'bugs') tag({ at: [0.4, 0.15, -1.5], text: 'SWARMING INSECTS', side: 1, at2: 0.3 });
  if (v?.tag === 'steps') tag({ at: [0.0, 1.6, 1.8], text: 'FOOTSTEPS BEHIND', side: 1, at2: 0.35 });
  return (<>
    <NightmareForest t={t} len={len} lightning={v?.lightning ?? true} insects={v?.insects ?? true} />
    <Person s={TEEN} at={[0.0, 0, 0.5]} rot={v?.rot ?? Math.PI} t={t} pose={v?.pose || 'recoil'} expr={v?.expr || 'fear'} seed={8} tremble={v?.tremble ?? 1.2} />
    {v?.behind && <Ickbarr at={[-0.85, 0, 1.35]} rot={Math.PI - 0.35} t={t} form="elder" scale={1.25} pose="loom" jaw={0.65} seed={19} />}
  </>);
};
forest_hell.cam = (v): CamSpec => ({
  p: v?.fr === 'detail' ? [0.65, 0.58, -0.35] : [0.85, 1.55, Math.max(2.6, d(v, 3.6)) + 0.7],
  l: v?.fr === 'detail' ? [0.1, 0.12, -1.6] : [-0.15, 1.35, -1.4],
  fov: v?.fr === 'close' ? 34 : v?.fr === 'bust' ? 38 : 48,
  move: v?.cm || 'arc',
  amt: 0.34,
  dir: v?.dir ?? 1,
  shake: v?.shake ?? 0,
});

// 17. FEEDING & SCAVENGING MONTAGE: brother's keepsake box, sister's pillow, alley teeth, rearranging curtains & growing warmer
export const teeth_hunt: Set3 = ({ t, v, tag }: SetP) => {
  if (v?.tag === 'brother') tag({ at: [0.0, 0.84, 0.2], text: "BROTHER'S TEETH", side: 1, at2: 0.3 });
  if (v?.tag === 'warmer') tag({ at: [0.35, 1.35, -0.3], text: 'WARM & LIFELIKE', side: -1, at2: 0.3 });
  if (v?.tag === 'curtains') tag({ at: [-1.6, 1.65, -2.95], text: 'EXTRA CURTAINS', side: 1, at2: 0.3 });
  const mode = v?.mode || 'box';
  return (<>
    <Night t={t} indoor density={0.026} amb={0.82} hemi={0.9} moonI={1.25} rim={0.75} fill={0.58} disc={null} stars={false} fog={KIT.fog} />
    <ChildBedroom t={t} nightlight={mode === 'rearrange' ? 0.5 : 0.9} extraCurtains={mode === 'rearrange'} bump={0} />
    {mode === 'box' && <>
      <Table at={[0, 0, 0]} w={0.9} d={0.6} h={0.75} c="#4e4032" />
      <ToothPile at={[0, 0.78, 0]} n={10} box />
      <Person s={TEEN} at={[-0.75, 0, 0.45]} rot={1.2} t={t} pose="hold" expr="determined" seed={12} />
      <Ickbarr at={[0.75, 0, -0.25]} rot={-0.8} t={t} form="awakened" pose="bend" jaw={0.55} seed={14} />
    </>}
    {mode === 'sister' && <>
      <Person s={SIS} at={[-1.65, sleepY(SIS), 0.55]} rot={0} t={t} pose="sleep" expr="sleepy" seed={15} />
      <Person s={TEEN} at={[-0.6, 0, 0.3]} rot={-1.4} t={t} pose="reach" expr="fear" seed={16} />
    </>}
    {mode === 'rearrange' && <>
      <Ickbarr at={[0.35, 0, -0.3]} rot={0.25} t={t} form="elder" pose={v?.pose || 'stalk'} travel={false} jaw={0.48} seed={17} />
      <Person s={TEEN} at={[-0.95, 0, 1.1]} rot={0.6} t={t} pose="idle" expr="fear" seed={18} />
    </>}
  </>);
};
teeth_hunt.cam = (v): CamSpec => ({
  p: v?.fr === 'detail' ? [-0.15, 1.32, 1.15] : [-0.25, 1.50, Math.max(2.45, d(v, 2.9))],
  l: v?.fr === 'detail' ? [0.0, 0.80, 0.0] : [0.0, 1.16, -0.15],
  fov: v?.fr === 'detail' ? 34 : v?.fr === 'bust' ? 42 : 46,
  move: v?.cm || 'arc',
  amt: 0.3,
  dir: v?.dir ?? 1,
});

// 18. PARKING GARAGE: Elias fumbling keys, Adult walking past pillar, cutaway of dropped CarKeys (NO violence shown!)
export const garage_scene: Set3 = ({ t, v, tag }: SetP) => {
  if (v?.tag === 'keys') tag({ at: [0.05, 0.08, 0.35], text: 'CAR KEYS', side: 1, at2: 0.25 });
  if (v?.tag === 'molars') tag({ at: [0.35, 1.48, 0.1], text: 'YELLOW MOLARS', side: -1, at2: 0.3 });
  const keysOnly = v?.fr === 'detail' || v?.keysOnly;
  return (<>
    <ParkingGarage t={t} carLights={1} keysFloor={keysOnly || v?.keysFloor} />
    {!keysOnly && <>
      <Person s={MAN} at={[0.35, 0, 0.1]} rot={v?.manRot ?? -0.55} t={t} pose={v?.manPose || 'idle'} expr={v?.manExpr || 'calm'} seed={20} />
      <Person s={ADULT} at={[-1.4, 0, 0.8]} rot={1.1} t={t} pose={v?.pose || 'walk'} travel={false} expr={v?.expr || 'determined'} seed={21} />
    </>}
    {keysOnly && <CarKeys at={[0.05, 0.05, 0.35]} />}
  </>);
};
garage_scene.cam = (v): CamSpec => {
  if (v?.fr === 'detail' || v?.keysOnly) {
    return { p: [0.45, 0.45, 1.05], l: [0.05, 0.08, 0.35], fov: 36, move: v?.cm || 'push', amt: 0.25, dir: v?.dir ?? 1 };
  }
  if (v?.fr === 'close' || v?.fr === 'bust') {
    return { p: [-0.55, 1.42, 1.75], l: [0.35, 1.25, 0.1], fov: v?.fr === 'close' ? 36 : 42, move: v?.cm || 'arc', amt: 0.28, dir: v?.dir ?? 1 };
  }
  return { p: [-2.1, 1.42, Math.max(2.4, d(v, 3.2))], l: [0.25, 1.0, -0.4], fov: 46, move: v?.cm || 'arc', amt: 0.3, dir: v?.dir ?? 1 };
};

// 19. MANDATORY 20-SECOND END SCREEN (long video only, 1920x1080)
const EndOverlay: React.FC<SetP> = ({ t, v }) => {
  const appear = Math.min(1, t / 1.2);
  const q: string = v?.q || 'Would you have kept feeding Ickbarr?';
  const words = q.split(' ');
  const lines: string[] = [];
  let cur = '';
  words.forEach((w) => {
    if ((cur + ' ' + w).trim().length > 24) { lines.push(cur.trim()); cur = w; }
    else cur = (cur + ' ' + w).trim();
  });
  if (cur) lines.push(cur);

  const Frame = (x: number, y: number, w: number, h: number, ph: number) => {
    const c = 34, o = 0.55 + 0.2 * Math.sin(t * 2 + ph);
    return (
      <g opacity={o}>
        <rect x={x} y={y} width={w} height={h} rx={10} fill="#05070c" opacity={0.58} />
        <rect x={x} y={y} width={w} height={h} rx={10} fill="none" stroke="#e8dcc4" strokeWidth={2} opacity={0.35} />
        {[[x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1]].map(([a, b, sx, sy], i) => (
          <path key={i} d={`M${a},${b + sy * c} V${b} H${a + sx * c}`} stroke="#e8dcc4" strokeWidth={5} fill="none" />
        ))}
      </g>
    );
  };

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <g opacity={appear} transform="translate(92,166)">
          {lines.map((l, i) => (
            <text key={i} x={0} y={i * 76} fill="#f2e6cf" fontFamily="Lora, Georgia, serif" fontWeight={700} fontSize={62} letterSpacing={1}>{l}</text>
          ))}
          <rect x={0} y={lines.length * 76 - 40} width={140} height={6} fill={KIT.red} />
        </g>
        <text x={92} y={1046} fill="#e8dcc4" opacity={0.58 * appear} fontFamily="Lora, Georgia, serif" fontSize={26} letterSpacing={6}>SCROLL KAOS</text>
        {Frame(1110, 112, 704, 396, 0)}
        {Frame(1110, 572, 704, 396, 1)}
        <g opacity={0.6 + 0.25 * Math.sin(t * 2.4)}>
          <circle cx={905} cy={830} r={112} fill="#05070c" opacity={0.55} />
          <circle cx={905} cy={830} r={122} fill="none" stroke={KIT.red} strokeWidth={5} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const end: Set3 = ({ t }: SetP) => (<>
  <Night t={t} sky={KIT.night} fog={KIT.fog} density={0.036} amb={0.82} hemi={0.95} moonI={2.1} moonC={KIT.cold} rim={0.95} fill={0.7} disc={null} />
  <Ground flat={12} c="#26332c" />
  <Forest t={t} n={16} area={[-16, 4, -22, -6]} dead={0.5} />
  {/* Keep hero + faint Ickbarr cleanly on the LEFT half so right video boxes + subscribe zone stay unobstructed */}
  <Person s={ADULT} at={[-1.55, 0, 0.8]} rot={0.4} t={t} pose="look" expr="fear" side={-1} seed={3} />
  <Ickbarr at={[-0.65, 0, -2.5]} rot={0.15} t={t} form="elder" pose="stand" jaw={0.35} seed={9} />
  <Mist t={t} n={6} area={[-8, 6, -8, 4]} y={0.35} o={0.16} c={KIT.fog} size={7} />
</>);
end.cam = (): CamSpec => ({ p: [0.3, 1.35, 4.4], l: [-0.2, 1.15, -0.5], fov: 46, move: 'hold', breath: 0.9 });
end.overlay = EndOverlay;

export const SETS: Record<string, Set3> = {
  apt_ceiling, apt_room, apt_dentures,
  kid_bed, kid_window, kid_closet, kid_underbed, kid_shelf, kid_hall,
  sewing_table, ick_explain, dream_world,
  teen_bike, teen_reveal, teen_door, forest_hell, teeth_hunt,
  garage_scene, end,
};
void sway; void Table; void Shelf; void Rug; void Bed;
