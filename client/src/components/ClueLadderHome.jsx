import { useEffect, useState } from 'react';
import { SERVER_URL } from '../serverUrl';
import socket from '../socket';
import { clueSfx } from '../clueSfx';
import { sendClSeen } from '../clueSeen';
import './ClueLadder.css';

/** The systems and lobby choices, from the server. */
export function useClueCatalog() {
  const [catalog, setCatalog] = useState(null);
  useEffect(() => {
    let cancelled = false;
    fetch(`${SERVER_URL}/api/clue-ladder/catalog`)
      .then(r => (r.ok ? r.json() : null))
      .then(d => { if (!cancelled && d) setCatalog(d); })
      .catch(() => { if (!cancelled) setCatalog({ systems: [], counts: [5, 10, 15, 20], seconds: [60, 90, 120, 180], clues: 6, total: 0 }); });
    return () => { cancelled = true; };
  }, []);
  return catalog;
}

/**
 * Picture Ladder readiness: how many cases have an FA Images figure.
 * null while loading; { ready: 0 } when the bank is empty or unreachable.
 */
export function usePictureCatalog(enabled = true) {
  const [pic, setPic] = useState(null);
  useEffect(() => {
    if (!enabled) return undefined;
    let cancelled = false;
    fetch(`${SERVER_URL}/api/clue-ladder/picture`)
      .then(r => (r.ok ? r.json() : { ready: 0 }))
      .then(d => { if (!cancelled) setPic(d || { ready: 0 }); })
      .catch(() => { if (!cancelled) setPic({ ready: 0 }); });
    return () => { cancelled = true; };
  }, [enabled]);
  return pic;
}

/** A decorative barcode for the ticket stub (fixed widths, so it never jitters). */
const BARS = [3, 1, 2, 1, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2, 1, 1, 3];
export function Barcode() {
  return (
    <span className="clt-barcode" aria-hidden="true">
      {BARS.map((w, i) => <i key={i} style={{ width: w * 2 }} />)}
    </span>
  );
}

/** The ladder mark beside the title (inline SVG, inherits currentColor). */
export function LadderMark({ size = 56 }) {
  return (
    <svg className="clt-mark" width={size} height={size} viewBox="0 0 56 56" aria-hidden="true">
      <path d="M17 52 L21 6 M39 52 L35 6" stroke="currentColor" strokeWidth="3.5" strokeLinecap="square" fill="none" />
      {[14, 23, 32, 41].map((y, i) => (
        <path key={y} d={`M${20.4 - i * 0.8} ${y} H${35.6 + i * 0.8}`} stroke={i === 0 ? 'var(--cl-red)' : 'currentColor'} strokeWidth="3" />
      ))}
      <circle cx="28" cy="6" r="3.4" fill="var(--cl-red)" />
    </svg>
  );
}

/** The ticket header shared by the front door and the game. */
export function ClueTicket({ kicker = 'PLAY', title = 'CLUE LADDER', tagline, stub, cells }) {
  return (
    <header className="clt-ticket">
      <div className="clt-ticket-main">
        <LadderMark />
        <div className="clt-ticket-words">
          <span className="clt-kicker">{kicker}</span>
          <h1 className="clt-title">{title}</h1>
          {tagline && <p className="clt-tagline">{tagline}</p>}
        </div>
        {stub && (
          <div className="clt-stub">
            <Barcode />
            {stub.map((line, i) => <span key={i}>{line}</span>)}
          </div>
        )}
      </div>
      {cells && (
        <div className="clt-cells">
          {cells.map(([k, v]) => <span key={k}><small>{k}</small> {v}</span>)}
        </div>
      )}
    </header>
  );
}

/** A lettered section bar: [A] TITLE ........ meta */
export function ClueSection({ letter, title, meta }) {
  return (
    <div className="clt-sec">
      <b className="clt-sec-letter">{letter}</b>
      <span className="clt-sec-title">{title}</span>
      {meta && <span className="clt-sec-meta">{meta}</span>}
    </div>
  );
}

/** [days, label] — 0 = off. Matches SKIP_CHOICES in server/clueladder/game.js. */
export const SKIP_CHOICES = [[1, 'Today'], [3, 'Last 3 days'], [7, 'Last 7 days'], [0, 'Off']];
export const skipLabel = (n) => (n === 0 ? 'Off' : n === 1 ? 'Seen today' : `Seen in the last ${n} days`);

const shiftDate = () => new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });

/** Toggle one system in a "[] means all" list. */
function toggleIn(list, id, all) {
  const on = list.length ? list : all;
  const next = on.includes(id) ? on.filter(x => x !== id) : [...on, id];
  return next.length === 0 || next.length === all.length ? [] : next;
}

/**
 * The Clue Ladder front door, where its card on the Online page lands.
 * Choose the systems, HY only or every disease, how many cases and how long
 * each lasts, then play alone, against bots, open a room for friends, or join
 * one by code. PlayPage opens the lobby and applies these choices to it.
 */
export default function ClueLadderHome({ username, error, busy, onBack, onCreate, onJoin, onQuickPlay }) {
  const catalog = useClueCatalog();
  const [count, setCount] = useState(10);
  const [seconds, setSeconds] = useState(90);
  const [systems, setSystems] = useState([]);       // [] = every system
  const [hyOnly, setHyOnly] = useState(true);
  const [skipDays, setSkipDays] = useState(1);
  const [hideTopic, setHideTopic] = useState(false);
  const [showDdx, setShowDdx] = useState(false);
  const [picture, setPicture] = useState(false);   // Picture Ladder: a figure + a vague line
  const [picSystems, setPicSystems] = useState([]); // Picture Ladder wards; [] = all of them
  const [drugs, setDrugs] = useState(false);        // Drug Ladder: name the drug, not the disease
  const [drugSystems, setDrugSystems] = useState([]); // Drug Ladder wards; [] = all of them
  const [code, setCode] = useState('');
  const pic = usePictureCatalog();
  const opts = { systems: picture ? picSystems : drugs ? drugSystems : systems, count, seconds, hyOnly, skipDays, hideTopic, showDdx, picture, drugs };
  const setMode = (m) => { setPicture(m === 'picture'); setDrugs(m === 'drugs'); };
  const noun = drugs ? 'drug' : 'disease';
  useEffect(() => { sendClSeen(socket); }, []);
  const counts = catalog?.counts || [5, 10, 15, 20];
  const secs = catalog?.seconds || [60, 90, 120, 180];
  const sys = catalog?.systems || [];
  const picked = systems.length ? sys.filter(s => systems.includes(s.id)) : sys;
  const picSys = pic?.systems?.length ? pic.systems : [{ id: 'neuro', name: 'Neurology', icon: '🧠' }, { id: 'msk', name: 'Musculoskeletal & Skin', icon: '🦴' }];
  const picOn = (id) => !picSystems.length || picSystems.includes(id);
  const rxSys = catalog?.drugSystems || [];
  const rxOn = (id) => !drugSystems.length || drugSystems.includes(id);
  const pool = drugs
    ? rxSys.filter(s => rxOn(s.id)).reduce((n, s) => n + (hyOnly ? (s.hyCases ?? s.cases) : s.cases), 0)
    : picture
    ? picSys.filter(s => picOn(s.id)).reduce((n, s) => n + ((hyOnly ? s.hyReady ?? s.ready : s.ready) || 0), 0)
    : picked.reduce((n, s) => n + (hyOnly ? (s.hyCases ?? s.cases) : s.cases), 0);
  const picEmpty = pic && !picSys.some(s => picOn(s.id) && s.ready);
  const isOn = (id) => !systems.length || systems.includes(id);
  const tap = (fn) => () => { clueSfx.tap(); fn(); };

  return (
    <div className="clh">
      <div className="clh-body">
        <div className="clh-top">
          <button type="button" className="cl-link" onClick={onBack}>← All modes</button>
        </div>

        <ClueTicket
          tagline={<>Start <s>vague</s> <b>sharp</b>. Climb to the diagnosis.</>}
          stub={[`${catalog?.clues || 6} CLUES`, `${seconds} SEC EACH`]}
          cells={[['DOC', username || 'Guest'], ['SHIFT', shiftDate()]]}
        />

        <div className="clt-toggle cl-modes" role="group" aria-label="Game mode">
          <button type="button" className={!picture && !drugs ? 'is-on' : ''} aria-pressed={!picture && !drugs} onClick={tap(() => setMode('classic'))}>
            <b>📝 Classic</b><small>Six written clues, vague to sharp</small>
          </button>
          <button type="button" className={picture ? 'is-on' : ''} aria-pressed={picture} onClick={tap(() => setMode('picture'))}>
            <b>🖼️ Picture</b><small>Start from an FA image and one vague line</small>
          </button>
          <button type="button" className={drugs ? 'is-on' : ''} aria-pressed={drugs} onClick={tap(() => setMode('drugs'))}>
            <b>💊 Drug</b><small>Name the drug: use, side effects, then mechanism</small>
          </button>
        </div>

        <ClueSection letter="A" title="Pick your ward" meta={picture ? (pic ? `${pool} cases with a figure` : 'Loading…') : catalog ? `${pool} ${drugs ? 'drugs' : 'cases'} in play` : 'Loading…'} />
        {drugs ? (
          <div className="clt-list">
            {rxSys.map(s => (
              <button
                key={s.id}
                type="button"
                className={`clt-row${rxOn(s.id) ? ' is-on' : ''}`}
                aria-pressed={rxOn(s.id)}
                onClick={tap(() => setDrugSystems(cur => toggleIn(cur, s.id, rxSys.map(x => x.id))))}
              >
                <span className="clt-row-text">
                  <b>{s.icon} {s.name}</b>
                  <small>{s.cases} drugs · clinical use → adverse effects → mechanism</small>
                </span>
                <span className="clt-box">{rxOn(s.id) ? 'On ✓' : 'Off'}</span>
              </button>
            ))}
            <p className="clt-row clt-row--empty">Drug Ladder starts with Microbiology (antibiotics, antifungals, antiparasitics, antivirals). More systems are coming.</p>
          </div>
        ) : picture ? (
          <div className="clt-list">
            {picSys.map(s => (
              <button
                key={s.id}
                type="button"
                className={`clt-row${picOn(s.id) ? ' is-on' : ''}`}
                aria-pressed={picOn(s.id)}
                onClick={tap(() => setPicSystems(cur => toggleIn(cur, s.id, picSys.map(x => x.id))))}
              >
                <span className="clt-row-text">
                  <b>{s.icon} {s.name}</b>
                  <small>{pic ? `${s.ready ?? 0} cases matched to ${s.figures ?? 0} FA Images figures` : 'Looking up the figures…'}</small>
                </span>
                <span className="clt-box">{picOn(s.id) ? 'On ✓' : 'Off'}</span>
              </button>
            ))}
            <p className="clt-row clt-row--empty">Picture Ladder plays Neurology and Musculoskeletal & Skin, with figures from FA Images. More systems are coming.</p>
            {picEmpty && <p className="clt-row clt-row--empty">No figure in FA Images for {picSys.filter(s => picOn(s.id)).map(s => s.name).join(' or ')} matches a case yet, so a match cannot start. Import figures for that chapter in the admin panel, or play Classic.</p>}
          </div>
        ) : (
        <div className="clt-list">
          {sys.map(s => (
            <button
              key={s.id}
              type="button"
              className={`clt-row${isOn(s.id) ? ' is-on' : ''}`}
              aria-pressed={isOn(s.id)}
              onClick={tap(() => setSystems(cur => toggleIn(cur, s.id, sys.map(x => x.id))))}
            >
              <span className="clt-row-text">
                <b>{s.icon} {s.name}</b>
                <small>{s.cases} cases · {s.hyCases ?? s.cases} high-yield</small>
              </span>
              <span className="clt-box">{isOn(s.id) ? 'On ✓' : 'Off'}</span>
            </button>
          ))}
          {!catalog && <p className="clt-row clt-row--empty">Loading the case files…</p>}
        </div>
        )}
        <div className="clt-toggle" role="group" aria-label="Which diseases">
          <button type="button" className={hyOnly ? 'is-on' : ''} aria-pressed={hyOnly} onClick={tap(() => setHyOnly(true))}>
            <b>HY only</b><small>The {noun}s the USMLE loves</small>
          </button>
          <button type="button" className={!hyOnly ? 'is-on' : ''} aria-pressed={!hyOnly} onClick={tap(() => setHyOnly(false))}>
            <b>Every {noun}</b><small>Low-yield zebras too</small>
          </button>
        </div>

        <div className="clt-panel clt-skip">
          <span className="clt-label">Skip {noun}s you have already had</span>
          <div className="clt-chips">
            {SKIP_CHOICES.map(([n, label]) => (
              <button key={n} type="button" className={`clt-chip clt-chip--word${skipDays === n ? ' is-on' : ''}`} aria-pressed={skipDays === n} onClick={tap(() => setSkipDays(n))}>{label}</button>
            ))}
          </div>
        </div>

        <div className="clt-panel clt-skip">
          <span className="clt-label">For everyone in the room</span>
          <div className="clt-chips">
            <button type="button" className={`clt-chip clt-chip--word${hideTopic ? ' is-on' : ''}`} aria-pressed={hideTopic} onClick={tap(() => setHideTopic(v => !v))}>
              {hideTopic ? '✓ ' : ''}Hide system &amp; topic
            </button>
            <button type="button" className={`clt-chip clt-chip--word${showDdx ? ' is-on' : ''}`} aria-pressed={showDdx} onClick={tap(() => setShowDdx(v => !v))}>
              {showDdx ? '✓ ' : ''}Show what each clue narrows it to
            </button>
          </div>
        </div>

        <ClueSection letter="B" title="Shift length" />
        <div className="clt-panel clt-grid2">
          <div className="clt-field">
            <span className="clt-label">Cases</span>
            <div className="clt-chips">
              {counts.map(n => (
                <button key={n} type="button" className={`clt-chip${count === n ? ' is-on' : ''}`} aria-pressed={count === n} onClick={tap(() => setCount(n))}>{n}</button>
              ))}
            </div>
          </div>
          <div className="clt-field">
            <span className="clt-label">Seconds a case</span>
            <div className="clt-chips">
              {secs.map(n => (
                <button key={n} type="button" className={`clt-chip${seconds === n ? ' is-on' : ''}`} aria-pressed={seconds === n} onClick={tap(() => setSeconds(n))}>{n}</button>
              ))}
            </div>
          </div>
        </div>

        <ClueSection letter="C" title="Clock in" />
        <div className="clt-list">
          <button type="button" className="clt-row is-on" disabled={busy} onClick={tap(() => onQuickPlay(opts))}>
            <span className="clt-row-text"><b>Quick play</b><small>Join a random open room. If none is open, yours becomes the one others join</small></span>
            <span className="clt-box">Play →</span>
          </button>
          <button type="button" className="clt-row" disabled={busy} onClick={tap(() => onCreate(opts))}>
            <span className="clt-row-text"><b>Create a room</b><small>Invite friends with a code, or press Start to play alone</small></span>
            <span className="clt-box">Create →</span>
          </button>
        </div>
        <form className="clt-join" onSubmit={(e) => { e.preventDefault(); if (code.trim()) onJoin(code.trim()); }}>
          <input
            value={code}
            onChange={e => setCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))}
            placeholder="ROOM CODE"
            maxLength={8}
            aria-label="Room code"
            autoComplete="off"
          />
          <button type="submit" className="clt-cta" disabled={!code.trim() || busy}><span>Join room</span><i aria-hidden="true">→</i></button>
        </form>
        {error && <p className="clh-err" role="alert">{error}</p>}

        <details className="clt-how">
          <summary>How to play →</summary>
          <ol>
            <li>Everyone gets the same first clue, a brief and vague history. In Picture mode it comes with an FA image; in Drug mode it describes a drug being used.</li>
            <li>Type a diagnosis (in Drug mode, a drug). Wrong? You get the next, sharper clue. {catalog?.clues || 6} clues per case.</li>
            <li>Stuck? Tear off the next clue without guessing. It still costs an attempt.</li>
            <li>Solved on your 2nd try = 2 attempts. Not solved = 7. Fewest attempts wins.</li>
          </ol>
        </details>
      </div>
    </div>
  );
}

/** The host's settings inside the shared lobby panel (lobby-duel-* look). */
export function ClueLadderLobby({ isHost, options, onChange }) {
  const catalog = useClueCatalog();
  const o = { systems: [], count: 10, seconds: 90, hyOnly: true, skipDays: 1, hideTopic: false, showDdx: false, picture: false, drugs: false, ...(options || {}) };
  useEffect(() => { sendClSeen(socket); }, []);
  const set = (patch) => onChange?.({ ...o, ...patch });
  const counts = catalog?.counts || [5, 10, 15, 20];
  const secs = catalog?.seconds || [60, 90, 120, 180];
  const sys = catalog?.systems || [];
  const allIds = sys.map(s => s.id);
  // Picture Ladder plays its own wards (from /api/clue-ladder/picture).
  const pic = usePictureCatalog(o.picture);
  const picSys = pic?.systems?.length ? pic.systems : sys.filter(s => s.id === 'neuro' || s.id === 'msk');
  const rxSys = catalog?.drugSystems || [];
  const shownSys = o.picture ? picSys : o.drugs ? rxSys : sys;
  const noun = o.drugs ? 'Drugs' : 'Diseases';
  const sysLabel = (o.systems.length ? shownSys.filter(s => o.systems.includes(s.id)) : shownSys)
    .map(s => `${s.icon} ${s.name}`).join(', ') || 'Every system';
  return (
    <div className="lobby-duel-section">
      <p className="lobby-duel-title">{isHost ? 'Clue Ladder settings' : 'The host has set'}</p>
      <div className="lobby-duel-row">
        <span className="lobby-duel-label">Mode</span>
        {isHost ? (
          <div className="lobby-duel-choice">
            <button type="button" className={`lobby-duel-chip${!o.picture && !o.drugs ? ' is-on' : ''}`} aria-pressed={!o.picture && !o.drugs} onClick={() => set({ picture: false, drugs: false, systems: [] })}>📝 Classic</button>
            <button type="button" className={`lobby-duel-chip${o.picture ? ' is-on' : ''}`} aria-pressed={o.picture} onClick={() => set({ picture: true, drugs: false, systems: [] })}>🖼️ Picture</button>
            <button type="button" className={`lobby-duel-chip${o.drugs ? ' is-on' : ''}`} aria-pressed={o.drugs} onClick={() => set({ drugs: true, picture: false, systems: [] })}>💊 Drug</button>
          </div>
        ) : <span className="lobby-duel-value">{o.picture ? '🖼️ Picture: an FA image and one vague line to start' : o.drugs ? '💊 Drug: name the drug from its use, side effects and mechanism' : '📝 Classic'}</span>}
      </div>
      <div className="lobby-duel-row">
        <span className="lobby-duel-label">System</span>
        {isHost ? (
          <div className="lobby-duel-choice">
            {shownSys.map(s => {
              const on = !o.systems.length || o.systems.includes(s.id);
              const ids = o.picture || o.drugs ? shownSys.map(x => x.id) : allIds;
              return (
                <button key={s.id} type="button" className={`lobby-duel-chip${on ? ' is-on' : ''}`} aria-pressed={on} onClick={() => set({ systems: toggleIn(o.systems, s.id, ids) })}>{s.icon} {s.name}</button>
              );
            })}
          </div>
        ) : <span className="lobby-duel-value">{sysLabel}</span>}
      </div>
      <div className="lobby-duel-row">
        <span className="lobby-duel-label">{noun}</span>
        {isHost ? (
          <div className="lobby-duel-choice">
            <button type="button" className={`lobby-duel-chip${o.hyOnly ? ' is-on' : ''}`} aria-pressed={o.hyOnly} onClick={() => set({ hyOnly: true })}>HY only</button>
            <button type="button" className={`lobby-duel-chip${!o.hyOnly ? ' is-on' : ''}`} aria-pressed={!o.hyOnly} onClick={() => set({ hyOnly: false })}>Every {noun.toLowerCase().slice(0, -1)}</button>
          </div>
        ) : <span className="lobby-duel-value">{o.hyOnly ? 'HY only' : `Every ${noun.toLowerCase().slice(0, -1)}`}</span>}
      </div>
      <div className="lobby-duel-row">
        <span className="lobby-duel-label">Skip</span>
        {isHost ? (
          <div className="lobby-duel-choice">
            {SKIP_CHOICES.map(([n, label]) => (
              <button key={n} type="button" className={`lobby-duel-chip${o.skipDays === n ? ' is-on' : ''}`} aria-pressed={o.skipDays === n} onClick={() => set({ skipDays: n })}>{label}</button>
            ))}
          </div>
        ) : <span className="lobby-duel-value">{o.skipDays ? `${noun} ${skipLabel(o.skipDays).toLowerCase()}` : 'Nothing skipped'}</span>}
      </div>
      <div className="lobby-duel-row">
        <span className="lobby-duel-label">Topic</span>
        {isHost ? (
          <div className="lobby-duel-choice">
            <button type="button" className={`lobby-duel-chip${!o.hideTopic ? ' is-on' : ''}`} aria-pressed={!o.hideTopic} onClick={() => set({ hideTopic: false })}>Shown</button>
            <button type="button" className={`lobby-duel-chip${o.hideTopic ? ' is-on' : ''}`} aria-pressed={o.hideTopic} onClick={() => set({ hideTopic: true })}>Hidden until the answer</button>
          </div>
        ) : <span className="lobby-duel-value">{o.hideTopic ? 'System and topic hidden until the answer' : 'System and topic shown'}</span>}
      </div>
      <div className="lobby-duel-row">
        <span className="lobby-duel-label">Differential</span>
        {isHost ? (
          <div className="lobby-duel-choice">
            <button type="button" className={`lobby-duel-chip${!o.showDdx ? ' is-on' : ''}`} aria-pressed={!o.showDdx} onClick={() => set({ showDdx: false })}>After the answer</button>
            <button type="button" className={`lobby-duel-chip${o.showDdx ? ' is-on' : ''}`} aria-pressed={o.showDdx} onClick={() => set({ showDdx: true })}>Under every clue</button>
          </div>
        ) : <span className="lobby-duel-value">{o.showDdx ? 'Shown under every clue' : 'Shown after the answer'}</span>}
      </div>
      <div className="lobby-duel-row">
        <span className="lobby-duel-label">Cases</span>
        {isHost ? (
          <div className="lobby-duel-choice">
            {counts.map(n => (
              <button key={n} type="button" className={`lobby-duel-chip${o.count === n ? ' is-on' : ''}`} aria-pressed={o.count === n} onClick={() => set({ count: n })}>{n}</button>
            ))}
          </div>
        ) : <span className="lobby-duel-value">{o.count} cases</span>}
      </div>
      <div className="lobby-duel-row">
        <span className="lobby-duel-label">Time</span>
        {isHost ? (
          <div className="lobby-duel-choice">
            {secs.map(n => (
              <button key={n} type="button" className={`lobby-duel-chip${o.seconds === n ? ' is-on' : ''}`} aria-pressed={o.seconds === n} onClick={() => set({ seconds: n })}>{n}s</button>
            ))}
          </div>
        ) : <span className="lobby-duel-value">{o.seconds}s a case</span>}
      </div>
      <p className="lobby-duel-note">
        Each case starts vague and gets sharper with every wrong guess. Six clues, six attempts.
        Fewest total attempts wins; an unsolved case counts as 7. Skipping looks at what everyone in the room has had.
      </p>
    </div>
  );
}
