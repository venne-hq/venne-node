import * as core from '../../core';

export const ContactDetailState = {
  Pass: 'PASS',
  InProgress: 'IN_PROGRESS',
} as const;

export type ContactDetailState = (typeof ContactDetailState)[keyof typeof ContactDetailState];

export const contactDetailState = core.cast.identity<ContactDetailState>();
