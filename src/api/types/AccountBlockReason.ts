import * as core from '../../core';

export const AccountBlockReason = {
  IdFraud: 'ID_FRAUD',
  AccountTakeover: 'ACCOUNT_TAKEOVER',
  FalseApplication: 'FALSE_APPLICATION',
  MisuseOfFacility: 'MISUSE_OF_FACILITY',
  SyntheticIdentity: 'SYNTHETIC_IDENTITY',
  StolenIdentity: 'STOLEN_IDENTITY',
  Other: 'OTHER',
  MatchedBlockedPerson: 'MATCHED_BLOCKED_PERSON',
} as const;

export type AccountBlockReason = (typeof AccountBlockReason)[keyof typeof AccountBlockReason];

export const accountBlockReason = core.cast.identity<AccountBlockReason>();
