import React, { useMemo } from 'react';
import * as THREE from 'three';
import { M, G, PAL, rng, sway, noise1, ss, lerp, clamp, flick, seg, V3 } from './k3/core';
import { Night, Ground, Grass, Mist, Halo } from './k3/World';
import { Rock, Bush, Fence } from './k3/Nature';
import { Table, Chair } from './k3/Interior';
import { Bat as Bat_ } from './ZooAnimals';
// ===== STORY KIT s: "THE LION CAGE" - a small town zoo (Ashbury Zoo), from a grey school-trip morning to a violet dusk to night.
// Palette: dusty zoo greens and sand paths, violet-plum dusk, warm sodium lamp light, the cold teal of glass tanks,
// ONE red accent (the DANGER sign on the keeper's gate, Lily's ribbons, the red floor lights of the night house).
// Every model is MeshStandardMaterial flatShading (core M); every place has moving life (sway, flicker, breathing animals).
export const ZP = { lamp: '#ffc77a', lampGlow: '#ffb060', red: '#c8302a', teal: '#7fd0c0', path: '#8e8068', pathN: '#5e5648', grass: '#4c5c3a',
  grassD: '#3a4a30', leaf: '#4a6438', leafD: '#2e4428', trunk: '#4a3a2a', iron: '#262a2a', brick: '#7a6050', concrete: '#7a7670', bus: '#b8962e' };
export type Tod = 'day' | 'dusk' | 'night' | 'dawn';
// ---- one light rig per time of day (the night look comes from the tint and the fog, never from a black picture)
export const Sky3: React.FC<{ t: number; tod: Tod; density?: number; amb?: number; key?: number; indoor?: boolean }> = ({ t, tod, density, amb, key, indoor }) => {
  if (tod === 'day') return <Night t={t} indoor={indoor} sky="#a3adb2" fog="#a2abae" density={density ?? 0.012} moon={[-10, 16, 12]} moonI={key ?? 2.5} moonC="#fff0d8" amb={amb ?? 0.95} ambC="#b8c0c4" hemi={1.0} disc={null} stars={false} rim={0.55} fill={0.65} />;
  if (tod === 'dawn') return <Night t={t} indoor={indoor} sky="#b49a86" fog="#a8968c" density={density ?? 0.016} moon={[-12, 6, 12]} moonI={key ?? 2.4} moonC="#ffd6a0" amb={amb ?? 0.9} ambC="#c0a8a0" hemi={0.9} disc={[-60, 5, -110]} discR={6} discC="#ffd890" stars={false} rim={0.6} fill={0.55} />;
  if (tod === 'dusk') return <Night t={t} indoor={indoor} sky="#56405e" fog="#4c3a56" density={density ?? 0.022} moon={[-12, 7, 11]} moonI={key ?? 1.9} moonC="#ffb88a" amb={amb ?? 0.78} ambC="#8e72a0" hemi={0.85} disc={[48, 6, -110]} discR={5} discC="#ffb070" stars={false} rim={0.7} fill={0.55} />;
  return <Night t={t} indoor={indoor} sky="#141c30" fog="#1a2238" density={density ?? 0.034} moonI={key ?? 2.0} amb={amb ?? 0.62} rim={0.75} fill={0.5} />;
};
// ---- canvas textures for every sign and paper (made once, cached by key; English only)
const TEX = new Map<string, THREE.CanvasTexture>();
export const canvasTex = (key: string, w: number, h: number, draw: (x: CanvasRenderingContext2D, w: number, h: number) => void) => {
  let tx = TEX.get(key); if (tx) return tx;
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const x = cv.getContext('2d')!; draw(x, w, h);
  tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4; TEX.set(key, tx); return tx;
};
const TM = new Map<string, THREE.Material>();
const texMat = (key: string, tx: THREE.Texture, glow = 0) => { const k = key + glow; let m = TM.get(k); if (!m) { m = new THREE.MeshStandardMaterial({ map: tx, roughness: 0.9, emissive: glow ? '#ffffff' : '#000000', emissiveMap: glow ? tx : null, emissiveIntensity: glow }); TM.set(k, m); } return m; };
export const F = (px: number, b = true, it = false) => `${it ? 'italic ' : ''}${b ? '700 ' : ''}${px}px Lora, Georgia, serif`;
const grime = (x: CanvasRenderingContext2D, w: number, h: number, seed: number, c = 'rgba(60,40,20,', n = 500, a = 0.12) => { const q = rng(seed); for (let i = 0; i < n; i++) { x.fillStyle = c + (q() * a) + ')'; const s = 2 + q() * 7; x.fillRect(q() * w, q() * h, s, s); } };
export const Sign: React.FC<{ k: string; w: number; h: number; at: V3; rot?: V3; draw: (x: CanvasRenderingContext2D, w: number, h: number) => void; px?: number; glow?: number; back?: string }> = ({ k, w, h, at, rot = [0, 0, 0], draw, px = 512, glow = 0, back = '#2a2622' }) => {
  const tx = canvasTex(k, px, Math.round(px * h / w), draw);
  return <group position={at} rotation={rot}>
    <mesh position={[0, 0, -0.02]} material={M(back)}><boxGeometry args={[w + 0.06, h + 0.06, 0.03]} /></mesh>
    <mesh position={[0, 0, 0.001]} material={texMat(k, tx, glow)}><planeGeometry args={[w, h]} /></mesh>
  </group>;
};
// ---- the signs and papers of the story
export const drawZooSign = (x: CanvasRenderingContext2D, w: number, h: number) => { x.fillStyle = '#2e3a2c'; x.fillRect(0, 0, w, h); x.strokeStyle = '#c8b98a'; x.lineWidth = 8; x.strokeRect(12, 12, w - 24, h - 24); x.fillStyle = '#e6d8b0'; x.textAlign = 'center'; x.font = F(h * 0.42); x.fillText('ASHBURY ZOO', w / 2, h * 0.58); x.font = F(h * 0.16, false); x.fillText('EST. 1931', w / 2, h * 0.84); grime(x, w, h, 3); };
export const drawDanger = (x: CanvasRenderingContext2D, w: number, h: number) => { x.fillStyle = ZP.red; x.fillRect(0, 0, w, h); x.strokeStyle = '#f2e4d0'; x.lineWidth = 7; x.strokeRect(10, 10, w - 20, h - 20); x.fillStyle = '#f6ead8'; x.textAlign = 'center'; x.font = F(h * 0.3); x.fillText('DANGER', w / 2, h * 0.45); x.font = F(h * 0.15); x.fillText('KEEPERS ONLY', w / 2, h * 0.75); grime(x, w, h, 5, 'rgba(40,10,10,', 300, 0.15); };
export const drawPlains = (x: CanvasRenderingContext2D, w: number, h: number) => { x.fillStyle = '#8a7a5a'; x.fillRect(0, 0, w, h); x.fillStyle = '#3e3424'; x.textAlign = 'center'; x.font = F(h * 0.2); x.fillText('AFRICAN PLAINS', w / 2, h * 0.32); x.font = F(h * 0.13); x.fillText('OPENING SOON', w / 2, h * 0.56); x.font = F(h * 0.12, false); x.fillText('1988', w / 2, h * 0.8); grime(x, w, h, 8, 'rgba(110,50,20,', 900, 0.4); grime(x, w, h, 9, 'rgba(30,20,10,', 400, 0.3); };
export const drawSimple = (txt: string, bg = '#2e3a2c', fg = '#e6d8b0') => (x: CanvasRenderingContext2D, w: number, h: number) => { x.fillStyle = bg; x.fillRect(0, 0, w, h); x.fillStyle = fg; x.textAlign = 'center'; x.font = F(h * 0.5); x.fillText(txt, w / 2, h * 0.68); grime(x, w, h, txt.length); };
export const drawBadge = (x: CanvasRenderingContext2D, w: number, h: number) => { x.fillStyle = '#ecebe6'; x.fillRect(0, 0, w, h); x.fillStyle = '#3e5a44'; x.fillRect(0, 0, w, h * 0.2); x.fillStyle = '#f0ead8'; x.textAlign = 'center'; x.font = F(h * 0.12); x.fillText('ASHBURY ZOO', w / 2, h * 0.14); x.fillStyle = '#2a2a2a'; x.font = F(h * 0.17); x.fillText('VISITOR', w * 0.66, h * 0.42); x.font = F(h * 0.09, false); x.fillText('CHAPERONE', w * 0.66, h * 0.58); x.fillText('NAME: ______', w * 0.66, h * 0.76); x.strokeStyle = '#8a8a86'; x.lineWidth = 4; x.setLineDash([10, 8]); x.strokeRect(w * 0.08, h * 0.28, w * 0.28, h * 0.6); x.setLineDash([]); };
export const drawMap = (x: CanvasRenderingContext2D, w: number, h: number) => { x.fillStyle = '#e4dcc4'; x.fillRect(0, 0, w, h); grime(x, w, h, 12, 'rgba(90,70,40,', 700, 0.08); x.strokeStyle = '#c87a2a'; x.lineWidth = 7; x.lineCap = 'round';
  // a child's lion in orange crayon: round mane of zigzags, a smiling face, four stick legs, a curly tail, a sun
  const cx = w * 0.42, cy = h * 0.45, r = h * 0.17; x.beginPath(); for (let i = 0; i <= 24; i++) { const a = (i / 24) * Math.PI * 2; const rr = i % 2 ? r * 1.35 : r * 1.1; x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } x.stroke();
  x.beginPath(); x.arc(cx, cy, r * 0.75, 0, Math.PI * 2); x.stroke(); x.fillStyle = '#3a2a1a'; x.beginPath(); x.arc(cx - r * 0.28, cy - r * 0.12, 6, 0, 7); x.arc(cx + r * 0.28, cy - r * 0.12, 6, 0, 7); x.fill();
  x.beginPath(); x.arc(cx, cy + r * 0.1, r * 0.32, 0.2, Math.PI - 0.2); x.stroke(); x.beginPath(); x.ellipse(cx + r * 1.9, cy + r * 0.9, r * 1.3, r * 0.55, 0, 0, 7); x.stroke();
  [0.9, 1.5, 2.3, 2.9].forEach((k) => { x.beginPath(); x.moveTo(cx + r * k, cy + r * 1.3); x.lineTo(cx + r * k, cy + r * 2.1); x.stroke(); });
  x.beginPath(); x.moveTo(cx + r * 3.2, cy + r * 0.8); x.quadraticCurveTo(cx + r * 4.0, cy - r * 0.2, cx + r * 3.6, cy - r * 0.5); x.stroke();
  x.strokeStyle = '#c8a030'; x.beginPath(); x.arc(w * 0.85, h * 0.15, h * 0.07, 0, 7); x.stroke(); x.fillStyle = '#4a5a8a'; x.font = F(h * 0.08, true, true); x.fillText('Danny', w * 0.72, h * 0.92); x.strokeStyle = '#5a8a4a'; x.lineWidth = 4; x.beginPath(); for (let i = 0; i < 30; i++) x.lineTo(w * 0.1 + i * w * 0.027, h * 0.8 + (i % 2 ? -10 : 0)); x.stroke(); };
export const drawSlip = (x: CanvasRenderingContext2D, w: number, h: number) => { x.fillStyle = '#f2efe6'; x.fillRect(0, 0, w, h); grime(x, w, h, 21, 'rgba(80,70,50,', 300, 0.05); x.fillStyle = '#2a2a2a'; x.textAlign = 'left'; x.font = F(h * 0.05); x.fillText('ASHBURY ELEMENTARY', w * 0.08, h * 0.1); x.font = F(h * 0.04, false); x.fillText('Class trip: Ashbury Zoo  -  Friday', w * 0.08, h * 0.17); x.fillText('Students must stay with their group.', w * 0.08, h * 0.24);
  x.strokeStyle = '#9a9a96'; x.lineWidth = 2; x.setLineDash([8, 6]); x.beginPath(); x.moveTo(0, h * 0.32); x.lineTo(w, h * 0.32); x.stroke(); x.setLineDash([]);
  x.font = F(h * 0.05); x.textAlign = 'center'; x.fillStyle = '#3e5a8a'; x.fillText('PERMISSION SLIP', w / 2, h * 0.42); x.textAlign = 'left'; x.fillStyle = '#2a2a2a'; x.font = F(h * 0.04, false);
  x.strokeRect(w * 0.08, h * 0.48, h * 0.04, h * 0.04); x.fillText('My child may go on the trip.', w * 0.16, h * 0.515);
  [['Parent signature', 0.66], ['Date', 0.66]].forEach(([s], i) => { x.beginPath(); x.moveTo(w * (0.08 + i * 0.5), h * 0.64); x.lineTo(w * (0.42 + i * 0.5), h * 0.64); x.stroke(); x.font = F(h * 0.03, false); x.fillText(String(s), w * (0.08 + i * 0.5), h * 0.68); });
  x.font = F(h * 0.045); x.fillText('Chaperone:', w * 0.08, h * 0.82); x.beginPath(); x.moveTo(w * 0.36, h * 0.83); x.lineTo(w * 0.9, h * 0.83); x.stroke();
  x.fillStyle = '#1e2a3e'; x.font = F(h * 0.07, false, true); x.fillText('Ms. Pell', w * 0.42, h * 0.81); };
export const drawPost = (txt: string) => (x: CanvasRenderingContext2D, w: number, h: number) => { x.fillStyle = '#2e3a2c'; x.fillRect(0, 0, w, h); x.fillStyle = '#e6d8b0'; x.font = F(h * 0.46); x.textAlign = 'left'; x.fillText(txt, w * 0.1, h * 0.66); x.beginPath(); x.moveTo(w * 0.97, h / 2); x.lineTo(w * 0.86, h * 0.15); x.lineTo(w * 0.86, h * 0.85); x.fill(); };
// ---- small parts
export const Tree: React.FC<{ at: V3; s?: number; t: number; seed?: number; c?: string; bare?: boolean }> = ({ at, s = 1, t, seed = 1, c = ZP.leaf, bare = false }) => {
  const q = rng(seed); const blobs = useMemo(() => Array.from({ length: 4 }, () => [q() - 0.5, q(), q() - 0.5, 0.7 + q() * 0.5]), [seed]);
  const w = sway(t, 5 + (seed % 3), 0.03, seed);
  return <group position={at} scale={s}>
    <mesh position={[0, 1.1, 0]} material={M(ZP.trunk)}><cylinderGeometry args={[0.1, 0.16, 2.2, 6]} /></mesh>
    <group rotation={[w, 0, w * 0.7]}>
      {bare ? [0, 1, 2, 3].map((i) => <mesh key={i} position={[0.3 * Math.cos(i * 1.7), 2.4, 0.3 * Math.sin(i * 1.7)]} rotation={[Math.sin(i) * 0.7, 0, Math.cos(i * 1.3) * 0.7]} material={M(ZP.trunk)}><cylinderGeometry args={[0.03, 0.06, 1.0, 4]} /></mesh>)
        : blobs.map((b, i) => <mesh key={i} position={[b[0] * 1.2, 2.5 + b[1] * 0.9, b[2] * 1.2]} scale={b[3]} material={M(i % 2 ? c : ZP.leafD)}><icosahedronGeometry args={[0.95, 0]} /></mesh>)}
    </group>
  </group>;
};
// lamp post with the closing-horn speaker on top. on = 0..1 (light), horn = 0..1 (sound rings leave the horn)
export const LampPost: React.FC<{ at: V3; t: number; on?: number; horn?: number; seed?: number; rot?: number; light?: number }> = ({ at, t, on = 1, horn = 0, seed = 1, rot = 0, light = 2.6 }) => {
  const k = on * flick(t, seed, 0.06);
  return <group position={at} rotation={[0, rot, 0]}>
    <mesh position={[0, 0.15, 0]} material={M(ZP.iron)}><cylinderGeometry args={[0.12, 0.16, 0.3, 6]} /></mesh>
    <mesh position={[0, 1.75, 0]} material={M(ZP.iron)}><cylinderGeometry args={[0.045, 0.06, 3.3, 6]} /></mesh>
    <mesh position={[0, 3.45, 0]} material={M(ZP.iron)}><coneGeometry args={[0.24, 0.22, 6]} /></mesh>
    <mesh position={[0, 3.22, 0]} material={on > 0.05 ? G(ZP.lamp, 0.4 + 0.6 * on) : M('#3a3a36')}><cylinderGeometry args={[0.13, 0.1, 0.3, 6]} /></mesh>
    {on > 0.05 && <pointLight position={[0, 3.0, 0]} intensity={light * k} distance={9} decay={1.5} color={ZP.lamp} />}
    {on > 0.05 && <Halo at={[0, 3.2, 0]} r={0.55} c={ZP.lampGlow} o={0.38 * on} t={t} seed={seed} />}
    {/* the horn speaker */}
    <group position={[0.08, 2.75, 0.05]} rotation={[0, 0.5, -0.2]}>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.14]} material={M('#4a4e4a')}><cylinderGeometry args={[0.15, 0.05, 0.3, 8, 1, true]} /></mesh>
      <mesh material={M('#3a3e3a')}><boxGeometry args={[0.1, 0.1, 0.1]} /></mesh>
      {horn > 0 && [0, 1, 2].map((i) => { const ph = ((t * 0.9 + i / 3) % 1); return <mesh key={i} position={[0, 0, 0.3 + ph * 0.9]} scale={0.14 + ph * 0.5} material={G('#e8dcc0', horn * 0.35 * (1 - ph))}><torusGeometry args={[1, 0.035, 3, 18]} /></mesh>; })}
    </group>
  </group>;
};
export const Bench: React.FC<{ at: V3; rot?: number }> = ({ at, rot = 0 }) => <group position={at} rotation={[0, rot, 0]}>
  {[0.45, 0.6].map((y, i) => <mesh key={i} position={[0, y, i * -0.2]} rotation={[i * 0.25, 0, 0]} material={M('#5a4430')}><boxGeometry args={[1.5, 0.05, 0.36]} /></mesh>)}
  {[-0.65, 0.65].map((x) => <mesh key={x} position={[x, 0.24, -0.05]} material={M(ZP.iron)}><boxGeometry args={[0.06, 0.48, 0.4]} /></mesh>)}
</group>;
export const Bin: React.FC<{ at: V3 }> = ({ at }) => <group position={at}><mesh position={[0, 0.4, 0]} material={M('#3e4e3a')}><cylinderGeometry args={[0.24, 0.21, 0.8, 8]} /></mesh><mesh position={[0, 0.82, 0]} material={M('#2e3a2c')}><cylinderGeometry args={[0.26, 0.26, 0.05, 8]} /></mesh></group>;
export const IronFence: React.FC<{ from: V3; to: V3; h?: number; c?: string }> = ({ from, to, h = 1.3, c = ZP.iron }) => {
  const dx = to[0] - from[0], dz = to[2] - from[2], L = Math.hypot(dx, dz), a = Math.atan2(dx, dz); const n = Math.max(2, Math.round(L / 0.22));
  return <group position={from} rotation={[0, a, 0]}>
    {Array.from({ length: n + 1 }, (_, i) => <mesh key={i} position={[0, h / 2, (L * i) / n]} material={M(c)}><boxGeometry args={[0.03, h, 0.03]} /></mesh>)}
    {[0.12, h - 0.1].map((y, i) => <mesh key={i} position={[0, y, L / 2]} material={M(c)}><boxGeometry args={[0.05, 0.05, L]} /></mesh>)}
  </group>;
};
// sand path strip + grass on both sides (outdoor ground of the zoo)
export const ZooGround: React.FC<{ t: number; tod: Tod; z0?: number; z1?: number; w?: number; grass?: boolean; seed?: number; dead?: boolean; axis?: 'x' | 'z'; pz?: number }> = ({ t, tod, z0 = 10, z1 = -46, w = 3.4, grass = true, seed = 3, dead = false, axis = 'z', pz = 0 }) => {
  const pc = tod === 'night' ? ZP.pathN : ZP.path; const L = z0 - z1;
  const clear: [number, number, number, number][] = axis === 'z' ? [[-w / 2 - 0.3, w / 2 + 0.3, -60, 20]] : [[-60, 60, pz - w / 2 - 0.3, pz + w / 2 + 0.3]];
  return <group>
    <Ground c={dead ? '#5a5238' : tod === 'night' ? '#2c3628' : ZP.grassD} hill={0.4} flat={14} seed={seed} />
    <group position={axis === 'z' ? [0, 0, 0] : [0, 0, pz]} rotation={[0, axis === 'z' ? 0 : Math.PI / 2, 0]}>
      <mesh position={[0, 0.02, axis === 'z' ? (z0 + z1) / 2 : 0]} rotation={[-Math.PI / 2, 0, 0]} material={M(pc)}><planeGeometry args={[w, L, 4, 30]} /></mesh>
      {[-1, 1].map((k) => <mesh key={k} position={[k * (w / 2 + 0.06), 0.05, axis === 'z' ? (z0 + z1) / 2 : 0]} material={M('#6a645a')}><boxGeometry args={[0.12, 0.1, L]} /></mesh>)}
    </group>
    {grass && <Grass t={t} n={520} area={axis === 'z' ? [-12, 12, z1 + 4, z0] : [-14, 14, pz - 9, pz + 9]} clear={clear} c={dead ? '#8a7a4e' : tod === 'night' ? '#3a4a34' : '#5a6e42'} h={dead ? 0.5 : 0.32} seed={seed + 2} />}
  </group>;
};
// ---- the school bus (outside): faded yellow, black stripes, a row of windows; door at the front right
export const Bus: React.FC<{ at: V3; rot?: number; t: number; door?: number; faces?: number; lit?: boolean }> = ({ at, rot = 0, t, door = 0, faces = 0, lit = false }) => {
  const L = 9, W = 2.4, H = 2.7; const y0 = 0.45; const idle = 0.004 * Math.sin(t * 22);
  return <group position={at} rotation={[0, rot, 0]}>
    <group position={[0, idle, 0]}>
      <mesh position={[0, y0 + H / 2, 0]} material={M(ZP.bus)}><boxGeometry args={[L, H, W]} /></mesh>
      <mesh position={[0, y0 + H + 0.06, 0]} material={M('#c4a438')}><boxGeometry args={[L - 0.1, 0.14, W * 0.86]} /></mesh>
      <mesh position={[-L / 2 - 0.7, y0 + 0.75, 0]} material={M(ZP.bus)}><boxGeometry args={[1.4, 1.3, W * 0.92]} /></mesh>
      <mesh position={[-L / 2 - 1.42, y0 + 0.55, 0]} material={M('#2a2a2a')}><boxGeometry args={[0.08, 0.35, W * 0.9]} /></mesh>
      {[0.2, 0.75].map((y, i) => <mesh key={i} position={[0, y0 + y, 0]} material={M('#1e1e1c')}><boxGeometry args={[L + 0.02, 0.07, W + 0.02]} /></mesh>)}
      {/* windows on both sides */}
      {[-1, 1].map((s) => Array.from({ length: 9 }, (_, i) => <mesh key={s + '' + i} position={[-L / 2 + 0.9 + i * 0.92, y0 + H * 0.68, s * (W / 2 + 0.01)]} material={lit ? G('#e8c880', 0.85) : M('#3e4a52', { r: 0.3, m: 0.2 })}><boxGeometry args={[0.78, 0.72, 0.02]} /></mesh>))}
      <mesh position={[-L / 2 - 0.02, y0 + H * 0.68, 0]} material={M('#4a5a62', { r: 0.2, m: 0.3 })}><boxGeometry args={[0.03, 0.9, W * 0.85]} /></mesh>
      {/* faces at the windows (the kids, small shapes) */}
      {faces > 0 && Array.from({ length: 9 }, (_, i) => <mesh key={'f' + i} position={[-L / 2 + 0.9 + i * 0.92, y0 + H * 0.62, -(W / 2 - 0.15)]} material={M(['#d2a07a', '#8a5a3a', '#e0b896', '#c89a74'][i % 4])}><icosahedronGeometry args={[0.13, 0]} /></mesh>)}
      {/* door (front right = -z side when the bus faces -x) */}
      <group position={[-L / 2 + 0.45, y0, -W / 2 - 0.01]}>
        <mesh position={[-0.1 + door * -0.3, H * 0.45, 0]} material={M('#2e3640', { r: 0.3 })}><boxGeometry args={[0.6, H * 0.85, 0.03]} /></mesh>
      </group>
      {[-L / 2 - 1.43].map((x) => [-1, 1].map((s) => <mesh key={s} position={[x, y0 + 0.95, s * 0.85]} material={G('#fff2c0', 0.9)}><boxGeometry args={[0.03, 0.18, 0.28]} /></mesh>))}
    </group>
    {[-L / 2 - 0.6, -L / 2 + 1.6, L / 2 - 1.2].map((x, i) => [-1, 1].map((s) => <mesh key={i + '' + s} position={[x, 0.45, s * (W / 2 - 0.05)]} rotation={[Math.PI / 2, 0, 0]} material={M('#151515')}><cylinderGeometry args={[0.45, 0.45, 0.3, 10]} /></mesh>))}
  </group>;
};
// ---- 1. the zoo entrance: brick pillars, an arch sign, iron gates, a ticket booth, the road where the bus stops
export const Entrance: React.FC<{ t: number; tod: Tod; bus?: boolean; busDoor?: number; open?: number }> = ({ t, tod, bus = true, busDoor = 0.8, open = 0.8 }) => (
  <group>
    <ZooGround t={t} tod={tod} z0={4} z1={-30} />
    <mesh position={[0, 0.01, 7.5]} rotation={[-Math.PI / 2, 0, 0]} material={M('#3a3a3c')}><planeGeometry args={[60, 7]} /></mesh>
    {Array.from({ length: 10 }, (_, i) => <mesh key={i} position={[-24 + i * 5.2, 0.02, 7.5]} rotation={[-Math.PI / 2, 0, 0]} material={M('#c8c4b0')}><planeGeometry args={[2.2, 0.15]} /></mesh>)}
    {[-2.6, 2.6].map((x) => <group key={x} position={[x, 0, 0]}>
      <mesh position={[0, 1.8, 0]} material={M(ZP.brick)}><boxGeometry args={[0.8, 3.6, 0.8]} /></mesh>
      <mesh position={[0, 3.7, 0]} material={M('#5a4a3e')}><boxGeometry args={[1.0, 0.2, 1.0]} /></mesh>
      <LampPost at={[0, 3.8, 0]} t={t} on={tod === 'day' ? 0 : 1} seed={x > 0 ? 3 : 4} light={1.6} />
    </group>)}
    <mesh position={[0, 4.0, 0]} material={M(ZP.iron)}><boxGeometry args={[5.4, 0.12, 0.12]} /></mesh>
    <Sign k="zoosign" w={3.6} h={0.9} at={[0, 4.55, 0.05]} draw={drawZooSign} />
    {[-1, 1].map((k) => <group key={k} position={[k * 2.2, 0, 0]} rotation={[0, -k * open * 1.2, 0]}><IronFence from={[0, 0, 0]} to={[-k * 2.1, 0, 0]} h={2.4} /></group>)}
    <IronFence from={[3.0, 0, 0]} to={[16, 0, 0]} h={1.8} /><IronFence from={[-3.0, 0, 0]} to={[-16, 0, 0]} h={1.8} />
    {/* ticket booth */}
    <group position={[-4.6, 0, 1.3]}>
      <mesh position={[0, 1.2, 0]} material={M('#6a5a46')}><boxGeometry args={[1.8, 2.4, 1.5]} /></mesh>
      <mesh position={[0, 2.55, 0]} rotation={[0, Math.PI / 4, 0]} material={M('#3e4a3a')}><coneGeometry args={[1.5, 0.7, 4]} /></mesh>
      <mesh position={[0, 1.35, 0.76]} material={tod === 'day' ? M('#4e5a60', { r: 0.3 }) : G('#e8b870', 0.9)}><boxGeometry args={[1.1, 0.75, 0.02]} /></mesh>
      <Sign k="tickets" w={1.0} h={0.26} at={[0, 2.0, 0.77]} draw={drawSimple('TICKETS')} />
    </group>
    {[[-6, -4], [-9, -7], [6, -5], [9.5, -3.5], [-12, -2.5], [12.5, -6], [-3.5, -12], [4, -14]].map(([x, z], i) => <Tree key={i} at={[x, 0, z]} t={t} seed={i + 2} s={1 + (i % 3) * 0.15} />)}
    {bus && <Bus at={[7.2, 0, 6.6]} t={t} door={busDoor} faces={1} />}
    <Mist t={t} n={5} area={[-20, 20, -30, -6]} c={tod === 'night' ? '#4a5a7a' : '#c8c8c4'} o={0.1} />
  </group>
);
// ---- 2. the main zoo walk: sand path, lamp posts with horn speakers, trees, benches, a signpost. offAt = time the lamps start to go dark
export const Walk: React.FC<{ t: number; tod: Tod; off?: number; offAt?: number; rev?: boolean; horn?: number; post?: boolean; seed?: number; fenceL?: boolean }> = ({ t, tod, off = 0, offAt, rev = false, horn = 0, post = true, seed = 3, fenceL = true }) => {
  const Z = [6, -1, -8, -15, -22, -29, -36];
  const lampOn = (i: number, side: number) => { if (tod === 'day') return 0; if (offAt != null) { const tt = offAt + (rev ? i : Z.length - 1 - i) * 0.45 + (side > 0 ? 0.2 : 0); return 1 - ss((t - tt) / 0.25); } return i >= Z.length - off ? 0 : 1; };
  return <group>
    <ZooGround t={t} tod={tod} seed={seed} />
    {Z.map((z, i) => [-1, 1].map((k) => <LampPost key={i + '' + k} at={[k * 2.25, 0, z + (k > 0 ? 2 : 0)]} rot={k > 0 ? Math.PI : 0} t={t} on={lampOn(i, k)} horn={horn} seed={i * 2 + (k > 0 ? 1 : 0)} light={tod === 'night' ? 2.6 : 1.6} />))}
    {[[-5, 3], [-7, -6], [-5.5, -14], [-8, -22], [-5, -30], [5.5, 1], [7.5, -9], [5, -18], [8, -26], [5.5, -34], [-9.5, -12], [10, -16]].map(([x, z], i) => <Tree key={i} at={[x, 0, z]} t={t} seed={i + seed * 7} s={0.95 + (i % 3) * 0.18} />)}
    {[[-3.0, 0.5, 0.0], [3.0, -11, Math.PI], [-3.0, -19, 0], [3.0, -27, Math.PI]].map(([x, z, r], i) => <Bench key={i} at={[x, 0, z]} rot={r + (x < 0 ? Math.PI / 2 : -Math.PI / 2) * 0} />)}
    {[[-2.9, 2.2], [2.9, -4.5], [-2.9, -23.5]].map(([x, z], i) => <Bin key={i} at={[x, 0, z]} />)}
    {fenceL && <IronFence from={[-4.0, 0, 8]} to={[-4.0, 0, -40]} h={1.1} c="#2e3430" />}
    {post && <group position={[2.9, 0, 3.4]}>
      <mesh position={[0, 1.3, 0]} material={M('#4a3a2a')}><boxGeometry args={[0.1, 2.6, 0.1]} /></mesh>
      {[['BIG CATS', 0.4], ['REPTILES', -0.5], ['CAFE', 0.2], ['NIGHT HOUSE', -0.3], ['PETTING BARN', 0.6]].map(([s, r], i) => <Sign key={i} k={'post' + i} w={1.1} h={0.22} at={[Math.cos(Number(r)) * 0.5, 2.35 - i * 0.3, Math.sin(Number(r)) * 0.5]} rot={[0, Number(r), 0]} draw={drawPost(String(s))} />)}
    </group>}
    <Mist t={t} n={6} area={[-20, 20, -40, 0]} c={tod === 'night' ? '#46507a' : tod === 'dusk' ? '#8a6a9a' : '#c4c6c2'} o={tod === 'day' ? 0.08 : 0.14} />
  </group>;
};
// ---- 3. the big cat house (inside): iron bars across the room, the keeper's gate (open 0..1, hinge at x=1), the bolt, the DANGER sign,
// straw and rocks for the lions, high windows (sky colour by time), hanging lamps. Inside the cage = z < 0. shake = windows rattle.
export const CatHouse: React.FC<{ t: number; tod?: Tod; gate?: number; bolt?: number; shake?: number; lamps?: number }> = ({ t, tod = 'dusk', gate = 0.15, bolt = 0, shake = 0, lamps = 1 }) => {
  const X0 = -5.6, X1 = 5.6, G0 = 1.0, G1 = 2.0, H = 3.1;
  const bars: number[] = []; for (let x = X0; x <= X1 + 0.001; x += 0.2) if (x < G0 - 0.05 || x > G1 + 0.05) bars.push(x);
  const sky = tod === 'night' ? '#1e2a44' : tod === 'dawn' ? '#d8b890' : tod === 'day' ? '#b8c4c8' : '#8a5a78';
  const sh = shake * 0.02 * Math.sin(t * 38);
  return <group>
    {/* room */}
    <mesh position={[0, 0, -0.5]} rotation={[-Math.PI / 2, 0, 0]} material={M('#5e5a52')}><planeGeometry args={[13, 11]} /></mesh>
    <mesh position={[0, 0.012, -2.7]} rotation={[-Math.PI / 2, 0, 0]} material={M('#9a8452')}><planeGeometry args={[11.6, 5.4]} /></mesh>
    <mesh position={[0, 2.4, -5.4]} material={M('#8a7a64')}><boxGeometry args={[13, 4.8, 0.3]} /></mesh>
    {[-1, 1].map((k) => <mesh key={k} position={[k * 6.4, 2.4, -0.5]} material={M('#7e705c')}><boxGeometry args={[0.3, 4.8, 11]} /></mesh>)}
    <mesh position={[0, 4.8, -0.5]} material={M('#2e2822')}><boxGeometry args={[13, 0.2, 11]} /></mesh>
    {[-4, -2, 0, 2, 4].map((x) => <mesh key={x} position={[x, 4.6, -0.5]} material={M('#3e3228')}><boxGeometry args={[0.2, 0.25, 11]} /></mesh>)}
    {/* high windows: the time of day comes in here */}
    {[-4, -1.5, 1, 3.5].map((x, i) => <group key={i} position={[x + sh, 3.7, -5.22]}>
      <mesh material={M('#2e2822')}><boxGeometry args={[1.7, 1.1, 0.1]} /></mesh>
      <mesh position={[0, 0, 0.06]} material={G(sky, 0.95)}><boxGeometry args={[1.5, 0.9, 0.02]} /></mesh>
      {[-0.37, 0.37].map((y) => <mesh key={y} position={[y, 0, 0.08]} material={M('#2e2822')}><boxGeometry args={[0.05, 0.9, 0.03]} /></mesh>)}
    </group>)}
    {/* lion area: rocks, a log, straw, a water trough */}
    <Rock at={[-3.6, 0.2, -4.2]} s={[2.4, 1.2, 1.4]} seed={5} c="#6e665a" /><Rock at={[3.8, 0.1, -4.4]} s={[2.0, 0.9, 1.2]} seed={7} c="#6a6256" />
    <mesh position={[0.6, 0.22, -4.0]} rotation={[0, 0.3, Math.PI / 2]} material={M('#5a4030')}><cylinderGeometry args={[0.22, 0.25, 2.6, 7]} /></mesh>
    <mesh position={[-1.8, 0.25, -1.2]} material={M('#5a5a58')}><boxGeometry args={[1.4, 0.5, 0.5]} /></mesh>
    {/* the bars */}
    {bars.map((x) => <mesh key={x} position={[x, H / 2, 0]} material={M('#2c2a28', { m: 0.4, r: 0.5 })}><cylinderGeometry args={[0.028, 0.028, H, 5]} /></mesh>)}
    {[0.12, H].map((y) => <mesh key={y} position={[0, y, 0]} material={M('#2c2a28', { m: 0.4, r: 0.5 })}><boxGeometry args={[X1 - X0, 0.09, 0.09]} /></mesh>)}
    <mesh position={[0, H / 2 + 0.6, 0]} material={M('#2c2a28', { m: 0.4, r: 0.5 })}><boxGeometry args={[X1 - X0, 0.06, 0.06]} /></mesh>
    <mesh position={[0, H + 0.85, 0]} material={M('#2c2a28')}><boxGeometry args={[X1 - X0, 1.6, 0.06]} /></mesh>
    {/* the keeper's gate: hinge at G0, swings into the cage */}
    <group position={[G0, 0, 0]} rotation={[0, gate * 1.35, 0]}>
      {Array.from({ length: 6 }, (_, i) => <mesh key={i} position={[0.1 + i * 0.17, 1.3, 0]} material={M('#33302c', { m: 0.4, r: 0.5 })}><cylinderGeometry args={[0.026, 0.026, 2.5, 5]} /></mesh>)}
      {[0.1, 1.25, 2.5].map((y) => <mesh key={y} position={[0.5, y, 0]} material={M('#33302c', { m: 0.4, r: 0.5 })}><boxGeometry args={[1.0, 0.07, 0.07]} /></mesh>)}
      {/* the bolt slides from the gate into the post */}
      <mesh position={[0.95 + bolt * 0.2, 1.25, 0.07]} material={M('#8a8a84', { m: 0.7, r: 0.3 })}><boxGeometry args={[0.32, 0.05, 0.05]} /></mesh>
    </group>
    <mesh position={[G1 + 0.05, 1.3, 0]} material={M('#2c2a28')}><boxGeometry args={[0.1, 2.6, 0.12]} /></mesh>
    <mesh position={[G1 + 0.08, 1.25, 0.08]} material={M('#6a6a64', { m: 0.6 })}><boxGeometry args={[0.12, 0.12, 0.1]} /></mesh>
    <Sign k="danger" w={0.95} h={0.62} at={[2.75, 1.65, 0.06]} draw={drawDanger} back="#3a1a18" />
    <Sign k="lions" w={1.4} h={0.36} at={[-2.5, 3.55, 0.08]} draw={drawSimple('LIONS')} />
    {/* visitor side: a low rail */}
    <mesh position={[0, 0.95, 1.3]} material={M('#3a3a36', { m: 0.3 })}><boxGeometry args={[11, 0.06, 0.06]} /></mesh>
    {[-5, -2.5, 0, 2.5, 5].map((x) => <mesh key={x} position={[x, 0.48, 1.3]} material={M('#3a3a36')}><boxGeometry args={[0.05, 0.96, 0.05]} /></mesh>)}
    {/* hanging lamps */}
    {[-3, 0.5, 3.8].map((x, i) => <group key={i} position={[x, 3.9, -1.2]}>
      <mesh position={[0, 0.45, 0]} material={M('#1e1e1e')}><cylinderGeometry args={[0.01, 0.01, 0.9, 3]} /></mesh>
      <mesh material={M('#2e3a2e')}><coneGeometry args={[0.32, 0.26, 8, 1, true]} /></mesh>
      <mesh position={[0, -0.08, 0]} material={G(ZP.lamp, lamps > 0 ? 1 : 0.2)}><icosahedronGeometry args={[0.09, 0]} /></mesh>
      {lamps > 0 && <pointLight position={[0, -0.3, 0]} intensity={4.2 * lamps * flick(t, i + 3, 0.05)} distance={9} decay={1.5} color={ZP.lamp} />}
    </group>)}
  </group>;
};
// ---- 4. giraffe yard (wood fence, shed, a flat-topped tree)
export const GiraffeYard: React.FC<{ t: number; tod: Tod }> = ({ t, tod }) => (
  <group>
    <ZooGround t={t} tod={tod} axis="x" pz={0.4} z0={30} z1={-30} w={3.0} seed={11} />
    <mesh position={[0, 0.015, -9]} rotation={[-Math.PI / 2, 0, 0]} material={M('#8a7656')}><planeGeometry args={[24, 12]} /></mesh>
    <Fence from={[-12, 0, -2.6]} to={[12, 0, -2.6]} n={20} h={1.6} c="#6a5236" />
    <group position={[6.5, 0, -12]}><mesh position={[0, 2, 0]} material={M('#6a5640')}><boxGeometry args={[4.4, 4, 3]} /></mesh><mesh position={[0, 4.3, 0]} rotation={[0, 0, 0]} material={M('#3e3a30')}><boxGeometry args={[4.8, 0.3, 3.4]} /></mesh><mesh position={[0, 1.4, 1.52]} material={M('#1e1a16')}><boxGeometry args={[1.6, 2.8, 0.02]} /></mesh></group>
    <group position={[-6, 0, -10]}><mesh position={[0, 1.8, 0]} rotation={[0, 0, 0.1]} material={M(ZP.trunk)}><cylinderGeometry args={[0.15, 0.22, 3.6, 6]} /></mesh>
      <mesh position={[0.3, 3.9, 0]} scale={[2.6, 0.5, 2.0]} material={M(ZP.leaf)}><icosahedronGeometry args={[1, 0]} /></mesh></group>
    <mesh position={[-1.5, 2.6, -6]} material={M('#5a4a36')}><boxGeometry args={[0.15, 5.2, 0.15]} /></mesh>
    <mesh position={[-1.5, 4.6, -6]} rotation={[Math.PI / 2, 0, 0]} material={M('#7a6a3e')}><cylinderGeometry args={[0.5, 0.35, 0.5, 6]} /></mesh>
    {[[-9, 4], [9, 5], [-11, -1], [11, 0]].map(([x, z], i) => <Tree key={i} at={[x, 0, z]} t={t} seed={i + 30} />)}
  </group>
);
// ---- 5. the petting barn: a brown barn, a plank fence with gaps (a goat can push its face through), hay
export const PettingBarn: React.FC<{ t: number; tod: Tod }> = ({ t, tod }) => (
  <group>
    <ZooGround t={t} tod={tod} axis="x" pz={0.9} z0={30} z1={-30} w={2.8} seed={17} />
    <mesh position={[0, 0.015, -4.5]} rotation={[-Math.PI / 2, 0, 0]} material={M('#6e5e44')}><planeGeometry args={[14, 7]} /></mesh>
    {Array.from({ length: 28 }, (_, i) => { const x = -7 + i * 0.5; return <mesh key={i} position={[x, 0.65, -1.05]} rotation={[0, 0, 0.02 * Math.sin(i * 3)]} material={M(i % 3 ? '#7a6044' : '#6a5238')}><boxGeometry args={[0.32, 1.3, 0.06]} /></mesh>; })}
    {[0.35, 1.1].map((y) => <mesh key={y} position={[0, y, -1.12]} material={M('#5a4430')}><boxGeometry args={[14, 0.1, 0.06]} /></mesh>)}
    <group position={[0, 0, -7.5]}>
      <mesh position={[0, 1.8, 0]} material={M('#6a4a34')}><boxGeometry args={[7, 3.6, 3.4]} /></mesh>
      {[-1, 1].map((k) => <mesh key={k} position={[k * 1.95, 4.15, 0]} rotation={[0, 0, k * -0.75]} material={M('#3a3026')}><boxGeometry args={[4.6, 0.18, 3.7]} /></mesh>)}
      <mesh position={[0, 1.3, 1.72]} material={M('#2a1e16')}><boxGeometry args={[1.8, 2.6, 0.03]} /></mesh>
      {[-1, 1].map((k) => <mesh key={k} position={[k * 0.45, 1.3, 1.75]} rotation={[0, 0, k * 0.6]} material={M('#d8d0bc')}><boxGeometry args={[0.06, 2.9, 0.02]} /></mesh>)}
      <Sign k="petting" w={2.4} h={0.5} at={[0, 3.1, 1.75]} draw={drawSimple('PETTING BARN')} />
      {tod !== 'day' && <><pointLight position={[2.6, 2.9, 2.2]} intensity={2.2} distance={8} decay={1.6} color={ZP.lamp} /><mesh position={[2.6, 3.0, 1.75]} material={G(ZP.lamp)}><icosahedronGeometry args={[0.1, 0]} /></mesh><Halo at={[2.6, 3.0, 1.85]} r={0.5} o={0.3} t={t} seed={7} /></>}
    </group>
    {[[-3.5, -5.5], [-2.6, -5.9], [3.2, -5.2]].map(([x, z], i) => <mesh key={i} position={[x, 0.3, z]} material={M('#a08a4e')}><boxGeometry args={[0.9, 0.6, 0.55]} /></mesh>)}
    {[[-8, 3], [8, 4], [-9, -9], [9, -8]].map(([x, z], i) => <Tree key={i} at={[x, 0, z]} t={t} seed={i + 40} />)}
  </group>
);
// ---- 6. the gorilla glass: a thick glass wall, rocks, a climbing log
export const GorillaPen: React.FC<{ t: number; tod: Tod }> = ({ t, tod }) => (
  <group>
    <ZooGround t={t} tod={tod} axis="x" pz={1.2} z0={30} z1={-30} w={3.0} seed={23} />
    <mesh position={[0, 0.02, -4]} rotation={[-Math.PI / 2, 0, 0]} material={M('#5e5a46')}><planeGeometry args={[14, 7]} /></mesh>
    <mesh position={[0, 1.4, -0.6]} material={G('#9cb8b4', 0.12)}><boxGeometry args={[9, 2.8, 0.06]} /></mesh>
    {[-4.5, -1.5, 1.5, 4.5].map((x) => <mesh key={x} position={[x, 1.4, -0.6]} material={M('#2a2e2c')}><boxGeometry args={[0.1, 2.8, 0.12]} /></mesh>)}
    <mesh position={[0, 0.25, -0.6]} material={M('#3e3a34')}><boxGeometry args={[9.2, 0.5, 0.4]} /></mesh>
    <Rock at={[-3, 0.3, -4.5]} s={[2.6, 1.6, 1.8]} seed={31} c="#6a6458" /><Rock at={[3.2, 0.2, -5]} s={[2.2, 1.2, 1.6]} seed={33} c="#625c50" />
    <mesh position={[1.0, 1.4, -3.6]} rotation={[0, 0, 0.9]} material={M('#4e3a2a')}><cylinderGeometry args={[0.18, 0.22, 3.6, 7]} /></mesh>
    <mesh position={[0, 3.2, -7.2]} material={M('#4a5a3a')}><boxGeometry args={[14, 6.4, 0.4]} /></mesh>
    <Sign k="gorillas" w={1.6} h={0.36} at={[-3.0, 2.95, -0.55]} draw={drawSimple('GORILLAS')} />
    {[[-8, 2], [8, 3]].map(([x, z], i) => <Tree key={i} at={[x, 0, z]} t={t} seed={i + 50} />)}
  </group>
);
// ---- 7. the reptile house: warm and dark, glass tanks on both walls, blue and white floor tiles, the crocodile pool at the right
const tileGeo = new THREE.BoxGeometry(0.4, 0.02, 0.4);
export const ReptileHouse: React.FC<{ t: number; children?: React.ReactNode }> = ({ t, children }) => {
  const tiles = useMemo(() => { const m = new THREE.InstancedMesh(tileGeo, new THREE.MeshStandardMaterial({ flatShading: true, roughness: 0.6 }), 10 * 40); const o = new THREE.Object3D(); const c = new THREE.Color(); let k = 0;
    for (let i = 0; i < 10; i++) for (let j = 0; j < 40; j++) { o.position.set(-1.8 + i * 0.4, 0, 4 - j * 0.4); o.updateMatrix(); m.setMatrixAt(k, o.matrix); c.set((i + j) % 2 ? '#3e5c7a' : '#cfd2cc'); m.setColorAt(k, c); k++; }
    return m; }, []);
  const tank = (x: number, z: number, w: number, c: string, side: number, seed: number) => <group key={x + ',' + z} position={[x, 0, z]} rotation={[0, side > 0 ? -Math.PI / 2 : Math.PI / 2, 0]}>
    <mesh position={[0, 0.25, -0.5]} material={M('#1e2a24')}><boxGeometry args={[w, 0.5, 1.0]} /></mesh>
    <mesh position={[0, 0.55, -0.5]} material={M(c)}><boxGeometry args={[w - 0.06, 0.1, 0.96]} /></mesh>
    <mesh position={[0, 2.1, -0.5]} material={M('#1a2420')}><boxGeometry args={[w, 0.2, 1.0]} /></mesh>
    {[-1, 1].map((k) => <mesh key={k} position={[k * (w / 2 - 0.02), 1.3, -0.5]} material={M('#1a2420')}><boxGeometry args={[0.04, 1.6, 1.0]} /></mesh>)}
    <mesh position={[0, 1.3, -0.99]} material={G('#4a7a6a', 0.9)}><boxGeometry args={[w - 0.08, 1.5, 0.02]} /></mesh>
    <mesh position={[0.25 * Math.sin(seed + x), 0.75, -0.75]} rotation={[0, 0, 0.3]} material={M('#3a2e22')}><cylinderGeometry args={[0.04, 0.05, 0.9, 5]} /></mesh>
    <mesh position={[0, 1.3, 0.02]} material={G('#a8dccc', 0.1)}><boxGeometry args={[w, 1.6, 0.02]} /></mesh>
    <pointLight position={[0, 1.9, -0.45]} intensity={2.6} distance={3} decay={1.5} color={ZP.teal} />
  </group>;
  return <group>
    <primitive object={tiles} />
    <mesh position={[0, 3, -6]} material={M('#16201c')}><boxGeometry args={[4.2, 0.1, 22]} /></mesh>
    {[-1, 1].map((k) => <group key={k}><mesh position={[k * 2.05, 0.25, -6]} material={M('#26302a')}><boxGeometry args={[0.1, 0.5, 22]} /></mesh><mesh position={[k * 2.05, 2.5, -6]} material={M('#26302a')}><boxGeometry args={[0.1, 1.0, 22]} /></mesh>
      <mesh position={[k * 5.0, 1.5, -6]} material={M('#121816')}><boxGeometry args={[0.1, 3, 22]} /></mesh><mesh position={[k * 3.5, 0.0, -6]} rotation={[-Math.PI / 2, 0, 0]} material={M('#141a16')}><planeGeometry args={[3, 22]} /></mesh></group>)}
    {/* the dark glass on the left, where the reflection is seen */}
    <mesh position={[-2.03, 1.25, -5.6]} rotation={[0, Math.PI / 2, 0]} material={G('#0e1614', 0.3)}><planeGeometry args={[2.4, 1.5]} /></mesh>
    {[[-2.0, 1.2, 1.6, '#5a6a3a', -1], [-2.0, -1.0, 1.6, '#6a5a3a', -1], [-2.0, -3.2, 1.6, '#4a5a3a', -1], [2.0, 1.2, 1.6, '#6a6a4a', 1], [2.0, -1.0, 1.6, '#5a5a3a', 1]].map((a) => tank(Number(a[0]), Number(a[1]), Number(a[2]), String(a[3]), Number(a[4]), 1))}
    {/* the crocodile pool: a long glass front on the right wall, water inside */}
    <group position={[2.05, 0, -6.6]}>
      <mesh position={[1.4, 0.1, 0]} material={M('#22302a')}><boxGeometry args={[2.8, 0.2, 5.6]} /></mesh>
      <mesh position={[1.4, 0.24, 0]} rotation={[-Math.PI / 2, 0, 0]} material={M('#2a4e4a', { r: 0.2, m: 0.2, op: 0.85 })}><planeGeometry args={[2.7, 5.5]} /></mesh>
      <mesh position={[2.8, 1.2, 0]} material={M('#2a3a30')}><boxGeometry args={[0.1, 2.4, 5.6]} /></mesh>
      <Rock at={[2.3, 0.2, -1.8]} s={[1.0, 0.5, 0.8]} seed={44} c="#4a524a" />
      <mesh position={[0, 1.3, 0]} material={G('#a8dccc', 0.12)}><boxGeometry args={[0.02, 2.4, 5.6]} /></mesh>
      <pointLight position={[1.2, 2.3, 0]} intensity={2.2} distance={6} decay={1.5} color={ZP.teal} />
    </group>
    <Sign k="reptiles" w={1.8} h={0.38} at={[0, 2.6, -16.9]} draw={drawSimple('REPTILE HOUSE')} />
    <mesh position={[0, 1.5, -17]} material={M('#141a18')}><boxGeometry args={[4.2, 3, 0.1]} /></mesh>
    {[-4, -10].map((z) => <pointLight key={z} position={[0, 2.8, z]} intensity={0.9} distance={7} decay={1.6} color="#d8b48a" />)}
    {children}
  </group>;
};
// ---- 8. the cafe: a big front window in three panels (blinds = how far each blind has come down), warm light inside
export const Cafe: React.FC<{ t: number; blinds?: [number, number, number]; children?: React.ReactNode }> = ({ t, blinds = [0, 0, 0], children }) => (
  <group>
    <ZooGround t={t} tod="night" axis="x" pz={0.4} z0={30} z1={-30} w={3.0} seed={41} />
    <mesh position={[0, 0.32, -2.2]} material={M('#6a6052')}><boxGeometry args={[11, 0.64, 0.3]} /></mesh>
    <mesh position={[0, 3.35, -2.2]} material={M('#6a6052')}><boxGeometry args={[11, 0.9, 0.3]} /></mesh>
    {[-5.35, -1.7, 1.7, 5.35].map((x) => <mesh key={x} position={[x, 1.75, -2.2]} material={M('#6a6052')}><boxGeometry args={[x * x > 20 ? 0.3 : 0.24, 2.3, 0.3]} /></mesh>)}
    <mesh position={[0, 3.95, -2.0]} material={M('#3a4436')}><boxGeometry args={[11.4, 0.3, 0.9]} /></mesh>
    <Sign k="cafe" w={1.8} h={0.5} at={[0, 3.45, -2.03]} draw={drawSimple('CAFE')} />
    {/* inside */}
    <mesh position={[0, 0.02, -4.6]} rotation={[-Math.PI / 2, 0, 0]} material={M('#7a5e44')}><planeGeometry args={[10.6, 4.6]} /></mesh>
    <mesh position={[0, 1.9, -6.9]} material={M('#a08a6a')}><boxGeometry args={[10.6, 3.8, 0.2]} /></mesh>
    {[[-3, -4.2], [0, -4.6], [3, -4.2]].map(([x, z], i) => <group key={i}><Table at={[x, 0, z]} w={1.1} d={0.8} c="#5a4430" /></group>)}
    {[-3, 0, 3].map((x, i) => <group key={i} position={[x, 3.1, -4.3]}><mesh material={M('#2e3a2e')}><coneGeometry args={[0.3, 0.22, 8, 1, true]} /></mesh><pointLight position={[0, -0.3, 0]} intensity={3.4 * flick(t, i + 9, 0.04)} distance={6} decay={1.5} color={ZP.lamp} /><mesh position={[0, -0.06, 0]} material={G(ZP.lamp)}><icosahedronGeometry args={[0.07, 0]} /></mesh></group>)}
    {/* the window frame and the three blinds */}
    {[-3.4, 0, 3.4].map((x, i) => { const b = clamp(blinds[i]); const H = 2.2; return <group key={i} position={[x, 1.75, -2.04]}>
      <mesh material={G('#ffd8a0', 0.06)}><boxGeometry args={[3.2, H, 0.02]} /></mesh>
      {b > 0.01 && <mesh position={[0, H / 2 - (H * b) / 2, 0.03]} material={M('#c4b08a')}><boxGeometry args={[3.2, H * b, 0.02]} /></mesh>}
      {b > 0.01 && <mesh position={[0, H / 2 - H * b, 0.04]} material={M('#6a5a3e')}><boxGeometry args={[3.24, 0.05, 0.03]} /></mesh>}
      <mesh position={[0, 0, 0.05]} material={M('#2e2a24')}><boxGeometry args={[3.3, 0.08, 0.06]} /></mesh>
    </group>; })}
    {[-5.1, -1.7, 1.7, 5.1].map((x) => <mesh key={x} position={[x, 1.75, -2.0]} material={M('#2e2a24')}><boxGeometry args={[0.12, 2.4, 0.1]} /></mesh>)}
    {[-2.4, 2.4].map((x, i) => <LampPost key={i} at={[x * 1.9, 0, 1.2]} t={t} on={1} seed={i + 21} light={1.8} />)}
    {children}
  </group>
);
// ---- 9. the night house: pitch dark, a row of small red lights along the floor, bats under the ceiling, a door at the far end
export const NightHouse: React.FC<{ t: number; flicker?: number; door?: number; wrap?: number; children?: React.ReactNode }> = ({ t, flicker = 0, door = 0, wrap = 0, children }) => {
  const fl = flicker > 0 ? 1 - flicker * 0.4 * (0.5 + 0.5 * Math.sin(t * 5.5)) * (0.6 + 0.4 * Math.sin(t * 2.3)) : 1; // slow and soft (no strobe: photosensitive safety)
  const L: number[] = []; for (let z = 3; z > -14; z -= 0.9) L.push(z);
  return <group>
    <mesh position={[0, 0, -5.5]} rotation={[-Math.PI / 2, 0, 0]} material={M('#5a424a')}><planeGeometry args={[3.6, 20]} /></mesh>
    <mesh position={[0, 3.2, -5.5]} material={M('#4a3840')}><boxGeometry args={[3.6, 0.1, 20]} /></mesh>
    {[-1, 1].map((k) => <mesh key={k} position={[k * 1.8, 1.6, -5.5]} material={M('#68505a')}><boxGeometry args={[0.1, 3.2, 20]} /></mesh>)}
    {[-1, 1].map((k) => L.map((z, i) => <mesh key={k + '' + i} position={[k * 1.68, 0.06, z]} material={G(ZP.red, fl)}><boxGeometry args={[0.12, 0.06, 0.12]} /></mesh>))}
    {[2, -3, -8, -12.5].map((z, i) => <pointLight key={z} position={[i % 2 ? 1.3 : -1.3, 0.35, z]} intensity={4.6 * fl} distance={7.0} decay={1.4} color="#ff4434" />)}
    <pointLight position={[0, 2.6, 0.5]} intensity={5.5} distance={10} decay={1.3} color="#8a9ac8" />
    <pointLight position={[0, 2.6, -2.5]} intensity={4.2} distance={9} decay={1.4} color="#8a9ac8" />
    <pointLight position={[0, 2.9, -5]} intensity={3.5} distance={9} decay={1.4} color="#9a7888" />
    {/* the owl window on the left wall */}
    <mesh position={[-1.74, 1.5, -4]} rotation={[0, Math.PI / 2, 0]} material={G('#2a3c68', 0.9)}><boxGeometry args={[2.2, 1.0, 0.02]} /></mesh>
    {/* bats along the ceiling */}
    {Array.from({ length: 14 }, (_, i) => <Bat_ key={i} at={[(i % 2 ? 0.7 : -0.6) + 0.2 * Math.sin(i * 5), 3.14, 2 - i * 1.0]} t={t} wrap={wrap} seed={i} s={2.1} />)}
    {/* the door at the far end */}
    <group position={[0, 0, -15.4]}>
      <mesh position={[0, 1.5, -0.08]} material={M('#0a0a0c')}><boxGeometry args={[3.6, 3.2, 0.1]} /></mesh>
      <mesh position={[0, 1.15, -0.01]} material={G('#26345a', door)}><boxGeometry args={[1.3, 2.3, 0.02]} /></mesh>
      <group position={[-0.65, 0, 0.02]} rotation={[0, -door * 1.5, 0]}><mesh position={[0.65, 1.15, 0]} material={M('#2a2426')}><boxGeometry args={[1.3, 2.3, 0.06]} /></mesh></group>
      {door > 0.1 && <pointLight position={[0, 1.4, 0.6]} intensity={2.0 * door} distance={7} decay={1.6} color="#6a80c0" />}
    </group>
    {children}
  </group>;
};
// ---- 10. the African Plains: a chain-link fence with the rusty sign, the dead enclosure, the dry moat, the claw-marked concrete wall
export const Plains: React.FC<{ t: number; shadow?: number; beam?: number; fence?: boolean; children?: React.ReactNode }> = ({ t, shadow = 0, beam = 0, fence = true, children }) => {
  const q = rng(61); const claws = useMemo(() => Array.from({ length: 9 }, () => [-7 + q() * 14, 0.8 + q() * 1.6, -0.6 + q() * 0.5]), []);
  return <group>
    <ZooGround t={t} tod="night" axis="x" pz={4.2} z0={30} z1={-30} w={2.8} seed={61} grass={false} />
    <Grass t={t} n={620} area={[-10, 10, -4.6, 8]} clear={[[-10, 10, -4.0, -2.9]]} c="#8a7a4e" h={0.45} seed={63} />
    <mesh position={[0, 0.01, -1]} rotation={[-Math.PI / 2, 0, 0]} material={M('#5a5238')}><planeGeometry args={[22, 12]} /></mesh>
    {/* the dry moat */}
    <mesh position={[0, -0.45, -3.45]} material={M('#2a2620')}><boxGeometry args={[20, 0.9, 1.1]} /></mesh>
    <mesh position={[0, -0.02, -3.45]} rotation={[-Math.PI / 2, 0, 0]} material={M('#1a1814')}><planeGeometry args={[20, 1.1]} /></mesh>
    {/* the concrete wall with claw marks */}
    <mesh position={[0, 1.6, -5.2]} material={M(ZP.concrete)}><boxGeometry args={[20, 3.4, 0.4]} /></mesh>
    {claws.map((c, i) => <group key={i} position={[c[0], c[1], -4.98]} rotation={[0, 0, c[2]]}>{[0, 1, 2, 3].map((j) => <mesh key={j} position={[j * 0.09, -j * 0.02, 0]} rotation={[0, 0, 0.15]} material={M('#2e2c28')}><boxGeometry args={[0.035, 0.75 - j * 0.06, 0.03]} /></mesh>)}</group>)}
    {/* her shadow on the wall, growing taller each time a child answers */}
    {shadow > 0 && <group position={[0.4, 0, -4.98]}>
      <mesh position={[0, 0.9 * shadow, 0]} scale={[0.55 * (0.8 + 0.2 * shadow), 1.8 * shadow, 1]} material={G('#0a0a0e', 0.72)}><planeGeometry args={[1, 1]} /></mesh>
      <mesh position={[0, 1.8 * shadow + 0.22 * shadow, 0]} scale={0.26 * shadow} material={G('#0a0a0e', 0.72)}><circleGeometry args={[1, 10]} /></mesh>
      {[-1, 1].map((k) => <mesh key={k} position={[k * 0.38 * shadow, 0.6 * shadow, 0]} rotation={[0, 0, k * 0.08]} scale={[0.07 * shadow, 1.5 * shadow, 1]} material={G('#0a0a0e', 0.66)}><planeGeometry args={[1, 1]} /></mesh>)}
    </group>}
    {/* the fence in front, with the rusty sign */}
    {fence && <group position={[0, 0, 2.2]}>
      {Array.from({ length: 11 }, (_, i) => <mesh key={i} position={[-10 + i * 2, 1.1, 0]} material={M('#3a3a36', { m: 0.4 })}><cylinderGeometry args={[0.04, 0.04, 2.2, 5]} /></mesh>)}
      <mesh position={[0, 1.1, 0]} material={G('#8a8a84', 0.14)}><planeGeometry args={[20, 2.1]} /></mesh>
      <mesh position={[0, 2.2, 0]} material={M('#3a3a36', { m: 0.4 })}><boxGeometry args={[20, 0.05, 0.05]} /></mesh>
      <Sign k="plains" w={1.9} h={1.0} at={[-1.6, 1.25, 0.04]} rot={[0, 0, -0.05]} draw={drawPlains} back="#4a3020" />
    </group>}
    {/* a dead tree in the enclosure */}
    <Tree at={[6.5, 0, -1.5]} t={t} seed={67} bare />
    {/* the flashlight beam, far away over the fence: it swings from the big cat house */}
    {beam > 0 && <group position={[-7, 8.5, -16]} rotation={[0.55, 0.7 + 0.35 * Math.sin(t * 1.3), -0.25 + 0.1 * Math.sin(t * 0.9)]}>
      <mesh position={[0, 0, 7]} rotation={[-Math.PI / 2, 0, 0]} material={G('#fff0c4', 0.3 * beam)}><coneGeometry args={[2.6, 16, 12, 1, true]} /></mesh>
      <mesh material={G('#fff6d8', beam)}><icosahedronGeometry args={[0.18, 0]} /></mesh>
      <Halo at={[0, 0, 0.2]} r={1.1} c="#fff0c8" o={0.5 * beam} t={t} />
    </group>}
    {children}
  </group>;
};
// ---- 11. inside the bus: two rows of seats, the aisle, windows with the day outside
export const BusInside: React.FC<{ t: number; tod?: Tod; rows?: number }> = ({ t, tod = 'day', rows = 9 }) => (
  <group>
    <mesh position={[0, 0, -3.6]} rotation={[-Math.PI / 2, 0, 0]} material={M('#3a3a3c')}><planeGeometry args={[2.4, 10]} /></mesh>
    <mesh position={[0, 0.005, -3.6]} rotation={[-Math.PI / 2, 0, 0]} material={M('#2a2a2c')}><planeGeometry args={[0.55, 10]} /></mesh>
    <mesh position={[0, 2.1, -3.6]} material={M('#c8c4b8')}><boxGeometry args={[2.4, 0.06, 10]} /></mesh>
    {[-1, 1].map((k) => <mesh key={k} position={[k * 1.2, 1.0, -3.6]} material={M('#c4b890')}><boxGeometry args={[0.06, 2.0, 10]} /></mesh>)}
    {[-1, 1].map((k) => Array.from({ length: rows }, (_, i) => <mesh key={k + '' + i} position={[k * 1.17, 1.45, 0.6 - i * 0.95]} material={tod === 'day' || tod === 'dawn' ? G(tod === 'dawn' ? '#f0d0a0' : '#cfd8d4', 0.9) : G('#1a2236', 0.9)}><boxGeometry args={[0.04, 0.6, 0.78]} /></mesh>))}
    {[-1, 1].map((k) => Array.from({ length: rows }, (_, i) => <group key={k + 's' + i} position={[k * 0.68, 0, 0.6 - i * 0.95]}>
      <mesh position={[0, 0.48, 0]} material={M('#3e5a4a')}><boxGeometry args={[0.9, 0.14, 0.45]} /></mesh>
      <mesh position={[0, 0.85, -0.22]} rotation={[0.08, 0, 0]} material={M('#3e5a4a')}><boxGeometry args={[0.9, 0.75, 0.12]} /></mesh>
      <mesh position={[0, 0.22, 0]} material={M('#2a2a2a')}><boxGeometry args={[0.8, 0.44, 0.06]} /></mesh>
    </group>))}
    <pointLight position={[0, 1.9, -1]} intensity={1.6} distance={8} decay={1.6} color="#e8e4d8" />
    <pointLight position={[0, 1.9, -6]} intensity={1.4} distance={8} decay={1.6} color="#e8e4d8" />
  </group>
);
// ---- 12. home: the kitchen with the fridge and the permission slip; and the front path where Bea runs out
export const HomeKitchen: React.FC<{ t: number }> = ({ t }) => (
  <group>
    <mesh position={[0, 0, -0.5]} rotation={[-Math.PI / 2, 0, 0]} material={M('#8a7a62')}><planeGeometry args={[7, 6]} /></mesh>
    <mesh position={[0, 1.5, -3.2]} material={M('#b8b0a0')}><boxGeometry args={[7, 3, 0.2]} /></mesh>
    <mesh position={[-3.4, 1.5, -0.5]} material={M('#aaa294')}><boxGeometry args={[0.2, 3, 6]} /></mesh>
    <mesh position={[1.3, 0.45, -2.75]} material={M('#6a5a46')}><boxGeometry args={[3.0, 0.9, 0.7]} /></mesh>
    <mesh position={[1.3, 0.93, -2.75]} material={M('#c8c0b0')}><boxGeometry args={[3.05, 0.06, 0.75]} /></mesh>
    <mesh position={[1.6, 1.85, -3.08]} material={G('#d8e0dc', 0.9)}><boxGeometry args={[1.4, 1.0, 0.02]} /></mesh>
    {/* the fridge, the slip held by two magnets */}
    <group position={[-1.6, 0, -2.6]}>
      <mesh position={[0, 0.95, 0]} material={M('#dcdcd6')}><boxGeometry args={[0.9, 1.9, 0.75]} /></mesh>
      <mesh position={[0, 1.3, 0.38]} material={M('#cfcfca')}><boxGeometry args={[0.86, 0.02, 0.01]} /></mesh>
      <mesh position={[0.36, 1.0, 0.4]} material={M('#9a9a96', { m: 0.5 })}><boxGeometry args={[0.03, 0.4, 0.04]} /></mesh>
      <Sign k="slip" w={0.42} h={0.56} at={[-0.08, 1.3, 0.39]} rot={[0, 0, 0.03]} draw={drawSlip} back="#e8e4da" px={720} />
      {[[-0.22, 1.56, '#4a6a8a'], [0.08, 1.57, '#8a7a3a']].map(([x, y, c], i) => <mesh key={i} position={[Number(x), Number(y), 0.41]} material={M(String(c))}><cylinderGeometry args={[0.03, 0.03, 0.02, 8]} /></mesh>)}
    </group>
    <pointLight position={[0.5, 2.6, 0]} intensity={3.0} distance={8} decay={1.5} color="#ffe8c8" />
  </group>
);
export const HomeFront: React.FC<{ t: number; door?: number }> = ({ t, door = 1 }) => (
  <group>
    <Ground c={ZP.grassD} hill={0.3} flat={12} seed={71} />
    <mesh position={[0, 0.02, 2]} rotation={[-Math.PI / 2, 0, 0]} material={M('#9a9082')}><planeGeometry args={[1.4, 9]} /></mesh>
    <group position={[0, 0, -3]}>
      <mesh position={[0, 1.6, 0]} material={M('#9a8a72')}><boxGeometry args={[8, 3.2, 4]} /></mesh>
      {[-1, 1].map((k) => <mesh key={k} position={[k * 2.15, 3.75, 0]} rotation={[0, 0, k * -0.55]} material={M('#4a3e36')}><boxGeometry args={[4.9, 0.2, 4.4]} /></mesh>)}
      <mesh position={[0, 1.1, 2.01]} material={M('#1e1a16')}><boxGeometry args={[1.0, 2.2, 0.02]} /></mesh>
      <group position={[-0.5, 0, 2.03]} rotation={[0, -door * 1.3, 0]}><mesh position={[0.5, 1.1, 0]} material={M('#4a5a6a')}><boxGeometry args={[1.0, 2.2, 0.05]} /></mesh></group>
      {[-2.6, 2.6].map((x) => <mesh key={x} position={[x, 1.8, 2.02]} material={M('#3e4a52', { r: 0.3 })}><boxGeometry args={[1.2, 1.0, 0.02]} /></mesh>)}
    </group>
    {[[-6, -1], [6, 0], [-5, 4], [5.5, 5]].map(([x, z], i) => <Tree key={i} at={[x, 0, z]} t={t} seed={i + 80} />)}
    {[-1, 1].map((k) => <Bush key={k} at={[k * 1.4, 0, -0.6]} t={t} s={0.9} seed={k + 3} c="#3e5a34" />)}
  </group>
);
// ---- small props: the animal cracker, the empty grey coat on the ground (morning)
export const Cracker: React.FC<{ at: V3; rot?: V3; s?: number }> = ({ at, rot = [0, 0, 0], s = 1 }) => <group position={at} rotation={rot} scale={s}>
  <mesh material={M('#c89a5a')}><boxGeometry args={[0.07, 0.04, 0.012]} /></mesh>
  <mesh position={[0.045, 0.018, 0]} material={M('#c89a5a')}><icosahedronGeometry args={[0.022, 0]} /></mesh>
  {[-0.025, -0.008, 0.012, 0.028].map((x) => <mesh key={x} position={[x, -0.03, 0]} material={M('#b88a4a')}><boxGeometry args={[0.01, 0.025, 0.012]} /></mesh>)}
</group>;
export const EmptyCoat: React.FC<{ at: V3; rot?: number }> = ({ at, rot = 0 }) => <group position={at} rotation={[0, rot, 0]}>
  <mesh position={[0, 0.04, 0]} scale={[0.3, 0.06, 0.55]} material={M('#66666a')}><icosahedronGeometry args={[1, 1]} /></mesh>
  {[-1, 1].map((k) => <mesh key={k} position={[k * 0.38, 0.03, -0.2]} rotation={[0, k * 0.7, Math.PI / 2]} material={M('#5e5e62')}><cylinderGeometry args={[0.05, 0.06, 0.55, 6]} /></mesh>)}
  <mesh position={[0, 0.07, -0.42]} scale={[0.2, 0.05, 0.12]} material={M('#5a5a5e')}><icosahedronGeometry args={[1, 0]} /></mesh>
</group>;
export const _Z = { noise1, lerp, seg };
