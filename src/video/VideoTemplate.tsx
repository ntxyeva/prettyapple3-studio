import React from 'react';
import {AbsoluteFill, CalculateMetadataFunction, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  AnimateProvider,
  Background,
  Card,
  Footnote,
  Headline,
  Kicker,
  LineReveal,
  ProgressBar,
  SafeArea,
  Watermark,
  enterStyle,
  useEnter,
} from '../components';
import {ThemeName, VIDEO, getTheme} from '../theme';

export type VideoPoint = {label: string; value?: string};

export type VideoProps = {
  theme: ThemeName;
  durationInSeconds: number;
  kicker: string;
  title: string; // wrap a word in *stars* for accent colour
  points: VideoPoint[];
  cta?: string;
  footnote?: string; // e.g. "Figures as of November 2026. Typical, varies by bank."
  debugSafeZone?: boolean;
};

export const calculateVideoMetadata: CalculateMetadataFunction<VideoProps> = ({props}) => ({
  durationInFrames: Math.max(1, Math.round(props.durationInSeconds * VIDEO.fps)),
  fps: VIDEO.fps,
  width: VIDEO.width,
  height: VIDEO.height,
});

export const VideoTemplate: React.FC<VideoProps> = (props) => (
  <AnimateProvider animate>
    <VideoInner {...props} />
  </AnimateProvider>
);

const VideoInner: React.FC<VideoProps> = ({theme: themeName, kicker, title, points, cta, footnote, debugSafeZone}) => {
  const theme = getTheme(themeName);
  const frame = useCurrentFrame();
  const {durationInFrames, fps} = useVideoConfig();
  const digital = theme.name === 'digital';

  // Spread point entrances across the first ~60% of the clip.
  const pointsStart = Math.round(fps * 0.6);
  const pointsEnd = Math.max(pointsStart + 1, Math.round(durationInFrames * 0.6));
  const step = points.length > 1 ? (pointsEnd - pointsStart) / (points.length - 1) : 0;
  const ctaDelay = Math.round(durationInFrames * 0.7);
  // Footnote shows on the final ~25% of the clip (always visible on the last frame).
  const footStart = Math.round(durationInFrames * 0.75);
  const footOpacity = interpolate(frame, [footStart, footStart + 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill>
      <Background theme={theme} />
      <SafeArea debug={debugSafeZone}>
        <div style={{display: 'flex', flexDirection: 'column', gap: 36, flex: 1}}>
          <Kicker theme={theme} text={kicker} />
          <Headline theme={theme} text={title} delay={4} />
          {digital ? (
            <ProgressBar theme={theme} from={0} to={durationInFrames - 1} />
          ) : (
            <LineReveal theme={theme} delay={10} />
          )}
          <div style={{display: 'flex', flexDirection: 'column', gap: 24, marginTop: 8}}>
            {points.map((pt, i) => (
              <PointCard key={i} themeName={themeName} point={pt} index={i} delay={Math.round(pointsStart + i * step)} />
            ))}
          </div>
          {cta ? <Cta themeName={themeName} text={cta} delay={ctaDelay} /> : null}
          <div style={{flex: 1}} />
          {footnote ? (
            <Footnote theme={theme} text={footnote} style={{opacity: footOpacity, maxWidth: 680, marginBottom: 48}} />
          ) : null}
        </div>
      </SafeArea>
      <Watermark theme={theme} />
    </AbsoluteFill>
  );
};

const PointCard: React.FC<{themeName: ThemeName; point: VideoPoint; index: number; delay: number}> = ({
  themeName,
  point,
  index,
  delay,
}) => {
  const theme = getTheme(themeName);
  const p = useEnter(theme, delay);
  const digital = theme.name === 'digital';
  const badgeColor = digital ? (index % 2 === 0 ? theme.accent : theme.accent2) : theme.accent;
  return (
    <div style={enterStyle(theme, p)}>
      <Card theme={theme} style={{display: 'flex', alignItems: 'center', gap: 28}}>
        <div
          style={{
            flexShrink: 0,
            width: 64,
            height: 64,
            borderRadius: digital ? 12 : 999,
            background: digital ? badgeColor : 'transparent',
            border: digital ? '2px solid #09090B' : `1px solid ${theme.accent}`,
            color: digital ? (index % 2 === 0 ? '#FFFFFF' : '#09090B') : theme.accent,
            fontFamily: theme.bodyFont,
            fontWeight: 800,
            fontSize: 32,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {index + 1}
        </div>
        <div style={{display: 'flex', flexDirection: 'column', gap: 4, flex: 1}}>
          <div style={{fontFamily: theme.bodyFont, fontWeight: 600, fontSize: 40, color: theme.text, lineHeight: 1.2}}>
            {point.label}
          </div>
          {point.value ? (
            <div
              style={{
                fontFamily: digital ? theme.bodyFont : theme.headingFont,
                fontWeight: digital ? 800 : 700,
                fontSize: 46,
                color: theme.accent,
                lineHeight: 1.15,
              }}
            >
              {point.value}
            </div>
          ) : null}
        </div>
      </Card>
    </div>
  );
};

const Cta: React.FC<{themeName: ThemeName; text: string; delay: number}> = ({themeName, text, delay}) => {
  const theme = getTheme(themeName);
  const p = useEnter(theme, delay);
  const digital = theme.name === 'digital';
  return (
    <div style={{display: 'flex', ...enterStyle(theme, p)}}>
      <div
        style={{
          fontFamily: theme.bodyFont,
          fontWeight: 800,
          fontSize: 38,
          color: digital ? '#09090B' : '#FFFFFF',
          background: digital ? theme.accent2 : theme.text,
          border: digital ? '2px solid #09090B' : 'none',
          boxShadow: digital ? '4px 4px 0 #09090B' : 'none',
          borderRadius: digital ? 14 : 999,
          padding: '18px 32px',
        }}
      >
        {text}
      </div>
    </div>
  );
};
