import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Defs } from './Kit';
import { FullMan, NOAH } from './Body';
import { Snow } from './Room';
import { HorrorBack, Reach, Title } from './Thumbs';
import { Ickbarr, IckbarrHead, TeethJar, Glow } from './IK';

/**
 * Kit (m) Thumbnails for "Ickbarr Bigelsteine".
 * ONE-CREATURE LAW: imports the exact same IckbarrHead / Ickbarr from src/IK.tsx.
 * A: main (giant IckbarrHead on right, title left, tiny Noah back view).
 * B: close face crop (eyes & zigzag teeth huge, 2-word title, smaller red moon).
 * C: key object big and glowing (TeethJar on left/center, full-body Ickbarr smaller further away, title on top).
 * R / R1..R5: vertical 1080x1920 Reel covers for Parts 1..5.
 */

export const ThumbA: React.FC = () => (
  <AbsoluteFill style={{ background: '#000' }}>
    <svg width={1280} height={720} viewBox="0 0 1280 720" style={{ position: 'absolute' }}>
      <Defs />
      <HorrorBack W={1280} H={720} moon={[470, 310, 175]} gy={520} />
      <g transform="translate(915,375) scale(1.12)">
        <IckbarrHead f={8} state="awakened" angle="three" talk />
      </g>
      {[[70, 740, 0.72, -12], [220, 760, 0.82, 8], [380, 770, 0.7, -6]].map((h, i) => (
        <Reach key={i} x={h[0]} y={h[1]} s={h[2]} rot={h[3]} />
      ))}
      <FullMan look={NOAH} view="back" x={520} y={716} s={0.1} f={4} />
      <Snow f={9} n={28} op={0.5} />
    </svg>
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 70% 48%, rgba(0,0,0,0) 35%, rgba(0,0,0,0.56) 100%)' }} />
    <div style={{ position: 'absolute', left: 42, top: 44, width: 720 }}>
      <Title a="ICKBARR" b="FEED ME" sa={106} sb={122} align="left" />
    </div>
  </AbsoluteFill>
);

export const ThumbB: React.FC = () => (
  <AbsoluteFill style={{ background: '#000' }}>
    <svg width={1280} height={720} viewBox="0 0 1280 720" style={{ position: 'absolute' }}>
      <Defs />
      <HorrorBack W={1280} H={720} moon={[250, 260, 112]} gy={540} />
      <g transform="translate(830,430) scale(1.75)">
        <IckbarrHead f={12} state="ceiling" angle="front" talk />
      </g>
      {[[100, 745, 0.75, -14], [320, 765, 0.8, 10]].map((h, i) => (
        <Reach key={i} x={h[0]} y={h[1]} s={h[2]} rot={h[3]} />
      ))}
      <FullMan look={NOAH} view="back" x={450} y={716} s={0.095} f={4} />
      <Snow f={15} n={24} op={0.45} />
    </svg>
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 66% 52%, rgba(0,0,0,0) 32%, rgba(0,0,0,0.62) 100%)' }} />
    <div style={{ position: 'absolute', left: 42, top: 52, width: 640 }}>
      <Title a="BUTTON" b="EYES" sa={112} sb={128} align="left" />
    </div>
  </AbsoluteFill>
);

export const ThumbC: React.FC = () => (
  <AbsoluteFill style={{ background: '#000' }}>
    <svg width={1280} height={720} viewBox="0 0 1280 720" style={{ position: 'absolute' }}>
      <Defs />
      <HorrorBack W={1280} H={720} moon={[640, 320, 165]} gy={530} />
      <Ickbarr x={980} y={560} s={0.28} f={10} state="awakened" angle="three" />
      <Glow x={380} y={480} r={340} c="#ff4c3b" op={0.42} />
      <TeethJar x={380} y={640} s={1.45} blood />
      <FullMan look={NOAH} view="back" x={690} y={716} s={0.1} f={4} />
      {[[90, 750, 0.68, -10], [1160, 745, 0.72, 12]].map((h, i) => (
        <Reach key={i} x={h[0]} y={h[1]} s={h[2]} rot={h[3]} />
      ))}
      <Snow f={5} n={30} op={0.5} />
    </svg>
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 52%, rgba(0,0,0,0) 38%, rgba(0,0,0,0.58) 100%)' }} />
    <div style={{ position: 'absolute', left: 40, right: 40, top: 28 }}>
      <Title a="HE NEEDS" b="YOUR TEETH" sa={92} sb={104} align="center" />
    </div>
  </AbsoluteFill>
);

const ReelCover: React.FC<{ top: string; sub: string; state?: 'toy' | 'dream' | 'awakened' | 'ceiling' }> = ({
  top, sub, state = 'awakened',
}) => (
  <AbsoluteFill style={{ background: '#000' }}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <Defs />
      <HorrorBack W={1080} H={1920} moon={[840, 540, 195]} gy={1340} />
      <g transform="translate(540,940) scale(1.42)">
        <IckbarrHead f={8} state={state} angle="three" talk={state !== 'toy'} />
      </g>
      {[[80, 1900, 1.1, -14], [250, 1930, 1.3, 8], [420, 1960, 1.1, -6], [660, 1950, 1.2, 10], [840, 1925, 1.3, -10], [1000, 1900, 1.1, 14]].map((h, i) => (
        <Reach key={i} x={h[0]} y={h[1]} s={h[2]} rot={h[3]} />
      ))}
      <FullMan look={NOAH} view="back" x={540} y={1850} s={0.17} f={4} />
      <Snow f={9} n={40} op={0.5} />
      <rect x={-60} y={-60} width={1200} height={2040} fill="url(#darkv)" opacity={0.2} />
    </svg>
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 44%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.58) 100%)' }} />
    <div style={{ position: 'absolute', left: 30, right: 30, top: 84 }}>
      <Title a={top} b={sub} sa={146} sb={140} align="center" />
    </div>
  </AbsoluteFill>
);

export const ThumbR: React.FC = () => <ReelCover top="ICKBARR" sub="PART 1" state="toy" />;
export const ThumbR1: React.FC = () => <ReelCover top="ICKBARR" sub="PART 1" state="toy" />;
export const ThumbR2: React.FC = () => <ReelCover top="ICKBARR" sub="PART 2" state="dream" />;
export const ThumbR3: React.FC = () => <ReelCover top="ICKBARR" sub="PART 3" state="awakened" />;
export const ThumbR4: React.FC = () => <ReelCover top="ICKBARR" sub="PART 4" state="awakened" />;
export const ThumbR5: React.FC = () => <ReelCover top="ICKBARR" sub="FINALE" state="ceiling" />;
