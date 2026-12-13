'use strict';

const path = require('node:path');

module.exports = track => ({
  id: 'micro', name: 'Microbiology & Infectious Disease', icon: '🦠', pages: [1028, 1092],
  sections: [
    ['Pediatric airway infections', 'airway'],
    ['Pulmonary syndromes', 'lung'],
    ['Skin and lymph nodes', 'skin'],
    ['Vector-borne illness', 'vector'],
    ['Fungal infections', 'fungi'],
    ['Parasites', 'parasites'],
    ['Viral rashes', 'rash'],
    ['HIV and immunosuppression', 'immune'],
    ['Infectious diarrhea', 'bowel'],
    ['Sexually transmitted infections', 'sti'],
    ['Newborn and maternal infections', 'newborn'],
    ['Systemic infections and complications', 'systemic'],
  ].map(([title, file]) => [title, path.join(__dirname, track === 'rapid' ? 'clinical' : track, file)]),
});
