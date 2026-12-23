import * as core from '../../core';

/**
 * Where the person is sent when they finish, by outcome. `null` uses the flow's URL.
 */
export interface RetrieveSessionRedirectUrls {
  verified: string | null;
  pending: string | null;
  failed: string | null;
}

/**
 * Cast schema for the RetrieveSessionRedirectUrls model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const retrieveSessionRedirectUrls = core.cast.identity<RetrieveSessionRedirectUrls>();

/**
 * Cast schema for mapping API responses to the RetrieveSessionRedirectUrls application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const retrieveSessionRedirectUrlsResponse = core.cast.object(
  (raw: any): any => {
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
    return {
      ...__extras,
      verified: raw['verified'],
      pending: raw['pending'],
      failed: raw['failed'],
    };
  },
  ['verified', 'pending', 'failed'],
);

/**
 * Cast schema for mapping the RetrieveSessionRedirectUrls application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const retrieveSessionRedirectUrlsRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { verified: raw['verified'], pending: raw['pending'], failed: raw['failed'] };
  },
  ['verified', 'pending', 'failed'],
);
