import * as core from '../../core';

/**
 * A link to a verification session's results page.
 */
export interface ShareSessionResponse {
  /** The link to the verification session's results page. Anyone with it can open the page until `expires_at`. */
  url: string;
  /** How long the link works, in seconds. */
  expires_in: number;
  /** Time at which the link stops working, in ISO 8601. */
  expires_at: string;
}

/**
 * Cast schema for the ShareSessionResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const shareSessionResponse = core.cast.identity<ShareSessionResponse>();

/**
 * Cast schema for mapping API responses to the ShareSessionResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const shareSessionResponseResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['url', 'expires_in', 'expires_at']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      url: raw['url'],
      expires_in: raw['expires_in'],
      expires_at: raw['expires_at'],
    };
  },
  ['url', 'expires_in', 'expires_at'],
);

/**
 * Cast schema for mapping the ShareSessionResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const shareSessionResponseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { url: raw['url'], expires_in: raw['expires_in'], expires_at: raw['expires_at'] };
  },
  ['url', 'expires_in', 'expires_at'],
);
