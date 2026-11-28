import {SlideProps} from '../carousel/Slide';

export type Carousel = {
  id: string; // composition ids become `${id}-slide-01`, `${id}-slide-02`, ...
  theme: SlideProps['theme'];
  slides: Omit<SlideProps, 'theme' | 'index' | 'total'>[];
};

// Each slide becomes its own <Still> composition. Add daily carousels here.
// Use only figures verified against official or bank sources (see CLAUDE.md section 7).
export const carousels: Carousel[] = [
  {
    id: 'sample-digital',
    theme: 'digital',
    slides: [
      {kicker: 'AI How-To', title: 'Make AI write your *weekly plan*', body: 'A 2-minute routine for busy weeks. Swipe ->'},
      {
        kicker: 'Step 1',
        title: 'Dump everything',
        bullets: ['Open any free AI chat app', 'List every task on your mind', 'No order, no editing'],
      },
      {
        kicker: 'Step 2',
        title: 'Ask for a plan',
        body: 'Prompt: "Sort these into Mon-Fri, hardest tasks in the morning."',
        footnote: 'Sample render - pipeline test.',
      },
    ],
  },
  {
    id: 'sample-property',
    theme: 'property',
    slides: [
      {kicker: 'Homebuyer Basics', title: 'Costs to plan for *before* you buy', body: 'Beyond the down payment. Swipe ->'},
      {
        kicker: 'Upfront',
        title: 'Legal and stamp duty',
        bullets: ['SPA legal fees', 'MOT stamp duty', 'Loan agreement stamp duty'],
        footnote: 'Sample render - pipeline test.',
      },
    ],
  },
];
