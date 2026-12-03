import React from 'react';
import { Set3, SetP } from './Stage3';
import { CamSpec } from './k3/Cam';
import { ss, sway } from './k3/core';
import { Mist } from './k3/World';
import { Night } from './k3/World';
import { KIT, Platform, Shade } from './MetroKit';
import { Person } from './k3/Person';
import { NOAH } from './MetroKit';
import ST from './story.json';
// ===== END SCREEN (LONG VIDEO ONLY, the last 20 seconds) - kit v backdrop: the empty Glenmont platform at night. The right side and one circle stay EMPTY for the YouTube
// end-screen elements; the question is the last text.
// YouTube Help (checked 2026-11-10): end screens use the last 5-20 s, up to 4 elements on 16:9, the video must be 25 s or longer.
export const END_SECONDS = 20;
export const END_ZONES = { videoA: { x: 1110, y: 112, w: 704, h: 396 }, videoB: { x: 1110, y: 572, w: 704, h: 396 }, subscribe: { cx: 905, cy: 830, r: 112 }, question: { x: 92, y: 110, w: 920 } };
export const endCam = (v: any, t: number, len: number): CamSpec => ({ p: [-6.5, 1.5, 1.4], l: [-1.0, 0.6, -2.8], fov: 50, move: 'push', amt: 0.08, breath: 1.1 });
// backdrop: the Glenmont platform, empty and dim; Noah's shape far away under the bench (left third); a faceless shadow stands by the
// escalator. The right side and one circle stay EMPTY for the YouTube end-screen elements; the question is the last text.
export const EndScreen3: Set3 = (p: SetP) => {
  const { t } = p;
  return (<>
    <Night t={t} indoor density={0.035} amb={0.45} ambC="#6a6070" moonI={0.6} rim={0.45} fill={0.35} disc={null} stars={false} sky={KIT.night} fog={KIT.fog} />
    <Platform t={t} dim={0.35} />
    <Person s={NOAH} at={[0.1, -0.92, -2.85]} rot={Math.PI / 2} t={t} pose="lie" expr="sad" seed={2} />
    <Shade kind="tall" at={[-8.2, 0, -1.4]} t={t} s={1.1} o={0.5} />
    <Mist t={t} n={3} area={[-8, 3, -3, 1]} y={0.3} o={0.06} c="#3a3a4a" />
  </>);
};
const wrap = (s: string, max = 24) => { const out: string[] = []; let line = ''; s.split(' ').forEach((w) => { if ((line + ' ' + w).trim().length > max) { out.push(line.trim()); line = w; } else line += ' ' + w; }); if (line.trim()) out.push(line.trim()); return out.slice(0, 4); };
const Frame: React.FC<{ x: number; y: number; w: number; h: number; t: number; k: number }> = ({ x, y, w, h, t, k }) => {
  const c = 34, o = (0.5 + 0.2 * Math.sin(t * 2)) * k;
  return (<g opacity={o}>
    <rect x={x} y={y} width={w} height={h} rx={10} fill="#05070c" opacity={0.5} />
    <rect x={x} y={y} width={w} height={h} rx={10} fill="none" stroke="#e8dcc4" strokeWidth={2} opacity={0.35} />
    {[[x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1]].map(([a, b, sx, sy], i) => <path key={i} d={`M${a},${b + sy * c} V${b} H${a + sx * c}`} stroke="#e8dcc4" strokeWidth={5} fill="none" />)}
  </g>);
};
(EndScreen3 as any).overlay = ({ t, W, H, vert }: SetP) => {
  const k = ss(t / 1.2); const Z = END_ZONES; const sx = W / 1920, sy = H / 1080;
  const q = (ST as any).question || 'What would you do with ten thousand years?';
  const lines = wrap(q, vert ? 16 : 24); const fs = vert ? 70 : 62;
  return (
    <svg width={W} height={H} style={{ position: 'absolute', left: 0, top: 0 }}>
      <g opacity={k} transform={vert ? `translate(${W * 0.08},${H * 0.3})` : `translate(${Z.question.x * sx},${(Z.question.y + 60) * sy})`}>
        {lines.map((l, i) => <text key={i} x={0} y={i * (fs * 1.22)} fill="#f4e9d4" fontFamily="Lora, Georgia, serif" fontWeight={700} fontSize={fs} letterSpacing={1}>{l}</text>)}
        <rect x={0} y={lines.length * (fs * 1.22) - fs * 0.62} width={140} height={6} fill="#c8302a" />
      </g>
      <text x={W * 0.048} y={H * 0.962} fill="#e8dcc4" opacity={0.5 * k} fontFamily="Lora, Georgia, serif" fontSize={26 * sx} letterSpacing={6}>{(ST as any).channel || 'SCROLL KAOS'}</text>
      {!vert && <>
        <Frame {...Z.videoA} t={t} k={k} /><Frame {...Z.videoB} t={t + 1} k={k} />
        <g opacity={(0.55 + 0.25 * Math.sin(t * 2.4)) * k}>
          <circle cx={Z.subscribe.cx} cy={Z.subscribe.cy} r={Z.subscribe.r} fill="#05070c" opacity={0.45} />
          <circle cx={Z.subscribe.cx} cy={Z.subscribe.cy} r={Z.subscribe.r + 10} fill="none" stroke="#c8302a" strokeWidth={5} />
        </g>
      </>}
    </svg>
  );
};
export const _E = { sway };
