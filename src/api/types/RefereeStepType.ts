import * as core from '../../core';

export const RefereeStepType = {
  PersonalReferee: 'PERSONAL_REFEREE',
  ProfessionalReferee: 'PROFESSIONAL_REFEREE',
} as const;

export type RefereeStepType = (typeof RefereeStepType)[keyof typeof RefereeStepType];

export const refereeStepType = core.cast.identity<RefereeStepType>();
