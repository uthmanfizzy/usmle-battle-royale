'use strict';

/**
 * Cyberpsychosis questions for Psychiatry: the hard two-choice round that
 * closes a Psychosis match when the host turns Cyberpsychosis on.
 *
 * Each row is
 *   [exam, topic, question, answer, differential, explanation, whyNotDifferential]
 * differential: the strongest look-alike, the one option that still fits most
 *   of the stem. whyNotDifferential: one line on the clue that rules it out.
 * Ids are PSYX-<nnn> in file order, so add new rows at the END.
 *
 * Empty for now: until it has rows, the Cyberpsychosis round uses the normal
 * bank, cut to the answer and its first wrong option.
 */
module.exports = [];
