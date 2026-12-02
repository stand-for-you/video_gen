import React from 'react';
import { Set3, SetP } from './Stage3';
import { CamSpec } from './k3/Cam';
import { V3, sway, ss } from './k3/core';
import { Night, Mist, Halo } from './k3/World';
import { Person, Expr } from './k3/Person';
import { flashK } from './k3/Intro';
import { withTags } from './TagOv';
import ST from './story.json';
import {
  KIT, Ick, IckLight, Shade, KidRoom, ParentsRoom, SewCorner, DreamLand, Street, OtherPlace, Closet, SisterRoom, StudyDesk, Apartment, Garage,
  PatchQuilt, ToothEnvelope, ToothTin, Bicycle, DogShadow, Hammer, Keys,
  GIRL6, GIRL11, GIRL11_PJ, WOMAN, WOMAN_HOME, MOM, MOM_ROBE, DAD, SISTER, MAN, IckState, IckPose,
} from './IckKit';
// ===== STORY SLOT: REEL sets (1080x1920), drawn AGAIN for the vertical frame (policy 4): no import from SetsL.tsx.
// Each vertical set has its own tall camera (camR): subject centred, depth running UP the frame, faces kept between
// y 180 and 1420 so the burned-in captions (around y 1450) never cover them. Names start with "r" (the gallery reads them as Reel sets).
const FR: Record<string, number> = { wide: 1, waist: 0.68, bust: 0.5, close: 0.38, detail: 0.3 };
type Ang = [V3, V3, Partial<CamSpec>?];
const P = (v: any, k: string, d: any) => (v && v[k] !== undefined ? v[k] : d);
const C = (p: V3, l: V3, v: any, o: Partial<CamSpec> = {}): CamSpec => { const k = FR[v?.fr as string] ?? 1; return { p: [l[0] + (p[0] - l[0]) * k, l[1] + (p[1] - l[1]) * k, l[2] + (p[2] - l[2]) * k], l, fov: 58, move: 'push', amt: 0.26, dir: v?.dir ?? 1, breath: 1, ...o, ...(v?.cm ? { move: v.cm } : {}) }; };
const mk = (S: Set3, angs: Ang[] | ((v: any) => Ang[])): Set3 => { const f = (v: any) => { const A = typeof angs === 'function' ? angs(v) : angs; const g = A[(v?.a ?? 0) % A.length]; return C(g[0], g[1], v, g[2] || {}); }; S.cam = f; S.camR = f; return S; };
const NightIn = ({ t, amb = 0.62 }: { t: number; amb?: number }) => <Night t={t} indoor density={0.028} amb={amb} moonI={0.9} rim={0.5} fill={0.42} disc={null} stars={false} sky={KIT.night} fog={KIT.fog} />;
const DayIn = ({ t }: { t: number }) => <Night t={t} indoor density={0.012} amb={0.8} ambC="#b8a890" moonI={1.15} moonC="#ffe8c8" hemi={1.0} rim={0.4} fill={0.6} disc={null} stars={false} sky="#d8cbb0" fog="#cfc2a6" />;
const GarageAir = ({ t }: { t: number }) => <Night t={t} indoor density={0.045} amb={0.6} ambC="#6a8078" moonI={0.4} rim={0.5} fill={0.4} disc={null} stars={false} sky="#101418" fog="#1c2624" />;
const IckAt: React.FC<{ t: number; v: any; at: V3; rot?: number; st?: IckState; pose?: IckPose; tilt?: V3; light?: number; scale?: number }> = ({ t, v, at, rot = 0, st, pose, tilt, light = 1, scale }) => {
  const S: IckState = P(v, 'ist', st || 'doll'); const k = scale ?? (S === 'dream' || S === 'fed' ? 2.4 : 1);
  return <><Ick at={at} rot={rot} t={t + (v?.off ?? 0)} state={S} pose={P(v, 'ipose', pose || 'sit')} tilt={tilt} scale={scale} look={[P(v, 'iy', 0), P(v, 'ix', 0)]} />{light > 0 && <IckLight at={at} h={0.46 * k} k={light} />}</>;
};
const Room6: React.FC<{ t: number; v: any }> = ({ t, v }) => { const m = P(v, 'm', 'night'); return (<>{m === 'dawn' || m === 'day' || m === 'dust' ? <DayIn t={t} /> : <NightIn t={t} amb={m === 'dark' ? 0.45 : 0.62} />}<KidRoom t={t} mode={m} closet={P(v, 'closet', 0)} door={P(v, 'door', 0)} switchUp={P(v, 'sw', 0) > 0} /></>); };
const InBed: React.FC<{ t: number; v: any; sit?: boolean; expr?: Expr; s?: typeof GIRL6; scale?: number }> = ({ t, v, sit, expr, s = GIRL6, scale = 1 }) => sit
  ? <><Person s={s} scale={scale} at={[-2.1, scale > 1 ? 0.27 : 0.31, -0.55]} rot={Math.PI / 2} t={t} pose="sit" expr={expr || P(v, 'expr', 'fear')} seed={3} tremble={P(v, 'tremble', 0)} rig={{ shLf: 0.9, elL: 1.4, shRf: 0.9, elR: 1.4 }} /><PatchQuilt at={[-1.55, 0, -0.55]} rot={Math.PI / 2} t={t} w={1.15} lump={0.7} fold={0} lz={0.35} ll={0.55} /></>
  : <><Person s={s} scale={scale} at={[-1.85, 0, -0.55]} rot={Math.PI / 2} t={t} pose="sleep" expr={expr || P(v, 'expr', 'sleepy')} seed={3} /><PatchQuilt at={[-1.55, 0, -0.55]} rot={Math.PI / 2} t={t} w={1.15} lump={1} fold={0.15} lz={0.05} ll={0.66} /></>;
const CEIL: V3 = [-2.75, 2.6, -2.55];
// ---- the ceiling (teaser + the end)
export const rceil = mk(({ t, v }: SetP) => (<>
  <NightIn t={t} amb={0.55} />
  <Apartment t={t} lamp={P(v, 'lamp', 0.5)} dark />
  <IckAt t={t} v={v} at={CEIL} rot={0.75} st="fed" pose="cling" tilt={[0.25, 0, Math.PI]} light={2.6} />
  <Halo at={[CEIL[0] + 0.3, 2.05, CEIL[2] + 0.3]} r={0.9} c="#b8c6ff" o={0.1} t={t} />
  {P(v, 'woman', 1) > 0 && <Person s={P(v, 'coat', 1) ? WOMAN : WOMAN_HOME} at={[-0.35, 0, -0.45]} rot={2.5} t={t} pose={P(v, 'pose', 'idle')} expr={P(v, 'expr', 'calm')} look={[0, -0.45]} seed={5} />}
</>), [[[0.2, 0.9, 1.1], [-2.0, 1.75, -2.0], { move: 'vertigo', amt: 0.3 }], [[-1.6, 1.2, -0.5], [-2.5, 2.0, -2.4], { fov: 54 }], [[-0.2, 1.7, 0.5], [-1.6, 1.3, -1.4], { fov: 56 }], [[-0.9, 1.3, 0.6], [-1.4, 1.35, -1.2], { fov: 50 }]]);
// ---- the bedroom at six
export const rkid = mk(({ t, v }: SetP) => (<>
  <Room6 t={t} v={v} />
  <InBed t={t} v={v} sit={P(v, 'sit', 1) > 0} />
  {P(v, 'shade', 0) > 0 && <Shade at={[-0.6, 0, -1.9]} t={t} kind="tall" o={0.72} seed={4} />}
  {P(v, 'ick', 0) > 0 && <IckAt t={t} v={v} at={[-2.36, 0.62, -1.58]} rot={0.9} />}
</>), [[[0.2, 1.4, 1.4], [-1.7, 0.95, -0.7]], [[-1.1, 1.0, 0.4], [-2.0, 0.95, -0.6], { fov: 50 }], [[-0.6, 2.4, 0.8], [-1.8, 0.6, -0.7], { fov: 56 }]]);
export const rwin = mk(({ t, v }: SetP) => (<>
  <Room6 t={t} v={v} />
  {P(v, 'face', 1) > 0 && <Shade at={[-1.3 + sway(t, 7, 0.05, 2), 1.5, -2.6]} t={t} kind="head" s={0.85} o={0.82} />}
</>), [[[-0.9, 1.2, -0.6], [-1.3, 1.35, -2.6]], [[-1.7, 0.9, -1.2], [-1.2, 1.4, -2.6], { fov: 54 }]]);
export const rparents = mk(({ t, v }: SetP) => (<>
  <NightIn t={t} amb={0.55} />
  <ParentsRoom t={t} lamp={1} />
  <Person s={MOM_ROBE} at={[-0.9, 0.18, -1.85]} rot={0} t={t} pose="sit" expr="shock" seed={9} />
  <Person s={DAD} at={[0.1, 0, -1.45]} rot={0} t={t} pose="sleep" expr="sleepy" seed={8} />
  <PatchQuilt at={[-0.4, 0, -1.4]} t={t} w={2.0} lump={0.8} fold={0.1} lz={0.45} ll={0.6} />
  <Person s={GIRL6} at={[0.7, 0, 0.1]} rot={-2.6} t={t} pose={P(v, 'pose', 'scream')} expr="scream" seed={3} />
</>), [[[1.4, 1.4, 1.9], [-0.1, 0.9, -0.9], { shake: 0.08 }], [[-1.3, 1.3, 0.9], [0.4, 0.9, -0.5]]]);
// ---- the sock monster is made
export const rsew = mk(({ t, v }: SetP) => (<>
  <NightIn t={t} amb={0.55} />
  <SewCorner t={t} run={P(v, 'run', 1)} />
  <Person s={MOM} at={[0.0, 0, -0.45]} rot={Math.PI} t={t} pose="sit" expr={P(v, 'mexpr', 'determined')} seed={9} rig={{ shLf: 1.15, elL: 0.9, shRf: 1.15, elR: 0.9 }} look={[0, 0.25]} />
</>), [[[1.0, 1.5, 0.9], [0, 0.95, -1.0]], [[0.4, 1.15, -0.65], [0.05, 0.85, -1.3], { fov: 50 }], [[-0.9, 1.4, 0.4], [-0.05, 1.15, -0.5], { fov: 52 }]]);
export const rick = mk(({ t, v }: SetP) => (<>
  <NightIn t={t} amb={0.62} />
  <SewCorner t={t} run={0} />
  <IckAt t={t} v={v} at={[0, 0.78, -1.0]} rot={P(v, 'irot', 0.15)} pose={P(v, 'ipose', 'stand')} light={1.2} />
</>), [[[0.3, 1.05, -0.1], [0.0, 1.0, -1.0], { fov: 48, move: 'vertigo', amt: 0.3 }], [[0.0, 1.12, -0.45], [0.0, 1.12, -1.0], { fov: 46 }], [[0.45, 1.0, -0.6], [0.0, 1.02, -1.0], { fov: 46 }], [[-0.4, 0.9, -0.6], [0.0, 1.0, -1.0], { fov: 46 }]]);
withTags(rick, (v) => {
  const tg = P(v, 'tags', 0); const y = 0.78;
  if (tg === 1) return [{ at: [0.05, y + 0.38, -0.91], text: 'BUTTON EYES', at2: 0.3, side: -1 }, { at: [0.14, y + 0.42, -1.0], text: 'CAT EARS', at2: 0.9, side: 1 }];
  if (tg === 2) return [{ at: [-0.11, y + 0.2, -0.98], text: 'STRIPED SOCKS', at2: 0.3, side: -1 }, { at: [0.08, y + 0.39, -0.93], text: 'GREEN SOCK', at2: 0.9, side: 1 }];
  if (tg === 3) return [{ at: [0.0, y + 0.31, -0.91], text: 'ZIGZAG TEETH', at2: 0.3, side: 1 }];
  if (tg === 4) return [{ at: [0.0, y + 0.47, -1.0], text: 'ICK', at2: 0.4, big: true, side: 1 }];
  return [];
});
export const rhug = mk(({ t, v }: SetP) => (<>
  <Room6 t={t} v={v} />
  <InBed t={t} v={v} sit expr={P(v, 'expr', 'smile')} />
  <IckAt t={t} v={v} at={[-1.75, 0.66, -0.55]} rot={-Math.PI / 2} pose="sit" light={0.6} />
</>), [[[-1.0, 1.3, 0.6], [-1.9, 0.95, -0.55]], [[-0.7, 1.0, -0.4], [-1.9, 0.9, -0.55], { fov: 50 }]]);
// ---- the guard
export const rguard = mk(({ t, v }: SetP) => {
  const spot = P(v, 'spot', 'closet');
  return (<>
    <Room6 t={t} v={{ ...v, closet: spot === 'closet' ? 0.9 : 0 }} />
    {spot === 'closet' && <><IckAt t={t} v={v} at={[1.45, 0, -2.0]} rot={0.05} pose="stand" /><Shade at={[1.6, 0, -2.6]} t={t} kind="tall" s={0.9} o={0.85} seed={5} /></>}
    {spot === 'window' && <><IckAt t={t} v={v} at={[-1.3, 0.97, -2.5]} rot={Math.PI} pose="press" /><Shade at={[-1.25, 1.5, -2.6]} t={t} kind="head" s={0.8} o={0.8} /></>}
    {spot === 'bed' && <><Halo at={[-1.7, 0.25, -0.75]} r={0.8} c={KIT.peach} o={0.4} t={t} /><IckAt t={t} v={v} at={[-1.0, 0.0, 0.35]} rot={-2.4} pose="stand" /><Shade at={[-1.5, 0.02, -0.05]} t={t} kind="beast" s={0.6} o={0.92} /></>}
  </>);
}, (v) => { const s = P(v, 'spot', 'closet'); return s === 'closet' ? [[[1.85, 0.6, -0.8], [1.45, 0.7, -2.2], { move: 'vertigo', amt: 0.25 }]] : s === 'window' ? [[[-0.95, 1.3, -1.3], [-1.3, 1.3, -2.55]]] : [[[-0.4, 0.5, 1.4], [-1.25, 0.35, 0.0], { fov: 54 }]]; });
// ---- dreams
const DreamSky = ({ t }: { t: number }) => <Night t={t} density={0.035} amb={0.85} ambC="#9a8ad0" moonI={1.4} moonC="#e8d8ff" rim={0.7} fill={0.6} sky="#3a2a5a" fog="#5a4880" disc={null} stars />;
export const rdream = mk(({ t, v }: SetP) => (<>
  <DreamSky t={t} />
  <DreamLand t={t} ghouls={P(v, 'gh', 3)} sd={P(v, 'sd', 1)} />
  <Person s={GIRL6} at={[-0.45, 0, 0.5]} rot={P(v, 'grot', Math.PI)} t={t} pose={P(v, 'pose', 'idle')} travel={false} expr={P(v, 'expr', 'smile')} seed={3} />
  <IckAt t={t} v={v} at={[0.45, 0, 0.3]} rot={P(v, 'irot', Math.PI)} st="dream" pose={P(v, 'pose', 'idle') === 'run' ? 'walk' : P(v, 'ipose', 'stand')} light={0.8} />
</>), [[[0.6, 1.3, 3.6], [0, 1.1, -1.0]], [[1.2, 0.9, 1.6], [0.1, 0.95, 0.3], { fov: 54 }], [[-1.4, 0.8, -1.2], [0, 1.0, 0.5], { fov: 56 }]]);
export const rtalk = mk(({ t, v }: SetP) => (<>
  <DreamSky t={t} />
  <DreamLand t={t} ghouls={0} sd={4} />
  <mesh position={[-0.5, 0.25, 0.2]}><boxGeometry args={[0.6, 0.5, 0.6]} /><meshStandardMaterial color="#c8a040" /></mesh>
  <Person s={GIRL6} at={[-0.5, 0.25, 0.2]} rot={1.2} t={t} pose="sit" expr={P(v, 'expr', 'smile')} seed={3} />
  <IckAt t={t} v={v} at={[0.55, 0, 0.35]} rot={-1.4} st="dream" pose={P(v, 'ipose', 'talk')} light={0.9} />
  {P(v, 'tooth', 0) > 0 && <mesh position={[0.0, 0.75 + 0.03 * Math.sin(t * 2), 0.35]}><boxGeometry args={[0.03, 0.04, 0.03]} /><meshStandardMaterial color="#fbf7ee" emissive="#fff4e0" emissiveIntensity={0.4} /></mesh>}
</>), [[[0.05, 1.0, 2.9], [0.05, 0.95, 0.25]], [[-0.9, 1.05, 1.0], [0.55, 1.05, 0.3], { fov: 52 }], [[1.2, 0.95, 1.0], [-0.5, 0.8, 0.2], { fov: 52 }]]);
export const rtooth = mk(({ t, v }: SetP) => (<>
  <Room6 t={t} v={{ m: 'night' }} />
  <Person s={GIRL6} at={[-2.0, 0, -1.15]} rot={-2.2} t={t} pose="reach" expr="smile" seed={3} />
  <IckAt t={t} v={v} at={[-2.36, 0.62, -1.58]} rot={0.9} pose="sit" light={1} />
  <ToothEnvelope at={[-2.2, 0.62, -1.42]} s={1.2} />
  {P(v, 'many', 0) > 0 && [0, 1, 2, 3].map((i) => <ToothEnvelope key={i} at={[-2.55 + i * 0.04, 0.6 + i * 0.006, -1.95 + i * 0.05]} rot={[-Math.PI / 2, 0, i * 0.7]} s={1.1} />)}
</>), [[[-1.1, 1.25, -2.6], [-2.3, 0.85, -1.6]], [[-1.9, 0.95, -1.0], [-2.4, 0.78, -1.85], { fov: 48 }]]);
// ---- dust and nightmares
export const rshelf = mk(({ t, v }: SetP) => (<>
  <Room6 t={t} v={{ m: P(v, 'm', 'dust') }} />
  <IckAt t={t} v={v} at={[2.5, 1.07, 0.15]} rot={-Math.PI / 2} pose="limp" light={P(v, 'm', 'dust') === 'dust' ? 0 : 0.8} />
</>), [[[1.7, 1.25, 0.3], [2.5, 1.22, 0.15], { fov: 50 }], [[1.0, 1.0, 0.9], [2.4, 1.2, 0.0], { fov: 54 }]]);
export const rnight = mk(({ t, v }: SetP) => (<>
  <Room6 t={t} v={{ m: 'dark' }} />
  <InBed t={t * 1.6} v={v} s={GIRL11_PJ} scale={1.2} expr="pain" />
  <Shade at={[-0.5, 0, -1.4]} t={t} kind="tall" s={1.25} o={0.7} seed={9} />
</>), [[[0.4, 1.9, 1.2], [-1.6, 0.7, -0.7], { shake: 0.1 }], [[0.6, 1.0, 0.6], [-0.7, 1.2, -1.3]]]);
export const rbike = mk(({ t, v }: SetP) => {
  const z = -6 + 2.2 * t; const ph = Math.sin(t * 7);
  return (<>
    <Night t={t} density={0.03} amb={0.7} moonI={1.6} rim={0.6} fill={0.5} sky={KIT.sky} fog={KIT.fog} disc={[-30, 26, -90]} />
    <Street t={t} />
    <Bicycle at={[0.9, 0, z]} rot={0} t={t} speed={1.4} />
    <Person s={GIRL11} scale={1.2} at={[0.9, 0.42, z - 0.12]} rot={0} t={t} pose="sit" expr="fear" seed={3} look={[P(v, 'back', 0) ? 1.4 : 0, 0]} rig={{ hpLf: 1.1 + 0.45 * ph, hpRf: 1.1 - 0.45 * ph, knL: 1.2 - 0.4 * ph, knR: 1.2 + 0.4 * ph, shLf: 1.1, shRf: 1.1, elL: 0.3, elR: 0.3, spX: 0.35 }} />
    {[0, 1, 2].map((i) => <DogShadow key={i} at={[0.2 + i * 0.7, 0, z - 3.0 - i * 1.3 + sway(t, 1.3, 0.3, i)]} t={t} s={1.0 + i * 0.15} seed={i} />)}
  </>);
}, [[[1.6, 1.4, -0.2], [0.9, 1.0, -6], { move: 'follow', l2: [0.9, 1.0, 0.6], p2: [1.6, 1.4, 6.4] }], [[-0.6, 0.5, -3.2], [0.9, 0.8, -5.6], { fov: 56, move: 'follow', l2: [0.9, 0.8, 1.0], p2: [-0.6, 0.5, 3.4] }]]);
// ---- he was standing
export const rmoon = mk(({ t, v }: SetP) => (<>
  <Room6 t={t} v={{ m: 'moon', door: P(v, 'door', 0.9) }} />
  <PatchQuilt at={[-1.55, 0, -0.55]} rot={Math.PI / 2} t={t} w={1.15} lump={0} fold={0.3} />
  <IckAt t={t} v={v} at={[-1.4, 0.6, -0.55]} rot={Math.PI / 2 - 0.25} st={P(v, 'ist', 'alive')} pose={P(v, 'ipose', 'stand')} light={1.3} />
  {P(v, 'girl', 1) > 0 && <Person s={GIRL11} scale={1.2} at={[1.5, 0, 1.0]} rot={-2.05} t={t} pose={P(v, 'pose', 'idle')} expr={P(v, 'expr', 'fear')} seed={3} tremble={P(v, 'tremble', 0)} />}
</>), [[[0.9, 1.3, 1.6], [-1.2, 0.95, -0.6], { move: 'vertigo', amt: 0.32 }], [[-0.65, 0.85, 0.2], [-1.4, 0.95, -0.55], { fov: 50, move: 'vertigo', amt: 0.3 }], [[0.2, 1.3, 2.2], [1.5, 1.2, 1.0], { fov: 54 }]]);
export const rslam = mk(({ t, v }: SetP) => {
  const k = ss((t - 0.4) / 0.35); const sw = P(v, 'sw', 0) > 0;
  return (<>
    <Room6 t={t} v={{ m: sw ? 'moon' : 'dark', door: sw ? 0.9 : 0.9 * (1 - k), sw: sw ? (Math.sin(t * 2.2) > 0 ? 1 : 0) : 0 }} />
    <Person s={GIRL11} scale={1.2} at={[2.15, 0, 1.4]} rot={sw ? -1.2 : -1.9} t={t} pose={sw ? 'reach' : k > 0.5 ? 'cower' : 'recoil'} expr={sw ? 'fear' : 'scream'} seed={3} />
  </>);
}, [[[1.0, 1.2, 0.2], [2.4, 1.05, 1.5], { shake: 0.3 }], [[1.7, 1.35, 0.4], [2.7, 1.15, 1.35], { fov: 48 }]]);
withTags(rslam, (v) => (P(v, 'sw', 0) && P(v, 'a', 0) === 1 ? [{ at: [2.73, 1.15, 1.35], text: 'LIGHT SWITCH', at2: 0.4, side: -1 }] : []));
// ---- the other place
const Sick = ({ t, flash = 0 }: { t: number; flash?: number }) => <Night t={t} density={0.06} amb={0.62 + 0.4 * flash} ambC="#7a8a5a" moonI={0.8} moonC="#c8f070" rim={0.6} fill={0.45} sky="#1a1428" fog="#3a4a1c" disc={null} stars={false} />;
export const rforest = mk(({ t, v }: SetP) => {
  const fl = P(v, 'flash', 0) ? flashK(t, 0.6, 1.4) : 0;
  return (<>
    <Sick t={t} flash={fl} />
    <OtherPlace t={t} flash={fl} sd={P(v, 'sd', 3)} />
    <Person s={GIRL11_PJ} scale={1.2} at={[0, 0, 0.6]} rot={Math.PI} t={t} pose={P(v, 'pose', 'idle')} expr={P(v, 'expr', 'fear')} seed={3} tremble={0.5} />
    {P(v, 'giant', 0) > 0 && <Shade at={[0.2, 0, 3.0 - 0.5 * ss(t / 4)]} rot={Math.PI} t={t} kind="giant" s={0.9} o={0.9} />}
    {P(v, 'breath', 0) > 0 && <Mist t={t} n={3} area={[-0.4, 0.4, 0.9, 1.3]} y={1.2} o={0.25} c="#c8d0a0" size={1.2} speed={0.8} />}
  </>);
}, [[[0.6, 1.4, 3.6], [0, 1.4, -0.6]], [[0.2, 1.3, -0.9], [0, 1.25, 0.6], { fov: 52 }], [[0.4, 1.2, -2.6], [0, 2.0, 2.6], { fov: 60 }]]);
// ---- feeding Ick
export const rfeed = mk(({ t, v }: SetP) => {
  const w = P(v, 'where', 'closet');
  if (w === 'closet') return (<><DayIn t={t} /><Closet t={t} /><Person s={GIRL11} scale={1.2} at={[0.3, 0, 0.3]} rot={Math.PI} t={t} pose="reach" expr="determined" seed={3} /><group position={[0.9, 2.2, -0.95]}>{[0, 1, 2].map((i) => <ToothEnvelope key={i} at={[-0.1 + i * 0.08, 0.11 + i * 0.01, 0.05]} rot={[-1.2, 0, 0.2 * i]} s={0.9} />)}</group></>);
  if (w === 'sister') return (<><NightIn t={t} amb={0.58} /><SisterRoom t={t} /><Person s={SISTER} scale={0.92} at={[-1.1, 0, -1.35]} rot={0} t={t} pose="sleep" expr="sleepy" seed={12} /><PatchQuilt at={[-1.1, 0, -0.9]} t={t} w={0.95} lump={0.6} fold={0} lz={0.2} ll={0.5} /><Person s={GIRL11_PJ} scale={1.2} at={[-0.2, 0, -0.9]} rot={-1.6} t={t} pose="reach" expr="determined" seed={3} /><ToothEnvelope at={[-1.0, 0.68, -1.75]} s={1.4} /></>);
  return (<><Room6 t={t} v={{ m: 'night' }} /><PatchQuilt at={[-1.55, 0, -0.55]} rot={Math.PI / 2} t={t} w={1.15} lump={0} fold={0.3} /><IckAt t={t} v={v} at={[-1.6, 0.61, -0.65]} rot={Math.PI / 2 + 0.3} pose="sit" light={1} /><ToothTin at={[-1.25, 0.61, -0.45]} t={t} fill={0.15} /><Person s={GIRL11_PJ} scale={1.2} at={[-0.6, 0, -0.1]} rot={-1.6} t={t} pose="kneel" expr="determined" seed={3} /></>);
}, (v) => { const w = P(v, 'where', 'closet'); return w === 'closet' ? [[[0.9, 1.5, 2.2], [0.45, 1.45, -0.6]], [[0.7, 1.9, 0.2], [0.9, 2.2, -0.95], { fov: 48 }]] : w === 'sister' ? [[[0.6, 1.3, 0.3], [-1.0, 0.75, -1.5]], [[-0.4, 1.0, -0.7], [-1.0, 0.72, -1.7], { fov: 46 }]] : [[[-0.2, 1.3, 0.9], [-1.3, 0.8, -0.6]], [[-0.95, 0.95, -0.2], [-1.5, 0.78, -0.6], { fov: 48, move: 'vertigo', amt: 0.25 }]]; });
export const rnest = mk(({ t, v }: SetP) => (<>
  <Room6 t={t} v={{ m: 'nest' }} />
  <IckAt t={t} v={v} at={[-1.6, 0.61, -0.4]} rot={1.2} st="alive" pose="sit" light={1.2} />
  {P(v, 'girl', 0) > 0 && <Person s={GIRL11} scale={1.2} at={[-0.75, 0, -0.1]} rot={-1.9} t={t} pose="reach" expr="fear" seed={3} />}
</>), [[[0.4, 1.4, 1.0], [-1.4, 1.0, -1.2], { fov: 56 }], [[-0.95, 1.05, 0.35], [-1.5, 0.85, -0.4], { fov: 46 }], [[-0.8, 1.2, -1.2], [-1.3, 1.45, -2.6], { fov: 52, move: 'tilt', amt: 0.4 }]]);
export const rtin = mk(({ t, v }: SetP) => (<>
  <NightIn t={t} amb={0.6} />
  <StudyDesk t={t} dorm={P(v, 'dorm', 0) > 0} fill={P(v, 'fill', 0.5)} />
  {P(v, 'who2', 'none') === 'woman' && <Person s={WOMAN_HOME} at={[0, 0, -0.65]} rot={Math.PI} t={t} pose="sit" expr="sad" seed={5} look={[0.6, 0.1]} />}
</>), [[[0.25, 1.2, -0.75], [0.25, 0.85, -1.4], { fov: 48 }], [[1.2, 1.5, 0.9], [-0.1, 0.95, -1.0]]]);
// ---- twenty-two
export const rapt = mk(({ t, v }: SetP) => (<>
  <NightIn t={t} amb={0.6} />
  <Apartment t={t} lamp={1} />
  {P(v, 'woman', 1) > 0 && <Person s={WOMAN_HOME} at={[-1.6, 0, -1.6]} rot={-2.6} t={t} pose={P(v, 'pose', 'idle')} expr={P(v, 'expr', 'calm')} seed={5} />}
</>), [[[-1.95, 1.2, -2.05], [-2.4, 1.0, -2.45], { fov: 44 }], [[-0.4, 1.5, 0.4], [-1.6, 1.2, -1.6]]]);
withTags(rapt, (v) => (P(v, 'a', 0) === 0 ? [{ at: [-2.4, 1.0, -2.45], text: 'DENTURES', at2: 0.5, side: 1 }] : []));
export const rgarage = mk(({ t, v }: SetP) => (<>
  <GarageAir t={t} />
  <Garage t={t} door={P(v, 'cdoor', 0)} keys={P(v, 'gone', 0) > 0} />
  {P(v, 'woman', 1) > 0 && <Person s={WOMAN} at={[0.6, 0, P(v, 'walk', 1) ? 4.2 - 1.4 * ss(t / 4) : 1.6]} rot={Math.PI} t={t} pose={P(v, 'walk', 1) ? 'walk' : 'idle'} travel={false} expr="calm" seed={5} look={[P(v, 'wlook', 0), 0]} />}
  {P(v, 'gone', 0) === 0 && <Person s={MAN} at={[-0.45, 0, -1.6]} rot={-0.3} t={t} pose="hold" expr="calm" seed={13} look={[0, 0.4]} />}
  {P(v, 'keys', 0) > 0 && P(v, 'gone', 0) === 0 && <Keys at={[-0.27, 1.02, -1.38]} rot={t * 0.6} />}
  {P(v, 'bag', 0) > 0 && <group position={[0.85, 0.62, 1.75]} rotation={[0, -0.4, 0]}><mesh><boxGeometry args={[0.32, 0.26, 0.12]} /><meshStandardMaterial color="#2a2420" /></mesh><Hammer at={[0.05, 0.05, 0]} rot={[0, 0, 0.12]} /></group>}
</>), [[[1.6, 1.6, 7.0], [0.2, 1.2, 0.0], { fov: 54 }], [[0.3, 1.25, -0.6], [-0.35, 1.05, -1.45], { fov: 46 }], [[1.5, 1.0, 2.6], [0.85, 0.75, 1.75], { fov: 46, move: 'vertigo', amt: 0.25 }], [[1.4, 0.6, 0.2], [-0.4, 0.05, -1.4], { fov: 50 }]]);
// ---- the closing card (credit + the question as the LAST on-screen text)
export const rqcard = mk(({ t, v }: SetP) => (<>
  <NightIn t={t} amb={0.5} />
  <Apartment t={t} lamp={0.35} dark />
  <IckAt t={t} v={v} at={CEIL} rot={0.75} st="fed" pose="cling" tilt={[0.25, 0, Math.PI]} light={1.6} />
</>), [[[0.4, 1.0, 1.2], [-2.0, 1.8, -2.0], { move: 'push', amt: 0.12 }]]);
rqcard.overlay = ({ t, W, H }: SetP) => {
  const k = ss(t / 1.0); const q = (ST as any).question as string;
  const lines: string[] = []; let cur = '';
  q.split(' ').forEach((w) => { if ((cur + ' ' + w).trim().length > 16) { lines.push(cur.trim()); cur = w; } else cur += ' ' + w; }); if (cur.trim()) lines.push(cur.trim());
  return (
    <svg width={W} height={H} style={{ position: 'absolute', left: 0, top: 0 }}>
      <g opacity={k} transform={`translate(${W * 0.08},${H * 0.64})`}>
        {lines.map((l, i) => <text key={i} x={0} y={i * 92} fill="#f4e9d4" fontFamily="Lora, Georgia, serif" fontWeight={700} fontSize={76}>{l}</text>)}
        <rect x={0} y={lines.length * 92 - 50} width={150} height={7} fill="#c8302a" />
      </g>
      <text x={W * 0.08} y={H * 0.15} fill="#e8dcc4" opacity={0.55 * k} fontFamily="Lora, Georgia, serif" fontStyle="italic" fontSize={34}>Inspired by Ickbarr Bigelsteine</text>
      <text x={W * 0.08} y={H * 0.15 + 46} fill="#e8dcc4" opacity={0.55 * k} fontFamily="Lora, Georgia, serif" fontStyle="italic" fontSize={34}>by Stephan D. Harris</text>
    </svg>
  );
};
export const SETS: Record<string, Set3> = { rceil, rkid, rwin, rparents, rsew, rick, rhug, rguard, rdream, rtalk, rtooth, rshelf, rnight, rbike, rmoon, rslam, rforest, rfeed, rnest, rtin, rapt, rgarage, rqcard };
