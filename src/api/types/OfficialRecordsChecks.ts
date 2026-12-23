import * as core from '../../core';
import {
  OfficialRecordsStepCheck,
  officialRecordsStepCheck,
  officialRecordsStepCheckRequest,
  officialRecordsStepCheckResponse,
} from './OfficialRecordsStepCheck';

/**
 * Checks on the person's identity and address in official records.
 */
export interface OfficialRecordsChecks {
  /** One official records check. */
  identity_match?: OfficialRecordsStepCheck;
  /** One official records check. */
  residency_match?: OfficialRecordsStepCheck;
}

/**
 * Cast schema for the OfficialRecordsChecks model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const officialRecordsChecks = core.cast.identity<OfficialRecordsChecks>();

/**
 * Cast schema for mapping API responses to the OfficialRecordsChecks application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const officialRecordsChecksResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['identity_match', 'residency_match']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    identity_match:
      raw['identity_match'] == null
        ? raw['identity_match']
        : officialRecordsStepCheckResponse.parse(raw['identity_match']),
    residency_match:
      raw['residency_match'] == null
        ? raw['residency_match']
        : officialRecordsStepCheckResponse.parse(raw['residency_match']),
  };
}, []);

/**
 * Cast schema for mapping the OfficialRecordsChecks application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const officialRecordsChecksRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    identity_match:
      raw['identity_match'] == null
        ? raw['identity_match']
        : officialRecordsStepCheckRequest.parse(raw['identity_match']),
    residency_match:
      raw['residency_match'] == null
        ? raw['residency_match']
        : officialRecordsStepCheckRequest.parse(raw['residency_match']),
  };
}, []);
