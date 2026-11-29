/**
 * HY Pathology · Psychiatry — learning and the therapy relationship, ego
 * defenses, and the stages of change. The answer is the psychological
 * process at work. Format: see pathoCases.js. All wording is original.
 */
export default [
  // ── Conditioning and the therapy room ──────────────────────────────────
  {
    id: 'pp_classical', name: 'Classical conditioning', chapter: 'pp-learning', tag: 'Paired stimulus; involuntary response',
    s: 'A 40-year-old woman on chemotherapy **feels nauseated and starts retching as soon as she walks into the oncology waiting room**, before any drug is given. Her infusions have **always been given in that room and always made her sick**.',
    w: {
      'feels nauseated and starts retching as soon as she walks into the oncology waiting room': 'A neutral stimulus (the room) now triggers a natural, involuntary response (nausea) on its own.',
      'always been given in that room and always made her sick': 'The room was repeatedly paired with the unconditioned stimulus (chemotherapy), so it became a conditioned stimulus.',
    },
    x: 'In classical conditioning, a natural response is triggered by a conditioned (learned) stimulus that was previously paired with an unconditioned stimulus. It usually involves involuntary responses, as in Pavlov\'s dogs salivating at a bell. Anticipatory nausea before chemotherapy is a classic clinical example.',
    hy: ['Classical conditioning pairs a stimulus with an involuntary response (Pavlov); operant conditioning shapes voluntary behaviour with reward and punishment (Skinner).'],
    lookalikes: {
      pp_pos_reinf: 'Positive reinforcement increases a voluntary behaviour by adding a reward.',
      pp_extinction: 'Extinction is the fading of a learned response when the pairing or reward stops.',
      pp_transference: 'Transference is projecting feelings about an important person onto the doctor.',
    },
    vs: 'pp_pos_reinf',
  },
  {
    id: 'pp_pos_reinf', name: 'Positive reinforcement', chapter: 'pp-learning', tag: 'Add a reward to increase behaviour',
    s: 'A 6-year-old with nocturnal enuresis gets **a gold star on a chart every dry night**, and **five stars earn a trip to the park**. Over a month his **dry nights increase**.',
    w: {
      'a gold star on a chart every dry night': 'A desired stimulus is ADDED after the target behaviour.',
      'five stars earn a trip to the park': 'The reward makes the behaviour more rewarding to repeat.',
      'dry nights increase': 'Reinforcement INCREASES a behaviour; positive means something is added.',
    },
    x: 'Operant conditioning shapes voluntary behaviour by its consequences. Positive reinforcement adds a desired reward after a behaviour, making it more likely. Star charts for enuresis are a textbook example.',
    hy: ['Reinforcement increases behaviour, punishment decreases it; positive adds a stimulus, negative removes one.'],
    lookalikes: {
      pp_neg_reinf: 'Negative reinforcement increases behaviour by REMOVING something unpleasant.',
      pp_pos_punish: 'Positive punishment adds something unpleasant to decrease a behaviour.',
      pp_classical: 'Classical conditioning pairs stimuli to trigger an involuntary response.',
    },
    vs: 'pp_neg_reinf',
  },
  {
    id: 'pp_neg_reinf', name: 'Negative reinforcement', chapter: 'pp-learning', tag: 'Remove aversive to increase behaviour',
    s: 'A teenager **cleans his room every Saturday morning** because **his mother stops nagging him as soon as it is done**. Over the term he **tidies earlier and more often**.',
    w: {
      'cleans his room every Saturday morning': 'This is the voluntary target behaviour.',
      'his mother stops nagging him as soon as it is done': 'An aversive stimulus (nagging) is REMOVED after the behaviour.',
      'tidies earlier and more often': 'The behaviour increases, so it is reinforcement; removing something makes it negative.',
    },
    x: 'Negative reinforcement increases a behaviour by removing an aversive stimulus after it. It is often confused with punishment, but punishment always decreases behaviour. Taking a drug to relieve withdrawal symptoms is another example.',
    hy: ['Negative reinforcement INCREASES behaviour by removing something unpleasant; it is not punishment.'],
    lookalikes: {
      pp_pos_reinf: 'Positive reinforcement adds a reward to increase behaviour.',
      pp_neg_punish: 'Negative punishment removes something pleasant to decrease behaviour.',
      pp_pos_punish: 'Positive punishment adds something unpleasant to decrease behaviour.',
    },
    vs: 'pp_neg_punish',
  },
  {
    id: 'pp_pos_punish', name: 'Positive punishment', chapter: 'pp-learning', tag: 'Add aversive to decrease behaviour',
    s: 'A 14-year-old is **given an extra week of after-school detention** each time **he swears at a teacher**. Over the term **he swears in class less often**.',
    w: {
      'given an extra week of after-school detention': 'An aversive stimulus is ADDED after the behaviour.',
      'he swears at a teacher': 'This is the unwanted voluntary behaviour.',
      'he swears in class less often': 'The behaviour decreases, so this is punishment; adding something makes it positive.',
    },
    x: 'Punishment is used to extinguish unwanted behaviour. Positive punishment adds an aversive stimulus after a behaviour; negative punishment removes a desired reward. Both decrease the behaviour.',
    hy: ['Positive punishment adds something unpleasant to decrease behaviour; negative punishment removes something pleasant.'],
    lookalikes: {
      pp_neg_punish: 'Negative punishment takes away something pleasant to decrease behaviour.',
      pp_neg_reinf: 'Negative reinforcement removes something unpleasant to increase behaviour.',
      pp_extinction: 'Extinction is stopping a reinforcement so the behaviour fades.',
    },
    vs: 'pp_neg_punish',
  },
  {
    id: 'pp_neg_punish', name: 'Negative punishment', chapter: 'pp-learning', tag: 'Remove reward to decrease behaviour',
    s: 'A 10-year-old **loses his video game time for the evening** every time **he hits his younger sister**. Over the next weeks **he hits her less often**.',
    w: {
      'loses his video game time for the evening': 'A desired reward is REMOVED after the behaviour.',
      'he hits his younger sister': 'This is the unwanted voluntary behaviour.',
      'he hits her less often': 'The behaviour decreases, so this is punishment; removing something makes it negative.',
    },
    x: 'Negative punishment removes a desired reward after an unwanted behaviour to decrease it, as in time-outs or losing privileges.',
    hy: ['Negative punishment removes a pleasant stimulus to DECREASE behaviour (eg, time-out, losing privileges).'],
    lookalikes: {
      pp_neg_reinf: 'Negative reinforcement removes an unpleasant stimulus to increase behaviour.',
      pp_pos_punish: 'Positive punishment adds an unpleasant stimulus to decrease behaviour.',
      pp_extinction: 'Extinction stops the reward that was keeping a behaviour going.',
    },
    vs: 'pp_neg_reinf',
  },
  {
    id: 'pp_extinction', name: 'Extinction', chapter: 'pp-learning', tag: 'Reinforcement stops; behaviour fades',
    s: 'A toddler **throws tantrums at the checkout because his father used to buy him sweets to quiet him**. The father **now calmly ignores every tantrum and never buys sweets**. After a brief increase, **the tantrums gradually stop**.',
    w: {
      'throws tantrums at the checkout because his father used to buy him sweets to quiet him': 'The behaviour was being maintained by positive reinforcement.',
      'now calmly ignores every tantrum and never buys sweets': 'The reinforcement is discontinued entirely.',
      'the tantrums gradually stop': 'Without reinforcement the behaviour is eventually eliminated, often after a short burst.',
    },
    x: 'Extinction is the discontinuation of reinforcement (positive or negative), which eventually eliminates the behaviour. It can occur in operant or classical conditioning, for example a bell that is no longer paired with food stops causing salivation.',
    hy: ['Extinction: stop the reinforcement and the behaviour fades; it occurs in both operant and classical conditioning.'],
    lookalikes: {
      pp_neg_punish: 'Negative punishment actively removes a privilege after the behaviour.',
      pp_pos_punish: 'Positive punishment adds an unpleasant consequence.',
      pp_classical: 'Classical conditioning creates a learned response rather than removing one.',
    },
    vs: 'pp_neg_punish',
  },
  {
    id: 'pp_transference', name: 'Transference', chapter: 'pp-learning', tag: 'Patient projects onto doctor',
    s: 'A 30-year-old man in therapy **becomes furious when his older male psychiatrist runs 5 minutes late**, saying **"you are just like my father, you never have time for me"**. The psychiatrist has never been late before.',
    w: {
      'becomes furious when his older male psychiatrist runs 5 minutes late': 'The reaction is out of proportion to what the doctor actually did.',
      '"you are just like my father, you never have time for me"': 'Feelings about a formative person (his father) are projected onto the physician.',
    },
    x: 'Transference is when a patient projects feelings about formative or important people onto the physician, for example seeing the psychiatrist as a parent. Countertransference is the reverse: the physician projects feelings onto the patient.',
    hy: ['Transference: patient to doctor; countertransference: doctor to patient.'],
    lookalikes: {
      pp_countertrans: 'Countertransference is the doctor projecting feelings onto the patient.',
      pp_displacement: 'Displacement redirects feelings about one person onto a safer target, not specifically the doctor as a parent figure.',
      pp_projection: 'Projection attributes one\'s own unacceptable impulse to someone else.',
    },
    vs: 'pp_countertrans',
  },
  {
    id: 'pp_countertrans', name: 'Countertransference', chapter: 'pp-learning', tag: 'Doctor projects onto patient',
    s: 'A resident **spends extra time with a 19-year-old patient and orders tests he would not normally order**. He realises **the patient reminds him of his younger brother**, who died at the same age.',
    w: {
      'spends extra time with a 19-year-old patient and orders tests he would not normally order': 'The physician\'s behaviour toward the patient changes in a way that is not clinically driven.',
      'the patient reminds him of his younger brother': 'Feelings about an important person in the physician\'s life are projected onto the patient.',
    },
    x: 'Countertransference is when the physician projects feelings about formative or important people onto a patient, for example a patient who reminds the doctor of a younger sibling. Recognising it helps keep care objective.',
    hy: ['Countertransference: the physician projects feelings onto the patient (eg, patient reminds doctor of a sibling).'],
    lookalikes: {
      pp_transference: 'Transference is the patient projecting feelings onto the doctor.',
      pp_identification: 'Identification is taking on another person\'s traits.',
      pp_idealization: 'Idealisation is seeing someone as perfect while ignoring flaws.',
    },
    vs: 'pp_transference',
  },

  // ── Immature defenses ──────────────────────────────────────────────────
  {
    id: 'pp_acting_out', name: 'Acting out', chapter: 'pp-immature', tag: 'Immature defense',
    s: 'A 35-year-old man in therapy has an **intensely painful session about his childhood**. He then **misses his next three appointments without explanation** and **gets into a bar fight that weekend**.',
    w: {
      'intensely painful session about his childhood': 'This is the emotional conflict that he is not able to put into words.',
      'misses his next three appointments without explanation': 'He copes with the conflict through actions rather than reflection or feelings.',
      'gets into a bar fight that weekend': 'Behaviour discharges the emotion without conscious reflection.',
    },
    x: 'Acting out is subconsciously coping with stressors or emotional conflict through actions rather than reflections or feelings, for example skipping therapy after a session that touched on painful material.',
    hy: ['Acting out: handling emotional conflict with actions rather than reflection (eg, skipping therapy after a painful session).'],
    lookalikes: {
      pp_passive_agg: 'Passive aggression expresses hostility indirectly, such as deliberately being late.',
      pp_displacement: 'Displacement redirects feelings toward a safer, neutral target.',
      pp_regression: 'Regression returns to behaviour from an earlier stage of development.',
    },
    vs: 'pp_passive_agg',
  },
  {
    id: 'pp_denial', name: 'Denial', chapter: 'pp-immature', tag: 'Immature defense',
    s: 'A 55-year-old woman with newly diagnosed metastatic breast cancer **plans to keep working 60-hour weeks during chemotherapy**, despite being warned about severe fatigue. She **insists the scan "must have been mixed up with someone else\'s"**.',
    w: {
      'plans to keep working 60-hour weeks during chemotherapy': 'Behaviour ignores the reality of the illness.',
      'insists the scan "must have been mixed up with someone else\'s"': 'She avoids awareness of a painful reality altogether.',
    },
    x: 'Denial is avoiding awareness of some painful reality. It is common soon after a serious diagnosis.',
    hy: ['Denial: refusing to accept a painful reality (eg, ignoring a cancer diagnosis or its effects).'],
    lookalikes: {
      pp_repression: 'Repression unconsciously keeps a feeling or memory out of awareness rather than rejecting external facts.',
      pp_suppression: 'Suppression is a conscious, temporary choice to set a worry aside.',
      pp_rationalization: 'Rationalisation gives plausible excuses for what happened.',
    },
    vs: 'pp_suppression',
  },
  {
    id: 'pp_displacement', name: 'Displacement', chapter: 'pp-immature', tag: 'Immature defense',
    s: 'A nurse is **harshly criticised by the ward manager in front of colleagues**. She says nothing to the manager, but **when she gets home she shouts at her partner for leaving dishes in the sink**.',
    w: {
      'harshly criticised by the ward manager in front of colleagues': 'Anger arises toward a person it feels unsafe to confront.',
      'when she gets home she shouts at her partner for leaving dishes in the sink': 'The emotion is redirected toward a safer, more neutral person.',
    },
    x: 'Displacement is redirecting emotions or impulses toward a neutral person or object. It differs from projection, which attributes one\'s own impulse to someone else.',
    hy: ['Displacement: feelings moved to a safer target (kicking the dog after a bad day at work); projection: own impulse blamed on others.'],
    lookalikes: {
      pp_projection: 'Projection attributes one\'s own unacceptable impulse to someone else.',
      pp_acting_out: 'Acting out discharges conflict through behaviour rather than redirecting it at a target.',
      pp_passive_agg: 'Passive aggression shows hostility toward the actual source in an indirect way.',
    },
    vs: 'pp_projection',
  },
  {
    id: 'pp_dissociation', name: 'Dissociation (defense)', chapter: 'pp-immature', tag: 'Immature defense',
    s: 'A woman who was **sexually abused as a child** sees her abuser in a supermarket. She **suddenly feels numb, detached and as if she is watching herself from far away**, and later has **little memory of the encounter**.',
    w: {
      'sexually abused as a child': 'Severe trauma is the usual background.',
      'suddenly feels numb, detached and as if she is watching herself from far away': 'A temporary, drastic change in consciousness to escape emotional stress.',
      'little memory of the encounter': 'Memory of the stressful event is incomplete or absent.',
    },
    x: 'As a defence, dissociation is a temporary, drastic change in personality, memory, consciousness or motor behaviour to avoid emotional stress. The patient may have incomplete or no memory of the traumatic event.',
    hy: ['Dissociation: a temporary drastic change in consciousness or identity to escape stress, with memory gaps.'],
    lookalikes: {
      pp_repression: 'Repression keeps a memory out of awareness without a sudden altered state.',
      pp_denial: 'Denial refuses to accept a reality while staying fully present.',
      pp_isolation: 'Isolation of affect describes a painful event calmly, with full memory but no feeling.',
    },
    vs: 'pp_repression',
  },
  {
    id: 'pp_fixation', name: 'Fixation', chapter: 'pp-immature', tag: 'Immature defense',
    s: 'A 20-year-old university student **still sucks her thumb whenever she studies for a stressful exam**, as she **has done since early childhood** without ever stopping.',
    w: {
      'still sucks her thumb whenever she studies for a stressful exam': 'Childish behaviour that appears under stress.',
      'has done since early childhood': 'She has partially REMAINED at that childish stage rather than going back to it.',
    },
    x: 'Fixation is partially remaining at a more childish level of development. It differs from regression, which is going back to earlier behaviour after having outgrown it.',
    hy: ['Fixation: never fully left a childish behaviour; regression: went back to it after outgrowing it.'],
    lookalikes: {
      pp_regression: 'Regression is returning to a behaviour that had already been outgrown, such as bedwetting after a new sibling.',
      pp_acting_out: 'Acting out expresses conflict through actions such as missing appointments.',
      pp_identification: 'Identification is adopting the traits of another person.',
    },
    vs: 'pp_regression',
  },
  {
    id: 'pp_idealization', name: 'Idealization', chapter: 'pp-immature', tag: 'Immature defense',
    s: 'A 60-year-old man **tells everyone his cardiologist is "the greatest heart doctor in the country"** and **brushes aside the fact that his stent procedure had a serious complication**.',
    w: {
      'tells everyone his cardiologist is "the greatest heart doctor in the country"': 'Extremely positive thoughts about another person.',
      'brushes aside the fact that his stent procedure had a serious complication': 'Negative information is ignored to keep the perfect image.',
    },
    x: 'Idealisation is expressing extremely positive thoughts about oneself and others while ignoring negative thoughts and flaws.',
    hy: ['Idealisation: seeing someone as perfect while ignoring flaws; alternating with devaluation is splitting.'],
    lookalikes: {
      pp_splitting: 'Splitting sees people as all good or all bad, switching between them.',
      pp_identification: 'Identification copies the traits of an admired person.',
      pp_reaction: 'Reaction formation shows the opposite of a hidden unacceptable feeling.',
    },
    vs: 'pp_splitting',
  },
  {
    id: 'pp_identification', name: 'Identification', chapter: 'pp-immature', tag: 'Immature defense',
    s: 'A new intern **starts tucking his stethoscope in his coat pocket and speaking in the same clipped way as his favourite attending**, having always worn it around his neck before. He **is not aware he is copying her**.',
    w: {
      'starts tucking his stethoscope in his coat pocket and speaking in the same clipped way as his favourite attending': 'He takes on the characteristics of another, admired person.',
      'is not aware he is copying her': 'The process is largely unconscious.',
    },
    x: 'Identification is the largely unconscious assumption of the characteristics, qualities or traits of another person or group. Identification with the aggressor, such as an abused child becoming abusive, is a variant.',
    hy: ['Identification: unconsciously adopting another person\'s traits (eg, a resident copying an attending).'],
    lookalikes: {
      pp_idealization: 'Idealisation sees someone as flawless without copying their behaviour.',
      pp_fixation: 'Fixation is remaining at a childish stage of development.',
      pp_countertrans: 'Countertransference is the doctor projecting feelings onto a patient.',
    },
    vs: 'pp_idealization',
  },
  {
    id: 'pp_intellect', name: 'Intellectualization', chapter: 'pp-immature', tag: 'Immature defense',
    s: 'A 45-year-old engineer just told he has pancreatic cancer **asks detailed questions about KRAS mutations, five-year survival curves and the Whipple procedure**, but **says nothing about how he feels**.',
    w: {
      'asks detailed questions about KRAS mutations, five-year survival curves and the Whipple procedure': 'Facts and logic are used to manage the threat.',
      'says nothing about how he feels': 'The focus on facts emotionally distances him from a stressful situation.',
    },
    x: 'Intellectualisation is using facts and logic to emotionally distance oneself from a stressful situation, for example a patient discussing the pathophysiology of their own new diagnosis.',
    hy: ['Intellectualisation: retreating into facts and logic to avoid feelings (eg, discussing the pathophysiology of one\'s own cancer).'],
    lookalikes: {
      pp_isolation: 'Isolation of affect describes events without emotion, rather than escaping into technical facts.',
      pp_rationalization: 'Rationalisation makes up acceptable excuses for an event.',
      pp_denial: 'Denial refuses to accept that the diagnosis is real.',
    },
    vs: 'pp_isolation',
  },
  {
    id: 'pp_isolation', name: 'Isolation of affect', chapter: 'pp-immature', tag: 'Immature defense',
    s: 'A man who **witnessed his friend being stabbed** gives the police a **detailed, step-by-step account in a calm, flat voice** and **shows no emotion at all** while describing the blood.',
    w: {
      'witnessed his friend being stabbed': 'A highly distressing event that would normally provoke strong emotion.',
      'detailed, step-by-step account in a calm, flat voice': 'Memory of the event is intact and fully described.',
      'shows no emotion at all': 'The feelings are separated from the ideas and events.',
    },
    x: 'Isolation of affect is separating feelings from ideas and events, for example describing a murder in graphic detail with no emotional response.',
    hy: ['Isolation of affect: describing a traumatic event in detail with no emotion.'],
    lookalikes: {
      pp_intellect: 'Intellectualisation escapes into technical facts and logic.',
      pp_dissociation: 'Dissociation causes an altered state with memory gaps.',
      pp_repression: 'Repression blocks the memory or feeling from awareness entirely.',
    },
    vs: 'pp_intellect',
  },
  {
    id: 'pp_passive_agg', name: 'Passive aggression', chapter: 'pp-immature', tag: 'Immature defense',
    s: 'An employee who was **passed over for promotion** says she is "totally fine with it". Since then she has **been late to every meeting her manager runs and "forgot" to send him key reports**, but **denies she is annoyed**.',
    w: {
      'passed over for promotion': 'A source of hostility toward the manager.',
      'been late to every meeting her manager runs and "forgot" to send him key reports': 'Hostility is shown in a non-confrontational, indirect way.',
      'denies she is annoyed': 'The opposition is not admitted or expressed openly.',
    },
    x: 'Passive aggression is demonstrating hostile feelings in a non-confrontational manner, showing indirect opposition.',
    hy: ['Passive aggression: indirect hostility toward the real source (lateness, "forgetting") without open confrontation.'],
    lookalikes: {
      pp_displacement: 'Displacement aims the feelings at a different, safer target.',
      pp_acting_out: 'Acting out discharges emotional conflict through impulsive actions.',
      pp_reaction: 'Reaction formation shows exaggerated friendliness to hide hostility.',
    },
    vs: 'pp_displacement',
  },
  {
    id: 'pp_projection', name: 'Projection', chapter: 'pp-immature', tag: 'Immature defense',
    s: 'A man who **has been tempted to cheat on his wife** with a colleague **repeatedly accuses his wife of being unfaithful** and checks her phone, though she has given him no reason.',
    w: {
      'has been tempted to cheat on his wife': 'An unacceptable internal impulse.',
      'repeatedly accuses his wife of being unfaithful': 'The impulse is attributed to an external source (his wife).',
    },
    x: 'Projection is attributing an unacceptable internal impulse to an external source, for example a man who wants to cheat accusing his wife of infidelity. Contrast displacement, which redirects one\'s own feelings to a safer target.',
    hy: ['Projection: one\'s own unacceptable impulse is blamed on someone else.'],
    lookalikes: {
      pp_displacement: 'Displacement redirects feelings toward a safer person or object.',
      pp_reaction: 'Reaction formation displays the opposite of an unacceptable feeling.',
      pp_rationalization: 'Rationalisation creates acceptable excuses for one\'s behaviour.',
    },
    vs: 'pp_displacement',
  },
  {
    id: 'pp_rationalization', name: 'Rationalization', chapter: 'pp-immature', tag: 'Immature defense',
    s: 'A 40-year-old sales manager **fired for repeatedly missing targets** tells friends **the job was "pointless and badly paid anyway" and he was planning to leave**.',
    w: {
      'fired for repeatedly missing targets': 'The real reason for the event threatens self-esteem.',
      'the job was "pointless and badly paid anyway" and he was planning to leave': 'Plausible explanations are made up to avoid self-blame.',
    },
    x: 'Rationalisation is asserting plausible explanations for events that actually happened for other reasons, usually to avoid self-blame, for example claiming that a lost job was not important anyway.',
    hy: ['Rationalisation: plausible but false reasons to avoid self-blame ("I did not want that job anyway").'],
    lookalikes: {
      pp_denial: 'Denial refuses to accept that the event happened at all.',
      pp_intellect: 'Intellectualisation escapes into facts and logic to avoid emotion.',
      pp_projection: 'Projection attributes one\'s own impulse to another person.',
    },
    vs: 'pp_denial',
  },
  {
    id: 'pp_reaction', name: 'Reaction formation', chapter: 'pp-immature', tag: 'Immature defense',
    s: 'A stepfather who **privately resents his new stepson** **showers the boy with gifts, is overprotective and fusses over every scrape**, far more than he does with his own children.',
    w: {
      'privately resents his new stepson': 'An unacceptable, warded-off feeling.',
      'showers the boy with gifts, is overprotective and fusses over every scrape': 'The feeling is replaced by an exaggerated emphasis on its opposite.',
    },
    x: 'Reaction formation is replacing a warded-off idea or feeling with an emphasis on its opposite, for example excessive nurturing of a resented child. Contrast sublimation, which channels the impulse into a similar but acceptable activity.',
    hy: ['Reaction formation: acting the OPPOSITE of the hidden feeling; sublimation channels the impulse into something acceptable.'],
    lookalikes: {
      pp_sublimation: 'Sublimation channels an unacceptable impulse into a similar but socially valued activity.',
      pp_altruism: 'Altruism relieves negative feelings through generosity to others.',
      pp_projection: 'Projection blames one\'s own impulse on someone else.',
    },
    vs: 'pp_sublimation',
  },
  {
    id: 'pp_regression', name: 'Regression', chapter: 'pp-immature', tag: 'Immature defense',
    s: 'A 5-year-old girl who has been **dry at night for 2 years** starts **wetting the bed and talking in baby talk** a month after **her new baby brother came home**.',
    w: {
      'dry at night for 2 years': 'The behaviour had already been outgrown.',
      'wetting the bed and talking in baby talk': 'She involuntarily returns to behaviour from an earlier stage.',
      'her new baby brother came home': 'A stressor triggers the return to earlier behaviour.',
    },
    x: 'Regression is involuntarily turning back the maturational clock to behaviours previously shown under stress, for example a toilet-trained child bedwetting after the birth of a sibling. Contrast fixation, which never fully left that stage.',
    hy: ['Regression: going back to outgrown behaviour under stress (eg, bedwetting after a sibling is born).'],
    lookalikes: {
      pp_fixation: 'Fixation means the person never fully left the childish behaviour.',
      pp_acting_out: 'Acting out discharges conflict through actions such as tantrums or missed appointments.',
      pp_denial: 'Denial refuses to accept a painful reality.',
    },
    vs: 'pp_fixation',
  },
  {
    id: 'pp_repression', name: 'Repression', chapter: 'pp-immature', tag: 'Immature defense',
    s: 'A 20-year-old has **no memory of going to counselling for a year during her parents\' bitter divorce** when she was 10, even when shown her diary from that time. She **is not trying to forget it**.',
    w: {
      'no memory of going to counselling for a year during her parents\' bitter divorce': 'An idea or memory is withheld from conscious awareness.',
      'is not trying to forget it': 'The process is involuntary (unconscious), unlike suppression.',
    },
    x: 'Repression is involuntarily withholding an idea or feeling from conscious awareness. It differs from suppression, which is intentional and temporary.',
    hy: ['Repression is unconscious and involuntary; suppression is conscious and temporary.'],
    lookalikes: {
      pp_suppression: 'Suppression is a conscious, temporary decision to set something aside.',
      pp_denial: 'Denial rejects an external reality rather than forgetting an inner memory.',
      pp_dissociation: 'Dissociation is a sudden altered state of consciousness during stress.',
    },
    vs: 'pp_suppression',
  },
  {
    id: 'pp_splitting', name: 'Splitting', chapter: 'pp-immature', tag: 'Immature defense; borderline',
    s: 'A 25-year-old woman admitted after self-harm tells the team that **all the nurses are cold and cruel but all the doctors are wonderful and kind**. A week later, after a doctor refuses a request, she says **he is the worst doctor she has ever met**.',
    w: {
      'all the nurses are cold and cruel but all the doctors are wonderful and kind': 'People are seen as entirely good or entirely bad.',
      'he is the worst doctor she has ever met': 'The same person flips from all good to all bad because ambiguity cannot be tolerated.',
    },
    x: 'Splitting is believing that people are either all good or all bad at different times, due to intolerance of ambiguity. It is common in borderline personality disorder (Borders split countries).',
    hy: ['Splitting: people are all good or all bad; the key defence in borderline personality disorder.'],
    lookalikes: {
      pp_idealization: 'Idealisation sees someone as perfect without the swing to all bad.',
      pp_projection: 'Projection attributes one\'s own impulse to someone else.',
      pp_displacement: 'Displacement redirects feelings toward a safer target.',
    },
    vs: 'pp_idealization',
  },

  // ── Mature defenses ────────────────────────────────────────────────────
  {
    id: 'pp_sublimation', name: 'Sublimation', chapter: 'pp-mature', tag: 'Mature defense (SASH)',
    s: 'A 16-year-old girl who **feels intense anger toward her parents for their high expectations** **channels it into training hard as a boxer**, and wins a regional title.',
    w: {
      'feels intense anger toward her parents for their high expectations': 'An unacceptable aggressive impulse.',
      'channels it into training hard as a boxer': 'The wish is replaced by a similar, socially acceptable course of action.',
    },
    x: 'Sublimation is replacing an unacceptable wish with a course of action that is similar to the wish but socially acceptable, for example aggression channelled into sport. Contrast reaction formation, which shows the opposite feeling. Mature adults wear a SASH: Sublimation, Altruism, Suppression, Humour.',
    hy: ['Mature defences (SASH): Sublimation, Altruism, Suppression, Humour.'],
    lookalikes: {
      pp_reaction: 'Reaction formation displays the opposite of the hidden feeling.',
      pp_altruism: 'Altruism relieves negative feelings through unsolicited generosity.',
      pp_displacement: 'Displacement redirects the feeling onto a safer person rather than a constructive activity.',
    },
    vs: 'pp_reaction',
  },
  {
    id: 'pp_altruism', name: 'Altruism', chapter: 'pp-mature', tag: 'Mature defense (SASH)',
    s: 'A businessman **who made his fortune through ruthless and ethically questionable deals** **makes a large, unsolicited donation to a children\'s hospital** and says it **helps him feel better about himself**.',
    w: {
      'who made his fortune through ruthless and ethically questionable deals': 'A source of negative feelings such as guilt.',
      'makes a large, unsolicited donation to a children\'s hospital': 'Unsolicited generosity toward others.',
      'helps him feel better about himself': 'The generosity gives gratification and relieves the negative feeling.',
    },
    x: 'Altruism is relieving negative feelings through unsolicited generosity, which gives gratification, for example a mafia boss making a large donation to charity. Contrast reaction formation, which hides a feeling behind its opposite.',
    hy: ['Altruism: easing guilt or distress through generosity to others (mature defence).'],
    lookalikes: {
      pp_reaction: 'Reaction formation displays the opposite of a resented feeling.',
      pp_sublimation: 'Sublimation channels an unacceptable impulse into a similar acceptable activity.',
      pp_rationalization: 'Rationalisation excuses behaviour with plausible but false reasons.',
    },
    vs: 'pp_reaction',
  },
  {
    id: 'pp_suppression', name: 'Suppression', chapter: 'pp-mature', tag: 'Mature defense (SASH)',
    s: 'A tennis player whose **mother is having surgery tomorrow** **decides to put the worry out of her mind** until after tonight\'s final, and **focuses fully on her match plan**. She **plans to call the hospital straight after**.',
    w: {
      'mother is having surgery tomorrow': 'A real, current source of anxiety that she is fully aware of.',
      'decides to put the worry out of her mind': 'Intentionally withholding a feeling from awareness.',
      'focuses fully on her match plan': 'Attention is consciously moved to other tasks.',
      'plans to call the hospital straight after': 'The setting aside is temporary.',
    },
    x: 'Suppression is intentionally withholding an idea or feeling from conscious awareness; it is temporary. It differs from repression, which is involuntary.',
    hy: ['Suppression: conscious and temporary; repression: unconscious and involuntary.'],
    lookalikes: {
      pp_repression: 'Repression is involuntary and keeps the memory out of awareness without choice.',
      pp_denial: 'Denial refuses to accept that the reality exists.',
      pp_humor: 'Humour eases the tension with jokes rather than setting the worry aside.',
    },
    vs: 'pp_repression',
  },
  {
    id: 'pp_humor', name: 'Humor', chapter: 'pp-mature', tag: 'Mature defense (SASH)',
    s: 'A nervous medical student the night before Step 1 **jokes to her friends that she will be "the first doctor to diagnose herself with board-induced panic"**, and **feels her tension ease** as they laugh.',
    w: {
      'jokes to her friends that she will be "the first doctor to diagnose herself with board-induced panic"': 'Uncomfortable feelings are expressed lightheartedly.',
      'feels her tension ease': 'The joke shifts internal focus away from the distress.',
    },
    x: 'Humour is lightheartedly expressing uncomfortable feelings to shift the internal focus away from distress, for example a nervous medical student joking about the boards.',
    hy: ['Humour: easing distress by joking about it; a mature defence.'],
    lookalikes: {
      pp_suppression: 'Suppression deliberately sets a worry aside for later.',
      pp_denial: 'Denial refuses to accept the stressful reality.',
      pp_intellect: 'Intellectualisation retreats into facts and logic.',
    },
    vs: 'pp_suppression',
  },

  // ── Stages of change ───────────────────────────────────────────────────
  {
    id: 'pp_precontemp', name: 'Precontemplation', chapter: 'pp-change', tag: 'Stage of change 1',
    s: 'A 50-year-old man who drinks 8 beers a night and has a raised GGT says **"I do not have a drinking problem, everyone at work drinks like me"** and **is not interested in discussing it**.',
    w: {
      '"I do not have a drinking problem, everyone at work drinks like me"': 'He denies the problem and its consequences.',
      'is not interested in discussing it': 'There is no intention to change in the foreseeable future.',
    },
    x: 'In precontemplation, the patient denies the problem and its consequences. Strategy: encourage introspection, use the patient\'s own priorities to explain risks, and affirm your availability.',
    hy: ['Precontemplation: denies the problem; encourage introspection and link risks to the patient\'s own priorities.'],
    lookalikes: {
      pp_contemp: 'Contemplation acknowledges the problem but is ambivalent about change.',
      pp_relapse: 'Relapse is a return to old behaviour after a period of change.',
      pp_denial: 'Denial is a defence mechanism against a painful reality, not a stage in changing a behaviour.',
    },
    vs: 'pp_contemp',
  },
  {
    id: 'pp_contemp', name: 'Contemplation', chapter: 'pp-change', tag: 'Stage of change 2',
    s: 'A 45-year-old smoker says **"I know smoking is hurting my lungs and I should probably quit"** but adds **"it is the only way I relax, and I am not sure I can do it right now"**.',
    w: {
      '"I know smoking is hurting my lungs and I should probably quit"': 'He acknowledges the problem, which moves him past precontemplation.',
      '"it is the only way I relax, and I am not sure I can do it right now"': 'He is ambivalent or unwilling to change yet.',
    },
    x: 'In contemplation, the patient acknowledges the problem but is ambivalent or unwilling to change. Strategy: discuss the pros of changing and the cons of maintaining current behaviour, and suggest means to support change.',
    hy: ['Contemplation: aware but ambivalent; weigh pros and cons and suggest supports.'],
    lookalikes: {
      pp_precontemp: 'Precontemplation denies the problem exists.',
      pp_prep: 'Preparation is committed to change and making plans.',
      pp_action: 'Action is actively changing the behaviour.',
    },
    vs: 'pp_prep',
  },
  {
    id: 'pp_prep', name: 'Preparation/determination', chapter: 'pp-change', tag: 'Stage of change 3',
    s: 'A 38-year-old woman with obesity says **"I have decided to lose weight; I am starting next Monday"**. She **has joined a gym and is asking for a dietitian referral** but has not yet changed her eating.',
    w: {
      '"I have decided to lose weight; I am starting next Monday"': 'She is committed to change and has set a start date.',
      'has joined a gym and is asking for a dietitian referral': 'She is planning concrete steps but has not yet acted.',
    },
    x: 'In preparation (determination), the patient is committed to and planning behaviour change. Strategy: use motivational interviewing, encourage initial changes, promote expectations of success, and provide resources to help with planning.',
    hy: ['Preparation: committed and planning; give resources and encourage first steps.'],
    lookalikes: {
      pp_contemp: 'Contemplation is still ambivalent about changing.',
      pp_action: 'Action has already started the new behaviour.',
      pp_maintenance: 'Maintenance has sustained the new behaviour over time.',
    },
    vs: 'pp_action',
  },
  {
    id: 'pp_action', name: 'Action/willpower', chapter: 'pp-change', tag: 'Stage of change 4',
    s: 'A 52-year-old man **stopped smoking 3 weeks ago** and is **using nicotine patches and avoiding the pub where he used to smoke**. He says the cravings are hard after meals.',
    w: {
      'stopped smoking 3 weeks ago': 'He has executed a plan and changed the behaviour recently.',
      'using nicotine patches and avoiding the pub where he used to smoke': 'He is actively managing triggers.',
    },
    x: 'In the action (willpower) stage, the patient executes a plan and shows a change in behaviour. Strategy: help with self-efficacy, contingency management and coping with situations that trigger the old behaviour.',
    hy: ['Action: behaviour recently changed; support self-efficacy and coping with triggers.'],
    lookalikes: {
      pp_maintenance: 'Maintenance is when new behaviour has been sustained and become part of identity.',
      pp_prep: 'Preparation is planning to change but not yet doing it.',
      pp_relapse: 'Relapse is going back to the old behaviour.',
    },
    vs: 'pp_maintenance',
  },
  {
    id: 'pp_maintenance', name: 'Maintenance', chapter: 'pp-change', tag: 'Stage of change 5',
    s: 'A 60-year-old woman **has not had a drink for 2 years**. She **now calls herself a non-drinker**, runs a support group and has new hobbies.',
    w: {
      'has not had a drink for 2 years': 'The new behaviour has been sustained over time.',
      'now calls herself a non-drinker': 'The change is integrated into her identity and lifestyle.',
    },
    x: 'In maintenance, new behaviours are sustained and integrated into personal identity and lifestyle. Strategy: reinforce developing habits, evaluate and reduce relapse risk, and praise progress.',
    hy: ['Maintenance: change sustained and part of identity; reinforce habits and plan for relapse risk.'],
    lookalikes: {
      pp_action: 'Action is a recent change that still needs active effort.',
      pp_relapse: 'Relapse is a return to previous behaviour.',
      pp_prep: 'Preparation is planning to change.',
    },
    vs: 'pp_action',
  },
  {
    id: 'pp_relapse', name: 'Relapse', chapter: 'pp-change', tag: 'Stage of change 6',
    s: 'A 35-year-old man who **had stopped using cocaine for 9 months** **used again at a friend\'s wedding** and now feels like a failure. He asks whether there is any point trying again.',
    w: {
      'had stopped using cocaine for 9 months': 'He had previously reached the action and maintenance stages.',
      'used again at a friend\'s wedding': 'Regression to prior behaviour (which does not always occur).',
    },
    x: 'Relapse is regression to prior behaviour; it does not always occur. Strategy depends on how far the patient has regressed: encourage a return to the changes and reassure that change remains possible.',
    hy: ['Relapse: return to old behaviour; reassure that change is still possible and encourage re-entry to the cycle.'],
    lookalikes: {
      pp_precontemp: 'Precontemplation denies the problem altogether.',
      pp_maintenance: 'Maintenance is sustained change without a return to the old behaviour.',
      pp_extinction: 'Extinction is the fading of a behaviour when reinforcement stops.',
    },
    vs: 'pp_maintenance',
  },
];
