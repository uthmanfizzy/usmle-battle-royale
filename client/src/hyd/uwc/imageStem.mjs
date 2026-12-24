// Illustrated originals may repeat part or all of the vignette after the
// question. Drop only a verbatim repeat, never new findings or table rows.
function withoutRepeatedText(source) {
  const question = source.indexOf('?');
  if (question < 0) return source;
  const tail = source.slice(question + 1).trim();
  const before = source.slice(0, question + 1);
  if (tail === before || (tail.length >= 30 && !tail.includes('?') && before.includes(tail))) return before;
  return source;
}

// Keep the source's observations and figure references. The authored text
// may name the finding the student is meant to identify in the figure.
function shorten(source) {
  const text = withoutRepeatedText(source)
    .replace(/\b(?:comes to|presents to|is brought to|is seen in) (?:the )?(?:physician(?:'s office)?|office|clinic|emergency department|emergency room|hospital) (?:because of|with|complaining of) /gi, 'presents with ')
    .replace(/\bis evaluated because of /gi, 'presents with ')
    .replace(/\bis performed and (?:is )?shown in the image below\s*:/gi, 'is shown below.')
    .replace(/\bWhich of the following is the most likely /g, 'What is the most likely ');

  if (text.split(/\s+/).length <= 45) return text;
  return text
    .replace(/\b(?:presents with|has) (?:a|an) (\d+[- ](?:hour|day|week|month|year)) history of /gi, 'has $1 of ')
    .replace(/\bhas (\d+)[- ](hour|day|week|month|year) of /g, (_, n, unit) => 'has ' + n + ' ' + unit + (n === '1' ? '' : 's') + ' of ')
    .replace(/\b(for|over|during) the (?:past|last) (?=\d)/gi, '$1 ')
    .replace(/\b(?:On physical examination, |On examination, )/g, 'On exam, ')
    .replace(/\bPhysical examination (?:of the patient )?(?:shows|reveals|demonstrates) /g, 'Exam: ')
    .replace(/\bLaboratory (?:studies|tests|results) (?:show|reveal|demonstrate) /g, 'Labs: ')
    .replace(/\b(?:His |Her |The patient's )?(?:blood pressure|Blood pressure) is (?=\d)/g, 'BP ')
    .replace(/\b(?:His |Her |The patient's )?(?:heart rate|Heart rate|pulse|Pulse) is (?=\d)/g, 'HR ')
    .replace(/\b(?:His |Her |The patient's )?(?:respiratory rate|Respiratory rate|respirations|Respirations) (?:is|are) (?=\d)/g, 'RR ')
    .replace(/\b(?:His |Her |The patient's )?(?:temperature|Temperature) is (?=\d)/g, 'Temp ')
    .replace(/\b(?:His|Her) (?:past )?medical history is (?:significant|notable|remarkable) for /g, 'History: ')
    .replace(/\b(?:He|She) (?:has (?:a )?(?:past )?medical history of|has a history of) /g, 'History: ')
    .replace(/\b(?:He|She) (?:has no history of|denies a history of) /g, 'No history of ')
    .replace(/\b(?:A|An) (photomicrograph|photograph|image) of ([^.!?\n]+?) is shown (?:below|in the exhibit)\./g, 'Shown: $1 of $2.')
    .replace(/\bWhich of the following (?=[a-z]+ (?:is|are|would|will|most|best)\b)/g, 'Which ');
}

// Reattach only exact phrases already present in the original. Never copy
// missing clue text into the question. Keep notes behind the answer gate.
function annotate(text, notes) {
  const phrases = Object.keys(notes || {}).filter(Boolean).sort((a, b) => b.length - a.length);
  if (!phrases.length || text.includes('**')) return text;
  const pattern = phrases.map(p => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
  return text.replace(new RegExp('(?<![\\p{L}\\d])(?:' + pattern + ')(?![\\p{L}\\d])', 'gu'), '**$&**');
}

export function withSourceImage(c, orig) {
  if (!orig?.images?.some(url => typeof url === 'string' && url.trim())) {
    return c.requiresFigure ? null : c;
  }
  // Only opt into a hand-edited stem after checking it against the original
  // for missing facts and image spoilers. Keep the linked figure and choices.
  if (c.reviewedImageStem) return c;
  const source = orig.imageStem?.trim();
  if (!source) return c.requiresFigure ? c : null;
  const text = shorten(source);
  // Split only a recognizable final prompt. When the boundary is uncertain
  // keep the entire question intact and suppress the separate authored ask.
  const prompt = /(?:^|[.!:\n]\s*)(?:What|Which|Where|When|How|Why|Who|In which|Based on)\b[^?.!\n]*\?$/u.exec(text);
  const split = prompt ? prompt.index + prompt[0].search(/[A-Z]/) : 0;
  const body = split ? text.slice(0, split).trim() : text;
  const ask = split ? text.slice(split) : '';
  return { ...c, sourceImage: true, s: annotate(body, c.w), ask };
}
