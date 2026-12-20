import clinical from './gut.js';
import drugs from './gmed.js';
import { makeSystems } from '../makeSystems.js';

// GI already has independently authored Diseases Rapid and HY Words banks.
export const { patho: giPatho, pharm: giPharm } = makeSystems({
  id: 'gi', name: 'Gastroenterology', icon: '🍽️', clinical, drugs, fullPathology: true,
  prefixes: { patho: 'pgi', pharm: 'rgi' },
});
