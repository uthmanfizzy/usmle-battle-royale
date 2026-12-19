import PrayerTimer from '../prayers/PrayerTimer';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { lazy, useState } from 'react';
import { isImageReady } from '../utils/cachedImages';
import { useDailyReward } from './dashboard/useDailyReward';
import { HomeSection, LeaderboardSection, AnnouncementsSection, FriendsSection } from './dashboard/Sections';
import { useDashboardData, useDropdown } from './dashboard/useDashboard';
import NotificationsDropdown from './NotificationsDropdown';
import SettingsDropdown from './SettingsDropdown';
import FriendsPanel from './FriendsPanel';
import { SwordsGlyph, TrophyGlyph, GroupGlyph, PlayRingGlyph } from './HomeGlyphs';
import DashboardAmbient from './DashboardAmbient';
import { useTheme } from '../theme';
import CelestialShell from './celestial/CelestialShell';
import CelestialHome from './celestial/CelestialHome';
const ForestMenu = lazy(() => import('./ForestMenu'));
const MoonlitMenu = lazy(() => import('./moonlit/MoonlitMenu'));
import MoonlitTabFrame from './moonlit/MoonlitTabFrame';
import './Dashboard.css';

const ANN_WELCOME_KEY = 'mrb_welcome_v1';
// ── Mobile home-card furniture ─────────────────────────────────────────────────
// Phone layout (≤600px) follows the mobile home mockup: an art-backed PLAY hero,
// a three-up tile row and a tall event card. These bits render everywhere but
// are display:none above 600px (Dashboard.css, "MOBILE HOME"), so desktop is
// unchanged. Card art comes from admin → Home Page (home_*_art slots).
function CardArt({ src }) {
  return src ? <img className="dash-card-art" src={src} alt="" /> : null;
}
const Chevron = () => <span className="dash-card-chev" aria-hidden="true">›</span>;
// Shown in place of a feature that is closed while it is being built.
function UnderDevelopment({ title, icon }) {
  return (
    <div className="dash-underdev mv-plain">
      <div className="dash-underdev-icon" aria-hidden="true">{icon}</div>
      <h2 className="dash-underdev-title">{title}</h2>
      <p className="dash-underdev-badge">Under development</p>
      <p className="dash-underdev-sub">This feature isn&apos;t available yet. Check back soon.</p>
    </div>
  );
}

// ── Welcome Popup ──────────────────────────────────────────────────────────────
function WelcomePopup({ announcement, onClose }) {
  return (
    <div className="welcome-popup-overlay" onClick={onClose}>
      <div className="welcome-popup" onClick={e => e.stopPropagation()}>
        <h2>{announcement?.title || 'Welcome to MedVale!'}</h2>
        <p>{announcement?.message || 'The most epic way to prepare for your medical exams. Study hard, play hard!'}</p>
        <button className="mv-btn-cut" onClick={onClose}>Let's Go!</button>
      </div>
    </div>
  );
}

// ── Main Dashboard ─────────────────────────────────────────────────────────────
export default function Dashboard({ user, onPlayNow, onLogout, onUserUpdate }) {
  const navigate = useNavigate();
  // Settings → Appearance → Celestial swaps this page's frame and home tab
  // for the Celestial designs; the tabs, data and handlers are the same.
  const { theme } = useTheme() || {};
  const isCelestial = theme === 'celestial';
  // Settings → Appearance → Moonlit: the moonlit main-menu design as home.
  const isMoonlit = theme === 'moonlit';
  // Deep-linkable tab: /dashboard?tab=clans etc. (used by ProgressPage's
  // clan-tag link; unknown values fall back to home)
  const [localTab, setLocalTab]      = useState(() => {
    const t = new URLSearchParams(window.location.search).get('tab');
    return ['home', 'leaderboard', 'clans', 'announcements', 'friends'].includes(t) ? t : 'home';
  });
  const [params] = useSearchParams();
  const requested = params.get('tab');
  const dashTab = theme !== 'forest' ? localTab :
    ['profile','leaderboard','clans','announcements','friends'].includes(requested) ? requested : 'home';
  function setDashTab(tab) {
    if (theme === 'forest') navigate(tab === 'home' ? '/dashboard' : '/dashboard?tab=' + tab);
    else setLocalTab(tab);
  }
  const customHome = isCelestial || isMoonlit || theme === 'forest';
  const { homeImages, bgUrl, annList, unreadCount, setUnreadCount } = useDashboardData({
    loadArt: !customHome || dashTab === 'friends',
  });
  const [showNotifications, setShowNotifications, notifDropdownRef] = useDropdown();
  const [showFriendsPanel, setShowFriendsPanel, friendsDropdownRef] = useDropdown();
  const [showSettings, setShowSettings, settingsDropdownRef] = useDropdown();
  const [bgLoaded, setBgLoaded] = useState(() => isImageReady(bgUrl));
  const [showWelcome, setShowWelcome] = useState(() => {
    try { return !localStorage.getItem(ANN_WELCOME_KEY); }
    catch { return false; }
  });
  const welcomeAnn = annList.find(a => a.pinned) || annList[0];
  const { claiming, claimNotice, handleClaimReward, rewardAvailable, rewardCooldownLabel } =
    useDailyReward(isMoonlit || theme === 'forest' ? null : user, onUserUpdate);

  function handleAnnouncementsTab() {
    setDashTab('announcements');
    setUnreadCount(0);
  }

  function handleWelcomeClose() {
    setShowWelcome(false);
    try { localStorage.setItem(ANN_WELCOME_KEY, '1'); } catch { /* session only */ }
  }

  if (isMoonlit || theme === 'forest') {
    const Menu = isMoonlit ? MoonlitMenu : ForestMenu;
    const goTab = (tab) => {
      if (tab === 'announcements') handleAnnouncementsTab();
      else setDashTab(tab);
      window.scrollTo(0, 0);
    };
    if (dashTab === 'home' || (theme === 'forest' && ['profile', 'leaderboard'].includes(dashTab))) {
      return (
        <>
          {dashTab === 'home' && showWelcome && welcomeAnn && <WelcomePopup announcement={welcomeAnn} onClose={handleWelcomeClose} />}
          <Menu
            page={dashTab}
            onUserUpdate={onUserUpdate}
            user={user}
            announcements={annList}
            unread={unreadCount}
            onTab={goTab}
            onPlay={onPlayNow}
            onLogout={onLogout}
          />
        </>
      );
    }
    const titles = { leaderboard: 'Leaderboards', clans: 'Clans', announcements: 'News', friends: 'Friends' };
    return (
      <MoonlitTabFrame title={titles[dashTab]} onBack={() => goTab('home')}>
        {dashTab === 'friends' && <FriendsSection user={user} bannerArt={homeImages.friends_banner_art} />}
        {dashTab === 'leaderboard' && <LeaderboardSection userId={user.id} user={user} />}
        {dashTab === 'clans' && <UnderDevelopment title="Clans" icon="🛡️" />}
        {dashTab === 'announcements' && <AnnouncementsSection />}
      </MoonlitTabFrame>
    );
  }

  if (isCelestial) {
    const navKey = { home: 'home', friends: 'friends', leaderboard: 'leaderboard', clans: 'clans', announcements: 'news' }[dashTab] || 'home';
    const goTab = (tab) => {
      if (tab === 'announcements') handleAnnouncementsTab();
      else setDashTab(tab);
      window.scrollTo(0, 0);
    };
    return (
      <CelestialShell active={navKey} onTab={goTab}>
        {showWelcome && welcomeAnn && <WelcomePopup announcement={welcomeAnn} onClose={handleWelcomeClose} />}
        {dashTab === 'home' ? (
          <CelestialHome
            user={user}
            announcements={annList}
            unread={unreadCount}
            onTab={goTab}
            onPlay={onPlayNow}
            reward={{
              available: rewardAvailable,
              claiming,
              notice: claimNotice,
              label: rewardCooldownLabel,
              onClaim: handleClaimReward,
            }}
          />
        ) : (
          <div className="dashboard-screen cs-tabhost">
            {dashTab === 'friends' && <FriendsSection user={user} bannerArt={homeImages.friends_banner_art} />}
            {dashTab === 'leaderboard' && <LeaderboardSection userId={user.id} user={user} onBack={() => goTab('home')} />}
            {dashTab === 'clans' && <UnderDevelopment title="Clans" icon="🛡️" />}
            {dashTab === 'announcements' && <AnnouncementsSection onBack={() => goTab('home')} />}
          </div>
        )}
      </CelestialShell>
    );
  }

  return (
    <div className={`dashboard-screen${dashTab === 'home' || dashTab === 'friends' ? ' dash-home' : ''}${dashTab === 'friends' ? ' dash-friends' : ''}`}>
      {/* Background */}
      <div className="dashboard-bg">
        {bgUrl && (
          <img
            src={bgUrl}
            alt=""
            className={`dashboard-bg-image${bgLoaded ? ' loaded' : ''}`}
            onLoad={() => setBgLoaded(true)}
          />
        )}
        <div className="dashboard-bg-overlay" />
      </div>

      {/* Decorative-only atmosphere (glow blobs, embers, rune, fog) */}
      <DashboardAmbient />

      <div className="dashboard-container">
        {showWelcome && welcomeAnn && <WelcomePopup announcement={welcomeAnn} onClose={handleWelcomeClose} />}

        {/* Dashboard Header - profile left, icons right. Not shown on the
            Leaderboards / Clans pages, which have their own back button. */}
        {dashTab !== 'leaderboard' && dashTab !== 'clans' && (
        <div className="dashboard-header">
          <div className="header-left">
            {/* Profile Card — click-through to own Progress page */}
            <div
              className="horizontal-profile-card"
              onClick={() => { navigate('/progress'); }}
              title="View my progress"
            >
              {/* Wrapper exists so the diamond level badge can sit outside the
                  avatar's overflow:hidden circle */}
              <div className="profile-card-avatar-wrap">
                <div className="profile-card-avatar">
                  {user.avatar_url ? (
                    <img src={user.avatar_url} alt={user.username} referrerPolicy="no-referrer" />
                  ) : (
                    <div className="profile-card-avatar-placeholder">
                      {user.username?.[0]?.toUpperCase() || 'U'}
                    </div>
                  )}
                </div>
                {/* Red diamond level badge (mockup's 45°-rotated square);
                    replaces the old "Level N" text line */}
                <div className="profile-card-lvl-badge" title={`Level ${user.level || 1}`}>
                  <span className="profile-card-lvl-num">{user.level || 1}</span>
                </div>
              </div>
              <div className="profile-card-panel">
                <div className="profile-card-username">
                  {user.username || 'Player'}
                  <span className="profile-card-crown">👑</span>
                </div>
                <div className="profile-card-xp">
                  <div className="profile-card-xp-bar">
                    <div
                      className="profile-card-xp-fill"
                      style={{ width: `${Math.round(((user.xp || 0) % 500) / 500 * 100)}%` }}
                    />
                  </div>
                  <div className="profile-card-xp-text">
                    {((user.xp || 0) % 500).toLocaleString()} / 500 XP
                  </div>
                  <div className="profile-card-level-text">Level {user.level || 1}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="header-right">
            {/* No coin/gem pills here: currency is shown on the Shop page only. */}
            {dashTab === 'friends' && (
              <div className="dash-header-quote" aria-hidden="true">
                <span>True friends fight beside you</span>
              </div>
            )}

            {/* Individual Icon Bubbles */}
            <div className="header-icon-group">
              {/* 1. NOTIFICATIONS - top on mobile */}
              <div className="friends-dropdown-wrapper notif-wrapper" ref={notifDropdownRef}>
                <button
                  className="header-icon-bubble notification-btn"
                  onClick={() => { setShowNotifications(!showNotifications); setShowFriendsPanel(false); }}
                  title="Notifications"
                >
                  {homeImages.icon_notification ? (
                    <img src={homeImages.icon_notification} alt="Notifications" className="header-icon-img" />
                  ) : (
                    <span>🔔</span>
                  )}
                  {unreadCount > 0 && <span className="notification-dot" />}
                </button>

                {showNotifications && (
                  <div className="friends-dropdown notif-dropdown">
                    <NotificationsDropdown
                      onClose={() => setShowNotifications(false)}
                      onViewAll={handleAnnouncementsTab}
                      onUnreadChange={setUnreadCount}
                    />
                  </div>
                )}
              </div>

              {/* 2. FRIENDS - middle on mobile */}
              <div className="friends-dropdown-wrapper" ref={friendsDropdownRef}>
                <button
                  className={`header-icon-bubble friends-btn${showFriendsPanel ? ' is-active' : ''}`}
                  onClick={() => { setShowNotifications(false); setShowSettings(false); setShowFriendsPanel(v => !v); }}
                  title="Friends"
                  aria-pressed={showFriendsPanel}
                >
                  {homeImages.icon_friends ? (
                    <img src={homeImages.icon_friends} alt="Friends" className="header-icon-img" />
                  ) : (
                    <span>👥</span>
                  )}
                </button>

                {showFriendsPanel && (
                  <div className="friends-dropdown">
                    <FriendsPanel
                      user={user}
                      onClose={() => setShowFriendsPanel(false)}
                      onInviteToGame={() => setShowFriendsPanel(false)}
                      isDropdown
                    />
                  </div>
                )}
              </div>

              {/* 3. SETTINGS - bottom on mobile. A panel under the gear, the
                  same shape as notifications; the full page is one tap on. */}
              <div className="friends-dropdown-wrapper settings-wrapper" ref={settingsDropdownRef}>
              <button
                className={`header-icon-bubble settings-btn${showSettings ? ' is-active' : ''}`}
                onClick={() => { setShowNotifications(false); setShowFriendsPanel(false); setShowSettings(v => !v); }}
                title="Settings"
                aria-pressed={showSettings}
              >
                {homeImages.icon_settings ? (
                  <img
                   
                    src={homeImages.icon_settings}
                    alt="Settings"
                    className="header-icon-img"
                    style={{width:'28px', height:'28px', minWidth:'28px', minHeight:'28px', position:'static', margin:'0', display:'block'}}
                  />
                ) : (
                  <span>⚙️</span>
                )}
              </button>

              {showSettings && (
                <div className="friends-dropdown friends-dropdown--left settings-dropdown">
                  <SettingsDropdown onClose={() => setShowSettings(false)} />
                </div>
              )}
              </div>

            </div>
          </div>
        </div>

        )}

        {/* Tab content */}
        {dashTab === 'home' && (
          <>
            <PrayerTimer />
            <HomeSection
              user={user}
              homeImages={homeImages}
              onViewAllNews={handleAnnouncementsTab}
              announcements={annList}
              navCards={
                <>
                  <button type="button" className="dash-nav-card dash-nav-card--play" onClick={onPlayNow}>
                    <CardArt src={homeImages.home_play_art} />
                    <span className="dash-nav-card-icon dash-nav-card-icon--play">
                      <span className="dash-desktop-only">
                        {homeImages.icon_play
                          ? <img src={homeImages.icon_play} alt="" />
                          : '▶'}
                      </span>
                      <SwordsGlyph />
                    </span>
                    <span className="dash-nav-card-text">
                      <span className="dash-nav-card-name">PLAY</span>
                      <span className="dash-nav-card-sub">ENTER THE WARZONE<Chevron /></span>
                    </span>
                  </button>
                  <button type="button" className="dash-nav-card dash-nav-card--tile dash-nav-card--lb" onClick={() => setDashTab('leaderboard')}>
                    <CardArt src={homeImages.home_leaderboards_art} />
                    <span className="dash-nav-card-icon">
                      {homeImages.icon_leaderboards
                        ? <img src={homeImages.icon_leaderboards} alt="" />
                        : <><span className="dash-desktop-only">🏆</span><TrophyGlyph /></>}
                    </span>
                    <span className="dash-nav-card-text">
                      <span className="dash-nav-card-name">LEADERBOARDS</span>
                      <span className="dash-nav-card-sub">TOP WARRIORS</span>
                      <Chevron />
                    </span>
                  </button>
                  <button type="button" className="dash-nav-card dash-nav-card--tile dash-nav-card--locked dash-nav-card--clans" disabled title="Clans is under development">
                    <CardArt src={homeImages.home_clans_art} />
                    <span className="dash-nav-card-icon">
                      {homeImages.icon_clans
                        ? <img src={homeImages.icon_clans} alt="" />
                        : <><span className="dash-desktop-only">🛡️</span><GroupGlyph /></>}
                    </span>
                    <span className="dash-nav-card-text">
                      <span className="dash-nav-card-name">CLANS</span>
                      <span className="dash-nav-card-sub dash-nav-card-dev">UNDER DEVELOPMENT</span>
                      <Chevron />
                    </span>
                  </button>
                  <button type="button" className="dash-nav-card dash-nav-card--news" onClick={handleAnnouncementsTab}>
                    <span className="dash-nav-card-icon">
                      {homeImages.icon_news
                        ? <img src={homeImages.icon_news} alt="" />
                        : '📰'}
                    </span>
                    <span className="dash-nav-card-text">
                      <span className="dash-nav-card-name">
                        NEWS
                        {unreadCount > 0 && <span className="ann-unread-dot dash-nav-card-dot" />}
                      </span>
                      <span className="dash-nav-card-sub">LATEST UPDATES</span>
                    </span>
                  </button>
                  {/* REELS — the mockup's last nav card. Unlike its siblings this
                      is a standalone route rather than a dash tab: ShortsFeed is a
                      full-viewport scroll-snap feed, and .dash-tab-wrap's header
                      clearance would crop every slide. */}
                  <button type="button" className="dash-nav-card dash-nav-card--tile dash-nav-card--reels" onClick={() => { navigate('/reels'); }}>
                    <CardArt src={homeImages.home_reels_art} />
                    <span className="dash-nav-card-icon">
                      {homeImages.icon_reels
                        ? <img src={homeImages.icon_reels} alt="" />
                        : <><span className="dash-desktop-only">▶</span><PlayRingGlyph /></>}
                    </span>
                    <span className="dash-nav-card-text">
                      <span className="dash-nav-card-name">REELS</span>
                      <span className="dash-nav-card-sub">CLIPS &amp; CHRONICLES</span>
                      <Chevron />
                    </span>
                  </button>
                </>
              }
            />

            {/* Bottom dock band (mockup's third band) — the sole bottom-of-
                screen furniture (the old persistent .bottom-nav pill is gone;
                navigation lives in the left nav column + this dock).
                Inventory/Heroes/Events are unbuilt features: disabled
                coming-soon tiles (ms-ribbon treatment, dock-sized). Quests
                and Shop route to their standalone pages; the Daily Reward
                button claims the daily chest directly. */}
            <div className="dash-dock">
              {/* The band is labelled in the mockup — a rule, the words, a
                  rule — so the row of icons reads as a section rather than
                  as loose furniture at the bottom of the page. */}
              <div className="dash-dock-head" aria-hidden="true">
                <span className="dash-dock-rule" />
                <span className="dash-dock-head-text">Quick Access</span>
                <span className="dash-dock-rule dash-dock-rule--r" />
              </div>
              <div className="dash-dock-items">
                <div className="dash-dock-item dash-dock-item--soon" aria-disabled="true">
                  <span className="dash-dock-tile"><span className="dash-dock-ribbon">SOON</span>🎒</span>
                  <span className="dash-dock-label">INVENTORY</span>
                </div>
                <div className="dash-dock-item dash-dock-item--soon" aria-disabled="true">
                  <span className="dash-dock-tile"><span className="dash-dock-ribbon">SOON</span>🦸</span>
                  <span className="dash-dock-label">HEROES</span>
                </div>
                <button
                  type="button"
                  className="dash-dock-item"
                  onClick={() => { navigate('/shop'); }}
                  title="Shop"
                >
                  <span className="dash-dock-tile">🛒</span>
                  <span className="dash-dock-label">SHOP</span>
                </button>
                <button
                  type="button"
                  className="dash-dock-item"
                  onClick={() => { navigate('/quests'); }}
                  title="Quests"
                >
                  <span className="dash-dock-tile">⚔️</span>
                  <span className="dash-dock-label">QUESTS</span>
                </button>
                <div className="dash-dock-item dash-dock-item--soon" aria-disabled="true">
                  <span className="dash-dock-tile"><span className="dash-dock-ribbon">SOON</span>🎉</span>
                  <span className="dash-dock-label">EVENTS</span>
                </div>
              </div>

              {/* Daily Reward: the real claim action (moved here from the
                  removed Rewards home-widget). Available → claims the chest;
                  on cooldown → disabled with a "Next chest in Xh Ym" label. */}
              <div className="dash-dock-reward-wrap">
                {claimNotice && (
                  <span className="dash-dock-reward-toast" role="status">{claimNotice}</span>
                )}
                <button
                  type="button"
                  className={`dash-dock-reward${rewardAvailable ? '' : ' dash-dock-reward--soon'}`}
                  onClick={handleClaimReward}
                  disabled={!rewardAvailable || claiming}
                  title={rewardAvailable ? 'Claim your daily chest' : rewardCooldownLabel}
                >
                  <span className="dash-dock-reward-gem" />
                  <span className="dash-dock-reward-text">
                    <span className="dash-dock-reward-title">DAILY REWARD</span>
                    <span className="dash-dock-reward-sub">
                      {claiming ? 'Claiming…' : rewardAvailable ? 'Open your daily chest' : rewardCooldownLabel}
                    </span>
                  </span>
                </button>
              </div>
            </div>
          </>
        )}
        {/* Mockup back convention: an explicit pill back to Home on the two
            full-page tabs, floated over the section's own header clearance */}
        {dashTab === 'friends' && (
          <div className="dash-tab-wrap dash-tab-wrap--friends">
            <button type="button" className="dash-back-pill" onClick={() => setDashTab('home')}>
              ← Back
            </button>
            <FriendsSection user={user} bannerArt={homeImages.friends_banner_art} />
          </div>
        )}
        {dashTab === 'leaderboard' && (
          <div className="dash-tab-wrap dash-tab-wrap--noheader">
            <button type="button" className="dash-back-pill" onClick={() => setDashTab('home')}>
              ← Back
            </button>
            <LeaderboardSection userId={user.id} user={user} />
          </div>
        )}
        {dashTab === 'clans' && (
          <div className="dash-tab-wrap dash-tab-wrap--noheader">
            <button type="button" className="dash-back-pill" onClick={() => setDashTab('home')}>
              ← Back
            </button>
            {/* Clans is closed while under development (ClansPage kept intact). */}
            <UnderDevelopment title="Clans" icon="🛡️" />
          </div>
        )}
        {dashTab === 'announcements' && <AnnouncementsSection onBack={() => setDashTab('home')} />}
      </div>
    </div>
  );
}
