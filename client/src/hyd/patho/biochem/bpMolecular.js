/**
 * HY Pathology · Biochemistry — molecular: DNA repair, mutation types and
 * inheritance mechanisms. The answer is the MECHANISM, not the disease name
 * (HY Diseases already asks for the disease). Format: see pathoCases.js.
 * Topics follow the First Aid biochemistry chapter; all wording is original.
 */
export default [
  // ── DNA repair ─────────────────────────────────────────────────────────
  {
    id: 'pb_ner', name: 'Defective nucleotide excision repair', chapter: 'pb-repair', tag: 'Xeroderma pigmentosum',
    s: 'A 6-year-old girl blisters and burns after **minutes in the sun**. She has **many freckles on her face and arms**, and a **squamous cell carcinoma** is removed from her lip. Her cultured skin cells cannot **cut out thymine dimers** after UV exposure.',
    w: {
      'minutes in the sun': 'UV light links neighbouring pyrimidines into dimers that kink the helix; without repair, every exposure adds permanent damage.',
      'squamous cell carcinoma': 'Unrepaired dimers turn into mutations in skin cells, so squamous cell carcinoma, basal cell carcinoma and melanoma arise in childhood.',
      'cut out thymine dimers': 'Nucleotide excision repair uses endonucleases to cut out the short stretch of strand holding a bulky lesion; DNA polymerase and ligase then fill and seal the gap.',
      'many freckles on her face and arms': 'UV damage that is never repaired builds up as freckles and pigment changes from early childhood.',
    },
    x: 'Nucleotide excision repair removes bulky, helix-distorting lesions, mainly UV-induced pyrimidine dimers, and works in G1. In xeroderma pigmentosum (autosomal recessive) the excision step fails, causing extreme sun sensitivity, freckling, dry skin and skin cancers at a young age.',
    hy: ['NER: specific endonucleases excise an oligonucleotide around a bulky lesion (pyrimidine dimer); defective in xeroderma pigmentosum.'],
    lookalikes: {
      pb_mmr: 'Mismatch repair fixes wrongly paired bases after replication; its loss causes colon and endometrial cancer, not sun-induced skin cancer.',
      pb_ber: 'Base excision repair removes single damaged bases with a glycosylase; it does not handle bulky UV dimers.',
      pb_helicase: 'Bloom syndrome (helicase) also gives a sun-sensitive rash, but with very short stature and excess sister chromatid exchange.',
    },
    vs: 'pb_ber',
  },
  {
    id: 'pb_mmr', name: 'Defective mismatch repair', chapter: 'pb-repair', tag: 'Lynch syndrome (HNPCC)',
    s: 'A 42-year-old man has a **right-sided colon cancer**. His mother had endometrial cancer at 48 and his uncle colon cancer at 45. The tumour shows **microsatellite instability** and **loss of MLH1 and PMS2 staining**.',
    w: {
      'right-sided colon cancer': 'Lynch tumours arise from ordinary-looking adenomas that progress quickly, and they favour the proximal colon.',
      'microsatellite instability': 'DNA polymerase slips on short repeat runs; without mismatch repair these slips are never corrected, so repeat lengths vary in the tumour.',
      'loss of MLH1 and PMS2 staining': 'These are mismatch repair proteins that find a mispaired stretch of the newly made strand and remove it.',
    },
    x: 'Mismatch repair checks newly made DNA, mainly in S phase: mismatched nucleotides in the new strand are removed and the gap is filled and resealed. An inherited faulty copy of a mismatch repair gene (autosomal dominant) causes Lynch syndrome: colorectal (often proximal), endometrial and ovarian cancers at a young age.',
    hy: ['Lynch syndrome: inherited mismatch repair defect (MLH1, MSH2 and others) with microsatellite instability; colon, endometrial and ovarian cancer.'],
    lookalikes: {
      pb_ner: 'NER repairs UV damage; xeroderma pigmentosum causes skin cancers in sun-exposed children.',
      pb_hr: 'Homologous recombination defects (BRCA1/2) cause breast and ovarian cancer, without microsatellite instability.',
      pb_ber: 'Loss of the MUTYH glycosylase (base excision repair) causes dozens of colon polyps in a recessive pattern, not microsatellite-unstable tumours.',
    },
    vs: 'pb_ber',
  },
  {
    id: 'pb_ber', name: 'Defective base excision repair', chapter: 'pb-repair', tag: 'MUTYH-associated polyposis',
    s: 'A 38-year-old woman has **about 60 colon adenomas** at colonoscopy. Neither parent has polyps, but her brother does, in an **autosomal recessive** pattern. **APC testing is normal**; both copies of MUTYH, a **DNA glycosylase** that removes adenine wrongly placed opposite oxidised guanine, are faulty.',
    w: {
      'about 60 colon adenomas': 'Uncorrected oxidative damage causes G:C to T:A changes in genes such as APC in colon cells, so many adenomas form.',
      'autosomal recessive': 'Both copies of MUTYH must fail; the parents are carriers, and siblings can be affected.',
      'DNA glycosylase': 'Base excision repair starts with a glycosylase that removes one altered base, leaving an AP site; an endonuclease and a lyase cut the backbone, DNA polymerase β fills the gap and ligase seals it.',
      'APC testing is normal': 'Normal APC rules out familial adenomatous polyposis, so another polyposis gene is looked for.',
    },
    x: 'Base excision repair fixes single damaged bases from spontaneous or toxic deamination (cytosine to uracil), oxidation, alkylation and radiation, and works throughout the cell cycle. The order is glycosylase, AP endonuclease, AP lyase, DNA polymerase β, ligase.',
    hy: ['BER: glycosylase removes the altered base → AP site → endonuclease and lyase → polymerase β → ligase ("GEL PLease").'],
    lookalikes: {
      pb_mmr: 'Lynch syndrome is autosomal dominant, with few polyps and microsatellite-unstable tumours.',
      pb_ner: 'NER cuts out bulky helix-distorting lesions such as UV dimers.',
      pb_hr: 'Homologous recombination repairs double-strand breaks using the sister chromatid; BRCA defects cause breast and ovarian cancer.',
    },
    vs: 'pb_mmr',
  },
  {
    id: 'pb_hr', name: 'Defective homologous recombination', chapter: 'pb-repair', tag: 'BRCA1 / BRCA2',
    s: 'A 36-year-old woman with **breast cancer** has a sister with ovarian cancer at 44. Her tumour cells cannot use the **intact sister chromatid as a template** to repair **double-strand breaks**, and the tumour is unusually **sensitive to PARP inhibitors**.',
    w: {
      'breast cancer': 'BRCA1 and BRCA2 are tumour suppressors: one faulty copy is inherited and the second is lost in the breast or ovarian cell.',
      'intact sister chromatid as a template': 'Homologous recombination copies the missing sequence from an undamaged homologous duplex, so the repair is exact.',
      'double-strand breaks': 'Without homologous recombination, breaks are joined by error-prone end joining, which loses DNA or makes translocations.',
      'sensitive to PARP inhibitors': 'PARP helps repair single-strand breaks; blocked, they become double-strand breaks that HR-deficient tumour cells cannot fix, so the cells die.',
    },
    x: 'Homologous recombination repairs double-strand breaks accurately, using a homologous DNA duplex as the template. It is defective in breast and ovarian cancers with BRCA1 or BRCA2 mutations and in some types of Fanconi anaemia. Nonhomologous end joining is the other double-strand break pathway; it needs no template, and DNA may be lost or translocated.',
    hy: ['Double-strand break repair: homologous recombination (exact; BRCA1/2, Fanconi anaemia) or nonhomologous end joining (no homology needed; error-prone).'],
    lookalikes: {
      pb_mmr: 'Mismatch repair defects cause colon and endometrial cancer with microsatellite instability.',
      pb_ner: 'NER defects cause skin cancers after sun exposure.',
      pb_helicase: 'Bloom syndrome (helicase) causes short stature, a sun-sensitive facial rash and many cancers from childhood.',
    },
    vs: 'pb_mmr',
  },
  {
    id: 'pb_helicase', name: 'Defective DNA helicase', chapter: 'pb-repair', tag: 'Bloom syndrome (BLM)',
    s: 'A 7-year-old boy is **very small for his age**, as he was at birth, and has a **red, sun-sensitive rash over his cheeks**. Chromosome studies show a striking increase in **sister chromatid exchanges**. His mutation affects the enzyme that **unwinds DNA at the replication fork**.',
    w: {
      'very small for his age': 'Growth failure that starts before birth is a hallmark of Bloom syndrome.',
      'red, sun-sensitive rash over his cheeks': 'Sunlight brings out a butterfly-shaped redness with small dilated vessels.',
      'sister chromatid exchanges': 'Without the BLM helicase, stalled replication forks are rescued by excess swapping between sister chromatids, the lab hallmark.',
      'unwinds DNA at the replication fork': 'Helicase separates the two strands so they can be copied ("helicase halves DNA").',
    },
    x: 'Helicase unwinds the template DNA at the replication fork. In Bloom syndrome (autosomal recessive, BLM, a RecQ helicase) the genome is unstable: short stature, a photosensitive facial rash, immune deficiency and a high risk of many cancers early in life.',
    hy: ['Replication: helicase unwinds, single-strand binding proteins hold strands apart, topoisomerases relieve supercoils, primase lays RNA primers, DNA polymerase extends 5′→3′, ligase joins Okazaki fragments.'],
    lookalikes: {
      pb_ner: 'Xeroderma pigmentosum also causes sun sensitivity, but with freckling and skin cancer, normal growth and normal sister chromatid exchange.',
      pb_hr: 'BRCA-related homologous recombination defects cause adult breast and ovarian cancer with normal growth.',
      pb_mmr: 'Mismatch repair defects cause colon and endometrial cancer in adults.',
    },
    vs: 'pb_ner',
  },

  // ── Mutation types ─────────────────────────────────────────────────────
  {
    id: 'pb_missense', name: 'Missense mutation', chapter: 'pb-mutation', tag: 'One amino acid swapped',
    s: 'A 4-year-old boy has painful swelling of his hands and feet. His haemoglobin has **valine instead of glutamic acid** at position 6 of the β chain. The change is a **single base substitution** (GAG to GTG) and **a full-length protein is still made**.',
    w: {
      'valine instead of glutamic acid': 'Swapping a charged amino acid for a hydrophobic one lets deoxygenated HbS molecules stick together into polymers that sickle the cell.',
      'single base substitution': 'One codon changes. Here A to T is a transversion (purine to pyrimidine).',
      'a full-length protein is still made': 'Only one amino acid changes: no stop codon appears and the reading frame is intact.',
    },
    x: 'A missense mutation is a point mutation that changes a codon so it encodes a different amino acid. If the new amino acid is chemically similar, it is called conservative. Sickle cell disease (Glu to Val at β6) is the classic example.',
    hy: ['Severity of change: silent << missense < nonsense < frameshift.', 'Transition: purine to purine or pyrimidine to pyrimidine; transversion: purine to pyrimidine or the reverse.'],
    lookalikes: {
      pb_nonsense: 'A nonsense mutation creates an early stop codon and a truncated protein.',
      pb_silent: 'A silent mutation changes the codon but not the amino acid.',
      pb_frameshift: 'A frameshift garbles every codon after the insertion or deletion.',
    },
    vs: 'pb_silent',
  },
  {
    id: 'pb_silent', name: 'Silent mutation', chapter: 'pb-mutation', tag: 'Same amino acid',
    s: 'Sequencing of a healthy blood donor finds that **codon 6 of her β-globin gene** reads **GAA** instead of GAG. Her haemoglobin electrophoresis and blood count are **completely normal**.',
    w: {
      'GAA': 'GAG and GAA both code for glutamic acid. The third position is the "wobble" position, and because the code is degenerate, many changes there keep the same amino acid.',
      'completely normal': 'The protein sequence is unchanged, so its function is unchanged.',
      'codon 6 of her β-globin gene': 'Codon 6 is where the sickle cell mutation (GAG to GTG) happens; here the change still codes for glutamate.',
    },
    x: 'A silent (synonymous) mutation changes a codon to another that codes for the same amino acid, usually at the third position. The genetic code is degenerate: most amino acids have several codons, but methionine (AUG) and tryptophan (UGG) have only one.',
    hy: ['Genetic code: unambiguous, degenerate (except Met and Trp), commaless and nonoverlapping, and nearly universal (mitochondria differ slightly).'],
    lookalikes: {
      pb_missense: 'A missense mutation changes the amino acid, as in sickle cell disease.',
      pb_nonsense: 'A nonsense mutation turns a codon into a stop codon.',
      pb_splice: 'A splice-site mutation changes how introns are removed, altering the mRNA.',
    },
    vs: 'pb_missense',
  },
  {
    id: 'pb_nonsense', name: 'Nonsense mutation', chapter: 'pb-mutation', tag: 'Premature stop codon',
    s: 'A child has severe β-thalassaemia with **no β-globin made at all**. Sequencing shows a single base change that turns codon 39 (CAG, glutamine) into **UAG** in the mRNA, and the mutant mRNA is **rapidly degraded**.',
    w: {
      'no β-globin made at all': 'Translation ends early, so no working β chain is made (β⁰-thalassaemia).',
      'UAG': 'UAG, UAA and UGA are stop codons. Release factors recognise them and end translation.',
      'rapidly degraded': 'Cells destroy mRNAs that carry an early stop codon (nonsense-mediated decay), which adds to the loss of protein.',
    },
    x: 'A nonsense mutation is a point mutation that creates an early stop codon, giving a short, usually useless protein ("stop the nonsense").',
    hy: ['Stop codons: UGA ("U Go Away"), UAA ("U Are Away"), UAG ("U Are Gone"). Start codon: AUG (methionine; fMet in bacteria).'],
    lookalikes: {
      pb_missense: 'A missense mutation swaps one amino acid and the protein stays full length.',
      pb_frameshift: 'A frameshift is an insertion or deletion that shifts every downstream codon; it often reaches a stop codon too, but the cause is a lost reading frame.',
      pb_splice: 'A splice-site mutation keeps an intron or skips an exon.',
    },
    vs: 'pb_frameshift',
  },
  {
    id: 'pb_frameshift', name: 'Frameshift mutation', chapter: 'pb-mutation', tag: 'Indel not divisible by 3',
    s: 'A 4-year-old boy waddles, **pushes on his thighs to stand up** and has **large, firm calves**. His dystrophin gene has a **deletion of 2 nucleotides**, so **every codon after it is misread**; **no dystrophin is seen on muscle biopsy**.',
    w: {
      'large, firm calves': 'Pseudohypertrophy: dead muscle fibres are replaced by fat and fibrous tissue.',
      'deletion of 2 nucleotides': 'Losing a number of bases that is not a multiple of 3 shifts the reading frame.',
      'every codon after it is misread': 'The ribosome reads triplets from a fixed start; once the frame shifts, downstream amino acids are wrong and an early stop codon usually follows.',
      'pushes on his thighs to stand up': 'Gowers sign: weak hip and thigh muscles force him to climb up his own legs.',
      'no dystrophin is seen on muscle biopsy': 'The frameshift leads to an early stop codon, so no working dystrophin is made (Duchenne).',
    },
    x: 'A frameshift mutation is an insertion or deletion of a number of nucleotides not divisible by 3. Everything downstream is misread, usually giving a truncated, non-functional protein. It can arise from polymerase slippage at repetitive sequences. Examples: Duchenne muscular dystrophy, Tay-Sachs disease.',
    hy: ['Duchenne: frameshift or nonsense mutation, so no dystrophin; Becker: in-frame deletion, so a shorter, partly working dystrophin.'],
    lookalikes: {
      pb_inframe: 'An in-frame deletion removes whole codons, keeps the frame and leaves a shorter but partly working protein, as in Becker.',
      pb_nonsense: 'A nonsense mutation is one base change that creates a stop codon; the frame is not shifted.',
      pb_missense: 'A missense mutation changes one amino acid.',
    },
    vs: 'pb_inframe',
  },
  {
    id: 'pb_inframe', name: 'In-frame (non-frameshift) deletion', chapter: 'pb-mutation', tag: 'Becker muscular dystrophy',
    s: 'A 16-year-old boy has **calf cramps on exercise and mild hip weakness but still walks normally**. **CK is high**. His dystrophin gene has a **deletion of three exons totalling 459 nucleotides**, and muscle biopsy shows **reduced, shortened dystrophin**.',
    w: {
      'deletion of three exons totalling 459 nucleotides': '459 is divisible by 3, so whole codons are lost and the reading frame after the deletion is kept.',
      'reduced, shortened dystrophin': 'The protein lacks a middle segment but keeps both ends, so it still partly anchors the muscle fibre to the matrix ("Becker is better").',
      'calf cramps on exercise and mild hip weakness but still walks normally': 'Some working dystrophin is still made, so the disease is milder and later (Becker).',
      'CK is high': 'Damaged muscle membranes still leak creatine kinase.',
    },
    x: 'When a deletion removes a multiple of 3 nucleotides, the frame is preserved and a shorter protein, missing some amino acids, is made. In Becker muscular dystrophy (X-linked recessive) this gives partly functional dystrophin and a milder disease starting in adolescence or early adulthood.',
    hy: ['Dystrophin (DMD) is the largest protein-coding human gene, so new mutations are common. Large deletions cause about two-thirds of Duchenne and Becker cases.'],
    lookalikes: {
      pb_frameshift: 'A frameshift deletion shifts the frame and abolishes dystrophin, as in Duchenne.',
      pb_splice: 'A splice-site mutation changes intron removal and alters the mRNA size.',
      pb_missense: 'A missense mutation swaps a single amino acid.',
    },
    vs: 'pb_frameshift',
  },
  {
    id: 'pb_splice', name: 'Splice-site mutation', chapter: 'pb-mutation', tag: 'Intron kept or exon skipped',
    s: 'A child has β-thalassaemia. The exons of the β-globin gene have **no stop codon and no frameshift**, but the **GU at the start of intron 1** is altered. A Northern blot shows β-globin **mRNA that is longer than normal**.',
    w: {
      'GU at the start of intron 1': 'Introns almost always begin with GU and end with AG; the spliceosome recognises these sites to cut the intron out.',
      'mRNA that is longer than normal': 'With the splice site lost, the intron stays in the mature mRNA (or a hidden site is used), so the transcript is the wrong size. Northern blots detect RNA, so they show splicing errors.',
      'no stop codon and no frameshift': 'The coding sequence is fine; the fault is in how the mRNA is cut and joined.',
    },
    x: 'A splice-site mutation alters a sequence that marks an intron boundary, so an intron is kept or an exon is skipped, and the protein is faulty. Examples: some β-thalassaemias, Gaucher disease and Marfan syndrome, and rare causes of cancer, dementia and epilepsy.',
    hy: ['Blots: Southern = DNA, Northern = RNA (shows splicing errors), Western = protein, Southwestern = DNA-binding proteins.'],
    lookalikes: {
      pb_nonsense: 'A nonsense mutation puts a stop codon inside an exon.',
      pb_frameshift: 'A frameshift is an insertion or deletion in the coding sequence that shifts the frame.',
      pb_missense: 'A missense mutation changes one amino acid and leaves the mRNA the normal size.',
    },
    vs: 'pb_nonsense',
  },

  // ── Inheritance mechanisms ─────────────────────────────────────────────
  {
    id: 'pb_anticipation', name: 'Anticipation (trinucleotide repeat expansion)', chapter: 'pb-inherit', tag: 'Huntington disease (CAG)',
    s: 'A 32-year-old man has jerky, dance-like movements and irritability. **His father developed the same illness at 50**. Testing shows **44 CAG repeats** in HTT, where his father has 40, and his illness **began earlier and is more severe**.',
    w: {
      '44 CAG repeats': 'DNA polymerase slips on repetitive stretches and adds repeats (slipped strand mispairing); in Huntington disease the expansion happens mostly during sperm formation.',
      'began earlier and is more severe': 'Longer repeats make a more toxic protein, so each generation gets the disease earlier and worse.',
      'His father developed the same illness at 50': 'Huntington is autosomal dominant; CAG repeats expand especially when passed from the father.',
    },
    x: 'In trinucleotide repeat diseases, the repeat can lengthen from one generation to the next, so onset comes earlier and severity increases: anticipation. Huntington disease (CAG, AD), myotonic dystrophy (CTG, AD), fragile X syndrome (CGG, X-linked) and Friedreich ataxia (GAA, AR).',
    hy: ['Repeat diseases: Huntington CAG, myotonic dystrophy CTG, fragile X CGG (expands during oogenesis), Friedreich ataxia GAA.'],
    lookalikes: {
      pb_heteroplasmy: 'Heteroplasmy gives variable severity in mitochondrial disease, passed only from the mother.',
      pb_upd: 'Uniparental disomy is inheriting both copies of a chromosome from one parent.',
      pb_mosaic: 'Somatic mosaicism is a mutation arising after fertilisation, present in only some tissues.',
    },
    vs: 'pb_heteroplasmy',
  },
  {
    id: 'pb_upd', name: 'Uniparental isodisomy', chapter: 'pb-inherit', tag: 'Both copies from one parent',
    s: 'A child has cystic fibrosis. Her **mother carries ΔF508**, but her **father carries no CFTR variant**, and paternity is confirmed. Marker analysis shows **both copies of chromosome 7 came from the mother and are identical**.',
    w: {
      'mother carries ΔF508': 'A recessive disease usually needs a faulty copy from each parent.',
      'father carries no CFTR variant': 'With no faulty paternal copy, ordinary Mendelian inheritance cannot explain the disease.',
      'both copies of chromosome 7 came from the mother and are identical': 'Identical copies (isodisomy) point to a meiosis II error, or duplication of one chromosome after fertilisation with loss of the other; the mother\'s one faulty allele is now present twice.',
    },
    x: 'In uniparental disomy, a child receives both copies of a chromosome from one parent and none from the other. The chromosome number is normal and most cases cause no disease. Isodisomy can unmask a recessive disorder when only one parent is a carrier; disomy of chromosome 15 causes Prader-Willi (maternal) or Angelman (paternal) syndrome.',
    hy: ['Heterodisomy = meiosis I error; isodisomy = meiosis II error or postzygotic duplication. Suspect UPD when a recessive disease occurs with only one carrier parent.'],
    lookalikes: {
      pb_gonadal: 'Germline mosaicism explains recurrence in siblings when neither parent shows the mutation in blood.',
      pb_mosaic: 'Somatic mosaicism leaves only some tissues carrying the mutation.',
      pb_loh: 'Loss of heterozygosity is loss of the normal allele in a tumour, not in every cell from conception.',
    },
    vs: 'pb_gonadal',
  },
  {
    id: 'pb_mosaic', name: 'Somatic mosaicism', chapter: 'pb-inherit', tag: 'McCune-Albright (GNAS)',
    s: 'A 6-year-old girl has **breast development and vaginal bleeding**, **large café-au-lait patches with jagged edges on one side of her body**, and bone lesions that fracture easily. The activating GNAS mutation is found in skin from a patch but **not in her blood**.',
    w: {
      'breast development and vaginal bleeding': 'A permanently active Gs protein keeps cAMP high in the ovary, so it makes hormones without pituitary signals (peripheral precocious puberty).',
      'large café-au-lait patches with jagged edges on one side of her body': 'The patches follow the paths along which an embryonic cell line spread, giving ragged "coast of Maine" borders.',
      'not in her blood': 'The mutation arose after fertilisation, so only descendants of that one cell carry it. In every cell it would be lethal.',
    },
    x: 'Somatic mosaicism is a mutation that arises in one cell during development and spreads to some tissues but not others. McCune-Albright syndrome (activating GNAS mutation in the Gs α-subunit) causes unilateral café-au-lait spots, polyostotic fibrous dysplasia and at least one endocrine problem, such as precocious puberty. It survives only in mosaic form.',
    hy: ['McCune-Albright: mosaic Gs-activating mutation; café-au-lait spots with ragged edges, polyostotic fibrous dysplasia, precocious puberty.'],
    lookalikes: {
      pb_gonadal: 'Germline mosaicism is limited to egg or sperm cells, so the parent is well and the child carries the mutation in every cell.',
      pb_heteroplasmy: 'Heteroplasmy is a mix of normal and mutant mitochondrial DNA.',
      pb_loh: 'Loss of heterozygosity is loss of a tumour suppressor\'s normal copy in a tumour.',
    },
    vs: 'pb_gonadal',
  },
  {
    id: 'pb_gonadal', name: 'Germline (gonadal) mosaicism', chapter: 'pb-inherit', tag: 'Recurrence with healthy parents',
    s: 'Two of a couple\'s children have severe osteogenesis imperfecta from the same **dominant COL1A1 mutation**. **Neither parent has the mutation in blood**, and both have normal bones. The couple asks why it has **happened twice**.',
    w: {
      'dominant COL1A1 mutation': 'A dominant disease in a child usually comes from an affected parent or from a new mutation in that child.',
      'Neither parent has the mutation in blood': 'Blood tests sample body (somatic) cells; a mutation confined to egg or sperm cells will not show.',
      'happened twice': 'A new mutation should not repeat in a second child; a repeat suggests a population of mutant germ cells in one parent.',
    },
    x: 'In germline (gonadal) mosaicism, a mutation is present only in a parent\'s egg or sperm cells. The parent is unaffected and tests normal in blood, yet more than one child can inherit the disease. Suspect it when a dominant or X-linked disorder recurs in the children of healthy parents.',
    hy: ['If parents and relatives do not have the disease but more than one child does, suspect gonadal (germline) mosaicism.'],
    lookalikes: {
      pb_mosaic: 'Somatic mosaicism affects some body tissues of the person themself, as in McCune-Albright.',
      pb_upd: 'Uniparental disomy gives one child two copies of a chromosome from one parent.',
      pb_anticipation: 'Anticipation is worsening of a repeat disease over generations, with an affected parent.',
    },
    vs: 'pb_mosaic',
  },
  {
    id: 'pb_heteroplasmy', name: 'Heteroplasmy', chapter: 'pb-inherit', tag: 'Mixed normal and mutant mtDNA',
    s: 'A 25-year-old woman has **recurrent stroke-like episodes and lactic acidosis**; muscle biopsy shows **ragged red fibres**. Her brother has only mild hearing loss and diabetes and her mother is well, yet **all three carry the same mitochondrial DNA mutation**.',
    w: {
      'recurrent stroke-like episodes and lactic acidosis': 'Mitochondria cannot make enough ATP by oxidative phosphorylation, so cells turn to anaerobic glycolysis and make lactate. Brain and muscle, with the highest energy needs, suffer most (MELAS).',
      'ragged red fibres': 'Muscle cells pile up abnormal mitochondria under their membrane, which stain red with a trichrome stain.',
      'all three carry the same mitochondrial DNA mutation': 'Each cell holds many mitochondria; the share of mutant mtDNA differs between people and tissues, so one mutation gives different severity.',
    },
    x: 'Heteroplasmy is the presence of both normal and mutant mitochondrial DNA in a person. Because the proportion varies between relatives and between tissues, mitochondrial diseases vary widely even within one family. mtDNA is passed only from the mother, to all of her children.',
    hy: ['Mitochondrial inheritance: from the mother to all children, never from the father; variable expression due to heteroplasmy. Examples: MELAS, MERRF, Leber hereditary optic neuropathy.'],
    lookalikes: {
      pb_anticipation: 'Anticipation is a repeat lengthening each generation, giving earlier and worse disease.',
      pb_lyonization: 'Skewed X-inactivation explains a carrier woman showing an X-linked disease.',
      pb_mosaic: 'Somatic mosaicism is a nuclear mutation arising after fertilisation, present in some tissues only.',
    },
    vs: 'pb_lyonization',
  },
  {
    id: 'pb_lyonization', name: 'Skewed X-inactivation', chapter: 'pb-inherit', tag: 'Carrier woman with an X-linked disease',
    s: 'A 24-year-old woman develops **haemolysis with bite cells after taking primaquine**. Her brother has G6PD deficiency, and she is **heterozygous**. Most of her red cells express **only the mutant allele**.',
    w: {
      'haemolysis with bite cells after taking primaquine': 'Without G6PD, red cells cannot make NADPH to keep glutathione reduced, so oxidant drugs denature haemoglobin and splenic macrophages bite the clumps out.',
      'heterozygous': 'Carrier women usually have enough normal cells to stay well.',
      'only the mutant allele': 'Early in development, one X in each cell is randomly silenced (methylated and condensed into a Barr body). If chance silences mostly the normal X, the woman shows the disease.',
    },
    x: 'X-inactivation (lyonization) randomly silences one X chromosome in each cell of an XX embryo, and every descendant cell keeps that choice. When inactivation is skewed, carrier women can show X-linked recessive diseases such as G6PD deficiency, haemophilia or Duchenne muscular dystrophy.',
    hy: ['Barr body = inactivated X (methylated heterochromatin) at the edge of the nucleus. Women with Turner syndrome (45,X) are also more likely to have X-linked recessive disorders.'],
    lookalikes: {
      pb_heteroplasmy: 'Heteroplasmy is variable mitochondrial DNA, inherited from the mother.',
      pb_upd: 'Uniparental disomy would make her inherit both X chromosomes from one parent.',
      pb_mosaic: 'Somatic mosaicism is a new mutation in some tissues; here she inherited the mutation in every cell.',
    },
    vs: 'pb_mosaic',
  },
  {
    id: 'pb_loh', name: 'Loss of heterozygosity', chapter: 'pb-inherit', tag: 'Two-hit tumour suppressor',
    s: 'A 1-year-old has a **white pupillary reflex** in both eyes; her father had an eye removed in infancy. She inherited **one mutant RB1 allele**, and her tumour cells have **lost the remaining normal allele**.',
    w: {
      'white pupillary reflex': 'Leukocoria: light reflects off the tumour instead of the red retina.',
      'one mutant RB1 allele': 'Every cell carries the first hit, so tumours are early and often in both eyes.',
      'lost the remaining normal allele': 'A tumour suppressor stops working only when both copies are lost: the second, normal copy must be deleted or mutated before cancer forms.',
    },
    x: 'Loss of heterozygosity is loss of the remaining normal allele of a tumour suppressor gene in a cell that already carries one faulty copy (the "two-hit" hypothesis). Hereditary retinoblastoma (first hit inherited) is early and bilateral; sporadic retinoblastoma needs two somatic hits and is unilateral. Oncogenes need only one hit.',
    hy: ['Loss of heterozygosity applies to tumour suppressors (RB1, TP53, Lynch genes), not to oncogenes.', 'Dominant negative mutation: a faulty protein that also blocks the normal one (eg, mutant p53 binding DNA and blocking the wild type).'],
    lookalikes: {
      pb_mosaic: 'Somatic mosaicism is a single new mutation in some tissues, not loss of the second copy.',
      pb_upd: 'Uniparental disomy is inheriting both copies of a chromosome from one parent.',
      pb_anticipation: 'Anticipation is repeat expansion over generations.',
    },
    vs: 'pb_upd',
  },
];
