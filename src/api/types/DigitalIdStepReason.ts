import * as core from '../../core';

export const DigitalIdStepReason = {
  ShareCodeLocked: 'SHARE_CODE_LOCKED',
  ServiceUnavailable: 'SERVICE_UNAVAILABLE',
} as const;

export type DigitalIdStepReason = (typeof DigitalIdStepReason)[keyof typeof DigitalIdStepReason];

export const digitalIdStepReason = core.cast.identity<DigitalIdStepReason>();
