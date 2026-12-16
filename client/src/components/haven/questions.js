// Each case owns its stem and a deliberately matched set of alternatives.
// The first choice is the key here only. The session shuffles all four.
import { CASE_BY_ID } from '../../pv/pvData';

export const games = {
  pv:   { title: 'PV Loops', subtitle: 'Pressure & volume', hue: '#ff7599', ink: '#ba2758' },
  cell: { title: 'Myocyte', subtitle: 'Ventricular potentials', hue: '#64caff', ink: '#08649b' },
  node: { title: 'Pacemaker', subtitle: 'SA node activity', hue: '#ffc269', ink: '#995408' },
  jvp:  { title: 'JVP Waves', subtitle: 'Jugular venous pulse', hue: '#45e3c0', ink: '#007865' },
  flow: { title: 'Flow Curves', subtitle: 'Cardiac & vascular function', hue: '#be98ff', ink: '#6b39bd' },
};

export const difficulty = ['Easy', 'Medium', 'Hard'];
const bank = [];
function add(game, figure, level, ask, choices, why, extra = {}) {
  bank.push({ game, figure, level, ask, choices, answer: choices[0], why, ...extra });
}

const valve = ['as', 'ar', 'ms', 'mr'];
const pump = ['hfref', 'hfpef', 'as', 'mr'];
const load = ['preload_up', 'preload_down', 'afterload_up', 'afterload_down'];
const force = ['contractility_up', 'contractility_down', 'afterload_up', 'afterload_down'];
const pvName = id => ({ hfref: 'Systolic heart failure', hfpef: 'Diastolic heart failure' }[id] || CASE_BY_ID[id].name);
const pvWhy = {
  as: 'The narrowed aortic valve forces LV pressure well above aortic pressure. Ejection is limited, leaving more blood behind. Concentric hypertrophy can raise filling pressure at a similar EDV.',
  ar: 'Aortic blood returns during diastole. LV volume rises even as pressure falls, and inflow can continue early in contraction. A large total stroke volume includes blood that will leak back.',
  mr: 'The left atrium provides a low-pressure exit during systole. Volume falls even before aortic opening and after aortic closure. The next beat receives the leaked blood again, so total EF can look high despite low forward flow.',
  ms: 'A narrow mitral valve raises left atrial pressure but limits LV filling. The fall in EDV outweighs the small drop in ESV, reducing stroke volume.',
  hfref: 'Poor contraction leaves a large residual volume. Dilation increases EDV, but the ventricle ejects a smaller fraction of its contents. Filling pressure rises.',
  hfpef: 'A stiff ventricle gains little volume as pressure rises. It can still eject a normal fraction of a small EDV, yet filling pressure is high and stroke volume can fall.',
  preload_up: 'More venous return stretches myocardial fibres. Frank–Starling recruitment increases stroke volume without increasing intrinsic contractility. Arterial elastance is fixed in this model.',
  preload_down: 'Less venous return moves the filling endpoint down and left on the same passive curve. Less stretch reduces stroke volume. Arterial elastance is held constant.',
  afterload_up: 'A greater arterial load requires higher LV pressure. Ejection ends with more blood in the ventricle, so stroke volume falls at the same initial filling.',
  afterload_down: 'Lower arterial load allows the LV to empty further at lower pressure. ESV falls and stroke volume increases at the same EDV.',
  contractility_up: 'Higher contractility steepens the end-systolic pressure–volume relation. The LV generates more pressure and empties further at the same filling and arterial load.',
  contractility_down: 'Reduced contractility flattens the end-systolic pressure–volume relation. Pressure falls and more blood remains at end systole even though initial filling is unchanged.',
};
const predictions = {
  as: 'An older adult has exertional syncope and a systolic murmur radiating to the carotids. Which loop fits the obstruction?',
  ar: 'A patient with bounding pulses has a wide pulse pressure and an early diastolic decrescendo murmur. Which loop fits?',
  ms: 'Years after rheumatic fever, a patient develops an opening snap and an apical diastolic rumble. Which loop fits?',
  mr: 'A patient has a chronic holosystolic murmur at the apex radiating to the axilla. Which loop fits the leak?',
  hfref: 'After a large infarct the LV dilates. An S3 is audible and EF is 29%. Which loop fits?',
  hfpef: 'A patient with years of hypertension has pulmonary congestion, a stiff LV and an EF of 60%. Which loop fits?',
  preload_up: 'IV saline raises filling pressure. Which loop shows the isolated increase in preload?',
  preload_down: 'Acute haemorrhage reduces venous return. Before reflex compensation, which loop shows the preload effect alone?',
  afterload_up: 'An isolated rise in systemic vascular resistance raises LV afterload. Which loop shows the first beat at unchanged EDV?',
  afterload_down: 'Arteriolar dilation reduces afterload. Which loop fits before any change in filling or contractility?',
  contractility_up: 'Dobutamine mimics sympathetic β₁ stimulation. Which loop shows the isolated positive inotropic effect?',
  contractility_down: 'A drug reduces myocardial contractility. Which loop fits at fixed LV filling and arterial load?',
};
for (const id of Object.keys(predictions)) {
  const group = valve.includes(id) ? valve : pump.includes(id) ? pump : load.includes(id) ? load : force;
  const ids = [id, ...group.filter(k => k !== id)];
  const ask = group === valve ? 'Which valve lesion produces this left ventricular loop?'
    : group === pump ? 'Which condition best explains this filling curve and ejection pattern?'
    : 'Which isolated change explains this loop before compensation?';
  add('pv', id, group === pump || group === force ? 1 : 0, ask, ids.map(pvName), pvWhy[id]);
  add('pv', id, group === valve || group === pump ? 2 : id.startsWith('preload') ? 0 : 1, predictions[id], ids, pvWhy[id], { predict: true, name: pvName(id) });
}

add('pv', 'hfref', 2, 'A patient with progressive dyspnoea has a displaced apex. Which diagnosis fits the estimated ejection fraction and the residual volume?',
  ['Systolic heart failure', 'Diastolic heart failure', 'Mitral stenosis', 'Aortic stenosis'], pvWhy.hfref);
add('pv', 'hfpef', 2, 'A hypertensive patient develops pulmonary oedema. Which diagnosis explains the high filling pressure despite a small LV cavity?',
  ['Diastolic heart failure', 'Systolic heart failure', 'Mitral stenosis', 'Mitral regurgitation'], pvWhy.hfpef);

// Schematic ventricular traces. Parameters are in ms and mV. Phase 0 is
// expanded in the diagram so its change in slope is visible on a phone.
export const myocytes = {
  base: { rise: 6, peak: 32, notch: 10, plateau: 196, end: 288, rest: -90, level: 6 },
  ia: { rise: 20, peak: 23, plateau: 231, end: 372 },
  ib: { rise: 9, peak: 29, plateau: 143, end: 223 },
  ic: { rise: 40, peak: 16, notch: 6 },
  iii: { plateau: 218, end: 389 },
  ca: { notch: -8, level: -21, plateau: 151, end: 234 },
  ito: { notch: 26 },
  highK: { rest: -68, peak: 14, rise: 21, notch: 4, plateau: 155, end: 242 },
  lowCa: { plateau: 283, end: 374 },
  highCa: { plateau: 117, end: 209 },
};
const classes = ['Class IA', 'Class IB', 'Class IC', 'Class III'];
function cell(fig, level, focus, ask, options, why, clinical) {
  add('cell', fig, level, ask, options, why, { focus, clinical });
}
const cl = n => [classes[n], ...classes.filter((_, i) => i !== n)];
cell('ia', 0, [0,3], 'Which antiarrhythmic class best matches the solid ventricular trace?', cl(0),
  'Moderate fast Na⁺ channel block slows the upstroke. Added K⁺ current block delays repolarisation, extending action potential duration (APD) and the effective refractory period (ERP).',
  'Procainamide can widen QRS and prolong QT.');
cell('ib', 0, [0,2,3], 'Which class produces this pattern in an ischaemic ventricular fibre?', cl(1),
  'Class IB drugs preferentially bind inactivated Na⁺ channels in damaged tissue. Suppressing late inward current shortens APD, often shortening ERP. Upstroke slowing is modest here.',
  'Lidocaine acts preferentially in depolarised ventricular tissue.');
cell('ic', 0, [0], 'Which class best matches the change in upstroke relative to total duration?', cl(2),
  'Slow dissociation from fast Na⁺ channels markedly reduces phase 0 velocity. Conduction slows while ventricular APD changes little. Refractoriness can outlast repolarisation.',
  'Flecainide can widen QRS, especially at high heart rates.');
cell('iii', 0, [3], 'Which class most directly produces this pattern with preserved fast inward current?', cl(3),
  'Less outward delayed rectifier K⁺ current slows phase 3. Repolarisation takes longer, increasing APD and ERP without slowing the fast upstroke.',
  'Dofetilide prolongs QT and may trigger torsades de pointes.');
const channels = ['L-type Ca²⁺ channel block', 'Fast Na⁺ channel block', 'Delayed rectifier K⁺ block', 'Transient outward K⁺ block'];
function channel(n, fig, phase, why, link) {
  cell(fig, 1, [phase], 'A selective blocker is applied to a ventricular myocyte. Which effect best explains the trace?',
    [channels[n], ...channels.filter((_, i) => i !== n)], why, link);
}
channel(0, 'ca', 2, 'Reduced inward L-type current lowers the plateau. Outward currents dominate earlier in this model. Less Ca²⁺ enters to trigger release from the sarcoplasmic reticulum.', 'Non-dihydropyridines can reduce contractile force.');
channel(1, 'ic', 0, 'Fast Na⁺ influx drives ventricular phase 0. Less available current makes the upstroke slower and reduces conduction velocity.', 'Fast-channel block can prolong QRS without a large change in repolarisation.');
channel(2, 'iii', 3, 'With less outward K⁺ current the cell takes longer to return to resting potential. APD and usually ERP increase.', 'Delayed repolarisation favours early afterdepolarisations.');
channel(3, 'ito', 1, 'Transient outward K⁺ current normally creates the early notch as fast Na⁺ channels inactivate. Blocking it blunts the notch.', 'The notch is often most evident in epicardial myocytes.');
cell('iii', 2, [3], 'A swimmer has exertional syncope and a pathogenic KCNQ1 variant. What channel change explains the trace?',
  ['Loss of slow delayed rectifier K⁺ current', 'Gain of rapid delayed rectifier K⁺ current', 'Loss of L-type Ca²⁺ current', 'Loss of fast peak Na⁺ current'],
  'Long QT type 1 reduces Iₖₛ. Less outward current delays repolarisation, especially when the heart needs to shorten APD during exertion.', 'Exercise, particularly swimming, can trigger arrhythmia in LQT1.');
cell('iii', 2, [3], 'A teenager with syncope after a loud alarm has a loss-of-function KCNH2 variant. Which current is affected?',
  ['Rapid delayed rectifier K⁺', 'Slow delayed rectifier K⁺', 'Fast inward Na⁺', 'L-type Ca²⁺'],
  'KCNH2 encodes the hERG channel responsible for Iₖᵣ. Loss reduces repolarising current and prolongs APD.', 'Sudden sounds are a classic trigger in long QT type 2.');
cell('highK', 2, [4,0], 'After missed dialysis, a patient develops weakness and a widening QRS. Which change explains this resting potential and upstroke?',
  ['Hyperkalaemia', 'Hypokalaemia', 'Hypercalcaemia', 'Hypocalcaemia'],
  'Higher extracellular K⁺ makes its equilibrium potential less negative. Persistent depolarisation inactivates many fast Na⁺ channels and slows conduction.', 'Dangerous hyperkalaemia may cause conduction block.');
for (const low of [true, false]) {
  cell(low ? 'lowCa' : 'highCa', 2, [2],
    low ? 'A patient develops perioral tingling and carpal spasm after thyroid surgery. Which change fits the trace?' : 'A patient with recurrent stones and a parathyroid adenoma has this trace. Which change fits?',
    [...(low ? ['Hypocalcaemia','Hypercalcaemia'] : ['Hypercalcaemia','Hypocalcaemia']), 'Hyperkalaemia', 'Hypermagnesaemia'],
    low ? 'Low extracellular Ca²⁺ prolongs the ventricular plateau, in part through slower Ca²⁺-dependent inactivation of L-type channels.' : 'High extracellular Ca²⁺ shortens the plateau, in part by accelerating Ca²⁺-dependent inactivation of L-type channels.',
    low ? 'A longer ST segment prolongs QT.' : 'The shortened ST segment reduces QT.');
}

export const nodal = {
  normal: { floor: -62, threshold: -40, delay: 500 },
  sympathetic: { floor: -62, threshold: -40, delay: 300 },
  vagal: { floor: -70, threshold: -40, delay: 700 },
  higher: { floor: -62, threshold: -33, delay: 659 },
  lower: { floor: -62, threshold: -47, delay: 341 },
};
function node(phase, level, ask, choices, why, figure = 'normal', channel) {
  add('node', figure, level, ask, choices, why, { focus: [phase], channel });
}
node(4, 0, 'Which process drives the highlighted part of this SA node cycle?',
  ['Spontaneous diastolic depolarisation', 'Rapid Na⁺-dependent upstroke', 'A stable resting potential', 'Repolarisation by K⁺ efflux'],
  'A net inward funny current, falling K⁺ efflux and later Ca²⁺ entry gradually bring the cell to threshold. SA nodal cells have no stable resting voltage.');
node(0, 0, 'Which current drives the highlighted upstroke in a central SA node cell?',
  ['Inward L-type Ca²⁺', 'Inward fast Na⁺', 'Outward delayed rectifier K⁺', 'Inward HCN current'],
  'At threshold, L-type channels open. Ca²⁺ enters and depolarises the node more slowly than the Na⁺-driven upstroke in ventricular muscle.');
node(3, 0, 'Which movement dominates this highlighted segment?',
  ['K⁺ leaves the cell', 'Na⁺ enters via fast channels', 'Ca²⁺ enters via L-type channels', 'K⁺ enters the cell'],
  'Ca²⁺ channels inactivate and delayed rectifier K⁺ channels carry positive charge out, returning the membrane to its most negative potential.');
node(4, 1, 'At the most negative voltage, what initiates the highlighted rise?',
  ['HCN channels carry net inward current', 'Fast Na⁺ channels trigger an upstroke', 'L-type channels sustain a plateau', 'K⁺ efflux increases sharply'],
  'Hyperpolarisation opens HCN channels. Their mixed Na⁺/K⁺ current is net inward at diastolic voltages. cAMP increases their availability.');
node(4, 1, 'Which transient current helps the node reach threshold late in this highlighted interval?',
  ['T-type Ca²⁺ influx', 'Fast Na⁺ influx', 'Delayed rectifier K⁺ efflux', 'Transient outward K⁺ current'],
  'Low-voltage activated T-type channels open briefly in late phase 4. Ca²⁺ entry bridges the gap to L-type channel activation.', 'normal', 'T-type');
node(4, 1, 'Which change explains the solid trace compared with baseline?',
  ['β₁ stimulation and faster firing', 'M₂ stimulation and slower firing', 'HCN inhibition and slower firing', 'Raised threshold with unchanged slope'],
  'β₁ signalling raises cAMP and enhances funny and Ca²⁺ currents. A steeper phase 4 reaches threshold earlier, shortening the cycle.', 'sympathetic');
node(4, 1, 'Which autonomic change best explains the solid trace?',
  ['Increased vagal tone', 'Increased sympathetic tone', 'Cardiac M₂ blockade', 'Increased β₁ activity'],
  'Acetylcholine at M₂ receptors reduces cAMP and activates GIRK channels. More K⁺ leaves, the minimum potential falls and slower phase 4 delays firing.', 'vagal', 'GIRK');
for (const up of [true, false]) {
  node(4, 2, 'An experimental drug shifts only the trigger voltage. With the same diastolic slope, what happens to the threshold and firing rate?',
    [...(up ? ['Less negative threshold, slower rate', 'More negative threshold, faster rate'] : ['More negative threshold, faster rate', 'Less negative threshold, slower rate']),
      'More negative threshold, slower rate', 'Less negative threshold, faster rate'],
    up ? 'The membrane now has to reach −33 instead of −40 mV. The same inward current takes longer to get there, so rate falls.' : 'The trigger moves to −47 from −40 mV. With less voltage to traverse at the same slope, firing accelerates.', up ? 'higher' : 'lower');
}
node(0, 2, 'A patient taking verapamil develops sinus bradycardia. Which change is expected in the highlighted segment?',
  ['Slower Ca²⁺-dependent depolarisation', 'Faster fast Na⁺ influx', 'Steeper diastolic depolarisation', 'Accelerated K⁺ efflux'],
  'Verapamil limits L-type Ca²⁺ current. That current drives phase 0 in nodal cells, so blocking it slows the nodal upstroke. The trace shows the untreated cell.');

export const venous = {
  normal: ['Normal JVP', 'a', 'Atrial contraction precedes a smaller c wave. The x descent leads into venous filling (v), then pressure drops as the right ventricle fills (y).'],
  af: ['Atrial fibrillation', 'a', 'Disorganised atrial activation eliminates coordinated atrial systole. There is no discrete a wave. Ventricular contraction can still produce a c wave.'],
  tr: ['Tricuspid regurgitation', 'v', 'Systolic backflow into the right atrium merges c and v into a large cv wave, replacing the usual x descent. The atrium empties quickly in diastole.'],
  constriction: ['Constrictive pericarditis', 'y', 'Early filling is rapid, producing a deep, brisk y descent. The rigid pericardium then abruptly limits further expansion. The x descent is also preserved.'],
  tamponade: ['Cardiac tamponade', 'y', 'Pericardial pressure restricts filling throughout diastole. The y descent is blunted while systolic downward movement of the tricuspid annulus preserves x.'],
  ts: ['Tricuspid stenosis', 'a', 'The atrium contracts against a narrowed valve, producing consistently large a waves. Slow emptying across the valve makes the y descent sluggish.'],
  block: ['Complete heart block', 'a', 'Atria and ventricles beat independently. When an atrium contracts against a closed tricuspid valve, a cannon a wave appears intermittently.'],
};
const jvpStems = {
  normal: 'An asymptomatic volunteer has this venous pulse. Which pattern is present?',
  af: 'The pulse is irregularly irregular. Which rhythm best accounts for the missing venous deflection?',
  tr: 'A holosystolic murmur grows louder during inspiration. Which lesion fits this tracing?',
  constriction: 'Years after chest irradiation, a patient has oedema and a pericardial knock. Which condition fits?',
  tamponade: 'Following a procedure, hypotension and pulsus paradoxus develop. Which condition best matches the venous contour?',
  ts: 'After rheumatic fever, a patient has a diastolic rumble at the lower left sternal border on inspiration. Which lesion fits?',
  block: 'A patient with syncope has a regular escape rhythm of 32/min and intermittent forceful neck pulsations. What fits?',
};
for (const [id, [name, focus, why]] of Object.entries(venous)) {
  const alternatives = ['tr', 'ts', 'block'].includes(id) ? ['tr','ts','block','af'] : ['normal','af','constriction','tamponade'];
  const choices = [name, ...alternatives.filter(k => k !== id).map(k => venous[k][0])];
  add('jvp', id, ['ts','block','constriction'].includes(id) ? 1 : 0, 'Which condition best matches this jugular venous pulse?', choices, why, { focus: [focus] });
  add('jvp', id, id === 'normal' ? 1 : 2, jvpStems[id], choices, why, { focus: [focus] });
}

// Parameters for illustrative Guyton curves: pump multiplier, filling
// pressure (mmHg), conductance (L/min/mmHg) and the explanatory key.
export const flowCases = {
  normal: [1, 7, 1],
  strong: [1.38, 7, 1, 'Increased inotropy', 'A stronger pump delivers more flow at the same atrial pressure. The new equilibrium has higher flow and lower right atrial pressure (RAP).'],
  weak: [0.63, 7, 1, 'Decreased inotropy', 'The weakened pump delivers less flow at any RAP. Blood backs up, raising RAP and reducing the gradient driving venous return.'],
  full: [1, 10, 1, 'Increased blood volume', 'Extra stressed blood volume raises mean systemic filling pressure. The venous return curve shifts right, increasing both RAP and cardiac output.'],
  empty: [1, 4, 1, 'Decreased blood volume', 'Loss of stressed volume lowers mean systemic filling pressure. Venous return shifts left and both RAP and output fall.'],
  high: [0.77, 7, 0.7, 'Increased peripheral resistance', 'In this model increased arteriolar resistance raises afterload and resistance to venous return. Both curves move down at the old RAP. Flow falls, while the RAP change depends on their relative shifts.'],
  low: [1.18, 7, 1.4, 'Decreased peripheral resistance', 'Reduced afterload raises cardiac function. Lower resistance to return steepens the venous curve about the same filling pressure. Flow rises. The exact RAP shift is model dependent.'],
  exercise: [1.6, 9, 1.4, 'Dynamic exercise', 'Sympathetic drive increases pump function and venous tone. The muscle pump assists return and active muscle vasodilation lowers resistance. Both curves support a higher flow.'],
};
const directions = ['strong','weak','full','empty'];
const resistance = ['high','low','full','weak'];
for (const id of ['strong','weak','full','empty','high','low']) {
  const group = ['high','low'].includes(id) ? resistance : directions;
  const choices = [id, ...group.filter(k => k !== id)].map(k => flowCases[k][3]);
  add('flow', id, group === directions ? 0 : 1, 'Which isolated change best accounts for the solid curves?', choices, flowCases[id][4]);
}
function predictFlow(id, level, ask, note = '', group = directions, name = flowCases[id][3]) {
  add('flow', id, level, ask, [id, ...group.filter(k => k !== id)], [note, flowCases[id][4]].filter(Boolean).join(' '),
    { predict: true, name });
}
predictFlow('full', 1, 'Which pair of curves follows IV fluid infusion with no change in pump function or resistance?');
predictFlow('empty', 1, 'Which graph fits acute haemorrhage before compensation?');
predictFlow('strong', 1, 'Which graph shows increased myocardial inotropy with unchanged vascular properties?');
predictFlow('weak', 1, 'Which graph fits acute systolic heart failure before neural or renal compensation?');
predictFlow('full', 2, 'A drug selectively constricts capacitance veins at fixed total volume and resistance. Which graph fits?', 'Increased venous tone converts unstressed volume into stressed volume.', directions, 'Increased venous tone');
predictFlow('empty', 2, 'Spinal anaesthesia causes venous pooling. Isolate the fall in venous tone at fixed resistance. Which graph fits?', 'Venodilation decreases the stressed fraction of a fixed blood volume.', directions, 'Decreased venous tone');
predictFlow('high', 2, 'A vasopressor constricts arterioles. Ignore venous, cardiac and reflex effects. Which graph shows the isolated resistance change?', '', resistance);
predictFlow('low', 2, 'An arteriovenous fistula opens. Model only the acute reduction in resistance, before volume or reflex changes. Which graph fits?', '', resistance);
predictFlow('exercise', 2, 'A runner accelerates. Which graph combines increased inotropy, increased venous tone and lower resistance?', '', ['exercise','strong','full','low']);

export const questions = bank;
