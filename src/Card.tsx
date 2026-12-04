import React from 'react';
import { AbsoluteFill } from 'remotion';
// STORY SLOT (Kit o — The Backrooms): brushed olive-slate clinic/corridor directory plaque with architectural
// maze corner lines, ZONE header, and a tiny red NO-EXIT indicator dot. Lora font, smooth fades 0..3 s.
export const ChapterCard: React.FC<{ W: number; H: number; t: number; n: number; title: string; vertical?: boolean }> = ({ W, H, t, n, title, vertical = false }) => {
  if (t < 0 || t > 3) return null;
  const e = (x: number) => { const c = Math.max(0, Math.min(1, x)); return 1 - Math.pow(1 - c, 3); };
  const a = Math.min(e(t / 0.45), 1 - e((t - 2.45) / 0.55));
  const sz = vertical ? W * 0.84 : H * 0.62, w = sz * 1.28, h = sz * 0.72;
  const fs = h * 0.165 * (title.length > 14 ? 0.82 : 1);
  return (
    <AbsoluteFill style={{ background: `rgba(12,11,6,${0.56 * a})` }}>
      <div style={{
        position: 'absolute',
        left: (W - w) / 2,
        top: (H - h) / 2 + (1 - a) * 44,
        width: w,
        height: h,
        opacity: a,
        transform: `scale(${0.96 + 0.04 * a})`,
      }}>
        <svg viewBox="0 0 520 300" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', filter: 'drop-shadow(0 18px 28px rgba(0,0,0,0.68))' }}>
          {/* outer tarnished brass/yellowed plastic trim */}
          <rect x={8} y={8} width={504} height={284} rx={8} fill="#7d6e38" stroke="#18160c" strokeWidth={5} />
          {/* recessed dark olive-charcoal institutional face */}
          <rect x={20} y={20} width={480} height={260} rx={4} fill="#1d1c13" stroke="#b8a355" strokeWidth={2.5} />
          {/* subtle floorplan / labyrinth hairline */}
          <path d="M40,68 H480 M40,242 H480 M120,68 V42 M400,242 V264" stroke="#6d6136" strokeWidth={1.5} opacity={0.75} />
          <path d="M44,96 H82 V146 M476,206 H438 V156" stroke="#b8a355" strokeWidth={2} fill="none" opacity={0.55} />
          {/* four corner mounting screws */}
          {[[32, 32], [488, 32], [32, 268], [488, 268]].map(([cx, cy], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r={5} fill="#5e542e" stroke="#0d0c07" strokeWidth={1.5} />
              <line x1={cx - 3} y1={cy - 2} x2={cx + 3} y2={cy + 2} stroke="#0d0c07" strokeWidth={1.4} />
            </g>
          ))}
          {/* the single red accent: dead-end indicator LED */}
          <circle cx={454} cy={45} r={6} fill="#d42922" />
          <circle cx={454} cy={45} r={11} fill="#d42922" opacity={0.22} />
          <text x={436} y={50} textAnchor="end" fill="#c7b575" fontFamily="Lora, Georgia, serif" fontWeight={700} fontSize={13} letterSpacing={2}>NO EXIT</text>
        </svg>
        <div style={{
          position: 'absolute', left: '10%', top: '10.5%', height: '11%', display: 'flex', alignItems: 'center',
          fontFamily: 'Lora, Georgia, serif', fontWeight: 700, fontSize: fs * 0.36, letterSpacing: fs * 0.14, color: '#d8c57e',
        }}>
          LEVEL 00 &middot; ZONE {String(n).padStart(2, '0')}
        </div>
        <div style={{
          position: 'absolute', left: '10%', right: '10%', top: '30%', height: '44%',
          display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center',
          fontFamily: 'Lora, Georgia, serif', fontStyle: 'italic', fontWeight: 700, fontSize: fs, lineHeight: 1.08, color: '#f3ebd0',
          textShadow: '0 2px 12px rgba(0,0,0,0.8)',
        }}>
          {title}
        </div>
        <div style={{
          position: 'absolute', left: '12%', right: '12%', bottom: '9%', textAlign: 'center',
          fontFamily: 'Lora, Georgia, serif', fontSize: fs * 0.28, letterSpacing: fs * 0.08, color: '#9c8d52',
        }}>
          APPROX. 600,000,000 SQ. MILES
        </div>
      </div>
    </AbsoluteFill>
  );
};
