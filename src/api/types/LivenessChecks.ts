import * as core from '../../core';
import {
  SessionCheck,
  sessionCheck,
  sessionCheckRequest,
  sessionCheckResponse,
} from './SessionCheck';

/**
 * Checks on the liveness scan.
 */
export interface LivenessChecks {
  /** One check's result. */
  live_person?: SessionCheck;
  /** One check's result. */
  face_match?: SessionCheck;
  /** One check's result. */
  not_the_person?: SessionCheck;
}

/**
 * Cast schema for the LivenessChecks model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const livenessChecks = core.cast.identity<LivenessChecks>();

/**
 * Cast schema for mapping API responses to the LivenessChecks application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const livenessChecksResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['live_person', 'face_match', 'not_the_person']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    live_person:
      raw['live_person'] == null
        ? raw['live_person']
        : sessionCheckResponse.parse(raw['live_person']),
    face_match:
      raw['face_match'] == null ? raw['face_match'] : sessionCheckResponse.parse(raw['face_match']),
    not_the_person:
      raw['not_the_person'] == null
        ? raw['not_the_person']
        : sessionCheckResponse.parse(raw['not_the_person']),
  };
}, []);

/**
 * Cast schema for mapping the LivenessChecks application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const livenessChecksRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    live_person:
      raw['live_person'] == null
        ? raw['live_person']
        : sessionCheckRequest.parse(raw['live_person']),
    face_match:
      raw['face_match'] == null ? raw['face_match'] : sessionCheckRequest.parse(raw['face_match']),
    not_the_person:
      raw['not_the_person'] == null
        ? raw['not_the_person']
        : sessionCheckRequest.parse(raw['not_the_person']),
  };
}, []);
