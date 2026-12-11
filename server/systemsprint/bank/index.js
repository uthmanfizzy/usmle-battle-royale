'use strict';

/**
 * System Sprint question bank. One file per system; each row is
 *   [exam, topic, question, answer, [wrong, wrong, wrong], explanation, why?]
 * `why` (optional) is the three why-wrong notes inline; otherwise they come
 * from the source's why map, keyed by row number.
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
  msk: {
    // Musculoskeletal incl. skin and connective tissue; why-wrong notes are inline.
    file: [...require('./msk-1'), ...require('./msk-2'), ...require('./msk-3'), ...require('./msk-4')],
    prefix: 'MSK', name: 'Musculoskeletal', icon: '🦴',
    // Cyberpsychosis round: two-choice rows (answer vs the strongest differential).
    cyber: require('./cyber-msk'), cyberPrefix: 'MSKX',
  },
  repro: {
    // Reproductive (embryology, anatomy, physiology, pathology, pharmacology); why-wrong notes are inline.
    file: [...require('./repro-1'), ...require('./repro-2'), ...require('./repro-3'), ...require('./repro-4'), ...require('./repro-5'), ...require('./repro-6')],
    prefix: 'REP', name: 'Reproductive', icon: '🤰',
    // Cyberpsychosis round: two-choice rows (answer vs the strongest differential).
    cyber: require('./cyber-repro'), cyberPrefix: 'REPX',
  },
  cardio: {
    // Cardiovascular (embryology, anatomy, physiology, pathology, pharmacology); why-wrong notes are inline.
    file: [...require('./cardio-1'), ...require('./cardio-2'), ...require('./cardio-3'), ...require('./cardio-4'), ...require('./cardio-5'), ...require('./cardio-6'), ...require('./cardio-7'), ...require('./cardio-8'), ...require('./cardio-9'), ...require('./cardio-10')],
    prefix: 'CVS', name: 'Cardiovascular', icon: '❤️',
    // Cyberpsychosis round: two-choice rows (answer vs the strongest differential).
    cyber: require('./cyber-cardio'), cyberPrefix: 'CVSX',
  },
  neuro: {
    // Neurology (embryology, anatomy, physiology, pathology, pharmacology, Step 2 CK management); why-wrong notes are inline.
    file: [...require('./neuro-1'), ...require('./neuro-2'), ...require('./neuro-3'), ...require('./neuro-4'), ...require('./neuro-5'), ...require('./neuro-6')],
    prefix: 'NEU', name: 'Neurology', icon: '⚡',
    // Cyberpsychosis round: two-choice rows (answer vs the strongest differential).
    cyber: [...require('./cyber-neuro-1'), ...require('./cyber-neuro-2')], cyberPrefix: 'NEUX',
  },
  micro: {
    // Microbiology (basic and clinical bacteriology, mycology, parasitology, virology, antimicrobials); why-wrong notes are inline.
    file: [...require('./micro-1'), ...require('./micro-2'), ...require('./micro-3'), ...require('./micro-4'), ...require('./micro-5'), ...require('./micro-6'), ...require('./micro-7'), ...require('./micro-8'), ...require('./micro-9'), ...require('./micro-10'), ...require('./micro-11'), ...require('./micro-12')],
    prefix: 'MIC', name: 'Microbiology', icon: '🦠',
    // Cyberpsychosis round: two-choice rows (answer vs the strongest differential).
    cyber: require('./cyber-micro'), cyberPrefix: 'MICX',
  },
};

const SYSTEMS = Object.entries(SOURCES).map(([id, s]) => ({ id, name: s.name, icon: s.icon }));

const questions = [];
for (const [system, src] of Object.entries(SOURCES)) {
  src.file.forEach((row, i) => {
    const [exam, topic, question, answer, wrong, explanation, rowWhy] = row;
    const n = String(i + 1).padStart(3, '0');
    questions.push({
      id: `${src.prefix}-${n}`,
      system, exam, topic, question, answer, wrong, explanation,
      why: rowWhy || (src.why && src.why[n]) || [],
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
