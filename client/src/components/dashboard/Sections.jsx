import PrayerTimer from '../../prayers/PrayerTimer';
import { lazy, Suspense } from 'react';

// Keep the shell and its navigation usable while a tab is downloading.
function lazySection(load) {
  const Page = lazy(load);
  return function Section(props) {
    return (
      <Suspense fallback={<div className="spinner" role="status" aria-label="Loading" />}>
        <Page {...props} />
      </Suspense>
    );
  };
}

export const LeaderboardSection = lazySection(() => import('../leaderboard/LeaderboardPage'));
export const AnnouncementsSection = lazySection(() => import('../news/NewsPage'));
export const FriendsSection = lazySection(() => import('../FriendsPage'));
export const ClansSection = lazySection(() => import('../ClansPage'));
export const ShortsSection = lazySection(() => import('../ShortsFeed'));

export function HomeSection({ user, homeImages, navCards, onViewAllNews, withWelcome, announcements = [] }) {
  return (
    <div className="dash-main">
      {/* Welcome banner — DashboardNew shell only (the old shell's mockup
          layout has no center column) */}
      {withWelcome && (
        <div className="dash-center-col">
          <div className="center-welcome">
            <div className="center-welcome-title">Welcome Back, {user.username}!</div>
            <div className="center-welcome-sub">Ready for your next challenge?</div>
          </div>
        </div>
      )}

      {/* Left nav column (old shell only) */}
      {navCards && <nav className="dash-nav-col">{navCards}</nav>}

      {/* Right content column: inert Event placeholder (old shell only, since
          it sits beside that shell's nav column) + the News Feed panel, which
          renders in BOTH shells. The Daily Quests / Rewards home widgets stay
          removed — their real destinations are /quests (dock) and the dock's
          Daily Reward button. */}
      <div className="dash-content-col">
        {/* INERT visual placeholder — no events feature exists yet. Art box,
            label, and dots are purely decorative; nothing here is clickable
            or wired to data by design. */}
        {navCards && (
          <div className={`dash-event-card${homeImages?.home_event_art ? ' has-art' : ''}`} aria-hidden="true">
            <div className="dash-event-art">
              {homeImages?.home_event_art
                ? <img className="dash-event-art-img" src={homeImages.home_event_art} alt="" />
                : <span className="dash-event-art-label">event art placeholder</span>}
            </div>
            <div className="dash-event-body">
              <div className="dash-event-label">NEW EVENT</div>
              <div className="dash-event-title">Coming Soon</div>
              <div className="dash-event-sub mv-plain">Seasonal events will appear here in a future update.</div>
              <div className="dash-event-dots">
                <span className="dash-event-dot dash-event-dot--on" />
                <span className="dash-event-dot" />
                <span className="dash-event-dot" />
                <span className="dash-event-dot" />
              </div>
            </div>
          </div>
        )}

        <PrayerTimer />

        {/* News Feed — up to 3 most recent real announcements, fed by the
            list the parent shell already fetches (no extra API call). The
            thumbnails are inert striped placeholders because announcements
            have no image field, same as AnnouncementsSection's. */}
        <div className="dash-news-panel mv-plain">
          <div className="dash-news-head">
            <span className="dash-news-title">NEWS FEED</span>
            <button type="button" className="dash-news-viewall" onClick={onViewAllNews}>View All</button>
          </div>
          {announcements.length === 0 ? (
            <div className="dash-news-empty">No announcements yet. Check back soon!</div>
          ) : (
            announcements.slice(0, 3).map(a => (
              <div key={a.id} className="dash-news-row">
                <div className="dash-news-thumb" aria-hidden="true" />
                <div className="dash-news-body">
                  <div className="dash-news-row-title">{a.title}</div>
                  <div className="dash-news-row-msg">{a.message}</div>
                </div>
                <span className="dash-news-date">
                  {new Date(a.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
