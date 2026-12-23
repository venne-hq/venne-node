import * as core from '../../core';
import {
  SessionCheck,
  sessionCheck,
  sessionCheckRequest,
  sessionCheckResponse,
} from './SessionCheck';
import {
  RecordFoundCheck,
  recordFoundCheck,
  recordFoundCheckRequest,
  recordFoundCheckResponse,
} from './RecordFoundCheck';
import {
  ValidFromCheck,
  validFromCheck,
  validFromCheckRequest,
  validFromCheckResponse,
} from './ValidFromCheck';
import {
  NotExpiredCheck,
  notExpiredCheck,
  notExpiredCheckRequest,
  notExpiredCheckResponse,
} from './NotExpiredCheck';
import {
  NameMatchCheck,
  nameMatchCheck,
  nameMatchCheckRequest,
  nameMatchCheckResponse,
} from './NameMatchCheck';

/**
 * Checks on a digital ID. Each is left out when it doesn't apply.
 */
export interface DigitalIdStepChecks {
  /** One check's result. */
  fields_complete?: SessionCheck;
  /** A check that an eVisa record was found. */
  record_found?: RecordFoundCheck;
  /** A check that an eVisa's permission has started. */
  valid_from_reached?: ValidFromCheck;
  /** An expiry check. */
  not_expired?: NotExpiredCheck;
  /** A name check. `reason` is left out when the state says it all. */
  name_match?: NameMatchCheck;
  /** One check's result. */
  date_of_birth_match?: SessionCheck;
  /** One check's result. */
  face_match?: SessionCheck;
}

/**
 * Cast schema for the DigitalIdStepChecks model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const digitalIdStepChecks = core.cast.identity<DigitalIdStepChecks>();

/**
 * Cast schema for mapping API responses to the DigitalIdStepChecks application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const digitalIdStepChecksResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>([
    'fields_complete',
    'record_found',
    'valid_from_reached',
    'not_expired',
    'name_match',
    'date_of_birth_match',
    'face_match',
  ]);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    fields_complete:
      raw['fields_complete'] == null
        ? raw['fields_complete']
        : sessionCheckResponse.parse(raw['fields_complete']),
    record_found:
      raw['record_found'] == null
        ? raw['record_found']
        : recordFoundCheckResponse.parse(raw['record_found']),
    valid_from_reached:
      raw['valid_from_reached'] == null
        ? raw['valid_from_reached']
        : validFromCheckResponse.parse(raw['valid_from_reached']),
    not_expired:
      raw['not_expired'] == null
        ? raw['not_expired']
        : notExpiredCheckResponse.parse(raw['not_expired']),
    name_match:
      raw['name_match'] == null
        ? raw['name_match']
        : nameMatchCheckResponse.parse(raw['name_match']),
    date_of_birth_match:
      raw['date_of_birth_match'] == null
        ? raw['date_of_birth_match']
        : sessionCheckResponse.parse(raw['date_of_birth_match']),
    face_match:
      raw['face_match'] == null ? raw['face_match'] : sessionCheckResponse.parse(raw['face_match']),
  };
}, []);

/**
 * Cast schema for mapping the DigitalIdStepChecks application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const digitalIdStepChecksRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    fields_complete:
      raw['fields_complete'] == null
        ? raw['fields_complete']
        : sessionCheckRequest.parse(raw['fields_complete']),
    record_found:
      raw['record_found'] == null
        ? raw['record_found']
        : recordFoundCheckRequest.parse(raw['record_found']),
    valid_from_reached:
      raw['valid_from_reached'] == null
        ? raw['valid_from_reached']
        : validFromCheckRequest.parse(raw['valid_from_reached']),
    not_expired:
      raw['not_expired'] == null
        ? raw['not_expired']
        : notExpiredCheckRequest.parse(raw['not_expired']),
    name_match:
      raw['name_match'] == null
        ? raw['name_match']
        : nameMatchCheckRequest.parse(raw['name_match']),
    date_of_birth_match:
      raw['date_of_birth_match'] == null
        ? raw['date_of_birth_match']
        : sessionCheckRequest.parse(raw['date_of_birth_match']),
    face_match:
      raw['face_match'] == null ? raw['face_match'] : sessionCheckRequest.parse(raw['face_match']),
  };
}, []);
