// Surgery CMS Form 5: 50 questions in one block. Stems, answer key and explanations follow
// the form's own answer pages, split option by option. The form has no educational objectives,
// so the concept boxes, topics and take-home lines were written for this app.
// Lab tables and the seven pictures were checked against the question pages. Q6 keeps its
// 17-option list; Q12's hemodynamic table options are written out as text.
export default [
  {
    "id": "s1",
    "name": "Block 1",
    "questions": [
      {
        "id": "cms-surg5-1",
        "topic": "Transfusion medicine / Febrile nonhemolytic reaction",
        "stem": "During transfusion of a second unit of crossmatched packed red blood cells, a 62-year-old man has the sudden onset of fever, chills, and mild shortness of breath. Transfusion of the first unit was completed 1 hour ago. Yesterday, he underwent a left hemicolectomy for colon cancer. His temperature is 38.4°C (101.1°F), pulse is 90/min, and blood pressure is 126/77 mm Hg. The lungs are clear to auscultation. The remainder of the examination shows no abnormalities. A direct antiglobulin (Coombs) test is negative. Urinalysis shows no hemoglobin.",
        "ask": "Which of the following is the most likely cause of this patient's symptoms?",
        "options": [
          {
            "t": "Acute hemolytic transfusion reaction",
            "why": "Acute hemolytic transfusion reaction (AHTR) (Choice A) results from a mismatch between donor and recipient blood groups, caused by native recipient immunoglobulins against the donor antigen. AHTR can be life-threatening because of hemolysis, end-stage kidney disease, disseminated intravascular coagulation (DIC), and hypotension. Diagnosis is based on the history and laboratory workup for hemolysis plus type mismatch; treatment begins with immediate discontinuation of the transfusion."
          },
          {
            "t": "Anaphylactic transfusion reaction",
            "why": "Anaphylactic transfusion reaction (Choice B) occurs when transfused blood contains an antigen against which the recipient has preformed IgE antibodies, leading to a rapid and severe type I (immediate) hypersensitivity reaction with diffuse mast cell degranulation and histamine release. Symptoms include flushing, itching, nausea, vomiting, diarrhea, bronchospasm, shortness of breath, angioedema, and in severe cases, airway obstruction and distributive shock. Classically, anaphylactic transfusion reactions are seen in recipients with IgA deficiency when they receive IgA fragments in donated blood."
          },
          {
            "t": "Delayed hemolytic transfusion reaction",
            "why": "Delayed hemolytic transfusion reaction (DHTR) (Choice C) occurs because of the recipient developing antibodies against donor antigens generally occurring 1 to 10 days following transfusion. Hemolysis, with resultant anemia, jaundice, and fatigue may occur. In general, DHTR symptoms are much milder than the symptoms of AHTR, and end-stage kidney disease, DIC, and hypotension are less common."
          },
          {
            "t": "Nonhemolytic transfusion reaction",
            "why": "Transfusion reactions can range from mild (e.g., itching, fever, mild rash) to severe (e.g., hemolysis, anaphylaxis). Most reactions are mild and do not necessitate the cessation of a transfusion. An acute febrile transfusion reaction (febrile, nonhemolytic transfusion reaction [FNHTR]) occurs because of the presence of preformed antibodies to donor leukocyte antigens and occasionally from cytokines in the plasma component of the transfused sample. FNHTR ranges from mild (mild fever, minimal additional symptoms) to severe (high fevers, rigors, myalgias, nausea). Treatment consists of pausing the transfusion to rule out ABO incompatibility or a severe reaction such as transfusion-related acute lung injury and administering antipyretics. FNHTR can be prevented through leukoreduction of transfused blood."
          },
          {
            "t": "Transfusion-related acute lung injury",
            "why": "Transfusion-related acute lung injury (Choice E) generally occurs within 6 hours of a blood transfusion. It is a serious complication that is characterized by noncardiogenic pulmonary edema. Symptoms include fever, dyspnea, severe hypoxemia, and shock. It more frequently occurs following a transfusion of platelets or plasma and is hypothesized to be immune-mediated."
          }
        ],
        "answer": 3,
        "explain": [
          "Transfusion reactions can range from mild (e.g., itching, fever, mild rash) to severe (e.g., hemolysis, anaphylaxis).",
          "Most reactions are mild and do not necessitate the cessation of a transfusion.",
          "An acute febrile transfusion reaction (febrile, nonhemolytic transfusion reaction [FNHTR]) occurs because of the presence of preformed antibodies to donor leukocyte antigens and occasionally from cytokines in the plasma component of the transfused sample.",
          "FNHTR ranges from mild (mild fever, minimal additional symptoms) to severe (high fevers, rigors, myalgias, nausea).",
          "Treatment consists of pausing the transfusion to rule out ABO incompatibility or a severe reaction such as transfusion-related acute lung injury and administering antipyretics.",
          "FNHTR can be prevented through leukoreduction of transfused blood."
        ],
        "takeaway": "Fever and chills during a transfusion with a negative Coombs test and no hemoglobinuria → febrile nonhemolytic transfusion reaction.",
        "concept": "**Febrile nonhemolytic transfusion reaction.** Cytokines and recipient antibodies to donor leukocytes cause fever and chills within hours of a transfusion; there is no hemolysis (negative Coombs test, no hemoglobinuria). Pause the transfusion, rule out hemolysis, give antipyretics; leukoreduction prevents it."
      },
      {
        "id": "cms-surg5-2",
        "topic": "Hepatobiliary / Cholangiocarcinoma",
        "stem": "A 72-year-old man comes to the physician because of a 4-month history of right-sided upper abdominal pain; he has had decreased appetite resulting in a 9-kg (20-lb) weight loss during this period. He has consumed 4 ounces of whiskey daily for 50 years. He is 193 cm (6 ft 4 in) tall and weighs 82 kg (180 lb); BMI is 22 kg/m². His temperature is 37°C (98.6°F), and blood pressure is 140/80 mm Hg. Abdominal examination shows no abnormalities. Laboratory studies show:",
        "labs": [
          [
            "Hematocrit",
            "38%",
            0
          ],
          [
            "Mean corpuscular volume",
            "90 μm³",
            0
          ],
          [
            "Serum",
            "",
            0
          ],
          [
            "Bilirubin, total",
            "2 mg/dL",
            1
          ],
          [
            "Direct",
            "1.4 mg/dL",
            2
          ],
          [
            "Alkaline phosphatase",
            "500 U/L",
            1
          ],
          [
            "AST",
            "50 U/L",
            1
          ],
          [
            "Lactate dehydrogenase",
            "200 U/L",
            1
          ],
          [
            "Lipase",
            "42 U/L (N=14–280)",
            1
          ]
        ],
        "stem2": "Abdominal ultrasonography shows dilated intrahepatic ducts in both lobes and a small gallbladder. A CT scan of the abdomen shows no additional abnormalities.",
        "ask": "Which of the following is the most appropriate next step in diagnosis?",
        "options": [
          {
            "t": "Measurement of serum carcinoembryonic antigen (CEA) concentration",
            "why": "Measurement of serum carcinoembryonic antigen (CEA) concentration (Choice A) is sometimes increased in cholangiocarcinoma; however, it is nonspecific and is also increased in colorectal carcinoma along with other various malignancies. It may be followed during treatment to assess treatment response but does not have a specific role in diagnosis."
          },
          {
            "t": "Endoscopic retrograde cholangiopancreatography",
            "why": "Cholangiocarcinoma, a malignancy of the bile ducts, characteristically presents late in its course with signs of biliary tree obstruction, including abdominal discomfort, weight loss, nausea, jaundice, and pruritus. Patients may report dark urine or light, pale stools. Many persons have no risk factors; however, those with a history of cirrhosis, sclerosing cholangitis, hepatitis B or C, liver fluke infection, and ulcerative colitis may be at increased risk. Diagnosis occurs through imaging of the abdomen with CT scan or MRI, which may disclose a variety of findings from bile duct wall thickening, a focal mass, or only dilation of bile ducts proximal to the presumed lesion location. Endoscopic retrograde cholangiopancreatography (ERCP) allows for the potential direct visualization of the lesion location, bile duct scrapings or biopsy for definitive diagnosis, and stenting of any associated occlusion. Laboratory analysis typically discloses obstructive (direct) hyperbilirubinemia and increased alkaline phosphatase activity. Treatment includes surgical resection and chemotherapy; however, the condition is often late-stage or terminal at the time of diagnosis."
          },
          {
            "t": "Hepatobiliary scintigraphy",
            "why": "Hepatobiliary scintigraphy (HIDA scan) (Choice C) evaluates the patency of the hepatobiliary tree and gallbladder. It is useful in cases of suspected acute cholecystitis, choledocholithiasis, or biliary obstruction with indeterminate ultrasonography findings. It does not permit tissue sampling such as biopsy or therapeutic interventions such as stenting."
          },
          {
            "t": "Liver biopsy",
            "why": "Liver biopsy (Choice D) is useful in the diagnosis of conditions such as cirrhosis, hepatitis, and hepatocellular carcinoma, though cholangiocarcinoma is generally small and confined to the biliary tree. These features may result in false negative liver biopsy results and should prompt targeted sampling via ERCP."
          },
          {
            "t": "Exploratory laparotomy",
            "why": "Exploratory laparotomy (Choice E) involves the surgical evaluation of the peritoneal cavity and is commonly employed in the diagnosis and management of abdominal trauma, bowel obstruction, peritonitis, and undifferentiated cases of an acute abdomen. It does not have an immediate role in the diagnosis or management of cholangiocarcinoma."
          }
        ],
        "answer": 1,
        "explain": [
          "Cholangiocarcinoma, a malignancy of the bile ducts, characteristically presents late in its course with signs of biliary tree obstruction, including abdominal discomfort, weight loss, nausea, jaundice, and pruritus.",
          "Patients may report dark urine or light, pale stools.",
          "Many persons have no risk factors; however, those with a history of cirrhosis, sclerosing cholangitis, hepatitis B or C, liver fluke infection, and ulcerative colitis may be at increased risk.",
          "Diagnosis occurs through imaging of the abdomen with CT scan or MRI, which may disclose a variety of findings from bile duct wall thickening, a focal mass, or only dilation of bile ducts proximal to the presumed lesion location.",
          "Endoscopic retrograde cholangiopancreatography (ERCP) allows for the potential direct visualization of the lesion location, bile duct scrapings or biopsy for definitive diagnosis, and stenting of any associated occlusion.",
          "Laboratory analysis typically discloses obstructive (direct) hyperbilirubinemia and increased alkaline phosphatase activity.",
          "Treatment includes surgical resection and chemotherapy; however, the condition is often late-stage or terminal at the time of diagnosis."
        ],
        "takeaway": "Weight loss, cholestatic labs and dilated intrahepatic ducts with a small gallbladder (obstruction above the cystic duct) → ERCP to see, sample and stent the lesion.",
        "concept": "**Hilar cholangiocarcinoma.** Obstruction above the cystic duct dilates the intrahepatic ducts but leaves the gallbladder small (no Courvoisier sign). ERCP gives brushings or biopsy for diagnosis and lets a stent relieve the obstruction."
      },
      {
        "id": "cms-surg5-3",
        "topic": "Trauma / Penetrating neck injury",
        "stem": "A 16-year-old girl is brought to the emergency department after being stabbed in the anterior neck 30 minutes ago. Examination shows a large, pulsatile hematoma at the level of the thyroid cartilage. As the physician watches, the hematoma expands.",
        "ask": "Which of the following is the most appropriate initial step in management?",
        "options": [
          {
            "t": "Esophagoscopy to rule out esophageal injury",
            "why": "Esophagoscopy to rule out esophageal injury (Choice A) may be necessary in the evaluation of a penetrating neck trauma; however, it should follow emergent management of the airway, breathing, and circulation, as it is a less immediate threat."
          },
          {
            "t": "Endotracheal intubation",
            "why": "The initial evaluation of a critically ill patient includes assessing the airway, breathing, circulation, central nervous system, and any external threats to morbidity or mortality. The initial airway assessment determines whether the patient is at risk for compromise to the pathway of airflow from the external environment into the lungs. Examples of airway compromise include structural lesions (angioedema, facial or neck trauma, airway foreign bodies, expanding neck hematomas), space-filling lesions (pharyngeal, laryngeal, tracheal, or bronchial hemorrhage), uncontrolled emesis, or loss of airway protective reflexes (altered mental status). Airway management requires immediate priority whenever a compromising lesion is detected, and an expanding neck hematoma under arterial pressure (pulsatile) may threaten the pathway of airflow within minutes. Endotracheal intubation is the best next step to ensure an intact pathway for air exchange."
          },
          {
            "t": "Arteriography",
            "why": "Arteriography (Choice C) may be indicated to assess damage to the carotid arteries or their branches; however, in an unstable patient with an expanding, pulsatile neck hematoma, securing the airway and empirically controlling bleeding are earlier priorities. Additionally, zone two neck injuries are generally managed by direct exploration, whereas zone one and zone three injuries are managed first with vessel imaging before operative exploration."
          },
          {
            "t": "Cricothyroidotomy",
            "why": "Cricothyroidotomy (Choice D) and tracheostomy (Choice E) may be indicated in cases of airway compromise in which endotracheal intubation is unsuccessful. However, in cases of an expanding, arterial neck hematoma, these maneuvers may be difficult or impossible depending on the location of the hematoma. Additionally, inadvertent decompression of an arterial hematoma in the neck may result in exsanguination along with additional airway compromise via hemorrhage into the newly created ostomy."
          },
          {
            "t": "Tracheostomy",
            "why": "Cricothyroidotomy (Choice D) and tracheostomy (Choice E) may be indicated in cases of airway compromise in which endotracheal intubation is unsuccessful. However, in cases of an expanding, arterial neck hematoma, these maneuvers may be difficult or impossible depending on the location of the hematoma. Additionally, inadvertent decompression of an arterial hematoma in the neck may result in exsanguination along with additional airway compromise via hemorrhage into the newly created ostomy."
          }
        ],
        "answer": 1,
        "explain": [
          "The initial evaluation of a critically ill patient includes assessing the airway, breathing, circulation, central nervous system, and any external threats to morbidity or mortality.",
          "The initial airway assessment determines whether the patient is at risk for compromise to the pathway of airflow from the external environment into the lungs.",
          "Examples of airway compromise include structural lesions (angioedema, facial or neck trauma, airway foreign bodies, expanding neck hematomas), space-filling lesions (pharyngeal, laryngeal, tracheal, or bronchial hemorrhage), uncontrolled emesis, or loss of airway protective reflexes (altered mental status).",
          "Airway management requires immediate priority whenever a compromising lesion is detected, and an expanding neck hematoma under arterial pressure (pulsatile) may threaten the pathway of airflow within minutes.",
          "Endotracheal intubation is the best next step to ensure an intact pathway for air exchange."
        ],
        "takeaway": "Expanding, pulsatile neck hematoma after a stab wound → secure the airway with endotracheal intubation first.",
        "concept": "**Airway first in neck trauma.** An expanding hematoma can close the airway within minutes, so intubate before any imaging or endoscopy. A surgical airway is the fallback when intubation fails, not the first move."
      },
      {
        "id": "cms-surg5-4",
        "topic": "Orthopedics / Hip osteoarthritis",
        "stem": "A 57-year-old woman has had pain of the left groin and distal anterior thigh with weight bearing for 3 months. She has difficulty bending forward and tying her left shoe. She walks with a mild limp favoring her left lower extremity. Internal rotation of the left hip produces pain. There is no tenderness over the lateral thigh. Muscle strength and deep tendon reflexes are normal.",
        "ask": "Which of the following is the most likely diagnosis?",
        "options": [
          {
            "t": "Lumbar radiculopathy",
            "why": "Lumbar radiculopathy (Choice A) presents with pain that radiates down the leg along a specific dermatome secondary to impingement or stretching of a lumbar nerve root, and it often results from underlying degenerative changes of the lumbar spine. It is classically worse with a straight-leg raise maneuver, which stretches the lumbar root and elicits radicular pain, often described as \"shooting down the leg.\""
          },
          {
            "t": "Osteoarthritis of the hip",
            "why": "Osteoarthritis is a noninflammatory arthropathy that occurs secondary to deterioration of articular cartilage. It typically occurs in older persons and may affect any joint. It is commonly associated with the fingers and wrists because of repetitive use, and the hips and knees because of chronic weight bearing, especially in persons with obesity. It is not associated with infectious or inflammatory symptoms and is generally insidious in onset. Patients typically report chronic pain in a joint that is worse with movement or exertion and is improved with rest, often with limited range of motion in a joint because of underlying joint space narrowing and associated pain. Fever, chills, erythema over a joint, traumatic injury, or extra-articular manifestations (e.g., rashes, uveitis, urethritis) suggest an alternate, inflammatory, or infectious cause. Imaging may demonstrate osteophytosis, subchondral cystic or sclerotic changes, and space narrowing of joints. Arthrocentesis typically demonstrates leukocytes of less than 2,000/mm³ with no additional abnormalities. Treatment includes rest, physical therapy, nonsteroidal anti-inflammatory drugs, intra-articular injections (e.g., cortisone), and joint replacement surgery for severe or refractory cases."
          },
          {
            "t": "Osteoarthritis of the knee",
            "why": "Osteoarthritis of the knee (Choice C) is common in older persons and those with obesity. Pain with osteoarthritis of the knee classically occurs in the knee joint itself and would be unlikely to radiate to the groin or thigh. It may also be associated with knee joint instability."
          },
          {
            "t": "Rheumatoid arthritis of the hip",
            "why": "Rheumatoid arthritis of the hip (Choice D) typically is worse in the morning (after a period of rest) with prolonged joint stiffness and improves with use. Extra-articular manifestations of rheumatoid arthritis may also be present such as rheumatoid nodules, pulmonary fibrosis, vasculitis, Sjogren syndrome, and dermatologic manifestations."
          },
          {
            "t": "Trochanteric bursitis",
            "why": "Trochanteric bursitis (Choice E) presents with localized pain and swelling, often with overlying erythema in the area of the affected bursa. A common risk factor is prolonged pressure applied to the bursa. The associated pain generally does not radiate."
          }
        ],
        "answer": 1,
        "explain": [
          "Osteoarthritis is a noninflammatory arthropathy that occurs secondary to deterioration of articular cartilage.",
          "It typically occurs in older persons and may affect any joint.",
          "It is commonly associated with the fingers and wrists because of repetitive use, and the hips and knees because of chronic weight bearing, especially in persons with obesity.",
          "It is not associated with infectious or inflammatory symptoms and is generally insidious in onset.",
          "Patients typically report chronic pain in a joint that is worse with movement or exertion and is improved with rest, often with limited range of motion in a joint because of underlying joint space narrowing and associated pain.",
          "Fever, chills, erythema over a joint, traumatic injury, or extra-articular manifestations (e.g., rashes, uveitis, urethritis) suggest an alternate, inflammatory, or infectious cause.",
          "Imaging may demonstrate osteophytosis, subchondral cystic or sclerotic changes, and space narrowing of joints.",
          "Arthrocentesis typically demonstrates leukocytes of less than 2,000/mm³ with no additional abnormalities.",
          "Treatment includes rest, physical therapy, nonsteroidal anti-inflammatory drugs, intra-articular injections (e.g., cortisone), and joint replacement surgery for severe or refractory cases."
        ],
        "takeaway": "Groin and anterior thigh pain with weight bearing, limp and pain on internal rotation of the hip → osteoarthritis of the hip.",
        "concept": "**Hip osteoarthritis.** Hip joint pain is felt in the groin and can refer to the anterior thigh or knee. Loss of internal rotation and pain on internal rotation are the earliest signs; trochanteric bursitis instead causes lateral thigh tenderness."
      },
      {
        "id": "cms-surg5-5",
        "topic": "Breast / BRCA1 risk reduction",
        "stem": "A 40-year-old woman comes to the physician for a follow-up examination. She recently tested positive for the BRCA 1 mutation. She wishes to discuss treatment options. She has no history of serious illness and takes no medications. Her mother and a sister were diagnosed with breast cancer at the ages of 39 and 43 years, respectively. Another sister was diagnosed with breast and ovarian cancer at the age of 35 years. Examination and mammography of the patient show no abnormalities.",
        "ask": "Which of the following is the most appropriate next step in management to decrease this patient's risk for developing a BRCA-associated cancer?",
        "options": [
          {
            "t": "Bilateral mastectomy and oophorectomy",
            "why": "BRCA 1, a hereditary tumor suppressor gene, is highly associated with the development of breast and ovarian malignancies when it is nonfunctional, suppressed, or subfunctional. BRCA 1 expression is low in the majority of high-grade, ductal breast and epithelial ovarian cancers. BRCA 1 plays an important role in the repair of double-stranded DNA breaks, and absent or low-expression of this protein promotes mutations which may eventually lead to malignancy. In families with a strong history of early breast and/or ovarian malignancy, with a known BRCA 1 mutation, the risk for breast or ovarian cancer in women can be decreased through a bilateral mastectomy and oophorectomy."
          },
          {
            "t": "Tamoxifen therapy and bilateral mastectomy",
            "why": "Tamoxifen therapy and bilateral mastectomy (Choice B) and tamoxifen therapy and bilateral oophorectomy (Choice D) would limit the patient's risk for either breast cancer or ovarian cancer, respectively, but would still present an increased risk for additional BRCA-associated cancers. Tamoxifen has been shown to reduce the risk for developing breast cancer, but to a lesser extent than prophylactic mastectomy."
          },
          {
            "t": "Tamoxifen therapy and bilateral mastectomy and oophorectomy",
            "why": "Tamoxifen therapy and bilateral mastectomy and oophorectomy (Choice C) would not offer additional preventive benefit as compared to isolated surgical removal, as once the organs are no longer present, the risk for malignancy is minimized provided a complete resection occurred."
          },
          {
            "t": "Tamoxifen therapy and bilateral oophorectomy",
            "why": "Tamoxifen therapy and bilateral mastectomy (Choice B) and tamoxifen therapy and bilateral oophorectomy (Choice D) would limit the patient's risk for either breast cancer or ovarian cancer, respectively, but would still present an increased risk for additional BRCA-associated cancers. Tamoxifen has been shown to reduce the risk for developing breast cancer, but to a lesser extent than prophylactic mastectomy."
          },
          {
            "t": "Tamoxifen therapy only",
            "why": "Tamoxifen therapy only (Choice E) may reduce the risk for breast cancer but has been hypothesized to increase the risk for ovarian cancer through the development of ovarian cysts."
          }
        ],
        "answer": 0,
        "explain": [
          "BRCA 1, a hereditary tumor suppressor gene, is highly associated with the development of breast and ovarian malignancies when it is nonfunctional, suppressed, or subfunctional.",
          "BRCA 1 expression is low in the majority of high-grade, ductal breast and epithelial ovarian cancers.",
          "BRCA 1 plays an important role in the repair of double-stranded DNA breaks, and absent or low-expression of this protein promotes mutations which may eventually lead to malignancy.",
          "In families with a strong history of early breast and/or ovarian malignancy, with a known BRCA 1 mutation, the risk for breast or ovarian cancer in women can be decreased through a bilateral mastectomy and oophorectomy."
        ],
        "takeaway": "BRCA1 carrier with a strong family history of breast and ovarian cancer → prophylactic bilateral mastectomy and oophorectomy.",
        "concept": "**Risk-reducing surgery in BRCA1.** Removing both breasts and both ovaries gives the largest fall in breast and ovarian cancer risk. Adding tamoxifen after both organs are gone adds nothing."
      },
      {
        "id": "cms-surg5-6",
        "topic": "Neurosurgery / Subarachnoid hemorrhage",
        "stem": "A 60-year-old woman comes to the emergency department 1 hour after the acute onset of a severe diffuse headache. She has vomited once. She is stuporous and responds to vigorous stimulation. There is marked nuchal rigidity. Babinski sign is present bilaterally. A CT scan of the head without contrast shows a hyperintense signal within the basal cisterns and sulci.",
        "ask": "Which of the following is the most likely diagnosis?",
        "options": [
          {
            "t": "Acute cerebral infarction",
            "why": "Acute cerebral infarction (Choice A) classically presents with neurologic deficits depending on the vascular territory involved. For example, a middle cerebral artery infarction presents with contralateral facial and upper extremity weakness and may present with aphasia if involving the dominant hemisphere."
          },
          {
            "t": "Arteriovenous malformation",
            "why": "Arteriovenous malformation (AVM) (Choice B) describes an abnormal tangle of blood vessels located within the brain. A ruptured AVM classically causes a severe headache and neurologic deficits depending on the vascular territory involved. More frequently, AVMs cause intracerebral hemorrhage (Choice J), which appears as a hyperdense collection of blood within the brain parenchyma visible on CT scan. Intracerebral hemorrhages often present with focal neurologic deficits based on their location with an associated headache and symptoms of increased intracranial pressure (e.g., vomiting, altered mental status)."
          },
          {
            "t": "Astrocytoma",
            "why": "Astrocytoma (Choice C), glioblastoma multiforme (Choice I), medulloblastoma (Choice K), meningioma (Choice L), and metastatic carcinoma (Choice M) describe primary or secondary central nervous system (CNS) neoplasms. They appear on CT scans as single or multiple discrete lesions. They are not typically associated with acute subarachnoid hemorrhage, and hyperdensity in the sulci and cisterns would be uncommon. Tumors in the CNS generally have defined borders; may have surrounding edema, calcification, or necrosis; and may exhibit mass effect on adjacent brain parenchyma. They typically enhance on CT scan with contrast."
          },
          {
            "t": "Bacterial abscess",
            "why": "Bacterial (Choice D), epidural (Choice F), and fungal abscesses (Choice H) present as enhancing lesions (often ring-enhancing) on CT scans of the head with contrast and are typically accompanied by fever, chills, headaches, seizures, or encephalopathy. They more often occur in immunocompromised persons (e.g., HIV infection, malignancy, immunosuppressed), or via direct invasion from adjacent structures (e.g., sinusitis, mastoiditis)."
          },
          {
            "t": "Carotid cavernous fistula",
            "why": "Carotid cavernous fistula (Choice E) results from an inappropriate connection between the carotid artery and cavernous sinus, often because of head trauma, aneurysmal rupture, inflammation, or vascular or connective tissue disease. Arterial pressure in the cavernous (venous) sinus results in vascular congestion of the ipsilateral eye and face, unilateral headache, eye pain, visual loss, and an audible bruit on auscultation. CT scan or MR angiography will disclose the fistula, and unless a concomitant SAH is also present, blood would not be expected in the cisterns and sulci."
          },
          {
            "t": "Epidural abscess",
            "why": "Bacterial (Choice D), epidural (Choice F), and fungal abscesses (Choice H) present as enhancing lesions (often ring-enhancing) on CT scans of the head with contrast and are typically accompanied by fever, chills, headaches, seizures, or encephalopathy. They more often occur in immunocompromised persons (e.g., HIV infection, malignancy, immunosuppressed), or via direct invasion from adjacent structures (e.g., sinusitis, mastoiditis)."
          },
          {
            "t": "Epidural hematoma",
            "why": "Epidural hematoma (Choice G) and subdural hematoma (Choice Q) are often the result of blunt or penetrating trauma to the head. Epidural hematomas present on CT scan as a lens-shaped, bi-convex hyperdense collection abutting the skull often compressing adjacent brain and are bound by dural sutures. Epidural hematoma is classically associated with trauma to the middle meningeal artery. Subdural hematomas appear as a crescent-shaped hyperdense collection in parallel to the curvature of the skull and cross the dural sutures."
          },
          {
            "t": "Fungal abscess",
            "why": "Bacterial (Choice D), epidural (Choice F), and fungal abscesses (Choice H) present as enhancing lesions (often ring-enhancing) on CT scans of the head with contrast and are typically accompanied by fever, chills, headaches, seizures, or encephalopathy. They more often occur in immunocompromised persons (e.g., HIV infection, malignancy, immunosuppressed), or via direct invasion from adjacent structures (e.g., sinusitis, mastoiditis)."
          },
          {
            "t": "Glioblastoma multiforme",
            "why": "Astrocytoma (Choice C), glioblastoma multiforme (Choice I), medulloblastoma (Choice K), meningioma (Choice L), and metastatic carcinoma (Choice M) describe primary or secondary central nervous system (CNS) neoplasms. They appear on CT scans as single or multiple discrete lesions. They are not typically associated with acute subarachnoid hemorrhage, and hyperdensity in the sulci and cisterns would be uncommon. Tumors in the CNS generally have defined borders; may have surrounding edema, calcification, or necrosis; and may exhibit mass effect on adjacent brain parenchyma. They typically enhance on CT scan with contrast."
          },
          {
            "t": "Intracerebral hemorrhage",
            "why": "Arteriovenous malformation (AVM) (Choice B) describes an abnormal tangle of blood vessels located within the brain. A ruptured AVM classically causes a severe headache and neurologic deficits depending on the vascular territory involved. More frequently, AVMs cause intracerebral hemorrhage (Choice J), which appears as a hyperdense collection of blood within the brain parenchyma visible on CT scan. Intracerebral hemorrhages often present with focal neurologic deficits based on their location with an associated headache and symptoms of increased intracranial pressure (e.g., vomiting, altered mental status)."
          },
          {
            "t": "Medulloblastoma",
            "why": "Astrocytoma (Choice C), glioblastoma multiforme (Choice I), medulloblastoma (Choice K), meningioma (Choice L), and metastatic carcinoma (Choice M) describe primary or secondary central nervous system (CNS) neoplasms. They appear on CT scans as single or multiple discrete lesions. They are not typically associated with acute subarachnoid hemorrhage, and hyperdensity in the sulci and cisterns would be uncommon. Tumors in the CNS generally have defined borders; may have surrounding edema, calcification, or necrosis; and may exhibit mass effect on adjacent brain parenchyma. They typically enhance on CT scan with contrast."
          },
          {
            "t": "Meningioma",
            "why": "Astrocytoma (Choice C), glioblastoma multiforme (Choice I), medulloblastoma (Choice K), meningioma (Choice L), and metastatic carcinoma (Choice M) describe primary or secondary central nervous system (CNS) neoplasms. They appear on CT scans as single or multiple discrete lesions. They are not typically associated with acute subarachnoid hemorrhage, and hyperdensity in the sulci and cisterns would be uncommon. Tumors in the CNS generally have defined borders; may have surrounding edema, calcification, or necrosis; and may exhibit mass effect on adjacent brain parenchyma. They typically enhance on CT scan with contrast."
          },
          {
            "t": "Metastatic carcinoma",
            "why": "Astrocytoma (Choice C), glioblastoma multiforme (Choice I), medulloblastoma (Choice K), meningioma (Choice L), and metastatic carcinoma (Choice M) describe primary or secondary central nervous system (CNS) neoplasms. They appear on CT scans as single or multiple discrete lesions. They are not typically associated with acute subarachnoid hemorrhage, and hyperdensity in the sulci and cisterns would be uncommon. Tumors in the CNS generally have defined borders; may have surrounding edema, calcification, or necrosis; and may exhibit mass effect on adjacent brain parenchyma. They typically enhance on CT scan with contrast."
          },
          {
            "t": "Mycobacterium avium-intracellulare granuloma",
            "why": "Mycobacterium avium-intracellulare granuloma (Choice N) presents with subacute symptoms of infection such as fevers, chills, weight loss, night sweats, cough, and fatigue, and, if present in the central nervous system, may be identified by discrete, calcified nodules on CT scan of the head. This infection classically occurs in an immunocompromised person (e.g., HIV, malignancy, immunosuppressed)."
          },
          {
            "t": "Sturge-Weber syndrome",
            "why": "Sturge-Weber syndrome (Choice 0), also known as encephalotrigeminal angiomatosis, is a genetic syndrome which characteristically presents with unilateral tram-track calcifications of the cerebral gyri on CT scan. Patients also typically present with nevus flammeus of the face, intellectual disability, and epilepsy."
          },
          {
            "t": "Subarachnoid hemorrhage",
            "why": "Subarachnoid hemorrhage (SAH) refers to bleeding into the subarachnoid space. Patients typically present with an acute, severe headache often described as the worst headache of their life, along with neck stiffness, photophobia, and possible stupor or coma in severe cases. CT scan of the head typically demonstrates hyperdense blood products in the cerebral sulci and basal cisterns, and angiography may demonstrate an intracranial aneurysm, which is the most common source of spontaneous, nontraumatic subarachnoid hemorrhage. As the blood products circulate within the subarachnoid space, complications include the development of communicating and/or obstructive hydrocephalus in the acute stage, along with the potential for rebleeding and vasospasm in the days following the initial bleed. It is a neurosurgical emergency that may be fatal if it progresses or is untreated."
          },
          {
            "t": "Subdural hematoma",
            "why": "Epidural hematoma (Choice G) and subdural hematoma (Choice Q) are often the result of blunt or penetrating trauma to the head. Epidural hematomas present on CT scan as a lens-shaped, bi-convex hyperdense collection abutting the skull often compressing adjacent brain and are bound by dural sutures. Epidural hematoma is classically associated with trauma to the middle meningeal artery. Subdural hematomas appear as a crescent-shaped hyperdense collection in parallel to the curvature of the skull and cross the dural sutures."
          }
        ],
        "answer": 15,
        "explain": [
          "Subarachnoid hemorrhage (SAH) refers to bleeding into the subarachnoid space.",
          "Patients typically present with an acute, severe headache often described as the worst headache of their life, along with neck stiffness, photophobia, and possible stupor or coma in severe cases.",
          "CT scan of the head typically demonstrates hyperdense blood products in the cerebral sulci and basal cisterns, and angiography may demonstrate an intracranial aneurysm, which is the most common source of spontaneous, nontraumatic subarachnoid hemorrhage.",
          "As the blood products circulate within the subarachnoid space, complications include the development of communicating and/or obstructive hydrocephalus in the acute stage, along with the potential for rebleeding and vasospasm in the days following the initial bleed.",
          "It is a neurosurgical emergency that may be fatal if it progresses or is untreated."
        ],
        "takeaway": "Sudden severe headache, vomiting, stupor and neck stiffness with blood in the basal cisterns and sulci on noncontrast CT → subarachnoid hemorrhage.",
        "concept": "**Subarachnoid hemorrhage.** Usually a ruptured saccular aneurysm: thunderclap headache, meningism and reduced consciousness. Noncontrast CT shows hyperdense blood in the basal cisterns and sulci; later risks are rebleeding, vasospasm and hydrocephalus."
      },
      {
        "id": "cms-surg5-7",
        "topic": "Skin / Basal cell carcinoma",
        "stem": "A 67-year-old man comes to the physician because of a lesion on the left ear for 2 years. The lesion has gradually enlarged and ulcerated and occasionally bleeds with minor trauma. The patient worked in construction for 40 years. The lesion is shown.",
        "image": {
          "src": "/cms/surg5/q7.webp",
          "alt": "Ulcerated, crusted lesion with raised pink edges on the helix of the left ear"
        },
        "ask": "Which of the following is the most likely diagnosis?",
        "options": [
          {
            "t": "Actinic keratosis",
            "why": "Actinic keratosis (Choice A) is a premalignant lesion that may progress to squamous cell carcinoma. They present as chronic rough, scaly patches of skin in areas of prolonged sun exposure (e.g., face, ears, hands)."
          },
          {
            "t": "Basal cell carcinoma",
            "why": "Basal cell carcinoma is the most common skin neoplasm. It typically presents as a slow-growing, pink, waxy skin lesion with telangiectasias, central ulceration, or rolled borders that occurs in sun-exposed areas of the body, especially the face. It can also appear as a nonhealing ulcer. It can be locally invasive but is unlikely to metastasize. Treatment requires excisional biopsy with negative margins, and if locally infiltrative or involving sensitive facial structures, may require Mohs surgery for appropriate resection."
          },
          {
            "t": "Keratoacanthoma",
            "why": "Keratoacanthoma (Choice C) refers to a low-grade tumor that arises from pilosebaceous units and is thought to be related to or a variant of squamous cell carcinoma. They typically regress spontaneously, though they have the ability to invade and metastasize in rare cases. They appear as a papule with a central keratin plug, and generally expand rapidly over weeks."
          },
          {
            "t": "Melanoma",
            "why": "Melanoma (Choice D) is likely to be present when a skin lesion demonstrates asymmetry, irregular-appearing borders, variable coloration, a diameter greater than 6 mm, and rapid evolution in characteristics. Malignant melanoma has the ability to rapidly invade and metastasize, which carries a poor prognosis when diagnosed late."
          },
          {
            "t": "Traumatic ulcer",
            "why": "Traumatic ulcer (Choice E) presents as a chronic, nonhealing wound in the setting of an injury. They are more common in persons with diabetes mellitus, peripheral vascular disease, and connective tissue disease."
          }
        ],
        "answer": 1,
        "explain": [
          "Basal cell carcinoma is the most common skin neoplasm.",
          "It typically presents as a slow-growing, pink, waxy skin lesion with telangiectasias, central ulceration, or rolled borders that occurs in sun-exposed areas of the body, especially the face.",
          "It can also appear as a nonhealing ulcer.",
          "It can be locally invasive but is unlikely to metastasize.",
          "Treatment requires excisional biopsy with negative margins, and if locally infiltrative or involving sensitive facial structures, may require Mohs surgery for appropriate resection."
        ],
        "takeaway": "Slowly enlarging ulcerated lesion that bleeds easily on a sun-exposed ear of an outdoor worker → basal cell carcinoma.",
        "concept": "**Basal cell carcinoma.** The commonest skin cancer: a pearly or waxy papule with rolled borders and telangiectasias that ulcerates centrally, on sun-exposed skin. It invades locally but rarely spreads; excise with clear margins (Mohs on the face and ear)."
      },
      {
        "id": "cms-surg5-8",
        "topic": "Vascular surgery / Acute mesenteric ischemia",
        "stem": "An 82-year-old woman is admitted to the hospital because she has refused to eat because of a 2-day history of severe abdominal pain. She has type 2 diabetes mellitus treated with insulin. Her temperature is 37°C (98.6°F), pulse is 102/min, and blood pressure is 110/85 mm Hg. Abdominal examination shows mild, diffuse tenderness to palpation. Serum studies show:",
        "labs": [
          [
            "Na⁺",
            "138 mEq/L",
            0
          ],
          [
            "K⁺",
            "4 mEq/L",
            0
          ],
          [
            "Cl⁻",
            "103 mEq/L",
            0
          ],
          [
            "HCO₃⁻",
            "20 mEq/L",
            0
          ],
          [
            "Glucose",
            "202 mg/dL",
            0
          ]
        ],
        "stem2": "A CT scan of the abdomen shows thickening of the wall of the small bowel.",
        "ask": "Which of the following is the most appropriate next step in management?",
        "options": [
          {
            "t": "Infusion of heparin",
            "why": "Infusion of heparin (Choice A) is appropriate in cases of splenic, portal, hepatic, or mesenteric vein thrombosis, which would cause upstream vascular congestion. Initiation of heparin therapy is appropriate for the management of mesenteric ischemia once a diagnosis has been established."
          },
          {
            "t": "Intravenous administration of dopamine",
            "why": "Intravenous administration of dopamine (Choice B) is used in cases of cardiogenic shock or refractory hypotension. It may theoretically prevent splanchnic vasoconstriction because of D1 and D2 receptor agonism; however, this has not been demonstrated in clinical practice."
          },
          {
            "t": "Colonoscopy",
            "why": "Colonoscopy (Choice C) is useful in the diagnosis and management of colorectal pathology such as malignancy, inflammatory bowel disease, arteriovenous malformation, and strictures. It does not have an immediate role in the diagnosis or management of acute mesenteric ischemia."
          },
          {
            "t": "Mesenteric angiography",
            "why": "Mesenteric ischemia can be acute or chronic. The acute form is often associated with thrombosis or embolism involving the superior or inferior mesenteric arteries, and it classically presents with severe abdominal pain out of proportion to examination, nausea, vomiting, hematochezia, and potentially signs of peritonitis. Laboratory evaluation often discloses leukocytosis and an increased lactate concentration. Imaging may demonstrate thickening of the bowel wall along with pneumatosis intestinalis and possible portal venous gas or pneumoperitoneum. Chronic mesenteric ischemia occurs because of atherosclerotic narrowing of the mesenteric arteries, which impairs intestinal blood flow during times of increased demand such as following a meal. Patients are typically food averse and may present with chronic weight loss. Diagnosis of mesenteric ischemia, both acute and chronic, requires mesenteric angiography, which will evaluate the patency of the mesenteric arteries and allow for therapeutic intervention with thrombectomy, embolectomy, angioplasty, or stenting."
          },
          {
            "t": "Esophagoduodenostomy",
            "why": "Esophagoduodenostomy (Choice E) creates an anastomosis between the esophagus and duodenum for reconstruction following gastrectomy. It does not have an immediate role in the diagnosis or management of mesenteric ischemia."
          }
        ],
        "answer": 3,
        "explain": [
          "Mesenteric ischemia can be acute or chronic.",
          "The acute form is often associated with thrombosis or embolism involving the superior or inferior mesenteric arteries, and it classically presents with severe abdominal pain out of proportion to examination, nausea, vomiting, hematochezia, and potentially signs of peritonitis.",
          "Laboratory evaluation often discloses leukocytosis and an increased lactate concentration.",
          "Imaging may demonstrate thickening of the bowel wall along with pneumatosis intestinalis and possible portal venous gas or pneumoperitoneum.",
          "Chronic mesenteric ischemia occurs because of atherosclerotic narrowing of the mesenteric arteries, which impairs intestinal blood flow during times of increased demand such as following a meal.",
          "Patients are typically food averse and may present with chronic weight loss.",
          "Diagnosis of mesenteric ischemia, both acute and chronic, requires mesenteric angiography, which will evaluate the patency of the mesenteric arteries and allow for therapeutic intervention with thrombectomy, embolectomy, angioplasty, or stenting."
        ],
        "takeaway": "Elderly diabetic with severe pain and only mild tenderness, low bicarbonate and small-bowel wall thickening → mesenteric angiography.",
        "concept": "**Acute mesenteric ischemia.** Pain out of proportion to examination in an older patient with vascular disease; labs may show acidosis and raised lactate, and CT shows bowel wall thickening. Angiography confirms the occlusion and allows thrombectomy, embolectomy or stenting."
      },
      {
        "id": "cms-surg5-9",
        "topic": "Urology / Perinephric abscess",
        "stem": "A 36-year-old woman with type 1 diabetes mellitus has fever and flank pain. Her temperature is 39°C (102.2°F). Gram stain of the urinary sediment shows many segmented neutrophils and gram-negative bacilli. Leukocyte count is 27,000/mm³ with 80% segmented neutrophils and 5% bands. Urine culture is positive for Escherichia coli. Ampicillin and gentamicin are administered intravenously. Ten days later, she continues to be febrile.",
        "ask": "Which of the following is the most likely cause?",
        "options": [
          {
            "t": "Development of antibiotic resistance",
            "why": "Development of antibiotic resistance (Choice A) cannot be excluded in the setting of pyelonephritis or perinephric abscess. However, it would typically present with recurrent symptoms following improvement as opportunistic bacteria gain the opportunity for reinfection. Persistent infection or an absence of improvement suggests suboptimal treatment because of failed antibiotic penetration of an abscess cavity."
          },
          {
            "t": "Drug reaction",
            "why": "Drug reaction (Choice B) may present with initial allergic or anaphylactic symptoms, which may include itching, rash, angioedema, shortness of breath, nausea, vomiting, diarrhea, or shock. Delayed drug reactions include syndromes such as acute interstitial nephritis, which presents with rash, fever, acute kidney injury, and sterile eosinophiluria."
          },
          {
            "t": "Natural course of E. coli pyelonephritis in a diabetic patient",
            "why": "Natural course of E. coli pyelonephritis in a diabetic patient (Choice C) is incorrect as the typical course of pyelonephritis in a person with diabetes mellitus that is controlled includes improvement generally within 2 to 3 days of antibiotic treatment. Even in cases of poorly controlled diabetes mellitus, antibiotics, fluids, and supportive care will generally eradicate the infection within 3 to 5 days unless complicating features (e.g., perinephric abscess) are present."
          },
          {
            "t": "Perinephric abscess",
            "why": "Perinephric abscess is a potential complication of pyelonephritis and may result from untreated, persistent, or treatment-refractory disease, often presenting with recurrent or persistent symptoms after antibiotic therapy. Pyelonephritis occurs because of the retrograde spread of a lower urinary tract infection. Urinary tract infections are more common in women because of the shorter urethra and favorable regional environment for bacterial growth and in persons with diabetes mellitus because of the presence of glucosuria. Upper urinary tract infections such as pyelonephritis and perinephric abscess more commonly present with systemic symptoms such as rigors, nausea, vomiting, myalgias, arthralgias, fatigue, high fevers, tachycardia, leukocytosis, flank pain, and costovertebral angle tenderness on physical examination. Urinalysis in pyelonephritis and perinephric abscess often shows greater than 10 WBC/hpf and may show WBC casts. Bacteria are generally seen on microscopy, with gram-negative rods (especially Escherichia coli) being the most common pathogen. Pyelonephritis complicated by perinephric abscess should be treated with broad-spectrum antibiotics and may require surgical or percutaneous drainage for source control."
          },
          {
            "t": "Splenic infarct",
            "why": "Splenic infarct (Choice E) presents with left upper quadrant abdominal pain and would not present with pyuria or positive urine cultures."
          }
        ],
        "answer": 3,
        "explain": [
          "Perinephric abscess is a potential complication of pyelonephritis and may result from untreated, persistent, or treatment-refractory disease, often presenting with recurrent or persistent symptoms after antibiotic therapy.",
          "Pyelonephritis occurs because of the retrograde spread of a lower urinary tract infection.",
          "Urinary tract infections are more common in women because of the shorter urethra and favorable regional environment for bacterial growth and in persons with diabetes mellitus because of the presence of glucosuria.",
          "Upper urinary tract infections such as pyelonephritis and perinephric abscess more commonly present with systemic symptoms such as rigors, nausea, vomiting, myalgias, arthralgias, fatigue, high fevers, tachycardia, leukocytosis, flank pain, and costovertebral angle tenderness on physical examination.",
          "Urinalysis in pyelonephritis and perinephric abscess often shows greater than 10 WBC/hpf and may show WBC casts.",
          "Bacteria are generally seen on microscopy, with gram-negative rods (especially Escherichia coli) being the most common pathogen.",
          "Pyelonephritis complicated by perinephric abscess should be treated with broad-spectrum antibiotics and may require surgical or percutaneous drainage for source control."
        ],
        "takeaway": "Pyelonephritis that is still febrile after 10 days of the right antibiotics → perinephric abscess.",
        "concept": "**Perinephric abscess.** Suspect it when pyelonephritis does not respond after several days of appropriate antibiotics, especially in diabetes. Image with CT or ultrasound and drain it percutaneously or surgically."
      },
      {
        "id": "cms-surg5-10",
        "topic": "Trauma / Blunt abdominal trauma",
        "stem": "A 42-year-old woman is brought to the emergency department 45 minutes after being involved in a motor vehicle collision. She was the restrained driver. On arrival, she has severe abdominal pain. Her temperature is 36.5°C (97.7°F), pulse is 92/min, respirations are 13/min, and blood pressure is 100/60 mm Hg. There is an abrasion over the right flank. The abdomen is nondistended with severe right upper quadrant tenderness. The remainder of the examination, including pelvic and rectal examination, shows no abnormalities. Her hemoglobin concentration is 10.5 g/dL. There is gross hematuria. A pelvic x-ray shows no abnormalities.",
        "ask": "Which of the following is the most appropriate next step in diagnosis?",
        "options": [
          {
            "t": "Measurement of serum creatinine concentration",
            "why": "Measurement of serum creatinine concentration (Choice A) has a role in the evaluation of renal function following BAT but would not have an immediate role in the evaluation of a traumatic renal injury until such an injury is identified on a CT scan."
          },
          {
            "t": "CT scan of the abdomen",
            "why": "Blunt abdominal trauma (BAT) in the setting of hemodynamic stability is best evaluated using a CT scan of the abdomen and pelvis. BAT is commonly associated with injury involving the liver, spleen, and kidneys, and can include hematomas, contusions, lacerations, and in severe cases, devascularization and uncontrolled hemorrhage. Hematuria is highly suggestive of renal or retroperitoneal bleeding or hematoma. In contrast to stable BAT, hemodynamically unstable BAT is evaluated first with focused assessment with sonography for trauma (FAST) followed by an exploratory laparotomy if positive, whereas stable BAT permits time for more thorough evaluation and the additional detail offered in a CT scan. Patients should also receive intravenous fluids, pain control, and supportive care as needed. There should be close monitoring of the patient's hemodynamics, as decompensation may occur rapidly if bleeding is present or continues unabated."
          },
          {
            "t": "Cystography",
            "why": "Cystography (Choice C) and cystoscopy (Choice E) have roles in the workup of hematuria when a bladder source is suspected. Retrograde urethrography (Choice D) permits evaluation of the urethra as a source of hematuria. However, in undifferentiated cases of BAT, a CT scan permits evaluation of the liver, spleen, kidneys, ureters, retroperitoneum, bladder, bony pelvis, and prostate, and should precede dedicated bladder or urethral imaging."
          },
          {
            "t": "Retrograde urethrography",
            "why": "Cystography (Choice C) and cystoscopy (Choice E) have roles in the workup of hematuria when a bladder source is suspected. Retrograde urethrography (Choice D) permits evaluation of the urethra as a source of hematuria. However, in undifferentiated cases of BAT, a CT scan permits evaluation of the liver, spleen, kidneys, ureters, retroperitoneum, bladder, bony pelvis, and prostate, and should precede dedicated bladder or urethral imaging."
          },
          {
            "t": "Cystoscopy",
            "why": "Cystography (Choice C) and cystoscopy (Choice E) have roles in the workup of hematuria when a bladder source is suspected. Retrograde urethrography (Choice D) permits evaluation of the urethra as a source of hematuria. However, in undifferentiated cases of BAT, a CT scan permits evaluation of the liver, spleen, kidneys, ureters, retroperitoneum, bladder, bony pelvis, and prostate, and should precede dedicated bladder or urethral imaging."
          },
          {
            "t": "Exploratory laparotomy",
            "why": "Exploratory laparotomy (Choice F) is the correct choice in the management of unstable BAT, as it permits the control of hemorrhage and the repair of identified injuries. In stable cases, imaging precedes surgical intervention."
          }
        ],
        "answer": 1,
        "explain": [
          "Blunt abdominal trauma (BAT) in the setting of hemodynamic stability is best evaluated using a CT scan of the abdomen and pelvis.",
          "BAT is commonly associated with injury involving the liver, spleen, and kidneys, and can include hematomas, contusions, lacerations, and in severe cases, devascularization and uncontrolled hemorrhage.",
          "Hematuria is highly suggestive of renal or retroperitoneal bleeding or hematoma.",
          "In contrast to stable BAT, hemodynamically unstable BAT is evaluated first with focused assessment with sonography for trauma (FAST) followed by an exploratory laparotomy if positive, whereas stable BAT permits time for more thorough evaluation and the additional detail offered in a CT scan.",
          "Patients should also receive intravenous fluids, pain control, and supportive care as needed.",
          "There should be close monitoring of the patient's hemodynamics, as decompensation may occur rapidly if bleeding is present or continues unabated."
        ],
        "takeaway": "Hemodynamically stable patient after blunt trauma with right upper quadrant tenderness and gross hematuria → CT scan of the abdomen.",
        "concept": "**Blunt abdominal trauma.** Stable patients get CT of the abdomen and pelvis, which grades liver, spleen and kidney injuries. Unstable patients get FAST and, if positive, go straight to laparotomy."
      },
      {
        "id": "cms-surg5-11",
        "topic": "Urology / Enteric hyperoxaluria",
        "stem": "A 27-year-old woman comes to the emergency department because of a 6-day history of right flank pain that radiates to her right groin. She is otherwise asymptomatic. She has a 6-year history of Crohn disease and has undergone three resections of the small bowel, mostly involving the distal ileum, as well as resection of the right colon. Current medications include mesalamine, folic acid, and a daily multivitamin. Her temperature is 37.7°C (99.9°F), pulse is 100/min, respirations are 16/min, and blood pressure is 110/70 mm Hg. Abdominal examination shows a well-healed surgical scar at the midline and mild tenderness of the right flank. A CT scan of the abdomen and pelvis shows a calculus in the middle of the right ureter.",
        "ask": "Which of the following is the most likely precipitating mechanism of this patient's current condition?",
        "options": [
          {
            "t": "Excessive intake of calcium and vitamin D",
            "why": "Excessive intake of calcium and vitamin D (Choice A) can promote the development of urinary tract calculi as calcium is frequently the precipitant counterion to oxalate in urine. The amount of calcium absorbed from the patient's use of a daily multivitamin would be unlikely to supply a sufficient concentration to cause hypercalcemia."
          },
          {
            "t": "Hyperparathyroidism",
            "why": "Hyperparathyroidism (Choice B), when primary, is associated with serum hypercalcemia and potential nephrolithiasis; however, it also typically presents with chronic bone pain, abdominal discomfort, and psychiatric disturbances. Hyperparathyroidism is less likely to explain the patient's nephrolithiasis without this additional history, especially given the more likely mechanism related to oxalate absorption in Crohn disease."
          },
          {
            "t": "Increased absorption of oxalate",
            "why": "Nephrolithiasis or ureterolithiasis describes the formation of calculi within the urinary collecting system, otherwise known as kidney or ureteral calculi. Calcium oxalate calculi are the most common type (making up generally 80% of all urinary tract calculi), though calcium phosphate, struvite, uric acid, and proteinaceous calculi (e.g., cystine) are also seen. Crohn disease is a common risk factor for oxalate calculi. It results in increased gastrointestinal absorption of oxalates, leading to an increased serum concentration and increased urinary excretion. When paired with a calcium counterion, oxalates precipitate in the urine and may lead to calculi formation. Symptoms of kidney or ureteral calculi include colicky flank pain radiating to the groin, gross hematuria, and difficulty voiding. Complications include obstructive hydronephrosis, post-renal azotemia, and superimposed infection such as pyelonephritis. Diagnosis is through noncontrast CT scan of the abdomen and pelvis. Treatment varies depending on the size, location, and complicating features. Small, uncomplicated calculi often pass without intervention, whereas large, obstructing, or infected calculi may require antibiotics, surgical removal, ureteral stenting, or percutaneous nephrostomy."
          },
          {
            "t": "Increased secretion of cystine",
            "why": "Increased secretion of cystine (Choice D) is a potential mechanism for nephrolithiasis and is generally hereditary. The mechanism relates to impaired cystine resorption in the proximal convoluted tubule, which results in cystinuria. Cystine is poorly soluble and precipitates easily into calculi. The condition generally presents in childhood and would be unlikely to manifest initially in an adult patient with known Crohn disease."
          },
          {
            "t": "Increased secretion of uric acid",
            "why": "Increased secretion of uric acid (Choice E) occurs most commonly in states of decreased urine volume and dry climates; increased pH also promotes uric acid precipitation. Urate calculi are associated with hyperuricemia (e.g., gout) and are also common in cases of increased cell turnover (e.g., tumor lysis syndrome)."
          }
        ],
        "answer": 2,
        "explain": [
          "Nephrolithiasis or ureterolithiasis describes the formation of calculi within the urinary collecting system, otherwise known as kidney or ureteral calculi.",
          "Calcium oxalate calculi are the most common type (making up generally 80% of all urinary tract calculi), though calcium phosphate, struvite, uric acid, and proteinaceous calculi (e.g., cystine) are also seen.",
          "Crohn disease is a common risk factor for oxalate calculi.",
          "It results in increased gastrointestinal absorption of oxalates, leading to an increased serum concentration and increased urinary excretion.",
          "When paired with a calcium counterion, oxalates precipitate in the urine and may lead to calculi formation.",
          "Symptoms of kidney or ureteral calculi include colicky flank pain radiating to the groin, gross hematuria, and difficulty voiding.",
          "Complications include obstructive hydronephrosis, post-renal azotemia, and superimposed infection such as pyelonephritis.",
          "Diagnosis is through noncontrast CT scan of the abdomen and pelvis.",
          "Treatment varies depending on the size, location, and complicating features.",
          "Small, uncomplicated calculi often pass without intervention, whereas large, obstructing, or infected calculi may require antibiotics, surgical removal, ureteral stenting, or percutaneous nephrostomy."
        ],
        "takeaway": "Ureteral stone after extensive ileal resection for Crohn disease → increased absorption of oxalate.",
        "concept": "**Enteric hyperoxaluria.** Ileal disease or resection leaves fat unabsorbed; the fat binds calcium in the gut, so free oxalate is absorbed in the colon and excreted in urine, forming calcium oxalate stones."
      },
      {
        "id": "cms-surg5-12",
        "topic": "Postoperative care / Cardiogenic shock",
        "stem": "A hospitalized 67-year-old man has chest pain 3 days after undergoing a left colectomy for adenocarcinoma of the sigmoid colon. He is diaphoretic. His temperature is 37.5°C (99.5°F), pulse is 110/min and regular, respirations are 16/min, and blood pressure is 95/75 mm Hg. The skin is cool. Crackles are heard halfway up the lung bases. Cardiac examination shows no murmurs or gallops. An ECG shows ST-segment elevation in leads II, III, and aVF.",
        "ask": "Which of the following is the most likely finding on pulmonary artery catheterization?",
        "options": [
          {
            "t": "Cardiac output decreased, wedge pressure decreased, SVR normal",
            "why": "Choices A and C reflect physiology that would likely require multiple contributing insults. For example, these sets of values may be seen in cases of calcium channel blocker overdose, which would decrease cardiac inotropy and chronotropy while impeding reflex peripheral vasoconstriction."
          },
          {
            "t": "Cardiac output decreased, wedge pressure increased, SVR increased",
            "why": "Myocardial infarction classically presents with chest pain radiating to the arm or jaw and shortness of breath, often with diaphoresis on examination. Vital signs may show hypertension or hypotension depending on cardiac function. If left heart failure ensues, signs and symptoms of pulmonary edema such as shortness of breath, cough, tachypnea, hypoxia, and crackles may be present. If right heart failure occurs, peripheral edema, hepatic congestion, ascites, jugular venous distention, and hypotension may be present. ST-segment elevations in leads 11, III, and aVF suggest an inferior wall myocardial infarction, which classically occurs from occlusion of the right coronary artery. Cardiogenic shock is a potential complication. In cardiogenic shock, there is severe dysfunction of the cardiac myocytes, resulting in markedly decreased contractility. Pulmonary artery catheterization typically demonstrates decreased cardiac output and increased pulmonary capillary wedge pressure because of the underlying systolic cardiac dysfunction. Systemic vascular resistance is commonly increased as a physiologic attempt to maintain mean arterial pressure in the setting of reduced cardiac output and peripheral perfusion."
          },
          {
            "t": "Cardiac output decreased, wedge pressure normal, SVR normal",
            "why": "Choices A and C reflect physiology that would likely require multiple contributing insults. For example, these sets of values may be seen in cases of calcium channel blocker overdose, which would decrease cardiac inotropy and chronotropy while impeding reflex peripheral vasoconstriction."
          },
          {
            "t": "Cardiac output increased, wedge pressure increased, SVR increased",
            "why": "Choice D, increased cardiac output, pulmonary capillary wedge pressure, and systemic vascular resistance, may be seen in cases of sympathomimetic overdose or with the use of vasopressor medications such as norepinephrine."
          },
          {
            "t": "Cardiac output increased, wedge pressure normal, SVR decreased",
            "why": "Choice E, increased cardiac output, normal pulmonary capillary wedge pressure, and decreased systemic vascular resistance, may be seen in cases of sepsis or in high-output heart failure as seen in arteriovenous fistula."
          },
          {
            "t": "Cardiac output increased, wedge pressure normal, SVR normal",
            "why": "Choice F, increased cardiac output, normal pulmonary capillary wedge pressure, and normal systemic vascular resistance, may be seen in cases of hyperthyroidism or early exercise."
          },
          {
            "t": "Cardiac output normal, wedge pressure increased, SVR normal",
            "why": "Choice G, normal cardiac output, increased pulmonary capillary wedge pressure, and normal systemic vascular resistance, may be seen in pulmonary venous outflow obstruction, which is a potential complication of catheter ablation for atrial fibrillation."
          },
          {
            "t": "Cardiac output normal, wedge pressure normal, SVR normal",
            "why": "Normal values (Choice H) reflect typical physiology without an associated insult and would not be expected in a case of cardiogenic shock from myocardial infarction."
          }
        ],
        "answer": 1,
        "explain": [
          "Myocardial infarction classically presents with chest pain radiating to the arm or jaw and shortness of breath, often with diaphoresis on examination.",
          "Vital signs may show hypertension or hypotension depending on cardiac function.",
          "If left heart failure ensues, signs and symptoms of pulmonary edema such as shortness of breath, cough, tachypnea, hypoxia, and crackles may be present.",
          "If right heart failure occurs, peripheral edema, hepatic congestion, ascites, jugular venous distention, and hypotension may be present.",
          "ST-segment elevations in leads 11, III, and aVF suggest an inferior wall myocardial infarction, which classically occurs from occlusion of the right coronary artery.",
          "Cardiogenic shock is a potential complication.",
          "In cardiogenic shock, there is severe dysfunction of the cardiac myocytes, resulting in markedly decreased contractility.",
          "Pulmonary artery catheterization typically demonstrates decreased cardiac output and increased pulmonary capillary wedge pressure because of the underlying systolic cardiac dysfunction.",
          "Systemic vascular resistance is commonly increased as a physiologic attempt to maintain mean arterial pressure in the setting of reduced cardiac output and peripheral perfusion."
        ],
        "takeaway": "Inferior STEMI with hypotension, cool skin and pulmonary crackles → cardiogenic shock: low cardiac output, high wedge pressure, high SVR.",
        "concept": "**Shock on a pulmonary artery catheter.** Cardiogenic: CO down, wedge up, SVR up. Hypovolemic: CO down, wedge down, SVR up. Distributive (septic): CO up, wedge down or normal, SVR down. (SVR = systemic vascular resistance.)"
      },
      {
        "id": "cms-surg5-13",
        "topic": "Pediatric orthopedics / Septic arthritis of the hip",
        "stem": "A previously healthy 6-year-old girl is admitted to the hospital because of a 2-day history of fever and progressive left hip pain. She has refused to bear weight on her left leg since awakening 4 hours ago. There is no history of trauma. She is now lying on the stretcher with her left leg abducted and externally rotated. Her temperature is 39.1°C (102.4°F), pulse is 130/min, respirations are 24/min, and blood pressure is 100/60 mm Hg. On examination, she resists any motion of the left lower extremity. There is warmth over the left hip but no erythema or swelling. Her erythrocyte sedimentation rate is 70 mm/h. Arthrocentesis of the left hip yields cloudy fluid; joint fluid analysis shows an erythrocyte count of 10,000/mm³ and leukocyte count of 196,000/mm³. Results of culture of the synovial fluid are pending. X-rays of the pelvis and left lower extremity show no abnormalities.",
        "ask": "In addition to intravenous antibiotic therapy, which of the following is the most appropriate next step in management?",
        "options": [
          {
            "t": "Aspirin therapy",
            "why": "Aspirin therapy (Choice A) is appropriate for cases of musculoskeletal pain or inflammatory arthritis but is generally never appropriate for use in a child outside of mucocutaneous lymph node syndrome (Kawasaki disease) because of the risk for Reye syndrome. It does not have a defined role in the management of septic arthritis."
          },
          {
            "t": "Colchicine therapy",
            "why": "Colchicine therapy (Choice B) is appropriate for inflammatory arthritis and is classically used in the treatment of gout. It inhibits microtubule formation which prevents white blood cell translocation into the joint, limiting inflammation and resultant arthropathy."
          },
          {
            "t": "Prednisone therapy",
            "why": "Prednisone therapy (Choice C) is used primarily for inflammatory arthritis and has a role in the management of rheumatoid arthritis, systemic lupus erythematosus-associated arthritis, and seronegative spondyloarthropathies."
          },
          {
            "t": "Daily needle aspiration of the hip until her symptoms resolve",
            "why": "Daily needle aspiration of the hip until her symptoms resolve (Choice D) would not appropriately resolve the infection. Emergent surgical incision and drainage followed by antibiotics are required to prevent joint complications and potential sepsis."
          },
          {
            "t": "Surgical incision and drainage",
            "why": "Septic arthritis is most commonly caused by Staphylococcus aureus and presents with pain, inability to bear weight, reduced range of motion, fever, chills, nausea, myalgias, arthralgias, and fatigue. Vital signs may disclose a fever, tachycardia, or hypotension if it is complicated by bacteremia or sepsis. Physical examination typically discloses tenderness to palpation of the affected joint, a limited range of motion, pain with range of motion, joint effusion, and overlying cutaneous erythema. Routes of infection include direct inoculation, spread from an adjacent infection such as osteomyelitis, or hematogenous seeding. Diagnosis is through physical examination plus arthrocentesis, which classically discloses a neutrophilic-predominant exudate with a leukocyte count greater than 50,000/mm³. Organisms are often seen on Gram stain and are detected by culture. Treatment includes intravenous antibiotics plus emergent surgical incision and drainage to prevent complications including articular erosion, fibrous ankylosis, loss of the ability to ambulate, and the potential for sepsis and even death if severe."
          }
        ],
        "answer": 4,
        "explain": [
          "Septic arthritis is most commonly caused by Staphylococcus aureus and presents with pain, inability to bear weight, reduced range of motion, fever, chills, nausea, myalgias, arthralgias, and fatigue.",
          "Vital signs may disclose a fever, tachycardia, or hypotension if it is complicated by bacteremia or sepsis.",
          "Physical examination typically discloses tenderness to palpation of the affected joint, a limited range of motion, pain with range of motion, joint effusion, and overlying cutaneous erythema.",
          "Routes of infection include direct inoculation, spread from an adjacent infection such as osteomyelitis, or hematogenous seeding.",
          "Diagnosis is through physical examination plus arthrocentesis, which classically discloses a neutrophilic-predominant exudate with a leukocyte count greater than 50,000/mm³.",
          "Organisms are often seen on Gram stain and are detected by culture.",
          "Treatment includes intravenous antibiotics plus emergent surgical incision and drainage to prevent complications including articular erosion, fibrous ankylosis, loss of the ability to ambulate, and the potential for sepsis and even death if severe."
        ],
        "takeaway": "Febrile child who will not bear weight, holds the hip flexed, abducted and externally rotated, with joint fluid WBC 196,000/mm³ → surgical incision and drainage plus IV antibiotics.",
        "concept": "**Septic arthritis of the hip.** A surgical emergency in children: raised pressure in the joint threatens the femoral head blood supply and cartilage. Aspirate to diagnose, then wash out the joint surgically and give IV antibiotics."
      },
      {
        "id": "cms-surg5-14",
        "topic": "Urology / Leydig cell tumor",
        "stem": "A 37-year-old man comes to the physician because of bilateral breast enlargement for 6 months. He takes no medications and does not drink alcohol. Examination shows tender gynecomastia bilaterally and a small nodule on the left testicle. Liver function tests and serum β-hCG concentration are within the reference range.",
        "ask": "Which of the following is the most likely diagnosis?",
        "options": [
          {
            "t": "Chancroid",
            "why": "Chancroid (Choice A) presents with an exudative painful genital ulcer with inguinal lymphadenopathy and is caused by infection from Haemophi/us ducreyi. It does not cause testicular nodules or gynecomastia."
          },
          {
            "t": "Congenital adrenal hyperplasia",
            "why": "Congenital adrenal hyperplasia (CAH) (Choice B) defines a variable state of disease related to adrenal hypofunction that results in decreased concentrations of cortisol with variable effects on mineralocorticoids and androgens. The presentation varies depending on the age of onset, severity, and gender of the patient. In rare, mild cases, infertility may be the only presenting symptom when declared in adolescence or young adulthood. Most cases of CAH are diagnosed in childhood. Testicular nodules are not a presenting feature."
          },
          {
            "t": "Epididymitis",
            "why": "Epididymitis (Choice C) is a common cause of painful scrotal swelling and refers to acute infection and inflammation of the epididymis. In younger males, this is commonly secondary to sexually transmitted infections such as Chlamydia trachomatis or Neisseria gonorrhoeae. In older males, Escherichia coli is more common."
          },
          {
            "t": "Herpes simplex",
            "why": "Herpes simplex (Choice D) presents with painful genital lesions that begin as areas of erythema, erupt as clear, fluid-filled, confluent vesicles, and subsequently evolve to crusted ulcerations which heal without leaving a scar."
          },
          {
            "t": "Hydrocele",
            "why": "Hydroceles (Choice E) occur because of the presence of a patent tunica vaginalis. They are fluid-filled sacs within the scrotum, are nontender, non-nodular, and transilluminate on examination. Gynecomastia is not a feature of the condition."
          },
          {
            "t": "Leydig cell tumor",
            "why": "Leydig cell tumors arise from the interstitial cells of the testicle, specifically the Leydig cell, which physiologically produces sex hormones in response to stimulus from luteinizing hormone. Generally, Leydig cells secrete androgens in men; however, they can also secrete estrogens, especially in states of dysregulation (e.g., malignancy). In young boys, such upregulation of androgens presents with precocious puberty, while in women it presents with masculinization (e.g., amenorrhea, hirsutism, temporal balding, acne, deepening of the voice, clitoromegaly). Gynecomastia and a testicular nodule in a postpubertal, otherwise healthy male is suggestive of a functional estrogen-secreting Leydig cell tumor. Diagnosis requires testicular ultrasonography, followed by orchiectomy and histologic evaluation."
          },
          {
            "t": "Penile cancer",
            "why": "Penile cancer (Choice G) is rare, but when present is often squamous cell carcinoma. Risk factors include a lack of circumcision and infection with human papillomavirus. Precursor lesions to cancer of the penis are Bowen disease, which presents as leukoplakia of the penile shaft, or erythroplasia of Queyrat, which presents as erythroplakia of the glans."
          },
          {
            "t": "Pituitary adenoma",
            "why": "Pituitary adenoma (Choice H) is associated with gynecomastia and galactorrhea when prolactin is functionally produced by the tumor; however, a prolactinoma would not present with a testicular nodule. Typical signs of a pituitary tumor include features related to its mass effect in the sella turcica with loss of other pituitary hormones, or damage to the optic chiasm resulting in bitemporal hemianopsia on examination."
          },
          {
            "t": "Primary gonadal failure",
            "why": "Primary gonadal failure (Choice I) presents in men with the failure to develop secondary sexual characteristics during puberty, including decreased body hair, low muscle mass, erectile dysfunction, infertility, gynecomastia, and small testes."
          },
          {
            "t": "Syphilis",
            "why": "Syphilis (Choice J) demonstrates multiple stages with varying symptoms, including primary with a painless chancre, secondary with fever, lymphadenopathy, and condylomata lata, and tertiary with tabes dorsalis, aortitis, and gummas. The painless chancre of primary syphilis can present as a painless ulcerative genital lesion and would not classically present with a testicular nodule or gynecomastia."
          }
        ],
        "answer": 5,
        "explain": [
          "Leydig cell tumors arise from the interstitial cells of the testicle, specifically the Leydig cell, which physiologically produces sex hormones in response to stimulus from luteinizing hormone.",
          "Generally, Leydig cells secrete androgens in men; however, they can also secrete estrogens, especially in states of dysregulation (e.g., malignancy).",
          "In young boys, such upregulation of androgens presents with precocious puberty, while in women it presents with masculinization (e.g., amenorrhea, hirsutism, temporal balding, acne, deepening of the voice, clitoromegaly).",
          "Gynecomastia and a testicular nodule in a postpubertal, otherwise healthy male is suggestive of a functional estrogen-secreting Leydig cell tumor.",
          "Diagnosis requires testicular ultrasonography, followed by orchiectomy and histologic evaluation."
        ],
        "takeaway": "Young man with bilateral tender gynecomastia, a testicular nodule and normal β-hCG and liver tests → Leydig cell tumor.",
        "concept": "**Leydig cell tumor.** A sex-cord stromal testicular tumor that can make estrogen (gynecomastia, low libido) or androgens (precocious puberty in boys). Normal β-hCG argues against a germ cell tumor; diagnose with testicular ultrasound and treat by orchiectomy."
      },
      {
        "id": "cms-surg5-15",
        "topic": "Postoperative care / Alveolar hypoventilation",
        "stem": "Thirty minutes after undergoing a radical gastrectomy for gastric carcinoma, a 67-year-old woman has an oxygen saturation of 84%. She was extubated in the operating room and is currently receiving 6 L/min of oxygen via nasal cannula and intravenous morphine for pain. She has smoked two packs of cigarettes daily for 50 years and has mild chronic obstructive pulmonary disease. Her temperature is 38°C (100.4°F), pulse is 105/min and regular, respirations are 11/min, and blood pressure is 140/80 mm Hg. There is no jugular venous distention. Breath sounds are decreased at the bases. Cardiac examination shows no murmurs or gallops. A portable x-ray of the chest shows moderate elevation of both diaphragms; no other abnormalities are noted. Arterial blood gas analysis shows:",
        "labs": [
          [
            "Arterial blood gas analysis",
            "",
            0
          ],
          [
            "pH",
            "7.26",
            1
          ],
          [
            "Pco₂",
            "73 mm Hg",
            1
          ],
          [
            "Po₂",
            "56 mm Hg",
            1
          ],
          [
            "HCO₃⁻",
            "29 mEq/L",
            1
          ]
        ],
        "ask": "Which of the following is the most likely mechanism of this patient's respiratory insufficiency?",
        "options": [
          {
            "t": "Alveolar hypoventilation",
            "why": "Following thoracic or abdominal surgery, breathing often creates discomfort for patients by exacerbating postoperative pain. As a result, patients often splint their breathing, resulting in bradypnea and low tidal volume, which will decrease alveolar minute ventilation leading to the development of hypoxemia and acute respiratory acidosis. Underlying respiratory impairment (e.g., history of smoking, chronic obstructive pulmonary disease) may further exacerbate hypoventilation. Vital signs may disclose bradypnea and low arterial oxygen saturation. Physical examination will demonstrate diminished respiratory effort, often with reduced breath sounds at the lung bases because of atelectasis and inadequate diaphragmatic excursion. Arterial blood gas analysis may disclose an acidic pH with increases in both Pco₂ and HCO₃⁻, along with low arterial oxygen tension. Hypoxemia will improve with the administration of supplemental oxygen, whereas hypercapnia will persist until the resolution of ventilatory insufficiency. Pain control, incentive spirometry, and respiratory therapy with lung expansion maneuvers are key initial steps in management."
          },
          {
            "t": "Decreased pulmonary blood flow",
            "why": "Decreased pulmonary blood flow (Choice B) may be noted in cases of pulmonary embolism, pulmonary hypertension, right-sided heart failure, or the presence of a right-to-left shunt."
          },
          {
            "t": "Increased alveolar-arterial oxygen gradient",
            "why": "Increased alveolar-arterial oxygen gradient (Choice C) occurs in cases of right-to-left shunt, ventilation-perfusion mismatch, diffusion abnormality, and dead space; the alveolar-arterial oxygen gradient is normal in cases of isolated alveolar hypoventilation."
          },
          {
            "t": "Increased metabolic demands",
            "why": "Increased metabolic demands (Choice D) generally result in increased minute ventilation. The respiratory system compensates for the increased production of carbon dioxide and organic acids through increased ventilation."
          },
          {
            "t": "Increased physiologic dead space",
            "why": "Increased physiologic dead space (Choice E) may occur in cases where the alveolar membrane no longer functions correctly or is not appropriately perfused (e.g., pulmonary embolism). This results in the presence of air within an alveolus for which gas exchange does not occur."
          }
        ],
        "answer": 0,
        "explain": [
          "Following thoracic or abdominal surgery, breathing often creates discomfort for patients by exacerbating postoperative pain.",
          "As a result, patients often splint their breathing, resulting in bradypnea and low tidal volume, which will decrease alveolar minute ventilation leading to the development of hypoxemia and acute respiratory acidosis.",
          "Underlying respiratory impairment (e.g., history of smoking, chronic obstructive pulmonary disease) may further exacerbate hypoventilation.",
          "Vital signs may disclose bradypnea and low arterial oxygen saturation.",
          "Physical examination will demonstrate diminished respiratory effort, often with reduced breath sounds at the lung bases because of atelectasis and inadequate diaphragmatic excursion.",
          "Arterial blood gas analysis may disclose an acidic pH with increases in both Pco₂ and HCO₃⁻, along with low arterial oxygen tension.",
          "Hypoxemia will improve with the administration of supplemental oxygen, whereas hypercapnia will persist until the resolution of ventilatory insufficiency.",
          "Pain control, incentive spirometry, and respiratory therapy with lung expansion maneuvers are key initial steps in management."
        ],
        "takeaway": "Slow breathing on morphine after upper abdominal surgery with high Pco₂ and acidemia → alveolar hypoventilation.",
        "concept": "**Postoperative hypoventilation.** Opioids and splinting from upper abdominal pain cut minute ventilation, so Pco₂ rises and Po₂ falls with a near-normal A–a gradient. Treat with pain control that spares breathing, lung expansion and, if needed, ventilatory support."
      },
      {
        "id": "cms-surg5-16",
        "topic": "Neurosurgery / Epidural hematoma with herniation",
        "stem": "A previously healthy 20-year-old man is brought to the emergency department by his friend 1 hour after being thrown from his bicycle and striking his head on a tree. He was not wearing a helmet. He lost consciousness at the scene for less than 1 minute and then was able to stand and walk with his bicycle back to his friend's car. He fell asleep in the back seat of the car and could not be aroused when they arrived home 30 minutes later. His temperature is 37.8°C (100°F), pulse is 45/min, respirations are 5/min, and blood pressure is 180/90 mm Hg. The left pupil is 6 mm and unreactive, and the right pupil is 4 mm and reactive. Examination shows intact oculocephalic and corneal reflexes. He withdraws the left upper and lower extremities to noxious stimuli but does not open his eyes or speak. The right upper extremity is flexed on the chest, and the right lower extremity is rigidly extended. CT scans of the head without contrast are shown.",
        "image": {
          "src": "/cms/surg5/q16.webp",
          "alt": "Two noncontrast axial CT images of the head with a lens-shaped bright collection against the left temporal skull and a right temporal fracture"
        },
        "ask": "Which of the following is the most appropriate next step in management?",
        "options": [
          {
            "t": "MRI of the brain with contrast",
            "why": "MRI of the brain with contrast (Choice A) is unnecessary in cases where an emergent diagnosis has been confirmed by a CT scan. MRI would offer no necessary additional information and would delay definitive emergent treatment."
          },
          {
            "t": "Intravenous corticosteroid therapy",
            "why": "Intravenous corticosteroid therapy (Choice B) is indicated in cases of severe central nervous system edema (e.g., malignancy). It does not have a role in the management of acute intracranial hemorrhage."
          },
          {
            "t": "Intravenous labetalol therapy",
            "why": "Intravenous labetalol therapy (Choice C) is contraindicated in cases of bradycardia. In the management of intracranial bleeding, maintenance of systolic blood pressure below 160 mm Hg helps prevent further accumulation of blood; however, noncardioactive medications should be chosen when bradycardia is present (e.g., nicardipine)."
          },
          {
            "t": "Tracheal intubation and ventilation",
            "why": "Tracheal intubation and ventilation is the most appropriate next step for a patient with a decreased Glasgow Coma Scale score, bradypnea, and signs of impending central nervous system herniation. Airway management should take place prior to surgical management. In acute trauma, airway and breathing must be managed before circulation and central nervous system lesions. A patient with a compromised airway and insufficient respiratory drive is at immediate risk for decompensation. In cases of head trauma, a period of unconsciousness followed by a brief lucid interval suggests the presence of an epidural hematoma. Epidural hematomas are associated with trauma to the middle meningeal artery and result in a collection of blood dissecting the dura away from the skull. The hematoma exerts mass effect on the adjacent brain parenchyma and intracranial pressure increases. If herniation is impending, the Cushing reflex (bradycardia, hypertension, and irregular respirations) may be seen along with signs of brain stem injury including long-tract paralysis and decorticate or decerebrate posturing. On imaging, a lenticular collection of hyperdense blood is seen between the skull and brain, bound by suture lines. Treatment includes securing the airway with intubation, controlling respirations with mechanical ventilation, and administering hypertonic saline and mannitol to decrease intracranial pressure followed by emergent neurosurgical decompression."
          },
          {
            "t": "Ventriculostomy",
            "why": "Ventriculostomy (Choice E) is a means of relieving increased intracranial pressure through the drainage of cerebrospinal fluid via catheter placement in the lateral ventricle. This is commonly used in the treatment of hydrocephalus; however, definitive management of an epidural hematoma includes craniotomy with hematoma evacuation."
          }
        ],
        "answer": 3,
        "explain": [
          "Tracheal intubation and ventilation is the most appropriate next step for a patient with a decreased Glasgow Coma Scale score, bradypnea, and signs of impending central nervous system herniation.",
          "Airway management should take place prior to surgical management.",
          "In acute trauma, airway and breathing must be managed before circulation and central nervous system lesions.",
          "A patient with a compromised airway and insufficient respiratory drive is at immediate risk for decompensation.",
          "In cases of head trauma, a period of unconsciousness followed by a brief lucid interval suggests the presence of an epidural hematoma.",
          "Epidural hematomas are associated with trauma to the middle meningeal artery and result in a collection of blood dissecting the dura away from the skull.",
          "The hematoma exerts mass effect on the adjacent brain parenchyma and intracranial pressure increases.",
          "If herniation is impending, the Cushing reflex (bradycardia, hypertension, and irregular respirations) may be seen along with signs of brain stem injury including long-tract paralysis and decorticate or decerebrate posturing.",
          "On imaging, a lenticular collection of hyperdense blood is seen between the skull and brain, bound by suture lines.",
          "Treatment includes securing the airway with intubation, controlling respirations with mechanical ventilation, and administering hypertonic saline and mannitol to decrease intracranial pressure followed by emergent neurosurgical decompression."
        ],
        "takeaway": "Head injury, lucid interval, then coma with a blown pupil, posturing and Cushing triad (bradycardia, hypertension, slow breathing) → intubate and ventilate first.",
        "concept": "**Epidural hematoma.** Middle meningeal artery bleeding forms a lens-shaped collection limited by sutures; the classic course is brief loss of consciousness, a lucid interval, then rapid decline. Secure the airway, treat raised ICP, then emergency craniotomy."
      },
      {
        "id": "cms-surg5-17",
        "topic": "Pediatric cardiac surgery / Cyanotic congenital heart disease",
        "stem": "A 2-day-old male newborn has a 6-hour history of shortness of breath and blue lips and extremities. He was born at term following an uncomplicated pregnancy and delivery. He appears cyanotic. His pulse is 164/min, respirations are 68/min, and blood pressure is 60/30 mm Hg. Oxygen saturation on room air is 75% and increases to 78% with administration of 100% oxygen by face mask. Diffuse crackles are heard in both lung fields. S2 is loud; no murmur is heard. The liver edge is palpated 4 cm below the right costal margin. A chest x-ray shows cardiomegaly and moderate pulmonary congestion.",
        "ask": "Which of the following is the most appropriate next step in management?",
        "options": [
          {
            "t": "Echocardiography",
            "why": "Congenital heart disease is often subdivided into cyanotic and noncyanotic types depending on the direction of blood shunting. Structural heart defects that result in flow of deoxygenated blood from the pulmonary to systemic circulations (a right-to-left shunt) classically present with cyanosis, respiratory distress, hypoxia, tachypnea, tachycardia, and hypotension generally within 1 to 7 days after birth. Common culprit lesions include truncus arteriosus, transposition of the great vessels, tricuspid atresia, tetralogy of Fallot, and total anomalous pulmonary venous return. These lesions require the concomitant presence of a left-to-right shunt (patent ductus arteriosus) to allow for a degree of blood oxygenation. Without a left-to-right shunt, a complete absence of oxygenation can occur because of the separated circulatory systems, which is incompatible with life. In cases of a suspected congenital cyanotic heart defect, intravenous prostaglandin should be started, which maintains a patent ductus arteriosus. Administration of indomethacin or similar nonsteroidal anti-inflammatory medications should be avoided, as these will result in closure of the ductus arteriosus. Echocardiography is required to determine the structural defects to confirm the right-to-left shunt and to assist in operative planning."
          },
          {
            "t": "CT scan of the chest",
            "why": "CT scan of the chest (Choice B) can provide structural but only limited functional information about the heart, whereas an echocardiography permits analysis of structural defects, pressure, velocity, and flow of blood which is important in understanding the hemodynamics associated with structural heart disease."
          },
          {
            "t": "Administration of indomethacin",
            "why": "Administration of indomethacin (Choice C) would result in closure of the ductus arteriosus and could worsen the degree of right-to-left shunting with resultant severe hypoxia."
          },
          {
            "t": "Administration of surfactant",
            "why": "Administration of surfactant (Choice D) may have an adjunct role in certain cases of neonatal respiratory distress syndrome because of the inadequate production of surfactant in the setting of premature birth; however, the pulmonary function in congenital heart disease is often not affected."
          },
          {
            "t": "Cardiac catheterization",
            "why": "Cardiac catheterization (Choice E) may be necessary to further assist in evaluation of the heart anatomy and intracardiac pressures, but it is not the best next step, as echocardiography is often sufficient and does not require an invasive procedure."
          }
        ],
        "answer": 0,
        "explain": [
          "Congenital heart disease is often subdivided into cyanotic and noncyanotic types depending on the direction of blood shunting.",
          "Structural heart defects that result in flow of deoxygenated blood from the pulmonary to systemic circulations (a right-to-left shunt) classically present with cyanosis, respiratory distress, hypoxia, tachypnea, tachycardia, and hypotension generally within 1 to 7 days after birth.",
          "Common culprit lesions include truncus arteriosus, transposition of the great vessels, tricuspid atresia, tetralogy of Fallot, and total anomalous pulmonary venous return.",
          "These lesions require the concomitant presence of a left-to-right shunt (patent ductus arteriosus) to allow for a degree of blood oxygenation.",
          "Without a left-to-right shunt, a complete absence of oxygenation can occur because of the separated circulatory systems, which is incompatible with life.",
          "In cases of a suspected congenital cyanotic heart defect, intravenous prostaglandin should be started, which maintains a patent ductus arteriosus.",
          "Administration of indomethacin or similar nonsteroidal anti-inflammatory medications should be avoided, as these will result in closure of the ductus arteriosus.",
          "Echocardiography is required to determine the structural defects to confirm the right-to-left shunt and to assist in operative planning."
        ],
        "takeaway": "Two-day-old with cyanosis that barely improves on 100% oxygen, cardiomegaly and pulmonary congestion → echocardiography.",
        "concept": "**Cyanotic newborn.** Failure of oxygen to raise saturation points to a cardiac right-to-left shunt. Start prostaglandin E1 to keep the ductus open, avoid indomethacin, and define the anatomy with echocardiography."
      },
      {
        "id": "cms-surg5-18",
        "topic": "Surgery in pregnancy / Acute cholecystitis",
        "stem": "A previously healthy 27-year-old primigravid woman at 28 weeks' gestation is admitted to the hospital 2 days after the onset of constant right upper abdominal pain. Her symptoms have worsened over the past 12 hours. During this period, she also has had decreased appetite, nausea and vomiting, and decreased fetal movement. She has had no contractions, vaginal bleeding, abnormal vaginal discharge, or change in bowel movements. Her temperature is 38°C (100.4°F), pulse is 95/min, and blood pressure is 138/70 mm Hg. The lungs are clear to auscultation. Heart sounds are normal. Examination shows a soft abdomen and tenderness in the right upper quadrant with voluntary guarding and no rebound. Bowel sounds are normal. Fundal height is 28 cm. Laboratory studies show:",
        "labs": [
          [
            "Hemoglobin",
            "12 g/dL",
            0
          ],
          [
            "Leukocyte count",
            "14,000/mm³",
            0
          ],
          [
            "Platelet count",
            "140,000/mm³",
            0
          ],
          [
            "Prothrombin time",
            "12 sec (INR=1.06)",
            0
          ],
          [
            "Serum",
            "",
            0
          ],
          [
            "Na⁺",
            "142 mEq/L",
            1
          ],
          [
            "K⁺",
            "4.5 mEq/L",
            1
          ],
          [
            "Cl⁻",
            "104 mEq/L",
            1
          ],
          [
            "Total bilirubin",
            "1.8 mg/dL",
            1
          ],
          [
            "Alkaline phosphatase",
            "268 U/L",
            1
          ],
          [
            "AST",
            "40 U/L",
            1
          ],
          [
            "ALT",
            "44 U/L",
            1
          ],
          [
            "Urine",
            "",
            0
          ],
          [
            "Glucose",
            "negative",
            1
          ],
          [
            "Protein",
            "trace",
            1
          ],
          [
            "Ketones",
            "2+",
            1
          ]
        ],
        "ask": "Which of the following is the most likely diagnosis?",
        "options": [
          {
            "t": "Abruptio placentae",
            "why": "Abruptio placentae (Choice A) presents with vaginal bleeding, severe uterine pain, and tetanic contractions, typically in the third trimester. It commonly results from lower abdominal trauma, smoking, or cocaine use."
          },
          {
            "t": "Acute appendicitis",
            "why": "Acute appendicitis (Choice B) presents with periumbilical pain that migrates to the right lower quadrant, fever, anorexia, nausea, vomiting, diarrhea, and leukocytosis."
          },
          {
            "t": "Acute cholecystitis",
            "why": "Acute cholecystitis occurs secondary to obstruction of the cystic duct from a lodged gallstone, which results in subsequent inflammation of the gallbladder wall. It classically presents with fever, abdominal pain, and tenderness to palpation in the right upper quadrant, often in a patient with a history of gallstones. It is occasionally preceded by symptoms of biliary colic. It is more commonly seen in women with obesity in their 40s to 50s, especially those having a history of multiparity. Risk factors include gallstones, biliary sludge, or conditions that slow or delay gastric emptying or reduce contractility of the gallbladder such as pregnancy or total parenteral nutrition. Diagnosis is through clinical history, physical examination, and ultrasonography, which may disclose pericholecystic fluid, a dilated gallbladder, gallbladder wall thickening and hyperemia, the presence of gallstones, and a sonographic Murphy sign (pain with compression directly over the gallbladder). Treatment involves surgical resection of the gallbladder (cholecystectomy)."
          },
          {
            "t": "Acute fatty liver of pregnancy",
            "why": "Acute fatty liver of pregnancy (Choice D) presents with insidious right upper quadrant pain and tenderness, nausea, vomiting, anorexia, and jaundice. In severe cases, liver function testing may disclose transaminitis, indirect hyperbilirubinemia, hypoalbuminemia, and coagulopathy."
          },
          {
            "t": "Fitz-Hugh–Curtis syndrome",
            "why": "Fitz-Hugh-Curtis syndrome (Choice E) describes perihepatic inflammation secondary to pelvic inflammatory disease, often because of Neisseria or Chlamydia species. It does not directly affect the gallbladder."
          },
          {
            "t": "Severe preeclampsia",
            "why": "Severe preeclampsia (Choice F) presents with multisystem organ failure and is marked by severe hypertension, headaches, retinopathy, proteinuria, end-stage kidney disease, and liver failure. It may also present with hemolysis and thrombocytopenia."
          }
        ],
        "answer": 2,
        "explain": [
          "Acute cholecystitis occurs secondary to obstruction of the cystic duct from a lodged gallstone, which results in subsequent inflammation of the gallbladder wall.",
          "It classically presents with fever, abdominal pain, and tenderness to palpation in the right upper quadrant, often in a patient with a history of gallstones.",
          "It is occasionally preceded by symptoms of biliary colic.",
          "It is more commonly seen in women with obesity in their 40s to 50s, especially those having a history of multiparity.",
          "Risk factors include gallstones, biliary sludge, or conditions that slow or delay gastric emptying or reduce contractility of the gallbladder such as pregnancy or total parenteral nutrition.",
          "Diagnosis is through clinical history, physical examination, and ultrasonography, which may disclose pericholecystic fluid, a dilated gallbladder, gallbladder wall thickening and hyperemia, the presence of gallstones, and a sonographic Murphy sign (pain with compression directly over the gallbladder).",
          "Treatment involves surgical resection of the gallbladder (cholecystectomy)."
        ],
        "takeaway": "Pregnant woman with fever, constant right upper quadrant pain and guarding, leukocytosis and normal blood pressure → acute cholecystitis.",
        "concept": "**Cholecystitis in pregnancy.** Pregnancy slows gallbladder emptying and raises the risk of stones. Fever, RUQ tenderness and leukocytosis with normal BP, platelets and transaminases fit cholecystitis rather than preeclampsia/HELLP or fatty liver; alkaline phosphatase is normally high in pregnancy."
      },
      {
        "id": "cms-surg5-19",
        "topic": "Hematology / Hereditary spherocytosis",
        "stem": "A previously healthy 23-year-old man comes to the physician because of a 3- month history of fatigue. He reports a decrease in exercise tolerance and in overall energy during this period. He has not had chest pain or shortness of breath. He takes no medications and has no known allergies. His father and paternal uncle underwent splenectomy in their 20s; the patient is unsure of the reason for these procedures. The patient does not smoke cigarettes or use illicit drugs. He consumes two mixed drinks of gin and tonic most weekends. He appears comfortable and is not in distress. He is 180 cm (5 ft 11 in) tall and weighs 82 kg (180 lb); BMI is 25 kg/m². His pulse is 90/min, and blood pressure is 116/70 mm Hg. The conjunctivae are pale. Cardiopulmonary examination shows no abnormalities. The spleen tip is palpated 3 cm below the left costal margin. A blood smear is shown.",
        "image": {
          "src": "/cms/surg5/q19.webp",
          "alt": "Peripheral blood smear with many small, round red cells lacking central pallor"
        },
        "ask": "Which of the following is the most appropriate next step in management?",
        "options": [
          {
            "t": "Avoidance of fava beans",
            "why": "Avoidance of fava beans (Choice A) is appropriate in patients with glucose 6-phosphate dehydrogenase deficiency, as red blood cell hemolysis can ensue in the setting of oxidative stressors."
          },
          {
            "t": "Genetic testing",
            "why": "Genetic testing (Choice B) is appropriate in assessing the patient's risk for transmitting HS to offspring, but identifying a specific mutation is neither required to confirm HS nor to guide therapy."
          },
          {
            "t": "Hydroxyurea therapy",
            "why": "Hydroxyurea therapy (Choice C) inhibits ribonucleotide reductase. It is used primarily in the treatment of sickle cell disease, as it increases the production of fetal hemoglobin, a substitute for dysfunctional hemoglobin."
          },
          {
            "t": "Iron supplementation",
            "why": "Iron supplementation (Choice D) is appropriate in the treatment of microcytic iron-deficiency anemia. HS is a defect in red blood cell structure, not in the metabolism of iron."
          },
          {
            "t": "Prednisone therapy",
            "why": "Prednisone therapy (Choice E) is used in many inflammatory, infectious, and neoplastic disease states. It does not have a recognized role in the management of HS."
          },
          {
            "t": "Vitamin B12 (cyanocobalamin) supplementation",
            "why": "Vitamin B12 (cyanocobalamin) supplementation (Choice F) is appropriate for use in macrocytic anemia with megaloblastosis arising from Vitamin B12 (cobalamin) deficiency (e.g., veganism, pernicious anemia, Crohn disease). It does not have a recognized role in the management of HS."
          },
          {
            "t": "Bone marrow biopsy",
            "why": "Bone marrow biopsy (Choice G) is indicated in cases of undifferentiated anemia following equivocal noninvasive evaluation, and in the investigation of hematologic malignancy or myelodysplastic syndrome. When a diagnosis is evident from the patient and family history, examination, and laboratory analysis, invasive procedures are not necessary."
          },
          {
            "t": "Splenectomy",
            "why": "Hereditary spherocytosis (HS) is a disorder of red blood cell membrane proteins that limits the ability of the cell to conform when passing through narrow capillary beds. This results in early removal of the red blood cells by the spleen and a resultant extravascular hemolysis, which causes a normocytic, hemolytic anemia. HS is the most common disorder of the red blood cell membrane. Positive family history is generally present. Patients typically present with fatigue, weakness, and pallor, with associated splenomegaly and jaundice on physical examination. Laboratory evaluation generally discloses anemia and an indirect hyperbilirubinemia along with an abnormal osmotic fragility test and eosin-5'-maleimide analysis on flow cytometry. Blood smear demonstrates rounded red blood cells without central pallor. Splenic congestion and sequestration are hallmarks of moderate to severe disease. Splenectomy is indicated to reduce the degree of premature red blood cell consumption (extravascular hemolysis) and the risk for sequestration crises."
          }
        ],
        "answer": 7,
        "explain": [
          "Hereditary spherocytosis (HS) is a disorder of red blood cell membrane proteins that limits the ability of the cell to conform when passing through narrow capillary beds.",
          "This results in early removal of the red blood cells by the spleen and a resultant extravascular hemolysis, which causes a normocytic, hemolytic anemia.",
          "HS is the most common disorder of the red blood cell membrane.",
          "Positive family history is generally present.",
          "Patients typically present with fatigue, weakness, and pallor, with associated splenomegaly and jaundice on physical examination.",
          "Laboratory evaluation generally discloses anemia and an indirect hyperbilirubinemia along with an abnormal osmotic fragility test and eosin-5'-maleimide analysis on flow cytometry.",
          "Blood smear demonstrates rounded red blood cells without central pallor.",
          "Splenic congestion and sequestration are hallmarks of moderate to severe disease.",
          "Splenectomy is indicated to reduce the degree of premature red blood cell consumption (extravascular hemolysis) and the risk for sequestration crises."
        ],
        "takeaway": "Young man with anemia, splenomegaly, spherocytes on smear and relatives who had splenectomy → splenectomy.",
        "concept": "**Hereditary spherocytosis.** Autosomal dominant membrane defect (spectrin, ankyrin); the spleen destroys the rigid spherocytes. Symptomatic anemia, splenomegaly or gallstones are treated by splenectomy, with vaccines given beforehand."
      },
      {
        "id": "cms-surg5-20",
        "topic": "Burns / Fluid resuscitation",
        "stem": "A 77-year-old man is brought to the emergency department after being rescued from a house fire. Firefighters found him unconscious in his bed; the bedroom was full of smoke. The firefighters and paramedics state that the patient probably fell asleep while smoking in bed. On arrival, he does not respond to verbal stimuli and has cough productive of carbonaceous sputum. His temperature is 37.8°C (100°F), pulse is 120/min, respirations are 30/min and labored, and blood pressure is 98/78 mm Hg. Pulse oximetry on 50% oxygen by face mask shows an oxygen saturation of 93%. Examination shows second degree burns over the face and upper extremities. There is marked facial edema, and the eyebrows are singed. On pulmonary examination, air movement is poor. Stridor and wheezes are heard over the lung bases bilaterally. The patient's carboxyhemoglobin concentration is 35%. Arterial blood gas analysis on 50% oxygen by face mask shows:",
        "labs": [
          [
            "Arterial blood gas analysis (50% oxygen)",
            "",
            0
          ],
          [
            "pH",
            "7.25",
            1
          ],
          [
            "Pco₂",
            "65 mm Hg",
            1
          ],
          [
            "Po₂",
            "45 mm Hg",
            1
          ]
        ],
        "ask": "After endotracheal intubation and administration of 100% oxygen, this patient should receive fluid resuscitation with which of the following during the next 12 hours?",
        "options": [
          {
            "t": "Colloid and isotonic crystalloid solution",
            "why": "Colloid and isotonic crystalloid solution (Choice A) is incorrect as colloids are generally not deficient in the setting of burns (e.g., albumin). The administration of isotonic crystalloids alone is the standard of care for resuscitative fluid administration as it provides the most direct intravascular benefit."
          },
          {
            "t": "Fresh frozen plasma",
            "why": "Fresh frozen plasma (Choice B) is appropriate for use as a resuscitation fluid in cases of severe blood loss as part of a balanced resuscitation treatment plan. It is also used in reversing anticoagulation when prothrombin complex concentrates are not available. It does not have a primary role in the fluid resuscitation of patients with burns."
          },
          {
            "t": "Hypertonic crystalloid solution only",
            "why": "Hypertonic crystalloid solution only (Choice C) is used in the management of acute hyponatremia with neurologic deficits and to reduce cerebral edema in cases of elevated intracranial pressure. It does not have a primary role in the fluid resuscitation of patients with burns."
          },
          {
            "t": "Isotonic crystalloid solution only",
            "why": "Partial-thickness (second-degree), full-thickness (third-degree), or fourth-degree burns (extension to muscle, bone, and/or joints) compromise the ability of the skin to maintain fluid balance. Exposure to a hot environment such as a fire can result in large insensible evaporative fluid losses to the external environment because of compromise of the epidermal barrier, while the cutaneous burns themselves result in third-spacing and intravascular losses to dermal edema. These losses are further exacerbated by tachypnea or airway burns resulting in additional insensible losses and pulmonary edema, respectively. Fluid resuscitation in second, third, and fourth-degree burns is achieved through administration of isotonic crystalloid solution, which is the standard of care. The amount is guided by the Parkland formula, which calculates the amount of fluid to administer over the first day based on the percentage of body surface area burned (second, third, and fourth-degree burns only) and the weight of the patient. Resuscitation should be additionally guided based on clinical parameters including hemodynamic stability, glomerular filtration rate, electrolyte disturbances, and urine output."
          },
          {
            "t": "Packed red blood cells",
            "why": "Packed red blood cells (Choice E) are used as a component of resuscitation in cases of hemorrhagic shock. Unless blood loss or severe anemia is also present, they are not used in the fluid resuscitation of patients with burns."
          }
        ],
        "answer": 3,
        "explain": [
          "Partial-thickness (second-degree), full-thickness (third-degree), or fourth-degree burns (extension to muscle, bone, and/or joints) compromise the ability of the skin to maintain fluid balance.",
          "Exposure to a hot environment such as a fire can result in large insensible evaporative fluid losses to the external environment because of compromise of the epidermal barrier, while the cutaneous burns themselves result in third-spacing and intravascular losses to dermal edema.",
          "These losses are further exacerbated by tachypnea or airway burns resulting in additional insensible losses and pulmonary edema, respectively.",
          "Fluid resuscitation in second, third, and fourth-degree burns is achieved through administration of isotonic crystalloid solution, which is the standard of care.",
          "The amount is guided by the Parkland formula, which calculates the amount of fluid to administer over the first day based on the percentage of body surface area burned (second, third, and fourth-degree burns only) and the weight of the patient.",
          "Resuscitation should be additionally guided based on clinical parameters including hemodynamic stability, glomerular filtration rate, electrolyte disturbances, and urine output."
        ],
        "takeaway": "Burn resuscitation in the first 24 hours → isotonic crystalloid only (lactated Ringer), volume guided by the Parkland formula and urine output.",
        "concept": "**Burn fluids.** Parkland: 4 mL × kg × %TBSA (second- and third-degree burns) of lactated Ringer in 24 hours, half in the first 8 hours. Titrate to urine output; colloid is not part of early resuscitation."
      },
      {
        "id": "cms-surg5-21",
        "topic": "Gynecologic oncology / Ovarian cancer",
        "stem": "A 67-year-old woman is brought to the emergency department because of a 2-day history of increasingly severe abdominal cramps. She also has had a bloating feeling for 6 months. She has not had any operative procedures. Examination shows a nontender, distended, tympanitic abdomen with tinkles and peristaltic rushes on auscultation. There are no masses. Rectal examination shows no abnormalities. An x-ray of the abdomen is shown. After hydration and nasogastric suction, an exploratory laparotomy is performed. Two liters of serous fluid are drained from the abdomen. Peritoneal and bowel surfaces are studded with nodules. The omentum is thickened and \"caked\" with nodules of tumor, and there is thickening of the underside of the diaphragm. Both ovaries are markedly enlarged and appear abnormal. A frozen section of one of the nodules confirms a malignancy and the presence of psammoma bodies.",
        "image": {
          "src": "/cms/surg5/q21.webp",
          "alt": "Abdominal x-ray with dilated, gas-filled small-bowel loops"
        },
        "ask": "Which of the following is the most likely diagnosis?",
        "options": [
          {
            "t": "Colon cancer",
            "why": "Colon cancer (Choice A) may present with symptoms of a bowel obstruction, especially if left-sided (descending colon). Classic symptoms of left-sided colon cancer include weight loss, tenesmus, constipation, narrow stools, and large bowel obstruction. Right-sided (ascending colon) lesions classically present with occult bleeding and iron deficiency anemia."
          },
          {
            "t": "Endometrial cancer",
            "why": "Endometrial cancer (Choice B) classically arises in older women who have been chronically exposed to uninterrupted estrogen stimulation (e.g., obesity, nulliparity, using tamoxifen, using exogenous hormones). Any unexplained vaginal bleeding in a postmenopausal woman should be investigated, as endometrial carcinoma may be present."
          },
          {
            "t": "Gastric cancer",
            "why": "Gastric cancer (Choice C) classically presents with weight loss, early satiety, and melena in a patient with a history of smoking, peptic ulcer disease, chronic gastritis, or frequent consumption of nitrate-containing foods. Gastric outlet obstruction is a potential complication, which presents as nausea, left upper quadrant and epigastric discomfort, and nonbilious emesis containing partially digested food."
          },
          {
            "t": "Metastatic breast cancer",
            "why": "Metastatic breast cancer (Choice D) most commonly spreads to the bone, lung, and brain, and would be less likely to present with omental and peritoneal metastases."
          },
          {
            "t": "Metastatic cervical cancer",
            "why": "Metastatic cervical cancer (Choice E) often invades locally into the bladder or rectum and does not classically present with omental or peritoneal metastasis. When distant spread occurs, the lung is a common site of metastatic disease."
          },
          {
            "t": "Ovarian cancer",
            "why": "Ovarian cancer classically presents late in the course and is often metastatic and invasive at the time of discovery. Presenting features are often nonspecific and may include weight loss, abdominal discomfort or distention, ascites, and gastrointestinal symptoms including early satiety, bloating, nausea, cramping, and bowel obstruction. Bowel obstruction can occur because of locally invasive disease or because of peritoneal carcinomatosis, which is often a common presenting diagnosis. Spread of the malignancy throughout the peritoneum results in bowel and omental implants, which on gross surgical examination is described as \"caking.\" The resultant mechanical distortion, tethering, and compression of bowel leads to obstruction in a similar mechanism to postoperative adhesions and strictures. Any incidental ovarian enlargement or cyst in a woman over age 50 years should be investigated for malignancy with imaging and potentially biopsy. Ovarian cancer is also potentially hereditary, with an increased frequency of cases seen in women with mutations in BRCA 1/2 and hereditary nonpolyposis colorectal cancer. Treatment includes surgical resection and debulking plus chemotherapy. Early diagnosis and treatment are key to maximize survival."
          },
          {
            "t": "Pancreatic cancer",
            "why": "Pancreatic cancer (Choice G) classically presents with painless jaundice, because of obstruction of the distal common bile duct. When symptomatic, patients may experience abdominal pain, weight loss, dark urine, pale stools, and symptoms of malabsorption such as vitamin deficiencies and steatorrhea."
          }
        ],
        "answer": 5,
        "explain": [
          "Ovarian cancer classically presents late in the course and is often metastatic and invasive at the time of discovery.",
          "Presenting features are often nonspecific and may include weight loss, abdominal discomfort or distention, ascites, and gastrointestinal symptoms including early satiety, bloating, nausea, cramping, and bowel obstruction.",
          "Bowel obstruction can occur because of locally invasive disease or because of peritoneal carcinomatosis, which is often a common presenting diagnosis.",
          "Spread of the malignancy throughout the peritoneum results in bowel and omental implants, which on gross surgical examination is described as \"caking.\" The resultant mechanical distortion, tethering, and compression of bowel leads to obstruction in a similar mechanism to postoperative adhesions and strictures.",
          "Any incidental ovarian enlargement or cyst in a woman over age 50 years should be investigated for malignancy with imaging and potentially biopsy.",
          "Ovarian cancer is also potentially hereditary, with an increased frequency of cases seen in women with mutations in BRCA 1/2 and hereditary nonpolyposis colorectal cancer.",
          "Treatment includes surgical resection and debulking plus chemotherapy.",
          "Early diagnosis and treatment are key to maximize survival."
        ],
        "takeaway": "Ascites, omental caking, peritoneal nodules, enlarged ovaries and psammoma bodies → ovarian (serous) cancer.",
        "concept": "**Epithelial ovarian cancer.** Often found late with bloating, ascites and bowel obstruction from peritoneal spread. Serous carcinoma shows psammoma bodies; treatment is cytoreductive surgery plus platinum chemotherapy."
      },
      {
        "id": "cms-surg5-22",
        "topic": "Pediatric cardiology / Acute rheumatic fever",
        "stem": "An 8-year-old girl has had migrating polyarthralgia and fever for 4 days. She appears ill. Examination shows an evanescent rash. Her left knee is red, swollen, and tender. The chest is clear to auscultation. A grade 4/6, holosystolic apical murmur is heard with radiation to the axilla. There is no organomegaly.",
        "ask": "Which of the following is the most likely cardiac abnormality?",
        "options": [
          {
            "t": "Aortic stenosis",
            "why": "Aortic stenosis (Choice A) presents with a crescendo-decrescendo systolic murmur that is heard best at the upper right sternal border and radiates to the carotid arteries. It classically occurs secondary to age-related fibrotic and calcific changes of the valve but can occur earlier in life in cases of bicuspid aortic valve or chronic rheumatic disease."
          },
          {
            "t": "Mitral regurgitation",
            "why": "Acute rheumatic fever (ARF) may present with migratory polyarthralgia, pancarditis (pericarditis, myocarditis, or endocarditis), subcutaneous nodules, erythema marginatum, Sydenham chorea, fever, increased erythrocyte sedimentation rate, and short PR interval following an infection from group A streptococci, most often pharyngitis. The mitral valve is the most commonly affected. Antibodies to M protein enhance host defenses against group A streptococci but can result in an autoimmune attack against self-antigens through molecular mimicry. This can result in valve inflammation and acute regurgitation. Chronic mitral regurgitation, prolapse, or stenosis can result as potential long-term sequelae."
          },
          {
            "t": "Tetralogy of Fallot",
            "why": "Tetralogy of Fallot (Choice C) consists of pulmonary infundibular stenosis, overriding aorta, ventricular septal defect, and right ventricular hypertrophy, resulting in a right-to-left shunt with cyanosis first noted in infancy. The murmur heard with Tetralogy of Fallot relates to the underlying ventricular septal defect, characterized by a holosystolic murmur heard best in the lower left sternal border, and to the pulmonic stenosis, characterized by a systolic crescendo-decrescendo murmur in the pulmonic listening area."
          },
          {
            "t": "Tricuspid regurgitation",
            "why": "Tricuspid regurgitation (Choice D) demonstrates a holosystolic murmur heard best in the lower left sternal border. The tricuspid valve is less commonly affected than the mitral or aortic valves in ARF."
          },
          {
            "t": "Ventricular septal defect",
            "why": "Ventricular septal defect (VSD) (Choice E) is characterized by a holosystolic murmur heard best in the lower left sternal border. VSD generally presents at birth and is not associated with ARF."
          }
        ],
        "answer": 1,
        "explain": [
          "Acute rheumatic fever (ARF) may present with migratory polyarthralgia, pancarditis (pericarditis, myocarditis, or endocarditis), subcutaneous nodules, erythema marginatum, Sydenham chorea, fever, increased erythrocyte sedimentation rate, and short PR interval following an infection from group A streptococci, most often pharyngitis.",
          "The mitral valve is the most commonly affected.",
          "Antibodies to M protein enhance host defenses against group A streptococci but can result in an autoimmune attack against self-antigens through molecular mimicry.",
          "This can result in valve inflammation and acute regurgitation.",
          "Chronic mitral regurgitation, prolapse, or stenosis can result as potential long-term sequelae."
        ],
        "takeaway": "Child with migratory polyarthritis, fever, rash and a holosystolic apical murmur radiating to the axilla → mitral regurgitation from rheumatic carditis.",
        "concept": "**Acute rheumatic fever.** Follows group A strep pharyngitis; major criteria are carditis, migratory polyarthritis, chorea, erythema marginatum and nodules. Acute carditis most often causes mitral regurgitation; years later mitral stenosis develops."
      },
      {
        "id": "cms-surg5-23",
        "topic": "Cardiothoracic / Aortic dissection",
        "stem": "A 24-year-old man comes to the emergency department 60 minutes after the sudden onset of tearing chest pain radiating to his back. He has no history of serious illness and takes no medications. He does not smoke. He is 190 cm (6 ft 3 in) tall and weighs 80 kg (176 lb); BMI is 22 kg/m². His temperature is 37.2°C (99°F), pulse is 120/min, respirations are 14/min, and blood pressure is 110/70 mm Hg in his right arm and 70/40 mm Hg in his left arm. Pulse oximetry on 2 L/min of oxygen via nasal cannula shows an oxygen saturation of 100%. Cardiopulmonary examination shows no abnormalities. The lungs are clear to auscultation. Heart sounds are normal. Pulses are difficult to palpate in the left upper extremity. Peripheral pulses are otherwise normal. A chest x-ray shows a widened upper mediastinum. An ECG shows sinus tachycardia with no acute changes.",
        "ask": "Which of the following is the most appropriate next step in management?",
        "options": [
          {
            "t": "Administration of heparin",
            "why": "Administration of heparin (Choice A) would be appropriate in the management of an acute coronary syndrome. Administering therapeutic anticoagulation in the setting of an aortic dissection increases the risk for severe thoracic hemorrhage and exsanguination if there is an associated aneurysm and/or damage to the tunica adventitia."
          },
          {
            "t": "Administration of labetalol",
            "why": "Labetalol is a first-line antihypertensive medication used to decrease blood pressure in the setting of presumed aortic dissection, which classically presents with severe, acute, tearing chest pain radiating to the back, differential blood pressures between extremities, and a widened mediastinum on a chest x-ray. To prevent further progression of the dissection flap, controlling the patient's heart rate and blood pressure is the first priority. An intravenous β-adrenergic blocking agent should be used with a goal of decreasing the heart rate to approximately 60/min and the blood pressure to less than 100 to 120 mm Hg systolic and 60 to 80 mm Hg diastolic. Decreasing the heart rate helps prevent the advancement of the dissection flap and resultant occlusion of branch vessels by limiting the pulse pressure differential. Labetalol is a nonspecific adrenoreceptor blocker that targets both α1- and β-adrenoreceptors, making it an ideal choice for the management of the patient's heart rate, cardiac contractility, and vascular resistance."
          },
          {
            "t": "Administration of nitroglycerin",
            "why": "Administration of nitroglycerin (Choice C) may be appropriate in cases of aortic dissection for blood pressure control if the goal is not met with adrenoreceptor blockade; however, it would follow administration of a β-adrenergic blocking agent to prevent reflex tachycardia and widening of pulse pressure."
          },
          {
            "t": "Fiberoptic intubation",
            "why": "Fiberoptic intubation (Choice D) may be appropriate for a patient with a compromised airway, but in cases without an impending threat to the airway would be superseded by management of the immediate life-threatening condition, the patient's aortic dissection."
          },
          {
            "t": "Pericardiocentesis",
            "why": "Pericardiocentesis (Choice E) is appropriate in cases of pericardial effusion and/or tamponade, which would present following symptoms of pericarditis, or with muffled heart sounds, jugular venous distention, and hypotension iftamponade from any cause is present. Pulsus paradoxus may be seen on examination."
          }
        ],
        "answer": 1,
        "explain": [
          "Labetalol is a first-line antihypertensive medication used to decrease blood pressure in the setting of presumed aortic dissection, which classically presents with severe, acute, tearing chest pain radiating to the back, differential blood pressures between extremities, and a widened mediastinum on a chest x-ray.",
          "To prevent further progression of the dissection flap, controlling the patient's heart rate and blood pressure is the first priority.",
          "An intravenous β-adrenergic blocking agent should be used with a goal of decreasing the heart rate to approximately 60/min and the blood pressure to less than 100 to 120 mm Hg systolic and 60 to 80 mm Hg diastolic.",
          "Decreasing the heart rate helps prevent the advancement of the dissection flap and resultant occlusion of branch vessels by limiting the pulse pressure differential.",
          "Labetalol is a nonspecific adrenoreceptor blocker that targets both α1- and β-adrenoreceptors, making it an ideal choice for the management of the patient's heart rate, cardiac contractility, and vascular resistance."
        ],
        "takeaway": "Tearing chest pain to the back, arm blood pressure difference and a wide mediastinum → IV labetalol to lower heart rate and blood pressure.",
        "concept": "**Aortic dissection.** First control the shear force: IV β-blocker (labetalol or esmolol) to heart rate about 60/min, then a vasodilator if needed. Avoid anticoagulants; confirm with CT angiography or TEE; type A goes to surgery."
      },
      {
        "id": "cms-surg5-24",
        "topic": "Vascular / Venous stasis ulcer",
        "stem": "A 62-year-old woman comes to the physician because of ulcers on her right ankle for 6 months. There is no history of recent trauma. She has a 5-year history of type 2 diabetes mellitus treated with insulin for the past 4 years and a 2-year history of chronic bilateral ankle swelling. Her temperature is 37.7°C (99.9°F), pulse is 82/min, and blood pressure is 140/88 mm Hg. Examination shows ulceration of the medial aspect of the right ankle. There is bilateral lower leg and pedal edema with patches of brown pigmentation. Peripheral pulses are present and normal.",
        "ask": "Which of the following is the most likely pathogenesis of this condition?",
        "options": [
          {
            "t": "Arterial insufficiency",
            "why": "Arterial insufficiency (Choice A) classically presents with claudication; thin, waxy, hairless skin; an absence of edema; and painful ulcers classically along the outer ankle, foot, or distal toes."
          },
          {
            "t": "Congestive heart failure",
            "why": "Congestive heart failure (Choice B) presents with shortness of breath, orthopnea, paroxysmal nocturnal dyspnea, peripheral edema, jugular venous distention, crackles on examination, and an S3 or S4 gallop. It may be an indirect cause of venous congestion through stasis and hypervolemia."
          },
          {
            "t": "Neurotrophic ulcer",
            "why": "Neurotrophic ulcer (Choice C) results from repetitive trauma or compression in areas of impaired sensation. Such ulcers are commonly seen overlying bony prominences (e.g., metatarsal heads) in cases of peripheral neuropathy from diabetes mellitus."
          },
          {
            "t": "Thromboangiitis obliterans",
            "why": "Thromboangiitis obliterans (Choice D) is also known as Buerger disease and is a small vessel vasculitis associated with smoking. It typically presents with claudication symptoms that may progress to ulceration, gangrene, and autoamputation of digits. Ulcerations tend to occur in the tips of the fingers and toes."
          },
          {
            "t": "Venous insufficiency",
            "why": "Venous insufficiency presents with dependent, pitting edema that improves with compression and elevation, along with paresthesia and hyperpigmentation of the skin (e.g., stasis dermatitis). In severe cases, chronic circulatory insufficiency can result in skin breakdown, leading to the development of open ulcers, classically along the medial aspect of the ankle. Venous insufficiency often results from deep venous thrombosis with resultant damage to the valves. When the thrombus resolves, the residual vessel may be dysfunctional from damage to the valve leaflets, valve annulus, or increased diameter of the native vessel. This prevents the vessel from functioning effectively and results in stagnant or retrograde venous flow secondary to gravity. Treatment includes wound care for the ulcer and measures to reverse the venous insufficiency such as optimizing venous return, diuresis, and improving circulatory function by optimizing cardiac, vascular, and kidney function."
          }
        ],
        "answer": 4,
        "explain": [
          "Venous insufficiency presents with dependent, pitting edema that improves with compression and elevation, along with paresthesia and hyperpigmentation of the skin (e.g., stasis dermatitis).",
          "In severe cases, chronic circulatory insufficiency can result in skin breakdown, leading to the development of open ulcers, classically along the medial aspect of the ankle.",
          "Venous insufficiency often results from deep venous thrombosis with resultant damage to the valves.",
          "When the thrombus resolves, the residual vessel may be dysfunctional from damage to the valve leaflets, valve annulus, or increased diameter of the native vessel.",
          "This prevents the vessel from functioning effectively and results in stagnant or retrograde venous flow secondary to gravity.",
          "Treatment includes wound care for the ulcer and measures to reverse the venous insufficiency such as optimizing venous return, diuresis, and improving circulatory function by optimizing cardiac, vascular, and kidney function."
        ],
        "takeaway": "Medial ankle ulcer with leg edema, brown pigmentation and normal pulses → chronic venous insufficiency.",
        "concept": "**Venous ulcer.** Valve failure (often after DVT) causes venous hypertension, edema, hemosiderin staining and ulcers over the medial malleolus. Treat with compression, elevation and wound care; arterial ulcers instead are painful, distal and pulseless."
      },
      {
        "id": "cms-surg5-25",
        "topic": "Endocrine surgery / Secondary hyperparathyroidism",
        "stem": "A 42-year-old man comes to the physician because of a 1-month history of generalized itching and fatigue. He has chronic renal failure secondary to glomerulonephritis and receives hemodialysis three times weekly. Examination shows no abnormalities except for a patent arteriovenous fistula in the left forearm. His serum calcium concentration is 8.3 mg/dL, serum phosphorus concentration is 4.1 mg/dL, and serum intact parathyroid hormone concentration is 485 pg/mL (N=10-65).",
        "ask": "Which of the following is the most likely diagnosis?",
        "options": [
          {
            "t": "Familial hypercalcemic hypocalciuria",
            "why": "Familial hypercalcemic hypocalciuria (Choice A) arises from an abnormal calcium-sensing receptor on parathyroid cells. As a result, PTH is not suppressed by normal or increased serum calcium. This leads to mild hypercalcemia with increased PTH because of the normal mechanism of action of PTH on osteoclasts and renal tubules. Cinacalcet is used to treat the condition, which increases the sensitivity of the calcium-sensing receptor to the presence of serum calcium."
          },
          {
            "t": "Paraneoplastic syndrome",
            "why": "Paraneoplastic syndrome (Choice B) defines a pathologic state that arises secondary to the presence of a malignancy; for example, squamous cell carcinoma of the lung may exogenously produce PTH-related peptide (PTH-rP) which functions in the same manner as PTH. Endogenous PTH is downregulated in the setting of exogenous PTH-rP."
          },
          {
            "t": "Primary hyperparathyroidism",
            "why": "Primary hyperparathyroidism (Choice C) presents with hypercalcemia, hypophosphatemia, and increased PTH. It occurs because of a parathyroid adenoma, hyperplasia, or carcinoma."
          },
          {
            "t": "Secondary hyperparathyroidism",
            "why": "Secondary hyperparathyroidism typically presents with increased parathyroid hormone (PTH), hypocalcemia, and hyperphosphatemia. It results from end-stage kidney disease because of the inability of the kidney to excrete phosphate and to produce active vitamin D, which results in hypocalcemia. Hyperphosphatemia and hypocalcemia result in the upregulation of PTH, which increases bony turnover to raise serum calcium and promotes renal excretion of phosphate. When unregulated, this process results in renal osteodystrophy which is the breakdown of bone because of excessive PTH stimulus of osteoclasts."
          },
          {
            "t": "Tertiary hyperparathyroidism",
            "why": "Tertiary hyperparathyroidism (Choice E) describes a state of chronic, refractory, autonomous production of PTH in the setting of long-standing kidney disease and presents with hypercalcemia, normal or increased serum phosphate, and increased PTH."
          }
        ],
        "answer": 3,
        "explain": [
          "Secondary hyperparathyroidism typically presents with increased parathyroid hormone (PTH), hypocalcemia, and hyperphosphatemia.",
          "It results from end-stage kidney disease because of the inability of the kidney to excrete phosphate and to produce active vitamin D, which results in hypocalcemia.",
          "Hyperphosphatemia and hypocalcemia result in the upregulation of PTH, which increases bony turnover to raise serum calcium and promotes renal excretion of phosphate.",
          "When unregulated, this process results in renal osteodystrophy which is the breakdown of bone because of excessive PTH stimulus of osteoclasts."
        ],
        "takeaway": "Dialysis patient with low-normal calcium and a very high PTH → secondary hyperparathyroidism.",
        "concept": "**Secondary hyperparathyroidism.** In kidney failure, phosphate retention and low calcitriol lower calcium, which drives PTH up. Calcium is low or normal (unlike the high calcium of primary or tertiary disease); treat with phosphate binders, vitamin D analogs and cinacalcet."
      },
      {
        "id": "cms-surg5-26",
        "topic": "ENT / Vestibular schwannoma",
        "stem": "A previously healthy 47-year-old woman comes to the physician because of a 3-month history of mild hearing loss and ringing in her right ear and a decreased sense of taste on the right. She also has had episodes of unsteadiness during this period and has had trouble understanding speech. She has not had nausea, vomiting, or vertigo. Examination shows no abnormalities. Audiometry shows predominantly high-frequency neural hearing loss on the right.",
        "ask": "Which of the following is the most likely diagnosis?",
        "options": [
          {
            "t": "Acoustic neuroma",
            "why": "Acoustic neuroma (vestibular schwannoma) commonly presents with symptoms of hearing loss, vertigo, and ataxia, often slow in onset and progressive over a subacute to chronic period. Classically, these tumors occur at the cerebellopontine angle of the brain stem and are associated with neurofibromatosis. They may exert mass effect on cranial nerves within their proximity or invade the nerves from which they arise, often the facial nerve, vestibulocochlear nerve, or adjacent nerves. Facial nerve involvement manifests as facial asymmetry because of loss of skeletal muscle innervation and occasionally presents with diminished taste perception involving the ipsilateral anterior two-thirds of the tongue. Vestibulocochlear nerve palsy can present with diminished hearing or tinnitus (cochlear branch) on the ipsilateral side, and vertigo or ataxia may occur (vestibular branch) because of impaired proprioception from loss of input from the ipsilateral vestibule. In cases of larger masses, disruption of brain stem tracts and increased intracranial pressure can result."
          },
          {
            "t": "Meniere disease",
            "why": "Meniere disease (endolymphatic hydrops) (Choice B) presents with a classic triad of hearing loss, tinnitus, and vertigo, and is caused by fluid overload within the vestibulocochlear apparatus. It would not cause a decreased sense of taste."
          },
          {
            "t": "Meningitis",
            "why": "Meningitis (Choice C) typically presents with headache, fever, photophobia, phonophobia, and neck stiffness, as well as possible Kernig or Brudzinski signs noted on examination. It may be caused by bacterial, viral, fungal, or parasitic infections. Cranial nerve deficits may result, but a chronic presentation involving cranial nerves only would be rare."
          },
          {
            "t": "Otosclerosis",
            "why": "Otosclerosis (Choice D) results in dysfunction of the ossicles and causes conductive hearing loss; neurologic symptoms of ataxia would be unlikely."
          },
          {
            "t": "Pituitary adenoma",
            "why": "Pituitary adenoma (Choice E) can present with mass-like symptoms such as a headache or bitemporal hemianopsia, or with symptoms caused by the functional production of a hormone from the tumor (e.g., galactorrhea secondary to a prolactinoma). Because of the position of the pituitary gland within the sella turcica, symptoms involving the facial nerve or vestibulocochlear nerve would be unlikely."
          }
        ],
        "answer": 0,
        "explain": [
          "Acoustic neuroma (vestibular schwannoma) commonly presents with symptoms of hearing loss, vertigo, and ataxia, often slow in onset and progressive over a subacute to chronic period.",
          "Classically, these tumors occur at the cerebellopontine angle of the brain stem and are associated with neurofibromatosis.",
          "They may exert mass effect on cranial nerves within their proximity or invade the nerves from which they arise, often the facial nerve, vestibulocochlear nerve, or adjacent nerves.",
          "Facial nerve involvement manifests as facial asymmetry because of loss of skeletal muscle innervation and occasionally presents with diminished taste perception involving the ipsilateral anterior two-thirds of the tongue.",
          "Vestibulocochlear nerve palsy can present with diminished hearing or tinnitus (cochlear branch) on the ipsilateral side, and vertigo or ataxia may occur (vestibular branch) because of impaired proprioception from loss of input from the ipsilateral vestibule.",
          "In cases of larger masses, disruption of brain stem tracts and increased intracranial pressure can result."
        ],
        "takeaway": "Unilateral high-frequency sensorineural hearing loss, tinnitus, unsteadiness and altered taste on that side → acoustic neuroma.",
        "concept": "**Vestibular schwannoma.** A cerebellopontine angle tumor of CN VIII causing one-sided sensorineural hearing loss, tinnitus and imbalance; growth can affect CN VII (taste, face) and CN V. Diagnose with gadolinium MRI."
      },
      {
        "id": "cms-surg5-27",
        "topic": "Thoracic surgery / Primary spontaneous pneumothorax",
        "stem": "A previously healthy 15-year-old girl is brought to the emergency department 1 hour after the sudden onset of difficulty breathing and sharp chest pain that began during track practice. She is 183 cm (6 ft) tall and weighs 55 kg (121 lb); BMI is 16 kg/m². On arrival, her temperature is 37°C (98.6°F), pulse is 70/min, and respirations are 28/min. Breath sounds are decreased over the lateral chest on the right; there is hyperresonance to percussion. Cardiac examination shows no abnormalities.",
        "ask": "Which of the following is the most likely mechanism of these findings?",
        "options": [
          {
            "t": "Air collection in the pleural space",
            "why": "Pneumothorax results from air entering the intrapleural space from either an external (e.g., stab wound) or internal (e.g., ruptured bleb or bronchus, bronchopleural fistula) source. As the air accumulates within the space, the lung parenchyma becomes compressed, resulting in respiratory distress, reduced breath sounds, hyperresonance to percussion, and in severe cases, tension on the mediastinal structures impeding venous return resulting in hypotension. A spontaneous primary pneumothorax can occur in a tall, thin, young person because of the rupture of a pulmonary bleb, classically in a young athlete and often during physical exertion. Small pneumothoraces can be managed with serial examinations and repeat chest x-rays to confirm resolution. When the lesion is larger than 20 to 30% of the hemithoracic volume, a chest tube should be placed to evacuate the pneumothorax and reinflate the lung to prevent the development of a persistent or permanent pneumothorax. Tension pneumothorax should be immediately decompressed with emergent needle thoracostomy to prevent hemodynamic collapse."
          },
          {
            "t": "Alveolar atelectasis",
            "why": "Alveolar atelectasis (Choice B) may present with shortness of breath or be asymptomatic depending on the size and extent. A small, subsegmental atelectatic region may be completely asymptomatic, whereas if an entire lung is involved, the patient may present with shortness of breath, severe hypoxia, diminished ipsilateral breath sounds, and dullness to percussion."
          },
          {
            "t": "Narrowing of moderate-sized airways",
            "why": "Narrowing of moderate-sized airways (Choice C) presents with poor air movement, wheezing or rhonchi, and cough, and describes the pathophysiology of bronchitis. Asthma classically results in narrowing of the small airways."
          },
          {
            "t": "Pleural inflammation",
            "why": "Pleural inflammation (Choice D) presents with pleuritic chest pain, often following a viral respiratory infection. Occasionally, a friction rub may be heard on auscultation, but often the examination and vital signs are unremarkable."
          },
          {
            "t": "Pulmonary parenchymal inflammation",
            "why": "Pulmonary parenchymal inflammation (Choice E) describes pneumonitis or pneumonia, which typically presents with chest pain, shortness of breath, and cough; hyperresonance to percussion would not be expected."
          }
        ],
        "answer": 0,
        "explain": [
          "Pneumothorax results from air entering the intrapleural space from either an external (e.g., stab wound) or internal (e.g., ruptured bleb or bronchus, bronchopleural fistula) source.",
          "As the air accumulates within the space, the lung parenchyma becomes compressed, resulting in respiratory distress, reduced breath sounds, hyperresonance to percussion, and in severe cases, tension on the mediastinal structures impeding venous return resulting in hypotension.",
          "A spontaneous primary pneumothorax can occur in a tall, thin, young person because of the rupture of a pulmonary bleb, classically in a young athlete and often during physical exertion.",
          "Small pneumothoraces can be managed with serial examinations and repeat chest x-rays to confirm resolution.",
          "When the lesion is larger than 20 to 30% of the hemithoracic volume, a chest tube should be placed to evacuate the pneumothorax and reinflate the lung to prevent the development of a persistent or permanent pneumothorax.",
          "Tension pneumothorax should be immediately decompressed with emergent needle thoracostomy to prevent hemodynamic collapse."
        ],
        "takeaway": "Tall, thin teenager with sudden pleuritic pain, dyspnea, decreased breath sounds and hyperresonance → air in the pleural space.",
        "concept": "**Primary spontaneous pneumothorax.** Rupture of apical blebs in tall, thin young people. Small ones are observed, larger ones are aspirated or drained; tension pneumothorax needs immediate needle decompression."
      },
      {
        "id": "cms-surg5-28",
        "topic": "Breast / Intraductal papilloma",
        "stem": "A previously healthy 42-year-old woman, gravida 2, para 2, comes to the physician because of a 1-month history of discharge from the left nipple. She is sexually active and uses an oral contraceptive. Her temperature is 37°C (98.6°F), pulse is 90/min, respirations are 18/min, and blood pressure is 120/75 mm Hg. Examination shows no breast masses. A serosanguineous discharge is easily expressed from the left nipple. Mammography shows no areas of microcalcification.",
        "ask": "Which of the following is the most likely diagnosis?",
        "options": [
          {
            "t": "Breast abscess",
            "why": "Breast abscess (Choice A) is a potential complication of mastitis, most commonly occurring in breast-feeding women. It typically presents following mastitis, with a localized region of indurated, fluctuant tissue."
          },
          {
            "t": "Breast cancer",
            "why": "Breast cancer (Choice B) encompasses many types of breast carcinoma, including invasive ductal and lobular carcinoma, medullary carcinoma, inflammatory breast carcinoma, and cystosarcoma phyllodes. The most common type is invasive ductal carcinoma, which typically presents as a palpable, immobile breast mass, which may demonstrate features such as spiculated margins and microcalcifications on mammography. Malignancies can be associated with pathologic nipple discharge, although intraductal papilloma is the most common cause of unilateral bloody nipple discharge."
          },
          {
            "t": "Ductal ectasia",
            "why": "Ductal ectasia (Choice C) more often occurs in perimenopausal women and is a widening of the lactiferous ducts with thickening of their walls, often near the nipple. Ectatic ducts are often asymptomatic until they become blocked, at which time they may become nodular or painful. Bloody discharge is uncommon."
          },
          {
            "t": "Fat necrosis",
            "why": "Fat necrosis (Choice D) is often detected in the breast as a palpable nodularity in an area of previous trauma. On imaging, peripheral calcifications are often seen."
          },
          {
            "t": "Fibroadenoma",
            "why": "Fibroadenoma (Choice E) presents as a unilateral, nontender, mobile, rubbery mass in the breast. They are benign and are not associated with nipple discharge."
          },
          {
            "t": "Fibrocystic changes of the breast",
            "why": "Fibrocystic changes of the breast (Choice F) are a benign and cyclic cause of breast pain that presents with focal masses or nodules. Nipple discharge is uncommon in fibrocystic breast disease."
          },
          {
            "t": "Galactocele",
            "why": "Galactocele (Choice G) presents as a painless breast lump typically following the cessation of lactation. It does not present with pathologic nipple discharge and often resolves spontaneously."
          },
          {
            "t": "Intraductal papilloma",
            "why": "Intraductal papilloma is the most common cause of unilateral bloody nipple discharge. Nipple discharge is concerning for underlying malignant pathology if presenting as spontaneous bloody, serosanguinous, or clear unilateral discharge or if there is discharge in the setting of a palpable breast mass. Intraductal papillomas are benign tumors originating from the walls of lactiferous ducts that typically grow and can result in local duct obstruction. Papillomas can be solitary or multiple, and while typically benign, can contain areas of atypia or carcinoma. Mammography is generally insensitive for intraductal papilloma, particularly when small. Galactography can be performed, involving cannulation and injection of contrast into a duct, which demonstrates a filling defect. Breast ultrasonography and MRI can also be utilized to evaluate the extent and characteristics of the papillomas. Treatment typically requires surgical excision to exclude components of atypia or neoplasia."
          },
          {
            "t": "Mastitis",
            "why": "Mastitis (Choice I) presents with erythema and induration in an area of tender, warm skin. It classically occurs in breast-feeding mothers as a consequence of microtrauma to the nipple leading to inoculation from cutaneous or oral flora. Staphylococcus aureus is a common pathogen. It does not generally present with bloody nipple discharge."
          }
        ],
        "answer": 7,
        "explain": [
          "Intraductal papilloma is the most common cause of unilateral bloody nipple discharge.",
          "Nipple discharge is concerning for underlying malignant pathology if presenting as spontaneous bloody, serosanguinous, or clear unilateral discharge or if there is discharge in the setting of a palpable breast mass.",
          "Intraductal papillomas are benign tumors originating from the walls of lactiferous ducts that typically grow and can result in local duct obstruction.",
          "Papillomas can be solitary or multiple, and while typically benign, can contain areas of atypia or carcinoma.",
          "Mammography is generally insensitive for intraductal papilloma, particularly when small.",
          "Galactography can be performed, involving cannulation and injection of contrast into a duct, which demonstrates a filling defect.",
          "Breast ultrasonography and MRI can also be utilized to evaluate the extent and characteristics of the papillomas.",
          "Treatment typically requires surgical excision to exclude components of atypia or neoplasia."
        ],
        "takeaway": "Spontaneous serosanguineous discharge from one nipple with no mass and a normal mammogram → intraductal papilloma.",
        "concept": "**Intraductal papilloma.** The commonest cause of bloody single-duct nipple discharge; usually a small benign tumor of a large duct beneath the areola. Evaluate with ultrasound or ductography and excise the duct to exclude cancer."
      },
      {
        "id": "cms-surg5-29",
        "topic": "Colorectal / Sigmoid volvulus",
        "stem": "A 77-year-old woman is admitted to the hospital because of severe cramping pain in the lower abdomen. The pain has been constant for the past 16 hours. The abdomen is markedly distended. A McBurney incisional scar is noted in the right lower quadrant. The x-ray shown was taken shortly after admission.",
        "image": {
          "src": "/cms/surg5/q29.webp",
          "alt": "Abdominal x-ray with a massively dilated, bent loop of colon rising out of the pelvis in a coffee-bean shape"
        },
        "ask": "Which of the following is the most likely diagnosis?",
        "options": [
          {
            "t": "Cecal cancer",
            "why": "Cecal cancer (Choice A) is often asymptomatic until late in the course. It is classically associated with occult gastrointestinal bleeding and iron deficiency anemia."
          },
          {
            "t": "Ileoileal intussusception",
            "why": "Ileoileal intussusception (Choice B) describes telescoping of one segment of ileum into an adjacent segment, which can cause intestinal ischemia or obstruction. It typically occurs because of a pathologic lead point (e.g., malignancy, stricture, lymphadenopathy), and presents with colicky pain and bloating. Abdominal x-rays are often nondiagnostic for the condition, which is better detailed on ultrasonography (children) or CT scan (adults), which will disclose the intussusceptum."
          },
          {
            "t": "Mechanical obstruction of the small intestine",
            "why": "Mechanical obstruction of the small intestine (Choice C) is typically acute, occurring because of adhesions, inflammatory bowel disease, strictures, malignancies, or hernias. It typically presents with abdominal pain, nausea, nonbloody and sometimes bilious emesis, hyperactive and high-pitched bowel sounds, and abdominal distention. X-rays may show dilated loops of small bowel with air-fluid levels."
          },
          {
            "t": "Paralytic ileus",
            "why": "Paralytic ileus (Choice D) refers to intestinal hypomotility without a mechanical obstruction, most commonly occurring following surgery or in the setting of electrolyte abnormalities (e.g., end-stage kidney disease resulting in hyperkalemia). It typically presents with diffuse small and large bowel dilatation."
          },
          {
            "t": "Sigmoid volvulus",
            "why": "A sigmoid volvulus results from twisting of the sigmoid mesentery, which can lead to large bowel obstruction and perforation or intestinal necrosis if not treated. Patients commonly present with symptoms secondary to a large bowel obstruction such as constipation, abdominal bloating, distention, nausea, and vomiting. Sigmoid volvulus typically demonstrates a coffee-bean appearance on abdominal x-rays with severe distention of the sigmoid colon. In patients without complications such as bowel ischemia or perforation, treatment requires detorsion of the sigmoid colon and mesentery through sigmoidoscopy with placement of a rectal tube to facilitate stool passage and maintain decompression. Recurrent sigmoid volvulus may require surgical colopexy or sigmoid colectomy."
          }
        ],
        "answer": 4,
        "explain": [
          "A sigmoid volvulus results from twisting of the sigmoid mesentery, which can lead to large bowel obstruction and perforation or intestinal necrosis if not treated.",
          "Patients commonly present with symptoms secondary to a large bowel obstruction such as constipation, abdominal bloating, distention, nausea, and vomiting.",
          "Sigmoid volvulus typically demonstrates a coffee-bean appearance on abdominal x-rays with severe distention of the sigmoid colon.",
          "In patients without complications such as bowel ischemia or perforation, treatment requires detorsion of the sigmoid colon and mesentery through sigmoidoscopy with placement of a rectal tube to facilitate stool passage and maintain decompression.",
          "Recurrent sigmoid volvulus may require surgical colopexy or sigmoid colectomy."
        ],
        "takeaway": "Elderly patient with marked distention and a huge looped colon rising from the pelvis (coffee-bean sign) → sigmoid volvulus.",
        "concept": "**Sigmoid volvulus.** Twisting of a redundant sigmoid colon in older, often constipated patients. Without signs of ischemia, decompress with sigmoidoscopy and a rectal tube, then plan elective sigmoid resection because it recurs."
      },
      {
        "id": "cms-surg5-30",
        "topic": "GI surgery / Crohn disease",
        "stem": "A 32-year-old woman comes to the emergency department 24 hours after the onset of severe abdominal cramps and nausea. During this period, she has vomited yellow-green material once and has had only two bowel movements, which were small and liquid. During the past 6 months, she has had less severe abdominal cramps associated with diarrhea and a 6.8-kg (15-lb) weight loss. She says the cramps have become more severe during the past month. She has no history of serious illness and takes no medications. On arrival, she is in moderate distress. She appears pale. She is 165 cm (5 ft 5 in) tall and weighs 52 kg (114 lb); BMI is 19 kg/m². Her temperature is 37.2°C (99°F), pulse is 90/min, and blood pressure is 116/78 mm Hg. Abdominal examination shows moderate distention with mild right lower quadrant tenderness. Her leukocyte count is 14,000/mm³. A CT scan of the abdomen shows thickening of the terminal ileum and air in the rectum. The colon is not dilated.",
        "ask": "Which of the following is the most appropriate next step in diagnosis?",
        "options": [
          {
            "t": "Barium enema",
            "why": "Barium enema (Choice A) is used to evaluate the lumen of the large bowel to assist in the diagnosis of colonic neoplasms, strictures, fistulas, or postsurgical complications. It does not reliably image the distal small bowel and does not permit sampling of tissue for biopsy."
          },
          {
            "t": "Upper gastrointestinal series with a water-soluble contrast and small bowel follow-through",
            "why": "Upper gastrointestinal series with a water-soluble contrast and small bowel follow-through (Choice B) studies are indicated when structural lesions involving the stomach or small bowel are suspected. This is most commonly indicated for the evaluation of small bowel pathology, such as duodenal atresia, malrotation with volvulus, and Crohn disease; however, it would not offer the opportunity to sample tissue through biopsy."
          },
          {
            "t": "MRI of the abdomen",
            "why": "MRI of the abdomen (Choice C) offers high-contrast resolution detail of soft-tissue structures within the abdomen. It can be used for the evaluation of a variety of intra-abdominal pathologies. MRI enterography techniques can be utilized to investigate sites of active or chronic bowel inflammation, although this would not permit tissue sampling."
          },
          {
            "t": "Capsule endoscopy",
            "why": "Capsule endoscopy (Choice D) is used in the diagnosis of jejunal and proximal ileal pathology located outside of the reachable field of view of upper endoscopy or colonoscopy. It is most commonly used in the workup of small bowel sources of gastrointestinal bleeding or neoplasia. It offers images only and cannot be used for tissue sampling."
          },
          {
            "t": "Colonoscopy",
            "why": "Crohn disease is characterized by transmural inflammation of the gastrointestinal tract, most frequently involving the terminal ileum. It can arise anywhere in the gastrointestinal tract and is a subclass of inflammatory bowel disease. Most patients experience chronic abdominal cramping, bloody diarrhea, anemia, and weight loss. Examination often demonstrates generalized abdominal tenderness, sometimes worse in the right lower quadrant, and, depending on the severity and extent, may disclose complications such as enterocutaneous fistulas and extraintestinal manifestations such as uveitis. Severe Crohn disease can result in intestinal obstruction from stricture or inflammation, bowel perforation, intra-abdominal abscess, and the formation of additional fistulas. Diagnosis occurs through colonoscopy with biopsy, which is the best next step in the diagnosis of this patient. Laboratory analyses often disclose increased erythrocyte sedimentation rate and C-reactive protein concentration. Treatment is through anti-inflammatory medications, immunomodulators, and glucocorticoids, with complicated, severe cases sometimes requiring surgery including small bowel resection or colectomy."
          }
        ],
        "answer": 4,
        "explain": [
          "Crohn disease is characterized by transmural inflammation of the gastrointestinal tract, most frequently involving the terminal ileum.",
          "It can arise anywhere in the gastrointestinal tract and is a subclass of inflammatory bowel disease.",
          "Most patients experience chronic abdominal cramping, bloody diarrhea, anemia, and weight loss.",
          "Examination often demonstrates generalized abdominal tenderness, sometimes worse in the right lower quadrant, and, depending on the severity and extent, may disclose complications such as enterocutaneous fistulas and extraintestinal manifestations such as uveitis.",
          "Severe Crohn disease can result in intestinal obstruction from stricture or inflammation, bowel perforation, intra-abdominal abscess, and the formation of additional fistulas.",
          "Diagnosis occurs through colonoscopy with biopsy, which is the best next step in the diagnosis of this patient.",
          "Laboratory analyses often disclose increased erythrocyte sedimentation rate and C-reactive protein concentration.",
          "Treatment is through anti-inflammatory medications, immunomodulators, and glucocorticoids, with complicated, severe cases sometimes requiring surgery including small bowel resection or colectomy."
        ],
        "takeaway": "Months of diarrhea, cramps and weight loss with terminal ileal thickening on CT → colonoscopy with ileal intubation and biopsy.",
        "concept": "**Diagnosing Crohn disease.** Colonoscopy reaches the terminal ileum and gives biopsies (transmural inflammation, noncaseating granulomas). Imaging (CT or MR enterography) maps the extent and complications."
      },
      {
        "id": "cms-surg5-31",
        "topic": "Palliative care / Malignant pleural effusion",
        "stem": "A 66-year-old man with unresectable squamous cell lung cancer has the acute onset of severe shortness of breath. An x-ray of the chest shows a unilateral pleural effusion. The patient has been receiving hospice care at home.",
        "ask": "Which of the following management strategies is most consistent with the patient's preference for hospice care?",
        "options": [
          {
            "t": "Initiation of systemic chemotherapy",
            "why": "Initiation of systemic chemotherapy (Choice A), radiation therapy (Choice B), open pleurodesis (Choice C), and tracheostomy (Choice E) would all add undue discomfort and suffering without altering the patient's prognosis. These are contraindicated in a hospice patient with a terminal malignancy."
          },
          {
            "t": "Radiation therapy",
            "why": "Initiation of systemic chemotherapy (Choice A), radiation therapy (Choice B), open pleurodesis (Choice C), and tracheostomy (Choice E) would all add undue discomfort and suffering without altering the patient's prognosis. These are contraindicated in a hospice patient with a terminal malignancy."
          },
          {
            "t": "Open pleurodesis",
            "why": "Initiation of systemic chemotherapy (Choice A), radiation therapy (Choice B), open pleurodesis (Choice C), and tracheostomy (Choice E) would all add undue discomfort and suffering without altering the patient's prognosis. These are contraindicated in a hospice patient with a terminal malignancy."
          },
          {
            "t": "Thoracentesis",
            "why": "Hospice care generally carries the goal of providing an improved quality of life for a patient when a terminal condition is present. While the criteria for hospice eligibility vary by state and sometimes by individual hospice organization, there are general universally agreed-upon conditions for eligibility such that a life-limiting condition must be present, often with a prognosis of 6 months or less to live. Additionally, frequent hospitalizations; progressive weight loss or failure to thrive; terminal malignancy; advanced dementia, Alzheimer type; end-stage kidney disease without dialysis or transplant; and end-stage heart, lung, or liver failure are often conditions for which hospice eligibility exists. In such cases, a focus is placed on the patient's goals of care related to quality of life, and procedures or medical treatments that would improve such quality are undertaken in lieu of those that would limit the quality of life or cause undue distress without changing prognosis. Thoracentesis in the setting of terminal lung cancer would improve the patient's respiratory status and comfort without adding undue risk for pain. This is an appropriate intervention for a patient with terminal lung cancer and a large, compromising pleural effusion."
          },
          {
            "t": "Tracheostomy",
            "why": "Initiation of systemic chemotherapy (Choice A), radiation therapy (Choice B), open pleurodesis (Choice C), and tracheostomy (Choice E) would all add undue discomfort and suffering without altering the patient's prognosis. These are contraindicated in a hospice patient with a terminal malignancy."
          }
        ],
        "answer": 3,
        "explain": [
          "Hospice care generally carries the goal of providing an improved quality of life for a patient when a terminal condition is present.",
          "While the criteria for hospice eligibility vary by state and sometimes by individual hospice organization, there are general universally agreed-upon conditions for eligibility such that a life-limiting condition must be present, often with a prognosis of 6 months or less to live.",
          "Additionally, frequent hospitalizations; progressive weight loss or failure to thrive; terminal malignancy; advanced dementia, Alzheimer type; end-stage kidney disease without dialysis or transplant; and end-stage heart, lung, or liver failure are often conditions for which hospice eligibility exists.",
          "In such cases, a focus is placed on the patient's goals of care related to quality of life, and procedures or medical treatments that would improve such quality are undertaken in lieu of those that would limit the quality of life or cause undue distress without changing prognosis.",
          "Thoracentesis in the setting of terminal lung cancer would improve the patient's respiratory status and comfort without adding undue risk for pain.",
          "This is an appropriate intervention for a patient with terminal lung cancer and a large, compromising pleural effusion."
        ],
        "takeaway": "Hospice patient with lung cancer and a large effusion causing dyspnea → therapeutic thoracentesis for comfort.",
        "concept": "**Hospice care.** Treatment aims at comfort, not cure. A simple procedure that relieves a distressing symptom (draining an effusion) fits those goals; chemotherapy, radiation or open surgery do not."
      },
      {
        "id": "cms-surg5-32",
        "topic": "Trauma / Knee dislocation",
        "stem": "A previously healthy 32-year-old woman is brought to the emergency department 30 minutes after a motor vehicle collision. She was an unrestrained front seat passenger. On arrival, she has pain and tingling in her right leg and is unable to move it. Her pulse is 105/min, respirations are 18/min, and blood pressure is 155/90 mm Hg. The right lower extremity is pale. The dorsalis pedis and posterior tibial pulses are absent on the right. There is a posterior dislocation of the right knee. Motor and sensory function is absent below the right knee. Following reduction of the dislocation and splinting of the right lower extremity, the patient is able to move the leg.",
        "ask": "Which of the following is the most appropriate next step in diagnosis?",
        "options": [
          {
            "t": "Venous duplex ultrasonography of the right lower extremity",
            "why": "Venous duplex ultrasonography of the right lower extremity (Choice A) is appropriate to investigate the diagnosis of deep venous thrombosis, which can result from stasis in the setting of orthopaedic injury. However, it is not the most likely immediate complication of a knee dislocation."
          },
          {
            "t": "CT scan of the right lower extremity",
            "why": "CT scan of the right lower extremity (Choice B) provides detail about bony, vascular, and soft tissue structures; however, a CT angiography protocol would be required for appropriate vessel imaging detail."
          },
          {
            "t": "Arthroscopy",
            "why": "Arthroscopy (Choice C) may eventually be required in the diagnosis or repair of potentially damaged knee ligaments from the dislocation; however, this is not the most immediate limb-threatening complication."
          },
          {
            "t": "Arteriography",
            "why": "Posterior knee dislocation places traction on the popliteal artery and branches of the sciatic nerve. Such an injury can result in potential circulatory insufficiency and neurological deficits to the leg distal to the level of the injury, resulting in permanent loss of function if untreated. Prompt reduction of the knee dislocation serves to limit the extent of injury by relieving neurovascular traction, thereby minimizing damage and restoring nerve function and arterial flow. Arterial injuries sustained during a posterior knee dislocation can include dissection, rupture, thrombosis, and intramural hematoma; pseudoaneurysms can also occur. Prompt arteriography or CT/MR angiography is indicated to further investigate the presence of underlying arterial injuries and to facilitate operative repair planning."
          },
          {
            "t": "Nerve conduction studies",
            "why": "Nerve conduction studies (Choice E) may eventually be indicated to diagnose injury to the distal sciatic nerve branches such as the tibial and peroneal nerves but would not take precedence over arterial injury assessment in a patient where motor function had been restored."
          },
          {
            "t": "No further diagnostic studies necessary",
            "why": "No further diagnostic studies necessary (Choice F) is inappropriate; posterior knee dislocation is highly associated with arterial injury and additional studies are indicated to prevent a delay in diagnosis and treatment."
          }
        ],
        "answer": 3,
        "explain": [
          "Posterior knee dislocation places traction on the popliteal artery and branches of the sciatic nerve.",
          "Such an injury can result in potential circulatory insufficiency and neurological deficits to the leg distal to the level of the injury, resulting in permanent loss of function if untreated.",
          "Prompt reduction of the knee dislocation serves to limit the extent of injury by relieving neurovascular traction, thereby minimizing damage and restoring nerve function and arterial flow.",
          "Arterial injuries sustained during a posterior knee dislocation can include dissection, rupture, thrombosis, and intramural hematoma; pseudoaneurysms can also occur.",
          "Prompt arteriography or CT/MR angiography is indicated to further investigate the presence of underlying arterial injuries and to facilitate operative repair planning."
        ],
        "takeaway": "Posterior knee dislocation with absent distal pulses, even if function returns after reduction → arteriography to look for popliteal artery injury.",
        "concept": "**Knee dislocation.** The popliteal artery is tethered and often torn or thrombosed. After reduction, check pulses and ankle-brachial index; any abnormality (or a dislocation with initially absent pulses) needs CT or catheter angiography and vascular repair."
      },
      {
        "id": "cms-surg5-33",
        "topic": "Esophagus / Zenker diverticulum",
        "stem": "A 70-year-old man has a 2-year history of progressive dysphagia and intermittent regurgitation of undigested food. A barium swallow is shown.",
        "image": {
          "src": "/cms/surg5/q33.webp",
          "alt": "Barium swallow, frontal and lateral views, with a contrast-filled pouch at the junction of the pharynx and esophagus"
        },
        "ask": "Which of the following is the most likely cause?",
        "options": [
          {
            "t": "Absence of peristalsis after swallowing",
            "why": "Absence of peristalsis after swallowing (Choice A) occurs in the setting of autonomic neuropathy, cerebrovascular accident, and achalasia. It generally results in the failure of a food bolus to transit through the hypopharynx and/or esophagus, not in the focal formation of a hypopharyngeal diverticulum."
          },
          {
            "t": "Cricopharyngeal muscle spasm",
            "why": "A pharyngoesophageal (Zenker) diverticulum occurs within the hypopharynx, just above or at the level of the cricopharyngeus muscle. The mechanism of formation includes an uncoordinated swallowing mechanism, which results in muscle spasms of the cricopharyngeus leading to pulsion diverticula as the wall of the hypopharynx and superior esophagus weakens. Symptoms include halitosis, regurgitation of undigested food, and dysphagia. Barium swallow discloses a posterior, midline outpouching above or at the level of the cricopharyngeus. Treatment includes surgical repair and resection (diverticulectomy), plus dietary modifications to include soft or liquid foods."
          },
          {
            "t": "Diffuse esophageal spasm",
            "why": "Diffuse esophageal spasm (Choice C) presents with severe dysphagia and chest pain, often acutely in the setting of swallowing. It may also occur in the absence of swallowing, such as in association with gastroesophageal reflux disease. Barium swallow would disclose a \"corkscrew\" esophagus, not a focal hypopharyngeal diverticulum."
          },
          {
            "t": "Severe gastroesophageal reflux",
            "why": "Severe gastroesophageal reflux (Choice D) presents with cough, sour or metallic taste, chest discomfort, and nausea. It is often worse when supine or following the ingestion of trigger foods. It would not be expected to cause a focal hypopharyngeal diverticulum."
          }
        ],
        "answer": 1,
        "explain": [
          "A pharyngoesophageal (Zenker) diverticulum occurs within the hypopharynx, just above or at the level of the cricopharyngeus muscle.",
          "The mechanism of formation includes an uncoordinated swallowing mechanism, which results in muscle spasms of the cricopharyngeus leading to pulsion diverticula as the wall of the hypopharynx and superior esophagus weakens.",
          "Symptoms include halitosis, regurgitation of undigested food, and dysphagia.",
          "Barium swallow discloses a posterior, midline outpouching above or at the level of the cricopharyngeus.",
          "Treatment includes surgical repair and resection (diverticulectomy), plus dietary modifications to include soft or liquid foods."
        ],
        "takeaway": "Older man with dysphagia, regurgitation of undigested food and a pouch above the upper esophagus on barium swallow → Zenker diverticulum from cricopharyngeal dysfunction.",
        "concept": "**Zenker diverticulum.** A pulsion diverticulum through Killian triangle above a tight cricopharyngeus muscle. Causes halitosis, regurgitation and aspiration; treat with cricopharyngeal myotomy with or without diverticulectomy."
      },
      {
        "id": "cms-surg5-34",
        "topic": "Ethics / Unexpected finding during surgery",
        "stem": "A 37-year-old woman is scheduled for operative treatment of an umbilical hernia with incarcerated omentum under general anesthesia. During the operation, a solid nodule is excised, and a frozen section shows metastatic carcinoma consistent with primary ovarian cancer.",
        "ask": "Which of the following is the most appropriate course of action?",
        "options": [
          {
            "t": "Close the operative site and discuss further treatment with the patient when she awakens",
            "why": "Incidental discoveries during unrelated surgery, when not immediately life-threatening, are appropriately managed by closing the operative site and discussing the findings with the patient when they regain decision-making capacity following anesthesia. While discovery of malignancy in a young woman may immediately prompt the thought that treatment would be desired, the decision to pursue intervention is ultimately the patient's choice, upholding the ethical principle of autonomy."
          },
          {
            "t": "Place a central venous catheter with a subcutaneous injection port for chemotherapy and discuss further treatment with the patient when she awakens",
            "why": "Placing a central venous catheter with a subcutaneous injection port for chemotherapy and discussing further treatment with the patient when she awakens (Choice B) and placing a peritoneal dialysis catheter through the operative site for future chemotherapy and discussing further treatment with the patient when she awakens (Choice C) do not respect the patient's autonomy and do not consider her preferences in treatment."
          },
          {
            "t": "Place a peritoneal dialysis catheter through the operative site for future chemotherapy and discuss further treatment with the patient when she awakens",
            "why": "Placing a central venous catheter with a subcutaneous injection port for chemotherapy and discussing further treatment with the patient when she awakens (Choice B) and placing a peritoneal dialysis catheter through the operative site for future chemotherapy and discussing further treatment with the patient when she awakens (Choice C) do not respect the patient's autonomy and do not consider her preferences in treatment."
          },
          {
            "t": "Obtain consent from the next of kin and place a central venous catheter with a subcutaneous injection port for chemotherapy",
            "why": "Obtain consent from the next of kin and place a central venous catheter with a subcutaneous injection port for chemotherapy (Choice D) and obtaining consent from the next of kin and proceeding with laparotomy and tumor debulking (Choice E) are also incorrect. These choices violate the patient's autonomy, and there is no suspicion of a lack of decision-making capacity outside of the time the patient is under anesthesia. In cases where the patient would not be able to make a decision because of an absence of capacity, a surrogate decision maker can be used. However, unless a procedure is urgent or emergent, there is no immediate need to consult a surrogate. The patient can recover capacity from the anesthesia with a decision made after further discussions."
          },
          {
            "t": "Obtain consent from the next of kin and proceed with laparotomy and tumor debulking",
            "why": "Obtain consent from the next of kin and place a central venous catheter with a subcutaneous injection port for chemotherapy (Choice D) and obtaining consent from the next of kin and proceeding with laparotomy and tumor debulking (Choice E) are also incorrect. These choices violate the patient's autonomy, and there is no suspicion of a lack of decision-making capacity outside of the time the patient is under anesthesia. In cases where the patient would not be able to make a decision because of an absence of capacity, a surrogate decision maker can be used. However, unless a procedure is urgent or emergent, there is no immediate need to consult a surrogate. The patient can recover capacity from the anesthesia with a decision made after further discussions."
          }
        ],
        "answer": 0,
        "explain": [
          "Incidental discoveries during unrelated surgery, when not immediately life-threatening, are appropriately managed by closing the operative site and discussing the findings with the patient when they regain decision-making capacity following anesthesia.",
          "While discovery of malignancy in a young woman may immediately prompt the thought that treatment would be desired, the decision to pursue intervention is ultimately the patient's choice, upholding the ethical principle of autonomy."
        ],
        "takeaway": "Unexpected cancer found during an unrelated operation → close and discuss options with the patient when she is awake.",
        "concept": "**Consent covers the planned operation.** A finding that is not immediately life-threatening does not justify extra procedures without the patient's own consent; next of kin cannot consent for a patient who will regain capacity within hours."
      },
      {
        "id": "cms-surg5-35",
        "topic": "Bone / Osteoporosis with vitamin D deficiency",
        "stem": "An 82-year-old woman is brought to the physician for a follow-up examination 2 months after she sustained a right hip fracture when she fell in her kitchen. Two years ago, she sustained a Calles fracture in a fall. Examination today shows a well-healed scar over the right hip. Range of motion of the hip joint is full. Her serum calcium concentration is within the reference ranges; her serum 25-hydroxyvitamin D concentration is decreased. A DEXA scan shows osteoporosis.",
        "ask": "Which of the following is the most likely additional serum abnormality in this patient?",
        "options": [
          {
            "t": "Decreased 1α-hydroxylase activity",
            "why": "Decreased 1α-hydroxylase activity (Choice A) results in a low active vitamin D concentration in the setting of end-stage kidney disease because of loss of parenchymal cells that synthesize the enzyme and the resultant inability to convert 25-hydroxyvitamin D to 1,25-dihydroxyvitamin D, the active form. A deficiency of this enzyme would be uncommon outside of a primary kidney disease. Nutritional deficiency of vitamin D is more likely when the precursor 25-hydroxyvitamin D concentration is low."
          },
          {
            "t": "Decreased thyroxine (T4) concentration",
            "why": "Decreased thyroxine (T4) concentration (Choice B) presents with symptoms of hypothyroidism including weight gain, lethargy, fatigue, constipation, hair loss, and cold intolerance. Thyroid hormone promotes bone mineral density; however, in the absence of additional symptoms of hypothyroidism, a deficiency of thyroxine is less likely."
          },
          {
            "t": "Increased calcitonin concentration",
            "why": "Increased calcitonin concentration (Choice C) classically presents with hypocalcemia, as calcitonin promotes osteoblast activity with resultant bone mineral deposition."
          },
          {
            "t": "Increased osteocalcin concentration",
            "why": "Increased osteocalcin concentration (Choice D) is a marker of bone formation and is correlated with increases in bone mineral density, for example, when bone-forming medications such as teriparatide are used."
          },
          {
            "t": "Increased parathyroid hormone concentration",
            "why": "Osteoporosis occurs because of the loss of bone mineral density. The condition results from the interplay of three possible mechanisms: failure to achieve peak bone density, increased bone resorption, and decreased new bone formation. The condition is often asymptomatic until a traumatic injury results in a fracture, most commonly involving the hip, distal radius, or vertebrae. Classically, serum calcium, vitamin D, and magnesium concentrations are within the reference ranges; however, calcium handling in the bloodstream is key in the pathogenesis of osteoporosis. Hypocalcemia and hypovitaminosis D both lead to increased concentrations of parathyroid hormone (PTH), which results in increased osteoclast activity and bone resorption. Low concentrations of vitamin D are also associated with increased concentrations of PTH even when serum calcium is within the reference range. The diagnosis of osteoporosis is made based on DEXA scan once the bone density falls below 2.5 standard deviations of the mean for a young adult. Treatment includes correcting any modifiable risk factors, supplementing calcium and vitamin D, weight-bearing exercise therapy, and the use of osteoclast inhibitors (e.g., bisphosphonates)."
          }
        ],
        "answer": 4,
        "explain": [
          "Osteoporosis occurs because of the loss of bone mineral density.",
          "The condition results from the interplay of three possible mechanisms: failure to achieve peak bone density, increased bone resorption, and decreased new bone formation.",
          "The condition is often asymptomatic until a traumatic injury results in a fracture, most commonly involving the hip, distal radius, or vertebrae.",
          "Classically, serum calcium, vitamin D, and magnesium concentrations are within the reference ranges; however, calcium handling in the bloodstream is key in the pathogenesis of osteoporosis.",
          "Hypocalcemia and hypovitaminosis D both lead to increased concentrations of parathyroid hormone (PTH), which results in increased osteoclast activity and bone resorption.",
          "Low concentrations of vitamin D are also associated with increased concentrations of PTH even when serum calcium is within the reference range.",
          "The diagnosis of osteoporosis is made based on DEXA scan once the bone density falls below 2.5 standard deviations of the mean for a young adult.",
          "Treatment includes correcting any modifiable risk factors, supplementing calcium and vitamin D, weight-bearing exercise therapy, and the use of osteoclast inhibitors (e.g., bisphosphonates)."
        ],
        "takeaway": "Osteoporotic fractures with normal calcium but low 25-hydroxyvitamin D → increased PTH (secondary hyperparathyroidism).",
        "concept": "**Vitamin D deficiency.** Less calcium is absorbed, so PTH rises to hold serum calcium normal, and bone is resorbed. Replete vitamin D and calcium and treat osteoporosis (bisphosphonates)."
      },
      {
        "id": "cms-surg5-36",
        "topic": "Cardiac surgery / Bicuspid aortic valve",
        "stem": "A 25-year-old man comes for a routine health maintenance examination. A harsh systolic murmur is heard. Examination shows no other abnormalities. Echocardiography shows a bicuspid aortic valve.",
        "ask": "This patient is at increased risk for aortic stenosis as a result of which of the following?",
        "options": [
          {
            "t": "Calcification of the valve",
            "why": "Calcification of the valve is a pathologic consequence of mechanical stresses on heart valves and results from repetitive microtrauma from the opening and closing of valve leaflets with associated chronic inflammation. Many people will develop some degree of valve stenosis because of chronic inflammation with resultant calcification and fibrosis over time, with the aortic valve most commonly affected. Structural abnormalities of the valve, such as a bicuspid aortic valve, alter the biomechanics of valve opening and closing, which increases the likelihood of earlier calcification and resultant stenosis because of increased mechanical trauma. Congenital bicuspid aortic valve classically presents with early signs and symptoms of aortic stenosis and left-sided diastolic heart failure. Patients may report fatigue, shortness of breath, cough, diminished exercise tolerance, or syncope with exertion. Examination findings include a crescendo-decrescendo systolic murmur heard best at the upper right sternal border, and pulsus parvus et tardus (weak and delayed) may be noted on examination of peripheral pulses. Because of the chronic increased afterload from a fixed obstruction by the valve, left ventricular hypertrophy and resultant diastolic dysfunction can occur. If early aortic stenosis occurs, the patient may be a candidate for aortic valve replacement."
          },
          {
            "t": "Formation of atherosclerotic plaque",
            "why": "Formation of atherosclerotic plaque (Choice B) describes the principal risk factor for coronary artery disease, cerebrovascular accidents, and peripheral artery disease. The presence of a plaque within the arterial wall acts as a nidus for thrombus formation when the plaque ruptures. This does not play a role in the development of aortic stenosis."
          },
          {
            "t": "Rupture of the chordae tendineae",
            "why": "Rupture of the chordae tendineae (Choice C) may occur following a myocardial infarction. It typically leads to acute valvular regurgitation and is classically associated with acute pulmonary edema from mitral regurgitation."
          },
          {
            "t": "Streptococcal infection",
            "why": "Streptococcal infection (Choice D) is associated with rheumatic heart disease, which results in inflammation of the valves of the heart, most commonly the mitral and aortic valves. This may present with acute regurgitant murmurs and chronically can result in stenosis. This patient's bicuspid aortic valve is his main risk factor for early-onset aortic stenosis."
          },
          {
            "t": "Thrombus deposition on the valve",
            "why": "Thrombus deposition on the valve (Choice E) is commonly seen in cases of mechanical valve replacement with subtherapeutic anticoagulation. The nonendothelialized valve surface acts as a nidus for thrombus formation."
          }
        ],
        "answer": 0,
        "explain": [
          "Calcification of the valve is a pathologic consequence of mechanical stresses on heart valves and results from repetitive microtrauma from the opening and closing of valve leaflets with associated chronic inflammation.",
          "Many people will develop some degree of valve stenosis because of chronic inflammation with resultant calcification and fibrosis over time, with the aortic valve most commonly affected.",
          "Structural abnormalities of the valve, such as a bicuspid aortic valve, alter the biomechanics of valve opening and closing, which increases the likelihood of earlier calcification and resultant stenosis because of increased mechanical trauma.",
          "Congenital bicuspid aortic valve classically presents with early signs and symptoms of aortic stenosis and left-sided diastolic heart failure.",
          "Patients may report fatigue, shortness of breath, cough, diminished exercise tolerance, or syncope with exertion.",
          "Examination findings include a crescendo-decrescendo systolic murmur heard best at the upper right sternal border, and pulsus parvus et tardus (weak and delayed) may be noted on examination of peripheral pulses.",
          "Because of the chronic increased afterload from a fixed obstruction by the valve, left ventricular hypertrophy and resultant diastolic dysfunction can occur.",
          "If early aortic stenosis occurs, the patient may be a candidate for aortic valve replacement."
        ],
        "takeaway": "Bicuspid aortic valve → early calcification and aortic stenosis.",
        "concept": "**Bicuspid aortic valve.** Abnormal leaflet mechanics speed up degenerative calcification, so stenosis appears in the 40s to 60s rather than the 70s and later. It is also linked to aortic dilation and coarctation."
      },
      {
        "id": "cms-surg5-37",
        "topic": "Neurotrauma / Cushing reflex",
        "stem": "An 18-year-old woman is brought to the emergency department 20 minutes after she sustained severe head injuries in a high-speed motor vehicle collision in which she was the unrestrained driver. Paramedics report finding a bottle of amphetamines inside the patient's vehicle. On arrival, her Glasgow Coma Scale score is 6, and she is immediately intubated. Her pulse is 50/min, and blood pressure is 180/90 mm Hg. Examination shows numerous ecchymoses; lacerations over the face, trunk, and upper extremities; and right-sided hemotympanum. There are obvious facial fractures. Except for an abrasion over the right upper quadrant, abdominal examination shows no abnormalities.",
        "ask": "Which of the following is the most likely explanation for this patient's increased blood pressure?",
        "options": [
          {
            "t": "Acute renal artery dissection",
            "why": "Acute renal artery dissection (Choice A) can cause secondary hypertension from activation of the renin-angiotensin-aldosterone system, though clinical evidence including thoracoabdominal trauma, flank bruising, or a bruit may be present. Bradycardia and head trauma with signs of a basilar skull fracture (hemotympanum) are more suggestive of intracranial bleeding."
          },
          {
            "t": "Amphetamine intoxication",
            "why": "Amphetamine intoxication (Choice B) and increased serum catecholamine concentration (Choice E) present with signs of sympathomimetic toxicity including hypertension, tachycardia, tachypnea, diaphoresis, and dilated pupils."
          },
          {
            "t": "Decreased minute ventilation",
            "why": "Decreased minute ventilation (Choice C) does not generally have a direct causal relationship with mean arterial pressure; however, it can be associated with increased intracranial pressure through respiratory acidosis inducing cerebral vasodilation."
          },
          {
            "t": "Increased intracranial pressure",
            "why": "The Cushing reflex presents with systemic hypertension, bradycardia, and irregular respirations. It is observed during periods of increased intracranial pressure, often in the setting of impending herniation. As intracranial pressure rises, often because of intracranial bleeding (e.g., traumatic epidural or subdural hematoma) and/or cerebral edema, mean arterial pressure rises to maintain cerebral perfusion pressure. In response to rising mean arterial pressure, carotid baroreceptors trigger reflex bradycardia as an autoregulatory response. Irregular respirations occur because of compression of the pons and medulla, which control autonomic respiratory rate and pattern. The presence of the Cushing reflex suggests increased intracranial pressure in extremis and constitutes a neurosurgical emergency. Immediate treatment to decrease intracranial pressure is required, including administration of mannitol, hypertonic saline, hyperventilation, and elevation of the head of the bed with emergent decompressive surgery."
          },
          {
            "t": "Increased serum catecholamine concentration",
            "why": "Amphetamine intoxication (Choice B) and increased serum catecholamine concentration (Choice E) present with signs of sympathomimetic toxicity including hypertension, tachycardia, tachypnea, diaphoresis, and dilated pupils."
          },
          {
            "t": "Pain response related to the fractures",
            "why": "Pain response related to the fractures (Choice F) is variably associated with signs of sympathetic or parasympathetic stimulus, which would include hypertension and tachycardia in the setting of increased sympathetic stimulus, or bradycardia and hypotension in the event of a vagal response to pain."
          }
        ],
        "answer": 3,
        "explain": [
          "The Cushing reflex presents with systemic hypertension, bradycardia, and irregular respirations.",
          "It is observed during periods of increased intracranial pressure, often in the setting of impending herniation.",
          "As intracranial pressure rises, often because of intracranial bleeding (e.g., traumatic epidural or subdural hematoma) and/or cerebral edema, mean arterial pressure rises to maintain cerebral perfusion pressure.",
          "In response to rising mean arterial pressure, carotid baroreceptors trigger reflex bradycardia as an autoregulatory response.",
          "Irregular respirations occur because of compression of the pons and medulla, which control autonomic respiratory rate and pattern.",
          "The presence of the Cushing reflex suggests increased intracranial pressure in extremis and constitutes a neurosurgical emergency.",
          "Immediate treatment to decrease intracranial pressure is required, including administration of mannitol, hypertonic saline, hyperventilation, and elevation of the head of the bed with emergent decompressive surgery."
        ],
        "takeaway": "Severe head injury with hypertension, bradycardia and a low GCS → raised intracranial pressure (Cushing reflex).",
        "concept": "**Cushing triad.** Hypertension, bradycardia and irregular breathing mean high ICP and impending herniation. Stimulant intoxication or pain would cause tachycardia, not bradycardia."
      },
      {
        "id": "cms-surg5-38",
        "topic": "Vascular / Intermittent claudication",
        "stem": "A 55-year-old man comes to the physician's office because of claudication. He smokes two packs of cigarettes per day and has no history of diabetes mellitus. The femoral pulses are palpable bilaterally, and distal pulses are absent. Capillary refill in both feet is less than 5 seconds. Ankle-arm indices are 0.75 on the right and 0.60 on the left.",
        "ask": "In addition to recommending that he quit smoking, which of the following is the most appropriate initial step in patient care?",
        "options": [
          {
            "t": "Balloon angioplasty",
            "why": "Balloon angioplasty (Choice A) and femoropopliteal bypass (Choice B) are both invasive options that should be reserved for when noninvasive therapy is no longer sufficient."
          },
          {
            "t": "Femoropopliteal bypass",
            "why": "Balloon angioplasty (Choice A) and femoropopliteal bypass (Choice B) are both invasive options that should be reserved for when noninvasive therapy is no longer sufficient."
          },
          {
            "t": "Sympathectomy",
            "why": "Sympathectomy (Choice C) refers to the removal of a sympathetic nerve root and is often used in hyperhidrosis, reflex sympathetic dystrophy, and Raynaud disease. The disease cause of claudication is generally not because of sympathetically mediated vasoconstriction, and sympathectomy does not generally play a role in treatment."
          },
          {
            "t": "Vasodilator therapy",
            "why": "Vasodilator therapy (Choice D) (e.g., cilostazol) may have a role in treating this patient's claudication, but it will not promote collateral vascularization which improves long-term symptoms. Because of this, initial treatment with a regimented exercise program is recommended."
          },
          {
            "t": "Prescription for an exercise program",
            "why": "Prescription for an exercise program is the most appropriate initial step in management for this patient. Leg pain that occurs following exertion and improves with rest is known as claudication and indicates the presence of peripheral vascular disease. Claudication results from increased physiologic demand of the skeletal musculature for oxygen, which cannot be met because of the fixed obstruction to flow of stenotic arteries. As demand falls during rest, the pain typically improves. Peripheral vascular disease is common among older men who smoke cigarettes and have a history of hypertension, diabetes mellitus, or hyperlipidemia. Active exercise improves collateral vascularization, which allows for improved arterial oxygenated blood flow to the skeletal musculature and is the best initial step in treatment along with the mitigation of risk factors. Additional therapeutic options include cilostazol and surgical revascularization (e.g., bypass, stenting), which can be employed following exercise therapy."
          }
        ],
        "answer": 4,
        "explain": [
          "Prescription for an exercise program is the most appropriate initial step in management for this patient.",
          "Leg pain that occurs following exertion and improves with rest is known as claudication and indicates the presence of peripheral vascular disease.",
          "Claudication results from increased physiologic demand of the skeletal musculature for oxygen, which cannot be met because of the fixed obstruction to flow of stenotic arteries.",
          "As demand falls during rest, the pain typically improves.",
          "Peripheral vascular disease is common among older men who smoke cigarettes and have a history of hypertension, diabetes mellitus, or hyperlipidemia.",
          "Active exercise improves collateral vascularization, which allows for improved arterial oxygenated blood flow to the skeletal musculature and is the best initial step in treatment along with the mitigation of risk factors.",
          "Additional therapeutic options include cilostazol and surgical revascularization (e.g., bypass, stenting), which can be employed following exercise therapy."
        ],
        "takeaway": "Claudication with an ABI of 0.6–0.75 and no rest pain or tissue loss → stop smoking and a supervised exercise program first.",
        "concept": "**Claudication treatment.** Start with risk-factor control (smoking cessation, statin, antiplatelet) and supervised walking, plus cilostazol if needed. Revascularization is for lifestyle-limiting symptoms despite this, rest pain or tissue loss."
      },
      {
        "id": "cms-surg5-39",
        "topic": "Endocrine surgery / Medullary thyroid carcinoma",
        "stem": "A 51-year-old man comes to the physician 10 days after discovering a nontender mass in his neck. His father and two older brothers were diagnosed with thyroid cancer at the ages of 46, 46, and 49 years, respectively. Examination shows a 2-cm nodule in the right lobe of the thyroid gland. A 1-cm, firm, nontender lymph node is palpable in the anterior cervical chain.",
        "ask": "Which of the following is the most likely diagnosis?",
        "options": [
          {
            "t": "Anaplastic carcinoma",
            "why": "Anaplastic carcinoma (Choice A) is a rare, aggressive thyroid malignancy that invades local structures such as the esophagus and trachea. It generally only occurs in older persons and carries a poor prognosis. On examination, a \"hard, woody mass\" may be palpable along with symptoms of dysphagia or hoarseness."
          },
          {
            "t": "Follicular carcinoma",
            "why": "Follicular carcinoma (Choice B) also presents with a thyroid nodule and is the second most common thyroid malignancy after papillary carcinoma. It is diagnosed on biopsy, as the neoplastic cells are noted to invade the surrounding capsule, which differentiates it from a benign follicular adenoma. It typically carries a good prognosis."
          },
          {
            "t": "Hurthle cell adenoma",
            "why": "Hurthle cell adenoma (Choice C) is a less common type of benign thyroid adenoma arising from Hurthle cells. It most commonly occurs in older females."
          },
          {
            "t": "Medullary carcinoma",
            "why": "Medullary thyroid carcinoma arises from parafollicular C cells and produces calcitonin. It often arises insidiously and is typically asymptomatic until a nodule is of palpable size. Symptoms of hypocalcemia may be present if severe. It is associated with multiple endocrine neoplasia (MEN), types 2A and 2B; as a result, familial association is common. It can spread hematogenously or lymphatically. Diagnosis occurs through thyroid ultrasonography and biopsy. Treatment includes thyroidectomy and chemoradiation. As well, additional neoplasms of MEN, types 2A/B should also be investigated such as pheochromocytoma and parathyroid adenoma."
          },
          {
            "t": "Papillary carcinoma",
            "why": "Papillary carcinoma (Choice E) is the most common type of thyroid cancer and carries an excellent prognosis. It typically demonstrates empty-appearing nuclei with central clearing, nuclear grooves, and psammoma bodies on histology. Early radiation exposure in childhood is a risk factor."
          }
        ],
        "answer": 3,
        "explain": [
          "Medullary thyroid carcinoma arises from parafollicular C cells and produces calcitonin.",
          "It often arises insidiously and is typically asymptomatic until a nodule is of palpable size.",
          "Symptoms of hypocalcemia may be present if severe.",
          "It is associated with multiple endocrine neoplasia (MEN), types 2A and 2B; as a result, familial association is common.",
          "It can spread hematogenously or lymphatically.",
          "Diagnosis occurs through thyroid ultrasonography and biopsy.",
          "Treatment includes thyroidectomy and chemoradiation.",
          "As well, additional neoplasms of MEN, types 2A/B should also be investigated such as pheochromocytoma and parathyroid adenoma."
        ],
        "takeaway": "Thyroid nodule with a cervical node and several first-degree relatives with thyroid cancer → medullary thyroid carcinoma (familial MTC/MEN 2).",
        "concept": "**Medullary thyroid carcinoma.** Arises from calcitonin-making C cells; about a quarter are hereditary (RET mutation, MEN 2A/2B). Exclude pheochromocytoma before thyroidectomy and screen relatives for RET."
      },
      {
        "id": "cms-surg5-40",
        "topic": "Hepatology / Spontaneous bacterial peritonitis",
        "stem": "A 52-year-old man is brought to the emergency department by his wife because he has been excessively sleepy for the past 2 days. He was hospitalized 3 weeks ago for an episode of acute pancreatitis. He has a long-standing history of alcoholism but has abstained for 8 weeks. He appears lethargic and does not respond to questions. His temperature is 38.4°C (101.1 °F). Examination shows severe jaundice and peripheral muscle wasting. There are spider angiomata across the neck. Abdominal examination shows distention and a fluid wave; tenderness cannot be assessed because of his somnolence. Laboratory studies show:",
        "labs": [
          [
            "Leukocyte count",
            "11,500/mm³",
            0
          ],
          [
            "Prothrombin time",
            "17 sec (INR 1.4)",
            0
          ],
          [
            "Serum",
            "",
            0
          ],
          [
            "Urea nitrogen",
            "60 mg/dL",
            1
          ],
          [
            "Creatinine",
            "2.6 mg/dL",
            1
          ],
          [
            "Albumin",
            "2.0 g/dL",
            1
          ],
          [
            "Alkaline phosphatase",
            "182 U/L",
            1
          ],
          [
            "AST",
            "56 U/L",
            1
          ],
          [
            "ALT",
            "94 U/L",
            1
          ]
        ],
        "ask": "Which of the following is the most appropriate next step in management?",
        "options": [
          {
            "t": "Abdominal ultrasonography",
            "why": "Abdominal ultrasonography (Choice A) may provide detail as to the presence of ascites and the structural character of the liver. However, in cases with clear signs of liver failure and evidence of ascites on examination, it would delay sampling of the ascites fluid and administration of antibiotics."
          },
          {
            "t": "Administration of vitamin B12 (cyanocobalamin) and folic acid",
            "why": "Administration of vitamin B12 (cyanocobalamin) and folic acid (Choice B) is important in the repletion of deficient cofactors and coenzymes as a result of the patient's chronic malnutrition. However, such repletion should follow addressing more immediate infectious concerns from SBP."
          },
          {
            "t": "Endoscopic retrograde cholangiopancreatography",
            "why": "Endoscopic retrograde cholangiopancreatography (Choice C) is a diagnostic and potentially therapeutic intervention for the evaluation of the anatomy and patency of the hepatobiliary tree. It does not have an immediate role in the management of SBP."
          },
          {
            "t": "Hemodialysis",
            "why": "Hemodialysis (Choice D) is appropriate in cases of end-stage kidney disease or in emergent cases of acute kidney injury, severe acidosis, electrolyte derangements, toxic ingestions, fluid overload, or uremia. It does not have an immediate role in the management of SBP unless severe hepatorenal syndrome is concomitantly present."
          },
          {
            "t": "Paracentesis",
            "why": "Spontaneous bacterial peritonitis (SBP) occurs most frequently in cirrhotic states, although it can occur in any setting causing ascites. SBP describes an infection within ascitic fluid in the peritoneal cavity, most often from translocated enteric flora such as Escherichia coli. The classic presentation includes fever along with diffuse abdominal pain and tenderness in a patient with ascites. If there is clinical concern for SBP, the ascites fluid should be sampled through a paracentesis. Laboratory analysis of the ascitic fluid should include Gram stain, culture, and cell counts. A total leukocyte count of greater than 1000/mm³ or greater than 250 neutrophils/mm³ is generally diagnostic of SBP since culture results are variably positive. Antibiotics with gram-negative rod coverage (e.g., third-generation cephalosporins) are considered first-line."
          }
        ],
        "answer": 4,
        "explain": [
          "Spontaneous bacterial peritonitis (SBP) occurs most frequently in cirrhotic states, although it can occur in any setting causing ascites.",
          "SBP describes an infection within ascitic fluid in the peritoneal cavity, most often from translocated enteric flora such as Escherichia coli.",
          "The classic presentation includes fever along with diffuse abdominal pain and tenderness in a patient with ascites.",
          "If there is clinical concern for SBP, the ascites fluid should be sampled through a paracentesis.",
          "Laboratory analysis of the ascitic fluid should include Gram stain, culture, and cell counts.",
          "A total leukocyte count of greater than 1000/mm³ or greater than 250 neutrophils/mm³ is generally diagnostic of SBP since culture results are variably positive.",
          "Antibiotics with gram-negative rod coverage (e.g., third-generation cephalosporins) are considered first-line."
        ],
        "takeaway": "Cirrhotic patient with ascites, fever and new confusion → diagnostic paracentesis for spontaneous bacterial peritonitis.",
        "concept": "**Spontaneous bacterial peritonitis.** Any patient with ascites and fever, pain, encephalopathy or worsening kidney function needs a diagnostic tap; ascitic neutrophils ≥250/mm³ confirm it. Treat with a third-generation cephalosporin plus albumin."
      },
      {
        "id": "cms-surg5-41",
        "topic": "Hepatobiliary / Hemobilia",
        "stem": "One week after undergoing laparotomy for a gunshot wound to the right upper quadrant of the abdomen, a 35-year-old man has increasing jaundice and hematemesis. His total serum bilirubin concentration is 8.0 mg/dL. During laparotomy, a through-and-through injury to the right lobe of the liver was found. The entrance and exit wounds of the liver were oversewn with liver sutures. No drain was placed. Upper gastrointestinal endoscopy now shows clots and blood in the duodenum, but no active site of bleeding is identified. Two units of packed red blood cells are administered.",
        "ask": "Which of the following is the most likely diagnosis?",
        "options": [
          {
            "t": "Duodenal ulcer",
            "why": "Duodenal ulcer (Choice A) and gastric ulcer (Choice C) classically present with worsening abdominal pain related to the consumption (gastric) or lack of consumption (duodenal) of food. Complications include perforation, stricture formation, and upper gastrointestinal bleeding, which can present with either melena or hematochezia depending on the rate of hemorrhage. Ulcers are visualized as erythematous discontinuities in the mucosa on upper endoscopy."
          },
          {
            "t": "Esophageal varices",
            "why": "Esophageal varices (Choice B) result from chronic portal hypertension and most commonly occur in the setting of alcoholic cirrhosis. Varices are typically seen as dilated submucosal blood vessels in the distal esophagus on upper endoscopy."
          },
          {
            "t": "Gastric ulcer",
            "why": "Duodenal ulcer (Choice A) and gastric ulcer (Choice C) classically present with worsening abdominal pain related to the consumption (gastric) or lack of consumption (duodenal) of food. Complications include perforation, stricture formation, and upper gastrointestinal bleeding, which can present with either melena or hematochezia depending on the rate of hemorrhage. Ulcers are visualized as erythematous discontinuities in the mucosa on upper endoscopy."
          },
          {
            "t": "Gastritis",
            "why": "Gastritis (Choice D) presents with abdominal pain, nausea, hematemesis, or melena, and often results from the use of nonsteroidal anti-inflammatory drugs, cigarette smoking, or alcohol consumption. It presents as diffuse or patchy regions of erythematous mucosa on upper endoscopy."
          },
          {
            "t": "Hematobilia",
            "why": "A liver injury from penetrating trauma can disrupt normal hepatic parenchyma and stroma, including bile ducts, hepatic arteries and veins, and the portal veins. If a drain is not placed into the liver during repair, hematomas can accumulate or drain into the biliary system, and ongoing bleeding may not be immediately detected. Blood in the duodenum without a clear source in the setting of a liver injury is consistent with a diagnosis of hematobilia, in which blood from a hepatic source drains into the biliary tree and through the sphincter of Oddi into the duodenum. An arteriovenous fistula involving the bile ducts must also be considered and repaired if present."
          }
        ],
        "answer": 4,
        "explain": [
          "A liver injury from penetrating trauma can disrupt normal hepatic parenchyma and stroma, including bile ducts, hepatic arteries and veins, and the portal veins.",
          "If a drain is not placed into the liver during repair, hematomas can accumulate or drain into the biliary system, and ongoing bleeding may not be immediately detected.",
          "Blood in the duodenum without a clear source in the setting of a liver injury is consistent with a diagnosis of hematobilia, in which blood from a hepatic source drains into the biliary tree and through the sphincter of Oddi into the duodenum.",
          "An arteriovenous fistula involving the bile ducts must also be considered and repaired if present."
        ],
        "takeaway": "Liver injury followed by upper GI bleeding, jaundice and blood in the duodenum without a mucosal source → hemobilia.",
        "concept": "**Hemobilia.** Bleeding from a hepatic artery into the bile ducts after liver trauma, biopsy or surgery; classic triad is RUQ pain, jaundice and upper GI bleeding. Angiographic embolization is the usual treatment."
      },
      {
        "id": "cms-surg5-42",
        "topic": "Pancreas / Exocrine insufficiency",
        "stem": "A 57-year-old man comes to the physician because of a 4-week history of mild abdominal cramps, foul-smelling stools, and intermittent diarrhea after meals. He underwent distal pancreatectomy for pancreatitis and chronic pain 3 months ago. He has a history of major depressive disorder and alcoholism; he has not had a drink for the past year. His medications are esomeprazole, sertraline, and vitamin B complex supplement. He has not had any recent changes to his diet. Vital signs are within normal limits. The abdomen is flat and nontender; bowel sounds are hyperactive and high pitched. Laboratory studies show:",
        "labs": [
          [
            "Hematocrit",
            "43%",
            0
          ],
          [
            "Leukocyte count",
            "12,500/mm³",
            0
          ],
          [
            "Serum",
            "",
            0
          ],
          [
            "Amylase activity",
            "90 U/L",
            1
          ],
          [
            "Lipase activity",
            "100 U/L",
            1
          ]
        ],
        "ask": "Which of the following is the most appropriate pharmacotherapy?",
        "options": [
          {
            "t": "Cholestyramine",
            "why": "Cholestyramine (Choice A) is used in the management of hyperlipidemia to decrease serum concentrations of LDL-cholesterol."
          },
          {
            "t": "Dicyclomine",
            "why": "Dicyclomine (Choice B) is an antispasmodic and diphenoxylate (Choice C) slows gut motility. Both are used in the management of irritable bowel syndrome. They do not play a role in the treatment of pancreatic insufficiency."
          },
          {
            "t": "Diphenoxylate",
            "why": "Dicyclomine (Choice B) is an antispasmodic and diphenoxylate (Choice C) slows gut motility. Both are used in the management of irritable bowel syndrome. They do not play a role in the treatment of pancreatic insufficiency."
          },
          {
            "t": "Metronidazole",
            "why": "Metronidazole (Choice D) is an antibiotic used in the management of anaerobic infections, notably Clostridioides difficile (formerly Clostridium difficile) and Giardia Jamblia."
          },
          {
            "t": "Pancrelipase",
            "why": "Exocrine and endocrine pancreatic insufficiency are associated with chronic pancreatitis and result from repeated episodes of acute pancreatitis leading to the destruction of acinar and islet cells. The loss of acinar and islet parenchyma can be further exacerbated if a distal pancreatectomy is performed to control symptoms or manage complications of chronic pancreatitis. The exocrine pancreas produces digestive enzymes, the absence of which leads to malnutrition (e.g., cachexia, muscle wasting), weight loss, vitamin deficiencies, and frequent, loose, foul-smelling, sometimes oily stools (steatorrhea). The diagnosis of pancreatic insufficiency is through clinical history, imaging, and biopsy. Exocrine pancreatic insufficiency is treated with oral pancreatic enzyme replacement such as pancrelipase. Endocrine pancreatic insufficiency, if present, typically results in diabetes mellitus, which requires insulin replacement therapy. Any modifiable inciting causes of pancreatitis (e.g., gallstones, alcohol use disorder, hypertriglyceridemia, hypercalcemia) should be mitigated to delay disease progression and preserve remaining native pancreatic function."
          }
        ],
        "answer": 4,
        "explain": [
          "Exocrine and endocrine pancreatic insufficiency are associated with chronic pancreatitis and result from repeated episodes of acute pancreatitis leading to the destruction of acinar and islet cells.",
          "The loss of acinar and islet parenchyma can be further exacerbated if a distal pancreatectomy is performed to control symptoms or manage complications of chronic pancreatitis.",
          "The exocrine pancreas produces digestive enzymes, the absence of which leads to malnutrition (e.g., cachexia, muscle wasting), weight loss, vitamin deficiencies, and frequent, loose, foul-smelling, sometimes oily stools (steatorrhea).",
          "The diagnosis of pancreatic insufficiency is through clinical history, imaging, and biopsy.",
          "Exocrine pancreatic insufficiency is treated with oral pancreatic enzyme replacement such as pancrelipase.",
          "Endocrine pancreatic insufficiency, if present, typically results in diabetes mellitus, which requires insulin replacement therapy.",
          "Any modifiable inciting causes of pancreatitis (e.g., gallstones, alcohol use disorder, hypertriglyceridemia, hypercalcemia) should be mitigated to delay disease progression and preserve remaining native pancreatic function."
        ],
        "takeaway": "Foul-smelling, fatty diarrhea after distal pancreatectomy for chronic pancreatitis → pancreatic enzyme replacement (pancrelipase).",
        "concept": "**Exocrine pancreatic insufficiency.** Loss of acinar tissue causes steatorrhea and fat-soluble vitamin deficiency once over 90% of function is gone. Give pancreatic enzymes with meals; watch for diabetes from islet loss."
      },
      {
        "id": "cms-surg5-43",
        "topic": "Anesthesia / Methemoglobinemia",
        "stem": "A 57-year-old woman is undergoing elective endoscopic retrograde cholangiopancreatography with 20% benzocaine spray for analgesia and intravenous meperidine and midazolam for sedation. She is receiving 100% oxygen (5 L/min) by nasal cannula. Ten minutes after initiation of the procedure, she becomes mildly confused and cyanotic. She does not have chest or abdominal pain. She has a 5-year history of type 2 diabetes mellitus controlled with metformin. She had a myocardial infarction and coronary artery bypass grafting 3 years ago and has not had cardiac symptoms since then. Laparoscopic cholecystectomy was performed 1 year ago; abdominal ultrasonography 2 weeks ago showed a dilated common bile duct with retained calculi. She has smoked one pack of cigarettes daily for 40 years. Her pulse is 106/min, respirations are 30/min, and blood pressure is 116/78 mm Hg. Pulse oximetry shows a decrease in oxygen saturation from 99% to 84% during the past 10 minutes; oxygen saturation improves significantly with 40% oxygen by face mask. A few crackles are heard at the lung bases. Laboratory studies show:",
        "labs": [
          [
            "Hemoglobin",
            "",
            0
          ],
          [
            "Methemoglobin",
            "41% (N≤1.5)",
            1
          ],
          [
            "Carboxyhemoglobin",
            "2% (N≤5)",
            1
          ],
          [
            "Arterial blood gas analysis",
            "",
            0
          ],
          [
            "Pco₂",
            "43 mm Hg",
            1
          ],
          [
            "Po₂",
            "282 mm Hg",
            1
          ],
          [
            "O₂ saturation",
            "99%",
            1
          ]
        ],
        "ask": "Which of the following is the most appropriate next step in management?",
        "options": [
          {
            "t": "Administration of 100% oxygen by nonrebreather face mask",
            "why": "Administration of 100% oxygen by nonrebreather face mask (Choice A) is an acceptable strategy for supplemental oxygenation in cases of methemoglobinemia; however, this patient is already receiving oxygen by face mask, and the arterial blood gas analysis demonstrates appropriate partial pressure of oxygen in the bloodstream. Additional supplemental oxygen would have no further clinical benefit to the patient."
          },
          {
            "t": "Hyperbaric oxygen therapy",
            "why": "Hyperbaric oxygen therapy (Choice B) is appropriate in cases of carbon monoxide poisoning leading to hypoxia and end-organ damage. Methemoglobinemia results from oxidation of heme, not from competitive binding by carbon monoxide. Reduction of heme and improved transport of oxygen would not be achieved through hyperbaric therapy."
          },
          {
            "t": "Exchange transfusion",
            "why": "Exchange transfusion (Choice C) can theoretically replace dysfunctional methemoglobin; however, the inciting factor may still be present within the patient, which could further convert replaced hemoglobin to methemoglobin, nullifying the value in any transfusion. Methylene blue is a safer and more effective treatment for methemoglobinemia."
          },
          {
            "t": "Intravenous administration of methylene blue",
            "why": "Methemoglobinemia occurs when an abnormal fraction of hemoglobin in the blood exists in the ferric (Fe³⁺) form (methemoglobin). Methemoglobin cannot effectively bind oxygen, which impairs tissue oxygen delivery. Most cases of methemoglobinemia are acquired, typically because of exposure to an oxidant stressor such as an anesthetic (e.g., benzocaine), nitrate, or dapsone. Symptoms include shortness of breath, fatigue, lethargy, light-headedness, and in severe cases, arrhythmia, seizure, and multisystem organ failure. Vital signs typically demonstrate reduced oxygen saturation, and examination may show cyanosis. Characteristically, blood appears darkened (\"chocolate-colored blood\") on gross visualization. Treatment includes supplemental oxygen plus intravenous administration of methylene blue, a reducing agent that donates electrons to heme. Reduction to the ferrous (Fe²⁺) form restores the ability of hemoglobin to bind, carry, and deliver oxygen to tissues."
          },
          {
            "t": "Mechanical ventilation",
            "why": "Mechanical ventilation (Choice E) is indicated in cases of hypoxemic or hypercapnic respiratory failure not responsive to noninvasive therapies. It is not appropriate in a patient who is awake and demonstrates intact airway protective reflexes, an unobstructed airway, and physiologically normal respiratory mechanics."
          }
        ],
        "answer": 3,
        "explain": [
          "Methemoglobinemia occurs when an abnormal fraction of hemoglobin in the blood exists in the ferric (Fe³⁺) form (methemoglobin).",
          "Methemoglobin cannot effectively bind oxygen, which impairs tissue oxygen delivery.",
          "Most cases of methemoglobinemia are acquired, typically because of exposure to an oxidant stressor such as an anesthetic (e.g., benzocaine), nitrate, or dapsone.",
          "Symptoms include shortness of breath, fatigue, lethargy, light-headedness, and in severe cases, arrhythmia, seizure, and multisystem organ failure.",
          "Vital signs typically demonstrate reduced oxygen saturation, and examination may show cyanosis.",
          "Characteristically, blood appears darkened (\"chocolate-colored blood\") on gross visualization.",
          "Treatment includes supplemental oxygen plus intravenous administration of methylene blue, a reducing agent that donates electrons to heme.",
          "Reduction to the ferrous (Fe²⁺) form restores the ability of hemoglobin to bind, carry, and deliver oxygen to tissues."
        ],
        "takeaway": "Cyanosis after benzocaine spray, a high Po₂ on the blood gas and methemoglobin 41% → IV methylene blue.",
        "concept": "**Methemoglobinemia.** Oxidant drugs (benzocaine, dapsone, nitrates) turn iron to the ferric form, which cannot carry oxygen. Pulse oximetry reads low while the blood gas Po₂ is normal or high; treat with methylene blue (not in G6PD deficiency)."
      },
      {
        "id": "cms-surg5-44",
        "topic": "Trauma / Hemorrhagic shock",
        "stem": "A 32-year-old man is brought to the emergency department 45 minutes after being involved in a motorcycle collision. On arrival, he is unconscious. His pulse is 132/min, respirations are 22/min, and blood pressure is 88/62 mm Hg. There are no visible external injuries. The pupils are 6 mm and sluggish. He moves his extremities in response to pain.",
        "ask": "Which of the following is the most likely cause of the hypotension?",
        "options": [
          {
            "t": "Aspiration",
            "why": "Aspiration (Choice A) results from the inhalation of liquid or semi-solid contents, often gastric contents, oral secretions, or blood. It presents with shortness of breath, cough, tachypnea, and hypoxia. Unless massive, it does not typically result in circulatory collapse."
          },
          {
            "t": "Cardiac contusion",
            "why": "Cardiac contusion (Choice B) is a potential complication of blunt chest trauma. It is often evidenced by external signs of chest trauma such as bruising, rib fractures, or sternal fractures."
          },
          {
            "t": "Hypovolemia",
            "why": "Blunt trauma with a moderate to high energy mechanism of injury is commonly associated with intracranial, intrathoracic, intra-abdominal, pelvic, and spinal injury. Shock (inadequate end-organ perfusion, typically marked by hypotension) is often classified by its cause. Cardiogenic, hypovolemic, obstructive, and distributive shock all present with distinctive features in the history and physical examination. Following trauma, hemorrhage, cardiac tamponade, tension pneumothorax, and spinal cord injury leading to loss of sympathetic tone are all common causes of shock. Internal exsanguination from injury to the great vessels, intercostal vessels, liver, spleen, or pelvic arteries is the leading cause of hypotension in traumatically injured persons, which results in hypovolemia."
          },
          {
            "t": "Neurogenic shock",
            "why": "Neurogenic shock (Choice D) is the result of a high cervical spinal cord injury (Choice E) and presents with bradycardia and hypotension."
          },
          {
            "t": "Spinal cord injury",
            "why": "Neurogenic shock (Choice D) is the result of a high cervical spinal cord injury (Choice E) and presents with bradycardia and hypotension."
          }
        ],
        "answer": 2,
        "explain": [
          "Blunt trauma with a moderate to high energy mechanism of injury is commonly associated with intracranial, intrathoracic, intra-abdominal, pelvic, and spinal injury.",
          "Shock (inadequate end-organ perfusion, typically marked by hypotension) is often classified by its cause.",
          "Cardiogenic, hypovolemic, obstructive, and distributive shock all present with distinctive features in the history and physical examination.",
          "Following trauma, hemorrhage, cardiac tamponade, tension pneumothorax, and spinal cord injury leading to loss of sympathetic tone are all common causes of shock.",
          "Internal exsanguination from injury to the great vessels, intercostal vessels, liver, spleen, or pelvic arteries is the leading cause of hypotension in traumatically injured persons, which results in hypovolemia."
        ],
        "takeaway": "Hypotension with tachycardia after major blunt trauma → hypovolemia from bleeding until proven otherwise.",
        "concept": "**Shock after trauma.** Hemorrhage is by far the commonest cause. Neurogenic shock gives hypotension with bradycardia and warm skin from a high cord injury, and an isolated head injury does not cause hypotension."
      },
      {
        "id": "cms-surg5-45",
        "topic": "Pediatric surgery / Infantile hemangioma",
        "stem": "A 10-month-old boy is brought to the physician for a follow-up examination. He has had a mass on the back of his neck that has been enlarging over the past 8 months. His growth and development are appropriate for age. A photograph of the mass is shown. Examination shows no other abnormalities.",
        "image": {
          "src": "/cms/surg5/q45.webp",
          "alt": "Infant with a large, raised, red lobulated mass on the back of the neck with a crusted, ulcerated center"
        },
        "ask": "Which of the following is the most likely explanation for these findings?",
        "options": [
          {
            "t": "Cephalocele",
            "why": "Cephalocele (Choice A) defines a protrusion of intracranial contents through a defect in the skull, typically covered by skin and dura. They do not classically appear vascular or expand with time."
          },
          {
            "t": "Fat necrosis",
            "why": "Fat necrosis (Choice B) generally results from a traumatic injury involving adipose tissue and appears erythematous, nodular, and often demonstrates calcifications on imaging. Lesions do not typically persist or expand over time."
          },
          {
            "t": "Lymphatic hypertrophy",
            "why": "Lymphatic hypertrophy (Choice C) presents with enlarged lymph nodes or lymphedema and characteristically presents without erythema, except in cases of lymphangitis or chronic dermatitis."
          },
          {
            "t": "Malignant transformation",
            "why": "Malignant transformation (Choice D) describes the conversion of a benign lesion to a state of malignancy with the potential for metastasis and invasion, which is rare in hemangiomas."
          },
          {
            "t": "Retention cyst",
            "why": "Retention cyst (Choice E) describes a benign lesion that arises when a gland is unable to excrete its product, for example, a mucous retention cyst in the oral cavity, or a sebaceous cyst of the skin. Their growth is typically slow and generally not accompanied by symptoms apart from the presence of the lesion."
          },
          {
            "t": "Vascular proliferation",
            "why": "Cavernous hemangioma is a benign vascular neoplasm that may expand, ulcerate, and bleed. If they are present within the central nervous system, seizures, intracranial bleeding, and neurologic deficits can occur. Cavernous hemangiomas are often congenital, and familial inheritance is possible. Imaging can be obtained if the lesion cannot be visualized externally, and to determine the depth and extent of involvement. Diagnosis is based on clinical appearance and imaging features; if there is still uncertainty about the diagnosis, biopsy is done. Treatment includes excision, though bleeding is a known complication. Observation is also appropriate for superficial, small lesions."
          }
        ],
        "answer": 5,
        "explain": [
          "Cavernous hemangioma is a benign vascular neoplasm that may expand, ulcerate, and bleed.",
          "If they are present within the central nervous system, seizures, intracranial bleeding, and neurologic deficits can occur.",
          "Cavernous hemangiomas are often congenital, and familial inheritance is possible.",
          "Imaging can be obtained if the lesion cannot be visualized externally, and to determine the depth and extent of involvement.",
          "Diagnosis is based on clinical appearance and imaging features; if there is still uncertainty about the diagnosis, biopsy is done.",
          "Treatment includes excision, though bleeding is a known complication.",
          "Observation is also appropriate for superficial, small lesions."
        ],
        "takeaway": "Red, raised, growing mass in an infant that has enlarged over months → vascular proliferation (hemangioma).",
        "concept": "**Infantile hemangioma.** A benign endothelial proliferation that appears after birth, grows for months, then slowly involutes. Ulcerated, large or vision- or airway-threatening lesions are treated, first-line with propranolol."
      },
      {
        "id": "cms-surg5-46",
        "topic": "GI bleeding / Resuscitation",
        "stem": "A 62-year-old man with alcoholism comes to the emergency department because he has vomited bright red blood three times during the past 6 hours. His pulse is 130/min, and blood pressure is 90/40 mm Hg. He becomes dizzy when he sits up. Abdominal examination shows marked distention, shifting dullness, and a fluid wave. Upper endoscopy shows esophageal varices and an ulcer with a blood clot on a visible vessel located on the posterior wall of the first part of the duodenum.",
        "ask": "Which of the following is the most appropriate next step?",
        "options": [
          {
            "t": "Intravenous administration of ADH (vasopressin)",
            "why": "Intravenous administration of ADH (vasopressin) (Choice A) would not take the place of immediate fluid resuscitation and blood transfusion in a patient with blood loss, tachycardia, and hypotension. It no longer has a recognized role in the immediate management of gastritis or peptic ulcer disease."
          },
          {
            "t": "Intravenous administration of esmolol",
            "why": "Intravenous administration of esmolol (Choice B) may worsen the hemodynamics of a patient with hemorrhagic shock and is contraindicated, as it blocks betα-adrenergic receptors resulting in decreased heart rate and myocardial contractility, which in turn decreases cardiac output. In cases of hemorrhagic shock, mean arterial pressure is maintained by systemic vascular resistance and heart rate; stroke volume is often dramatically diminished because of low preload in the setting of blood loss."
          },
          {
            "t": "Intravenous fluid therapy and blood transfusion",
            "why": "Tachycardia and hypotension in the setting of gastrointestinal bleeding is diagnostic of decompensated hemorrhagic shock, for which the appropriate immediate treatment includes intravenous fluid therapy and blood transfusion, regardless of the underlying cause of blood loss. Alcohol use disorder promotes the formation of gastric and duodenal ulcers through mucosal irritation and gastritis. If an ulcer erodes through the mucosa and submucosa, marked bleeding can occur from the underlying vessels. Posterior duodenal ulcers are often associated with erosion into the gastroduodenal artery. If bleeding is not promptly addressed with fluid resuscitation, blood transfusion, and endoscopic or surgical control, rapid exsanguination and death can result. Treatment should also include administration of an intravenous proton pump inhibitor."
          },
          {
            "t": "Endoscopic-guided sclerosis of the esophageal varices",
            "why": "Endoscopic-guided sclerosis of the esophageal varices (Choice D) is incorrect, as the patient's hemorrhagic shock is secondary to a bleeding duodenal ulcer, not esophageal varices. Any active variceal bleeding would have been noted during the upper endoscopy."
          },
          {
            "t": "Placement of a transjugular intrahepatic portal shunt",
            "why": "Placement of a transjugular intrahepatic portal shunt (Choice E) is used in the prevention of variceal bleeding by decreasing portal venous pressure. It does not have an immediate role in the management of a bleeding duodenal ulcer."
          }
        ],
        "answer": 2,
        "explain": [
          "Tachycardia and hypotension in the setting of gastrointestinal bleeding is diagnostic of decompensated hemorrhagic shock, for which the appropriate immediate treatment includes intravenous fluid therapy and blood transfusion, regardless of the underlying cause of blood loss.",
          "Alcohol use disorder promotes the formation of gastric and duodenal ulcers through mucosal irritation and gastritis.",
          "If an ulcer erodes through the mucosa and submucosa, marked bleeding can occur from the underlying vessels.",
          "Posterior duodenal ulcers are often associated with erosion into the gastroduodenal artery.",
          "If bleeding is not promptly addressed with fluid resuscitation, blood transfusion, and endoscopic or surgical control, rapid exsanguination and death can result.",
          "Treatment should also include administration of an intravenous proton pump inhibitor."
        ],
        "takeaway": "Upper GI bleeding with tachycardia, hypotension and orthostasis → IV fluids and blood transfusion before anything else.",
        "concept": "**Upper GI hemorrhage.** Resuscitate first: two large-bore lines, crystalloid, blood. Then IV PPI and endoscopy to treat the bleeding ulcer; in cirrhosis add octreotide and antibiotics."
      },
      {
        "id": "cms-surg5-47",
        "topic": "Endocrine surgery / Pheochromocytoma",
        "stem": "A 42-year-old woman comes to the physician because of a 3-month history of episodes of headache, sweating, and rapid heartbeat. She has not had weight loss or chest pain. She has a 10-year history of hypertension that has been difficult to control despite trials of different drug classes. There is no family history of cancer. Her temperature is 37.8°C (100°F), pulse is 100/min, respirations are 16/min, and blood pressure is 172/105 mm Hg. Examination shows no other abnormalities. A 24-hour urine collection shows increased catecholamine and metanephrine concentrations. An MRI of the abdomen shows a 4-cm enhancing mass in the right adrenal gland. Surgical excision of the mass is scheduled.",
        "ask": "Which of the following is the most appropriate initial pharmacotherapy to prepare this patient for surgical removal of the adrenal mass?",
        "options": [
          {
            "t": "Atropine",
            "why": "Atropine (Choice A), a cholinergic inhibitor, is used in the management of symptomatic bradycardia and in organophosphate toxicity. It has no role in the management of pheochromocytoma and would likely worsen the presentation as it would permit further unopposed sympathetic stimulus."
          },
          {
            "t": "Methylprednisolone",
            "why": "Methylprednisolone (Choice B) is a glucocorticoid with trace mineralocorticoid activity used in the management of allergic reactions, anaphylaxis, asthma, chronic obstructive pulmonary disease, multiple sclerosis, and many other rheumatologic, autoimmune, infectious, and neoplastic conditions. It does not have an immediate role in the direct management of pheochromocytoma."
          },
          {
            "t": "Phenoxybenzamine",
            "why": "Pheochromocytoma presents with episodic headaches, sweating, palpitations, tremors, agitation, tachycardia, tachypnea, and treatment-refractory hypertension. It is the most common tumor of the adrenal medulla, and is marked by the functional secretion of epinephrine, norepinephrine, and dopamine, which causes episodic hyperadrenergic symptoms. Physical examination may disclose diaphoresis, tremor, tachycardia, tachypnea, and hyperthermia during a symptomatic episode, and may be normal otherwise. Diagnosis is through laboratory evaluation and imaging studies. Laboratory evaluation may disclose increased urine and plasma catecholamines and metanephrines. Imaging studies may disclose a tumor within the adrenal gland, though 10% are extra-adrenal. Treatment includes α-adrenergic blocker such as phenoxybenzamine, an irreversible inhibitor, followed by β-adrenergic blocker before resection. Failure to administer appropriate antiadrenergic therapy may result in hypertensive crisis or tachydysrhythmia at the time of resection."
          },
          {
            "t": "Propranolol",
            "why": "Propranolol (Choice D) is a nonspecific β-adrenergic blocker used in the management of panic disorder, social phobia, essential tremor, thyrotoxicosis, tachyarrhythmias, migraines, and portal venous hypertension. It previously had a role in the management of hypertension, angina pectoris, and myocardial infarction, but is no longer a first-line medication for these conditions. It has a potential role in the management of pheochromocytoma but should follow α-adrenergic blocker."
          },
          {
            "t": "Sodium nitroprusside",
            "why": "Sodium nitroprusside (Choice E) is an intravenous, titratable vasodilator used in the management of hypertensive emergencies; however, it may result in reflex tachycardia in the setting of pheochromocytoma."
          }
        ],
        "answer": 2,
        "explain": [
          "Pheochromocytoma presents with episodic headaches, sweating, palpitations, tremors, agitation, tachycardia, tachypnea, and treatment-refractory hypertension.",
          "It is the most common tumor of the adrenal medulla, and is marked by the functional secretion of epinephrine, norepinephrine, and dopamine, which causes episodic hyperadrenergic symptoms.",
          "Physical examination may disclose diaphoresis, tremor, tachycardia, tachypnea, and hyperthermia during a symptomatic episode, and may be normal otherwise.",
          "Diagnosis is through laboratory evaluation and imaging studies.",
          "Laboratory evaluation may disclose increased urine and plasma catecholamines and metanephrines.",
          "Imaging studies may disclose a tumor within the adrenal gland, though 10% are extra-adrenal.",
          "Treatment includes α-adrenergic blocker such as phenoxybenzamine, an irreversible inhibitor, followed by β-adrenergic blocker before resection.",
          "Failure to administer appropriate antiadrenergic therapy may result in hypertensive crisis or tachydysrhythmia at the time of resection."
        ],
        "takeaway": "Episodic headache, sweating and palpitations, high metanephrines and an adrenal mass → phenoxybenzamine before surgery.",
        "concept": "**Preparing for pheochromocytoma surgery.** α-Blockade first (phenoxybenzamine for 1–2 weeks) with fluids and salt, then a β-blocker if tachycardic. A β-blocker first leaves α-receptors unopposed and can trigger a hypertensive crisis."
      },
      {
        "id": "cms-surg5-48",
        "topic": "Pancreas / VIPoma",
        "stem": "A 57-year-old man is admitted to the hospital because of a 1-month history of profuse, watery diarrhea with facial flushing. During this period, he has had fatigue and a 4.5-kg (10-lb) weight loss. The diarrhea has not resolved with use of over-the-counter antidiarrheal medications. He has no history of serious illness and takes no other medications. His pulse is 110/min, and blood pressure is 100/70 mm Hg. Examination shows no abnormalities. Intravenous fluid resuscitation is begun. His stool output is 5 L over the next 24 hours; his stool potassium concentration is increased. Serum studies show a pH of 7.56 and a potassium concentration of 2.8 mEq/L. A CT scan of the abdomen shows a pancreatic mass.",
        "ask": "Which of the following is the most likely diagnosis?",
        "options": [
          {
            "t": "Gastrinoma",
            "why": "Gastrinoma (Choice A) is associated with Zollinger-Ellison syndrome, the constellation of findings stemming from a gastrin-secreting tumor. It results in excessive production of acid by the gastric parietal cells. This can lead to recurrent, chronic duodenal or jejunal ulcers, which can present with abdominal pain, diarrhea secondary to malabsorption, and possible hematemesis, melena, or hematochezia."
          },
          {
            "t": "Glucagonoma",
            "why": "Glucagonoma (Choice B) is a rare functional malignancy that secretes glucagon, which increases serum glucose concentration. Symptoms are nonspecific and include mild diabetes mellitus, paraneoplastic rash (e.g., necrolytic migratory erythema), and weight loss."
          },
          {
            "t": "Insulinoma",
            "why": "Insulinoma (Choice C) is a rare neoplasm of pancreatic islet cells that functionally produces insulin in a dysregulated manner. Insulin is produced even in periods of hypoglycemia. Patients present with symptoms of hypoglycemia, which are generally neuroglycopenic (agitation, headache, blurry vision, diplopia, tremor), autonomic (diaphoresis, tremoring, nausea, vomiting, cramping, tachycardia, anxiety), and nonspecific (fatigue, weakness, lethargy), and are often exacerbated by periods of fasting or exercise."
          },
          {
            "t": "Somatostatinoma",
            "why": "Somatostatinoma (Choice D) is an uncommon neuroendocrine malignancy that presents with weight loss, mild diabetes mellitus, steatorrhea caused by limited cholecystokinin release, and achlorhydria from inhibition of gastrin."
          },
          {
            "t": "VIPoma",
            "why": "VIPoma is a rare tumor often associated with multiple endocrine neoplasia that produces vasoactive intestinal peptide (VIP). Through its physiologic mechanism of action, VIP causes chronic and profound watery diarrhea, electrolyte disturbances (e.g., hypokalemia, hypercalcemia), achlorhydria, alkalosis, flushing, and vasodilation. This syndrome is often termed WDHA syndrome (watery diarrhea, hypokalemia, achlorhydria). Diagnostic evaluation includes imaging of the abdomen with CT scan or MRI, somatostatin receptor scintigraphy, or PET scan to assist in localization of the tumor, and biopsy for tissue evaluation. Treatment includes correction of the associated fluid, electrolyte, and acid-base derangements, along with surgery and/or chemotherapy."
          }
        ],
        "answer": 4,
        "explain": [
          "VIPoma is a rare tumor often associated with multiple endocrine neoplasia that produces vasoactive intestinal peptide (VIP).",
          "Through its physiologic mechanism of action, VIP causes chronic and profound watery diarrhea, electrolyte disturbances (e.g., hypokalemia, hypercalcemia), achlorhydria, alkalosis, flushing, and vasodilation.",
          "This syndrome is often termed WDHA syndrome (watery diarrhea, hypokalemia, achlorhydria).",
          "Diagnostic evaluation includes imaging of the abdomen with CT scan or MRI, somatostatin receptor scintigraphy, or PET scan to assist in localization of the tumor, and biopsy for tissue evaluation.",
          "Treatment includes correction of the associated fluid, electrolyte, and acid-base derangements, along with surgery and/or chemotherapy."
        ],
        "takeaway": "Large-volume watery diarrhea with hypokalemia, flushing and a pancreatic mass → VIPoma.",
        "concept": "**VIPoma (WDHA syndrome).** Vasoactive intestinal peptide causes secretory watery diarrhea that continues with fasting, hypokalemia and achlorhydria. Localize with imaging, give fluids, potassium and octreotide, then resect."
      },
      {
        "id": "cms-surg5-49",
        "topic": "Neurosurgery / Pituitary adenoma",
        "stem": "A previously healthy 37-year-old man comes to the physician because of blurred vision for 2 weeks. His blood pressure is 130/85 mm Hg. Visual acuity is 20/20 in both eyes. Funduscopic examination shows slightly pale optic discs. Visual field testing shows bitemporal hemianopia. The remainder of the examination shows no abnormalities.",
        "ask": "Which of the following is the most likely diagnosis?",
        "options": [
          {
            "t": "Basilar artery aneurysm",
            "why": "Basilar artery aneurysms (Choice A), when small and unruptured, may be asymptomatic. In cases of rupture or thrombosis, the posterior intracranial circulation may be affected, and patients can present with headache, cranial nerve deficits, nausea, vomiting, vertigo, and ataxia."
          },
          {
            "t": "Cavernous sinus thrombosis",
            "why": "Cavernous sinus thrombosis (Choice B) classically follows an infection or injury involving a structure drained by the cavernous sinus (e.g., sinusitis), and results in cranial nerve deficits involving those that traverse the cavernous sinus (oculomotor, trochlear, trigeminal, and abducens nerves). Classic symptoms include ipsilateral orbit pain, proptosis, periorbital edema, and impairment in extraocular movement, pupil reactivity, or symmetry."
          },
          {
            "t": "Craniopharyngioma",
            "why": "Craniopharyngioma (Choice C) is a tumor seen in the sella turcica derived from remnants of Rathke pouch. It is the most common supratentorial tumor in childhood, although it is much less common than pituitary adenomas in adults. When large, they can compress the optic chiasm and cause bitemporal hemianopsia."
          },
          {
            "t": "Optic nerve glioma",
            "why": "Optic nerve glioma (Choice D) typically presents with unilateral vision loss or an afferent pupillary defect."
          },
          {
            "t": "Pituitary adenoma",
            "why": "Pituitary adenoma is associated with bitemporal hemianopsia because of its proximity to the optic chiasm. The nasal (medial) retina receives light entering the eye from temporal (lateral) sources. The fibers from this area of the retina travel within the medial aspect of the optic nerve, and then cross at the optic chiasm to form the optic tract within the contralateral brain. Damage to these fibers anywhere along their course will prevent the patient from perceiving images projected on the retina from the temporal field of view. Classically, patients report poor peripheral vision and a resultant inability to walk or drive as they cannot see things lateral to their bodies. The optic chiasm sits directly superior to the sella turcica, and pituitary adenomas may grow superiorly, compressing the chiasm resulting in loss of a patient's bilateral temporal field of view."
          }
        ],
        "answer": 4,
        "explain": [
          "Pituitary adenoma is associated with bitemporal hemianopsia because of its proximity to the optic chiasm.",
          "The nasal (medial) retina receives light entering the eye from temporal (lateral) sources.",
          "The fibers from this area of the retina travel within the medial aspect of the optic nerve, and then cross at the optic chiasm to form the optic tract within the contralateral brain.",
          "Damage to these fibers anywhere along their course will prevent the patient from perceiving images projected on the retina from the temporal field of view.",
          "Classically, patients report poor peripheral vision and a resultant inability to walk or drive as they cannot see things lateral to their bodies.",
          "The optic chiasm sits directly superior to the sella turcica, and pituitary adenomas may grow superiorly, compressing the chiasm resulting in loss of a patient's bilateral temporal field of view."
        ],
        "takeaway": "Adult with bitemporal hemianopia and pale optic discs → pituitary macroadenoma compressing the chiasm.",
        "concept": "**Bitemporal hemianopia.** Compression of crossing nasal fibers at the chiasm, most often by a pituitary adenoma in adults (craniopharyngioma in children). Check pituitary hormones and get an MRI."
      },
      {
        "id": "cms-surg5-50",
        "topic": "Anesthesia / Aspiration",
        "stem": "While undergoing a splenectomy for immune thrombocytopenic purpura, a 49-year-old man aspirates during a difficult intubation. The diagnosis is confirmed when bile is aspirated from the trachea.",
        "ask": "Which of the following factors is most predictive of the severity of the resulting aspiration pneumonia?",
        "options": [
          {
            "t": "Amount of bile present in the aspirate",
            "why": "Amount of bile present in the aspirate (Choice A) may be a factor in determining the severity of a noninfectious aspiration pneumonitis but would not play an immediate role in predicting the severity of an aspiration pneumonia."
          },
          {
            "t": "Duration of endotracheal intubation",
            "why": "Duration of endotracheal intubation (Choice B) increases the risk for ventilator-associated pneumonia, which is not characteristically caused by oral flora. Typical organisms include Staphylococcus aureus and Pseudomonas aeruginosa."
          },
          {
            "t": "Presence of solid material in the aspirate",
            "why": "Presence of solid material in the aspirate (Choice C) increases the risk for airway obstruction and atelectasis following aspiration, and also increases the risk for pneumonia, but to a lesser extent than the overall volume of aspiration fluid."
          },
          {
            "t": "Use of prophylactic antibiotics preoperatively",
            "why": "Use of prophylactic antibiotics preoperatively (Choice D) is indicated to prevent skin and soft-tissue infections, contamination from the operative incision, sepsis, and peritonitis in the case of intra-abdominal surgery."
          },
          {
            "t": "Volume of aspirated fluid",
            "why": "The inhalation of orogastric contents is known as aspiration, and it can occur from simple fluids such as water or stomach contents such as emesis or regurgitated products. Small volume, simple fluid aspiration may be resorbed by the lung without any consequence of infection, irritation, or compromised gas exchange. In other cases, large volume aspiration may sufficiently impair gas exchange resulting in refractory hypoxia. The aspiration of acidic stomach contents may cause aspiration pneumonitis, whereas the aspiration of gastrointestinal flora and additional bacteria can cause aspiration pneumonia. The volume of aspirate is the strongest predictor of complications from aspiration, especially in the case of pneumonia, as the bacterial inoculum may overwhelm the native ability of the pulmonary alveolar defenses (macrophages, cilia, mucus) to prevent colonization, replication, and infection. Aspiration pneumonia classically presents with cough productive of foul-smelling sputum, fever, chills, chest pain, shortness of breath, and rhonchi on examination. Imaging classically shows an infiltrate in the most dependent segments of lung at the time of aspiration (e.g., in the superior segment of the inferior lobe when supine or lower lobes when erect), and treatment includes broad-spectrum antibiotics with sufficient coverage of oral flora, gram-negative rods, and anaerobes."
          }
        ],
        "answer": 4,
        "explain": [
          "The inhalation of orogastric contents is known as aspiration, and it can occur from simple fluids such as water or stomach contents such as emesis or regurgitated products.",
          "Small volume, simple fluid aspiration may be resorbed by the lung without any consequence of infection, irritation, or compromised gas exchange.",
          "In other cases, large volume aspiration may sufficiently impair gas exchange resulting in refractory hypoxia.",
          "The aspiration of acidic stomach contents may cause aspiration pneumonitis, whereas the aspiration of gastrointestinal flora and additional bacteria can cause aspiration pneumonia.",
          "The volume of aspirate is the strongest predictor of complications from aspiration, especially in the case of pneumonia, as the bacterial inoculum may overwhelm the native ability of the pulmonary alveolar defenses (macrophages, cilia, mucus) to prevent colonization, replication, and infection.",
          "Aspiration pneumonia classically presents with cough productive of foul-smelling sputum, fever, chills, chest pain, shortness of breath, and rhonchi on examination.",
          "Imaging classically shows an infiltrate in the most dependent segments of lung at the time of aspiration (e.g., in the superior segment of the inferior lobe when supine or lower lobes when erect), and treatment includes broad-spectrum antibiotics with sufficient coverage of oral flora, gram-negative rods, and anaerobes."
        ],
        "takeaway": "Severity of aspiration injury is best predicted by the volume aspirated (also its acidity and particles).",
        "concept": "**Aspiration risk.** Larger volume and low pH (below about 2.5) of gastric contents cause worse pneumonitis. Prevent with fasting, rapid-sequence induction and cricoid pressure; antibiotics are not given routinely for pneumonitis alone."
      }
    ]
  }
]
