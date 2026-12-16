import { JUNE_2023 } from './june2023';
import { JULY_2023 } from './july2023';
import { APRIL_2023 } from './april2023';
import { STEP2_JULY_2023 } from './step2July2023';
import { STEP2_JULY_2023_B } from './step2July2023b';
import { RECALLS_2014 } from './recalls2014';
import { RECALL_SET_1 } from './recallSet1';
import { RECALLS_2014_Q1 } from './recalls2014q1';
import { RECALL_SET_2 } from './recallSet2';
import { RECALL_SET_3 } from './recallSet3';
import { RECALL_SET_4 } from './recallSet4';
import { RECALL_SET_5 } from './recallSet5';
import { RECALL_SET_6 } from './recallSet6';
import { RECALL_SET_7 } from './recallSet7';
import { RECALL_SET_8 } from './recallSet8';
import { RECALLS_2015_NOV } from './recalls2015nov';
import { RECALLS_2015_JUN } from './recalls2015jun.js';
import { RECALLS_2018_MAY } from './recalls2018may';
import { RECALL_SET_9 } from './recallSet9';
import { RECALL_SET_10 } from './recallSet10';
import { RECALL_SET_11 } from './recallSet11';
import { RECALL_SET_12 } from './recallSet12';
import { RECALL_SET_13 } from './recallSet13';
import { RECALL_SET_14 } from './recallSet14';
import { RECALL_SET_15 } from './recallSet15';
import { RECALL_SET_16 } from './recallSet16';
import { RECALL_SET_17 } from './recallSet17';
import { RECALL_SET_18 } from './recallSet18';
import { RECALL_SET_19 } from './recallSet19';
import { RECALL_SET_20 } from './recallSet20';
import { RECALL_SET_21 } from './recallSet21';
import { RECALL_SET_22 } from './recallSet22';
import { RECALL_SET_23 } from './recallSet23';
import { RECALL_SET_24 } from './recallSet24.js';
import { RECALL_SET_25 } from './recallSet25.js';
import { RECALL_SET_26 } from './recallSet26.js';
import { RECALL_SET_27 } from './recallSet27.js';
import { RECALLS_2016 } from './recalls2016';

/* Past USMLE papers. step is 1 (Step 1) or 2 (Step 2 CK); ids start s1- / s2-
   and are part of every rating's question_id, so never rename one. month is 1-12, or null when the source gives only the
   year (the chooser then shows "Whole year"). year 0 means the source gives
   no date: those papers are listed under "Undated" by title, in `order`.
   label, if given, names the paper in its year in place of the month. Add a paper: write its bank
   file next to this one, put its figures in public/past-step1/<id>/, and
   add an entry here. */
export const STEPS = [
  { id: 1, name: 'Step 1', short: 'Step 1', icon: '🧬' },
  { id: 2, name: 'Step 2 CK', short: 'Step 2 CK', icon: '🩺' },
];

export const PAPERS = [
  {
    id: 's2-2023-07-28', step: 2, year: 2023, month: 7, day: 28,
    title: 'July 2023 (28th)',
    source: 'Recalls from a Step 2 CK sitting, 28 July 2023',
    questions: STEP2_JULY_2023_B,
  },
  {
    id: 's2-2023-07', step: 2, year: 2023, month: 7, day: 15,
    title: 'July 2023',
    source: 'Recalls from Step 2 CK sittings, collected 15 July 2023',
    questions: STEP2_JULY_2023,
  },
  {
    id: 's1-2023-07', step: 1, year: 2023, month: 7, day: 19,
    title: 'July 2023',
    source: 'Recalls from a Step 1 sitting, 19 July 2023',
    questions: JULY_2023,
  },
  {
    id: 's1-2023-04', step: 1, year: 2023, month: 4, day: 23,
    title: 'April 2023',
    source: 'Recalls from a Step 1 sitting, 23 April 2023',
    questions: APRIL_2023,
  },
  {
    id: 's1-2023-06', step: 1, year: 2023, month: 6, day: 30,
    title: 'June 2023',
    source: 'Recalls from a Step 1 sitting, 30 June 2023',
    questions: JUNE_2023,
  },
  {
    id: 's1-2014', step: 1, year: 2014, month: null,
    title: '2014',
    source: 'Recalls from Step 1 sittings in 2014 (recall compilation, first list)',
    questions: RECALLS_2014,
  },
  {
    id: 's1-2014-q1', step: 1, year: 2014, month: null, order: 2,
    title: '2014, 1st quarter', label: '1st quarter (Jan–Mar)',
    source: 'One student\'s recalls of a Step 1 sitting early in 2014 (recall compilation)',
    questions: RECALLS_2014_Q1,
  },
  {
    id: 's1-x01', step: 1, year: 0, month: null, order: 1,
    title: 'Recall set 1',
    source: 'Undated list of Step 1 recalls with answers (recall compilation)',
    questions: RECALL_SET_1,
  },
  {
    id: 's1-x02', step: 1, year: 0, month: null, order: 2,
    title: 'Recall set 2',
    source: 'Undated notes from one Step 1 sitting (recall compilation)',
    questions: RECALL_SET_2,
  },
  {
    id: 's1-x03', step: 1, year: 0, month: null, order: 3,
    title: 'Recall set 3',
    source: 'Undated notes from one Step 1 sitting (recall compilation)',
    questions: RECALL_SET_3,
  },
  {
    id: 's1-x04', step: 1, year: 0, month: null, order: 4,
    title: 'Recall set 4',
    source: 'Undated notes from one Step 1 sitting (recall compilation)',
    questions: RECALL_SET_4,
  },
  {
    id: 's1-x05', step: 1, year: 0, month: null, order: 5,
    title: 'Recall set 5 (5 July)',
    source: 'Notes from a Step 1 sitting on 5 July, year not given (recall compilation)',
    questions: RECALL_SET_5,
  },
  {
    id: 's1-x06', step: 1, year: 0, month: null, order: 6,
    title: 'Recall set 6',
    source: 'Undated notes from one Step 1 sitting, translated (recall compilation)',
    questions: RECALL_SET_6,
  },
  {
    id: 's1-x07', step: 1, year: 0, month: null, order: 7,
    title: 'Recall set 7',
    source: 'Undated notes from one Step 1 sitting, translated (recall compilation)',
    questions: RECALL_SET_7,
  },
  {
    id: 's1-x08', step: 1, year: 0, month: null, order: 8,
    title: 'Recall set 8 (end of August)',
    source: 'Notes from a Step 1 sitting at the end of August, year not given (recall compilation)',
    questions: RECALL_SET_8,
  },
  {
    id: 's1-2015-06', step: 1, year: 2015, month: 6,
    title: 'June 2015',
    source: 'One student\'s recalls of a Step 1 sitting on 2 June 2015 (recall compilation)',
    questions: RECALLS_2015_JUN,
  },
  {
    id: 's1-2015-11', step: 1, year: 2015, month: 11,
    title: 'November 2015',
    source: 'Notes from a Step 1 sitting in Miami, November 2015 (recall compilation)',
    questions: RECALLS_2015_NOV,
  },
  {
    id: 's1-x09', step: 1, year: 0, month: null, order: 9,
    title: 'Recall set 9',
    source: 'Undated notes from one Step 1 sitting, partly in Nepali (recall compilation)',
    questions: RECALL_SET_9,
  },
  {
    id: 's1-x10', step: 1, year: 0, month: null, order: 10,
    title: 'Recall set 10',
    source: 'Undated short answer notes from one Step 1 sitting (recall compilation)',
    questions: RECALL_SET_10,
  },
  {
    id: 's1-x11', step: 1, year: 0, month: null, order: 11,
    title: 'Recall set 11',
    source: 'Undated notes from one Step 1 sitting, written in Arabic (recall compilation)',
    questions: RECALL_SET_11,
  },
  {
    id: 's1-x12', step: 1, year: 0, month: null, order: 12,
    title: 'Recall set 12',
    source: 'Undated short notes from one Step 1 sitting, translated (recall compilation)',
    questions: RECALL_SET_12,
  },
  {
    id: 's1-x13', step: 1, year: 0, month: null, order: 13,
    title: 'Recall set 13 (24 April)',
    source: 'Notes from a Step 1 sitting on 24 April, year not given (recall compilation)',
    questions: RECALL_SET_13,
  },
  {
    id: 's1-x14', step: 1, year: 0, month: null, order: 14,
    title: 'Recall set 14',
    source: 'Undated notes from one Step 1 sitting, partly in Nepali (recall compilation)',
    questions: RECALL_SET_14,
  },
  {
    id: 's1-x15', step: 1, year: 0, month: null, order: 15,
    title: 'Recall set 15',
    source: 'Undated notes from one Step 1 sitting (recall compilation)',
    questions: RECALL_SET_15,
  },
  {
    id: 's1-x16', step: 1, year: 0, month: null, order: 16,
    title: 'Recall set 16 (Tutti Frutti)',
    source: 'Undated notes from one Step 1 sitting (recall compilation)',
    questions: RECALL_SET_16,
  },
  {
    id: 's1-x17', step: 1, year: 0, month: null, order: 17,
    title: 'Recall set 17 (2016/2017)',
    source: 'Recalls dated 2016/2017, no sitting named (recall compilation)',
    questions: RECALL_SET_17,
  },
  {
    id: 's1-x18', step: 1, year: 0, month: null, order: 18,
    title: 'Recall set 18',
    source: 'Undated notes from one Step 1 sitting (recall compilation)',
    questions: RECALL_SET_18,
  },
  {
    id: 's1-x19', step: 1, year: 0, month: null, order: 19,
    title: 'Recall set 19',
    source: 'Three short undated recall lists (recall compilation)',
    questions: RECALL_SET_19,
  },
  {
    id: 's1-x20', step: 1, year: 0, month: null, order: 20,
    title: 'Recall set 20',
    source: 'Undated notes from one Step 1 sitting (recall compilation)',
    questions: RECALL_SET_20,
  },
  {
    id: 's1-x21', step: 1, year: 0, month: null, order: 21,
    title: 'Recall set 21',
    source: 'Undated notes from one Step 1 sitting, around 2017 (recall compilation)',
    questions: RECALL_SET_21,
  },
  {
    id: 's1-x22', step: 1, year: 0, month: null, order: 22,
    title: 'Recall set 22 (May, Beirut)',
    source: 'Notes from a May Step 1 sitting in Beirut, year not given (recall compilation)',
    questions: RECALL_SET_22,
  },
  {
    id: 's1-x23', step: 1, year: 0, month: null, order: 23,
    title: 'Recall set 23',
    source: 'Undated notes from one Step 1 sitting (recall compilation)',
    questions: RECALL_SET_23,
  },
  {
    id: 's1-x24', step: 1, year: 0, month: null, order: 24,
    title: 'Recall set 24',
    source: 'One student\'s brief Step 1 recalls, undated (recall compilation)',
    questions: RECALL_SET_24,
  },
  {
    id: 's1-x25', step: 1, year: 0, month: null, order: 25,
    title: 'Recall set 25',
    source: 'One student\'s list of new questions from a Step 1 sitting, undated (recall compilation)',
    questions: RECALL_SET_25,
  },
  {
    id: 's1-x26', step: 1, year: 0, month: null, order: 26,
    title: 'Recall set 26 (June note)',
    source: 'One student\'s "June note" on a Step 1 sitting, year not given (recall compilation)',
    questions: RECALL_SET_26,
  },
  {
    id: 's1-x27', step: 1, year: 0, month: null, order: 27,
    title: 'Recall set 27',
    source: 'One student\'s rough list of Step 1 recalls, partly in Spanish, undated (recall compilation)',
    questions: RECALL_SET_27,
  },
  {
    id: 's1-2018-05', step: 1, year: 2018, month: 5, day: 20,
    title: 'May 2018',
    source: 'Notes from a Step 1 sitting on 20 May 2018 (recall compilation)',
    questions: RECALLS_2018_MAY,
  },
  {
    id: 's1-2016-a', step: 1, year: 2016, month: null,
    title: '2016', label: 'Sitting of 2/3/2016',
    source: 'One student\'s recalls of a Step 1 sitting dated 2/3/2016 (recall compilation)',
    questions: RECALLS_2016,
  },
];

export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
