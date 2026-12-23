import * as core from '../../core';

export const SessionReviewOutcome = {
  Approved: 'APPROVED',
  Rejected: 'REJECTED',
} as const;

export type SessionReviewOutcome = (typeof SessionReviewOutcome)[keyof typeof SessionReviewOutcome];

export const sessionReviewOutcome = core.cast.identity<SessionReviewOutcome>();
