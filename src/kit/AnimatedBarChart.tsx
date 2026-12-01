import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {CountUp} from './CountUp';
import {enter, progress} from './motion';
import type {KitTheme} from './theme';

export type Bar = {label: string; value: number; display?: {prefix?: string; suffix?: string; decimals?: number}; color?: string};

/** Bars that grow in one after another; value labels count up with them. */
export const AnimatedBarChart: React.FC<{
  theme: KitTheme;
  data: Bar[];
  start?: number;
  stagger?: number;
  grow?: number;
  orientation?: 'vertical' | 'horizontal';
  width?: number;
  height?: number;
  max?: number;
  labelSize?: number;
}> = ({theme, data, start = 0, stagger = 6, grow = 24, orientation = 'vertical', width = 900, height = 620, max, labelSize = 34}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const top = max ?? Math.max(...data.map((d) => d.value)) * 1.1;
  const digital = theme.name === 'digital' && !theme.soft;
  const colors = (i: number) => data[i].color ?? (i % 2 === 0 ? theme.accent : theme.pop);
  const barStyle = (i: number): React.CSSProperties => ({
    background: colors(i),
    border: digital ? '2px solid #09090B' : 'none',
    boxShadow: digital ? '4px 4px 0 #09090B' : 'none',
    borderRadius: digital ? 10 : 8,
  });

  if (orientation === 'horizontal') {
    const rowH = Math.min(120, height / data.length);
    return (
      <div style={{width, display: 'flex', flexDirection: 'column', gap: rowH * 0.25}}>
        {data.map((d, i) => {
          const s = start + i * stagger;
          const p = progress(frame, s, grow);
          const o = enter(theme, frame, fps, s);
          return (
            <div key={i} style={{opacity: Math.min(1, o * 1.5)}}>
              <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: theme.body, fontSize: labelSize, color: theme.text, fontWeight: 600, marginBottom: 8}}>
                <span>{d.label}</span>
                <CountUp to={d.value} start={s} duration={grow} {...d.display} style={{fontWeight: 800, color: colors(i) === theme.pop && digital ? theme.text : colors(i)}} />
              </div>
              <div style={{height: rowH * 0.45, background: digital ? '#F1F5F9' : '#E7E5DF', borderRadius: 10, overflow: 'visible'}}>
                <div style={{height: '100%', width: `${(d.value / top) * 100 * p}%`, ...barStyle(i)}} />
              </div>
            </div>
          );
        })}
      </div>
    );
  }
  const colW = width / data.length;
  return (
    <div style={{width, height, display: 'flex', alignItems: 'flex-end', gap: colW * 0.2, borderBottom: `3px solid ${theme.text}`}}>
      {data.map((d, i) => {
        const s = start + i * stagger;
        const p = enter(theme, frame, fps, s, grow);
        const h = (d.value / top) * (height - labelSize * 3.2) * p;
        return (
          <div key={i} style={{flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', height: '100%'}}>
            <CountUp to={d.value} start={s} duration={grow} {...d.display}
              style={{fontFamily: theme.display, fontWeight: 800, fontSize: labelSize * 1.1, color: theme.text, marginBottom: 10, opacity: Math.min(1, p * 2)}} />
            <div style={{width: '100%', height: Math.max(0, h), ...barStyle(i)}} />
            <div style={{position: 'absolute', transform: `translateY(${labelSize * 1.5}px)`}} />
          </div>
        );
      })}
    </div>
  );
};

/** Labels under a vertical chart (kept separate so layouts can place them). */
export const BarLabels: React.FC<{theme: KitTheme; labels: string[]; width?: number; size?: number}> = ({theme, labels, width = 900, size = 30}) => (
  <div style={{width, display: 'flex', gap: (width / labels.length) * 0.2, marginTop: 12}}>
    {labels.map((l, i) => (
      <div key={i} style={{flex: 1, textAlign: 'center', fontFamily: theme.body, fontWeight: 600, fontSize: size, color: theme.secondary, lineHeight: 1.15}}>
        {l}
      </div>
    ))}
  </div>
);
