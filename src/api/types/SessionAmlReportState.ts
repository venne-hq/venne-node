import * as core from '../../core';

export const SessionAmlReportState = {
  Pass: 'PASS',
  Fail: 'FAIL',
  NotPerformed: 'NOT_PERFORMED',
} as const;

export type SessionAmlReportState =
  (typeof SessionAmlReportState)[keyof typeof SessionAmlReportState];

export const sessionAmlReportState = core.cast.identity<SessionAmlReportState>();
