import PrayerAlerts from '../prayers/PrayerAlerts';
import GameInviteToasts from './GameInviteToasts';
import StudyTrackerBox from './StudyTrackerBox';
import FlashcardBox from './FlashcardBox';
import QuickMenu from './QuickMenu';
import QuestionShareInbox from './QuestionShareInbox';

// These overlays stay mounted across routes for signed-in students.
export default function AccountTools() {
  return (
    <>
      <PrayerAlerts />
      <GameInviteToasts />
      <StudyTrackerBox />
      <FlashcardBox />
      <QuickMenu />
      <QuestionShareInbox />
    </>
  );
}
