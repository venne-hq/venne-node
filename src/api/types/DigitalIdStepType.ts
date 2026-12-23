import * as core from '../../core';

export const DigitalIdStepType = {
  DigitalId: 'DIGITAL_ID',
} as const;

export type DigitalIdStepType = (typeof DigitalIdStepType)[keyof typeof DigitalIdStepType];

export const digitalIdStepType = core.cast.identity<DigitalIdStepType>();
