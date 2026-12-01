import React from 'react';
import type {KitTheme} from './theme';

/** Phone frame with notch, status bar and home indicator. Put any screen inside. */
export const PhoneMockup: React.FC<{
  theme: KitTheme;
  width?: number;
  height?: number;
  screenBg?: string;
  appTitle?: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({theme, width = 520, height = 940, screenBg, appTitle, children, style}) => {
  const digital = theme.name === 'digital' && !theme.soft;
  return (
    <div
      style={{
        width,
        height,
        borderRadius: 70,
        background: '#09090B',
        padding: 16,
        boxShadow: digital ? `10px 10px 0 ${theme.accent}` : '0 30px 60px rgba(24,24,27,0.18)',
        position: 'relative',
        ...style,
      }}
    >
      <div style={{width: '100%', height: '100%', borderRadius: 56, background: screenBg ?? (digital ? '#F8FAFC' : '#FFFFFF'), overflow: 'hidden', position: 'relative', display: 'flex', flexDirection: 'column'}}>
        <div style={{height: 70, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 40px', fontFamily: theme.body, fontWeight: 700, fontSize: 22, color: '#09090B'}}>
          <span>12:00</span>
          <div style={{width: 150, height: 34, borderRadius: 20, background: '#09090B'}} />
          <span>5G</span>
        </div>
        {appTitle ? (
          <div style={{padding: '8px 28px 16px', fontFamily: theme.body, fontWeight: 800, fontSize: 30, color: '#09090B', borderBottom: '1px solid #E4E4E7'}}>{appTitle}</div>
        ) : null}
        <div style={{flex: 1, position: 'relative', padding: 22, display: 'flex', flexDirection: 'column'}}>{children}</div>
        <div style={{position: 'absolute', bottom: 14, left: '50%', width: 170, height: 7, borderRadius: 4, background: '#09090B', transform: 'translateX(-50%)'}} />
      </div>
    </div>
  );
};
