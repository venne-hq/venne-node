import * as core from '../../core';

export const SessionIdentityProfile = {
  M1A: 'M1A',
  M2C: 'M2C',
} as const;

export type SessionIdentityProfile =
  (typeof SessionIdentityProfile)[keyof typeof SessionIdentityProfile];

export const sessionIdentityProfile = core.cast.identity<SessionIdentityProfile>();
