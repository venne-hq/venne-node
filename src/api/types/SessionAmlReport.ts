import * as core from '../../core';
import { SessionAmlReportState, sessionAmlReportState } from './SessionAmlReportState';
import {
  SessionAmlMatch,
  sessionAmlMatch,
  sessionAmlMatchRequest,
  sessionAmlMatchResponse,
} from './SessionAmlMatch';
import {
  SessionAmlChecks,
  sessionAmlChecks,
  sessionAmlChecksRequest,
  sessionAmlChecksResponse,
} from './SessionAmlChecks';

/**
 * Sanctions, watchlist and PEP screening.
 */
export interface SessionAmlReport {
  /** | Value | Meaning |
|---|---|
| `PASS` | No match at or above `threshold`. |
| `FAIL` | A match at or above `threshold`. |
| `NOT_PERFORMED` | The search couldn't run. | */
  state: SessionAmlReportState;
  /** The match score, from 0 to 100, at or above which an entry fails. */
  threshold: number | null;
  matches: SessionAmlMatch[];
  /** Each AML check. */
  checks: SessionAmlChecks;
}

export namespace SessionAmlReport {
  export type State = SessionAmlReportState;
  export const State = SessionAmlReportState;
}

/**
 * Cast schema for the SessionAmlReport model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const sessionAmlReport = core.cast.identity<SessionAmlReport>();

/**
 * Cast schema for mapping API responses to the SessionAmlReport application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const sessionAmlReportResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['state', 'threshold', 'matches', 'checks']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      state: raw['state'],
      threshold: raw['threshold'],
      matches: Array.isArray(raw['matches'])
        ? (raw['matches'] as any[]).map((v: any) =>
            v == null ? v : sessionAmlMatchResponse.parse(v),
          )
        : (raw['matches'] as any),
      checks: raw['checks'] == null ? raw['checks'] : sessionAmlChecksResponse.parse(raw['checks']),
    };
  },
  ['state', 'threshold', 'matches', 'checks'],
);

/**
 * Cast schema for mapping the SessionAmlReport application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const sessionAmlReportRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      state: raw['state'],
      threshold: raw['threshold'],
      matches: Array.isArray(raw['matches'])
        ? (raw['matches'] as any[]).map((v: any) =>
            v == null ? v : sessionAmlMatchRequest.parse(v),
          )
        : (raw['matches'] as any),
      checks: raw['checks'] == null ? raw['checks'] : sessionAmlChecksRequest.parse(raw['checks']),
    };
  },
  ['state', 'threshold', 'matches', 'checks'],
);
