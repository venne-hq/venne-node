import * as core from '../../core';
import { OfficialRecordsCheckState, officialRecordsCheckState } from './OfficialRecordsCheckState';
import {
  OfficialRecordsCheckReason,
  officialRecordsCheckReason,
} from './OfficialRecordsCheckReason';

/**
 * The result of one official records check.
 */
export interface OfficialRecordsCheckResult {
  /** | Value | Meaning |
|---|---|
| `PASS` | The records match. |
| `PARTIAL` | The records match in part. `reason` says how. |
| `INCONCLUSIVE` | No matching record was found. |
| `NOT_PERFORMED` | The check couldn't run. | */
  state: OfficialRecordsCheckState;
  /** | Value | Meaning |
|---|---|
| `NO_IDENTITY_MATCH` | No record matches the person's name and date of birth. |
| `NO_RESIDENCY_MATCH` | No record places the person at the address. |
| `PARTIAL_ADDRESS_MATCH` | A record matches part of the address. |
| `WEAK_IDENTITY_WITH_FULL_ADDRESS` | The address matches, but the match on the person is weak. |
| `DOB_NOT_MATCHED` | The name matches a record, but the date of birth doesn't. |
| `DOB_FUZZY_MATCH` | The date of birth nearly matches. |
| `NO_DOB_DATA` | The matching record has no date of birth. | */
  reason?: OfficialRecordsCheckReason;
}

/**
 * Cast schema for the OfficialRecordsCheckResult model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const officialRecordsCheckResult = core.cast.identity<OfficialRecordsCheckResult>();

/**
 * Cast schema for mapping API responses to the OfficialRecordsCheckResult application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const officialRecordsCheckResultResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['state', 'reason']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, state: raw['state'], reason: raw['reason'] };
  },
  ['state'],
);

/**
 * Cast schema for mapping the OfficialRecordsCheckResult application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const officialRecordsCheckResultRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { state: raw['state'], reason: raw['reason'] };
  },
  ['state'],
);
