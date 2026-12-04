import React from 'react';
import { Thumb3, HorrorBack3, Title3, HandUp } from './k3/Thumbs3';
import { Ground, Mist, Flakes, MoonDisc, Halo } from './k3/World';
import { DeadTree, Gravestone } from './k3/Nature';
import { Person } from './k3/Person';
import { Creature } from './k3/Creature';
import { rng } from './k3/core';
import { GARY, DENIZEN, BlueSchoolChair, YellowWall, ExitBox } from './BackroomsKit';

// STORY SLOT: Four native thumbnails using the channel's HorrorBack3 law.
// A (1280x720): main — giant creature bust on the right, title on the left, tiny Gary from behind, huge blood-red moon.
export const ThumbA: React.FC = () => (
  <Thumb3
    W={1280}
    H={720}
    cam={{ p: [0.0, 1.55, 5.2], l: [0.35, 1.65, -2.5], fov: 44, move: 'hold', breath: 0 }}
    overlay={<Title3 a="THE" b="BACKROOMS" W={1280} H={720} x={0.045} y={0.08} sa={78} sb={112} align="left" />}
  >
    <HorrorBack3 t={1.4} seed={13} hands={6} />
    <Creature c={DENIZEN} at={[1.85, -0.35, -0.4]} rot={-0.32} t={1.4} pose="loom" p={0.88} jaw={0.62} scale={1.15} />
    <Person s={GARY} at={[-0.5, 0, 2.2]} rot={Math.PI - 0.15} t={1.4} pose="look" expr="fear" seed={3} />
    <BlueSchoolChair at={[-1.4, 0, 1.3]} rot={0.4} />
    <pointLight position={[-1.0, 1.5, 2.1]} intensity={1.8} distance={5} color="#ffd89a" />
  </Thumb3>
);

// B (1280x720): much closer skull/eye/teeth crop on the right, 2-word title "NO EXIT", smaller red moon on upper-left.
export const ThumbB: React.FC = () => {
  const q = rng(29);
  return (
    <Thumb3
      W={1280}
      H={720}
      cam={{ p: [-0.25, 2.15, 2.35], l: [0.75, 2.12, -0.2], fov: 38, move: 'hold', breath: 0 }}
      overlay={<Title3 a="NO" b="EXIT" W={1280} H={720} x={0.045} y={0.14} sa={118} sb={152} align="left" />}
    >
      <color attach="background" args={['#1a0608']} />
      <fogExp2 attach="fog" args={['#3a0d0c', 0.035]} />
      <ambientLight intensity={0.62} color="#8a3a30" />
      <hemisphereLight args={['#b04a30', '#120608', 0.72]} />
      <directionalLight position={[-6, 9, 12]} intensity={1.6} color="#ff8a5a" />
      <directionalLight position={[4, 6, -14]} intensity={1.9} color="#ff4a3a" />
      {/* smaller red moon for Thumb B */}
      <MoonDisc at={[-4.5, 5.2, -30]} r={2.9} c="#d8242a" t={1.4} />
      <Ground c="#1d1416" flat={6} hill={1.2} size={120} />
      {Array.from({ length: 7 }, (_, i) => <DeadTree key={i} at={[(q() - 0.5) * 28, 0, -8 - q() * 20]} s={1.3 + q() * 1.3} t={1.4} seed={i * 7 + 5} c="#0d0a0a" />)}
      {Array.from({ length: 8 }, (_, i) => <Gravestone key={i} at={[(q() - 0.5) * 20, 0, -4 - q() * 12]} kind={i % 3} s={0.8 + q() * 0.4} rot={(q() - 0.5) * 1.0} c="#2a2023" />)}
      {Array.from({ length: 4 }, (_, i) => <HandUp key={i} at={[(q() - 0.5) * 9, 0, -1 - q() * 5]} s={0.9 + q() * 0.5} rot={q() * 6} />)}
      <Mist t={1.4} n={14} area={[-14, 14, -20, 4]} y={0.4} o={0.2} c="#a06050" size={10} />
      <Flakes t={1.4} n={420} kind="ash" box={[-10, 10, 0, 8, -14, 4]} />
      <Creature c={DENIZEN} at={[1.05, 0.05, -0.3]} rot={-0.38} t={1.4} pose="lunge" p={0.65} jaw={0.85} scale={1.12} />
    </Thumb3>
  );
};

// C (1280x720): key story objects big and glowing — the mono-yellow wall rift + blue school chair + red EXIT box; creature smaller & further.
export const ThumbC: React.FC = () => (
  <Thumb3
    W={1280}
    H={720}
    cam={{ p: [0.2, 1.45, 5.4], l: [0.0, 1.25, -2.5], fov: 46, move: 'hold', breath: 0 }}
    overlay={<Title3 a="DON'T CLIP" b="THROUGH" W={1280} H={720} y={0.04} sa={78} sb={96} align="center" />}
  >
    <HorrorBack3 t={1.4} seed={37} hands={5} />
    {/* glowing yellow Backrooms threshold + dead red EXIT + solitary blue chair */}
    <group position={[0.1, 0, -0.9]}>
      <YellowWall w={2.4} h={2.5} at={[-1.8, 0, 0]} />
      <YellowWall w={2.4} h={2.5} at={[1.8, 0, 0]} />
      <ExitBox at={[0, 2.38, 0.1]} dim={false} />
      <Halo at={[0, 1.2, 0.1]} r={2.2} c="#f6e28a" o={0.34} t={1.4} />
      <pointLight position={[0, 1.2, 1.2]} intensity={4.5} distance={7} color="#f6e28a" />
      <BlueSchoolChair at={[-0.1, 0, 0.8]} rot={0.35} />
    </group>
    <Creature c={DENIZEN} at={[0.25, 0.05, -4.4]} rot={0.05} t={1.4} pose="stand" scale={0.9} />
    <Person s={GARY} at={[-1.6, 0, 2.3]} rot={Math.PI - 0.35} t={1.4} pose="recoil" expr="fear" seed={3} />
  </Thumb3>
);

// R (1080x1920): Reel vertical cover — title on top, giant creature middle, tiny Gary from behind below.
export const ThumbR: React.FC = () => (
  <Thumb3
    W={1080}
    H={1920}
    cam={{ p: [0, 1.75, 5.8], l: [0, 1.4, -2.0], fov: 56, move: 'hold', breath: 0 }}
    overlay={<Title3 a="THE" b="BACKROOMS" W={1080} H={1920} y={0.05} sa={94} sb={132} align="center" />}
  >
    <HorrorBack3 t={1.4} seed={43} hands={6} />
    <Creature c={DENIZEN} at={[0.1, 0.02, -0.6]} rot={0.05} t={1.4} pose="loom" p={0.85} jaw={0.6} scale={1.15} />
    <Person s={GARY} at={[-0.2, 0, 2.5]} rot={Math.PI} t={1.4} pose="look" expr="fear" seed={3} />
    <BlueSchoolChair at={[0.8, 0, 1.8]} rot={-0.4} />
  </Thumb3>
);
