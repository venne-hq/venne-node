import * as core from '../../core';
import {
  AlertResponse,
  alertResponse,
  alertResponseRequest,
  alertResponseResponse,
} from './AlertResponse';

/**
 * A page of alerts.
 */
export interface ListAlertsResponse {
  /** The alerts on this page, newest first. */
  data: AlertResponse[];
  /** Whether there are more alerts after this page. */
  has_more: boolean;
  /** Send it as `cursor` to get the next page. `null` on the last page. */
  next_cursor: string | null;
}

/**
 * Cast schema for the ListAlertsResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const listAlertsResponse = core.cast.identity<ListAlertsResponse>();

/**
 * Cast schema for mapping API responses to the ListAlertsResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const listAlertsResponseResponse = core.cast.object(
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
      data: raw['data'],
      has_more: raw['has_more'],
      next_cursor: raw['next_cursor'],
    };
  },
  ['data', 'has_more', 'next_cursor'],
);

/**
 * Cast schema for mapping the ListAlertsResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const listAlertsResponseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { data: raw['data'], has_more: raw['has_more'], next_cursor: raw['next_cursor'] };
  },
  ['data', 'has_more', 'next_cursor'],
);
