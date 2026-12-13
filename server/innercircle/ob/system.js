'use strict';

const path = require('node:path');

// Obstetrics, printed pp. 391–466. Figure numbers use the PDF page index starting at 1.
module.exports = track => ({
  id: 'ob', name: 'Obstetrics', icon: '🤰', pages: [391, 466],
  sections: (track === 'clinical' ? [
    ['Maternal adaptations', 'physiology'],
    ['Early pregnancy loss', 'loss'],
    ['First-trimester complications', 'early'],
    ['Prenatal tests', 'screen'],
    ['Congenital infection patterns', 'infection'],
    ['Twins and fetal fluid balance', 'twins'],
    ['Fetal heart rate interpretation', 'tracing'],
    ['Hypertension and organ injury', 'pressure'],
    ['Bleeding before delivery', 'bleeding'],
    ['Labor and delivery emergencies', 'labor'],
    ['Fetal presentation and position', 'position'],
    ['Infants of diabetic mothers', 'diabetes'],
    ['Postpartum hemorrhage', 'hemorrhage'],
    ['Postpartum recovery and complications', 'recovery'],
    ['Liver, skin and drug complications', 'medical'],
  ] : [
    ['First-trimester complications', 'early'],
    ['Prenatal tests', 'screen'],
    ['Congenital infection patterns', 'infection'],
    ['Twins and fetal fluid balance', 'twins'],
    ['Fetal heart rate interpretation', 'tracing'],
    ['Hypertension and organ injury', 'pressure'],
    ['Bleeding before delivery', 'bleeding'],
    ['Labor and delivery emergencies', 'labor'],
    ['Infants of diabetic mothers', 'diabetes'],
    ['Postpartum hemorrhage', 'hemorrhage'],
    ['Postpartum recovery and complications', 'recovery'],
    ['Liver, skin and drug complications', 'medical'],
  ]).map(([title, file]) => [title, path.join(__dirname, track, file)]),
});
