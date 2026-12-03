import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Stage3, Set3, Grade } from './Stage3';
import { ChapterCard } from './Card';
import { jawAt, speakerAt, Words } from './k3/Lips';
import ENG from '../engine.json';
// ===== SCROLL KAOS 3D PLAYER (engine v0.5) =====
// The 3D twin of src/Player.tsx. Same shot table, same chapter cards, same soft dissolves, same engine.json settings, so the
// rest of the pipeline (build_shots.py, split_plan.py, ci/plan.py, the 20 cloud jobs, the quality gate) does not change at all.
// THE ONE DIFFERENCE: a 3D set is given SECONDS from the start of its shot, not frames, and brings its own moving camera
// (see src/k3/Cam.tsx). That is what makes the motion identical whether engine.json says 30 fps or 60.
// Captions are NOT drawn here: this pipeline burns the Reel captions with ffmpeg and ships .srt for the long video.
export const FPS: number = (ENG as any).fps || 30;
const DIS: number = (ENG as any).dissolve ?? 8;
// the same Shot record the 2D player reads (tools/build_shots.py writes it). z/fx/fy/close are ignored in 3D: a 3D shot
// gets its framing from the set's own cam() and from v.fr, not from a crop of a flat drawing.
export type Shot3 = { b: number; s: number; e: number; set: string; v: any; close: boolean; z?: number; fx?: number; fy?: number; dir: number; off: number; fr?: string; cm?: string };
export const find = (shots: Shot3[], fr: number) => { let lo = 0, hi = shots.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (shots[m].s <= fr) lo = m; else hi = m - 1; } return lo; };
const ss = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * (3 - 2 * c); };
export const ShotView3: React.FC<{ sh: Shot3; frame: number; W: number; H: number; SETS: Record<string, Set3>; vert?: boolean; words?: Words }> = ({ sh, frame, W, H, SETS, vert, words }) => {
  const S = SETS[sh.set];
  if (!S) throw new Error('missing set ' + sh.set);
  // seconds since the shot started, and the shot's length in seconds. `t` stays clean (0 at the cut) so the camera move
  // runs over the whole shot; the per-shot `off` is handed to the set in `v` instead, for throwing its own loops
  // (fog, fire, grass, a sway seed) out of step - a re-shown set must never look like the same clip played again.
  const t = (frame - sh.s) / FPS, len = (sh.e - sh.s) / FPS;
  // LIP SYNC: the jaw opening for this exact frame, and who is speaking, handed to the set as v.lip / v.who.
  // A set animates the talker with <Person ... talk={v.lip} /> - see src/KitTemplate.tsx.
  const tAbs = frame / FPS;
  const v = { ...sh.v, off: (sh.off ?? 0) / FPS, dir: sh.dir, fr: sh.fr, cm: sh.cm ?? sh.v?.cm,
    lip: jawAt(words, tAbs), who: speakerAt(words, tAbs) };
  return <Stage3 S={S} v={v} t={t} len={len} W={W} H={H} vert={vert} />;
};
export const makeVideo3 = (data: { shots: Shot3[]; chapters: { s: number; n: number; title: string }[] }, W: number, H: number, SETS: any, vertical = false, words?: Words) => {
  const C: React.FC = () => {
    const frame = useCurrentFrame(); const i = find(data.shots, frame); const sh = data.shots[i];
    const ch = data.chapters.find((c) => frame >= c.s && frame < c.s + 3 * FPS);
    const prev = i > 0 ? data.shots[i - 1] : null;
    const into = frame - sh.s;
    // a soft cut only INSIDE one spoken beat, never across a beat change and never when the scene asked for a hard cut
    const soft = DIS > 0 && prev && prev.b === sh.b && into < DIS && !sh.v?.hard;
    return (
      <AbsoluteFill style={{ background: '#05070b' }}>
        {soft && prev && <ShotView3 sh={prev} frame={frame} W={W} H={H} SETS={SETS} vert={vertical} words={words} />}
        <AbsoluteFill style={{ opacity: soft ? ss((into + 1) / (DIS + 1)) : 1 }}><ShotView3 sh={sh} frame={frame} W={W} H={H} SETS={SETS} vert={vertical} words={words} /></AbsoluteFill>
        <Grade W={W} H={H} />
        {ch && <ChapterCard W={W} H={H} t={(frame - ch.s) / FPS} n={ch.n} title={ch.title} vertical={vertical} />}
      </AbsoluteFill>
    );
  };
  return C;
};
// QA: one still per shot, taken at 60 % of the shot (the same contract as the 2D makeQA, so qa_sheets.sh works unchanged)
export const makeQA3 = (data: { shots: Shot3[] }, W: number, H: number, SETS: any, vertical = false, words?: Words) => {
  const C: React.FC = () => { const i = useCurrentFrame(); const sh = data.shots[Math.min(i, data.shots.length - 1)]; const at = Math.floor(sh.s + (sh.e - sh.s) * 0.6); return <AbsoluteFill><ShotView3 sh={sh} frame={at} W={W} H={H} SETS={SETS} vert={vertical} words={words} /><Grade W={W} H={H} /></AbsoluteFill>; };
  return C;
};
