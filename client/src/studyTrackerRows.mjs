// Only compare counts for the same period. Daily figures come from the
// reciprocal sharing API, never from the session's private counters.
export function trackerRows(members, myId, mine, daily) {
  const rows = [];
  for (const member of members) {
    const self = member.id === myId;
    if (!daily) {
      rows.push(self && mine ? { ...member, count: mine.count, kinds: mine.kinds } : member);
      continue;
    }
    const day = self ? { today: daily.me, kinds: daily.meKinds } : daily.friends[member.id];
    if (!daily.ready || (!self && !daily.share) || !Number.isFinite(day?.today)) continue;
    rows.push({ ...member, count: day.today, kinds: day.kinds });
  }
  return rows.sort((a, b) => b.count - a.count || Number(b.id === myId) - Number(a.id === myId));
}
