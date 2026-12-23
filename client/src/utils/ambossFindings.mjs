// These are interpretation rules for submitted questions. A single
// spirometry value cannot establish restriction or diagnose a particular ILD.
const ratio = /\b(?:FEV[ _-]?[1₁]|forced expiratory volume in (?:one|1) second)\s*(?:\/|:|[- ]to[- ])\s*(?:FVC|forced vital capacity)\b(?: ratio)?/gi;
const low = /\b(?:low|reduced|decreased|depressed|below (?:the )?(?:lower limit|normal))\b/i;
const preserved = /\b(?:preserved|normal|elevated|increased|high)\b/i;
const restriction = /\b(?:restrictive|restriction|interstitial lung disease|pulmonary fibrosis|fibrotic lung disease|idiopathic pulmonary fibrosis|IPF|asbestosis|silicosis)\b/i;
const obstruction = /\b(?:obstructive (?:lung|airway|pulmonary)|COPD|emphysema|asthma|bronchiectasis)\b/i;

function ratioNote(stem, restrictive, obstructive) {
  const match = stem.matchAll(ratio).next().value;
  if (match) {
    const before = stem.slice(0, match.index).match(/(?:low|reduced|decreased|preserved|normal|elevated|high|increased)\s+$/i)?.[0] || '';
    const after = stem.slice(match.index + match[0].length).replace(/^[\s:|=]*(?:(?:is|of|was)\s+)?/i, '');
    const value = /^(0?\.\d+|\d+(?:\.\d+)?)\s*(%)?/.exec(after);
    const descriptor = before || after.split(/[.,;\n|]/)[0].split(/\s+/).slice(0, 2).join(' ');
    const fraction = value && !/^[\d.]+\s*%\s*(?:of )?predicted/i.test(after)
      ? Number(value[1]) / (value[2] || Number(value[1]) > 1 ? 100 : 1) : NaN;
    if (low.test(descriptor) || (fraction > 0 && fraction < 0.65)) {
      return 'A low FEV₁/FVC favors airflow obstruction. FEV₁ falls more than FVC. Check the age-adjusted lower limit.';
    }
    if (preserved.test(descriptor) || (fraction >= 0.80 && fraction <= 1)) {
      return 'A preserved ratio with low FVC suggests restriction. Low total lung capacity confirms it.';
    }
  }
  if (restrictive && !obstructive) return 'In restriction, FEV₁ and FVC fall together, preserving the ratio. Confirm with low total lung capacity.';
  if (obstructive && !restrictive) return 'Obstruction lowers FEV₁ disproportionately. Compare the ratio with the age-adjusted lower limit.';
  return 'A low ratio suggests obstruction. A preserved ratio with low FVC suggests possible restriction. Check lung volumes.';
}

export function lungFindings(stem, supported) {
  const restrictive = supported(restriction);
  const obstructive = supported(obstruction);
  const patterns = [
    [ratio, ratioNote(stem, restrictive, obstructive)],
    [/\b(?:total lung capacity|TLC)\b/gi, 'Total lung capacity below the lower limit of normal confirms restriction.'],
    [/\b(?:forced vital capacity|FVC)\b/gi, 'Low FVC can reflect restriction or air trapping. Lung volumes distinguish them.'],
    [/\bFEV[ _-]?[1₁](?!\w)/gi, 'FEV₁ measures first-second forced expiration. Compare it with FVC to assess airflow obstruction.'],
    [/\b(?:DLCO|diffusing capacity (?:of the lung )?for carbon monoxide)\b/gi,
      restrictive ? 'Low DLCO with restriction suggests impaired gas transfer in diseased lung tissue.' :
        'Reduced DLCO suggests impaired gas transfer. Emphysema lowers it, while asthma typically preserves it.'],
  ];
  if (restrictive) patterns.push(
    [/\b(?:fine |bilateral |bibasilar |basal |end[- ]inspiratory |inspiratory |velcro[- ]like )*crackles\b/gi,
      'Fine inspiratory crackles can reflect reopening of small airways in stiff, fibrotic lungs.'],
    [/\b(?:dry|nonproductive|non-productive) cough\b/gi,
      'Persistent dry cough with progressive exertional dyspnea suggests interstitial disease.'],
    [/\b(?:progressive )?(?:dyspnea|shortness of breath|breathlessness) (?:on|with) exertion\b|\bexertional dyspnea\b/gi,
      'Fibrosis impairs diffusion. Exercise shortens capillary transit time, worsening oxygen transfer.'],
    [/\b(?:digital clubbing|clubbing of (?:the )?fingers|clubbed fingers)\b/gi,
      'Clubbing can accompany pulmonary fibrosis and is unusual in uncomplicated asthma or COPD.'],
    [/\b(?:subpleural )?honeycomb(?:ing| changes| appearance)?\b/gi,
      'Clustered cystic airspaces indicate advanced fibrosis. A basal, subpleural pattern supports usual interstitial pneumonia.'],
    [/\b(?:bilateral )?reticular (?:opacities|markings|infiltrates)\b/gi,
      'A network of linear opacities suggests interstitial thickening. Look for traction bronchiectasis or honeycombing.'],
    [/\b(?:lung|pulmonary) compliance\b/gi,
      'Fibrosis stiffens the lung, reducing compliance and increasing the work of inspiration.'],
  );
  if (obstructive) patterns.push(
    [/\bprolonged expira(?:tion|tory phase)\b/gi, 'Narrow airways slow exhalation, prolonging the expiratory phase.'],
    [/\b(?:air trapping|hyperinflation|flattened diaphragms?)\b/gi, 'Incomplete expiration traps air and increases residual volume in obstructive disease.'],
    [/\b(?:expiratory )?wheezing\b/gi, 'Airflow through narrowed airways produces wheezing, especially during expiration.'],
  );
  return patterns;
}

// Require independent support from the key, rationale or hint. These
// findings can be incidental in a question testing a different mechanism.
export const clinicalFindings = [
  [/diabetic ketoacidosis|\bDKA\b/i, [
    [/\b(?:fruity (?:odor|breath)|acetone breath)\b/gi, 'Volatile acetone from ketone metabolism gives the breath a fruity odor.'],
    [/\b(?:kussmaul (?:breathing|respirations)|deep,? rapid breathing)\b/gi, 'Deep breathing lowers CO₂ to compensate for ketoacidosis.'],
    [/\b(?:ketonuria|urinary ketones|ketones in (?:the )?urine)\b/gi, 'Insulin deficiency increases lipolysis and hepatic ketone production.'],
  ]],
  [/iron deficiency|iron-deficiency/i, [
    [/\b(?:microcytosis|microcytic(?:,? hypochromic)? anemia|low MCV)\b/gi, 'Iron depletion limits hemoglobin synthesis, producing small red cells.'],
    [/\b(?:low|decreased|reduced) (?:serum )?ferritin\b/gi, 'Low ferritin indicates depleted iron stores and favors iron deficiency over inflammation alone.'],
    [/\b(?:pica|pagophagia|craving (?:for )?ice)\b/gi, 'Ice craving is a characteristic clue to iron deficiency.'],
    [/\b(?:heavy menstrual bleeding|menorrhagia)\b/gi, 'Chronic menstrual blood loss can deplete iron faster than diet replaces it.'],
  ]],
  [/cobalamin|vitamin b12|pernicious anemia/i, [
    [/\b(?:loss of|decreased|impaired) (?:vibration|vibratory sense|proprioception)\b/gi, 'B12 deficiency injures dorsal columns, impairing vibration and position sense. Folate deficiency usually spares them.'],
    [/\b(?:macrocytosis|macrocytic anemia|hypersegmented neutrophils)\b/gi, 'Impaired DNA synthesis suggests megaloblastic anemia. Neurologic deficits favor B12 over folate deficiency.'],
    [/\b(?:terminal ileum|ileal resection)\b/gi, 'The terminal ileum absorbs the intrinsic factor–B12 complex. Resection risks deficiency.'],
  ]],
  [/nephrotic|podocyte|minimal change disease/i, [
    [/\b(?:periorbital (?:swelling|edema)|pitting edema)\b/gi, 'Urinary albumin loss lowers plasma oncotic pressure, favoring edema. Renal sodium retention also contributes.'],
    [/\b(?:foamy|frothy) urine\b/gi, 'Urinary protein stabilizes bubbles, suggesting protein loss through the glomerular barrier.'],
    [/\b(?:hypoalbuminemia|low serum albumin)\b/gi, 'Glomerular protein loss can exceed hepatic albumin production, lowering serum albumin.'],
  ]],
  [/heart failure|pulmonary edema|left ventricular dysfunction/i, [
    [/\b(?:paroxysmal nocturnal dyspnea|wakes up (?:at night )?gasping for air)\b/gi, 'Recumbency redistributes fluid toward the lungs. Pulmonary congestion can wake the patient hours later.'],
    [/\b(?:bibasilar |inspiratory )?crackles\b/gi, 'Elevated left-sided filling pressure drives fluid into the lungs, producing crackles.'],
    [/\b(?:S3 gallop|third heart sound)\b/gi, 'Rapid filling of a volume-overloaded ventricle can produce an S3 in heart failure.'],
  ]],
  [/myasthenia gravis|acetylcholine receptor antibodies/i, [
    [/\b(?:worsens? (?:with use|throughout the day)|worse (?:in the evening|at the end of the day))\b/gi,
      'Repeated activity exposes the reduced safety margin at the neuromuscular junction, causing fatigability.'],
    [/\b(?:improves?|better) (?:after|with) rest\b/gi, 'Rest allows recovery of neuromuscular transmission, a clue to myasthenia.'],
  ]],
];
