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
    ivc: ['Contraction', delta('edv') + (regurg ? 'Volume changes even during the pressure rise because the valve leaks.' : 'The right edge marks EDV. Both valves are shut until LV pressure exceeds aortic pressure.')],
    ej: ['Ejection', delta('peak') + (as ? 'The LV must overcome the pressure gradient across the stenotic aortic valve.' : 'The upper arc shows LV pressure as blood leaves. Its highest point is peak systolic pressure.')],
    ivr: ['Relaxation', delta('esv') + (as ? 'Obstruction limits emptying and moves the left edge to the right.' : id === 'ar' ? 'Blood starts returning from the aorta before the mitral valve opens.' : id === 'mr' ? 'Blood still escapes into the atrium as pressure falls.' : 'The left border shows residual volume while pressure falls with both valves closed.')],
    fill: ['Filling', delta('edp') + (as || id === 'hfpef' ? 'Reduced compliance steepens the filling curve. A given volume costs more pressure.' : id === 'ms' ? 'Obstruction limits inflow even though left atrial pressure rises.' : 'The lower curve relates filling volume to diastolic pressure. A steeper curve means less compliance.')],
    fraction: ['Ejection fraction', delta('ef') + 'The fraction of the filled ventricle emptied in one beat. Divide stroke volume by end-diastolic volume and multiply by 100.' + (regurg ? ' This counts blood that leaks back too.' : '')],
    width: ['Loop width', delta('sv') + (regurg ? 'Total SV = maximum minus minimum volume. Subtract regurgitant volume for effective forward SV, which is reduced in this case.' : 'Stroke volume = EDV − ESV. Divide by EDV to get the ejection fraction.')],
    mc: ['End diastole', 'The LV starts developing pressure here. ' + (id === 'mr' ? 'The mitral leaflets fail to seal.' : 'The mitral valve normally closes here.')],
    ao: ['Aortic opening', 'LV pressure exceeds aortic pressure and forward ejection begins at about ' + Math.round(m.pOpen) + ' mmHg.'],
    ac: ['End of ejection', id === 'ar' ? 'The aortic valve fails to seal. Reversed flow immediately adds LV volume.' : 'Aortic pressure overtakes falling LV pressure and the aortic valve closes.'],
    mo: ['Mitral opening', 'LV pressure falls below left atrial pressure. Blood now enters from the atrium.'],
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
    0: ['Phase 0', 'Fast Na⁺ channels open. The inward Na⁺ current determines upstroke velocity and helps set conduction speed. Upstroke time is expanded for clarity.'],
    1: ['Phase 1', 'Fast Na⁺ channels inactivate. Transient outward K⁺ current produces the small early repolarisation notch.'],
    2: ['Phase 2', 'Inward L-type Ca²⁺ current balances outward K⁺ current. This plateau couples electrical activation to contraction.'],
    3: ['Phase 3', 'Ca²⁺ current wanes. Delayed rectifier K⁺ efflux dominates repolarisation, with inward rectifier channels contributing near rest.'],
    4: ['Phase 4', 'High resting K⁺ conductance through inward rectifier channels stabilises voltage near the potassium equilibrium potential.'],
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
    4: ['Phase 4', 'HCN channels conduct a net inward mixed current. As K⁺ efflux declines, the membrane drifts upward. T-type Ca²⁺ entry helps reach threshold.'],
    0: ['Phase 0', 'Opening L-type Ca²⁺ channels admits positive charge. Calcium carries this slow nodal upstroke.'],
    3: ['Phase 3', 'L-type channels inactivate. K⁺ exits via delayed rectifiers, repolarising the cell and reactivating HCN channels.'],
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
    a: ['a wave', 'Right atrial contraction normally raises pressure just before ventricular systole. A missing a wave suggests loss of organised atrial contraction.'],
    c: ['c wave', 'During early right ventricular contraction the closed tricuspid valve bulges back towards the atrium.'],
    x: ['x descent', 'Atrial relaxation and systolic downward movement of the tricuspid annulus lower right atrial pressure. Systolic regurgitation can erase this fall.'],
    v: ['v wave', 'Venous inflow fills the right atrium while the tricuspid valve is closed. Regurgitant flow can add a large systolic pressure wave.'],
    y: ['y descent', 'Tricuspid opening lets the right atrium empty. Rapid early filling deepens this fall. Restricted filling blunts it.'],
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
    output: ['Cardiac output', 'The rising curve gives pump output at each right atrial pressure. Its intersection with venous return sets flow at ' + co.toFixed(1) + ' L/min here (baseline 5).'],
    return: ['Venous return', 'Flow back to the heart equals cardiac output at equilibrium. The pressure gradient is mean systemic filling pressure minus RAP. Venous collapse limits flow at very low RAP.'],
    rap: ['Right atrial pressure', 'Project the crossing onto the horizontal axis. RAP is ' + rap.toFixed(1) + ' mmHg here (baseline 2). It reflects the balance between pumping and venous return.'],
    pms: ['Mean systemic filling pressure', 'At the venous curve’s intercept, return is zero. This pressure is ' + pms + ' mmHg here (baseline 7). More stressed blood volume shifts it right.'],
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
