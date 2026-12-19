import clinical from './immune.js';
import drugs from './imed.js';
import { makeSystems } from '../makeSystems.js';

export const {
  diseases: immunoDiseases,
  patho: immunoPatho,
  words: immunoWords,
  pharm: immunoPharm,
} = makeSystems({
  id: 'immuno', name: 'Immunology', icon: '🛡️', clinical, drugs,
  prefixes: { diseases: 'dim', patho: 'pim', words: 'wim', pharm: 'rim' },
});
