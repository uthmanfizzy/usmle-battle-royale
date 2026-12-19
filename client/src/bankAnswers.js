import { getToken } from './auth';
import { SERVER_URL } from './serverUrl';
import { createAnswerQueue } from './utils/bankProgress.mjs';

let owner, queue;
function currentQueue() {
  const token = getToken();
  if (!queue || owner !== token) {
    owner = token;
    queue = createAnswerQueue();
  }
  return queue;
}

export const settleAnswers = () => currentQueue().settle();

export function postQuestionSeen(q, { answered, correct }) {
  const question_id = q?._supabase_id;
  const token = getToken();
  if (!question_id || !token) return;
  return currentQueue().save(question_id, async () => {
    for (let attempt = 0; attempt < 2; attempt++) {
      if (getToken() !== token) throw Error('Account changed');
      try {
        const res = await fetch(SERVER_URL + '/api/questions/seen', {
          method: 'POST', keepalive: true, signal: AbortSignal.timeout?.(10000),
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
          body: JSON.stringify({ seen: [{ question_id, answered, correct }] }),
        });
        if (res.ok && (await res.json()).recorded === 1) return;
        if (res.status === 401 || res.status === 403) break;
      } catch { /* Retry the same upsert once on transient failure. */ }
    }
    throw Error('Answer not saved');
  });
}
