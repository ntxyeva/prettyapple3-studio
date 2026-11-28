import React from 'react';
import {Theme} from '../theme';

export const Card: React.FC<{theme: Theme; children: React.ReactNode; style?: React.CSSProperties}> = ({
  theme,
  children,
  style,
}) => (
  <div
    style={{
      background: theme.card.background,
      border: theme.card.border,
      boxShadow: theme.card.boxShadow,
      borderRadius: theme.card.borderRadius,
      padding: '28px 32px',
      ...style,
    }}
  >
    {children}
  </div>
);
