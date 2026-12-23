import * as core from '../../core';
import {
  OfficialRecordsStepCheckState,
  officialRecordsStepCheckState,
} from './OfficialRecordsStepCheckState';
import {
  OfficialRecordsStepCheckReason,
  officialRecordsStepCheckReason,
} from './OfficialRecordsStepCheckReason';

/**
 * One official records check.
 */
export interface OfficialRecordsStepCheck {
  /** | Value | Meaning |
|---|---|
| `PASS` | The records match. |
| `PARTIAL` | They match in part. `reason` says how. |
| `INCONCLUSIVE` | No matching record was found. |
| `NOT_PERFORMED` | The check couldn't run. | */
  state: OfficialRecordsStepCheckState;
  /** | Value | Meaning |
|---|---|
| `DATE_OF_BIRTH_DIFFERS` | Identity only. |
| `DATE_OF_BIRTH_CLOSE` | Identity only. |
| `NO_DATE_OF_BIRTH_ON_RECORD` | Identity only. |
| `PARTIAL_ADDRESS` | Residency only. |
| `WEAK_IDENTITY` | Residency only. | */
  reason?: OfficialRecordsStepCheckReason;
}

export namespace OfficialRecordsStepCheck {
  export type State = OfficialRecordsStepCheckState;
  export const State = OfficialRecordsStepCheckState;
  export type Reason = OfficialRecordsStepCheckReason;
  export const Reason = OfficialRecordsStepCheckReason;
}

/**
 * Cast schema for the OfficialRecordsStepCheck model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const officialRecordsStepCheck = core.cast.identity<OfficialRecordsStepCheck>();

/**
 * Cast schema for mapping API responses to the OfficialRecordsStepCheck application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const officialRecordsStepCheckResponse = core.cast.object(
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
 * Cast schema for mapping the OfficialRecordsStepCheck application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const officialRecordsStepCheckRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { state: raw['state'], reason: raw['reason'] };
  },
  ['state'],
);
