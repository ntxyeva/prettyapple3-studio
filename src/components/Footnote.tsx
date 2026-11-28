import React from 'react';
import {Theme} from '../theme';

/** Small "Figures as of [Month Year]" style footnote. */
export const Footnote: React.FC<{theme: Theme; text: string; style?: React.CSSProperties}> = ({theme, text, style}) => (
  <div
    style={{
      fontFamily: theme.bodyFont,
      fontSize: 24,
      fontWeight: 400,
      color: theme.secondary,
      lineHeight: 1.3,
      ...style,
    }}
  >
    {text}
  </div>
);
