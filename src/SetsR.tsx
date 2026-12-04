import React from 'react';
import { Set3, SetP } from './Stage3';
import { CamSpec } from './k3/Cam';
import { V3, M, G, ss, sway } from './k3/core';
import { Night } from './k3/World';
import { Person, headTop } from './k3/Person';
import { Creature, cAnchors } from './k3/Creature';
import { MonsterIntro, introCam, IntroBeat, flashK } from './k3/Intro';
import {
  KIT, GARY, RECEPTIONIST, WANDERER, DENIZEN, OverlayTags, BlueSchoolChair,
  ClinicWaiting, YellowMaze, BackroomsJunction, TerminalDesk, IndustrialLevel,
} from './BackroomsKit';

// =============================================================================================================
//  REEL SETS (1080x1920, 9:16) — drawn natively for vertical framing (imports NOTHING from SetsL.tsx!).
// =============================================================================================================
const FR: Record<string, number> = { wide: 1.0, waist: 0.68, bust: 0.48, close: 0.36, detail: 0.26 };
const d = (v: any, base: number) => base * (FR[v?.fr as string] ?? 1);

const rmaze: Set3 = ({ t, v }: SetP) => {
  const angle = v?.angle || 'corridor';
  const heroAt: V3 = angle === 'deadend' ? [0.1, 0, -1.5] : [0.2, 0, -0.5];
  const lurkAt: V3 = angle === 'corner' ? [0.35, 0.06, -3.0] : [-0.3, 0.06, -4.8];
  return (
    <>
      <Night t={t} indoor density={v?.dim ? 0.04 : 0.03} amb={0.75} moonI={1.0} rim={0.5} fill={0.44} disc={null} stars={false} fog={KIT.fog} sky={KIT.night} />
      <YellowMaze t={t} chair={v?.chair !== false} exit={!!v?.exit} shadowEnd={!!v?.dim} seed={19 + (v?.alt ? 5 : 0)} />
      {v?.hero && (
        <Person s={GARY} at={heroAt} rot={angle === 'deadend' ? Math.PI : 0.25} t={t + (v?.off || 0)} pose={v?.pose || 'walk'} expr={v?.expr || 'fear'} travel={false} tremble={v?.tremble} seed={3} />
      )}
      {v?.lurk && <Creature c={DENIZEN} at={lurkAt} rot={0.1} t={t + (v?.off || 0)} pose={v?.cpose || 'stalk'} travel={false} seed={9} />}
    </>
  );
};
rmaze.cam = (v): CamSpec => {
  const angle = v?.angle || 'corridor';
  const k = FR[v?.fr as string] ?? 1;
  if (angle === 'chair') return { p: [-0.75 + 1.1 * k, 1.35, -0.8 + 2.8 * k], l: [-0.75, 0.45, -0.8], fov: 56, move: v?.cm || 'orbit', amt: 0.35, dir: v?.dir ?? 1 };
  if (angle === 'deadend') return { p: [0.3, 1.5, -1.5 + 3.4 * k], l: [0.15, 1.35, -3.6], fov: 56, move: v?.cm || 'push', amt: 0.26, dir: v?.dir ?? 1 };
  if (angle === 'corner') return { p: [-1.35 - 0.25 * k, 1.48, 1.9 + 1.1 * k], l: [-0.15, 1.2, -1.2], fov: 56, move: v?.cm || 'truck', amt: 0.55, dir: v?.dir ?? 1 };
  return { p: [0.4, 1.52, d(v, 3.8)], l: [0.1, 1.25, -3.4], fov: 58, move: v?.cm || 'dolly', p2: [0.3, 1.52, d(v, 2.7)], l2: [0.08, 1.24, -4.6], dir: v?.dir ?? 1 };
};
rmaze.overlay = ({ t, len, v, W, H }) => {
  if (!v?.tag) return null;
  const angle = v?.angle || 'corridor';
  const heroAt: V3 = angle === 'deadend' ? [0.1, 0, -1.5] : [0.2, 0, -0.5];
  const lurkAt: V3 = angle === 'corner' ? [0.35, 0.06, -3.0] : [-0.3, 0.06, -4.8];
  const pt: V3 = v?.lurk ? cAnchors(DENIZEN, lurkAt, 0.1).head
    : v.tag === 'BLUE CHAIR' ? [-0.75, 0.72, -0.8]
    : v.tag === 'NO EXIT' ? [0.25, 2.52, -3.7]
    : v.hero ? headTop(GARY, heroAt) : [0.2, 1.65, -2.0];
  return <OverlayTags cam={rmaze.cam!(v, t, len)} W={W} H={H} t={t} len={len} vert items={[{ at: pt, text: String(v.tag), at2: 0.25, red: v.tag === 'NO EXIT' }]} />;
};

const rclinic: Set3 = ({ t, v }: SetP) => {
  const view = v?.view || 'lobby';
  const garyAt: V3 = view === 'desk' ? [0.42, 0, -1.28] : [-2.2, 0, -2.58];
  return (
    <>
      <Night t={t} indoor density={0.016} amb={0.86} moonI={0.95} rim={0.45} fill={0.48} disc={null} stars={false} fog="#2b2a22" sky="#1e1e18" />
      <ClinicWaiting t={t} tvSlide={v?.alt ? 1 : 0} />
      {v?.hero !== false && (
        <Person s={GARY} at={garyAt} rot={view === 'desk' ? 1.95 : 0} t={t + (v?.off || 0)} pose={v?.pose || (view === 'desk' ? 'idle' : 'sit')} expr={v?.expr || 'calm'} seed={3} />
      )}
      {(view === 'lobby' || view === 'desk') && (
        <Person s={RECEPTIONIST} at={[2.75, 0, -2.32]} rot={-0.55} t={t + (v?.off || 0)} pose={v?.lpose || 'idle'} expr={v?.lexpr || 'calm'} seed={7} />
      )}
    </>
  );
};
rclinic.cam = (v): CamSpec => {
  const view = v?.view || 'lobby';
  const k = FR[v?.fr as string] ?? 1;
  const gp = v?.pose || 'sit';
  const chairY = (gp === 'look' || gp === 'idle' || gp === 'recoil') ? 1.4 : 1.05;
  if (view === 'desk') return { p: [0.25, 1.54, 0.45 + 0.55 * k], l: [1.55, 1.28, -1.85], fov: 56, move: v?.cm || 'push', amt: 0.22, dir: v?.dir ?? 1 };
  if (view === 'chairs') return { p: [-1.45, chairY + 0.22, -0.45 - (1 - k) * 0.75], l: [-2.2, chairY, -2.6], fov: 56, move: v?.cm || 'push', amt: 0.22, dir: v?.dir ?? 1 };
  return { p: [0.3, 1.62, 3.1], l: [-0.1, 1.1, -2.1], fov: 60, move: v?.cm || 'truck', amt: 0.85, dir: v?.dir ?? 1 };
};
rclinic.overlay = ({ t, len, v, W, H }) => {
  if (!v?.tag) return null;
  const pt: V3 = v?.view === 'desk' ? [1.32, 1.52, -1.85] : [-2.2, 1.48, -2.6];
  return <OverlayTags cam={rclinic.cam!(v, t, len)} W={W} H={H} t={t} len={len} vert items={[{ at: pt, text: String(v.tag), at2: 0.25 }]} />;
};

const rwallclip: Set3 = ({ t, len, v }: SetP) => {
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
      {phase === 'sealed' ? <YellowMaze t={t} chair exit /> : <ClinicWaiting t={t} leanWall={sinking} softWall={phase === 'lean' ? 0.4 : 1.0} />}
      <Person s={GARY} at={at} rot={rot} t={t} pose={pose} expr={v?.expr || 'shock'} tremble={1.4} seed={3} />
    </>
  );
};
rwallclip.cam = (v): CamSpec => {
  const phase = v?.phase || 'inspect';
  const k = FR[v?.fr as string] ?? 1;
  if (phase === 'sealed') return { p: [0.8, 1.48, 0.8], l: [0.15, 1.05, -1.8], fov: 56, move: v?.cm || 'push', amt: 0.26, dir: v?.dir ?? 1 };
  if (phase === 'lean') return { p: [-1.05, 1.35, -1.75], l: [-2.2, 1.12, -3.18], fov: 54, move: v?.cm || 'push', amt: 0.22, dir: v?.dir ?? 1 };
  if (phase === 'fall') return { p: [0.85, 1.4, -1.35], l: [-0.35, 0.95, -3.05], fov: 56, move: v?.cm || 'vertigo', amt: 0.28, dir: v?.dir ?? 1 };
  return { p: [-1.25 + (1 - k) * 0.25, 1.38, -1.2 - (1 - k) * 0.55], l: [-0.35, 1.08, -3.15], fov: 54, move: v?.cm || 'arc', amt: 0.3, dir: v?.dir ?? 1 };
};
rwallclip.overlay = ({ t, len, v, W, H }) => {
  if (!v?.tag) return null;
  const pt: V3 = v?.phase === 'lean' ? [-2.2, 1.25, -2.95] : v?.phase === 'sealed' ? [0.15, 1.35, -1.8] : [-0.35, 1.35, -3.2];
  return <OverlayTags cam={rwallclip.cam!(v, t, len)} W={W} H={H} t={t} len={len} vert items={[{ at: pt, text: String(v.tag), at2: 0.25, red: v.tag === 'NO CLIP' }]} />;
};

const rjunction: Set3 = ({ t, v }: SetP) => {
  const state = v?.state || 'empty';
  const garyAt: V3 = state === 'defeat' ? [-0.65, 0, 0.9] : [-0.2, 0, 0.1];
  return (
    <>
      <Night t={t} indoor density={0.028} amb={0.72} moonI={1.0} rim={0.5} fill={0.45} disc={null} stars={false} fog={KIT.fog} sky={KIT.night} />
      <BackroomsJunction t={t} dim={!!v?.dim} />
      {v?.hero !== false && (
        <Person s={GARY} at={garyAt} rot={state === 'defeat' ? 0.35 : -0.6} t={t + (v?.off || 0)} pose={v?.pose || (state === 'defeat' ? 'cower' : 'run')} expr={v?.expr || (state === 'defeat' ? 'sad' : 'fear')} travel={false} tremble={1.5} seed={3} />
      )}
    </>
  );
};
rjunction.cam = (v): CamSpec => {
  const k = FR[v?.fr as string] ?? 1;
  const gp = v?.pose || (v?.state === 'defeat' ? 'cower' : 'run');
  const ly = gp === 'cower' ? 0.88 : gp === 'sit' ? 1.15 : 1.38;
  if (v?.state === 'defeat') return { p: [-0.25, ly + 0.18, 0.9 + 2.8 * Math.max(0.58, k)], l: [-0.65, ly, 0.9], fov: 54, move: v?.cm || 'pull', amt: 0.22, dir: v?.dir ?? 1 };
  return { p: [1.4 * k + 0.4, 1.58, 3.9 * k + 0.4], l: [-0.5, 1.0, -0.4], fov: 58, move: v?.cm || 'orbit', amt: 0.35, dir: v?.dir ?? 1 };
};
rjunction.overlay = ({ t, len, v, W, H }) => {
  if (!v?.tag) return null;
  const garyAt: V3 = v?.state === 'defeat' ? [-0.65, 0, 0.9] : [-0.2, 0, 0.1];
  return <OverlayTags cam={rjunction.cam!(v, t, len)} W={W} H={H} t={t} len={len} vert items={[{ at: v.tag === 'BLUE CHAIR' ? [-1.4, 0.72, 0.6] : headTop(GARY, garyAt), text: String(v.tag), at2: 0.25 }]} />;
};

const R_AT: V3 = [0.25, 0.06, -0.6];
const R_ROT = 0.2;
const rreveal: Set3 = ({ t, len, v }: SetP) => {
  const beat: IntroBeat = v?.beat || 'loom';
  const hit = beat === 'lunge' ? flashK(t, len * 0.78, 0.9) : 0;
  const bedside = beat === 'over' || beat === 'sockets';
  const at: V3 = bedside ? [0.25, 0.06, 0.45] : R_AT;
  const rot = bedside ? -Math.PI / 2 : R_ROT;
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
rreveal.cam = (v): CamSpec => {
  const beat: IntroBeat = v?.beat || 'loom';
  const bedside = beat === 'over' || beat === 'sockets';
  const at: V3 = bedside ? [0.25, 0.06, 0.45] : R_AT;
  const rot = bedside ? -Math.PI / 2 : R_ROT;
  const c = introCam(beat, at, DENIZEN.height, rot);
  return { ...c, fov: (c.fov ?? 44) + 12 };
};
rreveal.overlay = ({ t, len, v, W, H }) => {
  if (!v?.tag) return null;
  const beat: IntroBeat = v?.beat || 'loom';
  const bedside = beat === 'over' || beat === 'sockets';
  const at: V3 = bedside ? [0.25, 0.06, 0.45] : R_AT;
  const rot = bedside ? -Math.PI / 2 : R_ROT;
  return <OverlayTags cam={rreveal.cam!(v, t, len)} W={W} H={H} t={t} len={len} vert items={[{ at: cAnchors(DENIZEN, at, rot).head, text: String(v.tag), at2: 0.35, red: true }]} />;
};

const rterminal: Set3 = ({ t, v }: SetP) => (
  <>
    <Night t={t} indoor density={0.025} amb={0.72} moonI={0.85} rim={0.45} fill={0.42} disc={null} stars={false} fog="#242216" sky="#16150d" />
    <TerminalDesk t={t} mode={v?.mode || 'board'} />
    {v?.hero && <Person s={WANDERER} at={[-0.1, 0, 0.1]} rot={Math.PI} t={t} pose="sit" expr="calm" seed={5} />}
  </>
);
rterminal.cam = (v): CamSpec => {
  const k = FR[v?.fr as string] ?? 1;
  return { p: [0.45 * k, 1.5, 2.0 * k], l: [0, 0.98, -0.85], fov: 56, move: v?.cm || 'arc', amt: 0.28, dir: v?.dir ?? 1 };
};
rterminal.overlay = ({ t, len, v, W, H }) => v?.tag ? <OverlayTags cam={rterminal.cam!(v, t, len)} W={W} H={H} t={t} len={len} vert items={[{ at: [0, 1.25, -0.82], text: String(v.tag), at2: 0.28 }]} /> : null;

const rleveltwo: Set3 = ({ t, v }: SetP) => (
  <>
    <Night t={t} indoor density={0.03} amb={0.86} moonI={0.9} rim={0.5} fill={0.48} disc={null} stars={false} fog="#2b2e27" sky="#191b16" />
    <IndustrialLevel t={t} />
    <BlueSchoolChair at={[0.8, 0, -3.4]} rot={-0.6} />
    {v?.hero && <Person s={WANDERER} at={[0.25, 0, -1.4]} rot={Math.PI - 0.2} t={t + (v?.off || 0)} pose={v?.pose || 'walk'} expr={v?.expr || 'fear'} travel={false} seed={5} />}
    {v?.lurk && <Creature c={DENIZEN} at={[-0.55, 0.06, -5.8]} rot={0.1} t={t} pose="stalk" travel={false} seed={9} />}
  </>
);
rleveltwo.cam = (v): CamSpec => {
  const k = FR[v?.fr as string] ?? 1;
  return { p: [-0.3, 1.55, 3.0 * k], l: [0.05, 1.2, -4.6], fov: 58, move: v?.cm || 'dolly', p2: [-0.15, 1.55, 1.9 * k], l2: [0, 1.2, -6.2], dir: v?.dir ?? 1 };
};
rleveltwo.overlay = ({ t, len, v, W, H }) => v?.tag ? <OverlayTags cam={rleveltwo.cam!(v, t, len)} W={W} H={H} t={t} len={len} vert items={[{ at: [-1.75, 1.7, -5.0], text: String(v.tag), at2: 0.28 }]} /> : null;

const rqcard: Set3 = ({ t }: SetP) => (
  <>
    <Night t={t} indoor density={0.034} amb={0.66} moonI={0.9} rim={0.5} fill={0.4} disc={null} stars={false} fog={KIT.fog} sky={KIT.night} />
    <BackroomsJunction t={t} dim />
    <Person s={GARY} at={[-0.65, 0, 1.05]} rot={0.35} t={t} pose="look" expr="fear" seed={3} />
    <Creature c={DENIZEN} at={[0.6, 0.06, -3.2]} rot={-0.1} t={t} pose="stand" seed={9} />
  </>
);
rqcard.cam = (): CamSpec => ({ p: [0.1, 1.5, 4.2], l: [-0.2, 1.05, -0.8], fov: 58, move: 'hold', breath: 0.7 });
rqcard.overlay = ({ t }) => {
  const a = Math.min(1, t / 0.6);
  return (
    <div style={{
      position: 'absolute', left: 72, right: 72, top: 240, textAlign: 'center', opacity: a,
      fontFamily: 'Lora, Georgia, serif', fontWeight: 700, fontSize: 64, lineHeight: 1.15, color: '#f3ebd0',
      textShadow: '0 6px 24px rgba(0,0,0,0.96)',
    }}>
      Would you run,
      <div style={{ color: '#ff4238', marginTop: 10 }}>or stay hidden?</div>
    </div>
  );
};

export const SETS: Record<string, Set3> = { rmaze, rclinic, rwallclip, rjunction, rreveal, rterminal, rleveltwo, rqcard };
export const _sr = { sway, M, G };
