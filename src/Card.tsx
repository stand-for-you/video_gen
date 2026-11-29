import React from 'react';
import { AbsoluteFill } from 'remotion';

/**
 * Kit (m) Chapter Card — Patchwork Stitched Sock-Tag Card.
 * Opaque dark plum-black cloth backdrop (zero scene bleed-through), charcoal & forest-green
 * stitched border, white X-stitches, and a four-hole stitched white button ornament.
 */
export const ChapterCard: React.FC<{ W: number; H: number; t: number; n: number; title: string; vertical?: boolean }> = ({
  W, H, t, n, title, vertical,
}) => {
  if (t < 0 || t > 30) return null;
  const a = Math.max(0, Math.min(Math.min(1, t / 3), t > 26 ? (30 - t) / 4 : 1));
  const sc = vertical ? W / 1080 : W / 1920;
  const cw = (vertical ? 880 : 1080) * sc;
  const ch = (vertical ? 460 : 400) * sc;
  return (
    <AbsoluteFill style={{
      background: `radial-gradient(ellipse at 50% 48%, rgba(22,15,28,${0.97 * a}) 0%, rgba(8,5,11,${0.99 * a}) 76%)`,
      alignItems: 'center',
      justifyContent: 'center',
      opacity: a,
    }}>
      <div style={{
        position: 'relative',
        width: cw,
        minHeight: ch,
        padding: `${56 * sc}px ${64 * sc}px`,
        borderRadius: 14 * sc,
        background: 'linear-gradient(135deg, #17141c 0%, #17141c 49.5%, #1d361d 50.5%, #182b18 100%)',
        border: `${3 * sc}px dashed #e5dfd2`,
        boxShadow: `0 ${18 * sc}px ${54 * sc}px rgba(0,0,0,0.85), inset 0 0 ${40 * sc}px rgba(0,0,0,0.65)`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
      }}>
        {/* Stitched white button emblem at top */}
        <svg width={76 * sc} height={76 * sc} viewBox="-50 -50 100 100" style={{ marginBottom: 18 * sc }}>
          <circle cx={0} cy={0} r={42} fill="#e8e3d6" stroke="#0b0713" strokeWidth={6} />
          <circle cx={0} cy={0} r={30} fill="none" stroke="#b8b0a0" strokeWidth={3} />
          <path d="M-12,-12 L12,12 M12,-12 L-12,12" stroke="#18121e" strokeWidth={7} strokeLinecap="round" />
        </svg>
        <div style={{
          fontFamily: 'Inter, "Helvetica Neue", Arial, sans-serif',
          fontWeight: 700,
          fontSize: (vertical ? 24 : 22) * sc,
          letterSpacing: '0.28em',
          color: '#d4423a',
          textTransform: 'uppercase',
        }}>
          CHAPTER {n}
        </div>
        <div style={{
          fontFamily: 'Lora, Georgia, serif',
          fontWeight: 700,
          fontSize: (vertical ? 56 : 58) * sc,
          color: '#f4eee2',
          marginTop: 14 * sc,
          lineHeight: 1.15,
          textShadow: '0 3px 16px rgba(0,0,0,0.9)',
        }}>
          {title}
        </div>
      </div>
    </AbsoluteFill>
  );
};
