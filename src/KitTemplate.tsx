import React from 'react';
import { Set3, SetP } from './Stage3';
import { CamSpec } from './k3/Cam';
import { V3, M, G, PAL, ss, sway } from './k3/core';
import { Night, Ground, Grass, Mist, Halo } from './k3/World';
import { Forest, Fence } from './k3/Nature';
import { Window, Door } from './k3/Build';
import { Room, Bed, Table, Chair, Shelf, Rug } from './k3/Interior';
import { Person, P3 } from './k3/Person';
import { C3 } from './k3/Creature';
import { MonsterIntro, introCam, IntroBeat, flashK } from './k3/Intro';
import { CAST3, CREAT3 } from './Cast3D';
// =============================================================================================================
//  STORY KIT TEMPLATE (engine v0.5, 3D). COPY THIS FILE to src/<Kit>.tsx and fill in every [FILL IN] below.
//  It is a skeleton, not a video: nothing here is from any story. It exists so every video is built the same way.
//
//  WHAT A KIT OWNS                               WHAT A KIT MUST NEVER TOUCH
//   - the palette (one base family + ONE red)     - src/k3/*       the fixed 3D engine
//   - the costume spreads of the cast             - src/Cast3D.ts  the permanent cast (except adding a new person)
//   - the story's own creature spec               - src/Stage3.tsx, src/Player3.tsx
//   - the places (rooms, outsides) of the story   - the shot table, the parts rule, the 20 cloud jobs
//
//  THE ORDER OF WORK: palette -> costumes -> creature -> places -> sets -> Lab3 plates -> LOOK at them -> fix.
// =============================================================================================================

// ---- 1. PALETTE [FILL IN]. One base colour family plus EXACTLY ONE red accent, and it must differ from the last three
// kits (see references/kits-used.md). The red is the only warm note: a ribbon, a sign, a clock, a light on a camera.
export const KIT = {
  night: '#121a20',   // the darkest tone in the picture (never pure black)
  fog: '#1b242a',     // fog colour: this is what makes night read as night instead of a black frame
  wall: '#8a8f8c',    // the main built surface
  wall2: '#6f7a78',   // its darker partner
  warm: '#ffa24a',    // the one warm light source (a lamp, a window, a porch light)
  cold: '#7fd3c4',    // the one cold light source (a screen, a fridge, moonlight bounce)
  red: '#ff3a2e',     // THE ONE RED ACCENT
};

// ---- 2. THE CAST IN THIS STORY [FILL IN]. Spread a permanent cast member and change ONLY the clothes, with a reason.
// The face, hair, height and body never change - that is policy 1A, and it is what makes the channel recognisable.
export const HERO: P3 = { ...CAST3.noah, name: '[FILL IN: the name this story calls him]', top: 'shirt', topC: '#3f5f68', inner: '#9fc0c6', botC: '#3b4450' };
// the same person dressed for a different part of the story (in bed, in hospital, in the rain)
export const HERO_ALT: P3 = { ...HERO, top: 'workshirt', topC: '#b9c2bd', inner: '#b9c2bd', botC: '#44505a' };
// a second person, cast from the permanent cast - do NOT invent a new face unless the cast truly has nobody who fits
export const SECOND: P3 = { ...CAST3.mira, name: '[FILL IN]' };

// ---- 3. THE CREATURE [FILL IN]. Policy 2D: it looks EXACTLY as the story describes it. Read the story again and set a
// field for every body detail it gives - height, how bent, how thin, arms, fingers, eyes, mouth, teeth, veins, ribs, dress.
// Start from the template monster so the proportions and the motion stay the channel's.
// NEVER copy a famous creature, mask, character or artwork: build the story's words, not the internet's picture.
export const THING: C3 = {
  ...CREAT3.monster,
  id: 'thing',
  name: '[FILL IN: what the story calls it]',
  height: 2.2,        // metres. Put a person beside it on a Lab3 plate and check the height reads.
  // [FILL IN] every other field the story describes, for example:
  // skin: '#6d7a71', hunch: 0.24, thin: 0.84, armL: 1.14, fingerL: 1.18,
  // eyes: 'black', mouth: 'none', teeth: 0, veins: false, ribs: false,
  // dress: 'living', hood: '#1c2028', tears: '#0b0d10', coatC: '#1d2028',
};

// ---- 4. THE PLACES [FILL IN]. One component per place, so a set is three lines and the place is drawn the same way
// every time it comes back. ROOM DETAIL LAW: at least 6 props, a motivated light, and a wall texture - never an empty box.
// Keep a room at least 6 x 6 m if the monster intro's wide beats are shot in it (see the standoff note in k3/Intro.tsx).
export const InsidePlace: React.FC<{ t: number; lamp?: number; door?: number }> = ({ t, lamp = 0, door = 0.2 }) => (
  <group>
    <Room w={6.4} d={6.0} h={2.8} wall="plank" wallC={KIT.wall} floorC="#6a5a48" t={t} window={{ x: -1.6, moon: true }} beams={false} />
    <Bed at={[-1.5, 0, 0.5]} t={t} c="#4a4a52" blanket={KIT.wall2} bump={1} w={1.25} />
    <Shelf at={[-3.0, 0, -0.8]} rot={Math.PI / 2} w={1.1} h={1.3} rows={2} seed={4} />
    <Table at={[1.6, 0, -1.2]} w={1.1} d={0.7} c="#6b5a44" />
    <Chair at={[1.6, 0, -0.4]} rot={Math.PI} c="#5a4c3a" />
    <Rug at={[0.4, 0, 1.6]} w={1.8} d={1.2} c="#3d4a4a" c2="#5a6a62" />
    <Door at={[-1.2, 0, 2.95]} open={door} lit={0.6} t={t} />
    {lamp > 0 && <>
      <mesh position={[1.6, 0.9, -1.2]} material={M('#d8cfbe')}><cylinderGeometry args={[0.12, 0.16, 0.2, 7]} /></mesh>
      <pointLight position={[1.6, 1.0, -1.2]} intensity={2.4 * lamp} distance={5} decay={1.7} color={KIT.warm} />
      <Halo at={[1.6, 0.98, -1.2]} r={0.5} c={KIT.warm} o={0.14 * lamp} t={t} />
    </>}
    <Mist t={t} n={3} area={[-2.5, 2.5, -2.5, 2.5]} y={0.25} o={0.05} c="#2a3238" size={5} />
  </group>
);
export const OutsidePlace: React.FC<{ t: number; porch?: number }> = ({ t, porch = 1 }) => (
  <group>
    <Ground flat={14} c="#20262a" />
    <group position={[0, 0, -3]}>
      <mesh position={[0, 1.5, 0]} material={M('#5a615e')}><boxGeometry args={[7, 3, 6]} /></mesh>
      <mesh position={[0, 3.3, 0]} rotation={[0, Math.PI / 4, 0]} material={M('#3f4644')}><coneGeometry args={[5.2, 1.3, 4]} /></mesh>
      <Door at={[0, 0, 3.02]} open={0} lit={0.5} t={t} />
      <Window at={[-2.1, 1.5, 3.02]} t={t} lit={0.5} w={0.9} h={0.8} light={1.1} />
      {porch > 0 && <>
        <mesh position={[0.7, 2.36, 3.3]} material={G(KIT.warm)}><boxGeometry args={[0.16, 0.1, 0.16]} /></mesh>
        <pointLight position={[0.7, 2.3, 3.4]} intensity={4 * porch} distance={9} decay={1.6} color={KIT.warm} />
        <Halo at={[0.7, 2.34, 3.3]} r={0.9} c={KIT.warm} o={0.16 * porch} t={t} />
      </>}
    </group>
    <Fence from={[-9, 0, 5.5]} to={[9, 0, 5.5]} n={18} h={1.2} c="#3e3a33" />
    <Forest t={t} n={14} area={[-16, 16, -16, -9]} />
    <Grass t={t} n={70} area={[-8, 8, 1, 5]} c="#2c3a30" />
    <Mist t={t} n={4} area={[-10, 10, -6, 6]} y={0.35} o={0.08} c="#28323a" size={9} />
  </group>
);

// =============================================================================================================
//  5. THE SETS. These two go in src/SetsL.tsx (and are drawn again, taller, in src/SetsR.tsx). They are here as the
//  WORKED EXAMPLE of the wiring. A set is a component plus its own cam(), and it reads its options from `v`.
// =============================================================================================================
// FRAMING: the scene table's fr= (wide | waist | bust | close | detail) scales how far the camera sits.
const FR: Record<string, number> = { wide: 1, waist: 0.62, bust: 0.42, close: 0.3, detail: 0.22 };
const d = (v: any, base: number) => base * (FR[v?.fr as string] ?? 1);

// ---- an ordinary set: the place, the people in it, and a moving camera
export const inside: Set3 = ({ t, v }: SetP) => (<>
  <Night t={t} indoor density={0.03} amb={0.6} moonI={0.8} rim={0.4} fill={0.35} disc={null} stars={false} fog={KIT.fog} />
  <InsidePlace t={t} lamp={v?.lamp ?? 0} door={v?.door ?? 0.2} />
  {v?.hero && <Person s={HERO} at={[0.6, 0, 1.0]} rot={-1.3} t={t} pose={v?.pose || 'idle'} expr={v?.expr || 'calm'} seed={3} tremble={v?.tremble} />}
  {v?.second && <Person s={SECOND} at={[-0.8, 0, -0.4]} rot={1.1} t={t} pose="idle" expr="calm" seed={8} />}
</>);
// EVERY set carries a camera, and the camera ALWAYS moves. `d(v, ...)` lets the scene table pull it in for a close shot.
inside.cam = (v): CamSpec => ({ p: [1.45, 1.25, d(v, 3.2) + 0.4], l: [0.1, 1.1, -0.5], fov: 44, move: v?.cm || 'push', amt: 0.5, dir: v?.dir ?? 1, breath: 1.0 });

// ---- THE MONSTER INTRO SET. The reveal is not invented per story: the scene table names the beat
// ('dark' -> 'wrong' -> 'loom' -> 'over' -> 'sockets' -> 'scale' -> 'lunge') and this one set plays it.
// Give MonsterIntro and introCam THE SAME at and rot, and the beat frames itself.
const INTRO_AT: V3 = [0.3, 0, -0.5];
const INTRO_ROT = 0.25;
export const reveal: Set3 = ({ t, len, v }: SetP) => {
  const beat: IntroBeat = v?.beat || 'loom';
  const hit = beat === 'lunge' ? flashK(t, len * 0.78, 0.9) : 0;   // one smooth white hit, never a strobe
  return (<>
    <Night t={t} indoor density={0.035} amb={0.5} moonI={0.9} rim={0.5} fill={0.3} disc={null} stars={false} fog={KIT.fog} />
    <InsidePlace t={t} lamp={0} door={0.1} />
    {v?.hero && <Person s={HERO_ALT} at={[-1.5, 0.62, 0.35]} rot={0} t={t} pose="sleep" expr="sleepy" seed={3} />}
    <MonsterIntro c={THING} beat={beat} t={t} len={len} at={INTRO_AT} rot={INTRO_ROT} />
    {hit > 0 && <pointLight position={[0.1, 1.3, 1.4]} intensity={14 * hit} distance={9} decay={1.2} color="#ffffff" />}
  </>);
};
reveal.cam = (v, t, len): CamSpec => introCam(v?.beat || 'loom', INTRO_AT, THING.height, INTRO_ROT);

// ---- 6. the map the player reads. In the real file this is src/SetsL.tsx's SETS, with every set of the story in it,
// and the long video's last entry is always the end screen.
export const SETS_EXAMPLE: Record<string, Set3> = { inside, reveal };
export const _kit = { ss, sway, PAL };
