import * as core from '../../core';

export const FraudMatchedOn = {
  Email: 'EMAIL',
  Face: 'FACE',
} as const;

export type FraudMatchedOn = (typeof FraudMatchedOn)[keyof typeof FraudMatchedOn];

export const fraudMatchedOn = core.cast.identity<FraudMatchedOn>();
