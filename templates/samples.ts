import type {CarouselContent, VideoContent} from '../src/engine/types';

/**
 * Placeholder content used ONLY to test-render templates. Numbers here are made up and
 * labelled "Example"; station names are placeholders. Never publish these.
 */
export const SAMPLE_DIGITAL_VIDEO: VideoContent = {
  theme: 'digital',
  kicker: 'Template test',
  hook: 'Let an *AI agent* do the _boring_ part',
  steps: [
    {title: 'Write one clear prompt', detail: 'Say the goal, the input and the format you want back.', icon: 'chat'},
    {title: 'Let the agent work', detail: 'It reads, sorts and drafts while you do something else.', icon: 'robot'},
    {title: 'Check and send', detail: 'Read it once, fix anything wrong, then send.', icon: 'check'},
  ],
  chat: {title: 'Ask it like a *colleague*', messages: [
    {from: 'user', text: 'Sort these 40 emails by urgency'}, {from: 'bot', text: '6 need a reply today. Drafts ready ✓'},
    {from: 'user', text: 'Send me the list'}, {from: 'bot', text: 'Done. Sent to your notes.'},
  ]},
  terminal: {title: 'One command, *whole job*', lines: [
    {text: 'agent run sort-inbox', type: 'cmd'}, {text: 'reading 40 emails...', type: 'out'}, {text: '✓ 6 urgent, 34 later', type: 'ok'},
  ]},
  flow: {title: 'How the agent *works*', nodes: [{label: 'Your prompt', icon: 'chat'}, {label: 'Agent plans', icon: 'robot'}, {label: 'Tools run', icon: 'bolt'}, {label: 'You review', icon: 'check'}]},
  bars: {title: 'Time saved per week', note: 'Example', data: [
    {label: 'Emails', value: 3, display: {suffix: 'h'}}, {label: 'Notes', value: 2, display: {suffix: 'h'}}, {label: 'Reports', value: 4, display: {suffix: 'h'}},
  ]},
  line: {title: 'Tasks done *per day*', note: 'Example', points: [4, 5, 5, 7, 9, 10, 12], labels: ['Mon', 'Wed', 'Fri', 'Sun']},
  donut: {title: 'Where your time *goes*', note: 'Example', segments: [{label: 'Admin', value: 45}, {label: 'Deep work', value: 35}, {label: 'Meetings', value: 20}], center: {to: 45, suffix: '%'}, centerLabel: 'admin'},
  compare: {title: 'Before vs *after*', note: 'Example', before: {label: 'By hand', value: 180, text: '3 hours'}, after: {label: 'With an agent', value: 5, text: '5 min'}},
  counters: {title: 'This week', note: 'Example', items: [{label: 'Hours saved', to: 9}, {label: 'Tasks automated', to: 14}]},
  checklist: {title: 'Before you trust it', items: ['Check the facts', 'Remove private data', 'Read it once']},
  takeaway: {text: 'Let AI do the _first draft_', cta: 'Follow for more'},
};

export const SAMPLE_PROPERTY_VIDEO: VideoContent = {
  theme: 'property',
  kicker: 'Template test',
  hook: 'What a home *really* costs',
  flow: {title: 'The buying *steps*', nodes: [{label: 'Offer', icon: 'doc'}, {label: 'Loan approved', icon: 'bank'}, {label: 'SPA signed', icon: 'key'}, {label: 'Keys', icon: 'house'}]},
  bars: {title: 'Cost by item', note: 'Example', data: [
    {label: 'Deposit', value: 40, display: {prefix: 'RM', suffix: 'k'}}, {label: 'Fees', value: 12, display: {prefix: 'RM', suffix: 'k'}}, {label: 'Reno', value: 20, display: {prefix: 'RM', suffix: 'k'}},
  ]},
  line: {title: 'Price trend', note: 'Example', points: [400, 410, 405, 420, 430, 445], labels: ['Y1', 'Y3', 'Y5']},
  donut: {title: 'Where the money *goes*', note: 'Example', segments: [{label: 'Deposit', value: 60}, {label: 'Fees', value: 15}, {label: 'Moving in', value: 25}], center: {to: 72, prefix: 'RM', suffix: 'k'}, centerLabel: 'upfront'},
  compare: {title: 'Area A vs *Area B*', note: 'Example', before: {label: 'Area A', value: 600, text: 'RM600k'}, after: {label: 'Area B', value: 450, text: 'RM450k'}},
  counters: {title: 'Upfront cash', note: 'Example', items: [{label: 'Deposit', to: 40000, prefix: 'RM'}, {label: 'Fees', to: 12000, prefix: 'RM'}]},
  route: {title: 'On the *line*', lineName: 'Example line', stations: [{name: 'Station A'}, {name: 'Station B'}, {name: 'Station C', highlight: true}, {name: 'Station D'}], note: 'Schematic'},
  app: {title: 'Run the *numbers*', screen: 'Loan calculator', note: 'Example', rows: [{label: 'Price', value: 'RM450,000'}, {label: 'Loan (90%)', value: 'RM405,000'}, {label: 'Monthly', value: 'RM1,900', strong: true}]},
  checklist: {title: 'Before you sign', items: ['Check the title', 'Read the SPA', 'Know your DSR']},
  takeaway: {text: 'Do the *maths first*', cta: 'Save this'},
  footnote: 'Template test with example figures only.',
};

export const SAMPLE_DIGITAL_CAROUSEL: CarouselContent = {
  theme: 'digital',
  footnote: 'Template test with example figures only.',
  slides: [
    {layout: 'hook', kicker: 'Template test', title: 'Make AI do your *weekly admin*', sub: 'Swipe for the 6-step setup ->'},
    {layout: 'big-number', title: 'Time you could save', value: '5h', caption: 'per week (example)'},
    {layout: 'comparison', title: 'Before vs after', left: {label: 'By hand', value: '3 hrs'}, right: {label: 'With AI', value: '5 min'}, caption: 'Example timing'},
    {layout: 'step-list', title: 'The setup', steps: ['Pick one task', 'Write one prompt', 'Check the result']},
    {layout: 'chart', title: 'Hours saved (example)', data: [{label: 'Email', value: 3}, {label: 'Notes', value: 2}, {label: 'Reports', value: 4}]},
    {layout: 'flow', title: 'How it flows', nodes: [{label: 'Prompt', icon: 'chat'}, {label: 'Agent', icon: 'robot'}, {label: 'You check', icon: 'check'}]},
    {layout: 'quote', title: 'Copy this prompt', quote: 'Sort these by urgency and draft replies.'},
  ],
};

export const SAMPLE_PROPERTY_CAROUSEL: CarouselContent = {
  theme: 'property',
  footnote: 'Template test with example figures only.',
  slides: [
    {layout: 'hook', kicker: 'Template test', title: 'The *real* cost of a first home', sub: 'Swipe for the maths ->'},
    {layout: 'big-number', title: 'Cash before keys', value: 'RM60k', caption: 'Example only'},
    {layout: 'donut', title: 'Where it goes', segments: [{label: 'Deposit', value: 60}, {label: 'Fees', value: 15}, {label: 'Moving', value: 25}], center: 'RM60k'},
    {layout: 'chart', title: 'By item (example)', data: [{label: 'Deposit', value: 40}, {label: 'Fees', value: 12}, {label: 'Reno', value: 20}]},
    {layout: 'route', title: 'Near the line', lineName: 'Example line', stations: [{name: 'Station A'}, {name: 'Station B', highlight: true}, {name: 'Station C'}]},
    {layout: 'checklist', title: 'Before you sign', items: ['Check the title', 'Read the SPA', 'Know your DSR']},
    {layout: 'comparison', title: 'Rent vs buy', left: {label: 'Rent', value: 'RM1.6k'}, right: {label: 'Buy', value: 'RM1.9k'}, caption: 'Example monthly cost'},
  ],
};
