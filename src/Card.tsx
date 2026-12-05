import React from 'react';
import { AbsoluteFill } from 'remotion';

// KIT p CHAPTER CARD: Dark cobalt 35 mm darkroom contact slide ("SLIDE 0n") with sprocket holes & red darkroom line.
// Differs completely from o (Backrooms olive directory plaque), n (lock screen), m (playing card), l (embroidery hoop).
export const ChapterCard: React.FC<{ W: number; H: number; t: number; n: number; title: string; vertical?: boolean }> = ({ W, H, t, n, title, vertical = false }) => {
  if (t < 0 || t > 3) return null;
  const e = (x: number) => { const c = Math.max(0, Math.min(1, x)); return 1 - Math.pow(1 - c, 3); };
  const a = Math.min(e(t / 0.42), 1 - e((t - 2.48) / 0.52));
  const sz = vertical ? W * 0.84 : H * 0.62;
  const w = sz * 1.28;
  const h = sz * 0.78;
  const fs = h * 0.16 * (title.length > 13 ? 0.8 : 1);
  return (
    <AbsoluteFill style={{ background: `rgba(6, 9, 16, ${0.58 * a})` }}>
      <div style={{
        position: 'absolute',
        left: (W - w) / 2,
        top: (H - h) / 2 + (1 - a) * 44,
        width: w,
        height: h,
        opacity: a,
        transform: `rotate(${(1 - a) * -1.8}deg)`,
      }}>
        <svg viewBox="0 0 520 320" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', filter: 'drop-shadow(0 18px 28px rgba(0,0,0,0.72))' }}>
          {/* Outer 35mm darkroom slide mount */}
          <rect x={14} y={14} width={492} height={292} rx={8} fill="#101826" stroke="#465b76" strokeWidth={3} />
          {/* Top & bottom film sprocket perforations */}
          {Array.from({ length: 12 }, (_, i) => (
            <g key={i}>
              <rect x={34 + i * 38} y={24} width={20} height={14} rx={2} fill="#060910" stroke="#2c3c52" strokeWidth={1.2} />
              <rect x={34 + i * 38} y={282} width={20} height={14} rx={2} fill="#060910" stroke="#2c3c52" strokeWidth={1.2} />
            </g>
          ))}
          {/* Inner matte darkroom frame */}
          <rect x={34} y={50} width={452} height={220} rx={4} fill="#162134" stroke="#314663" strokeWidth={1.8} />
          {/* Crimson darkroom safelight accent line */}
          <rect x={60} y={88} width={110} height={4} rx={2} fill="#e02424" />
          {/* Right corner exposure mark */}
          <circle cx={456} cy={80} r={5} fill="#e02424" opacity={0.85} />
        </svg>
        <div style={{
          position: 'absolute',
          left: '12%',
          right: '18%',
          top: '20%',
          fontFamily: 'Lora, Georgia, serif',
          fontWeight: 700,
          fontSize: fs * 0.36,
          letterSpacing: fs * 0.14,
          color: '#8fb2d8',
        }}>
          SLIDE {String(n).padStart(2, '0')} · NIGHTMARE ARCHIVE
        </div>
        <div style={{
          position: 'absolute',
          left: '12%',
          right: '12%',
          top: '34%',
          height: '44%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          fontFamily: 'Lora, Georgia, serif',
          fontStyle: 'italic',
          fontWeight: 700,
          fontSize: fs,
          lineHeight: 1.08,
          color: '#eef3fa',
        }}>
          {title}
        </div>
      </div>
    </AbsoluteFill>
  );
};
