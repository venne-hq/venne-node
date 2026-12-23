import * as core from '../../core';
import { AlertStatus, alertStatus } from './AlertStatus';
import { AlertMatch, alertMatch, alertMatchRequest, alertMatchResponse } from './AlertMatch';

/**
 * An alert raised when monitoring finds the account's person on a sanctions list, watchlist or list of politically exposed persons.
 */
export interface AmlAlertResponse {
  /** The ID of the alert, prefixed with `alr_`. */
  id: string;
  /** | Value | Meaning |
|---|---|
| `NEW` | Nobody has reviewed the alert yet. |
| `REVIEWED` | The alert has been reviewed, through the API or the dashboard. | */
  status: AlertStatus;
  /** The ID of the account the alert is about, prefixed with `acc_`. */
  account_id: string;
  /** The entities that matched when the alert was raised. */
  matches: AlertMatch[];
  /** Time at which the alert was raised, in ISO 8601. */
  created_at: string;
  /** Time at which the alert was reviewed, in ISO 8601. `null` when it hasn't been reviewed. */
  reviewed_at: string | null;
}

/**
 * Cast schema for the AmlAlertResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const amlAlertResponse = core.cast.identity<AmlAlertResponse>();

/**
 * Cast schema for mapping API responses to the AmlAlertResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const amlAlertResponseResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'id',
      'status',
      'account_id',
      'matches',
      'created_at',
      'reviewed_at',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      id: raw['id'],
      status: raw['status'],
      account_id: raw['account_id'],
      matches: Array.isArray(raw['matches'])
        ? (raw['matches'] as any[]).map((v: any) => (v == null ? v : alertMatchResponse.parse(v)))
        : (raw['matches'] as any),
      created_at: raw['created_at'],
      reviewed_at: raw['reviewed_at'],
    };
  },
  ['id', 'status', 'account_id', 'matches', 'created_at', 'reviewed_at'],
);

/**
 * Cast schema for mapping the AmlAlertResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const amlAlertResponseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      id: raw['id'],
      status: raw['status'],
      account_id: raw['account_id'],
      matches: Array.isArray(raw['matches'])
        ? (raw['matches'] as any[]).map((v: any) => (v == null ? v : alertMatchRequest.parse(v)))
        : (raw['matches'] as any),
      created_at: raw['created_at'],
      reviewed_at: raw['reviewed_at'],
    };
  },
  ['id', 'status', 'account_id', 'matches', 'created_at', 'reviewed_at'],
);
