import { useEffect, useRef, useState } from 'react';
import { getCachedUser, getGuestName } from '../../auth';
import { useGameSettings } from '../../contexts/GameSettingsContext';
import { isModeEnabled } from '../../onlineModes';
import { useTheme } from '../../theme';
import StudyTracked from '../../StudyTracked';
import { sfx, onSfxChange, setSfxEnabled, sfxEnabled } from '../../minigameSfx';
import { games, difficulty } from './questions';
import { makeDeck, score, seconds } from './session';
import Diagram, { Legend } from './Diagram';
import { Icon, Preview } from './ArcadeArt';
import './haven.css';
import socket from '../../socket';
import { MatchMenu, WaitingRoom, Players, useRooms } from './Rooms';
import { simpleWhy } from './plain';

const online = '/?play=online';
const titles = { mixed: 'Cardiology Marathon', identify: 'Identify the loop', predict: 'Predict the loop', retry: 'Weak topics' };
const titleOf = mode => titles[mode] || games[mode]?.title;
const letters = 'ABCD';
const accent = game => ({ '--hue': games[game].hue, '--dark-hue': games[game].ink });
const recordKey = (mode, timed) => mode + (timed ? '-timed' : '-practice');

function read(key, initial) {
  try { return JSON.parse(localStorage.getItem(key)) ?? initial; } catch { return initial; }
}
function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* Session still works without storage. */ }
}

function IconButton({ icon, label, onClick }) {
  return <button className="mh-icon" aria-label={label} title={label} onClick={onClick}><Icon name={icon}/></button>;
}

function SoundSwitch() {
  const [on, setOn] = useState(sfxEnabled);
  useEffect(() => onSfxChange(setOn), []);
  return <IconButton icon={on ? 'sound' : 'mute'} label={on ? 'Mute sounds' : 'Enable sounds'}
    onClick={() => { setSfxEnabled(!on); if (!on) sfx.select(); }}/>;
}

function Modal({ title, close, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    el.showModal();
    return () => el.close();
  }, []);
  return <dialog className="mh-modal" ref={ref} onCancel={close} aria-label={title}
    onClick={e => { if (e.target === ref.current) close(); }}>
    <section><div className="mh-row"><h2>{title}</h2><IconButton icon="close" label="Close" onClick={close}/></div>{children}</section>
  </dialog>;
}

function Guide() {
  return <>
    <p>Choose Quick join to find a group or Create a lobby to invite friends. Everyone answers the same questions. You get one point per correct answer. The next round starts when everyone is ready or the host moves on.</p>
    <p>Play five questions on one topic or two from each game in a marathon. Runs get harder as you go. Practice is untimed. Timed gives you {seconds} seconds per question in every game, including the marathon.</p>
    <p>Pick an answer or press 1–4. The clock stops when the answer appears. Tap or hover over a curve, marker or label to explore it. Use Next when ready.</p>
    <p>Earn 10, 15 or 20 XP per correct answer plus 2 for each previous hit in a streak, up to 10 extra. Haven XP and personal bests stay in this browser. Replays earn XP separately from full-run records.</p>
    <h3>About the diagrams</h3>
    <p>These are schematic teaching models. For PV loops, ↔ marks a change within 5% of baseline. Values illustrate individual cases. The ventricular upstroke is widened for visibility. JVP strips illustrate contour, with spacing normalised for comparison.</p>
    <div className="mh-sources">
      <a href="https://cvphysiology.com/heart-disease/hd009" target="_blank" rel="noreferrer">Valve disease and PV loops ↗</a>
      <a href="https://cvphysiology.com/arrhythmias/a004" target="_blank" rel="noreferrer">SA node potentials ↗</a>
      <a href="https://cvpharmacology.com/antiarrhy/sodium-blockers" target="_blank" rel="noreferrer">Antiarrhythmic drugs ↗</a>
      <a href="https://www.ncbi.nlm.nih.gov/books/NBK1129/" target="_blank" rel="noreferrer">Long QT syndromes ↗</a>
      <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10066450/" target="_blank" rel="noreferrer">Venous pulse contours ↗</a>
      <a href="https://www.ncbi.nlm.nih.gov/books/NBK54476/" target="_blank" rel="noreferrer">Venous return ↗</a>
    </div>
  </>;
}

function Lobby({ start, profile, timed, setTimed, open, network }) {
  const best = mode => profile.records[recordKey(mode,timed)] ?? null;
  const pb = best('mixed');
  return <div className="mh-appear">
    <div className="mh-launch">
    <section className="mh-hero">
      <div className="mh-art" aria-hidden="true"/>
      <div className="mh-hero-copy">
        <div className="mh-kicker"><Icon name="heart" size={18}/>USMLE STEP 1</div>
        <h1>Cardiology<br/><span>Marathon</span></h1>
        <p>10 questions <i/> All 5 minigames <i/> {timed ? seconds+'s each' : 'Untimed'}</p>
        <div className="mh-actions">
          <button className="mh-primary" onClick={() => start('mixed')}><Icon name="play" size={16}/>Solo marathon</button>
          {pb !== null && <span className="mh-pb"><Icon name="cup" size={17}/>Best {pb} XP</span>}
        </div>
      </div>
    </section>
    <MatchMenu network={network}/>
    </div>
    <section>
      <div className="mh-row mh-section-head">
        <h2>Solo games</h2>
        <div className="mh-switch" role="group" aria-label="Timing for solo games">
          {[false,true].map(value => <button key={String(value)} onClick={() => { setTimed(value); sfx.select(); }}
            aria-pressed={value === timed}><Icon name={value ? 'timer' : 'practice'} size={17}/>{value ? 'Timed' : 'Practice'}</button>)}
        </div>
      </div>
      <p className="mh-intro">Pick a game for 5 questions. Hover over a curve or tap it for a hint. After you answer, explore what changed.</p>
      <div className="mh-cards">
        {Object.entries(games).map(([key,g],i) => {
          const pb = best(key);
          return <button key={key} className="mh-card" style={{ ...accent(key), '--order':i }}
            onClick={() => key === 'pv' ? open('loops') : start(key)}>
            <Preview game={key}/>
            <span className="mh-card-copy"><b>{g.title}</b><span>{g.subtitle}</span></span>
            <span className="mh-card-bottom">
              {pb != null && key !== 'pv' ? <span><Icon name="cup" size={15}/>Best {pb} XP</span> : key === 'pv' ? '2 modes' : '5 questions'}
              <Icon name="arrow" size={18}/>
            </span>
          </button>;
        })}
      </div>
      <div className="mh-row mh-bottom"><button onClick={() => open('help')}><Icon name="info" size={16}/>How to play</button>
        {profile.best > 0 && <span><Icon name="flame" size={16}/>Best streak {profile.best}</span>}
      </div>
    </section>
  </div>;
}

function Clock({ deadline, paused, submit }) {
  const [left, setLeft] = useState(seconds);
  useEffect(() => {
    if (paused) return;
    function tick() {
      const t = Math.max(0, Math.ceil((deadline-Date.now())/1000));
      setLeft(t);
      if (t === 0) submit(null);
    }
    tick();
    const interval = setInterval(tick, 200);
    return () => clearInterval(interval);
  }, [deadline, paused, submit]);
  return <span className={'mh-clock'+(left<=5 ? ' mh-bad' : '')}><Icon name="timer"/>{paused ? 'Paused' : left+'s'}</span>;
}

function Choice({ locked, q, option, index, submit, revealed, pick }) {
  const state = !revealed ? '' : option === q.answer ? 'right' : option === pick ? 'wrong' : '';
  return <button className={'mh-choice '+state} disabled={revealed || locked} onClick={() => submit(option)}>
    <span className="mh-letter">{letters[index]}</span>
    {q.predict ? <Diagram mini question={q} id={option}/> : <span>{option}</span>}
    {state && <span className="mh-mark" aria-label={state === 'right' ? 'Correct' : 'Incorrect'}><Icon name={state === 'right' ? 'check' : 'close'}/></span>}
  </button>;
}

function ReadingGuide({ question }) {
  const { game, predict } = question;
  const instructions = {
    pv: 'Read volume left to right and pressure bottom to top. A wider loop means more blood leaves the ventricle per beat.',
    cell: 'Compare the solid line with the dashed normal trace from left to right.',
    node: 'Focus on the highlighted section. Follow the voltage from left to right.',
    jvp: 'Follow the peaks and dips over two beats. The wave labels appear after you answer.',
    flow: 'Find where the two curves cross. Read pressure below the crossing and flow to its left.',
  };
  return <p className="mh-reading">{instructions[game]} <b>{predict ? 'Choose the graph that fits.' : 'Choose one answer.'}</b></p>;
}

function Round({ run, index, review, stats, submit, advance, paused }) {
  const [enlarged, setEnlarged] = useState(false);
  const { deck, picks, deadline, timed, mode } = run;
  const q = deck[index];
  const pick = picks[index];
  const revealed = pick !== undefined;
  const multiplayer = run.players && !review;
  const ready = multiplayer && run.players.find(p => p.id===run.me)?.ready;
  const hit = pick === q.answer;
  const graphs = q.predict && !revealed;
  useEffect(() => {
    if (revealed || paused) return;
    function press(e) {
      if (!e.repeat && !e.ctrlKey && !e.altKey && !e.metaKey && /^[1-4]$/.test(e.key)) submit(q.choices[Number(e.key)-1]);
    }
    window.addEventListener('keydown', press);
    return () => window.removeEventListener('keydown', press);
  }, [q, revealed, paused, submit]);
  const choices = <div className={'mh-choices'+(q.predict ? ' mh-graph-choices' : '')}>
    {q.choices.map((option,i) => <Choice locked={run.locked} key={i} q={q} option={option} index={i} pick={pick} revealed={revealed} submit={submit}/>)}
  </div>;
  return <section className="mh-round mh-appear" data-game={q.game} style={accent(q.game)}>
    <div className="mh-row mh-status">
      <span>{review ? 'Review' : titleOf(mode)} <strong>{index+1} / {deck.length}</strong></span>
      <div className="mh-actions">
        {timed && !review && <Clock deadline={deadline} paused={revealed} submit={submit}/>}
        <span title="Accuracy">{picks.length ? stats.accuracy+'%' : '—'}</span>
        <span title="Consecutive correct"><Icon name="flame"/>{stats.streak}</span>
        <span className="mh-xp"><Icon name="bolt" size={16}/>{stats.xp} XP</span>
      </div>
    </div>
    <div className="mh-progress" aria-label="Progress">{deck.map((item,i) =>
      <i key={i} className={i < picks.length ? picks[i] === item.answer ? 'right' : 'wrong' : i === index ? 'current' : ''}/>)}</div>
    {multiplayer && <>
      <Players room={run}/>
      <p className="mh-reading" role="status">{revealed ? 'Read the explanation, then tap Ready to continue.' : run.locked ? 'Answer locked. Waiting for the other players…' : 'Most correct wins. You have 30 seconds.'}</p>
    </>}
    <div className="mh-task">
      <div className="mh-kicker">{games[q.game].title} &nbsp;/&nbsp; {difficulty[q.level]}</div>
      <h2 aria-live="polite">{q.ask}</h2>
      {!revealed && <ReadingGuide question={q}/>}
    </div>
    {graphs ? <div className={'mh-predict'+(enlarged ? ' mh-zoom' : '')}>
      <div className="mh-row">
        <Legend game={q.game}/>
        <button className="mh-enlarge" onClick={() => setEnlarged(!enlarged)}>{enlarged ? 'Show grid' : 'Enlarge graphs'}</button>
      </div>
      {choices}
    </div> :
      <div className="mh-work">
        <div className="mh-panel"><Diagram key={String(revealed)} question={q} revealed={revealed}/></div>
        <div className="mh-side">
          {revealed && <div className="mh-answer" role="status">
            <div className={'mh-verdict '+(hit ? 'mh-good' : 'mh-bad')}>
              <Icon name={hit ? 'check' : 'close'}/>{hit ? 'Correct' : pick === null ? 'Time’s up' : 'Not quite'}
              {hit && !review && <strong>+{stats.reward} XP</strong>}
            </div>
            <h3 className={q.predict ? undefined : "mh-mobile-name"}>{letters[q.choices.indexOf(q.answer)]} · {q.name || q.answer}</h3>
          </div>}
          {(!q.predict || !revealed) && choices}
          {revealed && <div className="mh-learn mh-appear">
            {q.predict && <details><summary>
              {pick && !hit && <span className="mh-bad">You chose {letters[q.choices.indexOf(pick)]} · </span>}
              Compare the four graphs
            </summary><Legend game={q.game}/>{choices}</details>}
            <p>{simpleWhy(q)}</p>
            <details><summary>See the physiology</summary><p>{q.why}</p></details>
            {q.clinical && <p className="mh-clinical"><b>Clinical link</b> {q.clinical}</p>}
            <p className="mh-hint">{q.game === 'pv' ? 'Tap a measurement to highlight it on the loop.' : 'Tap the graph or a label for more detail.'}</p>
            <button className="mh-primary" disabled={!!ready} onClick={advance}>
              {multiplayer ? (ready ? 'Waiting for others' : 'Ready to continue') : review ? 'Back to results' : index+1 === deck.length ? 'See results' : 'Next question'}<Icon name="arrow"/>
            </button>
            {ready && run.host===run.me && <button className="mh-secondary" onClick={()=>socket.emit('haven:host','advance')}>Continue for everyone</button>}
          </div>}
        </div>
      </div>}
  </section>;
}

function Results({ run, stats, start, review, home }) {
  const { mode, picks, deck, record } = run;
  return <section className="mh-results mh-panel mh-appear">
    <div className="mh-medal"><Icon name="cup" size={42}/></div>
    <div className="mh-kicker">{titleOf(mode)} · {run.timed ? 'Timed' : 'Practice'}</div>
    <h1>{stats.accuracy === 100 ? 'Perfect run!' : stats.correct+' of '+deck.length+' correct'}</h1>
    {run.players && <>
      <h3>{run.players.filter(p=>p.score===run.players[0].score).map(p=>p.name).join(' & ')} · Top score</h3>
      <Players room={run}/>
    </>}
    <div className="mh-summary">
      <span><b>{stats.accuracy}%</b>Accuracy</span><span><b>{stats.best}</b>Best streak</span><span><b>+{stats.xp}</b>Haven XP</span>
    </div>
    {mode !== 'retry' && <p>{stats.xp > (record ?? 0) ? 'New personal best' : 'Personal best'} · {Math.max(record ?? 0, stats.xp)} XP</p>}
    <div className="mh-actions">
      {stats.misses.length > 0 && <button className="mh-primary" onClick={() => start('retry',stats.misses.map(i => deck[i]))}>Replay weak topics<Icon name="arrow"/></button>}
      {!run.players && mode !== 'retry' && <button className="mh-secondary" onClick={() => start(mode)}>Play again</button>}
      <button className="mh-secondary" onClick={home}>All minigames</button>
    </div>
    {stats.misses.length > 0 && <div className="mh-missed">
      <h3>Review missed questions</h3>
      {stats.misses.map(i => <button key={i} onClick={() => review(i)}>
        <span><b>{i+1} · {games[deck[i].game].title}{picks[i] === null && ' · Timed out'}</b>{deck[i].ask}</span><Icon name="arrow"/>
      </button>)}
    </div>}
  </section>;
}

function Haven() {
  const { study, theme } = useTheme();
  const [key] = useState(() => 'mv_haven_v1:'+(getCachedUser()?.id ?? 'guest-'+getGuestName()));
  const [profile, setProfile] = useState(() => read(key,{xp:0,best:0,records:{}}));
  const [light, setLight] = useState(() => read(key+':light',null));
  const isLight = light ?? (study || theme === 'light');
  const [timed, setTimed] = useState(false);
  const [solo, setRun] = useState(null);
  const network = useRooms();
  const { room } = network;
  const run = room?.deck ? room : solo;
  const [modal, setModal] = useState('');
  const [review, setReview] = useState(null);
  const root = useRef(null);
  const lock = useRef(false);
  const stats = run && score(run.deck,run.picks);
  const playing = run && !run.done;
  function top() { root.current.scrollTop = 0; }
  useEffect(() => {
    if (!room) { setModal(''); return; }
    top();
    if (room.phase === 'waiting') { setRun(null); setModal(''); }
    if (room.phase === 'feedback') {
      if (stats.reward) sfx.correct();
      else sfx.wrong();
    }
    if (room.phase === 'done') {
      setModal('');
      finish();
      network.leave();
    }
  },[room?.phase,room?.index]);
  function home() { if (room) network.leave(); setModal(''); setRun(null); setReview(null); top(); }
  function start(mode, retry) {
    const deck = makeDeck(mode, retry);
    lock.current = false;
    setModal('');
    setRun({ mode, timed, deck, picks:[], index:0, deadline:Date.now()+seconds*1000 });
    top();
    sfx.select();
  }
  function submit(option) {
    if (room) {
      if (!room.locked && option !== null && room.phase==='question') {
        socket.emit('haven:pick',{index:room.index,pick:room.deck[room.index].choices.indexOf(option)});
      }
      return;
    }
    if (lock.current || (modal && option !== null) || !playing) return;
    lock.current = true;
    const pick = timed && Date.now() >= run.deadline ? null : option;
    setRun({ ...run, picks:[...run.picks,pick] });
    if (pick === run.deck[run.index].answer) sfx.correct();
    else sfx.wrong();
    top();
  }
  function advance() {
    if (room) return socket.emit('haven:ready',room.index);
    top();
    if (review !== null) { setReview(null); return; }
    if (run.index+1 < run.deck.length) {
      lock.current = false;
      setRun({ ...run, index:run.index+1, deadline:Date.now()+seconds*1000 });
      sfx.next();
      return;
    }
    finish();
  }
  function finish() {
    const id = recordKey(run.mode,run.timed);
    const record = profile.records[id];
    const records = run.mode === 'retry' ? profile.records : { ...profile.records, [id]:Math.max(stats.xp,record || 0) };
    const updated = { xp:profile.xp+stats.xp, best:Math.max(profile.best,stats.best), records };
    setProfile(updated);
    save(key,updated);
    setRun({...run, done:true, record});
    sfx.complete();
  }
  function back() {
    if (room && !run) home();
    else if (!run) window.location.href = online;
    else if (review !== null) { setReview(null); top(); }
    else if (playing) setModal('exit');
    else home();
  }
  return <main ref={root} className={'mh'+(isLight ? ' mh-light' : '')}>
    <div className="mh-shell">
      <header className="mh-row mh-header">
        <div className="mh-brand">
          <button onClick={back} aria-label={!run && !room ? 'Back to Online' : 'Back'}><Icon name="back"/><span>{run || room ? 'Back' : 'Online'}</span></button>
          <span className="mh-logo"><Icon name="game" size={28}/></span><strong>Minigame Haven</strong>
        </div>
        <div className="mh-tools">
          {!run && <span className="mh-xp" title="Haven XP in this browser"><Icon name="bolt" size={16}/>{profile.xp} XP</span>}
          <SoundSwitch/>
          <IconButton icon={isLight ? 'moon':'sun'} label={isLight ? 'Use dark mode':'Use light mode'}
            onClick={() => { setLight(!isLight); save(key+':light',!isLight); }}/>
        </div>
      </header>
      {room?.phase==='done' ? null : room?.phase==='waiting' ? <WaitingRoom room={room} leave={home} error={network.error}/> :
        !run ? <Lobby {...{start, profile, timed, setTimed, network}} open={setModal}/> :
        run.done && review === null ? <Results {...{run,stats,start,home}} review={i => { setReview(i); top(); }}/> :
          <Round key={review ?? run.index} {...{run,stats,submit,advance}} index={review ?? run.index} review={review !== null} paused={!!modal}/>}
    </div>
    {modal === 'loops' && <Modal title="PV Loops" close={() => setModal('')}>
      <p>Pressure–volume loops · 5 questions · {timed ? seconds+' seconds each' : 'Untimed practice'}</p>
      <Legend game="pv"/>
      {['identify','predict'].map(mode => {
        const pb = profile.records[recordKey(mode,timed)];
        return <button className="mh-mode" key={mode} onClick={() => start(mode)}>
          <span><b>{titleOf(mode)}</b>{mode === 'identify' ? 'Compare the two loops. Choose the cause of the change.' : 'Read the case. Pick the graph that shows the expected change.'}
          {pb != null && <em>Best {pb} XP</em>}</span><Icon name="arrow"/>
        </button>;
      })}
    </Modal>}
    {modal === 'help' && <Modal title="How to play" close={() => setModal('')}><Guide/></Modal>}
    {playing && modal === 'exit' && <Modal title="Leave this run?" close={() => setModal('')}>
      <p>Only completed runs earn Haven XP and personal bests.{run.timed && run.picks.length === run.index && ' The timer keeps running.'}</p>
      <div className="mh-actions"><button className="mh-primary" onClick={() => setModal('')}>Keep playing</button>
        <button className="mh-secondary" onClick={home}>Leave run</button></div>
    </Modal>}
  </main>;
}

export default function MinigameHaven() {
  const { settings } = useGameSettings();
  if (!isModeEnabled(settings.game_modes_config,'minigame_haven')) {
    return <main className="mh"><div className="mh-results mh-panel">Minigame Haven is closed. <a href={online}>Return to Online</a></div></main>;
  }
  return <StudyTracked mode="minigame_haven"><Haven/></StudyTracked>;
}
