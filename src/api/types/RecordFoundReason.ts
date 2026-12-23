import * as core from '../../core';

export const RecordFoundReason = {
  InvalidShareCode: 'INVALID_SHARE_CODE',
  DetailsDiffer: 'DETAILS_DIFFER',
} as const;

export type RecordFoundReason = (typeof RecordFoundReason)[keyof typeof RecordFoundReason];

export const recordFoundReason = core.cast.identity<RecordFoundReason>();
