// The private bank is imported at runtime. Shorten stock wording only,
// without ranking findings by the answer or dropping clinical sentences.
export function conciseStem(stem) {
  if (!stem) return stem;
  return stem.split('\n').map(line => {
    if (line.includes('|')) return line;
    return line
      .replace(/^An? (\d+)-(year|month|week|day|hour)-old\b/i, (_, age, unit) =>
        age + ({ year: 'y', month: 'mo', week: 'wk', day: 'd', hour: 'h' })[unit.toLowerCase()])
      .replace(/\b(?:is brought|comes|presents) to the emergency department because of /gi, 'presents to the ED with ')
      .replace(/\b(?:is brought|comes|presents) to (?:the|your) (?:physician|office|clinic) because of /gi, 'presents with ')
      .replace(/\b(?:a |an )?(\d+)-(day|week|month|year|hour) history of /gi, (_, n, unit) =>
        n + ' ' + unit + (n === '1' ? '' : 's') + ' of ')
      .replace(/\b(?:His|Her|The patient's) (?:past )?medical history is significant for /g, 'History includes ')
      .replace(/\b(?:His|Her|The patient's) current medications include /g, 'Medications include ')
      .replace(/\bPhysical examination (?:shows|reveals) /g, 'Exam shows ')
      .replace(/\bLaboratory (?:studies|tests) (?:show|reveal) /g, 'Labs show ')
      .replace(/\bblood pressure is (?=\d)/gi, 'BP ')
      .replace(/\b(?:heart|respiratory) rate is (?=\d)/gi, m => /^heart/i.test(m) ? 'HR ' : 'RR ')
      .replace(/\b(?:He|She|The patient) has a history of /g, 'History includes ')
      .replace(/\b(?:He|She|The patient) denies /g, 'Denies ')
      .replace(/\b(?:He|She|The patient) reports /g, 'Reports ')
      .replace(/\b(?:He|She|The patient) has been taking /g, 'Has been taking ')
      .replace(/\b(?:His|Her) temperature is (?=\d)/g, 'Temp ')
      .replace(/\bWhich of the following is the most likely (diagnosis|cause|mechanism|explanation|complication|outcome)\?/g, 'Most likely $1?')
      .replace(/\bWhich of the following is the most appropriate next step in management\?/g, 'Best next step in management?')
      .replace(/\bWhich of the following is the most likely /g, 'What is the most likely ')
      .replace(/\bWhich of the following is the most appropriate /g, 'What is the most appropriate ')
      .replace(/\bWhich of the following (?=[a-z]+ (?:is|are|would|will|best|most|should|can|could)\b)/g, 'Which ')
      .replace(/([.!]) +((?:Which|What|How|Why|Most likely|Best next) [^?]+\?)$/, '$1\n$2');
  }).join('\n');
}
