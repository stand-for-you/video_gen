import React from 'react';
import { Set3, SetP } from './Stage3';
import { CamSpec } from './k3/Cam';
import { V3, M, G, ss, sway } from './k3/core';
import { Night, Halo } from './k3/World';
import { Person, headTop } from './k3/Person';
import { Creature, cAnchors } from './k3/Creature';
import { MonsterIntro, introCam, IntroBeat, flashK } from './k3/Intro';
import {
  KIT, GARY, RECEPTIONIST, WANDERER, DENIZEN, OverlayTags, TagItem, BlueSchoolChair,
  ClinicWaiting, YellowMaze, BackroomsJunction, TerminalDesk, IndustrialLevel,
} from './BackroomsKit';

// =============================================================================================================
//  LONG VIDEO SETS (1920x1080, 16:9) for "The Backrooms" (Kit o)
// =============================================================================================================
const FR: Record<string, number> = { wide: 1.0, waist: 0.64, bust: 0.45, close: 0.34, detail: 0.25 };
const d = (v: any, base: number) => base * (FR[v?.fr as string] ?? 1);
const QUESTION_TEXT = 'Would you run, or stay hidden?';

const mazeTag = (v: any): TagItem[] => {
  if (!v?.tag) return [];
  const angle = v?.angle || 'corridor';
  const heroAt: V3 = angle === 'deadend' ? [0.15, 0, -1.6] : angle === 'corner' ? [-0.35, 0, 0.3] : [0.25, 0, -0.6];
  const lurkAt: V3 = angle === 'corner' ? [0.45, 0.06, -3.2] : [-0.4, 0.06, -5.2];
  const pt: V3 = v?.lurk ? cAnchors(DENIZEN, lurkAt, 0.1).head
    : v.tag === 'BLUE CHAIR' ? [-0.75, 0.65, -0.8]
    : v.tag === 'NO EXIT' ? [0.25, 2.52, -3.7]
    : v.hero ? headTop(GARY, heroAt) : [0.35, 1.55, -2.2];
  return [{ at: pt, text: String(v.tag), at2: 0.28, red: v.tag === 'NO EXIT' }];
};

// ---- 1. MAZE
const maze: Set3 = ({ t, v }: SetP) => {
  const angle = v?.angle || 'corridor';
  const heroAt: V3 = angle === 'deadend' ? [0.15, 0, -1.6] : angle === 'corner' ? [-0.35, 0, 0.3] : [0.25, 0, -0.6];
  const heroRot = angle === 'deadend' ? Math.PI : angle === 'corner' ? 0.55 : (v?.pose === 'run' ? Math.PI : 0.2);
  const lurkAt: V3 = angle === 'corner' ? [0.45, 0.06, -3.2] : [-0.4, 0.06, -5.2];
  return (
    <>
      <Night t={t} indoor density={v?.dim ? 0.042 : 0.03} amb={0.74} moonI={1.0} rim={0.5} fill={0.42} disc={null} stars={false} fog={KIT.fog} sky={KIT.night} />
      <YellowMaze t={t} chair={v?.chair !== false} exit={!!v?.exit} shadowEnd={!!v?.dim} seed={11 + (v?.alt ? 4 : 0)} />
      {v?.hero && (
        <Person s={GARY} at={heroAt} rot={heroRot} t={t + (v?.off || 0)} pose={v?.pose || 'walk'} expr={v?.expr || 'fear'} travel={false} tremble={v?.tremble} seed={3} talk={v?.who === 'man' ? v?.lip : 0} />
      )}
      {v?.lurk && (
        <Creature c={DENIZEN} at={lurkAt} rot={angle === 'corner' ? 0.1 : -0.15} t={t + (v?.off || 0)} pose={v?.cpose || 'stalk'} travel={false} seed={9} />
      )}
    </>
  );
};
maze.cam = (v): CamSpec => {
  const angle = v?.angle || 'corridor';
  const k = FR[v?.fr as string] ?? 1;
  if (angle === 'chair') return { p: [-0.75 + 1.2 * k, 1.05, -0.8 + 2.4 * k], l: [-0.75, 0.5, -0.8], fov: 42, move: v?.cm || 'orbit', amt: 0.35, dir: v?.dir ?? 1 };
  if (angle === 'deadend') return { p: [0.35, 1.48, -1.6 + 3.2 * k], l: [0.2, 1.55, -3.7], fov: 44, move: v?.cm || 'push', amt: 0.25, dir: v?.dir ?? 1 };
  if (angle === 'corner') return { p: [-1.45 - 0.3 * k, 1.44, 1.7 + 1.2 * k], l: [-0.15, 1.22, -1.2], fov: 44, move: v?.cm || 'truck', amt: 0.55, dir: v?.dir ?? 1 };
  return { p: [0.45, 1.44, d(v, 3.6)], l: [0.15, 1.28, -3.5], fov: 46, move: v?.cm || 'dolly', p2: [0.35, 1.44, d(v, 2.5)], l2: [0.1, 1.26, -4.8], dir: v?.dir ?? 1 };
};
maze.overlay = ({ t, len, v, W, H }) => <OverlayTags cam={maze.cam!(v, t, len)} W={W} H={H} t={t} len={len} items={mazeTag(v)} />;

// ---- 2. CLINIC
const clinic: Set3 = ({ t, v }: SetP) => {
  const view = v?.view || 'lobby';
  const garyAt: V3 = view === 'desk' ? [0.42, 0, -1.28] : [-2.2, 0, -2.58];
  const garyRot = view === 'desk' ? 1.95 : 0;
  const garyPose = view === 'desk' ? 'idle' : 'sit';
  return (
    <>
      <Night t={t} indoor density={0.016} amb={0.86} moonI={0.95} rim={0.45} fill={0.48} disc={null} stars={false} fog="#2b2a22" sky="#1e1e18" />
      <ClinicWaiting t={t} tvSlide={v?.alt ? 1 : 0} />
      {v?.hero !== false && (
        <Person s={GARY} at={garyAt} rot={garyRot} t={t + (v?.off || 0)} pose={v?.pose || garyPose} expr={v?.expr || 'calm'} hold={view === 'chairs' ? 'book' : undefined} seed={3} talk={v?.who === 'man' ? v?.lip : 0} />
      )}
      {(view === 'lobby' || view === 'desk') && (
        <Person s={RECEPTIONIST} at={[2.75, 0, -2.32]} rot={-0.55} t={t + (v?.off || 0)} pose={v?.lpose || 'idle'} expr={v?.lexpr || 'calm'} seed={7} talk={v?.who === 'lady' ? v?.lip : 0} />
      )}
    </>
  );
};
clinic.cam = (v): CamSpec => {
  const view = v?.view || 'lobby';
  const k = FR[v?.fr as string] ?? 1;
  const gp = v?.pose || 'sit';
  const chairY = (gp === 'look' || gp === 'idle' || gp === 'recoil') ? 1.4 : 1.06;
  if (view === 'desk') return { p: [0.25, 1.48, 0.35 + 0.55 * k], l: [1.55, 1.32, -1.85], fov: 44, move: v?.cm || 'push', amt: 0.22, dir: v?.dir ?? 1 };
  if (view === 'tv') return { p: [-2.35, 1.85, -1.6], l: [-3.3, 2.15, -3.28], fov: 38, move: v?.cm || 'hold', amt: 0.1, dir: v?.dir ?? 1 };
  if (view === 'toys') return { p: [-2.3, 0.95, -0.55], l: [-3.15, 0.48, -1.55], fov: 40, move: v?.cm || 'arc', amt: 0.25, dir: v?.dir ?? 1 };
  if (view === 'chairs') return { p: [-1.55, chairY + 0.18, -0.7 - (1 - k) * 0.75], l: [-2.2, chairY, -2.6], fov: 42, move: v?.cm || 'push', amt: 0.22, dir: v?.dir ?? 1 };
  return { p: [0.4, 1.55, 2.8], l: [-0.15, 1.15, -2.1], fov: 48, move: v?.cm || 'truck', amt: 0.9, dir: v?.dir ?? 1 };
};
clinic.overlay = ({ t, len, v, W, H }) => {
  if (!v?.tag) return null;
  const view = v?.view || 'lobby';
  const pt: V3 = view === 'tv' ? [-3.3, 2.15, -3.28]
    : view === 'desk' ? [1.32, 1.48, -1.85]
    : view === 'toys' ? [-3.15, 0.52, -1.55]
    : [-2.2, 1.4, -2.6];
  return <OverlayTags cam={clinic.cam!(v, t, len)} W={W} H={H} t={t} len={len} items={[{ at: pt, text: String(v.tag), at2: 0.25 }]} />;
};

// ---- 3. WALLCLIP (clean unobstructed drywall at x = -0.35 so Gary never clips into chairs!)
const wallclip: Set3 = ({ t, len, v }: SetP) => {
  const phase = v?.phase || 'inspect';
  const p = ss(t / Math.max(0.4, len));
  const sinking = phase === 'lean' && v?.expr !== 'sleepy';
  const at: V3 = phase === 'lean' ? [-2.2, 0, sinking ? -3.14 : -2.9]
    : phase === 'hand' ? [-0.35, 0, -2.82 - 0.18 * p]
    : phase === 'fall' ? [-0.35, 0.08, -2.75 - 0.28 * p]
    : phase === 'sealed' ? [0.15, 0, -1.6]
    : [-0.35, 0, -2.72];
  const pose = phase === 'lean' ? 'sit' : phase === 'hand' ? 'reach' : phase === 'fall' ? 'fall' : phase === 'sealed' ? 'recoil' : 'look';
  const rot = phase === 'lean' ? 0 : phase === 'fall' ? Math.PI - 0.38 : Math.PI;
  return (
    <>
      <Night t={t} indoor density={phase === 'sealed' ? 0.032 : 0.018} amb={0.78} moonI={0.95} rim={0.5} fill={0.45} disc={null} stars={false} fog={phase === 'sealed' ? KIT.fog : '#2b2a22'} sky={KIT.night} />
      {phase === 'sealed' ? <YellowMaze t={t} chair exit /> : <ClinicWaiting t={t} leanWall={sinking} softWall={phase === 'lean' ? 0.4 : phase === 'inspect' ? 0.15 : 1.0} />}
      <Person
        s={GARY}
        at={at}
        rot={rot}
        t={t}
        pose={pose}
        expr={v?.expr || (phase === 'lean' ? 'sleepy' : 'shock')}
        tremble={phase === 'hand' || phase === 'sealed' ? 1.5 : 0}
        seed={3}
        talk={v?.who === 'man' ? v?.lip : 0}
      />
    </>
  );
};
wallclip.cam = (v): CamSpec => {
  const phase = v?.phase || 'inspect';
  const k = FR[v?.fr as string] ?? 1;
  if (phase === 'sealed') return { p: [0.85, 1.35, 0.5], l: [0.15, 1.15, -1.8], fov: 44, move: v?.cm || 'push', amt: 0.26, dir: v?.dir ?? 1 };
  if (phase === 'lean') return { p: [-1.05, 1.32, -1.95], l: [-2.2, 1.12, -3.18], fov: 42, move: v?.cm || 'push', amt: 0.22, dir: v?.dir ?? 1 };
  if (phase === 'fall') return { p: [0.85, 1.35, -1.55], l: [-0.35, 0.95, -3.05], fov: 44, move: v?.cm || 'vertigo', amt: 0.28, dir: v?.dir ?? 1 };
  return { p: [-1.35 + (1 - k) * 0.25, 1.32, -1.45 - (1 - k) * 0.55], l: [-0.35, 1.15, -3.15], fov: 42, move: v?.cm || 'arc', amt: 0.28, dir: v?.dir ?? 1 };
};
wallclip.overlay = ({ t, len, v, W, H }) => {
  if (!v?.tag) return null;
  const pt: V3 = v?.phase === 'lean' ? [-2.2, 1.18, -2.95] : v?.phase === 'sealed' ? [0.15, 1.35, -1.8] : [-0.35, 1.25, -3.2];
  return <OverlayTags cam={wallclip.cam!(v, t, len)} W={W} H={H} t={t} len={len} items={[{ at: pt, text: String(v.tag), at2: 0.25, red: v.tag === 'NO CLIP' }]} />;
};

// ---- 4. JUNCTION
const junction: Set3 = ({ t, v }: SetP) => {
  const state = v?.state || 'empty';
  const garyAt: V3 = state === 'defeat' ? [-0.65, 0, 0.9] : [-0.2, 0, 0.1];
  return (
    <>
      <Night t={t} indoor density={0.028} amb={0.72} moonI={1.0} rim={0.5} fill={0.45} disc={null} stars={false} fog={KIT.fog} sky={KIT.night} />
      <BackroomsJunction t={t} dim={!!v?.dim} />
      {v?.hero !== false && (
        <Person s={GARY} at={garyAt} rot={state === 'defeat' ? 0.35 : -0.6} t={t + (v?.off || 0)} pose={v?.pose || (state === 'defeat' ? 'cower' : 'run')} expr={v?.expr || (state === 'defeat' ? 'sad' : 'fear')} travel={false} tremble={state === 'defeat' ? 1.8 : 0.8} seed={3} />
      )}
      {v?.lurk && <Creature c={DENIZEN} at={[2.1, 0.06, -2.3]} rot={-0.5} t={t} pose="stalk" travel={false} seed={9} />}
    </>
  );
};
junction.cam = (v): CamSpec => {
  const k = FR[v?.fr as string] ?? 1;
  const gp = v?.pose || (v?.state === 'defeat' ? 'cower' : 'run');
  const ly = gp === 'cower' ? 0.88 : gp === 'sit' ? 1.15 : 1.38;
  if (v?.state === 'defeat') return { p: [-0.25, ly + 0.16, 0.9 + 2.5 * Math.max(0.56, k)], l: [-0.65, ly, 0.9], fov: 44, move: v?.cm || 'pull', amt: 0.22, dir: v?.dir ?? 1 };
  return { p: [1.5 * k + 0.4, 1.48, 3.6 * k + 0.4], l: [-0.5, 1.08, -0.4], fov: 46, move: v?.cm || 'orbit', amt: 0.35, dir: v?.dir ?? 1 };
};
junction.overlay = ({ t, len, v, W, H }) => {
  if (!v?.tag) return null;
  const garyAt: V3 = v?.state === 'defeat' ? [-0.65, 0, 0.9] : [-0.2, 0, 0.1];
  const pt: V3 = v.tag === 'BLUE CHAIR' ? [-1.4, 0.65, 0.6] : headTop(GARY, garyAt);
  return <OverlayTags cam={junction.cam!(v, t, len)} W={W} H={H} t={t} len={len} items={[{ at: pt, text: String(v.tag), at2: 0.25 }]} />;
};

// ---- 5. REVEAL (7-beat MonsterIntro)
const INTRO_AT: V3 = [0.25, 0.06, -0.6];
const INTRO_ROT = 0.2;
const reveal: Set3 = ({ t, len, v }: SetP) => {
  const beat: IntroBeat = v?.beat || 'loom';
  const hit = beat === 'lunge' ? flashK(t, len * 0.78, 0.9) : 0;
  const bedside = beat === 'over' || beat === 'sockets';
  const at: V3 = bedside ? [0.25, 0.06, 0.45] : INTRO_AT;
  const rot = bedside ? -Math.PI / 2 : INTRO_ROT;
  return (
    <>
      <Night t={t} indoor density={0.032} amb={0.58} moonI={0.85} rim={0.5} fill={0.35} disc={null} stars={false} fog={KIT.fog} sky={KIT.night} />
      <BackroomsJunction t={t} dim={beat === 'dark' || beat === 'wrong'} />
      {(beat === 'over' || beat === 'lunge' || beat === 'scale') && (
        <Person
          s={GARY}
          at={beat === 'over' ? [-1.1, 0, -0.35] : [-1.55, 0, 0.85]}
          rot={beat === 'over' ? 0.5 : 0.75}
          t={t}
          pose="cower"
          expr="fear"
          tremble={beat === 'over' ? 1.2 : 2.0}
          seed={3}
        />
      )}
      <MonsterIntro c={DENIZEN} beat={beat} t={t} len={len} at={at} rot={rot} />
      {hit > 0 && <pointLight position={[0.1, 1.4, 1.5]} intensity={10 * hit} distance={9} decay={1.2} color="#fff7dc" />}
    </>
  );
};
reveal.cam = (v): CamSpec => {
  const beat: IntroBeat = v?.beat || 'loom';
  const bedside = beat === 'over' || beat === 'sockets';
  const at: V3 = bedside ? [0.25, 0.06, 0.45] : INTRO_AT;
  const rot = bedside ? -Math.PI / 2 : INTRO_ROT;
  return introCam(beat, at, DENIZEN.height, rot);
};
reveal.overlay = ({ t, len, v, W, H }) => {
  if (!v?.tag) return null;
  const beat: IntroBeat = v?.beat || 'loom';
  const bedside = beat === 'over' || beat === 'sockets';
  const at: V3 = bedside ? [0.25, 0.06, 0.45] : INTRO_AT;
  const rot = bedside ? -Math.PI / 2 : INTRO_ROT;
  const a = cAnchors(DENIZEN, at, rot);
  return <OverlayTags cam={reveal.cam!(v, t, len)} W={W} H={H} t={t} len={len} items={[{ at: v.tag === 'CLAWS' ? a.hand : a.head, text: String(v.tag), at2: 0.35, red: true }]} />;
};

// ---- 6. TERMINAL
const terminal: Set3 = ({ t, v }: SetP) => (
  <>
    <Night t={t} indoor density={0.025} amb={0.72} moonI={0.85} rim={0.45} fill={0.42} disc={null} stars={false} fog="#242216" sky="#16150d" />
    <TerminalDesk t={t} mode={v?.mode || 'board'} />
    {v?.hero && <Person s={WANDERER} at={[-0.1, 0, 0.1]} rot={Math.PI} t={t} pose="sit" expr={v?.expr || 'calm'} seed={5} />}
  </>
);
terminal.cam = (v): CamSpec => {
  const k = FR[v?.fr as string] ?? 1;
  if (v?.angle === 'screen') return { p: [0.18, 1.15, -0.05], l: [0, 1.08, -0.85], fov: 38, move: v?.cm || 'push', amt: 0.24, dir: v?.dir ?? 1 };
  if (v?.angle === 'over') return { p: [0.75, 1.42, 0.9], l: [0, 1.08, -0.85], fov: 44, move: v?.cm || 'arc', amt: 0.28, dir: v?.dir ?? 1 };
  return { p: [0.65 * k, 1.38, 1.85 * k], l: [0, 1.04, -0.85], fov: 44, move: v?.cm || 'truck', amt: 0.65, dir: v?.dir ?? 1 };
};
terminal.overlay = ({ t, len, v, W, H }) => v?.tag ? <OverlayTags cam={terminal.cam!(v, t, len)} W={W} H={H} t={t} len={len} items={[{ at: [0, 1.15, -0.82], text: String(v.tag), at2: 0.28 }]} /> : null;

// ---- 7. LEVELTWO
const leveltwo: Set3 = ({ t, v }: SetP) => (
  <>
    <Night t={t} indoor density={0.03} amb={0.86} moonI={0.9} rim={0.5} fill={0.48} disc={null} stars={false} fog="#2b2e27" sky="#191b16" />
    <IndustrialLevel t={t} />
    <BlueSchoolChair at={[0.8, 0, -3.4]} rot={-0.6} />
    {v?.hero && <Person s={WANDERER} at={[0.25, 0, -1.4]} rot={Math.PI - 0.2} t={t + (v?.off || 0)} pose={v?.pose || 'walk'} expr={v?.expr || 'fear'} travel={false} seed={5} />}
    {v?.lurk && <Creature c={DENIZEN} at={[-0.55, 0.06, -5.8]} rot={0.1} t={t} pose="stalk" travel={false} seed={9} />}
  </>
);
leveltwo.cam = (v): CamSpec => {
  const k = FR[v?.fr as string] ?? 1;
  return { p: [-0.35, 1.42, 2.8 * k], l: [0.1, 1.25, -4.6], fov: 46, move: v?.cm || 'dolly', p2: [-0.2, 1.42, 1.7 * k], l2: [0, 1.25, -6.2], dir: v?.dir ?? 1 };
};
leveltwo.overlay = ({ t, len, v, W, H }) => {
  if (!v?.tag) return null;
  const pt: V3 = v?.lurk ? cAnchors(DENIZEN, [-0.55, 0.06, -5.8], 0).head : [-1.75, 1.6, -5.0];
  return <OverlayTags cam={leveltwo.cam!(v, t, len)} W={W} H={H} t={t} len={len} items={[{ at: pt, text: String(v.tag), at2: 0.28 }]} />;
};

// ---- 8. END SCREEN (last 20 seconds of long video: Gary beside the blue chair, never standing on it!)
const END_ZONES = {
  videoA: { x: 1110, y: 112, w: 704, h: 396 },
  videoB: { x: 1110, y: 572, w: 704, h: 396 },
  subscribe: { cx: 905, cy: 830, r: 112 },
};

const end: Set3 = ({ t }: SetP) => (
  <>
    <Night t={t} indoor density={0.034} amb={0.68} moonI={0.9} rim={0.5} fill={0.4} disc={null} stars={false} fog={KIT.fog} sky={KIT.night} />
    <BackroomsJunction t={t} dim />
    <Person s={GARY} at={[-0.65, 0, 1.05]} rot={0.4} t={t} pose="look" expr="fear" seed={3} />
    <Creature c={DENIZEN} at={[-0.2, 0.06, -3.5]} rot={0.15} t={t} pose="stand" seed={9} />
    <Halo at={[-0.65, 1.8, 1.05]} r={2.0} c={KIT.warm} o={0.08} t={t} />
  </>
);
end.cam = (): CamSpec => ({ p: [0.3, 1.38, 3.8], l: [-0.55, 1.1, -1.2], fov: 44, move: 'hold', breath: 0.7 });
end.overlay = ({ t }) => {
  const a = Math.min(1, t / 1.1);
  const frameBox = (x: number, y: number, w: number, h: number, phase: number) => {
    const o = (0.55 + 0.18 * Math.sin(t * 2 + phase)) * a;
    const c = 32;
    return (
      <g opacity={o}>
        <rect x={x} y={y} width={w} height={h} rx={10} fill="#0e0d07" opacity={0.58} />
        <rect x={x} y={y} width={w} height={h} rx={10} fill="none" stroke="#e8dcc4" strokeWidth={2} opacity={0.35} />
        {[[x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1]].map(([px, py, sx, sy], i) => (
          <path key={i} d={`M${px},${py + sy * c} V${py} H${px + sx * c}`} stroke="#e8dcc4" strokeWidth={5} fill="none" />
        ))}
      </g>
    );
  };
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      <g opacity={a}>
        <text x={92} y={175} fill="#f3ebd0" fontFamily="Lora, Georgia, serif" fontWeight={700} fontSize={62} letterSpacing={1}>Would you run,</text>
        <text x={92} y={254} fill="#f3ebd0" fontFamily="Lora, Georgia, serif" fontWeight={700} fontSize={62} letterSpacing={1}>or stay hidden?</text>
        <rect x={92} y={280} width={150} height={6} fill={KIT.red} />
        <text x={92} y={1035} fill="#e8dcc4" opacity={0.62} fontFamily="Lora, Georgia, serif" fontSize={26} letterSpacing={6}>SCROLL KAOS</text>
      </g>
      {frameBox(END_ZONES.videoA.x, END_ZONES.videoA.y, END_ZONES.videoA.w, END_ZONES.videoA.h, 0)}
      {frameBox(END_ZONES.videoB.x, END_ZONES.videoB.y, END_ZONES.videoB.w, END_ZONES.videoB.h, 1)}
      <g opacity={(0.62 + 0.2 * Math.sin(t * 2.2)) * a}>
        <circle cx={END_ZONES.subscribe.cx} cy={END_ZONES.subscribe.cy} r={END_ZONES.subscribe.r} fill="#0e0d07" opacity={0.52} />
        <circle cx={END_ZONES.subscribe.cx} cy={END_ZONES.subscribe.cy} r={END_ZONES.subscribe.r + 10} fill="none" stroke={KIT.red} strokeWidth={5} />
      </g>
    </svg>
  );
};

// ---- 9. QCARD
const qcard: Set3 = ({ t }: SetP) => (
  <>
    <Night t={t} indoor density={0.03} amb={0.7} moonI={0.9} rim={0.4} fill={0.4} disc={null} stars={false} fog={KIT.fog} sky={KIT.night} />
    <YellowMaze t={t} chair exit />
  </>
);
qcard.cam = (): CamSpec => ({ p: [0.4, 1.4, 2.8], l: [0.1, 1.25, -4], fov: 44, move: 'push', amt: 0.2 });
qcard.overlay = ({ t }) => (
  <div style={{ position: 'absolute', left: 160, right: 160, top: 380, textAlign: 'center', fontFamily: 'Lora, Georgia, serif', fontWeight: 700, fontSize: 54, color: '#f3ebd0', opacity: Math.min(1, t / 0.6), textShadow: '0 4px 18px rgba(0,0,0,0.9)' }}>
    {QUESTION_TEXT}
  </div>
);

export const SETS: Record<string, Set3> = { maze, clinic, wallclip, junction, reveal, terminal, leveltwo, end, qcard };
export const _sl = { sway, M, G };
