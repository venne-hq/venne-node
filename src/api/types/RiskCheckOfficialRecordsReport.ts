import * as core from '../../core';
import { OfficialRecordsCheckState, officialRecordsCheckState } from './OfficialRecordsCheckState';
import {
  RiskCheckOfficialRecordsChecks,
  riskCheckOfficialRecordsChecks,
  riskCheckOfficialRecordsChecksRequest,
  riskCheckOfficialRecordsChecksResponse,
} from './RiskCheckOfficialRecordsChecks';

/**
 * The `OFFICIAL_RECORDS` result.
 */
export interface RiskCheckOfficialRecordsReport {
  /** | Value | Meaning |
|---|---|
| `PASS` | The records match. |
| `PARTIAL` | The records match in part. `reason` says how. |
| `INCONCLUSIVE` | No matching record was found. |
| `NOT_PERFORMED` | The check couldn't run. | */
  state: OfficialRecordsCheckState;
  /** Each official records check. */
  checks: RiskCheckOfficialRecordsChecks;
}

/**
 * Cast schema for the RiskCheckOfficialRecordsReport model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const riskCheckOfficialRecordsReport = core.cast.identity<RiskCheckOfficialRecordsReport>();

/**
 * Cast schema for mapping API responses to the RiskCheckOfficialRecordsReport application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const riskCheckOfficialRecordsReportResponse = core.cast.object(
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
          : riskCheckOfficialRecordsChecksResponse.parse(raw['checks']),
    };
  },
  ['state', 'checks'],
);

/**
 * Cast schema for mapping the RiskCheckOfficialRecordsReport application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const riskCheckOfficialRecordsReportRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      state: raw['state'],
      checks:
        raw['checks'] == null
          ? raw['checks']
          : riskCheckOfficialRecordsChecksRequest.parse(raw['checks']),
    };
  },
  ['state', 'checks'],
);
