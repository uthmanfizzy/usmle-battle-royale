'use strict';

module.exports = require('../../vignettePair')([
  {
    key: "fibroadenoma",
    dx: "Fibroadenoma",
    page: 339,
    exp: "p020_1",
    finding: "A circumscribed solid oval mass parallel to the skin",
    contrast: "A benign fibroepithelial lesion often presents as a mobile rubbery lump in a young adult.",
    take: "Check that imaging explains the actual lump.",
    first: "A 21-year-old notices a painless rubbery lump that slips under the examining fingers. Ultrasound shows a homogeneous oval solid lesion with smooth borders and no suspicious features. What is most likely?",
    clue: "The lesion moves freely and has a uniform internal appearance.",
    reason: "A benign fibroepithelial lesion often presents as a mobile rubbery lump in a young adult.",
    second: "A patient aged 23 has a longstanding mobile breast nodule without skin change. Which sonographic description supports a typical benign fibroepithelial mass?",
    link: "It should be solid rather than fluid-filled.",
    follow: "A smooth oval shape and parallel orientation favor benignity. Imaging must still agree with the palpable abnormality."
  },
  {
    key: "simple-breast-cyst",
    dx: "Simple breast cyst",
    page: 338,
    exp: "p019_0",
    finding: "Anechoic contents with posterior acoustic enhancement",
    contrast: "A thin-walled fluid-filled structure can enlarge and become tender around menstruation.",
    take: "Look for both anechoic fluid and enhancement behind it.",
    first: "A 43-year-old has a tender solitary lump. Ultrasound shows a round anechoic structure with a thin smooth wall and no solid component. Which diagnosis fits?",
    clue: "The entire cavity transmits sound freely.",
    reason: "A thin-walled fluid-filled structure can enlarge and become tender around menstruation.",
    second: "Aspiration of a painful breast lump yields nonbloody fluid and the lump disappears completely. Which prior ultrasound finding would support a simple fluid collection?",
    link: "Fluid attenuates ultrasound less than adjacent tissue.",
    follow: "Sound passes through the fluid readily, making tissues deep to the cyst appear brighter. Internal solid components require a different assessment."
  },
  {
    key: "fibrocystic-changes",
    dx: "Fibrocystic changes",
    page: 339,
    exp: "p020_0",
    finding: "Bilateral diffuse nodularity that eases after menses",
    contrast: "Hormone-responsive breast tissue may develop fluctuating tenderness and multiple nodules.",
    take: "Reassess a dominant abnormality even when background pain is cyclical.",
    first: "A 35-year-old reports that both breasts feel lumpy and sore before each period. Symptoms improve after flow begins and no persistent dominant lesion is identified. Which process fits?",
    clue: "Changes are bilateral and cycle dependent.",
    reason: "Hormone-responsive breast tissue may develop fluctuating tenderness and multiple nodules.",
    second: "A patient tracks breast discomfort for three cycles. What pattern supports a benign hormonally responsive diffuse process over a persistent focal lesion?",
    link: "Compare examination before and after each period.",
    follow: "Cyclic swelling can make multiple regions feel nodular. A persistent discrete lump merits its own evaluation."
  },
  {
    key: "intraductal-papilloma",
    dx: "Intraductal papilloma",
    page: 339,
    exp: "p020_2",
    finding: "Papillary fronds with fibrovascular cores inside a duct",
    contrast: "A small benign duct growth can cause spontaneous unilateral bloody nipple discharge.",
    take: "Spontaneous bloody discharge needs evaluation even without a palpable mass.",
    first: "A nonlactating patient has intermittent bloody discharge from one duct. Imaging shows a small vascular intraductal lesion behind the areola. Biopsy finds benign papillary tissue with preserved myoepithelial cells. Which lesion fits?",
    clue: "The discharge comes from a single duct.",
    reason: "A small benign duct growth can cause spontaneous unilateral bloody nipple discharge.",
    second: "A small subareolar lesion is removed after spontaneous serosanguineous discharge. Which architecture would support a benign papillary duct growth?",
    link: "The lesion projects into a duct lumen.",
    follow: "Delicate vascular cores can bleed into the duct. A benign result must be concordant with imaging and pathology."
  },
  {
    key: "breast-fat-necrosis",
    dx: "Breast fat necrosis",
    page: 339,
    exp: "p020_0",
    finding: "Lipid-laden macrophages around damaged adipocytes",
    contrast: "Trauma or surgery can leave a firm irregular lump that mimics malignancy.",
    take: "Prior trauma alone cannot rule out malignancy.",
    first: "Months after a seat belt injury a patient develops a firm irregular breast mass at the bruise site. Biopsy shows damaged fat, giant cells and fibrosis without atypia. What explains the finding?",
    clue: "The lesion follows localized tissue injury.",
    reason: "Trauma or surgery can leave a firm irregular lump that mimics malignancy.",
    second: "A new lump appears near a prior breast reduction scar. Imaging suggests an oil cyst but the lesion is sampled because of skin tethering. Which microscopic pattern supports a traumatic origin?",
    link: "Look for a response to escaped lipid.",
    follow: "Macrophages remove released lipid and a foreign-body response may leave dense fibrosis that tethers the skin."
  }
]);
