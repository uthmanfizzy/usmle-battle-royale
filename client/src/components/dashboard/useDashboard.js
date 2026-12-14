import { useEffect, useRef, useState } from 'react';
import { SERVER_URL } from '../../serverUrl';
import { cachedImageMap, rememberImageMap } from '../../utils/cachedImages';

async function load(path, signal, apply) {
  try {
    const response = await fetch(SERVER_URL + path, { signal });
    if (!response.ok) return;
    const data = await response.json();
    if (!signal.aborted) apply(data);
  } catch (error) {
    if (!signal.aborted) console.warn('Dashboard request failed', path, error);
  }
}

function readIds() {
  try { return new Set(JSON.parse(localStorage.getItem('mrb_read_announcements') || '[]')); }
  catch { return new Set(); }
}

export function useDashboardData({ loadArt = true } = {}) {
  const [homeImages, setHomeImages] = useState(() => loadArt ? cachedImageMap('home') : {});
  const [annList, setAnnList] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (!loadArt) return;
    const controller = new AbortController();
    load('/api/home-images', controller.signal, data => {
      if (!data?.images || typeof data.images !== 'object') return;
      rememberImageMap('home', data.images);
      setHomeImages(data.images);
    });
    return () => controller.abort();
  }, [loadArt]);

  useEffect(() => {
    const controller = new AbortController();
    load('/api/announcements', controller.signal, data => {
      if (!Array.isArray(data?.announcements)) return;
      const list = data.announcements.filter(a => a?.id != null);
      const read = readIds();
      setAnnList(list);
      setUnreadCount(list.filter(a => !read.has(String(a.id))).length);
    });
    return () => controller.abort();
  }, []);

  return { homeImages, bgUrl: homeImages.dashboard_bg, annList, unreadCount, setUnreadCount };
}

export function useDropdown() {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return;
    function closeOutside(event) {
      if (ref.current && !ref.current.contains(event.target)) setOpen(false);
    }
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, [open]);
  return [open, setOpen, ref];
}
