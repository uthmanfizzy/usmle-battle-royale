'use strict';

const path = require('node:path');

// Gynecology & Reproductive Health, printed pp. 320–390. Reuse Rapid Recall figures.
module.exports = track => ({
  id: 'gyn', name: 'Gynecology', icon: '🌸', pages: [320, 390],
  sections: (track === 'clinical' ? [
    ['Primary amenorrhea and development', 'primary'],
    ['Loss of menstrual cycles', 'secondary'],
    ['Androgen excess', 'androgen'],
    ['Infertility investigations', 'fertility'],
    ['Acute pelvic pain', 'pain'],
    ['Uterine bleeding and pelvic pressure', 'uterus'],
    ['Menstrual symptoms and menopause', 'cycles'],
    ['Breast masses and discharge', 'breast'],
    ['Breast inflammation and lactation', 'lactation'],
    ['Ovarian masses and treatment complications', 'adnexa'],
    ['Vulvar and periurethral disease', 'lower'],
    ['Childhood bleeding and discharge', 'child'],
    ['Pubertal timing', 'puberty'],
    ['Contraceptive effects and selection', 'contraception'],
    ['Male reproductive findings', 'male'],
  ] : [
    ['Primary amenorrhea and development', 'primary'],
    ['Loss of menstrual cycles', 'secondary'],
    ['Androgen excess', 'androgen'],
    ['Infertility investigations', 'fertility'],
    ['Acute pelvic pain', 'pain'],
    ['Uterine bleeding and pelvic pressure', 'uterus'],
    ['Menstrual symptoms and menopause', 'cycles'],
    ['Breast masses and discharge', 'breast'],
    ['Breast inflammation and lactation', 'lactation'],
    ['Ovarian masses and treatment complications', 'adnexa'],
    ['Vulvar and periurethral disease', 'lower'],
    ['Contraceptive effects and selection', 'contraception'],
  ]).map(([title, file]) => [title, path.join(__dirname, track, file)]),
});
