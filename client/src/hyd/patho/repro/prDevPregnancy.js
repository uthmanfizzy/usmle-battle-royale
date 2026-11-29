/**
 * HY Pathology · Reproductive — sexual development, ovulation and puberty,
 * placenta and pregnancy, gestational trophoblastic disease. The answer is
 * the MECHANISM (HY Diseases · Reproductive asks for the disease).
 * Format: see pathoCases.js. Topics follow the First Aid reproductive
 * chapter; all wording is original.
 */
export default [
  // ── Sexual development ─────────────────────────────────────────────────
  {
    id: 'pr_ais', name: 'Defective androgen receptor', chapter: 'pr-dsd', tag: 'Androgen insensitivity syndrome (46,XY)',
    s: 'A 16-year-old raised as a girl has never had a period. She has **normal breasts** but **scant pubic and axillary hair** and a short, blind-ending vagina; **no uterus** is seen. Karyotype is 46,XY, with **testes in the labia**. **Testosterone, oestrogen and LH are all high**.',
    w: {
      'normal breasts': 'Testosterone is converted to oestrogen by aromatase; with no androgen action to oppose it, breasts develop.',
      'scant pubic and axillary hair': 'Body hair needs androgen action, which is absent.',
      'no uterus': 'The testes still make anti-Müllerian hormone, so the Müllerian ducts regress.',
      'testes in the labia': 'Normally functioning testes that did not descend fully; they are removed because of cancer risk.',
      'Testosterone, oestrogen and LH are all high': 'The hypothalamus and pituitary cannot "see" testosterone either, so there is no negative feedback and LH stays high.',
    },
    x: 'Androgen insensitivity syndrome is a defect in the androgen receptor in a genetic male (46,XY DSD). The person looks female externally, with breasts, scant body hair and a rudimentary vagina; the uterus and fallopian tubes are absent because anti-Müllerian hormone from the testes persists. Testosterone, oestrogen and LH are all raised, unlike sex chromosome disorders.',
    hy: ['High testosterone + high LH = androgen insensitivity. Uterus absent + breasts present = Müllerian agenesis (XX) or androgen insensitivity (XY).'],
    lookalikes: {
      pr_5ar: '5α-reductase deficiency has normal testosterone action on internal structures and virilises at puberty.',
      pr_mullerian: 'Müllerian agenesis also has breasts and no uterus, but is 46,XX with normal pubic hair and ovaries.',
      pr_turner: 'Turner syndrome has a uterus and no breast development (streak ovaries).',
    },
    vs: 'pr_mullerian',
  },
  {
    id: 'pr_5ar', name: '5α-reductase deficiency', chapter: 'pr-dsd', tag: '46,XY DSD, virilises at puberty',
    s: 'A 14-year-old raised as a girl develops a **deepening voice, muscle growth and an enlarging phallus** at puberty. At birth the external genitalia were atypical. Karyotype is 46,XY; **internal male structures are normal**, and **testosterone is normal** while DHT is low.',
    w: {
      'deepening voice, muscle growth and an enlarging phallus': 'At puberty, the surge in testosterone is high enough to act on the androgen receptor directly and masculinise the body.',
      'internal male structures are normal': 'Epididymis, vas deferens and seminal vesicles develop from the Wolffian ducts under testosterone itself.',
      'testosterone is normal': 'Testosterone is made normally but cannot be converted to DHT, which shapes the external genitalia and prostate in the fetus.',
    },
    x: '5α-Reductase deficiency is autosomal recessive and expressed only in genetic males (46,XY DSD). Testosterone cannot be converted to DHT, so external genitalia are atypical until puberty, when higher testosterone causes masculinisation. Internal genitalia are normal; testosterone and oestrogen are normal and LH normal or high.',
    hy: ['Testosterone → internal male genitalia (Wolffian), growth spurt, libido. DHT → penis, scrotum, prostate in the fetus; prostate growth, balding and sebaceous activity later.'],
    lookalikes: {
      pr_ais: 'Androgen insensitivity does not virilise at puberty, because the receptor itself is faulty.',
      pr_aromatase: 'Aromatase deficiency virilises a 46,XX infant and her mother.',
      pr_klinefelter: 'Klinefelter syndrome is a 47,XXY male with small testes and gynaecomastia.',
    },
    vs: 'pr_ais',
  },
  {
    id: 'pr_aromatase', name: 'Aromatase deficiency', chapter: 'pr-dsd', tag: 'Virilised XX infant and mother',
    s: 'A 46,XX newborn has an enlarged clitoris and partly fused labia. During pregnancy her **mother developed acne, hirsutism and a deeper voice**, which faded after delivery. The placenta **could not convert fetal DHEA to oestrogen**.',
    w: {
      'mother developed acne, hirsutism and a deeper voice': 'Fetal androgens build up and cross the placenta to the mother.',
      'could not convert fetal DHEA to oestrogen': 'Aromatase normally turns androgens into oestrogens. Without it, DHEA from the fetal adrenal is turned into testosterone instead.',
    },
    x: 'Aromatase deficiency (autosomal recessive) is an inability to make oestrogen. In fetal life, DHEA from the fetal adrenals cannot be converted to oestrogen by the placenta and is converted to testosterone, virilising both a female infant (atypical genitalia) and the mother (acne, hirsutism).',
    hy: ['A virilised mother plus a virilised XX baby suggests aromatase deficiency.'],
    lookalikes: {
      pr_5ar: '5α-reductase deficiency affects only genetic males, and the mother is not virilised.',
      pr_ais: 'Androgen insensitivity is a 46,XY person who looks female.',
      pr_mis: 'Absent anti-Müllerian hormone leaves a uterus in a normal-looking boy.',
    },
    vs: 'pr_5ar',
  },
  {
    id: 'pr_mis', name: 'Absent Müllerian-inhibiting substance', chapter: 'pr-dsd', tag: 'Persistent Müllerian duct (46,XY)',
    s: 'A 2-year-old boy with normal male external genitalia has surgery for an undescended testis. The surgeon finds a **uterus and fallopian tubes** beside the testis. Karyotype is 46,XY and testosterone is normal for age; **anti-Müllerian hormone is undetectable**.',
    w: {
      'uterus and fallopian tubes': 'Without Müllerian-inhibiting substance, the paramesonephric ducts develop as they would in a female.',
      'anti-Müllerian hormone is undetectable': 'Sertoli cells normally secrete it to make the Müllerian ducts regress; Leydig cells make testosterone separately, so male structures still form.',
    },
    x: 'In the testes, Leydig cells drive male internal and external development with testosterone (and DHT), and Sertoli cells shut down female internal development with Müllerian-inhibiting substance. In an XY individual who lacks Sertoli cells or MIS, both male and female internal genitalia develop, with male external genitalia.',
    hy: ['Leydig leads to male (internal and external); Sertoli shuts down female (internal).'],
    lookalikes: {
      pr_ais: 'Androgen insensitivity has NO uterus (MIS works) and looks female externally.',
      pr_mullerian: 'Müllerian agenesis is the opposite: a 46,XX female with no uterus.',
      pr_5ar: '5α-reductase deficiency has atypical external genitalia and no uterus.',
    },
    vs: 'pr_ais',
  },
  {
    id: 'pr_mullerian', name: 'Failure of Müllerian duct development', chapter: 'pr-dsd', tag: 'Müllerian agenesis (MRKH)',
    s: 'A 17-year-old with normal breasts and **normal pubic hair** has never had a period. The vagina ends in a **short blind pouch**, and imaging shows **no uterus** but **normal ovaries** and a **single kidney**. Karyotype is 46,XX.',
    w: {
      'normal pubic hair': 'Androgen action is normal, unlike androgen insensitivity.',
      'short blind pouch': 'The upper vagina comes from the Müllerian ducts; only the lower part, from the urogenital sinus, forms.',
      'no uterus': 'The paramesonephric ducts failed to develop.',
      'normal ovaries': 'Ovaries come from the gonadal ridge, not the Müllerian ducts, so they make oestrogen and secondary sex characteristics are normal.',
      'single kidney': 'Urinary tract anomalies (eg, renal agenesis) are associated.',
    },
    x: 'Müllerian agenesis (Mayer-Rokitansky-Küster-Hauser syndrome) causes primary amenorrhoea with an absent uterus and a blind vaginal pouch, but normal female external genitalia and secondary sexual characteristics (functional ovaries). It is associated with urinary tract anomalies.',
    hy: ['Paramesonephric (Müllerian) ducts → fallopian tubes, uterus, upper vagina. Mesonephric (Wolffian) ducts → seminal vesicles, epididymis, ejaculatory duct, ductus deferens.'],
    lookalikes: {
      pr_ais: 'Androgen insensitivity is 46,XY with scant pubic hair and testes.',
      pr_turner: 'Turner syndrome has a uterus but no oestrogen, so no breast development.',
      pr_mis: 'Absent MIS is the reverse: an XY boy with a uterus.',
    },
    vs: 'pr_ais',
  },
  {
    id: 'pr_klinefelter', name: 'Seminiferous tubule dysgenesis and Leydig failure (47,XXY)', chapter: 'pr-dsd', tag: 'Klinefelter syndrome',
    s: 'A tall 28-year-old man is seen for infertility. He has **small, firm testes**, gynaecomastia and sparse body hair. Semen shows no sperm. **FSH and LH are high, testosterone low**, and his cells contain a **Barr body**.',
    w: {
      'small, firm testes': 'Seminiferous tubules are hyalinised and fibrotic, so there is no sperm production.',
      'FSH and LH are high, testosterone low': 'Damaged Sertoli cells make less inhibin B, so FSH rises; failing Leydig cells make less testosterone, so LH rises.',
      'Barr body': 'An extra, inactivated X chromosome (47,XXY), usually from meiotic nondisjunction.',
    },
    x: 'Klinefelter syndrome (47,XXY) is dysgenesis of the seminiferous tubules (↓ inhibin B → ↑ FSH) plus abnormal Leydig cell function (↓ testosterone → ↑ LH). Findings: small, firm testes, infertility, tall eunuchoid build, gynaecomastia, female hair distribution, possible developmental delay and a higher risk of breast cancer. A common cause of hypogonadism in an infertility workup.',
    hy: ['Low testosterone + high LH = primary (hypergonadotropic) hypogonadism; low testosterone + low LH = secondary (hypogonadotropic).'],
    lookalikes: {
      pr_kallmann: 'Kallmann syndrome also causes hypogonadism, but LH and FSH are LOW and smell is lost.',
      pr_anabolic: 'Anabolic steroid use shrinks testes with LOW LH and FSH.',
      pr_turner: 'Turner syndrome is a 45,X female with streak ovaries.',
    },
    vs: 'pr_kallmann',
  },
  {
    id: 'pr_turner', name: 'Loss of one X chromosome with ovarian dysgenesis (45,X)', chapter: 'pr-dsd', tag: 'Turner syndrome',
    s: 'A 15-year-old girl is short with a **webbed neck**, a broad chest and no breast development. She had **swollen hands and feet as a newborn**. Echo shows a **bicuspid aortic valve**. **Oestrogen is low and FSH high**, and there is **no Barr body**.',
    w: {
      'webbed neck': 'Lymphatic defects in the fetus cause cystic hygroma, which leaves a webbed neck.',
      'swollen hands and feet as a newborn': 'Lymphoedema from the same lymphatic defect.',
      'bicuspid aortic valve': 'Turner syndrome is associated with bicuspid aortic valve and coarctation.',
      'Oestrogen is low and FSH high': 'The ovaries become streaks of fibrous tissue ("menopause before menarche"), so there is no oestrogen feedback.',
      'no Barr body': 'There is only one X, so none is inactivated.',
    },
    x: 'Turner syndrome (45,X) is the most common cause of primary amenorrhoea. Short stature (helped by GH), ovarian dysgenesis (streak ovaries), broad chest with widely spaced nipples, bicuspid aortic valve, coarctation, lymphatic defects, horseshoe kidney, high-arched palate and short 4th metacarpals. Loss of the sex chromosome is usually from paternal meiotic errors, or from mitotic errors causing mosaicism; 45,X/46,XY mosaicism raises the risk of gonadoblastoma.',
    hy: ['Turner: low oestrogen, high LH and FSH, no Barr body; pregnancy possible with IVF and hormone support.'],
    lookalikes: {
      pr_poi: 'Primary ovarian insufficiency also has low oestrogen and high FSH, but after a normal puberty.',
      pr_mullerian: 'Müllerian agenesis has breasts and ovaries but no uterus.',
      pr_kallmann: 'Kallmann syndrome has low FSH and LH with loss of smell.',
    },
    vs: 'pr_poi',
  },
  {
    id: 'pr_kallmann', name: 'Failed migration of GnRH neurons', chapter: 'pr-dsd', tag: 'Kallmann syndrome',
    s: 'A 17-year-old boy has **no signs of puberty** and **cannot smell** coffee or smoke. Testes are small. **GnRH, LH, FSH and testosterone are all low**. MRI shows absent olfactory bulbs.',
    w: {
      'no signs of puberty': 'Without GnRH there is no LH or FSH, so the testes are not stimulated.',
      'cannot smell': 'GnRH neurons and olfactory neurons start in the same place and migrate together; when migration fails, the olfactory bulbs do not develop.',
      'GnRH, LH, FSH and testosterone are all low': 'Hypogonadotropic (secondary) hypogonadism: the problem is above the gonads.',
    },
    x: 'Kallmann syndrome is failure to complete puberty from hypogonadotropic hypogonadism: GnRH neurons fail to migrate and the olfactory bulbs fail to develop, so GnRH synthesis falls and there is hyposmia or anosmia, with low GnRH, FSH, LH and testosterone. Infertility follows (low sperm count in males, amenorrhoea in females).',
    hy: ['Delayed puberty: hypergonadotropic (Klinefelter, Turner, gonadal injury) vs hypogonadotropic (constitutional delay, Kallmann, CNS lesions).'],
    lookalikes: {
      pr_klinefelter: 'Klinefelter syndrome has HIGH LH and FSH.',
      pr_fha: 'Functional hypothalamic amenorrhoea also lowers GnRH, but from low energy intake or stress, with normal smell.',
      pr_turner: 'Turner syndrome is ovarian failure with high FSH.',
    },
    vs: 'pr_fha',
  },

  // ── Ovulation and puberty ──────────────────────────────────────────────
  {
    id: 'pr_pcos', name: 'High LH:FSH ratio driving theca-cell androgens', chapter: 'pr-cycle', tag: 'Polycystic ovary syndrome',
    s: 'A 24-year-old with obesity has **periods every 2–4 months**, acne and **excess facial hair**. She has **dark, velvety skin in her armpits**. **LH is high relative to FSH**, testosterone is raised, and ultrasound shows enlarged ovaries with many small follicles.',
    w: {
      'periods every 2–4 months': 'Follicles start to mature but stall, so ovulation rarely happens.',
      'excess facial hair': 'Theca interna cells, driven by LH, make more androgen.',
      'dark, velvety skin in her armpits': 'Acanthosis nigricans: a sign of insulin resistance, which also raises ovarian androgen output.',
      'LH is high relative to FSH': 'Faster GnRH pulses favour LH; relatively low FSH means too little aromatase activity in granulosa cells to mature follicles.',
    },
    x: 'Polycystic ovary syndrome is linked to dysregulated ovarian steroid production: high LH:FSH, high androgens from theca cells, slowed follicle maturation, unruptured follicles (cysts) and anovulation. Diagnosis needs 2 of 3: cystic/enlarged ovaries, oligo- or anovulation, hyperandrogenism. Associated with obesity, insulin resistance and acanthosis nigricans; unopposed oestrogen from anovulatory cycles raises endometrial cancer risk. Treatment: weight loss, OCPs, ovulation induction, and spironolactone, finasteride or flutamide for hirsutism.',
    hy: ['PCOS is the most common cause of anovulatory infertility. GnRH pulsatility: fast → LH; slow → FSH; continuous → suppression.'],
    lookalikes: {
      pr_fha: 'Functional hypothalamic amenorrhoea has LOW LH, FSH and oestrogen, in a thin or over-exercising woman.',
      pr_sertoli_leydig: 'A Sertoli-Leydig tumour virilises quickly from a single ovarian mass.',
      pr_poi: 'Primary ovarian insufficiency has low oestrogen with very high FSH.',
    },
    vs: 'pr_sertoli_leydig',
  },
  {
    id: 'pr_fha', name: 'Suppressed GnRH pulsatility', chapter: 'pr-cycle', tag: 'Functional hypothalamic amenorrhoea',
    s: 'A 19-year-old competitive runner has had no periods for 7 months and a **stress fracture** of her foot. Her BMI is 17. **LH, FSH and oestrogen are all low**, with **low leptin and high cortisol**.',
    w: {
      'stress fracture': 'Low oestrogen causes bone loss: part of the "female athlete triad" (low energy availability, low bone density, menstrual dysfunction).',
      'LH, FSH and oestrogen are all low': 'The problem is at the hypothalamus: too few GnRH pulses.',
      'low leptin and high cortisol': 'Little body fat lowers leptin, and physical stress raises cortisol; both suppress GnRH pulsatility.',
    },
    x: 'Functional hypothalamic amenorrhoea follows severe calorie restriction, high energy expenditure and/or stress, which disrupt pulsatile GnRH secretion and lower LH, FSH and oestrogen. It is associated with eating disorders and the female athlete triad.',
    hy: ['Low GnRH pulsatility: Kallmann syndrome, functional hypothalamic amenorrhoea, severe illness or malnutrition, hyperprolactinaemia. High pulsatility: PCOS.'],
    lookalikes: {
      pr_pcos: 'PCOS has a HIGH LH:FSH ratio and androgen excess.',
      pr_poi: 'Primary ovarian insufficiency has HIGH FSH because the ovary itself has failed.',
      pr_kallmann: 'Kallmann syndrome is present from birth, with loss of smell and no puberty.',
    },
    vs: 'pr_poi',
  },
  {
    id: 'pr_poi', name: 'Premature depletion of ovarian follicles', chapter: 'pr-cycle', tag: 'Primary ovarian insufficiency',
    s: 'A 34-year-old who had normal periods now has hot flushes, night sweats and no periods for 6 months. **FSH is 85 IU/L** and **oestradiol is low**. Her brother has fragile X syndrome, and she carries a **premutation**.',
    w: {
      'FSH is 85 IU/L': 'With no follicles making oestrogen and inhibin, the pituitary loses negative feedback and FSH rises sharply.',
      'oestradiol is low': 'Follicles have undergone early atresia.',
      'premutation': 'An FMR1 premutation (50–200 CGG repeats) is linked to primary ovarian insufficiency.',
    },
    x: 'Primary ovarian insufficiency (premature ovarian failure) is early atresia of ovarian follicles before age 40. It is most often idiopathic, but associated with chromosomal abnormalities (Turner syndrome, fragile X premutation), autoimmunity, chemotherapy and radiotherapy; karyotype screening is needed. Patients present with menopausal symptoms, low oestrogen and high LH and FSH.',
    hy: ['Very high FSH is specific for menopause or ovarian failure (loss of negative feedback). Menopause: average age 51; hot flushes, vaginal atrophy, osteoporosis, coronary artery disease, sleep disturbance.'],
    lookalikes: {
      pr_fha: 'Functional hypothalamic amenorrhoea has LOW FSH.',
      pr_turner: 'Turner syndrome usually causes ovarian failure before puberty, with short stature.',
      pr_pcos: 'PCOS has normal FSH, a high LH:FSH ratio and androgen excess.',
    },
    vs: 'pr_fha',
  },
  {
    id: 'pr_central_pp', name: 'Early activation of hypothalamic GnRH', chapter: 'pr-cycle', tag: 'Central precocious puberty',
    s: 'A 6-year-old girl has breast development, pubic hair and a growth spurt; her **bone age is advanced**. Basal LH is pubertal, and **LH rises sharply after a GnRH analogue**. MRI of the brain is normal.',
    w: {
      'bone age is advanced': 'Sex steroids speed up growth but also fuse the growth plates early, so adult height is reduced.',
      'LH rises sharply after a GnRH analogue': 'The pituitary has been "primed" by early GnRH pulses, proving the axis is switched on from the top.',
    },
    x: 'Precocious puberty is secondary sexual development before 8 in girls or 9 in boys. Central precocious puberty (raised GnRH) is most often idiopathic (early activation of the axis) or due to CNS tumours. Peripheral precocious puberty is GnRH-independent: CAH, oestrogen-secreting ovarian tumours (granulosa cell), Leydig cell tumours, McCune-Albright syndrome. Central causes are treated with continuous GnRH agonist, which desensitises the receptors.',
    hy: ['Continuous GnRH (eg, leuprolide) suppresses the axis; pulsatile GnRH stimulates it.'],
    lookalikes: {
      pr_peripheral_pp: 'GnRH-independent puberty has LOW LH that does not rise after GnRH.',
      pr_granulosa: 'A granulosa cell tumour makes oestrogen directly, with suppressed LH.',
      pr_anabolic: 'Exogenous androgens suppress LH and FSH.',
    },
    vs: 'pr_peripheral_pp',
  },
  {
    id: 'pr_peripheral_pp', name: 'GnRH-independent sex steroid excess', chapter: 'pr-cycle', tag: 'Peripheral precocious puberty',
    s: 'A 7-year-old boy has pubic hair, acne and an enlarged penis, but his **testes are still small**. Testosterone is high and **LH is suppressed**. 17-hydroxyprogesterone is very high.',
    w: {
      'testes are still small': 'The testes are not being stimulated by LH and FSH; the androgen is coming from elsewhere (here the adrenals).',
      'LH is suppressed': 'High sex steroids made independently of GnRH switch off the pituitary.',
    },
    x: 'Peripheral (GnRH-independent) precocious puberty comes from increased sex hormone production or exposure: congenital adrenal hyperplasia (here, high 17-hydroxyprogesterone from 21-hydroxylase deficiency), oestrogen-secreting ovarian tumours, Leydig cell tumours, McCune-Albright syndrome or exogenous steroids. LH and FSH are low.',
    hy: ['Precocious puberty with small testes in a boy = adrenal or exogenous androgen; with one enlarged testis = Leydig cell tumour.'],
    lookalikes: {
      pr_central_pp: 'Central precocious puberty enlarges both testes, with pubertal LH.',
      pr_leydig: 'A Leydig cell tumour enlarges one testis.',
      pr_anabolic: 'Exogenous anabolic steroids also suppress LH, but this child has a high 17-hydroxyprogesterone.',
    },
    vs: 'pr_central_pp',
  },
  {
    id: 'pr_anabolic', name: 'Exogenous androgens suppressing the gonadal axis', chapter: 'pr-cycle', tag: 'Anabolic-androgenic steroid use',
    s: 'A 26-year-old bodybuilder has **small testes**, a low sperm count, gynaecomastia, acne and a **haematocrit of 56%**. **LH and FSH are very low**, while his serum testosterone is high.',
    w: {
      'small testes': 'High circulating androgen switches off LH and FSH, so testicular testosterone (needed for sperm production) falls and the testes shrink.',
      'haematocrit of 56%': 'Androgens stimulate red cell production (erythrocytosis), raising the risk of clots.',
      'LH and FSH are very low': 'Negative feedback from the injected steroid suppresses the hypothalamus and pituitary.',
    },
    x: 'Anabolic-androgenic steroid use increases fat-free mass, strength and performance. In males it causes behaviour change (aggression), acne, gynaecomastia (aromatisation to oestrogen), erythrocytosis and small testes with azoospermia from suppression of the hypothalamic–pituitary–gonadal axis. Females may be virilised.',
    hy: ['High testosterone + low LH: exogenous androgens or a testosterone-secreting tumour.'],
    lookalikes: {
      pr_klinefelter: 'Klinefelter syndrome has small testes with HIGH LH and FSH and low testosterone.',
      pr_kallmann: 'Kallmann syndrome has low LH and FSH with LOW testosterone and no puberty.',
      pr_leydig: 'A Leydig cell tumour presents as a testicular mass.',
    },
    vs: 'pr_klinefelter',
  },

  // ── Placenta and delivery ──────────────────────────────────────────────
  {
    id: 'pr_accreta', name: 'Trophoblast invading myometrium without decidua', chapter: 'pr-placenta', tag: 'Placenta accreta spectrum',
    s: 'A woman with **two previous caesarean sections** delivers vaginally, but the placenta **will not separate** and comes out in pieces with **torrential bleeding**. She also had blood in her urine late in pregnancy.',
    w: {
      'two previous caesarean sections': 'Uterine scars prevent normal decidua forming, so trophoblast is not held back from the muscle.',
      'will not separate': 'The placenta is attached directly to (accreta), into (increta) or through (percreta) the myometrium.',
      'torrential bleeding': 'Trying to remove an invasive placenta tears the uterine wall and vessels.',
    },
    x: 'Placenta accreta spectrum is abnormal invasion of trophoblast into the uterine wall. Risk factors: prior caesarean or other uterine surgery, placenta previa, older maternal age, multiparity. Accreta attaches to myometrium (most common), increta partly invades it, percreta perforates through the serosa into nearby organs (eg, bladder, causing haematuria). It presents with failure of placental separation and severe postpartum haemorrhage; treatment is usually hysterectomy.',
    hy: ['Accreta = attaches; increta = into; percreta = perforates.'],
    lookalikes: {
      pr_previa: 'Placenta previa is placenta over the cervical os, with painless bleeding before delivery.',
      pr_atony: 'Uterine atony causes bleeding after the placenta has separated normally, with a soft uterus.',
      pr_rupture: 'Uterine rupture tears the wall during labour, with loss of fetal station.',
    },
    vs: 'pr_atony',
  },
  {
    id: 'pr_previa', name: 'Placenta implanted over the internal os', chapter: 'pr-placenta', tag: 'Placenta previa',
    s: 'At 32 weeks, a woman who has had **three previous deliveries including a caesarean** has **sudden painless bright red bleeding**. The uterus is soft and non-tender, and the fetal heart rate is normal. Ultrasound shows the placenta **covering the internal cervical os**.',
    w: {
      'three previous deliveries including a caesarean': 'Multiparity and prior caesarean scarring are risk factors for low implantation.',
      'sudden painless bright red bleeding': 'As the lower segment stretches late in pregnancy, the placenta over it partly detaches; the bleeding is maternal and painless.',
      'covering the internal cervical os': 'A "preview" of the placenta through the cervix. Digital vaginal examination is avoided.',
    },
    x: 'Placenta previa is attachment of the placenta over the internal cervical os. Risk factors: prior caesarean, multiparity. It presents with painless vaginal bleeding in the third trimester. A low-lying placenta is within 2 cm of, but not covering, the os.',
    hy: ['Painless third-trimester bleeding = placenta previa (maternal blood) or vasa previa (fetal blood with fetal distress at membrane rupture); painful = abruption.'],
    lookalikes: {
      pr_abruption: 'Placental abruption causes PAINFUL bleeding with a tender uterus.',
      pr_vasa: 'Vasa previa bleeds when the membranes rupture, with fetal bradycardia.',
      pr_accreta: 'Placenta accreta causes bleeding when the placenta fails to separate after delivery.',
    },
    vs: 'pr_vasa',
  },
  {
    id: 'pr_vasa', name: 'Unprotected fetal vessels crossing the os', chapter: 'pr-placenta', tag: 'Vasa previa',
    s: 'In labour, a woman\'s membranes rupture and she has **a small amount of painless bleeding**, immediately followed by **fetal bradycardia**. The cord had a **velamentous insertion**.',
    w: {
      'a small amount of painless bleeding': 'The blood is fetal; the fetus has a small blood volume, so even a little loss is dangerous.',
      'fetal bradycardia': 'The fetus is exsanguinating.',
      'velamentous insertion': 'The cord inserts into the membranes rather than the placenta, so its vessels run across the membranes without the protection of Wharton jelly, and can lie over the os.',
    },
    x: 'Vasa previa is fetal vessels running over, or within 2 cm of, the internal cervical os. Risk factors: velamentous cord insertion, bilobed or succenturiate placenta. It presents with painless bleeding (fetal blood) when the membranes rupture, with fetal heart rate abnormalities, and can cause fetal death from exsanguination.',
    hy: ['Vasa previa: fetal blood loss at membrane rupture → fetal bradycardia.'],
    lookalikes: {
      pr_previa: 'Placenta previa bleeds maternal blood before labour with a normal fetal heart rate.',
      pr_abruption: 'Abruption is painful, with a hard tender uterus.',
      pr_rupture: 'Uterine rupture causes pain and loss of fetal station.',
    },
    vs: 'pr_previa',
  },
  {
    id: 'pr_abruption', name: 'Premature separation of the placenta', chapter: 'pr-placenta', tag: 'Placental abruption',
    s: 'At 34 weeks, a woman with **severe hypertension** who used **cocaine** hours earlier has **sudden painful bleeding** and a hard, tender uterus. Her fibrinogen is falling and she is oozing from IV sites; there are signs of **fetal distress**.',
    w: {
      'severe hypertension': 'Hypertension and preeclampsia damage the vessels at the placental bed.',
      'cocaine': 'Intense vasoconstriction can shear the placenta off the wall.',
      'sudden painful bleeding': 'Blood collects behind the separating placenta and irritates the uterus.',
      'fetal distress': 'Separation removes the surface for gas exchange.',
    },
    x: 'Placental abruption is premature separation of the placenta from the uterus before delivery. Risk factors: maternal hypertension, preeclampsia, smoking, cocaine use and abdominal trauma. It presents with abrupt, painful third-trimester bleeding and can cause maternal hypovolaemic shock, DIC (tissue factor released from the injured placenta) and fetal hypoxia.',
    hy: ['Abruption: painful bleeding, risk of DIC.'],
    lookalikes: {
      pr_previa: 'Placenta previa bleeds painlessly with a soft uterus.',
      pr_rupture: 'Uterine rupture follows a previous caesarean scar, with fetal parts palpable.',
      pr_hellp: 'HELLP syndrome causes haemolysis, raised liver enzymes and low platelets, not usually vaginal bleeding.',
    },
    vs: 'pr_previa',
  },
  {
    id: 'pr_atony', name: 'Uterine atony', chapter: 'pr-placenta', tag: 'Postpartum haemorrhage',
    s: 'After a long labour delivering a 4.5 kg baby, a woman bleeds 1.5 L. The placenta was complete. Her uterus is **soft and boggy above the umbilicus**, and the bleeding **slows with uterine massage and oxytocin**.',
    w: {
      'soft and boggy above the umbilicus': 'The myometrium has not contracted; normally contraction kinks the spiral arteries shut after the placenta separates.',
      'slows with uterine massage and oxytocin': 'Both make the uterus contract, compressing the vessels.',
    },
    x: 'Postpartum haemorrhage is greater-than-expected blood loss after delivery and the leading cause of maternal death worldwide. Causes ("4 Ts"): tone (uterine atony, most common), trauma (lacerations, rupture), tissue (retained products) and thrombin (coagulopathy). Treatment: massage and oxytocin; if refractory, ligation of the uterine or internal iliac arteries (fertility is preserved because ovarian arteries supply collateral flow).',
    hy: ['Postpartum haemorrhage: Tone, Trauma, Tissue, Thrombin.'],
    lookalikes: {
      pr_accreta: 'Placenta accreta bleeds because the placenta will not separate.',
      pr_rupture: 'Uterine rupture bleeds from a torn wall during labour.',
      pr_abruption: 'Abruption bleeds before delivery.',
    },
    vs: 'pr_accreta',
  },
  {
    id: 'pr_ectopic', name: 'Tubal implantation after scarring', chapter: 'pr-placenta', tag: 'Ectopic pregnancy',
    s: 'A 27-year-old with a history of **pelvic inflammatory disease** has 7 weeks of amenorrhoea, right lower abdominal pain and spotting. **hCG rises less than expected over 48 hours**, and ultrasound shows **an empty uterus with an adnexal mass**.',
    w: {
      'pelvic inflammatory disease': 'Salpingitis scars the tube and damages its cilia, so the embryo is held up in the tube.',
      'hCG rises less than expected over 48 hours': 'An ectopic trophoblast grows poorly, so hCG does not double as in a normal pregnancy.',
      'an empty uterus with an adnexal mass': 'The pregnancy is outside the uterus, most often in the ampulla of the fallopian tube.',
    },
    x: 'Ectopic pregnancy is implantation outside the uterus, most often in the ampulla of the fallopian tube (the isthmus has the highest risk of rupture). Risk factors: tubal pathology (PID, surgery), previous ectopic, IUD, IVF. It presents with first-trimester bleeding and/or lower abdominal pain, often mistaken for appendicitis. Treatment: methotrexate or surgery.',
    hy: ['Fertilisation usually occurs in the ampulla within 1 day of ovulation; implantation ~6 days later.'],
    lookalikes: {
      pr_torsion: 'Adnexal torsion causes sudden pain with an ovarian mass but a negative pregnancy test.',
      pr_complete_mole: 'A molar pregnancy has a very HIGH hCG and an enlarged uterus.',
      pr_previa: 'Placenta previa is a third-trimester bleed.',
    },
    vs: 'pr_torsion',
  },

  // ── Maternal disease in pregnancy ──────────────────────────────────────
  {
    id: 'pr_preeclampsia', name: 'Abnormal spiral artery remodelling', chapter: 'pr-maternal', tag: 'Preeclampsia',
    s: 'At 33 weeks, a 21-year-old in her **first pregnancy** has a BP of 162/108, headache and **protein in her urine**. Her placenta later shows **narrow spiral arteries that never widened**.',
    w: {
      'first pregnancy': 'Nulliparity is a risk factor (also multiple pregnancy, chronic hypertension, diabetes, CKD, autoimmune disease, obesity).',
      'protein in her urine': 'Systemic endothelial damage injures the glomeruli.',
      'narrow spiral arteries that never widened': 'Normally trophoblast remodels spiral arteries into wide, low-resistance vessels. When this fails, the ischaemic placenta releases factors that damage maternal endothelium everywhere.',
    },
    x: 'Preeclampsia is new hypertension with proteinuria or end-organ dysfunction after 20 weeks (before 20 weeks suggests a molar pregnancy). It is caused by abnormal placental spiral arteries leading to endothelial dysfunction, vasoconstriction and ischaemia. Complications: abruption, coagulopathy, renal failure, pulmonary oedema, uteroplacental insufficiency, eclampsia and HELLP. Treatment: antihypertensives, IV magnesium sulfate to prevent seizures; delivery is definitive. Aspirin is used for prophylaxis.',
    hy: ['Gestational hypertension: BP > 140/90 after 20 weeks with no proteinuria or end-organ damage. Eclampsia: preeclampsia with seizures.'],
    lookalikes: {
      pr_hellp: 'HELLP syndrome is a thrombotic microangiopathy of the liver with haemolysis and low platelets.',
      pr_complete_mole: 'A molar pregnancy can cause preeclampsia BEFORE 20 weeks.',
      pr_aortocaval: 'Aortocaval compression causes LOW blood pressure when lying flat.',
    },
    vs: 'pr_hellp',
  },
  {
    id: 'pr_hellp', name: 'Thrombotic microangiopathy of the liver', chapter: 'pr-maternal', tag: 'HELLP syndrome',
    s: 'At 35 weeks, a woman has **right upper quadrant pain** and vomiting. Her blood smear shows **schistocytes**, **AST is 480 U/L** and **platelets are 62,000/μL**. Her blood pressure is only mildly raised.',
    w: {
      'right upper quadrant pain': 'Swelling and bleeding under the liver capsule stretch it; a subcapsular haematoma can rupture.',
      'schistocytes': 'Red cells are sliced by fibrin strands in small vessels: haemolysis.',
      'AST is 480 U/L': 'Small vessel thrombi injure hepatocytes: elevated liver enzymes.',
      'platelets are 62,000/μL': 'Platelets are consumed in microthrombi: low platelets.',
    },
    x: 'HELLP syndrome is preeclampsia with thrombotic microangiopathy of the liver: haemolysis, elevated liver enzymes, low platelets. It can occur without hypertension or proteinuria. It can cause hepatic subcapsular haematomas (rupture → severe hypotension) and DIC. Treatment: immediate delivery.',
    hy: ['HELLP = Haemolysis, Elevated Liver enzymes, Low Platelets; schistocytes on smear.'],
    lookalikes: {
      pr_preeclampsia: 'Preeclampsia without HELLP has normal platelets and liver enzymes.',
      pr_abruption: 'Abruption causes painful vaginal bleeding and can cause DIC.',
      pr_hpl: 'Gestational diabetes causes high glucose, not haemolysis.',
    },
    vs: 'pr_preeclampsia',
  },
  {
    id: 'pr_aortocaval', name: 'Compression of the aorta and IVC by the uterus', chapter: 'pr-maternal', tag: 'Supine hypotensive syndrome',
    s: 'At 34 weeks, a woman lying flat for an ultrasound becomes **light-headed, pale and sweaty** with a BP of 80/50, and the fetal heart rate drops. Both **recover when she turns onto her left side**.',
    w: {
      'light-headed, pale and sweaty': 'The heavy uterus presses on the IVC, so less blood returns to the heart and cardiac output falls.',
      'recover when she turns onto her left side': 'Tilting moves the uterus off the IVC and aorta, restoring venous return and placental flow.',
    },
    x: 'Supine hypotensive (aortocaval compression) syndrome occurs after 20 weeks: lying supine lets the gravid uterus compress the aorta and IVC, reducing venous return (hypotension) and placental perfusion (can lead to pregnancy loss). It is relieved by the left lateral decubitus position.',
    hy: ['After 20 weeks, position pregnant patients in left lateral tilt.'],
    lookalikes: {
      pr_abruption: 'Abruption causes painful bleeding and does not resolve with a change in position.',
      pr_preeclampsia: 'Preeclampsia causes HIGH blood pressure.',
      pr_atony: 'Uterine atony is bleeding after delivery.',
    },
    vs: 'pr_abruption',
  },
  {
    id: 'pr_hpl', name: 'Placental lactogen-driven insulin resistance', chapter: 'pr-maternal', tag: 'Gestational diabetes',
    s: 'At 26 weeks, an overweight 32-year-old has a **2-hour glucose of 180 mg/dL** on a 75 g load; she had no diabetes before. Her **placental hormones rise as the placenta grows**, and she was carrying twins.',
    w: {
      '2-hour glucose of 180 mg/dL': 'Glucose tolerance worsens in the second half of pregnancy as insulin resistance rises.',
      'placental hormones rise as the placenta grows': 'Human placental lactogen (GH- and prolactin-like) increases maternal lipolysis and insulin resistance to divert glucose and fatty acids to the fetus. When β-cell reserve is limited, insulin cannot keep up. Placental mass, and so hPL, is greater in twins.',
    },
    x: 'Human placental lactogen (chorionic somatomammotropin) causes maternal insulin resistance and lipolysis, increasing glucose and fatty acid delivery to the fetus; the mother compensates by raising insulin secretion. This predisposes to gestational diabetes when β-cell reserve is limited. Insulin does not cross the placenta, but glucose does, so the fetus makes more insulin (macrosomia). Treatment: diet and exercise, then insulin.',
    hy: ['hCG maintains the corpus luteum; hPL raises insulin resistance; progesterone maintains the endometrium and quiets the myometrium.'],
    lookalikes: {
      pr_hellp: 'HELLP syndrome causes haemolysis and low platelets.',
      pr_preeclampsia: 'Preeclampsia is a placental vascular disorder causing hypertension.',
      pr_hcg_tsh: 'hCG stimulates the TSH receptor; it does not cause insulin resistance.',
    },
    vs: 'pr_hcg_tsh',
  },
  {
    id: 'pr_rupture', name: 'Full-thickness tear through a uterine scar', chapter: 'pr-maternal', tag: 'Uterine rupture',
    s: 'During labour, a woman with a **previous caesarean** has sudden severe abdominal pain and vaginal bleeding. The fetal heart rate drops, the **presenting part moves back up**, and **fetal parts can be felt easily** through the abdominal wall.',
    w: {
      'previous caesarean': 'The scar is the weakest point and gives way under contractions in a later labour.',
      'presenting part moves back up': 'Loss of fetal station as the fetus leaves the uterus.',
      'fetal parts can be felt easily': 'The fetus is now in the abdominal cavity, covered only by the abdominal wall.',
    },
    x: 'Uterine rupture is a full-thickness tear of the uterine wall. Risk factors: prior caesarean (usually during labour in a later pregnancy) and abdominal trauma. It presents with painful bleeding, fetal heart rate abnormalities, easily palpable fetal parts and loss of fetal station; it may be life-threatening for mother and fetus.',
    hy: ['Uterine rupture: loss of fetal station and easily felt fetal parts.'],
    lookalikes: {
      pr_abruption: 'Abruption causes a hard, tender uterus with the fetus still inside.',
      pr_accreta: 'Placenta accreta causes bleeding when the placenta fails to separate after delivery.',
      pr_vasa: 'Vasa previa bleeds fetal blood at membrane rupture, without maternal pain.',
    },
    vs: 'pr_abruption',
  },

  // ── Gestational trophoblastic disease ──────────────────────────────────
  {
    id: 'pr_complete_mole', name: 'Androgenetic diploidy (paternal genes only)', chapter: 'pr-gtd', tag: 'Complete hydatidiform mole',
    s: 'At 12 weeks, a woman has vaginal bleeding, severe vomiting and a uterus **larger than her dates**. **hCG is 400,000 IU/L**, ultrasound shows a **"snowstorm" with no fetus**, and the tissue is **negative for p57**. Karyotype is 46,XX.',
    w: {
      'larger than her dates': 'All the villi swell into grape-like cysts, and the trophoblast proliferates diffusely.',
      'hCG is 400,000 IU/L': 'Abundant trophoblast makes huge amounts of hCG (hyperemesis, theca lutein cysts, hyperthyroidism).',
      '"snowstorm" with no fetus': 'Without maternal genes, no embryo forms.',
      'negative for p57': 'p57 is expressed only from the maternal allele (paternally imprinted); an egg with no nucleus contributes none.',
    },
    x: 'A complete mole most often forms when an empty (enucleated) egg is fertilised by a single sperm that duplicates its DNA (46,XX; sometimes 46,XY from two sperm). All villi are hydropic with diffuse trophoblastic proliferation, no fetal parts, very high hCG and an enlarged uterus. Risk of invasive mole 15–20% and choriocarcinoma about 2%. Treatment: dilation and curettage ± methotrexate, then monitor hCG.',
    hy: ['Complete mole is complete male (paternal), p57 negative; partial mole is p57 positive, triploid, with fetal parts.'],
    lookalikes: {
      pr_partial_mole: 'A partial mole is triploid (two sperm + one egg), with fetal parts and p57 staining.',
      pr_chorio: 'Choriocarcinoma is malignant trophoblast WITHOUT villi.',
      pr_ectopic: 'Ectopic pregnancy has a LOW, slowly rising hCG.',
    },
    vs: 'pr_partial_mole',
  },
  {
    id: 'pr_partial_mole', name: 'Diandric triploidy', chapter: 'pr-gtd', tag: 'Partial hydatidiform mole',
    s: 'A woman has bleeding at 14 weeks. Ultrasound shows a **growth-restricted fetus** with a cystic placenta. hCG is only mildly raised, uterine size matches dates, and the villi **stain positive for p57**. Karyotype is **69,XXY**.',
    w: {
      'growth-restricted fetus': 'Maternal genes are present, so fetal parts form ("partial = fetal parts").',
      'stain positive for p57': 'The maternally expressed gene is present.',
      '69,XXY': 'Two sperm fertilise one egg, giving three sets of chromosomes.',
    },
    x: 'A partial mole is triploid (69,XXX, 69,XXY or 69,XYY) from two sperm and one egg. Only some villi are hydropic with focal trophoblastic proliferation; fetal parts are present, p57 is positive, uterine size is normal and hCG only modestly raised. Risk of invasive mole is under 5%; choriocarcinoma is rare.',
    hy: ['Partial mole: Partial is P57 Positive.'],
    lookalikes: {
      pr_complete_mole: 'A complete mole is diploid with paternal DNA only, no fetus and very high hCG.',
      pr_chorio: 'Choriocarcinoma has no villi and spreads to the lungs.',
      pr_ectopic: 'Ectopic pregnancy implants outside the uterus.',
    },
    vs: 'pr_complete_mole',
  },
  {
    id: 'pr_chorio', name: 'Malignant trophoblast without villi', chapter: 'pr-gtd', tag: 'Choriocarcinoma',
    s: 'Four months after evacuation of a molar pregnancy, a woman has irregular bleeding, **coughing up blood** and a **rising hCG**. Chest X-ray shows **multiple round "cannonball" nodules**. Biopsy shows sheets of cytotrophoblast and syncytiotrophoblast with **no chorionic villi**.',
    w: {
      'coughing up blood': 'Trophoblast invades vessels and spreads through the blood to the lungs.',
      'rising hCG': 'Syncytiotrophoblast makes hCG, so it tracks tumour activity.',
      'multiple round "cannonball" nodules': 'Haematogenous lung metastases.',
      'no chorionic villi': 'This separates choriocarcinoma from a mole or invasive mole, which keep villi.',
    },
    x: 'Choriocarcinoma is a rare malignancy of trophoblastic tissue (cytotrophoblast, syncytiotrophoblast) without chorionic villi. It most often follows an abnormal pregnancy (mole, abortion) but can arise in the gonads. It presents with abnormal bleeding, hCG effects, dyspnoea and haemoptysis from lung metastases. It is highly responsive to methotrexate.',
    hy: ['Choriocarcinoma: high hCG, no villi, cannonball lung metastases; treat with methotrexate.'],
    lookalikes: {
      pr_complete_mole: 'A complete mole has swollen villi confined to the uterus.',
      pr_partial_mole: 'A partial mole has villi and fetal parts.',
      pr_hcg_tsh: 'hCG stimulating the thyroid is a hormone effect, not a tumour type.',
    },
    vs: 'pr_complete_mole',
  },
  {
    id: 'pr_hcg_tsh', name: 'hCG stimulating the TSH receptor', chapter: 'pr-gtd', tag: 'Hyperthyroidism in molar pregnancy',
    s: 'A woman with a complete mole has tremor, palpitations and weight loss. **Free T4 is high and TSH suppressed**, with no goitre or eye signs. Her **hCG is extremely high**, and the symptoms resolve once the mole is evacuated.',
    w: {
      'Free T4 is high and TSH suppressed': 'The thyroid is being stimulated by something other than TSH, and the extra hormone switches TSH off.',
      'hCG is extremely high': 'hCG shares its α-subunit with TSH, LH and FSH, and its β-subunit is similar enough to TSH that very high levels activate the TSH receptor.',
    },
    x: 'hCG, made by syncytiotrophoblast, maintains the corpus luteum in the first trimester. It shares an α-subunit with TSH, LH and FSH; at high levels (normal peak at 8–10 weeks, multiple pregnancy, molar pregnancy, choriocarcinoma) it has TSH-like effects: raised T4 and T3 and suppressed TSH. Very high hCG is also linked with hyperemesis gravidarum and theca lutein cysts.',
    hy: ['hCG-mediated effects: hyperthyroidism, theca lutein cysts, hyperemesis gravidarum, early preeclampsia (molar pregnancy).'],
    lookalikes: {
      pr_theca_lutein: 'Theca lutein cysts are the ovarian effect of high hCG, not the thyroid effect.',
      pr_chorio: 'Choriocarcinoma is a malignant tumour that can cause the same effect.',
      pr_hpl: 'Human placental lactogen causes insulin resistance, not hyperthyroidism.',
    },
    vs: 'pr_theca_lutein',
  },
  {
    id: 'pr_theca_lutein', name: 'hCG overstimulation of the ovaries', chapter: 'pr-gtd', tag: 'Theca lutein cysts',
    s: 'A woman with a molar pregnancy has pelvic pressure. Ultrasound shows **both ovaries enlarged with multiple large thin-walled cysts**. hCG is very high, and the cysts **shrink after the mole is evacuated**.',
    w: {
      'both ovaries enlarged with multiple large thin-walled cysts': 'Very high hCG acts like LH on the ovarian theca cells, making many follicles become cystic (hyperreactio luteinalis).',
      'shrink after the mole is evacuated': 'Once hCG falls, the stimulus is gone.',
    },
    x: 'Theca lutein cysts (hyperreactio luteinalis) are caused by hCG overstimulation, so they are often bilateral and multiple and associated with gestational trophoblastic disease. Follicular cysts (failure of a mature follicle to rupture) and corpus luteal cysts (failure of the corpus luteum to involute) are single functional cysts that usually resolve on their own.',
    hy: ['Bilateral multiple ovarian cysts + very high hCG = theca lutein cysts.'],
    lookalikes: {
      pr_hcg_tsh: 'hCG acting on the TSH receptor causes hyperthyroidism, not ovarian cysts.',
      pr_pcos: 'PCOS has many small peripheral follicles from anovulation, with normal hCG.',
      pr_torsion: 'Adnexal torsion is a twisted ovary with sudden pain.',
    },
    vs: 'pr_pcos',
  },
];
