// Pass only what the learner reads before answering. Never send the text
// to the tracker. A missing transcription contributes to the total only.
export function wordCount(prompt) {
  const text = (Array.isArray(prompt) ? prompt.flat(Infinity) : [prompt])
    .filter(part => typeof part === 'string' || typeof part === 'number').join(' ')
    .replace(/\{\{(.*?)\|\|.*?\}\}/gs, '$1')
    .replace(/^\s*columns?\s*:[^\n]*\|[^\n]*$/gim, '')
    .replace(/<(style|script)\b[^>]*>.*?<\/\1>/gis, ' ')
    .replace(/<\/?[a-z][^>]*>|&(?:nbsp|#160|#xA0);/gi, ' ')
    .replace(/&(?:[a-z]+|#\d+|#x[\da-f]+);/gi, ' ')
    .replace(/\*\*|==/g, '');
  return text.split(/\s+/).filter(token => /[\p{L}\p{N}]/u.test(token)).length;
}

export const lengthOf = n => !n ? null : n <= 40 ? 'quick' : n <= 100 ? 'medium' : 'long';
export const questionLength = prompt => lengthOf(wordCount(prompt));
