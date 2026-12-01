import type {VideoTemplateDef} from '../../src/engine/types';

/**
 * Theme A (property) video templates. Each includes: hook, an animated chart, RM counters,
 * a route line drawing between MRT/LRT stations, a flow diagram, a phone app mockup,
 * kinetic text and a takeaway. Scenes are 2-3 beats (80-95 BPM tracks) so none runs
 * longer than about 2.2 seconds.
 */
export const PROPERTY_VIDEO_TEMPLATES: VideoTemplateDef[] = [
  {
    id: 'pv1-cost-breakdown', theme: 'property', name: 'Cost Breakdown', layout: 'left', background: 'blobs', accentVariant: 0, floatSeed: 'pv1',
    transitions: ['fade', 'slide', 'wipe', 'mask-iris', 'push', 'clock-wipe'],
    scenes: [
      {kind: 'hook', beats: 3}, {kind: 'counters', beats: 3}, {kind: 'donut', beats: 3}, {kind: 'app', beats: 3}, {kind: 'route', beats: 3},
      {kind: 'flow', beats: 3}, {kind: 'bars', beats: 3}, {kind: 'takeaway', beats: 3},
    ],
  },
  {
    id: 'pv2-route-first', theme: 'property', name: 'Route First', layout: 'split', background: 'grid', accentVariant: 1, floatSeed: 'pv2',
    transitions: ['wipe-diagonal', 'zoom', 'slide-up', 'fade', 'mask-iris', 'flip'],
    scenes: [
      {kind: 'hook', beats: 3}, {kind: 'route', beats: 3}, {kind: 'counters', beats: 3}, {kind: 'line', beats: 3, optional: true}, {kind: 'app', beats: 3},
      {kind: 'flow', beats: 3}, {kind: 'bars', beats: 3}, {kind: 'checklist', beats: 3, optional: true}, {kind: 'takeaway', beats: 3},
    ],
  },
  {
    id: 'pv3-yield-maths', theme: 'property', name: 'Yield Maths', layout: 'card', background: 'dots', accentVariant: 0, floatSeed: 'pv3',
    transitions: ['clock-wipe', 'push', 'zoom', 'wipe', 'slide-up', 'cube'],
    scenes: [
      {kind: 'hook', beats: 3}, {kind: 'app', beats: 3}, {kind: 'counters', beats: 3}, {kind: 'bars', beats: 3}, {kind: 'line', beats: 3, optional: true},
      {kind: 'route', beats: 3}, {kind: 'flow', beats: 3}, {kind: 'donut', beats: 3}, {kind: 'takeaway', beats: 3},
    ],
  },
  {
    id: 'pv4-checklist-tour', theme: 'property', name: 'Checklist Tour', layout: 'band', background: 'blobs', accentVariant: 1, floatSeed: 'pv4',
    transitions: ['slide', 'mask-iris', 'fade', 'wipe-diagonal', 'zoom', 'push'],
    scenes: [
      {kind: 'hook', beats: 3}, {kind: 'checklist', beats: 3, optional: true}, {kind: 'route', beats: 3}, {kind: 'counters', beats: 3}, {kind: 'donut', beats: 3},
      {kind: 'app', beats: 3}, {kind: 'flow', beats: 3}, {kind: 'bars', beats: 3}, {kind: 'takeaway', beats: 3},
    ],
  },
  {
    id: 'pv5-area-compare', theme: 'property', name: 'Area Compare', layout: 'bold', background: 'particles', accentVariant: 0, floatSeed: 'pv5',
    transitions: ['push', 'clock-wipe', 'wipe', 'slide-up', 'flip', 'fade'],
    scenes: [
      {kind: 'hook', beats: 3}, {kind: 'compare', beats: 3}, {kind: 'route', beats: 3}, {kind: 'bars', beats: 3}, {kind: 'counters', beats: 3},
      {kind: 'app', beats: 3}, {kind: 'line', beats: 3, optional: true}, {kind: 'flow', beats: 3}, {kind: 'takeaway', beats: 3},
    ],
  },
  {
    id: 'pv6-buying-timeline', theme: 'property', name: 'Buying Timeline', layout: 'center', background: 'grid', accentVariant: 1, floatSeed: 'pv6',
    transitions: ['zoom', 'wipe', 'mask-iris', 'clock-wipe', 'slide', 'wipe-diagonal'],
    scenes: [
      {kind: 'hook', beats: 3}, {kind: 'flow', beats: 3}, {kind: 'counters', beats: 3}, {kind: 'app', beats: 3}, {kind: 'donut', beats: 3},
      {kind: 'route', beats: 3}, {kind: 'bars', beats: 3}, {kind: 'checklist', beats: 3, optional: true}, {kind: 'takeaway', beats: 3},
    ],
  },
  {
    // Long-form property explainer (25-40 s), bold layout. Use without `fit`.
    id: 'pv7-explainer-long', theme: 'property', name: 'Explainer (long)', layout: 'bold', background: 'blobs', accentVariant: 1, floatSeed: 'pv7',
    transitions: ['clock-wipe', 'slide', 'zoom', 'mask-iris', 'wipe-diagonal', 'push', 'fade'],
    scenes: [
      {kind: 'hook', beats: 4}, {kind: 'statement', beats: 3, stmt: 0}, {kind: 'compare', beats: 3}, {kind: 'flow', beats: 3},
      {kind: 'app', beats: 3}, {kind: 'bars', beats: 3}, {kind: 'counters', beats: 3}, {kind: 'checklist', beats: 3},
      {kind: 'route', beats: 3}, {kind: 'statement', beats: 3, stmt: 1}, {kind: 'step', beats: 3, step: 0}, {kind: 'step', beats: 3, step: 1},
      {kind: 'step', beats: 3, step: 2}, {kind: 'takeaway', beats: 4},
    ],
  },
  // Editorial style (Dec 2026, from the owner's style references): app-window cards on warm paper,
  // italic-serif accent words, segmented progress bar, soft blur-in motion.
  {
    id: 'pv8-editorial-paper', theme: 'property', name: 'Editorial Paper (long)', layout: 'editorial', background: 'paper', accentVariant: 1, floatSeed: 'pv8',
    transitions: ['fade', 'slide-up', 'mask-iris', 'zoom', 'wipe', 'push', 'clock-wipe', 'slide'],
    scenes: [
      {kind: 'hook', beats: 4, chapter: 'OPR now'}, {kind: 'statement', beats: 3, stmt: 0}, {kind: 'compare', beats: 3, chapter: 'The forecast'}, {kind: 'flow', beats: 3, chapter: 'Your loan'},
      {kind: 'app', beats: 3}, {kind: 'bars', beats: 3}, {kind: 'counters', beats: 3}, {kind: 'checklist', beats: 3, chapter: 'Who feels it'},
      {kind: 'route', beats: 3}, {kind: 'statement', beats: 3, stmt: 1, chapter: 'What to do'}, {kind: 'step', beats: 3, step: 0}, {kind: 'step', beats: 3, step: 1},
      {kind: 'step', beats: 3, step: 2}, {kind: 'takeaway', beats: 4},
    ],
  },
];
