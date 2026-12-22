// An authored summary can include the interpretation of a scan, tracing or
// diagram, even without saying "image shows". Start from the source instead
// of trying to recognize (and delete) findings with a list of medical terms.
function shorten(text) {
  return text
    .replace(/\b(?:comes to the (?:physician|office)|is brought to the (?:physician|office)|is evaluated) because of /gi, 'presents with ')
    .replace(/\bis performed and (?:is )?shown in the image below\s*:/gi, 'is shown below.')
    .replace(/\bWhich of the following is the most likely /g, 'What is the most likely ');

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
