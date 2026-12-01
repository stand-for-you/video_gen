import React, { useMemo } from 'react';
import * as THREE from 'three';
import { M, G, sway, noise1, ss, lerp, clamp, V3 } from './k3/core';
import { Person, Pose, Expr, P3 } from './k3/Person';
import { Creature, CPose } from './k3/Creature';
import { YOU, LILY, PELL, PELL_THING, LINE } from './ZooCast';
import { canvasTex, drawBadge } from './Zoo3';
// ===== STORY KIT s: the people of "The Lion Cage" - the line of children, Ms. Pell, and the thing she really is.
// ---- the badge with a blank photo square, pinned on her coat (a canvas texture on a small card)
const badgeMat = () => new THREE.MeshStandardMaterial({ map: canvasTex('badge', 400, 260, drawBadge), roughness: 0.8 });
let BM: THREE.Material | null = null;
export const Badge: React.FC<{ at?: V3; rot?: V3; s?: number }> = ({ at = [0, 0, 0], rot = [0, 0, 0], s = 1 }) => { if (!BM) BM = badgeMat(); return <group position={at} rotation={rot} scale={s}><mesh material={BM}><boxGeometry args={[0.12, 0.078, 0.004]} /></mesh><mesh position={[0, 0.046, -0.002]} material={M('#8a8a86', { m: 0.6 })}><boxGeometry args={[0.03, 0.012, 0.004]} /></mesh></group>; };
// ---- Ms. Pell in her human shape: tall, grey coat, neat bun, kind smile; badge on her left chest. hold = her left hand reaches back to a child
export const Pell: React.FC<{ at?: V3; rot?: number; t: number; pose?: Pose; expr?: Expr; hold?: boolean; seed?: number; look?: [number, number]; speed?: number; far?: boolean }> =
  ({ at = [0, 0, 0], rot = 0, t, pose = 'idle', expr = 'smile', hold = false, seed = 21, look, speed = 0.8, far }) => {
    const c = Math.cos(rot), s = Math.sin(rot); const bx = 0.1, by = 1.3, bz = 0.15;
    return <group>
      <Person s={PELL} at={at} rot={rot} t={t} pose={pose} expr={expr} seed={seed} look={look} travel={false} speed={speed} far={far}
        rig={hold ? { shLf: 0.42 + 0.04 * Math.sin(t * 1.1), shLo: 0.12, elL: 0.35 } : undefined} />
      {!far && pose !== 'walk' && <Badge at={[at[0] + bx * c + bz * s, at[1] + by, at[2] - bx * s + bz * c]} rot={[0, rot, 0.05]} />}
    </group>;
  };
// ---- the line of children. Walks toward -z (they face -z). Member 0 is at the front (z = 0); the line grows toward +z.
// you = index where YOU stand (-1 = not in the line); lily = Lily is last; pell = Ms. Pell walks behind Lily, holding her hand.
// turn (0..1) = every child turns to look at the point look (local coords); zombie = smooth empty faces; walk = legs moving.
export type LineP = { t: number; at?: V3; rot?: number; n?: number; gap?: number; walk?: boolean; move?: number; you?: number; lily?: boolean; pell?: boolean;
  turn?: number; look?: V3; zombie?: boolean; youExpr?: Expr; youPose?: Pose; farFrom?: number; pellPose?: Pose; pellExpr?: Expr; pellAway?: number; lilyLast?: boolean; side?: number };
export const KidLine: React.FC<LineP> = ({ t, at = [0, 0, 0], rot = 0, n = 8, gap = 0.95, walk = true, move = 0.75, you = -1, lily = true, pell = true, turn = 0, look = [0, 1.2, 12],
  zombie = true, youExpr = 'fear', youPose, farFrom = 99, pellPose, pellExpr = 'smile', pellAway = 0, side = 0 }) => {
  const kids: { s: P3; you?: boolean; lily?: boolean }[] = LINE.slice(0, n).map((s) => ({ s }));
  if (you >= 0) kids.splice(Math.min(you, kids.length), 0, { s: YOU, you: true });
  if (lily) kids.push({ s: LILY, lily: true });
  const dz = walk ? -move * t : 0;
  return <group position={[at[0], at[1], at[2] + 0]} rotation={[0, rot, 0]}>
    <group position={[0, 0, dz]}>
      {kids.map((k, i) => {
        const x = side * 0.12 * Math.sin(i * 2.1) + 0.06 * Math.sin(i * 3.7); const z = i * gap;
        const yaw = Math.atan2(look[0] - x, look[2] - (z + dz)); const r = Math.PI + (((yaw - Math.PI + Math.PI * 3) % (Math.PI * 2)) - Math.PI) * clamp(turn * 1.15 - (k.you ? 9 : 0));
        const ex: Expr = k.you ? youExpr : zombie ? 'calm' : 'calm';
        const pose: Pose = k.you && youPose ? youPose : walk ? 'walk' : 'idle';
        return <Person key={i} s={k.s} at={[x, 0, z]} rot={r} t={t + i * 0.37} pose={pose} expr={ex} seed={i * 7 + 3} travel={false} speed={0.85}
          far={i >= farFrom && !k.you && !k.lily} rig={k.lily && pell && !pellAway ? { shRf: -0.38, elR: 0.12 } : zombie && walk ? { shLf: 0.05 * Math.sin(t * 5.8 + i), shRf: -0.05 * Math.sin(t * 5.8 + i), elL: 0.1, elR: 0.1 } : undefined} />;
      })}
      {pell && <Pell at={[0.32 + pellAway * 0.0, 0, kids.length * gap - 0.15 + pellAway * 0.0]} rot={Math.PI} t={t} pose={pellPose || (walk ? 'walk' : 'idle')} expr={pellExpr} hold={!pellAway} far={kids.length >= farFrom + 3} />}
    </group>
  </group>;
};
// ---- the kids in a row, side by side (the head count at the dry moat): they face +z. answered = how many have said "here"
export const KidRow: React.FC<{ t: number; at?: V3; n?: number; gap?: number; you?: number; answered?: number; farFrom?: number }> = ({ t, at = [0, 0, 0], n = 9, gap = 0.62, you = 6, answered = 0, farFrom = 99 }) => {
  const kids: { s: P3; you?: boolean }[] = LINE.slice(0, n).map((s) => ({ s })); kids.splice(you, 0, { s: YOU, you: true }); kids.push({ s: LILY });
  const x0 = -((kids.length - 1) * gap) / 2;
  return <group position={at}>{kids.map((k, i) => <Person key={i} s={k.s} at={[x0 + i * gap, 0, 0.08 * Math.sin(i * 2.3)]} rot={0.04 * Math.sin(i * 1.7)} t={t + i * 0.31} pose="idle"
    expr={k.you ? 'fear' : 'calm'} seed={i * 5 + 1} far={i >= farFrom && !k.you} rig={!k.you && i < answered ? { jaw: 0.25 * Math.max(0, Math.sin(t * 3 + i)) } : undefined} />)}</group>;
};
// ---- her true shape: the grey thing, with six long jointed ribs folded around it like a closed umbrella. open = 0..1 spreads them
// into legs (too many feet); run = the ribs step quickly. Built only from the story's words.
export const PellThing: React.FC<{ at?: V3; rot?: number; t: number; pose?: CPose; open?: number; run?: boolean; scale?: number; light?: boolean; look?: [number, number]; travel?: boolean; speed?: number }> =
  ({ at = [0, 0, 0], rot = 0, t, pose = 'stand', open = 0, run = false, scale = 1, light = true, look, travel = false, speed = 1 }) => {
    const H = PELL_THING.height * scale; const U = 1.05 * scale, Lo = 1.4 * scale; const sh = H * 0.6;
    const z = run && travel ? 3.2 * speed * t : 0;
    return <group position={[at[0], at[1], at[2]]} rotation={[0, rot, 0]}>
      <group position={[0, 0, z]}>
        <Creature c={PELL_THING} at={[0, 0, 0]} t={t} pose={pose} seed={13} scale={scale} look={look ?? [sway(t, 6.5, 0.18, 2), 0]} travel={false} speed={speed} />
        {Array.from({ length: 6 }, (_, i) => {
          const ph = (i / 6) * Math.PI * 2 + 0.5; const step = run ? 0.28 * Math.sin(t * 9 + i * 2.1) : 0.04 * Math.sin(t * 1.3 + i);
          const a = lerp(0.16, 1.7, open) + step; const b = -lerp(0.05, 2.15, open) + step * 0.6;
          return <group key={i} position={[0, sh, -0.05 * scale]} rotation={[0, ph, 0]}>
            <group rotation={[0, 0, a]}>
              <mesh position={[0, -U / 2, 0]} material={M('#7e7c78')}><cylinderGeometry args={[0.018 * scale, 0.03 * scale, U, 5]} /></mesh>
              <group position={[0, -U, 0]} rotation={[0, 0, b]}>
                <mesh material={M('#6a6864')} scale={0.035 * scale}><icosahedronGeometry args={[1, 0]} /></mesh>
                <mesh position={[0, -Lo / 2, 0]} material={M('#8a8884')}><cylinderGeometry args={[0.01 * scale, 0.022 * scale, Lo, 5]} /></mesh>
                <mesh position={[0, -Lo, 0]} material={M('#3a3836')}><coneGeometry args={[0.018 * scale, 0.1 * scale, 4]} /></mesh>
              </group>
            </group>
          </group>;
        })}
        {light && <>
          <pointLight position={[-0.8, H * 0.9, 1.0]} intensity={2.6} distance={5} decay={1.7} color="#b8c4d0" />
          <pointLight position={[0.9, H * 0.7, -0.8]} intensity={1.4} distance={4} decay={1.8} color="#8a7aa0" />
        </>}
      </group>
    </group>;
  };
// ---- her hand, close: the grey glove slides off (glove 0..1) and the long grey fingers, folded like a closed umbrella, open (open 0..1).
// The hand points toward +z (at the camera / at you). Sleeve = the grey coat cuff.
export const PellHand: React.FC<{ at?: V3; rot?: V3; t: number; glove?: number; open?: number; s?: number }> = ({ at = [0, 0, 0], rot = [0, 0, 0], t, glove = 0, open = 0, s = 1 }) => {
  const sk = '#8e8c88', kn = '#6e6c68';
  return <group position={at} rotation={rot} scale={s}>
    <mesh position={[0, 0, -0.32]} rotation={[Math.PI / 2, 0, 0]} material={M('#5e5e62')}><cylinderGeometry args={[0.07, 0.08, 0.5, 8]} /></mesh>
    <mesh position={[0, 0, -0.08]} rotation={[Math.PI / 2, 0, 0]} material={M('#4e4e52')}><cylinderGeometry args={[0.075, 0.075, 0.05, 8]} /></mesh>
    <mesh position={[0, 0, 0.02]} scale={[0.065, 0.028, 0.08]} material={M(sk)}><icosahedronGeometry args={[1, 0]} /></mesh>
    {[-2, -1, 0, 1, 2].map((k, i) => {
      const spread = k * lerp(0.07, 0.42, open) + 0.02 * Math.sin(t * 2.2 + i); const curl = lerp(0.55, 0.06, open) + 0.04 * Math.sin(t * 1.7 + i * 2);
      const L = [0.16, 0.15, 0.13].map((x) => x * (k === -2 ? 0.7 : 1));
      return <group key={i} position={[k * 0.024, 0, 0.08]} rotation={[0, spread, k === -2 ? -0.5 : 0]}>
        <group rotation={[curl, 0, 0]}>
          <mesh position={[0, 0, L[0] / 2]} rotation={[Math.PI / 2, 0, 0]} material={M(sk)}><cylinderGeometry args={[0.009, 0.011, L[0], 5]} /></mesh>
          <group position={[0, 0, L[0]]} rotation={[curl * 0.9, 0, 0]}>
            <mesh material={M(kn)} scale={0.013}><icosahedronGeometry args={[1, 0]} /></mesh>
            <mesh position={[0, 0, L[1] / 2]} rotation={[Math.PI / 2, 0, 0]} material={M(sk)}><cylinderGeometry args={[0.008, 0.009, L[1], 5]} /></mesh>
            <group position={[0, 0, L[1]]} rotation={[curl * 0.8, 0, 0]}>
              <mesh material={M(kn)} scale={0.011}><icosahedronGeometry args={[1, 0]} /></mesh>
              <mesh position={[0, 0, L[2] / 2]} rotation={[Math.PI / 2, 0, 0]} material={M(sk)}><cylinderGeometry args={[0.005, 0.008, L[2], 5]} /></mesh>
              <mesh position={[0, 0, L[2] + 0.012]} rotation={[Math.PI / 2, 0, 0]} material={M('#3a3836')}><coneGeometry args={[0.006, 0.03, 4]} /></mesh>
            </group>
          </group>
        </group>
      </group>;
    })}
    {/* the glove: a grey cloth shell over the folded fingers that slides off toward +z and drops */}
    {glove < 1 && <group position={[0, -ss((glove - 0.55) / 0.45) * 0.25, 0.12 + glove * 0.32]} rotation={[ss((glove - 0.5) / 0.5) * 0.9, 0, 0]}>
      <mesh scale={[0.08, 0.04, 0.17]} material={M('#6a6a6e')}><icosahedronGeometry args={[1, 1]} /></mesh>
      <mesh position={[0, 0, -0.16]} rotation={[Math.PI / 2, 0, 0]} material={M('#5a5a5e')}><cylinderGeometry args={[0.072, 0.07, 0.07, 8]} /></mesh>
    </group>}
  </group>;
};
// ---- Lily's small hand inside Ms. Pell's: one long grey finger wraps around it twice (wrap = 0..1 how far it has wound)
export const HandWrap: React.FC<{ at?: V3; rot?: V3; t: number; wrap?: number; s?: number }> = ({ at = [0, 0, 0], rot = [0, 0, 0], t, wrap = 1, s = 1 }) => {
  const k = Math.round(clamp(wrap) * 40) / 40;
  const geo = useMemo(() => { const pts: THREE.Vector3[] = []; const N = 64; const turns = 2 * Math.max(0.05, k);
    for (let i = 0; i <= N; i++) { const u = i / N; const a = u * turns * Math.PI * 2; pts.push(new THREE.Vector3(0.11 - u * 0.12, Math.cos(a) * 0.04, Math.sin(a) * 0.036)); }
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 90, 0.008, 5, false); }, [k]);
  const sq = 1 + 0.03 * Math.sin(t * 1.4);
  return <group position={at} rotation={rot} scale={s}>
    {/* Lily's sleeve and hand (the child's hand points to -x) */}
    <mesh position={[-0.3, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={M(LILY.topC)}><cylinderGeometry args={[0.045, 0.05, 0.32, 8]} /></mesh>
    <mesh position={[-0.05, 0, 0]} scale={[0.055, 0.024, 0.036]} material={M(LILY.skin)}><icosahedronGeometry args={[1, 1]} /></mesh>
    {[-1.5, -0.5, 0.5, 1.5].map((j) => <mesh key={j} position={[0.025, -0.01, j * 0.018]} rotation={[0, 0, -Math.PI / 2 + 0.4]} material={M(LILY.skin)}><cylinderGeometry args={[0.008, 0.009, 0.06, 5]} /></mesh>)}
    {/* her palm and the wrapping finger */}
    <mesh position={[0.18, 0.0, 0]} scale={[0.07 * sq, 0.03, 0.06]} material={M('#8e8c88')}><icosahedronGeometry args={[1, 0]} /></mesh>
    <mesh position={[0.33, 0.0, 0]} rotation={[0, 0, Math.PI / 2]} material={M('#5e5e62')}><cylinderGeometry args={[0.06, 0.065, 0.22, 8]} /></mesh>
    <mesh geometry={geo} material={M('#5a5a5e')} />
    {[0, 1].map((j) => <mesh key={j} position={[0.08 - j * 0.03, 0.06, 0.03 * (j ? -1 : 1)]} rotation={[0.3, 0, 0.8]} material={M('#8e8c88')}><cylinderGeometry args={[0.009, 0.011, 0.14, 5]} /></mesh>)}
  </group>;
};
export const _P = { noise1, G };
