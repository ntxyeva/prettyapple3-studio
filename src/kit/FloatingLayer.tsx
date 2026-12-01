import React from 'react';
import {AbsoluteFill, random, useCurrentFrame, useVideoConfig} from 'remotion';
import {SAFE_ZONE} from '../theme';
import {Icon, IconBadge, IconName} from './IconBadge';
import type {KitTheme} from './theme';

export type FloatItem =
  | {kind: 'icon'; name: IconName}
  | {kind: 'tool'; label: string}
  | {kind: 'bubble'; text?: string}
  | {kind: 'coin'; label?: string}
  | {kind: 'sparkle'}
  | {kind: 'code'; text: string};

export const FLOAT_PRESETS: Record<string, FloatItem[]> = {
  video: [
    {kind: 'icon', name: 'film'}, {kind: 'tool', label: 'AI'}, {kind: 'icon', name: 'play'}, {kind: 'sparkle'}, {kind: 'icon', name: 'robot'},
    {kind: 'code', text: '</>'}, {kind: 'bubble'}, {kind: 'icon', name: 'image'}, {kind: 'sparkle'}, {kind: 'code', text: '30fps'},
    {kind: 'icon', name: 'film'}, {kind: 'bubble', text: 'mp4'}, {kind: 'icon', name: 'play'}, {kind: 'tool', label: 'AI'},
  ],
  digital: [
    {kind: 'icon', name: 'robot'}, {kind: 'bubble'}, {kind: 'code', text: '</>'}, {kind: 'sparkle'},
    {kind: 'tool', label: 'AI'}, {kind: 'icon', name: 'bolt'}, {kind: 'icon', name: 'chat'}, {kind: 'code', text: '{ }'},
    {kind: 'sparkle'}, {kind: 'icon', name: 'phone'}, {kind: 'bubble', text: 'hi!'}, {kind: 'icon', name: 'doc'},
    {kind: 'tool', label: 'GPT'}, {kind: 'icon', name: 'cursor'},
  ],
  property: [
    {kind: 'icon', name: 'house'}, {kind: 'coin', label: 'RM'}, {kind: 'icon', name: 'train'}, {kind: 'sparkle'},
    {kind: 'icon', name: 'key'}, {kind: 'icon', name: 'pin'}, {kind: 'coin'}, {kind: 'icon', name: 'building'},
    {kind: 'icon', name: 'percent'}, {kind: 'icon', name: 'calc'}, {kind: 'sparkle'}, {kind: 'icon', name: 'tree'},
    {kind: 'icon', name: 'bank'}, {kind: 'coin', label: 'RM'},
  ],
};

const DEPTHS = [
  {scale: 0.55, speed: 0.45, blur: 3, opacity: 0.28}, // back: small, slow, blurred
  {scale: 0.85, speed: 0.9, blur: 1, opacity: 0.45},
  {scale: 1.2, speed: 1.5, blur: 0, opacity: 0.7}, // front: big, fast
];

/**
 * Floating decorative elements at three depths with parallax: sine drift up/down,
 * slow rotation. Front-layer items stay near the edges so they never cover the text.
 */
export const FloatingLayer: React.FC<{
  theme: KitTheme;
  items?: FloatItem[];
  count?: number;
  seed?: string;
  bounds?: 'full' | 'safe';
  intensity?: number;
  opacityScale?: number;
  sizeScale?: number;
}> = ({theme, items, count = 14, seed = 'float', bounds = 'full', intensity = 1, opacityScale = 1, sizeScale = 1}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const list = items ?? FLOAT_PRESETS[theme.name];
  const box =
    bounds === 'safe'
      ? {x0: SAFE_ZONE.left, x1: width - SAFE_ZONE.right, y0: SAFE_ZONE.top, y1: height - SAFE_ZONE.bottom}
      : {x0: 0, x1: width, y0: 0, y1: height};

  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {new Array(count).fill(0).map((_, i) => {
        const item = list[i % list.length];
        const depth = DEPTHS[i % 3];
        const r = (k: string) => random(`${seed}-${k}-${i}`);
        // front items hug the left/right edges; back items can sit anywhere
        // front and mid items hug the left/right edges; only faint back items roam the middle
        const band = i % 3 === 0 ? 1 : i % 3 === 1 ? 0.24 : 0.16;
        const edge = band === 1 ? r('x') : r('side') < 0.5 ? r('x') * band : 1 - band + r('x') * band;
        const base = 110 * depth.scale * sizeScale;
        const x = box.x0 + edge * (box.x1 - box.x0 - base);
        const yBase = box.y0 + r('y') * (box.y1 - box.y0 - base);
        const amp = (18 + 26 * r('amp')) * depth.speed * intensity;
        const y = yBase + Math.sin(frame * 0.045 * depth.speed + r('ph') * 6.28) * amp;
        // items that carry text only wobble (no full spin), so the text never turns upside down
        const hasText = item.kind === 'code' || item.kind === 'tool' || (item.kind === 'bubble' && !!item.text) || (item.kind === 'coin' && !!item.label);
        const wobble = Math.sin(frame * 0.02 * depth.speed + r('rp') * 6.28) * 12;
        const rot = hasText ? wobble : wobble + frame * 0.15 * depth.speed * (r('dir') < 0.5 ? -1 : 1);
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              transform: `rotate(${rot}deg)`,
              opacity: depth.opacity * opacityScale,
              filter: depth.blur ? `blur(${depth.blur}px)` : undefined,
            }}
          >
            <FloatThing theme={theme} item={item} size={base} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const FloatThing: React.FC<{theme: KitTheme; item: FloatItem; size: number}> = ({theme, item, size}) => {
  const digital = theme.name === 'digital' && !theme.soft;
  const border = digital ? '2px solid #09090B' : `1.5px solid ${theme.dot}`;
  const shadow = digital ? '3px 3px 0 #09090B' : '0 6px 18px rgba(0,0,0,0.06)';
  switch (item.kind) {
    case 'icon':
      return <IconBadge name={item.name} size={size} bg={digital ? '#FFFFFF' : '#FFFFFF'} fg={theme.accent} border={border} shadow={shadow} />;
    case 'tool':
      return <IconBadge label={item.label} size={size} bg={theme.pop} fg="#09090B" border={border} shadow={shadow} font={theme.display} />;
    case 'bubble':
      return (
        <div style={{position: 'relative', width: size * 1.4, height: size * 0.85, background: digital ? theme.accent : '#FFFFFF', border, borderRadius: size * 0.3, boxShadow: shadow, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: size * 0.1, color: digital ? '#FFFFFF' : theme.accent, fontFamily: theme.body, fontWeight: 700, fontSize: size * 0.3}}>
          {item.text ?? [0, 1, 2].map((d) => <div key={d} style={{width: size * 0.12, height: size * 0.12, borderRadius: '50%', background: digital ? '#FFFFFF' : theme.accent}} />)}
        </div>
      );
    case 'coin':
      return (
        <div style={{width: size, height: size, borderRadius: '50%', background: digital ? '#FDE047' : '#E9D8A6', border: digital ? '2px solid #09090B' : '2px solid #C9B37E', boxShadow: shadow, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: theme.display, fontWeight: 800, fontSize: size * 0.32, color: '#3F3F46'}}>
          {item.label ?? <Icon name="star" size={size * 0.45} color="#3F3F46" />}
        </div>
      );
    case 'sparkle':
      return <Icon name="sparkle" size={size * 0.8} color={theme.pop} strokeWidth={2.4} />;
    case 'code':
      return (
        <div style={{padding: `${size * 0.12}px ${size * 0.2}px`, background: '#09090B', color: digital ? theme.pop : '#E9D8A6', borderRadius: size * 0.16, fontFamily: theme.mono, fontWeight: 700, fontSize: size * 0.34, boxShadow: shadow}}>
          {item.text}
        </div>
      );
  }
};
