import React from 'react';
import {useCurrentFrame} from 'remotion';
import {progress} from './motion';
import type {KitTheme} from './theme';

export type Segment = {value: number; color?: string; label?: string};

/** Donut / progress ring. Segments draw one after another around the ring. */
export const DonutRing: React.FC<{
  theme: KitTheme;
  segments: Segment[];
  start?: number;
  duration?: number;
  size?: number;
  thickness?: number;
  children?: React.ReactNode; // centre content
}> = ({theme, segments, start = 0, duration = 36, size = 520, thickness = 70, children}) => {
  const frame = useCurrentFrame();
  const total = segments.reduce((a, s) => a + s.value, 0);
  const r = (size - thickness) / 2;
  const c = 2 * Math.PI * r;
  const p = progress(frame, start, duration);
  let acc = 0;
  const palette = [theme.accent, theme.pop, theme.name === 'digital' ? '#09090B' : '#A8A29E', '#60A5FA'];
  return (
    <div style={{position: 'relative', width: size, height: size}}>
      <svg width={size} height={size} style={{transform: 'rotate(-90deg)'}}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={theme.name === 'digital' ? '#F1F5F9' : '#E7E5DF'} strokeWidth={thickness} />
        {segments.map((s, i) => {
          const frac = s.value / total;
          const startFrac = acc;
          acc += frac;
          const shown = Math.max(0, Math.min(frac, p - startFrac));
          return (
            <circle key={i} cx={size / 2} cy={size / 2} r={r} fill="none" stroke={s.color ?? palette[i % palette.length]} strokeWidth={thickness}
              strokeDasharray={`${shown * c} ${c}`} strokeDashoffset={-startFrac * c} strokeLinecap={shown > 0.02 && segments.length === 1 ? 'round' : 'butt'} />
          );
        })}
      </svg>
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', textAlign: 'center'}}>
        {children}
      </div>
    </div>
  );
};
