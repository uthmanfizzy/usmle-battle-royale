import { useState } from 'react';
import { StudyExportDialog } from './StudyExport';
import './MehlmanRecall.css';
import { useLocation, useNavigate } from 'react-router-dom';
import { useStudyActivity } from '../studyPresence';
import { noteAnswered } from '../liveQuestions';

// Keep the account tools and shared session mounted while isolating the
// standalone question bank's global styles and keyboard shortcuts.
export default function MehlmanRecall() {
  const [review, setReview] = useState(null);
  const navigate = useNavigate();
  const { search } = useLocation();
  useStudyActivity('Mehlman Recall');

  function connect(event) {
    const page = event.currentTarget.contentDocument;
    if (!page) return;
    page.addEventListener('recall-export', e => setReview(e.detail));
    page.addEventListener('recall-answer', () => noteAnswered(1, 'quick'));
    page.addEventListener('click', e => {
      const link = e.target.closest('a');
      if (!link || e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      if (link.origin !== location.origin) return;
      if (link.pathname === '/mehlman-recall.html' || link.pathname === '/mehlman') {
        e.preventDefault();
        navigate(link.pathname === '/mehlman' ? '/mehlman' : '/mehlman/recall' + link.search);
      }
    });
  }

  return <><iframe key={search} title="Mehlman Recall" src={'/mehlman-recall.html' + search}
    onLoad={connect} className="recall-frame" />
    {review && <StudyExportDialog scope="mehlman_recall" localItems={review.items} rapidRecall={review.rapid} onExit={() => setReview(null)} />}
  </>;
}
