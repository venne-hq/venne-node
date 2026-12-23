import * as core from '../../core';
import { SessionCheckState, sessionCheckState } from './SessionCheckState';
import { DocumentFieldsReason, documentFieldsReason } from './DocumentFieldsReason';

/**
 * A check that a document's fields were read.
 */
export interface DocumentFieldsCheck {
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
| `INCOMPLETE` | Some fields couldn't be read. |
| `UNREADABLE` | None could. |
| `PASSWORD_PROTECTED` | The file is protected by a password. |
| `DAMAGED_FILE` | The file couldn't be opened. | */
  reason?: DocumentFieldsReason;
}

/**
 * Cast schema for the DocumentFieldsCheck model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const documentFieldsCheck = core.cast.identity<DocumentFieldsCheck>();

/**
 * Cast schema for mapping API responses to the DocumentFieldsCheck application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const documentFieldsCheckResponse = core.cast.object(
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
 * Cast schema for mapping the DocumentFieldsCheck application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const documentFieldsCheckRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { state: raw['state'], score: raw['score'], reason: raw['reason'] };
  },
  ['state'],
);
