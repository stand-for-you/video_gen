import React from 'react';
import { AbsoluteFill } from 'remotion';
// STORY SLOT: the chapter title card - kit t: a page torn from the LAB LOGBOOK (manila card, typed day number, a red RECORDED stamp).
// Contract: ChapterCard({ W, H, t, n, title, vertical }) where t = SECONDS since the card started; visible 0..3 s, SMOOTH fades. Lora font.
export const ChapterCard: React.FC<{ W: number; H: number; t: number; n: number; title: string; vertical?: boolean }> = ({ W, H, t, n, title, vertical = false }) => {
  if (t < 0 || t > 3) return null;
  const e = (x: number) => { const c = Math.max(0, Math.min(1, x)); return 1 - Math.pow(1 - c, 3); };
  const a = Math.min(e(t / 0.45), 1 - e((t - 2.45) / 0.55));
  const w = vertical ? W * 0.84 : H * 0.98, h = w * 0.56;
  const parts = title.split(': '); const top = parts.length > 1 ? parts[0] : `LOGBOOK  ${String(n).padStart(2, '0')}`; const main = parts.length > 1 ? parts[1] : title;
  const fs = h * 0.2 * (main.length > 14 ? 0.82 : 1); const st = Math.min(1, Math.max(0, (t - 0.7) / 0.25));
  return (
    <AbsoluteFill style={{ background: `rgba(0,0,0,${0.45 * a})` }}>
      <div style={{ position: 'absolute', left: (W - w) / 2, top: (H - h) / 2 + (1 - a) * 50, width: w, height: h, opacity: a, transform: `rotate(${-1.5 + (1 - a) * 3}deg)` }}>
        <svg viewBox="0 0 600 336" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', filter: 'drop-shadow(10px 14px 0 rgba(0,0,0,0.55))' }}>
          <path d="M10,12 H590 V318 L560,326 L520,318 L470,328 L420,318 L360,327 L300,318 L240,328 L180,318 L120,327 L60,318 L10,326 Z" fill="#d8c49a" stroke="#4a3a22" strokeWidth={3} />
          {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M40,${70 + i * 32} H570`} stroke="#9ab0c0" strokeWidth={1.5} opacity={0.7} />)}
          <path d="M76,12 V318" stroke="#c87a6a" strokeWidth={2} opacity={0.8} />
          {[0, 1, 2].map((i) => <circle key={i} cx={36} cy={80 + i * 90} r={9} fill="#1a140c" />)}
          <text x={100} y={48} fill="#3a2a14" fontFamily="Courier New, monospace" fontWeight={700} fontSize={18} letterSpacing={3}>ST. BRENDAN INSTITUTE  -  SUBJECT A.L.  -  1983</text>
          <g opacity={st} transform={`rotate(-12 470 270) scale(${1.25 - 0.25 * st})`} style={{ transformOrigin: '470px 270px' }}>
            <rect x={385} y={243} width={170} height={52} fill="none" stroke="#c8261f" strokeWidth={5} />
            <text x={470} y={281} textAnchor="middle" fill="#c8261f" fontFamily="Lora, Georgia, serif" fontWeight={700} fontSize={30} letterSpacing={3}>RECORDED</text>
          </g>
        </svg>
        <div style={{ position: 'absolute', left: '15%', right: '4%', top: '20%', textAlign: 'left', fontFamily: 'Courier New, monospace', fontWeight: 700, fontSize: fs * 0.5, letterSpacing: fs * 0.08, color: '#2a1c0c' }}>{top.toUpperCase()}</div>
        <div style={{ position: 'absolute', left: '15%', right: '6%', top: '36%', height: '34%', display: 'flex', alignItems: 'center', textAlign: 'left', fontFamily: 'Lora', fontStyle: 'italic', fontWeight: 700, fontSize: fs, color: '#1e1408', lineHeight: 1.05 }}>{main}</div>
      </div>
    </AbsoluteFill>
  );
};
