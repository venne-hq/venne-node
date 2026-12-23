import * as core from '../../core';
import { ContactStep, contactStep, contactStepRequest, contactStepResponse } from './ContactStep';
import {
  RefereeConfirmationStep,
  refereeConfirmationStep,
  refereeConfirmationStepRequest,
  refereeConfirmationStepResponse,
} from './RefereeConfirmationStep';
import {
  RefereeSessionChecksIdentity,
  refereeSessionChecksIdentity,
  refereeSessionChecksIdentityRequest,
  refereeSessionChecksIdentityResponse,
} from './RefereeSessionChecksIdentity';
import {
  LivenessStep,
  livenessStep,
  livenessStepRequest,
  livenessStepResponse,
} from './LivenessStep';

/**
 * What the referee did in their own session.
 */
export interface RefereeSessionChecks {
  /** The person's email address and phone number. */
  contact?: ContactStep;
  /** The referee's answer about the person. */
  confirmation?: RefereeConfirmationStep;
  identity?: RefereeSessionChecksIdentity;
  /** The liveness scan. */
  liveness?: LivenessStep;
}

export namespace RefereeSessionChecks {
  export type Identity = RefereeSessionChecksIdentity;
}

/**
 * Cast schema for the RefereeSessionChecks model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const refereeSessionChecks = core.cast.identity<RefereeSessionChecks>();

/**
 * Cast schema for mapping API responses to the RefereeSessionChecks application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const refereeSessionChecksResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['contact', 'confirmation', 'identity', 'liveness']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    contact: raw['contact'] == null ? raw['contact'] : contactStepResponse.parse(raw['contact']),
    confirmation:
      raw['confirmation'] == null
        ? raw['confirmation']
        : refereeConfirmationStepResponse.parse(raw['confirmation']),
    identity: raw['identity'],
    liveness:
      raw['liveness'] == null ? raw['liveness'] : livenessStepResponse.parse(raw['liveness']),
  };
}, []);

/**
 * Cast schema for mapping the RefereeSessionChecks application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const refereeSessionChecksRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    contact: raw['contact'] == null ? raw['contact'] : contactStepRequest.parse(raw['contact']),
    confirmation:
      raw['confirmation'] == null
        ? raw['confirmation']
        : refereeConfirmationStepRequest.parse(raw['confirmation']),
    identity: raw['identity'],
    liveness:
      raw['liveness'] == null ? raw['liveness'] : livenessStepRequest.parse(raw['liveness']),
  };
}, []);
