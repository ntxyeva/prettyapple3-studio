import {evolvePath, getLength, getPointAtLength} from '@remotion/paths';
import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Icon} from './IconBadge';
import {enter, progress} from './motion';
import type {KitTheme} from './theme';

export type Station = {name: string; highlight?: boolean};

/**
 * Simple schematic rail map: the route line draws itself through the stations,
 * station dots pop in as the line reaches them, and a train dot rides the line.
 * Schematic only, not to scale.
 */
export const RouteMap: React.FC<{
  theme: KitTheme;
  stations: Station[];
  lineName?: string;
  lineColor?: string;
  start?: number;
  duration?: number;
  width?: number;
  height?: number;
}> = ({theme, stations, lineName, lineColor, start = 0, duration = 45, width = 900, height = 900}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const n = stations.length;
  // gentle S-shaped schematic: alternate x positions down the frame
  const pts = stations.map((_, i) => ({
    x: width * (i % 2 === 0 ? 0.28 : 0.62) + (i === 0 || i === n - 1 ? 0 : 0),
    y: 60 + (i * (height - 120)) / (n - 1),
  }));
  const d = pts.map((p, i) => {
    if (i === 0) return `M ${p.x} ${p.y}`;
    const prev = pts[i - 1];
    const my = (prev.y + p.y) / 2;
    return `C ${prev.x} ${my}, ${p.x} ${my}, ${p.x} ${p.y}`;
  }).join(' ');
  const p = progress(frame, start, duration);
  const evo = evolvePath(p, d);
  const len = getLength(d);
  const color = lineColor ?? theme.accent;
  const train = getPointAtLength(d, len * Math.max(0.001, p < 1 ? p : ((frame - start - duration) / 60) % 1)) ?? pts[0];
  return (
    <div style={{position: 'relative', width, height}}>
      <svg width={width} height={height} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        <path d={d} fill="none" stroke={theme.dot} strokeWidth={22} strokeLinecap="round" />
        <path d={d} fill="none" stroke={color} strokeWidth={16} strokeLinecap="round" strokeDasharray={evo.strokeDasharray} strokeDashoffset={evo.strokeDashoffset} />
      </svg>
      {stations.map((s, i) => {
        const reach = start + (duration * i) / Math.max(1, n - 1);
        const sp = enter(theme, frame, fps, reach - 2);
        const left = pts[i].x;
        const labelRight = i % 2 === 0;
        return (
          <div key={s.name} style={{position: 'absolute', left: left - 26, top: pts[i].y - 26, width: 52, height: 52, borderRadius: 26,
            background: s.highlight ? theme.pop : '#FFFFFF', border: `8px solid ${color}`, transform: `scale(${Math.max(0, sp)})`}}>
            <div style={{position: 'absolute', top: 2, [labelRight ? 'left' : 'right']: 64, whiteSpace: 'nowrap', fontFamily: theme.body,
              fontWeight: s.highlight ? 800 : 600, fontSize: s.highlight ? 36 : 30, color: theme.text, opacity: Math.min(1, sp)}}>
              {s.name}
            </div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: train.x - 30, top: train.y - 30, width: 60, height: 60, borderRadius: 18, background: theme.text,
        display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: p > 0 ? 1 : 0}}>
        <Icon name="train" size={40} color="#FFFFFF" />
      </div>
      {lineName ? (
        <div style={{position: 'absolute', right: 0, top: 0, fontFamily: theme.body, fontWeight: 800, fontSize: 28, color: '#FFFFFF', background: color, borderRadius: 999, padding: '8px 18px'}}>
          {lineName}
        </div>
      ) : null}
    </div>
  );
};
