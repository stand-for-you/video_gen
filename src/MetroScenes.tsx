import React from 'react';
import { V3, M, sway } from './k3/core';
import { Night, Halo } from './k3/World';
import { Person, Pose, Expr } from './k3/Person';
import { Chair } from './k3/Interior';
import {
  KIT, NOAH, NOAH_HOME, ASSIST, COMMUTERS, Platform, Waiting, TestRoom, Corridor, CityStreet, StationStairs, Gates, Car3, Flat, Void,
  Ball, Coin, Phone, FlyBook, PillBottle, Shade,
} from './MetroKit';
// =============================================================================================================
//  STORY KIT v - the PEOPLE in each place ("The Glenmont Metro"). These are kit-level scene builders: SetsL.tsx (16:9) and
//  SetsR.tsx (9:16) each put their OWN cameras and their own options on them, so the Reel is composed natively, never cropped.
//  The frozen-world law of this story: every other person runs on a time 50x slower (tk = 0.02), so they stand mid-step;
//  only Noah moves at normal speed. Pose lists (NP_*) are picked with v.pv - a cast key - so a set used twice shows a new body.
// =============================================================================================================
export const P = (v: any, k: string, d: any) => (v && v[k] !== undefined ? v[k] : d);
type PE = [Pose, Expr];
export const pick = (v: any, L: PE[]): PE => L[(P(v, 'pose', 0) as number) % L.length];
const SLOW = 0.02;
export const LIE_Y = -0.92; // the lying pose keeps the hip near standing height: drop it onto the floor
export const Lit = ({ t, k = 'station' }: { t: number; k?: 'station' | 'office' | 'night' | 'street' | 'void' | 'train' }) => {
  if (k === 'office') return <Night t={t} indoor density={0.012} amb={0.85} ambC="#c8c0b0" moonI={1.1} moonC="#f4f0e6" hemi={1.0} rim={0.4} fill={0.6} disc={null} stars={false} sky="#d8d0c0" fog="#cfc6b4" />;
  if (k === 'night') return <Night t={t} indoor density={0.03} amb={0.55} ambC="#6a7090" moonI={0.9} rim={0.5} fill={0.42} disc={null} stars={false} sky={KIT.night} fog={KIT.fog} />;
  if (k === 'street') return <Night t={t} density={0.02} amb={0.7} ambC="#9aa0b0" moonI={1.4} moonC="#e8ecf4" rim={0.5} fill={0.5} sky="#5a6680" fog="#6a7488" disc={null} stars={false} />;
  if (k === 'void') return <Night t={t} density={0.025} amb={0.5} ambC="#4a3a7a" moonI={0.6} rim={0.6} fill={0.4} sky={KIT.voidC} fog="#141436" disc={null} stars={false} />;
  if (k === 'train') return <Night t={t} indoor density={0.02} amb={0.7} ambC="#b8b0a0" moonI={0.7} moonC="#fff0d8" hemi={0.9} rim={0.4} fill={0.5} disc={null} stars={false} sky="#0c0c10" fog="#1a1a1e" />;
  return <Night t={t} indoor density={0.022} amb={0.66} ambC="#a8987c" moonI={0.8} moonC="#ffe8c8" hemi={0.85} rim={0.45} fill={0.5} disc={null} stars={false} sky="#1a1814" fog="#2a261e" />;
};
// commuters stopped in time (index, place, facing, pose)
type Spot = [number, V3, number, Pose];
export const Frozen: React.FC<{ t: number; spots: Spot[]; slow?: number }> = ({ t, spots, slow = SLOW }) => (<>
  {spots.map(([i, at, rot, pose], k) => <Person key={k} s={COMMUTERS[i % COMMUTERS.length]} at={at} rot={rot} t={t * slow + 3 + i * 1.7} pose={pose} expr={k % 3 ? 'calm' : 'sleepy'} seed={11 + i} talk={pose === 'look' ? 0.3 : 0} />)}
</>);
// ---- 1 THE PLATFORM (Glenmont) -----------------------------------------------------------------------------------------------
const NP_UNDER: PE[] = [['lie', 'pain'], ['lie', 'sad'], ['lie', 'fear'], ['faint', 'pain'], ['lie', 'determined'], ['lie', 'sleepy'], ['faint', 'sad']];
const NP_STAND: PE[] = [['idle', 'calm'], ['look', 'fear'], ['walk', 'calm'], ['hold', 'shock'], ['look', 'sad'], ['idle', 'determined'], ['cover', 'fear']];
export const PlatScene: React.FC<{ t: number; v: any }> = ({ t, v }) => {
  const mode = P(v, 'noah', 'under'); const crowd = P(v, 'crowd', 1);
  const spots: Spot[] = crowd ? [[0, [-2.2, 0, -0.6], 0.4, 'walk'], [1, [1.6, 0, -1.1], -0.3, 'idle'], [2, [3.4, 0, 0.2], -1.4, 'walk'], [3, [-4.6, 0, -1.6], 1.2, 'look'], [4, [5.6, 0, -1.4], 2.6, 'hold'], [5, [-6.8, 0, 0.4], 0.2, 'walk']] : [];
  const [pose, expr] = pick(v, mode === 'under' || mode === 'crawl' ? NP_UNDER : NP_STAND);
  return (<>
    <Lit t={t} />
    <Platform t={t} train={P(v, 'train', 0)} trainSpeed={P(v, 'ts', 0)} />
    <Frozen t={t} spots={spots} />
    {mode === 'under' && <Person s={NOAH} at={[0.1, LIE_Y, -2.85]} rot={Math.PI / 2} t={t} pose={pose} expr={expr} seed={2} tremble={P(v, 'tremble', 0.2)} />}
    {mode === 'crawl' && <Person s={NOAH} at={[P(v, 'x', 2.4), LIE_Y, -1.9]} rot={Math.PI / 2 + 0.3} t={t} pose={pose} expr={expr} seed={2} tremble={0.5} />}
    {mode === 'bench' && <Person s={NOAH} at={[0, 0, -2.75]} rot={0} t={t} pose="sit" expr={expr} seed={2} look={[P(v, 'ly', 0), 0]} />}
    {mode === 'stand' && <Person s={NOAH} at={[-0.8, 0, -1.2]} rot={0.3} t={t} pose={pose} expr={expr} seed={2} look={[P(v, 'ly', 0), 0]} />}
    {P(v, 'phone', 0) > 0 && <Phone at={[1.05, 0.006, -2.55]} rot={[-Math.PI / 2, 0, 0.4]} glow={P(v, 'phone', 1)} />}
  </>);
};
// ---- 2 THE CLINIC WAITING ROOM ------------------------------------------------------------------------------------------------
const NP_WAIT: PE[] = [['sit', 'calm'], ['sit', 'sleepy'], ['sit', 'shock'], ['sit', 'sad'], ['sit', 'fear'], ['sit', 'determined'], ['sit', 'smile']];
export const WaitScene: React.FC<{ t: number; v: any }> = ({ t, v }) => {
  const [pose, expr] = pick(v, NP_WAIT); const sk = P(v, 'fast', 0) ? 0.002 : 1;
  return (<>
    <Lit t={t} k="office" />
    <Waiting t={t} secK={sk} hm={P(v, 'hm', [10, 23])} />
    {P(v, 'noah', 1) > 0 && <Person s={NOAH} at={[-0.6, 0, -1.5]} rot={0} t={t} pose={pose} expr={expr} seed={2} hold={P(v, 'book', 0) ? 'book' : undefined} look={[P(v, 'ly', 0), P(v, 'lx', 0)]} />}
    {P(v, 'mira', 0) > 0 && <Person s={ASSIST} at={[2.3, 0, 0.6]} rot={-1.9} t={t * (P(v, 'fast', 0) ? SLOW : 1)} pose={P(v, 'mp', 'idle')} expr="calm" seed={6} talk={v?.who === 'lady' ? v.lip : 0} />}
  </>);
};
// ---- 3 THE TEST ROOM (balls in the air, cereal, coins, maze, slides) ------------------------------------------------------------
const NP_LAB: PE[] = [['sit', 'calm'], ['sit', 'shock'], ['sit', 'fear'], ['sit', 'determined'], ['sit', 'smile'], ['sit', 'sad'], ['sit', 'sleepy']];
const BALLS: [V3, string][] = [[[1.6, 1.55, -0.2], KIT.red], [[1.9, 1.85, -0.1], '#e8c040'], [[2.2, 1.6, -0.3], '#4a7ac8'], [[1.75, 2.05, -0.25], '#6ac88a']];
export const LabScene: React.FC<{ t: number; v: any }> = ({ t, v }) => {
  const [pose, expr] = pick(v, NP_LAB); const fast = P(v, 'fast', 1) > 0; const mt = fast ? t * SLOW + 4 : t;
  const m = P(v, 'm', 'balls');
  return (<>
    <Lit t={t} k="office" />
    <TestRoom t={t} slide={m === 'slides' || P(v, 'slide', 1) > 0} />
    <Chair at={[0.3, 0, -0.55]} rot={Math.PI} />
    <Person s={NOAH} at={[0.3, 0, -0.5]} rot={Math.PI} t={t} pose={pose} expr={expr} seed={2} look={[P(v, 'ly', 0), P(v, 'lx', 0)]} />
    {P(v, 'mira', 1) > 0 && <Person s={ASSIST} at={[1.9, 0, 0.3]} rot={-2.4} t={mt} pose={m === 'balls' ? 'raise' : P(v, 'mp', 'point')} expr="calm" seed={6} talk={v?.who === 'lady' ? v.lip : 0} />}
    {m === 'balls' && BALLS.map(([at, c], i) => <Ball key={i} at={[at[0], at[1] + (fast ? 0.004 * Math.sin(t + i) : 0.5 * Math.abs(Math.sin(t * 3 + i))), at[2]]} c={c} />)}
    {m === 'coins' && Array.from({ length: 9 }, (_, i) => <Coin key={i} at={[0.0 + (i % 3) * 0.12, 1.3 - Math.floor(i / 3) * 0.16 - (fast ? 0.002 * t : 0), -1.2 + (i % 2) * 0.05]} t={fast ? t * 0.05 : t} seed={i} />)}
    {m === 'cereal' && <group position={[0.4, 0.95, -1.2]}>{[0, 1].map((i) => <mesh key={i} position={[i * 0.04, 0, 0]} rotation={[0.3, 0, 0.5]} material={M('#c8a070')}><cylinderGeometry args={[0.005, 0.004, 0.24, 6]} /></mesh>)}<mesh position={[0.12, -0.1 - 0.005 * Math.sin(t), 0]} material={M('#d8b060')}><torusGeometry args={[0.014, 0.006, 6, 12]} /></mesh></group>}
  </>);
};
// ---- 4 CORRIDOR + ELEVATOR ------------------------------------------------------------------------------------------------------
const NP_WALK: PE[] = [['walk', 'calm'], ['walk', 'shock'], ['look', 'fear'], ['idle', 'determined'], ['walk', 'sad'], ['reach', 'calm'], ['look', 'shock']];
export const HallScene: React.FC<{ t: number; v: any }> = ({ t, v }) => {
  const [pose, expr] = pick(v, NP_WALK); const inside = P(v, 'inside', 0) > 0;
  return (<>
    <Lit t={t} k="office" />
    <Corridor t={t} inside={inside} />
    {inside ? <>
      <Person s={NOAH} at={[-0.35, 0, -0.2]} rot={0.2} t={t} pose={pose === 'walk' ? 'idle' : pose} expr={expr} seed={2} />
      {P(v, 'mira', 1) > 0 && <Person s={ASSIST} at={[0.4, 0, -0.3]} rot={-0.3} t={t * SLOW + 2} pose="idle" expr="calm" seed={6} />}
    </> : <>
      <Person s={NOAH} at={[-0.3, 0, P(v, 'z', 1.2)]} rot={Math.PI} t={t} pose={pose} expr={expr} seed={2} speed={0.8} />
      {P(v, 'mira', 1) > 0 && <Person s={ASSIST} at={[0.5, 0, P(v, 'z', 1.2) - 1.0]} rot={Math.PI} t={t * SLOW + 2} pose="walk" expr="calm" seed={6} />}
    </>}
  </>);
};
// ---- 5 THE CITY STREET (cars and people stopped) ------------------------------------------------------------------------------
export const StreetScene: React.FC<{ t: number; v: any }> = ({ t, v }) => {
  const [pose, expr] = pick(v, NP_WALK);
  return (<>
    <Lit t={t} k="street" />
    <CityStreet t={t} />
    <Frozen t={t} spots={[[0, [4.4, 0.12, -3], 3.1, 'walk'], [2, [5.2, 0.12, 2], 0.1, 'walk'], [4, [-4.8, 0.12, -6], 3.0, 'idle'], [5, [-5.4, 0.12, 1], 0.2, 'walk']]} />
    <Person s={NOAH} at={[4.6, 0.12, P(v, 'z', 0)]} rot={Math.PI} t={t} pose={pose} expr={expr} seed={2} />
    {[0, 1, 2, 3].map((i) => <mesh key={i} position={[-3 + i * 1.8, 2.5 + i * 0.4, -4 - i]} material={M('#3a3a40')}><sphereGeometry args={[0.06, 6, 4]} /></mesh>)}
  </>);
};
// ---- 6 STATION STAIRS (the walk down, the fall) -------------------------------------------------------------------------------
const NP_STAIR: PE[] = [['walk', 'calm'], ['walk', 'sleepy'], ['look', 'fear'], ['fall', 'shock'], ['walk', 'determined'], ['fall', 'pain'], ['idle', 'sad']];
export const StairScene: React.FC<{ t: number; v: any }> = ({ t, v }) => {
  const fall = P(v, 'fall', 0) > 0; const [p0, expr] = pick(v, NP_STAIR); const pose: Pose = fall ? 'fall' : p0 === 'fall' ? 'walk' : p0;
  const s = P(v, 'step', 6); const y = (s + 1) * 0.18, z = -2 - s * 0.32;
  return (<>
    <Lit t={t} />
    <StationStairs t={t} />
    <Frozen t={t} spots={[[1, [1.1, 0.18 * 4, -2 - 3 * 0.32], Math.PI, 'walk'], [3, [-1.0, 0.18 * 11, -2 - 10 * 0.32], 0, 'walk']]} />
    <Person s={NOAH} at={[-0.3, y, z]} rot={0} t={fall ? t * 0.35 : t} pose={pose} expr={fall ? (expr === 'calm' ? 'shock' : expr) : expr} seed={2} tremble={fall ? 0.6 : 0} />
  </>);
};
// ---- 7 TURNSTILES + ESCALATOR -------------------------------------------------------------------------------------------------
export const GateScene: React.FC<{ t: number; v: any }> = ({ t, v }) => {
  const [pose, expr] = pick(v, NP_WALK);
  return (<>
    <Lit t={t} />
    <Gates t={t} />
    <Frozen t={t} spots={[[0, [-1.8, 0, 0.6], Math.PI, 'walk'], [2, [0.6, 0, -2.2], 0, 'walk'], [5, [2.9, 0, 1.4], 2.8, 'hold']]} />
    <Person s={NOAH} at={[-0.6, 0, P(v, 'z', 1.6)]} rot={Math.PI} t={t} pose={pose} expr={expr} seed={2} />
  </>);
};
// ---- 8 THE RED LINE CAR (mother and baby stopped) ----------------------------------------------------------------------------
const NP_RIDE: PE[] = [['hold', 'calm'], ['idle', 'sad'], ['look', 'shock'], ['hold', 'sleepy'], ['look', 'fear'], ['idle', 'determined'], ['hold', 'sad']];
export const RideScene: React.FC<{ t: number; v: any }> = ({ t, v }) => {
  const [pose, expr] = pick(v, NP_RIDE); const tk = t * SLOW;
  return (<>
    <Lit t={t} k="train" />
    <Car3 t={t} jolt={0} />
    <Person s={COMMUTERS[4]} at={[2.4, 0, -1.15]} rot={0} t={tk + 2} pose="carry" expr="smile" seed={21} />
    <group position={[2.4, 1.15, -0.85]}><mesh scale={[1, 0.7, 0.75]} material={M('#e8d8e0', { smooth: true })}><sphereGeometry args={[0.16, 14, 10]} /></mesh><mesh position={[0.1, 0.06, 0.06]} material={M('#e8c0a0', { smooth: true })}><sphereGeometry args={[0.07, 12, 8]} /></mesh></group>
    <Frozen t={t} spots={[[1, [-2.4, 0, -1.15], 0, 'sit'], [3, [-4.8, 0, 1.15], Math.PI, 'sit'], [2, [0.2, 0, 1.15], Math.PI, 'sit']]} />
    <Person s={NOAH} at={[-0.4, 0, 0.1]} rot={-0.5} t={t} pose={pose} expr={expr} seed={2} look={[P(v, 'ly', 0.3), 0]} />
  </>);
};
// ---- 9 THE APARTMENT (living room, the book in the air, the bedroom) ---------------------------------------------------------
const NP_HOME: PE[] = [['sit', 'sad'], ['sit', 'calm'], ['sit', 'shock'], ['sit', 'sleepy'], ['sit', 'determined'], ['sit', 'fear'], ['sit', 'smile']];
const NP_BED: PE[] = [['sleep', 'sleepy'], ['lie', 'sad'], ['sleep', 'calm'], ['lie', 'shock'], ['sleep', 'sad'], ['lie', 'determined'], ['sleep', 'fear']];
export const HomeScene: React.FC<{ t: number; v: any }> = ({ t, v }) => {
  const bed = P(v, 'bed', 0) > 0; const [pose, expr] = pick(v, bed ? NP_BED : NP_HOME);
  return (<>
    <Lit t={t} k={P(v, 'm', 'day') === 'night' ? 'night' : 'office'} />
    <Flat t={t} bedroom={bed} tv={P(v, 'tv', 0)} />
    {bed
      ? <Person s={NOAH_HOME} at={[-1.3, P(v, 'sit', 0) ? 0.1 : LIE_Y + 0.5, -1.3]} rot={-Math.PI / 2} t={t} pose={P(v, 'sit', 0) ? 'sit' : pose} expr={expr} seed={2} />
      : <Person s={NOAH_HOME} at={[-0.8, 0, -1.5]} rot={0} t={t} pose={pose} expr={expr} seed={2} hold={P(v, 'read', 0) ? 'book' : undefined} look={[P(v, 'ly', 0), P(v, 'lx', 0)]} />}
    {P(v, 'book', 0) > 0 && <FlyBook at={[0.4, 1.3 - 0.01 * t, -0.6]} t={t * 0.1} c="#2a4a6a" />}
    {P(v, 'pill', 0) > 0 && <><PillBottle at={[-0.3, 0.43, -0.3]} /><Halo at={[-0.3, 0.5, -0.3]} r={0.3} c="#ffd8a0" o={0.18} t={t} /></>}
  </>);
};
// ---- 10 THE MIND (ten thousand years in the dark) -----------------------------------------------------------------------------
export const MindScene: React.FC<{ t: number; v: any }> = ({ t, v }) => (<>
  <Lit t={t} k="void" />
  <Void t={t} faces={P(v, 'faces', 0)} sd={P(v, 'sd', 1)} />
  {P(v, 'noah', 1) > 0 && <Person s={NOAH} at={[0, 0.6 + sway(t, 8, 0.1, 2), -1]} rot={0.2} t={t * 0.4} pose={P(v, 'np', 'lie')} expr={P(v, 'expr', 'sad')} seed={2} />}
  {P(v, 'shade', 0) > 0 && <Shade kind="tall" at={[2.4, 0, -3.5]} t={t} s={1.3} o={0.45} />}
</>);
