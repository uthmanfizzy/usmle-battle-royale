'use strict';

const path = require('node:path');

// Dermatology, printed pp. 723–787. Figure numbers are relative to the PDF.
const sections = [
  ['Skin and soft tissue infections', 'infection'],
  ['Superficial fungal disorders', 'fungal'],
  ['Eczema and contact reactions', 'eczema'],
  ['Scaly and lichenoid eruptions', 'scale'],
  ['Follicular and facial eruptions', 'follicles'],
  ['Blistering diseases', 'blisters'],
  ['Acute widespread eruptions', 'acute'],
  ['Hair and pigment changes', 'hair'],
  ['Papules, cysts and nodules', 'nodules'],
  ['Vascular lesions and purpura', 'vascular'],
  ['Sun damage and skin tumors', 'cancer'],
  ['Neonatal eruptions', 'newborn'],
  ['Birthmarks and infant skin', 'birthmarks'],
  ['Itch, infestations and mimics', 'itch'],
  ['Ulcers and postoperative wounds', 'wound'],
];

const challenges = [
  ['Skin and soft tissue infections', 'infection'],
  ['Superficial fungal disorders', 'fungal'],
  ['Eczema and contact reactions', 'eczema'],
  ['Scaly and lichenoid eruptions', 'scale'],
  ['Blistering diseases', 'blisters'],
  ['Acute widespread eruptions', 'acute'],
  ['Vascular lesions and purpura', 'vascular'],
  ['Sun damage and skin tumors', 'cancer'],
  ['Birthmarks and infant skin', 'birthmarks'],
  ['Itch, infestations and mimics', 'itch'],
  ['Ulcers and postoperative wounds', 'wound'],
  ['Burns and inhalation injury', 'burns'],
];

module.exports = track => {
  const challenge = track === 'challenge';
  return {
    id: 'derm', name: 'Dermatology', icon: '🧴', pages: [723, 787],
    sections: (challenge ? challenges : sections).map(([title, file]) => [
      title, path.join(__dirname, challenge ? 'challenge' : '', file),
    ]),
  };
};
