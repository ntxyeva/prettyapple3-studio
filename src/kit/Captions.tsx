import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import type {KitTheme} from './theme';

export type CaptionWord = {w: string; s: number; e: number};

/** Height reserved at the bottom of the safe zone for captions in voice videos. */
export const CAPTION_RESERVE = 210;

/**
 * Split words into short caption lines: break after punctuation, on a pause
 * longer than 0.35 s, or once a line reaches maxWords / maxChars.
 */
export const groupCaptions = (words: CaptionWord[], maxWords = 4, maxChars = 22) => {
  const lines: CaptionWord[][] = [];
  let cur: CaptionWord[] = [];
  words.forEach((w, i) => {
    cur.push(w);
    const next = words[i + 1];
    const chars = cur.map((x) => x.w).join(' ').length;
    const punct = /[.,?!:;]$/.test(w.w);
    const gap = next ? next.s - w.e : 99;
    const nextLen = next ? chars + 1 + next.w.length : 0;
    if (!next || punct || gap > 0.35 || cur.length >= maxWords || nextLen > maxChars) {
      lines.push(cur);
      cur = [];
    }
  });
  return lines;
};

/**
 * Word-by-word captions: one short line at a time, the spoken word highlighted
 * in the theme accent with a spring pop. Sits in the caption band at the bottom
 * of the safe zone (above TikTok's own UI).
 */
export const Captions: React.FC<{
  theme: KitTheme;
  words: CaptionWord[];
  left: number;
  width: number;
  bottom: number;
  height?: number;
  fontSize?: number;
  variant?: 'pill' | 'editorial';
}> = ({theme: t, words, left, width, bottom, height = CAPTION_RESERVE - 40, fontSize = 62, variant = 'pill'}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const time = frame / fps;
  const editorial = variant === 'editorial';
  const lines = React.useMemo(() => (editorial ? groupCaptions(words, 3, 18) : groupCaptions(words)), [words, editorial]);
  // the line on screen: from its first word until the next line starts (max 0.8 s after its last word)
  const idx = lines.findIndex((l, i) => {
    const next = lines[i + 1];
    const end = Math.min(next ? next[0].s : Infinity, l[l.length - 1].e + 0.8);
    return time >= l[0].s - 0.05 && time < end;
  });
  if (idx < 0) return null;
  const line = lines[idx];
  const lineStart = Math.round((line[0].s - 0.05) * fps);
  const pIn = spring({frame: frame - lineStart, fps, config: {damping: 14, stiffness: 220}});
  const digital = t.name === 'digital';
  if (editorial) {
    // big 1-3 word chunks, no box; the spoken word sits on an accent block, upcoming words are faint
    return (
      <div style={{position: 'absolute', left, width, bottom, height, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none'}}>
        <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '6px 4px', maxWidth: width,
          transform: `translateY(${interpolate(pIn, [0, 1], [18, 0])}px)`, filter: `blur(${Math.max(0, (1 - pIn) * 8).toFixed(2)}px)`,
          opacity: interpolate(pIn, [0, 0.4], [0, 1], {extrapolateRight: 'clamp'})}}>
          {line.map((w, i) => {
            const active = time >= w.s - 0.03 && (i === line.length - 1 ? true : time < line[i + 1].s - 0.03);
            const spoken = time >= w.s - 0.03;
            const pop = spring({frame: frame - Math.round(w.s * fps), fps, config: {damping: 14, stiffness: 240}});
            return (
              <span key={i} style={{fontFamily: t.display, fontWeight: 800, fontSize: 76, lineHeight: 1.2, letterSpacing: digital ? -1.5 : -0.5,
                color: active ? '#FFFFFF' : t.text, opacity: spoken ? 1 : 0.28, background: active ? t.accent : 'transparent',
                borderRadius: 14, padding: '0 12px', display: 'inline-block',
                transform: `scale(${active ? 1 + 0.06 * Math.sin(Math.min(1, pop) * Math.PI) : 1})`,
                textShadow: active ? 'none' : '0 2px 0 rgba(255,255,255,0.8)'}}>
                {w.w}
              </span>
            );
          })}
        </div>
      </div>
    );
  }
  const box: React.CSSProperties = digital
    ? {background: '#FFFFFF', border: '3px solid #09090B', boxShadow: '6px 6px 0 #09090B', borderRadius: 20}
    : {background: '#FFFFFF', border: '1px solid #E4E4E7', boxShadow: '0 10px 30px rgba(24,24,27,0.10)', borderRadius: 24};
  return (
    <div style={{position: 'absolute', left, width, bottom, height, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 6, pointerEvents: 'none'}}>
      <div
        style={{
          ...box,
          padding: '14px 30px',
          maxWidth: width,
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '0 16px',
          transform: `translateY(${interpolate(pIn, [0, 1], [24, 0])}px) scale(${interpolate(pIn, [0, 1], [0.92, 1])})`,
          opacity: interpolate(pIn, [0, 0.4], [0, 1], {extrapolateRight: 'clamp'}),
        }}
      >
        {line.map((w, i) => {
          const active = time >= w.s - 0.03 && (i === line.length - 1 ? true : time < line[i + 1].s - 0.03);
          const spoken = time >= w.s - 0.03;
          const pop = spring({frame: frame - Math.round(w.s * fps), fps, config: {damping: 12, stiffness: 260}});
          const scale = active ? 1 + 0.1 * Math.sin(Math.min(1, pop) * Math.PI) : 1;
          return (
            <span
              key={i}
              style={{
                fontFamily: t.display,
                fontWeight: digital ? 700 : 700,
                fontSize,
                lineHeight: 1.15,
                color: active ? (digital ? '#FFFFFF' : t.accent) : spoken ? t.text : t.secondary,
                opacity: spoken ? 1 : 0.55,
                background: active && digital ? t.accent : 'transparent',
                borderRadius: 10,
                padding: digital ? '0 8px' : 0,
                display: 'inline-block',
                transform: `scale(${scale})`,
              }}
            >
              {w.w}
            </span>
          );
        })}
      </div>
    </div>
  );
};
