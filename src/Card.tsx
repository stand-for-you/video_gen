import React from 'react';
import { AbsoluteFill } from 'remotion';
// STORY SLOT (Kit o — Stitched Patchwork): Tailor's aged linen pattern card pinned onto dark moss cloth,
// stitched zigzag border, a white 4-hole button, and a red-threaded sewing needle beside "STITCH nn".
// Contract: ChapterCard({ W, H, t, n, title, vertical }) where t = SECONDS since card started; visible 0..3 s, smooth fades.
export const ChapterCard: React.FC<{ W: number; H: number; t: number; n: number; title: string; vertical?: boolean }> =
  ({ W, H, t, n, title, vertical = false }) => {
    if (t < 0 || t > 3) return null;
    const e = (x: number) => { const c = Math.max(0, Math.min(1, x)); return 1 - Math.pow(1 - c, 3); };
    const a = Math.min(e(t / 0.45), 1 - e((t - 2.45) / 0.55));
    const sz = vertical ? W * 0.84 : H * 0.62;
    const w = sz * 1.28, h = sz * 0.78;
    const fs = h * 0.145 * (title.length > 16 ? 0.78 : title.length > 12 ? 0.88 : 1);
    return (
      <AbsoluteFill style={{ background: `rgba(8,12,11,${0.54 * a})` }}>
        <div style={{
          position: 'absolute', left: (W - w) / 2, top: (H - h) / 2 + (1 - a) * 55,
          width: w, height: h, opacity: a, transform: `rotate(${-1.5 + (1 - a) * 2.5}deg)`,
        }}>
          <svg viewBox="0 0 520 320" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', filter: 'drop-shadow(10px 14px 0 rgba(0,0,0,0.6))' }}>
            {/* Dark moss cloth backing */}
            <rect x={14} y={14} width={492} height={292} rx={6} fill="#1b2420" stroke="#0b0e0d" strokeWidth={4} />
            {/* Pinned aged linen pattern patch */}
            <rect x={30} y={30} width={460} height={260} rx={4} fill="#dcd2ba" stroke="#5c5649" strokeWidth={2.5} />
            {/* Zigzag sewn border inside patch */}
            <path d="M44,44 H476 V276 H44 Z" fill="none" stroke="#2a2824" strokeWidth={2} strokeDasharray="8 6" />
            {/* White 4-hole button pinned top-left */}
            <circle cx={78} cy={76} r={18} fill="#f2ede0" stroke="#221e1a" strokeWidth={2.5} />
            <path d="M72,70 L84,82 M84,70 L72,82" stroke="#c62828" strokeWidth={3} strokeLinecap="round" />
            {/* Red-threaded sewing needle bottom-right */}
            <line x1={382} y1={246} x2={446} y2={206} stroke="#9aa2a6" strokeWidth={4} strokeLinecap="round" />
            <path d="M446,206 Q468,236 420,256 T340,254" fill="none" stroke="#c62828" strokeWidth={3} strokeLinecap="round" />
            {/* Red stitched underline */}
            <path d="M120,222 L400,222" stroke="#c62828" strokeWidth={3} strokeDasharray="10 6" />
          </svg>
          <div style={{
            position: 'absolute', left: '22%', right: '14%', top: '16%', height: '12%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'Lora, Georgia, serif', fontWeight: 700, fontSize: fs * 0.44, letterSpacing: fs * 0.14, color: '#4a4339',
          }}>
            STITCH {String(n).padStart(2, '0')}
          </div>
          <div style={{
            position: 'absolute', left: '12%', right: '12%', top: '30%', height: '38%',
            display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center',
            fontFamily: 'Lora, Georgia, serif', fontStyle: 'italic', fontWeight: 700, fontSize: fs, lineHeight: 1.08, color: '#141917',
          }}>
            {title}
          </div>
        </div>
      </AbsoluteFill>
    );
  };
