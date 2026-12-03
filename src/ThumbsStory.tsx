import React from 'react';
import { HorrorBack3, Thumb3, Title3 } from './k3/Thumbs3';
import { Person } from './k3/Person';
import { Halo } from './k3/World';
import { NOAH, WallClock, Phone, Bench, Shade } from './MetroKit';
// STORY SLOT: thumbnails (kit v, "The Glenmont Metro"). A/B/C = the YouTube A/B test (1280x720, ONE clear difference each),
// R = the Reel (1080x1920). The story has no ghost or creature: the giant face is Noah himself, frozen in shock (the same ONE
// spec as in the video), and a faceless shadow stands far off. No blood, no weapon, no gore. Title: white word + glowing red word.
const FaceLight: React.FC<{ at: [number, number, number]; k?: number }> = ({ at, k = 1 }) => (<>
  <pointLight position={[at[0] - 1.6, at[1] + 1.0, at[2] + 4.0]} intensity={14 * k} distance={14} decay={1.4} color="#d8e0ff" />
  <pointLight position={[at[0] + 2.0, at[1] + 2.0, at[2] + 1.0]} intensity={6 * k} distance={10} decay={1.5} color="#ff6a50" />
</>);
const S = 6.2; const FACE_Y = 1.66 * S; // giant Noah: his face sits near y = 1.6
export const ThumbA: React.FC = () => (
  <Thumb3 W={1280} H={720} cam={{ p: [0.2, 1.4, 6.4], l: [0.8, 1.6, -1.5], fov: 46, move: 'hold' }}
    overlay={<Title3 a="FIND" b="ME" W={1280} H={720} x={0.04} y={0.06} sa={110} sb={160} />}>
    <HorrorBack3 t={1.2} seed={7} />
    <Person s={NOAH} at={[2.9, 1.5 - FACE_Y * 1.6, -2.6]} rot={-0.3} t={0.4} pose="idle" expr="shock" seed={2} scale={S * 1.6} />
    <FaceLight at={[3.0, 1.6, -0.6]} k={1.3} />
    <Bench at={[-0.9, 0, 2.2]} w={1.6} />
    <Person s={NOAH} at={[-0.9, -0.92, 2.3]} rot={Math.PI / 2} t={1.0} pose="lie" expr="pain" seed={2} scale={0.9} />
  </Thumb3>
);
export const ThumbB: React.FC = () => (
  <Thumb3 W={1280} H={720} cam={{ p: [1.7, 1.55, 1.6], l: [2.0, 1.55, -1.8], fov: 44, move: 'hold' }}
    overlay={<Title3 a="10,000" b="YEARS" W={1280} H={720} x={0.035} y={0.05} sa={96} sb={140} />}>
    <HorrorBack3 t={1.2} seed={11} />
    <Person s={NOAH} at={[2.0, 1.55 - FACE_Y * 0.62, -2.2]} rot={-0.08} t={0.4} pose="idle" expr="shock" seed={2} scale={S * 0.62} />
    <FaceLight at={[2.0, 1.55, -1.8]} k={0.8} />
    <WallClock at={[0.75, 1.15, -0.3]} rot={0.2} t={0} hm={[10, 15]} r={0.55} />
  </Thumb3>
);
export const ThumbC: React.FC = () => (
  <Thumb3 W={1280} H={720} cam={{ p: [0, 1.5, 6.2], l: [0, 1.1, -1], fov: 44, move: 'hold' }}
    overlay={<Title3 a="READ" b="THIS" W={1280} H={720} align="center" y={0.04} sa={92} sb={132} />}>
    <HorrorBack3 t={1.2} seed={5} hands={3} />
    <Shade kind="tall" at={[2.2, 0, -4.5]} t={1} s={1.6} o={0.6} />
    <group position={[-0.3, 1.0, 2.6]} scale={[9, 9, 9]} rotation={[-0.25, 0.3, 0.1]}><Phone at={[0, 0, 0]} glow={2} /></group>
    <pointLight position={[-0.3, 1.8, 4.0]} intensity={10} distance={6} decay={1.4} color="#cfe0ff" />
    <Halo at={[-0.3, 1.0, 2.6]} r={1.6} c="#cfe0ff" o={0.28} t={1} />
    <Person s={NOAH} at={[-2.6, -0.92, 1.4]} rot={Math.PI / 2} t={1.0} pose="lie" expr="sad" seed={2} scale={0.8} />
  </Thumb3>
);
export const ThumbR: React.FC = () => (
  <Thumb3 W={1080} H={1920} cam={{ p: [0, 1.5, 8.6], l: [0, 1.9, -1.5], fov: 62, move: 'hold' }}
    overlay={<Title3 a="FIND" b="ME" W={1080} H={1920} align="center" y={0.05} sa={150} sb={220} />}>
    <HorrorBack3 t={1.2} seed={9} />
    <Person s={NOAH} at={[0, 2.4 - FACE_Y * 1.7, -2.6]} rot={0} t={0.4} pose="idle" expr="shock" seed={2} scale={S * 1.7} />
    <FaceLight at={[0, 2.0, -0.6]} k={1.3} />
    <Bench at={[0.3, 0, 4.2]} w={1.6} />
    <Person s={NOAH} at={[0.3, -0.92, 4.3]} rot={Math.PI / 2} t={1.0} pose="lie" expr="pain" seed={2} scale={0.9} />
  </Thumb3>
);
