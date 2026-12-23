import * as core from '../../core';

export const StepState = {
  Pass: 'PASS',
  Fail: 'FAIL',
  InProgress: 'IN_PROGRESS',
} as const;

export type StepState = (typeof StepState)[keyof typeof StepState];

export const stepState = core.cast.identity<StepState>();
