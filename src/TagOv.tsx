import React from 'react';
import { Set3, SetP, TagReq } from './Stage3';
import { camAt, project, toVertical } from './k3/Cam';
// STORY SLOT helper (kit u): EXPLAIN TAGS drawn as a set OVERLAY. The `tag()` callback inside a 3D set runs in the three.js renderer,
// which finishes after the flat layer has already been drawn, so its tags never appear. Here the set's own camera is worked out
// again for this exact moment (camAt) and each 3D point is projected to the screen, then drawn as a label on a leader line.
// Usage: export const myset: Set3 = ...; myset.cam = ...; withTags(myset, (v) => v.tags === 1 ? [{ at: [x, y, z], text: 'BUTTON EYES' }] : []);
export const withTags = (S: Set3, list: (v: any) => TagReq[]) => {
  const ov: React.FC<SetP> = ({ t, len, v, W, H, vert }) => {
    const tags = list(v); if (!tags.length || !S.cam) return null;
    const spec = vert && S.camR ? S.camR(v, t, len) : vert ? toVertical(S.cam(v, t, len)) : S.cam(v, t, len);
    const cs = camAt(spec, t, len);
    return (
      <svg width={W} height={H} style={{ position: 'absolute', left: 0, top: 0 }}>
        {tags.map((g, i) => {
          const [x, y, front] = project(cs, W, H, g.at); if (!front) return null;
          const k = Math.max(0, Math.min(1, (t - (g.at2 ?? 0.2)) / 0.5)); if (k <= 0) return null;
          const side = g.side ?? (x > W * 0.5 ? -1 : 1);
          const fs = (g.big ? 0.036 : 0.028) * (vert ? W * 1.15 : H); const w = g.text.length * fs * 0.6 + fs * 1.0, h = fs * 1.75;
          const lx = Math.max(W * 0.04, Math.min(W * 0.96 - (side > 0 ? w : 0), x + side * W * 0.12)), ly = Math.max(H * 0.06, Math.min(H * 0.9, y - H * (0.1 + 0.08 * i)));
          const bx = side > 0 ? lx : Math.max(W * 0.04, lx - w);
          return (
            <g key={i} opacity={k}>
              <path d={`M${x},${y} L${side > 0 ? bx : bx + w},${ly + h / 2}`} stroke="#ffffff" strokeWidth={2.5} opacity={0.8} />
              <circle cx={x} cy={y} r={5} fill="#c8302a" stroke="#fff" strokeWidth={1.5} />
              <rect x={bx} y={ly} width={w} height={h} rx={5} fill="#0b0d1c" opacity={0.86} />
              <rect x={bx} y={ly} width={w} height={h} rx={5} fill="none" stroke="#e8dcc4" strokeWidth={1.6} opacity={0.6} />
              <text x={bx + fs * 0.5} y={ly + h * 0.7} fill="#f2e6cf" fontFamily="Lora, Georgia, serif" fontWeight={700} fontSize={fs} letterSpacing={1}>{g.text.toUpperCase()}</text>
            </g>
          );
        })}
      </svg>
    );
  };
  S.overlay = ov;
  return S;
};
