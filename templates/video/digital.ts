import type {VideoTemplateDef} from '../../src/engine/types';

/**
 * Theme B (digital) video templates. Each has its own layout, scene order, background,
 * accent variant and transition set (6 transitions, each used at most twice).
 * Every template includes: hook in the first second, 2+ data visuals, a flow diagram,
 * a UI mockup (phone chat or terminal), kinetic text, step counter scenes, a before/after
 * comparison, and a takeaway. Scene lengths are in beats of the chosen track.
 */
export const DIGITAL_VIDEO_TEMPLATES: VideoTemplateDef[] = [
  {
    id: 'dv1-agent-chat', theme: 'digital', name: 'Agent Chat', layout: 'left', background: 'dots', accentVariant: 0, floatSeed: 'dv1',
    transitions: ['slide', 'wipe', 'zoom', 'glitch', 'push', 'mask-iris'],
    scenes: [
      {kind: 'hook', beats: 4}, {kind: 'chat', beats: 5}, {kind: 'step', beats: 3, step: 0}, {kind: 'step', beats: 3, step: 1},
      {kind: 'flow', beats: 4}, {kind: 'step', beats: 3, step: 2}, {kind: 'bars', beats: 4}, {kind: 'compare', beats: 4}, {kind: 'takeaway', beats: 4},
    ],
  },
  {
    id: 'dv2-terminal-run', theme: 'digital', name: 'Terminal Run', layout: 'card', background: 'grid', accentVariant: 1, floatSeed: 'dv2',
    transitions: ['glitch', 'clock-wipe', 'slide-up', 'wipe-diagonal', 'flip', 'fade'],
    scenes: [
      {kind: 'hook', beats: 4}, {kind: 'terminal', beats: 5}, {kind: 'flow', beats: 4}, {kind: 'step', beats: 3, step: 0}, {kind: 'step', beats: 3, step: 1},
      {kind: 'step', beats: 3, step: 2}, {kind: 'donut', beats: 4, optional: true}, {kind: 'compare', beats: 4}, {kind: 'bars', beats: 4}, {kind: 'takeaway', beats: 4},
    ],
  },
  {
    id: 'dv3-phone-tutorial', theme: 'digital', name: 'Phone Tutorial', layout: 'center', background: 'particles', accentVariant: 0, floatSeed: 'dv3',
    transitions: ['push', 'mask-iris', 'cube', 'zoom', 'wipe', 'slide-up'],
    scenes: [
      {kind: 'hook', beats: 4}, {kind: 'step', beats: 3, step: 0}, {kind: 'chat', beats: 5}, {kind: 'step', beats: 3, step: 1}, {kind: 'step', beats: 3, step: 2},
      {kind: 'compare', beats: 4}, {kind: 'flow', beats: 4}, {kind: 'line', beats: 4, optional: true}, {kind: 'takeaway', beats: 4},
    ],
  },
  {
    id: 'dv4-before-after', theme: 'digital', name: 'Before / After', layout: 'band', background: 'blobs', accentVariant: 1, floatSeed: 'dv4',
    transitions: ['wipe-diagonal', 'zoom', 'clock-wipe', 'slide', 'glitch', 'cube'],
    scenes: [
      {kind: 'hook', beats: 4}, {kind: 'compare', beats: 4}, {kind: 'step', beats: 3, step: 0}, {kind: 'terminal', beats: 5}, {kind: 'step', beats: 3, step: 1},
      {kind: 'step', beats: 3, step: 2}, {kind: 'bars', beats: 4}, {kind: 'flow', beats: 4}, {kind: 'counters', beats: 3, optional: true}, {kind: 'takeaway', beats: 4},
    ],
  },
  {
    id: 'dv5-tool-stack', theme: 'digital', name: 'Tool Stack', layout: 'bold', background: 'dots', accentVariant: 1, floatSeed: 'dv5',
    transitions: ['flip', 'slide-up', 'mask-iris', 'wipe', 'fade', 'push'],
    scenes: [
      {kind: 'hook', beats: 4}, {kind: 'flow', beats: 4}, {kind: 'step', beats: 3, step: 0}, {kind: 'chat', beats: 5}, {kind: 'step', beats: 3, step: 1},
      {kind: 'bars', beats: 4}, {kind: 'step', beats: 3, step: 2}, {kind: 'donut', beats: 4, optional: true}, {kind: 'compare', beats: 4}, {kind: 'checklist', beats: 4, optional: true}, {kind: 'takeaway', beats: 4},
    ],
  },
  {
    id: 'dv6-dashboard', theme: 'digital', name: 'Dashboard', layout: 'split', background: 'grid', accentVariant: 0, floatSeed: 'dv6',
    transitions: ['cube', 'glitch', 'fade', 'clock-wipe', 'slide', 'wipe-diagonal'],
    scenes: [
      {kind: 'hook', beats: 4}, {kind: 'counters', beats: 3, optional: true}, {kind: 'terminal', beats: 5}, {kind: 'step', beats: 3, step: 0}, {kind: 'step', beats: 3, step: 1},
      {kind: 'line', beats: 4, optional: true}, {kind: 'step', beats: 3, step: 2}, {kind: 'flow', beats: 4}, {kind: 'compare', beats: 4}, {kind: 'bars', beats: 4}, {kind: 'takeaway', beats: 4},
    ],
  },
  {
    // Long-form how-to (30-60 s): 15 scenes, one visual beat every ~2 s. Use without `fit`.
    id: 'dv7-phone-walkthrough', theme: 'digital', name: 'Phone Walkthrough (long)', layout: 'left', background: 'dots', accentVariant: 1, floatSeed: 'dv7',
    transitions: ['slide', 'glitch', 'mask-iris', 'push', 'clock-wipe', 'zoom', 'flip', 'wipe-diagonal'],
    scenes: [
      {kind: 'hook', beats: 5}, {kind: 'app', beats: 5}, {kind: 'step', beats: 5, step: 0}, {kind: 'step', beats: 5, step: 1},
      {kind: 'step', beats: 5, step: 2}, {kind: 'step', beats: 5, step: 3}, {kind: 'step', beats: 5, step: 4}, {kind: 'chat', beats: 8},
      {kind: 'flow', beats: 5}, {kind: 'terminal', beats: 5}, {kind: 'checklist', beats: 5}, {kind: 'compare', beats: 5},
      {kind: 'bars', beats: 5}, {kind: 'donut', beats: 5}, {kind: 'takeaway', beats: 6},
    ],
  },
  {
    // Long-form Q&A / "did you know" explainer (30-60 s), centred layout. Use without `fit`.
    id: 'dv8-qa-explainer', theme: 'digital', name: 'Q&A Explainer (long)', layout: 'center', background: 'blobs', accentVariant: 0, floatSeed: 'dv8',
    floatPreset: 'video',
    transitions: ['zoom', 'wipe', 'glitch', 'flip', 'mask-iris', 'push', 'slide-up', 'cube'],
    scenes: [
      {kind: 'hook', beats: 5}, {kind: 'statement', beats: 5, stmt: 0}, {kind: 'flow', beats: 5}, {kind: 'counters', beats: 4},
      {kind: 'statement', beats: 5, stmt: 1}, {kind: 'app', beats: 5}, {kind: 'checklist', beats: 5}, {kind: 'donut', beats: 6},
      {kind: 'chat', beats: 8}, {kind: 'compare', beats: 5}, {kind: 'terminal', beats: 6},
      {kind: 'step', beats: 4, step: 0}, {kind: 'step', beats: 4, step: 1}, {kind: 'step', beats: 4, step: 2}, {kind: 'step', beats: 4, step: 3},
      {kind: 'takeaway', beats: 5},
    ],
  },
  {
    // Long-form behind-the-scenes how-to with a real-stills gallery. Use without `fit`.
    id: 'dv9-behind-the-scenes', theme: 'digital', name: 'Behind the Scenes (long)', layout: 'card', background: 'grid', accentVariant: 1, floatSeed: 'dv9',
    floatPreset: 'video',
    transitions: ['push', 'glitch', 'clock-wipe', 'slide', 'zoom', 'flip', 'wipe'],
    scenes: [
      {kind: 'hook', beats: 5}, {kind: 'gallery', beats: 6}, {kind: 'counters', beats: 5}, {kind: 'flow', beats: 5},
      {kind: 'step', beats: 4, step: 0}, {kind: 'step', beats: 4, step: 1}, {kind: 'step', beats: 4, step: 2}, {kind: 'chat', beats: 8},
      {kind: 'step', beats: 4, step: 3}, {kind: 'terminal', beats: 6}, {kind: 'bars', beats: 5}, {kind: 'compare', beats: 5},
      {kind: 'checklist', beats: 5}, {kind: 'statement', beats: 5, stmt: 0}, {kind: 'takeaway', beats: 5},
    ],
  },
  // Editorial style (Dec 2026, from the owner's style references): one app-window card per beat,
  // italic-serif accent words, segmented progress bar, soft blur-in motion, white grid canvas.
  {
    id: 'dv10-editorial-demo', theme: 'digital', name: 'Editorial Demo (long)', layout: 'editorial', background: 'canvas', accentVariant: 1, floatSeed: 'dv10',
    floatPreset: 'video',
    transitions: ['fade', 'slide-up', 'zoom', 'push', 'mask-iris', 'wipe', 'slide', 'clock-wipe'],
    scenes: [
      {kind: 'hook', beats: 5, chapter: 'The proof'}, {kind: 'gallery', beats: 6}, {kind: 'counters', beats: 5}, {kind: 'flow', beats: 5, chapter: 'How it works'},
      {kind: 'step', beats: 4, step: 0, chapter: 'Set up'}, {kind: 'step', beats: 4, step: 1}, {kind: 'step', beats: 4, step: 2, chapter: 'Describe'}, {kind: 'chat', beats: 8},
      {kind: 'step', beats: 4, step: 3, chapter: 'Approve + render'}, {kind: 'terminal', beats: 6}, {kind: 'bars', beats: 5, chapter: 'The numbers'}, {kind: 'compare', beats: 5},
      {kind: 'checklist', beats: 5, chapter: 'Costs'}, {kind: 'statement', beats: 5, stmt: 0, chapter: 'Takeaway'}, {kind: 'takeaway', beats: 5},
    ],
  },
];
