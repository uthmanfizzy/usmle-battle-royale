import { useState, useEffect, useTransition } from 'react';
import { preloadOnlineSettings } from '../useOnlineSettings';
import { cachedImageMap, rememberImageMap } from '../utils/cachedImages';
import { authFetch, getCachedUser, setCachedUser } from '../auth';
import './ModeSplit.css';
import './ChooseYourPath.css';

import { SERVER_URL } from '../serverUrl';
import { useAdminAccess } from './useAdminAccess';

// "Choose Your Path" — shown after clicking Play. Three tall art cards (Story,
// Online, Training Grounds), each with a medallion, coloured title, call-to-
// action and a light that travels round its border. Card art is uploaded in
// admin → Pages → Home Page (path_*_art); each card has a painted fallback.
let warming;
function warmArena() {
  if (warming) return;
  warming = import('./PlayPage').catch(() => { warming = null; });
  cachedImageMap('play');
}

function useModeArt() {
  const [art, setArt] = useState(() => cachedImageMap('home'));
  useEffect(() => {
    let cancelled = false;
    fetch(`${SERVER_URL}/api/home-images`)
      .then(r => (r.ok ? r.json() : null))
      .then(d => {
        if (cancelled || !d?.images) return;
        rememberImageMap('home', d.images);
        setArt(d.images);
      })
      .catch(() => {});
    return () => { cancelled = true; };
  }, []);
  return art;
}

function PathCard({ variant, icon, title, sub, art, onClick, onIntent, locked, cta }) {
  const Tag = locked ? 'div' : 'button';
  return (
    <Tag
      {...(locked
        ? { 'aria-disabled': 'true', title: `${title} is under development` }
        : { type: 'button', onClick, onPointerEnter: onIntent, onFocus: onIntent, onPointerDown: onIntent })}
      className={`cyp-card cyp-card--${variant}${locked ? ' is-locked' : ''}${art ? ' has-art' : ''}`}
    >
      {art && <img className="cyp-art" src={art} alt="" />}
      <span className="cyp-motes" aria-hidden="true" />
      <span className="cyp-body">
        <span className="cyp-medal" aria-hidden="true"><span>{icon}</span></span>
        <span className="cyp-name">{title}</span>
        <span className="cyp-sub">{sub}</span>
        {locked ? (
          <span className="cyp-locked">
            <span className="cyp-lock-pill"><span aria-hidden="true">🔒</span> Locked</span>
            <span className="cyp-dev">Under development</span>
          </span>
        ) : (
          <span className="cyp-cta">{cta} <span aria-hidden="true">›</span></span>
        )}
      </span>
    </Tag>
  );
}

// eslint-disable-next-line no-unused-vars
export default function ModeSplit({ onStory, onOnline, onTraining, onMinigames, onBack }) {
  const art = useModeArt();
  const isAdmin = useAdminAccess();

  // Keep the picker visible on a cold connection. A warm chunk can
  // commit immediately, without waiting for an animation or a timer.
  const [entering, startTransition] = useTransition();
  function goOnline() {
    if (entering) return;
    preloadOnlineSettings();
    startTransition(onOnline);
  }

  return (
    <div className="ms-screen ms-story cyp-screen" aria-busy={entering}>
      <button className="ms-back-btn" onClick={onBack}>← Back</button>

      <header className="cyp-head">
        <h1 className="cyp-title">Choose Your Path</h1>
        <div className="cyp-ornament" aria-hidden="true"><span /><i>♛</i><span /></div>
        <p className="cyp-tagline">Different ways to learn. A higher purpose.</p>
      </header>

      <div className="cyp-list">
        {/* Training Grounds holds the solo campaigns (Journey, Flashcards,
            Medworld, ...) that used to be Story Mode's: it opens the same
            menu (the story_menu phase). */}
        <PathCard
          variant="training"
          icon="🎯"
          title="Training Grounds"
          sub="Solo campaigns — Journey, Flashcards & more"
          cta="Start training"
          art={art.path_training_art}
          onClick={onStory}
        />
        <PathCard
          variant="online"
          icon="⚔️"
          title="Online"
          sub="Battle other doctors live"
          cta={entering ? 'Entering…' : 'Enter the arena'}
          onIntent={warmArena}
          art={art.path_online_art}
          onClick={goOnline}
        />
        {/* Story Mode is now the walkable world (/story-mode). Admins only
            while it is being built; locked for everyone else. */}
        <PathCard
          variant="story"
          icon="📖"
          title="Story Mode"
          sub="Walk the realm of Medvale"
          cta="Begin your journey"
          art={art.path_story_art}
          onClick={() => { window.location.href = '/story-mode'; }}
          locked={isAdmin !== true}
        />
        {/* Minigames — short games that drill one skill at a time. They used
            to sit inside Story Mode; they are a path of their own now. */}
        <PathCard
          variant="minigames"
          icon="🎮"
          title="Minigames"
          sub="Quick games that drill one skill at a time"
          cta="Play a minigame"
          art={art.path_minigames_art}
          onClick={onMinigames}
        />
      </div>

      <footer className="cyp-foot">
        <div className="cyp-ornament" aria-hidden="true"><span /><i>♛</i><span /></div>
        <p>Knowledge builds greater tomorrows</p>
      </footer>
    </div>
  );
}

// Story menu: First Aid Journey emphasized per the mockup (wide campaign
// card). The Tower campaign was removed from this list — TowerMode.jsx and its
// App.jsx phase/route are untouched (unreachable, not deleted) in case it
// comes back.
/**
 * A Story Mode campaign that is not open yet. A plain element, not a button:
 * it cannot be clicked or focused, and it says so — the lock chip and the
 * title attribute carry it, so it is never mistaken for a broken button.
 */
const FA_STEP_KEY = 'mv_fa_step';
// The exam bar's other choices (OET, UKMLA / PLAB, Saudi MLE). Kept apart from
// FA_STEP_KEY, which other pages read as Step 1 vs Step 2 CK.
const EXAM_KEY = 'mv_story_exam';
const OTHER_EXAMS = [
  { id: 'oet',   icon: '💬', label: 'OET',          variant: 'magenta', name: 'OET',
    sub: 'The Occupational English Test, worked through at your own pace.' },
  { id: 'ukmla', icon: '🏥', label: 'UKMLA / PLAB', variant: 'ukmla',   name: 'UKMLA / PLAB',
    sub: 'The UK Medical Licensing Assessment and PLAB, campaign by campaign.' },
  { id: 'smle',  icon: '📗', label: 'Saudi MLE',    variant: 'green',   name: 'SAUDI MLE',
    sub: 'Work the Saudi Medical Licensing Exam bank down, at your own pace.' },
];

export function LockedCard({ variant, icon, name, sub, chip = 'LOCKED' }) {
  return (
    <div
      className={`ms-journey-card ms-journey-card--${variant} is-locked`}
      aria-disabled="true"
      title={chip === 'LOCKED' ? `${name} is locked for now` : `${name} is coming soon`}
    >
      <div className="ms-journey-art" aria-hidden="true">
        <span className="ms-journey-art-icon">{icon}</span>
      </div>
      <div className="ms-journey-body">
        <span className="ms-journey-name">
          {name}
          <span className="ms-soon-chip"><span aria-hidden="true">🔒</span> {chip}</span>
        </span>
        <span className="ms-journey-sub">{sub}</span>
      </div>
    </div>
  );
}

export function StoryMenu({ onBack, onJourney, onAnKing, onMedworld, onSaudiMLE, onMehlman, onMinigames, onOET, onClinical, course, initialSub }) {
  // Dentistry students get the ORE/LDS bank in place of the medical licensing
  // ones; everything else (First Aid, flashcards) is shared, so their menu is
  // the same list with the board-exam campaign swapped. Medicine — and anyone
  // who signed up before the question existed — sees exactly what it always
  // showed.
  // Switchable here as well as at signup: students do change course, and a
  // dentist who wants a look at the medical banks should not have to go
  // hunting through Settings for it. Starts from the account, falls back to
  // the cached user so the toggle is right on a cold load of this screen.
  const [chosen, setChosen] = useState(
    () => String(course || getCachedUser()?.course || 'medicine').toLowerCase(),
  );
  // A later /auth/me (App refreshes the user) is authoritative.
  useEffect(() => {
    if (course) setChosen(String(course).toLowerCase());
  }, [course]);

  const isDentistry = chosen === 'dentistry';
  const isAdmin = useAdminAccess();

  function switchCourse(next) {
    if (next === chosen) return;
    setChosen(next);
    // Remembered on the account, so the choice holds on every other device and
    // on the next visit. Optimistic: the menu has already switched, and a
    // failed save only means it reverts on the next full refresh.
    const cached = getCachedUser();
    if (cached) setCachedUser({ ...cached, course: next });
    authFetch('/auth/course', { method: 'PUT', body: JSON.stringify({ course: next }) })
      .catch(() => {});
  }

  // First Aid Journey and Flashcards each open a page of their own with their
  // sub-modes on it. A step in the browser's history too, so the phone's back
  // gesture returns to the campaign list instead of leaving Play.
  // Medworld does the same: MW Original, MW Concise and UWSA.
  const [sub, setSub] = useState(initialSub || null); // null | 'fa' | 'flash' | 'uw'
  // First Aid Journey is split by exam: Step 1 is everything built so far,
  // Step 2 CK is the Step 2 CK book. Remembered on this device so the back
  // link from a mode lands on the same step.
  const [faStep, setFaStep] = useState(() => { try { return localStorage.getItem(FA_STEP_KEY) === '2' ? 2 : 1; } catch { return 1; } });
  // OET / UKMLA / Saudi MLE, when one of those is picked on the exam bar
  // instead of a USMLE step. Medicine only.
  const [otherExam, setOtherExam] = useState(() => {
    try { const v = localStorage.getItem(EXAM_KEY); return OTHER_EXAMS.some(e => e.id === v) ? v : null; } catch { return null; }
  });
  const other = isDentistry ? null : OTHER_EXAMS.find(e => e.id === otherExam) || null;
  // Story Mode's Step 2 CK list (medicine only).
  const step2 = !isDentistry && !other && faStep === 2;
  function pickFaStep(n) {
    setFaStep(n);
    setOtherExam(null);
    try { localStorage.setItem(FA_STEP_KEY, String(n)); localStorage.removeItem(EXAM_KEY); } catch { /* not remembered */ }
  }
  function pickOtherExam(id) {
    setOtherExam(id);
    try { localStorage.setItem(EXAM_KEY, id); } catch { /* not remembered */ }
  }
  useEffect(() => {
    const onPop = () => setSub(null);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);
  function openSub(which) {
    window.history.pushState({ storySub: which }, '');
    setSub(which);
    window.scrollTo(0, 0);
  }
  function closeSub() {
    if (window.history.state?.storySub) window.history.back();
    else setSub(null);
  }

  if (sub === 'uw') {
    return (
      <div className="ms-screen ms-story">
        <button className="ms-back-btn" onClick={closeSub}>← Training Grounds</button>

        <div className="ms-banner">
          <h1 className="ms-title"><span className="ms-title-icon" aria-hidden="true">📊</span> <span className="ms-title-text">MEDWORLD</span></h1>
          <p className="ms-tagline">Choose your expedition.</p>
          <div className="ms-title-rule" />
        </div>

        <div className="ms-campaign-list ms-campaign-list--quad">
          {/* MW Original — the full bank, worked down at a daily pace. */}
          <button className="ms-journey-card ms-journey-card--blue" onClick={onMedworld}>
            <div className="ms-journey-art" aria-hidden="true">
              <span className="ms-journey-art-icon">🌍</span>
            </div>
            <div className="ms-journey-body">
              <span className="ms-journey-name">MW ORIGINAL</span>
              <span className="ms-journey-sub">
                The full Medworld bank, subject by subject, at your own daily pace.
              </span>
            </div>
          </button>

          {/* MW Concise: short original cases on the bank's concepts (/uw-concise). */}
          <button className="ms-journey-card ms-journey-card--teal" onClick={() => { window.location.href = '/mw-concise'; }}>
            <div className="ms-journey-art" aria-hidden="true">
              <span className="ms-journey-art-icon">⚡</span>
            </div>
            <div className="ms-journey-body">
              <span className="ms-journey-name">MW CONCISE</span>
              <span className="ms-journey-sub">
                The bank's concepts as short cases: 40 s to answer, 45 s to read. Nephrology, Endocrinology, Pulmonology, Reproductive, Immunology, Cardiology, Hem/Onc, Microbiology, Psychiatry, Neurology, Gastroenterology and Musculoskeletal are open.
              </span>
            </div>
          </button>
          {/* MW Rapid: each Concise case cut to one concept, for volume (/mw-rapid). */}
          <button className="ms-journey-card ms-journey-card--teal" onClick={() => { window.location.href = '/mw-rapid'; }}>
            <div className="ms-journey-art" aria-hidden="true">
              <span className="ms-journey-art-icon">🎯</span>
            </div>
            <div className="ms-journey-body">
              <span className="ms-journey-name">MW RAPID</span>
              <span className="ms-journey-sub">
                Rapid-fire: one line, four choices, one takeaway. Many concepts in a few minutes. Immunology, Reproductive, Hem/Onc, Gastroenterology, Microbiology, Psychiatry and Neurology are open.
              </span>
            </div>
          </button>
          <LockedCard variant="violet" icon="📝" name="MWSA" chip="SOON"
            sub="Medworld self-assessments — timed blocks under exam conditions." />
        </div>
      </div>
    );
  }

  if (sub === 'medrx') {
    return (
      <div className="ms-screen ms-story">
        <button className="ms-back-btn" onClick={closeSub}>← Training Grounds</button>

        <div className="ms-banner">
          <h1 className="ms-title"><span className="ms-title-icon" aria-hidden="true">℞</span> <span className="ms-title-text">MEDRX</span></h1>
          <p className="ms-tagline">Pick your pace.</p>
          <div className="ms-title-rule" />
        </div>

        <div className="ms-campaign-list">
          {/* MedRx Qbank: the full Step 1 vignettes on the question-bank machine (/medrx). */}
          <button className="ms-journey-card ms-journey-card--medrx" onClick={() => { window.location.href = '/medrx'; }}>
            <div className="ms-journey-art" aria-hidden="true">
              <span className="ms-journey-art-icon">℞</span>
            </div>
            <div className="ms-journey-body">
              <span className="ms-journey-name">MEDRX QBANK</span>
              <span className="ms-journey-sub">
                Step 1 vignettes, system by system, each with a step-by-step explanation.
              </span>
            </div>
          </button>
          {/* MedRx Rapid: each vignette cut to one concept (/medrx-rapid). */}
          <button className="ms-journey-card ms-journey-card--medrx" onClick={() => { window.location.href = '/medrx-rapid'; }}>
            <div className="ms-journey-art" aria-hidden="true">
              <span className="ms-journey-art-icon">⚡</span>
            </div>
            <div className="ms-journey-body">
              <span className="ms-journey-name">MEDRX RAPID</span>
              <span className="ms-journey-sub">
                Rapid-fire: one line, four choices, why each wrong answer is wrong. Hematology & Oncology is open.
              </span>
            </div>
          </button>
        </div>
      </div>
    );
  }

  if (sub === 'fa' || sub === 'flash') {
    const isFa = sub === 'fa';
    return (
      <div className="ms-screen ms-story">
        <button className="ms-back-btn" onClick={closeSub}>← Training Grounds</button>

        <div className="ms-banner">
          <h1 className="ms-title"><span className="ms-title-icon" aria-hidden="true">{isFa ? '🚑' : '🃏'}</span> <span className="ms-title-text">{isFa ? 'FIRST AID JOURNEY' : 'FLASHCARDS'}</span></h1>
          <p className="ms-tagline">{isFa ? 'Choose how you want to learn First Aid.' : 'Pick your deck.'}</p>
          <div className="ms-title-rule" />
          {isFa && (
            <div className="ms-course" role="group" aria-label="Exam">
              <button type="button" className={`ms-course-btn${faStep === 1 ? ' is-on' : ''}`} aria-pressed={faStep === 1} onClick={() => pickFaStep(1)}>
                <span aria-hidden="true">📘</span> Step 1
              </button>
              <button type="button" className={`ms-course-btn${faStep === 2 ? ' is-on' : ''}`} aria-pressed={faStep === 2} onClick={() => pickFaStep(2)}>
                <span aria-hidden="true">🩺</span> Step 2 CK
              </button>
            </div>
          )}
        </div>

        <div className={`ms-campaign-list ${isFa ? 'ms-campaign-list--trio' : 'ms-campaign-list--pair'}`}>
          {isFa && faStep === 2 ? (
            <>
              {/* Step 2 CK: FA HY Qs (First Aid for the Step 2 CK chapters),
                  the FA Qbank as clinical journeys (/fa-journey), FA Trivia. */}
              <button className="ms-journey-card ms-journey-card--teal" onClick={() => { window.location.href = '/fa-hy-qs?step=2'; }}>
                <div className="ms-journey-art" aria-hidden="true">
                  <span className="ms-journey-art-icon">🎯</span>
                </div>
                <div className="ms-journey-body">
                  <span className="ms-journey-name">FA HY QS</span>
                  <span className="ms-journey-sub">
                    Step 2 CK vignettes — the next best step, the right test and the management.
                  </span>
                </div>
              </button>
              <button className="ms-journey-card ms-journey-card--blue" onClick={() => { window.location.href = '/fa-journey?step=2'; }}>
                <div className="ms-journey-art" aria-hidden="true">
                  <span className="ms-journey-art-icon">🧭</span>
                </div>
                <div className="ms-journey-body">
                  <span className="ms-journey-name">FA QBANK</span>
                  <span className="ms-journey-sub">
                    Clinical journeys: know the fact, understand the finding, change the variables, then face the exam vignette.
                  </span>
                </div>
              </button>
              <button className="ms-journey-card ms-journey-card--green" onClick={() => { window.location.href = '/fa-algorithms'; }}>
                <div className="ms-journey-art" aria-hidden="true">
                  <span className="ms-journey-art-icon">🔀</span>
                </div>
                <div className="ms-journey-body">
                  <span className="ms-journey-name">FA CLINICAL ALGORITHMS</span>
                  <span className="ms-journey-sub">
                    Walk the First Aid Clinical Algorithms: localise, test, treat — NBME-style vignettes with the reasoning laid out step by step.
                  </span>
                </div>
              </button>
              <LockedCard variant="violet" icon="🖼️" name="FA IMAGES" chip="SOON"
                sub="The Step 2 CK book's photos, scans and tracings." />
              <button className="ms-journey-card ms-journey-card--trivia" onClick={() => { window.location.href = '/fa-trivia?step=2'; }}>
                <div className="ms-journey-art" aria-hidden="true">
                  <span className="ms-journey-art-icon">🎪</span>
                </div>
                <div className="ms-journey-body">
                  <span className="ms-journey-name">FA TRIVIA</span>
                  <span className="ms-journey-sub">
                    The First Aid game show, with Step 2 CK questions.
                  </span>
                </div>
              </button>
            </>
          ) : isFa ? (
            <>
              {/* FA Qbank — the original chapter-by-chapter journey. The two
                  routes sit on the card; a transparent cover button takes the
                  plain tap (the player's last route). The card is a div with
                  a cover because nested buttons are invalid HTML. */}
              <div className="ms-journey-card ms-journey-card--routed">
                <div className="ms-journey-art" aria-hidden="true">
                  <span className="ms-journey-art-icon">📝</span>
                </div>
                <div className="ms-journey-body">
                  <span className="ms-journey-name">FA QBANK</span>
                  <span className="ms-journey-sub">
                    March through First Aid chapter by chapter, answering questions as you go.
                  </span>
                  <div className="ms-journey-routes">
                    <button
                      type="button"
                      className="ms-route-btn"
                      onClick={(e) => { e.stopPropagation(); onJourney('full'); }}
                    >📖 Thorough</button>
                    <button
                      type="button"
                      className="ms-route-btn ms-route-btn--rapid"
                      onClick={(e) => { e.stopPropagation(); onJourney('rapid'); }}
                    >⚡ Concise</button>
                  </div>
                </div>
                <button
                  type="button"
                  className="ms-journey-cover"
                  onClick={() => onJourney()}
                  aria-label="FA Qbank"
                />
              </div>

              {/* FA Images — the book's figures, named one at a time. Its own
                  route, like Medworld. */}
              <button className="ms-journey-card ms-journey-card--violet" onClick={() => { window.location.href = '/fa-images'; }}>
                <div className="ms-journey-art" aria-hidden="true">
                  <span className="ms-journey-art-icon">🖼️</span>
                </div>
                <div className="ms-journey-body">
                  <span className="ms-journey-name">FA IMAGES</span>
                  <span className="ms-journey-sub">
                    Name the photos, slides and scans — and recall the blurred labels on its diagrams.
                  </span>
                </div>
              </button>

              {/* FA HY Qs — high-yield vignettes built on the Qbank's facts. */}
              <button className="ms-journey-card ms-journey-card--teal" onClick={() => { window.location.href = '/fa-hy-qs'; }}>
                <div className="ms-journey-art" aria-hidden="true">
                  <span className="ms-journey-art-icon">🎯</span>
                </div>
                <div className="ms-journey-body">
                  <span className="ms-journey-name">FA HY QS</span>
                  <span className="ms-journey-sub">
                    High-yield clinical vignettes — the next step after each Qbank fact.
                  </span>
                </div>
              </button>

              {/* FA Trivia — the Journey's game show: quick-fire trivia, its own stage and sounds. */}
              <button className="ms-journey-card ms-journey-card--trivia" onClick={() => { window.location.href = '/fa-trivia'; }}>
                <div className="ms-journey-art" aria-hidden="true">
                  <span className="ms-journey-art-icon">🎪</span>
                </div>
                <div className="ms-journey-body">
                  <span className="ms-journey-name">FA TRIVIA</span>
                  <span className="ms-journey-sub">
                    The First Aid game show — spin the wheel, beat the clock, build a streak.
                  </span>
                </div>
              </button>
            </>
          ) : (
            <>
              {/* Real: 27,319 imported cards with spaced repetition. */}
              <button className="ms-journey-card ms-journey-card--orange" onClick={onAnKing}>
                <div className="ms-journey-art" aria-hidden="true">
                  <span className="ms-journey-art-icon">🃏</span>
                </div>
                <div className="ms-journey-body">
                  <span className="ms-journey-name">ANKING</span>
                  <span className="ms-journey-sub">Master the AnKing deck with spaced repetition.</span>
                </div>
              </button>

              {/* Its own hy_flashcards table + admin tab, a standalone route. */}
              <button className="ms-journey-card ms-journey-card--yellow" onClick={() => { window.location.href = '/hy-flashcards'; }}>
                <div className="ms-journey-art" aria-hidden="true">
                  <span className="ms-journey-art-icon">⭐</span>
                </div>
                <div className="ms-journey-body">
                  <span className="ms-journey-name">HY FLASHCARDS</span>
                  <span className="ms-journey-sub">High-yield rapid review.</span>
                </div>
              </button>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="ms-screen ms-story">
      <button className="ms-back-btn" onClick={onBack}>← Back</button>

      <div className="ms-banner">
        <h1 className="ms-title"><span className="ms-title-icon" aria-hidden="true">🎯</span> <span className="ms-title-text">TRAINING GROUNDS</span></h1>
        <p className="ms-tagline">Choose your campaign.</p>
        <div className="ms-title-rule" />

        {/* Which set of board-exam campaigns this menu offers. */}
        <div className="ms-course" role="group" aria-label="Course">
          <button
            type="button"
            className={`ms-course-btn${!isDentistry ? ' is-on' : ''}`}
            aria-pressed={!isDentistry}
            onClick={() => switchCourse('medicine')}
          >
            <span aria-hidden="true">🩺</span> Medicine
          </button>
          <button
            type="button"
            className={`ms-course-btn${isDentistry ? ' is-on' : ''}`}
            aria-pressed={isDentistry}
            onClick={() => switchCourse('dentistry')}
          >
            <span aria-hidden="true">🦷</span> Dentistry
          </button>
        </div>

        {/* Which exam: Step 1 shows every campaign built so far; Step 2 CK
            shows Inner Circle and the campaigns with Step 2 CK content. The
            same remembered choice as First Aid Journey's own switch. */}
        {!isDentistry && (
          <div className="ms-course ms-course--step" role="group" aria-label="Exam">
            <button type="button" className={`ms-course-btn${!other && faStep === 1 ? ' is-on' : ''}`} aria-pressed={!other && faStep === 1} onClick={() => pickFaStep(1)}>
              <span aria-hidden="true">📘</span> Step 1
            </button>
            <button type="button" className={`ms-course-btn${!other && faStep === 2 ? ' is-on' : ''}`} aria-pressed={!other && faStep === 2} onClick={() => pickFaStep(2)}>
              <span aria-hidden="true">🩺</span> Step 2 CK
            </button>
            {OTHER_EXAMS.map(e => (
              <button key={e.id} type="button" className={`ms-course-btn${other?.id === e.id ? ' is-on' : ''}`} aria-pressed={other?.id === e.id} onClick={() => pickOtherExam(e.id)}>
                <span aria-hidden="true">{e.icon}</span> {e.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Every campaign shares the ms-journey-card layout: a row of tiles on
          desktop, wide rows stacked on a phone. Playable campaigns first, the
          locked ones after them at the bottom. */}
      {other ? (
      <div className="ms-campaign-list">
        <button className="ms-journey-card ms-journey-card--teal" onClick={() => { window.location.href = '/retraining'; }}>
          <div className="ms-journey-art" aria-hidden="true"><span className="ms-journey-art-icon">🔄</span></div>
          <div className="ms-journey-body">
            <span className="ms-journey-name">RETRAINING</span>
            <span className="ms-journey-sub">Mix your Knowledge Gaps, Careless Misses, Lucky Guesses and Somewhat Know questions by mode and length.</span>
          </div>
        </button>
        {/* OET, UKMLA / PLAB and Saudi MLE are exams of their own, picked on
            the exam bar; each is one campaign, locked until it opens. */}
        <LockedCard variant={other.variant} icon={other.icon} name={other.name} sub={other.sub} />
      </div>
      ) : (
      <div className="ms-campaign-list">
        <button className="ms-journey-card ms-journey-card--teal" onClick={() => { window.location.href = '/retraining'; }}>
          <div className="ms-journey-art" aria-hidden="true"><span className="ms-journey-art-icon">🔄</span></div>
          <div className="ms-journey-body">
            <span className="ms-journey-name">RETRAINING</span>
            <span className="ms-journey-sub">Mix your Knowledge Gaps, Careless Misses, Lucky Guesses and Somewhat Know questions by mode and length.</span>
          </div>
        </button>
        {/* Divine Intervention — Step 2 CK qbank + colour-coded handbook from the DI podcast notes. */}
        {step2 && (
        <button className="ms-journey-card ms-journey-card--divine" onClick={() => { window.location.href = '/divine-intervention'; }}>
          <div className="ms-journey-art" aria-hidden="true">
            <span className="ms-journey-art-icon">🙏</span>
          </div>
          <div className="ms-journey-body">
            <span className="ms-journey-name">DIVINE INTERVENTION</span>
            <span className="ms-journey-sub">
              Questions by specialty plus high-yield general topics, each with a colour-coded handbook card from the podcast notes.
            </span>
          </div>
        </button>
        )}
        {/* Inner Circle — the Step 2 CK campaign; its Qbank is /inner-circle. */}
        {step2 && (
        <button className="ms-journey-card ms-journey-card--innercircle" onClick={() => { window.location.href = '/inner-circle'; }}>
          <div className="ms-journey-art" aria-hidden="true">
            <span className="ms-journey-art-icon">⭕</span>
          </div>
          <div className="ms-journey-body">
            <span className="ms-journey-name">INNER CIRCLE</span>
            <span className="ms-journey-sub">
              The Step 2 CK Qbank — every high-yield concept, topic by topic, explained in plain sentences.
            </span>
          </div>
        </button>
        )}

        {/* NBME self-assessments (Step 2 CK forms): /nbme, Learn and Exam modes. */}
        {step2 && (
        <button className="ms-journey-card ms-journey-card--blue" onClick={() => { window.location.href = '/nbme'; }}>
          <div className="ms-journey-art" aria-hidden="true">
            <span className="ms-journey-art-icon">📋</span>
          </div>
          <div className="ms-journey-body">
            <span className="ms-journey-name">NBME/CMS</span>
            <span className="ms-journey-sub">
              Step 2 CK self-assessments and clinical subject forms. Learn with explanations or take a timed block.
            </span>
          </div>
        </button>
        )}

        {/* Anki — the decks the admin imports (admin → Anki Decks), studied
            with the six recall ratings driving spaced repetition. */}
        {step2 && (
        <button className="ms-journey-card ms-journey-card--anki" onClick={() => { window.location.href = '/anki?step=step2'; }}>
          <div className="ms-journey-art" aria-hidden="true">
            <span className="ms-journey-art-icon">🧠</span>
          </div>
          <div className="ms-journey-body">
            <span className="ms-journey-name">ANKI</span>
            <span className="ms-journey-sub">
              Step 2 CK decks with spaced repetition. Rate every card from Knowledge Gap to Long-term Memory, and the deck adapts.
            </span>
          </div>
        </button>
        )}

        {/* HY Fun for Step 2 CK (/hy-fun-step2): its own quick Qbanks, not
            Step 1's: Best Next Step and HY Screening. */}
        {step2 && (
        <button className="ms-journey-card ms-journey-card--hyd" onClick={() => { window.location.href = '/hy-fun-step2'; }}>
          <div className="ms-journey-art" aria-hidden="true">
            <span className="ms-journey-art-icon">🎯</span>
          </div>
          <div className="ms-journey-body">
            <span className="ms-journey-name">HY FUN</span>
            <span className="ms-journey-sub">
              Step 2 CK&apos;s own quick games. Best Next Step (every disease&apos;s first test, confirming test, next step and treatment) and HY Screening (USPSTF screening and prevention).
            </span>
          </div>
        </button>
        )}

        {/* First Aid and the flashcard decks are medical content, so a
            dentistry student's menu is the ORE/LDS campaign alone. */}
        {!isDentistry && (
        <button className="ms-journey-card" onClick={() => openSub('fa')}>
          <div className="ms-journey-art" aria-hidden="true">
            <span className="ms-journey-art-icon">🚑</span>
          </div>
          <div className="ms-journey-body">
            <span className="ms-journey-name">FIRST AID JOURNEY</span>
            <span className="ms-journey-sub">
              {step2 ? 'First Aid for the Step 2 CK — FA HY Qs, the FA Qbank journeys and FA Trivia.' : <>A field medic&apos;s first steps — FA Qbank and FA Images.</>}
            </span>
          </div>
        </button>
        )}

        {!isDentistry && !step2 && (
        <button className="ms-journey-card ms-journey-card--orange" onClick={() => openSub('flash')}>
          <div className="ms-journey-art" aria-hidden="true">
            <span className="ms-journey-art-icon">🃏</span>
          </div>
          <div className="ms-journey-body">
            <span className="ms-journey-name">FLASHCARDS</span>
            <span className="ms-journey-sub">Spaced-repetition decks — AnKing and HY Flashcards.</span>
          </div>
        </button>
        )}

        {isDentistry && (
          <button className="ms-journey-card ms-journey-card--teal" onClick={() => { window.location.href = '/ore-lds'; }}>
            <div className="ms-journey-art" aria-hidden="true">
              <span className="ms-journey-art-icon">🦷</span>
            </div>
            <div className="ms-journey-body">
              <span className="ms-journey-name">ORE / LDS EXAM</span>
              <span className="ms-journey-sub">
                Work the ORE and LDS dental bank down, at your own pace.
              </span>
            </div>
          </button>
        )}

        {/* A standalone ROUTE, not a phase, so onMedworld navigates. */}
        {!isDentistry && !step2 && (
        <button className="ms-journey-card ms-journey-card--blue" onClick={() => openSub('uw')}>
          <div className="ms-journey-art" aria-hidden="true">
            <span className="ms-journey-art-icon">📊</span>
          </div>
          <div className="ms-journey-body">
            <span className="ms-journey-name">MEDWORLD</span>
            <span className="ms-journey-sub">
              MW Original, MW Concise and MWSA — board review through the wards of Medvale.
            </span>
          </div>
        </button>
        )}

        {/* Amboss Quest — a hub of its own sub-modes (Qbank, 200 Concepts,
            HY Ethics), so it opens /amboss-quest rather than a bank. */}
        {!isDentistry && !step2 && (
        <button className="ms-journey-card ms-journey-card--amboss" onClick={() => { window.location.href = '/amboss-quest'; }}>
          <div className="ms-journey-art" aria-hidden="true">
            <span className="ms-journey-art-icon">🧭</span>
          </div>
          <div className="ms-journey-body">
            <span className="ms-journey-name">AMBOSS QUEST</span>
            <span className="ms-journey-sub">
              Qbank, 200 Concepts and HY Ethics — AMBOSS, quest by quest.
            </span>
          </div>
        </button>
        )}

        {/* MedRx — Step 1 vignettes by system, on the question-bank machine
            (/medrx): daily pace, the six ratings and review by rating. */}
        {!isDentistry && !step2 && (
        <button className="ms-journey-card ms-journey-card--medrx" onClick={() => openSub('medrx')}>
          <div className="ms-journey-art" aria-hidden="true">
            <span className="ms-journey-art-icon">℞</span>
          </div>
          <div className="ms-journey-body">
            <span className="ms-journey-name">MEDRX</span>
            <span className="ms-journey-sub">
              MedRx Qbank and MedRx Rapid — Step 1 vignettes, full length or cut to one line.
            </span>
          </div>
        </button>
        )}

        {/* Kaplan — a hub of its own sub-modes (100 HY Ethics, Qbank), so it
            opens /kaplan rather than a game. */}
        {!isDentistry && !step2 && (
        <button className="ms-journey-card ms-journey-card--kaplan" onClick={() => { window.location.href = '/kaplan'; }}>
          <div className="ms-journey-art" aria-hidden="true">
            <span className="ms-journey-art-icon">🎓</span>
          </div>
          <div className="ms-journey-body">
            <span className="ms-journey-name">KAPLAN</span>
            <span className="ms-journey-sub">
              100 HY Ethics — The Ethics Tribunal, case by case.
            </span>
          </div>
        </button>
        )}

        {!isDentistry && !step2 && (
          <button className="ms-journey-card ms-journey-card--blue" onClick={() => { window.location.href = '/nbme?step=1'; }}>
            <div className="ms-journey-art" aria-hidden="true"><span className="ms-journey-art-icon">📋</span></div>
            <div className="ms-journey-body">
              <span className="ms-journey-name">NBMEs</span>
              <span className="ms-journey-sub">NBME 1–3, 5–7, 11, 20 and 21 · 1,797 scored questions with original images. Study at your pace or take a timed block.</span>
            </div>
          </button>
        )}

        {/* HY Fun: a hub (/hy-fun) of quick high-yield Qbanks: HY Diseases,
            HY Pathology, and HY Pharmacology to come. */}
        {!isDentistry && !step2 && (
        <button className="ms-journey-card ms-journey-card--hyd" onClick={() => { window.location.href = '/hy-fun'; }}>
          <div className="ms-journey-art" aria-hidden="true">
            <span className="ms-journey-art-icon">🎯</span>
          </div>
          <div className="ms-journey-body">
            <span className="ms-journey-name">HY FUN</span>
            <span className="ms-journey-sub">
              HY Diseases, HY Pathology and HY Pharmacology: quick high-yield cases against the clock.
            </span>
          </div>
        </button>
        )}

        {/* Mehlman Rapid Fire — the same question-bank machine on its own
            tag and its own yellow. */}
        {!isDentistry && (
        <button className="ms-journey-card ms-journey-card--yellow" onClick={onMehlman}>
          <div className="ms-journey-art" aria-hidden="true">
            <span className="ms-journey-art-icon">⚡</span>
          </div>
          <div className="ms-journey-body">
            <span className="ms-journey-name">MEHLMAN RAPID FIRE</span>
            <span className="ms-journey-sub">
              Mehlman&apos;s high-yield facts, fired at you one after another.
            </span>
          </div>
        </button>
        )}

        {/* ── Locked campaigns, at the bottom ─────────────────────────
            Shown, not hidden: a player should be able to see what is
            coming. Each is a plain element rather than a button, so it can
            not be clicked or tabbed into. To open one, swap <LockedCard>
            back for its button. OET, UKMLA / PLAB and Saudi MLE live on
            the exam bar now, not in this list.
            Clinical: open to admins only while it is being built. */}
        {isAdmin === true ? (
          <button className="ms-journey-card ms-journey-card--clinical" onClick={onClinical || (() => { window.location.href = '/clinical'; })}>
            <div className="ms-journey-art" aria-hidden="true">
              <span className="ms-journey-art-icon">🩺</span>
            </div>
            <div className="ms-journey-body">
              <span className="ms-journey-name">
                CLINICAL
                <span className="ms-soon-chip"><span aria-hidden="true">🛠</span> ADMIN</span>
              </span>
              <span className="ms-journey-sub">
                Manage a patient from the first question to the last order, as if you were on the spot.
              </span>
            </div>
          </button>
        ) : (
          <LockedCard variant="clinical" icon="🩺" name="Clinical"
            sub="Manage a patient from the first question to the last order, as if you were on the spot." />
        )}

      </div>
      )}
    </div>
  );
}
