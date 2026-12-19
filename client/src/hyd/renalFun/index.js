import clinical from './kidney.js';
import drugs from './rmed.js';
import { makeSystems } from '../makeSystems.js';

export const {
  diseases: renalDiseases,
  patho: renalPatho,
  words: renalWords,
  pharm: renalPharm,
} = makeSystems({
  id: 'renal', name: 'Renal', icon: '🫘', clinical, drugs,
  prefixes: { diseases: 'drn', patho: 'prn', words: 'wrn', pharm: 'rrn' },
});
