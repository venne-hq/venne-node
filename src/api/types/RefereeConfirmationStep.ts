import * as core from '../../core';
import { StepState, stepState } from './StepState';
import {
  RefereeConfirmationStepReason,
  refereeConfirmationStepReason,
} from './RefereeConfirmationStepReason';

/**
 * The referee's answer about the person.
 */
export interface RefereeConfirmationStep {
  /** | Value | Meaning |
|---|---|
| `PASS` | The step passed. |
| `FAIL` | The step failed. |
| `IN_PROGRESS` | The person hasn't finished the step. | */
  state: StepState;
  /** Why they didn't vouch.

| Value | Meaning |
|---|---|
| `DOES_NOT_KNOW_PERSON` | The referee doesn't know the person. |
| `DETAILS_INCORRECT` | The person's details are wrong. |
| `DECLINED_TO_VOUCH` | The referee chose not to vouch. | */
  reason?: RefereeConfirmationStepReason;
}

export namespace RefereeConfirmationStep {
  export type Reason = RefereeConfirmationStepReason;
  export const Reason = RefereeConfirmationStepReason;
}

/**
 * Cast schema for the RefereeConfirmationStep model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const refereeConfirmationStep = core.cast.identity<RefereeConfirmationStep>();

/**
 * Cast schema for mapping API responses to the RefereeConfirmationStep application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const refereeConfirmationStepResponse = core.cast.object(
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
 * Cast schema for mapping the RefereeConfirmationStep application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const refereeConfirmationStepRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { state: raw['state'], reason: raw['reason'] };
  },
  ['state'],
);
