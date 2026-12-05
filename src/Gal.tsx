import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage3 } from './Stage3';
import { SETS } from './SetsL';
import { SETS as SR } from './SetsR';
import gal from './gal.json';

// SET GALLERY (QA before audio exists): one still per entry of src/gal.json = [set, v, t, len].
const isL = (x: any) => String(x[0]) in SETS;
const isR = (x: any) => String(x[0]) in SR;

export const Gal: React.FC = () => {
  const i = useCurrentFrame();
  const g = (gal as any[]).filter(isL)[i];
  if (!g) return null;
  const S = SETS[g[0]];
  return <Stage3 S={S} v={g[1]} t={(g[2] ?? 60) / 30} len={(g[3] ?? 90) / 30} W={1920} H={1080} />;
};

export const GalR: React.FC = () => {
  const i = useCurrentFrame();
  const g = (gal as any[]).filter(isR)[i];
  if (!g) return null;
  const S = SR[g[0]];
  return <Stage3 S={S} v={g[1]} t={(g[2] ?? 60) / 30} len={(g[3] ?? 90) / 30} W={1080} H={1920} vert />;
};

export const GAL_N = (gal as any[]).filter(isL).length;
export const GALR_N = (gal as any[]).filter(isR).length;
