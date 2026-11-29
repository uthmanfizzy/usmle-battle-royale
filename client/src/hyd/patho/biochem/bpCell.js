/**
 * HY Pathology · Biochemistry — cellular: organelles and trafficking,
 * collagen and matrix, lysosomal enzymes. The answer is the mechanism.
 * Format: see pathoCases.js. All wording is original.
 */
export default [
  // ── Organelles and trafficking ─────────────────────────────────────────
  {
    id: 'pb_m6p', name: 'Failure to add mannose-6-phosphate', chapter: 'pb-cell', tag: 'I-cell disease (mucolipidosis II)',
    s: 'A 1-year-old girl has coarse facial features, overgrown gums, clouded corneas, stiff joints and claw hands. **Lysosomal enzyme levels in her plasma are very high**, while her **fibroblasts are full of large inclusions** of undigested material.',
    w: {
      'Lysosomal enzyme levels in her plasma are very high': 'Without the mannose-6-phosphate tag, the Golgi sends lysosomal enzymes out of the cell by the default secretory route instead of to lysosomes.',
      'fibroblasts are full of large inclusions': 'Lysosomes that lack their enzymes fill with undigested material, seen as inclusion bodies ("I-cells").',
    },
    x: 'In the Golgi, N-acetylglucosamine-1-phosphotransferase adds mannose-6-phosphate to lysosomal enzymes so that receptors can direct them to lysosomes. In I-cell disease (autosomal recessive) this fails: the enzymes are secreted into the blood and lysosomes fill with debris. Coarse facies, gingival hyperplasia, corneal clouding, restricted joints, claw hands and kyphoscoliosis; often fatal in childhood.',
    hy: ['I-cell disease: faulty N-acetylglucosamine-1-phosphotransferase → no mannose-6-phosphate → lysosomal enzymes secreted (high plasma levels). Like Hurler syndrome but more severe.'],
    lookalikes: {
      pb_idua: 'In Hurler syndrome only one lysosomal enzyme (α-L-iduronidase) is missing; plasma levels of the others are normal.',
      pb_pex: 'A peroxisome biogenesis defect (Zellweger) causes very-long-chain fatty acid buildup with hypotonia, seizures and liver disease.',
      pb_cftr: 'CFTR misfolding traps a chloride channel in the ER; lysosomal enzymes are unaffected.',
    },
    vs: 'pb_idua',
  },
  {
    id: 'pb_pex', name: 'Defective peroxisome biogenesis', chapter: 'pb-cell', tag: 'Zellweger syndrome (PEX genes)',
    s: 'A newborn is **floppy** and has seizures, a high forehead and wide fontanelle, and an enlarged liver with jaundice. Plasma shows high **very-long-chain fatty acids and pipecolic acid**.',
    w: {
      'floppy': 'Brain development and myelin need plasmalogens and other lipids that peroxisomes make; neurons also fail to migrate normally.',
      'very-long-chain fatty acids and pipecolic acid': 'Peroxisomes are the only site of β-oxidation of very-long-chain fatty acids and of pipecolic acid breakdown. With no working peroxisomes, both build up.',
    },
    x: 'Zellweger syndrome (autosomal recessive) is a failure to build peroxisomes because of PEX gene mutations. Peroxisomes carry out β-oxidation of very-long-chain fatty acids and α-oxidation of branched-chain fatty acids, and make bile acids and plasmalogens. Infants have hypotonia, seizures, jaundice, hepatomegaly, craniofacial dysmorphism and die early.',
    hy: ['Peroxisome jobs: β-oxidation of VLCFA, α-oxidation of branched-chain fatty acids, amino acid and ethanol breakdown, bile acid and plasmalogen synthesis.'],
    lookalikes: {
      pb_abcd1: 'Adrenoleukodystrophy blocks only VLCFA import into peroxisomes; it presents in boys with adrenal failure and white matter loss.',
      pb_alphaox: 'Refsum disease blocks only α-oxidation; phytanic acid builds up, with retinitis pigmentosa and neuropathy later in life.',
      pb_m6p: 'I-cell disease is a lysosomal enzyme targeting defect with coarse features and high plasma lysosomal enzymes.',
    },
    vs: 'pb_abcd1',
  },
  {
    id: 'pb_alphaox', name: 'Defective peroxisomal α-oxidation', chapter: 'pb-cell', tag: 'Refsum disease (phytanic acid)',
    s: 'A 25-year-old man has night blindness from **retinitis pigmentosa**, loss of smell, hearing loss, an unsteady gait with **peripheral neuropathy**, and scaly skin. Plasma **phytanic acid** is very high. A diet low in dairy and ruminant fat helps.',
    w: {
      'retinitis pigmentosa': 'Phytanic acid accumulates in retinal cells, damaging rods first, so night vision goes first.',
      'peripheral neuropathy': 'Phytanic acid builds up in myelin and nerves.',
      'phytanic acid': 'Phytanic acid (from dairy and ruminant fat) has a methyl branch that blocks β-oxidation; it must first lose one carbon by α-oxidation, which happens only in peroxisomes.',
    },
    x: 'Refsum disease (autosomal recessive) is a defect in peroxisomal α-oxidation, so phytanic acid builds up. Findings: retinitis pigmentosa, anosmia, hearing loss, ataxia, peripheral neuropathy, ichthyosis and cardiac conduction defects. Treatment: a diet low in phytanic acid and plasmapheresis.',
    hy: ['α-oxidation of branched-chain fatty acids and β-oxidation of very-long-chain fatty acids are strictly peroxisomal.'],
    lookalikes: {
      pb_pex: 'Zellweger syndrome affects every peroxisomal function and is fatal in infancy.',
      pb_abcd1: 'Adrenoleukodystrophy raises VLCFA, not phytanic acid, and causes adrenal failure.',
      pb_vitE: 'Vitamin E deficiency also causes ataxia and neuropathy, but phytanic acid is normal and haemolysis can occur.',
    },
    vs: 'pb_abcd1',
  },
  {
    id: 'pb_abcd1', name: 'Defective VLCFA transport into peroxisomes', chapter: 'pb-cell', tag: 'X-linked adrenoleukodystrophy (ABCD1)',
    s: 'A 7-year-old boy has slipping school performance, clumsiness and poor vision. MRI shows **loss of white matter** at the back of the brain. He is tired, craves salt and looks **tanned**, with low cortisol. Plasma **very-long-chain fatty acids** are high, and a **maternal uncle** died of a similar illness.',
    w: {
      'loss of white matter': 'Very-long-chain fatty acids build up in myelin and set off inflammatory demyelination ("leuko").',
      'tanned': 'Adrenal failure raises ACTH; its precursor POMC also yields MSH, which darkens the skin.',
      'very-long-chain fatty acids': 'The ABCD1 transporter carries VLCFAs into peroxisomes for β-oxidation; without it they collect in the adrenal glands, white matter and testes.',
      'maternal uncle': 'X-linked recessive: affected males are linked through carrier women.',
    },
    x: 'X-linked adrenoleukodystrophy is caused by ABCD1 mutations that stop very-long-chain fatty acids entering peroxisomes for β-oxidation. VLCFAs accumulate in the adrenal glands, brain white matter and testes. It is progressive and can lead to adrenal crisis, loss of neurologic function and death.',
    hy: ['Adrenoleukodystrophy: X-linked recessive, ABCD1; VLCFA buildup in adrenal glands, white matter (leuko) and testes.'],
    lookalikes: {
      pb_pex: 'Zellweger syndrome also raises VLCFA, but in a floppy newborn with liver disease and facial dysmorphism.',
      pb_alphaox: 'Refsum disease raises phytanic acid and spares the adrenals.',
      pb_galc: 'Krabbe disease destroys oligodendrocytes in infancy (galactocerebrosidase); the adrenals are spared.',
    },
    vs: 'pb_pex',
  },
  {
    id: 'pb_dynein', name: 'Axonemal dynein arm defect', chapter: 'pb-cell', tag: 'Primary ciliary dyskinesia (Kartagener)',
    s: 'A 28-year-old man has had sinus infections and a wet cough all his life; CT shows **bronchiectasis**. His **heart is on the right side**. Semen analysis shows **sperm that cannot swim**, and **nasal nitric oxide is low**.',
    w: {
      'bronchiectasis': 'Cilia that cannot beat cannot clear mucus, so infections recur and damage the airways.',
      'heart is on the right side': 'Cilia in the embryo set left–right orientation; without their beating, sidedness is random, so about half of patients have situs inversus.',
      'sperm that cannot swim': 'The sperm tail is built on the same 9 + 2 axoneme, so it cannot move.',
      'nasal nitric oxide is low': 'Low nasal nitric oxide is used as a screening test.',
    },
    x: 'Motile cilia have a 9 + 2 arrangement of microtubules; axonemal dynein, an ATPase linking the outer doublets, slides them against each other to bend the cilium. In primary ciliary dyskinesia (autosomal recessive), dynein arms are defective and cilia are immotile: recurrent sinusitis, ear infections and bronchiectasis, infertility (and risk of ectopic pregnancy in women), and situs inversus in Kartagener syndrome.',
    hy: ['Primary ciliary dyskinesia: dynein arm defect → immotile cilia; low nasal nitric oxide is the screening test.'],
    lookalikes: {
      pb_cftr: 'Cystic fibrosis also causes bronchiectasis and male infertility, but from thick mucus and absent vas deferens, with a high sweat chloride and normal situs.',
      pb_snrnp: 'An snRNP assembly defect (spinal muscular atrophy) kills motor neurons; cilia are normal.',
      pb_m6p: 'I-cell disease is a lysosomal targeting defect with coarse features.',
    },
    vs: 'pb_cftr',
  },
  {
    id: 'pb_cftr', name: 'CFTR misfolding and failed trafficking', chapter: 'pb-cell', tag: 'Cystic fibrosis (ΔF508)',
    s: 'A 3-year-old with poor growth, greasy stools and repeated chest infections has a **sweat chloride of 80 mmol/L**. She is homozygous for **deletion of phenylalanine 508**. The channel protein is made but **is destroyed in the ER and never reaches the cell surface**.',
    w: {
      'sweat chloride of 80 mmol/L': 'In the sweat duct CFTR normally takes chloride back out of the sweat; without it, chloride stays in.',
      'deletion of phenylalanine 508': 'Losing three nucleotides removes one amino acid without shifting the frame, but this is enough to misfold the protein.',
      'is destroyed in the ER and never reaches the cell surface': 'ER quality control tags the misfolded protein for proteasome destruction, so little reaches the apical membrane. Correctors (lumacaftor, tezacaftor) help it fold and travel to the surface.',
    },
    x: 'CFTR is an ATP-gated chloride channel. In airways and gut it secretes chloride (with water and bicarbonate); in sweat ducts it reabsorbs chloride. ΔF508, the commonest mutation, is a folding and trafficking defect. Less chloride secretion plus more sodium uptake through ENaC dehydrates mucus, which blocks airways, pancreatic ducts and the vas deferens.',
    hy: ['Cystic fibrosis: autosomal recessive, CFTR on chromosome 7; high sweat chloride; high immunoreactive trypsinogen on newborn screening.', 'CFTR modulators: potentiators hold the channel open (ivacaftor); correctors help folding and trafficking (lumacaftor, tezacaftor).'],
    lookalikes: {
      pb_dynein: 'Primary ciliary dyskinesia also gives bronchiectasis and infertility, but with situs inversus and a normal sweat test.',
      pb_m6p: 'I-cell disease misroutes lysosomal enzymes, causing coarse features rather than lung and gut disease.',
      pb_a1at: 'α1-antitrypsin deficiency also traps a misfolded protein in the ER (of hepatocytes) but causes emphysema and cirrhosis in adults.',
    },
    vs: 'pb_dynein',
  },
  {
    id: 'pb_snrnp', name: 'Defective snRNP assembly', chapter: 'pb-cell', tag: 'Spinal muscular atrophy (SMN1)',
    s: 'A 3-month-old is **floppy** with a weak cry and **fasciculations of the tongue**; she lies with her legs flopped outwards and has no reflexes. SMN1 is deleted, so **small nuclear ribonucleoproteins are not assembled properly** in her motor neurons.',
    w: {
      'floppy': 'Anterior horn cells of the spinal cord die, giving symmetric lower motor neuron weakness ("floppy baby").',
      'fasciculations of the tongue': 'Denervated muscle fibres twitch on their own; the tongue shows it best.',
      'small nuclear ribonucleoproteins are not assembled properly': 'SMN protein helps build snRNPs, which join pre-mRNA to form the spliceosome that removes introns. Motor neurons are especially sensitive to the faulty splicing.',
    },
    x: 'Splicing removes introns from pre-mRNA using the spliceosome, built from snRNPs (small nuclear RNA bound to proteins). In spinal muscular atrophy (autosomal recessive), loss of SMN protein impairs snRNP assembly, and anterior horn cells degenerate, causing symmetric weakness and hypotonia from infancy.',
    hy: ['Anti-U1 snRNP antibodies: mixed connective tissue disease (also SLE and other rheumatic diseases). Anti-Smith antibodies (snRNP core proteins) are specific for SLE.'],
    lookalikes: {
      pb_splice: 'A splice-site mutation is a change in one gene\'s intron boundary; here the splicing machinery itself is faulty.',
      pb_dynein: 'A dynein arm defect makes cilia immotile, causing lung disease and infertility.',
      pb_m6p: 'I-cell disease misroutes lysosomal enzymes.',
    },
    vs: 'pb_splice',
  },

  // ── Collagen and matrix ────────────────────────────────────────────────
  {
    id: 'pb_hydrox', name: 'Impaired hydroxylation of proline and lysine', chapter: 'pb-ecm', tag: 'Vitamin C deficiency (scurvy)',
    s: 'A 70-year-old man who lives on tea and toast has **swollen, bleeding gums**, bruises and bleeding into a knee, and **corkscrew hairs with bleeding around the follicles**. An old wound on his leg has not healed.',
    w: {
      'swollen, bleeding gums': 'Without vitamin C, prolyl and lysyl hydroxylases cannot hydroxylate collagen in the RER, so triple helices are unstable and small vessels are fragile.',
      'corkscrew hairs with bleeding around the follicles': 'Weak collagen around hair follicles and their vessels leads to perifollicular haemorrhage and coiled hairs.',
    },
    x: 'Vitamin C is the cofactor for prolyl and lysyl hydroxylase. Hydroxyproline and hydroxylysine form the hydrogen bonds and cross-link sites that stabilise collagen. Scurvy causes swollen gums, easy bruising, haemarthrosis, anaemia, poor wound healing, perifollicular and subperiosteal haemorrhage and corkscrew hairs; a tea-and-toast diet is the classic setting.',
    hy: ['Collagen synthesis: Gly-X-Y chains → hydroxylation (vitamin C) → glycosylation → triple helix (procollagen) → exocytosis → cleavage of terminal propeptides (tropocollagen) → lysyl oxidase cross-links (copper).'],
    lookalikes: {
      pb_lox: 'Cross-linking needs copper-dependent lysyl oxidase outside the cell; Menkes disease causes kinky hair and neurodegeneration in infant boys.',
      pb_oi: 'Osteogenesis imperfecta is too little normal type I collagen: fractures and blue sclerae, not bleeding gums.',
      pb_vitk: 'Vitamin K deficiency causes bleeding with a prolonged PT; gums, hair and wounds are otherwise normal.',
    },
    vs: 'pb_lox',
  },
  {
    id: 'pb_oi', name: 'Reduced type I collagen production', chapter: 'pb-ecm', tag: 'Osteogenesis imperfecta (COL1A1/COL1A2)',
    s: 'A 3-year-old has had **six fractures after minor falls**. She has **blue sclerae** and **greyish, translucent teeth** that wear easily. Her father has hearing loss and short stature.',
    w: {
      'six fractures after minor falls': 'Type I collagen is the main protein of bone; with too little of it, bones are brittle. This can be mistaken for child abuse.',
      'blue sclerae': 'A thin sclera with little collagen lets the dark choroid show through.',
      'greyish, translucent teeth': 'Dentin is also type I collagen (dentinogenesis imperfecta).',
    },
    x: 'Osteogenesis imperfecta is most often autosomal dominant (COL1A1 or COL1A2) with reduced production of otherwise normal type I collagen, or faulty triple-helix formation. Features: fractures after minimal trauma, blue sclerae, dental imperfections and hearing loss from abnormal ossicles ("can\'t BITE": bones, eyes, teeth, ears). Bisphosphonates reduce fracture risk.',
    hy: ['Collagen types: I bone, skin, tendon, late wound repair; II cartilage, vitreous, nucleus pulposus; III vessels, skin, uterus, early wound repair; IV basement membrane ("SCAB").'],
    lookalikes: {
      pb_hydrox: 'Scurvy causes bleeding gums and poor wound healing, not repeated fractures with blue sclerae.',
      pb_col3: 'Vascular Ehlers-Danlos (type III) causes rupture of arteries, bowel and uterus.',
      pb_fbn1: 'Marfan syndrome (fibrillin-1) gives a tall build with lens dislocation and aortic dilatation; bones do not break easily.',
    },
    vs: 'pb_hydrox',
  },
  {
    id: 'pb_lox', name: 'Impaired lysyl oxidase cross-linking', chapter: 'pb-ecm', tag: 'Menkes disease (ATP7A, copper)',
    s: 'A 4-month-old boy has seizures, poor tone, poor growth and **brittle, kinky, steel-wool-like hair**. Serum **copper and ceruloplasmin are low**. Imaging shows twisted arteries with an aneurysm. His mutation is in a **copper transporter on the X chromosome**.',
    w: {
      'brittle, kinky, steel-wool-like hair': 'Copper-dependent enzymes are needed to cross-link hair keratin and to make pigment, so hair is fragile, twisted and pale.',
      'copper and ceruloplasmin are low': 'ATP7A moves dietary copper out of gut cells into the blood; when it fails, copper stays in the gut and the body is deficient.',
      'copper transporter on the X chromosome': 'ATP7A ("Absent copper") is X-linked; ATP7B ("copper Buildup") causes Wilson disease.',
    },
    x: 'Lysyl oxidase, a copper-containing enzyme, forms covalent cross-links between lysine and hydroxylysine residues of neighbouring tropocollagen molecules outside the cell, giving fibres their strength. In Menkes disease (X-linked recessive, ATP7A), copper is not absorbed and lysyl oxidase activity falls: brittle kinky hair, developmental delay, hypotonia and cerebral aneurysms.',
    hy: ['Menkes disease: ATP7A, impaired copper absorption → low lysyl oxidase activity → weak collagen cross-links.'],
    lookalikes: {
      pb_hydrox: 'Vitamin C deficiency blocks hydroxylation inside the cell, causing bleeding gums in a malnourished adult.',
      pb_col3: 'Vascular Ehlers-Danlos is a type III collagen gene defect, with normal copper.',
      pb_oi: 'Osteogenesis imperfecta is reduced type I collagen with fractures and blue sclerae.',
    },
    vs: 'pb_hydrox',
  },
  {
    id: 'pb_col3', name: 'Defective type III collagen', chapter: 'pb-ecm', tag: 'Vascular Ehlers-Danlos (COL3A1)',
    s: 'A 26-year-old woman dies of a **ruptured sigmoid colon**, a month after her **uterus tore during delivery**. She had **thin, translucent skin with visible veins** and bruised easily; her joints were only slightly hypermobile.',
    w: {
      'ruptured sigmoid colon': 'Type III collagen gives strength to the walls of hollow organs and vessels; when it is faulty they rupture.',
      'uterus tore during delivery': 'The pregnant uterus is rich in type III collagen.',
      'thin, translucent skin with visible veins': 'Type III collagen is abundant in skin and blood vessels; without it skin is thin rather than stretchy.',
    },
    x: 'Ehlers-Danlos syndromes are faulty collagen synthesis: hyperextensible skin, hypermobile joints and easy bruising. The vascular type (usually autosomal dominant, COL3A1) affects type III procollagen and is the most dangerous, with rupture of arteries (aorta), bowel and the pregnant uterus. The classical type involves type V collagen; the hypermobility type is the most common.',
    hy: ['Type III collagen ("threE D"): deficient in the vascular type of Ehlers-Danlos syndrome.'],
    lookalikes: {
      pb_fbn1: 'Marfan syndrome causes aortic rupture from cystic medial degeneration, with a tall build and lens dislocation.',
      pb_oi: 'Osteogenesis imperfecta is reduced type I collagen: fractures and blue sclerae.',
      pb_col4: 'Type IV collagen defects affect basement membranes in kidney, ear and eye (Alport syndrome).',
    },
    vs: 'pb_fbn1',
  },
  {
    id: 'pb_col4', name: 'Defective type IV collagen', chapter: 'pb-ecm', tag: 'Alport syndrome',
    s: 'A 17-year-old boy has had **blood in his urine** since childhood and now has proteinuria and a rising creatinine. He has **sensorineural hearing loss** and a **bulging front surface of the lens**. A maternal uncle needed dialysis at 30. Electron microscopy shows a **split, layered glomerular basement membrane**.',
    w: {
      'blood in his urine': 'Type IV collagen forms the meshwork of the glomerular basement membrane; when faulty, red cells leak through.',
      'sensorineural hearing loss': 'The cochlea has basement membranes made of the same type IV collagen chains.',
      'bulging front surface of the lens': 'The lens capsule is type IV collagen (anterior lenticonus).',
      'split, layered glomerular basement membrane': 'The thin, split "basket-weave" membrane is the hallmark on electron microscopy.',
    },
    x: 'Type IV collagen forms basement membranes (glomerulus, cochlea, lens). Alport syndrome, most often X-linked, is a defect in it: haematuria progressing to kidney failure, sensorineural hearing loss and eye problems. Goodpasture syndrome is the autoimmune counterpart: antibodies against type IV collagen.',
    hy: ['Type IV collagen: basement membrane ("under the floor"); defective in Alport syndrome, the target of antibodies in Goodpasture syndrome.'],
    lookalikes: {
      pb_col3: 'Type III collagen defects cause rupture of vessels and hollow organs.',
      pb_oi: 'Type I collagen defects cause brittle bones, blue sclerae and conductive hearing loss.',
      pb_fbn1: 'Fibrillin-1 defects (Marfan) dislocate the lens and dilate the aorta.',
    },
    vs: 'pb_col3',
  },
  {
    id: 'pb_fbn1', name: 'Defective fibrillin-1', chapter: 'pb-ecm', tag: 'Marfan syndrome (FBN1)',
    s: 'A 19-year-old basketball player is very tall with **long, slender fingers**, a sunken chest and **lenses displaced upward and outward**. Echo shows a **widened aortic root**. His father died suddenly at 40.',
    w: {
      'long, slender fingers': 'Fibrillin-1 normally holds TGF-β inactive in the matrix; without it, too much TGF-β signalling drives bone overgrowth.',
      'lenses displaced upward and outward': 'The lens zonules are made of fibrillin; when they are weak, the lens slips up and out ("Marfan fans out").',
      'widened aortic root': 'Cystic medial degeneration weakens the aortic wall, leading to dilatation, dissection or rupture, the most common cause of death.',
    },
    x: 'Marfan syndrome is autosomal dominant (FBN1 on chromosome 15) with variable expression. Fibrillin-1 is a glycoprotein that forms a sheath around elastin and sequesters TGF-β. Skeleton, heart and eyes are affected: tall stature with long limbs, arachnodactyly, pectus deformity, hypermobile joints, lens dislocation, aortic root dilatation, mitral valve prolapse and spontaneous pneumothorax.',
    hy: ['Marfan vs homocystinuria: AD vs AR; normal intellect vs reduced; aortic root dilatation vs thrombosis; lens up and out vs down and in.'],
    lookalikes: {
      pb_cbs: 'Homocystinuria gives a similar build, but lenses slip downward, with clots and intellectual disability.',
      pb_col3: 'Vascular Ehlers-Danlos causes arterial rupture in normal-height people with thin, translucent skin.',
      pb_oi: 'Osteogenesis imperfecta causes brittle bones and blue sclerae.',
    },
    vs: 'pb_cbs',
  },
  {
    id: 'pb_a1at', name: 'Unopposed elastase activity', chapter: 'pb-ecm', tag: 'α1-antitrypsin deficiency',
    s: 'A 38-year-old non-smoker is breathless; CT shows **emphysema worst at the lung bases**. He also has **cirrhosis**, and a liver biopsy shows **PAS-positive globules in hepatocytes**. Serum α1-antitrypsin is low.',
    w: {
      'emphysema worst at the lung bases': 'Neutrophil elastase digests the elastin of alveolar walls; normally α1-antitrypsin blocks it. The damage is panacinar and worst where blood flow is greatest, the bases.',
      'cirrhosis': 'The misfolded protein (PiZ) is trapped in the hepatocyte ER instead of being secreted, injuring the liver.',
      'PAS-positive globules in hepatocytes': 'These are the trapped α1-antitrypsin molecules.',
    },
    x: 'Elastin is the stretchy protein of lungs, large arteries, skin, vocal cords and ligaments; it is rich in non-hydroxylated proline, glycine and lysine and is cross-linked by lysyl oxidase outside the cell. Elastase breaks it down and is normally inhibited by α1-antitrypsin. In α1-antitrypsin deficiency (codominant), unopposed elastase causes early panacinar emphysema, and protein retained in the liver causes cirrhosis.',
    hy: ['α1-antitrypsin deficiency is codominant: panacinar emphysema at the bases and cirrhosis with PAS-positive globules.'],
    lookalikes: {
      pb_cftr: 'Cystic fibrosis causes bronchiectasis and biliary cirrhosis in childhood, with a high sweat chloride.',
      pb_fbn1: 'Marfan syndrome can cause pneumothorax but no liver disease and normal α1-antitrypsin.',
      pb_col3: 'Vascular Ehlers-Danlos is a type III collagen defect with organ rupture.',
    },
    vs: 'pb_cftr',
  },

  // ── Lysosomal enzymes ──────────────────────────────────────────────────
  {
    id: 'pb_hexa', name: 'Hexosaminidase A deficiency', chapter: 'pb-lysosome', tag: 'Tay-Sachs (GM2 ganglioside)',
    s: 'A 7-month-old of Ashkenazi Jewish descent is losing skills, **startles violently at sounds** and has brisk reflexes. Fundoscopy shows a **cherry-red spot at the macula**. The **liver and spleen are not enlarged**.',
    w: {
      'startles violently at sounds': 'Hyperacusis: GM2 ganglioside builds up in neurons throughout the brain.',
      'cherry-red spot at the macula': 'Lipid-filled ganglion cells whiten the retina around the fovea, which has no ganglion cells, so its normal red stands out.',
      'liver and spleen are not enlarged': 'This separates Tay-Sachs from Niemann-Pick disease, which also has a cherry-red spot.',
    },
    x: 'Tay-Sachs disease (autosomal recessive) is a deficiency of hexosaminidase A, so GM2 ganglioside accumulates. Progressive neurodegeneration, developmental regression, hyperreflexia, hyperacusis, a cherry-red macula and "onion-skin" lysosomes, with no hepatosplenomegaly.',
    hy: ['Tay-Sachs: hexosaminidase A ("TAy-SAx"), GM2 ganglioside; cherry-red spot, no hepatosplenomegaly.'],
    lookalikes: {
      pb_smpd: 'Niemann-Pick (sphingomyelinase) also has a cherry-red spot, but with hepatosplenomegaly and foam cells.',
      pb_galc: 'Krabbe disease causes peripheral neuropathy, optic atrophy and globoid cells, without a cherry-red spot.',
      pb_arsa: 'Metachromatic leukodystrophy is central and peripheral demyelination with sulfatides in urine.',
    },
    vs: 'pb_smpd',
  },
  {
    id: 'pb_agal', name: 'α-Galactosidase A deficiency', chapter: 'pb-lysosome', tag: 'Fabry disease (ceramide trihexoside)',
    s: 'A 16-year-old boy has **burning pain in his hands and feet** with exercise or fever, **cannot sweat**, and has clusters of **dark red spots between his navel and knees**. His uncle on his mother\'s side needed dialysis at 40.',
    w: {
      'burning pain in his hands and feet': 'Globotriaosylceramide builds up in small nerve fibres and their vessels, causing episodic neuropathic pain.',
      'cannot sweat': 'Sweat glands and their nerves are infiltrated (hypohidrosis).',
      'dark red spots between his navel and knees': 'Angiokeratomas: small dilated vessels in the skin of the "bathing trunk" area.',
    },
    x: 'Fabry disease is the X-linked recessive sphingolipidosis (all the others are autosomal recessive). Deficiency of α-galactosidase A lets ceramide trihexoside (globotriaosylceramide) accumulate in vessels, nerves, kidney and heart. Early: episodic peripheral neuropathy, angiokeratomas and hypohidrosis; late: kidney failure and cardiovascular disease. Treat with recombinant α-galactosidase.',
    hy: ['Fabry: α-galactosidase A, ceramide trihexoside, X-linked recessive.'],
    lookalikes: {
      pb_ids: 'Hunter syndrome is the other X-linked storage disease, with coarse features and aggressive behaviour.',
      pb_gba: 'Gaucher disease causes a huge spleen, bone crises and Gaucher cells.',
      pb_smpd: 'Niemann-Pick disease causes neurodegeneration, hepatosplenomegaly and foam cells in infancy.',
    },
    vs: 'pb_ids',
  },
  {
    id: 'pb_gba', name: 'Glucocerebrosidase deficiency', chapter: 'pb-lysosome', tag: 'Gaucher disease',
    s: 'A 20-year-old has a **huge spleen**, a low platelet count, episodes of severe **bone pain** and **avascular necrosis of the femoral head**. Marrow shows macrophages with **cytoplasm like crumpled tissue paper**.',
    w: {
      'huge spleen': 'Macrophages swollen with glucocerebroside fill the spleen and liver.',
      'bone pain': 'Lipid-laden macrophages pack the marrow, causing bone crises and pancytopenia.',
      'avascular necrosis of the femoral head': 'Marrow infiltration compromises bone blood supply.',
      'cytoplasm like crumpled tissue paper': 'Gaucher cells: macrophages stuffed with glucocerebroside in fibrillary stacks.',
    },
    x: 'Gaucher disease, the most common lysosomal storage disease (autosomal recessive), is a deficiency of glucocerebrosidase (β-glucosidase). Glucocerebroside accumulates in macrophages: hepatosplenomegaly, pancytopenia, osteoporosis, avascular necrosis of the femur and bone crises. Treat with recombinant glucocerebrosidase.',
    hy: ['Gaucher: glucocerebrosidase (β-glucosidase), glucocerebroside; Gaucher cells like crumpled tissue paper.'],
    lookalikes: {
      pb_smpd: 'Niemann-Pick disease has foamy macrophages and severe neurodegeneration in infancy.',
      pb_agal: 'Fabry disease causes painful neuropathy, angiokeratomas and kidney failure.',
      pb_idua: 'Hurler syndrome causes coarse features, corneal clouding and skeletal deformity.',
    },
    vs: 'pb_smpd',
  },
  {
    id: 'pb_smpd', name: 'Sphingomyelinase deficiency', chapter: 'pb-lysosome', tag: 'Niemann-Pick disease',
    s: 'A 6-month-old has an **enlarged liver and spleen**, is losing milestones and has a **cherry-red macula**. Bone marrow shows **foamy, lipid-laden macrophages**.',
    w: {
      'enlarged liver and spleen': 'Sphingomyelin and cholesterol fill macrophages in the liver and spleen.',
      'cherry-red macula': 'Lipid-laden retinal ganglion cells surround the fovea, as in Tay-Sachs.',
      'foamy, lipid-laden macrophages': 'Foam cells: stored sphingomyelin gives a bubbly cytoplasm.',
    },
    x: 'Niemann-Pick disease (autosomal recessive) is a deficiency of sphingomyelinase; sphingomyelin and cholesterol accumulate. Progressive neurodegeneration, hepatosplenomegaly, foam cells and a cherry-red spot ("No man picks his nose with his sphinger").',
    hy: ['Cherry-red spot: Tay-Sachs (no organomegaly) and Niemann-Pick (hepatosplenomegaly).'],
    lookalikes: {
      pb_hexa: 'Tay-Sachs also has a cherry-red spot, but the liver and spleen are normal.',
      pb_gba: 'Gaucher disease has a huge spleen with crumpled-paper macrophages and bone crises, usually without a cherry-red spot.',
      pb_galc: 'Krabbe disease destroys oligodendrocytes and shows globoid cells, without organomegaly.',
    },
    vs: 'pb_hexa',
  },
  {
    id: 'pb_arsa', name: 'Arylsulfatase A deficiency', chapter: 'pb-lysosome', tag: 'Metachromatic leukodystrophy',
    s: 'A 2-year-old who walked well becomes clumsy, then **falls often and loses words**. Nerve conduction is slow and MRI shows **symmetric white matter loss**. Urine has high **sulfatides (cerebroside sulfate)**.',
    w: {
      'falls often and loses words': 'Central and peripheral demyelination causes ataxia and dementia.',
      'symmetric white matter loss': 'Myelin made by oligodendrocytes breaks down.',
      'sulfatides (cerebroside sulfate)': 'Arylsulfatase A removes the sulfate from cerebroside sulfate; when missing, sulfatides build up in myelin-forming cells.',
    },
    x: 'Metachromatic leukodystrophy (autosomal recessive) is a deficiency of arylsulfatase A, so cerebroside sulfate accumulates. It causes central and peripheral demyelination with ataxia and dementia.',
    hy: ['Metachromatic leukodystrophy: arylsulfatase A, cerebroside sulfate; central and peripheral demyelination.'],
    lookalikes: {
      pb_galc: 'Krabbe disease is galactocerebrosidase deficiency with globoid cells and optic atrophy in early infancy.',
      pb_abcd1: 'Adrenoleukodystrophy raises very-long-chain fatty acids and causes adrenal failure in boys.',
      pb_hexa: 'Tay-Sachs causes neurodegeneration with hyperacusis and a cherry-red spot.',
    },
    vs: 'pb_galc',
  },
  {
    id: 'pb_galc', name: 'Galactocerebrosidase deficiency', chapter: 'pb-lysosome', tag: 'Krabbe disease',
    s: 'A 4-month-old is extremely irritable and stiff and has **stopped following faces** (optic atrophy). Nerve conduction shows a **peripheral neuropathy**. Brain biopsy shows **globoid cells**, large multinucleated macrophages.',
    w: {
      'stopped following faces': 'Optic nerve (CN II) atrophy from demyelination.',
      'peripheral neuropathy': 'Schwann cell myelin is affected as well as central myelin.',
      'globoid cells': 'Galactocerebroside builds up in macrophages; its toxic product psychosine destroys oligodendrocytes.',
    },
    x: 'Krabbe disease (autosomal recessive) is a deficiency of galactocerebrosidase (galactosylceramidase), so galactocerebroside and psychosine accumulate. Peripheral neuropathy, destruction of oligodendrocytes, developmental delay, optic atrophy and globoid cells.',
    hy: ['Krabbe: galactocerebrosidase, galactocerebroside and psychosine; globoid cells, optic atrophy, peripheral neuropathy.'],
    lookalikes: {
      pb_arsa: 'Metachromatic leukodystrophy is arylsulfatase A deficiency with sulfatides in urine.',
      pb_hexa: 'Tay-Sachs has a cherry-red spot and hyperacusis, not globoid cells.',
      pb_abcd1: 'Adrenoleukodystrophy affects older boys with adrenal failure and high VLCFA.',
    },
    vs: 'pb_arsa',
  },
  {
    id: 'pb_idua', name: 'α-L-iduronidase deficiency', chapter: 'pb-lysosome', tag: 'Hurler syndrome',
    s: 'A 2-year-old girl has coarse facial features, a large tongue, **clouded corneas**, noisy breathing, a **hunched back** and an enlarged liver and spleen. Urine contains **heparan sulfate and dermatan sulfate**.',
    w: {
      'clouded corneas': 'Glycosaminoglycans deposit in the cornea; corneas stay clear in Hunter syndrome.',
      'hunched back': 'Skeletal anomalies from glycosaminoglycan storage in bone and cartilage.',
      'heparan sulfate and dermatan sulfate': 'α-L-iduronidase removes iduronic acid from these glycosaminoglycans; without it they pile up in lysosomes and spill into urine.',
    },
    x: 'Hurler syndrome (autosomal recessive) is a deficiency of α-L-iduronidase, so heparan and dermatan sulfate accumulate. Developmental delay, hirsutism, skeletal anomalies, airway obstruction, clouded corneas and hepatosplenomegaly.',
    hy: ['Mucopolysaccharidoses: Hurler (α-L-iduronidase, AR, corneal clouding) and Hunter (iduronate-2-sulfatase, XR, clear corneas, aggression); both store heparan and dermatan sulfate.'],
    lookalikes: {
      pb_ids: 'Hunter syndrome is milder and X-linked, with aggression and clear corneas.',
      pb_m6p: 'I-cell disease looks similar but is more severe, with high plasma lysosomal enzymes.',
      pb_gba: 'Gaucher disease causes hepatosplenomegaly and bone crises without coarse features or corneal clouding.',
    },
    vs: 'pb_ids',
  },
  {
    id: 'pb_ids', name: 'Iduronate-2-sulfatase deficiency', chapter: 'pb-lysosome', tag: 'Hunter syndrome',
    s: 'A 5-year-old boy has coarse features, stiff joints, an enlarged liver and spleen, and **aggressive behaviour**. His **corneas are clear**. A **cousin through his mother** is similarly affected. Urine heparan and dermatan sulfate are high.',
    w: {
      'aggressive behaviour': 'Typical of Hunter syndrome.',
      'corneas are clear': 'Unlike Hurler syndrome ("Hunters see clearly").',
      'cousin through his mother': 'X-linked recessive inheritance through carrier women ("aim for the X").',
    },
    x: 'Hunter syndrome (X-linked recessive) is a deficiency of iduronate-2-sulfatase, so heparan and dermatan sulfate accumulate. It is a milder Hurler picture with aggressive behaviour and no corneal clouding.',
    hy: ['Hunter syndrome: iduronate-2 ("two")-sulfatase, X-linked recessive, no corneal clouding, aggressive behaviour.'],
    lookalikes: {
      pb_idua: 'Hurler syndrome is autosomal recessive and more severe, with clouded corneas.',
      pb_agal: 'Fabry disease, also X-linked, causes painful neuropathy and angiokeratomas, not coarse features.',
      pb_m6p: 'I-cell disease is a severe targeting defect with high plasma lysosomal enzymes.',
    },
    vs: 'pb_idua',
  },
];
