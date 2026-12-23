import * as core from '../../core';

export const NameMatchReason = {
  PartialMatch: 'PARTIAL_MATCH',
  NoMatch: 'NO_MATCH',
} as const;

export type NameMatchReason = (typeof NameMatchReason)[keyof typeof NameMatchReason];

export const nameMatchReason = core.cast.identity<NameMatchReason>();
