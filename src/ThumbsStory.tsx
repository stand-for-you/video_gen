import React from 'react';
import { Thumb3, HorrorBack3, Title3 } from './k3/Thumbs3';
import { Person } from './k3/Person';
import { Halo } from './k3/World';
import { CRT, StrapTable } from './Lab3';
import { ARTHUR, ARTHUR_TEARS, DEAD, REED } from './LabCast';
// STORY SLOT (kit t, "Gateway of the Mind"): four thumbnails. A/B/C = the YouTube A/B test (1280x720, ONE clear difference each);
// R = the Reel cover (1080x1920, drawn on its own canvas). Law: the giant figure (bandaged Arthur, our own design), a person tiny and
// seen from behind, 2-3 big words, no blood, readable on a phone, the channel's horror backdrop.
const T = 1.4;
const Rows: React.FC<{ n?: number; z?: number; x0?: number; sp?: number }> = ({ n = 7, z = -5, x0 = -4.5, sp = 1.5 }) => <>
  {Array.from({ length: n }, (_, i) => <Person key={i} s={DEAD} at={[x0 + i * sp, 0, z - (i % 2) * 0.8]} rot={0} t={T + i} pose="idle" seed={i * 3 + 1} far detail={false} />)}
</>;
// A (main): bandaged Arthur big on the right, arms raised, mouth open; the rows of the dead behind; a scientist tiny, from behind
export const ThumbA: React.FC = () => (
  <Thumb3 W={1280} H={720} t={T} cam={{ p: [-0.4, 1.7, 5.2], l: [0.9, 2.1, -0.6], fov: 46, move: 'hold' }}
    overlay={<Title3 a="NO" b="HEAVEN" W={1280} H={720} sa={96} sb={140} />}>
    <HorrorBack3 t={T} />
    <Rows z={-6} />
    <Person s={ARTHUR} at={[1.5, 0, -0.9]} rot={-0.35} t={T} pose="raise" expr="scream" seed={4} scale={1.9} />
    <pointLight position={[0.6, 3.6, 1.8]} intensity={8} distance={7} decay={1.5} color="#e6ecf2" />
    <Person s={REED} at={[-0.15, 0, 0.1]} rot={Math.PI - 0.6} t={T} pose="idle" seed={2} detail={false} />
  </Thumb3>
);
// B: a much closer crop (the bandaged head: dark eye holes, open mouth), a SHORTER title, the moon smaller
export const ThumbB: React.FC = () => (
  <Thumb3 W={1280} H={720} t={T} cam={{ p: [0.55, 1.62, 1.05], l: [0.1, 1.55, 0], fov: 44, move: 'hold' }}
    overlay={<Title3 a="GOD" b="LEFT" W={1280} H={720} sa={92} sb={132} x={0.045} y={0.06} />}>
    <HorrorBack3 t={T} hands={2} />
    <Person s={ARTHUR_TEARS} at={[0.35, 0, -0.1]} rot={-0.25} t={T} pose="idle" expr="scream" seed={4} />
    <pointLight position={[0.7, 2.0, 1.2]} intensity={6} distance={3.5} decay={1.6} color="#eef0f2" />
  </Thumb3>
);
// C: the key object big and glowing - the heart monitor with its red line; Arthur small, strapped down behind it
export const ThumbC: React.FC = () => (
  <Thumb3 W={1280} H={720} t={T} cam={{ p: [0.55, 1.25, 1.0], l: [0.1, 1.05, -0.6], fov: 42, move: 'hold' }}
    overlay={<Title3 a="DAY" b="32" W={1280} H={720} sa={86} sb={150} align="center" y={0.04} />}>
    <HorrorBack3 t={T} hands={3} />
    <CRT at={[0.0, 0.62, -0.2]} rot={0.15} s={1.25} t={T} screen="ekg" />
    <Halo at={[0.0, 0.92, 0.1]} r={0.55} c="#ff5a4a" o={0.16} t={T} />
    <StrapTable at={[0.8, 0, -3.2]} rot={0.3} />
    <Person s={ARTHUR_TEARS} at={[1.6, 0.04, -3.0]} rot={Math.PI / 2 + 0.3} t={T} pose="lie" seed={4} />
    <pointLight position={[0.4, 1.6, 1.0]} intensity={4} distance={3} decay={1.6} color="#f0e8dc" />
  </Thumb3>
);
// R (the Reel cover): title on top, bandaged Arthur in the middle with the dead behind him, a scientist tiny below, from behind
export const ThumbR1: React.FC = () => (
  <Thumb3 W={1080} H={1920} t={T} cam={{ p: [0.1, 1.9, 6.4], l: [0, 2.4, -0.6], fov: 58, move: 'hold' }}
    overlay={<Title3 a="NO" b="HEAVEN" W={1080} H={1920} sa={110} sb={160} align="center" y={0.06} />}>
    <HorrorBack3 t={T} />
    <Rows n={5} z={-5.5} x0={-3} />
    <Person s={ARTHUR} at={[0, 0, -0.8]} rot={0.05} t={T} pose="raise" expr="scream" seed={4} scale={1.9} />
    <pointLight position={[0.2, 3.8, 1.8]} intensity={8} distance={7} decay={1.5} color="#e6ecf2" />
    <Person s={REED} at={[-0.35, 0, 1.4]} rot={Math.PI - 0.15} t={T} pose="idle" seed={2} detail={false} />
  </Thumb3>
);
