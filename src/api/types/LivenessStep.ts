import * as core from '../../core';
import { StepState, stepState } from './StepState';
import {
  LivenessChecks,
  livenessChecks,
  livenessChecksRequest,
  livenessChecksResponse,
} from './LivenessChecks';

/**
 * The liveness scan.
 */
export interface LivenessStep {
  /** | Value | Meaning |
|---|---|
| `PASS` | The step passed. |
| `FAIL` | The step failed. |
| `IN_PROGRESS` | The person hasn't finished the step. | */
  state: StepState;
  /** When the scan was taken, in ISO 8601. `null` until it is. */
  taken_at: string | null;
  /** The scan's artefact ID, prefixed with `art_`, or `null` until it's taken. */
  file: string | null;
  /** Checks on the liveness scan. */
  checks: LivenessChecks;
}

/**
 * Cast schema for the LivenessStep model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const livenessStep = core.cast.identity<LivenessStep>();

/**
 * Cast schema for mapping API responses to the LivenessStep application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const livenessStepResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['state', 'taken_at', 'file', 'checks']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      state: raw['state'],
      taken_at: raw['taken_at'],
      file: raw['file'],
      checks: raw['checks'] == null ? raw['checks'] : livenessChecksResponse.parse(raw['checks']),
    };
  },
  ['state', 'taken_at', 'file', 'checks'],
);

/**
 * Cast schema for mapping the LivenessStep application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const livenessStepRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      state: raw['state'],
      taken_at: raw['taken_at'],
      file: raw['file'],
      checks: raw['checks'] == null ? raw['checks'] : livenessChecksRequest.parse(raw['checks']),
    };
  },
  ['state', 'taken_at', 'file', 'checks'],
);
