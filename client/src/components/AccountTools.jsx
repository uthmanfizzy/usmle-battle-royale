import GameInviteToasts from './GameInviteToasts';
import StudyTrackerBox from './StudyTrackerBox';
import FlashcardBox from './FlashcardBox';

// These overlays stay mounted across routes for signed-in students.
export default function AccountTools() {
  return (
    <>
      <GameInviteToasts />
      <StudyTrackerBox />
      <FlashcardBox />
    </>
  );
}
