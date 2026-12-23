import * as core from '../../core';

export const RefereeSessionStatus = {
  InProgress: 'IN_PROGRESS',
  Processing: 'PROCESSING',
  Verified: 'VERIFIED',
  Review: 'REVIEW',
  Cancelled: 'CANCELLED',
  LockedOut: 'LOCKED_OUT',
  Blocked: 'BLOCKED',
  Expired: 'EXPIRED',
  VouchCompleted: 'VOUCH_COMPLETED',
} as const;

export type RefereeSessionStatus = (typeof RefereeSessionStatus)[keyof typeof RefereeSessionStatus];

export const refereeSessionStatus = core.cast.identity<RefereeSessionStatus>();
