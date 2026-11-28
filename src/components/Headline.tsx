import React from 'react';
import {Theme} from '../theme';
import {enterStyle, useEnter} from './motion';

type Run = {text: string; accent: boolean};
type Word = Run[];

/**
 * Split a title into words, each made of runs. Text between *stars* is accented.
 * Stars can sit anywhere: "*two words*", "*word*:" and "RM*0*" all work.
 */
export const parseAccent = (text: string): Word[] => {
  const words: Word[] = [[]];
  let accent = false;
  for (const ch of text) {
    if (ch === '*') {
      accent = !accent;
    } else if (ch === ' ') {
      if (words[words.length - 1].length) words.push([]);
    } else {
      const word = words[words.length - 1];
      const last = word[word.length - 1];
      if (last && last.accent === accent) last.text += ch;
      else word.push({text: ch, accent});
    }
  }
  return words.filter((w) => w.length);
};

/**
 * property: whole lines slide up from behind a mask (clean line reveal).
 * digital: kinetic word pops, one word every few frames.
 * Wrap text in *stars* to paint it with the accent colour.
 */
export const Headline: React.FC<{
  theme: Theme;
  text: string;
  delay?: number;
  fontSize?: number;
}> = ({theme, text, delay = 0, fontSize = 92}) => {
  const words = parseAccent(text);
  const base: React.CSSProperties = {
    fontFamily: theme.headingFont,
    fontWeight: theme.headingWeight,
    fontSize,
    lineHeight: 1.08,
    letterSpacing: theme.name === 'digital' ? -2 : -1,
    color: theme.text,
    margin: 0,
  };
  const renderWord = (w: Word) =>
    w.map((r, j) => (
      <span key={j} style={{color: r.accent ? theme.accent : undefined}}>
        {r.text}
      </span>
    ));

  if (theme.name === 'property') {
    return <PropertyHeadline theme={theme} words={words} base={base} delay={delay} renderWord={renderWord} />;
  }
  return (
    <h1 style={{...base, display: 'flex', flexWrap: 'wrap', columnGap: fontSize * 0.25}}>
      {words.map((w, i) => (
        <PopWord key={i} theme={theme} delay={delay + i * 3}>
          {renderWord(w)}
        </PopWord>
      ))}
    </h1>
  );
};

const PopWord: React.FC<{theme: Theme; delay: number; children: React.ReactNode}> = ({theme, delay, children}) => {
  const p = useEnter(theme, delay);
  return <span style={{display: 'inline-block', ...enterStyle(theme, p)}}>{children}</span>;
};

const PropertyHeadline: React.FC<{
  theme: Theme;
  words: Word[];
  base: React.CSSProperties;
  delay: number;
  renderWord: (w: Word) => React.ReactNode;
}> = ({theme, words, base, delay, renderWord}) => {
  const p = useEnter(theme, delay, 22);
  return (
    <h1 style={{...base, overflow: 'hidden', paddingBottom: 8}}>
      <span style={{display: 'block', transform: `translateY(${(1 - p) * 110}%)`, opacity: p}}>
        {words.map((w, i) => (
          <span key={i}>
            {renderWord(w)}
            {i < words.length - 1 ? ' ' : ''}
          </span>
        ))}
      </span>
    </h1>
  );
};
