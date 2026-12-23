import * as core from '../../core';
import { SessionCheckState, sessionCheckState } from './SessionCheckState';
import { RecordFoundReason, recordFoundReason } from './RecordFoundReason';

/**
 * A check that an eVisa record was found.
 */
export interface RecordFoundCheck {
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
| `INVALID_SHARE_CODE` | The share code wasn't recognised. |
| `DETAILS_DIFFER` | The details don't match the share code. | */
  reason?: RecordFoundReason;
}

/**
 * Cast schema for the RecordFoundCheck model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const recordFoundCheck = core.cast.identity<RecordFoundCheck>();

/**
 * Cast schema for mapping API responses to the RecordFoundCheck application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const recordFoundCheckResponse = core.cast.object(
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
 * Cast schema for mapping the RecordFoundCheck application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const recordFoundCheckRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { state: raw['state'], score: raw['score'], reason: raw['reason'] };
  },
  ['state'],
);
