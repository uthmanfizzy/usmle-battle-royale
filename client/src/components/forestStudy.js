import { authHeaders, authFetch } from '../auth';
import { SERVER_URL } from '../serverUrl';
import { readActivityDay, todayLocal, shiftDate } from '../utils/activityDay.mjs';

// Render the supplied journal with local calendar dates and actual sessions.
export function studyJournal(doc, userId) {
  const content = doc.getElementById('pfSubContent');
  const studySnapshot = todayLocal();
  let studySelected = studySnapshot, studyMonth = new Date(), studyFull = false, studyActiveSession = -1;
  const studySessions = {}, studyTotals = {}, months = new Map();
  const controller = new AbortController();
  const { signal } = controller;
  let streak = 0, revision = 0;
  const endpoint = '/api/users/' + userId;
  const clock = time => new Date(time).toTimeString().slice(0,5);
  const names = { system_sprint:'Psychosis', medjinx:'MedJinx', clue_ladder:'Clue Ladder' };
  function title(mode) {
    const label = names[mode] || String(mode || 'Study').replaceAll('_', ' ');
    return String(label).replace(/[^a-z0-9 .()+/-]/gi, '').replace(/^./, c => c.toUpperCase());
  }

  async function monthData(key) {
    if (months.has(key)) return months.get(key);
    const [year, month] = key.split('-');
    const request = authFetch(endpoint + '/study-time/calendar?year=' + year + '&month=' + Number(month), { signal })
      .then(async response => {
        if (!response.ok) throw new Error();
        const data = await response.json();
        if (data.hidden || data.locked) throw new Error();
        for (const row of data.days || []) {
          if (row.seconds > 0) studyTotals[row.date] = Math.round(row.seconds / 60);
        }
      }).catch(error => { months.delete(key); throw error; });
    months.set(key, request);
    return request;
  }

  async function sessionsFor(day) {
    if (studySessions[day]) return;
    const data = await readActivityDay(SERVER_URL + endpoint + '/activity-sessions', day, authHeaders());
    studySessions[day] = data.sessions.map(session => {
      const end = Date.parse(session.ended_at);
      const duration = Number(session.duration_seconds) || 0;
      const start = Math.max(Date.parse(day + 'T00:00:00'), Date.parse(session.started_at) || end-duration*1000);
      return [title(session.game_mode), clock(start), clock(end), Math.round(duration / 60)];
    });
  }

  async function refresh() {
    const version = ++revision;
    const day = studySelected;
    const offset = (studyDate(day).getDay() + 6) % 7;
    const keys = new Set([day.slice(0,7), shiftDate(day,-offset).slice(0,7), shiftDate(day,6-offset).slice(0,7)]);
    try {
      await Promise.all([...Array.from(keys, monthData), sessionsFor(day).catch(() => {})]);
      if (!signal.aborted && revision === version) renderStudy(content);
    } catch {
      if (signal.aborted || revision !== version) return;
      content.textContent = 'Could not load this month. ';
      const retry = doc.createElement('button');
      retry.textContent = 'Try again';
      retry.onclick = refresh;
      content.append(retry);
    }
  }
  const studyKey=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  const studyDate=s=>new Date(...s.split('-').map((x,i)=>+x-(i===1?1:0)));
  const studyFormat=(m,upper=false)=>`${Math.floor(m/60)}${upper?'H':'h'} ${upper?String(m%60).padStart(2,'0'):m%60}${upper?'M':'m'}`;
  const studyPaths={chart:'<path d="M3 20V10h4v10M10 20V6h4v14M17 20V2h4v18" fill="currentColor" stroke="none"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l5 3"/>',flame:'<path d="M13 2c2 5-2 6-1 10 2-1 3-3 3-5 4 4 6 7 4 11-3 6-13 5-15-1-1-4 2-8 5-10-1 5 1 5 1 5 1-5 2-7 3-10Z" fill="currentColor" stroke="none"/>',cap:'<path d="m2 9 10-5 10 5-10 5L2 9Z" fill="currentColor" stroke="none"/><path d="M6 12v5c3 3 9 3 12 0v-5M22 9v7"/>',hourglass:'<path d="M5 3h14M5 21h14M7 3v4c0 3 10 7 10 10v4M17 3v4c0 3-10 7-10 10v4M9 18h6"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6M17 2v6M3 10h18M8 14h1m6 0h1m-8 4h1m6 0h1"/>',book:'<path d="M12 5c-3-3-7-3-10-1v15c3-2 7-2 10 1 3-3 7-3 10-1V4c-3-2-7-2-10 1v15"/>'};
  function studyIcon(name,cls=''){return `<svg class="study-icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${studyPaths[name]}</svg>`}
  const studyCorner='<svg class="study-corner" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.15" aria-hidden="true"><path d="M2 30V12Q2 2 12 2h18M5 22V12q0-7 7-7h10M5 14c8 1 9-8 4-7-3 1-1 5 2 4m3-6c1 8-8 9-7 4M2 27l4-4m17-17 4-4"/></svg>';
  function renderStudy(content){
    const selected=studyDate(studySelected),weekStart=new Date(selected);weekStart.setDate(selected.getDate()-(selected.getDay()+6)%7);
    const week=Array.from({length:7},(_,i)=>{const d=new Date(weekStart);d.setDate(d.getDate()+i);return {d,key:studyKey(d),minutes:studyTotals[studyKey(d)]||0}});
    const weekMinutes=week.reduce((a,x)=>a+x.minutes,0),maxBar=Math.max(300,...week.map(x=>x.minutes));
    const m=studyMonth.getMonth(),y=studyMonth.getFullYear(),monthKey=studyKey(studyMonth).slice(0,7),entries=Object.entries(studyTotals).filter(([k])=>k.startsWith(monthKey));
    const total=entries.reduce((a,[,v])=>a+v,0),daysInMonth=new Date(y,m+1,0).getDate(),first=(studyMonth.getDay()+6)%7;
    const elapsed=monthKey===studySnapshot.slice(0,7)?studyDate(studySnapshot).getDate():monthKey<studySnapshot.slice(0,7)?daysInMonth:0;
    const last=studyFull||!entries.length?daysInMonth:Math.max(...entries.map(([k])=>+k.slice(-2)),selected.getMonth()===m&&selected.getFullYear()===y?selected.getDate():0);
    const monthLabel=studyMonth.toLocaleDateString('en-GB',{month:'long',year:'numeric'});
    const cells=Array.from({length:first},()=>'<span aria-hidden="true"></span>').join('')+Array.from({length:last},(_,i)=>{const d=i+1,k=studyKey(new Date(y,m,d)),v=studyTotals[k]||0,intensity=!v?'none':v<120?'low':v<180?'medium':v<240?'high':'veryhigh';return `<button type="button" class="study-day" data-day="${k}" data-intensity="${intensity}" aria-pressed="${k===studySelected}" aria-label="${d} ${monthLabel}, ${v?studyFormat(v):'no study recorded'}"><strong>${d}</strong><small>${v?studyFormat(v):'—'}</small>${k===studySnapshot?'<em title="Reference date: 13 December 2026">Today</em>':''}</button>`}).join('');
    const sessions=studySessions[studySelected]||[],mins=studyTotals[studySelected]||0,toMinutes=t=>{const [h,m]=t.split(':').map(Number);return h*60+m};
    // Offset close or coincident intervals into separate lanes; retain the true 24-hour start position.
    const laneEnds=[-100,-100,-100];const segments=sessions.map(([topic,start,end,duration],i)=>{const a=toMinutes(start),b=toMinutes(end);let lane=laneEnds.findIndex(v=>v+45<=a);if(lane<0)lane=laneEnds.indexOf(Math.min(...laneEnds));laneEnds[lane]=Math.max(b,a+1);return `<button type="button" class="study-segment" data-session="${i}" style="--start:${a/1440*100}%;--duration:${Math.max(1,b-a)/1440*100}%;--lane:${lane}" aria-label="${topic}, ${start} to ${end}, ${duration} minutes" title="${topic} · ${start}–${end} · ${duration}m" aria-pressed="false"></button>`}).join('');
    const selectedLabel=selected.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'});
    content.innerHTML=`<div class="study-journal"><section class="study-panel"><div class="study-heading"><h2>${studyIcon('chart')} Study Activity</h2><span class="study-range">${weekStart.toLocaleDateString('en-GB',{day:'numeric',month:'short'})} – ${week[6].d.toLocaleDateString('en-GB',{day:'numeric',month:'short'})}</span></div><div class="study-activity"><div class="study-chart" aria-label="Study activity by day">${week.map((x,i)=>`<button type="button" class="study-bar" data-day="${x.key}" aria-pressed="${x.key===studySelected}" title="${x.d.toLocaleDateString('en-GB',{weekday:'long'})}: ${studyFormat(x.minutes)}"><small>${x.minutes?studyFormat(x.minutes):'—'}</small><i style="--bar:${x.minutes/maxBar*82}px"></i><span>${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][i]}</span></button>`).join('')}</div><div class="study-weekstats"><div class="study-weekstat">${studyIcon('clock')}<div><strong>${(weekMinutes/60).toFixed(1)} hrs</strong><small>Selected week</small></div></div><div class="study-weekstat">${studyIcon('flame','flame')}<div><strong>${streak} days</strong><small>Study streak</small></div></div></div></div></section>
    <section class="study-panel study-month">${studyCorner.repeat(4)}<div class="study-heading"><h2>${studyIcon('cap')} Study Time</h2><div class="study-flourish" aria-hidden="true"><svg class="study-icon" viewBox="0 0 40 30" fill="none" stroke="currentColor" stroke-width="1.15" stroke-linecap="round" aria-hidden="true"><path d="M20 3v25M18 28l2 2 2-2M20 7C13 0 8 8 1 5c4 7 10 8 17 4m2-2c7-7 12 1 19-2-4 7-10 8-17 4M20 12c-9-5-11 4-3 6s9 7 3 9m0-15c9-5 11 4 3 6s-9 7-3 9"/><circle cx="20" cy="2" r="1.4" fill="currentColor"/></svg></div><div class="study-month-nav"><button type="button" data-month="-1" aria-label="Previous month">‹</button><strong>${monthLabel}</strong><button type="button" data-month="1" ${monthKey>=studySnapshot.slice(0,7)?"disabled":""} aria-label="Next month">›</button></div></div><div class="study-monthstats"><div class="study-summary">${studyCorner.repeat(4)}${studyIcon('hourglass')}<div><span>Total This Month</span><strong>${studyFormat(total,true)}</strong></div></div><div class="study-summary">${studyCorner.repeat(4)}${studyIcon('chart')}<div><span>Daily Average</span><strong>${studyFormat(elapsed?Math.floor(total/elapsed):0,true)}</strong></div></div><div class="study-summary">${studyCorner.repeat(4)}${studyIcon('calendar')}<div><span>Days Studied</span><strong>${entries.length} of ${elapsed}</strong></div></div></div><div class="study-calendar">${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d=>`<div class="study-weekday">${d}</div>`).join('')}${cells}</div></section><div class="study-calendar-footer"><span>Choose a day to see its study breakdown.</span>${entries.length?`<button type="button" class="study-calendar-toggle" data-full>${studyFull?'Show recorded dates':'Show full month'}</button>`:''}</div>
    <section class="study-panel"><div class="study-heading"><h2>${studyIcon('book')} Day Breakdown</h2><span class="study-range">24-hour timeline</span></div><div class="study-detail"><div><div class="study-date">${selectedLabel}</div><div class="study-daytotal">${studyFormat(mins,true)}</div><div class="study-sessioncount">${sessions.length?sessions.length+' sessions':mins?'Session details unavailable':'No sessions recorded'}</div></div><div class="study-timeline-wrap"><div class="study-timeline" aria-label="Study sessions across the day">${segments}</div><div class="study-ticks"><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>24:00</span></div>${sessions.length?`<div class="study-sessions">${sessions.map(([topic,start,end,duration],i)=>`<button type="button" class="study-session" data-session="${i}" aria-pressed="false"><b>${topic}</b><span>${start}–${end} · <b>${duration}m</b></span></button>`).join('')}</div><div id="studySessionDetail" class="study-selected" role="region" aria-label="Selected study activity" aria-live="polite" hidden></div>`:`<div class="study-empty">${mins?'The daily total is available, but individual session times were not supplied for this date.':'No study activity is recorded for this date.'}</div>`}</div></div></section><p class="study-footnote">Times are shown in your local time zone.</p></div>`;
    content.onclick=e=>{const b=e.target.closest('button');if(!b||!content.contains(b))return;
      if(b.dataset.day){studySelected=b.dataset.day;const d=studyDate(studySelected);if(d.getMonth()!==studyMonth.getMonth()||d.getFullYear()!==studyMonth.getFullYear()){studyMonth=new Date(d.getFullYear(),d.getMonth(),1);studyFull=false}studyActiveSession=-1;refresh();content.querySelector(`.study-day[data-day="${studySelected}"]`)?.focus({preventScroll:true});}
      else if(b.dataset.month){if(b.dataset.month==="1" && monthKey>=studySnapshot.slice(0,7))return;studyMonth=new Date(studyMonth.getFullYear(),studyMonth.getMonth()+Number(b.dataset.month),1);const mk=studyKey(studyMonth).slice(0,7),records=Object.keys(studyTotals).filter(k=>k.startsWith(mk));studySelected=mk===studySnapshot.slice(0,7)?studySnapshot:records.sort().at(-1)||studyKey(studyMonth);studyFull=false;studyActiveSession=-1;refresh();content.querySelector(`[data-month="${b.dataset.month}"]`)?.focus({preventScroll:true});}
      else if(b.hasAttribute('data-full')){studyFull=!studyFull;renderStudy(content);content.querySelector('[data-full]')?.focus({preventScroll:true});}
      else if(b.dataset.session!==undefined){studyActiveSession=+b.dataset.session;showStudySession(content,sessions);}
      else if(b.hasAttribute('data-close-study-session')){studyActiveSession=-1;showStudySession(content,sessions);}
    };
    if(studyActiveSession>=0&&sessions[studyActiveSession])showStudySession(content,sessions);
  }
  function showStudySession(content,sessions){const detail=content.querySelector('#studySessionDetail');if(!detail)return;content.querySelectorAll('[data-session]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.session===studyActiveSession)));const s=sessions[studyActiveSession];detail.hidden=!s;if(!s){detail.replaceChildren();return}const [topic,start,end,duration]=s;detail.innerHTML=`<div><strong>${studyIcon('book')} ${topic}</strong><small>Study activity · ${start}–${end} · ${duration} minute${duration===1?'':'s'}</small></div><button type="button" data-close-study-session aria-label="Close selected activity">×</button>`;}

  content.textContent = 'Loading study activity…';
  authFetch(endpoint + '/study-stats', { signal }).then(r => r.json()).then(stats => {
    streak = Number(stats.streak_days) || 0;
    if (!signal.aborted && studySessions[studySelected]) renderStudy(content);
  }).catch(() => {});
  refresh();
  return () => { controller.abort(); content.onclick = null; };
}
