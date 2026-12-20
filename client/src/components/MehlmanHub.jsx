import { useNavigate } from 'react-router-dom';
import './ModeSplit.css';
import './MehlmanRecall.css';

// Story Mode's Step 1 / Step 2 CK switch (ModeSplit.jsx, FA_STEP_KEY).
function onStep2() {
  try { return localStorage.getItem('mv_fa_step') === '2'; } catch { return false; }
}

// Recall and the classic bank are available on either track. HY Arrows is Step 1 only.
export default function MehlmanHub() {
  const navigate = useNavigate();
  const step2 = onStep2();
  return (
    <div className="ms-screen recall-hub">
      <button className="ms-back-btn" onClick={() => { window.location.href = '/?story=1'; }}>
        ← Training Grounds
      </button>

      <div className="ms-banner">
        <h1 className="ms-title">⚡ MEHLMAN</h1>
        <p className="ms-tagline">Pick your drill.</p>
        <div className="ms-title-rule" />
      </div>

      <div className="ms-campaign-list">
        <button className="ms-journey-card ms-journey-card--blue" onClick={() => navigate('/mehlman/recall')}>
          <div className="ms-journey-art" aria-hidden="true">
            <span className="ms-journey-art-icon">🧠</span>
          </div>
          <div className="ms-journey-body">
            <span className="ms-journey-name">MEHLMAN RECALL</span>
            <span className="ms-journey-sub">
              Choose standard MCQs or rapid recall, or export questions to ChatGPT or Claude.
            </span>
          </div>
        </button>


        <button className="ms-journey-card ms-journey-card--yellow" onClick={() => { window.location.href = '/mehlman-rapid-fire'; }}>
          <div className="ms-journey-art" aria-hidden="true">
            <span className="ms-journey-art-icon">⚡</span>
          </div>
          <div className="ms-journey-body">
            <span className="ms-journey-name">RAPID FIRE QBANK · CLASSIC</span>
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
