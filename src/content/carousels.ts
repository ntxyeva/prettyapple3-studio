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
  // ---- 2026-11-29 (Sun) 5:30 PM ----
  // Sources: MOF Budget 2027 Tax Measures (Appendix 16, loan agreement 0.5%),
  // Hong Leong Bank "Buy a House Part 1" (MOT tiers, loan agreement 0.5%).
  {
    id: 'post-2-2026-11-29',
    theme: 'property',
    slides: [
      {
        kicker: 'First Home Maths',
        title: 'Stamp duty on your first home: *RM0?*',
        body: 'What you pay, what is exempt, and what may change from 2027. Swipe ->',
      },
      {
        kicker: 'Transfer (MOT)',
        title: 'Stamp duty on the transfer',
        body: 'Charged in tiers, not one flat rate:',
        bullets: [
          '1% on the first RM100,000',
          '2% on the next RM400,000 (up to RM500,000)',
          '3% on the next RM500,000 (up to RM1 million)',
          '4% on anything above RM1 million',
        ],
      },
      {
        kicker: 'Loan Agreement',
        title: 'Stamp duty on your home loan',
        stat: {value: '0.5%', label: 'of the loan amount'},
        body: 'Paid when you sign the loan agreement, on top of the transfer duty.',
      },
      {
        kicker: 'Worked Example',
        title: 'A *RM450,000* home with a 90% loan',
        bullets: [
          'Transfer: RM1,000 + RM7,000 = RM8,000',
          'Loan of RM405,000 x 0.5% = RM2,025',
          'Total stamp duty: RM10,025',
        ],
        body: 'Without any exemption.',
      },
      {
        kicker: 'First-Home Exemption',
        title: 'It can be *RM0*',
        stat: {value: '100%', label: 'exempt on transfer + loan agreement'},
        bullets: [
          'Malaysian citizens',
          'First residential home',
          'Priced up to RM500,000',
          'SPA signed by 31 Dec 2027',
        ],
      },
      {
        kicker: 'Budget 2027 Proposal',
        title: 'What may change from 2027',
        bullets: [
          'Up to RM500,000: still 100% exempt',
          'Up to RM750,000: 100% on the first RM500,000, 50% on the rest',
          'For SPAs signed 1 Jan 2027 to 31 Dec 2030',
          'Still a proposal: confirm with your lawyer',
        ],
        footnote:
          'Figures as of November 2026. Sources: MOF Budget 2027 Tax Measures, Hong Leong Bank. General info, not financial or legal advice.',
      },
    ],
  },
];
