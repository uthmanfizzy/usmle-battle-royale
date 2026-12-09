'use strict';

// Inner Circle · Challenge · Neurology · Eye (notes pp. 897-921).
// Row shape: see ../../challenge.js (NBME-level standard, Dec 2026).

module.exports = [
  {
    c: "sympathetic-ophthalmia", topic: "Sympathetic ophthalmia", page: 903, kind: "complication",
    stem: "A 34-year-old man comes to the clinic because of floaters and blurred vision in his right eye for 5 days. Six weeks ago a metal shard penetrated his left eye at work. The wound was repaired the same day, he completed a course of antibiotics, and vision in that eye has stayed at light perception. He has had no new injury and no fever.\nHe now has mild aching and photophobia in both eyes. He wears no contact lenses and has no history of eye disease, diabetes or HIV.\nRight eye: acuity 20/60, mild ciliary flush, cells in the anterior chamber, vitreous haze and several pale yellow choroidal spots.\nLeft eye: similar anterior chamber cells and vitreous haze behind a healed corneal scar.\nIntraocular pressure is normal in both eyes.",
    options: ["Sympathetic ophthalmia", "Endophthalmitis spreading to the other eye", "Retinal detachment in the right eye", "Toxoplasma chorioretinitis", "Glaucoma induced by corticosteroid drops"],
    why: [
      "Endophthalmitis would be likely if the injured eye became painful with hypopyon days after the wound; it does not cross to the fellow eye.",
      "Detachment would fit if flashes and a spreading curtain appeared with an elevated retina, not inflammation in both eyes.",
      "Toxoplasmosis typically shows a single focal scar with overlying vitritis in one eye.",
      "Steroid-induced glaucoma causes raised pressure with gradual field loss, not floaters and anterior chamber cells.",
    ],
    near: 1,
    closest: "Infection after a penetrating injury is a real risk, so endophthalmitis is tempting. But the injured eye has been quiet for weeks, there is no hypopyon or fever, and the new inflammation is in the uninjured eye. Bilateral panuveitis weeks after a one-sided penetrating injury is sympathetic ophthalmia.",
    steps: [
      "Penetrating injury to one eye six weeks ago.",
      "Now inflammation (cells, vitritis, choroidal spots) in both eyes, including the uninjured one.",
      "No fever, pain or hypopyon to suggest infection.",
      "Delayed hypersensitivity to hidden eye antigens exposed by the injury affects the healthy eye.",
    ],
    reason: "Sympathetic ophthalmia is bilateral panuveitis after a unilateral penetrating injury. It is caused by delayed hypersensitivity to hidden antigens released from the injured eye, which then attacks the spared eye.",
    clue: "Inflammation in the uninjured eye weeks after penetrating trauma to the other.",
    noise: [
      "The metal shard matters for imaging choice, but not for this diagnosis.",
      "Normal pressure argues against steroid glaucoma.",
    ],
    take: "Uveitis in the spared eye after a penetrating injury = sympathetic ophthalmia.",
  },
  {
    c: "alkali-before-acuity", topic: "Chemical eye injury", page: 898, kind: "priority",
    stem: "A 42-year-old construction worker is brought to the emergency department 15 minutes after wet cement mix splashed into his face while he was pouring a slab. He rubbed his eyes and a coworker poured a bottle of drinking water over them in the truck. He also has a 3-cm laceration on his forehead that is oozing slowly.\nHe is in severe pain, has his left eye squeezed shut and cannot tolerate light. His last tetanus booster was 12 years ago.\nBlood pressure is 158/94 mm Hg and pulse is 104/min. He is alert and oriented.\nThe left eyelids are swollen and grey particles are visible in the lower fornix. The conjunctiva is chemosed and the cornea looks hazy. The right eye appears normal.",
    options: ["Topical anesthetic and saline irrigation now", "Measure visual acuity in both eyes", "Fluorescein examination of the left cornea", "Tetanus booster and suture the laceration", "CT of the orbits for a foreign body"],
    why: [
      "Acuity is normally recorded first, but is deferred only for a chemical burn, which needs irrigation before anything else.",
      "Fluorescein would be appropriate after the pH has been normalized.",
      "Tetanus prophylaxis and wound repair are needed once the eye has been irrigated.",
      "Orbital CT would be considered if a high-velocity projectile were suspected, not a cement splash.",
    ],
    near: 1,
    closest: "Visual acuity is the vital sign of the eye and is usually checked first, so it is tempting. A chemical burn is the exception. Cement is alkaline and keeps penetrating while the clinician measures, so irrigation, with removal of particles from the fornix, comes before acuity, staining or the laceration.",
    steps: [
      "Cement (lime) is strongly alkaline.",
      "A brief rinse with a water bottle is not enough, and particles remain in the fornix.",
      "Chemical burns are vision-threatening emergencies.",
      "Anesthetize and irrigate copiously until the pH is normal, then examine and treat the other injuries.",
    ],
    reason: "For chemical burns to the eye, the most important and urgent step is copious irrigation to normalize the pH. Acuity, fluorescein, tetanus and the laceration all follow.",
    clue: "Cement in the eye minutes ago with particles in the fornix.",
    noise: [
      "The raised blood pressure and pulse reflect pain.",
      "The forehead laceration is minor and can wait.",
    ],
    take: "Chemical burn: irrigate before acuity, staining or anything else.",
  },
  {
    c: "crao-arteritic", topic: "Retinal artery occlusion", page: 908, kind: "next-step",
    stem: "A 78-year-old woman comes to the emergency department because she suddenly lost vision in her right eye 3 hours ago while reading. It was painless. For the past 2 weeks she has had a new right-sided headache, tenderness when she brushes her hair and pain in her jaw after chewing for a few minutes. She also feels stiff in both shoulders in the mornings.\nShe has hypertension and hyperlipidemia. She is not on anticoagulation.\nRight eye: acuity is counting fingers, with a relative afferent pupillary defect. Fundus shows a pale, whitened retina with a cherry-red spot at the fovea and a swollen pale disc.\nThe right temporal artery is tender and thickened.\nESR: 96 mm/h. CRP: 64 mg/L.\nThe left eye is normal.",
    options: ["High-dose IV glucocorticoids now", "Ocular massage and anterior chamber paracentesis", "Temporal artery biopsy before any treatment", "Intra-arterial thrombolysis", "Carotid duplex ultrasound and start aspirin"],
    why: [
      "Massage and lowering eye pressure are used for embolic artery occlusion, when there is no sign of arteritis.",
      "Biopsy is needed to confirm the diagnosis, but it can be done after steroids are started.",
      "Thrombolysis is considered only for nonarteritic, embolic occlusion within its time window.",
      "A carotid workup is appropriate for an embolic cause, not for vasculitis.",
    ],
    near: 1,
    closest: "A cherry-red spot usually prompts the embolic treatments: ocular massage and lowering intraocular pressure. But jaw claudication, scalp tenderness, a thickened temporal artery and an ESR of 96 mean giant cell arteritis. The other eye is at risk within days, so steroids must start at once, and biopsy can follow.",
    steps: [
      "Sudden painless monocular loss with a cherry-red spot means retinal artery occlusion.",
      "Headache, jaw claudication, scalp tenderness and very high inflammatory markers point to giant cell arteritis.",
      "Arteritic occlusion threatens the other eye.",
      "Start high-dose glucocorticoids immediately; do not wait for biopsy.",
    ],
    reason: "Central retinal artery occlusion is usually embolic from carotid atherosclerosis and is treated with ocular massage and lowering intraocular pressure. When features of giant cell arteritis are present, high-dose glucocorticoids are started immediately to protect the other eye, and temporal artery biopsy follows.",
    clue: "Cherry-red spot with jaw claudication and an ESR of 96.",
    noise: [
      "Hypertension and hyperlipidemia tempt an embolic explanation.",
      "Morning shoulder stiffness is polymyalgia, which supports arteritis.",
    ],
    take: "Retinal artery occlusion + GCA features: steroids now, biopsy later.",
  },
  {
    c: "angle-closure-avoid", topic: "Acute angle-closure glaucoma", page: 901, kind: "exception",
    stem: "A 63-year-old woman is brought to the emergency department with a severe left-sided headache, eye pain and vomiting that began 2 hours ago in a dim restaurant. She sees rainbow halos around lights and her left vision is blurred. She is farsighted and has worn reading glasses since age 40.\nShe has type 2 diabetes and asthma well controlled with an inhaled glucocorticoid. She has no drug allergies.\nLeft eye: acuity 20/200, conjunctival redness, hazy cornea and a fixed, mid-dilated pupil. Tonometry shows an intraocular pressure of 56 mm Hg.\nRight eye: acuity 20/25 and a narrow anterior chamber angle on gonioscopy.\nThe emergency physician has ordered topical therapy and acetazolamide and wants to look at the fundus.\nWhich of the following should be avoided now?",
    options: ["Dilating drops to examine the fundus", "Pilocarpine eye drops", "Topical apraclonidine", "Intravenous acetazolamide", "Laser peripheral iridotomy once the cornea clears"],
    why: [
      "Pilocarpine is used to constrict the pupil and pull the iris away from the angle.",
      "Apraclonidine is recommended as part of multidrug topical therapy to cut aqueous production.",
      "Acetazolamide is indicated as systemic therapy to lower pressure, and mannitol can be added.",
      "Laser iridotomy is the recommended permanent cure once the attack is controlled.",
    ],
    near: 1,
    closest: "Pilocarpine is a pupil-acting drug and may look risky, but constriction is exactly what reopens the angle. Dilating the pupil is what triggered the attack in the dim restaurant. Mydriatic drops would worsen the closure and must be avoided. Timolol is used cautiously given her asthma.",
    steps: [
      "Halos, a red eye, hazy cornea and a fixed mid-dilated pupil with a pressure of 56 mean acute angle closure.",
      "Dim light dilated the pupil and closed the narrow angle.",
      "Treatment constricts the pupil and lowers pressure.",
      "Any drug that dilates the pupil worsens the attack.",
    ],
    reason: "Acute angle-closure glaucoma is treated with multidrug topical therapy (timolol, pilocarpine, apraclonidine) and systemic acetazolamide (consider mannitol), followed by laser peripheral iridotomy. Pupillary dilation causes loss of outflow and must be avoided.",
    clue: "Angle closure with a plan to dilate the pupil.",
    noise: [
      "Diabetes does not change the acute treatment.",
      "Asthma makes timolol a caution, but it is not among the options.",
    ],
    take: "Angle closure: never dilate; constrict and lower pressure.",
  },
];
