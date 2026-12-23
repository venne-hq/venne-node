import * as core from '../../core';

export const AccountListStatus = {
  Open: 'OPEN',
  Closed: 'CLOSED',
  All: 'ALL',
} as const;

export type AccountListStatus = (typeof AccountListStatus)[keyof typeof AccountListStatus];

export const accountListStatus = core.cast.identity<AccountListStatus>();
