import * as THREE from 'three';
import ENG from '../../engine.json';
// ===== SCROLL KAOS 3D CORE (engine v0.5). Fixed engine file: do not change per story.
// TIME: every 3D part works in SECONDS (t), never in frames, so motion is the same at any frame rate (60 fps native).
// EASING LAW: every camera move, dolly, pan, zoom, tilt and every pose change uses smoothstep (ss) or smootherstep (ss2).
// Never linear movement. Secondary motion (breathing, sway, flicker) uses smooth sines and smooth value noise only.
export const FPS: number = (ENG as any).fps || 60;
export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const ss = (x: number) => { const c = clamp(x); return c * c * (3 - 2 * c); };
export const ss2 = (x: number) => { const c = clamp(x); return c * c * c * (c * (c * 6 - 15) + 10); };
// progress from second a to second b with smoothstep
export const seg = (t: number, a: number, b: number) => ss((t - a) / Math.max(0.0001, b - a));
// slow organic sway (sum of two sines)
export const sway = (t: number, period = 4, amp = 1, seed = 0) => amp * (0.7 * Math.sin((t * Math.PI * 2) / period + seed) + 0.3 * Math.sin((t * Math.PI * 2) / (period * 0.37) + seed * 2.1));
export const rng = (seed: number) => { let s = (Math.floor(seed * 9301 + 49297) % 233280 + 233280) % 233280 || 1; return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; }; };
// smooth value noise in [-1, 1]
export const noise1 = (x: number, seed = 1) => { const i = Math.floor(x), f = x - i; const h = (n: number) => rng(n * 7919 + seed * 104729)() * 2 - 1; const s = f * f * (3 - 2 * f); return h(i) * (1 - s) + h(i + 1) * s; };
// fire / candle flicker 0..1, smooth (no jumps)
export const flick = (t: number, seed = 1, depth = 0.3) => 1 - depth * (0.5 + 0.5 * noise1(t * 7, seed)) * (0.6 + 0.4 * (0.5 + 0.5 * noise1(t * 17, seed + 3)));
// ===== SMOOTHNESS (engine v0.5). How round a curved thing is allowed to look, in ONE place.
// The look is low-poly and flat-shaded, which means facets are wanted - but a facet should be a SMALL plane catching its
// own light, not a slab. A 6-sided arm reads as a pencil and a 4-sided nose reads as a paper dart; both were real faults.
// Raise these numbers to soften the whole cast at once, lower them if a render ever gets too heavy.
// (`head`/`ball`/`small` are icosahedron SUBDIVISIONS, not side counts: 0 = 20 faces, 1 = 80, 2 = 320, 3 = 1280.)
// Smooth shading removes the facets ON the surface; these numbers remove them from the OUTLINE, which is still a
// polygon however the faces are lit. Both are needed: smooth shading alone leaves a visibly many-sided edge.
export const SEG = {
  limb: 18,     // arms, legs - the long tapered bones
  torso: 26,    // chest and hips: the widest curves on the body, so they show faceting first
  skirt: 30,    // skirts and long coats: a wide thin cone shows every side
  neck: 20,
  finger: 10,
  band: 24,     // belts, cuffs, collars - rings seen edge-on
  cone: 12,     // hair spikes, pigtails
  head: 3,      // the skull and the hair cap: the roundest things on screen, and the most looked at
  ball: 2,      // joints, the nose, lips, brows - anything small and round
  small: 1,     // pupils, freckles, fingertips: too small on screen to pay for more
} as const;
export const deg = Math.PI / 180;
export type V3 = [number, number, number];

// ===== MATERIAL LAW: every model = MeshStandardMaterial with flatShading: true (low-poly faceted look). Cached by key.
const MC = new Map<string, THREE.Material>();
// `smooth: true` = interpolated vertex normals, so a curved surface reads as ONE continuous curve with no visible
// facet edges. THIS, not the segment count, is what makes an edge disappear: under flat shading every face stays a
// visible plane however many of them there are, so raising sides from 14 to 40 just gives 40 smaller visible facets.
// Bodies (people, the creature) are smooth. The world - planks, rocks, trees, houses - stays FLAT on purpose: faceted
// scenery is the channel's look, and a smooth rock looks like plastic.
export type MatOpt = { e?: string; ei?: number; r?: number; m?: number; op?: number; side?: 'double'; fog?: boolean; smooth?: boolean };
const q50 = (x: number) => Math.round(Math.max(0, Math.min(1, x)) * 50) / 50; // opacity in 2 % steps: small material cache, invisible steps
export const M = (color: string, o: MatOpt = {}): THREE.MeshStandardMaterial => {
  if (o.op != null) o = { ...o, op: q50(o.op) };
  const k = color + JSON.stringify(o);
  let m = MC.get(k) as THREE.MeshStandardMaterial;
  if (!m) {
    m = new THREE.MeshStandardMaterial({ color, flatShading: !o.smooth, roughness: o.r ?? 0.92, metalness: o.m ?? 0, emissive: o.e || '#000000', emissiveIntensity: o.ei ?? 1, transparent: o.op != null && o.op < 1, opacity: o.op ?? 1, side: o.side ? THREE.DoubleSide : THREE.FrontSide, fog: o.fog ?? true });
    MC.set(k, m);
  }
  return m;
};
// unlit glow (flames, lit window panes, moon disc). Still part of the flat look.
const BC = new Map<string, THREE.Material>();
export const G = (color: string, op = 1, fog = true): THREE.MeshBasicMaterial => {
  op = q50(op); const k = color + op + fog; let m = BC.get(k) as THREE.MeshBasicMaterial;
  if (!m) { m = new THREE.MeshBasicMaterial({ color, transparent: op < 1, opacity: op, fog, depthWrite: op >= 1 }); BC.set(k, m); }
  return m;
};
// ===== PALETTE (night horror): cool blue moonlight, warm orange windows, ONE red accent. The channel default - a story kit
// may define its own palette beside it (one base family + exactly one red accent), but never edits this one.
export const PAL = {
  sky: '#101c30', fog: '#16283e', fogWarm: '#1a1612', moon: '#a9c0ff', moonDisc: '#e8eefc', amb: '#4a5c80', ground: '#1c2620', snow: '#9aa6b4',
  grass: '#35492f', grassTip: '#4a6140', pine: '#24402f', pineDark: '#1a3024', bark: '#3a2a1c', stone: '#5c5e58', stoneDark: '#3e403c',
  cob: '#4e4e48', thatch: '#6e5c3a', wood: '#4c3a28', woodDark: '#2e2218', plank: '#5a4430', win: '#ffb056', winGlow: '#ff9a40',
  fire: '#ff8a2a', fireCore: '#ffd27a', ember: '#ff5a1a', red: '#b3221f', blood: '#5a0a0c', ink: '#0b0713', cloth: '#8c8a80', paper: '#d8ccb0',
};
