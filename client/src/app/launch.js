// The game uses phases under "/". Keep legacy bookmarks and the priority
// of overlapping links in one place (an invitation always opens Online).
export function parseLaunch(search) {
  const params = new URLSearchParams(search);
  if (params.get('auth_error')) return { authError: true };

  const join = params.get('join')?.trim().toUpperCase();
  const id = params.get('invite');
  if (join || id || params.get('play') === 'online') {
    const invite = id ? { id, username: params.get('inviteName') || 'your friend' } : null;
    return { phase: 'play_page', join, invite };
  }
  if (params.get('play') === '1') return { phase: 'mode_split' };
  const story = params.get('story');
  if (['mw', 'uw', 'fa', 'medrx', '1'].includes(story)) {
    const sub = story === 'mw' ? 'uw' : story;
    return { phase: 'story_menu', sub: sub === '1' ? null : sub };
  }
  if (params.get('training') === '1') return { phase: 'training_grounds' };
  return {};
}
