import { useState } from 'react';
import { groupPending, INTERVALS, MAX_MINUTES } from './store.mjs';
import { offerNotifications } from './alerts.mjs';

// One-off reminders: "remind me in 30 minutes".
const IN = [5, 10, 15, 30, 60, 120];
const inLabel = m => 'Once in ' + (m < 60 ? m + ' min' : m / 60 + (m === 60 ? ' hour' : ' hours'));

export function intervalLabel(minutes) {
  if (!minutes) return 'Off';
  if (minutes === 60) return 'Hourly';
  if (minutes === 1440) return 'Daily';
  if (minutes === 10080) return 'Weekly';
  for (const [unit, size] of [['weeks', 10080], ['days', 1440], ['hours', 60], ['min', 1]]) {
    if (minutes % size === 0) return 'Every ' + minutes / size + ' ' + unit;
  }
}

export function PendingTasks({ tasks, row, empty = null }) {
  const { scheduled, off } = groupPending(tasks);
  if (!scheduled.length && !off.length) return empty;
  return <>
    {!!scheduled.length && <>
      <h4 className="mvt-group">Next reminders · soonest first</h4>
      <ul>{scheduled.map(row)}</ul>
    </>}
    {!!off.length && <>
      <h4 className="mvt-group">Reminders off</h4>
      <ul>{off.map(row)}</ul>
    </>}
  </>;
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
    if (choice !== 'default' && choice !== '0') offerNotifications();
    if (choice.startsWith('in:')) {
      setCustom(false);
      onSave(0, new Date(Date.now() + Number(choice.slice(3)) * 60000).toISOString());
      return;
    }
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
    offerNotifications();
    if (await onSave(interval, start ? new Date(start).toISOString() : null) !== false) setCustom(false);
  }
  return <div className="mvt-schedule">
    <label>Remind me
      <select aria-label={'Reminder for ' + title} value={custom ? 'custom' : value} disabled={disabled} onChange={choose}>
        {defaultMinutes != null && <option value="default">Default · {intervalLabel(defaultMinutes)}</option>}
        {once && <option value="once">Once</option>}
        {minutes != null && !INTERVALS.includes(minutes) && <option value={minutes}>{intervalLabel(minutes)}</option>}
        <optgroup label="Once">
          {IN.map(m => <option key={'in' + m} value={'in:' + m}>{inLabel(m)}</option>)}
        </optgroup>
        <optgroup label="Repeat">
          {INTERVALS.map(m => <option key={m} value={m}>{intervalLabel(m)}</option>)}
        </optgroup>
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
