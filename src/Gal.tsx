import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage3 } from './Stage3';
import { FPS } from './Player3';
import { SETS } from './SetsL';
import { SETS as SR } from './SetsR';
import gal from './gal.json';
// SET GALLERY (QA before audio exists): one still per entry of src/gal.json = [set, v, t, len]. Long sets 1920x1080, reel sets (r*) 1080x1920.
const GAL_L = (gal as any[]).filter((x) => String(x[0]) in SETS);
const GAL_R = (gal as any[]).filter((x) => String(x[0]) in SR);
export const Gal: React.FC = () => {
  const i = useCurrentFrame();
  const g = GAL_L[i];
  if (!g) return null;
  return <Stage3 S={SETS[g[0]]} W={1920} H={1080} t={(g[2] ?? 60) / FPS} len={(g[3] ?? 90) / FPS} v={g[1] || {}} />;
};
export const GalR: React.FC = () => {
  const i = useCurrentFrame();
  const g = GAL_R[i];
  if (!g) return null;
  return <Stage3 S={SR[g[0]]} W={1080} H={1920} vert t={(g[2] ?? 60) / FPS} len={(g[3] ?? 90) / FPS} v={g[1] || {}} />;
};
export const GAL_N = GAL_L.length;
export const GALR_N = GAL_R.length;
