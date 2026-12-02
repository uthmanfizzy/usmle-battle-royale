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
  psychiatry: { file: require('./psychiatry'), prefix: 'PSY', name: 'Psychiatry', icon: '🧠' },
};

const SYSTEMS = Object.entries(SOURCES).map(([id, s]) => ({ id, name: s.name, icon: s.icon }));

const questions = [];
for (const [system, src] of Object.entries(SOURCES)) {
  src.file.forEach((row, i) => {
    const [exam, topic, question, answer, wrong, explanation] = row;
    questions.push({
      id: `${src.prefix}-${String(i + 1).padStart(3, '0')}`,
      system, exam, topic, question, answer, wrong, explanation,
    });
  });
}

module.exports = { SYSTEMS, questions };
