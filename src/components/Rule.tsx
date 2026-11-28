import React from 'react';
import {Theme} from '../theme';
import {useEnter, useLinear} from './motion';

/** property: thin accent line drawn left-to-right. */
export const LineReveal: React.FC<{theme: Theme; delay?: number; width?: number | string}> = ({
  theme,
  delay = 0,
  width = 220,
}) => {
  const p = useEnter(theme, delay, 24);
  return (
    <div style={{width, height: 3, background: theme.accent, transformOrigin: 'left', transform: `scaleX(${p})`}} />
  );
};

/** digital: chunky bordered progress bar. Fills between frames `from` and `to`. */
export const ProgressBar: React.FC<{theme: Theme; from: number; to: number; color?: string}> = ({
  theme,
  from,
  to,
  color,
}) => {
  const p = useLinear(from, to);
  return (
    <div
      style={{
        height: 26,
        border: '2px solid #09090B',
        borderRadius: 999,
        background: '#FFFFFF',
        boxShadow: '4px 4px 0 #09090B',
        overflow: 'hidden',
      }}
    >
      <div style={{height: '100%', width: `${p * 100}%`, background: color ?? theme.accent2}} />
    </div>
  );
};
