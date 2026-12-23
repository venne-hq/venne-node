import * as core from '../../core';

export const IssuerRecordReason = {
  NotFound: 'NOT_FOUND',
  DetailsDiffer: 'DETAILS_DIFFER',
} as const;

export type IssuerRecordReason = (typeof IssuerRecordReason)[keyof typeof IssuerRecordReason];

export const issuerRecordReason = core.cast.identity<IssuerRecordReason>();
