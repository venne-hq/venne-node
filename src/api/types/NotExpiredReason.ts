import * as core from '../../core';

export const NotExpiredReason = {
  Expired: 'EXPIRED',
  ExpiredBeyondGracePeriod: 'EXPIRED_BEYOND_GRACE_PERIOD',
  NoExpiryDate: 'NO_EXPIRY_DATE',
  UnrecognisedStatus: 'UNRECOGNISED_STATUS',
} as const;

export type NotExpiredReason = (typeof NotExpiredReason)[keyof typeof NotExpiredReason];

export const notExpiredReason = core.cast.identity<NotExpiredReason>();
