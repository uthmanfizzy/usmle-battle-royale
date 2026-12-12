'use strict';

/**
 * FA Clinical Journeys — Neurology. Built on First Aid Clinical Algorithms,
 * Chapter 26 (Neurology, pp. 716-773): the localization, management and
 * vision algorithms, turned into journeys. Shape documented in
 * ./obstetrics.js. Original wording throughout; nothing is copied from the
 * book's vignettes.
 */

const BOOK = 'First Aid Clinical Algorithms';
const ch26 = (page, topic) => ({ src: `${BOOK} — Ch. 26 Neurology, ${topic}`, page });
const reviewed = { checked: '2026-12-10', status: 'draft' };

module.exports = [
  // ── 26-23 Acute monocular vision loss (pilot) ─────────────────────────────
  {
    id: 'neuro-rapd-monocular-loss',
    system: 'neuro2',
    section: '26-23 Acute Monocular Vision Loss',
    concept: 'Afferent pupillary defect and monocular vision loss',
    title: 'One eye, an afferent defect, what next?',
    tags: ['RAPD', 'optic neuritis', 'giant cell arteritis', 'CRAO', 'CRVO'],
    refs: [
      ch26('767-769', 'Acute Monocular Vision Loss'),
      ch26('770-771', 'Visual Field Defects'),
      { src: 'ACR/Vasculitis Foundation Guideline for Giant Cell Arteritis (2021)' },
      { src: 'AHA Scientific Statement: Management of Central Retinal Artery Occlusion (2021)' },
    ],
    review: reviewed,

    l1: {
      book: BOOK, page: '767',
      stem: 'During the swinging flashlight test, both pupils constrict when the light is on the left eye. When the light swings to the right eye, both pupils dilate. Where is the lesion?',
      options: [
        'Right optic nerve',
        'Left optic nerve',
        'Right oculomotor nerve',
        'Dense cataract in the right eye',
        'Optic chiasm',
      ],
      explanation: 'This is a ==relative afferent pupillary defect (RAPD)== in the right eye. Less light signal reaches the brain from that eye, so when the light moves to it, ==both pupils dilate==: the consensual drive falls. The defect is in the ==afferent limb: the optic nerve or a large area of retina==. A CN III lesion is efferent, so that pupil stays large whichever eye is lit. ==Cataracts do not cause an RAPD==, because light still reaches the retina. A chiasm lesion affects both eyes about equally.',
    },

    l2: {
      stem: 'A 29-year-old woman has had blurred vision in her right eye for 3 days. The eye aches when she looks around, and colors look washed out. She has a right RAPD and the fundus looks normal. What does the RAPD with a normal fundus tell you?',
      options: [
        'The right optic nerve is affected behind the globe',
        'A retinal lesion is present but too small to see',
        'The lesion is behind the chiasm, in the optic tract',
        'This is a refractive error that glasses would fix',
        'With a normal fundus the visual loss must be functional',
      ],
      means: 'An RAPD puts the problem in the afferent pathway of that eye. A normal disc and retina mean the damage is further back, in the optic nerve behind the eye (retrobulbar). In optic neuritis the disc looks normal in about two thirds of cases.',
      matters: 'Painful monocular loss with red desaturation in a young woman is optic neuritis, often the first event of multiple sclerosis. It needs an MRI of the brain and orbits with contrast: white-matter lesions predict MS, and IV methylprednisolone speeds recovery.',
      shift: 'Your thinking moves from the eye to the brain. The workup is now about demyelination (MS, and NMO if it is severe or bilateral), not about the retina.',
      rule: 'Monocular loss with an RAPD is in front of the chiasm. The fundus then says retina or nerve: an abnormal retina points to a vascular cause; a normal fundus or a swollen disc points to the optic nerve.',
    },

    l3: {
      case: 'A patient has sudden loss of vision in one eye that has not come back. That eye has a relative afferent pupillary defect.',
      ask: 'What is the best next step?',
      variables: [
        { id: 'who', label: 'Patient', base: 'young', options: [
          { v: 'young', label: '29-year-old woman, eye aches on movement' },
          { v: 'gca', label: '74-year-old, new headache, jaw pain on chewing' },
          { v: 'vasc', label: '68-year-old, hypertension and atrial fibrillation, painless' },
        ] },
        { id: 'fundus', label: 'Fundus', base: 'normal', options: [
          { v: 'normal', label: 'Normal disc and retina' },
          { v: 'swollen', label: 'Swollen optic disc' },
          { v: 'cherry', label: 'Pale retina, cherry-red spot' },
          { v: 'thunder', label: 'Hemorrhages everywhere, dilated veins' },
        ] },
      ],
      choices: [
        { id: 'steroids', label: 'High-dose steroids now, then temporal artery biopsy' },
        { id: 'mri', label: 'MRI brain and orbits with contrast' },
        { id: 'stroke', label: 'Emergent stroke workup (eye stroke)' },
        { id: 'esr', label: 'Urgent ESR and CRP before anything else' },
        { id: 'antivegf', label: 'Ophthalmology: anti-VEGF if macular edema, control risk factors' },
      ],
      rules: [
        { when: { who: 'young', fundus: ['cherry', 'thunder'] }, invalid: 'Pain on eye movement belongs to optic neuritis; retinal artery and vein occlusions are painless. Pairing them would teach a picture you will not see. Try the older patients with this fundus.' },
        { when: { who: 'gca', fundus: 'thunder' }, ambiguous: 'This pairing pulls two ways: the history says giant cell arteritis, the fundus says vein occlusion.',
          why: 'GCA causes ==arterial== ischemia (arteritic AION, CRAO), not vein occlusion. Do not anchor on either clue: ==check ESR and CRP today, and treat as GCA if they are raised or the history is strong==, because the other eye is at stake. The vein occlusion still needs ophthalmology.' },
        { when: { who: 'gca' }, answer: 'steroids',
          why: 'New headache and ==jaw claudication over 50 is giant cell arteritis until proven otherwise==. With vision loss, give ==high-dose steroids now, before the biopsy==: the second eye can go within days, and the biopsy stays positive for about 2 weeks on steroids. ==The fundus does not change this==: a pale swollen disc (arteritic AION), a cherry-red spot (CRAO from arteritis) and even a normal fundus all get steroids first.' },
        { when: { fundus: 'cherry' }, answer: 'stroke',
          why: 'A pale retina with a ==cherry-red spot is central retinal artery occlusion==, which is a ==stroke of the eye==. Without GCA features it is usually embolic (carotid plaque, atrial fibrillation). Send the patient for an ==emergent stroke workup== (brain MRI, carotid and cardiac imaging) at a stroke center, where thrombolysis may be considered. The RAPD here comes from the retina, not the nerve.' },
        { when: { fundus: 'thunder' }, answer: 'antivegf',
          why: 'Widespread hemorrhages with ==dilated, tortuous veins ("blood and thunder") is central retinal vein occlusion==. It needs ophthalmology, ==anti-VEGF injections for macular edema==, and control of hypertension, diabetes and other Virchow-triad risks. It is not managed as an arterial stroke.' },
        { when: { who: 'young' }, answer: 'mri',
          why: 'Painful loss with an RAPD in a young adult is ==optic neuritis==, whether the disc is ==normal (retrobulbar) or swollen (papillitis)==: the fundus finding does not change the plan. ==MRI brain and orbits with contrast== looks for demyelinating lesions that predict MS; IV methylprednisolone shortens the attack.' },
        { when: { who: 'vasc' }, answer: 'esr',
          why: 'Painless optic-nerve loss in an older vascular patient is usually ==nonarteritic ischemic optic neuropathy==, but ==GCA must be excluded first==, because some patients with GCA have no headache or jaw pain. ==ESR and CRP today==: if they are raised, treat as GCA. With a normal disc, posterior ischemia or compression is also possible, so imaging follows.' },
      ],
    },

    l4: {
      stem: 'A 71-year-old woman wakes up unable to see out of her left eye. Over the past 2 weeks she has felt tired, her scalp has been sore when she brushes her hair, and her jaw aches by the end of a meal. Visual acuity is counting fingers on the left and 20/25 on the right. There is a left afferent pupillary defect, and the left optic disc is pale and swollen. Which is the most appropriate next step?',
      options: [
        'Start high-dose glucocorticoids immediately',
        'Temporal artery biopsy, then treatment based on the result',
        'Check ESR and CRP and decide once they are back',
        'MRI of the brain and orbits with gadolinium',
        'Aspirin and carotid duplex ultrasonography',
      ],
      clues: [
        'Age over 50 with scalp tenderness and jaw claudication',
        'Sudden painless monocular loss with an afferent defect',
        'A pale, swollen disc: arteritic ischemic optic neuropathy',
      ],
      reasoning: 'The history is classic for giant cell arteritis, and she has already lost one eye to it. The fellow eye is at real risk over the next days. Steroids go in first; the ESR, CRP and biopsy confirm the diagnosis without delaying treatment.',
      closest: { option: 'Temporal artery biopsy, then treatment based on the result',
        why: 'The biopsy confirms GCA, but waiting for it risks the other eye. It stays diagnostic for about 2 weeks after steroids start, so it is done after treatment, not instead of it.' },
      others: [
        { option: 'Check ESR and CRP and decide once they are back', when: 'Draw them now, but do not wait for them. On their own they guide the decision only when GCA is a possibility rather than the likely diagnosis, as in painless loss in an older patient without the classic history.' },
        { option: 'MRI of the brain and orbits with gadolinium', when: 'The test for optic neuritis: a young adult with pain on eye movement, an RAPD and a normal or swollen disc.' },
        { option: 'Aspirin and carotid duplex ultrasonography', when: 'Part of the workup for embolic events with no GCA features: amaurosis fugax or a retinal artery occlusion with a cherry-red spot in a patient with vascular risk.' },
      ],
      rule: 'Suspected GCA with any visual symptom: treat first, prove it later.',
    },
  },

  // ── 26-1 Weakness / sensory loss: localization ────────────────────────────
  {
    id: 'neuro-weakness-localization',
    system: 'neuro2',
    section: '26-1 Weakness/Sensory Loss',
    concept: 'Localizing weakness: UMN vs LMN',
    title: 'Brain, cord, nerve, junction or muscle?',
    tags: ['upper motor neuron', 'lower motor neuron', 'sensory level', 'localization'],
    refs: [ch26('716', 'Weakness/Sensory Loss'), ch26('721-725', 'Myelopathy'), ch26('719-720', 'Polyneuropathy')],
    review: reviewed,

    l1: {
      book: BOOK, page: '716',
      stem: 'A patient has weakness of the right arm and leg. Which examination finding points to an upper motor neuron lesion rather than a lower motor neuron lesion?',
      options: [
        'Brisk reflexes with an extensor plantar response',
        'Fasciculations in the weak muscles',
        'Marked muscle wasting within weeks',
        'Flaccid tone with absent reflexes',
        'Weakness limited to one peripheral nerve',
      ],
      explanation: '==UMN lesions (brain and spinal cord)== give ==spasticity, hyperreflexia, clonus and a Babinski sign==, with weakness in a pyramidal pattern (arm extensors and leg flexors). ==LMN lesions (anterior horn, nerve)== give ==atrophy, fasciculations, flaccid tone and low reflexes==. One trap: an ==acute== UMN lesion, especially in the cord, can be flaccid and areflexic at first (spinal shock).',
    },

    l2: {
      stem: 'A 54-year-old man has had 3 days of progressive leg weakness and urinary retention. Both legs are weak with brisk knee jerks and upgoing toes. Pinprick is reduced below the umbilicus. His speech, face and eye movements are normal. Where is the lesion?',
      options: [
        'Thoracic spinal cord',
        'Both cerebral hemispheres near the midline',
        'Lumbosacral nerve roots (cauda equina)',
        'Peripheral nerves of both legs',
        'Neuromuscular junction',
      ],
      means: 'UMN signs place the lesion in the brain or cord. A sensory level on the trunk (umbilicus, about T10) and normal face and cranial nerves place it in the cord, at or above that level.',
      matters: 'Acute myelopathy with bladder involvement is an emergency: compression (tumor, abscess, disc) has to be found before the deficit becomes permanent.',
      shift: 'You stop thinking about strokes and start thinking about the spine: emergent MRI of the spine (thoracic, or the whole spine if the level is unclear). A parasagittal brain lesion can also weaken both legs, but it would not give a sensory level.',
      rule: 'UMN weakness with no face or cranial nerve signs is spinal cord. Add face, cranial nerve or cortical signs and the lesion is in the brain.',
    },

    l3: {
      case: 'A patient presents with weakness. You have examined tone, reflexes, sensation and the cranial nerves.',
      ask: 'Where is the lesion?',
      variables: [
        { id: 'motor', label: 'Motor signs', base: 'umn', options: [
          { v: 'umn', label: 'UMN: spastic, brisk, Babinski' },
          { v: 'lmn', label: 'LMN: flaccid, reflexes reduced' },
          { v: 'mixed', label: 'Both: fasciculations and brisk reflexes' },
        ] },
        { id: 'sensory', label: 'Sensation', base: 'level', options: [
          { v: 'none', label: 'Normal' },
          { v: 'level', label: 'Sensory level on the trunk' },
          { v: 'stocking', label: 'Stocking-glove loss' },
        ] },
        { id: 'cn', label: 'Cranial nerves (face, eyes, swallowing)', base: 'spared', options: [
          { v: 'spared', label: 'Normal' }, { v: 'involved', label: 'Involved' },
        ] },
      ],
      choices: [
        { id: 'brain', label: 'Brain (hemisphere or brainstem)' },
        { id: 'cord', label: 'Spinal cord' },
        { id: 'mnd', label: 'Motor neurons (ALS)' },
        { id: 'combined', label: 'Cord and peripheral nerves together' },
        { id: 'nerve', label: 'Peripheral nerves' },
        { id: 'muscle_nmj', label: 'Muscle or neuromuscular junction' },
      ],
      rules: [
        { when: { sensory: 'level', cn: 'involved' }, ambiguous: 'One lesion cannot do this.',
          why: 'A ==sensory level is the cord; cranial nerve signs are the brainstem==. When the findings need two places, think of a ==multifocal disease such as multiple sclerosis or neuromyelitis optica== (or two unrelated problems) and ==image the brain and the whole spine==.' },
        { when: { motor: 'lmn', sensory: 'stocking' }, answer: 'nerve',
          why: 'Flaccid weakness, low reflexes and ==length-dependent sensory loss is polyneuropathy==. Cranial nerve involvement ==does not move it out of the nerves==: facial diplegia is common in Guillain-Barre syndrome.' },
        { when: { motor: 'lmn', sensory: 'level' }, answer: 'cord',
          why: 'The sensory level gives it away. An ==acute cord lesion can be flaccid and areflexic at first (spinal shock)==, and only becomes spastic over days to weeks. Do not let "LMN-looking" signs pull you away from an emergency MRI of the spine.' },
        { when: { motor: 'lmn', sensory: 'none' }, answer: 'muscle_nmj',
          why: 'Pure motor weakness with no sensory loss and no UMN signs sits in the ==muscle or the neuromuscular junction== (typically proximal and symmetric). ==Cranial nerve muscles (ptosis, diplopia, dysphagia) tilt it toward the NMJ== (myasthenia), while a raised CK and muscle pain tilt it toward myopathy. It is the same bucket either way, and the next test (CK, ice-pack test, antibodies) splits it.' },
        { when: { motor: 'mixed', sensory: 'none' }, answer: 'mnd',
          why: '==UMN and LMN signs in the same limbs with normal sensation is ALS==. ==Bulbar involvement fits too==: tongue fasciculations and dysphagia are LMN signs in the brainstem, and they exclude cervical spondylosis as the explanation.' },
        { when: { motor: 'mixed', sensory: 'level' }, answer: 'cord',
          why: 'A cord lesion damages anterior horn cells at its own level (LMN signs there) and the corticospinal tracts below (UMN signs further down). With a sensory level, this mixed picture is still ==the spinal cord==, not ALS, which spares sensation.' },
        { when: { sensory: 'stocking', cn: 'spared', motor: ['umn', 'mixed'] }, answer: 'combined',
          why: 'UMN signs plus stocking-glove sensory loss needs ==the cord and the nerves together==. The classic cause is ==B12 deficiency (subacute combined degeneration)==: dorsal columns and corticospinal tracts, plus a peripheral neuropathy. Check B12 and methylmalonic acid (and copper).' },
        { when: { sensory: 'stocking', cn: 'involved' }, ambiguous: 'This picture is better explained by two problems than by one lesion.',
          why: 'UMN signs with cranial nerve involvement point to the brain, but ==the brain does not cause stocking-glove loss==. The common real-life answer is a ==stroke in a patient who already has diabetic neuropathy==. Localize the new deficit and treat the neuropathy as background.' },
        { when: { motor: 'umn', cn: 'involved' }, answer: 'brain',
          why: 'UMN weakness ==with face, cranial nerve or cortical signs== puts the lesion ==above the foramen magnum==. Crossed signs (cranial nerve on one side, body on the other) or the "6 D\'s" point to the brainstem; aphasia, neglect or field cuts point to a hemisphere.' },
        { when: { motor: 'umn' }, answer: 'cord',
          why: 'UMN weakness ==with normal face and cranial nerves points to the spinal cord==, with or without a sensory level. A hemisphere lesion that weakens a limb usually weakens the face too.' },
      ],
    },

    l4: {
      stem: 'A 63-year-old man has had 6 weeks of tingling feet, unsteadiness in the dark and stiff legs. He had a partial gastrectomy 9 years ago. Examination shows spastic weakness of both legs, brisk knee jerks, absent ankle jerks, extensor plantar responses and loss of vibration and position sense in the feet. Romberg sign is positive. His face, speech and arms are normal. Which test is most likely to confirm the cause?',
      options: [
        'Serum vitamin B12 with methylmalonic acid',
        'MRI of the brain with gadolinium',
        'Serum creatine kinase',
        'Acetylcholine receptor antibodies',
        'Nerve conduction studies alone',
      ],
      clues: [
        'Upgoing toes and brisk knees (cord) with absent ankle jerks (nerve)',
        'Lost vibration and proprioception with a positive Romberg: dorsal columns',
        'Partial gastrectomy: no intrinsic factor, so B12 malabsorption',
      ],
      reasoning: 'He has both cord signs (corticospinal tracts and dorsal columns) and nerve signs, which is the pattern of subacute combined degeneration. After a gastrectomy the obvious cause is B12 deficiency. Methylmalonic acid confirms it when the B12 level is borderline.',
      closest: { option: 'Nerve conduction studies alone',
        why: 'They would show the neuropathy but cannot explain the spasticity, Babinski signs or dorsal column loss, and they do not give the cause.' },
      others: [
        { option: 'MRI of the brain with gadolinium', when: 'For UMN signs with cranial nerve or cortical findings, or relapsing deficits in different places (MS). A spine MRI may show the dorsal column signal in B12 deficiency, but it does not give the cause.' },
        { option: 'Serum creatine kinase', when: 'For proximal, symmetric, purely motor weakness with muscle pain: a myopathy such as polymyositis.' },
        { option: 'Acetylcholine receptor antibodies', when: 'For fatigable weakness with ptosis or diplopia and normal sensation and reflexes: myasthenia gravis.' },
      ],
      rule: 'When the signs need two places (cord and nerve), look for one systemic cause: B12 first, then copper.',
    },
  },

  // ── 26-2 Myopathy / NMJ: MG vs LEMS ────────────────────────────────────────
  {
    id: 'neuro-mg-lems',
    system: 'neuro2',
    section: '26-2 Myopathy/Neuromuscular Junction',
    concept: 'Myasthenia gravis vs Lambert-Eaton',
    title: 'Worse with effort, or better?',
    tags: ['myasthenia gravis', 'Lambert-Eaton', 'myasthenic crisis', 'thymoma'],
    refs: [ch26('717-718', 'Myopathy/Neuromuscular Junction')],
    review: reviewed,

    l1: {
      book: BOOK, page: '718',
      stem: 'A 31-year-old woman has drooping eyelids and double vision that get worse through the day. Holding an ice pack over her eyelids for 2 minutes improves the ptosis. What is the mechanism of her disease?',
      options: [
        'Antibodies against postsynaptic acetylcholine receptors',
        'Antibodies against presynaptic voltage-gated calcium channels',
        'Toxin blocking acetylcholine release from the nerve terminal',
        'Inflammation of muscle fibers by CD8 T cells',
        'Demyelination of the oculomotor nerves',
      ],
      explanation: '==Myasthenia gravis== is caused by antibodies to the ==postsynaptic acetylcholine receptor==. Weakness is ==fatigable== (worse with use and at the end of the day), and it starts in the ==eyes and bulbar muscles==. ==Cold improves transmission== by slowing acetylcholinesterase, which is why the ice-pack test works. Look for a ==thymoma== on CT of the chest.',
    },

    l2: {
      stem: 'A 68-year-old smoker has had 3 months of difficulty climbing stairs and a dry mouth. Grip strength is weak at first but improves after 10 seconds of sustained effort. Knee jerks are absent at rest and appear after brief exercise. What does the improvement with effort tell you?',
      options: [
        'The defect is presynaptic, too little acetylcholine is released',
        'Postsynaptic receptors are being blocked by antibodies',
        'The weakness comes from inflammation inside the muscle',
        'The motor neurons are degenerating',
        'The weakness is functional because effort changes it',
      ],
      means: 'Repeated firing builds up calcium in the nerve terminal and releases more acetylcholine. Improvement with effort (facilitation) means the problem is too little release: Lambert-Eaton, with antibodies to presynaptic calcium channels.',
      matters: 'About half of cases are paraneoplastic, usually from small cell lung cancer, and the weakness can appear before the tumor is found. Dry mouth and other autonomic symptoms, low reflexes and a smoker fit.',
      shift: 'The workup becomes a cancer hunt: CT of the chest (and repeat surveillance if negative), voltage-gated calcium channel antibodies, and an incremental response on repetitive nerve stimulation. Treating the tumor improves the weakness.',
      rule: 'Myasthenia gets worse with use; Lambert-Eaton gets better with use. A worse-with-use picture sends you to CT chest for thymoma; a better-with-use picture sends you to CT chest for small cell cancer.',
    },

    l3: {
      case: 'A patient has proximal weakness with no sensory loss.',
      ask: 'What is the best next step?',
      variables: [
        { id: 'course', label: 'With repeated effort the weakness', base: 'worse', options: [
          { v: 'worse', label: 'Gets worse (fatigable ptosis, diplopia)' },
          { v: 'better', label: 'Improves (reflexes return after exercise)' },
        ] },
        { id: 'breath', label: 'Breathing', base: 'ok', options: [
          { v: 'ok', label: 'Normal' }, { v: 'failing', label: 'Short of breath, vital capacity falling' },
        ] },
        { id: 'drug', label: 'New medicine this week', base: 'none', options: [
          { v: 'none', label: 'None' }, { v: 'gent', label: 'IV gentamicin for a UTI' },
        ] },
      ],
      choices: [
        { id: 'airway', label: 'ICU, protect the airway (intubate early), then IVIG or plasmapheresis' },
        { id: 'stopdrug', label: 'Stop the drug and monitor closely' },
        { id: 'mg', label: 'AChR antibodies, CT chest for thymoma, pyridostigmine' },
        { id: 'lems', label: 'Calcium channel antibodies and CT chest for small cell cancer' },
        { id: 'steroids_only', label: 'High-dose oral prednisone as the first step' },
      ],
      rules: [
        { when: { breath: 'failing' }, answer: 'airway',
          why: 'A falling vital capacity is a ==crisis, whatever the diagnosis==. The ==airway comes first== (ICU, early elective intubation, often before the patient looks distressed). For myasthenic crisis add ==IVIG or plasmapheresis== and remove triggers. Respiratory failure is rarer in Lambert-Eaton, but it gets the same first step.' },
        { when: { drug: 'gent' }, answer: 'stopdrug',
          why: '==Aminoglycosides impair neuromuscular transmission== and can unmask or worsen ==both myasthenia and Lambert-Eaton==, as can fluoroquinolones, magnesium and beta-blockers. Stop the drug, choose another antibiotic and ==watch the vital capacity==. The diagnosis does not change this step.' },
        { when: { course: 'worse' }, answer: 'mg',
          why: 'Fatigable weakness that starts in the eyes is ==myasthenia gravis==. Confirm it with ==AChR antibodies== (single-fiber EMG if they are negative), get a ==CT of the chest for thymoma==, and treat symptoms with ==pyridostigmine==.' },
        { when: { course: 'better' }, answer: 'lems',
          why: 'Improvement with effort is ==Lambert-Eaton==. Confirm it with ==voltage-gated calcium channel antibodies== and look for ==small cell lung cancer==. Treatment is 3,4-diaminopyridine, plus treating the tumor.' },
      ],
    },

    l4: {
      stem: 'A 34-year-old woman with myasthenia gravis on pyridostigmine is two days out from a laparoscopic appendectomy. She now has trouble swallowing her saliva, her voice is weak, and she can count to only 12 in one breath. Oxygen saturation is 96% on room air, and she is not visibly distressed. Forced vital capacity is 14 mL/kg. Which is the most appropriate next step?',
      options: [
        'Admit to the ICU and intubate electively',
        'Increase the dose of pyridostigmine',
        'Start high-dose oral prednisone',
        'Give supplemental oxygen by face mask and reassess in an hour',
        'Arrange urgent thymectomy',
      ],
      clues: [
        'Known myasthenia, with surgery as the trigger',
        'Bulbar weakness: she cannot handle her own secretions',
        'FVC 14 mL/kg (below 20 mL/kg) with normal oxygen saturation',
      ],
      reasoning: 'This is a myasthenic crisis. In neuromuscular respiratory failure the saturation stays normal until late, so decisions are made on vital capacity and inspiratory force, not on oximetry. Secure the airway in the ICU, then start IVIG or plasmapheresis and remove triggers.',
      closest: { option: 'Increase the dose of pyridostigmine',
        why: 'More cholinesterase inhibitor increases secretions and can cause a cholinergic crisis. It does not protect a failing airway, and pyridostigmine is often held while the patient is intubated.' },
      others: [
        { option: 'Start high-dose oral prednisone', when: 'Steroids are part of long-term treatment. Started at a high dose in crisis they can make weakness worse for the first week, so they are introduced cautiously once IVIG or plasmapheresis is under way.' },
        { option: 'Give supplemental oxygen by face mask and reassess in an hour', when: 'Oxygen helps hypoxemic failure such as pneumonia. Here the problem is pump weakness, and a normal saturation is false reassurance.' },
        { option: 'Arrange urgent thymectomy', when: 'An elective operation for patients with a thymoma, or for generalized AChR-positive myasthenia in adults under about 65. It is never done during a crisis.' },
      ],
      rule: 'In neuromuscular weakness, watch the vital capacity and inspiratory force, not the oxygen saturation. An FVC below 20 mL/kg means the airway comes first.',
    },
  },

  // ── 26-3 Polyneuropathy: Guillain-Barre ───────────────────────────────────
  {
    id: 'neuro-guillain-barre',
    system: 'neuro2',
    section: '26-3 Polyneuropathy',
    concept: 'Guillain-Barre syndrome',
    title: 'Ascending weakness: treat, watch, or intubate?',
    tags: ['Guillain-Barre', 'albuminocytologic dissociation', 'IVIG', 'NIF'],
    refs: [ch26('719-720', 'Polyneuropathy'), { src: 'AAN Practice Parameter: Immunotherapy for Guillain-Barre syndrome (2003, reaffirmed)' }],
    review: reviewed,

    l1: {
      book: BOOK, page: '720',
      stem: 'Two weeks after a diarrheal illness, a 35-year-old man develops weakness that has climbed from his feet to his thighs over 4 days. Reflexes are absent. Which cerebrospinal fluid finding is expected?',
      options: [
        'High protein with a normal white cell count',
        'High white cell count with low glucose',
        'Oligoclonal bands with a high IgG index',
        'Xanthochromia with many red cells',
        'Completely normal CSF in every case',
      ],
      explanation: '==Guillain-Barre syndrome== is ==autoimmune demyelination of peripheral nerves== after an infection, classically ==Campylobacter jejuni== (molecular mimicry). It gives ==ascending, symmetric, areflexic weakness==. The CSF shows ==albuminocytologic dissociation: high protein, normal cell count==. It can be normal in the first week, so a normal early tap does not exclude it.',
    },

    l2: {
      stem: 'A patient with Guillain-Barre syndrome has a negative inspiratory force of -22 cm H2O, down from -45 cm H2O yesterday. He says his breathing feels fine and his oxygen saturation is 98%. What does the falling NIF mean?',
      options: [
        'His diaphragm is weakening and respiratory failure is coming',
        'He is anxious and taking shallow breaths',
        'Fluid is building up in his lungs',
        'The disease is improving, because the value is less negative',
        'The result is unreliable while his oxygen saturation is normal',
      ],
      means: 'NIF (also called MIP) measures how hard the respiratory muscles can pull. A value weaker than about -30 cm H2O, or a vital capacity below 20 mL/kg, means the pump is failing.',
      matters: 'In neuromuscular disease oxygen saturation and blood gases stay normal until just before collapse. Waiting for hypoxia means an emergency intubation in a patient who may also have unstable autonomic function.',
      shift: 'The question stops being "IVIG or plasmapheresis?" and becomes "where, and when do we secure the airway?" He needs the ICU and planned (elective) intubation.',
      rule: 'Follow the numbers, not the saturation. The 20-30-40 rule (VC below 20 mL/kg, NIF weaker than -30, expiratory pressure below 40) predicts the need for ventilation.',
    },

    l3: {
      case: 'A patient has Guillain-Barre syndrome confirmed by CSF and nerve conduction studies.',
      ask: 'What is the best management now?',
      variables: [
        { id: 'resp', label: 'Respiratory numbers', base: 'ok', options: [
          { v: 'ok', label: 'VC 45 mL/kg, NIF -50' }, { v: 'low', label: 'VC 15 mL/kg, NIF -20' },
        ] },
        { id: 'walk', label: 'Function', base: 'cannot', options: [
          { v: 'walks', label: 'Still walks unaided' }, { v: 'cannot', label: 'Cannot walk 10 meters' },
        ] },
        { id: 'time', label: 'Time since weakness began', base: 'early', options: [
          { v: 'early', label: '5 days, still worsening' }, { v: 'late', label: '6 weeks, now improving' },
        ] },
      ],
      choices: [
        { id: 'icu', label: 'ICU, elective intubation, plus IVIG or plasmapheresis' },
        { id: 'ivig', label: 'IVIG or plasmapheresis, with serial VC and NIF' },
        { id: 'monitor', label: 'Admit and monitor VC and NIF; immunotherapy optional' },
        { id: 'rehab', label: 'Rehabilitation; immunotherapy no longer helps' },
        { id: 'steroids', label: 'High-dose IV methylprednisolone' },
      ],
      rules: [
        { when: { resp: 'low', time: 'early' }, answer: 'icu',
          why: 'VC under 20 mL/kg and NIF weaker than -30 mean ==impending respiratory failure==. Go to the ICU for an ==elective intubation== before a crash, and ==start IVIG or plasmapheresis==, because he is still within the window where they help. About a quarter of patients need ventilation.' },
        { when: { resp: 'low', time: 'late' }, ambiguous: 'An unusual pairing: weak respiratory numbers in a patient who is otherwise recovering.',
          why: 'Recovery usually starts in the muscles that weakened last, so a stuck VC at 6 weeks is ==not a reason to give immunotherapy again== (it helps only in the first 2-4 weeks). It is a reason to keep ventilatory support and to ask whether this is something else, such as ==CIDP (a relapsing or progressive course past 8 weeks)== or a complication like pneumonia.' },
        { when: { time: 'late' }, answer: 'rehab',
          why: 'IVIG and plasmapheresis ==speed recovery only when started early (within about 2-4 weeks)==. At 6 weeks and improving, the job is ==rehabilitation==, pain control and prevention of DVT and pressure sores. Most patients recover well.' },
        { when: { walk: 'cannot' }, answer: 'ivig',
          why: 'Unable to walk 10 meters within the first 2 weeks is the classic indication for ==IVIG or plasmapheresis== (equally effective; do not combine them). Keep measuring ==VC and NIF== several times a day, and watch for autonomic swings in heart rate and blood pressure. ==Steroids do not help== Guillain-Barre syndrome.' },
        { when: { walk: 'walks' }, answer: 'monitor',
          why: 'Mild, still-walking disease is where the evidence for immunotherapy is weakest. ==Admit and monitor VC and NIF==, because many patients worsen over the first days, and treat if they lose the ability to walk or their respiratory numbers fall. Many centers treat early if weakness is progressing.' },
      ],
    },

    l4: {
      stem: 'A 42-year-old woman has had 5 days of tingling hands and feet followed by leg weakness, and she now needs help to stand. Three weeks ago she had a febrile diarrheal illness. Both legs and arms are weak, reflexes are absent throughout, and she has mild bilateral facial weakness. Vital capacity is 38 mL/kg and NIF is -48 cm H2O. Lumbar puncture shows protein 92 mg/dL and 2 white cells/uL. Which is the most appropriate treatment?',
      options: [
        'Intravenous immunoglobulin',
        'High-dose intravenous methylprednisolone',
        'Elective intubation in the ICU',
        'Oral prednisone with a slow taper',
        'Azithromycin for Campylobacter',
      ],
      clues: [
        'Ascending symmetric weakness with areflexia after a diarrheal illness',
        'High CSF protein with a normal cell count',
        'Cannot stand, still within 2 weeks; respiratory numbers are safe',
      ],
      reasoning: 'This is Guillain-Barre syndrome with loss of walking, which is the indication for immunotherapy. IVIG (or plasmapheresis) shortens the illness. Her vital capacity and NIF are still safe, so she needs close monitoring, not a tube.',
      closest: { option: 'Elective intubation in the ICU',
        why: 'Right if her VC fell below 20 mL/kg or her NIF became weaker than -30, or if she could not protect her airway. With VC 38 and NIF -48 she needs monitoring several times a day, but not ventilation yet.' },
      others: [
        { option: 'High-dose intravenous methylprednisolone', when: 'Used for acute attacks of MS, optic neuritis or transverse myelitis. Steroids do not improve Guillain-Barre syndrome.' },
        { option: 'Oral prednisone with a slow taper', when: 'A treatment for CIDP, the chronic form that progresses or relapses for more than 8 weeks. It is not used for acute Guillain-Barre syndrome.' },
        { option: 'Azithromycin for Campylobacter', when: 'Treats Campylobacter diarrhea that is severe or still going on. By the time the neuropathy appears the infection has passed, and antibiotics do not change the immune attack.' },
      ],
      rule: 'Guillain-Barre syndrome: treat with IVIG or plasmapheresis if the patient cannot walk within the first 2 weeks, and decide on intubation by the VC and NIF, never by the saturation.',
    },
  },

  // ── 26-4 Myelopathy: cord syndromes (three-layer journey) ─────────────────
  {
    id: 'neuro-cord-syndromes',
    system: 'neuro2',
    section: '26-4 Myelopathy',
    concept: 'Spinal cord syndromes',
    title: 'Which tracts are gone?',
    tags: ['anterior cord', 'central cord', 'Brown-Sequard', 'cauda equina', 'conus medullaris'],
    refs: [ch26('721-725', 'Myelopathy')],
    review: reviewed,
    // No Algorithm Lab: each syndrome is a fixed anatomical pattern. Switching
    // tracts on and off would only rename the same table, so the journey
    // stays at three layers.

    l1: {
      book: BOOK, page: '721',
      stem: 'After repair of a thoracoabdominal aortic aneurysm, a patient cannot move his legs and cannot feel pinprick or temperature below the umbilicus. Vibration and joint position sense in his toes are normal. Which spinal cord syndrome is this?',
      options: [
        'Anterior cord syndrome',
        'Central cord syndrome',
        'Brown-Sequard syndrome',
        'Subacute combined degeneration',
        'Tabes dorsalis',
      ],
      explanation: 'The ==anterior spinal artery== supplies the front two thirds of the cord: the ==corticospinal and spinothalamic tracts== (and the anterior horns). Losing it gives ==paralysis and loss of pain and temperature below the level, with dorsal columns spared==. Aortic surgery and aneurysm rupture are classic causes. Early on the legs are flaccid and areflexic; they become spastic weeks later.',
    },

    l2: {
      stem: 'A 72-year-old man with cervical spondylosis falls forward and hits his chin. He can walk, but his hands are much weaker than his legs, and he has burning in both arms. There is no fracture. What does the arm-greater-than-leg weakness tell you?',
      options: [
        'The injury is in the center of the cervical cord',
        'The lesion is in both motor cortices',
        'Both brachial plexuses have been stretched',
        'Only the front of the cord has been damaged',
        'He has injured one side of the cord',
      ],
      means: 'In the corticospinal tract the arm fibers run nearest the center of the cord and the leg (and sacral) fibers run on the outside. A lesion in the middle of the cord hits the arms first and spares the legs.',
      matters: 'This is central cord syndrome, typically from neck hyperextension on a narrow, arthritic canal in older adults. He needs the neck immobilized and MRI, even though the x-ray shows no fracture.',
      shift: 'You stop thinking about bilateral plexus or nerve injury and start managing a spinal cord injury: C-spine immobilization, MRI, and a spine surgery opinion on decompression.',
      rule: 'Arms worse than legs after hyperextension in an older patient is central cord syndrome. A cape of lost pain and temperature without trauma is a syrinx, the slow version of the same central lesion.',
    },

    l4: {
      stem: 'A 26-year-old man is stabbed in the back. On examination his left leg is weak, with a left extensor plantar response, and he has lost vibration and joint position sense in his left foot. Pinprick and temperature sensation are reduced in his right leg from just below the umbilicus. Where is the lesion?',
      options: [
        'Left half of the thoracic spinal cord',
        'Right half of the thoracic spinal cord',
        'Anterior two thirds of the thoracic cord',
        'Center of the cervical cord',
        'Left lumbosacral nerve roots',
      ],
      clues: [
        'Penetrating injury that can cut one side of the cord',
        'Ipsilateral weakness and loss of vibration and position sense (tracts that cross high or in the brainstem)',
        'Contralateral loss of pain and temperature (tract that crosses within 1-2 levels of entry)',
      ],
      reasoning: 'The corticospinal tract and dorsal columns cross in the brainstem, so cutting them in the cord affects the same side. The spinothalamic tract crosses near where the nerve enters, so it affects the opposite side. Left weakness and left proprioceptive loss with right pain and temperature loss means the left half of the cord, at a thoracic level (Brown-Sequard syndrome).',
      closest: { option: 'Right half of the thoracic spinal cord',
        why: 'The side with the pain and temperature loss is the side opposite the lesion. The motor and dorsal column loss are on the same side as the lesion.' },
      others: [
        { option: 'Anterior two thirds of the thoracic cord', when: 'Bilateral weakness and bilateral pain and temperature loss below the level, with vibration and position sense spared. Typical after aortic surgery.' },
        { option: 'Center of the cervical cord', when: 'Arms weaker than legs after neck hyperextension in an older adult with spondylosis.' },
        { option: 'Left lumbosacral nerve roots', when: 'Asymmetric LMN weakness, saddle anesthesia, lost ankle reflexes and bladder dysfunction below L2 (cauda equina). It does not cause a Babinski sign or a crossed sensory level.' },
      ],
      rule: 'Motor and proprioceptive loss on one side with pain and temperature loss on the other means a hemicord lesion, on the side of the motor loss.',
    },
  },

  // ── 26-6 Stroke management (signature lab) ────────────────────────────────
  {
    id: 'neuro-acute-stroke',
    system: 'neuro2',
    section: '26-6 Stroke Management',
    concept: 'Acute ischemic stroke: reperfusion',
    title: 'Clock, clot, contraindication',
    tags: ['tPA', 'thrombectomy', 'large vessel occlusion', 'last known well'],
    refs: [
      ch26('730-732', 'Stroke Management'),
      { src: 'AHA/ASA Guidelines for the Early Management of Patients With Acute Ischemic Stroke (2019 update)' },
    ],
    review: reviewed,

    l1: {
      book: BOOK, page: '730',
      stem: 'A 66-year-old man is brought in 40 minutes after his wife saw his face droop and his right arm go weak. His fingerstick glucose is 112 mg/dL. Which test must be done before any decision about thrombolysis?',
      options: [
        'Non-contrast CT of the head',
        'MRI of the brain with diffusion-weighted imaging',
        'Coagulation studies and platelet count',
        'Transthoracic echocardiography',
        'Carotid duplex ultrasonography',
      ],
      explanation: 'The one thing that must be excluded before thrombolysis is ==hemorrhage==, and the fastest test for it is a ==non-contrast head CT== (usually with a CT angiogram to look for a large vessel occlusion). An ==early ischemic CT is often normal==, so a normal scan supports thrombolysis rather than ruling out stroke. ==Labs should not delay tPA== unless there is a reason to suspect a bleeding disorder or anticoagulant use. Check glucose first, because hypoglycemia can mimic a stroke.',
    },

    l2: {
      stem: 'A woman went to bed well at 10 pm and woke at 6 am with aphasia and right-sided weakness. She is seen at 6:30 am. Her husband says, "She was fine when I saw her at 10." What does that tell you about the stroke onset time?',
      options: [
        'Onset counts from 10 pm, when she was last known well',
        'Onset counts from 6 am, when the symptoms were found',
        'Onset counts from 6:30 am, when she was first examined',
        'Onset is the midpoint of the night',
        'Onset time does not matter if the CT is normal',
      ],
      means: 'The clock starts at the last time the patient was known to be normal, not when the deficit was noticed. For a wake-up stroke, that is when she went to sleep.',
      matters: 'At 8.5 hours she is outside the 4.5-hour IV thrombolysis window, so she cannot have tPA on the clock alone (MRI DWI-FLAIR mismatch can sometimes allow it). She may still be a thrombectomy candidate up to 24 hours if she has a large vessel occlusion and favorable imaging.',
      shift: 'Your focus moves from "give tPA fast" to "find the clot": CT angiography for a large vessel occlusion decides everything now.',
      rule: 'Time is "last known well". Under 4.5 hours: think thrombolysis. Up to 24 hours with a large vessel occlusion: think thrombectomy.',
    },

    l3: {
      case: 'A 70-year-old has acute aphasia and right-sided weakness. Glucose is normal and the head CT shows no bleeding.',
      ask: 'What is the best reperfusion decision?',
      variables: [
        { id: 'lkw', label: 'Last known well', base: 'early', options: [
          { v: 'early', label: '2 hours ago' }, { v: 'mid', label: '10 hours ago' }, { v: 'late', label: '30 hours ago' },
        ] },
        { id: 'lvo', label: 'CT angiogram', base: 'yes', options: [
          { v: 'yes', label: 'Left MCA (M1) occlusion' }, { v: 'no', label: 'No large vessel occlusion' },
        ] },
        { id: 'risk', label: 'Bleeding risk', base: 'none', options: [
          { v: 'none', label: 'None' },
          { v: 'inr', label: 'On warfarin, INR 2.6' },
          { v: 'bp', label: 'BP 205/118, otherwise eligible' },
        ] },
      ],
      choices: [
        { id: 'lyse', label: 'IV thrombolysis' },
        { id: 'lyse_evt', label: 'IV thrombolysis and mechanical thrombectomy' },
        { id: 'evt', label: 'Mechanical thrombectomy alone' },
        { id: 'bp_first', label: 'Lower BP below 185/110 first, then reperfuse' },
        { id: 'none', label: 'No reperfusion: antithrombotic and secondary prevention' },
      ],
      rules: [
        { when: { lkw: 'late' }, answer: 'none',
          why: 'Beyond ==24 hours== from last known well, neither IV thrombolysis nor thrombectomy is standard. ==Neither the clot nor the bleeding risk changes that==. Management is supportive (permissive hypertension, glucose 140-180, swallow screen) plus an etiology workup and secondary prevention.' },
        { when: { risk: 'bp', lkw: 'early' }, answer: 'bp_first',
          why: 'BP above ==185/110 is a contraindication to tPA until it is lowered== (labetalol or nicardipine). Once it is below that, give the thrombolysis, then keep it ==below 180/105== afterwards. ==With an LVO, thrombectomy follows==, and the same BP target applies before the procedure.' },
        { when: { risk: 'bp', lvo: 'yes' }, answer: 'bp_first',
          why: 'At 10 hours tPA is off the table, but an ==LVO still makes her a thrombectomy candidate (6-24 hours with favorable imaging)==. Bring the BP ==to 185/110 or below before the procedure==, then take her to the angiography suite.' },
        { when: { risk: 'inr', lvo: 'yes' }, answer: 'evt',
          why: 'An ==INR above 1.7 rules out IV thrombolysis== (as do therapeutic heparin or DOAC use), but ==thrombectomy is mechanical== and remains an option for an LVO within 24 hours. The clock decides only whether tPA was ever possible.' },
        { when: { risk: 'inr' }, answer: 'none',
          why: 'Without a large vessel occlusion there is nothing for thrombectomy to remove, and ==an INR of 2.6 rules out tPA==. Manage the stroke supportively and plan secondary prevention, including how her anticoagulation is managed.' },
        { when: { lkw: 'early', lvo: 'yes' }, answer: 'lyse_evt',
          why: 'Within ==4.5 hours with no contraindication, give IV thrombolysis==, and do not wait to see whether it works: ==an LVO goes straight on to thrombectomy== as well (giving both beats either alone).' },
        { when: { lkw: 'early' }, answer: 'lyse',
          why: 'Within ==4.5 hours of last known well== with no contraindication, give ==IV thrombolysis== (alteplase or tenecteplase). There is no large vessel occlusion, so there is nothing for thrombectomy to remove.' },
        { when: { lvo: 'yes' }, answer: 'evt',
          why: 'At 10 hours she is outside the tPA window, but ==an LVO with favorable perfusion imaging can be treated with thrombectomy up to 24 hours== (DAWN and DEFUSE-3 criteria). Give aspirin if no reperfusion is done.' },
        { when: {}, answer: 'none',
          why: 'Outside 4.5 hours with no LVO, ==no reperfusion therapy== applies. Give ==aspirin (within 24-48 hours)==, allow permissive hypertension up to 220/120 for the first days, and work up the cause (telemetry, echo, vessel imaging).' },
      ],
    },

    l4: {
      stem: 'A 74-year-old man with atrial fibrillation who takes apixaban (last dose 3 hours ago) develops sudden left hemiplegia, left-sided neglect and gaze deviation to the right. He was last known well 90 minutes ago. Blood pressure is 172/96 mm Hg and glucose 128 mg/dL. Non-contrast CT shows no hemorrhage; CT angiography shows occlusion of the proximal right middle cerebral artery. Which is the most appropriate next step?',
      options: [
        'Mechanical thrombectomy',
        'IV alteplase followed by thrombectomy',
        'IV alteplase alone',
        'Andexanet alfa, then IV alteplase',
        'Aspirin 325 mg and admission to the stroke unit',
      ],
      clues: [
        'Apixaban taken 3 hours ago: a recent DOAC dose',
        'Last known well 90 minutes ago, proximal MCA occlusion',
        'BP below 185/110, so blood pressure is not the barrier',
      ],
      reasoning: 'He is inside the time window, but a DOAC taken in the last 48 hours rules out IV thrombolysis. Thrombectomy is mechanical, so anticoagulation does not stop it, and a proximal MCA occlusion is exactly what it treats. Take him straight to thrombectomy.',
      closest: { option: 'IV alteplase followed by thrombectomy',
        why: 'This would be the answer for the same patient without the apixaban. A DOAC within 48 hours (unless specific levels are normal) is a contraindication to thrombolysis.' },
      others: [
        { option: 'IV alteplase alone', when: 'For an eligible patient within 4.5 hours with no large vessel occlusion.' },
        { option: 'Andexanet alfa, then IV alteplase', when: 'Never as a route to thrombolysis. Reversal agents are for anticoagulant-associated bleeding, such as an intracerebral hemorrhage on apixaban.' },
        { option: 'Aspirin 325 mg and admission to the stroke unit', when: 'For an ischemic stroke with no reperfusion option: outside the windows, or no occlusion and a contraindication to tPA.' },
      ],
      rule: 'A contraindication to thrombolysis is not a contraindication to thrombectomy. If there is a large vessel occlusion within 24 hours, pull the clot.',
    },
  },

  // ── 26-15 Secondary headache ──────────────────────────────────────────────
  {
    id: 'neuro-secondary-headache',
    system: 'neuro2',
    section: '26-15 Secondary Headache',
    concept: 'Thunderclap headache and meningitis: CT, LP, antibiotics',
    title: 'Which comes first: CT, LP or antibiotics?',
    tags: ['subarachnoid hemorrhage', 'xanthochromia', 'meningitis', 'herniation risk'],
    refs: [
      ch26('750-752', 'Secondary Headache'),
      { src: 'IDSA Practice Guidelines for the Management of Bacterial Meningitis (2004)' },
      { src: 'AHA/ASA Guideline for the Management of Aneurysmal Subarachnoid Hemorrhage (2023)' },
    ],
    review: reviewed,

    l1: {
      book: BOOK, page: '750',
      stem: 'A 48-year-old woman developed the worst headache of her life while lifting a box. It peaked within seconds. Which is the first test?',
      options: [
        'Non-contrast CT of the head',
        'Lumbar puncture',
        'MRI of the brain with gadolinium',
        'Erythrocyte sedimentation rate',
        'Cerebral angiography',
      ],
      explanation: 'A ==thunderclap headache (maximal at onset)== is ==subarachnoid hemorrhage until proven otherwise==. The first test is a ==non-contrast head CT==, which shows blood in the sulci and cisterns and is most sensitive in the first 6 hours. If the CT is normal, ==lumbar puncture looks for xanthochromia==. If either is positive, CT angiography finds the aneurysm.',
    },

    l2: {
      stem: 'A patient with a thunderclap headache that began 14 hours ago has a normal head CT. The lumbar puncture shows xanthochromia, with red cells that do not fall from tube 1 to tube 4. What does the xanthochromia mean?',
      options: [
        'Blood has been in the CSF for hours, so this is not a traumatic tap',
        'The needle hit a vessel and the result can be ignored',
        'There is bacterial meningitis with red cell breakdown',
        'The patient has idiopathic intracranial hypertension',
        'It is normal CSF color in older adults',
      ],
      means: 'Xanthochromia is yellow CSF from bilirubin made as red cells break down, which takes about 2-12 hours. A traumatic tap is fresh blood that clears from the first tube to the last and is not yellow.',
      matters: 'A CT is less sensitive for SAH as the hours pass, so a normal CT after 6 hours does not rule it out. Xanthochromia confirms a real bleed, and the 24-hour risk of rebleeding is high.',
      shift: 'The plan becomes aneurysm care: CT angiography, BP control (systolic below about 160), reversal of any antithrombotics, nimodipine to prevent vasospasm, and neurosurgery or interventional radiology to coil or clip.',
      rule: 'A normal CT is not the end of the workup for a thunderclap headache after 6 hours. Do an LP and look for xanthochromia.',
    },

    l3: {
      case: 'An adult arrives in the emergency department with a severe headache.',
      ask: 'What is the best next step?',
      variables: [
        { id: 'type', label: 'Headache', base: 'thunder', options: [
          { v: 'thunder', label: 'Thunderclap, no fever' }, { v: 'fever', label: 'Fever and a stiff neck' },
        ] },
        { id: 'risk', label: 'Herniation-risk features', base: 'low', options: [
          { v: 'low', label: 'None: alert, no focal signs' },
          { v: 'high', label: 'New seizure, papilledema or a focal deficit' },
        ] },
        { id: 'ct', label: 'Head CT', base: 'none', options: [
          { v: 'none', label: 'Not done yet' }, { v: 'normal', label: 'Done: normal' },
        ] },
      ],
      choices: [
        { id: 'ct', label: 'Non-contrast head CT' },
        { id: 'lp', label: 'Lumbar puncture now' },
        { id: 'abx_ct', label: 'Blood cultures and empiric antibiotics, then CT, then LP' },
        { id: 'mri', label: 'MRI brain with gadolinium' },
        { id: 'home', label: 'Analgesia and discharge' },
      ],
      rules: [
        { when: { type: 'thunder', ct: 'none' }, answer: 'ct',
          why: 'A ==thunderclap headache gets a non-contrast CT first==, whatever the other findings. Herniation-risk features ==do not change the first step==; they make the CT more urgent.' },
        { when: { type: 'thunder', ct: 'normal' }, answer: 'lp',
          why: 'A normal CT does not end the workup: ==LP for xanthochromia== picks up the SAHs the CT misses, especially after 6 hours. The CT has already excluded a mass, so the herniation risk features no longer stop the LP. If the LP is clear, CT or MR angiography and venography look for vasoconstriction syndrome, dissection or venous sinus thrombosis.' },
        { when: { type: 'fever', risk: 'high', ct: 'none' }, answer: 'abx_ct',
          why: 'Suspected bacterial meningitis with ==a seizure, papilledema, a focal deficit, immunocompromise or reduced consciousness needs a CT before the LP== because of herniation risk. ==Antibiotics cannot wait for the scan==: take blood cultures, give ==ceftriaxone + vancomycin (+ ampicillin if older or immunocompromised) with dexamethasone==, then scan, then tap.' },
        { when: { type: 'fever' }, answer: 'lp',
          why: 'Fever and meningism with ==no herniation-risk features (or with a normal CT already done)== means ==LP now==, ideally before antibiotics so cultures are useful, but ==never delaying antibiotics== beyond a few minutes. If there is any delay, give antibiotics first.' },
      ],
    },

    l4: {
      stem: 'A 23-year-old college student is brought in with 12 hours of fever, headache and vomiting. Temperature is 39.6 C, she is drowsy but answers questions, and her neck is stiff. She had a brief generalized seizure in the ambulance. She has a petechial rash on her legs. Which is the most appropriate next step?',
      options: [
        'Blood cultures, then IV ceftriaxone, vancomycin and dexamethasone',
        'Lumbar puncture, then antibiotics based on the Gram stain',
        'Non-contrast head CT, then lumbar puncture, then antibiotics',
        'MRI of the brain with gadolinium',
        'IV acyclovir and EEG monitoring',
      ],
      clues: [
        'Fever, neck stiffness and drowsiness: bacterial meningitis',
        'A new seizure: a herniation-risk feature, so CT before LP',
        'Petechial rash: meningococcus, which kills in hours',
      ],
      reasoning: 'She needs a CT before the LP because of the seizure, but the scan must not delay antibiotics. Blood cultures, then empiric antibiotics and dexamethasone go in immediately. The CT and LP follow, and cultures taken soon after the first dose often still grow.',
      closest: { option: 'Non-contrast head CT, then lumbar puncture, then antibiotics',
        why: 'The order of the tests is right, but putting antibiotics last costs the hours that decide outcome in meningococcal disease. Treat first, image second.' },
      others: [
        { option: 'Lumbar puncture, then antibiotics based on the Gram stain', when: 'Right for suspected meningitis with no herniation-risk features: alert, no seizure, no papilledema, no focal deficit and not immunocompromised. Even then, empiric antibiotics start without waiting for the Gram stain.' },
        { option: 'MRI of the brain with gadolinium', when: 'For suspected brain abscess, encephalitis detail or a mass lesion once she is stable. It is too slow for an emergency.' },
        { option: 'IV acyclovir and EEG monitoring', when: 'Added for HSV encephalitis (personality change, temporal lobe signs, focal seizures). Here it would be an add-on to antibacterial cover, not a substitute.' },
      ],
      rule: 'If the LP will be delayed by a CT, give antibiotics before the CT. In suspected meningitis the antibiotics never wait.',
    },
  },

  // ── 26-19 Vertigo ─────────────────────────────────────────────────────────
  {
    id: 'neuro-vertigo',
    system: 'neuro2',
    section: '26-19 Vertigo',
    concept: 'Peripheral vs central vertigo',
    title: 'Timing, hearing, and the dangerous signs',
    tags: ['BPPV', 'Meniere disease', 'vestibular neuritis', 'labyrinthitis', 'posterior circulation stroke'],
    refs: [ch26('758-760', 'Dizziness and Vertigo')],
    review: reviewed,

    l1: {
      book: BOOK, page: '760',
      stem: 'A 52-year-old woman has had brief attacks of room-spinning vertigo for 3 weeks. Each lasts under a minute and comes on when she rolls over in bed or looks up at a shelf. Her hearing is normal. Which test reproduces it?',
      options: [
        'Dix-Hallpike maneuver',
        'Head impulse test',
        'Weber and Rinne tests',
        'Romberg test',
        'Caloric testing with cold water',
      ],
      explanation: '==Benign paroxysmal positional vertigo== happens when ==otoliths come loose into a semicircular canal== (usually the posterior canal). It causes ==seconds-long vertigo triggered by head position== with ==no hearing loss==. The ==Dix-Hallpike maneuver== reproduces it with a burst of torsional upbeating nystagmus. It is treated with a ==repositioning maneuver (Epley)==, not medication.',
    },

    l2: {
      stem: 'A 61-year-old man with hypertension has had constant vertigo for 8 hours. His nystagmus beats left when he looks left and right when he looks right, and he cannot walk without support. The head impulse test is normal. What does the direction-changing nystagmus tell you?',
      options: [
        'The cause is central, in the brainstem or cerebellum',
        'This is vestibular neuritis affecting both ears',
        'It is benign positional vertigo of the horizontal canal',
        'It shows how severe a peripheral lesion is',
        'It is a side effect of the vertigo medication',
      ],
      means: 'A peripheral lesion gives nystagmus that beats in one direction only, whichever way the patient looks. Nystagmus that changes direction with gaze, or is purely vertical, is central.',
      matters: 'Together with a normal head impulse test (a peripheral lesion gives an abnormal one) and severe imbalance, this is a cerebellar or brainstem stroke until proven otherwise. A cerebellar infarct can swell and compress the brainstem.',
      shift: 'This is no longer a case of vertigo needing meclizine. It is acute stroke management: MRI with diffusion imaging (CT often misses posterior fossa strokes), vessel imaging, and the stroke pathway.',
      rule: 'HINTS points to a central cause if any of these are present: a normal head impulse test, direction-changing nystagmus, or skew deviation.',
    },

    l3: {
      case: 'A patient complains of room-spinning vertigo.',
      ask: 'What is the most likely diagnosis?',
      variables: [
        { id: 'time', label: 'Timing', base: 'secs', options: [
          { v: 'secs', label: 'Seconds, set off by head position' },
          { v: 'hours', label: 'Attacks lasting minutes to hours' },
          { v: 'days', label: 'Continuous for days' },
        ] },
        { id: 'hearing', label: 'Hearing', base: 'normal', options: [
          { v: 'normal', label: 'Normal' }, { v: 'loss', label: 'One-sided hearing loss and tinnitus' },
        ] },
        { id: 'neuro', label: 'Other signs', base: 'none', options: [
          { v: 'none', label: 'None' }, { v: 'central', label: 'Vertical nystagmus, diplopia or ataxia' },
        ] },
      ],
      choices: [
        { id: 'bppv', label: 'BPPV' },
        { id: 'meniere', label: 'Meniere disease' },
        { id: 'neuritis', label: 'Vestibular neuritis' },
        { id: 'labyr', label: 'Labyrinthitis' },
        { id: 'central', label: 'Central cause: stroke workup and MRI' },
      ],
      rules: [
        { when: { neuro: 'central' }, answer: 'central',
          why: '==Vertical nystagmus, diplopia, dysarthria or limb ataxia are central signs== and ==override the timing and hearing clues==. Think vertebrobasilar TIA or stroke (or MS, or a tumor if it is slowly progressive) and get an ==MRI with diffusion imaging==. Note that a stroke of the labyrinthine (AICA) territory can also cause sudden hearing loss.' },
        { when: { time: 'secs', hearing: 'normal' }, answer: 'bppv',
          why: '==Seconds-long, position-triggered vertigo with normal hearing is BPPV==. Confirm with the ==Dix-Hallpike maneuver== and treat with the ==Epley maneuver==.' },
        { when: { time: 'secs', hearing: 'loss' }, ambiguous: 'BPPV does not cause hearing loss, so this picture needs a second explanation.',
          why: 'Either it is ==two problems== (BPPV in someone with existing hearing loss, which is common with age) or it is ==not BPPV==. Get ==audiometry==. ==Unilateral sensorineural loss that is new or progressive needs an MRI of the internal auditory canals== for a vestibular schwannoma.' },
        { when: { time: 'hours', hearing: 'loss' }, answer: 'meniere',
          why: '==Recurrent attacks lasting minutes to hours, with fluctuating low-frequency hearing loss, tinnitus and ear fullness, is Meniere disease== (too much endolymph). Treat with ==salt and caffeine restriction==, then diuretics if needed.' },
        { when: { time: 'hours', hearing: 'normal' }, ambiguous: 'The timing alone cannot separate the two main causes; the history decides.',
          why: 'Recurrent attacks lasting minutes to hours with normal hearing and a normal exam is usually ==vestibular migraine (a history of migraine, photophobia)==. In an ==older patient with vascular risk factors, think vertebrobasilar TIA== and investigate urgently. Ask about migraine and vascular risks before you label it.' },
        { when: { time: 'days', hearing: 'normal' }, answer: 'neuritis',
          why: '==Continuous vertigo for days after a viral illness, with normal hearing and an abnormal head impulse test, is vestibular neuritis==. Steroids early and ==vestibular rehabilitation== help.' },
        { when: { time: 'days', hearing: 'loss' }, answer: 'labyr',
          why: 'The same continuous viral picture ==plus hearing loss is labyrinthitis==: the cochlea is involved too. ==Hearing is what separates it from vestibular neuritis==.' },
      ],
    },

    l4: {
      stem: 'A 58-year-old man with type 2 diabetes and hypertension developed constant vertigo, vomiting and unsteadiness 6 hours ago. He has no hearing loss. Gaze-evoked nystagmus beats right on right gaze and left on left gaze. The head impulse test shows no corrective saccade. On cover testing his right eye sits slightly higher than his left. He cannot stand without support. Which is the most appropriate next step?',
      options: [
        'MRI of the brain with diffusion-weighted imaging',
        'Epley maneuver',
        'Oral prednisone and vestibular rehabilitation',
        'Meclizine and discharge with follow-up',
        'Audiometry and MRI of the internal auditory canals as an outpatient',
      ],
      clues: [
        'Direction-changing nystagmus, a normal head impulse test and skew deviation',
        'Cannot stand: severe truncal ataxia',
        'Vascular risk factors, so posterior circulation stroke is likely',
      ],
      reasoning: 'All three HINTS findings point to a central cause, which here is a posterior circulation stroke. CT is insensitive in the posterior fossa, so MRI with diffusion imaging is the test, along with stroke care. An early CT that looks normal should not reassure you.',
      closest: { option: 'Oral prednisone and vestibular rehabilitation',
        why: 'Right for vestibular neuritis, which gives continuous vertigo too. But neuritis has an abnormal head impulse test, one-direction nystagmus and no skew, and patients can usually still walk.' },
      others: [
        { option: 'Epley maneuver', when: 'For BPPV: seconds-long positional attacks with a positive Dix-Hallpike maneuver.' },
        { option: 'Meclizine and discharge with follow-up', when: 'Short-term relief for a confirmed peripheral cause. Sending home a central cause is the classic dangerous mistake.' },
        { option: 'Audiometry and MRI of the internal auditory canals as an outpatient', when: 'For gradually progressive unilateral sensorineural hearing loss with imbalance, which suggests a vestibular schwannoma.' },
      ],
      rule: 'Constant vertigo with any central HINTS sign, or with inability to walk, needs an MRI with diffusion imaging. A normal early CT does not exclude a posterior circulation stroke.',
    },
  },

  // ── 26-20 Seizures ────────────────────────────────────────────────────────
  {
    id: 'neuro-seizure-status',
    system: 'neuro2',
    section: '26-20 Seizures',
    concept: 'Seizure first steps and status epilepticus',
    title: 'Five minutes, the glucose, and the history',
    tags: ['status epilepticus', 'lorazepam', 'first seizure', 'hypoglycemia'],
    refs: [ch26('761-762', 'Seizures'), { src: 'American Epilepsy Society Guideline: Treatment of Convulsive Status Epilepticus (2016)' }],
    review: reviewed,

    l1: {
      book: BOOK, page: '762',
      stem: 'How long must a convulsive seizure last (or recur without recovery between seizures) before it is treated as status epilepticus?',
      options: [
        '5 minutes',
        '30 seconds',
        '2 minutes',
        '15 minutes',
        '30 minutes',
      ],
      explanation: 'Most seizures stop within ==1-3 minutes==. A seizure lasting ==5 minutes or more==, or ==two seizures without return to baseline== between them, is ==status epilepticus== and needs treatment now. The older 30-minute definition is when permanent damage becomes likely, not when to start. First line is an ==IV benzodiazepine (lorazepam)== (or IM midazolam if there is no line), followed by a ==second-line IV antiseizure drug (fosphenytoin, valproate or levetiracetam)==.',
    },

    l2: {
      stem: 'A 45-year-old man has a generalized tonic-clonic seizure and is drowsy for 40 minutes afterwards. His serum lactate is 6.8 mmol/L right after the seizure and 1.4 mmol/L two hours later. What does the high lactate mean?',
      options: [
        'Intense muscle activity during the seizure, and it clears on its own',
        'He is in septic shock and needs broad-spectrum antibiotics',
        'He has mesenteric ischemia and needs CT angiography',
        'He has metformin toxicity and needs dialysis',
        'The seizure was psychogenic rather than epileptic',
      ],
      means: 'A generalized convulsion is extreme muscle work, so anaerobic metabolism raises lactate briefly. It clears within a couple of hours as the muscles recover.',
      matters: 'It is a supporting clue that a real generalized seizure happened (along with lateral tongue biting, incontinence and post-ictal confusion). A lactate that falls is reassuring; one that stays high calls for a search for sepsis or poor perfusion.',
      shift: 'Do not chase a sepsis workup because of a post-ictal lactate. Instead, look for why he seized: glucose, sodium, calcium, magnesium, toxicology, drug levels, and imaging if this is his first seizure.',
      rule: 'A transient lactate rise after a convulsion is expected. A persistent rise is not, so repeat it.',
    },

    l3: {
      case: 'An adult has a generalized tonic-clonic seizure.',
      ask: 'What is the best next step?',
      variables: [
        { id: 'dur', label: 'Duration', base: 'short', options: [
          { v: 'short', label: '2 minutes, now post-ictal' },
          { v: 'long', label: '6 minutes and still seizing' },
        ] },
        { id: 'hx', label: 'History', base: 'first', options: [
          { v: 'first', label: 'First ever seizure' }, { v: 'known', label: 'Known epilepsy on levetiracetam' },
        ] },
        { id: 'glu', label: 'Fingerstick glucose', base: 'normal', options: [
          { v: 'normal', label: '104 mg/dL' }, { v: 'low', label: '34 mg/dL' },
        ] },
      ],
      choices: [
        { id: 'dextrose', label: 'IV thiamine and dextrose' },
        { id: 'benzo', label: 'IV lorazepam now, then a loading dose of an antiseizure drug' },
        { id: 'workup', label: 'Labs and toxicology, then MRI and EEG; no drug yet' },
        { id: 'level', label: 'Check adherence and drug level, look for a trigger' },
        { id: 'phenytoin', label: 'Start oral phenytoin for life' },
      ],
      rules: [
        { when: { glu: 'low' }, answer: 'dextrose',
          why: 'A glucose of 34 is the cause, and ==dextrose is the treatment==. Benzodiazepines will not stop a hypoglycemic seizure for long. Give ==thiamine with or before the glucose== if malnutrition or alcohol use is possible. ==Duration and history don\'t change this first step==; if the seizure continues after the glucose is corrected, treat it as status.' },
        { when: { dur: 'long' }, answer: 'benzo',
          why: 'Six minutes and still seizing is ==status epilepticus==. Give an ==IV benzodiazepine now==, followed by a ==second-line drug (fosphenytoin, valproate or levetiracetam)==. The history matters later (a low drug level, a new lesion), but ==not for the first dose==.' },
        { when: { hx: 'first' }, answer: 'workup',
          why: 'A single unprovoked seizure that has stopped needs a search for a cause: ==glucose, sodium, calcium, magnesium, toxicology, then MRI brain and EEG==. Most patients are ==not started on a drug after one seizure== unless the MRI or EEG shows a high recurrence risk.' },
        { when: { hx: 'known' }, answer: 'level',
          why: 'A breakthrough seizure in known epilepsy is usually ==missed doses, poor sleep, alcohol, infection or a new interacting drug==. Check adherence and the drug level, adjust the dose, and look for the trigger. A full workup for a first seizure is not needed unless something has changed.' },
      ],
    },

    l4: {
      stem: 'A 29-year-old man with epilepsy is brought in by ambulance, seizing. His partner says he has been convulsing on and off for 15 minutes without waking in between. Paramedics gave intramuscular midazolam 10 minutes ago. On arrival he is still having generalized tonic-clonic activity. Fingerstick glucose is 96 mg/dL, and IV access has been obtained. Which is the most appropriate next step?',
      options: [
        'A second dose of benzodiazepine, then an IV antiseizure drug',
        'Intubate and start a propofol infusion immediately',
        'Urgent non-contrast CT of the head',
        'Check his levetiracetam level and wait for it',
        'IV dextrose and thiamine',
      ],
      clues: [
        'Seizures without recovery between them: status epilepticus',
        'One benzodiazepine dose given, still seizing',
        'Normal glucose, so there is no metabolic quick fix',
      ],
      reasoning: 'Status epilepticus is treated in timed steps. A benzodiazepine dose can be repeated once, and then a second-line IV drug (fosphenytoin, valproate or levetiracetam) is loaded without waiting. Anesthetic infusions and intubation are the third step if seizures continue.',
      closest: { option: 'Intubate and start a propofol infusion immediately',
        why: 'This is the third step, for seizures that continue despite a benzodiazepine and a second-line drug (refractory status), or for airway failure. Jumping to it skips a step that works in many patients.' },
      others: [
        { option: 'Urgent non-contrast CT of the head', when: 'After the seizure is controlled, to look for a structural cause (trauma, bleeding, a new lesion), especially if it is a first seizure, there are focal signs or he does not recover.' },
        { option: 'Check his levetiracetam level and wait for it', when: 'For a single breakthrough seizure that has stopped. It never delays treatment of ongoing status.' },
        { option: 'IV dextrose and thiamine', when: 'For a seizure with a low fingerstick glucose. Here the glucose is 96.' },
      ],
      rule: 'Status epilepticus: benzodiazepine (repeat once), then a second-line IV drug, then anesthesia. Check the glucose at the start.',
    },
  },

  // ── 26-22 Diplopia: CN III palsy ──────────────────────────────────────────
  {
    id: 'neuro-cn3-palsy',
    system: 'neuro2',
    section: '26-22 Diplopia',
    concept: 'Oculomotor nerve palsy: the pupil rule',
    title: 'Is the pupil in or out?',
    tags: ['CN III palsy', 'PComm aneurysm', 'microvascular', 'diplopia'],
    refs: [ch26('764-766', 'Diplopia')],
    review: reviewed,

    l1: {
      book: BOOK, page: '764',
      stem: 'A patient has binocular double vision. Her right eye rests down and out, the right lid droops, and she cannot move the eye up, down or inward. Which cranial nerve is affected?',
      options: [
        'Right oculomotor nerve (CN III)',
        'Right trochlear nerve (CN IV)',
        'Right abducens nerve (CN VI)',
        'Medial longitudinal fasciculus',
        'Right facial nerve (CN VII)',
      ],
      explanation: '==CN III== supplies the medial, superior and inferior rectus, the inferior oblique, the ==levator palpebrae== and the ==pupillary constrictor==. When it is lost, the lateral rectus (VI) and superior oblique (IV) are unopposed, so the eye sits ==down and out==, with ==ptosis== and sometimes a ==dilated pupil==. Diplopia that goes away when either eye is covered is ==binocular==, which means misalignment of the eyes rather than a problem inside one eye.',
    },

    l2: {
      stem: 'A 69-year-old woman with poorly controlled diabetes wakes with double vision and a drooping right eyelid. The right eye is down and out, but both pupils are 3 mm and react briskly. What does the normal pupil tell you?',
      options: [
        'The nerve is ischemic in its core, so a compressing aneurysm is unlikely',
        'An aneurysm is pressing on the nerve and needs urgent imaging',
        'The lesion must be in the midbrain nucleus',
        'This is myasthenia gravis rather than a nerve palsy',
        'The pupil fibers have already recovered',
      ],
      means: 'The pupil fibers run on the outside of CN III. Something pressing from outside (an aneurysm, uncal herniation) hits them early, giving a blown pupil. Diabetic or hypertensive microvascular ischemia damages the core of the nerve and leaves those outer fibers alone.',
      matters: 'A pupil-sparing, complete CN III palsy in an older vascular patient is usually microvascular and gets better over 2-3 months. A blown pupil means posterior communicating artery aneurysm until proven otherwise, which can rupture.',
      shift: 'Your attention turns to risk factors and follow-up (glucose, BP, antiplatelet, re-examination). Image if the palsy is partial, the patient is young, there is pain beyond mild aching, the pupil becomes involved, or it does not improve.',
      rule: 'A blown pupil means compression, so image emergently. A spared pupil with vascular risk factors and a complete palsy is usually ischemic; watch it and treat the risks.',
    },

    l3: {
      case: 'A patient has a new right CN III palsy: the eye is down and out with ptosis.',
      ask: 'What is the best next step?',
      variables: [
        { id: 'pupil', label: 'Right pupil', base: 'spared', options: [
          { v: 'spared', label: 'Normal, reactive' }, { v: 'blown', label: 'Dilated, unreactive' },
        ] },
        { id: 'pain', label: 'Headache', base: 'none', options: [
          { v: 'none', label: 'None or mild ache' }, { v: 'thunder', label: 'Sudden, worst ever' },
        ] },
        { id: 'who', label: 'Patient', base: 'vasc', options: [
          { v: 'vasc', label: '70 years old, diabetes and hypertension' },
          { v: 'young', label: '32 years old, no vascular risk factors' },
        ] },
      ],
      choices: [
        { id: 'image', label: 'Emergent CT or MR angiography for an aneurysm' },
        { id: 'ischemic', label: 'Control vascular risks, antiplatelet, re-examine' },
        { id: 'acetylcholine', label: 'AChR antibodies and an ice-pack test' },
        { id: 'lp', label: 'Lumbar puncture for opening pressure' },
      ],
      rules: [
        { when: { pupil: 'blown' }, answer: 'image',
          why: 'A ==blown pupil means compression== of the outer pupillary fibers: a ==PComm aneurysm== until proven otherwise. ==Age and risk factors don\'t matter here==. Get ==CTA or MRA now==, and if there is a thunderclap headache, assume it has bled (SAH).' },
        { when: { pain: 'thunder' }, answer: 'image',
          why: 'A ==sudden worst-ever headache with a CN III palsy is an aneurysm until proven otherwise==, ==even with a spared pupil==, because the pupil may become involved hours later. Image the vessels now.' },
        { when: { who: 'young' }, answer: 'image',
          why: 'A young patient ==has no microvascular explanation==, so a spared pupil is not reassuring. ==Image the vessels and the brain== (aneurysm, mass, demyelination, inflammation).' },
        { when: {}, answer: 'ischemic',
          why: 'Older, vascular risk factors, painless or mildly aching, complete palsy, ==spared pupil: microvascular ischemia==. ==Control glucose and BP, give an antiplatelet, re-examine== within days (the pupil must stay normal), and expect recovery in about 3 months. Image if it does not recover.' },
      ],
    },

    l4: {
      stem: 'A 46-year-old woman has had a severe right retro-orbital headache for 2 days and now sees double. Her right upper lid droops, the right eye is deviated down and out, and the right pupil is 6 mm and sluggish compared with 3 mm on the left. She is alert, with no neck stiffness and no other neurologic deficits. Blood pressure is 148/90 mm Hg. Which is the most appropriate next step?',
      options: [
        'CT angiography of the head',
        'Aspirin and blood pressure control with re-examination in 1 week',
        'Lumbar puncture for opening pressure',
        'Acetylcholine receptor antibody testing',
        'Temporal artery biopsy',
      ],
      clues: [
        'Pupil involved: compression of the outer pupillary fibers',
        'Retro-orbital headache',
        'Middle-aged, with no diabetes to blame',
      ],
      reasoning: 'A painful CN III palsy with pupil involvement is an enlarging posterior communicating artery aneurysm until proven otherwise. It can rupture at any time, so vessel imaging is emergent, and a positive result goes to coiling or clipping.',
      closest: { option: 'Aspirin and blood pressure control with re-examination in 1 week',
        why: 'Right for a pupil-sparing, complete palsy in an older diabetic or hypertensive patient. A dilated pupil rules that path out.' },
      others: [
        { option: 'Lumbar puncture for opening pressure', when: 'For a CN VI palsy with papilledema and headache: raised intracranial pressure (a false localizing sign), as in idiopathic intracranial hypertension.' },
        { option: 'Acetylcholine receptor antibody testing', when: 'For fatigable ptosis and variable diplopia with normal pupils. Myasthenia never affects the pupil.' },
        { option: 'Temporal artery biopsy', when: 'For a cranial nerve palsy in a patient over 50 with jaw claudication, scalp tenderness or a raised ESR.' },
      ],
      rule: 'If the pupil is involved, image the vessels now.',
    },
  },

  // ── 26-24 Visual field defects ────────────────────────────────────────────
  {
    id: 'neuro-visual-fields',
    system: 'neuro2',
    section: '26-24 Visual Field Defects',
    concept: 'Localizing visual field defects',
    title: 'Map the field, find the lesion',
    tags: ['bitemporal hemianopia', 'homonymous hemianopia', 'quadrantanopia', 'macular sparing'],
    refs: [ch26('770-771', 'Visual Field Defects')],
    review: reviewed,

    l1: {
      book: BOOK, page: '771',
      stem: 'A 38-year-old woman has stopped menstruating and keeps bumping into door frames on both sides. On confrontation testing she misses the outer half of the visual field in each eye. Where is the lesion?',
      options: [
        'Optic chiasm',
        'Left optic tract',
        'Both optic nerves',
        'Occipital cortex',
        'Right temporal lobe',
      ],
      explanation: 'The ==nasal retinal fibers cross at the optic chiasm==, and they carry the ==temporal visual fields==. A midline lesion there, classically a ==pituitary adenoma== pressing up from below, causes ==bitemporal hemianopia==. Her amenorrhea suggests a ==prolactinoma==. The next steps are an ==MRI of the sella== and pituitary hormone tests.',
    },

    l2: {
      stem: 'A 74-year-old woman cannot see anything to her left in either eye after a stroke, yet she reads the central lines of the eye chart normally. What does the preserved central vision tell you?',
      options: [
        'The occipital pole is spared by a posterior cerebral artery stroke',
        'The lesion is in the optic chiasm',
        'The lesion is in the left optic tract',
        'The stroke is in the frontal eye field',
        'Both eyes have retinal disease',
      ],
      means: 'A defect on the same side in both eyes (homonymous) is behind the chiasm. Sparing of the center (macular sparing) points to the occipital cortex. The occipital pole, where central vision is processed, often gets collateral supply from the middle cerebral artery, so a posterior cerebral artery stroke can spare it.',
      matters: 'This localizes the stroke to the right posterior cerebral artery territory. That means looking at the posterior circulation (vertebral and basilar arteries, a cardiac source) and checking whether she can drive safely.',
      shift: 'You are now thinking about the posterior circulation rather than the carotids, and about an occipital infarct rather than a tumor or a lesion in front of the chiasm.',
      rule: 'Monocular loss is in front of the chiasm, bitemporal loss is at the chiasm, and homonymous loss is behind it. Macular sparing means the occipital cortex.',
    },

    l3: {
      case: 'A patient notices part of their vision is missing. Formal visual field testing maps the defect.',
      ask: 'Where is the lesion?',
      variables: [
        { id: 'eyes', label: 'Pattern', base: 'homonymous', options: [
          { v: 'one', label: 'One eye only' },
          { v: 'bitemporal', label: 'Outer half of each eye (bitemporal)' },
          { v: 'homonymous', label: 'Same side in both eyes (homonymous)' },
        ] },
        { id: 'extent', label: 'How much of that half', base: 'whole', options: [
          { v: 'whole', label: 'The whole half' }, { v: 'upper', label: 'Upper quarter' }, { v: 'lower', label: 'Lower quarter' },
        ] },
        { id: 'macula', label: 'Central (macular) vision', base: 'lost', options: [
          { v: 'lost', label: 'Also lost' }, { v: 'spared', label: 'Spared' },
        ] },
      ],
      choices: [
        { id: 'prechiasm', label: 'Retina or optic nerve of that eye' },
        { id: 'chiasm', label: 'Optic chiasm' },
        { id: 'tract', label: 'Optic tract (or complete radiation)' },
        { id: 'temporal', label: 'Temporal lobe (Meyer loop)' },
        { id: 'parietal', label: 'Parietal lobe radiations' },
        { id: 'occipital', label: 'Occipital cortex' },
      ],
      rules: [
        { when: { eyes: 'one' }, answer: 'prechiasm',
          why: 'A defect in ==one eye only is in front of the chiasm==: the retina or the optic nerve. ==The shape and central involvement don\'t move it==. They only suggest the cause (an altitudinal defect points to ischemic optic neuropathy or retinal artery branch occlusion, and a central scotoma to optic neuritis). Look for an RAPD and examine the fundus.' },
        { when: { eyes: 'bitemporal' }, answer: 'chiasm',
          why: 'Bitemporal loss means the ==crossing nasal fibers at the chiasm==, whatever its extent. ==Superior quadrants first suggests compression from below (pituitary adenoma); inferior quadrants first suggests compression from above (craniopharyngioma)==. Get an MRI of the sella.' },
        { when: { eyes: 'homonymous', extent: 'whole', macula: 'spared' }, answer: 'occipital',
          why: 'A complete homonymous hemianopia ==with macular sparing is the occipital cortex==, typically a ==posterior cerebral artery stroke==, because the pole gets MCA collateral supply.' },
        { when: { eyes: 'homonymous', extent: 'whole' }, answer: 'tract',
          why: 'A complete homonymous hemianopia including the center means the ==whole pathway behind the chiasm on the opposite side== is cut: classically the ==optic tract==, or the complete radiation in a large MCA stroke or tumor. ==Look for other deficits== (hemiparesis, aphasia or neglect) to separate them.' },
        { when: { eyes: 'homonymous', macula: 'spared' }, ambiguous: 'A quadrant defect with the center spared can come from two places.',
          why: 'The radiations (the ==temporal lobe for the upper quadrant, the parietal lobe for the lower==) or the ==occipital cortex== on one bank of the calcarine fissure can each produce it. ==Associated signs decide==: aphasia, seizures or fever (abscess) point to the temporal lobe; neglect or sensory loss points to the parietal lobe; isolated vision loss points to the occipital lobe. MRI settles it.' },
        { when: { eyes: 'homonymous', extent: 'upper' }, answer: 'temporal',
          why: 'Homonymous ==upper quadrant ("pie in the sky")== is the ==Meyer loop in the opposite temporal lobe==. Common causes are a temporal tumor, abscess (after mastoiditis) or an MCA inferior-division stroke.' },
        { when: { eyes: 'homonymous', extent: 'lower' }, answer: 'parietal',
          why: 'Homonymous ==lower quadrant ("pie on the floor")== is the ==parietal radiations in the opposite hemisphere==, often an MCA superior-division stroke or a parietal tumor.' },
      ],
    },

    l4: {
      stem: 'Ten days after a left mastoidectomy, a 53-year-old man has fever, a worsening headache and difficulty finding words. Temperature is 38.9 C. When asked to count fingers, he misses those held up and to the right in both eyes; the rest of his fields are full. Strength is normal. Where is the lesion most likely to be?',
      options: [
        'Left temporal lobe',
        'Left parietal lobe',
        'Right temporal lobe',
        'Optic chiasm',
        'Left occipital pole',
      ],
      clues: [
        'Right upper quadrant in both eyes: a homonymous superior quadrantanopia',
        'Word-finding difficulty: the dominant (left) hemisphere',
        'Recent mastoid surgery and fever: spread of infection to the adjacent temporal lobe',
      ],
      reasoning: 'The Meyer loop fibers carrying the opposite upper quadrant run through the temporal lobe. A right upper homonymous defect means the left temporal lobe, which fits an abscess spreading from the left mastoid and the language difficulty.',
      closest: { option: 'Left parietal lobe',
        why: 'The parietal radiations carry the lower quadrant ("pie on the floor"). The left side is right, but the quadrant is wrong.' },
      others: [
        { option: 'Right temporal lobe', when: 'Would cause a left upper homonymous quadrantanopia. Each hemisphere sees the opposite half of the field.' },
        { option: 'Optic chiasm', when: 'Causes bitemporal loss, often starting in the upper quadrants when a pituitary adenoma presses from below.' },
        { option: 'Left occipital pole', when: 'Damages central vision on the right side (a homonymous central scotoma), and is not linked to this pattern of fever and aphasia.' },
      ],
      rule: 'For each field defect, ask how many eyes, which halves, and which quadrant. Upper quadrants map to the temporal lobe and lower quadrants to the parietal lobe.',
    },
  },
];

// Curriculum coverage for Ch. 26: which algorithm sections have journeys,
// and which are still to write.
module.exports.INVENTORY = {
  system: 'neuro2',
  sections: [
    { id: '26-1 Weakness/Sensory Loss', journeys: ['neuro-weakness-localization'], todo: [] },
    { id: '26-2 Myopathy/Neuromuscular Junction', journeys: ['neuro-mg-lems'], todo: ['Polymyositis vs inclusion body myositis'] },
    { id: '26-3 Polyneuropathy', journeys: ['neuro-guillain-barre'], todo: ['Length-dependent neuropathy workup'] },
    { id: '26-4 Myelopathy', journeys: ['neuro-cord-syndromes'], todo: ['Cauda equina vs conus medullaris', 'MS vs NMO'] },
    { id: '26-5 Stroke Syndrome', journeys: [], todo: ['MCA, ACA, lacunar and Wallenberg localization'] },
    { id: '26-6 Stroke Management', journeys: ['neuro-acute-stroke'], todo: ['Secondary prevention by etiology'] },
    { id: '26-7 Coma', journeys: [], todo: ['Epidural vs subdural hematoma', 'Raised ICP management'] },
    { id: '26-8 Altered Mental Status', journeys: [], todo: ['Delirium vs dementia vs pseudodementia', 'Wernicke encephalopathy'] },
    { id: '26-10 Dementia', journeys: [], todo: ['Reversible causes and NPH'] },
    { id: '26-11 Neurodegenerative Movement Disorders', journeys: [], todo: ['Parkinson disease vs Parkinson-plus'] },
    { id: '26-12 Hyperkinetic Disorders', journeys: [], todo: ['Chorea: Huntington, Wilson, Sydenham'] },
    { id: '26-13 Tremor', journeys: [], todo: ['Rest vs action vs intention tremor'] },
    { id: '26-14 Gait', journeys: [], todo: ['L5 radiculopathy vs peroneal neuropathy'] },
    { id: '26-15 Secondary Headache', journeys: ['neuro-secondary-headache'], todo: ['Idiopathic intracranial hypertension'] },
    { id: '26-16 Brain Tumors', journeys: [], todo: ['Ring-enhancing lesion by immune status'] },
    { id: '26-17 Primary Headache Disorders', journeys: [], todo: ['Migraine abortive vs prophylaxis', 'Cluster headache'] },
    { id: '26-19 Vertigo', journeys: ['neuro-vertigo'], todo: [] },
    { id: '26-20 Seizures', journeys: ['neuro-seizure-status'], todo: ['Absence vs focal seizures in children'] },
    { id: '26-22 Diplopia', journeys: ['neuro-cn3-palsy'], todo: ['CN VI palsy and raised ICP', 'INO'] },
    { id: '26-23 Acute Monocular Vision Loss', journeys: ['neuro-rapd-monocular-loss'], todo: ['Acute angle-closure glaucoma'] },
    { id: '26-24 Visual Field Defects', journeys: ['neuro-visual-fields'], todo: [] },
    { id: '26-25 Chronic Vision Loss', journeys: [], todo: ['Glaucoma vs macular degeneration vs cataract'] },
  ],
};
