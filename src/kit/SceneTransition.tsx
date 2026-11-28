import {linearTiming, springTiming, TransitionPresentation, TransitionPresentationComponentProps} from '@remotion/transitions';
import {clockWipe} from '@remotion/transitions/clock-wipe';
import {cube} from '@remotion/transitions/cube';
import {fade} from '@remotion/transitions/fade';
import {flip} from '@remotion/transitions/flip';
import {iris} from '@remotion/transitions/iris';
import {pushCut} from '@remotion/transitions/push-cut';
import {slide} from '@remotion/transitions/slide';
import {wipe} from '@remotion/transitions/wipe';
import React from 'react';
import {AbsoluteFill, random} from 'remotion';

// ---------- custom presentations (CSS only, safe for headless rendering) ----------
type Empty = Record<string, never>;

const ZoomComp: React.FC<TransitionPresentationComponentProps<Empty>> = ({children, presentationDirection, presentationProgress: p}) => {
  const entering = presentationDirection === 'entering';
  const scale = entering ? 1.35 - 0.35 * p : 1 + 0.25 * p;
  const opacity = entering ? Math.min(1, p * 1.6) : 1 - p;
  return <AbsoluteFill style={{transform: `scale(${scale})`, opacity, filter: `blur(${(entering ? 1 - p : p) * 8}px)`}}>{children}</AbsoluteFill>;
};
export const zoom = (): TransitionPresentation<Empty> => ({component: ZoomComp, props: {}});

const GlitchComp: React.FC<TransitionPresentationComponentProps<Empty>> = ({children, presentationDirection, presentationProgress: p}) => {
  const entering = presentationDirection === 'entering';
  const k = Math.sin(p * Math.PI); // strongest mid-transition
  const step = Math.floor(p * 12);
  const jx = (random(`gx${step}`) - 0.5) * 80 * k;
  const visible = entering ? p > 0.5 : p <= 0.5;
  // outside the glitch burst, render the scene untouched (no slice seams)
  if (k < 0.05) return <AbsoluteFill style={{opacity: visible ? 1 : 0}}>{children}</AbsoluteFill>;
  const slices = [0, 1, 2, 3, 4];
  return (
    <AbsoluteFill style={{opacity: visible ? 1 : 0}}>
      {slices.map((s) => {
        const off = (random(`gs${step}-${s}`) - 0.5) * 140 * k;
        return (
          <AbsoluteFill key={s} style={{clipPath: `inset(${s * 20}% 0 ${100 - (s + 1) * 20}% 0)`, transform: `translateX(${off + jx}px)`,
            filter: k > 0.3 ? `drop-shadow(${8 * k}px 0 0 rgba(255,0,80,0.6)) drop-shadow(${-8 * k}px 0 0 rgba(0,200,255,0.6))` : undefined}}>
            {children}
          </AbsoluteFill>
        );
      })}
    </AbsoluteFill>
  );
};
export const glitch = (): TransitionPresentation<Empty> => ({component: GlitchComp, props: {}});

// ---------- named transitions ----------
export type TransitionName =
  | 'wipe' | 'wipe-diagonal' | 'slide' | 'slide-up' | 'push' | 'zoom' | 'mask-iris' | 'clock-wipe' | 'glitch' | 'flip' | 'cube' | 'fade';

export const ALL_TRANSITIONS: TransitionName[] = ['wipe', 'wipe-diagonal', 'slide', 'slide-up', 'push', 'zoom', 'mask-iris', 'clock-wipe', 'glitch', 'flip', 'cube', 'fade'];

/** Build a presentation + timing for TransitionSeries.Transition. */
export const makeTransition = (name: TransitionName, durationInFrames: number, dims: {width: number; height: number}) => {
  const timing = name === 'slide' || name === 'push' || name === 'slide-up'
    ? springTiming({config: {damping: 200}, durationInFrames, durationRestThreshold: 0.001})
    : linearTiming({durationInFrames});
  const presentation = (() => {
    switch (name) {
      case 'wipe': return wipe({direction: 'from-left'});
      case 'wipe-diagonal': return wipe({direction: 'from-top-right'});
      case 'slide': return slide({direction: 'from-right'});
      case 'slide-up': return slide({direction: 'from-bottom'});
      case 'push': return pushCut();
      case 'zoom': return zoom();
      case 'mask-iris': return iris(dims);
      case 'clock-wipe': return clockWipe(dims);
      case 'glitch': return glitch();
      case 'flip': return flip({direction: 'from-right'});
      case 'cube': return cube({direction: 'from-right'});
      case 'fade': return fade();
    }
  })() as TransitionPresentation<Record<string, unknown>>;
  return {presentation, timing};
};
