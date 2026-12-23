import * as core from '../../core';

export const BlockReason = {
  IdFraud: 'ID_FRAUD',
  AccountTakeover: 'ACCOUNT_TAKEOVER',
  FalseApplication: 'FALSE_APPLICATION',
  MisuseOfFacility: 'MISUSE_OF_FACILITY',
  SyntheticIdentity: 'SYNTHETIC_IDENTITY',
  StolenIdentity: 'STOLEN_IDENTITY',
  Other: 'OTHER',
} as const;

export type BlockReason = (typeof BlockReason)[keyof typeof BlockReason];

export const blockReason = core.cast.identity<BlockReason>();
