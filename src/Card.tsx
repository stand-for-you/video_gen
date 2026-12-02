import React from 'react';
import { AbsoluteFill } from 'remotion';
// STORY SLOT: the chapter title card (kit u, "Ickbarr Bigelsteine"). Ornament: a small TOOTH-FAIRY ENVELOPE on cream felt,
// "TOOTH No. n" written on the flap, a red running stitch along its seam (the kit's one red), a little tooth drawn on the front.
// Contract: ChapterCard({ W, H, t, n, title, vertical }) where t = SECONDS since the card started; visible 0..3 s, SMOOTH fades.
export const ChapterCard: React.FC<{ W: number; H: number; t: number; n: number; title: string; vertical?: boolean }> = ({ W, H, t, n, title, vertical = false }) => {
  if (t < 0 || t > 3) return null;
  const e = (x: number) => { const c = Math.max(0, Math.min(1, x)); return 1 - Math.pow(1 - c, 3); };
  const a = Math.min(e(t / 0.5), 1 - e((t - 2.4) / 0.6));
  const sz = vertical ? W * 0.82 : H * 0.6, w = sz * 1.3, h = sz * 0.82;
  const fs = h * 0.14 * (title.length > 16 ? 0.82 : 1);
  const sway = Math.sin(t * 1.4) * 0.8;
  return (
    <AbsoluteFill style={{ background: `rgba(8,10,24,${0.55 * a})` }}>
      <div style={{ position: 'absolute', left: (W - w) / 2, top: (H - h) / 2 + (1 - a) * 50, width: w, height: h, opacity: a, transform: `rotate(${-1.5 + sway + (1 - a) * 4}deg)` }}>
        <svg viewBox="0 0 520 330" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', filter: 'drop-shadow(10px 14px 0 rgba(0,0,0,0.5))' }}>
          {/* the envelope body */}
          <rect x={20} y={40} width={480} height={270} rx={6} fill="#efe6cf" stroke="#2a2030" strokeWidth={4} />
          <path d="M20,310 L260,170 L500,310" fill="none" stroke="#c9bb9a" strokeWidth={3} />
          {/* the flap, slightly open */}
          <path d="M20,40 L260,150 L500,40 Z" fill="#e3d6b8" stroke="#2a2030" strokeWidth={4} strokeLinejoin="round" />
          {/* red running stitch along the seam */}
          <path d="M36,58 L260,160 L484,58" fill="none" stroke="#c8302a" strokeWidth={4} strokeDasharray="12 9" strokeLinecap="round" />
          <path d="M34,294 H486" fill="none" stroke="#c8302a" strokeWidth={4} strokeDasharray="12 9" strokeLinecap="round" />
          {/* a small drawn tooth */}
          <path d="M408,212 q14,-14 28,0 q14,-14 28,0 q2,26 -8,46 q-6,10 -10,-6 q-4,-12 -10,-12 q-6,0 -10,12 q-4,16 -10,6 q-10,-20 -8,-46z" fill="#fbf7ee" stroke="#2a2030" strokeWidth={3} strokeLinejoin="round" />
        </svg>
        <div style={{ position: 'absolute', left: '22%', right: '22%', top: '11%', height: '13%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Lora', fontStyle: 'italic', fontWeight: 700, fontSize: fs * 0.46, letterSpacing: fs * 0.06, color: '#3a2a3a' }}>TOOTH No. {n}</div>
        <div style={{ position: 'absolute', left: '8%', right: '24%', top: '52%', height: '34%', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: 'Lora', fontWeight: 700, fontSize: fs, lineHeight: 1.05, color: '#1c1828' }}>{title}</div>
      </div>
    </AbsoluteFill>
  );
};
