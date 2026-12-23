import * as core from '../../core';

export const RefereeConfirmationStepReason = {
  DoesNotKnowPerson: 'DOES_NOT_KNOW_PERSON',
  DetailsIncorrect: 'DETAILS_INCORRECT',
  DeclinedToVouch: 'DECLINED_TO_VOUCH',
} as const;

export type RefereeConfirmationStepReason =
  (typeof RefereeConfirmationStepReason)[keyof typeof RefereeConfirmationStepReason];

export const refereeConfirmationStepReason = core.cast.identity<RefereeConfirmationStepReason>();
