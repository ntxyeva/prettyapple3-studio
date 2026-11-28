import React, {createContext, useContext} from 'react';
import {Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Theme} from '../theme';

// When false (carousel stills), every animation renders at its final state.
const AnimateContext = createContext(true);
export const AnimateProvider: React.FC<{animate: boolean; children: React.ReactNode}> = ({
  animate,
  children,
}) => <AnimateContext.Provider value={animate}>{children}</AnimateContext.Provider>;

/**
 * 0 -> 1 entrance progress starting at `delay` frames.
 * property: smooth ease-out (cubic) over ~18 frames.
 * digital: snappy spring (damping 12, stiffness 180) - may overshoot past 1.
 */
export const useEnter = (theme: Theme, delay = 0, duration = 18): number => {
  const animate = useContext(AnimateContext);
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (!animate) return 1;
  if (theme.name === 'property') {
    return interpolate(frame - delay, [0, duration], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    });
  }
  return spring({frame: frame - delay, fps, config: theme.spring});
};

/** Linear 0 -> 1 progress between two frames (for progress bars). */
export const useLinear = (from: number, to: number): number => {
  const animate = useContext(AnimateContext);
  const frame = useCurrentFrame();
  if (!animate) return 1;
  return interpolate(frame, [from, to], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
};

/** Style for a themed entrance: slide-up + fade (property) or pop scale (digital). */
export const enterStyle = (theme: Theme, p: number): React.CSSProperties => {
  const opacity = Math.min(1, Math.max(0, p * 1.4));
  if (theme.name === 'property') {
    return {opacity, transform: `translateY(${(1 - p) * 40}px) scale(${0.97 + 0.03 * p})`};
  }
  return {opacity, transform: `scale(${0.6 + 0.4 * p}) translateY(${(1 - p) * 30}px)`};
};
