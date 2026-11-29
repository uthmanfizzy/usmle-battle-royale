/**
 * HY Pathology · Psychiatry: the process behind each presentation (the
 * conditioning or ego defence at work, the stage of change, the brain or
 * body mechanism, how a substance acts, or how a psychiatric drug causes
 * harm). HY Diseases · Psychiatry asks for the disorder. Ids start pp_;
 * ward ids start pp- so they never clash with other subjects.
 */
import mind from './ppMind';
import body from './ppBody';

export const PP_CHAPTERS = [
  { id: 'pp-learning', name: 'Conditioning & therapy', icon: '🔔', blurb: 'Pavlov, Skinner, transference', tint: '125, 211, 252' },
  { id: 'pp-immature', name: 'Immature defenses', icon: '🛡️', blurb: 'Denial to splitting', tint: '167, 139, 250' },
  { id: 'pp-mature', name: 'Mature defenses', icon: '🎗️', blurb: 'SASH: sublimation, altruism, suppression, humor', tint: '74, 222, 128' },
  { id: 'pp-change', name: 'Stages of change', icon: '🪜', blurb: 'Precontemplation to relapse', tint: '251, 191, 36' },
  { id: 'pp-brain', name: 'Brain & body', icon: '🧠', blurb: 'Dopamine pathways, orexin, thiamine, leptin', tint: '96, 165, 250' },
  { id: 'pp-drugs', name: 'How substances act', icon: '💊', blurb: 'GABA-A, mu, NMDA, 5-HT2A, CB1', tint: '244, 114, 182' },
  { id: 'pp-toxic', name: 'Drug toxicity', icon: '⚠️', blurb: 'Serotonin, NMS, EPS, lithium, TCA', tint: '248, 113, 113' },
];

export const PP_CASES = [...mind, ...body];
export const PP_BY_ID = Object.fromEntries(PP_CASES.map(c => [c.id, c]));
