import * as core from '../../core';

export const ValidFromReason = {
  UnrecognisedStatus: 'UNRECOGNISED_STATUS',
} as const;

export type ValidFromReason = (typeof ValidFromReason)[keyof typeof ValidFromReason];

export const validFromReason = core.cast.identity<ValidFromReason>();
