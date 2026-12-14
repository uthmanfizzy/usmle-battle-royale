import { useEffect, useState } from 'react';
import forestDocument from './forest.html?raw';

// The supplied scene owns its canvas, styles, keyboard shortcuts and local audio.
// Keep them inside the frame so they disappear together on navigation.
export default function ForestMenu({ user, announcements, unread, onTab, onLogout }) {
  const [scene, setScene] = useState(null);

  useEffect(() => {
    if (!scene?.getElementById('bell')) return;
    const name = user?.username || 'Player';
    const xp = (user?.xp || 0) % 500;
    scene.querySelectorAll('.player-card').forEach(card => {
      card.querySelector('.player-name').textContent = name;
      card.querySelector('.player-level').textContent = 'Level ' + (user?.level || 1);
      card.querySelector('.xp-line span').textContent = xp + ' / 500 XP';
      const bar = card.querySelector('.xp-track');
      bar.setAttribute('aria-valuenow', xp);
      bar.setAttribute('aria-valuemax', 500);
      bar.querySelector('i').style.width = (xp / 5) + '%';
      if (user?.avatar_url) {
        const portrait = card.querySelector('.player-picture');
        portrait.referrerPolicy = 'no-referrer';
        portrait.src = user.avatar_url;
      }
    });
    if (user?.avatar_url) {
      const img = scene.createElement('img');
      img.alt = '';
      img.referrerPolicy = 'no-referrer';
      img.src = user.avatar_url;
      scene.getElementById('avatar').replaceChildren(img);
    }
  }, [scene, user]);

  useEffect(() => {
    if (!scene?.getElementById('bell')) return;
    scene.getElementById('bell').classList.toggle('all-read', !unread);
    const dots = scene.getElementById('newsDots');
    const buttons = dots.querySelectorAll('button');
    const count = Math.max(1, Math.min(announcements.length, buttons.length));
    scene.querySelectorAll('#newsCarousel .news-row').forEach((row, i) => {
      const item = announcements[i];
      buttons[i].hidden = i >= count;
      if (i >= count) return;
      buttons[i].setAttribute('aria-label', 'Show news ' + (i + 1) + ' of ' + count);
      const caption = row.querySelector('span');
      const date = caption.querySelector('small');
      const title = item?.title || 'View announcements';
      caption.replaceChildren(title, date);
      date.textContent = item?.created_at
        ? new Date(item.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
        : '';
    });
    dots.dispatchEvent(new scene.defaultView.Event('refresh'));
    scene.defaultView.dispatchEvent(new scene.defaultView.Event('resize'));
  }, [scene, announcements, unread]);

  useEffect(() => {
    if (!scene) return;
    const modes = { 'Training Grounds': '/?training=1', 'Story Mode': '/?story=1', Online: '/?play=online' };
    const pages = { profile: '/progress', settings: '/settings', reels: '/reels', quests: '/quests' };
    const tabs = { gear: 'friends', ranks: 'leaderboard', clans: 'clans', news: 'announcements', bell: 'announcements' };
    function handleClick(event) {
      const button = event.target.closest('button, #dashboard .player-card');
      if (!button) return;
      const key = button.dataset.panel || button.id;
      if (key === 'logoutConfirm') onLogout?.();
      else if (button.dataset.gameMode) window.location.assign(modes[button.dataset.gameMode]);
      else if (button.matches('.player-card')) window.location.assign('/progress');
      else if (button.hasAttribute('data-news')) onTab('announcements');
      else if (tabs[key]) onTab(tabs[key]);
      else if (pages[key]) window.location.assign(pages[key]);
    }
    scene.addEventListener('click', handleClick);
    return () => scene.removeEventListener('click', handleClick);
  }, [scene, onTab, onLogout]);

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
