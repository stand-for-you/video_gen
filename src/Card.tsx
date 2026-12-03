import React from 'react';
import { AbsoluteFill } from 'remotion';
// STORY SLOT: the chapter title card (kit v, "The Glenmont Metro"). Ornament: a bronze METRO PYLON PANEL - a tall dark-bronze
// sign with a lit cream face, "STATION n" in small caps, a thick RED LINE across it (the kit's one red) with a white stop circle.
// Contract: ChapterCard({ W, H, t, n, title, vertical }) where t = SECONDS since the card started; visible 0..3 s, SMOOTH fades.
export const ChapterCard: React.FC<{ W: number; H: number; t: number; n: number; title: string; vertical?: boolean }> = ({ W, H, t, n, title, vertical = false }) => {
  if (t < 0 || t > 3) return null;
  const e = (x: number) => { const c = Math.max(0, Math.min(1, x)); return 1 - Math.pow(1 - c, 3); };
  const a = Math.min(e(t / 0.5), 1 - e((t - 2.4) / 0.6));
  const sz = vertical ? W * 0.82 : H * 0.6, w = sz * 1.3, h = sz * 0.82;
  const fs = h * 0.14 * (title.length > 16 ? 0.82 : 1);
  const slide = (1 - a) * 60;
  return (
    <AbsoluteFill style={{ background: `rgba(10,10,14,${0.6 * a})` }}>
      <div style={{ position: 'absolute', left: (W - w) / 2 + slide, top: (H - h) / 2, width: w, height: h, opacity: a }}>
        <svg viewBox="0 0 520 330" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', filter: 'drop-shadow(10px 14px 0 rgba(0,0,0,0.5))' }}>
          <rect x={10} y={10} width={500} height={310} rx={8} fill="#5a3e28" stroke="#1a1410" strokeWidth={5} />
          <rect x={30} y={30} width={460} height={270} rx={4} fill="#f2ecdc" />
          <rect x={30} y={168} width={460} height={18} fill="#c8302a" />
          {[90, 200, 310, 420].map((x, i) => <circle key={i} cx={x} cy={177} r={i === 3 ? 16 : 11} fill="#fff" stroke="#1a1410" strokeWidth={4} />)}
          <rect x={30} y={30} width={460} height={270} rx={4} fill="none" stroke="#1a1410" strokeWidth={3} />
        </svg>
        <div style={{ position: 'absolute', left: '10%', right: '10%', top: '12%', height: '14%', display: 'flex', alignItems: 'center', fontFamily: 'Lora', fontWeight: 700, fontSize: fs * 0.44, letterSpacing: fs * 0.12, color: '#5a3e28' }}>STATION {n}</div>
        <div style={{ position: 'absolute', left: '10%', right: '10%', top: '26%', height: '22%', display: 'flex', alignItems: 'center', fontFamily: 'Lora', fontWeight: 700, fontSize: fs, lineHeight: 1.05, color: '#1a1410' }}>{title}</div>
        <div style={{ position: 'absolute', left: '10%', right: '10%', top: '64%', height: '14%', display: 'flex', alignItems: 'center', fontFamily: 'Lora', fontStyle: 'italic', fontSize: fs * 0.36, color: '#6a5a48' }}>Red Line · towards Glenmont</div>
      </div>
    </AbsoluteFill>
  );
};
