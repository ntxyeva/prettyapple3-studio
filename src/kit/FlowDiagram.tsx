import {getLength, getPointAtLength} from '@remotion/paths';
import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {IconBadge, IconName} from './IconBadge';
import {enter, popStyle, progress} from './motion';
import type {KitTheme} from './theme';

export type FlowNode = {id: string; label: string; icon?: IconName; x: number; y: number};
export type FlowEdge = {from: string; to: string};

/** Auto-layout helpers: a vertical zig-zag or a straight column of nodes. */
export const layoutFlow = (labels: {label: string; icon?: IconName}[], width: number, height: number, shape: 'zigzag' | 'column' | 'row' = 'zigzag') => {
  const n = labels.length;
  const nodes: FlowNode[] = labels.map((l, i) => {
    const t = n === 1 ? 0.5 : i / (n - 1);
    if (shape === 'row') return {id: `n${i}`, ...l, x: 90 + t * (width - 180), y: height / 2};
    const x = shape === 'column' ? width / 2 : i % 2 === 0 ? width * 0.3 : width * 0.7;
    return {id: `n${i}`, ...l, x, y: 70 + t * (height - 140)};
  });
  const edges: FlowEdge[] = nodes.slice(1).map((nd, i) => ({from: nodes[i].id, to: nd.id}));
  return {nodes, edges};
};

/**
 * Self-drawing flowchart: nodes pop in, connecting lines draw with stroke-dashoffset,
 * then dots travel along the lines in a loop.
 */
export const FlowDiagram: React.FC<{
  theme: KitTheme;
  nodes: FlowNode[];
  edges: FlowEdge[];
  start?: number;
  stagger?: number;
  width?: number;
  height?: number;
  nodeWidth?: number;
  fontSize?: number;
}> = ({theme, nodes, edges, start = 0, stagger = 10, width = 900, height = 900, nodeWidth = 380, fontSize = 34}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const byId = Object.fromEntries(nodes.map((n, i) => [n.id, {...n, i}]));
  const digital = theme.name === 'digital' && !theme.soft;
  return (
    <div style={{position: 'relative', width, height}}>
      <svg width={width} height={height} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        {edges.map((e, k) => {
          const a = byId[e.from];
          const b = byId[e.to];
          const midY = (a.y + b.y) / 2;
          const d = `M ${a.x} ${a.y} C ${a.x} ${midY}, ${b.x} ${midY}, ${b.x} ${b.y}`;
          const t0 = start + b.i * stagger - stagger * 0.6;
          const p = progress(frame, t0, stagger * 0.9);
          const len = getLength(d);
          const travel = ((frame - t0 - stagger) / 28) % 1;
          const dot = p >= 1 && frame - t0 - stagger >= 0 ? getPointAtLength(d, len * travel) : null;
          return (
            <g key={k}>
              <path d={d} fill="none" stroke={digital ? '#09090B' : theme.accent} strokeWidth={digital ? 6 : 4}
                strokeDasharray={len} strokeDashoffset={len * (1 - p)} strokeLinecap="round" opacity={digital ? 1 : 0.8} />
              {dot ? <circle cx={dot.x} cy={dot.y} r={13} fill={theme.pop} stroke={digital ? '#09090B' : '#FFFFFF'} strokeWidth={3} /> : null}
            </g>
          );
        })}
      </svg>
      {nodes.map((n, i) => {
        const p = enter(theme, frame, fps, start + i * stagger);
        return (
          <div key={n.id} style={{position: 'absolute', left: n.x - nodeWidth / 2, top: n.y - 52, width: nodeWidth, ...popStyle(theme, p)}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '16px 20px', background: digital ? '#FFFFFF' : '#FFFFFF',
              border: theme.card.border, boxShadow: digital ? theme.card.boxShadow : '0 8px 24px rgba(24,24,27,0.06)', borderRadius: theme.card.radius}}>
              {n.icon ? <IconBadge name={n.icon} size={64} bg={i % 2 ? theme.pop : theme.accent} fg={digital && i % 2 ? '#09090B' : '#FFFFFF'}
                border={digital ? '2px solid #09090B' : 'none'} shadow="none" /> : null}
              <div style={{fontFamily: theme.body, fontWeight: 700, fontSize, color: theme.text, lineHeight: 1.15}}>{n.label}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
