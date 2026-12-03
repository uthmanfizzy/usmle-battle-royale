/**
 * HY Pathology · Reproductive — uterus and cervix, vulva, ovary, breast,
 * testis and scrotum, prostate and penis. The answer is the mechanism
 * (the cell of origin, the hormone made, or how the lesion arises).
 * Format: see pathoCases.js. All wording is original.
 */
export default [
  // ── Uterus, cervix and vagina ──────────────────────────────────────────
  {
    id: 'pr_hpv', name: 'HPV E6 and E7 inactivating p53 and Rb', chapter: 'pr-uterus', tag: 'Cervical dysplasia (CIN)',
    s: 'A **28-year-old smoker with many sexual partners** has an abnormal Pap smear. Colposcopic biopsy from the **transformation zone** shows dysplasia through two-thirds of the epithelium, with **cells that have wrinkled nuclei and a clear halo** around them. **HPV-16** is detected.',
    w: {
      'transformation zone': 'The squamocolumnar junction is where metaplastic cells are most vulnerable to HPV; it is the area sampled by the Pap test.',
      'cells that have wrinkled nuclei and a clear halo': 'Koilocytes: raisin-like nuclei with a perinuclear halo are pathognomonic of HPV infection.',
      'HPV-16': 'High-risk HPV (16, 18) makes E6, which inactivates p53, and E7, which inactivates Rb ("6 before 7; P before R").',
      '28-year-old smoker with many sexual partners': 'Many partners raises HPV exposure; smoking makes progression more likely.',
    },
    x: 'Cervical dysplasia is disordered squamous growth that begins at the basal layer of the transformation zone and extends outward, graded CIN 1–3. It is associated with HPV-16 and HPV-18, whose E6 and E7 products disable p53 and Rb. It may progress slowly to invasive (usually squamous cell) carcinoma. Risk factors: multiple partners, HPV, smoking, early coitarche, DES exposure, immunocompromise.',
    hy: ['Invasive cervical carcinoma can invade laterally and block the ureters → hydronephrosis and renal failure.'],
    lookalikes: {
      pr_unopposed: 'Unopposed oestrogen causes endometrial hyperplasia and carcinoma, not cervical dysplasia.',
      pr_des: 'In utero DES exposure causes vaginal adenosis and clear cell adenocarcinoma.',
      pr_lichen_sclerosus: 'Lichen sclerosus is a chronic inflammatory vulvar disease that raises the risk of non-HPV vulvar cancer.',
    },
    vs: 'pr_des',
  },
  {
    id: 'pr_unopposed', name: 'Unopposed oestrogen stimulating the endometrium', chapter: 'pr-uterus', tag: 'Endometrial hyperplasia and endometrioid carcinoma',
    s: 'A 61-year-old woman with **obesity** who took **tamoxifen** for breast cancer has postmenopausal bleeding. She never had children. Biopsy shows **crowded, back-to-back glands with no stroma between them**.',
    w: {
      'obesity': 'Adipose tissue converts androgens to oestrone with aromatase, giving a steady oestrogen source after menopause.',
      'tamoxifen': 'Tamoxifen blocks oestrogen in the breast but acts like oestrogen on the endometrium.',
      'crowded, back-to-back glands with no stroma between them': 'Confluent glands without intervening stroma mark endometrioid carcinoma, which grows out of hyperplasia.',
    },
    x: 'Endometrial hyperplasia is abnormal gland proliferation, usually from oestrogen unopposed by progesterone: obesity, chronic anovulation (PCOS), nulliparity, HRT and tamoxifen. It presents with abnormal uterine bleeding and raises the risk of endometrial carcinoma, especially with nuclear atypia. Endometrioid carcinoma, the most common subtype, is linked to long-term unopposed oestrogen. Endometrial carcinoma is the most common gynaecologic cancer in resource-rich countries and usually arises after menopause.',
    hy: ['Postmenopausal bleeding needs an endometrial biopsy. Unopposed oestrogen: obesity, PCOS, nulliparity, HRT, tamoxifen.'],
    lookalikes: {
      pr_leiomyoma: 'Leiomyomas are oestrogen-sensitive smooth muscle tumours that shrink after menopause.',
      pr_granulosa: 'A granulosa cell tumour is another oestrogen source, presenting with an ovarian mass.',
      pr_adenomyosis: 'Adenomyosis places endometrium in the myometrium, giving a boggy uterus in younger women.',
    },
    vs: 'pr_granulosa',
  },
  {
    id: 'pr_adenomyosis', name: 'Endometrium growing into the myometrium', chapter: 'pr-uterus', tag: 'Adenomyosis',
    s: 'A 44-year-old with three children has heavy, very painful periods. Her uterus is **diffusely enlarged, globular, soft and tender**. Hysterectomy shows **endometrial glands and stroma deep in the muscle wall**.',
    w: {
      'diffusely enlarged, globular, soft and tender': 'Endometrial islands spread throughout the myometrium; they bleed and swell with each cycle.',
      'endometrial glands and stroma deep in the muscle wall': 'Likely from inward growth of the basal endometrial layer or metaplasia of remnant progenitor cells.',
    },
    x: 'Adenomyosis is endometrial tissue (glands and stroma) within the myometrium, perhaps from invagination of the basal endometrium or metaplasia of progenitor cells. It presents with abnormal uterine bleeding and dysmenorrhoea, and a diffusely enlarged, soft, tender ("boggy") uterus.',
    hy: ['Abnormal uterine bleeding causes "PALM-COEIN": polyp, adenomyosis, leiomyoma, malignancy/hyperplasia; coagulopathy, ovulatory, endometrial, iatrogenic, not yet classified.'],
    lookalikes: {
      pr_endometriosis: 'Endometriosis places endometrium OUTSIDE the uterus, with a usually normal-sized uterus.',
      pr_leiomyoma: 'Leiomyomas give a firm, nodular uterus with whorled smooth muscle.',
      pr_unopposed: 'Endometrial hyperplasia thickens the lining, without myometrial invasion.',
    },
    vs: 'pr_endometriosis',
  },
  {
    id: 'pr_endometriosis', name: 'Endometrial tissue outside the uterus', chapter: 'pr-uterus', tag: 'Endometriosis',
    s: 'A 29-year-old has painful periods, **pain during intercourse** and two years of infertility. Laparoscopy shows **yellow-brown "powder burn" spots on the peritoneum** and an ovarian cyst full of **thick, dark brown fluid**.',
    w: {
      'pain during intercourse': 'Deposits on the uterosacral ligaments and pouch of Douglas are stretched during intercourse.',
      'yellow-brown "powder burn" spots on the peritoneum': 'Ectopic endometrium bleeds with each cycle, leaving haemosiderin-stained lesions. Retrograde menstruation through the tubes is one route.',
      'thick, dark brown fluid': 'An endometrioma ("chocolate cyst"): old blood collecting in an ovarian implant.',
    },
    x: 'Endometriosis is endometrial tissue outside the uterus, perhaps from ectopic implantation (retrograde menses, lymphatics, blood vessels) or metaplasia of progenitor cells. It presents with dysmenorrhoea, dyspareunia, infertility and abnormal bleeding. Examination is usually normal but may show an immobile uterus, adnexal mass or uterosacral nodularity. It typically involves the pelvic peritoneum and ovaries.',
    hy: ['Endometriosis: powder-burn lesions, chocolate cysts; adenomyosis: boggy uterus.'],
    lookalikes: {
      pr_adenomyosis: 'Adenomyosis is endometrium inside the myometrium, with a boggy uterus.',
      pr_dysmenorrhea: 'Primary dysmenorrhoea is prostaglandin-driven pain with normal pelvic anatomy.',
      pr_ectopic: 'Ectopic pregnancy is an embryo implanted outside the uterus, with a positive hCG.',
    },
    vs: 'pr_adenomyosis',
  },
  {
    id: 'pr_asherman', name: 'Damage to the basal endometrial layer', chapter: 'pr-uterus', tag: 'Intrauterine adhesions (Asherman)',
    s: 'A 31-year-old has had **very light periods** and two miscarriages since a **dilation and curettage** for retained tissue after delivery. Hysteroscopy shows **fibrous bands joining the uterine walls**.',
    w: {
      'very light periods': 'With the basal layer scarred, little functional endometrium regrows each cycle.',
      'dilation and curettage': 'Vigorous curettage removes the basal layer from which the endometrium regenerates.',
      'fibrous bands joining the uterine walls': 'Adhesions form where raw surfaces heal together.',
    },
    x: 'Intrauterine adhesions are fibrous bands within the uterine cavity caused by damage to the basal endometrial layer, usually after dilation and curettage. They present with reduced menses, infertility, recurrent pregnancy loss and dysmenorrhoea (Asherman syndrome when symptomatic).',
    hy: ['Secondary amenorrhoea or light periods after a D&C = Asherman syndrome.'],
    lookalikes: {
      pr_adenomyosis: 'Adenomyosis causes HEAVY, painful periods with a boggy uterus.',
      pr_leiomyoma: 'Leiomyomas are smooth muscle tumours, often with heavy bleeding.',
      pr_poi: 'Primary ovarian insufficiency stops periods because of ovarian failure, with high FSH.',
    },
    vs: 'pr_poi',
  },
  {
    id: 'pr_leiomyoma', name: 'Oestrogen-sensitive smooth muscle tumour', chapter: 'pr-uterus', tag: 'Leiomyoma (fibroid)',
    s: 'A 38-year-old Black woman has heavy periods and pelvic pressure. Her uterus is **enlarged with a lumpy, nodular outline**. A removed nodule is well demarcated and shows a **whorled pattern of smooth muscle bundles**. The nodules **grew during pregnancy**.',
    w: {
      'enlarged with a lumpy, nodular outline': 'Fibroids are usually multiple: submucosal, intramural or subserosal.',
      'whorled pattern of smooth muscle bundles': 'A benign tumour of the myometrium with well-demarcated borders.',
      'grew during pregnancy': 'Fibroids are oestrogen-sensitive: they grow in pregnancy and shrink after menopause.',
    },
    x: 'Leiomyoma is a benign tumour of the myometrium and the most common gynaecologic tumour. It arises in reproductive-age women and is more common in Black women. Usually asymptomatic, but may cause abnormal uterine bleeding, pelvic pressure or pain, and reproductive problems.',
    hy: ['Leiomyoma: whorled smooth muscle, oestrogen-sensitive, shrinks after menopause.'],
    lookalikes: {
      pr_adenomyosis: 'Adenomyosis gives a diffusely enlarged, soft uterus, not discrete firm nodules.',
      pr_unopposed: 'Endometrial hyperplasia thickens the lining rather than the muscle.',
      pr_meigs: 'An ovarian fibroma is a spindle-cell ovarian mass with ascites and pleural effusion.',
    },
    vs: 'pr_adenomyosis',
  },
  {
    id: 'pr_dysmenorrhea', name: 'Prostaglandin-driven uterine ischaemia', chapter: 'pr-uterus', tag: 'Primary dysmenorrhoea',
    s: 'A 17-year-old has **cramping lower abdominal pain on the first two days of each period**, with nausea. Pelvic examination and ultrasound are normal. The pain is **relieved by ibuprofen**.',
    w: {
      'cramping lower abdominal pain on the first two days of each period': 'Shedding endometrium releases prostaglandins that make the uterus contract hard, cutting its own blood flow.',
      'relieved by ibuprofen': 'NSAIDs block cyclooxygenase, reducing prostaglandin production.',
    },
    x: 'Primary dysmenorrhoea is painful menses from uterine contractions that reduce blood flow and cause ischaemic pain, mediated by prostaglandins, with no pelvic disease. Treatment: NSAIDs, paracetamol, hormonal contraceptives.',
    hy: ['Primary dysmenorrhoea = prostaglandins, normal pelvis; secondary = endometriosis, adenomyosis, fibroids.'],
    lookalikes: {
      pr_endometriosis: 'Endometriosis also causes painful periods, but with dyspareunia, infertility and pelvic lesions.',
      pr_adenomyosis: 'Adenomyosis causes painful periods with an enlarged, boggy uterus.',
      pr_torsion: 'Adnexal torsion causes sudden severe pain unrelated to menses.',
    },
    vs: 'pr_endometriosis',
  },
  {
    id: 'pr_des', name: 'In utero DES exposure leaving glandular vaginal epithelium', chapter: 'pr-uterus', tag: 'Clear cell adenocarcinoma of the vagina',
    s: 'A 23-year-old has abnormal vaginal bleeding. Her **mother took diethylstilbestrol** during pregnancy. Biopsy of a vaginal mass shows clear cell adenocarcinoma arising from **patches of columnar glandular epithelium in the upper vagina**.',
    w: {
      'mother took diethylstilbestrol': 'DES, a synthetic oestrogen, disrupted Müllerian development in the fetus.',
      'patches of columnar glandular epithelium in the upper vagina': 'Vaginal adenosis: glandular epithelium persists where it should have been replaced by squamous epithelium.',
    },
    x: 'Clear cell adenocarcinoma of the vagina arises from vaginal adenosis (persistent glandular columnar epithelium in the proximal vagina) in women exposed to DES in utero. Most vaginal squamous cell carcinoma is secondary to cervical cancer; sarcoma botryoides (embryonal rhabdomyosarcoma, desmin positive) presents as a grape-like mass in girls under 4.',
    hy: ['Vaginal tumours: SCC (usually from cervix), clear cell adenocarcinoma (DES), sarcoma botryoides (young girls).'],
    lookalikes: {
      pr_hpv: 'HPV-driven cancers are squamous and arise at the cervical transformation zone.',
      pr_unopposed: 'Unopposed oestrogen affects the endometrium in older women.',
      pr_lichen_sclerosus: 'Lichen sclerosus is a vulvar inflammatory disease.',
    },
    vs: 'pr_hpv',
  },

  // ── Vulva ──────────────────────────────────────────────────────────────
  {
    id: 'pr_lichen_sclerosus', name: 'Chronic inflammatory thinning of vulvar skin', chapter: 'pr-vulva', tag: 'Lichen sclerosus',
    s: 'A 65-year-old has **intense vulvar itching and pain on passing urine**. There are **thin, porcelain-white plaques** around the vulva and anus in a **figure-of-eight pattern**, with **small tears**.',
    w: {
      'thin, porcelain-white plaques': 'Chronic inflammation thins the epidermis and replaces the dermis with pale, homogeneous collagen.',
      'figure-of-eight pattern': 'The disease often extends from the vulva around the anus.',
      'intense vulvar itching and pain on passing urine': 'Thin, inflamed skin itches and splits.',
      'small tears': 'The thinned skin is fragile and tears easily.',
    },
    x: 'Lichen sclerosus is a chronic, progressive inflammatory disease with porcelain-white plaques that can bleed, erode or ulcerate and may extend to the anus. It is more common before puberty and around or after menopause. It presents with intense itching, dyspareunia, dysuria and painful defecation. Benign, but slightly raises the risk of vulvar squamous cell carcinoma (the non-HPV type).',
    hy: ['Lichen sclerosus: thin white skin, slight SCC risk. Lichen simplex chronicus: thick leathery skin from scratching, no SCC risk.'],
    lookalikes: {
      pr_lichen_simplex: 'Lichen simplex chronicus is THICK, leathery skin from scratching, with no cancer risk.',
      pr_vulvar_paget: 'Extramammary Paget disease is a red, crusted intraepithelial adenocarcinoma.',
      pr_bartholin: 'A Bartholin cyst is a swelling from a blocked gland duct.',
    },
    vs: 'pr_lichen_simplex',
  },
  {
    id: 'pr_lichen_simplex', name: 'Squamous hyperplasia from chronic scratching', chapter: 'pr-vulva', tag: 'Lichen simplex chronicus',
    s: 'A 45-year-old with long-standing vulvar itching has **thick, leathery vulvar skin with exaggerated skin markings**. She admits she **scratches constantly, especially at night**. Biopsy shows squamous hyperplasia without atypia.',
    w: {
      'thick, leathery vulvar skin with exaggerated skin markings': 'Lichenification: the epidermis thickens in response to repeated rubbing.',
      'scratches constantly, especially at night': 'The itch–scratch cycle drives the change.',
    },
    x: 'Lichen simplex chronicus is hyperplasia of vulvar squamous epithelium from chronic rubbing or scratching, giving leathery, thick skin with enhanced markings. It is benign with no risk of squamous cell carcinoma.',
    hy: ['Lichen simplex chronicus: no malignant potential.'],
    lookalikes: {
      pr_lichen_sclerosus: 'Lichen sclerosus makes the skin THIN and white, and slightly raises cancer risk.',
      pr_vulvar_paget: 'Extramammary Paget disease is red and crusted, with malignant cells in the epidermis.',
      pr_bartholin: 'A Bartholin cyst is a discrete swelling beside the vaginal opening.',
    },
    vs: 'pr_lichen_sclerosus',
  },
  {
    id: 'pr_bartholin', name: 'Blocked Bartholin gland duct', chapter: 'pr-vulva', tag: 'Bartholin cyst and abscess',
    s: 'A 26-year-old has a **tender, warm swelling at the lower edge of one side of the vaginal opening** that has grown over a few days. It is fluctuant, and she has a low fever.',
    w: {
      'tender, warm swelling at the lower edge of one side of the vaginal opening': 'The Bartholin (greater vestibular) glands sit at about the 4 and 8 o\'clock positions; when their duct blocks, secretions collect into a cyst that can become infected.',
    },
    x: 'A Bartholin cyst is caused by blockage of the Bartholin gland duct, so gland fluid accumulates; it may become an abscess from obstruction and inflammation. Usually in reproductive-age women.',
    hy: ['Bartholin glands are the female homologue of the bulbourethral (Cowper) glands, from the urogenital sinus.'],
    lookalikes: {
      pr_lichen_sclerosus: 'Lichen sclerosus is a chronic white plaque, not a swelling.',
      pr_lichen_simplex: 'Lichen simplex chronicus is thick, itchy skin.',
      pr_vulvar_paget: 'Extramammary Paget disease is a red, crusted plaque.',
    },
    vs: 'pr_lichen_sclerosus',
  },
  {
    id: 'pr_vulvar_paget', name: 'Intraepithelial adenocarcinoma of vulvar skin', chapter: 'pr-vulva', tag: 'Extramammary Paget disease',
    s: 'A 70-year-old has a long-standing itchy, **red, crusted, weeping plaque** on the vulva. Biopsy shows **large cells with pale cytoplasm scattered within the epidermis**; there is **no underlying tumour**.',
    w: {
      'red, crusted, weeping plaque': 'Often mistaken for eczema or fungal infection.',
      'large cells with pale cytoplasm scattered within the epidermis': 'Paget cells: adenocarcinoma cells confined to the epidermis (carcinoma in situ).',
      'no underlying tumour': 'Unlike Paget disease of the nipple, vulvar Paget disease usually has no underlying carcinoma.',
    },
    x: 'Extramammary Paget disease is intraepithelial adenocarcinoma (carcinoma in situ) of the vulva, with a low risk of an underlying carcinoma, unlike Paget disease of the breast, which is always associated with an underlying carcinoma. It presents with itching, redness, crusting and ulcers.',
    hy: ['Paget of the nipple: always an underlying breast carcinoma. Paget of the vulva: usually none.'],
    lookalikes: {
      pr_paget_breast: 'Paget disease of the nipple is DCIS or invasive carcinoma spreading into nipple skin.',
      pr_lichen_sclerosus: 'Lichen sclerosus is white and thin, without malignant cells.',
      pr_lichen_simplex: 'Lichen simplex chronicus is thickened benign skin.',
    },
    vs: 'pr_paget_breast',
  },

  // ── Ovary ──────────────────────────────────────────────────────────────
  {
    id: 'pr_serous', name: 'Malignant tumour of tubal-type surface epithelium', chapter: 'pr-ovary', tag: 'Serous carcinoma',
    s: 'A 62-year-old woman with a **BRCA1 mutation** has **bloating and early fullness**. CT shows bilateral ovarian masses, **ascites and omental deposits**. **CA-125 is very high**, and histology shows papillae with **laminated calcifications**.',
    w: {
      'BRCA1 mutation': 'BRCA1 and BRCA2 (and Lynch syndrome) raise ovarian cancer risk.',
      'CA-125 is very high': 'A marker used to monitor response and relapse; it is not good for screening.',
      'laminated calcifications': 'Psammoma bodies, typical of serous tumours.',
      'ascites and omental deposits': 'Serous carcinoma spreads over the peritoneum.',
      'bloating and early fullness': 'Ascites and masses fill the abdomen.',
    },
    x: 'Epithelial tumours are typically serous (lined by fallopian-tube-type epithelium, often bilateral) or mucinous. Serous carcinoma is the most common malignant ovarian tumour. Ovarian tumours present with abdominal distension, bowel obstruction and pleural effusion. Risk rises with age, more lifetime ovulations (early menarche, late menopause, nulliparity), endometriosis and BRCA or Lynch mutations; risk falls with pregnancy, breastfeeding, OCPs and tubal ligation.',
    hy: ['Serous cystadenoma: most common benign ovarian tumour. Serous carcinoma: most common malignant, psammoma bodies.'],
    lookalikes: {
      pr_granulosa: 'A granulosa cell tumour makes oestrogen and inhibin, with Call-Exner bodies.',
      pr_dysgerminoma: 'Dysgerminoma is a germ cell tumour of adolescents with raised hCG and LDH.',
      pr_meigs: 'An ovarian fibroma can cause ascites and pleural effusion, but it is a benign spindle-cell tumour.',
    },
    vs: 'pr_meigs',
  },
  {
    id: 'pr_granulosa', name: 'Oestrogen-secreting granulosa cell tumour', chapter: 'pr-ovary', tag: 'Granulosa cell tumour',
    s: 'A 55-year-old woman has **postmenopausal bleeding** and **breast tenderness**. **Endometrial biopsy shows hyperplasia**. A solid ovarian mass is found; histology shows cells around small pink fluid-filled spaces (**Call-Exner bodies**), and **serum inhibin is high**.',
    w: {
      'postmenopausal bleeding': 'The tumour makes oestrogen, which stimulates the endometrium after menopause.',
      'Call-Exner bodies': 'Granulosa cells arranged haphazardly around collections of eosinophilic fluid, resembling primordial follicles.',
      'serum inhibin is high': 'Granulosa cells normally make inhibin; it is the tumour marker.',
      'breast tenderness': 'The tumour makes oestrogen, which stimulates breast tissue.',
      'Endometrial biopsy shows hyperplasia': 'Unopposed oestrogen thickens the endometrium.',
    },
    x: 'Granulosa cell tumour is the most common malignant sex cord stromal tumour, mainly in women in their 50s. It often makes oestrogen and/or progesterone, causing postmenopausal bleeding, endometrial hyperplasia, breast tenderness, and precocious puberty in girls. Histology: Call-Exner bodies; marker: inhibin.',
    hy: ['Sex cord stromal: fibroma (Meigs), thecoma (oestrogen), Sertoli-Leydig (androgen), granulosa (oestrogen, inhibin, Call-Exner).'],
    lookalikes: {
      pr_sertoli_leydig: 'A Sertoli-Leydig tumour makes ANDROGENS, causing virilisation.',
      pr_unopposed: 'Obesity and tamoxifen also cause unopposed oestrogen, but without an ovarian mass or raised inhibin.',
      pr_serous: 'Serous carcinoma is epithelial, with CA-125 and psammoma bodies.',
    },
    vs: 'pr_sertoli_leydig',
  },
  {
    id: 'pr_sertoli_leydig', name: 'Androgen-secreting ovarian stromal tumour', chapter: 'pr-ovary', tag: 'Sertoli-Leydig cell tumour',
    s: 'A 28-year-old woman develops **rapidly worsening facial hair, a deeper voice, temporal balding and clitoral enlargement** over 6 months. Testosterone is very high; DHEA-S is normal. A **gray-yellow ovarian mass** shows tubules lined by Sertoli-like cells with **Leydig cells between them**.',
    w: {
      'rapidly worsening facial hair, a deeper voice, temporal balding and clitoral enlargement': 'Rapid virilisation suggests a tumour making androgens, not PCOS.',
      'gray-yellow ovarian mass': 'A sex cord stromal tumour resembling testicular tissue.',
      'Leydig cells between them': 'The Leydig-type cells make testosterone. A normal DHEA-S points away from an adrenal source.',
    },
    x: 'A Sertoli-Leydig cell tumour is a usually benign sex cord stromal tumour that resembles testicular histology: seminiferous-type tubules lined by Sertoli cells, surrounded by interstitial Leydig cells. It may produce androgens and cause virilisation (hirsutism, androgenetic alopecia, clitoral enlargement).',
    hy: ['Rapid virilisation + very high testosterone + normal DHEA-S = ovarian androgen-secreting tumour.'],
    lookalikes: {
      pr_pcos: 'PCOS causes slowly developing hirsutism with irregular periods and many small follicles.',
      pr_granulosa: 'A granulosa cell tumour makes OESTROGEN.',
      pr_aromatase: 'Aromatase deficiency is congenital and virilises a newborn girl.',
    },
    vs: 'pr_pcos',
  },
  {
    id: 'pr_struma', name: 'Thyroid tissue within a teratoma', chapter: 'pr-ovary', tag: 'Struma ovarii (mature teratoma)',
    s: 'A 35-year-old has palpitations, weight loss and a **suppressed TSH** but **no goitre and low thyroid iodine uptake in the neck**. Pelvic imaging shows an ovarian cyst containing **fat, hair and a tooth**, and part of it is **solid thyroid tissue**.',
    w: {
      'suppressed TSH': 'Thyroid hormone is being made outside the thyroid, and it switches off TSH.',
      'no goitre and low thyroid iodine uptake in the neck': 'The neck gland is suppressed; the hormone comes from elsewhere.',
      'fat, hair and a tooth': 'A mature cystic teratoma (dermoid cyst) contains tissue from all three germ layers.',
      'solid thyroid tissue': 'Struma ovarii: a monodermal teratoma made of thyroid tissue, which can cause hyperthyroidism.',
    },
    x: 'Mature cystic teratoma (dermoid cyst) is the most common ovarian tumour in young women; it is benign and contains elements from all three germ layers (teeth, hair, sebum). It may be painful from ovarian enlargement or torsion. A monodermal form made of thyroid tissue (struma ovarii) may cause hyperthyroidism. Malignant transformation is rare, usually to squamous cell carcinoma.',
    hy: ['Immature teratoma: malignant, contains fetal neuroectoderm, usually before 20.'],
    lookalikes: {
      pr_hcg_tsh: 'hCG-driven hyperthyroidism occurs in molar pregnancy, with a very high hCG.',
      pr_dysgerminoma: 'Dysgerminoma is a malignant germ cell tumour of uniform "fried egg" cells.',
      pr_yolk: 'A yolk sac tumour is a malignant germ cell tumour with high AFP.',
    },
    vs: 'pr_hcg_tsh',
  },
  {
    id: 'pr_meigs', name: 'Fibroma with ascites and pleural effusion', chapter: 'pr-ovary', tag: 'Meigs syndrome',
    s: 'A 58-year-old has breathlessness and a **"pulling" feeling in the groin**. She has a **solid ovarian mass, ascites and a right pleural effusion**. The mass is a **bundle of spindle-shaped fibroblasts**, and the fluid disappears after it is removed.',
    w: {
      '"pulling" feeling in the groin': 'A heavy solid ovarian mass drags on its attachments.',
      'solid ovarian mass, ascites and a right pleural effusion': 'Meigs triad. Fluid made by the tumour surface leaks into the peritoneum and passes through the diaphragm to the pleura.',
      'bundle of spindle-shaped fibroblasts': 'An ovarian fibroma, a benign sex cord stromal tumour.',
    },
    x: 'Ovarian fibroma is a benign sex cord stromal tumour made of spindle-shaped fibroblasts. Meigs syndrome is the triad of ovarian fibroma, ascites and pleural effusion, which resolves when the tumour is removed. Ascites with an ovarian mass is not always cancer.',
    hy: ['Meigs syndrome: ovarian fibroma + ascites + pleural effusion.'],
    lookalikes: {
      pr_serous: 'Serous carcinoma also causes ascites, but with omental spread and a high CA-125.',
      pr_granulosa: 'A granulosa cell tumour makes oestrogen.',
      pr_leiomyoma: 'A leiomyoma is a smooth muscle tumour of the uterus.',
    },
    vs: 'pr_serous',
  },
  {
    id: 'pr_yolk', name: 'AFP-secreting endodermal sinus tumour', chapter: 'pr-ovary', tag: 'Yolk sac tumour',
    s: 'A 17-year-old has a rapidly growing pelvic mass. **AFP is very high**; hCG is normal. The mass is **yellow and friable**, and histology shows structures that **resemble primitive glomeruli**.',
    w: {
      'AFP is very high': 'Yolk sac elements make AFP; it is highly characteristic.',
      'yellow and friable': 'A haemorrhagic, aggressive malignant mass.',
      'resemble primitive glomeruli': 'Schiller-Duval bodies: a central vessel surrounded by tumour cells.',
    },
    x: 'Yolk sac (endodermal sinus) tumour is a malignant, aggressive germ cell tumour that differentiates toward extra-embryonic yolk sac. About half have Schiller-Duval bodies; AFP is the tumour marker. It occurs in children and young adult women, and in the testis it is the most common tumour in boys under 3.',
    hy: ['Germ cell tumour markers: dysgerminoma/seminoma — hCG, LDH, PLAP; yolk sac — AFP; choriocarcinoma — hCG.'],
    lookalikes: {
      pr_dysgerminoma: 'Dysgerminoma raises hCG and LDH, with sheets of "fried egg" cells.',
      pr_struma: 'A mature teratoma is benign, with hair, teeth and sebum.',
      pr_chorio: 'Choriocarcinoma raises hCG and spreads to the lungs.',
    },
    vs: 'pr_dysgerminoma',
  },
  {
    id: 'pr_dysgerminoma', name: 'Undifferentiated germ cell tumour of the ovary', chapter: 'pr-ovary', tag: 'Dysgerminoma',
    s: 'A 16-year-old has a large, solid ovarian mass. **LDH and hCG are raised**, AFP is normal. Histology shows **sheets of uniform cells with clear cytoplasm and central nuclei**.',
    w: {
      'LDH and hCG are raised': 'Dysgerminoma markers (some tumours contain hCG-making syncytiotrophoblast cells).',
      'sheets of uniform cells with clear cytoplasm and central nuclei': '"Fried egg" cells: the ovarian equivalent of testicular seminoma.',
    },
    x: 'Dysgerminoma is a malignant germ cell tumour that stays undifferentiated. It is the most common malignant germ cell tumour in adolescents, equivalent to male seminoma but rarer, with sheets of uniform "fried egg" cells. Tumour markers: hCG and LDH.',
    hy: ['Dysgerminoma (ovary) = seminoma (testis).'],
    lookalikes: {
      pr_yolk: 'A yolk sac tumour has a very high AFP and Schiller-Duval bodies.',
      pr_seminoma: 'Seminoma is the testicular counterpart.',
      pr_serous: 'Serous carcinoma is epithelial, in older women, with CA-125.',
    },
    vs: 'pr_yolk',
  },
  {
    id: 'pr_torsion', name: 'Twisting that blocks venous outflow, then arterial inflow', chapter: 'pr-ovary', tag: 'Adnexal torsion',
    s: 'A 24-year-old with a known 7 cm **dermoid cyst** has **sudden severe one-sided pelvic pain**, nausea and vomiting. Doppler shows an enlarged, **swollen ovary with reduced blood flow**. Pregnancy test is negative.',
    w: {
      'dermoid cyst': 'An ovarian mass makes the ovary heavy enough to twist on its pedicle.',
      'sudden severe one-sided pelvic pain': 'The ovary and tube twist around the infundibulopelvic and ovarian ligaments.',
      'swollen ovary with reduced blood flow': 'Twisting first compresses the thin-walled veins and lymphatics, so the ovary swells; continued arterial inflow then stops, causing necrosis and bleeding.',
    },
    x: 'Adnexal torsion is twisting of the ovary and fallopian tube around the infundibulopelvic and ovarian ligaments. Compression of the ovarian vessels blocks lymphatic and venous outflow, the ovary becomes oedematous, and eventually arterial inflow stops, causing necrosis and local haemorrhage. It is associated with ovarian masses and cysts and is a surgical emergency.',
    hy: ['The infundibulopelvic (suspensory) ligament carries the ovarian vessels; ligating it risks the ureter.'],
    lookalikes: {
      pr_ectopic: 'A ruptured ectopic pregnancy also causes sudden pain, but the pregnancy test is positive.',
      pr_theca_lutein: 'Theca lutein cysts enlarge both ovaries from very high hCG.',
      pr_endometriosis: 'Endometriosis causes cyclical pain over months.',
    },
    vs: 'pr_ectopic',
  },

  // ── Breast ─────────────────────────────────────────────────────────────
  {
    id: 'pr_ecadherin', name: 'Loss of E-cadherin', chapter: 'pr-breast', tag: 'Lobular carcinoma',
    s: 'A 55-year-old has a vague thickening in her breast that is hard to see on mammography. Biopsy shows **small cells in single-file rows** infiltrating the stroma, with **no duct formation**. Staining for **E-cadherin is absent**; MRI finds **lesions in both breasts**.',
    w: {
      'small cells in single-file rows': 'Without E-cadherin, the adhesion molecule that holds epithelial cells together, cells cannot form ducts or glands and slip through stroma one by one.',
      'no duct formation': 'Lobular carcinoma does not form glands and often lacks a desmoplastic response, so it is hard to feel and image.',
      'E-cadherin is absent': 'Loss of E-cadherin defines both lobular carcinoma in situ and invasive lobular carcinoma.',
      'lesions in both breasts': 'Lobular carcinoma is often bilateral and multifocal.',
    },
    x: 'Lobular carcinoma lacks E-cadherin ("lobular carcinoma lacks cadherin and forms lines of cells"). Lobular carcinoma in situ has no mass or calcifications (an incidental finding) and raises the risk of cancer in either breast. Invasive lobular carcinoma forms single-file rows, no ducts and often no desmoplasia, and is often bilateral with multiple lesions.',
    hy: ['LCIS: risk in either breast; DCIS: risk in the same breast and quadrant.'],
    lookalikes: {
      pr_dcis: 'Ductal carcinoma in situ fills ducts and shows microcalcifications on mammography.',
      pr_inflammatory: 'Inflammatory carcinoma invades dermal lymphatics, giving a red, swollen breast.',
      pr_fibroadenoma: 'A fibroadenoma is a benign, well-defined, mobile mass in younger women.',
    },
    vs: 'pr_dcis',
  },
  {
    id: 'pr_dcis', name: 'Neoplastic cells filling ducts without invasion', chapter: 'pr-breast', tag: 'Ductal carcinoma in situ',
    s: 'A 52-year-old has a normal breast examination, but screening mammography shows **clustered microcalcifications**. Biopsy shows atypical cells **filling the ductal lumen**, with **an intact basement membrane**.',
    w: {
      'clustered microcalcifications': 'Necrotic tumour cells in the centre of the ducts calcify; DCIS is often found this way before a mass forms.',
      'filling the ductal lumen': 'It arises from ductal atypia.',
      'an intact basement membrane': 'No invasion: an early malignancy that usually does not form a mass.',
    },
    x: 'Ductal carcinoma in situ fills the ductal lumen, arises from ductal atypia and does not penetrate the basement membrane. It is often seen early as microcalcifications on mammography. Breast cancer usually arises from the terminal duct lobular unit; ER, PR or HER2 overexpression is common.',
    hy: ['Breast cancer risk factors: age, atypical hyperplasia, family history, BRCA1/2, more oestrogen exposure, postmenopausal obesity, more menstrual cycles, no breastfeeding, late first pregnancy, alcohol.'],
    lookalikes: {
      pr_ecadherin: 'Lobular carcinoma in situ has no calcifications or mass and lacks E-cadherin.',
      pr_paget_breast: 'Paget disease is DCIS or carcinoma spreading into nipple skin.',
      pr_papilloma: 'An intraductal papilloma is a benign tumour beneath the areola causing nipple discharge.',
    },
    vs: 'pr_ecadherin',
  },
  {
    id: 'pr_paget_breast', name: 'Underlying carcinoma spreading into nipple skin', chapter: 'pr-breast', tag: 'Paget disease of the nipple',
    s: 'A 60-year-old has a **red, scaly, eczema-like rash of one nipple and areola** that has not improved with steroid cream. Biopsy shows **large malignant cells within the epidermis**, and imaging finds **DCIS in the ducts behind the nipple**.',
    w: {
      'red, scaly, eczema-like rash of one nipple and areola': 'Unilateral "eczema" of the nipple that does not settle needs a biopsy.',
      'large malignant cells within the epidermis': 'Paget cells: intraepithelial adenocarcinoma cells.',
      'DCIS in the ducts behind the nipple': 'The tumour cells travel up the lactiferous ducts into the nipple skin; there is always an underlying carcinoma.',
    },
    x: 'Paget disease of the breast is extension of underlying DCIS or invasive breast cancer up the lactiferous ducts and into the nipple skin, causing eczematous patches over the nipple and areola. Paget cells are intraepithelial adenocarcinoma cells.',
    hy: ['Paget disease of the nipple always signals an underlying carcinoma.'],
    lookalikes: {
      pr_vulvar_paget: 'Extramammary (vulvar) Paget disease usually has no underlying carcinoma.',
      pr_inflammatory: 'Inflammatory carcinoma makes the whole breast red and swollen, with peau d\'orange.',
      pr_dcis: 'DCIS alone stays within the ducts and does not reach the skin.',
    },
    vs: 'pr_vulvar_paget',
  },
  {
    id: 'pr_inflammatory', name: 'Tumour invading dermal lymphatics', chapter: 'pr-breast', tag: 'Inflammatory breast carcinoma',
    s: 'A 48-year-old has a breast that became **warm, red, swollen and painful over three weeks**, with **skin dimpled like orange peel**. There is **no discrete lump**, and antibiotics did not help.',
    w: {
      'warm, red, swollen and painful over three weeks': 'Tumour cells block lymphatic channels in the dermis, mimicking infection.',
      'skin dimpled like orange peel': 'Peau d\'orange: the skin swells with lymph between hair follicles, which are tethered and look exaggerated.',
      'no discrete lump': 'Inflammatory carcinoma usually lacks a palpable mass.',
    },
    x: 'Inflammatory breast carcinoma is dermal lymphatic invasion by breast cancer, causing a warm, swollen, red, painful breast with peau d\'orange. It has a poor prognosis (about 50% 5-year survival) and is often mistaken for mastitis or Paget disease.',
    hy: ['"Mastitis" not responding to antibiotics, especially when not breastfeeding, suggests inflammatory carcinoma.'],
    lookalikes: {
      pr_paget_breast: 'Paget disease affects only the nipple and areola skin.',
      pr_ecadherin: 'Lobular carcinoma presents as an ill-defined thickening without redness.',
      pr_fibroadenoma: 'A fibroadenoma is a painless, mobile, benign lump.',
    },
    vs: 'pr_paget_breast',
  },
  {
    id: 'pr_fibroadenoma', name: 'Oestrogen-sensitive fibroepithelial growth', chapter: 'pr-breast', tag: 'Fibroadenoma',
    s: 'A 23-year-old has a **small, firm, rubbery, very mobile** breast lump that **becomes larger and tender before her periods**. Ultrasound shows a well-defined solid mass made of fibrous tissue and glands.',
    w: {
      'small, firm, rubbery, very mobile': 'A well-circumscribed benign tumour that slips under the fingers ("breast mouse").',
      'becomes larger and tender before her periods': 'Its fibrous and glandular components respond to oestrogen (also growing in pregnancy).',
    },
    x: 'Fibroadenoma is the most common breast tumour in women under 35: a small, well-defined, mobile mass of fibrous tissue and glands. It grows and becomes tender with higher oestrogen (pregnancy, before menstruation). Cancer risk is usually not increased. Phyllodes tumour is a larger leaf-like fibroepithelial tumour in the 50s that can be malignant.',
    hy: ['Young woman + mobile, rubbery breast lump = fibroadenoma.'],
    lookalikes: {
      pr_papilloma: 'An intraductal papilloma sits under the areola and causes nipple discharge.',
      pr_ecadherin: 'Lobular carcinoma is an ill-defined, infiltrating malignancy in older women.',
      pr_gyneco: 'Gynaecomastia is breast enlargement in males.',
    },
    vs: 'pr_papilloma',
  },
  {
    id: 'pr_papilloma', name: 'Benign papillary tumour within a lactiferous duct', chapter: 'pr-breast', tag: 'Intraductal papilloma',
    s: 'A 44-year-old has **bloody discharge from a single duct of one nipple**. There is no lump. Ultrasound shows a small mass **within a dilated duct just beneath the areola**.',
    w: {
      'bloody discharge from a single duct of one nipple': 'The delicate fronds of the papilloma bleed into the duct.',
      'within a dilated duct just beneath the areola': 'Intraductal papillomas arise in the large lactiferous ducts.',
    },
    x: 'Intraductal papilloma is a small fibroepithelial tumour within the lactiferous ducts, typically beneath the areola. It is the most common cause of nipple discharge (often unilateral, serous or bloody) and slightly raises cancer risk.',
    hy: ['Unilateral bloody nipple discharge without a mass = intraductal papilloma (most often).'],
    lookalikes: {
      pr_dcis: 'DCIS usually presents with microcalcifications rather than discharge.',
      pr_fibroadenoma: 'A fibroadenoma is a mobile lump without discharge.',
      pr_paget_breast: 'Paget disease is an eczematous nipple rash.',
    },
    vs: 'pr_dcis',
  },
  {
    id: 'pr_gyneco', name: 'Oestrogen excess relative to androgen in males', chapter: 'pr-breast', tag: 'Gynaecomastia',
    s: 'A 58-year-old man with **alcoholic cirrhosis** who takes **spironolactone** for ascites has tender enlargement of both breasts. **There is a rubbery disc of tissue under each areola**.',
    w: {
      'alcoholic cirrhosis': 'The damaged liver clears oestrogen poorly and makes more sex hormone-binding globulin, which binds testosterone more than oestrogen.',
      'spironolactone': 'It blocks androgen receptors and reduces testosterone synthesis.',
      'There is a rubbery disc of tissue under each areola': 'True gynaecomastia is glandular tissue, not fat.',
    },
    x: 'Gynaecomastia is breast enlargement in males from increased oestrogen activity relative to androgen. It is physiological in newborns, at puberty and in older men, but may persist after puberty. Other causes: cirrhosis, hypogonadism (eg, Klinefelter), testicular tumours (Leydig cell, choriocarcinoma), drugs (spironolactone) and anabolic steroids.',
    hy: ['In males, more SHBG lowers free testosterone → gynaecomastia.'],
    lookalikes: {
      pr_klinefelter: 'Klinefelter syndrome also causes gynaecomastia, with small firm testes and high LH and FSH.',
      pr_leydig: 'A Leydig cell tumour can make oestrogen, with a testicular mass.',
      pr_fibroadenoma: 'A fibroadenoma is a discrete mobile lump in young women.',
    },
    vs: 'pr_klinefelter',
  },

  // ── Testicular tumours ─────────────────────────────────────────────────
  {
    id: 'pr_seminoma', name: 'Germ cell tumour of uniform "fried egg" cells', chapter: 'pr-testis', tag: 'Seminoma',
    s: 'A 32-year-old who had an **undescended testis** as a child has a **painless, uniformly enlarged testis** that does not transilluminate. **PLAP is raised**; **AFP is normal**. Histology shows **large cells with watery cytoplasm in lobules**.',
    w: {
      'undescended testis': 'Cryptorchidism raises the risk of germ cell tumours.',
      'painless, uniformly enlarged testis': 'A homogeneous tumour that replaces the testis.',
      'PLAP is raised': 'Placental alkaline phosphatase is the seminoma marker; hCG may be mildly raised, but AFP is never raised in a pure seminoma.',
      'AFP is normal': 'Pure seminoma does not make AFP; a raised AFP means non-seminomatous elements.',
      'large cells with watery cytoplasm in lobules': 'Seminoma cells are large with clear cytoplasm and are separated by fibrous strands.',
    },
    x: 'Seminoma is the most common testicular tumour: a malignant, painless, homogeneous enlargement, analogous to ovarian dysgerminoma, not seen in infancy. Large cells with watery cytoplasm ("fried egg"); raised PLAP. It is highly radiosensitive, metastasises late and has an excellent prognosis. Testicular masses are not biopsied but removed by radical orchiectomy.',
    hy: ['Testicular germ cell tumour risk factors: cryptorchidism, Klinefelter syndrome.'],
    lookalikes: {
      pr_embryonal: 'Embryonal carcinoma is painful and haemorrhagic, with a worse prognosis.',
      pr_testis_lymphoma: 'Testicular lymphoma affects men over 60 and is often bilateral.',
      pr_hydrocele: 'A hydrocele transilluminates; tumours do not.',
    },
    vs: 'pr_embryonal',
  },
  {
    id: 'pr_embryonal', name: 'Primitive germ cell tumour with haemorrhage and necrosis', chapter: 'pr-testis', tag: 'Embryonal carcinoma',
    s: 'A 26-year-old has a **painful testicular mass** and back pain from enlarged retroperitoneal nodes. The orchiectomy specimen is **haemorrhagic with areas of necrosis**. **hCG is raised**; AFP is normal.',
    w: {
      'painful testicular mass': 'Unlike seminoma, embryonal carcinoma is often painful because of haemorrhage.',
      'haemorrhagic with areas of necrosis': 'An aggressive, rapidly growing primitive tumour.',
      'hCG is raised': 'Pure embryonal carcinoma raises hCG with normal AFP; AFP rises when it is mixed with yolk sac elements.',
    },
    x: 'Embryonal carcinoma is a malignant, painful, haemorrhagic testicular tumour with necrosis. Pure forms are rare; it is usually mixed with other germ cell types. It may present with metastases and has a worse prognosis than seminoma.',
    hy: ['Tumour markers: seminoma — PLAP; yolk sac — AFP; choriocarcinoma — high hCG; embryonal carcinoma — hCG (AFP if mixed); teratoma — usually none.'],
    lookalikes: {
      pr_seminoma: 'Seminoma is painless and homogeneous, with raised PLAP.',
      pr_leydig: 'A Leydig cell tumour is a golden-brown, mostly benign tumour making hormones.',
      pr_torsion_testis: 'Testicular torsion causes acute pain without a tumour.',
    },
    vs: 'pr_seminoma',
  },
  {
    id: 'pr_leydig', name: 'Hormone-secreting Leydig cell tumour', chapter: 'pr-testis', tag: 'Leydig cell tumour',
    s: 'A 7-year-old boy has a deep voice, pubic hair and rapid growth; **one testis is enlarged with a firm nodule**. LH is suppressed. The tumour is **golden brown**, and the cells contain **rod-shaped pink crystals**.',
    w: {
      'one testis is enlarged with a firm nodule': 'The tumour secretes androgens itself, independent of LH, so the other testis stays small.',
      'golden brown': 'Lipid-rich steroid-making cells give the colour.',
      'rod-shaped pink crystals': 'Reinke crystals: eosinophilic cytoplasmic inclusions in Leydig cells.',
    },
    x: 'Leydig cell tumour is a mostly benign sex cord stromal tumour: golden brown with Reinke crystals. It produces androgens or oestrogens, causing precocious puberty or gynaecomastia. Sertoli cell tumour (androblastoma) is also mostly benign.',
    hy: ['Sex cord stromal tumours are ~5% of testicular tumours and mostly benign; germ cell tumours are ~95%.'],
    lookalikes: {
      pr_peripheral_pp: 'Adrenal causes of peripheral precocious puberty leave both testes small.',
      pr_seminoma: 'Seminoma is a malignant germ cell tumour without hormone effects.',
      pr_central_pp: 'Central precocious puberty enlarges both testes, with pubertal LH.',
    },
    vs: 'pr_peripheral_pp',
  },
  {
    id: 'pr_testis_lymphoma', name: 'Diffuse large B-cell lymphoma of the testis', chapter: 'pr-testis', tag: 'Primary testicular lymphoma',
    s: 'A 72-year-old man has **painless swelling of both testes**. Tumour markers are normal. Orchiectomy shows **sheets of large atypical lymphoid cells that are CD20 positive**.',
    w: {
      'painless swelling of both testes': 'Testicular lymphoma is often bilateral, unlike germ cell tumours.',
      'sheets of large atypical lymphoid cells that are CD20 positive': 'Typically diffuse large B-cell lymphoma.',
    },
    x: 'Primary testicular lymphoma is malignant and aggressive, typically diffuse large B-cell lymphoma, often bilateral, and the most common testicular cancer in men over 60.',
    hy: ['Testicular mass: young man → germ cell tumour; man over 60 → lymphoma.'],
    lookalikes: {
      pr_seminoma: 'Seminoma affects younger men and raises PLAP.',
      pr_embryonal: 'Embryonal carcinoma affects young men, with hCG and haemorrhage.',
      pr_hydrocele: 'A hydrocele is fluid that transilluminates.',
    },
    vs: 'pr_seminoma',
  },

  // ── Scrotum ────────────────────────────────────────────────────────────
  {
    id: 'pr_cryptorchid', name: 'Raised temperature damaging spermatogenesis', chapter: 'pr-scrotum', tag: 'Cryptorchidism',
    s: 'A 25-year-old had **both testes undescended until surgery at age 6**. He now has a low sperm count. **Inhibin B is low, FSH high**, and testosterone is low-normal.',
    w: {
      'both testes undescended until surgery at age 6': 'Sperm develop best below 37 °C; years at body temperature damage the germ cells. Orchiopexy is advised before age 2.',
      'Inhibin B is low, FSH high': 'Sertoli cells are temperature sensitive and make less inhibin B, so FSH rises. Leydig cells are mostly unaffected by temperature, so testosterone is often normal (low only in bilateral disease).',
    },
    x: 'Cryptorchidism is failure of one or both testes to descend. It impairs spermatogenesis (subfertility), while testosterone may be normal. It raises the risk of germ cell tumours; prematurity raises the risk of cryptorchidism. Labs: low inhibin B, high FSH, high LH; testosterone low in bilateral, normal in unilateral cases. Most resolve spontaneously; otherwise orchiopexy before age 2.',
    hy: ['Sertoli cells are temperature sensitive (↓ inhibin B, ↓ sperm); Leydig cells are not.'],
    lookalikes: {
      pr_varicocele: 'A varicocele also raises scrotal temperature, but from dilated veins in a descended testis.',
      pr_klinefelter: 'Klinefelter syndrome has small, firm testes with a Barr body.',
      pr_hydrocele: 'A hydrocele is fluid around a normally descended testis.',
    },
    vs: 'pr_varicocele',
  },
  {
    id: 'pr_torsion_testis', name: 'Twisting of a poorly anchored testis', chapter: 'pr-scrotum', tag: 'Testicular torsion',
    s: 'A 14-year-old wakes with **sudden severe testicular pain** and vomiting. The testis is **high-riding and lies horizontally**, the **cremasteric reflex is absent**, and **lifting the scrotum does not ease the pain**.',
    w: {
      'sudden severe testicular pain': 'The testis rotates around the spermatic cord and its vessels, cutting off blood supply.',
      'high-riding and lies horizontally': 'A "bell clapper" deformity: congenitally poor fixation to the tunica vaginalis lets the testis lie horizontally and twist.',
      'cremasteric reflex is absent': 'The twisted cord disrupts the reflex.',
      'lifting the scrotum does not ease the pain': 'A negative Prehn sign (relief suggests epididymitis instead).',
    },
    x: 'Testicular torsion is rotation of the testicle around the spermatic cord and vascular pedicle, most common at 12–18 years and linked to the bell clapper deformity. It causes acute severe pain, a high-riding testis and an absent cremasteric reflex, with a negative Prehn sign. Treatment: surgical detorsion and orchiopexy within 6 hours, on both sides, because the other testis is at risk.',
    hy: ['Torsion: absent cremasteric reflex, negative Prehn sign. Epididymitis: positive Prehn sign.'],
    lookalikes: {
      pr_varicocele: 'A varicocele is a painless "bag of worms" above the testis.',
      pr_hydrocele: 'A hydrocele is a painless, transilluminating swelling.',
      pr_embryonal: 'Embryonal carcinoma is a painful mass but develops over weeks, with raised hCG.',
    },
    vs: 'pr_hydrocele',
  },
  {
    id: 'pr_varicocele', name: 'Raised pressure in the left gonadal vein', chapter: 'pr-scrotum', tag: 'Varicocele',
    s: 'A 24-year-old being investigated for infertility has a **left-sided scrotal swelling that feels like a "bag of worms"**, which **gets bigger when he stands and strains**. It does not transilluminate.',
    w: {
      'left-sided scrotal swelling that feels like a "bag of worms"': 'Dilated veins of the pampiniform plexus. The left testicular vein drains into the left renal vein at a right angle, so flow is less smooth and pressure is higher on the left.',
      'gets bigger when he stands and strains': 'Standing and the Valsalva manoeuvre raise venous pressure further.',
    },
    x: 'A varicocele is dilated veins in the pampiniform plexus from raised venous pressure, the most common cause of scrotal enlargement in adult men. It is most often left-sided because the left gonadal vein drains into the left renal vein. A right-sided varicocele may indicate IVC obstruction (eg, renal cell carcinoma invading the right renal vein). It can cause infertility by raising temperature. Diagnosed standing or with Valsalva, or by ultrasound; it does not transilluminate.',
    hy: ['Left gonadal vein → left renal vein → IVC; right gonadal vein → IVC directly.'],
    lookalikes: {
      pr_hydrocele: 'A hydrocele is fluid around the testis that transilluminates.',
      pr_cryptorchid: 'Cryptorchidism is an undescended testis.',
      pr_torsion_testis: 'Testicular torsion causes sudden severe pain.',
    },
    vs: 'pr_hydrocele',
  },
  {
    id: 'pr_hydrocele', name: 'Fluid in a patent processus vaginalis', chapter: 'pr-scrotum', tag: 'Congenital (communicating) hydrocele',
    s: 'A 4-month-old boy has a **painless scrotal swelling that is bigger in the evening and smaller in the morning**. It **glows when a light is held behind it**, and the testis can be felt within it.',
    w: {
      'painless scrotal swelling that is bigger in the evening and smaller in the morning': 'The processus vaginalis has not closed, so peritoneal fluid moves into and out of the scrotum with position.',
      'glows when a light is held behind it': 'Clear fluid transilluminates; solid tumours do not.',
    },
    x: 'A hydrocele is serous fluid within the tunica vaginalis. Congenital (communicating) hydroceles come from incomplete obliteration of the processus vaginalis; they are common in infants and most resolve within a year. Acquired (non-communicating) hydroceles follow infection, trauma or tumour; a bloody one is a haematocele. A spermatocele is a cyst of a dilated epididymal duct or rete testis.',
    hy: ['Transillumination: hydrocele and spermatocele (yes); tumour and varicocele (no).'],
    lookalikes: {
      pr_varicocele: 'A varicocele is dilated veins that do not transilluminate.',
      pr_seminoma: 'A seminoma is a solid mass that does not transilluminate.',
      pr_cryptorchid: 'Cryptorchidism is an empty scrotum.',
    },
    vs: 'pr_varicocele',
  },

  // ── Prostate and penis ─────────────────────────────────────────────────
  {
    id: 'pr_bph', name: 'DHT-driven hyperplasia of the transition zone', chapter: 'pr-prostate', tag: 'Benign prostatic hyperplasia',
    s: 'A 68-year-old has a weak stream, difficulty starting and stopping, and **getting up four times a night to urinate**. The prostate is **smoothly enlarged and rubbery**. Total PSA is mildly raised with a **high free PSA fraction**. Symptoms improve on **finasteride** and tamsulosin.',
    w: {
      'getting up four times a night to urinate': 'The enlarged gland compresses the urethra, and the bladder wall thickens and becomes irritable.',
      'smoothly enlarged and rubbery': 'Nodular hyperplasia (more cells, not bigger cells) of the transition zone around the urethra.',
      'high free PSA fraction': 'In BPH, more of the PSA circulates unbound; cancer lowers the free fraction.',
      'finasteride': 'A 5α-reductase inhibitor lowers DHT, the androgen that drives prostate growth, and shrinks the gland.',
    },
    x: 'Benign prostatic hyperplasia is common in men over 50: smooth, elastic, firm nodular enlargement (hyperplasia, not hypertrophy) of the transition zone, compressing the urethra into a slit. It is not premalignant. It causes frequency, nocturia, hesitancy and dysuria, and can lead to bladder distension and hypertrophy, hydronephrosis and UTIs. Treatment: α1-antagonists (terazosin, tamsulosin), 5α-reductase inhibitors (finasteride), PDE-5 inhibitors (tadalafil), surgery.',
    hy: ['BPH: transition zone, ↑ total PSA with ↑ free fraction. Cancer: peripheral zone, ↑ total PSA with ↓ free fraction.'],
    lookalikes: {
      pr_prostate_ca: 'Prostate adenocarcinoma arises in the peripheral zone, with a LOW free PSA fraction.',
      pr_priapism: 'Priapism is a prolonged painful erection.',
      pr_peyronie: 'Peyronie disease is a curved penis from a fibrous plaque.',
    },
    vs: 'pr_prostate_ca',
  },
  {
    id: 'pr_prostate_ca', name: 'Adenocarcinoma of the peripheral zone', chapter: 'pr-prostate', tag: 'Prostatic adenocarcinoma',
    s: 'A 70-year-old has new low back pain. Rectal examination finds a **hard nodule in the posterior prostate**. PSA is 60 ng/mL with a **low free fraction**, and **alkaline phosphatase is high**. A bone scan shows **dense, bone-forming lesions in the lumbar spine**.',
    w: {
      'hard nodule in the posterior prostate': 'Cancer arises most often in the posterior lobe (peripheral zone), which is felt on rectal examination.',
      'low free fraction': 'Tumour-derived PSA is more often bound, so the free fraction falls.',
      'alkaline phosphatase is high': 'Osteoblastic metastases activate bone-forming cells.',
      'dense, bone-forming lesions in the lumbar spine': 'Osteoblastic metastases reach the spine through the valveless Batson (vertebral) venous plexus.',
    },
    x: 'Prostatic adenocarcinoma is common in men over 50 and arises most often in the posterior lobe (peripheral zone). It is diagnosed by raised PSA and needle core biopsies, and graded by the Gleason system (glandular architecture). Markers: prostatic acid phosphatase and PSA (high total, low free fraction). Late osteoblastic bone metastases cause low back pain and raised ALP; spinal spread occurs through the Batson plexus.',
    hy: ['Osteoblastic bone metastases: prostate cancer (also small cell lung cancer, breast cancer in some cases).'],
    lookalikes: {
      pr_bph: 'BPH is a smooth, rubbery transition-zone enlargement with a high free PSA fraction.',
      pr_testis_lymphoma: 'Testicular lymphoma affects older men but presents as testicular swelling.',
      pr_seminoma: 'Seminoma is a testicular tumour of young men.',
    },
    vs: 'pr_bph',
  },
  {
    id: 'pr_priapism', name: 'Blocked venous outflow from the corpora cavernosa', chapter: 'pr-prostate', tag: 'Ischaemic priapism',
    s: 'A 19-year-old with **sickle cell disease** has a **painful erection lasting 6 hours**. The shaft is rigid, but the glans is soft. Blood aspirated from the corpora is **dark and hypoxic**.',
    w: {
      'sickle cell disease': 'Sickled red cells clog the venous outflow from the corpus cavernosum.',
      'painful erection lasting 6 hours': 'Blood is trapped in the erectile tissue and becomes ischaemic.',
      'dark and hypoxic': 'Low-flow (ischaemic) priapism: the trapped blood has given up its oxygen.',
    },
    x: 'Ischaemic priapism is a painful sustained erection lasting more than 4 hours. It is associated with sickle cell disease (sickled cells block venous drainage of the corpus cavernosum) and drugs (sildenafil, trazodone). Treat immediately with corporal aspiration, intracavernosal phenylephrine or surgical decompression to prevent ischaemic damage.',
    hy: ['Erection: parasympathetic (NO → cGMP → smooth muscle relaxation); emission: sympathetic; expulsion: somatic (pudendal). "Point, squeeze, shoot."'],
    lookalikes: {
      pr_peyronie: 'Peyronie disease is curvature from a fibrous plaque, not a sustained erection.',
      pr_bph: 'BPH is an enlarged prostate causing urinary symptoms.',
      pr_torsion_testis: 'Testicular torsion is scrotal pain from a twisted testis.',
    },
    vs: 'pr_peyronie',
  },
  {
    id: 'pr_peyronie', name: 'Fibrous plaque in the tunica albuginea', chapter: 'pr-prostate', tag: 'Peyronie disease',
    s: 'A 55-year-old has noticed his **penis curves sharply when erect**, making intercourse difficult and painful. A **hard plaque** is felt along the shaft. He recalls several episodes of **minor bending during intercourse**.',
    w: {
      'penis curves sharply when erect': 'A scarred, non-stretchy segment of tunica albuginea makes the shaft bend toward it.',
      'hard plaque': 'Fibrous tissue builds up in the tunica albuginea.',
      'minor bending during intercourse': 'Repeated small injuries heal with abnormal fibrosis.',
    },
    x: 'Peyronie disease is abnormal penile curvature from a fibrous plaque within the tunica albuginea, associated with repeated minor trauma during intercourse. It can cause pain, anxiety and erectile dysfunction. It is distinct from penile fracture (rupture of the tunica albuginea from forced bending). Surgical repair or collagenase injection may be considered once the curvature stabilises.',
    hy: ['Peyronie disease: fibrous plaque in the tunica albuginea → curvature.'],
    lookalikes: {
      pr_priapism: 'Priapism is a prolonged painful erection without a plaque.',
      pr_bph: 'BPH causes urinary symptoms from an enlarged prostate.',
      pr_hpv: 'HPV-related penile squamous carcinoma presents as a plaque or growth on the glans or shaft skin.',
    },
    vs: 'pr_priapism',
  },
];
