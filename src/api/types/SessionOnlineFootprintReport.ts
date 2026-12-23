import * as core from '../../core';
import {
  SessionOnlineFootprintReportState,
  sessionOnlineFootprintReportState,
} from './SessionOnlineFootprintReportState';
import {
  SessionOnlineFootprintChecks,
  sessionOnlineFootprintChecks,
  sessionOnlineFootprintChecksRequest,
  sessionOnlineFootprintChecksResponse,
} from './SessionOnlineFootprintChecks';

/**
 * The history of the person's email address and phone number.
 */
export interface SessionOnlineFootprintReport {
  /** | Value | Meaning |
|---|---|
| `PASS` | Every score is at or above the threshold. |
| `FAIL` | A score is below it. |
| `PARTIAL` | One score passed and the other couldn't run. |
| `NOT_PERFORMED` | No score could run. | */
  state: SessionOnlineFootprintReportState;
  /** Each online footprint score. Left out when the session had no email address or phone number. */
  checks: SessionOnlineFootprintChecks;
}

export namespace SessionOnlineFootprintReport {
  export type State = SessionOnlineFootprintReportState;
  export const State = SessionOnlineFootprintReportState;
}

/**
 * Cast schema for the SessionOnlineFootprintReport model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const sessionOnlineFootprintReport = core.cast.identity<SessionOnlineFootprintReport>();

/**
 * Cast schema for mapping API responses to the SessionOnlineFootprintReport application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const sessionOnlineFootprintReportResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['state', 'checks']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      state: raw['state'],
      checks:
        raw['checks'] == null
          ? raw['checks']
          : sessionOnlineFootprintChecksResponse.parse(raw['checks']),
    };
  },
  ['state', 'checks'],
);

/**
 * Cast schema for mapping the SessionOnlineFootprintReport application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const sessionOnlineFootprintReportRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      state: raw['state'],
      checks:
        raw['checks'] == null
          ? raw['checks']
          : sessionOnlineFootprintChecksRequest.parse(raw['checks']),
    };
  },
  ['state', 'checks'],
);
