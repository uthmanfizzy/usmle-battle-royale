import { useState } from 'react';
import { INTERVALS, MAX_MINUTES } from './store.mjs';

export function intervalLabel(minutes) {
  if (!minutes) return 'Off';
  if (minutes === 60) return 'Hourly';
  if (minutes === 1440) return 'Daily';
  if (minutes === 10080) return 'Weekly';
  for (const [unit, size] of [['weeks', 10080], ['days', 1440], ['hours', 60], ['min', 1]]) {
    if (minutes % size === 0) return 'Every ' + minutes / size + ' ' + unit;
  }
}

export default function Reminder({ title, minutes, next, defaultMinutes, disabled, onSave }) {
  const [custom, setCustom] = useState(false);
  const [amount, setAmount] = useState('1');
  const [unit, setUnit] = useState(60);
  const [start, setStart] = useState('');
  const [error, setError] = useState('');
  const once = minutes === 0 && !!next;
  const value = minutes == null ? 'default' : once ? 'once' : minutes;
  function choose(e) {
    const choice = e.target.value;
    setError('');
    setCustom(choice === 'custom');
    if (choice !== 'custom') onSave(choice === 'default' ? null : Number(choice), null);
  }
  async function apply() {
    const interval = Number(amount) * unit;
    if (unit && (!Number.isInteger(Number(amount)) || interval < 1 || interval > MAX_MINUTES))
      return setError('Choose a whole number between one minute and 365 days.');
    if ((!unit || start) && !(Date.parse(start) > Date.now()))
      return setError('Choose a future date and time.');
    setError('');
    if (await onSave(interval, start ? new Date(start).toISOString() : null) !== false) setCustom(false);
  }
  return <div className="mvt-schedule">
    <label>Remind me
      <select aria-label={'Reminder for ' + title} value={custom ? 'custom' : value} disabled={disabled} onChange={choose}>
        {defaultMinutes != null && <option value="default">Default · {intervalLabel(defaultMinutes)}</option>}
        {once && <option value="once">Once</option>}
        {minutes != null && !INTERVALS.includes(minutes) && <option value={minutes}>{intervalLabel(minutes)}</option>}
        {INTERVALS.map(m => <option key={m} value={m}>{intervalLabel(m)}</option>)}
        <option value="custom">Custom…</option>
      </select>
    </label>
    {custom ? <>
      <div className="mvt-units">
        {unit > 0 && <><span>Every</span>
          <input aria-label="Repeat every" type="number" min="1" max={Math.floor(MAX_MINUTES / unit)}
            value={amount} onChange={e => setAmount(e.target.value)} /></>}
        <select aria-label="Repeat unit" value={unit} onChange={e => setUnit(Number(e.target.value))}>
          <option value="1">Minutes</option><option value="60">Hours</option>
          <option value="1440">Days</option><option value="10080">Weeks</option><option value="0">Once</option>
        </select>
      </div>
      <label className="mvt-start">{unit ? 'First reminder (optional)' : 'Remind me at'}
        <input type="datetime-local" value={start} onChange={e => setStart(e.target.value)} />
      </label>
      {error && <small role="alert">{error}</small>}
      <button type="button" className="mvt-accent" disabled={disabled} onClick={apply}>Save reminder</button>
      <button type="button" onClick={() => setCustom(false)}>Cancel</button>
    </> : !!next && <small>Next · {new Date(next).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })}</small>}
  </div>;
}
