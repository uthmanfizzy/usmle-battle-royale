// Calendar days in the student's time zone, including 23- and 25-hour days.
export function localDay(date) {
  return [date.getFullYear(), String(date.getMonth()+1).padStart(2,'0'), String(date.getDate()).padStart(2,'0')].join('-');
}

export function filterMarked(items, {period = 'all', from = '', through = ''}, now = new Date()) {
  if (period === 'all') return items;
  const today = localDay(now);
  const ago = n => localDay(new Date(now.getFullYear(), now.getMonth(), now.getDate() - n));
  if (period === 'today') from = through = today;
  if (period === 'yesterday') from = through = ago(1);
  if (period === 'before') { from = ''; through = ago(1); }
  if (period === 'week') { from = ago(6); through = today; }
  if ((!from && !through) || (from && through && from > through)) return [];
  return items.filter(item => {
    const stamp = new Date(item.at);
    if (!item.at || !Number.isFinite(stamp.getTime())) return false;
    const day = localDay(stamp);
    const inside = (!from || day >= from) && (!through || day <= through);
    return period === 'exclude' ? !inside : inside;
  });
}
