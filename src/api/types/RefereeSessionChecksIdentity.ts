import * as core from '../../core';
import {
  PhotoIdStep as _PhotoIdStep,
  photoIdStep,
  photoIdStepRequest,
  photoIdStepResponse,
} from './PhotoIdStep';
import {
  DigitalIdStep as _DigitalIdStep,
  digitalIdStep,
  digitalIdStepRequest,
  digitalIdStepResponse,
} from './DigitalIdStep';

/**
 * Cast schema for the RefereeSessionChecksIdentity model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const refereeSessionChecksIdentity = core.cast.identity<RefereeSessionChecksIdentity>();

export type RefereeSessionChecksIdentity =
  | RefereeSessionChecksIdentity.PhotoId
  | RefereeSessionChecksIdentity.DigitalId;

export namespace RefereeSessionChecksIdentity {
  export interface PhotoId extends _PhotoIdStep {
    type: 'PHOTO_ID';
  }
  export interface DigitalId extends _DigitalIdStep {
    type: 'DIGITAL_ID';
  }
}

export const refereeSessionChecksIdentityResponse =
  core.cast.identity<RefereeSessionChecksIdentity>();

export const refereeSessionChecksIdentityRequest =
  core.cast.identity<RefereeSessionChecksIdentity>();
