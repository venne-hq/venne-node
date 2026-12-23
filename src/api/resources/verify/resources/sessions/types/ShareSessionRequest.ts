import * as core from '../../../../../../core';
import { ShareSessionRequest } from '../client/requests/ShareSessionRequest';

/**
 * How long a share link works.
 */
export type { ShareSessionRequest };

/**
 * Cast schema for the ShareSessionRequest model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const shareSessionRequest = core.cast.identity<ShareSessionRequest>();

/**
 * Cast schema for mapping API responses to the ShareSessionRequest application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const shareSessionRequestResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['expires_in']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return { ...__extras, expires_in: raw['expires_in'] };
}, []);

/**
 * Cast schema for mapping the ShareSessionRequest application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const shareSessionRequestRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return { expires_in: raw['expires_in'] };
}, []);
