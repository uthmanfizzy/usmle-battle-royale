// Decorative previews, independent of the question renderer.
const art = {
  pv: ['M56 85V27C56 4 104 6 142 42V78Q137 86 56 85Z', 'M83 85V11C83 -4 138 22 142 42V78Q137 86 83 85'],
  cell: ['M4 83H37L39 9Q43 29 53 25C76 17 110 20 119 30S127 83 153 83H195'],
  node: ['M-8 85Q17 79 31 58C39 46 35 13 47 13C65 13 60 87 83 85Q106 82 118 58C127 42 122 13 136 13C152 13 149 88 170 85Q187 83 208 61'],
  jvp: ['M-5 48Q12 -9 25 33T43 38Q51 11 59 51T79 69Q90 18 100 37T118 53Q128 52 136 24T155 30T172 38Q180 10 188 51T210 69'],
  flow: ['M12 88C60 12 89 10 190 10','M11 15C71 15 78 41 177 89'],
};
const icons = {
  game:'M6 7h12c2 0 3 2 3.5 5l.7 4c.6 4-2.6 5-5 2l-1.7-2H8.6L7 18c-2.5 3-5.7 2-5.2-2l.7-4C3 9 4 7 6 7ZM6 11.7h4m-2-2v4m8-1.8h.1m2-2h.1',
  back:'M20 12H4m7-7-7 7 7 7', arrow:'M4 12h16m-7-7 7 7-7 7',
  sound:'M3 9v6h4l5 4V5L7 9H3Zm13-1q4 4 0 8m3-11q7 7 0 14',
  mute:'M3 9v6h4l5 4V5L7 9H3Zm13 0 6 6m0-6-6 6',
  sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.4 1.4M20 20l-1.4-1.4M4 20l1.4-1.4M20 4l-1.4 1.4',
  moon:'M21 13A9 9 0 0 1 11 3 9 9 0 1 0 21 13Z',
  bolt:'M14 2 4 14h7l-1 8 10-12h-7Z',
  heart:'M12 21 3.5 12C-2 5 6 0 12 6 18 0 26 5 20.5 12ZM2 12h6l2-3 3 6 2-3h7',
  timer:'M20 14a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM10 2h4m-2 4V2m6 6 2-2m-8 8 3-4',
  practice:'M12 12C6 2 1 7 1 12s5 10 11 0 11-5 11 0-5 10-11 0Z',
  cup:'M7 4h10v5a5 5 0 0 1-10 0V4Zm0 2H3q0 7 5 6m9-6h4q0 7-5 6m-4 2v6m-4 0h8',
  play:'M6 4Q6 2 8 3L21 11Q22 12 21 13L8 21Q6 22 6 20Z',
  flame:'M12 2Q13 8 6 11C0 18 12 26 18 19Q23 13 16 7Q17 11 13 12Q16 7 12 2Z',
  close:'M6 6l12 12M18 6 6 18', check:'M4 12l5 5L20 6',
  info:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Zm-10 5v-6m0-4v.2',
  flag:'M5 21V4Q9 1 14 4Q17 6 21 4V14Q17 16 14 14Q9 11 5 14',
};
export function Icon({ name, size = 19 }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill={['bolt','play'].includes(name) ? 'currentColor' : 'none'}
    stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d={icons[name]}/></svg>;
}

export function Preview({ game }) {
  return <span className="mh-preview">
    <svg viewBox="0 0 200 100" aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round">
      {art[game].map((d,i) => <g key={i} opacity={i ? .6 : 1}>
        <path className="mh-glow" d={d} strokeWidth="6"/>
        <path className="mh-signal" d={d} pathLength="1" strokeWidth="2.7" strokeDasharray={i && game === 'pv' ? '5 5' : undefined}/>
        {!i && <path className="mh-spark" d={d} pathLength="1" strokeWidth="3.8" stroke="white"/>}
      </g>)}
    </svg>
  </span>;
}
