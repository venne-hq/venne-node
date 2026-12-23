import * as core from '../../core';

export const AccountMonitoringDetail = {
  FirstName: 'first_name',
  LastName: 'last_name',
  DateOfBirth: 'date_of_birth',
} as const;

export type AccountMonitoringDetail =
  (typeof AccountMonitoringDetail)[keyof typeof AccountMonitoringDetail];

export const accountMonitoringDetail = core.cast.identity<AccountMonitoringDetail>();
