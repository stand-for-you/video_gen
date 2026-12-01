import React from 'react';
import { Thumb3, HorrorBack3, Title3 } from './k3/Thumbs3';
import { HandUp } from './k3/Thumbs3';
import { Person } from './k3/Person';
import { NightLight, SewingMachine, ToothPile, DentureGlass, ADULT, Ickbarr, KIT } from './ICK';
import { MoonDisc, Ground, Mist, Flakes } from './k3/World';
import { DeadTree, Gravestone } from './k3/Nature';
import { rng } from './k3/core';
// STORY SLOT (Kit o): Thumbnails. A/B/C = YouTube A/B test (1280x720, ONE clear difference each), R = Reel (1080x1920).
// Channel rules: crimson/moon horror backdrop (moon, dead trees, gravestones, hands, fog, ash); NO blood on thumbnails; English only.

const StoryBack: React.FC<{ seed?: number; hands?: number; moonAt?: [number, number, number]; moonR?: number }> = ({
  seed = 7, hands = 5, moonAt = [4.2, 6.2, -36], moonR = 4.6,
}) => {
  const q = rng(seed);
  return (<>
    <color attach="background" args={['#1a0608']} />
    <fogExp2 attach="fog" args={['#3a0d0c', 0.035]} />
    <ambientLight intensity={0.6} color="#8a3a30" />
    <hemisphereLight args={['#b04a30', '#120608', 0.7]} />
    <directionalLight position={[-6, 9, 12]} intensity={1.5} color="#ff8a5a" />
    <directionalLight position={[4, 6, -14]} intensity={1.9} color="#ff4a3a" />
    <MoonDisc at={moonAt} r={moonR} c="#d8242a" t={1.4} />
    <Ground c="#1d1416" flat={6} hill={1.2} size={120} />
    {Array.from({ length: 9 }, (_, i) => <DeadTree key={i} at={[(q() - 0.5) * 34, 0, -8 - q() * 22]} s={1.4 + q() * 1.4} t={1.4} seed={i * 7 + 2} c="#0d0a0a" />)}
    {Array.from({ length: 10 }, (_, i) => <Gravestone key={i} at={[(q() - 0.5) * 22, 0, -4 - q() * 14]} kind={i % 3} s={0.8 + q() * 0.5} rot={(q() - 0.5) * 1.2} c="#2a2023" />)}
    {Array.from({ length: hands }, (_, i) => <HandUp key={i} at={[(q() - 0.5) * 12, 0, -1 - q() * 7]} s={0.9 + q() * 0.6} rot={q() * 6} />)}
    <Mist t={1.4} n={16} area={[-16, 16, -22, 4]} y={0.4} o={0.2} c="#a06050" size={11} />
    <Flakes t={1.4} n={500} kind="ash" box={[-12, 12, 0, 8, -16, 4]} />
  </>);
};

// Thumb A (main): giant Ickbarr on the right in front of crimson moon, title "MR. ICKBARR BIGELSTEINE" cleanly on left dark sky
export const ThumbA: React.FC = () => (
  <Thumb3 W={1280} H={720} cam={{ p: [0.05, 1.35, 3.85], l: [0.05, 1.28, 0.0], fov: 46, move: 'hold' }}
    overlay={<Title3 a="MR. ICKBARR" b="BIGELSTEINE" W={1280} H={720} x={0.04} y={0.06} sa={70} sb={82} align="left" />}>
    <StoryBack seed={7} hands={5} moonAt={[5.8, 6.2, -36]} moonR={4.8} />
    <Ickbarr at={[1.25, -0.35, 0.1]} rot={-0.38} t={1.4} form="elder" pose="reach" jaw={0.58} scale={1.15} />
    <Person s={ADULT} at={[-0.78, -0.1, 1.75]} rot={2.75} t={1.4} pose="idle" expr="fear" seed={2} />
    <pointLight position={[0.4, 1.6, 1.8]} intensity={2.6} distance={7} color="#ffe0c8" />
  </Thumb3>
);

// Thumb B (fair test): much closer face crop (button eyes + razor grin huge), 2-word title "FEED ME", smaller red moon
export const ThumbB: React.FC = () => (
  <Thumb3 W={1280} H={720} cam={{ p: [-0.25, 1.38, 1.85], l: [0.22, 1.38, 0.0], fov: 44, move: 'hold' }}
    overlay={<Title3 a="FEED" b="ME" W={1280} H={720} x={0.05} y={0.14} sa={132} sb={152} align="left" />}>
    <StoryBack seed={11} hands={0} moonAt={[-2.6, 5.2, -36]} moonR={3.1} />
    <Ickbarr at={[0.55, -0.9, 0.15]} rot={-0.25} t={1.4} form="elder" pose="stand" jaw={0.72} scale={1.35} />
    <pointLight position={[0.1, 1.5, 1.5]} intensity={2.4} distance={6} color="#ffe8d4" />
  </Thumb3>
);

// Thumb C (fair test): key story objects big and glowing (stitched sock doll + tooth box + sewing machine),
// elder Ickbarr smaller and further away under moon to the right, title "HE WANTS YOUR TEETH" crisp against dark sky
export const ThumbC: React.FC = () => (
  <Thumb3 W={1280} H={720} cam={{ p: [0.0, 1.32, 3.65], l: [0.0, 1.05, 0.0], fov: 46, move: 'hold' }}
    overlay={<Title3 a="HE WANTS" b="YOUR TEETH" W={1280} H={720} y={0.03} sa={76} sb={94} align="center" />}>
    <StoryBack seed={19} hands={4} moonAt={[6.8, 3.8, -36]} moonR={3.8} />
    {/* Key object pedestal in foreground: glowing teeth box, denture glass, red thread spool & small stitched sock doll */}
    <group position={[0.0, 0.45, 1.55]}>
      <mesh position={[0, -0.3, 0]} material={{ color: '#2b2420' } as any}><boxGeometry args={[1.3, 0.55, 0.72]} /></mesh>
      <SewingMachine at={[-0.36, 0.02, 0.0]} rot={0.25} />
      <ToothPile at={[0.25, 0.02, 0.12]} n={12} box />
      <DentureGlass at={[0.45, 0.02, -0.14]} />
      <Ickbarr at={[0.02, 0.02, -0.1]} rot={0.08} t={1.4} form="doll" pose="sit" jaw={0.35} scale={1.15} />
      <pointLight position={[0.0, 0.55, 0.4]} intensity={4.8} distance={4.5} color={KIT.warm} />
    </group>
    <NightLight at={[0.25, 0.68, 1.5]} on={1} t={1.4} />
    {/* Elder Ickbarr smaller further back + tiny Noah watching */}
    <Ickbarr at={[1.25, 0.0, -3.2]} rot={-0.3} t={1.4} form="elder" pose="loom" jaw={0.45} scale={0.95} />
    <Person s={ADULT} at={[-1.45, 0.0, 0.2]} rot={2.3} t={1.4} pose="recoil" expr="fear" seed={6} />
  </Thumb3>
);

// Reel Thumbnail (1080x1920): title on top, giant Ickbarr face in front of crimson moon below title
export const ThumbR: React.FC = () => (
  <Thumb3 W={1080} H={1920} cam={{ p: [0.0, 1.55, 4.9], l: [0.0, 1.25, 0.0], fov: 56, move: 'hold' }}
    overlay={<Title3 a="MR. ICKBARR" b="BIGELSTEINE" W={1080} H={1920} y={0.045} sa={96} sb={118} align="center" />}>
    <HorrorBack3 t={1.4} seed={23} hands={6} />
    <Ickbarr at={[0.05, -0.1, 0.25]} rot={0.05} t={1.4} form="elder" pose="reach" jaw={0.62} scale={1.25} />
    <Person s={ADULT} at={[0.0, -0.35, 2.55]} rot={Math.PI} t={1.4} pose="idle" expr="fear" seed={4} />
    <pointLight position={[0.0, 1.8, 2.2]} intensity={2.8} distance={7} color="#ffe0c8" />
  </Thumb3>
);
