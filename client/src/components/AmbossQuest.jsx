import './ModeSplit.css';

/**
 * Amboss Quest — a Story Mode campaign with sub-modes of its own, so it opens
 * onto this hub rather than straight into a bank. Same card list as the Story
 * Mode menu, so it reads as part of it.
 *
 * Qbank is /amboss-qbank (its own tables), 200 Concepts is a real bank
 * (questionBankModes.js, tag amboss_200_concepts), HY Ethics is /amboss-ethics.
 */
export default function AmbossQuest() {
  return (
    <div className="ms-screen">
      <button className="ms-back-btn" onClick={() => { window.location.href = '/?story=1'; }}>
        ← Training Grounds
      </button>

      <div className="ms-banner">
        <h1 className="ms-title">🧭 AMBOSS QUEST</h1>
        <p className="ms-tagline">Choose your quest.</p>
        <div className="ms-title-rule" />
      </div>

      <div className="ms-campaign-list">
        <button
          className="ms-journey-card ms-journey-card--amboss"
          onClick={() => { window.location.href = '/amboss-qbank'; }}
        >
          <div className="ms-journey-art" aria-hidden="true">
            <span className="ms-journey-art-icon">🗂️</span>
          </div>
          <div className="ms-journey-body">
            <span className="ms-journey-name">QBANK</span>
            <span className="ms-journey-sub">
              The AMBOSS question bank, block by block, with hints and an explanation for every choice.
            </span>
          </div>
        </button>

        <button
          className="ms-journey-card ms-journey-card--amboss"
          onClick={() => { window.location.href = '/amboss-qbank-concise'; }}
        >
          <div className="ms-journey-art" aria-hidden="true">
            <span className="ms-journey-art-icon">⚡</span>
          </div>
          <div className="ms-journey-body">
            <span className="ms-journey-name">QBANK CONCISE</span>
            <span className="ms-journey-sub">
              Shorter cases, 40 seconds to answer and 45 seconds to review clues and choices.
            </span>
          </div>
        </button>

        <button
          className="ms-journey-card ms-journey-card--amboss"
          onClick={() => { window.location.href = '/amboss-200-concepts'; }}
        >
          <div className="ms-journey-art" aria-hidden="true">
            <span className="ms-journey-art-icon">💯</span>
          </div>
          <div className="ms-journey-body">
            <span className="ms-journey-name">200 CONCEPTS</span>
            <span className="ms-journey-sub">
              Choose Official for full questions or Concise for shorter stems.
            </span>
          </div>
        </button>

        <button
          className="ms-journey-card ms-journey-card--amboss"
          onClick={() => { window.location.href = '/amboss-ethics'; }}
        >
          <div className="ms-journey-art" aria-hidden="true">
            <span className="ms-journey-art-icon">⚖️</span>
          </div>
          <div className="ms-journey-body">
            <span className="ms-journey-name">HY ETHICS</span>
            <span className="ms-journey-sub">
              Make quick ethical decisions and practise exam questions with detailed explanations.
            </span>
          </div>
        </button>
      </div>
    </div>
  );
}
