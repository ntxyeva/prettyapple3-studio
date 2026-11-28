import {noise2D} from '@remotion/noise';
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame, useVideoConfig} from 'remotion';
import type {KitTheme} from './theme';

export type BackgroundVariant = 'dots' | 'blobs' | 'particles' | 'grid';

/** Live background: never a flat colour. Every variant moves on every frame. */
export const Background: React.FC<{theme: KitTheme; variant?: BackgroundVariant; seed?: string}> = ({
  theme,
  variant = 'dots',
  seed = 'bg',
}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const drift = frame * 0.6;
  const blobColors = [theme.accent, theme.pop, theme.name === 'digital' ? '#93C5FD' : '#D6D3C4'];
  const blobOpacity = theme.name === 'digital' ? 0.16 : 0.2;

  const blobs = blobColors.map((c, i) => {
    const nx = noise2D(`${seed}-x${i}`, frame / 220, i) * 0.35;
    const ny = noise2D(`${seed}-y${i}`, frame / 260, i + 5) * 0.3;
    const size = (0.55 + 0.15 * i) * width;
    return (
      <div
        key={i}
        style={{
          position: 'absolute',
          width: size,
          height: size,
          left: (0.15 + 0.35 * i + nx) * width - size / 2,
          top: (0.2 + 0.3 * i + ny) * height - size / 2,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${c} 0%, transparent 65%)`,
          opacity: blobOpacity * (variant === 'blobs' ? 1.6 : 0.8),
          filter: 'blur(30px)',
        }}
      />
    );
  });

  return (
    <AbsoluteFill style={{backgroundColor: theme.bg, overflow: 'hidden'}}>
      {variant === 'dots' ? (
        <AbsoluteFill
          style={{
            backgroundImage: `radial-gradient(${theme.dot} 3px, transparent 3.5px)`,
            backgroundSize: '40px 40px',
            backgroundPosition: `${drift * 0.5}px ${drift}px`,
          }}
        />
      ) : null}
      {variant === 'grid' ? (
        <AbsoluteFill
          style={{
            backgroundImage: `linear-gradient(${theme.dot} 2px, transparent 2px), linear-gradient(90deg, ${theme.dot} 2px, transparent 2px)`,
            backgroundSize: '72px 72px',
            backgroundPosition: `0px ${drift}px`,
            opacity: 0.8,
          }}
        />
      ) : null}
      {blobs}
      {variant === 'particles'
        ? new Array(46).fill(0).map((_, i) => {
            const x = random(`${seed}-px${i}`) * width;
            const speed = 0.6 + random(`${seed}-ps${i}`) * 1.6;
            const y = (((random(`${seed}-py${i}`) * height - frame * speed) % height) + height) % height;
            const r = 3 + random(`${seed}-pr${i}`) * 7;
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: x + Math.sin(frame / 30 + i) * 12,
                  top: y,
                  width: r * 2,
                  height: r * 2,
                  borderRadius: '50%',
                  background: i % 3 === 0 ? theme.accent : i % 3 === 1 ? theme.pop : theme.dot,
                  opacity: 0.35,
                }}
              />
            );
          })
        : null}
    </AbsoluteFill>
  );
};
