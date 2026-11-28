import {VideoProps} from '../video/VideoTemplate';

// Each entry becomes a <Composition id={key}>. Add daily videos here
// (e.g. "post-1-2026-11-29"), or pass --props=<file.json> to PropertyVideo / DigitalVideo.
// Use only figures verified against official or bank sources (see "Facts and accuracy" in CLAUDE.md).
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
  // ---- 2026-11-30 (Mon) ----
  // Source: DBKL FAQ, Assessment Tax (Annual Value x rate; example RM13,200 x 4%).
  'post-1-2026-11-30': {
    theme: 'property',
    durationInSeconds: 14,
    kicker: 'Homeowner Bills',
    title: 'Quit rent vs *assessment*: not the same bill',
    points: [
      {label: 'Quit rent (cukai tanah): land tax to your state land office'},
      {label: 'Assessment (cukai taksiran): to your local council, e.g. DBKL, MBPJ'},
      {label: 'DBKL example: annual value RM13,200 x 4%', value: 'RM528 a year'},
      {label: 'Neither one is your maintenance fee'},
    ],
    cta: 'Check both due dates',
    footnote: 'Example from the DBKL FAQ. Rates vary by council. Figures as of November 2026. General info, not financial advice.',
  },
  'post-3-2026-11-30': {
    theme: 'digital',
    durationInSeconds: 16,
    kicker: 'Phone Hack',
    title: 'Copy text from *any photo*',
    points: [
      {label: 'iPhone: open the photo, press and hold the text, tap Copy'},
      {label: 'Android: open Google Lens on the photo, tap Text, then Copy'},
      {label: 'Paste into WhatsApp, Notes or a translator'},
      {label: 'Try it on menus, receipts, whiteboards and signs'},
    ],
    cta: 'Follow for more phone hacks',
  },
  // ---- 2026-12-01 (Tue) ----
  'post-1-2026-12-01': {
    theme: 'digital',
    durationInSeconds: 14,
    kicker: 'AI How-To',
    title: 'Get the key points of a long PDF *fast*',
    points: [
      {label: 'Open a free AI chat app (ChatGPT, Gemini or Copilot)'},
      {label: 'Upload the PDF'},
      {label: 'Ask: "Summarise this in 5 bullet points"'},
      {label: 'Ask: "List every deadline and amount"'},
      {label: 'Check key numbers against the original'},
    ],
    cta: 'Save for your next long PDF',
  },
  'post-3-2026-12-01': {
    theme: 'property',
    durationInSeconds: 17,
    kicker: 'Condo Viewing',
    title: 'Check these *before* you sign',
    points: [
      {label: 'Run the taps and shower: check water pressure'},
      {label: 'Test phone signal in every room'},
      {label: 'Visit again at night: listen for road and train noise'},
      {label: 'Read the notice board: lifts, repairs, arrears'},
      {label: 'Ask for the latest maintenance and sinking fund bill'},
    ],
    cta: 'Save for your next viewing',
  },
};
