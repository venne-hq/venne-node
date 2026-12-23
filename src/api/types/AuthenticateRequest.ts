import * as core from '../../core';

/**
 * Your client ID and a secret key.
 */
export interface AuthenticateRequest {
  /** Your client ID, from API integration in the dashboard. */
  client_id: string;
  /** Your secret key. A sandbox key creates a sandbox token, and a live key a live one. */
  client_secret: string;
}

/**
 * Cast schema for the AuthenticateRequest model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const authenticateRequest = core.cast.identity<AuthenticateRequest>();

/**
 * Cast schema for mapping API responses to the AuthenticateRequest application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const authenticateRequestResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['client_id', 'client_secret']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, client_id: raw['client_id'], client_secret: raw['client_secret'] };
  },
  ['client_id', 'client_secret'],
);

/**
 * Cast schema for mapping the AuthenticateRequest application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const authenticateRequestRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { client_id: raw['client_id'], client_secret: raw['client_secret'] };
  },
  ['client_id', 'client_secret'],
);
