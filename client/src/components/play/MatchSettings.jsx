import { useState, useEffect } from 'react';
import { authFetch } from '../../auth';
import { DUEL_JOURNEY, DUEL_SOURCES } from './modes';

export default function MatchSettings({ lobbyGameMode, lobbyModeData, isHost, duelOptions, onDuelOptions }) {
  const [subjects, setSubjects] = useState([]);
  const [chapters, setChapters] = useState([]);
  // A duel keeps its own pool as the default; every other mode defaults to
  // the questions it has always played.
  const isDuel = lobbyGameMode === 'pvp_duel';
  const duelSource = duelOptions?.source || (isDuel ? 'pvp_duel' : 'default');
  const duelIsJourney = duelSource === DUEL_JOURNEY;

  useEffect(() => {
    let cancelled = false;
    authFetch('/api/subjects')
      .then(r => r.json())
      .then(d => {
        if (cancelled) return;
        // Only the ones that are switched on. /api/subjects returns the
        // inactive ones too (sorted after the active ones), and the first
        // version of this filter only dropped an explicit `false` — so a
        // row with no value at all, which the rest of the app treats as off,
        // was still being offered as something to duel over.
        //
        // Truthiness, to match how every other screen reads this column.
        const list = (d?.subjects || [])
          .filter(x => x && x.id && x.active)
          .map(x => ({ id: String(x.id).toLowerCase(), name: x.name || x.id }));
        setSubjects(list);
      })
      .catch(() => { /* the duel still plays, it just cannot be narrowed */ });
    return () => { cancelled = true; };
  }, []);
  useEffect(() => {
    if (!duelIsJourney || chapters.length) return undefined;
    let cancelled = false;
    authFetch('/api/journey-chapters')
      .then(r => r.json())
      .then(d => {
        if (cancelled) return;
        setChapters((d?.chapters || []).filter(c => c && c.id));
      })
      .catch(() => { /* the duel still plays; it just cannot be narrowed */ });
    return () => { cancelled = true; };
  }, [duelIsJourney, chapters.length]);

  const chapterName = (id) => chapters.find(c => c.id === id)?.name || 'that chapter';

  // ── Narrowing a Journey match: subject → chapter → level ────────────────
  //
  // Chapters carry their subject, so one fetch of the whole list is also the
  // list of subjects — and the reason the chapter row needed this in the
  // first place is that chapter NAMES repeat across subjects. Six chapters
  // called "Embryology", one per subject, are indistinguishable in a flat
  // list; inside their subject they are obvious.
  const journeySubject = duelOptions?.journeySubject || null;
  const journeyChapterId = duelOptions?.chapterId || null;

  const journeySubjects = (() => {
    const seen = new Map();
    for (const c of chapters) {
      const id = String(c.subject || '').toLowerCase();
      if (!id || seen.has(id)) continue;
      seen.set(id, subjects.find(s => s.id === id)?.name
        || id.replace(/[_-]+/g, ' ').replace(/\b\w/g, ch => ch.toUpperCase()));
    }
    return [...seen].map(([id, name]) => ({ id, name }));
  })();

  // Only the chosen subject's chapters. No subject chosen is every chapter,
  // which is what the whole Journey means here.
  const journeyChapters = journeySubject
    ? chapters.filter(c => String(c.subject || '').toLowerCase() === journeySubject)
    : chapters;

  // Levels of the chosen chapter. Fetched only once a chapter is picked —
  // there is no such thing as "the levels" without one, and the endpoint
  // says so by returning nothing.
  // Never show or select levels from the previous chapter during a slow fetch.
  const [loaded, setLoaded] = useState(null);
  const levels = loaded && loaded.chapterId === journeyChapterId ? loaded.levels : [];
  useEffect(() => {
    if (!duelIsJourney || !journeyChapterId) return;
    let cancelled = false;
    authFetch(`/api/journey-levels?chapter_id=${encodeURIComponent(journeyChapterId)}`)
      .then(r => r.json())
      .then(d => { if (!cancelled) setLoaded({ chapterId: journeyChapterId, levels: (d?.levels || []).filter(l => l && l.id) }); })
      .catch(() => { if (!cancelled) setLoaded(null); });
    return () => { cancelled = true; };
  }, [duelIsJourney, journeyChapterId]);

  const levelName = (id) => levels.find(l => l.id === id)?.name || 'that level';

  // Choosing higher up clears what was chosen below it: a chapter from
  // another subject, or a level from another chapter, would silently decide
  // the match while the screen showed the subject the host actually picked.
  const pickJourneySubject = (id) =>
    onDuelOptions?.({ ...duelOptions, journeySubject: id, chapterId: null, levelId: null });
  const pickJourneyChapter = (id) =>
    onDuelOptions?.({ ...duelOptions, chapterId: id, levelId: null });

  // What the host has narrowed to, always an array so the chips below can
  // treat "nothing chosen" and "field missing" the same way.
  const duelSubjects = Array.isArray(duelOptions?.subjects) ? duelOptions.subjects : [];
  // A system's name for the player who did NOT choose it. Falls back to the
  // id, tidied, if the list has not arrived.
  const subjectName = (id) => subjects.find(x => x.id === id)?.name
    || String(id).replace(/[_-]+/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

  return (
    <div className="lobby-duel-section">
      <p className="lobby-duel-title">
        {isHost ? (isDuel ? 'Duel settings' : 'Match settings') : 'The host has set'}
      </p>

      <div className="lobby-duel-row">
        <span className="lobby-duel-label">Questions from</span>
        {isHost ? (
          <select
            className="lobby-duel-select"
            value={duelSource}
            onChange={(e) => onDuelOptions?.({ ...duelOptions, source: e.target.value })}
          >
            {DUEL_SOURCES.filter(s => !s.modes || s.modes.includes(lobbyGameMode)).map(s => (
              <option key={s.id} value={s.id}>{s.label}</option>
            ))}
          </select>
        ) : (
          <span className="lobby-duel-value">
            {DUEL_SOURCES.find(s => s.id === duelSource)?.label}
          </span>
        )}
      </div>

      {/* ── Which way through the Journey ──────────────────────
          The Journey has two question sets over the same chapters:
          Thorough, everything written, and Rapid, the short one.
          A match drawn from it has to say which, or it would be
          drawing from whichever one happened to be the default. */}
      {duelIsJourney && (
        <div className="lobby-duel-row">
          <span className="lobby-duel-label">Question set</span>
          {isHost ? (
            <div className="lobby-duel-choice">
              <button
                type="button"
                className={`lobby-duel-chip${(duelOptions?.journeyTrack || 'full') === 'full' ? ' is-on' : ''}`}
                onClick={() => onDuelOptions?.({ ...duelOptions, journeyTrack: 'full' })}
              >
                📖 Thorough
              </button>
              <button
                type="button"
                className={`lobby-duel-chip${duelOptions?.journeyTrack === 'rapid' ? ' is-on' : ''}`}
                onClick={() => onDuelOptions?.({ ...duelOptions, journeyTrack: 'rapid' })}
              >
                ⚡ Rapid
              </button>
            </div>
          ) : (
            <span className="lobby-duel-value">
              {duelOptions?.journeyTrack === 'rapid' ? 'Rapid — the short set' : 'Thorough — the full set'}
            </span>
          )}
        </div>
      )}

      {/* How a duel is won, how long it runs, whether the ability
          dock and the explanations appear — all of it is duel
          machinery. The other modes have their own rules and only
          share the question-source part above. */}
      {isDuel && (
      <div className="lobby-duel-row">
        <span className="lobby-duel-label">Won by</span>
        {isHost ? (
          <div className="lobby-duel-choice">
            <button
              type="button"
              className={`lobby-duel-chip${(duelOptions?.winBy || 'hp') === 'hp' ? ' is-on' : ''}`}
              onClick={() => onDuelOptions?.({ ...duelOptions, winBy: 'hp' })}
            >
              Last one standing
            </button>
            <button
              type="button"
              className={`lobby-duel-chip${duelOptions?.winBy === 'rounds' ? ' is-on' : ''}`}
              onClick={() => onDuelOptions?.({ ...duelOptions, winBy: 'rounds' })}
            >
              Set questions
            </button>
          </div>
        ) : (
          <span className="lobby-duel-value">
            {duelOptions?.winBy === 'rounds'
              ? `${duelOptions?.rounds || 10} questions`
              : 'Last one standing'}
          </span>
        )}
      </div>
      )}

      {isDuel && duelOptions?.winBy === 'rounds' && isHost && (
        <div className="lobby-duel-row">
          <span className="lobby-duel-label">How many</span>
          <div className="lobby-duel-choice">
            {[5, 10, 15, 20].map(n => (
              <button
                key={n}
                type="button"
                className={`lobby-duel-chip${(duelOptions?.rounds || 10) === n ? ' is-on' : ''}`}
                onClick={() => onDuelOptions?.({ ...duelOptions, rounds: n })}
              >
                {n}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── Narrowing a Journey match ─────────────────────────
          Subject, then a chapter inside it, then a level inside
          that — each step appearing only once the one above it
          has been made, because each only means anything inside
          the last. This replaces the systems row rather than
          sitting beside it: the Journey's questions carry no
          system of their own, so narrowing by both would filter
          every one of them out. */}
      {duelIsJourney && (
        <div className="lobby-duel-row lobby-duel-row--stack">
          <span className="lobby-duel-label">Subject</span>
          {isHost ? (
            <div className="lobby-duel-subjects">
              <button
                type="button"
                className={`lobby-duel-chip${!journeySubject ? ' is-on' : ''}`}
                onClick={() => pickJourneySubject(null)}
              >
                Every subject
              </button>
              {journeySubjects.map(sub => (
                <button
                  key={sub.id}
                  type="button"
                  className={`lobby-duel-chip${journeySubject === sub.id ? ' is-on' : ''}`}
                  aria-pressed={journeySubject === sub.id}
                  onClick={() => pickJourneySubject(sub.id)}
                >
                  {sub.name}
                </button>
              ))}
              {journeySubjects.length === 0 && (
                <span className="lobby-duel-value">No subjects to choose from</span>
              )}
            </div>
          ) : (
            <span className="lobby-duel-value">
              {journeySubject
                ? (journeySubjects.find(x => x.id === journeySubject)?.name || journeySubject)
                : 'Every subject'}
            </span>
          )}
        </div>
      )}

      {/* A chapter is a chapter OF a subject, so this waits for
         one. Chapter names repeat across subjects — six called
         "Embryology" in one flat list told you nothing. */}
      {duelIsJourney && journeySubject && (
        <div className="lobby-duel-row lobby-duel-row--stack">
          <span className="lobby-duel-label">Chapter</span>
          {isHost ? (
            <div className="lobby-duel-subjects">
              <button
                type="button"
                className={`lobby-duel-chip${!journeyChapterId ? ' is-on' : ''}`}
                onClick={() => pickJourneyChapter(null)}
              >
                Every chapter
              </button>
              {journeyChapters.map(c => (
                <button
                  key={c.id}
                  type="button"
                  className={`lobby-duel-chip${journeyChapterId === c.id ? ' is-on' : ''}`}
                  aria-pressed={journeyChapterId === c.id}
                  onClick={() => pickJourneyChapter(c.id)}
                >
                  {c.name}
                </button>
              ))}
              {journeyChapters.length === 0 && (
                <span className="lobby-duel-value">That subject has no chapters yet</span>
              )}
            </div>
          ) : (
            <span className="lobby-duel-value">
              {journeyChapterId ? chapterName(journeyChapterId) : 'Every chapter'}
            </span>
          )}
        </div>
      )}

      {/* And a level is a level OF a chapter. "All levels" is the
         whole chapter, which is what it was before this existed. */}
      {duelIsJourney && journeyChapterId && (
        <div className="lobby-duel-row lobby-duel-row--stack">
          <span className="lobby-duel-label">Level</span>
          {isHost ? (
            <div className="lobby-duel-subjects">
              <button
                type="button"
                className={`lobby-duel-chip${!duelOptions?.levelId ? ' is-on' : ''}`}
                onClick={() => onDuelOptions?.({ ...duelOptions, levelId: null })}
              >
                All levels
              </button>
              {levels.map(l => (
                <button
                  key={l.id}
                  type="button"
                  className={`lobby-duel-chip${duelOptions?.levelId === l.id ? ' is-on' : ''}`}
                  aria-pressed={duelOptions?.levelId === l.id}
                  onClick={() => onDuelOptions?.({ ...duelOptions, levelId: l.id })}
                >
                  {l.name}
                </button>
              ))}
              {levels.length === 0 && (
                <span className="lobby-duel-value">That chapter has no levels yet</span>
              )}
            </div>
          ) : (
            <span className="lobby-duel-value">
              {duelOptions?.levelId ? levelName(duelOptions.levelId) : 'All levels'}
            </span>
          )}
        </div>
      )}

      {/* ── Which systems ──────────────────────────────────
          A duel used to take whatever the pool held. Picking one
          system makes it a cardiology duel; picking several mixes
          exactly those; picking none is everything, which is what
          it always was. Shown as chips rather than a multi-select
          because "which of these am I on" has to be readable at a
          glance by the player who did not choose it. */}
      {!duelIsJourney && (
      <div className="lobby-duel-row lobby-duel-row--stack">
        <span className="lobby-duel-label">Systems</span>
        {isHost ? (
          <div className="lobby-duel-subjects">
            <button
              type="button"
              className={`lobby-duel-chip${!duelSubjects.length ? ' is-on' : ''}`}
              onClick={() => onDuelOptions?.({ ...duelOptions, subjects: [] })}
            >
              Everything
            </button>
            {subjects.map(sub => {
              const nextSubjects = duelSubjects.includes(sub.id)
                ? duelSubjects.filter(x => x !== sub.id)
                : [...duelSubjects, sub.id];
              const on = duelSubjects.includes(sub.id);
              return (
                <button
                  key={sub.id}
                  type="button"
                  className={`lobby-duel-chip${on ? ' is-on' : ''}`}
                  aria-pressed={on}
                  onClick={() => onDuelOptions?.({
                    ...duelOptions,
                    subjects: nextSubjects,
                  })}
                >
                  {sub.name}
                </button>
              );
            })}
            {(subjects.length === 0) && (
              <span className="lobby-duel-value">Loading systems…</span>
            )}
          </div>
        ) : (
          <span className="lobby-duel-value">
            {duelSubjects.length
              ? duelSubjects.map(id => subjectName(id)).join(', ')
              : 'Every system'}
          </span>
        )}
      </div>
      )}

      {/* ── Powers ────────────────────────────────────────────── */}
      {isDuel && (
      <div className="lobby-duel-row">
        <span className="lobby-duel-label">Powers</span>
        {isHost ? (
          <div className="lobby-duel-choice">
            <button
              type="button"
              className={`lobby-duel-chip${duelOptions?.powers !== false ? ' is-on' : ''}`}
              onClick={() => onDuelOptions?.({ ...duelOptions, powers: true })}
            >
              On
            </button>
            <button
              type="button"
              className={`lobby-duel-chip${duelOptions?.powers === false ? ' is-on' : ''}`}
              onClick={() => onDuelOptions?.({ ...duelOptions, powers: false })}
            >
              Off
            </button>
          </div>
        ) : (
          <span className="lobby-duel-value">
            {duelOptions?.powers === false ? 'Off' : 'On'}
          </span>
        )}
      </div>
      )}

      {/* ── Explanations ─────────────────────────────────────── */}
      {isDuel && (
      <div className="lobby-duel-row">
        <span className="lobby-duel-label">Explanations</span>
        {isHost ? (
          <div className="lobby-duel-choice">
            <button
              type="button"
              className={`lobby-duel-chip${duelOptions?.explanations !== false ? ' is-on' : ''}`}
              onClick={() => onDuelOptions?.({ ...duelOptions, explanations: true })}
            >
              Show them
            </button>
            <button
              type="button"
              className={`lobby-duel-chip${duelOptions?.explanations === false ? ' is-on' : ''}`}
              onClick={() => onDuelOptions?.({ ...duelOptions, explanations: false })}
            >
              Skip them
            </button>
          </div>
        ) : (
          <span className="lobby-duel-value">
            {duelOptions?.explanations === false ? 'Not shown' : 'Shown between rounds'}
          </span>
        )}
      </div>
      )}

      {isDuel && (
      <p className="lobby-duel-note">
        {(duelOptions?.winBy || 'hp') === 'hp'
          ? 'Both start on 100 HP. The first correct answer each round strikes for 5 — the duel ends when someone hits zero.'
          : `${duelOptions?.rounds || 10} questions, then most damage dealt wins. A knockout still ends it early.`}
      </p>
      )}
      {isDuel && (
      <p className="lobby-duel-note">
        {duelOptions?.explanations === false
          ? 'No explanations — the next question comes straight away.'
          : 'Either of you can call the explanation short; it moves on when you both have.'}
        {duelOptions?.powers === false
          ? ' The ability dock is hidden.'
          : ' The ability dock is shown (display only for now).'}
      </p>
      )}
      {!isDuel && (
        <p className="lobby-duel-note">
          {duelSource === 'default'
            ? `${lobbyModeData?.name || 'This mode'} plays its own questions. Pick another set above and the whole match is drawn from that instead.`
            : 'Everyone in the match answers from this set. If it turns out too thin to play, the mode falls back to its usual questions.'}
        </p>
      )}
    </div>
  );
}
