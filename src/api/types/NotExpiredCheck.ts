import * as core from '../../core';
import { SessionCheckState, sessionCheckState } from './SessionCheckState';
import { NotExpiredReason, notExpiredReason } from './NotExpiredReason';

/**
 * An expiry check.
 */
export interface NotExpiredCheck {
  /** | Value | Meaning |
|---|---|
| `PASS` | The check passed. |
| `FAIL` | The check failed. `reason` says how, when it could fail more than one way. |
| `INCONCLUSIVE` | What the check needs couldn't be read. `reason` says why, when it isn't that. |
| `NOT_PERFORMED` | The check didn't run. | */
  state: SessionCheckState;
  /** How confident the check was, from 0 to 100. Present on checks that score. */
  score?: number | null;
  /** | Value | Meaning |
|---|---|
| `EXPIRED` | The document has expired. |
| `EXPIRED_BEYOND_GRACE_PERIOD` | It expired longer ago than the flow allows. |
| `NO_EXPIRY_DATE` | Inconclusive, as the document shows no expiry date. |
| `UNRECOGNISED_STATUS` | Inconclusive, as an eVisa's status couldn't be read. | */
  reason?: NotExpiredReason;
}

/**
 * Cast schema for the NotExpiredCheck model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const notExpiredCheck = core.cast.identity<NotExpiredCheck>();

/**
 * Cast schema for mapping API responses to the NotExpiredCheck application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const notExpiredCheckResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['state', 'score', 'reason']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, state: raw['state'], score: raw['score'], reason: raw['reason'] };
  },
  ['state'],
);

/**
 * Cast schema for mapping the NotExpiredCheck application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const notExpiredCheckRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { state: raw['state'], score: raw['score'], reason: raw['reason'] };
  },
  ['state'],
);
