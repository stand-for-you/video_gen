import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';

/**
 * Shared 2D horror overlay cards for serialized Reels & 5-Part Long videos.
 * Matches Scroll Kaos Lora/Inter typography with dark opaque backdrops (no bleed-through, no cartoon emojis).
 */

export const ReelRecapBanner: React.FC<{ W: number; H: number; fromPart: number; frames: number }> = ({
  W, H, fromPart, frames,
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f >= frames || frames <= 0 || fromPart < 1) return null;
  const s = W / 1080;
  const fadeIn = Math.max(2, Math.round(fps * 0.35));
  const fadeOut = Math.max(2, Math.round(fps * 0.4));
  const a = Math.min(
    interpolate(f, [0, fadeIn], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
    interpolate(f, [Math.max(0, frames - fadeOut), frames], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
  );
  return (
    <AbsoluteFill style={{ pointerEvents: 'none', opacity: a }}>
      <div style={{
        position: 'absolute',
        top: H > W ? H * 0.065 : H * 0.055,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
      }}>
        <div style={{
          padding: `${10 * s}px ${26 * s}px`,
          borderRadius: 6 * s,
          background: 'rgba(10, 8, 15, 0.84)',
          border: `${1.5 * s}px solid rgba(212, 82, 74, 0.65)`,
          fontFamily: 'Inter, "Helvetica Neue", Arial, sans-serif',
          fontWeight: 700,
          fontSize: 23 * s,
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: '#f2ece4',
          boxShadow: '0 4px 18px rgba(0,0,0,0.65)',
        }}>
          PREVIOUSLY IN PART {fromPart}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export type ChoiceOption = { text: string; sub?: string };

export const ChoiceCard: React.FC<{
  W: number; H: number;
  part: number;
  question?: string;
  a: ChoiceOption;
  b: ChoiceOption;
  chosen: 'A' | 'B';
  nextLabel?: string;
  local: number;
  dur: number;
}> = ({ W, H, part, question = 'WHAT DO YOU DO?', a, b, chosen, nextLabel, local, dur }) => {
  const s = W / 1920;
  const vertical = H > W;
  const sc = vertical ? W / 1080 : s;
  const ramp = (p0: number, p1: number) => {
    const f0 = p0 * dur, f1 = Math.max(f0 + 1, p1 * dur);
    return interpolate(local, [f0, f1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  };
  const fade = ramp(0, 0.12) * (1 - ramp(0.86, 1.0));
  const aIn = ramp(0.1, 0.25);
  const bIn = ramp(0.2, 0.35);
  const dim = 1 - ramp(0.6, 0.74);

  const renderOpt = (opt: ChoiceOption, isChosen: boolean, enter: number, live: number) => (
    <div style={{
      opacity: enter,
      transform: `translateY(${(1 - enter) * 14 * sc}px)`,
      minWidth: (vertical ? 780 : 600) * sc,
      padding: `${20 * sc}px ${28 * sc}px`,
      borderRadius: 6 * sc,
      background: isChosen ? 'rgba(130, 22, 28, 0.42)' : `rgba(18, 17, 24, ${0.45 + live * 0.35})`,
      border: `${(isChosen ? 2.2 : 1.5) * sc}px solid ${isChosen ? '#f38d90' : 'rgba(120, 118, 134, 0.32)'}`,
      boxShadow: isChosen ? `0 0 ${24 * sc}px rgba(179,23,29,0.38)` : 'none',
      textAlign: 'center',
    }}>
      <div style={{
        fontFamily: 'Lora, Georgia, serif',
        fontWeight: 700,
        fontSize: (vertical ? 36 : 32) * sc,
        color: isChosen ? '#f5f2ed' : `rgba(210, 208, 218, ${0.38 + live * 0.62})`,
      }}>{opt.text}</div>
      {opt.sub && (
        <div style={{
          fontFamily: 'Inter, "Helvetica Neue", Arial, sans-serif',
          fontWeight: 600,
          fontSize: (vertical ? 22 : 19) * sc,
          color: 'rgba(190,188,200,0.78)',
          marginTop: 6 * sc,
        }}>{opt.sub}</div>
      )}
    </div>
  );

  return (
    <AbsoluteFill style={{
      background: 'radial-gradient(ellipse at 50% 48%, rgba(22,12,26,0.96) 0%, rgba(5,3,8,0.99) 75%)',
      justifyContent: 'center',
      alignItems: 'center',
      opacity: fade,
    }}>
      <div style={{
        fontFamily: 'Inter, "Helvetica Neue", Arial, sans-serif',
        fontWeight: 700,
        fontSize: (vertical ? 24 : 21) * sc,
        color: '#9e9da4',
        letterSpacing: '0.28em',
      }}>PART {part}</div>
      <div style={{
        fontFamily: 'Lora, Georgia, serif',
        fontWeight: 700,
        fontSize: (vertical ? 64 : 68) * sc,
        marginTop: 12 * sc,
        color: '#f2ece4',
        textAlign: 'center',
        textShadow: '0 0 18px rgba(0,0,0,0.85)',
      }}>{question}</div>
      <div style={{
        display: 'flex',
        flexDirection: vertical ? 'column' : 'row',
        alignItems: 'center',
        gap: 22 * sc,
        marginTop: 42 * sc,
      }}>
        {renderOpt(a, chosen === 'A', aIn, chosen === 'A' ? 1 : dim)}
        {renderOpt(b, chosen === 'B', bIn, chosen === 'B' ? 1 : dim)}
      </div>
      {nextLabel && (
        <div style={{
          fontFamily: 'Inter, "Helvetica Neue", Arial, sans-serif',
          fontWeight: 700,
          fontSize: (vertical ? 24 : 22) * sc,
          marginTop: 40 * sc,
          letterSpacing: '0.2em',
          color: '#f38d90',
          opacity: ramp(0.66, 0.8),
        }}>{nextLabel}</div>
      )}
    </AbsoluteFill>
  );
};
