import { useMemo, useSyncExternalStore } from 'react';
import { getIdentity, subscribeIdentity } from '../auth';
import { validPlace } from './times.mjs';

const CHANGE = 'mv-prayer-settings';
function subscribe(update) {
  window.addEventListener(CHANGE, update);
  window.addEventListener('storage', update);
  return () => {
    window.removeEventListener(CHANGE, update);
    window.removeEventListener('storage', update);
  };
}

export function usePrayerSettings() {
  const owner = useSyncExternalStore(subscribeIdentity, getIdentity);
  const key = owner?.startsWith('account:') ? 'mv_prayers_v1:' + owner : null;
  const raw = useSyncExternalStore(subscribe, () => {
    try { return key && localStorage.getItem(key); } catch { return null; }
  });
  const settings = useMemo(() => {
    try {
      const data = JSON.parse(raw);
      if (validPlace(data?.place)) return {
        place: data.place, enabled: data.enabled === true, early: data.early === true,
        dashboard: data.dashboard === true, menu: data.menu === true,
      };
    } catch { /* Invalid preferences leave alerts off. */ }
    return { place: null, enabled: false, early: false, dashboard: false, menu: false };
  }, [raw]);
  function save({ place, enabled, early, dashboard, menu }) {
    if (!key || owner !== getIdentity()) return false;
    try {
      if (place) localStorage.setItem(key, JSON.stringify({ place, enabled, early, dashboard, menu }));
      else localStorage.removeItem(key);
      window.dispatchEvent(new Event(CHANGE));
      return true;
    } catch { return false; }
  }
  return { ...settings, key, save };
}
