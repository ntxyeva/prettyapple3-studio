/**
 * Doodle kit: line-art explainer animation drawn entirely in code (no assets).
 * Stick figures with poses, moods and blinking; props that draw themselves on;
 * leader-line labels, stamps, speech/thought bubbles and self-drawing arrows.
 * Everything renders inside one <svg> "stage" so it scales cleanly.
 */
import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import type {KitTheme} from './theme';

// ------------------------------------------------------------------ types
export type PoseName =
  | 'stand' | 'wave' | 'point' | 'think' | 'shrug' | 'cheer' | 'worried' | 'relax' | 'hold' | 'walk' | 'present' | 'thumbsup' | 'talk';
export type Mood = 'happy' | 'neutral' | 'worried' | 'surprised' | 'calm';
export type PropName =
  | 'house' | 'bank' | 'phone' | 'laptop' | 'cloud' | 'doc' | 'calendar' | 'coin' | 'coins' | 'piggy' | 'wallet' | 'umbrella' | 'gear'
  | 'dial' | 'film' | 'clapper' | 'magnifier' | 'lock' | 'key' | 'chartUp' | 'pencil' | 'storyboard' | 'conveyor' | 'bulb' | 'music'
  | 'question' | 'cross' | 'check' | 'rain' | 'server' | 'list' | 'bill' | 'sofa';

export type DoodleItem =
  | {type: 'figure'; x: number; y: number; scale?: number; poses?: {pose: PoseName; at: number}[]; mood?: Mood; moods?: {mood: Mood; at: number}[];
      hold?: PropName; label?: string; flip?: boolean; walkTo?: number; at?: number}
  | {type: 'prop'; name: PropName; x: number; y: number; scale?: number; label?: string; labelSide?: 'left' | 'right' | 'top' | 'bottom';
      accent?: boolean; motion?: 'float' | 'spin' | 'shake' | 'bounce' | 'drop' | 'pulse'; value?: [number, number]; text?: string; at?: number}
  | {type: 'stamp'; text: string; x: number; y: number; rotate?: number; at?: number; size?: number}
  | {type: 'arrow'; from: [number, number]; to: [number, number]; bend?: number; label?: string; at?: number; dot?: boolean; dashed?: boolean}
  | {type: 'text'; text: string; x: number; y: number; size?: number; accent?: boolean; serif?: boolean; at?: number; anchor?: 'start' | 'middle' | 'end'}
  | {type: 'bubble'; text: string; x: number; y: number; tail?: 'left' | 'right' | 'down'; think?: boolean; at?: number; width?: number; size?: number}
  | {type: 'count'; to: number; prefix?: string; suffix?: string; decimals?: number; x: number; y: number; size?: number; at?: number; accent?: boolean};

export type DoodleSpec = {title: string; items: DoodleItem[]; note?: string};

export const STAGE = {w: 952, h: 820};

// ------------------------------------------------------------------ helpers
const useBeat = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return {frame, fps};
};
const ease = (frame: number, start: number, dur: number) =>
  interpolate(frame, [start, start + dur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: (t) => 1 - Math.pow(1 - t, 3)});

/** A path that draws itself on (stroke-dashoffset), then stays. */
const DrawPath: React.FC<{d: string; p: number; color: string; width?: number; fill?: string; dash?: string; cap?: 'round' | 'butt'}> = ({d, p, color, width = 4, fill = 'none', dash, cap = 'round'}) =>
  dash ? (
    <path d={d} fill={fill} stroke={color} strokeWidth={width} strokeLinecap={cap} strokeLinejoin="round" strokeDasharray={dash} opacity={Math.min(1, p * 2)} />
  ) : (
    <path d={d} fill={fill} stroke={color} strokeWidth={width} strokeLinecap={cap} strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p}
      style={{fillOpacity: fill === 'none' ? undefined : Math.max(0, p * 2 - 1)}} />
  );

// ------------------------------------------------------------------ stick figure
type Limb = [number, number]; // upper, lower angle (deg). 0 = straight down, 90 = screen right, 180 = up, -90 = screen left
type Pose = {la: Limb; ra: Limb; ll: Limb; rl: Limb; lean: number; tilt: number};

const POSES: Record<PoseName, Pose> = {
  stand: {la: [-12, -6], ra: [12, 6], ll: [-7, -2], rl: [7, 2], lean: 0, tilt: 0},
  wave: {la: [-12, -6], ra: [140, 175], ll: [-7, -2], rl: [7, 2], lean: -3, tilt: 5},
  point: {la: [-12, -6], ra: [92, 92], ll: [-8, -2], rl: [9, 3], lean: 3, tilt: 0},
  think: {la: [-25, 110], ra: [20, -160], ll: [-6, -2], rl: [6, 2], lean: 0, tilt: -8},
  shrug: {la: [-55, -150], ra: [55, 150], ll: [-8, -2], rl: [8, 2], lean: 0, tilt: 10},
  cheer: {la: [-150, -170], ra: [150, 170], ll: [-14, -4], rl: [14, 4], lean: 0, tilt: 0},
  worried: {la: [-140, 60], ra: [140, -60], ll: [-6, 4], rl: [6, -4], lean: 0, tilt: 0},
  relax: {la: [-150, 70], ra: [150, -70], ll: [-10, -2], rl: [25, -60], lean: -4, tilt: -6},
  hold: {la: [-15, 120], ra: [15, -120], ll: [-7, -2], rl: [7, 2], lean: 0, tilt: 6},
  walk: {la: [-20, -10], ra: [20, 10], ll: [-20, -5], rl: [20, 5], lean: 4, tilt: 0},
  present: {la: [-12, -6], ra: [70, 120], ll: [-8, -2], rl: [8, 2], lean: 2, tilt: -4},
  thumbsup: {la: [-12, -6], ra: [40, 170], ll: [-7, -2], rl: [7, 2], lean: 0, tilt: 6},
  talk: {la: [-30, 60], ra: [35, -70], ll: [-7, -2], rl: [7, 2], lean: 2, tilt: 4},
};

const lerpPose = (a: Pose, b: Pose, t: number): Pose => {
  const l = (x: number, y: number) => x + (y - x) * t;
  const ll = (x: Limb, y: Limb): Limb => [l(x[0], y[0]), l(x[1], y[1])];
  return {la: ll(a.la, b.la), ra: ll(a.ra, b.ra), ll: ll(a.ll, b.ll), rl: ll(a.rl, b.rl), lean: l(a.lean, b.lean), tilt: l(a.tilt, b.tilt)};
};
const vec = (deg: number, len: number) => [Math.sin((deg * Math.PI) / 180) * len, Math.cos((deg * Math.PI) / 180) * len];

export const StickFigure: React.FC<{
  t: KitTheme; x: number; y: number; scale?: number; poses?: {pose: PoseName; at: number}[]; mood?: Mood; moods?: {mood: Mood; at: number}[];
  hold?: PropName; flip?: boolean; start: number; fpb: number; walkTo?: number;
}> = ({t, x, y, scale = 1, poses = [{pose: 'stand', at: 0}], mood = 'neutral', moods, hold, flip, start, fpb, walkTo}) => {
  const {frame, fps} = useBeat();
  const f = frame - start;
  const ink = t.text;
  const draw = ease(f, 0, 14);
  // pose blending: spring from previous pose into each new one
  let pose = POSES[poses[0].pose];
  for (let i = 1; i < poses.length; i++) {
    const s = spring({frame: f - Math.round(poses[i].at * fpb), fps, config: {damping: 16, stiffness: 140}});
    pose = lerpPose(pose, POSES[poses[i].pose], Math.min(1, s));
  }
  const curPose = [...poses].reverse().find((p) => f >= p.at * fpb)?.pose ?? poses[0].pose;
  // idle life: breathing, sway, wave/walk cycles
  const breathe = Math.sin(f / 9) * 2;
  const wave = curPose === 'wave' ? Math.sin(f / 3.2) * 16 : 0;
  const stride = curPose === 'walk' ? Math.sin(f / 4) * 24 : 0;
  const talk = curPose === 'talk' ? Math.sin(f / 5) * 10 : 0;
  pose = {...pose, ra: [pose.ra[0] + talk * 0.4, pose.ra[1] + wave + talk], la: [pose.la[0] + stride * 0.6 - talk * 0.3, pose.la[1]], ll: [pose.ll[0] - stride, pose.ll[1] - stride * 0.3], rl: [pose.rl[0] + stride, pose.rl[1] + stride * 0.3]};
  const curMood = moods ? [...moods].reverse().find((m) => f >= m.at * fpb)?.mood ?? mood : mood;
  const px = walkTo !== undefined ? interpolate(f, [0, fpb * 2.5], [x, walkTo], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : x;

  const hip: [number, number] = [0, -84];
  const sh: [number, number] = [vec(pose.lean, 1)[0] * 58, -142 + breathe];
  const head: [number, number] = [sh[0] + Math.sin((pose.lean * Math.PI) / 180) * 30, sh[1] - 34];
  const limb = (origin: [number, number], l: Limb, a: number, b: number) => {
    const [x1, y1] = vec(l[0], a);
    const elbow: [number, number] = [origin[0] + x1, origin[1] + y1];
    const [x2, y2] = vec(l[1], b);
    const hand: [number, number] = [elbow[0] + x2, elbow[1] + y2];
    return {d: `M${origin[0]} ${origin[1]} L${elbow[0]} ${elbow[1]} L${hand[0]} ${hand[1]}`, end: hand};
  };
  const shL: [number, number] = [sh[0] - 4, sh[1] + 8];
  const shR: [number, number] = [sh[0] + 4, sh[1] + 8];
  const la = limb(shL, pose.la, 40, 38);
  const ra = limb(shR, pose.ra, 40, 38);
  const ll = limb(hip, pose.ll, 44, 42);
  const rl = limb(hip, pose.rl, 44, 42);
  // blink every ~3 s
  const blink = (f + 20) % 90 < 4;
  const eyeY = head[1] - 3;
  const faceX = head[0] + 3;
  const mouth = (() => {
    const mx = faceX, my = head[1] + 10;
    switch (curMood) {
      case 'happy': return <path d={`M${mx - 9} ${my - 2} Q${mx} ${my + 8} ${mx + 9} ${my - 2}`} stroke={ink} strokeWidth={3.2} fill="none" strokeLinecap="round" />;
      case 'calm': return <path d={`M${mx - 7} ${my} Q${mx} ${my + 4} ${mx + 7} ${my}`} stroke={ink} strokeWidth={3} fill="none" strokeLinecap="round" />;
      case 'worried': return <path d={`M${mx - 8} ${my + 4} Q${mx} ${my - 4} ${mx + 8} ${my + 4}`} stroke={ink} strokeWidth={3.2} fill="none" strokeLinecap="round" />;
      case 'surprised': return <ellipse cx={mx} cy={my + 2} rx={5} ry={7} stroke={ink} strokeWidth={3} fill="none" />;
      default: return <path d={`M${mx - 7} ${my + 1} L${mx + 7} ${my + 1}`} stroke={ink} strokeWidth={3} strokeLinecap="round" />;
    }
  })();
  const brows = curMood === 'worried' ? (
    <g stroke={ink} strokeWidth={2.6} strokeLinecap="round">
      <path d={`M${faceX - 13} ${eyeY - 9} L${faceX - 5} ${eyeY - 12}`} />
      <path d={`M${faceX + 13} ${eyeY - 9} L${faceX + 5} ${eyeY - 12}`} />
    </g>
  ) : curMood === 'surprised' ? (
    <g stroke={ink} strokeWidth={2.6} strokeLinecap="round">
      <path d={`M${faceX - 13} ${eyeY - 13} L${faceX - 5} ${eyeY - 14}`} />
      <path d={`M${faceX + 13} ${eyeY - 13} L${faceX + 5} ${eyeY - 14}`} />
    </g>
  ) : null;
  const pop = spring({frame: f, fps, config: {damping: 14, stiffness: 180}});
  return (
    <g transform={`translate(${px} ${y}) scale(${(flip ? -1 : 1) * scale * (0.85 + 0.15 * pop)} ${scale * (0.85 + 0.15 * pop)})`} opacity={Math.min(1, f / 4)}>
      <ellipse cx={0} cy={4} rx={40} ry={7} fill={ink} opacity={0.08} />
      <g fill="none" stroke={ink} strokeWidth={5.5} strokeLinecap="round" strokeLinejoin="round">
        <DrawPath d={`M${hip[0]} ${hip[1]} L${sh[0]} ${sh[1]}`} p={draw} color={ink} width={5.5} />
        <DrawPath d={ll.d} p={draw} color={ink} width={5.5} />
        <DrawPath d={rl.d} p={draw} color={ink} width={5.5} />
        <DrawPath d={la.d} p={draw} color={ink} width={5.5} />
        <DrawPath d={ra.d} p={draw} color={ink} width={5.5} />
      </g>
      <g transform={`rotate(${pose.tilt} ${head[0]} ${head[1] + 20})`}>
        <circle cx={head[0]} cy={head[1]} r={26} fill={t.bg} stroke={ink} strokeWidth={5} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - draw} />
        {draw > 0.8 ? (
          <g opacity={ease(f, 10, 6)}>
            {blink ? (
              <g stroke={ink} strokeWidth={2.6} strokeLinecap="round"><path d={`M${faceX - 11} ${eyeY} h6`} /><path d={`M${faceX + 5} ${eyeY} h6`} /></g>
            ) : (
              <g fill={ink}><circle cx={faceX - 8} cy={eyeY} r={3.4} /><circle cx={faceX + 8} cy={eyeY} r={3.4} /></g>
            )}
            {brows}
            {mouth}
          </g>
        ) : null}
      </g>
      {hold && draw > 0.6 ? (
        <g transform={`translate(${ra.end[0]} ${ra.end[1]}) scale(0.42) translate(-50 -60)`}>
          <PropArt t={t} name={hold} p={ease(f, 8, 12)} frame={f} />
        </g>
      ) : null}
    </g>
  );
};

// ------------------------------------------------------------------ props (100x100 boxes)
const PROP_PATHS: Partial<Record<PropName, string[]>> = {
  house: ['M10 48 L50 14 L90 48', 'M20 40 V90 H80 V40', 'M42 90 V64 H58 V90', 'M64 28 V16 H74 V36'],
  bank: ['M8 34 L50 10 L92 34 Z', 'M14 90 H86', 'M10 98 H90', 'M22 40 V84', 'M40 40 V84', 'M60 40 V84', 'M78 40 V84', 'M16 38 H84'],
  phone: ['M30 6 H70 Q78 6 78 14 V86 Q78 94 70 94 H30 Q22 94 22 86 V14 Q22 6 30 6 Z', 'M42 13 H58', 'M45 87 H55'],
  laptop: ['M20 22 H80 V68 H20 Z', 'M8 78 H92 L86 86 H14 Z'],
  cloud: ['M26 74 Q8 74 10 58 Q12 44 28 46 Q30 26 50 26 Q68 26 72 44 Q90 42 90 60 Q90 74 74 74 Z'],
  doc: ['M24 8 H62 L78 24 V92 H24 Z', 'M62 8 V24 H78', 'M34 40 H68', 'M34 52 H68', 'M34 64 H60', 'M34 76 H52'],
  calendar: ['M14 20 H86 V90 H14 Z', 'M14 38 H86', 'M32 10 V28', 'M68 10 V28'],
  coin: ['M50 14 A36 36 0 1 1 49.9 14 Z', 'M50 26 A24 24 0 1 1 49.9 26 Z'],
  coins: ['M20 82 H64', 'M20 82 V72 H64 V82', 'M24 72 V62 H68 V72', 'M18 62 V52 H62 V62', 'M70 56 A16 16 0 1 1 69.9 56 Z'],
  piggy: ['M22 50 Q22 28 50 28 Q80 28 82 50 Q84 70 66 76 V88 H58 V80 H42 V88 H34 V76 Q20 70 22 50 Z', 'M82 48 H92 V58 H82', 'M44 22 H58', 'M34 30 L30 20 L42 26', 'M66 46 h0.1'],
  wallet: ['M12 30 H80 V86 H12 Z', 'M12 30 L60 14 L68 30', 'M80 48 H92 V68 H80', 'M84 58 h0.1'],
  umbrella: ['M10 50 Q10 14 50 14 Q90 14 90 50 Q80 42 70 50 Q60 42 50 50 Q40 42 30 50 Q20 42 10 50 Z', 'M50 50 V84 Q50 94 40 92', 'M50 8 V14'],
  gear: ['M50 22 L56 10 L64 14 L62 26 L72 34 L84 30 L88 38 L78 46 L80 56 L92 62 L88 70 L76 68 L68 78 L72 90 L64 94 L58 82 L46 84 L40 96 L32 92 L34 80 L24 72 L12 76 L8 68 L20 60 L18 50 L6 44 L10 36 L22 38 L30 28 L26 16 L34 12 L42 24 Z', 'M50 40 A12 12 0 1 1 49.9 40 Z'],
  dial: ['M10 70 A40 40 0 0 1 90 70', 'M50 70 h0.1', 'M16 54 L22 57', 'M30 38 L34 43', 'M50 30 V37', 'M70 38 L66 43', 'M84 54 L78 57'],
  film: ['M8 24 H92 V76 H8 Z', 'M8 34 H92', 'M8 66 H92', 'M30 34 V66', 'M52 34 V66', 'M74 34 V66', 'M16 26 v4', 'M28 26 v4', 'M40 26 v4', 'M52 26 v4', 'M64 26 v4', 'M76 26 v4', 'M88 26 v4'],
  clapper: ['M12 40 H88 V88 H12 Z', 'M12 40 L84 18 L88 30 L16 52', 'M28 35 L36 46', 'M48 29 L56 40', 'M68 23 L76 34'],
  magnifier: ['M42 14 A26 26 0 1 1 41.9 14 Z', 'M60 60 L86 86'],
  lock: ['M24 46 H76 V90 H24 Z', 'M34 46 V32 Q34 14 50 14 Q66 14 66 32 V46', 'M50 62 V74'],
  key: ['M28 50 A16 16 0 1 1 27.9 50 Z', 'M44 50 H90', 'M80 50 V62', 'M70 50 V58'],
  chartUp: ['M12 88 H90', 'M12 88 V14', 'M18 76 L38 58 L54 66 L84 30', 'M70 30 H84 V44'],
  pencil: ['M20 80 L70 30 L80 40 L30 90 L16 94 Z', 'M64 36 L74 46'],
  storyboard: ['M8 14 H92 V86 H8 Z', 'M14 20 H38 V44 H14 Z', 'M44 20 H68 V44 H44 Z', 'M14 56 H38 V80 H14 Z', 'M44 56 H68 V80 H44 Z', 'M74 20 H86 V44 H74 Z', 'M74 56 H86 V80 H74 Z'],
  bulb: ['M50 10 Q78 10 78 40 Q78 56 64 66 V76 H36 V66 Q22 56 22 40 Q22 10 50 10 Z', 'M38 84 H62', 'M42 92 H58'],
  music: ['M36 78 A10 10 0 1 1 35.9 78 Z', 'M46 78 V20 L80 12 V70', 'M70 70 A10 10 0 1 1 69.9 70 Z', 'M46 34 L80 26'],
  question: ['M32 34 Q32 12 52 12 Q72 12 72 32 Q72 46 54 52 V64', 'M54 82 v1'],
  cross: ['M20 20 L80 80', 'M80 20 L20 80'],
  check: ['M16 52 L40 76 L86 24'],
  server: ['M18 12 H82 V40 H18 Z', 'M18 46 H82 V74 H18 Z', 'M30 26 h0.1', 'M30 60 h0.1', 'M50 74 V90', 'M30 90 H70'],
  list: ['M20 10 H80 V92 H20 Z', 'M30 28 L34 32 L42 22', 'M50 28 H72', 'M30 50 L34 54 L42 44', 'M50 50 H72', 'M30 72 L34 76 L42 66', 'M50 72 H72'],
  bill: ['M22 8 H78 V92 L70 86 L62 92 L54 86 L46 92 L38 86 L30 92 L22 86 Z', 'M32 26 H68', 'M32 40 H58'],
  sofa: ['M10 52 H90 V80 H10 Z', 'M18 52 V34 Q18 26 26 26 H74 Q82 26 82 34 V52', 'M14 80 V90', 'M86 80 V90'],
};

/** Draw one prop (100x100 box). Some props animate (dial needle, gear spin, rain, conveyor). */
export const PropArt: React.FC<{t: KitTheme; name: PropName; p: number; frame: number; accent?: boolean; value?: [number, number]; text?: string; fpb?: number}> = ({
  t, name, p, frame, accent, value, text,
}) => {
  const ink = t.text;
  const col = accent ? t.accent : ink;
  const paths = PROP_PATHS[name] ?? [];
  const fillFor = (i: number) => {
    if (name === 'coin' && i === 0) return `${t.pop}55`;
    if (name === 'piggy' && i === 0) return `${t.accent}22`;
    if ((name === 'house' || name === 'bank') && i === 1) return `${t.accent}14`;
    if (name === 'cloud') return `${t.accent}12`;
    if (name === 'umbrella' && i === 0) return `${t.accent}30`;
    if (name === 'phone' && i === 0) return '#FFFFFF';
    if (name === 'doc' && i === 0) return '#FFFFFF';
    if (name === 'bill' && i === 0) return '#FFFFFF';
    return 'none';
  };
  const base = paths.map((d, i) => (
    <DrawPath key={i} d={d} p={Math.min(1, Math.max(0, p * 1.4 - i * 0.08))} color={col} width={4.2} fill={fillFor(i)} />
  ));
  let extra: React.ReactNode = null;
  if (name === 'dial') {
    const [a, b] = value ?? [0.3, 0.6];
    const v = interpolate(frame, [12, 40], [a, b], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: (x) => 1 - Math.pow(1 - x, 3)});
    const ang = -90 + v * 180;
    const [nx, ny] = [50 + Math.sin((ang * Math.PI) / 180) * 32, 70 - Math.cos((ang * Math.PI) / 180) * 32];
    extra = (
      <g opacity={p}>
        <path d={`M50 70 L${nx} ${ny}`} stroke={t.accent} strokeWidth={5} strokeLinecap="round" />
        <circle cx={50} cy={70} r={5} fill={t.accent} />
        {text ? <text x={50} y={94} textAnchor="middle" fontFamily={t.display} fontWeight={800} fontSize={16} fill={t.accent}>{text}</text> : null}
      </g>
    );
  }
  if (name === 'gear') {
    return <g transform={`rotate(${frame * 2} 50 50)`}>{base}</g>;
  }
  if (name === 'rain') {
    extra = (
      <g opacity={Math.min(1, p * 2)}>
        {new Array(9).fill(0).map((_, i) => {
          const x = 8 + (i % 5) * 21 + (i > 4 ? 10 : 0);
          const y = ((frame * 2.4 + i * 37) % 100) + 10;
          const fade = Math.min(1, (y - 10) / 20, (110 - y) / 20);
          return <text key={i} x={x} y={y} fontFamily={t.display} fontWeight={800} fontSize={20} fill={t.accent} opacity={0.75 * fade}>%</text>;
        })}
      </g>
    );
  }
  if (name === 'conveyor') {
    const off = (frame * 1.2) % 20;
    extra = (
      <g opacity={Math.min(1, p * 2)}>
        <rect x={2} y={56} width={96} height={20} rx={10} fill="none" stroke={ink} strokeWidth={4} />
        {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={12 + i * 19} cy={66} r={5} fill="none" stroke={ink} strokeWidth={3} transform={`rotate(${frame * 6} ${12 + i * 19} 66)`} />)}
        {[0, 1, 2].map((i) => {
          const x = ((i * 34 + frame * 1.2) % 110) - 12;
          return <rect key={`b${i}`} x={x} y={36 + 0 * off} width={20} height={18} rx={3} fill={i % 2 ? `${t.accent}33` : '#FFFFFF'} stroke={i % 2 ? t.accent : ink} strokeWidth={3} />;
        })}
      </g>
    );
  }
  if ((name === 'phone' || name === 'laptop' || name === 'bill' || name === 'doc') && text) {
    const cy = name === 'laptop' ? 48 : name === 'phone' ? 52 : 62;
    const room = name === 'laptop' ? 54 : name === 'phone' ? 48 : 46; // inner width of the screen / paper
    const fs = Math.min(name === 'laptop' ? 14 : 16, room / (text.length * 0.62));
    extra = <text x={50} y={cy} textAnchor="middle" fontFamily={t.display} fontWeight={800} fontSize={fs} fill={t.accent} opacity={ease(frame, 14, 8)}>{text}</text>;
  }
  if (name === 'calendar' && text) {
    extra = <text x={50} y={72} textAnchor="middle" fontFamily={t.display} fontWeight={800} fontSize={Math.min(22, 64 / (text.length * 0.62))} fill={t.accent} opacity={ease(frame, 14, 8)}>{text}</text>;
  }
  if (name === 'coin') {
    extra = <text x={50} y={58} textAnchor="middle" fontFamily={t.display} fontWeight={800} fontSize={22} fill={ink} opacity={ease(frame, 10, 8)}>{text ?? 'RM'}</text>;
  }
  return <g>{base}{extra}</g>;
};

// ------------------------------------------------------------------ annotations
const Label: React.FC<{t: KitTheme; text: string; x: number; y: number; side: 'left' | 'right' | 'top' | 'bottom'; p: number}> = ({t, text, x, y, side, p}) => {
  const len = 46;
  const [dx, dy] = side === 'left' ? [-len, -len * 0.5] : side === 'right' ? [len, -len * 0.5] : side === 'top' ? [len * 0.4, -len] : [len * 0.4, len];
  const w = text.length * 15 + 26;
  const lx = x + dx + (side === 'left' ? -w : 0);
  const ly = y + dy - 20;
  return (
    <g opacity={Math.min(1, p * 1.5)}>
      <path d={`M${x} ${y} L${x + dx} ${y + dy}`} stroke={t.secondary} strokeWidth={2.5} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - Math.min(1, p * 2)} />
      <circle cx={x} cy={y} r={4.5} fill={t.accent} />
      <rect x={lx} y={ly} width={w} height={40} rx={10} fill="#FFFFFF" stroke="#E4E4E7" strokeWidth={1.5} opacity={Math.max(0, p * 2 - 1)} />
      <text x={lx + w / 2} y={ly + 27} textAnchor="middle" fontFamily={t.body} fontWeight={700} fontSize={24} fill={t.text} opacity={Math.max(0, p * 2 - 1)}>{text}</text>
    </g>
  );
};

const Stamp: React.FC<{t: KitTheme; text: string; x: number; y: number; rotate: number; size: number; p: number}> = ({t, text, x, y, rotate, size, p}) => {
  const w = text.length * size * 0.68 + size * 1.2;
  const h = size * 1.7;
  const s = 1.6 - 0.6 * p;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${s})`} opacity={Math.min(1, p * 2)}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={8} fill={`${t.accent}12`} stroke={t.accent} strokeWidth={4.5} />
      <text x={0} y={size * 0.36} textAnchor="middle" fontFamily={t.mono} fontWeight={800} fontSize={size} letterSpacing={3} fill={t.accent}>{text.toUpperCase()}</text>
    </g>
  );
};

const Bubble: React.FC<{t: KitTheme; text: string; x: number; y: number; tail: 'left' | 'right' | 'down'; think?: boolean; p: number; width: number; size: number}> = ({t, text, x, y, tail, think, p, width, size}) => {
  // wrap text into lines that fit the bubble
  const words = text.split(' ');
  const maxChars = Math.floor(width / (size * 0.52));
  const lines: string[] = [];
  words.forEach((w) => {
    const last = lines[lines.length - 1];
    if (last && (last + ' ' + w).length <= maxChars) lines[lines.length - 1] = last + ' ' + w;
    else lines.push(w);
  });
  const h = lines.length * size * 1.25 + size * 1.1;
  const s = 0.6 + 0.4 * p;
  // tail: two points on the bubble's bottom edge and a tip below it
  const [ax, bx, tipx] = tail === 'down' ? [-14, 14, 0] : tail === 'left' ? [-width / 2 + 30, -width / 2 + 56, -width / 2 + 8] : [width / 2 - 56, width / 2 - 30, width / 2 - 8];
  const tailPath = `M${ax} ${h / 2} L${tipx} ${h / 2 + 26} L${bx} ${h / 2}`;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={Math.min(1, p * 2)}>
      <rect x={-width / 2} y={-h / 2} width={width} height={h} rx={think ? h / 2.2 : 22} fill="#FFFFFF" stroke={t.text} strokeWidth={3} />
      {think ? (
        <g fill="#FFFFFF" stroke={t.text} strokeWidth={3}>
          <circle cx={tail === 'right' ? width / 2 - 20 : tail === 'left' ? -width / 2 + 20 : 0} cy={h / 2 + 18} r={9} />
          <circle cx={tail === 'right' ? width / 2 - 6 : tail === 'left' ? -width / 2 + 6 : 6} cy={h / 2 + 36} r={5} />
        </g>
      ) : (
        <>
          <path d={tailPath} fill="#FFFFFF" stroke={t.text} strokeWidth={3} strokeLinejoin="round" />
          <path d={`M${ax + 2} ${h / 2} L${bx - 2} ${h / 2}`} stroke="#FFFFFF" strokeWidth={5} />
        </>
      )}
      {lines.map((l, i) => (
        <text key={i} x={0} y={-h / 2 + size * 1.25 * (i + 1) + size * 0.2} textAnchor="middle" fontFamily={t.body} fontWeight={700} fontSize={size} fill={t.text}>{l}</text>
      ))}
    </g>
  );
};

const Arrow: React.FC<{t: KitTheme; from: [number, number]; to: [number, number]; bend: number; p: number; frame: number; label?: string; dot?: boolean; dashed?: boolean}> = ({t, from, to, bend, p, frame, label, dot, dashed}) => {
  const mx = (from[0] + to[0]) / 2;
  const my = (from[1] + to[1]) / 2;
  const nx = -(to[1] - from[1]);
  const ny = to[0] - from[0];
  const nl = Math.hypot(nx, ny) || 1;
  const cx = mx + (nx / nl) * bend;
  const cy = my + (ny / nl) * bend;
  const d = `M${from[0]} ${from[1]} Q${cx} ${cy} ${to[0]} ${to[1]}`;
  const ang = Math.atan2(to[1] - cy, to[0] - cx);
  const head = (s: number) => `M${to[0] - Math.cos(ang - 0.5) * s} ${to[1] - Math.sin(ang - 0.5) * s} L${to[0]} ${to[1]} L${to[0] - Math.cos(ang + 0.5) * s} ${to[1] - Math.sin(ang + 0.5) * s}`;
  // travelling dot along the quadratic curve
  const k = ((frame % 40) / 40);
  const bx = (1 - k) * (1 - k) * from[0] + 2 * (1 - k) * k * cx + k * k * to[0];
  const by = (1 - k) * (1 - k) * from[1] + 2 * (1 - k) * k * cy + k * k * to[1];
  return (
    <g>
      {dashed ? (
        <path d={d} fill="none" stroke={t.secondary} strokeWidth={3.5} strokeDasharray="10 10" strokeDashoffset={-frame * 1.5} opacity={Math.min(1, p * 2)} strokeLinecap="round" />
      ) : (
        <DrawPath d={d} p={p} color={t.secondary} width={4} />
      )}
      {p > 0.95 ? <path d={head(18)} fill="none" stroke={t.secondary} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" /> : null}
      {dot && p > 0.95 ? <circle cx={bx} cy={by} r={8} fill={t.accent} /> : null}
      {label ? <text x={cx} y={cy - 14} textAnchor="middle" fontFamily={t.mono} fontWeight={700} fontSize={22} fill={t.accent} opacity={Math.max(0, p * 2 - 1)}>{label}</text> : null}
    </g>
  );
};

// ------------------------------------------------------------------ stage
const MOTION = (motion: string | undefined, f: number) => {
  switch (motion) {
    case 'float': return `translate(0 ${Math.sin(f / 12) * 8})`;
    case 'bounce': return `translate(0 ${-Math.abs(Math.sin(f / 6)) * 14})`;
    case 'shake': return `rotate(${Math.sin(f / 1.6) * (f < 40 ? 6 : 1.5)} 50 50)`;
    case 'pulse': return `scale(${1 + Math.sin(f / 6) * 0.04})`;
    case 'drop': return `translate(0 ${interpolate(f, [0, 14], [-120, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: (x) => 1 - Math.pow(1 - x, 2)})})`;
    default: return '';
  }
};

/**
 * Render a doodle scene. Items appear in order (each `at` beats after the scene starts,
 * default 0.25 + 0.3 × index). The whole stage drifts slightly, like a slow camera move.
 */
export const DoodleStage: React.FC<{t: KitTheme; spec: DoodleSpec; fpb: number; width?: number; height?: number; viewH?: number}> = ({t, spec, fpb, width = STAGE.w, height = STAGE.h, viewH = STAGE.h}) => {
  const {frame, fps} = useBeat();
  const cam = interpolate(frame, [0, fpb * 8], [1.16, 1.1], {extrapolateRight: 'clamp'});
  return (
    <svg width={width} height={height} viewBox={`0 0 ${STAGE.w} ${viewH}`} style={{overflow: 'visible'}}>
      <g transform={`translate(${STAGE.w / 2} ${viewH / 2}) scale(${cam}) translate(${-STAGE.w / 2} ${-viewH / 2})`}>
        {spec.items.map((it, i) => {
          const start = Math.round((it.at ?? 0.25 + i * 0.3) * fpb);
          const f = frame - start;
          if (f < 0) return null;
          const p = ease(f, 0, 16);
          switch (it.type) {
            case 'figure':
              return <StickFigure key={i} t={t} x={it.x} y={it.y} scale={it.scale ?? 1.6} poses={it.poses} mood={it.mood} moods={it.moods} hold={it.hold} flip={it.flip} start={start} fpb={fpb} walkTo={it.walkTo} />;
            case 'prop': {
              const sc = it.scale ?? 1.6;
              const pop = spring({frame: f, fps, config: {damping: 13, stiffness: 170}});
              return (
                <g key={i}>
                  <g transform={`translate(${it.x} ${it.y}) scale(${sc * (0.8 + 0.2 * pop)}) translate(-50 -50)`}>
                    <g transform={MOTION(it.motion, f)}>
                      <PropArt t={t} name={it.name} p={p} frame={f} accent={it.accent} value={it.value} text={it.text} fpb={fpb} />
                    </g>
                  </g>
                  {it.label ? <Label t={t} text={it.label} x={it.x + (it.labelSide === 'left' ? -42 : it.labelSide === 'right' ? 42 : 0) * sc}
                    y={it.y + (it.labelSide === 'bottom' ? 42 : it.labelSide === 'top' ? -42 : -10) * sc} side={it.labelSide ?? 'right'} p={ease(f, 10, 14)} /> : null}
                </g>
              );
            }
            case 'stamp':
              return <Stamp key={i} t={t} text={it.text} x={it.x} y={it.y} rotate={it.rotate ?? -8} size={it.size ?? 34} p={spring({frame: f, fps, config: {damping: 11, stiffness: 220}})} />;
            case 'arrow':
              return <Arrow key={i} t={t} from={it.from} to={it.to} bend={it.bend ?? 40} p={p} frame={f} label={it.label} dot={it.dot} dashed={it.dashed} />;
            case 'text':
              return (
                <text key={i} x={it.x} y={it.y + (1 - p) * 20} textAnchor={it.anchor ?? 'middle'} opacity={p} fontFamily={it.serif ? t.serif : t.display} fontStyle={it.serif ? 'italic' : 'normal'}
                  fontWeight={it.serif ? 500 : 800} fontSize={it.size ?? 54} fill={it.accent ? t.accent : t.text}>{it.text}</text>
              );
            case 'bubble':
              return <Bubble key={i} t={t} text={it.text} x={it.x} y={it.y} tail={it.tail ?? 'down'} think={it.think} p={spring({frame: f, fps, config: {damping: 14, stiffness: 200}})} width={it.width ?? 360} size={it.size ?? 30} />;
            case 'count': {
              const v = (it.to * ease(f, 0, Math.round(fpb * 1.2)));
              const str = v.toLocaleString('en-US', {minimumFractionDigits: it.decimals ?? 0, maximumFractionDigits: it.decimals ?? 0});
              return <text key={i} x={it.x} y={it.y} textAnchor="middle" opacity={Math.min(1, p * 2)} fontFamily={t.display} fontWeight={800} fontSize={it.size ?? 80} fill={it.accent === false ? t.text : t.accent}>{`${it.prefix ?? ''}${str}${it.suffix ?? ''}`}</text>;
            }
            default:
              return null;
          }
        })}
      </g>
    </svg>
  );
};
