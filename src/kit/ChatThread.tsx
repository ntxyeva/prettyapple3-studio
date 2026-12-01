import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {enter} from './motion';
import type {KitTheme} from './theme';

export type ChatMessage = {from: 'user' | 'bot'; text: string};

/** Frame when each message appears (bot replies get `typing` frames of "..." first). */
export const chatFrames = (messages: ChatMessage[], start: number, gap = 22, typing = 12) => {
  let f = start;
  return messages.map((m) => {
    if (m.from === 'bot') f += typing;
    const at = f;
    f += gap;
    return at;
  });
};

/** Chat bubbles that pop in one by one; the bot shows a typing indicator before replying. */
export const ChatThread: React.FC<{
  theme: KitTheme;
  messages: ChatMessage[];
  start?: number;
  gap?: number;
  typing?: number;
  fontSize?: number;
  botName?: string;
}> = ({theme, messages, start = 0, gap = 22, typing = 12, fontSize = 30, botName = 'AI'}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const at = chatFrames(messages, start, gap, typing);
  const digital = theme.name === 'digital' && !theme.soft;
  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: 16, justifyContent: 'flex-end', flex: 1}}>
      {messages.map((m, i) => {
        const showTyping = m.from === 'bot' && frame >= at[i] - typing && frame < at[i];
        if (frame < at[i] && !showTyping) return null;
        const p = showTyping ? 1 : enter(theme, frame, fps, at[i]);
        const mine = m.from === 'user';
        return (
          <div key={i} style={{display: 'flex', justifyContent: mine ? 'flex-end' : 'flex-start', gap: 10, alignItems: 'flex-end'}}>
            {!mine ? (
              <div style={{width: 44, height: 44, borderRadius: 22, background: theme.pop, border: digital ? '2px solid #09090B' : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: theme.body, fontWeight: 800, fontSize: 16, color: '#09090B', flexShrink: 0}}>
                {botName}
              </div>
            ) : null}
            <div
              style={{
                maxWidth: '78%',
                padding: '14px 20px',
                borderRadius: 26,
                borderBottomRightRadius: mine ? 6 : 26,
                borderBottomLeftRadius: mine ? 26 : 6,
                background: mine ? theme.accent : digital ? '#FFFFFF' : '#F1F0EC',
                color: mine ? '#FFFFFF' : '#09090B',
                border: digital && !mine ? '2px solid #09090B' : 'none',
                fontFamily: theme.body,
                fontSize,
                fontWeight: 500,
                lineHeight: 1.3,
                transform: `scale(${0.6 + 0.4 * p})`,
                transformOrigin: mine ? 'bottom right' : 'bottom left',
                opacity: Math.min(1, p * 1.5),
                whiteSpace: 'pre-line',
              }}
            >
              {showTyping ? (
                <span style={{display: 'inline-flex', gap: 8}}>
                  {[0, 1, 2].map((d) => (
                    <span key={d} style={{width: 12, height: 12, borderRadius: 6, background: '#71717A', opacity: 0.4 + 0.6 * Math.abs(Math.sin((frame + d * 4) / 4))}} />
                  ))}
                </span>
              ) : (
                m.text
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
