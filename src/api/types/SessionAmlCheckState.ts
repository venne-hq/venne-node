import * as core from '../../core';

export const SessionAmlCheckState = {
  Pass: 'PASS',
  Fail: 'FAIL',
  NotPerformed: 'NOT_PERFORMED',
} as const;

export type SessionAmlCheckState = (typeof SessionAmlCheckState)[keyof typeof SessionAmlCheckState];

export const sessionAmlCheckState = core.cast.identity<SessionAmlCheckState>();
