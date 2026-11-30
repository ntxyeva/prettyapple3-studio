import React from 'react';

/** Icons drawn in code (24x24 viewBox, stroke style). No downloaded assets. */
const PATHS: Record<string, string> = {
  chat: 'M4 5h16v10H9l-5 4z',
  sparkle: 'M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2z',
  coin: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M9 9h4.5a2 2 0 0 1 0 4H9m0-4v8',
  house: 'M3 11l9-7l9 7M5 10v10h14V10M10 20v-6h4v6',
  building: 'M5 21V4h10v17M15 9h4v12M8 8h1M11 8h1M8 12h1M11 12h1M8 16h1M11 16h1M3 21h18',
  train: 'M6 4h12v11a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3zM6 10h12M9 14h.01M15 14h.01M8 21l2-3M16 21l-2-3',
  chart: 'M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-8',
  line: 'M3 17l5-5l4 3l8-8M14 7h6v6',
  bolt: 'M13 2L4 14h7l-1 8l9-12h-7z',
  doc: 'M6 2h8l5 5v15H6zM14 2v5h5M9 13h7M9 17h7',
  phone: 'M7 2h10v20H7zM11 18h2',
  robot: 'M5 8h14v11H5zM12 4v4M9 13h.01M15 13h.01M9 16h6M2 12v3M22 12v3',
  code: 'M8 7l-5 5l5 5M16 7l5 5l-5 5M14 4l-4 16',
  check: 'M4 12l5 5L20 6',
  clock: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M12 7v5l3 3',
  key: 'M14 10a4 4 0 1 0-4 4M14 10l7-7M18 6l2 2M10 14l-6 6',
  pin: 'M12 22s7-7 7-12a7 7 0 1 0-14 0c0 5 7 12 7 12zM12 7a3 3 0 1 0 0 6a3 3 0 1 0 0-6',
  percent: 'M5 19L19 5M7 4a3 3 0 1 0 0 6a3 3 0 1 0 0-6M17 14a3 3 0 1 0 0 6a3 3 0 1 0 0-6',
  calc: 'M6 2h12v20H6zM9 6h6v3H9zM9 13h.01M12 13h.01M15 13h.01M9 17h.01M12 17h.01M15 17h.01',
  search: 'M10 3a7 7 0 1 0 0 14a7 7 0 1 0 0-14M15 15l6 6',
  mail: 'M3 5h18v14H3zM3 6l9 7l9-7',
  calendar: 'M4 5h16v16H4zM4 10h16M8 3v4M16 3v4',
  wallet: 'M3 7h18v13H3zM3 7l13-4v4M16 13h3',
  star: 'M12 3l2.7 5.6l6.1.9l-4.4 4.3l1 6.1L12 17l-5.4 2.9l1-6.1L3.2 9.5l6.1-.9z',
  heart: 'M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z',
  bell: 'M6 16V11a6 6 0 1 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0',
  image: 'M3 5h18v14H3zM3 16l5-5l4 4l3-3l6 6M15 9h.01',
  list: 'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01',
  shield: 'M12 3l8 3v6c0 5-3.5 8-8 9c-4.5-1-8-4-8-9V6z',
  bank: 'M3 9l9-5l9 5M5 9v9M10 9v9M14 9v9M19 9v9M3 20h18',
  tree: 'M12 3l6 8h-4l5 6H5l5-6H6zM12 17v4',
  cart: 'M3 4h2l3 11h11l2-8H6M9 20h.01M17 20h.01',
  mic: 'M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3M5 11a7 7 0 0 0 14 0M12 18v3',
  translate: 'M4 5h8M8 3v2M6 5c0 4 3 7 6 8M10 5c0 3-2 6-6 8M13 21l4-10l4 10M14.5 17h5',
  cursor: 'M5 3l14 8l-6 2l-2 6z',
  cloud: 'M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 9a4.5 4.5 0 0 1 0 9z',
  folder: 'M3 6h6l2 2h10v11H3z',
  download: 'M12 3v12M7 10l5 5l5-5M4 20h16',
  branch: 'M6 3v12M6 15a3 3 0 1 0 0 6a3 3 0 1 0 0-6M18 6a3 3 0 1 0 0 .01M18 9c0 5-12 3-12 6',
  lock: 'M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4',
  film: 'M3 5h18v14H3zM7 5v14M17 5v14M3 9h4M3 15h4M17 9h4M17 15h4',
  play: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M10 8l6 4l-6 4z',
  x: 'M6 6l12 12M18 6L6 18',
};

export type IconName = keyof typeof PATHS | string;

export const Icon: React.FC<{name: IconName; size?: number; color?: string; strokeWidth?: number; style?: React.CSSProperties}> = ({
  name,
  size = 48,
  color = 'currentColor',
  strokeWidth = 2,
  style,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth}
    strokeLinecap="round" strokeLinejoin="round" style={style}>
    <path d={PATHS[name] ?? PATHS.sparkle} />
  </svg>
);

/** Rounded badge holding an icon, or a short text label (used for generic "tool" badges). */
export const IconBadge: React.FC<{
  name?: IconName;
  label?: string;
  size?: number;
  bg?: string;
  fg?: string;
  border?: string;
  shadow?: string;
  radius?: number;
  font?: string;
  style?: React.CSSProperties;
}> = ({name, label, size = 96, bg = '#FFFFFF', fg = '#09090B', border = '2px solid #09090B', shadow = '4px 4px 0 #09090B', radius, font, style}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: radius ?? size * 0.28,
      background: bg,
      border,
      boxShadow: shadow,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: fg,
      fontFamily: font,
      fontWeight: 800,
      fontSize: size * (label && label.length > 2 ? 0.3 : 0.4),
      letterSpacing: -0.5,
      flexShrink: 0,
      ...style,
    }}
  >
    {label ? label : <Icon name={name ?? 'sparkle'} size={size * 0.55} color={fg} strokeWidth={2.2} />}
  </div>
);
