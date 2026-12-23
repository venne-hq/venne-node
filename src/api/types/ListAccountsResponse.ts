import * as core from '../../core';
import {
  AccountResponse,
  accountResponse,
  accountResponseRequest,
  accountResponseResponse,
} from './AccountResponse';

/**
 * A page of accounts.
 */
export interface ListAccountsResponse {
  /** The accounts on this page, newest first. */
  data: AccountResponse[];
  /** Whether there are more accounts after this page. */
  has_more: boolean;
  /** Send it as `cursor` to get the next page. `null` on the last page. */
  next_cursor: string | null;
}

/**
 * Cast schema for the ListAccountsResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const listAccountsResponse = core.cast.identity<ListAccountsResponse>();

/**
 * Cast schema for mapping API responses to the ListAccountsResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const listAccountsResponseResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['data', 'has_more', 'next_cursor']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      data: Array.isArray(raw['data'])
        ? (raw['data'] as any[]).map((v: any) => (v == null ? v : accountResponseResponse.parse(v)))
        : (raw['data'] as any),
      has_more: raw['has_more'],
      next_cursor: raw['next_cursor'],
    };
  },
  ['data', 'has_more', 'next_cursor'],
);

/**
 * Cast schema for mapping the ListAccountsResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const listAccountsResponseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      data: Array.isArray(raw['data'])
        ? (raw['data'] as any[]).map((v: any) => (v == null ? v : accountResponseRequest.parse(v)))
        : (raw['data'] as any),
      has_more: raw['has_more'],
      next_cursor: raw['next_cursor'],
    };
  },
  ['data', 'has_more', 'next_cursor'],
);
