import type {CarouselTemplateDef} from '../../src/engine/types';

/** Theme A carousel templates: four distinct visual styles (layouts per slide come from the content). */
export const PROPERTY_CAROUSEL_TEMPLATES: CarouselTemplateDef[] = [
  {id: 'pc1-editorial', theme: 'property', name: 'Editorial', style: 'editorial', background: 'blobs', accentVariant: 0, floatSeed: 'pc1'},
  {id: 'pc2-band', theme: 'property', name: 'Colour Band', style: 'band', background: 'dots', accentVariant: 1, floatSeed: 'pc2'},
  {id: 'pc3-numbered', theme: 'property', name: 'Numbered', style: 'numbered', background: 'grid', accentVariant: 1, floatSeed: 'pc3'},
  {id: 'pc4-card', theme: 'property', name: 'Card Stack', style: 'card', background: 'particles', accentVariant: 0, floatSeed: 'pc4'},
];
