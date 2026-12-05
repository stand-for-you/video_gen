import React from 'react';
import { Set3, SetP } from './Stage3';
import { CamSpec } from './k3/Cam';
import { V3, M, G, ss, sway } from './k3/core';
import { Night, Halo } from './k3/World';
import { Person, headTop } from './k3/Person';
import { Creature, cAnchors } from './k3/Creature';
import { MonsterIntro, introCam, IntroBeat, flashK } from './k3/Intro';
import {
  KIT, MITCH, MITCH_BED, EDWIN, DOCTOR, MOM, JACK, OverlayTags, TagItem,
  MitchBedroom, KitchenMorning, HospitalExam, SuburbanHallway, MidnightWoods, ArchiveDesk,
} from './EyelessJackKit';

// =============================================================================================================
//  LONG VIDEO SETS (1920x1080, 16:9) for "Eyeless Jack" (Kit p)
// =============================================================================================================
const FR: Record<string, number> = { wide: 1.0, waist: 0.64, bust: 0.45, close: 0.34, detail: 0.25 };
const d = (v: any, base: number) => base * (FR[v?.fr as string] ?? 1);
const QUESTION_TEXT = 'Would you open your eyes, or run?';

// ---- 1. BEDROOM
const bedroom: Set3 = ({ t, len, v }: SetP) => {
  const view = v?.view || 'bed';
  const flash = v?.flash ? flashK(t, len * 0.45, 0.85) : 0;
  const pose = v?.pose || (view === 'bed' ? 'sleep' : 'look');
  const horiz = pose === 'sleep' || pose === 'lie' || pose === 'faint';
  const bedY = horiz ? -0.34 : 0.14;
  const bedZ = horiz ? 0.5 : 0.35;
  const heroAt: V3 = view === 'bed' ? [-1.05, bedY, bedZ]
    : view === 'mantel' ? [2.1, 0, -0.15]
    : view === 'window' ? [-1.8, 0, -1.9]
    : [0.35, 0, 0.6];
  const heroRot = view === 'bed' ? 0 : view === 'mantel' ? 1.15 : view === 'window' ? Math.PI : -0.3;
  return (
    <>
      <Night t={t} indoor density={0.028} amb={0.72} moonI={1.15} moonC="#8cb0e0" rim={0.55} fill={0.44} disc={null} stars={false} fog={KIT.fog} sky={KIT.night} />
      <MitchBedroom t={t} lamp={v?.lamp ?? (view === 'mantel' ? 0.85 : 0)} winOpen={v?.winOpen !== false} bump={view === 'bed' ? 0.9 : 0.2} tar={!!v?.tar} flash={flash} />
      {v?.hero !== false && (
        <Person
          s={MITCH_BED}
          at={heroAt}
          rot={heroRot}
          t={t + (v?.off || 0)}
          pose={pose}
          expr={v?.expr || (pose === 'sleep' ? 'sleepy' : 'fear')}
          tremble={v?.tremble}
          seed={3}
          talk={v?.who === 'man' ? v?.lip : 0}
        />
      )}
      {v?.lurk && (
        <>
          <Creature c={JACK} at={view === 'window' ? [-2.0, 0, -3.1] : [1.25, 0, -2.0]} rot={view === 'window' ? 0.1 : -0.45} t={t + (v?.off || 0)} pose={v?.cpose || 'hide'} travel={false} seed={9} />
          <pointLight position={view === 'window' ? [-1.8, 1.85, -2.1] : [0.85, 1.85, -0.95]} intensity={2.3} distance={5.5} color="#8ab4f2" />
        </>
      )}
    </>
  );
};
bedroom.cam = (v): CamSpec => {
  const view = v?.view || 'bed';
  const k = FR[v?.fr as string] ?? 1;
  const pose = v?.pose || (view === 'bed' ? 'sleep' : 'look');
  if (view === 'window') return { p: [-0.85, 1.52, -0.3 - (1 - k) * 0.9], l: [-2.0, 1.58, -3.6], fov: 44, move: v?.cm || 'push', amt: 0.24, dir: v?.dir ?? 1 };
  if (view === 'mantel') {
    const ly = v?.hero === false ? 1.05 : 1.38;
    const kz = v?.hero === false ? 1.05 * k + 0.15 : 1.55 * k + 0.45;
    return { p: [0.65 + (1 - k) * 0.4, ly + 0.12, kz], l: [2.4, ly - 0.08, -0.28], fov: 46, move: v?.cm || 'push', amt: 0.22, dir: v?.dir ?? 1 };
  }
  if (view === 'tar') return { p: [0.55, 0.92, 1.65 * k], l: [-0.45, 0.12, 0.38], fov: 40, move: v?.cm || 'drop', amt: 0.2, dir: v?.dir ?? 1 };
  if (view === 'bed') {
    const ly = pose === 'sleep' ? 0.72 : 1.15;
    return { p: [0.35 * k + 0.25, ly + 0.55, 1.75 * k + 0.35], l: [-1.05, ly, 0.25], fov: 44, move: v?.cm || 'orbit', amt: 0.28, dir: v?.dir ?? 1 };
  }
  const ly = pose === 'cower' ? 0.88 : pose === 'sit' ? 1.15 : 1.38;
  return { p: [0.95 * k + 0.3, ly + 0.18, 2.75 * k + 0.5], l: [0.35, ly, -0.4], fov: 46, move: v?.cm || 'dolly', p2: [0.65 * k + 0.2, ly + 0.18, 2.15 * k + 0.2], l2: [0.25, ly, -1.2], dir: v?.dir ?? 1 };
};
bedroom.overlay = ({ t, len, v, W, H }) => {
  if (!v?.tag) return null;
  const view = v?.view || 'bed';
  const pt: V3 = view === 'mantel' ? [2.7, 1.15, -0.32]
    : view === 'window' ? [-2.0, 1.85, -3.5]
    : view === 'tar' ? [-0.3, 0.12, 0.45]
    : v?.lurk ? cAnchors(JACK, [1.25, 0, -2.0], -0.45).head
    : [-1.05, 1.15, 0.25];
  return <OverlayTags cam={bedroom.cam!(v, t, len)} W={W} H={H} t={t} len={len} items={[{ at: pt, text: String(v.tag), at2: 0.25, red: v.tag === '01:00 AM' || v.tag === 'BLACK TAR' }]} />;
};

// ---- 2. REVEAL (7-beat Monster Intro in spacious 8.4 x 7.6 m MitchBedroom)
const INTRO_AT: V3 = [0.65, 0, -1.55];
const INTRO_ROT = 0.2;
const reveal: Set3 = ({ t, len, v }: SetP) => {
  const beat: IntroBeat = v?.beat || 'loom';
  const hit = beat === 'lunge' ? flashK(t, len * 0.76, 0.9) : 0;
  const bedside = beat === 'over' || beat === 'sockets';
  const at: V3 = bedside ? [0.15, 0, 0.25] : INTRO_AT;
  const rot = bedside ? -Math.PI / 2 : INTRO_ROT;
  return (
    <>
      <Night t={t} indoor density={0.032} amb={0.58} moonI={1.0} moonC="#8cb0e0" rim={0.55} fill={0.38} disc={null} stars={false} fog={KIT.fog} sky={KIT.night} />
      <MitchBedroom t={t} lamp={0} winOpen bump={0.95} tar={beat === 'sockets' || beat === 'over' || beat === 'lunge'} flash={hit} />
      <Person
        s={MITCH_BED}
        at={beat === 'lunge' ? [-1.05, 0.14, 0.4] : [-1.05, -0.34, 0.5]}
        rot={0}
        t={t + (v?.off || 0)}
        pose={beat === 'lunge' ? 'recoil' : 'sleep'}
        expr={beat === 'dark' || beat === 'wrong' ? 'sleepy' : 'fear'}
        tremble={beat === 'over' || beat === 'lunge' ? 1.8 : 0.4}
        seed={3}
      />
      <MonsterIntro c={JACK} beat={beat} t={t} len={len} at={at} rot={rot} />
      <pointLight position={[bedside ? -0.55 : 0.2, 1.65, bedside ? 0.85 : -0.5]} intensity={2.4} distance={6.5} color="#8ab4f2" />
      {hit > 0 && <pointLight position={[0.1, 1.4, 1.4]} intensity={12 * hit} distance={10} decay={1.2} color="#eef6ff" />}
    </>
  );
};
reveal.cam = (v): CamSpec => {
  const beat: IntroBeat = v?.beat || 'loom';
  const bedside = beat === 'over' || beat === 'sockets';
  const at: V3 = bedside ? [0.15, 0, 0.25] : INTRO_AT;
  const rot = bedside ? -Math.PI / 2 : INTRO_ROT;
  return introCam(beat, at, JACK.height, rot);
};
reveal.overlay = ({ t, len, v, W, H }) => {
  if (!v?.tag) return null;
  const beat: IntroBeat = v?.beat || 'loom';
  const bedside = beat === 'over' || beat === 'sockets';
  const at: V3 = bedside ? [0.15, 0, 0.25] : INTRO_AT;
  const rot = bedside ? -Math.PI / 2 : INTRO_ROT;
  const a = cAnchors(JACK, at, rot);
  return <OverlayTags cam={reveal.cam!(v, t, len)} W={W} H={H} t={t} len={len} items={[{ at: v.tag === 'CLAWS' ? a.hand : a.head, text: String(v.tag), at2: 0.3, red: true }]} />;
};

// ---- 3. KITCHEN (morning coffee spill, mirror shock, brothers talking)
const kitchen: Set3 = ({ t, v }: SetP) => {
  const view = v?.view || 'table';
  const mAt: V3 = view === 'mirror' ? [0.45, 0, -2.05] : [0.85, 0, 0.42];
  const mRot = view === 'mirror' ? Math.PI : -0.9;
  const eAt: V3 = view === 'spill' ? [-0.9, 0, 0.5] : [-0.45, 0, -0.35];
  return (
    <>
      <Night t={t} indoor density={0.015} amb={0.92} moonI={1.25} moonC="#d8e4f2" rim={0.5} fill={0.5} disc={null} stars={false} fog="#2b333e" sky="#1e2530" />
      <KitchenMorning t={t} spill={v?.spill !== false} />
      {v?.hero !== false && (
        <Person s={MITCH} at={mAt} rot={mRot} t={t + (v?.off || 0)} pose={v?.pose || (view === 'mirror' ? 'recoil' : 'sit')} expr={v?.expr || (view === 'mirror' ? 'shock' : 'calm')} seed={3} talk={v?.who === 'man' ? v?.lip : 0} />
      )}
      {view !== 'mirror' && (
        <Person s={EDWIN} at={eAt} rot={view === 'spill' ? 0.65 : 0.4} t={t + (v?.off || 0)} pose={v?.epose || (view === 'spill' ? 'recoil' : 'idle')} expr={v?.eexpr || (view === 'spill' ? 'shock' : 'calm')} seed={8} talk={v?.who === 'ally' ? v?.lip : 0} />
      )}
    </>
  );
};
kitchen.cam = (v): CamSpec => {
  const view = v?.view || 'table';
  const k = FR[v?.fr as string] ?? 1;
  if (view === 'spill') return { p: [-0.25, 1.15, 2.25 * k + 0.3], l: [-0.75, 0.45, 0.68], fov: 42, move: v?.cm || 'drop', amt: 0.22, dir: v?.dir ?? 1 };
  if (view === 'mirror') return { p: [0.95, 1.48, -0.35 - (1 - k) * 0.55], l: [0.48, 1.52, -2.5], fov: 42, move: v?.cm || 'push', amt: 0.22, dir: v?.dir ?? 1 };
  const ly = (v?.pose === 'look' || v?.pose === 'recoil' || v?.pose === 'idle') ? 1.38 : 1.15;
  return { p: [1.65 * k + 0.35, ly + 0.22, 2.35 * k + 0.3], l: [0.25, ly, 0.05], fov: 44, move: v?.cm || 'arc', amt: 0.26, dir: v?.dir ?? 1 };
};
kitchen.overlay = ({ t, len, v, W, H }) => {
  if (!v?.tag) return null;
  const pt: V3 = v?.view === 'spill' ? [-0.65, 0.14, 0.85]
    : v?.view === 'mirror' ? [0.5, 1.65, -2.9]
    : headTop(MITCH, [0.85, 0, 0.42]);
  return <OverlayTags cam={kitchen.cam!(v, t, len)} W={W} H={H} t={t} len={len} items={[{ at: pt, text: String(v.tag), at2: 0.25, red: v.tag === 'CHEEK GASH' }]} />;
};

// ---- 4. HOSPITAL (exam gurney, Doctor Elias delivering diagnosis, surgical lightbox)
const hospital: Set3 = ({ t, v }: SetP) => {
  const view = v?.view || 'exam';
  const mPose = v?.pose || 'sit';
  const horiz = mPose === 'lie' || mPose === 'sleep' || mPose === 'faint';
  const mAt: V3 = view === 'scan' ? [-0.5, horiz ? -0.34 : 0.12, horiz ? 0.15 : -0.1] : [-0.45, horiz ? -0.34 : 0.12, horiz ? 0.2 : 0.05];
  return (
    <>
      <Night t={t} indoor density={0.018} amb={0.86} moonI={1.0} moonC="#c8dff2" rim={0.48} fill={0.46} disc={null} stars={false} fog="#1d2b35" sky="#141e26" />
      <HospitalExam t={t} />
      {v?.hero !== false && (
        <Person s={MITCH_BED} at={mAt} rot={0.2} t={t + (v?.off || 0)} pose={mPose} expr={v?.expr || 'shock'} seed={3} talk={v?.who === 'man' ? v?.lip : 0} />
      )}
      {v?.doc !== false && (
        <Person s={DOCTOR} at={[0.95, 0, 0.35]} rot={-1.15} t={t + (v?.off || 0)} pose={v?.dpose || 'idle'} expr={v?.dexpr || 'sad'} seed={6} talk={v?.who === 'oldman' ? v?.lip : 0} />
      )}
    </>
  );
};
hospital.cam = (v): CamSpec => {
  const view = v?.view || 'exam';
  const k = FR[v?.fr as string] ?? 1;
  if (view === 'scan') return { p: [-0.55, 1.58, -0.35 - (1 - k) * 0.8], l: [-0.6, 1.56, -2.92], fov: 40, move: v?.cm || 'push', amt: 0.2, dir: v?.dir ?? 1 };
  if (view === 'monitor') return { p: [0.35, 1.25, 0.85 * k + 0.35], l: [1.25, 1.12, -0.7], fov: 40, move: v?.cm || 'pull', amt: 0.18, dir: v?.dir ?? 1 };
  if (view === 'doc') return { p: [-0.15, 1.48, 1.45 * k + 0.55], l: [0.95, 1.42, 0.35], fov: 40, move: v?.cm || 'push', amt: 0.22, dir: v?.dir ?? 1 };
  return { p: [1.2 * k + 0.35, 1.48, 2.75 * k + 0.5], l: [0.15, 1.24, 0.1], fov: 44, move: v?.cm || 'orbit', amt: 0.26, dir: v?.dir ?? 1 };
};
hospital.overlay = ({ t, len, v, W, H }) => {
  if (!v?.tag) return null;
  const pt: V3 = v?.view === 'scan' ? [-0.4, 1.6, -2.9] : v?.view === 'doc' ? headTop(DOCTOR, [0.95, 0, 0.35]) : headTop(MITCH_BED, [-0.45, 0.52, 0.05]);
  return <OverlayTags cam={hospital.cam!(v, t, len)} W={W} H={H} t={t} len={len} items={[{ at: pt, text: String(v.tag), at2: 0.25, red: v.tag === 'MISSING KIDNEY' || v.tag === 'NO SURVIVOR' }]} />;
};

// ---- 5. HALLWAY (return aftermath: blood pools + tar bundle beside door, ZERO graphic bodies)
const hallway: Set3 = ({ t, v }: SetP) => {
  const mAt: V3 = v?.angle === 'floor' ? [-0.72, 0, -1.05] : [-0.25, 0, 0.55];
  return (
    <>
      <Night t={t} indoor density={0.025} amb={0.76} moonI={0.95} moonC="#8cb0e0" rim={0.5} fill={0.42} disc={null} stars={false} fog={KIT.fog} sky={KIT.night} />
      <SuburbanHallway t={t} blood={v?.blood !== false} />
      {v?.hero !== false && (
        <Person s={MITCH} at={mAt} rot={Math.PI - 0.15} t={t + (v?.off || 0)} pose={v?.pose || 'recoil'} expr={v?.expr || 'shock'} seed={3} tremble={1.2} />
      )}
      {v?.mom && <Person s={MOM} at={[0.35, 0, 1.65]} rot={Math.PI} t={t} pose="idle" expr="sad" seed={12} />}
    </>
  );
};
hallway.cam = (v): CamSpec => {
  const k = FR[v?.fr as string] ?? 1;
  if (v?.angle === 'floor') return { p: [-0.15, 1.18, 0.55 + 0.85 * k], l: [0.35, 0.18, -2.15], fov: 44, move: v?.cm || 'push', amt: 0.24, dir: v?.dir ?? 1 };
  if (v?.angle === 'face') return { p: [-0.55, 1.44, 0.55 + 1.55 * k], l: [-0.25, 1.4, 0.55], fov: 40, move: v?.cm || 'push', amt: 0.22, dir: v?.dir ?? 1 };
  return { p: [0.35, 1.46, 2.75 * k + 0.6], l: [0.05, 1.15, -2.5], fov: 46, move: v?.cm || 'dolly', p2: [0.2, 1.42, 1.95 * k], l2: [0.15, 0.95, -3.2], dir: v?.dir ?? 1 };
};
hallway.overlay = ({ t, len, v, W, H }) => {
  if (!v?.tag) return null;
  const pt: V3 = v?.angle === 'floor' ? [0.45, 0.14, -2.15] : headTop(MITCH, [-0.25, 0, 0.55]);
  return <OverlayTags cam={hallway.cam!(v, t, len)} W={W} H={H} t={t} len={len} items={[{ at: pt, text: String(v.tag), at2: 0.25, red: v.tag === 'EDWIN GONE' }]} />;
};

// ---- 6. WOODS (midnight escape from Edwin's house + tripping on root/rock)
const woods: Set3 = ({ t, v }: SetP) => {
  const view = v?.view || 'run';
  const pose = v?.pose || (view === 'trip' ? 'crouch' : 'run');
  return (
    <>
      <Night t={t} density={0.032} amb={0.62} moonI={1.35} moonC="#8cb4e6" rim={0.65} fill={0.45} disc={[-28, 22, -90]} stars fog={KIT.fog} sky={KIT.night} />
      <MidnightWoods t={t} porch={v?.porch ?? 1} />
      {v?.hero !== false && (
        <Person s={MITCH} at={view === 'trip' ? [0.1, 0, 0.9] : [0, 0, 1.5]} rot={view === 'house' ? Math.PI : 0.2} t={t + (v?.off || 0)} pose={pose} expr={v?.expr || 'fear'} travel={false} seed={3} />
      )}
      {v?.lurk && <Creature c={JACK} at={[-0.95, 0, -2.2]} rot={0.25} t={t} pose={v?.cpose || 'stalk'} travel={false} seed={9} />}
    </>
  );
};
woods.cam = (v): CamSpec => {
  const view = v?.view || 'run';
  const k = FR[v?.fr as string] ?? 1;
  const ly = v?.pose === 'crouch' || v?.pose === 'kneel' ? 0.85 : 1.32;
  if (view === 'house') return { p: [0.85, 1.65, 3.8 * k], l: [-0.4, 2.2, -8.5], fov: 46, move: v?.cm || 'pull', amt: 0.35, dir: v?.dir ?? 1 };
  if (view === 'trip') return { p: [-1.15, 0.95, 2.55 * k + 0.7], l: [0.1, 0.6, 0.75], fov: 44, move: v?.cm || 'drop', amt: 0.26, dir: v?.dir ?? 1 };
  return { p: [1.35 * k + 0.4, ly + 0.25, 3.6 * k + 1.1], l: [0, ly, 0.9], fov: 46, move: v?.cm || 'follow', l2: [0, ly, -0.2], dir: v?.dir ?? 1 };
};
woods.overlay = ({ t, len, v, W, H }) => {
  if (!v?.tag) return null;
  const pt: V3 = v?.view === 'trip' ? [0.2, 0.28, 0.6] : v?.view === 'house' ? [-0.4, 3.2, -6.0] : headTop(MITCH, [0, 0, 1.5]);
  return <OverlayTags cam={woods.cam!(v, t, len)} W={W} H={H} t={t} len={len} items={[{ at: pt, text: String(v.tag), at2: 0.25 }]} />;
};

// ---- 7. ARCHIVE DESK (2009 DeviantArt portrait / 2010 /v/ post / 2012 Azelf5000 / Folklore influences)
const archive: Set3 = ({ t, v }: SetP) => (
  <>
    <Night t={t} indoor density={0.024} amb={0.76} moonI={0.95} rim={0.45} fill={0.44} disc={null} stars={false} fog="#121a28" sky="#0b101a" />
    <ArchiveDesk t={t} mode={v?.mode || 'portrait'} />
    {v?.hero && <Person s={MITCH} at={[-0.1, 0, 0.12]} rot={Math.PI} t={t} pose="sit" expr={v?.expr || 'calm'} seed={5} />}
  </>
);
archive.cam = (v): CamSpec => {
  const k = FR[v?.fr as string] ?? 1;
  if (v?.angle === 'screen') return { p: [0.18, 1.16, -0.02], l: [0, 1.12, -0.82], fov: 38, move: v?.cm || 'push', amt: 0.24, dir: v?.dir ?? 1 };
  if (v?.angle === 'over') return { p: [0.78, 1.44, 0.92], l: [0, 1.12, -0.82], fov: 44, move: v?.cm || 'arc', amt: 0.28, dir: v?.dir ?? 1 };
  return { p: [0.65 * k, 1.4, 1.9 * k], l: [0, 1.06, -0.82], fov: 44, move: v?.cm || 'truck', amt: 0.6, dir: v?.dir ?? 1 };
};
archive.overlay = ({ t, len, v, W, H }) => v?.tag ? <OverlayTags cam={archive.cam!(v, t, len)} W={W} H={H} t={t} len={len} items={[{ at: [0, 1.16, -0.82], text: String(v.tag), at2: 0.25 }]} /> : null;

// ---- 8. END SCREEN (last 20 s of long video: Mitch looking back in the dark woods / bedroom threshold; NO blood)
const END_ZONES = {
  videoA: { x: 1110, y: 112, w: 704, h: 396 },
  videoB: { x: 1110, y: 572, w: 704, h: 396 },
  subscribe: { cx: 905, cy: 830, r: 112 },
};
const end: Set3 = ({ t }: SetP) => (
  <>
    <Night t={t} indoor density={0.032} amb={0.65} moonI={1.0} moonC="#8cb0e0" rim={0.55} fill={0.42} disc={null} stars={false} fog={KIT.fog} sky={KIT.night} />
    <MitchBedroom t={t} lamp={0} winOpen bump={0.3} tar={false} />
    <Person s={MITCH} at={[0.05, 0, 1.45]} rot={Math.PI - 0.35} t={t} pose="look" expr="fear" seed={3} />
    <Creature c={JACK} at={[0.55, 0, -2.3]} rot={0.08} t={t} pose="stand" seed={9} />
    <pointLight position={[0.55, 1.8, -1.35]} intensity={2.4} distance={6} color="#8ab4f2" />
    <Halo at={[0.05, 1.8, 1.45]} r={2.0} c={KIT.cold} o={0.08} t={t} />
  </>
);
end.cam = (): CamSpec => ({ p: [0.55, 1.42, 4.1], l: [-0.15, 1.15, -1.0], fov: 44, move: 'hold', breath: 0.7 });
end.overlay = ({ t }) => {
  const a = Math.min(1, t / 1.1);
  const frameBox = (x: number, y: number, w: number, h: number, phase: number) => {
    const o = (0.55 + 0.18 * Math.sin(t * 2 + phase)) * a;
    const c = 32;
    return (
      <g opacity={o}>
        <rect x={x} y={y} width={w} height={h} rx={10} fill="#0a0e17" opacity={0.58} />
        <rect x={x} y={y} width={w} height={h} rx={10} fill="none" stroke="#dce6f5" strokeWidth={2} opacity={0.35} />
        {[[x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1]].map(([px, py, sx, sy], i) => (
          <path key={i} d={`M${px},${py + sy * c} V${py} H${px + sx * c}`} stroke="#dce6f5" strokeWidth={5} fill="none" />
        ))}
      </g>
    );
  };
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      <g opacity={a}>
        <text x={92} y={175} fill="#eef3fa" fontFamily="Lora, Georgia, serif" fontWeight={700} fontSize={62} letterSpacing={1}>Would you open</text>
        <text x={92} y={254} fill="#eef3fa" fontFamily="Lora, Georgia, serif" fontWeight={700} fontSize={62} letterSpacing={1}>your eyes, or run?</text>
        <rect x={92} y={282} width={150} height={6} fill={KIT.red} />
        <text x={92} y={1035} fill="#dce6f5" opacity={0.62} fontFamily="Lora, Georgia, serif" fontSize={26} letterSpacing={6}>SCROLL KAOS</text>
      </g>
      {frameBox(END_ZONES.videoA.x, END_ZONES.videoA.y, END_ZONES.videoA.w, END_ZONES.videoA.h, 0)}
      {frameBox(END_ZONES.videoB.x, END_ZONES.videoB.y, END_ZONES.videoB.w, END_ZONES.videoB.h, 1)}
      <g opacity={(0.62 + 0.2 * Math.sin(t * 2.2)) * a}>
        <circle cx={END_ZONES.subscribe.cx} cy={END_ZONES.subscribe.cy} r={END_ZONES.subscribe.r} fill="#0a0e17" opacity={0.52} />
        <circle cx={END_ZONES.subscribe.cx} cy={END_ZONES.subscribe.cy} r={END_ZONES.subscribe.r + 10} fill="none" stroke={KIT.red} strokeWidth={5} />
      </g>
    </svg>
  );
};

// ---- 9. QCARD
const qcard: Set3 = ({ t }: SetP) => (
  <>
    <Night t={t} indoor density={0.03} amb={0.7} moonI={1.0} rim={0.4} fill={0.4} disc={null} stars={false} fog={KIT.fog} sky={KIT.night} />
    <MitchBedroom t={t} lamp={0} winOpen />
  </>
);
qcard.cam = (): CamSpec => ({ p: [0.4, 1.4, 2.8], l: [-0.2, 1.1, -0.5], fov: 44, move: 'push', amt: 0.2 });
qcard.overlay = ({ t }) => (
  <div style={{ position: 'absolute', left: 160, right: 160, top: 380, textAlign: 'center', fontFamily: 'Lora, Georgia, serif', fontWeight: 700, fontSize: 54, color: '#eef3fa', opacity: Math.min(1, t / 0.6), textShadow: '0 4px 18px rgba(0,0,0,0.9)' }}>
    {QUESTION_TEXT}
  </div>
);

export const SETS: Record<string, Set3> = { bedroom, reveal, kitchen, hospital, hallway, woods, archive, end, qcard };
export const _sl = { sway, M, G };
