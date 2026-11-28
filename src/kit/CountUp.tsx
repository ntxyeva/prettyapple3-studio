import React from 'react';
import {useCurrentFrame} from 'remotion';
import {progress} from './motion';

export const formatNumber = (n: number, decimals = 0) =>
  n.toLocaleString('en-MY', {minimumFractionDigits: decimals, maximumFractionDigits: decimals});

/** Number that counts up from `from` to `to` between start and start+duration (ease-out). */
export const CountUp: React.FC<{
  to: number;
  from?: number;
  start?: number;
  duration?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  style?: React.CSSProperties;
}> = ({to, from = 0, start = 0, duration = 30, decimals = 0, prefix = '', suffix = '', style}) => {
  const frame = useCurrentFrame();
  const v = from + (to - from) * progress(frame, start, duration);
  return (
    <span style={{fontVariantNumeric: 'tabular-nums', ...style}}>
      {prefix}
      {formatNumber(v, decimals)}
      {suffix}
    </span>
  );
};
