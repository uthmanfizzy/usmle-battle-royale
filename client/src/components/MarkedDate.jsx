import { useEffect, useMemo, useState } from 'react';
import { filterMarked, localDay } from '../gaps/markedDate.mjs';
import './MarkedDate.css';

const initial = {period:'all', from:'', through:''};

export function useMarkedDate(items) {
  const [range, setRange] = useState(initial);
  const [today, setToday] = useState(() => localDay(new Date()));
  useEffect(() => {
    const now = new Date();
    const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate()+1);
    const refresh = () => setToday(localDay(new Date()));
    const timer = setTimeout(refresh, midnight - now + 100);
    window.addEventListener('focus', refresh);
    return () => { clearTimeout(timer); window.removeEventListener('focus', refresh); };
  }, [today]);
  const filtered = useMemo(() => filterMarked(items, range), [items, range, today]);
  const undated = useMemo(() => items.filter(i => !Number.isFinite(Date.parse(i.at))).length, [items]);
  const {period, from, through} = range;
  const custom = period === 'include' || period === 'exclude';
  const control = <div className="marked-date">
    <label>Last marked
      <select value={period} onChange={e => setRange({...range, period:e.target.value})}>
        <option value="all">All dates</option>
        <option value="today">Today</option>
        <option value="yesterday">Yesterday</option>
        <option value="before">Before today</option>
        <option value="week">Last 7 days</option>
        <option value="include">Include date range</option>
        <option value="exclude">Exclude date range</option>
      </select>
    </label>
    {custom && <>
      <label>From<input type="date" value={from} onChange={e => setRange({...range, from:e.target.value})}/></label>
      <label>Through<input type="date" value={through} onChange={e => setRange({...range, through:e.target.value})}/></label>
      <small role="status">{from && through && from > through ? 'From must be on or before Through.' :
        'Use the same date twice for one day. Leave either end blank for an open range.'}</small>
    </>}
    {undated > 0 && <small>{undated} without a rating date · available only under All dates.</small>}
  </div>;
  return {filtered, control, reset: () => setRange(initial)};
}
