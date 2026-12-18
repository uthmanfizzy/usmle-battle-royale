import './ModeSplit.css';

// Story Mode's Step 1 / Step 2 CK switch (ModeSplit.jsx, FA_STEP_KEY).
function onStep2() {
  try { return localStorage.getItem('mv_fa_step') === '2'; } catch { return false; }
}

/**
 * Mehlman — a Story Mode campaign with two sub-modes, so it opens onto this
 * hub rather than straight into a bank (the same pattern as Amboss Quest).
 *
 * Rapid Fire Qbank is the question-bank machine (questionBankModes.js, tag
 * mehlman_rapid_fire). HY Arrows is its own page: arrow tables by system.
 * HY Arrows is Step 1 material, so a student on Step 2 CK sees Rapid Fire only.
 */
export default function MehlmanHub() {
  const step2 = onStep2();
  return (
    <div className="ms-screen">
      <button className="ms-back-btn" onClick={() => { window.location.href = '/?story=1'; }}>
        ← Training Grounds
      </button>

      <div className="ms-banner">
        <h1 className="ms-title">⚡ MEHLMAN</h1>
        <p className="ms-tagline">Pick your drill.</p>
        <div className="ms-title-rule" />
      </div>

      <div className="ms-campaign-list">
        <button className="ms-journey-card ms-journey-card--yellow" onClick={() => { window.location.href = '/mehlman-rapid-fire'; }}>
          <div className="ms-journey-art" aria-hidden="true">
            <span className="ms-journey-art-icon">⚡</span>
          </div>
          <div className="ms-journey-body">
            <span className="ms-journey-name">RAPID FIRE QBANK</span>
            <span className="ms-journey-sub">
              Mehlman&apos;s high-yield facts, fired at you one after another.
            </span>
          </div>
        </button>

        {!step2 && (
        <button className="ms-journey-card ms-journey-card--yellow" onClick={() => { window.location.href = '/hy-arrows'; }}>
          <div className="ms-journey-art" aria-hidden="true">
            <span className="ms-journey-art-icon">↕️</span>
          </div>
          <div className="ms-journey-body">
            <span className="ms-journey-name">HY ARROWS</span>
            <span className="ms-journey-sub">
              Up, down or unchanged? Fill in the arrows or choose one complete pattern in MCQ mode.
            </span>
          </div>
        </button>
        )}
      </div>
    </div>
  );
}
