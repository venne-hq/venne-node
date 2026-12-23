import * as core from '../../core';

export const OfficialRecordsCheckReason = {
  NoIdentityMatch: 'NO_IDENTITY_MATCH',
  NoResidencyMatch: 'NO_RESIDENCY_MATCH',
  PartialAddressMatch: 'PARTIAL_ADDRESS_MATCH',
  WeakIdentityWithFullAddress: 'WEAK_IDENTITY_WITH_FULL_ADDRESS',
  DobNotMatched: 'DOB_NOT_MATCHED',
  DobFuzzyMatch: 'DOB_FUZZY_MATCH',
  NoDobData: 'NO_DOB_DATA',
} as const;

export type OfficialRecordsCheckReason =
  (typeof OfficialRecordsCheckReason)[keyof typeof OfficialRecordsCheckReason];

export const officialRecordsCheckReason = core.cast.identity<OfficialRecordsCheckReason>();
