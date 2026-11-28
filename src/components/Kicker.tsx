import React from 'react';
import {Theme} from '../theme';
import {enterStyle, useEnter} from './motion';

/** Small label above the headline: outlined pill (property) or solid sticker (digital). */
export const Kicker: React.FC<{theme: Theme; text: string; delay?: number; fontSize?: number}> = ({
  theme,
  text,
  delay = 0,
  fontSize = 30,
}) => {
  const p = useEnter(theme, delay);
  const digital = theme.name === 'digital';
  return (
    <div style={{display: 'flex', ...enterStyle(theme, p)}}>
      <div
        style={{
          fontFamily: theme.bodyFont,
          fontWeight: digital ? 800 : 600,
          fontSize,
          letterSpacing: digital ? 0.5 : 3,
          textTransform: 'uppercase',
          color: digital ? '#FFFFFF' : theme.accent,
          background: digital ? theme.accent : 'transparent',
          border: digital ? '2px solid #09090B' : `1px solid ${theme.accent}`,
          boxShadow: digital ? '4px 4px 0 #09090B' : 'none',
          borderRadius: digital ? 10 : 999,
          padding: digital ? '10px 18px' : '8px 22px',
          transform: digital ? 'rotate(-2deg)' : undefined,
        }}
      >
        {text}
      </div>
    </div>
  );
};
