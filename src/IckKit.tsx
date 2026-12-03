import React from 'react';
import * as THREE from 'three';
import { V3, M, G, ss, sway, noise1, rng, clamp, lerp } from './k3/core';
import { Ground, Mist, Halo, Flakes } from './k3/World';
import { DeadTree, Fence, Bush } from './k3/Nature';
import { Door } from './k3/Build';
import { Room, Bed, Table, Chair, Shelf, Rug } from './k3/Interior';
import { P3 } from './k3/Person';
import { Ink } from './k3/InkLine';
import { CAST3 } from './Cast3D';
// =============================================================================================================
//  STORY KIT u - "Ickbarr Bigelsteine" ("Sock Drawer"). Copied from src/KitTemplate.tsx and filled in.
//  Palette: denim-indigo night + flannel cream + the peach night light; the nightmare is chartreuse fog in violet dark.
//  ONE red accent: Ick's red stitches and the red tooth tin. Camera habit: the doll's-eye vertigo (low / shelf-height views,
//  a slow dolly-zoom on every reveal of Ick). Chapter card: a tooth-fairy envelope "TOOTH No. n" (src/Card.tsx).
// =============================================================================================================

// ---- 1. PALETTE
export const KIT = {
  night: '#151a33',   // denim-indigo night (never black)
  fog: '#20264a',
  sky: '#19203d',
  cream: '#d9ccb0',   // flannel cream
  wall: '#7d86ab',    // dusty denim wallpaper
  wall2: '#5f6890',
  floor: '#6b5640',
  peach: '#ffb48c',   // the night light
  moon: '#9fb2f0',
  day: '#f4dfb8',     // morning light through a window
  sick: '#b5e03c',    // chartreuse - the other place only
  violet: '#2a1d40',
  tube: '#d8f0e4',    // cold tube light in the garage
  red: '#c8302a',     // THE ONE RED ACCENT: stitches, the tooth tin
};

// ---- 2. THE CAST IN THIS STORY (spreads of the permanent cast; only clothes change)
export const GIRL6: P3 = { ...CAST3.lyra, name: 'the girl', top: 'shift', topC: '#c9c0dc', bottom: 'dressKnee', botC: '#c9c0dc', shoeC: '#c9c0dc' };            // nightgown, age 6
export const GIRL6_DAY: P3 = { ...CAST3.lyra, name: 'the girl', top: 'cardigan', topC: '#6f7fa8', inner: '#e6dcc8', bottom: 'dressKnee', botC: '#4d5d86' };
export const GIRL11: P3 = { ...CAST3.lyra, name: 'the girl', top: 'hoodie', topC: '#5a6a92', bottom: 'jeans', botC: '#2f3a55', shoeC: '#2a2622' };             // about 11 (drawn at scale 1.2)
export const GIRL11_PJ: P3 = { ...CAST3.lyra, name: 'the girl', top: 'shift', topC: '#9aa3c4', bottom: 'dressKnee', botC: '#9aa3c4' };
export const WOMAN: P3 = { ...CAST3.mira, name: 'the woman', top: 'coat', topC: '#2e3346', inner: '#cbbfa8', bottom: 'trousers', botC: '#262a38', shoeC: '#1a1a20' }; // age 22, work coat
export const WOMAN_HOME: P3 = { ...CAST3.mira, name: 'the woman', top: 'cardigan', topC: '#4a4f66', inner: '#d3c8b3', bottom: 'trousers', botC: '#262a38' };
export const MOM: P3 = { ...CAST3.june, name: 'Mom' };
export const MOM_ROBE: P3 = { ...CAST3.june, name: 'Mom', top: 'coat', topC: '#8a7a96', inner: '#e8dcc8', bottom: 'skirtLong', botC: '#8a7a96' };
export const DAD: P3 = { ...CAST3.terence, name: 'Dad', top: 'cardigan', topC: '#5a5f6e', inner: '#d6cdb8', acc: [] };
export const BROTHER: P3 = { ...CAST3.erik, name: 'the brother', top: 'shirt', topC: '#3f7a3a', inner: '#e3dcc6', botC: '#2e3b2c' };                          // green football kit
export const SISTER: P3 = { ...CAST3.lily, name: 'the sister', acc: [], top: 'dress', topC: '#8c86a8', botC: '#8c86a8' };
export const MAN: P3 = { ...CAST3.tom, name: 'the man', top: 'jacket', topC: '#4a4a42', inner: '#bdb5a2', botC: '#2c2c30' };

// ---- textures (drawn once, cached; never re-drawn per frame, so nothing flickers)
const TX = new Map<string, THREE.Texture>();
export const canvasTex = (key: string, w: number, h: number, draw: (x: CanvasRenderingContext2D, w: number, h: number) => void, rep: [number, number] = [1, 1]) => {
  let tx = TX.get(key);
  if (!tx) {
    const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d') as CanvasRenderingContext2D, w, h);
    tx = new THREE.CanvasTexture(c); tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(rep[0], rep[1]);
    (tx as any).colorSpace = (THREE as any).SRGBColorSpace; tx.anisotropy = 4; TX.set(key, tx);
  }
  return tx;
};
const MT = new Map<string, THREE.Material>();
export const TM = (key: string, tex: () => THREE.Texture, o: { r?: number; e?: string; ei?: number; side?: boolean } = {}) => {
  let m = MT.get(key);
  if (!m) { m = new THREE.MeshStandardMaterial({ map: tex(), roughness: o.r ?? 0.9, emissive: o.e ? new THREE.Color(o.e) : undefined, emissiveIntensity: o.ei ?? 0, side: o.side ? THREE.DoubleSide : THREE.FrontSide }); MT.set(key, m); }
  return m;
};
const speck = (x: CanvasRenderingContext2D, w: number, h: number, n: number, c: string, a: number, seed = 3) => { const r = rng(seed); x.fillStyle = c; x.globalAlpha = a; for (let i = 0; i < n; i++) x.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2); x.globalAlpha = 1; };
const stitchLine = (x: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, c = KIT.red, wd = 3) => { x.strokeStyle = c; x.lineWidth = wd; x.setLineDash([9, 7]); x.beginPath(); x.moveTo(x0, y0); x.lineTo(x1, y1); x.stroke(); x.setLineDash([]); };
export const TEX = {
  wallpaper: () => canvasTex('wallpaper', 256, 256, (x, w, h) => { x.fillStyle = KIT.wall; x.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#727ba0' : '#8890b4'; x.fillRect(i * 32, 0, 32, h); } const r = rng(5); for (let i = 0; i < 26; i++) { const cx = (Math.floor(i / 4) * 64 + (i % 2) * 32 + 16) % w, cy = ((i % 4) * 64 + r() * 20) % h; x.fillStyle = '#d9ccb0'; x.globalAlpha = 0.55; x.beginPath(); x.arc(cx, cy, 3.5, 0, 7); x.fill(); x.beginPath(); x.arc(cx - 5, cy + 5, 2.4, 0, 7); x.arc(cx + 5, cy + 5, 2.4, 0, 7); x.fill(); x.globalAlpha = 1; } speck(x, w, h, 900, '#2a2f4a', 0.12); }, [3, 1.4]),
  quilt: () => canvasTex('quilt', 256, 256, (x, w, h) => { const C = ['#7b6a96', '#c9b58e', '#5f7aa2', '#9a6a7a', '#6f8a6a', '#d2c4a8', '#8a7a5a', '#4f5f86']; const r = rng(11); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.fillStyle = C[Math.floor(r() * C.length)]; x.fillRect(i * 64, j * 64, 64, 64); if (r() > 0.5) { x.fillStyle = 'rgba(255,255,255,0.12)'; for (let k = 0; k < 64; k += 10) x.fillRect(i * 64 + k, j * 64, 4, 64); } } x.strokeStyle = '#efe6d0'; x.lineWidth = 2; x.setLineDash([6, 5]); for (let k = 0; k <= 4; k++) { x.beginPath(); x.moveTo(k * 64, 0); x.lineTo(k * 64, h); x.stroke(); x.beginPath(); x.moveTo(0, k * 64); x.lineTo(w, k * 64); x.stroke(); } x.setLineDash([]); speck(x, w, h, 700, '#1a1420', 0.15); }, [1, 1]),
  patch: () => canvasTex('ickpatch', 256, 128, (x, w, h) => { const C = ['#5d4560', '#6e5a72', '#7d6f74', '#4f3f58', '#8b7a5c']; const r = rng(7); for (let i = 0; i < 6; i++) { x.fillStyle = C[i % C.length]; x.fillRect(Math.floor(i / 2) * 86, (i % 2) * 64, 86, 64); } for (let i = 0; i < 5; i++) stitchLine(x, r() * w, 0, r() * w, h, KIT.red, 3); stitchLine(x, 0, 64, w, 64, KIT.red, 3); speck(x, w, h, 900, '#120c14', 0.25, 9); }),
  green: () => canvasTex('ickgreen', 256, 128, (x, w, h) => { x.fillStyle = '#4f7d3c'; x.fillRect(0, 0, w, h); x.fillStyle = '#e3dcc6'; x.fillRect(0, 16, w, 12); x.fillRect(0, 36, w, 6); x.fillStyle = '#3f6a30'; for (let i = 0; i < w; i += 6) x.fillRect(i, 50, 2, h); speck(x, w, h, 800, '#10180c', 0.22, 4); }),
  cloth: () => canvasTex('ickcloth', 128, 64, (x, w, h) => { x.fillStyle = '#f3eee2'; x.fillRect(0, 0, w, h); speck(x, w, h, 300, '#8a7a6a', 0.25, 2); }),
  concrete: () => canvasTex('concrete', 256, 256, (x, w, h) => { x.fillStyle = '#6d7070'; x.fillRect(0, 0, w, h); speck(x, w, h, 4000, '#3a3c3c', 0.35, 6); speck(x, w, h, 2000, '#9a9c98', 0.25, 8); x.strokeStyle = 'rgba(30,30,30,0.35)'; x.lineWidth = 2; x.beginPath(); x.moveTo(0, 128); x.lineTo(w, 128); x.stroke(); }, [4, 4]),
  crayon: () => canvasTex('crayon', 256, 192, (x, w, h) => { x.fillStyle = '#efe6cf'; x.fillRect(0, 0, w, h); x.lineWidth = 5; x.strokeStyle = '#5f7aa2'; x.beginPath(); x.moveTo(20, 160); x.lineTo(236, 160); x.stroke(); x.strokeStyle = '#3f7a3a'; x.beginPath(); x.arc(90, 95, 34, 0, 7); x.stroke(); x.strokeStyle = '#141217'; x.beginPath(); x.moveTo(80, 128); x.lineTo(70, 158); x.moveTo(100, 128); x.lineTo(110, 158); x.stroke(); x.fillStyle = '#fff'; x.beginPath(); x.arc(80, 90, 8, 0, 7); x.arc(102, 90, 8, 0, 7); x.fill(); x.strokeStyle = '#c8302a'; x.beginPath(); x.moveTo(72, 110); x.lineTo(80, 104); x.lineTo(88, 110); x.lineTo(96, 104); x.lineTo(104, 110); x.stroke(); x.strokeStyle = '#7b6a96'; x.beginPath(); x.arc(170, 105, 16, 0, 7); x.moveTo(170, 121); x.lineTo(170, 158); x.stroke(); x.fillStyle = '#c8302a'; x.font = 'bold 22px serif'; x.fillText('ME + ICK', 120, 40); }),
};

// ---- 3. THE CREATURE: ICK. Policy 2D - every detail from the story's own words (see story/scenario.md). ONE spec, never re-typed.
export type IckState = 'doll' | 'alive' | 'dream' | 'fed';
export type IckPose = 'sit' | 'limp' | 'stand' | 'walk' | 'reach' | 'talk' | 'press' | 'cling' | 'lie';
export const ICK = {
  id: 'ick', name: 'MR. ICKBARR BIGELSTEINE', h: 0.46,          // a sock doll, 46 cm tall
  scale: { doll: 1, alive: 1, dream: 2.4, fed: 2.4 } as Record<IckState, number>,
  sockA: '#141217', sockB: '#ebe6da',                           // her sister's black-and-white striped socks (arms, legs)
  button: '#f2eee4', thread: '#2a2226', earIn: '#d4b0a6', mouthIn: '#1c0b10', red: KIT.red,
};
type IR = { hdY: number; hdX: number; hdZ: number; aLf: number; aLo: number; aRf: number; aRo: number; lL: number; lR: number; sitK: number; bob: number; lean: number; jaw: number };
const ickRig = (pose: IckPose, t: number, sd: number, live: number): IR => {
  // a doll that is "only a doll" still drifts a little (the head settles, an arm slips); alive states move with intent
  const r: IR = { hdY: sway(t, 9, 0.05 + 0.08 * live, sd), hdX: 0, hdZ: sway(t, 11, 0.03 + 0.03 * live, sd + 1), aLf: 0.1, aLo: 0.35, aRf: 0.1, aRo: 0.35, lL: 0, lR: 0, sitK: 0, bob: 0, lean: 0, jaw: 0.1 };
  switch (pose) {
    case 'sit': r.sitK = 1; r.aLf = 0.35; r.aRf = 0.35 + sway(t, 6, 0.06 * live, sd); r.aLo = r.aRo = 0.45; break;
    case 'limp': r.sitK = 1; r.hdZ = 0.32 + sway(t, 13, 0.03, sd); r.hdX = 0.22; r.aLf = 0.05; r.aLo = 0.12; r.aRf = 0.05; r.aRo = 0.3; r.lean = 0.12; break;
    case 'stand': r.aLf = 0.12 + sway(t, 5, 0.06, sd); r.aRf = 0.12 + sway(t, 6, 0.05, sd + 2); r.aLo = r.aRo = 0.32; r.bob = 0.004 * Math.sin(t * 1.6); break;
    case 'walk': { const w = Math.sin(t * 4.6 + sd); r.lL = 0.55 * w; r.lR = -0.55 * w; r.aLf = -0.5 * w; r.aRf = 0.5 * w; r.aLo = r.aRo = 0.3; r.bob = 0.014 * Math.abs(Math.cos(t * 4.6 + sd)); r.hdZ = 0.07 * w; break; }
    case 'reach': r.aRf = 1.35 + sway(t, 3, 0.08, sd); r.aRo = 0.12; r.aLf = 0.5; r.lean = 0.14; r.hdX = -0.1; break;
    case 'talk': r.aLf = 0.55 + 0.25 * Math.sin(t * 1.7 + sd); r.aRf = 0.35 + 0.22 * Math.sin(t * 1.3 + 1); r.aLo = r.aRo = 0.42; r.hdX = -0.08 + sway(t, 3, 0.05, sd); break;
    case 'press': r.aLf = 1.55; r.aRf = 1.55; r.aLo = r.aRo = 0.55; r.lean = 0.18; r.hdX = 0.05; break;
    case 'cling': r.aLf = 1.4; r.aRf = 1.4; r.aLo = r.aRo = 1.15; r.lL = 0.9; r.lR = 0.9; r.hdX = -0.55 + sway(t, 8, 0.05, sd); r.hdY = sway(t, 10, 0.14, sd); break;
    case 'lie': r.aLo = r.aRo = 0.6; break;
  }
  return r;
};
const NO = { noInk: true };
const StripeLimb: React.FC<{ len: number; r: number; n?: number }> = ({ len, r, n = 6 }) => (
  <group>
    {Array.from({ length: n }, (_, i) => <mesh key={i} position={[0, -(i + 0.5) * (len / n), 0]} material={M(i % 2 ? ICK.sockB : ICK.sockA, { smooth: true })}><cylinderGeometry args={[r * (1 - i * 0.03), r * (1 - (i + 1) * 0.03), len / n + 0.001, 14]} /></mesh>)}
    <mesh position={[0, -len - r * 0.4, r * 0.25]} scale={[1, 0.85, 1.35]} material={M(ICK.sockA, { smooth: true })}><sphereGeometry args={[r * 1.15, 14, 10]} /></mesh>
    <mesh position={[0, -0.004, 0]} rotation={[Math.PI / 2, 0, 0]} userData={NO} material={M(ICK.red)}><torusGeometry args={[r * 1.05, r * 0.14, 5, 14]} /></mesh>
  </group>
);
export type IckP = { at?: V3; rot?: number; t: number; state?: IckState; pose?: IckPose; look?: [number, number]; jaw?: number; seed?: number; tilt?: V3; scale?: number; glint?: number };
export const Ick: React.FC<IckP> = ({ at = [0, 0, 0], rot = 0, t, state = 'doll', pose = 'sit', look, jaw, seed = 4, tilt = [0, 0, 0], scale, glint }) => {
  const live = state === 'doll' ? 0 : 1;
  const R = ickRig(pose, t, seed, live);
  if (look) { R.hdY += look[0]; R.hdX += look[1]; }
  const J = clamp(Math.max(R.jaw * live, jaw ?? 0), 0, 1);
  const k = scale ?? ICK.scale[state];
  const shine = glint ?? (state === 'doll' ? 0 : state === 'alive' ? 0.5 : 1);
  const toothM = shine > 0 ? M('#f7f3ea', { r: 0.18, m: 0.1, e: '#fff6e8', ei: 0.12 * shine, smooth: true }) : M('#efe9da', { smooth: true });
  const btnM = M(ICK.button, { r: 0.35, e: '#dfe6ff', ei: state === 'fed' ? 0.35 : state === 'alive' ? 0.15 : 0.04, smooth: true });
  const drop = 0.105 * R.sitK;
  const hr = 0.1; // head radius
  const teeth = 9;
  return (
    <group position={at} rotation={[0, rot, 0]} scale={[k, k, k]}>
      <group rotation={tilt}>
        <Ink px={state === 'doll' || state === 'alive' ? 3.2 : 4.2} minR={0.012}>
          <group position={[0, R.bob - drop, 0]} rotation={[R.lean, 0, 0]}>
            {/* legs: striped socks */}
            {[1, -1].map((s) => <group key={s} position={[s * 0.036, 0.13, 0]} rotation={[-(Math.PI / 2) * R.sitK * 0.95 - (s > 0 ? R.lL : R.lR), 0, s * 0.06]}><StripeLimb len={0.11} r={0.026} n={5} /></group>)}
            {/* body: a stuffed sock, patchwork with red seams */}
            <mesh position={[0, 0.195, 0]} material={TM('ickbody', TEX.patch)}><cylinderGeometry args={[0.062, 0.074, 0.15, 22]} /></mesh>
            <mesh position={[0, 0.12, 0]} scale={[1, 0.55, 1]} material={TM('ickbody', TEX.patch)}><sphereGeometry args={[0.074, 20, 12]} /></mesh>
            <mesh position={[0, 0.2, 0.066]} rotation={[-0.08, 0, 0]} userData={NO} material={M('#c2b08e', { smooth: true })}><boxGeometry args={[0.06, 0.06, 0.006]} /></mesh>
            {[[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([a, b], i) => <mesh key={i} position={[a * 0.03, 0.2 + b * 0.03, 0.071]} rotation={[0, 0, a * b * 0.78]} userData={NO} material={M(KIT.red)}><boxGeometry args={[0.018, 0.004, 0.004]} /></mesh>)}
            {/* arms: striped socks */}
            <group position={[0.07, 0.25, 0]} rotation={[-R.aLf, 0, R.aLo]}><StripeLimb len={0.13} r={0.021} n={6} /></group>
            <group position={[-0.07, 0.25, 0]} rotation={[-R.aRf, 0, -R.aRo]}><StripeLimb len={0.13} r={0.021} n={6} /></group>
            {/* the bulbous head: half green football sock (his left, +x), half plum patchwork (his right, -x) */}
            <group position={[0, 0.355, 0]} rotation={[R.hdX, R.hdY, R.hdZ]}>
              <group scale={[1.14, 0.94, 1.02]}>
                <mesh material={TM('ickgreen', TEX.green)}><sphereGeometry args={[hr, 30, 22, Math.PI / 2, Math.PI]} /></mesh>
                <mesh material={TM('ickhead', TEX.patch)}><sphereGeometry args={[hr, 30, 22, -Math.PI / 2, Math.PI]} /></mesh>
                {/* the red seam down the middle, stitched across like a scar */}
                {Array.from({ length: 13 }, (_, i) => { const th = 0.18 + i * 0.205; return <mesh key={i} position={[0, hr * 1.012 * Math.cos(th), hr * 1.012 * Math.sin(th)]} rotation={[th - Math.PI / 2, 0, 0]} userData={NO} material={M(KIT.red)}><boxGeometry args={[0.03, 0.005, 0.005]} /></mesh>; })}
                {/* big white button eyes, four holes and a thread cross */}
                {[1, -1].map((s) => { const ex = s * 0.044, ey = 0.024, ez = Math.sqrt(hr * hr - ex * ex - ey * ey); return (
                  <group key={s} position={[ex, ey, ez + 0.004]} rotation={[-0.24, Math.atan2(ex, ez), 0]} scale={[1, 1, 1]}>
                    <mesh rotation={[Math.PI / 2, 0, 0]} material={btnM} userData={NO}><cylinderGeometry args={[0.034, 0.036, 0.012, 22]} /></mesh>
                    <mesh position={[0, 0, 0.0066]} userData={NO} material={M('#d9d3c4', { smooth: true })}><torusGeometry args={[0.027, 0.003, 6, 22]} /></mesh>
                    {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b], i) => <mesh key={i} position={[a * 0.009, b * 0.009, 0.0068]} rotation={[Math.PI / 2, 0, 0]} userData={NO} material={M(ICK.thread)}><cylinderGeometry args={[0.0042, 0.0042, 0.002, 8]} /></mesh>)}
                    {[0.78, -0.78].map((r0, i) => <mesh key={i} position={[0, 0, 0.0075]} rotation={[0, 0, r0]} userData={NO} material={M(ICK.thread)}><boxGeometry args={[0.03, 0.0026, 0.0016]} /></mesh>)}
                  </group>); })}
                {/* the zigzag grin: white cloth band, a dark mouth, sharp cloth teeth (they glisten once he is alive) */}
                <group position={[0, -0.042, 0]}>
                  <mesh position={[0, 0.006 + J * 0.004, 0]} material={TM('ickcloth', TEX.cloth, { side: true })}><cylinderGeometry args={[hr * 0.965, hr * 0.965, 0.022, 26, 1, true, -0.95, 1.9]} /></mesh>
                  <mesh position={[0, -0.016 - J * 0.022, 0]} material={TM('ickcloth', TEX.cloth, { side: true })}><cylinderGeometry args={[hr * 0.93, hr * 0.92, 0.02, 26, 1, true, -0.85, 1.7]} /></mesh>
                  <mesh position={[0, -0.006 - J * 0.01, 0]} userData={NO} material={M(ICK.mouthIn)}><cylinderGeometry args={[hr * 0.9, hr * 0.9, 0.012 + J * 0.03, 26, 1, true, -0.9, 1.8]} /></mesh>
                  {Array.from({ length: teeth }, (_, i) => { const a = -0.8 + (1.6 * i) / (teeth - 1); const rr = hr * 0.985; return <mesh key={'u' + i} position={[Math.sin(a) * rr, -0.001, Math.cos(a) * rr]} rotation={[Math.PI, a, 0]} userData={NO} material={toothM}><coneGeometry args={[0.0085, 0.02, 4]} /></mesh>; })}
                  {Array.from({ length: teeth - 1 }, (_, i) => { const a = -0.7 + (1.4 * i) / (teeth - 2); const rr = hr * 0.95; return <mesh key={'l' + i} position={[Math.sin(a) * rr, -0.012 - J * 0.022, Math.cos(a) * rr]} rotation={[0, a, 0]} userData={NO} material={toothM}><coneGeometry args={[0.0085, 0.019, 4]} /></mesh>; })}
                  {[-1, 1].map((s) => <mesh key={s} position={[s * 0.088, -0.004, 0.044]} userData={NO} material={M(KIT.red)}><boxGeometry args={[0.004, 0.03, 0.004]} /></mesh>)}
                </group>
              </group>
              {/* floppy cat ears: one green, one patchwork, both drooping */}
              {[1, -1].map((s) => (
                <group key={s} position={[s * 0.082, 0.05, -0.01]} rotation={[0.2, 0, -s * (s > 0 ? 1.55 : 1.3) - 0.12 + sway(t, 4, 0.06 * live, seed + s)]}>
                  <mesh position={[0, 0.05, 0]} scale={[1, 1, 0.38]} material={s > 0 ? TM('ickgreen', TEX.green) : TM('ickhead', TEX.patch)}><coneGeometry args={[0.045, 0.11, 16]} /></mesh>
                  <group position={[0, 0.1, 0]} rotation={[0, 0, s * 0.9]}><mesh position={[0, 0.025, 0]} scale={[1, 1, 0.38]} material={s > 0 ? TM('ickgreen', TEX.green) : TM('ickhead', TEX.patch)}><coneGeometry args={[0.018, 0.05, 10]} /></mesh></group>
                  <mesh position={[0, 0.045, 0.012]} scale={[1, 1, 0.2]} userData={NO} material={M(ICK.earIn, { smooth: true })}><coneGeometry args={[0.028, 0.075, 12]} /></mesh>
                </group>))}
            </group>
          </group>
        </Ink>
      </group>
      {(state === 'alive' || state === 'fed') && <Halo at={[0, 0.39, 0.12]} r={0.12} c="#cdd8ff" o={state === 'fed' ? 0.12 : 0.05} t={t} seed={seed} />}
    </group>
  );
};

export const IckLight: React.FC<{ at: V3; h?: number; k?: number; c?: string }> = ({ at, h = 0.46, k = 1, c = '#b8c6ff' }) => (<>
  <pointLight position={[at[0] + 0.6 * h * 2, at[1] + h * 0.9, at[2] + 1.1 * h * 2]} intensity={2.2 * k} distance={2.5 + h * 4} decay={1.6} color={c} />
  <pointLight position={[at[0] - 0.8 * h * 2, at[1] + h * 1.2, at[2] - 0.6 * h * 2]} intensity={1.2 * k} distance={2 + h * 3} decay={1.8} color="#8a7ad0" />
</>);
// ---- the bad things of the night: FACELESS shadow shapes only (the one-creature law - Ick is the only designed creature)
export const Shade: React.FC<{ at: V3; rot?: number; t: number; kind?: 'tall' | 'head' | 'beast' | 'ghoul' | 'giant'; s?: number; o?: number; seed?: number }> = ({ at, rot = 0, t, kind = 'tall', s = 1, o = 0.88, seed = 2 }) => {
  const m = G('#06060f', o); const w = sway(t, 5, 0.06, seed);
  if (kind === 'head') return <group position={at} rotation={[0, rot, 0]} scale={[s, s, s]}><mesh position={[0, 0.05, 0]} scale={[0.78, 1.18, 0.4]} material={m}><sphereGeometry args={[0.22, 16, 12]} /></mesh><mesh position={[0, -0.42, 0]} scale={[1.6, 0.7, 0.35]} material={m}><sphereGeometry args={[0.3, 14, 10]} /></mesh><mesh position={[0, -0.2, 0]} scale={[0.5, 0.6, 0.3]} material={m}><sphereGeometry args={[0.2, 10, 8]} /></mesh><group position={[0.36, -0.1 + 0.02 * Math.sin(t * 1.1), 0.02]} rotation={[0, 0, -0.2]}><mesh scale={[0.55, 0.7, 0.12]} material={m}><sphereGeometry args={[0.12, 10, 8]} /></mesh>{[-1.5, -0.5, 0.5, 1.5].map((f) => <mesh key={f} position={[f * 0.032, 0.12, 0]} scale={[0.22, 1, 0.1]} material={m}><sphereGeometry args={[0.06, 6, 6]} /></mesh>)}</group></group>;
  if (kind === 'beast') return <group position={at} rotation={[0, rot, 0]} scale={[s, s * (1 + 0.03 * Math.sin(t * 1.4)), s]}><mesh scale={[1.6, 0.55, 0.9]} material={m}><icosahedronGeometry args={[0.32, 1]} /></mesh>{Array.from({ length: 14 }, (_, i) => { const q = rng(seed * 10 + i); const a = q() * 6.28; return <mesh key={i} position={[Math.cos(a) * 0.42, 0.08 + q() * 0.1, Math.sin(a) * 0.22]} rotation={[q() - 0.5, a, 0.6 + q()]} material={m}><coneGeometry args={[0.04, 0.22, 4]} /></mesh>; })}</group>;
  if (kind === 'giant') return <group position={at} rotation={[0, rot, 0]} scale={[s, s, s]}><mesh position={[0, 3.2, 0]} scale={[1.3, 2.4, 0.8]} material={G('#05050c', o * 0.92)}><sphereGeometry args={[1, 14, 10]} /></mesh><mesh position={[0, 6.0, 0.1]} material={G('#05050c', o * 0.92)}><sphereGeometry args={[0.75, 12, 10]} /></mesh>{[-1, 1].map((q) => <mesh key={q} position={[q * 1.5, 3.0 + 0.2 * Math.sin(t + q), 0.2]} rotation={[0, 0, q * 0.25]} scale={[0.35, 2.4, 0.35]} material={G('#05050c', o * 0.9)}><sphereGeometry args={[1, 10, 8]} /></mesh>)}</group>;
  const H = kind === 'ghoul' ? 2.1 : 1.75; const g = kind === 'ghoul';
  return (
    <group position={at} rotation={[0, rot, w * 0.5]} scale={[s, s, s]}>
      <mesh position={[0, H * 0.5, 0]} rotation={[g ? 0.25 : 0, 0, 0]} scale={[g ? 0.2 : 0.34, H * 0.5, g ? 0.14 : 0.2]} material={m}><sphereGeometry args={[1, 14, 12]} /></mesh>
      {g && Array.from({ length: 7 }, (_, i) => <mesh key={'h' + i} position={[(i - 3) * 0.06, 0.12 + 0.05 * Math.sin(t * 2 + i), 0]} rotation={[Math.PI, 0, (i - 3) * 0.12]} material={m}><coneGeometry args={[0.05, 0.4 + (i % 3) * 0.12, 4]} /></mesh>)}
      <mesh position={[0, H * (g ? 0.92 : 0.95), g ? 0.22 : 0]} scale={[0.7, g ? 1.25 : 0.95, 0.7]} material={m}><sphereGeometry args={[0.16, 12, 10]} /></mesh>
      {[-1, 1].map((q) => <mesh key={q} position={[q * (g ? 0.24 : 0.3), H * (g ? 0.5 : 0.55) + 0.05 * Math.sin(t * 1.2 + q), g ? 0.2 : 0.04]} rotation={[g ? -0.5 : 0, 0, q * (0.25 + 0.1 * Math.sin(t * 0.9 + q))]} scale={[0.05, g ? 0.8 : 0.45, 0.05]} material={m}><sphereGeometry args={[1, 8, 8]} /></mesh>)}
      <Mist t={t} n={2} area={[-0.4, 0.4, -0.2, 0.2]} y={H * 0.2} c="#05050c" o={0.18 * o} size={1.4} seed={seed} />
    </group>
  );
};

// ---- 4. PROPS
export const NightLight: React.FC<{ at: V3; t: number; on?: number }> = ({ at, t, on = 1 }) => (
  <group position={at}>
    <mesh material={M('#e8e0d0')}><boxGeometry args={[0.1, 0.14, 0.03]} /></mesh>
    <mesh position={[0, 0.01, 0.035]} scale={[1, 1, 0.6]} material={on > 0 ? G('#ffd2b0') : M('#cfc6b4')}><sphereGeometry args={[0.05, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
    {on > 0 && <><pointLight position={[0, 0.05, 0.25]} intensity={2.2 * on * (0.94 + 0.06 * Math.sin(t * 0.7))} distance={4.5} decay={1.5} color={KIT.peach} /><Halo at={[0, 0.02, 0.07]} r={0.28} c={KIT.peach} o={0.3 * on} t={t} /></>}
  </group>
);
export const Nightstand: React.FC<{ at: V3; rot?: number; t: number; lamp?: number }> = ({ at, rot = 0, t, lamp = 0 }) => (
  <group position={at} rotation={[0, rot, 0]}>
    <Ink px={2.4}>
      <mesh position={[0, 0.3, 0]} material={M('#6a5238')}><boxGeometry args={[0.46, 0.6, 0.4]} /></mesh>
      <mesh position={[0, 0.42, 0.205]} material={M('#5a442e')}><boxGeometry args={[0.38, 0.14, 0.01]} /></mesh>
      <mesh position={[0, 0.62, 0]} material={M('#d8cdb6')}><cylinderGeometry args={[0.06, 0.08, 0.04, 12]} /></mesh>
      <mesh position={[0, 0.74, 0]} material={M('#a8916c')}><cylinderGeometry args={[0.012, 0.012, 0.2, 6]} /></mesh>
      <mesh position={[0, 0.9, 0]} material={lamp > 0 ? M('#f0dcc0', { e: '#ffcf9a', ei: 0.6 * lamp }) : M('#cbbfa6')}><cylinderGeometry args={[0.07, 0.13, 0.15, 14, 1, true]} /></mesh>
      <mesh position={[0.14, 0.66, 0.06]} rotation={[0, -0.3, 0]} material={M('#3f5f8a')}><boxGeometry args={[0.12, 0.1, 0.05]} /></mesh>
      <mesh position={[0.14, 0.66, 0.088]} rotation={[0, -0.3, 0]} userData={NO} material={G('#ff6a4a')}><boxGeometry args={[0.08, 0.03, 0.004]} /></mesh>
      <mesh position={[-0.13, 0.63, 0.05]} rotation={[0, 0.4, 0]} material={M('#d8cdb6')}><cylinderGeometry args={[0.03, 0.03, 0.08, 10]} /></mesh>
    </Ink>
    {lamp > 0 && <><pointLight position={[0, 0.95, 0.1]} intensity={2.6 * lamp} distance={5} decay={1.6} color="#ffc890" /><Halo at={[0, 0.92, 0]} r={0.35} c="#ffc890" o={0.18 * lamp} t={t} /></>}
  </group>
);
export const ToyBox: React.FC<{ at: V3; rot?: number; open?: number }> = ({ at, rot = 0, open = 0.3 }) => (
  <group position={at} rotation={[0, rot, 0]}>
    <Ink px={2.4}>
      <mesh position={[0, 0.22, 0]} material={M('#4f6a9a')}><boxGeometry args={[0.8, 0.44, 0.48]} /></mesh>
      <mesh position={[0, 0.22, 0.245]} material={M('#d9ccb0')}><boxGeometry args={[0.6, 0.06, 0.01]} /></mesh>
      <group position={[0, 0.44, -0.24]} rotation={[-open * 1.2, 0, 0]}><mesh position={[0, 0, 0.24]} material={M('#5f7aaa')}><boxGeometry args={[0.82, 0.04, 0.5]} /></mesh></group>
      <mesh position={[-0.2, 0.47, 0.05]} material={M('#c8a040')}><boxGeometry args={[0.14, 0.14, 0.14]} /></mesh>
      <mesh position={[0.12, 0.5, 0.0]} material={M('#7b6a96')}><sphereGeometry args={[0.1, 12, 10]} /></mesh>
    </Ink>
  </group>
);
export const Curtains: React.FC<{ at: V3; w: number; h: number; t: number; c?: string; n?: number; closed?: number }> = ({ at, w, h, t, c = '#8a6f8f', n = 1, closed = 0 }) => (
  <group position={at}>
    <mesh position={[0, h / 2 + 0.08, 0.06]} rotation={[0, 0, Math.PI / 2]} material={M('#3a2c22')}><cylinderGeometry args={[0.015, 0.015, w + 0.6, 6]} /></mesh>
    {Array.from({ length: n }, (_, layer) => [-1, 1].map((s) => {
      const cw = lerp(0.36, w / 2 + 0.06, closed) + layer * 0.05;
      return <group key={layer + '_' + s} position={[s * (w / 2 + 0.2 - cw / 2), 0, 0.08 + layer * 0.04]} rotation={[0, 0, sway(t, 6, 0.01, s + layer)]}>
        {Array.from({ length: 5 }, (_, i) => <mesh key={i} position={[(i - 2) * (cw / 5), 0, 0.02 * Math.sin(i * 1.7 + t * 0.6 + layer)]} material={M(layer ? '#4a3f5a' : c, { smooth: true })}><boxGeometry args={[cw / 5 + 0.01, h + 0.15, 0.03]} /></mesh>)}
      </group>;
    }))}
  </group>
);
export const ToothEnvelope: React.FC<{ at: V3; rot?: V3; s?: number }> = ({ at, rot = [-Math.PI / 2, 0, 0.3], s = 1 }) => (
  <group position={at} rotation={rot} scale={[s, s, s]}>
    <mesh material={M('#efe6cf')}><boxGeometry args={[0.12, 0.08, 0.004]} /></mesh>
    <mesh position={[0, 0.012, 0.003]} rotation={[0, 0, Math.PI]} userData={NO} material={M('#d8ccb0')}><coneGeometry args={[0.06, 0.05, 3]} /></mesh>
    <mesh position={[0, -0.02, 0.003]} userData={NO} material={M(KIT.red)}><boxGeometry args={[0.1, 0.004, 0.002]} /></mesh>
  </group>
);
export const ToothTin: React.FC<{ at: V3; t: number; fill?: number; open?: number; rot?: number }> = ({ at, t, fill = 0.5, open = 1, rot = 0 }) => {
  const n = Math.round(6 + 40 * fill); const q = rng(17);
  return (
    <group position={at} rotation={[0, rot, 0]}>
      <Ink px={2.4}>
        <mesh position={[0, 0.04, 0]} material={M(KIT.red, { r: 0.45, m: 0.3 })}><cylinderGeometry args={[0.1, 0.1, 0.08, 22, 1, true]} /></mesh>
        <mesh position={[0, 0.002, 0]} material={M('#7a1a16', { m: 0.3 })}><cylinderGeometry args={[0.1, 0.1, 0.004, 22]} /></mesh>
        <group position={[0.06 + 0.12 * open, 0.02 + 0.06 * (1 - open), -0.05]} rotation={[0, 0, open * 1.3]}><mesh material={M(KIT.red, { r: 0.45, m: 0.3 })}><cylinderGeometry args={[0.105, 0.105, 0.02, 22]} /></mesh></group>
      </Ink>
      {Array.from({ length: n }, (_, i) => { const a = q() * 6.28, r = Math.sqrt(q()) * 0.08; return <mesh key={i} position={[Math.cos(a) * r, 0.012 + Math.min(0.07, fill * 0.07) * q(), Math.sin(a) * r]} rotation={[q() * 3, q() * 3, 0]} material={M('#efe9d8', { r: 0.3, smooth: true })}><boxGeometry args={[0.012, 0.016, 0.01]} /></mesh>; })}
      {open > 0.5 && <Halo at={[0, 0.08, 0]} r={0.12} c="#ffe8d0" o={0.06 + 0.02 * Math.sin(t)} t={t} />}
    </group>
  );
};
export const LightSwitch: React.FC<{ at: V3; rot?: number; up?: boolean }> = ({ at, rot = 0, up = false }) => (
  <group position={at} rotation={[0, rot, 0]}><mesh material={M('#e8e0d0')}><boxGeometry args={[0.08, 0.12, 0.012]} /></mesh><mesh position={[0, up ? 0.015 : -0.015, 0.012]} rotation={[up ? -0.4 : 0.4, 0, 0]} userData={NO} material={M('#f4efe4')}><boxGeometry args={[0.018, 0.035, 0.02]} /></mesh></group>
);
export const Picture: React.FC<{ at: V3; rot?: number; w?: number; h?: number; tex?: () => THREE.Texture; c?: string }> = ({ at, rot = 0, w = 0.5, h = 0.38, tex, c = '#8a8070' }) => (
  <group position={at} rotation={[0, rot, 0]}><mesh material={M('#3a2c22')}><boxGeometry args={[w + 0.05, h + 0.05, 0.02]} /></mesh><mesh position={[0, 0, 0.012]} material={tex ? TM('pic' + w + h, tex) : M(c)}><planeGeometry args={[w, h]} /></mesh></group>
);
export const Wallpaper: React.FC<{ at: V3; rot?: number; w: number; h: number }> = ({ at, rot = 0, w, h }) => (
  <mesh position={[at[0], at[1] + h / 2, at[2]]} rotation={[0, rot, 0]} material={TM('wallpaper', TEX.wallpaper)}><planeGeometry args={[w, h]} /></mesh>
);
export const PatchQuilt: React.FC<{ at: V3; rot?: number; t: number; w?: number; lump?: number; fold?: number; lz?: number; ll?: number }> = ({ at, rot = 0, t, w = 1.2, lump = 1, fold = 0.25, lz = 0.25, ll = 0.62 }) => {
  const b = 1 + 0.035 * Math.sin(t * 1.5);
  return (
    <group position={at} rotation={[0, rot, 0]}>
      <mesh position={[0, 0.607, 0.25 + fold * 0.3]} rotation={[-Math.PI / 2, 0, 0]} material={TM('quilt', TEX.quilt)}><planeGeometry args={[w + 0.08, 1.5 - fold * 0.5]} /></mesh>
      {lump > 0 && <mesh position={[0, 0.6, lz]} rotation={[Math.PI / 2, 0, 0]} scale={[w * 0.42, ll, 0.18 * lump * b]} material={TM('quilt', TEX.quilt)}><sphereGeometry args={[1, 20, 14]} /></mesh>}
      {fold > 0 && <mesh position={[0, 0.63, -0.42 + 0.3 * (1 - fold)]} rotation={[0, 0, Math.PI / 2]} material={TM('quilt', TEX.quilt)}><cylinderGeometry args={[0.05, 0.05, w + 0.06, 12]} /></mesh>}
      {[-1, 1].map((s) => <mesh key={s} position={[s * (w / 2 + 0.045), 0.42, 0.25]} material={TM('quilt', TEX.quilt)}><boxGeometry args={[0.012, 0.36, 1.5]} /></mesh>)}
    </group>
  );
};
export const SewingMachine: React.FC<{ at: V3; rot?: number; t: number; run?: number }> = ({ at, rot = 0, t, run = 0 }) => (
  <group position={at} rotation={[0, rot, 0]}>
    <Ink px={2.6}>
      <mesh position={[0, 0.03, 0]} material={M('#2c2a30', { r: 0.5, m: 0.2 })}><boxGeometry args={[0.46, 0.06, 0.22]} /></mesh>
      <mesh position={[0.15, 0.17, 0]} material={M('#2c2a30', { r: 0.4, m: 0.25 })}><boxGeometry args={[0.1, 0.24, 0.14]} /></mesh>
      <mesh position={[-0.02, 0.27, 0]} material={M('#2c2a30', { r: 0.4, m: 0.25 })}><boxGeometry args={[0.42, 0.08, 0.13]} /></mesh>
      <mesh position={[-0.2, 0.18, 0]} material={M('#3a383e', { m: 0.3 })}><boxGeometry args={[0.06, 0.12, 0.08]} /></mesh>
      <mesh position={[0.22, 0.24, 0.085]} rotation={[0, 0, t * 6 * run]} material={M('#b8b2a4', { m: 0.6, r: 0.3 })}><cylinderGeometry args={[0.06, 0.06, 0.02, 14]} /></mesh>
      <mesh position={[-0.02, 0.32, 0]} rotation={[0, 0, Math.PI / 2]} material={M('#c8a040')}><cylinderGeometry args={[0.012, 0.012, 0.3, 6]} /></mesh>
    </Ink>
    <mesh position={[-0.2, 0.09 + (run ? 0.02 * Math.abs(Math.sin(t * 18)) : 0), 0]} userData={NO} material={M('#d8d4cc', { m: 0.6 })}><cylinderGeometry args={[0.003, 0.003, 0.08, 4]} /></mesh>
    <mesh position={[-0.02, 0.33, -0.03]} material={M(KIT.red)}><cylinderGeometry args={[0.022, 0.022, 0.045, 12]} /></mesh>
  </group>
);
export const Sock: React.FC<{ at: V3; rot?: V3; striped?: boolean; c?: string; l?: number }> = ({ at, rot = [0, 0, 0], striped = false, c = '#3f7a3a', l = 0.4 }) => (
  <group position={at} rotation={rot}>
    {Array.from({ length: 6 }, (_, i) => <mesh key={i} position={[(i - 2.5) * (l / 6), 0.015, 0]} rotation={[0, 0, Math.PI / 2]} material={M(striped ? (i % 2 ? ICK.sockB : ICK.sockA) : (i === 4 ? '#e3dcc6' : c), { smooth: true })}><cylinderGeometry args={[0.03, 0.03, l / 6 + 0.002, 10]} /></mesh>)}
    <mesh position={[l / 2 + 0.02, 0.015, 0.03]} scale={[1, 0.6, 1.4]} material={M(striped ? ICK.sockA : c, { smooth: true })}><sphereGeometry args={[0.035, 10, 8]} /></mesh>
  </group>
);
export const ScrapBasket: React.FC<{ at: V3; t: number }> = ({ at, t }) => {
  const q = rng(23); const C = ['#5d4560', '#7d6f74', '#8b7a5c', '#4f7d3c', '#c9b58e', '#6f8a6a', '#9a6a7a'];
  return (
    <group position={at}>
      <Ink px={2.4}><mesh position={[0, 0.14, 0]} material={M('#8a6a42')}><cylinderGeometry args={[0.26, 0.2, 0.28, 16, 1, true]} /></mesh><mesh position={[0, 0.01, 0]} material={M('#6a5034')}><cylinderGeometry args={[0.2, 0.2, 0.02, 16]} /></mesh></Ink>
      {Array.from({ length: 9 }, (_, i) => <mesh key={i} position={[(q() - 0.5) * 0.3, 0.28 + q() * 0.05, (q() - 0.5) * 0.25]} rotation={[q() - 0.5, q() * 3, q() - 0.5 + sway(t, 7, 0.02, i)]} material={M(C[i % C.length], { smooth: true })}><boxGeometry args={[0.16, 0.03, 0.12]} /></mesh>)}
    </group>
  );
};
export const ButtonJar: React.FC<{ at: V3 }> = ({ at }) => {
  const q = rng(31);
  return (
    <group position={at}>
      <mesh position={[0, 0.07, 0]} material={M('#b9d0d8', { op: 0.45, r: 0.1 })}><cylinderGeometry args={[0.055, 0.055, 0.14, 16, 1, true]} /></mesh>
      <mesh position={[0, 0.15, 0]} material={M('#8a7a5a', { m: 0.4 })}><cylinderGeometry args={[0.058, 0.058, 0.02, 16]} /></mesh>
      {Array.from({ length: 16 }, (_, i) => <mesh key={i} position={[(q() - 0.5) * 0.07, 0.01 + q() * 0.1, (q() - 0.5) * 0.07]} rotation={[q() * 3, q() * 3, 0]} material={M(i % 3 ? '#f2eee4' : '#6a5a72')}><cylinderGeometry args={[0.012, 0.012, 0.004, 10]} /></mesh>)}
    </group>
  );
};
export const Spool: React.FC<{ at: V3; c?: string }> = ({ at, c = KIT.red }) => (
  <group position={at}><mesh position={[0, 0.03, 0]} material={M(c, { smooth: true })}><cylinderGeometry args={[0.022, 0.022, 0.05, 12]} /></mesh>{[0.004, 0.056].map((y, i) => <mesh key={i} position={[0, y, 0]} material={M('#c8b08a')}><cylinderGeometry args={[0.03, 0.03, 0.008, 12]} /></mesh>)}</group>
);
export const Bicycle: React.FC<{ at: V3; rot?: number; t: number; speed?: number }> = ({ at, rot = 0, t, speed = 1 }) => (
  <group position={at} rotation={[0, rot, 0]}>
    <Ink px={2.6}>
      {[-0.52, 0.52].map((z, i) => <group key={i} position={[0, 0.33, z]} rotation={[t * 5 * speed, 0, 0]}><mesh rotation={[0, Math.PI / 2, 0]} material={M('#1a1a1e')}><torusGeometry args={[0.31, 0.025, 8, 28]} /></mesh>{[0, 1, 2].map((s) => <mesh key={s} rotation={[(s * Math.PI) / 3, 0, 0]} material={M('#9a9aa0', { m: 0.5 })}><boxGeometry args={[0.006, 0.6, 0.006]} /></mesh>)}</group>)}
      <mesh position={[0, 0.52, -0.05]} rotation={[0.9, 0, 0]} material={M('#a8302c')}><cylinderGeometry args={[0.018, 0.018, 0.7, 8]} /></mesh>
      <mesh position={[0, 0.45, -0.26]} rotation={[-0.35, 0, 0]} material={M('#6a7a9a')}><cylinderGeometry args={[0.018, 0.018, 0.5, 8]} /></mesh>
      <mesh position={[0, 0.62, 0.45]} rotation={[0.25, 0, 0]} material={M('#6a7a9a')}><cylinderGeometry args={[0.018, 0.018, 0.6, 8]} /></mesh>
      <mesh position={[0, 0.92, 0.5]} rotation={[0, 0, Math.PI / 2]} material={M('#2a2a2e')}><cylinderGeometry args={[0.014, 0.014, 0.5, 8]} /></mesh>
      <mesh position={[0, 0.74, -0.33]} material={M('#2a2a2e')}><boxGeometry args={[0.1, 0.04, 0.22]} /></mesh>
    </Ink>
    <mesh position={[0, 0.86, 0.6]} material={G('#fff2c8')}><sphereGeometry args={[0.03, 8, 6]} /></mesh>
    <pointLight position={[0, 0.8, 1.2]} intensity={1.6} distance={4} decay={1.6} color="#fff2c8" />
  </group>
);
export const StreetLamp: React.FC<{ at: V3; t: number; on?: number }> = ({ at, t, on = 1 }) => (
  <group position={at}>
    <Ink px={2.4}><mesh position={[0, 1.8, 0]} material={M('#2a2c34')}><cylinderGeometry args={[0.05, 0.07, 3.6, 8]} /></mesh><mesh position={[0, 3.6, 0.25]} material={M('#2a2c34')}><boxGeometry args={[0.18, 0.1, 0.6]} /></mesh></Ink>
    <mesh position={[0, 3.53, 0.4]} material={G('#e8eaff')}><boxGeometry args={[0.14, 0.03, 0.26]} /></mesh>
    {on > 0 && <><pointLight position={[0, 3.3, 0.45]} intensity={6 * on} distance={11} decay={1.5} color="#c4ccff" /><Halo at={[0, 3.45, 0.45]} r={0.7} c="#c4ccff" o={0.16 * on} t={t} /></>}
  </group>
);
export const House: React.FC<{ at: V3; rot?: number; t: number; c?: string; roof?: string; lit?: number; w?: number }> = ({ at, rot = 0, t, c = '#8a8fa8', roof = '#3a3346', lit = 1, w = 6 }) => (
  <group position={at} rotation={[0, rot, 0]}>
    <mesh position={[0, 1.6, 0]} material={M(c)}><boxGeometry args={[w, 3.2, 5]} /></mesh>
    <mesh position={[0, 3.9, 0]} rotation={[0, Math.PI / 4, 0]} scale={[w / 7, 1, 1]} material={M(roof)}><coneGeometry args={[5.2, 1.6, 4]} /></mesh>
    {[-1.6, 1.6].map((x, i) => <group key={i} position={[x, 1.7, 2.52]}><mesh material={M('#2a2430')}><boxGeometry args={[0.95, 1.05, 0.06]} /></mesh><mesh position={[0, 0, 0.04]} material={G(lit > 0 && (i + Math.floor(at[0])) % 2 === 0 ? '#ffcf96' : '#232842')}><boxGeometry args={[0.8, 0.9, 0.02]} /></mesh></group>)}
    <mesh position={[0, 0.95, 2.52]} material={M('#4a3a30')}><boxGeometry args={[0.95, 1.9, 0.08]} /></mesh>
    <Halo at={[-1.6, 1.7, 2.7]} r={0.7} c="#ffcf96" o={0.1 * lit} t={t} />
  </group>
);
export const Car: React.FC<{ at: V3; rot?: number; c?: string; door?: number }> = ({ at, rot = 0, c = '#4a5a6a', door = 0 }) => (
  <group position={at} rotation={[0, rot, 0]}>
    <Ink px={2.6}>
      <mesh position={[0, 0.55, 0]} material={M(c, { r: 0.4, m: 0.3 })}><boxGeometry args={[1.8, 0.6, 4.2]} /></mesh>
      <mesh position={[0, 1.05, -0.2]} material={M(c, { r: 0.4, m: 0.3 })}><boxGeometry args={[1.6, 0.45, 2.1]} /></mesh>
      <mesh position={[0, 1.05, -0.2]} material={M('#1a2028', { r: 0.1, m: 0.4 })}><boxGeometry args={[1.62, 0.36, 1.9]} /></mesh>
      {[[-0.9, 1.3], [0.9, 1.3], [-0.9, -1.4], [0.9, -1.4]].map(([x, z], i) => <mesh key={i} position={[x, 0.32, z]} rotation={[0, 0, Math.PI / 2]} material={M('#121214')}><cylinderGeometry args={[0.33, 0.33, 0.22, 14]} /></mesh>)}
      {door > 0 && <group position={[0.92, 0.75, 0.35]} rotation={[0, door * 0.9, 0]}><mesh position={[0.02, 0, -0.55]} material={M(c, { r: 0.4, m: 0.3 })}><boxGeometry args={[0.06, 0.8, 1.1]} /></mesh></group>}
    </Ink>
    {[-0.6, 0.6].map((x, i) => <mesh key={i} position={[x, 0.6, -2.11]} material={G('#7a1a18')}><boxGeometry args={[0.32, 0.1, 0.02]} /></mesh>)}
  </group>
);
export const Keys: React.FC<{ at: V3; rot?: number }> = ({ at, rot = 0 }) => (
  <group position={at} rotation={[0, rot, 0]}>
    <mesh rotation={[Math.PI / 2, 0, 0]} material={M('#c8c4b8', { m: 0.8, r: 0.25 })}><torusGeometry args={[0.03, 0.005, 6, 16]} /></mesh>
    {[0.3, 1.1, 2.0].map((a, i) => <mesh key={i} position={[Math.cos(a) * 0.06, 0.004, Math.sin(a) * 0.06]} rotation={[0, -a, 0]} material={M(i === 1 ? '#c8a040' : '#b8b4aa', { m: 0.8, r: 0.3 })}><boxGeometry args={[0.07, 0.004, 0.018]} /></mesh>)}
    <mesh position={[-0.05, 0.008, -0.03]} material={M('#1a1a1e')}><boxGeometry args={[0.05, 0.016, 0.03]} /></mesh>
  </group>
);
export const Hammer: React.FC<{ at: V3; rot?: V3 }> = ({ at, rot = [0, 0, 0] }) => (
  <group position={at} rotation={rot}><mesh position={[0, 0.14, 0]} material={M('#7a5a3a')}><cylinderGeometry args={[0.014, 0.016, 0.28, 8]} /></mesh><mesh position={[0, 0.29, 0]} rotation={[0, 0, Math.PI / 2]} material={M('#5a5c62', { m: 0.7, r: 0.35 })}><boxGeometry args={[0.035, 0.12, 0.035]} /></mesh></group>
);
export const Dentures: React.FC<{ at: V3; t: number }> = ({ at, t }) => (
  <group position={at}>
    <mesh position={[0, 0.07, 0]} material={M('#cfe6f0', { op: 0.35, r: 0.05 })}><cylinderGeometry args={[0.05, 0.045, 0.14, 16, 1, true]} /></mesh>
    <mesh position={[0, 0.045, 0]} material={M('#a8d0e0', { op: 0.3 })}><cylinderGeometry args={[0.047, 0.043, 0.09, 16]} /></mesh>
    <group position={[0, 0.045, 0]} rotation={[0.3, t * 0.05, 0]}>
      <mesh material={M('#d98a8a', { smooth: true })}><torusGeometry args={[0.028, 0.008, 6, 16, Math.PI]} /></mesh>
      {Array.from({ length: 7 }, (_, i) => { const a = (i / 6) * Math.PI; return <mesh key={i} position={[Math.cos(a) * 0.028, 0.008, Math.sin(a) * 0.028]} material={M('#f4f0e6', { r: 0.25, smooth: true })}><boxGeometry args={[0.008, 0.01, 0.006]} /></mesh>; })}
    </group>
  </group>
);
export const Cocoon: React.FC<{ at: V3; t: number; s?: number; seed?: number }> = ({ at, t, s = 1, seed = 1 }) => (
  <group position={at} rotation={[sway(t, 5, 0.06, seed), 0, sway(t, 6.5, 0.08, seed + 1)]} scale={[s, s, s]}>
    <mesh position={[0, 0.5, 0]} material={M('#3a3028')}><cylinderGeometry args={[0.008, 0.008, 1.0, 4]} /></mesh>
    <mesh position={[0, -0.05, 0]} scale={[0.55, 1.2, 0.55]} material={M('#d8d6c0', { r: 0.25, e: '#9ab040', ei: 0.08, smooth: true })}><sphereGeometry args={[0.22, 14, 12]} /></mesh>
    <mesh position={[0, -0.05, 0.06]} scale={[0.5, 1.1, 0.5]} material={M('#c2c4a6', { op: 0.5, r: 0.2, smooth: true })}><sphereGeometry args={[0.22, 12, 10]} /></mesh>
  </group>
);
export const Beetles: React.FC<{ t: number; n?: number; area?: [number, number, number, number]; seed?: number }> = ({ t, n = 60, area = [-4, 4, -4, 4], seed = 5 }) => {
  const q = rng(seed);
  const B = Array.from({ length: n }, () => [q(), q(), q(), q()]);
  return <group>{B.map(([a, b, c, d], i) => { const x = area[0] + a * (area[1] - area[0]) + Math.sin(t * (0.4 + c) + i) * 0.3; const z = area[2] + b * (area[3] - area[2]) + Math.cos(t * (0.5 + d) + i) * 0.3; return <mesh key={i} position={[x, 0.02, z]} rotation={[0, t * (c - 0.5) + i, 0]} scale={[1, 0.5, 1.6]} material={M('#12100e', { r: 0.3, m: 0.2 })}><sphereGeometry args={[0.03 + d * 0.02, 6, 5]} /></mesh>; })}</group>;
};
export const DogShadow: React.FC<{ at: V3; rot?: number; t: number; s?: number; seed?: number }> = ({ at, rot = 0, t, s: s0 = 1, seed = 1 }) => {
  const s = s0 * 1.4;
  const g = Math.sin(t * 9 + seed);
  return (
    <group position={[at[0], 0.012, at[2]]} rotation={[0, rot, 0]} scale={[s, 1, s * 1.7]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} scale={[0.3, 0.75, 1]} material={G('#05060c', 0.75)}><circleGeometry args={[1, 16]} /></mesh>
      <mesh position={[0, 0, 0.85]} rotation={[-Math.PI / 2, 0, 0]} scale={[0.17, 0.3, 1]} material={G('#05060c', 0.75)}><circleGeometry args={[1, 12]} /></mesh>
      {[[-0.16, 0.45], [0.16, 0.45], [-0.16, -0.45], [0.16, -0.45]].map(([x, z], i) => <mesh key={i} position={[x * 1.6, 0, z + 0.25 * g * (i % 2 ? 1 : -1)]} rotation={[-Math.PI / 2, 0, 0]} scale={[0.05, 0.28, 1]} material={G('#05060c', 0.7)}><circleGeometry args={[1, 8]} /></mesh>)}
      <mesh position={[0, 0, -0.95]} rotation={[-Math.PI / 2, 0, 0.3 * g]} scale={[0.05, 0.35, 1]} material={G('#05060c', 0.7)}><circleGeometry args={[1, 8]} /></mesh>
    </group>
  );
};

// ---- 5. THE PLACES (one component each; ROOM DETAIL LAW: 6+ props, a motivated light, a wall texture)
export type Mode = 'night' | 'dark' | 'dawn' | 'day' | 'dust' | 'nest' | 'moon';
// The girl's bedroom, 1990s. Back wall z=-2.7 (window left, closet door right), left wall x=-2.8 (bed head), right wall x=2.8 (shelf).
export const KidRoom: React.FC<{ t: number; mode?: Mode; closet?: number; door?: number; switchUp?: boolean; nl?: number }> = ({ t, mode = 'night', closet = 0, door = 0, switchUp = false, nl }) => {
  const nightish = mode === 'night' || mode === 'dark' || mode === 'moon' || mode === 'nest';
  const nightLight = nl ?? (mode === 'night' || mode === 'nest' ? 1 : 0);
  return (
    <group>
      <Room w={5.6} d={5.4} h={2.7} wall="plank" wallC="#56607f" floorC={KIT.floor} t={t} window={{ x: -1.3, moon: nightish, w: 0.95, h: 1.05 }} beams={false} />
      <Wallpaper at={[0, 0, -2.66]} w={5.5} h={2.68} />
      <Wallpaper at={[-2.76, 0, 0]} rot={Math.PI / 2} w={5.3} h={2.68} />
      <Wallpaper at={[2.76, 0, 0]} rot={-Math.PI / 2} w={5.3} h={2.68} />
      <mesh position={[0, 0.06, -2.63]} material={M('#e2d8c2')}><boxGeometry args={[5.5, 0.12, 0.03]} /></mesh>
      <mesh position={[-1.3, 0.94, -2.55]} material={M('#e2d8c2')}><boxGeometry args={[1.15, 0.05, 0.24]} /></mesh>
      <Curtains at={[-1.3, 1.49, -2.66]} w={0.95} h={1.1} t={t} n={mode === 'nest' ? 3 : 1} closed={mode === 'nest' ? 0.9 : 0} />
      <Bed at={[-1.55, 0, -0.55]} rot={Math.PI / 2} t={t} c="#e8e0d0" blanket="#7b6a96" bump={0} w={1.15} />
      <PatchQuilt at={[-1.55, 0, -0.55]} rot={Math.PI / 2} t={t} w={1.15} lump={0} fold={0.3} />
      <Nightstand at={[-2.4, 0, -1.85]} rot={Math.PI / 2} t={t} lamp={mode === 'dawn' || mode === 'day' ? 0 : 0} />
      <NightLight at={[-0.35, 0.32, -2.64]} t={t} on={nightLight} />
      <Door at={[1.55, 0, -2.66]} open={closet} lit={0} t={t} c="#e2d8c2" />
      {closet > 0 && <mesh position={[1.55, 0.92, -2.648]} material={G('#05050b')}><planeGeometry args={[0.86, 1.8]} /></mesh>}
      <Shelf at={[2.55, 0, 0.1]} rot={-Math.PI / 2} w={1.3} h={1.6} rows={3} seed={6} />
      <ToyBox at={[1.3, 0, 1.4]} rot={-0.2} />
      <Rug at={[0.3, 0.005, 0.5]} w={1.9} d={1.4} c="#4f5f86" c2="#c9b58e" />
      <Picture at={[-0.1, 1.6, -2.62]} w={0.56} h={0.42} tex={TEX.crayon} />
      <Picture at={[2.73, 1.75, -1.4]} rot={-Math.PI / 2} w={0.4} h={0.5} c="#7b6a96" />
      <Door at={[2.74, 0, 2.0]} rot={-Math.PI / 2} open={door} lit={door > 0 ? 0.7 : 0} t={t} c="#e2d8c2" />
      <LightSwitch at={[2.73, 1.15, 1.35]} rot={-Math.PI / 2} up={switchUp} />
      {mode === 'dust' && <Flakes t={t} n={140} box={[-2.4, 2.4, 0.3, 2.4, -2.4, 2]} kind="dust" />}
      {(mode === 'dawn' || mode === 'day' || mode === 'dust') && <>
        <pointLight position={[-1.3, 1.5, -1.6]} intensity={mode === 'dawn' ? 2.4 : 3.6} distance={8} decay={1.3} color={KIT.day} />
        <mesh position={[-1.3, 1.49, -2.585]} material={G(mode === 'dawn' ? '#f0c4a0' : '#f4e6c8')}><boxGeometry args={[0.92, 1.02, 0.01]} /></mesh>
        <mesh position={[-1.2, 0.9, -1.3]} rotation={[0.95, 0, 0]} material={G('#ffe6b8', 0.07)}><boxGeometry args={[1.0, 3.0, 0.02]} /></mesh>
      </>}
      <Mist t={t} n={2} area={[-2.4, 2.4, -2.2, 2]} y={0.25} o={0.035} c="#3a4266" size={4} />
    </group>
  );
};
export const ParentsRoom: React.FC<{ t: number; lamp?: number }> = ({ t, lamp = 0 }) => (
  <group>
    <Room w={6} d={5.6} h={2.7} wall="plank" wallC="#5c5470" floorC="#5a4836" t={t} window={{ x: 1.7, moon: true, w: 1.1, h: 1.1 }} beams={false} />
    <Bed at={[-0.4, 0, -1.4]} rot={0} t={t} c="#5a442e" blanket="#8a7a96" bump={0} w={2.0} />
    <PatchQuilt at={[-0.4, 0, -1.4]} t={t} w={2.0} lump={0} fold={0.15} />
    <Nightstand at={[-1.85, 0, -2.3]} t={t} lamp={lamp} />
    <Nightstand at={[1.05, 0, -2.3]} t={t} lamp={0} />
    <mesh position={[2.55, 1.0, -0.6]} material={M('#4a3828')}><boxGeometry args={[0.6, 2.0, 1.3]} /></mesh>
    <Picture at={[-0.4, 1.75, -2.75]} w={0.9} h={0.55} c="#6f7f9a" />
    <Rug at={[-0.4, 0.005, 0.6]} w={2.2} d={1.2} c="#5f4a5a" c2="#c9b58e" />
    <Chair at={[2.2, 0, 1.0]} rot={-1.2} c="#5a4630" />
    <Door at={[-2.95, 0, 1.4]} rot={Math.PI / 2} open={0.85} lit={0.8} t={t} />
  </group>
);
export const Hall: React.FC<{ t: number; lit?: number }> = ({ t, lit = 1 }) => (
  <group>
    <Room w={2.4} d={9} h={2.6} wall="plank" wallC="#4e5576" floorC="#5a4836" t={t} window={null} beams={false} />
    <Wallpaper at={[-1.16, 0, 0]} rot={Math.PI / 2} w={8.9} h={2.58} />
    <Wallpaper at={[1.16, 0, 0]} rot={-Math.PI / 2} w={8.9} h={2.58} />
    {[[-1.17, -2.6, 0.2], [1.17, -0.6, 0.7], [-1.17, 1.6, 0.1], [1.17, 3.0, 0]].map(([x, z, o], i) => <Door key={i} at={[x, 0, z]} rot={x < 0 ? Math.PI / 2 : -Math.PI / 2} open={o} lit={o > 0.3 ? 0.9 * lit : 0.2} t={t} c="#e2d8c2" />)}
    <Rug at={[0, 0.005, 0]} w={0.9} d={6} c="#5a3a3e" c2="#c9b58e" />
    <Picture at={[1.14, 1.6, 1.6]} rot={-Math.PI / 2} w={0.5} h={0.4} c="#6a7a5a" />
    <Picture at={[-1.14, 1.6, -0.4]} rot={Math.PI / 2} w={0.4} h={0.5} c="#8a6a5a" />
    <mesh position={[0, 2.58, -1]} material={lit > 0 ? G('#ffe0b0') : M('#888')}><sphereGeometry args={[0.12, 12, 8]} /></mesh>
    {lit > 0 && <pointLight position={[0, 2.3, -1]} intensity={4 * lit} distance={7} decay={1.5} color="#ffd8a8" />}
    <mesh position={[0, 0.5, -4.4]} material={M('#4a3828')}><boxGeometry args={[0.9, 1.0, 0.4]} /></mesh>
  </group>
);
export const SewCorner: React.FC<{ t: number; run?: number; made?: number }> = ({ t, run = 1, made = 0.5 }) => (
  <group>
    <Room w={5} d={5} h={2.7} wall="plank" wallC="#6a6270" floorC="#5e4a36" t={t} window={{ x: -1.2, moon: true, w: 1.0, h: 1.0 }} beams={false} />
    <Table at={[0, 0, -1.2]} w={1.6} d={0.9} c="#5e4834" />
    <SewingMachine at={[0.05, 0.78, -1.3]} t={t} run={run} />
    <ScrapBasket at={[1.2, 0, -1.3]} t={t} />
    <ButtonJar at={[-0.55, 0.78, -1.05]} />
    <Spool at={[-0.35, 0.78, -1.45]} /><Spool at={[-0.28, 0.78, -1.38]} c="#3f7a3a" /><Spool at={[-0.42, 0.78, -1.32]} c="#e3dcc6" />
    <Sock at={[0.5, 0.79, -0.95]} rot={[0, 0.4, 0]} /><Sock at={[-0.3, 0.79, -0.9]} rot={[0, -0.3, 0]} striped /><Sock at={[0.1, 0.79, -0.85]} rot={[0, 0.1, 0]} striped />
    <Chair at={[0, 0, -0.4]} rot={Math.PI} c="#5a4630" />
    <mesh position={[0.55, 1.15, -1.45]} material={M('#d8cdb6')}><cylinderGeometry args={[0.07, 0.12, 0.14, 12, 1, true]} /></mesh>
    <pointLight position={[0.5, 1.1, -1.3]} intensity={3.2} distance={5} decay={1.5} color="#ffc890" />
    <Halo at={[0.55, 1.12, -1.4]} r={0.4} c="#ffc890" o={0.18} t={t} />
    <Picture at={[1.2, 1.7, -2.45]} w={0.5} h={0.6} c="#8a7a5a" />
    <Shelf at={[-2.35, 0, -0.4]} rot={Math.PI / 2} w={1.2} h={1.8} rows={4} seed={9} />
  </group>
);
export const Kitchen: React.FC<{ t: number; night?: boolean }> = ({ t, night = false }) => (
  <group>
    <Room w={6} d={5.4} h={2.7} wall="plank" wallC={night ? '#7a7466' : '#cfc3a2'} floorC="#8a7a64" t={t} window={{ x: 0.4, moon: night, w: 1.4, h: 1.0 }} beams={false} />
    {!night && <><mesh position={[0.4, 1.48, -2.585]} material={G('#fbe8c4')}><boxGeometry args={[1.38, 0.98, 0.01]} /></mesh>
    <pointLight position={[0.4, 1.6, -1.6]} intensity={6} distance={9} decay={1.2} color={KIT.day} />
    <mesh position={[0.4, 0.9, -1.0]} rotation={[1.0, 0, 0]} material={G('#fff0c8', 0.06)}><boxGeometry args={[1.5, 3.0, 0.02]} /></mesh></>}
    <Table at={[0, 0, 0]} w={1.6} d={1.0} c="#a08060" />
    <Chair at={[-0.5, 0, 0.75]} c="#8a6a4a" /><Chair at={[0.6, 0, -0.75]} rot={Math.PI} c="#8a6a4a" />
    <mesh position={[-2.3, 0.45, -2.3]} material={M('#d8d2c0')}><boxGeometry args={[1.2, 0.9, 0.7]} /></mesh>
    <mesh position={[2.3, 0.95, -2.2]} material={M('#e8e4d8', { r: 0.4 })}><boxGeometry args={[0.8, 1.9, 0.7]} /></mesh>
    <mesh position={[0.3, 0.81, 0.1]} material={M('#e8e0d0')}><cylinderGeometry args={[0.09, 0.06, 0.06, 14]} /></mesh>
    <mesh position={[-0.3, 0.84, -0.1]} material={M('#e8a040', { op: 0.8 })}><cylinderGeometry args={[0.04, 0.035, 0.13, 10]} /></mesh>
    <mesh position={[0.0, 0.9, -0.2]} material={M('#c8a040')}><boxGeometry args={[0.2, 0.28, 0.07]} /></mesh>
    {/* high chair */}
    <group position={[1.05, 0, 0.25]}>
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, z], i) => <mesh key={i} position={[x * 0.2, 0.45, z * 0.2]} rotation={[z * 0.08, 0, -x * 0.08]} material={M('#e8e0d0')}><boxGeometry args={[0.04, 0.9, 0.04]} /></mesh>)}
      <mesh position={[0, 0.62, 0]} material={M('#e8e0d0')}><boxGeometry args={[0.38, 0.05, 0.38]} /></mesh>
      <mesh position={[0, 0.82, -0.17]} material={M('#e8e0d0')}><boxGeometry args={[0.38, 0.4, 0.04]} /></mesh>
      <mesh position={[0, 0.78, 0.24]} material={M('#e8e0d0')}><boxGeometry args={[0.44, 0.03, 0.18]} /></mesh>
    </group>
  </group>
);
export const DreamLand: React.FC<{ t: number; ghouls?: number; sd?: number }> = ({ t, ghouls = 3, sd = 1 }) => {
  const q = rng(41);
  return (
    <group>
      <Ground flat={30} c="#3a2f5a" hill={0.8} seed={4} />
      {Array.from({ length: 14 }, (_, i) => { const x = (q() - 0.5) * 22, z = -3 - q() * 14, s = 0.5 + q() * 1.4; const C = ['#c8a040', '#5f7aa2', '#9a6a7a', '#6f8a6a', '#d9ccb0']; return <mesh key={i} position={[x, s / 2, z]} rotation={[0, q() * 2, 0]} material={M(C[i % C.length])}><boxGeometry args={[s, s, s]} /></mesh>; })}
      <mesh position={[3, 7, -22]} rotation={[0, 0, 0.3]} material={G('#f4e6c0')}><circleGeometry args={[2.2, 24]} /></mesh>
      <mesh position={[3.9, 7.5, -21.9]} material={G('#3a2f5a')}><circleGeometry args={[2.0, 24]} /></mesh>
      <Halo at={[3, 7, -21]} r={4} c="#f4e6c0" o={0.18} t={t} />
      <Flakes t={t} n={120} box={[-8, 8, 0, 6, -10, 4]} kind="dust" />
      {Array.from({ length: ghouls }, (_, i) => <Shade key={i} kind="ghoul" at={[(i - (ghouls - 1) / 2) * 2.6 + sway(t, 6, 0.3, i + sd), 0, -4.2 - (i % 2) * 1.5]} rot={0.2 * (i - 1)} t={t} s={1.15} o={0.82} seed={i + sd} />)}
      <Mist t={t} n={6} area={[-10, 10, -10, 3]} y={0.3} o={0.12} c="#7a62a8" size={7} seed={sd} />
      <pointLight position={[-3, 4, 4]} intensity={4} distance={30} decay={1.2} color="#c8b8ff" />
    </group>
  );
};
export const Street: React.FC<{ t: number; dusk?: number }> = ({ t, dusk = 1 }) => (
  <group>
    <Ground flat={26} c="#1e2232" hill={0.4} />
    <mesh position={[0, 0.006, 0]} rotation={[-Math.PI / 2, 0, 0]} material={M('#2c2e36')}><planeGeometry args={[6, 80]} /></mesh>
    {Array.from({ length: 10 }, (_, i) => <mesh key={i} position={[0, 0.01, -30 + i * 6]} rotation={[-Math.PI / 2, 0, 0]} material={M('#b8b4a0')}><planeGeometry args={[0.12, 2]} /></mesh>)}
    {[-1, 1].map((s) => [0, 1, 2, 3].map((i) => <House key={s + '_' + i} at={[s * 9, 0, -24 + i * 11]} rot={s > 0 ? -Math.PI / 2 : Math.PI / 2} t={t} c={['#8a8fa8', '#9a8a7a', '#7a8a8a', '#8a7a8a'][(i + (s > 0 ? 1 : 0)) % 4]} />))}
    {[-1, 1].map((s) => [0, 1, 2].map((i) => <StreetLamp key={s + 'l' + i} at={[s * 3.6, 0, -20 + i * 14]} t={t} />))}
    {Array.from({ length: 12 }, (_, i) => <mesh key={'pool' + i} position={[(i % 2 ? 1.6 : -1.6), 0.009, -26 + i * 3.4]} rotation={[-Math.PI / 2, 0, 0]} material={G('#6a74a8', 0.22)}><circleGeometry args={[3.0, 24]} /></mesh>)}
    <Fence from={[-5, 0, -30]} to={[-5, 0, 10]} n={30} h={0.9} c="#3e3a36" />
    {Array.from({ length: 8 }, (_, i) => <Bush key={i} at={[(i % 2 ? 5.2 : -5.6), 0, -26 + i * 5]} s={1.1} t={t} seed={i} c="#1c2a26" />)}
    <Mist t={t} n={5} area={[-10, 10, -30, 8]} y={0.3} o={0.1} c="#3a4266" size={8} />
  </group>
);
export const OtherPlace: React.FC<{ t: number; flash?: number; sd?: number }> = ({ t, flash = 0, sd = 3 }) => {
  const q = rng(53 + sd);
  return (
    <group>
      <Ground flat={30} c="#1c2414" hill={1.2} seed={sd} />
      {Array.from({ length: 16 }, (_, i) => <DeadTree key={i} at={[(q() - 0.5) * 24, 0, -2 - q() * 18]} s={1.2 + q() * 0.9} t={t} seed={i + sd} c="#120f0c" />)}
      {Array.from({ length: 9 }, (_, i) => <Cocoon key={i} at={[(q() - 0.5) * 8, 2.2 + q() * 1.2, -2 - q() * 7]} t={t} s={0.9 + q() * 0.5} seed={i} />)}
      <Beetles t={t} n={70} area={[-3, 3, -3, 3]} seed={sd} />
      <Mist t={t} n={9} area={[-12, 12, -14, 4]} y={0.4} o={0.2} c="#8ab030" size={8} seed={sd} speed={0.5} />
      <pointLight position={[0, 9, -10]} intensity={3 + 14 * flash} distance={40} decay={1.1} color={KIT.sick} />
      <pointLight position={[2, 2, 4]} intensity={2.2} distance={12} decay={1.4} color="#9a7ad0" />
      {flash > 0 && <mesh position={[-4, 9, -24]} rotation={[0, 0, 0.4]} material={G('#d8ff70', 0.5 * flash)}><boxGeometry args={[0.12, 9, 0.1]} /></mesh>}
    </group>
  );
};
export const Closet: React.FC<{ t: number }> = ({ t }) => (
  <group>
    <Room w={3} d={2.6} h={2.5} wall="plank" wallC="#6a5a4a" floorC="#5a4836" t={t} window={null} beams={false} />
    <mesh position={[0, 1.95, -1.0]} rotation={[0, 0, Math.PI / 2]} material={M('#8a8a8a', { m: 0.6 })}><cylinderGeometry args={[0.015, 0.015, 2.8, 6]} /></mesh>
    {[-1.1, -0.7, -0.3, 0.2, 0.7, 1.1].map((x, i) => <mesh key={i} position={[x, 1.35, -1.0]} material={M(['#4a4f66', '#6a5a72', '#8a7a5a', '#3f5a4a', '#7a6a8a', '#5a4a3a'][i])}><boxGeometry args={[0.3, 1.15, 0.5]} /></mesh>)}
    {[-0.9, -0.3, 0.35].map((x, i) => <mesh key={i} position={[x, 2.18, -1.0]} material={M(['#c8b08a', '#a89070', '#d8c8a8'][i])}><boxGeometry args={[0.5, 0.26, 0.4]} /></mesh>)}
    <mesh position={[0.9, 2.2, -0.95]} material={M('#b8a080')}><boxGeometry args={[0.36, 0.2, 0.3]} /></mesh>
    <mesh position={[0.2, 0.15, -0.8]} material={M('#6a3a2a')}><boxGeometry args={[0.4, 0.3, 0.3]} /></mesh>
    <pointLight position={[0, 2.0, 1.2]} intensity={4} distance={6} decay={1.5} color={KIT.day} />
  </group>
);
export const SisterRoom: React.FC<{ t: number }> = ({ t }) => (
  <group>
    <Room w={4.4} d={4.4} h={2.6} wall="plank" wallC="#6a5a80" floorC="#5a4836" t={t} window={{ x: 1.0, moon: true, w: 0.8, h: 0.9 }} beams={false} />
    <Wallpaper at={[0, 0, -2.16]} w={4.3} h={2.58} />
    <Bed at={[-1.1, 0, -0.9]} rot={0} t={t} c="#e8e0d0" blanket="#9a8ab0" bump={0} w={0.95} />
    <PatchQuilt at={[-1.1, 0, -0.9]} t={t} w={0.95} lump={0.8} fold={0.2} />
    <NightLight at={[0.2, 0.32, -2.14]} t={t} on={0.8} />
    <Nightstand at={[-0.25, 0, -1.8]} t={t} />
    <ToyBox at={[1.4, 0, 0.6]} rot={-0.6} open={0.1} />
    <Rug at={[0.2, 0.005, 0.4]} w={1.4} d={1.1} c="#7b6a96" c2="#d9ccb0" />
    <Picture at={[-1.1, 1.65, -2.12]} w={0.4} h={0.3} c="#c9b58e" />
  </group>
);
export const StudyDesk: React.FC<{ t: number; dorm?: boolean; fill?: number }> = ({ t, dorm = false, fill = 0.4 }) => (
  <group>
    <Room w={4} d={4} h={2.6} wall={dorm ? 'brick' : 'plank'} wallC={dorm ? '#6a6a72' : '#56607f'} floorC="#5a4836" t={t} window={{ x: 1.2, moon: true, w: 0.9, h: 1.0 }} beams={false} />
    <Table at={[0, 0, -1.4]} w={1.4} d={0.7} c={dorm ? '#4a4a52' : '#6a5238'} />
    <Chair at={[0, 0, -0.7]} rot={Math.PI} c="#3a3a40" />
    <ToothTin at={[0.25, 0.78, -1.4]} t={t} fill={fill} />
    {Array.from({ length: 4 }, (_, i) => <mesh key={i} position={[-0.45 + i * 0.07, 0.9, -1.62]} material={M(['#7b6a96', '#5f7aa2', '#9a6a7a', '#6f8a6a'][i])}><boxGeometry args={[0.05, 0.26, 0.2]} /></mesh>)}
    <mesh position={[-0.2, 0.8, -1.3]} rotation={[-Math.PI / 2, 0, 0.2]} material={M('#efe6cf')}><planeGeometry args={[0.3, 0.22]} /></mesh>
    <mesh position={[0.55, 1.0, -1.55]} material={M(dorm ? '#2a2a30' : '#d8cdb6')}><cylinderGeometry args={[0.05, 0.09, 0.12, 10, 1, true]} /></mesh>
    <pointLight position={[0.5, 1.05, -1.3]} intensity={2.8} distance={4} decay={1.5} color="#ffd0a0" />
    {dorm && <Bed at={[-1.4, 0, 0.6]} rot={Math.PI} t={t} c="#3a3a40" blanket="#4a4f66" bump={0} w={0.95} />}
    {!dorm && <Shelf at={[-1.85, 0, -0.6]} rot={Math.PI / 2} w={1.0} h={1.6} rows={3} seed={12} />}
  </group>
);
export const Apartment: React.FC<{ t: number; lamp?: number; dark?: boolean }> = ({ t, lamp = 1, dark = false }) => (
  <group>
    <Room w={6.4} d={6} h={2.6} wall="plank" wallC="#3e4256" floorC="#4a3a2e" t={t} window={{ x: 1.6, moon: true, w: 1.6, h: 1.2 }} beams={false} />
    {/* city window: far lit windows */}
    {Array.from({ length: 12 }, (_, i) => <mesh key={i} position={[1.0 + (i % 4) * 0.34, 1.1 + Math.floor(i / 4) * 0.3, -3.05]} material={G(i % 3 ? '#3a4266' : '#e8c890')}><boxGeometry args={[0.16, 0.12, 0.01]} /></mesh>)}
    <mesh position={[-1.9, 0.45, -2.6]} material={M('#4a4a52')}><boxGeometry args={[2.2, 0.9, 0.7]} /></mesh>
    <mesh position={[-1.9, 0.92, -2.6]} material={M('#8a8a8a', { r: 0.4 })}><boxGeometry args={[2.25, 0.05, 0.75]} /></mesh>
    <mesh position={[-1.5, 0.95, -2.6]} material={M('#b8b8bc', { m: 0.6, r: 0.3 })}><boxGeometry args={[0.5, 0.02, 0.4]} /></mesh>
    <Dentures at={[-2.4, 0.945, -2.45]} t={t} />
    <mesh position={[-2.7, 1.12, -2.5]} material={M('#d8d0c0')}><cylinderGeometry args={[0.07, 0.07, 0.35, 12]} /></mesh>
    {/* couch */}
    <group position={[0.5, 0, 0.6]} rotation={[0, Math.PI, 0]}>
      <Ink px={2.4}><mesh position={[0, 0.25, 0]} material={M('#5a5f7a', { smooth: true })}><boxGeometry args={[2.0, 0.42, 0.9]} /></mesh><mesh position={[0, 0.62, -0.38]} material={M('#5a5f7a', { smooth: true })}><boxGeometry args={[2.0, 0.6, 0.2]} /></mesh>{[-1, 1].map((s) => <mesh key={s} position={[s * 0.95, 0.48, 0]} material={M('#4e5370')}><boxGeometry args={[0.18, 0.4, 0.9]} /></mesh>)}</Ink>
    </group>
    <mesh position={[0.5, 0.25, -0.4]} material={M('#3a2c22')}><boxGeometry args={[0.9, 0.06, 0.5]} /></mesh>
    {/* coat hook by the door (right wall) */}
    <Door at={[3.15, 0, 1.6]} rot={-Math.PI / 2} open={0} lit={0.2} t={t} c="#3a3a44" />
    <mesh position={[3.15, 1.7, 0.7]} material={M('#3a2c22')}><boxGeometry args={[0.04, 0.06, 0.5]} /></mesh>
    <Picture at={[-0.6, 1.6, -2.96]} w={0.7} h={0.5} c="#4a5a6a" />
    <mesh position={[-2.6, 0, 1.6]} material={M('#2a2a30')}><boxGeometry args={[0.4, 0.02, 0.4]} /></mesh>
    <Bush at={[-2.6, 0.0, 1.6]} s={0.5} t={t} c="#2a4030" />
    {lamp > 0 && <><mesh position={[1.8, 1.3, 0.9]} material={M('#e8d8b8', { e: '#ffd8a0', ei: 0.5 })}><cylinderGeometry args={[0.12, 0.2, 0.24, 14, 1, true]} /></mesh><mesh position={[1.8, 0.6, 0.9]} material={M('#2a2a30')}><cylinderGeometry args={[0.015, 0.015, 1.2, 6]} /></mesh><pointLight position={[1.8, 1.25, 0.9]} intensity={(dark ? 2.2 : 4) * lamp} distance={6} decay={1.5} color="#ffd0a0" /><Halo at={[1.8, 1.28, 0.9]} r={0.45} c="#ffd0a0" o={0.14 * lamp} t={t} /></>}
  </group>
);
export const Garage: React.FC<{ t: number; tubes?: number; door?: number; keys?: boolean }> = ({ t, tubes = 1, door = 0, keys = false }) => (
  <group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} material={TM('concrete', TEX.concrete)}><planeGeometry args={[30, 30]} /></mesh>
    <mesh position={[0, 2.8, 0]} rotation={[Math.PI / 2, 0, 0]} material={M('#3a3c40')}><planeGeometry args={[30, 30]} /></mesh>
    {[-6, 0, 6].map((x) => [-8, -2, 4].map((z) => <mesh key={x + '_' + z} position={[x, 1.4, z]} material={TM('concrete', TEX.concrete)}><boxGeometry args={[0.6, 2.8, 0.6]} /></mesh>))}
    {[-4, -1, 2, 5].map((z, i) => <mesh key={i} position={[-3, 0.01, z]} rotation={[-Math.PI / 2, 0, 0]} material={M('#d8d4b8')}><planeGeometry args={[2.6, 0.08]} /></mesh>)}
    <Car at={[-1.6, 0, -2.6]} rot={Math.PI / 2} c="#5a3a3a" door={door} />
    <Car at={[-4.4, 0, 2.6]} rot={-Math.PI / 2} c="#3a4a5a" />
    <Car at={[3.6, 0, -6]} rot={Math.PI / 2} c="#4a4a42" />
    {keys && <Keys at={[-0.3, 0.01, -1.4]} rot={0.6} />}
    {[[-3, -5], [2, -5], [-3, 1], [2, 1]].map(([x, z], i) => <group key={i}><mesh position={[x, 2.74, z]} material={tubes > 0 && i !== 2 ? G(KIT.tube) : M('#555')}><boxGeometry args={[1.2, 0.05, 0.12]} /></mesh>{tubes > 0 && i !== 2 && <pointLight position={[x, 2.5, z]} intensity={3.4 * tubes * (i === 1 ? 0.9 + 0.1 * Math.sin(t * 0.8) : 1)} distance={8} decay={1.5} color={KIT.tube} />}</group>)}
    <mesh position={[0, 1.5, -11]} material={M('#2a2c30')}><boxGeometry args={[30, 3, 0.3]} /></mesh>
    <Mist t={t} n={4} area={[-8, 8, -10, 6]} y={0.4} o={0.06} c="#8aa098" size={6} />
  </group>
);
export const _kit = { noise1, ss };
