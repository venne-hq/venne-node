import * as core from '../../core';

export const SessionOnlineFootprintCheckState = {
  Pass: 'PASS',
  Fail: 'FAIL',
  Partial: 'PARTIAL',
  NotPerformed: 'NOT_PERFORMED',
} as const;

export type SessionOnlineFootprintCheckState =
  (typeof SessionOnlineFootprintCheckState)[keyof typeof SessionOnlineFootprintCheckState];

export const sessionOnlineFootprintCheckState =
  core.cast.identity<SessionOnlineFootprintCheckState>();
