import React from 'react';
import {AbsoluteFill} from 'remotion';
import {SAFE_ZONE} from '../theme';

/**
 * All text lives inside this box: padding 180 64 340 64 (top right bottom left),
 * so TikTok UI never covers it. Set `debug` to outline the zone while designing.
 */
export const SafeArea: React.FC<{
  children: React.ReactNode;
  debug?: boolean;
  style?: React.CSSProperties;
}> = ({children, debug, style}) => (
  <AbsoluteFill
    style={{
      padding: `${SAFE_ZONE.top}px ${SAFE_ZONE.right}px ${SAFE_ZONE.bottom}px ${SAFE_ZONE.left}px`,
    }}
  >
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        outline: debug ? '3px dashed rgba(255,0,0,0.6)' : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  </AbsoluteFill>
);
