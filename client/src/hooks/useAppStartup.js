import { useEffect } from 'react';
import { getToken, fetchMe, getCachedUser, getGuestName, clearGuestName } from '../auth';
import { SERVER_URL } from '../serverUrl';

// Keep startup and deep-link handling at the same point in App's effect order.
// This effect intentionally captures the initial render, as before.
export default function useAppStartup({
  setPendingJoin,
  pendingInviteRef,
  setStoryInitialSub,
  setError,
  setPhase,
  setUser,
  setUsername,
  connectSocket,
}) {
  useEffect(() => {
    const params    = new URLSearchParams(window.location.search);
    const authError = params.get('auth_error');
    // ?play=online skips the Story/Online split and lands on the Online wall
    // (the back button of HY Blitz, which lives on that wall).
    // ?join=CODE joins a friend's lobby; ?invite=<id> invites a friend to the
    // first lobby created. Both land on the Online play page.
    const joinCode  = (params.get('join') || '').toUpperCase().trim();
    const inviteId  = params.get('invite');
    if (joinCode) setPendingJoin(joinCode);
    if (inviteId) pendingInviteRef.current = { id: inviteId, username: params.get('inviteName') || 'your friend' };
    const toOnline  = params.get('play') === 'online' || Boolean(joinCode) || Boolean(inviteId);
    const autoPlay  = params.get('play') === '1' || toOnline;
    const autoTraining = params.get('training') === '1';
    // ?story=uw lands on the Medworld chooser inside Story Mode (the
    // back pill of MW Original).
    // ?story=fa does the same for First Aid Journey (the back link of its modes).
    // 'mw' is Medworld; 'uw' (its old name) still works for old links.
    const toMedworld = params.get('story') === 'mw' || params.get('story') === 'uw';
    const autoStory = params.get('story') === '1' || toMedworld || params.get('story') === 'fa' || params.get('story') === 'medrx';
    if (toMedworld) setStoryInitialSub('uw');
    if (params.get('story') === 'fa') setStoryInitialSub('fa');
    // ?story=medrx: the MedRx chooser (Qbank / Rapid), the back link of both.
    if (params.get('story') === 'medrx') setStoryInitialSub('medrx');

    if (authError) {
      window.history.replaceState({}, '', '/');
      setError('Google sign-in failed. Please try again.');
      setPhase('entry');
      return;
    }

    const token = getToken();

    if (autoPlay) {
      // Arrived from /dashboard Play Now button → show the Story/Online split
      window.history.replaceState({}, '', '/');
      if (!token) { setPhase('entry'); return; }
      const cached = getCachedUser();
      if (cached) {
        setUser(cached);
        setUsername(cached.username);
        connectSocket();
        setPhase(toOnline ? 'play_page' : 'mode_split');
      } else {
        fetchMe().then(me => {
          if (me) { setUser(me); setUsername(me.username); connectSocket(); setPhase(toOnline ? 'play_page' : 'mode_split'); }
          else { setPhase('entry'); }
        });
      }
      return;
    }

    if (autoStory) {
      // Arrived from the /medworld "Back to Story Mode" pill → land on
      // the story menu itself. Same shape as the play/training bridges above;
      // Story Mode is a phase, not a route, so it needs one of these to be
      // linkable from a real page.
      window.history.replaceState({}, '', '/');
      if (!token) { setPhase('entry'); return; }
      const cached = getCachedUser();
      if (cached) {
        setUser(cached);
        setUsername(cached.username);
        connectSocket();
        setPhase('story_menu');
      } else {
        fetchMe().then(me => {
          if (me) { setUser(me); setUsername(me.username); connectSocket(); setPhase('story_menu'); }
          else { setPhase('entry'); }
        });
      }
      return;
    }

    if (autoTraining) {
      // Arrived from /dashboard Training Grounds button → go directly to training grounds
      window.history.replaceState({}, '', '/');
      if (!token) { setPhase('entry'); return; }
      const cached = getCachedUser();
      if (cached) {
        setUser(cached);
        setUsername(cached.username);
        connectSocket();
        setPhase('training_grounds');
      } else {
        fetchMe().then(me => {
          if (me) { setUser(me); setUsername(me.username); connectSocket(); setPhase('training_grounds'); }
          else { setPhase('entry'); }
        });
      }
      return;
    }

    if (token) {
      // Logged-in user landing on / → send to /dashboard. A real account
      // supersedes any guest name left over from before they signed in.
      clearGuestName();
      window.location.replace('/dashboard');
      return;
    }

    // A guest who refreshes is still that guest. Their name is the whole of
    // their identity here — there is no account and no token — so restoring
    // it restores them, straight to where a guest sign-in lands. No welcome
    // overlay: they are not arriving, they are coming back.
    const savedGuest = getGuestName();
    if (savedGuest) {
      setUsername(savedGuest);
      connectSocket();
      setPhase('mode_split');
      return;
    }

    setPhase('landing');

    // DEBUG: Fetch and log game settings
    fetch(`${SERVER_URL}/api/game-settings`)
      .then(r => r.json())
      .then(data => {
        console.log('========================================');
        console.log('GAME SETTINGS FROM SERVER:');
        console.log('========================================');
        console.log(data);
        console.log('========================================');
        console.log('Hard Mode Settings:');
        console.log('  hardModeEnabled:', data.hardModeEnabled);
        console.log('  hardModeTimer:', data.hardModeTimer);
        console.log('  hardModeExplanationTime:', data.hardModeExplanationTime);
        console.log('  hardModeHideExplanations:', data.hardModeHideExplanations);
        console.log('  hardModeLabel:', data.hardModeLabel);
        console.log('  hardModeDescription:', data.hardModeDescription);
        console.log('========================================');
        console.log('Easy Mode Settings:');
        console.log('  timerDefault:', data.timerDefault);
        console.log('  explanationTime:', data.explanationTime);
        console.log('========================================');
      })
      .catch(e => console.error('FAILED TO FETCH SETTINGS:', e));
  }, []);
}
