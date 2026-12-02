/**
 * Line-art cartoon scenes for Wed 2 Dec 2026 (stage 952 × 820; step stages 952 × 640; end stages 952 × 360).
 * Each one acts out the line being said at that moment. `at` is in beats from the scene start.
 */
import type {DoodleSpec} from '../kit';

type Big = DoodleSpec & {big?: boolean};

// ------------------------------------------------------------------ OPR (property, 90 BPM: 1 beat = 0.67 s)
export const OPR_DOODLES: Big[] = [
  // 0  hook: "OPR naik?"
  {title: '*OPR naik?*', big: true, items: [
    {type: 'prop', name: 'dial', x: 400, y: 330, scale: 3.4, value: [0.3, 0.8], text: 'OPR', at: 0},
    {type: 'figure', x: 790, y: 720, scale: 1.5, poses: [{pose: 'stand', at: 0}, {pose: 'worried', at: 0.6}], moods: [{mood: 'neutral', at: 0}, {mood: 'surprised', at: 0.6}], at: 0.2},
    {type: 'stamp', text: 'naik', x: 400, y: 640, rotate: -8, size: 40, at: 1.1},
  ]},
  // 1  "your home loan might cost more next year"
  {title: 'Your home loan could cost *more*', items: [
    {type: 'prop', name: 'house', x: 290, y: 470, scale: 3, at: 0.1},
    {type: 'prop', name: 'bill', x: 300, y: 150, scale: 1.5, text: '+RM58', motion: 'float', accent: true, at: 0.7},
    {type: 'figure', x: 680, y: 740, scale: 1.6, poses: [{pose: 'stand', at: 0}, {pose: 'worried', at: 1.2}], moods: [{mood: 'neutral', at: 0}, {mood: 'worried', at: 1.2}], at: 0.4},
    {type: 'stamp', text: 'next year?', x: 690, y: 210, rotate: 6, size: 32, at: 1.6},
  ]},
  // 2  "Bank Negara kept it there in November"
  {title: 'Bank Negara *kept it* there', items: [
    {type: 'prop', name: 'bank', x: 250, y: 360, scale: 3, label: 'Bank Negara', labelSide: 'bottom', at: 0.1},
    {type: 'prop', name: 'dial', x: 700, y: 300, scale: 2.6, value: [0.5, 0.5], text: '2.75%', at: 0.6},
    {type: 'prop', name: 'calendar', x: 720, y: 640, scale: 1.4, text: '5 NOV', at: 1.0},
    {type: 'stamp', text: 'hold', x: 700, y: 470, rotate: -8, size: 40, at: 1.6},
  ]},
  // 3  "It's not confirmed yet"
  {title: 'It\'s *not confirmed* yet', items: [
    {type: 'figure', x: 476, y: 740, scale: 1.7, poses: [{pose: 'stand', at: 0}, {pose: 'shrug', at: 0.4}], mood: 'neutral', at: 0},
    {type: 'prop', name: 'question', x: 220, y: 280, scale: 1.5, motion: 'float', accent: true, at: 0.4},
    {type: 'prop', name: 'question', x: 740, y: 230, scale: 1.2, motion: 'float', at: 0.6},
    {type: 'stamp', text: 'forecast', x: 476, y: 150, rotate: -5, size: 40, at: 1.0},
  ]},
  // 4  "So what does that actually mean for you?"
  {title: 'So what does it mean *for you*?', items: [
    {type: 'figure', x: 300, y: 740, scale: 1.7, poses: [{pose: 'stand', at: 0}, {pose: 'think', at: 0.3}], mood: 'neutral', at: 0},
    {type: 'bubble', text: 'My monthly payment?', x: 640, y: 260, think: true, tail: 'left', width: 380, size: 34, at: 0.8},
    {type: 'prop', name: 'coin', x: 560, y: 560, scale: 0.9, motion: 'drop', at: 1.4},
    {type: 'prop', name: 'coin', x: 690, y: 600, scale: 0.9, motion: 'drop', at: 1.7},
    {type: 'prop', name: 'coin', x: 810, y: 560, scale: 0.9, motion: 'drop', at: 2.0},
  ]},
  // 5  "If your home loan is floating, your rate usually moves with it" (self-drawing chain)
  {title: 'Floating loan? It *moves with it*', items: [
    {type: 'prop', name: 'dial', x: 200, y: 150, scale: 1.6, value: [0.4, 0.7], text: 'OPR', at: 0},
    {type: 'text', text: 'OPR goes up', x: 200, y: 290, size: 30, at: 0.2},
    {type: 'arrow', from: [310, 170], to: [600, 210], bend: -40, dot: true, at: 0.6},
    {type: 'prop', name: 'bank', x: 720, y: 220, scale: 1.4, at: 0.9},
    {type: 'text', text: 'Bank rate (SBR)', x: 720, y: 350, size: 30, at: 1.0},
    {type: 'arrow', from: [660, 390], to: [330, 470], bend: -40, dot: true, at: 1.4},
    {type: 'prop', name: 'house', x: 220, y: 500, scale: 1.4, at: 1.7},
    {type: 'text', text: 'Your loan rate', x: 220, y: 630, size: 30, at: 1.8},
    {type: 'arrow', from: [330, 540], to: [610, 600], bend: 30, dot: true, at: 2.2},
    {type: 'prop', name: 'wallet', x: 720, y: 610, scale: 1.4, motion: 'shake', at: 2.5},
    {type: 'text', text: 'Monthly payment', x: 720, y: 740, size: 30, accent: true, at: 2.6},
  ]},
  // 6  "Say you have a 400,000 ringgit loan for 30 years"
  {title: 'Say your loan is *RM400k*', items: [
    {type: 'prop', name: 'house', x: 640, y: 380, scale: 3, label: 'RM400,000', labelSide: 'top', at: 0},
    {type: 'figure', x: 230, y: 740, scale: 1.6, poses: [{pose: 'stand', at: 0}, {pose: 'present', at: 0.6}], mood: 'happy', hold: 'key', at: 0.3},
    {type: 'prop', name: 'calendar', x: 820, y: 680, scale: 1.1, text: '30 YRS', at: 1.0},
    {type: 'stamp', text: 'example', x: 230, y: 160, rotate: -6, size: 28, at: 1.4},
  ]},
  // 7  "If your loan is fixed, you're fine until the fixed period ends"
  {title: 'Loan *fixed*? You\'re fine', items: [
    {type: 'prop', name: 'rain', x: 476, y: 250, scale: 2.4, at: 0},
    {type: 'prop', name: 'umbrella', x: 476, y: 400, scale: 2.6, accent: true, label: 'Fixed rate', labelSide: 'right', at: 0.2},
    {type: 'figure', x: 476, y: 760, scale: 1.3, poses: [{pose: 'stand', at: 0}, {pose: 'relax', at: 0.6}], mood: 'calm', at: 0.4},
    {type: 'text', text: 'until the fixed period ends', x: 476, y: 812, size: 36, serif: true, accent: true, at: 1.6},
  ]},
];

export const OPR_STEP_DOODLES: DoodleSpec[] = [
  {title: '', items: [
    {type: 'figure', x: 260, y: 600, scale: 1.4, poses: [{pose: 'hold', at: 0}], mood: 'neutral', hold: 'magnifier', at: 0},
    {type: 'prop', name: 'doc', x: 640, y: 300, scale: 2.6, text: 'Floating?', at: 0.2},
    {type: 'text', text: 'letter of offer', x: 640, y: 470, size: 30, serif: true, accent: true, at: 0.8},
  ]},
  {title: '', items: [
    {type: 'figure', x: 240, y: 600, scale: 1.4, poses: [{pose: 'talk', at: 0}], mood: 'neutral', hold: 'phone', at: 0},
    {type: 'bubble', text: 'What\'s my rate?', x: 560, y: 150, tail: 'left', width: 340, size: 34, at: 0.3},
    {type: 'prop', name: 'bank', x: 760, y: 430, scale: 1.7, at: 0.5},
  ]},
  {title: '', items: [
    {type: 'figure', x: 260, y: 600, scale: 1.4, poses: [{pose: 'present', at: 0}], mood: 'happy', at: 0},
    {type: 'prop', name: 'piggy', x: 650, y: 420, scale: 2.6, at: 0.1},
    {type: 'prop', name: 'coin', x: 650, y: 160, scale: 0.9, motion: 'drop', at: 0.4},
    {type: 'prop', name: 'coin', x: 720, y: 130, scale: 0.8, motion: 'drop', at: 0.8},
  ]},
];

export const OPR_END: DoodleSpec = {title: '', items: [
  {type: 'figure', x: 476, y: 345, scale: 1.0, poses: [{pose: 'stand', at: 0}, {pose: 'wave', at: 0.3}], mood: 'happy', at: 0},
]};

// ------------------------------------------------------------------ Claude Code (digital, 122 BPM: 1 beat = 0.49 s)
export const CC_DOODLES: Big[] = [
  // 0  hook: "This video? I didn't edit it."
  {title: 'This video? I didn\'t *edit* it.', big: true, items: [
    {type: 'figure', x: 300, y: 740, scale: 1.6, poses: [{pose: 'hold', at: 0}], mood: 'calm', hold: 'phone', at: 0},
    {type: 'prop', name: 'film', x: 690, y: 330, scale: 2.4, motion: 'float', at: 0.3},
    {type: 'stamp', text: 'not me', x: 690, y: 560, rotate: -8, size: 40, at: 1.2},
  ]},
  // 1  "Claude Code did."
  {title: '*Claude Code* did.', items: [
    {type: 'prop', name: 'bulb', x: 140, y: 250, scale: 1.3, accent: true, label: 'my idea', labelSide: 'bottom', at: 0},
    {type: 'prop', name: 'conveyor', x: 476, y: 260, scale: 3.2, at: 0.3},
    {type: 'prop', name: 'film', x: 820, y: 250, scale: 1.3, motion: 'bounce', at: 0.6},
    {type: 'prop', name: 'phone', x: 476, y: 600, scale: 2, text: '</>', at: 0.9},
    {type: 'arrow', from: [476, 480], to: [476, 360], bend: 0, dashed: true, at: 1.2},
  ]},
  // 2  "It runs on a cloud computer, so I don't need a laptop."
  {title: 'Runs on a *cloud computer*', items: [
    {type: 'prop', name: 'cloud', x: 476, y: 210, scale: 3.2, at: 0},
    {type: 'prop', name: 'server', x: 476, y: 230, scale: 1.1, at: 0.3},
    {type: 'prop', name: 'phone', x: 220, y: 600, scale: 1.8, label: 'my phone', labelSide: 'right', at: 0.6},
    {type: 'arrow', from: [240, 480], to: [400, 330], bend: -30, dashed: true, at: 0.9},
    {type: 'prop', name: 'laptop', x: 720, y: 610, scale: 2, at: 1.3},
    {type: 'prop', name: 'cross', x: 720, y: 610, scale: 1.6, accent: true, at: 1.7},
    {type: 'stamp', text: 'no laptop', x: 720, y: 770, rotate: -6, size: 30, at: 2.0},
  ]},
  // 3  "It saves that and follows it every time."
  {title: 'Saved once, *used every time*', items: [
    {type: 'prop', name: 'list', x: 210, y: 400, scale: 2.4, label: 'my rules', labelSide: 'top', at: 0},
    {type: 'arrow', from: [330, 330], to: [600, 160], bend: -30, dot: true, at: 0.5},
    {type: 'arrow', from: [330, 400], to: [600, 410], bend: 0, dot: true, at: 0.7},
    {type: 'arrow', from: [330, 470], to: [600, 660], bend: 30, dot: true, at: 0.9},
    {type: 'prop', name: 'film', x: 740, y: 160, scale: 1.4, at: 0.8},
    {type: 'prop', name: 'film', x: 740, y: 410, scale: 1.4, at: 1.0},
    {type: 'prop', name: 'film', x: 740, y: 660, scale: 1.4, at: 1.2},
    {type: 'text', text: 'every video', x: 740, y: 790, size: 34, serif: true, accent: true, at: 1.5},
  ]},
  // 4  "You need to learn how to describe what you want."
  {title: 'Learn to *describe* what you want', items: [
    {type: 'figure', x: 230, y: 740, scale: 1.6, poses: [{pose: 'talk', at: 0}], mood: 'happy', at: 0},
    {type: 'bubble', text: 'Calm music, big text, 30 seconds', x: 600, y: 200, tail: 'left', width: 420, size: 32, at: 0.4},
    {type: 'arrow', from: [600, 360], to: [700, 520], bend: -30, dot: true, at: 1.0},
    {type: 'prop', name: 'clapper', x: 720, y: 620, scale: 1.8, motion: 'bounce', at: 1.3},
  ]},
];

export const CC_STEP_DOODLES: DoodleSpec[] = [
  {title: '', items: [
    {type: 'figure', x: 240, y: 600, scale: 1.4, poses: [{pose: 'hold', at: 0}], mood: 'happy', hold: 'phone', at: 0},
    {type: 'prop', name: 'phone', x: 650, y: 300, scale: 3, text: 'Code', at: 0.2},
    {type: 'arrow', from: [850, 120], to: [740, 270], bend: 20, dot: true, at: 0.8},
  ]},
  {title: '', items: [
    {type: 'figure', x: 240, y: 600, scale: 1.4, poses: [{pose: 'present', at: 0}], mood: 'happy', hold: 'pencil', at: 0},
    {type: 'prop', name: 'list', x: 650, y: 310, scale: 2.8, at: 0.2},
  ]},
  {title: '', items: [
    {type: 'figure', x: 230, y: 600, scale: 1.4, poses: [{pose: 'talk', at: 0}], mood: 'happy', hold: 'phone', at: 0},
    {type: 'bubble', text: 'Softer music, bigger text', x: 610, y: 190, tail: 'left', width: 400, size: 32, at: 0.3},
  ]},
  {title: '', items: [
    {type: 'figure', x: 230, y: 600, scale: 1.4, poses: [{pose: 'stand', at: 0}, {pose: 'thumbsup', at: 0.6}], mood: 'happy', at: 0},
    {type: 'prop', name: 'storyboard', x: 650, y: 280, scale: 3, at: 0.1},
    {type: 'stamp', text: 'approved', x: 650, y: 520, rotate: -7, size: 34, at: 1.2},
  ]},
];

export const CC_END: DoodleSpec = {title: '', items: [
  {type: 'figure', x: 476, y: 345, scale: 1.0, poses: [{pose: 'stand', at: 0}, {pose: 'wave', at: 0.3}], mood: 'happy', at: 0},
]};
