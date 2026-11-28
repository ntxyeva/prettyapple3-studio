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
  // ---- 2026-11-29 (Sun) ----
  'post-1-2026-11-29': {
    theme: 'digital',
    durationInSeconds: 14,
    kicker: 'AI Phone Hack',
    title: 'Turn any screenshot into a *to-do list*',
    points: [
      {label: 'Screenshot the chat, email or poster'},
      {label: 'Upload it to a free AI chat app (ChatGPT, Gemini or Copilot)'},
      {label: 'Ask: "Turn this into a checklist with dates"'},
      {label: 'Paste the list into Notes or Reminders'},
    ],
    cta: 'Follow for more AI hacks',
  },
  'post-3-2026-11-29': {
    theme: 'property',
    durationInSeconds: 16,
    kicker: 'Rental Yield Maths',
    title: 'Is that condo a *good rental?*',
    points: [
      {label: 'Gross yield = yearly rent / price x 100'},
      {label: 'Example: RM1,600 a month on a RM400,000 unit', value: '4.8% gross'},
      {label: 'Minus yearly costs (fees, quit rent, assessment, insurance), say RM4,800', value: '3.6% net'},
      {label: 'Compare net yield with your loan interest rate before you buy'},
    ],
    cta: 'Save this maths',
    footnote: 'Example figures only, not market data. Figures as of November 2026. General info, not financial advice.',
  },
};
