// A rating is an upsert by user and question. Only retry temporary failures,
// and serialize changes to the same question so the newest choice wins.
const temporary = new Set(['network', 'exception', 'server_busy', 'write_failed']);
const pause = ms => new Promise(resolve => setTimeout(resolve, ms));

async function write(url, id, rating, token) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  try {
    const response = await fetch(url + '/api/medworld-questions/' + encodeURIComponent(id) + '/rate', {
      method: 'POST', signal: controller.signal, keepalive: true,
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
      body: JSON.stringify({ rating }),
    });
    if (response.status === 401) return 'not_signed_in';
    if (response.status === 429) return 'rate_limited';
    if (response.status >= 500 || response.status === 408) return 'server_busy';
    if (!response.ok) return 'rejected';
    const data = await response.json();
    return data?.ok === true ? null : data?.reason || 'write_failed';
  } catch {
    return 'network';
  } finally {
    clearTimeout(timer);
  }
}

export function createBankRatings(url, getToken, changed, wait = pause) {
  const owner = getToken();
  const pending = new Map();
  const failures = new Map();
  const report = () => changed([...failures.values()]);

  async function save(id, rating) {
    if (!id || !owner || getToken() !== owner) {
      const reason = !id ? 'no_question_id' : 'not_signed_in';
      failures.set(id, { id, rating, reason });
      report();
      return;
    }
    if (failures.delete(id)) report();
    const previous = pending.get(id);
    const request = (async () => {
      if (previous) await previous;
      for (let attempt = 0; attempt < 3; attempt++) {
        if (getToken() !== owner) return 'not_signed_in';
        const reason = await write(url, id, rating, owner);
        if (!temporary.has(reason) || attempt === 2) return reason;
        await wait(attempt ? 1800 : 500);
        if (pending.get(id) !== request) return null;
      }
    })();
    pending.set(id, request);
    const reason = await request;
    if (pending.get(id) !== request) return;
    pending.delete(id);
    if (reason) {
      failures.set(id, { id, rating, reason });
      report();
    }
  }

  return {
    save,
    settle: () => Promise.all([...pending.values()]),
    async retry(onlineOnly = false) {
      for (const { id, rating, reason } of [...failures.values()]) {
        if (failures.get(id)?.rating !== rating || !id || reason === 'not_signed_in') continue;
        if (!onlineOnly || temporary.has(reason)) await save(id, rating);
      }
    },
    dismiss() {
      failures.clear();
      report();
    },
  };
}

export function ratingProblem(reason) {
  switch (reason) {
    case 'not_signed_in': return 'Please sign in again before rating questions.';
    case 'no_question_id': case 'unknown_question': return 'This question is missing its bank record.';
    case 'bad_rating_value': return 'The database rejected this rating. Check the allowed rating values.';
    case 'missing_table': case 'missing_column': case 'missing_unique_index':
      return 'The ratings database needs an update (' + reason + ').';
    case 'no_supabase': return 'Rating storage is unavailable on the server.';
    case 'network': return 'Check your connection. We’ll retry when you reconnect.';
    case 'rate_limited': return 'Please wait a moment before retrying.';
    default: return 'The server could not save the rating (' + reason + ').';
  }
}
