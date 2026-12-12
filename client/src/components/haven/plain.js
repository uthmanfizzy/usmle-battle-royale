// Show the short explanation first. Keep the detailed mechanism one click away.
const summaries = {
  pv: {
    as:'The exit valve is narrow. The heart pushes harder, so the loop gets taller. More blood stays behind, so the loop gets narrower.',
    ar:'Blood leaks back from the aorta after each beat. The heart fills with extra blood. The wide loop counts even the blood that comes back.',
    ms:'The inlet valve is narrow. Less blood gets into the left ventricle, so there is less to pump out.',
    mr:'Some blood goes backwards into the left atrium when the heart squeezes. The loop looks wide, but only part of that blood reaches the body.',
    hfref:'The heart squeezes weakly. A lot of blood stays behind, so the next beat starts with an already full ventricle.',
    hfpef:'The ventricle is stiff. Even a small amount of blood raises its pressure. It can still pump out a normal share of that small amount.',
    preload_up:'More blood fills the heart before it squeezes. The muscle stretches more and pushes out more blood.',
    preload_down:'Less blood returns to the heart. With less to pump out, the loop gets narrower.',
    afterload_up:'It is harder to push blood out. Pressure rises, and more blood stays inside after the beat.',
    afterload_down:'It is easier to push blood out. The heart empties more at a lower pressure.',
    contractility_up:'The heart starts with the same amount of blood but squeezes harder. Less blood is left at the end.',
    contractility_down:'The heart starts with the same amount of blood but squeezes less strongly. More blood is left at the end.',
  },
  cell: {
    ia:'Less sodium enters, so the line rises more slowly. Less potassium leaves, so it takes longer to fall.',
    ib:'The signal ends sooner. The falling part of the line moves left because less sodium keeps entering the cell.',
    ic:'Sodium enters more slowly. The first rise is less steep, but the signal ends at about the same time.',
    iii:'Potassium normally leaves to bring the voltage back down. Blocking its exit makes the signal last longer.',
    ca:'Less calcium enters the cell. The flat part of the signal drops lower, and the muscle squeezes less strongly.',
    ito:'Potassium normally leaves briefly just after the peak. Block that exit and the little dip almost disappears.',
    highK:'Extra potassium outside the cell raises its starting voltage. Fewer sodium channels are ready, so the next rise is slower.',
    lowCa:'Low blood calcium makes the flat part last longer. The cell takes longer to reset.',
    highCa:'High blood calcium shortens the flat part. The cell resets sooner.',
  },
  jvp: {
    normal:'The right atrium squeezes, fills up and empties in order. The usual peaks and dips are all there.',
    af:'The upper chambers quiver instead of squeezing together. Without a proper squeeze, the a wave disappears.',
    tr:'Blood leaks backwards into the right atrium during a squeeze. The c and v waves merge into one big peak.',
    constriction:'A stiff sac surrounds the heart. Blood rushes in at first, then filling suddenly stops. That first rush creates a deep y dip.',
    tamponade:'Fluid around the heart squeezes it from outside. Blood cannot rush in normally, so the y dip nearly disappears.',
    ts:'The valve into the right ventricle is narrow. The atrium pushes harder every beat, making tall a waves.',
    block:'The upper and lower chambers beat independently. Sometimes the atrium squeezes against a closed valve. That makes a sudden tall peak.',
  },
  flow: {
    strong:'The heart pumps harder. More blood flows each minute and less pressure builds up behind the heart.',
    weak:'The heart pumps less. Blood backs up, so pressure rises in the right atrium.',
    full:'More blood is pushed towards the heart. The return curve shifts right. Both flow and pressure in the right atrium rise.',
    empty:'Less blood is pushed towards the heart. The return curve shifts left. Both flow and pressure in the right atrium fall.',
    high:'Narrower vessels make it harder for blood to flow. The two lines meet lower down.',
    low:'Wider vessels or a shortcut through the circulation let blood flow more easily. The lines meet higher up.',
    exercise:'The heart pumps harder and more blood returns to it. Working muscles get more blood each minute.',
  },
  node: {
    sympathetic:'The line climbs faster between beats. The cell reaches the voltage that starts the next beat sooner, so the heart speeds up.',
    vagal:'The line starts lower and climbs more slowly. The next beat takes longer to start, so the heart slows down.',
    higher:'The cell has to climb further to start the next beat. This takes longer, so the heart slows down.',
    lower:'The cell has less distance to climb to start a beat. It gets there sooner, so the heart speeds up.',
  },
};

export function simpleWhy(q) {
  if (q.game==='node' && q.figure==='normal') {
    if (q.channel==='T-type') return 'Just before the next beat, T-type channels briefly let calcium in. This helps the cell reach the voltage that starts the beat.';
    if (q.focus[0]===0) return q.level===2 ? 'Verapamil slows calcium entry, so the rising line becomes less steep.' : 'Calcium enters through L-type channels. It brings positive charge in, so the line shoots up.';
    if (q.focus[0]===3) return 'Potassium carries positive charge out. The voltage falls and the cell resets.';
    return 'Between beats, HCN channels let in more positive charge than leaves. The voltage slowly rises towards the next beat.';
  }
  return summaries[q.game][q.figure] || q.why;
}
