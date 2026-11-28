import {DIGITAL_VIDEO_TEMPLATES, PROPERTY_CAROUSEL_TEMPLATES, PROPERTY_VIDEO_TEMPLATES} from '../../templates';
import type {SlideEngineProps} from '../engine/CarouselEngine';
import type {VideoEngineProps} from '../engine/VideoEngine';
import type {VideoTemplateDef, CarouselTemplateDef} from '../engine/types';

/**
 * Posts built with the motion kit + template library. Each entry becomes a composition
 * (videos) or one composition per slide (carousels, ids `<id>-slide-01` ...).
 * Use only figures verified against official or bank sources (see "Facts and accuracy" in CLAUDE.md).
 */
export type Post =
  | {kind: 'video'; id: string; props: VideoEngineProps}
  | {kind: 'carousel'; id: string; props: Omit<SlideEngineProps, 'index'>};

const vt = (id: string): VideoTemplateDef => [...DIGITAL_VIDEO_TEMPLATES, ...PROPERTY_VIDEO_TEMPLATES].find((t) => t.id === id)!;
const ct = (id: string): CarouselTemplateDef => PROPERTY_CAROUSEL_TEMPLATES.find((t) => t.id === id)!;

export const POSTS: Post[] = [
  // ================= Day 1: Sun 29 Nov 2026 (rebuild with kit + audio) =================
  // 12:00 PM, digital, template dv1-agent-chat, track d1-neon-run, lime pop accent, 12-15 s
  {
    kind: 'video',
    id: 'd1-post-1',
    props: {
      template: vt('dv1-agent-chat'),
      trackId: 'd1-neon-run',
      accentVariant: 0,
      fit: [12, 15],
      content: {
        theme: 'digital',
        kicker: 'AI Phone Hack',
        hook: 'Turn any screenshot into a *to-do list*',
        hookIcons: ['image', 'robot', 'list'],
        steps: [
          {title: 'Screenshot it', detail: 'The chat, email or poster with your tasks.', icon: 'image'},
          {title: 'Upload to a free AI app', detail: 'ChatGPT, Gemini or Copilot all take images.', icon: 'robot'},
          {title: 'Ask for a checklist', detail: 'Then paste it into Notes or Reminders.', icon: 'list'},
        ],
        chat: {
          title: 'Just *ask* it',
          app: 'AI Chat',
          messages: [
            {from: 'user', text: '[screenshot.png]\nTurn this into a checklist with dates'},
            {from: 'bot', text: '☐ Pay school fees: Fri\n☐ Car service: Sat\n☐ Reply to Aina: today'},
            {from: 'user', text: 'Sort by deadline'},
            {from: 'bot', text: 'Done ✓'},
          ],
        },
        flow: {title: 'What *happens*', nodes: [
          {label: 'Your screenshot', icon: 'image'}, {label: 'AI reads the text', icon: 'robot'}, {label: 'Checklist with dates', icon: 'list'}, {label: 'Saved in Reminders', icon: 'bell'},
        ]},
        bars: {title: 'Time spent', note: 'Example', data: [
          {label: 'Retyping by hand', value: 10, display: {suffix: ' min'}}, {label: 'With AI', value: 1, display: {suffix: ' min'}},
        ]},
        compare: {title: 'Before vs *after*', note: 'Example', before: {label: 'Retyping by hand', value: 10, text: '10 min'}, after: {label: 'Screenshot + AI', value: 1, text: '1 min'}},
        takeaway: {text: 'Screenshot. Upload. *Done.*', cta: 'Follow for more AI hacks'},
      },
    },
  },
  // 5:30 PM, property carousel, template pc1-editorial, green accent, 6 slides (all different layouts)
  // Sources: MOF Budget 2027 Tax Measures (Appendix 16; loan agreements 0.5%), Hong Leong Bank "Buy A House Part 1" (MOT tiers).
  {
    kind: 'carousel',
    id: 'd1-post-2',
    props: {
      template: ct('pc1-editorial'),
      accentVariant: 0,
      content: {
        theme: 'property',
        footnote: 'Figures as of November 2026. Sources: MOF Budget 2027 Tax Measures, Hong Leong Bank. General info, not financial or legal advice.',
        slides: [
          {layout: 'hook', kicker: 'First Home Maths', title: 'Stamp duty on your first home: *RM0?*', sub: 'What you pay, what is exempt and what may change. Swipe right.'},
          {layout: 'chart', title: 'Transfer duty is *tiered*', data: [
            {label: 'First RM100k', value: 1, display: {suffix: '%'}}, {label: 'Next RM400k', value: 2, display: {suffix: '%'}},
            {label: 'Next RM500k', value: 3, display: {suffix: '%'}}, {label: 'Above RM1m', value: 4, display: {suffix: '%'}},
          ]},
          {layout: 'big-number', title: 'Loan agreement duty', value: '0.5%', caption: 'of your loan amount, on top of the transfer duty.'},
          {layout: 'donut', title: 'RM450k home, 90% loan', segments: [{label: 'Transfer RM8,000', value: 8000}, {label: 'Loan RM2,025', value: 2025}], center: 'RM10,025',
            caption: 'Total stamp duty with no exemption.'},
          {layout: 'checklist', title: 'First home? It can be *RM0*', items: ['Malaysian citizen', 'First residential home', 'Priced up to RM500,000', 'SPA signed by 31 Dec 2027']},
          {layout: 'comparison', title: 'Budget 2027 *proposal*', left: {label: 'Up to RM500k', value: '100%'}, right: {label: 'Up to RM750k', value: '50%'},
            caption: 'Up to RM750k: the first RM500k fully exempt, 50% off the rest. SPAs 2027 to 2030. Not law yet.'},
        ],
      },
    },
  },
  // 8:30 PM, property video, template pv3-yield-maths, amber accent, track p2-sunday-window, 15-18 s
  // All yield numbers are a labelled worked example. Station order: MRT Kajang Line KG30-KG35 (schematic).
  {
    kind: 'video',
    id: 'd1-post-3',
    props: {
      template: vt('pv3-yield-maths'),
      trackId: 'p2-sunday-window',
      accentVariant: 1,
      fit: [15, 18],
      content: {
        theme: 'property',
        kicker: 'Rental Yield Maths',
        hook: 'Is that condo a *good rental?*',
        hookIcons: ['building', 'coin', 'train'],
        counters: {title: 'The example unit', note: 'Example', items: [{label: 'Price', to: 400000, prefix: 'RM'}, {label: 'Rent per month', to: 1600, prefix: 'RM'}]},
        app: {title: 'Run the *numbers*', screen: 'Yield calculator', note: 'Example', rows: [
          {label: 'Yearly rent', value: 'RM19,200'}, {label: 'Gross yield', value: '4.8%'}, {label: 'Yearly costs', value: 'RM4,800'}, {label: 'Net yield', value: '3.6%', strong: true},
        ]},
        bars: {title: 'Gross vs *net*', note: 'Example', data: [
          {label: 'Gross', value: 4.8, display: {suffix: '%', decimals: 1}}, {label: 'Net', value: 3.6, display: {suffix: '%', decimals: 1}},
          {label: 'Net, 1 empty month', value: 3.2, display: {suffix: '%', decimals: 1}},
        ]},
        route: {title: 'Check the *commute* too', lineName: 'MRT Kajang Line', note: 'Schematic', stations: [
          {name: 'Batu 11 Cheras'}, {name: 'Bukit Dukung'}, {name: 'Sungai Jernih'}, {name: 'Stadium Kajang'}, {name: 'Kajang', highlight: true},
        ]},
        flow: {title: 'The yield *maths*', nodes: [
          {label: 'Yearly rent', icon: 'coin'}, {label: 'Minus yearly costs', icon: 'calc'}, {label: 'Divide by price', icon: 'percent'}, {label: 'Net yield', icon: 'chart'},
        ]},
        donut: {title: 'Where the rent *goes*', note: 'Example', segments: [{label: 'You keep RM14,400', value: 14400}, {label: 'Costs RM4,800', value: 4800}],
          center: {to: 3.6, suffix: '%', decimals: 1}, centerLabel: 'net yield'},
        takeaway: {text: 'Know your *net* yield', cta: 'Save this maths'},
        footnote: 'Example figures only, not market data. Route map is schematic. Figures as of November 2026. General info, not financial advice.',
      },
    },
  },
];
