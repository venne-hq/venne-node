import * as core from '../../core';
import { StepState, stepState } from './StepState';
import {
  SessionAddress,
  sessionAddress,
  sessionAddressRequest,
  sessionAddressResponse,
} from './SessionAddress';

/**
 * The address, from a digital ID.
 */
export interface DigitalIdAddressStep {
  /** | Value | Meaning |
|---|---|
| `PASS` | The step passed. |
| `FAIL` | The step failed. |
| `IN_PROGRESS` | The person hasn't finished the step. | */
  state: StepState;
  /** Time at which the person submitted the step, in ISO 8601. */
  submitted_at: string;
  address: SessionAddress | null;
}

/**
 * Cast schema for the DigitalIdAddressStep model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const digitalIdAddressStep = core.cast.identity<DigitalIdAddressStep>();

/**
 * Cast schema for mapping API responses to the DigitalIdAddressStep application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const digitalIdAddressStepResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['state', 'submitted_at', 'address']);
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
      address:
        raw['address'] == null ? raw['address'] : sessionAddressResponse.parse(raw['address']),
    };
  },
  ['state', 'submitted_at', 'address'],
);

/**
 * Cast schema for mapping the DigitalIdAddressStep application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const digitalIdAddressStepRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      state: raw['state'],
      submitted_at: raw['submitted_at'],
      address:
        raw['address'] == null ? raw['address'] : sessionAddressRequest.parse(raw['address']),
    };
  },
  ['state', 'submitted_at', 'address'],
);
