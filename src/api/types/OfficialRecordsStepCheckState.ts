import * as core from '../../core';

export const OfficialRecordsStepCheckState = {
  Pass: 'PASS',
  Partial: 'PARTIAL',
  Inconclusive: 'INCONCLUSIVE',
  NotPerformed: 'NOT_PERFORMED',
} as const;

export type OfficialRecordsStepCheckState =
  (typeof OfficialRecordsStepCheckState)[keyof typeof OfficialRecordsStepCheckState];

export const officialRecordsStepCheckState = core.cast.identity<OfficialRecordsStepCheckState>();
