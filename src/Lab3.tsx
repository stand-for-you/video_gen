import React from 'react';
import * as THREE from 'three';
import { M, G, sway, ss, clamp, flick, rng, V3, PAL } from './k3/core';
import { Night, Mist, Flakes, Ground, Halo } from './k3/World';
import { Forest, Rock } from './k3/Nature';
import { Window as BWindow } from './k3/Build';
import { Table, Chair, Bed, Rug, MoonWindow, Room } from './k3/Interior';
// ===== STORY KIT t: "1983 LAB" - the places and props of "Gateway of the Mind" (3D, flat shaded, no camera here).
// Palette: institutional sea-foam green + off-white, cold fluorescent white, amber CRT/tape glow, blue-black void.
// ONE red accent: the RECORDING lamp, the rose in Margaret's photo, the vital-signs line.
export const RED = '#c8261f';
// ---- canvas textures (made once, cached by key; English only)
const TEX = new Map<string, THREE.CanvasTexture>();
export const canvasTex = (key: string, w: number, h: number, draw: (x: CanvasRenderingContext2D, w: number, h: number) => void, rep: [number, number] = [1, 1]) => {
  const k = key + rep.join('x'); let tx = TEX.get(k); if (tx) return tx;
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const x = cv.getContext('2d')!; draw(x, w, h);
  tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4;
  if (rep[0] !== 1 || rep[1] !== 1) { tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(rep[0], rep[1]); }
  TEX.set(k, tx); return tx;
};
const MATS = new Map<string, THREE.Material>();
export const TM = (key: string, w: number, h: number, draw: (x: CanvasRenderingContext2D, w: number, h: number) => void, rep: [number, number] = [1, 1], o: { e?: number; basic?: boolean } = {}) => {
  const k = key + rep.join('x') + JSON.stringify(o); let m = MATS.get(k); if (m) return m;
  const map = canvasTex(key, w, h, draw, rep);
  m = o.basic ? new THREE.MeshBasicMaterial({ map, toneMapped: false }) : new THREE.MeshStandardMaterial({ map, flatShading: true, roughness: 0.9, emissive: o.e ? '#ffffff' : '#000000', emissiveMap: o.e ? map : null, emissiveIntensity: o.e ?? 0 });
  MATS.set(k, m); return m;
};
const font = (px: number, it = false) => `${it ? 'italic ' : ''}700 ${px}px Lora, Georgia, serif`;
const tiles = (c: string, g: string, n = 4) => (x: CanvasRenderingContext2D, w: number, h: number) => {
  x.fillStyle = c; x.fillRect(0, 0, w, h); x.strokeStyle = g; x.lineWidth = 3; const s = w / n;
  for (let i = 0; i <= n; i++) { x.beginPath(); x.moveTo(i * s, 0); x.lineTo(i * s, h); x.stroke(); x.beginPath(); x.moveTo(0, i * s); x.lineTo(w, i * s); x.stroke(); }
  const q = rng(7); for (let i = 0; i < 60; i++) { x.fillStyle = `rgba(0,0,0,${0.03 + q() * 0.05})`; x.fillRect(q() * w, q() * h, 2 + q() * 10, 2 + q() * 10); }
};
// ===== LIGHT PRESETS. mode: white (the bright padded room), dark (observation / night rooms), warm (office), theatre, night (outside),
// void (inside his mind), hell (Day 17), dream (his old bedroom), snow (the last winter)
export type Mode = 'white' | 'dark' | 'warm' | 'theatre' | 'night' | 'void' | 'hell' | 'dream' | 'snow' | 'brief';
export const LabEnv: React.FC<{ t: number; mode: Mode; dim?: number }> = ({ t, mode, dim = 1 }) => {
  const f = flick(t, 3, 0.04);
  switch (mode) {
    case 'white': return <Night t={t} indoor sky="#101615" fog="#c9d3cf" density={0.012} moon={[1.5, 7, 4]} moonI={1.5 * f * dim} moonC="#f2fbf7" amb={1.0 * dim} ambC="#c8d4d0" hemi={0.7} rim={0.3} fill={0.5} />;
    case 'dark': return <Night t={t} indoor sky="#06080a" fog="#0a0e10" density={0.03} moon={[2, 6, 5]} moonI={0.55 * dim} moonC="#a8c0c8" amb={0.5 * dim} ambC="#5a6a70" hemi={0.45} rim={0.4} fill={0.3} />;
    case 'brief': return <Night t={t} indoor sky="#0a0d0e" fog="#2a3230" density={0.02} moon={[1, 7, 3]} moonI={1.1 * f} moonC="#eaf6f0" amb={0.75} ambC="#a8b4ae" hemi={0.55} rim={0.35} fill={0.4} />;
    case 'warm': return <Night t={t} indoor sky="#0c0a08" fog="#1c1814" density={0.02} moon={[3, 6, 4]} moonI={0.7} moonC="#ffd8a8" amb={0.62} ambC="#8a7a6a" hemi={0.45} rim={0.4} fill={0.3} />;
    case 'theatre': return <Night t={t} indoor sky="#081010" fog="#16201e" density={0.02} moon={[0, 8, 1]} moonI={1.2} moonC="#f4fff8" amb={0.62} ambC="#7a9a90" hemi={0.5} rim={0.3} fill={0.35} />;
    case 'void': return <Night t={t} indoor sky="#020306" fog="#05070d" density={0.045} moon={[0, 5, -20]} moonI={1.3 * dim} moonC="#d0dcff" amb={0.42} ambC="#4a5a7c" hemi={0.4} rim={0.6} fill={0.3} />;
    case 'hell': return <Night t={t} indoor sky="#170402" fog="#2c0805" density={0.045} moon={[0, 4, -20]} moonI={1.5} moonC="#ff6a40" amb={0.5} ambC="#7a2a1e" hemi={0.35} rim={0.6} fill={0.3} />;
    case 'dream': return <Night t={t} indoor sky="#070a14" fog="#0c1222" density={0.03} moon={[-4, 5, 2]} moonI={1.2} moonC="#a8bcff" amb={0.5} ambC="#4a5a86" hemi={0.45} rim={0.5} fill={0.3} />;
    case 'snow': return <Night t={t} sky="#1c2434" fog="#2a3446" density={0.035} moonI={1.8} amb={0.75} ambC="#7a8aa6" disc={null} stars={false} />;
    default: return <Night t={t} sky="#0c1424" fog="#142034" density={0.04} moonI={1.6} amb={0.55} disc={null} />;
  }
};
// ===== PROPS
export const Tube: React.FC<{ at: V3; len?: number; t: number; seed?: number; light?: number; rot?: number; bad?: number }> = ({ at, len = 1.4, t, seed = 1, light = 2.2, rot = 0, bad = 0 }) => {
  const k = bad > 0 ? (Math.sin(t * 1.7 + seed) > 0.85 ? 0.55 : 1) : flick(t, seed, 0.05);
  return (<group position={at} rotation={[0, rot, 0]}>
    <mesh material={M('#b8bcb4')}><boxGeometry args={[len + 0.1, 0.06, 0.24]} /></mesh>
    {[-1, 1].map((s) => <mesh key={s} position={[0, -0.05, s * 0.06]} rotation={[0, 0, Math.PI / 2]} material={M('#f4fff8', { e: '#f4fff8', ei: 1.4 * k })}><cylinderGeometry args={[0.025, 0.025, len, 6]} /></mesh>)}
    {light > 0 && <pointLight position={[0, -0.3, 0]} intensity={light * k} distance={7} decay={1.4} color="#eefaf4" />}
  </group>);
};
// a 1983 CRT monitor. screen: ekg (the moving red vital line), flat (the line goes flat), text (green rows), off
const ekg = (u: number) => { const p = ((u % 1) + 1) % 1; if (p < 0.08) return 0; if (p < 0.1) return -0.25; if (p < 0.13) return 1; if (p < 0.16) return -0.5; if (p < 0.2) return 0; if (p < 0.32) return 0.18 * Math.sin(((p - 0.2) / 0.12) * Math.PI); return 0; };
export const CRT: React.FC<{ at: V3; rot?: number; s?: number; t: number; screen?: 'ekg' | 'flat' | 'text' | 'off'; flatAt?: number; seed?: number }> = ({ at, rot = 0, s = 1, t, screen = 'ekg', flatAt = 99, seed = 1 }) => {
  const N = 26; const W = 0.36, H = 0.26;
  return (<group position={at} rotation={[0, rot, 0]} scale={s}>
    <mesh position={[0, 0.2, -0.08]} material={M('#c9c1a8')}><boxGeometry args={[0.5, 0.4, 0.42]} /></mesh>
    <mesh position={[0, 0.2, -0.32]} material={M('#b8b098')}><boxGeometry args={[0.36, 0.28, 0.12]} /></mesh>
    <mesh position={[0, 0.21, 0.135]} material={M('#0b120e', { e: screen === 'off' ? '#000000' : '#0d2016', ei: 1 })}><boxGeometry args={[W + 0.02, H + 0.02, 0.01]} /></mesh>
    {screen !== 'off' && <pointLight position={[0, 0.2, 0.35]} intensity={0.5} distance={2.2} decay={1.6} color={screen === 'text' ? '#7aff9a' : '#ff6a5a'} />}
    {(screen === 'ekg' || screen === 'flat') && Array.from({ length: N }, (_, i) => {
      const xx = -W / 2 + (i + 0.5) * (W / N); const u = (i / N) * 1.6 - t * 0.9 + seed * 0.3; const fl = screen === 'flat' || t > flatAt;
      const y0 = fl ? 0 : ekg(u) * H * 0.38, y1 = fl ? 0 : ekg(u + 1.6 / N) * H * 0.38; const dy = y1 - y0, dx = W / N;
      return <mesh key={i} position={[xx, 0.21 + (y0 + y1) / 2, 0.142]} rotation={[0, 0, Math.atan2(dy, dx)]} material={G(RED)}><boxGeometry args={[Math.hypot(dx, dy) + 0.002, 0.008, 0.002]} /></mesh>;
    })}
    {screen === 'text' && Array.from({ length: 6 }, (_, i) => <mesh key={i} position={[-0.04 + ((i * 37) % 5) * 0.01, 0.31 - i * 0.04, 0.142]} material={G('#6aff8a')}><boxGeometry args={[0.12 + ((i * 53) % 7) * 0.025, 0.012, 0.002]} /></mesh>)}
    {[[-0.15, 0.04], [-0.1, 0.04], [0.16, 0.04]].map(([x0, y0], i) => <mesh key={'k' + i} position={[x0, y0, 0.135]} material={M('#3a3630')}><cylinderGeometry args={[0.012, 0.012, 0.02, 6]} /></mesh>)}
  </group>);
};
// reel-to-reel tape recorder: the two reels turn while it records
export const TapeDeck: React.FC<{ at: V3; rot?: number; t: number; run?: boolean }> = ({ at, rot = 0, t, run = true }) => {
  const a = run ? t * 2.4 : 0;
  return (<group position={at} rotation={[0, rot, 0]}>
    <mesh position={[0, 0.07, 0]} material={M('#2c2a26')}><boxGeometry args={[0.62, 0.14, 0.42]} /></mesh>
    <mesh position={[0, 0.145, 0.12]} material={M('#bcb6a6', { m: 0.4, r: 0.4 })}><boxGeometry args={[0.6, 0.01, 0.14]} /></mesh>
    {[-0.16, 0.16].map((x0, i) => <group key={i} position={[x0, 0.16, -0.04]} rotation={[0, a * (i ? 1 : 1.15), 0]}>
      <mesh material={M('#8a8478', { m: 0.5, r: 0.4 })}><cylinderGeometry args={[0.12, 0.12, 0.012, 14]} /></mesh>
      <mesh position={[0, 0.008, 0]} material={M('#3a2a20')}><cylinderGeometry args={[0.075 - i * 0.015, 0.075 - i * 0.015, 0.012, 14]} /></mesh>
      {[0, 1, 2].map((k) => <mesh key={k} position={[0, 0.016, 0]} rotation={[0, (k * Math.PI * 2) / 3, 0]} material={M('#d8d2c2')}><boxGeometry args={[0.02, 0.004, 0.1]} /></mesh>)}
    </group>)}
    <mesh position={[0, 0.17, 0.1]} material={M('#2a1a12')}><boxGeometry args={[0.34, 0.004, 0.006]} /></mesh>
    {[-0.2, -0.12, -0.04, 0.04].map((x0, i) => <mesh key={'b' + i} position={[x0, 0.15, 0.17]} material={M(i === 3 && run ? RED : '#d8d2c2', i === 3 && run ? { e: RED, ei: 1.2 } : {})}><boxGeometry args={[0.05, 0.02, 0.03]} /></mesh>)}
    <mesh position={[0.2, 0.15, 0.17]} material={M('#e8c060', { e: '#e8a040', ei: run ? 0.8 : 0.1 })}><boxGeometry args={[0.1, 0.03, 0.01]} /></mesh>
  </group>);
};
// the red RECORDING lamp (red accent)
export const RecLamp: React.FC<{ at: V3; rot?: number; on?: boolean; t: number }> = ({ at, rot = 0, on = true, t }) => {
  const k = on ? 0.75 + 0.25 * Math.sin(t * 2.2) : 0;
  const mat = TM('rec' + (on ? 1 : 0), 256, 64, (x, w, h) => { x.fillStyle = on ? '#e0302a' : '#3a1210'; x.fillRect(0, 0, w, h); x.fillStyle = on ? '#fff2e8' : '#5a2a24'; x.font = font(34); x.textAlign = 'center'; x.fillText('RECORDING', w / 2, h * 0.68); }, [1, 1], { basic: true });
  return (<group position={at} rotation={[0, rot, 0]}>
    <mesh material={M('#2a2a2a')}><boxGeometry args={[0.6, 0.18, 0.08]} /></mesh>
    <mesh position={[0, 0, 0.042]} material={mat}><planeGeometry args={[0.54, 0.13]} /></mesh>
    {on && <pointLight position={[0, 0, 0.3]} intensity={1.4 * k} distance={3} decay={1.6} color="#ff3a2a" />}
  </group>);
};
export const Chalkboard: React.FC<{ at: V3; rot?: number; marks?: number }> = ({ at, rot = 0, marks = 5 }) => {
  const mat = TM('chalk' + marks, 1024, 512, (x, w, h) => {
    x.fillStyle = '#25332c'; x.fillRect(0, 0, w, h); const q = rng(3); for (let i = 0; i < 200; i++) { x.fillStyle = `rgba(220,230,220,${q() * 0.04})`; x.fillRect(q() * w, q() * h, 30 + q() * 90, 3 + q() * 6); }
    x.strokeStyle = '#e8ece4'; x.fillStyle = '#e8ece4'; x.lineWidth = 5;
    x.beginPath(); x.ellipse(250, 230, 150, 110, 0, 0, Math.PI * 2); x.stroke(); x.beginPath(); x.moveTo(250, 120); x.bezierCurveTo(230, 200, 280, 260, 250, 340); x.stroke();
    for (let i = 0; i < 5; i++) { x.beginPath(); x.arc(190 + (i % 3) * 50, 190 + Math.floor(i / 3) * 70, 26, 0.3, 2.6); x.stroke(); }
    x.font = font(40); const S = ['SIGHT', 'HEARING', 'TOUCH', 'TASTE', 'SMELL'];
    S.forEach((s, i) => { x.fillText(s, 520, 110 + i * 70); if (i < marks) { x.beginPath(); x.moveTo(510, 98 + i * 70); x.lineTo(530 + s.length * 26, 98 + i * 70); x.stroke(); } });
    x.font = font(64); x.fillText('= GOD ?', 640, 470); x.beginPath(); x.moveTo(420, 230); x.lineTo(500, 230); x.lineTo(480, 215); x.moveTo(500, 230); x.lineTo(480, 245); x.stroke();
  });
  return (<group position={at} rotation={[0, rot, 0]}>
    <mesh material={M('#5a4430')}><boxGeometry args={[2.5, 1.3, 0.05]} /></mesh>
    <mesh position={[0, 0, 0.03]} material={mat}><planeGeometry args={[2.38, 1.19]} /></mesh>
    <mesh position={[0, -0.68, 0.06]} material={M('#5a4430')}><boxGeometry args={[2.4, 0.04, 0.1]} /></mesh>
  </group>);
};
export const Crucifix: React.FC<{ at: V3; rot?: number; s?: number }> = ({ at, rot = 0, s = 1 }) => (
  <group position={at} rotation={[0, rot, 0]} scale={s}>
    <mesh material={M('#4a3020')}><boxGeometry args={[0.07, 0.5, 0.04]} /></mesh>
    <mesh position={[0, 0.1, 0]} material={M('#4a3020')}><boxGeometry args={[0.3, 0.07, 0.04]} /></mesh>
  </group>
);
export const DeskLamp: React.FC<{ at: V3; rot?: number; on?: boolean; t: number }> = ({ at, rot = 0, on = true, t }) => (
  <group position={at} rotation={[0, rot, 0]}>
    <mesh position={[0, 0.015, 0]} material={M('#2a3a30')}><cylinderGeometry args={[0.09, 0.1, 0.03, 10]} /></mesh>
    <mesh position={[0, 0.2, -0.04]} rotation={[0.25, 0, 0]} material={M('#3a3a34', { m: 0.5 })}><cylinderGeometry args={[0.012, 0.012, 0.38, 5]} /></mesh>
    <mesh position={[0, 0.38, 0.04]} rotation={[0.9, 0, 0]} material={M('#2a4a3a')}><coneGeometry args={[0.11, 0.16, 10, 1, true]} /></mesh>
    {on && <><mesh position={[0, 0.34, 0.08]} material={M('#fff0c8', { e: '#ffd890', ei: 1.5 })}><icosahedronGeometry args={[0.035, 1]} /></mesh>
      <pointLight position={[0, 0.25, 0.2]} intensity={1.6 * flick(t, 5, 0.03)} distance={3.2} decay={1.5} color="#ffcf90" /></>}
  </group>
);
export const Papers: React.FC<{ at: V3; rot?: number; n?: number }> = ({ at, rot = 0, n = 4 }) => (
  <group position={at} rotation={[0, rot, 0]}>
    {Array.from({ length: n }, (_, i) => <mesh key={i} position={[(i % 2) * 0.04, i * 0.004, i * 0.02]} rotation={[0, (i - 1) * 0.12, 0]} material={M(i % 2 ? '#e6e0d0' : '#d8d0bc')}><boxGeometry args={[0.21, 0.003, 0.297]} /></mesh>)}
    {Array.from({ length: 7 }, (_, i) => <mesh key={'l' + i} position={[0.02, n * 0.004 + 0.001, -0.1 + i * 0.03]} material={M('#6a665e')}><boxGeometry args={[0.14 - (i % 3) * 0.02, 0.001, 0.006]} /></mesh>)}
  </group>
);
export const Pen: React.FC<{ at: V3; rot?: V3 }> = ({ at, rot = [0, 0, 0] }) => <mesh position={at} rotation={rot as any} material={M('#1a1a22')}><cylinderGeometry args={[0.006, 0.006, 0.14, 5]} /></mesh>;
// Margaret's photo: a painted portrait (our own drawing) with a red rose
export const PhotoFrame: React.FC<{ at: V3; rot?: number; s?: number }> = ({ at, rot = 0, s = 1 }) => {
  const mat = TM('photoM', 256, 320, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#b8a890'); g.addColorStop(1, '#7a6a58'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.fillStyle = '#3a2a22'; x.beginPath(); x.ellipse(128, 120, 62, 74, 0, 0, Math.PI * 2); x.fill();
    x.fillStyle = '#d8b898'; x.beginPath(); x.ellipse(128, 132, 44, 56, 0, 0, Math.PI * 2); x.fill();
    x.fillStyle = '#5a4a5e'; x.beginPath(); x.moveTo(40, 320); x.quadraticCurveTo(128, 170, 216, 320); x.fill();
    x.fillStyle = '#2a1a14'; x.fillRect(110, 124, 10, 6); x.fillRect(138, 124, 10, 6); x.fillStyle = '#9a5a54'; x.fillRect(116, 160, 26, 6);
    x.fillStyle = '#c8261f'; x.beginPath(); x.arc(190, 268, 22, 0, Math.PI * 2); x.fill(); x.strokeStyle = '#7a1210'; x.lineWidth = 3; x.beginPath(); x.arc(190, 268, 12, 0, 5); x.stroke();
    x.fillStyle = '#2a4a2a'; x.fillRect(186, 288, 6, 32);
  });
  return (<group position={at} rotation={[0, rot, 0]} scale={s}>
    <mesh rotation={[-0.25, 0, 0]} material={M('#6a4a2a')}><boxGeometry args={[0.2, 0.25, 0.02]} /></mesh>
    <mesh position={[0, 0.0, 0.012]} rotation={[-0.25, 0, 0]} material={mat}><planeGeometry args={[0.16, 0.2]} /></mesh>
    <mesh position={[0, -0.1, -0.06]} rotation={[0.5, 0, 0]} material={M('#6a4a2a')}><boxGeometry args={[0.04, 0.16, 0.01]} /></mesh>
  </group>);
};
export const Cabinet: React.FC<{ at: V3; rot?: number; h?: number; c?: string }> = ({ at, rot = 0, h = 1.3, c = '#7a8a84' }) => (
  <group position={at} rotation={[0, rot, 0]}>
    <mesh position={[0, h / 2, 0]} material={M(c, { m: 0.3, r: 0.6 })}><boxGeometry args={[0.5, h, 0.6]} /></mesh>
    {Array.from({ length: Math.round(h / 0.33) }, (_, i) => <group key={i} position={[0, 0.2 + i * 0.33, 0.305]}>
      <mesh material={M('#5a6a64', { m: 0.3 })}><boxGeometry args={[0.44, 0.27, 0.01]} /></mesh>
      <mesh position={[0, 0.06, 0.01]} material={M('#c8c8c0', { m: 0.7, r: 0.3 })}><boxGeometry args={[0.12, 0.02, 0.02]} /></mesh>
      <mesh position={[0, 0.1, 0.01]} material={M('#e8e2d0')}><boxGeometry args={[0.08, 0.035, 0.005]} /></mesh>
    </group>)}
  </group>
);
// window blinds with night light behind (cold), slats sway a little
export const Blinds: React.FC<{ at: V3; rot?: number; w?: number; h?: number; t: number; c?: string }> = ({ at, rot = 0, w = 1.2, h = 1.2, t, c = '#2a3a5a' }) => (
  <group position={at} rotation={[0, rot, 0]}>
    <mesh position={[0, 0, -0.05]} material={G(c)}><planeGeometry args={[w, h]} /></mesh>
    <mesh material={M('#3a3a36')}><boxGeometry args={[w + 0.1, h + 0.1, 0.04]} /></mesh>
    {Array.from({ length: Math.round(h / 0.07) }, (_, i) => <mesh key={i} position={[0, h / 2 - 0.035 - i * 0.07, 0.04]} rotation={[0.9 + sway(t, 6, 0.03, i), 0, 0]} material={M('#cfc8b4')}><boxGeometry args={[w, 0.055, 0.004]} /></mesh>)}
  </group>
);
export const IVStand: React.FC<{ at: V3; t: number; drip?: boolean }> = ({ at, t, drip = true }) => (
  <group position={at}>
    {[0, 1, 2, 3, 4].map((i) => <mesh key={i} position={[Math.cos(i * 1.256) * 0.18, 0.03, Math.sin(i * 1.256) * 0.18]} rotation={[0, -i * 1.256, Math.PI / 2]} material={M('#8a8e8a', { m: 0.6 })}><cylinderGeometry args={[0.012, 0.012, 0.36, 4]} /></mesh>)}
    <mesh position={[0, 0.95, 0]} material={M('#b8bcb8', { m: 0.7, r: 0.3 })}><cylinderGeometry args={[0.012, 0.012, 1.9, 5]} /></mesh>
    <mesh position={[0, 1.88, 0]} material={M('#b8bcb8', { m: 0.7 })}><boxGeometry args={[0.36, 0.015, 0.015]} /></mesh>
    <mesh position={[0.15, 1.68, 0]} material={M('#dfeef2', { op: 0.75, r: 0.2 })}><boxGeometry args={[0.13, 0.28, 0.05]} /></mesh>
    <mesh position={[0.15, 1.42, 0]} material={M('#dfeef2', { op: 0.8 })}><cylinderGeometry args={[0.012, 0.012, 0.1, 6]} /></mesh>
    {drip && <mesh position={[0.15, 1.39 - 0.06 * ((t * 1.1) % 1), 0]} material={M('#e8f6ff', { e: '#9ac8e8', ei: 0.5 })}><icosahedronGeometry args={[0.008, 0]} /></mesh>}
    <mesh position={[0.15, 0.85, 0.15]} rotation={[0.35, 0, 0.1]} material={M('#e6eef0', { op: 0.85 })}><cylinderGeometry args={[0.004, 0.004, 1.1, 4]} /></mesh>
  </group>
);
export const Tray: React.FC<{ at: V3; rot?: number; syringe?: boolean; covered?: boolean }> = ({ at, rot = 0, syringe = false, covered = false }) => (
  <group position={at} rotation={[0, rot, 0]}>
    <mesh position={[0, 0.45, 0]} material={M('#a8aca8', { m: 0.6, r: 0.4 })}><cylinderGeometry args={[0.015, 0.015, 0.9, 5]} /></mesh>
    <mesh position={[0, 0.9, 0]} material={M('#c8ccc8', { m: 0.6, r: 0.3 })}><boxGeometry args={[0.5, 0.02, 0.34]} /></mesh>
    {covered && <mesh position={[0, 0.94, 0]} material={M('#5f8a76')}><boxGeometry args={[0.48, 0.06, 0.32]} /></mesh>}
    {syringe && <group position={[0.02, 0.925, 0]} rotation={[0, 0.4, Math.PI / 2]}>
      <mesh material={M('#e8f2f4', { op: 0.85, r: 0.2 })}><cylinderGeometry args={[0.012, 0.012, 0.12, 8]} /></mesh>
      <mesh position={[0, -0.07, 0]} material={M('#d8dcd8')}><cylinderGeometry args={[0.018, 0.018, 0.01, 8]} /></mesh>
      <mesh position={[0, 0.07, 0]} material={M('#a8b0b0', { m: 0.8 })}><cylinderGeometry args={[0.002, 0.002, 0.04, 4]} /></mesh></group>}
    {!covered && [[-0.14, 0.08], [-0.06, -0.06], [0.14, 0.06]].map(([x0, z0], i) => <mesh key={i} position={[x0, 0.915, z0]} material={M('#e8eef0', { op: 0.8 })}><cylinderGeometry args={[0.025, 0.025, 0.04, 8]} /></mesh>)}
  </group>
);
export const Lightbox: React.FC<{ at: V3; rot?: number }> = ({ at, rot = 0 }) => {
  const mat = TM('xray', 256, 256, (x, w, h) => {
    x.fillStyle = '#0c1418'; x.fillRect(0, 0, w, h); x.strokeStyle = '#cfe8f0'; x.fillStyle = 'rgba(200,230,240,0.25)'; x.lineWidth = 6;
    x.beginPath(); x.ellipse(128, 112, 78, 90, 0, 0, Math.PI * 2); x.fill(); x.stroke();
    x.fillStyle = '#0c1418'; x.beginPath(); x.ellipse(98, 120, 18, 22, 0, 0, Math.PI * 2); x.fill(); x.beginPath(); x.ellipse(158, 120, 18, 22, 0, 0, Math.PI * 2); x.fill();
    x.beginPath(); x.moveTo(128, 140); x.lineTo(118, 170); x.lineTo(138, 170); x.fill(); x.strokeRect(92, 196, 72, 26);
    x.strokeStyle = 'rgba(200,38,31,0.9)'; x.lineWidth = 3; for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(60 + i * 40, 40); x.lineTo(70 + i * 38, 230); x.stroke(); }
  }, [1, 1], { basic: true });
  return (<group position={at} rotation={[0, rot, 0]}>
    <mesh material={M('#c8ccc6')}><boxGeometry args={[0.7, 0.6, 0.08]} /></mesh>
    <mesh position={[0, 0, 0.045]} material={mat}><planeGeometry args={[0.6, 0.5]} /></mesh>
    <pointLight position={[0, 0, 0.5]} intensity={0.8} distance={2.5} decay={1.5} color="#cfe8ff" />
  </group>);
};
// theatre double doors with round windows (lit = the glow of the lamp behind them)
export const TheatreDoors: React.FC<{ at: V3; rot?: number; open?: number; lit?: number }> = ({ at, rot = 0, open = 0, lit = 0 }) => (
  <group position={at} rotation={[0, rot, 0]}>
    <mesh position={[0, 1.15, -0.02]} material={M('#58706a')}><boxGeometry args={[2.1, 2.4, 0.06]} /></mesh>
    {[-1, 1].map((k) => <group key={k} position={[k * 0.95, 0, 0.04]} rotation={[0, k * open * 1.3, 0]}>
      <mesh position={[-k * 0.45, 1.05, 0]} material={M('#8aa49c')}><boxGeometry args={[0.88, 2.1, 0.05]} /></mesh>
      <mesh position={[-k * 0.45, 1.45, 0.03]} rotation={[Math.PI / 2, 0, 0]} material={M('#dfeee8', { e: '#e8fff6', ei: 0.2 + lit * 1.6 })}><cylinderGeometry args={[0.15, 0.15, 0.02, 14]} /></mesh>
      <mesh position={[-k * 0.45, 0.5, 0.03]} material={M('#b8c0bc', { m: 0.6 })}><boxGeometry args={[0.6, 0.12, 0.01]} /></mesh>
    </group>)}
    {lit > 0 && <pointLight position={[0, 1.4, 0.4]} intensity={1.2 * lit} distance={3} decay={1.5} color="#eafff6" />}
  </group>
);
export const SurgLamp: React.FC<{ at: V3; t: number; on?: number }> = ({ at, t, on = 1 }) => (
  <group position={at}>
    <mesh position={[0, 0.6, 0]} material={M('#b8c0bc', { m: 0.6 })}><cylinderGeometry args={[0.03, 0.03, 1.2, 5]} /></mesh>
    <mesh rotation={[0.15 + sway(t, 9, 0.02), 0, 0]} material={M('#d8dcd6', { m: 0.4, r: 0.4 })}><cylinderGeometry args={[0.55, 0.42, 0.18, 14]} /></mesh>
    {[0, 1, 2, 3, 4, 5].map((i) => <mesh key={i} position={[Math.cos(i * 1.047) * 0.28, -0.1, Math.sin(i * 1.047) * 0.28]} material={M('#ffffff', { e: '#fffef4', ei: 2.2 * on })}><cylinderGeometry args={[0.1, 0.1, 0.02, 10]} /></mesh>)}
    <mesh position={[0, -0.1, 0]} material={M('#ffffff', { e: '#fffef4', ei: 2.2 * on })}><cylinderGeometry args={[0.1, 0.1, 0.02, 10]} /></mesh>
    {on > 0 && <pointLight position={[0, -0.6, 0]} intensity={5 * on} distance={5} decay={1.4} color="#fffaf0" />}
  </group>
);
export const OpTable: React.FC<{ at: V3; rot?: number; sheet?: boolean }> = ({ at, rot = 0, sheet = true }) => (
  <group position={at} rotation={[0, rot, 0]}>
    <mesh position={[0, 0.4, 0]} material={M('#8a908c', { m: 0.6 })}><cylinderGeometry args={[0.12, 0.2, 0.8, 8]} /></mesh>
    <mesh position={[0, 0.05, 0]} material={M('#6a706c', { m: 0.6 })}><boxGeometry args={[0.7, 0.1, 0.5]} /></mesh>
    <mesh position={[0, 0.85, 0]} material={M('#3a4a44')}><boxGeometry args={[2.0, 0.1, 0.6]} /></mesh>
    {sheet && <mesh position={[0.15, 0.93, 0]} material={M('#5f8a76')}><boxGeometry args={[1.75, 0.08, 0.72]} /></mesh>}
  </group>
);
// the steel restraint table with leather straps (straps tight = fast)
export const StrapTable: React.FC<{ at: V3; rot?: number; fast?: boolean }> = ({ at, rot = 0, fast = true }) => (
  <group position={at} rotation={[0, rot, 0]}>
    {[[-0.85, -0.25], [-0.85, 0.25], [0.85, -0.25], [0.85, 0.25]].map(([x0, z0], i) => <mesh key={i} position={[x0, 0.42, z0]} material={M('#8a908c', { m: 0.6 })}><boxGeometry args={[0.05, 0.84, 0.05]} /></mesh>)}
    <mesh position={[0, 0.86, 0]} material={M('#b4bab6', { m: 0.6, r: 0.35 })}><boxGeometry args={[2.0, 0.05, 0.66]} /></mesh>
    <mesh position={[0, 0.9, 0]} material={M('#d8dcd6')}><boxGeometry args={[1.9, 0.04, 0.6]} /></mesh>
    {[-0.62, -0.1, 0.35, 0.75].map((x0, i) => <group key={'s' + i} position={[x0, fast ? 1.02 : 0.92, 0]}>
      <mesh material={M('#4a2e1c')}><boxGeometry args={[0.08, 0.012, fast ? 0.56 : 0.9]} /></mesh>
      <mesh position={[0, 0, fast ? 0.2 : 0.42]} material={M('#c8b060', { m: 0.7, r: 0.3 })}><boxGeometry args={[0.07, 0.02, 0.05]} /></mesh>
    </group>)}
  </group>
);
export const SteelBed: React.FC<{ at: V3; rot?: number; t: number; messy?: number }> = ({ at, rot = 0, t, messy = 0 }) => (
  <group position={at} rotation={[0, rot, 0]}>
    {[[-0.95, -0.42], [-0.95, 0.42], [0.95, -0.42], [0.95, 0.42]].map(([x0, z0], i) => <mesh key={i} position={[x0, 0.3, z0]} material={M('#9aa29e', { m: 0.6 })}><cylinderGeometry args={[0.025, 0.025, 0.6, 5]} /></mesh>)}
    <mesh position={[-1.0, 0.55, 0]} material={M('#9aa29e', { m: 0.6 })}><boxGeometry args={[0.04, 0.5, 0.9]} /></mesh>
    <mesh position={[0, 0.46, 0]} material={M('#e6e8e0')}><boxGeometry args={[1.9, 0.14, 0.86]} /></mesh>
    <mesh position={[0.2 + messy * 0.2, 0.54, 0]} rotation={[0, messy * 0.2, 0]} material={M('#d4dcd6')}><boxGeometry args={[1.3, 0.05, 0.92]} /></mesh>
    {[0, 1, 2].map((i) => <mesh key={'f' + i} position={[-0.1 + i * 0.4, 0.57, 0.1 - i * 0.12]} rotation={[0, 0.4 * i, 0]} material={M('#c6cec8')}><boxGeometry args={[0.36, 0.03, 0.05]} /></mesh>)}
    <mesh position={[-0.72, 0.58, 0]} material={M('#f0f2ea')}><boxGeometry args={[0.4, 0.1, 0.6]} /></mesh>
  </group>
);
export const Mic: React.FC<{ at: V3; t: number }> = ({ at, t }) => (
  <group position={at} rotation={[sway(t, 7, 0.03), 0, sway(t, 9, 0.03, 2)]}>
    <mesh position={[0, -0.4, 0]} material={M('#1a1a1a')}><cylinderGeometry args={[0.006, 0.006, 0.8, 4]} /></mesh>
    <mesh position={[0, -0.86, 0]} material={M('#2a2a2c', { m: 0.6 })}><cylinderGeometry args={[0.035, 0.025, 0.14, 8]} /></mesh>
    <mesh position={[0, -0.95, 0]} material={M('#4a4a4c', { m: 0.5 })}><icosahedronGeometry args={[0.04, 1]} /></mesh>
  </group>
);
export const Logbook: React.FC<{ at: V3; rot?: number; word?: string }> = ({ at, rot = 0, word = '' }) => {
  const mat = TM('log' + word, 512, 360, (x, w, h) => {
    x.fillStyle = '#e8dcc0'; x.fillRect(0, 0, w, h); x.strokeStyle = '#9ab0c8'; x.lineWidth = 2; for (let i = 1; i < 12; i++) { x.beginPath(); x.moveTo(0, i * 30); x.lineTo(w, i * 30); x.stroke(); }
    x.strokeStyle = '#c87a6a'; x.beginPath(); x.moveTo(60, 0); x.lineTo(60, h); x.stroke(); x.fillStyle = '#2a2a3a'; x.font = font(22, true);
    ['Day 4  09:10  subject talking, slurred', 'Day 4  14:32  reports whispering', 'voices? -'].forEach((s, i) => x.fillText(s, 70, 52 + i * 30));
    if (word) { x.fillStyle = '#1a1a3a'; x.font = font(46, true); x.fillText(word, 140, 190); x.strokeStyle = RED; x.lineWidth = 4; x.beginPath(); x.moveTo(130, 205); x.lineTo(420, 205); x.stroke(); }
    x.strokeStyle = RED; x.lineWidth = 5; x.strokeRect(330, 260, 160, 60); x.fillStyle = RED; x.font = font(28); x.fillText('RECORDED', 340, 300);
  });
  return (<group position={at} rotation={[0, rot, 0]}>
    <mesh material={M('#3a2a1c')}><boxGeometry args={[0.46, 0.02, 0.33]} /></mesh>
    <mesh position={[0, 0.012, 0]} rotation={[-Math.PI / 2, 0, 0]} material={mat}><planeGeometry args={[0.44, 0.31]} /></mesh>
  </group>);
};
export const Clipboard: React.FC<{ at: V3; rot?: V3 }> = ({ at, rot = [0, 0, 0] }) => (
  <group position={at} rotation={rot as any}>
    <mesh material={M('#7a5a36')}><boxGeometry args={[0.23, 0.32, 0.01]} /></mesh>
    <mesh position={[0, -0.01, 0.007]} material={M('#e8e2d2')}><boxGeometry args={[0.2, 0.26, 0.002]} /></mesh>
    <mesh position={[0, 0.15, 0.01]} material={M('#b8b8b0', { m: 0.7 })}><boxGeometry args={[0.08, 0.03, 0.01]} /></mesh>
  </group>
);
export const Mug: React.FC<{ at: V3; c?: string; t: number; steam?: boolean }> = ({ at, c = '#e8e0d0', t, steam }) => (
  <group position={at}>
    <mesh position={[0, 0.05, 0]} material={M(c)}><cylinderGeometry args={[0.04, 0.036, 0.1, 8]} /></mesh>
    <mesh position={[0.045, 0.05, 0]} rotation={[Math.PI / 2, 0, 0]} material={M(c)}><torusGeometry args={[0.025, 0.008, 4, 8]} /></mesh>
    {steam && [0, 1].map((i) => <mesh key={i} position={[sway(t, 3, 0.01, i), 0.14 + ((t * 0.2 + i * 0.5) % 1) * 0.15, 0]} material={G('#dfe4e2', 0.25)}><icosahedronGeometry args={[0.02 + i * 0.01, 0]} /></mesh>)}
  </group>
);
export const Headphones: React.FC<{ at: V3; rot?: number }> = ({ at, rot = 0 }) => (
  <group position={at} rotation={[0, rot, 0]}>
    <mesh position={[0, 0.06, 0]} rotation={[0, 0, 0]} material={M('#222')}><torusGeometry args={[0.08, 0.01, 4, 10, Math.PI]} /></mesh>
    {[-1, 1].map((k) => <mesh key={k} position={[k * 0.08, 0.03, 0]} rotation={[0, 0, Math.PI / 2]} material={M('#3a3a3a')}><cylinderGeometry args={[0.04, 0.04, 0.03, 8]} /></mesh>)}
  </group>
);
// ===== PADDED WALL: quilted panels with buttons (the white room)
export const Padded: React.FC<{ w: number; h: number; at: V3; rot?: number; hole?: [number, number, number, number] }> = ({ w, h, at, rot = 0, hole }) => {
  const nx = Math.round(w / 0.6), ny = Math.round(h / 0.6), sx = w / nx, sy = h / ny; const out: React.ReactNode[] = [];
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
    const cx = -w / 2 + (i + 0.5) * sx, cy = (j + 0.5) * sy;
    if (hole && cx > hole[0] && cx < hole[1] && cy > hole[2] && cy < hole[3]) continue;
    out.push(<mesh key={i + '_' + j} position={[cx, cy, 0.06]} scale={[sx * 0.49, sy * 0.49, 0.07]} material={M((i + j) % 2 ? '#e8ece6' : '#e2e6e0')}><icosahedronGeometry args={[1, 1]} /></mesh>);
    if (i > 0 && j > 0) out.push(<mesh key={'b' + i + '_' + j} position={[-w / 2 + i * sx, j * sy, 0.1]} material={M('#9aa29c')}><icosahedronGeometry args={[0.025, 0]} /></mesh>);
  }
  // the backing board leaves the hole open (the one-way glass, a door)
  const back = hole ? [[(-w / 2 + hole[0]) / 2, h / 2, hole[0] + w / 2, h], [(hole[1] + w / 2) / 2, h / 2, w / 2 - hole[1], h], [(hole[0] + hole[1]) / 2, hole[2] / 2, hole[1] - hole[0], hole[2]], [(hole[0] + hole[1]) / 2, (hole[3] + h) / 2, hole[1] - hole[0], h - hole[3]]].filter((b) => b[2] > 0.01 && b[3] > 0.01) : [[0, h / 2, w, h]];
  return (<group position={at} rotation={[0, rot, 0]}>
    {back.map(([x0, y0, ww, hh], i) => <mesh key={'bk' + i} position={[x0, y0, 0]} material={M('#d8ddd6')}><boxGeometry args={[ww, hh, 0.04]} /></mesh>)}{out}</group>);
};
const wallTiles = () => TM('tileGreen', 256, 256, tiles('#a9c4b8', '#7f998e', 4), [6, 2]);
const floorTiles = () => TM('tileFloor', 256, 256, tiles('#c8ccc4', '#8e948c', 2), [6, 6]);
// ===== THE LAB SUITE: the white room (z -6.5..0) and, behind the one-way glass, the observation room (z 0..3.8).
// keys: rec (recording lamp on), deck (reels turn), bed, straps (restraint table instead of the bed), drip, monitor (ekg|flat), flatAt
export const LabSuite: React.FC<{ t: number; rec?: boolean; deck?: boolean; straps?: boolean; drip?: boolean; monitor?: 'ekg' | 'flat' | 'off'; flatAt?: number; glow?: number; tubes?: number; ash?: boolean; mess?: number }> =
  ({ t, rec = true, deck = true, straps = false, drip = false, monitor = 'ekg', flatAt = 99, glow = 1, tubes = 1, mess = 0 }) => (
  <group>
    {/* white room */}
    <mesh position={[0, 0, -3.25]} rotation={[-Math.PI / 2, 0, 0]} material={floorTiles()}><planeGeometry args={[6, 6.5]} /></mesh>
    <Padded w={6} h={3} at={[0, 0, -6.5]} />
    <Padded w={6.5} h={3} at={[-3, 0, -3.25]} rot={Math.PI / 2} />
    <Padded w={6.5} h={3} at={[3, 0, -3.25]} rot={-Math.PI / 2} hole={[1.5, 2.7, 0, 2.2]} />
    <mesh position={[3.02, 1.05, -4.7]} rotation={[0, -Math.PI / 2, 0]} material={M('#c8ccc4')}><boxGeometry args={[1.0, 2.1, 0.08]} /></mesh>
    <mesh position={[2.96, 1.05, -4.35]} material={M('#9aa29c', { m: 0.6 })}><boxGeometry args={[0.04, 0.04, 0.16]} /></mesh>
    <mesh position={[0, 3, -3.25]} rotation={[Math.PI / 2, 0, 0]} material={M('#dfe4de')}><planeGeometry args={[6, 6.5]} /></mesh>
    {/* front wall with the big one-way glass */}
    <Padded w={6} h={3} at={[0, 0, 0]} rot={Math.PI} hole={[-1.85, 1.85, 0.8, 2.4]} />
    {/* one-way glass: from the white room it is a dark mirror (front face only), from the observation room it is see-through */}
    <mesh position={[0, 1.6, 0.0]} rotation={[0, Math.PI, 0]} material={M('#141c22', { op: 0.92, r: 0.08, m: 0.55 })}><planeGeometry args={[3.6, 1.5]} /></mesh>
    <mesh position={[0, 1.6, 0.03]} material={M('#1c2a30', { op: 0.2, r: 0.05, m: 0.4 })}><planeGeometry args={[3.6, 1.5]} /></mesh>
    {[[0, 0.83, 3.7, 0.08], [0, 2.37, 3.7, 0.08], [-1.84, 1.6, 0.08, 1.6], [1.84, 1.6, 0.08, 1.6]].map(([x0, y0, ww, hh], i) => <mesh key={'gf' + i} position={[x0, y0, 0.02]} material={M('#5a6460', { m: 0.5 })}><boxGeometry args={[ww, hh, 0.14]} /></mesh>)}
    {Array.from({ length: Math.round(2 * tubes) }, (_, i) => <Tube key={'tu' + i} at={[0, 2.95, -1.8 - i * 2.6]} len={1.4} t={t} seed={i + 2} light={2.4 * glow} bad={i === 1 ? 1 : 0} />)}
    <Mic at={[0.4, 3, -3.2]} t={t} />
    {straps ? <StrapTable at={[0, 0, -3.3]} fast /> : <SteelBed at={[-1.8, 0, -5.4]} t={t} messy={mess} />}
    {!straps && <Table at={[1.9, 0, -5.6]} w={0.7} d={0.5} h={0.7} c="#9aa29c" />}
    {!straps && <mesh position={[1.75, 0.76, -5.55]} material={M('#e8eef0', { op: 0.8 })}><cylinderGeometry args={[0.035, 0.03, 0.1, 8]} /></mesh>}
    {straps && <IVStand at={[-1.3, 0, -2.6]} t={t} drip={drip} />}
    {straps && <group position={[1.35, 0, -3.9]}><mesh position={[0, 0.45, 0]} material={M('#9aa29c', { m: 0.5 })}><boxGeometry args={[0.5, 0.9, 0.45]} /></mesh>
      <CRT at={[0, 0.9, 0]} rot={-0.6} t={t} screen={monitor === 'off' ? 'off' : monitor} flatAt={flatAt} seed={2} /></group>}
    {/* observation room (dark) */}
    <mesh position={[0, 0, 1.9]} rotation={[-Math.PI / 2, 0, 0]} material={M('#2e3634')}><planeGeometry args={[6, 3.8]} /></mesh>
    <mesh position={[0, 1.4, 3.8]} material={M('#4a5a54')}><boxGeometry args={[6, 2.8, 0.06]} /></mesh>
    <mesh position={[-3, 1.4, 1.9]} rotation={[0, Math.PI / 2, 0]} material={wallTiles()}><planeGeometry args={[3.8, 2.8]} /></mesh>
    <mesh position={[3, 1.4, 1.9]} rotation={[0, -Math.PI / 2, 0]} material={wallTiles()}><planeGeometry args={[3.8, 2.8]} /></mesh>
    <mesh position={[0, 2.8, 1.9]} rotation={[Math.PI / 2, 0, 0]} material={M('#2a302e')}><planeGeometry args={[6, 3.8]} /></mesh>
    <Table at={[0, 0, 0.55]} w={4.2} d={0.7} h={0.78} c="#5a5448" />
    <TapeDeck at={[-0.9, 0.815, 0.5]} t={t} run={deck} />
    <CRT at={[0.6, 0.815, 0.45]} rot={0.15} t={t} screen={monitor === 'off' ? 'off' : monitor} flatAt={flatAt} />
    <CRT at={[1.5, 0.815, 0.5]} rot={-0.1} t={t} screen="text" s={0.85} />
    <Headphones at={[-0.25, 0.815, 0.65]} rot={0.4} />
    <Logbook at={[0.05, 0.825, 0.72]} rot={0.15 + Math.PI} word="psychosis" />
    <Mug at={[-1.6, 0.815, 0.62]} t={t} steam />
    <mesh position={[1.0, 0.825, 0.78]} material={M('#3a3a38')}><cylinderGeometry args={[0.06, 0.05, 0.02, 8]} /></mesh>
    <RecLamp at={[0, 2.55, 0.06]} t={t} on={rec} />
    {[-1.2, 0.2, 1.4].map((x0, i) => <Chair key={'ch' + i} at={[x0, 0, 1.35]} rot={Math.PI + 0.1 * i} c="#4a4038" />)}
    <Cabinet at={[2.55, 0, 3.3]} rot={Math.PI} h={1.32} />
    <Crucifix at={[-2.96, 1.9, 2.4]} rot={Math.PI / 2} />
    <mesh position={[0, 2.75, 2.2]} material={M('#d8dcd6', { e: '#c8d8d0', ei: 0.25 * glow })}><boxGeometry args={[1.0, 0.04, 0.2]} /></mesh>
    <pointLight position={[0, 2.3, 2.6]} intensity={0.55} distance={4} decay={1.6} color="#a8c0b8" />
  </group>
);
// ===== OUTSIDE: the St. Brendan Institute behind its chain-link gate in a pine forest. snow = the last winter, chained = closed
export const Institute: React.FC<{ t: number; snow?: boolean; chained?: boolean; lit?: number; gate?: number }> = ({ t, snow = false, chained = false, lit = 1, gate = 0 }) => {
  const sign = TM('sign', 512, 256, (x, w, h) => { x.fillStyle = '#e8e6dc'; x.fillRect(0, 0, w, h); x.strokeStyle = '#2a3a34'; x.lineWidth = 10; x.strokeRect(8, 8, w - 16, h - 16);
    x.fillStyle = '#1e2e28'; x.textAlign = 'center'; x.font = font(46); x.fillText('ST. BRENDAN', w / 2, 82); x.fillText('INSTITUTE', w / 2, 136); x.fillStyle = RED; x.font = font(36); x.fillText('RESTRICTED AREA', w / 2, 206); });
  const mesh = TM('chain', 128, 128, (x, w, h) => { x.clearRect(0, 0, w, h); x.strokeStyle = '#b8bcb8'; x.lineWidth = 4; for (let i = -1; i < 3; i++) { x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64 + 128, 128); x.stroke(); x.beginPath(); x.moveTo(i * 64 + 128, 0); x.lineTo(i * 64, 128); x.stroke(); } }, [24, 2]);
  (mesh as any).transparent = true; (mesh as any).alphaTest = 0.3; (mesh as any).side = THREE.DoubleSide;
  const q = rng(4);
  return (<group>
    <Ground c={snow ? '#b8c0cc' : '#1e2a22'} size={120} hill={0.8} flat={14} />
    <Forest t={t} n={110} area={[-45, 45, -60, 20]} clear={[[-12, 12, -24, 14]]} seed={5} snow={snow} />
    {/* the building */}
    <group position={[0, 0, -16]}>
      <mesh position={[0, 3.5, 0]} material={M(snow ? '#8a8e8c' : '#7a7e78')}><boxGeometry args={[18, 7, 9]} /></mesh>
      <mesh position={[0, 7.1, 0]} material={M('#4a4e4a')}><boxGeometry args={[18.4, 0.3, 9.4]} /></mesh>
      {snow && <mesh position={[0, 7.3, 0]} material={M('#dfe6ee')}><boxGeometry args={[18.2, 0.1, 9.2]} /></mesh>}
      {Array.from({ length: 14 }, (_, i) => { const r = i < 7 ? 0 : 1, c = i % 7; const on = lit > 0 && q() > (r ? 0.5 : 0.35);
        return <BWindow key={i} at={[-7.2 + c * 2.4, 1.9 + r * 2.8, 4.52]} w={1.2} h={1.1} lit={on ? lit : 0} t={t} seed={i} light={on ? 0.6 : 0} frame="#3a3e3a" />; })}
      <mesh position={[0, 1.3, 4.6]} material={M('#3a2e22')}><boxGeometry args={[1.6, 2.6, 0.12]} /></mesh>
      <mesh position={[0, 2.85, 5.3]} material={M('#5a5e58')}><boxGeometry args={[3.4, 0.15, 1.6]} /></mesh>
      <mesh position={[0, 2.95, 4.58]} material={M('#e8d8a8', { e: '#ffcf8a', ei: lit > 0 ? 1 : 0 })}><boxGeometry args={[0.4, 0.15, 0.05]} /></mesh>
      {lit > 0 && <pointLight position={[0, 2.5, 6]} intensity={2.2 * lit} distance={8} decay={1.5} color="#ffc888" />}
      <group position={[0, 5.6, 4.56]}><mesh material={M('#c8c4b4')}><boxGeometry args={[0.18, 1.2, 0.08]} /></mesh><mesh position={[0, 0.2, 0]} material={M('#c8c4b4')}><boxGeometry args={[0.7, 0.18, 0.08]} /></mesh></group>
    </group>
    {/* chain-link fence + the gate */}
    {[-1, 1].map((k) => <group key={k}>
      <mesh position={[k * 7.5, 1.25, -3]} material={mesh}><planeGeometry args={[11, 2.5]} /></mesh>
      {Array.from({ length: 5 }, (_, i) => <mesh key={i} position={[k * (2.1 + i * 2.6), 1.3, -3]} material={M('#8a8e8a', { m: 0.6 })}><cylinderGeometry args={[0.05, 0.05, 2.6, 6]} /></mesh>)}
      <mesh position={[k * 7.5, 2.55, -3]} rotation={[0, 0, Math.PI / 2]} material={M('#8a8e8a', { m: 0.6 })}><cylinderGeometry args={[0.03, 0.03, 11, 4]} /></mesh>
      <group position={[k * 2.05, 0, -3]} rotation={[0, k * gate * 1.2, 0]}>
        <mesh position={[-k * 1.0, 1.2, 0]} material={mesh}><planeGeometry args={[2.0, 2.3]} /></mesh>
        {[[0, 1.2, 0.05, 2.3], [-k * 2.0, 1.2, 0.05, 2.3], [-k * 1.0, 2.35, 2.0, 0.05], [-k * 1.0, 0.1, 2.0, 0.05]].map(([x0, y0, ww, hh], i) => <mesh key={i} position={[x0, y0, 0]} material={M('#9a9e9a', { m: 0.6 })}><boxGeometry args={[ww, hh, 0.05]} /></mesh>)}
      </group>
    </group>)}
    <mesh position={[0.95, 1.5, -2.92]} material={sign}><planeGeometry args={[1.4, 0.7]} /></mesh>
    {chained && <group position={[0, 1.15, -2.9]}>{Array.from({ length: 9 }, (_, i) => <mesh key={i} position={[-0.32 + i * 0.08, Math.sin(i * 0.7) * 0.04, 0]} rotation={[0, 0, i % 2 ? 0 : Math.PI / 2]} material={M('#6a6460', { m: 0.7 })}><torusGeometry args={[0.03, 0.009, 4, 8]} /></mesh>)}
      <mesh position={[0.05, -0.12, 0.02]} material={M('#a08838', { m: 0.7 })}><boxGeometry args={[0.09, 0.11, 0.04]} /></mesh></group>}
    {/* floodlight pole */}
    <group position={[4.2, 0, -4.2]}>
      <mesh position={[0, 3, 0]} material={M('#5a5e5a', { m: 0.5 })}><cylinderGeometry args={[0.07, 0.1, 6, 6]} /></mesh>
      <mesh position={[-0.2, 6, 0.2]} rotation={[0.6, 0.3, 0]} material={M('#f4f8ff', { e: '#f0f6ff', ei: lit > 0 ? 2 : 0.1 })}><boxGeometry args={[0.6, 0.35, 0.2]} /></mesh>
      {lit > 0 && <pointLight position={[-1, 5, 1.6]} intensity={6 * lit} distance={16} decay={1.3} color="#dfe8ff" />}
      {lit > 0 && <Halo at={[-0.2, 6, 0.4]} r={1.2} c="#cfdcff" o={0.3} t={t} />}
    </group>
    {/* a 1980s station wagon */}
    {!snow && <group position={[-4.6, 0, -8]} rotation={[0, 0.5, 0]}>
      <mesh position={[0, 0.55, 0]} material={M('#6a3a2a')}><boxGeometry args={[1.8, 0.6, 4.6]} /></mesh>
      <mesh position={[0, 1.05, -0.3]} material={M('#5a3224')}><boxGeometry args={[1.7, 0.5, 3.0]} /></mesh>
      <mesh position={[0, 1.05, -0.3]} material={M('#1a2228', { r: 0.2, m: 0.3 })}><boxGeometry args={[1.72, 0.36, 2.8]} /></mesh>
      <mesh position={[0, 0.62, 0.95]} material={M('#b8a070', { m: 0.6 })}><boxGeometry args={[1.82, 0.08, 1.2]} /></mesh>
      {[[-0.85, 1.5], [0.85, 1.5], [-0.85, -1.5], [0.85, -1.5]].map(([x0, z0], i) => <mesh key={i} position={[x0, 0.3, z0]} rotation={[0, 0, Math.PI / 2]} material={M('#141414')}><cylinderGeometry args={[0.32, 0.32, 0.22, 10]} /></mesh>)}
    </group>}
    {[[-9, 0, 2], [8, 0, 4], [11, 0, -6]].map((p, i) => <Rock key={i} at={p as V3} s={0.9} seed={i + 3} />)}
    <Mist t={t} n={8} area={[-20, 20, -24, 8]} y={0.6} o={0.16} c={snow ? '#c8d2e0' : '#6a7a90'} />
    {snow && <Flakes t={t} n={360} box={[-12, 12, 0, 9, -22, 10]} kind="snow" />}
  </group>);
};
// ===== THE BRIEFING ROOM (night, the team plans): chalkboard, crucifix, table, files, mugs, tape deck, blinds
export const Briefing: React.FC<{ t: number; marks?: number }> = ({ t, marks = 5 }) => (
  <group>
    <mesh position={[0, 0, -0.5]} rotation={[-Math.PI / 2, 0, 0]} material={floorTiles()}><planeGeometry args={[8, 7]} /></mesh>
    <mesh position={[0, 1.5, -4]} material={wallTiles()}><planeGeometry args={[8, 3]} /></mesh>
    <mesh position={[-4, 1.5, -0.5]} rotation={[0, Math.PI / 2, 0]} material={wallTiles()}><planeGeometry args={[7, 3]} /></mesh>
    <mesh position={[4, 1.5, -0.5]} rotation={[0, -Math.PI / 2, 0]} material={wallTiles()}><planeGeometry args={[7, 3]} /></mesh>
    <mesh position={[0, 3, -0.5]} rotation={[Math.PI / 2, 0, 0]} material={M('#cfd4cc')}><planeGeometry args={[8, 7]} /></mesh>
    <Chalkboard at={[-0.4, 1.6, -3.95]} marks={marks} />
    <Crucifix at={[2.4, 1.95, -3.96]} s={1.1} />
    <Blinds at={[3.96, 1.6, -1.6]} rot={-Math.PI / 2} w={1.4} h={1.2} t={t} />
    <Table at={[0, 0, -1.2]} w={3.2} d={1.2} h={0.78} c="#6a5a46" />
    <Papers at={[-0.9, 0.815, -1.1]} rot={0.2} /><Papers at={[0.8, 0.815, -1.3]} rot={-0.3} n={3} />
    <Mug at={[0.2, 0.815, -0.8]} t={t} steam /><Mug at={[-1.3, 0.815, -1.5]} t={t} c="#6a8a7a" />
    <TapeDeck at={[1.1, 0.815, -0.95]} rot={-0.3} t={t} run={false} />
    <DeskLamp at={[-1.4, 0.815, -1.0]} rot={0.6} t={t} />
    {[[-1.0, -0.35, Math.PI], [0.4, -0.35, Math.PI], [1.3, -2.0, 0], [-0.5, -2.0, 0]].map(([x0, z0, r], i) => <Chair key={i} at={[x0, 0, z0]} rot={r} c="#4a4038" />)}
    <Cabinet at={[-3.6, 0, -2.6]} rot={Math.PI / 2} h={1.32} />
    <Tube at={[0, 2.95, -1.2]} len={1.6} t={t} seed={4} light={2.6} />
  </group>
);
// ===== THE CONSENT OFFICE: desk, lamp, papers, pen, Margaret's photo, cabinet, crucifix, blinds
export const Office: React.FC<{ t: number }> = ({ t }) => (
  <group>
    <mesh position={[0, 0, -0.5]} rotation={[-Math.PI / 2, 0, 0]} material={M('#4a3e32')}><planeGeometry args={[5, 5]} /></mesh>
    <mesh position={[0, 1.5, -2.5]} material={M('#8a9a8e')}><planeGeometry args={[5, 3]} /></mesh>
    <mesh position={[-2.5, 1.5, -0.5]} rotation={[0, Math.PI / 2, 0]} material={M('#7e8e82')}><planeGeometry args={[5, 3]} /></mesh>
    <mesh position={[2.5, 1.5, -0.5]} rotation={[0, -Math.PI / 2, 0]} material={M('#7e8e82')}><planeGeometry args={[5, 3]} /></mesh>
    <Table at={[0, 0, -0.9]} w={1.6} d={0.8} h={0.76} c="#5a4430" />
    <DeskLamp at={[-0.55, 0.795, -1.05]} rot={0.5} t={t} />
    <Papers at={[0.05, 0.795, -0.75]} rot={0.05} n={3} />
    <Pen at={[0.2, 0.8, -0.72]} rot={[Math.PI / 2, 0, 0.9]} />
    <PhotoFrame at={[0.55, 0.88, -1.05]} rot={-0.35} />
    <Cabinet at={[-1.9, 0, -2.1]} h={1.32} />
    <Crucifix at={[0.4, 1.9, -2.48]} />
    <Blinds at={[1.4, 1.65, -2.47]} w={1.0} h={1.1} t={t} />
    <Chair at={[0, 0, -0.25]} rot={Math.PI} c="#4a3a2e" /><Chair at={[0, 0, -1.6]} c="#4a3a2e" />
  </group>
);
// ===== THE OPERATING THEATRE (no cutting is ever shown)
export const Theatre: React.FC<{ t: number; doors?: number; outside?: boolean }> = ({ t, doors = 0, outside = false }) => (
  <group>
    <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} material={floorTiles()}><planeGeometry args={[8, 9]} /></mesh>
    <mesh position={[0, 1.6, -3.5]} material={wallTiles()}><planeGeometry args={[8, 3.2]} /></mesh>
    <mesh position={[-4, 1.6, 0]} rotation={[0, Math.PI / 2, 0]} material={wallTiles()}><planeGeometry args={[9, 3.2]} /></mesh>
    <mesh position={[4, 1.6, 0]} rotation={[0, -Math.PI / 2, 0]} material={wallTiles()}><planeGeometry args={[9, 3.2]} /></mesh>
    <OpTable at={[0, 0, -0.6]} />
    <SurgLamp at={[0, 2.1, -0.6]} t={t} />
    <group position={[1.6, 0, -1.6]}><mesh position={[0, 0.45, 0]} material={M('#9aa29c', { m: 0.5 })}><boxGeometry args={[0.6, 0.9, 0.5]} /></mesh><CRT at={[0, 0.9, 0]} rot={-0.5} t={t} /></group>
    <IVStand at={[-1.3, 0, -1.4]} t={t} />
    <Tray at={[1.2, 0, 0.3]} covered />
    <Lightbox at={[-1.6, 1.7, -3.45]} />
    <Cabinet at={[3.6, 0, -2.6]} rot={-Math.PI / 2} h={1.65} c="#8a9a94" />
    {/* the doors: from outside the camera sees them closed with the glow behind */}
    <TheatreDoors at={[0, 0, 3.2]} open={doors} lit={1} />
    {outside && <group>
      <mesh position={[0, 0, 5.5]} rotation={[-Math.PI / 2, 0, 0]} material={M('#2e3634')}><planeGeometry args={[8, 4.4]} /></mesh>
      {[[-2.53, 1.6, 2.95, 3.2], [2.53, 1.6, 2.95, 3.2], [0, 2.8, 2.1, 0.8]].map(([x0, y0, ww, hh], i) => <mesh key={i} position={[x0, y0, 3.18]} material={M('#4e6460')}><planeGeometry args={[ww, hh]} /></mesh>)}
      <mesh position={[0, 1.4, 6.4]} rotation={[0, Math.PI, 0]} material={M('#3e5450')}><planeGeometry args={[8, 3.2]} /></mesh>
      <Tube at={[0, 2.9, 5.6]} len={1.2} t={t} seed={6} light={0.8} bad={1} />
    </group>}
  </group>
);
// ===== THE VOID inside his mind: a black plain, low fog, the far tall door of light (the gateway). red = Day 17. light 0 = the light is gone
export const Void: React.FC<{ t: number; red?: boolean; light?: number }> = ({ t, red = false, light = 1 }) => (
  <group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} material={M(red ? '#1a0604' : '#05070b', { r: 0.35, m: 0.3 })}><planeGeometry args={[200, 200]} /></mesh>
    <group position={[0, 0, -48]}>
      <mesh position={[0, 5, 0]} material={G(red ? '#ff8a5a' : '#e6ecff', Math.max(0.02, light))}><planeGeometry args={[2.6, 10]} /></mesh>
      {light > 0.05 && <Halo at={[0, 5, 0.5]} r={9} c={red ? '#ff5a2a' : '#9fb4ff'} o={0.28 * light} t={t} />}
      {light > 0.05 && <pointLight position={[0, 5, 4]} intensity={8 * light} distance={60} decay={1.1} color={red ? '#ff6a40' : '#c8d6ff'} />}
    </group>
    {red && <mesh position={[0, 4, -70]} material={G('#7a1406', 0.6)}><planeGeometry args={[300, 12]} /></mesh>}
    <Mist t={t} n={10} area={[-30, 30, -40, 8]} y={0.25} o={red ? 0.14 : 0.1} c={red ? '#6a2416' : '#3a4a6a'} size={8} />
    {red && <Flakes t={t} n={380} box={[-14, 14, 0, 9, -20, 8]} kind="ash" />}
  </group>
);
// ===== HIS OLD BEDROOM (the dream): bed with a quilt, nightstand + lamp, wardrobe, moon window, rug, Margaret's photo
export const DreamRoom: React.FC<{ t: number }> = ({ t }) => (
  <group>
    <Room t={t} w={6} d={6} h={2.8} wall="plank" wallC="#4a3e46" floorC="#3a2e26" beams={false} window={{ x: 1.8, moon: true }} seed={3} />
    <Bed at={[0, 0, -1.4]} t={t} blanket="#5a4a62" breathe />
    <Rug at={[0, 0.01, 0.6]} w={2.4} d={1.5} c="#4a2a2a" c2="#7a6a4a" />
    <Table at={[1.4, 0, -2.3]} w={0.5} d={0.45} h={0.6} c="#4a3426" />
    <DeskLamp at={[1.3, 0.635, -2.35]} rot={-0.4} t={t} />
    <PhotoFrame at={[1.55, 0.72, -2.2]} rot={-0.6} />
    <group position={[-2.3, 0, -2.4]}><mesh position={[0, 1.0, 0]} material={M('#3a2a22')}><boxGeometry args={[1.1, 2.0, 0.6]} /></mesh>
      <mesh position={[0, 1.0, 0.31]} material={M('#2e2018')}><boxGeometry args={[0.02, 1.8, 0.01]} /></mesh>
      {[-1, 1].map((k) => <mesh key={k} position={[k * 0.08, 1.05, 0.32]} material={M('#b89a58', { m: 0.6 })}><icosahedronGeometry args={[0.025, 0]} /></mesh>)}</group>
    <Crucifix at={[0, 1.7, -2.95]} />
  </group>
);
