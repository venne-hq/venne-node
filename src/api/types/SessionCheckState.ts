import * as core from '../../core';

export const SessionCheckState = {
  Pass: 'PASS',
  Fail: 'FAIL',
  Inconclusive: 'INCONCLUSIVE',
  NotPerformed: 'NOT_PERFORMED',
} as const;

export type SessionCheckState = (typeof SessionCheckState)[keyof typeof SessionCheckState];

export const sessionCheckState = core.cast.identity<SessionCheckState>();
