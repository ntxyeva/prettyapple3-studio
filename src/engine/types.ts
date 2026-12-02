import type {ThemeName} from '../theme';
import type {Bar, BackgroundVariant, CaptionWord, ChatMessage, DoodleSpec, IconName, Station, TermLine, TransitionName, AccentVariant} from '../kit';

/** Everything a video can show. Templates decide which parts appear and in what order. */
export type VideoContent = {
  theme: ThemeName;
  kicker: string;
  hook: string; // kinetic markup: *highlight*, _underline_, ^accent^
  hookIcons?: IconName[];
  steps?: {title: string; detail?: string; icon?: IconName; doodle?: DoodleSpec}[]; // doodle: cartoon instead of the window card (editorial)
  stepLabel?: string; // progress label word, e.g. 'Tip' -> "Tip 2 of 4" (default 'Step')
  statements?: {title: string; big?: string; body?: string; icon?: IconName; image?: string}[]; // big-text scenes; image = path under assets/
  gallery?: {title: string; images: {src: string; label?: string}[]}; // real stills (paths under assets/), shown as fanned cards
  chat?: {title: string; app?: string; messages: ChatMessage[]};
  terminal?: {title: string; lines: TermLine[]};
  app?: {title: string; screen: string; rows: {label: string; value: string; strong?: boolean}[]; note?: string};
  flow: {title: string; nodes: {label: string; icon?: IconName}[]};
  bars: {title: string; data: Bar[]; note?: string; horizontal?: boolean};
  line?: {title: string; points: number[]; labels?: string[]; note?: string; prefix?: string; suffix?: string};
  donut?: {
    title: string;
    segments: {label: string; value: number}[];
    center: {to: number; prefix?: string; suffix?: string; decimals?: number};
    centerLabel: string;
    note?: string;
    caption?: string;
  };
  compare?: {title: string; before: {label: string; value: number; text: string}; after: {label: string; value: number; text: string}; note?: string};
  counters?: {title: string; items: {label: string; to: number; prefix?: string; suffix?: string; decimals?: number}[]; note?: string};
  route?: {title: string; lineName: string; lineColor?: string; stations: Station[]; note?: string};
  checklist?: {title: string; items: string[]};
  doodles?: (DoodleSpec & {big?: boolean})[]; // line-art cartoon scenes (stick figures, props, stamps); big = hook-size title
  takeaway: {text: string; cta: string; doodle?: DoodleSpec};
  footnote?: string; // e.g. "Figures as of November 2026. Sources: ..."
};

export type SceneKind =
  | 'hook' | 'chat' | 'terminal' | 'app' | 'step' | 'flow' | 'bars' | 'line' | 'donut' | 'compare' | 'counters' | 'route' | 'checklist' | 'takeaway' | 'statement' | 'gallery' | 'doodle';

export type Layout = 'left' | 'center' | 'split' | 'card' | 'bold' | 'band' | 'editorial';

export type SceneSpec = {
  kind: SceneKind;
  beats: number;
  step?: number;
  stmt?: number;
  doodle?: number; // index into content.doodles
  optional?: boolean;
  at?: number; // voice mode: scene start in seconds (snapped to the half-beat grid)
  override?: Partial<VideoContent>; // per-scene content (e.g. a second compare or counters scene)
  chapter?: string; // editorial style: chapter label for the top progress bar (carries over until changed)
  source?: string; // editorial style: small source line shown under this scene
};

/** Voiceover version: scenes are timed to the speaker instead of a fixed beat count. */
export type VoiceTrack = {
  file: string; // under assets/, e.g. voice/opr.wav
  duration: number; // seconds of speech
  words: CaptionWord[]; // word-level captions from Whisper (src/content/voice/*.captions.json)
  scenes: SceneSpec[]; // each with `at`
  transitions?: TransitionName[]; // used in order, so no name appears more than twice
  tail?: number; // seconds after the voice ends (default 1.2)
  musicVolume?: number; // music ducked under the voice (default 0.3)
};

export type VideoTemplateDef = {
  id: string;
  theme: ThemeName;
  name: string;
  layout: Layout;
  background: BackgroundVariant;
  accentVariant: AccentVariant;
  transitions: TransitionName[]; // used in order, each at most twice per video
  floatSeed: string;
  floatPreset?: string; // key of FLOAT_PRESETS (default: the theme's preset)
  scenes: SceneSpec[]; // 8-12 scenes
};

// ---------------- carousels ----------------
export type SlideLayout = 'hook' | 'big-number' | 'comparison' | 'step-list' | 'chart' | 'flow' | 'quote' | 'checklist' | 'donut' | 'route';

export type SlideContent =
  | {layout: 'hook'; kicker: string; title: string; sub?: string}
  | {layout: 'big-number'; title: string; value: string; caption: string}
  | {layout: 'comparison'; title: string; left: {label: string; value: string}; right: {label: string; value: string}; caption?: string}
  | {layout: 'step-list'; title: string; steps: string[]}
  | {layout: 'chart'; title: string; data: Bar[]; caption?: string}
  | {layout: 'flow'; title: string; nodes: {label: string; icon?: IconName}[]}
  | {layout: 'quote'; title: string; quote: string; caption?: string}
  | {layout: 'checklist'; title: string; items: string[]}
  | {layout: 'donut'; title: string; segments: {label: string; value: number}[]; center: string; caption?: string}
  | {layout: 'route'; title: string; lineName: string; stations: Station[]; caption?: string};

export type CarouselContent = {theme: ThemeName; slides: SlideContent[]; footnote?: string};

export type CarouselStyle = 'editorial' | 'band' | 'numbered' | 'card';

export type CarouselTemplateDef = {
  id: string;
  theme: ThemeName;
  name: string;
  style: CarouselStyle;
  background: BackgroundVariant;
  accentVariant: AccentVariant;
  floatSeed: string;
};
