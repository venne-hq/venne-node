import * as core from '../../core';

export const RiskCheckRecommendation = {
  Clear: 'CLEAR',
  Review: 'REVIEW',
  Reject: 'REJECT',
} as const;

export type RiskCheckRecommendation =
  (typeof RiskCheckRecommendation)[keyof typeof RiskCheckRecommendation];

export const riskCheckRecommendation = core.cast.identity<RiskCheckRecommendation>();
