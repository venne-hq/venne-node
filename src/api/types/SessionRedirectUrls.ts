import * as core from '../../core';

export interface SessionRedirectUrls {
  /** Where to send the person when they're verified. */
  verified?: string;
  /** Where to send the person when they finish but the result isn't final yet. */
  pending?: string;
  /** Where to send the person when verification fails. */
  failed?: string;
}

/**
 * Cast schema for the SessionRedirectUrls model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const sessionRedirectUrls = core.cast.identity<SessionRedirectUrls>();

/**
 * Cast schema for mapping API responses to the SessionRedirectUrls application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const sessionRedirectUrlsResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['verified', 'pending', 'failed']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return { ...__extras, verified: raw['verified'], pending: raw['pending'], failed: raw['failed'] };
}, []);

/**
 * Cast schema for mapping the SessionRedirectUrls application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const sessionRedirectUrlsRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return { verified: raw['verified'], pending: raw['pending'], failed: raw['failed'] };
}, []);
