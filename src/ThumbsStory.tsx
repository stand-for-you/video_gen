import React from 'react';
import { Thumb3, HorrorBack3, Title3, HandUp } from './k3/Thumbs3';
import { Ground, Mist, Flakes, MoonDisc } from './k3/World';
import { DeadTree, Gravestone } from './k3/Nature';
import { Window } from './k3/Build';
import { Person } from './k3/Person';
import { Creature } from './k3/Creature';
import { rng, M, G } from './k3/core';
import { MITCH, JACK, KIT, MantelCamera } from './EyelessJackKit';

// Four native thumbnails using HorrorBack3 (NO blood on thumbnails!).
// A (1280x720): main — Eyeless Jack looming right with cobalt mask & hollow sockets, tiny Mitch from behind on left, big red moon.
export const ThumbA: React.FC = () => (
  <Thumb3
    W={1280}
    H={720}
    cam={{ p: [0.0, 1.55, 5.1], l: [0.35, 1.6, -2.2], fov: 44, move: 'hold', breath: 0 }}
    overlay={<Title3 a="EYELESS" b="JACK" W={1280} H={720} x={0.045} y={0.08} sa={92} sb={138} align="left" />}
  >
    <HorrorBack3 t={1.4} seed={17} hands={6} />
    <Creature c={JACK} at={[1.75, 0, -0.3]} rot={-0.3} t={1.4} pose="loom" p={0.86} scale={1.14} />
    <Person s={MITCH} at={[-0.65, 0, 2.2]} rot={Math.PI - 0.2} t={1.4} pose="look" expr="fear" seed={3} />
    {/* cool front key on mask so dark cobalt reads sharply against red sky */}
    <pointLight position={[0.4, 2.1, 2.2]} intensity={3.4} distance={7} color="#7ea8eb" />
  </Thumb3>
);

// B (1280x720): much closer cobalt mask & empty black socket crop on right (pose="stand" so head is at ~1.66m), 2-word title "NO EYES", smaller red moon.
export const ThumbB: React.FC = () => {
  const q = rng(31);
  return (
    <Thumb3
      W={1280}
      H={720}
      cam={{ p: [0.22, 1.66, 1.38], l: [0.78, 1.62, -0.25], fov: 36, move: 'hold', breath: 0 }}
      overlay={<Title3 a="NO" b="EYES" W={1280} H={720} x={0.045} y={0.14} sa={118} sb={152} align="left" />}
    >
      <color attach="background" args={['#1a0608']} />
      <fogExp2 attach="fog" args={['#3a0d0c', 0.035]} />
      <ambientLight intensity={0.65} color="#8a3a30" />
      <hemisphereLight args={['#b04a30', '#120608', 0.75]} />
      <directionalLight position={[-6, 9, 12]} intensity={1.7} color="#ff8a5a" />
      <directionalLight position={[4, 6, -14]} intensity={1.9} color="#ff4a3a" />
      <pointLight position={[0.25, 1.85, 0.95]} intensity={4.2} distance={5.5} color="#8cb8f5" />
      <MoonDisc at={[-2.6, 3.3, -24]} r={2.0} c="#d8242a" t={1.4} />
      <Ground c="#1d1416" flat={6} hill={1.2} size={120} />
      {Array.from({ length: 7 }, (_, i) => <DeadTree key={i} at={[(q() - 0.5) * 28, 0, -8 - q() * 20]} s={1.3 + q() * 1.3} t={1.4} seed={i * 7 + 5} c="#0d0a0a" />)}
      {Array.from({ length: 8 }, (_, i) => <Gravestone key={i} at={[(q() - 0.5) * 20, 0, -4 - q() * 12]} kind={i % 3} s={0.8 + q() * 0.4} rot={(q() - 0.5) * 1.0} c="#2a2023" />)}
      {Array.from({ length: 4 }, (_, i) => <HandUp key={i} at={[(q() - 0.5) * 9, 0, -1 - q() * 5]} s={0.9 + q() * 0.5} rot={q() * 6} />)}
      <Mist t={1.4} n={14} area={[-14, 14, -20, 4]} y={0.4} o={0.2} c="#a06050" size={10} />
      <Flakes t={1.4} n={420} kind="ash" box={[-10, 10, 0, 8, -14, 4]} />
      <Creature c={JACK} at={[0.88, 0, -0.3]} rot={-0.38} t={1.4} pose="stand" scale={1.06} />
    </Thumb3>
  );
};

// C (1280x720): key story objects big & glowing — open bedroom window frame with Jack visible behind the glass panes + large flashing mantel camera; Mitch pointing left.
export const ThumbC: React.FC = () => (
  <Thumb3
    W={1280}
    H={720}
    cam={{ p: [-0.05, 1.52, 4.9], l: [0.05, 1.35, -1.6], fov: 44, move: 'hold', breath: 0 }}
    overlay={<Title3 a="CHECK THE" b="WINDOW" W={1280} H={720} y={0.04} sa={66} sb={108} align="center" />}
  >
    <HorrorBack3 t={1.4} seed={23} hands={4} />
    {/* dark suburban house facade & open window panes so Jack is clearly visible outside */}
    <group position={[0.05, 0, -0.7]}>
      <mesh position={[-1.4, 1.45, 0]} material={M('#3d4a5e')}><boxGeometry args={[1.65, 2.9, 0.16]} /></mesh>
      <mesh position={[1.4, 1.45, 0]} material={M('#3d4a5e')}><boxGeometry args={[1.65, 2.9, 0.16]} /></mesh>
      <mesh position={[0, 2.6, 0]} material={M('#3d4a5e')}><boxGeometry args={[1.25, 0.6, 0.16]} /></mesh>
      <mesh position={[0, 0.35, 0]} material={M('#3d4a5e')}><boxGeometry args={[1.25, 0.7, 0.16]} /></mesh>
      {/* open wood window mullions framing Jack instead of blocking him */}
      <mesh position={[0, 1.45, 0.08]} material={M('#1f2630')}><boxGeometry args={[0.06, 1.55, 0.06]} /></mesh>
      <mesh position={[0, 1.45, 0.08]} material={M('#1f2630')}><boxGeometry args={[1.2, 0.06, 0.06]} /></mesh>
      <mesh position={[0, 0.72, 0.14]} material={M('#2a323e')}><boxGeometry args={[1.32, 0.08, 0.22]} /></mesh>
    </group>
    {/* oversized foreground mantel & flashing camera (2.4x scale) */}
    <mesh position={[1.15, 0.45, 0.9]} material={M('#3e3128')}><boxGeometry args={[1.05, 0.9, 0.62]} /></mesh>
    <MantelCamera at={[1.12, 1.04, 0.96]} rot={-0.38} flash={0.95} scale={2.4} />
    <Creature c={JACK} at={[0.05, 0.05, -1.65]} rot={0.04} t={1.4} pose="stand" scale={1.06} />
    <Person s={MITCH} at={[-1.55, 0, 1.85]} rot={Math.PI - 0.65} t={1.4} pose="point" expr="fear" seed={3} />
    <pointLight position={[0.05, 1.85, -0.8]} intensity={3.8} distance={7} color={KIT.cold} />
    <pointLight position={[1.1, 1.4, 1.6]} intensity={3.2} distance={6} color="#eef6ff" />
  </Thumb3>
);

// R (1080x1920): Reel vertical thumbnail — title on top, Eyeless Jack centered over red moon, tiny Mitch looking up below.
export const ThumbR: React.FC = () => (
  <Thumb3
    W={1080}
    H={1920}
    cam={{ p: [0.0, 1.55, 5.8], l: [0.05, 1.45, -1.5], fov: 56, move: 'hold', breath: 0 }}
    overlay={<Title3 a="EYELESS" b="JACK" W={1080} H={1920} y={0.06} sa={94} sb={142} align="center" />}
  >
    <HorrorBack3 t={1.4} seed={43} hands={5} />
    <Creature c={JACK} at={[0.35, 0, -0.6]} rot={-0.18} t={1.4} pose="loom" p={0.92} scale={1.18} />
    <Person s={MITCH} at={[-0.35, 0, 2.35]} rot={Math.PI - 0.12} t={1.4} pose="look" expr="fear" seed={3} />
    <pointLight position={[0.2, 2.2, 2.0]} intensity={3.6} distance={7} color="#7ea8eb" />
  </Thumb3>
);
