import React from 'react';
import { INK, Hand, rng } from './Kit';
import { sf } from './Beast';
import { Walls, Planks, Door, Blinds, Bed, Nightstand, Frame, Vanity, Mirror, LightBar, Curtain, Sedan, Concrete, StreetLamp, Keys, R, Glow } from './IH';
import { P, Alive, ChildNoah, AdultNoah, Person, FaceClose, Ickbarr, IckbarrHead, SewingMachine, Bookshelf, TeethJar, BloodPool, HammerProp, NOAH, MOM, GARAGE_MAN } from './IK';
import { CAST } from './Cast';
const QUESTION = 'Would you have fed him?';

// ===== 16:9 scene sets (1920x1080) for Kit (m) "Ickbarr Bigelsteine". Camera habit: 'rise'.
export const W = 1920, H = 1080;
type SP = { f: number; v: any };
const FY = 860;
const Dark: React.FC<{ op?: number }> = ({ op = 0.22 }) => <R c="#06040a" op={op} />;

// 1. Ickbarr character spotlight in bedroom shadows (used for teaser opener, close reveals, and angled full-body shots)
const ickstill: React.FC<SP> = ({ f, v }) => {
  const st = v.state || 'awakened';
  const ang = v.angle || 'front';
  const moonX = v.moonX ?? 1480;
  return (
    <g>
      <Walls W={W} fy={FY} c={P.dk2} d={P.dk} />
      <Blinds x={1280} y={120} w={360} h={420} f={f} seed={4} open={0.45} />
      <Frame x={220} y={190} w={210} h={160} kind={1} />
      <Planks W={W} H={H} fy={FY} c={P.floor} d={P.floorD} />
      <Glow x={moonX} y={340} r={620} ry={420} c={P.moon} op={0.22} />
      <Glow x={v.x ?? 960} y={v.y ?? 580} r={460} ry={400} c={st === 'awakened' ? '#92b89a' : P.amber} op={0.18} />
      {v.headOnly ? (
        <Ickbarr x={v.x ?? 960} y={(v.y ?? 540) + 1020 * (v.k ?? 1.25)} s={v.k ?? 1.25} f={f} state={st} angle={ang} talk={!!v.talk} />
      ) : (
        <Ickbarr x={v.x ?? 960} y={v.y ?? FY + 30} s={v.k ?? 0.56} f={f} state={st} angle={ang} talk={!!v.talk} />
      )}
      {v.blood && <BloodPool x={(v.x ?? 960) + 180} y={FY + 40} rx={110} ry={22} />}
      <Dark op={v.dark ?? 0.16} />
    </g>
  );
};

// 2. Childhood bedroom: bed with folded blankets, nightstand lamp, window, rug, Ickbarr placements
const kidbed: React.FC<SP> = ({ f, v }) => (
  <g>
    <Walls W={W} fy={FY} c={P.wall} d={P.wallD} />
    <Blinds x={1340} y={140} w={380} h={380} f={f} seed={2} open={v.openWin ? 0.65 : 0.3} />
    {v.faceOut && (
      <g opacity={0.7}>
        <ellipse cx={1530} cy={310} rx={58} ry={76} fill="#cbd4de" stroke={INK} strokeWidth={5} />
        <circle cx={1508} cy={295} r={10} fill="#0a070d" />
        <circle cx={1552} cy={295} r={10} fill="#0a070d" />
      </g>
    )}
    <Frame x={210} y={200} w={200} h={150} kind={0} />
    <Planks W={W} H={H} fy={FY} c={P.floor} d={P.floorD} />
    <ellipse cx={960} cy={FY + 90} rx={520} ry={55} fill={P.carpet} stroke={INK} strokeWidth={6} />
    <Nightstand x={260} y={FY + 15} s={1.0} t="11:42" />
    {v.lamp !== false && <Glow x={260} y={FY - 330} r={480} ry={340} c={P.amber} op={0.34} />}
    <Glow x={1530} y={320} r={540} ry={400} c={P.moon} op={0.22} />
    <Bed x={1150} y={FY + 25} s={1.06} state={v.bedState || 'slept'} f={f} />
    {v.who === 'child' && <ChildNoah x={v.nx ?? 500} y={FY + 40} k={0.27} f={f} expr={v.expr || 'fear'} mode={v.mode || 'idle'} />}
    {v.who === 'adult' && <AdultNoah x={v.nx ?? 500} y={FY + 45} s={0.25} f={f} view={v.view || 'three'} expr={v.expr || 'fear'} mode={v.mode || 'idle'} />}
    {v.ick === 'pillow' && <Ickbarr x={840} y={FY - 285} s={0.26} f={f} state="toy" angle="three" />}
    {v.ick === 'under' && <Ickbarr x={1150} y={FY + 28} s={0.22} f={f} state="toy" angle="front" />}
    {v.ick === 'standing' && <Ickbarr x={1130} y={FY - 280} s={0.36} f={f} state="awakened" angle={v.angle || 'front'} talk={!!v.talk} />}
    {v.blood && <BloodPool x={840} y={FY - 280} rx={52} ry={14} />}
    <Dark op={v.dark ?? 0.22} />
  </g>
);

// 3. Living room sewing corner: Mom stitching Ickbarr from fabric scraps & striped socks
const sewing: React.FC<SP> = ({ f, v }) => (
  <g>
    <Walls W={W} fy={FY} c="#5a473a" d="#3b2d23" />
    <Blinds x={180} y={140} w={340} h={360} f={f} seed={9} open={0.4} />
    <Frame x={1480} y={190} w={240} h={180} kind={2} />
    <Planks W={W} H={H} fy={FY} c={P.floor} d={P.floorD} />
    {/* sewing table */}
    <rect x={760} y={FY - 290} width={740} height={36} fill="#4c3829" stroke={INK} strokeWidth={8} />
    <rect x={790} y={FY - 254} width={38} height={254} fill="#36261a" stroke={INK} strokeWidth={6} />
    <rect x={1430} y={FY - 254} width={38} height={254} fill="#36261a" stroke={INK} strokeWidth={6} />
    <Glow x={1080} y={240} r={620} ry={480} c={P.amber} op={0.36} />
    <Glow x={350} y={320} r={420} ry={340} c={P.moon} op={0.18} />
    <SewingMachine x={1060} y={FY - 290} s={0.95} f={f} />
    {/* basket of striped & green socks */}
    <path d="M1560,860 L1530,710 H1710 L1680,860Z" fill="#6b543a" stroke={INK} strokeWidth={7} />
    <ellipse cx={1590} cy={705} rx={44} ry={22} fill={P.sockGrn} stroke={INK} strokeWidth={5} />
    <ellipse cx={1650} cy={708} rx={42} ry={22} fill={P.cream} stroke={INK} strokeWidth={5} />
    {/* button tin */}
    <rect x={1310} y={FY - 332} width={110} height={42} rx={8} fill="#8a322d" stroke={INK} strokeWidth={5} />
    <circle cx={1345} cy={FY - 344} r={14} fill={P.cream} stroke={INK} strokeWidth={4} />
    {v.mom !== false && <Person s={MOM} x={540} y={FY + 35} k={0.25} f={f} expr={v.expr || 'neutral'} mode="idle" />}
    {v.child && <ChildNoah x={330} y={FY + 38} k={0.24} f={f} expr="neutral" />}
    {v.ick && <Ickbarr x={1340} y={FY - 285} s={0.25} f={f} state="toy" angle={v.angle || 'three'} />}
    <Dark op={v.dark ?? 0.16} />
  </g>
);

// 4. Bedroom closet door with Ickbarr guarding against shadows
const closet: React.FC<SP> = ({ f, v }) => {
  const crack = v.open ?? 0.18;
  return (
    <g>
      <Walls W={W} fy={FY} c={P.wall} d={P.wallD} />
      <Frame x={220} y={200} w={210} h={160} kind={1} />
      <Planks W={W} H={H} fy={FY} c={P.floor} d={P.floorD} />
      <Glow x={260} y={280} r={460} ry={340} c={P.amber} op={0.25} />
      <Glow x={1560} y={320} r={520} ry={400} c={P.moon} op={0.18} />
      <Door x={960} y={FY + 15} s={1.24} open={crack} c="#6d5d4d" frame={P.trim}
        inner={v.shadow ? (
          <g>
            <ellipse cx={960} cy={FY - 320} rx={90} ry={220} fill="#040308" />
            <circle cx={935} cy={FY - 420} r={9} fill="#e8edf2" />
            <circle cx={985} cy={FY - 420} r={9} fill="#e8edf2" />
          </g>
        ) : undefined}
      />
      <Nightstand x={1540} y={FY + 15} s={1.0} t="12:14" />
      {v.who === 'child' && <ChildNoah x={470} y={FY + 40} k={0.26} f={f} expr={v.expr || 'fear'} />}
      {v.ick !== 'none' && <Ickbarr x={v.ix ?? 960} y={FY + 25} s={0.35} f={f} state={v.state || 'toy'} angle={v.angle || 'front'} />}
      <Dark op={v.dark ?? 0.22} />
    </g>
  );
};

// 5. Bedroom window at night with curtains and Ickbarr pressed against the glass
const bedroomwin: React.FC<SP> = ({ f, v }) => (
  <g>
    <Walls W={W} fy={FY} c={P.wallD} d={P.dk2} />
    <Planks W={W} H={H} fy={FY} c={P.floor} d={P.floorD} />
    <Glow x={960} y={360} r={700} ry={500} c={P.moon} op={0.28} />
    <Blinds x={660} y={120} w={600} h={520} f={f} seed={7} open={0.75}
      outside={
        <g>
          <rect x={640} y={100} width={640} height={560} fill="#0e1424" />
          <circle cx={1120} cy={230} r={62} fill={P.moon} opacity={0.85} />
          {v.faceOut && (
            <g opacity={0.72}>
              <ellipse cx={840} cy={390} rx={68} ry={88} fill="#a6b2c2" stroke={INK} strokeWidth={5} />
              <circle cx={818} cy={374} r={12} fill="#07050a" />
              <circle cx={862} cy={374} r={12} fill="#07050a" />
            </g>
          )}
        </g>
      }
    />
    <Curtain x={610} y={100} h={580} f={f} side={1} c="#4b3540" wind={0.4} />
    <Curtain x={1150} y={100} h={580} f={f} side={1} c="#4b3540" wind={0.4} />
    {v.extraCurtain && <Curtain x={870} y={100} h={580} f={f} side={1} c="#241c28" wind={0.2} />}
    {/* window bench */}
    <rect x={630} y={FY - 190} width={660} height={190} fill="#443226" stroke={INK} strokeWidth={8} />
    <Frame x={220} y={240} w={210} h={160} kind={2} />
    <Frame x={1490} y={240} w={210} h={160} kind={0} />
    {v.ick && <Ickbarr x={960} y={FY - 185} s={0.34} f={f} state={v.state || 'toy'} angle={v.angle || 'three'} />}
    {v.who === 'child' && <ChildNoah x={400} y={FY + 40} k={0.26} f={f} expr="fear" />}
    <Dark op={v.dark ?? 0.2} />
  </g>
);

// 6. Dream world: swirling mist, floating doorframes, ghoul silhouettes, talking Ickbarr
const dreamworld: React.FC<SP> = ({ f, v }) => {
  const t = sf(f, 3);
  return (
    <g>
      <R c="#0d0816" />
      <Glow x={960} y={420} r={820} ry={520} c="#502a68" op={0.45} />
      <Glow x={960} y={760} r={960} ry={340} c="#264a3a" op={0.28} />
      {/* floating crooked doors in dream space */}
      {[280, 1600].map((dx, i) => (
        <g key={i} transform={`translate(${dx},${440 + Math.sin(t / 14 + i) * 24}) rotate(${i === 0 ? -9 : 11})`}>
          <rect x={-110} y={-230} width={220} height={440} fill="#181022" stroke={INK} strokeWidth={8} />
          <rect x={-80} y={-195} width={160} height={160} fill="none" stroke="#4a365e" strokeWidth={5} />
        </g>
      ))}
      {/* swirling fog ellipses */}
      {Array.from({ length: 5 }).map((_, i) => (
        <ellipse key={i} cx={360 + i * 300 + Math.sin(t / 18 + i) * 40} cy={FY - 40 + (i % 2) * 50}
          rx={320} ry={65} fill="#8b7ba6" opacity={0.18} />
      ))}
      {/* lurking dream ghouls */}
      {v.ghouls !== false && [1450, 1650].map((gx, i) => (
        <g key={i} transform={`translate(${gx},${FY - 20 + Math.sin(t / 10 + i) * 14})`}>
          <path d="M-85,0 C-95,-260 -60,-460 0,-490 C60,-460 95,-260 85,0Z" fill="#07050a" stroke="#2c1d3d" strokeWidth={5} />
          <circle cx={-24} cy={-380} r={10} fill="#e8e2d0" />
          <circle cx={24} cy={-380} r={10} fill="#e8e2d0" />
        </g>
      ))}
      {v.who !== 'none' && <ChildNoah x={v.nx ?? 560} y={FY + 25} k={0.27} f={f} expr={v.expr || 'neutral'} mode={v.mode || 'idle'} />}
      {v.ick !== false && (
        <Ickbarr x={v.ix ?? 1020} y={FY + 25} s={v.k ?? 0.44} f={f} state="dream" angle={v.angle || 'three'} talk={!!v.talk} />
      )}
      {v.tooth && (
        <g transform={`translate(780,${560 + Math.sin(t / 8) * 10}) scale(1.6)`}>
          <Glow x={0} y={0} r={80} c={P.amber} op={0.45} />
          <path d="M-18,-20 Q0,-30 18,-20 L13,22 L3,8 L-3,22 L-13,22Z" fill="#f3eee2" stroke={INK} strokeWidth={4} />
        </g>
      )}
      <Dark op={v.dark ?? 0.14} />
    </g>
  );
};

// 7. Teenager's bookshelf & room where Ickbarr sits gathering dust
const bookshelf: React.FC<SP> = ({ f, v }) => (
  <g>
    <Walls W={W} fy={FY} c="#4e4640" d="#352f2b" />
    <Planks W={W} H={H} fy={FY} c={P.floor} d={P.floorD} />
    <Blinds x={220} y={140} w={340} h={380} f={f} seed={11} open={0.35} />
    {v.extraCurtains && <Curtain x={200} y={120} h={460} f={f} side={1} c="#251d2a" wind={0.15} />}
    <Frame x={1480} y={200} w={230} h={170} kind={0} />
    <Glow x={1280} y={480} r={420} ry={340} c={P.amber} op={0.28} />
    <Glow x={390} y={320} r={460} ry={380} c={P.moon} op={0.2} />
    <Bookshelf x={960} y={FY + 15} s={1.08} dusty={v.dusty !== false}>
      {v.ick !== 'none' && <Ickbarr x={0} y={-498} s={0.2} f={f} state={v.state || 'toy'} angle={v.angle || 'front'} />}
    </Bookshelf>
    {v.deskLamp !== false && (
      <g transform="translate(1420,860)">
        <rect x={-160} y={-240} width={320} height={240} fill="#3d2d22" stroke={INK} strokeWidth={7} />
        <path d="M0,-240 V-360 L60,-390" stroke="#222" strokeWidth={12} fill="none" />
        <path d="M20,-390 L100,-420 L120,-350Z" fill="#466252" stroke={INK} strokeWidth={5} />
      </g>
    )}
    {v.who === 'noah' && <AdultNoah x={520} y={FY + 40} s={0.25} f={f} view="three" expr={v.expr || 'neutral'} />}
    <Dark op={v.dark ?? 0.2} />
  </g>
);

// 8. Suburban night road: streetlamp, dark bushes, bicycle, glowing eyes
const bikeroad: React.FC<SP> = ({ f, v }) => {
  const t = sf(f, 3);
  return (
    <g>
      <R c="#0c0f1b" />
      <circle cx={1540} cy={220} r={76} fill={P.moon} opacity={0.8} />
      <Glow x={1540} y={220} r={340} c={P.moon} op={0.2} />
      {/* distant suburban houses */}
      {[120, 620, 1180].map((hx, i) => (
        <g key={i} transform={`translate(${hx},740)`}>
          <rect x={0} y={-240} width={320} height={240} fill="#1d1828" stroke={INK} strokeWidth={7} />
          <path d="M-24,-240 L160,-370 L344,-240Z" fill="#130f1a" stroke={INK} strokeWidth={7} />
          <rect x={60} y={-170} width={75} height={85} fill={i === 1 ? '#d4a652' : '#0f0c14'} stroke={INK} strokeWidth={5} />
        </g>
      ))}
      <rect x={-600} y={740} width={3200} height={420} fill="#20222b" stroke={INK} strokeWidth={6} />
      {/* bushes */}
      {[180, 420, 1480, 1700].map((bx, i) => (
        <ellipse key={i} cx={bx} cy={740} rx={150} ry={95} fill="#16221b" stroke={INK} strokeWidth={7} />
      ))}
      <StreetLamp x={420} y={760} s={0.72} />
      <StreetLamp x={1360} y={760} s={0.72} />
      {/* rabid shadow dogs */}
      {v.dogs !== false && [0, 1].map((i) => (
        <g key={i} transform={`translate(${1260 + i * 240 + Math.sin(t / 4 + i) * 18},${820 + i * 24})`}>
          <path d="M-85,0 L-60,-42 L60,-44 L95,-8 L120,-30 L105,6 L78,10 L75,42 L55,42 L50,8 L-45,10 L-52,44 L-72,44 L-68,6 Z" fill="#08060c" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <path d="M-115,-34 L-85,-58 L-78,-84 L-58,-54 L-45,-78 L-38,-46 L-50,-16 L-125,-12 Z" fill="#08060c" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <circle cx={-82} cy={-38} r={6} fill={P.red} />
          <circle cx={-62} cy={-38} r={6} fill={P.red} />
        </g>
      ))}
      {/* bicycle + Noah */}
      {v.bike !== false && (
        <g transform={`translate(${v.bx ?? 720},845)`}>
          <circle cx={-105} cy={-55} r={55} fill="none" stroke="#8a929e" strokeWidth={8} />
          <circle cx={105} cy={-55} r={55} fill="none" stroke="#8a929e" strokeWidth={8} />
          <path d="M-105,-55 L0,-55 L65,-135 L-45,-135 Z M65,-135 L105,-55" stroke={P.red} strokeWidth={10} fill="none" />
        </g>
      )}
      {v.who !== 'none' && <AdultNoah x={v.nx ?? 560} y={870} s={0.24} f={f} view="three" expr="fear" mode="walk" />}
      <Dark op={v.dark ?? 0.22} />
    </g>
  );
};

// 9. Dark room: failing light switch, slammed door, silhouette of Ickbarr
const darkroom: React.FC<SP> = ({ f, v }) => (
  <g>
    <Walls W={W} fy={FY} c="#1b1522" d="#110d17" />
    <Planks W={W} H={H} fy={FY} c="#221914" d="#140f0c" />
    <Door x={360} y={FY + 15} s={1.2} open={v.doorShut ? 0 : 0.25} c="#3e3128" />
    {/* wall switch plate */}
    <g transform="translate(650,510)">
      <rect x={-32} y={-54} width={64} height={108} rx={6} fill="#cfc6b4" stroke={INK} strokeWidth={5} />
      <rect x={-10} y={-16} width={20} height={32} fill="#8c8374" stroke={INK} strokeWidth={3} />
    </g>
    <Glow x={1480} y={320} r={560} ry={420} c={P.moon} op={0.22} />
    <Blinds x={1280} y={130} w={360} h={390} f={f} seed={3} open={0.45} />
    {v.hand && <Hand x={580} y={515} s={1.05} rot={74} skin={NOAH.skin} shade={NOAH.shade} sleeve={NOAH.robe} sleeveLen={1100} />}
    {v.who === 'noah' && <AdultNoah x={v.nx ?? 520} y={FY + 40} s={0.25} f={f} view="three" expr="fear" mode="shake" />}
    {v.ick && <Ickbarr x={v.ix ?? 1160} y={FY + 20} s={v.k ?? 0.44} f={f} state="awakened" angle={v.angle || 'three'} talk={!!v.talk} />}
    <Dark op={v.dark ?? 0.28} />
  </g>
);

// 10. Nightmare forest vision (softened non-graphic husks + swarming insects + chartreuse lightning)
const hellforest: React.FC<SP> = ({ f, v }) => {
  const t = sf(f, 3);
  const q = rng(13);
  return (
    <g>
      <R c="#0b090e" />
      {/* Chartreuse sky glow behind canopy */}
      <Glow x={960} y={160} r={1100} ry={460} c={v.lightning !== false ? P.chart : '#6d9424'} op={0.28} />
      <Glow x={960} y={840} r={960} ry={300} c="#5a1414" op={0.34} />
      {/* Chartreuse lightning bolt (steady stylized branch bolt, no fast strobe) */}
      {v.lightning !== false && (
        <path d="M1280,-40 L1210,170 L1275,210 L1185,430" stroke={P.chart} strokeWidth={11} fill="none" strokeLinejoin="round" opacity={0.82} />
      )}
      {/* Gnarled trees */}
      {[120, 460, 960, 1460, 1800].map((tx, i) => (
        <g key={i}>
          <path d={`M${tx - 45},920 L${tx - 20},140 L${tx + 25},140 L${tx + 50},920Z`} fill="#140f14" stroke={INK} strokeWidth={7} />
          <path d={`M${tx},240 Q${tx - 160},140 ${tx - 260},180 M${tx},220 Q${tx + 170},120 ${tx + 270},170`} stroke="#140f14" strokeWidth={24} fill="none" />
        </g>
      ))}
      {/* Hanging twisted pale root-sacs (softened non-graphic imagery) */}
      {v.husks !== false && [300, 680, 1140, 1580].map((hx, i) => (
        <g key={i} transform={`translate(${hx},${220 + (i % 2) * 40}) rotate(${Math.sin(t / 16 + i) * 3})`}>
          <path d="M0,-120 V40" stroke="#2d2428" strokeWidth={8} />
          <path d="M-38,40 C-54,120 -34,210 0,245 C34,210 54,120 38,40Z" fill="#70625d" stroke={INK} strokeWidth={6} />
        </g>
      ))}
      <rect x={-600} y={800} width={3200} height={450} fill="#191014" stroke={INK} strokeWidth={6} />
      {/* Swarming insects */}
      {v.insects !== false && Array.from({ length: 24 }).map((_, i) => {
        const ix = -100 + q() * 2100 + Math.sin(t / 4 + i) * 26;
        const iy = 780 + q() * 240 + Math.cos(t / 5 + i) * 10;
        return <ellipse key={i} cx={ix} cy={iy} rx={12} ry={6} fill="#080608" stroke="#3c2618" strokeWidth={2} />;
      })}
      {/* Towering shadow behind Noah */}
      {v.beast && (
        <g transform="translate(1320,860)" opacity={0.9}>
          <path d="M-210,0 C-240,-420 -170,-780 0,-840 C170,-780 240,-420 210,0Z" fill="#050307" />
          <circle cx={-60} cy={-660} r={18} fill={P.red} />
          <circle cx={60} cy={-660} r={18} fill={P.red} />
        </g>
      )}
      {v.who !== 'none' && <AdultNoah x={v.nx ?? 760} y={880} s={0.25} f={f} view="back" expr="fear" mode="shake" />}
      <Dark op={v.dark ?? 0.16} />
    </g>
  );
};

// 11. Teeth collection: pillow, closet keepsake box, glass jar of teeth, shark necklace, alley
const teethstash: React.FC<SP> = ({ f, v }) => {
  const mode = v.mode || 'jar';
  return (
    <g>
      <Walls W={W} fy={720} c="#3e3330" d="#28201e" />
      <rect x={-600} y={720} width={3200} height={500} fill="#463224" stroke={INK} strokeWidth={8} />
      <Glow x={960} y={480} r={700} ry={480} c={P.amber} op={0.3} />
      {mode === 'pillow' && (
        <g transform="translate(960,640)">
          <path d="M-420,40 Q-400,-150 0,-140 Q400,-150 420,40 Q0,90 -420,40Z" fill="#dad5c8" stroke={INK} strokeWidth={8} />
          <BloodPool x={20} y={55} rx={65} ry={18} />
          <path d="M-22,-10 Q0,-22 22,-10 L16,32 L4,12 L-4,32 L-16,32Z" fill="#f3eee2" stroke={INK} strokeWidth={4} />
        </g>
      )}
      {mode === 'closetbox' && (
        <g transform="translate(960,660)">
          <rect x={-260} y={-220} width={520} height={240} fill="#5c4230" stroke={INK} strokeWidth={8} />
          <rect x={-280} y={-280} width={560} height={65} fill="#6e503a" stroke={INK} strokeWidth={8} />
          <TeethJar x={0} y={-20} s={1.1} blood={v.blood !== false} />
        </g>
      )}
      {mode === 'jar' && <TeethJar x={960} y={740} s={1.65} blood={v.blood !== false} />}
      {mode === 'necklace' && (
        <g transform="translate(960,620)">
          <rect x={-360} y={-240} width={720} height={360} rx={18} fill="#2a1e24" stroke={INK} strokeWidth={8} />
          <rect x={-330} y={-210} width={660} height={300} rx={12} fill="#181116" stroke="#4a3842" strokeWidth={4} />
          <path d="M-240,-160 C-200,130 200,130 240,-160" fill="none" stroke="#8a7a68" strokeWidth={12} />
          {[-90, 0, 90].map((nx, i) => (
            <path key={i} transform={`translate(${nx},${58 - Math.abs(nx) * 0.24})`} d="M-24,0 L0,95 L24,0Z" fill="#e8e2d2" stroke={INK} strokeWidth={6} />
          ))}
        </g>
      )}
      {mode === 'alley' && (
        <g>
          <R c="#120f18" />
          <rect x={140} y={-100} width={540} height={960} fill="#25212c" stroke={INK} strokeWidth={8} />
          <rect x={1240} y={-100} width={540} height={960} fill="#25212c" stroke={INK} strokeWidth={8} />
          <rect x={-600} y={760} width={3200} height={420} fill="#2c2d34" stroke={INK} strokeWidth={7} />
          <Glow x={960} y={240} r={460} ry={400} c={P.moon} op={0.22} />
          <AdultNoah x={880} y={880} s={0.25} f={f} view="three" expr="fear" />
        </g>
      )}
      {v.hand && <Hand x={1260} y={560 + Math.sin(sf(f, 3) / 10) * 16} s={1.45} rot={-40} skin={NOAH.skin} shade={NOAH.shade} sleeve={NOAH.robe} sleeveLen={1100} />}
      <Dark op={v.dark ?? 0.16} />
    </g>
  );
};

// 12. Adult bathroom: vanity, mirror, glass of water with dentures
const bathroom: React.FC<SP> = ({ f, v }) => (
  <g>
    <Walls W={W} fy={FY} c="#455052" d="#2d3537" />
    <Planks W={W} H={H} fy={FY} c="#3b3c40" d="#25262a" />
    <LightBar x={760} y={130} w={400} on />
    <Mirror x={720} y={210} w={480} h={340}>
      <rect x={720} y={210} width={480} height={340} fill="#2a3236" />
      {v.ickMirror && (
        <g transform="translate(960,420) scale(0.45)">
          <IckbarrHead f={f} state="ceiling" />
        </g>
      )}
    </Mirror>
    <Vanity x={960} y={FY + 15} s={1.08} f={f} />
    {v.dentures !== false && <TeethJar x={1210} y={FY - 455} s={0.62} dentures />}
    {v.who !== 'none' && <AdultNoah x={v.nx ?? 560} y={FY + 40} s={0.26} f={f} view="three" expr={v.expr || 'fear'} />}
    <Dark op={v.dark ?? 0.16} />
  </g>
);

// 13. Concrete parking garage: dark sedan, dropped keys, hammer, bright red concrete pool (non-graphic)
const garage: React.FC<SP> = ({ f, v }) => {
  const mode = v.mode || 'sedan';
  return (
    <g>
      <Concrete W={W} H={H} fy={FY} />
      <LightBar x={360} y={90} w={460} on />
      <LightBar x={1120} y={90} w={460} on />
      {/* red EXIT sign glow */}
      <rect x={1620} y={140} width={150} height={68} rx={8} fill="#180a0c" stroke={P.red} strokeWidth={5} />
      <text x={1695} y={187} textAnchor="middle" fontFamily="Inter" fontWeight={700} fontSize={36} fill={P.red}>EXIT</text>
      <Glow x={1695} y={175} r={260} c={P.red} op={0.26} />
      {/* concrete pillar */}
      <rect x={220} y={120} width={150} height={FY - 120} fill="#363940" stroke={INK} strokeWidth={8} />
      <rect x={220} y={360} width={150} height={80} fill="#a88e3a" stroke={INK} strokeWidth={4} />
      <text x={295} y={416} textAnchor="middle" fontFamily="Inter" fontWeight={700} fontSize={44} fill={INK}>B2</text>
      <Sedan x={1120} y={FY + 15} s={0.95} lights={mode === 'sedan' ? 1 : 0} tail={1} f={f} />
      {mode === 'keys' && (
        <g>
          <Keys x={960} y={FY + 45} s={1.25} glow />
          <Person s={GARAGE_MAN} x={1360} y={FY + 35} k={0.24} f={f} expr="fear" />
          <AdultNoah x={600} y={FY + 40} s={0.25} f={f} view="three" expr="neutral" mode="walk" />
        </g>
      )}
      {mode === 'walk' && (
        <g>
          <Person s={GARAGE_MAN} x={1260} y={FY + 35} k={0.24} f={f} expr="neutral" />
          <AdultNoah x={520} y={FY + 40} s={0.25} f={f} view="three" expr="neutral" mode="walk" />
        </g>
      )}
      {mode === 'aftermath' && (
        <g>
          <BloodPool x={960} y={FY + 48} rx={210} ry={44} drips />
          <HammerProp x={730} y={FY + 25} s={0.75} rot={68} blood />
          <Keys x={1160} y={FY + 55} s={0.9} />
          {/* loose yellow-stained molars */}
          {[910, 965, 1020].map((tx, i) => (
            <path key={i} transform={`translate(${tx},${FY + 44 + (i % 2) * 14}) scale(1.25)`}
              d="M-10,-12 Q0,-18 10,-12 L8,12 L2,3 L-2,12 L-8,12Z" fill="#dfd29a" stroke={INK} strokeWidth={3} />
          ))}
        </g>
      )}
      <Dark op={v.dark ?? 0.18} />
    </g>
  );
};

// 14. Adult apartment & ceiling corner climax
const apartment: React.FC<SP> = ({ f, v }) => (
  <g>
    <Walls W={W} fy={FY} c="#3d353e" d="#262028" />
    <Planks W={W} H={H} fy={FY} c={P.floor} d={P.floorD} />
    {/* ceiling corner molding */}
    <path d="M0,120 H1920 M1420,0 V860" stroke="#221b24" strokeWidth={12} opacity={0.65} />
    <Door x={300} y={FY + 15} s={1.15} open={v.open ?? 0.2} c="#544236" />
    <Blinds x={1520} y={180} w={300} h={420} f={f} seed={6} open={0.4} />
    <Frame x={820} y={220} w={220} h={160} kind={1} />
    <Glow x={540} y={400} r={460} ry={340} c={P.amber} op={0.28} />
    <Glow x={1440} y={240} r={420} ry={360} c={P.moon} op={0.24} />
    {/* coat rack */}
    <path d="M580,860 V360 M520,860 L580,810 L640,860 M540,410 L580,450 L620,410" stroke="#30221a" strokeWidth={14} fill="none" />
    {v.who !== 'none' && <AdultNoah x={v.nx ?? 760} y={FY + 40} s={0.25} f={f} view={v.view || 'three'} expr={v.expr || 'fear'} />}
    {v.ick !== false && (
      <Ickbarr x={v.ix ?? 1380} y={v.iy ?? 240} s={v.k ?? 0.45} f={f} state={v.state || 'ceiling'} angle={v.angle || 'three'} talk={!!v.talk} />
    )}
    <Dark op={v.dark ?? 0.18} />
  </g>
);

// 15. Close-up face with themed room background (shoulders included, never floating heads)
const faces: React.FC<SP> = ({ f, v }) => {
  const bg = v.bg || 'bedroom';
  return (
    <g>
      {bg === 'bedroom' && <g><Walls W={W} fy={1500} c={P.wall} d={P.wallD} /><Glow x={360} y={600} r={600} c={P.amber} op={0.3} /></g>}
      {bg === 'sewing' && <g><Walls W={W} fy={1500} c="#5a473a" d="#3b2d23" /><Glow x={1480} y={500} r={620} c={P.amber} op={0.32} /></g>}
      {bg === 'forest' && <g><R c="#120d16" /><Glow x={1420} y={320} r={640} c={P.chart} op={0.28} /></g>}
      {bg === 'garage' && <g><Concrete W={W} H={H} fy={1500} /><Glow x={1540} y={320} r={440} c={P.red} op={0.26} /></g>}
      {bg === 'apartment' && <g><Walls W={W} fy={1500} c="#3d353e" d="#262028" /><Glow x={420} y={540} r={560} c={P.moon} op={0.26} /></g>}
      {bg === 'dark' && <R c="#0b0810" />}
      <FaceClose who={v.who || 'noah'} x={v.x ?? 960} y={v.y ?? 540} k={v.k ?? 1.48} f={f}
        expr={v.expr || 'neutral'} rot={v.rot ?? 0} tears={!!v.tears} turn={v.turn ?? 0} glow={v.glow} />
      <Dark op={v.dark ?? 0.14} />
    </g>
  );
};

// 16. Breakfast table (Mom feeding little sister Lily, asking about the missing tooth)
const breakfast: React.FC<SP> = ({ f, v }) => (
  <g>
    <Walls W={W} fy={FY} c="#6a5844" d="#473a2c" />
    <Blinds x={1360} y={140} w={360} h={340} f={f} seed={15} open={0.85} />
    <Frame x={220} y={200} w={210} h={150} kind={2} />
    <Planks W={W} H={H} fy={FY} c="#4b3828" d="#312318" />
    <Glow x={1540} y={310} r={540} ry={420} c="#f6e7bd" op={0.28} />
    <Glow x={880} y={360} r={500} ry={380} c={P.amber} op={0.24} />
    {/* kitchen table */}
    <rect x={600} y={FY - 260} width={760} height={38} fill="#5c422c" stroke={INK} strokeWidth={8} />
    <rect x={640} y={FY - 222} width={36} height={222} fill="#3c2a1b" stroke={INK} strokeWidth={6} />
    <rect x={1280} y={FY - 222} width={36} height={222} fill="#3c2a1b" stroke={INK} strokeWidth={6} />
    <ellipse cx={820} cy={FY - 268} rx={72} ry={16} fill="#e6e1d4" stroke={INK} strokeWidth={5} />
    <ellipse cx={1120} cy={FY - 268} rx={68} ry={15} fill="#e6e1d4" stroke={INK} strokeWidth={5} />
    <Person s={MOM} x={1180} y={FY + 35} k={0.24} f={f} expr={v.mexpr || 'speak'} />
    <Person s={CAST.lily} x={1380} y={FY + 40} k={0.23} f={f} expr="neutral" />
    {v.who !== 'none' && <ChildNoah x={720} y={FY + 40} k={0.25} f={f} expr={v.expr || 'neutral'} />}
    <Dark op={v.dark ?? 0.12} />
  </g>
);

// 17. House hallway / front foyer (bursting in from biking, dark doorway ahead)
const hallway: React.FC<SP> = ({ f, v }) => (
  <g>
    <Walls W={W} fy={FY} c="#3e3338" d="#271f24" />
    <Frame x={240} y={220} w={190} h={160} kind={1} />
    <Frame x={1480} y={220} w={190} h={160} kind={0} />
    <Planks W={W} H={H} fy={FY} c={P.floor} d={P.floorD} />
    <rect x={760} y={FY + 10} width={400} height={190} fill={P.carpet} stroke={INK} strokeWidth={6} />
    <Door x={960} y={FY + 15} s={1.18} open={v.open ?? 0.35} c="#4c382c" />
    <Glow x={960} y={260} r={460} ry={380} c={P.amber} op={0.24} />
    {v.ick && <Ickbarr x={v.ix ?? 960} y={FY + 25} s={0.3} f={f} state={v.state || 'awakened'} angle="three" />}
    {v.who !== 'none' && <AdultNoah x={v.nx ?? 620} y={FY + 40} s={0.25} f={f} view="three" expr={v.expr || 'fear'} mode="walk" />}
    <Dark op={v.dark ?? 0.22} />
  </g>
);

// 18. Dedicated ceiling-corner upward view (popcorn ceiling molding + clinging Ickbarr)
const ceilingcorner: React.FC<SP> = ({ f, v }) => (
  <g>
    <Walls W={W} fy={1020} c="#251d2a" d="#18121c" />
    <path d="M0,210 L960,90 L1920,210" stroke="#120c16" strokeWidth={18} fill="none" />
    <path d="M960,90 V1080" stroke="#120c16" strokeWidth={14} />
    <Glow x={960} y={360} r={540} ry={360} c={P.moon} op={0.22} />
    <Ickbarr x={v.ix ?? 960} y={v.iy ?? 340} s={v.k ?? 0.56} f={f} state="ceiling" angle={v.angle || 'front'} talk={!!v.talk} />
    <Dark op={v.dark ?? 0.18} />
  </g>
);

// Credit card
const qcard: React.FC<SP> = () => (
  <g>
    <R c="#08060d" />
    <Glow x={960} y={540} r={760} ry={420} c="#2c1d34" op={0.5} />
    <rect x={280} y={240} width={1360} height={600} rx={24} fill="#14101b" stroke={P.cream} strokeWidth={5} strokeDasharray="18 14" />
    <text x={960} y={470} textAnchor="middle" fontFamily="Lora, Georgia, serif" fontWeight={700} fontSize={54} fill={P.cream}>
      Inspired by "Ickbarr Bigelsteine"
    </text>
    <text x={960} y={555} textAnchor="middle" fontFamily="Lora, Georgia, serif" fontWeight={700} fontSize={40} fill={P.red}>
      Written by Stephan D. Harris
    </text>
    <text x={960} y={645} textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontWeight={600} fontSize={26} fill="#9f98a6">
      Non-graphic 2D paper-cutout adaptation · Scroll Kaos
    </text>
  </g>
);

// Punchy 7s End Screen with YouTube end-screen element zones on right
const end: React.FC<SP> = ({ f }) => (
  <g>
    <R c="#07050b" />
    <Glow x={480} y={420} r={620} ry={420} c="#361c2e" op={0.45} />
    <text x={110} y={240} fontFamily="Lora, Georgia, serif" fontWeight={700} fontSize={64} fill={P.cream}>
      {QUESTION}
    </text>
    <text x={110} y={325} fontFamily="Inter, Arial, sans-serif" fontWeight={700} fontSize={28} letterSpacing={8} fill={P.red}>
      SCROLL KAOS
    </text>
    <AdultNoah x={300} y={930} s={0.2} f={f} view="three" expr="fear" />
    <Ickbarr x={560} y={920} s={0.28} f={f} state="awakened" angle="three" />
    {/* YouTube End-Screen safe boxes (right column + subscribe circle) */}
    <rect x={1180} y={150} width={620} height={349} rx={18} fill="#120e18" stroke="#3b3044" strokeWidth={4} />
    <text x={1490} y={335} textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontWeight={600} fontSize={24} fill="#8a8294">NEXT HORROR STORY</text>
    <rect x={1180} y={580} width={620} height={349} rx={18} fill="#120e18" stroke="#3b3044" strokeWidth={4} />
    <text x={1490} y={765} textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontWeight={600} fontSize={24} fill="#8a8294">WATCH FULL PLAYLIST</text>
    <circle cx={780} cy={890} r={120} fill="#16111e" stroke={P.red} strokeWidth={5} />
    <text x={780} y={898} textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontWeight={700} fontSize={24} fill={P.cream}>SUBSCRIBE</text>
  </g>
);

export const SETS: Record<string, React.FC<SP>> = {
  ickstill, kidbed, sewing, closet, bedroomwin, dreamworld, bookshelf,
  bikeroad, darkroom, hellforest, teethstash, bathroom, garage, apartment,
  faces, breakfast, hallway, ceilingcorner, qcard, end,
};
