// Game-only wording. Never clip stems, discard negations, or import an option
// from another patient. Original option indices are retained through review.
import short from '../../server/systemsprint/bank/hy-short/index.js';
// edits.json is keyed by the stable paper and one-based row after PU-s1-.
// q replaces the stem, a shortens only the answer, o rewrites the whole
// answer-first list in source order. Never use shuffled positions here.
import edits from './edits.json' with { type: 'json' };

const words = text => text.trim().split(/\s+/).length;
const key = text => text.toLowerCase().trim();
const compact = text => text
  .replace(/\b(\d+)[ -]year[ -]old\b/gi, '$1yo')
  .replace(/\b(\d+)[ -]month[ -]old\b/gi, '$1mo-old')
  .replace(/\b(\d+) (years|months|weeks|hours|minutes|seconds)\b/gi, (_,n,u) =>
    n + ' ' + ({ years:'yr', months:'mo', weeks:'wk', hours:'h', minutes:'min', seconds:'s' })[u.toLowerCase()])
  .replace(/\b(\d+) (?:times a day|times daily)\b/gi, '$1×/day')
  .replace(/\b[Ee]very (\d+) h\b/g, 'q$1h')
  .replace(/\b[Bb]lood pressure\b/g,'BP')
  .replace(/\b[Hh]eart rate\b/g,'HR')
  .replace(/\b[Rr]espiratory rate\b/g,'RR')
  .replace(/\b[Ii]ntravenous(?:ly)?\b/g,'IV')
  .replace(/\b[Vv]olume of distribution\b/g,'Vd')
  .replace(/\b[Cc]erebrospinal fluid\b/g,'CSF')
  .replace(/\b[Rr]ed blood cells\b/g,'RBCs')
  .replace(/\b[Ww]hite blood cells\b/g,'WBCs')
  .replace(/\b[Gg]lomerular filtration rate\b/g,'GFR')
  .replace(/\b[Mm]yocardial infarction\b/g,'MI')
  .replace(/\b[Ss]hortness of breath\b/g,'dyspnea')
  .replace(/\b[Ee]lectrocardiogram\b/g,'ECG')
  .replace(/\b[Aa]s a result of\b/g,'due to')
  .replace(/\b[Ii]n order to\b/g,'to')
  .replace(/\b[Dd]ue to the fact that\b/g,'because')
  .replace(/(?<=\d) → (?=\d)/g,'→');

// Common medical shorthand. Apply to all choices as a set and keep it
// only when it narrows the difference in lengths without merging labels.
const abbreviate = text => text
  .replace(/\b(?:increased|elevated|high|raised) (?!(?:risk|dose|grade|flow|in|on|at|by|and|or|with|to|from|after|for|if|the|when|during|as|of|than)\b)/gi,'↑')
  .replace(/\b(?:decreased|lowered|reduced|low) (?!(?:risk|dose|grade|flow|in|on|at|by|and|or|with|to|from|after|for|if|the|when|during|as|of|than)\b)/gi,'↓')
  .replace(/^Antibodies (?:against|to) /i,'Anti-')
  .replace(/^Autoantibodies (?:against|to) /i,'Auto-Ab to ')
  .replace(/\b[Bb]ecause of\b/g,'due to')
  .replace(/\b[Ee]scherichia coli\b/g,'E. coli')
  .replace(/\b[Ss]quamous cell carcinoma\b/g,'SCC')
  .replace(/\b[Nn]onsteroidal anti-inflammatory drugs\b/g,'NSAIDs')
  .replace(/\b[Aa]vascular necrosis\b/g,'AVN')
  .replace(/\b[Aa]cute respiratory distress syndrome\b/g,'ARDS')
  .replace(/\b[Aa]trial fibrillation\b/g,'AFib')
  .replace(/\b[Cc]hronic obstructive pulmonary disease\b/g,'COPD')
  .replace(/\b[Dd]eep (?:vein|venous) thrombosis\b/g,'DVT')
  .replace(/\b[Vv]entricular septal defect\b/g,'VSD')
  .replace(/\b[Ss]ystemic lupus erythematosus\b/g,'SLE')
  .replace(/\b[Rr]heumatoid arthritis\b/g,'RA')
  .replace(/\b[Gg]rowth hormone\b/g,'GH')
  .replace(/\b[Dd]ehydroepiandrosterone\b/g,'DHEA')
  .replace(/\b[Pp]hospholipase C\b/g,'PLC')
  .replace(/\b[Pp]hospholipase A2\b/g,'PLA2')
  .replace(/\b[Bb]ranched[- ]chain amino acids\b/g,'BCAAs')
  .replace(/\b[Gg]lucose-6-phosphatase\b/g,'G6Pase')
  .replace(/\b[Pp]roximal convoluted tubule\b/g,'PCT')
  .replace(/\b[Dd]istal convoluted tubule\b/g,'DCT')
  .replace(/\b[Gg]astroesophageal reflux disease\b/g,'GERD')
  .replace(/\b[Tt]ricyclic antidepressants\b/g,'TCAs')
  .replace(/\b[Cc]entral nervous system\b/g,'CNS')
  .replace(/\b[Rr]eactive oxygen species\b/g,'ROS')
  .replace(/\b[Bb]lood[- ]brain barrier\b/g,'BBB')
  .replace(/\b[Aa]cetylcholine\b/g,'ACh')
  .replace(/\b[Pp]roton pump inhibitor\b/g,'PPI')
  .replace(/\b[Tt]umor necrosis factor\b/g,'TNF')
  .replace(/\b[Aa]ll-trans retinoic acid\b/g,'ATRA')
  .replace(/\b[Gg]alactose-1-phosphate uridyltransferase\b/g,'GALT')
  .replace(/\b[Gg]lucose-6-phosphate dehydrogenase\b/g,'G6PD')
  .replace(/\b[Cc]ytomegalovirus\b/g,'CMV')
  .replace(/\b[Ee]pstein[-– ]Barr virus\b/g,'EBV')
  .replace(/\b[Hh]uman papillomavirus\b/g,'HPV')
  .replace(/\b[Hh]ydrochlorothiazide\b/g,'HCTZ')
  .replace(/\b[Mm]atrix metalloproteinases\b/g,'MMPs')
  .replace(/\b[Gg]lycosaminoglycans\b/g,'GAGs')
  .replace(/\b[Ll]angerhans cell histiocytosis\b/g,'LCH')
  .replace(/\b[Ii]mmunoglobulin ([AGEMD])\b/g,'Ig$1')
  .replace(/\b[Ii]nterleukin[- ](\d+)/g,'IL-$1')
  .replace(/\b([A-Z])[a-z]+ (?=aureus|pyogenes|pneumoniae|pylori|coli|meningitidis|gonorrhoeae|aeruginosa|tuberculosis|jejuni|jirovecii|trachomatis|albicans)\b/g,'$1. ')
  .replace(/\b[Aa]cute kidney injury\b/g,'AKI')
  .replace(/\b[Cc]hronic kidney disease\b/g,'CKD')
  .replace(/\b[Dd]isseminated intravascular coagulation\b/g,'DIC')
  .replace(/\b[Pp]ulmonary embolism\b/g,'PE')
  .replace(/\b[Cc]omputed tomography\b/g,'CT')
  .replace(/\b[Mm]agnetic resonance imaging\b/g,'MRI')
  .replace(/\b[Aa]denosine triphosphate\b/g,'ATP')
  .replace(/\b[Ee]ndoplasmic reticulum\b/g,'ER')
  .replace(/\b[Ll]eft ventricular\b/g,'LV')
  .replace(/\b[Rr]ight ventricular\b/g,'RV')
  .replace(/\b[Ss]uperior vena cava\b/g,'SVC')
  .replace(/\b[Ii]nferior vena cava\b/g,'IVC')
  .replace(/\b[Pp]arathyroid hormone\b/g,'PTH')
  .replace(/\b[Aa]ntidiuretic hormone\b/g,'ADH')
  .replace(/\b[Tt]hyroid[- ]stimulating hormone\b/g,'TSH')
  .replace(/\b[Aa]drenocorticotropic hormone\b/g,'ACTH');

function balanced(labels) {
  const simple = labels.map(compact);
  const brief = simple.map(abbreviate);
  const variants = [labels, simple, brief];
  // Prefer equivalent terms close to the group's median width. Do not
  // abbreviate a short distractor just because a long option needs it.
  const widths = simple.map(s=>s.length).sort((a,b)=>a-b);
  const target = widths[Math.floor(widths.length/2)];
  variants.push(simple.map((s,i) => Math.abs(brief[i].length-target)<Math.abs(s.length-target) ? brief[i] : s));
  const cost = list => {
    const lengths = list.map(x=>x.length);
    return Math.max(...lengths)-Math.min(...lengths) + 0.1*lengths.reduce((a,b)=>a+b,0);
  };
  return variants.filter(v=>new Set(v.map(key)).size===v.length).sort((a,b)=>cost(a)-cost(b))[0];
}

function stem(q) {
  const edited = short.get(q.id)?.q;
  const text = edited && words(edited)<words(q.question) ? edited : q.question;
  return compact(text)
    .replace(/\bWhich (?:one )?of the following (?!is|are|would|can|does|will|has|best|most)/g,'Which ')
    .replace(/\b(?:What is the |Which is the |Which )(?:most likely )?diagnosis(?: fits(?: best)?| is most likely)?\?$/i,'Diagnosis?')
    .replace(/\bWhat is the (?:most likely )?(cause|mechanism|best response|next step|best next step)\?$/i, (_,s)=>s[0].toUpperCase()+s.slice(1)+'?')
    .replace(/\bpresents with\b/g,'has')
    .replace(/\bOn physical examination, /g,'Exam: ')
    .replace(/\bPhysical examination (?:shows|reveals) /g,'Exam: ')
    .replace(/\bLaboratory (?:testing|studies|tests|results) (?:show|shows|reveal|reveals) /g,'Labs: ')
    .replace(/\bA patient (?:comes to the (?:clinic|office)|is brought to the (?:hospital|emergency department)) (?:with|because of) /g,'A patient has ');
}

// Co-occurrence in other Step 1 option sets is evidence of a plausible
// differential. Use it to rank the alternatives already vetted for this item.
export function adapt(rows) {
  const peers = new Map();
  if (rows.some(q=>q.wrong.length<2))
    throw new Error('Each Step 1 recall needs at least two distractors');
  for (const q of rows) {
    const labels = [q.answer,...q.wrong].map(key);
    for (const x of labels) {
      if (!peers.has(x)) peers.set(x,new Map());
      const counts = peers.get(x);
      for (const y of labels) if (x!==y) counts.set(y,(counts.get(y)||0)+1);
    }
  }
  for (const q of rows) {
    const edit = edits[q.id.replace(/^PU-s1-/, '')];
    const question = edit?.q || stem(q);
    const labels = [q.answer,...q.wrong];
    const originals = q.review || labels;
    const options = edit?.o || balanced(edit?.a ? [edit.a, ...q.wrong] : labels);
    if (options.some(s=>!s.trim()) || options.length!==labels.length || new Set(options.map(key)).size!==labels.length)
      throw new Error('Check sprint labels: '+q.id);
    const answer = options[0];
    const terms = new Set(key(answer).match(/[a-z]{4,}/g));
    const rationale = key(q.explanation);
    function score(i) {
      const alt = key(options[i]);
      const shared = (alt.match(/[a-z]{4,}/g)||[]).some(t=>terms.has(t));
      const discussed = alt.length>=4 && rationale.includes(alt);
      const count = peers.get(key(q.answer)).get(key(labels[i]));
      const length = Math.abs(Math.log(answer.length/alt.length));
      return Math.min(3,Math.log2(count)) + Number(shared) + 2*Number(discussed) - length;
    }
    const scores = options.map((_,i)=>i===0 ? 0 : score(i));
    const ranked = q.wrong.map((_,i)=>i+1).sort((i,j)=>scores[j]-scores[i]);
    const cost = indices => words(question)+words(answer)+indices.reduce((n,i)=>n+words(options[i]),0);
    // Prefer four choices; use three if the extra reading crowds out reasoning.
    const longest = ranked.reduce((a,b)=>options[a].length>options[b].length?a:b);
    let use = ranked.slice(0,3);
    if (!use.includes(longest) && answer.length>Math.max(...use.map(i=>options[i].length))) use[2]=longest;
    const weak = scores[use[2]] + 1.5 < scores[use[1]] && options[use[2]].length < answer.length/2;
    if (cost(use)>48 || weak) {
      const pairs = ranked.flatMap((i,n)=>ranked.slice(n+1).map(j=>[i,j]));
      const value = pair => scores[pair[0]]+scores[pair[1]]
        - Math.max(0,cost(pair)-48)*0.6 - Math.max(0,cost(pair)-60)*100
        - Math.max(0,answer.length-Math.max(...pair.map(i=>options[i].length)))*0.5;
      use = pairs.sort((a,b)=>value(b)-value(a))[0];
    }
    const indices = [0,...use];
    if (words(question)>40 || cost(use)>60) throw new Error('Write a shorter game version for '+q.id);
    q.question = question;
    q.answer = answer;
    q.wrong = use.map(i=>options[i]);
    q.review = indices.some(i=>options[i]!==originals[i]) ? indices.map(i=>originals[i]) : undefined;
  }
}
