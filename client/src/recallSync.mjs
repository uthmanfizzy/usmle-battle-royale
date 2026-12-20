// One write at a time per question. A late read or write must never undo
// a more recent rating. Pending changes survive reloads and offline play.
export function syncRecall({ subject, ids, data, ratingKeys, save, status, request, refresh }) {
  const mode = 'mehlman_recall'
  const questionId = i => subject + '-' + (i + 1)
  const writing = new Set()
  const touched = new Set()
  const offline = 'Ratings saved on this device. Account sync unavailable.'
  const report = () => status(writing.size ? 'Saving ratings…' :
    ids.some(i => data[i]?.pending) ? offline : 'Ratings synced to your account')

  async function send(i) {
    touched.add(i)
    if (writing.has(i) || !data[i]?.pending) return
    writing.add(i)
    report()
    try {
      while (data[i].pending) {
        const rating = data[i].rating
        const response = await request('/api/fa-ratings', {
          method: 'POST', keepalive: true,
          body: JSON.stringify({ mode, question_id: questionId(i), rating: ratingKeys[rating] }),
        })
        if (!response.ok || !(await response.json()).ok) break
        if (data[i].rating === rating) {
          delete data[i].pending
          save()
        }
      }
    } catch {
      // A new connection or the next visit will retry the pending change.
    } finally {
      writing.delete(i)
      report()
    }
  }

  async function load() {
    status('Loading ratings…')
    for (const i of ids) if (data[i]?.pending) send(i)
    try {
      const response = await request('/api/fa-ratings/mine?mode=' + mode)
      const { ratings, reason, ratedAt } = await response.json()
      if (!response.ok || reason || !ratings) throw new Error('Ratings unavailable')
      let changed = false
      for (const i of ids) {
        if (touched.has(i) || data[i]?.pending) continue
        const rating = ratingKeys.indexOf(ratings[questionId(i)])
        const stamp = ratedAt?.[questionId(i)]
        if (rating > 0 && (data[i]?.rating !== rating || (stamp && stamp !== data[i]?.ratedAt))) {
          data[i] = { ...data[i], rating }
          if (stamp) data[i].ratedAt = stamp
          else delete data[i].ratedAt
          changed = true
        }
      }
      if (changed) { save(); refresh() }
      report()
    } catch {
      status(offline)
    }
  }
  return { send, load }
}
