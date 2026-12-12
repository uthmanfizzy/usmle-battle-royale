import React, { Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

import AppRoutes from './routes/AppRoutes';
import { ThemeProvider } from './theme';
import { GameSettingsProvider } from './contexts/GameSettingsContext';
import ScreenComfortOverlay from './screenComfort';
import DevModeBanner from './components/DevModeBanner';
import GameInviteToasts from './components/GameInviteToasts';
import { startPresenceHeartbeat } from './studyPresence';
import StudyTrackerBox from './components/StudyTrackerBox';
import FlashcardBox from './components/FlashcardBox';
import './styles/designTokens.css';
import './App.css';
import './themes.css';
import './study.css';
import './styles/celestialTheme.css';
import './styles/moonlitTheme.css';


function PageSpinner() {
  return (
    <div className="screen entry-screen">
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

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <GlobalErrorBoundary>
      <GameSettingsProvider>
        <ThemeProvider>
          <BrowserRouter>
            <DevModeBanner />
            <PresenceHeartbeat />
            {/* Friends' game invites, on every page. */}
            <GameInviteToasts />
            {/* Friends study tracker: top-right box on every page once a friend is picked. */}
            <StudyTrackerBox />
            {/* Flashcards: floating 🃏 button to make / review your own Anki cards mid-game. */}
            <FlashcardBox />
            {/* The night-time dimmer and blue-light filter. One layer over
                everything, so it covers modals and the exam skin's own fixed
                bars too; renders nothing at all while both are off. */}
            <ScreenComfortOverlay />
            <Suspense fallback={<PageSpinner />}>
              <AppRoutes />
            </Suspense>
          </BrowserRouter>
        </ThemeProvider>
      </GameSettingsProvider>
    </GlobalErrorBoundary>
  </React.StrictMode>
);
