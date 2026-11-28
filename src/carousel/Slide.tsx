import React from 'react';
import {AbsoluteFill} from 'remotion';
import {AnimateProvider, Background, Card, Footnote, Headline, Kicker, LineReveal, SafeArea, Watermark} from '../components';
import {ThemeName, getTheme} from '../theme';

export type SlideProps = {
  theme: ThemeName;
  index: number; // 1-based
  total: number;
  kicker?: string;
  title: string; // wrap a word in *stars* for accent colour
  body?: string;
  quote?: string; // large text in a themed card: prompts, formulas, key lines
  bullets?: string[];
  stat?: {value: string; label: string};
  footnote?: string; // use on the last slide: "Figures as of [Month Year]"
  debugSafeZone?: boolean;
};

/** One carousel slide (1080x1350). Rendered as a still, so all motion shows its final state. */
export const Slide: React.FC<SlideProps> = (props) => (
  <AnimateProvider animate={false}>
    <SlideInner {...props} />
  </AnimateProvider>
);

const SlideInner: React.FC<SlideProps> = ({
  theme: themeName,
  index,
  total,
  kicker,
  title,
  body,
  quote,
  bullets,
  stat,
  footnote,
  debugSafeZone,
}) => {
  const theme = getTheme(themeName);
  const digital = theme.name === 'digital';
  return (
    <AbsoluteFill>
      <Background theme={theme} />
      <SafeArea debug={debugSafeZone}>
        <div style={{display: 'flex', flexDirection: 'column', gap: 26, flex: 1}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            {kicker ? <Kicker theme={theme} text={kicker} fontSize={24} /> : <div />}
            <div style={{fontFamily: theme.bodyFont, fontWeight: 600, fontSize: 24, color: theme.secondary}}>
              {String(index).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </div>
          </div>
          <Headline theme={theme} text={title} fontSize={index === 1 ? 80 : 66} />
          {digital ? null : <LineReveal theme={theme} width={160} />}
          {stat ? (
            <Card theme={theme} style={{display: 'flex', alignItems: 'baseline', gap: 20, padding: '22px 28px'}}>
              <div
                style={{
                  fontFamily: theme.headingFont,
                  fontWeight: theme.headingWeight,
                  fontSize: 64,
                  color: theme.accent,
                  lineHeight: 1,
                }}
              >
                {stat.value}
              </div>
              <div style={{fontFamily: theme.bodyFont, fontSize: 28, color: theme.secondary, lineHeight: 1.25}}>
                {stat.label}
              </div>
            </Card>
          ) : null}
          {quote ? (
            <Card theme={theme} style={{padding: '32px 36px'}}>
              <div
                style={{
                  fontFamily: theme.bodyFont,
                  fontWeight: digital ? 700 : 600,
                  fontSize: 44,
                  lineHeight: 1.3,
                  color: theme.text,
                }}
              >
                {quote}
              </div>
            </Card>
          ) : null}
          {body ? (
            <p style={{margin: 0, fontFamily: theme.bodyFont, fontSize: 36, lineHeight: 1.4, color: theme.secondary}}>
              {body}
            </p>
          ) : null}
          {bullets?.length ? (
            <div style={{display: 'flex', flexDirection: 'column', gap: 14}}>
              {bullets.map((b, i) => (
                <div key={i} style={{display: 'flex', gap: 16, alignItems: 'flex-start'}}>
                  <div
                    style={{
                      flexShrink: 0,
                      marginTop: 16,
                      width: 14,
                      height: 14,
                      borderRadius: digital ? 3 : 999,
                      background: digital ? theme.accent2 : theme.accent,
                      border: digital ? '2px solid #09090B' : 'none',
                    }}
                  />
                  <div style={{fontFamily: theme.bodyFont, fontSize: 36, lineHeight: 1.35, color: theme.text}}>{b}</div>
                </div>
              ))}
            </div>
          ) : null}
          <div style={{flex: 1}} />
          {footnote ? <Footnote theme={theme} text={footnote} style={{maxWidth: 680}} /> : null}
        </div>
      </SafeArea>
      <Watermark theme={theme} />
    </AbsoluteFill>
  );
};
