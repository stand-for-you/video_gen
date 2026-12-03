import React from 'react';
import * as THREE from 'three';
import { V3, M, G, ss, sway, rng, lerp, clamp } from './k3/core';
import { Mist, Halo, Flakes, Ground } from './k3/World';
import { Door } from './k3/Build';
import { Room, Table, Chair, Shelf, Rug, Bed, Stairs } from './k3/Interior';
import { P3 } from './k3/Person';
import { Ink } from './k3/InkLine';
import { CAST3 } from './Cast3D';
// =============================================================================================================
//  STORY KIT v - "The Glenmont Metro" ("Red Line"). Copied from src/KitTemplate.tsx and filled in.
//  Palette: warm-grey concrete + cream station tile + the bronze-brown of a 1970s metro, cold white strip light,
//  a dusty office beige; the mind-void is ink-blue with drifting colour. ONE red accent: THE RED LINE (the train's
//  stripe, the route line on the map) and the red second hand of every clock. Camera habit: the frozen-moment truck
//  (slow sideways tracking past things hanging still in the air). Chapter card: a metro pylon panel "STATION n".
//  NO CREATURE: the enemy is time. Night shapes are faceless shadows only (one-creature law kept by having none).
// =============================================================================================================
export const KIT = {
  concrete: '#8a8478', tile: '#d9cdb4', bronze: '#6a4a30', strip: '#e8f0f4', office: '#cfc4ae',
  night: '#141a2c', fog: '#1f2638', voidC: '#0d1026', red: '#c8302a',
};
export const NOAH: P3 = { ...CAST3.noah, name: 'Noah' };
export const NOAH_HOME: P3 = { ...CAST3.noah, name: 'Noah', top: 'shirt', topC: '#5a6a7a' };
export const ASSIST: P3 = { ...CAST3.mira, name: 'the assistant', top: 'coat', topC: '#eef0ea', inner: '#9ab0c0', bottom: 'trousers', botC: '#3a4050' };
export const COMMUTERS: P3[] = [
  { ...CAST3.tom, name: 'commuter', top: 'coat', topC: '#3a3a44', acc: [] }, { ...CAST3.agnes, name: 'commuter', top: 'coat', topC: '#6a4a52' },
  { ...CAST3.dale, name: 'commuter', top: 'jacket', topC: '#2e4050', acc: [] }, { ...CAST3.sam, name: 'commuter', top: 'hoodie', topC: '#4a5a3a' },
  { ...CAST3.rose, name: 'commuter', top: 'coat', topC: '#5a5068' }, { ...CAST3.elias, name: 'commuter', top: 'coat', topC: '#4a4038', acc: [] },
];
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

export const Picture: React.FC<{ at: V3; rot?: number; w?: number; h?: number; tex?: () => THREE.Texture; c?: string }> = ({ at, rot = 0, w = 0.5, h = 0.38, tex, c = '#8a8070' }) => (
  <group position={at} rotation={[0, rot, 0]}><mesh material={M('#3a2c22')}><boxGeometry args={[w + 0.05, h + 0.05, 0.02]} /></mesh><mesh position={[0, 0, 0.012]} material={tex ? TM('pic' + w + h, tex) : M(c)}><planeGeometry args={[w, h]} /></mesh></group>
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
export const Wallpaper: React.FC<{ at: V3; rot?: number; w: number; h: number }> = ({ at, rot = 0, w, h }) => (
  <mesh position={[at[0], at[1] + h / 2, at[2]]} rotation={[0, rot, 0]} material={TM('wallpaper', TEX.wallpaper)}><planeGeometry args={[w, h]} /></mesh>
);
// ---- textures (drawn once, cached)
const txt = (x: CanvasRenderingContext2D, s: string, X: number, Y: number, px: number, c = '#fff', f = 'bold') => { x.fillStyle = c; x.font = `${f} ${px}px Helvetica, Arial, sans-serif`; x.fillText(s, X, Y); };
export const TEX = {
  wallpaper: () => canvasTex('office', 256, 256, (x, w, h) => { x.fillStyle = KIT.office; x.fillRect(0, 0, w, h); speck(x, w, h, 2500, '#8a7e68', 0.18); x.fillStyle = '#b8ac94'; x.fillRect(0, 150, w, 4); }, [3, 1.2]),
  tile: () => canvasTex('tile', 256, 256, (x, w, h) => { x.fillStyle = KIT.tile; x.fillRect(0, 0, w, h); x.strokeStyle = '#a89c84'; x.lineWidth = 2; for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(i * 32, 0); x.lineTo(i * 32, h); x.stroke(); x.beginPath(); x.moveTo(0, i * 32); x.lineTo(w, i * 32); x.stroke(); } speck(x, w, h, 1500, '#6a5e48', 0.16); }, [8, 2]),
  floor: () => canvasTex('pfloor', 256, 256, (x, w, h) => { x.fillStyle = '#8a4a36'; x.fillRect(0, 0, w, h); x.strokeStyle = '#5a3022'; x.lineWidth = 3; for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) { const cx = c * 48 + (r % 2) * 24, cy = r * 42; x.beginPath(); for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; x.lineTo(cx + 24 * Math.cos(a), cy + 24 * Math.sin(a)); } x.closePath(); x.stroke(); } speck(x, w, h, 2000, '#2a1a12', 0.2); }, [10, 4]),
  coffer: () => canvasTex('coffer', 256, 256, (x, w, h) => { x.fillStyle = '#7a7468'; x.fillRect(0, 0, w, h); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.fillStyle = '#4e4a42'; x.fillRect(i * 64 + 10, j * 64 + 10, 44, 44); x.fillStyle = '#3a372f'; x.fillRect(i * 64 + 18, j * 64 + 18, 28, 28); } speck(x, w, h, 1200, '#2a2822', 0.2); }, [12, 3]),
  ad: () => canvasTex('ad', 256, 384, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#2e4a6a'); g.addColorStop(1, '#d8c8a0'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = '#f4e8c8'; x.beginPath(); x.arc(170, 120, 55, 0, 7); x.fill(); txt(x, 'SLEEP', 24, 260, 54, '#fff'); txt(x, 'BETTER', 24, 316, 54, '#fff'); txt(x, 'TONIGHT', 24, 360, 30, '#1a2a3a'); }),
  ad2: () => canvasTex('ad2', 256, 384, (x, w, h) => { x.fillStyle = '#e8dcc0'; x.fillRect(0, 0, w, h); x.fillStyle = '#3a5a3a'; x.fillRect(0, 0, w, 150); txt(x, 'TIME IS', 20, 220, 50, '#2a2a2a'); txt(x, 'MONEY', 20, 280, 62, '#2a2a2a'); txt(x, 'Save 20% today', 20, 340, 22, '#4a4a4a', 'normal'); }),
  sign: () => canvasTex('gsign', 512, 96, (x, w, h) => { x.fillStyle = '#2a2622'; x.fillRect(0, 0, w, h); txt(x, 'GLENMONT', 40, 66, 52, '#f2efe6'); x.fillStyle = KIT.red; x.beginPath(); x.arc(420, 48, 26, 0, 7); x.fill(); txt(x, 'RD', 404, 58, 26, '#fff'); }),
  status: () => canvasTex('gstatus', 512, 128, (x, w, h) => { x.fillStyle = '#0a0a0c'; x.fillRect(0, 0, w, h); txt(x, 'RD  GLENMONT', 20, 52, 34, '#ffb03a'); txt(x, 'NEXT TRAIN  20 MIN', 20, 104, 38, '#ffb03a'); }),
  maze: () => canvasTex('maze', 256, 256, (x, w, h) => { x.fillStyle = '#f2ecdc'; x.fillRect(0, 0, w, h); x.strokeStyle = '#2a2a2a'; x.lineWidth = 3; const r = rng(4); for (let i = 0; i < 16; i++) for (let j = 0; j < 16; j++) { x.beginPath(); if (r() > 0.5) { x.moveTo(i * 16, j * 16); x.lineTo(i * 16 + 16, j * 16); } else { x.moveTo(i * 16, j * 16); x.lineTo(i * 16, j * 16 + 16); } x.stroke(); } x.strokeStyle = KIT.red; x.lineWidth = 4; x.beginPath(); x.moveTo(4, 4); x.lineTo(60, 40); x.lineTo(120, 30); x.lineTo(180, 140); x.lineTo(250, 250); x.stroke(); }),
  slide: () => canvasTex('slide', 256, 160, (x, w, h) => { x.fillStyle = '#20283a'; x.fillRect(0, 0, w, h); const C = ['#c8a040', '#6a9ac8', '#c86a6a', '#6ac88a']; for (let i = 0; i < 4; i++) { x.fillStyle = C[i]; x.fillRect(16 + i * 60, 30 + (i % 2) * 40, 44, 44); } txt(x, '7  /  10', 90, 150, 18, '#fff', 'normal'); }),
  mag: () => canvasTex('mags', 192, 256, (x, w, h) => { x.fillStyle = '#c8302a'; x.fillRect(0, 0, w, 60); x.fillStyle = '#e8e0d0'; x.fillRect(0, 60, w, h); x.fillStyle = '#5a6a8a'; x.fillRect(20, 80, w - 40, 120); txt(x, 'MIND', 12, 46, 40, '#fff'); }),
  map: () => canvasTex('rmap', 512, 160, (x, w, h) => { x.fillStyle = '#efe9dc'; x.fillRect(0, 0, w, h); x.strokeStyle = KIT.red; x.lineWidth = 12; x.beginPath(); x.moveTo(20, 80); x.lineTo(490, 80); x.stroke(); for (let i = 0; i < 8; i++) { x.fillStyle = '#fff'; x.beginPath(); x.arc(40 + i * 62, 80, 9, 0, 7); x.fill(); x.strokeStyle = '#222'; x.lineWidth = 3; x.stroke(); } txt(x, 'GLENMONT', 400, 120, 18, '#222'); txt(x, 'RED LINE', 20, 36, 26, KIT.red); }),
  clock: () => canvasTex('clockface', 256, 256, (x, w, h) => { x.fillStyle = '#f6f2e8'; x.beginPath(); x.arc(128, 128, 124, 0, 7); x.fill(); x.fillStyle = '#222'; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; x.save(); x.translate(128 + 104 * Math.sin(a), 128 - 104 * Math.cos(a)); x.rotate(a); x.fillRect(-3, -12, 6, 24); x.restore(); } }),
};
// ---- props
export const WallClock: React.FC<{ at: V3; rot?: number; t: number; hm?: [number, number]; secK?: number; r?: number }> = ({ at, rot = 0, t, hm = [10, 23], secK = 1, r = 0.28 }) => {
  const sec = (t * secK) * (Math.PI / 30); const mn = (hm[1] / 60) * Math.PI * 2; const hr = ((hm[0] % 12) / 12 + hm[1] / 720) * Math.PI * 2;
  return (
    <group position={at} rotation={[0, rot, 0]}>
      <mesh rotation={[Math.PI / 2, 0, 0]} material={M('#2a2a2e', { m: 0.4 })}><cylinderGeometry args={[r + 0.03, r + 0.03, 0.05, 32]} /></mesh>
      <mesh position={[0, 0, 0.028]} material={TM('clockface', TEX.clock)}><circleGeometry args={[r, 32]} /></mesh>
      <mesh position={[0, 0, 0.034]} rotation={[0, 0, -hr]}><boxGeometry args={[0.02, r * 0.55, 0.006]} /><meshStandardMaterial color="#1a1a1a" /></mesh>
      <mesh position={[0, 0, 0.038]} rotation={[0, 0, -mn]}><boxGeometry args={[0.014, r * 0.85, 0.006]} /><meshStandardMaterial color="#1a1a1a" /></mesh>
      <group position={[0, 0, 0.042]} rotation={[0, 0, -sec]}><mesh position={[0, r * 0.38, 0]} material={M(KIT.red)}><boxGeometry args={[0.006, r * 0.9, 0.004]} /></mesh></group>
    </group>
  );
};
export const Bench: React.FC<{ at: V3; rot?: number; w?: number }> = ({ at, rot = 0, w = 2.2 }) => (
  <group position={at} rotation={[0, rot, 0]}><Ink px={2.6}>
    <mesh position={[0, 0.44, 0]} material={M('#a49c8c')}><boxGeometry args={[w, 0.12, 0.6]} /></mesh>
    {[-1, 1].map((s) => <mesh key={s} position={[s * (w / 2 - 0.25), 0.2, 0]} material={M('#8a8274')}><boxGeometry args={[0.3, 0.4, 0.5]} /></mesh>)}
  </Ink></group>
);
export const Couch: React.FC<{ at: V3; rot?: number; c?: string; w?: number }> = ({ at, rot = 0, c = '#6a5a4a', w = 2.0 }) => (
  <group position={at} rotation={[0, rot, 0]}><Ink px={2.4}>
    <mesh position={[0, 0.25, 0]} material={M(c, { smooth: true })}><boxGeometry args={[w, 0.42, 0.9]} /></mesh>
    <mesh position={[0, 0.62, -0.38]} material={M(c, { smooth: true })}><boxGeometry args={[w, 0.6, 0.2]} /></mesh>
    {[-1, 1].map((s) => <mesh key={s} position={[s * (w / 2 - 0.08), 0.48, 0]} material={M(c)}><boxGeometry args={[0.18, 0.4, 0.9]} /></mesh>)}
    {[-0.45, 0.45].map((x, i) => <mesh key={i} position={[x * w / 2, 0.5, 0.02]} scale={[1, 0.35, 0.9]} material={M(c, { smooth: true })}><sphereGeometry args={[0.42, 14, 10]} /></mesh>)}
  </Ink></group>
);
export const Magazine: React.FC<{ at: V3; rot?: V3; s?: number }> = ({ at, rot = [-Math.PI / 2, 0, 0], s = 1 }) => (
  <mesh position={at} rotation={rot} scale={[s, s, s]} material={TM('mags', TEX.mag)}><planeGeometry args={[0.22, 0.29]} /></mesh>
);
// a book in the air: it turns slowly and drifts (the falling-thing clock)
export const FlyBook: React.FC<{ at: V3; t: number; spin?: number; c?: string }> = ({ at, t, spin = 0.25, c = '#6a2a24' }) => (
  <group position={at} rotation={[t * spin, t * spin * 1.7, t * spin * 0.6]}>
    <mesh material={M(c)}><boxGeometry args={[0.16, 0.04, 0.24]} /></mesh>
    <mesh position={[0.005, 0, 0]} material={M('#efe6cf')}><boxGeometry args={[0.15, 0.032, 0.23]} /></mesh>
  </group>
);
export const Ball: React.FC<{ at: V3; c: string; r?: number }> = ({ at, c, r = 0.045 }) => <mesh position={at} material={M(c, { r: 0.4, smooth: true })}><sphereGeometry args={[r, 14, 10]} /></mesh>;
export const Coin: React.FC<{ at: V3; t: number; seed?: number }> = ({ at, t, seed = 1 }) => <mesh position={at} rotation={[t * 0.8 + seed, seed, t * 0.5]} material={M('#c8b070', { m: 0.8, r: 0.3 })}><cylinderGeometry args={[0.013, 0.013, 0.003, 14]} /></mesh>;
export const PillBottle: React.FC<{ at: V3 }> = ({ at }) => (
  <group position={at}><mesh position={[0, 0.05, 0]} material={M('#d0782a', { op: 0.8, r: 0.2 })}><cylinderGeometry args={[0.03, 0.03, 0.1, 14]} /></mesh><mesh position={[0, 0.105, 0]} material={M('#f2f0ea')}><cylinderGeometry args={[0.033, 0.033, 0.02, 14]} /></mesh><mesh position={[0, 0.05, 0.031]} material={M('#f4f0e0')}><planeGeometry args={[0.04, 0.05]} /></mesh></group>
);
export const Phone: React.FC<{ at: V3; rot?: V3; glow?: number }> = ({ at, rot = [0, 0, 0], glow = 1 }) => (
  <group position={at} rotation={rot}><mesh material={M('#1a1a1e')}><boxGeometry args={[0.075, 0.15, 0.008]} /></mesh><mesh position={[0, 0, 0.005]} material={G('#cfe0ff')}><planeGeometry args={[0.066, 0.13]} /></mesh>{glow > 0 && <pointLight position={[0, 0, 0.15]} intensity={0.6 * glow} distance={1.2} decay={1.6} color="#cfe0ff" />}</group>
);
export const Panel: React.FC<{ at: V3; rot?: number; w: number; h: number; tex: () => THREE.Texture; k: string; lit?: number }> = ({ at, rot = 0, w, h, tex, k, lit = 0.35 }) => (
  <group position={at} rotation={[0, rot, 0]}><mesh material={M('#2a2622')}><boxGeometry args={[w + 0.08, h + 0.08, 0.05]} /></mesh><mesh position={[0, 0, 0.03]} material={TM(k, tex, { e: '#ffffff', ei: lit })}><planeGeometry args={[w, h]} /></mesh></group>
);
// the red-line train: one long car with its red stripe, lit windows and doors
export const Train: React.FC<{ at: V3; t: number; n?: number; speed?: number; rot?: number }> = ({ at, t, n = 3, speed = 0, rot = 0 }) => (
  <group position={[at[0] + speed * t, at[1], at[2]]} rotation={[0, rot, 0]}>
    {Array.from({ length: n }, (_, c) => (
      <group key={c} position={[c * 23, 0, 0]}><Ink px={2.6}>
        <mesh position={[0, 1.55, 0]} material={M('#b8b4ac', { r: 0.4, m: 0.4 })}><boxGeometry args={[22.5, 2.9, 3.0]} /></mesh>
      </Ink>
        <mesh position={[0, 0.55, -1.51]} material={M('#6a5a48')}><boxGeometry args={[22.5, 0.2, 0.02]} /></mesh>
        <mesh position={[0, 2.62, -1.51]} material={M(KIT.red)}><boxGeometry args={[22.5, 0.16, 0.02]} /></mesh>
        {Array.from({ length: 7 }, (_, i) => <mesh key={i} position={[-9.5 + i * 3.2, 1.85, -1.52]} material={G('#f4f0d8')}><boxGeometry args={[1.7, 0.8, 0.02]} /></mesh>)}
        {[-6, 0, 6].map((x, i) => <mesh key={'d' + i} position={[x, 1.3, -1.525]} material={M('#9a968c', { m: 0.4 })}><boxGeometry args={[1.4, 2.0, 0.02]} /></mesh>)}
      </group>))}
    <pointLight position={[0, 2.4, -3.2]} intensity={10} distance={10} decay={1.4} color="#fff0c8" />
  </group>
);
export const Pylon: React.FC<{ at: V3; t: number }> = ({ at, t }) => (
  <group position={at}><Ink px={2.6}><mesh position={[0, 1.6, 0]} material={M(KIT.bronze)}><boxGeometry args={[0.45, 3.2, 0.45]} /></mesh></Ink>
    <mesh position={[0, 2.9, 0.23]} material={G('#f2efe6')}><boxGeometry args={[0.36, 0.36, 0.01]} /></mesh>
    <mesh position={[0, 2.5, 0.23]} material={M(KIT.red)}><boxGeometry args={[0.36, 0.08, 0.01]} /></mesh>
    <Halo at={[0, 2.9, 0.3]} r={0.4} c="#fff4e0" o={0.12} t={t} /></group>
);
export const Escalator: React.FC<{ from: V3; to: V3; t: number; w?: number }> = ({ from, to, t, w = 1.1 }) => {
  const dx = to[0] - from[0], dy = to[1] - from[1]; const L = Math.hypot(dx, dy); const a = Math.atan2(dy, dx);
  const mid: V3 = [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2, from[2]];
  return (
    <group position={mid} rotation={[0, 0, a]}>
      <mesh material={M('#5a5650', { m: 0.4 })}><boxGeometry args={[L, 0.12, w]} /></mesh>
      {Array.from({ length: Math.floor(L / 0.4) }, (_, i) => <mesh key={i} position={[-L / 2 + ((i * 0.4 + t * 0.05) % L), 0.07, 0]} material={M('#3a3834', { m: 0.5 })}><boxGeometry args={[0.04, 0.02, w - 0.1]} /></mesh>)}
      {[-1, 1].map((s) => <group key={s}><mesh position={[0, 0.55, s * (w / 2 + 0.08)]} material={M('#c8c0b0', { m: 0.3 })}><boxGeometry args={[L, 1.0, 0.1]} /></mesh><mesh position={[0, 1.08, s * (w / 2 + 0.08)]} material={M('#1a1a1a')}><boxGeometry args={[L, 0.06, 0.12]} /></mesh></group>)}
    </group>
  );
};
export const Turnstile: React.FC<{ at: V3 }> = ({ at }) => (
  <group position={at}><Ink px={2.4}><mesh position={[0, 0.5, 0]} material={M('#8a8a90', { m: 0.5, r: 0.3 })}><boxGeometry args={[0.3, 1.0, 1.2]} /></mesh></Ink>
    <mesh position={[0, 1.01, 0.3]} material={G('#6ad08a')}><boxGeometry args={[0.2, 0.02, 0.12]} /></mesh>
    <mesh position={[0.35, 0.85, 0]} rotation={[0, 0, Math.PI / 2]} material={M('#c8c0b0', { m: 0.5 })}><cylinderGeometry args={[0.03, 0.03, 0.6, 8]} /></mesh></group>
);
export const Orb: React.FC<{ at: V3; t: number; c: string; r?: number; seed?: number }> = ({ at, t, c, r = 0.3, seed = 1 }) => (
  <group position={[at[0] + sway(t, 9, 0.4, seed), at[1] + sway(t, 7, 0.3, seed + 1), at[2]]}><mesh material={G(c, 0.75)}><sphereGeometry args={[r, 16, 12]} /></mesh><Halo at={[0, 0, 0]} r={r * 3} c={c} o={0.25} t={t} seed={seed} /></group>
);
// ---- places
// The Glenmont platform: coffered vault, brick-red hexagon floor, tiled wall with adverts, the bench, the track pit (z > 1.8).
export const Platform: React.FC<{ t: number; train?: number; trainSpeed?: number; crowd?: number; slow?: number; dim?: number }> = ({ t, train = 0, trainSpeed = 0, crowd = 1, slow = 0.05, dim = 1 }) => (
  <group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -1.1]} material={TM('pfloor', TEX.floor)}><planeGeometry args={[40, 5.8]} /></mesh>
    <mesh position={[0, -0.01, 1.7]} rotation={[-Math.PI / 2, 0, 0]} material={M('#c8c0a8')}><planeGeometry args={[40, 0.3]} /></mesh>
    {Array.from({ length: 16 }, (_, i) => <mesh key={i} position={[-15 + i * 2, 0.005, 1.62]} rotation={[-Math.PI / 2, 0, 0]} material={G('#f4e8c0', 0.8)}><circleGeometry args={[0.06, 10]} /></mesh>)}
    <mesh position={[0, -0.7, 1.85]} material={M('#4a4640')}><boxGeometry args={[40, 1.4, 0.1]} /></mesh>
    <mesh position={[0, -1.4, 4]} rotation={[-Math.PI / 2, 0, 0]} material={M('#2a2622')}><planeGeometry args={[40, 4.4]} /></mesh>
    {[3.3, 4.7].map((z) => <mesh key={z} position={[0, -1.3, z]} material={M('#8a8a8a', { m: 0.8, r: 0.3 })}><boxGeometry args={[40, 0.1, 0.08]} /></mesh>)}
    <mesh position={[0, 1.4, -4]} material={TM('tile', TEX.tile)}><planeGeometry args={[40, 2.8]} /></mesh>
    <mesh position={[0, 3.8, -4.02]} material={M('#6a6458')}><planeGeometry args={[40, 2.2]} /></mesh>
    <mesh position={[0, 5.0, 0.5]} rotation={[Math.PI / 2, 0, 0]} material={TM('coffer', TEX.coffer)}><planeGeometry args={[40, 11]} /></mesh>
    <mesh position={[0, 2.4, 6.2]} material={M('#4a463e')}><planeGeometry args={[40, 7.6]} /></mesh>
    <Panel at={[-3.5, 1.5, -3.95]} w={1.0} h={1.5} tex={TEX.ad} k="ad" />
    <Panel at={[3.2, 1.5, -3.95]} w={1.0} h={1.5} tex={TEX.ad2} k="ad2" />
    <Panel at={[9.0, 1.5, -3.95]} w={2.6} h={0.8} tex={TEX.map} k="map" lit={0.25} />
    <Panel at={[0, 2.95, -3.95]} w={2.8} h={0.52} tex={TEX.sign} k="sign" lit={0.2} />
    <group position={[2.6, 3.4, -0.6]}><mesh position={[0, 0.5, 0]} material={M('#2a2a2a')}><boxGeometry args={[0.04, 1.0, 0.04]} /></mesh><Panel at={[0, 0, 0]} w={1.7} h={0.42} tex={TEX.status} k="status" lit={0.6} /></group>
    <Bench at={[0, 0, -2.9]} />
    <Bench at={[-7, 0, -2.9]} />
    <Escalator from={[-15, 4.6, -1.5]} to={[-8.5, 0, -1.5]} t={t} />
    {Array.from({ length: 10 }, (_, i) => <mesh key={'l' + i} position={[-18 + i * 4, 0.05, 1.5]} material={G('#fff4d8', 0.25)}><boxGeometry args={[0.01, 0.01, 0.01]} /></mesh>)}
    {train > 0 && <Train at={[-30 + 40 * train, -1.3, 4.0]} t={t} speed={trainSpeed} />}
    {[-12, -4, 4, 12].map((x, i) => <pointLight key={i} position={[x, 4.2, 0]} intensity={7 * dim} distance={12} decay={1.4} color="#ffe8c8" />)}
    <Mist t={t} n={4} area={[-14, 14, -3.5, 1.5]} y={0.3} o={0.05} c="#8a8070" size={6} />
  </group>
);
export const Waiting: React.FC<{ t: number; secK?: number; hm?: [number, number] }> = ({ t, secK = 0.08, hm = [10, 23] }) => (
  <group>
    <Room w={6} d={5} h={2.8} wall="plank" wallC={KIT.office} floorC="#7a6a56" t={t} window={null} beams={false} />
    <mesh position={[0, 1.4, -2.47]} material={TM('office', TEX.wallpaper)}><planeGeometry args={[5.9, 2.8]} /></mesh>
    <Couch at={[-0.6, 0, -1.6]} c="#5a6a7a" w={2.2} />
    <Table at={[-0.6, 0, -0.45]} w={1.1} d={0.55} h={0.42} c="#7a5a3a" />
    <Magazine at={[-0.85, 0.43, -0.45]} rot={[-Math.PI / 2, 0, 0.2]} /><Magazine at={[-0.45, 0.435, -0.4]} rot={[-Math.PI / 2, 0, -0.3]} /><Magazine at={[-0.6, 0.44, -0.55]} rot={[-Math.PI / 2, 0, 0.9]} />
    <Shelf at={[2.6, 0, -1.4]} rot={-Math.PI / 2} w={1.0} h={1.4} rows={3} seed={5} />
    <WallClock at={[1.4, 2.0, -2.44]} t={t} secK={secK} hm={hm} />
    <Door at={[2.95, 0, 0.9]} rot={-Math.PI / 2} open={0} lit={0.3} t={t} c="#cfc6b0" />
    <mesh position={[-2.97, 1.3, -0.6]} material={G('#d8e8f0')}><boxGeometry args={[0.02, 0.6, 1.4]} /></mesh>
    <group position={[-2.3, 0, -2.0]}><mesh position={[0, 0.2, 0]} material={M('#6a4a32')}><cylinderGeometry args={[0.18, 0.14, 0.4, 12]} /></mesh>{[0, 1, 2, 3, 4].map((i) => <mesh key={i} position={[Math.cos(i * 1.3) * 0.15, 0.6 + i * 0.05, Math.sin(i * 1.3) * 0.15]} rotation={[0.5, i * 1.3, 0.4]} scale={[0.4, 1, 0.12]} material={M('#3a6a3a', { smooth: true })}><sphereGeometry args={[0.25, 8, 6]} /></mesh>)}</group>
    <Picture at={[-1.0, 1.9, -2.44]} w={0.7} h={0.5} c="#8a9aaa" />
    <pointLight position={[0, 2.6, 0]} intensity={6} distance={9} decay={1.3} color="#f8f4ea" />
  </group>
);
export const TestRoom: React.FC<{ t: number; slide?: boolean }> = ({ t, slide = true }) => (
  <group>
    <Room w={6} d={5.4} h={2.8} wall="plank" wallC="#c8ccc4" floorC="#8a8a80" t={t} window={null} beams={false} />
    <Table at={[0.6, 0, -1.4]} w={1.6} d={0.8} c="#d8d8d0" />
    <Panel at={[-1.4, 1.6, -2.66]} w={1.1} h={1.1} tex={TEX.maze} k="maze" lit={0.15} />
    {slide && <Panel at={[1.4, 1.7, -2.66]} w={1.6} h={1.0} tex={TEX.slide} k="slide" lit={0.6} />}
    <WallClock at={[2.85, 2.1, 0]} rot={-Math.PI / 2} t={t} secK={0.06} hm={[11, 5]} r={0.22} />
    <mesh position={[0.3, 0.8, -1.3]} material={M('#f0ece0')}><boxGeometry args={[0.3, 0.01, 0.4]} /></mesh>
    <mesh position={[0.9, 0.82, -1.3]} material={M('#e8e0d0')}><cylinderGeometry args={[0.08, 0.06, 0.06, 14]} /></mesh>
    <Shelf at={[-2.7, 0, 0.3]} rot={Math.PI / 2} w={1.2} h={1.8} rows={4} seed={8} />
    <pointLight position={[0, 2.6, 0]} intensity={7} distance={9} decay={1.3} color="#f0f6f8" />
  </group>
);
export const Corridor: React.FC<{ t: number; inside?: boolean }> = ({ t, inside = false }) => inside ? (
  <group>
    <Room w={1.9} d={1.7} h={2.4} wall="plank" wallC="#9aa0a4" floorC="#4a4a4a" t={t} window={null} beams={false} />
    {[-0.94, 0.94].map((x) => <mesh key={x} position={[x, 1.2, 0]} rotation={[0, x < 0 ? Math.PI / 2 : -Math.PI / 2, 0]} material={M('#b8bcc0', { m: 0.6, r: 0.25 })}><planeGeometry args={[1.7, 2.4]} /></mesh>)}
    <mesh position={[0, 1.2, -0.84]} material={M('#a8acb0', { m: 0.6, r: 0.25 })}><planeGeometry args={[1.9, 2.4]} /></mesh>
    <mesh position={[0, 0.9, 0.8]} material={M('#c0c4c8', { m: 0.6, r: 0.2 })}><boxGeometry args={[1.0, 2.0, 0.04]} /></mesh>
    <mesh position={[0.75, 1.3, 0.78]} material={M('#2a2a2a')}><boxGeometry args={[0.18, 0.5, 0.02]} /></mesh>
    {[0, 1, 2, 3, 4, 5, 6].map((i) => <mesh key={i} position={[0.75, 1.1 + i * 0.06, 0.765]} material={G(i === 3 ? '#ffb03a' : '#888')}><circleGeometry args={[0.018, 10]} /></mesh>)}
    <mesh position={[0, 2.38, 0]} material={G('#f4f4ee')}><boxGeometry args={[1.0, 0.02, 0.5]} /></mesh>
    <pointLight position={[0, 2.2, 0]} intensity={3.5} distance={4} decay={1.4} color="#f4f8fa" />
  </group>
) : (
  <group>
    <Room w={2.8} d={10} h={2.7} wall="plank" wallC="#c8c0aa" floorC="#6a6a62" t={t} window={null} beams={false} />
    <mesh position={[0, 1.05, -4.97]} material={M('#b8bcc0', { m: 0.6, r: 0.25 })}><boxGeometry args={[1.3, 2.1, 0.04]} /></mesh>
    <mesh position={[0, 1.05, -4.95]} material={M('#3a3a3a')}><boxGeometry args={[0.01, 2.1, 0.02]} /></mesh>
    <mesh position={[0.95, 1.1, -4.95]} material={M('#d8d8d0', { m: 0.4 })}><boxGeometry args={[0.14, 0.26, 0.02]} /></mesh>
    <mesh position={[0.95, 1.15, -4.93]} material={G('#ffb03a')}><circleGeometry args={[0.025, 12]} /></mesh>
    {[-2, 0, 2].map((z, i) => <Door key={i} at={[i % 2 ? 1.37 : -1.37, 0, z]} rot={i % 2 ? -Math.PI / 2 : Math.PI / 2} open={0} lit={0.2} t={t} c="#a89c84" />)}
    {[-3, 0, 3].map((z) => <mesh key={z} position={[0, 2.68, z]} material={G('#f4f4ee')}><boxGeometry args={[0.4, 0.02, 1.2]} /></mesh>)}
    {[-3, 1].map((z) => <pointLight key={z} position={[0, 2.4, z]} intensity={4.5} distance={6} decay={1.4} color="#f4f8fa" />)}
    <Picture at={[-1.37, 1.6, 3.4]} rot={Math.PI / 2} w={0.6} h={0.45} c="#7a8a9a" />
  </group>
);
export const CityStreet: React.FC<{ t: number }> = ({ t }) => (
  <group>
    <Ground flat={40} c="#5a5650" hill={0} />
    <mesh position={[0, 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]} material={M('#3a3a3e')}><planeGeometry args={[7, 80]} /></mesh>
    {[-1, 1].map((s) => <mesh key={s} position={[s * 5, 0.06, 0]} material={M('#9a948a')}><boxGeometry args={[3, 0.12, 80]} /></mesh>)}
    {Array.from({ length: 10 }, (_, i) => <mesh key={i} position={[0, 0.01, -30 + i * 6]} rotation={[-Math.PI / 2, 0, 0]} material={M('#e8e0b0')}><planeGeometry args={[0.12, 2]} /></mesh>)}
    {[-1, 1].map((s) => [0, 1, 2, 3, 4].map((i) => <group key={s + '_' + i} position={[s * 10, 0, -26 + i * 11]}><mesh position={[0, 6, 0]} material={M(['#8a7a6a', '#7a828a', '#9a8a7a', '#6a6a72', '#8a8a7a'][(i + (s > 0 ? 2 : 0)) % 5])}><boxGeometry args={[6, 12, 9]} /></mesh>{Array.from({ length: 12 }, (_, k) => <mesh key={k} position={[-s * 3.02, 1.5 + Math.floor(k / 3) * 2.6, -3 + (k % 3) * 3]} rotation={[0, s > 0 ? -Math.PI / 2 : Math.PI / 2, 0]} material={G((k + i) % 4 ? '#8aa0b4' : '#dfe8f0')}><planeGeometry args={[1.6, 1.4]} /></mesh>)}</group>))}
    <Car at={[-1.6, 0, -6]} c="#7a2a2a" /><Car at={[1.6, 0, 4]} rot={Math.PI} c="#3a4a5a" /><Car at={[1.6, 0, -16]} rot={Math.PI} c="#5a5a4a" />
    <Pylon at={[5.6, 0.12, -9]} t={t} />
    {[-1, 1].map((s) => [0, 1].map((i) => <group key={s + 't' + i} position={[s * 4.2, 0.12, -20 + i * 18]}><mesh position={[0, 1.2, 0]} material={M('#4a3a2a')}><cylinderGeometry args={[0.12, 0.16, 2.4, 8]} /></mesh><mesh position={[0, 3.0, 0]} material={M('#4a6a3a', { smooth: true })}><sphereGeometry args={[1.2, 12, 10]} /></mesh></group>))}
  </group>
);
export const StationStairs: React.FC<{ t: number }> = ({ t }) => (
  <group>
    <Room w={4} d={12} h={4.5} wall="plank" wallC="#b8ae98" floorC="#8a4a36" t={t} window={null} beams={false} />
    {[-1.97, 1.97].map((x) => <mesh key={x} position={[x, 1.4, 0]} rotation={[0, x < 0 ? Math.PI / 2 : -Math.PI / 2, 0]} material={TM('tile', TEX.tile)}><planeGeometry args={[12, 2.8]} /></mesh>)}
    <Stairs at={[0, 0, -2]} n={14} w={3.6} rise={0.18} run={0.32} />
    {[-1.85, 1.85].map((x) => <mesh key={x} position={[x, 1.6, -0.8]} rotation={[0.5, 0, 0]} material={M('#c8c0b0', { m: 0.6 })}><cylinderGeometry args={[0.03, 0.03, 5, 8]} /></mesh>)}
    {[-3, 1, 4].map((z) => <mesh key={z} position={[0, 4.48, z]} material={G('#f4f0e6')}><boxGeometry args={[2.4, 0.02, 0.3]} /></mesh>)}
    {[-3, 2].map((z) => <pointLight key={z} position={[0, 4.0, z]} intensity={6} distance={9} decay={1.4} color="#fff0d8" />)}
  </group>
);
export const Gates: React.FC<{ t: number }> = ({ t }) => (
  <group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} material={TM('pfloor', TEX.floor)}><planeGeometry args={[16, 12]} /></mesh>
    <mesh position={[0, 4.2, 0]} rotation={[Math.PI / 2, 0, 0]} material={TM('coffer', TEX.coffer)}><planeGeometry args={[16, 12]} /></mesh>
    <mesh position={[0, 2.1, -6]} material={TM('tile', TEX.tile)}><planeGeometry args={[16, 4.2]} /></mesh>
    {[-2.4, -1.2, 0, 1.2, 2.4].map((x, i) => <Turnstile key={i} at={[x, 0, -1]} />)}
    <Escalator from={[-1, 0, -4.5]} to={[5, -3.5, -4.5]} t={t} />
    <Panel at={[3.6, 2.4, -5.95]} w={2.6} h={0.8} tex={TEX.map} k="map" lit={0.25} />
    <Panel at={[-3.6, 2.4, -5.95]} w={1.0} h={1.5} tex={TEX.ad2} k="ad2" />
    {[-4, 0, 4].map((x) => <pointLight key={x} position={[x, 3.8, 0]} intensity={6} distance={10} decay={1.4} color="#ffe8c8" />)}
  </group>
);
export const Car3: React.FC<{ t: number; jolt?: number }> = ({ t, jolt = 0 }) => (
  <group position={[0, 0.02 * jolt * Math.sin(t * 3), 0]}>
    <mesh rotation={[-Math.PI / 2, 0, 0]} material={M('#5a4a3a')}><planeGeometry args={[14, 3]} /></mesh>
    <mesh position={[0, 2.3, 0]} rotation={[Math.PI / 2, 0, 0]} material={M('#d8d4c8')}><planeGeometry args={[14, 3]} /></mesh>
    {[-1.5, 1.5].map((z) => <group key={z}><mesh position={[0, 1.15, z]} rotation={[0, z > 0 ? Math.PI : 0, 0]} material={M('#c8c4b8')}><planeGeometry args={[14, 2.3]} /></mesh>{Array.from({ length: 6 }, (_, i) => <mesh key={i} position={[-6 + i * 2.4, 1.45, z * 0.99]} rotation={[0, z > 0 ? Math.PI : 0, 0]} material={G('#1a1e26')}><planeGeometry args={[1.6, 0.8]} /></mesh>)}</group>)}
    {Array.from({ length: 6 }, (_, i) => [-1, 1].map((s) => <group key={i + '_' + s} position={[-6 + i * 2.4, 0, s * 1.2]}><mesh position={[0, 0.45, 0]} material={M('#8a3a2a')}><boxGeometry args={[1.5, 0.12, 0.55]} /></mesh><mesh position={[0, 0.75, s * 0.25]} material={M('#8a3a2a')}><boxGeometry args={[1.5, 0.6, 0.1]} /></mesh></group>))}
    {[-4.8, 0, 4.8].map((x) => <mesh key={x} position={[x, 1.15, 0]} material={M('#c8c8c0', { m: 0.7, r: 0.2 })}><cylinderGeometry args={[0.025, 0.025, 2.3, 8]} /></mesh>)}
    <mesh position={[0, 2.0, -1.48]} material={TM('map', TEX.map)}><planeGeometry args={[2.6, 0.8]} /></mesh>
    {[-4, 0, 4].map((x) => <group key={x}><mesh position={[x, 2.28, 0]} material={G('#f8f4e8')}><boxGeometry args={[2.4, 0.02, 0.3]} /></mesh><pointLight position={[x, 2.1, 0]} intensity={3.2} distance={5} decay={1.4} color="#fff4e0" /></group>)}
    {Array.from({ length: 5 }, (_, i) => <mesh key={'tl' + i} position={[((i * 4 - t * 0.6) % 14) - 7, 1.45, -1.52]} material={G('#ffe0a0', 0.6)}><planeGeometry args={[0.4, 0.06]} /></mesh>)}
  </group>
);
export const Flat: React.FC<{ t: number; bedroom?: boolean; tv?: number }> = ({ t, bedroom = false, tv = 0 }) => (
  <group>
    <Room w={6.4} d={6} h={2.6} wall="plank" wallC="#7a7a86" floorC="#6a543e" t={t} window={{ x: 1.6, moon: false, w: 1.4, h: 1.1 }} beams={false} />
    <mesh position={[1.6, 1.43, -2.92]} material={G('#e8eef2')}><boxGeometry args={[1.36, 1.06, 0.01]} /></mesh>
    <pointLight position={[1.6, 1.6, -1.8]} intensity={5} distance={9} decay={1.3} color="#f0f4f6" />
    {bedroom ? <>
      <Bed at={[-1.3, 0, -1.6]} t={t} c="#5a4a3a" blanket="#4a5a7a" bump={0} w={1.6} />
      <mesh position={[-2.5, 0.3, -2.6]} material={M('#5a4a3a')}><boxGeometry args={[0.5, 0.6, 0.45]} /></mesh>
      <PillBottle at={[-2.45, 0.6, -2.55]} />
      <mesh position={[-2.6, 0.66, -2.55]} material={M('#cfe6f0', { op: 0.4 })}><cylinderGeometry args={[0.035, 0.03, 0.12, 12]} /></mesh>
    </> : <>
      <Couch at={[-0.8, 0, -1.6]} c="#5a5f7a" w={2.2} />
      <Table at={[-0.8, 0, -0.4]} w={1.1} d={0.55} h={0.42} c="#3a2c22" />
      <PillBottle at={[-0.6, 0.43, -0.35]} />
      {[0, 1, 2, 3].map((i) => <mesh key={i} position={[-1.1, 0.45 + i * 0.045, -0.4]} rotation={[0, i * 0.3, 0]} material={M(['#6a2a24', '#2a4a6a', '#4a6a3a', '#8a6a2a'][i])}><boxGeometry args={[0.24, 0.04, 0.17]} /></mesh>)}
      <group position={[2.2, 0, 0.6]} rotation={[0, -Math.PI / 2, 0]}><mesh position={[0, 0.3, 0]} material={M('#2a2622')}><boxGeometry args={[1.2, 0.6, 0.4]} /></mesh><mesh position={[0, 0.95, 0]} material={M('#111')}><boxGeometry args={[1.1, 0.65, 0.06]} /></mesh>{tv > 0 && <mesh position={[0, 0.95, 0.035]} material={G(Math.floor(t * 2) % 2 ? '#6a8ac8' : '#8aa86a')}><planeGeometry args={[1.0, 0.56]} /></mesh>}</group>
    </>}
    <Shelf at={[-3.0, 0, 0.8]} rot={Math.PI / 2} w={1.4} h={1.9} rows={5} seed={14} />
    <Door at={[3.15, 0, 1.8]} rot={-Math.PI / 2} open={0.6} lit={0.4} t={t} c="#6a5a4a" />
    <Rug at={[-0.6, 0.005, -0.2]} w={2.4} d={1.6} c="#6a4a4a" c2="#c8b898" />
    <Picture at={[-0.8, 1.7, -2.95]} w={0.9} h={0.6} c="#4a5a6a" />
  </group>
);
export const Void: React.FC<{ t: number; faces?: number; sd?: number }> = ({ t, faces = 0, sd = 1 }) => {
  const q = rng(61 + sd); const C = ['#c8302a', '#4a7ac8', '#c8a040', '#8a4ac8', '#4ac8a0', '#e8e0d0'];
  return (
    <group>
      {Array.from({ length: 22 }, (_, i) => <Orb key={i} at={[(q() - 0.5) * 16, (q() - 0.3) * 8, -3 - q() * 12]} t={t} c={C[i % C.length]} r={0.15 + q() * 0.5} seed={i + sd} />)}
      {Array.from({ length: faces }, (_, i) => <Shade key={'f' + i} kind="head" at={[(i - (faces - 1) / 2) * 2.4, 1.5 + sway(t, 9, 0.3, i), -4 - (i % 2) * 2]} t={t} s={1.6} o={0.5} seed={i} />)}
      <Flakes t={t} n={160} box={[-10, 10, -2, 8, -14, 2]} kind="dust" />
      <pointLight position={[0, 4, 3]} intensity={3} distance={20} decay={1.2} color="#c8c0ff" />
    </group>
  );
};
export const _mk = { clamp, lerp, ss, Chair };
