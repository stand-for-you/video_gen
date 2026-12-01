import React, { useMemo } from 'react';
import * as THREE from 'three';
import { M, G, rng, sway, noise1, ss, lerp, clamp, V3 } from './k3/core';
// ===== STORY KIT s: the zoo animals (low-poly, flat shaded MeshStandardMaterial, every animal breathes and moves).
// One QUADRUPED builder (lion, goat, giraffe, wolf) from one spec, plus a crocodile, a gorilla, snakes, bats and birds.
// Facing: an animal faces +z at rot 0. Every pose keeps secondary motion: breathing, tail sway, ear flicks, head turns.
export type QSpec = {
  bodyL: number; bodyH: number; bodyW: number; legH: number; legR: number; neckL: number; neckAng: number; neckR: number;
  headL: number; headH: number; headW: number; snout: number; tailL: number; tuft?: boolean; mane?: string; beard?: boolean;
  horns?: string; ossicones?: boolean; spots?: string; ears: number; c: string; belly: string; dark: string; nose: string; eye?: string;
};
export const LION: QSpec = { bodyL: 1.55, bodyH: 0.62, bodyW: 0.5, legH: 0.62, legR: 0.075, neckL: 0.32, neckAng: 1.05, neckR: 0.19,
  headL: 0.42, headH: 0.3, headW: 0.3, snout: 0.16, tailL: 0.85, tuft: true, mane: '#4a3020', ears: 0.07, c: '#a88452', belly: '#c4a06a', dark: '#6e5232', nose: '#3a2620' };
export const LIONESS: QSpec = { ...LION, mane: undefined, bodyL: 1.4, bodyH: 0.52, legH: 0.6, headL: 0.36, headH: 0.25, headW: 0.25, c: '#b08e5a', belly: '#c8a874' };
export const GOAT: QSpec = { bodyL: 0.72, bodyH: 0.36, bodyW: 0.27, legH: 0.4, legR: 0.03, neckL: 0.2, neckAng: 0.55, neckR: 0.08,
  headL: 0.22, headH: 0.13, headW: 0.12, snout: 0.07, tailL: 0.12, beard: true, horns: '#5a5040', ears: 0.08, c: '#7a5a3e', belly: '#9a7a58', dark: '#4a3424', nose: '#2a1e18' };
export const GIRAFFE: QSpec = { bodyL: 1.7, bodyH: 0.95, bodyW: 0.62, legH: 1.75, legR: 0.07, neckL: 1.85, neckAng: 0.38, neckR: 0.13,
  headL: 0.48, headH: 0.2, headW: 0.18, snout: 0.12, tailL: 0.8, tuft: true, ossicones: true, spots: '#6a4428', ears: 0.08, c: '#c69a5a', belly: '#d8b47a', dark: '#5a3a22', nose: '#3a2a1e' };
export const WOLF: QSpec = { bodyL: 1.0, bodyH: 0.4, bodyW: 0.3, legH: 0.5, legR: 0.04, neckL: 0.25, neckAng: 0.9, neckR: 0.13,
  headL: 0.3, headH: 0.16, headW: 0.17, snout: 0.15, tailL: 0.5, ears: 0.09, c: '#6e6e6a', belly: '#9a9890', dark: '#3e3e3c', nose: '#1a1a1a' };
export type QPose = 'stand' | 'walk' | 'lie' | 'roar' | 'back' | 'shake' | 'still' | 'scream' | 'reach' | 'chew' | 'howl' | 'sit';
const Seg: React.FC<{ len: number; r0: number; r1: number; c: string }> = ({ len, r0, r1, c }) => (
  <><mesh material={M(c)} scale={r0 * 1.15}><icosahedronGeometry args={[1, 0]} /></mesh>
    <mesh position={[0, -len / 2, 0]} material={M(c)}><cylinderGeometry args={[r1, r0, len, 6]} /></mesh></>
);
export type QuadP = { s: QSpec; at?: V3; rot?: number; t: number; pose?: QPose; seed?: number; speed?: number; travel?: boolean; look?: [number, number]; scale?: number; jaw?: number; eyesShut?: number };
export const Quad: React.FC<QuadP> = ({ s, at = [0, 0, 0], rot = 0, t, pose = 'stand', seed = 1, speed = 1, travel = true, look, scale = 1, jaw, eyesShut = 0 }) => {
  const br = Math.sin((t * Math.PI * 2) / (s.bodyL > 1.2 ? 3.6 : 2.4) + seed);
  let bodyY = s.legH + s.bodyH * 0.5, z = 0, pitch = 0, roll = 0;
  let neckA = s.neckAng, headP = 0, headY = sway(t, 6.5, 0.22, seed) + (look?.[0] ?? 0), jw = 0.04 + 0.02 * Math.max(0, br);
  const legs = [0, 0, 0, 0], knees = [0.08, 0.08, 0.08, 0.08];
  let tailA = 0.5 + sway(t, 3.2, 0.25, seed), shake = 0;
  const gait = (f: number, A: number) => { const ph = t * f * Math.PI * 2 + seed; legs[0] = A * Math.sin(ph); legs[3] = A * Math.sin(ph); legs[1] = -A * Math.sin(ph); legs[2] = -A * Math.sin(ph);
    knees[0] = 0.1 + 0.5 * Math.max(0, Math.sin(ph + 1)); knees[3] = knees[0]; knees[1] = 0.1 + 0.5 * Math.max(0, -Math.sin(ph + 1)); knees[2] = knees[1]; bodyY += 0.02 * Math.abs(Math.cos(ph)); };
  switch (pose) {
    case 'walk': gait(0.9 * speed, 0.38); if (travel) z = 0.9 * speed * t; break;
    case 'back': gait(0.6, 0.28); if (travel) z = -0.45 * t; neckA += 0.25; headP = 0.25; break;
    case 'lie': bodyY = s.bodyH * 0.5 + 0.02; legs[0] = legs[1] = -1.45; knees[0] = knees[1] = 0.05; legs[2] = legs[3] = -1.2; knees[2] = knees[3] = 2.4; neckA -= 0.15; tailA = 1.3 + sway(t, 4, 0.15, seed); break;
    case 'still': bodyY = s.bodyW * 0.55; roll = 1.45; legs[0] = legs[1] = -0.5; legs[2] = legs[3] = 0.4; neckA += 0.6; headP = 0.4; tailA = 1.5; break;
    case 'roar': { const r = 0.5 + 0.5 * Math.sin(t * 2.4 + seed); neckA -= 0.35; headP = -0.45 - 0.1 * r; jw = 0.45 + 0.35 * r; pitch = -0.06; legs[0] = legs[1] = -0.12; legs[2] = legs[3] = 0.15; shake = 0.006; break; }
    case 'scream': case 'howl': { neckA = Math.max(0.05, neckA - 0.7); headP = -0.75; jw = 0.5 + 0.2 * Math.sin(t * 9); shake = 0.01; break; }
    case 'shake': shake = 0.012; neckA += 0.15; headP = 0.15; tailA = 1.2; break;
    case 'reach': neckA += 0.55; headP = 0.4; headY *= 0.3; break;
    case 'chew': neckA += 0.3; headP = 0.25; jw = 0.06 + 0.07 * (0.5 + 0.5 * Math.sin(t * 9)); break;
    case 'sit': bodyY = s.legH * 0.7 + s.bodyH * 0.5; pitch = -0.55; legs[2] = legs[3] = -1.5; knees[2] = knees[3] = 2.6; neckA -= 0.2; break;
    default: legs[0] = 0.02 * sway(t, 5, 1, seed); break;
  }
  if (jaw != null) jw = jaw;
  const tr: V3 = [shake * noise1(t * 14, seed), shake * noise1(t * 14, seed + 4), 0];
  const bs = 1 + 0.035 * br;
  const hx = [s.bodyW * 0.38, -s.bodyW * 0.38]; const legZ = [s.bodyL * 0.36, s.bodyL * 0.36, -s.bodyL * 0.36, -s.bodyL * 0.36];
  const upper = s.legH * 0.52, lower = s.legH * 0.5;
  const eyeC = s.eye || '#111014';
  const spots = useMemo(() => { if (!s.spots) return []; const q = rng(seed + 9); return Array.from({ length: 14 }, () => [q() - 0.5, q() * 0.8 - 0.2, q() > 0.5 ? 1 : -1, 0.6 + q() * 0.6]); }, [s.spots, seed]);
  return (
    <group position={[at[0] + tr[0], at[1] + tr[1], at[2]]} rotation={[0, rot, 0]} scale={scale}>
      <group position={[0, bodyY, z]} rotation={[pitch, 0, roll]}>
        {/* body */}
        <group scale={[bs, bs, 1]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} scale={[s.bodyW / s.bodyH, 1, 1]} material={M(s.c)}><cylinderGeometry args={[s.bodyH * 0.5, s.bodyH * 0.46, s.bodyL * 0.78, 7]} /></mesh>
          {[1, -1].map((k) => <mesh key={k} position={[0, 0, k * s.bodyL * 0.39]} scale={[s.bodyW * 0.5, s.bodyH * 0.5, s.bodyL * 0.16]} material={M(s.c)}><icosahedronGeometry args={[1, 0]} /></mesh>)}
          <mesh position={[0, -s.bodyH * 0.3, 0]} scale={[s.bodyW * 0.4, s.bodyH * 0.22, s.bodyL * 0.34]} material={M(s.belly)}><icosahedronGeometry args={[1, 0]} /></mesh>
          {spots.map((p, i) => <mesh key={i} position={[p[2] * s.bodyW * 0.47, p[1] * s.bodyH * 0.5, p[0] * s.bodyL * 0.7]} rotation={[0, 0, p[2] * 0.2]} material={M(s.spots!)}><boxGeometry args={[0.02, s.bodyH * 0.16 * p[3], s.bodyH * 0.2 * p[3]]} /></mesh>)}
        </group>
        {/* legs */}
        {[0, 1, 2, 3].map((i) => (
          <group key={i} position={[hx[i % 2], -s.bodyH * 0.3, legZ[i]]} rotation={[legs[i], 0, 0]}>
            <Seg len={upper} r0={s.legR * (i < 2 ? 1.25 : 1.45)} r1={s.legR} c={s.c} />
            <group position={[0, -upper, 0]} rotation={[i < 2 ? -knees[i] : knees[i], 0, 0]}>
              <Seg len={lower} r0={s.legR} r1={s.legR * 0.85} c={i < 2 ? s.c : s.c} />
              <mesh position={[0, -lower, s.legR * 0.4]} material={M(s.dark)}><boxGeometry args={[s.legR * 2.2, s.legR * 1.2, s.legR * 2.6]} /></mesh>
            </group>
          </group>
        ))}
        {/* tail */}
        <group position={[0, s.bodyH * 0.25, -s.bodyL * 0.48]} rotation={[-tailA, sway(t, 2.7, 0.35, seed + 2), 0]}>
          <mesh position={[0, 0, -s.tailL * 0.5]} rotation={[Math.PI / 2, 0, 0]} material={M(s.c)}><cylinderGeometry args={[s.legR * 0.35, s.legR * 0.55, s.tailL, 5]} /></mesh>
          {s.tuft && <mesh position={[0, 0, -s.tailL]} scale={[1, 1, 1.6]} material={M(s.mane || s.dark)}><icosahedronGeometry args={[s.legR * 0.9, 0]} /></mesh>}
        </group>
        {/* neck + head */}
        <group position={[0, s.bodyH * 0.2, s.bodyL * 0.4]} rotation={[neckA, 0, 0]}>
          <mesh position={[0, s.neckL / 2, 0]} material={M(s.c)}><cylinderGeometry args={[s.neckR * 0.75, s.neckR, s.neckL + s.neckR, 6]} /></mesh>
          {s.spots && [0.2, 0.45, 0.7].map((k, i) => <mesh key={i} position={[s.neckR * 0.8 * (i % 2 ? 1 : -1), s.neckL * k, 0]} material={M(s.spots!)}><boxGeometry args={[0.02, s.neckR * 0.9, s.neckR * 0.9]} /></mesh>)}
          {s.spots && <mesh position={[0, s.neckL * 0.5, -s.neckR * 0.8]} material={M(s.dark)}><boxGeometry args={[0.04, s.neckL * 0.9, 0.06]} /></mesh>}
          <group position={[0, s.neckL, 0]} rotation={[-neckA + Math.PI / 2 * 0 + headP, headY, sway(t, 5.1, 0.04, seed)]}>
            {s.mane && <group>
              <mesh position={[0, -s.headH * 0.1, -s.headL * 0.15]} scale={[1.25, 1.3, 0.95]} material={M(s.mane)}><icosahedronGeometry args={[s.headH * 1.05, 0]} /></mesh>
              {Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2; return <mesh key={i} position={[Math.cos(a) * s.headH * 0.95, Math.sin(a) * s.headH * 0.95 - s.headH * 0.05, -s.headL * 0.08]} rotation={[0, 0, a - Math.PI / 2]} material={M(i % 2 ? s.mane : '#5a3c26')}><coneGeometry args={[s.headH * 0.32, s.headH * 0.7, 4]} /></mesh>; })}
            </group>}
            <mesh position={[0, 0, s.headL * 0.2]} scale={[s.headW, s.headH, s.headL * 0.6]} material={M(s.c)}><icosahedronGeometry args={[0.9, 0]} /></mesh>
            {/* snout + upper jaw */}
            <mesh position={[0, -s.headH * 0.18, s.headL * 0.62]} scale={[s.headW * 0.62, s.headH * 0.42, s.snout]} material={M(s.belly)}><icosahedronGeometry args={[1, 0]} /></mesh>
            <mesh position={[0, -s.headH * 0.02, s.headL * 0.62 + s.snout * 0.85]} material={M(s.nose)}><boxGeometry args={[s.headW * 0.32, s.headH * 0.16, s.snout * 0.25]} /></mesh>
            {/* lower jaw: opens for roar, scream, chew */}
            <group position={[0, -s.headH * 0.35, s.headL * 0.4]} rotation={[jw, 0, 0]}>
              <mesh position={[0, -s.headH * 0.05, s.headL * 0.22]} scale={[s.headW * 0.5, s.headH * 0.14, s.snout * 0.95]} material={M(s.belly)}><icosahedronGeometry args={[1, 0]} /></mesh>
              {jw > 0.2 && <mesh position={[0, s.headH * 0.02, s.headL * 0.2]} scale={[s.headW * 0.42, s.headH * 0.1, s.snout * 0.8]} material={M('#4a1e1c')}><icosahedronGeometry args={[1, 0]} /></mesh>}
              {jw > 0.2 && s.mane !== undefined && [-1, 1].map((k) => <mesh key={k} position={[k * s.headW * 0.25, s.headH * 0.08, s.headL * 0.42]} material={M('#e6dcc4')}><coneGeometry args={[0.012, 0.05, 4]} /></mesh>)}
            </group>
            {jw > 0.2 && s.mane !== undefined && [-1, 1].map((k) => <mesh key={k} position={[k * s.headW * 0.25, -s.headH * 0.32, s.headL * 0.78]} rotation={[Math.PI, 0, 0]} material={M('#e6dcc4')}><coneGeometry args={[0.013, 0.06, 4]} /></mesh>)}
            {s.beard && <mesh position={[0, -s.headH * 0.55, s.headL * 0.45]} rotation={[0.3, 0, 0]} material={M(s.dark)}><coneGeometry args={[s.headW * 0.18, s.headH * 0.8, 4]} /></mesh>}
            {/* eyes (they can shut) */}
            {[-1, 1].map((k) => <group key={k} position={[k * s.headW * 0.5, s.headH * 0.22, s.headL * 0.42]}>
              <mesh material={M(eyeC, { r: 0.3 })} scale={[1, Math.max(0.12, 1 - eyesShut), 1]}><icosahedronGeometry args={[s.headH * 0.12, 0]} /></mesh>
              <mesh position={[k * 0.004, s.headH * 0.04, s.headH * 0.08]} material={G('#d8d2c4', eyesShut > 0.6 ? 0 : 0.9)}><icosahedronGeometry args={[s.headH * 0.03, 0]} /></mesh>
            </group>)}
            {/* ears */}
            {[-1, 1].map((k) => <mesh key={k} position={[k * s.headW * 0.62, s.headH * 0.62, s.headL * 0.05]} rotation={[0.2 + 0.25 * Math.max(0, Math.sin(t * 0.7 + seed * 3 + k) - 0.85) * 6, 0, k * -0.5]} material={M(s.dark)}><coneGeometry args={[s.ears * 0.55, s.ears * 1.3, 4]} /></mesh>)}
            {s.horns && [-1, 1].map((k) => <mesh key={k} position={[k * s.headW * 0.3, s.headH * 0.75, -s.headL * 0.05]} rotation={[-0.6, 0, k * 0.25]} material={M(s.horns!)}><coneGeometry args={[s.headW * 0.12, s.headH * 1.2, 4]} /></mesh>)}
            {s.ossicones && [-1, 1].map((k) => <group key={k} position={[k * s.headW * 0.3, s.headH * 0.6, -s.headL * 0.1]}><mesh position={[0, s.headH * 0.4, 0]} material={M(s.c)}><cylinderGeometry args={[0.018, 0.022, s.headH * 0.8, 5]} /></mesh><mesh position={[0, s.headH * 0.85, 0]} material={M(s.dark)}><icosahedronGeometry args={[0.03, 0]} /></mesh></group>)}
          </group>
        </group>
      </group>
    </group>
  );
};
// ---- crocodile: long, low, plated back, a slow tail sway; its eye can roll toward something and shut tight
export const Croc: React.FC<{ at?: V3; rot?: number; t: number; eye?: number; shut?: number; len?: number; seed?: number }> = ({ at = [0, 0, 0], rot = 0, t, eye = 0, shut = 0, len = 4.2, seed = 2 }) => {
  const n = 9; const c = '#46523c', d = '#2e3828', b = '#7a7a5a';
  return (
    <group position={at} rotation={[0, rot, 0]}>
      {Array.from({ length: n }, (_, i) => {
        const k = i / (n - 1); const w = (k < 0.35 ? lerp(0.22, 0.42, k / 0.35) : lerp(0.42, 0.06, (k - 0.35) / 0.65)); const z = len * (0.38 - k);
        const sw = k > 0.4 ? sway(t, 5.5, 0.12 * (k - 0.4), seed) : 0;
        return <group key={i} position={[sw * len * 0.5, 0.16, z]}>
          <mesh scale={[w, 0.16, len / n * 0.75]} material={M(c)}><icosahedronGeometry args={[1, 0]} /></mesh>
          {i > 1 && [-1, 1].map((s) => <mesh key={s} position={[s * w * 0.4, 0.13, 0]} material={M(d)}><coneGeometry args={[0.04, 0.08, 4]} /></mesh>)}
          <mesh position={[0, -0.06, 0]} scale={[w * 0.9, 0.08, len / n * 0.7]} material={M(b)}><icosahedronGeometry args={[1, 0]} /></mesh>
        </group>;
      })}
      {/* head + snout + teeth line */}
      <group position={[0, 0.17, len * 0.38 + 0.25]}>
        <mesh scale={[0.28, 0.13, 0.34]} material={M(c)}><icosahedronGeometry args={[1, 0]} /></mesh>
        <mesh position={[0, -0.03, 0.5]} scale={[0.15, 0.07, 0.42]} material={M(c)}><icosahedronGeometry args={[1, 0]} /></mesh>
        {Array.from({ length: 6 }, (_, i) => [-1, 1].map((s) => <mesh key={i + '' + s} position={[s * 0.13, -0.07, 0.2 + i * 0.1]} rotation={[Math.PI, 0, 0]} material={M('#d8d0b4')}><coneGeometry args={[0.012, 0.04, 3]} /></mesh>))}
        {[-1, 1].map((s) => <group key={s} position={[s * 0.15, 0.1, 0.05]}>
          <mesh material={M(d)}><icosahedronGeometry args={[0.06, 0]} /></mesh>
          <mesh position={[s * 0.02 + eye * 0.02, 0.01, 0.04]} scale={[1, Math.max(0.08, 1 - shut), 1]} material={M('#c8a830', { e: '#6a5410', ei: 0.6 })}><icosahedronGeometry args={[0.032, 0]} /></mesh>
          <mesh position={[s * 0.02 + eye * 0.03, 0.01, 0.065]} scale={[0.35, Math.max(0.08, 1 - shut), 1]} material={M('#0a0a0a')}><icosahedronGeometry args={[0.025, 0]} /></mesh>
          {shut > 0.05 && <mesh position={[0, 0.03 - 0.025 * shut, 0.03]} scale={[1, shut, 1]} material={M(c)}><icosahedronGeometry args={[0.05, 0]} /></mesh>}
        </group>)}
      </group>
      {[[0.3, 1], [0.3, -1], [-0.9, 1], [-0.9, -1]].map(([z, s], i) => <group key={i} position={[s * 0.36, 0.1, len * z * 0.5]} rotation={[0, 0, s * 1.1]}>
        <mesh position={[0, -0.12, 0]} material={M(c)}><cylinderGeometry args={[0.04, 0.05, 0.25, 5]} /></mesh>
        <mesh position={[0, -0.25, 0.04]} material={M(d)}><boxGeometry args={[0.1, 0.03, 0.12]} /></mesh>
      </group>)}
    </group>
  );
};
// ---- snake: a coiled tube that slowly breathes and lifts its head
export const Snake: React.FC<{ at?: V3; t: number; c?: string; band?: string; r?: number; seed?: number }> = ({ at = [0, 0, 0], t, c = '#6a6a3a', band = '#3a3a22', r = 0.035, seed = 1 }) => {
  const geo = useMemo(() => { const pts: THREE.Vector3[] = []; for (let i = 0; i <= 60; i++) { const a = i * 0.32; const rr = 0.22 - i * 0.0022; pts.push(new THREE.Vector3(Math.cos(a) * rr, 0.035 + i * 0.0028, Math.sin(a) * rr)); } return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 90, r, 5, false); }, [r]);
  const lift = 0.12 + 0.05 * Math.sin(t * 0.8 + seed);
  return (
    <group position={at}>
      <mesh geometry={geo} material={M(c)} scale={[1, 1 + 0.02 * Math.sin(t * 1.4 + seed), 1]} />
      <group position={[0.05, 0.2 + lift, 0.05]} rotation={[sway(t, 4, 0.2, seed), sway(t, 5, 0.6, seed), 0]}>
        <mesh position={[0, -lift / 2, 0]} material={M(c)}><cylinderGeometry args={[r * 0.9, r, lift, 5]} /></mesh>
        <mesh position={[0, 0.01, 0.03]} scale={[1, 0.6, 1.5]} material={M(band)}><icosahedronGeometry args={[r * 1.3, 0]} /></mesh>
        {[-1, 1].map((k) => <mesh key={k} position={[k * r * 0.8, 0.02, 0.05]} material={M('#d8b030', { e: '#4a3a08', ei: 1 })}><icosahedronGeometry args={[r * 0.3, 0]} /></mesh>)}
      </group>
    </group>
  );
};
// ---- gorilla: heavy, knuckle-walking body; laughs back at nobody, beats chest, or screams
export const Gorilla: React.FC<{ at?: V3; rot?: number; t: number; pose?: 'sit' | 'knuckle' | 'scream'; seed?: number }> = ({ at = [0, 0, 0], rot = 0, t, pose = 'sit', seed = 4 }) => {
  const c = '#2a2a2c', f = '#4a4440'; const br = 1 + 0.04 * Math.sin(t * 1.9 + seed); const scr = pose === 'scream';
  const sit = pose === 'sit';
  return (
    <group position={at} rotation={[0, rot, 0]}>
      <group position={[0, sit ? 0.55 : 0.85, 0]} rotation={[sit ? -0.1 : 0.55, sway(t, 7, 0.1, seed), 0]}>
        <mesh scale={[0.5 * br, 0.62, 0.42 * br]} material={M(c)}><icosahedronGeometry args={[1, 1]} /></mesh>
        <mesh position={[0, 0.15, 0.3]} scale={[0.3, 0.3, 0.12]} material={M(f)}><icosahedronGeometry args={[1, 0]} /></mesh>
        <group position={[0, 0.72, 0.12]} rotation={[scr ? -0.5 : sit ? 0.1 : -0.4, sway(t, 5, 0.3, seed + 1), 0]}>
          <mesh scale={[0.24, 0.27, 0.24]} material={M(c)}><icosahedronGeometry args={[1, 0]} /></mesh>
          <mesh position={[0, -0.04, 0.17]} scale={[0.17, 0.15, 0.1]} material={M(f)}><icosahedronGeometry args={[1, 0]} /></mesh>
          <mesh position={[0, 0.1, 0.18]} scale={[0.2, 0.05, 0.06]} material={M('#1a1a1c')}><boxGeometry args={[1, 1, 1]} /></mesh>
          {[-1, 1].map((k) => <mesh key={k} position={[k * 0.07, 0.05, 0.22]} material={M('#120c0a')}><icosahedronGeometry args={[0.022, 0]} /></mesh>)}
          <mesh position={[0, -0.12, 0.2]} scale={[0.1, scr ? 0.09 : 0.02, 0.05]} material={M('#3a1a18')}><icosahedronGeometry args={[1, 0]} /></mesh>
        </group>
        {[-1, 1].map((k) => <group key={k} position={[k * 0.48, 0.38, 0.05]} rotation={[scr ? -2.2 + 0.3 * Math.sin(t * 6 + k) : sit ? 0.4 : 0.1, 0, k * (scr ? 0.4 : 0.15)]}>
          <mesh position={[0, -0.4, 0]} material={M(c)}><cylinderGeometry args={[0.1, 0.13, 0.8, 6]} /></mesh>
          <mesh position={[0, -0.82, 0.03]} scale={[0.12, 0.1, 0.14]} material={M(f)}><icosahedronGeometry args={[1, 0]} /></mesh>
        </group>)}
      </group>
      {[-1, 1].map((k) => <group key={k} position={[k * 0.22, sit ? 0.3 : 0.5, sit ? 0.25 : -0.1]} rotation={[sit ? -1.4 : 0.1, 0, 0]}>
        <mesh position={[0, -0.22, 0]} material={M(c)}><cylinderGeometry args={[0.1, 0.12, 0.44, 6]} /></mesh>
      </group>)}
    </group>
  );
};
// ---- bat hanging from the ceiling: wings open a little and breathe, or wrap fully over the face (wrap = 1)
export const Bat: React.FC<{ at: V3; t: number; wrap?: number; s?: number; seed?: number }> = ({ at, t, wrap = 0, s = 1, seed = 1 }) => {
  const op = (1 - wrap) * (0.35 + 0.15 * Math.sin(t * 1.3 + seed));
  return (
    <group position={at} scale={s} rotation={[0, seed, sway(t, 4, 0.08, seed)]}>
      <mesh position={[0, 0.02, 0]} material={M('#2a2422')}><cylinderGeometry args={[0.004, 0.004, 0.04, 3]} /></mesh>
      <mesh position={[0, -0.07, 0]} scale={[0.05, 0.09, 0.045]} material={M('#3a302c')}><icosahedronGeometry args={[1, 0]} /></mesh>
      <mesh position={[0, -0.17, 0.01]} scale={[0.04, 0.04, 0.04]} material={M('#3a302c')}><icosahedronGeometry args={[1, 0]} /></mesh>
      {[-1, 1].map((k) => <mesh key={k} position={[k * 0.04, -0.2, 0]} rotation={[0, 0, k * 0.4]} material={M('#3a302c')}><coneGeometry args={[0.012, 0.035, 3]} /></mesh>)}
      {[-1, 1].map((k) => <group key={k} position={[k * 0.03, -0.02, 0]} rotation={[0, k * (op + wrap * 1.2), 0]}>
        <mesh position={[k * 0.06, -0.1, 0.02 * wrap]} rotation={[0, 0, k * 0.1]} material={M('#241e1c', { side: 'double' })}><boxGeometry args={[0.12, 0.2, 0.006]} /></mesh>
      </group>)}
    </group>
  );
};
// ---- a flock of birds bursting up from the trees (flap = smooth wing beat)
export const Birds: React.FC<{ t: number; n?: number; at?: V3; spread?: number; rise?: number; seed?: number; c?: string }> = ({ t, n = 14, at = [0, 3, -8], spread = 6, rise = 1.4, seed = 5, c = '#18161a' }) => {
  const q = rng(seed); const B = Array.from({ length: n }, () => [q() - 0.5, q(), q() - 0.5, q()]);
  return <group position={at}>{B.map((b, i) => {
    const k = t * (0.6 + b[3] * 0.6); const wing = 0.7 * Math.sin(t * 11 + i);
    return <group key={i} position={[b[0] * spread + k * (b[0] > 0 ? 1 : -1) * 1.2, b[1] * 2 + k * rise, b[2] * spread * 0.6 - k * 0.8]}>
      {[-1, 1].map((s) => <mesh key={s} position={[s * 0.09, 0, 0]} rotation={[0, 0, s * wing]} material={M(c, { side: 'double' })}><boxGeometry args={[0.18, 0.01, 0.07]} /></mesh>)}
      <mesh material={M(c)}><icosahedronGeometry args={[0.04, 0]} /></mesh>
    </group>;
  })}</group>;
};
// ---- parrot on a perch: muted green, quiet (beak shut) or squawking
export const Parrot: React.FC<{ at: V3; t: number; c?: string; loud?: boolean; seed?: number }> = ({ at, t, c = '#4e6a42', loud = false, seed = 2 }) => (
  <group position={at} rotation={[0, sway(t, 5, 0.5, seed), 0]}>
    <mesh position={[0, 0.12, 0]} scale={[0.07, 0.13, 0.07]} material={M(c)}><icosahedronGeometry args={[1, 0]} /></mesh>
    <mesh position={[0, 0.27, 0.01]} material={M(c)}><icosahedronGeometry args={[0.055, 0]} /></mesh>
    <mesh position={[0, 0.25, 0.06]} rotation={[loud ? 1.2 : 1.7, 0, 0]} material={M('#c8b890')}><coneGeometry args={[0.022, 0.06, 4]} /></mesh>
    <mesh position={[0, -0.02, -0.07]} rotation={[0.5, 0, 0]} material={M('#3e5a8a')}><boxGeometry args={[0.05, 0.16, 0.01]} /></mesh>
  </group>
);
export const _A = { clamp, ss };
