import * as core from '../../core';
import {
  SessionCheck,
  sessionCheck,
  sessionCheckRequest,
  sessionCheckResponse,
} from './SessionCheck';

/**
 * Checks on a referee.
 */
export interface RefereeChecks {
  /** One check's result. */
  professional_email_accepted?: SessionCheck;
}

/**
 * Cast schema for the RefereeChecks model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const refereeChecks = core.cast.identity<RefereeChecks>();

/**
 * Cast schema for mapping API responses to the RefereeChecks application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const refereeChecksResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['professional_email_accepted']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    professional_email_accepted:
      raw['professional_email_accepted'] == null
        ? raw['professional_email_accepted']
        : sessionCheckResponse.parse(raw['professional_email_accepted']),
  };
}, []);

/**
 * Cast schema for mapping the RefereeChecks application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const refereeChecksRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    professional_email_accepted:
      raw['professional_email_accepted'] == null
        ? raw['professional_email_accepted']
        : sessionCheckRequest.parse(raw['professional_email_accepted']),
  };
}, []);
