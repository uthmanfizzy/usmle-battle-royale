import { buildLoop, corners, metrics, NORMAL_LOOP, PHASE_ORDER } from '../../pv/pvEngine';
import { CASE_BY_ID } from '../../pv/pvData';
import { myocytes, nodal, flowCases } from './questions';

// All coordinates stay in physiological units until projection. Both choices
// and feedback use the same domain, and morphs use matching path commands.
export const axes = {
  pv:   ['LV volume (mL)', [0,40,80,120,160,200,240], 'LV pressure (mmHg)', [0,50,100,150,200]],
  cell: ['Time (ms)', [0,100,200,300,400,500], 'Potential (mV)', [-100,-75,-50,-25,0,25,50]],
  node: ['Time (ms)', [0,200,400,600,800,1000], 'Potential (mV)', [-80,-60,-40,-20,0,20]],
  jvp:  ['Time (s)', [0,0.4,0.8,1.2,1.6], 'RA pressure (mmHg)', [0,4,8,12,16]],
  flow: ['Right atrial pressure (mmHg)', [-4,-2,0,2,4,6,8,10,12], 'Flow (L/min)', [0,4,8,12,16]],
};

const base = metrics(NORMAL_LOOP);
const labels = {
  edv: 'End-diastolic volume', esv: 'End-systolic volume', edp: 'End-diastolic pressure',
  sv: 'Stroke volume', ef: 'Ejection fraction', peak: 'Peak LV pressure',
};

function pv(id, { point, line }) {
  const loop = id === 'normal' ? NORMAL_LOOP : CASE_BY_ID[id].loop;
  const pts = buildLoop(loop);
  const m = metrics(loop, pts);
  const changes = Object.keys(labels).map(key => {
    const format = n => Math.round(n * (key === 'ef' ? 100 : 1));
    const v = format(m[key]), normal = format(base[key]);
    const unit = key === 'ef' ? '%' : ['peak','edp'].includes(key) ? ' mmHg' : ' mL';
    return { key, label: labels[key], unit, v, normal, arrow: Math.abs(v-normal) <= normal*.05 ? '↔' : v > normal ? '↑' : '↓' };
  });
  const delta = key => {
    const { v, normal, unit } = changes.find(c => c.key === key);
    return (normal === v ? 'Stays at ' + v : normal + ' → ' + v) + unit + '. ';
  };
  const regurg = id === 'ar' || id === 'mr';
  const as = id === 'as';
  const tips = {
    ivc: ['Before the squeeze', delta('edv') + (regurg ? 'A leaky valve lets blood move while pressure rises.' : 'The right edge shows how much blood filled the ventricle.')],
    ej: ['Pushing blood out', delta('peak') + (as ? 'The exit valve is narrow. The heart needs more pressure to push blood through.' : 'The top of the loop shows the highest pressure during the squeeze.')],
    ivr: ['Blood left behind', delta('esv') + (as ? 'The narrow valve makes it harder to empty the heart.' : id === 'ar' ? 'Blood leaks back from the aorta as the heart relaxes.' : id === 'mr' ? 'Some blood still leaks back into the atrium.' : 'The left edge shows how much blood is left after the squeeze.')],
    fill: ['Filling pressure', delta('edp') + (as || id === 'hfpef' ? 'A stiff heart needs more pressure to fill.' : id === 'ms' ? 'The narrow inlet slows blood entering the heart.' : 'The bottom line shows pressure rising as the ventricle fills.')],
    fraction: ['Ejection fraction', delta('ef') + 'This is the percentage of blood pumped out each beat.' + (regurg ? ' It includes blood that leaks back.' : '')],
    width: ['Blood pumped per beat', delta('sv') + (regurg ? 'Some blood leaks back. Less reaches the body than this width suggests.' : 'Subtract the blood left behind from the amount you started with.')],
    mc: ['Filling ends', id === 'mr' ? 'The inlet valve fails to close tightly.' : 'The inlet valve closes. The ventricle starts to squeeze.'],
    ao: ['Blood flows out', 'Pressure opens the exit valve at about ' + Math.round(m.pOpen) + ' mmHg.'],
    ac: ['Forward flow stops', id === 'ar' ? 'The exit valve leaks. Blood flows back into the heart.' : 'The exit valve closes as the heart relaxes.'],
    mo: ['Filling starts', 'The inlet valve opens. Blood moves from the left atrium into the ventricle.'],
  };
  const strokes = PHASE_ORDER.map((key, i) => {
    const part = pts.filter(p => p.phase === key);
    if (i < 3) part.push(pts.find(p => p.phase === PHASE_ORDER[i+1]));
    return { key, d: line(part.map(p => [p.v,p.p])) };
  });
  const dots = Object.entries(corners(pts)).map(([key,p]) => ({ key, xy: point(p.v,p.p) }));
  const peakV = pts.reduce((a,b) => a.p > b.p ? a : b).v;
  const arrows = [
    [peakV, base.peak, peakV, m.peak],
    [base.esv, 37, m.esv, 37], [base.edv, 27, m.edv, 27],
  ].filter(([a,b,c,d]) => Math.abs(a-c)+Math.abs(b-d) > 4).map(([a,b,c,d]) => [point(a,b),point(c,d)]);
  return { strokes, dots, tips, changes, arrows, regurg,
    fill: line(pts.map(p => [p.v,p.p])) + 'Z',
    width: [point(m.esv, m.peak * .54),point(m.edv, m.peak * .54)] };
}

function cell(id, { point, curve }) {
  const p = { ...myocytes.base, ...myocytes[id] };
  const { peak, rest, notch, level } = p;
  const start = 45, top = start + p.rise, dip = top + 17, knee = start + p.plateau, end = start + p.end;
  const strokes = [
    { key: 4, d: curve([0,rest], [12,rest],[30,rest],[start,rest]) },
    { key: 0, d: curve([start,rest],[start+p.rise*.18,rest],[top-p.rise*.34,peak],[top,peak]) },
    { key: 1, d: curve([top,peak],[top+6,peak],[dip-7,notch],[dip,notch]) },
    { key: 2, d: curve([dip,notch],[dip+24,notch],[knee-50,level+11],[knee,level]) },
    { key: 3, d: curve([knee,level],[knee+36,level-9],[end-28,rest],[end,rest]) },
    { key: 4, d: curve([end,rest],[end+12,rest],[490,rest],[500,rest]) },
  ];
  return { strokes, tips: {
    0: ['Phase 0', 'Sodium rushes in. The voltage shoots up.'],
    1: ['Phase 1', 'Sodium stops rushing in. A little potassium leaves, so the voltage dips.'],
    2: ['Phase 2', 'Calcium enters while potassium leaves. These balance out, keeping the line nearly flat.'],
    3: ['Phase 3', 'Less calcium enters. Potassium keeps leaving, so the voltage drops.'],
    4: ['Phase 4', 'The voltage stays steady until the next signal arrives. Potassium channels help keep it there.'],
  }, dots: [[start,rest],[top,peak],[dip,notch],[knee,level],[end,rest]].map(([x,y],i) => ({ key: i, xy: point(x,y), label: i })) };
}

function node(id, { point, curve }) {
  const { floor, threshold, delay: t } = nodal[id];
  const strokes = [
    { key: 4, d: curve([0,floor],[t*.3, floor+.37*(threshold-floor)], [t*.7, floor+.63*(threshold-floor)],[t,threshold]) },
    { key: 0, d: curve([t,threshold],[t+19,threshold+9],[t+24,11],[t+68,11]) },
    { key: 3, d: curve([t+68,11],[t+145,11],[t+147,floor],[t+235,floor]) },
  ];
  return { strokes, tips: {
    4: ['Phase 4', 'Positive charge slowly builds up inside. The cell gets ready to start another beat.'],
    0: ['Phase 0', 'Calcium rushes in. This makes the voltage rise quickly.'],
    3: ['Phase 3', 'Potassium leaves. The voltage falls and the cell resets.'],
  }, dots: [
    { key: 4, xy: point(t*.5, (threshold+floor)/2), label: 4 },
    { key: 0, xy: point(t+24.625, threshold*.5+8.875), label: 0 },
    { key: 3, xy: point(t+147.375, (11+floor)/2), label: 3 },
  ], threshold: point(t, threshold) };
}

// Two cycles make the intermittent cannon wave distinct from consistently
// large a waves. The contours illustrate morphology, not rhythm intervals.
function jvp(id, { point, curve }) {
  const normal = [5,8,5.8,7,2,7.5,3,5];
  const models = {
    normal, af: [5,5.1,5.2,7,2.6,7.5,3,5],
    tr: [6,8.5,6.9,8.8,11.4,13,3,6],
    constriction: [8,12,9,10,3,12,1.5,8],
    tamponade: [9,12,9.5,11.5,4,10,9.6,9],
    ts: [7,13,8,9,4.5,9,7.2,7],
    block: [5,15,5.8,7,2,7.5,3,5],
  };
  const times = [0,.11,.2,.27,.41,.56, id === 'constriction' ? .63 : .71,.8];
  const keys = ['a','a','a','c','x','v','y','y'];
  const strokes = [], dots = [];
  for (let beat=0; beat<2; beat++) {
    const heights = id === 'block' && !beat ? normal : models[id];
    const x = i => beat*.8 + times[i];
    for (let i=1; i<times.length; i++) {
      const key = keys[i];
      const gap = (x(i)-x(i-1))*.42;
      const fused = id === 'tr' && [4,5].includes(i);
      const d = curve([x(i-1),heights[i-1]], [x(i-1)+gap,heights[i-1]+(fused ? .85 : 0)],
        [x(i)-gap,heights[i]-(fused && i===4 ? .85 : 0)],[x(i),heights[i]]);
      strokes.push({ key, d });
      if (![2,7].includes(i)) dots.push({ key, xy: point(x(i),heights[i]),
        label: id === 'tr' && key === 'v' ? 'cv' : key, below: key === 'x' || key === 'y',
        absent: (id === 'af' && key === 'a') || (id === 'tr' && key === 'x') });
    }
  }
  return { strokes, dots, tips: {
    a: ['a wave', 'The right atrium squeezes. This normally gives a small pressure peak.'],
    c: ['c wave', 'The right ventricle starts squeezing. Its closed inlet valve bulges back a little.'],
    x: ['x descent', 'The atrium relaxes and the valve moves down. Pressure drops.'],
    v: ['v wave', 'Blood fills the atrium while the valve is closed. Pressure builds up.'],
    y: ['y descent', 'The valve opens. Blood leaves the atrium, so its pressure falls.'],
  }};
}

export function equilibrium(id) {
  const [gain, pms, conductance] = flowCases[id];
  const output = x => gain * 5 * (1 - Math.exp(-(x+4)/5)) / (1 - Math.exp(-6/5));
  const venous = x => conductance * (pms - Math.max(-2, x));
  let low = -4, high = pms;
  for (let i=0; i<40; i++) {
    const mid = (low+high)/2;
    if (output(mid) < venous(mid)) low = mid;
    else high = mid;
  }
  return { output, venous, pms, rap: low, co: output(low) };
}

function flow(id, { point, line }) {
  const { output, venous, pms, rap, co } = equilibrium(id);
  const path = (fn, end) => line(Array.from({ length: 81 }, (_,i) => {
    const x = -4 + (end+4)*i/80;
    return [x, fn(x)];
  }));
  return { strokes: [
    { key: 'output', d: path(output,12) },
    { key: 'return', d: path(venous,pms), secondary: true },
  ], intersection: point(rap,co), dots: [
    { key: 'rap', xy: point(rap,0) }, { key: 'pms', xy: point(pms,0) },
  ], tips: {
    output: ['Cardiac output', 'The heart pumps ' + co.toFixed(1) + ' litres per minute here. Before, it pumped 5.'],
    return: ['Venous return', 'This line shows how much blood comes back. At the crossing, that equals how much the heart pumps out.'],
    rap: ['Right atrial pressure', 'Look straight down from the crossing. Pressure in the right atrium is ' + rap.toFixed(1) + ' mmHg. It started at 2.'],
    pms: ['Mean systemic filling pressure', 'Here the pressure pushing blood towards the heart is balanced. Return stops at ' + pms + ' mmHg. It used to stop at 7.'],
  }};
}

export function figureFor(game, id, mini = false) {
  const [,xs,,ys] = axes[game];
  const x = n => 63 + (n-xs[0])/(xs.at(-1)-xs[0])*453;
  const y = n => 257 - (n-ys[0])/(ys.at(-1)-ys[0])*234;
  const point = (a,b) => [+x(a).toFixed(2),+y(b).toFixed(2)];
  const line = pairs => 'M' + pairs.map(p => point(...p)).join('L');
  const curve = (a,b,c,d) => 'M' + point(...a) + 'C' + [b,c,d].map(p => point(...p)).join(' ');
  const project = { point, line, curve };
  const draw = { pv, cell, node, jvp, flow }[game];
  const baseId = game === 'cell' ? 'base' : 'normal';
  return { x, y, xs, ys, mini, base: draw(baseId, project), plot: draw(id, project) };
}
