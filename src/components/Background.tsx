import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Theme} from '../theme';

export const Background: React.FC<{theme: Theme}> = ({theme}) => (
  <AbsoluteFill
    style={{
      backgroundColor: theme.bg,
      backgroundImage: theme.dotGrid
        ? `radial-gradient(${theme.dotGrid} 3px, transparent 3px)`
        : undefined,
      backgroundSize: theme.dotGrid ? '36px 36px' : undefined,
    }}
  />
);
