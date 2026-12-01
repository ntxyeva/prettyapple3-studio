import {noise2D} from '@remotion/noise';
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame, useVideoConfig} from 'remotion';
import type {KitTheme} from './theme';

export type BackgroundVariant = 'dots' | 'blobs' | 'particles' | 'grid' | 'canvas' | 'paper';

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

  if (variant === 'canvas' || variant === 'paper') {
    // Editorial style: fine grid (digital) or paper grain (property) plus two slow, soft glows.
    const glows = [theme.accent, theme.pop].map((c, i) => {
      const nx = noise2D(`${seed}-gx${i}`, frame / 300, i) * 0.25;
      const ny = noise2D(`${seed}-gy${i}`, frame / 340, i + 3) * 0.2;
      const size = 1.1 * width;
      return (
        <div key={i} style={{position: 'absolute', width: size, height: size, left: (i ? 0.85 : 0.1 + nx) * width - size / 2 + nx * width,
          top: (i ? 0.78 : 0.22) * height - size / 2 + ny * height, borderRadius: '50%',
          background: `radial-gradient(circle, ${c} 0%, transparent 62%)`, opacity: variant === 'canvas' ? (i ? 0.07 : 0.1) : (i ? 0.08 : 0.1), filter: 'blur(40px)'}} />
      );
    });
    return (
      <AbsoluteFill style={{backgroundColor: theme.bg, overflow: 'hidden'}}>
        {variant === 'canvas' ? (
          <AbsoluteFill style={{backgroundImage: 'linear-gradient(#EEF2F7 1.5px, transparent 1.5px), linear-gradient(90deg, #EEF2F7 1.5px, transparent 1.5px)',
            backgroundSize: '60px 60px', backgroundPosition: `0px ${frame * 0.4}px`}} />
        ) : (
          <AbsoluteFill style={{opacity: 0.5, mixBlendMode: 'multiply'}}>
            <svg width={width} height={height}>
              <filter id={`grain-${seed}`}><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={3} /><feColorMatrix values="0 0 0 0 0.45  0 0 0 0 0.40  0 0 0 0 0.33  0 0 0 0.22 0" /></filter>
              <rect width={width} height={height} filter={`url(#grain-${seed})`} />
            </svg>
          </AbsoluteFill>
        )}
        {glows}
      </AbsoluteFill>
    );
  }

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
