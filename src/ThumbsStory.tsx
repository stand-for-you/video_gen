import React from 'react';
import { Thumb3, HorrorBack3, Title3 } from './k3/Thumbs3';
import { Person } from './k3/Person';
import { Halo } from './k3/World';
import { M } from './k3/core';
import { PellThing, PellHand, Pell } from './ZooPeople';
import { YOU, LILY } from './ZooCast';
// STORY SLOT (kit s, "The Lion Cage"): six thumbnails. A/B/C = the YouTube A/B test (1280x720, ONE clear difference each);
// R1/R2/R3 = the covers of Reel Part 1, 2, 3 (1080x1920, drawn on their own canvas). Law: the giant creature, the child tiny and
// seen from behind, 2-3 big words, no blood, readable on a phone. A row of cage bars in front ties every picture to the lion cage.
const T = 1.4;
const Bars: React.FC<{ z?: number; x0?: number; x1?: number }> = ({ z = 1.6, x0 = -3, x1 = 3 }) => <group>
  {Array.from({ length: Math.round((x1 - x0) / 0.32) + 1 }, (_, i) => <mesh key={i} position={[x0 + i * 0.32, 1.6, z]} material={M('#1a1412', { m: 0.4, r: 0.5 })}><cylinderGeometry args={[0.03, 0.03, 3.2, 5]} /></mesh>)}
  <mesh position={[(x0 + x1) / 2, 3.1, z]} material={M('#1a1412')}><boxGeometry args={[x1 - x0, 0.08, 0.08]} /></mesh>
</group>;
const Part: React.FC<{ n: number; W: number; H: number }> = ({ n, W, H }) => <div style={{ position: 'absolute', left: 0, right: 0, top: H * 0.255, textAlign: 'center', fontFamily: 'Lora, Georgia, serif', fontWeight: 700, fontSize: 64, letterSpacing: 12, color: '#f6efe2', textShadow: '0 4px 18px rgba(0,0,0,0.95)' }}>PART {n}</div>;
// A (main): the grey thing big on the right with its ribs open, behind the bars; title on the left; the child tiny, from behind
export const ThumbA: React.FC = () => (
  <Thumb3 W={1280} H={720} t={T} cam={{ p: [-0.5, 1.8, 3.3], l: [0.8, 1.8, -0.3], fov: 46, move: 'hold' }}
    overlay={<Title3 a="GET IN" b="FAST" W={1280} H={720} sa={92} sb={140} />}>
    <HorrorBack3 t={T} />
    <PellThing at={[1.0, 0, -0.4]} rot={-0.35} t={T} pose="loom" open={0.9} light={false} />
    <pointLight position={[0.2, 2.6, 1.4]} intensity={6} distance={5} decay={1.6} color="#dfe6ee" />
    <Bars z={1.2} x0={-0.2} x1={3.6} />
    <Person s={YOU} at={[-0.55, 0, 1.55]} rot={Math.PI - 0.5} t={T} pose="idle" seed={2} detail={false} />
  </Thumb3>
);
// B: a much closer crop (the skull grin and the folded ribs fill the frame), a SHORTER title, the moon smaller
export const ThumbB: React.FC = () => (
  <Thumb3 W={1280} H={720} t={T} cam={{ p: [0.55, 2.15, 1.35], l: [0.05, 2.15, 0], fov: 44, move: 'hold' }}
    overlay={<Title3 a="DON'T" b="ANSWER" W={1280} H={720} sa={88} sb={126} x={0.045} y={0.06} />}>
    <HorrorBack3 t={T} hands={2} />
    <PellThing at={[0.3, 0, -0.1]} rot={-0.2} t={T} pose="stand" open={0.35} light={false} />
    <pointLight position={[0.6, 2.4, 1.3]} intensity={6} distance={3.5} decay={1.6} color="#e6ecf2" />
  </Thumb3>
);
// C: the key object big and glowing - her grey hand, the glove gone, the umbrella fingers opening; the thing small, far behind
export const ThumbC: React.FC = () => (
  <Thumb3 W={1280} H={720} t={T} cam={{ p: [0.25, 1.35, 1.35], l: [0.05, 1.1, 0], fov: 42, move: 'hold' }}
    overlay={<Title3 a="SEVEN" b="RULES" W={1280} H={720} sa={78} sb={112} align="center" y={0.04} />}>
    <HorrorBack3 t={T} hands={3} />
    <PellHand at={[0.05, 1.0, 0]} rot={[0.35, -0.2, 0]} t={T} glove={1} open={0.75} s={1.25} />
    <Halo at={[0.05, 1.05, 0.2]} r={0.5} c="#e8e0d0" o={0.14} t={T} />
    <pointLight position={[0.4, 1.6, 1.0]} intensity={5} distance={3} decay={1.6} color="#f0e8dc" />
    <PellThing at={[1.6, 0, -5.2]} rot={-0.4} t={T} pose="stand" open={0.8} light={false} />
  </Thumb3>
);
// R1 (Reel Part 1): the thing in the middle, ribs open, the child tiny below
export const ThumbR1: React.FC = () => (
  <Thumb3 W={1080} H={1920} t={T} cam={{ p: [0.2, 1.7, 4.6], l: [0, 1.75, -0.2], fov: 56, move: 'hold' }}
    overlay={<><Title3 a="GET IN" b="FAST" W={1080} H={1920} sa={104} sb={150} align="center" y={0.06} /><Part n={1} W={1080} H={1920} /></>}>
    <HorrorBack3 t={T} />
    <PellThing at={[0, 0, -0.4]} rot={0.05} t={T} pose="loom" open={0.95} light={false} />
    <pointLight position={[0.2, 2.6, 1.4]} intensity={6} distance={5} decay={1.6} color="#dfe6ee" />
    <Person s={YOU} at={[-0.25, 0, 2.6]} rot={Math.PI - 0.15} t={T} pose="idle" seed={2} detail={false} />
  </Thumb3>
);
// R2 (Reel Part 2): Ms. Pell, smiling, holding Lily's hand - the last kid in the line
export const ThumbR2: React.FC = () => (
  <Thumb3 W={1080} H={1920} t={T} cam={{ p: [0.15, 1.45, 3.4], l: [0.1, 1.35, 0], fov: 54, move: 'hold' }}
    overlay={<><Title3 a="NEVER" b="BE LAST" W={1080} H={1920} sa={104} sb={140} align="center" y={0.06} /><Part n={2} W={1080} H={1920} /></>}>
    <HorrorBack3 t={T} hands={3} />
    <Pell at={[0.3, 0, -0.2]} rot={-0.1} t={T} pose="idle" expr="smile" hold />
    <Person s={LILY} at={[-0.25, 0, 0.35]} rot={0.1} t={T} pose="idle" expr="smile" seed={8} rig={{ shRf: 0.3, shRo: 0.35 }} />
    <pointLight position={[0.2, 2.0, 1.6]} intensity={5} distance={4} decay={1.6} color="#e6ecf2" />
    <Person s={YOU} at={[-0.6, 0, 1.9]} rot={Math.PI - 0.2} t={T} pose="idle" seed={2} detail={false} />
  </Thumb3>
);
// R3 (Reel Part 3): the hand, the umbrella fingers opening, the thing behind
export const ThumbR3: React.FC = () => (
  <Thumb3 W={1080} H={1920} t={T} cam={{ p: [0.15, 1.3, 1.7], l: [0.05, 1.25, 0], fov: 54, move: 'hold' }}
    overlay={<><Title3 a="DON'T" b="ANSWER" W={1080} H={1920} sa={104} sb={140} align="center" y={0.06} /><Part n={3} W={1080} H={1920} /></>}>
    <HorrorBack3 t={T} hands={3} />
    <PellThing at={[0.9, 0, -3.2]} rot={-0.3} t={T} pose="stand" open={0.6} light={false} />
    <PellHand at={[-0.05, 0.95, 0.3]} rot={[0.35, -0.15, 0]} t={T} glove={1} open={0.85} s={1.2} />
    <pointLight position={[0.4, 1.6, 1.4]} intensity={6} distance={4} decay={1.6} color="#f0e8dc" />
  </Thumb3>
);
