/**
 * HY Pathology · Cardiology: the mechanism behind each cardiovascular
 * presentation (the developmental failure, the force or reflex, the sound,
 * the channel or circuit, the vessel wall change, the infarct stage, the
 * myocardial or valve process, or the failure and shock physiology).
 * HY Diseases · Cardiology asks for the disease. Ids start pc_; ward ids
 * start pc- so they never clash with other subjects.
 */
import devFlow from './pcDevFlow.js';
import rhythmVessel from './pcRhythmVessel.js';
import heart from './pcHeart.js';

export const PC_CHAPTERS = [
  { id: 'pc-dev', name: 'Development & fetal circulation', icon: '🌱', blurb: 'Neural crest, cushions, ductus, shunts', tint: '167, 139, 250' },
  { id: 'pc-flow', name: 'Output, pressure & fluid', icon: '💧', blurb: 'Starling, Laplace, oedema, reflexes', tint: '96, 165, 250' },
  { id: 'pc-sound', name: 'Sounds, splits & waveforms', icon: '🎧', blurb: 'S3, S4, splitting, manoeuvres, JVP', tint: '45, 212, 191' },
  { id: 'pc-electric', name: 'Action potentials & arrhythmias', icon: '⚡', blurb: 'Channels, circuits, long QT, blocks', tint: '253, 224, 71' },
  { id: 'pc-vessel', name: 'Vessel wall', icon: '🩸', blurb: 'Plaque, arteriolosclerosis, aneurysm, clot', tint: '248, 113, 113' },
  { id: 'pc-isch', name: 'Ischaemia', icon: '💔', blurb: 'Demand, rupture, spasm, steal, stunning', tint: '244, 114, 182' },
  { id: 'pc-infarct', name: 'Infarct timeline', icon: '⏱️', blurb: 'Wavy fibres to scar, reperfusion, Dressler', tint: '251, 146, 60' },
  { id: 'pc-muscle', name: 'Myocardium & valves', icon: '🫀', blurb: 'Hypertrophy, HCM, DCM, valves, endocarditis', tint: '251, 191, 36' },
  { id: 'pc-fail', name: 'Failure, shock & pericardium', icon: '🛡️', blurb: 'RAAS, congestion, shock types, tamponade', tint: '125, 211, 252' },
];

export const PC_CASES = [...devFlow, ...rhythmVessel, ...heart];
export const PC_BY_ID = Object.fromEntries(PC_CASES.map(c => [c.id, c]));
