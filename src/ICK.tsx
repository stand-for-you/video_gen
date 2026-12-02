import React, { useMemo } from 'react';
import * as THREE from 'three';
import { Set3, SetP } from './Stage3';
import { CamSpec } from './k3/Cam';
import { V3, M, G, PAL, rng, ss, ss2, sway, noise1, flick, lerp } from './k3/core';
import { Night, Ground, Grass, Mist, Flakes, Halo } from './k3/World';
import { Forest, DeadTree, Bush, Rock, Fence } from './k3/Nature';
import { Window, Door, Cobbles } from './k3/Build';
import { Room, BrickWall, PlankWall, Floor, Bed, Table, Chair, Shelf, Rug } from './k3/Interior';
import { Person, P3, mix } from './k3/Person';
import { C3, CPose, cRig } from './k3/Creature';
import { introCam, introPose, CreatureLight, IntroBeat, flashK } from './k3/Intro';
import { Ink } from './k3/InkLine';
import { CAST3, CREAT3 } from './Cast3D';

// =============================================================================================================
//  KIT o — "Ickbarr Bigelsteine" (Stitched Patchwork, engine v0.5, 3D).
//  Differs from recent kits n (frost-lilac / phone), m (chapel stone / card), l (sepia / hoop), l2 (blue / file):
//    Setting: early-2000s to modern suburban bedroom, kitchen sewing corner, chartreuse forest, concrete garage, apartment.
//    Palette: damp moss-slate & sewing linen + ONE red accent (red sewing thread / pincushion / car taillight).
//    Camera habit: 'arc' (smooth curved orbital push).
//    Title card: tailor's stitched linen pattern card with red needle & thread.
// =============================================================================================================

export const KIT = {
  night: '#182425',      // midnight moss-slate (never pure black)
  fog: '#243532',        // damp moss fog
  wall: '#6e766b',       // muted moss-grey bedroom/apartment wall
  wall2: '#4d574e',      // darker sage/slate partner
  warm: '#d49a58',       // dim nightlight / sodium amber
  cold: '#87b89c',       // eerie moss-moonlight
  red: '#c62828',        // THE ONE RED ACCENT: red thread, pincushion, taillight
  greenFog: '#233b19',   // nightmare forest fog
  chartreuse: '#9ad63c', // sickly green lightning
};

// ---- PERMANENT CAST SPREADS (Policy 1A: face/hair/body/height fixed; only clothes change per story phase)
export const BOY: P3 = { ...CAST3.matthew, name: 'Boy (6)', top: 'shirt', topC: '#495a66', inner: '#cfd6d2', bottom: 'trousers', botC: '#34414a', shoeC: '#b8b4a8' };
export const BOY_DAY: P3 = { ...CAST3.matthew, name: 'Boy (6)', top: 'hoodie', topC: '#526458', bottom: 'jeans', botC: '#343c44', shoeC: '#2a2420', acc: ['satchel'], accC: '#6e5238' };
export const TEEN: P3 = { ...CAST3.sam, name: 'Teen', top: 'hoodie', topC: '#3d4c43', bottom: 'jeans', botC: '#293135' };
export const ADULT: P3 = { ...CAST3.noah, name: 'Narrator', top: 'coat', topC: '#2d3735', inner: '#aeb8b2', bottom: 'trousers', botC: '#24292a', acc: [] };
export const ADULT_HOME: P3 = { ...CAST3.noah, name: 'Narrator', top: 'shirt', topC: '#44524c', inner: '#c8d0ca', bottom: 'trousers', botC: '#2b3032', acc: [] };
export const MOM: P3 = { ...CAST3.mira, name: 'Mom', top: 'cardigan', topC: '#5d6658', inner: '#dfd8c8', bottom: 'skirtLong', botC: '#353a32' };
export const DAD: P3 = { ...CAST3.tom, name: 'Dad', top: 'workshirt', topC: '#4a524c', bottom: 'trousers', botC: '#2f3330' };
export const SIS: P3 = { ...CAST3.lily, name: 'Sister', top: 'shift', topC: '#7b6b78', bottom: 'dressKnee', botC: '#7b6b78' };
export const BRO: P3 = { ...CAST3.erik, name: 'Brother', top: 'shirt', topC: '#3b6e44', bottom: 'trousers', botC: '#323834' };
export const MAN: P3 = { ...CAST3.elias, name: 'Stranger', top: 'coat', topC: '#383a3e', inner: '#b8b4aa', bottom: 'trousers', botC: '#26282c', acc: [] };

// ---- SLEEP OFFSET HELPER: Bed mattress top is at y=0.53; Person hipY rotates rx=-PI/2 around hip.
// Putting sleepY(s) places the sleeper cleanly ON TOP of the mattress instead of floating in mid-air!
export const sleepY = (s: P3) => {
  const h = s.h ?? (s.kid ? 1.22 : s.sex === 'f' ? 1.66 : 1.78);
  const hipY = h * (s.kid ? 0.44 : 0.5);
  return 0.56 - hipY - 0.12;
};

// ---- THE CREATURE: Ickbarr Bigelsteine (Policy 2D: built from every detail in the story)
// "stitched together Frankenstein gremlin", "big white button eyes", "floppy cat ears",
// "arms and legs made from sister's black and white striped socks",
// "half of his face green from brother's tall football sock", "bulbous head",
// "piece of white fabric sewed in a zigzag pattern to shape a wide grin of sharp teeth",
// grows warm, lifelike, glistening razor teeth, clings to ceiling corner.
export const ICK_SPEC: C3 = {
  ...CREAT3.monster,
  id: 'ickbarr',
  name: 'ICKBARR BIGELSTEINE',
  skin: '#8c8476',     // stitched patchwork sock cloth
  height: 1.98,        // tall stretched uncanny sock creature when upright on bed / ceiling
  hunch: 0.34,
  armL: 1.16,
  fingerL: 1.05,
  legL: 1.06,
  thin: 1.04,
  eyes: 'glow',
  glowC: '#f2ede0',    // big white button eyes
  mouth: 'teeth',
  teeth: 16,
  veins: false,
  ribs: false,
  claws: '#dad4c6',
  dress: 'bare',
};

const StripedLimbSeg: React.FC<{ len: number; r0: number; r1: number; n?: number; stripes?: number; cA?: string; cB?: string }> =
  ({ len, r0, r1, n = 8, stripes = 4, cA = '#1c1d22', cB = '#dcd6c6' }) => (
    <group>
      {Array.from({ length: stripes }, (_, i) => {
        const y0 = -((i + 0.5) * len) / stripes;
        const t0 = i / stripes, t1 = (i + 1) / stripes;
        const ra = lerp(r0, r1, t0), rb = lerp(r0, r1, t1);
        return <mesh key={i} position={[0, y0, 0]} material={M(i % 2 === 0 ? cA : cB)}><cylinderGeometry args={[ra, rb, len / stripes + 0.003, n]} /></mesh>;
      })}
      <mesh position={[0, -len, 0]} material={M(stripes % 2 === 0 ? cA : cB)} scale={r1 * 1.15}><icosahedronGeometry args={[1, 0]} /></mesh>
    </group>
  );

const SockHand: React.FC<{ R: number; curl: number; t: number; seed: number; side: 1 | -1; doll?: boolean; claws?: string }> =
  ({ R, curl, t, seed, side, doll = false, claws = '#dad4c6' }) => {
    if (doll) {
      return (
        <group>
          <mesh position={[0, -R * 1.4, 0]} scale={[R * 1.45, R * 1.8, R * 0.85]} material={M('#dcd6c6')}><icosahedronGeometry args={[1, 1]} /></mesh>
          <mesh position={[side * R * 1.15, -R * 0.9, R * 0.25]} rotation={[0.2, 0, side * 0.65]} scale={[R * 0.65, R * 0.95, R * 0.55]} material={M('#1c1d22')}><icosahedronGeometry args={[1, 0]} /></mesh>
        </group>
      );
    }
    const fl = R * 7.8;
    return (
      <group>
        <mesh position={[0, -R * 1.25, 0]} scale={[1, 1, 0.5]} material={M('#222329')}><boxGeometry args={[R * 2.8, R * 2.5, R * 1.5]} /></mesh>
        {[-1.5, -0.5, 0.5, 1.5].map((k, i) => {
          const c = curl + sway(t, 1.4 + i * 0.25, 0.14, seed + i);
          const l = fl * (1 - Math.abs(k) * 0.08);
          return (
            <group key={i} position={[k * R * 0.72, -R * 2.3, 0]} rotation={[-c * 0.7, 0, k * 0.06]}>
              <mesh position={[0, -l * 0.32, 0]} material={M(i % 2 ? '#dcd6c6' : '#2a2b32')}><cylinderGeometry args={[R * 0.34, R * 0.42, l * 0.64, 5]} /></mesh>
              <group position={[0, -l * 0.64, 0]} rotation={[-c * 0.85, 0, 0]}>
                <mesh position={[0, -l * 0.2, 0]} material={M('#8d8476')}><cylinderGeometry args={[R * 0.26, R * 0.34, l * 0.4, 5]} /></mesh>
                <mesh position={[0, -l * 0.46, R * 0.14]} rotation={[0.28, 0, 0]} material={M(claws, { r: 0.35 })}><coneGeometry args={[R * 0.28, l * 0.22, 4]} /></mesh>
              </group>
            </group>
          );
        })}
        <group position={[side * R * 1.3, -R * 1.0, R * 0.35]} rotation={[0.3, 0, side * 0.75]}>
          <mesh position={[0, -fl * 0.28, 0]} material={M('#2a2b32')}><cylinderGeometry args={[R * 0.32, R * 0.4, fl * 0.56, 5]} /></mesh>
        </group>
      </group>
    );
  };

const IckHead: React.FC<{ hr: number; jaw: number; t: number; elder?: boolean; doll?: boolean }> =
  ({ hr, jaw, t, elder = false, doll = false }) => {
    const earSway = sway(t, 3.8, 0.07, 5);
    const toothCount = elder ? 16 : 12;
    const buttonGlow = elder ? '#f6f2e4' : '#e6dfd0';
    return (
      <group>
        {/* Bulbous stitched sock head: left/center grey-tan patchwork */}
        <mesh position={[0, hr * 0.14, -hr * 0.04]} scale={[hr * 1.12, hr * 1.16, hr * 1.02]} material={M('#8d8476')}><icosahedronGeometry args={[1, 1]} /></mesh>
        {/* Right-half face patch: green knit from brother's tall football sock (kept flush behind eyes) */}
        <mesh position={[hr * 0.34, hr * 0.16, -hr * 0.01]} scale={[hr * 0.84, hr * 1.08, hr * 0.94]} material={M('#3b6e44')}><icosahedronGeometry args={[1, 1]} /></mesh>
        {/* Football sock athletic stripes on the green cheek/temple */}
        {[-0.08, 0.12].map((dy, i) => (
          <mesh key={i} position={[hr * 0.82, hr * (0.45 + dy), hr * 0.08]} rotation={[0, 0.4, -0.35]} material={M('#c8d0bc')}><boxGeometry args={[hr * 0.36, hr * 0.08, hr * 0.45]} /></mesh>
        ))}
        {/* Center seam stitch ticks down forehead and nose bridge */}
        {[-0.1, 0.15, 0.4, 0.65, 0.9].map((yy, i) => (
          <mesh key={i} position={[0, hr * yy, hr * 1.01 - Math.abs(yy - 0.3) * hr * 0.22]} rotation={[0, 0, i % 2 ? 0.32 : -0.32]} material={M('#181414')} userData={{ noInk: true }}>
            <boxGeometry args={[hr * 0.18, hr * 0.038, hr * 0.04]} />
          </mesh>
        ))}
        {/* Floppy cat ears on top of the bulbous head */}
        {[-1, 1].map((k) => (
          <group key={k} position={[k * hr * 0.66, hr * 0.96, -hr * 0.05]} rotation={[0.15 + earSway * k, 0, -k * (0.58 + earSway)]}>
            <mesh position={[0, hr * 0.34, 0]} material={M(k > 0 ? '#3b6e44' : '#7b7367')}><coneGeometry args={[hr * 0.34, hr * 0.76, 4]} /></mesh>
            <mesh position={[0, hr * 0.62, hr * 0.08]} rotation={[0.65, 0, 0]} material={M(k > 0 ? '#2e5836' : '#686055')}><coneGeometry args={[hr * 0.2, hr * 0.32, 4]} /></mesh>
          </group>
        ))}
        {/* Big white button eyes with cross thread stitches (proud on front of face so both buttons always read!) */}
        {[-1, 1].map((k) => (
          <group key={k} position={[k * hr * 0.42, hr * 0.22, hr * 1.0]} rotation={[Math.PI / 2 - 0.08, 0, k * 0.14]}>
            <mesh material={M('#1c1816')}><cylinderGeometry args={[hr * 0.32, hr * 0.32, hr * 0.07, 10]} /></mesh>
            <mesh position={[0, hr * 0.03, 0]} material={M(buttonGlow, { e: '#e2dac8', ei: elder ? 0.48 : 0.24, r: 0.42 })}><cylinderGeometry args={[hr * 0.28, hr * 0.28, hr * 0.06, 10]} /></mesh>
            {/* Dark X thread stitch in button center */}
            <mesh position={[0, hr * 0.066, 0]} rotation={[0, 0.78, 0]} material={G('#141010')} userData={{ noInk: true }}><boxGeometry args={[hr * 0.22, hr * 0.026, hr * 0.04]} /></mesh>
            <mesh position={[0, hr * 0.066, 0]} rotation={[0, -0.78, 0]} material={G('#141010')} userData={{ noInk: true }}><boxGeometry args={[hr * 0.22, hr * 0.026, hr * 0.04]} /></mesh>
          </group>
        ))}
        {/* White fabric stitched mouth patch with zigzag sewing pattern and sharp glistening teeth */}
        <group position={[0, -hr * 0.44, hr * 0.9]}>
          {/* White mouth fabric backing */}
          <mesh position={[0, 0, -hr * 0.04]} scale={[1.1, 1 + jaw * 1.4, 1]} material={M('#dfd8c8')}><boxGeometry args={[hr * 1.24, hr * 0.46, hr * 0.14]} /></mesh>
          {/* Dark cavity inside open grin */}
          <mesh position={[0, 0, hr * 0.04]} scale={[1, 1 + jaw * 2.2, 1]} material={G('#0c0506')}><boxGeometry args={[hr * 1.05, hr * 0.16, hr * 0.08]} /></mesh>
          {/* Zigzag stitch bars around the grin */}
          {Array.from({ length: 7 }, (_, i) => {
            const x = (i - 3) * hr * 0.165;
            return <mesh key={i} position={[x, (i % 2 ? 1 : -1) * hr * (0.2 + jaw * 0.15), hr * 0.06]} rotation={[0, 0, i % 2 ? 0.55 : -0.55]} material={M('#181313')} userData={{ noInk: true }}><boxGeometry args={[hr * 0.22, hr * 0.032, hr * 0.04]} /></mesh>;
          })}
          {/* Sharp glistening razor teeth */}
          {Array.from({ length: toothCount }, (_, i) => {
            const half = toothCount / 2;
            const k2 = i % half;
            const row = i < half ? 1 : -1;
            const x = (k2 - (half - 1) / 2) * (hr * (1.02 / half));
            const th = hr * (elder ? 0.22 : 0.16);
            return (
              <mesh key={'t' + i} position={[x, row * hr * (0.04 + jaw * 0.16), hr * 0.09 - Math.abs(x) * 0.2]}
                rotation={[row > 0 ? Math.PI : 0, 0, 0]}
                material={M(elder ? '#f4f0e0' : '#e6dfd0', { r: elder ? 0.18 : 0.5, m: elder ? 0.18 : 0.0 })}
                userData={{ noInk: true }}>
                <coneGeometry args={[hr * (doll ? 0.055 : 0.048), th, 4]} />
              </mesh>
            );
          })}
        </group>
      </group>
    );
  };

export type IckP = {
  at?: V3; rot?: number; rx?: number; rz?: number; t: number; pose?: CPose; pose2?: CPose; at2?: number; blend?: number;
  seed?: number; speed?: number; travel?: boolean; p?: number; look?: [number, number]; jaw?: number;
  scale?: number; form?: 'doll' | 'awakened' | 'elder'; ceiling?: boolean; ink?: number;
};

export const Ickbarr: React.FC<IckP> = ({
  at = [0, 0, 0], rot = 0, rx = 0, rz = 0, t, pose = 'stand', pose2, at2 = 1, blend = 0.7,
  seed = 3, speed, travel, p, look, jaw, scale = 1, form = 'awakened', ceiling = false, ink,
}) => {
  const doll = form === 'doll';
  const elder = form === 'elder';
  const c: C3 = useMemo(() => ({
    ...ICK_SPEC,
    height: doll ? 0.56 : elder ? 2.04 : 1.92,
    hunch: doll ? 0.12 : 0.36,
    thin: doll ? 1.55 : 1.04,
  }), [doll, elder]);

  let R = cRig(pose, t, c, { speed, seed, travel, p });
  if (pose2) {
    const B = cRig(pose2, t, c, { speed, seed, travel, p });
    const k = ss((t - at2) / blend);
    const o: any = {};
    for (const key in R) o[key] = lerp((R as any)[key], (B as any)[key], k);
    R = o;
  }
  if (look) { R.hdY += look[0]; R.hdX += look[1]; }
  if (jaw != null) R.jaw = jaw;
  if (ceiling) {
    R.spX = 1.05; R.nk = 0.85; R.hdX = -1.25; R.hpLf = 1.45; R.hpRf = 1.45; R.knL = 2.05; R.knR = 2.05;
    R.shLf = 1.55; R.shRf = 1.55; R.shLo = 0.45; R.shRo = 0.45; R.elL = 0.35; R.elR = 0.35;
    R.jaw = Math.max(R.jaw, 0.28 + 0.12 * Math.sin(t * 2.1));
  }

  const H = c.height;
  const hipY = H * 0.44;
  const thigh = hipY * 0.5, shin = hipY * 0.48;
  const torso = H * 0.28, neck = H * 0.055;
  const hr = H * (doll ? 0.145 : 0.088);
  const lr = H * (doll ? 0.036 : 0.015) * c.thin;
  const shW = H * (doll ? 0.125 : 0.092);
  const uA = H * 0.19, lA = H * 0.18;
  const br = 1 + 0.045 * R.breath;
  const inkW = ink ?? (doll ? 2.6 : 4.2);

  const Leg = (k: 1 | -1) => (
    <group position={[k * H * (doll ? 0.065 : 0.042), 0, 0]} rotation={[-(k > 0 ? R.hpLf : R.hpRf), 0, k * 0.05]}>
      <StripedLimbSeg len={thigh} r0={lr * 1.45} r1={lr * 1.18} stripes={3} />
      <group position={[0, -thigh, 0]} rotation={[k > 0 ? R.knL : R.knR, 0, 0]}>
        <StripedLimbSeg len={shin} r0={lr * 1.2} r1={lr * 0.92} stripes={3} />
        <group position={[0, -shin, 0]} rotation={[-(k > 0 ? R.knL : R.knR) * 0.35, 0, 0]}>
          <mesh position={[0, -lr * 0.9, H * 0.038]} material={M('#1c1d22')}><boxGeometry args={[lr * 2.7, lr * 1.8, H * 0.11]} /></mesh>
          <mesh position={[0, -lr * 0.85, H * 0.095]} scale={[lr * 1.35, lr * 0.9, lr * 1.1]} material={M('#dcd6c6')}><icosahedronGeometry args={[1, 0]} /></mesh>
        </group>
      </group>
    </group>
  );

  const Arm = (k: 1 | -1) => {
    const f = k > 0 ? R.shLf : R.shRf, o = k > 0 ? R.shLo : R.shRo, el = k > 0 ? R.elL : R.elR, cu = k > 0 ? R.curlL : R.curlR;
    return (
      <group position={[k * shW, torso - lr, 0]} rotation={[-f, 0, k * o]}>
        <StripedLimbSeg len={uA} r0={lr * 1.35} r1={lr * 1.05} stripes={3} />
        <group position={[0, -uA, 0]} rotation={[-el, 0, 0]}>
          <StripedLimbSeg len={lA} r0={lr * 1.08} r1={lr * 0.86} stripes={3} />
          <group position={[0, -lA, 0]}>
            <SockHand R={lr * 1.02} curl={cu} t={t} seed={seed + k} side={k} doll={doll} />
          </group>
        </group>
      </group>
    );
  };

  const fig = (
    <group position={at} rotation={[rx, rot, rz]} scale={scale}>
      <group position={[0, hipY + R.y, R.z]}>
        {/* Patchwork sock torso + hip bulge */}
        <mesh material={M('#58544c')}><cylinderGeometry args={[H * 0.06, H * 0.078, H * 0.07, 7]} /></mesh>
        {Leg(1)}{Leg(-1)}
        <group rotation={[R.spX, 0, R.spZ]}>
          <group scale={[br, 1, br]}>
            <mesh position={[0, torso * 0.5, 0]} scale={[1, 1, 0.72]} material={M('#6c665c')}><cylinderGeometry args={[shW * 0.98, H * 0.065, torso, 8]} /></mesh>
            {/* Mismatched stitched fabric patches on chest */}
            <mesh position={[-shW * 0.25, torso * 0.56, shW * 0.52]} rotation={[0, 0, 0.14]} material={M('#3b6e44')}><boxGeometry args={[shW * 0.72, torso * 0.44, 0.03]} /></mesh>
            <mesh position={[shW * 0.3, torso * 0.32, shW * 0.5]} rotation={[0, 0, -0.18]} material={M('#8d8476')}><boxGeometry args={[shW * 0.62, torso * 0.36, 0.028]} /></mesh>
            {/* Red stitched thread accent across chest patch */}
            {[-0.12, 0.04, 0.2].map((dy, i) => (
              <mesh key={i} position={[0, torso * (0.48 + dy), shW * 0.55]} rotation={[0, 0, i % 2 ? 0.35 : -0.35]} material={M(KIT.red)} userData={{ noInk: true }}><boxGeometry args={[shW * 0.28, H * 0.008, 0.015]} /></mesh>
            ))}
            <mesh position={[0, torso, 0]} scale={[1, 0.42, 0.72]} material={M('#6c665c')}><icosahedronGeometry args={[shW, 0]} /></mesh>
          </group>
          {Arm(1)}{Arm(-1)}
          <group position={[0, torso, 0]} rotation={[R.nk, 0, 0]}>
            <mesh position={[0, neck / 2, 0]} material={M('#7c7568')}><cylinderGeometry args={[lr * 1.25, lr * 1.65, neck, 6]} /></mesh>
            <group position={[0, neck + hr * 0.8, hr * 0.14]} rotation={[R.hdX + R.nk * -0.2, R.hdY, R.hdZ]}>
              <IckHead hr={hr} jaw={R.jaw} t={t} elder={elder} doll={doll} />
            </group>
          </group>
        </group>
      </group>
    </group>
  );

  return inkW > 0 ? <Ink px={inkW} minR={(doll ? 0.02 : 0.04) * scale}>{fig}</Ink> : fig;
};

// ---- ICKBARR MONSTER INTRO (uses exact introPose / CreatureLight / introCam from src/k3/Intro.tsx!)
export const IckbarrIntro: React.FC<{ beat: IntroBeat; t: number; len?: number; at?: V3; rot?: number; seed?: number; light?: number }> =
  ({ beat, t, len = 4, at = [0, 0, 0], rot = 0, seed = 9, light = 1 }) => {
    const ip = introPose(beat, t, len, { seed });
    const reveal = beat === 'dark' ? 0.22 : beat === 'wrong' ? 0.38 : beat === 'loom' ? 0.5 + 0.5 * ss(t / Math.max(0.6, len)) : 1;
    return (
      <group>
        <Ickbarr at={at} rot={rot} t={t} pose={ip.pose} pose2={ip.pose2} at2={ip.at2} blend={ip.blend} p={ip.p} jaw={ip.jaw} look={ip.look} seed={seed} form="awakened" />
        {light > 0 && <CreatureLight at={at} h={ICK_SPEC.height} keyL={3.4 * reveal * light} fillL={1.9 * (0.5 + 0.5 * reveal) * light} c={KIT.cold} c2="#4d6b58" />}
      </group>
    );
  };

// ---- STORY PROPS (low-poly, flat-shaded, detailed)
export const NightLight: React.FC<{ at: V3; on?: number; t: number }> = ({ at, on = 1, t }) => {
  const k = flick(t, 4, 0.08) * on;
  return (
    <group position={at}>
      <mesh material={M('#d6cfc0')}><boxGeometry args={[0.1, 0.14, 0.05]} /></mesh>
      <mesh position={[0, 0.04, 0.04]} material={on > 0 ? G('#ffc878', 0.95) : M('#2a2a2a')}><icosahedronGeometry args={[0.045, 0]} /></mesh>
      {on > 0 && <>
        <pointLight position={[0, 0.05, 0.25]} intensity={2.4 * k} distance={5.5} decay={1.6} color={KIT.warm} />
        <Halo at={[0, 0.05, 0.08]} r={0.42} c={KIT.warm} o={0.22 * on} t={t} />
      </>}
    </group>
  );
};

export const SewingMachine: React.FC<{ at: V3; rot?: number }> = ({ at, rot = 0 }) => (
  <group position={at} rotation={[0, rot, 0]}>
    <mesh position={[0, 0.03, 0]} material={M('#2a2c2e')}><boxGeometry args={[0.42, 0.05, 0.22]} /></mesh>
    <mesh position={[0.14, 0.14, 0]} material={M('#3d5248', { m: 0.3, r: 0.5 })}><boxGeometry args={[0.12, 0.2, 0.14]} /></mesh>
    <mesh position={[0.0, 0.22, 0]} material={M('#3d5248', { m: 0.3, r: 0.5 })}><boxGeometry args={[0.34, 0.08, 0.12]} /></mesh>
    <mesh position={[-0.14, 0.15, 0]} material={M('#b8bec2', { m: 0.6 })}><cylinderGeometry args={[0.012, 0.008, 0.12, 5]} /></mesh>
    <mesh position={[0.21, 0.2, 0]} rotation={[0, 0, Math.PI / 2]} material={M('#1c1e20', { m: 0.5 })}><cylinderGeometry args={[0.055, 0.055, 0.03, 8]} /></mesh>
    {/* Red thread spool + pincushion (our ONE red accent!) */}
    <mesh position={[0.08, 0.29, 0]} material={M(KIT.red)}><cylinderGeometry args={[0.025, 0.025, 0.06, 8]} /></mesh>
    <mesh position={[-0.25, 0.035, 0.08]} scale={[0.06, 0.04, 0.06]} material={M(KIT.red)}><icosahedronGeometry args={[1, 1]} /></mesh>
    {/* Fabric scraps on worktable */}
    <mesh position={[-0.08, 0.055, 0.03]} rotation={[0, 0.4, 0]} material={M('#3b6e44')}><boxGeometry args={[0.16, 0.01, 0.12]} /></mesh>
    <mesh position={[-0.18, 0.052, -0.04]} rotation={[0, -0.3, 0]} material={M('#dcd6c6')}><boxGeometry args={[0.12, 0.01, 0.1]} /></mesh>
  </group>
);

export const Closet: React.FC<{ at: V3; rot?: number; open?: number }> = ({ at, rot = 0, open = 0 }) => (
  <group position={at} rotation={[0, rot, 0]}>
    <mesh position={[0, 1.05, -0.25]} material={M('#06080a')}><boxGeometry args={[1.15, 2.08, 0.06]} /></mesh>
    {[-1, 1].map((s) => <mesh key={s} position={[s * 0.6, 1.05, 0]} material={M('#4e463a')}><boxGeometry args={[0.08, 2.1, 0.54]} /></mesh>)}
    <mesh position={[0, 2.1, 0]} material={M('#4e463a')}><boxGeometry args={[1.28, 0.08, 0.54]} /></mesh>
    {/* Louvered closet doors */}
    {[-1, 1].map((s) => (
      <group key={'d' + s} position={[s * 0.55, 0, 0.26]} rotation={[0, -s * open * 1.15, 0]}>
        <mesh position={[-s * 0.27, 1.04, 0]} material={M('#6c6456')}><boxGeometry args={[0.53, 2.02, 0.04]} /></mesh>
        {Array.from({ length: 6 }, (_, i) => <mesh key={i} position={[-s * 0.27, 0.35 + i * 0.24, 0.025]} material={M('#4a4339')}><boxGeometry args={[0.38, 0.04, 0.015]} /></mesh>)}
        <mesh position={[-s * 0.48, 1.0, 0.035]} material={M('#c8b680', { m: 0.6 })}><sphereGeometry args={[0.025, 5, 4]} /></mesh>
      </group>
    ))}
  </group>
);

export const ToothPile: React.FC<{ at: V3; n?: number; box?: boolean }> = ({ at, n = 6, box = false }) => {
  const q = rng(13);
  return (
    <group position={at}>
      {box && <mesh position={[0, 0.025, 0]} material={M('#5a4030')}><boxGeometry args={[0.18, 0.05, 0.14]} /></mesh>}
      {Array.from({ length: n }, (_, i) => (
        <mesh key={i} position={[(q() - 0.5) * 0.12, box ? 0.058 : 0.012, (q() - 0.5) * 0.1]} rotation={[0.9, q() * 6, 0.3]} material={M(i % 3 === 0 ? '#d8cc9c' : '#ece6d4', { r: 0.25 })}>
          <coneGeometry args={[0.014, 0.032, 4]} />
        </mesh>
      ))}
    </group>
  );
};

export const DentureGlass: React.FC<{ at: V3 }> = ({ at }) => (
  <group position={at}>
    <mesh position={[0, 0.065, 0]} material={M('#9ab8be', { op: 0.48, r: 0.18 })}><cylinderGeometry args={[0.05, 0.042, 0.13, 10]} /></mesh>
    <mesh position={[0, 0.04, 0]} material={M('#d6787e')}><torusGeometry args={[0.028, 0.008, 4, 8, Math.PI]} /></mesh>
    <mesh position={[0, 0.048, 0]} material={M('#f2eee0')}><torusGeometry args={[0.028, 0.007, 4, 8, Math.PI]} /></mesh>
  </group>
);

export const Bicycle: React.FC<{ at: V3; rot?: number }> = ({ at, rot = 0 }) => (
  <group position={at} rotation={[0, rot, 0]}>
    {[-0.45, 0.45].map((x, i) => <mesh key={i} position={[x, 0.32, 0]} material={M('#1c1e22')}><torusGeometry args={[0.3, 0.03, 5, 12]} /></mesh>)}
    <mesh position={[0, 0.48, 0]} rotation={[0, 0, -0.3]} material={M(KIT.red)}><cylinderGeometry args={[0.02, 0.02, 0.65, 5]} /></mesh>
    <mesh position={[-0.1, 0.54, 0]} material={M(KIT.red)}><boxGeometry args={[0.5, 0.04, 0.04]} /></mesh>
    <mesh position={[0.38, 0.72, 0]} material={M('#9aa0a6', { m: 0.6 })}><boxGeometry args={[0.05, 0.04, 0.42]} /></mesh>
    <mesh position={[-0.25, 0.74, 0]} material={M('#18181c')}><boxGeometry args={[0.16, 0.05, 0.1]} /></mesh>
  </group>
);

export const CarSedan: React.FC<{ at: V3; rot?: number; c?: string; lights?: number }> = ({ at, rot = 0, c = '#2b3236', lights = 1 }) => (
  <group position={at} rotation={[0, rot, 0]}>
    <mesh position={[0, 0.46, 0]} material={M(c, { r: 0.5, m: 0.25 })}><boxGeometry args={[1.82, 0.58, 4.2]} /></mesh>
    <mesh position={[0, 0.94, -0.15]} material={M(mix(c, '#101418', 0.25))}><boxGeometry args={[1.54, 0.48, 2.05]} /></mesh>
    {[[-0.88, 1.3], [0.88, 1.3], [-0.88, -1.3], [0.88, -1.3]].map(([x, z], i) => (
      <mesh key={i} position={[x, 0.28, z]} rotation={[0, 0, Math.PI / 2]} material={M('#141416')}><cylinderGeometry args={[0.28, 0.28, 0.18, 10]} /></mesh>
    ))}
    {/* Red taillights (KIT.red!) */}
    {[-0.68, 0.68].map((x, i) => (
      <mesh key={i} position={[x, 0.56, -2.11]} material={lights > 0 ? G(KIT.red) : M('#4a1212')}><boxGeometry args={[0.32, 0.11, 0.04]} /></mesh>
    ))}
    {lights > 0 && <pointLight position={[0, 0.6, -2.5]} intensity={1.8 * lights} distance={5} decay={1.8} color={KIT.red} />}
  </group>
);

export const CarKeys: React.FC<{ at: V3 }> = ({ at }) => (
  <group position={at}>
    <pointLight position={[0.05, 0.35, 0.1]} intensity={1.8} distance={2.2} decay={1.6} color="#dce4ec" />
    <mesh rotation={[-Math.PI / 2, 0, 0.4]} material={M('#d8e0e8', { m: 0.85, r: 0.2 })}><torusGeometry args={[0.048, 0.009, 4, 10]} /></mesh>
    <mesh position={[0.07, 0.008, 0.02]} rotation={[0, 0.5, 0]} material={M('#e4ebf2', { m: 0.9, r: 0.18 })}><boxGeometry args={[0.12, 0.014, 0.03]} /></mesh>
    <mesh position={[-0.06, 0.012, -0.04]} rotation={[0, -0.3, 0]} material={M('#26282e')}><boxGeometry args={[0.075, 0.02, 0.042]} /></mesh>
  </group>
);

// =============================================================================================================
//  THE PLACES (each >= 6 props, motivated light, textured walls, >= 6x6 m indoors for MonsterIntro standoff)
// =============================================================================================================

export const ChildBedroom: React.FC<{
  t: number; lamp?: number; nightlight?: number; closet?: number; windowFace?: boolean;
  extraCurtains?: boolean; door?: number; bump?: number; shelfDoll?: boolean;
}> = ({ t, lamp = 0, nightlight = 1, closet = 0.05, windowFace = false, extraCurtains = false, door = 0.0, bump = 1, shelfDoll = false }) => (
  <group>
    <Room w={6.8} d={6.4} h={2.9} wall="plank" wallC={KIT.wall} floorC="#584b3c" t={t} window={{ x: -1.6, moon: true, w: 1.05, h: 1.2 }} beams={false} />
    <Bed at={[-1.65, 0, 0.4]} t={t} c="#3e3933" blanket={KIT.wall2} bump={bump} w={1.25} />
    <Table at={[-2.75, 0, -0.5]} w={0.62} d={0.54} h={0.62} c="#5a4c3c" />
    <Shelf at={[2.95, 0, -0.6]} rot={-Math.PI / 2} w={1.3} h={1.85} rows={3} seed={9} />
    <Closet at={[-2.95, 0, -2.0]} rot={Math.PI / 2} open={closet} />
    <Rug at={[0.3, 0, 1.3]} w={2.1} d={1.4} c="#39443d" c2="#5a685b" />
    <Chair at={[1.8, 0, 0.7]} rot={-0.8} c="#524638" />
    <Door at={[1.4, 0, -3.14]} open={door} lit={0.45} t={t} c="#4e4438" />
    <NightLight at={[-2.85, 0.42, 1.8]} on={nightlight} t={t} />
    {lamp > 0 && <>
      <mesh position={[-2.75, 0.75, -0.5]} material={M('#d8cfbe')}><cylinderGeometry args={[0.11, 0.16, 0.22, 7]} /></mesh>
      <pointLight position={[-2.75, 0.92, -0.5]} intensity={2.6 * lamp} distance={6.5} decay={1.6} color={KIT.warm} />
      <Halo at={[-2.75, 0.85, -0.5]} r={0.55} c={KIT.warm} o={0.16 * lamp} t={t} />
    </>}
    {/* Curtains (extra heavy curtains later when Ick rearranges the room) */}
    {[-1, 1].map((s) => (
      <mesh key={s} position={[-1.6 + s * (extraCurtains ? 0.34 : 0.68), 1.62, -3.05]} material={M(extraCurtains ? '#242a26' : '#3a463d')}>
        <boxGeometry args={[extraCurtains ? 0.65 : 0.34, 1.45, 0.08]} />
      </mesh>
    ))}
    {/* Strange pale face outside bedroom glass when young (silhouetted right against the glass pane) */}
    {windowFace && <group position={[-1.6, 1.56, -3.06]}>
      <mesh scale={[0.16, 0.2, 0.06]} material={M('#0b1014', { op: 0.9 })}><icosahedronGeometry args={[1, 1]} /></mesh>
      {[-0.06, 0.06].map((x, i) => <mesh key={i} position={[x, 0.03, 0.06]} scale={0.026} material={G('#dce8dc')}><icosahedronGeometry args={[1, 0]} /></mesh>)}
    </group>}
    {shelfDoll && <>
      <Ickbarr at={[2.95, 1.38, -0.6]} rot={-Math.PI / 2} t={t} form="doll" pose="sit" scale={0.8} />
      <pointLight position={[2.2, 1.65, -0.6]} intensity={1.45} distance={3.0} decay={1.6} color={KIT.cold} />
    </>}
    <Mist t={t} n={4} area={[-2.6, 2.6, -2.5, 2.5]} y={0.28} o={0.05} c={KIT.fog} size={5} />
  </group>
);

export const SewingKitchen: React.FC<{ t: number; morning?: boolean }> = ({ t, morning = true }) => (
  <group>
    <Room w={7.0} d={6.4} h={2.9} wall="plank" wallC={morning ? '#8c8f83' : KIT.wall} floorC="#645644" t={t} window={{ x: 1.4, moon: !morning, w: 1.3, h: 1.25 }} beams />
    {morning && <pointLight position={[1.4, 2.1, -1.8]} intensity={3.2} distance={10} decay={1.4} color="#f5e6c8" />}
    <Table at={[0, 0, 0.2]} w={1.9} d={1.1} h={0.78} c="#6d5a42" />
    <Chair at={[-0.75, 0, 1.05]} rot={Math.PI} c="#5a4936" />
    <Chair at={[0.75, 0, 1.05]} rot={Math.PI} c="#5a4936" />
    <Chair at={[0.0, 0, -0.65]} rot={0} c="#5a4936" />
    <Shelf at={[-3.25, 0, -0.9]} rot={Math.PI / 2} w={1.4} h={2.0} rows={3} seed={15} />
    <Rug at={[0, 0, 0.2]} w={2.8} d={2.0} c="#454d42" c2="#6a7360" />
    <SewingMachine at={[-0.45, 0.81, 0.2]} rot={0.2} />
    {/* Breakfast bowls */}
    {[-0.25, 0.45].map((x, i) => <mesh key={i} position={[x, 0.84, 0.48]} material={M('#ddd6c6')}><cylinderGeometry args={[0.11, 0.06, 0.06, 8]} /></mesh>)}
    <pointLight position={[0, 2.55, 0.2]} intensity={morning ? 2.4 : 3.0} distance={8} decay={1.5} color={KIT.warm} />
    <mesh position={[0, 2.68, 0.2]} material={M('#d6cbb4')}><coneGeometry args={[0.24, 0.16, 8, 1, true]} /></mesh>
  </group>
);

export const NightmareForest: React.FC<{ t: number; len?: number; lightning?: boolean; insects?: boolean }> =
  ({ t, len = 4, lightning = false, insects = true }) => {
    const flash = lightning ? flashK(t, len * 0.42, 1.1) : 0; // single smooth brighten, NO strobe!
    const bugs = useMemo(() => { const q = rng(31); return Array.from({ length: 48 }, () => [q(), q(), q()]); }, []);
    return (
      <group>
        <Night t={t} sky={KIT.greenFog} fog="#335320" density={0.04} amb={1.08} hemi={1.0} moonI={2.5 + flash * 2.5} moonC={KIT.chartreuse} disc={[-16, 13, -44]} discR={6} discC="#b9e266" stars={false} rim={1.25} fill={0.85} />
        <Ground flat={10} c="#40542c" hill={1.5} />
        <Forest t={t} n={26} area={[-18, 18, -22, -4]} clear={[[-3.5, 3.5, -14, 4]]} dead={0.75} />
        {[-3.2, 2.9, -1.6, 1.8].map((x, i) => <DeadTree key={i} at={[x, 0, -4.5 - i * 1.4]} s={1.4 + (i % 2) * 0.4} t={t} seed={20 + i} c="#222a1b" />)}
        {/* Twisted pale shapes hanging motionless from dead canopy (softened non-graphic version) */}
        {[[-2.4, 3.4, -3.8], [2.2, 3.6, -4.4], [-0.9, 3.8, -5.8], [1.4, 3.3, -6.5]].map(([x, y, z], i) => (
          <group key={i} position={[x, y, z]} rotation={[0, i, sway(t, 4.5, 0.06, i)]}>
            <mesh position={[0, 0.4, 0]} material={M('#2e3326')}><cylinderGeometry args={[0.015, 0.015, 0.85, 4]} /></mesh>
            <mesh position={[0, -0.18, 0]} scale={[0.14, 0.34, 0.14]} material={M('#d0dcba', { e: '#2d3b1e', ei: 0.28 })}><icosahedronGeometry args={[1, 1]} /></mesh>
          </group>
        ))}
        {/* Chartreuse lightning bolt in distant sky during single smooth pulse */}
        {flash > 0.15 && (
          <group position={[1.5, 6.5, -18]}>
            <mesh rotation={[0, 0, 0.25]} material={G(KIT.chartreuse, flash * 0.9)}><boxGeometry args={[0.16, 6, 0.1]} /></mesh>
            <mesh position={[-0.6, -2.5, 0]} rotation={[0, 0, -0.4]} material={G(KIT.chartreuse, flash * 0.9)}><boxGeometry args={[0.12, 4, 0.1]} /></mesh>
            <pointLight position={[0, 0, 4]} intensity={10 * flash} distance={36} color={KIT.chartreuse} />
          </group>
        )}
        {/* Swarming dark insects on ground */}
        {insects && bugs.map(([u, v, s], i) => {
          const x = (u - 0.5) * 4.2 + sway(t * 2.5, 1.4, 0.4, i);
          const z = -1.6 + (v - 0.5) * 3.6 + sway(t * 2.2, 1.6, 0.4, i + 9);
          return <mesh key={i} position={[x, 0.05, z]} scale={[0.08 + s * 0.05, 0.04, 0.12]} material={M('#1c2416', { r: 0.25 })}><icosahedronGeometry args={[1, 0]} /></mesh>;
        })}
        {insects && <pointLight position={[0.1, 0.7, -1.5]} intensity={1.9} distance={5.2} decay={1.5} color="#a4d658" />}
        <pointLight position={[0, 4.2, -3.5]} intensity={1.8} distance={14} decay={1.5} color="#8fc448" />
        <Rock at={[-2.2, 0.25, -2.2]} s={0.9} seed={4} c="#343f2d" />
        <Rock at={[2.4, 0.2, -1.6]} s={0.8} seed={8} c="#313b2b" />
        <Mist t={t} n={8} area={[-10, 10, -10, 4]} y={0.35} o={0.28} c="#76a844" size={7} />
      </group>
    );
  };

export const SuburbanStreet: React.FC<{ t: number; dogs?: boolean; bike?: boolean }> = ({ t, dogs = false, bike = true }) => (
  <group>
    <Night t={t} sky={KIT.night} fog={KIT.fog} density={0.032} amb={0.92} hemi={0.95} moonI={2.4} moonC={KIT.cold} disc={[-18, 16, -60]} rim={1.0} fill={0.72} />
    <Ground flat={18} c="#2b3830" hill={0.8} />
    <Cobbles x0={-2.2} x1={2.2} z0={-28} z1={8} c="#444b4e" wet />
    <Fence from={[-3.2, 0, -14]} to={[-3.2, 0, 6]} n={12} h={1.05} c="#4b463c" />
    <Bush at={[-3.8, 0, -2.5]} s={1.2} t={t} seed={3} c="#263b29" />
    <Bush at={[3.6, 0, -4.0]} s={1.4} t={t} seed={7} c="#243827" />
    <Bush at={[-3.9, 0, -7.2]} s={1.3} t={t} seed={11} c="#263b29" />
    <Forest t={t} n={16} area={[-18, 18, -26, -12]} />
    {/* Streetlamp */}
    <group position={[2.6, 0, -3.5]}>
      <mesh position={[0, 1.9, 0]} material={M('#2f3638')}><cylinderGeometry args={[0.06, 0.08, 3.8, 6]} /></mesh>
      <mesh position={[-0.25, 3.7, 0]} material={G(KIT.warm)}><icosahedronGeometry args={[0.16, 1]} /></mesh>
      <pointLight position={[-0.25, 3.5, 0]} intensity={5.6} distance={15} decay={1.45} color={KIT.warm} />
      <Halo at={[-0.25, 3.65, 0]} r={0.95} c={KIT.warm} o={0.22} t={t} />
    </group>
    {bike && <Bicycle at={[0.3, 0, 0.5]} rot={0.25} />}
    {/* Glowing yellow eyes & dark dog silhouettes in the bushes */}
    {dogs && [-3.4, -4.1, 3.2].map((x, i) => (
      <group key={i} position={[x, 0.35, -3.2 - i * 1.4]} rotation={[0, x < 0 ? 0.8 : -0.8, 0]}>
        <mesh scale={[0.25, 0.28, 0.55]} material={M('#0d1012')}><icosahedronGeometry args={[1, 0]} /></mesh>
        <mesh position={[0, 0.22, 0.45]} scale={0.14} material={M('#0d1012')}><icosahedronGeometry args={[1, 0]} /></mesh>
        {[-0.05, 0.05].map((ex, j) => <mesh key={j} position={[ex, 0.25, 0.56]} scale={0.025} material={G('#e8d448')}><icosahedronGeometry args={[1, 0]} /></mesh>)}
      </group>
    ))}
    <Mist t={t} n={5} area={[-8, 8, -12, 5]} y={0.3} o={0.14} c="#3a524c" size={7} />
  </group>
);

export const ParkingGarage: React.FC<{ t: number; carLights?: number; keysFloor?: boolean }> = ({ t, carLights = 1, keysFloor = false }) => (
  <group>
    <Night t={t} indoor sky="#192225" fog="#253235" density={0.024} amb={1.0} hemi={0.95} moonI={1.5} rim={0.95} fill={0.75} disc={null} stars={false} />
    <Room w={10.5} d={10.5} h={3.3} wall="brick" wallC="#747e7c" floorC="#50585a" stoneFloor beams={false} window={null} t={t} />
    {/* Heavy concrete garage pillars */}
    {[[-2.6, -2.2], [2.6, -2.2], [-2.6, 1.8], [2.6, 1.8]].map(([x, z], i) => (
      <group key={i} position={[x, 0, z]}>
        <mesh position={[0, 1.65, 0]} material={M('#687270')}><boxGeometry args={[0.62, 3.3, 0.62]} /></mesh>
        <mesh position={[0, 1.0, 0]} material={M('#b89d40')}><boxGeometry args={[0.64, 0.16, 0.64]} /></mesh>
      </group>
    ))}
    {/* Overhead dim sodium strip bulbs */}
    {[-2.2, 1.6].map((z, i) => (
      <group key={i} position={[0, 3.16, z]}>
        <mesh material={G('#e8d2a0', 0.9)}><boxGeometry args={[1.6, 0.08, 0.18]} /></mesh>
        <pointLight position={[0, -0.3, 0]} intensity={5.8 * flick(t, i + 2, 0.08)} distance={14} decay={1.4} color={KIT.warm} />
      </group>
    ))}
    <pointLight position={[0, 1.9, 0]} intensity={1.2} distance={10} decay={1.4} color="#8aa4a8" />
    <CarSedan at={[1.3, 0, -2.8]} rot={0.22} c="#46525a" lights={carLights} />
    {keysFloor && <CarKeys at={[0.05, 0.05, 0.35]} />}
    <Mist t={t} n={4} area={[-4, 4, -4, 4]} y={0.25} o={0.07} c="#313d40" size={6} />
  </group>
);

export const Apartment22: React.FC<{ t: number; lamp?: number; dentures?: boolean; coatRack?: boolean }> =
  ({ t, lamp = 0.6, dentures = true, coatRack = true }) => (
    <group>
      <Room w={6.8} d={6.4} h={3.1} wall="plank" wallC="#646e68" floorC="#48433e" t={t} window={{ x: -1.8, moon: true, w: 1.1, h: 1.4 }} beams={false} />
      <Bed at={[-1.7, 0, 0.7]} t={t} c="#363a3b" blanket="#42514b" bump={0} w={1.38} />
      <Table at={[-0.2, 0, -2.2]} w={0.72} d={0.54} h={0.72} c="#4e4841" />
      <Shelf at={[2.95, 0, -1.2]} rot={-Math.PI / 2} w={1.2} h={2.0} rows={3} seed={22} />
      <Rug at={[0.2, 0, 1.0]} w={2.2} d={1.4} c="#35403d" c2="#52625d" />
      <Door at={[2.2, 0, -3.14]} open={0.05} lit={0.2} t={t} c="#404643" />
      {dentures && <DentureGlass at={[-0.2, 0.75, -2.2]} />}
      {coatRack && (
        <group position={[1.55, 0, -2.65]}>
          <mesh position={[0, 0.9, 0]} material={M('#3d352d')}><cylinderGeometry args={[0.03, 0.04, 1.8, 6]} /></mesh>
          <mesh position={[0, 0.03, 0]} material={M('#3d352d')}><cylinderGeometry args={[0.24, 0.24, 0.05, 8]} /></mesh>
        </group>
      )}
      {lamp > 0 && <>
        <mesh position={[-0.36, 0.88, -2.2]} material={M('#d6cebc')}><cylinderGeometry args={[0.1, 0.14, 0.2, 7]} /></mesh>
        <pointLight position={[-0.36, 1.04, -2.2]} intensity={3.0 * Math.max(0.45, lamp)} distance={8} decay={1.5} color={KIT.warm} />
        <Halo at={[-0.36, 0.96, -2.2]} r={0.5} c={KIT.warm} o={0.14 * lamp} t={t} />
      </>}
      <pointLight position={[-0.8, 1.95, -0.8]} intensity={1.9} distance={8} decay={1.4} color={KIT.cold} />
      <Mist t={t} n={3} area={[-2.5, 2.5, -2.5, 2.5]} y={0.3} o={0.06} c={KIT.fog} size={5} />
    </group>
  );

// ---- FRAMING HELPER FOR CAMERA DISTANCE ----
export const FR: Record<string, number> = { wide: 1.0, waist: 0.62, bust: 0.44, close: 0.31, detail: 0.24 };
export const d = (v: any, base: number) => base * (FR[v?.fr as string] ?? 1);

export const _ick = { SetP: null as unknown as SetP, Set3: null as unknown as Set3, CamSpec: null as unknown as CamSpec, ss2, noise1, BrickWall, PlankWall, Floor };
