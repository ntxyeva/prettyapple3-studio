import type {CarouselTemplateDef} from '../../src/engine/types';

/** Theme B carousel templates: four distinct visual styles (layouts per slide come from the content). */
export const DIGITAL_CAROUSEL_TEMPLATES: CarouselTemplateDef[] = [
  {id: 'dc1-editorial', theme: 'digital', name: 'Editorial', style: 'editorial', background: 'dots', accentVariant: 0, floatSeed: 'dc1'},
  {id: 'dc2-band', theme: 'digital', name: 'Colour Band', style: 'band', background: 'grid', accentVariant: 1, floatSeed: 'dc2'},
  {id: 'dc3-numbered', theme: 'digital', name: 'Numbered', style: 'numbered', background: 'particles', accentVariant: 0, floatSeed: 'dc3'},
  {id: 'dc4-card', theme: 'digital', name: 'Card Stack', style: 'card', background: 'blobs', accentVariant: 1, floatSeed: 'dc4'},
];
