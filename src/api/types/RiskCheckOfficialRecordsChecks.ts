import * as core from '../../core';
import {
  OfficialRecordsCheckResult,
  officialRecordsCheckResult,
  officialRecordsCheckResultRequest,
  officialRecordsCheckResultResponse,
} from './OfficialRecordsCheckResult';

/**
 * Each official records check.
 */
export interface RiskCheckOfficialRecordsChecks {
  /** The result of one official records check. */
  IDENTITY_MATCH: OfficialRecordsCheckResult;
  /** The result of one official records check. */
  RESIDENCY_MATCH: OfficialRecordsCheckResult;
}

/**
 * Cast schema for the RiskCheckOfficialRecordsChecks model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const riskCheckOfficialRecordsChecks = core.cast.identity<RiskCheckOfficialRecordsChecks>();

/**
 * Cast schema for mapping API responses to the RiskCheckOfficialRecordsChecks application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const riskCheckOfficialRecordsChecksResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['IDENTITY_MATCH', 'RESIDENCY_MATCH']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      IDENTITY_MATCH:
        raw['IDENTITY_MATCH'] == null
          ? raw['IDENTITY_MATCH']
          : officialRecordsCheckResultResponse.parse(raw['IDENTITY_MATCH']),
      RESIDENCY_MATCH:
        raw['RESIDENCY_MATCH'] == null
          ? raw['RESIDENCY_MATCH']
          : officialRecordsCheckResultResponse.parse(raw['RESIDENCY_MATCH']),
    };
  },
  ['IDENTITY_MATCH', 'RESIDENCY_MATCH'],
);

/**
 * Cast schema for mapping the RiskCheckOfficialRecordsChecks application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const riskCheckOfficialRecordsChecksRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      IDENTITY_MATCH:
        raw['IDENTITY_MATCH'] == null
          ? raw['IDENTITY_MATCH']
          : officialRecordsCheckResultRequest.parse(raw['IDENTITY_MATCH']),
      RESIDENCY_MATCH:
        raw['RESIDENCY_MATCH'] == null
          ? raw['RESIDENCY_MATCH']
          : officialRecordsCheckResultRequest.parse(raw['RESIDENCY_MATCH']),
    };
  },
  ['IDENTITY_MATCH', 'RESIDENCY_MATCH'],
);
