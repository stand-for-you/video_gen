import React from 'react';
import { Set3, SetP } from './Stage3';
import { CamSpec } from './k3/Cam';
import { V3, sway, ss } from './k3/core';
import { Night, Mist, Halo } from './k3/World';
import { Person, Expr } from './k3/Person';
import { flashK } from './k3/Intro';
import { EndScreen3, endCam } from './End3';
import { withTags } from './TagOv';
import {
  KIT, Ick, IckLight, Shade, KidRoom, ParentsRoom, Hall, SewCorner, Kitchen, DreamLand, Street, OtherPlace, Closet, SisterRoom,
  StudyDesk, Apartment, Garage, PatchQuilt, ToothEnvelope, ToothTin, Bicycle, DogShadow, Sock, Hammer, Keys,
  GIRL6, GIRL6_DAY, GIRL11, GIRL11_PJ, WOMAN, WOMAN_HOME, MOM, MOM_ROBE, DAD, BROTHER, SISTER, MAN, IckState, IckPose,
} from './IckKit';
// ===== STORY SLOT: LONG-video sets (1920x1080), "Ickbarr Bigelsteine", kit u. Every set = a place + its people + its own moving camera.
// The scene table (story/scenes_long.py) picks a set and its options: fr = framing (wide|waist|bust|close|detail), cm = camera move,
// a = which of the set's camera angles, plus cast keys (pose, expr, who...) and state keys (m = room mode, lamp, door...).
// Camera habit of this kit: low "doll's-eye" views and a slow vertigo on every reveal of Ick. All motion is eased (smoothstep).
const FR: Record<string, number> = { wide: 1, waist: 0.66, bust: 0.46, close: 0.34, detail: 0.26 };
const fr = (v: any) => FR[v?.fr as string] ?? 1;
type Ang = [V3, V3, Partial<CamSpec>?];
const C = (p: V3, l: V3, v: any, o: Partial<CamSpec> = {}): CamSpec => { const k = fr(v); return { p: [l[0] + (p[0] - l[0]) * k, l[1] + (p[1] - l[1]) * k, l[2] + (p[2] - l[2]) * k], l, fov: 44, move: 'push', amt: 0.28, dir: v?.dir ?? 1, breath: 1, ...o, ...(v?.cm ? { move: v.cm } : {}) }; };
const A = (v: any, angs: Ang[]): CamSpec => { const g = angs[(v?.a ?? 0) % angs.length]; return C(g[0], g[1], v, g[2] || {}); };
const NightIn = ({ t, amb = 0.62, moon = 1 }: { t: number; amb?: number; moon?: number }) => <Night t={t} indoor density={0.028} amb={amb} moonI={0.9 * moon} rim={0.5} fill={0.42} disc={null} stars={false} sky={KIT.night} fog={KIT.fog} />;
const DayIn = ({ t }: { t: number }) => <Night t={t} indoor density={0.012} amb={0.8} ambC="#b8a890" moonI={1.15} moonC="#ffe8c8" hemi={1.0} rim={0.4} fill={0.6} disc={null} stars={false} sky="#d8cbb0" fog="#cfc2a6" />;
const Out = ({ t, amb = 0.62 }: { t: number; amb?: number }) => <Night t={t} density={0.03} amb={amb} moonI={1.6} rim={0.6} fill={0.5} sky={KIT.sky} fog={KIT.fog} disc={[-30, 26, -90]} />;
const GarageAir = ({ t }: { t: number }) => <Night t={t} indoor density={0.045} amb={0.58} ambC="#6a8078" moonI={0.4} rim={0.5} fill={0.4} disc={null} stars={false} sky="#101418" fog="#1c2624" />;
const P = (v: any, k: string, d: any) => (v && v[k] !== undefined ? v[k] : d);
// people in bed: the girl lying under the quilt (her head on the pillow), or sitting up with the quilt over her legs
const GirlInBed: React.FC<{ t: number; v: any; s?: typeof GIRL6; sit?: boolean; expr?: Expr }> = ({ t, v, s = GIRL6, sit = false, expr }) => sit
  ? <><Person s={s} at={[-2.1, 0.31, -0.55]} rot={Math.PI / 2} t={t} pose="sit" expr={expr || P(v, 'expr', 'fear')} seed={3} tremble={P(v, 'tremble', 0)} look={[P(v, 'lookY', 0), 0]} talk={v?.who === 'child' ? v.lip : 0} rig={{ shLf: 0.9, elL: 1.4, shRf: 0.9, elR: 1.4 }} /><PatchQuilt at={[-1.55, 0, -0.55]} rot={Math.PI / 2} t={t} w={1.15} lump={0.7} fold={0} lz={0.35} ll={0.55} /></>
  : <><Person s={s} at={[-1.85, 0, -0.55]} rot={Math.PI / 2} t={t} pose="sleep" expr={expr || P(v, 'expr', 'sleepy')} seed={3} look={[P(v, 'lookY', 0), 0]} /><PatchQuilt at={[-1.55, 0, -0.55]} rot={Math.PI / 2} t={t} w={1.15} lump={1} fold={0.15} lz={0.05} ll={0.62} /></>;
const IckAt: React.FC<{ t: number; v: any; at: V3; rot?: number; st?: IckState; pose?: IckPose; tilt?: V3; light?: number; scale?: number }> = ({ t, v, at, rot = 0, st, pose, tilt, light = 1, scale }) => {
  const S: IckState = P(v, 'ist', st || 'doll'); const k = scale ?? (S === 'dream' || S === 'fed' ? 2.4 : 1);
  const talking = v?.who === 'creature' ? v.lip : 0;
  return <><Ick at={at} rot={rot} t={t + (v?.off ?? 0)} state={S} pose={P(v, 'ipose', pose || 'sit')} tilt={tilt} jaw={talking} scale={scale} look={[P(v, 'iy', 0), P(v, 'ix', 0)]} />{light > 0 && <IckLight at={at} h={0.46 * k} k={light} />}</>;
};
// ---------------------------------------------------------------------------------------------------------------------------
//  TEASER - the apartment at 22, Ick on the ceiling corner
// ---------------------------------------------------------------------------------------------------------------------------
const CEIL: V3 = [-2.75, 2.6, -2.55];
const ceilIck = (t: number, v: any) => <><IckAt t={t} v={v} at={CEIL} rot={0.75} st="fed" pose="cling" tilt={[0.25, 0, Math.PI]} light={3.4} /><Halo at={[CEIL[0] + 0.3, 2.05, CEIL[2] + 0.3]} r={0.9} c="#b8c6ff" o={0.1} t={t} /></>;
export const ceil: Set3 = ({ t, v }: SetP) => (<>
  <NightIn t={t} amb={0.55} />
  <Apartment t={t} lamp={P(v, 'lamp', 0.5)} dark />
  {ceilIck(t, v)}
  {P(v, 'woman', 1) > 0 && <Person s={P(v, 'coat', 1) ? WOMAN : WOMAN_HOME} at={[-1.1, 0, -0.75]} rot={2.45} t={t} pose={P(v, 'pose', 'idle')} expr={P(v, 'expr', 'calm')} look={[0, -0.42]} seed={5} />}
</>);
ceil.cam = (v) => A(v, [[[-0.1, 1.05, -0.3], [-2.45, 1.95, -2.4], { fov: 52, move: 'vertigo', amt: 0.3 }], [[1.0, 1.3, 1.5], [-1.6, 1.6, -1.7], { fov: 52 }], [[0.6, 2.1, 0.2], [-2.6, 1.9, -2.5], { fov: 46, move: 'arc' }], [[-1.0, 1.55, -0.3], [-2.6, 2.05, -2.4], { fov: 40 }]]);
export const apdoor: Set3 = ({ t, v }: SetP) => (<>
  <NightIn t={t} amb={0.5} />
  <Apartment t={t} lamp={P(v, 'lamp', 0)} dark />
  {ceilIck(t, v)}
  {P(v, 'woman', 0) > 0 && <Person s={WOMAN} at={[2.6, 0, 1.5]} rot={-2.2} t={t} pose={P(v, 'pose', 'walk')} travel={false} expr="calm" seed={6} />}
</>);
apdoor.cam = (v) => A(v, [[[3.0, 1.55, 2.6], [-1.8, 1.5, -2.0], { fov: 50, move: 'push', amt: 0.18 }], [[2.8, 0.6, -0.4], [-2.6, 2.1, -2.5], { fov: 46, move: 'tilt', amt: 0.5 }]]);
// ---------------------------------------------------------------------------------------------------------------------------
//  THE BEDROOM (age 6)
// ---------------------------------------------------------------------------------------------------------------------------
const roomCams: Ang[] = [
  [[1.6, 1.55, 2.3], [-1.3, 0.75, -0.9], { fov: 46 }],          // 0 the room from the hall door side
  [[-0.2, 0.9, 0.9], [-2.2, 0.75, -0.6], { fov: 44 }],          // 1 low, beside the bed (doll's-eye)
  [[2.3, 1.6, -0.3], [-1.6, 0.9, -1.6], { fov: 46 }],           // 2 from the shelf (Ick's eye line)
  [[-0.6, 2.2, 1.6], [-1.9, 0.55, -0.6], { fov: 44 }],          // 3 high over the bed
];
const Room6: React.FC<{ t: number; v: any }> = ({ t, v }) => {
  const m = P(v, 'm', 'night');
  return (<>
    {m === 'dawn' || m === 'day' || m === 'dust' ? <DayIn t={t} /> : <NightIn t={t} amb={m === 'dark' ? 0.45 : 0.62} />}
    <KidRoom t={t} mode={m} closet={P(v, 'closet', 0)} door={P(v, 'door', 0)} switchUp={P(v, 'sw', 0) > 0} />
  </>);
};
// the girl in bed: scared, sitting up, hiding, sleeping
export const kidbed: Set3 = ({ t, v }: SetP) => (<>
  <Room6 t={t} v={v} />
  <GirlInBed t={t} v={v} sit={P(v, 'sit', 1) > 0} />
  {P(v, 'ick', 0) > 0 && <IckAt t={t} v={v} at={[-2.36, 0.62, -1.58]} rot={0.9} />}
  {P(v, 'shade', 0) > 0 && <Shade at={[2.2, 0, -2.25]} t={t} kind="tall" o={0.75} />}
</>);
kidbed.cam = (v) => A(v, roomCams);
// a parent checks: dad under the bed, mom at the closet
export const check: Set3 = ({ t, v }: SetP) => (<>
  <Room6 t={t} v={{ ...v, closet: P(v, 'who2', 'dad') === 'mom' ? 0.8 : 0 }} />
  <GirlInBed t={t} v={v} sit />
  {P(v, 'who2', 'dad') === 'dad'
    ? <Person s={DAD} at={[-0.25, 0, -0.1]} rot={-Math.PI / 2 - 0.2} t={t} pose="crouch" expr="calm" seed={8} look={[0, 0.3]} />
    : <Person s={MOM_ROBE} at={[1.4, 0, -1.7]} rot={Math.PI} t={t} pose="reach" expr="calm" seed={9} />}
</>);
check.cam = (v) => A(v, [[[1.9, 1.4, 1.8], [-0.6, 0.8, -0.8], { fov: 48 }], [[-1.0, 1.35, 1.4], [0.6, 0.9, -1.5], { fov: 46 }], [[0.9, 0.35, 0.9], [-1.0, 0.25, -0.5], { fov: 50 }]]);
// the closet: door ajar, the dark inside, and (later) Ick standing guard in front of it
export const closet6: Set3 = ({ t, v }: SetP) => (<>
  <Room6 t={t} v={{ ...v, closet: P(v, 'closet', 0.55) }} />
  {P(v, 'shade', 1) > 0 && <Shade at={[1.62, 0, -2.78]} t={t} kind="tall" s={0.9} o={0.8} seed={4} />}
</>);
closet6.cam = (v) => A(v, [[[2.4, 1.15, 0.2], [1.5, 0.9, -2.5], { fov: 46 }], [[2.0, 0.4, -1.0], [1.5, 0.5, -2.6], { fov: 50 }], [[2.5, 1.6, -0.6], [1.4, 0.8, -2.5], { fov: 42 }]]);
// the window: the shapes, the head pressed on the glass
export const win6: Set3 = ({ t, v }: SetP) => (<>
  <Room6 t={t} v={v} />
  {P(v, 'face', 1) > 0 && <Shade at={[-1.3 + sway(t, 7, 0.05, 2), 1.5, -2.6]} t={t} kind="head" s={0.85} o={0.82} />}
  {P(v, 'girl', 0) > 0 && <GirlInBed t={t} v={v} sit />}
</>);
win6.cam = (v) => A(v, [[[-0.2, 1.3, 0.2], [-1.3, 1.35, -2.6], { fov: 46 }], [[-2.1, 1.0, -0.9], [-1.2, 1.4, -2.6], { fov: 48 }], [[0.6, 1.0, -1.3], [-1.3, 1.3, -2.6], { fov: 42 }]]);
export const nlight: Set3 = ({ t, v }: SetP) => (<>
  <Room6 t={t} v={v} />
  {P(v, 'shade', 1) > 0 && <Shade at={[0.9, 0, -2.4]} t={t} kind="tall" s={0.95} o={0.6} seed={6} />}
</>);
nlight.cam = (v) => A(v, [[[-0.15, 0.45, -1.7], [-0.35, 0.33, -2.64], { fov: 40 }], [[1.5, 1.2, 0.2], [0.6, 1.1, -2.5], { fov: 48 }]]);
// under the bed: a low floor view, the hairy shape in the dark
export const underbed: Set3 = ({ t, v }: SetP) => (<>
  <Room6 t={t} v={v} />
  <PatchQuilt at={[-1.55, 0, -0.55]} rot={Math.PI / 2} t={t} w={1.15} lump={0} fold={0.2} />
  {P(v, 'beast', 1) > 0 && <><Halo at={[-1.7, 0.25, -0.75]} r={0.8} c={KIT.peach} o={0.4} t={t} /><Shade at={[-1.5, 0.02, -0.05]} t={t} kind="beast" s={0.6} o={0.92} /></>}
</>);
underbed.cam = (v) => A(v, [[[-0.9, 0.42, 1.5], [-1.5, 0.2, -0.2], { fov: 48 }], [[0.4, 0.5, 0.9], [-1.5, 0.2, -0.2], { fov: 46 }]]);
// a parent sitting on the bed: "just a bad dream"; dad at the door with the hall light
export const comfort: Set3 = ({ t, v }: SetP) => (<>
  <Room6 t={t} v={{ ...v, door: P(v, 'who2', 'mom') === 'dad' ? 0.9 : 0.4 }} />
  <GirlInBed t={t} v={v} sit expr={P(v, 'expr', 'sad')} />
  {P(v, 'who2', 'mom') === 'mom'
    ? <Person s={MOM_ROBE} at={[-1.45, 0.16, 0.12]} rot={Math.PI} t={t} pose="sit" expr="calm" seed={9} look={[0.5, 0]} talk={0.15 + 0.1 * Math.sin(t * 5)} />
    : <Person s={DAD} at={[2.3, 0, 1.7]} rot={-2.3} t={t} pose="idle" expr="calm" seed={8} />}
</>);
comfort.cam = (v) => A(v, [[[0.4, 1.3, 1.7], [-1.7, 0.95, -0.3], { fov: 46 }], [[-0.3, 1.1, -1.9], [-1.4, 0.9, 0.2], { fov: 46 }], [[-2.3, 1.4, 1.2], [1.0, 1.0, 0.8], { fov: 48 }]]);
// the looming shadow over the bed while she hides under the quilt
export const loom6: Set3 = ({ t, v }: SetP) => (<>
  <Room6 t={t} v={{ ...v, m: 'dark' }} />
  <PatchQuilt at={[-1.55, 0, -0.55]} rot={Math.PI / 2} t={t * 2.4} w={1.15} lump={1.5} fold={0} lz={-0.2} ll={0.75} />
  {P(v, 'shade', 1) > 0 && <Shade at={[-0.7, 0, -0.1]} rot={-1.3} t={t} kind="tall" s={1.1} o={0.7} seed={8} />}
</>);
loom6.cam = (v) => A(v, [[[0.9, 1.9, 1.6], [-1.6, 0.6, -0.6], { fov: 46, shake: 0.15 }], [[-2.4, 1.3, 1.4], [-1.2, 0.8, -0.6], { fov: 46 }]]);
// ---------------------------------------------------------------------------------------------------------------------------
//  THE HOUSE AT NIGHT: hallway, parents' room, brother, sister
// ---------------------------------------------------------------------------------------------------------------------------
export const hall: Set3 = ({ t, v }: SetP) => {
  const gz = P(v, 'gz', 2.6) - P(v, 'run', 1) * 3.2 * ss(t / 3);
  return (<>
    <NightIn t={t} amb={0.55} />
    <Hall t={t} lit={P(v, 'lit', 0.7)} />
    {P(v, 'girl', 1) > 0 && <Person s={GIRL6} at={[0.1, 0, gz]} rot={Math.PI} t={t} pose={P(v, 'pose', 'run')} travel={false} expr={P(v, 'expr', 'scream')} seed={3} />}
    {P(v, 'bro', 0) > 0 && <Person s={BROTHER} at={[0.85, 0, -0.45]} rot={-1.9} t={t} pose="idle" expr="sleepy" seed={11} />}
    {P(v, 'hug', 0) > 0 && <IckAt t={t} v={v} at={[0.1, 0.48, gz - 0.16]} rot={Math.PI} light={0.5} />}
  </>);
};
hall.cam = (v) => A(v, [[[0.35, 1.0, 4.2], [0, 0.9, -2.0], { fov: 48, move: 'pull', amt: 0.2 }], [[0.6, 1.5, -3.6], [0, 0.8, 1.5], { fov: 46 }], [[-0.8, 0.5, 0.6], [0.7, 0.9, -0.5], { fov: 44 }]]);
export const parents: Set3 = ({ t, v }: SetP) => (<>
  <NightIn t={t} amb={0.55} />
  <ParentsRoom t={t} lamp={P(v, 'lamp', 1)} />
  {P(v, 'up', 1) > 0
    ? <Person s={MOM_ROBE} at={[-0.9, 0.18, -1.85]} rot={0} t={t} pose="sit" expr={P(v, 'expr', 'shock')} seed={9} rig={{ shLf: 0.5, elL: 0.6 }} />
    : <Person s={MOM_ROBE} at={[-0.9, 0, -1.45]} rot={0} t={t} pose="sleep" expr="sleepy" seed={9} />}
  <Person s={DAD} at={[0.1, 0, -1.45]} rot={0} t={t} pose="sleep" expr="sleepy" seed={8} />
  <PatchQuilt at={[-0.4, 0, -1.4]} t={t} w={2.0} lump={0.8} fold={0.1} lz={0.45} ll={0.6} />
  {P(v, 'girl', 1) > 0 && <Person s={GIRL6} at={[1.1, 0, 0.0]} rot={-2.3} t={t} pose={P(v, 'pose', 'scream')} expr="scream" seed={3} />}
</>);
parents.cam = (v) => A(v, [[[2.4, 1.6, 2.2], [-0.4, 0.8, -1.2], { fov: 48, shake: 0.08 }], [[-2.2, 1.5, 0.8], [0.6, 0.9, -0.8], { fov: 46 }], [[0.4, 1.7, -0.2], [-0.6, 0.8, -1.9], { fov: 44 }]]);
export const sisroom: Set3 = ({ t, v }: SetP) => (<>
  <NightIn t={t} amb={0.58} />
  <SisterRoom t={t} />
  {P(v, 'spose', 'sit') === 'sleep'
    ? <Person s={SISTER} scale={0.92} at={[-1.1, 0, -1.35]} rot={0} t={t} pose="sleep" expr="sleepy" seed={12} />
    : <Person s={SISTER} scale={P(v, 'baby', 1) ? 0.66 : 0.92} at={[-1.1, 0.27, -1.6]} rot={0} t={t} pose={P(v, 'spose', 'sit')} expr={P(v, 'sexpr', 'sad')} seed={12} />}
  <PatchQuilt at={[-1.1, 0, -0.9]} t={t} w={0.95} lump={0.6} fold={0} lz={0.2} ll={0.5} />
  {P(v, 'girl', 0) > 0 && <Person s={GIRL11_PJ} scale={1.2} at={[0.1, 0, -0.6]} rot={-2.0} t={t} pose={P(v, 'pose', 'crouch')} expr="determined" seed={3} />}
  {P(v, 'env', 0) > 0 && <ToothEnvelope at={[-1.0, 0.68, -1.75]} s={1.4} />}
</>);
sisroom.cam = (v) => A(v, [[[1.4, 1.5, 1.5], [-0.8, 0.7, -1.2], { fov: 46 }], [[-0.3, 0.9, -0.6], [-1.1, 0.7, -1.7], { fov: 40 }], [[1.6, 0.7, -0.4], [-0.6, 0.6, -1.5], { fov: 44 }]]);
export const kitchn: Set3 = ({ t, v }: SetP) => (<>
  <DayIn t={t} />
  <Kitchen t={t} />
  <Person s={MOM} at={[0.6, 0, -0.75]} rot={0} t={t} pose={P(v, 'mpose', 'sit')} expr={P(v, 'mexpr', 'calm')} seed={9} talk={P(v, 'mtalk', 0) ? 0.18 + 0.12 * Math.sin(t * 6) : 0} look={[P(v, 'mlook', 0), 0]} />
  <Person s={GIRL6_DAY} at={[-0.5, 0.0, 0.75]} rot={Math.PI} t={t} pose="sit" expr={P(v, 'gexpr', 'calm')} seed={3} />
  <Person s={SISTER} scale={0.62} at={[1.05, 0.38, 0.25]} rot={-Math.PI / 2 - 0.3} t={t} pose="sit" expr="smile" seed={12} />
  {P(v, 'dad', 0) > 0 && <Person s={DAD} at={[-1.4, 0, -0.8]} rot={0.7} t={t} pose="idle" expr="sleepy" seed={8} />}
</>);
kitchn.cam = (v) => A(v, [[[2.2, 1.6, 2.4], [0.1, 0.95, -0.1], { fov: 46 }], [[-1.8, 1.3, 1.6], [0.6, 1.0, -0.5], { fov: 44 }], [[1.8, 1.25, -1.6], [0.4, 0.95, 0.3], { fov: 44 }]]);
export const tired: Set3 = ({ t, v }: SetP) => (<>
  <NightIn t={t} amb={0.5} />
  <Kitchen t={t} night />
  <pointLight position={[0, 2.2, 0]} intensity={3.4} distance={6} decay={1.5} color="#ffd0a0" />
  <Person s={MOM_ROBE} at={[0.6, 0, -0.75]} rot={0} t={t} pose="sit" expr={P(v, 'mexpr', 'sad')} seed={9} look={[-0.3, 0.1]} />
  <Person s={DAD} at={[-0.6, 0, 0.75]} rot={Math.PI} t={t} pose="sit" expr="sleepy" seed={8} />
</>);
tired.cam = (v) => A(v, [[[2.0, 1.5, 1.8], [0, 0.95, 0], { fov: 46 }], [[-1.6, 1.25, -1.5], [0.4, 1.0, 0.2], { fov: 44 }]]);
export const housex: Set3 = ({ t, v }: SetP) => (<>
  <Out t={t} />
  <Street t={t} />
</>);
housex.cam = (v) => A(v, [[[0.5, 1.6, 6], [-9, 2.0, -2], { fov: 46, move: 'truck', amt: 1.0 }], [[3, 1.2, 9], [0, 1.6, -18], { fov: 44, move: 'push', amt: 0.18 }]]);
// ---------------------------------------------------------------------------------------------------------------------------
//  THE SOCK MONSTER IS MADE
// ---------------------------------------------------------------------------------------------------------------------------
export const sew: Set3 = ({ t, v }: SetP) => (<>
  <NightIn t={t} amb={0.55} />
  <SewCorner t={t} run={P(v, 'run', 1)} />
  <Person s={MOM} at={[0.0, 0, -0.45]} rot={Math.PI} t={t} pose="sit" expr={P(v, 'mexpr', 'determined')} seed={9} rig={{ shLf: 1.15, elL: 0.9, shRf: 1.15, elR: 0.9 }} look={[0, 0.25]} />
  {P(v, 'peek', 0) > 0 && <Person s={GIRL6} at={[-1.8, 0, 1.4]} rot={2.4} t={t} pose="look" side={1} expr="smile" seed={3} />}
  {P(v, 'ick', 0) > 0 && <IckAt t={t} v={v} at={[-0.25, 0.78, -1.15]} rot={0.3} pose="limp" light={0.5} />}
</>);
sew.cam = (v) => A(v, [[[1.6, 1.6, 1.4], [0, 0.95, -1.1], { fov: 46 }], [[-0.4, 1.05, -0.55], [0.0, 0.85, -1.3], { fov: 42 }], [[-1.9, 1.5, 1.8], [0, 0.9, -0.9], { fov: 44 }], [[1.2, 1.2, -0.6], [-0.1, 1.2, -0.45], { fov: 44 }]]);
export const scraps: Set3 = ({ t, v }: SetP) => (<>
  <NightIn t={t} amb={0.6} />
  <SewCorner t={t} run={0} />
  <Sock at={[0.2, 0.79, -1.05]} rot={[0, 0.2 + sway(t, 5, 0.04), 0]} />
</>);
scraps.cam = (v) => A(v, [[[0.6, 1.25, -0.45], [0.2, 0.8, -1.1], { fov: 40 }], [[1.7, 0.9, -0.6], [1.2, 0.3, -1.3], { fov: 44 }], [[-0.8, 1.2, -0.5], [-0.45, 0.82, -1.15], { fov: 38 }]]);
// Ick on the sewing table: the reveal (vertigo), then the explain shots with tags
export const ickshow: Set3 = ({ t, v }: SetP) => {
  const at: V3 = [0.0, 0.78, -1.0];
  return (<>
    <NightIn t={t} amb={0.62} />
    <SewCorner t={t} run={0} />
    <IckAt t={t} v={v} at={at} rot={P(v, 'irot', 0.15)} pose={P(v, 'ipose', 'stand')} light={1.2} />
  </>);
};
ickshow.cam = (v) => A(v, [[[0.45, 1.15, 0.2], [0.0, 1.0, -1.0], { fov: 36, move: 'vertigo', amt: 0.3 }], [[0.0, 1.06, -0.35], [0.0, 1.12, -1.0], { fov: 38 }], [[0.6, 1.1, -0.65], [0.0, 1.05, -1.0], { fov: 38 }], [[-0.55, 0.95, -0.55], [0.0, 1.0, -1.0], { fov: 38 }], [[0.18, 0.92, -0.75], [0.0, 0.95, -1.0], { fov: 34 }]]);
// the explain tags for Ick (policy 2H): they pop in with the words and point at the part being named
withTags(ickshow, (v) => {
  const tg = P(v, 'tags', 0); const y = 0.78;
  if (tg === 1) return [{ at: [0.05, y + 0.38, -0.91], text: 'BUTTON EYES', at2: 0.3, side: -1 }, { at: [0.14, y + 0.42, -1.0], text: 'FLOPPY CAT EARS', at2: 0.9, side: 1 }];
  if (tg === 2) return [{ at: [-0.11, y + 0.2, -0.98], text: 'STRIPED SOCKS', at2: 0.3, side: -1 }, { at: [0.08, y + 0.39, -0.93], text: 'FOOTBALL SOCK', at2: 1.0, side: 1 }];
  if (tg === 3) return [{ at: [0.0, y + 0.31, -0.91], text: 'ZIGZAG TEETH', at2: 0.3, side: 1 }];
  if (tg === 4) return [{ at: [0.0, y + 0.47, -1.0], text: 'MR. ICKBARR BIGELSTEINE', at2: 0.4, big: true, side: 1 }];
  return [];
});
export const gift: Set3 = ({ t, v }: SetP) => (<>
  <Room6 t={t} v={{ m: 'night' }} />
  <Person s={MOM} at={[0.5, 0, 1.1]} rot={-2.2} t={t} pose={P(v, 'mpose', 'reach')} expr="smile" seed={9} />
  <Person s={GIRL6} at={[-0.3, 0, 0.4]} rot={0.9} t={t} pose={P(v, 'pose', 'hug')} expr={P(v, 'expr', 'smile')} seed={3} />
  <IckAt t={t} v={v} at={[-0.2, 0.5, 0.48]} rot={0.9 + Math.PI} pose="limp" light={0.6} />
</>);
gift.cam = (v) => A(v, [[[1.7, 1.3, -0.7], [0.0, 0.85, 0.7], { fov: 48 }], [[-1.6, 1.15, 1.9], [0.1, 0.85, 0.7], { fov: 44 }], [[0.9, 0.95, -0.4], [-0.2, 0.8, 0.5], { fov: 42 }]]);
export const hug: Set3 = ({ t, v }: SetP) => (<>
  <Room6 t={t} v={v} />
  <GirlInBed t={t} v={v} sit={P(v, 'sit', 0) > 0} expr={P(v, 'expr', 'smile')} />
  <IckAt t={t} v={v} at={P(v, 'sit', 0) > 0 ? [-1.75, 0.66, -0.55] : [-2.2, 0.62, -0.15]} rot={P(v, 'sit', 0) > 0 ? -Math.PI / 2 : Math.PI / 2 + 0.4} pose={P(v, 'sit', 0) > 0 ? 'sit' : 'limp'} light={0.6} />
</>);
hug.cam = (v) => A(v, [[[-0.6, 1.5, 1.2], [-1.9, 0.8, -0.4], { fov: 44 }], [[-0.4, 1.0, -0.6], [-2.0, 0.85, -0.5], { fov: 40 }], [[-2.0, 2.0, 1.0], [-2.0, 0.6, -0.4], { fov: 44 }]]);
export const brokit: Set3 = ({ t, v }: SetP) => (<>
  <DayIn t={t} />
  <Kitchen t={t} />
  <Person s={BROTHER} at={[-1.0, 0, 0.9]} rot={0.4} t={t} pose={P(v, 'pose', 'hold')} expr="smile" seed={11} />
  <Sock at={[-0.8, 0.95, 1.2]} rot={[0, 0.6, 1.2]} l={0.36} />
  {P(v, 'sis', 1) > 0 && <><Person s={SISTER} scale={0.66} at={[0.9, 0, 1.1]} rot={-0.6} t={t} pose="idle" expr="smile" seed={12} /><Sock at={[0.95, 0.03, 1.25]} rot={[0, 0.9, 0]} striped l={0.3} /></>}
</>);
brokit.cam = (v) => A(v, [[[0.2, 1.3, 3.4], [-0.1, 0.8, 0.9], { fov: 46 }], [[-2.4, 1.0, 2.6], [-0.9, 0.85, 1.0], { fov: 44 }]]);
// ---------------------------------------------------------------------------------------------------------------------------
//  THE GUARD
// ---------------------------------------------------------------------------------------------------------------------------
export const school: Set3 = ({ t, v }: SetP) => (<>
  <DayIn t={t} />
  <Kitchen t={t} />
  <Person s={GIRL6_DAY} at={[-1.6, 0, 1.2]} rot={-0.4} t={t} pose={P(v, 'pose', 'hold')} expr={P(v, 'expr', 'sad')} seed={3} />
  <IckAt t={t} v={v} at={[-1.55, 0.62, 1.42]} rot={2.4} st="doll" pose="limp" light={0} />
  <Person s={MOM} at={[0.4, 0, 1.6]} rot={-2.0} t={t} pose="point" expr="calm" seed={9} />
</>);
school.cam = (v) => A(v, [[[0.9, 1.35, 3.6], [-1.0, 0.9, 1.2], { fov: 46 }], [[-3.0, 1.2, 2.6], [-1.2, 0.95, 1.2], { fov: 42 }]]);
export const sill: Set3 = ({ t, v }: SetP) => (<>
  <Room6 t={t} v={{ m: 'day' }} />
  <IckAt t={t} v={v} at={[-2.36, 0.62, -1.58]} rot={0.9} pose={P(v, 'ipose', 'limp')} light={0} />
</>);
sill.cam = (v) => A(v, [[[-1.2, 1.1, -0.9], [-2.4, 0.8, -1.85], { fov: 40 }], [[0.4, 1.5, 0.6], [-2.0, 0.9, -1.8], { fov: 46 }]]);
// bedtime: she carries Ick to where the monster is hiding
export const bedtime: Set3 = ({ t, v }: SetP) => {
  const spot = P(v, 'spot', 'closet');
  const g: V3 = spot === 'closet' ? [1.0, 0, -1.6] : spot === 'window' ? [-0.8, 0, -1.9] : [-0.4, 0, -0.1];
  const gr = spot === 'closet' ? 2.6 : spot === 'window' ? -2.8 : -1.6;
  return (<>
    <Room6 t={t} v={{ ...v, closet: spot === 'closet' ? 0.25 : 0 }} />
    <Person s={GIRL6} at={g} rot={gr} t={t} pose={P(v, 'pose', 'hold')} expr={P(v, 'expr', 'determined')} seed={3} look={[0.2, 0.15]} />
    <IckAt t={t} v={v} at={[g[0] + Math.sin(gr) * 0.3, 0.5, g[2] + Math.cos(gr) * 0.3]} rot={gr} pose="limp" light={0.6} />
    {P(v, 'shade', 0) > 0 && <Shade at={[2.3, 0, -2.3]} t={t} kind="tall" o={0.5} seed={3} />}
  </>);
};
bedtime.cam = (v) => { const s = P(v, 'spot', 'closet'); const g: V3 = s === 'closet' ? [1.0, 0.8, -1.6] : s === 'window' ? [-0.8, 0.8, -1.9] : [-0.4, 0.8, -0.1]; return A(v, [[[g[0] + 1.4, 1.35, g[2] + 2.4], g, { fov: 46 }], [[g[0] - 1.6, 1.2, g[2] + 1.9], g, { fov: 44 }], [[g[0] + 0.3, 1.0, g[2] + 1.5], [g[0], 0.75, g[2]], { fov: 42 }], [[g[0] + 2.0, 1.7, g[2] + 0.6], [g[0] - 0.4, 0.7, g[2] - 0.4], { fov: 48 }]]); };
export const ickguard: Set3 = ({ t, v }: SetP) => {
  const spot = P(v, 'spot', 'closet');
  return (<>
    <Room6 t={t} v={{ ...v, closet: spot === 'closet' ? 0.9 : 0 }} />
    {spot === 'closet' && <><IckAt t={t} v={v} at={[1.45, 0, -2.0]} rot={0.05} pose="stand" /><Shade at={[1.62, 0, -2.85]} t={t} kind="tall" s={0.9} o={0.85} seed={5} /></>}
    {spot === 'window' && <><IckAt t={t} v={v} at={[-1.3, 0.97, -2.5]} rot={Math.PI} pose="press" /><Shade at={[-1.25, 1.5, -2.6]} t={t} kind="head" s={0.8} o={0.8} /></>}
    {spot === 'bed' && <><Halo at={[-1.7, 0.25, -0.75]} r={0.8} c={KIT.peach} o={0.4} t={t} /><IckAt t={t} v={v} at={[-1.0, 0.0, 0.35]} rot={-2.4} pose="stand" /><Shade at={[-1.5, 0.02, -0.05]} t={t} kind="beast" s={0.6} o={0.92} /></>}
    {P(v, 'girl', 0) > 0 && <GirlInBed t={t} v={v} />}
  </>);
};
ickguard.cam = (v) => { const s = P(v, 'spot', 'closet'); return s === 'closet' ? A(v, [[[1.9, 0.45, -0.7], [1.45, 0.4, -2.2], { fov: 46, move: 'vertigo', amt: 0.25 }], [[2.5, 1.4, 0.3], [1.4, 0.6, -2.3], { fov: 44 }]]) : s === 'window' ? A(v, [[[-0.8, 1.3, -1.1], [-1.3, 1.25, -2.55], { fov: 44 }], [[-2.0, 1.05, -1.5], [-1.2, 1.3, -2.6], { fov: 46 }]]) : A(v, [[[-0.2, 0.4, 1.4], [-1.25, 0.25, 0.0], { fov: 46, move: 'vertigo', amt: 0.25 }], [[-2.2, 0.55, 1.4], [-1.1, 0.25, 0.1], { fov: 46 }]]); };
// ---------------------------------------------------------------------------------------------------------------------------
//  DREAMS
// ---------------------------------------------------------------------------------------------------------------------------
const DreamSky = ({ t }: { t: number }) => <Night t={t} density={0.035} amb={0.85} ambC="#9a8ad0" moonI={1.4} moonC="#e8d8ff" rim={0.7} fill={0.6} sky="#3a2a5a" fog="#5a4880" disc={null} stars />;
export const dream: Set3 = ({ t, v }: SetP) => {
  const run = P(v, 'pose', 'idle') === 'run';
  return (<>
    <DreamSky t={t} />
    <DreamLand t={t} ghouls={P(v, 'gh', 3)} sd={P(v, 'sd', 1)} />
    <Person s={GIRL6} at={[-0.6, 0, 0.5]} rot={P(v, 'grot', Math.PI)} t={t} pose={P(v, 'pose', 'idle')} travel={false} expr={P(v, 'expr', 'smile')} seed={3} talk={v?.who === 'child' ? v.lip : 0} />
    <IckAt t={t} v={v} at={[0.5, 0, 0.3]} rot={P(v, 'irot', Math.PI)} st="dream" pose={run ? 'walk' : P(v, 'ipose', 'stand')} light={0.8} />
  </>);
};
dream.cam = (v) => A(v, [[[1.6, 1.3, 4.6], [0, 0.9, -1.5], { fov: 46 }], [[-2.6, 0.7, -2.0], [0, 0.8, 0.6], { fov: 46 }], [[2.4, 0.9, 1.6], [0.2, 0.9, 0.2], { fov: 44 }], [[0.1, 1.0, -1.2], [0.5, 0.95, 0.3], { fov: 42 }]]);
export const dreamtalk: Set3 = ({ t, v }: SetP) => (<>
  <DreamSky t={t} />
  <DreamLand t={t} ghouls={0} sd={4} />
  <mesh position={[-0.5, 0.25, 0.2]}><boxGeometry args={[0.6, 0.5, 0.6]} /><meshStandardMaterial color="#c8a040" /></mesh>
  <Person s={GIRL6} at={[-0.5, 0.25, 0.2]} rot={1.2} t={t} pose="sit" expr={P(v, 'expr', 'smile')} seed={3} talk={v?.who === 'child' ? v.lip : 0} />
  <IckAt t={t} v={v} at={[0.55, 0, 0.35]} rot={-1.4} st="dream" pose={P(v, 'ipose', 'talk')} light={0.9} />
  {P(v, 'tooth', 0) > 0 && <mesh position={[0.0, 0.75 + 0.03 * Math.sin(t * 2), 0.35]}><boxGeometry args={[0.03, 0.04, 0.03]} /><meshStandardMaterial color="#fbf7ee" emissive="#fff4e0" emissiveIntensity={0.4} /></mesh>}
</>);
dreamtalk.cam = (v) => A(v, [[[0.2, 1.0, 2.6], [0.0, 0.85, 0.2], { fov: 44 }], [[-1.4, 1.0, 0.9], [0.55, 1.0, 0.3], { fov: 40 }], [[1.5, 0.95, 0.9], [-0.5, 0.75, 0.2], { fov: 40 }], [[0.1, 0.7, 1.2], [0.1, 0.85, 0.3], { fov: 36 }]]);
// ---------------------------------------------------------------------------------------------------------------------------
//  THE FIRST TOOTH (morning) and the teeth given to Ick
// ---------------------------------------------------------------------------------------------------------------------------
export const pillow: Set3 = ({ t, v }: SetP) => (<>
  <Room6 t={t} v={{ m: P(v, 'm', 'dawn') }} />
  <PatchQuilt at={[-1.55, 0, -0.55]} rot={Math.PI / 2} t={t} w={1.15} lump={0} fold={0.45} />
  {P(v, 'env', 1) > 0 && <ToothEnvelope at={[-2.3, 0.69, -0.45]} s={1.3} />}
  <IckAt t={t} v={v} at={[-2.36, 0.62, -1.58]} rot={0.9} pose="sit" light={0.4} />
</>);
pillow.cam = (v) => A(v, [[[-1.7, 1.25, -0.2], [-2.3, 0.68, -0.6], { fov: 40 }], [[-0.8, 1.0, -1.4], [-2.3, 0.7, -1.2], { fov: 44 }]]);
export const toothgive: Set3 = ({ t, v }: SetP) => (<>
  <Room6 t={t} v={{ m: 'night' }} />
  <Person s={GIRL6} at={[-2.0, 0, -1.15]} rot={-2.2} t={t} pose="reach" expr="smile" seed={3} />
  <IckAt t={t} v={v} at={[-2.36, 0.62, -1.58]} rot={0.9} pose={P(v, 'ipose', 'sit')} light={1} />
  <ToothEnvelope at={[-2.2, 0.62, -1.42]} s={1.2} />
  {P(v, 'many', 0) > 0 && [0, 1, 2, 3].map((i) => <ToothEnvelope key={i} at={[-2.55 + i * 0.04, 0.6 + i * 0.006, -1.95 + i * 0.05]} rot={[-Math.PI / 2, 0, i * 0.7]} s={1.1} />)}
</>);
toothgive.cam = (v) => A(v, [[[-0.9, 1.2, -2.3], [-2.3, 0.8, -1.6], { fov: 44 }], [[-2.0, 0.85, -0.9], [-2.4, 0.75, -1.85], { fov: 38 }], [[-1.3, 1.9, -1.3], [-2.4, 0.6, -1.85], { fov: 40 }]]);
// ---------------------------------------------------------------------------------------------------------------------------
//  GATHERING DUST, the nightmares grow, the bike ride
// ---------------------------------------------------------------------------------------------------------------------------
export const shelf: Set3 = ({ t, v }: SetP) => (<>
  <Room6 t={t} v={{ m: P(v, 'm', 'dust') }} />
  <IckAt t={t} v={v} at={[2.5, 1.07, 0.15]} rot={-Math.PI / 2} pose="limp" light={P(v, 'm', 'dust') === 'dust' ? 0 : 0.8} />
  {P(v, 'girl', 0) > 0 && <Person s={GIRL11} scale={1.2} at={[-1.75, 0.2, -0.55]} rot={Math.PI / 2} t={t} pose="sit" expr={P(v, 'expr', 'calm')} seed={3} />}
</>);
shelf.cam = (v) => A(v, [[[1.6, 1.25, 0.35], [2.5, 1.2, 0.15], { fov: 40 }], [[0.2, 1.5, 1.6], [1.6, 1.0, -0.2], { fov: 46 }], [[1.9, 1.6, 1.3], [2.4, 1.15, 0.0], { fov: 36 }]]);
export const nightmare: Set3 = ({ t, v }: SetP) => (<>
  <Room6 t={t} v={{ m: 'dark' }} />
  <Person s={GIRL11_PJ} scale={1.2} at={[-1.85, 0, -0.55]} rot={Math.PI / 2} t={t} pose="sleep" expr="pain" seed={3} look={[0.4 * Math.sin(t * 1.3), 0]} />
  <PatchQuilt at={[-1.55, 0, -0.55]} rot={Math.PI / 2} t={t * 2} w={1.15} lump={1} fold={0.15} lz={0.05} ll={0.7} />
  <Shade at={[P(v, 'sx', 1.8), 0, P(v, 'sz', -2.2)]} t={t} kind="tall" s={1.25} o={0.7} seed={9} />
  <IckAt t={t} v={v} at={[2.5, 1.07, 0.15]} rot={-Math.PI / 2} pose="limp" light={0.5} />
</>);
nightmare.cam = (v) => A(v, [[[0.6, 1.9, 1.6], [-1.4, 0.6, -0.8], { fov: 46, shake: 0.1 }], [[-0.4, 0.9, 0.9], [1.6, 1.1, -1.8], { fov: 46 }]]);
export const street: Set3 = ({ t, v }: SetP) => {
  const z = P(v, 'z0', -6) + P(v, 'spd', 2.2) * t;
  const ph = Math.sin(t * 7);
  return (<>
    <Out t={t} amb={0.7} />
    <Street t={t} />
    {P(v, 'bike', 1) > 0 && <><Bicycle at={[0.9, 0, z]} rot={0} t={t} speed={1.4} /><Person s={GIRL11} scale={1.2} at={[0.9, 0.42, z - 0.12]} rot={0} t={t} pose="sit" expr={P(v, 'expr', 'fear')} seed={3} look={[P(v, 'back', 0) ? 1.4 : 0, 0]} rig={{ hpLf: 1.1 + 0.45 * ph, hpRf: 1.1 - 0.45 * ph, knL: 1.2 - 0.4 * ph, knR: 1.2 + 0.4 * ph, shLf: 1.1, shRf: 1.1, elL: 0.3, elR: 0.3, spX: 0.35 }} /></>}
    {P(v, 'dogs', 1) > 0 && [0, 1, 2].map((i) => <DogShadow key={i} at={[0.2 + i * 0.7, 0, z - 3.0 - i * 1.3 + sway(t, 1.3, 0.3, i)]} t={t} s={1.0 + i * 0.15} seed={i} />)}
    {P(v, 'bush', 0) > 0 && <Shade at={[-5.2, 0, z - 1.5]} t={t} kind="tall" s={0.9} o={0.55} seed={2} />}
  </>);
};
street.cam = (v) => { const z = P(v, 'z0', -6); return A(v, [[[2.4, 1.4, z + 6], [0.8, 0.9, z], { fov: 48, move: 'follow', l2: [0.9, 0.9, z + 6.6], p2: [2.4, 1.4, z + 12] }], [[0.9, 1.2, z + 5.5], [0.9, 1.0, z - 2], { fov: 46, move: 'follow', l2: [0.9, 1.0, z + 4.6], p2: [0.9, 1.2, z + 12] }], [[-1.4, 0.35, z + 2], [0.9, 0.5, z + 1.5], { fov: 52, move: 'follow', l2: [0.9, 0.5, z + 8], p2: [-1.4, 0.35, z + 8.5] }], [[-4.0, 1.6, z - 2], [-5.0, 0.8, z - 1.5], { fov: 44 }]]); };
// ---------------------------------------------------------------------------------------------------------------------------
//  HE WAS STANDING (moonlight, the lights dead, the door slams)
// ---------------------------------------------------------------------------------------------------------------------------
export const moonroom: Set3 = ({ t, v }: SetP) => {
  const gx = 1.9 + P(v, 'back', 0) * 0.4 * ss(t / 3);
  return (<>
    <Room6 t={t} v={{ m: 'moon', door: P(v, 'door', 0.9), sw: P(v, 'sw', 0) }} />
    <PatchQuilt at={[-1.55, 0, -0.55]} rot={Math.PI / 2} t={t} w={1.15} lump={0} fold={0.3} />
    <IckAt t={t} v={v} at={[-1.4, 0.6, -0.55]} rot={Math.PI / 2 - 0.25} st={P(v, 'ist', 'alive')} pose="stand" light={1.3} />
    {P(v, 'girl', 1) > 0 && <Person s={GIRL11} scale={1.2} at={[gx - 0.25, 0, 1.2]} rot={-2.05} t={t} pose={P(v, 'pose', 'idle')} expr={P(v, 'expr', 'fear')} seed={3} tremble={P(v, 'tremble', 0)} rig={P(v, 'pose', 'idle') === 'reach' ? { shRf: -0.6, elR: 0.3 } : undefined} />}
  </>);
};
moonroom.cam = (v) => A(v, [[[2.4, 1.55, 2.4], [-1.2, 0.8, -0.6], { fov: 48, move: 'vertigo', amt: 0.32 }], [[-0.4, 0.75, 0.6], [-1.4, 0.85, -0.55], { fov: 40, move: 'vertigo', amt: 0.3 }], [[-1.9, 1.3, 1.6], [1.9, 1.2, 1.3], { fov: 44 }], [[1.0, 1.0, -0.2], [-1.4, 0.85, -0.6], { fov: 36 }], [[-2.3, 1.8, -2.0], [0.6, 0.6, 0.6], { fov: 50 }]]);
export const switchcu: Set3 = ({ t, v }: SetP) => (<>
  <Room6 t={t} v={{ m: 'moon', door: 0.9, sw: Math.sin(t * 2.2) > 0 ? 1 : 0 }} />
  <Person s={GIRL11} scale={1.2} at={[2.2, 0, 1.15]} rot={-1.2} t={t} pose="reach" expr={P(v, 'expr', 'fear')} seed={3} />
</>);
switchcu.cam = (v) => A(v, [[[2.0, 1.4, 0.7], [2.73, 1.15, 1.35], { fov: 38 }], [[0.6, 1.3, 1.4], [2.4, 1.1, 1.3], { fov: 44 }]]);
export const slam: Set3 = ({ t, v }: SetP) => {
  const k = ss((t - 0.4) / 0.35);
  return (<>
    <Room6 t={t} v={{ m: 'dark', door: 0.9 * (1 - k) }} />
    <Person s={GIRL11} scale={1.2} at={[2.15, 0, 1.55]} rot={-1.9} t={t} pose={k > 0.5 ? 'cower' : 'recoil'} expr="scream" seed={3} />
    <IckAt t={t} v={v} at={[-1.4, 0.6, -0.55]} rot={Math.PI / 2 - 0.25} st="alive" pose="stand" light={0.9} />
  </>);
};
slam.cam = (v) => A(v, [[[0.1, 1.15, 0.3], [2.4, 0.95, 1.7], { fov: 48, shake: 0.35 }], [[-1.0, 1.0, -0.2], [2.4, 1.0, 1.7], { fov: 44, shake: 0.25 }]]);
// ---------------------------------------------------------------------------------------------------------------------------
//  THE OTHER PLACE (the nightmare forest). The thing behind her is NEVER shown: only its shadow and its breath.
// ---------------------------------------------------------------------------------------------------------------------------
const Sick = ({ t, flash = 0 }: { t: number; flash?: number }) => <Night t={t} density={0.06} amb={0.62 + 0.4 * flash} ambC="#7a8a5a" moonI={0.8} moonC="#c8f070" rim={0.6} fill={0.45} sky="#1a1428" fog="#3a4a1c" disc={null} stars={false} />;
export const forest: Set3 = ({ t, v }: SetP) => {
  const fl = P(v, 'flash', 0) ? flashK(t, 0.6, 1.4) : 0;
  return (<>
    <Sick t={t} flash={fl} />
    <OtherPlace t={t} flash={fl} sd={P(v, 'sd', 3)} />
    <Person s={GIRL11_PJ} scale={1.2} at={[0, 0, 0.6]} rot={P(v, 'grot', Math.PI)} t={t} pose={P(v, 'pose', 'idle')} expr={P(v, 'expr', 'fear')} seed={3} tremble={P(v, 'tremble', 0.4)} look={[sway(t, 3, 0.4, 2) * P(v, 'look', 0), 0]} />
    {P(v, 'giant', 0) > 0 && <Shade at={[0.2, 0, 3.2 - 0.6 * ss(t / 4)]} rot={Math.PI} t={t} kind="giant" s={P(v, 'gs', 1)} o={0.9} />}
    {P(v, 'breath', 0) > 0 && <Mist t={t} n={3} area={[-0.4, 0.4, 0.9, 1.3]} y={1.2} o={0.25} c="#c8d0a0" size={1.2} speed={0.8} />}
  </>);
};
forest.cam = (v) => A(v, [[[1.6, 1.3, 4.6], [0, 1.0, -1.0], { fov: 48 }], [[0.3, 1.25, -1.0], [0, 1.25, 0.6], { fov: 42 }], [[-2.2, 0.5, 2.2], [0, 1.6, 0.0], { fov: 50 }], [[0.6, 2.2, 1.5], [0, 0.0, -0.5], { fov: 50 }], [[0.5, 1.6, -2.4], [0, 1.6, 3.0], { fov: 54 }]]);
export const cocoons: Set3 = ({ t, v }: SetP) => (<>
  <Sick t={t} />
  <OtherPlace t={t} sd={P(v, 'sd', 5)} />
</>);
cocoons.cam = (v) => A(v, [[[0.5, 1.8, 3], [0, 2.8, -4], { fov: 44, move: 'tilt', amt: 0.8 }], [[0.6, 0.3, 1.2], [0, 0.02, 0], { fov: 46 }], [[-1.5, 1.2, 4.5], [1, 3, -8], { fov: 50, move: 'truck', amt: 1.2 }]]);
export const wake: Set3 = ({ t, v }: SetP) => (<>
  <Room6 t={t} v={{ m: 'dawn' }} />
  <Person s={GIRL11_PJ} scale={1.2} at={[-2.15, 0.27, -0.55]} rot={Math.PI / 2} t={t} pose="sit" expr="shock" seed={3} />
  <PatchQuilt at={[-1.55, 0, -0.55]} rot={Math.PI / 2} t={t} w={1.15} lump={0.7} fold={0} lz={0.35} ll={0.55} />
  <IckAt t={t} v={v} at={[2.5, 1.07, 0.15]} rot={-Math.PI / 2} pose="sit" light={0.4} />
</>);
wake.cam = (v) => A(v, [[[0.3, 1.5, 1.4], [-1.8, 1.0, -0.6], { fov: 44, shake: 0.12 }], [[2.2, 1.4, 0.6], [-1.6, 1.0, -0.6], { fov: 46 }]]);
// ---------------------------------------------------------------------------------------------------------------------------
//  FEEDING ICK
// ---------------------------------------------------------------------------------------------------------------------------
export const closetx: Set3 = ({ t, v }: SetP) => (<>
  <DayIn t={t} />
  <Closet t={t} />
  <Person s={GIRL11} scale={1.2} at={[0.3, 0, 0.3]} rot={Math.PI} t={t} pose={P(v, 'pose', 'reach')} expr="determined" seed={3} />
  {P(v, 'box', 1) > 0 && <group position={[0.9, 2.2, -0.95]}>{[0, 1, 2].map((i) => <ToothEnvelope key={i} at={[-0.1 + i * 0.08, 0.11 + i * 0.01, 0.05]} rot={[-1.2, 0, 0.2 * i]} s={0.9} />)}</group>}
</>);
closetx.cam = (v) => A(v, [[[0.2, 1.4, 2.2], [0.4, 1.4, -0.9], { fov: 46 }], [[0.6, 2.0, 0.1], [0.9, 2.2, -0.95], { fov: 38 }]]);
export const teethbed: Set3 = ({ t, v }: SetP) => (<>
  <Room6 t={t} v={{ m: P(v, 'm', 'night') }} />
  <PatchQuilt at={[-1.55, 0, -0.55]} rot={Math.PI / 2} t={t} w={1.15} lump={0} fold={0.3} />
  <IckAt t={t} v={v} at={[-1.6, 0.61, -0.65]} rot={Math.PI / 2 + 0.3} st={P(v, 'ist', 'doll')} pose="sit" light={1} />
  <ToothTin at={[-1.25, 0.61, -0.45]} t={t} fill={0.15} />
  {P(v, 'girl', 1) > 0 && <Person s={GIRL11_PJ} scale={1.2} at={[-0.6, 0, -0.1]} rot={-1.6} t={t} pose={P(v, 'pose', 'kneel')} expr={P(v, 'expr', 'determined')} seed={3} />}
</>);
teethbed.cam = (v) => A(v, [[[0.4, 1.4, 1.2], [-1.3, 0.75, -0.6], { fov: 44 }], [[-0.85, 0.95, -0.25], [-1.5, 0.75, -0.6], { fov: 38, move: 'vertigo', amt: 0.25 }], [[-2.2, 1.3, 0.6], [-1.0, 0.8, -0.5], { fov: 44 }]]);
export const sleepok: Set3 = ({ t, v }: SetP) => (<>
  <Room6 t={t} v={{ m: 'night' }} />
  <Person s={GIRL11_PJ} scale={1.2} at={[-1.85, 0, -0.55]} rot={Math.PI / 2} t={t} pose="sleep" expr="sleepy" seed={3} />
  <PatchQuilt at={[-1.55, 0, -0.55]} rot={Math.PI / 2} t={t} w={1.15} lump={1} fold={0.15} lz={0.05} ll={0.7} />
  <IckAt t={t} v={v} at={[2.5, 1.07, 0.15]} rot={-Math.PI / 2 - 0.4} st="alive" pose="sit" light={0.8} />
</>);
sleepok.cam = (v) => A(v, [[[2.2, 1.3, 0.4], [-1.8, 0.7, -0.6], { fov: 44 }], [[-0.8, 2.1, 1.0], [-1.9, 0.6, -0.6], { fov: 40 }]]);
export const trinkets: Set3 = ({ t, v }: SetP) => (<>
  <NightIn t={t} amb={0.62} />
  <StudyDesk t={t} fill={P(v, 'fill', 0.3)} />
  {P(v, 'shark', 1) > 0 && <group position={[-0.15, 0.79, -1.25]}><mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.09, 0.004, 5, 24]} /><meshStandardMaterial color="#3a3028" /></mesh><mesh position={[0, 0, 0.09]} rotation={[Math.PI / 2, 0, 0]}><coneGeometry args={[0.02, 0.05, 3]} /><meshStandardMaterial color="#f0ead8" /></mesh></group>}
  {P(v, 'jar', 0) > 0 && <group position={[0.6, 0.78, -1.2]}><mesh position={[0, 0.07, 0]}><cylinderGeometry args={[0.05, 0.05, 0.14, 14, 1, true]} /><meshStandardMaterial color="#b9d0d8" transparent opacity={0.45} /></mesh><mesh position={[0, 0.03, 0]}><boxGeometry args={[0.02, 0.025, 0.02]} /><meshStandardMaterial color="#d8cfa0" /></mesh></group>}
</>);
trinkets.cam = (v) => A(v, [[[0.2, 1.25, -0.55], [0.2, 0.82, -1.3], { fov: 40 }], [[1.2, 1.1, -0.6], [0.3, 0.85, -1.4], { fov: 40 }]]);
export const nest: Set3 = ({ t, v }: SetP) => (<>
  <Room6 t={t} v={{ m: 'nest', door: P(v, 'door', 0) }} />
  <IckAt t={t} v={v} at={P(v, 'ion', 'bed') === 'bed' ? [-1.6, 0.61, -0.4] : [2.5, 1.07, 0.15]} rot={P(v, 'ion', 'bed') === 'bed' ? 1.2 : -Math.PI / 2} st={P(v, 'ist', 'alive')} pose="sit" light={1.1} />
  <group position={[0.5, 0, 0.6]} rotation={[0, 0.9, 0.0]}><mesh position={[0, 0.25, 0]}><boxGeometry args={[0.4, 0.5, 0.4]} /><meshStandardMaterial color="#5a4630" /></mesh></group>
  {P(v, 'girl', 0) > 0 && <Person s={GIRL11} scale={1.2} at={[2.2, 0, 1.5]} rot={-2.3} t={t} pose="idle" expr="shock" seed={3} />}
</>);
nest.cam = (v) => A(v, [[[1.8, 1.5, 2.2], [-1.0, 1.0, -1.4], { fov: 48 }], [[-0.5, 1.2, -1.2], [-1.3, 1.5, -2.6], { fov: 44, move: 'tilt', amt: 0.4 }], [[0.0, 0.95, 0.6], [-1.6, 0.8, -0.4], { fov: 40, move: 'vertigo', amt: 0.3 }]]);
export const touch: Set3 = ({ t, v }: SetP) => (<>
  <Room6 t={t} v={{ m: 'nest' }} />
  <IckAt t={t} v={v} at={[-1.6, 0.61, -0.4]} rot={1.2} st="alive" pose="sit" light={1.3} />
  <Person s={GIRL11} scale={1.2} at={[-0.75, 0, -0.1]} rot={-1.9} t={t} pose="reach" expr={P(v, 'expr', 'fear')} seed={3} />
</>);
touch.cam = (v) => A(v, [[[-0.9, 1.25, 0.6], [-1.45, 0.85, -0.35], { fov: 38 }], [[-2.4, 1.0, 0.4], [-1.2, 0.85, -0.3], { fov: 40 }]]);
export const bin: Set3 = ({ t, v }: SetP) => (<>
  <Room6 t={t} v={{ m: 'nest' }} />
  <Person s={GIRL11} scale={1.2} at={[0.6, 0, 0.3]} rot={-0.6} t={t} pose="hold" expr={P(v, 'expr', 'sad')} seed={3} tremble={0.4} />
  <IckAt t={t} v={v} at={[0.5, 0.78, 0.55]} rot={2.6} st="alive" pose="limp" light={1} />
  <mesh position={[0.8, 0.22, 0.95]}><cylinderGeometry args={[0.18, 0.15, 0.44, 14, 1, true]} /><meshStandardMaterial color="#6a6f80" side={2} /></mesh>
</>);
bin.cam = (v) => A(v, [[[1.6, 1.3, 2.2], [0.6, 0.85, 0.5], { fov: 44 }], [[-0.6, 1.1, 1.4], [0.6, 0.95, 0.5], { fov: 40 }]]);
export const study: Set3 = ({ t, v }: SetP) => (<>
  <NightIn t={t} amb={0.6} />
  <StudyDesk t={t} dorm={P(v, 'dorm', 0) > 0} fill={P(v, 'fill', 0.5)} />
  {P(v, 'who2', 'teen') === 'teen' ? <Person s={GIRL11} scale={1.3} at={[0, 0, -0.65]} rot={Math.PI} t={t} pose="sit" expr="calm" seed={3} look={[0, 0.3]} /> : <Person s={WOMAN_HOME} at={[0, 0, -0.65]} rot={Math.PI} t={t} pose="sit" expr="sad" seed={5} look={[0.6, 0.1]} />}
  <IckAt t={t} v={v} at={P(v, 'dorm', 0) > 0 ? [-1.5, 0.63, 0.2] : [-1.75, 1.07, -0.6]} rot={P(v, 'dorm', 0) > 0 ? 2.2 : Math.PI / 2} st="alive" pose="sit" light={0.9} />
</>);
study.cam = (v) => A(v, [[[1.6, 1.5, 0.9], [-0.2, 0.9, -1.1], { fov: 46 }], [[0.35, 1.15, -0.7], [0.25, 0.82, -1.4], { fov: 38 }], [[-1.0, 1.3, 1.4], [0.0, 1.0, -1.0], { fov: 44 }]]);
// ---------------------------------------------------------------------------------------------------------------------------
//  TWENTY-TWO: the apartment, the garage
// ---------------------------------------------------------------------------------------------------------------------------
export const apt: Set3 = ({ t, v }: SetP) => (<>
  <NightIn t={t} amb={0.6} />
  <Apartment t={t} lamp={1} />
  {P(v, 'woman', 1) > 0 && <Person s={WOMAN_HOME} at={P(v, 'wat', [-1.6, 0, -1.6])} rot={P(v, 'wrot', -2.6)} t={t} pose={P(v, 'pose', 'idle')} expr={P(v, 'expr', 'calm')} seed={5} look={[0, P(v, 'lookdn', 0)]} />}
  {P(v, 'ick', 1) > 0 && <IckAt t={t} v={v} at={[2.9, 1.66, -1.6]} rot={-Math.PI / 2} st="fed" pose="sit" scale={1.15} light={0.8} />}
  {P(v, 'shades', 0) > 0 && <Shade at={[1.6, 1.2, -2.9]} t={t} kind="head" s={1.2} o={0.75} seed={3} />}
</>);
apt.cam = (v) => A(v, [[[2.4, 1.6, 2.4], [-1.2, 1.0, -1.6], { fov: 48 }], [[-1.9, 1.35, -1.6], [-2.4, 1.0, -2.45], { fov: 36 }], [[-0.4, 1.5, -0.2], [-1.6, 1.3, -1.8], { fov: 42 }], [[0.6, 1.2, -1.2], [2.9, 1.7, -1.6], { fov: 42, move: 'vertigo', amt: 0.28 }]]);
export const garage: Set3 = ({ t, v }: SetP) => {
  const wz = P(v, 'wz', 5) - P(v, 'walk', 1) * 1.6 * ss(t / 4);
  return (<>
    <GarageAir t={t} />
    <Garage t={t} door={P(v, 'cdoor', 0)} keys={P(v, 'keys', 0) > 0} />
    {P(v, 'woman', 1) > 0 && <Person s={WOMAN} at={[0.6, 0, wz]} rot={Math.PI} t={t} pose={P(v, 'walk', 1) ? 'walk' : P(v, 'pose', 'idle')} travel={false} expr={P(v, 'expr', 'calm')} seed={5} look={[P(v, 'wlook', 0), 0]} />}
    {P(v, 'man', 1) > 0 && <Person s={MAN} at={[-0.45, 0, -1.6]} rot={-0.3} t={t} pose="hold" expr="calm" seed={13} look={[0, 0.35]} />}
  </>);
};
garage.cam = (v) => A(v, [[[2.6, 1.7, 7.5], [0, 1.0, -1.5], { fov: 46 }], [[0.6, 1.5, 6.2], [0.6, 1.2, 1.0], { fov: 44, move: 'follow', l2: [0.6, 1.2, 2.0], p2: [0.6, 1.5, 7.6] }], [[-3.2, 1.6, 5.2], [-0.4, 1.0, -1.6], { fov: 40 }], [[0.9, 1.4, 1.2], [-0.4, 1.2, -1.6], { fov: 40 }], [[1.6, 1.3, 3.2], [0.6, 1.4, 4.0], { fov: 46 }]]);
export const keys: Set3 = ({ t, v }: SetP) => (<>
  <GarageAir t={t} />
  <Garage t={t} door={P(v, 'cdoor', 0)} keys={P(v, 'gone', 0) > 0} />
  {P(v, 'gone', 0) === 0 && <><Person s={MAN} at={[-0.45, 0, -1.6]} rot={-0.3} t={t} pose="hold" expr="calm" seed={13} look={[0, 0.4]} /><Keys at={[-0.27, 1.02, -1.38]} rot={t * 0.6} /></>}
</>);
keys.cam = (v) => A(v, [[[0.2, 1.3, -0.7], [-0.3, 1.0, -1.4], { fov: 36 }], [[0.5, 0.5, -0.6], [-0.3, 0.02, -1.4], { fov: 40 }], [[1.6, 1.3, 0.6], [-1.2, 0.6, -2.4], { fov: 46 }]]);
export const bag: Set3 = ({ t, v }: SetP) => (<>
  <GarageAir t={t} />
  <Garage t={t} />
  <Person s={WOMAN} at={[1.1, 0, 0.8]} rot={-2.6} t={t} pose="idle" expr="calm" seed={5} look={[0, 0.2]} />
  <group position={[1.3, 0.62, 0.95]} rotation={[0, -0.4, 0]}><mesh><boxGeometry args={[0.32, 0.26, 0.12]} /><meshStandardMaterial color="#2a2420" /></mesh><Hammer at={[0.05, 0.05, 0]} rot={[0, 0, 0.12]} /></group>
</>);
bag.cam = (v) => A(v, [[[1.95, 0.95, 1.35], [1.3, 0.85, 0.95], { fov: 36, move: 'vertigo', amt: 0.25 }]]);
export const dent: Set3 = ({ t, v }: SetP) => (<>
  <NightIn t={t} amb={0.6} />
  <Apartment t={t} lamp={1} />
</>);
dent.cam = (v) => A(v, [[[-2.15, 1.15, -2.1], [-2.4, 0.98, -2.45], { fov: 34 }], [[-1.6, 1.4, -1.6], [-2.2, 1.0, -2.5], { fov: 40 }]]);
// ---------------------------------------------------------------------------------------------------------------------------
//  END SCREEN (the last 20 s) - backdrop + question overlay in End3.tsx
// ---------------------------------------------------------------------------------------------------------------------------
export const end: Set3 = EndScreen3;
end.cam = endCam;
withTags(nlight, (v) => (P(v, 'a', 0) === 0 ? [{ at: [-0.35, 0.36, -2.6], text: 'NIGHT LIGHT', at2: 0.4, side: 1 }] : []));
withTags(pillow, (v) => (P(v, 'a', 0) === 0 ? [{ at: [-2.3, 0.7, -0.45], text: 'NO TOOTH FAIRY', at2: 0.5, side: 1 }] : []));
withTags(switchcu, (v) => (P(v, 'a', 0) === 0 ? [{ at: [2.73, 1.15, 1.35], text: 'LIGHT SWITCH', at2: 0.4, side: -1 }] : []));
withTags(cocoons, (v) => (P(v, 'a', 0) === 0 ? [{ at: [0, 2.6, -4], text: 'EMPTY COCOONS', at2: 0.6, side: 1 }] : []));
withTags(dent, (v) => (P(v, 'a', 0) === 0 ? [{ at: [-2.4, 1.0, -2.45], text: 'DENTURES', at2: 0.5, side: 1 }] : []));
export const SETS: Record<string, Set3> = {
  ceil, apdoor, kidbed, check, closet6, win6, nlight, underbed, comfort, loom6, hall, parents, sisroom, kitchn, tired, housex,
  sew, scraps, ickshow, gift, hug, brokit, school, sill, bedtime, ickguard, dream, dreamtalk, pillow, toothgive, shelf, nightmare,
  street, moonroom, switchcu, slam, forest, cocoons, wake, closetx, teethbed, sleepok, trinkets, nest, touch, bin, study, apt,
  garage, keys, bag, dent, end,
};
