import * as core from '../../core';

export const RefereeRelationship = {
  Friend: 'FRIEND',
  Colleague: 'COLLEAGUE',
  Caseworker: 'CASEWORKER',
  Relative: 'RELATIVE',
} as const;

export type RefereeRelationship = (typeof RefereeRelationship)[keyof typeof RefereeRelationship];

export const refereeRelationship = core.cast.identity<RefereeRelationship>();
