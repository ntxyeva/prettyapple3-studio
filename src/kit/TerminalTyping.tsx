import React from 'react';
import {useCurrentFrame} from 'remotion';
import type {KitTheme} from './theme';

export type TermLine = {text: string; type?: 'cmd' | 'out' | 'ok' | 'comment'};

/** Timing of each line: commands type character by character, output appears at once. */
export const terminalTiming = (lines: TermLine[], start: number, framesPerChar = 1.4, pause = 8) => {
  let f = start;
  return lines.map((l) => {
    const from = f;
    const dur = l.type === 'cmd' || !l.type ? Math.ceil(l.text.length * framesPerChar) : 0;
    f += dur + pause;
    return {from, dur};
  });
};

/** Terminal window with a typing cursor. */
export const TerminalTyping: React.FC<{
  theme: KitTheme;
  lines: TermLine[];
  start?: number;
  framesPerChar?: number;
  pause?: number;
  width?: number;
  height?: number;
  title?: string;
  fontSize?: number;
}> = ({theme, lines, start = 0, framesPerChar = 1.4, pause = 8, width = 940, height = 620, title = 'terminal', fontSize = 30}) => {
  const frame = useCurrentFrame();
  const timing = terminalTiming(lines, start, framesPerChar, pause);
  const color = (t?: TermLine['type']) => (t === 'ok' ? '#84CC16' : t === 'out' ? '#E4E4E7' : t === 'comment' ? '#71717A' : '#FFFFFF');
  let cursorLine = -1;
  timing.forEach((tm, i) => {
    if (frame >= tm.from) cursorLine = i;
  });
  return (
    <div style={{width, height, background: '#0B0B0F', borderRadius: 22, border: theme.name === 'digital' && !theme.soft ? '2px solid #09090B' : 'none',
      boxShadow: theme.name === 'digital' && !theme.soft ? `8px 8px 0 ${theme.accent}` : '0 24px 50px rgba(0,0,0,0.25)', overflow: 'hidden', display: 'flex', flexDirection: 'column'}}>
      <div style={{height: 54, background: '#1F1F27', display: 'flex', alignItems: 'center', gap: 10, padding: '0 20px'}}>
        {['#F87171', '#FBBF24', '#4ADE80'].map((c) => <div key={c} style={{width: 16, height: 16, borderRadius: 8, background: c}} />)}
        <div style={{marginLeft: 16, fontFamily: theme.mono, fontSize: 20, color: '#A1A1AA'}}>{title}</div>
      </div>
      <div style={{padding: '22px 28px', fontFamily: theme.mono, fontSize, lineHeight: 1.45, display: 'flex', flexDirection: 'column', gap: 6}}>
        {lines.map((l, i) => {
          const tm = timing[i];
          if (frame < tm.from) return null;
          const isCmd = l.type === 'cmd' || !l.type;
          const n = isCmd ? Math.min(l.text.length, Math.floor((frame - tm.from) / framesPerChar)) : l.text.length;
          return (
            <div key={i} style={{color: color(l.type), whiteSpace: 'pre-wrap'}}>
              {isCmd ? <span style={{color: theme.pop}}>$ </span> : null}
              {l.text.slice(0, n)}
              {i === cursorLine ? <span style={{background: frame % 16 < 8 ? '#FFFFFF' : 'transparent', marginLeft: 2}}>&nbsp;</span> : null}
            </div>
          );
        })}
      </div>
    </div>
  );
};
