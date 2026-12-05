import React from 'react';
import { M, G, V3, sway, rng } from './k3/core';
import { CamSpec, camAt, project } from './k3/Cam';
import { Ground, Mist, Halo } from './k3/World';
import { Forest } from './k3/Nature';
import { Window, Door } from './k3/Build';
import { Room, Bed, Table, Chair, Shelf, Rug } from './k3/Interior';
import { BloodPool } from './k3/Fx';
import { P3 } from './k3/Person';
import { C3 } from './k3/Creature';
import { CAST3, CREAT3 } from './Cast3D';

// =============================================================================================================
//  KIT p: EYELESS JACK (Late-2000s / Early-2010s Midnight Suburban Cobalt + Crimson Accent)
// =============================================================================================================
export const KIT = {
  night: '#0c121e',
  fog: '#151f30',
  wall: '#5c6b7e',
  wall2: '#435163',
  wood: '#4b3d33',
  maskBlue: '#24467e',
  warm: '#ffb366',
  cold: '#8ebae0',
  red: '#e02424',
};

// ---- 1. PERMANENT CAST SPREADS (faces, hair & heights untouched per policy 1A)
export const MITCH: P3 = {
  ...CAST3.noah,
  name: 'Mitch',
  top: 'jacket',
  topC: '#34475a',
  inner: '#b9c6d4',
  botC: '#29323e',
  acc: ['redThread'],
};
export const MITCH_BED: P3 = {
  ...MITCH,
  top: 'shift',
  topC: '#6c7c8e',
  botC: '#2c3340',
  acc: [],
};
export const EDWIN: P3 = {
  ...CAST3.tom,
  name: 'Edwin',
  top: 'cardigan',
  topC: '#4b5f52',
  inner: '#d0cbbd',
  botC: '#2e343e',
};
export const DOCTOR: P3 = {
  ...CAST3.elias,
  name: 'Doctor',
  top: 'coat',
  topC: '#cfd7df',
  inner: '#7a8a98',
  botC: '#323a44',
  acc: [],
};
export const MOM: P3 = {
  ...CAST3.rose,
  name: 'Mother',
};

// ---- 2. CREATURE SPEC (Policy 2D: black hoodie, featureless cobalt-blue mask, hollow empty sockets, dripping black tar)
export const JACK: C3 = {
  ...CREAT3.monster,
  id: 'eyeless-jack',
  name: 'Eyeless Jack',
  height: 1.98,
  hunch: 0.34,
  armL: 1.24,
  fingerL: 1.26,
  legL: 1.06,
  thin: 0.90,
  skin: '#325ea8',     // smooth cobalt-blue featureless mask
  eyes: 'black',       // two cavernous empty black eye sockets
  mouth: 'none',
  teeth: 0,
  veins: false,
  ribs: false,
  scar: false,
  dress: 'ghost',      // avoids blocky lower-jaw face cloth; keeps sleek black hoodie cowl + torn cloak
  hood: '#131824',     // dark charcoal hoodie cowl so head silhouette separates from black walls
  ragC: '#131720',     // black hoodie coat & tattered lower hem
  tears: '#030406',    // thick black fluid leaking from both sockets
  claws: '#090b10',
};

// ---- SHARED OVERLAY TAG RENDERER (runs inside Stage3.overlay using real CamSpec + project())
export type TagItem = { at: V3; text: string; side?: 1 | -1; at2?: number; big?: boolean; red?: boolean };
export const OverlayTags: React.FC<{ cam: CamSpec; W: number; H: number; t: number; len: number; items: TagItem[]; vert?: boolean }> = ({
  cam, W, H, t, len, items, vert,
}) => {
  if (!items.length) return null;
  const cs = camAt(cam, t, len);
  return (
    <svg width={W} height={H} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      {items.map((g, i) => {
        const [x, y, front] = project(cs, W, H, g.at);
        if (!front) return null;
        const k = Math.max(0, Math.min(1, (t - (g.at2 ?? 0.22)) / 0.45));
        if (k <= 0) return null;
        const side = g.side ?? (x > W * 0.5 ? -1 : 1);
        const fs = (g.big ? (vert ? 0.022 : 0.032) : (vert ? 0.017 : 0.024)) * H;
        const txt = g.text.toUpperCase();
        const w = txt.length * fs * 0.58 + fs * 0.95;
        const h = fs * 1.65;
        const lx = Math.max(W * 0.06, Math.min(W * 0.94, x + side * W * (vert ? 0.16 : 0.11)));
        const minY = vert ? 180 : H * 0.08;
        const maxY = vert ? H - 480 : H * 0.88;
        const ly = Math.max(minY, Math.min(maxY - h, y - H * 0.07));
        const bx = side > 0 ? Math.min(lx, W * 0.94 - w) : Math.max(W * 0.06, lx - w);
        return (
          <g key={i} opacity={k}>
            <path d={`M${x},${y} L${bx + (side > 0 ? 0 : w)},${ly + h / 2}`} stroke="#dce6f5" strokeWidth={2} opacity={0.78} />
            <circle cx={x} cy={y} r={4.5} fill={g.red ? KIT.red : '#8ebae0'} />
            <rect x={bx} y={ly} width={w * k} height={h} rx={4} fill="#080d16" opacity={0.86} />
            <rect x={bx} y={ly} width={w * k} height={h} rx={4} fill="none" stroke={g.red ? KIT.red : '#b8cde6'} strokeWidth={1.6} opacity={0.7} />
            {k > 0.4 && (
              <text x={bx + fs * 0.46} y={ly + h * 0.69} fill={g.red ? '#ffd6d6' : '#ecf2fa'} fontFamily="Lora, Georgia, serif" fontWeight={700} fontSize={fs} letterSpacing={1}>
                {txt}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
};

// Reusable digital camera prop with red indicator light (on mantel / hallway)
export const MantelCamera: React.FC<{ at: V3; rot?: number; flash?: number; scale?: number }> = ({ at, rot = 0, flash = 0, scale = 1 }) => (
  <group position={at} rotation={[0, rot, 0]} scale={scale}>
    <mesh material={M('#1f232c', { m: 0.4 })}><boxGeometry args={[0.18, 0.11, 0.08]} /></mesh>
    <mesh position={[0, 0, 0.05]} rotation={[Math.PI / 2, 0, 0]} material={M('#101318', { m: 0.6 })}><cylinderGeometry args={[0.04, 0.044, 0.05, 10]} /></mesh>
    <mesh position={[0.055, 0.036, 0.042]} material={G(flash > 0 ? '#ffffff' : KIT.red, 1)}><boxGeometry args={[0.025, 0.018, 0.01]} /></mesh>
    {flash > 0 && <pointLight position={[0, 0, 0.25]} intensity={14 * flash} distance={10} decay={1.2} color="#eef6ff" />}
  </group>
);

// Mirror frame on wall
export const WallMirror: React.FC<{ at: V3; rot?: number; w?: number; h?: number }> = ({ at, rot = 0, w = 0.72, h = 1.05 }) => (
  <group position={at} rotation={[0, rot, 0]}>
    <mesh material={M('#3d312a')}><boxGeometry args={[w + 0.08, h + 0.08, 0.05]} /></mesh>
    <mesh position={[0, 0, 0.03]} material={M('#7e94a8', { m: 0.65, r: 0.15 })}><planeGeometry args={[w, h]} /></mesh>
  </group>
);

// Dark black-tar puddle (for Eyeless Jack's eye drips on carpet/blanket/floor)
export const TarPuddle: React.FC<{ at: V3; r?: number; seed?: number }> = ({ at, r = 0.28, seed = 4 }) => {
  const q = rng(seed);
  return (
    <group position={[at[0], at[1] + 0.012, at[2]]}>
      {Array.from({ length: 4 }, (_, i) => (
        <mesh key={i} position={[(q() - 0.5) * r, i * 0.001, (q() - 0.5) * r]} rotation={[-Math.PI / 2, 0, i]} material={M('#050608', { r: 0.1, m: 0.25 })}>
          <circleGeometry args={[r * (0.45 + q() * 0.5), 8]} />
        </mesh>
      ))}
    </group>
  );
};

// =============================================================================================================
//  PLACE 1: MITCH'S BEDROOM (6.8 x 6.4 m — clear floor for MonsterIntro standoff + window, bed, mantel, camera, mirror)
// =============================================================================================================
export const MitchBedroom: React.FC<{
  t: number; lamp?: number; winOpen?: boolean; bump?: number; tar?: boolean; flash?: number;
}> = ({ t, lamp = 0, winOpen = true, bump = 1, tar = false, flash = 0 }) => (
  <group>
    <Room w={8.4} d={7.6} h={3.1} wall="plank" wallC={KIT.wall} floorC="#473c32" t={t} window={{ x: -2.0, moon: true, w: 1.05, h: 1.25 }} beams={false} seed={5} />
    {/* subtle swaying window curtains */}
    {[-2.58, -1.42].map((cx, i) => (
      <mesh key={i} position={[cx, 1.7, -3.65]} rotation={[0, 0, sway(t, 3.8, winOpen ? 0.08 : 0.02, i)]} material={M('#324156', { side: 'double' })}>
        <boxGeometry args={[0.24, 1.4, 0.04]} />
      </mesh>
    ))}
    {/* wooden bed placed with plenty of floor margin on every side for MonsterIntro standoff */}
    <Bed at={[-1.05, 0, 0.35]} t={t} c="#3e3128" blanket="#31445c" bump={bump} w={1.32} />
    <Rug at={[0.3, 0, 0.5]} w={2.4} d={1.7} c="#263345" c2="#3c4f69" />
    {/* nightstand + lamp + alarm clock */}
    <Table at={[-2.25, 0, -0.45]} w={0.62} d={0.58} h={0.68} c="#3d3028" />
    <mesh position={[-2.25, 0.78, -0.45]} material={M('#c8cfd8')}><cylinderGeometry args={[0.11, 0.15, 0.2, 8]} /></mesh>
    <mesh position={[-2.25, 0.72, -0.25]} material={M('#191d24')}><boxGeometry args={[0.14, 0.08, 0.06]} /></mesh>
    <mesh position={[-2.25, 0.72, -0.215]} material={G(KIT.red, 1)}><boxGeometry args={[0.09, 0.035, 0.01]} /></mesh>
    {lamp > 0 && (
      <>
        <pointLight position={[-2.25, 0.92, -0.45]} intensity={2.6 * lamp} distance={7} decay={1.6} color={KIT.warm} />
        <Halo at={[-2.25, 0.9, -0.45]} r={0.55} c={KIT.warm} o={0.16 * lamp} t={t} />
      </>
    )}
    {/* right-side dresser/mantel carrying the camera + wallet */}
    <Table at={[2.95, 0, -0.4]} w={1.25} d={0.58} h={0.95} c="#3d3028" />
    <MantelCamera at={[2.7, 1.04, -0.32]} rot={-0.35} flash={flash} />
    <mesh position={[3.18, 0.99, -0.34]} material={M('#2b2019')}><boxGeometry args={[0.16, 0.03, 0.12]} /></mesh>
    <WallMirror at={[2.95, 1.82, -0.66]} />
    <Shelf at={[1.65, 0, -3.52]} w={1.2} h={1.85} rows={3} seed={9} />
    <Chair at={[2.25, 0, 1.1]} rot={-0.75} c="#44352b" />
    {tar && <TarPuddle at={[-0.3, 0, 0.45]} r={0.38} />}
    <Mist t={t} n={3} area={[-3.2, 3.2, -3.0, 3.0]} y={0.22} o={0.04} c="#223044" size={5} />
  </group>
);

// =============================================================================================================
//  PLACE 2: MORNING KITCHEN (coffee counter, spilled mug & shards, table, chairs, wall mirror)
// =============================================================================================================
export const KitchenMorning: React.FC<{ t: number; spill?: boolean }> = ({ t, spill = true }) => (
  <group>
    <Room w={6.6} d={6.0} h={2.9} wall="brick" wallC="#6a7582" floorC="#5d5349" stoneFloor t={t} window={{ x: -1.8, moon: false, w: 1.35, h: 1.2 }} beams={false} seed={13} />
    {/* pale morning daylight bounce from window */}
    <pointLight position={[-1.4, 2.0, -1.5]} intensity={3.2} distance={9} decay={1.3} color="#dce8f5" />
    <pointLight position={[1.2, 2.4, 0.2]} intensity={2.2} distance={8} decay={1.4} color={KIT.warm} />
    {/* breakfast table + 2 chairs */}
    <Table at={[0.2, 0, 0.2]} w={1.6} d={0.95} h={0.78} c="#564538" />
    <Chair at={[-0.45, 0, -0.58]} rot={0} c="#4a3b30" />
    <Chair at={[1.22, 0, 0.72]} rot={Math.PI + 0.35} c="#4a3b30" />
    {/* kitchen counter & coffee pot */}
    <Table at={[2.15, 0, -2.2]} w={2.1} d={0.75} h={0.92} c="#454e59" />
    <mesh position={[1.65, 1.05, -2.18]} material={M('#22262e')}><cylinderGeometry args={[0.11, 0.13, 0.24, 8]} /></mesh>
    <Shelf at={[-2.95, 0, -0.8]} rot={Math.PI / 2} w={1.2} h={1.8} rows={3} seed={17} />
    <WallMirror at={[0.5, 1.65, -2.92]} w={0.75} h={1.0} />
    {/* dropped coffee mug + shards + dark splash (aftermath when Edwin sees Mitch's cheek) */}
    {spill && (
      <group position={[-0.65, 0.01, 0.85]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} material={M('#201610', { r: 0.18 })}><circleGeometry args={[0.32, 9]} /></mesh>
        <mesh position={[0.18, 0.04, -0.06]} rotation={[0.4, 0.2, 1.2]} material={M('#cfd5dd')}><cylinderGeometry args={[0.055, 0.05, 0.11, 7]} /></mesh>
        <mesh position={[-0.14, 0.02, 0.12]} material={M('#cfd5dd')}><boxGeometry args={[0.05, 0.02, 0.04]} /></mesh>
      </group>
    )}
  </group>
);

// =============================================================================================================
//  PLACE 3: NIGHT HOSPITAL ROOM (exam gurney, surgical lightbox scan, ECG monitor with crimson trace, instrument cart)
// =============================================================================================================
export const HospitalExam: React.FC<{ t: number }> = ({ t }) => (
  <group>
    <Room w={6.6} d={6.0} h={2.9} wall="plank" wallC="#546672" floorC="#47515a" stoneFloor t={t} window={{ x: 1.9, moon: true }} beams={false} seed={21} />
    <pointLight position={[0, 2.65, -0.4]} intensity={2.8} distance={8.5} decay={1.4} color="#a9cce3" />
    <pointLight position={[0.9, 2.15, 1.45]} intensity={2.2} distance={7.5} decay={1.4} color="#dceaf7" />
    {/* exam gurney / bed in middle */}
    <Bed at={[-0.5, 0, -0.1]} rot={0.08} t={t} c="#6d7882" blanket="#3b6070" bump={0.4} w={1.1} />
    {/* backlit medical scan lightbox on back wall (abstract scan shapes + crimson dot, zero gore) */}
    <group position={[-0.6, 1.62, -2.92]}>
      <mesh material={M('#1c222a')}><boxGeometry args={[1.15, 0.72, 0.06]} /></mesh>
      <mesh position={[0, 0, 0.036]} material={G('#8bc4ea')}><boxGeometry args={[1.02, 0.6, 0.01]} /></mesh>
      <mesh position={[-0.18, 0.02, 0.045]} material={M('#1e2a38')}><boxGeometry args={[0.26, 0.36, 0.01]} /></mesh>
      <mesh position={[0.2, 0.04, 0.045]} material={M('#1e2a38')}><boxGeometry args={[0.22, 0.32, 0.01]} /></mesh>
      <mesh position={[0.24, -0.06, 0.052]} material={G(KIT.red, 1)}><circleGeometry args={[0.045, 10]} /></mesh>
      <pointLight position={[0, 0, 0.45]} intensity={1.1} distance={3.5} color={KIT.cold} />
    </group>
    {/* bedside ECG cart with green/red trace */}
    <Table at={[1.25, 0, -0.7]} w={0.75} d={0.55} h={0.86} c="#6f7b85" />
    <group position={[1.25, 1.12, -0.7]}>
      <mesh material={M('#222a33')}><boxGeometry args={[0.42, 0.32, 0.24]} /></mesh>
      <mesh position={[0, 0, 0.125]} material={G('#13222e')}><boxGeometry args={[0.35, 0.24, 0.01]} /></mesh>
      <mesh position={[-0.04, 0.01, 0.132]} material={G('#48c48e')}><boxGeometry args={[0.22, 0.016, 0.005]} /></mesh>
      <mesh position={[0.09, 0.06, 0.132]} material={G(KIT.red, 1)}><circleGeometry args={[0.024, 8]} /></mesh>
    </group>
    <Chair at={[2.0, 0, 0.5]} rot={-0.6} c="#3e4b56" />
    <Shelf at={[-2.9, 0, -1.0]} rot={Math.PI / 2} w={1.1} h={1.85} rows={3} seed={23} />
    <mesh position={[-2.3, 1.5, -2.1]} material={M('#2c4b5c', { side: 'double' })}><boxGeometry args={[0.04, 2.2, 1.7]} /></mesh>
  </group>
);

// =============================================================================================================
//  PLACE 4: SUBURBAN HALLWAY CORRIDOR (Policy 2E aftermath only: blood pool + dark tar, ZERO bodies/organs/wounds!)
// =============================================================================================================
export const SuburbanHallway: React.FC<{ t: number; blood?: boolean }> = ({ t, blood = false }) => (
  <group>
    <Room w={3.6} d={9.6} h={2.8} wall="plank" wallC="#505d6e" floorC="#40352c" t={t} window={null} beams={false} seed={27} />
    {/* off-center bedroom door at far end */}
    <Door at={[0.35, 0, -4.75]} open={0.45} lit={0.4} t={t} />
    {/* wall sconces at alternating depths + clean floor fill so aftermath hallway never reads pitch black */}
    <pointLight position={[0.1, 2.1, -0.5]} intensity={1.9} distance={7.5} decay={1.4} color="#b8cde6" />
    {[-3.0, 1.2].map((z, i) => (
      <group key={i} position={[-1.72, 1.88, z]}>
        <mesh material={G(KIT.warm, 0.85)}><boxGeometry args={[0.08, 0.18, 0.14]} /></mesh>
        <pointLight position={[0.35, 0, 0]} intensity={2.2} distance={6.5} decay={1.5} color={KIT.warm} />
      </group>
    ))}
    <Table at={[-1.25, 0, -1.1]} w={0.75} d={0.42} h={0.82} c="#3a2f26" />
    <WallMirror at={[-1.72, 1.55, -1.1]} rot={Math.PI / 2} w={0.62} h={0.95} />
    <MantelCamera at={[-1.25, 0.9, -1.05]} rot={0.4} />
    <Rug at={[0.0, 0, -0.8]} w={1.25} d={4.6} c="#2a3548" c2="#45566e" />
    {/* clean aftermath only: dark crimson pools & black tar drips + folded bundle next to wall */}
    {blood && (
      <>
        <BloodPool at={[0.45, 0.05, -2.1]} r={0.68} grow={1.05} seed={19} />
        <BloodPool at={[-0.25, 0.05, -3.1]} r={0.34} grow={0.9} seed={29} />
        <TarPuddle at={[0.25, 0.05, -2.4]} r={0.32} seed={11} />
        {/* dark tar-streaked wrapped cloth beside baseboard (non-graphic clue) */}
        <mesh position={[0.85, 0.08, -2.2]} rotation={[0.1, 0.5, 0]} material={M('#d6d2ca')}><boxGeometry args={[0.24, 0.09, 0.18]} /></mesh>
        <mesh position={[0.85, 0.12, -2.2]} material={M('#0a0b0e')}><boxGeometry args={[0.12, 0.02, 0.1]} /></mesh>
      </>
    )}
  </group>
);

// =============================================================================================================
//  PLACE 5: MIDNIGHT CEDAR WOODS + EDWIN'S HOUSE EXTERIOR (with tripping rock)
// =============================================================================================================
export const MidnightWoods: React.FC<{ t: number; porch?: number }> = ({ t, porch = 1 }) => (
  <group>
    <Ground flat={11} c="#141c24" size={140} />
    {/* Edwin's suburban 2-story exterior behind */}
    <group position={[-0.4, 0, -8.5]}>
      <mesh position={[0, 2.2, 0]} material={M('#3e4a59')}><boxGeometry args={[7.4, 4.4, 5.2]} /></mesh>
      <mesh position={[0, 4.9, 0]} rotation={[0, Math.PI / 4, 0]} material={M('#222a36')}><coneGeometry args={[5.6, 1.5, 4]} /></mesh>
      <Door at={[0, 0, 2.62]} open={0.4} lit={0.6} t={t} />
      <Window at={[-2.0, 2.9, 2.62]} t={t} lit={0.75} w={0.95} h={0.95} light={1.4} />
      <Window at={[2.0, 1.5, 2.62]} t={t} lit={0.45} w={0.9} h={0.85} light={0.8} />
      {porch > 0 && (
        <>
          <mesh position={[0.75, 2.2, 2.75]} material={G(KIT.warm)}><boxGeometry args={[0.16, 0.12, 0.16]} /></mesh>
          <pointLight position={[0.75, 2.15, 3.0]} intensity={3.8 * porch} distance={10} decay={1.5} color={KIT.warm} />
          <Halo at={[0.75, 2.2, 2.75]} r={0.85} c={KIT.warm} o={0.18 * porch} t={t} />
        </>
      )}
    </group>
    {/* foreground forest & tripping boulder */}
    <Forest t={t} n={22} area={[-16, 16, -22, -2]} />
    <mesh position={[0.2, 0.14, 0.6]} rotation={[0.3, 0.6, 0.2]} material={M('#2b333e')}><dodecahedronGeometry args={[0.28, 0]} /></mesh>
    <Mist t={t} n={5} area={[-10, 10, -8, 6]} y={0.35} o={0.09} c="#223149" size={9} />
  </group>
);

// =============================================================================================================
//  PLACE 6: ARCHIVE CRT DESK (2009 DeviantArt portrait silhouette, 2010 /v/ post, folklore links)
// =============================================================================================================
export const ArchiveDesk: React.FC<{ t: number; mode?: 'portrait' | 'forum' | 'folklore' }> = ({ t, mode = 'portrait' }) => (
  <group>
    <Room w={5.6} d={5.2} h={2.7} wall="brick" wallC="#3c4859" floorC="#2e2620" t={t} window={null} beams={false} seed={31} />
    <Table at={[0, 0, -0.7]} w={1.9} d={0.88} h={0.76} c="#43342a" />
    {/* CRT / late-2000s monitor */}
    <group position={[0, 1.12, -0.82]}>
      <mesh material={M('#1a2029')}><boxGeometry args={[0.96, 0.64, 0.12]} /></mesh>
      <mesh position={[0, 0, 0.068]} material={G('#0d1624')}><boxGeometry args={[0.84, 0.52, 0.01]} /></mesh>
      {mode === 'portrait' && (
        <>
          <mesh position={[0, 0.02, 0.075]} material={G(KIT.maskBlue)}><circleGeometry args={[0.16, 14]} /></mesh>
          <mesh position={[-0.065, 0.04, 0.082]} material={G('#030508')}><circleGeometry args={[0.042, 8]} /></mesh>
          <mesh position={[0.065, 0.04, 0.082]} material={G('#030508')}><circleGeometry args={[0.042, 8]} /></mesh>
          <mesh position={[-0.065, -0.04, 0.082]} material={G('#030508')}><boxGeometry args={[0.025, 0.12, 0.01]} /></mesh>
          <mesh position={[0.065, -0.04, 0.082]} material={G('#030508')}><boxGeometry args={[0.025, 0.12, 0.01]} /></mesh>
        </>
      )}
      {mode === 'forum' && (
        <>
          <mesh position={[-0.24, 0.04, 0.075]} material={G('#24467e')}><boxGeometry args={[0.24, 0.28, 0.01]} /></mesh>
          <mesh position={[0.16, 0.12, 0.075]} material={G('#c96844')}><boxGeometry args={[0.38, 0.07, 0.01]} /></mesh>
          <mesh position={[0.16, 0.01, 0.075]} material={G('#b8cfe3')}><boxGeometry args={[0.38, 0.06, 0.01]} /></mesh>
          <mesh position={[0.16, -0.1, 0.075]} material={G(KIT.red)}><boxGeometry args={[0.38, 0.06, 0.01]} /></mesh>
        </>
      )}
      {mode === 'folklore' && (
        <>
          <mesh position={[-0.22, 0, 0.075]} material={G('#394c66')}><boxGeometry args={[0.22, 0.36, 0.01]} /></mesh>
          <mesh position={[0, 0, 0.075]} material={G('#e8dfc8')}><boxGeometry args={[0.22, 0.36, 0.01]} /></mesh>
          <mesh position={[0.22, 0, 0.075]} material={G(KIT.red)}><boxGeometry args={[0.22, 0.36, 0.01]} /></mesh>
        </>
      )}
      <pointLight position={[0, 0, 0.6]} intensity={1.7} distance={4.5} color={KIT.cold} />
    </group>
    <mesh position={[0.68, 0.9, -0.7]} material={M('#151922')}><boxGeometry args={[0.2, 0.28, 0.36]} /></mesh>
    <mesh position={[0.68, 0.98, -0.515]} material={G(KIT.red)}><boxGeometry args={[0.03, 0.03, 0.01]} /></mesh>
    <mesh position={[-0.65, 0.94, -0.7]} material={M('#d6c69e')}><cylinderGeometry args={[0.09, 0.13, 0.16, 7]} /></mesh>
    <pointLight position={[-0.65, 1.04, -0.7]} intensity={2.2} distance={5} color={KIT.warm} />
    <Chair at={[-0.1, 0, 0.12]} rot={Math.PI} c="#342a22" />
    <Shelf at={[2.6, 0, -1.2]} rot={-Math.PI / 2} w={1.1} h={1.8} rows={3} seed={37} />
  </group>
);
