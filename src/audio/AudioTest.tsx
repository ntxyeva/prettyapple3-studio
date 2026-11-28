import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {AnimateProvider, Background, Card, Headline, Kicker, SafeArea, Watermark, enterStyle, useEnter} from '../components';
import {ThemeName, getTheme} from '../theme';
import {beatFrame} from './beats';
import {SfxCue, popFx, tickCues, typingCues, whooshFx} from './sfx';
import {Soundtrack} from './Soundtrack';
import {getTrack} from './tracks';

/** 5-second audio test: every event sits on the track's beat grid and has a matching effect. */
export const AudioTest: React.FC<{theme: ThemeName; trackId: string}> = ({theme: themeName, trackId}) => {
  const theme = getTheme(themeName);
  const {fps, durationInFrames} = useVideoConfig();
  const frame = useCurrentFrame();
  const g = {bpm: getTrack(trackId).bpm, fps};
  const B = (b: number) => beatFrame(g, b);
  const lastBeat = Math.floor((durationInFrames / fps) * (g.bpm / 60)) - 1;

  const typed = 'ai summarise notes.pdf';
  const typeFrom = B(1);
  const cardBeats = [2, 3];
  const barFrom = B(4);
  const barTo = B(Math.min(6, lastBeat - 1));
  const cues: SfxCue[] = [
    {sfx: whooshFx(0), frame: 0},
    ...typingCues(typed, typeFrom, 1.2, 0.5),
    ...cardBeats.map((b, i) => ({sfx: popFx(i), frame: B(b)})),
    {sfx: 'rise', frame: barFrom, volume: 0.8},
    ...tickCues(barFrom, barTo, 3, 0.5),
    {sfx: 'ding', frame: B(lastBeat - 1)},
    {sfx: whooshFx(1), frame: B(lastBeat)},
    {sfx: 'success', frame: B(lastBeat)},
  ];
  const grow = interpolate(frame, [barFrom, barTo], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const shown = Math.max(0, Math.min(typed.length, Math.floor((frame - typeFrom) / 1.2)));

  return (
    <AnimateProvider animate>
      <AbsoluteFill>
        <Background theme={theme} />
        <SafeArea>
          <div style={{display: 'flex', flexDirection: 'column', gap: 28}}>
            <Kicker theme={theme} text={`Audio test: ${getTrack(trackId).name}`} />
            <Headline theme={theme} text="Every beat has a *sound*" fontSize={84} />
            <div style={{fontFamily: 'monospace', fontSize: 34, color: theme.text}}>
              &gt; {typed.slice(0, shown)}
              <span style={{opacity: frame % 20 < 10 ? 1 : 0}}>|</span>
            </div>
            {cardBeats.map((b, i) => (
              <Pop key={b} themeName={themeName} delay={B(b)} label={i === 0 ? 'Pop on the beat' : 'And again'} />
            ))}
            <Card theme={theme}>
              <div style={{fontFamily: theme.bodyFont, fontSize: 32, color: theme.secondary, marginBottom: 12}}>
                Counter + rising tone: {Math.round(grow * 100)}%
              </div>
              <div style={{height: 28, background: theme.card.background, border: theme.card.border, borderRadius: 999, overflow: 'hidden'}}>
                <div style={{width: `${grow * 100}%`, height: '100%', background: theme.accent}} />
              </div>
            </Card>
            {frame >= B(lastBeat) ? (
              <div style={{fontFamily: theme.bodyFont, fontWeight: 800, fontSize: 44, color: theme.accent}}>Success chime ✓</div>
            ) : null}
          </div>
        </SafeArea>
        <Watermark theme={theme} />
        <Soundtrack trackId={trackId} cues={cues} />
      </AbsoluteFill>
    </AnimateProvider>
  );
};

const Pop: React.FC<{themeName: ThemeName; delay: number; label: string}> = ({themeName, delay, label}) => {
  const theme = getTheme(themeName);
  const p = useEnter(theme, delay);
  return (
    <div style={enterStyle(theme, p)}>
      <Card theme={theme}>
        <div style={{fontFamily: theme.bodyFont, fontWeight: 700, fontSize: 40, color: theme.text}}>{label}</div>
      </Card>
    </div>
  );
};
