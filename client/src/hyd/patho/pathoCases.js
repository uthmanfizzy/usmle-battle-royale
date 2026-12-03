/**
 * HY Pathology · General Pathology — Qbank cases, the same card format as
 * the HY Diseases subjects (see immuno/immunoCases.js):
 *
 *   id (prefixed pa_ so ids never clash), name, chapter, tag (the chip on the
 *   verdict), lookalikes { otherId: why-not } (exactly three, all pa_ ids),
 *   s   stem with **highlighted clues**      w   { clue: why it happens }
 *   x   plain explanation                     hy  1–2 Step 1 points
 *   vs  the closest lookalike's id (its why-not line is the contrast shown)
 *
 * Topics follow the First Aid general pathology chapter; all wording is
 * original. Run tools/hyp-check.mjs after editing.
 */

export const PATHO_CHAPTERS = [
  { id: 'necrosis', name: 'Necrosis', icon: '💀', blurb: 'Coagulative, liquefactive, caseous, fat, fibrinoid', tint: '255, 122, 168' },
  { id: 'adapt', name: 'Cell adaptations', icon: '🧫', blurb: 'Hypertrophy to dysplasia', tint: '157, 123, 255' },
  { id: 'deposits', name: 'Calcium & amyloid', icon: '🪨', blurb: 'Calcification and the amyloidoses', tint: '255, 196, 94' },
  { id: 'paraneo', name: 'Paraneoplastic', icon: '🎗️', blurb: 'What tumours secrete', tint: '96, 214, 190' },
];

export const PATHO_CASES = [
  // ── Necrosis ───────────────────────────────────────────────────────────
  {
    id: 'pa_coag', name: 'Coagulative necrosis', chapter: 'necrosis', tag: 'Ischaemia of solid organs (not brain)',
    s: 'A 62-year-old man **dies 2 days after a large anterior myocardial infarction**. On microscopy of the left ventricle, the **cell outlines and tissue architecture are preserved**, but the myocytes are **intensely eosinophilic with no nuclei**. **Neutrophils are streaming in at the edges**.',
    w: {
      'cell outlines and tissue architecture are preserved': 'Ischaemia and acidosis denature the cell\'s enzymes and structural proteins, so the dead cells are not digested away: they keep their shape as "ghost" cells for days.',
      'intensely eosinophilic with no nuclei': 'Denatured cytoplasmic proteins take up eosin strongly, while the nuclei shrink (pyknosis), break up (karyorrhexis) and fade away (karyolysis).',
      'Neutrophils are streaming in at the edges': 'One to three days after an infarct, neutrophils arrive to clear the dead tissue.',
      'dies 2 days after a large anterior myocardial infarction': 'Ischaemia in solid organs like the heart gives coagulative necrosis.',
    },
    x: 'Coagulative necrosis is the usual pattern when blood supply is lost to a solid organ such as the heart, kidney or spleen. Proteins denature faster than enzymes can digest the cell, so the architecture survives as pale, anucleate ghosts until neutrophils and macrophages clear it.',
    hy: ['Coagulative necrosis is the pattern of ischaemic infarction in every solid organ except the brain.', 'After an MI, neutrophils arrive at about 1–3 days, macrophages at about 3–14 days, and a collagen scar matures over the following weeks to months.'],
    lookalikes: {
      pa_liquef: 'Liquefactive necrosis digests the tissue into fluid with no architecture left, as in a brain infarct or an abscess.',
      pa_caseous: 'Caseous necrosis is cheese-like debris inside a granuloma, as in tuberculosis.',
      pa_fibrinoid: 'Fibrinoid necrosis sits in a vessel wall as bright pink, smudgy material, in vasculitis or malignant hypertension.',
    },
    vs: 'pa_liquef',
  },
  {
    id: 'pa_liquef', name: 'Liquefactive necrosis', chapter: 'necrosis', tag: 'Brain infarct, abscess',
    s: 'A 70-year-old woman had an **ischaemic stroke 6 weeks ago**. Imaging now shows a **fluid-filled cavity** where the infarct was. Microscopy of its edge shows many **foamy macrophages full of lipid**.',
    w: {
      'fluid-filled cavity': 'Brain has little supporting connective tissue and plenty of lipid, so enzymes from dying cells and microglia digest the dead tissue into fluid, leaving a cyst behind.',
      'foamy macrophages full of lipid': 'Microglia and macrophages eat the myelin-rich debris; the lipid makes their cytoplasm look bubbly.',
      'ischaemic stroke 6 weeks ago': 'The brain has a lot of lipid and enzymes but little connective tissue, so dead tissue liquefies.',
    },
    x: 'In liquefactive necrosis, enzymatic digestion wins over protein denaturation: hydrolytic enzymes turn the dead tissue into a soft liquid mass. It is seen in brain infarcts and in bacterial abscesses, where neutrophil enzymes do the digesting and produce pus.',
    hy: ['Brain infarcts and abscesses show liquefactive necrosis; infarcts of other solid organs are coagulative.', 'An old brain infarct leaves a cystic cavity walled by reactive astrocytes (gliosis).'],
    lookalikes: {
      pa_coag: 'Coagulative necrosis keeps the tissue outline as ghost cells; it is the pattern of heart, kidney and spleen infarcts.',
      pa_caseous: 'Caseous necrosis is a crumbly, cheese-like centre within a granuloma, typically in TB or fungal infection.',
      pa_fatnec: 'Fat necrosis is chalky white deposits in fat, from lipase or trauma, not a cavity in the brain.',
    },
    vs: 'pa_coag',
  },
  {
    id: 'pa_caseous', name: 'Caseous necrosis', chapter: 'necrosis', tag: 'Granulomatous infection (TB, fungi)',
    s: 'A 34-year-old man has an enlarged hilar lymph node removed. Cut open, its centre is **soft, white and crumbly, like cheese**. Microscopy shows **amorphous pink debris with no cell outlines**, ringed by epithelioid macrophages and **multinucleated giant cells**.',
    w: {
      'soft, white and crumbly, like cheese': 'The dead centre is a mix of coagulated protein and partly digested, lipid-rich mycobacterial cell wall material, which gives the cheesy texture.',
      'amorphous pink debris with no cell outlines': 'Unlike coagulative necrosis, the architecture is wiped out: caseous necrosis is a blend of coagulative and liquefactive change.',
      'multinucleated giant cells': 'Macrophages activated by IFN-γ from Th1 cells fuse into giant cells at the edge of the granuloma, walling off the organism.',
    },
    x: 'Caseous necrosis is the necrotic centre of a granuloma, usually from Mycobacterium tuberculosis or systemic fungi such as Histoplasma. Grossly it looks like crumbly white cheese; under the microscope it is structureless pink debris surrounded by epithelioid macrophages and giant cells.',
    hy: ['Caseating granulomas suggest TB or fungal infection; sarcoidosis and Crohn disease form non-caseating granulomas.', 'Granulomas depend on Th1 cells (IFN-γ) and macrophage TNF-α, so TNF-α inhibitors can reactivate latent TB.'],
    lookalikes: {
      pa_liquef: 'Liquefactive necrosis is fluid, not cheesy, and has no granuloma rim: think brain infarct or abscess pus.',
      pa_coag: 'Coagulative necrosis preserves the cell outlines and comes from ischaemia, not infection.',
      pa_fatnec: 'Fat necrosis is chalky white saponified fat, as in pancreatitis or breast trauma.',
    },
    vs: 'pa_liquef',
  },
  {
    id: 'pa_fatnec', name: 'Enzymatic fat necrosis', chapter: 'necrosis', tag: 'Acute pancreatitis (lipase)',
    s: 'A 45-year-old man who drinks heavily dies of **severe acute pancreatitis**. At autopsy the fat around the pancreas has **chalky white spots**. Microscopy shows shadowy outlines of fat cells with **bluish (basophilic) deposits**. His serum **calcium was low** before death.',
    w: {
      'chalky white spots': 'Leaked pancreatic lipase splits triglycerides in the fat into free fatty acids, which bind calcium to form white calcium soaps (saponification).',
      'bluish (basophilic) deposits': 'The calcium soaps stain blue-purple with haematoxylin: a form of dystrophic calcification in dead tissue.',
      'calcium was low': 'So much calcium is bound into soaps in the necrotic fat that blood calcium can fall.',
      'severe acute pancreatitis': 'Leaking pancreatic lipase digests the fat around the pancreas.',
    },
    x: 'In enzymatic fat necrosis, lipase released from an injured pancreas digests the surrounding fat. Fatty acids combine with calcium to form chalky white soaps. A similar, non-enzymatic fat necrosis follows trauma to fatty tissue such as the breast.',
    hy: ['Saponification in fat necrosis is a type of dystrophic calcification: serum calcium is normal or even low.', 'Hypocalcaemia in acute pancreatitis is a marker of severe disease.'],
    lookalikes: {
      pa_caseous: 'Caseous necrosis is cheesy debris inside a granuloma from TB or fungi, not chalky deposits in fat.',
      pa_liquef: 'Liquefactive necrosis turns tissue to fluid, as in brain infarcts and abscesses.',
      pa_fibrinoid: 'Fibrinoid necrosis is pink, smudgy material in damaged vessel walls.',
    },
    vs: 'pa_caseous',
  },
  {
    id: 'pa_fibrinoid', name: 'Fibrinoid necrosis', chapter: 'necrosis', tag: 'Vessel wall injury',
    s: 'A 52-year-old man has a blood pressure of **230/140 mm Hg**, **headache, blurred vision and a rising creatinine**. A kidney biopsy shows small arteries whose walls contain **bright pink, smudgy material** where the smooth muscle should be.',
    w: {
      '230/140 mm Hg': 'Extremely high pressure injures the endothelium and the arteriolar wall, letting plasma proteins seep into it.',
      'bright pink, smudgy material': 'Fibrin and other plasma proteins leak into the damaged wall and mix with necrotic cells; the mixture stains strongly with eosin, like fibrin.',
      'headache, blurred vision and a rising creatinine': 'Very high pressure damages small vessels in the brain, eyes and kidneys.',
    },
    x: 'Fibrinoid necrosis is necrosis of a blood vessel wall. Immune complexes (vasculitis such as polyarteritis nodosa) or a hypertensive emergency damage the wall, and leaked plasma proteins such as fibrin deposit in it, giving a bright pink, glassy look. It is only seen under the microscope.',
    hy: ['Fibrinoid necrosis occurs in immune-mediated vasculitis (eg, polyarteritis nodosa), hypertensive emergency and preeclampsia.', 'Malignant hypertension also causes hyperplastic "onion-skin" arteriolosclerosis.'],
    lookalikes: {
      pa_coag: 'Coagulative necrosis affects a whole region of an organ after ischaemia, keeping ghost cells.',
      pa_caseous: 'Caseous necrosis is cheesy debris inside a granuloma.',
      pa_fatnec: 'Fat necrosis is chalky, saponified fat.',
    },
    vs: 'pa_coag',
  },

  // ── Cell adaptations ───────────────────────────────────────────────────
  {
    id: 'pa_hypertrophy', name: 'Hypertrophy', chapter: 'adapt', tag: 'Bigger cells, same number',
    s: 'A 55-year-old man has had **untreated high blood pressure for years**. Echo shows a **thick left ventricular wall** with a normal chamber size. Endomyocardial biopsy shows **enlarged myocytes with big, boxcar-shaped nuclei**; the number of cells has not changed.',
    w: {
      'thick left ventricular wall': 'Pumping against high pressure all the time is extra work; the muscle answers by adding contractile proteins, so each cell grows.',
      'enlarged myocytes with big, boxcar-shaped nuclei': 'Hypertrophied cells make more protein and more copies of their DNA, so their nuclei grow large and rectangular. Cardiac myocytes are permanent cells and cannot divide, so they can only grow.',
      'untreated high blood pressure for years': 'The heart works against high pressure, so muscle cells enlarge.',
    },
    x: 'Hypertrophy is an increase in organ size because each cell gets bigger, through more structural proteins and organelles. It answers increased work or hormonal signals: the heart in hypertension or aortic stenosis, skeletal muscle with weight training. Permanent cells such as cardiac and skeletal muscle can only adapt this way.',
    hy: ['Hypertrophy = larger cells; hyperplasia = more cells. Cardiac and skeletal muscle are permanent cells and can only hypertrophy.', 'Pressure overload gives concentric hypertrophy (sarcomeres added in parallel); volume overload gives eccentric hypertrophy (sarcomeres added in series).'],
    lookalikes: {
      pa_hyperplasia: 'Hyperplasia adds more cells by division, which needs cells that can divide, such as the endometrium or prostate.',
      pa_atrophy: 'Atrophy is shrinkage from less work, blood supply, nerve supply or hormone stimulation.',
      pa_metaplasia: 'Metaplasia swaps one mature cell type for another, such as columnar for squamous.',
    },
    vs: 'pa_hyperplasia',
  },
  {
    id: 'pa_hyperplasia', name: 'Hyperplasia', chapter: 'adapt', tag: 'More cells',
    s: 'A 52-year-old woman who does not ovulate regularly has been taking **oestrogen without any progestin**. She has heavy, irregular bleeding. Endometrial biopsy shows **increased numbers of glands, crowded together**, lined by **normal-looking cells**.',
    w: {
      'oestrogen without any progestin': 'Oestrogen drives endometrial cells to divide; progesterone normally stops the growth and matures the lining. Without it, growth goes on unchecked.',
      'increased numbers of glands, crowded together': 'Each cell is not bigger: there are more cells, from repeated division.',
      'normal-looking cells': 'Hyperplasia without atypia still has orderly, normal cells. Atypical hyperplasia (abnormal nuclei) carries a high risk of endometrial carcinoma.',
    },
    x: 'Hyperplasia is an increase in the number of cells by division, driven by hormones or growth factors. It can be physiological (breast in pregnancy, liver regrowth after resection) or pathological (endometrium with unopposed oestrogen, prostate in BPH). Only tissues whose cells can divide can become hyperplastic.',
    hy: ['Endometrial hyperplasia from unopposed oestrogen is a precursor of endometrial carcinoma, especially with atypia.', 'Benign prostatic hyperplasia is hyperplasia but is not premalignant.'],
    lookalikes: {
      pa_hypertrophy: 'Hypertrophy makes each cell bigger without adding cells, as in the heart.',
      pa_dysplasia: 'Dysplasia is disordered growth of abnormal cells (big dark nuclei, loss of orientation), not just more normal cells.',
      pa_metaplasia: 'Metaplasia replaces one adult cell type with another.',
    },
    vs: 'pa_dysplasia',
  },
  {
    id: 'pa_metaplasia', name: 'Metaplasia', chapter: 'adapt', tag: 'One mature cell type replaced by another',
    s: 'A 50-year-old man has had **heartburn most days for 10 years**. Endoscopy shows **salmon-pink patches in the distal oesophagus**. Biopsy shows **columnar epithelium with goblet cells** where stratified squamous epithelium should be. **The cells are orderly, with normal nuclei**.',
    w: {
      'heartburn most days for 10 years': 'Acid and bile reflux keep injuring the lower oesophagus; it adapts by switching to a lining that withstands acid better.',
      'columnar epithelium with goblet cells': 'Stem cells are reprogrammed to make intestinal-type columnar cells, which secrete protective mucus: Barrett oesophagus.',
      'salmon-pink patches in the distal oesophagus': 'The pink colour is from columnar epithelium replacing squamous epithelium (Barrett oesophagus).',
      'The cells are orderly, with normal nuclei': 'There is no dysplasia, so it is metaplasia alone.',
    },
    x: 'Metaplasia is the reversible replacement of one mature cell type by another that copes better with a stress. Examples: Barrett oesophagus (squamous to intestinal columnar), the bronchi of smokers (ciliated columnar to squamous), and squamous metaplasia in the cervix. If the stress persists it can progress to dysplasia and cancer.',
    hy: ['Barrett oesophagus is intestinal metaplasia and raises the risk of oesophageal adenocarcinoma.', 'Vitamin A deficiency can also cause squamous metaplasia (eg, of the conjunctiva).'],
    lookalikes: {
      pa_dysplasia: 'Dysplasia has abnormal, disordered cells (enlarged dark nuclei, more mitoses), not a normal cell of another type.',
      pa_hyperplasia: 'Hyperplasia adds more of the same cell type.',
      pa_atrophy: 'Atrophy shrinks a tissue; it does not change its cell type.',
    },
    vs: 'pa_dysplasia',
  },
  {
    id: 'pa_dysplasia', name: 'Dysplasia', chapter: 'adapt', tag: 'Disordered growth, precancer',
    s: 'A 29-year-old woman has a positive HPV test. Cervical biopsy shows cells with **large, dark, irregular nuclei** and **loss of the normal maturation** from base to surface, affecting the **lower two-thirds of the epithelium**. The basement membrane is intact.',
    w: {
      'large, dark, irregular nuclei': 'HPV E6 and E7 proteins disable p53 and Rb, so the cells divide without control; their nuclei grow big and hyperchromatic.',
      'loss of the normal maturation': 'Normally cells flatten and mature as they rise to the surface; in dysplasia they stay immature-looking all the way up.',
      'lower two-thirds of the epithelium': 'Dysplasia is graded by how far up the epithelium the abnormal cells reach; full-thickness change with an intact basement membrane is carcinoma in situ.',
    },
    x: 'Dysplasia is disordered, abnormal cell growth: variation in cell size and shape, large hyperchromatic nuclei, more mitoses and loss of orientation. It often follows long-standing hyperplasia or metaplasia. Mild dysplasia can regress; severe dysplasia is a step before carcinoma in situ and invasive cancer.',
    hy: ['Dysplasia is potentially reversible; carcinoma in situ is full-thickness with an intact basement membrane; invasion through the basement membrane defines invasive carcinoma.'],
    lookalikes: {
      pa_metaplasia: 'Metaplasia swaps one normal cell type for another; the cells look orderly and normal.',
      pa_hyperplasia: 'Hyperplasia is more cells that still look normal.',
      pa_hypertrophy: 'Hypertrophy is bigger cells doing more work.',
    },
    vs: 'pa_metaplasia',
  },
  {
    id: 'pa_atrophy', name: 'Atrophy', chapter: 'adapt', tag: 'Smaller and fewer cells',
    s: 'A 35-year-old woman **had her right leg in a cast for 8 weeks** after a fracture. When the cast comes off, the **calf is visibly thinner** than the left. A muscle sample taken during a later operation shows **smaller muscle fibres** with **autophagic vacuoles** in the cytoplasm.',
    w: {
      'calf is visibly thinner': 'With no load on the muscle, less protein is made and more is broken down, so the muscle shrinks (disuse atrophy).',
      'smaller muscle fibres': 'Each cell loses structural proteins and organelles; with long disuse, cells can also be lost by apoptosis.',
      'autophagic vacuoles': 'Cells digest their own components in autophagic vacuoles; undigested leftovers can remain as brown lipofuscin.',
      'had her right leg in a cast for 8 weeks': 'Disuse reduces muscle workload, so fibres shrink.',
    },
    x: 'Atrophy is shrinkage of a tissue because cells get smaller and/or fewer. Causes include disuse, loss of nerve supply, reduced blood flow, poor nutrition, loss of hormone stimulation (eg, the endometrium after menopause) and pressure. Protein breakdown rises through the ubiquitin–proteasome system and autophagy.',
    hy: ['Atrophy = reduced cell size and number, via ubiquitin–proteasome breakdown and autophagy; lipofuscin, a "wear-and-tear" pigment, builds up in atrophic cells.'],
    lookalikes: {
      pa_hypertrophy: 'Hypertrophy is the opposite: cells grow with more work or hormones.',
      pa_hyperplasia: 'Hyperplasia adds cells by division.',
      pa_dysplasia: 'Dysplasia is disordered growth of abnormal cells, a precursor of cancer.',
    },
    vs: 'pa_hypertrophy',
  },

  // ── Calcium and amyloid ────────────────────────────────────────────────
  {
    id: 'pa_dystrophic', name: 'Dystrophic calcification', chapter: 'deposits', tag: 'Damaged tissue, normal serum calcium',
    s: 'A 78-year-old woman has a stiff, narrow aortic valve that was normal in shape at birth. Removed at surgery, the cusps are **studded with hard, gritty nodules**. Her **serum calcium and phosphate are normal**.',
    w: {
      'studded with hard, gritty nodules': 'Decades of wear and tear injure the cusps, and calcium salts settle in the damaged tissue.',
      'serum calcium and phosphate are normal': 'Dystrophic calcification is driven by local tissue injury, not by too much calcium in the blood.',
    },
    x: 'Dystrophic calcification is calcium deposited in damaged or necrotic tissue while blood calcium is normal. Examples include calcific aortic stenosis in the elderly, atheromas, TB granulomas, fat necrosis, and psammoma bodies in some tumours.',
    hy: ['Dystrophic = abnormal tissue, normal serum calcium; metastatic = normal tissue, high serum calcium and/or phosphate.', 'Psammoma bodies (laminated calcium) occur in papillary thyroid carcinoma, serous ovarian carcinoma, meningioma and mesothelioma.'],
    lookalikes: {
      pa_metastatic: 'Metastatic calcification hits normal tissue (lungs, kidneys, stomach) because serum calcium or phosphate is high.',
      pa_al: 'AL amyloid is pink, waxy protein, not gritty calcium, and stains with Congo red.',
      pa_attr: 'Wild-type ATTR amyloid stiffens the heart muscle of older men; it does not calcify valves.',
    },
    vs: 'pa_metastatic',
  },
  {
    id: 'pa_metastatic', name: 'Metastatic calcification', chapter: 'deposits', tag: 'High serum calcium or phosphate',
    s: 'A 58-year-old man on long-term dialysis for kidney failure has a **serum phosphate of 9 mg/dL** and a high PTH. Imaging shows fine calcium deposits throughout **otherwise healthy lungs, kidneys and gastric lining**.',
    w: {
      'serum phosphate of 9 mg/dL': 'Failing kidneys cannot excrete phosphate. When the calcium × phosphate product is high, calcium phosphate comes out of solution in tissues.',
      'otherwise healthy lungs, kidneys and gastric lining': 'These tissues secrete acid (or blow off CO₂), leaving their interstitium relatively alkaline, where calcium salts precipitate more easily.',
    },
    x: 'Metastatic calcification is widespread calcium deposition in normal tissue because blood calcium or phosphate is high: kidney failure, hyperparathyroidism, vitamin D excess, sarcoidosis or bone-destroying tumours. It favours tissues with an alkaline interstitium.',
    hy: ['Metastatic calcification: normal tissue, high serum calcium and/or phosphate; typical sites are the lungs, kidneys (nephrocalcinosis) and gastric mucosa.'],
    lookalikes: {
      pa_dystrophic: 'Dystrophic calcification lands in damaged tissue (old valves, atheroma, necrosis) with normal serum calcium.',
      pa_b2m: 'Dialysis amyloid (β2-microglobulin) builds up in joints and the carpal tunnel, not in lungs and stomach.',
      pa_aa: 'AA amyloid follows chronic inflammation and is Congo-red-positive protein, not calcium.',
    },
    vs: 'pa_dystrophic',
  },
  {
    id: 'pa_al', name: 'AL (primary) amyloidosis', chapter: 'deposits', tag: 'Ig light chains (plasma cell dyscrasia)',
    s: 'A 64-year-old man has **heavy proteinuria**, an **enlarged tongue** with tooth marks along its edge, and **purple bruising around both eyes** after coughing. **Serum shows a monoclonal lambda light chain**. A fat pad biopsy stained with Congo red shows **apple-green birefringence under polarised light**.',
    w: {
      'enlarged tongue': 'Amyloid fibrils infiltrate the tongue muscle, making it big and stiff (macroglossia).',
      'purple bruising around both eyes': 'Amyloid in small vessel walls makes them fragile, so they bleed with a cough or strain.',
      'apple-green birefringence under polarised light': 'Every type of amyloid is protein folded into β-pleated sheets; Congo red binds them in an ordered way that glows apple-green in polarised light.',
      'heavy proteinuria': 'Amyloid deposits in the glomeruli and lets protein leak out.',
      'Serum shows a monoclonal lambda light chain': 'AL amyloid comes from light chains made by a plasma cell clone.',
    },
    x: 'In AL amyloidosis, a clone of plasma cells makes excess immunoglobulin light chains, which misfold into amyloid fibrils. It can involve the kidney (nephrotic syndrome), heart (restrictive cardiomyopathy), tongue, nerves and vessels, and it can occur alone or with multiple myeloma.',
    hy: ['AL amyloid is made of Ig light chains, from a plasma cell dyscrasia such as multiple myeloma.', 'All amyloid is β-pleated sheet that stains with Congo red and shows apple-green birefringence in polarised light.'],
    lookalikes: {
      pa_aa: 'AA amyloid follows years of chronic inflammation (rheumatoid arthritis, IBD, familial Mediterranean fever) and has no monoclonal protein.',
      pa_attr: 'Wild-type ATTR amyloid mostly stiffens the heart of older men, without a light-chain spike or macroglossia.',
      pa_b2m: 'β2-microglobulin amyloid occurs on long-term dialysis, causing carpal tunnel syndrome and joint disease.',
    },
    vs: 'pa_aa',
  },
  {
    id: 'pa_aa', name: 'AA (secondary) amyloidosis', chapter: 'deposits', tag: 'Serum amyloid A (chronic inflammation)',
    s: 'A 48-year-old woman has had **poorly controlled rheumatoid arthritis for 20 years**. She now has leg swelling and **nephrotic-range proteinuria**. Kidney biopsy shows pink glomerular deposits that are **Congo red positive**. No monoclonal protein is found.',
    w: {
      'poorly controlled rheumatoid arthritis for 20 years': 'Constant inflammation drives the liver to make serum amyloid A, an acute-phase protein, for years on end.',
      'nephrotic-range proteinuria': 'The kidney is the organ most often hit in AA amyloidosis; deposits in the glomeruli wreck the filtration barrier.',
      'Congo red positive': 'Fragments of serum amyloid A fold into β-pleated sheets, which Congo red binds.',
    },
    x: 'AA amyloidosis comes from serum amyloid A, an acute-phase reactant raised by chronic inflammatory disease: rheumatoid arthritis, IBD, chronic infection such as osteomyelitis or TB, and familial Mediterranean fever. The kidneys are affected most.',
    hy: ['AA amyloid = serum amyloid A, from chronic inflammation; treat the underlying disease (eg, colchicine in familial Mediterranean fever).'],
    lookalikes: {
      pa_al: 'AL amyloid comes from monoclonal Ig light chains: look for a light-chain spike, macroglossia and bruising around the eyes.',
      pa_attr: 'Wild-type ATTR amyloid mainly infiltrates the heart of elderly men, without long-standing inflammation.',
      pa_dystrophic: 'Dystrophic calcification is gritty calcium in damaged tissue, not Congo-red-positive protein.',
    },
    vs: 'pa_al',
  },
  {
    id: 'pa_attr', name: 'Wild-type transthyretin (ATTR) amyloidosis', chapter: 'deposits', tag: 'Normal transthyretin, older adults',
    s: 'An 81-year-old man has worsening breathlessness and ankle swelling. Echo shows **thick ventricular walls with a sparkling texture** and poor filling, yet his ECG shows **low voltage**. He had **carpal tunnel release on both wrists** years ago. No monoclonal protein is found.',
    w: {
      'thick ventricular walls with a sparkling texture': 'Amyloid infiltrates between the heart muscle cells, making the walls thick and stiff: a restrictive cardiomyopathy.',
      'low voltage': 'The walls are thick with protein, not with muscle, so they generate less electrical activity: a classic mismatch between wall thickness and QRS size.',
      'carpal tunnel release on both wrists': 'Transthyretin amyloid often deposits in the carpal ligament years before the heart is affected.',
    },
    x: 'In wild-type ATTR amyloidosis, normal (non-mutated) transthyretin misfolds with age and deposits mainly in the heart. It typically affects men over 70. Hereditary ATTR, from a mutated transthyretin, can involve the heart and/or the nerves at a younger age.',
    hy: ['Wild-type ATTR amyloid: normal transthyretin in the heart of elderly men, causing restrictive cardiomyopathy.', 'Hereditary ATTR (mutated transthyretin) causes cardiomyopathy and/or neuropathy; the V122I variant is common in people of West African descent.'],
    lookalikes: {
      pa_al: 'AL amyloid has a monoclonal light chain and often kidney involvement, macroglossia and bruising around the eyes.',
      pa_aa: 'AA amyloid follows chronic inflammation and mainly hits the kidneys.',
      pa_b2m: 'β2-microglobulin amyloid is a disease of long-term dialysis, in joints and bones.',
    },
    vs: 'pa_al',
  },
  {
    id: 'pa_b2m', name: 'Dialysis-related (β2-microglobulin) amyloidosis', chapter: 'deposits', tag: 'β2-microglobulin, long-term dialysis',
    s: 'A 60-year-old woman has been on **haemodialysis for 15 years**. She wakes at night with numbness in the thumb and index finger of both hands (**carpal tunnel syndrome**) and has **painful shoulders**. A synovial biopsy shows Congo-red-positive deposits.',
    w: {
      'haemodialysis for 15 years': 'β2-microglobulin, part of MHC class I, is normally cleared by the kidneys and is poorly removed by many dialysis membranes, so it builds up over years.',
      'carpal tunnel syndrome': 'The amyloid deposits in the carpal ligament and synovium, compressing the median nerve.',
      'painful shoulders': 'Beta-2 microglobulin amyloid deposits in joints and tendons.',
    },
    x: 'β2-microglobulin, a small protein shed from MHC class I on cells, accumulates in people on long-term dialysis and forms amyloid in joints, tendons and bone: carpal tunnel syndrome, arthropathy and bone cysts.',
    hy: ['Dialysis-related amyloid is made of β2-microglobulin (part of MHC class I) and favours the musculoskeletal system.'],
    lookalikes: {
      pa_attr: 'Wild-type ATTR amyloid also causes carpal tunnel syndrome, but in older men without kidney failure, and it mainly stiffens the heart.',
      pa_metastatic: 'Metastatic calcification on dialysis is calcium phosphate in normal tissue, not Congo-red-positive protein.',
      pa_al: 'AL amyloid follows a monoclonal light-chain disorder.',
    },
    vs: 'pa_attr',
  },

  // ── Paraneoplastic ─────────────────────────────────────────────────────
  {
    id: 'pa_pthrp', name: 'Humoral hypercalcaemia of malignancy (PTHrP)', chapter: 'paraneo', tag: 'Squamous cell carcinoma, RCC, breast',
    s: 'A 66-year-old man who has smoked for 45 years has **confusion, constipation and polyuria**. He has a central lung mass; biopsy shows **keratin pearls**. **Serum calcium is 14.2 mg/dL** with a **low PTH** and a **high PTH-related peptide**.',
    w: {
      'keratin pearls': 'Squamous cell carcinoma makes keratin; it is the lung cancer best known for secreting PTH-related peptide.',
      'low PTH': 'The high calcium switches off the parathyroid glands through the calcium-sensing receptor, so PTH itself falls.',
      'high PTH-related peptide': 'PTHrP acts on the same receptor as PTH in bone and kidney, releasing calcium from bone and holding it back from the urine.',
      'confusion, constipation and polyuria': 'High calcium causes confusion, constipation and polyuria.',
      'Serum calcium is 14.2 mg/dL': 'PTHrP acts like PTH and raises calcium.',
    },
    x: 'Some tumours secrete PTH-related peptide, which mimics PTH and raises calcium. Classic sources are squamous cell carcinomas (lung, head and neck), renal cell carcinoma and breast cancer. PTH is suppressed, which separates it from primary hyperparathyroidism.',
    hy: ['Hypercalcaemia of malignancy: PTHrP (squamous cell lung, RCC, breast), osteolytic bone metastases or myeloma, or calcitriol made by lymphomas.'],
    lookalikes: {
      pa_siadh: 'SIADH from small cell carcinoma causes low sodium, not high calcium.',
      pa_ectopic_acth: 'Ectopic ACTH causes hypokalaemia, hypertension and hyperglycaemia, usually from small cell carcinoma.',
      pa_lems: 'Lambert-Eaton syndrome is antibody-mediated weakness, not a hormone excess.',
    },
    vs: 'pa_siadh',
  },
  {
    id: 'pa_siadh', name: 'SIADH from small cell lung carcinoma', chapter: 'paraneo', tag: 'Ectopic ADH',
    s: 'A 63-year-old heavy smoker **becomes confused and has a seizure**. **Serum sodium is 118 mEq/L** with **concentrated urine** (osmolality 600 mOsm/kg), and he appears **euvolaemic**. CT shows a **central lung mass**; biopsy shows small round blue cells that stain for neuroendocrine markers.',
    w: {
      'Serum sodium is 118 mEq/L': 'Excess ADH makes the kidney hold on to free water, diluting the sodium in the blood.',
      'concentrated urine': 'ADH inserts aquaporin-2 water channels in the collecting duct, so water is pulled back and the urine stays concentrated even though the blood is dilute.',
      'euvolaemic': 'The extra water triggers natriuretic peptides and suppresses aldosterone, so sodium is lost in the urine and the patient does not become oedematous.',
      'central lung mass': 'Small cell carcinoma arises centrally from neuroendocrine cells, which is why it can make hormones such as ADH and ACTH.',
      'becomes confused and has a seizure': 'Low sodium makes the brain swell.',
    },
    x: 'Small cell lung carcinoma is a neuroendocrine tumour that can secrete ADH, causing SIADH: euvolaemic hyponatraemia with inappropriately concentrated urine and a high urine sodium. Severe or rapid falls in sodium cause confusion and seizures.',
    hy: ['Small cell lung carcinoma: SIADH, ectopic ACTH (Cushing syndrome) and Lambert-Eaton syndrome.', 'Correct chronic hyponatraemia slowly to avoid osmotic demyelination syndrome.'],
    lookalikes: {
      pa_pthrp: 'PTHrP causes high calcium (polyuria, constipation, confusion), mainly from squamous cell carcinoma.',
      pa_ectopic_acth: 'Ectopic ACTH gives hypokalaemic alkalosis, hypertension, hyperglycaemia and darkened skin.',
      pa_epo: 'An EPO-secreting tumour raises the haematocrit; sodium is normal.',
    },
    vs: 'pa_ectopic_acth',
  },
  {
    id: 'pa_ectopic_acth', name: 'Ectopic ACTH syndrome', chapter: 'paraneo', tag: 'Cushing syndrome from tumour ACTH',
    s: 'A 59-year-old woman who smokes has 2 months of muscle weakness, new **severe hypertension** and **hypokalaemia (2.6 mEq/L)** with metabolic alkalosis. Her **skin has darkened**. ACTH is very high, and **cortisol does not suppress with high-dose dexamethasone**. CT shows a lung mass.',
    w: {
      'severe hypertension': 'At very high levels, cortisol overwhelms the kidney enzyme (11β-HSD2) that normally inactivates it, so it acts on mineralocorticoid receptors and retains sodium.',
      'hypokalaemia (2.6 mEq/L)': 'The same mineralocorticoid effect drives potassium and hydrogen ion loss in the urine: hypokalaemic metabolic alkalosis.',
      'skin has darkened': 'ACTH is cut from POMC, which also yields MSH; very high ACTH stimulates melanocytes.',
      'cortisol does not suppress with high-dose dexamethasone': 'A pituitary adenoma still partly obeys cortisol feedback and suppresses with high-dose dexamethasone; ACTH from a tumour elsewhere ignores it.',
    },
    x: 'Ectopic ACTH syndrome is Cushing syndrome caused by ACTH from a tumour outside the pituitary, most often small cell lung carcinoma or a bronchial carcinoid. Cortisol rises very high and fast, so hypokalaemia, hypertension, weakness and hyperglycaemia dominate over the slowly developing classic Cushing appearance.',
    hy: ['ACTH-dependent Cushing syndrome: high-dose dexamethasone suppresses a pituitary adenoma (Cushing disease) but not an ectopic source.'],
    lookalikes: {
      pa_siadh: 'SIADH causes low sodium and concentrated urine, not low potassium and hypertension.',
      pa_pthrp: 'PTHrP raises calcium, causing polyuria and constipation.',
      pa_epo: 'An EPO-secreting tumour causes polycythaemia, not hormone-driven hypokalaemia.',
    },
    vs: 'pa_siadh',
  },
  {
    id: 'pa_epo', name: 'Paraneoplastic polycythaemia (ectopic EPO)', chapter: 'paraneo', tag: 'RCC, HCC, haemangioblastoma, leiomyoma, pheo',
    s: 'A 57-year-old man has **headaches and a ruddy face**. Haemoglobin is **19.5 g/dL** with a **high erythropoietin**; **white cells and platelets are normal** and **JAK2 testing is negative**. He has noticed **painless blood in his urine**, and a flank mass is felt.',
    w: {
      '19.5 g/dL': 'Too many red cells thicken the blood, causing headaches, a ruddy face and a risk of clots.',
      'high erythropoietin': 'The tumour makes EPO itself, which drives red cell production in the marrow; in polycythaemia vera, EPO is low.',
      'JAK2 testing is negative': 'Polycythaemia vera usually carries a JAK2 V617F mutation and often raises white cells and platelets too; secondary polycythaemia does not.',
      'painless blood in his urine': 'Renal cell carcinoma classically presents with haematuria, flank pain and a flank mass, though the full triad is uncommon.',
      'headaches and a ruddy face': 'Too many red cells thicken the blood.',
      'white cells and platelets are normal': 'Only red cells are raised, which points to a secondary cause, not polycythaemia vera.',
    },
    x: 'Some tumours make erythropoietin and cause secondary polycythaemia: renal cell carcinoma, hepatocellular carcinoma, haemangioblastoma, leiomyoma and pheochromocytoma. EPO is high, unlike in polycythaemia vera, where it is low.',
    hy: ['Ectopic EPO: pheochromocytoma, renal cell carcinoma, hepatocellular carcinoma, haemangioblastoma, leiomyoma ("Potentially Really High Hematocrit Levels").'],
    lookalikes: {
      pa_pthrp: 'Renal cell carcinoma can also make PTHrP, but that raises calcium, not the haematocrit.',
      pa_ectopic_acth: 'Ectopic ACTH causes hypokalaemia, hypertension and hyperglycaemia.',
      pa_trousseau: 'Trousseau syndrome is migrating clots from a hypercoagulable cancer (often pancreatic), with a normal haemoglobin.',
    },
    vs: 'pa_pthrp',
  },
  {
    id: 'pa_lems', name: 'Lambert-Eaton myasthenic syndrome', chapter: 'paraneo', tag: 'Antibodies to presynaptic Ca²⁺ channels',
    s: 'A 64-year-old smoker has **weakness of the hips and shoulders that eases after a few seconds of effort**. He has a dry mouth and constipation, and his **reflexes are reduced** but return after repeated effort. Repetitive nerve stimulation at a high rate shows an **incremental response**.',
    w: {
      'weakness of the hips and shoulders that eases after a few seconds of effort': 'Repeated firing lets calcium build up in the nerve terminal despite the blocked channels, so more acetylcholine is released with use.',
      'reflexes are reduced': 'Too little acetylcholine is released by a single nerve impulse, so the muscle response to one tap is weak.',
      'incremental response': 'With rapid stimulation the muscle response grows: the opposite of myasthenia gravis, where it fades.',
    },
    x: 'In Lambert-Eaton syndrome, antibodies block voltage-gated calcium channels on the presynaptic nerve terminal, so less acetylcholine is released. It causes proximal weakness that improves with use, reduced reflexes and autonomic symptoms such as a dry mouth. Most cases are paraneoplastic, usually with small cell lung carcinoma.',
    hy: ['Lambert-Eaton: antibodies to presynaptic voltage-gated Ca²⁺ channels, improves with use; myasthenia gravis: antibodies to postsynaptic ACh receptors, worsens with use.'],
    lookalikes: {
      pa_ectopic_acth: 'Ectopic ACTH also causes proximal weakness, but with hypokalaemia and hypertension, and it does not improve with effort.',
      pa_siadh: 'SIADH from the same tumour causes confusion and seizures from low sodium, not weakness that improves with use.',
      pa_pthrp: 'Hypercalcaemia causes weakness with confusion and constipation, but calcium is high and nerve stimulation is normal.',
    },
    vs: 'pa_ectopic_acth',
  },
  {
    id: 'pa_trousseau', name: 'Trousseau syndrome', chapter: 'paraneo', tag: 'Migratory thrombophlebitis of malignancy',
    s: 'A 68-year-old man has **tender, red cords that appear in one vein and then another**, first in the left arm, then in the right leg. He has lost 9 kg and has dull **epigastric pain radiating to the back**. CT shows a mass in the **body of the pancreas**.',
    w: {
      'tender, red cords that appear in one vein and then another': 'The tumour releases procoagulants such as tissue factor and mucins that activate clotting, so clots form and settle at new sites over time.',
      'epigastric pain radiating to the back': 'Cancer of the pancreatic body and tail invades the nerves behind the pancreas, giving deep back pain.',
      'body of the pancreas': 'Body and tail tumours do not block the bile duct, so they present late, without jaundice.',
    },
    x: 'Trousseau syndrome is migratory superficial thrombophlebitis caused by the hypercoagulable state of cancer, classically pancreatic adenocarcinoma, and also other mucin-secreting adenocarcinomas such as lung and stomach. Recurrent clots at changing sites in an older person with weight loss should prompt a search for cancer.',
    hy: ['Trousseau sign of malignancy: migratory thrombophlebitis, classically from pancreatic adenocarcinoma.', 'Not to be confused with Trousseau sign of hypocalcaemia (carpal spasm with a blood pressure cuff).'],
    lookalikes: {
      pa_epo: 'Ectopic EPO raises the haematocrit; clots can follow, but the clue is a ruddy face and high haemoglobin.',
      pa_ectopic_acth: 'Ectopic ACTH causes hypokalaemia and hypertension.',
      pa_siadh: 'SIADH causes hyponatraemia with concentrated urine.',
    },
    vs: 'pa_epo',
  },
];

export const PATHO_BY_ID = Object.fromEntries(PATHO_CASES.map(c => [c.id, c]));
