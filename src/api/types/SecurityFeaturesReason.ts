import * as core from '../../core';

export const SecurityFeaturesReason = {
  FeatureMissing: 'FEATURE_MISSING',
  WrongIssuingAuthority: 'WRONG_ISSUING_AUTHORITY',
  UnexpectedText: 'UNEXPECTED_TEXT',
} as const;

export type SecurityFeaturesReason =
  (typeof SecurityFeaturesReason)[keyof typeof SecurityFeaturesReason];

export const securityFeaturesReason = core.cast.identity<SecurityFeaturesReason>();
