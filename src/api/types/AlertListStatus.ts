import * as core from '../../core';

export const AlertListStatus = {
  New: 'NEW',
  Reviewed: 'REVIEWED',
  All: 'ALL',
} as const;

export type AlertListStatus = (typeof AlertListStatus)[keyof typeof AlertListStatus];

export const alertListStatus = core.cast.identity<AlertListStatus>();
