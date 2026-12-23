import * as core from '../../core';
import { ContactStep, contactStep, contactStepRequest, contactStepResponse } from './ContactStep';
import {
  SessionChecksIdentity,
  sessionChecksIdentity,
  sessionChecksIdentityRequest,
  sessionChecksIdentityResponse,
} from './SessionChecksIdentity';
import {
  LivenessStep,
  livenessStep,
  livenessStepRequest,
  livenessStepResponse,
} from './LivenessStep';
import {
  SessionChecksAddress,
  sessionChecksAddress,
  sessionChecksAddressRequest,
  sessionChecksAddressResponse,
} from './SessionChecksAddress';

/**
 * Each step the person has started, in the order they went through them. Each shows the attempt that passed, or the latest attempt if none has.
 */
export interface SessionChecks {
  /** The person's email address and phone number. */
  contact?: ContactStep;
  identity?: SessionChecksIdentity;
  /** The liveness scan. */
  liveness?: LivenessStep;
  address?: SessionChecksAddress;
}

export namespace SessionChecks {
  export type Identity = SessionChecksIdentity;
  export type Address = SessionChecksAddress;
}

/**
 * Cast schema for the SessionChecks model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const sessionChecks = core.cast.identity<SessionChecks>();

/**
 * Cast schema for mapping API responses to the SessionChecks application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const sessionChecksResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['contact', 'identity', 'liveness', 'address']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    contact: raw['contact'] == null ? raw['contact'] : contactStepResponse.parse(raw['contact']),
    identity: raw['identity'],
    liveness:
      raw['liveness'] == null ? raw['liveness'] : livenessStepResponse.parse(raw['liveness']),
    address: raw['address'],
  };
}, []);

/**
 * Cast schema for mapping the SessionChecks application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const sessionChecksRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    contact: raw['contact'] == null ? raw['contact'] : contactStepRequest.parse(raw['contact']),
    identity: raw['identity'],
    liveness:
      raw['liveness'] == null ? raw['liveness'] : livenessStepRequest.parse(raw['liveness']),
    address: raw['address'],
  };
}, []);
