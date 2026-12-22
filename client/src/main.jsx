import React, { lazy, Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';

// Old addresses (Medworld was Medworld): send them to the new one,
// keeping any ?query and #hash, so bookmarks and shared links still work.
function MovedTo({ to }) {
  const { search, hash } = useLocation();
  return <Navigate replace to={`${to}${search}${hash}`} />;
}
import { installChunkRecovery } from './app/chunkRecovery.mjs';
import { savedSeat } from './app/sprintRecovery';
import { parseLaunch } from './app/launch';
import { getGuestName, getToken, subscribeToken } from './auth';
import { ThemeProvider } from './theme';
import { GameSettingsProvider } from './contexts/GameSettingsContext';
import ScreenComfortOverlay from './screenComfort';
import RouteErrorBoundary from './components/RouteErrorBoundary';
import DevModeBanner from './components/DevModeBanner';
import { startPresenceHeartbeat } from './studyPresence';
import './styles/designTokens.css';
import './App.css';
import './themes.css';
import './study.css';
import './styles/celestialTheme.css';
import './styles/moonlitTheme.css';
import './styles/forestTheme.css';

const App               = lazy(() => import('./App'));
const LandingPage       = lazy(() => import('./components/LandingPage'));
// These tools mount on every study page. Load them with the app shell so
// an older tab never needs a retired widget URL when a student signs in.
import SendTask from './tasks/SendTask';
import EverydayTasks from './tasks/EverydayTasks';
import AccountTools from './components/AccountTools';
const taskLink = window.location.hash.match(/^#send-task=(.*)$/);
const AdminApp          = lazy(() => import('./components/AdminApp'));
const AuthCallback      = lazy(() => import('./components/AuthCallback'));
const DashboardPage     = lazy(() => import('./components/DashboardPage'));
const StatsPage         = lazy(() => import('./components/StatsPage'));
const ProgressPage      = lazy(() => import('./components/ProgressPage'));
const ActivityPage      = lazy(() => import('./components/ActivityPage'));
const GuidePage         = lazy(() => import('./components/GuidePage'));
const SettingsPage      = lazy(() => import('./components/SettingsPage'));
const QuestsPage        = lazy(() => import('./components/QuestsPage'));
const WeekPlanner       = lazy(() => import('./components/WeekPlanner'));
const Retraining        = lazy(() => import('./components/Retraining'));
const MyGaps            = lazy(() => import('./components/MyGaps'));
const ChallengesPage    = lazy(() => import('./components/ChallengesPage'));
const ShopPage          = lazy(() => import('./components/ShopPage'));
const MedworldAdventure   = lazy(() => import('./components/MedworldAdventure'));
// Not lazy: a tiny config object, and the /saudi-mle route needs it at render.
import { questionBankMode } from './questionBankModes';
const AnkiPage          = lazy(() => import('./components/anki/AnkiPage'));
const AmbossQuest       = lazy(() => import('./components/AmbossQuest'));
const Amboss200         = lazy(() => import('./components/Amboss200'));
const AmbossEthics      = lazy(() => import('./components/AmbossEthics'));
const AmbossQbank       = lazy(() => import('./components/AmbossQbank'));
import StudyTracked from './StudyTracked';
const KaplanHub         = lazy(() => import('./components/KaplanHub'));
const KaplanEthics      = lazy(() => import('./components/KaplanEthics'));
const ClinicalHub       = lazy(() => import('./components/ClinicalHub'));
const ClinicalCase      = lazy(() => import('./components/ClinicalCase'));
const HyDiseasesBio     = lazy(() => import('./components/HyDiseasesBio'));
const HyFun             = lazy(() => import('./components/HyFun'));
const HyPathology       = lazy(() => import('./components/HyPathology'));
const HyPharmacology    = lazy(() => import('./components/HyPharmacology'));
const UwConcise         = lazy(() => import('./components/UwConcise'));
const MwRapid           = lazy(() => import('./components/MwRapid'));
const MedRxRapid        = lazy(() => import('./components/MedRxRapid'));
const HyRapid           = lazy(() => import('./components/HyRapid'));
const HyWords           = lazy(() => import('./components/HyWords'));
const ReelsPage         = lazy(() => import('./components/ReelsPage'));
const PathwayNavigator  = lazy(() => import('./components/PathwayNavigator'));
const ECGReader         = lazy(() => import('./components/ECGReader'));
const ABGReader         = lazy(() => import('./components/ABGReader'));
const MuscleMapper      = lazy(() => import('./components/MuscleMapper'));
const BiostatsLab       = lazy(() => import('./components/BiostatsLab'));
const SpotTheDiagnosis  = lazy(() => import('./components/SpotTheDiagnosis'));
const GeneticsRoulette  = lazy(() => import('./components/GeneticsRoulette'));
const DrugMatch         = lazy(() => import('./components/DrugMatch'));
const Murmurs           = lazy(() => import('./components/Murmurs'));
const PVLoops           = lazy(() => import('./components/PVLoops'));
const ClotCascade       = lazy(() => import('./components/ClotCascade'));
const VitaminVault      = lazy(() => import('./components/VitaminVault'));
const OncoAtlas         = lazy(() => import('./components/OncoAtlas'));
const HyBigotry         = lazy(() => import('./components/HyBigotry'));
const HyRisk            = lazy(() => import('./components/HyRisk'));
const HyAnatomy         = lazy(() => import('./components/HyAnatomy'));
const HyScreening       = lazy(() => import('./components/HyScreening'));
const HyPrognosis       = lazy(() => import('./components/HyPrognosis'));
const PastUsmle         = lazy(() => import('./components/PastUsmle'));
const HyNextStep        = lazy(() => import('./components/HyNextStep'));
const LabRange          = lazy(() => import('./components/LabRange'));
const MinigamesPage     = lazy(() => import('./components/MinigamesPage'));
const StoryWorld        = lazy(() => import('./components/StoryWorld'));
const FAImages          = lazy(() => import('./components/FAImages'));
const FAHYQs            = lazy(() => import('./components/FAHYQs'));
const FAAlgorithms      = lazy(() => import('./components/FAAlgorithms'));
const FAJourney         = lazy(() => import('./components/FAJourney'));
const InnerCircle       = lazy(() => import('./components/InnerCircle'));
const DivineIntervention = lazy(() => import('./components/DivineIntervention'));
const HyBlitz           = lazy(() => import('./components/HyBlitz'));
const MinigameHaven     = lazy(() => import('./components/haven/MinigameHaven'));
const Nbme              = lazy(() => import('./components/Nbme'));
const FATrivia          = lazy(() => import('./components/FATrivia'));
const MehlmanRecall     = lazy(() => import('./components/MehlmanRecall'));
const MehlmanHub        = lazy(() => import('./components/MehlmanHub'));
const HYArrows          = lazy(() => import('./components/HYArrows'));
const UsernameSetupPage = lazy(() => import('./components/UsernameSetupPage'));

function PageSpinner() {
  return (
    <div className="screen entry-screen forest-pending">
      <div className="spinner" style={{ width: 52, height: 52 }} />
    </div>
  );
}

// Global Error Boundary
class GlobalErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, info) {
    console.error('🔴 GLOBAL ERROR BOUNDARY:', {
      error: error,
      errorInfo: info,
      stack: error?.stack,
      componentStack: info?.componentStack
    });
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          height: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#0a0f08',
          color: 'white',
          padding: '20px'
        }}>
          <h1 style={{color:'#dcbe50', marginBottom: '20px'}}>App Error</h1>
          <pre style={{
            color: '#dc6464',
            fontSize: '14px',
            maxWidth: '800px',
            whiteSpace: 'pre-wrap',
            background: 'rgba(0,0,0,0.3)',
            padding: '20px',
            borderRadius: '8px',
            overflow: 'auto',
            maxHeight: '400px'
          }}>
            {this.state.error?.toString()}
            {'\n\n'}
            {this.state.error?.stack}
          </pre>
          <button
            onClick={() => window.location.reload()}
            style={{
              marginTop: '20px',
              padding: '12px 24px',
              background: '#dcbe50',
              border: 'none',
              borderRadius: '8px',
              color: '#0a0f08',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: 'bold'
            }}
          >
            Reload Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

// Online presence for friends: runs while any page of the app is open. The
// heartbeat itself skips when nobody is signed in.
function PresenceHeartbeat() {
  React.useEffect(() => startPresenceHeartbeat(), []);
  return null;
}

// Capture invitation and study links before useLaunch clears the query.
// Public visitors only need the game client after choosing to sign in.
function Home() {
  const [launch] = React.useState(() => {
    const link = parseLaunch(window.location.search);
    if (link.phase || link.authError) return link;
    const seat = savedSeat();
    return seat ? { phase: 'loading', seat } : link;
  });
  const [landing, setLanding] = React.useState(() =>
    !launch.phase && !launch.authError && !getToken() && !getGuestName()
  );
  if (!landing) return <App launch={launch} />;
  return (
    <RouteErrorBoundary name="LandingPage">
      <div style={{ minHeight: '100vh', overflow: 'auto' }}>
        <LandingPage onSignIn={() => setLanding(false)} />
      </div>
    </RouteErrorBoundary>
  );
}

function PageRoutes() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  React.useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <Routes>
      <Route path="/admin/*"        element={<AdminApp />} />
      <Route path="/auth/callback"  element={<AuthCallback />} />
      <Route path="/dashboard"      element={<RouteErrorBoundary name="Dashboard"><DashboardPage /></RouteErrorBoundary>} />
      <Route path="/stats"          element={<RouteErrorBoundary name="StatsPage"><StatsPage /></RouteErrorBoundary>} />
      <Route path="/progress/:userId?" element={<RouteErrorBoundary name="ProgressPage"><ProgressPage /></RouteErrorBoundary>} />
      <Route path="/activity/:userId?" element={<RouteErrorBoundary name="ActivityPage"><ActivityPage /></RouteErrorBoundary>} />
      <Route path="/guide"          element={<RouteErrorBoundary name="GuidePage"><GuidePage /></RouteErrorBoundary>} />
      <Route path="/settings"       element={<RouteErrorBoundary name="SettingsPage"><SettingsPage /></RouteErrorBoundary>} />
      <Route path="/quests"         element={<RouteErrorBoundary name="QuestsPage"><QuestsPage /></RouteErrorBoundary>} />
      <Route path="/planner"        element={<RouteErrorBoundary name="WeekPlanner"><WeekPlanner /></RouteErrorBoundary>} />
      {/* My knowledge gaps → ChatGPT: weak ratings turned into a tutoring message. */}
      <Route path="/retraining" element={<RouteErrorBoundary name="Retraining"><Retraining onExit={() => { window.location.href = '/?story=1'; }} /></RouteErrorBoundary>} />
      <Route path="/my-gaps"        element={<RouteErrorBoundary name="MyGaps"><MyGaps onExit={() => { if (window.history.length > 1) window.history.back(); else window.location.href = '/'; }} /></RouteErrorBoundary>} />
      <Route path="/challenges"     element={<RouteErrorBoundary name="ChallengesPage"><ChallengesPage /></RouteErrorBoundary>} />
      <Route path="/shop"           element={<RouteErrorBoundary name="ShopPage"><ShopPage /></RouteErrorBoundary>} />
      <Route path="/medworld" element={<RouteErrorBoundary name="MedworldAdventure"><MedworldAdventure /></RouteErrorBoundary>} />
      <Route path="/uworld-adventure" element={<MovedTo to="/medworld" />} />
      {/* Same component, different bank: the mode carries the tag it
          filters on, the pace it plans and the colours it wears. */}
      <Route path="/saudi-mle" element={<RouteErrorBoundary name="SaudiMLE"><MedworldAdventure mode={questionBankMode('saudi_mle')} /></RouteErrorBoundary>} />
      <Route path="/medrx" element={<RouteErrorBoundary name="MedRx"><MedworldAdventure mode={questionBankMode('medrx')} /></RouteErrorBoundary>} />
      <Route path="/ore-lds" element={<RouteErrorBoundary name="OreLds"><MedworldAdventure mode={questionBankMode('ore_lds')} /></RouteErrorBoundary>} />
      {/* Mehlman: Recall, classic Rapid Fire and HY Arrows. */}
      <Route path="/mehlman/recall" element={<RouteErrorBoundary name="MehlmanRecall"><MehlmanRecall /></RouteErrorBoundary>} />
      <Route path="/mehlman" element={<RouteErrorBoundary name="MehlmanHub"><MehlmanHub /></RouteErrorBoundary>} />
      <Route path="/anki" element={<RouteErrorBoundary name="Anki"><AnkiPage /></RouteErrorBoundary>} />
      <Route path="/hy-arrows" element={<RouteErrorBoundary name="HYArrows"><HYArrows /></RouteErrorBoundary>} />
      <Route path="/mehlman-rapid-fire" element={<RouteErrorBoundary name="MehlmanRapidFire"><MedworldAdventure mode={questionBankMode('mehlman_rapid_fire')} /></RouteErrorBoundary>} />
      {/* Clinical: patient cases start to finish, admin-only for now. The
          older Clinical question bank keeps its own address. */}
      <Route path="/clinical" element={<RouteErrorBoundary name="Clinical"><ClinicalHub /></RouteErrorBoundary>} />
      <Route path="/clinical/:specialty" element={<RouteErrorBoundary name="ClinicalSpecialty"><ClinicalHub /></RouteErrorBoundary>} />
      <Route path="/clinical/:specialty/:caseId" element={<RouteErrorBoundary name="ClinicalCase"><ClinicalCase /></RouteErrorBoundary>} />
      <Route path="/clinical-qbank" element={<RouteErrorBoundary name="ClinicalQbank"><MedworldAdventure mode={questionBankMode('clinical')} /></RouteErrorBoundary>} />
      <Route path="/oet" element={<RouteErrorBoundary name="OET"><MedworldAdventure mode={questionBankMode('oet')} /></RouteErrorBoundary>} />
      {/* Amboss Quest: a hub of sub-modes. 200 Concepts is a normal bank. */}
      <Route path="/amboss-quest" element={<RouteErrorBoundary name="AmbossQuest"><AmbossQuest /></RouteErrorBoundary>} />
      <Route path="/amboss-200-concepts" element={<RouteErrorBoundary name="Amboss200Concepts"><Amboss200 /></RouteErrorBoundary>} />
      <Route path="/amboss-200-concise" element={<RouteErrorBoundary name="Amboss200Concise"><Amboss200 concise /></RouteErrorBoundary>} />
      <Route path="/amboss-ethics" element={<RouteErrorBoundary name="AmbossEthics"><AmbossEthics /></RouteErrorBoundary>} />
      <Route path="/amboss-qbank" element={<RouteErrorBoundary name="AmbossQbank"><AmbossQbank /></RouteErrorBoundary>} />
      <Route path="/amboss-qbank-concise" element={<RouteErrorBoundary name="AmbossQbank"><AmbossQbank key="concise" quick /></RouteErrorBoundary>} />
      <Route path="/kaplan" element={<RouteErrorBoundary name="KaplanHub"><KaplanHub /></RouteErrorBoundary>} />
      <Route path="/kaplan-ethics" element={<RouteErrorBoundary name="KaplanEthics"><KaplanEthics /></RouteErrorBoundary>} />
      {/* HY Fun: Story Mode's hub of quick Qbanks (Diseases, Pathology,
          Pharmacology soon). Each bank goes back to the hub. */}
      <Route path="/hy-fun" element={<RouteErrorBoundary name="HyFun"><HyFun onExit={() => { window.location.href = '/?story=1'; }} /></RouteErrorBoundary>} />
      {/* HY Diseases: a hub of subjects; Biochemistry is "Clinic Rounds". */}
      <Route path="/hy-diseases" element={<RouteErrorBoundary name="HyDiseasesBio"><HyDiseasesBio onExit={() => { navigate('/hy-fun'); }} /></RouteErrorBoundary>} />
      <Route path="/hy-diseases/biochem" element={<RouteErrorBoundary name="HyDiseasesBio"><HyDiseasesBio onExit={() => { navigate('/hy-fun'); }} /></RouteErrorBoundary>} />
      {/* HY Fun Rapid: one-line versions of the three banks (⚡ Rapid beside each tile). */}
      {/* HY Words: see the word, think the disease (a tile on HY Fun). */}
      <Route path="/hy-words-step2" element={<RouteErrorBoundary name="HyWordsStep2"><HyWords step={2} onExit={() => { navigate('/hy-fun-step2'); }} /></RouteErrorBoundary>} />
      <Route path="/hy-words" element={<RouteErrorBoundary name="HyWords"><HyWords onExit={() => { navigate('/hy-fun'); }} /></RouteErrorBoundary>} />
      <Route path="/hy-diseases-rapid" element={<RouteErrorBoundary name="HyRapid"><HyRapid bank="diseases" onExit={() => { navigate('/hy-fun'); }} /></RouteErrorBoundary>} />
      <Route path="/hy-pathology-rapid" element={<RouteErrorBoundary name="HyRapid"><HyRapid bank="patho" onExit={() => { navigate('/hy-fun'); }} /></RouteErrorBoundary>} />
      <Route path="/hy-pharmacology-rapid" element={<RouteErrorBoundary name="HyRapid"><HyRapid bank="pharm" onExit={() => { navigate('/hy-fun'); }} /></RouteErrorBoundary>} />
      <Route path="/hy-pathology" element={<RouteErrorBoundary name="HyPathology"><HyPathology onExit={() => { navigate('/hy-fun'); }} /></RouteErrorBoundary>} />
      <Route path="/hy-pharmacology" element={<RouteErrorBoundary name="HyPharmacology"><HyPharmacology onExit={() => { navigate('/hy-fun'); }} /></RouteErrorBoundary>} />
      <Route path="/uw-concise" element={<MovedTo to="/mw-concise" />} />
      <Route path="/medrx-rapid" element={<RouteErrorBoundary name="MedRxRapid"><MedRxRapid onExit={() => { window.location.href = '/?story=medrx'; }} /></RouteErrorBoundary>} />
      <Route path="/mw-rapid" element={<RouteErrorBoundary name="MwRapid"><MwRapid onExit={() => { window.location.href = '/?story=mw'; }} /></RouteErrorBoundary>} />
      <Route path="/mw-concise" element={<RouteErrorBoundary name="UwConcise"><UwConcise onExit={() => { window.location.href = '/?story=mw'; }} /></RouteErrorBoundary>} />
      <Route path="/hy-flashcards" element={<Navigate replace to="/?story=1" />} />
      <Route path="/reels"          element={<RouteErrorBoundary name="ReelsPage"><ReelsPage /></RouteErrorBoundary>} />
      <Route path="/fa-hy-qs" element={<RouteErrorBoundary name="FAHYQs"><FAHYQs /></RouteErrorBoundary>} />
      <Route path="/fa-algorithms" element={<RouteErrorBoundary name="FAAlgorithms"><FAAlgorithms /></RouteErrorBoundary>} />
      <Route path="/fa-journey" element={<RouteErrorBoundary name="FAJourney"><FAJourney /></RouteErrorBoundary>} />
      {/* Inner Circle — Story Mode's Step 2 CK campaign; its Qbank, system by system. */}
      <Route path="/inner-circle" element={<RouteErrorBoundary name="InnerCircle"><InnerCircle /></RouteErrorBoundary>} />
      <Route path="/divine-intervention" element={<RouteErrorBoundary name="DivineIntervention"><DivineIntervention /></RouteErrorBoundary>} />
      {/* HY Blitz — Online, Step 1 and Step 2 CK: two-player rapid-fire HY questions. */}
      <Route path="/hy-blitz" element={<RouteErrorBoundary name="HyBlitz"><HyBlitz /></RouteErrorBoundary>} />
      <Route path="/minigame-haven" element={<RouteErrorBoundary name="MinigameHaven"><MinigameHaven /></RouteErrorBoundary>} />
      {/* NBME self-assessments — Story Mode's Step 2 CK list; Learn and Exam modes. */}
      <Route path="/nbme" element={<RouteErrorBoundary name="Nbme"><Nbme /></RouteErrorBoundary>} />
      <Route path="/fa-trivia" element={<RouteErrorBoundary name="FATrivia"><FATrivia /></RouteErrorBoundary>} />
      <Route path="/fa-images" element={<RouteErrorBoundary name="FAImages"><FAImages /></RouteErrorBoundary>} />
      <Route path="/minigames" element={<RouteErrorBoundary name="MinigamesPage"><MinigamesPage /></RouteErrorBoundary>} />
      <Route path="/story-mode" element={<RouteErrorBoundary name="StoryWorld"><StoryWorld /></RouteErrorBoundary>} />
      {/* Leaving the navigator now goes back to the shelf it was
          launched from, not to the Journey it used to live in. */}
      <Route path="/pathway-navigator" element={<RouteErrorBoundary name="PathwayNavigator"><StudyTracked mode="pathway_navigator"><PathwayNavigator onExit={() => { navigate('/minigames'); }} /></StudyTracked></RouteErrorBoundary>} />
      <Route path="/ecg-reader" element={<RouteErrorBoundary name="ECGReader"><StudyTracked mode="ecg_reader"><ECGReader onExit={() => { navigate('/minigames'); }} /></StudyTracked></RouteErrorBoundary>} />
      <Route path="/abg-reader" element={<RouteErrorBoundary name="ABGReader"><StudyTracked mode="abg_reader"><ABGReader onExit={() => { navigate('/minigames'); }} /></StudyTracked></RouteErrorBoundary>} />
      <Route path="/muscle-mapper" element={<RouteErrorBoundary name="MuscleMapper"><StudyTracked mode="muscle_mapper"><MuscleMapper onExit={() => { navigate('/minigames'); }} /></StudyTracked></RouteErrorBoundary>} />
      <Route path="/biostats-lab" element={<RouteErrorBoundary name="BiostatsLab"><StudyTracked mode="biostats_lab"><BiostatsLab onExit={() => { navigate('/minigames'); }} /></StudyTracked></RouteErrorBoundary>} />
      <Route path="/spot-the-diagnosis" element={<RouteErrorBoundary name="SpotTheDiagnosis"><StudyTracked mode="spot_the_diagnosis"><SpotTheDiagnosis onExit={() => { navigate('/minigames'); }} /></StudyTracked></RouteErrorBoundary>} />
      <Route path="/genetics-roulette" element={<RouteErrorBoundary name="GeneticsRoulette"><StudyTracked mode="genetics_roulette"><GeneticsRoulette onExit={() => { navigate('/minigames'); }} /></StudyTracked></RouteErrorBoundary>} />
      <Route path="/drug-match" element={<RouteErrorBoundary name="DrugMatch"><StudyTracked mode="drug_match"><DrugMatch onExit={() => { navigate('/minigames'); }} /></StudyTracked></RouteErrorBoundary>} />
      <Route path="/lab-values" element={<RouteErrorBoundary name="LabRange"><StudyTracked mode="lab_range"><LabRange onExit={() => { navigate('/minigames'); }} /></StudyTracked></RouteErrorBoundary>} />
      <Route path="/murmurs"element={<RouteErrorBoundary name="Murmurs"><StudyTracked mode="murmurs"><Murmurs onExit={() => { navigate('/minigames'); }} /></StudyTracked></RouteErrorBoundary>} />
      <Route path="/pv-loops" element={<RouteErrorBoundary name="PVLoops"><StudyTracked mode="pv_loops"><PVLoops onExit={() => { navigate('/minigames'); }} /></StudyTracked></RouteErrorBoundary>} />
      <Route path="/clot-cascade" element={<RouteErrorBoundary name="ClotCascade"><StudyTracked mode="clot_cascade"><ClotCascade onExit={() => { navigate('/minigames'); }} /></StudyTracked></RouteErrorBoundary>} />
      <Route path="/vitamin-vault" element={<RouteErrorBoundary name="VitaminVault"><StudyTracked mode="vitamin_vault"><VitaminVault onExit={() => { navigate('/minigames'); }} /></StudyTracked></RouteErrorBoundary>} />
      <Route path="/onco-atlas" element={<RouteErrorBoundary name="OncoAtlas"><StudyTracked mode="onco_atlas"><OncoAtlas onExit={() => { navigate('/minigames'); }} /></StudyTracked></RouteErrorBoundary>} />
      <Route path="/hy-bigotry" element={<RouteErrorBoundary name="HyBigotry"><HyBigotry onExit={() => { navigate('/hy-fun'); }} /></RouteErrorBoundary>} />
      <Route path="/hy-risk-factors" element={<RouteErrorBoundary name="HyRisk"><HyRisk onExit={() => { navigate('/hy-fun'); }} /></RouteErrorBoundary>} />
      <Route path="/hy-anatomy" element={<RouteErrorBoundary name="HyAnatomy"><HyAnatomy onExit={() => { navigate('/hy-fun'); }} /></RouteErrorBoundary>} />
      <Route path="/hy-screening" element={<RouteErrorBoundary name="HyScreening"><HyScreening onExit={() => { navigate('/hy-fun-step2'); }} /></RouteErrorBoundary>} />
      <Route path="/past-usmle" element={<RouteErrorBoundary name="PastUsmle"><PastUsmle onExit={() => { navigate(new URLSearchParams(window.location.search).get('step') === '2' ? '/hy-fun-step2' : '/hy-fun'); }} /></RouteErrorBoundary>} />
      <Route path="/past-step1" element={<Navigate to="/past-usmle?step=1" replace />} />
      <Route path="/hy-prognosis" element={<RouteErrorBoundary name="HyPrognosis"><HyPrognosis onExit={() => { navigate('/hy-fun'); }} /></RouteErrorBoundary>} />
      {/* HY Fun for Step 2 CK: its own hub and its own banks. */}
      <Route path="/hy-fun-step2" element={<RouteErrorBoundary name="HyFunStep2"><HyFun step={2} onExit={() => { window.location.href = '/?story=1'; }} /></RouteErrorBoundary>} />
      <Route path="/hy-next-step" element={<RouteErrorBoundary name="HyNextStep"><HyNextStep onExit={() => { navigate('/hy-fun-step2'); }} /></RouteErrorBoundary>} />
      {/* Old address (it was a minigame called Classic Patient). */}
      <Route path="/classic-patient" element={<Navigate to="/hy-bigotry" replace />} />
      <Route path="/username-setup" element={<UsernameSetupPage />} />
      <Route path="/*"              element={<Home />} />
    </Routes>
  );
}

function SignedInTools({ onError }) {
  const token = React.useSyncExternalStore(subscribeToken, getToken);
  if (!token) return null;
  return (
    <RouteErrorBoundary name="AccountTools" optional onError={onError}>
      <AccountTools />
    </RouteErrorBoundary>
  );
}

function SharedTools() {
  const [failed, setFailed] = React.useState([]);
  const [attempts, setAttempts] = React.useState({ account: 0, tasks: 0 });
  function report(tool) {
    setFailed(prev => prev.includes(tool) ? prev : [...prev, tool]);
  }
  function retry() {
    setAttempts(prev => ({
      account: prev.account + Number(failed.includes('account')),
      tasks: prev.tasks + Number(failed.includes('tasks')),
    }));
    setFailed([]);
  }
  return (
    <>
      <SignedInTools key={'account-' + attempts.account} onError={() => report('account')} />
      <RouteErrorBoundary key={'tasks-' + attempts.tasks} name="Tasks" optional onError={() => report('tasks')}>
        <EverydayTasks />
      </RouteErrorBoundary>
      {failed.length > 0 && (
        <aside role="status" style={{
          position: 'fixed', top: 12, left: '50%', transform: 'translateX(-50%)',
          zIndex: 9999, maxWidth: '94vw', width: 'max-content', display: 'flex',
          gap: 12, alignItems: 'center', padding: '10px 14px', borderRadius: 12,
          background: '#162134', color: 'white', font: '14px/1.4 system-ui',
        }}>
          {failed.length === 2 ? 'Tasks and account tools' : failed[0] === 'tasks' ? 'Tasks' : 'Account tools'} couldn’t load.
          <button type="button" onClick={retry}>Retry</button>
          <button type="button" aria-label="Dismiss notice" onClick={() => setFailed([])}>×</button>
        </aside>
      )}
    </>
  );
}

installChunkRecovery(window, savedSeat);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <GlobalErrorBoundary>
      {taskLink ? <Suspense fallback={<PageSpinner />}><SendTask token={taskLink[1]} /></Suspense> :
      <GameSettingsProvider>
        <ThemeProvider>
          <BrowserRouter>
            <DevModeBanner />
            <PresenceHeartbeat />
            <SharedTools />
            {/* The night-time dimmer and blue-light filter. One layer over
                everything, so it covers modals and the exam skin's own fixed
                bars too; renders nothing at all while both are off. */}
            <ScreenComfortOverlay />
            <Suspense fallback={<PageSpinner />}>
              <PageRoutes />
            </Suspense>
          </BrowserRouter>
        </ThemeProvider>
      </GameSettingsProvider>}
    </GlobalErrorBoundary>
  </React.StrictMode>
);
