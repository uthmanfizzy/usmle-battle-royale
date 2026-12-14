import { useEffect, useState } from 'react';
import forestDocument from './forest.html?raw';

// The supplied scene owns its canvas, styles, keyboard shortcuts and local audio.
// Keep them inside the frame so they disappear together on navigation.
export default function ForestMenu({ user, announcements, unread, onTab, onPlay, onLogout }) {
  const [scene, setScene] = useState(null);

  useEffect(() => {
    if (!scene?.getElementById("bell")) return;
    const get = id => scene.getElementById(id);
    const name = user?.username || 'Player';
    const latest = announcements.find(a => a.pinned) || announcements[0];
    get('username').textContent = name;
    get('balance').textContent = (user?.coins || 0).toLocaleString() + ' coins · ' +
      (user?.gems || 0).toLocaleString() + ' gems';
    get('headline').textContent = latest?.title || 'View announcements';
    get('bell').classList.toggle('unread', unread > 0);
    for (const id of ['portrait', 'avatar']) {
      const container = get(id);
      const initial = name.charAt(0).toUpperCase();
      container.textContent = initial;
      if (user?.avatar_url) {
        const img = scene.createElement('img');
        img.alt = '';
        img.referrerPolicy = 'no-referrer';
        img.onerror = () => { container.textContent = initial; };
        img.src = user.avatar_url;
        container.replaceChildren(img);
      }
    }
  }, [scene, user, announcements, unread]);

  useEffect(() => {
    if (!scene?.getElementById("bell")) return;
    const tabs = { friends: 'friends', gear: 'friends', scores: 'leaderboard', ranks: 'leaderboard',
      groups: 'clans', clans: 'clans', news: 'announcements', bell: 'announcements' };
    const pages = { account: '/progress', profile: '/progress', avatar: '/progress',
      preferences: '/settings', planner: '/planner', shop: '/shop' };
    function handleClick(event) {
      const id = event.target.closest('button')?.id;
      if (id === 'play') onPlay();
      else if (id === 'logout') onLogout?.();
      else if (tabs[id]) onTab(tabs[id]);
      else if (pages[id]) window.location.assign(pages[id]);
    }
    scene.addEventListener('click', handleClick);
    return () => scene.removeEventListener('click', handleClick);
  }, [scene, onTab, onPlay, onLogout]);

  return (
    <iframe
      title="Medvale · Misty Forest"
      srcDoc={forestDocument}
      allowFullScreen
      style={{ display: 'block', width: '100%', height: '100dvh', border: 0 }}
      onLoad={event => setScene(event.currentTarget.contentDocument)}
    />
  );
}
