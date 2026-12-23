import * as core from '../../core';

export const AdverseMediaState = {
  Pass: 'PASS',
  Review: 'REVIEW',
  Fail: 'FAIL',
  NotPerformed: 'NOT_PERFORMED',
} as const;

export type AdverseMediaState = (typeof AdverseMediaState)[keyof typeof AdverseMediaState];

export const adverseMediaState = core.cast.identity<AdverseMediaState>();
