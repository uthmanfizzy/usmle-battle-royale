import clinical from './reprotopics.js';
import drugs from './repmed.js';
import { makeSystems } from '../makeSystems.js';

export const {
  diseases: reproDiseases,
  patho: reproPatho,
  words: reproWords,
  pharm: reproPharm,
} = makeSystems({
  id: 'repro', name: 'Reproductive', icon: '🌸', clinical, drugs,
  prefixes: { diseases: 'drp', patho: 'prp', words: 'wrp', pharm: 'rrp' },
});
