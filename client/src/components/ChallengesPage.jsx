import { useEffect, useMemo, useState } from 'react';
import { PLANNER_MODES, modeInfo } from '../planner/plan';
import {
  KINDS, kindInfo, challengeStatus, STATUS_LABEL, fmtAmount, useChallenges,
  addDays, daysBetween, parseDay, today, newId, isTime, fmtTime,
} from '../challenges/challenges';
import './ChallengesPage.css';

/**
 * Personal Challenges (/challenges): goals a player sets themselves over a
 * number of days — "finish all of Inner Circle in 30 days", "1,000 questions
 * by exam day" — as many as they like at once, each tracked automatically.
 */

// Where to go to work on a challenge ("Play" on its card), by mode.
const PLAY = {
  inner_circle: '/inner-circle', hy_diseases: '/hy-diseases', hy_pathology: '/hy-pathology', hy_pharmacology: '/hy-pharmacology',
  hy_bigotry: '/hy-bigotry', hy_risk: '/hy-risk-factors', hy_anatomy: '/hy-anatomy', hy_screening: '/hy-screening', hy_prognosis: '/hy-prognosis', past_usmle: '/past-usmle', hy_next_step: '/hy-next-step', uw_concise: '/mw-concise', mw_rapid: '/mw-rapid', medrx_rapid: '/medrx-rapid', hy_diseases_rapid: '/hy-diseases-rapid', hy_pathology_rapid: '/hy-pathology-rapid', hy_pharmacology_rapid: '/hy-pharmacology-rapid', hy_words: '/hy-words', fa_hy_qs: '/fa-hy-qs', fa_images: '/fa-images', fa_trivia: '/fa-trivia',
  hy_arrows: '/hy-arrows', amboss_200: '/amboss-200-concepts', amboss_200_concepts_practice: '/amboss-200-concepts', amboss_200_concise: '/amboss-200-concise',
  amboss_qbank: '/amboss-qbank', amboss_hy_ethics: '/amboss-ethics', kaplan_hy_ethics: '/kaplan-ethics',
  question_bank_practice: '/medworld', medrx_practice: '/medrx', mehlman_rapid_fire_practice: '/mehlman-rapid-fire',
  saudi_mle_practice: '/saudi-mle', ore_lds_practice: '/ore-lds', clinical_practice: '/clinical', oet_practice: '/oet',
  anki: '/anki', hy_flashcards: '/hy-flashcards', hy_blitz: '/hy-blitz',
  ecg_reader: '/ecg-reader', abg_reader: '/abg-reader', muscle_mapper: '/muscle-mapper', biostats_lab: '/biostats-lab',
  spot_the_diagnosis: '/spot-the-diagnosis', genetics_roulette: '/genetics-roulette', drug_match: '/drug-match',
  lab_range: '/lab-values', murmurs: '/murmurs', pv_loops: '/pv-loops', clot_cascade: '/clot-cascade',
  vitamin_vault: '/vitamin-vault', pathway_navigator: '/pathway-navigator', onco_atlas: '/onco-atlas',
};
const LENGTHS = [7, 14, 30, 60, 90];

const fmtDate = (s) => parseDay(s).toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
const fmtDateLong = (s) => parseDay(s).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
/** "Fri, 5 Dec 2026" or "Fri, 5 Dec 2026 at 1:00 PM" when a start time is set. */
const fmtStart = (c) => fmtDateLong(c.start) + (isTime(c.startTime) ? ` at ${fmtTime(c.startTime)}` : '');

function scopeOf(c, targets) {
  if (c.kind === 'cover') {
    const t = targets.find(x => x.key === c.scope);
    return { icon: t?.icon || '🏁', label: t?.label || c.scope };
  }
  const m = modeInfo(c.scope);
  return { icon: m.icon, label: c.scope === '_all' ? 'any mode' : m.label };
}

function autoTitle(c, targets) {
  const n = daysBetween(c.start, c.end) + 1;
  const s = scopeOf(c, targets);
  if (c.kind === 'cover') return `Finish ${s.label.replace(/ — whole Qbank| — every system/, '')} in ${n} days`;
  if (c.kind === 'days') return `Study on ${c.target} of ${n} days${c.scope === '_all' ? '' : ` (${s.label})`}`;
  const amt = c.kind === 'minutes' ? `${Math.round(c.target / 6) / 10} hours` : `${c.target.toLocaleString()} questions`;
  return `${amt} of ${s.label} in ${n} days`;
}

function playLink(c) {
  const mode = c.kind === 'cover' ? c.scope.split(':')[0] : c.scope;
  return PLAY[mode] || null;
}

// ── New challenge form ───────────────────────────────────────────────────
const PRESETS = [
  { label: 'All of Inner Circle in 30 days', v: { kind: 'cover', scope: 'inner_circle', days: 30 } },
  { label: 'One Inner Circle system in 7 days', v: { kind: 'cover', scope: 'inner_circle:cardio', days: 7 } },
  { label: 'HY Diseases in 21 days', v: { kind: 'cover', scope: 'hy_diseases', days: 21 } },
  { label: 'MW Concise Nephrology in 14 days', v: { kind: 'cover', scope: 'uw_concise:nephro', days: 14 } },
  { label: 'HY Bigotry in 7 days', v: { kind: 'cover', scope: 'hy_bigotry', days: 7 } },
  { label: 'Risk Factors in 7 days', v: { kind: 'cover', scope: 'hy_risk', days: 7 } },
  { label: 'HY Anatomy in 7 days', v: { kind: 'cover', scope: 'hy_anatomy', days: 7 } },
  { label: 'HY Screening in 5 days', v: { kind: 'cover', scope: 'hy_screening', days: 5 } },
  { label: 'HY Prognosis in 5 days', v: { kind: 'cover', scope: 'hy_prognosis', days: 5 } },
  { label: 'Past USMLE in 30 days', v: { kind: 'cover', scope: 'past_usmle', days: 30 } },
  { label: 'Best Next Step in 7 days', v: { kind: 'cover', scope: 'hy_next_step', days: 7 } },
  { label: 'FA HY Qs in 30 days', v: { kind: 'cover', scope: 'fa_hy_qs', days: 30 } },
  { label: '1,000 questions in 30 days', v: { kind: 'questions', scope: '_all', target: 1000, days: 30 } },
  { label: '40 hours of study in 30 days', v: { kind: 'minutes', scope: '_all', target: 40, days: 30 } },
  { label: 'Study 25 of the next 30 days', v: { kind: 'days', scope: '_all', target: 25, days: 30 } },
];

const BLANK = { kind: 'cover', scope: 'inner_circle', target: '', days: 30, start: '', startTime: '', title: '', countPrior: false };

function NewChallenge({ targets, onAdd, onCancel }) {
  const [f, setF] = useState(() => ({ ...BLANK, start: today() }));
  const set = (patch) => setF(x => ({ ...x, ...patch }));
  const days = Math.max(1, Math.min(730, Math.round(Number(f.days) || 0)));
  const end = addDays(f.start || today(), days - 1);
  const cover = targets.find(t => t.key === f.scope);

  const pickKind = (kind) => {
    if (kind === f.kind) return;
    set(kind === 'cover'
      ? { kind, scope: 'inner_circle', target: '' }
      : { kind, scope: f.kind === 'cover' ? '_all' : f.scope, target: kind === 'days' ? Math.min(days, Math.round(days * 0.8)) : '' });
  };

  const modes = PLANNER_MODES.filter(m => f.kind !== 'questions' || m.mode === '_all' || m.unit === 'questions');
  const groups = [...new Set(modes.map(m => m.group))];
  const coverGroups = [...new Set(targets.map(t => t.group))];

  const rawTarget = Number(f.target);
  const target = f.kind === 'cover' ? cover?.total || 0
    : f.kind === 'minutes' ? Math.round(rawTarget * 60)
    : Math.round(rawTarget);
  let problem = '';
  if (!f.start) problem = 'Pick a start date.';
  else if (f.startTime && !isTime(f.startTime)) problem = 'Pick a start time, or clear it.';
  else if (f.kind === 'cover' && !cover) problem = 'Pick a question bank.';
  else if (f.kind !== 'cover' && !(target > 0)) problem = f.kind === 'minutes' ? 'How many hours?' : f.kind === 'days' ? 'On how many days?' : 'How many questions?';
  else if (f.kind === 'days' && target > days) problem = `Only ${days} days in the challenge.`;

  const perDay = f.kind === 'cover' ? (cover?.total || 0) / days
    : f.kind === 'minutes' ? target / days : f.kind === 'questions' ? target / days : null;

  const submit = (e) => {
    e.preventDefault();
    if (problem) return;
    onAdd({
      id: newId(), title: f.title.trim(), kind: f.kind, scope: f.scope, target,
      start: f.start, startTime: isTime(f.startTime) ? f.startTime : '', end, countPrior: f.kind === 'cover' && f.countPrior, created: new Date().toISOString(),
    });
  };

  return (
    <form className="pc-form" onSubmit={submit} aria-label="New challenge">
      <div className="pc-form-head">
        <h2>New challenge</h2>
        <button type="button" className="pc-link" onClick={onCancel}>Cancel</button>
      </div>

      <div className="pc-presets" aria-label="Quick starts">
        {PRESETS.map(p => (
          <button key={p.label} type="button" className="pc-chip"
            onClick={() => setF({ ...BLANK, start: today(), ...p.v, target: p.v.target ?? '' })}>{p.label}</button>
        ))}
      </div>

      <fieldset className="pc-kinds">
        <legend>Type of challenge</legend>
        {KINDS.map(k => (
          <label key={k.id} className={`pc-kind${f.kind === k.id ? ' is-on' : ''}`}>
            <input type="radio" name="kind" value={k.id} checked={f.kind === k.id} onChange={() => pickKind(k.id)} />
            <span className="pc-kind-icon" aria-hidden="true">{k.icon}</span>
            <b>{k.label}</b>
            <small>{k.hint}</small>
          </label>
        ))}
      </fieldset>

      <div className="pc-grid">
        <label className="pc-field pc-field--wide">
          <span>{f.kind === 'cover' ? 'Question bank' : 'Counts from'}</span>
          {f.kind === 'cover' ? (
            <select value={f.scope} onChange={e => set({ scope: e.target.value })}>
              {coverGroups.map(g => (
                <optgroup key={g} label={g}>
                  {targets.filter(t => t.group === g).map(t => (
                    <option key={t.key} value={t.key}>{t.icon} {t.label} ({t.total.toLocaleString()} Qs)</option>
                  ))}
                </optgroup>
              ))}
            </select>
          ) : (
            <select value={f.scope} onChange={e => set({ scope: e.target.value })}>
              {groups.map(g => (
                <optgroup key={g} label={g}>
                  {modes.filter(m => m.group === g).map(m => <option key={m.mode} value={m.mode}>{m.icon} {m.label}</option>)}
                </optgroup>
              ))}
            </select>
          )}
        </label>

        {f.kind !== 'cover' && (
          <label className="pc-field">
            <span>{f.kind === 'minutes' ? 'Hours' : f.kind === 'days' ? 'Days to study' : 'Questions'}</span>
            <input type="number" inputMode="decimal" min="1" step={f.kind === 'minutes' ? '0.5' : '1'}
              max={f.kind === 'days' ? days : undefined}
              value={f.target} onChange={e => set({ target: e.target.value })} placeholder={f.kind === 'minutes' ? '40' : f.kind === 'days' ? '25' : '1000'} />
          </label>
        )}

        <label className="pc-field">
          <span>Starts</span>
          <input type="date" value={f.start} onChange={e => set({ start: e.target.value })} />
        </label>

        <label className="pc-field">
          <span>Start time (optional)</span>
          <span className="pc-time">
            <input type="time" value={f.startTime} step="300" onChange={e => set({ startTime: e.target.value })} aria-label="Start time" />
            {f.startTime && <button type="button" className="pc-link" onClick={() => set({ startTime: '' })}>Clear</button>}
          </span>
        </label>

        <div className="pc-field">
          <span>Length (days)</span>
          <div className="pc-length">
            <input type="number" min="1" max="730" value={f.days} aria-label="Length in days"
              onChange={e => set({ days: e.target.value })} />
            {LENGTHS.map(n => (
              <button key={n} type="button" className={`pc-chip pc-chip--sm${days === n ? ' is-on' : ''}`} onClick={() => set({ days: n })}>{n}</button>
            ))}
          </div>
        </div>

        <label className="pc-field">
          <span>Or finish by</span>
          <input type="date" value={end} min={f.start}
            onChange={e => { if (e.target.value && f.start) set({ days: Math.max(1, daysBetween(f.start, e.target.value) + 1) }); }} />
        </label>

        <label className="pc-field pc-field--wide">
          <span>Name (optional)</span>
          <input type="text" maxLength={80} value={f.title} placeholder={autoTitle({ ...f, target: target || 0, end }, targets)}
            onChange={e => set({ title: e.target.value })} />
        </label>
      </div>

      {f.kind === 'cover' && (
        <label className="pc-check">
          <input type="checkbox" checked={f.countPrior} onChange={e => set({ countPrior: e.target.checked })} />
          Count questions I've already done before the start date
        </label>
      )}

      <p className="pc-form-sum">
        {problem ? <span className="pc-warn">{problem}</span> : (
          <>
            {fmtStart(f)} → {fmtDateLong(end)} · {days} day{days === 1 ? '' : 's'}
            {perDay != null && <> · about <b>{f.kind === 'minutes' ? fmtAmount({ kind: 'minutes' }, perDay) : Math.ceil(perDay).toLocaleString() + ' Qs'}</b> a day</>}
          </>
        )}
      </p>
      {isTime(f.startTime) && <p className="pc-hint">Only study from {fmtTime(f.startTime)} on {fmtDateLong(f.start)} onwards counts toward this challenge.</p>}
      {f.kind === 'cover' && <p className="pc-hint">A question counts once you've answered and rated it in the bank, so rate each one as you go.</p>}

      <div className="pc-form-actions">
        <button type="submit" className="pc-btn pc-btn--gold" disabled={!!problem}>Start challenge</button>
      </div>
    </form>
  );
}

// ── One challenge ────────────────────────────────────────────────────────
function DailyBars({ c, daily, perDay }) {
  if (!daily?.length || daily.length < 2) return null;
  const shown = daily.slice(-30);
  const max = Math.max(1, ...shown, c.kind === 'days' ? 1 : perDay || 0);
  return (
    <div className="pc-bars" aria-hidden="true" title="Each day so far">
      {shown.map((v, i) => (
        <i key={i} style={{ height: `${Math.max(v > 0 ? 8 : 3, (v / max) * 100)}%` }} className={v > 0 ? 'is-on' : ''} />
      ))}
    </div>
  );
}

function ChallengeCard({ c, p, targets, onDelete }) {
  const [confirming, setConfirming] = useState(false);
  const st = challengeStatus(c, p);
  const s = scopeOf(c, targets);
  const link = playLink(c);
  const unit = c.kind === 'minutes' ? '' : c.kind === 'days' ? ' days' : ' Qs';
  const ongoing = st.status === 'on-track' || st.status === 'behind';

  let line;
  if (st.status === 'done') line = '🎉 Challenge complete!';
  else if (st.status === 'upcoming') line = `Starts ${c.start === today() ? `today${isTime(c.startTime) ? ` at ${fmtTime(c.startTime)}` : ''}` : fmtStart(c)}. About ${fmtAmount(c, c.target / st.span, { short: c.kind !== 'minutes' })}${unit} a day.`;
  else if (st.status === 'missed') line = `Ended ${fmtDateLong(c.end)} with ${Math.round(st.pct)}% done.`;
  else if (c.kind === 'days') line = st.doneToday >= 1 ? 'Today counts ✓' : `Study today to count it. ${fmtAmount(c, st.left)} still to go in ${st.daysLeft} days.`;
  else {
    const need = fmtAmount(c, st.perDay, { short: c.kind !== 'minutes' }) + unit;
    line = st.todayMet
      ? `Today's share done ✓ (${fmtAmount(c, st.doneToday, { short: c.kind !== 'minutes' })}${unit})`
      : `Today: ${fmtAmount(c, st.doneToday, { short: c.kind !== 'minutes' })} of ${need}`;
  }

  return (
    <article className={`pc-card pc-card--${st.status}`}>
      <header className="pc-card-head">
        <span className="pc-card-icon" aria-hidden="true">{s.icon}</span>
        <div className="pc-card-title">
          <h3>{c.title || autoTitle(c, targets)}</h3>
          <p>{kindInfo(c.kind).label} · {s.label} · {fmtDate(c.start)}{isTime(c.startTime) ? ` ${fmtTime(c.startTime)}` : ''} – {fmtDate(c.end)}</p>
        </div>
        <span className={`pc-status pc-status--${st.status}`}>{STATUS_LABEL[st.status]}</span>
      </header>

      <div className="pc-progress" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(st.pct)}
        aria-label={`${Math.round(st.pct)}% done`}>
        <span className="pc-progress-fill" style={{ width: `${st.pct}%` }} />
        {ongoing && st.expectedPct > 0 && st.expectedPct < 100 && (
          <span className="pc-progress-pace" style={{ left: `${st.expectedPct}%` }} title="Where an even pace would be" />
        )}
      </div>

      <div className="pc-nums">
        <span><b>{p ? fmtAmount(c, st.done, { short: true }) : '…'}</b> / {fmtAmount(c, c.target, { short: true })}{unit}</span>
        <span>{Math.round(st.pct)}%</span>
        {ongoing && <span>Day {st.dayNo} of {st.span} · {st.daysLeft} day{st.daysLeft === 1 ? '' : 's'} left</span>}
      </div>

      <div className="pc-card-foot">
        <p className={`pc-line${st.status === 'behind' ? ' is-behind' : ''}`}>{line}
          {st.status === 'behind' && c.kind !== 'days' && <> · {fmtAmount(c, st.expected - st.done, { short: c.kind !== 'minutes' })}{unit} behind an even pace</>}
        </p>
        {ongoing && <DailyBars c={c} daily={p?.daily} perDay={st.perDay} />}
      </div>

      <div className="pc-card-actions">
        {link && ongoing && <a className="pc-btn pc-btn--sm" href={link}>Study now →</a>}
        {c.countPrior && <span className="pc-tag">Includes {p?.prior || 0} done before the start</span>}
        <span className="pc-spacer" />
        {confirming ? (
          <>
            <span className="pc-confirm">Delete this challenge?</span>
            <button type="button" className="pc-link pc-link--danger" onClick={() => onDelete(c.id)}>Delete</button>
            <button type="button" className="pc-link" onClick={() => setConfirming(false)}>Keep</button>
          </>
        ) : (
          <button type="button" className="pc-link pc-link--danger" onClick={() => setConfirming(true)}>Delete</button>
        )}
      </div>
    </article>
  );
}

// ── Page ─────────────────────────────────────────────────────────────────
export default function ChallengesPage() {
  const ch = useChallenges();
  const [adding, setAdding] = useState(false);
  const [showPast, setShowPast] = useState(false);
  // Re-check every minute so a challenge with a start time (e.g. 13:00) goes
  // from "Starts soon" to active on its own.
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setTick(n => n + 1), 60000);
    return () => clearInterval(t);
  }, []);

  const groups = useMemo(() => {
    const withSt = ch.list.map(c => ({ c, st: challengeStatus(c, ch.progress[c.id]) }));
    const active = withSt.filter(x => x.st.status === 'on-track' || x.st.status === 'behind').sort((a, b) => a.c.end.localeCompare(b.c.end));
    const upcoming = withSt.filter(x => x.st.status === 'upcoming').sort((a, b) => a.c.start.localeCompare(b.c.start));
    const past = withSt.filter(x => x.st.status === 'done' || x.st.status === 'missed').sort((a, b) => b.c.end.localeCompare(a.c.end));
    return { active, upcoming, past };
  }, [ch.list, ch.progress, tick]); // eslint-disable-line react-hooks/exhaustive-deps

  const add = (c) => { ch.save([...ch.list, c], { refresh: true }); setAdding(false); };
  const del = (id) => ch.save(ch.list.filter(c => c.id !== id));

  const onTrack = groups.active.filter(x => x.st.status === 'on-track').length;
  const done = groups.past.filter(x => x.st.status === 'done').length;
  const full = ch.list.length >= 20;

  const card = ({ c }) => <ChallengeCard key={c.id} c={c} p={ch.progress[c.id]} targets={ch.targets} onDelete={del} />;

  return (
    <div className="pc">
      <div className="pc-wrap">
        <header className="pc-head">
          <button type="button" className="pc-back" onClick={() => { window.location.href = '/'; }}>← Home</button>
          <div className="pc-title">
            <p className="pc-kicker">YOUR GOALS</p>
            <h1>Personal Challenges</h1>
          </div>
          <a className="pc-btn" href="/planner">📅 Week Planner</a>
          {!adding && ch.error !== 'signin' && (
            <button type="button" className="pc-btn pc-btn--gold" disabled={full} onClick={() => setAdding(true)}
              title={full ? 'You can run up to 20 challenges at once' : undefined}>+ New challenge</button>
          )}
        </header>

        {ch.error === 'signin' ? (
          <p className="pc-note">Sign in to set yourself challenges.</p>
        ) : (
          <>
            {ch.localOnly && <p className="pc-note pc-note--warn">Your challenges are saved in this browser only for now (the database table hasn't been set up yet). Progress still updates as normal.</p>}
            {ch.error === 'offline' && <p className="pc-note pc-note--warn">Couldn't reach the server, so progress isn't up to date.</p>}

            {adding && <NewChallenge targets={ch.targets} onAdd={add} onCancel={() => setAdding(false)} />}

            {ch.loading && !ch.list.length ? (
              <p className="pc-note">Loading your challenges…</p>
            ) : !ch.list.length && !adding ? (
              <section className="pc-empty">
                <p className="pc-empty-big">🏆</p>
                <h2>Set yourself a challenge</h2>
                <p>Pick a goal and a deadline — finish all of Inner Circle in 30 days, answer 1,000 questions before your exam, study 25 days this month. Run as many as you like; progress fills in by itself as you study.</p>
                <button type="button" className="pc-btn pc-btn--gold" onClick={() => setAdding(true)}>+ New challenge</button>
              </section>
            ) : (
              <>
                {ch.list.length > 0 && (
                  <div className="pc-stats">
                    <span><b>{groups.active.length}</b><i>active</i></span>
                    <span><b>{onTrack}/{groups.active.length || 0}</b><i>on track</i></span>
                    <span><b>{groups.upcoming.length}</b><i>starting soon</i></span>
                    <span><b>{done}</b><i>completed</i></span>
                  </div>
                )}
                {groups.active.length > 0 && <section className="pc-list" aria-label="Active challenges">{groups.active.map(card)}</section>}
                {groups.upcoming.length > 0 && (
                  <>
                    <h2 className="pc-section">Starting soon</h2>
                    <section className="pc-list">{groups.upcoming.map(card)}</section>
                  </>
                )}
                {groups.past.length > 0 && (
                  <>
                    <button type="button" className="pc-section pc-section--toggle" aria-expanded={showPast} onClick={() => setShowPast(v => !v)}>
                      {showPast ? '▾' : '▸'} Finished ({groups.past.length})
                    </button>
                    {showPast && <section className="pc-list">{groups.past.map(card)}</section>}
                  </>
                )}
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
