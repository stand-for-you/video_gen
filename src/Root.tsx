import React from 'react';
import { Composition, Still, staticFile } from 'remotion';
import { makeVideo, makeQA, FPS } from './Player3';
import { SETS as SL } from './SetsL';
import { SETS as SR } from './SetsR';
import { Gal, GalR, GAL_N, GALR_N } from './Gal';
import { ThumbA, ThumbB, ThumbC, ThumbR1, ThumbR2, ThumbR3 } from './ThumbsStory';
import L from './shots_long.json';
import RL from './shots_reel.json';
import WL from './words_long.json';
import WR from './words_reel.json';
// Root for "The Lion Cage" (engine v0.5: 3D, native 60 fps from engine.json). The Reel composition is the WHOLE story told vertically by
// one voice; tools/render.sh cuts it into Part 1, 2 and 3 at the frames in src/reel_parts.json (each part rendered by its own 20 jobs).
// STORY SLOTS: SetsL.tsx, SetsR.tsx, ZooScenes.tsx + Zoo3.tsx + ZooAnimals.tsx + ZooPeople.tsx (kit s), ZooCast.ts, End3.tsx, Card.tsx,
// ThumbsStory.tsx, gal.json, story/*. FIXED ENGINE: k3/*, Cast3D.ts, Stage3.tsx, Player3.tsx, Subs3.tsx, Gal.tsx.
if (typeof document !== 'undefined' && !document.getElementById('sk-lora')) {
  const el = document.createElement('style'); el.id = 'sk-lora';
  el.textContent = `@font-face{font-family:'Lora';src:local('Lora'),url('${staticFile('fonts/Lora.ttf')}') format('truetype');font-weight:400 700;font-style:normal}@font-face{font-family:'Lora';src:local('Lora Italic'),url('${staticFile('fonts/Lora-Italic.ttf')}') format('truetype');font-weight:400 700;font-style:italic}`;
  document.head.appendChild(el);
}
const Long = makeVideo(L as any, WL as any, 1920, 1080, SL);
const QAL = makeQA(L as any, 1920, 1080, SL);
const Reel = makeVideo(RL as any, WR as any, 1080, 1920, SR, true);
const QAR = makeQA(RL as any, 1080, 1920, SR, true);
export const Root: React.FC = () => (<>
  <Composition id="Long" component={Long} width={1920} height={1080} fps={FPS} durationInFrames={Math.max(1, (L as any).frames)} />
  <Composition id="QAL" component={QAL} width={1920} height={1080} fps={FPS} durationInFrames={Math.max(1, (L as any).shots.length)} />
  <Composition id="Reel" component={Reel} width={1080} height={1920} fps={FPS} durationInFrames={Math.max(1, (RL as any).frames)} />
  <Composition id="QAR" component={QAR} width={1080} height={1920} fps={FPS} durationInFrames={Math.max(1, (RL as any).shots.length)} />
  <Composition id="Gal" component={Gal} width={1920} height={1080} fps={FPS} durationInFrames={Math.max(1, GAL_N)} />
  <Composition id="GalR" component={GalR} width={1080} height={1920} fps={FPS} durationInFrames={Math.max(1, GALR_N)} />
  <Still id="ThumbA" component={ThumbA} width={1280} height={720} />
  <Still id="ThumbB" component={ThumbB} width={1280} height={720} />
  <Still id="ThumbC" component={ThumbC} width={1280} height={720} />
  <Still id="ThumbR1" component={ThumbR1} width={1080} height={1920} />
  <Still id="ThumbR2" component={ThumbR2} width={1080} height={1920} />
  <Still id="ThumbR3" component={ThumbR3} width={1080} height={1920} />
</>);
