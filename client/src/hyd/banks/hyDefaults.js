import { HY_PREFERENCES } from '../preferences';
import { ALL_LABS } from '../uwc/labs';
import { labsFromStem } from '../stemLabs';

export const HYF = {
  ...HY_PREFERENCES,
  extras: true,
  hyf: true,
  labs: (_id, card) => labsFromStem(card),
  allLabs: ALL_LABS,
};
