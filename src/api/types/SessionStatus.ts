import * as core from '../../core';

export const SessionStatus = {
  InProgress: 'IN_PROGRESS',
  Processing: 'PROCESSING',
  Verified: 'VERIFIED',
  Review: 'REVIEW',
  Cancelled: 'CANCELLED',
  LockedOut: 'LOCKED_OUT',
  Blocked: 'BLOCKED',
  Expired: 'EXPIRED',
} as const;

export type SessionStatus = (typeof SessionStatus)[keyof typeof SessionStatus];

export const sessionStatus = core.cast.identity<SessionStatus>();
