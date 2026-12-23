import * as core from '../../core';
import { PhotoIdStep, photoIdStep, photoIdStepRequest, photoIdStepResponse } from './PhotoIdStep';
import {
  DigitalIdStep,
  digitalIdStep,
  digitalIdStepRequest,
  digitalIdStepResponse,
} from './DigitalIdStep';
import { RefereeStep, refereeStep, refereeStepRequest, refereeStepResponse } from './RefereeStep';

/**
 * Cast schema for the SessionChecksIdentity model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const sessionChecksIdentity = core.cast.identity<SessionChecksIdentity>();

export type SessionChecksIdentity = PhotoIdStep | DigitalIdStep | RefereeStep;

export const sessionChecksIdentityResponse = core.cast.identity<SessionChecksIdentity>();

export const sessionChecksIdentityRequest = core.cast.identity<SessionChecksIdentity>();
