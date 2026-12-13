'use strict';

const path = require('node:path');

// Psychiatry & Substance Abuse, pp. 934–998. Figures share the Rapid Recall directory.
module.exports = track => ({
  id: 'psych', name: 'Psychiatry', icon: '💭', pages: [934, 998],
  sections: (track === 'clinical' ? [
    ['Ego defenses', 'defense'],
    ['Childhood and development', 'child'],
    ['Sleep and altered awareness', 'sleep'],
    ['Mood and grief', 'mood'],
    ['Psychosis over time', 'psychosis'],
    ['Anxiety and avoidance', 'anxiety'],
    ['Intrusions, trauma and dissociation', 'trauma'],
    ['Enduring interpersonal patterns', 'personality'],
    ['Physical symptoms and illness concerns', 'somatic'],
    ['Dopamine blockade and movement', 'movement'],
    ['Psychotherapy techniques', 'therapy'],
    ['Intoxication and withdrawal', 'substance'],
    ['Poisoning patterns', 'tox'],
    ['Substance use pharmacotherapy', 'meds'],
  ] : [
    ['Childhood and development', 'child'],
    ['Sleep and altered awareness', 'sleep'],
    ['Mood and grief', 'mood'],
    ['Psychosis over time', 'psychosis'],
    ['Intrusions, trauma and dissociation', 'trauma'],
    ['Eating disorders', 'eating'],
    ['Safety and risk assessment', 'safety'],
    ['Dopamine blockade and movement', 'movement'],
    ['Physical symptoms and illness concerns', 'somatic'],
    ['Intoxication and withdrawal', 'substance'],
    ['Poisoning patterns', 'tox'],
    ['Substance use pharmacotherapy', 'meds'],
  ]).map(([title, file]) => [title, path.join(__dirname, track, file)]),
});
