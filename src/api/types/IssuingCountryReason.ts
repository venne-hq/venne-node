import * as core from '../../core';

export const IssuingCountryReason = {
  NotAccepted: 'NOT_ACCEPTED',
  NotSupported: 'NOT_SUPPORTED',
} as const;

export type IssuingCountryReason = (typeof IssuingCountryReason)[keyof typeof IssuingCountryReason];

export const issuingCountryReason = core.cast.identity<IssuingCountryReason>();
