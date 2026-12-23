import * as core from '../../core';

export const OfficialRecordsStepCheckReason = {
  DateOfBirthDiffers: 'DATE_OF_BIRTH_DIFFERS',
  DateOfBirthClose: 'DATE_OF_BIRTH_CLOSE',
  NoDateOfBirthOnRecord: 'NO_DATE_OF_BIRTH_ON_RECORD',
  PartialAddress: 'PARTIAL_ADDRESS',
  WeakIdentity: 'WEAK_IDENTITY',
} as const;

export type OfficialRecordsStepCheckReason =
  (typeof OfficialRecordsStepCheckReason)[keyof typeof OfficialRecordsStepCheckReason];

export const officialRecordsStepCheckReason = core.cast.identity<OfficialRecordsStepCheckReason>();
