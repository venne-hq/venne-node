import * as core from '../../core';

export const SessionOnlineFootprintReportState = {
  Pass: 'PASS',
  Fail: 'FAIL',
  Partial: 'PARTIAL',
  NotPerformed: 'NOT_PERFORMED',
} as const;

export type SessionOnlineFootprintReportState =
  (typeof SessionOnlineFootprintReportState)[keyof typeof SessionOnlineFootprintReportState];

export const sessionOnlineFootprintReportState =
  core.cast.identity<SessionOnlineFootprintReportState>();
