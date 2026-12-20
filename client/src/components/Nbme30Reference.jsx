const rows = [
  [44, 7], [51, 28], [53, 40], [60, 80], [62, 87],
  [68, 97], [69, 97], [72, 99], [73, 99],
];

export default function Nbme30Reference({ correct = null, scores }) {
  const complete = scores?.length === 4 && scores.every(s => s?.total === 50 && Number.isInteger(s.correct));
  const count = complete ? scores.reduce((sum, s) => sum + s.correct, 0) : correct;
  const percent = count == null ? null : count / 2;
  const match = rows.find(([score]) => score === percent);
  return (
    <details style={{ margin: '16px 0', padding: '14px 18px', border: '1px solid currentColor', borderRadius: 14 }}>
      <summary style={{ cursor: 'pointer', fontWeight: 700 }}>Form 30 · Chance of passing (unofficial)</summary>
      <p>These nine reference values are unverified. They apply to the full form. Scores between rows are left unestimated.</p>
      {percent != null && <p>
        {scores ? 'Latest exam scores combined' : 'Your report'} · <strong>{count}/200 ({percent}%)</strong>
        {match ? ' · Matching row below' : ' · No exact match in the table'}
      </p>}
      <table style={{ width: '100%', maxWidth: 460, textAlign: 'center', lineHeight: 1.8, fontVariantNumeric: 'tabular-nums' }}>
        <thead><tr><th scope="col">% correct</th><th scope="col">Chance of passing</th></tr></thead>
        <tbody>{rows.map(([score, chance]) => (
          <tr key={score} style={score === percent ? { background: 'rgba(20,184,166,.22)', fontWeight: 800 } : undefined}>
            <td>{score}%{score === percent && ' (you)'}</td><td>{chance}%</td>
          </tr>
        ))}</tbody>
      </table>
    </details>
  );
}
