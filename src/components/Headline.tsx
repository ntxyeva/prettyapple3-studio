import React from 'react';
import {Theme} from '../theme';
import {enterStyle, useEnter} from './motion';

/**
 * property: whole lines slide up from behind a mask (clean line reveal).
 * digital: kinetic word pops, one word every few frames. Wrap a word in *stars*
 * to paint it with the accent colour.
 */
export const Headline: React.FC<{
  theme: Theme;
  text: string;
  delay?: number;
  fontSize?: number;
}> = ({theme, text, delay = 0, fontSize = 92}) => {
  // "*...*" may span several words: mark every word inside the stars as accented.
  let inAccent = false;
  const words = text.split(' ').map((raw) => {
    const opens = raw.startsWith('*');
    const closes = raw.endsWith('*') && (raw.length > 1 || inAccent);
    const accent = inAccent || opens;
    if (opens) inAccent = true;
    if (closes) inAccent = false;
    return {word: raw.replace(/^\*|\*$/g, ''), accent};
  });
  const base: React.CSSProperties = {
    fontFamily: theme.headingFont,
    fontWeight: theme.headingWeight,
    fontSize,
    lineHeight: 1.08,
    letterSpacing: theme.name === 'digital' ? -2 : -1,
    color: theme.text,
    margin: 0,
  };
  const wordColor = (w: Word) => (w.accent ? theme.accent : undefined);

  if (theme.name === 'property') {
    return <PropertyHeadline theme={theme} words={words} base={base} delay={delay} wordColor={wordColor} />;
  }
  return (
    <h1 style={{...base, display: 'flex', flexWrap: 'wrap', columnGap: fontSize * 0.25}}>
      {words.map((w, i) => (
        <PopWord key={i} theme={theme} delay={delay + i * 3}>
          <span style={{color: wordColor(w)}}>{w.word}</span>
        </PopWord>
      ))}
    </h1>
  );
};

type Word = {word: string; accent: boolean};

const PopWord: React.FC<{theme: Theme; delay: number; children: React.ReactNode}> = ({theme, delay, children}) => {
  const p = useEnter(theme, delay);
  return <span style={{display: 'inline-block', ...enterStyle(theme, p)}}>{children}</span>;
};

const PropertyHeadline: React.FC<{
  theme: Theme;
  words: Word[];
  base: React.CSSProperties;
  delay: number;
  wordColor: (w: Word) => string | undefined;
}> = ({theme, words, base, delay, wordColor}) => {
  const p = useEnter(theme, delay, 22);
  return (
    <h1 style={{...base, overflow: 'hidden', paddingBottom: 8}}>
      <span style={{display: 'block', transform: `translateY(${(1 - p) * 110}%)`, opacity: p}}>
        {words.map((w, i) => (
          <span key={i} style={{color: wordColor(w)}}>
            {w.word}
            {i < words.length - 1 ? ' ' : ''}
          </span>
        ))}
      </span>
    </h1>
  );
};
