import * as core from '../../core';
import { AmlCheckState, amlCheckState } from './AmlCheckState';
import {
  RiskCheckAmlChecks,
  riskCheckAmlChecks,
  riskCheckAmlChecksRequest,
  riskCheckAmlChecksResponse,
} from './RiskCheckAmlChecks';

/**
 * The `AML` result.
 */
export interface RiskCheckAmlReport {
  /** | Value | Meaning |
|---|---|
| `PASS` | No match at or above the `aml` threshold. |
| `FAIL` | A match at or above the `aml` threshold. |
| `NOT_PERFORMED` | The search couldn't run. | */
  state: AmlCheckState;
  /** Each AML check. */
  checks: RiskCheckAmlChecks;
}

/**
 * Cast schema for the RiskCheckAmlReport model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const riskCheckAmlReport = core.cast.identity<RiskCheckAmlReport>();

/**
 * Cast schema for mapping API responses to the RiskCheckAmlReport application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const riskCheckAmlReportResponse = core.cast.object(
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
        raw['checks'] == null ? raw['checks'] : riskCheckAmlChecksResponse.parse(raw['checks']),
    };
  },
  ['state', 'checks'],
);

/**
 * Cast schema for mapping the RiskCheckAmlReport application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const riskCheckAmlReportRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      state: raw['state'],
      checks:
        raw['checks'] == null ? raw['checks'] : riskCheckAmlChecksRequest.parse(raw['checks']),
    };
  },
  ['state', 'checks'],
);
