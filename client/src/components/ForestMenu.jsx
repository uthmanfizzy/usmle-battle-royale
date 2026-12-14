import { useNavigate } from 'react-router-dom';
import { useEffect, useState, useRef } from 'react';
import { useAdminAccess } from './useAdminAccess';
import { bindPanels, localStyle } from './forestPanels';
import forestDocument from './forest.html?raw';

// The supplied scene owns its canvas, styles, keyboard shortcuts and local audio.
// Keep them inside the frame so they disappear together on navigation.
export default function ForestMenu({ user, announcements, unread, onTab, onLogout, page, onUserUpdate }) {
  const navigate = useNavigate();
  const isAdmin = useAdminAccess();
  const [scene, setScene] = useState(null);
  const previous = useRef(null);
  useEffect(() => {
    if (!scene?.getElementById('bell')) return;
    const animate = previous.current === scene;
    previous.current = scene;
    scene.dispatchEvent(new scene.defaultView.CustomEvent('forest-page', { detail: { page, animate } }));
  }, [scene, page]);

  useEffect(() => {
    if (!scene?.getElementById('bell') || page === 'home') return;
    return bindPanels(scene, page, user, onUserUpdate, navigate);
  }, [scene, page, user.id, navigate]);

  useEffect(() => {
    if (!scene?.getElementById('bell')) return;
    const name = user?.username || 'Player';
    const avatar = localStyle(user.id).avatar || user?.avatar_url;
    const xp = (user?.xp || 0) % 500;
    scene.querySelectorAll('.player-card').forEach(card => {
      card.querySelector('.player-name').textContent = name;
      card.querySelector('.player-level').textContent = 'Level ' + (user?.level || 1);
      card.querySelector('.xp-line span').textContent = xp + ' / 500 XP';
      const bar = card.querySelector('.xp-track');
      bar.setAttribute('aria-valuenow', xp);
      bar.setAttribute('aria-valuemax', 500);
      bar.querySelector('i').style.width = (xp / 5) + '%';
      if (avatar) {
        const portrait = card.querySelector('.player-picture');
        portrait.referrerPolicy = 'no-referrer';
        portrait.src = avatar;
      }
    });
    if (page === 'profile') {
      const panel = scene.getElementById('profilePage');
      scene.getElementById('pfName').textContent = name;
      panel.querySelector('.pf-level').firstChild.nodeValue = 'Lv. ' + (user.level || 1) + ' ';
      const bar = panel.querySelector('.pf-xp-track');
      bar.setAttribute('aria-valuenow', xp);
      bar.querySelector('i').style.width = (xp / 5) + '%';
      bar.nextElementSibling.textContent = xp + ' / 500 XP';
      if (avatar) {
        const photo = panel.querySelector('.pf-avatar');
        photo.referrerPolicy = 'no-referrer';
        photo.src = avatar;
      }
    }
    if (avatar) {
      const img = scene.createElement('img');
      img.alt = '';
      img.referrerPolicy = 'no-referrer';
      img.src = avatar;
      scene.getElementById('avatar').replaceChildren(img);
    }
  }, [scene, user, page]);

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
    // Match ModeSplit. The solo campaign menu still uses the legacy story URL.
    const modes = { 'Training Grounds': '/?story=1', 'Story Mode': '/story-mode', Online: '/?play=online' };
    const story = scene.querySelector('[data-game-mode="Story Mode"]');
    if (story) {
      story.disabled = isAdmin !== true;
      story.title = story.disabled ? 'Story Mode is under development' : '';
      story.querySelector('.game-arrow').textContent = story.disabled ? '🔒' : '→';
    }
    const pages = { settings: '/settings', reels: '/reels', quests: '/quests' };
    const tabs = { profile: 'profile', gear: 'friends', ranks: 'leaderboard', clans: 'clans', news: 'announcements', bell: 'announcements' };
    function handleClick(event) {
      const button = event.target.closest('button, #dashboard .player-card');
      if (!button) return;
      const key = button.dataset.panel || button.id;
      if (key === 'logoutConfirm') onLogout?.();
      else if (button.dataset.gameMode) {
        const url = modes[button.dataset.gameMode];
        if (url && !button.disabled) window.location.assign(url);
      }
      else if (button.matches('.player-card')) onTab('profile');
      else if (key === 'home' && page !== 'home') onTab('home');
      else if (button.hasAttribute('data-news')) onTab('announcements');
      else if (tabs[key]) onTab(tabs[key]);
      else if (pages[key]) navigate(pages[key]);
    }
    scene.addEventListener('click', handleClick);
    return () => scene.removeEventListener('click', handleClick);
  }, [scene, page, onTab, onLogout, isAdmin, navigate]);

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
