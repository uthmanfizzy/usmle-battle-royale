// Definitions are general teaching notes. Do not infer that a finding is
// present (the patient may deny it), or use a distractor as an explanation.
const definitions = {
  'blood pressure': 'Arterial pressure depends on cardiac output and systemic vascular resistance. Compare blood pressure with pulse and signs of tissue perfusion.',
  'stroke volume': 'Subtract the volume left after contraction from the volume present after filling. More filling or stronger contraction can increase the volume ejected.',
  'ejection fraction': 'This is stroke volume divided by end-diastolic volume. It measures the fraction ejected with each beat and can remain normal despite impaired filling.',
  'oxygen saturation': 'This measures the fraction of hemoglobin binding sites carrying oxygen. It does not tell you how much hemoglobin is present.',
  'chest pain': 'Pressure with exertion raises concern for ischemia. Pain linked to breathing or position suggests different mechanisms, so the pattern matters.',
  'syncope': 'A brief loss of consciousness with rapid recovery suggests transient loss of brain perfusion. Timing with exertion, standing or palpitations helps narrow the cause.',
  'palpitations': 'Awareness of the heartbeat can accompany a fast or irregular rhythm. Look at the pulse and ECG during symptoms.',
  'night sweats': 'Drenching sweats together with fever or weight loss can suggest a chronic infection or a lymphoid malignancy.',
  'weight loss': 'Unintentional weight loss can reflect low intake, impaired absorption or increased energy use. Appetite and the time course help separate these.',
  'dysuria': 'Burning with urination suggests inflammation of the urethra or bladder. Frequency, discharge and urinalysis help distinguish causes.',
  'creatinine': 'Creatinine is cleared mainly by filtration. A rise from baseline can indicate falling GFR, but muscle mass and tubular secretion also affect it.',
  'glomerular filtration rate': 'GFR measures the volume of fluid filtered into the nephrons per minute. Changes in glomerular pressure or filtration surface area change GFR.',
  'hemoglobin': 'Hemoglobin carries most of the oxygen in blood. A low concentration reduces oxygen content even when saturation is normal.',
  'platelet count': 'Platelets form the initial plug at a vascular injury. A normal count does not rule out abnormal platelet function.',
  'bilirubin': 'Heme breakdown produces unconjugated bilirubin. The liver conjugates it for excretion in bile, so the fraction elevated helps localize the problem.',
  'albumin': 'Albumin helps keep fluid in blood vessels. Reduced liver synthesis or urinary protein loss can lower albumin and promote edema.',
  'troponin': 'Cardiac troponin is released when heart muscle is injured. A rise or fall suggests acute injury, but diagnosing infarction also requires evidence of ischemia.',
  'hemoglobin a1c': 'Glycation of hemoglobin reflects average glucose exposure over roughly two to three months. Altered red cell survival can distort the result.',
  'tremor': 'A resting tremor suggests a different pathway from a tremor that appears with movement. Check for rigidity, slowness and incoordination.',
  'aphasia': 'Impaired language suggests involvement of the dominant cerebral hemisphere. Compare fluency, comprehension and repetition to localize the lesion.',
  'paresthesias': 'Tingling reflects abnormal sensory signaling. Its distribution can distinguish a single nerve, a spinal root and a more widespread neuropathy.',
  'morning stiffness': 'Prolonged stiffness that improves with movement favors inflammatory arthritis. Brief stiffness after rest is more typical of mechanical disease.',
  'cardiac output': 'The volume pumped per minute equals heart rate times stroke volume. The Fick method instead uses oxygen consumption and the arterial–venous oxygen content difference.',
  'diastolic pressure': 'This is the arterial pressure between beats. It is needed to estimate mean arterial pressure from cuff readings.',
  'mean arterial pressure': 'This is the average arterial pressure over one heartbeat. At a normal heart rate it is roughly diastolic pressure plus one third of pulse pressure.',
  'hypotension': 'Low blood pressure can reflect low cardiac output, reduced vascular resistance, or both. Look at perfusion, pulse and volume status.',
  'hypertension': 'Persistently high arterial pressure increases left ventricular afterload. Over time the ventricular wall can thicken.',
  'tachycardia': 'A faster heart rate can compensate for a fall in stroke volume. Very rapid rates can also reduce ventricular filling time.',
  'bradycardia': 'A slow heart rate can reduce cardiac output. Check the rhythm, medications and whether the patient has signs of poor perfusion.',
  'orthopnea': 'Breathlessness when lying flat can reflect pulmonary congestion as blood returns from the legs to the chest.',
  'jugular venous distention': 'Distended neck veins suggest elevated right atrial pressure. Look for other signs of impaired right heart filling or emptying.',
  'dyspnea': 'Breathlessness can arise from impaired gas exchange or increased work of breathing. Compare the lung exam with signs of cardiac congestion.',
  'hemoptysis': 'Coughing up blood points to bleeding in the airways or lungs. The timing, infection symptoms and clot risk help narrow the cause.',
  'pleuritic chest pain': 'Pain that worsens with inspiration suggests irritation of the pleura or nearby structures. Look for sudden onset, fever or a friction rub.',
  'wheezing': 'Air moving through narrowed airways creates a musical sound, often louder during expiration.',
  'stridor': 'A harsh sound, usually on inspiration, suggests upper airway narrowing rather than small airway obstruction.',
  'hypoxemia': 'Low arterial oxygen can result from ventilation–perfusion mismatch, a shunt, hypoventilation, diffusion impairment or low inspired oxygen.',
  'cyanosis': 'A blue color can appear when deoxygenated hemoglobin accumulates. Involvement of the tongue or oral mucosa suggests central cyanosis.',
  'clubbed fingers': 'Bulbous fingertips can accompany chronic lung disease or cyanotic heart disease. Simple asthma is an unusual cause.',
  'edema': 'Fluid accumulates in tissue when capillary pressure rises, plasma oncotic pressure falls, vessels leak or lymph drainage is impaired.',
  'proteinuria': 'Protein in urine can reflect a leaky glomerular filter. Heavy albumin loss can lower plasma oncotic pressure and cause edema.',
  'hematuria': 'Blood in urine can arise anywhere along the urinary tract. Dysmorphic red cells or red cell casts favor a glomerular source.',
  'red blood cell casts': 'Red cells trapped in a tubular protein matrix strongly suggest bleeding from inflamed glomeruli.',
  'oliguria': 'Low urine output can reflect reduced kidney perfusion, intrinsic kidney injury or obstruction.',
  'polyuria': 'Large urine volumes can result from osmotic diuresis or impaired water conservation. Urine concentration helps distinguish them.',
  'polydipsia': 'Excessive thirst can be a response to water loss. Look for polyuria and check glucose and serum sodium.',
  'hypokalemia': 'Low potassium can cause weakness and prominent U waves. Look for GI losses, renal losses or a shift of potassium into cells.',
  'hyperkalemia': 'High potassium can alter cardiac conduction. Look for impaired renal excretion, medication effects or potassium shifting out of cells.',
  'hyponatremia': 'A low sodium concentration often indicates excess water relative to sodium. Serum and urine osmolality help clarify the mechanism.',
  'hypercalcemia': 'High calcium can cause constipation, polyuria and confusion. PTH helps separate parathyroid-mediated causes from other causes.',
  'metabolic acidosis': 'A primary fall in bicarbonate stimulates ventilation to lower carbon dioxide. The anion gap helps identify the cause.',
  'metabolic alkalosis': 'A primary rise in bicarbonate may follow acid loss from vomiting or renal hydrogen loss. Urine chloride helps distinguish causes.',
  'anion gap': 'Subtract chloride and bicarbonate from sodium. A high gap suggests unmeasured anions, such as lactate or ketoacids.',
  'jaundice': 'Yellow skin or sclerae reflect bilirubin accumulation. The conjugated fraction helps distinguish impaired excretion from excess production.',
  'ascites': 'Fluid in the peritoneal cavity can result from portal hypertension. Compare serum and ascitic albumin to assess this mechanism.',
  'dysphagia': 'Difficulty swallowing solids first suggests mechanical narrowing. Difficulty with solids and liquids from onset suggests a motility problem.',
  'melena': 'Black, tarry stool reflects digested blood and usually suggests an upper GI bleed.',
  'steatorrhea': 'Bulky, greasy stools suggest impaired fat digestion or absorption. Consider pancreatic enzymes, bile delivery and intestinal mucosa.',
  'petechiae': 'Tiny nonblanching spots indicate bleeding into the skin. Think about platelet number, platelet function and vessel injury.',
  'schistocytes': 'Fragmented red cells indicate mechanical injury. With low platelets, consider a thrombotic microangiopathy.',
  'thrombocytopenia': 'Low platelets impair primary hemostasis and can cause mucosal bleeding or petechiae.',
  'anemia': 'Reduced hemoglobin lowers oxygen-carrying capacity even when oxygen saturation is normal. MCV and reticulocytes help identify the cause.',
  'eosinophilia': 'An increased eosinophil count can accompany allergic disease, medication reactions and tissue-invasive parasites.',
  'splenomegaly': 'An enlarged spleen can reflect venous congestion, immune activation or blood cell disorders. Sequestration can lower circulating cell counts.',
  'lymphadenopathy': 'Enlarged lymph nodes can reflect immune activation or malignancy. Distribution, tenderness and duration help narrow the cause.',
  'fever': 'Inflammatory mediators raise the hypothalamic temperature set point through prostaglandin E2. Infection is one of several possible triggers.',
  'nuchal rigidity': 'Resistance to passive neck flexion suggests irritation of the meninges. Look for fever or a sudden severe headache.',
  'ataxia': 'Poor coordination may arise from cerebellar dysfunction or impaired proprioception. Worsening with eye closure favors sensory loss.',
  'hyperreflexia': 'Exaggerated reflexes can reflect loss of descending inhibition. Look for spasticity or an extensor plantar response.',
  'ptosis': 'Drooping of an eyelid can result from oculomotor, sympathetic or neuromuscular junction dysfunction. Pupils and fatigability help localize it.',
  'diplopia': 'Double vision that resolves when either eye is covered suggests ocular misalignment. Check extraocular movements.',
  'amenorrhea': 'Absent periods can reflect pregnancy or disruption of the hypothalamic–pituitary–ovarian axis. Pregnancy testing usually comes first.',
  'hirsutism': 'Coarse hair in an androgen-dependent pattern suggests excess androgen action. Rapid progression raises concern for an androgen-secreting lesion.',
  'exophthalmos': 'Protruding eyes in Graves disease reflect inflammation and expansion of tissue behind the eyes.',
  'urticaria': 'Itchy transient wheals result from mediator release by mast cells, increasing vascular permeability in the skin.',
};

for (const [alias, term] of Object.entries({
  'shortness of breath': 'dyspnea', 'difficulty breathing': 'dyspnea', 'coughing up blood': 'hemoptysis',
  'distended neck veins': 'jugular venous distention', 'low blood pressure': 'hypotension',
  'high blood pressure': 'hypertension', 'neck stiffness': 'nuchal rigidity', 'double vision': 'diplopia',
  'blood in the urine': 'hematuria', 'burning with urination': 'dysuria', 'difficulty swallowing': 'dysphagia',
  'scleral icterus': 'jaundice', 'black tarry stools': 'melena', 'peripheral edema': 'edema',
  'pitting edema': 'edema', 'unintentional weight loss': 'weight loss', 'serum creatinine': 'creatinine',
  'serum albumin': 'albumin', 'red cell casts': 'red blood cell casts', 'hba1c': 'hemoglobin a1c',
})) definitions[alias] = definitions[term];

const generic = new Set(`a abdominal about acute additional admission after ago all also an and any are as associated at be
because been before best between blood body but by can cases cause cell cells changes chronic
clinical comes common commonly complaints concentration condition could daily day days decrease
decreased department develop develops diagnosed diagnosis diagnostic disease do doctor drug due
during each emergency episode examination factor factors failure family female findings first
following for found from further given had has have having he her here high his history hospital
hours identified if important in include including increase increased infection into is it known
laboratory large last lead left less level levels likely low made male may medical medication
medications mild minutes moderate month months more most must new next no normal not occurs of
office old on only onset or other over oxygen pain past patient patients performed physical
physician present presents pressure progressively rate recently reports results revealed reveals
right risk room seen serum several severe she should show shows signs similar since single small
studies study such symptoms takes taking test tests than that the their there these they this those
to treated treatment typically usually value values volume was week weeks were when where which who
why will with without woman would year years you`.split(/\s+/));
const wordPattern = /[\p{L}][\p{L}\p{N}-]*/gu;
const medical = /(?:emia|uria|osis|itis|pathy|pnea|algia|plegia|penia|megaly|ectomy|oma|iasis|philia|trophy|plasia|kinase|olol|pril|mycin|cillin|azole|statin|sartan|dipine|parin|caine| syndrome)$/i;
const split = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter('en', { granularity: 'sentence' }) : null;

function terms(text) {
  return [...text.matchAll(wordPattern)].map(m => ({ word: m[0].toLowerCase(), start: m.index, end: m.index + m[0].length }));
}

export function clueIndex(q) {
  const bank = new Map();
  const correct = q.choices.find(c => c.letter === q.correct);
  const sources = (correct?.explanation || []).filter(b => b.text && b.type !== 'images').map(b => b.text);
  if (q.hint) sources.push(q.hint);
  for (const raw of sources) {
    const clean = raw.replace(/\*\*/g, '');
    const lines = split ? Array.from(split.segment(clean), part => part.segment) : clean.split(/(?<=[.!?])\s+(?=[A-Z])/);
    for (const line of lines) {
      const note = line.trim();
      if (note.length < 30 || note.length > 360 || /\||^which |^what /i.test(note)) continue;
      const words = terms(note);
      for (let i = 0; i < words.length; i++) {
        for (let j = i; j < Math.min(i + 5, words.length); j++) {
          const term = note.slice(words[i].start, words[j].end).toLowerCase();
          if (!/^[\p{L}\p{N} -]+$/u.test(term)) break;
          if (bank.has(term) || term.length > 60 || /\b(?:is|are|he|she|a|an|but|and|or|with|was|has|had|have|without|no|not|to|can|often|by)\b/.test(term)) continue;
          if (!Object.hasOwn(definitions, term)) {
            if (words[i].word.length < 3 || words[j].word.length < 3) continue;
            if (generic.has(words[i].word) || generic.has(words[j].word)) continue;
            if (i === j && !(term.length >= 6 && medical.test(term))) continue;
            if (i !== j && (term.length < 8 || !/^[\p{L}-]+(?: [\p{L}-]+)*$/u.test(term))) continue;
          }
          bank.set(term, { note, source: raw === q.hint ? 'Question hint' : 'Correct answer explanation' });
        }
      }
    }
  }
  return bank;
}

// Work inside one rendered line or table cell at a time. Never join words
// across columns or make overlapping controls for a compound finding.
export function findClues(text, bank) {
  const words = terms(text);
  const found = [];
  for (let i = 0; i < words.length; i++) {
    for (let j = Math.min(i + 4, words.length - 1); j >= i; j--) {
      const start = words[i].start, end = words[j].end;
      const label = text.slice(start, end);
      const key = label.toLowerCase();
      const entry = bank.get(key) || (Object.hasOwn(definitions, key) && { note: definitions[key], source: 'Clinical context' });
      if (!entry || text.trim() === entry.note) continue;
      found.push({ ...entry, start, end, label });
      i = j;
      break;
    }
  }
  return found;
}
