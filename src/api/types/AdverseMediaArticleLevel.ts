import * as core from '../../core';

export const AdverseMediaArticleLevel = {
  Pass: 'PASS',
  Review: 'REVIEW',
  Fail: 'FAIL',
} as const;

export type AdverseMediaArticleLevel =
  (typeof AdverseMediaArticleLevel)[keyof typeof AdverseMediaArticleLevel];

export const adverseMediaArticleLevel = core.cast.identity<AdverseMediaArticleLevel>();
