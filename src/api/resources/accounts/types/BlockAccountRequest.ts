import * as core from '../../../../core';
import { BlockReason, blockReason } from '../../../types/BlockReason';
import { BlockAccountRequest } from '../client/requests/BlockAccountRequest';

/**
 * Why you're blocking the account.
 */
export type { BlockAccountRequest };

/**
 * Cast schema for the BlockAccountRequest model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const blockAccountRequest = core.cast.identity<BlockAccountRequest>();

/**
 * Cast schema for mapping API responses to the BlockAccountRequest application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const blockAccountRequestResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['reason', 'description']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, reason: raw['reason'], description: raw['description'] };
  },
  ['reason'],
);

/**
 * Cast schema for mapping the BlockAccountRequest application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const blockAccountRequestRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { reason: raw['reason'], description: raw['description'] };
  },
  ['reason'],
);
