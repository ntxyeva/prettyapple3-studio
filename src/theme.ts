export type ThemeName = 'property' | 'digital';

export const SAFE_ZONE = {top: 180, right: 64, bottom: 340, left: 64} as const;

export const VIDEO = {width: 1080, height: 1920, fps: 30} as const;
export const SLIDE = {width: 1080, height: 1350} as const;

export const WATERMARK = {text: '@prettyapple3', opacity: 0.75, fontSize: 28} as const;

export type Theme = {
  name: ThemeName;
  bg: string;
  text: string;
  secondary: string;
  accent: string;
  accent2: string;
  card: {
    background: string;
    border: string;
    boxShadow: string;
    borderRadius: number;
  };
  headingFont: string;
  bodyFont: string;
  headingWeight: number;
  dotGrid?: string;
  // Motion personality
  spring: {damping: number; stiffness: number; mass: number};
};

const INTER = '"Inter", "Helvetica Neue", Arial, sans-serif';

export const themes: Record<ThemeName, Theme> = {
  property: {
    name: 'property',
    bg: '#F8F7F4',
    text: '#18181B',
    secondary: '#52525B',
    accent: '#3F6212',
    accent2: '#B45309',
    card: {
      background: '#F1F0EC',
      border: '1px solid #E4E4E7',
      boxShadow: 'none',
      borderRadius: 20,
    },
    headingFont: '"Fraunces", Georgia, serif',
    bodyFont: INTER,
    headingWeight: 700,
    // Smooth, overdamped: reads as an ease-out.
    spring: {damping: 200, stiffness: 100, mass: 1},
  },
  digital: {
    name: 'digital',
    bg: '#FFFFFF',
    text: '#09090B',
    secondary: '#3F3F46',
    accent: '#2563EB',
    accent2: '#84CC16',
    card: {
      background: '#FFFFFF',
      border: '2px solid #09090B',
      boxShadow: '4px 4px 0 #09090B',
      borderRadius: 16,
    },
    headingFont: INTER,
    bodyFont: INTER,
    headingWeight: 900,
    dotGrid: '#E2E8F0',
    // Snappy spring per brand spec.
    spring: {damping: 12, stiffness: 180, mass: 1},
  },
};

export const getTheme = (name: ThemeName): Theme => themes[name];
