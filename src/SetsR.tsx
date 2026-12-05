import React from 'react';
import { Set3, SetP } from './Stage3';
import { CamSpec } from './k3/Cam';
import { V3, M, G, sway } from './k3/core';
import { Night } from './k3/World';
import { Person, headTop } from './k3/Person';
import { Creature, cAnchors } from './k3/Creature';
import { MonsterIntro, introCam, IntroBeat, flashK } from './k3/Intro';
import {
  KIT, MITCH, MITCH_BED, EDWIN, DOCTOR, MOM, JACK, OverlayTags,
  MitchBedroom, KitchenMorning, HospitalExam, SuburbanHallway, MidnightWoods, ArchiveDesk,
} from './EyelessJackKit';

// =============================================================================================================
//  REEL SETS (1080x1920, 9:16) — drawn natively for vertical framing (imports NOTHING from SetsL.tsx!).
// =============================================================================================================
const FR: Record<string, number> = { wide: 1.0, waist: 0.68, bust: 0.48, close: 0.36, detail: 0.26 };

const rbedroom: Set3 = ({ t, len, v }: SetP) => {
  const view = v?.view || 'bed';
  const flash = v?.flash ? flashK(t, len * 0.45, 0.85) : 0;
  const pose = v?.pose || (view === 'bed' ? 'sleep' : 'look');
  const horiz = pose === 'sleep' || pose === 'lie' || pose === 'faint';
  const heroAt: V3 = view === 'bed' ? [-1.05, horiz ? -0.34 : 0.14, horiz ? 0.5 : 0.35] : view === 'mantel' ? [2.1, 0, -0.15] : view === 'window' ? [-1.8, 0, -1.9] : [0.35, 0, 0.6];
  return (
    <>
      <Night t={t} indoor density={0.028} amb={0.72} moonI={1.15} moonC="#8cb0e0" rim={0.55} fill={0.44} disc={null} stars={false} fog={KIT.fog} sky={KIT.night} />
      <MitchBedroom t={t} lamp={v?.lamp ?? (view === 'mantel' ? 0.85 : 0)} winOpen={v?.winOpen !== false} bump={view === 'bed' ? 0.9 : 0.2} tar={!!v?.tar} flash={flash} />
      {v?.hero !== false && (
        <Person s={MITCH_BED} at={heroAt} rot={view === 'bed' ? 0 : view === 'mantel' ? 1.15 : -0.3} t={t + (v?.off || 0)} pose={pose} expr={v?.expr || (pose === 'sleep' ? 'sleepy' : 'fear')} tremble={v?.tremble} seed={3} />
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
rbedroom.cam = (v): CamSpec => {
  const view = v?.view || 'bed';
  const k = FR[v?.fr as string] ?? 1;
  const pose = v?.pose || (view === 'bed' ? 'sleep' : 'look');
  if (view === 'window') return { p: [-0.8, 1.56, 0.1 - (1 - k) * 0.9], l: [-2.0, 1.5, -3.6], fov: 56, move: v?.cm || 'push', amt: 0.24, dir: v?.dir ?? 1 };
  if (view === 'mantel') {
    const ly = v?.hero === false ? 1.05 : 1.38;
    const kz = v?.hero === false ? 1.25 * k + 0.15 : 1.75 * k + 0.45;
    return { p: [0.6 + (1 - k) * 0.35, ly + 0.14, kz], l: [2.4, ly - 0.08, -0.28], fov: 56, move: v?.cm || 'push', amt: 0.22, dir: v?.dir ?? 1 };
  }
  if (view === 'tar') return { p: [0.55, 1.02, 1.85 * k], l: [-0.45, 0.12, 0.38], fov: 54, move: v?.cm || 'drop', amt: 0.2, dir: v?.dir ?? 1 };
  if (view === 'bed') {
    const ly = pose === 'sleep' ? 0.72 : 1.12;
    return { p: [0.35 * k + 0.3, ly + 0.58, 1.95 * k + 0.45], l: [-1.05, ly, 0.25], fov: 56, move: v?.cm || 'orbit', amt: 0.28, dir: v?.dir ?? 1 };
  }
  const ly = pose === 'cower' ? 0.88 : pose === 'sit' ? 1.15 : 1.38;
  return { p: [0.9 * k + 0.3, ly + 0.22, 3.0 * k + 0.5], l: [0.35, ly, -0.4], fov: 58, move: v?.cm || 'dolly', p2: [0.6 * k + 0.2, ly + 0.22, 2.35 * k + 0.2], l2: [0.25, ly, -1.2], dir: v?.dir ?? 1 };
};
rbedroom.overlay = ({ t, len, v, W, H }) => {
  if (!v?.tag) return null;
  const view = v?.view || 'bed';
  const pt: V3 = view === 'mantel' ? [2.7, 1.15, -0.32] : view === 'window' ? [-2.0, 1.85, -3.5] : v?.lurk ? cAnchors(JACK, [1.25, 0, -2.0], -0.45).head : [-1.05, 1.15, 0.25];
  return <OverlayTags cam={rbedroom.cam!(v, t, len)} W={W} H={H} t={t} len={len} vert items={[{ at: pt, text: String(v.tag), at2: 0.25, red: v.tag === '01:00 AM' || v.tag === 'BLACK TAR' }]} />;
};

const R_AT: V3 = [0.65, 0, -1.55];
const R_ROT = 0.2;
const rreveal: Set3 = ({ t, len, v }: SetP) => {
  const beat: IntroBeat = v?.beat || 'loom';
  const hit = beat === 'lunge' ? flashK(t, len * 0.76, 0.9) : 0;
  const bedside = beat === 'over' || beat === 'sockets';
  const at: V3 = bedside ? [0.15, 0, 0.25] : R_AT;
  const rot = bedside ? -Math.PI / 2 : R_ROT;
  return (
    <>
      <Night t={t} indoor density={0.032} amb={0.58} moonI={1.0} moonC="#8cb0e0" rim={0.55} fill={0.38} disc={null} stars={false} fog={KIT.fog} sky={KIT.night} />
      <MitchBedroom t={t} lamp={0} winOpen bump={0.95} tar={beat === 'sockets' || beat === 'over' || beat === 'lunge'} flash={hit} />
      <Person s={MITCH_BED} at={beat === 'lunge' ? [-1.05, 0.14, 0.4] : [-1.05, -0.34, 0.5]} rot={0} t={t} pose={beat === 'lunge' ? 'recoil' : 'sleep'} expr={beat === 'dark' ? 'sleepy' : 'fear'} tremble={beat === 'over' ? 1.5 : 0.4} seed={3} />
      <MonsterIntro c={JACK} beat={beat} t={t} len={len} at={at} rot={rot} />
      <pointLight position={[bedside ? -0.55 : 0.2, 1.65, bedside ? 0.85 : -0.5]} intensity={2.4} distance={6.5} color="#8ab4f2" />
      {hit > 0 && <pointLight position={[0.1, 1.4, 1.4]} intensity={12 * hit} distance={10} decay={1.2} color="#eef6ff" />}
    </>
  );
};
rreveal.cam = (v): CamSpec => {
  const beat: IntroBeat = v?.beat || 'loom';
  const bedside = beat === 'over' || beat === 'sockets';
  const at: V3 = bedside ? [0.15, 0, 0.25] : R_AT;
  const rot = bedside ? -Math.PI / 2 : R_ROT;
  const c = introCam(beat, at, JACK.height, rot);
  return { ...c, fov: (c.fov ?? 44) + 12 };
};
rreveal.overlay = ({ t, len, v, W, H }) => {
  if (!v?.tag) return null;
  const beat: IntroBeat = v?.beat || 'loom';
  const bedside = beat === 'over' || beat === 'sockets';
  const at: V3 = bedside ? [0.15, 0, 0.25] : R_AT;
  const rot = bedside ? -Math.PI / 2 : R_ROT;
  return <OverlayTags cam={rreveal.cam!(v, t, len)} W={W} H={H} t={t} len={len} vert items={[{ at: cAnchors(JACK, at, rot).head, text: String(v.tag), at2: 0.3, red: true }]} />;
};

const rkitchen: Set3 = ({ t, v }: SetP) => {
  const view = v?.view || 'table';
  const mAt: V3 = view === 'mirror' ? [0.45, 0, -2.05] : [0.85, 0, 0.42];
  return (
    <>
      <Night t={t} indoor density={0.015} amb={0.92} moonI={1.25} moonC="#d8e4f2" rim={0.5} fill={0.5} disc={null} stars={false} fog="#2b333e" sky="#1e2530" />
      <KitchenMorning t={t} spill={v?.spill !== false} />
      {v?.hero !== false && <Person s={MITCH} at={mAt} rot={view === 'mirror' ? Math.PI : -0.9} t={t + (v?.off || 0)} pose={v?.pose || (view === 'mirror' ? 'recoil' : 'sit')} expr={v?.expr || 'shock'} seed={3} />}
      {view !== 'mirror' && <Person s={EDWIN} at={view === 'spill' ? [-0.9, 0, 0.5] : [-0.45, 0, -0.35]} rot={0.5} t={t + (v?.off || 0)} pose={v?.epose || 'recoil'} expr={v?.eexpr || 'shock'} seed={8} />}
    </>
  );
};
rkitchen.cam = (v): CamSpec => {
  const view = v?.view || 'table';
  const k = FR[v?.fr as string] ?? 1;
  if (view === 'spill') return { p: [-0.25, 1.25, 2.45 * k + 0.3], l: [-0.75, 0.42, 0.68], fov: 56, move: v?.cm || 'drop', amt: 0.22, dir: v?.dir ?? 1 };
  if (view === 'mirror') return { p: [0.9, 1.54, -0.1 - (1 - k) * 0.55], l: [0.48, 1.48, -2.5], fov: 56, move: v?.cm || 'push', amt: 0.22, dir: v?.dir ?? 1 };
  const ly = (v?.pose === 'look' || v?.pose === 'recoil' || v?.pose === 'idle') ? 1.38 : 1.15;
  return { p: [1.55 * k + 0.35, ly + 0.28, 2.6 * k + 0.4], l: [0.25, ly, 0.05], fov: 56, move: v?.cm || 'arc', amt: 0.26, dir: v?.dir ?? 1 };
};
rkitchen.overlay = ({ t, len, v, W, H }) => v?.tag ? <OverlayTags cam={rkitchen.cam!(v, t, len)} W={W} H={H} t={t} len={len} vert items={[{ at: v?.view === 'spill' ? [-0.65, 0.14, 0.85] : headTop(MITCH, [0.85, 0, 0.42]), text: String(v.tag), at2: 0.25, red: true }]} /> : null;

const rhospital: Set3 = ({ t, v }: SetP) => {
  const mPose = v?.pose || 'sit';
  const horiz = mPose === 'lie' || mPose === 'sleep' || mPose === 'faint';
  return (
    <>
      <Night t={t} indoor density={0.018} amb={0.86} moonI={1.0} moonC="#c8dff2" rim={0.48} fill={0.46} disc={null} stars={false} fog="#1d2b35" sky="#141e26" />
      <HospitalExam t={t} />
      {v?.hero !== false && <Person s={MITCH_BED} at={[-0.45, horiz ? -0.34 : 0.12, horiz ? 0.2 : 0.05]} rot={0.2} t={t + (v?.off || 0)} pose={mPose} expr={v?.expr || 'shock'} seed={3} />}
      {v?.doc !== false && <Person s={DOCTOR} at={[0.95, 0, 0.35]} rot={-1.15} t={t + (v?.off || 0)} pose={v?.dpose || 'idle'} expr={v?.dexpr || 'sad'} seed={6} />}
    </>
  );
};
rhospital.cam = (v): CamSpec => {
  const view = v?.view || 'exam';
  const k = FR[v?.fr as string] ?? 1;
  if (view === 'scan') return { p: [-0.55, 1.56, -0.15 - (1 - k) * 0.8], l: [-0.6, 1.5, -2.92], fov: 54, move: v?.cm || 'push', amt: 0.2, dir: v?.dir ?? 1 };
  if (view === 'doc') return { p: [-0.1, 1.54, 1.65 * k + 0.55], l: [0.95, 1.35, 0.35], fov: 54, move: v?.cm || 'push', amt: 0.22, dir: v?.dir ?? 1 };
  return { p: [1.15 * k + 0.35, 1.54, 3.0 * k + 0.5], l: [0.15, 1.18, 0.1], fov: 56, move: v?.cm || 'orbit', amt: 0.26, dir: v?.dir ?? 1 };
};
rhospital.overlay = ({ t, len, v, W, H }) => v?.tag ? <OverlayTags cam={rhospital.cam!(v, t, len)} W={W} H={H} t={t} len={len} vert items={[{ at: v?.view === 'scan' ? [-0.4, 1.6, -2.9] : headTop(MITCH_BED, [-0.45, 0.52, 0.05]), text: String(v.tag), at2: 0.25, red: true }]} /> : null;

const rhallway: Set3 = ({ t, v }: SetP) => {
  const mAt: V3 = v?.angle === 'floor' ? [-0.72, 0, -1.05] : [-0.25, 0, 0.55];
  return (
    <>
      <Night t={t} indoor density={0.025} amb={0.76} moonI={0.95} moonC="#8cb0e0" rim={0.5} fill={0.42} disc={null} stars={false} fog={KIT.fog} sky={KIT.night} />
      <SuburbanHallway t={t} blood={v?.blood !== false} />
      {v?.hero !== false && <Person s={MITCH} at={mAt} rot={Math.PI - 0.15} t={t + (v?.off || 0)} pose={v?.pose || 'recoil'} expr={v?.expr || 'shock'} seed={3} tremble={1.2} />}
      {v?.mom && <Person s={MOM} at={[0.35, 0, 1.65]} rot={Math.PI} t={t} pose="idle" expr="sad" seed={12} />}
    </>
  );
};
rhallway.cam = (v): CamSpec => {
  const k = FR[v?.fr as string] ?? 1;
  if (v?.angle === 'floor') return { p: [-0.15, 1.24, 0.7 + 0.9 * k], l: [0.35, 0.16, -2.15], fov: 56, move: v?.cm || 'push', amt: 0.24, dir: v?.dir ?? 1 };
  if (v?.angle === 'face') return { p: [-0.55, 1.5, 0.55 + 1.75 * k], l: [-0.25, 1.38, 0.55], fov: 54, move: v?.cm || 'push', amt: 0.22, dir: v?.dir ?? 1 };
  return { p: [0.35, 1.54, 3.0 * k + 0.6], l: [0.05, 1.08, -2.5], fov: 58, move: v?.cm || 'dolly', p2: [0.2, 1.5, 2.1 * k], l2: [0.15, 0.9, -3.2], dir: v?.dir ?? 1 };
};
rhallway.overlay = ({ t, len, v, W, H }) => v?.tag ? <OverlayTags cam={rhallway.cam!(v, t, len)} W={W} H={H} t={t} len={len} vert items={[{ at: v?.angle === 'floor' ? [0.45, 0.14, -2.15] : headTop(MITCH, [-0.25, 0, 0.55]), text: String(v.tag), at2: 0.25, red: true }]} /> : null;

const rwoods: Set3 = ({ t, v }: SetP) => {
  const view = v?.view || 'run';
  return (
    <>
      <Night t={t} density={0.032} amb={0.62} moonI={1.35} moonC="#8cb4e6" rim={0.65} fill={0.45} disc={[-28, 22, -90]} stars fog={KIT.fog} sky={KIT.night} />
      <MidnightWoods t={t} porch={v?.porch ?? 1} />
      {v?.hero !== false && <Person s={MITCH} at={view === 'trip' ? [0.1, 0, 0.9] : [0, 0, 1.5]} rot={view === 'house' ? Math.PI : 0.2} t={t + (v?.off || 0)} pose={v?.pose || (view === 'trip' ? 'crouch' : 'run')} expr={v?.expr || 'fear'} travel={false} seed={3} />}
      {v?.lurk && <Creature c={JACK} at={[-0.95, 0, -2.2]} rot={0.25} t={t} pose={v?.cpose || 'stalk'} travel={false} seed={9} />}
    </>
  );
};
rwoods.cam = (v): CamSpec => {
  const view = v?.view || 'run';
  const k = FR[v?.fr as string] ?? 1;
  const ly = v?.pose === 'crouch' || v?.pose === 'kneel' ? 0.85 : 1.32;
  if (view === 'house') return { p: [0.8, 1.75, 4.1 * k], l: [-0.4, 2.0, -8.5], fov: 58, move: v?.cm || 'pull', amt: 0.35, dir: v?.dir ?? 1 };
  if (view === 'trip') return { p: [-1.1, 1.05, 2.75 * k + 0.7], l: [0.1, 0.55, 0.75], fov: 56, move: v?.cm || 'drop', amt: 0.26, dir: v?.dir ?? 1 };
  return { p: [1.3 * k + 0.4, ly + 0.3, 3.9 * k + 1.1], l: [0, ly, 0.9], fov: 58, move: v?.cm || 'follow', l2: [0, ly, -0.2], dir: v?.dir ?? 1 };
};
rwoods.overlay = ({ t, len, v, W, H }) => v?.tag ? <OverlayTags cam={rwoods.cam!(v, t, len)} W={W} H={H} t={t} len={len} vert items={[{ at: headTop(MITCH, [0, 0, 1.5]), text: String(v.tag), at2: 0.25 }]} /> : null;

const rarchive: Set3 = ({ t, v }: SetP) => (
  <>
    <Night t={t} indoor density={0.024} amb={0.76} moonI={0.95} rim={0.45} fill={0.44} disc={null} stars={false} fog="#121a28" sky="#0b101a" />
    <ArchiveDesk t={t} mode={v?.mode || 'portrait'} />
    {v?.hero && <Person s={MITCH} at={[-0.1, 0, 0.12]} rot={Math.PI} t={t} pose="sit" expr="calm" seed={5} />}
  </>
);
rarchive.cam = (v): CamSpec => {
  const k = FR[v?.fr as string] ?? 1;
  return { p: [0.45 * k, 1.5, 2.05 * k], l: [0, 0.98, -0.82], fov: 56, move: v?.cm || 'arc', amt: 0.28, dir: v?.dir ?? 1 };
};
rarchive.overlay = ({ t, len, v, W, H }) => v?.tag ? <OverlayTags cam={rarchive.cam!(v, t, len)} W={W} H={H} t={t} len={len} vert items={[{ at: [0, 1.25, -0.82], text: String(v.tag), at2: 0.25 }]} /> : null;

const rqcard: Set3 = ({ t }: SetP) => (
  <>
    <Night t={t} indoor density={0.03} amb={0.68} moonI={1.0} moonC="#8cb0e0" rim={0.5} fill={0.4} disc={null} stars={false} fog={KIT.fog} sky={KIT.night} />
    <MitchBedroom t={t} lamp={0} winOpen bump={0.3} />
    <Person s={MITCH} at={[0.1, 0, 1.4]} rot={Math.PI - 0.35} t={t} pose="look" expr="fear" seed={3} />
    <Creature c={JACK} at={[0.45, 0, -2.2]} rot={0.08} t={t} pose="stand" seed={9} />
    <pointLight position={[0.45, 1.85, -1.25]} intensity={2.4} distance={6} color="#8ab4f2" />
  </>
);
rqcard.cam = (): CamSpec => ({ p: [0.4, 1.52, 4.3], l: [0.0, 1.15, -0.8], fov: 58, move: 'hold', breath: 0.7 });
rqcard.overlay = ({ t }) => {
  const a = Math.min(1, t / 0.6);
  return (
    <div style={{
      position: 'absolute', left: 72, right: 72, top: 240, textAlign: 'center', opacity: a,
      fontFamily: 'Lora, Georgia, serif', fontWeight: 700, fontSize: 64, lineHeight: 1.15, color: '#eef3fa',
      textShadow: '0 6px 24px rgba(0,0,0,0.96)',
    }}>
      Would you open
      <div style={{ color: '#e02424', marginTop: 10 }}>your eyes, or run?</div>
    </div>
  );
};

export const SETS: Record<string, Set3> = { rbedroom, rreveal, rkitchen, rhospital, rhallway, rwoods, rarchive, rqcard };
export const _sr = { sway, M, G };
