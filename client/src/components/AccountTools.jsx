import GameInviteToasts from './GameInviteToasts';
import MessageToasts from './MessageToasts';
import StudyTrackerBox from './StudyTrackerBox';
import FlashcardBox from './FlashcardBox';
import QuickMenu from './QuickMenu';

// These overlays stay mounted across routes for signed-in students.
export default function AccountTools() {
  return (
    <>
      <GameInviteToasts />
      <MessageToasts />
      <StudyTrackerBox />
      <FlashcardBox />
      <QuickMenu />
    </>
  );
}
