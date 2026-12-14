import { authFetch, getCachedUser } from '../auth';
import { evaluateAchievements } from '../utils/achievements';
import { studyJournal } from './forestStudy';

const styleKey = id => 'medvale-forest-profile:' + id;
export function localStyle(id) {
  try { return JSON.parse(localStorage.getItem(styleKey(id))) || {}; }
  catch { return {}; }
}

async function read(path, signal) {
  const response = await authFetch('/api/' + path, { signal });
  if (!response.ok) throw new Error('Unable to load data');
  return response.json();
}

const boards = {
  Psychosis: ['mode/system_sprint', 'mode_correct', 'Correct answers'],
  'Clue Ladder': ['mode/clue_ladder', 'mode_correct', 'Cases solved'],
  'Study Time': ['study', 'study_seconds', 'All-time study time'],
  Medjinx: ['mode/medjinx', 'mode_wins', 'Matches won'],
};
const scopes = { Global: 'global', 'My Clan': 'clan', Friends: 'friends' };

function bindRanks(doc, user, navigate) {
  const page = doc.getElementById('rankPage');
  const rows = doc.getElementById('rankRows');
  const note = doc.getElementById('rankNote');
  let category = 'Psychosis', scope = 'Global', request;

  function message(title, detail = '') {
    rows.replaceChildren();
    const cell = rows.insertRow().insertCell();
    cell.className = 'rank-empty';
    cell.colSpan = 4;
    const state = doc.createElement('div');
    state.className = 'rank-empty-state';
    for (const [tag, text] of [['strong', title], ['span', detail]]) {
      const item = doc.createElement(tag);
      item.textContent = text;
      state.append(item);
    }
    cell.append(state);
  }

  async function render() {
    request?.abort();
    request = new AbortController();
    const { signal } = request;
    const [path, metric, caption] = boards[category];
    page.querySelectorAll('[data-rank-cat]').forEach(b => b.setAttribute('aria-pressed', b.dataset.rankCat === category));
    page.querySelectorAll('[data-rank-scope]').forEach(b => b.setAttribute('aria-pressed', b.dataset.rankScope === scope));
    doc.getElementById('rankMetric').textContent = category;
    note.textContent = caption;
    message('Loading rankings…');
    try {
      const data = await read('leaderboard/' + path + '?scope=' + scopes[scope], signal);
      if (signal.aborted) return;
      const players = data.players || [];
      if (!players.length) {
        message('No ' + category + ' rankings yet', 'Scores will appear here when recorded.');
        return;
      }
      if (data.me && !players.some(p => p.id === data.me.id)) players.push(data.me);
      rows.replaceChildren();
      for (const player of players) {
        const tr = rows.insertRow();
        const place = ['gold', 'silver', 'bronze'][player.rank - 1];
        if (place) tr.className = 'podium rank-' + place;
        if (player.id === user.id) tr.classList.add('mine');
        tr.insertCell().textContent = player.rank;
        const person = doc.createElement('button');
        person.className = 'rank-person';
        if (player.avatar_url) {
          const image = doc.createElement('img');
          image.alt = '';
          image.loading = 'lazy';
          image.referrerPolicy = 'no-referrer';
          image.src = player.avatar_url;
          person.append(image);
        }
        const name = doc.createElement('span');
        name.textContent = player.username || 'Player';
        person.append(name);
        person.onclick = () => navigate(player.id === user.id ? '/dashboard?tab=profile' : '/progress/' + encodeURIComponent(player.id));
        tr.insertCell().append(person);
        const level = doc.createElement('span');
        level.className = 'rank-level';
        level.textContent = player.level || 1;
        tr.insertCell().append(level);
        const score = Number(player[metric]) || 0;
        tr.insertCell().textContent = metric === 'study_seconds'
          ? Math.floor(score / 3600) + 'h ' + Math.floor(score / 60 % 60) + 'm'
          : score.toLocaleString();
      }
    } catch {
      if (!signal.aborted) message('Rankings unavailable', 'Select a category to retry.');
    }
  }
  page.onclick = event => {
    const b = event.target.closest('button');
    if (b?.dataset.rankCat) category = b.dataset.rankCat;
    else if (b?.dataset.rankScope) scope = b.dataset.rankScope;
    else return;
    render();
  };
  render();
  return () => { request.abort(); page.onclick = null; rows.replaceChildren(); };
}

async function portrait(file) {
  if (!file) return null;
  const image = await createImageBitmap(file);
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 320;
  const side = Math.min(image.width, image.height);
  canvas.getContext('2d').drawImage(image, (image.width-side)/2, (image.height-side)/2, side, side, 0, 0, 320, 320);
  image.close();
  return canvas.toDataURL('image/webp', .9);
}

export function bindPanels(doc, page, user, onUserUpdate, navigate) {
  if (page === 'leaderboard') return bindRanks(doc, user, navigate);
  const controller = new AbortController();
  const { signal } = controller;
  const $ = id => doc.getElementById(id);
  const pf = $('profilePage'), dialog = $('pfDialog'), form = $('pfEditForm');
  const content = $('pfSubContent');
  const stats = pf.querySelectorAll('.pf-stat strong');
  const path = 'users/' + user.id + '/';
  let style = localStyle(user.id);
  let selected, achievements, inventory, journal;
  function identity() {
    $('pfRole').textContent = style.role || 'Student';
    const leader = pf.querySelector('[data-pf-party="0"]');
    leader.setAttribute('aria-label', user.username);
    leader.querySelector('img').alt = user.username;
  }
  identity();
  stats.forEach(el => { el.textContent = '—'; });
  // These story counters have no account source yet. Never show the example player's totals.
  for (const el of [stats[2], stats[3]]) el.title = 'Story progress unavailable';
  function list(items, empty) {
    if (items == null) { content.textContent = 'Loading…'; return; }
    if (!items.length) { content.textContent = empty; return; }
    for (const item of items) {
      const row = doc.createElement('div');
      row.className = 'pf-item';
      row.textContent = item.name;
      const detail = doc.createElement('small');
      detail.textContent = item.description || item.desc || '';
      row.append(detail);
      content.append(row);
    }
  }
  function show(name) {
    if (name === 'Settings') { navigate('/settings'); return; }
    selected = name;
    journal?.();
    journal = null;
    pf.querySelectorAll('.pf-tab').forEach(b => {
      if (b.dataset.pfTab === name) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
    });
    pf.classList.toggle('study-view', name === 'Progress');
    $('pfSubpage').classList.toggle('study-mode', name === 'Progress');
    pf.querySelector('.pf-hero').hidden = $('pfOverview').hidden = name !== 'Overview';
    $('pfSubpage').hidden = name === 'Overview';
    $('pfSubTitle').textContent = name;
    content.replaceChildren();
    pf.scrollTop = 0;
    if (name === 'Progress') journal = studyJournal(doc, user.id);
    if (name === 'Inventory') list(inventory, 'No gear collected yet.');
    if (name === 'Achievements') {
      content.append(pf.querySelector('.pf-medals').cloneNode(true));
      list(achievements?.filter(a => a.unlocked), 'No achievements unlocked yet.');
    }
  }
  show('Overview');
  const load = endpoint => read(endpoint, signal).catch(() => null);
  load('quest-progress?lifetime=1').then(data => {
    if (!signal.aborted) stats[0].textContent = data?.completedTotal ?? '—';
  });
  load(path + 'gear').then(data => {
    if (signal.aborted) return;
    inventory = data?.gear || [];
    if (selected === 'Inventory') show(selected);
  });
  Promise.all(['mastery','game-stats','study-stats'].map(k => load(path + k))).then(([m,g,s]) => {
    if (signal.aborted) return;
    achievements = evaluateAchievements({
      gamesPlayed: g?.total_games ?? user.games_played,
      gamesWon: g?.wins ?? user.games_won,
      totalCorrect: g?.total_correct_answers,
      mastery: m?.subjects || user.subject_mastery || [],
      towerFloor: user.tower_floor || user.tower_progress,
      streak: s?.streak_days ?? user.current_streak,
      hasClan: !!(user.clan_id || m?.user?.clan_tag),
    });
    stats[1].textContent = achievements.filter(a => a.unlocked).length;
    if (selected === 'Achievements') show(selected);
  });

  function detail(title, text, image) {
    form.hidden = true;
    $('pfDialogDetail').hidden = false;
    $('pfDialogTitle').textContent = title;
    const body = $('pfDialogContent');
    body.replaceChildren();
    if (image) body.append(image.cloneNode(true));
    const p = doc.createElement('p');
    p.textContent = text;
    body.append(p);
    dialog.showModal();
  }
  pf.onclick = event => {
    const b = event.target.closest('button');
    if (!b) return;
    if (b.dataset.pfTab) show(b.dataset.pfTab);
    else if (b.hasAttribute('data-pf-edit')) {
      form.hidden = false;
      $('pfDialogDetail').hidden = true;
      $('pfEditName').value = user.username;
      $('pfEditRole').value = $('pfRole').textContent;
      $('pfEditAvatar').value = '';
      $('pfStatus').textContent = 'Role and picture are saved on this device. Name changes apply to your account.';
      dialog.showModal();
    } else if (b.dataset.pfView === 'medals') show('Achievements');
    else if (b.dataset.pfView === 'party') {
      detail('Current Party', 'Party management is unavailable.');
      $('pfDialogContent').prepend(pf.querySelector('.pf-party').cloneNode(true));
    } else if (b.hasAttribute('data-pf-party') || b.hasAttribute('data-pf-medal')) {
      detail(b.getAttribute('aria-label'), b.classList.contains('pf-locked') ? 'This party slot is locked.' : '', b.querySelector('img'));
    }
  };
  dialog.onclick = event => {
    if (event.target === dialog || event.target.closest('[data-pf-close]')) dialog.close();
  };
  form.onsubmit = async event => {
    event.preventDefault();
    const submit = form.querySelector('[type=submit]');
    if (submit.disabled) return;
    submit.disabled = true;
    try {
      const name = $('pfEditName').value.trim();
      const role = $('pfEditRole').value.trim();
      if (!role || !name) throw new Error('Enter a name and role.');
      const avatar = await portrait($('pfEditAvatar').files[0]);
      if (signal.aborted) return;
      const current = getCachedUser();
      if (current?.id !== user.id) throw new Error('Please sign in again.');
      user = current;
      if (name !== $('pfName').textContent) {
        const response = await authFetch('/auth/username', { method:'PUT', body:JSON.stringify({ username:name }) });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'Could not change name.');
        if (getCachedUser()?.id !== user.id) return;
        user = { ...getCachedUser(), username:data.username, last_username_change:data.last_username_change };
      }
      style = { role, avatar: avatar || style.avatar };
      try { localStorage.setItem(styleKey(user.id), JSON.stringify(style)); }
      catch { onUserUpdate(user); throw new Error('Could not save the picture and role on this device.'); }
      onUserUpdate({ ...user });
      identity();
      dialog.close();
    } catch (error) { $('pfStatus').textContent = error.message; }
    finally { submit.disabled = false; }
  };
  return () => {
    controller.abort();
    journal?.();
    if (dialog.open) dialog.close();
    pf.onclick = form.onsubmit = dialog.onclick = null;
  };
}
