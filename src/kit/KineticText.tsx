import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {clamp01, enter, progress} from './motion';
import type {KitTheme} from './theme';

type Word = {text: string; highlight: boolean; underline: boolean; accent: boolean};

/**
 * Markup: *highlight swipe*, _underline draw_, ^accent colour^. Markers may span words.
 */
export const parseKinetic = (text: string): Word[] => {
  const out: Word[] = [];
  let hl = false;
  let ul = false;
  let ac = false;
  for (const raw of text.split(/\s+/).filter(Boolean)) {
    let w = raw;
    let openHl = false;
    let openUl = false;
    let openAc = false;
    while (/^[*_^]/.test(w)) {
      if (w[0] === '*') openHl = true;
      if (w[0] === '_') openUl = true;
      if (w[0] === '^') openAc = true;
      w = w.slice(1);
    }
    if (openHl) hl = true;
    if (openUl) ul = true;
    if (openAc) ac = true;
    let closeHl = false;
    let closeUl = false;
    let closeAc = false;
    // closing markers can be followed by punctuation, e.g. *word*:
    const m = w.match(/^(.*?)([*_^]+)([.,:;!?)]*)$/);
    if (m) {
      closeHl = m[2].includes('*');
      closeUl = m[2].includes('_');
      closeAc = m[2].includes('^');
      w = m[1] + m[3];
    }
    out.push({text: w, highlight: hl, underline: ul, accent: ac});
    if (closeHl) hl = false;
    if (closeUl) ul = false;
    if (closeAc) ac = false;
  }
  return out;
};

/** Frames at which each word pops (use for pop sound effects). */
export const kineticWordFrames = (text: string, start: number, stagger = 3) =>
  parseKinetic(text).map((_, i) => start + i * stagger);

export const KineticText: React.FC<{
  theme: KitTheme;
  text: string;
  start?: number;
  stagger?: number;
  fontSize?: number;
  font?: string;
  weight?: number;
  color?: string;
  align?: 'left' | 'center';
  lineHeight?: number;
  highlightColor?: string;
  style?: React.CSSProperties;
}> = ({theme, text, start = 0, stagger = 3, fontSize = 96, font, weight, color, align = 'left', lineHeight = 1.08, highlightColor, style}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const words = parseKinetic(text);
  const hlColor = highlightColor ?? (theme.name === 'digital' ? theme.pop : `${theme.accent}33`);
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: align === 'center' ? 'center' : 'flex-start',
        columnGap: fontSize * 0.26,
        rowGap: fontSize * 0.08,
        fontFamily: font ?? theme.display,
        fontWeight: weight ?? theme.displayWeight,
        fontSize,
        lineHeight,
        color: color ?? theme.text,
        letterSpacing: theme.name === 'digital' ? -1.5 : -0.8,
        ...style,
      }}
    >
      {words.map((w, i) => {
        const t0 = start + i * stagger;
        const p = enter(theme, frame, fps, t0);
        const o = clamp01(p * 1.6);
        const transform =
          theme.name === 'digital'
            ? `translateY(${(1 - Math.min(p, 1)) * 40}px) scale(${0.5 + 0.5 * p})`
            : `translateY(${(1 - p) * 50}px)`;
        const swipe = progress(frame, t0 + 6, 10);
        const draw = progress(frame, t0 + 8, 14);
        return (
          <span key={i} style={{position: 'relative', display: 'inline-block', opacity: o, transform}}>
            {w.highlight ? (
              <span
                style={{
                  position: 'absolute',
                  left: -fontSize * 0.08,
                  right: -fontSize * 0.08,
                  top: '12%',
                  bottom: '6%',
                  background: hlColor,
                  borderRadius: fontSize * 0.08,
                  transform: `scaleX(${swipe})`,
                  transformOrigin: 'left',
                  zIndex: 0,
                }}
              />
            ) : null}
            <span style={{position: 'relative', zIndex: 1, color: w.accent ? theme.accent : undefined}}>{w.text}</span>
            {w.underline ? (
              <svg viewBox="0 0 100 12" preserveAspectRatio="none" style={{position: 'absolute', left: 0, bottom: -fontSize * 0.12, width: '100%', height: fontSize * 0.16, overflow: 'visible'}}>
                <path d="M2 8 Q 30 2 55 7 T 98 5" pathLength={1} fill="none" stroke={theme.name === 'digital' ? theme.accent : theme.pop}
                  strokeWidth={4} strokeLinecap="round" strokeDasharray={1} strokeDashoffset={1 - draw} vectorEffect="non-scaling-stroke" />
              </svg>
            ) : null}
          </span>
        );
      })}
    </div>
  );
};
