import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage3, Grade } from './Stage3';
import { SETS } from './SetsL';
import { SETS as SR } from './SetsR';
import gal from './gal.json';
// SET GALLERY (QA before audio exists, updated for 3D Stage3): one still per entry of src/gal.json = [set, v, t_frame, len_frame].
export const Gal: React.FC = () => {
  const i = useCurrentFrame();
  const g = (gal as any[]).filter((x) => !String(x[0]).startsWith('r'))[i];
  if (!g) return null;
  const S = SETS[g[0]];
  if (!S) return null;
  const t = (g[2] ?? 45) / 30;
  const len = (g[3] ?? 90) / 30;
  return <><Stage3 S={S} v={g[1] || {}} t={t} len={len} W={1920} H={1080} /><Grade W={1920} H={1080} /></>;
};
export const GalR: React.FC = () => {
  const i = useCurrentFrame();
  const g = (gal as any[]).filter((x) => String(x[0]).startsWith('r'))[i];
  if (!g) return null;
  const S = SR[g[0]];
  if (!S) return null;
  const t = (g[2] ?? 45) / 30;
  const len = (g[3] ?? 90) / 30;
  return <><Stage3 S={S} v={g[1] || {}} t={t} len={len} W={1080} H={1920} vert /><Grade W={1080} H={1920} /></>;
};
export const GAL_N = (gal as any[]).filter((x) => !String(x[0]).startsWith('r')).length;
export const GALR_N = (gal as any[]).filter((x) => String(x[0]).startsWith('r')).length;
