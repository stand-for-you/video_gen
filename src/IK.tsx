import React, { useId } from 'react';
import { INK, RED, Hand, Hatch, rng } from './Kit';
import { FullMan, NOAH } from './Body';
import { FullPerson, FacePerson, HairBack, HairFront, type Spec } from './Cast';
import { FaceNoah } from './Faces';
import { CHILD_NOAH, MOM, GARAGE_MAN } from './CastExtra';
import { sf } from './Beast';
import { R, Glow } from './IH';

/**
 * Kit (m) "Ickbarr Bigelsteine" — Patchwork Nursery & Midnight Suburbia.
 * Palette: deep plum-indigo darks, aged ochre walls, forest-green football sock, bone-cream fabric,
 * and ONE crimson red accent (#d42620) for blood stains & thread.
 *
 * ONE-CREATURE LAW: `Ickbarr` and `IckbarrHead` are built ONCE here and imported by every 16:9 set,
 * 9:16 set, and thumbnail. Only the declared `state` ('toy' | 'dream' | 'awakened' | 'ceiling')
 * and `angle` ('front' | 'three' | 'side') vary — the design never drifts.
 */
export const P = {
  dk: '#140f1a', dk2: '#21192b', dk3: '#31253c',
  wall: '#584a39', wallD: '#3c3125', trim: '#7a6c5a', trimD: '#4a3f33',
  floor: '#3b2c22', floorD: '#251a13', carpet: '#423347', carpetD: '#2c2130',
  sockBlk: '#191920', sockBlkD: '#0d0d12',
  sockGrn: '#2d5c29', sockGrnD: '#1a3b18', sockGrnL: '#417a3c',
  cream: '#e8e3d6', creamD: '#bdb7a8',
  moon: '#dce6f2', amber: '#f0b254', chart: '#b7f238',
  red: '#d42620', redD: '#8c1512',
  concrete: '#44484e', concreteD: '#2b2e33',
};

export type IckState = 'toy' | 'dream' | 'awakened' | 'ceiling';

/** Shared alive motion wrapper so every person breathes/walks/shakes naturally. */
export const Alive: React.FC<{ x: number; y: number; f: number; mode?: string; k?: number; children: React.ReactNode }> = ({
  x, y, f, mode = 'idle', k = 1, children,
}) => {
  const t = sf(f, 3);
  let rot = Math.sin(t / 22) * 0.7;
  let sy = 1 + Math.sin(t / 14) * 0.006;
  let dy = 0;
  let dx = 0;
  if (mode === 'walk') {
    rot = Math.sin(t / 5) * 2.1;
    dy = -Math.abs(Math.sin(t / 5)) * 12 * k;
    dx = Math.sin(t / 11) * 14 * k;
  }
  if (mode === 'shake') {
    rot = Math.sin(t * 1.4) * 1.1;
    sy = 1 + Math.sin(t / 5) * 0.012;
  }
  if (mode === 'lean') {
    rot = 4.5 + Math.sin(t / 22) * 0.6;
  }
  return <g transform={`translate(${x + dx},${y + dy}) rotate(${rot}) scale(1,${sy}) translate(${-x},${-y})`}>{children}</g>;
};

export const ChildNoah: React.FC<{ x: number; y: number; k: number; f: number; expr?: string; mode?: string }> = ({
  x, y, k, f, expr = 'fear', mode = 'idle',
}) => (
  <Alive x={x} y={y} f={f} mode={mode} k={k}>
    <FullPerson s={CHILD_NOAH} x={x} y={y} k={k} f={f} expr={expr} />
  </Alive>
);

export const AdultNoah: React.FC<{ x: number; y: number; s: number; f: number; view?: 'front' | 'three' | 'back'; expr?: string; mode?: string }> = ({
  x, y, s, f, view = 'front', expr = 'neutral', mode = 'idle',
}) => (
  <Alive x={x} y={y} f={f} mode={mode} k={s}>
    <FullMan look={NOAH} view={view} x={x} y={y} s={s} f={f} expr={expr} />
  </Alive>
);

export const Person: React.FC<{ s: Spec; x: number; y: number; k: number; f: number; expr?: string; mode?: string }> = ({
  s, x, y, k, f, expr = 'neutral', mode = 'idle',
}) => (
  <Alive x={x} y={y} f={f} mode={mode} k={k}>
    <FullPerson s={s} x={x} y={y} k={k} f={f} expr={expr} />
  </Alive>
);

export const Shoulders: React.FC<{ c: string; d: string; skin: string; inner?: string }> = ({ c, d, skin, inner }) => (
  <g>
    <path d="M-70,170 L-76,300 C-30,330 30,330 76,300 L70,170Z" fill={skin} stroke={INK} strokeWidth={7} />
    <path d="M-76,260 C-180,280 -330,320 -380,420 L-420,900 H420 L380,420 C330,320 180,280 76,260 C40,300 -40,300 -76,260Z"
      fill={c} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M120,290 C260,320 360,380 380,460 L420,900 H200 C230,700 220,480 120,290Z" fill={d} opacity={0.7} />
    {inner ? <path d="M-76,262 L0,380 L76,262 C40,300 -40,300 -76,262Z" fill={inner} stroke={INK} strokeWidth={6} /> : null}
  </g>
);

export const FaceClose: React.FC<{
  who: 'noah' | 'child' | 'mom' | 'stranger';
  x: number; y: number; k: number; f: number; expr?: string; rot?: number; tears?: boolean; turn?: number; glow?: string;
}> = ({ who, x, y, k, f, expr = 'neutral', rot = 0, tears = false, turn = 0, glow }) => {
  const b = Math.sin(sf(f, 3) / 14) * 4;
  const spec = who === 'child' ? CHILD_NOAH : who === 'mom' ? MOM : GARAGE_MAN;
  return (
    <g transform={`translate(${x},${y + b}) rotate(${rot + Math.sin(sf(f, 3) / 24) * 0.8}) scale(${k})`}>
      <Shoulders
        c={who === 'noah' ? NOAH.robe : spec.topC}
        d={who === 'noah' ? NOAH.robeDark : spec.topD}
        skin={who === 'noah' ? NOAH.skin : spec.skin}
        inner={who === 'noah' ? NOAH.collar : spec.inner}
      />
      {who === 'noah'
        ? <FaceNoah expr={expr as any} f={f} turn={turn} />
        : <g><HairBack s={spec} /><FacePerson s={spec} expr={expr} f={f} /><HairFront s={spec} /></g>}
      {tears && [-1, 1].map((q) => (
        <path key={q} d={`M${q * 70},20 q${q * 6},60 ${q * 2},${110 + ((sf(f, 3) * 3) % 40)}`}
          stroke="#c8e0f0" strokeWidth={9} fill="none" opacity={0.8} strokeLinecap="round" />
      ))}
      {glow && (
        <path d="M0,-225 C105,-230 158,-130 152,-20 C148,90 120,160 70,205 C40,228 -40,228 -70,205 C-120,160 -148,90 -152,-20 C-158,-130 -105,-230 0,-225Z"
          fill={glow} opacity={0.18} />
      )}
    </g>
  );
};

// ---------- Helper: cross-stitch seam
const CrossStitches: React.FC<{ pts: [number, number][]; size?: number; c?: string; sw?: number }> = ({
  pts, size = 12, c = P.cream, sw = 5,
}) => (
  <g>
    {pts.map(([px, py], i) => (
      <path key={i} d={`M${px - size},${py - size * 0.7} L${px + size},${py + size * 0.7} M${px + size},${py - size * 0.7} L${px - size},${py + size * 0.7}`}
        stroke={c} strokeWidth={sw} strokeLinecap="round" />
    ))}
  </g>
);

// ---------- Helper: black-and-white horizontally striped sock limb
const StripedLimb: React.FC<{ d: string; w: number; tipX: number; tipY: number; tipR?: number; idPrefix: string }> = ({
  d, w, tipX, tipY, tipR = 46, idPrefix,
}) => {
  const cid = `${idPrefix}_lmp`;
  return (
    <g>
      <defs><clipPath id={cid}><path d={d} /></clipPath></defs>
      <path d={d} fill={P.cream} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <g clipPath={`url(#${cid})`}>
        {Array.from({ length: 14 }).map((_, i) => (
          <rect key={i} x={-550} y={-400 + i * 74} width={1100} height={38} fill={P.sockBlk} />
        ))}
        <path d={d} fill="none" stroke="#000" strokeWidth={w * 0.28} opacity={0.22} transform="translate(18,12)" />
      </g>
      <path d={d} fill="none" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      {/* stitched circular cream sock-heel paw/foot */}
      <circle cx={tipX} cy={tipY} r={tipR} fill={P.cream} stroke={INK} strokeWidth={7} />
      <circle cx={tipX} cy={tipY} r={tipR * 0.74} fill="none" stroke={INK} strokeWidth={3.5} strokeDasharray="8 8" />
    </g>
  );
};

// ---------- ICKBARR HEAD (built ONCE, shared across sets & thumbnails)
export const IckbarrHead: React.FC<{ f?: number; state?: IckState; talk?: boolean; angle?: 'front' | 'three' | 'side' }> = ({
  f = 0, state = 'toy', talk = false, angle = 'front',
}) => {
  const uid = useId().replace(/:/g, '');
  const t = sf(f, 3);
  const earTwitch = state === 'toy' ? Math.sin(t / 40) * 1.5 : Math.sin(t / 9) * 5;
  const mouthOpen = talk ? (0.4 + 0.6 * Math.abs(Math.sin(t / 3))) : (state === 'ceiling' ? 0.55 : state === 'awakened' ? 0.25 : 0);
  const glint = state === 'awakened' || state === 'ceiling';
  const sx = angle === 'side' ? 0.8 : angle === 'three' ? 0.9 : 1;
  const headPath = 'M0,-238 C165,-245 275,-150 282,12 C288,155 198,236 0,242 C-198,236 -288,155 -282,12 C-275,-150 -165,-245 0,-238Z';
  const seamX = angle === 'side' ? -80 : angle === 'three' ? -36 : 0;
  const teethCount = 8;

  return (
    <g transform={`scale(${sx},1)`}>
      {/* Floppy cat ears (left charcoal, right green football sock) */}
      <g transform={`translate(-185,-175) rotate(${-26 + earTwitch})`}>
        <path d="M0,0 L-210,-110 C-230,-30 -160,65 -20,90Z" fill={P.sockBlk} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
        <path d="M-25,18 L-150,-60" stroke={P.cream} strokeWidth={4} strokeDasharray="10 10" opacity={0.65} />
      </g>
      <g transform={`translate(185,-175) rotate(${24 - earTwitch})`}>
        <path d="M0,0 L215,-105 C235,-25 160,68 20,92Z" fill={P.sockGrn} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
        <path d="M120,-30 L215,-105 C225,-40 185,20 110,55Z" fill={P.sockGrnD} opacity={0.55} />
        <path d="M25,18 L150,-56" stroke={P.cream} strokeWidth={4} strokeDasharray="10 10" opacity={0.65} />
      </g>

      {/* Bulbous patchwork sock head split vertically: left black, right football-sock green */}
      <defs>
        <clipPath id={`${uid}_hd`}><path d={headPath} /></clipPath>
        <clipPath id={`${uid}_mth`}>
          <path d={`M-230,48 C-110,85 110,85 230,48 C215,${175 + mouthOpen * 42} 115,${212 + mouthOpen * 52} 0,${215 + mouthOpen * 54} C-115,${212 + mouthOpen * 52} -215,${175 + mouthOpen * 42} -230,48Z`} />
        </clipPath>
      </defs>
      <path d={headPath} fill={P.sockBlk} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      <g clipPath={`url(#${uid}_hd)`}>
        <rect x={seamX} y={-260} width={350} height={540} fill={P.sockGrn} />
        {/* football sock knit ribs on green half */}
        {Array.from({ length: 10 }).map((_, i) => (
          <path key={i} d={`M${seamX + 24 + i * 28},-260 V260`} stroke={P.sockGrnD} strokeWidth={5} opacity={0.45} />
        ))}
        {/* right-side shading */}
        <path d="M150,-250 C260,-150 290,0 282,140 C260,220 160,245 70,245 C180,180 215,20 150,-250Z" fill="#000" opacity={0.34} />
        {/* vertical stitch seam */}
        <path d={`M${seamX},-245 Q${seamX + 8},0 ${seamX - 4},245`} stroke="#0a070d" strokeWidth={5} fill="none" />
        <CrossStitches pts={[[seamX, -205], [seamX + 2, -162], [seamX + 3, -118], [seamX + 2, -74], [seamX, -30], [seamX - 2, 16]]} size={11} sw={4.5} />
      </g>
      <path d={headPath} fill="none" stroke={INK} strokeWidth={10} strokeLinejoin="round" />

      {/* Big white mismatched button eyes with black X-stitches */}
      {[
        { cx: seamX - 112, cy: -54, r: 58, rot: -10 },
        { cx: seamX + 118, cy: -68, r: 69, rot: 12 },
      ].map((b, idx) => (
        <g key={idx} transform={`translate(${b.cx},${b.cy}) rotate(${b.rot})`}>
          <circle cx={4} cy={6} r={b.r} fill="#000" opacity={0.35} />
          <circle cx={0} cy={0} r={b.r} fill={P.cream} stroke={INK} strokeWidth={7} />
          <circle cx={0} cy={0} r={b.r * 0.75} fill="none" stroke={P.creamD} strokeWidth={4} />
          <path d={`M${-b.r * 0.28},${-b.r * 0.28} L${b.r * 0.28},${b.r * 0.28} M${b.r * 0.28},${-b.r * 0.28} L${-b.r * 0.28},${b.r * 0.28}`}
            stroke={INK} strokeWidth={9} strokeLinecap="round" />
          {glint && <circle cx={-b.r * 0.32} cy={-b.r * 0.34} r={7} fill="#ffffff" opacity={0.85} />}
        </g>
      ))}

      {/* Wide crescent white fabric mouth sewn with black zigzag pattern of sharp teeth */}
      <g>
        <path
          d={`M-230,48 C-110,85 110,85 230,48 C215,${175 + mouthOpen * 42} 115,${212 + mouthOpen * 52} 0,${215 + mouthOpen * 54} C-115,${212 + mouthOpen * 52} -215,${175 + mouthOpen * 42} -230,48Z`}
          fill={P.cream} stroke={INK} strokeWidth={8} strokeLinejoin="round"
        />
        <g clipPath={`url(#${uid}_mth)`}>
          {mouthOpen > 0.05 && (
            <path d={`M-220,115 Q0,${125 + mouthOpen * 35} 220,115 L220,260 H-220Z`} fill="#12080d" />
          )}
          {/* zigzag teeth stitch */}
          <path
            d={Array.from({ length: teethCount * 2 + 1 }).map((_, i) => {
              const x = -226 + (452 * i) / (teethCount * 2);
              const curve = Math.pow(x / 226, 2) * 32;
              const y = i % 2 === 0 ? 52 - curve * 0.4 : 184 + mouthOpen * 32 - curve * 0.5;
              return `${i === 0 ? 'M' : 'L'}${x.toFixed(0)},${y.toFixed(0)}`;
            }).join(' ')}
            fill="none" stroke={INK} strokeWidth={8} strokeLinejoin="round"
          />
          {mouthOpen > 0.05 && (
            <path
              d={Array.from({ length: teethCount * 2 + 1 }).map((_, i) => {
                const x = -226 + (452 * i) / (teethCount * 2);
                const curve = Math.pow(x / 226, 2) * 28;
                const y = i % 2 === 0 ? 185 + mouthOpen * 45 - curve * 0.4 : 108 + mouthOpen * 16 - curve * 0.4;
                return `${i === 0 ? 'M' : 'L'}${x.toFixed(0)},${y.toFixed(0)}`;
              }).join(' ') + ' L230,260 H-230Z'}
              fill="#f3efe4" stroke={INK} strokeWidth={7} strokeLinejoin="round"
            />
          )}
          {glint && Array.from({ length: 5 }).map((_, i) => (
            <path key={i} d={`M${-140 + i * 70},92 l10,36`} stroke="#ffffff" strokeWidth={4} strokeLinecap="round" opacity={0.75} />
          ))}
        </g>
        {/* perimeter whip-stitches around white mouth patch */}
        {Array.from({ length: 13 }).map((_, i) => {
          const u = -1 + (2 * i) / 12;
          const px = u * 215;
          const py = 54 + (1 - u * u) * 24;
          return <path key={i} d={`M${px},${py - 10} l2,18`} stroke={INK} strokeWidth={4} strokeLinecap="round" />;
        })}
      </g>
      <Hatch x={-260} y={-220} w={520} h={420} angle={-58} gap={24} seed={19} sw={2} op={0.16} />
    </g>
  );
};

// ---------- ICKBARR FULL BODY (origin = feet center, ~1320 units tall in local coordinates)
export const Ickbarr: React.FC<{
  x: number; y: number; s?: number; f?: number;
  state?: IckState; angle?: 'front' | 'three' | 'side'; talk?: boolean;
}> = ({ x, y, s = 0.25, f = 0, state = 'toy', angle = 'front', talk = false }) => {
  const uid = useId().replace(/:/g, '');
  const t = sf(f, 3);
  const bob = state === 'toy' ? Math.sin(t / 26) * 4 : Math.sin(t / 9) * 14;
  const sway = state === 'toy' ? Math.sin(t / 30) * 1.2 : Math.sin(t / 11) * 4.2;
  const reach = state === 'dream' ? Math.sin(t / 7) * 28 : state === 'awakened' ? Math.sin(t / 12) * 14 : 0;
  const sx = angle === 'side' ? 0.78 : angle === 'three' ? 0.88 : 1;

  if (state === 'ceiling') {
    // Dedicated ceiling-clinging pose: splayed striped limbs gripping upper corner, head hung forward
    const cl = Math.sin(t / 8) * 6;
    return (
      <g transform={`translate(${x},${y}) scale(${s})`}>
        <ellipse cx={0} cy={-40} rx={420} ry={160} fill="#000" opacity={0.48} />
        <StripedLimb idPrefix={`${uid}ca`} d={`M-140,80 C-320,-10 -440,-140 -520,-240 L-440,-290 C-350,-200 -230,-80 -100,10Z`} w={110} tipX={-490} tipY={-270} tipR={48} />
        <StripedLimb idPrefix={`${uid}cb`} d={`M140,80 C320,-10 440,-140 520,-240 L440,-290 C350,-200 230,-80 100,10Z`} w={110} tipX={490} tipY={-270} tipR={48} />
        <StripedLimb idPrefix={`${uid}cc`} d={`M-160,210 C-330,290 -430,240 -500,150 L-420,95 C-360,165 -260,200 -120,140Z`} w={100} tipX={-470} tipY={120} tipR={44} />
        <StripedLimb idPrefix={`${uid}cd`} d={`M160,210 C330,290 430,240 500,150 L420,95 C360,165 260,200 120,140Z`} w={100} tipX={470} tipY={120} tipR={44} />
        <ellipse cx={0} cy={130} rx={210} ry={175} fill={P.sockBlk} stroke={INK} strokeWidth={10} />
        <CrossStitches pts={[[0, 40], [0, 95], [0, 150], [0, 205]]} size={13} sw={5} />
        <g transform={`translate(0,${260 + cl}) scale(0.95)`}>
          <IckbarrHead f={f} state="ceiling" talk={talk} angle={angle} />
        </g>
      </g>
    );
  }

  return (
    <g transform={`translate(${x},${y}) scale(${s * sx},${s})`}>
      <ellipse cx={0} cy={8} rx={310} ry={34} fill="#000" opacity={0.42} />
      <g transform={`rotate(${sway})`}>
        {/* Striped sock legs */}
        <StripedLimb idPrefix={`${uid}ll`} d="M-130,-410 C-170,-280 -195,-140 -190,-35 L-85,-35 C-80,-140 -75,-280 -55,-410Z" w={105} tipX={-140} tipY={-32} tipR={56} />
        <StripedLimb idPrefix={`${uid}rl`} d="M130,-410 C170,-280 195,-140 190,-35 L85,-35 C80,-140 75,-280 55,-410Z" w={105} tipX={140} tipY={-32} tipR={56} />

        {/* Striped sock arms */}
        <g transform={`translate(-185,-720) rotate(${reach * 0.5})`}>
          <StripedLimb idPrefix={`${uid}la`} d="M0,0 C-130,60 -210,165 -245,280 L-160,315 C-125,215 -65,135 20,75Z" w={92} tipX={-205} tipY={300} tipR={44} />
        </g>
        <g transform={`translate(185,-720) rotate(${-reach * 0.5})`}>
          <StripedLimb idPrefix={`${uid}ra`} d="M0,0 C130,60 210,165 245,280 L160,315 C125,215 65,135 -20,75Z" w={92} tipX={205} tipY={300} tipR={44} />
        </g>

        {/* Patchwork black torso + vertical white cross-stitches */}
        <path d="M-195,-790 C-225,-630 -210,-470 -165,-380 H165 C210,-470 225,-630 195,-790 C90,-825 -90,-825 -195,-790Z"
          fill={P.sockBlk} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
        <path d="M60,-805 C175,-760 215,-560 165,-380 H60 C110,-520 115,-670 60,-805Z" fill="#000" opacity={0.35} />
        <path d="M0,-795 V-385" stroke="#08060a" strokeWidth={5} />
        <CrossStitches pts={[[0, -730], [0, -660], [0, -590], [0, -520], [0, -450]]} size={13} sw={5} />

        {/* Head */}
        <g transform={`translate(0,${-990 + bob})`}>
          <IckbarrHead f={f} state={state} talk={talk} angle={angle} />
        </g>
      </g>
    </g>
  );
};

// ---------- Story-specific props for Kit (m)
export const SewingMachine: React.FC<{ x: number; y: number; s?: number; f?: number }> = ({ x, y, s = 1, f = 0 }) => {
  const needle = Math.sin(sf(f, 3) * 1.2) * 12;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-260} y={-40} width={520} height={40} rx={8} fill="#26202c" stroke={INK} strokeWidth={8} />
      <path d="M180,-40 V-270 Q180,-320 120,-320 H-180 Q-220,-320 -220,-270 V-180 H-120 V-240 H60 V-40Z"
        fill="#3a4c44" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <circle cx={210} cy={-230} r={46} fill="#a8aeb4" stroke={INK} strokeWidth={7} />
      <rect x={-185} y={-180} width={22} height={70 + needle} fill="#d8dce2" stroke={INK} strokeWidth={4} />
      <rect x={70} y={-375} width={44} height={55} fill={P.red} stroke={INK} strokeWidth={5} />
      <path d={`M92,-375 L-174,-210 L-174,${-110 + needle}`} stroke={P.red} strokeWidth={4} fill="none" />
    </g>
  );
};

export const Bookshelf: React.FC<{ x: number; y: number; s?: number; dusty?: boolean; children?: React.ReactNode }> = ({
  x, y, s = 1, dusty = false, children,
}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-240} y={-760} width={480} height={760} fill="#36281e" stroke={INK} strokeWidth={9} />
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <rect x={-220} y={-720 + i * 240} width={440} height={210} fill="#1f1610" stroke={INK} strokeWidth={5} />
        {i > 0 && Array.from({ length: 6 }).map((_, k) => (
          <rect key={k} x={-205 + k * 66} y={-680 + i * 240 + (k % 2) * 16} width={52} height={170 - (k % 2) * 16}
            fill={['#5a3236', '#2e4548', '#685838', '#3c344a', '#4d392c', '#2d4e34'][k]} stroke={INK} strokeWidth={4} />
        ))}
      </g>
    ))}
    {children}
    {dusty && (
      <g opacity={0.45}>
        <path d="M-220,-720 Q-140,-660 -80,-720 M140,-480 Q180,-420 220,-470" stroke="#c8c2b8" strokeWidth={3} fill="none" />
      </g>
    )}
  </g>
);

export const TeethJar: React.FC<{ x: number; y: number; s?: number; blood?: boolean; dentures?: boolean }> = ({
  x, y, s = 1, blood = true, dentures = false,
}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-95} y={-240} width={190} height={240} rx={22} fill="#9eb4c2" fillOpacity={0.28} stroke={INK} strokeWidth={7} />
    {dentures ? (
      <g>
        <rect x={-82} y={-165} width={164} height={152} rx={12} fill="#88a8b8" opacity={0.35} />
        <path d="M-56,-80 C-45,-125 45,-125 56,-80 C45,-50 -45,-50 -56,-80Z" fill="#b8646e" stroke={INK} strokeWidth={5} />
        {[-36, -18, 0, 18, 36].map((tx, i) => (
          <rect key={i} x={tx - 7} y={-92} width={14} height={22} rx={4} fill="#f2ede2" stroke={INK} strokeWidth={2.5} />
        ))}
      </g>
    ) : (
      <g>
        <rect x={-70} y={-275} width={140} height={38} rx={8} fill="#72685a" stroke={INK} strokeWidth={6} />
        {[[-34, -46], [10, -52], [38, -42], [-18, -82], [22, -88], [-4, -112]].map(([tx, ty], i) => (
          <g key={i} transform={`translate(${tx},${ty}) rotate(${(i - 2) * 18})`}>
            <path d="M-12,-14 Q0,-22 12,-14 L9,14 L2,4 L-2,14 L-9,14Z" fill="#eee8d8" stroke={INK} strokeWidth={3.5} />
            {blood && i < 3 && <circle cx={0} cy={10} r={6} fill={P.red} />}
          </g>
        ))}
      </g>
    )}
    <path d="M-66,-210 V-30" stroke="#ffffff" strokeWidth={7} strokeLinecap="round" opacity={0.35} />
  </g>
);

export const BloodPool: React.FC<{ x: number; y: number; rx?: number; ry?: number; drips?: boolean }> = ({
  x, y, rx = 160, ry = 36, drips = false,
}) => (
  <g transform={`translate(${x},${y})`}>
    <ellipse cx={0} cy={0} rx={rx} ry={ry} fill={P.red} stroke={INK} strokeWidth={5} />
    <ellipse cx={-rx * 0.28} cy={-ry * 0.12} rx={rx * 0.4} ry={ry * 0.35} fill="#ef473f" opacity={0.45} />
    {drips && [-45, -12, 26, 62].map((dx, i) => (
      <path key={i} d={`M${dx},0 v${28 + (i % 2) * 24}`} stroke={P.red} strokeWidth={8} strokeLinecap="round" />
    ))}
  </g>
);

export const HammerProp: React.FC<{ x: number; y: number; s?: number; rot?: number; blood?: boolean }> = ({
  x, y, s = 1, rot = 18, blood = true,
}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-16} y={-20} width={32} height={240} rx={10} fill="#6b4b32" stroke={INK} strokeWidth={6} />
    <path d="M-86,-40 H64 L96,-14 L64,12 H-86 Z" fill="#7a828c" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {blood && <path d="M-86,-40 H-45 V12 H-86 Z" fill={P.red} opacity={0.9} />}
  </g>
);

export { R, Glow, FullMan, NOAH, MOM, CHILD_NOAH, GARAGE_MAN };
