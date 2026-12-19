import clinical from './glands.js';
import drugs from './emed.js';
import { makeSystems } from '../makeSystems.js';

export const {
  diseases: endoDiseases,
  patho: endoPatho,
  words: endoWords,
  pharm: endoPharm,
} = makeSystems({
  id: 'endo', name: 'Endocrinology', icon: '🦋', clinical, drugs,
  prefixes: { diseases: 'den', patho: 'pen', words: 'wen', pharm: 'ren' },
});
