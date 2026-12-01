import {loadFont as loadDMSans} from '@remotion/google-fonts/DMSans';
import {loadFont as loadFraunces} from '@remotion/google-fonts/Fraunces';
import {loadFont as loadInter} from '@remotion/google-fonts/Inter';
import {loadFont as loadInstrumentSerif} from '@remotion/google-fonts/InstrumentSerif';
import {loadFont as loadJetBrains} from '@remotion/google-fonts/JetBrainsMono';
import {loadFont as loadSpaceGrotesk} from '@remotion/google-fonts/SpaceGrotesk';
import type {ThemeName} from '../theme';

// Display + body font per theme, loaded from Google Fonts at render time.
const fraunces = loadFraunces('normal', {weights: ['600', '700', '800'], subsets: ['latin']});
const dmSans = loadDMSans('normal', {weights: ['400', '500', '700'], subsets: ['latin']});
const spaceGrotesk = loadSpaceGrotesk('normal', {weights: ['500', '700'], subsets: ['latin']});
const inter = loadInter('normal', {weights: ['400', '600', '800', '900'], subsets: ['latin']});
const fraunceItalic = loadFraunces('italic', {weights: ['600', '700'], subsets: ['latin']});
const instrumentItalic = loadInstrumentSerif('italic', {weights: ['400'], subsets: ['latin']});
const mono = loadJetBrains('normal', {weights: ['400', '700'], subsets: ['latin']});

export const FONTS = {
  property: {display: fraunces.fontFamily, body: dmSans.fontFamily},
  digital: {display: spaceGrotesk.fontFamily, body: inter.fontFamily},
  mono: mono.fontFamily,
  // italic serif for accent words in the editorial style
  serif: {property: fraunceItalic.fontFamily, digital: instrumentItalic.fontFamily},
};

/** Accent variant 0 or 1: the two brand accents allowed per theme in CLAUDE.md. */
export type AccentVariant = 0 | 1;

export type KitTheme = {
  name: ThemeName;
  variant: AccentVariant;
  bg: string;
  text: string;
  secondary: string;
  accent: string; // main highlight colour
  pop: string; // second colour for contrast pops
  dot: string;
  card: {background: string; border: string; boxShadow: string; radius: number};
  display: string;
  body: string;
  mono: string;
  serif: string; // italic serif for accent words (editorial style)
  soft: boolean; // editorial style: thin borders and soft shadows instead of hard ink outlines
  displayWeight: number;
  spring: {damping: number; stiffness: number; mass: number};
};

export const kitTheme = (name: ThemeName, variant: AccentVariant = 0, soft = false): KitTheme => {
  if (name === 'property') {
    const accents = ['#3F6212', '#B45309'];
    return {
      name,
      variant,
      bg: '#F8F7F4',
      text: '#18181B',
      secondary: '#52525B',
      accent: accents[variant],
      pop: accents[1 - variant],
      dot: '#E4E4E7',
      card: {background: '#F1F0EC', border: '1px solid #E4E4E7', boxShadow: soft ? '0 18px 50px rgba(24,24,27,0.08)' : 'none', radius: soft ? 24 : 22},
      display: FONTS.property.display,
      body: FONTS.property.body,
      mono: FONTS.mono,
      serif: FONTS.serif.property,
      soft,
      displayWeight: 700,
      spring: {damping: 200, stiffness: 120, mass: 1},
    };
  }
  const pops = ['#84CC16', '#F97316'];
  return {
    name,
    variant,
    bg: '#FFFFFF',
    text: '#09090B',
    secondary: '#3F3F46',
    accent: '#2563EB',
    pop: pops[variant],
    dot: '#E2E8F0',
    card: soft
      ? {background: '#FFFFFF', border: '1px solid #E4E4E7', boxShadow: '0 18px 50px rgba(15,23,42,0.10)', radius: 24}
      : {background: '#FFFFFF', border: '2px solid #09090B', boxShadow: '4px 4px 0 #09090B', radius: 18},
    display: FONTS.digital.display,
    body: FONTS.digital.body,
    mono: FONTS.mono,
    serif: FONTS.serif.digital,
    soft,
    displayWeight: 700,
    spring: {damping: 12, stiffness: 180, mass: 1},
  };
};
