import {DIGITAL_CAROUSEL_TEMPLATES, DIGITAL_VIDEO_TEMPLATES, PROPERTY_CAROUSEL_TEMPLATES, PROPERTY_VIDEO_TEMPLATES} from '../../templates';
import type {SlideEngineProps} from '../engine/CarouselEngine';
import type {VideoEngineProps} from '../engine/VideoEngine';
import type {VideoTemplateDef, CarouselTemplateDef, SceneSpec as Spec} from '../engine/types';
import {CC_DOODLES, CC_END, CC_STEP_DOODLES, OPR_DOODLES, OPR_END, OPR_STEP_DOODLES} from './doodles';


/**
 * Posts built with the motion kit + template library. Each entry becomes a composition
 * (videos) or one composition per slide (carousels, ids `<id>-slide-01` ...).
 * Use only figures verified against official or bank sources (see "Facts and accuracy" in CLAUDE.md).
 */
export type Post =
  | {kind: 'video'; id: string; props: VideoEngineProps}
  | {kind: 'carousel'; id: string; props: Omit<SlideEngineProps, 'index'>};

const vt = (id: string): VideoTemplateDef => [...DIGITAL_VIDEO_TEMPLATES, ...PROPERTY_VIDEO_TEMPLATES].find((t) => t.id === id)!;
/** Copy a template and attach a source line to each scene (editorial style shows it under the scene). */
const withSources = (tpl: VideoTemplateDef, sources: (string | undefined)[]): VideoTemplateDef => ({
  ...tpl,
  scenes: tpl.scenes.map((sc, i) => (sources[i] ? {...sc, source: sources[i]} : sc)),
});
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
  // ================= Wed 2 Dec 2026 (storyboards/2026-12-02-*.md) =================
  // 12:00 PM property, OPR 2027. Sources: BNM MPS 5 Nov 2026; The Star / NST analyst coverage Nov 2026;
  // BNM Reference Rate Framework (SBR linked solely to OPR); OCBC PDS (rate fixed during fixed period). Loan maths: own calculation.
  {
    kind: 'video',
    id: 'wed-post-1',
    props: {
      template: {...vt('pv8-editorial-paper'), scenes: [
        {kind: 'doodle', beats: 4, doodle: 0, chapter: 'OPR now'},
        {kind: 'statement', beats: 3, stmt: 0, source: 'bnm.gov.my · MPS, 5 Nov 2026'},
        {kind: 'compare', beats: 3, chapter: 'The forecast', source: 'The Star · NST · Nov 2026 (forecast)'},
        {kind: 'doodle', beats: 3, doodle: 3, source: 'Forecast, not confirmed'},
        {kind: 'doodle', beats: 4, doodle: 5, chapter: 'Your loan', source: 'BNM Reference Rate Framework'},
        {kind: 'app', beats: 3, source: 'Example · own calculation, 30-year loan'},
        {kind: 'bars', beats: 3, source: 'Example · own calculation'},
        {kind: 'counters', beats: 3, source: 'Example · own calculation'},
        {kind: 'doodle', beats: 3, doodle: 7, chapter: 'Fixed loans', source: 'Bank PDS · your letter of offer'},
        {kind: 'statement', beats: 3, stmt: 1, chapter: 'What to do', source: 'bnm.gov.my · MPC dates 2027'},
        {kind: 'step', beats: 3, step: 0}, {kind: 'step', beats: 3, step: 1}, {kind: 'step', beats: 3, step: 2},
        {kind: 'takeaway', beats: 4},
      ] as Spec[]},
      trackId: 'p3-quiet-street-long',
      accentVariant: 1,
      sfx: 'subtle',
      content: {
        theme: 'property',
        kicker: 'Home loan maths',
        hook: 'OPR naik? Your loan could cost *RM58 more* a month',
        hookIcons: ['house', 'percent', 'calc'],
        statements: [
          {title: 'Right now the OPR is', big: '2.75%', body: 'Bank Negara kept it there on 5 Nov 2026.'},
          {title: 'Next decision:', big: '21 Jan', body: 'Bank Negara could still keep the rate.'},
        ],
        compare: {title: 'Most economists expect *3%*', note: 'Forecast, not confirmed', before: {label: 'Now (BNM, Nov 2026)', value: 2.75, text: '2.75%'}, after: {label: 'Expected early 2027', value: 3.0, text: '3.00%'}},
        flow: {title: 'How it reaches *your* loan', nodes: [
          {label: 'OPR goes up', icon: 'percent'}, {label: 'Bank base rate (SBR) follows', icon: 'bank'}, {label: 'Floating loan rate rises', icon: 'house'}, {label: 'Monthly instalment goes up', icon: 'coin'},
        ]},
        app: {title: 'Run the *numbers*', screen: 'Loan calculator', note: 'Example', rows: [
          {label: 'Loan', value: 'RM400,000 · 30 yrs'}, {label: 'At 4.00%', value: 'RM1,910 / month'}, {label: 'At 4.25%', value: 'RM1,968 / month'}, {label: 'Extra', value: '+RM58 / month', strong: true},
        ]},
        bars: {title: '+0.25% = this much *more*', note: 'Example', data: [
          {label: 'RM300k loan', value: 44, display: {prefix: '+RM'}}, {label: 'RM400k loan', value: 58, display: {prefix: '+RM'}}, {label: 'RM500k loan', value: 73, display: {prefix: '+RM'}},
        ]},
        counters: {title: 'Over 30 years it adds up', note: 'Example', items: [{label: 'Extra on a RM400k loan', to: 20915, prefix: 'RM'}]},
        checklist: {title: 'Who *feels* it', items: ['Floating-rate home loans', 'New and existing borrowers', '✗ Fixed-rate period (check your letter of offer)']},
        route: {title: 'Anywhere on the line, *same maths*', lineName: 'MRT Kajang Line', note: 'Schematic', stations: [
          {name: 'Taman Connaught'}, {name: 'Taman Suntex'}, {name: 'Sri Raya'}, {name: 'Bandar Tun Hussein Onn'}, {name: 'Batu 11 Cheras'},
        ]},
        steps: [
          {title: 'Check if your loan is floating', detail: 'It says so in your letter of offer.', icon: 'doc'},
          {title: 'Ask your bank your rate', detail: 'Base rate (SBR) + spread = your rate.', icon: 'bank'},
          {title: 'Keep a small buffer', detail: 'Set a little aside each month.', icon: 'wallet'},
        ],
        takeaway: {text: 'Plan for *+0.25%* now. Don\'t panic.', cta: 'Save this'},
        footnote: 'Example figures; rates vary by bank. OPR rise is a forecast, not confirmed. Sources: BNM, The Star, NST. Figures as of December 2026. General info, not financial advice.',
      },
    },
  },
  // 5:30 PM property carousel, Budget 2027 first-home proposal. Source: MOF Budget 2027 Tax Measures, Appendix 16.
  // RM700k saving is an estimate of the proposal applied to the tiered transfer duty (own maths).
  {
    kind: 'carousel',
    id: 'wed-post-2',
    props: {
      template: ct('pc4-card'),
      accentVariant: 0,
      content: {
        theme: 'property',
        footnote: 'Estimate, if the proposal passes as described. Source: MOF Budget 2027 Tax Measures. Figures as of December 2026. General info, not financial or legal advice.',
        slides: [
          {layout: 'hook', kicker: 'Budget 2027', title: 'First home up to *RM750k*? Stamp duty could drop', sub: 'What changes, and the maths on a RM700k home. Swipe right.'},
          {layout: 'comparison', title: 'Now vs the proposal', left: {label: 'Until 2027', value: 'RM500k'}, right: {label: '2027 to 2030', value: 'RM750k'},
            caption: 'Price cap for the first-home stamp duty exemption.'},
          {layout: 'donut', title: 'A RM700k home', segments: [{label: 'First RM500k: 100% off', value: 500}, {label: 'Next RM200k: 50% off', value: 200}], center: 'RM700k'},
          {layout: 'chart', title: 'Transfer duty, RM700k home', data: [
            {label: 'Normal', value: 15000, display: {prefix: 'RM'}}, {label: 'Proposal', value: 3000, display: {prefix: 'RM'}},
          ]},
          {layout: 'big-number', title: 'You could save about', value: 'RM12k', caption: 'on transfer duty alone (estimate).'},
          {layout: 'checklist', title: 'Who it is for', items: ['Malaysian citizens', 'First residential home', 'SPA signed 2027 to 2030', 'Price up to RM750,000']},
          {layout: 'quote', title: 'Before you sign', quote: 'It is a proposal until the law passes. Check with your lawyer first.'},
        ],
      },
    },
  },
  // 8:30 PM digital, behind the scenes. Real counts from this repo (1 Dec 2026); Remotion license FAQ; Claude Code docs.
  {
    kind: 'video',
    id: 'wed-post-3',
    props: {
      template: {...vt('dv10-editorial-demo'), scenes: [
        {kind: 'doodle', beats: 5, doodle: 0, chapter: 'The proof'},
        {kind: 'doodle', beats: 4, doodle: 1, source: 'Made with Claude Code + Remotion'},
        {kind: 'gallery', beats: 5, source: 'My own posts · this week'},
        {kind: 'counters', beats: 5, source: 'My output folder · 1 Dec 2026'},
        {kind: 'step', beats: 4, step: 0, chapter: 'Set up', source: 'Claude app · Code tab'},
        {kind: 'doodle', beats: 4, doodle: 2, source: 'code.claude.com/docs'},
        {kind: 'step', beats: 4, step: 1, chapter: 'Rules'},
        {kind: 'doodle', beats: 4, doodle: 3, source: 'code.claude.com/docs/en/memory'},
        {kind: 'step', beats: 4, step: 2, chapter: 'Describe'},
        {kind: 'chat', beats: 8, source: 'My real prompts'},
        {kind: 'step', beats: 4, step: 3, chapter: 'Approve + render'},
        {kind: 'terminal', beats: 6, source: 'Real render log'},
        {kind: 'bars', beats: 5, chapter: 'The numbers', source: 'My studio · 1 Dec 2026'},
        {kind: 'compare', beats: 5, source: 'Example, not measured'},
        {kind: 'checklist', beats: 5, chapter: 'Costs', source: 'remotion.dev/docs/license · claude.com/pricing'},
        {kind: 'doodle', beats: 4, doodle: 4, chapter: 'Takeaway'},
        {kind: 'takeaway', beats: 5},
      ] as Spec[]},
      trackId: 'd2-pixel-rush-long',
      accentVariant: 1,
      sfx: 'subtle',
      content: {
        theme: 'digital',
        kicker: 'Behind the scenes',
        hook: 'This video? I didn\'t edit it. *Claude Code* did.',
        hookIcons: ['phone', 'film', 'robot'],
        gallery: {title: 'Didn\'t edit *these* either', images: [
          {src: 'stills/stamp-duty-slide.png', label: 'Stamp duty'}, {src: 'stills/claude-phone-video.png', label: 'Claude on phone'}, {src: 'stills/dsr-video.png', label: 'DSR'},
        ]},
        counters: {title: 'My *week* so far', note: 'This week', items: [{label: 'Videos', to: 5}, {label: 'Carousels', to: 2}, {label: 'Editing apps opened', to: 0}]},
        flow: {title: 'How it *works*', nodes: [
          {label: 'I describe it', icon: 'chat'}, {label: 'Claude Code writes the code', icon: 'code'}, {label: 'Remotion renders the MP4', icon: 'film'}, {label: 'I check it on my phone', icon: 'phone'},
        ]},
        stepLabel: 'Step',
        steps: [
          {title: 'Open the Code tab', detail: 'In the Claude app. Runs on a cloud computer, no laptop.', icon: 'phone'},
          {title: 'Set your rules once', detail: 'Colours, text zones, music style. Saved in a file it reads every time.', icon: 'doc'},
          {title: 'Describe the video', detail: 'Plain words, like talking to an editor.', icon: 'chat'},
          {title: 'Approve the storyboard', detail: 'Check every scene before it renders.', icon: 'check'},
        ],
        chat: {title: 'My *real* prompts', app: 'Claude Code', messages: [
          {from: 'user', text: 'Don\'t overdo the sound effect on this one'},
          {from: 'bot', text: 'Done ✓ Subtle mix: fewer pops, softer whooshes'},
          {from: 'user', text: 'Render it'},
          {from: 'bot', text: 'Rendered ✓ 37.6 s, 4.5 MB'},
        ]},
        terminal: {title: 'Then it *renders*', lines: [
          {text: 'npx remotion render qa-post-1 video.mp4', type: 'cmd'}, {text: 'rendering 1,125 frames…', type: 'out'}, {text: '✓ video.mp4  37.6 s · 4.5 MB', type: 'ok'},
          {text: 'python3 finalize.py video.mp4', type: 'cmd'}, {text: '✓ loudness -14 LUFS', type: 'ok'},
        ]},
        bars: {title: 'Even the *music* is code', data: [
          {label: 'Music tracks', value: 16}, {label: 'Sound effects', value: 16}, {label: 'Templates', value: 22},
        ]},
        compare: {title: 'Editing vs *describing*', note: 'Example', before: {label: 'Editing by hand', value: 180, text: '3 hours'}, after: {label: 'Describing it', value: 20, text: '20 min'}},
        checklist: {title: 'What it *costs*', items: ['Remotion: free for individuals and teams of up to 3', 'Claude Code: needs a paid Claude plan', '✗ No editing app subscription']},
        statements: [{title: 'You don\'t need to learn *editing*.', body: 'You need to learn to describe what you want.'}],
        takeaway: {text: 'Learn to *describe*, not to edit', cta: 'Follow for my full setup'},
        footnote: 'Made with Claude Code + Remotion. Not affiliated with Anthropic or Remotion. Info as of December 2026.',
      },
    },
  },
];

// ================= Voiceover versions (TikTok), Wed 2 Dec 2026 =================
// Same facts as the text versions above. Scenes start on the owner's spoken cues (Whisper word
// timings, corrected by hand), snapped to the half-beat grid; captions are shown word by word.
import oprCaptions from './voice/opr.captions.json';
import ccCaptions from './voice/claude-code.captions.json';
import type {SceneSpec, VideoContent} from '../engine/types';

// Cartoon (doodle) scenes for the Wed 2 Dec videos: shared by the text and voice versions.
for (const [id, doodles, stepDoodles, end] of [
  ['wed-post-1', OPR_DOODLES, OPR_STEP_DOODLES, OPR_END],
  ['wed-post-3', CC_DOODLES, CC_STEP_DOODLES, CC_END],
] as const) {
  const p = POSTS.find((x) => x.id === id);
  if (p && p.kind === 'video') {
    const c = p.props.content;
    p.props.content = {...c, doodles: [...doodles], steps: c.steps!.map((st, i) => ({...st, doodle: stepDoodles[i]})), takeaway: {...c.takeaway, doodle: end}};
  }
}

const videoPost = (id: string) => {
  const p = POSTS.find((x) => x.id === id);
  if (!p || p.kind !== 'video') throw new Error(`No video post ${id}`);
  return p.props;
};
const sc = (kind: SceneSpec['kind'], at: number, extra: Partial<SceneSpec> = {}): SceneSpec => ({kind, beats: 0, at, ...extra});

{
  const base = videoPost('wed-post-1');
  const c = base.content;
  const statements: VideoContent['statements'] = [
    {title: 'Your home loan could cost', big: '+RM58', body: 'more a month next year (example).', icon: 'house'},
    {title: 'Bank Negara *kept it* there', big: '5 Nov', body: 'The last decision, November 2026.', icon: 'bank'},
    {title: 'It\'s *not confirmed* yet', body: 'A forecast. Bank Negara decides.', icon: 'search'},
    {title: 'So what does it mean *for you*?', icon: 'wallet'},
    {title: 'Next decision:', big: '21 Jan', body: 'Bank Negara could still keep the rate.', icon: 'calendar'},
    {title: 'Say your loan is', big: 'RM400k', body: '30 years, floating rate (example).', icon: 'house'},
  ];
  POSTS.push({
    kind: 'video',
    id: 'wed-post-1-voice',
    props: {
      ...base,
      content: {...c, hook: '*OPR naik?*', statements, doodles: OPR_DOODLES, steps: c.steps!.map((st, i) => ({...st, doodle: OPR_STEP_DOODLES[i]})),
        takeaway: {text: 'Plan now. *Don\'t panic.*', cta: 'Save this', doodle: OPR_END}},
      voice: {
        file: 'voice/opr.mp3',
        duration: oprCaptions.duration,
        words: oprCaptions.words,
        musicVolume: 0.3,
        transitions: ['fade', 'slide-up', 'mask-iris', 'zoom', 'wipe', 'push', 'clock-wipe', 'slide', 'wipe-diagonal', 'flip'],
        scenes: [
          sc('doodle', 0, {chapter: 'OPR now', doodle: 0}),
          sc('doodle', 1.40, {source: 'Example · RM400k loan, +0.25%', doodle: 1}),
          sc('counters', 4.28, {source: 'bnm.gov.my · MPS, 5 Nov 2026', override: {counters: {title: 'Right now, the *OPR* is', note: 'Bank Negara', items: [{label: 'Overnight Policy Rate', to: 2.75, suffix: '%', decimals: 2}]}}}),
          sc('doodle', 8.18, {source: 'bnm.gov.my · MPS, 5 Nov 2026', doodle: 2}),
          sc('compare', 10.16, {chapter: 'The forecast', source: 'The Star · NST · Nov 2026'}),
          sc('doodle', 14.24, {source: 'Forecast, not confirmed', doodle: 3}),
          sc('doodle', 16.04, {chapter: 'Your loan', doodle: 4}),
          sc('doodle', 18.94, {source: 'BNM Reference Rate Framework', doodle: 5}),
          sc('doodle', 22.56, {source: 'Example', doodle: 6}),
          sc('app', 25.78, {source: 'Example · own calculation', override: {app: {...c.app!, title: 'At *4.00%*', rows: c.app!.rows.slice(0, 2)}}}),
          sc('compare', 30.42, {source: 'Example · own calculation', override: {compare: {title: 'At *4.25%*', note: 'Example', before: {label: 'At 4.00%', value: 1910, text: 'RM1,910'}, after: {label: 'At 4.25%', value: 1968, text: 'RM1,968'}}}}),
          sc('bars', 35.62, {source: 'Example · own calculation', override: {bars: {...c.bars, title: 'About *RM58 more* a month'}}}),
          sc('counters', 38.84, {source: 'Example · 30 years, own calculation', override: {counters: {...c.counters!, title: 'Over the *whole loan*'}}}),
          sc('doodle', 42.54, {chapter: 'Fixed loans', source: 'Bank PDS · your letter of offer', doodle: 7}),
          sc('statement', 46.46, {chapter: 'What to do', source: 'bnm.gov.my · MPC dates 2027', stmt: 4}),
          sc('step', 49.22, {step: 0}),
          sc('step', 51.98, {step: 1}),
          sc('step', 53.56, {step: 2}),
          sc('takeaway', 55.0),
        ],
      },
    },
  });
}

{
  const base = videoPost('wed-post-3');
  const c = base.content;
  const statements: VideoContent['statements'] = [
    {title: '*Claude Code* did.', icon: 'robot'},
    {title: 'Runs on a *cloud computer*', body: 'So I don\'t need a laptop.', icon: 'cloud'},
    {title: '*Remotion*, the tool it uses', big: 'Free', body: 'for individuals and teams of up to 3.', icon: 'film'},
    {title: '*Claude Code* needs', big: 'Paid plan', body: 'A paid Claude plan.', icon: 'lock'},
    {title: 'Learn to *describe* what you want.', icon: 'chat'},
  ];
  POSTS.push({
    kind: 'video',
    id: 'wed-post-3-voice',
    props: {
      ...base,
      content: {...c, hook: 'This video? I didn\'t *edit* it.', statements, doodles: CC_DOODLES, steps: c.steps!.map((st, i) => ({...st, doodle: CC_STEP_DOODLES[i]}))},
      voice: {
        file: 'voice/claude-code.mp3',
        duration: ccCaptions.duration,
        words: ccCaptions.words,
        musicVolume: 0.28,
        transitions: ['fade', 'slide-up', 'zoom', 'push', 'mask-iris', 'wipe', 'slide', 'clock-wipe', 'wipe-diagonal', 'glitch'],
        scenes: [
          sc('doodle', 0, {chapter: 'The proof', doodle: 0}),
          sc('doodle', 2.58, {source: 'Made with Claude Code + Remotion', doodle: 1}),
          sc('gallery', 3.90, {source: 'My own posts · this week', override: {gallery: {...c.gallery!, title: 'Everything on my page *this week*'}}}),
          sc('counters', 6.48, {source: 'My output folder · 1 Dec 2026'}),
          sc('step', 10.70, {chapter: 'Set up', source: 'Claude app · Code tab', step: 0}),
          sc('doodle', 14.50, {source: 'code.claude.com/docs', doodle: 2}),
          sc('step', 17.76, {chapter: 'Rules', step: 1}),
          sc('checklist', 20.16, {override: {checklist: {title: 'My *rules*', items: ['My colours', 'Where the text goes', 'What kind of music']}}}),
          sc('doodle', 23.38, {source: 'code.claude.com/docs/en/memory', doodle: 3}),
          sc('step', 25.84, {chapter: 'Describe', step: 2}),
          sc('chat', 27.38, {source: 'My real prompt', override: {chat: {...c.chat!, messages: c.chat!.messages.slice(0, 2)}}}),
          sc('step', 32.28, {chapter: 'Approve + render', step: 3}),
          sc('terminal', 34.12, {source: 'Real render log', override: {terminal: {...c.terminal!, lines: c.terminal!.lines.slice(0, 3)}}}),
          sc('bars', 36.22, {chapter: 'Costs', source: 'My studio · 1 Dec 2026'}),
          sc('statement', 39.94, {source: 'remotion.dev/docs/license', stmt: 2}),
          sc('statement', 43.18, {source: 'claude.com/pricing', stmt: 3}),
          sc('compare', 45.28, {chapter: 'Takeaway', source: 'Example, not measured', override: {compare: {...c.compare!, title: 'No need to learn *editing*'}}}),
          sc('doodle', 47.54, {doodle: 4}),
          sc('takeaway', 49.72, {override: {takeaway: {text: 'Follow for my *full setup*', cta: 'Follow me', doodle: CC_END}}}),
        ],
      },
    },
  });
}
