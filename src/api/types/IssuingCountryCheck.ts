import * as core from '../../core';
import { SessionCheckState, sessionCheckState } from './SessionCheckState';
import { IssuingCountryReason, issuingCountryReason } from './IssuingCountryReason';

/**
 * An issuing country check.
 */
export interface IssuingCountryCheck {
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
| `NOT_ACCEPTED` | The flow doesn't accept documents from the country. |
| `NOT_SUPPORTED` | Documents from the country can't be checked. | */
  reason?: IssuingCountryReason;
}

/**
 * Cast schema for the IssuingCountryCheck model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const issuingCountryCheck = core.cast.identity<IssuingCountryCheck>();

/**
 * Cast schema for mapping API responses to the IssuingCountryCheck application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const issuingCountryCheckResponse = core.cast.object(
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
 * Cast schema for mapping the IssuingCountryCheck application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const issuingCountryCheckRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { state: raw['state'], score: raw['score'], reason: raw['reason'] };
  },
  ['state'],
);
