import type React from 'react';
import {Easing, interpolate, spring} from 'remotion';
import type {KitTheme} from './theme';

/** Entrance progress 0..1 (digital springs may overshoot). Property eases out smoothly. */
export const enter = (theme: KitTheme, frame: number, fps: number, start: number, duration = 16) => {
  if (theme.name === 'property') {
    return interpolate(frame - start, [0, duration], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    });
  }
  return spring({frame: frame - start, fps, config: theme.spring});
};

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

export const progress = (frame: number, start: number, duration: number, ease = Easing.out(Easing.cubic)) =>
  interpolate(frame - start, [0, Math.max(1, duration)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: ease,
  });

/** Pop-in style: digital scales with spring overshoot, property slides up softly. */
export const popStyle = (theme: KitTheme, p: number): React.CSSProperties => {
  const o = clamp01(p * 1.5);
  return theme.name === 'property'
    ? {opacity: o, transform: `translateY(${(1 - p) * 36}px) scale(${0.96 + 0.04 * p})`}
    : {opacity: o, transform: `scale(${0.4 + 0.6 * p})`};
};
