import * as core from '../../core';
import {
  AmlCheckResult,
  amlCheckResult,
  amlCheckResultRequest,
  amlCheckResultResponse,
} from './AmlCheckResult';

/**
 * Each AML check.
 */
export interface RiskCheckAmlChecks {
  /** The result of the AML check. */
  AML_SANCTIONS_CHECK: AmlCheckResult;
}

/**
 * Cast schema for the RiskCheckAmlChecks model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const riskCheckAmlChecks = core.cast.identity<RiskCheckAmlChecks>();

/**
 * Cast schema for mapping API responses to the RiskCheckAmlChecks application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const riskCheckAmlChecksResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['AML_SANCTIONS_CHECK']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      AML_SANCTIONS_CHECK:
        raw['AML_SANCTIONS_CHECK'] == null
          ? raw['AML_SANCTIONS_CHECK']
          : amlCheckResultResponse.parse(raw['AML_SANCTIONS_CHECK']),
    };
  },
  ['AML_SANCTIONS_CHECK'],
);

/**
 * Cast schema for mapping the RiskCheckAmlChecks application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const riskCheckAmlChecksRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      AML_SANCTIONS_CHECK:
        raw['AML_SANCTIONS_CHECK'] == null
          ? raw['AML_SANCTIONS_CHECK']
          : amlCheckResultRequest.parse(raw['AML_SANCTIONS_CHECK']),
    };
  },
  ['AML_SANCTIONS_CHECK'],
);
