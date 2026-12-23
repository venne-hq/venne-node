import * as core from '../../core';
import {
  SessionAddress,
  sessionAddress,
  sessionAddressRequest,
  sessionAddressResponse,
} from './SessionAddress';

/**
 * A person's details. Each is `null` when it wasn't collected.
 */
export interface SessionPersonDetails {
  first_name: string | null;
  last_name: string | null;
  /** In `YYYY-MM-DD` format. */
  date_of_birth: string | null;
  email: string | null;
  /** In E.164 format. */
  phone: string | null;
  address: SessionAddress | null;
}

/**
 * Cast schema for the SessionPersonDetails model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const sessionPersonDetails = core.cast.identity<SessionPersonDetails>();

/**
 * Cast schema for mapping API responses to the SessionPersonDetails application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const sessionPersonDetailsResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'first_name',
      'last_name',
      'date_of_birth',
      'email',
      'phone',
      'address',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      first_name: raw['first_name'],
      last_name: raw['last_name'],
      date_of_birth: raw['date_of_birth'],
      email: raw['email'],
      phone: raw['phone'],
      address:
        raw['address'] == null ? raw['address'] : sessionAddressResponse.parse(raw['address']),
    };
  },
  ['first_name', 'last_name', 'date_of_birth', 'email', 'phone', 'address'],
);

/**
 * Cast schema for mapping the SessionPersonDetails application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const sessionPersonDetailsRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      first_name: raw['first_name'],
      last_name: raw['last_name'],
      date_of_birth: raw['date_of_birth'],
      email: raw['email'],
      phone: raw['phone'],
      address:
        raw['address'] == null ? raw['address'] : sessionAddressRequest.parse(raw['address']),
    };
  },
  ['first_name', 'last_name', 'date_of_birth', 'email', 'phone', 'address'],
);
