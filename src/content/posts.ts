import {DIGITAL_CAROUSEL_TEMPLATES, DIGITAL_VIDEO_TEMPLATES, PROPERTY_CAROUSEL_TEMPLATES, PROPERTY_VIDEO_TEMPLATES} from '../../templates';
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
const ct = (id: string): CarouselTemplateDef => [...DIGITAL_CAROUSEL_TEMPLATES, ...PROPERTY_CAROUSEL_TEMPLATES].find((t) => t.id === id)!;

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
  // ================= Mon 30 Nov 2026: Claude Code from your phone (storyboards/2026-11-30-claude-code.md) =================
  // Facts checked against code.claude.com docs + Claude Help Center, 28 Nov 2026. Times are labelled examples.
  // 12:00 PM, digital long-form how-to, template dv7-phone-walkthrough, track d3-bright-loop-long, orange pop accent, ~38 s
  {
    kind: 'video',
    id: 'mon-post-1',
    props: {
      template: vt('dv7-phone-walkthrough'),
      trackId: 'd3-bright-loop-long',
      accentVariant: 1,
      content: {
        theme: 'digital',
        kicker: 'No laptop needed',
        hook: 'Code with an *AI agent* from your _phone_',
        hookIcons: ['phone', 'robot', 'cloud'],
        app: {title: 'It is in the *Code* tab', screen: 'Claude app · Code', rows: [
          {label: 'Repository', value: 'my-website'}, {label: 'Mode', value: 'Plan'}, {label: 'Task', value: 'Describe a task…', strong: true},
        ]},
        steps: [
          {title: 'Open the Code tab', detail: 'In the Claude app, or claude.ai/code in your browser.', icon: 'phone'},
          {title: 'Connect GitHub', detail: 'Approve once. Private repos need the Claude GitHub App.', icon: 'key'},
          {title: 'Pick a repo', detail: 'Or choose No repository to just ask and explore.', icon: 'folder'},
          {title: 'Pick a mode', detail: 'Plan shows you the plan first. Accept edits and Auto just work.', icon: 'shield'},
          {title: 'Type the task', detail: 'Plain English. Then hit send.', icon: 'chat'},
        ],
        chat: {title: 'Just *ask* it', app: 'Code', messages: [
          {from: 'user', text: 'Add a dark mode button to my site'},
          {from: 'bot', text: 'Plan:\n1. Add a toggle\n2. Save the choice\n3. Test it\nOK?'},
          {from: 'user', text: 'Go'},
          {from: 'bot', text: 'Done ✓ Tests ran. Branch pushed.'},
        ]},
        flow: {title: 'What happens *in the cloud*', nodes: [
          {label: 'Your phone', icon: 'phone'}, {label: 'Cloud computer copies your repo', icon: 'cloud'}, {label: 'Edits code + runs tests', icon: 'code'},
          {label: 'Pushes a branch', icon: 'branch'}, {label: 'You tap Create PR', icon: 'check'},
        ]},
        terminal: {title: 'Watch it *work*', lines: [
          {text: 'clone my-website', type: 'cmd'}, {text: '✓ done', type: 'ok'}, {text: 'edit 3 files', type: 'cmd'}, {text: '✓ done', type: 'ok'},
          {text: 'run tests', type: 'cmd'}, {text: '✓ passed', type: 'ok'}, {text: '✓ branch pushed', type: 'ok'},
        ]},
        checklist: {title: 'Lock your phone. It *keeps working*.', items: ['Closing the app does not stop the task', 'Check back in the Code tab', 'Send follow-ups any time']},
        compare: {title: 'Small website *fix*', note: 'Example', before: {label: 'Wait until you are at a laptop', value: 480, text: '8 hours'}, after: {label: 'From your phone, now', value: 15, text: '15 min'}},
        bars: {title: 'Phone-sized tasks', note: 'Example', data: [
          {label: 'Fix a typo', value: 2, display: {suffix: ' min'}}, {label: 'Add a button', value: 10, display: {suffix: ' min'}}, {label: 'Update a page', value: 15, display: {suffix: ' min'}},
        ]},
        donut: {title: 'Who does the *work*', note: 'Example', segments: [{label: 'AI agent', value: 80}, {label: 'You review', value: 20}], center: {to: 80, suffix: '%'}, centerLabel: 'done by the agent'},
        takeaway: {text: 'Your phone is now a *dev machine*', cta: 'Follow for part 2'},
        footnote: 'Needs a paid Claude plan (Pro, Max, Ultra, Team or eligible Enterprise seats) and GitHub for repos. Info as of November 2026.',
      },
    },
  },
  // 5:30 PM, digital "did you know" carousel, template dc3-numbered, lime accent, 7 slides (all different layouts)
  {
    kind: 'carousel',
    id: 'mon-post-2',
    props: {
      template: ct('dc3-numbered'),
      accentVariant: 0,
      content: {
        theme: 'digital',
        footnote: 'Info as of November 2026. Sources: Claude Code docs, Claude Help Center. Coding needs a paid plan. Times are examples.',
        slides: [
          {layout: 'hook', kicker: 'Did you know?', title: 'Your phone can run an *AI agent*', sub: '7 things Claude can do on your phone. Swipe right.'},
          {layout: 'big-number', title: 'There is a Code tab', value: 'Code', caption: 'Claude Code lives in the Claude app. No laptop needed.'},
          {layout: 'flow', title: 'When you send a task', nodes: [
            {label: 'Your phone', icon: 'phone'}, {label: 'Cloud copies your repo', icon: 'cloud'}, {label: 'Edits + tests', icon: 'code'}, {label: 'You tap Create PR', icon: 'check'},
          ]},
          {layout: 'quote', title: 'No GitHub? Start anyway', quote: 'Explain how a login page works, step by step', caption: 'Pick No repository to ask and explore.'},
          {layout: 'checklist', title: 'Lock your phone, it keeps going', items: ['Closing the app does not stop the task', 'Check back in the Code tab', 'Send follow-ups any time']},
          {layout: 'comparison', title: 'Talk instead of type', left: {label: 'Voice mode', value: 'Talk'}, right: {label: 'Dictation', value: 'Type'},
            caption: 'Voice mode is a spoken chat (beta, all plans). Dictation turns speech into text.'},
          {layout: 'chart', title: 'Small fix, done *sooner* (example)', data: [
            {label: 'Wait for a laptop', value: 480, display: {suffix: ' min'}}, {label: 'From your phone', value: 15, display: {suffix: ' min'}},
          ]},
        ],
      },
    },
  },
  // 8:30 PM, property, template pv2-route-first, track p4-soft-commute, green accent, 15-18 s
  // Sources: CIMB DSR guide (formula, debts from CCRIS, "most banks prefer DSR <60%", limits vary by bank);
  // BNM via FMT/Bernama (banks set their own DSR level). Kajang Line order: MRT Corp station list (schematic).
  {
    kind: 'video',
    id: 'mon-post-3',
    props: {
      template: vt('pv2-route-first'),
      trackId: 'p4-soft-commute',
      accentVariant: 0,
      fit: [15, 18],
      content: {
        theme: 'property',
        kicker: 'Home loan maths',
        hook: 'Buying near the MRT? Check your *DSR* first',
        hookIcons: ['train', 'bank', 'calc'],
        route: {title: 'Cheras on the *Kajang Line*', lineName: 'MRT Kajang Line', note: 'Schematic', stations: [
          {name: 'Taman Connaught'}, {name: 'Taman Suntex'}, {name: 'Sri Raya'}, {name: 'Bandar Tun Hussein Onn'}, {name: 'Batu 11 Cheras'},
        ]},
        counters: {title: 'The example buyer', note: 'Example', items: [
          {label: 'Take-home pay', to: 5000, prefix: 'RM'}, {label: 'Debts now, per month', to: 1000, prefix: 'RM'},
        ]},
        line: {title: 'DSR as the loan *grows*', note: 'Example', points: [20, 40, 56, 70], labels: ['No loan', 'RM1k', 'RM1.8k', 'RM2.5k'], suffix: '%'},
        app: {title: 'Run the *formula*', screen: 'DSR calculator', note: 'Example', rows: [
          {label: 'Debts now', value: 'RM1,000'}, {label: 'New home loan', value: 'RM1,800'}, {label: 'Take-home pay', value: 'RM5,000'}, {label: 'DSR', value: '56%', strong: true},
        ]},
        flow: {title: 'How banks *check* it', nodes: [
          {label: 'Your payslip (net income)', icon: 'doc'}, {label: 'Your CCRIS report (debts)', icon: 'search'}, {label: 'Your DSR %', icon: 'percent'}, {label: 'Approve or ask for more', icon: 'bank'},
        ]},
        bars: {title: 'Your DSR vs the *60% line*', note: 'Typical, varies by bank', data: [
          {label: 'Before', value: 20, display: {suffix: '%'}}, {label: 'After', value: 56, display: {suffix: '%'}},
          {label: 'Most banks prefer', value: 60, display: {prefix: '<', suffix: '%'}},
        ]},
        checklist: {title: 'Lower it *before* you apply', items: ['Clear small loans and BNPL', 'Pay down card balances', 'Check your CCRIS report']},
        takeaway: {text: 'Know your *DSR* before you view', cta: 'Save this'},
        footnote: 'Example figures. DSR limits are typical and vary by bank. Sources: CIMB, Bank Negara Malaysia. Figures as of November 2026. General info, not financial advice.',
      },
    },
  },
  // ================= Q&A: "Can FREE Claude make videos?" (storyboards/2026-12-qa-free-claude-video.md) =================
  // Original script inspired by a viewer question; facts checked 30 Nov 2026 against claude.com/pricing and the Claude Help Center.
  {
    kind: 'video',
    id: 'qa-post-1',
    props: {
      template: vt('dv8-qa-explainer'),
      trackId: 'd4-click-clack-long',
      accentVariant: 0,
      sfx: 'subtle',
      content: {
        theme: 'digital',
        kicker: 'Your question',
        hook: 'Can *FREE* Claude make _videos_?',
        hookIcons: ['play', 'robot', 'film'],
        statements: [
          {title: 'With _2 catches_', big: 'YES.'},
          {title: 'It is *not* an AI video generator', icon: 'film', body: 'No video model, no realistic footage or people. It is all code-drawn graphics.'},
        ],
        flow: {title: 'How Claude *makes* a video', nodes: [
          {label: 'You describe it', icon: 'chat'}, {label: 'Claude writes code', icon: 'code'}, {label: 'Code draws every frame', icon: 'image'}, {label: 'Rendered into an MP4', icon: 'film'},
        ]},
        counters: {title: '30 frames = *1 second*', items: [{label: 'Frames drawn per second', to: 30}]},
        app: {title: 'Check it is *on*', screen: 'Settings › Capabilities', rows: [
          {label: 'Code execution and file creation', value: 'On', strong: true}, {label: 'Default on the Free plan', value: 'Yes'},
        ]},
        checklist: {title: 'What *Free* gets you', items: ['Run code', 'Create files', 'Skills', '✗ Claude Motion (Team and Enterprise, beta)']},
        donut: {title: 'Catch 1: *usage limits*', note: 'Example', segments: [{label: 'Write code', value: 30}, {label: 'Render', value: 40}, {label: 'Fix and re-render', value: 30}],
          center: {to: 3, suffix: ' steps'}, centerLabel: 'per round', caption: 'Free has limits every 5 hours and every week. Each round uses some.'},
        chat: {title: 'Catch 2: *your materials*', app: 'Claude', messages: [
          {from: 'user', text: '[3 photos]\nMake a 10-second promo'},
          {from: 'bot', text: 'Got your images ✓'},
          {from: 'user', text: 'Can I upload my voice clip too?'},
          {from: 'bot', text: 'Uploads take documents and images, not audio or video.'},
        ]},
        compare: {title: 'Fix it in *fewer* rounds', note: 'Example', before: {label: 'Fixes one by one', value: 6, text: '6 renders'}, after: {label: 'All fixes in one message', value: 2, text: '2 renders'}},
        terminal: {title: 'Save your feedback as a *Skill*', lines: [
          {text: 'skill: my-video-style', type: 'cmd'}, {text: '- music quieter', type: 'out'}, {text: '- icons bigger', type: 'out'}, {text: '- no empty space', type: 'out'},
          {text: '✓ read before every video', type: 'ok'},
        ]},
        stepLabel: 'Tip',
        steps: [
          {title: 'Say what you see, and when', detail: 'e.g. "At 0:07 the chart shakes"', icon: 'search'},
          {title: 'Ask for 30 fps', detail: 'Smoother motion, no jitter', icon: 'film'},
          {title: 'Preview short, check on your phone', detail: 'A few seconds first, not the full video', icon: 'phone'},
          {title: 'One message, all the fixes', detail: 'Then ask for the full render', icon: 'chat'},
        ],
        bars: {title: '', data: []},
        takeaway: {text: 'Free = short videos with *images + text*', cta: 'Follow for more'},
        footnote: 'Plan details: claude.com/pricing and Claude Help Center, Nov 2026. Limits can change. Not affiliated with Anthropic.',
      },
    },
  },
];
