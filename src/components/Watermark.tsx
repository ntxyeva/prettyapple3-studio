import React from 'react';
import {SAFE_ZONE, Theme, WATERMARK} from '../theme';

/** "@prettyapple3" at opacity 0.75, 28px, pinned to the bottom-right corner of the safe zone. */
export const Watermark: React.FC<{theme: Theme}> = ({theme}) => (
  <div
    style={{
      position: 'absolute',
      right: SAFE_ZONE.right,
      bottom: SAFE_ZONE.bottom,
      fontFamily: theme.bodyFont,
      fontSize: WATERMARK.fontSize,
      fontWeight: 600,
      lineHeight: 1,
      color: theme.text,
      opacity: WATERMARK.opacity,
      letterSpacing: 0.5,
    }}
  >
    {WATERMARK.text}
  </div>
);
