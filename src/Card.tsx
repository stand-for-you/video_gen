import React from 'react';
import { AbsoluteFill } from 'remotion';
// STORY SLOT: the chapter title card - kit s: a torn ZOO ADMISSION TICKET (pale green card, a perforated stub, a red punched hole).
// Contract: ChapterCard({ W, H, t, n, title, vertical }) where t = SECONDS since the card started; visible 0..3 s, SMOOTH fades. Lora font.
export const ChapterCard: React.FC<{ W: number; H: number; t: number; n: number; title: string; vertical?: boolean }> = ({ W, H, t, n, title, vertical = false }) => {
  if (t < 0 || t > 3) return null;
  const e = (x: number) => { const c = Math.max(0, Math.min(1, x)); return 1 - Math.pow(1 - c, 3); };
  const a = Math.min(e(t / 0.45), 1 - e((t - 2.45) / 0.55));
  const w = vertical ? W * 0.86 : H * 0.95, h = w * 0.5;
  const parts = title.split(': '); const top = parts.length > 1 ? parts[0] : `TICKET ${String(n).padStart(2, '0')}`; const main = parts.length > 1 ? parts[1] : title;
  const fs = h * 0.2 * (main.length > 14 ? 0.82 : 1);
  return (
    <AbsoluteFill style={{ background: `rgba(0,0,0,${0.45 * a})` }}>
      <div style={{ position: 'absolute', left: (W - w) / 2, top: (H - h) / 2 + (1 - a) * 50, width: w, height: h, opacity: a, transform: `rotate(${2 - (1 - a) * 3}deg)` }}>
        <svg viewBox="0 0 600 300" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', filter: 'drop-shadow(10px 14px 0 rgba(0,0,0,0.55))' }}>
          <path d="M14,14 H586 V286 H14 Z" fill="#b9c4a2" stroke="#2a3020" strokeWidth={4} />
          <path d="M150,14 V286" stroke="#5a6448" strokeWidth={3} strokeDasharray="8 9" />
          {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={14} cy={30 + i * 22} r={6} fill="#2a2a24" />)}
          <rect x={32} y={34} width={100} height={232} fill="none" stroke="#5a6448" strokeWidth={2} />
          <text x={82} y={150} fill="#3a4430" fontFamily="Lora, Georgia, serif" fontWeight={700} fontSize={22} textAnchor="middle" transform="rotate(-90 82 150)" letterSpacing={4}>ADMIT ONE</text>
          <text x={370} y={52} fill="#3a4430" fontFamily="Lora, Georgia, serif" fontWeight={700} fontSize={18} textAnchor="middle" letterSpacing={6}>ASHBURY ZOO</text>
          <path d="M190,64 H550" stroke="#5a6448" strokeWidth={2} />
          <path d="M190,240 H550" stroke="#5a6448" strokeWidth={2} />
          <circle cx={548} cy={258} r={14} fill="#c8302a" />
          <circle cx={548} cy={258} r={6} fill="#2a1210" />
        </svg>
        <div style={{ position: 'absolute', left: '28%', right: '4%', top: '23%', textAlign: 'center', fontFamily: 'Lora', fontWeight: 700, fontSize: fs * 0.42, letterSpacing: fs * 0.1, color: '#3a2410' }}>{top.toUpperCase()}</div>
        <div style={{ position: 'absolute', left: '28%', right: '4%', top: '36%', height: '40%', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: 'Lora', fontStyle: 'italic', fontWeight: 700, fontSize: fs, lineHeight: 1.05, color: '#1a1420' }}>{main}</div>
      </div>
    </AbsoluteFill>
  );
};
