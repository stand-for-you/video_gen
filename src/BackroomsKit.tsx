import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3, M, G, ss, sway, rng, noise1 } from './k3/core';
import { CamSpec, camAt, project } from './k3/Cam';
import { Mist, Flakes, Halo } from './k3/World';
import { P3 } from './k3/Person';
import { C3 } from './k3/Creature';
import { CAST3, CREAT3 } from './Cast3D';

// =============================================================================================================
//  KIT o: THE BACKROOMS (2008 Clinic + Endless Mono-Yellow Office Maze + 2019 CRT Terminal + Industrial Level 2)
//  Palette: tarnished olive-umber night, ochre fog, stale mono-yellow wallpaper, damp tan carpet, sickly
//  fluorescent glow, blue chairs, and ONE red accent (#d42922: EXIT box, clinic stamp, terminal LED).
// =============================================================================================================
export const KIT = {
  night: '#1b190d',
  fog: '#2c2714',
  wall: '#b9a354',
  wall2: '#96833e',
  carpet: '#73653b',
  carpetDark: '#544928',
  clinicWall: '#b5af9b',
  clinicTile: '#c7c5b8',
  warm: '#f6e28a',      // fluorescent light ivory-yellow (NOT orange firelight)
  cold: '#9ec4b0',      // cool ballast / CRT glow
  blue: '#2d5c8a',      // blue waiting chairs & lone blue plastic school chair
  pipe: '#525750',      // industrial Level 2 pipes / concrete
  red: '#d42922',       // THE ONE RED ACCENT
};

// ---- PERMANENT CAST SPREADS (Policy 1A: faces/bodies unchanged, only clothing adjusted for the story)
export const GARY: P3 = {
  ...CAST3.noah,
  name: 'Gary Johnston',
  top: 'jacket',
  topC: '#4c5c54',
  inner: '#cfc8b4',
  botC: '#333a42',
  shoeC: '#24201c',
  acc: [],
};

export const RECEPTIONIST: P3 = {
  ...CAST3.mira,
  name: 'Receptionist',
  top: 'cardigan',
  topC: '#4c5b69',
  inner: '#dcd7ca',
  botC: '#30343b',
  shoeC: '#201c18',
};

export const WANDERER: P3 = {
  ...CAST3.sam,
  name: 'Wanderer',
  top: 'hoodie',
  topC: '#585344',
  botC: '#38362e',
};

// ---- THE CREATURE (Policy 2D: built from the story's "not a normal human", heavy footsteps, gurgling snarl)
export const DENIZEN: C3 = {
  ...CREAT3.monster,
  id: 'denizen',
  name: 'THE SOMETHING',
  skin: '#c4bca2',
  height: 2.38,
  hunch: 0.44,
  armL: 1.32,
  fingerL: 1.28,
  legL: 1.15,
  thin: 0.88,
  eyes: 'black',
  mouth: 'teeth',
  teeth: 12,
  veins: true,
  veinC: '#4d4636',
  ribs: true,
  claws: '#3a3428',
  dress: 'ghost',
  ragC: '#26231b',
};

// ---- SHARED ARCHITECTURAL HELPERS (low-poly flat-shaded scenery; zero pure black)
// Fluorescent ceiling box: steady lit panel (no strobe/flashing, photosensitive safe!)
export const FluoroPanel: React.FC<{ at: V3; lit?: boolean; light?: number; dist?: number; rot?: number; w?: number; d?: number; t?: number }> = ({
  at, lit = true, light = 3.2, dist = 9, rot = 0, w = 1.4, d = 0.48, t = 0,
}) => {
  // ultra-gentle steady hum breath (+/-2%, never flashing)
  const k = lit ? 0.97 + 0.03 * Math.sin(t * 2.1 + at[0] + at[2]) : 0;
  return (
    <group position={at} rotation={[0, rot, 0]}>
      <mesh material={M('#5a5640')}><boxGeometry args={[w + 0.08, 0.06, d + 0.08]} /></mesh>
      <mesh position={[0, -0.02, 0]} material={lit ? G(KIT.warm, 1) : M('#3a3726')}><boxGeometry args={[w, 0.03, d]} /></mesh>
      {lit && light > 0 && <pointLight position={[0, -0.32, 0]} intensity={light * k} distance={dist} decay={1.5} color={KIT.warm} />}
      {lit && <Halo at={[0, -0.15, 0]} r={1.0} c={KIT.warm} o={0.11} t={t} />}
    </group>
  );
};

// Vertically-striped mono-yellow wallpaper wall with baseboard & subtle seam slats
export const YellowWall: React.FC<{ w: number; h?: number; at?: V3; rot?: number; seed?: number; c?: string; baseC?: string }> = ({
  w, h = 2.85, at = [0, 0, 0], rot = 0, seed = 2, c = KIT.wall, baseC = '#5d532b',
}) => {
  const q = rng(seed);
  const strips = Math.max(2, Math.round(w / 0.45));
  return (
    <group position={at} rotation={[0, rot, 0]}>
      <mesh position={[0, h / 2, 0]} material={M(c)}><boxGeometry args={[w, h, 0.12]} /></mesh>
      {Array.from({ length: strips }, (_, i) => {
        const v = q();
        const x = -w / 2 + (i + 0.5) * (w / strips);
        return (
          <mesh key={i} position={[x, h / 2, 0.064]} material={M(v > 0.5 ? KIT.wall2 : '#aa964b')}>
            <boxGeometry args={[0.07, h - 0.16, 0.01]} />
          </mesh>
        );
      })}
      {/* top molding + baseboard */}
      <mesh position={[0, h - 0.05, 0.07]} material={M(baseC)}><boxGeometry args={[w, 0.1, 0.025]} /></mesh>
      <mesh position={[0, 0.07, 0.07]} material={M(baseC)}><boxGeometry args={[w, 0.14, 0.03]} /></mesh>
    </group>
  );
};

// Wall with a rectangular open doorway cutout (no door, classic Backrooms portal)
export const OpenPortalWall: React.FC<{ w: number; h?: number; pw?: number; ph?: number; px?: number; at?: V3; rot?: number; c?: string }> = ({
  w, h = 2.85, pw = 1.35, ph = 2.25, px = 0, at = [0, 0, 0], rot = 0, c = KIT.wall,
}) => {
  const leftW = Math.max(0.2, (w / 2 + px) - pw / 2);
  const rightW = Math.max(0.2, (w / 2 - px) - pw / 2);
  const topH = Math.max(0.2, h - ph);
  return (
    <group position={at} rotation={[0, rot, 0]}>
      <YellowWall w={leftW} h={h} at={[-w / 2 + leftW / 2, 0, 0]} c={c} seed={3} />
      <YellowWall w={rightW} h={h} at={[w / 2 - rightW / 2, 0, 0]} c={c} seed={7} />
      <mesh position={[px, ph + topH / 2, 0]} material={M(c)}><boxGeometry args={[pw, topH, 0.12]} /></mesh>
      {/* door trim casing */}
      <mesh position={[px - pw / 2 + 0.03, ph / 2, 0]} material={M('#6c5e31')}><boxGeometry args={[0.07, ph, 0.16]} /></mesh>
      <mesh position={[px + pw / 2 - 0.03, ph / 2, 0]} material={M('#6c5e31')}><boxGeometry args={[0.07, ph, 0.16]} /></mesh>
      <mesh position={[px, ph - 0.03, 0]} material={M('#6c5e31')}><boxGeometry args={[pw + 0.06, 0.07, 0.16]} /></mesh>
    </group>
  );
};

// Damp stained tan office carpet floor whose top sits right at y = 0
export const CarpetFloor: React.FC<{ w: number; d: number; c?: string; stain?: boolean; seed?: number }> = ({
  w, d, c = KIT.carpet, stain = true, seed = 5,
}) => {
  const q = rng(seed);
  const patches = useMemo(() => Array.from({ length: 10 }, () => [
    (q() - 0.5) * (w * 0.72),
    (q() - 0.5) * (d * 0.72),
    0.7 + q() * 1.4,
    0.6 + q() * 1.2,
  ]), [w, d, seed]);
  return (
    <group>
      <mesh position={[0, -0.025, 0]} material={M(c)}><boxGeometry args={[w, 0.05, d]} /></mesh>
      {stain && patches.map(([x, z, pw, pd], i) => (
        <mesh key={i} position={[x, 0.002, z]} rotation={[-Math.PI / 2, 0, 0]} material={M(i % 2 ? KIT.carpetDark : '#635632')}>
          <planeGeometry args={[pw, pd]} />
        </mesh>
      ))}
    </group>
  );
};

// Solitary blue plastic school chair (key Backrooms story object!)
export const BlueSchoolChair: React.FC<{ at?: V3; rot?: number }> = ({ at = [0, 0, 0], rot = 0 }) => (
  <group position={at} rotation={[0, rot, 0]}>
    {/* chrome tubular legs */}
    {[[-0.19, -0.18], [0.19, -0.18], [-0.19, 0.18], [0.19, 0.18]].map(([lx, lz], i) => (
      <mesh key={i} position={[lx, 0.22, lz]} material={M('#7e8488', { m: 0.7, r: 0.4 })}><cylinderGeometry args={[0.014, 0.014, 0.44, 6]} /></mesh>
    ))}
    {/* molded blue plastic seat + backrest */}
    <mesh position={[0, 0.44, 0.01]} material={M(KIT.blue, { r: 0.45 })}><boxGeometry args={[0.44, 0.045, 0.42]} /></mesh>
    <mesh position={[0, 0.72, -0.19]} rotation={[-0.08, 0, 0]} material={M(KIT.blue, { r: 0.45 })}><boxGeometry args={[0.42, 0.34, 0.04]} /></mesh>
    {[[-0.16, -0.19], [0.16, -0.19]].map(([bx, bz], i) => (
      <mesh key={i} position={[bx, 0.54, bz]} material={M('#7e8488', { m: 0.7, r: 0.4 })}><cylinderGeometry args={[0.012, 0.012, 0.24, 6]} /></mesh>
    ))}
  </group>
);

// Cushioned clinic waiting chair
export const ClinicChair: React.FC<{ at?: V3; rot?: number; c?: string }> = ({ at = [0, 0, 0], rot = 0, c = '#35608a' }) => (
  <group position={at} rotation={[0, rot, 0]}>
    {[[-0.23, -0.2], [0.23, -0.2], [-0.23, 0.2], [0.23, 0.2]].map(([lx, lz], i) => (
      <mesh key={i} position={[lx, 0.22, lz]} material={M('#32363c', { m: 0.5 })}><boxGeometry args={[0.04, 0.44, 0.04]} /></mesh>
    ))}
    <mesh position={[0, 0.46, 0.02]} material={M(c)}><boxGeometry args={[0.54, 0.09, 0.5]} /></mesh>
    <mesh position={[0, 0.74, -0.22]} material={M(c)}><boxGeometry args={[0.54, 0.46, 0.09]} /></mesh>
    {[-0.26, 0.26].map((ax, i) => <mesh key={i} position={[ax, 0.6, 0]} material={M('#2a2d32')}><boxGeometry args={[0.05, 0.04, 0.46]} /></mesh>)}
  </group>
);

// Dead red EXIT sign (the one red accent inside the maze)
export const ExitBox: React.FC<{ at: V3; rot?: number; dim?: boolean }> = ({ at, rot = 0, dim = true }) => (
  <group position={at} rotation={[0, rot, 0]}>
    <mesh material={M('#323026')}><boxGeometry args={[0.56, 0.22, 0.09]} /></mesh>
    <mesh position={[0, 0, 0.048]} material={dim ? G('#8a1e1a', 1) : G(KIT.red, 1)}><boxGeometry args={[0.48, 0.14, 0.01]} /></mesh>
    <pointLight position={[0, 0, 0.25]} intensity={dim ? 0.4 : 1.3} distance={2.5} color={KIT.red} />
  </group>
);

// =============================================================================================================
//  PLACE 1: JOHNSON COUNTY COMMUNITY HEALTH CLINIC (2008 waiting room + reception + TV + back drywall)
// =============================================================================================================
export const ClinicWaiting: React.FC<{ t: number; softWall?: number; tvSlide?: number; leanWall?: boolean }> = ({ t, softWall = 0, tvSlide = 0, leanWall = false }) => {
  const slideIdx = Math.floor(tvSlide + t * 0.4) % 2;
  return (
    <group>
      {/* white tile floor (top at y = 0) */}
      <mesh position={[0, -0.025, 0]} material={M(KIT.clinicTile)}><boxGeometry args={[8.4, 0.05, 7.6]} /></mesh>
      {Array.from({ length: 12 }, (_, i) => (
        <mesh key={'tx' + i} position={[-3.8 + i * 0.7, 0.002, 0]} material={M('#9e9d92')}><boxGeometry args={[0.015, 0.004, 7.5]} /></mesh>
      ))}
      {Array.from({ length: 10 }, (_, i) => (
        <mesh key={'tz' + i} position={[0, 0.002, -3.2 + i * 0.7]} material={M('#9e9d92')}><boxGeometry args={[8.3, 0.004, 0.015]} /></mesh>
      ))}
      {/* muted beige walls */}
      <mesh position={[0, 1.45, -3.4]} material={M(KIT.clinicWall)}><boxGeometry args={[8.4, 2.9, 0.14]} /></mesh>
      <mesh position={[-4.1, 1.45, 0]} material={M('#a6a08d')}><boxGeometry args={[0.14, 2.9, 7.4]} /></mesh>
      <mesh position={[4.1, 1.45, 0]} material={M('#a6a08d')}><boxGeometry args={[0.14, 2.9, 7.4]} /></mesh>
      {/* ceiling & fluorescent panels */}
      <mesh position={[0, 2.9, 0]} rotation={[Math.PI / 2, 0, 0]} material={M('#c8c6ba')}><planeGeometry args={[8.4, 7.6]} /></mesh>
      <FluoroPanel at={[-1.6, 2.86, -1.2]} t={t} light={2.6} />
      <FluoroPanel at={[1.8, 2.86, -1.0]} t={t + 1.2} light={2.6} />
      <FluoroPanel at={[0, 2.86, 1.6]} t={t + 2.4} light={2.2} />
      {/* corner flatscreen TV playing clinic PowerPoint slideshow */}
      <group position={[-3.3, 2.15, -3.28]} rotation={[0, 0.35, 0]}>
        <mesh material={M('#222428')}><boxGeometry args={[0.96, 0.62, 0.06]} /></mesh>
        <mesh position={[0, 0, 0.036]} material={G(slideIdx ? '#92b6c2' : '#d2c99e')}><boxGeometry args={[0.86, 0.52, 0.01]} /></mesh>
        <mesh position={[-0.18, 0.08, 0.044]} material={M('#2d5c8a')}><boxGeometry args={[0.38, 0.08, 0.01]} /></mesh>
        <mesh position={[0.12, -0.08, 0.044]} material={M(KIT.red)}><boxGeometry args={[0.42, 0.05, 0.01]} /></mesh>
        <pointLight position={[0, 0, 0.6]} intensity={0.7} distance={3} color={KIT.cold} />
      </group>
      {/* reception counter on the right with Windows XP PC + sign-in clipboard */}
      <group position={[1.95, 0, -1.8]}>
        <mesh position={[0, 0.56, 0]} material={M('#7e7869')}><boxGeometry args={[2.5, 1.12, 0.85]} /></mesh>
        <mesh position={[0, 1.13, 0.04]} material={M('#cfc9ba')}><boxGeometry args={[2.6, 0.05, 0.96]} /></mesh>
        {/* bulky 2008 Windows XP monitor + PC tower + keyboard */}
        <group position={[-0.68, 1.16, -0.06]}>
          <mesh position={[0, 0.04, 0]} material={M('#303338')}><boxGeometry args={[0.24, 0.08, 0.22]} /></mesh>
          <mesh position={[0, 0.27, 0]} material={M('#2d3036')}><boxGeometry args={[0.48, 0.38, 0.14]} /></mesh>
          <mesh position={[0, 0.27, 0.072]} material={G('#6ca2d4')}><boxGeometry args={[0.42, 0.32, 0.01]} /></mesh>
          <mesh position={[0, 0.16, 0.078]} material={G('#4a8a4e')}><boxGeometry args={[0.42, 0.05, 0.01]} /></mesh>
          <mesh position={[0.42, 0.2, -0.05]} material={M('#2a2d33')}><boxGeometry args={[0.18, 0.4, 0.38]} /></mesh>
          <mesh position={[0.42, 0.32, 0.145]} material={G(KIT.red)}><boxGeometry args={[0.025, 0.025, 0.01]} /></mesh>
          <mesh position={[0, 0.02, 0.24]} material={M('#323438')}><boxGeometry args={[0.38, 0.025, 0.14]} /></mesh>
        </group>
        {/* sign-in sheet + red clinic stamp */}
        <group position={[0.68, 1.17, 0.24]}>
          <mesh material={M('#5a4836')}><boxGeometry args={[0.26, 0.02, 0.34]} /></mesh>
          <mesh position={[0, 0.014, 0]} material={M('#ebe5d3')}><boxGeometry args={[0.22, 0.01, 0.29]} /></mesh>
          <mesh position={[0.05, 0.022, -0.08]} material={M(KIT.red)}><boxGeometry args={[0.07, 0.01, 0.04]} /></mesh>
        </group>
        {/* receptionist blueish-gray office chair behind desk */}
        <ClinicChair at={[0.32, 0.1, -0.68]} rot={0} c="#4f5f70" />
      </group>
      {/* waiting area on the left: blue cushioned chairs + clear noclip drywall section at x = -0.35 */}
      <ClinicChair at={[-2.95, 0, -2.95]} rot={0} c={KIT.blue} />
      <ClinicChair at={[-2.2, 0, -2.95]} rot={0} c={KIT.blue} />
      <ClinicChair at={[-1.45, 0, -2.95]} rot={0} c={KIT.blue} />
      {/* small magazine table + colorful wooden kids toys */}
      <group position={[-3.15, 0, -1.55]}>
        <mesh position={[0, 0.44, 0]} material={M('#6c5c46')}><boxGeometry args={[0.72, 0.05, 0.56]} /></mesh>
        {[[-0.3, -0.22], [0.3, -0.22], [-0.3, 0.22], [0.3, 0.22]].map(([lx, lz], i) => (
          <mesh key={i} position={[lx, 0.22, lz]} material={M('#4a3f31')}><boxGeometry args={[0.05, 0.44, 0.05]} /></mesh>
        ))}
        <mesh position={[-0.1, 0.48, 0.05]} rotation={[0, 0.25, 0]} material={M('#d6ceb8')}><boxGeometry args={[0.22, 0.02, 0.28]} /></mesh>
        <mesh position={[0.14, 0.48, -0.06]} rotation={[0, -0.4, 0]} material={M('#4a7294')}><boxGeometry args={[0.2, 0.02, 0.26]} /></mesh>
        {/* children's blocks */}
        <mesh position={[0.16, 0.51, 0.14]} material={M('#d49e3a')}><boxGeometry args={[0.08, 0.08, 0.08]} /></mesh>
        <mesh position={[0.05, 0.51, 0.18]} material={M(KIT.blue)}><boxGeometry args={[0.07, 0.07, 0.07]} /></mesh>
      </group>
      {/* subtle noclip ripple halo on the clear drywall section when Gary clips through */}
      {softWall > 0 && !leanWall && (
        <group position={[-0.35, 1.05, -3.3]}>
          <mesh material={G('#242010', 0.85 * softWall)}><planeGeometry args={[1.05, 1.7]} /></mesh>
          <Halo at={[0, 0, 0.1]} r={0.95} c={KIT.warm} o={0.28 * softWall} t={t} />
        </group>
      )}
      {leanWall && (
        <group position={[-2.2, 1.18, -3.32]}>
          <mesh material={G('#1f1a0d', 0.9)}><circleGeometry args={[0.36, 18]} /></mesh>
          <Halo at={[0, 0, 0.08]} r={0.55} c={KIT.warm} o={0.32} t={t} />
        </group>
      )}
    </group>
  );
};

// =============================================================================================================
//  PLACE 2: YELLOW MAZE (One-point off-center Backrooms corridors with 3 depths + blue chair + dead EXIT)
// =============================================================================================================
export const YellowMaze: React.FC<{ t: number; chair?: boolean; exit?: boolean; shadowEnd?: boolean; seed?: number }> = ({
  t, chair = true, exit = false, shadowEnd = false, seed = 11,
}) => (
  <group>
    <CarpetFloor w={8.8} d={20} seed={seed} />
    {/* ceiling grid */}
    <mesh position={[0, 2.86, -4]} rotation={[Math.PI / 2, 0, 0]} material={M('#8f8452')}><planeGeometry args={[8.8, 20]} /></mesh>
    <FluoroPanel at={[-0.2, 2.83, 1.6]} t={t} light={2.9} dist={8} />
    <FluoroPanel at={[0.2, 2.83, -3.2]} t={t + 1.4} lit={false} light={0} />
    <FluoroPanel at={[-0.1, 2.83, -7.8]} t={t + 2.3} light={2.6} dist={9} />
    <FluoroPanel at={[0.0, 2.83, -12.2]} t={t + 3.1} lit={!shadowEnd} light={shadowEnd ? 0 : 2.1} dist={8} />
    {/* main side corridor walls */}
    <YellowWall w={20} at={[-2.2, 0, -4]} rot={Math.PI / 2} seed={seed + 1} />
    <YellowWall w={20} at={[2.6, 0, -4]} rot={-Math.PI / 2} seed={seed + 2} />
    {/* THREE DEPTH LAYERS (techniques.md):
        1. Foreground anchor portal at z = +2.3
        2. Mid partition portal at z = -3.8
        3. Deep far corner partition at z = -10.4 + dead end wall at z = -14 */}
    <OpenPortalWall w={4.8} px={0.45} pw={1.55} ph={2.28} at={[0.2, 0, 2.3]} />
    <OpenPortalWall w={4.8} px={-0.35} pw={1.6} ph={2.28} at={[0.2, 0, -3.8]} />
    <OpenPortalWall w={4.8} px={0.25} pw={1.5} ph={2.28} at={[0.2, 0, -9.8]} />
    <YellowWall w={4.8} at={[0.2, 0, -14.0]} seed={seed + 5} />
    {/* optional dead EXIT sign on the far wall or mid beam */}
    {exit && <ExitBox at={[0.25, 2.52, -3.72]} dim />}
    {/* solitary blue plastic school chair */}
    {chair && <BlueSchoolChair at={[-0.75, 0, -0.8]} rot={0.45} />}
    {/* subtle stale air haze */}
    <Mist t={t} n={4} area={[-2, 2, -12, 2]} y={0.35} o={0.07} c="#7a6d38" size={4.5} />
  </group>
);

// =============================================================================================================
//  PLACE 3: BACKROOMS JUNCTION (9.0 x 9.0 m room for MonsterIntro standoff + circling blue chair loop)
// =============================================================================================================
export const BackroomsJunction: React.FC<{ t: number; chair?: boolean; dim?: boolean }> = ({ t, chair = true, dim = false }) => (
  <group>
    <CarpetFloor w={9.4} d={9.4} seed={21} />
    <mesh position={[0, 2.86, 0]} rotation={[Math.PI / 2, 0, 0]} material={M('#8a804f')}><planeGeometry args={[9.4, 9.4]} /></mesh>
    {/* ceiling light panels — dimmer during dark/wrong beats so MonsterIntro's CreatureLight pops */}
    <FluoroPanel at={[-2.0, 2.83, -1.8]} t={t} light={dim ? 1.0 : 2.6} dist={10} />
    <FluoroPanel at={[2.0, 2.83, -1.8]} t={t + 1.1} lit={!dim} light={dim ? 0 : 2.2} dist={9} />
    <FluoroPanel at={[0.0, 2.83, 1.8]} t={t + 2.2} light={dim ? 0.9 : 2.2} dist={9} />
    {/* 3 surrounding walls with wide open archways into dark outer recesses */}
    <OpenPortalWall w={9.4} px={-0.6} pw={2.2} ph={2.3} at={[0, 0, -4.5]} />
    <OpenPortalWall w={9.4} px={0.4} pw={2.0} ph={2.3} at={[-4.5, 0, 0]} rot={Math.PI / 2} />
    <OpenPortalWall w={9.4} px={-0.5} pw={2.0} ph={2.3} at={[4.5, 0, 0]} rot={-Math.PI / 2} />
    {/* shadowy backing alcoves behind the portals so the viewer sees endless depth beyond */}
    <YellowWall w={5} at={[-0.6, 0, -7.2]} c={KIT.wall2} seed={31} />
    <YellowWall w={5} at={[-7.2, 0, 0.4]} rot={Math.PI / 2} c={KIT.wall2} seed={32} />
    <YellowWall w={5} at={[7.2, 0, -0.5]} rot={-Math.PI / 2} c={KIT.wall2} seed={33} />
    {/* corner divider pillar for hiding/peeking */}
    <mesh position={[2.3, 1.43, -2.5]} material={M(KIT.wall2)}><boxGeometry args={[0.46, 2.86, 0.46]} /></mesh>
    <ExitBox at={[-0.6, 2.56, -4.42]} dim />
    {chair && <BlueSchoolChair at={[-1.4, 0, 0.6]} rot={0.62} />}
    <Mist t={t} n={5} area={[-3.5, 3.5, -3.5, 3.5]} y={0.3} o={0.07} c="#6d6232" size={5} />
  </group>
);

// =============================================================================================================
//  PLACE 4: 2018/2019 CRT TERMINAL DESK (4chan /x/ origin, wireframe noclip visualizer, no famous photo!)
// =============================================================================================================
export const TerminalDesk: React.FC<{ t: number; mode?: 'board' | 'noclip' | 'camp' }> = ({ t, mode = 'board' }) => {
  const pulse = 0.85 + 0.15 * Math.sin(t * 2.2);
  return (
    <group>
      <mesh position={[0, -0.025, 0]} material={M('#454135')}><boxGeometry args={[7, 0.05, 6]} /></mesh>
      <mesh position={[0, 1.4, -2.4]} material={M('#5b5646')}><boxGeometry args={[7, 2.9, 0.14]} /></mesh>
      <mesh position={[-3.4, 1.4, 0]} material={M('#4f4b3c')}><boxGeometry args={[0.14, 2.9, 6]} /></mesh>
      <mesh position={[3.4, 1.4, 0]} material={M('#4f4b3c')}><boxGeometry args={[0.14, 2.9, 6]} /></mesh>
      {/* pinned notes board + office wall shelf so background is rich and readable */}
      <group position={[-1.3, 1.65, -2.3]}>
        <mesh material={M('#7d6c4d')}><boxGeometry args={[1.05, 0.72, 0.04]} /></mesh>
        <mesh position={[-0.22, 0.1, 0.03]} material={M('#e4d79b')}><boxGeometry args={[0.24, 0.28, 0.01]} /></mesh>
        <mesh position={[0.18, -0.08, 0.03]} material={M('#cfd4d8')}><boxGeometry args={[0.28, 0.24, 0.01]} /></mesh>
        <mesh position={[0.22, 0.16, 0.035]} material={M(KIT.red)}><boxGeometry args={[0.06, 0.06, 0.01]} /></mesh>
      </group>
      <group position={[1.35, 1.72, -2.2]}>
        <mesh material={M('#4e4332')}><boxGeometry args={[1.1, 0.05, 0.34]} /></mesh>
        {[-0.35, -0.1, 0.15, 0.38].map((bx, i) => (
          <mesh key={i} position={[bx, 0.17, 0]} material={M(i === 2 ? KIT.wall2 : '#61665e')}><boxGeometry args={[0.1, 0.28, 0.22]} /></mesh>
        ))}
      </group>
      {/* soft overhead room fill light */}
      <pointLight position={[0, 2.5, 0.4]} intensity={2.2} distance={8} decay={1.4} color="#a9b5a6" />
      {/* desk */}
      <mesh position={[0, 0.74, -0.8]} material={M('#594c38')}><boxGeometry args={[2.2, 0.06, 1.0]} /></mesh>
      {[[-0.95, -1.2], [0.95, -1.2], [-0.95, -0.4], [0.95, -0.4]].map(([lx, lz], i) => (
        <mesh key={i} position={[lx, 0.37, lz]} material={M('#383024')}><boxGeometry args={[0.07, 0.74, 0.07]} /></mesh>
      ))}
      {/* glowing monitor showing original board/noclip schematic (never any copied photograph) */}
      <group position={[0, 1.08, -0.95]}>
        <mesh material={M('#252629')}><boxGeometry args={[0.92, 0.64, 0.36]} /></mesh>
        <mesh position={[0, 0.02, 0.185]} material={G(mode === 'noclip' ? '#1e352d' : '#2a2717')}><boxGeometry args={[0.8, 0.5, 0.01]} /></mesh>
        {/* abstract schematic lines on monitor */}
        {mode === 'noclip' ? (
          <>
            {[-0.22, 0, 0.22].map((x, i) => <mesh key={i} position={[x, 0.02, 0.194]} material={G('#6ee3a8')}><boxGeometry args={[0.015, 0.38, 0.006]} /></mesh>)}
            <mesh position={[0, 0.02, 0.195]} material={G(KIT.red)}><boxGeometry args={[0.18, 0.18, 0.008]} /></mesh>
          </>
        ) : mode === 'camp' ? (
          [-0.22, 0, 0.22].map((x, i) => <mesh key={i} position={[x, 0.02, 0.194]} material={G(i === 1 ? KIT.warm : i === 2 ? KIT.red : KIT.cold)}><boxGeometry args={[0.16, 0.34, 0.008]} /></mesh>)
        ) : (
          <>
            <mesh position={[-0.18, 0.06, 0.194]} material={G('#b8a355')}><boxGeometry args={[0.26, 0.24, 0.008]} /></mesh>
            <mesh position={[0.16, 0.12, 0.194]} material={G(KIT.warm)}><boxGeometry args={[0.28, 0.04, 0.008]} /></mesh>
            <mesh position={[0.16, 0.03, 0.194]} material={G('#9ec4b0')}><boxGeometry args={[0.28, 0.04, 0.008]} /></mesh>
            <mesh position={[0.16, -0.06, 0.194]} material={G(KIT.red)}><boxGeometry args={[0.24, 0.04, 0.008]} /></mesh>
          </>
        )}
        <pointLight position={[0, 0.05, 0.7]} intensity={2.2 * pulse} distance={4.5} color={mode === 'noclip' ? KIT.cold : KIT.warm} />
      </group>
      {/* keyboard + coffee mug + desk binders + red power LED */}
      <mesh position={[0, 0.785, -0.58]} material={M('#2d2e32')}><boxGeometry args={[0.52, 0.025, 0.18]} /></mesh>
      <mesh position={[0.72, 0.85, -0.82]} material={M('#3d382c')}><boxGeometry args={[0.22, 0.22, 0.3]} /></mesh>
      <mesh position={[0.72, 0.85, -0.665]} material={G(KIT.red)}><boxGeometry args={[0.03, 0.03, 0.01]} /></mesh>
      <mesh position={[-0.68, 0.83, -0.68]} material={M('#a8a088')}><cylinderGeometry args={[0.05, 0.045, 0.11, 8]} /></mesh>
      {/* warm desk lamp */}
      <group position={[-0.78, 0.77, -1.05]}>
        <mesh position={[0, 0.18, 0]} material={M('#4c483b')}><cylinderGeometry args={[0.02, 0.025, 0.36, 6]} /></mesh>
        <mesh position={[0.08, 0.36, 0.06]} rotation={[0.4, 0, -0.3]} material={M('#6e664d')}><coneGeometry args={[0.11, 0.16, 8]} /></mesh>
        <pointLight position={[0.12, 0.28, 0.12]} intensity={2.0} distance={4} color={KIT.warm} />
      </group>
    </group>
  );
};

// =============================================================================================================
//  PLACE 5: INDUSTRIAL LEVEL 2 CORRIDOR (Pipes, concrete, chained grille, red gauge — Three-Level & Purgatory)
// =============================================================================================================
export const IndustrialLevel: React.FC<{ t: number }> = ({ t }) => (
  <group>
    <mesh position={[0, -0.025, -4]} material={M('#51544d')}><boxGeometry args={[5.4, 0.05, 18]} /></mesh>
    <mesh position={[-2.1, 1.45, -4]} material={M('#61645c')}><boxGeometry args={[0.16, 2.9, 18]} /></mesh>
    <mesh position={[2.1, 1.45, -4]} material={M('#61645c')}><boxGeometry args={[0.16, 2.9, 18]} /></mesh>
    <mesh position={[0, 2.9, -4]} material={M('#454741')}><boxGeometry args={[5.4, 0.14, 18]} /></mesh>
    <mesh position={[0, 1.45, -12.6]} material={M('#4b4e47')}><boxGeometry args={[4.4, 2.9, 0.16]} /></mesh>
    {/* overhead + side steel pipes */}
    {[-1.7, -1.35, 1.45].map((x, i) => (
      <mesh key={i} position={[x, 2.45 - i * 0.15, -4]} rotation={[Math.PI / 2, 0, 0]} material={M('#6b7068', { m: 0.4, r: 0.5 })}>
        <cylinderGeometry args={[0.11, 0.11, 17, 8]} />
      </mesh>
    ))}
    {/* vertical pipe ribs + red valve wheel */}
    {[-1, -5, -9].map((z, i) => (
      <group key={i} position={[-1.92, 1.4, z]}>
        <mesh material={M('#70746b')}><cylinderGeometry args={[0.08, 0.08, 2.8, 8]} /></mesh>
        {i === 1 && <mesh position={[0.14, 0.2, 0]} rotation={[0, Math.PI / 2, 0]} material={M(KIT.red)}><torusGeometry args={[0.16, 0.025, 6, 14]} /></mesh>}
      </group>
    ))}
    {/* sodium bulkhead lights */}
    {[1.2, -3.2, -7.8].map((z, i) => (
      <group key={i} position={[0, 2.75, z]}>
        <mesh material={G('#f5d48a')}><boxGeometry args={[0.68, 0.08, 0.22]} /></mesh>
        <pointLight position={[0, -0.35, 0]} intensity={2.8} distance={9} color="#f5d48a" />
      </group>
    ))}
    <Mist t={t} n={5} area={[-1.6, 1.6, -11, 2]} y={0.45} o={0.09} c="#56594f" size={4.2} />
    <Flakes t={t} n={80} kind="dust" box={[-2, 2, 0.2, 2.7, -10, 2]} />
  </group>
);

export type TagItem = { at: V3; text: string; side?: 1 | -1; at2?: number; red?: boolean };
export const OverlayTags: React.FC<{ cam: CamSpec; W: number; H: number; t: number; len: number; vert?: boolean; items: TagItem[] }> = ({
  cam, W, H, t, len, vert = false, items,
}) => {
  if (!items.length) return null;
  const cs = camAt(cam, t, len);
  const maxY = vert ? H * 0.68 : H * 0.86;
  return (
    <svg width={W} height={H} style={{ position: 'absolute', left: 0, top: 0, pointerEvents: 'none' }}>
      {items.slice(0, 3).map((g, i) => {
        const [x, y, front] = project(cs, W, H, g.at);
        if (!front) return null;
        const k = Math.max(0, Math.min(1, (t - (g.at2 ?? 0.2)) / 0.45));
        if (k <= 0.01) return null;
        const side = g.side ?? (x > W * 0.5 ? -1 : 1);
        const fs = (vert ? 0.021 : 0.025) * H;
        const w = g.text.length * fs * 0.58 + fs * 0.95;
        const h = fs * 1.7;
        const lx = Math.max(W * 0.06, Math.min(W * 0.94, x + side * W * (vert ? 0.16 : 0.12)));
        const ly = Math.max(H * 0.08, Math.min(maxY - h, y - H * 0.09));
        const bx = side > 0 ? Math.min(W * 0.94 - w, lx) : Math.max(W * 0.06, lx - w);
        return (
          <g key={i} opacity={k}>
            <path d={`M${x},${y} L${bx + (side > 0 ? 0 : w)},${ly + h / 2}`} stroke="#f3ebd0" strokeWidth={2.2} opacity={0.82} strokeDasharray={`${240 * k} 400`} />
            <circle cx={x} cy={y} r={4.5} fill={KIT.red} />
            <rect x={bx} y={ly} width={w * k} height={h} rx={4} fill="#14130b" opacity={0.86} />
            <rect x={bx} y={ly} width={w * k} height={h} rx={4} fill="none" stroke={g.red ? KIT.red : KIT.wall} strokeWidth={1.6} opacity={0.85} />
            {k > 0.45 && (
              <text x={bx + fs * 0.46} y={ly + h * 0.69} fill="#f3ebd0" fontFamily="Lora, Georgia, serif" fontWeight={700} fontSize={fs} letterSpacing={1}>
                {g.text.toUpperCase()}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
};

export const _bk = { ss, sway, noise1 };
