// Ambient background: drifting glows, floating cells, an ECG trace.
export function Backdrop({ flash }) {
  return (
    <div className={`hq-bg${flash ? ` is-${flash}` : ''}`} aria-hidden="true">
      <span className="hq-glow hq-glow--a" />
      <span className="hq-glow hq-glow--b" />
      <span className="hq-glow hq-glow--c" />
      {Array.from({ length: 14 }).map((_, i) => <i key={i} className="hq-cell" style={{ '--k': i }} />)}
      <div className="hq-ecg">
        <svg viewBox="0 0 1200 60" preserveAspectRatio="none">
          <path d={Array.from({ length: 6 }).map((_, i) => {
            const x = i * 200;
            return `${i ? 'L' : 'M'}${x},30 L${x + 70},30 L${x + 80},24 L${x + 90},30 L${x + 100},30 L${x + 106},6 L${x + 114},52 L${x + 120},30 L${x + 140},30 L${x + 155},22 L${x + 170},30 L${x + 200},30`;
          }).join(' ')} />
        </svg>
      </div>
    </div>
  );
}
