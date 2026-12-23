import * as core from '../../core';
import { StepState, stepState } from './StepState';
import {
  ContactDetail,
  contactDetail,
  contactDetailRequest,
  contactDetailResponse,
} from './ContactDetail';

/**
 * The person's email address and phone number.
 */
export interface ContactStep {
  /** | Value | Meaning |
|---|---|
| `PASS` | The step passed. |
| `FAIL` | The step failed. |
| `IN_PROGRESS` | The person hasn't finished the step. | */
  state: StepState;
  email: ContactDetail | null;
  phone: ContactDetail | null;
}

/**
 * Cast schema for the ContactStep model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const contactStep = core.cast.identity<ContactStep>();

/**
 * Cast schema for mapping API responses to the ContactStep application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const contactStepResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['state', 'email', 'phone']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      state: raw['state'],
      email: raw['email'] == null ? raw['email'] : contactDetailResponse.parse(raw['email']),
      phone: raw['phone'] == null ? raw['phone'] : contactDetailResponse.parse(raw['phone']),
    };
  },
  ['state', 'email', 'phone'],
);

/**
 * Cast schema for mapping the ContactStep application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const contactStepRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      state: raw['state'],
      email: raw['email'] == null ? raw['email'] : contactDetailRequest.parse(raw['email']),
      phone: raw['phone'] == null ? raw['phone'] : contactDetailRequest.parse(raw['phone']),
    };
  },
  ['state', 'email', 'phone'],
);
