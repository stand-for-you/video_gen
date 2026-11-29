import React from 'react';
import { INK, Hand, rng } from './Kit';
import { sf } from './Beast';
import { Walls, Planks, Door, Blinds, Bed, Nightstand, Frame, Vanity, Mirror, LightBar, Curtain, Sedan, Concrete, StreetLamp, Keys, R, Glow } from './IH';
import { P, ChildNoah, AdultNoah, Person, FaceClose, Ickbarr, IckbarrHead, SewingMachine, Bookshelf, TeethJar, BloodPool, HammerProp, NOAH, MOM, GARAGE_MAN } from './IK';
import { CAST } from './Cast';
const QUESTION = 'Would you have fed him?';

// ===== 9:16 NATIVE scene sets (1080x1920) for Kit (m) "Ickbarr Bigelsteine". Must NEVER import SetsL.tsx.
export const W = 1080, H = 1920;
type SP = { f: number; v: any };
const FY = 1360;
const Dark: React.FC<{ op?: number }> = ({ op = 0.22 }) => <R c="#06040a" op={op} />;

// 1. Ickbarr character spotlight (vertical composition, centered in y 420..1360 safe zone)
const ickstill: React.FC<SP> = ({ f, v }) => {
  const st = v.state || 'awakened';
  const ang = v.angle || 'front';
  return (
    <g>
      <Walls W={W} fy={FY} c={P.dk2} d={P.dk} />
      <Blinds x={660} y={240} w={320} h={420} f={f} seed={4} open={0.45} />
      <Frame x={90} y={310} w={210} h={160} kind={1} />
      <Planks W={W} H={H} fy={FY} c={P.floor} d={P.floorD} />
      <Glow x={820} y={450} r={460} ry={420} c={P.moon} op={0.22} />
      <Glow x={v.x ?? 540} y={v.y ?? 880} r={440} ry={420} c={st === 'awakened' ? '#92b89a' : P.amber} op={0.2} />
      {v.headOnly ? (
        <Ickbarr x={v.x ?? 540} y={(v.y ?? 780) + 1150 * (v.k ?? 1.2)} s={v.k ?? 1.2} f={f} state={st === 'ceiling' ? 'awakened' : st} angle={ang} talk={!!v.talk} />
      ) : (
        <Ickbarr x={v.x ?? 540} y={v.y ?? FY + 20} s={v.k ?? 0.62} f={f} state={st} angle={ang} talk={!!v.talk} />
      )}
      {v.blood && <BloodPool x={540} y={FY + 40} rx={130} ry={28} />}
      <Dark op={v.dark ?? 0.16} />
    </g>
  );
};

// 2. Childhood bedroom (tall walls, window above bed, nightstand + lamp, folded blankets)
const kidbed: React.FC<SP> = ({ f, v }) => (
  <g>
    <Walls W={W} fy={FY} c={P.wall} d={P.wallD} />
    <Blinds x={560} y={240} w={400} h={400} f={f} seed={2} open={v.openWin ? 0.65 : 0.35} />
    {v.faceOut && (
      <g opacity={0.72}>
        <ellipse cx={760} cy={430} rx={58} ry={76} fill="#cbd4de" stroke={INK} strokeWidth={5} />
        <circle cx={738} cy={415} r={10} fill="#0a070d" />
        <circle cx={782} cy={415} r={10} fill="#0a070d" />
      </g>
    )}
    <Frame x={110} y={320} w={210} h={160} kind={0} />
    <Planks W={W} H={H} fy={FY} c={P.floor} d={P.floorD} />
    <ellipse cx={540} cy={FY + 120} rx={420} ry={58} fill={P.carpet} stroke={INK} strokeWidth={6} />
    <Nightstand x={150} y={FY + 15} s={0.85} t="11:42" />
    {v.lamp !== false && <Glow x={150} y={FY - 300} r={420} ry={340} c={P.amber} op={0.34} />}
    <Glow x={760} y={440} r={440} ry={400} c={P.moon} op={0.22} />
    <Bed x={670} y={FY + 20} s={0.84} state={v.bedState || 'slept'} f={f} />
    {v.who === 'child' && <ChildNoah x={v.nx ?? 890} y={FY + 45} k={0.25} f={f} expr={v.expr || 'fear'} mode={v.mode || 'idle'} />}
    {v.who === 'adult' && <AdultNoah x={v.nx ?? 890} y={FY + 45} s={0.24} f={f} view={v.view || 'three'} expr={v.expr || 'fear'} mode={v.mode || 'idle'} />}
    {v.ick === 'pillow' && <Ickbarr x={470} y={FY - 220} s={0.24} f={f} state="toy" angle="three" />}
    {v.ick === 'under' && <Ickbarr x={670} y={FY + 30} s={0.22} f={f} state="toy" angle="front" />}
    {v.ick === 'standing' && <Ickbarr x={670} y={FY - 210} s={0.35} f={f} state="awakened" angle={v.angle || 'front'} talk={!!v.talk} />}
    {v.blood && <BloodPool x={470} y={FY - 215} rx={52} ry={14} />}
    <Dark op={v.dark ?? 0.22} />
  </g>
);

// 3. Sewing corner (vertical framing: Mom + sewing table + sock basket)
const sewing: React.FC<SP> = ({ f, v }) => (
  <g>
    <Walls W={W} fy={FY} c="#5a473a" d="#3b2d23" />
    <Blinds x={100} y={240} w={300} h={360} f={f} seed={9} open={0.4} />
    <Frame x={680} y={280} w={230} h={170} kind={2} />
    <Planks W={W} H={H} fy={FY} c={P.floor} d={P.floorD} />
    <rect x={340} y={FY - 280} width={640} height={36} fill="#4c3829" stroke={INK} strokeWidth={8} />
    <rect x={370} y={FY - 244} width={36} height={244} fill="#36261a" stroke={INK} strokeWidth={6} />
    <rect x={920} y={FY - 244} width={36} height={244} fill="#36261a" stroke={INK} strokeWidth={6} />
    <Glow x={580} y={640} r={540} ry={480} c={P.amber} op={0.36} />
    <SewingMachine x={600} y={FY - 280} s={0.82} f={f} />
    <path d="M890,1360 L865,1235 H1015 L990,1360Z" fill="#6b543a" stroke={INK} strokeWidth={7} />
    <ellipse cx={915} cy={1230} rx={36} ry={18} fill={P.sockGrn} stroke={INK} strokeWidth={5} />
    <ellipse cx={965} cy={1232} rx={36} ry={18} fill={P.cream} stroke={INK} strokeWidth={5} />
    {v.mom !== false && <Person s={MOM} x={200} y={FY + 35} k={0.24} f={f} expr={v.expr || 'neutral'} />}
    {v.ick && <Ickbarr x={840} y={FY - 275} s={0.23} f={f} state="toy" angle={v.angle || 'three'} />}
    <Dark op={v.dark ?? 0.16} />
  </g>
);

// 4. Closet door
const closet: React.FC<SP> = ({ f, v }) => (
  <g>
    <Walls W={W} fy={FY} c={P.wall} d={P.wallD} />
    <Frame x={110} y={290} w={210} h={160} kind={1} />
    <Planks W={W} H={H} fy={FY} c={P.floor} d={P.floorD} />
    <Glow x={220} y={420} r={420} ry={340} c={P.amber} op={0.25} />
    <Glow x={820} y={560} r={420} ry={360} c={P.moon} op={0.18} />
    <Door x={580} y={FY + 15} s={1.18} open={v.open ?? 0.18} c="#6d5d4d" frame={P.trim}
      inner={v.shadow ? (
        <g>
          <ellipse cx={580} cy={FY - 300} rx={86} ry={210} fill="#040308" />
          <circle cx={555} cy={FY - 395} r={9} fill="#e8edf2" />
          <circle cx={605} cy={FY - 395} r={9} fill="#e8edf2" />
        </g>
      ) : undefined}
    />
    <Nightstand x={910} y={FY + 15} s={0.85} t="12:14" />
    {v.who === 'child' && <ChildNoah x={250} y={FY + 40} k={0.26} f={f} expr={v.expr || 'fear'} />}
    {v.ick !== 'none' && <Ickbarr x={v.ix ?? 580} y={FY + 25} s={0.34} f={f} state={v.state || 'toy'} angle={v.angle || 'front'} />}
    <Dark op={v.dark ?? 0.22} />
  </g>
);

// 5. Bedroom window
const bedroomwin: React.FC<SP> = ({ f, v }) => (
  <g>
    <Walls W={W} fy={FY} c={P.wallD} d={P.dk2} />
    <Planks W={W} H={H} fy={FY} c={P.floor} d={P.floorD} />
    <Glow x={540} y={640} r={540} ry={480} c={P.moon} op={0.28} />
    <Blinds x={220} y={320} w={640} h={580} f={f} seed={7} open={0.75}
      outside={
        <g>
          <rect x={200} y={300} width={680} height={620} fill="#0e1424" />
          <circle cx={720} cy={430} r={62} fill={P.moon} opacity={0.85} />
          {v.faceOut && (
            <g opacity={0.72}>
              <ellipse cx={420} cy={590} rx={68} ry={88} fill="#a6b2c2" stroke={INK} strokeWidth={5} />
              <circle cx={398} cy={574} r={12} fill="#07050a" />
              <circle cx={442} cy={574} r={12} fill="#07050a" />
            </g>
          )}
        </g>
      }
    />
    <Curtain x={175} y={300} h={640} f={f} side={1} c="#4b3540" wind={0.4} />
    <Curtain x={735} y={300} h={640} f={f} side={1} c="#4b3540" wind={0.4} />
    {v.extraCurtain && <Curtain x={450} y={300} h={640} f={f} side={1} c="#241c28" wind={0.2} />}
    <rect x={200} y={FY - 220} width={680} height={220} fill="#443226" stroke={INK} strokeWidth={8} />
    {v.ick && <Ickbarr x={540} y={FY - 215} s={0.34} f={f} state={v.state || 'toy'} angle={v.angle || 'three'} />}
    {v.who === 'child' && <ChildNoah x={220} y={FY + 40} k={0.26} f={f} expr="fear" />}
    <Dark op={v.dark ?? 0.2} />
  </g>
);

// 6. Dream world
const dreamworld: React.FC<SP> = ({ f, v }) => {
  const t = sf(f, 3);
  return (
    <g>
      <R c="#0d0816" />
      <Glow x={540} y={760} r={640} ry={580} c="#502a68" op={0.45} />
      <Glow x={540} y={1240} r={620} ry={340} c="#264a3a" op={0.28} />
      {[160, 910].map((dx, i) => (
        <g key={i} transform={`translate(${dx},${560 + Math.sin(t / 14 + i) * 24}) rotate(${i === 0 ? -9 : 11})`}>
          <rect x={-95} y={-200} width={190} height={380} fill="#181022" stroke={INK} strokeWidth={8} />
          <rect x={-70} y={-170} width={140} height={140} fill="none" stroke="#4a365e" strokeWidth={5} />
        </g>
      ))}
      {Array.from({ length: 4 }).map((_, i) => (
        <ellipse key={i} cx={220 + i * 220 + Math.sin(t / 18 + i) * 35} cy={FY - 20 + (i % 2) * 40}
          rx={260} ry={58} fill="#8b7ba6" opacity={0.18} />
      ))}
      {v.ghouls !== false && [820, 950].map((gx, i) => (
        <g key={i} transform={`translate(${gx},${FY - 40 + Math.sin(t / 10 + i) * 14})`}>
          <path d="M-75,0 C-85,-240 -52,-420 0,-450 C52,-420 85,-240 75,0Z" fill="#07050a" stroke="#2c1d3d" strokeWidth={5} />
          <circle cx={-20} cy={-350} r={9} fill="#e8e2d0" />
          <circle cx={20} cy={-350} r={9} fill="#e8e2d0" />
        </g>
      ))}
      {v.who !== 'none' && <ChildNoah x={v.nx ?? 300} y={FY + 20} k={0.27} f={f} expr={v.expr || 'neutral'} />}
      {v.ick !== false && <Ickbarr x={v.ix ?? 640} y={FY + 20} s={v.k ?? 0.45} f={f} state="dream" angle={v.angle || 'three'} talk={!!v.talk} />}
      {v.tooth && (
        <g transform={`translate(490,${780 + Math.sin(t / 8) * 10}) scale(1.7)`}>
          <Glow x={0} y={0} r={80} c={P.amber} op={0.45} />
          <path d="M-18,-20 Q0,-30 18,-20 L13,22 L3,8 L-3,22 L-13,22Z" fill="#f3eee2" stroke={INK} strokeWidth={4} />
        </g>
      )}
      <Dark op={v.dark ?? 0.14} />
    </g>
  );
};

// 7. Bookshelf
const bookshelf: React.FC<SP> = ({ f, v }) => (
  <g>
    <Walls W={W} fy={FY} c="#4e4640" d="#352f2b" />
    <Planks W={W} H={H} fy={FY} c={P.floor} d={P.floorD} />
    <Blinds x={110} y={240} w={290} h={360} f={f} seed={11} open={0.35} />
    {v.extraCurtains && <Curtain x={90} y={220} h={460} f={f} side={1} c="#251d2a" wind={0.15} />}
    <Glow x={760} y={640} r={420} ry={340} c={P.amber} op={0.28} />
    <Glow x={255} y={420} r={420} ry={360} c={P.moon} op={0.2} />
    <Bookshelf x={600} y={FY + 15} s={1.04} dusty={v.dusty !== false}>
      {v.ick !== 'none' && <Ickbarr x={0} y={-498} s={0.2} f={f} state={v.state || 'toy'} angle={v.angle || 'front'} />}
    </Bookshelf>
    {v.who === 'noah' && <AdultNoah x={250} y={FY + 40} s={0.25} f={f} view="three" expr={v.expr || 'neutral'} />}
    <Dark op={v.dark ?? 0.2} />
  </g>
);

// 8. Suburban night street
const bikeroad: React.FC<SP> = ({ f, v }) => {
  const t = sf(f, 3);
  return (
    <g>
      <R c="#0c0f1b" />
      <circle cx={820} cy={340} r={74} fill={P.moon} opacity={0.82} />
      <Glow x={820} y={340} r={340} c={P.moon} op={0.2} />
      {[80, 560].map((hx, i) => (
        <g key={i} transform={`translate(${hx},1160)`}>
          <rect x={0} y={-240} width={340} height={240} fill="#1d1828" stroke={INK} strokeWidth={7} />
          <path d="M-24,-240 L170,-370 L364,-240Z" fill="#130f1a" stroke={INK} strokeWidth={7} />
          <rect x={60} y={-170} width={75} height={85} fill={i === 1 ? '#d4a652' : '#0f0c14'} stroke={INK} strokeWidth={5} />
        </g>
      ))}
      <rect x={-200} y={1160} width={1480} height={860} fill="#20222b" stroke={INK} strokeWidth={6} />
      {[140, 940].map((bx, i) => (
        <ellipse key={i} cx={bx} cy={1160} rx={150} ry={95} fill="#16221b" stroke={INK} strokeWidth={7} />
      ))}
      <StreetLamp x={220} y={1180} s={0.82} />
      {v.dogs !== false && [0, 1].map((i) => (
        <g key={i} transform={`translate(${760 + i * 165 + Math.sin(t / 4 + i) * 16},${1275 + i * 28})`}>
          <path d="M-75,0 L-50,-38 L52,-40 L84,-8 L104,-26 L92,6 L68,10 L65,38 L46,38 L42,8 L-38,10 L-44,40 L-62,40 L-58,6 Z" fill="#08060c" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <path d="M-100,-30 L-72,-52 L-66,-76 L-48,-48 L-36,-70 L-30,-40 L-42,-14 L-110,-10 Z" fill="#08060c" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <circle cx={-70} cy={-34} r={6} fill={P.red} />
          <circle cx={-52} cy={-34} r={6} fill={P.red} />
        </g>
      ))}
      {v.bike !== false && (
        <g transform="translate(420,1310)">
          <circle cx={-95} cy={-50} r={50} fill="none" stroke="#8a929e" strokeWidth={8} />
          <circle cx={95} cy={-50} r={50} fill="none" stroke="#8a929e" strokeWidth={8} />
          <path d="M-95,-50 L0,-50 L60,-125 L-40,-125 Z M60,-125 L95,-50" stroke={P.red} strokeWidth={10} fill="none" />
        </g>
      )}
      {v.who !== 'none' && <AdultNoah x={250} y={1340} s={0.24} f={f} view="three" expr="fear" mode="walk" />}
      <Dark op={v.dark ?? 0.22} />
    </g>
  );
};

// 9. Dark bedroom switch & door
const darkroom: React.FC<SP> = ({ f, v }) => (
  <g>
    <Walls W={W} fy={FY} c="#1b1522" d="#110d17" />
    <Planks W={W} H={H} fy={FY} c="#221914" d="#140f0c" />
    <Door x={250} y={FY + 15} s={1.1} open={v.doorShut ? 0 : 0.22} c="#3e3128" />
    <g transform="translate(460,820)">
      <rect x={-32} y={-54} width={64} height={108} rx={6} fill="#cfc6b4" stroke={INK} strokeWidth={5} />
      <rect x={-10} y={-16} width={20} height={32} fill="#8c8374" stroke={INK} strokeWidth={3} />
    </g>
    <Glow x={820} y={500} r={460} ry={420} c={P.moon} op={0.24} />
    <Blinds x={680} y={260} w={300} h={420} f={f} seed={3} open={0.45} />
    {v.hand && <Hand x={395} y={825} s={1.0} rot={74} skin={NOAH.skin} shade={NOAH.shade} sleeve={NOAH.robe} sleeveLen={1100} />}
    {v.who === 'noah' && <AdultNoah x={v.nx ?? 300} y={FY + 40} s={0.25} f={f} view="three" expr="fear" mode="shake" />}
    {v.ick && <Ickbarr x={v.ix ?? 740} y={FY + 20} s={v.k ?? 0.44} f={f} state="awakened" angle={v.angle || 'three'} talk={!!v.talk} />}
    <Dark op={v.dark ?? 0.28} />
  </g>
);

// 10. Nightmare forest
const hellforest: React.FC<SP> = ({ f, v }) => {
  const t = sf(f, 3);
  const q = rng(13);
  return (
    <g>
      <R c="#0b090e" />
      <Glow x={540} y={360} r={740} ry={460} c={v.lightning !== false ? P.chart : '#6d9424'} op={0.28} />
      <Glow x={540} y={1320} r={640} ry={320} c="#5a1414" op={0.34} />
      {v.lightning !== false && (
        <path d="M740,120 L670,340 L735,385 L645,620" stroke={P.chart} strokeWidth={11} fill="none" strokeLinejoin="round" opacity={0.82} />
      )}
      {[120, 540, 960].map((tx, i) => (
        <g key={i}>
          <path d={`M${tx - 42},1400 L${tx - 18},220 L${tx + 22},220 L${tx + 46},1400Z`} fill="#140f14" stroke={INK} strokeWidth={7} />
          <path d={`M${tx},360 Q${tx - 150},240 ${tx - 240},280 M${tx},340 Q${tx + 150},220 ${tx + 240},270`} stroke="#140f14" strokeWidth={22} fill="none" />
        </g>
      ))}
      {v.husks !== false && [260, 540, 820].map((hx, i) => (
        <g key={i} transform={`translate(${hx},${390 + (i % 2) * 50}) rotate(${Math.sin(t / 16 + i) * 3})`}>
          <path d="M0,-120 V40" stroke="#2d2428" strokeWidth={8} />
          <path d="M-38,40 C-54,120 -34,210 0,245 C34,210 54,120 38,40Z" fill="#70625d" stroke={INK} strokeWidth={6} />
        </g>
      ))}
      <rect x={-200} y={1280} width={1480} height={760} fill="#191014" stroke={INK} strokeWidth={6} />
      {v.insects !== false && Array.from({ length: 18 }).map((_, i) => {
        const ix = 40 + q() * 1000 + Math.sin(t / 4 + i) * 22;
        const iy = 1240 + q() * 240 + Math.cos(t / 5 + i) * 10;
        return <ellipse key={i} cx={ix} cy={iy} rx={12} ry={6} fill="#080608" stroke="#3c2618" strokeWidth={2} />;
      })}
      {v.beast && (
        <g transform="translate(760,1360)" opacity={0.9}>
          <path d="M-190,0 C-220,-420 -160,-760 0,-820 C160,-760 220,-420 190,0Z" fill="#050307" />
          <circle cx={-54} cy={-640} r={17} fill={P.red} />
          <circle cx={54} cy={-640} r={17} fill={P.red} />
        </g>
      )}
      {v.who !== 'none' && <AdultNoah x={v.nx ?? 380} y={1360} s={0.25} f={f} view="back" expr="fear" mode="shake" />}
      <Dark op={v.dark ?? 0.16} />
    </g>
  );
};

// 11. Teeth collection
const teethstash: React.FC<SP> = ({ f, v }) => {
  const mode = v.mode || 'jar';
  return (
    <g>
      <Walls W={W} fy={1140} c="#3e3330" d="#28201e" />
      <rect x={-200} y={1140} width={1480} height={900} fill="#463224" stroke={INK} strokeWidth={8} />
      <Glow x={540} y={840} r={540} ry={480} c={P.amber} op={0.3} />
      {mode === 'pillow' && (
        <g transform="translate(540,1040)">
          <path d="M-360,40 Q-340,-140 0,-130 Q340,-140 360,40 Q0,85 -360,40Z" fill="#dad5c8" stroke={INK} strokeWidth={8} />
          <BloodPool x={20} y={55} rx={65} ry={18} />
          <path d="M-22,-10 Q0,-22 22,-10 L16,32 L4,12 L-4,32 L-16,32Z" fill="#f3eee2" stroke={INK} strokeWidth={4} />
        </g>
      )}
      {mode === 'closetbox' && (
        <g transform="translate(540,1060)">
          <rect x={-240} y={-210} width={480} height={220} fill="#5c4230" stroke={INK} strokeWidth={8} />
          <rect x={-260} y={-270} width={520} height={60} fill="#6e503a" stroke={INK} strokeWidth={8} />
          <TeethJar x={0} y={-20} s={1.05} blood={v.blood !== false} />
        </g>
      )}
      {mode === 'jar' && <TeethJar x={540} y={1140} s={1.55} blood={v.blood !== false} />}
      {mode === 'necklace' && (
        <g transform="translate(540,960)">
          <rect x={-320} y={-220} width={640} height={340} rx={18} fill="#2a1e24" stroke={INK} strokeWidth={8} />
          <rect x={-295} y={-195} width={590} height={290} rx={12} fill="#181116" stroke="#4a3842" strokeWidth={4} />
          <path d="M-220,-150 C-180,120 180,120 220,-150" fill="none" stroke="#8a7a68" strokeWidth={12} />
          {[-85, 0, 85].map((nx, i) => (
            <path key={i} transform={`translate(${nx},${52 - Math.abs(nx) * 0.24})`} d="M-24,0 L0,95 L24,0Z" fill="#e8e2d2" stroke={INK} strokeWidth={6} />
          ))}
        </g>
      )}
      {mode === 'alley' && (
        <g>
          <R c="#120f18" />
          <rect x={-60} y={0} width={360} height={1340} fill="#25212c" stroke={INK} strokeWidth={8} />
          <rect x={780} y={0} width={360} height={1340} fill="#25212c" stroke={INK} strokeWidth={8} />
          <rect x={-200} y={1280} width={1480} height={740} fill="#2c2d34" stroke={INK} strokeWidth={7} />
          <Glow x={540} y={420} r={420} ry={400} c={P.moon} op={0.22} />
          <AdultNoah x={540} y={1340} s={0.25} f={f} view="three" expr="fear" />
        </g>
      )}
      {v.hand && <Hand x={790} y={960 + Math.sin(sf(f, 3) / 10) * 16} s={1.35} rot={-40} skin={NOAH.skin} shade={NOAH.shade} sleeve={NOAH.robe} sleeveLen={1100} />}
      <Dark op={v.dark ?? 0.16} />
    </g>
  );
};

// 12. Bathroom
const bathroom: React.FC<SP> = ({ f, v }) => (
  <g>
    <Walls W={W} fy={FY} c="#455052" d="#2d3537" />
    <Planks W={W} H={H} fy={FY} c="#3b3c40" d="#25262a" />
    <LightBar x={340} y={320} w={400} on />
    <Mirror x={300} y={400} w={480} h={340}>
      <rect x={300} y={400} width={480} height={340} fill="#2a3236" />
      {v.ickMirror && (
        <g transform="translate(540,610) scale(0.45)">
          <IckbarrHead f={f} state="ceiling" />
        </g>
      )}
    </Mirror>
    <Vanity x={540} y={FY + 15} s={1.02} f={f} />
    {v.dentures !== false && <TeethJar x={770} y={FY - 430} s={0.62} dentures />}
    {v.who !== 'none' && <AdultNoah x={v.nx ?? 300} y={FY + 40} s={0.25} f={f} view="three" expr={v.expr || 'fear'} />}
    <Dark op={v.dark ?? 0.16} />
  </g>
);

// 13. Concrete parking garage
const garage: React.FC<SP> = ({ f, v }) => {
  const mode = v.mode || 'sedan';
  return (
    <g>
      <Concrete W={W} H={H} fy={FY} />
      <LightBar x={160} y={240} w={340} on />
      <LightBar x={580} y={240} w={340} on />
      <rect x={800} y={320} width={150} height={68} rx={8} fill="#180a0c" stroke={P.red} strokeWidth={5} />
      <text x={875} y={367} textAnchor="middle" fontFamily="Inter" fontWeight={700} fontSize={36} fill={P.red}>EXIT</text>
      <Glow x={875} y={355} r={240} c={P.red} op={0.28} />
      <rect x={80} y={260} width={140} height={FY - 260} fill="#363940" stroke={INK} strokeWidth={8} />
      <rect x={80} y={600} width={140} height={80} fill="#a88e3a" stroke={INK} strokeWidth={4} />
      <text x={150} y={656} textAnchor="middle" fontFamily="Inter" fontWeight={700} fontSize={42} fill={INK}>B2</text>
      <Sedan x={580} y={FY + 15} s={0.72} lights={mode === 'sedan' ? 1 : 0} tail={1} f={f} />
      {mode === 'keys' && (
        <g>
          <Keys x={540} y={FY + 55} s={1.15} glow />
          <Person s={GARAGE_MAN} x={790} y={FY + 35} k={0.24} f={f} expr="fear" />
          <AdultNoah x={300} y={FY + 40} s={0.25} f={f} view="three" expr="neutral" mode="walk" />
        </g>
      )}
      {mode === 'walk' && (
        <g>
          <Person s={GARAGE_MAN} x={780} y={FY + 35} k={0.24} f={f} expr="neutral" />
          <AdultNoah x={280} y={FY + 40} s={0.25} f={f} view="three" expr="neutral" mode="walk" />
        </g>
      )}
      {mode === 'aftermath' && (
        <g>
          <BloodPool x={540} y={FY + 55} rx={190} ry={42} drips />
          <HammerProp x={330} y={FY + 30} s={0.72} rot={68} blood />
          <Keys x={740} y={FY + 60} s={0.85} />
          {[490, 545, 600].map((tx, i) => (
            <path key={i} transform={`translate(${tx},${FY + 52 + (i % 2) * 14}) scale(1.25)`}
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
    <path d="M0,260 H1080 M790,0 V1360" stroke="#221b24" strokeWidth={12} opacity={0.65} />
    <Door x={230} y={FY + 15} s={1.05} open={v.open ?? 0.2} c="#544236" />
    <Blinds x={780} y={400} w={250} h={420} f={f} seed={6} open={0.4} />
    <Glow x={440} y={700} r={420} ry={340} c={P.amber} op={0.28} />
    <Glow x={760} y={420} r={420} ry={360} c={P.moon} op={0.24} />
    <path d="M440,1360 V780 M390,1360 L440,1310 L490,1360 M400,830 L440,870 L480,830" stroke="#30221a" strokeWidth={14} fill="none" />
    {v.who !== 'none' && <AdultNoah x={v.nx ?? 480} y={FY + 40} s={0.25} f={f} view={v.view || 'three'} expr={v.expr || 'fear'} />}
    {v.ick !== false && (
      <Ickbarr x={v.ix ?? 750} y={v.iy ?? 440} s={v.k ?? 0.44} f={f} state={v.state || 'ceiling'} angle={v.angle || 'three'} talk={!!v.talk} />
    )}
    <Dark op={v.dark ?? 0.18} />
  </g>
);

// 15. Close-up face (centered at y ~760 so never behind top recap banner or bottom captions!)
const faces: React.FC<SP> = ({ f, v }) => {
  const bg = v.bg || 'bedroom';
  return (
    <g>
      {bg === 'bedroom' && <g><Walls W={W} fy={1580} c={P.wall} d={P.wallD} /><Glow x={220} y={640} r={540} c={P.amber} op={0.3} /></g>}
      {bg === 'sewing' && <g><Walls W={W} fy={1580} c="#5a473a" d="#3b2d23" /><Glow x={860} y={600} r={540} c={P.amber} op={0.32} /></g>}
      {bg === 'forest' && <g><R c="#120d16" /><Glow x={760} y={420} r={560} c={P.chart} op={0.28} /></g>}
      {bg === 'garage' && <g><Concrete W={W} H={H} fy={1580} /><Glow x={820} y={420} r={420} c={P.red} op={0.26} /></g>}
      {bg === 'apartment' && <g><Walls W={W} fy={1580} c="#3d353e" d="#262028" /><Glow x={280} y={620} r={500} c={P.moon} op={0.26} /></g>}
      {bg === 'dark' && <R c="#0b0810" />}
      <FaceClose who={v.who || 'noah'} x={v.x ?? 540} y={v.y ?? 760} k={v.k ?? 1.45} f={f}
        expr={v.expr || 'neutral'} rot={v.rot ?? 0} tears={!!v.tears} turn={v.turn ?? 0} glow={v.glow} />
      <Dark op={v.dark ?? 0.14} />
    </g>
  );
};

// 16. Breakfast table
const breakfast: React.FC<SP> = ({ f, v }) => (
  <g>
    <Walls W={W} fy={FY} c="#6a5844" d="#473a2c" />
    <Blinds x={620} y={240} w={340} h={340} f={f} seed={15} open={0.85} />
    <Frame x={100} y={320} w={200} h={150} kind={2} />
    <Planks W={W} H={H} fy={FY} c="#4b3828" d="#312318" />
    <Glow x={790} y={410} r={440} ry={380} c="#f6e7bd" op={0.28} />
    <rect x={220} y={FY - 250} width={640} height={36} fill="#5c422c" stroke={INK} strokeWidth={8} />
    <rect x={250} y={FY - 214} width={36} height={214} fill="#3c2a1b" stroke={INK} strokeWidth={6} />
    <rect x={790} y={FY - 214} width={36} height={214} fill="#3c2a1b" stroke={INK} strokeWidth={6} />
    <ellipse cx={390} cy={FY - 258} rx={68} ry={15} fill="#e6e1d4" stroke={INK} strokeWidth={5} />
    <ellipse cx={680} cy={FY - 258} rx={64} ry={14} fill="#e6e1d4" stroke={INK} strokeWidth={5} />
    <Person s={MOM} x={720} y={FY + 35} k={0.24} f={f} expr={v.mexpr || 'speak'} />
    <Person s={CAST.lily} x={910} y={FY + 40} k={0.23} f={f} expr="neutral" />
    {v.who !== 'none' && <ChildNoah x={250} y={FY + 40} k={0.25} f={f} expr={v.expr || 'neutral'} />}
    <Dark op={v.dark ?? 0.12} />
  </g>
);

// 17. House hallway
const hallway: React.FC<SP> = ({ f, v }) => (
  <g>
    <Walls W={W} fy={FY} c="#3e3338" d="#271f24" />
    <Frame x={110} y={300} w={190} h={160} kind={1} />
    <Frame x={780} y={300} w={190} h={160} kind={0} />
    <Planks W={W} H={H} fy={FY} c={P.floor} d={P.floorD} />
    <rect x={340} y={FY + 10} width={400} height={220} fill={P.carpet} stroke={INK} strokeWidth={6} />
    <Door x={580} y={FY + 15} s={1.15} open={v.open ?? 0.35} c="#4c382c" />
    <Glow x={540} y={480} r={420} ry={360} c={P.amber} op={0.24} />
    {v.ick && <Ickbarr x={v.ix ?? 580} y={FY + 25} s={0.32} f={f} state={v.state || 'awakened'} angle="three" />}
    {v.who !== 'none' && <AdultNoah x={v.nx ?? 300} y={FY + 40} s={0.25} f={f} view="three" expr={v.expr || 'fear'} mode="walk" />}
    <Dark op={v.dark ?? 0.22} />
  </g>
);

// 18. Ceiling corner upward shot
const ceilingcorner: React.FC<SP> = ({ f, v }) => (
  <g>
    <Walls W={W} fy={1580} c="#251d2a" d="#18121c" />
    <path d="M0,430 L540,260 L1080,430" stroke="#120c16" strokeWidth={18} fill="none" />
    <path d="M540,260 V1920" stroke="#120c16" strokeWidth={14} />
    <Glow x={540} y={640} r={480} ry={400} c={P.moon} op={0.22} />
    <Ickbarr x={v.ix ?? 540} y={v.iy ?? 620} s={v.k ?? 0.56} f={f} state="ceiling" angle={v.angle || 'front'} talk={!!v.talk} />
    <Dark op={v.dark ?? 0.18} />
  </g>
);

// Reel credit / closing question card
const rqcard: React.FC<SP> = ({ f, v }) => (
  <g>
    <R c="#08060d" />
    <Glow x={540} y={760} r={580} ry={480} c="#361c2e" op={0.48} />
    <rect x={90} y={440} width={900} height={820} rx={24} fill="#14101b" stroke={P.cream} strokeWidth={5} strokeDasharray="18 14" />
    {v.question ? (
      <>
        <text x={540} y={630} textAnchor="middle" fontFamily="Lora, Georgia, serif" fontWeight={700} fontSize={62} fill={P.cream}>
          {QUESTION}
        </text>
        <text x={540} y={715} textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontWeight={700} fontSize={28} letterSpacing={8} fill={P.red}>
          SCROLL KAOS
        </text>
        <Ickbarr x={540} y={1195} s={0.28} f={f} state="awakened" angle="three" />
      </>
    ) : (
      <>
        <text x={540} y={760} textAnchor="middle" fontFamily="Lora, Georgia, serif" fontWeight={700} fontSize={44} fill={P.cream}>
          Inspired by "Ickbarr Bigelsteine"
        </text>
        <text x={540} y={845} textAnchor="middle" fontFamily="Lora, Georgia, serif" fontWeight={700} fontSize={36} fill={P.red}>
          Written by Stephan D. Harris
        </text>
        <text x={540} y={945} textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontWeight={600} fontSize={24} fill="#9f98a6">
          Non-graphic 2D paper-cutout adaptation
        </text>
      </>
    )}
  </g>
);

export const SETS: Record<string, React.FC<SP>> = {
  ickstill, kidbed, sewing, closet, bedroomwin, dreamworld, bookshelf,
  bikeroad, darkroom, hellforest, teethstash, bathroom, garage, apartment,
  faces, breakfast, hallway, ceilingcorner, rqcard,
};
