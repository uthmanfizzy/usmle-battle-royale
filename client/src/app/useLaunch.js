import { useEffect, useState } from 'react';
import { getToken, getGuestName, getCachedUser, clearGuestName, fetchMe } from '../auth';
import { parseLaunch } from './launch';
import { connectSocket } from '../socket';

export function useLaunch({
  setPhase, setUser, setUsername, setError, setPendingJoin, pendingInviteRef, setStoryInitialSub,
}) {
  // Capture before stripping the query. React can replay the effect in development.
  const [launch] = useState(() => parseLaunch(window.location.search));
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (launch.phase || launch.authError) window.history.replaceState({}, '', '/');
    if (launch.authError) {
      setError('Google sign-in failed. Please try again.');
      setPhase('entry');
      return;
    }

    const token = getToken();
    if (launch.phase) {
      if (launch.join) setPendingJoin(launch.join);
      if (launch.invite) pendingInviteRef.current = launch.invite;
      if (launch.sub) setStoryInitialSub(launch.sub);
      if (!token) {
        setPhase('entry');
        return;
      }

      const controller = new AbortController();
      function start(me) {
        if (controller.signal.aborted) return;
        if (!me) {
          setPhase(getToken() ? 'profile_failed' : 'entry');
          return;
        }
        if (!me.username) {
          window.location.replace('/username-setup');
          return;
        }
        setUser(me);
        setUsername(me.username);
        connectSocket();
        setPhase(launch.phase);
      }
      const cached = getCachedUser();
      if (cached?.id && cached.username) start(cached);
      else fetchMe({ signal: controller.signal }).then(start);
      return () => controller.abort();
    }

    if (token) {
      clearGuestName();
      window.location.replace('/dashboard');
      return;
    }
    const guest = getGuestName();
    if (guest) {
      setUsername(guest);
      connectSocket();
    }
    setPhase(guest ? 'mode_split' : 'landing');
  }, [launch, attempt, setPhase, setUser, setUsername, setError, setPendingJoin, pendingInviteRef, setStoryInitialSub]);

  return () => {
    setPhase('loading');
    setAttempt(n => n + 1);
  };
}
