import { useState } from 'react';

export function Bold({ text }) {
  return String(text).split(/\*\*(.+?)\*\*/g).map((p, i) => (i % 2 ? <b key={i}>{p}</b> : p));
}

export const PRACTICE_LABELS = { hy_anatomy: 'HY Anatomy practice', hy_prognosis: 'HY Prognosis practice' };
const TESTED_BANKS = { PU: 'Past USMLE', MW: 'MedWorld', AQB: 'AMBOSS', MRX: 'MedRx', A200: 'AMBOSS 200', MB: 'MedBullets' };

export default function TestedElsewhere({ caseSource, lead, items = [], cards, onBrowse }) {
  const [index, setIndex] = useState(0);
  const count = cards?.length ?? (items.length + (lead ? 1 : 0));
  const [text, ...refs] = items[index] || [lead];
  const end = text?.indexOf('? ');
  const { question, answer } = cards?.[index] ?? { question: text.slice(0, end + 1), answer: text.slice(end + 2) };
  function browse(next) {
    setIndex(next);
    onBrowse?.();
  }
  const banks = new Set(refs.map(ref => ref.split(':')[0]));
  const past = banks.has('PU');
  const names = Object.keys(TESTED_BANKS).filter(key => banks.has(key)).map(key => TESTED_BANKS[key]);

  return (
    <section className="uwc-exp-sec uwc-exp-sec--fact uwc-tested">
      <h4>What else could the USMLE ask?</h4>
      <div aria-live="polite" aria-atomic="true">
        <div key={index} className={`uwc-tested-card ${past ? 'is-past-usmle' : ''}`}>
          <strong className="uwc-tested-question">Q. <Bold text={question} /></strong>
          <b>A.</b> <Bold text={answer} />
          {refs.length ? (
            <details className="uwc-tested-sources">
              <summary>Also tested in {names.join(' · ')}</summary>
              <span className="uwc-tested-refs">
                {refs.map(ref => {
                  const [bank, ...id] = ref.split(':');
                  return <small key={ref} className={`uwc-tested-ref is-${bank.toLowerCase()}`}>{TESTED_BANKS[bank]} {id.join(':')}</small>;
                })}
              </span>
            </details>
          ) : !cards && (
            <div className="uwc-tested-sources">Case review · {PRACTICE_LABELS[caseSource] || (caseSource?.startsWith('MWGI-') ? 'MedWorld ' + caseSource : 'MW Concise')}</div>
          )}
        </div>
      </div>
      {count > 1 && (
        <div className="uwc-tested-nav">
          <button type="button" disabled={!index} onClick={() => browse(index - 1)}>Previous</button>
          <span>{index + 1} of {count}</span>
          <button type="button" onClick={() => browse((index + 1) % count)}>
            {index === count - 1 ? 'Start over' : 'More notes'}
          </button>
        </div>
      )}
    </section>
  );
}
