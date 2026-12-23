import * as core from '../../core';
import { StepState, stepState } from './StepState';
import {
  OfficialRecordsChecks,
  officialRecordsChecks,
  officialRecordsChecksRequest,
  officialRecordsChecksResponse,
} from './OfficialRecordsChecks';

/**
 * The address, checked in official records.
 */
export interface OfficialRecordsStep {
  /** | Value | Meaning |
|---|---|
| `PASS` | The step passed. |
| `FAIL` | The step failed. |
| `IN_PROGRESS` | The person hasn't finished the step. | */
  state: StepState;
  /** Time at which the person submitted the step, in ISO 8601. */
  submitted_at: string;
  /** Checks on the person's identity and address in official records. */
  checks: OfficialRecordsChecks;
}

/**
 * Cast schema for the OfficialRecordsStep model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const officialRecordsStep = core.cast.identity<OfficialRecordsStep>();

/**
 * Cast schema for mapping API responses to the OfficialRecordsStep application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const officialRecordsStepResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['state', 'submitted_at', 'checks']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      state: raw['state'],
      submitted_at: raw['submitted_at'],
      checks:
        raw['checks'] == null ? raw['checks'] : officialRecordsChecksResponse.parse(raw['checks']),
    };
  },
  ['state', 'submitted_at', 'checks'],
);

/**
 * Cast schema for mapping the OfficialRecordsStep application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const officialRecordsStepRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      state: raw['state'],
      submitted_at: raw['submitted_at'],
      checks:
        raw['checks'] == null ? raw['checks'] : officialRecordsChecksRequest.parse(raw['checks']),
    };
  },
  ['state', 'submitted_at', 'checks'],
);
