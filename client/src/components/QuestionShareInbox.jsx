import { useEffect, useRef, useState } from 'react';
import socket from '../socket';
import { authFetch, getToken } from '../auth';
import { ensureInviteSocket } from '../gameInvites';
import { chime, listenForAudio } from '../tasks/alerts.mjs';
import { respondToShare, holdPause, useInOnlineMatch } from '../questionShare';
import './GameInvites.css';
import './ShareQuestion.css';

const LETTERS = 'ABCDEFGHIJKL';

function Avatar({ p }) {
  return (
    <span className="gi-avatar">
      {p?.avatar_url ? <img src={p.avatar_url} alt="" referrerPolicy="no-referrer" /> : <span>{p?.username?.[0]?.toUpperCase() || '?'}</span>}
    </span>
  );
}

/** The question itself, over the whole page. Holds a pause while open. */
function SharedQuestion({ share, onDone }) {
  const q = share.question;
  const [pick, setPick] = useState(null);
  useEffect(() => holdPause(), []);
  const answer = (i) => {
    if (pick !== null) return;
    setPick(i);
    respondToShare(share.id, { action: 'answer', choice: i });
  };
  const skip = () => { respondToShare(share.id, { action: 'decline' }); onDone(); };
  const right = pick === q.correct;
  return (
    <div className="qsi-overlay" onKeyDown={e => e.stopPropagation()} onKeyUp={e => e.stopPropagation()}>
      <div className="qsi" role="dialog" aria-modal="true" aria-label={`Question from ${share.from?.username || 'a friend'}`}>
        <div className="qsi-from">
          <Avatar p={share.from} />
          <span><b>{share.from?.username || 'A friend'}</b> shared a question{q.source ? ` · ${q.source}` : ''}</span>
          <span className="qsi-paused">⏸ Paused</span>
        </div>
        <p className="qsi-stem">{q.stem}</p>
        {q.image && <img src={q.image} alt="" referrerPolicy="no-referrer" />}
        <ol className="qsi-choices">
          {q.choices.map((c, i) => (
            <li key={i}>
              <button type="button" disabled={pick !== null} onClick={() => answer(i)}
                className={pick === null ? '' : i === q.correct ? 'is-right' : i === pick ? 'is-wrong' : ''}>
                <b>{LETTERS[i]}.</b><span>{c}</span>
              </button>
            </li>
          ))}
        </ol>
        {pick !== null && (
          <>
            <p className={`qsi-verdict ${right ? 'is-right' : 'is-wrong'}`}>
              {right ? 'Correct!' : `Not quite. The answer is ${LETTERS[q.correct]}.`} {share.from?.username ? `${share.from.username} will see how you did.` : ''}
            </p>
            {q.explanation && <p className="qsi-why">{q.explanation}</p>}
          </>
        )}
        <div className="qsi-foot">
          {pick === null
            ? <button type="button" onClick={skip}>Skip</button>
            : <button type="button" className="qsi-go" autoFocus onClick={onDone}>Back to what I was doing</button>}
        </div>
      </div>
    </div>
  );
}

/**
 * Questions friends share with you: a card top right (Answer / Decline),
 * then the question over the page with everything paused. During a live
 * online match nothing interrupts: the card says it will open afterwards,
 * and it does. Also shows the sender how their friend did.
 */
export default function QuestionShareInbox() {
  const [queue, setQueue] = useState([]);
  const [active, setActive] = useState(null);
  const [later, setLater] = useState(null);     // accepted during a match: opens after it
  const [notes, setNotes] = useState([]);
  const inMatch = useInOnlineMatch();
  const seen = useRef(new Set());

  useEffect(listenForAudio, []);
  useEffect(() => {
    if (!getToken()) return undefined;
    ensureInviteSocket();
    const add = (list, ping) => {
      const fresh = list.filter(s => s?.id && !seen.current.has(s.id));
      if (!fresh.length) return;
      fresh.forEach(s => seen.current.add(s.id));
      setQueue(q => [...q, ...fresh]);
      if (ping) chime();
    };
    const load = async () => {
      try {
        const res = await authFetch('/api/question-shares/pending');
        if (res.ok) add((await res.json()).shares || [], true);
      } catch { /* offline: the socket will bring new ones */ }
    };
    const onShare = (s) => add([s], true);
    const onResult = (r) => {
      const text = r.declined ? `${r.by?.username || 'Your friend'} skipped your question`
        : `${r.by?.username || 'Your friend'} answered your question: ${r.correct ? 'correct ✓' : 'wrong ✗'}`;
      setNotes(n => [...n, { id: r.id, text, by: r.by }].slice(-3));
      setTimeout(() => setNotes(n => n.filter(x => x.id !== r.id)), 8000);
      chime();
    };
    load();
    socket.on('connect', load);
    socket.on('question_share', onShare);
    socket.on('question_share_result', onResult);
    return () => {
      socket.off('connect', load);
      socket.off('question_share', onShare);
      socket.off('question_share_result', onResult);
    };
  }, []);

  // Accepted during a match: open as soon as it ends.
  useEffect(() => {
    if (later && !inMatch && !active) { setActive(later); setLater(null); }
  }, [later, inMatch, active]);

  const card = !active && queue.find(s => s !== later);
  const drop = (s) => setQueue(q => q.filter(x => x.id !== s.id));
  const accept = (s) => {
    drop(s);
    if (inMatch) setLater(s);
    else setActive(s);
  };
  const decline = (s) => { drop(s); respondToShare(s.id, { action: 'decline' }); };

  return (
    <>
      {(card || later || notes.length > 0) && (
        <div className="gi-stack qsi-stack" aria-live="polite">
          {notes.map(n => <div key={n.id} className="gi-card gi-card--note">{n.text}</div>)}
          {later && inMatch && !card && (
            <div className="gi-card gi-card--note">📩 {later.from?.username || 'Your friend'}'s question opens when your match ends.</div>
          )}
          {card && (
            <div className="gi-card" role="alertdialog" aria-label={`Question from ${card.from?.username || 'a friend'}`}>
              <Avatar p={card.from} />
              <div className="gi-body">
                <div className="gi-title"><b>{card.from?.username || 'A friend'}</b> shared a question with you</div>
                <div className="gi-sub">
                  {inMatch ? "You're in a match: it opens when the match ends." : 'Answering pauses what you are doing.'}
                  {queue.length > 1 && ` (${queue.length} waiting)`}
                </div>
                <div className="gi-actions">
                  <button type="button" className="gi-btn gi-btn--join" onClick={() => accept(card)}>{inMatch ? 'After match' : 'Answer'}</button>
                  <button type="button" className="gi-btn" onClick={() => decline(card)}>Decline</button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
      {active && <SharedQuestion share={active} onDone={() => setActive(null)} />}
    </>
  );
}
