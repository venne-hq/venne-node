import * as core from '../../core';
import { AlertStatus, alertStatus } from './AlertStatus';
import { FraudMatchedOn, fraudMatchedOn } from './FraudMatchedOn';

/**
 * An alert raised when a person blocked on the Venne network matches the account's email address or face. It never says who blocked the person, or why.
 */
export interface FraudAlertResponse {
  /** The ID of the alert, prefixed with `alr_`. */
  id: string;
  /** | Value | Meaning |
|---|---|
| `NEW` | Nobody has reviewed the alert yet. |
| `REVIEWED` | The alert has been reviewed, through the API or the dashboard. | */
  status: AlertStatus;
  /** The ID of the account the alert is about, prefixed with `acc_`. */
  account_id: string;
  /** The details that matched the blocked person. */
  matched_on: FraudMatchedOn[];
  /** Time at which the alert was raised, in ISO 8601. */
  created_at: string;
  /** Time at which the alert was reviewed, in ISO 8601. `null` when it hasn't been reviewed. */
  reviewed_at: string | null;
}

/**
 * Cast schema for the FraudAlertResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const fraudAlertResponse = core.cast.identity<FraudAlertResponse>();

/**
 * Cast schema for mapping API responses to the FraudAlertResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const fraudAlertResponseResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'id',
      'status',
      'account_id',
      'matched_on',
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
      matched_on: raw['matched_on'],
      created_at: raw['created_at'],
      reviewed_at: raw['reviewed_at'],
    };
  },
  ['id', 'status', 'account_id', 'matched_on', 'created_at', 'reviewed_at'],
);

/**
 * Cast schema for mapping the FraudAlertResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const fraudAlertResponseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      id: raw['id'],
      status: raw['status'],
      account_id: raw['account_id'],
      matched_on: raw['matched_on'],
      created_at: raw['created_at'],
      reviewed_at: raw['reviewed_at'],
    };
  },
  ['id', 'status', 'account_id', 'matched_on', 'created_at', 'reviewed_at'],
);
