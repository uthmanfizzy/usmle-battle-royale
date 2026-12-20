'use strict';

// The server is deployed independently. Keep in sync with the client
// questionLength module (covered by the cross-runtime boundary tests).
function wordCount(prompt) {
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

const lengthOf = n => !n ? null : n <= 40 ? 'quick' : n <= 100 ? 'medium' : 'long';
const questionLength = prompt => lengthOf(wordCount(prompt));

function addKind(kinds, prompt) {
  const kind = questionLength(prompt);
  if (kind) kinds[kind] = (kinds[kind] || 0) + 1;
  return kinds;
}

function recordKind(lobby, playerId, prompt) {
  if (!lobby.answeredKinds) lobby.answeredKinds = new Map();
  const kinds = lobby.answeredKinds.get(playerId) || {};
  lobby.answeredKinds.set(playerId, addKind(kinds, prompt));
}

module.exports = { addKind, recordKind, questionLength };
