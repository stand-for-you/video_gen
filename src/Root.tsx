import React from 'react';
import { Composition, Still } from 'remotion';
import { loadFont } from '@remotion/google-fonts/Lora';
import { loadFont as loadInter } from '@remotion/google-fonts/Inter';
import { makeVideo, makeQA } from './Player';
import { SETS as SL } from './SetsL';
import { SETS as SR } from './SetsR';
import { Gal } from './Gal';
import { GalR } from './GalR';
import * as TS from './ThumbsStory';
import L from './shots_long.json';
import RL from './shots_reel.json';
import RL1 from './shots_reel1.json';
import RL2 from './shots_reel2.json';
import RL3 from './shots_reel3.json';
import RL4 from './shots_reel4.json';
import RL5 from './shots_reel5.json';
import gal from './gal.json';
import galr from './galr.json';
// Generic 2D paper-cutout root. Story slots (replace per story): SetsL.tsx, SetsR.tsx, Card.tsx, camera.ts, ThumbsStory.tsx, a kit file (like SD.tsx);
// generated: shots_long.json, shots_reel1..5.json (or legacy shots_reel.json via tools/build_shots.py); gal.json, galr.json (set galleries for QA).
loadFont('normal', { weights: ['400', '700'] }); loadFont('italic', { weights: ['700'] });
loadInter('normal', { weights: ['600', '700'] }); // HUD annotation face
// MARK = the channel watermark burned at the foot of every Reel frame. Set to undefined to turn off.
export const MARK = 'SCROLL KAOS';
const Long = makeVideo(L as any, 1920, 1080, SL);
const QAL = makeQA(L as any, 1920, 1080, SL);
const Reel = makeVideo(RL as any, 1080, 1920, SR, true, MARK);
const QAR = makeQA(RL as any, 1080, 1920, SR, MARK);
const reelData = [RL1, RL2, RL3, RL4, RL5] as any[];
const ReelParts = reelData.map((r) => makeVideo(r, 1080, 1920, SR, true, MARK));
const QARParts = reelData.map((r) => makeQA(r, 1080, 1920, SR, MARK));

const TSAny = TS as any;
const ThumbR1: React.FC = TSAny.ThumbR1 ?? TS.ThumbR;
const ThumbR2: React.FC = TSAny.ThumbR2 ?? TS.ThumbR;
const ThumbR3: React.FC = TSAny.ThumbR3 ?? TS.ThumbR;
const ThumbR4: React.FC = TSAny.ThumbR4 ?? TS.ThumbR;
const ThumbR5: React.FC = TSAny.ThumbR5 ?? TS.ThumbR;

export const Root: React.FC = () => (<>
  <Composition id="Long" component={Long} width={1920} height={1080} fps={10} durationInFrames={(L as any).frames} />
  <Composition id="QAL" component={QAL} width={1920} height={1080} fps={10} durationInFrames={(L as any).shots.length} />
  <Composition id="Reel" component={Reel} width={1080} height={1920} fps={10} durationInFrames={(RL as any).frames} />
  <Composition id="QAR" component={QAR} width={1080} height={1920} fps={10} durationInFrames={(RL as any).shots.length} />
  <Composition id="Reel1" component={ReelParts[0]} width={1080} height={1920} fps={10} durationInFrames={reelData[0].frames} />
  <Composition id="Reel2" component={ReelParts[1]} width={1080} height={1920} fps={10} durationInFrames={reelData[1].frames} />
  <Composition id="Reel3" component={ReelParts[2]} width={1080} height={1920} fps={10} durationInFrames={reelData[2].frames} />
  <Composition id="Reel4" component={ReelParts[3]} width={1080} height={1920} fps={10} durationInFrames={reelData[3].frames} />
  <Composition id="Reel5" component={ReelParts[4]} width={1080} height={1920} fps={10} durationInFrames={reelData[4].frames} />
  <Composition id="QAR1" component={QARParts[0]} width={1080} height={1920} fps={10} durationInFrames={reelData[0].shots.length} />
  <Composition id="QAR2" component={QARParts[1]} width={1080} height={1920} fps={10} durationInFrames={reelData[1].shots.length} />
  <Composition id="QAR3" component={QARParts[2]} width={1080} height={1920} fps={10} durationInFrames={reelData[2].shots.length} />
  <Composition id="QAR4" component={QARParts[3]} width={1080} height={1920} fps={10} durationInFrames={reelData[3].shots.length} />
  <Composition id="QAR5" component={QARParts[4]} width={1080} height={1920} fps={10} durationInFrames={reelData[4].shots.length} />
  <Composition id="Gal" component={Gal} width={1920} height={1080} fps={10} durationInFrames={Math.max(1, (gal as any[]).length)} />
  <Composition id="GalR" component={GalR} width={1080} height={1920} fps={10} durationInFrames={Math.max(1, (galr as any[]).length)} />
  <Still id="ThumbA" component={TS.ThumbA} width={1280} height={720} />
  <Still id="ThumbB" component={TS.ThumbB} width={1280} height={720} />
  <Still id="ThumbC" component={TS.ThumbC} width={1280} height={720} />
  <Still id="ThumbR" component={TS.ThumbR} width={1080} height={1920} />
  <Still id="ThumbR1" component={ThumbR1} width={1080} height={1920} />
  <Still id="ThumbR2" component={ThumbR2} width={1080} height={1920} />
  <Still id="ThumbR3" component={ThumbR3} width={1080} height={1920} />
  <Still id="ThumbR4" component={ThumbR4} width={1080} height={1920} />
  <Still id="ThumbR5" component={ThumbR5} width={1080} height={1920} />
</>);
