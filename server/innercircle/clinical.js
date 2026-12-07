'use strict';

/**
 * Inner Circle · Clinical Application — the middle of the three Inner Circle
 * tracks (Rapid Recall · Clinical Application · Challenge). Each question is a
 * 3–5 line Step 2 CK vignette (up to 7 with labs) that makes the student APPLY
 * one Inner Circle concept: diagnosis, next step, best test, first-line
 * treatment, a threshold, a complication.
 *
 * Banks are CODE in clinical/<system>/<section>.js; run
 * `node server/innercircle/check.js` after editing. Row shape:
 *
 *   {
 *     c: 'concept-key',          // rows sharing c test the same concept in a
 *                                // different scenario ("Ask me again")
 *     topic, page,               // Inner Circle topic and notes page
 *     stem,                      // the vignette; '\n' starts a lab line
 *     options: [correct, wrong x4],
 *     why: [why wrong 1..4],     // aligned with options[1..4]: why it is wrong
 *                                // here AND when it would be right
 *     reason,                    // clinical reasoning, full sentences
 *     clue,                      // the decisive finding
 *     take,                      // Inner Circle takeaway (one line)
 *     verify?,                   // set when a point should be checked against
 *                                // current guidelines (shown as a flag)
 *   }
 */

const path = require('path');
const { makeTrack } = require('./vignetteTrack');

const SYSTEMS = [
  {
    id: 'gi', name: 'Gastroenterology', icon: '🍽️', pages: [467, 581],
    sections: [
      ['Salivary Glands & Esophagus', path.join(__dirname, 'clinical/gi/esophagus')],
      ['Stomach & Dyspepsia', path.join(__dirname, 'clinical/gi/stomach')],
      ['Diarrhea & Constipation', path.join(__dirname, 'clinical/gi/diarrhea')],
      ['Liver', path.join(__dirname, 'clinical/gi/liver')],
      ['Gallbladder & Bile Ducts', path.join(__dirname, 'clinical/gi/biliary')],
      ['Pancreas & Spleen', path.join(__dirname, 'clinical/gi/pancreas')],
      ['Small Bowel, IBS & IBD', path.join(__dirname, 'clinical/gi/smallbowel')],
      ['Colon & Lower GI Bleeding', path.join(__dirname, 'clinical/gi/colon')],
      ['Anorectal, Peritoneum & Hernia', path.join(__dirname, 'clinical/gi/anorectal')],
      ['GI Tumors & Miscellaneous', path.join(__dirname, 'clinical/gi/tumors')],
      ['Pediatric GI', path.join(__dirname, 'clinical/gi/peds')],
      ['Surgery, Trauma & GI Bleeding', path.join(__dirname, 'clinical/gi/surgery')],
    ],
  },
];

module.exports = makeTrack({ track: 'clinical', prefix: 'icca', systems: SYSTEMS });
