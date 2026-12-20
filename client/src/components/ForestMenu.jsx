import { createPortal } from 'react-dom';
import scheduleStyles from '../prayers/dashboard.css?inline';
import PrayerTimer from '../prayers/PrayerTimer';
import { useNavigate } from 'react-router-dom';
import { useLayoutEffect, useState, useRef } from 'react';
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
  useLayoutEffect(() => {
    if (!scene?.getElementById('bell')) return;
    const animate = previous.current === scene;
    previous.current = scene;
    scene.dispatchEvent(new scene.defaultView.CustomEvent('forest-page', { detail: { page, animate } }));
  }, [scene, page]);

  useLayoutEffect(() => {
    if (!scene?.getElementById('bell') || page === 'home') return;
    return bindPanels(scene, page, user, onUserUpdate, navigate);
  }, [scene, page, user.id, navigate]);

  useLayoutEffect(() => {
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

  useLayoutEffect(() => {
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

  useLayoutEffect(() => {
    if (!scene) return;
    // Match ModeSplit. The solo campaign menu still uses the legacy story URL.
    const modes = { 'Training Grounds': '/?story=1', 'Story Mode': '/story-mode', Online: '/?play=online' };
    const story = scene.querySelector('[data-game-mode="Story Mode"]');
    if (story) {
      story.disabled = isAdmin !== true;
      story.hidden = story.disabled;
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
        if (url && !button.disabled && (button !== story || isAdmin === true)) window.location.assign(url);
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

  // The forest has its own document and scales its dashboard to fit.
  const prayerSlot = scene?.getElementById('prayerSlot');
  useLayoutEffect(() => {
    if (!prayerSlot) return;
    const style = scene.createElement('style');
    style.textContent = scheduleStyles;
    scene.head.appendChild(style);
    const observer = new ResizeObserver(() => {
      scene.defaultView?.dispatchEvent(new scene.defaultView.Event('resize'));
    });
    observer.observe(prayerSlot);
    return () => { observer.disconnect(); style.remove(); };
  }, [scene, prayerSlot]);

  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  useLayoutEffect(() => {
    if (!scene) return;
    if (!scene.body?.classList.contains('ready')) { setFailed(true); return; }
    // Allow the resize queued by the personalized news layout to paint first.
    const frame = window.requestAnimationFrame(() => setReady(true));
    return () => window.cancelAnimationFrame(frame);
  }, [scene]);

  if (failed) return <div className="screen forest-pending" role="alert">
    <p>The forest could not load.</p>
    <button type="button" onClick={() => window.location.reload()}>Try again</button>
  </div>;
  return (
    <div className="forest-pending" style={{ position: 'relative', height: '100dvh', display: 'flex', flexDirection: 'column' }}>
      {page === 'home' && prayerSlot && createPortal(<PrayerTimer />, prayerSlot)}
      {!ready && <div className="screen entry-screen forest-pending" role="status" aria-label="Loading forest">
        <div className="spinner" style={{ width: 52, height: 52 }} />
      </div>}
      <iframe
        title="Medvale · Misty Forest"
        srcDoc={forestDocument}
        allow="autoplay; fullscreen"
        style={{
          display: 'block', width: '100%', flex: 1, minHeight: 0,
          border: 0, visibility: ready ? 'visible' : 'hidden',
        }}
        onLoad={event => {
          const doc = event.currentTarget.contentDocument;
          if (doc && doc.URL !== 'about:blank') setScene(doc);
        }}
      />
    </div>
  );
}
