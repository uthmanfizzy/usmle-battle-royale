'use strict';

/**
 * System Sprint question bank. One file per system; each row is
 *   [exam, topic, question, answer, [wrong, wrong, wrong], explanation]
 * exam: 'S1' (Step 1 flavoured: mechanisms, pathophysiology, psychology),
 *       'S2' (Step 2 CK flavoured: next step, best initial treatment, management),
 *       'B'  (asked on both: diagnosis, criteria, classic associations).
 * Ids are <PREFIX>-<nnn> in file order, so add new rows at the END of a file.
 * Run `node server/systemsprint/check.js` after any edit.
 */

const SOURCES = {
  psychiatry: {
    file: require('./psychiatry'), prefix: 'PSY', name: 'Psychiatry', icon: '🧠',
    // Why each wrong option is wrong, keyed by row number, aligned to the row's wrong list.
    why: Object.assign({}, require('./why/psychiatry-a'), require('./why/psychiatry-b'), require('./why/psychiatry-c')),
    // Cyberpsychosis round: two-choice rows (answer vs the strongest differential).
    cyber: require('./cyber-psychiatry'), cyberPrefix: 'PSYX',
  },
};

const SYSTEMS = Object.entries(SOURCES).map(([id, s]) => ({ id, name: s.name, icon: s.icon }));

const questions = [];
for (const [system, src] of Object.entries(SOURCES)) {
  src.file.forEach((row, i) => {
    const [exam, topic, question, answer, wrong, explanation] = row;
    const n = String(i + 1).padStart(3, '0');
    questions.push({
      id: `${src.prefix}-${n}`,
      system, exam, topic, question, answer, wrong, explanation,
      why: (src.why && src.why[n]) || [],
    });
  });
}

// Cyberpsychosis rows: [exam, topic, question, answer, differential, explanation, whyNotDifferential].
const cyber = [];
for (const [system, src] of Object.entries(SOURCES)) {
  (src.cyber || []).forEach((row, i) => {
    const [exam, topic, question, answer, differential, explanation, whyNot] = row;
    cyber.push({
      id: `${src.cyberPrefix}-${String(i + 1).padStart(3, '0')}`,
      system, exam, topic, question, answer, wrong: [differential], explanation,
      why: [whyNot || ''], cyberOnly: true,
    });
  });
}

module.exports = { SYSTEMS, questions, cyber };
