import PrayerTimer from '../prayers/PrayerTimer';
import { useState, lazy, Suspense } from 'react';
import FriendsPanel from './FriendsPanel';
import NotificationsDropdown from './NotificationsDropdown';
import SettingsDropdown from './SettingsDropdown';
import { HomeSection, LeaderboardSection, AnnouncementsSection, ClansSection, ShortsSection } from './dashboard/Sections';
import { useDashboardData, useDropdown } from './dashboard/useDashboard';
import './DashboardNew.css';
// New dashboard shell. Bottom nav: Home · Stats · Shorts · Play.
// Leaderboards / Clans / News are reached from cards INSIDE Home (not the bar).
// Shorts (stage 2a) is a vertical snap feed (ShortsFeed) — the dn header hides
// on that tab for the TikTok feel. All other page content is REUSED from the
// existing app (HomeSection/LeaderboardSection/ClansPage/AnnouncementsSection/
// StatsPage) — this component is only a shell + nav.
// Rendered only when the admin toggle `useNewDashboard` is on (default: off).

const StatsPage = lazy(() => import('./StatsPage'));

const HOME_VIEW_TITLES = {
  leaderboard: '🏆 Leaderboards',
  clans:       '🛡️ Clans',
  news:        '📰 News',
};

export default function DashboardNew({ user, onPlayNow, onLogout }) {
  const [tab,      setTab]      = useState('home');   // 'home' | 'stats' | 'shorts'
  // Deep-linkable home view: /dashboard?tab=clans etc. (same param the old
  // shell honors; leaderboard/announcements map to this shell's view names)
  const [homeView, setHomeView] = useState(() => {
    const t = new URLSearchParams(window.location.search).get('tab');
    if (t === 'clans') return 'clans';
    if (t === 'leaderboard') return 'leaderboard';
    if (t === 'announcements') return 'news';
    return 'main';
  });   // 'main' | 'leaderboard' | 'clans' | 'news'
  const { homeImages, bgUrl, annList, unreadCount, setUnreadCount } = useDashboardData();
  const [showNotifications, setShowNotifications, notifDropdownRef] = useDropdown();
  const [showFriendsPanel, setShowFriendsPanel, friendsDropdownRef] = useDropdown();
  const [showSettings, setShowSettings, settingsDropdownRef] = useDropdown();

  function openHomeView(view) {
    setHomeView(view);
    if (view === 'news') setUnreadCount(0);
  }

  function handleHomeTab() {
    // Tapping Home while already there returns to the Home landing
    if (tab === 'home') setHomeView('main');
    setTab('home');
  }


  const isShorts = tab === 'shorts';

  return (
    <div className={`dn-screen${isShorts ? ' dn-screen--shorts' : ''}`}>
      {/* Background (admin dashboard_bg image, dimmed) */}
      <div className="dn-bg" aria-hidden="true">
        {bgUrl && <img src={bgUrl} alt="" className="dn-bg-img" />}
        <div className="dn-bg-overlay" />
      </div>

      {/* ── Header: profile · currency · notifications/friends/settings ──
          Hidden on the Shorts tab so the feed fills the screen (TikTok feel). */}
      {!isShorts && (
      <header className="dn-header">
        <div className="dn-profile">
          <div className="dn-avatar">
            {user.avatar_url ? (
              <img src={user.avatar_url} alt={user.username} referrerPolicy="no-referrer" />
            ) : (
              <span className="dn-avatar-fallback">{user.username?.[0]?.toUpperCase() || 'U'}</span>
            )}
          </div>
          <div className="dn-profile-meta">
            <span className="dn-username">{user.username || 'Player'}</span>
            <span className="dn-level">Level {user.level || 1}</span>
          </div>
        </div>

        <div className="dn-header-right">
          <div className="dn-icon-group">
            <div className="dn-drop-wrap notif-wrapper" ref={notifDropdownRef}>
              <button
                type="button"
                className="dn-icon-btn"
                title="Notifications"
                onClick={() => { setShowNotifications(v => !v); setShowFriendsPanel(false); }}
              >
                🔔
                {unreadCount > 0 && <span className="dn-dot" />}
              </button>
              {showNotifications && (
                <div className="dn-dropdown notif-dropdown">
                  <NotificationsDropdown onClose={() => setShowNotifications(false)} onUnreadChange={setUnreadCount} onViewAll={() => openHomeView('news')} />
                </div>
              )}
            </div>
            <div className="dn-drop-wrap" ref={friendsDropdownRef}>
              <button
                type="button"
                className="dn-icon-btn"
                title="Friends"
                onClick={() => { setShowFriendsPanel(v => !v); setShowNotifications(false); }}
              >
                👥
              </button>
              {showFriendsPanel && (
                <div className="dn-dropdown">
                  <FriendsPanel
                    user={user}
                    onClose={() => setShowFriendsPanel(false)}
                    onInviteToGame={() => setShowFriendsPanel(false)}
                    isDropdown={true}
                  />
                </div>
              )}
            </div>
            <div className="dn-drop-wrap settings-wrapper" ref={settingsDropdownRef}>
              <button
                type="button"
                className="dn-icon-btn"
                title="Settings"
                onClick={() => { setShowNotifications(false); setShowFriendsPanel(false); setShowSettings(v => !v); }}
                aria-pressed={showSettings}
              >
                ⚙️
              </button>
              {showSettings && (
                <div className="dn-dropdown">
                  <SettingsDropdown onClose={() => setShowSettings(false)} />
                </div>
              )}
            </div>
          </div>
        </div>
      </header>
      )}

      {/* ── Tab content ── */}
      <main className={`dn-main${isShorts ? ' dn-main--shorts' : ''}`}>
        {tab === 'home' && homeView === 'main' && (
          <>
            <PrayerTimer />
            {/* Explore row: Leaderboards / Clans / News live INSIDE Home now */}
            <div className="dn-explore">
              <button type="button" className="dn-explore-card" onClick={() => openHomeView('leaderboard')}>
                <span className="dn-explore-icon">🏆</span>
                <span className="dn-explore-label">Leaderboards</span>
                <span className="dn-explore-arrow" aria-hidden="true">›</span>
              </button>
              <button type="button" className="dn-explore-card" onClick={() => openHomeView('clans')}>
                <span className="dn-explore-icon">🛡️</span>
                <span className="dn-explore-label">Clans</span>
                <span className="dn-explore-arrow" aria-hidden="true">›</span>
              </button>
              <button type="button" className="dn-explore-card" onClick={() => openHomeView('news')}>
                <span className="dn-explore-icon">📰</span>
                <span className="dn-explore-label">News</span>
                {unreadCount > 0 && <span className="dn-dot dn-dot--card" />}
                <span className="dn-explore-arrow" aria-hidden="true">›</span>
              </button>
            </div>

            <HomeSection
              user={user}
              homeImages={homeImages}
              withWelcome
              onViewAllNews={() => openHomeView('news')}
              announcements={annList}
            />
          </>
        )}

        {tab === 'home' && homeView !== 'main' && (
          <>
            <div className="dn-subhead">
              <button type="button" className="dn-back-btn" onClick={() => setHomeView('main')}>← Home</button>
              <span className="dn-subhead-title">{HOME_VIEW_TITLES[homeView]}</span>
            </div>
            {homeView === 'leaderboard' && <LeaderboardSection userId={user.id} user={user} />}
            {homeView === 'clans'       && <ClansSection user={user} />}
            {homeView === 'news'        && <AnnouncementsSection />}
          </>
        )}

        {tab === 'stats' && (
          <div className="dn-stats-embed">
            <Suspense fallback={<div className="dn-tab-loading"><div className="spinner" /></div>}>
              <StatsPage />
            </Suspense>
          </div>
        )}

        {tab === 'shorts' && <ShortsSection />}
      </main>

      {/* ── Bottom nav: Home · Stats · Shorts · Play ── */}
      <nav className="dn-nav">
        <button type="button" className={`dn-nav-item ${tab === 'home' ? 'dn-nav-item--active' : ''}`} aria-current={tab === 'home' ? 'page' : undefined} onClick={handleHomeTab}>
          {homeImages.icon_home
            ? <img loading="lazy" src={homeImages.icon_home} alt="" className="dn-nav-img" />
            : <span className="dn-nav-icon">🏠</span>}
          <span className="dn-nav-label">Home</span>
        </button>
        <button type="button" className={`dn-nav-item ${tab === 'stats' ? 'dn-nav-item--active' : ''}`} aria-current={tab === 'stats' ? 'page' : undefined} onClick={() => setTab('stats')}>
          <span className="dn-nav-icon">📊</span>
          <span className="dn-nav-label">Stats</span>
        </button>
        <button type="button" className={`dn-nav-item ${tab === 'shorts' ? 'dn-nav-item--active' : ''}`} aria-current={tab === 'shorts' ? 'page' : undefined} onClick={() => setTab('shorts')}>
          <span className="dn-nav-icon">🎬</span>
          <span className="dn-nav-label">Shorts</span>
        </button>
        <button type="button" className="dn-nav-item dn-nav-item--play" onClick={onPlayNow}>
          {homeImages.icon_play
            ? <img loading="lazy" src={homeImages.icon_play} alt="" className="dn-nav-img" />
            : <span className="dn-nav-icon">▶️</span>}
          <span className="dn-nav-label">Play</span>
        </button>
      </nav>
    </div>
  );
}
