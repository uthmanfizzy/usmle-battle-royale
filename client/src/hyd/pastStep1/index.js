/* Past USMLE papers. step is 1 (Step 1) or 2 (Step 2 CK); ids start s1- / s2-
   and are part of every rating's question_id, so never rename one. month is 1-12, or null when the source gives only the
   year (the chooser then shows "Whole year"). year 0 means the source gives
   no date: those papers are listed under "Undated" by title, in `order`.
   label, if given, names the paper in its year in place of the month. Add a paper: write its bank
   file next to this one, put its figures in public/past-step1/<id>/, and
   add an entry here with the question count and its dynamic import. */
export const STEPS = [
  { id: 1, name: 'Step 1', short: 'Step 1', icon: '🧬' },
  { id: 2, name: 'Step 2 CK', short: 'Step 2 CK', icon: '🩺' },
];

export const PAPERS = [
  {
    id: 's2-2023-07-28', step: 2, year: 2023, month: 7, day: 28,
    title: 'July 2023 (28th)',
    source: 'Recalls from a Step 2 CK sitting, 28 July 2023',
    count: 117, load: () => import('./step2July2023b').then(m => m.STEP2_JULY_2023_B),
  },
  {
    id: 's2-2023-07', step: 2, year: 2023, month: 7, day: 15,
    title: 'July 2023',
    source: 'Recalls from Step 2 CK sittings, collected 15 July 2023',
    count: 815, load: () => import('./step2July2023').then(m => m.STEP2_JULY_2023),
  },
  {
    id: 's1-2023-07', step: 1, year: 2023, month: 7, day: 19,
    title: 'July 2023',
    source: 'Recalls from a Step 1 sitting, 19 July 2023',
    count: 129, load: () => import('./july2023').then(m => m.JULY_2023),
  },
  {
    id: 's1-2023-04', step: 1, year: 2023, month: 4, day: 23,
    title: 'April 2023',
    source: 'Recalls from a Step 1 sitting, 23 April 2023',
    count: 182, load: () => import('./april2023').then(m => m.APRIL_2023),
  },
  {
    id: 's1-2023-06', step: 1, year: 2023, month: 6, day: 30,
    title: 'June 2023',
    source: 'Recalls from a Step 1 sitting, 30 June 2023',
    count: 66, load: () => import('./june2023').then(m => m.JUNE_2023),
  },
  {
    id: 's1-2014', step: 1, year: 2014, month: null,
    title: '2014',
    source: 'Recalls from Step 1 sittings in 2014 (recall compilation, first list)',
    count: 494, load: () => import('./recalls2014').then(m => m.RECALLS_2014),
  },
  {
    id: 's1-2014-q1', step: 1, year: 2014, month: null, order: 2,
    title: '2014, 1st quarter', label: '1st quarter (Jan–Mar)',
    source: 'One student\'s recalls of a Step 1 sitting early in 2014 (recall compilation)',
    count: 162, load: () => import('./recalls2014q1').then(m => m.RECALLS_2014_Q1),
  },
  {
    id: 's1-x01', step: 1, year: 0, month: null, order: 1,
    title: 'Recall set 1',
    source: 'Undated list of Step 1 recalls with answers (recall compilation)',
    count: 502, load: () => import('./recallSet1').then(m => m.RECALL_SET_1),
  },
  {
    id: 's1-x02', step: 1, year: 0, month: null, order: 2,
    title: 'Recall set 2',
    source: 'Undated notes from one Step 1 sitting (recall compilation)',
    count: 74, load: () => import('./recallSet2').then(m => m.RECALL_SET_2),
  },
  {
    id: 's1-x03', step: 1, year: 0, month: null, order: 3,
    title: 'Recall set 3',
    source: 'Undated notes from one Step 1 sitting (recall compilation)',
    count: 134, load: () => import('./recallSet3').then(m => m.RECALL_SET_3),
  },
  {
    id: 's1-x04', step: 1, year: 0, month: null, order: 4,
    title: 'Recall set 4',
    source: 'Undated notes from one Step 1 sitting (recall compilation)',
    count: 136, load: () => import('./recallSet4').then(m => m.RECALL_SET_4),
  },
  {
    id: 's1-x05', step: 1, year: 0, month: null, order: 5,
    title: 'Recall set 5 (5 July)',
    source: 'Notes from a Step 1 sitting on 5 July, year not given (recall compilation)',
    count: 163, load: () => import('./recallSet5').then(m => m.RECALL_SET_5),
  },
  {
    id: 's1-x06', step: 1, year: 0, month: null, order: 6,
    title: 'Recall set 6',
    source: 'Undated notes from one Step 1 sitting, translated (recall compilation)',
    count: 167, load: () => import('./recallSet6').then(m => m.RECALL_SET_6),
  },
  {
    id: 's1-x07', step: 1, year: 0, month: null, order: 7,
    title: 'Recall set 7',
    source: 'Undated notes from one Step 1 sitting, translated (recall compilation)',
    count: 75, load: () => import('./recallSet7').then(m => m.RECALL_SET_7),
  },
  {
    id: 's1-x08', step: 1, year: 0, month: null, order: 8,
    title: 'Recall set 8 (end of August)',
    source: 'Notes from a Step 1 sitting at the end of August, year not given (recall compilation)',
    count: 39, load: () => import('./recallSet8').then(m => m.RECALL_SET_8),
  },
  {
    id: 's1-2015-11', step: 1, year: 2015, month: 11,
    title: 'November 2015',
    source: 'Notes from a Step 1 sitting in Miami, November 2015 (recall compilation)',
    count: 28, load: () => import('./recalls2015nov').then(m => m.RECALLS_2015_NOV),
  },
  {
    id: 's1-x09', step: 1, year: 0, month: null, order: 9,
    title: 'Recall set 9',
    source: 'Undated notes from one Step 1 sitting, partly in Nepali (recall compilation)',
    count: 109, load: () => import('./recallSet9').then(m => m.RECALL_SET_9),
  },
  {
    id: 's1-x10', step: 1, year: 0, month: null, order: 10,
    title: 'Recall set 10',
    source: 'Undated short answer notes from one Step 1 sitting (recall compilation)',
    count: 39, load: () => import('./recallSet10').then(m => m.RECALL_SET_10),
  },
  {
    id: 's1-x11', step: 1, year: 0, month: null, order: 11,
    title: 'Recall set 11',
    source: 'Undated notes from one Step 1 sitting, written in Arabic (recall compilation)',
    count: 87, load: () => import('./recallSet11').then(m => m.RECALL_SET_11),
  },
  {
    id: 's1-x12', step: 1, year: 0, month: null, order: 12,
    title: 'Recall set 12',
    source: 'Undated short notes from one Step 1 sitting, translated (recall compilation)',
    count: 95, load: () => import('./recallSet12').then(m => m.RECALL_SET_12),
  },
  {
    id: 's1-x13', step: 1, year: 0, month: null, order: 13,
    title: 'Recall set 13 (24 April)',
    source: 'Notes from a Step 1 sitting on 24 April, year not given (recall compilation)',
    count: 99, load: () => import('./recallSet13').then(m => m.RECALL_SET_13),
  },
  {
    id: 's1-x14', step: 1, year: 0, month: null, order: 14,
    title: 'Recall set 14',
    source: 'Undated notes from one Step 1 sitting, partly in Nepali (recall compilation)',
    count: 145, load: () => import('./recallSet14').then(m => m.RECALL_SET_14),
  },
  {
    id: 's1-x15', step: 1, year: 0, month: null, order: 15,
    title: 'Recall set 15',
    source: 'Undated notes from one Step 1 sitting (recall compilation)',
    count: 129, load: () => import('./recallSet15').then(m => m.RECALL_SET_15),
  },
  {
    id: 's1-x16', step: 1, year: 0, month: null, order: 16,
    title: 'Recall set 16 (Tutti Frutti)',
    source: 'Undated notes from one Step 1 sitting (recall compilation)',
    count: 159, load: () => import('./recallSet16').then(m => m.RECALL_SET_16),
  },
  {
    id: 's1-x17', step: 1, year: 0, month: null, order: 17,
    title: 'Recall set 17 (2016/2017)',
    source: 'Recalls dated 2016/2017, no sitting named (recall compilation)',
    count: 351, load: () => import('./recallSet17').then(m => m.RECALL_SET_17),
  },
  {
    id: 's1-x18', step: 1, year: 0, month: null, order: 18,
    title: 'Recall set 18',
    source: 'Undated notes from one Step 1 sitting (recall compilation)',
    count: 85, load: () => import('./recallSet18').then(m => m.RECALL_SET_18),
  },
  {
    id: 's1-x19', step: 1, year: 0, month: null, order: 19,
    title: 'Recall set 19',
    source: 'Three short undated recall lists (recall compilation)',
    count: 132, load: () => import('./recallSet19').then(m => m.RECALL_SET_19),
  },
  {
    id: 's1-x20', step: 1, year: 0, month: null, order: 20,
    title: 'Recall set 20',
    source: 'Undated notes from one Step 1 sitting (recall compilation)',
    count: 197, load: () => import('./recallSet20').then(m => m.RECALL_SET_20),
  },
  {
    id: 's1-x21', step: 1, year: 0, month: null, order: 21,
    title: 'Recall set 21',
    source: 'Undated notes from one Step 1 sitting, around 2017 (recall compilation)',
    count: 84, load: () => import('./recallSet21').then(m => m.RECALL_SET_21),
  },
  {
    id: 's1-x22', step: 1, year: 0, month: null, order: 22,
    title: 'Recall set 22 (May, Beirut)',
    source: 'Notes from a May Step 1 sitting in Beirut, year not given (recall compilation)',
    count: 148, load: () => import('./recallSet22').then(m => m.RECALL_SET_22),
  },
  {
    id: 's1-x23', step: 1, year: 0, month: null, order: 23,
    title: 'Recall set 23',
    source: 'Undated notes from one Step 1 sitting (recall compilation)',
    count: 212, load: () => import('./recallSet23').then(m => m.RECALL_SET_23),
  },
  {
    id: 's1-x24', step: 1, year: 0, month: null, order: 24,
    title: 'Recall set 24',
    source: 'One student\'s brief Step 1 recalls, undated (recall compilation)',
    count: 81, load: () => import('./recallSet24.js').then(m => m.RECALL_SET_24),
  },
  {
    id: 's1-x25', step: 1, year: 0, month: null, order: 25,
    title: 'Recall set 25',
    source: 'One student\'s list of new questions from a Step 1 sitting, undated (recall compilation)',
    count: 19, load: () => import('./recallSet25.js').then(m => m.RECALL_SET_25),
  },
  {
    id: 's1-x26', step: 1, year: 0, month: null, order: 26,
    title: 'Recall set 26 (June note)',
    source: 'One student\'s "June note" on a Step 1 sitting, year not given (recall compilation)',
    count: 125, load: () => import('./recallSet26.js').then(m => m.RECALL_SET_26),
  },
  {
    id: 's1-x27', step: 1, year: 0, month: null, order: 27,
    title: 'Recall set 27',
    source: 'One student\'s rough list of Step 1 recalls, partly in Spanish, undated (recall compilation)',
    count: 108, load: () => import('./recallSet27.js').then(m => m.RECALL_SET_27),
  },
  {
    id: 's1-2018-05', step: 1, year: 2018, month: 5, day: 20,
    title: 'May 2018',
    source: 'Notes from a Step 1 sitting on 20 May 2018 (recall compilation)',
    count: 156, load: () => import('./recalls2018may').then(m => m.RECALLS_2018_MAY),
  },
  {
    id: 's1-2016-a', step: 1, year: 2016, month: null,
    title: '2016', label: 'Sitting of 2/3/2016',
    source: 'One student\'s recalls of a Step 1 sitting dated 2/3/2016 (recall compilation)',
    count: 51, load: () => import('./recalls2016').then(m => m.RECALLS_2016),
  },
  {
    id: 's1-x28', step: 1, year: 0, month: null, order: 28,
    title: 'Recall set 28 (Handwritten notes)',
    source: 'Step 1 questions reconstructed from undated handwritten notes, with selected comments from the writer',
    count: 150, load: () => import('./recallSet28.js').then(m => m.RECALL_SET_28),
  },
  {
    id: 's1-x29', step: 1, year: 0, month: null, order: 29,
    title: 'Recall set 29 (Spiral notebook)',
    source: 'Step 1 questions reconstructed from an undated spiral notebook, with selected comments from the writer',
    count: 150, load: () => import('./recallSet29.js').then(m => m.RECALL_SET_29),
  },
  {
    id: 's1-x30', step: 1, year: 0, month: null, order: 30,
    title: 'Recall set 30 (23 October)',
    source: 'Step 1 questions reconstructed from handwritten notes dated 23 October (year unknown), with selected comments from the writer',
    count: 165, load: () => import('./recallSet30.js').then(m => m.RECALL_SET_30),
  },
  {
    id: 's1-2019-02-05', step: 1, year: 2019, month: 2, day: 5,
    title: 'February 2019 (5th)', label: '5 February',
    source: 'Reconstructed Step 1 questions from a sitting on 5 February 2019',
    count: 51, load: () => import('./february2019.js').then(m => m.FEBRUARY_2019),
  },
  {
    id: 's1-x31', step: 1, year: 0, month: null, order: 31,
    title: 'Recall set 31 (Mixed recalls)',
    source: 'Reconstructed questions from several undated Step 1 recall lists with selected comments',
    count: 123, load: () => import('./recallSet31.js').then(m => m.RECALL_SET_31),
  },
  {
    id: 's1-x32', step: 1, year: 0, month: null, order: 32,
    title: 'Recall set 32 (Bifurcated Beard)',
    source: 'Undated Step 1 recalls reconstructed with clinical details and selected comments',
    count: 112, load: () => import('./recallSet32.js').then(m => m.RECALL_SET_32),
  },
  {
    id: 's1-x33', step: 1, year: 0, month: null, order: 33,
    title: 'Recall set 33 (Short recalls)',
    source: 'Step 1 practice questions reconstructed from short undated recall lists, with illustrative examples and selected comments',
    count: 162, load: () => import('./recallSet33.js').then(m => m.RECALL_SET_33),
  },
  {
    id: 's1-2019-02-02', step: 1, year: 2019, month: 2, day: 2,
    title: 'February 2019 (2nd)', label: '2 February',
    source: 'Reconstructed Step 1 questions from a sitting on 2 February 2019',
    count: 64, load: () => import('./february2019a.js').then(m => m.FEBRUARY_2019_A),
  },
  {
    id: 's1-x34', step: 1, year: 0, month: null, order: 34,
    title: 'Recall set 34 (Mixed notes)',
    source: 'Step 1 practice questions reconstructed from undated notes, with illustrative examples and selected comments',
    count: 97, load: () => import('./recallSet34.js').then(m => m.RECALL_SET_34),
  },
  {
    id: 's1-2019-01-13', step: 1, year: 2019, month: 1, day: 13,
    title: 'January 2019 (13th)', label: '13 January',
    source: 'Step 1 practice questions reconstructed from 13 January 2019 recalls, with illustrative details and selected comments',
    count: 228, load: () => import('./january2019.js').then(m => m.JANUARY_2019),
  },
  {
    id: 's1-x35', step: 1, year: 0, month: null, order: 35,
    title: 'Recall set 35 (Unified)',
    source: 'Step 1 practice questions reconstructed from undated Unified notes, with illustrative details and selected comments',
    count: 145, load: () => import('./recallSet35.js').then(m => m.RECALL_SET_35),
  },
  {
    id: 's1-2016-b', step: 1, year: 2016, month: null, order: 2,
    title: '2016 (Mixed recalls)', label: 'Mixed recalls',
    source: 'Step 1 practice questions reconstructed from 2016 notes, with illustrative details and selected comments',
    count: 113, load: () => import('./recalls2016b.js').then(m => m.RECALLS_2016_B),
  },
  {
    id: 's1-x36', step: 1, year: 0, month: null, order: 36,
    title: 'Recall set 36 (July)',
    source: 'Step 1 practice questions reconstructed from July notes (year unspecified), with illustrative details and selected comments',
    count: 177, load: () => import('./recallSet36.js').then(m => m.RECALL_SET_36),
  },
  {
    id: 's1-x37', step: 1, year: 0, month: null, order: 37,
    title: 'Recall set 37 (June, part 1)',
    source: 'Step 1 practice questions reconstructed from June notes (year unspecified), with illustrative details and selected comments',
    count: 173, load: () => import('./recallSet37.js').then(m => m.RECALL_SET_37),
  },
  {
    id: 's1-x38', step: 1, year: 0, month: null, order: 38,
    title: 'Recall set 38 (June, part 2)',
    source: 'Step 1 practice questions reconstructed from June notes (year unspecified), with illustrative details and selected comments',
    count: 89, load: () => import('./recallSet38.js').then(m => m.RECALL_SET_38),
  },
  {
    id: 's1-x39', step: 1, year: 0, month: null, order: 39,
    title: 'Recall set 39',
    source: 'Step 1 practice questions reconstructed from numbered notes (date unspecified), with illustrative details and selected comments',
    count: 65, load: () => import('./recallSet39.js').then(m => m.RECALL_SET_39),
  },
  {
    id: 's1-x40', step: 1, year: 0, month: null, order: 40,
    title: 'Recall set 40',
    source: 'Step 1 practice questions reconstructed from recalls and topic summaries (date unspecified), with illustrative details and selected comments',
    count: 76, load: () => import('./recallSet40.js').then(m => m.RECALL_SET_40),
  },
  {
    id: 's1-x41', step: 1, year: 0, month: null, order: 41,
    title: 'Recall set 41',
    source: 'Step 1 practice questions based on a topic list (date unspecified), with illustrative details and selected comments',
    count: 64, load: () => import('./recallSet41.js').then(m => m.RECALL_SET_41),
  },
  {
    id: 's1-2019-23-a', step: 1, year: 2019, month: null, order: 1,
    title: '2019 recalls (part 1)', label: '2019 · Part 1 (month unclear)',
    source: 'Step 1 practice questions reconstructed from 2019 notes 1–106 (month unclear in the heading), with illustrative details and selected comments',
    count: 106, load: () => import('./recallSet42.js').then(m => m.RECALL_SET_42),
  },
  {
    id: 's1-2019-23-b', step: 1, year: 2019, month: null, order: 2,
    title: '2019 recalls (part 2)', label: '2019 · Part 2 (month unclear)',
    source: 'Step 1 practice questions reconstructed from 2019 notes 107–218 (month unclear in the heading), with illustrative details and selected comments',
    count: 110, load: () => import('./recallSet43.js').then(m => m.RECALL_SET_43),
  },
  {
    id: 's1-x44', step: 1, year: 0, month: null, order: 44,
    title: 'Recall set 44 (CT anatomy and handwritten notes)',
    source: 'Step 1 practice questions reconstructed from an abdominal CT key and handwritten notes (date unspecified), with illustrative details and selected comments',
    count: 114, load: () => import('./recallSet44.js').then(m => m.RECALL_SET_44),
  },
];

export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
