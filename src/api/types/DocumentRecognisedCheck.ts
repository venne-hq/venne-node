import * as core from '../../core';
import { SessionCheckState, sessionCheckState } from './SessionCheckState';
import { DocumentRecognisedReason, documentRecognisedReason } from './DocumentRecognisedReason';

/**
 * A check that the document is the type it claims to be.
 */
export interface DocumentRecognisedCheck {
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
| `EDGES_NOT_VISIBLE` | The document's edges weren't in the photo. |
| `LOW_CONFIDENCE` | It didn't look enough like the document type. | */
  reason?: DocumentRecognisedReason;
}

/**
 * Cast schema for the DocumentRecognisedCheck model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const documentRecognisedCheck = core.cast.identity<DocumentRecognisedCheck>();

/**
 * Cast schema for mapping API responses to the DocumentRecognisedCheck application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const documentRecognisedCheckResponse = core.cast.object(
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
 * Cast schema for mapping the DocumentRecognisedCheck application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const documentRecognisedCheckRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { state: raw['state'], score: raw['score'], reason: raw['reason'] };
  },
  ['state'],
);
