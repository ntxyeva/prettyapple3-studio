import {VideoProps} from '../video/VideoTemplate';

// Each entry becomes a <Composition id={key}>. Add daily videos here
// (e.g. "post-1-2026-11-29"), or pass --props=<file.json> to PropertyVideo / DigitalVideo.
// Use only figures verified against official or bank sources (see CLAUDE.md section 7).
export const videos: Record<string, VideoProps> = {
  SampleVideoProperty: {
    theme: 'property',
    durationInSeconds: 3,
    kicker: 'Klang Valley Homes',
    title: 'Your first home, *simplified*',
    points: [{label: 'Check your DSR first'}, {label: 'Budget for stamp duty'}],
    footnote: 'Sample render - pipeline test.',
  },
  SampleVideoDigital: {
    theme: 'digital',
    durationInSeconds: 3,
    kicker: 'AI How-To',
    title: '3 free AI tools for *your phone*',
    points: [{label: 'Summarise any PDF'}, {label: 'Plan your week'}],
    cta: 'Save this!',
  },
};
