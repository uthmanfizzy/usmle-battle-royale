import { JUNE_2023 } from './june2023';
import { JULY_2023 } from './july2023';

/* Past Step 1 papers. month is 1-12, or null when the source gives only the
   year (the chooser then shows "Whole year"). Add a paper: write its bank
   file next to this one, put its figures in public/past-step1/<id>/, and
   add an entry here. */
export const PAPERS = [
  {
    id: '2023-07', year: 2023, month: 7, day: 19,
    title: 'July 2023',
    source: 'Recalls from a Step 1 sitting, 19 July 2023',
    questions: JULY_2023,
  },
  {
    id: '2023-06', year: 2023, month: 6, day: 30,
    title: 'June 2023',
    source: 'Recalls from a Step 1 sitting, 30 June 2023',
    questions: JUNE_2023,
  },
];

export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
