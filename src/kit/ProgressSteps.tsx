import React from 'react';
import {useCurrentFrame} from 'remotion';
import {progress} from './motion';
import type {KitTheme} from './theme';

/** "Step 2 of 4" label with a segmented bar; the current segment fills when the step starts. */
export const ProgressSteps: React.FC<{theme: KitTheme; total: number; current: number; start?: number; width?: number; label?: string}> = ({
  theme,
  total,
  current,
  start = 0,
  width = 560,
  label,
}) => {
  const frame = useCurrentFrame();
  const p = progress(frame, start, 14);
  const digital = theme.name === 'digital';
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 18, width}}>
      <div style={{fontFamily: theme.body, fontWeight: 800, fontSize: 28, color: theme.text, whiteSpace: 'nowrap',
        background: digital ? theme.pop : 'transparent', border: digital ? '2px solid #09090B' : `1px solid ${theme.accent}`, borderRadius: 12, padding: '6px 14px'}}>
        {label ?? `Step ${current} of ${total}`}
      </div>
      <div style={{flex: 1, display: 'flex', gap: 8}}>
        {new Array(total).fill(0).map((_, i) => {
          const fill = i < current - 1 ? 1 : i === current - 1 ? p : 0;
          return (
            <div key={i} style={{flex: 1, height: 16, borderRadius: 8, background: digital ? '#E2E8F0' : '#E7E5DF', border: digital ? '2px solid #09090B' : 'none', overflow: 'hidden'}}>
              <div style={{width: `${fill * 100}%`, height: '100%', background: theme.accent}} />
            </div>
          );
        })}
      </div>
    </div>
  );
};
