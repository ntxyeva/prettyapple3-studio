import {evolvePath, getLength, getPointAtLength} from '@remotion/paths';
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {progress} from './motion';
import type {KitTheme} from './theme';

/** Line chart that draws itself left to right, with a dot riding the tip and a soft area fill. */
export const AnimatedLineChart: React.FC<{
  theme: KitTheme;
  points: number[];
  labels?: string[];
  start?: number;
  duration?: number;
  width?: number;
  height?: number;
  min?: number;
  max?: number;
  color?: string;
  valuePrefix?: string; // when set (or valueSuffix is), each point shows its value once the line reaches it
  valueSuffix?: string;
}> = ({theme, points, labels, start = 0, duration = 40, width = 900, height = 520, min, max, color, valuePrefix, valueSuffix}) => {
  const frame = useCurrentFrame();
  const lo = min ?? Math.min(...points) * 0.9;
  const hi = max ?? Math.max(...points) * 1.05;
  const pad = 24;
  const xs = points.map((_, i) => pad + (i * (width - 2 * pad)) / (points.length - 1));
  const ys = points.map((v) => height - pad - ((v - lo) / (hi - lo)) * (height - 2 * pad));
  const d = xs.map((x, i) => `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${ys[i].toFixed(1)}`).join(' ');
  const p = progress(frame, start, duration);
  const evo = evolvePath(p, d);
  const len = getLength(d);
  const tip = getPointAtLength(d, Math.max(0.01, len * p)) ?? {x: xs[0], y: ys[0]};
  const stroke = color ?? theme.accent;
  const area = `${d} L ${xs[xs.length - 1]} ${height - pad} L ${xs[0]} ${height - pad} Z`;
  return (
    <div style={{width}}>
      <svg width={width} height={height} style={{overflow: 'visible'}}>
        {[0.25, 0.5, 0.75].map((g) => (
          <line key={g} x1={pad} x2={width - pad} y1={pad + g * (height - 2 * pad)} y2={pad + g * (height - 2 * pad)} stroke={theme.dot} strokeWidth={2} strokeDasharray="8 10" />
        ))}
        <clipPath id={`clip-${start}`}>
          <rect x={0} y={0} width={tip.x} height={height} />
        </clipPath>
        <path d={area} fill={stroke} opacity={0.12} clipPath={`url(#clip-${start})`} />
        <path d={d} fill="none" stroke={stroke} strokeWidth={theme.name === 'digital' ? 10 : 7} strokeLinecap="round" strokeLinejoin="round"
          strokeDasharray={evo.strokeDasharray} strokeDashoffset={evo.strokeDashoffset} />
        {xs.map((x, i) =>
          tip.x >= x - 1 ? (
            <g key={i}>
              <circle cx={x} cy={ys[i]} r={9} fill={theme.bg} stroke={stroke} strokeWidth={4} />
              {valuePrefix !== undefined || valueSuffix !== undefined ? (
                <text x={x} y={ys[i] - 26} textAnchor={i === xs.length - 1 ? 'end' : i === 0 ? 'start' : 'middle'} fontFamily={theme.display} fontWeight={800}
                  fontSize={40} fill={theme.text}>{`${valuePrefix ?? ''}${points[i]}${valueSuffix ?? ''}`}</text>
              ) : null}
            </g>
          ) : null,
        )}
        {p > 0 ? <circle cx={tip.x} cy={tip.y} r={16} fill={theme.pop} stroke={theme.name === 'digital' && !theme.soft ? '#09090B' : '#FFFFFF'} strokeWidth={4} /> : null}
      </svg>
      {labels ? (
        <div style={{display: 'flex', justifyContent: 'space-between', padding: `0 ${pad / 2}px`, marginTop: 8}}>
          {labels.map((l) => (
            <span key={l} style={{fontFamily: theme.body, fontSize: 28, color: theme.secondary, fontWeight: 600}}>{l}</span>
          ))}
        </div>
      ) : null}
    </div>
  );
};
