import React from 'react';
import { HorrorBack3, Thumb3, Title3 } from './k3/Thumbs3';
import { Person } from './k3/Person';
import { Halo } from './k3/World';
import { Ick, IckLight, ToothTin, GIRL6 } from './IckKit';
// STORY SLOT: thumbnails (kit u). A/B/C = the YouTube A/B test (1280x720, ONE clear difference each), R = the Reel (1080x1920).
// The giant face is the story's creature (the story has no ghost): Ick, the same ONE spec as in the video, state "fed".
// No blood, no weapon, no gore. Title: white first word, glowing red second word (Lora bold).
const FaceLight: React.FC<{ at: [number, number, number]; k?: number }> = ({ at, k = 1 }) => (<>
  <pointLight position={[at[0] - 1.6, at[1] + 1.0, at[2] + 4.0]} intensity={14 * k} distance={14} decay={1.4} color="#ffd8c8" />
  <pointLight position={[at[0] + 2.0, at[1] + 2.0, at[2] + 1.0]} intensity={6 * k} distance={10} decay={1.5} color="#ff6a50" />
</>);
export const ThumbA: React.FC = () => (
  <Thumb3 W={1280} H={720} cam={{ p: [0.2, 1.4, 6.4], l: [0.8, 1.6, -1.5], fov: 46, move: 'hold' }}
    overlay={<Title3 a="FEED" b="HIM" W={1280} H={720} x={0.04} y={0.06} sa={104} sb={150} />}>
    <HorrorBack3 t={1.2} seed={7} />
    <Ick at={[3.1, -3.75, -1.2]} rot={-0.3} t={1.3} state="fed" pose="talk" scale={14} jaw={0.35} />
    <FaceLight at={[3.1, 1.3, -0.4]} k={1.3} />
    <Person s={GIRL6} at={[-0.9, 0, 2.6]} rot={Math.PI - 0.3} t={1.0} pose="idle" expr="fear" seed={3} scale={0.9} />
  </Thumb3>
);
export const ThumbB: React.FC = () => (
  <Thumb3 W={1280} H={720} cam={{ p: [1.7, 1.45, 1.3], l: [2.0, 1.35, -1.8], fov: 44, move: 'hold' }}
    overlay={<Title3 a="MORE" b="TEETH" W={1280} H={720} x={0.035} y={0.05} sa={96} sb={140} />}>
    <HorrorBack3 t={1.2} seed={11} />
    <Ick at={[2.0, -1.75, -1.8]} rot={-0.08} t={1.3} state="fed" pose="talk" scale={8.5} jaw={0.45} />
    <FaceLight at={[2.0, 1.3, -1.8]} k={0.8} />
  </Thumb3>
);
export const ThumbC: React.FC = () => (
  <Thumb3 W={1280} H={720} cam={{ p: [0, 1.5, 6.2], l: [0, 1.1, -1], fov: 44, move: 'hold' }}
    overlay={<Title3 a="ICK IS" b="HUNGRY" W={1280} H={720} align="center" y={0.04} sa={88} sb={128} />}>
    <HorrorBack3 t={1.2} seed={5} hands={3} />
    <Ick at={[1.9, 0, -4.5]} rot={-0.4} t={1.3} state="fed" pose="reach" scale={4} />
    <IckLight at={[1.9, 0, -4.5]} h={1.8} k={3} />
    <group position={[-0.5, 0.15, 2.4]} scale={[5.2, 5.2, 5.2]} rotation={[0.35, 0.4, 0]}><ToothTin at={[0, 0, 0]} t={1.2} fill={1} open={1} /></group>
    <pointLight position={[-0.5, 1.8, 3.6]} intensity={10} distance={6} decay={1.4} color="#ffe2c0" />
    <Halo at={[-0.5, 0.7, 2.6]} r={1.6} c="#ffd8b0" o={0.28} t={1} />
    <Person s={GIRL6} at={[-2.6, 0, 1.6]} rot={Math.PI + 0.4} t={1.0} pose="idle" expr="fear" seed={3} scale={0.8} />
  </Thumb3>
);
export const ThumbR: React.FC = () => (
  <Thumb3 W={1080} H={1920} cam={{ p: [0, 1.5, 8.6], l: [0, 1.9, -1.5], fov: 62, move: 'hold' }}
    overlay={<Title3 a="FEED" b="HIM" W={1080} H={1920} align="center" y={0.05} sa={150} sb={220} />}>
    <HorrorBack3 t={1.2} seed={9} />
    <Ick at={[0, -3.0, -1.4]} rot={0} t={1.3} state="fed" pose="talk" scale={14} jaw={0.35} />
    <FaceLight at={[0, 2.0, -0.6]} k={1.3} />
    <Person s={GIRL6} at={[0.3, 0, 4.6]} rot={Math.PI} t={1.0} pose="idle" expr="fear" seed={3} scale={0.9} />
  </Thumb3>
);
