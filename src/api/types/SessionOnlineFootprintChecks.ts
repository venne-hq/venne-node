import * as core from '../../core';
import {
  SessionOnlineFootprintCheck,
  sessionOnlineFootprintCheck,
  sessionOnlineFootprintCheckRequest,
  sessionOnlineFootprintCheckResponse,
} from './SessionOnlineFootprintCheck';

/**
 * Each online footprint score. Left out when the session had no email address or phone number.
 */
export interface SessionOnlineFootprintChecks {
  /** One online footprint score. */
  email_score?: SessionOnlineFootprintCheck;
  /** One online footprint score. */
  phone_score?: SessionOnlineFootprintCheck;
}

/**
 * Cast schema for the SessionOnlineFootprintChecks model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const sessionOnlineFootprintChecks = core.cast.identity<SessionOnlineFootprintChecks>();

/**
 * Cast schema for mapping API responses to the SessionOnlineFootprintChecks application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const sessionOnlineFootprintChecksResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['email_score', 'phone_score']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    email_score:
      raw['email_score'] == null
        ? raw['email_score']
        : sessionOnlineFootprintCheckResponse.parse(raw['email_score']),
    phone_score:
      raw['phone_score'] == null
        ? raw['phone_score']
        : sessionOnlineFootprintCheckResponse.parse(raw['phone_score']),
  };
}, []);

/**
 * Cast schema for mapping the SessionOnlineFootprintChecks application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const sessionOnlineFootprintChecksRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    email_score:
      raw['email_score'] == null
        ? raw['email_score']
        : sessionOnlineFootprintCheckRequest.parse(raw['email_score']),
    phone_score:
      raw['phone_score'] == null
        ? raw['phone_score']
        : sessionOnlineFootprintCheckRequest.parse(raw['phone_score']),
  };
}, []);
