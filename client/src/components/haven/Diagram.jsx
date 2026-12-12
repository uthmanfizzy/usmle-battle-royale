import { useMemo, useState } from 'react';
import { axes, figureFor } from './figures';

const colors = { primary: 'var(--trace)', secondary: 'var(--second)', highlight: 'var(--highlight)' };

export function Legend({ game, reference = true }) {
  return <div className="mh-legend">
    {reference && <span><i className="mh-dash"/>{game === 'pv' ? 'Before (normal)' : 'Normal'}</span>}
    {game === 'flow' ? <><span><i/>Cardiac output</span><span><i className="mh-second"/>Venous return</span></>
      : <span><i/>{game === 'pv' ? 'After (changed)' : game === 'node' ? 'SA node' : 'Case'}</span>}
    {game === 'node' && <span><i className="mh-highlight"/>Target</span>}
  </div>;
}

function Grid({ game, model }) {
  const { xs, ys, x, y, mini } = model;
  return <g className="mh-grid" aria-hidden="true">
    {xs.map((n,i) => <g key={n}><path d={'M'+x(n)+' 23V257'}/>
      {(!mini || i%2 === 0) && <text x={x(n)} y={mini ? 283 : 276}>{n}</text>}</g>)}
    {ys.map((n,i) => <g key={n}><path d={'M63 '+y(n)+'H516'}/>
      {(!mini || i%2 === 0) && <text textAnchor="end" x="53" y={y(n)+5}>{n}</text>}</g>)}
    <path className="mh-axis" d="M63 23V257H516"/>
    <text x="290" y={mini ? 312 : 302}>{axes[game][0]}</text>
    <text transform="translate(16 140) rotate(-90)">{axes[game][2]}</text>
  </g>;
}

function Arrow({ ends: [[a,b],[c,d]], both }) {
  const head = 'M-6 -3.5L0 0L-6 3.5';
  return <g transform={'translate('+a+' '+b+') rotate('+Math.atan2(d-b,c-a)*180/Math.PI+')'} stroke="currentColor" strokeWidth="2" fill="none">
    <path d={'M0 0H'+Math.hypot(c-a,d-b)}/>
    <path d={head} transform={'translate('+Math.hypot(c-a,d-b)+' 0)'}/>
    {both && <path d={head} transform="rotate(180)"/>}
  </g>;
}

function Membrane({ phase, channel }) {
  const [ion, pore, out] = ({
    0: ['Ca²⁺','L-type Ca²⁺',false], 3: ['K⁺','Delayed rectifier K⁺',true],
    4: ['Na⁺','HCN · net inward',false], 'T-type': ['Ca²⁺','T-type Ca²⁺',false], GIRK: ['K⁺','GIRK',true],
  })[channel || phase];
  return <div className="mh-membrane">
    <svg viewBox="0 0 186 84" aria-hidden="true">
      <path d="M6 42H71M115 42H180" stroke="var(--muted)" strokeWidth="18" opacity=".35"/>
      <path d="M6 34H71M115 34H180M6 50H71M115 50H180" stroke="var(--muted)" strokeWidth="3" strokeDasharray="3 3"/>
      <path d="M70 26q9 16 0 32M116 26q-9 16 0 32" stroke="var(--trace)" strokeWidth="11" fill="none" strokeLinecap="round"/>
      {[0,1,2].map(i => <g key={i} className="mh-ion" style={{animationDelay: (-i*.9)+'s', animationDirection: out ? 'reverse' : 'normal'}}>
        <circle cx="93" cy="42" r="10" fill="var(--highlight)"/>
        <text x="93" y="45" textAnchor="middle" fontSize="9" fontWeight="800" fill="#151225">{ion}</text>
      </g>)}
      <text x="6" y="20">Outside</text><text x="6" y="72">Inside</text>
    </svg>
    <div><b>{pore}</b><br/>{ion} {out ? 'efflux ↑' : 'influx ↓'}</div>
  </div>;
}

function Readout({ plot, active, setActive }) {
  const regions = { edv:'ivc', esv:'ivr', edp:'fill', sv:'width', ef:'fraction', peak:'ej' };
  return <>
    <div className="mh-compare">
      <div className="mh-compare-row"><span>Measurement</span><span>Before</span><span>After</span><span>Shift</span></div>
      {plot.changes.map(({key,label,normal,v,unit,arrow}) => {
        const select = () => setActive(regions[key]);
        const name = key === 'sv' && plot.regurg ? 'Total stroke volume' : label;
        return <button key={key} className="mh-compare-row" onMouseEnter={select} onFocus={select} onClick={select}
          aria-pressed={active === regions[key]}>
          <span>{name} {key !== 'peak' && <small>({key.toUpperCase()})</small>}</span>
          <span>{normal}{unit}</span><b>{v}{unit}</b>
          <strong aria-label={arrow === '↔' ? 'About the same' : arrow === '↑' ? 'Increased' : 'Decreased'}>{arrow}</strong>
        </button>;
      })}
    </div>
    <p className="mh-shift-key">↑ Higher · ↓ Lower · ↔ Within 5% of baseline</p>
    {plot.regurg && <div className="mh-forward">Effective forward SV ↓ &nbsp;·&nbsp; Total SV minus regurgitant volume</div>}
  </>;
}

export default function Diagram({ question, id = question.figure, mini = false, revealed = false }) {
  const { game, focus = [] } = question;
  const model = useMemo(() => figureFor(game, id, mini), [game, id, mini]);
  const { plot, base } = model;
  const [active, setActive] = useState(focus[0] ?? (game === 'pv' ? 'width' : 'rap'));
  const [replay, setReplay] = useState(0);
  const reference = (game !== 'jvp' || revealed) && !(game === 'node' && id === 'normal');
  const morph = revealed && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [title,body] = plot.tips[active];
  const select = key => {
    if (!revealed) return {};
    const show = () => setActive(key);
    return { onMouseEnter: show, onClick: show, onFocus: show };
  };
  const target = k => (revealed || game === 'node') && focus.includes(k);
  const options = Object.keys(plot.tips).map(k => isNaN(k) ? k : Number(k));
  const strokeColor = s => target(s.key) ? colors.highlight : s.secondary ? colors.secondary : colors.primary;
  return <div className={'mh-diagram'+(mini ? ' mh-mini' : '')}>
    {!mini && <div className="mh-chart-head"><Legend game={game} reference={reference}/>
      {morph && id !== 'normal' && <button onClick={() => setReplay(n => n+1)} aria-label="Replay graph transition">↻ Replay</button>}
    </div>}
    <svg className="mh-chart" key={revealed + '-' + replay} viewBox={mini ? '0 0 540 325' : '0 0 540 314'} role="img"
      aria-label={axes[game][2] + ' against ' + axes[game][0] + (revealed ? '. ' + title + '. ' + body : '')}>
      <Grid game={game} model={model}/>
      {plot.fill && <path d={plot.fill} fill={colors.primary} opacity=".1">
        {morph && <animate attributeName="d" from={base.fill} to={plot.fill} dur=".85s"/>}
      </path>}
      {reference && <g className="mh-reference">
        {base.strokes.map((s,i) => <path d={s.d} key={i}/>)}
        {base.intersection && <circle cx={base.intersection[0]} cy={base.intersection[1]} r="6"/>}
      </g>}
      {plot.strokes.map((s,i) => <path key={i} className="mh-curve" stroke={strokeColor(s)} d={s.d}
        style={{strokeWidth: (mini ? 6 : 3.3) + (target(s.key) ? 1.5 : 0)}}>
        {morph && <animate attributeName="d" from={base.strokes[i].d} to={s.d} dur=".85s" />}
      </path>)}
      {plot.intersection && <circle className="mh-intersection" cx={plot.intersection[0]} cy={plot.intersection[1]} r={mini ? 9 : 6}>
        {morph && ['cx','cy'].map((key,i) => <animate key={key} attributeName={key} from={base.intersection[i]} to={plot.intersection[i]} dur=".85s"/>)}
      </circle>}
      {revealed && <g className="mh-annotations">
        {plot.arrows?.map((ends,i) => <Arrow ends={ends} key={i}/>)}
        {plot.threshold && <path stroke="currentColor" opacity=".7" strokeDasharray="5 4" d={'M63 '+plot.threshold[1]+'H'+plot.threshold[0]}/>}
        {plot.intersection && <path stroke="currentColor" opacity=".7" strokeDasharray="5 4" d={'M63 '+plot.intersection[1]+'H'+plot.intersection[0]+'V257'}/>}
        {plot.width && <g {...select('width')} style={{color:['width','fraction'].includes(active) ? colors.highlight : 'var(--ink)'}}>
          <Arrow ends={plot.width} both/>
          <path d={'M'+plot.width.join('L')} className="mh-hit"/>
        </g>}
        {plot.strokes.map((s,i) => <g key={i} {...select(s.key)}>
          {active === s.key && <path className="mh-lit" d={s.d}/>}
          <path className="mh-hit" d={s.d}/>
        </g>)}
        {plot.intersection && <circle fill="transparent" r="15" cx={plot.intersection[0]} cy={plot.intersection[1]} {...select('rap')}/>}
        {plot.dots.map(({ key, xy: [x,y], label, below, absent }, i) =>
          <g key={i} transform={'translate('+x+' '+y+')'} {...select(key)} className="mh-point"
            style={{color:active === key || target(key) ? colors.highlight : 'var(--ink)'}}>
            <circle r="14" fill="transparent"/>
            <circle r={active === key ? 5 : 3.6} fill="var(--panel)" stroke="currentColor" strokeWidth="2" strokeDasharray={absent ? '3 2' : undefined}/>
            {label != null && <text y={below ? 21 : -11} x={game === 'cell' && key === 1 ? 13 : 0}>{absent ? '∅ '+label : label}</text>}
          </g>)}
      </g>}
    </svg>
    {revealed && <div className="mh-explore">
      {!plot.changes && <div className="mh-parts">{options.map(k =>
        <button key={k} aria-pressed={k === active} {...select(k)}>{plot.tips[k][0]}</button>)}</div>}
      <div className="mh-tip" role="status"><b>{title}</b> {body}
        {game === 'jvp' && plot.dots.some(d => d.key === active && d.absent) && <strong> Absent in this tracing.</strong>}
      </div>
      {plot.changes && <Readout plot={plot} active={active} setActive={setActive}/>}
      {game === 'node' && <Membrane phase={active} channel={focus.includes(active) ? question.channel : null}/>}
    </div>}
  </div>;
}
