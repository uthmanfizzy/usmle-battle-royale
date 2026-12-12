'use strict';

/**
 * FA Clinical Journeys — Obstetrics (First Aid for the Step 2 CK, ch. Obstetrics).
 *
 * Journey shape (see ../index.js and ../check.js):
 *   l1  Knowledge          { hyq: { chapter, topic } } reuses an FA HY Qs question,
 *                          or { stem, options (correct FIRST), explanation, page, book }
 *   l2  Clinical Instinct  { stem, options (correct FIRST), means, matters, shift, rule }
 *   l3  Algorithm Lab      { case, ask, variables, choices, rules } — optional
 *       rules are ordered, first match wins: { when, answer, why } |
 *       { when, ambiguous, why } | { when, invalid }
 *   l4  Examiner Mode      { stem, options (correct FIRST), clues, reasoning,
 *                          closest: { option, why }, others: [{ option, when }], rule }
 * All wording is original. `review.status` 'draft' = written from the sources
 * listed and checked by script, but not yet reviewed by a clinician.
 */

module.exports = [
  {
    id: 'ob-prenatal-aneuploidy',
    system: 'ob',
    section: 'Prenatal Care & Testing',
    concept: 'Prenatal genetic testing',
    title: 'Screen or diagnose, and when?',
    tags: ['cell-free DNA', 'CVS', 'amniocentesis', 'aneuploidy'],
    refs: [
      { src: 'First Aid for the Step 2 CK — Obstetrics', page: '431-433' },
      { src: 'ACOG Practice Bulletin 226: Screening for Fetal Chromosomal Abnormalities (2020)' },
      { src: 'ACOG Practice Bulletin 162: Prenatal Diagnostic Testing for Genetic Disorders (2016)' },
    ],
    review: { checked: '2026-12-10', status: 'draft' },

    l1: { hyq: { chapter: 'ob', topic: 'Cell-free DNA' } },

    l2: {
      stem: 'A 36-year-old woman at 12 weeks gets her cell-free DNA report back: "high risk for trisomy 21". She asks whether this means her baby has Down syndrome. What does the result mean?',
      options: [
        'Her chance is raised, and only CVS or amniocentesis can confirm it',
        'Trisomy 21 is confirmed, so counseling about options should begin',
        'It is usually a false positive at her age, so repeat the same test',
        'The fetus is affected only if nuchal translucency is also raised',
        'A second-trimester quadruple screen is the confirmatory test',
      ],
      means: 'Cell-free DNA reads fragments of DNA shed by the placenta into the mother\'s blood. It estimates risk; it does not look at the fetus itself.',
      matters: 'False positives happen: the placenta can carry a cell line the fetus does not (confined placental mosaicism), a vanished twin can leave DNA behind, and rarely the mother\'s own cells are the source. No irreversible decision is made on a screen.',
      shift: 'The question changes from "which screen?" to "which diagnostic procedure, at this gestational age?" Another screen (repeat cfDNA, quad screen) adds nothing once a screen is positive.',
      rule: 'A screening test moves probability; only a diagnostic test (fetal or placental cells, karyotype or microarray) moves management.',
    },

    l3: {
      case: 'A pregnant woman asks about testing for chromosomal conditions such as trisomy 21. Her pregnancy is otherwise uncomplicated.',
      ask: 'What is the best test to offer her now?',
      variables: [
        { id: 'ga', label: 'Gestational age', base: '11', options: [
          { v: '8', label: '8 weeks' }, { v: '11', label: '11 weeks' }, { v: '16', label: '16 weeks' },
        ] },
        { id: 'goal', label: 'What she wants', base: 'screen', options: [
          { v: 'screen', label: 'A noninvasive screen' }, { v: 'diagnose', label: 'A definitive diagnosis' },
        ] },
        { id: 'scan', label: 'Ultrasound so far', base: 'normal', options: [
          { v: 'normal', label: 'Normal' }, { v: 'hygroma', label: 'Cystic hygroma' },
        ] },
      ],
      choices: [
        { id: 'cfdna', label: 'Cell-free DNA now' },
        { id: 'cvs', label: 'Chorionic villus sampling now' },
        { id: 'amnio', label: 'Amniocentesis now' },
        { id: 'wait_cfdna', label: 'Wait until 10 weeks, then cell-free DNA' },
        { id: 'wait_cvs', label: 'Wait until 10 weeks, then CVS' },
      ],
      rules: [
        { when: { ga: '8', scan: 'hygroma' }, invalid: 'At 8 weeks the scan cannot yet assess the nuchal region, so a cystic hygroma is not a finding you would have. Pick 11 or 16 weeks to see what an anomaly does.' },
        { when: { scan: 'hygroma', goal: 'screen' }, ambiguous: 'No single right answer: a structural anomaly changes what is recommended, not what she must accept.',
          why: 'A ==cystic hygroma is a structural anomaly==, and with an anomaly ==diagnostic testing with chromosomal microarray is recommended== because cell-free DNA misses many of the conditions behind it (microdeletions, other aneuploidies). She can still choose a noninvasive screen after counseling; the right move is to ==recommend CVS (11 weeks) or amniocentesis (16 weeks)== and respect her decision, not to order cfDNA as if nothing had changed.' },
        { when: { scan: 'hygroma', ga: '11' }, answer: 'cvs',
          why: 'She wants a diagnosis and there is an anomaly, so ==CVS with microarray at 10-13 weeks== is the earliest definitive answer. The hygroma makes diagnostic testing the recommended path anyway.' },
        { when: { scan: 'hygroma', ga: '16' }, answer: 'amnio',
          why: 'At 16 weeks the CVS window (10-13 weeks) has closed, so ==amniocentesis (from 15 weeks)== is the diagnostic test; with an anomaly, ask for microarray as well as a karyotype.' },
        { when: { ga: '8', goal: 'screen' }, answer: 'wait_cfdna',
          why: 'Cell-free DNA needs enough fetal (placental) DNA in her blood, which takes until about ==10 weeks==. Before that the result can fail or mislead, so the test is scheduled, not skipped.' },
        { when: { ga: '8', goal: 'diagnose' }, answer: 'wait_cvs',
          why: 'CVS is done at ==10-13 weeks==; done earlier it has been linked to ==limb reduction defects==. She waits two weeks rather than switching to amniocentesis, which would mean waiting until 15 weeks.' },
        { when: { goal: 'screen' }, answer: 'cfdna',
          why: '==Cell-free DNA is the most sensitive and specific screen== for trisomies 21, 18 and 13 and is valid ==any time from 10 weeks==, so 11 and 16 weeks give the same answer. Gestational age matters for the diagnostic procedure, not for this screen.' },
        { when: { ga: '11' }, answer: 'cvs',
          why: 'A definitive answer means sampling placental or fetal cells. At 11 weeks she is inside the ==CVS window (10-13 weeks)==, which gives a result weeks earlier than amniocentesis.' },
        { when: { ga: '16' }, answer: 'amnio',
          why: 'Past 13 weeks CVS is no longer the standard procedure, and ==amniocentesis is done from 15 weeks==. Same goal, later date, different needle.' },
      ],
    },

    l4: {
      stem: 'A 39-year-old woman, gravida 2 para 1, comes for her first prenatal visit at 12 weeks 3 days. Dating ultrasound shows a single live fetus with a nuchal translucency of 4.1 mm. She is anxious, wants the most certain information available, and asks for it as early as possible. Which is the most appropriate next step?',
      options: [
        'Chorionic villus sampling with chromosomal microarray',
        'Cell-free DNA screening from a maternal blood sample',
        'Amniocentesis this week for a fetal karyotype',
        'Quadruple marker screen at 16 weeks',
        'Repeat ultrasound at 16 weeks before any testing',
      ],
      clues: [
        'Nuchal translucency 4.1 mm: a structural marker, not just a risk number',
        '12 weeks 3 days: inside the 10-13 week CVS window',
        'She wants certainty, and early',
      ],
      reasoning: 'A thickened nuchal translucency is an ultrasound finding, so the next step is diagnostic, not another screen. Diagnostic testing with microarray picks up the aneuploidies and the smaller copy-number changes that cause a thick nuchal fold. At 12 weeks the procedure that delivers it earliest is CVS.',
      closest: { option: 'Cell-free DNA screening from a maternal blood sample',
        why: 'It is noninvasive and excellent for trisomies 21, 18 and 13, but it is still a screen. With a structural finding it misses many relevant abnormalities, and a positive result would still need CVS or amniocentesis, which only delays her answer.' },
      others: [
        { option: 'Amniocentesis this week for a fetal karyotype', when: 'Amniocentesis is right from 15 weeks onward, or if she declines CVS and accepts waiting. Before 15 weeks it carries more pregnancy loss and clubfoot.' },
        { option: 'Quadruple marker screen at 16 weeks', when: 'A second-trimester screen for a woman who first presents at 15-22 weeks and chooses not to have cell-free DNA. It is a screen, so it cannot answer her question here.' },
        { option: 'Repeat ultrasound at 16 weeks before any testing', when: 'Follow-up imaging belongs after the genetic result. A thick nuchal translucency with normal chromosomes still calls for a detailed anatomy scan and fetal echocardiography around 18-22 weeks.' },
      ],
      rule: 'An abnormal ultrasound sends you straight to diagnostic testing with microarray. Gestational age picks the procedure: CVS at 10-13 weeks, amniocentesis from 15 weeks.',
    },
  },
];

module.exports.INVENTORY = {
  system: 'ob',
  sections: [
    { id: 'Prenatal Care & Testing', journeys: ['ob-prenatal-aneuploidy'], todo: ['Rh alloimmunization', 'Gestational diabetes screening'] },
    { id: 'Maternal Complications', journeys: [], todo: ['Preeclampsia severity and delivery timing', 'Hyperemesis gravidarum'] },
    { id: 'Obstetric Complications', journeys: [], todo: ['Third-trimester bleeding', 'PPROM by gestational age'] },
    { id: 'Abnormal Labor & Delivery', journeys: [], todo: ['Fetal heart tracing categories'] },
  ],
};
